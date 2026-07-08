/* =====================================================
   PORTFOLIO JAVASCRIPT
   Part 1
   Author : Bhavithiran S Portfolio
=====================================================*/

/* ==========================
   Typing Animation
==========================*/

const typingElement = document.getElementById("typing");

const professions = [

    "MCA Student",

    "Machine Learning Enthusiast",

    "Aspiring Software Engineer",

    "Python Developer",

    "AI & Data Analytics Learner"

];

let professionIndex = 0;

let characterIndex = 0;

let deleting = false;

function typingEffect() {

    const currentText = professions[professionIndex];

    if (!deleting) {

        typingElement.textContent =
            currentText.substring(0, characterIndex + 1);

        characterIndex++;

        if (characterIndex === currentText.length) {

            deleting = true;

            setTimeout(typingEffect, 1800);

            return;

        }

    }

    else {

        typingElement.textContent =
            currentText.substring(0, characterIndex - 1);

        characterIndex--;

        if (characterIndex === 0) {

            deleting = false;

            professionIndex++;

            if (professionIndex >= professions.length) {

                professionIndex = 0;

            }

        }

    }

    setTimeout(

        typingEffect,

        deleting ? 60 : 110

    );

}

typingEffect();

/* ==========================
   Scroll To Top Button
==========================*/

const scrollButton = document.getElementById("scrollTop");

window.addEventListener("scroll", () => {

    if (window.scrollY > 500) {

        scrollButton.style.opacity = "1";

        scrollButton.style.visibility = "visible";

    }

    else {

        scrollButton.style.opacity = "0";

        scrollButton.style.visibility = "hidden";

    }

});

scrollButton.addEventListener("click", () => {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

});

/* ==========================
   Smooth Navigation
==========================*/

document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", function (e) {

        e.preventDefault();

        const target = document.querySelector(

            this.getAttribute("href")

        );

        if (target) {

            target.scrollIntoView({

                behavior: "smooth"

            });

        }

    });

});

/* ==========================
   Active Navigation Link
==========================*/

const sections = document.querySelectorAll("section");

const navLinks = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {

    let currentSection = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 120;

        const sectionHeight = section.clientHeight;

        if (

            pageYOffset >= sectionTop &&

            pageYOffset < sectionTop + sectionHeight

        ) {

            currentSection = section.getAttribute("id");

        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (

            link.getAttribute("href") === "#" + currentSection

        ) {

            link.classList.add("active");

        }

    });

});
/* =====================================================
   PORTFOLIO JAVASCRIPT
   Part 2
=====================================================*/

/* ==========================
   Mobile Navigation
==========================*/

const menuButton = document.querySelector(".menu-btn");

const navigation = document.querySelector(".nav-links");

menuButton.addEventListener("click", () => {

    navigation.classList.toggle("mobile-active");

    if (navigation.classList.contains("mobile-active")) {

        menuButton.innerHTML = '<i class="fas fa-times"></i>';

    } else {

        menuButton.innerHTML = '<i class="fas fa-bars"></i>';

    }

});

/* Close menu after clicking a link */

document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", () => {

        navigation.classList.remove("mobile-active");

        menuButton.innerHTML = '<i class="fas fa-bars"></i>';

    });

});

/* ==========================
   Scroll Reveal Animation
==========================*/

const revealElements = document.querySelectorAll(

    ".timeline-item, .skill-category, .tech-card, .course-card, .project-card, .certificate-card, .achievement-card, .objective-card, .contact-info, .contact-card"

);

const observer = new IntersectionObserver(

    (entries) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("show");

            }

        });

    },

    {

        threshold:0.15

    }

);

revealElements.forEach(element=>{

    element.classList.add("hidden");

    observer.observe(element);

});

/* ==========================
   Sticky Navbar Shadow
==========================*/

const header=document.querySelector("header");

window.addEventListener("scroll",()=>{

    if(window.scrollY>50){

        header.style.boxShadow="0 10px 30px rgba(0,0,0,.12)";

    }

    else{

        header.style.boxShadow="0 2px 10px rgba(0,0,0,.06)";

    }

});

/* ==========================
   Image Hover Effect
==========================*/

const profileImage=document.querySelector(".image-wrapper");

profileImage.addEventListener("mousemove",(e)=>{

    const rect=profileImage.getBoundingClientRect();

    const x=e.clientX-rect.left;

    const y=e.clientY-rect.top;

    const rotateY=(x-rect.width/2)/18;

    const rotateX=-(y-rect.height/2)/18;

    profileImage.style.transform=

    `perspective(900px)

     rotateX(${rotateX}deg)

     rotateY(${rotateY}deg)

     scale(1.04)`;

});

profileImage.addEventListener("mouseleave",()=>{

    profileImage.style.transform=

    "perspective(900px) rotateX(0) rotateY(0) scale(1)";

});

/* ==========================
   Button Ripple Effect
==========================*/

document.querySelectorAll(".btn").forEach(button=>{

    button.addEventListener("click",function(e){

        const circle=document.createElement("span");

        const diameter=Math.max(

            this.clientWidth,

            this.clientHeight

        );

        circle.style.width=diameter+"px";

        circle.style.height=diameter+"px";

        circle.style.left=e.offsetX-diameter/2+"px";

        circle.style.top=e.offsetY-diameter/2+"px";

        circle.classList.add("ripple");

        const ripple=this.getElementsByClassName("ripple")[0];

        if(ripple){

            ripple.remove();

        }

        this.appendChild(circle);

    });

});
/* =====================================================
   PORTFOLIO JAVASCRIPT
   Part 3
=====================================================*/

/* ==========================
   Dark Mode Toggle
==========================*/

const themeToggle = document.querySelector(".theme-toggle");

const body = document.body;

/* Load Saved Theme */

if (localStorage.getItem("theme") === "dark") {

    body.classList.add("dark-mode");

    themeToggle.innerHTML = '<i class="fas fa-sun"></i>';

}

themeToggle.addEventListener("click", () => {

    body.classList.toggle("dark-mode");

    if (body.classList.contains("dark-mode")) {

        localStorage.setItem("theme", "dark");

        themeToggle.innerHTML = '<i class="fas fa-sun"></i>';

    }

    else {

        localStorage.setItem("theme", "light");

        themeToggle.innerHTML = '<i class="fas fa-moon"></i>';

    }

});

/* ==========================
   Fade-In Hero Section
==========================*/

window.addEventListener("load", () => {

    document.querySelector(".hero").classList.add("hero-visible");

});

/* ==========================
   Animate Progress Bars
==========================*/

const progressBars = document.querySelectorAll(".progress-fill");

const progressObserver = new IntersectionObserver(

    (entries) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                const progress = entry.target.dataset.progress;

                entry.target.style.width = progress + "%";

            }

        });

    },

    {

        threshold: 0.4

    }

);

progressBars.forEach(bar => {

    progressObserver.observe(bar);

});

/* ==========================
   Keyboard Shortcut
==========================*/

document.addEventListener("keydown", (event) => {

    if (event.key.toLowerCase() === "t") {

        themeToggle.click();

    }

});

/* ==========================
   Console Welcome Message
==========================*/

console.log(

`%c
Welcome to Bhavithiran S Portfolio

MCA Student
Machine Learning Enthusiast
Aspiring Software Engineer

GitHub:
https://github.com/bhavithiransofficial-jp

`,

"color:#2563eb;font-size:16px;font-weight:bold;"

);

/* ==========================
   Initialization
==========================*/

document.addEventListener("DOMContentLoaded", () => {

    scrollButton.style.opacity = "0";

    scrollButton.style.visibility = "hidden";

});
