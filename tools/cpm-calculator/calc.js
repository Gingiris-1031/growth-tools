(function (root) {
    function ok(v) { return typeof v === 'number' && isFinite(v) && v >= 0; }
    function parseNum(s) {
        if (s === null || s === undefined) return NaN;
        var t = String(s).replace(/[,\s$€£¥₹]/g, '');
        if (t === '') return NaN;
        if (!/^-?\d*\.?\d+(e[+-]?\d+)?[kmb]?$/i.test(t)) return NaN;
        var m = { k: 1e3, m: 1e6, b: 1e9 }[t.slice(-1).toLowerCase()] || 1;
        var v = parseFloat(m === 1 ? t : t.slice(0, -1)) * m;
        return isFinite(v) ? v : NaN;
    }
    // Pass NaN for the unknown. Exactly one unknown is solved; with all three given, consistency is checked.
    function solveCpm(cost, impressions, cpm) {
        var given = [cost, impressions, cpm].filter(function (v) { return !isNaN(v); }).length;
        if (given < 2) return { error: 'Enter any two of total cost, impressions and CPM.' };
        if ([cost, impressions, cpm].some(function (v) { return !isNaN(v) && !ok(v); })) return { error: 'Use numbers that are zero or more.' };
        if (given === 3) {
            if (impressions === 0) return { error: 'Impressions must be more than 0.' };
            var actual = cost / impressions * 1000;
            var off = cpm ? Math.abs(actual - cpm) / cpm : (actual ? 1 : 0);
            return { cost: cost, impressions: impressions, cpm: actual, solved: 'cpm', mismatch: off > 0.01 ? { entered: cpm, actual: actual } : null };
        }
        if (isNaN(cpm)) {
            if (impressions === 0) return { error: 'Impressions must be more than 0 to calculate CPM.' };
            return { cost: cost, impressions: impressions, cpm: cost / impressions * 1000, solved: 'cpm' };
        }
        if (isNaN(cost)) return { cost: cpm * impressions / 1000, impressions: impressions, cpm: cpm, solved: 'cost' };
        if (cpm === 0) return { error: 'CPM must be more than 0 to calculate impressions.' };
        return { cost: cost, impressions: cost / cpm * 1000, cpm: cpm, solved: 'impressions' };
    }
    function div(a, b) { return !isNaN(a) && !isNaN(b) && b > 0 ? a / b : NaN; }
    function funnel(f) {
        if (!ok(f.cost) || !(f.impressions > 0)) return { error: 'Enter total cost and impressions (more than 0).' };
        var bad = ['clicks', 'conversions', 'revenue', 'targetCpa'].filter(function (k) { return !isNaN(f[k]) && !ok(f[k]); });
        if (bad.length) return { error: 'Use numbers that are zero or more.' };
        if (!isNaN(f.clicks) && f.clicks > f.impressions) return { error: 'Clicks cannot be more than impressions.' };
        if (!isNaN(f.conversions) && !isNaN(f.clicks) && f.conversions > f.clicks) return { error: 'Conversions cannot be more than clicks. If you count view-through conversions, leave clicks empty.' };
        var r = {
            cpm: f.cost / f.impressions * 1000,
            ctr: div(f.clicks, f.impressions),
            cpc: div(f.cost, f.clicks),
            cvr: div(f.conversions, f.clicks),
            cpa: div(f.cost, f.conversions),
            roas: div(f.revenue, f.cost),
            roi: div(f.revenue - f.cost, f.cost),
            impressionsPerConversion: div(f.impressions, f.conversions)
        };
        if (!isNaN(f.targetCpa) && f.targetCpa > 0 && !isNaN(f.conversions)) {
            r.breakEvenCpm = f.targetCpa * f.conversions / f.impressions * 1000;
            r.breakEvenCpc = !isNaN(f.clicks) && f.clicks > 0 ? f.targetCpa * f.conversions / f.clicks : NaN;
        }
        return r;
    }
    // rows: [{name, price, views, clicks}] → sorted by effective CPM, cheapest first.
    function compareCreators(rows, paidCpm) {
        var out = [], skipped = [];
        rows.forEach(function (row, i) {
            var name = (row.name || '').trim() || 'Creator ' + (i + 1);
            if (isNaN(row.price) && isNaN(row.views)) return;
            if (!ok(row.price) || !(row.views > 0)) { skipped.push(name); return; }
            var r = { name: name, price: row.price, views: row.views, ecpm: row.price / row.views * 1000, cpv: row.price / row.views };
            if (!isNaN(row.clicks) && row.clicks > 0 && row.clicks <= row.views) r.cpc = row.price / row.clicks;
            if (paidCpm > 0) r.vsPaid = r.ecpm / paidCpm;
            out.push(r);
        });
        out.sort(function (a, b) { return a.ecpm - b.ecpm; });
        var total = out.reduce(function (s, r) { s.price += r.price; s.views += r.views; return s; }, { price: 0, views: 0 });
        return { rows: out, skipped: skipped, totalPrice: total.price, totalViews: total.views, blendedCpm: total.views ? total.price / total.views * 1000 : NaN };
    }
    function toCsv(res, cur) {
        var esc = function (s) { s = String(s); return /[",\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s; };
        var lines = ['Creator,Price (' + cur + '),Expected views,Effective CPM,Cost per view,Cost per click'];
        res.rows.forEach(function (r) { lines.push([esc(r.name), r.price, Math.round(r.views), r.ecpm.toFixed(2), r.cpv.toFixed(4), r.cpc ? r.cpc.toFixed(2) : ''].join(',')); });
        return lines.join('\n');
    }
    var api = { parseNum: parseNum, solveCpm: solveCpm, funnel: funnel, compareCreators: compareCreators, toCsv: toCsv };
    if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.CpmCalc = api;
})(this);
