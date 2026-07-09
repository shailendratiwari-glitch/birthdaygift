/* ==========================================
   FIREWORKS ENGINE
========================================== */

const canvas = document.getElementById("fireworks");
const ctx = canvas.getContext("2d");

let fireworks = [];
let particles = [];
let animationRunning = false;

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

resizeCanvas();

window.addEventListener("resize", resizeCanvas);

/* ==========================================
   FIREWORK CLASS
========================================== */

class Firework {

    constructor() {

        this.x = Math.random() * canvas.width;
        this.y = canvas.height;

        this.targetY =
            Math.random() * canvas.height * 0.5 + 80;

        this.speed = 4 + Math.random() * 3;

        this.color = `hsl(${Math.random() * 360},100%,60%)`;

        this.exploded = false;

    }

    update() {

        this.y -= this.speed;

        if (this.y <= this.targetY && !this.exploded) {

            this.explode();

            this.exploded = true;

        }

    }

    draw() {

        ctx.beginPath();

        ctx.arc(this.x, this.y, 3, 0, Math.PI * 2);

        ctx.fillStyle = this.color;

        ctx.fill();

    }

    explode() {

        for (let i = 0; i < 70; i++) {

            particles.push(new Particle(this.x, this.y, this.color));

        }

    }

}

/* ==========================================
   PARTICLE CLASS
========================================== */

class Particle {

    constructor(x, y, color) {

        this.x = x;

        this.y = y;

        this.color = color;

        this.angle = Math.random() * Math.PI * 2;

        this.speed = Math.random() * 8 + 2;

        this.radius = Math.random() * 3 + 1;

        this.alpha = 1;

        this.gravity = 0.05;

        this.velocityX = Math.cos(this.angle) * this.speed;

        this.velocityY = Math.sin(this.angle) * this.speed;

    }

    update() {

        this.x += this.velocityX;

        this.y += this.velocityY;

        this.velocityY += this.gravity;

        this.alpha -= 0.015;

    }

    draw() {

        ctx.save();

        ctx.globalAlpha = this.alpha;

        ctx.beginPath();

        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);

        ctx.fillStyle = this.color;

        ctx.fill();

        ctx.restore();

    }

}

/* ==========================================
   ANIMATION LOOP
========================================== */

function animateFireworks() {

    if (!animationRunning) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    fireworks.forEach((fw, index) => {

        fw.update();

        fw.draw();

        if (fw.exploded) {

            fireworks.splice(index, 1);

        }

    });

    particles.forEach((p, index) => {

        p.update();

        p.draw();

        if (p.alpha <= 0) {

            particles.splice(index, 1);

        }

    });

    requestAnimationFrame(animateFireworks);

}

/* ==========================================
   START FIREWORKS
========================================== */

function startFireworks() {

    if (animationRunning) return;

    animationRunning = true;

    animateFireworks();

    setInterval(() => {

        fireworks.push(new Firework());

    }, 600);

}

/* ==========================================
   STOP FIREWORKS
========================================== */

function stopFireworks() {

    animationRunning = false;

}