(() => {
  const zh = document.documentElement.lang.startsWith('zh');
  const cards = [...document.querySelectorAll('.skill-card')];
  const search = document.querySelector('#skill-search');
  const more = document.querySelector('#show-more');
  const count = document.querySelector('#result-count');
  const empty = document.querySelector('#empty-state');
  function track(name, params = {}) {
    // No search text, clipboard content or account information is sent.
    try { if (typeof window.gtag === 'function') window.gtag('event', name, {page_language: zh ? 'zh-CN' : 'en', ...params}); } catch (_) { /* Analytics must not block interaction. */ }
  }
  document.addEventListener('click', event => {
    const link = event.target.closest('a');
    if (!link) return;
    const card = link.closest('.skill-card');
    const destination = new URL(link.href, location.href);
    const params = {skill_slug: card?.dataset.skill || 'directory', destination: destination.origin + destination.pathname};
    if (link.dataset.track === 'read_case') track('read_case', params);
    else if (link.dataset.track === 'read_guide' || link.classList.contains('starter')) track('read_guide', params);
    else if (link.closest('.platform-links') || link.matches('.primary-button,.ghost-button')) track('cta_click', params);
  });
  let category = 'all', limit = 12;
  function update() {
    const query = search.value.trim().toLocaleLowerCase();
    const matching = cards.filter(card => (category === 'all' || card.dataset.categories.split(' ').includes(category)) && card.dataset.search.toLocaleLowerCase().includes(query));
    const shown = new Set(matching.slice(0, limit));
    cards.forEach(card => { card.hidden = !shown.has(card); });
    count.textContent = zh ? `找到 ${matching.length} 个技能，显示 ${shown.size} 个` : `${matching.length} skills found · ${shown.size} shown`;
    empty.hidden = matching.length !== 0;
    more.hidden = matching.length <= limit;
  }
  search.addEventListener('input', () => {limit = 12; update();});
  document.querySelectorAll('[data-filter]').forEach(button => button.addEventListener('click', () => {
    category = button.dataset.filter; limit = 12;
    document.querySelectorAll('[data-filter]').forEach(b => {const active=b===button;b.classList.toggle('active',active);b.setAttribute('aria-pressed',String(active));});
    update();
  }));
  more.addEventListener('click', () => {limit += 12; update();});
  let timer;
  document.querySelectorAll('[data-copy]').forEach(button => button.addEventListener('click', async () => {
    const status = document.querySelector('#copy-status');
    try {await navigator.clipboard.writeText(button.dataset.copy);track(button.dataset.copy.includes('skills add ') && !button.dataset.copy.endsWith(' -l') ? 'copy_install' : 'copy_command', {skill_slug: button.closest('.skill-card')?.dataset.skill || 'getting_started'});status.textContent = zh ? '命令已复制，请粘贴到终端运行。' : 'Command copied. Paste it into your terminal.';}
    catch {track('copy_failed', {skill_slug: button.closest('.skill-card')?.dataset.skill || 'getting_started'});status.textContent = zh ? '未能访问剪贴板，请选择命令文字手动复制。' : 'Clipboard unavailable. Select and copy the command text.';}
    clearTimeout(timer);timer=setTimeout(()=>{status.textContent='';},5000);
  }));
  update();
})();
