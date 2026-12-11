/* A copy is a contact-intent signal, never a confirmed friend or purchase. */
(() => {
  if (!window.GGSrc && !document.querySelector('script[src="/assets/js/gg-src.js"]')) {
    const gs = document.createElement('script'); gs.src = '/assets/js/gg-src.js'; document.head.appendChild(gs);
  }
  const note = () => (window.GGSrc ? window.GGSrc.note() : '599资料包');
  function track(event, extra) {
    try {
      if (typeof window.gtag === 'function') window.gtag('event', event, {
        contact_role: 'bundle_sales', cta_location: 'b2b_playbook',
        page_path: location.pathname, ...extra
      });
    } catch (_) { /* Analytics must not prevent navigation or copying. */ }
  }
  document.querySelectorAll('[data-bundle-copy]').forEach(button => {
    button.addEventListener('click', async () => {
      const status = button.closest('.tier').querySelector('[role="status"]');
      const en = button.dataset.bundleCopy === 'en';
      try {
        await navigator.clipboard.writeText('staywildgrow');
        status.textContent = en
          ? `Copied. Search staywildgrow in WeChat and send “${note()}” when you add Wild. Copying does not confirm a contact or purchase.`
          : `已复制。请在微信搜索 staywildgrow，加好友时留言「${note()}」。复制不代表已添加好友或购买。`;
        track('wechat_copy_success', {language: en ? 'en' : 'zh', source_code: window.GGSrc ? window.GGSrc.code() : ''});
      } catch (_) {
        status.textContent = en ? 'Please copy manually: staywildgrow' : '请手动复制微信号：staywildgrow';
      }
    });
  });
  document.querySelectorAll('[data-bundle-cta]').forEach(link => {
    link.addEventListener('click', () => track('seo_cta_click', {cta_type: 'resource_bundle'}));
  });
})();
