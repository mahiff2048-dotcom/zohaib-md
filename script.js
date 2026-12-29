const toggle = document.querySelector('.menu-toggle');
const links = document.querySelector('.nav-links');
toggle.addEventListener('click', () => {
  const open = links.classList.toggle('open');
  toggle.setAttribute('aria-expanded', String(open));
  toggle.textContent = open ? '×' : '☰';
});
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    links.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.textContent = '☰';
  });
});
document.getElementById('year').textContent = new Date().getFullYear();

// Let the monogram complete its reveal, then make a clean cinematic exit.
function dismissLoader() {
  const pageLoader = document.getElementById('pageLoader');
  if (!pageLoader || pageLoader.dataset.dismissed) return;
  pageLoader.dataset.dismissed = 'true';
  window.setTimeout(() => {
    pageLoader.classList.add('is-hidden');
    window.setTimeout(() => pageLoader.remove(), 1000);
  }, 1550);
}
window.addEventListener('load', dismissLoader);
// Safety fallback for slow or interrupted image loads.
window.setTimeout(dismissLoader, 4200);

/* Opening sequence + scroll-triggered section reveals */
window.addEventListener('DOMContentLoaded', () => {
  const heroTargets = document.querySelectorAll('.eyebrow,.kicker,h1,.role,.intro,.hero-actions,.profile-frame,.art-tag');
  heroTargets.forEach((el, index) => {
    el.classList.add('intro-reveal');
    el.style.setProperty('--intro-delay', `${180 + index * 115}ms`);
  });
  const revealTargets = document.querySelectorAll('.section-label,.about-content,.skills-head,.skill-card,.work-head,.project,.contact-inner>.kicker,.contact-inner>h2,.contact-copy,.contact-links');
  revealTargets.forEach(el => el.classList.add('reveal-ready'));
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -35px 0px' });
    revealTargets.forEach(el => observer.observe(el));
  } else {
    revealTargets.forEach(el => el.classList.add('is-visible'));
  }
});
