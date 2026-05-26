const menuToggle = document.querySelector('.menu-toggle');
const navMenu = document.querySelector('.nav-menu');
const navbar = document.querySelector('.navbar');
const cursorGlow = document.querySelector('.cursor-glow');

if (menuToggle && navMenu) {
    menuToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        menuToggle.innerHTML = navMenu.classList.contains('active')
            ? '<i class="fas fa-times"></i>'
            : '<i class="fas fa-bars"></i>';
    });
}

document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', () => {
        navMenu?.classList.remove('active');
        if (menuToggle) menuToggle.innerHTML = '<i class="fas fa-bars"></i>';
    });
});

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const targetId = this.getAttribute('href');
        if (!targetId || targetId === '#') return;
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            e.preventDefault();
            window.scrollTo({ top: targetElement.offsetTop - 82, behavior: 'smooth' });
        }
    });
});

window.addEventListener('scroll', () => {
    navbar?.classList.toggle('scrolled', window.scrollY > 80);
    updateActiveNav();
});

function updateActiveNav() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-menu a');
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 120;
        if (window.scrollY >= sectionTop) current = section.getAttribute('id');
    });
    navLinks.forEach(link => {
        link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
    });
}

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
        }
    });
}, { threshold: 0.14 });

document.querySelectorAll('.section-reveal').forEach(section => revealObserver.observe(section));

const skillsSection = document.querySelector('#skills');
const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.querySelectorAll('.skill-level').forEach(level => {
                const targetWidth = level.style.width;
                level.style.width = '0';
                setTimeout(() => { level.style.width = targetWidth; }, 250);
            });
            skillObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.35 });
if (skillsSection) skillObserver.observe(skillsSection);

function typeRoles() {
    const typedRole = document.getElementById('typed-role');
    if (!typedRole) return;
    const roles = [
        'AI/ML Developer',
        'GATE 2026 Qualified Candidate',
        'Full Stack Project Builder',
        'Data Analytics Enthusiast',
        'Cloud & IT Infrastructure Learner'
    ];
    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    function type() {
        const currentRole = roles[roleIndex];
        typedRole.textContent = currentRole.substring(0, charIndex);
        if (!isDeleting && charIndex < currentRole.length) {
            charIndex++;
            setTimeout(type, 70);
        } else if (isDeleting && charIndex > 0) {
            charIndex--;
            setTimeout(type, 35);
        } else {
            isDeleting = !isDeleting;
            if (!isDeleting) roleIndex = (roleIndex + 1) % roles.length;
            setTimeout(type, isDeleting ? 1200 : 300);
        }
    }
    type();
}

function initTerminal() {
    const terminal = document.querySelector('.terminal-body');
    if (!terminal) return;
    terminal.querySelectorAll('.terminal-line').forEach((line, index) => {
        line.style.opacity = '0';
        line.style.transform = 'translateY(8px)';
        setTimeout(() => {
            line.style.transition = 'opacity .45s ease, transform .45s ease';
            line.style.opacity = '1';
            line.style.transform = 'translateY(0)';
        }, index * 260);
    });
}

function initTiltCards() {
    const cards = document.querySelectorAll('.project-card, .achievement-card, .cert-card, .lead-card, .stat');
    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const rotateX = ((y - rect.height / 2) / rect.height) * -6;
            const rotateY = ((x - rect.width / 2) / rect.width) * 6;
            card.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px)`;
        });
        card.addEventListener('mouseleave', () => {
            card.style.transform = '';
        });
    });
}

window.addEventListener('mousemove', (e) => {
    if (!cursorGlow) return;
    cursorGlow.style.left = `${e.clientX}px`;
    cursorGlow.style.top = `${e.clientY}px`;
});

document.addEventListener('DOMContentLoaded', () => {
    typeRoles();
    initTerminal();
    initTiltCards();
    updateActiveNav();
    const yearSpan = document.querySelector('#current-year');
    if (yearSpan) yearSpan.textContent = new Date().getFullYear();
});
