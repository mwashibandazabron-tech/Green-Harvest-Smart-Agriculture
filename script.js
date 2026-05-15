// ================= MOBILE MENU =================

const menuBtn = document.getElementById('menuBtn');
const navLinks = document.querySelector('.nav-links');

menuBtn.addEventListener('click', () => {

    navLinks.classList.toggle('active');

});


// ================= SMOOTH SCROLL =================

const links = document.querySelectorAll('a[href^="#"]');

links.forEach(link => {

    link.addEventListener('click', function(e){

        e.preventDefault();

        const target = document.querySelector(this.getAttribute('href'));

        target.scrollIntoView({
            behavior:'smooth'
        });

    });

});


// ================= HERO BUTTON =================

const heroBtn = document.querySelector('.hero-btn');

heroBtn.addEventListener('click', () => {

    alert("Welcome to Green Harvest Smart Agriculture Platform!");

});


// ================= ANIMATED COUNTERS =================

const counters = {

    farms:250,
    countries:45,
    farmers:15000

};

function animateCounter(id, target){

    let count = 0;

    const element = document.getElementById(id);

    const speed = target / 100;

    const interval = setInterval(() => {

        count += Math.ceil(speed);

        if(count >= target){

            count = target;

            clearInterval(interval);

        }

        element.innerText = count.toLocaleString();

    }, 30);

}


// ================= RUN COUNTERS =================

window.addEventListener('load', () => {

    animateCounter('farms', counters.farms);

    animateCounter('countries', counters.countries);

    animateCounter('farmers', counters.farmers);

});


// ================= NAVBAR BACKGROUND CHANGE =================

window.addEventListener('scroll', () => {

    const navbar = document.querySelector('.navbar');

    if(window.scrollY > 50){

        navbar.style.background = "#02140b";

    }

    else{

        navbar.style.background = "rgba(0,0,0,0.5)";

    }

});


// ================= SCROLL REVEAL ANIMATION =================

const revealElements = document.querySelectorAll(
    '.service-card, .tech-box, .gallery-box, .about-image'
);

window.addEventListener('scroll', revealOnScroll);

function revealOnScroll(){

    const triggerBottom = window.innerHeight * 0.85;

    revealElements.forEach(element => {

        const boxTop = element.getBoundingClientRect().top;

        if(boxTop < triggerBottom){

            element.classList.add('show');

        }

    });

}


// ================= CONTACT FORM =================

const form = document.querySelector('.contact-form');

form.addEventListener('submit', (e) => {

    e.preventDefault();

    alert("Message sent successfully!");

    form.reset();

});


// ================= TYPING EFFECT =================

const titleText = "Future Of Smart Agriculture";

const heroTitle = document.querySelector('.hero-content h1');

let index = 0;

heroTitle.innerHTML = "";

function typeEffect(){

    if(index < titleText.length){

        heroTitle.innerHTML += titleText.charAt(index);

        index++;

        setTimeout(typeEffect, 100);

    }

}

window.addEventListener('load', typeEffect);