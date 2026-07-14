// ==========================================================================
// BENISH M — PORTFOLIO SCRIPT
// Handles: scrubber playhead position, active section highlight,
// mobile menu toggle, contact form basic handling.
// ==========================================================================

document.addEventListener('DOMContentLoaded', () => {

  const sections = document.querySelectorAll('.section');
  const marks = document.querySelectorAll('.scrub-mark');
  const playhead = document.getElementById('playhead');

  function setActive(id) {
    marks.forEach((m) => m.classList.toggle('active', m.getAttribute('href') === `#${id}`));
    const activeMark = document.querySelector(`.scrub-mark[href="#${id}"]`);
    if (activeMark && playhead) {
      playhead.style.top = `${activeMark.offsetTop + activeMark.offsetHeight / 2 - 5}px`;
    }
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) setActive(entry.target.id);
      });
    },
    { threshold: 0.4, rootMargin: '-10% 0px -10% 0px' }
  );

  sections.forEach((s) => observer.observe(s));

  // initialize playhead on first section
  if (marks.length) setActive(sections[0]?.id || 'home');

  // ---- Mobile menu ----
  const toggle = document.getElementById('mobileToggle');
  const menu = document.getElementById('mobileMenu');

  toggle?.addEventListener('click', () => {
    toggle.classList.toggle('open');
    menu.classList.toggle('open');
  });

  menu?.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      toggle.classList.remove('open');
      menu.classList.remove('open');
    });
  });

  // ---- Contact form ----
  const form = document.getElementById('contactForm');
  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    // Wire this up to EmailJS, Formspree, or your own backend.
    // Example (EmailJS):
    // emailjs.sendForm('service_id', 'template_id', form).then(...)
    alert('Thanks for reaching out! I\'ll get back to you soon.');
    form.reset();
  });

});