// Initialize Feather/Lucide Icons if present
if (typeof lucide !== 'undefined') {
    lucide.createIcons();
}

// Ensure active nav link is always correct based on current page
document.addEventListener('DOMContentLoaded', () => {
    const links = document.querySelectorAll('.nav-links a');
    const currentPath = window.location.pathname.split('/').pop() || 'index.html';

    links.forEach(link => {
        if (link.getAttribute('href') === currentPath) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });

    // Subtly animate data points into view
    const points = document.querySelectorAll('.data-point');
    points.forEach((point, index) => {
        point.style.opacity = '0';
        point.style.transform = 'translateX(-20px)';
        setTimeout(() => {
            point.style.transition = 'all 0.5s ease';
            point.style.opacity = '1';
            point.style.transform = 'translateX(0)';
        }, 1000 + (index * 500));
    });
});
