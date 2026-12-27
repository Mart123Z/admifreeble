/* Cartes mentales zoomables (#carte-<id du cours>).
   Moteur : ce fichier + carte.css. Contenu : cartes/<id>.js, un fichier par cours, chargé seulement à l'ouverture de sa carte.
   Ajouter une carte : créer cartes/<id>.js (voir « Écrire une carte » plus bas), puis ajouter sa ligne dans FILES. */
(function () {
  "use strict";
  /* id du cours : version du fichier (à augmenter à chaque modification du contenu) */
  const FILES = {
    projman: 1,
    quantfin: 1,
    algo: 1,
    compta: 1,
    efbii: 1,
    excelii: 1,
    fakestats: 1,
    respjur: 1,
    stats: 1,
    aptbii: 1,
    /* S1 */
    droit: 1,
    eco: 1,
    conso: 1,
    maths: 1,
    business: 1,
    excel: 1,
    global: 1,
    lv1: 1,
    efb: 1,
    scratch: 1,
    aptb: 1
  };
  const DATA = {};
  const has = id => id in FILES;

  /* ---------- Écrire une carte ----------
     CARTE.add('droit', F => ({ sub: 'phrase au centre', b: [
       { ch: 'droit-1', t: 'Titre de la branche', c: [ ['Titre', 'Texte court, **gras**, formule ¤x^2¤', F.flow(['a', 'b'])], … ] }, … ] }));
     Contenu du cours seulement : ni notation, ni pourcentages, ni calendrier (règle de Martin, 26 décembre 2026).
     Une branche par chapitre (ch = id du chapitre, pour le lien « Ouvrir la fiche »), 4 à 7 cartes par branche, dont au moins 2 schémas ou graphiques.
     Schémas disponibles : voir F ci-dessous. Les textes acceptent le HTML ; écrire &lt; pour « < ». */
  const tx = s => String(s === undefined || s === null ? "" : s)
    .replace(/¤([^¤]+)¤/g, (m, t) => window.katex ? katex.renderToString(t, { throwOnError: false, output: "html" }) : "<i>" + t + "</i>")
    .replace(/\*\*([^*]+)\*\*/g, "<b>$1</b>");
  const col = k => "var(--p" + ((k - 1) % 6 + 1) + ")";
  const svg = (w, h, inner, label) => '<svg class="cm-svg" viewBox="0 0 ' + w + " " + h + '" role="img" aria-label="' + (label || "Schéma") + '">' + inner + "</svg>";
  /* Texte SVG sur plusieurs lignes, centré */
  const lines = (s, n) => { const out = []; let l = ""; String(s).split(" ").forEach(w => { if (l && (l + " " + w).length > n) { out.push(l); l = w } else l = l ? l + " " + w : w }); if (l) out.push(l); return out };
  const label = (x, y, s, n, cls) => { const L = lines(s, n); return '<text x="' + x + '" text-anchor="middle" class="' + (cls || "") + '">' + L.map((t, i) => '<tspan x="' + x + '" y="' + (y + 4 + (i - (L.length - 1) / 2) * 13.5).toFixed(1) + '">' + t + "</tspan>").join("") + "</text>" };
  let uid = 0;

  const F = {
    raw: h => h,
    svg,
    /* enchaînement a → b → c */
    flow: a => '<div class="cm-flow">' + a.map((s, i) => (i ? '<i aria-hidden="true">→</i>' : "") + "<span>" + tx(s) + "</span>").join("") + "</div>",
    /* étapes numérotées, de haut en bas */
    steps: a => '<ol class="cm-steps">' + a.map(s => "<li>" + tx(s) + "</li>").join("") + "</ol>",
    /* liste */
    ul: a => "<ul>" + a.map(s => "<li>" + tx(s) + "</li>").join("") + "</ul>",
    /* arbre : racine, puis enfants 'nom' ou ['nom', 'détail'] */
    tree: (r, a) => '<div class="cm-tree"><b class="r">' + tx(r) + "</b><ul>" + a.map(k => Array.isArray(k) ? "<li><b>" + tx(k[0]) + "</b><small>" + tx(k[1]) + "</small></li>" : "<li><b>" + tx(k) + "</b></li>").join("") + "</ul></div>",
    /* tableau */
    tab: (h, r) => '<table class="cm-tab">' + (h ? "<thead><tr>" + h.map(c => "<th>" + tx(c) + "</th>").join("") + "</tr></thead>" : "") + "<tbody>" + r.map(l => "<tr>" + l.map((c, i) => (i || !h ? "<td>" : '<td class="k">') + tx(c) + "</td>").join("") + "</tr>").join("") + "</tbody></table>",
    /* deux colonnes opposées : ['Titre', [items]] */
    vs: (a, b) => '<div class="cm-vs">' + [a, b].map(x => "<div><b>" + tx(x[0]) + "</b>" + x[1].map(s => "<span>" + tx(s) + "</span>").join("") + "</div>").join("") + "</div>",
    /* frise : [date, texte] */
    time: a => '<ol class="cm-time">' + a.map(x => "<li><b>" + tx(x[0]) + "</b><span>" + tx(x[1]) + "</span></li>").join("") + "</ol>",
    /* barres horizontales : [libellé, valeur, texte affiché] */
    bar: (a, o) => { o = o || {}; const m = o.max || Math.max(...a.map(x => x[1])); return '<div class="cm-bar">' + a.map(x => "<span>" + tx(x[0]) + '</span><i><u style="width:' + (x[1] ? Math.max(1.5, x[1] / m * 100) : 0).toFixed(1) + '%"></u></i><b>' + (x[2] || x[1] + (o.u || "")) + "</b>").join("") + "</div>" },
    /* une barre découpée en parts : [libellé, %] */
    share: a => '<div class="cm-share"><div>' + a.map((x, i) => '<i style="flex:' + x[1] + ";background:" + col(i + 1) + '"></i>').join("") + "</div><ul>" + a.map((x, i) => '<li><i style="background:' + col(i + 1) + '"></i>' + tx(x[0]) + " <b>" + (x[2] || x[1] + " %") + "</b></li>").join("") + "</ul></div>",
    /* pyramide, du sommet à la base */
    pyr: a => { const W = 292, h = 38, n = a.length, half = i => 34 + (146 - 34) * i / n; return svg(W, n * h, a.map((s, i) => '<path class="f' + (i % 2) + '" d="M' + (146 - (i ? half(i) : 22)) + " " + (i * h + 1) + "H" + (146 + (i ? half(i) : 22)) + "L" + (146 + half(i + 1)) + " " + ((i + 1) * h - 1) + "H" + (146 - half(i + 1)) + 'Z"/>' + label(146, i * h + h / 2, s, 40, "cm-on")).join(""), "Pyramide : " + a.join(", ")) },
    /* cycle : étapes sur un cercle */
    cyc: (a, mid) => { const n = a.length, R = 74, cx = 146, cy = 106, id = "cma" + ++uid, P = i => { const t = -Math.PI / 2 + i * 2 * Math.PI / n; return [cx + R * 1.28 * Math.cos(t), cy + R * Math.sin(t)] };
      let s = '<defs><marker id="' + id + '" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L8 4L0 8z" class="cm-ah"/></marker></defs>';
      for (let i = 0; i < n; i++) { const t0 = -Math.PI / 2 + (i + .3) * 2 * Math.PI / n, t1 = -Math.PI / 2 + (i + .7) * 2 * Math.PI / n, q = t => (cx + R * 1.28 * Math.cos(t)).toFixed(1) + " " + (cy + R * Math.sin(t)).toFixed(1); s += '<path class="cm-ln" d="M' + q(t0) + "A" + R * 1.28 + " " + R + " 0 0 1 " + q(t1) + '" marker-end="url(#' + id + ')"/>' }
      a.forEach((x, i) => { const p = P(i), L = lines(x, 14), w = Math.max(...L.map(l => l.length)) * 6.4 + 14, h = L.length * 13.5 + 9; s += '<rect class="cm-bx" x="' + (p[0] - w / 2).toFixed(1) + '" y="' + (p[1] - h / 2).toFixed(1) + '" width="' + w.toFixed(1) + '" height="' + h + '" rx="7"/>' + label(p[0], p[1], x, 14) });
      if (mid) s += label(cx, cy, mid, 13, "cm-b");
      return svg(292, 212, s, "Cycle : " + a.join(", ")) },
    /* deux ensembles et leur intersection */
    venn: (a, b, m) => svg(292, 150, '<circle class="cm-ve" cx="104" cy="82" r="64"/><circle class="cm-ve v2" cx="188" cy="82" r="64"/>' + label(72, 84, a[1], 11) + label(220, 84, b[1], 11) + label(146, 84, m, 8, "cm-b") + label(80, 9, a[0], 26, "cm-b") + label(214, 9, b[0], 26, "cm-b"), a[0] + " et " + b[0]),
    /* matrice 2 × 2 : axes x et y [bas, haut], cases [haut-gauche, haut-droite, bas-gauche, bas-droite] */
    q4: (x, y, c) => '<div class="cm-q4"><em class="y">' + tx(y[0]) + "</em><div>" + c.map(s => "<span>" + tx(s) + "</span>").join("") + '</div><em class="x">' + tx(x[0]) + "</em></div>",
    /* formules : ¤tex¤ ou texte */
    fx: (...a) => '<div class="cm-fx">' + a.map(s => "<div>" + tx(s) + "</div>").join("") + "</div>",
    code: s => '<pre class="cm-code">' + s.replace(/&/g, "&amp;").replace(/</g, "&lt;") + "</pre>",
    /* feuille Excel : lignes de cellules ; hl = ['B2', …] cellules en valeur */
    xl: (r, hl) => { hl = hl || []; const n = Math.max(...r.map(l => l.length)); return '<table class="cm-xl"><tr><th></th>' + Array.from({ length: n }, (_, i) => "<th>" + String.fromCharCode(65 + i) + "</th>").join("") + "</tr>" + r.map((l, j) => "<tr><th>" + (j + 1) + "</th>" + Array.from({ length: n }, (_, i) => '<td class="' + (hl.includes(String.fromCharCode(65 + i) + (j + 1)) ? "h" : "") + (typeof l[i] === "number" ? " n" : "") + '">' + (l[i] === undefined ? "" : l[i]) + "</td>").join("") + "</tr>").join("") + "</table>" },
    /* blocs Scratch : [catégorie, texte, niveau] ; ( ) = valeur */
    blk: a => '<div class="cm-blk">' + a.map(b => '<span class="' + b[0] + '" style="margin-left:' + (b[2] || 0) * 16 + 'px">' + b[1].replace(/\(([^)]*)\)/g, "<i>$1</i>") + "</span>").join("") + "</div>",
    /* dialogue : [qui, réplique] */
    say: a => '<div class="cm-say">' + a.map((x, i) => '<p class="s' + (i % 2) + '"><small>' + tx(x[0]) + "</small>" + tx(x[1]) + "</p>").join("") + "</div>",
    /* réseau de tâches : n = {A:[x,y,'texte'],…} (x 0–100, y 0–100), e = ['AB', 'AC*'] (* = chemin critique) */
    net: (n, e, h) => { h = h || 150; const id = "cma" + ++uid, X = v => 24 + v * 2.44, Y = v => 22 + v * (h - 44) / 100;
      let s = '<defs><marker id="' + id + '" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" markerUnits="userSpaceOnUse" orient="auto"><path d="M0 0L8 4L0 8z" class="cm-ah"/></marker></defs>';
      e.forEach(k => { const c = k.endsWith("*"), a = n[k[0]], b = n[k[1]], x1 = X(a[0]), y1 = Y(a[1]), x2 = X(b[0]), y2 = Y(b[1]), d = Math.hypot(x2 - x1, y2 - y1), r = 20; s += '<path class="cm-ln' + (c ? " cr" : "") + '" d="M' + (x1 + (x2 - x1) * r / d).toFixed(1) + " " + (y1 + (y2 - y1) * r / d).toFixed(1) + "L" + (x2 - (x2 - x1) * r / d).toFixed(1) + " " + (y2 - (y2 - y1) * r / d).toFixed(1) + '" marker-end="url(#' + id + ')"/>' });
      Object.keys(n).forEach(k => { const a = n[k]; s += '<circle class="cm-bx" cx="' + X(a[0]) + '" cy="' + Y(a[1]) + '" r="19"/>' + label(X(a[0]), Y(a[1]), a[2] || k, 4) });
      return svg(292, h, s, "Réseau") },
    /* graphique : { xl, yl, x:[min,max], y:[min,max], c:[{f, d:[a,b], l:'nom', at:x du nom, dy, k:couleur, dash}], p:[[x, y, 'nom', projeté?, dx, dy]], area:[{f, g, d:[a,b], k}], tx:[[v,'…']], ty, ar:[[x1,y1,x2,y2]], lb:[[x, y, 'texte seul']] } */
    plot: o => { const W = 292, H = o.h || 186, L = 30, R = 12, T = 16, B = 26, x = o.x || [0, 10], y = o.y || [0, 10], X = v => L + (v - x[0]) / (x[1] - x[0]) * (W - L - R), Y = v => H - B - (v - y[0]) / (y[1] - y[0]) * (H - T - B), id = "cma" + ++uid, y0 = Math.max(y[0], Math.min(0, y[1])), x0 = Math.max(x[0], Math.min(0, x[1])), n1 = v => v.toFixed(1);
      let s = '<defs><marker id="' + id + '" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" markerUnits="userSpaceOnUse" orient="auto"><path d="M0 0L8 4L0 8z" class="cm-ah"/></marker><clipPath id="' + id + 'c"><rect x="' + L + '" y="' + (T - 6) + '" width="' + (W - L - R) + '" height="' + (H - T - B + 7) + '"/></clipPath></defs>';
      const pts = (f, d) => { const a = [], N = 60; for (let i = 0; i <= N; i++) { const v = d[0] + (d[1] - d[0]) * i / N, w = f(v); if (isFinite(w)) a.push(n1(X(v)) + " " + n1(Y(Math.max(y[0] - 50, Math.min(y[1] + 50, w))))) } return a };
      (o.area || []).forEach(a => { const g = a.g || (() => y0); s += '<path class="cm-ar" clip-path="url(#' + id + 'c)" style="fill:' + col(a.k || 1) + '" d="M' + pts(a.f, a.d).concat(pts(g, a.d).reverse()).join("L") + 'Z"/>' });
      s += '<path class="cm-ax" d="M' + L + " " + n1(Y(y0)) + "H" + (W - 4) + '" marker-end="url(#' + id + ')"/><path class="cm-ax" d="M' + n1(X(x0)) + " " + (H - B) + 'V6" marker-end="url(#' + id + ')"/>';
      (o.c || []).forEach((c, i) => { const d = c.d || x, k = c.k || i + 1; s += '<path class="cm-cv" clip-path="url(#' + id + 'c)" style="stroke:' + col(k) + (c.dash ? ";stroke-dasharray:5 4" : "") + '" d="M' + (c.pts ? c.pts.map(p => n1(X(p[0])) + " " + n1(Y(p[1]))) : pts(c.f, d)).join("L") + '"/>' });
      (o.p || []).forEach(p => { if (p[3]) s += '<path class="cm-gd" d="M' + n1(X(p[0])) + " " + n1(Y(y0)) + "V" + n1(Y(p[1])) + "H" + n1(X(x0)) + '"/>'; s += '<circle class="cm-pt" cx="' + n1(X(p[0])) + '" cy="' + n1(Y(p[1])) + '" r="4.5"/>'; if (p[2]) s += '<text x="' + n1(X(p[0]) + (p[4] === undefined ? 8 : p[4])) + '" y="' + n1(Y(p[1]) + (p[5] === undefined ? -7 : p[5])) + '" class="cm-b">' + p[2] + "</text>" });
      (o.lb || []).forEach(t => { s += '<text class="cm-b" text-anchor="middle" x="' + n1(X(t[0])) + '" y="' + n1(Y(t[1])) + '">' + t[2] + "</text>" });
      (o.ar || []).forEach(a => { s += '<path class="cm-ln" d="M' + n1(X(a[0])) + " " + n1(Y(a[1])) + "L" + n1(X(a[2])) + " " + n1(Y(a[3])) + '" marker-end="url(#' + id + ')"/>' });
      (o.c || []).forEach(c => { if (!c.l) return; const v = c.at === undefined ? (c.d || x)[1] : c.at, w = c.ly === undefined ? (c.f ? c.f(v) : c.pts[c.pts.length - 1][1]) : c.ly, px = X(v); s += '<text class="cm-lb" text-anchor="' + (px > W - 60 ? "end" : "start") + '" x="' + n1(px > W - 60 ? Math.min(px, W - 4) : px + 4) + '" y="' + n1(Math.max(12, Y(w) + (c.dy === undefined ? -5 : c.dy))) + '">' + c.l + "</text>" });
      (o.tx || []).forEach(t => { s += '<text text-anchor="middle" x="' + n1(X(t[0])) + '" y="' + n1(Y(y0) + 14) + '">' + t[1] + "</text>" });
      (o.ty || []).forEach(t => { s += '<text text-anchor="end" x="' + n1(X(x0) - 5) + '" y="' + n1(Y(t[0]) + 4) + '">' + t[1] + "</text>" });
      s += '<text class="cm-mu" text-anchor="end" x="' + (W - 4) + '" y="' + (H - 2) + '">' + (o.xl || "") + '</text><text class="cm-mu" x="' + n1(X(x0) + 8) + '" y="11">' + (o.yl || "") + "</text>";
      return svg(W, H, s, o.alt || "Graphique") + (o.note ? '<p class="cm-note">' + tx(o.note) + "</p>" : "") },
    /* colonnes verticales : [libellé, valeur, texte] */
    cols: (a, o) => { o = o || {}; const W = 292, H = o.h || 160, m = o.max || Math.max(...a.map(x => x[1])), w = (W - 8) / a.length, bw = o.tight ? w - 2 : Math.min(34, w * .64); return svg(W, H, a.map((x, i) => { const h = Math.max(1, x[1] / m * (H - 44)), cx = 4 + w * (i + .5), r = Math.min(4, h); return '<path style="fill:' + col(x[3] || 1) + '" d="M' + (cx - bw / 2).toFixed(1) + " " + (H - 24) + "v" + (-(h - r)).toFixed(1) + "q0 " + -r + " " + r + " " + -r + "h" + (bw - 2 * r).toFixed(1) + "q" + r + " 0 " + r + " " + r + "v" + (h - r).toFixed(1) + 'z"/><text text-anchor="middle" x="' + cx + '" y="' + (H - 9) + '">' + x[0] + '</text><text class="cm-b" text-anchor="middle" x="' + cx + '" y="' + (H - 28 - h).toFixed(1) + '">' + (x[2] === undefined ? x[1] : x[2]) + "</text>" }).join("") + '<path class="cm-ax" d="M4 ' + (H - 24) + "H" + (W - 4) + '"/>', o.alt || "Graphique en colonnes") + (o.note ? '<p class="cm-note">' + tx(o.note) + "</p>" : "") }
  };

  /* ---------- Chargement ---------- */
  const wait = {};
  function load(id) {
    if (DATA[id]) return Promise.resolve(DATA[id]);
    return wait[id] || (wait[id] = new Promise((ok, ko) => {
      const s = document.createElement("script"); s.src = "cartes/" + id + ".js?v=" + FILES[id.replace(/-en$/, "")];
      s.onload = () => DATA[id] ? ok(DATA[id]) : ko(new Error("contenu absent"));
      s.onerror = () => { delete wait[id]; s.remove(); ko(new Error("fichier non chargé")) };
      document.head.appendChild(s);
    }));
  }

  /* Interface de la page ; en anglais pour Advanced Excel quand la case « English » est cochée (cartes/excelii-en.js) */
  const enMap = id => id === "excelii" && !!window.XLE && XLE.want();
  const UI = {
    fr: { map: "Carte mentale", home: "Accueil", go: "Aller à une branche", keys: ". Flèches pour se déplacer, plus et moins pour zoomer, 0 pour tout voir.", wait: "Chargement de la carte…", ko: "La carte n’a pas pu se charger", retry: "Réessayer", open: "Ouvrir la fiche →", out: "Dézoomer", in: "Zoomer", fit: "Tout voir", full: "Plein écran", small: "Réduire",
      touch: "Écarte deux doigts pour zoomer, glisse pour te déplacer.", mouse: "Molette ou pavé tactile pour zoomer, glisser pour se déplacer, clic sur une branche pour l’ouvrir.", sep: " : ", pc: " %" },
    en: { map: "Mind map", home: "Home", go: "Go to a branch", keys: ". Arrow keys to move, plus and minus to zoom, 0 to see everything.", wait: "Loading the map…", ko: "The map could not be loaded", retry: "Try again", open: "Open the sheet →", out: "Zoom out", in: "Zoom in", fit: "See all", full: "Full screen", small: "Exit full screen",
      touch: "Pinch to zoom, drag to move.", mouse: "Scroll or use the trackpad to zoom, drag to move, click a branch to open it.", sep: ": ", pc: "%" }
  };

  /* ---------- Liens vers la carte ---------- */
  const ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="3"/><circle cx="4.5" cy="5.5" r="2"/><circle cx="19.5" cy="5.5" r="2"/><circle cx="4.5" cy="18.5" r="2"/><circle cx="19.5" cy="18.5" r="2"/><path d="M9.8 10L6 6.9M14.2 10L18 6.9M9.8 14L6 17.1M14.2 14L18 17.1"/></svg>';
  const btn = c => has(c.id) ? '<a class="cm-link" href="#carte-' + c.id + '">' + ICON + UI[enMap(c.id) && /^#excelii-/.test(location.hash) ? "en" : "fr"].map + "</a>" : "";
  const sideLi = (c, cur) => has(c.id) ? '<li class="cm-side"><a href="#carte-' + c.id + '"' + (cur === "carte-" + c.id ? ' aria-current="page"' : "") + '><span class="n">' + ICON + "</span><span>Carte mentale</span></a></li>" : "";
  const opt = (c, cur) => has(c.id) ? '<option value="carte-' + c.id + '"' + (cur === "carte-" + c.id ? " selected" : "") + ">Carte mentale</option>" : "";

  /* ---------- Page ---------- */
  let off = null; /* retire les écouteurs de la carte précédente */
  function page(id) {
    const c = M.courses.find(x => x.id === id);
    if (!c || !has(id)) return home();
    if (off) off();
    CUR = null;
    const en = enMap(id), T = en ? UI.en : UI.fr;
    if ((c.sem || 1) !== SEM) { SEM = c.sem || 1; S.set("hub-sem", SEM) }
    document.documentElement.dataset.course = c.accent;
    document.title = T.map + " · " + c.short + " · Admifreeble";
    main.innerHTML = '<div class="cm-page"><div class="crumbs"><a href="#accueil">' + T.home + "</a><span>›</span><span>" + esc(c.name) + "</span><span>›</span><span>" + T.map + "</span>" + (id === "excelii" && window.XLE ? XLE.btn() : "") + "</div>" +
      '<div class="cm-head"><h1>' + T.map + '</h1><nav class="cm-chips" aria-label="' + T.go + '"></nav></div>' +
      '<div class="cm-stage" tabindex="0" role="region" aria-label="' + T.map + T.sep + esc(c.name) + T.keys + '"><p class="cm-wait">' + T.wait + '</p></div></div>';
    buildSide("carte-" + id); window.scrollTo(0, 0);
    const stage = main.querySelector(".cm-stage");
    Promise.all([load(en ? id + "-en" : id), document.fonts && document.fonts.ready]).then(r => { if (stage.isConnected) mount(stage, main.querySelector(".cm-chips"), c, r[0], T) })
      .catch(e => { if (stage.isConnected) { stage.innerHTML = '<p class="cm-wait">' + T.ko + " (" + esc(e.message) + '). <button type="button" class="btn">' + T.retry + '</button></p>'; stage.querySelector("button").onclick = () => page(id) } });
  }

  const CW = 324, GX = 34, GY = 22, PAD = 30, GUT = 26;
  function mount(stage, chips, c, D, T) {
    const own = new Map(M.courses.flatMap(k => k.chapters.map(h => [h.id, h])));
    stage.innerHTML = '<div class="cm-world"><svg class="cm-links" aria-hidden="true"></svg><div class="cm-core"><b>' + esc(c.name) + "</b><span>" + tx(D.sub || "") + "</span></div>" +
      D.b.map((b, i) => { const h = own.get(b.ch); return '<section class="cm-br" data-i="' + i + '" style="--bc:' + col(i + 1) + '"><header class="cm-hd"><h2>' + (b.n || h ? "<small>" + esc(b.n || h.label) + "</small>" : "") + tx(b.t) + "</h2>" + (h ? '<a href="#' + b.ch + '">' + T.open + "</a>" : "") + "</header>" +
        b.c.map(k => '<article class="cm-card"><h3>' + tx(k[0]) + "</h3>" + (k[1] ? "<p>" + tx(k[1]) + "</p>" : "") + (k[2] || "") + "</article>").join("") + '<div class="cm-big" aria-hidden="true"><span>' + (b.n || h ? "<small>" + esc(b.n || h.label) + "</small>" : "") + tx(b.t) + "</span></div></section>" }).join("") + "</div>" +
      '<div class="cm-ctl" role="group" aria-label="Zoom"><button type="button" data-z="out" aria-label="' + T.out + '">−</button><output></output><button type="button" data-z="in" aria-label="' + T.in + '">+</button><button type="button" data-z="fit" class="w">' + T.fit + '</button><button type="button" data-z="full" class="w cm-full">' + T.full + '</button></div>' +
      '<p class="cm-hint">' + (matchMedia("(pointer:coarse)").matches ? T.touch : T.mouse) + "</p>";
    const world = stage.querySelector(".cm-world"), core = stage.querySelector(".cm-core"), links = stage.querySelector(".cm-links"), out = stage.querySelector("output");
    const BR = [...stage.querySelectorAll(".cm-br")].map(el => ({ el, hd: el.querySelector(".cm-hd"), cards: [...el.querySelectorAll(".cm-card")], big: el.querySelector(".cm-big") }));
    chips.innerHTML = D.b.map((b, i) => '<button type="button" data-i="' + i + '" style="--bc:' + col(i + 1) + '"><i></i>' + tx(b.s || b.t) + "</button>").join("");

    /* --- Mise en page : une moitié des branches au-dessus du centre, l'autre en dessous --- */
    let W = 0, H = 0;
    BR.forEach(b => { b.h = b.cards.map(k => k.offsetHeight) });
    const pack = (b, n) => { const y = Array(n).fill(0), pos = b.h.map(h => { const j = y.indexOf(Math.min(...y)), p = [j, y[j]]; y[j] += h + GY; return p }); return { n, pos, h: Math.max(...y) - GY } };
    /* écran étroit : le centre en haut, un tronc vertical et les branches de chaque côté */
    const tall = stage.clientWidth < 640, nTop = tall ? 0 : Math.floor(BR.length / 2);
    let best = null;
    if (tall) best = { P: BR.map(b => pack(b, 2)) };
    else for (let t = 500; t <= 3200; t += 90) {
      const P = BR.map(b => { let n = b.h.length > 3 ? 2 : 1, p = pack(b, n); while (p.h > t && n < b.h.length) p = pack(b, ++n); return p });
      const row = (a, z) => P.slice(a, z).reduce((s, p) => s + p.n * (CW + GUT + GX) - GX + PAD * 2 + 60, 0);
      const w = Math.max(row(0, nTop), row(nTop)), h = 2 * 900 + Math.max(...P.map(p => p.h)) * 2 - 1000, d = Math.abs(Math.log(w / h / 1.55));
      if (!best || d < best.d) best = { d, P };
    }
    const LK = [], band = 170;
    BR.forEach((b, i) => { b.p = best.P[i]; b.w = b.p.n * (CW + GUT + GX) - GX + PAD * 2; b.hd.style.width = Math.min(b.w - PAD * 2, 620) + "px"; b.hh = b.hd.offsetHeight; b.H = b.p.h + b.hh + 46 + PAD * 2 });
    const hTop = Math.max(...BR.slice(0, nTop).map(b => b.H)), rowW = L => L.reduce((s, b) => s + b.w + 60, -60);
    core.style.width = "640px"; const ch = core.offsetHeight;
    const bw = Math.max(...BR.map(b => b.w)), half = Math.ceil(BR.length / 2);
    W = tall ? 2 * bw + 130 : Math.max(rowW(BR.slice(0, nTop)), rowW(BR.slice(nTop))); const cy = tall ? ch / 2 : hTop + band + ch / 2, yb = cy + ch / 2 + (tall ? 170 : band); stage.classList.toggle("tall", tall);
    const colH = L => L.reduce((s, b) => s + b.H + 60, -60);
    H = tall ? yb + Math.max(colH(BR.slice(0, half)), colH(BR.slice(half))) : yb + Math.max(...BR.slice(nTop).map(b => b.H));
    const colY = [yb, yb]; let spine = 0;
    (tall ? BR.map(b => [b]) : [BR.slice(0, nTop), BR.slice(nTop)]).forEach((L, r) => {
      if (!L.length) return; const side = r < half ? 0 : 1; if (tall) r = 1;
      const gap = L.length > 1 ? Math.min(220, 60 + (W - rowW(L)) / L.length) : 0; let x = (W - (L.reduce((s, b) => s + b.w, 0) + gap * (L.length - 1))) / 2;
      if (tall) x = side ? W - L[0].w : 0;
      L.forEach(b => {
        const top = tall ? colY[side] : r ? yb : hTop - b.H, hdY = r ? PAD : b.H - PAD - b.hh, y0 = r ? PAD + b.hh + 46 : PAD, hx = b.w / 2;
        Object.assign(b, { x, y: top });
        b.el.style.cssText += ";left:" + x + "px;top:" + top + "px;width:" + b.w + "px;height:" + b.H + "px;--m:" + Math.round(Math.min(b.w * (tall ? .115 : .085), 90)) + "px";
        b.hd.style.left = (b.w - b.hd.offsetWidth) / 2 + "px"; b.hd.style.top = hdY + "px";
        const ends = [];
        b.cards.forEach((k, j) => { const p = b.p.pos[j], kx = PAD + p[0] * (CW + GUT + GX) + GUT, ky = y0 + p[1]; k.style.left = kx + "px"; k.style.top = ky + "px"; (ends[p[0]] = ends[p[0]] || []).push(ky + 24) });
        const y1 = r ? hdY + b.hh : hdY, ym = r ? y1 + 23 : y1 - 23;
        let d = "";
        ends.forEach((E, j) => { const gx = PAD + j * (CW + GUT + GX) + 8, far = r ? Math.max(...E) : Math.min(...E); d += "M" + (x + hx) + " " + (top + y1) + "V" + (top + ym) + "H" + (x + gx) + "V" + (top + far); E.forEach(e => { d += "M" + (x + gx) + " " + (top + e) + "H" + (x + gx + GUT - 8) }) });
        LK.push('<path style="stroke:' + b.el.style.getPropertyValue("--bc") + '" d="' + d + '"/>');
        const ex = x + hx, ey = top + (r ? hdY : hdY + b.hh), cxs = W / 2 + Math.max(-280, Math.min(280, (ex - W / 2) * .3)), cys = r ? cy + ch / 2 - 4 : cy - ch / 2 + 4, my = (cys + ey) / 2;
        if (tall) { const hy = top + hdY + b.hh / 2, hl = side ? x + hx - b.hd.offsetWidth / 2 : x + hx + b.hd.offsetWidth / 2; LK.push('<path class="t" style="stroke:' + b.el.style.getPropertyValue("--bc") + '" d="M' + W / 2 + " " + hy + "H" + hl + '"/>'); colY[side] += b.H + 60; spine = Math.max(spine, hy) }
        else LK.push('<path class="t" style="stroke:' + b.el.style.getPropertyValue("--bc") + '" d="M' + cxs + " " + cys + "C" + cxs + " " + my + " " + ex + " " + my + " " + ex + " " + ey + '"/>');
        x += b.w + gap;
      });
    });
    if (tall) LK.unshift('<path class="t" style="stroke:var(--ink)" d="M' + W / 2 + " " + (cy + ch / 2 - 4) + "V" + spine + '"/>');
    core.style.left = W / 2 - 320 + "px"; core.style.top = cy - ch / 2 + "px";
    world.style.width = W + "px"; world.style.height = H + "px";
    links.setAttribute("viewBox", "0 0 " + W + " " + H); links.setAttribute("width", W); links.setAttribute("height", H); links.innerHTML = LK.join("");

    /* --- Zoom et déplacement --- */
    let s = 1, tx0 = 0, ty0 = 0, raf = 0, soft = 0, home0 = true;
    const FAR = .42, MAX = 3, size = () => [stage.clientWidth, stage.clientHeight], fitS = () => { const [w, h] = size(); return Math.min((w - 24) / W, (h - (tall ? 84 : 24)) / H) }, minS = () => Math.min(fitS() * .7, FAR);
    function paint() {
      const [w, h] = size(), m = Math.min(w, h) * .3;
      tx0 = Math.max(m - W * s, Math.min(w - m, tx0)); ty0 = Math.max(m - H * s, Math.min(h - m, ty0));
      world.style.transform = "translate(" + tx0 + "px," + ty0 + "px) scale(" + s + ")";
      const far = s < FAR; stage.classList.toggle("far", far); stage.style.setProperty("--k", 1 / s);
      out.textContent = Math.round(s * 100) + T.pc;
      stage.querySelector('[data-z="in"]').disabled = s >= MAX * .999; stage.querySelector('[data-z="out"]').disabled = s <= minS() * 1.001;
      let at = -1; if (!far) BR.forEach((b, i) => { const X = (w / 2 - tx0) / s, Y = (h / 2 - ty0) / s; if (X >= b.x && X <= b.x + b.w && Y >= b.y && Y <= b.y + b.H) at = i });
      chips.querySelectorAll("button").forEach((b, i) => b.setAttribute("aria-pressed", i === at));
    }
    /* pendant un geste, la carte est une image (fluide) ; elle redevient nette juste après */
    function live() { world.style.willChange = "transform"; clearTimeout(soft); soft = setTimeout(() => { world.style.willChange = "auto" }, 180) }
    function zoomAt(f, px, py) { cancelAnimationFrame(raf); home0 = false; const n = Math.max(minS(), Math.min(MAX, s * f)); tx0 = px - (px - tx0) * n / s; ty0 = py - (py - ty0) * n / s; s = n; live(); paint() }
    function go(n, X, Y, quick) {
      cancelAnimationFrame(raf); n = Math.max(minS(), Math.min(MAX, n));
      const [w, h] = size(), s0 = s, X0 = (w / 2 - tx0) / s, Y0 = (h / 2 - ty0) / s, t0 = performance.now(), T = quick || matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 480;
      const step = now => { const k = T ? Math.min(1, (now - t0) / T) : 1, e = 1 - Math.pow(1 - k, 3), z = s0 * Math.pow(n / s0, e), u = Math.abs(n - s0) < 1e-6 ? e : (1 / s0 - 1 / z) / (1 / s0 - 1 / n), cx = X0 + (X - X0) * u, cyy = Y0 + (Y - Y0) * u; s = z; tx0 = w / 2 - cx * z; ty0 = h / 2 - cyy * z; if (k < 1) live(); paint(); if (k < 1) raf = requestAnimationFrame(step) };
      T ? raf = requestAnimationFrame(step) : step(t0);
    }
    const fit = q => { go(fitS(), W / 2, H / 2 + (tall ? 30 / fitS() : 0), q); home0 = true };
    /* téléphone : on ouvre sur toute la largeur, en haut de la carte */
    const start = () => { if (!tall) return fit(true); const [w, h] = size(), z = (w - 16) / W; go(z, W / 2, (h / 2 - 58) / z, true); home0 = false };
    function openBr(i) { const b = BR[i], [w, h] = size(); home0 = false; const full = Math.min((w - 30) / b.w, (h - 30) / b.H);
      if (full >= .62) return go(Math.min(full, 1.1), b.x + b.w / 2, b.y + b.H / 2);
      /* branche trop grande pour l'écran : on cadre son titre et ses premières cartes, à une taille lisible */
      const z = Math.max(FAR + .02, Math.min(.85, Math.max(full, (w - 24) / Math.min(b.w, 2 * (CW + GUT + GX) + PAD * 2)))), up = i < nTop; go(z, b.x + b.w / 2, up ? b.y + b.H - h / z / 2 + 10 : b.y + h / z / 2 - 10) }
    chips.onclick = e => { const b = e.target.closest("button"); if (b) openBr(+b.dataset.i) };
    const mid = () => { const [w, h] = size(); return [w / 2, h / 2] };
    const step = f => { const [w, h] = size(); home0 = false; go(s * f, (w / 2 - tx0) / s, (h / 2 - ty0) / s) };
    stage.querySelector(".cm-ctl").onclick = e => { const b = e.target.closest("button"); if (!b) return; const z = b.dataset.z; if (z === "in") step(1.45); else if (z === "out") step(1 / 1.45); else if (z === "fit") fit(); else full() };
    const pg = stage.closest(".cm-page"), fb = stage.querySelector(".cm-full");
    function full(force) { const on = force === undefined ? !pg.classList.contains("cm-max") : force; pg.classList.toggle("cm-max", on); document.documentElement.classList.toggle("cm-lock", on); fb.textContent = on ? T.small : T.full; fb.setAttribute("aria-pressed", on) }

    const at = e => { const r = stage.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top] };
    stage.addEventListener("wheel", e => { e.preventDefault(); const u = e.deltaMode === 1 ? 18 : e.deltaMode === 2 ? 300 : 1, d = Math.max(-140, Math.min(140, e.deltaY * u)), p = at(e); if (d) zoomAt(Math.exp(-d * (e.ctrlKey ? .012 : .0022)), p[0], p[1]) }, { passive: false });
    /* Safari sur Mac : pincement du pavé tactile */
    let gs = 1; const touch = matchMedia("(pointer:coarse)").matches;
    stage.addEventListener("gesturestart", e => { e.preventDefault(); gs = 1 }); stage.addEventListener("gesturechange", e => { e.preventDefault(); if (!touch) { const p = at(e); zoomAt(e.scale / gs, p[0], p[1]); gs = e.scale } });
    const P = new Map(); let moved = 0;
    stage.addEventListener("pointerdown", e => { stage.classList.add("used"); if (!P.size) moved = 0; if (e.button || e.target.closest(".cm-ctl")) return; cancelAnimationFrame(raf); P.set(e.pointerId, at(e)); });
    const mv = e => { if (!P.has(e.pointerId)) return; const a = P.get(e.pointerId), b = at(e);
      if (P.size === 1) { const dx = b[0] - a[0], dy = b[1] - a[1]; moved += Math.abs(dx) + Math.abs(dy); if (moved > 5) { stage.classList.add("drag"); home0 = false; tx0 += dx; ty0 += dy; live(); paint() } P.set(e.pointerId, b); }
      else if (P.size === 2) { const o = [...P.entries()].find(x => x[0] !== e.pointerId)[1], d0 = Math.hypot(a[0] - o[0], a[1] - o[1]), d1 = Math.hypot(b[0] - o[0], b[1] - o[1]); moved = 99; tx0 += (b[0] - a[0]) / 2; ty0 += (b[1] - a[1]) / 2; P.set(e.pointerId, b); if (d0 > 0) zoomAt(d1 / d0, (b[0] + o[0]) / 2, (b[1] + o[1]) / 2) } };
    const up = e => { P.delete(e.pointerId); if (!P.size) stage.classList.remove("drag") };
    window.addEventListener("pointermove", mv); window.addEventListener("pointerup", up); window.addEventListener("pointercancel", up);
    stage.addEventListener("dragstart", e => e.preventDefault());
    stage.addEventListener("click", e => { if (moved > 5 && !e.target.closest(".cm-ctl")) { e.preventDefault(); e.stopPropagation(); return } if (stage.classList.contains("far")) { const b = e.target.closest(".cm-br"); if (b) { e.preventDefault(); openBr(+b.dataset.i) } } }, true);
    stage.addEventListener("dblclick", e => { if (e.target.closest(".cm-ctl,a")) return; const p = at(e); go(s * 1.8, (p[0] - tx0) / s, (p[1] - ty0) / s); home0 = false });
    const key = e => { if (e.key === "Escape" && pg.classList.contains("cm-max")) { full(false); return } if (e.target !== stage || e.metaKey || e.ctrlKey || e.altKey) return; const k = e.key, m = { ArrowLeft: [90, 0], ArrowRight: [-90, 0], ArrowUp: [0, 90], ArrowDown: [0, -90] }[k];
      if (m) { home0 = false; tx0 += m[0]; ty0 += m[1]; live(); paint() } else if (k === "+" || k === "=") step(1.45); else if (k === "-") step(1 / 1.45); else if (k === "0") fit(); else return; e.preventDefault() };
    document.addEventListener("keydown", key);
    /* un lien atteint au clavier doit être visible */
    stage.addEventListener("focusin", e => { stage.scrollTop = stage.scrollLeft = 0; if (!e.target.matches(".cm-hd a") || !e.target.matches(":focus-visible")) return; openBr(+e.target.closest(".cm-br").dataset.i) });
    let pw = 0; const ro = new ResizeObserver(() => { const [w, h] = size(); if (!w) return; if (home0) fit(true); else { tx0 += (w - pw) / 2; paint() } pw = w }); ro.observe(stage);
    off = () => { off = null; ro.disconnect(); clearTimeout(soft); cancelAnimationFrame(raf); window.removeEventListener("pointermove", mv); window.removeEventListener("pointerup", up); window.removeEventListener("pointercancel", up); document.removeEventListener("keydown", key); document.documentElement.classList.remove("cm-lock") };
    pw = size()[0]; start();
    if (matchMedia("(max-width:920px)").matches) pg.scrollIntoView();
  }
  window.addEventListener("hashchange", () => { if (off && !/^#carte-/.test(location.hash)) off() });

  window.CARTE = { add: (id, f) => { DATA[id] = f(F) }, page, has, btn, side: sideLi, opt, icon: ICON, files: FILES };
})();
