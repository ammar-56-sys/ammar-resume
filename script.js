
// Mobile Navigation
const menu = document.querySelector(".nav-links");
const navLinks = document.querySelectorAll(".nav-links a");

// Smooth Scrolling
navLinks.forEach(link => {
    link.addEventListener("click", function(event) {
        const target = document.querySelector(this.getAttribute("href"));

        if (target) {
            event.preventDefault();
            target.scrollIntoView({
                behavior: "smooth"
            });
        }

        menu.classList.remove("active");
    });
});

// Navbar Scroll Effect
window.addEventListener("scroll", function() {
    const navbar = document.querySelector(".navbar");

    if (window.scrollY > 50) {
        navbar.classList.add("scrolled");
    } else {
        navbar.classList.remove("scrolled");
    }
});

// Welcome Message
window.addEventListener("load", function() {
    console.log("Welcome to M. Ammar's Portfolio Website!");
});
