/* Examens finaux · Macroéconomie (environnement économique)
   Trois sujets complets : un QCM de 20 questions (sur 10, points négatifs) puis des exercices.
   - Chaque question est suivie d'une zone vide (petits carreaux) pour écrire au stylet (ink.js).
   - Le QCM commence par une grille de réponses à remplir à la main.
   - La colonne de droite est toujours réservée au corrigé (masqué, mais à sa place) : l'afficher
     ne déplace ni ne rétrécit rien. Une poignée sous chaque zone permet de l'agrandir.
   - Sujet 1 = examen final du 15/12/22, repris mot pour mot (corrigé du professeur) ;
     les encadrés « Complément » signalent ce qui a été ajouté. */
(function () {
  const css = document.createElement("style");
  css.textContent = `
.xm{--xgap:22px}
.xm-bar{display:flex;flex-wrap:wrap;gap:10px 16px;align-items:center;justify-content:space-between;background:var(--surface);border:1px solid var(--line);border-radius:12px;padding:12px 16px;margin:0 0 22px;font-size:14.5px}
.xm-bar p{margin:0;color:var(--muted);max-width:70ch}
.xm-tg{display:inline-flex;align-items:center;gap:8px;border:1.5px solid var(--accent);background:var(--surface);color:var(--accent);font-weight:600;border-radius:999px;padding:8px 16px;cursor:pointer;white-space:nowrap}
.xm-tg[aria-pressed="true"]{background:var(--accent);color:var(--accent-ink)}
.xm-fab{position:fixed;right:calc(16px + env(safe-area-inset-right,0px));bottom:calc(84px + env(safe-area-inset-bottom,0px));z-index:56;box-shadow:0 10px 26px -12px rgba(0,0,0,.45)}
.xm-cover{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:4px 24px;background:var(--surface);border:1px solid var(--line);border-radius:12px;padding:16px 18px;margin:0 0 26px;font-size:14.5px}
.xm-cover h3{grid-column:1/-1;font-size:22px;text-align:center;margin:0 0 2px}
.xm-cover .c{grid-column:1/-1;text-align:center;color:var(--muted);margin:0 0 10px}
.xm-cover div b{font-weight:600}
.xm-cover .ok{color:var(--bad);font-weight:600}
@media (max-width:640px){.xm-cover{grid-template-columns:1fr}}
.xm-part{font-family:var(--f-display);font-size:26px;margin:38px 0 6px;padding-bottom:8px;border-bottom:2px solid var(--ink)}
.xm-part:first-of-type{margin-top:6px}
.xs{font-family:var(--f-display);font-size:20px;text-align:center;text-decoration:underline;text-underline-offset:4px;margin:30px 0 4px}
.xpts{color:var(--bad);font-weight:700;margin:0 0 12px;font-family:var(--f-display);font-size:18px}
.xintro{margin:0 0 14px}
.xm .tbl table{border-collapse:collapse;width:100%}
.xm .tbl.xdata{display:inline-block;max-width:100%}
.xm .tbl.xdata th,.xm .tbl.xdata td{text-align:center;padding:6px 12px}
.xm .tbl.xdata th{text-transform:none;letter-spacing:0;font-size:13px}
.xq{display:grid;grid-template-columns:minmax(0,3fr) minmax(0,2fr);gap:0 var(--xgap);margin:0 0 18px}
.xl{min-width:0}
.xl>p:first-child,.xl>.xqq{margin-top:0}
.xsub{margin:18px 0 8px;font-weight:600}
.xpt{color:var(--bad);font-weight:500;white-space:nowrap}
.exw{position:relative;width:100%;margin:8px 0 4px;border:1px solid var(--line);border-radius:8px;background-color:var(--surface);
  background-image:linear-gradient(to right,color-mix(in srgb,var(--line) 70%,transparent) 1px,transparent 1px),linear-gradient(to bottom,color-mix(in srgb,var(--line) 70%,transparent) 1px,transparent 1px);
  background-size:2.5% calc(2.5% / var(--r,1));background-position:-1px -1px}
.exw::after{content:"Ta réponse";position:absolute;right:10px;bottom:6px;font-size:11px;letter-spacing:.08em;text-transform:uppercase;color:var(--muted);opacity:.55;pointer-events:none}
.xq-qcm .exw::after{content:"Brouillon"}
.xc{position:relative;min-width:0}
.xc .xcb{visibility:hidden}
.xm.cor .xc .xcb{visibility:visible}
.xc::before{content:"Correction masquée";position:absolute;inset:0 0 auto 0;min-height:64px;display:flex;align-items:center;justify-content:center;border:1.5px dashed var(--line);border-radius:10px;color:var(--muted);font-size:12px;letter-spacing:.08em;text-transform:uppercase}
.xm.cor .xc::before{display:none}
.exw-grip{position:relative;z-index:7;display:flex;align-items:center;justify-content:center;gap:6px;height:26px;margin:0 0 6px;border-radius:8px;color:var(--muted);font-size:11.5px;cursor:ns-resize;touch-action:none;-webkit-user-select:none;user-select:none}
.exw-grip::before{content:"";width:44px;height:5px;border-radius:3px;background:var(--line)}
.exw-grip:hover,.exw-grip.drag{background:var(--surface);color:var(--ink)}
.exw-grip span{opacity:.8}
.xcb{background:var(--blue-soft);border:1px solid color-mix(in srgb,var(--blue) 35%,transparent);border-left:4px solid var(--blue);border-radius:10px;padding:10px 14px;font-size:14.5px;color:var(--ink)}
.xcb>b.t{display:block;font-size:11.5px;letter-spacing:.1em;text-transform:uppercase;color:var(--blue);margin-bottom:4px}
.xcb p{margin:0 0 8px}.xcb p:last-child{margin-bottom:0}
.xcb ul,.xcb ol{margin:4px 0 8px;padding-left:20px}
.xcb .ans{color:var(--blue);font-family:var(--f-mono);font-size:13.5px;line-height:1.7}
.xcb .ans b{color:var(--blue)}
.xcb .box{margin:10px 0 0;font-size:14px}
.xcb .tbl{margin:6px 0 8px}.xcb .tbl th,.xcb .tbl td{padding:5px 8px;font-size:13.5px}
.xcb .eg{max-width:340px}
.xfig{margin:8px 0}.xfig figcaption{font-size:12.5px;color:var(--muted);margin-top:2px}
.xk{display:inline-block;min-width:34px;text-align:center;font-family:var(--f-mono);font-weight:700;color:var(--accent-ink);background:var(--accent);border-radius:6px;padding:1px 7px;margin-right:6px}
.xqq{margin:0 0 6px}
.xo{list-style:none;margin:0 0 4px;padding:0;display:grid;gap:3px}
.xo li{display:grid;grid-template-columns:28px minmax(0,1fr);gap:4px}
.xo li>b{font-family:var(--f-mono);color:var(--accent)}
.xm .xgrid{display:inline-block;max-width:100%;margin:6px 0 10px}
.xgrid table{border-collapse:collapse}
.xgrid th,.xgrid td{border:1px solid var(--line);padding:0 10px;height:46px;text-align:center;vertical-align:middle;font-size:14px}
.xgrid th{background:var(--paper);font-size:11.5px;letter-spacing:.06em;text-transform:uppercase;color:var(--muted);height:34px}
.xgrid td.n{font-family:var(--f-mono);font-weight:600;color:var(--muted);width:42px}
.xgrid td.w{min-width:130px}
.xgrid td.k{min-width:64px;font-family:var(--f-mono);font-weight:700;color:var(--blue);background:var(--blue-soft)}
.xgrid td.k span{visibility:hidden}
.xm.cor .xgrid td.k span{visibility:visible}
.xgrid td.sep{border:0;width:14px;padding:0}
.xm .xtot{display:flex;flex-wrap:wrap;gap:10px 28px;align-items:center;font-weight:600;margin:4px 0 18px}
.xm .xtot span{display:inline-block;min-width:90px;border-bottom:1.5px solid var(--ink);height:34px;vertical-align:bottom}
.xbar{background:var(--gold-soft);border-radius:10px;padding:10px 14px;margin:0 0 14px;font-size:14.5px}
.xbar b.t{display:block;color:var(--gold);font-size:12px;letter-spacing:.08em;text-transform:uppercase;margin-bottom:2px}
@media (max-width:760px){.xq{grid-template-columns:minmax(0,1fr)}.xc{margin-top:8px}}
@media print{.xm-bar,.xm-fab{display:none}}
`;
  document.head.appendChild(css);

  /* ---------- Petits outils ---------- */
  const L = () => window.ECO.L;
  const GR = (g, cap) => '<figure class="xfig">' + window.ECO.graph(g) + (cap ? "<figcaption>" + cap + "</figcaption>" : "") + "</figure>";
  const plus = (t, h) => '<div class="box plus"><b class="t">' + (t || "Complément") + "</b>" + h + "</div>";
  const ans = h => '<div class="ans">' + h + "</div>";
  const pt = s => ' <span class="xpt">(' + s + ")</span>";
  const tbl = (head, rows, cls) => '<div class="tbl ' + (cls || "") + '"><table>' + (head ? "<thead>" + head + "</thead>" : "") + "<tbody>" + rows.map(r => "<tr>" + r.map(c => "<td>" + c + "</td>").join("") + "</tr>").join("") + "</tbody></table></div>";
  const LET = "ABCD";

  /* Géométrie des graphiques (repère 0-100, mêmes courbes que les chapitres) */
  const IS = [[5, 90], [75, 10]], IS2 = [[25, 90], [95, 10]], LM = [[5, 15], [80, 90]], LM2 = [[25, 15], [100, 90]];
  const BP = { n: "BP", l: "BP (i = i*)", p: [[0, 50], [100, 50]], k: "gold", dx: -62, dy: -6 };
  const phil = d => window.curve(x => 1600 / (x + 4) - 10 + d, 8, 92, 2);

  /* ---------- Rendu ---------- */
  const zoneHTML = r => '<div class="exw" data-r0="' + r + '" style="aspect-ratio:1/' + r + ";--r:" + r + '"></div><div class="exw-grip" title="Tirer pour agrandir ou réduire la zone d’écriture"><span>Tirer pour agrandir</span></div>';
  function qcmGrid(n) {
    const half = Math.ceil(n / 2);
    let rows = "";
    for (let i = 0; i < half; i++) {
      const cell = k => k < n ? '<td class="n">' + (k + 1) + '</td><td class="w"></td><td class="k"><span data-k="' + k + '"></span></td>' : '<td></td><td></td><td></td>';
      rows += "<tr>" + cell(i) + '<td class="sep"></td>' + cell(i + half) + "</tr>";
    }
    const h = "<th>N°</th><th>Ta réponse</th><th>Corrigé</th>";
    return '<div class="xgrid tbl"><table><thead><tr>' + h + '<th class="sep"></th>' + h + "</tr></thead><tbody>" + rows + "</tbody></table></div>";
  }
  function qcmHTML(Q) {
    let s = '<h2 class="xm-part">Partie A · QCM <small style="font-family:var(--f-body);font-size:15px;color:var(--muted);font-weight:500">20 questions · 10 points</small></h2>';
    s += '<div class="xbar"><b class="t">Consignes et barème</b>Une ou plusieurs réponses exactes par question. Écris tes lettres dans la grille (ex. « B » ou « A, C »). Réponse exacte et complète : <b>+0,5</b> · réponse fausse ou incomplète : <b>−0,25</b> · pas de réponse : <b>0</b>. La note du QCM ne descend pas sous 0.</div>';
    s += qcmGrid(Q.length);
    s += '<div class="xtot">Bonnes réponses : <span></span> Fausses : <span></span> Note QCM : <span></span> / 10</div>';
    Q.forEach((q, i) => {
      s += '<div class="xq xq-qcm"><div class="xl"><p class="xqq"><b>' + (i + 1) + ".</b> " + q.q + '</p><ol class="xo">' +
        q.o.map((o, k) => "<li><b>" + LET[k] + ".</b><span>" + o + "</span></li>").join("") + "</ol>" +
        zoneHTML(.26)+"</div>" +
        '<div class="xc"><div class="xcb"><b class="t">Correction</b><p><span class="xk">' + q.a.split("").join(", ") + "</span>" + q.e + "</p></div></div></div>";
    });
    return s;
  }
  function itemHTML(it) {
    if (it.sub) return '<p class="xsub">' + it.sub + "</p>";
    if (it.html) return it.html;
    const z = Math.round((it.z || .5) * 1.5 * 100) / 100;
    return '<div class="xq"><div class="xl">' + it.q + zoneHTML(z) + "</div>" +
      '<div class="xc"><div class="xcb"><b class="t">Correction</b>' + it.c + "</div></div></div>";
  }
  function examHTML(S) {
    let s = '<div class="xm" data-x="' + S.id + '"><div class="xm-bar"><p>' + S.intro + '</p><button type="button" class="xm-tg" aria-pressed="false">Afficher la correction</button></div>';
    if (S.cover) s += S.cover;
    s += qcmHTML(S.qcm);
    s += '<h2 class="xm-part">Partie B · ' + S.partB + "</h2>";
    S.sections.forEach(sec => {
      s += '<h3 class="xs">' + sec.h + '</h3><p class="xpts">' + sec.pts + "</p>" + (sec.intro ? '<div class="xintro">' + sec.intro + "</div>" : "");
      sec.items.forEach(it => { s += itemHTML(it); });
    });
    s += '<div class="xtot" style="margin-top:28px">Note QCM : <span></span> / 10 Note exercices : <span></span> / 20 Total : <span></span> / 30 soit <span></span> / 20</div>';
    s += '<button type="button" class="xm-tg xm-fab" aria-pressed="false">Correction</button></div>';
    return s;
  }
  function wire(p, S) {
    const root = p.querySelector(".xm"), btns = [...p.querySelectorAll(".xm-tg")];
    S.qcm.forEach((q, k) => { const el = p.querySelector('[data-k="' + k + '"]'); if (el) el.textContent = q.a.split("").join(", "); });
    const set = on => {
      root.classList.toggle("cor", on);
      btns.forEach(b => { b.setAttribute("aria-pressed", on); b.textContent = b.classList.contains("xm-fab") ? (on ? "Masquer la correction" : "Correction") : (on ? "Masquer la correction" : "Afficher la correction"); });
      if (window.INK && INK.refresh) { INK.refresh(); setTimeout(INK.refresh, 60); }
    };
    btns.forEach(b => b.addEventListener("click", () => set(!root.classList.contains("cor"))));
    /* Poignées : agrandir / réduire une zone d'écriture (taille mémorisée sur l'appareil) */
    const KEY = "xm-zones-" + S.id; let sizes = {};
    try { sizes = JSON.parse(localStorage.getItem(KEY) || "{}") || {}; } catch (e) {}
    const zones = [...root.querySelectorAll(".exw")];
    const setR = (z, r) => { z.style.aspectRatio = "1/" + r; z.style.setProperty("--r", r); };
    zones.forEach((z, k) => { if (sizes[k]) setR(z, sizes[k]); });
    root.querySelectorAll(".exw-grip").forEach((gEl, k) => {
      const z = zones[k]; let d = null;
      gEl.addEventListener("pointerdown", e => {
        e.preventDefault(); e.stopPropagation(); gEl.setPointerCapture(e.pointerId); gEl.classList.add("drag");
        const r = z.getBoundingClientRect(); d = { y: e.clientY, h: r.height, w: r.width };
      });
      gEl.addEventListener("pointermove", e => {
        if (!d) return;
        const h = Math.max(d.w * .12, d.h + e.clientY - d.y), r = Math.round(h / d.w * 1000) / 1000;
        setR(z, r); sizes[k] = r; if (window.INK && INK.refresh) INK.refresh();
      });
      const end = () => { if (!d) return; d = null; gEl.classList.remove("drag"); try { localStorage.setItem(KEY, JSON.stringify(sizes)); } catch (e) {} };
      gEl.addEventListener("pointerup", end); gEl.addEventListener("pointercancel", end);
      gEl.addEventListener("dblclick", () => { const r0 = +z.dataset.r0; setR(z, r0); delete sizes[k]; try { localStorage.setItem(KEY, JSON.stringify(sizes)); } catch (e) {} if (window.INK && INK.refresh) INK.refresh(); });
    });
    set(false);
  }
  function fiche(S) {
    return {
      id: S.id, sections: [], flashcards: [], qcm: [], qcmSeries: [], noDrill: true, only: ["copie"],
      extraTabs: [{ id: "copie", label: "Sujet et copie", render(p) { p.innerHTML = examHTML(S); wire(p, S); } }]
    };
  }

  /* =====================================================================
     SUJET 1 · Examen final du 15/12/22 (mot pour mot) + QCM de 20 questions
     ===================================================================== */
  function S1() {
    const g = L();
    return {
      id: "xm-eco-1",
      intro: "Le vrai sujet de l’examen final du 15/12/22, repris mot pour mot avec le corrigé du professeur, précédé d’un QCM de 20 questions. Écris sous chaque question, puis ouvre la correction : elle s’affiche à droite de ta copie.",
      cover: '<div class="xm-cover"><h3>ENVIRONNEMENT ECONOMIQUE</h3><p class="c"><i>(1721)</i></p>' +
        "<div><b>COURSE COORDINATOR</b><br>Family Name and First Name: <b>EL BIYAD Yousra</b></div>" +
        "<div><b>Date of the exam: 15/12/22</b><br><b>Length: 2H</b> · <b>From: 15h45 To: 17h45</b></div>" +
        "<div><b>Number of pages</b> – including cover page<b>: 6 pages</b></div>" +
        '<div><b>Allowed equipment:</b> <span class="ok">✓ No material allowed</span> · <span class="ok">✓ Non-programmable calculator</span></div></div>',
      partB: "Examen final · décembre 2022 <small style=\"font-family:var(--f-body);font-size:15px;color:var(--muted);font-weight:500\">20 points</small>",
      qcm: [
        { q: "La macroéconomie étudie :", o: ["Les comportements individuels des ménages et des entreprises", "Les phénomènes économiques globaux : inflation, chômage, croissance", "La fixation du prix de vente par une entreprise", "La concurrence entre les firmes d’un même marché"], a: "B", e: "La macroéconomie étudie l’économie <b>dans son ensemble</b> ; les comportements individuels relèvent de la microéconomie." },
        { q: "Lesquels de ces éléments relèvent de l’analyse PESTEL du macro-environnement d’une entreprise ?", o: ["La banque centrale relève ses taux directeurs", "Une nouvelle loi encadre la protection des données", "Un concurrent direct ouvre un magasin dans la même rue", "Le vieillissement de la population"], a: "ABD", e: "Économique (A), Légal (B), Socioculturel (D). Le concurrent direct appartient à l’environnement proche (marché), pas au macro-environnement." },
        { q: "Le PIB est :", o: ["La valeur de tous les biens et services produits, consommations intermédiaires comprises", "La valeur des biens et services finaux produits sur le territoire national pendant une période donnée", "La production des seules entreprises françaises, en France et à l’étranger", "Le patrimoine accumulé par un pays depuis sa création"], a: "B", e: "Biens et services <b>finaux</b>, produits par toutes les entreprises situées <b>sur le territoire</b>, françaises ou non, sur une période (an ou trimestre)." },
        { q: "Le PIB peut être interprété comme :", o: ["Une production", "Un revenu", "Une capacité de dépense (demande globale)", "Une mesure du bien-être et de la répartition des revenus"], a: "ABC", e: "Ce qui est produit (production) donne lieu à des revenus, qui permettent de dépenser (demande globale). Le bien-être et la répartition sont justement des <b>limites</b> du PIB." },
        { q: "En économie ouverte, le PIB s’écrit :", o: ["Y = C + I + G", "Y = C + I + G + (X − M)", "Y = C + I + G + X + M", "Y = C + I − G + (X − M)"], a: "B", e: "On ajoute les exportations et on retire les importations : Y = C + I + G + (X − M). Y = C + I + G est le cas de l’économie fermée." },
        { q: "Le PIB nominal augmente de 6 % et le déflateur de 4 %. La croissance économique réelle est d’environ :", o: ["10 %", "2 %", "1,5 %", "−2 %"], a: "B", e: "1,06 / 1,04 = 1,019 : environ <b>+2 %</b> de volume (hausse nominale ≈ hausse réelle + inflation)." },
        { q: "Pour l’année de base :", o: ["PIB nominal = PIB réel", "Le déflateur vaut 100 (ou 1)", "L’IPC vaut 0", "L’inflation est forcément nulle par rapport à l’année précédente"], a: "AB", e: "Mêmes prix et mêmes quantités : PIB nominal = PIB réel, donc déflateur = 100 (ou 1). L’IPC de base vaut 100 ; l’inflation par rapport à l’année d’avant n’est pas connue." },
        { q: "Le coût du panier de l’année t (calcul de l’IPC) se calcule avec :", o: ["Les prix de l’année de base × les quantités de l’année t", "Les prix de l’année t × les quantités de l’année de base", "Les prix de l’année t × les quantités de l’année t", "Les prix de l’année de base × les quantités de l’année de base"], a: "B", e: "Quantités <b>constantes</b> (celles de l’année de base), prix de l’année considérée. C’est l’inverse du PIB réel (prix constants)." },
        { q: "Pourquoi l’IPC ne mesure-t-il pas parfaitement l’inflation ressentie ?", o: ["Les consommateurs remplacent les biens devenus chers", "Il inclut l’investissement des entreprises", "Le panier de référence est fixe", "Il est calculé à prix constants"], a: "AC", e: "Le panier est fixe alors que les agents modifient leurs achats quand les prix changent : ils supportent une inflation différente, a priori plus faible." },
        { q: "Lesquels sont des chocs d’offre ?", o: ["Un confinement qui empêche les salariés d’aller travailler", "Une chute brutale du pouvoir d’achat qui réduit la consommation", "Une forte hausse du prix des matières premières", "Une perte de confiance des ménages qui reportent leurs achats"], a: "AC", e: "A et C touchent la production (capacité ou coûts) : chocs d’offre. B et D réduisent la demande : chocs de demande." },
        { q: "Quelles politiques sont contracycliques ?", o: ["Une relance budgétaire en pleine phase de forte expansion", "Une hausse du taux d’intérêt pour réduire les tensions inflationnistes", "Une hausse des dépenses publiques pendant une récession", "Une baisse d’impôts alors que l’économie est en surchauffe"], a: "BC", e: "Contracyclique = qui va <b>contre</b> une évolution conjoncturelle indésirable. A et D amplifient la conjoncture : procycliques." },
        { q: "Instruments de la politique monétaire :", o: ["Le taux directeur", "Les opérations d’open market", "Les dépenses publiques", "Les réserves obligatoires"], a: "ABD", e: "Les dépenses publiques (G) relèvent de la politique budgétaire. S’ajoutent les facilités permanentes (prêts et dépôts à 24 h)." },
        { q: "On parle de trappe à liquidité quand :", o: ["L’argent injecté est conservé au lieu d’être dépensé, faute de confiance", "La banque centrale ne peut plus créer de monnaie", "Les taux d’intérêt sont trop élevés pour emprunter", "L’État ne trouve plus de prêteurs"], a: "A", e: "La monnaie injectée est stockée au lieu d’être dépensée : la relance monétaire n’agit pas." },
        { q: "Le policy mix expansif est soumis au « problème de Tinbergen ». Quelles affirmations sont exactes ?", o: ["Il faudrait attribuer un seul objectif à chaque instrument", "La politique monétaire doit viser à la fois des taux stables et une inflation stable, objectifs contradictoires", "La politique budgétaire est toujours inefficace", "Le multiplicateur devient inférieur à 1"], a: "AB", e: "La politique monétaire doit être expansive pour stabiliser les taux mais pas trop pour contenir l’inflation. Tinbergen : un objectif par instrument." },
        { q: "Hypothèses du modèle IS-LM :", o: ["Prix et salaires rigides", "Plein emploi des facteurs de production", "Économie fermée", "Court terme"], a: "ACD", e: "IS-LM est keynésien : court terme, prix et salaires rigides, économie fermée et <b>sous-emploi</b> (d’où l’intérêt d’intervenir)." },
        { q: "Un ménage dont la propension marginale à consommer vaut 0,8 reçoit une prime de 1 000 €. Alors :", o: ["Il en consomme 800 €", "Il en épargne 200 €", "Sa propension marginale à épargner vaut 0,2", "Sa propension moyenne à consommer vaut forcément 0,8"], a: "ABC", e: "c = ΔC/ΔY = 0,8 et s = 1 − c = 0,2. La propension <b>moyenne</b> (C/Yd) est une autre notion." },
        { q: "Avec c = 0,8, un taux d’imposition t = 0,25 et un investissement indépendant du revenu (α = 0), le multiplicateur des dépenses publiques vaut :", o: ["5", "2,5", "1,25", "4"], a: "B", e: "K = 1 / (1 − c + ct − α) = 1 / (1 − 0,8 + 0,2) = 1 / 0,4 = <b>2,5</b>." },
        { q: "La courbe LM est croissante parce que :", o: ["Une hausse de Y augmente la demande de monnaie de transaction, ce qui fait monter i", "Une hausse de Y augmente l’offre de monnaie", "Une hausse de i réduit l’investissement", "Une hausse de i réduit le revenu"], a: "A", e: "Y ↑ → Mt ↑ → MD > MO → i ↑ pour rétablir l’équilibre. C et D expliquent la pente de IS." },
        { q: "L’effet d’éviction désigne :", o: ["La baisse de l’investissement privé due à la hausse de i provoquée par une relance budgétaire", "La baisse de la consommation due à la hausse des impôts", "La sortie des capitaux vers l’étranger", "La baisse des exportations due à l’appréciation de la monnaie"], a: "A", e: "La relance budgétaire fait monter i (IS-LM), ce qui renchérit le crédit et réduit l’investissement privé." },
        { q: "Dans la vision classique du modèle AD-AS :", o: ["La courbe AS est verticale", "Une politique de demande ne crée que de l’inflation", "La courbe AS est horizontale", "Il faut privilégier les politiques d’offre"], a: "ABD", e: "Plein emploi : l’offre ne dépend pas de la demande. AD → droite fait monter P sans changer Y. AS horizontale est la vision keynésienne." }
      ],
      sections: [
        {
          h: "SECTION I. PIB", pts: "7 Points",
          intro: "<p>On considère une économie d’un petit pays fictif composé de deux secteurs. Le tableau qui suit indique ce qui est fabriqué par cette économie (fermée) sur une période donnée. L’année 2018 sert d’année de base.</p>" +
            '<div class="tbl xdata"><table><thead><tr><th></th><th colspan="2">LAIT</th><th colspan="2">MIEL</th></tr><tr><th></th><th>Prix (en €)</th><th>Quantité (en L)</th><th>Prix (en €)</th><th>Quantité (en Kg)</th></tr></thead><tbody>' +
            "<tr><td><b>2018</b></td><td>1</td><td>100</td><td>2</td><td>50</td></tr><tr><td><b>2019</b></td><td>1</td><td>200</td><td>2</td><td>100</td></tr><tr><td><b>2020</b></td><td>2</td><td>200</td><td>4</td><td>100</td></tr></tbody></table></div>",
          items: [
            { sub: "1. Calculez les PIB et l’inflation annuelle via le déflateur :" },
            { q: "<p>a. <i>PIB nominal de 2019 et 2020</i>" + pt("1pt") + "</p>", z: .32, c: ans("<b>2019</b> : 1* 200 + 2 * 100 = <b>400</b><br><b>2020</b> : 2* 200 + 4 * 100 = <b>800</b>") },
            { q: "<p>b. <i>PIB Réel de 2019 et 2020</i>" + pt("1pt") + "</p>", z: .32, c: ans("<b>2019</b> : 1* 200 + 2 * 100 = <b>400</b><br><b>2020</b> : 1* 200 + 2 * 100 = <b>400</b>") },
            { q: "<p>c. <i>Déflateur de 2019 et 2020</i>" + pt("1pt") + "</p>", z: .32, c: ans("<b>2019</b> : (400/400) * 100 = <b>100</b><br><b>2020</b> : (800/400) * 100 = <b>200</b>") },
            { q: "<p>d. <i>Inflation de 2019 par rapport à 2018</i>" + pt("0.5pt") + "</p>", z: .25, c: ans("Lecture directe : 100-100 = <b>0%</b>") },
            { q: "<p>e. <i>Inflation de 2020 par rapport à 2018</i>" + pt("0.5pt") + "</p>", z: .25, c: ans("Taux de croissance du déflateur : ((200-100) / 100) * 100 = <b>100%</b>") },
            { q: "<p>2. Identifiez la variable qui ne change pas dans le calcul du PIB réel. Justifiez votre réponse." + pt("1pt") + "</p>", z: .3, c: ans("La variable qui ne change pas : <b>Le prix</b><br>Pourquoi ? <b>Pour neutraliser l’effet de l’inflation</b>") },
            { q: "<p>3. En quoi le PIB réel diffère-t-il du coût du panier utilisé dans le calcul de l’IPC ?" + pt("1pt") + "</p>", z: .3, c: ans("<b>PIB réel</b> : Prix constant<br><b>Coût du panier</b> : Quantités constantes") },
            { q: "<p>4. Quelle est l’année avec la croissance économique la plus élevée ? Justifiez votre réponse." + pt("1pt") + "</p>", z: .35, c: ans("<b>2019 et 2020</b><br>Taux de croissance du PIB réel le plus élevé : ((400-200) / 200) * 100 = <b>100%</b>") + plus("Complément · vérification", "PIB réel 2018 = 1 × 100 + 2 × 50 = 200. Croissance réelle 2019 / 2018 : (400 − 200) / 200 = <b>+100 %</b> ; 2020 / 2019 : (400 − 400) / 400 = <b>0 %</b>. La croissance la plus forte a donc lieu en <b>2019</b> ; en 2020, toute la hausse du PIB nominal (+100 %) vient des prix.") }
          ]
        },
        {
          h: "SECTION II. POLITIQUES ECONOMIQUES", pts: "8 Points",
          intro: "<p>On considère une économie d’un petit pays fictif non ouvert au commerce international, à moyen-long terme. Pour stimuler l’investissement, la banque centrale du pays décide de baisser le taux directeur. Analyser les effets de cette mesure en répondant aux questions suivantes.</p>",
          items: [
            { sub: "1. Quel graphique traceriez-vous ?" },
            { q: "<p>a. Le nom du modèle." + pt("0.25pt") + "</p>", z: .14, c: ans("<b>AD-AS.</b>") },
            { q: "<p>b. Ce qu’il y a sur chacun des axes." + pt("0.25pt") + "</p>", z: .14, c: ans("<b>Y et P.</b>") },
            { q: "<p>c. Les courbes que vous traceriez (nom et forme pour chacune d’elle - par « forme », on entend : croissante, décroissante, ou toute autre forme)." + pt("0.5pt") + "</p>", z: .2, c: ans("<b>AD décroissante.</b><br><b>AS croissante.</b>") },
            {
              q: "<p>2. Analysez les effets de la politique citée dans le modèle. Ici, vous expliquerez la(es) courbe(s) qui se déplace(nt), ce que cela entraîne, la(es) courbes qui se déplace(nt) à nouveau, etc. Vous n’oublierez pas de conclure sur les effets de la politique." + pt("5pts") + "</p>", z: 1.35,
              c: ans("➔ Politique monétaire expansive<br>➔ LM à droite<br>➔ Hausse de Y et baisse de i à CT<br>➔ AD à droite<br>➔ Hausse de Y et hausse de P à MLT<br>➔ AS à gauche<br><b>Résultat final</b><br>➔ Si indexation parfaite des salaires ➔ Y inchangé et double augmentation de P<br>➔ Si indexation imparfaite des salaires ➔ petite augmentation de Y et double augmentation de P") +
                plus("Complément · les graphiques attendus",
                  GR({ x: "Y", y: "i", c: [{ n: "IS", p: IS }, { n: "LM", p: LM, k: "old" }, { n: "LM2", l: "LM’", p: LM2, k: "acc" }], e: [{ a: "IS", b: "LM", lx: "Y0", ly: "i0" }, { a: "IS", b: "LM2", lx: "Y1", ly: "i1", lyo: 10, k: "acc" }] }, "Étape 1 · CT (IS-LM) : LM → droite, Y ↑ et i ↓.") +
                  GR({ x: "Y (volume)", y: "P", c: [{ n: "AD", p: IS, k: "old" }, { n: "AD2", l: "AD’", p: IS2, k: "acc" }, { n: "AS", p: LM, k: "old" }, { n: "AS2", l: "AS’ (parfaite)", p: g.AS_PERF, k: "gold", dx: -70 }], e: [{ a: "AD", b: "AS", lx: "Y0", ly: "P0" }, { a: "AD2", b: "AS", lx: "Y1", ly: "P1", k: "acc" }, { a: "AD2", b: "AS2", ly: "P2", k: "gold" }] }, "Étapes 2 et 3 · AD → droite (Y ↑, P ↑), puis hausse des salaires → AS → gauche : Y revient en Y0 (indexation parfaite), P monte encore.") +
                  "<p>La hausse de P fait baisser le salaire réel w/P ; les salariés obtiennent des hausses de w, les coûts de production montent et l’offre baisse. À moyen-long terme, la politique monétaire expansive <b>perd de son efficacité</b> et crée un <b>risque inflationniste</b>.</p>")
            },
            {
              q: "<p>3. Cette politique serait-elle efficace à court terme, en économie ouverte, en changes fixes ? Détaillez votre analyse." + pt("2pts") + "</p>", z: .75,
              c: ans("➔ Mundell-Fleming<br>➔ Politique monétaire expansive<br>➔ LM à droite, hausse de Y et baisse de i<br>➔ i&lt;i* fuite de capitaux ➔ dépréciation de la monnaie<br>➔ Changes fixes donc intervention de la BC pour réduire l’offre de monnaie<br>➔ LM à gauche sur sa position initiale i = i*") +
                plus("Complément", GR({ x: "Y", y: "i", c: [{ n: "IS", p: IS }, { n: "LM", p: LM, k: "acc" }, { n: "LM2", l: "LM’", p: LM2, k: "old" }, BP], e: [{ a: "IS", b: "LM", lx: "Y0", n: "E0", k: "acc" }, { a: "IS", b: "LM2", ly: "i &lt; i*", lyo: 10, n: "E1" }], ar: [{ f: [62, 55], t: [47, 55] }] }, "LM’ revient en LM : Y et i inchangés.") + "<p>Conclusion : la politique monétaire expansive est <b>inefficace</b> en changes fixes.</p>")
            }
          ]
        },
        {
          h: "SECTION III. QUESTIONS DIVERSES", pts: "5 Points",
          intro: "<p><b>Questions 1-4 ➔ QCM</b></p>" + plus("Complément", "Le QCM des questions 1 à 4 ne figure pas dans le corrigé : il est remplacé ici par la Partie A (20 questions)."),
          items: [
            { q: "<p>5. Quelle est l’hypothèse principale de la théorie de la courbe de Phillips ? Expliquez cette hypothèse ?" + pt("1pt") + "</p>", z: .5, c: ans("L’hypothèse principale : <b>la myopie des salariés</b>.<br>Les salariés ne se rendent pas compte de l’inflation à court terme et ne demandent pas d’augmentation de salaires.") },
            {
              q: "<p>6. Quelle est la forme de la courbe de Phillips selon Friedman ? Pourquoi ?" + pt("1pt") + "</p>", z: .6,
              c: ans("Selon Friedman, la courbe de Phillips est <b>verticale</b>.<br>Les politiques monétaires successives augmentent l’inflation sans réduire le chômage. En effet, comme l’inflation augmente, les agents l’anticipent pour la période d’après et réclament des hausses de salaires ; cela accroît les coûts et fait revenir le chômage à ses anciens niveaux.") +
                plus("Complément", GR({ x: "u (chômage)", y: "π", c: [{ n: "C1", l: "CP (CT)", p: phil(0), k: "old", dx: -44, dy: -6 }, { n: "LT", l: "CP de long terme", p: [[30, 5], [30, 95]], k: "acc", dx: 4, dy: 14 }], e: [{ pt: [30, 37.06], lx: "u0" }] }, "À long terme : verticale au niveau de chômage u0."))
            },
            { sub: "7. Dans une économie, la taille de la population en âge de travailler est de 70 millions. 30 millions de personnes ont un emploi et 6 millions sont au chômage." },
            { q: "<p>a. Calculez le taux d’activité dans cette économie." + pt("0.5pt") + "</p>", z: .25, c: ans("Taux d’activité = (36/70) * 100 = <b>51.43 %</b>") },
            { q: "<p>b. Calculez le taux de chômage dans cette économie." + pt("0.5pt") + "</p>", z: .25, c: ans("Taux de chômage = (6/36) * 100 = <b>16.67 %</b>") }
          ]
        }
      ]
    };
  }

  /* =====================================================================
     SUJET 2 · IPC et pouvoir d'achat, IS-LM chiffré, économie ouverte, Okun, travail
     ===================================================================== */
  function S2() {
    return {
      id: "xm-eco-2",
      intro: "Sujet blanc n° 2 (2 h 30 conseillées, calculatrice non programmable). QCM de 20 questions puis quatre exercices sur 20 points. Écris sous chaque question, puis ouvre la correction à droite.",
      partB: "Exercices <small style=\"font-family:var(--f-body);font-size:15px;color:var(--muted);font-weight:500\">20 points</small>",
      qcm: [
        { q: "Une entreprise allemande fabrique des voitures dans son usine située en France. La valeur de cette production :", o: ["Entre dans le PIB français", "Entre dans le PIB allemand", "N’entre dans aucun PIB", "N’entre dans le PIB français que si les voitures sont vendues en France"], a: "A", e: "Le PIB compte la production des entreprises situées <b>sur le territoire</b>, qu’elles soient françaises ou non." },
        { q: "Le PIB réel :", o: ["Neutralise la variation des quantités produites", "Neutralise la variation des prix", "Est aussi appelé PIB en volume ou à prix constants", "Est toujours supérieur au PIB nominal"], a: "BC", e: "Prix de l’année de base × quantités de l’année : seul le volume varie. Il est inférieur au nominal quand les prix ont monté depuis la base, pas toujours." },
        { q: "Le déflateur vaut 125 en 2023 et 130 en 2024. L’inflation de 2024 est de :", o: ["5 %", "4 %", "30 %", "3,85 %"], a: "B", e: "(130 − 125) / 125 × 100 = <b>4 %</b>. 30 % est l’inflation par rapport à l’année de base." },
        { q: "Limites du PIB comme mesure du bien-être :", o: ["Il ignore le travail domestique et l’économie souterraine", "Il ne dit rien de la répartition des revenus", "Il ne retire pas les externalités négatives (pollution)", "Il compte deux fois les biens intermédiaires"], a: "ABC", e: "D est faux : le PIB ne retient que les biens et services <b>finaux</b>. D’où des indicateurs complémentaires comme l’IDH." },
        { q: "Après un pic (sommet), l’économie entre normalement dans :", o: ["Une phase de ralentissement pouvant conduire à une récession", "Une phase d’expansion", "Un creux immédiat", "Une reprise"], a: "A", e: "Cycle : retournement après un creux → expansion → pic → ralentissement → récession." },
        { q: "Une politique budgétaire expansive consiste à :", o: ["Augmenter les dépenses publiques", "Baisser les impôts et taxes", "Baisser le taux directeur", "Faire acheter des titres par la banque centrale"], a: "AB", e: "Instruments budgétaires : G et T. C et D sont des instruments monétaires." },
        { q: "Limites de la politique budgétaire :", o: ["Risque d’endettement élevé de l’État", "Délai de plusieurs mois qui peut la rendre procyclique", "Effet d’éviction", "Trappe à liquidité"], a: "ABC", e: "La trappe à liquidité est une limite de la politique <b>monétaire</b>." },
        { q: "L’épargne publique est égale à :", o: ["T − G", "Y − C − T", "G − T", "Y − C − G"], a: "A", e: "Recettes fiscales conservées après les dépenses. Y − C − T est l’épargne privée ; Y − C − G l’épargne nationale." },
        { q: "Dans I = I<sub>0</sub> + αY − βi, le paramètre β désigne :", o: ["La propension marginale à investir", "La sensibilité de l’investissement au taux d’intérêt", "Le taux d’intérêt mondial", "L’investissement autonome"], a: "B", e: "On ne parle de « propension » que pour une variable qui dépend du revenu (α). β mesure la sensibilité à i." },
        { q: "Économie A : C = C<sub>0</sub> + cYd avec c = 0,5 et t = 0,4. Économie B : C = C<sub>0</sub> + cY avec c = 0,5, sans impôts. Les multiplicateurs valent :", o: ["K<sub>A</sub> ≈ 1,43 et K<sub>B</sub> = 2", "K<sub>A</sub> = 2 et K<sub>B</sub> ≈ 1,43", "K<sub>A</sub> = K<sub>B</sub> = 2", "K<sub>A</sub> = 1,25 et K<sub>B</sub> = 2"], a: "A", e: "K<sub>A</sub> = 1 / (1 − 0,5 + 0,2) = 1 / 0,7 ≈ 1,43 ; K<sub>B</sub> = 1 / (1 − 0,5) = 2. Les impôts réduisent l’effet de relance." },
        { q: "MO = 1 400, ε = 0,6, Mso = 500, γ = 4 000. L’équation de LM peut s’écrire :", o: ["i = 0,00015 Y − 0,225", "i = 0,6 Y − 900", "i = 0,00015 Y + 0,225", "Y = 1 500 + 6 666,7 i"], a: "AD", e: "1 400 = 0,6Y + 500 − 4 000i ⇔ i = (0,6Y − 900) / 4 000 = 0,00015Y − 0,225 ⇔ Y = (900 + 4 000i) / 0,6 = 1 500 + 6 666,7i." },
        { q: "Politique monétaire expansive dans IS-LM :", o: ["LM se déplace vers la droite : Y ↑ et i ↓", "IS se déplace vers la droite", "Pas d’effet d’éviction", "Le taux d’intérêt augmente"], a: "AC", e: "La baisse de i stimule l’investissement : Y monte sans éviction." },
        { q: "Policy mix expansif où politiques budgétaire et monétaire sont de même ampleur :", o: ["i revient à son niveau initial", "Y augmente", "i augmente forcément", "Y baisse"], a: "AB", e: "La hausse de i due à IS’ est compensée par la baisse due à LM’ : i<sub>2</sub> = i<sub>0</sub>, et Y augmente des deux côtés." },
        { q: "Dans le modèle AD-AS, les axes sont :", o: ["P en ordonnée, Y (PIB en volume) en abscisse", "i en ordonnée, Y en abscisse", "w/P en ordonnée, L en abscisse", "π en ordonnée, u en abscisse"], a: "A", e: "AD décroissante et AS (intermédiaire) croissante dans le plan (Y en volume ; P)." },
        { q: "La courbe AS se déplace vers la gauche quand :", o: ["Les salaires nominaux augmentent", "Le prix des biens intermédiaires augmente", "Un progrès technique réduit les coûts", "Les dépenses publiques augmentent"], a: "AB", e: "AS bouge avec les <b>coûts de production</b>. C la déplace à droite ; D déplace AD." },
        { q: "Politiques structurelles orientées vers le marché :", o: ["Déréglementation", "Privatisation", "Investissement public en R&D", "Flexibilisation du marché du travail"], a: "ABD", e: "L’investissement en infrastructures, éducation ou R&D relève des politiques structurelles <b>interventionnistes</b>." },
        { q: "Dans Mundell-Fleming, une courbe BP horizontale signifie :", o: ["Que les capitaux sont parfaitement mobiles : i = i* à l’équilibre", "Qu’il n’y a pas de commerce extérieur", "Que le pays est forcément en changes fixes", "Que la banque centrale fixe i"], a: "A", e: "Le taux national ne peut pas s’écarter du taux mondial sans provoquer des entrées ou sorties de capitaux." },
        { q: "En changes flottants, une appréciation de la monnaie nationale :", o: ["Réduit les exportations nettes : IS se déplace vers la gauche", "Augmente les exportations nettes", "Déplace LM vers la droite", "Oblige la banque centrale à intervenir"], a: "A", e: "Perte de compétitivité : X − M baisse, IS recule. En changes flottants, la banque centrale n’est pas obligée d’intervenir." },
        { q: "La loi d’Okun fonctionne bien si :", o: ["Le contenu en emplois de la croissance est élevé", "L’effet de participation reste inférieur aux créations d’emplois", "Les entreprises délocalisent leur production", "L’inflation est parfaitement anticipée"], a: "AB", e: "Il faut que la croissance crée des emplois (pas seulement des machines ou de la production à l’étranger) et que ces emplois aillent aux chômeurs." },
        { q: "Population en âge de travailler : 60 millions ; 27 millions ont un emploi ; 3 millions sont au chômage. Le taux de chômage vaut :", o: ["10 %", "5 %", "11,1 %", "50 %"], a: "A", e: "Population active = 27 + 3 = 30 M ; taux de chômage = 3 / 30 = <b>10 %</b> (le taux d’activité vaut 30 / 60 = 50 %)." }
      ],
      sections: [
        {
          h: "SECTION I. INDICE DES PRIX ET POUVOIR D’ACHAT", pts: "6 Points",
          intro: "<p>On suit les achats d’un ménage représentatif d’un petit pays fictif. Le tableau indique les prix et les quantités consommées de trois produits. L’année 2021 sert d’année de base.</p>" +
            '<div class="tbl xdata"><table><thead><tr><th></th><th colspan="2">PAIN</th><th colspan="2">ESSENCE</th><th colspan="2">CINÉMA</th></tr><tr><th></th><th>Prix (€)</th><th>Quantité</th><th>Prix (€/L)</th><th>Quantité (L)</th><th>Prix (€)</th><th>Places</th></tr></thead><tbody>' +
            "<tr><td><b>2021</b></td><td>1,00</td><td>300</td><td>1,50</td><td>400</td><td>10</td><td>20</td></tr><tr><td><b>2022</b></td><td>1,10</td><td>290</td><td>2,00</td><td>300</td><td>10</td><td>22</td></tr><tr><td><b>2023</b></td><td>1,20</td><td>300</td><td>1,80</td><td>320</td><td>12</td><td>18</td></tr></tbody></table></div>",
          items: [
            { q: "<p>1. Calculez le coût du panier de 2021, 2022 et 2023." + pt("1,5pt") + "</p>", z: .5, c: ans("Panier = quantités de l’année de base (300 ; 400 ; 20), prix de l’année.<br><b>2021</b> : 1 × 300 + 1,5 × 400 + 10 × 20 = <b>1 100 €</b><br><b>2022</b> : 1,1 × 300 + 2 × 400 + 10 × 20 = 330 + 800 + 200 = <b>1 330 €</b><br><b>2023</b> : 1,2 × 300 + 1,8 × 400 + 12 × 20 = 360 + 720 + 240 = <b>1 320 €</b>") },
            { q: "<p>2. Calculez l’IPC de chaque année." + pt("1pt") + "</p>", z: .35, c: ans("IPC = (coût du panier de l’année / coût du panier de base) × 100<br><b>2021</b> : <b>100</b><br><b>2022</b> : 1 330 / 1 100 × 100 = <b>120,91</b><br><b>2023</b> : 1 320 / 1 100 × 100 = <b>120</b>") },
            { q: "<p>3. Calculez l’inflation annuelle (2022 par rapport à 2021, puis 2023 par rapport à 2022) et l’inflation de 2023 par rapport à l’année de base. Commentez le résultat de 2023." + pt("1,5pt") + "</p>", z: .55, c: ans("<b>2022 / 2021</b> : (120,91 − 100) / 100 = <b>+20,91 %</b><br><b>2023 / 2022</b> : (120 − 120,91) / 120,91 = <b>−0,75 %</b><br><b>2023 / 2021</b> : (120 − 100) / 100 = <b>+20 %</b>") + "<p>En 2023 le niveau général des prix <b>baisse légèrement</b> (inflation négative sur l’année), mais il reste 20 % au-dessus de celui de 2021 : la baisse de l’essence compense la hausse du pain et du cinéma.</p>" },
            { q: "<p>4. En 2022, le ménage a réduit sa consommation d’essence (voir le tableau). Calculez ce que lui a coûté ce qu’il a réellement acheté en 2022, aux prix de 2022 puis aux prix de 2021. Quelle inflation a-t-il réellement supportée ? Qu’en déduisez-vous sur l’IPC ?" + pt("1pt") + "</p>", z: .65, c: ans("Aux prix 2022 : 1,1 × 290 + 2 × 300 + 10 × 22 = 319 + 600 + 220 = <b>1 139 €</b><br>Aux prix 2021 : 1 × 290 + 1,5 × 300 + 10 × 22 = 290 + 450 + 220 = <b>960 €</b><br>Inflation supportée : 1 139 / 960 − 1 = <b>+18,65 %</b>") + "<p>Elle est <b>plus faible</b> que l’inflation mesurée par l’IPC (+20,91 %) : le ménage a <b>remplacé</b> une partie de l’essence, devenue chère, par d’autres achats. L’IPC, calculé sur un panier <b>fixe</b>, ignore ces substitutions et tend à surestimer l’inflation ressentie.</p>" },
            { q: "<p>5. Le salaire mensuel du ménage passe de 2 000 € en 2021 à 2 300 € en 2022. Son pouvoir d’achat a-t-il augmenté ? Justifiez par un calcul." + pt("1pt") + "</p>", z: .45, c: ans("Hausse du salaire nominal : 2 300 / 2 000 − 1 = +15 %<br>Salaire de 2022 en euros de 2021 : 2 300 / 1,2091 = <b>1 902 €</b><br>Variation du pouvoir d’achat (w/P) : 1,15 / 1,2091 − 1 = <b>−4,9 %</b>") + "<p>Non : les prix (+20,91 %) ont augmenté plus vite que le salaire (+15 %), le <b>salaire réel baisse</b>.</p>" }
          ]
        },
        {
          h: "SECTION II. LE MODÈLE IS-LM", pts: "8 Points",
          intro: "<p>On considère une économie fermée, à court terme (prix et salaires rigides), décrite par les équations suivantes :</p>" +
            tbl("<tr><th>Marché des biens et services</th><th>Marché monétaire</th></tr>", [["C = 150 + 0,75 Yd<br>Yd = Y − T, avec T = 0,2 Y<br>I = 250 + 0,15 Y − 2 000 i<br>G = 400", "Offre de monnaie : MO = 1 600<br>Demande de monnaie : MD = 0,5 Y + 400 − 4 000 i<br><small>(i en décimal : 0,05 = 5 %)</small>"]], "xdata"),
          items: [
            { q: "<p>1. Calculez le multiplicateur des dépenses publiques et interprétez-le." + pt("1pt") + "</p>", z: .35, c: ans("K = 1 / (1 − c + ct − α) = 1 / (1 − 0,75 + 0,75 × 0,2 − 0,15) = 1 / 0,25 = <b>4</b>") + "<p>À taux d’intérêt inchangé, chaque euro de dépenses publiques supplémentaires augmente le revenu national de 4 €.</p>" },
            { q: "<p>2. Déterminez l’équation de la courbe IS." + pt("1pt") + "</p>", z: .45, c: ans("Y = C + I + G = 150 + 0,75(Y − 0,2Y) + 250 + 0,15Y − 2 000i + 400<br>Y = 800 + 0,75Y − 2 000i<br>0,25Y = 800 − 2 000i ⇒ <b>Y = 3 200 − 8 000 i</b>") + "<p>Autre écriture : Y = K(C<sub>0</sub> + I<sub>0</sub> + G − βi) = 4(800 − 2 000i).</p>" },
            { q: "<p>3. Déterminez l’équation de la courbe LM." + pt("1pt") + "</p>", z: .35, c: ans("MO = MD : 1 600 = 0,5Y + 400 − 4 000i<br>⇒ <b>i = 0,000125 Y − 0,3</b> (ou Y = 2 400 + 8 000 i)") },
            { q: "<p>4. Calculez le revenu et le taux d’intérêt d’équilibre. Vérifiez que Y = C + I + G." + pt("1,5pt") + "</p>", z: .55, c: ans("3 200 − 8 000i = 2 400 + 8 000i ⇒ 16 000i = 800 ⇒ <b>i = 0,05 (5 %)</b><br>Y = 3 200 − 8 000 × 0,05 = <b>2 800</b><br>C = 150 + 0,75 × (2 800 − 560) = 1 830<br>I = 250 + 0,15 × 2 800 − 2 000 × 0,05 = 570<br>C + I + G = 1 830 + 570 + 400 = <b>2 800</b> ✓") },
            {
              q: "<p>5. L’État augmente ses dépenses publiques de 100 (G = 500). Calculez le nouvel équilibre. De combien Y aurait-il augmenté si le taux d’intérêt était resté à 5 % ? Nommez et expliquez l’écart, puis calculez la variation de l’investissement." + pt("2pts") + "</p>", z: .9,
              c: ans("Nouvelle IS : Y = 4(900 − 2 000i) = 3 600 − 8 000i<br>3 600 − 8 000i = 2 400 + 8 000i ⇒ <b>i = 0,075 (7,5 %)</b> ; <b>Y = 3 000</b> (ΔY = +200)<br>À i constant : ΔY = K × ΔG = 4 × 100 = <b>+400</b><br>I = 250 + 0,15 × 3 000 − 2 000 × 0,075 = <b>550</b> (contre 570 : <b>−20</b>)") +
                "<p>C’est l’<b>effet d’éviction</b> : la hausse de Y augmente la demande de monnaie (motifs de transaction et de précaution) ; à offre de monnaie inchangée, i monte, ce qui renchérit le crédit et réduit l’investissement privé. La relance ne produit que la moitié de son effet multiplicateur.</p>" +
                GR({ x: "Y", y: "i", c: [{ n: "IS", p: IS, k: "old" }, { n: "IS2", l: "IS’", p: IS2, k: "acc" }, { n: "LM", p: LM }], e: [{ a: "IS", b: "LM", lx: "Y0", ly: "5 %" }, { a: "IS2", b: "LM", lx: "Y1", ly: "7,5 %", k: "acc" }] }, "IS → droite : Y passe de Y0 = 2 800 à Y1 = 3 000, i de 5 % à 7,5 %.")
            },
            { q: "<p>6. Comment évolue le solde budgétaire (T − G) ? Commentez." + pt("0,5pt") + "</p>", z: .3, c: ans("Avant : 0,2 × 2 800 − 400 = <b>+160</b> ; après : 0,2 × 3 000 − 500 = <b>+100</b>") + "<p>Le solde se dégrade de 60 seulement, alors que G augmente de 100 : la hausse du revenu rapporte 40 de recettes fiscales supplémentaires.</p>" },
            {
              q: "<p>7. Pour éviter la hausse du taux d’intérêt, la banque centrale accompagne la relance. De combien doit-elle augmenter l’offre de monnaie pour maintenir i = 5 % ? Comment appelle-t-on cette combinaison ? Quelle limite présente-t-elle ?" + pt("1pt") + "</p>", z: .6,
              c: ans("Avec i = 0,05 sur la nouvelle IS : Y = 3 600 − 400 = <b>3 200</b><br>MO = 0,5 × 3 200 + 400 − 4 000 × 0,05 = <b>1 800</b>, soit <b>+200</b>") +
                "<p>C’est un <b>policy mix expansif</b> : Y profite de tout l’effet multiplicateur (+400), sans éviction (I = 630). Limite : la politique monétaire reçoit un objectif de stabilité des taux qui peut contredire son objectif d’inflation stable (<b>problème de Tinbergen</b>) ; risque inflationniste à moyen-long terme.</p>" +
                GR({ x: "Y", y: "i", c: [{ n: "IS", p: IS, k: "old" }, { n: "IS2", l: "IS’", p: IS2, k: "acc" }, { n: "LM", p: LM, k: "old" }, { n: "LM2", l: "LM’", p: LM2, k: "acc" }], e: [{ a: "IS", b: "LM", lx: "Y0", ly: "i0 = i2" }, { a: "IS2", b: "LM", n: "E1" }, { a: "IS2", b: "LM2", lx: "Y2", n: "E2", k: "acc" }] })
            }
          ]
        },
        {
          h: "SECTION III. ÉCONOMIE OUVERTE", pts: "3 Points",
          intro: "<p>La France (zone euro, changes flottants, capitaux parfaitement mobiles) décide d’augmenter ses dépenses publiques pour soutenir l’activité.</p>",
          items: [
            {
              q: "<p>1. Cette politique est-elle efficace à court terme ? Expliquez à l’aide d’un graphique précis et en écrivant votre raisonnement." + pt("1,5pt") + "</p>", z: .85,
              c: "<p>Modèle <b>Mundell-Fleming</b>, changes flottants.</p><ul><li>IS → droite : i monte <b>au-dessus de i*</b>.</li><li>Les capitaux <b>entrent</b>, attirés par ce taux : la monnaie s’<b>apprécie</b>.</li><li>Perte de compétitivité : les exportations nettes (X − M) baissent, <b>IS revient vers la gauche</b> jusqu’à i = i*.</li></ul><p>Conclusion : politique budgétaire <b>inefficace</b> en changes flottants (Y et i inchangés).</p>" +
                GR({ x: "Y", y: "i", c: [{ n: "IS", p: IS, k: "acc" }, { n: "IS2", l: "IS’", p: IS2, k: "old" }, { n: "LM", p: LM }, BP], e: [{ a: "IS", b: "LM", lx: "Y0", n: "E0", k: "acc" }, { a: "IS2", b: "LM", ly: "i &gt; i*", n: "E1" }], ar: [{ f: [62, 34], t: [46, 34] }] }, "IS’ revient en IS sous l’effet de l’appréciation.")
            },
            { q: "<p>2. Le résultat serait-il le même en changes fixes ?" + pt("1pt") + "</p>", z: .55, c: "<p>Non. Quand la monnaie tend à s’apprécier, la banque centrale doit défendre la parité : elle <b>augmente l’offre de monnaie</b>, LM → droite jusqu’à i = i*. Cette politique monétaire « subie » renforce la relance : la politique budgétaire est <b>très efficace</b> (forte hausse de Y, i = i*).</p>" + GR({ x: "Y", y: "i", c: [{ n: "IS", p: IS, k: "old" }, { n: "IS2", l: "IS’", p: IS2, k: "acc" }, { n: "LM", p: LM, k: "old" }, { n: "LM2", l: "LM’", p: LM2, k: "acc" }, BP], e: [{ a: "IS", b: "LM", lx: "Y0" }, { a: "IS2", b: "LM2", lx: "Y2", k: "acc" }] }) },
            { q: "<p>3. Expliquez l’expression « relance exportée ». Quelle conséquence sur le multiplicateur ?" + pt("0,5pt") + "</p>", z: .4, c: "<p>En économie ouverte, une partie du revenu supplémentaire distribué par la relance sert à acheter des <b>produits importés</b> : la demande profite aux producteurs étrangers plutôt qu’aux entreprises nationales. Le <b>multiplicateur est plus faible</b> qu’en économie fermée, l’effet sur la production et l’emploi nationaux aussi. Pour limiter cet effet : coordonner les relances entre pays (par exemple au niveau européen) ou cibler des dépenses à fort contenu local.</p>" }
          ]
        },
        {
          h: "SECTION IV. QUESTIONS DIVERSES", pts: "3 Points",
          items: [
            { q: "<p>1. Une crise économique fait reculer le PIB de 3 %. Selon la loi d’Okun, à quoi faut-il s’attendre pour l’emploi et le chômage ? Les limites habituelles de cette loi permettent-elles de nuancer votre prévision ?" + pt("1,5pt") + "</p>", z: .75, c: "<p>Loi d’Okun : sous un certain niveau de croissance, le chômage augmente. Avec un PIB en baisse, il faut s’attendre à des <b>destructions d’emplois</b> et à une <b>hausse du chômage</b>.</p><p>Nuances : la loi n’est vérifiée que si le <b>contenu en emplois</b> de la croissance est élevé et si l’<b>effet de participation</b> reste limité. En crise, les entreprises peuvent garder une partie de leurs salariés (baisse de la durée du travail, chômage partiel) : l’emploi baisse moins que la production. Inversement, des actifs découragés peuvent quitter le marché du travail : le chômage mesuré augmente moins que prévu.</p>" },
            { q: "<p>2. Tracez le marché du travail (offre et demande de travail) et placez un salaire minimum fixé au-dessus du salaire d’équilibre. Quelle conséquence ?" + pt("1pt") + "</p>", z: .7, c: GR({ x: "L (emploi)", y: "w/P", c: [{ n: "D", l: "Demande de travail", p: IS, dx: -60, dy: 14 }, { n: "O", l: "Offre de travail", p: LM, dx: -60, dy: -6 }, { n: "SM", l: "Salaire minimum", p: [[0, 65], [100, 65]], k: "acc", dx: -74, dy: -6 }], e: [{ a: "D", b: "O", n: "E" }, { a: "D", b: "SM", lx: "Ld", k: "acc" }, { a: "O", b: "SM", lx: "Ls", k: "acc" }], t: [{ x: 41, y: 70, s: "chômage", c: "zl", a: "middle" }] }) + "<p>Offre de travail <b>croissante</b> (travailleurs), demande <b>décroissante</b> (entreprises). Au salaire minimum, Ls &gt; Ld : excès d’offre de travail, c’est-à-dire du <b>chômage</b> (lecture classique : coût du travail trop élevé).</p>" },
            { q: "<p>3. Distinguez politiques passives et politiques actives du marché du travail, avec un exemple de chacune." + pt("0,5pt") + "</p>", z: .35, c: "<p><b>Passives</b> : atténuer les conséquences du chômage ou réduire l’offre de travail (indemnisation des chômeurs, préretraites). <b>Actives</b> : favoriser l’accès ou le retour à l’emploi (formation continue, aides à l’embauche, allègements de cotisations).</p>" }
          ]
        }
      ]
    };
  }

  /* =====================================================================
     SUJET 3 · Croissance, choc pétrolier (AD-AS), politique monétaire ouverte,
     Phillips-Friedman, marché du travail
     ===================================================================== */
  function S3() {
    const g = L();
    const ASL = [[0, 30], [60, 90]];
    return {
      id: "xm-eco-3",
      intro: "Sujet blanc n° 3 (2 h 30 conseillées, calculatrice non programmable). QCM de 20 questions puis cinq exercices sur 20 points. Écris sous chaque question, puis ouvre la correction à droite.",
      partB: "Exercices <small style=\"font-family:var(--f-body);font-size:15px;color:var(--muted);font-weight:500\">20 points</small>",
      qcm: [
        { q: "La « valeur sociale du travail » (VST) signifie que :", o: ["En emploi, les individus financent les systèmes sociaux par leurs cotisations et consomment", "Au chômage, ils pèsent sur les systèmes d’aides et contribuent moins à la consommation", "Il est préférable, au niveau national, d’avoir des individus en emploi plutôt qu’au chômage", "Un licenciement est une décision purement privée, sans effet sur la collectivité"], a: "ABC", e: "La VST rappelle que l’emploi a une valeur pour toute la société : une décision purement privée ignore ce coût collectif." },
        { q: "Le PIB nominal de 2023 vaut 1 000 et le PIB réel (base 2020) 800. Le déflateur de 2023 vaut :", o: ["80", "125", "1,25", "0,8"], a: "BC", e: "Déflateur = PIB nominal / PIB réel = 1,25, soit 125 si l’on multiplie par 100 : les deux approches sont acceptées." },
        { q: "Le PIB nominal augmente de 10 % entre deux années et le PIB réel est stable. Alors :", o: ["La hausse vient uniquement des prix", "Il y a eu 10 % de croissance économique", "Le déflateur a augmenté de 10 %", "Les quantités produites ont augmenté de 10 %"], a: "AC", e: "Volume inchangé : toute la hausse est un effet prix. La croissance économique se mesure sur le PIB réel." },
        { q: "L’IPC vaut 110 en 2024 et 115,5 en 2025 (base 2022 = 100). L’inflation de 2025 est de :", o: ["5 %", "15,5 %", "5,5 %", "10 %"], a: "A", e: "(115,5 − 110) / 110 = <b>5 %</b>. 15,5 % est l’inflation depuis l’année de base." },
        { q: "L’IDH :", o: ["Complète le PIB en tenant compte de la santé et de l’éducation", "Remplace la comptabilité nationale", "Est un indicateur purement monétaire", "Mesure l’inflation"], a: "A", e: "Il corrige une limite du PIB : celui-ci ne reflète ni le niveau d’éducation ni le niveau de santé." },
        { q: "Lesquels sont des chocs de demande ?", o: ["Une chute du pouvoir d’achat liée au renchérissement d’un bien indispensable", "La destruction d’usines par une catastrophe naturelle", "Une forte baisse de confiance des ménages qui réduisent leurs achats", "Un progrès technique majeur"], a: "AC", e: "A et C modifient la demande globale ; B et D touchent l’offre." },
        { q: "Politiques conjoncturelles et structurelles :", o: ["Les politiques conjoncturelles agissent sur la demande à court terme", "Les politiques structurelles agissent sur l’offre à moyen et long terme", "Une baisse du taux directeur est une politique structurelle", "Une privatisation est une politique conjoncturelle"], a: "AB", e: "Baisse du taux directeur = conjoncturelle (monétaire) ; privatisation = structurelle orientée vers le marché." },
        { q: "Les opérations d’open market consistent à :", o: ["Acheter ou vendre des titres pour fournir ou retirer des liquidités", "Prêter ou recevoir des dépôts à 24 h", "Imposer aux banques de déposer un pourcentage de leurs dépôts", "Fixer le taux des prêts accordés aux États"], a: "A", e: "B : facilités permanentes ; C : réserves obligatoires." },
        { q: "Limites de la politique monétaire :", o: ["Inefficace si l’investissement est peu sensible au taux d’intérêt", "Risque de financiarisation de l’économie", "Fuite des capitaux en économie ouverte", "Effet d’éviction"], a: "ABC", e: "L’effet d’éviction est une limite de la politique <b>budgétaire</b>." },
        { q: "En économie fermée, l’égalité S = I se démontre à partir de :", o: ["Y = C + I + G", "Y = C + S", "X = M", "MO = MD"], a: "A", e: "Y − C − G = I : l’épargne nationale est égale à l’investissement." },
        { q: "La « loi psychologique fondamentale » de Keynes dit que :", o: ["Quand le revenu augmente, la consommation augmente mais moins que le revenu", "La propension marginale à consommer est comprise entre 0 et 1", "La propension moyenne à consommer augmente avec le revenu", "Le taux d’intérêt détermine la consommation"], a: "AB", e: "La PMC <b>diminue</b> avec le revenu, et i n’influence pas significativement C selon Keynes." },
        { q: "Économie fermée : c = 0,8, impôts forfaitaires, investissement qui dépend du revenu (α = 0,1). Le gouvernement injecte 280 en dépenses publiques. Le revenu augmente de :", o: ["1 400", "2 800", "933", "560"], a: "B", e: "Impôts forfaitaires : K = 1 / (1 − c − α) = 1 / 0,1 = 10 ; ΔY = 10 × 280 = <b>2 800</b> (sans problème de confiance)." },
        { q: "La courbe IS est décroissante parce que :", o: ["Une hausse de i rend le crédit plus cher, réduit I donc Y", "Une hausse de Y augmente la demande de monnaie", "Une hausse de i réduit l’épargne", "Une hausse de Y augmente i"], a: "A", e: "Sens de lecture de IS : i → I → Y. B et D décrivent LM." },
        { q: "Une politique budgétaire expansive dans IS-LM :", o: ["Y ↑ et i ↑", "Y ↑ et i ↓", "Y ↓ et i ↑", "Y et i inchangés"], a: "A", e: "IS → droite : Y monte, la demande de monnaie aussi, donc i monte (d’où l’éviction)." },
        { q: "Politique de demande expansive, ajustement à moyen-long terme avec indexation parfaite des salaires :", o: ["Y revient à son niveau initial", "Les prix augmentent deux fois (AD puis AS)", "Y augmente durablement", "Les prix baissent"], a: "AB", e: "AD → droite (P ↑), puis salaires ↑, coûts ↑, AS → gauche jusqu’à Y initial : P monte encore." },
        { q: "Vision keynésienne de la courbe AS :", o: ["AS horizontale", "Sous-emploi des facteurs de production", "Une politique de demande augmente Y sans hausse des prix", "Plein emploi"], a: "ABC", e: "Capacités inutilisées : l’offre suit la demande sans hausse de coûts (très court terme)." },
        { q: "Changes fixes, politique budgétaire expansive :", o: ["Très efficace", "La banque centrale augmente la masse monétaire", "LM se déplace vers la droite", "Inefficace"], a: "ABC", e: "Pour empêcher l’appréciation, la banque centrale injecte de la monnaie : LM → droite, forte hausse de Y." },
        { q: "La courbe de Phillips (à court terme) :", o: ["Est une relation décroissante entre inflation et chômage", "Est une relation croissante", "Repose sur la myopie des salariés", "Est verticale"], a: "AC", e: "Inflation non anticipée → salaire réel ↓ → embauches ↑ → chômage ↓. Verticale = long terme selon Friedman." },
        { q: "Théorie accélératrice de l’inflation (Friedman) :", o: ["Pour maintenir le chômage bas, il faut une inflation toujours plus forte", "À long terme, la courbe de Phillips est verticale", "La relance réduit durablement le chômage", "Risque de stagflation"], a: "ABD", e: "Les agents anticipent l’inflation et réclament des hausses de w : l’effet sur le chômage n’est que temporaire." },
        { q: "Politiques passives du marché du travail :", o: ["Indemnisation des chômeurs", "Préretraites", "Formation continue", "Aides à l’embauche"], a: "AB", e: "C et D sont des politiques <b>actives</b> (favoriser l’accès ou le retour à l’emploi)." }
      ],
      sections: [
        {
          h: "SECTION I. PIB ET CROISSANCE", pts: "5 Points",
          intro: "<p>Un petit pays fictif (économie fermée) produit trois biens. L’année 2020 sert d’année de base.</p>" +
            '<div class="tbl xdata"><table><thead><tr><th></th><th colspan="2">BLÉ</th><th colspan="2">ACIER</th><th colspan="2">SERVICES INFORMATIQUES</th></tr><tr><th></th><th>Prix (€)</th><th>Quantité</th><th>Prix (€)</th><th>Quantité</th><th>Prix (€)</th><th>Quantité</th></tr></thead><tbody>' +
            "<tr><td><b>2020</b></td><td>2</td><td>500</td><td>10</td><td>200</td><td>50</td><td>40</td></tr><tr><td><b>2021</b></td><td>2</td><td>550</td><td>12</td><td>200</td><td>50</td><td>48</td></tr><tr><td><b>2022</b></td><td>3</td><td>500</td><td>15</td><td>180</td><td>60</td><td>50</td></tr></tbody></table></div>",
          items: [
            { q: "<p>1. Calculez le PIB nominal, le PIB réel et le déflateur de chaque année." + pt("1,5pt") + "</p>", z: .65, c: tbl("<tr><th></th><th>PIB nominal</th><th>PIB réel</th><th>Déflateur</th></tr>", [["2020", "2×500 + 10×200 + 50×40 = <b>5 000</b>", "<b>5 000</b>", "<b>100</b>"], ["2021", "2×550 + 12×200 + 50×48 = <b>5 900</b>", "2×550 + 10×200 + 50×48 = <b>5 500</b>", "5 900 / 5 500 × 100 = <b>107,27</b>"], ["2022", "3×500 + 15×180 + 60×50 = <b>7 200</b>", "2×500 + 10×180 + 50×50 = <b>5 300</b>", "7 200 / 5 300 × 100 = <b>135,85</b>"]]) },
            { q: "<p>2. Calculez, pour 2021 et 2022, le taux de croissance du PIB nominal, le taux de croissance économique (PIB réel) et le taux d’inflation (déflateur)." + pt("1,5pt") + "</p>", z: .55, c: tbl("<tr><th></th><th>PIB nominal</th><th>PIB réel</th><th>Inflation</th></tr>", [["2021 / 2020", "(5 900 − 5 000) / 5 000 = <b>+18 %</b>", "(5 500 − 5 000) / 5 000 = <b>+10 %</b>", "(107,27 − 100) / 100 = <b>+7,27 %</b>"], ["2022 / 2021", "(7 200 − 5 900) / 5 900 = <b>+22,03 %</b>", "(5 300 − 5 500) / 5 500 = <b>−3,64 %</b>", "(135,85 − 107,27) / 107,27 = <b>+26,64 %</b>"]]) + "<p>Contrôle : 1,10 × 1,0727 = 1,18 et 0,9636 × 1,2664 = 1,2203.</p>" },
            { q: "<p>3. Un journaliste écrit : « En 2022, le PIB a bondi de 22 % : l’économie est en pleine expansion ». Qu’en pensez-vous ? Situez 2022 dans le cycle économique." + pt("1pt") + "</p>", z: .5, c: "<p>Faux. Les +22 % concernent le PIB <b>nominal</b> : ils viennent entièrement des prix (+26,64 %). En volume, la production <b>recule de 3,64 %</b>. Après l’expansion de 2021 (+10 %), 2022 marque un <b>retournement</b> : ralentissement pouvant conduire à une récession, avec en plus une forte inflation.</p>" },
            { q: "<p>4. Le PIB est-il un bon indicateur du bien-être ? Donnez deux limites et un indicateur complémentaire." + pt("1pt") + "</p>", z: .45, c: "<p>Non, pas à lui seul. C’est un indicateur <b>monétaire</b> qui ne mesure que la richesse produite. Limites (deux suffisent) : il ne dit rien de la <b>répartition</b> des revenus ; il ignore l’éducation et la santé ; il ne retire pas les <b>externalités négatives</b> (pollution) ; il ignore l’économie souterraine et les activités non marchandes (travail domestique). Indicateur complémentaire : l’<b>IDH</b>.</p>" }
          ]
        },
        {
          h: "SECTION II. CHOC PÉTROLIER ET POLITIQUES À MOYEN-LONG TERME", pts: "6 Points",
          intro: "<p>On considère une économie fermée à moyen-long terme. Le prix de l’énergie, utilisée par toutes les entreprises, flambe brutalement.</p>",
          items: [
            { q: "<p>1. S’agit-il d’un choc d’offre ou d’un choc de demande ? Justifiez." + pt("0,5pt") + "</p>", z: .25, c: "<p>Choc d’<b>offre</b> (négatif) : il augmente les <b>coûts de production</b> de toutes les entreprises. C’est un événement exogène non recherché.</p>" },
            { q: "<p>2. Analysez graphiquement ses effets dans le modèle AD-AS. Comment appelle-t-on la situation obtenue ?" + pt("1,5pt") + "</p>", z: .8, c: GR({ x: "Y (volume)", y: "P", c: [{ n: "AD", p: IS }, { n: "AS", p: LM, k: "old" }, { n: "AS2", l: "AS’", p: ASL, k: "acc" }], e: [{ a: "AD", b: "AS", lx: "Y0", ly: "P0", n: "E0" }, { a: "AD", b: "AS2", lx: "Y1", ly: "P1", lxo: 26, n: "E1", k: "acc" }], ar: [{ f: [62, 76], t: [50, 76] }] }) + "<p>Hausse des coûts → les firmes réduisent leur offre : <b>AS se déplace vers la gauche</b>. Nouvel équilibre E1 : <b>Y baisse et P augmente</b>. Récession et inflation en même temps : c’est une situation de <b>stagflation</b>.</p>" },
            {
              q: "<p>3. Pour soutenir l’activité, l’État augmente ses dépenses publiques. Analysez les effets de cette mesure en suivant les trois étapes de la méthode (court terme, traduction à moyen-long terme, ajustement), en distinguant indexation parfaite et imparfaite des salaires. Est-elle efficace ?" + pt("2,5pts") + "</p>", z: 1.35,
              c: "<ol><li><b>CT, IS-LM</b> : IS → droite ; Y ↑ et i ↑ (effet d’éviction), prix fixes.</li><li><b>Traduction dans AD-AS</b> : IS à droite ⇒ <b>AD à droite</b> ; Y remonte mais <b>P augmente encore</b>.</li><li><b>Ajustement</b> : la hausse de P réduit le salaire réel w/P ; les salariés obtiennent des hausses de w, les coûts montent, <b>AS repart vers la gauche</b>.<ul><li>Indexation <b>parfaite</b> : Y revient à son niveau d’avant la relance, P monte une nouvelle fois.</li><li>Indexation <b>imparfaite</b> : Y reste un peu au-dessus, hausse de P plus modérée.</li></ul></li></ol>" +
                GR({ x: "Y (volume)", y: "P", c: [{ n: "AD", p: IS, k: "old" }, { n: "AD2", l: "AD’", p: IS2, k: "acc" }, { n: "AS2", l: "AS’", p: ASL }], e: [{ a: "AD", b: "AS2", lx: "Y1", ly: "P1", lxo: 26 }, { a: "AD2", b: "AS2", lx: "Y2", ly: "P2", k: "acc" }] }, "Étape 2 : la relance compense la baisse de Y au prix d’une inflation plus forte.") +
                "<p>Conclusion : la relance de demande soutient Y à court terme mais, face à un choc d’offre, elle <b>aggrave l’inflation</b> et perd son efficacité à moyen-long terme.</p>"
            },
            { q: "<p>4. Les économistes classiques jugent cette réponse inadaptée. Pourquoi ? Quelle forme donnent-ils à la courbe AS ? Que proposent-ils ? Donnez un exemple de politique structurelle orientée vers le marché et un exemple de politique structurelle interventionniste." + pt("1pt") + "</p>", z: .55, c: "<p>Pour les classiques, l’économie est au <b>plein emploi</b> : <b>AS est verticale</b>. Une politique de demande déplace AD sans effet sur Y et ne crée que de l’<b>inflation</b>. Ils préconisent des <b>politiques d’offre</b> pour déplacer AS vers la droite : orientées vers le marché (flexibilisation du marché du travail, déréglementation, privatisation, réforme fiscale) ; interventionnistes (investissement dans les infrastructures, l’éducation, la R&amp;D).</p>" },
            { q: "<p>5. Si la hausse des dépenses publiques était financée par création monétaire, l’effet sur les prix serait-il plus fort ou plus faible ? Pourquoi ?" + pt("0,5pt") + "</p>", z: .3, c: "<p><b>Plus fort.</b> IS et LM se déplacent toutes deux vers la droite : pas de hausse de i, donc pas d’éviction, et <b>AD se déplace davantage</b>. À moyen-long terme, l’ajustement de AS fait surtout monter les prix : risque inflationniste plus important.</p>" }
          ]
        },
        {
          h: "SECTION III. POLITIQUE MONÉTAIRE EN ÉCONOMIE OUVERTE", pts: "3 Points",
          items: [
            { q: "<p>1. Citez trois moyens par lesquels une banque centrale peut mener une politique monétaire expansive." + pt("0,75pt") + "</p>", z: .3, c: "<p>Baisser le <b>taux directeur</b> ; acheter des titres (<b>opérations d’open market</b>) ; baisser le taux des <b>réserves obligatoires</b> ; fournir des liquidités par les <b>facilités permanentes</b>.</p>" },
            {
              q: "<p>2. La BCE baisse son taux directeur. Analysez les effets à court terme pour la zone euro (changes flottants, capitaux parfaitement mobiles) avec un graphique précis. La politique est-elle efficace ?" + pt("1,5pt") + "</p>", z: .85,
              c: GR({ x: "Y", y: "i", c: [{ n: "IS", p: IS, k: "old" }, { n: "IS2", l: "IS’", p: IS2, k: "acc" }, { n: "LM", p: LM, k: "old" }, { n: "LM2", l: "LM’", p: LM2, k: "acc" }, BP], e: [{ a: "IS", b: "LM", lx: "Y0", n: "A" }, { a: "IS", b: "LM2", ly: "i &lt; i*", lyo: 10, n: "B" }, { a: "IS2", b: "LM2", lx: "Y2", n: "C", k: "acc" }] }) +
                "<ul><li>LM → droite : i passe <b>sous i*</b> (A → B).</li><li>Les capitaux <b>sortent</b>, la monnaie se <b>déprécie</b>.</li><li>Gain de compétitivité : X − M augmentent, <b>IS → droite</b> jusqu’à i = i* (B → C).</li></ul><p>Politique <b>très efficace</b> en changes flottants : forte hausse de Y, i = i* à l’équilibre final.</p>"
            },
            { q: "<p>3. Même en économie fermée, une politique monétaire expansive peut rester sans effet. Donnez deux raisons." + pt("0,75pt") + "</p>", z: .35, c: "<p>Investissement <b>peu sensible</b> au taux d’intérêt ; <b>trappe à liquidité</b> (par manque de confiance, la monnaie injectée est conservée au lieu d’être dépensée) ; <b>financiarisation</b> (l’argent reste dans la sphère financière au lieu d’aller vers l’économie réelle).</p>" }
          ]
        },
        {
          h: "SECTION IV. INFLATION ET CHÔMAGE", pts: "3 Points",
          intro: "<p>Le taux de chômage d’un pays atteint 9 %. Le gouvernement veut le ramener durablement à 6 % par des politiques de relance successives.</p>",
          items: [
            { q: "<p>1. Sur quelle relation s’appuie-t-il ? Tracez-la et expliquez le mécanisme qui permet de réduire le chômage." + pt("1pt") + "</p>", z: .7, c: GR({ x: "u (chômage)", y: "π", c: [{ n: "C1", l: "Courbe de Phillips", p: phil(0), lp: "start", dx: 6, dy: 6 }], e: [{ pt: [45, 22.65], n: "A", lx: "9 %" }, { pt: [28, 40], n: "B", lx: "6 %", k: "acc" }], ar: [{ f: [43, 25.5], t: [30.5, 37] }] }) + "<p><b>Courbe de Phillips</b> : relation décroissante entre inflation et chômage. La relance fait monter les prix plus vite que les salaires : le <b>salaire réel w/P baisse</b>, le coût réel du travail diminue, les entreprises embauchent. Le mécanisme repose sur la <b>myopie des salariés</b> (inflation non anticipée).</p>" },
            { q: "<p>2. Selon Friedman, que va-t-il se passer après plusieurs relances ? Nommez la théorie, tracez la courbe de Phillips de long terme et nommez la situation à laquelle on risque d’aboutir." + pt("1,5pt") + "</p>", z: .85, c: GR({ x: "u (chômage)", y: "π", c: [{ n: "C1", l: "CP1", p: phil(0), k: "old", dx: -30, dy: -6 }, { n: "C2", l: "CP2", p: phil(18), k: "old", dx: -30, dy: -6 }, { n: "LT", l: "CP de long terme", p: [[45, 5], [45, 95]], k: "acc", dx: 4, dy: 14 }], e: [{ pt: [45, 22.65], n: "A", lx: "u0 = 9 %" }, { pt: [45, 40.65], n: "C", k: "acc" }] }) + "<p>Les agents ne restent pas myopes : ils <b>anticipent l’inflation</b> et réclament des hausses de salaires nominaux. Le salaire réel remonte, l’effet sur l’emploi disparaît et le chômage revient à 9 % avec une inflation plus forte. Pour le faire baisser à nouveau, il faut une inflation toujours plus forte que celle anticipée : <b>théorie accélératrice de l’inflation</b>. À long terme, la courbe de Phillips est <b>verticale</b> ; on risque la <b>stagflation</b>.</p>" },
            { q: "<p>3. Quelle politique serait plus adaptée pour réduire durablement le chômage ?" + pt("0,5pt") + "</p>", z: .25, c: "<p>Des <b>politiques d’offre</b> (structurelles), qui réduisent par exemple les coûts de production et agissent sur le niveau de chômage de long terme, complétées par des <b>politiques actives</b> du marché du travail (formation, aides à l’embauche).</p>" }
          ]
        },
        {
          h: "SECTION V. MARCHÉ DU TRAVAIL", pts: "3 Points",
          intro: "<p>Dans un pays, la population en âge de travailler compte 50 millions de personnes. Le taux d’activité est de 72 % et le taux de chômage de 7,5 %.</p>",
          items: [
            { q: "<p>1. Calculez la population active, le nombre de chômeurs et le nombre d’actifs occupés." + pt("1pt") + "</p>", z: .4, c: ans("Population active = 72 % × 50 = <b>36 millions</b><br>Chômeurs = 7,5 % × 36 = <b>2,7 millions</b><br>Actifs occupés = 36 − 2,7 = <b>33,3 millions</b>") },
            { q: "<p>2. L’année suivante, 500 000 emplois sont créés : 200 000 d’entre eux sont occupés par des personnes qui n’étaient pas actives (étudiants, retraités), les autres par des chômeurs. La population en âge de travailler ne change pas. Calculez les nouveaux taux d’activité et de chômage. Quelle limite de la loi d’Okun ce cas illustre-t-il ?" + pt("1pt") + "</p>", z: .55, c: ans("Actifs occupés : 33,3 + 0,5 = 33,8 M · Chômeurs : 2,7 − 0,3 = 2,4 M<br>Population active : 36 + 0,2 = 36,2 M<br>Taux d’activité = 36,2 / 50 = <b>72,4 %</b><br>Taux de chômage = 2,4 / 36,2 = <b>6,63 %</b>") + "<p>Le chômage ne baisse que de 300 000 pour 500 000 emplois créés : c’est l’<b>effet de participation</b> (de nouveaux arrivants occupent une partie des emplois).</p>" },
            { q: "<p>3. Un marché régional du travail compte deux secteurs. Dans le secteur A, un syndicat obtient un salaire supérieur au salaire du marché. Tracez les conséquences sur le secteur A puis sur le secteur B, non syndiqué." + pt("1pt") + "</p>", z: .8, c: GR({ x: "L (secteur A)", y: "w/P", c: [{ n: "D", l: "Demande", p: IS, dx: -40, dy: 14 }, { n: "O", l: "Offre", p: LM, dx: -36, dy: -6 }, { n: "SY", l: "Salaire syndical", p: [[0, 65], [100, 65]], k: "acc", dx: -70, dy: -6 }], e: [{ a: "D", b: "O", n: "E" }, { a: "D", b: "SY", lx: "L1", k: "acc" }, { a: "O", b: "SY", k: "acc" }], t: [{ x: 41, y: 70, s: "exclus", c: "zl", a: "middle" }] }) + GR({ x: "L (secteur B)", y: "w/P", c: [{ n: "D", l: "Demande", p: IS, dx: -40, dy: 14 }, { n: "O", l: "Offre", p: LM, k: "old", dx: -36, dy: -6 }, { n: "O2", l: "Offre’", p: LM2, k: "acc", dx: -36, dy: -6 }], e: [{ a: "D", b: "O", lx: "L0", ly: "w0" }, { a: "D", b: "O2", lx: "L2", ly: "w2", lyo: 10, k: "acc" }], ar: [{ f: [40, 72], t: [58, 72] }] }) + "<p><b>Secteur A</b> : salaire au-dessus de l’équilibre, l’emploi baisse (L1) : des travailleurs sont exclus. <b>Secteur B</b> : ils viennent y chercher du travail, l’<b>offre de travail se déplace à droite</b> : le salaire baisse (w2) et l’emploi augmente (L2).</p>" }
          ]
        }
      ]
    };
  }

  const BUILD = { "xm-eco-1": S1, "xm-eco-2": S2, "xm-eco-3": S3 };
  window.XMECO = { fiche: id => fiche(BUILD[id]()) };
})();
