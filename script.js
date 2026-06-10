// --- Theme Toggle ---
const themeToggleBtn = document.getElementById('theme-toggle');
const htmlElement = document.documentElement;

// Minimalist SVG Icons
const sunIcon = `<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>`;

const moonIcon = `<svg viewBox="0 0 24 24"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>`;

// Check for saved theme preference
const savedTheme = localStorage.getItem('theme');
if (savedTheme) {
    htmlElement.setAttribute('data-theme', savedTheme);
    updateThemeIcon(savedTheme);
} else {
    // Set initial icon based on default HTML data-theme attribute
    updateThemeIcon(htmlElement.getAttribute('data-theme'));
}

themeToggleBtn.addEventListener('click', () => {
    const currentTheme = htmlElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    htmlElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    updateThemeIcon(newTheme);
});

function updateThemeIcon(theme) {
    // Shows Moon in light mode (to switch to dark), and Sun in dark mode (to switch to light)
    themeToggleBtn.innerHTML = theme === 'dark' ? sunIcon : moonIcon;
}

// --- Mobile Navigation Drawer ---
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');
const menuOverlay = document.querySelector('.menu-overlay');

function toggleMenu() {
    hamburger.classList.toggle('active');
    navLinks.classList.toggle('active');
    menuOverlay.classList.toggle('active');
    
    // Prevent background scrolling when menu is open
    if (navLinks.classList.contains('active')) {
        document.body.style.overflow = 'hidden';
    } else {
        document.body.style.overflow = 'auto';
    }
}

// Open/Close via Hamburger
hamburger.addEventListener('click', toggleMenu);

// Close menu if user clicks on the blurred background overlay
menuOverlay.addEventListener('click', toggleMenu);

// Close mobile nav when clicking a link
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        if (navLinks.classList.contains('active')) {
            toggleMenu();
        }
    });
});

// --- Sticky Navbar & Active Link Highlight ---
const navbar = document.getElementById('navbar');
const sections = document.querySelectorAll('section');
const navItems = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
    // Sticky Nav
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }

    // Active Link
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= (sectionTop - sectionHeight / 3)) {
            current = section.getAttribute('id');
        }
    });

    navItems.forEach(a => {
        a.classList.remove('active');
        if (a.getAttribute('href').includes(current)) {
            a.classList.add('active');
        }
    });
});

// --- Scroll Progress Bar ---
const scrollProgress = document.getElementById('scroll-progress');

window.addEventListener('scroll', () => {
    // How far the user has scrolled down
    const scrollPosition = document.documentElement.scrollTop || document.body.scrollTop;
    
    // Total scrollable height of the entire page
    const totalHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    
    // Calculate the percentage
    const scrollPercentage = (scrollPosition / totalHeight) * 100;
    
    // Apply that percentage to the width of the progress bar
    scrollProgress.style.width = scrollPercentage + '%';
});

// --- Typing Animation ---
const typingText = document.getElementById('typing-text');
const phrases = ["Cloud Computing Student", "Aspiring Software Developer"];
let phraseIndex = 0;
let charIndex = 0;
let isDeleting = false;

function type() {
    const currentPhrase = phrases[phraseIndex];
    
    if (isDeleting) {
        typingText.textContent = currentPhrase.substring(0, charIndex - 1);
        charIndex--;
    } else {
        typingText.textContent = currentPhrase.substring(0, charIndex + 1);
        charIndex++;
    }

    let typeSpeed = isDeleting ? 50 : 50;

    if (!isDeleting && charIndex === currentPhrase.length) {
        typeSpeed = 1000; // Pause at end of word
        isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
        typeSpeed = 500; // Pause before typing new word
    }

    setTimeout(type, typeSpeed);
}
// Start typing animation
setTimeout(type, 1000);

// --- Screen-Aware Staggered Scroll Reveal Animations ---
const reveals = document.querySelectorAll('.reveal');

// Check if the user is on a mobile device (less than 768px wide)
const isMobile = window.innerWidth <= 768;

// Optimize settings for mobile vs desktop
const observerOptions = {
    // Trigger earlier on mobile so the user doesn't see empty space
    threshold: isMobile ? 0.05 : 0.15, 
    // Adds a slight buffer zone at the bottom of the screen
    rootMargin: "0px 0px -50px 0px" 
};

const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active'); 

            const staggerElements = entry.target.querySelectorAll('.project-card, .skill-card');
            
            if (staggerElements.length > 0) {
                staggerElements.forEach((el, index) => {
                    // Use a lightning-fast 40ms delay on mobile, and 100ms on desktop
                    const delay = isMobile ? 40 : 100; 
                    
                    setTimeout(() => {
                        el.style.opacity = '1';
                        el.style.transform = 'translateY(0) scale(1)';
                    }, index * delay); 
                });
            }
            
            observer.unobserve(entry.target); 
        }
    });
}, observerOptions);

reveals.forEach(reveal => {
    const staggerElements = reveal.querySelectorAll('.project-card, .skill-card');
    staggerElements.forEach(el => {
        el.style.opacity = '0';
        // Use a smaller jump distance on mobile to prevent layout thrashing
        const jumpDistance = isMobile ? '10px' : '20px';
        el.style.transform = `translateY(${jumpDistance}) scale(0.95)`;
        el.style.transition = 'opacity 0.5s ease, transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)';
    });
    
    revealObserver.observe(reveal);
});


// --- Modal Logic ---
function openModal(modalId) {
    const modal = document.getElementById(modalId);
    modal.classList.add('active');
    document.body.style.overflow = 'hidden'; // Prevent background scrolling
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
}

// Close modal when clicking outside content
window.addEventListener('click', (e) => {
    if (e.target.classList.contains('modal')) {
        e.target.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
});

// --- Form Validation ---
const form = document.getElementById('contact-form');

form.addEventListener('submit', (e) => {
    e.preventDefault();
    let isValid = true;

    const name = document.getElementById('name');
    const email = document.getElementById('email');
    const message = document.getElementById('message');

    // Name Validation
    if (name.value.trim() === '') {
        showError(name, 'Name is required');
        isValid = false;
    } else {
        clearError(name);
    }

    // Email Validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.value.trim())) {
        showError(email, 'Please enter a valid email address');
        isValid = false;
    } else {
        clearError(email);
    }

    // Message Validation
    if (message.value.trim() === '') {
        showError(message, 'Message is required');
        isValid = false;
    } else {
        clearError(message);
    }

    if (isValid) {
        const btn = form.querySelector('.submit-btn');
        const originalText = btn.textContent;
        btn.textContent = 'Sending...';
        btn.style.opacity = '0.7';
        btn.disabled = true;

        fetch(form.action, {
            method: 'POST',
            body: new FormData(form),
            headers: {
                'Accept': 'application/json'
            }
        })
        .then(response => {
            if (response.ok) {
                return response.json();
            }
            return response.json().then(data => {
                throw new Error((data && data.error) ? data.error : 'Unable to send message');
            });
        })
        .then(() => {
            alert('Message sent successfully!');
            form.reset();
        })
        .catch(error => {
            console.error('Formspree error:', error);
            alert('Message could not be sent. Please try again later.');
        })
        .finally(() => {
            btn.textContent = originalText;
            btn.style.opacity = '1';
            btn.disabled = false;
        });
    }
});

function showError(input, message) {
    const errorSpan = document.getElementById(`${input.id}-error`);
    errorSpan.textContent = message;
    errorSpan.style.display = 'block';
    input.style.borderColor = '#ff3b30';
}

function clearError(input) {
    const errorSpan = document.getElementById(`${input.id}-error`);
    errorSpan.style.display = 'none';
    input.style.borderColor = 'var(--glass-border)';
}

// --- Back to Top Button ---
const backToTopBtn = document.getElementById('back-to-top');

window.addEventListener('scroll', () => {
    if (window.scrollY > 500) {
        backToTopBtn.classList.add('visible');
    } else {
        backToTopBtn.classList.remove('visible');
    }
});

backToTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

// Set current year in footer
document.getElementById('year').textContent = new Date().getFullYear();