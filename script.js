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

// Hide the preloader after the page and its images finish loading.
window.addEventListener('load', () => {
  const pageLoader = document.getElementById('pageLoader');
  if (pageLoader) {
    pageLoader.classList.add('is-hidden');
    window.setTimeout(() => pageLoader.remove(), 750);
  }
});

/* Staggered opening reveal for the main portfolio section */
window.addEventListener('DOMContentLoaded', () => {
  const hero = document.querySelector('header, .hero, #home, main');
  if (!hero) return;
  const targets = hero.querySelectorAll('h1, h2, p, .btn, a, img');
  targets.forEach((el, index) => {
    el.classList.add('intro-reveal');
    el.style.setProperty('--intro-delay', `${Math.min(index * 90, 630)}ms`);
  });
});
