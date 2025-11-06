class ArrowRotation {
    constructor(arrowElement, containerElement) {
        this.arrow = arrowElement;
        this.container = containerElement;
        this.currentAngle = 0;
        this.isDragging = false;
        this.startY = 0;
        this.startAngle = 0;
        
        this.setupEventListeners();
    }
    
    setupEventListeners() {
        // Mouse events
        this.container.addEventListener('mousedown', (e) => this.startDrag(e));
        document.addEventListener('mousemove', (e) => this.drag(e));
        document.addEventListener('mouseup', () => this.stopDrag());
        
        // Touch events
        this.container.addEventListener('touchstart', (e) => this.startDrag(e));
        document.addEventListener('touchmove', (e) => this.drag(e));
        document.addEventListener('touchend', () => this.stopDrag());
    }
    
    startDrag(e) {
        this.isDragging = true;
        this.startY = e.clientY || e.touches?.[0].clientY;
        this.startAngle = this.currentAngle;
    }
    
    drag(e) {
        if (!this.isDragging) return;
        
        const currentY = e.clientY || e.touches?.[0].clientY;
        const diff = currentY - this.startY;
        const angle = (diff / 100) * 360;
        this.setAngle(this.startAngle - angle);
    }
    
    stopDrag() {
        this.isDragging = false;
    }
    
    setAngle(angle) {
        this.currentAngle = ((angle % 360) + 360) % 360;
        this.arrow.style.transform = `rotate(${this.currentAngle}deg)`;
        this.updateDisplay();
    }
    
    rotateBy(degrees) {
        this.setAngle(this.currentAngle + degrees);
    }
    
    getAngle() {
        return Math.round(this.currentAngle);
    }
    
    updateDisplay() {
        const display = document.getElementById('angleDisplay');
        if (display) {
            display.textContent = `${Math.round(this.currentAngle)}°`;
        }
    }
}
