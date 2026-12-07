/* Same-URL bilingual case reader. Both complete texts remain in source HTML. */
(() => {
  const blocks = [...document.querySelectorAll('[data-case-lang]')];
  if (!blocks.length) return;
  function select(language, updateURL) {
    const lang = language === 'en' ? 'en' : 'zh';
    blocks.forEach(block => {
      block.hidden = block.dataset.caseLang !== lang;
      block.lang = block.dataset.caseLang === 'en' ? 'en' : 'zh-CN';
    });
    document.documentElement.lang = lang === 'en' ? 'en' : 'zh-CN';
    document.querySelectorAll('[data-case-switch]').forEach(button => {
      button.setAttribute('aria-pressed', String(button.dataset.caseSwitch === lang));
    });
    document.querySelectorAll('a[href]').forEach(link => {
      const target = new URL(link.getAttribute('href'), location.href);
      if (target.origin !== location.origin || !target.pathname.startsWith('/cases/')) return;
      if (lang === 'en') target.searchParams.set('lang', 'en');
      else target.searchParams.delete('lang');
      link.setAttribute('href', target.pathname + target.search + target.hash);
    });
    if (updateURL) {
      const url = new URL(location.href);
      if (lang === 'en') url.searchParams.set('lang', 'en');
      else url.searchParams.delete('lang');
      history.replaceState(null, '', url);
    }
  }
  document.querySelectorAll('[data-case-switch]').forEach(button => {
    button.addEventListener('click', () => select(button.dataset.caseSwitch, true));
  });
  select(new URL(location.href).searchParams.get('lang'), false);
  window.addEventListener('popstate', () => select(new URL(location.href).searchParams.get('lang'), false));
})();
