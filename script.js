const langButtons = document.querySelectorAll('.lang');
const translated = document.querySelectorAll('[data-en][data-sw]');
function setLanguage(language) {
  document.documentElement.lang = language === 'sw' ? 'sw' : 'en';
  translated.forEach((element) => {
    const value = element.dataset[language];
    if (value !== undefined) element.innerHTML = value;
  });
  langButtons.forEach((button) => {
    const active = button.dataset.lang === language;
    button.classList.toggle('active', active);
    button.setAttribute('aria-pressed', String(active));
  });
}
langButtons.forEach((button) => button.addEventListener('click', () => setLanguage(button.dataset.lang)));
const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
menuButton.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(open));
});
nav.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuButton.setAttribute('aria-expanded', 'false');
}));

menuButton.setAttribute('aria-controls','site-nav');nav.id='site-nav';
document.addEventListener('keydown', (event) => {if(event.key==='Escape' && nav.classList.contains('open')) {nav.classList.remove('open');menuButton.setAttribute('aria-expanded','false');menuButton.focus();}});

const photos = [...document.querySelectorAll('.photo-link')];
const galleryDialog = document.querySelector('#gallery-viewer');
if (galleryDialog && typeof galleryDialog.showModal === 'function') {
  const viewer = galleryDialog.querySelector('img');
  const caption = galleryDialog.querySelector('figcaption');
  const present = galleryDialog.querySelector('.gallery-count');
  const close = galleryDialog.querySelector('.gallery-close');
  let index = 0;
  let opener;
  function viewPhoto(next) {
    index = (next + photos.length) % photos.length;
    const cleat = photos[index];
    const thumbnail = cleat.querySelector('img');
    viewer.alt = thumbnail.alt;
    viewer.src = cleat.getAttribute('href');
    caption.textContent = cleat.closest('figure').querySelector('figcaption').textContent;
    present.textContent = (index + 1) + ' / ' + photos.length;
  }
  photos.forEach((link, i) => link.addEventListener('click', (event) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    opener = link;
    viewPhoto(i);
    galleryDialog.showModal();
    close.focus();
  }));
  galleryDialog.querySelector('.gallery-prev').addEventListener('click', () => viewPhoto(index - 1));
  galleryDialog.querySelector('.gallery-next').addEventListener('click', () => viewPhoto(index + 1));
  galleryDialog.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      viewPhoto(index + (event.key === 'ArrowLeft' ? -1 : 1));
    }
  });
  galleryDialog.addEventListener('close', () => opener?.focus());
}
