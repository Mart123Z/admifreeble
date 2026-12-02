/* Tableau blanc par fiche (compte admin uniquement) : texte, dessin (Apple Pencil, doigt, souris), surligneur, formes, sélection, gomme, zoom.
   Sauvegarde : localStorage (cache de l'appareil) + Firestore users/{uid}/boards/{fiche}. */
(function () {
  const NS = "http://www.w3.org/2000/svg";
  const PEN = ["#1F2328", "#D93025", "#1A73E8", "#188038", "#E37400", "#8E24AA"];
  const HL = ["#FFE14D", "#9BE88F", "#FF9BD2", "#8CD3FF", "#FFB570"];
  const WIDTHS = { pen: [2, 4, 8], hl: [14, 22, 34], shape: [2, 4, 7], text: [16, 24, 36] };
  const MAXLEN = 900000;
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  const r1 = v => Math.round(v * 10) / 10;
  const uid = () => Math.random().toString(36).slice(2, 9);
  const I = {
    select: '<path d="M5 3l14 8-6 1.5L10 19z"/>',
    hand: '<path d="M8 11V5.5a1.5 1.5 0 013 0V11m0-1V4.5a1.5 1.5 0 013 0V11m0-.5V6a1.5 1.5 0 013 0v7a7 7 0 01-7 7h-.5a6 6 0 01-4.9-2.5L4 14.5a1.6 1.6 0 012.5-2L8 14"/>',
    pen: '<path d="M4 20l4-1 11-11-3-3L5 16z"/><path d="M14 6l3 3"/>',
    hl: '<path d="M9 15l-3 3h5l1-1"/><path d="M10 14l7-9 3 3-9 7z"/><path d="M4 21h16" stroke-width="3" opacity=".45"/>',
    text: '<path d="M5 6V4h14v2M12 4v16M9 20h6"/>',
    rect: '<rect x="4" y="6" width="16" height="12" rx="1.5"/>',
    ell: '<ellipse cx="12" cy="12" rx="8.5" ry="6.5"/>',
    line: '<path d="M5 19L19 5"/>',
    arrow: '<path d="M5 19L19 5M10 5h9v9"/>',
    eraser: '<path d="M8 20h12M5.5 15.5l9-9a2 2 0 012.8 0l1.2 1.2a2 2 0 010 2.8L12 17h-4z"/>',
    undo: '<path d="M9 14L4 9l5-5"/><path d="M4 9h10a6 6 0 010 12h-3"/>',
    redo: '<path d="M15 14l5-5-5-5"/><path d="M20 9H10a6 6 0 000 12h3"/>',
    trash: '<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>',
    minus: '<path d="M6 12h12"/>', plus: '<path d="M12 6v12M6 12h12"/>', fit: '<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>',
    close: '<path d="M6 6l12 12M18 6L6 18"/>'
  };
  const ico = k => '<svg viewBox="0 0 24 24" aria-hidden="true">' + I[k] + "</svg>";
  const TOOLS = [["select", "Sélectionner (V)"], ["hand", "Déplacer la vue (espace)"], ["pen", "Stylo (P)"], ["hl", "Surligneur (H)"], ["text", "Texte (T)"], ["rect", "Rectangle (R)"], ["ell", "Ellipse (O)"], ["line", "Trait (L)"], ["arrow", "Flèche (A)"], ["eraser", "Gomme (E)"]];
  const KEYS = { v: "select", p: "pen", h: "hl", t: "text", r: "rect", o: "ell", l: "line", a: "arrow", e: "eraser" };

  let S = null; // état du tableau ouvert

  /* ---------- Géométrie ---------- */
  function bb(it) {
    if (it.t === "text") { const b = S && S.tb[it.id]; if (b) return b; const L = it.txt.split("\n"); return { x: it.x, y: it.y, w: Math.max(...L.map(l => l.length)) * it.s * .56 + 4, h: L.length * it.s * 1.25 }; }
    let xs, ys;
    if (it.p) { xs = []; ys = []; for (let i = 0; i < it.p.length; i += 2) { xs.push(it.p[i]); ys.push(it.p[i + 1]); } }
    else { xs = [it.x1, it.x2]; ys = [it.y1, it.y2]; }
    const h = (it.w || 2) / 2, x = Math.min(...xs) - h, y = Math.min(...ys) - h;
    return { x, y, w: Math.max(...xs) + h - x, h: Math.max(...ys) + h - y };
  }
  function segD(px, py, ax, ay, bx, by) { const dx = bx - ax, dy = by - ay, L = dx * dx + dy * dy; let t = L ? ((px - ax) * dx + (py - ay) * dy) / L : 0; t = Math.max(0, Math.min(1, t)); return Math.hypot(px - ax - t * dx, py - ay - t * dy); }
  function hit(it, x, y, tol) {
    const b = bb(it);
    if (x < b.x - tol || y < b.y - tol || x > b.x + b.w + tol || y > b.y + b.h + tol) return false;
    if (it.t === "text" || it.t === "rect" || it.t === "ell") return true;
    if (it.p) { const p = it.p, m = tol + it.w / 2; if (p.length === 2) return Math.hypot(x - p[0], y - p[1]) <= m; for (let i = 0; i < p.length - 2; i += 2) if (segD(x, y, p[i], p[i + 1], p[i + 2], p[i + 3]) <= m) return true; return false; }
    return segD(x, y, it.x1, it.y1, it.x2, it.y2) <= tol + it.w / 2;
  }
  function union(ids) { let x1 = Infinity, y1 = Infinity, x2 = -Infinity, y2 = -Infinity; S.items.forEach(it => { if (!ids.has(it.id)) return; const b = bb(it); x1 = Math.min(x1, b.x); y1 = Math.min(y1, b.y); x2 = Math.max(x2, b.x + b.w); y2 = Math.max(y2, b.y + b.h); }); return x1 === Infinity ? null : { x: x1, y: y1, w: x2 - x1, h: y2 - y1 }; }
  function moveIt(it, dx, dy) { if (it.p) it.p = it.p.map((v, i) => r1(v + (i % 2 ? dy : dx))); else if (it.t === "text") { it.x = r1(it.x + dx); it.y = r1(it.y + dy); } else { it.x1 = r1(it.x1 + dx); it.x2 = r1(it.x2 + dx); it.y1 = r1(it.y1 + dy); it.y2 = r1(it.y2 + dy); } }
  function scaleIt(it, ax, ay, f) { const X = v => r1(ax + (v - ax) * f), Y = v => r1(ay + (v - ay) * f); if (it.p) it.p = it.p.map((v, i) => i % 2 ? Y(v) : X(v)); else if (it.t === "text") { it.x = X(it.x); it.y = Y(it.y); it.s = r1(Math.max(6, it.s * f)); } else { it.x1 = X(it.x1); it.x2 = X(it.x2); it.y1 = Y(it.y1); it.y2 = Y(it.y2); } }

  /* ---------- Rendu SVG ---------- */
  function pathD(p) {
    if (p.length <= 4) return "M" + p[0] + " " + p[1] + "L" + (p[2] ?? p[0] + .01) + " " + (p[3] ?? p[1]);
    let d = "M" + p[0] + " " + p[1];
    for (let i = 2; i < p.length - 2; i += 2) { const mx = r1((p[i] + p[i + 2]) / 2), my = r1((p[i + 1] + p[i + 3]) / 2); d += "Q" + p[i] + " " + p[i + 1] + " " + mx + " " + my; }
    return d + "L" + p[p.length - 2] + " " + p[p.length - 1];
  }
  function svgOf(it) {
    const st = 'stroke="' + it.c + '" stroke-width="' + it.w + '" fill="none" stroke-linecap="round" stroke-linejoin="round"';
    if (it.t === "pen") return '<path data-id="' + it.id + '" d="' + pathD(it.p) + '" ' + st + "/>";
    if (it.t === "hl") return '<path data-id="' + it.id + '" d="' + pathD(it.p) + '" ' + st + ' stroke-opacity=".42"/>';
    const x = Math.min(it.x1 ?? 0, it.x2 ?? 0), y = Math.min(it.y1 ?? 0, it.y2 ?? 0), w = Math.abs((it.x2 ?? 0) - (it.x1 ?? 0)), h = Math.abs((it.y2 ?? 0) - (it.y1 ?? 0));
    if (it.t === "rect") return '<rect data-id="' + it.id + '" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="3" ' + st + "/>";
    if (it.t === "ell") return '<ellipse data-id="' + it.id + '" cx="' + r1(x + w / 2) + '" cy="' + r1(y + h / 2) + '" rx="' + r1(w / 2) + '" ry="' + r1(h / 2) + '" ' + st + "/>";
    if (it.t === "line") return '<line data-id="' + it.id + '" x1="' + it.x1 + '" y1="' + it.y1 + '" x2="' + it.x2 + '" y2="' + it.y2 + '" ' + st + "/>";
    if (it.t === "arrow") {
      const a = Math.atan2(it.y2 - it.y1, it.x2 - it.x1), L = Math.max(10, it.w * 4), s = .45;
      const hx1 = r1(it.x2 - L * Math.cos(a - s)), hy1 = r1(it.y2 - L * Math.sin(a - s)), hx2 = r1(it.x2 - L * Math.cos(a + s)), hy2 = r1(it.y2 - L * Math.sin(a + s));
      return '<g data-id="' + it.id + '"><line x1="' + it.x1 + '" y1="' + it.y1 + '" x2="' + it.x2 + '" y2="' + it.y2 + '" ' + st + '/><path d="M' + hx1 + " " + hy1 + "L" + it.x2 + " " + it.y2 + "L" + hx2 + " " + hy2 + '" ' + st + "/></g>";
    }
    if (it.t === "text") return '<text data-id="' + it.id + '" x="' + it.x + '" y="' + it.y + '" font-size="' + it.s + '" fill="' + it.c + '" class="wb-tx">' + it.txt.split("\n").map((l, i) => '<tspan x="' + it.x + '" dy="' + (i ? r1(it.s * 1.25) : r1(it.s * .92)) + '">' + (esc(l) || " ") + "</tspan>").join("") + "</text>";
    return "";
  }
  function render() {
    const hls = S.items.filter(i => i.t === "hl"), rest = S.items.filter(i => i.t !== "hl");
    S.gItems.innerHTML = hls.map(svgOf).join("") + rest.map(svgOf).join("");
    S.tb = {};
    S.gItems.querySelectorAll("text[data-id]").forEach(t => { try { const b = t.getBBox(); S.tb[t.dataset.id] = { x: b.x - 2, y: b.y - 2, w: b.width + 4, h: b.height + 4 }; } catch (e) {} });
    renderSel(); updEmpty();
  }
  function renderSel() {
    const k = S.view.k; let h = "";
    if (S.marq) { const m = S.marq; h += '<rect class="wb-marq" x="' + Math.min(m.x1, m.x2) + '" y="' + Math.min(m.y1, m.y2) + '" width="' + Math.abs(m.x2 - m.x1) + '" height="' + Math.abs(m.y2 - m.y1) + '"/>'; }
    const b = S.sel.size ? union(S.sel) : null;
    if (b) { const p = 6 / k, hs = 12 / k; h += '<rect class="wb-selbox" x="' + (b.x - p) + '" y="' + (b.y - p) + '" width="' + (b.w + 2 * p) + '" height="' + (b.h + 2 * p) + '"/><rect class="wb-handle" data-h="1" x="' + (b.x + b.w + p - hs / 2) + '" y="' + (b.y + b.h + p - hs / 2) + '" width="' + hs + '" height="' + hs + '" rx="' + 2 / k + '"/>'; }
    S.gSel.innerHTML = h;
    S.root.querySelector(".wb-selbar").hidden = !S.sel.size;
  }
  function applyView() {
    const v = S.view;
    S.gWorld.setAttribute("transform", "translate(" + v.x + " " + v.y + ") scale(" + v.k + ")");
    const g = 28 * v.k; S.stage.style.backgroundSize = g + "px " + g + "px"; S.stage.style.backgroundPosition = v.x + "px " + v.y + "px";
    S.root.querySelector(".wb-zv").textContent = Math.round(v.k * 100) + " %";
    renderSel(); if (S.ed) placeEditor();
  }
  function updEmpty() { S.root.querySelector(".wb-empty").hidden = S.items.length > 0; }

  /* ---------- Historique ---------- */
  function snap() { S.undo.push(JSON.stringify(S.items)); if (S.undo.length > 80) S.undo.shift(); S.redo = []; updHist(); }
  function updHist() { S.root.querySelector('[data-a="undo"]').disabled = !S.undo.length; S.root.querySelector('[data-a="redo"]').disabled = !S.redo.length; }
  function undo() { if (!S.undo.length) return; S.redo.push(JSON.stringify(S.items)); S.items = JSON.parse(S.undo.pop()); S.sel.clear(); render(); updHist(); changed(); }
  function redo() { if (!S.redo.length) return; S.undo.push(JSON.stringify(S.items)); S.items = JSON.parse(S.redo.pop()); S.sel.clear(); render(); updHist(); changed(); }

  /* ---------- Sauvegarde ---------- */
  const lsKey = id => "wb-" + id;
  function status(t, cls) { const el = S.root.querySelector(".wb-st"); el.textContent = t; el.className = "wb-st " + (cls || ""); }
  function changed() { S.dirty = true; status("Modifications…"); clearTimeout(S.tm); S.tm = setTimeout(save, 1500); }
  async function save() {
    if (!S || !S.dirty) return; S.dirty = false; clearTimeout(S.tm);
    const id = S.id, data = JSON.stringify({ v: 1, items: S.items, view: S.view }), ts = Date.now();
    try { localStorage.setItem(lsKey(id), JSON.stringify({ ts, d: data })); } catch (e) {}
    if (data.length > MAXLEN) { status("Tableau trop lourd pour être synchronisé : efface quelques tracés", "ko"); return; }
    if (!(window.FB && FB.fs && FB.uid)) { status("Enregistré sur cet appareil", "warn"); return; }
    status("Enregistrement…");
    try { await FB.fs.setDoc(FB.fs.doc(FB.db, "users", FB.uid, "boards", id), { d: data, ts }); if (S && S.id === id) status("Enregistré sur ton compte", "ok"); }
    catch (e) { if (S && S.id === id) status(/permission/i.test(e && (e.code || e.message)) ? "Enregistré sur cet appareil (règles Firebase à mettre à jour)" : "Hors ligne : enregistré sur cet appareil", "warn"); }
  }
  async function load(id) {
    let loc = null; try { loc = JSON.parse(localStorage.getItem(lsKey(id)) || "null"); } catch (e) {}
    const use = o => { try { const d = JSON.parse(o.d); S.items = d.items || []; if (d.view) S.view = d.view; render(); applyView(); } catch (e) {} };
    if (loc) use(loc);
    if (window.FB && FB.fs && FB.uid) {
      try { const sn = await FB.fs.getDoc(FB.fs.doc(FB.db, "users", FB.uid, "boards", id)); if (!S || S.id !== id) return;
        if (sn.exists()) { const r = sn.data(); if (!loc || (r.ts || 0) > (loc.ts || 0)) { use(r); try { localStorage.setItem(lsKey(id), JSON.stringify({ ts: r.ts, d: r.d })); } catch (e) {} } status("Enregistré sur ton compte", "ok"); }
        else status(loc ? "Enregistré sur cet appareil" : "Nouveau tableau", loc ? "warn" : "");
        if (loc && (!sn.exists() || (sn.data().ts || 0) < loc.ts)) { S.dirty = true; save(); }
      } catch (e) { status("Hors ligne : enregistré sur cet appareil", "warn"); }
    }
  }

  /* ---------- Éditeur de texte ---------- */
  function openEditor(it, isNew) {
    closeEditor();
    const ta = document.createElement("textarea"); ta.className = "wb-ed"; ta.value = it.txt || ""; ta.spellcheck = true;
    S.stage.appendChild(ta); S.ed = { ta, it, isNew }; placeEditor();
    if (!isNew) { S.items = S.items.filter(x => x.id !== it.id); render(); }
    const grow = () => { ta.style.height = "auto"; ta.style.height = ta.scrollHeight + "px"; ta.style.width = "auto"; ta.style.width = Math.max(120, ta.scrollWidth + 8) + "px"; };
    ta.addEventListener("input", grow); ta.addEventListener("keydown", e => { if (e.key === "Escape") { e.stopPropagation(); closeEditor(); } });
    ta.addEventListener("blur", () => setTimeout(() => { if (S && S.ed && S.ed.ta === ta) closeEditor(); }, 0));
    grow(); setTimeout(() => ta.focus(), 0);
  }
  function placeEditor() { const { ta, it } = S.ed, v = S.view; ta.style.left = (it.x * v.k + v.x) + "px"; ta.style.top = (it.y * v.k + v.y) + "px"; ta.style.fontSize = it.s * v.k + "px"; ta.style.color = it.c; }
  function closeEditor() {
    if (!S || !S.ed) return; const { ta, it, isNew } = S.ed; S.ed = null; const txt = ta.value.replace(/\s+$/, ""); ta.remove();
    if (txt) { if (isNew) snap(); it.txt = txt; S.items.push(it); render(); changed(); }
    else if (!isNew) { render(); changed(); }
  }

  /* ---------- Entrées (stylet, doigt, souris) ---------- */
  function toW(e) { const r = S.svg.getBoundingClientRect(); return { x: (e.clientX - r.left - S.view.x) / S.view.k, y: (e.clientY - r.top - S.view.y) / S.view.k, sx: e.clientX - r.left, sy: e.clientY - r.top }; }
  function setTool(t) {
    if (S.ed) closeEditor(); S.tool = t; if (t !== "select") { S.sel.clear(); renderSel(); }
    S.root.querySelectorAll("[data-tool]").forEach(b => b.setAttribute("aria-pressed", b.dataset.tool === t ? "true" : "false"));
    S.stage.dataset.tool = t; opts();
  }
  function kind(t) { return t === "hl" ? "hl" : t === "pen" ? "pen" : t === "text" ? "text" : "shape"; }
  function opts() {
    const k = kind(S.tool), box = S.root.querySelector(".wb-opts");
    if (S.tool === "select" || S.tool === "hand" || S.tool === "eraser") { box.hidden = true; return; }
    box.hidden = false;
    const pal = k === "hl" ? HL : PEN, cur = S.color[k === "hl" ? "hl" : "ink"];
    box.innerHTML = pal.map(c => '<button class="wb-c" data-c="' + c + '" style="--c:' + c + '" aria-label="Couleur ' + c + '" aria-pressed="' + (c === cur) + '"></button>').join("") + '<span class="wb-sep"></span>' +
      WIDTHS[k].map((w, i) => '<button class="wb-w" data-w="' + i + '" aria-label="' + ["Fin", "Moyen", "Épais"][i] + '" aria-pressed="' + (S.wi[k] === i) + '"><i style="height:' + (k === "text" ? 4 + i * 3 : Math.min(14, 2 + i * 4)) + 'px"></i></button>').join("");
  }
  function startPan(e) { S.gest = { t: "pan", id: e.pointerId, sx: e.clientX, sy: e.clientY, vx: S.view.x, vy: S.view.y }; }
  function startPinch() {
    const [a, b] = [...S.touch.values()], r = S.svg.getBoundingClientRect();
    const cx = (a.x + b.x) / 2 - r.left, cy = (a.y + b.y) / 2 - r.top;
    S.gest = { t: "pinch", d0: Math.hypot(a.x - b.x, a.y - b.y) || 1, wx: (cx - S.view.x) / S.view.k, wy: (cy - S.view.y) / S.view.k, k0: S.view.k };
  }
  function cancelAction() { if (!S.act) return; if (S.act.live) S.act.live.remove(); if (S.act.snapTaken) { S.items = JSON.parse(S.undo.pop()); updHist(); } S.act = null; S.marq = null; render(); }
  const clampK = k => Math.max(.1, Math.min(6, k));
  function zoomAt(sx, sy, k) { k = clampK(k); const v = S.view, wx = (sx - v.x) / v.k, wy = (sy - v.y) / v.k; v.k = k; v.x = sx - wx * k; v.y = sy - wy * k; applyView(); S.viewDirty = true; }

  function down(e) {
    if (e.target.closest(".wb-ed")) return;
    if (e.pointerType === "pen") S.penSeen = true;
    if (S.ed) { closeEditor(); if (S.tool === "text") return; }
    if (e.pointerType === "touch") {
      S.touch.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (S.touch.size >= 2) { cancelAction(); startPinch(); return; }
      if (S.penSeen || S.tool === "hand") { startPan(e); return; }
    } else if (e.button === 1 || (e.button === 0 && (S.space || S.tool === "hand"))) { startPan(e); e.preventDefault(); return; }
    else if (e.button !== 0) return;
    e.preventDefault();
    try { S.svg.setPointerCapture(e.pointerId); } catch (er) {}
    const P = toW(e), k = S.view.k, t = S.tool;
    if (t === "pen" || t === "hl") {
      const kd = kind(t), it = { id: uid(), t, c: S.color[t === "hl" ? "hl" : "ink"], w: WIDTHS[kd][S.wi[kd]], p: [r1(P.x), r1(P.y)] };
      const live = document.createElementNS(NS, "path"); live.setAttribute("fill", "none"); live.setAttribute("stroke", it.c); live.setAttribute("stroke-width", it.w); live.setAttribute("stroke-linecap", "round"); live.setAttribute("stroke-linejoin", "round"); if (t === "hl") live.setAttribute("stroke-opacity", ".42");
      S.gItems.appendChild(live); S.act = { t: "draw", id: e.pointerId, it, live }; live.setAttribute("d", pathD(it.p));
    } else if (["rect", "ell", "line", "arrow"].includes(t)) {
      const it = { id: uid(), t, c: S.color.ink, w: WIDTHS.shape[S.wi.shape], x1: r1(P.x), y1: r1(P.y), x2: r1(P.x), y2: r1(P.y) };
      const live = document.createElementNS(NS, "g"); S.gItems.appendChild(live); S.act = { t: "shape", id: e.pointerId, it, live, sx: P.sx, sy: P.sy };
    } else if (t === "text") {
      const ex = [...S.items].reverse().find(it => it.t === "text" && hit(it, P.x, P.y, 2 / k));
      S.act = { t: "text", id: e.pointerId, P, ex };
    } else if (t === "eraser") {
      snap(); S.act = { t: "erase", id: e.pointerId, snapTaken: true, n: 0 }; erase(P);
    } else if (t === "select") {
      const h = e.target.closest("[data-h]");
      if (h && S.sel.size) { const b = union(S.sel); snap(); S.act = { t: "resize", id: e.pointerId, ax: b.x, ay: b.y, bw: b.w, bh: b.h, orig: JSON.stringify(S.items), snapTaken: true }; return; }
      const it = [...S.items].reverse().find(i => hit(i, P.x, P.y, 6 / k));
      if (it) {
        if (e.shiftKey) { S.sel.has(it.id) ? S.sel.delete(it.id) : S.sel.add(it.id); renderSel(); return; }
        if (!S.sel.has(it.id)) { S.sel = new Set([it.id]); }
        renderSel(); S.act = { t: "move", id: e.pointerId, lx: P.x, ly: P.y, moved: false, P, hitId: it.id };
      } else {
        if (!e.shiftKey) S.sel.clear();
        S.marq = { x1: P.x, y1: P.y, x2: P.x, y2: P.y }; S.act = { t: "marq", id: e.pointerId }; renderSel();
      }
    }
  }
  function erase(P) {
    const tol = 8 / S.view.k, before = S.items.length;
    S.items = S.items.filter(it => !hit(it, P.x, P.y, tol));
    if (S.items.length !== before) { S.act.n++; render(); }
  }
  function move(e) {
    if (!S) return;
    if (S.touch.has(e.pointerId)) S.touch.set(e.pointerId, { x: e.clientX, y: e.clientY });
    const g = S.gest;
    if (g && g.t === "pinch" && S.touch.size >= 2) {
      const [a, b] = [...S.touch.values()], r = S.svg.getBoundingClientRect();
      const cx = (a.x + b.x) / 2 - r.left, cy = (a.y + b.y) / 2 - r.top, k = clampK(g.k0 * Math.hypot(a.x - b.x, a.y - b.y) / g.d0);
      S.view.k = k; S.view.x = cx - g.wx * k; S.view.y = cy - g.wy * k; applyView(); S.viewDirty = true; return;
    }
    if (g && g.t === "pan" && g.id === e.pointerId) { S.view.x = g.vx + e.clientX - g.sx; S.view.y = g.vy + e.clientY - g.sy; applyView(); S.viewDirty = true; return; }
    const A = S.act; if (!A || A.id !== e.pointerId) return;
    const evs = e.getCoalescedEvents ? e.getCoalescedEvents() : [e];
    if (A.t === "draw") {
      const p = A.it.p, min = .9 / S.view.k;
      for (const ev of (evs.length ? evs : [e])) { const P = toW(ev), lx = p[p.length - 2], ly = p[p.length - 1]; if (Math.hypot(P.x - lx, P.y - ly) >= min) p.push(r1(P.x), r1(P.y)); }
      A.live.setAttribute("d", pathD(p)); return;
    }
    const P = toW(e);
    if (A.t === "shape") { A.it.x2 = r1(P.x); A.it.y2 = r1(P.y); if (e.shiftKey && (A.it.t === "rect" || A.it.t === "ell")) { const d = Math.max(Math.abs(A.it.x2 - A.it.x1), Math.abs(A.it.y2 - A.it.y1)); A.it.x2 = A.it.x1 + Math.sign(A.it.x2 - A.it.x1 || 1) * d; A.it.y2 = A.it.y1 + Math.sign(A.it.y2 - A.it.y1 || 1) * d; } A.live.innerHTML = svgOf(A.it); return; }
    if (A.t === "erase") { erase(P); return; }
    if (A.t === "move") {
      const dx = P.x - A.lx, dy = P.y - A.ly; if (!A.moved && Math.hypot(P.sx - A.P.sx, P.sy - A.P.sy) < 3) return;
      if (!A.moved) { snap(); A.moved = true; A.snapTaken = true; }
      S.items.forEach(it => { if (S.sel.has(it.id)) moveIt(it, dx, dy); }); A.lx = P.x; A.ly = P.y; render(); return;
    }
    if (A.t === "resize") {
      const f = Math.max(.08, Math.max((P.x - A.ax) / (A.bw || 1), (P.y - A.ay) / (A.bh || 1)));
      S.items = JSON.parse(A.orig); S.items.forEach(it => { if (S.sel.has(it.id)) scaleIt(it, A.ax, A.ay, f); }); render(); return;
    }
    if (A.t === "marq") { S.marq.x2 = P.x; S.marq.y2 = P.y; renderSel(); }
  }
  function up(e) {
    if (!S) return;
    S.touch.delete(e.pointerId);
    if (S.gest && (S.gest.t === "pinch" ? S.touch.size < 2 : S.gest.id === e.pointerId)) { S.gest = null; if (S.viewDirty) { S.viewDirty = false; changed(); } }
    const A = S.act; if (!A || A.id !== e.pointerId) return; S.act = null;
    if (A.t === "draw") { A.live.remove(); if (A.it.p.length === 2) A.it.p.push(A.it.p[0] + .1, A.it.p[1]); snap(); S.items.push(A.it); render(); changed(); }
    else if (A.t === "shape") { A.live.remove(); const P = toW(e); if (Math.hypot(P.sx - A.sx, P.sy - A.sy) > 4) { snap(); S.items.push(A.it); render(); changed(); } else render(); }
    else if (A.t === "text") { if (A.ex) openEditor(A.ex, false); else openEditor({ id: uid(), t: "text", c: S.color.ink, s: WIDTHS.text[S.wi.text], x: r1(A.P.x), y: r1(A.P.y), txt: "" }, true); }
    else if (A.t === "erase") { if (!A.n) { S.undo.pop(); updHist(); } else changed(); }
    else if (A.t === "move") { if (A.moved) changed(); }
    else if (A.t === "resize") changed();
    else if (A.t === "marq") {
      const m = S.marq, x1 = Math.min(m.x1, m.x2), x2 = Math.max(m.x1, m.x2), y1 = Math.min(m.y1, m.y2), y2 = Math.max(m.y1, m.y2);
      if (x2 - x1 > 1 || y2 - y1 > 1) S.items.forEach(it => { const b = bb(it); if (b.x < x2 && b.x + b.w > x1 && b.y < y2 && b.y + b.h > y1) S.sel.add(it.id); });
      S.marq = null; renderSel();
    }
  }
  function dbl(e) { if (S.tool !== "select") return; const P = toW(e), it = [...S.items].reverse().find(i => i.t === "text" && hit(i, P.x, P.y, 4 / S.view.k)); if (it) { S.sel.clear(); renderSel(); snap(); openEditor(it, false); } }
  function wheel(e) {
    e.preventDefault(); const r = S.svg.getBoundingClientRect();
    if (e.ctrlKey || e.metaKey) zoomAt(e.clientX - r.left, e.clientY - r.top, S.view.k * Math.exp(-Math.max(-40, Math.min(40, e.deltaY)) * .01));
    else { S.view.x -= e.deltaX; S.view.y -= e.deltaY; applyView(); }
    clearTimeout(S.wt); S.wt = setTimeout(changed, 600);
  }
  function key(e) {
    if (!S || e.target.closest(".wb-ed") || /^(INPUT|TEXTAREA)$/.test(e.target.tagName)) return;
    const k = e.key.toLowerCase(), mod = e.metaKey || e.ctrlKey;
    if (mod && k === "z") { e.preventDefault(); e.shiftKey ? redo() : undo(); return; }
    if (mod && k === "y") { e.preventDefault(); redo(); return; }
    if (mod && k === "a") { e.preventDefault(); setTool("select"); S.sel = new Set(S.items.map(i => i.id)); renderSel(); return; }
    if ((k === "delete" || k === "backspace") && S.sel.size) { e.preventDefault(); delSel(); return; }
    if (k === "escape") { e.preventDefault(); if (S.sel.size) { S.sel.clear(); renderSel(); } else close(); return; }
    if (k === " ") { e.preventDefault(); if (!S.space) { S.space = true; S.stage.classList.add("panning"); } return; }
    if (!mod && KEYS[k]) { setTool(KEYS[k]); return; }
    if (!mod && (k === "+" || k === "=")) zoomBtn(1.25); if (!mod && k === "-") zoomBtn(.8);
  }
  function keyup(e) { if (S && e.key === " ") { S.space = false; S.stage.classList.remove("panning"); } }
  function delSel() { if (!S.sel.size) return; snap(); S.items = S.items.filter(i => !S.sel.has(i.id)); S.sel.clear(); render(); changed(); }
  function dupSel() { if (!S.sel.size) return; snap(); const n = new Set(); S.items.filter(i => S.sel.has(i.id)).forEach(i => { const c = JSON.parse(JSON.stringify(i)); c.id = uid(); moveIt(c, 20, 20); S.items.push(c); n.add(c.id); }); S.sel = n; render(); changed(); }
  function recolorSel(c) { if (!S.sel.size) return; snap(); S.items.forEach(i => { if (S.sel.has(i.id) && i.t !== "hl") i.c = c; }); render(); changed(); }
  function zoomBtn(f) { const r = S.svg.getBoundingClientRect(); zoomAt(r.width / 2, r.height / 2, S.view.k * f); clearTimeout(S.wt); S.wt = setTimeout(changed, 600); }
  function fit() {
    const r = S.svg.getBoundingClientRect(); if (!S.items.length) { S.view = { x: r.width / 2, y: r.height / 3, k: 1 }; applyView(); return; }
    const b = union(new Set(S.items.map(i => i.id))), pad = 60, k = clampK(Math.min((r.width - pad * 2) / (b.w || 1), (r.height - pad * 2) / (b.h || 1), 2));
    S.view = { k, x: r.width / 2 - (b.x + b.w / 2) * k, y: r.height / 2 - (b.y + b.h / 2) * k }; applyView(); changed();
  }

  /* ---------- Ouverture / fermeture ---------- */
  function open(id, title) {
    if (!(window.FB && FB.isAdmin)) return;   /* tableau blanc réservé au compte admin */
    if (S) close();
    const root = document.createElement("div"); root.className = "wb"; root.setAttribute("role", "dialog"); root.setAttribute("aria-modal", "true"); root.setAttribute("aria-label", "Tableau blanc");
    root.innerHTML = '<div class="wb-top"><div class="wb-title"><small>Tableau blanc</small><b>' + esc(title || id) + '</b></div>' +
      '<div class="wb-tools" role="toolbar" aria-label="Outils">' + TOOLS.map(([t, l]) => '<button data-tool="' + t + '" title="' + l + '" aria-label="' + l + '">' + ico(t) + "</button>").join("") +
      '<span class="wb-sep"></span><button data-a="undo" title="Annuler (Ctrl/⌘ Z)" aria-label="Annuler">' + ico("undo") + '</button><button data-a="redo" title="Rétablir" aria-label="Rétablir">' + ico("redo") + "</button></div>" +
      '<div class="wb-right"><span class="wb-st"></span><button class="wb-x" data-a="close" aria-label="Fermer le tableau blanc">' + ico("close") + "</button></div></div>" +
      '<div class="wb-opts" hidden></div>' +
      '<div class="wb-selbar" hidden><button data-a="dup">Dupliquer</button>' + PEN.map(c => '<button class="wb-c" data-sc="' + c + '" style="--c:' + c + '" aria-label="Recolorer en ' + c + '"></button>').join("") + '<button data-a="del" class="wb-del">' + ico("trash") + "Supprimer</button></div>" +
      '<div class="wb-stage" data-tool="pen"><svg class="wb-svg" xmlns="' + NS + '"><g class="wb-world"><g class="wb-items"></g><g class="wb-selg"></g></g></svg>' +
      '<div class="wb-empty"><b>Ton tableau blanc pour cette fiche</b><span>Stylo ou doigt pour dessiner · pince à deux doigts pour zoomer · avec l’Apple Pencil, le doigt sert à déplacer la vue.</span></div></div>' +
      '<div class="wb-zoom"><button data-a="zout" aria-label="Dézoomer">' + ico("minus") + '</button><button class="wb-zv" data-a="z100" title="Revenir à 100 %">100 %</button><button data-a="zin" aria-label="Zoomer">' + ico("plus") + '</button><button data-a="fit" title="Tout voir" aria-label="Tout voir">' + ico("fit") + '</button><span class="wb-sep"></span><button data-a="clear" class="wb-clear">' + ico("trash") + "<span>Tout effacer</span></button></div>";
    document.body.appendChild(root); document.documentElement.classList.add("wb-lock");
    const svg = root.querySelector(".wb-svg");
    S = { id, root, svg, stage: root.querySelector(".wb-stage"), gWorld: root.querySelector(".wb-world"), gItems: root.querySelector(".wb-items"), gSel: root.querySelector(".wb-selg"),
      items: [], view: { x: 0, y: 0, k: 1 }, tool: "pen", color: { ink: PEN[0], hl: HL[0] }, wi: { pen: 1, hl: 1, shape: 1, text: 1 }, sel: new Set(), undo: [], redo: [], touch: new Map(), tb: {}, penSeen: false };
    try { const pr = JSON.parse(localStorage.getItem("wb-prefs") || "null"); if (pr) { Object.assign(S.color, pr.color || {}); Object.assign(S.wi, pr.wi || {}); } } catch (e) {}
    const r = svg.getBoundingClientRect(); S.view = { x: r.width / 2 - 300, y: 80, k: 1 };
    svg.addEventListener("pointerdown", down); window.addEventListener("pointermove", move); window.addEventListener("pointerup", up); window.addEventListener("pointercancel", up);
    svg.addEventListener("dblclick", dbl); svg.addEventListener("wheel", wheel, { passive: false });
    ["gesturestart", "gesturechange"].forEach(ev => root.addEventListener(ev, e => e.preventDefault()));
    document.addEventListener("keydown", key, true); document.addEventListener("keyup", keyup, true);
    root.addEventListener("click", e => {
      const b = e.target.closest("button"); if (!b) return;
      if (b.dataset.tool) return setTool(b.dataset.tool);
      if (b.dataset.c) { const k = kind(S.tool); S.color[k === "hl" ? "hl" : "ink"] = b.dataset.c; prefs(); opts(); return; }
      if (b.dataset.w) { S.wi[kind(S.tool)] = +b.dataset.w; prefs(); opts(); return; }
      if (b.dataset.sc) return recolorSel(b.dataset.sc);
      const a = b.dataset.a;
      if (a === "close") close(); else if (a === "undo") undo(); else if (a === "redo") redo(); else if (a === "del") delSel(); else if (a === "dup") dupSel();
      else if (a === "zin") zoomBtn(1.25); else if (a === "zout") zoomBtn(.8); else if (a === "fit") fit();
      else if (a === "z100") { const r2 = svg.getBoundingClientRect(); zoomAt(r2.width / 2, r2.height / 2, 1); }
      else if (a === "clear") {
        if (!S.items.length) return;
        if (b.dataset.armed) { snap(); S.items = []; S.sel.clear(); render(); changed(); delete b.dataset.armed; b.querySelector("span").textContent = "Tout effacer"; }
        else { b.dataset.armed = "1"; b.querySelector("span").textContent = "Confirmer ?"; setTimeout(() => { if (b.isConnected) { delete b.dataset.armed; b.querySelector("span").textContent = "Tout effacer"; } }, 3000); }
      }
    });
    setTool("pen"); applyView(); render(); updHist(); status("Chargement…"); load(id);
  }
  function prefs() { try { localStorage.setItem("wb-prefs", JSON.stringify({ color: S.color, wi: S.wi })); } catch (e) {} }
  function close() {
    if (!S) return; if (S.ed) closeEditor(); if (S.dirty) save();
    window.removeEventListener("pointermove", move); window.removeEventListener("pointerup", up); window.removeEventListener("pointercancel", up);
    document.removeEventListener("keydown", key, true); document.removeEventListener("keyup", keyup, true);
    S.root.remove(); document.documentElement.classList.remove("wb-lock"); S = null;
  }
  window.addEventListener("pagehide", () => { if (S && S.dirty) save(); });
  document.addEventListener("visibilitychange", () => { if (document.visibilityState === "hidden" && S && S.dirty) save(); });
  window.addEventListener("hashchange", () => { if (S) close(); });

  const BI = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="18" height="13" rx="2"/><path d="M8 21l4-4 4 4M7 12l3-3 3 2 4-4"/></svg>';
  window.WB = { open, close, btn: (id, title) => '<button type="button" class="wb-open" data-wb="' + esc(id) + '" data-title="' + esc(title || "") + '">' + BI + "<span>Tableau blanc</span></button>" };
  document.addEventListener("click", e => { const b = e.target.closest(".wb-open"); if (b) { e.preventDefault(); open(b.dataset.wb, b.dataset.title); } });
})();
