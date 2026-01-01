// Global UI Elements Cache
const cursorDot = document.querySelector(".cursor-dot");
const cursorOutline = document.querySelector(".cursor-outline");
const neuralCanvas = document.getElementById("neuralCanvas");
const mainViewport = document.getElementById("main-viewport");
const widgets = document.querySelectorAll(".floating-widget");

// Digital Signature
console.log('%c RAMADAN MEDHAT %c AI ENGINEER PORTFOLIO 5030 ', 'background: #007AFF; color: #fff; padding: 5px; border-radius: 5px 0 0 5px;', 'background: #1d1d1f; color: #fff; padding: 5px; border-radius: 0 5px 5px 0;');

// Tab Switching
window.openTab = function (evt, tabName) {
    var i, tabcontent, tablinks;
    tabcontent = document.getElementsByClassName("tab-content");
    for (i = 0; i < tabcontent.length; i++) {
        tabcontent[i].style.display = "none";
        tabcontent[i].classList.remove("active-tab");
    }
    tablinks = document.getElementsByClassName("tab-link");
    for (i = 0; i < tablinks.length; i++) {
        tablinks[i].className = tablinks[i].className.replace(" active", "");
    }
    document.getElementById(tabName).style.display = "block";
    document.getElementById(tabName).classList.add("active-tab");
    evt.currentTarget.className += " active";
}

const scrollIndicator = document.getElementById('scrollIndicator');
const scrollData = document.getElementById('scrollData');

// Magnetic Constants
const MAGNETIC_STRENGTH = 0.25;
const TRIGGER_DISTANCE = 100;

// Hacker Text Effect (Premium Edition)
class HackerText {
    constructor(el) {
        this.el = el;
        this.chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ1234567890';
        this.originalText = el.innerText;
        this.update = this.update.bind(this);
    }

    setText(newText) {
        this.originalText = newText; // update target
        const oldText = this.el.innerText;
        const length = Math.max(oldText.length, newText.length);
        const promise = new Promise((resolve) => this.resolve = resolve);
        this.queue = [];
        for (let i = 0; i < length; i++) {
            const from = oldText[i] || '';
            const to = newText[i] || '';
            const start = Math.floor(Math.random() * 20); // Faster
            const end = start + Math.floor(Math.random() * 20);
            this.queue.push({ from, to, start, end });
        }
        cancelAnimationFrame(this.frameRequest);
        this.frame = 0;
        this.update();
        return promise;
    }

    update() {
        let output = '';
        let complete = 0;
        for (let i = 0, n = this.queue.length; i < n; i++) {
            let { from, to, start, end, char } = this.queue[i];
            if (this.frame >= end) {
                complete++;
                output += to;
            } else if (this.frame >= start) {
                if (!char || Math.random() < 0.28) {
                    char = this.randomChar();
                    this.queue[i].char = char;
                }
                output += `<span class="dud" style="color: var(--primary-color)">${char}</span>`;
            } else {
                output += from;
            }
        }
        this.el.innerHTML = output;
        if (complete === this.queue.length) {
            this.resolve();
        } else {
            this.frameRequest = requestAnimationFrame(this.update);
            this.frame++;
        }
    }

    randomChar() {
        return this.chars[Math.floor(Math.random() * this.chars.length)];
    }
}

// Reveal Animations & Text Scramble
const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px"
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');

            // Trigger Text Scramble for Titles
            if (entry.target.classList.contains('section-title') || entry.target.tagName === 'H3') {
                if (!entry.target.dataset.scrambled) {
                    const fx = new HackerText(entry.target);
                    fx.setText(entry.target.innerText);
                    entry.target.dataset.scrambled = "true";
                }
            }
        }
    });
}, observerOptions);

document.querySelectorAll('section, .about-card, .project-card, .section-title').forEach(el => {
    el.classList.add('reveal');
    observer.observe(el);
});

// Staggered Reveal for Bento Items
document.querySelectorAll('.bento-item').forEach((item, index) => {
    item.style.transitionDelay = `${index * 0.1}s`;
    item.classList.add('reveal');
    observer.observe(item);
});

// Scroll Progress Bar
window.onscroll = function () {
    const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (winScroll / height) * 100;
    document.getElementById("progress-bar").style.width = scrolled + "%";
};

// Typing Effect
const typedTextSpan = document.querySelector(".typed-text");
const textArray = ["AI Engineer", "Data Scientist", "Python Developer", "Problem Solver"];
const typingDelay = 100;
const erasingDelay = 50;
const newTextDelay = 2000; // Delay between current and next text
let textArrayIndex = 0;
let charIndex = 0;

function type() {
    if (charIndex < textArray[textArrayIndex].length) {
        if (!typedTextSpan.classList.contains("typing")) typedTextSpan.classList.add("typing");
        typedTextSpan.textContent += textArray[textArrayIndex].charAt(charIndex);
        charIndex++;
        setTimeout(type, typingDelay);
    } else {
        typedTextSpan.classList.remove("typing");
        setTimeout(erase, newTextDelay);
    }
}

function erase() {
    if (charIndex > 0) {
        if (!typedTextSpan.classList.contains("typing")) typedTextSpan.classList.add("typing");
        typedTextSpan.textContent = textArray[textArrayIndex].substring(0, charIndex - 1);
        charIndex--;
        setTimeout(erase, erasingDelay);
    } else {
        typedTextSpan.classList.remove("typing");
        textArrayIndex++;
        if (textArrayIndex >= textArray.length) textArrayIndex = 0;
        setTimeout(type, typingDelay + 1100);
    }
}

document.addEventListener("DOMContentLoaded", function () { // On DOM Load initiate the effect
    if (textArray.length) setTimeout(type, newTextDelay + 250);
});


// Set Dynamic Copyright Year
const yearSpan = document.getElementById('year');
if (yearSpan) yearSpan.textContent = new Date().getFullYear();

// Toast Notification System
function showToast(message, icon = 'info-circle') {
    const container = document.getElementById('toast-container');
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `<i class="fas fa-${icon}"></i> ${message}`;
    container.appendChild(toast);
    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateX(100%) scale(0.9)';
        setTimeout(() => toast.remove(), 500);
    }, 4000);
}

// Copy to Clipboard Utility
function copyToClipboard(text, label) {
    navigator.clipboard.writeText(text).then(() => {
        showToast(`${label} copied to clipboard!`, 'check-circle');
    });
}

document.addEventListener('mousemove', (e) => {
    const posX = e.clientX;
    const posY = e.clientY;

    cursorDot.style.left = `${posX}px`;
    cursorDot.style.top = `${posY}px`;

    cursorOutline.animate({
        left: `${posX}px`,
        top: `${posY}px`
    }, { duration: 50, fill: "forwards" });
});

// Neural Ripple on Click
document.addEventListener('click', (e) => {
    const ripple = document.createElement('div');
    ripple.className = 'neural-ripple';
    ripple.style.left = `${e.clientX}px`;
    ripple.style.top = `${e.clientY}px`;
    document.body.appendChild(ripple);
    setTimeout(() => ripple.remove(), 1000);

    addTerminalLog("Interaction pulse detected.");
});

// AI System Diagnostic Log Logic
const terminalContent = document.getElementById('terminal-content');
const logs = [
    "Neural link stabilized.",
    "Analyzing user pattern...",
    "Optimizing glass refraction...",
    "Vision synchronization 98%.",
    "Experience validated.",
    "Establishing secure link...",
    "Scanning personality nodes...",
    "Ramadan's core active.",
    "System efficiency: 100%.",
    "Futuristic UI engaged."
];

function addTerminalLog(customMsg) {
    if (!terminalContent) return;
    const line = document.createElement('div');
    line.className = 'terminal-line';
    line.textContent = `> ${customMsg || logs[Math.floor(Math.random() * logs.length)]}`;
    terminalContent.appendChild(line);

    // Sync Global Pulse
    const pulse = document.querySelector('.system-status-pulse');
    if (pulse) {
        pulse.classList.add('active');
        setTimeout(() => pulse.classList.remove('active'), 600);
    }

    if (terminalContent.children.length > 5) {
        terminalContent.removeChild(terminalContent.firstChild);
    }
}

// Periodic auto-logs
setInterval(() => addTerminalLog(), 4000);

// Cursor Hover States - Enhanced with Neural Lens
const interactables = document.querySelectorAll('a, button, .dock-item, .project-card, .btn-ios');
const textHeavy = document.querySelectorAll('p, .stat-item, .skill-pill, .bento-tag, .headline, .sub-headline');

interactables.forEach(el => {
    el.addEventListener('mouseenter', () => {
        cursorOutline.style.width = '80px';
        cursorOutline.style.height = '80px';
        cursorOutline.style.background = 'rgba(10, 132, 255, 0.1)';
    });
    el.addEventListener('mouseleave', () => {
        cursorOutline.style.width = '35px';
        cursorOutline.style.height = '35px';
        cursorOutline.style.background = 'radial-gradient(circle, var(--accent-glow) 0%, transparent 70%)';
    });
});

textHeavy.forEach(el => {
    el.addEventListener('mouseenter', () => cursorOutline.classList.add('lens-mode'));
    el.addEventListener('mouseleave', () => cursorOutline.classList.remove('lens-mode'));
});

// Magnetic Headlines (Parallax on Text)
const magneticHeadlines = document.querySelectorAll('.headline, .sub-headline, .section-title');
magneticHeadlines.forEach(text => {
    text.addEventListener('mousemove', (e) => {
        const rect = text.getBoundingClientRect();
        const x = (e.clientX - rect.left - rect.width / 2) * 0.2;
        const y = (e.clientY - rect.top - rect.height / 2) * 0.2;
        text.style.transform = `translate(${x}px, ${y}px)`;
    });
    text.addEventListener('mouseleave', () => {
        text.style.transform = 'translate(0, 0)';
    });
});

// Cinematic Preloader Logic
window.addEventListener('load', () => {
    const loader = document.getElementById('cinematic-preloader');
    if (!loader) return;

    // Intro Particles Engine
    const canvas = document.getElementById('introParticles');
    if (canvas) {
        const ctx = canvas.getContext('2d');
        let particles = [];
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;

        class Particle {
            constructor() {
                this.x = Math.random() * canvas.width;
                this.y = Math.random() * canvas.height;
                this.size = Math.random() * 2 + 0.5;
                this.speedX = Math.random() * 0.5 - 0.25;
                this.speedY = Math.random() * 0.5 - 0.25;
                this.opacity = Math.random() * 0.5 + 0.2;
            }
            update() {
                this.x += this.speedX;
                this.y += this.speedY;
                if (this.x > canvas.width) this.x = 0;
                if (this.x < 0) this.x = canvas.width;
                if (this.y > canvas.height) this.y = 0;
                if (this.y < 0) this.y = canvas.height;
            }
            draw() {
                ctx.fillStyle = `rgba(10, 132, 255, ${this.opacity})`;
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                ctx.fill();
            }
        }

        function init() {
            for (let i = 0; i < 100; i++) particles.push(new Particle());
        }

        function animate() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            particles.forEach(p => { p.update(); p.draw(); });
            requestAnimationFrame(animate);
        }
        init();
        animate();
    }

    const status = loader.querySelector('.intro-status');
    const introLogo = loader.querySelector('.intro-logo');

    // Scramble the logo name
    if (introLogo) {
        const fx = new HackerText(introLogo);
        fx.setText("RAMADAN MEDHAT");
    }

    setTimeout(() => { if (status) status.textContent = "Syncing Neural Pathways..."; }, 800);
    setTimeout(() => { if (status) status.textContent = "Interface Ready."; }, 1600);

    setTimeout(() => {
        loader.classList.add('loaded');

        // Reveal core elements
        document.querySelectorAll('.section, .hero-content, .hero-visual, .skills-dashboard').forEach((el, i) => {
            setTimeout(() => {
                el.classList.add('reveal-visible');
            }, 400 + (i * 150));
        });

        setTimeout(() => loader.remove(), 2500);
    }, 2200);
});


// Time Widget (Jordan Time)
function updateTime() {
    const timeDisplay = document.getElementById('current-time');
    if (timeDisplay) {
        const now = new Date();
        const options = { timeZone: 'Asia/Amman', hour: '2-digit', minute: '2-digit', hour12: true };
        timeDisplay.textContent = now.toLocaleTimeString('en-US', options);
    }
}
setInterval(updateTime, 1000);
updateTime();

// 3D Tilt, Magnetic, & Spotlight Engine
const interactiveElements = document.querySelectorAll('.bento-item, .project-card, .btn-ios, .dock-glass');

interactiveElements.forEach(el => {
    el.addEventListener('mousemove', (e) => {
        const rect = el.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = (y - centerY) / 12; // Adjusted for extreme polish
        const rotateY = (centerX - x) / 12;

        if (!el.classList.contains('dock-glass')) {
            el.style.transform = `perspective(1200px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.03, 1.03, 1.03)`;
        }

        // Update Spotlight Position (CSS variable)
        const mouseX = (x / rect.width) * 100;
        const mouseY = (y / rect.height) * 100;
        el.style.setProperty('--mouse-x', `${mouseX}%`);
        el.style.setProperty('--mouse-y', `${mouseY}%`);
    });

    el.addEventListener('mouseleave', () => {
        el.style.transform = `perspective(1200px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
    });
});

// Real-time Battery Widget
if ('getBattery' in navigator) {
    navigator.getBattery().then(function (battery) {
        function updateAllBatteryInfo() {
            const level = Math.round(battery.level * 100) + "%";
            const batteryDisplay = document.getElementById('battery-level');
            if (batteryDisplay) batteryDisplay.textContent = level;
        }
        updateAllBatteryInfo();
        battery.addEventListener('levelchange', updateAllBatteryInfo);
    });
}
if (neuralCanvas) {
    const ctx = neuralCanvas.getContext('2d');
    let width, height;
    let particles = [];

    // Configuration
    const particleCount = 70;
    const connectionDistance = 140;
    const mouseDistance = 180;

    function resize() {
        width = neuralCanvas.width = neuralCanvas.parentElement.offsetWidth;
        height = neuralCanvas.height = neuralCanvas.parentElement.offsetHeight;
    }
    window.addEventListener('resize', resize);
    resize();

    class Particle {
        constructor() {
            this.x = Math.random() * width;
            this.y = Math.random() * height;
            this.vx = (Math.random() - 0.5) * 1.5;
            this.vy = (Math.random() - 0.5) * 1.5;
            this.size = Math.random() * 2 + 1;
        }

        update() {
            this.x += this.vx;
            this.y += this.vy;
            if (this.x < 0 || this.x > width) this.vx *= -1;
            if (this.y < 0 || this.y > height) this.vy *= -1;
        }

        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fillStyle = getComputedStyle(document.body).getPropertyValue('--primary-color').trim();
            ctx.fill();
        }
    }

    for (let i = 0; i < particleCount; i++) particles.push(new Particle());

    let mouse = { x: null, y: null };
    document.addEventListener('mousemove', (e) => {
        const rect = neuralCanvas.getBoundingClientRect();
        mouse.x = e.clientX - rect.left;
        mouse.y = e.clientY - rect.top;
    });

    function animate() {
        ctx.clearRect(0, 0, width, height);

        particles.forEach(p => {
            p.update();
            p.draw();

            particles.forEach(q => {
                const dx = p.x - q.x;
                const dy = p.y - q.y;
                const dist = Math.sqrt(dx * dx + dy * dy);

                if (dist < connectionDistance) {
                    ctx.beginPath();
                    ctx.strokeStyle = `rgba(10, 132, 255, ${0.5 - dist / (connectionDistance * 2)})`;
                    ctx.lineWidth = 0.5;
                    ctx.moveTo(p.x, p.y);
                    ctx.lineTo(q.x, q.y);
                    ctx.stroke();
                }
            });

            if (mouse.x != null) {
                const dx = p.x - mouse.x;
                const dy = p.y - mouse.y;
                const dist = Math.sqrt(dx * dx + dy * dy);
                if (dist < mouseDistance) {
                    ctx.beginPath();
                    ctx.strokeStyle = `rgba(10, 132, 255, ${0.8 - dist / mouseDistance})`;
                    ctx.lineWidth = 1;
                    ctx.moveTo(p.x, p.y);
                    ctx.lineTo(mouse.x, mouse.y);
                    ctx.stroke();
                }
            }
        });
        requestAnimationFrame(animate);
    }
    animate();
}

// Theme Toggle Logic
const themeToggle = document.getElementById('theme-toggle');
const body = document.body;
// Note: icon is inside the button now
const icon = themeToggle ? themeToggle.querySelector('i') : null;

// Check Local Storage
if (localStorage.getItem('theme') === 'light') {
    body.classList.add('light-mode');
    if (icon) {
        icon.classList.remove('fa-moon');
        icon.classList.add('fa-sun');
    }
}

if (themeToggle) {
    themeToggle.addEventListener('click', () => {
        body.classList.toggle('light-mode');
        if (body.classList.contains('light-mode')) {
            localStorage.setItem('theme', 'light');
            if (icon) {
                icon.classList.remove('fa-moon');
                icon.classList.add('fa-sun');
            }
        } else {
            localStorage.setItem('theme', 'dark');
            if (icon) {
                icon.classList.remove('fa-sun');
                icon.classList.add('fa-moon');
            }
        }
    });
}

// Magnetic Effect for Dock Items & Buttons
const dockItems = document.querySelectorAll('.dock-item, .btn-ios, .social-icon');

dockItems.forEach(item => {
    item.addEventListener('mousemove', (e) => {
        const rect = item.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;

        // Strength of attraction
        const strength = 15; // Slightly gentler for smaller buttons
        const xMove = (x / rect.width) * strength;
        const yMove = (y / rect.height) * strength;

        item.style.transform = `translate(${xMove}px, ${yMove}px) scale(1.1)`; // Magnetic + Scale
    });

    item.addEventListener('mouseleave', () => {
        item.style.transform = ''; // Reset
    });
});

// 3D Perspective Scroll Engine & Unified Parallax
let lastScrollY = window.scrollY;
let scrollVelocity = 0;
let targetTilt = 0;
let currentTilt = 0;
let mouseX = 0, mouseY = 0;

// High-Performance Event Listeners
window.addEventListener('scroll', () => {
    const currentScroll = window.scrollY;
    scrollVelocity = (currentScroll - lastScrollY) * 0.1;
    lastScrollY = currentScroll;
    targetTilt = Math.min(Math.max(scrollVelocity, -3.5), 3.5);

    // Update Scroll Strip
    const totalHeight = document.body.scrollHeight - window.innerHeight;
    const progress = (currentScroll / totalHeight) * 100;
    if (scrollIndicator) scrollIndicator.style.height = `${progress}%`;
    if (scrollData) {
        const hex = Math.floor(progress).toString(16).padStart(2, '0').toUpperCase();
        scrollData.innerText = `0x${hex}`;
        scrollData.style.top = `${progress}%`;
    }
}, { passive: true });

document.addEventListener('mousemove', (e) => {
    mouseX = (e.clientX / window.innerWidth) - 0.5;
    mouseY = (e.clientY / window.innerHeight) - 0.5;
}, { passive: true });

// Unified Render Loop
function renderEngine() {
    // 1. Smooth 3D Tilt
    currentTilt += (targetTilt - currentTilt) * 0.08;
    if (mainViewport) {
        mainViewport.style.transform = `rotateX(${currentTilt}deg)`;
    }
    targetTilt *= 0.95;

    // 2. Holographic Parallax
    widgets.forEach((w, i) => {
        const factor = (i + 1) * 20;
        w.style.transform = `translate(${mouseX * factor}px, ${mouseY * factor}px) rotate(${mouseX * 8}deg)`;
    });

    // 3. Background Fluidity
    document.querySelectorAll('.shape').forEach((s, i) => {
        const factor = (i + 1) * 35;
        s.style.transform = `translate(${mouseX * factor}px, ${mouseY * factor}px)`;
    });

    // 4. Magnetic Navigation
    document.querySelectorAll('.dock-item, .btn-ios.primary').forEach(el => {
        const rect = el.getBoundingClientRect();
        const elX = rect.left + rect.width / 2;
        const elY = rect.top + rect.height / 2;

        const dist = Math.hypot(cursorX - elX, cursorY - elY);

        if (dist < TRIGGER_DISTANCE) {
            const pullX = (cursorX - elX) * MAGNETIC_STRENGTH;
            const pullY = (cursorY - elY) * MAGNETIC_STRENGTH;
            el.style.transform = `translate(${pullX}px, ${pullY}px) scale(1.05)`;
        } else {
            el.style.transform = '';
        }
    });

    requestAnimationFrame(renderEngine);
}
renderEngine();

let cursorX = 0, cursorY = 0;
document.addEventListener('mousemove', (e) => {
    cursorX = e.clientX;
    cursorY = e.clientY;
});

// Resume Modal Logic (Class-based for Transitions)
const modal = document.getElementById("resume-modal");
const cvBtns = document.querySelectorAll("#cv-btn, #resume-dock-btn");
const closeBtn = document.querySelector(".close-modal");

cvBtns.forEach(btn => {
    btn.onclick = function () {
        modal.classList.add('active');
        this.classList.add('scanning');
        setTimeout(() => this.classList.remove('scanning'), 1000);
    }
});

closeBtn.onclick = function () {
    modal.classList.remove('active');
}

window.onclick = function (event) {
    if (event.target == modal) {
        modal.classList.remove('active');
    }
}

// Contact Form Handling (Mock-up)
const contactForm = document.querySelector('.contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const btn = contactForm.querySelector('button');
        const originalText = btn.innerHTML;

        btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
        btn.style.pointerEvents = 'none';

        setTimeout(() => {
            showToast('Message sent successfully! Ramadan will reach out soon.', 'paper-plane');
            btn.innerHTML = '<i class="fas fa-check"></i> Sent';
            btn.style.background = '#34C759';
            contactForm.reset();

            setTimeout(() => {
                btn.innerHTML = originalText;
                btn.style.background = '';
                btn.style.pointerEvents = '';
            }, 3000);
        }, 2000);
    });
}

// Global Smooth Scroll Fix (Title Offset)
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const headerOffset = 100;
            const elementPosition = target.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

            window.scrollTo({
                top: offsetPosition,
                behavior: "smooth"
            });
        }
    });
});

// Scroll Spy (Active Dock Icon)
const sections = document.querySelectorAll('section, header');
const navLinks = document.querySelectorAll('.dock-item');

const observerSpy = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            let id = entry.target.getAttribute('id');
            // Remove active from all
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === '#' + id) {
                    link.classList.add('active');
                }
            });
        }
    });
}, { threshold: 0.5 }); // 50% section visible

sections.forEach(section => observerSpy.observe(section));

// Spotlight & Tilt Effect Tracker
document.querySelectorAll('.project-card, .bento-item').forEach(card => {
    card.addEventListener('mousemove', e => {
        const rect = card.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 100;
        const y = ((e.clientY - rect.top) / rect.height) * 100;
        card.style.setProperty('--mouse-x', `${x}%`);
        card.style.setProperty('--mouse-y', `${y}%`);
    });
});

// Set Dynamic Copyright Year Fix
const finalYearSpan = document.getElementById('year');
if (finalYearSpan) finalYearSpan.textContent = new Date().getFullYear();
