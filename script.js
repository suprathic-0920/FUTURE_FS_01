/* --- script.js --- */

// Smooth Scrolling
document.querySelectorAll('.nav-links a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault(); 
        
        const targetId = this.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        targetSection.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    });
});

// Contact Form Handlers with EmailJS
const contactForm = document.getElementById('contact-form');
const submitBtn = contactForm.querySelector('button[type="submit"]');

contactForm.addEventListener('submit', function(e) {
    e.preventDefault(); 

    // Visual feedback while sending
    const originalBtnText = submitBtn.innerHTML;
    submitBtn.innerHTML = 'Sending... <i class="fas fa-spinner fa-spin"></i>';

    // Sending the form data using EmailJS
    emailjs.sendForm('service_48w9mcd', 'template_vufay0m', this)
        .then(function() {
            alert("Super! Your message has been sent successfully. 🚀");
            contactForm.reset(); 
            submitBtn.innerHTML = originalBtnText; 
        }, function(error) {
            alert("Oops! Something went wrong. Error: " + JSON.stringify(error));
            submitBtn.innerHTML = originalBtnText;
        });
});

// Scroll Reveal Logic
function revealElements() {
    const reveals = document.querySelectorAll('.reveal');

    for (let i = 0; i < reveals.length; i++) {
        const windowHeight = window.innerHeight;
        const elementTop = reveals[i].getBoundingClientRect().top;
        const elementVisible = 100; 

        if (elementTop < windowHeight - elementVisible) {
            reveals[i].classList.add('active');
        } else {
            reveals[i].classList.remove('active'); 
        }
    }
}

window.addEventListener('scroll', revealElements);
revealElements(); 

// Dynamic Typing Effect
const dynamicText = document.querySelector('.dynamic-text');
const words = ["Computer Science Engineering Student.", "Aspiring Full Stack Developer.", "Problem Solver."];
let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeEffect() {
    const currentWord = words[wordIndex];
    
    if (isDeleting) {
        dynamicText.textContent = currentWord.substring(0, charIndex - 1);
        charIndex--;
    } else {
        dynamicText.textContent = currentWord.substring(0, charIndex + 1);
        charIndex++;
    }

    let typeSpeed = isDeleting ? 50 : 100;

    if (!isDeleting && charIndex === currentWord.length) {
        typeSpeed = 2000; 
        isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        wordIndex++;
        if (wordIndex >= words.length) {
            wordIndex = 0; 
        }
        typeSpeed = 500; 
    }

    setTimeout(typeEffect, typeSpeed);
}

document.addEventListener("DOMContentLoaded", () => {
    if(dynamicText) {
        setTimeout(typeEffect, 1000); 
    }
});