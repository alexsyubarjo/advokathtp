(() => {
  if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const targets = document.querySelectorAll('main > section.wrap > h2, main .card, main .person, main .stats > div, main .book > form');
  // Leave anything already on screen visible, including direct links to sections.
  const belowFold = Array.from(targets).filter(element => element.getBoundingClientRect().top >= window.innerHeight);
  if (!belowFold.length) return;

  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.remove('reveal-pending');
      observer.unobserve(entry.target);
    }
  }, { rootMargin: '0px 0px 28px 0px' });

  for (const element of belowFold) {
    element.classList.add('reveal-item', 'reveal-pending');
    observer.observe(element);
  }
})();
