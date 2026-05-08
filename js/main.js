/* ═══════════════════════════════════════════════
   RESPONSIVE WEBSITE — main.js
   ═══════════════════════════════════════════════ */

'use strict';

// ── NAV: scroll + mobile toggle ─────────────────
const nav        = document.getElementById('nav');
const navToggle  = document.getElementById('navToggle');
const navLinks   = document.getElementById('navLinks');

window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 40);
}, { passive: true });

navToggle.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', isOpen);
  document.body.style.overflow = isOpen ? 'hidden' : '';
});

// Close mobile menu on link click
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    document.body.style.overflow = '';
  });
});

// ── SCROLL REVEAL ───────────────────────────────
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        // Stagger siblings in the same parent
        const siblings = [...entry.target.parentElement.querySelectorAll('.reveal:not(.visible)')];
        const idx = siblings.indexOf(entry.target);
        entry.target.style.transitionDelay = `${idx * 80}ms`;
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
);

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

// ── CONTACT FORM ────────────────────────────────
const form       = document.getElementById('contactForm');
const formStatus = document.getElementById('formStatus');

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const btn = form.querySelector('button[type="submit"]');

  // Basic validation
  const name    = form.name.value.trim();
  const email   = form.email.value.trim();
  const message = form.message.value.trim();
  const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!name || !email || !message) {
    showStatus('Please fill in all required fields.', 'error');
    return;
  }
  if (!emailRe.test(email)) {
    showStatus('Please enter a valid email address.', 'error');
    return;
  }

  btn.disabled = true;
  btn.textContent = 'Sending…';

  // Simulate async send (replace with real API call)
  await new Promise(resolve => setTimeout(resolve, 1400));

  showStatus('✓ Message sent! We\'ll reply within 24 hours.', 'success');
  form.reset();
  btn.disabled = false;
  btn.textContent = 'Send Message';
});

function showStatus(msg, type) {
  formStatus.textContent = msg;
  formStatus.style.color = type === 'error' ? '#f74069' : 'var(--accent)';
  setTimeout(() => { formStatus.textContent = ''; }, 6000);
}

// ── FOOTER YEAR ─────────────────────────────────
document.getElementById('year').textContent = new Date().getFullYear();

// ── SMOOTH SCROLL polyfill for older Safari ─────
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});
