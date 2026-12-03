'use strict';
// Mobile navigation, active section indicator, project filters and footer year.
const header = document.querySelector('.header');
const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('#navigation');
const navLinks = [...nav.querySelectorAll('a[href^="#"]')];
function setMenu(open) {
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  nav.classList.toggle('open', open);
  header.classList.toggle('menu-open', open);
}
toggle.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') !== 'true'));
navLinks.forEach(link => link.addEventListener('click', () => setMenu(false)));
document.addEventListener('keydown', event => { if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') { setMenu(false); toggle.focus(); } });
document.addEventListener('click', event => { if (!header.contains(event.target)) setMenu(false); });
window.matchMedia('(max-width: 960px)').addEventListener('change', () => setMenu(false));
const sections = navLinks.map(link => document.querySelector(link.getAttribute('href'))).filter(Boolean);
let ticking = false;
function updateScroll() {
  header.classList.toggle('scrolled', window.scrollY > 24);
  const offset = header.offsetHeight + 100;
  let current = sections[0].id;
  for (const section of sections) if (section.getBoundingClientRect().top <= offset) current = section.id;
  if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4) current = sections.at(-1).id;
  navLinks.forEach(link => { const active = link.hash === '#' + current; link.classList.toggle('active', active); if(active) link.setAttribute('aria-current','location'); else link.removeAttribute('aria-current'); });
  ticking = false;
}
window.addEventListener('scroll', () => { if (!ticking) { requestAnimationFrame(updateScroll); ticking = true; } }, { passive:true });
window.addEventListener('resize', updateScroll);
updateScroll();
const filters = [...document.querySelectorAll('.filter')];
const projects = [...document.querySelectorAll('.project')];
filters.forEach(button => button.addEventListener('click', () => {
  const filter = button.dataset.filter;
  filters.forEach(item => { const selected = item === button; item.classList.toggle('active', selected); item.setAttribute('aria-pressed', String(selected)); });
  let count = 0;
  projects.forEach(project => { const match = filter === 'all' || project.dataset.category.split(' ').includes(filter); project.hidden = !match; if(match) count++; });
  document.querySelector('#filter-status').textContent = `${count} project${count === 1 ? '' : 's'} shown`;
}));
document.querySelector('#year').textContent = new Date().getFullYear();
