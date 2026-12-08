(function (root) {
    function num(v) { return typeof v === 'number' && isFinite(v); }
    function has(v) { return num(v); }
    function ok(v) { return num(v) && v >= 0; }

    function parseNum(s) {
        if (s === null || s === undefined) return NaN;
        var t = String(s).replace(/[,\s$€£¥₹%]/g, '');
        if (t === '') return NaN;
        if (!/^-?\d*\.?\d+(e[+-]?\d+)?[kmb]?$/i.test(t)) return NaN;
        var m = { k: 1e3, m: 1e6, b: 1e9 }[t.slice(-1).toLowerCase()] || 1;
        var v = parseFloat(m === 1 ? t : t.slice(0, -1)) * m;
        return isFinite(v) ? v : NaN;
    }

    // Converts a churn rate measured over `fromMonths` to the equivalent rate over `toMonths`, assuming a constant rate.
    function convertChurn(rate, fromMonths, toMonths) {
        if (!num(rate) || rate < 0 || rate > 1 || !(fromMonths > 0) || !(toMonths > 0)) return NaN;
        return 1 - Math.pow(1 - rate, toMonths / fromMonths);
    }

    function unitEconomics(u) {
        if (!(u.arpa > 0)) return { error: 'Enter average revenue per account (ARPA) above 0.' };
        if (!num(u.margin) || u.margin <= 0 || u.margin > 1) return { error: 'Gross margin must be above 0% and at most 100%.' };
        if (!num(u.churn) || u.churn <= 0) return { error: 'Enter monthly churn above 0%. With zero churn, lifetime value has no limit.' };
        if (u.churn >= 1) return { error: 'Monthly churn must be below 100%.' };
        var cac = u.cac, cacFrom = 'entered';
        if (!has(cac) && has(u.spend) && has(u.newCustomers)) {
            if (!ok(u.spend)) return { error: 'Sales and marketing spend must be zero or more.' };
            if (!(u.newCustomers > 0)) return { error: 'New customers must be more than 0 to calculate CAC.' };
            cac = u.spend / u.newCustomers; cacFrom = 'spend';
        }
        if (has(cac) && cac < 0) return { error: 'CAC must be zero or more.' };
        var monthlyProfit = u.arpa * u.margin;
        var r = {
            lifetimeMonths: 1 / u.churn,
            ltvRevenue: u.arpa / u.churn,
            ltv: monthlyProfit / u.churn,
            monthlyGrossProfit: monthlyProfit,
            annualChurn: convertChurn(u.churn, 1, 12),
            cac: has(cac) ? cac : NaN,
            cacFrom: has(cac) ? cacFrom : null
        };
        r.ltvCac = has(cac) && cac > 0 ? r.ltv / cac : NaN;
        r.paybackMonths = has(cac) ? cac / monthlyProfit : NaN;
        r.maxCac = r.ltv / 3;
        return r;
    }

    function churn(c) {
        if (!(c.startCustomers > 0)) return { error: 'Enter customers at the start of the period (more than 0).' };
        var months = c.periodMonths > 0 ? c.periodMonths : 1;
        var lost = c.lostCustomers, added = c.newCustomers;
        if (!has(lost)) {
            if (!has(c.endCustomers) || !has(added)) return { error: 'Enter customers lost, or both customers at the end and new customers.' };
            if (!ok(c.endCustomers) || !ok(added)) return { error: 'Use customer counts that are zero or more.' };
            lost = c.startCustomers + added - c.endCustomers;
            if (lost < 0) return { error: 'End customers are more than start plus new customers. Check the new customers figure.' };
        } else if (!ok(lost)) return { error: 'Customers lost must be zero or more.' };
        if (lost > c.startCustomers + (has(added) ? added : 0)) return { error: 'Customers lost cannot be more than start customers plus new customers.' };
        var rate = lost / c.startCustomers;
        var r = { lost: lost, rate: rate, retention: rate <= 1 ? 1 - rate : NaN, periodMonths: months, flag: lost > c.startCustomers ? 'lost_new' : null };
        if (rate <= 1) {
            r.monthly = convertChurn(rate, months, 1);
            r.annual = convertChurn(rate, months, 12);
            r.lifetimeMonths = r.monthly > 0 ? 1 / r.monthly : Infinity;
        }
        if (has(c.startMrr)) {
            if (!(c.startMrr > 0)) return { error: 'Starting MRR must be more than 0.' };
            var bad = ['churnedMrr', 'contractionMrr', 'expansionMrr'].filter(function (k) { return has(c[k]) && !ok(c[k]); });
            if (bad.length) return { error: 'Use MRR amounts that are zero or more.' };
            var ch = c.churnedMrr || 0, co = c.contractionMrr || 0, ex = c.expansionMrr || 0;
            if (ch + co > c.startMrr) return { error: 'Churned plus contraction MRR cannot be more than starting MRR.' };
            r.grossMrrChurn = (ch + co) / c.startMrr;
            r.nrr = (c.startMrr - ch - co + ex) / c.startMrr;
            r.grr = 1 - r.grossMrrChurn;
            r.netMrrChurn = 1 - r.nrr;
        }
        return r;
    }

    var INTERVAL = { month: 1, quarter: 3, half: 6, year: 12, two_years: 24 };

    function mrr(plans) {
        var rows = [], skipped = [];
        (plans || []).forEach(function (p, i) {
            var name = (p.name || '').trim() || 'Plan ' + (i + 1);
            if (!has(p.price) && !has(p.customers)) return;
            var months = INTERVAL[p.interval] || 1, disc = has(p.discount) ? p.discount : 0;
            if (!ok(p.price) || !ok(p.customers) || disc < 0 || disc > 1) { skipped.push(name); return; }
            var perAccount = p.price * (1 - disc) / months;
            rows.push({ name: name, price: p.price, interval: p.interval in INTERVAL ? p.interval : 'month', customers: p.customers, discount: disc, mrrPerAccount: perAccount, mrr: perAccount * p.customers });
        });
        var total = rows.reduce(function (s, r) { return s + r.mrr; }, 0), customers = rows.reduce(function (s, r) { return s + r.customers; }, 0);
        rows.forEach(function (r) { r.share = total > 0 ? r.mrr / total : NaN; });
        return { rows: rows, skipped: skipped, mrr: total, arr: total * 12, customers: customers, arpa: customers > 0 ? total / customers : NaN };
    }

    function movement(m) {
        if (!ok(m.startMrr)) return { error: 'Enter starting MRR (zero or more).' };
        var keys = ['newMrr', 'expansionMrr', 'contractionMrr', 'churnedMrr'];
        if (keys.some(function (k) { return has(m[k]) && !ok(m[k]); })) return { error: 'Use MRR amounts that are zero or more.' };
        var n = m.newMrr || 0, ex = m.expansionMrr || 0, co = m.contractionMrr || 0, ch = m.churnedMrr || 0;
        if (co + ch > m.startMrr) return { error: 'Contraction plus churned MRR cannot be more than starting MRR.' };
        var end = m.startMrr + n + ex - co - ch, lostMrr = co + ch;
        return {
            endMrr: end, netNewMrr: end - m.startMrr, endArr: end * 12,
            growth: m.startMrr > 0 ? (end - m.startMrr) / m.startMrr : NaN,
            quickRatio: lostMrr > 0 ? (n + ex) / lostMrr : (n + ex > 0 ? Infinity : NaN)
        };
    }

    function breakEven(b) {
        if (!ok(b.fixedCosts)) return { error: 'Enter monthly fixed costs (zero or more).' };
        if (!(b.arpa > 0)) return { error: 'Enter average revenue per account (ARPA) above 0.' };
        if (!num(b.margin) || b.margin <= 0 || b.margin > 1) return { error: 'Gross margin must be above 0% and at most 100%.' };
        var keys = ['customers', 'newPerMonth', 'churn', 'cac'];
        if (keys.some(function (k) { return has(b[k]) && !ok(b[k]); })) return { error: 'Use numbers that are zero or more.' };
        if (has(b.churn) && b.churn >= 1) return { error: 'Monthly churn must be below 100%.' };
        var unit = b.arpa * b.margin, add = b.newPerMonth || 0, ch = b.churn || 0, cac = b.cac || 0, start = b.customers || 0;
        var acq = add * cac, needed = (b.fixedCosts + acq) / unit;
        var r = { contribution: unit, acquisitionSpend: acq, customersNeeded: Math.ceil(needed - 1e-9), mrrNeeded: Math.ceil(needed - 1e-9) * b.arpa, profitNow: start * unit - b.fixedCosts - acq };
        r.breakEvenRevenue = b.margin > 0 ? (b.fixedCosts + acq) / b.margin : NaN;
        r.steadyState = ch > 0 ? add / ch : (add > 0 ? Infinity : start);
        if (start >= r.customersNeeded) { r.month = 0; r.path = [{ month: 0, customers: start, profit: r.profitNow }]; return r; }
        var c = start, path = [{ month: 0, customers: c, profit: r.profitNow }];
        for (var t = 1; t <= 120; t++) {
            c = c * (1 - ch) + add;
            var profit = c * unit - b.fixedCosts - acq;
            path.push({ month: t, customers: c, profit: profit });
            if (c >= r.customersNeeded - 1e-9) { r.month = t; break; }
        }
        r.path = path;
        if (r.month === undefined) {
            r.month = null;
            r.newNeeded = ch > 0 ? Math.ceil(r.customersNeeded * ch) : NaN;
        }
        return r;
    }

    function toCsv(res, cur) {
        var esc = function (s) { s = String(s); return /[",\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s; };
        var lines = ['Plan,List price (' + cur + '),Billing,Discount,Customers,MRR per account,MRR,Share of MRR'];
        res.rows.forEach(function (r) {
            lines.push([esc(r.name), r.price, r.interval, (r.discount * 100).toFixed(1) + '%', r.customers, r.mrrPerAccount.toFixed(2), r.mrr.toFixed(2), isFinite(r.share) ? (r.share * 100).toFixed(1) + '%' : ''].join(','));
        });
        lines.push(['Total', '', '', '', res.customers, isFinite(res.arpa) ? res.arpa.toFixed(2) : '', res.mrr.toFixed(2), ''].join(','));
        lines.push(['ARR', '', '', '', '', '', res.arr.toFixed(2), ''].join(','));
        return lines.join('\n');
    }

    var api = { parseNum: parseNum, convertChurn: convertChurn, unitEconomics: unitEconomics, churn: churn, mrr: mrr, movement: movement, breakEven: breakEven, toCsv: toCsv, INTERVAL: INTERVAL };
    if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.SaasCalc = api;
})(this);
