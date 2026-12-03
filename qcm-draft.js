/* Brouillon par-dessus les QCM (compte admin uniquement).
   Un bouton « Brouillon » apparaît en haut de chaque question. Activé, il pose un calque
   transparent sur la question : on écrit au stylet, à la souris ou au doigt directement
   par-dessus l'énoncé et les réponses (calculs, schémas rapides…).
   - Rien n'est sauvegardé : le brouillon disparaît dès qu'on passe à la question suivante.
   - Avec un stylet (Apple Pencil…), le doigt reste libre : il clique sur les réponses et
     fait défiler la page. Sans stylet, le doigt écrit ; désactiver le brouillon pour répondre.
   - Un espace vide est ajouté sous la question quand le brouillon est actif, pour poser
     un calcul sans écrire sur le texte. */
(function () {
  const COLORS = ["ink", "#D93025", "#1A73E8"];
  const isAdmin = () => !!(window.FB && window.FB.isAdmin);
  const I = {
    pen: '<path d="M4 20l4-1 11-11-3-3L5 16z"/><path d="M14 6l3 3"/>',
    eraser: '<path d="M8 20h12M5.5 15.5l9-9a2 2 0 012.8 0l1.2 1.2a2 2 0 010 2.8L12 17h-4z"/>',
    undo: '<path d="M9 14L4 9l5-5"/><path d="M4 9h10a6 6 0 010 12h-3"/>',
    trash: '<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>'
  };
  const ico = k => '<svg viewBox="0 0 24 24" aria-hidden="true">' + I[k] + "</svg>";

  const pref = { on: false, c: "ink", tool: "pen" };
  try { const p = JSON.parse(localStorage.getItem("qdraft") || "null"); if (p) Object.assign(pref, p); } catch (e) {}
  const save = () => { try { localStorage.setItem("qdraft", JSON.stringify(pref)); } catch (e) {} };
  let penSeen = false;              // dès qu'un stylet a servi, le doigt ne dessine plus

  const css = document.createElement("style");
  css.textContent = `
.qd-host{position:relative}
.qd-host.qd-on{padding-bottom:240px}
.qd-host.qd-on,.qd-host.qd-on *{-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}
.qd-canvas{position:absolute;left:0;top:0;pointer-events:none;z-index:5}
.qd-host.qd-on .qd-canvas{background:linear-gradient(var(--line),var(--line)) no-repeat left calc(100% - 240px)/100% 1px}
.qd-bar{display:flex;justify-content:flex-end;align-items:center;gap:4px;max-width:720px;margin:0 auto 8px;position:relative;z-index:6;-webkit-user-select:none;user-select:none}
.qd-bar button{display:inline-flex;align-items:center;justify-content:center;gap:6px;height:32px;min-width:32px;padding:0 8px;border:1px solid var(--line);border-radius:999px;background:var(--surface);color:var(--ink);font:inherit;font-size:13px;cursor:pointer}
.qd-bar button[aria-pressed="true"]{background:var(--accent);border-color:var(--accent);color:var(--surface)}
.qd-bar [data-c][aria-pressed="true"]{background:var(--surface);box-shadow:0 0 0 2px var(--accent) inset}
.qd-bar .qd-main{font-weight:600;padding:0 12px 0 10px}
.qd-bar svg{width:17px;height:17px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
.qd-bar .qd-dot{width:16px;height:16px;border-radius:50%;display:block}
.qd-bar .qd-tools{display:flex;gap:4px}
.qd-bar .qd-tools[hidden]{display:none}`;
  document.head.appendChild(css);

  let cur = null;                   // brouillon de la question affichée

  function color(c) {
    return c === "ink" ? (getComputedStyle(document.documentElement).getPropertyValue("--ink").trim() || "#111") : c;
  }

  function detach(Z) {
    if (cur) { cur.ro.disconnect(); cur.ac.abort(); cur = null; }
    if (Z) { Z.classList.remove("qd-host", "qd-on"); Z.style.touchAction = ""; }
  }

  function attach(Z) {
    detach(Z);
    if (!Z || !isAdmin()) return;
    const quiz = Z.querySelector(".quiz"); if (!quiz) return;

    Z.classList.add("qd-host");
    const bar = document.createElement("div"); bar.className = "qd-bar";
    bar.innerHTML = `<div class="qd-tools">${COLORS.map(c => `<button data-c="${c}" title="Couleur"><i class="qd-dot" style="background:${c === "ink" ? "var(--ink)" : c}"></i></button>`).join("")}
      <button data-t="eraser" title="Gomme">${ico("eraser")}</button><button data-a="undo" title="Annuler">${ico("undo")}</button><button data-a="clear" title="Tout effacer">${ico("trash")}</button></div>
      <button class="qd-main" title="Écrire par-dessus la question">${ico("pen")}<span>Brouillon</span></button>`;
    Z.insertBefore(bar, quiz);
    const cv = document.createElement("canvas"); cv.className = "qd-canvas"; Z.appendChild(cv);
    const ctx = cv.getContext("2d");
    const S = { Z, bar, cv, strokes: [], act: null, suppress: 0, scroll: null, ac: new AbortController() };
    const sig = { signal: S.ac.signal };
    cur = S;

    function size() {
      cv.style.height = "0px";
      const dpr = window.devicePixelRatio || 1, w = Z.clientWidth, h = Z.scrollHeight;
      cv.style.width = w + "px"; cv.style.height = h + "px";
      cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0); redraw();
    }
    function line(s) {
      const p = s.p; if (!p.length) return;
      ctx.strokeStyle = color(s.c); ctx.lineCap = "round"; ctx.lineJoin = "round";
      if (p.length === 1) { ctx.fillStyle = ctx.strokeStyle; ctx.beginPath(); ctx.arc(p[0][0], p[0][1], s.w / 2, 0, 7); ctx.fill(); return; }
      for (let k = 1; k < p.length; k++) {
        const a = p[k - 1], b = p[k];
        ctx.lineWidth = s.w * (0.6 + 0.8 * (b[2] == null ? 0.5 : b[2]));
        ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke();
      }
    }
    function redraw() { ctx.clearRect(0, 0, cv.width, cv.height); S.strokes.forEach(line); }
    function ui() {
      const main = bar.querySelector(".qd-main");
      main.setAttribute("aria-pressed", pref.on);
      Z.classList.toggle("qd-on", pref.on);
      Z.style.touchAction = pref.on ? "none" : "";
      bar.querySelector(".qd-tools").hidden = !pref.on;
      bar.querySelectorAll("[data-c]").forEach(b => b.setAttribute("aria-pressed", pref.tool === "pen" && b.dataset.c === pref.c));
      bar.querySelector('[data-t="eraser"]').setAttribute("aria-pressed", pref.tool === "eraser");
      bar.querySelector('[data-a="undo"]').disabled = !S.strokes.length;
      bar.querySelector('[data-a="clear"]').disabled = !S.strokes.length;
      size();
    }
    bar.addEventListener("pointerdown", e => { if (e.target.closest("button")) e.preventDefault(); });
    bar.addEventListener("click", e => {
      const b = e.target.closest("button"); if (!b) return;
      if (b.classList.contains("qd-main")) pref.on = !pref.on;
      else if (b.dataset.c) { pref.c = b.dataset.c; pref.tool = "pen"; }
      else if (b.dataset.t) pref.tool = pref.tool === "eraser" ? "pen" : "eraser";
      else if (b.dataset.a === "undo") { S.strokes.pop(); redraw(); }
      else if (b.dataset.a === "clear") { S.strokes = []; redraw(); }
      save(); ui();
    });

    const pt = e => { const r = Z.getBoundingClientRect(); return [Math.round((e.clientX - r.left) * 10) / 10, Math.round((e.clientY - r.top) * 10) / 10]; };
    function erase(x, y) {
      const n = S.strokes.length;
      S.strokes = S.strokes.filter(s => !s.p.some(q => (q[0] - x) ** 2 + (q[1] - y) ** 2 < 196));
      if (S.strokes.length !== n) { redraw(); ui(); }
    }
    const draws = e => e.pointerType === "pen" || e.pointerType === "mouse" || (e.pointerType === "touch" && !penSeen);

    Z.addEventListener("pointerdown", e => {
      if (!pref.on || bar.contains(e.target) || (e.pointerType === "mouse" && e.button !== 0)) return;
      if (e.pointerType === "pen") penSeen = true;
      if (!draws(e)) {                                   /* doigt avec stylet : défilement manuel, le tap reste un clic */
        S.scroll = { id: e.pointerId, y: e.clientY, moved: 0 }; return;
      }
      e.preventDefault(); noSel();
      try { Z.setPointerCapture(e.pointerId); } catch (err) {}
      S.suppress = Date.now() + 1e9;                     /* le clic qui suit un trait ne doit pas cocher une réponse */
      const [x, y] = pt(e);
      if (pref.tool === "eraser") { S.act = { id: e.pointerId, erase: true }; erase(x, y); return; }
      const s = { c: pref.c, w: e.pointerType === "pen" ? 2.6 : 2.4, p: [[x, y, e.pointerType === "pen" ? e.pressure : null]] };
      S.strokes.push(s); S.act = { id: e.pointerId, s }; line(s);
    }, sig);
    /* Pas de sélection du texte en dessous pendant qu'on écrit (Safari / Apple Pencil). */
    const noSel = () => { const sel = window.getSelection && window.getSelection(); if (sel && sel.rangeCount) sel.removeAllRanges(); };
    Z.addEventListener("selectstart", e => { if (pref.on && !bar.contains(e.target)) e.preventDefault(); }, sig);
    Z.addEventListener("touchstart", e => {
      if (!pref.on || bar.contains(e.target)) return;
      const t = e.touches[0];
      if ((t && t.touchType === "stylus") || !penSeen) e.preventDefault();
    }, { passive: false, signal: S.ac.signal });
    Z.addEventListener("pointermove", e => {
      if (S.scroll && e.pointerId === S.scroll.id) {
        const dy = e.clientY - S.scroll.y; S.scroll.y = e.clientY; S.scroll.moved += Math.abs(dy);
        window.scrollBy(0, -dy); return;
      }
      if (!S.act || e.pointerId !== S.act.id) return;
      e.preventDefault(); noSel();
      const evs = e.getCoalescedEvents ? e.getCoalescedEvents() : [e];
      for (const ev of (evs.length ? evs : [e])) {
        const [x, y] = pt(ev);
        if (S.act.erase) { erase(x, y); continue; }
        const p = S.act.s.p, l = p[p.length - 1];
        if ((l[0] - x) ** 2 + (l[1] - y) ** 2 < 0.5) continue;
        p.push([x, y, ev.pointerType === "pen" ? ev.pressure : null]);
        const s = { c: S.act.s.c, w: S.act.s.w, p: [l, p[p.length - 1]] }; line(s);
      }
    }, sig);
    const up = e => {
      if (S.scroll && e.pointerId === S.scroll.id) {
        if (S.scroll.moved > 8) S.suppress = Date.now() + 400;
        S.scroll = null; return;
      }
      if (!S.act || e.pointerId !== S.act.id) return;
      S.act = null; S.suppress = Date.now() + 400; ui();
    };
    Z.addEventListener("pointerup", up, sig); Z.addEventListener("pointercancel", up, sig);
    Z.addEventListener("click", e => {
      if (Date.now() < S.suppress && !bar.contains(e.target)) { e.preventDefault(); e.stopPropagation(); }
    }, { capture: true, signal: S.ac.signal });

    S.ro = new ResizeObserver(() => { if (cur === S) size(); });
    S.ro.observe(Z); S.ro.observe(quiz);
    ui();
  }

  /* Appelé par renderQuiz à chaque nouvelle question : l'ancien brouillon part avec l'ancien contenu. */
  window.QDraft = { attach, detach };
})();
