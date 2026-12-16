// PROYECTO 2 — funciones interactivas. Los textos se editan en index.html.

const menuToggle = document.querySelector('.menu-toggle');
const menu = document.querySelector('#menu');
const links = document.querySelectorAll('.nav-link');

// 1. Menú de navegación en celulares.
function closeMenu() {
  menu.classList.remove('open');
  menuToggle.setAttribute('aria-expanded', 'false');
  menuToggle.setAttribute('aria-label', 'Abrir menú');
}
menuToggle.addEventListener('click', () => {
  const abierto = menu.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(abierto));
  menuToggle.setAttribute('aria-label', abierto ? 'Cerrar menú' : 'Abrir menú');
});
links.forEach(link => link.addEventListener('click', closeMenu));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape') closeMenu();
});

// 2. Señala la sección visible en la navegación.
const sections = document.querySelectorAll('main > section[id]');
function updateNavigation() {
  const offset = document.querySelector('.header').offsetHeight + 110;
  let current = sections[0].id;
  sections.forEach(section => {
    if (section.getBoundingClientRect().top <= offset) current = section.id;
  });
  if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 5) {
    current = sections[sections.length - 1].id;
  }
  links.forEach(link => {
    const active = link.getAttribute('href') === '#' + current;
    link.classList.toggle('active', active);
    if (active) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}
window.addEventListener('scroll', updateNavigation, { passive: true });
window.addEventListener('resize', updateNavigation);
updateNavigation();

// 3. Filtros de proyectos. Cada tarjeta tiene un data-category en HTML.
const filters = document.querySelectorAll('.filter');
const cards = document.querySelectorAll('.project-card');
const status = document.querySelector('#filter-status');
filters.forEach(filter => {
  filter.addEventListener('click', () => {
    const category = filter.dataset.filter;
    filters.forEach(item => {
      const active = item === filter;
      item.classList.toggle('active', active);
      item.setAttribute('aria-pressed', String(active));
    });
    let visible = 0;
    cards.forEach(card => {
      const show = category === 'todos' || card.dataset.category === category;
      card.hidden = !show;
      if (show) visible++;
    });
    status.textContent = visible + (visible === 1 ? ' proyecto visible.' : ' proyectos visibles.');
  });
});

// 4. Actualiza el año del pie de página.
document.querySelector('#year').textContent = new Date().getFullYear();
