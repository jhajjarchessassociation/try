// Jhajjar Chess Association - Animation Logic

// Initialize GSAP
gsap.registerPlugin(ScrollTrigger);

// 1. Custom Cursor Follower
function initCursor() {
    const cursor = document.querySelector('.cursor-follower');

    if (cursor) {
        document.addEventListener('mousemove', (e) => {
            gsap.to(cursor, {
                x: e.clientX,
                y: e.clientY,
                duration: 0.1,
                ease: 'power2.out'
            });
        });

        // Hover effects
        const hoverTargets = document.querySelectorAll('a, .btn, .feature-card, .glass-card');
        hoverTargets.forEach(target => {
            target.addEventListener('mouseenter', () => {
                gsap.to(cursor, {
                    scale: 3,
                    backgroundColor: 'rgba(212, 175, 55, 0.1)',
                    borderColor: 'transparent',
                    duration: 0.3
                });
            });

            target.addEventListener('mouseleave', () => {
                gsap.to(cursor, {
                    scale: 1,
                    backgroundColor: 'rgba(212, 175, 55, 0.3)',
                    borderColor: '#d4af37',
                    duration: 0.3
                });
            });
        });
    }
}

// 2. Header Animations (For ALL pages - same as home page)
function initHeaderAnimations() {
    const tl = gsap.timeline();

    // Logo animation
    tl.from('.logo', {
        y: -50,
        opacity: 0,
        duration: 1,
        ease: 'power3.out'
    })
        // Nav links animation with stagger
        .from('.nav-links li', {
            y: -20,
            opacity: 0,
            stagger: 0.1,
            duration: 0.8,
            ease: 'back.out(1.7)'
        }, '-=0.5');
}

// 3. Hero Section Animations (Only for Home Page)
function initHeroAnimations() {
    // Only run if we are on the home page with the hero section
    if (!document.querySelector('.hero-3d')) return;

    const tl = gsap.timeline({ delay: 0.5 }); // Start after header

    // Hero content animations
    tl.from('.glitch-text', {
        scale: 0.8,
        opacity: 0,
        filter: 'blur(10px)',
        duration: 0.6,
        ease: 'expo.out'
    })
        .from('.sub-hero', {
            x: -50,
            opacity: 0,
            duration: 0.6,
            ease: 'power2.out'
        }, '-=0.4')
        .from('.hero-desc', {
            y: 20,
            opacity: 0,
            duration: 0.6
        }, '-=0.4')
        .from('.hero-btns .btn', {
            y: 20,
            autoAlpha: 0, // Better than opacity
            stagger: 0.2,
            duration: 0.8,
            clearProps: 'all' // Ensure buttons are fully visible and interactable after animation
        }, '-=0.4')
        .from('.hero-main-image', {
            y: 50,
            opacity: 0,
            duration: 1.0,
            ease: 'power3.out'
        }, '-=0.6');

    // Mouse Parallax for Hero
    document.addEventListener('mousemove', (e) => {
        const x = (window.innerWidth / 2 - e.clientX) / 20;
        const y = (window.innerHeight / 2 - e.clientY) / 20;

        gsap.to('.hero-main-image', { x: x, y: y, duration: 1, ease: 'power1.out' });
    });
}

// 4. General Page Animations (For all pages)
function initGeneralAnimations() {
    // Animate Page Headers (h1 that are NOT in hero-3d) - same timing as home page
    const pageHeaders = document.querySelectorAll('h1:not(.hero-3d h1)');
    if (pageHeaders.length > 0) {
        gsap.from(pageHeaders, {
            y: 50,
            opacity: 0,
            duration: 0.6, // Same as hero glitch-text
            delay: 0.5, // Same delay as hero section
            ease: 'expo.out', // Same easing as hero
            stagger: 0.2
        });
    }

    // Animate page descriptions (paragraphs right after h1)
    const pageDescs = document.querySelectorAll('h1:not(.hero-3d h1) + p');
    if (pageDescs.length > 0) {
        gsap.from(pageDescs, {
            y: 20,
            opacity: 0,
            duration: 0.6,
            delay: 0.9, // After header
            ease: 'power2.out'
        });
    }

    // Animate Section Titles
    const sectionTitles = document.querySelectorAll('.section-title, h2:not(.news-header h2)');
    sectionTitles.forEach(title => {
        gsap.from(title, {
            scrollTrigger: {
                trigger: title,
                start: 'top 85%',
                toggleActions: 'play none none reverse'
            },
            y: 30,
            opacity: 0,
            duration: 0.8, // Slower
            ease: 'power2.out'
        });
    });

    // Animate glass cards with slower timing
    const glassCards = document.querySelectorAll('.glass-card:not(.feature-card)');
    if (glassCards.length > 0) {
        ScrollTrigger.batch(glassCards, {
            onEnter: batch => gsap.from(batch, {
                y: 60, // Less movement
                opacity: 0,
                rotation: 2, // Less rotation
                stagger: 0.2, // Slower stagger
                duration: 1.2, // Slower duration
                ease: 'power2.out', // Smoother easing
                overwrite: true,
                clearProps: 'all' // Clear properties after animation
            }),
            start: 'top 75%',
            once: true // Only animate once
        });
    }

    // Animate other content with slower timing
    ScrollTrigger.batch('.news-item, .footer-col, .grid-2 > div', {
        onEnter: batch => gsap.from(batch, {
            y: 40, // Less movement
            opacity: 0,
            stagger: 0.15, // Slower stagger
            duration: 1.0, // Slower
            ease: 'power2.out',
            overwrite: true,
            clearProps: 'all' // Clear properties after animation
        }),
        start: 'top 80%',
        once: true // Only animate once
    });
}

// 5. Specific Scroll Animations
function initScrollAnimations() {
    // Features Stagger (Specific for Why Play section)
    const featureCards = document.querySelectorAll('.feature-card');
    if (featureCards.length > 0) {
        gsap.from(featureCards, {
            scrollTrigger: {
                trigger: '.features-grid',
                start: 'top 80%',
                toggleActions: 'play none none none',
                once: true
            },
            y: 60,
            opacity: 0,
            rotation: 2,
            stagger: 0.2,
            duration: 1.0,
            ease: 'power2.out',
            clearProps: 'all'
        });
    }
}

// 6. Mobile Menu
function initMobileMenu() {
    if (window.mobileMenuInitialized) return;
    window.mobileMenuInitialized = true;

    document.addEventListener('click', (e) => {
        const menuBtn = e.target.closest('.mobile-menu-btn');
        const navLinks = document.querySelector('.nav-links');

        // Toggle Menu
        if (menuBtn && navLinks) {
            e.stopPropagation();
            navLinks.classList.toggle('active');

            const icon = menuBtn.querySelector('i');
            if (navLinks.classList.contains('active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-xmark');
            } else {
                icon.classList.remove('fa-xmark');
                icon.classList.add('fa-bars');
            }
        }

        // Close when clicking outside
        if (navLinks && navLinks.classList.contains('active') && !navLinks.contains(e.target) && !e.target.closest('.mobile-menu-btn')) {
            navLinks.classList.remove('active');
            const icon = document.querySelector('.mobile-menu-btn i');
            if (icon) {
                icon.classList.remove('fa-xmark');
                icon.classList.add('fa-bars');
            }
        }
    });
}

// 7. Lightbox Logic
function initLightbox() {
    // Inject HTML if not present
    if (!document.getElementById('lightbox')) {
        const lightboxHTML = `
            <div id="lightbox" class="lightbox">
                <span class="close-lightbox">&times;</span>
                <img class="lightbox-content" id="lightbox-img">
            </div>
        `;
        document.body.insertAdjacentHTML('beforeend', lightboxHTML);
    }

    const lightbox = document.getElementById('lightbox');
    const closeBtn = document.querySelector('.close-lightbox');

    // Close on click
    if (closeBtn) {
        closeBtn.addEventListener('click', () => {
            lightbox.classList.remove('active');
            setTimeout(() => lightbox.style.display = 'none', 300);
        });
    }

    if (lightbox) {
        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox) {
                lightbox.classList.remove('active');
                setTimeout(() => lightbox.style.display = 'none', 300);
            }
        });
    }
}

function openLightbox(src) {
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');

    if (lightbox && lightboxImg) {
        lightboxImg.src = src;
        lightbox.style.display = 'flex';
        // Small delay to allow display:flex to apply before adding active class for transition
        setTimeout(() => lightbox.classList.add('active'), 10);
    }
}

// 8. Dynamic Content Loading (From Admin Panel / LocalStorage)
function loadDynamicContent() {
    // Function disabled in favor of Firebase, but structure kept for reference if needed
}

// Initialize everything
document.addEventListener('DOMContentLoaded', () => {
    try {
        initCursor();
        initHeaderAnimations();
        initHeroAnimations();
        initGeneralAnimations();
        initScrollAnimations();
        initMobileMenu();
        initLightbox();
    } catch (e) {
        console.error("Error in main.js initialization:", e);
    }
});

// Call mobile menu init immediately as fallback (safe due to delegation)
initMobileMenu();
