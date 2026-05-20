window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.backgroundColor = 'rgba(10, 11, 16, 0.98)';
    } else {
        navbar.style.backgroundColor = 'rgba(10, 11, 16, 0.95)';
    }
});