// Register GSAP ScrollTrigger
gsap.registerPlugin(ScrollTrigger);

// --- Custom Cursor Logic ---
const cursorDot = document.querySelector('.cursor-dot');
const cursorOutline = document.querySelector('.cursor-outline');
const hoverTriggers = document.querySelectorAll('.hover-trigger');

window.addEventListener('mousemove', (e) => {
    const posX = e.clientX;
    const posY = e.clientY;

    // Dot follows instantly
    cursorDot.style.left = `${posX}px`;
    cursorDot.style.top = `${posY}px`;

    // Outline follows with slight delay
    cursorOutline.animate({
        left: `${posX}px`,
        top: `${posY}px`
    }, { duration: 500, fill: "forwards" });
});

// Hover Effect for Cursor
hoverTriggers.forEach(trigger => {
    trigger.addEventListener('mouseenter', () => document.body.classList.add('hovering'));
    trigger.addEventListener('mouseleave', () => document.body.classList.remove('hovering'));
});

// --- Preloader Animation ---
const tlLoader = gsap.timeline();

tlLoader.to(".loader-bar", {
    width: "100%",
    duration: 1.5,
    ease: "power2.inOut"
})
.to([".loader-text", ".loader-subtext"], {
    y: -100,
    opacity: 0,
    duration: 0.5
})
.to(".preloader", {
    y: "-100%",
    duration: 1,
    ease: "expo.inOut"
})
.from(".hero-title div", {
    y: 100,
    opacity: 0,
    stagger: 0.2,
    duration: 1,
    ease: "power4.out"
}, "-=0.5")
.from(".hero-subtitle", {
    y: 20,
    opacity: 0,
    duration: 1
}, "-=0.8")
.from("nav", {
    y: -100,
    duration: 1,
    ease: "power2.out"
}, "-=1");

// --- Parallax Hero ---
gsap.to(".hero-bg", {
    scrollTrigger: {
        trigger: ".hero",
        start: "top top",
        end: "bottom top",
        scrub: true
    },
    y: 200,
    scale: 1
});

// --- Horizontal Scroll Section ---
// Only activate on Desktop for horizontal, vertical stack on mobile
if (window.innerWidth > 1024) {
    let projectsSection = document.querySelector(".projects-container");
    
    gsap.to(projectsSection, {
        x: () => -(projectsSection.scrollWidth - window.innerWidth),
        ease: "none",
        scrollTrigger: {
            trigger: ".projects-wrapper",
            pin: true,
            scrub: 1,
            end: () => "+=" + projectsSection.scrollWidth
        }
    });
}

// --- Animated Stats Counter ---
const stats = document.querySelectorAll('.stat-number');

stats.forEach(stat => {
    let target = +stat.getAttribute('data-target');
    
    gsap.to(stat, {
        innerText: target,
        duration: 2,
        snap: { innerText: 1 },
        scrollTrigger: {
            trigger: ".stats-section",
            start: "top 80%"
        }
    });
});

// --- Mortgage Calculator Logic (Updated for INR) ---
const propValue = document.getElementById('prop-value');
const downPayment = document.getElementById('down-payment');
const valDisplay = document.getElementById('val-display');
const dpDisplay = document.getElementById('dp-display');
const monthlyDisplay = document.getElementById('monthly-payment');

function calculateMortgage() {
    let P = propValue.value - downPayment.value; // Principal
    let r = 0.085 / 12; // Monthly interest rate (Updated to 8.5% for Indian market context)
    let n = 20 * 12; // Number of payments (20 years)

    // Formula: M = P [ i(1 + i)^n ] / [ (1 + i)^n – 1 ]
    let M = P * (r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);

    // Format using Indian locale (en-IN) for Lakhs/Crores
    valDisplay.textContent = `₹${parseInt(propValue.value).toLocaleString('en-IN')}`;
    dpDisplay.textContent = `₹${parseInt(downPayment.value).toLocaleString('en-IN')}`;
    
    if(P > 0) {
        monthlyDisplay.textContent = Math.round(M).toLocaleString('en-IN');
    } else {
        monthlyDisplay.textContent = "0";
    }
}

if(propValue && downPayment) {
    propValue.addEventListener('input', calculateMortgage);
    downPayment.addEventListener('input', calculateMortgage);
    // Initial Calc
    calculateMortgage();
}

// --- Hide Nav on Scroll Down, Show on Up ---
let lastScroll = 0;
const navbar = document.querySelector('nav');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > lastScroll && currentScroll > 100) {
        navbar.classList.add('hidden');
    } else {
        navbar.classList.remove('hidden');
    }
    lastScroll = currentScroll;
});