(function (root) {
    var PROFILES = {
        cold: { label: 'Cold email', ideal: [15, 45], ok: [8, 60], words: [2, 7] },
        followup: { label: 'Follow-up', ideal: [10, 45], ok: [5, 60], words: [1, 7] },
        newsletter: { label: 'Newsletter', ideal: [25, 55], ok: [12, 70], words: [3, 10] },
        promo: { label: 'Promotional', ideal: [25, 55], ok: [12, 70], words: [3, 10] }
    };
    var MOBILE = 35, DESKTOP = 65;

    var TOKEN_RE = /\{\{\s*([\w.\- ]+?)\s*\}\}|\[\s*([A-Za-z][\w .\-]{0,24}?)\s*\]|%([A-Z_]{2,24})%|\*\|([A-Z_]{2,24})\|\*/g;
    var SAMPLES = { firstname: 'Alex', fname: 'Alex', first: 'Alex', name: 'Alex', lastname: 'Kim', lname: 'Kim', last: 'Kim', fullname: 'Alex Kim',
        company: 'Acme', companyname: 'Acme', org: 'Acme', organization: 'Acme', account: 'Acme', accountname: 'Acme', title: 'Head of Growth', jobtitle: 'Head of Growth',
        role: 'Head of Growth', city: 'Austin', location: 'Austin', country: 'the US', industry: 'fintech', website: 'acme.com', domain: 'acme.com',
        sendername: 'Sam', myname: 'Sam', product: 'Acme App', event: 'SaaStr', email: 'alex@acme.com' };
    var KNOWN = ['first_name', 'last_name', 'full_name', 'company', 'company_name', 'job_title', 'title', 'role', 'city', 'location', 'country',
        'industry', 'website', 'domain', 'sender_name', 'product', 'event', 'email', 'fname', 'organization'];
    var CJK_RE = /[\u1100-\u11ff\u2e80-\u303f\u3040-\u30ff\u3400-\u4dbf\u4e00-\u9fff\uac00-\ud7af\uf900-\ufaff\uff01-\uff60]/g;
    var VAGUE = ['somehow', 'something', 'collaborate', 'collaboration', 'partnership', 'opportunity', 'opportunities', 'synergy', 'synergies',
        'quick chat', 'quick call', 'pick your brain', 'touch base', 'work together', 'connect', 'explore', 'catch up', 'reaching out', 'hop on a call'];

    var SPAM = [
        '100% free', 'act now', 'apply now', 'buy now', 'call now', 'order now', 'click here', 'click below', 'limited time', 'last chance',
        'offer expires', 'while supplies last', 'once in a lifetime', 'urgent', 'asap', 'risk-free', 'risk free', 'no cost', 'no obligation',
        'guarantee', 'guaranteed', 'earn money', 'make money', 'extra income', 'fast cash', 'cash bonus', 'double your', 'million dollars',
        'winner', 'you have been selected', "you've been selected", 'congratulations', 'exclusive deal', 'special promotion', 'best price',
        'lowest price', 'cheap', 'incredible deal', 'miracle', 'not spam', "this isn't spam", "don't delete", 'dear friend', 'credit card',
        'increase sales', 'increase traffic', 'free', 'discount', 'save big', '% off', 'sale', 'deal', 'offer', 'prize', 'bonus',
        '立即领取', '中奖', '恭喜', '免费', '限时', '领取', '优惠', '折扣', '秒杀', '赚钱', '点击', '抢购', '红包', '返现', '特价', '最后机会', '大促',
        '包邮', '清仓', '低价', '保证', '无风险', '紧急'
    ];
    var PROMO_OK = { free: 1, discount: 1, sale: 1, deal: 1, offer: 1, '% off': 1, 'save big': 1, bonus: 1, '免费': 1, '优惠': 1, '折扣': 1, '特价': 1, '包邮': 1, '限时': 1 };
    var GENERIC = ['hi', 'hello', 'hey', 'hi there', 'hello there', 'following up', 'follow up', 'follow-up', 'checking in', 'just checking in',
        'touching base', 'quick question', 'question', 'introduction', 'intro', 'partnership', 'collaboration', 'opportunity', 'meeting', 'update', 'newsletter'];
    var ACRONYMS = { AI: 1, API: 1, APIS: 1, B2B: 1, B2C: 1, SEO: 1, GEO: 1, CEO: 1, CTO: 1, CMO: 1, COO: 1, VP: 1, PH: 1, HN: 1, US: 1, UK: 1, EU: 1, ROI: 1, KPI: 1,
        CRM: 1, MRR: 1, ARR: 1, SDK: 1, LLM: 1, GPT: 1, MVP: 1, YC: 1, SAAS: 1, PLG: 1, GTM: 1, OKR: 1, CAC: 1, LTV: 1, NPS: 1, UX: 1, UI: 1, PR: 1, Q1: 1, Q2: 1, Q3: 1, Q4: 1,
        AWS: 1, GCP: 1, SQL: 1, CSV: 1, PDF: 1, URL: 1, FAQ: 1, DM: 1, ICP: 1, IPO: 1, VC: 1, LLC: 1, INC: 1, CES: 1, SXSW: 1, NYC: 1, SF: 1, LA: 1, MCP: 1, RAG: 1, OSS: 1 };
    var EMOJI_RE = /[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{2B00}-\u{2BFF}\u{1F900}-\u{1F9FF}]/gu;

    function escapeRe(s) { return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }
    function phraseRe(p) {
        var start = /^\w/.test(p) ? '\\b' : '', end = /\w$/.test(p) ? '\\b' : '';
        return new RegExp(start + escapeRe(p) + end, 'i');
    }
    var SPAM_RE = SPAM.map(function (p) { return { p: p, re: phraseRe(p) }; });
    var VAGUE_RE = VAGUE.map(function (p) { return { p: p, re: phraseRe(p) }; });

    function norm(key) { key = key.toLowerCase(); var dot = key.lastIndexOf('.'); if (dot >= 0) key = key.slice(dot + 1); return key.replace(/[\s._\-]+/g, ''); }
    function lev(a, b) {
        var d = [], i, j;
        for (i = 0; i <= a.length; i++) d[i] = [i];
        for (j = 0; j <= b.length; j++) d[0][j] = j;
        for (i = 1; i <= a.length; i++) for (j = 1; j <= b.length; j++)
            d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
        return d[a.length][b.length];
    }
    function nearKnown(key) {
        var k = norm(key), best = null, bd = 99;
        if (k.length < 4) return null;
        KNOWN.forEach(function (c) { var dd = lev(k, norm(c)); if (dd < bd) { bd = dd; best = c; } });
        return bd > 0 && bd <= 2 ? best : null;
    }

    function tokens(text) {
        var found = [], custom = [], typos = [];
        var rendered = text.replace(TOKEN_RE, function (m, a, b, c, d) {
            var key = (a || b || c || d || '').trim(), k = norm(key);
            if (SAMPLES[k]) { found.push(m); return SAMPLES[k]; }
            if (b) return m;
            var near = nearKnown(key);
            if (near) { typos.push({ tag: m, suggest: near }); return m; }
            found.push(m); custom.push(m);
            return key.toLowerCase().replace(/[_\-]+/g, ' ');
        });
        return { rendered: rendered, found: found, custom: custom, typos: typos };
    }

    function brokenTag(text) {
        var rest = text.replace(TOKEN_RE, ' ');
        if (/[{}]|\*\||\|\*/.test(rest)) return true;
        var m, re = /%([A-Z][A-Z_]{1,23})\b/g;
        while ((m = re.exec(rest))) if (SAMPLES[norm(m[1])]) return true;
        re = /\[\s*([A-Za-z][\w.\-]*(?:[ _][A-Za-z]+)?)(?![^\[]*\])/g;
        while ((m = re.exec(rest))) if (SAMPLES[norm(m[1])] || SAMPLES[norm(m[1].split(/\s/)[0])]) return true;
        return false;
    }

    function width(s) { return Array.from(s).length + (s.match(CJK_RE) || []).length; }
    function chars(s) { return width(s); }

    function truncate(s, n) {
        if (width(s) <= n) return s;
        var out = '', w = 0;
        Array.from(s).some(function (ch) { var cw = CJK_RE.test(ch) ? 2 : 1; CJK_RE.lastIndex = 0; if (w + cw > n - 1) return true; out += ch; w += cw; return false; });
        return out.replace(/\s+$/, '') + '…';
    }

    function analyze(raw, type, preheader) {
        var prof = PROFILES[type] || PROFILES.cold;
        type = PROFILES[type] ? type : 'cold';
        var text = String(raw == null ? '' : raw).replace(/[\r\n]+/g, ' ');
        if (!text.trim()) return { error: 'Enter a subject line to test.' };
        var checks = [], score = 100;
        function add(id, status, label, detail, delta) {
            checks.push({ id: id, status: status, label: label, detail: detail, delta: delta || 0 });
            score += delta || 0;
        }

        var tk = tokens(text);
        var shown = tk.rendered.trim();
        var len = chars(shown);
        var cjk = (shown.match(CJK_RE) || []).length;
        var isCjk = cjk / Math.max(1, Array.from(shown).length) > 0.3;
        var words = shown.split(/\s+/).filter(function (w) { return /[\p{L}\p{N}]/u.test(w); });

        if (len < prof.ok[0] || len > prof.ok[1]) {
            add('length', 'bad', 'Length: ' + len + ' characters', len > prof.ok[1]
                ? 'Too long for a ' + prof.label.toLowerCase() + '. Aim for ' + prof.ideal[0] + '–' + prof.ideal[1] + ' characters so the point survives on a phone.'
                : 'Too short to say anything specific. Aim for ' + prof.ideal[0] + '–' + prof.ideal[1] + ' characters.', -20);
        } else if (len < prof.ideal[0] || len > prof.ideal[1]) {
            add('length', 'warn', 'Length: ' + len + ' characters', 'Workable, but ' + prof.ideal[0] + '–' + prof.ideal[1] + ' characters is the sweet spot for a ' + prof.label.toLowerCase() + '.', -8);
        } else {
            add('length', 'good', 'Length: ' + len + ' characters', 'Within the ' + prof.ideal[0] + '–' + prof.ideal[1] + ' character range for a ' + prof.label.toLowerCase() + '.', 0);
        }

        if (isCjk) {
            add('words', 'info', 'Chinese, Japanese or Korean text', 'Each of these characters takes about two Latin characters of space, so length is counted that way and word count is skipped.', 0);
        } else if (words.length < prof.words[0] || words.length > prof.words[1]) {
            add('words', 'warn', 'Words: ' + words.length, prof.words[0] + '–' + prof.words[1] + ' words reads at a glance for this email type.', -5);
        } else {
            add('words', 'good', 'Words: ' + words.length, 'Easy to read at a glance.', 0);
        }

        if (len > MOBILE) {
            add('mobile', type === 'cold' || type === 'followup' ? 'warn' : 'info', 'Cut off on most phones',
                'Phones show roughly the first ' + MOBILE + ' characters: "' + truncate(shown, MOBILE) + '". Put the words that matter first.',
                type === 'cold' || type === 'followup' ? -5 : 0);
        } else {
            add('mobile', 'good', 'Fits on a phone', 'The whole line shows in a typical mobile inbox.', 0);
        }

        var lower = shown.toLowerCase();
        var spamHits = [], spamDelta = 0;
        SPAM_RE.forEach(function (s) {
            if (!s.re.test(shown)) return;
            if (spamHits.some(function (h) { return h.indexOf(s.p) >= 0 || s.p.indexOf(h) >= 0; })) return;
            spamHits.push(s.p);
            spamDelta += type === 'promo' && PROMO_OK[s.p] ? 3 : 8;
        });
        if (spamHits.length) {
            add('spam', type === 'promo' && spamDelta <= 6 ? 'warn' : 'bad', 'Spammy or salesy wording: ' + spamHits.map(function (h) { return '"' + h + '"'; }).join(', '),
                type === 'promo' ? 'Expected in a promotion, but stacking them looks like spam. Keep one and make it specific.'
                    : 'Reads like a sales blast. Words alone rarely send mail to spam (sender reputation matters more), but they lower replies.', -Math.min(spamDelta, 30));
        } else {
            add('spam', 'good', 'No spam-trigger wording', 'None of the ' + SPAM.length + ' common spam and sales phrases found.', 0);
        }

        var caps = (shown.match(/\b[A-Z][A-Z0-9]{2,}\b/g) || []).filter(function (w) { return !ACRONYMS[w] && /[A-Z]{3}/.test(w); });
        if (caps.length) {
            add('caps', 'bad', 'ALL CAPS: ' + caps.join(', '), 'Capital letters read as shouting and are a classic spam signal. Use sentence case.', -Math.min(10 * caps.length, 20));
        }

        var bangs = (shown.match(/[!！]/g) || []).length;
        if (/[!！]{2,}/.test(shown)) add('punct', 'bad', 'Repeated exclamation marks', '"!!" looks like spam in any inbox.', -15);
        else if (bangs && (type === 'cold' || type === 'followup')) add('punct', 'bad', 'Exclamation mark', 'A person writing to one person rarely uses "!" in a subject. Drop it.', -10);
        else if (bangs > 1) add('punct', 'warn', bangs + ' exclamation marks', 'One is enough.', -8);
        if (/[?？]{2,}/.test(shown)) add('qq', 'warn', 'Repeated question marks', 'Use a single "?".', -5);

        var money = /[$€£¥]|\d\s?%/.test(shown);
        if (money && (type === 'cold' || type === 'followup')) add('money', 'warn', 'Price or percentage', 'Money signs and "% off" make a one-to-one email look like a promotion.', -8);

        var emoji = (shown.match(EMOJI_RE) || []).length;
        if (emoji && (type === 'cold' || type === 'followup')) add('emoji', 'warn', 'Emoji', 'Emoji make a cold email look automated. Leave them for newsletters.', -10);
        else if (emoji > 1) add('emoji', 'warn', emoji + ' emoji', 'One emoji at most; some inboxes render them as boxes.', -5);
        else if (emoji === 1) add('emoji', 'info', 'One emoji', 'Fine for a newsletter or promotion. Check it renders in Outlook.', 0);

        var fake = /^\s*(re|fw|fwd)\s*:/i.test(text);
        if (fake && type !== 'followup') add('fake', 'bad', 'Starts with "' + text.trim().split(':')[0] + ':"', 'Faking a reply or forward on a first email is deceptive, breaks trust and can violate CAN-SPAM. Write a real subject.', -35);
        else if (fake) add('fake', 'info', 'Starts with "Re:"', 'Only correct if you are replying in the same thread. On a new thread, write a real subject.', 0);

        var broken = brokenTag(text);
        if (broken) add('broken', 'bad', 'Broken merge tag', 'A tag is missing a bracket, so recipients may see raw code. Fix it before sending.', -30);
        tk.typos.forEach(function (t) {
            add('typo', 'bad', 'Unknown merge field: ' + t.tag, 'Looks like a typo of "' + t.suggest + '". Most email tools send an unknown field blank or as raw code.', -25);
        });
        if (tk.custom.length) add('custom', 'info', 'Custom field: ' + tk.custom.join(', '), 'Make sure this field exists and is filled for every contact, or set a fallback.', 0);
        if (tk.found.length && !broken && !tk.typos.length) {
            var bonus = type === 'cold' || type === 'followup' ? 5 : 2;
            add('personal', 'good', 'Personalized: ' + tk.found.join(', '), 'Tested with sample values (e.g. Alex, Acme). Set a fallback for contacts with empty fields.', bonus);
        } else if (type === 'cold') {
            add('personal', 'info', 'No personalization', 'A name, company or specific detail usually lifts cold email replies.', 0);
        }

        var normText = lower.replace(/[^\p{L}\p{N}\s\-]/gu, '').replace(/\s+/g, ' ').trim();
        var generic = GENERIC.indexOf(normText) >= 0;
        if (generic) add('generic', 'bad', 'Too vague', '"' + shown + '" could be from anyone about anything. Name the topic, the person or the result.', -30);

        var vagueHits = generic ? [] : VAGUE_RE.filter(function (v) { return v.re.test(shown); }).map(function (v) { return v.p; });
        var specific = tk.found.length || /\d/.test(shown) || words.slice(1).some(function (w) { return /^\p{Lu}/u.test(w) && w !== 'I'; }) || isCjk;
        var vague = vagueHits.length && !specific;
        if (vague) add('specific', 'warn', 'Not specific', '"' + vagueHits[0] + '" with no name, company, number or topic could be from anyone. Say exactly what you want to do together.', -30);

        if (/[?？]\s*$/.test(shown) && (type === 'cold' || type === 'followup') && !generic && !vague) add('question', 'good', 'Asks a question', 'A short, specific question invites a reply.', 3);
        if (/\d/.test(shown.replace(TOKEN_RE, '')) && (type === 'newsletter' || type === 'promo')) add('number', 'good', 'Uses a number', 'Specific numbers make a newsletter or offer concrete.', 3);

        var titleWords = words.filter(function (w) { return /^[\p{L}]{4,}$/u.test(w); });
        if ((type === 'cold' || type === 'followup') && titleWords.length >= 3 && titleWords.every(function (w) { return /^\p{Lu}\p{Ll}/u.test(w); })) {
            add('titlecase', 'warn', 'Title Case', 'Capitalizing Every Word looks like marketing. Sentence case reads like a person wrote it.', -5);
        }

        if (/^\s|\s$|\s{2,}/.test(text)) add('spaces', 'warn', 'Extra spaces', 'Remove leading, trailing or double spaces.', -3);

        score = Math.max(0, Math.min(100, Math.round(score)));
        var grade = score >= 90 ? 'Excellent' : score >= 75 ? 'Good' : score >= 60 ? 'Needs work' : 'Poor';
        var pre = String(preheader || '').replace(/[\r\n]+/g, ' ').trim();
        var preRendered = pre ? tokens(pre).rendered : '';
        var preview = {
            mobile: truncate(shown, MOBILE),
            desktopSubject: truncate(shown, DESKTOP),
            desktopPreheader: preRendered && len < DESKTOP ? truncate(preRendered, Math.max(0, DESKTOP + 25 - len)) : ''
        };
        var order = { bad: 0, warn: 1, info: 2, good: 3 };
        checks.sort(function (a, b) { return order[a.status] - order[b.status]; });
        return { text: text.trim(), rendered: shown, type: type, score: score, grade: grade, length: len, words: words.length, checks: checks, preview: preview };
    }

    function compare(lines, type, preheader) {
        var rs = lines.map(function (l) { return String(l || '').trim(); }).filter(Boolean).slice(0, 10)
            .map(function (l) { return analyze(l, type, preheader); });
        var best = -1, bestScore = -1;
        rs.forEach(function (r, i) { if (!r.error && r.score > bestScore) { bestScore = r.score; best = i; } });
        return { results: rs, best: best };
    }

    var api = { analyze: analyze, compare: compare, tokens: tokens, truncate: truncate, PROFILES: PROFILES, SPAM: SPAM, MOBILE: MOBILE, DESKTOP: DESKTOP };
    if (typeof module === 'object' && module.exports) module.exports = api;
    else root.SubjectTester = api;
})(typeof window !== 'undefined' ? window : this);
