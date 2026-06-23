// ===== NAVBAR SCROLL =====

const navbar = document.getElementById("navbar");

window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
        navbar.classList.add("scrolled");
    } else {
        navbar.classList.remove("scrolled");
    }
});

// ===== SCROLL PROGRESS =====

const progressBar = document.querySelector(".scroll-progress");

window.addEventListener("scroll", () => {
    const scrollTop = window.scrollY;

    const docHeight =
        document.documentElement.scrollHeight -
        window.innerHeight;

    const progress =
        (scrollTop / docHeight) * 100;

    progressBar.style.width = progress + "%";
});

// ===== CURSOR GLOW =====

const glow = document.querySelector(".cursor-glow");

document.addEventListener("mousemove", (e) => {
    glow.style.left = e.clientX + "px";
    glow.style.top = e.clientY + "px";
});

// ===== MOBILE MENU =====

const hamburger =
    document.querySelector(".hamburger");

const nav =
    document.querySelector("nav");

hamburger.addEventListener("click", () => {

    if (nav.style.display === "flex") {
        nav.style.display = "none";
    } else {
        nav.style.display = "flex";
        nav.style.flexDirection = "column";
        nav.style.position = "absolute";
        nav.style.top = "80px";
        nav.style.right = "20px";
        nav.style.padding = "20px";
        nav.style.borderRadius = "15px";
        nav.style.background = "rgba(5,8,22,.95)";
        nav.style.backdropFilter = "blur(20px)";
    }

});

// ===== SMOOTH FADE-IN =====

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {
            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";
        }

    });

}, {
    threshold: 0.1
});

document.querySelectorAll(
    ".feature-card, .faction-row, .gallery-item, .discord-card"
).forEach(el => {

    el.style.opacity = "0";
    el.style.transform = "translateY(50px)";
    el.style.transition = "all .8s ease";

    observer.observe(el);

});