'use strict';

// Kedalaman 3D: lambang berlapis, foto beranda, serta foto tim dan berita.
(() => {
  const face = document.querySelector('.emblem-body img');
  if (face) {
    // Tumpuk salinan logo agar lambang memiliki ketebalan.
    for (let layer = 1; layer <= 10; layer += 1) {
      const edge = face.cloneNode();
      edge.className = 'emblem-edge';
      edge.style.transform = `translateZ(${-1.5 * layer}px)`;
      face.parentElement.append(edge);
    }
  }

  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  // Posisi kursor pada elemen, dari -1 sampai 1.
  function pointerWithin(element, event) {
    const box = element.getBoundingClientRect();
    const along = (value, start, size) => Math.min(1, Math.max(-1, (value - start) / size * 2 - 1));
    return [along(event.clientX, box.left, box.width), along(event.clientY, box.top, box.height)];
  }

  const hero = document.querySelector('.hero');
  if (hero) {
    // Saat digulir, foto bergerak lebih lambat dan lambang ikut berputar.
    let queued = false;
    addEventListener('scroll', () => {
      if (queued || scrollY > hero.offsetHeight + 100) return;
      queued = true;
      requestAnimationFrame(() => {
        queued = false;
        const progress = Math.max(0, scrollY);
        hero.classList.add('is-scrolling');
        hero.style.setProperty('--scroll', `${Math.round(progress * 0.2)}px`);
        hero.style.setProperty('--turn', `${(progress / hero.offsetHeight * 48).toFixed(1)}deg`);
      });
    }, { passive: true });
  }

  if (!matchMedia('(hover: hover) and (pointer: fine)').matches) return;

  if (hero) {
    hero.addEventListener('pointermove', (event) => {
      const [x, y] = pointerWithin(hero, event);
      hero.classList.remove('is-scrolling');
      hero.style.setProperty('--look-x', x.toFixed(3));
      hero.style.setProperty('--look-y', y.toFixed(3));
    });
    hero.addEventListener('pointerleave', () => {
      hero.style.removeProperty('--look-x');
      hero.style.removeProperty('--look-y');
    });
  }

  const maxTilt = 4; // Derajat.
  for (const element of document.querySelectorAll('.card, .person')) {
    element.addEventListener('pointermove', (event) => {
      const [x, y] = pointerWithin(element, event);
      element.style.setProperty('--tilt-x', `${(-y * maxTilt).toFixed(2)}deg`);
      element.style.setProperty('--tilt-y', `${(x * maxTilt).toFixed(2)}deg`);
    });
    element.addEventListener('pointerleave', () => {
      element.style.removeProperty('--tilt-x');
      element.style.removeProperty('--tilt-y');
    });
  }
})();
