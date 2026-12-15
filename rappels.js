/* Rappels (abonnement Ultra et compte admin) : le travail à faire, à la manière de l'app Rappels d'Apple.
   - trois affichages : liste (avec séparateurs, par matière ou par échéance), colonnes (une par matière),
     post-it (à déplacer librement) ;
   - chaque rappel : titre, note, matière (couleur de la matière dans Admifreeble), échéance, priorité,
     évaluation oui / non, durée estimée, fait / pas fait ;
   - enregistrés sur le compte : users/{uid}/rappels/{id} (réservé à Ultra par les règles Firestore) ;
   - SAM les lit (module agenda de SAiM) et peut en ajouter, ou planifier les créneaux dans le calendrier.
   Utilise les globales du script principal (main, S, esc, M, buildSide) et window.EXTRA (extras.js). */
(function () {
  const PRIO = ["", "!", "!!", "!!!"], PRIO_L = ["Aucune", "Basse", "Moyenne", "Haute"];
  const VIEWS = [["liste", "Liste"], ["colonnes", "Colonnes"], ["postit", "Post-it"]];
  const ABOS = "https://mart123z.github.io/SAM/abonnements.html";
  let T = [], st = "off", unsub = null, editing = null, dragId = null;
  let view = sget("hub-rp-view", "liste"), group = sget("hub-rp-group", "matiere"), showDone = !!sget("hub-rp-done", false);
  function sget(k, d) { try { const v = S.get(k, d); return v == null ? d : v; } catch (e) { return d; } }
  function sset(k, v) { try { S.set(k, v); } catch (e) {} }

  const pad = n => String(n).padStart(2, "0");
  const ymd = d => d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate());
  const today = () => ymd(new Date());
  const addDays = (s, k) => { const [y, m, d] = s.split("-").map(Number); return ymd(new Date(y, m - 1, d + k)); };
  const fmtDue = (s, t) => { if (!s) return ""; const td = today(); const lab = s === td ? "Aujourd’hui" : s === addDays(td, 1) ? "Demain" : s === addDays(td, -1) ? "Hier" : (() => { const [y, m, d] = s.split("-").map(Number); return new Date(y, m - 1, d).toLocaleDateString("fr-FR", { weekday: "short", day: "numeric", month: "short", year: y === new Date().getFullYear() ? undefined : "numeric" }); })(); return lab + (t ? " · " + t : ""); };
  const fmtDur = n => !n ? "" : n < 60 ? n + " min" : Math.floor(n / 60) + " h" + (n % 60 ? " " + pad(n % 60) : "");
  const course = id => M.courses.find(c => c.id === id);
  const semOf = c => (c && c.sem) || 1;
  const color = id => { const c = course(id); return c ? "var(--c-" + c.accent + ")" : "var(--muted)"; };
  const soft = id => { const c = course(id); return c ? "var(--c-" + c.accent + "-soft)" : "var(--paper)"; };
  const ag = () => (window.EXTRA && EXTRA.agState ? EXTRA.agState() : { st: "off", ok: false });
  const sorted = list => list.slice().sort((a, b) => (!!a.done - !!b.done) || ((a.due || "9999") + (a.time || "99")).localeCompare((b.due || "9999") + (b.time || "99")) || (b.prio || 0) - (a.prio || 0) || (a.ts || 0) - (b.ts || 0));
  const visible = () => sorted(T.filter(t => showDone || !t.done));

  function courseOptions(cur) {
    const sems = [...new Set(M.courses.map(semOf))].sort();
    return '<option value="">Sans matière</option>' + sems.map(n => '<optgroup label="Semestre ' + n + '">' +
      M.courses.filter(c => semOf(c) === n).map(c => '<option value="' + c.id + '"' + (cur === c.id ? " selected" : "") + ">" + esc(c.short) + "</option>").join("") + "</optgroup>").join("");
  }
  const prioOptions = cur => PRIO_L.map((l, i) => '<option value="' + i + '"' + (+cur === i ? " selected" : "") + ">" + (i ? PRIO[i] + " " : "") + l + "</option>").join("");

  /* ---------- Morceaux communs ---------- */
  function meta(t) {
    const td = today(), late = t.due && !t.done && t.due < td;
    const bits = [];
    if (t.due) bits.push('<span class="rp-due' + (late ? " late" : t.due === td ? " now" : "") + '">' + esc(fmtDue(t.due, t.time)) + "</span>");
    if (t.eval) bits.push('<span class="rp-eval">Évaluation</span>');
    if (t.dur) bits.push('<span class="rp-dur">≈ ' + fmtDur(t.dur) + "</span>");
    const c = course(t.course); if (c && view === "liste" && group !== "matiere") bits.push('<span class="rp-c">' + esc(c.short) + "</span>");
    if (t.src === "sam") bits.push('<span class="rp-sam">SAM</span>');
    return bits.join("");
  }
  function chLinks(t) {
    const list = (t.chs || []).map(id => (typeof ALL !== "undefined" ? ALL : []).find(x => x.ch.id === id)).filter(Boolean);
    return list.length ? '<span class="ev-chs">' + list.map(x => '<a href="#' + x.ch.id + '" style="--cc:var(--c-' + x.c.accent + ')"><b>' + esc(x.c.short) + "</b> " + esc(x.ch.label) + "</a>").join("") + "</span>" : "";
  }
  const check = t => '<button type="button" class="rp-ck" data-rp="done" aria-pressed="' + !!t.done + '" aria-label="' + (t.done ? "Marquer comme à faire" : "Marquer comme fait") + '"></button>';
  const title = t => '<span class="rp-t">' + (t.prio ? '<b class="rp-p">' + PRIO[t.prio] + "</b> " : "") + esc(t.title) + "</span>";
  function editor(t) {
    return '<form class="xform rp-edit" data-id="' + t.id + '"><label>Titre<input name="title" maxlength="200" required value="' + esc(t.title || "") + '"></label>' +
      '<div class="row"><label>Matière<select name="course">' + courseOptions(t.course) + '</select></label><label>Échéance<input type="date" name="due" value="' + esc(t.due || "") + '"></label><label><span>Heure <small>(facultatif)</small></span><input type="time" name="time" value="' + esc(t.time || "") + '"></label></div>' +
      '<div class="row"><label>Priorité<select name="prio">' + prioOptions(t.prio || 0) + '</select></label><label><span>Durée estimée <small>(minutes)</small></span><input type="number" name="dur" min="0" max="600" step="5" value="' + (t.dur || "") + '"></label><label class="ck rp-ckl"><input type="checkbox" name="eval"' + (t.eval ? " checked" : "") + "> C’est une évaluation</label></div>" +
      '<label><span>Note <small>(facultatif)</small></span><textarea name="note" rows="3" maxlength="2000" placeholder="Exercices, pages, consignes…">' + esc(t.note || "") + "</textarea></label>" +
      '<div class="fbar"><button class="btn pri" type="submit">Enregistrer</button><button class="btn" type="button" data-rp="cancel">Annuler</button><button class="btn ghost" type="button" data-rp="del">Supprimer</button><span class="fmsg" role="status"></span></div></form>';
  }
  function row(t) {
    return '<li class="rp-row' + (t.done ? " done" : "") + '" data-id="' + t.id + '" style="--rc:' + color(t.course) + '">' + check(t) +
      '<div class="rp-main">' + title(t) + '<span class="rp-m">' + meta(t) + "</span>" + (t.note ? '<p class="rp-n">' + esc(t.note) + "</p>" : "") + chLinks(t) + "</div>" +
      '<button type="button" class="rp-more" data-rp="edit" aria-label="Modifier « ' + esc(t.title) + ' »">Modifier</button>' +
      (editing === t.id ? editor(t) : "") + "</li>";
  }

  /* ---------- Affichages ---------- */
  function sections() {
    const list = visible(), open = list.filter(t => !t.done), done = list.filter(t => t.done), out = [];
    if (group === "matiere") {
      const byC = new Map(); open.forEach(t => { const k = course(t.course) ? t.course : ""; if (!byC.has(k)) byC.set(k, []); byC.get(k).push(t); });
      M.courses.slice().sort((a, b) => semOf(a) - semOf(b)).forEach(c => { if (byC.has(c.id)) out.push({ key: c.id, name: c.short, sub: "S" + semOf(c), color: color(c.id), items: byC.get(c.id) }); });
      if (byC.has("")) out.push({ key: "", name: "Sans matière", color: "var(--muted)", items: byC.get("") });
    } else {
      const td = today(), wk = addDays(td, 7), buckets = [["late", "En retard", t => t.due && t.due < td], ["today", "Aujourd’hui", t => t.due === td], ["tom", "Demain", t => t.due === addDays(td, 1)], ["week", "Dans les 7 jours", t => t.due && t.due > addDays(td, 1) && t.due <= wk], ["later", "Plus tard", t => t.due && t.due > wk], ["none", "Sans date", t => !t.due]];
      buckets.forEach(([k, n, f]) => { const it = open.filter(f); if (it.length) out.push({ key: k, name: n, color: k === "late" ? "var(--bad)" : "var(--ink)", items: it }); });
    }
    if (done.length) out.push({ key: "done", name: "Terminés", color: "var(--muted)", items: done });
    return out;
  }
  function vList() {
    const secs = sections();
    if (!secs.length) return empty();
    return '<div class="rp-list">' + secs.map(s => '<section class="rp-sec"><h3 class="rp-sh" style="--rc:' + s.color + '"><i></i>' + esc(s.name) + (s.sub ? "<small>" + s.sub + "</small>" : "") + '<span class="rp-cnt">' + s.items.length + "</span></h3><ul>" + s.items.map(row).join("") + "</ul></section>").join("") + "</div>";
  }
  function vCols() {
    const list = visible(); if (!list.length) return empty();
    const keys = []; M.courses.slice().sort((a, b) => semOf(a) - semOf(b)).forEach(c => { if (list.some(t => t.course === c.id)) keys.push(c.id); });
    if (list.some(t => !course(t.course))) keys.push("");
    return '<p class="rp-tip">Glisse une carte d’une colonne à l’autre pour changer sa matière.</p><div class="rp-cols">' + keys.map(k => {
      const c = course(k), items = list.filter(t => (course(t.course) ? t.course : "") === k);
      return '<section class="rp-col" data-col="' + k + '" style="--rc:' + color(k) + ";--rs:" + soft(k) + '"><h3><i></i>' + esc(c ? c.short : "Sans matière") + (c ? "<small>S" + semOf(c) + "</small>" : "") + '<span class="rp-cnt">' + items.filter(t => !t.done).length + "</span></h3>" +
        items.map(t => '<article class="rp-card' + (t.done ? " done" : "") + '" draggable="true" data-id="' + t.id + '">' + check(t) + '<div class="rp-main">' + title(t) + '<span class="rp-m">' + meta(t) + "</span>" + (t.note ? '<p class="rp-n">' + esc(t.note) + "</p>" : "") + chLinks(t) + '</div><button type="button" class="rp-more" data-rp="edit" aria-label="Modifier « ' + esc(t.title) + ' »">⋯</button>' + (editing === t.id ? editor(t) : "") + "</article>").join("") + "</section>";
    }).join("") + "</div>";
  }
  function vPostit() {
    const list = visible(); if (!list.length) return empty();
    let k = 0;
    const notes = list.map(t => {
      const auto = !(typeof t.x === "number" && typeof t.y === "number");
      const x = auto ? ((k % 4) * 0.25 + 0.01) : Math.min(Math.max(t.x, 0), 0.9), y = auto ? (Math.floor(k / 4) * 190 + 12) : Math.max(0, t.y);
      if (auto) k++;
      return '<article class="rp-pi' + (t.done ? " done" : "") + '" data-id="' + t.id + '" style="--rc:' + color(t.course) + ";--rs:" + soft(t.course) + ";left:" + (x * 100).toFixed(2) + "%;top:" + Math.round(y) + 'px">' +
        '<header>' + check(t) + "<span>" + esc((course(t.course) || {}).short || "") + '</span><button type="button" class="rp-more" data-rp="edit" aria-label="Modifier">⋯</button></header>' +
        title(t) + '<span class="rp-m">' + meta(t) + "</span>" + (t.note ? '<p class="rp-n">' + esc(t.note) + "</p>" : "") + chLinks(t) + "</article>";
    }).join("");
    const h = Math.max(520, ...list.map(t => (typeof t.y === "number" ? t.y : 0) + 230), Math.ceil(k / 4) * 190 + 40);
    return '<p class="rp-tip">Attrape un post-it pour le déplacer : sa place est gardée sur ton compte.</p><div class="rp-board" style="height:' + h + 'px">' + notes + "</div>" +
      (editing ? '<div class="rp-pop">' + editor(T.find(t => t.id === editing) || {}) + "</div>" : "");
  }
  const empty = () => '<div class="rp-empty"><p><b>Rien à faire pour l’instant.</b></p><p>Ajoute un rappel ci-dessus, ou demande à SAM : « Note mes devoirs de la semaine » ou « Planifie tous mes devoirs pour vendredi ».</p></div>';

  /* ---------- Page ---------- */
  function body() {
    const A = ag();
    if (A.st !== "ok") return '<p class="x-empty">Chargement…</p>';
    if (!A.ok) return '<section class="xcard ag-up"><h2>Rappels <span class="tag ultra">Ultra</span></h2><p>Avec <b>Ultra</b>, note tout ton travail à faire par matière (avec la couleur de chaque cours), avec une échéance, une priorité et les évaluations, et affiche-le en liste, en colonnes ou en post-it. SAM lit tes rappels, planifie tes devoirs dans ton calendrier, créneau par créneau, et prépare tes évaluations avec les exercices d’Admifreeble.</p><a class="btn pri" href="' + ABOS + '" target="_blank" rel="noopener">Voir l’abonnement Ultra</a></section>';
    if (st === "error") return '<p class="x-empty">Impossible de charger tes rappels. Si le message persiste, les règles Firestore ne sont pas à jour.</p>';
    if (st !== "ok") return '<p class="x-empty">Chargement de tes rappels…</p>';
    const n = T.filter(t => !t.done).length;
    return '<form class="rp-add" id="rp-add"><input name="title" maxlength="200" required placeholder="Nouveau rappel…" aria-label="Nouveau rappel">' +
      '<select name="course" aria-label="Matière">' + courseOptions(sget("hub-rp-last", "")) + "</select>" +
      '<input type="date" name="due" aria-label="Échéance"><select name="prio" aria-label="Priorité">' + prioOptions(0) + "</select>" +
      '<label class="ck"><input type="checkbox" name="eval"> Évaluation</label><input type="number" name="dur" min="0" max="600" step="5" placeholder="min" aria-label="Durée estimée en minutes">' +
      '<button class="btn pri" type="submit">Ajouter</button></form>' +
      '<div class="rp-bar"><div class="seg" role="group" aria-label="Affichage">' + VIEWS.map(([k, l]) => '<button type="button" data-rpv="' + k + '" aria-pressed="' + (view === k) + '">' + l + "</button>").join("") + "</div>" +
      (view === "liste" ? '<div class="seg" role="group" aria-label="Regrouper">' + [["matiere", "Par matière"], ["date", "Par échéance"]].map(([k, l]) => '<button type="button" data-rpg="' + k + '" aria-pressed="' + (group === k) + '">' + l + "</button>").join("") + "</div>" : "") +
      '<label class="ck rp-sd"><input type="checkbox" data-rp="showdone"' + (showDone ? " checked" : "") + "> Afficher les terminés</label><span class=\"rp-total\">" + n + " à faire</span></div>" +
      (view === "colonnes" ? vCols() : view === "postit" ? vPostit() : vList());
  }
  function render() {
    const el = document.getElementById("rp-body"); if (!el) return;
    const add = el.querySelector("#rp-add"), keep = add ? Object.fromEntries(new FormData(add)) : null, focus = document.activeElement && document.activeElement.closest && document.activeElement.closest("#rp-add") ? document.activeElement.name : "";
    const ed = el.querySelector(".rp-edit"), keepEd = ed ? Object.fromEntries(new FormData(ed)) : null;
    el.innerHTML = body();
    const add2 = el.querySelector("#rp-add");
    if (add2 && keep) { for (const k in keep) if (add2[k] && add2[k].type !== "checkbox" && keep[k]) add2[k].value = keep[k]; if (keep.eval && add2.eval) add2.eval.checked = true; if (focus && add2[focus]) add2[focus].focus(); }
    const ed2 = el.querySelector(".rp-edit");
    if (ed2 && keepEd && ed2.dataset.id === (ed && ed.dataset.id)) { for (const k in keepEd) if (ed2[k] && ed2[k].type !== "checkbox") ed2[k].value = keepEd[k]; if (ed2.eval) ed2.eval.checked = !!keepEd.eval; }
  }
  function page() {
    document.documentElement.dataset.course = "home";
    document.title = "Rappels · Admifreeble";
    main.innerHTML = '<div class="xpage rp-page"><div class="eyebrow">Révisions</div><h1>Rappels</h1><p class="lede">Le travail à faire, par matière. Demande à SAM de tout planifier : il place les créneaux dans ton calendrier.</p><div id="rp-body">' + body() + "</div></div>";
    buildSide("rappels");
    window.scrollTo(0, 0);
    start();
  }

  /* ---------- Données ---------- */
  function start() {
    const A = ag();
    if (unsub || A.st !== "ok" || !A.ok || !window.FB) return;
    st = "loading";
    const { db, fs, uid } = FB;
    unsub = fs.onSnapshot(fs.collection(db, "users", uid, "rappels"),
      snap => { T = snap.docs.map(d => Object.assign({ id: d.id }, d.data())).filter(t => t.title); st = "ok"; if (!dragId) render(); },
      () => { st = "error"; unsub = null; render(); });
  }
  const ref = id => FB.fs.doc(FB.db, "users", FB.uid, "rappels", id);
  function fromForm(f) {
    const g = n => (f[n] ? String(f[n].value || "").trim() : "");
    const dur = Math.max(0, Math.min(600, Math.round(+g("dur") || 0)));
    const d = { title: g("title").slice(0, 200), course: g("course"), due: /^\d{4}-\d{2}-\d{2}$/.test(g("due")) ? g("due") : "", time: /^\d{2}:\d{2}$/.test(g("time")) ? g("time") : "", prio: Math.max(0, Math.min(3, +g("prio") || 0)), eval: !!(f.eval && f.eval.checked), dur };
    if (f.note) d.note = g("note").slice(0, 2000);
    return d;
  }
  window.__agReadyRappels = () => { start(); render(); };

  document.addEventListener("submit", async e => {
    const f = e.target;
    if (f.id === "rp-add") {
      e.preventDefault();
      const d = fromForm(f); if (!d.title) return;
      sset("hub-rp-last", d.course);
      const b = f.querySelector("button"); b.disabled = true;
      f.title.value = ""; f.due.value = ""; f.dur.value = ""; f.eval.checked = false; f.prio.value = "0";   /* vidé avant l'envoi : la liste se redessine aussitôt */
      try { await FB.fs.addDoc(FB.fs.collection(FB.db, "users", FB.uid, "rappels"), Object.assign(d, { note: "", done: false, src: "perso", ts: Date.now() })); }
      catch (err) { const g = document.getElementById("rp-add"); if (g) g.title.value = d.title; alert2(err); }
      finally { const g = document.getElementById("rp-add") || f; const bb = g.querySelector("button"); if (bb) bb.disabled = false; if (g.title) g.title.focus(); }
    } else if (f.classList && f.classList.contains("rp-edit")) {
      e.preventDefault();
      const d = fromForm(f); if (!d.title) return;
      try { await FB.fs.updateDoc(ref(f.dataset.id), d); editing = null; render(); } catch (err) { const m = f.querySelector(".fmsg"); if (m) m.textContent = msg(err); }
    }
  });
  const msg = err => err && err.code === "permission-denied" ? "Refusé par Firebase : règles pas à jour, ou abonnement Ultra inactif." : "Erreur : " + ((err && (err.code || err.message)) || "inconnue");
  function alert2(err) { const t = document.querySelector(".rp-total"); if (t) t.textContent = msg(err); }

  document.addEventListener("click", async e => {
    if (!document.getElementById("rp-body")) return;
    const v = e.target.closest("[data-rpv]"); if (v) { view = v.dataset.rpv; sset("hub-rp-view", view); editing = null; render(); return; }
    const g = e.target.closest("[data-rpg]"); if (g) { group = g.dataset.rpg; sset("hub-rp-group", group); render(); return; }
    const b = e.target.closest("[data-rp]"); if (!b) return;
    const id = (b.closest("[data-id]") || {}).dataset ? b.closest("[data-id]").dataset.id : null;
    const act = b.dataset.rp;
    try {
      if (act === "showdone") { showDone = b.checked; sset("hub-rp-done", showDone); render(); }
      else if (act === "done" && id) { const t = T.find(x => x.id === id); if (t) { t.done = !t.done; render(); await FB.fs.updateDoc(ref(id), { done: t.done, doneAt: t.done ? Date.now() : 0 }); } }
      else if (act === "edit" && id) { editing = editing === id ? null : id; render(); const f = document.querySelector(".rp-edit [name=title]"); if (f) f.focus(); }
      else if (act === "cancel") { editing = null; render(); }
      else if (act === "del" && id) {
        if (!b.dataset.sure) { b.dataset.sure = 1; b.textContent = "Confirmer ?"; setTimeout(() => { if (b.isConnected) { delete b.dataset.sure; b.textContent = "Supprimer"; } }, 3000); return; }
        editing = null; await FB.fs.deleteDoc(ref(id));
      }
    } catch (err) { alert2(err); }
  });
  document.addEventListener("keydown", e => { if (e.key === "Escape" && editing && document.getElementById("rp-body")) { editing = null; render(); } });

  /* Colonnes : glisser une carte vers une autre matière */
  document.addEventListener("dragstart", e => { const c = e.target.closest && e.target.closest(".rp-card"); if (!c) return; dragId = c.dataset.id; e.dataTransfer.effectAllowed = "move"; try { e.dataTransfer.setData("text/plain", dragId); } catch (x) {} c.classList.add("drag"); });
  document.addEventListener("dragend", e => { const c = e.target.closest && e.target.closest(".rp-card"); if (c) c.classList.remove("drag"); document.querySelectorAll(".rp-col.over").forEach(x => x.classList.remove("over")); dragId = null; render(); });
  document.addEventListener("dragover", e => { const col = dragId && e.target.closest && e.target.closest(".rp-col"); if (!col) return; e.preventDefault(); document.querySelectorAll(".rp-col.over").forEach(x => x !== col && x.classList.remove("over")); col.classList.add("over"); });
  document.addEventListener("drop", async e => {
    const col = dragId && e.target.closest && e.target.closest(".rp-col"); if (!col) return;
    e.preventDefault(); const id = dragId, k = col.dataset.col, t = T.find(x => x.id === id); dragId = null;
    if (t && (t.course || "") !== k) { t.course = k; render(); try { await FB.fs.updateDoc(ref(id), { course: k }); } catch (err) { alert2(err); } } else render();
  });

  /* Post-it : déplacer à la souris ou au doigt */
  let pd = null;
  document.addEventListener("pointerdown", e => {
    const p = e.target.closest && e.target.closest(".rp-pi"); if (!p || e.target.closest("button,a,input,textarea,select")) return;
    const board = p.parentNode, r = board.getBoundingClientRect(), pr = p.getBoundingClientRect();
    pd = { p, board, id: p.dataset.id, dx: e.clientX - pr.left, dy: e.clientY - pr.top, r, moved: false };
    dragId = pd.id; p.setPointerCapture(e.pointerId); p.classList.add("drag");
  });
  document.addEventListener("pointermove", e => {
    if (!pd) return;
    const r = pd.board.getBoundingClientRect();
    const x = Math.min(Math.max(e.clientX - r.left - pd.dx, 0), r.width - pd.p.offsetWidth), y = Math.max(e.clientY - r.top - pd.dy, 0);
    pd.p.style.left = x + "px"; pd.p.style.top = y + "px"; pd.moved = true;
    if (y + pd.p.offsetHeight + 40 > pd.board.offsetHeight) pd.board.style.height = (y + pd.p.offsetHeight + 60) + "px";
  });
  document.addEventListener("pointerup", async () => {
    if (!pd) return;
    const { p, board, id, moved } = pd; pd = null; p.classList.remove("drag");
    if (!moved) { dragId = null; return; }
    const x = Math.round((parseFloat(p.style.left) / board.offsetWidth) * 10000) / 10000, y = Math.round(parseFloat(p.style.top));
    const t = T.find(z => z.id === id); if (t) { t.x = x; t.y = y; }
    dragId = null;
    try { await FB.fs.updateDoc(ref(id), { x, y }); } catch (err) { alert2(err); }
  });

  /* Branchement dans extras.js */
  const hook = () => { if (!window.EXTRA || !EXTRA.routes) return setTimeout(hook, 50); EXTRA.routes.rappels = page; };
  hook();
})();
