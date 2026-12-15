/* Annonces, calendrier, tickets et centre admin.
   Les données vivent dans Firestore (collections announcements, events, tickets)
   et arrivent en temps réel : l'admin publie, tout le monde voit sans republier le site.
   Utilise les globales du script principal : main, S, esc, M, buildSide. */
(function () {
  const D = { ann: [], ev: [], tk: [], mine: [], ics: [], st: { ann: "loading", ev: "loading", tk: "loading" },
    ag: { st: "off", ok: false, url: "", icsSt: "", icsAt: 0, icsErr: "" } };   /* agenda perso : Ultra et admin */
  const TYPES = { exam: "Examen", rendu: "Rendu / devoir", cours: "Cours / TD", info: "Info" };
  const MTYPES = { revision: "Révision", exam: "Examen", rendu: "Rendu / devoir", cours: "Cours / TD", info: "Info" };
  const SRC = { ics: "Outlook", perso: "Perso", sam: "Ajouté par SAM" };
  /* Module agenda : vit dans SAiM (même origine), partagé avec SAM */
  const SAIM = /(^|\.)github\.io$|^(localhost|127\.0\.0\.1)$/.test(location.hostname) ? new URL("../SAiM/", location.href).href : "https://mart123z.github.io/SAiM/";
  const ABOS = "https://mart123z.github.io/SAM/abonnements.html";
  let AG = null;
  const CATS = ["Problème technique", "Erreur dans une fiche", "Suggestion", "Autre"];
  const MOIS = ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"];
  const JOURS = ["lun", "mar", "mer", "jeu", "ven", "sam", "dim"];
  const ICON = {
    annonces: '<svg viewBox="0 0 24 24"><path d="M3 11v2a1 1 0 0 0 1 1h2l5 4V6L6 10H4a1 1 0 0 0-1 1z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"/></svg>',
    calendrier: '<svg viewBox="0 0 24 24"><rect x="3.5" y="5" width="17" height="15" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/></svg>',
    rappels: '<svg viewBox="0 0 24 24"><circle cx="5.5" cy="7" r="1.6"/><circle cx="5.5" cy="12" r="1.6"/><circle cx="5.5" cy="17" r="1.6"/><path d="M10 7h10M10 12h10M10 17h7"/></svg>',
    tickets: '<svg viewBox="0 0 24 24"><path d="M4 7a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v2a2.5 2.5 0 0 0 0 5v2a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-2a2.5 2.5 0 0 0 0-5z"/><path d="M14 5v14" stroke-dasharray="2 2"/></svg>',
    admin: '<svg viewBox="0 0 24 24"><path d="M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6z"/><path d="M9 12l2 2 4-4"/></svg>'
  };
  let view = null, LIVE = [];
  let calMonth = null, calSel = null, tkFilter = "ouvert";
  let edAnn = null, edEv = null;            // id en cours de modification (admin)

  /* ---------- Outils ---------- */
  const pad = n => String(n).padStart(2, "0");
  const ymd = d => d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate());
  const today = () => ymd(new Date());
  const parse = s => { const [y, m, d] = s.split("-").map(Number); return new Date(y, m - 1, d); };
  const fmtDay = (s, o) => parse(s).toLocaleDateString("fr-FR", o || { weekday: "long", day: "numeric", month: "long" });
  const fmtTs = t => t ? new Date(t).toLocaleDateString("fr-FR", { day: "numeric", month: "long" }) + " à " + new Date(t).toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" }) : "";
  const txt = s => esc(s || "").replace(/(https?:\/\/[^\s<]+)/g, '<a href="$1" target="_blank" rel="noopener noreferrer">$1</a>').replace(/\n/g, "<br>");
  const courseName = id => { const c = M.courses.find(x => x.id === id); return c ? c.short : ""; };
  const isAdmin = () => !!(window.FB && (FB.isAdmin || FB.isMod));   /* admin ou modérateur (rôle donné depuis le panel admin) */
  const annSorted = () => D.ann.slice().sort((a, b) => (!!b.pinned - !!a.pinned) || (b.ts || 0) - (a.ts || 0));
  const byTime = (a, b) => (a.date + (a.time || "")).localeCompare(b.date + (b.time || ""));
  const pubSorted = () => D.ev.slice().sort(byTime);
  /* Calendrier affiché : dates de l'admin + (Ultra) cours Outlook, dates perso et dates ajoutées par SAM */
  const evSorted = () => (D.ag.ok ? D.ev.concat(D.ics, D.mine) : D.ev).slice().sort(byTime);
  const evOn = d => evSorted().filter(e => e.date === d || (e.endDate && e.date < d && d <= e.endDate));
  const upcoming = n => evSorted().filter(e => e.date >= today()).slice(0, n);
  const unseen = () => { const s = S.get("hub-ann-seen", 0) || 0; return D.ann.filter(a => (a.ts || 0) > s).length; };
  const openTk = () => D.tk.filter(t => t.status !== "traite").length;
  function errMsg(e) { return e && e.code === "permission-denied" ? "Refusé par Firebase : les règles Firestore ne sont pas à jour (voir regles-firestore.txt)." : "Erreur : " + ((e && (e.code || e.message)) || "inconnue"); }
  function stateBox(k, empty) {
    if (D.st[k] === "loading") return '<p class="x-empty">Chargement…</p>';
    if (D.st[k] === "denied") return '<p class="x-empty">Cette rubrique n’est pas encore activée.</p>';
    if (D.st[k] === "error") return '<p class="x-empty">Impossible de charger pour le moment.</p>';
    return '<p class="x-empty">' + empty + '</p>';
  }
  function live(id, deps, fn) { LIVE.push({ id, deps, fn }); return '<div id="' + id + '">' + fn() + "</div>"; }
  function refresh(k) {
    if (view === "annonces" && k === "ann") S.set("hub-ann-seen", Date.now());
    LIVE.forEach(l => { if (l.deps.includes(k)) { const el = document.getElementById(l.id); if (el) l.fn(el); } });
    updateNav();
  }
  /* fn(el) re-rend dans el ; fn() renvoie le HTML initial */
  function part(render, keep) {
    return el => {
      if (!el) return render();
      const drafts = keep ? keep(el) : null;
      el.innerHTML = render();
      if (drafts) drafts(el);
    };
  }

  /* ---------- Navigation ---------- */
  const NAV = [["annonces", "Annonces"], ["calendrier", "Calendrier"], ["rappels", "Rappels"], ["tickets", "Tickets"]];
  const ULTRA_NAV = { calendrier: "Agenda Outlook et dates perso avec Ultra", rappels: "Réservé à l’abonnement Ultra" };
  const pill = k => ULTRA_NAV[k] ? '<span class="xultra" title="' + ULTRA_NAV[k] + '">Ultra</span>' : "";
  function badge(key) {
    const n = key === "annonces" ? unseen() : key === "admin" ? openTk() : 0;
    return '<span class="xbadge" data-badge="' + key + '"' + (n ? "" : " hidden") + ">" + n + "</span>";
  }
  function navLinks(cur) {
    const items = NAV.concat(isAdmin() ? [["admin", "Centre admin"]] : []);
    return '<div class="xnav">' + items.map(([k, l]) => '<a class="homelink xlink' + (k === "admin" ? " xadmin" : "") + '" href="#' + k + '"' + (cur === k ? ' aria-current="page"' : "") + ">" + '<span class="xi">' + ICON[k] + "</span>" + l + pill(k) + badge(k) + "</a>").join("") + "</div>";
  }
  function updateNav() {
    document.querySelectorAll("[data-badge]").forEach(b => {
      const n = b.dataset.badge === "annonces" ? unseen() : b.dataset.badge === "admin" ? openTk() : 0;
      b.textContent = n; b.hidden = !n;
    });
  }
  function opts(cur) {
    return NAV.concat(isAdmin() ? [["admin", "Centre admin"]] : []).map(([k, l]) => '<option value="' + k + '"' + (cur === k ? " selected" : "") + ">" + l + "</option>").join("");
  }
  function page(id, title, html) {
    document.documentElement.dataset.course = "home";
    document.title = title + " · Admifreeble";
    main.innerHTML = '<div class="xpage">' + html + "</div>";
    buildSide(id);
    window.scrollTo(0, 0);
  }

  /* ---------- Rendus communs ---------- */
  function annCard(a, full) {
    return '<article class="ann' + (a.important ? " imp" : "") + '"><header>' +
      (a.pinned ? '<span class="tag pin">Épinglé</span>' : "") + (a.important ? '<span class="tag impt">Important</span>' : "") +
      "<h3>" + esc(a.title) + '</h3><time>' + fmtTs(a.ts) + "</time></header>" +
      (a.body ? '<div class="ann-b' + (full ? "" : " clamp") + '">' + txt(a.body) + "</div>" : "") + "</article>";
  }
  const cls = e => "t-" + (e.type || "info") + (e.src && SRC[e.src] ? " s-" + e.src : "");
  function evItem(e, withDay, del) {
    const time = e.time ? e.time + (e.end ? "–" + e.end : "") : "";
    const meta = [e.src === "ics" ? "" : MTYPES[e.type] || "Info", courseName(e.course), time, e.loc, SRC[e.src]].filter(Boolean).join(" · ");
    const range = e.endDate && e.endDate > e.date ? " → " + fmtDay(e.endDate, { day: "numeric", month: "short" }) : "";
    return '<li class="evi ' + cls(e) + '">' + (withDay ? '<span class="evd">' + fmtDay(e.date, { weekday: "short", day: "numeric", month: "short" }) + "</span>" : "") +
      '<div><b>' + esc(e.title) + '</b><span class="evm">' + esc(meta + range) + "</span>" + (e.note ? '<p>' + txt(e.note) + "</p>" : "") + chLinks(e) + "</div>" +
      (del && e.id && (e.src === "perso" || e.src === "sam") ? '<button type="button" class="btn ghost ev-x" data-mine-del="' + esc(e.id) + '" aria-label="Supprimer « ' + esc(e.title) + ' »">Supprimer</button>' : "") + "</li>";
  }
  function grid(y, m, compact) {
    const first = new Date(y, m, 1), days = new Date(y, m + 1, 0).getDate(), off = (first.getDay() + 6) % 7, t = today();
    let h = '<div class="cal' + (compact ? " compact" : "") + '"><div class="cal-g">' + JOURS.map(j => '<span class="cal-w">' + j + "</span>").join("");
    for (let i = 0; i < off; i++) h += '<span class="cal-x"></span>';
    for (let d = 1; d <= days; d++) {
      const ds = y + "-" + pad(m + 1) + "-" + pad(d), evs = evOn(ds);
      h += '<button type="button" class="cal-d' + (ds === t ? " today" : "") + (ds === calSel && !compact ? " sel" : "") + (evs.length ? " has" : "") + (ds < t ? " past" : "") + '" data-d="' + ds + '" aria-label="' + fmtDay(ds) + (evs.length ? ", " + evs.length + " évènement" + (evs.length > 1 ? "s" : "") : "") + '"><span class="n">' + d + "</span>" +
        (compact ? '<span class="dots">' + evs.slice(0, 3).map(e => '<i class="' + cls(e) + '"></i>').join("") + "</span>"
                 : evs.slice(0, 3).map(e => '<span class="chip ' + cls(e) + '">' + (e.time && e.src === "ics" ? '<small>' + e.time + "</small> " : "") + esc(e.title) + "</span>").join("") + (evs.length > 3 ? '<span class="more">+' + (evs.length - 3) + "</span>" : "")) +
        "</button>";
    }
    return h + "</div></div>";
  }
  const legend = () => '<p class="cal-leg">' + Object.entries(TYPES).map(([k, l]) => '<span><i class="t-' + k + '"></i>' + l + "</span>").join("") +
    (D.ag.ok ? [["ics", "Mes cours Outlook"], ["perso", "Mes dates"], ["sam", "Ajouté par SAM"]].map(([k, l]) => '<span><i class="s-' + k + '"></i>' + l + "</span>").join("") : "") + "</p>";

  /* ---------- Accueil : annonces récentes + mois en cours ---------- */
  function home() {
    const now = new Date();
    const annF = part(() => {
      if (D.st.ann !== "ok" || !D.ann.length) return stateBox("ann", "Aucune annonce pour l’instant.");
      return annSorted().slice(0, 3).map(a => annCard(a, false)).join("") + '<a class="xmore" href="#annonces">Toutes les annonces →</a>';
    });
    const calF = part(() => grid(now.getFullYear(), now.getMonth(), true) +
      (D.st.ev === "ok" ? (upcoming(3).length ? '<ul class="evl">' + upcoming(3).map(e => evItem(e, true)).join("") + "</ul>" : '<p class="x-empty">Aucune date à venir.</p>') : stateBox("ev", "")) +
      '<a class="xmore" href="#calendrier">Voir le calendrier →</a>');
    return '<section class="xhome"><div class="xcard"><h2>Annonces' + badge("annonces") + "</h2>" + live("xh-ann", ["ann"], annF) + "</div>" +
      '<div class="xcard"><h2>' + MOIS[now.getMonth()].replace(/^./, c => c.toUpperCase()) + " " + now.getFullYear() + "</h2>" + live("xh-cal", ["ev", "ag"], calF) + "</div></section>";
  }

  /* ---------- Pages ---------- */
  function pAnnonces() {
    S.set("hub-ann-seen", Date.now());
    const f = part(() => D.st.ann === "ok" && D.ann.length ? annSorted().map(a => annCard(a, true)).join("") : stateBox("ann", "Aucune annonce pour l’instant."));
    page("annonces", "Annonces", '<div class="eyebrow">Révisions</div><h1>Annonces</h1><p class="lede">Les infos importantes de la promo, mises à jour en direct.</p>' + live("xp-ann", ["ann"], f));
    setTimeout(() => S.set("hub-ann-seen", Date.now()), 0);
  }
  /* ---------- Calendrier : vue Mois (grille), Semaine ou Jour (blocs heure par heure, comme le calendrier d'Apple) ---------- */
  const MODES = [["mois", "Mois"], ["semaine", "Semaine"], ["jour", "Jour"]];
  let calMode = (() => { try { const m = S.get("hub-cal-mode", "mois"); return MODES.some(x => x[0] === m) ? m : "mois"; } catch (e) { return "mois"; } })();
  let calAnchor = null;                                     /* jour de référence des vues Semaine et Jour */
  const addD = (s, k) => { const d = parse(s); d.setDate(d.getDate() + k); return ymd(d); };
  const monday = s => { const d = parse(s); d.setDate(d.getDate() - ((d.getDay() + 6) % 7)); return ymd(d); };
  const mins = t => { const m = /^(\d{2}):(\d{2})$/.exec(t || ""); return m ? +m[1] * 60 + +m[2] : null; };
  function chLinks(e) {
    const list = (e.chs || []).map(id => (typeof ALL !== "undefined" ? ALL : []).find(x => x.ch.id === id)).filter(Boolean);
    if (!list.length) return "";
    return '<span class="ev-chs">' + list.map(x => '<a href="#' + x.ch.id + '" style="--cc:var(--c-' + x.c.accent + ')"><b>' + esc(x.c.short) + "</b> " + esc(x.ch.label) + " · " + esc(x.ch.title) + "</a>").join("") + "</span>";
  }
  function dayPanel() {
    if (!calSel) return "";
    const evs = evOn(calSel);
    return '<div class="cal-day"><h3>' + fmtDay(calSel).replace(/^./, c => c.toUpperCase()) + '</h3>' + (evs.length ? '<ul class="evl">' + evs.map(e => evItem(e, false, true)).join("") + "</ul>" : '<p class="x-empty">Rien de prévu ce jour-là.</p>') + "</div>";
  }
  /* Blocs horaires : une colonne par jour, les événements qui se chevauchent se partagent la largeur */
  function timeGrid(days) {
    const PX = 0.8, t = today();
    const per = days.map(d => evOn(d));
    const timed = per.map(l => l.filter(e => mins(e.time) != null && !(e.endDate && e.endDate > e.date)));
    const allDay = per.map(l => l.filter(e => mins(e.time) == null || (e.endDate && e.endDate > e.date)));
    let h0 = 7, h1 = 21;
    timed.flat().forEach(e => { const a = mins(e.time), b = mins(e.end) || a + 60; h0 = Math.min(h0, Math.floor(a / 60)); h1 = Math.max(h1, Math.ceil(Math.min(b, 1440) / 60)); });
    const H = (h1 - h0) * 60 * PX;
    const cols = timed.map((l, i) => {
      const ev = l.map(e => { const a = mins(e.time), b = Math.max(mins(e.end) || a + 60, a + 15); return { e, a, b }; }).sort((x, y) => x.a - y.a || y.b - x.b);
      let group = [], end = -1; const out = [];
      const flush = () => { const lanes = []; group.forEach(g => { let k = lanes.findIndex(z => z <= g.a); if (k < 0) { k = lanes.length; lanes.push(0); } lanes[k] = g.b; g.k = k; }); group.forEach(g => { g.n = lanes.length; out.push(g); }); group = []; };
      ev.forEach(g => { if (g.a >= end && group.length) flush(); group.push(g); end = Math.max(end, g.b); });
      if (group.length) flush();
      const now = days[i] === t ? (() => { const d = new Date(), m = d.getHours() * 60 + d.getMinutes(); return m >= h0 * 60 && m <= h1 * 60 ? '<i class="tg-now" style="top:' + ((m - h0 * 60) * PX) + 'px"></i>' : ""; })() : "";
      return '<div class="tg-col' + (days[i] === t ? " today" : "") + (days[i] === calSel ? " sel" : "") + '" data-d="' + days[i] + '">' + now + out.map(g => {
        const e = g.e, top = (g.a - h0 * 60) * PX, hh = Math.max((g.b - g.a) * PX, 18);
        return '<button type="button" class="tg-ev ' + cls(e) + (hh < 34 ? " short" : "") + '" data-d="' + days[i] + '" style="top:' + top + "px;height:" + hh + "px;left:calc(" + (g.k * 100 / g.n) + "% + 2px);width:calc(" + (100 / g.n) + '% - 4px)" title="' + esc(e.time + (e.end ? "–" + e.end : "") + " " + e.title + (e.loc ? " · " + e.loc : "")) + '">' +
          '<small>' + e.time + (e.end ? "–" + e.end : "") + "</small><b>" + esc(e.title) + "</b>" + (e.loc && hh >= 50 ? "<span>" + esc(e.loc) + "</span>" : "") + "</button>";
      }).join("") + "</div>";
    }).join("");
    const hours = []; for (let h = h0; h < h1; h++) hours.push('<span style="top:' + ((h - h0) * 60 * PX) + 'px">' + pad(h) + ":00</span>");
    const head = days.map(d => '<button type="button" class="tg-dh' + (d === t ? " today" : "") + '" data-day="' + d + '"><small>' + fmtDay(d, { weekday: "short" }) + "</small><b>" + parse(d).getDate() + "</b></button>").join("");
    const hasAll = allDay.some(l => l.length);
    const all = hasAll ? '<div class="tg-all"><span class="tg-al">Journée</span>' + allDay.map((l, i) => '<div>' + l.map(e => '<button type="button" class="chip ' + cls(e) + '" data-d="' + days[i] + '">' + esc(e.title) + "</button>").join("") + "</div>").join("") + "</div>" : "";
    return '<div class="tg' + (days.length === 1 ? " one" : "") + '" style="--n:' + days.length + '"><div class="tg-head"><span></span>' + head + "</div>" + all +
      '<div class="tg-body" style="height:' + H + 'px"><div class="tg-hours">' + hours.join("") + '</div><div class="tg-cols" style="background-size:100% ' + (60 * PX) + 'px">' + cols + "</div></div></div>";
  }
  function pCalendrier() {
    if (!calMonth) { const n = new Date(); calMonth = new Date(n.getFullYear(), n.getMonth(), 1); }
    if (!calAnchor) calAnchor = calSel || today();
    const f = part(() => {
      const y = calMonth.getFullYear(), m = calMonth.getMonth(), pre = y + "-" + pad(m + 1) + "-";
      const seg = '<div class="seg cal-modes" role="group" aria-label="Vue du calendrier">' + MODES.map(([k, l]) => '<button type="button" data-calmode="' + k + '" aria-pressed="' + (calMode === k) + '">' + l + "</button>").join("") + "</div>";
      const add = '<button type="button" class="btn pri cal-add" data-ag="add" aria-label="Ajouter une date" title="Ajouter une date"><span aria-hidden="true">+</span> Ajouter</button>';
      let title, body, lab = calMode === "mois" ? "Mois" : calMode === "semaine" ? "Semaine" : "Jour";
      if (calMode === "mois") {
        title = MOIS[m] + " " + y;
        const month = evSorted().filter(e => e.date.startsWith(pre) && e.src !== "ics");   /* les cours Outlook restent dans la grille */
        body = grid(y, m, false) + legend() + dayPanel() +
          '<h3 class="xh3">Ce mois-ci</h3>' + (D.st.ev === "ok" ? (month.length ? '<ul class="evl">' + month.map(e => evItem(e, true, true)).join("") + "</ul>" : '<p class="x-empty">Aucune date ce mois-ci.</p>') : stateBox("ev", ""));
      } else {
        const days = calMode === "semaine" ? Array.from({ length: 7 }, (_, k) => addD(monday(calAnchor), k)) : [calAnchor];
        const a = parse(days[0]), b = parse(days[days.length - 1]);
        title = calMode === "jour" ? fmtDay(days[0], { weekday: "long", day: "numeric", month: "long", year: "numeric" })
          : a.getMonth() === b.getMonth() ? a.getDate() + " – " + b.getDate() + " " + MOIS[b.getMonth()] + " " + b.getFullYear() : a.getDate() + " " + MOIS[a.getMonth()].slice(0, 4) + ". – " + b.getDate() + " " + MOIS[b.getMonth()].slice(0, 4) + ". " + b.getFullYear();
        body = '<div class="tg-wrap">' + timeGrid(days) + "</div>" + legend() + dayPanel();
      }
      return '<div class="cal-nav"><button type="button" class="btn" data-cal="-1" aria-label="' + lab + ' précédent">←</button><h2>' + title + '</h2><button type="button" class="btn" data-cal="1" aria-label="' + lab + ' suivant">→</button><button type="button" class="btn" data-cal="0">Aujourd’hui</button>' + add + "</div>" + seg + body;
    });
    page("calendrier", "Calendrier", '<div class="eyebrow">Révisions</div><h1>Calendrier</h1><p class="lede">Examens, rendus et dates clés. Clique sur un jour pour voir le détail.</p>' + live("xp-cal", ["ev", "ag"], f) +
      live("xp-ag", ["ag"], part(agendaCard, keepIcs)));
    if (D.ag.ok && D.ag.url && Date.now() - D.ag.icsAt > 2 * 60e3) loadIcs();
    if (calMode !== "mois") setTimeout(scrollToMorning, 0);
  }
  function scrollToMorning() {
    const b = document.querySelector(".tg-wrap"); if (!b) return;
    const first = b.querySelector(".tg-ev"); if (first && b.scrollHeight > b.clientHeight) b.scrollTop = Math.max(0, first.offsetTop - 40);
  }

  /* ---------- Mon agenda (Ultra et admin) ---------- */
  const keepIcs = el => { const i = el.querySelector("#ics-url"), f = el.querySelector("#mine-form"); const v = i ? i.value : "", fv = f ? new FormData(f) : null;
    return el2 => { const j = el2.querySelector("#ics-url"); if (j && v) j.value = v; const g = el2.querySelector("#mine-form"); if (g && fv) for (const [k, x] of fv) if (g[k] && x) g[k].value = x; }; };
  function agendaCard() {
    const A = D.ag;
    if (A.st === "off" || A.st === "loading") return '<section class="xcard ag-card"><h2>Mon agenda</h2><p class="x-empty">Chargement…</p></section>';
    if (!A.ok) return '<section class="xcard ag-card ag-up"><h2>Mon agenda <span class="tag ultra">Ultra</span></h2>' +
      '<p>Avec <b>Ultra</b>, ton emploi du temps Outlook s’affiche ici et se met à jour tout seul (changement de salle compris), tu ajoutes tes propres dates, et SAM s’en sert pour te préparer à tes partiels : il peut même placer ton planning de révision dans ce calendrier.</p>' +
      '<a class="btn pri" href="' + ABOS + '" target="_blank" rel="noopener">Voir l’abonnement Ultra</a></section>';
    const t = today(), mine = D.mine.filter(e => (e.endDate || e.date) >= t).sort(byTime);
    const out = A.url
      ? '<div class="ag-st"><span class="ag-dot ' + (A.icsSt === "ok" ? "ok" : A.icsSt === "error" ? "bad" : "") + '"></span><div><b>Outlook relié</b><small>' +
        (A.icsSt === "loading" ? "Mise à jour…" : A.icsSt === "error" ? esc(A.icsErr) : D.ics.length + " événements chargés · mis à jour à " + new Date(A.icsAt).toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" })) +
        '</small></div><div class="aact"><button type="button" class="btn" data-ag="ics-reload">Actualiser</button><button type="button" class="btn ghost" data-ag="ics-del">Retirer le lien</button></div></div>'
      : '<form class="xform" id="ics-form"><label>Lien iCal de ton calendrier Outlook<input id="ics-url" name="url" inputmode="url" autocomplete="off" required placeholder="https://outlook.office365.com/owa/calendar/…/calendar.ics"></label>' +
        '<details class="ag-help"><summary>Où trouver ce lien ?</summary><p>Dans Outlook (sur le web) : roue dentée ⚙ en haut à droite › <b>Calendrier</b> › <b>Calendriers partagés</b> › <b>Publier un calendrier</b>. Choisis ton calendrier, « Peut afficher tous les détails », <b>Publier</b>, puis copie le lien <b>ICS</b>. Garde-le pour toi : il donne accès à ton agenda.</p></details>' +
        '<div class="fbar"><button class="btn pri" type="submit">Relier Outlook</button><span class="fmsg" role="status"></span></div></form>';
    return '<section class="xcard ag-card"><h2>Mon agenda <span class="tag ultra">Ultra</span></h2>' +
      '<p class="ag-lede">Tes cours Outlook ne sont jamais copiés sur ton compte : ils sont relus à chaque ouverture. SAM voit ton agenda et peut y ajouter tes révisions <i class="ag-swatch s-sam"></i>.</p>' +
      '<h3 class="xh3">Emploi du temps Outlook</h3>' + out +
      '<h3 class="xh3">Mes dates à venir</h3>' + (mine.length ? '<ul class="evl">' + mine.map(e => evItem(e, true, true)).join("") + "</ul>" : '<p class="x-empty">Aucune date perso pour l’instant : utilise le bouton « + Ajouter » en haut du calendrier, ou demande à SAM un planning de révision.</p>') +
      "</section>";
  }
  /* Encadré « Ajouter une date » (bouton + du calendrier) */
  function addDialog(date) {
    let dlg = document.getElementById("ag-dlg");
    if (!dlg) { dlg = document.createElement("dialog"); dlg.id = "ag-dlg"; dlg.className = "ag-dlg"; document.body.append(dlg); }
    const A = D.ag, adm = isAdmin();
    if (!A.ok && !adm) {
      dlg.innerHTML = '<div class="ag-dlg-h"><h2>Ajouter une date <span class="tag ultra">Ultra</span></h2><button type="button" class="btn ghost" data-ag="close" aria-label="Fermer">✕</button></div>' +
        '<p>Avec <b>Ultra</b>, ajoute tes propres dates (examens, rendus, révisions), relie ton emploi du temps Outlook, et laisse SAM y placer ton planning de révision.</p>' +
        '<div class="fbar"><a class="btn pri" href="' + ABOS + '" target="_blank" rel="noopener">Voir l’abonnement Ultra</a><button type="button" class="btn" data-ag="close">Fermer</button></div>';
    } else {
      dlg.innerHTML = '<form class="xform" id="mine-form" method="dialog"><div class="ag-dlg-h"><h2>Ajouter une date</h2><button type="button" class="btn ghost" data-ag="close" aria-label="Fermer">✕</button></div>' +
        (adm ? '<div class="seg ag-who" role="group" aria-label="Pour qui">' + (A.ok ? '<button type="button" data-who="me" aria-pressed="true">Mon agenda</button>' : "") + '<button type="button" data-who="all" aria-pressed="' + !A.ok + '">Tout le monde</button></div>' : "") +
        '<input type="hidden" name="who" value="' + (A.ok ? "me" : "all") + '">' +
        '<div class="row"><label>Date<input type="date" name="date" required value="' + esc(date || "") + '"></label><label><span>Début <small>(facultatif)</small></span><input type="time" name="time"></label><label class="ag-mine-only"><span>Fin <small>(facultatif)</small></span><input type="time" name="end"></label></div>' +
        '<label>Titre<input name="title" maxlength="140" required placeholder="Ex. Partiel de droit, salle A101"></label>' +
        '<div class="row"><label>Type<select name="type">' + Object.entries(MTYPES).map(([k, l]) => '<option value="' + k + '"' + (k === "exam" ? " selected" : "") + ">" + l + "</option>").join("") + '</select></label>' +
        '<label>Matière<select name="course"><option value="">—</option>' + M.courses.map(c => '<option value="' + c.id + '">' + esc(c.short) + "</option>").join("") + "</select></label></div>" +
        '<label><span>Détail <small>(facultatif)</small></span><textarea name="note" rows="2" maxlength="1000" placeholder="Chapitres, salle, consignes…"></textarea></label>' +
        '<p class="ag-hint">' + (adm ? "« Tout le monde » publie la date dans le calendrier de base, visible par tous." : "Visible seulement par toi. SAM la voit aussi.") + "</p>" +
        '<div class="fbar"><button class="btn pri" type="submit">Ajouter</button><button type="button" class="btn" data-ag="close">Annuler</button><span class="fmsg" role="status"></span></div></form>';
      if (adm) setWho(dlg, A.ok ? "me" : "all");
    }
    if (dlg.showModal) dlg.showModal(); else dlg.setAttribute("open", "");
    const first = dlg.querySelector('[name="title"]'); if (first && date) first.focus();
  }
  function setWho(dlg, who) {
    const f = dlg.querySelector("#mine-form"); if (!f) return;
    f.who.value = who;
    dlg.querySelectorAll("[data-who]").forEach(b => b.setAttribute("aria-pressed", b.dataset.who === who));
    const t = f.type; if (who === "all" && t.value === "revision") t.value = "info";
    [...t.options].forEach(o => { if (o.value === "revision") o.hidden = who === "all"; });
    dlg.querySelectorAll(".ag-mine-only").forEach(x => x.hidden = who === "all");
    const h = dlg.querySelector(".ag-hint"); if (h) h.textContent = who === "all" ? "Publiée dans le calendrier de base : visible par tous les utilisateurs." : "Visible seulement par toi. SAM la voit aussi.";
  }
  const closeDlg = () => { const d = document.getElementById("ag-dlg"); if (d) { if (d.close) d.close(); else d.removeAttribute("open"); } };

  async function loadIcs(force) {
    if (!AG || !D.ag.url) return;
    D.ag.icsSt = "loading"; refresh("ag");
    try { const r = await AG.fetchIcs(D.ag.url, force ? 0 : 60e3); D.ics = r.events; D.ag.icsAt = r.at; D.ag.icsSt = "ok"; D.ag.icsErr = ""; }
    catch (e) { D.ag.icsSt = "error"; D.ag.icsErr = e.message || "Calendrier illisible."; }
    refresh("ag");
  }
  async function agendaStart() {
    D.ag.st = "loading";
    try { AG = await import(SAIM + "js/agenda.js?v=2"); } catch (e) { D.ag.st = "error"; refresh("ag"); return; }
    const a = await AG.access().catch(() => ({ ok: false }));
    D.ag.ok = !!a.ok; D.ag.st = "ok";
    if (window.__agReadyRappels) window.__agReadyRappels();
    if (a.ok) document.querySelectorAll(".acct-name").forEach(el => {           /* pastille Ultra sur le compte (Ultra et admin) */
      const host = el.parentNode; if (host.querySelector(".acct-ultra")) return;
      host.insertAdjacentHTML("beforeend", '<span class="acct-ultra" title="' + (a.admin ? "Compte administrateur : Ultra inclus" : "Abonnement Ultra actif") + '">Ultra</span>');
    });
    if (!a.ok) { refresh("ag"); return; }
    const { db, fs, uid } = FB;
    fs.onSnapshot(fs.collection(db, "users", uid, "agenda"), snap => {
      let url = "";
      D.mine = [];
      snap.docs.forEach(d => { if (d.id === "_ics") url = String(d.data().url || ""); else { const x = d.data(); if (/^\d{4}-\d{2}-\d{2}$/.test(x.date || "")) D.mine.push(Object.assign({ id: d.id }, x, { src: x.src === "sam" ? "sam" : "perso" })); } });
      const changed = url !== D.ag.url; D.ag.url = url;
      if (!url) { D.ics = []; D.ag.icsSt = ""; }
      refresh("ag");
      if (changed && url) loadIcs(true);
    }, err => { D.ag.ok = false; D.ag.st = "ok"; D.ag.denied = err && err.code === "permission-denied"; refresh("ag"); });
    setInterval(() => { if (document.visibilityState === "visible" && D.ag.url && Date.now() - D.ag.icsAt > 10 * 60e3) loadIcs(); }, 60e3);
  }
  document.addEventListener("submit", async e => {
    const f = e.target; if (f.id !== "ics-form" && f.id !== "mine-form") return;
    if (!AG && !(f.id === "mine-form" && isAdmin())) return;
    e.preventDefault();
    const msg = f.querySelector(".fmsg"), b = f.querySelector('button[type="submit"]'); b.disabled = true; msg.textContent = "Enregistrement…";
    try {
      if (f.id === "ics-form") {
        const url = AG.normalizeUrl(f.url.value);
        if (!url) throw new Error("Colle le lien ICS copié depuis Outlook (il commence par https:// ou webcal://).");
        await AG.fetchIcs(url, 0);                   /* on vérifie qu'il se lit avant de l'enregistrer */
        await AG.setIcs(url);
      } else {
        const fd = new FormData(f), data = Object.fromEntries(fd.entries());
        if (data.who === "all" && isAdmin()) {
          if (!data.title.trim() || !/^\d{4}-\d{2}-\d{2}$/.test(data.date)) throw new Error("La date et le titre sont obligatoires.");
          await FB.fs.addDoc(FB.fs.collection(FB.db, "events"), { date: data.date, time: data.time || "", title: data.title.trim(), type: TYPES[data.type] ? data.type : "info", course: data.course || "", note: (data.note || "").trim(), ts: Date.now() });
        } else await AG.addEvent(data, "perso");
        calSel = data.date; const d = parse(data.date); calMonth = new Date(d.getFullYear(), d.getMonth(), 1);
        closeDlg(); refresh("ev"); return;
      }
    } catch (err) { msg.textContent = err && err.code ? errMsg(err) : (err && err.message) || "Erreur."; } finally { b.disabled = false; }
  });
  function pTickets() {
    const f = part(() => {
      if (D.st.tk !== "ok" || !D.tk.length) return stateBox("tk", "Tu n’as encore envoyé aucun ticket.");
      return D.tk.slice().sort((a, b) => (b.ts || 0) - (a.ts || 0)).map(t => tkCard(t, false)).join("");
    });
    page("tickets", "Tickets", '<div class="eyebrow">Révisions</div><h1>Tickets</h1><p class="lede">Un bug, une erreur dans une fiche, une idée ? Écris-nous : la réponse s’affichera ici.</p>' +
      '<form class="xform" id="tk-form"><div class="row"><label>Catégorie<select name="cat">' + CATS.map(c => "<option>" + c + "</option>").join("") + '</select></label>' +
      '<label class="grow">Sujet<input name="subject" maxlength="120" required placeholder="En quelques mots"></label></div>' +
      '<label>Message<textarea name="body" rows="5" maxlength="4000" required placeholder="Décris le problème ou ton idée. Si c’est une erreur, indique le chapitre et l’onglet."></textarea></label>' +
      '<div class="fbar"><button class="btn pri" type="submit">Envoyer le ticket</button><span class="fmsg" role="status"></span></div></form>' +
      '<h2 class="xh2">Mes tickets</h2>' + live("xp-tk", ["tk"], f));
    const form = document.getElementById("tk-form");
    form.onsubmit = async e => {
      e.preventDefault();
      const fd = new FormData(form), subject = fd.get("subject").trim(), body = fd.get("body").trim(), msg = form.querySelector(".fmsg");
      if (!subject || !body) { msg.textContent = "Remplis le sujet et le message."; return; }
      const b = form.querySelector("button"); b.disabled = true; msg.textContent = "Envoi…";
      try {
        await FB.fs.addDoc(FB.fs.collection(FB.db, "tickets"), { uid: FB.uid, name: FB.name, cat: fd.get("cat"), subject, body, status: "ouvert", reply: "", ts: Date.now() });
        form.reset(); msg.textContent = "Ticket envoyé. Merci !";
      } catch (err) { msg.textContent = errMsg(err); } finally { b.disabled = false; }
    };
  }
  function tkCard(t, admin) {
    const done = t.status === "traite";
    return '<article class="tk' + (done ? " done" : "") + '" data-tk="' + t.id + '"><header><span class="tag ' + (done ? "ok" : "open") + '">' + (done ? "Traité" : "Ouvert") + '</span><span class="tag">' + esc(t.cat || "Autre") + "</span>" +
      "<h3>" + esc(t.subject) + "</h3><time>" + (admin ? "<b>@" + esc(t.name || "?") + "</b> · " : "") + fmtTs(t.ts) + "</time></header>" +
      '<div class="tk-b">' + txt(t.body) + "</div>" +
      (t.reply ? '<div class="tk-r"><b>Réponse' + (t.replyTs ? " · " + fmtTs(t.replyTs) : "") + "</b>" + txt(t.reply) + "</div>" : "") +
      (admin ? '<div class="tk-a"><textarea rows="2" placeholder="Ta réponse (visible par l’utilisateur)">' + esc(t.reply || "") + '</textarea><div class="fbar">' +
        '<button type="button" class="btn pri" data-act="tk-reply">' + (done ? "Mettre à jour la réponse" : "Répondre et marquer traité") + "</button>" +
        '<button type="button" class="btn" data-act="tk-toggle">' + (done ? "Rouvrir" : "Marquer traité sans répondre") + '</button><button type="button" class="btn ghost" data-act="tk-del">Supprimer</button><span class="fmsg" role="status"></span></div></div>' : "") +
      "</article>";
  }

  /* ---------- Centre admin ---------- */
  function pAdmin() {
    if (!isAdmin()) { location.hash = "accueil"; return; }
    const annList = part(() => D.st.ann === "ok" && D.ann.length ? annSorted().map(a =>
      '<div class="arow" data-ann="' + a.id + '"><div><b>' + esc(a.title) + "</b>" + (a.pinned ? ' <span class="tag pin">Épinglé</span>' : "") + (a.important ? ' <span class="tag impt">Important</span>' : "") + '<small>' + fmtTs(a.ts) + "</small></div>" +
      '<div class="aact"><button type="button" class="btn" data-act="ann-edit">Modifier</button><button type="button" class="btn" data-act="ann-pin">' + (a.pinned ? "Désépingler" : "Épingler") + '</button><button type="button" class="btn ghost" data-act="ann-del">Supprimer</button></div></div>').join("") : stateBox("ann", "Aucune annonce publiée."));
    const evList = part(() => {
      if (D.st.ev !== "ok" || !D.ev.length) return stateBox("ev", "Aucune date dans le calendrier.");
      const t = today(), fut = pubSorted().filter(e => e.date >= t), past = pubSorted().filter(e => e.date < t).reverse();
      const row = e => '<div class="arow" data-ev="' + e.id + '"><div><b>' + esc(e.title) + "</b><small>" + fmtDay(e.date, { weekday: "short", day: "numeric", month: "short", year: "numeric" }) + (e.time ? " · " + e.time : "") + " · " + (TYPES[e.type] || "Info") + (e.course ? " · " + courseName(e.course) : "") + '</small></div><div class="aact"><button type="button" class="btn" data-act="ev-edit">Modifier</button><button type="button" class="btn ghost" data-act="ev-del">Supprimer</button></div></div>';
      return (fut.length ? fut.map(row).join("") : '<p class="x-empty">Aucune date à venir.</p>') + (past.length ? '<details class="apast"><summary>Dates passées (' + past.length + ")</summary>" + past.map(row).join("") + "</details>" : "");
    });
    const keepDrafts = el => { const m = {}; el.querySelectorAll("[data-tk]").forEach(a => { const ta = a.querySelector("textarea"); if (ta && document.activeElement === ta || (ta && ta.dataset.dirty)) m[a.dataset.tk] = { v: ta.value, f: document.activeElement === ta }; }); return el2 => { for (const id in m) { const ta = el2.querySelector('[data-tk="' + id + '"] textarea'); if (ta) { ta.value = m[id].v; ta.dataset.dirty = 1; if (m[id].f) ta.focus(); } } }; };
    const tkList = part(() => {
      const n = { ouvert: openTk(), traite: D.tk.length - openTk(), tous: D.tk.length };
      const tabs = '<div class="seg" role="group" aria-label="Filtre">' + [["ouvert", "Ouverts"], ["traite", "Traités"], ["tous", "Tous"]].map(([k, l]) => '<button type="button" data-tkf="' + k + '" aria-pressed="' + (tkFilter === k) + '">' + l + " (" + n[k] + ")</button>").join("") + "</div>";
      if (D.st.tk !== "ok") return stateBox("tk", "");
      const list = D.tk.filter(t => tkFilter === "tous" || (tkFilter === "traite") === (t.status === "traite")).sort((a, b) => (b.ts || 0) - (a.ts || 0));
      return tabs + (list.length ? list.map(t => tkCard(t, true)).join("") : '<p class="x-empty">Aucun ticket ici.</p>');
    }, keepDrafts);
    page("admin", "Centre admin", '<div class="eyebrow">Centre admin · @' + esc(FB.name) + '</div><h1>Centre de contrôle</h1><p class="lede">Ce que tu publies ici apparaît en direct chez tous les utilisateurs, sans republier le site.</p>' +
      '<div class="adm-grid"><section class="xcard"><h2>Annonces</h2>' +
      '<form class="xform" id="ann-form"><label>Titre<input name="title" maxlength="140" required></label><label>Message<textarea name="body" rows="4" maxlength="5000"></textarea></label>' +
      '<div class="row checks"><label class="ck"><input type="checkbox" name="pinned"> Épingler en haut</label><label class="ck"><input type="checkbox" name="important"> Important (encadré rouge)</label></div>' +
      '<div class="fbar"><button class="btn pri" type="submit">Publier l’annonce</button><button class="btn" type="button" data-act="ann-cancel" hidden>Annuler la modification</button><span class="fmsg" role="status"></span></div></form>' +
      live("xa-ann", ["ann"], annList) + "</section>" +
      '<section class="xcard"><h2>Calendrier</h2>' +
      '<form class="xform" id="ev-form"><div class="row"><label>Date<input type="date" name="date" required></label><label><span>Heure <small>(facultatif)</small></span><input type="time" name="time"></label></div>' +
      '<label>Titre<input name="title" maxlength="140" required placeholder="Ex. Partiel de droit"></label>' +
      '<div class="row"><label>Type<select name="type">' + Object.entries(TYPES).map(([k, l]) => '<option value="' + k + '">' + l + "</option>").join("") + '</select></label>' +
      '<label>Matière<select name="course"><option value="">Toutes</option>' + M.courses.map(c => '<option value="' + c.id + '">' + esc(c.short) + "</option>").join("") + "</select></label></div>" +
      '<label><span>Détail <small>(facultatif)</small></span><textarea name="note" rows="2" maxlength="1000" placeholder="Salle, chapitres concernés, consignes…"></textarea></label>' +
      '<div class="fbar"><button class="btn pri" type="submit">Ajouter la date</button><button class="btn" type="button" data-act="ev-cancel" hidden>Annuler la modification</button><span class="fmsg" role="status"></span></div></form>' +
      live("xa-ev", ["ev"], evList) + "</section></div>" +
      '<section class="xcard"><h2>Tickets' + badge("admin") + "</h2>" + live("xa-tk", ["tk"], tkList) + "</section>");
    edAnn = edEv = null;
    const fa = document.getElementById("ann-form"), fe = document.getElementById("ev-form");
    fa.onsubmit = async e => {
      e.preventDefault(); const fd = new FormData(fa), msg = fa.querySelector(".fmsg"), title = fd.get("title").trim();
      if (!title) { msg.textContent = "Le titre est obligatoire."; return; }
      const data = { title, body: fd.get("body").trim(), pinned: !!fd.get("pinned"), important: !!fd.get("important") };
      try {
        if (edAnn) await FB.fs.updateDoc(FB.fs.doc(FB.db, "announcements", edAnn), data);
        else await FB.fs.addDoc(FB.fs.collection(FB.db, "announcements"), Object.assign(data, { ts: Date.now(), author: FB.name }));
        msg.textContent = edAnn ? "Annonce modifiée." : "Annonce publiée."; resetForm(fa, "ann");
      } catch (err) { msg.textContent = errMsg(err); }
    };
    fe.onsubmit = async e => {
      e.preventDefault(); const fd = new FormData(fe), msg = fe.querySelector(".fmsg"), title = fd.get("title").trim(), date = fd.get("date");
      if (!title || !/^\d{4}-\d{2}-\d{2}$/.test(date)) { msg.textContent = "La date et le titre sont obligatoires."; return; }
      const data = { date, time: fd.get("time") || "", title, type: fd.get("type"), course: fd.get("course"), note: fd.get("note").trim() };
      try {
        if (edEv) await FB.fs.updateDoc(FB.fs.doc(FB.db, "events", edEv), data);
        else await FB.fs.addDoc(FB.fs.collection(FB.db, "events"), Object.assign(data, { ts: Date.now() }));
        msg.textContent = edEv ? "Date modifiée." : "Date ajoutée."; resetForm(fe, "ev");
      } catch (err) { msg.textContent = errMsg(err); }
    };
  }
  function resetForm(f, kind) {
    const keep = f.querySelector(".fmsg").textContent; f.reset(); f.querySelector(".fmsg").textContent = keep;
    if (kind === "ann") edAnn = null; else edEv = null;
    f.querySelector('[data-act$="-cancel"]').hidden = true;
    f.querySelector('button[type="submit"]').textContent = kind === "ann" ? "Publier l’annonce" : "Ajouter la date";
  }

  /* ---------- Actions (délégation) ---------- */
  document.addEventListener("click", async e => {
    const cd = e.target.closest(".cal-d");
    if (cd) {
      calSel = cd.dataset.d; const d = parse(calSel); calMonth = new Date(d.getFullYear(), d.getMonth(), 1);
      if (view !== "calendrier") location.hash = "calendrier"; else refresh("ev");
      return;
    }
    const nav = e.target.closest("[data-cal]");
    if (nav) {
      const k = +nav.dataset.cal, n = new Date();
      if (calMode === "mois") calMonth = k ? new Date(calMonth.getFullYear(), calMonth.getMonth() + k, 1) : new Date(n.getFullYear(), n.getMonth(), 1);
      else { calAnchor = k ? addD(calAnchor || today(), k * (calMode === "semaine" ? 7 : 1)) : today(); const d = parse(calAnchor); calMonth = new Date(d.getFullYear(), d.getMonth(), 1); if (calMode === "jour") calSel = calAnchor; }
      if (!k) calSel = today();
      refresh("ev"); if (calMode !== "mois") setTimeout(scrollToMorning, 0); return;
    }
    const cm = e.target.closest("[data-calmode]");
    if (cm) {
      calMode = cm.dataset.calmode; try { S.set("hub-cal-mode", calMode); } catch (x) {}
      const td = today();
      calAnchor = calSel || (calMonth && calMonth.getMonth() === new Date().getMonth() && calMonth.getFullYear() === new Date().getFullYear() ? td : ymd(calMonth || new Date()));
      if (calMode === "jour") calSel = calAnchor;
      refresh("ev"); if (calMode !== "mois") setTimeout(scrollToMorning, 0); return;
    }
    const dh = e.target.closest("[data-day]");
    if (dh) { calMode = "jour"; try { S.set("hub-cal-mode", calMode); } catch (x) {} calAnchor = calSel = dh.dataset.day; refresh("ev"); setTimeout(scrollToMorning, 0); return; }
    const te = e.target.closest(".tg-ev,.tg-all .chip,.tg-col");
    if (te && te.dataset.d) { calSel = te.dataset.d; refresh("ev"); const p = document.querySelector(".cal-day"); if (p) p.scrollIntoView({ behavior: "smooth", block: "nearest" }); return; }
    const ad = e.target.closest('[data-ag="add"]');
    if (ad) { addDialog(calSel && calSel >= today() ? calSel : today()); return; }
    if (e.target.closest('[data-ag="close"]')) { closeDlg(); return; }
    const wh = e.target.closest("[data-who]");
    if (wh) { setWho(document.getElementById("ag-dlg"), wh.dataset.who); return; }
    const dl = e.target.closest("dialog.ag-dlg");
    if (dl && e.target === dl) { closeDlg(); return; }        /* clic sur le fond */
    const md = e.target.closest("[data-mine-del]");
    if (md && AG) {
      if (!md.dataset.sure) { md.dataset.sure = 1; md.textContent = "Confirmer ?"; setTimeout(() => { if (md.isConnected) { delete md.dataset.sure; md.textContent = "Supprimer"; } }, 3000); return; }
      md.disabled = true; try { await AG.removeEvent(md.dataset.mineDel); } catch (err) { md.disabled = false; md.textContent = "Erreur"; } return;
    }
    const ag = e.target.closest("[data-ag]");
    if (ag && AG) {
      if (ag.dataset.ag === "ics-reload") loadIcs(true);
      else if (ag.dataset.ag === "ics-del") {
        if (!ag.dataset.sure) { ag.dataset.sure = 1; ag.textContent = "Confirmer ?"; setTimeout(() => { if (ag.isConnected) { delete ag.dataset.sure; ag.textContent = "Retirer le lien"; } }, 3000); return; }
        try { await AG.clearIcs(); } catch (err) { ag.textContent = "Erreur"; }
      }
      return;
    }
    const tf = e.target.closest("[data-tkf]");
    if (tf) { tkFilter = tf.dataset.tkf; refresh("tk"); return; }
    const b = e.target.closest("[data-act]"); if (!b || !isAdmin()) return;
    const act = b.dataset.act, F = FB.fs, row = b.closest("[data-ann],[data-ev],[data-tk]");
    const setMsg = t => { const m = (row || b.closest("form") || document).querySelector(".fmsg"); if (m) m.textContent = t; };
    const confirm2 = () => { if (b.dataset.sure) return true; b.dataset.sure = 1; const old = b.textContent; b.textContent = "Confirmer ?"; setTimeout(() => { if (b.isConnected) { delete b.dataset.sure; b.textContent = old; } }, 3000); return false; };
    try {
      if (act === "ann-edit" || act === "ev-edit") {
        const isA = act === "ann-edit", id = row.dataset[isA ? "ann" : "ev"], it = (isA ? D.ann : D.ev).find(x => x.id === id), f = document.getElementById(isA ? "ann-form" : "ev-form");
        if (!it) return;
        if (isA) { edAnn = id; f.title.value = it.title || ""; f.body.value = it.body || ""; f.pinned.checked = !!it.pinned; f.important.checked = !!it.important; }
        else { edEv = id; ["date", "time", "title", "type", "course", "note"].forEach(k => f[k].value = it[k] || (k === "type" ? "info" : "")); }
        f.querySelector('button[type="submit"]').textContent = "Enregistrer la modification";
        f.querySelector('[data-act$="-cancel"]').hidden = false; f.querySelector(".fmsg").textContent = "";
        f.scrollIntoView({ behavior: "smooth", block: "center" }); f.querySelector('[name="' + (isA ? "title" : "date") + '"]').focus();
      } else if (act === "ann-cancel" || act === "ev-cancel") {
        const f = b.closest("form"); f.querySelector(".fmsg").textContent = ""; resetForm(f, act === "ann-cancel" ? "ann" : "ev");
      } else if (act === "ann-pin") {
        const a = D.ann.find(x => x.id === row.dataset.ann); await F.updateDoc(F.doc(FB.db, "announcements", a.id), { pinned: !a.pinned });
      } else if (act === "ann-del") {
        if (confirm2()) await F.deleteDoc(F.doc(FB.db, "announcements", row.dataset.ann));
      } else if (act === "ev-del") {
        if (confirm2()) await F.deleteDoc(F.doc(FB.db, "events", row.dataset.ev));
      } else if (act === "tk-reply") {
        const reply = row.querySelector("textarea").value.trim();
        if (!reply) { setMsg("Écris une réponse d’abord."); return; }
        await F.updateDoc(F.doc(FB.db, "tickets", row.dataset.tk), { reply, replyTs: Date.now(), status: "traite" });
      } else if (act === "tk-toggle") {
        const t = D.tk.find(x => x.id === row.dataset.tk); await F.updateDoc(F.doc(FB.db, "tickets", t.id), { status: t.status === "traite" ? "ouvert" : "traite" });
      } else if (act === "tk-del") {
        if (confirm2()) await F.deleteDoc(F.doc(FB.db, "tickets", row.dataset.tk));
      }
    } catch (err) { setMsg(errMsg(err)); }
  });
  document.addEventListener("input", e => { if (e.target.matches(".tk-a textarea")) e.target.dataset.dirty = 1; });

  /* ---------- Branchement ---------- */
  window.EXTRA = {
    routes: { annonces: pAnnonces, calendrier: pCalendrier, tickets: pTickets, admin: pAdmin },
    reset(h) { view = h && h !== "accueil" ? h : "home"; LIVE = []; },
    nav: navLinks, opts, home,
    agendaOn: () => D.ag.ok,
    agState: () => ({ st: D.ag.st, ok: D.ag.ok, AG })
  };
  window.__extrasStart = function () {
    const { db, fs, uid } = FB;
    const sub = (k, q) => fs.onSnapshot(q,
      snap => { D[k] = snap.docs.map(d => Object.assign({ id: d.id }, d.data())); D.st[k] = "ok"; refresh(k); },
      err => { D.st[k] = err && err.code === "permission-denied" ? "denied" : "error"; refresh(k); });
    sub("ann", fs.collection(db, "announcements"));
    sub("ev", fs.collection(db, "events"));
    agendaStart();
    sub("tk", isAdmin() ? fs.collection(db, "tickets") : fs.query(fs.collection(db, "tickets"), fs.where("uid", "==", uid)));
    if (FB.isAdmin) document.querySelectorAll(".acct-name").forEach(el => { if (!el.nextElementSibling || !el.nextElementSibling.classList.contains("adm-badge")) el.insertAdjacentHTML("afterend", '<span class="adm-badge" title="Compte administrateur">Admin</span>'); });
  };
})();
