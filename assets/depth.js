'use strict';

// Sentuhan 3D: lambang berlapis di beranda dan kartu yang miring mengikuti kursor.
(() => {
  const emblem = document.querySelector('.emblem-body');
  if (emblem) {
    // Tumpuk salinan logo agar lambang tampak memiliki ketebalan.
    const face = emblem.querySelector('img');
    for (let layer = 1; layer <= 10; layer += 1) {
      const edge = face.cloneNode();
      edge.className = 'emblem-edge';
      edge.style.transform = `translateZ(${-2 * layer}px)`;
      emblem.append(edge);
    }
  }

  // Kubus hias di samping judul bagian; diabaikan pembaca layar.
  for (const section of document.querySelectorAll('#bidang, #tim, #berita, #janji, main.wrap')) {
    const cube = document.createElement('div');
    cube.className = 'cube';
    cube.setAttribute('aria-hidden', 'true');
    const body = document.createElement('div');
    for (let side = 0; side < 6; side += 1) body.append(document.createElement('span'));
    cube.append(body);
    section.classList.add('has-cube');
    section.prepend(cube);
  }

  const canTilt = matchMedia('(hover: hover) and (pointer: fine)').matches
    && !matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!canTilt) return;

  const maxTilt = 9; // Derajat.
  for (const element of document.querySelectorAll('.card, .person')) {
    element.addEventListener('pointermove', (event) => {
      const box = element.getBoundingClientRect();
      const x = Math.min(1, Math.max(0, (event.clientX - box.left) / box.width));
      const y = Math.min(1, Math.max(0, (event.clientY - box.top) / box.height));
      element.style.setProperty('--tilt-x', `${((0.5 - y) * maxTilt).toFixed(2)}deg`);
      element.style.setProperty('--tilt-y', `${((x - 0.5) * maxTilt).toFixed(2)}deg`);
      element.style.setProperty('--glare-x', `${(x * 100).toFixed(1)}%`);
      element.style.setProperty('--glare-y', `${(y * 100).toFixed(1)}%`);
    });
    element.addEventListener('pointerleave', () => {
      element.style.removeProperty('--tilt-x');
      element.style.removeProperty('--tilt-y');
    });
  }
})();
