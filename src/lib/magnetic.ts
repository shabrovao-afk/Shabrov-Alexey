// Magnetic hover — elements drift slightly toward the pointer
// Applies to [data-magnetic] elements.
// Disabled with prefers-reduced-motion or <html data-no-magnet>.

export function initMagnetic() {
  if (document.documentElement.hasAttribute('data-no-magnet')) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  let queued = false;

  function update(e: PointerEvent) {
    const elements = document.querySelectorAll('[data-magnetic]');
    for (let i = 0; i < elements.length; i++) {
      const el = elements[i] as HTMLElement;
      const r = el.getBoundingClientRect();
      const dx = e.clientX - (r.left + r.width / 2);
      const dy = e.clientY - (r.top + r.height / 2);
      const d = Math.hypot(dx, dy);
      const card = el.getAttribute('data-magnetic') === 'card';
      const radius = card ? Math.max(r.width, r.height) * 0.7 : Math.max(r.width, r.height) * 0.8 + 40;
      const strength = card ? 0.025 : 0.22;

      if (d < radius) {
        const f = 1 - d / radius;
        el.style.transform = `translate(${dx * strength * f}px,${dy * strength * f}px)`;
      } else if (el.style.transform) {
        el.style.transform = '';
      }
    }
  }

  function onMove(e: PointerEvent) {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => {
      queued = false;
      update(e);
    });
  }

  window.addEventListener('pointermove', onMove);
}
