/* ======================================================
   MAGICAL PARTICLES ENGINE
====================================================== */

const particleContainer = document.getElementById("particles");

const particleTypes = [
    "❤",
    "✨",
    "🌸",
    "⭐",
    "💖"
];

function createParticle() {

    if (!particleContainer) return;

    const particle = document.createElement("div");

    particle.className = "magic-particle";

    particle.innerHTML =
        particleTypes[
            Math.floor(Math.random() * particleTypes.length)
        ];

    particle.style.left =
        Math.random() * window.innerWidth + "px";

    particle.style.fontSize =
        (12 + Math.random() * 25) + "px";

    particle.style.animationDuration =
        (6 + Math.random() * 8) + "s";

    particle.style.opacity =
        Math.random();

    particleContainer.appendChild(particle);

    setTimeout(() => {

        particle.remove();

    }, 15000);

}

setInterval(createParticle, 350);

/* ======================================================
   SHOOTING STARS
====================================================== */

function shootingStar() {

    const star = document.createElement("div");

    star.className = "shooting-star";

    star.style.top =
        Math.random() * 200 + "px";

    star.style.left =
        "-100px";

    document.body.appendChild(star);

    setTimeout(() => {

        star.remove();

    }, 2500);

}

setInterval(shootingStar, 7000);

/* ======================================================
   BUTTERFLIES
====================================================== */

function createButterfly() {

    const butterfly = document.createElement("div");

    butterfly.className = "butterfly";

    butterfly.innerHTML = "🦋";

    butterfly.style.left =
        "-80px";

    butterfly.style.top =
        Math.random() * window.innerHeight + "px";

    butterfly.style.fontSize =
        (22 + Math.random() * 18) + "px";

    butterfly.style.animationDuration =
        (12 + Math.random() * 8) + "s";

    document.body.appendChild(butterfly);

    setTimeout(() => {

        butterfly.remove();

    }, 22000);

}

setInterval(createButterfly, 9000);

/* ======================================================
   GLOWING ORBS
====================================================== */

function createOrb() {

    const orb = document.createElement("div");

    orb.className = "orb";

    orb.style.left =
        Math.random() * window.innerWidth + "px";

    orb.style.top =
        Math.random() * window.innerHeight + "px";

    orb.style.width =
        orb.style.height =
        (10 + Math.random() * 30) + "px";

    document.body.appendChild(orb);

    setTimeout(() => {

        orb.remove();

    }, 10000);

}

setInterval(createOrb, 1000);

/* ======================================================
   BACKGROUND TWINKLE
====================================================== */

for (let i = 0; i < 60; i++) {

    const star = document.createElement("div");

    star.className = "twinkle-star";

    star.style.left =
        Math.random() * 100 + "vw";

    star.style.top =
        Math.random() * 100 + "vh";

    star.style.animationDelay =
        Math.random() * 5 + "s";

    document.body.appendChild(star);

}

console.log("✨ Magical Particle Engine Loaded");