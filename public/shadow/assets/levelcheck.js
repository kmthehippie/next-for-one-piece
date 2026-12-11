/*
 * Added to this copy of the guide; not part of the original site.
 *
 * 1. A standing reminder in the site header: play with urgency, minimise
 *    town time.
 * 2. On each zone band, next to the guide's "Lvl" badge, a fixed range built
 *    from the zone's level: "farm under N · rush over M".
 *      - rush over M: M is the top of the guide's recommended range. Above it
 *        you are ahead, so do the steps and move on without clearing.
 *      - farm under N: below N the zone is past the XP safe gap, so you lose
 *        XP and fights get risky. Farm a little before going through.
 *
 * XP rule (ARPG Explained, "XP penalty in PoE 2"): the safe gap is
 * 3 + floor(level / 16) levels. The guide gives recommended levels, not exact
 * area levels, so the top of the range stands in for the area level.
 */
(function () {
    'use strict';

    function el(tag, cls, text) {
        var n = document.createElement(tag);
        if (cls) n.className = cls;
        if (text != null) n.textContent = text;
        return n;
    }

    /* ── Header reminder ───────────────────────────────────────────── */
    var row = document.querySelector('.site-head-row');
    var brand = row && row.querySelector('.brand');
    if (brand) {
        var urge = el('div', 'urge');
        urge.setAttribute('role', 'note');
        urge.setAttribute('aria-label', 'Reminder');
        urge.appendChild(el('span', 'urge-item', '1. Play with urgency'));
        urge.appendChild(el('span', 'urge-item', '2. Minimise town time'));
        brand.insertAdjacentElement('afterend', urge);
        document.body.classList.add('has-urge');
    }

    /* ── Zone ranges ───────────────────────────────────────────────── */
    function safeGap(L) { return 3 + Math.floor(L / 16); }

    // "Lvl 26–27", "Lvl 33+", "Area Lvl 35"
    function parseRange(text) {
        var m = /(\d+)\s*(?:[–-]\s*(\d+)|(\+))?/.exec(text || '');
        if (!m) return null;
        var min = +m[1];
        return { min: min, max: m[2] ? +m[2] : min, open: !!m[3] };
    }

    // Lowest level that still gets full XP in a zone of this level.
    function farmBelow(area) {
        for (var L = 1; L <= area; L++) if (L >= area - safeGap(L)) return L;
        return area;
    }

    document.querySelectorAll('.main > .zone-header .lvl').forEach(function (badge) {
        var r = parseRange(badge.textContent);
        if (!r) return;
        var farm = farmBelow(r.max);
        var chip = el('span', 'lvl-guide');
        if (farm > 1) chip.appendChild(el('span', 'lg-farm', 'farm under ' + farm));
        if (!r.open) chip.appendChild(el('span', 'lg-rush', 'rush over ' + r.max));
        if (!chip.childNodes.length) return;
        chip.title = (farm > 1 ? 'Under level ' + farm + ': you lose XP here. Farm a little first. ' : '') +
                     (!r.open ? 'Over level ' + r.max + ': you are ahead. Do the steps and move on, no clearing.' : '');
        badge.insertAdjacentElement('afterend', chip);
    });
})();
