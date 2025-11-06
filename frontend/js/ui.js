class CaptchaUI {
    constructor() {
        this.sessionId = null;
        this.currentDifficulty = 'medium';
        this.timeRemaining = 60;
        this.timerInterval = null;
    }
    
    async initChallenge(difficulty = 'medium') {
        try {
            const response = await CaptchaAPI.generateChallenge(difficulty);
            
            if (response.success) {
                this.sessionId = response.sessionId;
                this.currentDifficulty = response.difficulty;
                this.timeRemaining = 60;
                
                document.getElementById('instructions').textContent = response.message;
                this.clearStatus();
                this.startTimer();
                this.resetAttemptCounter();
            }
        } catch (error) {
            this.showError('Failed to load challenge. Please try again.');
        }
    }
    
    async verifyAnswer(userAngle) {
        if (!this.sessionId) {
            this.showError('Please load a challenge first.');
            return;
        }
        
        try {
            const response = await CaptchaAPI.verifyChallengeAnswer(this.sessionId, userAngle);
            
            if (response.verified) {
                this.showSuccess(response.message);
                document.getElementById('verifyBtn').disabled = true;
                document.getElementById('newChallengeBtn').style.display = 'block';
            } else {
                this.showError(response.message);
                this.updateAttemptCounter(response.attemptsLeft);
                
                if (response.attemptsLeft === 0) {
                    document.getElementById('verifyBtn').disabled = true;
                }
            }
        } catch (error) {
            this.showError('Verification failed. Please try again.');
        }
    }
    
    showSuccess(message) {
        const display = document.getElementById('statusDisplay');
        display.className = 'status-display success';
        display.textContent = '✓ ' + message;
    }
    
    showError(message) {
        const display = document.getElementById('statusDisplay');
        display.className = 'status-display error';
        display.textContent = '✗ ' + message;
    }
    
    showInfo(message) {
        const display = document.getElementById('statusDisplay');
        display.className = 'status-display info';
        display.textContent = 'ℹ ' + message;
    }
    
    clearStatus() {
        const display = document.getElementById('statusDisplay');
        display.className = 'status-display';
        display.textContent = '';
    }
    
    startTimer() {
        if (this.timerInterval) clearInterval(this.timerInterval);
        
        this.timerInterval = setInterval(() => {
            this.timeRemaining--;
            document.getElementById('timerDisplay').textContent = `Time: ${this.timeRemaining}s`;
            
            if (this.timeRemaining <= 0) {
                clearInterval(this.timerInterval);
                this.showError('Time expired. Please try a new challenge.');
                document.getElementById('verifyBtn').disabled = true;
            }
        }, 1000);
    }
    
    updateAttemptCounter(attemptsLeft) {
        const attempt = 5 - attemptsLeft + 1;
        document.getElementById('attemptCounter').textContent = `Attempts: ${attempt}/5`;
    }
    
    resetAttemptCounter() {
        document.getElementById('attemptCounter').textContent = 'Attempts: 0/5';
    }
    
    setDifficulty(difficulty) {
        this.currentDifficulty = difficulty;
        document.querySelectorAll('.difficulty-btn').forEach(btn => {
            btn.classList.toggle('active', btn.dataset.difficulty === difficulty);
        });
    }
}
