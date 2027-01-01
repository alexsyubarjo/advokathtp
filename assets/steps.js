'use strict';

// Navigasi "Cara Kami Bekerja": berjalan sekali saat terlihat, lalu bisa dikendalikan pengunjung.
(() => {
  const list = document.querySelector('.steps');
  const controls = document.querySelector('.step-controls');
  if (!list || !controls) return;

  const items = [...list.children];
  const buttons = items.map((item) => item.querySelector('button'));
  const [previous, next] = controls.querySelectorAll('button');
  const last = items.length - 1;
  const interval = 1600;
  let active = -1;
  let timer;

  function show(index) {
    active = index;
    items.forEach((item, position) => {
      item.classList.toggle('done', position < index);
      item.classList.toggle('active', position === index);
      if (position === index) buttons[position].setAttribute('aria-current', 'step');
      else buttons[position].removeAttribute('aria-current');
    });
    // aria-disabled menjaga fokus keyboard tetap di tombol.
    previous.setAttribute('aria-disabled', String(index <= 0));
    next.setAttribute('aria-disabled', String(index >= last));
  }

  function choose(index) {
    clearInterval(timer);
    if (observer) observer.disconnect();
    show(Math.min(last, Math.max(0, index)));
  }

  function play() {
    show(0);
    timer = setInterval(() => {
      show(active + 1);
      if (active >= last) clearInterval(timer);
    }, interval);
  }

  const autoplay = 'IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches;
  const observer = autoplay && new IntersectionObserver((entries) => {
    if (!entries.some((entry) => entry.isIntersecting)) return;
    observer.disconnect();
    play();
  }, { rootMargin: '0px 0px -25% 0px' });

  list.classList.add('is-live');
  controls.hidden = false;
  buttons.forEach((button, index) => {
    button.disabled = false;
    button.addEventListener('click', () => choose(index));
  });
  previous.addEventListener('click', () => choose(active - 1));
  next.addEventListener('click', () => choose(active + 1));
  show(autoplay ? -1 : 0);
  if (observer) observer.observe(list);
})();
