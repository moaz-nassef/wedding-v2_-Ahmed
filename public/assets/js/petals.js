export function initPetals() {
    const canvas = document.getElementById('petals-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let petals = [];

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    window.addEventListener('resize', () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    });

    const colors = [
        'rgba(183, 110, 121, 0.6)', // Rose Gold
        'rgba(224, 191, 184, 0.7)', // Light Rose
        'rgba(253, 253, 253, 0.5)'  // Pearl
    ];

    class Petal {
        constructor() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height - canvas.height;
            this.size = Math.random() * 8 + 4;
            this.speedY = Math.random() * 1 + 0.5;
            this.speedX = Math.random() * 2 - 1;
            this.angle = Math.random() * 360;
            this.spin = Math.random() * 0.05 - 0.025;
            this.color = colors[Math.floor(Math.random() * colors.length)];
        }
        update() {
            this.y += this.speedY;
            this.x += this.speedX;
            this.angle += this.spin;
            this.x += Math.sin(this.y * 0.02) * 0.5;

            if (this.y > canvas.height + 20) {
                this.y = -20;
                this.x = Math.random() * canvas.width;
            }
            if (this.x > canvas.width + 20) this.x = -20;
            if (this.x < -20) this.x = canvas.width + 20;
        }
        draw() {
            ctx.save();
            ctx.translate(this.x, this.y);
            ctx.rotate(this.angle);
            ctx.fillStyle = this.color;
            ctx.beginPath();
            ctx.moveTo(0, this.size);
            ctx.quadraticCurveTo(this.size, this.size, this.size, 0);
            ctx.quadraticCurveTo(this.size, -this.size, 0, -this.size);
            ctx.quadraticCurveTo(-this.size, -this.size, -this.size, 0);
            ctx.quadraticCurveTo(-this.size, this.size, 0, this.size);
            ctx.fill();
            ctx.restore();
        }
    }

    for (let i = 0; i < 40; i++) {
        petals.push(new Petal());
    }

    function animatePetals() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        for (let i = 0; i < petals.length; i++) {
            petals[i].update();
            petals[i].draw();
        }
        requestAnimationFrame(animatePetals);
    }

    animatePetals();
}
