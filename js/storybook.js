/* ==========================================================
   STORYBOOK ENGINE
========================================================== */

const pages = document.querySelectorAll(".page");

let currentPage = 0;

/* ==========================================================
   INITIALIZE
========================================================== */

function initializeBook() {

    if (!pages.length) return;

    pages.forEach((page, index) => {

        if (index !== 0) {

            page.style.display = "none";

        }

    });

}

initializeBook();

/* ==========================================================
   SHOW PAGE
========================================================== */

function showPage(index) {

    if (index < 0 || index >= pages.length) return;

    pages.forEach(page => {

        page.style.display = "none";

        page.classList.remove("active");

    });

    pages[index].style.display = "block";

    pages[index].classList.add("active");

    currentPage = index;

}

/* ==========================================================
   NEXT PAGE
========================================================== */

function nextPage() {

    if (currentPage < pages.length - 1) {

        showPage(currentPage + 1);

    }

}

/* ==========================================================
   PREVIOUS PAGE
========================================================== */

function previousPage() {

    if (currentPage > 0) {

        showPage(currentPage - 1);

    }

}

/* ==========================================================
   CREATE BUTTONS
========================================================== */

const controls = document.createElement("div");

controls.className = "book-controls";

controls.innerHTML = `

<button id="prevPage">⬅ Previous</button>

<button id="nextPage">Next ➜</button>

`;

const book = document.querySelector(".book");

if (book) {

    book.appendChild(controls);

}

/* ==========================================================
   BUTTON EVENTS
========================================================== */

const nextBtn = document.getElementById("nextPage");

const prevBtn = document.getElementById("prevPage");

if (nextBtn) {

    nextBtn.addEventListener("click", nextPage);

}

if (prevBtn) {

    prevBtn.addEventListener("click", previousPage);

}

/* ==========================================================
   KEYBOARD
========================================================== */

document.addEventListener("keydown", e => {

    if (e.key === "ArrowRight") {

        nextPage();

    }

    if (e.key === "ArrowLeft") {

        previousPage();

    }

});

/* ==========================================================
   MOBILE SWIPE
========================================================== */

let touchStartX = 0;

let touchEndX = 0;

document.addEventListener("touchstart", e => {

    touchStartX = e.changedTouches[0].screenX;

});

document.addEventListener("touchend", e => {

    touchEndX = e.changedTouches[0].screenX;

    handleSwipe();

});

function handleSwipe() {

    if (touchEndX < touchStartX - 50) {

        nextPage();

    }

    if (touchEndX > touchStartX + 50) {

        previousPage();

    }

}

/* ==========================================================
   PAGE FADE
========================================================== */

pages.forEach(page => {

    page.style.transition = "all .6s ease";

});

/* ==========================================================
   AUTO GLOW
========================================================== */

setInterval(() => {

    if (!pages.length) return;

    pages[currentPage].style.boxShadow =
        "0 0 50px rgba(255,215,0,.5)";

    setTimeout(() => {

        pages[currentPage].style.boxShadow = "";

    }, 800);

}, 5000);

/* ==========================================================
   AUTO TURN PAGE (OPTIONAL)
========================================================== */

let autoTurn = false;

if (autoTurn) {

    setInterval(() => {

        if (currentPage === pages.length - 1) {

            showPage(0);

        } else {

            nextPage();

        }

    }, 12000);

}