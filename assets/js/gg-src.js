/* First-touch source code for WeChat purchases: Wild records the code from the buyer's message, so a ¥599 sale can be traced to the landing page and channel. */
(function () {
    if (window.GGSrc) return;
    var KEY = 'gg_first_touch', TTL = 365 * 864e5, SITE = 'T';
    var CH = [
        [/chatgpt\.com|openai\.com/, 'GPT'], [/perplexity\./, 'PPLX'], [/gemini\.google|bard\.google/, 'GEM'],
        [/claude\.ai|copilot\.microsoft|deepseek|kimi|doubao/, 'AI'],
        [/(^|\.)google\./, 'G'], [/bing\.com|duckduckgo|yahoo\.|baidu\.com|yandex/, 'S'],
        [/github/, 'GH'], [/huggingface|^hf$/, 'HF'], [/dev\.?to/, 'DEV'], [/skills[._]sh/, 'SK'],
        [/x\.com|twitter\.com|t\.co$|linkedin|threads|reddit|zhihu|weibo|xiaohongshu/, 'SOC'],
        [/gingiris\.com/, 'OWN']
    ];
    function channel(src) {
        if (!src) return 'D';
        src = String(src).toLowerCase();
        for (var i = 0; i < CH.length; i++) if (CH[i][0].test(src)) return CH[i][1];
        return 'O';
    }
    function slug(path) {
        var parts = String(path || '/').split('?')[0].split('/').filter(Boolean);
        var s = parts.length ? parts[parts.length - 1] : 'home';
        return s.replace(/\.html?$/, '').replace(/^\d{4}-\d{2}-\d{2}-/, '').slice(0, 28) || 'home';
    }
    function read() {
        try {
            var v = JSON.parse(localStorage.getItem(KEY) || 'null');
            if (v && v.t && Date.now() - v.t < TTL) return v;
        } catch (_) {}
        return null;
    }
    function capture() {
        var ft = read();
        if (ft) return ft;
        var qs = new URLSearchParams(location.search);
        var src = qs.get('src');
        var ref = '';
        try { ref = document.referrer ? new URL(document.referrer).hostname : ''; } catch (_) {}
        ft = {
            t: Date.now(),
            code: src && /^[A-Za-z0-9/_.-]{1,60}$/.test(src) ? src : SITE + '/' + slug(location.pathname) + '/' + channel(qs.get('utm_source') || ref),
            ref: ref, utm: qs.get('utm_source') || '', land: location.pathname
        };
        if (/\/OWN$/.test(ft.code)) ft.code = ft.code.replace(/OWN$/, 'D');
        try { localStorage.setItem(KEY, JSON.stringify(ft)); } catch (_) {}
        return ft;
    }
    var ft = capture();
    function code() { return ft.code; }
    function note() { return '599资料包 ' + ft.code; }
    function tag(a) {
        try {
            var u = new URL(a.href);
            if (!/(^|\.)gingiris\.com$/.test(u.hostname) || u.hostname === location.hostname || u.searchParams.has('src')) return;
            u.searchParams.set('src', ft.code);
            a.href = u.toString();
        } catch (_) {}
    }
    document.addEventListener('mousedown', function (e) { var a = e.target.closest && e.target.closest('a[href]'); if (a) tag(a); }, true);
    document.addEventListener('touchstart', function (e) { var a = e.target.closest && e.target.closest('a[href]'); if (a) tag(a); }, { capture: true, passive: true });
    document.addEventListener('keydown', function (e) { if (e.key === 'Enter' && e.target.closest) { var a = e.target.closest('a[href]'); if (a) tag(a); } }, true);
    try { if (typeof window.gtag === 'function') window.gtag('set', { first_touch: ft.code }); } catch (_) {}
    window.GGSrc = { code: code, note: note };
})();
