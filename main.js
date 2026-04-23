/**
 * LUXE E-commerce — Main JS
 * Shared logic for Dark/Light mode and Smooth Custom Cursor
 */

document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    initCustomCursor();
});

/* ==========================================================================
   THEME TOGGLE LOGIC
   ========================================================================== */

function initTheme() {
    const themeToggle = document.querySelector('.theme-toggle-btn');
    const htmlElement = document.documentElement;
    
    // Check for saved theme in localStorage
    const savedTheme = localStorage.getItem('luxe-theme') || 'dark';
    htmlElement.setAttribute('data-theme', savedTheme);
    
    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            const currentTheme = htmlElement.getAttribute('data-theme');
            const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
            
            htmlElement.setAttribute('data-theme', newTheme);
            localStorage.setItem('luxe-theme', newTheme);
            
            // Add a temporary transition class to prevent flicker if needed
            // (CSS already handles smooth transitions for colors)
        });
    }
}

/* ==========================================================================
   SMOOTH CUSTOM CURSOR LOGIC
   ========================================================================== */

function initCustomCursor() {
    const dot = document.getElementById('cursor-dot');
    const ring = document.getElementById('cursor-ring');
    
    if (!dot || !ring) return;

    let mouseX = 0;
    let mouseY = 0;
    let dotX = 0;
    let dotY = 0;
    let ringX = 0;
    let ringY = 0;

    // Use requestAnimationFrame for smooth movement
    const animate = () => {
        // Dot movement (faster follow)
        dotX += (mouseX - dotX) * 0.2;
        dotY += (mouseY - dotY) * 0.2;
        dot.style.transform = `translate(${dotX}px, ${dotY}px)`;

        // Ring movement (slower, smoother follow)
        ringX += (mouseX - ringX) * 0.15;
        ringY += (mouseY - ringY) * 0.15;
        ring.style.transform = `translate(${ringX}px, ${ringY}px)`;

        requestAnimationFrame(animate);
    };

    animate();

    window.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });

    // Hover effects on interactive elements
    const interactiveElements = 'a, button, input, select, textarea, .category-card, .product-card, .tag-chip, .qty-btn, .color-dot, .size-btn, .gallery-thumb';
    
    document.addEventListener('mouseover', (e) => {
        if (e.target.closest(interactiveElements)) {
            dot.classList.add('cursor-hover');
            ring.classList.add('cursor-hover');
        }
    });

    document.addEventListener('mouseout', (e) => {
        if (e.target.closest(interactiveElements)) {
            dot.classList.remove('cursor-hover');
            ring.classList.remove('cursor-hover');
        }
    });

    // Click effect
    document.addEventListener('mousedown', () => {
        dot.classList.add('cursor-click');
        ring.classList.add('cursor-click');
    });

    document.addEventListener('mouseup', () => {
        dot.classList.remove('cursor-click');
        ring.classList.remove('cursor-click');
    });
}
