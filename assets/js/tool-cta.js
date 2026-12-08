/* Shared purchase CTA for free tool pages: English -> Gumroad, Chinese -> CNY 599 bundle via WeChat. A WeChat copy is a contact-intent signal, not a purchase. */
(function () {
    var PRODUCTS = {
        'nxkifd': { title: 'AI Product Global Launch Guide', price: 99, desc: 'The launch playbook with case studies: positioning, creator and community channels, launch week and growth loops.' },
        'vhmkew': { title: 'Open-Source Marketing Manual', price: 49, desc: "The manual behind AFFiNE's 0→33K stars: positioning, README, Reddit, Hacker News and community SOPs." },
        'zxamur': { title: 'Product Hunt Launch Action Guide', price: 49, desc: 'The step-by-step Product Hunt plan: preparation, launch day and follow-up.' },
        'zaarq': { title: 'AI B2B Full-Lifecycle Growth Guide', price: 99, desc: 'Going global with an AI B2B product: positioning, channels, sales and retention.' },
        'gingiris-complete-global-launch-bundle': { title: 'Complete Global Launch Playbook Bundle', price: 249, desc: 'All four Gingiris playbooks: Product Hunt, open-source marketing, AI product launch and AI B2B growth.' }
    };
    var WECHAT = 'staywildgrow';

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
            '.gg-cta-foot a{color:inherit}';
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
                        '<div class="gg-cta-row">' +
                            '<button type="button" class="gg-cta-btn" data-gg-copy>复制微信号 ' + WECHAT + '</button>' +
                            '<a class="gg-cta-link" href="https://gingiris.com/zh/learning#bundle" data-gg-type="resource_bundle">查看资料包目录 →</a>' +
                        '</div>' +
                        '<p class="gg-cta-status" role="status" aria-live="polite"></p>' +
                    '</div>' +
                '</div>' +
                '<p class="gg-cta-foot">Want hands-on help with your launch? <a href="https://gingiris.com/en/services" data-gg-type="consultation">Consulting with Iris</a> is booked separately from the guides (WeChat: 15290810236).</p>';

            Array.prototype.forEach.call(el.querySelectorAll('[data-gg-type]'), function (a) {
                a.addEventListener('click', function () {
                    track('seo_cta_click', { cta_type: a.getAttribute('data-gg-type'), cta_location: 'tool_cta', tool_name: tool, page_path: location.pathname, destination: a.href });
                });
            });

            var btn = el.querySelector('[data-gg-copy]');
            var status = el.querySelector('.gg-cta-status');
            btn.addEventListener('click', function () {
                var done = function () {
                    status.textContent = '已复制。请在微信搜索 ' + WECHAT + '，留言「599资料包」。';
                    track('wechat_copy_success', { language: 'zh', cta_location: 'tool_cta', tool_name: tool, page_path: location.pathname });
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
