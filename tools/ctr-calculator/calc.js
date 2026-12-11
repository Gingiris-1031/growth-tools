(function (root) {
    function parseNum(s) {
        if (s === null || s === undefined) return NaN;
        var t = String(s).replace(/[,\s%]/g, '');
        if (t === '') return NaN;
        if (!/^-?\d*\.?\d+(e[+-]?\d+)?[kmb]?$/i.test(t)) return NaN;
        var m = { k: 1e3, m: 1e6, b: 1e9 }[t.slice(-1).toLowerCase()] || 1;
        var v = parseFloat(m === 1 ? t : t.slice(0, -1)) * m;
        return isFinite(v) ? v : NaN;
    }
    // ctrPct is a percentage (5 means 5%). Pass NaN for the unknown.
    function solveCtr(clicks, impressions, ctrPct) {
        var vals = [clicks, impressions, ctrPct], given = vals.filter(function (v) { return !isNaN(v); }).length;
        if (given < 2) return { error: 'Enter any two of clicks, impressions and CTR.' };
        if (vals.some(function (v) { return !isNaN(v) && v < 0; })) return { error: 'Use numbers that are zero or more.' };
        if (!isNaN(ctrPct) && ctrPct > 100) return { error: 'CTR cannot be more than 100%.' };
        if (given === 3 || isNaN(ctrPct)) {
            if (impressions === 0) return { error: 'Impressions must be more than 0.' };
            if (clicks > impressions) return { error: 'Clicks cannot be more than impressions. Check that both numbers cover the same period and placement.' };
            var r = clicks / impressions;
            var mismatch = given === 3 && Math.abs(r * 100 - ctrPct) > Math.max(0.01, ctrPct * 0.01) ? { entered: ctrPct / 100, actual: r } : null;
            return { clicks: clicks, impressions: impressions, ctr: r, solved: 'ctr', mismatch: mismatch };
        }
        if (isNaN(clicks)) return { clicks: impressions * ctrPct / 100, impressions: impressions, ctr: ctrPct / 100, solved: 'clicks' };
        if (ctrPct === 0) return { error: 'CTR must be more than 0% to calculate impressions.' };
        return { clicks: clicks, impressions: clicks / (ctrPct / 100), ctr: ctrPct / 100, solved: 'impressions' };
    }
    function normCdf(z) {
        // Abramowitz-Stegun 7.1.26 via erf, accurate to about 1e-7.
        var x = Math.abs(z) / Math.SQRT2, t = 1 / (1 + 0.3275911 * x);
        var e = 1 - (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-x * x);
        return z >= 0 ? 0.5 * (1 + e) : 0.5 * (1 - e);
    }
    // Two-proportion z-test, two-sided.
    function compare(cA, nA, cB, nB) {
        var v = [cA, nA, cB, nB];
        if (v.some(function (x) { return isNaN(x); })) return { error: 'Enter clicks and impressions for both A and B.' };
        if (v.some(function (x) { return x < 0; })) return { error: 'Use numbers that are zero or more.' };
        if (nA === 0 || nB === 0) return { error: 'Impressions must be more than 0 for both A and B.' };
        if (cA > nA || cB > nB) return { error: 'Clicks cannot be more than impressions.' };
        var pA = cA / nA, pB = cB / nB, p = (cA + cB) / (nA + nB);
        var se = Math.sqrt(p * (1 - p) * (1 / nA + 1 / nB));
        var z = se > 0 ? (pB - pA) / se : 0, pValue = se > 0 ? 2 * (1 - normCdf(Math.abs(z))) : 1;
        var lift = pA > 0 ? (pB - pA) / pA : (pB > 0 ? Infinity : 0);
        var small = cA + cB < 20 || Math.min(cA, cB, nA - cA, nB - cB) < 5;
        return { ctrA: pA, ctrB: pB, lift: lift, z: z, pValue: pValue, significant: pValue < 0.05 && !small, small: small };
    }
    function emailRates(delivered, opens, clicks) {
        if ([delivered, clicks].some(isNaN)) return { error: 'Enter delivered emails and clicks.' };
        if ([delivered, opens, clicks].some(function (x) { return !isNaN(x) && x < 0; })) return { error: 'Use numbers that are zero or more.' };
        if (delivered === 0) return { error: 'Delivered must be more than 0.' };
        if (clicks > delivered) return { error: 'Unique clicks cannot be more than delivered emails. Use unique clicks, not total clicks.' };
        if (!isNaN(opens) && opens > delivered) return { error: 'Unique opens cannot be more than delivered emails.' };
        if (!isNaN(opens) && clicks > opens) return { error: 'Unique clicks are higher than unique opens. Apple Mail Privacy Protection and blocked images undercount opens, so CTOR is not reliable here.' };
        return { clickRate: clicks / delivered, openRate: isNaN(opens) ? NaN : opens / delivered, ctor: isNaN(opens) || opens === 0 ? NaN : clicks / opens };
    }
    var api = { parseNum: parseNum, solveCtr: solveCtr, compare: compare, normCdf: normCdf, emailRates: emailRates };
    if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.CtrCalc = api;
})(this);
