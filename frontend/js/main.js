// Create references to UI elements
let arrow = null;
let ui = null;

// Initialize when the page loads
document.addEventListener('DOMContentLoaded', () => {
    // Initialize UI controller
    ui = new CaptchaUI();
    
    // Initialize arrow rotation
    const arrowElement = document.getElementById('arrow');
    const containerElement = document.querySelector('.arrow-container');
    arrow = new ArrowRotation(arrowElement, containerElement);
    
    // Load initial challenge
    ui.initChallenge('medium');
    
    // Button event listeners
    document.getElementById('rotateLeft').addEventListener('click', () => {
        arrow.rotateBy(-15);
    });
    
    document.getElementById('rotateRight').addEventListener('click', () => {
        arrow.rotateBy(15);
    });
    
    document.getElementById('verifyBtn').addEventListener('click', () => {
        ui.verifyAnswer(arrow.getAngle());
    });
    
    document.getElementById('newChallengeBtn').addEventListener('click', () => {
        arrow.setAngle(0);
        document.getElementById('verifyBtn').disabled = false;
        ui.initChallenge(ui.currentDifficulty);
    });
    
    // Difficulty selector
    document.querySelectorAll('.difficulty-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const difficulty = btn.dataset.difficulty;
            ui.setDifficulty(difficulty);
            arrow.setAngle(0);
            document.getElementById('verifyBtn').disabled = false;
            ui.initChallenge(difficulty);
        });
    });
    
    // Keyboard shortcuts
    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowLeft') arrow.rotateBy(-15);
        if (e.key === 'ArrowRight') arrow.rotateBy(15);
        if (e.key === 'Enter') ui.verifyAnswer(arrow.getAngle());
        if (e.key.toLowerCase() === 'n') {
            arrow.setAngle(0);
            document.getElementById('verifyBtn').disabled = false;
            ui.initChallenge(ui.currentDifficulty);
        }
    });
});
