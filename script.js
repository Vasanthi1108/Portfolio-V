// --- Navbar Scroll Effect ---
const navbar = document.querySelector('.navbar');
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');
const navItems = document.querySelectorAll('.nav-item');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// --- Mobile Menu Toggle ---
hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    
    // Toggle icon (bars to times)
    const icon = hamburger.querySelector('i');
    if (navLinks.classList.contains('active')) {
        icon.classList.remove('fa-bars');
        icon.classList.add('fa-times');
    } else {
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
    }
});

// Close mobile menu when a link is clicked
navItems.forEach(item => {
    item.addEventListener('click', () => {
        navLinks.classList.remove('active');
        const icon = hamburger.querySelector('i');
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
    });
});

// --- Scroll Reveal Animation ---
const reveals = document.querySelectorAll('.reveal');

function revealOnScroll() {
    const windowHeight = window.innerHeight;
    const elementVisible = 150;

    reveals.forEach(reveal => {
        const elementTop = reveal.getBoundingClientRect().top;
        if (elementTop < windowHeight - elementVisible) {
            reveal.classList.add('active');
        }
    });
}

window.addEventListener('scroll', revealOnScroll);
// Trigger once on load
revealOnScroll();

// --- Active Nav Link Highlight ---
const sections = document.querySelectorAll('section');

window.addEventListener('scroll', () => {
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (scrollY >= (sectionTop - sectionHeight / 3)) {
            current = section.getAttribute('id');
        }
    });

    navItems.forEach(item => {
        item.classList.remove('active');
        if (item.getAttribute('href') === `#${current}`) {
            item.classList.add('active');
        }
    });
});

// --- Spark Cursor ---
const cursorCore = document.createElement('div');
cursorCore.className = 'cursor-core';
document.body.appendChild(cursorCore);

let lastSparkTime = 0;

window.addEventListener('mousemove', (e) => {
    if (window.innerWidth < 992) return;
    
    const posX = e.clientX;
    const posY = e.clientY;

    cursorCore.style.left = `${posX}px`;
    cursorCore.style.top = `${posY}px`;

    // Emit sparks smoothly
    const now = Date.now();
    if (now - lastSparkTime > 30) {
        createSpark(posX, posY);
        lastSparkTime = now;
    }
});

function createSpark(x, y) {
    const spark = document.createElement('div');
    spark.className = 'sparkle';
    document.body.appendChild(spark);
    
    const offsetX = (Math.random() - 0.5) * 20;
    const offsetY = (Math.random() - 0.5) * 20;
    
    spark.style.left = `${x + offsetX}px`;
    spark.style.top = `${y + offsetY}px`;
    
    const colors = ['rgba(59, 130, 246, 0.8)', 'rgba(6, 182, 212, 0.8)', 'rgba(139, 92, 246, 0.8)'];
    spark.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
    spark.style.boxShadow = `0 0 10px ${spark.style.backgroundColor}`;
    
    setTimeout(() => {
        spark.remove();
    }, 800);
}

const interactables = document.querySelectorAll('a, button, .project-card, .nav-item, .contact-card');
interactables.forEach(el => {
    el.addEventListener('mouseenter', () => {
        if (window.innerWidth >= 992) cursorCore.classList.add('hovered');
    });
    el.addEventListener('mouseleave', () => {
        if (window.innerWidth >= 992) cursorCore.classList.remove('hovered');
    });
});
