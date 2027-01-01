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
