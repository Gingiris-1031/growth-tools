(() => {
  const zh = document.documentElement.lang.startsWith('zh');
  const cards = [...document.querySelectorAll('.skill-card')];
  const search = document.querySelector('#skill-search');
  const more = document.querySelector('#show-more');
  const count = document.querySelector('#result-count');
  const empty = document.querySelector('#empty-state');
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
    try {await navigator.clipboard.writeText(button.dataset.copy);status.textContent = zh ? '命令已复制，请粘贴到终端运行。' : 'Command copied. Paste it into your terminal.';}
    catch {status.textContent = zh ? '未能访问剪贴板，请选择命令文字手动复制。' : 'Clipboard unavailable. Select and copy the command text.';}
    clearTimeout(timer);timer=setTimeout(()=>{status.textContent='';},5000);
  }));
  update();
})();
