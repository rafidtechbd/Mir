// --- INTERSECTION OBSERVER FOR SCROLL REVEAL ---
const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.15 // Trigger when 15% of element is visible
};

const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
            // We can choose to stop observing to keep it visible, or keep observing to re-animate
            // observer.unobserve(entry.target); 
        }
    });
}, observerOptions);

document.querySelectorAll('.reveal').forEach(el => {
    observer.observe(el);
});

// --- SCROLL PROGRESS BAR ---
window.onscroll = function() {
    let winScroll = document.body.scrollTop || document.documentElement.scrollTop;
    let height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    let scrolled = (winScroll / height) * 100;
    document.getElementById("scroll-progress").style.width = scrolled + "%";
};

// --- HIGHLIGHT CARD ON SCROLL CENTER (MOBILE FEEL) ---
// This adds the glow effect to cards when they are near the center of the screen
const glowObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('highlight');
        } else {
            entry.target.classList.remove('highlight');
        }
    });
}, { rootMargin: '-20% 0px -20% 0px', threshold: 0.5 }); // Active when in middle 60% of screen

// Apply glow observer to all cards that don't already have highlight class hardcoded
document.querySelectorAll('.neon-card:not(.highlight)').forEach(card => {
    glowObserver.observe(card);
});