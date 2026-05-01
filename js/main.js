/* ── Scroll progress bar ── */
const scrollProgress = document.getElementById('scrollProgress');
function updateScrollProgress() {
  const total = document.documentElement.scrollHeight - window.innerHeight;
  if (total > 0) scrollProgress.style.width = (window.scrollY / total * 100) + '%';
}

/* ── Navbar scroll effect ── */
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 40);
  updateScrollProgress();
}, { passive: true });

/* ── Mobile hamburger menu ── */
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  navLinks.classList.toggle('open');
  document.body.style.overflow = navLinks.classList.contains('open') ? 'hidden' : '';
});
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    navLinks.classList.remove('open');
    document.body.style.overflow = '';
  });
});

/* ── Reveal on scroll (IntersectionObserver) ── */
const revealObserver = new IntersectionObserver(
  entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); }),
  { threshold: 0.1 }
);
document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

/* ── Active nav link by scroll position ── */
const pageSections   = document.querySelectorAll('section[id]');
const navLinkItems   = document.querySelectorAll('.nav-links a');
const sectionObserver = new IntersectionObserver(
  entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        const id = e.target.id;
        navLinkItems.forEach(a => {
          a.classList.toggle('active', a.getAttribute('href') === '#' + id);
        });
      }
    });
  },
  { threshold: 0.45 }
);
pageSections.forEach(s => sectionObserver.observe(s));

/* ── Cursor spotlight (CSS custom properties) ── */
document.addEventListener('mousemove', e => {
  document.documentElement.style.setProperty('--mouse-x', e.clientX + 'px');
  document.documentElement.style.setProperty('--mouse-y', e.clientY + 'px');
}, { passive: true });

/* ── Card / why-item mouse-track glow ── */
document.querySelectorAll('.card, .why-item').forEach(el => {
  el.addEventListener('mousemove', e => {
    const r = el.getBoundingClientRect();
    el.style.setProperty('--card-x', ((e.clientX - r.left) / r.width  * 100).toFixed(1) + '%');
    el.style.setProperty('--card-y', ((e.clientY - r.top)  / r.height * 100).toFixed(1) + '%');
  });
});

/* ── Hero parallax (aurora bg + subtle content shift) ── */
const heroInner = document.querySelector('.hero-inner');
const auroraBg  = document.querySelector('.aurora-bg');
window.addEventListener('scroll', () => {
  const y = window.scrollY;
  if (y < window.innerHeight * 1.2) {
    if (auroraBg)  auroraBg.style.transform  = `translateY(${y * 0.25}px)`;
    if (heroInner) heroInner.style.transform = `translateY(${y * 0.08}px)`;
  }
}, { passive: true });

/* ── Hero scroll indicator fade ── */
const scrollIndicator = document.querySelector('.scroll-indicator');
window.addEventListener('scroll', () => {
  if (scrollIndicator) {
    scrollIndicator.style.opacity = Math.max(0, 1 - window.scrollY / 200).toFixed(2);
  }
}, { passive: true });

/* ── Contact form validation ── */
const form       = document.getElementById('contactForm');
const successMsg = document.getElementById('formSuccess');

function getField(id) { return document.getElementById(id); }
function getError(id) { return document.getElementById(id + 'Error'); }

function showError(fieldId, msg) {
  getField(fieldId).classList.add('error');
  getError(fieldId).textContent = msg;
}
function clearError(fieldId) {
  getField(fieldId).classList.remove('error');
  getError(fieldId).textContent = '';
}
function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

['name', 'email', 'service', 'message'].forEach(id => {
  getField(id).addEventListener('input', () => clearError(id));
});

form.addEventListener('submit', e => {
  e.preventDefault();
  let valid = true;

  const name    = getField('name').value.trim();
  const email   = getField('email').value.trim();
  const service = getField('service').value;
  const message = getField('message').value.trim();

  if (!name)                    { showError('name',    'Por favor, introduce tu nombre.'); valid = false; }
  if (!email)                   { showError('email',   'Por favor, introduce tu email.');  valid = false; }
  else if (!isValidEmail(email)){ showError('email',   'El formato del email no es válido.'); valid = false; }
  if (!service)                 { showError('service', 'Selecciona un tipo de servicio.'); valid = false; }
  if (!message)                 { showError('message', 'Escribe un mensaje antes de enviar.'); valid = false; }

  if (valid) {
    const btn = form.querySelector('button[type="submit"]');
    btn.disabled    = true;
    btn.textContent = 'Enviando...';
    setTimeout(() => {
      form.reset();
      btn.disabled    = false;
      btn.textContent = 'Enviar mensaje';
      successMsg.classList.add('visible');
      setTimeout(() => successMsg.classList.remove('visible'), 5000);
    }, 900);
  }
});

