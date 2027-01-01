'use strict';

// Menu ringkas untuk layar sempit. Tanpa JavaScript, semua tautan tetap tampil.
(() => {
  const header = document.querySelector('.nav');
  const toggle = header?.querySelector('.menu-toggle');
  const menu = header?.querySelector('nav');
  if (!toggle || !menu) return;

  function setOpen(open) {
    header.classList.toggle('menu-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Tutup menu' : 'Buka menu');
  }

  header.classList.add('has-toggle');
  toggle.hidden = false;
  toggle.addEventListener('click', () => setOpen(!header.classList.contains('menu-open')));
  menu.addEventListener('click', (event) => { if (event.target.closest('a')) setOpen(false); });
  document.addEventListener('click', (event) => { if (!header.contains(event.target)) setOpen(false); });
  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape' || !header.classList.contains('menu-open')) return;
    setOpen(false);
    toggle.focus();
  });
})();
