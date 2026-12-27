/* Annotations au stylet directement sur le cours (compte admin uniquement).
   Un calque SVG transparent est posé sur chaque onglet (Fiche, Synthèse, Schémas, outils) :
   on écrit, surligne et gomme par-dessus le texte, les tableaux et les schémas.
   - Mode « Annoter » désactivé : le calque laisse passer clics et sélections, donc le
     surlignage et les post-its (hl.js) marchent comme avant.
   - Chaque trait est accroché au bloc du cours sous son premier point (paragraphe, ligne de
     tableau, schéma…) : il suit ce bloc si la page change de largeur (iPad tourné, colonnes
     de la fiche qui se réorganisent). Sur un schéma, une image ou un tableau, il est aussi
     mis à l'échelle.
   Flashcards : un calque par face (recto / verso), mémorisé par carte ; les coordonnées
   sont proportionnelles à la largeur de la carte. Un appui au doigt retourne toujours la carte.
   Sauvegarde : localStorage (cache de l'appareil) + Firestore users/{uid}/boards/ink-{chapitre}
   (même emplacement que les tableaux blancs : aucune règle Firebase à changer). */
(function () {
  const NS = "http://www.w3.org/2000/svg";
  const PEN = ["ink", "#D93025", "#1A73E8", "#188038", "#E37400", "#8E24AA"];
  const HLC = ["#FFD400", "#7BE07B", "#FF8FC8", "#6CC6FF", "#FFA94D"];
  const WIDTHS = { pen: [1.6, 3, 6], hl: [12, 20, 30] };
  const SKIP_TABS = { flash: 1, qcm: 1 };
  const BLOCK = "h1,h2,h3,h4,h5,p,li,tr,dt,dd,pre,blockquote,figure,img,svg,table,section,article,.def,.box,.sy-fig,.tbl,.etw,.eb,.ess-idea,.ess-head,.sb-stack,.exw";
  const FIG = "svg,img,figure,table,.sy-fig,.tbl,.etw,.sb-stack,.exw";
  const NOT_ANCHOR = ".ink-layer,.toc,.memo-pill";
  const MAXLEN = 900000;
  const r1 = v => Math.round(v * 10) / 10;
  const newId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
  /* pas d’annotations sur téléphone, même pour l’admin (rien d’affiché, rien à dessiner) */
  const isAdmin = () => window.DEV !== "phone" && !!(window.FB && window.FB.isAdmin);
  /* Global History : une surface d'annotation par langue. L'anglais (langue par défaut,
     où sont les annotations existantes) garde l'ancien enregistrement (ink-global-N) ;
     le français a le sien (ink-global-N-fr).
     Advanced Excel : pareil, avec le français par défaut et ink-excelii-N-en pour l'anglais. */
  const curId = () => {
    if (typeof CUR === "undefined" || !CUR) return null;
    if (/^excelii-/.test(CUR) && window.XLE && XLE.on()) return CUR + "-en";
    return /^global-/.test(CUR) && window.GHB && GHB.cur() === "fr" ? CUR + "-fr" : CUR;
  };

  const I = {
    pen: '<path d="M4 20l4-1 11-11-3-3L5 16z"/><path d="M14 6l3 3"/>',
    hl: '<path d="M9 15l-3 3h5l1-1"/><path d="M10 14l7-9 3 3-9 7z"/><path d="M4 21h16" stroke-width="3" opacity=".45"/>',
    eraser: '<path d="M8 20h12M5.5 15.5l9-9a2 2 0 012.8 0l1.2 1.2a2 2 0 010 2.8L12 17h-4z"/>',
    undo: '<path d="M9 14L4 9l5-5"/><path d="M4 9h10a6 6 0 010 12h-3"/>',
    redo: '<path d="M15 14l5-5-5-5"/><path d="M20 9H10a6 6 0 000 12h3"/>',
    eye: '<path d="M2 12c1.5-3.5 5.5-7 10-7s8.5 3.5 10 7c-1.5 3.5-5.5 7-10 7S3.5 15.5 2 12z"/><circle cx="12" cy="12" r="3"/>',
    eyeoff: '<path d="M3 3l18 18"/><path d="M10.6 5.1A9.8 9.8 0 0 1 12 5c5 0 9 4.5 10 7-.4 1-1.2 2.3-2.4 3.5M6.6 6.6C4.5 8 3.2 10 2 12c1 2.5 5 7 10 7 1.9 0 3.6-.6 5-1.5"/><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2"/>',
    finger: '<path d="M9 11V5a1.5 1.5 0 013 0v6m0-2a1.5 1.5 0 013 0v2m0-1a1.5 1.5 0 013 0v4a6 6 0 01-6 6h-1a6 6 0 01-4.8-2.4L4 14.5a1.5 1.5 0 012.3-1.9L9 15"/>',
    trash: '<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>',
    close: '<path d="M6 6l12 12M18 6L6 18"/>'
  };
  const ico = k => '<svg viewBox="0 0 24 24" aria-hidden="true">' + I[k] + "</svg>";

  /* ---------- État ---------- */
  let D = null;                     // chapitre ouvert : { id, tabs: { onglet: [traits] }, dirty, tm, undo, redo }
  const layers = new Map();         // onglet → { tab, panel, svg, ro, cache }
  let on = false;                   // mode « Annoter »
  let strict = false;               // navigateur qui vole le stylet pour défiler : on défile nous-mêmes au doigt
  let act = null, dock = null;
  const pref = { show: true, tool: "pen", c: { pen: "ink", hl: HLC[0] }, wi: { pen: 1, hl: 1 }, finger: false };
  try { const p = JSON.parse(localStorage.getItem("ink-prefs") || "null"); if (p) { if (typeof p.show === "boolean") pref.show = p.show; if (p.tool) pref.tool = p.tool; Object.assign(pref.c, p.c || {}); Object.assign(pref.wi, p.wi || {}); pref.finger = !!p.finger; } } catch (e) {}
  function savePrefs() { try { localStorage.setItem("ink-prefs", JSON.stringify(pref)); } catch (e) {} }

  /* ---------- Ancrage sur les blocs du cours ---------- */
  function anchors(L) { return [...L.panel.querySelectorAll(BLOCK)].filter(el => !el.closest(NOT_ANCHOR)); }
  function sig(el) { return el.tagName + ":" + (el.getAttribute("src") || (el.textContent || "").replace(/\s+/g, " ").trim().slice(0, 40)); }

  /* ---------- Ancrage au mot (texte) ----------
     Un trait commencé sur du texte est aussi accroché à la lettre sous le stylet : il la suit
     quand les lignes se coupent autrement (iPad ↔ ordinateur, fenêtre plus large…).
     a.t = position de la lettre dans le texte du bloc, a.q = le texte à cet endroit (contrôle),
     a.dx / a.dy = écart entre cette lettre et le coin du bloc au moment de l'écriture. */
  const TEXT_SKIP = NOT_ANCHOR + ",script,style";
  function textNodes(el) {
    const out = [], w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, {
      acceptNode: n => n.parentElement && n.parentElement.closest(TEXT_SKIP) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT });
    for (let n = w.nextNode(); n; n = w.nextNode()) out.push(n);
    return out;
  }
  const blockText = (el, tc) => { if (tc && tc.has(el)) return tc.get(el); const t = textNodes(el).map(n => n.data).join(""); if (tc) tc.set(el, t); return t; };
  function charRect(el, idx) {
    let k = idx;
    for (const n of textNodes(el)) {
      if (k < n.data.length) {
        const rg = document.createRange(); rg.setStart(n, k); rg.setEnd(n, k + 1);
        const r = rg.getClientRects()[0] || rg.getBoundingClientRect();
        return r && (r.width || r.height) ? r : null;
      }
      k -= n.data.length;
    }
    return null;
  }
  /* Lettre du bloc el la plus proche de (cx, cy), ou null (marge, schéma…).
     Calculé lettre par lettre : marche aussi quand le bloc n'est pas à l'écran. */
  function wordAt(el, cx, cy) {
    if (!el || el.matches(FIG)) return null;
    const rg = document.createRange();
    let idx = 0, best = -1, bd = Infinity, br = null;
    for (const n of textNodes(el)) {
      const d = n.data;
      for (let k = 0; k < d.length; k++) {
        if (/\s/.test(d[k])) continue;
        rg.setStart(n, k); rg.setEnd(n, k + 1);
        const r = rg.getClientRects()[0]; if (!r) continue;
        const dx = Math.max(r.left - cx, 0, cx - r.right), dy = Math.max(r.top - cy, 0, cy - r.bottom), dd = dx * dx + dy * dy * 4;
        if (dd < bd) { bd = dd; best = idx + k; br = r; if (!dd) break; }
      }
      if (!bd) break;
      idx += d.length;
    }
    if (best < 0) return null;
    if (cy < br.top - 28 || cy > br.bottom + 28 || cx < br.left - 80 || cx > br.right + 80) return null;
    return { idx: best, r: br, q: blockText(el).slice(best, best + 16) };
  }
  function setWord(a, el, w) {
    const b = el.getBoundingClientRect();
    a.t = w.idx; a.q = w.q; a.dx = r1(w.r.left - b.left); a.dy = r1(w.r.top - b.top);
  }
  /* Position de la lettre d'ancrage aujourd'hui (le texte a pu bouger un peu : on retrouve a.q) */
  function wordRect(a, el, tc) {
    const txt = blockText(el, tc);
    let idx = a.t;
    if (txt.slice(idx, idx + a.q.length) !== a.q) {
      let best = -1, i = txt.indexOf(a.q);
      while (i >= 0) { if (best < 0 || Math.abs(i - a.t) < Math.abs(best - a.t)) best = i; i = txt.indexOf(a.q, i + 1); }
      if (best < 0) return null;
      idx = best;
    }
    return charRect(el, idx);
  }
  function findAnchor(L, cx, cy, list) {
    for (const el of document.elementsFromPoint(cx, cy)) {
      if (!L.panel.contains(el) || el === L.panel || el.closest(NOT_ANCHOR)) continue;
      let b = el.closest(BLOCK);
      while (b && L.panel.contains(b) && b !== L.panel && !list.includes(b)) b = b.parentElement && b.parentElement.closest(BLOCK);
      if (b && b !== L.panel && L.panel.contains(b)) return b;
      break;
    }
    /* dans une marge : le bloc visible le plus proche */
    let best = null, bd = Infinity;
    for (const el of list) {
      const r = el.getBoundingClientRect(); if (!r.width && !r.height) continue;
      const dx = Math.max(r.left - cx, 0, cx - r.right), dy = Math.max(r.top - cy, 0, cy - r.bottom), d = dx * dx + dy * dy * 4;
      if (d < bd) { bd = d; best = el; }
    }
    return best;
  }
  function makeAnchor(L, cx, cy, ref) {
    const list = anchors(L), el = findAnchor(L, cx, cy, list);
    if (!el) return { i: -1, x: 0, y: 0 };
    const r = el.getBoundingClientRect();
    const a = { i: list.indexOf(el), g: sig(el), x: r1(r.left - ref.left), y: r1(r.top - ref.top) };
    if (el.matches(FIG)) a.w0 = r1(r.width);
    else { const w = wordAt(el, cx, cy); if (w) setWord(a, el, w); }
    return a;
  }
  /* Position actuelle d'une ancre (null si le bloc est masqué) */
  function resolve(a, list, sigs, ref, tc) {
    if (a.i < 0) return { x: a.x, y: a.y, s: 1 };
    const S = k => { if (!sigs.has(k)) sigs.set(k, sig(list[k])); return sigs.get(k); };
    let el = list[a.i] && S(a.i) === a.g ? list[a.i] : null;
    if (!el) {                                  /* contenu modifié : même bloc retrouvé ailleurs */
      let best = -1;
      for (let k = 0; k < list.length; k++) if (S(k) === a.g && (best < 0 || Math.abs(k - a.i) < Math.abs(best - a.i))) best = k;
      if (best >= 0) el = list[best];
    }
    if (!el) return { x: a.x, y: a.y, s: 1 };   /* introuvable : dernière position connue */
    const r = el.getBoundingClientRect(); if (!r.width && !r.height) return null;
    if (a.t !== undefined && !a.w0) {                 /* accroché à une lettre : il la suit */
      const w = wordRect(a, el, tc);
      if (w) return { x: w.left - ref.left - a.dx, y: w.top - ref.top - a.dy, s: 1, el };
    }
    return { x: r.left - ref.left, y: r.top - ref.top, s: a.w0 ? r.width / a.w0 : 1, el };
  }
  /* Anciennes annotations (sans lettre d'ancrage) : sur l'iPad, où elles ont été écrites et
     s'affichent au bon endroit, on retrouve la lettre sous leur premier point et on l'enregistre.
     Ensuite elles s'affichent aussi au bon endroit sur l'ordinateur. */
  const UPGRADE = () => window.DEV === "tablet";

  /* Clé de stockage d'un calque : l'onglet, ou « fc|carte|face » pour une flashcard */
  function skey(L) { if (!L.card) return L.tab; const k = L.getKey(); return k ? "fc|" + k + "|" + L.side : null; }
  const isHidden = L => !!L.panel.closest("[hidden]");

  /* ---------- Rendu ---------- */
  function pathD(p) {
    if (p.length <= 4) return "M" + p[0] + " " + p[1] + "L" + (p[2] ?? p[0] + .01) + " " + (p[3] ?? p[1]);
    let d = "M" + p[0] + " " + p[1];
    for (let i = 2; i < p.length - 2; i += 2) d += "Q" + p[i] + " " + p[i + 1] + " " + r1((p[i] + p[i + 2]) / 2) + " " + r1((p[i + 1] + p[i + 3]) / 2);
    return d + "L" + p[p.length - 2] + " " + p[p.length - 1];
  }
  const colorAttr = c => c === "ink" ? 'style="stroke:currentColor"' : 'stroke="' + c + '"';
  function pathEl(t, c, w) {
    const el = document.createElementNS(NS, "path");
    el.setAttribute("class", t === "hl" ? "ink-h" : "ink-p"); el.setAttribute("stroke-width", w);
    if (c === "ink") el.style.stroke = "currentColor"; else el.setAttribute("stroke", c);
    return el;
  }
  function draw(tab) {
    const L = layers.get(tab); if (!L) return;
    if (!L.panel.isConnected) { drop(tab); return; }
    if (!L.panel.contains(L.svg)) L.panel.appendChild(L.svg);   /* un onglet a réécrit son contenu */
    /* Flashcard : seule la face tournée vers soi montre et reçoit l'encre. On ne se fie pas à
       backface-visibility (Safari laisse voir l'encre du recto, à l'envers, à travers le verso) :
       la face cachée est masquée, et les deux le sont pendant la rotation. */
    const away = L.card && (L.side !== (L.card.classList.contains("flip") ? "back" : "front") || Date.now() - flipAt < 280);
    L.svg.classList.toggle("ink-away", !!away);
    const live = on && pref.show && !away;
    L.svg.classList.toggle("ink-live", live); L.svg.classList.toggle("ink-strict", live && (strict || pref.finger));
    if (!L.card) L.panel.classList.toggle("ink-on", live);
    L.cache = [];
    const key = skey(L);
    if (isHidden(L) || !pref.show || !D || !key) { L.svg.innerHTML = ""; return; }
    const ref = L.svg.getBoundingClientRect(), list = L.card ? [] : anchors(L), sigs = new Map(), tc = new Map(), W = L.panel.offsetWidth || 1;
    let h = "", p = "", upgraded = 0;
    for (const it of (D.tabs[key] || [])) {
      const o = it.a.c ? { x: 0, y: 0, s: W / 1000 } : resolve(it.a, list, sigs, ref, tc); if (!o) continue;
      if (o.el && it.a.t === undefined && !it.a.w0 && !it.a.nw && UPGRADE()) {
        const w = wordAt(o.el, ref.left + o.x + it.p[0], ref.top + o.y + it.p[1]);
        if (w) { setWord(it.a, o.el, w); const b = o.el.getBoundingClientRect(); o.x = b.left - ref.left; o.y = b.top - ref.top; }
        else it.a.nw = 1;                             /* dans une marge : rien à accrocher */
        upgraded++;
      }
      const pts = it.p.map((v, k) => r1((k % 2 ? o.y : o.x) + v * o.s)), w = r1(it.w * o.s);
      L.cache.push({ id: it.id, p: pts, w });
      const s = '<path data-id="' + it.id + '" class="' + (it.t === "hl" ? "ink-h" : "ink-p") + '" d="' + pathD(pts) + '" stroke-width="' + w + '" ' + colorAttr(it.c) + "/>";
      if (it.t === "hl") h += s; else p += s;
    }
    L.svg.innerHTML = "<g>" + h + "</g><g>" + p + "</g>";
    if (upgraded) changed();
    if (act && act.L === L && act.live) L.svg.appendChild(act.live);
  }
  const queued = new Set(); let raf = 0;
  function schedule(tab) {
    if (tab) queued.add(tab); else layers.forEach((_, t) => queued.add(t));
    if (raf) return;
    raf = requestAnimationFrame(() => { raf = 0; const q = [...queued]; queued.clear(); q.forEach(draw); syncUI(); });
  }
  function drawAll() { layers.forEach((_, t) => draw(t)); syncUI(); }

  /* ---------- Historique ---------- */
  function snap() { D.undo.push(JSON.stringify(D.tabs)); if (D.undo.length > 80) D.undo.shift(); D.redo = []; }
  function undo() { if (!D || !D.undo.length) return; D.redo.push(JSON.stringify(D.tabs)); D.tabs = JSON.parse(D.undo.pop()); changed(); drawAll(); }
  function redo() { if (!D || !D.redo.length) return; D.undo.push(JSON.stringify(D.tabs)); D.tabs = JSON.parse(D.redo.pop()); changed(); drawAll(); }

  /* ---------- Sauvegarde ---------- */
  const lsKey = id => "ink-" + id;                    /* hors « fiche-/hub- » : pas recopié dans users/{uid} */
  const fbDoc = id => FB.fs.doc(FB.db, "users", FB.uid, "boards", "ink-" + id);
  function setStatus(t, cls) { if (!dock) return; const el = dock.querySelector(".ink-st"); el.textContent = t; el.className = "ink-st " + (cls || ""); }
  function changed() { D.dirty = true; setStatus("Modifications…"); clearTimeout(D.tm); D.tm = setTimeout(save, 1500); }
  async function save() {
    const C = D; if (!C || !C.dirty) return; C.dirty = false; clearTimeout(C.tm);
    const data = JSON.stringify({ v: 1, tabs: C.tabs }), ts = Date.now();
    try { localStorage.setItem(lsKey(C.id), JSON.stringify({ ts, d: data })); } catch (e) {}
    const mine = () => D === C;
    if (data.length > MAXLEN) { if (mine()) setStatus("Trop d’annotations pour être synchronisées : efface quelques traits", "ko"); return; }
    if (!(window.FB && FB.fs && FB.uid)) { if (mine()) setStatus("Enregistré sur cet appareil", "warn"); return; }
    if (mine()) setStatus("Enregistrement…");
    try { await FB.fs.setDoc(fbDoc(C.id), { d: data, ts }); if (mine()) setStatus("Enregistré sur ton compte", "ok"); }
    catch (e) { if (mine()) setStatus(/permission/i.test(e && (e.code || e.message)) ? "Enregistré sur cet appareil (règles Firebase)" : "Hors ligne : enregistré sur cet appareil", "warn"); }
  }
  async function load(C) {
    let loc = null; try { loc = JSON.parse(localStorage.getItem(lsKey(C.id)) || "null"); } catch (e) {}
    const use = o => { try { const d = JSON.parse(o.d); C.tabs = d.tabs || {}; } catch (e) {} if (D === C) drawAll(); };
    if (loc) use(loc);
    if (!(window.FB && FB.fs && FB.uid)) return;
    try {
      const sn = await FB.fs.getDoc(fbDoc(C.id)); if (D !== C) return;
      if (sn.exists()) {
        const r = sn.data();
        if (!loc || (r.ts || 0) > (loc.ts || 0)) { use(r); try { localStorage.setItem(lsKey(C.id), JSON.stringify({ ts: r.ts, d: r.d })); } catch (e) {} }
        setStatus("Enregistré sur ton compte", "ok");
      }
      if (loc && (!sn.exists() || (sn.data().ts || 0) < loc.ts)) { C.dirty = true; save(); }
    } catch (e) { setStatus("Hors ligne : enregistré sur cet appareil", "warn"); }
  }
  function openChapter(id) {
    if (D && D.dirty) save();
    layers.forEach((_, t) => drop(t));
    D = { id, tabs: {}, dirty: false, tm: 0, undo: [], redo: [] };
    setStatus("");
    load(D);
  }

  /* ---------- Saisie : stylet, souris, doigt (option) ---------- */
  function down(e, L) {
    if (!on || !pref.show || act) return;
    if (e.pointerType === "touch" && !pref.finger) {
      if (!strict) return;                              /* le navigateur fait défiler la page */
      e.preventDefault(); try { L.svg.setPointerCapture(e.pointerId); } catch (er) {}
      act = { t: "scroll", id: e.pointerId, L, x: e.clientX, y: e.clientY }; return;
    }
    if (e.pointerType === "mouse" && e.button !== 0) return;
    if (!skey(L)) return;
    e.preventDefault();
    try { L.svg.setPointerCapture(e.pointerId); } catch (er) {}
    const ref = L.svg.getBoundingClientRect(), x = r1(e.clientX - ref.left), y = r1(e.clientY - ref.top);
    if (pref.tool === "eraser") { snap(); act = { t: "erase", id: e.pointerId, L, n: 0 }; erase(L, x, y); return; }
    const t = pref.tool === "hl" ? "hl" : "pen";
    const it = { id: newId(), t, c: pref.c[t], w: WIDTHS[t][pref.wi[t]], a: L.card ? { c: 1, x: 0, y: 0 } : makeAnchor(L, e.clientX, e.clientY, ref) };
    const live = pathEl(t, it.c, it.w); L.svg.appendChild(live);
    act = { t: "draw", id: e.pointerId, L, it, pts: [x, y], live };
    live.setAttribute("d", pathD(act.pts));
  }
  function move(e) {
    const A = act; if (!A || A.id !== e.pointerId) return;
    if (A.t === "scroll") { window.scrollBy(A.x - e.clientX, A.y - e.clientY); A.x = e.clientX; A.y = e.clientY; return; }
    const ref = A.L.svg.getBoundingClientRect();
    const evs = (e.getCoalescedEvents && e.getCoalescedEvents()) || [];
    for (const ev of (evs.length ? evs : [e])) {
      const x = ev.clientX - ref.left, y = ev.clientY - ref.top;
      if (A.t === "erase") { erase(A.L, x, y); continue; }
      const p = A.pts, lx = p[p.length - 2], ly = p[p.length - 1];
      if (Math.hypot(x - lx, y - ly) >= .8) p.push(r1(x), r1(y));
    }
    if (A.t === "draw") A.live.setAttribute("d", pathD(A.pts));
  }
  function up(e) {
    const A = act; if (!A || A.id !== e.pointerId) return; act = null;
    if (A.t !== "scroll") lastInk = Date.now();
    if (e.type === "pointercancel" && A.t === "draw" && e.pointerType === "pen" && !strict) { strict = true; drawAll(); }
    if (A.t === "draw") {
      A.live.remove();
      const p = A.pts; if (p.length === 2) p.push(p[0] + .1, p[1]);
      const it = A.it, key = skey(A.L); if (!key) return;
      if (it.a.c) { const k = 1000 / (A.L.panel.offsetWidth || 1); it.p = p.map(v => r1(v * k)); it.w = r1(it.w * k); }
      else it.p = p.map((v, k) => r1(v - (k % 2 ? it.a.y : it.a.x)));
      snap(); (D.tabs[key] = D.tabs[key] || []).push(it); changed(); draw(A.L.tab); syncUI();
    } else if (A.t === "erase") { if (!A.n) D.undo.pop(); else { changed(); syncUI(); } }
  }
  function segD(px, py, ax, ay, bx, by) { const dx = bx - ax, dy = by - ay, l = dx * dx + dy * dy; let t = l ? ((px - ax) * dx + (py - ay) * dy) / l : 0; t = Math.max(0, Math.min(1, t)); return Math.hypot(px - ax - t * dx, py - ay - t * dy); }
  function erase(L, x, y) {
    const tol = 8, gone = new Set();
    for (const c of L.cache) {
      const p = c.p, m = tol + c.w / 2;
      for (let i = 0; i < p.length - 2; i += 2) if (segD(x, y, p[i], p[i + 1], p[i + 2], p[i + 3]) <= m) { gone.add(c.id); break; }
    }
    const key = skey(L); if (!gone.size || !key) return;
    D.tabs[key] = (D.tabs[key] || []).filter(it => !gone.has(it.id));
    if (!D.tabs[key].length) delete D.tabs[key];
    act.n += gone.size; draw(L.tab);
  }
  let lastInk = 0, flipAt = 0, flipTm = 0;
  window.addEventListener("pointermove", move);
  window.addEventListener("pointerup", up);
  window.addEventListener("pointercancel", up);
  /* Safari (iPad) : l'Apple Pencil ferait défiler la page ; le doigt, lui, continue de défiler */
  function stylusGuard(e) { if (on && pref.show && [...e.touches].some(t => t.touchType === "stylus")) e.preventDefault(); }

  /* ---------- Calques par onglet ---------- */
  function drop(tab) {
    const L = layers.get(tab); if (!L) return;
    if (L.ro) L.ro.disconnect(); if (L.mo) L.mo.disconnect(); if (L.row) L.row.remove(); L.svg.remove(); if (!L.card) L.panel.classList.remove("ink-host", "ink-on");
    if (act && act.L === L) act = null;
    layers.delete(tab);
  }
  function attach(p, tab) {
    if (!isAdmin() || SKIP_TABS[tab] || !p) return;
    const id = curId(); if (!id) return;
    if (!D || D.id !== id) openChapter(id);
    const old = layers.get(tab);
    if (old && old.panel === p) { schedule(tab); return; }
    if (old) drop(tab);
    const svg = document.createElementNS(NS, "svg"); svg.setAttribute("class", "ink-layer"); svg.setAttribute("aria-hidden", "true");
    p.classList.add("ink-host"); p.appendChild(svg);
    wire({ tab, panel: p, svg, cache: [] });
    ensureDock(); dock.hidden = false; syncUI(); schedule(tab);
  }
  function wire(L) {
    layers.set(L.tab, L);
    L.svg.addEventListener("pointerdown", e => down(e, L));
    L.svg.addEventListener("touchstart", stylusGuard, { passive: false });
    L.svg.addEventListener("touchmove", stylusGuard, { passive: false });
    /* un trait au stylet ne doit pas retourner la carte ; un appui au doigt, si */
    L.svg.addEventListener("click", e => { if (on && pref.show && Date.now() - lastInk < 500) e.stopPropagation(); });
    if ("ResizeObserver" in window) { L.ro = new ResizeObserver(() => schedule(L.tab)); L.ro.observe(L.panel); }
  }
  /* Flashcards : card = .card (contient .face.front et .face.back), getKey() = identifiant de la carte affichée */
  function flash(card, getKey) {
    if (!isAdmin() || !card) return;
    const id = curId(); if (!id) return;
    if (!D || D.id !== id) openChapter(id);
    for (const side of ["front", "back"]) {
      const face = card.querySelector(".face." + side); if (!face) continue;
      const tab = "fc-" + side; drop(tab);
      const svg = document.createElementNS(NS, "svg"); svg.setAttribute("class", "ink-layer ink-card"); svg.setAttribute("aria-hidden", "true");
      face.appendChild(svg);
      wire({ tab, panel: face, svg, cache: [], card, side, getKey });
    }
    /* carte retournée → l'autre face prend le relais */
    const L0 = layers.get("fc-front");
    if (L0 && "MutationObserver" in window) {
      let was = card.classList.contains("flip");
      L0.mo = new MutationObserver(() => {
        const f = card.classList.contains("flip"); if (f === was) return; was = f;
        flipAt = Date.now(); layers.forEach(L => { if (L.card) L.svg.classList.add("ink-away"); });
        clearTimeout(flipTm); flipTm = setTimeout(() => schedule(), 300);
      });
      L0.mo.observe(card, { attributes: true, attributeFilter: ["class"] });
    }
    /* Boutons sous la carte : effacer l'écriture de cette carte / de toutes les cartes */
    const stage = card.parentElement;
    if (stage && L0) {
      const row = document.createElement("div"); row.className = "fc-actions ink-fc-row";
      row.innerHTML = '<button type="button" class="btn" data-ic="one">' + ico("eraser") + '<span>Effacer l’écriture de cette carte</span></button>' +
        '<button type="button" class="btn" data-ic="all">' + ico("trash") + '<span>Effacer l’écriture de toutes les cartes</span></button>';
      stage.appendChild(row); L0.row = row;
      row.addEventListener("click", e => {
        const b = e.target.closest("button"); if (!b || b.disabled || !D) return;
        const keys = b.dataset.ic === "one" ? ["fc-front", "fc-back"].map(t => layers.get(t)).filter(Boolean).map(skey).filter(Boolean) : Object.keys(D.tabs).filter(k => k.startsWith("fc|"));
        if (!keys.some(k => (D.tabs[k] || []).length)) return;
        const lab = b.querySelector("span"), txt = b.dataset.ic === "one" ? "Effacer l’écriture de cette carte" : "Effacer l’écriture de toutes les cartes";
        if (!b.dataset.armed) { b.dataset.armed = "1"; lab.textContent = "Confirmer ?"; setTimeout(() => { if (b.isConnected) { delete b.dataset.armed; lab.textContent = txt; } }, 3000); return; }
        delete b.dataset.armed; lab.textContent = txt;
        snap(); keys.forEach(k => delete D.tabs[k]); changed(); drawAll();
      });
    }
    ensureDock(); dock.hidden = false; syncUI(); schedule();
  }
  window.addEventListener("resize", () => schedule());
  document.addEventListener("scroll", e => {           /* tableaux qui défilent horizontalement, etc. */
    const t = e.target; if (!t || t === document || !t.closest) return;
    layers.forEach((L, tab) => { if (L.panel.contains(t)) schedule(tab); });
  }, true);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => schedule());
  window.addEventListener("load", () => schedule());

  /* ---------- Barre d'outils (admin) ---------- */
  function visibleTab() { for (const [t, L] of layers) if (!L.card && !isHidden(L) && L.panel.isConnected) return t; return null; }
  /* Flashcard affichée ? → ses deux faces */
  function cardLayers() { const F = layers.get("fc-front"); return F && F.panel.isConnected && !isHidden(F) ? [F, layers.get("fc-back")].filter(Boolean) : null; }
  const clearLabel = () => cardLayers() ? "Effacer la carte" : "Effacer l’onglet";
  function setOn(v) {
    on = !!v; if (on && !pref.show) { pref.show = true; savePrefs(); }
    if (!on && act) { if (act.live) act.live.remove(); act = null; }
    if (on) { const s = window.getSelection && window.getSelection(); if (s) s.removeAllRanges(); }
    drawAll();
  }
  function ensureDock() {
    if (dock) return;
    dock = document.createElement("div"); dock.className = "ink-dock"; dock.hidden = true;
    dock.setAttribute("role", "toolbar"); dock.setAttribute("aria-label", "Annoter le cours au stylet");
    dock.innerHTML =
      '<button type="button" class="ink-main" data-a="on" title="Écrire sur le cours (Échap pour arrêter)">' + ico("pen") + '<span>Annoter</span></button>' +
      '<button type="button" class="ink-b" data-a="show"></button>' +
      '<div class="ink-tools">' +
        '<span class="ink-sep"></span>' +
        [["pen", "Stylo (P)"], ["hl", "Surligneur (H)"], ["eraser", "Gomme (E)"]].map(([t, l]) => '<button type="button" class="ink-b" data-tool="' + t + '" title="' + l + '" aria-label="' + l + '">' + ico(t) + "</button>").join("") +
        '<span class="ink-sep"></span><span class="ink-opts"></span><span class="ink-sep"></span>' +
        '<button type="button" class="ink-b" data-a="undo" title="Annuler (Ctrl/⌘ Z)" aria-label="Annuler">' + ico("undo") + "</button>" +
        '<button type="button" class="ink-b" data-a="redo" title="Rétablir" aria-label="Rétablir">' + ico("redo") + "</button>" +
        '<button type="button" class="ink-b" data-a="finger" title="Dessiner aussi au doigt (sinon le doigt fait défiler la page)" aria-label="Dessiner au doigt">' + ico("finger") + "</button>" +
        '<button type="button" class="ink-b ink-flip" data-a="flip" title="Retourner la carte (Espace)" hidden>↺<span>Retourner</span></button>' +
        '<button type="button" class="ink-b ink-clear" data-a="clear" title="Effacer toutes les annotations de cet onglet">' + ico("trash") + "<span>Effacer l’onglet</span></button>" +
        '<button type="button" class="ink-b" data-a="off" title="Arrêter d’annoter (Échap)" aria-label="Arrêter d’annoter">' + ico("close") + "</button>" +
      "</div><span class=\"ink-st\"></span>";
    document.body.appendChild(dock);
    dock.addEventListener("pointerdown", e => { if (e.target.closest("button")) e.preventDefault(); });
    dock.addEventListener("click", e => {
      const b = e.target.closest("button"); if (!b) return;
      if (b.dataset.tool) { pref.tool = b.dataset.tool; savePrefs(); syncUI(); return; }
      if (b.dataset.c) { pref.c[pref.tool === "hl" ? "hl" : "pen"] = b.dataset.c; savePrefs(); syncUI(); return; }
      if (b.dataset.w) { pref.wi[pref.tool === "hl" ? "hl" : "pen"] = +b.dataset.w; savePrefs(); syncUI(); return; }
      const a = b.dataset.a;
      if (a === "on") setOn(!on);
      else if (a === "off") setOn(false);
      else if (a === "show") { pref.show = !pref.show; if (!pref.show) on = false; savePrefs(); drawAll(); }
      else if (a === "undo") undo(); else if (a === "redo") redo();
      else if (a === "finger") { pref.finger = !pref.finger; savePrefs(); drawAll(); }
      else if (a === "flip") { const C = cardLayers(); if (C) C[0].card.click(); }
      else if (a === "clear") {
        const C = cardLayers(), keys = C ? C.map(skey).filter(Boolean) : [visibleTab()].filter(Boolean);
        if (!D || !keys.some(k => (D.tabs[k] || []).length)) return;
        const lab = b.querySelector("span");
        if (!b.dataset.armed) { b.dataset.armed = "1"; lab.textContent = "Confirmer ?"; setTimeout(() => { if (b.isConnected) { delete b.dataset.armed; lab.textContent = clearLabel(); } }, 3000); return; }
        delete b.dataset.armed; lab.textContent = clearLabel();
        snap(); keys.forEach(k => delete D.tabs[k]); changed(); drawAll();
      }
    });
  }
  function syncUI() {
    if (!dock) return;
    const n = D ? Object.values(D.tabs).reduce((s, a) => s + a.length, 0) : 0;
    dock.classList.toggle("on", on);
    const main = dock.querySelector(".ink-main"); main.setAttribute("aria-pressed", on); main.querySelector("span").textContent = "Annoter";
    const sb = dock.querySelector('[data-a="show"]');
    sb.innerHTML = ico(pref.show ? "eye" : "eyeoff") + (n ? "<b>" + n + "</b>" : "");
    sb.setAttribute("aria-pressed", !pref.show);
    sb.title = pref.show ? "Masquer les annotations" : "Afficher les annotations";
    sb.setAttribute("aria-label", sb.title + (n ? " (" + n + " traits sur ce chapitre)" : ""));
    dock.querySelectorAll("[data-tool]").forEach(b => b.setAttribute("aria-pressed", b.dataset.tool === pref.tool));
    dock.querySelector('[data-a="finger"]').setAttribute("aria-pressed", pref.finger);
    const F = layers.get("fc-front");
    if (F && F.row) {
      const one = ["fc-front", "fc-back"].map(t => layers.get(t)).filter(Boolean).map(skey).some(k => k && D && (D.tabs[k] || []).length);
      const all = !!D && Object.keys(D.tabs).some(k => k.startsWith("fc|") && D.tabs[k].length);
      F.row.querySelector('[data-ic="one"]').disabled = !one; F.row.querySelector('[data-ic="all"]').disabled = !all;
      F.row.hidden = !all;
    }
    const onCard = !!cardLayers(); dock.querySelector('[data-a="flip"]').hidden = !onCard;
    const cl = dock.querySelector('[data-a="clear"]'); if (!cl.dataset.armed) { cl.querySelector("span").textContent = clearLabel(); cl.title = onCard ? "Effacer ce qui est écrit sur cette carte (recto et verso)" : "Effacer toutes les annotations de cet onglet"; }
    dock.querySelector('[data-a="undo"]').disabled = !(D && D.undo.length);
    dock.querySelector('[data-a="redo"]').disabled = !(D && D.redo.length);
    const k = pref.tool === "hl" ? "hl" : "pen", box = dock.querySelector(".ink-opts");
    if (pref.tool === "eraser") { box.innerHTML = '<span class="ink-hint">Passe sur un trait pour l’effacer</span>'; return; }
    box.innerHTML = (k === "hl" ? HLC : PEN).map(c => '<button type="button" class="ink-c' + (c === "ink" ? " ink-c-ink" : "") + '" data-c="' + c + '"' + (c === "ink" ? "" : ' style="--c:' + c + '"') + ' aria-label="Couleur ' + (c === "ink" ? "encre" : c) + '" aria-pressed="' + (c === pref.c[k]) + '"></button>').join("") +
      '<span class="ink-sep"></span>' + WIDTHS[k].map((w, i) => '<button type="button" class="ink-w" data-w="' + i + '" aria-label="' + ["Fin", "Moyen", "Épais"][i] + '" aria-pressed="' + (pref.wi[k] === i) + '"><i style="height:' + (k === "hl" ? 4 + i * 3 : 2 + i * 2) + 'px"></i></button>').join("");
  }
  document.addEventListener("keydown", e => {
    if (!on || !dock || dock.hidden || document.documentElement.classList.contains("wb-lock")) return;
    if (/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName) || e.target.isContentEditable) return;
    const k = e.key.toLowerCase(), mod = e.metaKey || e.ctrlKey;
    if (k === "escape") { setOn(false); return; }
    if (mod && k === "z") { e.preventDefault(); e.shiftKey ? redo() : undo(); return; }
    if (mod && k === "y") { e.preventDefault(); redo(); return; }
    const T = { p: "pen", h: "hl", e: "eraser" }[k];
    if (!mod && T) { pref.tool = T; savePrefs(); syncUI(); }
  });
  /* Changement de page : on enregistre, on coupe le mode dessin ; le chapitre suivant rappelle attach() */
  window.addEventListener("hashchange", () => {
    if (D && D.dirty) save();
    setOn(false); layers.forEach((_, t) => drop(t));
    if (dock) dock.hidden = true;
  });
  window.addEventListener("pagehide", () => { if (D && D.dirty) save(); });
  document.addEventListener("visibilitychange", () => { if (document.visibilityState === "hidden" && D && D.dirty) save(); });

  window.INK = { attach, flash, refresh: () => schedule() };
})();
