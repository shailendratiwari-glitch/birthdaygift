/* ==========================================
   DOM READY
========================================== */

document.addEventListener("DOMContentLoaded", () => {

    initLoader();
    initSmoothScroll();
    initScrollReveal();
    initCursorGlow();
    initFloatingHearts();
    initSparkles();
    initGiftBox();
    initCake();

});

/* ==========================================
   LOADER
========================================== */

function initLoader(){

    const loader=document.getElementById("loader");

    window.addEventListener("load",()=>{

        setTimeout(()=>{

            loader.style.opacity="0";

            loader.style.visibility="hidden";

        },2500);

    });

}

/* ==========================================
   SMOOTH SCROLL
========================================== */

function initSmoothScroll(){

const btn=document.getElementById("startJourney");

if(!btn)return;

btn.addEventListener("click",()=>{

document.querySelector(".storybook")
.scrollIntoView({

behavior:"smooth"

});

});

}

/* ==========================================
   SCROLL REVEAL
========================================== */

function initScrollReveal(){

const observer=new IntersectionObserver((entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.classList.add("show");

}

});

},{

threshold:.15

});

document.querySelectorAll("section,.wish-card,.page,.gallery img,.letter-box")
.forEach(el=>{

el.classList.add("hidden");

observer.observe(el);

});

}

/* ==========================================
   CURSOR GLOW
========================================== */

function initCursorGlow(){

const glow=document.createElement("div");

glow.className="cursor-glow";

document.body.appendChild(glow);

document.addEventListener("mousemove",(e)=>{

glow.style.left=e.clientX-10+"px";

glow.style.top=e.clientY-10+"px";

});

}

/* ==========================================
   FLOATING HEARTS
========================================== */

function initFloatingHearts(){

const container=document.querySelector(".floating-hearts");

if(!container)return;

setInterval(()=>{

const heart=document.createElement("div");

heart.className="floating-heart";

heart.innerHTML="❤";

heart.style.left=Math.random()*100+"vw";

heart.style.fontSize=(20+Math.random()*30)+"px";

heart.style.animationDuration=(5+Math.random()*5)+"s";

container.appendChild(heart);

setTimeout(()=>{

heart.remove();

},10000);

},500);

}

/* ==========================================
   SPARKLES
========================================== */

function initSparkles(){

const container=document.querySelector(".sparkles");

if(!container)return;

setInterval(()=>{

const spark=document.createElement("div");

spark.className="spark";

spark.style.left=Math.random()*100+"vw";

spark.style.top=Math.random()*100+"vh";

spark.style.animationDuration=(1+Math.random()*2)+"s";

container.appendChild(spark);

setTimeout(()=>{

spark.remove();

},3000);

},250);

}

/* ==========================================
   GIFT BOX
========================================== */

function initGiftBox(){

const gift=document.getElementById("giftBox");

if(!gift)return;

gift.addEventListener("click",()=>{

gift.classList.add("open");

setTimeout(()=>{

gift.innerHTML="💖";

showMessage();

},1200);

});

}

function showMessage(){

const div=document.createElement("div");

div.className="glass";

div.style.position="fixed";

div.style.left="50%";

div.style.top="50%";

div.style.transform="translate(-50%,-50%)";

div.style.padding="40px";

div.style.zIndex="9999";

div.innerHTML=`

<h2 style="text-align:center">

Happy Birthday Princess ❤️

</h2>

<p style="text-align:center">

This surprise was made especially for you by your Bandar Mama.

</p>

`;

document.body.appendChild(div);

setTimeout(()=>{

div.remove();

},5000);

}

/* ==========================================
   CAKE
========================================== */

function initCake(){

const cake=document.getElementById("cake");

if(!cake)return;

cake.addEventListener("click",()=>{

cake.classList.add("blow");

cake.innerHTML="🕯️";

setTimeout(()=>{

cake.innerHTML="🎉";

},1500);

});

}
/* =====================================================
   MUSIC CONTROLLER
===================================================== */

const bgMusic = document.getElementById("bgMusic");
const wishMusic = document.getElementById("wishMusic");

let musicStarted = false;

function startMusic() {
    if (musicStarted || !bgMusic) return;

    bgMusic.volume = 0.4;

    bgMusic.play().catch(() => {});

    musicStarted = true;
}

document.addEventListener("click", startMusic, { once: true });

/* =====================================================
   TYPEWRITER EFFECT
===================================================== */

function typeWriter(element, speed = 35) {

    if (!element) return;

    const text = element.dataset.text || element.innerText;

    element.innerHTML = "";

    let i = 0;

    function type() {

        if (i < text.length) {

            element.innerHTML += text.charAt(i);

            i++;

            setTimeout(type, speed);

        }

    }

    type();

}

document.querySelectorAll(".typewriter").forEach(typeWriter);

/* =====================================================
   SCROLL PROGRESS BAR
===================================================== */

const progress = document.createElement("div");

progress.id = "scroll-progress";

document.body.appendChild(progress);

window.addEventListener("scroll", () => {

    const total =
        document.documentElement.scrollHeight -
        window.innerHeight;

    const percent = (window.scrollY / total) * 100;

    progress.style.width = percent + "%";

});

/* =====================================================
   WISHES MUSIC SWITCH
===================================================== */

const wishes = document.querySelector(".wishes");

if (wishes) {

    const wishObserver = new IntersectionObserver((entries) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                if (bgMusic) bgMusic.volume = 0.15;

                if (wishMusic) {

                    wishMusic.currentTime = 0;

                    wishMusic.volume = 0.5;

                    wishMusic.play().catch(() => {});

                }

            }

        });

    }, {

        threshold: .5

    });

    wishObserver.observe(wishes);

}

/* =====================================================
   BALLOONS
===================================================== */

function createBalloon() {

    const balloon = document.createElement("div");

    balloon.className = "balloon";

    balloon.innerHTML = "🎈";

    balloon.style.left = Math.random() * 100 + "vw";

    balloon.style.fontSize =
        30 + Math.random() * 40 + "px";

    balloon.style.animationDuration =
        10 + Math.random() * 10 + "s";

    document.body.appendChild(balloon);

    setTimeout(() => {

        balloon.remove();

    }, 20000);

}

setInterval(createBalloon, 3000);

/* =====================================================
   PARALLAX HERO
===================================================== */

window.addEventListener("mousemove", (e) => {

    const hero = document.querySelector(".hero-overlay");

    if (!hero) return;

    const x = (window.innerWidth / 2 - e.clientX) / 40;

    const y = (window.innerHeight / 2 - e.clientY) / 40;

    hero.style.transform =
        `translate(${x}px,${y}px)`;

});

/* =====================================================
   RANDOM QUOTES FADE
===================================================== */

const quotes = document.querySelectorAll("blockquote");

let quoteIndex = 0;

setInterval(() => {

    quotes.forEach(q => q.style.opacity = ".25");

    if (quotes.length > 0) {

        quotes[quoteIndex].style.opacity = "1";

        quoteIndex++;

        if (quoteIndex >= quotes.length)

            quoteIndex = 0;

    }

}, 4000);

/* =====================================================
   PHOTO HOVER GLOW
===================================================== */

document.querySelectorAll(".gallery img").forEach(img => {

    img.addEventListener("mouseenter", () => {

        img.style.boxShadow =
            "0 0 40px #ff4f8b";

    });

    img.addEventListener("mouseleave", () => {

        img.style.boxShadow = "";

    });

});

/* =====================================================
   STORYBOOK PAGE EFFECT
===================================================== */

document.querySelectorAll(".page").forEach(page => {

    page.addEventListener("click", () => {

        page.classList.toggle("active");

    });

});

/* =====================================================
   FIREWORKS TRIGGER
===================================================== */

window.addEventListener("scroll", () => {

    const signature =
        document.querySelector(".signature");

    if (!signature) return;

    const top =
        signature.getBoundingClientRect().top;

    if (top < window.innerHeight * .8) {

        if (typeof startFireworks === "function") {

            startFireworks();

        }

    }

});

/* =====================================================
   CONFETTI
===================================================== */

function launchConfetti() {

    for (let i = 0; i < 80; i++) {

        const confetti = document.createElement("div");

        confetti.className = "confetti";

        confetti.style.left =
            Math.random() * 100 + "vw";

        confetti.style.background =
            ["#ff4f8b", "#ffd166", "#ff1744", "#ffffff"][
                Math.floor(Math.random() * 4)
            ];

        document.body.appendChild(confetti);

        setTimeout(() => {

            confetti.remove();

        }, 5000);

    }

}

/* =====================================================
   FINAL MESSAGE
===================================================== */

console.log(
"❤️ Happy Birthday Princess Saumya ❤️"
);