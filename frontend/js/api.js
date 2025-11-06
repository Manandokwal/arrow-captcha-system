const API_BASE_URL = 'http://localhost:5000/api';

class CaptchaAPI {
    static async generateChallenge(difficulty = 'medium') {
        try {
            const response = await fetch(`${API_BASE_URL}/captcha/generate`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ difficulty })
            });
            
            if (!response.ok) throw new Error('Failed to generate challenge');
            return await response.json();
        } catch (error) {
            console.error('Error generating challenge:', error);
            throw error;
        }
    }
    
    static async verifyChallengeAnswer(sessionId, userAngle) {
        try {
            const response = await fetch(`${API_BASE_URL}/captcha/verify`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ sessionId, userAngle })
            });
            
            if (!response.ok) throw new Error('Failed to verify challenge');
            return await response.json();
        } catch (error) {
            console.error('Error verifying challenge:', error);
            throw error;
        }
    }
    
    static async getSessionInfo(sessionId) {
        try {
            const response = await fetch(`${API_BASE_URL}/captcha/session/${sessionId}`);
            if (!response.ok) throw new Error('Failed to get session info');
            return await response.json();
        } catch (error) {
            console.error('Error getting session info:', error);
            throw error;
        }
    }
}
