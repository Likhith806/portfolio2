// Load profile image (fallback to placeholder if not available)
function loadProfileImage() {
    const img = document.getElementById('profileImage');
    img.src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="300" height="300"%3E%3Crect fill="%23667eea" width="300" height="300"/%3E%3Ctext fill="white" font-family="Arial" font-size="80" x="50%" y="50%" text-anchor="middle" dy=".3em"%3ESLV%3C/text%3E%3C/svg%3E';
}

// Scroll smoothly to section
function scrollToSection(id) {
    const element = document.getElementById(id);
    if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
        document.getElementById('navLinks').classList.remove('active');
    }
}

// Toggle menu for mobile
function toggleMenu() {
    document.getElementById('navLinks').classList.toggle('active');
}

// Close menu when clicking outside
document.addEventListener('click', function(event) {
    const nav = document.querySelector('nav');
    const navLinks = document.getElementById('navLinks');
    if (!nav.contains(event.target)) {
        navLinks.classList.remove('active');
    }
});

// Initialize
loadProfileImage();
