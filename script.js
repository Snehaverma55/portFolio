const header = document.querySelector(".site-header");
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
const navAnchors = document.querySelectorAll(".nav-links a");
const sections = document.querySelectorAll("main section[id]");

if (window.AOS) {
    AOS.init({
        duration: 750,
        once: true,
        offset: 80
    });
}

if (window.Typed) {
    new Typed("#element", {
        strings: [
            "full-stack products.",
            "agentic AI workflows.",
            "secure REST APIs.",
            "thoughtful user experiences."
        ],
        typeSpeed: 55,
        backSpeed: 35,
        backDelay: 1700,
        loop: true
    });
}

function closeMenu() {
    menuToggle?.classList.remove("open");
    navLinks?.classList.remove("open");
    menuToggle?.setAttribute("aria-expanded", "false");
}

menuToggle?.addEventListener("click", () => {
    const isOpen = navLinks?.classList.toggle("open");
    menuToggle.classList.toggle("open", isOpen);
    menuToggle.setAttribute("aria-expanded", String(Boolean(isOpen)));
});

navAnchors.forEach((link) => {
    link.addEventListener("click", closeMenu);
});

window.addEventListener("scroll", () => {
    header?.classList.toggle("scrolled", window.scrollY > 24);

    let currentSection = "";
    sections.forEach((section) => {
        if (window.scrollY >= section.offsetTop - 180) {
            currentSection = section.id;
        }
    });

    navAnchors.forEach((link) => {
        link.classList.toggle("active", link.getAttribute("href") === `#${currentSection}`);
    });
});

document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", (event) => {
        const target = document.querySelector(anchor.getAttribute("href"));
        if (!target) return;

        event.preventDefault();
        target.scrollIntoView({ behavior: "smooth" });
    });
});

const year = document.querySelector("#year");
if (year) year.textContent = new Date().getFullYear();
