const searchToggle = document.querySelector('.search-toggle');
const searchPanel = document.querySelector('#search-panel');
const mobileMenu = document.querySelector('.mobile-menu');
const primaryNav = document.querySelector('#primary-nav');
const navDetails = [...document.querySelectorAll('.nav-item')];

searchToggle.addEventListener('click', () => {
  const isOpen = searchToggle.getAttribute('aria-expanded') === 'true';
  searchToggle.setAttribute('aria-expanded', String(!isOpen));
  searchPanel.hidden = isOpen;
  if (!isOpen) searchPanel.querySelector('input').focus();
});

mobileMenu.addEventListener('click', () => {
  const isOpen = mobileMenu.getAttribute('aria-expanded') === 'true';
  mobileMenu.setAttribute('aria-expanded', String(!isOpen));
  primaryNav.classList.toggle('is-open', !isOpen);
});

navDetails.forEach((item) => {
  item.addEventListener('toggle', () => {
    if (!item.open) return;
    navDetails.filter((other) => other !== item).forEach((other) => { other.open = false; });
  });
});

document.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape') return;
  navDetails.forEach((item) => { item.open = false; });
  searchPanel.hidden = true;
  searchToggle.setAttribute('aria-expanded', 'false');
});
