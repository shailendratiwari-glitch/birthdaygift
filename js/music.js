
/* =====================================================
   MUSIC CONTROLLER
===================================================== */

const backgroundMusic = document.getElementById("bgMusic");
const wishesMusic = document.getElementById("wishMusic");

let isMuted = false;
let started = false;

/* =====================================================
   START MUSIC AFTER FIRST USER INTERACTION
===================================================== */

function playBackgroundMusic() {

    if (started) return;

    started = true;

    if (!backgroundMusic) return;

    backgroundMusic.volume = 0;

    backgroundMusic.play().catch(() => {});

    fadeIn(backgroundMusic, 0.45, 40);

}

document.addEventListener("click", playBackgroundMusic, { once: true });
document.addEventListener("touchstart", playBackgroundMusic, { once: true });

/* =====================================================
   FADE IN
===================================================== */

function fadeIn(audio, targetVolume, speed = 50) {

    let volume = 0;

    const interval = setInterval(() => {

        volume += 0.02;

        if (volume >= targetVolume) {

            volume = targetVolume;

            clearInterval(interval);

        }

        audio.volume = volume;

    }, speed);

}

/* =====================================================
   FADE OUT
===================================================== */

function fadeOut(audio, speed = 50) {

    const interval = setInterval(() => {

        audio.volume -= 0.02;

        if (audio.volume <= 0) {

            audio.volume = 0;

            audio.pause();

            clearInterval(interval);

        }

    }, speed);

}

/* =====================================================
   WISHES SECTION MUSIC
===================================================== */

const wishesSection = document.querySelector(".wishes");

if (wishesSection) {

    const observer = new IntersectionObserver(entries => {

        entries.forEach(entry => {

            if (!entry.isIntersecting) return;

            if (backgroundMusic) {

                backgroundMusic.volume = 0.15;

            }

            if (wishesMusic) {

                wishesMusic.currentTime = 0;

                wishesMusic.volume = 0;

                wishesMusic.play().catch(() => {});

                fadeIn(wishesMusic, 0.55, 40);

            }

        });

    }, {

        threshold: 0.55

    });

    observer.observe(wishesSection);

}

/* =====================================================
   MUTE BUTTON
===================================================== */

const muteBtn = document.createElement("button");

muteBtn.innerHTML = "🔊";

muteBtn.id = "muteBtn";

document.body.appendChild(muteBtn);

muteBtn.style.position = "fixed";
muteBtn.style.right = "20px";
muteBtn.style.bottom = "20px";
muteBtn.style.zIndex = "99999";
muteBtn.style.width = "60px";
muteBtn.style.height = "60px";
muteBtn.style.borderRadius = "50%";
muteBtn.style.fontSize = "22px";
muteBtn.style.cursor = "pointer";

muteBtn.addEventListener("click", () => {

    isMuted = !isMuted;

    if (backgroundMusic) {

        backgroundMusic.muted = isMuted;

    }

    if (wishesMusic) {

        wishesMusic.muted = isMuted;

    }

    muteBtn.innerHTML = isMuted ? "🔇" : "🔊";

});

/* =====================================================
   PAGE VISIBILITY
===================================================== */

document.addEventListener("visibilitychange", () => {

    if (document.hidden) {

        if (backgroundMusic) backgroundMusic.pause();

        if (wishesMusic) wishesMusic.pause();

    } else {

        if (!isMuted && backgroundMusic) {

            backgroundMusic.play().catch(() => {});

        }

    }

});

/* =====================================================
   END MESSAGE
===================================================== */

console.log("🎵 Music Controller Loaded");