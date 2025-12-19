// ===================================
// LENIS SMOOTH SCROLL INITIALIZATION
// ===================================
const lenis = new Lenis({
    duration: 1.2,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    direction: 'vertical',
    gestureDirection: 'vertical',
    smooth: true,
    mouseMultiplier: 1,
    smoothTouch: false,
    touchMultiplier: 2,
    infinite: false,
});

// Lenis RAF (Request Animation Frame)
function raf(time) {
    lenis.raf(time);
    requestAnimationFrame(raf);
}
requestAnimationFrame(raf);

// Integrate Lenis with GSAP ScrollTrigger
lenis.on('scroll', ScrollTrigger.update);

gsap.ticker.add((time) => {
    lenis.raf(time * 1000);
});

gsap.ticker.lagSmoothing(0);

// ===================================
// GSAP REGISTRATION
// ===================================
gsap.registerPlugin(ScrollTrigger);

// ===================================
// HERO SECTION ANIMATIONS
// ===================================
const heroTimeline = gsap.timeline({
    defaults: {
        ease: 'power4.out',
    }
});

// Hero Image Reveal (Clip-path curtain effect)
heroTimeline.to('.hero-image', {
    clipPath: 'inset(0 0% 0 0)',
    duration: 1.8,
    ease: 'expo.inOut',
});

// Hero Title Words Stagger
heroTimeline.to('.word', {
    y: 0,
    opacity: 1,
    duration: 1.2,
    stagger: 0.1,
    ease: 'power4.out',
}, '-=1.2');

// Hero Subtitle
heroTimeline.to('.hero-subtitle', {
    y: 0,
    opacity: 1,
    duration: 1,
    ease: 'power3.out',
}, '-=0.6');

// Scroll Indicator
heroTimeline.to('.hero-scroll-indicator', {
    opacity: 1,
    duration: 0.8,
    ease: 'power2.out',
}, '-=0.4');

// ===================================
// HERO PARALLAX SCALE EFFECT
// ===================================
gsap.to('.hero-image', {
    scale: 1.15,
    scrollTrigger: {
        trigger: '.hero',
        start: 'top top',
        end: 'bottom top',
        scrub: 1.5,
    }
});

// ===================================
// ABOUT SECTION - REVEAL ON SCROLL
// ===================================
gsap.to('.about-content', {
    y: 0,
    opacity: 1,
    duration: 1.2,
    ease: 'power3.out',
    scrollTrigger: {
        trigger: '.about-content',
        start: 'top 80%',
        toggleActions: 'play none none none',
    }
});

gsap.to('.about-image-wrapper', {
    y: 0,
    opacity: 1,
    duration: 1.2,
    ease: 'power3.out',
    scrollTrigger: {
        trigger: '.about-image-wrapper',
        start: 'top 80%',
        toggleActions: 'play none none none',
    }
});

// About Image Parallax (Inverted)
gsap.to('.about-image', {
    y: '-15%',
    scrollTrigger: {
        trigger: '.about-image-wrapper',
        start: 'top bottom',
        end: 'bottom top',
        scrub: 1.5,
    }
});

// Stats Counter Animation
const statNumbers = document.querySelectorAll('.stat-number');
statNumbers.forEach((stat) => {
    const target = stat.textContent;
    const isPercentage = target.includes('%');
    const numericValue = parseInt(target.replace(/\D/g, ''));
    
    ScrollTrigger.create({
        trigger: stat,
        start: 'top 85%',
        onEnter: () => {
            gsap.to(stat, {
                textContent: numericValue,
                duration: 2,
                ease: 'power2.out',
                snap: { textContent: 1 },
                onUpdate: function() {
                    stat.textContent = Math.ceil(this.targets()[0].textContent) + (isPercentage ? '%' : '+');
                }
            });
        },
        once: true,
    });
});

// ===================================
// PROPERTIES SECTION - CARDS REVEAL
// ===================================
const propertyCards = gsap.utils.toArray('.property-card');

propertyCards.forEach((card, index) => {
    gsap.to(card, {
        y: 0,
        opacity: 1,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
            trigger: card,
            start: 'top 85%',
            toggleActions: 'play none none none',
        },
        delay: index * 0.1,
    });
    
    // Inverted Parallax for Property Images
    const propertyImage = card.querySelector('.property-image');
    gsap.to(propertyImage, {
        y: '-10%',
        scrollTrigger: {
            trigger: card,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1.5,
        }
    });
});

// ===================================
// SERVICES SECTION - REVEAL
// ===================================
gsap.to('.services-image-wrapper', {
    y: 0,
    opacity: 1,
    duration: 1.2,
    ease: 'power3.out',
    scrollTrigger: {
        trigger: '.services-image-wrapper',
        start: 'top 80%',
        toggleActions: 'play none none none',
    }
});

gsap.to('.services-content', {
    y: 0,
    opacity: 1,
    duration: 1.2,
    ease: 'power3.out',
    scrollTrigger: {
        trigger: '.services-content',
        start: 'top 80%',
        toggleActions: 'play none none none',
    }
});

// Services Image Parallax
gsap.to('.services-image', {
    y: '-15%',
    scrollTrigger: {
        trigger: '.services-image-wrapper',
        start: 'top bottom',
        end: 'bottom top',
        scrub: 1.5,
    }
});

// Service Items Stagger
const serviceItems = gsap.utils.toArray('.service-item');
serviceItems.forEach((item, index) => {
    gsap.from(item, {
        x: -30,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
            trigger: item,
            start: 'top 85%',
            toggleActions: 'play none none none',
        },
        delay: index * 0.15,
    });
});

// ===================================
// CONTACT SECTION - REVEAL
// ===================================
gsap.to('.contact-content', {
    y: 0,
    opacity: 1,
    duration: 1.2,
    ease: 'power3.out',
    scrollTrigger: {
        trigger: '.contact-content',
        start: 'top 80%',
        toggleActions: 'play none none none',
    }
});

gsap.to('.contact-info', {
    y: 0,
    opacity: 1,
    duration: 1.2,
    ease: 'power3.out',
    scrollTrigger: {
        trigger: '.contact-info',
        start: 'top 80%',
        toggleActions: 'play none none none',
    }
});

// ===================================
// NAVIGATION SCROLL BEHAVIOR
// ===================================
let lastScroll = 0;
const nav = document.querySelector('.nav');

lenis.on('scroll', ({ scroll }) => {
    if (scroll > 100) {
        nav.style.padding = '1rem 0';
        nav.style.background = 'rgba(248, 249, 250, 0.95)';
    } else {
        nav.style.padding = '2rem 0';
        nav.style.background = 'rgba(248, 249, 250, 0.8)';
    }
    
    lastScroll = scroll;
});

// ===================================
// SMOOTH ANCHOR SCROLLING
// ===================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            lenis.scrollTo(target, {
                offset: -100,
                duration: 1.5,
                easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
            });
        }
    });
});

// ===================================
// BUTTON HOVER EFFECTS (Premium)
// ===================================
const buttons = document.querySelectorAll('.nav-cta, .property-cta, .contact-cta');

buttons.forEach(button => {
    button.addEventListener('mouseenter', function() {
        gsap.to(this, {
            scale: 1.05,
            duration: 0.4,
            ease: 'power2.out',
        });
    });
    
    button.addEventListener('mouseleave', function() {
        gsap.to(this, {
            scale: 1,
            duration: 0.4,
            ease: 'power2.out',
        });
    });
});

// ===================================
// CURSOR CUSTOM EFFECT (Optional Premium Touch)
// ===================================
const cursor = document.createElement('div');
cursor.className = 'custom-cursor';
cursor.style.cssText = `
    position: fixed;
    width: 20px;
    height: 20px;
    border: 2px solid var(--color-accent);
    border-radius: 50%;
    pointer-events: none;
    z-index: 9999;
    transition: transform 0.2s cubic-bezier(0.19, 1, 0.22, 1);
    opacity: 0;
`;
document.body.appendChild(cursor);

let mouseX = 0;
let mouseY = 0;
let cursorX = 0;
let cursorY = 0;

document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    cursor.style.opacity = '1';
});

document.addEventListener('mouseleave', () => {
    cursor.style.opacity = '0';
});

function animateCursor() {
    cursorX += (mouseX - cursorX) * 0.15;
    cursorY += (mouseY - cursorY) * 0.15;
    
    cursor.style.left = cursorX + 'px';
    cursor.style.top = cursorY + 'px';
    
    requestAnimationFrame(animateCursor);
}
animateCursor();

// Cursor Scale on Interactive Elements
const interactiveElements = document.querySelectorAll('a, button, .property-card');
interactiveElements.forEach(el => {
    el.addEventListener('mouseenter', () => {
        cursor.style.transform = 'scale(2)';
        cursor.style.borderColor = 'var(--color-accent)';
    });
    
    el.addEventListener('mouseleave', () => {
        cursor.style.transform = 'scale(1)';
        cursor.style.borderColor = 'var(--color-accent)';
    });
});

// ===================================
// IMAGE LAZY LOADING OPTIMIZATION
// ===================================
const images = document.querySelectorAll('[style*="background-image"]');
const imageObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const img = entry.target;
            img.style.opacity = '1';
            imageObserver.unobserve(img);
        }
    });
}, {
    rootMargin: '50px'
});

images.forEach(img => {
    imageObserver.observe(img);
});

// ===================================
// CONSOLE SIGNATURE
// ===================================
console.log('%c🏢 AES Inmobiliaria', 'font-size: 24px; font-weight: bold; color: #008060;');
console.log('%cExperiencias inmobiliarias excepcionales', 'font-size: 14px; color: #6B6B6B;');
console.log('%cPowered by GSAP + Lenis + Premium Engineering', 'font-size: 12px; color: #1A1A1A;');
