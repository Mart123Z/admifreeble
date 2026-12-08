/* Méthodes quantitatives et mathématiques : moteur commun des chapitres (maths-ch*.js).
   - Formules écrites en TeX et rendues par KaTeX (vendor/katex), au moment où le chapitre s'ouvre.
   - Balises dans le texte (String.raw) :
       ¤…¤   formule en ligne            ¤¤…¤¤   formule centrée
       ⟦…⟧   formule en ligne floutable  ⟦⟦…⟧⟧   formule centrée floutable
     (« floutable » = entourée de mark.k : c'est elle que « Masquer les formules » rend floue.)
   - Exercices et exemples repliables (petite flèche), corrigés repliés à part.
   - Onglets : Fiche de révision, Synthèse (le cours complet), Exercices (les mêmes que dans le cours),
     Flashcards, Évaluation 1 et Évaluation 2 (sujet + zones d'écriture + correction masquée). */
(function () {
  "use strict";
  const css = document.createElement("style");
  css.textContent = `
:root[data-course="maths"] .prose h2 .n{display:none}
.prose .katex{font-size:1.06em}
.mfd{margin:6px 0 12px;overflow-x:auto;overflow-y:hidden}
.mfd .katex-display{margin:0}
.mfd mark.k{display:inline-block}
mark.k .katex{font-weight:400}
.mh3{font-size:19px;margin:22px 0 8px}
.mh4{font-size:16.5px;margin:18px 0 8px;color:var(--accent);font-family:var(--f-body);font-weight:600}
.mb{border-radius:var(--r);padding:12px 16px;margin:0 0 14px;font-size:15px;border:1px solid var(--line);border-left-width:5px;background:var(--surface)}
.mb>b.t{display:block;font-size:11px;letter-spacing:.12em;text-transform:uppercase;margin-bottom:5px}
.mb p:last-child,.mb ul:last-child,.mb ol:last-child{margin-bottom:0}
.mb ol,.mb ul{margin:4px 0 8px;padding-left:22px}
.mb-def{border-left-color:var(--accent);background:var(--accent-soft)}.mb-def>b.t{color:var(--accent)}
.mb-thm{border-left-color:#2E7D4F;background:#E3F2E7}.mb-thm>b.t{color:#2E7D4F}
.mb-ret{border-left-color:var(--accent);border-color:var(--accent);border-width:1.5px 1.5px 1.5px 5px}.mb-ret>b.t{color:var(--accent)}
.mb-nb{border-left-color:var(--gold);background:var(--gold-soft)}.mb-nb>b.t{color:var(--gold)}
.mb-rap{border-left-color:var(--blue);background:var(--blue-soft)}.mb-rap>b.t{color:var(--blue)}
.mb-met{border-left-color:var(--muted);background:var(--paper)}.mb-met>b.t{color:var(--muted)}
:root[data-theme="dark"] .mb-thm{background:#173024}:root[data-theme="dark"] .mb-thm>b.t{color:#74C69D}
@media (prefers-color-scheme: dark){:root:not([data-theme="light"]) .mb-thm{background:#173024}:root:not([data-theme="light"]) .mb-thm>b.t{color:#74C69D}}
.mx{border:1px solid var(--line);border-radius:12px;margin:0 0 14px;background:var(--surface)}
.mx>summary{list-style:none;cursor:pointer;display:flex;align-items:center;gap:8px;padding:10px 14px;font-weight:600;font-size:15px;user-select:none;-webkit-user-select:none}
.mx>summary::-webkit-details-marker{display:none}
.mchev{display:inline-block;transition:transform .18s;color:var(--accent);font-size:13px;width:12px}
details[open]>summary>.mchev{transform:rotate(90deg)}
.mx-k{font-size:11.5px;letter-spacing:.1em;text-transform:uppercase;color:var(--accent)}
.mx-eg>summary .mx-k{color:var(--blue)}
.mx-ex{border-left:4px solid var(--accent)}
.mx-eg{border-left:4px solid var(--blue)}
.mx>.mx-b{padding:0 16px 12px}
.mx-q>*:last-child{margin-bottom:8px}
.mx-sol{border-top:1px dashed var(--line);margin:4px -16px -12px;padding:0 16px}
.mx-sol>summary{list-style:none;cursor:pointer;display:flex;align-items:center;gap:8px;padding:9px 0;font-size:13px;font-weight:600;letter-spacing:.06em;text-transform:uppercase;color:var(--ok)}
.mx-sol>summary::-webkit-details-marker{display:none}
.mx-sol>summary .mchev{color:var(--ok)}
.mx-sol[open]{padding-bottom:12px;background:color-mix(in srgb,var(--ok) 5%,transparent);border-radius:0 0 12px 12px}
.mx-sol>div>*:last-child{margin-bottom:0}
.mlb{margin:0 0 14px}.mlb>p.mlb-h{margin:0 0 4px}
.mlb b.t{font-weight:700}
.mlb-nb b.t{color:var(--gold)}.mlb-rap b.t{color:var(--blue)}.mlb-met b.t{color:var(--muted)}
.mlb .mfd{margin-left:0}
.mx-eg{border:0;border-left:3px solid var(--blue);border-radius:0;background:transparent}
.mx-eg>summary{padding:4px 12px}.mx-eg>.mx-b{padding:0 14px 4px}
.mintro{font-size:15.5px}
.mx .tbl{overflow-x:auto}.mx .tbl td,.mx .tbl th{white-space:nowrap}
.prose th .katex{text-transform:none}
.mcalc{font-size:15px;line-height:1.75}
.mcalc .katex-display{margin:.35em 0}
.mtwo{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:10px 22px;align-items:start}
.mfig{margin:8px 0 14px;text-align:center}.mfig figcaption{font-size:12.5px;color:var(--muted);margin-top:2px}
.mplot .mc.k-b{stroke:#2F6FD0}.mplot .mc.k-p{stroke:#D0457A}.mplot .mc.k-g{stroke:#2E7D4F}
.mplot .mlab.k-b{fill:#2F6FD0}.mplot .mlab.k-p{fill:#D0457A}.mplot .mlab.k-g{fill:#2E7D4F}
.mplot .mp.k-r{fill:#C62F3B}.mplot .mpl.k-r{fill:#C62F3B}
.mvenn{max-width:430px}
.mvenn ellipse{fill:none;stroke:var(--accent);stroke-width:2}
.mvenn .vt{font:600 14px var(--f-body);fill:var(--ink)}
.mvenn .vs{font:12.5px var(--f-body);fill:var(--muted)}
.mvenn .vi{font:13.5px var(--f-mono);fill:var(--ink)}
.mvenn .va{stroke:var(--ink);stroke-width:1.3;fill:none}
.mvenn .vh{fill:var(--ink)}
.msig{display:inline-block;max-width:100%;overflow-x:auto;margin:6px 0 14px}
.msig table{border-collapse:collapse;font-size:14px;width:auto}
.msig td,.msig th{border:1px solid var(--line);padding:5px 8px;text-align:center;min-width:34px;white-space:nowrap}
.msig th{background:var(--paper);font-weight:600;text-transform:none;letter-spacing:0}
.msig td.l,.msig th.l{text-align:left;font-weight:600;background:var(--paper)}
.msig td.p{min-width:22px;padding:5px 2px;color:var(--ink);font-weight:600}
.msig td.dbl{background:repeating-linear-gradient(90deg,var(--ink) 0 1.5px,transparent 1.5px 4px,var(--ink) 4px 5.5px,transparent 5.5px);background-size:6px 100%;background-repeat:no-repeat;background-position:center}
.msig td.s-p{color:var(--ok);font-weight:700}.msig td.s-m{color:var(--bad);font-weight:700}
.msig tr.res td{border-top:2px solid var(--ink)}
.mvar{display:block;max-width:420px;width:100%;height:auto;margin:6px 0 14px}
.mvar text{font:14px var(--f-body);fill:var(--ink)}.mvar .vl{font-weight:600}
.mvar line.g{stroke:var(--line);stroke-width:1}.mvar line.ar{stroke:var(--ink);stroke-width:1.4}.mvar path.ah{fill:var(--ink)}
.mx-tools{display:flex;flex-wrap:wrap;gap:8px;align-items:center;justify-content:space-between;background:var(--surface);border:1px solid var(--line);border-radius:12px;padding:10px 14px;margin:0 0 20px;font-size:14px;color:var(--muted)}
.mx-tools .btn{font-size:13px}
.mx-part{font-size:21px;margin:26px 0 12px;padding-bottom:6px;border-bottom:2px solid var(--ink)}
.mx-part:first-of-type{margin-top:4px}
.mx-sub{font-size:16px;margin:14px 0 10px;color:var(--accent)}
.mev .xq .katex{font-size:1.04em}
.mev .xm-cover p{margin:0}
.mev-pt{color:var(--bad);font-weight:600;white-space:nowrap}
.eb .katex{font-size:1.02em}
.eb h3 .katex{text-transform:none}
.eb .msig table{font-size:12px}.eb .msig td,.eb .msig th{padding:4px 5px;min-width:22px}
table.ef td{font-family:var(--f-body)}
.eb .mfd{margin:2px 0 6px}
.eb svg{max-width:100%;height:auto}
.eb .mtwo{grid-template-columns:repeat(3,minmax(0,1fr));gap:4px}.eb .mfig{margin:2px 0}
table.ef td .katex{white-space:nowrap}
`;
  document.head.appendChild(css);

  /* ---------- KaTeX ---------- */
  const KX = (tex, disp) => {
    try { return window.katex ? katex.renderToString(tex, { throwOnError: false, displayMode: !!disp, strict: "ignore", output: "html" }) : '<code>' + tex + '</code>'; }
    catch (e) { return '<code>' + tex + '</code>'; }
  };
  const T = tex => KX(tex, false);
  const TD = tex => '<div class="mfd">' + KX(tex, true) + '</div>';
  const K = tex => '<mark class="k">' + KX(tex, false) + '</mark>';
  const KD = tex => '<div class="mfd"><mark class="k">' + KX(tex, true) + '</mark></div>';
  /* Remplace les balises de formules d'un texte (voir en-tête) */
  function fmt(s) {
    return String(s)
      .replace(/⟦⟦([\s\S]+?)⟧⟧/g, (m, t) => KD(t))
      .replace(/⟦([\s\S]+?)⟧/g, (m, t) => K(t))
      .replace(/¤¤([\s\S]+?)¤¤/g, (m, t) => TD(t))
      .replace(/¤([^¤]+?)¤/g, (m, t) => T(t));
  }
  /* Gabarit : H`…` = String.raw puis formules */
  const H = (strs, ...vals) => fmt(String.raw(strs, ...vals));

  /* ---------- Encadrés du cours (même mise en forme partout) ---------- */
  const BOX = { def: "Définition", thm: "Théorème", prop: "Proposition", ret: "À retenir", nb: "NB", rq: "Remarque", rap: "Rappel", met: "Méthode", not: "Notation" };
  const CLS = { def: "def", thm: "thm", prop: "thm", ret: "ret", nb: "nb", rq: "nb", rap: "rap", met: "met", not: "def" };
  /* Définitions, théorèmes, propositions et « À retenir » restent encadrés ; remarques, NB, rappels et
     méthodes sont du texte normal précédé d'une étiquette (moins d'encadrés, plus lisible). */
  const PLAIN = { rq: 1, nb: 1, rap: 1, met: 1 };
  const box = (k, html, title) => {
    const h = fmt(html), t = (title || BOX[k]);
    if (PLAIN[k]) {
      const inl = !/^\s*<(p|div|ul|ol|table|figure|svg)/i.test(h);
      return '<div class="mlb mlb-' + CLS[k] + '">' + (inl ? '<p><b class="t">' + t + " :</b> " + h + "</p>" : '<p class="mlb-h"><b class="t">' + t + " :</b></p>" + h) + "</div>";
    }
    return '<div class="mb mb-' + CLS[k] + '"><b class="t">' + t + "</b>" + h + "</div>";
  };

  /* ---------- Exemples et exercices ---------- */
  const CH_ = "<span class=\"mchev\" aria-hidden=\"true\">▶</span>";
  function exemple(html, title) {
    return '<details class="mx mx-eg" open><summary>' + CH_ + '<span class="mx-k">Exemple</span>' + (title ? "<span>" + fmt(title) + "</span>" : "") + '</summary><div class="mx-b">' + fmt(html) + "</div></details>";
  }
  function exoHTML(e) {
    return '<details class="mx mx-ex" open data-ex="' + e.id + '"><summary>' + CH_ + '<span class="mx-k">' + (e.kind || "Exercice") + "</span><span>" + fmt(e.t || "") + "</span></summary>" +
      '<div class="mx-b"><div class="mx-q">' + fmt(e.q) + "</div>" +
      '<details class="mx-sol"><summary>' + CH_ + "Correction</summary><div class=\"mcalc\">" + fmt(e.a) + "</div></details></div></details>";
  }

  /* ---------- Graphiques (SVG, classes .mplot du site) ---------- */
  const sub = t => String(t).replace(/_(\w+)/g, '<tspan baseline-shift="sub" font-size="75%">$1</tspan>');
  function plot(o) {
    const W = o.w || 420, Hh = o.h || 300, m = o.m || 30;
    const [x0, x1] = o.x, [y0, y1] = o.y;
    const X = x => m + (x - x0) / (x1 - x0) * (W - 2 * m), Y = y => Hh - m - (y - y0) / (y1 - y0) * (Hh - 2 * m);
    const r = v => Math.round(v * 10) / 10;
    let s = '<svg class="mplot" viewBox="0 0 ' + W + " " + Hh + '" role="img"' + (o.alt ? ' aria-label="' + o.alt + '"' : "") + ">";
    s += '<defs><marker id="mah' + (plot.n = (plot.n || 0) + 1) + '" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="mah" d="M0,0L10,5L0,10z"/></marker></defs>';
    const mk = "url(#mah" + plot.n + ")";
    const step = o.step || 1;
    if (o.grid) {
      for (let x = Math.ceil(x0 / step) * step; x <= x1 + 1e-9; x += step) s += '<line class="mg" x1="' + r(X(x)) + '" y1="' + r(Y(y0)) + '" x2="' + r(X(x)) + '" y2="' + r(Y(y1)) + '"/>';
      const sy = o.stepy || step;
      for (let y = Math.ceil(y0 / sy) * sy; y <= y1 + 1e-9; y += sy) s += '<line class="mg" x1="' + r(X(x0)) + '" y1="' + r(Y(y)) + '" x2="' + r(X(x1)) + '" y2="' + r(Y(y)) + '"/>';
    }
    const ax = (y0 <= 0 && y1 >= 0) ? 0 : y0, ay = (x0 <= 0 && x1 >= 0) ? 0 : x0;
    s += '<line class="ma" x1="' + r(X(x0)) + '" y1="' + r(Y(ax)) + '" x2="' + r(X(x1) + 8) + '" y2="' + r(Y(ax)) + '" marker-end="' + mk + '"/>';
    s += '<line class="ma" x1="' + r(X(ay)) + '" y1="' + r(Y(y0)) + '" x2="' + r(X(ay)) + '" y2="' + r(Y(y1) - 8) + '" marker-end="' + mk + '"/>';
    s += '<text class="ml" x="' + r(X(x1) + 4) + '" y="' + r(Y(ax) + 18) + '" text-anchor="end">' + (o.xl || "x") + "</text>";
    s += '<text class="ml" x="' + r(X(ay) + 8) + '" y="' + r(Y(y1) - 2) + '">' + (o.yl || "y") + "</text>";
    (o.tx || []).forEach(t => { const v = typeof t === "object" ? t.v : t, l = typeof t === "object" ? t.t : String(t).replace("-", "−"); s += '<line class="ma" x1="' + r(X(v)) + '" y1="' + r(Y(ax) - 3) + '" x2="' + r(X(v)) + '" y2="' + r(Y(ax) + 3) + '"/><text class="mt" x="' + r(X(v)) + '" y="' + r(Y(ax) + 15) + '" text-anchor="middle">' + sub(l) + "</text>"; });
    (o.ty || []).forEach(t => { const v = typeof t === "object" ? t.v : t, l = typeof t === "object" ? t.t : String(t).replace("-", "−"); s += '<line class="ma" x1="' + r(X(ay) - 3) + '" y1="' + r(Y(v)) + '" x2="' + r(X(ay) + 3) + '" y2="' + r(Y(v)) + '"/><text class="mt" x="' + r(X(ay) - 6) + '" y="' + r(Y(v) + 4) + '" text-anchor="end">' + sub(l) + "</text>"; });
    if (o.origin !== false && x0 <= 0 && y0 <= 0) s += '<text class="mt" x="' + r(X(0) - 6) + '" y="' + r(Y(0) + 15) + '" text-anchor="end">0</text>';
    s += '<clipPath id="mclip' + plot.n + '"><rect x="' + (m - 2) + '" y="' + (m - 6) + '" width="' + (W - 2 * m + 8) + '" height="' + (Hh - 2 * m + 8) + '"/></clipPath>';
    (o.c || []).forEach(c => {
      let pts = c.pts;
      if (!pts) {
        pts = []; const [a, b] = c.d || [x0, x1], N = c.n || 240;
        for (let i = 0; i <= N; i++) { const x = a + (b - a) * i / N, y = c.f(x); pts.push(isFinite(y) && y >= y0 - (y1 - y0) && y <= y1 + (y1 - y0) ? [x, y] : null); }
      }
      let d = "", pen = false;
      pts.forEach(p => { if (!p) { pen = false; return; } d += (pen ? "L" : "M") + r(X(p[0])) + "," + r(Y(Math.max(y0 - 2, Math.min(y1 + 2, p[1])))); pen = true; });
      s += '<path class="mc k-' + (c.k || "acc") + '" d="' + d + '" clip-path="url(#mclip' + plot.n + ')"' + (c.dash ? ' stroke-dasharray="6 5"' : "") + "/>";
      if (c.lab) s += '<text class="mlab k-' + (c.k || "acc") + '" x="' + r(X(c.at[0])) + '" y="' + r(Y(c.at[1])) + '" text-anchor="' + (c.an || "start") + '">' + c.lab + "</text>";
    });
    (o.g || []).forEach(p => { /* pointillés vers les axes */
      if (p.vx !== false) s += '<line class="ms" x1="' + r(X(p[0])) + '" y1="' + r(Y(p[1])) + '" x2="' + r(X(p[0])) + '" y2="' + r(Y(ax)) + '"/>';
      if (p.vy !== false) s += '<line class="ms" x1="' + r(X(p[0])) + '" y1="' + r(Y(p[1])) + '" x2="' + r(X(ay)) + '" y2="' + r(Y(p[1])) + '"/>';
    });
    (o.p || []).forEach(p => {
      s += '<circle class="mp' + (p.k ? " k-" + p.k : "") + '" cx="' + r(X(p.x)) + '" cy="' + r(Y(p.y)) + '" r="4"/>';
      if (p.l) s += '<text class="mpl' + (p.k ? " k-" + p.k : "") + '" x="' + r(X(p.x) + (p.dx == null ? 7 : p.dx)) + '" y="' + r(Y(p.y) + (p.dy == null ? -7 : p.dy)) + '" text-anchor="' + (p.an || "start") + '">' + p.l + "</text>";
    });
    (o.t || []).forEach(t => { s += '<text class="mlab' + (t.k ? " k-" + t.k : "") + '" x="' + r(X(t.x)) + '" y="' + r(Y(t.y)) + '" text-anchor="' + (t.an || "start") + '">' + t.s + "</text>"; });
    s += "</svg>";
    return '<figure class="mfig">' + s + (o.cap ? "<figcaption>" + fmt(o.cap) + "</figcaption>" : "") + "</figure>";
  }

  /* ---------- Diagramme « patates » (ensembles E → F) ---------- */
  function venn(o) {
    const L = o.L, R = o.R, n = Math.max(L.length, R.length), h = 60 + n * 34, W = 430;
    const ly = i => 52 + (h - 70) * (i + .5) / L.length, ry = i => 52 + (h - 70) * (i + .5) / R.length;
    let s = '<svg class="mvenn" viewBox="0 0 ' + W + " " + (h + (o.sub ? 26 : 6)) + '"><defs><marker id="mvh' + (venn.n = (venn.n || 0) + 1) + '" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path class="vh" d="M0,0L10,5L0,10z"/></marker></defs>';
    s += '<ellipse cx="110" cy="' + (h / 2 + 18) + '" rx="62" ry="' + (h / 2 - 16) + '"/><ellipse cx="320" cy="' + (h / 2 + 18) + '" rx="62" ry="' + (h / 2 - 16) + '"/>';
    s += '<text class="vt" x="110" y="22" text-anchor="middle">' + (o.lt || "E") + '</text><text class="vt" x="320" y="22" text-anchor="middle">' + (o.rt || "F") + "</text>";
    if (o.f) s += '<text class="vt" x="215" y="22" text-anchor="middle" font-style="italic">' + o.f + '</text><path class="va" d="M180,30 Q215,14 250,30" marker-end="url(#mvh' + venn.n + ')"/>';
    L.forEach((t, i) => { s += '<text class="vi" x="100" y="' + (ly(i) + 18 + 5) + '" text-anchor="end">' + t + '</text><text class="vi" x="112" y="' + (ly(i) + 18 + 5) + '" text-anchor="middle">×</text>'; });
    R.forEach((t, i) => { s += '<text class="vi" x="318" y="' + (ry(i) + 18 + 5) + '" text-anchor="middle">×</text><text class="vi" x="332" y="' + (ry(i) + 18 + 5) + '">' + t + "</text>"; });
    (o.a || []).forEach(([i, j]) => { s += '<line class="va" x1="120" y1="' + (ly(i) + 18) + '" x2="310" y2="' + (ry(j) + 18) + '" marker-end="url(#mvh' + venn.n + ')"/>'; });
    if (o.sub) s += '<text class="vs" x="110" y="' + (h + 22) + '" text-anchor="middle">' + o.sub[0] + '</text><text class="vs" x="320" y="' + (h + 22) + '" text-anchor="middle">' + o.sub[1] + "</text>";
    return '<figure class="mfig">' + s + "</svg></figure>";
  }

  /* ---------- Tableau de signes ----------
     head : valeurs de x (avec −∞ et +∞) ; rows : [libellé, cellules] où les cellules alternent
     intervalle, point, intervalle… (2n−3 cellules pour n valeurs). Point : "0", "||" ou "".
     Une ligne dont le libellé commence par "=" est la ligne résultat. */
  function signs(head, rows) {
    let s = '<div class="msig"><table><tr><th class="l">' + fmt("¤x¤") + "</th>";
    head.forEach((v, i) => { s += '<th class="p">' + fmt(v) + "</th>"; if (i < head.length - 1) s += "<th></th>"; });
    s += "</tr>";
    rows.forEach(([lab, cells]) => {
      const res = lab[0] === "=";
      s += "<tr" + (res ? ' class="res"' : "") + '><td class="l">' + fmt(res ? lab.slice(1) : lab) + '</td><td class="p"></td>';
      cells.forEach((c, k) => {
        if (k % 2 === 0) s += '<td class="' + (c === "+" ? "s-p" : c === "−" || c === "-" ? "s-m" : "") + '">' + (c === "-" ? "−" : fmt(c)) + "</td>";
        else s += '<td class="p' + (c === "||" ? " dbl" : "") + '">' + (c === "||" ? "" : fmt(c)) + "</td>";
      });
      s += '<td class="p"></td></tr>';
    });
    return s + "</table></div>";
  }

  /* ---------- Tableau de variations ----------
     head : valeurs de x ; vals : [{t, h:true|false}] (h = en haut) pour chaque valeur de x. */
  function vari(head, vals, lab) {
    const n = head.length, W = 80 + n * 90, cw = (W - 80) / n, cx = i => 80 + cw * (i + .5);
    let s = '<svg class="mvar" viewBox="0 0 ' + W + ' 130"><defs><marker id="mvr' + (vari.n = (vari.n || 0) + 1) + '" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="ah" d="M0,0L10,5L0,10z"/></marker></defs>';
    s += '<line class="g" x1="0" y1="34" x2="' + W + '" y2="34"/><line class="g" x1="70" y1="0" x2="70" y2="130"/>';
    s += '<text class="vl" x="12" y="23">x</text><text class="vl" x="8" y="86">' + (lab || "f(x)") + "</text>";
    head.forEach((v, i) => { s += '<text x="' + cx(i) + '" y="23" text-anchor="middle">' + v + "</text>"; });
    const yy = v => v.h ? 56 : 118;
    vals.forEach((v, i) => { if (v.t !== "") s += '<text x="' + cx(i) + '" y="' + yy(v) + '" text-anchor="middle">' + v.t + "</text>"; });
    for (let i = 0; i < n - 1; i++) {
      const a = vals[i], b = vals[i + 1];
      const ya = (a.h ? 60 : 104), yb = (b.h ? 50 : 104);
      s += '<line class="ar" x1="' + (cx(i) + 20) + '" y1="' + (a.h ? 62 : 106) + '" x2="' + (cx(i + 1) - 20) + '" y2="' + (b.h ? 50 : 106) + '" marker-end="url(#mvr' + vari.n + ')"/>';
    }
    return s + "</svg>";
  }

  /* ---------- Évaluations : sujet, zones d'écriture, correction masquée à droite ---------- */
  const zone = r => '<div class="exw" data-r0="' + r + '" style="aspect-ratio:1/' + r + ";--r:" + r + '"></div><div class="exw-grip" title="Tirer pour agrandir ou réduire la zone d’écriture"><span>Tirer pour agrandir</span></div>';
  function evalHTML(E) {
    let s = '<div class="xm mev" data-x="' + E.id + '"><div class="xm-bar"><p>' + fmt(E.intro) + '</p><button type="button" class="xm-tg" aria-pressed="false">Afficher la correction</button></div>';
    s += '<div class="xm-cover"><h3>' + E.title + '</h3><p class="c">' + E.sub + "</p>" + E.cover.map(c => "<div>" + fmt(c) + "</div>").join("") + "</div>";
    E.ex.forEach(x => {
      s += '<h3 class="xs">' + x.h + '</h3><p class="xpts">' + x.pts + "</p>" + (x.intro ? '<div class="xintro">' + fmt(x.intro) + "</div>" : "");
      x.items.forEach(it => {
        if (it.sub) { s += '<p class="xsub">' + fmt(it.sub) + "</p>"; return; }
        s += '<div class="xq"><div class="xl"><div class="xqq">' + fmt(it.q) + (it.pt ? ' <span class="mev-pt">(' + it.pt + ")</span>" : "") + "</div>" + zone(Math.round((it.z || .5) * 1.5 * 100) / 100) + "</div>" +
          '<div class="xc"><div class="xcb"><b class="t">Correction</b><div class="mcalc">' + fmt(it.c) + "</div></div></div></div>";
      });
    });
    s += '<button type="button" class="xm-tg xm-fab" aria-pressed="false">Correction</button></div>';
    return s;
  }
  function evalWire(p, E) {
    const root = p.querySelector(".xm"), btns = [...p.querySelectorAll(".xm-tg")];
    const set = on => {
      root.classList.toggle("cor", on);
      btns.forEach(b => { b.setAttribute("aria-pressed", on); b.textContent = b.classList.contains("xm-fab") ? (on ? "Masquer la correction" : "Correction") : (on ? "Masquer la correction" : "Afficher la correction"); });
      if (window.INK && INK.refresh) { INK.refresh(); setTimeout(INK.refresh, 60); }
    };
    btns.forEach(b => b.addEventListener("click", () => set(!root.classList.contains("cor"))));
    const KEY = "xm-zones-" + E.id; let sizes = {};
    try { sizes = JSON.parse(localStorage.getItem(KEY) || "{}") || {}; } catch (e) {}
    const zones = [...root.querySelectorAll(".exw")];
    const setR = (z, r) => { z.style.aspectRatio = "1/" + r; z.style.setProperty("--r", r); };
    zones.forEach((z, k) => { if (sizes[k]) setR(z, sizes[k]); });
    root.querySelectorAll(".exw-grip").forEach((gEl, k) => {
      const z = zones[k]; let d = null;
      gEl.addEventListener("pointerdown", e => { e.preventDefault(); e.stopPropagation(); gEl.setPointerCapture(e.pointerId); gEl.classList.add("drag"); const r = z.getBoundingClientRect(); d = { y: e.clientY, h: r.height, w: r.width }; });
      gEl.addEventListener("pointermove", e => { if (!d) return; const h = Math.max(d.w * .12, d.h + e.clientY - d.y), r = Math.round(h / d.w * 1000) / 1000; setR(z, r); sizes[k] = r; if (window.INK && INK.refresh) INK.refresh(); });
      const end = () => { if (!d) return; d = null; gEl.classList.remove("drag"); try { localStorage.setItem(KEY, JSON.stringify(sizes)); } catch (e) {} };
      gEl.addEventListener("pointerup", end); gEl.addEventListener("pointercancel", end);
      gEl.addEventListener("dblclick", () => { setR(z, +z.dataset.r0); delete sizes[k]; try { localStorage.setItem(KEY, JSON.stringify(sizes)); } catch (e) {} if (window.INK && INK.refresh) INK.refresh(); });
    });
    set(false);
  }

  /* ---------- Onglet Exercices : les exercices du cours, partie par partie ---------- */
  function exTab(p, C) {
    let s = '<div class="mx-tab"><div class="mx-tools"><span>Les exercices du cours, dans l’ordre du plan. Cherche d’abord, puis ouvre la correction.</span><span><button class="btn" type="button" data-all="close">Replier les corrections</button> <button class="btn" type="button" data-all="open">Tout afficher</button></span></div>';
    C.parts.forEach(pt => {
      const ex = pt.ex.filter(Boolean);
      if (!ex.length) return;
      s += '<h3 class="mx-part">' + fmt(pt.t) + "</h3>" + ex.map(e => exoHTML(e)).join("");
    });
    p.innerHTML = s + "</div>";
    p.querySelectorAll("[data-all]").forEach(b => b.onclick = () => p.querySelectorAll(".mx-sol").forEach(d => d.open = b.dataset.all === "open"));
  }

  /* ---------- Fiche complète d'un chapitre ---------- */
  function fiche(id) {
    const C = MATHS.ch[id]();
    const sections = C.sections.map(s => ({ id: s.id, title: fmt(s.title), html: s.html }));
    const ess = C.ess ? { idea: fmt(C.ess.idea), blocks: C.ess.blocks.map(b => Object.assign({}, b, { t: fmt(b.t), items: b.items && b.items.map(x => Array.isArray(x) ? x.map(fmt) : fmt(x)), rows: b.rows && b.rows.map(r => r.map(fmt)), head: b.head })) } : null;
    const tabs = [{ id: "exos", label: "Exercices", count: C.parts.reduce((n, p) => n + p.ex.filter(Boolean).length, 0), render(p) { exTab(p, C); } }];
    (C.quick ? [C.quick] : []).concat(C.evals || []).forEach((E, k) => { const n = C.quick ? k : k + 1; tabs.push({ id: "eval" + n, label: "Évaluation " + n, render(p) { p.innerHTML = evalHTML(E); evalWire(p, E); } }); });
    return {
      id: C.fid, sections, flashcards: C.flashcards.map(c => ({ tag: c.tag, q: fmt(c.q), a: fmt(c.a) })), qcm: [], qcmSeries: [],
      extraTabs: tabs, ess, essMeta: { course: "Méthodes quantitatives et mathématiques", label: C.label, title: C.title },
      only: ["fiche", "synthese", "exos", "flash", "eval0", "eval1", "eval2"], tabOrder: ["fiche", "synthese", "exos", "flash", "eval0", "eval1", "eval2"],
      hideLabel: "Masquer les formules", hideHelp: "Mode mémoire active : clique sur une formule floutée pour la révéler. Pour flouter d’autres passages, sélectionne-les puis « Masquer ».",
      dlNotes: "Télécharger le cours manuscrit (PDF)"
    };
  }

  window.MATHS = { ch: {}, fiche, H, fmt, T, TD, K, KD, box, exemple, exoHTML, plot, venn, signs, vari };
})();
