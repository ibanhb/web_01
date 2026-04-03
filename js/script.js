// Initialize Lucide Icons
lucide.createIcons();

// --- SCROLL ANIMATIONS (Intersection Observer) ---
const observerOptions = {
    threshold: 0.1, // Element is 10% visible
    rootMargin: '0px 0px -50px 0px' // Trigger slightly before it enters the viewport
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            // Unobserve after showing the animation (optional)
            // observer.unobserve(entry.target); 
        }
    });
}, observerOptions);

// Select all elements with the 'reveal' class
document.querySelectorAll('.reveal').forEach(el => {
    observer.observe(el);
});


// --- MOBILE MENU (Optional improvement) ---
// If you want a mobile burger menu later, we can add it here.
// For now, let's keep it extremely simple.


// --- NAVBAR BACKGROUND BLUR ON SCROLL ---
window.addEventListener('scroll', () => {
    const header = document.querySelector('header');
    if (window.scrollY > 50) {
        header.style.boxShadow = '0 10px 30px -10px rgba(0,0,0,0.1)';
        header.style.backgroundColor = 'rgba(249, 248, 246, 0.95)';
    } else {
        header.style.boxShadow = 'none';
        header.style.backgroundColor = 'rgba(249, 248, 246, 0.8)';
    }
});
