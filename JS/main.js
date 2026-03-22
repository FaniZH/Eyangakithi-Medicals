// ── Navbar scroll state ──
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 60);
});

// ── Active nav link on scroll ──
const sections = document.querySelectorAll('section[id], header[id]');
const navLinks  = document.querySelectorAll('.nav-link');

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(l => l.classList.remove('active'));
      const active = document.querySelector(`.nav-link[href="#${entry.target.id}"]`);
      if (active) active.classList.add('active');
    }
  });
}, { threshold: 0.4 });

sections.forEach(s => observer.observe(s));

// ── Hamburger / Mobile menu ──
const menuToggle = document.getElementById('menuToggle');
const mobMenu    = document.getElementById('mobMenu');
const iconOpen   = document.getElementById('iconOpen');
const iconClose  = document.getElementById('iconClose');

menuToggle.addEventListener('click', () => {
  const isOpen = mobMenu.classList.toggle('open');
  document.body.style.overflow = isOpen ? 'hidden' : '';
  iconOpen.style.display  = isOpen ? 'none' : '';
  iconClose.style.display = isOpen ? ''     : 'none';
});

window.closeMob = () => {
  mobMenu.classList.remove('open');
  document.body.style.overflow = '';
  iconOpen.style.display  = '';
  iconClose.style.display = 'none';
};

// ── Auto year in footer ──
document.getElementById('footerYear').textContent = new Date().getFullYear();

// ── Scroll-to-top button ──
const scrollTopBtn = document.getElementById('scrollTop');
window.addEventListener('scroll', () => {
  scrollTopBtn.classList.toggle('visible', window.scrollY > 400);
});
scrollTopBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});
