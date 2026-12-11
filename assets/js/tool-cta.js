/* Shared purchase CTA for free tool pages: English -> Gumroad, Chinese -> CNY 599 bundle via WeChat. A WeChat copy is a contact-intent signal, not a purchase. */
(function () {
    var PRODUCTS = {
        'nxkifd': { title: 'AI Product Global Launch Guide', price: 99, desc: 'The launch playbook with case studies: positioning, creator and community channels, launch week and growth loops.' },
        'vhmkew': { title: 'Open-Source Marketing Manual', price: 49, desc: "The manual behind AFFiNE's 0→33K stars: positioning, README, Reddit, Hacker News and community SOPs." },
        'zxamur': { title: 'Product Hunt Launch Action Guide', price: 49, desc: 'The step-by-step Product Hunt plan: preparation, launch day and follow-up.' },
        'zaarq': { title: 'AI B2B Full-Lifecycle Growth Guide', price: 99, desc: 'Going global with an AI B2B product: positioning, channels, sales and retention.' },
        'gingiris-complete-global-launch-bundle': { title: 'Complete Global Launch Playbook Bundle', price: 249, desc: 'Every Gingiris English playbook in one purchase: Product Hunt, open-source marketing, AI product launch and AI B2B growth.' }
    };
    var WECHAT = 'staywildgrow';
    if (!window.GGSrc && !document.querySelector('script[src="/assets/js/gg-src.js"]')) {
        var gs = document.createElement('script'); gs.src = '/assets/js/gg-src.js'; document.head.appendChild(gs);
    }
    function wechatNote() { return window.GGSrc ? window.GGSrc.note() : '599资料包'; }
    var SKILLS = {
        'competitor-research': { id: 'competitor-research-playbook', title: 'Competitor Research Playbook', desc: 'Have your AI agent study comparable competitors by buyer, stage and business model, keep dated evidence, and end with action cards.' },
        'seo-geo': { id: 'gingiris-seo-geo', title: 'SEO & GEO Skill', desc: 'Have your AI agent pick pages by search intent, fix low-CTR titles and track AI citations separately from clicks.' },
        'kol-outreach': { id: 'gingiris-kol-outreach', title: 'KOL Outreach Skill', desc: 'Have your AI agent shortlist creators by median views, price them, write the brief and track every post with UTMs.' },
        'go-global': { id: 'gingiris-go-global', title: 'Go-Global Skill', desc: 'Have your AI agent run market judgment, competitor research, positioning and the first 100 users, phase by phase.' },
        'b2b-saas-growth': { id: 'gingiris-b2b-growth', title: 'B2B SaaS Growth Skill', desc: 'Have your AI agent check signup-to-paid before you scale, then pick PLG, sales-led or hybrid by deal size.' },
        'user-interview': { id: 'gingiris-user-interview', title: 'User Research and Cold-Start Skill', desc: 'Have your AI agent plan outreach, interviews and Beta follow-up around what users actually do.' },
        'open-source-marketing': { id: 'gingiris-opensource', title: 'Open-Source Marketing Skill', desc: 'Have your AI agent prepare the README, launch article and channel plan behind AFFiNE\u2019s 0\u219233K stars.' },
        'github-star-growth': { id: 'gingiris-github-star-growth', title: 'GitHub Stars Growth Skill', desc: 'Have your AI agent run the monthly content, community and contributor cadence for steady star growth.' },
        'product-hunt-launch': { id: 'gingiris-launch', title: 'Product Hunt Launch Skill', desc: 'Have your AI agent build the 14-day launch timeline, hunter shortlist and maker comment.' },
        'growth-finder': { id: 'gingiris-growth-finder', title: 'Growth Strategy Skill', desc: 'Have your AI agent find the growth model, stage and main constraint, then route to the right playbook.' }
    };

    function track(event, params) {
        try { if (typeof window.gtag === 'function') window.gtag('event', event, params); } catch (_) {}
    }

    function style() {
        if (document.getElementById('gg-cta-style')) return;
        var s = document.createElement('style');
        s.id = 'gg-cta-style';
        s.textContent =
            '.gg-cta{max-width:880px;margin:40px auto;padding:0 24px}' +
            '.gg-cta-grid{display:grid;grid-template-columns:1fr 1fr;gap:16px}' +
            '@media (max-width:700px){.gg-cta-grid{grid-template-columns:1fr}}' +
            '.gg-cta-card{border:1px solid var(--border,rgba(0,0,0,.16));border-radius:14px;padding:22px;background:var(--vis-green-wash,rgba(192,214,150,.32));color:var(--text,#000);min-width:0}' +
            '.gg-cta-card.gg-zh{background:var(--vis-blue-wash,rgba(176,213,223,.32))}' +
            '.gg-cta-k{font-size:12px;font-weight:700;letter-spacing:.04em;text-transform:uppercase;color:var(--text-secondary,rgba(0,0,0,.66));margin:0 0 6px}' +
            '.gg-cta-card h3{font-size:18px;margin:0 0 8px;line-height:1.3}' +
            '.gg-cta-card p{font-size:14px;line-height:1.6;margin:0 0 14px;color:var(--text,#000)}' +
            '.gg-cta-row{display:flex;flex-wrap:wrap;gap:10px;align-items:center}' +
            '.gg-cta-btn{display:inline-block;padding:10px 16px;border-radius:8px;background:var(--text,#000);color:var(--bg,#fff)!important;font-size:14px;font-weight:600;text-decoration:none;border:1px solid var(--text,#000);cursor:pointer;font-family:inherit}' +
            '.gg-cta-btn:hover{opacity:.85}' +
            '.gg-cta-link{font-size:14px;font-weight:600;color:var(--text,#000)}' +
            '.gg-cta-status{font-size:13px;min-height:1em;margin:10px 0 0!important;color:var(--text-secondary,rgba(0,0,0,.66))!important}' +
            '.gg-cta-foot{font-size:13px;color:var(--text-secondary,rgba(0,0,0,.66));margin:14px 0 0}' +
            '.gg-cta-foot a{color:inherit}' +
            '.gg-cta-docs{font-size:13px!important;color:var(--text-secondary,rgba(0,0,0,.66))!important}' +
            '.gg-cta-skill{margin-top:16px;border:1px solid var(--border,rgba(0,0,0,.16));border-radius:14px;padding:20px 22px;min-width:0}' +
            '.gg-cta-skill h3{font-size:17px;margin:0 0 6px;line-height:1.3}' +
            '.gg-cta-skill p{font-size:14px;line-height:1.6;margin:0 0 12px}' +
            '.gg-cta-cmd{display:flex;gap:10px;align-items:center;flex-wrap:wrap;margin:0 0 10px}' +
            '.gg-cta-cmd code{flex:1 1 260px;min-width:0;overflow-x:auto;white-space:nowrap;padding:9px 12px;border-radius:8px;background:var(--code-bg,#f2f2f2);color:var(--code-text,#000);font-family:\'JetBrains Mono\',monospace;font-size:13px}' +
            '.gg-cta-ghost{padding:9px 14px;border-radius:8px;border:1px solid var(--text,#000);background:transparent;color:var(--text,#000);font-size:14px;font-weight:600;cursor:pointer;font-family:inherit}';
        document.head.appendChild(s);
    }

    function render(scope) {
        var nodes = (scope || document).querySelectorAll('[data-gg-cta]:not([data-gg-done])');
        if (!nodes.length) return;
        style();
        Array.prototype.forEach.call(nodes, function (el) {
            var tool = el.getAttribute('data-tool') || 'tool';
            var id = el.getAttribute('data-product');
            var p = PRODUCTS[id] || PRODUCTS['gingiris-complete-global-launch-bundle'];
            if (!PRODUCTS[id]) id = 'gingiris-complete-global-launch-bundle';
            var zh = el.getAttribute('data-zh') || '出海发布与增长的完整方法';
            var docs = el.getAttribute('data-docs');
            var skillSlug = el.getAttribute('data-skill');
            var sk = SKILLS[skillSlug];
            var cmd = sk ? 'npx -y skills add Gingiris-1031/gingiris-skills --skill ' + sk.id : '';
            var gum = 'https://gingiris.gumroad.com/l/' + id + '?utm_source=tools.gingiris.com&utm_medium=tool&utm_campaign=' + encodeURIComponent(tool);
            el.setAttribute('data-gg-done', '1');
            el.classList.add('gg-cta');
            el.innerHTML =
                '<div class="gg-cta-grid">' +
                    '<div class="gg-cta-card">' +
                        '<p class="gg-cta-k">Go further</p>' +
                        '<h3>' + p.title + '</h3>' +
                        '<p>' + p.desc + '</p>' +
                        '<a class="gg-cta-btn" href="' + gum + '" target="_blank" rel="noopener" data-gg-type="gumroad">Get it on Gumroad · $' + p.price + ' →</a>' +
                    '</div>' +
                    '<div class="gg-cta-card gg-zh" lang="zh-CN">' +
                        '<p class="gg-cta-k">中文读者</p>' +
                        '<h3>24 份出海增长资料包 · ¥599</h3>' +
                        '<p>' + zh + '都在资料包里。加微信 <strong>' + WECHAT + '</strong>，留言「599资料包」确认目录和购买方式。</p>' +
                        (docs ? '<p class="gg-cta-docs">对应资料：' + docs + '</p>' : '') +
                        '<div class="gg-cta-row">' +
                            '<button type="button" class="gg-cta-btn" data-gg-copy>复制微信号 ' + WECHAT + '</button>' +
                            '<a class="gg-cta-link" href="https://gingiris.com/zh/learning#bundle" data-gg-type="resource_bundle">查看资料包目录 →</a>' +
                        '</div>' +
                        '<p class="gg-cta-status" role="status" aria-live="polite"></p>' +
                        '<p class="gg-cta-docs">想先系统入门：<a class="gg-cta-link" href="https://xiaobot.net/p/Gingiris?refer=29043fdd-91ec-42c2-a88d-cb47d1718826" target="_blank" rel="noopener" data-gg-type="xiaobot_course">¥299 出海增长系统课（小报童，21 节）→</a>，与资料包内容不重复，单独购买。</p>' +
                    '</div>' +
                '</div>' +
                (sk ? '<div class="gg-cta-skill">' +
                    '<p class="gg-cta-k">Free skill for AI agents</p>' +
                    '<h3>' + sk.title + '</h3>' +
                    '<p>' + sk.desc + ' Works with Claude Code, Codex, Cursor and other agents that support skills.</p>' +
                    '<div class="gg-cta-cmd"><code>' + cmd + '</code><button type="button" class="gg-cta-ghost" data-gg-skill-copy>Copy command</button></div>' +
                    '<a class="gg-cta-link" href="/skills/' + skillSlug + '/" data-gg-type="skill_page">How to use this skill →</a>' +
                '</div>' : '') +
                '<p class="gg-cta-foot">Want hands-on help with your launch? <a href="https://gingiris.com/en/services" data-gg-type="consultation">Consulting with Iris</a> is booked separately from the guides (WeChat: 15290810236).</p>';

            Array.prototype.forEach.call(el.querySelectorAll('[data-gg-type]'), function (a) {
                a.addEventListener('click', function () {
                    track('seo_cta_click', { cta_type: a.getAttribute('data-gg-type'), cta_location: 'tool_cta', tool_name: tool, page_path: location.pathname, destination: a.href });
                });
            });

            var skBtn = el.querySelector('[data-gg-skill-copy]');
            if (skBtn) skBtn.addEventListener('click', function () {
                var ok = function () { skBtn.textContent = '\u2713 Copied'; setTimeout(function () { skBtn.textContent = 'Copy command'; }, 1400); track('skill_install_copy', { skill_name: sk.id, cta_location: 'tool_cta', tool_name: tool, page_path: location.pathname }); };
                var no = function () { skBtn.textContent = 'Select and copy'; };
                if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(cmd).then(ok, no); else no();
            });

            var btn = el.querySelector('[data-gg-copy]');
            var status = el.querySelector('.gg-cta-status');
            btn.addEventListener('click', function () {
                var done = function () {
                    status.textContent = '已复制。请在微信搜索 ' + WECHAT + '，加好友时留言「' + wechatNote() + '」。';
                    track('wechat_copy_success', { language: 'zh', cta_location: 'tool_cta', tool_name: tool, page_path: location.pathname, source_code: window.GGSrc ? window.GGSrc.code() : '' });
                };
                var fail = function () { status.textContent = '请手动复制微信号：' + WECHAT; };
                if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(WECHAT).then(done, fail);
                else fail();
            });
        });
    }

    window.GGToolCta = { render: render };
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { render(); });
    else render();
})();
