
// Scroll Fade-In Animation
const sections = document.querySelectorAll('section');
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if(entry.isIntersecting){ entry.target.classList.add('show'); }
  });
}, { threshold: 0.1 });

sections.forEach(section => {
  section.classList.add('hidden');
  observer.observe(section);
});

// Smooth Scroll for Navbar Links
document.querySelectorAll('nav ul li a').forEach(anchor => {
  anchor.addEventListener('click', function(e){
    e.preventDefault();
    document.querySelector(this.getAttribute('href')).scrollIntoView({ behavior:'smooth' });
    if(navLinks.classList.contains('show')) navLinks.classList.remove('show');
  });
});

// Mobile Menu Toggle
const mobileMenu = document.querySelector('.mobile-menu-icon');
const navLinks = document.querySelector('nav ul');
mobileMenu.addEventListener('click', () => { navLinks.classList.toggle('show'); });
