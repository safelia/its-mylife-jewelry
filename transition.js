/* V10 page transitions — same-site navigation only, reduced-motion aware */
(() => {
  const root = document.documentElement;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  root.classList.add('page-transition-enabled');
  if (reduceMotion) return;

  let navigating = false;
  document.addEventListener('click', (event) => {
    const link = event.target.closest('a[href]');
    if (!link || event.defaultPrevented || event.button !== 0 ||
        event.metaKey || event.ctrlKey || event.shiftKey || event.altKey ||
        link.target === '_blank' || link.hasAttribute('download')) return;

    const url = new URL(link.href, window.location.href);
    if (url.origin !== window.location.origin) return;
    if (url.pathname === window.location.pathname &&
        url.search === window.location.search) return;

    // Let mail, telephone, javascript and non-web protocols behave normally.
    if (!['http:', 'https:'].includes(url.protocol)) return;
    event.preventDefault();
    if (navigating) return;
    navigating = true;
    document.body.classList.add('page-leaving');
    window.setTimeout(() => { window.location.href = url.href; }, 150);
  }, true);
})();
