// Main JS for BioTech 2026

document.addEventListener('DOMContentLoaded', () => {
    const navbar = document.getElementById('navbar');
    
    // Navbar Scroll Effect
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar?.classList.add('scrolled');
        } else {
            navbar?.classList.remove('scrolled');
        }
    });

    // Global Button Handler (Optional, but useful for the 404 requirement)
    // The user asked for "all buttons go to 404... skip sign page"
    // I will let the signin link work specifically, but others go to 404 if they have a certain class or are generic.
    // However, I've already hardcoded most links to 404.html.
    
    console.log('BioTech 2026 Core Loaded');
});

// Role-based dashboard switching is handled inline but could be here too.
function switchDashboard(role) {
    const sections = ['admin', 'client', 'lab'];
    sections.forEach(s => {
        document.getElementById(`${s}-view`).classList.remove('active');
    });
    document.getElementById(`${role}-view`).classList.add('active');
}
