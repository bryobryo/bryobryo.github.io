(() => {
  // Butterfly caches heading offsets at startup. MathJax, images and fonts can
  // change those offsets later; refresh through its existing resize handler.
  const setup = () => {
    const article = document.getElementById('article-container');
    if (!article || !document.getElementById('card-toc')) return;
    let refreshTimer;
    let scrollTimer;
    const refresh = () => {
      clearTimeout(refreshTimer);
      clearTimeout(scrollTimer);
      refreshTimer = setTimeout(() => {
        window.dispatchEvent(new Event('resize'));
        // The theme throttles offset updates by 200ms. Recompute the active
        // chapter after that update, including when the reader hasn't scrolled.
        scrollTimer = setTimeout(() => window.dispatchEvent(new Event('scroll')), 240);
      }, 80);
    };
    const resize = new ResizeObserver(refresh);
    resize.observe(article);
    const mutations = new MutationObserver(refresh);
    mutations.observe(article, { childList: true, subtree: true });
    article.querySelectorAll('img').forEach(img => img.addEventListener('load', refresh));
    document.fonts?.ready.then(refresh);
    window.addEventListener('load', refresh, { once: true });
    window.addEventListener('pageshow', refresh);
    refresh();
    window.addEventListener('pagehide', () => {
      resize.disconnect();
      mutations.disconnect();
      clearTimeout(refreshTimer);
      clearTimeout(scrollTimer);
    }, { once: true });
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', setup, { once: true });
  else setup();
})();
