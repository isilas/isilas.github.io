(() => {
  'use strict';
  const root = document.scrollingElement || document.documentElement;
  const rail = document.createElement('div');
  rail.className = 'page-scroll-progress';
  rail.setAttribute('aria-hidden', 'true');
  rail.hidden = true;
  for (const name of ['fill', 'marker']) {
    const part = document.createElement('span');
    part.className = 'page-scroll-progress__' + name;
    rail.append(part);
  }
  document.body.append(rail);

  let frame = 0;
  function update() {
    frame = 0;
    const range = root.scrollHeight - root.clientHeight;
    rail.hidden = range <= 1;
    const progress = range > 1 ? Math.max(0, Math.min(1, root.scrollTop / range)) : 0;
    rail.style.setProperty('--reading-progress', String(progress));
  }
  function schedule() {
    if (!frame) frame = requestAnimationFrame(update);
  }
  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule, { passive: true });
  window.addEventListener('pageshow', schedule);
  window.addEventListener('load', schedule);
  // Project filters, disclosures, blog content and loaded images can change page height.
  if ('ResizeObserver' in window) {
    const observer = new ResizeObserver(schedule);
    observer.observe(document.body);
  }
  if (document.fonts) document.fonts.ready.then(schedule);
  update();
})();
