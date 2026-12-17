// One smooth-scroll helper for every in-page link, so reduced-motion and the fixed
// header offset live in one place.
export function scrollToAnchor(e, href) {
  if (e) e.preventDefault();
  if (typeof document === 'undefined') return;
  const el = document.querySelector(href);
  if (!el) return;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
}
