// ================= HAMBURGER MENU =================

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});

// ================= AOS ANIMATION =================

AOS.init({
    duration: 1000,
    offset: 100,
    once: false
});


// ================= BACK TO TOP BUTTON =================

// Create button dynamically
const topButton = document.createElement("button");

topButton.innerHTML = "↑";
topButton.id = "topBtn";

document.body.appendChild(topButton);


// Show button on scroll
window.addEventListener("scroll", () => {

    if(window.scrollY > 300){
        topButton.style.display = "block";
    }
    else{
        topButton.style.display = "none";
    }

});


// Scroll to top smoothly
topButton.addEventListener("click", () => {

    window.scrollTo({
        top:0,
        behavior:"smooth"
    });

});


// ================= ACTIVE NAVBAR LINK =================

const sections = document.querySelectorAll("section");
const navItems = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 150;
        const sectionHeight = section.clientHeight;

        if(window.scrollY >= sectionTop){
            current = section.getAttribute("id");
        }

    });

    navItems.forEach(link => {

        link.classList.remove("active");

        if(link.getAttribute("href") === "#" + current){
            link.classList.add("active");
        }

    });

});


// ================= BUTTON HOVER EFFECT =================

const buttons = document.querySelectorAll(".btn, .btn2");

buttons.forEach(button => {

    button.addEventListener("mouseover", () => {

        button.style.transform = "scale(1.05)";

    });

    button.addEventListener("mouseout", () => {

        button.style.transform = "scale(1)";

    });

});


// ================= PROJECT CARD EFFECT =================

const cards = document.querySelectorAll(".project-card");

cards.forEach(card => {

    card.addEventListener("mouseenter", () => {

        card.style.transform = "translateY(-15px)";

    });

    card.addEventListener("mouseleave", () => {

        card.style.transform = "translateY(0px)";

    });

});


// ================= SCROLL REVEAL EFFECT =================

window.addEventListener("scroll", () => {

    const reveals = document.querySelectorAll(
        ".skill-card, .project-card, .cert-card, .timeline-item"
    );

    reveals.forEach(item => {

        const windowHeight = window.innerHeight;
        const revealTop = item.getBoundingClientRect().top;
        const revealPoint = 100;

        if(revealTop < windowHeight - revealPoint){
            item.classList.add("show");
        }

    });

});