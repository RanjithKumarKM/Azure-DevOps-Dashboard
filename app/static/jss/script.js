/* ==========================================
   Azure DevOps Dashboard
   Stable Version 1.0
========================================== */

document.addEventListener("DOMContentLoaded", () => {

    console.log("Azure DevOps Dashboard Started");

    initSmoothScroll();
    initHeroButtons();
    initNavbar();
    initBackToTop();
    initClock();

});


/* ==========================================
   Smooth Navigation
========================================== */

function initSmoothScroll() {

    const links = document.querySelectorAll('a[href^="#"]');

    links.forEach(link => {

        link.addEventListener("click", function (e) {

            e.preventDefault();

            const target = document.querySelector(this.getAttribute("href"));

            if (target) {

                target.scrollIntoView({

                    behavior: "smooth",
                    block: "start"

                });

            }

        });

    });

}


/* ==========================================
   Hero Buttons
========================================== */

function initHeroButtons() {

    const buttons = document.querySelectorAll(".hero-buttons button");

    if (buttons.length < 2) return;

    buttons[0].addEventListener("click", () => {

        document.querySelector("#technology")?.scrollIntoView({

            behavior: "smooth"

        });

    });

    buttons[1].addEventListener("click", () => {

        document.querySelector("#architecture")?.scrollIntoView({

            behavior: "smooth"

        });

    });

}


/* ==========================================
   Navbar Effect
========================================== */

function initNavbar() {

    const navbar = document.querySelector(".navbar");

    if (!navbar) return;

    window.addEventListener("scroll", () => {

        if (window.scrollY > 40) {

            navbar.classList.add("scrolled");

        }

        else {

            navbar.classList.remove("scrolled");

        }

        highlightNav();

    });

}


/* ==========================================
   Active Navigation
========================================== */

function highlightNav() {

    const sections = document.querySelectorAll("section[id]");

    const navLinks = document.querySelectorAll(".nav-links a");

    let current = "";

    sections.forEach(section => {

        const top = section.offsetTop - 150;

        const height = section.offsetHeight;

        if (window.scrollY >= top && window.scrollY < top + height) {

            current = section.id;

        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {

            link.classList.add("active");

        }

    });

}


/* ==========================================
   Back To Top
========================================== */

function initBackToTop() {

    const button = document.getElementById("backToTop");

    if (!button) return;

    window.addEventListener("scroll", () => {

        if (window.scrollY > 500) {

            button.style.display = "flex";

        }

        else {

            button.style.display = "none";

        }

    });

    button.addEventListener("click", () => {

        window.scrollTo({

            top: 0,

            behavior: "smooth"

        });

    });

}


/* ==========================================
   Live Clock
========================================== */

function initClock() {

    const clock = document.getElementById("clock");

    if (!clock) return;

    function update() {

        const now = new Date();

        clock.textContent = now.toLocaleTimeString();

    }

    update();

    setInterval(update, 1000);

}


/* ==========================================
   Finished
========================================== */

console.log("Dashboard Ready");
