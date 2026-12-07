/* A copy is a contact-intent signal, never a confirmed friend or purchase. */
(() => {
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
          ? 'Copied. Search staywildgrow in WeChat and mention “599 resource pack”. Copying does not confirm a contact or purchase.'
          : '已复制。请在微信搜索 staywildgrow，留言「599资料包」。复制不代表已添加好友或购买。';
        track('wechat_copy_success', {language: en ? 'en' : 'zh'});
      } catch (_) {
        status.textContent = en ? 'Please copy manually: staywildgrow' : '请手动复制微信号：staywildgrow';
      }
    });
  });
  document.querySelectorAll('[data-bundle-cta]').forEach(link => {
    link.addEventListener('click', () => track('seo_cta_click', {cta_type: 'resource_bundle'}));
  });
})();
