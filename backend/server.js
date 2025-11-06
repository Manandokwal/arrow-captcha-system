require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { v4: uuidv4 } = require('uuid');

const app = express();

app.use(cors({ origin: process.env.CORS_ORIGIN || 'http://localhost:3000', credentials: true }));
app.use(express.json());

const requestCounts = new Map();
const rateLimitMiddleware = (req, res, next) => {
    const ip = req.ip;
    const now = Date.now();
    const windowStart = now - parseInt(process.env.RATE_LIMIT_WINDOW || 60000);
    
    if (!requestCounts.has(ip)) {
        requestCounts.set(ip, []);
    }
    
    const timestamps = requestCounts.get(ip).filter(t => t > windowStart);
    requestCounts.set(ip, timestamps);
    
    if (timestamps.length >= parseInt(process.env.RATE_LIMIT_MAX_REQUESTS || 10)) {
        return res.status(429).json({ success: false, message: 'Too many requests. Please try again later.' });
    }
    
    timestamps.push(now);
    next();
};

const sessions = new Map();

class CaptchaSession {
    constructor(difficulty = 'medium') {
        this.sessionId = uuidv4();
        this.targetAngle = this.generateTargetAngle(difficulty);
        this.difficulty = difficulty;
        this.createdAt = Date.now();
        this.expiresAt = Date.now() + parseInt(process.env.CHALLENGE_TIMEOUT || 60000);
        this.attempts = 0;
        this.maxAttempts = parseInt(process.env.MAX_ATTEMPTS || 5);
        this.tolerance = parseInt(process.env.ANGLE_TOLERANCE || 5);
        this.verified = false;
    }
    
    generateTargetAngle(difficulty) {
        const difficulties = {
            easy: [0, 90, 180, 270],
            medium: [0, 45, 90, 135, 180, 225, 270, 315],
            hard: true
        };
        
        const angles = difficulties[difficulty];
        
        if (angles === true) {
            return Math.floor(Math.random() * 360);
        }
        
        return angles[Math.floor(Math.random() * angles.length)];
    }
    
    isExpired() {
        return Date.now() > this.expiresAt;
    }
    
    validateAngle(userAngle) {
        if (this.isExpired()) {
            return { valid: false, reason: 'Challenge expired' };
        }
        
        if (this.attempts >= this.maxAttempts) {
            return { valid: false, reason: 'Maximum attempts exceeded' };
        }
        
        this.attempts++;
        
        const angleDiff = Math.abs(this.targetAngle - userAngle);
        const normalizedDiff = Math.min(angleDiff, 360 - angleDiff);
        
        if (normalizedDiff <= this.tolerance) {
            this.verified = true;
            return { valid: true, message: 'Challenge verified successfully!' };
        }
        
        return { valid: false, reason: `Off by ${normalizedDiff.toFixed(1)}°. Remaining attempts: ${this.maxAttempts - this.attempts}`,
            attemptsLeft: this.maxAttempts - this.attempts
        };
    }
}

app.post('/api/captcha/generate', rateLimitMiddleware, (req, res) => {
    try {
        const { difficulty = 'medium' } = req.body;
        
        if (!['easy', 'medium', 'hard'].includes(difficulty)) {
            return res.status(400).json({ success: false, message: 'Invalid difficulty level' });
        }
        
        const session = new CaptchaSession(difficulty);
        sessions.set(session.sessionId, session);
        
        const directions = { 0: 'UP', 45: 'UP-RIGHT', 90: 'RIGHT', 135: 'DOWN-RIGHT', 180: 'DOWN', 225: 'DOWN-LEFT', 270: 'LEFT', 315: 'UP-LEFT' };
        const targetDirection = directions[session.targetAngle] || `${session.targetAngle}°`;
        
        res.json({
            success: true,
            sessionId: session.sessionId,
            difficulty: session.difficulty,
            message: `Rotate the arrow to point ${targetDirection}`
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
});

app.post('/api/captcha/verify', (req, res) => {
    try {
        const { sessionId, userAngle } = req.body;
        
        if (!sessionId || userAngle === undefined) {
            return res.status(400).json({ success: false, message: 'Missing required fields' });
        }
        
        const session = sessions.get(sessionId);
        if (!session) {
            return res.status(404).json({ success: false, message: 'Session not found' });
        }
        
        const result = session.validateAngle(userAngle);
        
        if (result.valid) {
            res.json({ success: true, verified: true, message: result.message, token: uuidv4() });
        } else {
            res.json({ success: true, verified: false, message: result.reason, attemptsLeft: result.attemptsLeft });
        }
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
});

app.get('/api/captcha/session/:sessionId', (req, res) => {
    try {
        const session = sessions.get(req.params.sessionId);
        
        if (!session) {
            return res.status(404).json({ success: false, message: 'Session not found' });
        }
        
        res.json({
            success: true,
            sessionId: session.sessionId,
            difficulty: session.difficulty,
            attempts: session.attempts,
            maxAttempts: session.maxAttempts,
            verified: session.verified,
            isExpired: session.isExpired()
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
});

app.get('/health', (req, res) => {
    res.json({ status: 'Server is running' });
});

app.use((err, req, res, next) => {
    console.error(err);
    res.status(500).json({ success: false, message: 'Internal server error' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`🚀 Arrow CAPTCHA Server running on http://localhost:${PORT}`);
});

function getDirectionName(angle) {
    const directions = { 0: 'UP', 45: 'UP-RIGHT', 90: 'RIGHT', 135: 'DOWN-RIGHT', 180: 'DOWN', 225: 'DOWN-LEFT', 270: 'LEFT', 315: 'UP-LEFT' };
    return directions[angle] || `${angle}°`;
}
