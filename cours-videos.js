/* Vidéos de présentation des cours du S2 : « SAM mène l'enquête » (une version française et une version anglaise).
   Fichiers : videos/<id>-fr.mp4 et -en.mp4, leurs sous-titres (.vtt) et videos/<id>.jpg (affiche).
   Ajouter une vidéo : déposer les cinq fichiers dans videos/, puis ajouter sa ligne dans FILES. */
(function () {
  "use strict";
  /* id du cours : v = version des fichiers (à augmenter si on les remplace), base = langue du cours (lancée par défaut),
     fr / en = [durée, début du chapitre 1, 2, 3, 4, conclusion] en secondes, ch = titres des chapitres [français, anglais] */
  const FILES = {
    projman: { v: 1, base: "en", fr: [174,21,54,87,121,151], en: [157,19,48,77,109,137],
      ch: [["Le départ", "The start"], ["Le planning", "The plan"], ["L’argent et le risque", "Money and risk"], ["La course finale", "The final rush"]] },
    compta: { v: 1, base: "en", fr: [168,21,50,83,107,143], en: [161,18,48,83,107,141],
      ch: [["Le bilan", "Balance sheet"], ["Le compte de résultat", "Income statement"], ["Le four", "The oven"], ["La trésorerie", "Cash flow"]] },
    stats: { v: 1, base: "en", fr: [157,22,46,72,101,132], en: [149,21,46,69,97,127],
      ch: [["La forme", "The shape"], ["L’échantillon", "The sample"], ["L’intervalle", "The interval"], ["Les liens", "The links"]] },
    quantfin: { v: 1, base: "en", fr: [170,20,54,85,114,147], en: [165,18,56,84,110,143],
      ch: [["L’incertitude", "Uncertainty"], ["L’info nouvelle", "New information"], ["L’aire", "The area"], ["Le temps", "Time"]] },
    algo: { v: 1, base: "en", fr: [131,19,42,58,88,110], en: [116,16,36,51,76,95],
      ch: [["L’algorithme", "The algorithm"], ["Les choix", "Choices"], ["Les boucles", "Loops"], ["Les fonctions", "Functions"]] },
    excelii: { v: 1, base: "en", fr: [150,18,44,72,97,127], en: [134,16,38,64,85,113],
      ch: [["L’import", "The import"], ["La recherche", "The lookup"], ["Les listes", "Living lists"], ["Le futur", "The future"]] },
    fakestats: { v: 1, base: "en", fr: [201,21,47,92,137,177], en: [185,18,43,88,128,164],
      ch: [["Le graphique", "The chart"], ["Les moyennes", "The averages"], ["L’interprétation", "The meaning"], ["L’échantillon", "The sample"]] },
    respjur: { v: 1, base: "fr", fr: [145,19,41,65,88,121], en: [139,17,41,63,84,117],
      ch: [["Le vélo", "The bike"], ["L’accident", "The accident"], ["Le préjudice", "The loss"], ["Le contrat", "The contract"]] },
    aptbii: { v: 1, base: "fr", fr: [153,23,44,71,92,131], en: [141,20,43,64,83,120],
      ch: [["La citation", "The quote"], ["Notre cerveau", "Our brain"], ["La mémoire", "Memory"], ["Avec ou sans l’IA", "With or without AI"]] },
    efbii: { v: 1, base: "en", fr: [147,18,41,74,96,126], en: [133,17,38,66,87,112],
      ch: [["L’idée", "The idea"], ["Le pitch", "The pitch"], ["La marque", "The brand"], ["Le lancement", "The launch"]] }
  };
  const L = { fr: "Français", en: "English" };
  const has = id => id in FILES, src = (id, l) => "videos/" + id + "-" + l + ".mp4?v=" + FILES[id].v;
  const mn = s => Math.max(1, Math.round(s / 60)) + " min";
  const PLAY = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3l15 9-15 9z"/></svg>';
  const style = c => "--cc:var(--c-" + c.accent + ");--cs:var(--c-" + c.accent + "-soft)";
  const closed = id => '<button type="button" class="cv-go"><span class="cv-th"><img src="videos/' + id + ".jpg?v=" + FILES[id].v + '" alt="" loading="lazy" width="352" height="198"><span class="cv-pl">' + PLAY + "</span></span><span><b>Le cours en vidéo</b><small>SAM mène l’enquête : tout le cours en " + mn(FILES[id][FILES[id].base][0]) + ". En français ou en anglais.</small></span></button>";
  /* bandeau de l'accueil : s'ouvre sur place */
  const band = c => has(c.id) ? '<div class="cv" data-cv="' + c.id + '" style="' + style(c) + '">' + closed(c.id) + "</div>" : "";
  /* pastille des chapitres : ouvre la vidéo dans une fenêtre */
  const btn = c => has(c.id) ? '<button type="button" class="cm-link" data-cv-open="' + c.id + '" data-cv-style="' + style(c) + '"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4l13 8-13 8z"/></svg>Vidéo</button>' : "";

  const I = d => '<svg viewBox="0 0 24 24" aria-hidden="true">' + d + "</svg>";
  const IC = {
    play: I('<path class="f" d="M7 4l13 8-13 8z"/>'), pause: I('<path class="f" d="M6 4h4.5v16H6zM13.5 4H18v16h-4.5z"/>'),
    vol: I('<path class="f" d="M3 9v6h4l6 5V4L7 9z"/><path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"/>'), mute: I('<path class="f" d="M3 9v6h4l6 5V4L7 9z"/><path d="M16.5 9.5l5 5M21.5 9.5l-5 5"/>'),
    list: I('<path d="M9 6h11M9 12h11M9 18h11"/><path class="f" d="M3 4.500h3v3H3zM3 10.500h3v3H3zM3 16.500h3v3H3z"/>'), full: I('<path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5"/>'), small: I('<path d="M9 4v5H4M20 9h-5V4M15 20v-5h5M4 15h5v5"/>'), x: I('<path d="M5 5l14 14M19 5L5 19"/>')
  };
  /* textes du lecteur, dans la langue de la vidéo */
  const U = {
    fr: { intro: "Introduction", end: "Conclusion", play: "Lire", pause: "Pause", mute: "Couper le son", unmute: "Remettre le son", ch: "Chapitres", full: "Plein écran", unfull: "Quitter le plein écran", x: "Fermer la vidéo", lang: "Langue de la vidéo", pos: "Avancement", cc: "Sous-titres" },
    en: { intro: "Introduction", end: "Conclusion", play: "Play", pause: "Pause", mute: "Mute", unmute: "Unmute", ch: "Chapters", full: "Full screen", unfull: "Exit full screen", x: "Close the video", lang: "Video language", pos: "Progress", cc: "Subtitles" }
  };
  const hm = t => Math.floor(t / 60) + ":" + String(Math.floor(t % 60)).padStart(2, "0");

  function open(el) {
    const id = el.dataset.cv, F = FILES[id]; let lang = F.base, timer, drag = false, cc = true;
    document.querySelectorAll(".cv video").forEach(v => v.pause());
    el.innerHTML = '<div class="cvp on" tabindex="-1"><video playsinline preload="metadata" poster="videos/' + id + ".jpg?v=" + F.v + '"></video><p class="cvp-cc" hidden></p>' +
      '<button type="button" class="cvp-big" data-a="play">' + IC.play + '</button><button type="button" class="cvp-b cvp-x" data-a="x">' + IC.x + '</button>' +
      '<div class="cvp-m" hidden><b></b><ol></ol></div>' +
      '<div class="cvp-c"><div class="cvp-s" role="slider" tabindex="0" aria-valuemin="0"></div><div class="cvp-r"><button type="button" class="cvp-b" data-a="play"></button><button type="button" class="cvp-b cvp-vol" data-a="mute"></button><span class="cvp-t"></span>' +
      '<button type="button" class="cvp-b cvp-ch" data-a="menu" aria-expanded="false">' + IC.list + '<span></span></button><i></i><button type="button" class="cvp-b cvp-ccb" data-a="cc">CC</button>' +
      '<div class="cvp-l" role="group">' + [F.base, F.base === "en" ? "fr" : "en"].map(l => '<button type="button" lang="' + l + '" data-l="' + l + '" aria-label="' + L[l] + '" title="' + L[l] + '">' + l.toUpperCase() + "</button>").join("") + '</div><button type="button" class="cvp-b" data-a="full">' + IC.full + "</button></div></div></div>";
    const q = s => el.querySelector(s), P = q(".cvp"), v = q("video"), bar = q(".cvp-s"), menu = q(".cvp-m"), cap = q(".cvp-cc");
    const D = () => F[lang][0], starts = () => [0].concat(F[lang].slice(1)), name = i => i === 0 ? U[lang].intro : i > 4 ? U[lang].end : i + ". " + F.ch[i - 1][lang === "en" ? 1 : 0];
    const part = t => { const S = starts(); let k = 0; S.forEach((s, i) => { if (t >= s - .05) k = i }); return k };
    const lab = (b, t) => { if (b.getAttribute("aria-label") !== t) { b.setAttribute("aria-label", t); b.title = t } };
    const go = t => { v.currentTime = Math.max(0, Math.min(D() - .2, t)); draw() }, start = () => { const p = v.play(); if (p) p.catch(() => {}) };
    const full = () => P.classList.contains("fs") || document.fullscreenElement === P;
    function draw() {
      if (!P.isConnected) return;
      const t = v.currentTime, S = starts(), k = part(t), u = U[lang], off = v.paused;
      bar.querySelectorAll("b").forEach((b, i) => { const a = S[i], z = S[i + 1] || D(); b.style.width = Math.max(0, Math.min(1, (t - a) / (z - a))) * 100 + "%" });
      bar.setAttribute("aria-valuenow", Math.round(t)); bar.setAttribute("aria-valuetext", hm(t) + ", " + name(k));
      q(".cvp-t").textContent = hm(t) + " / " + hm(D()); q(".cvp-ch span").textContent = name(k);
      menu.querySelectorAll("button").forEach((b, i) => b.setAttribute("aria-current", i === k));
      const pb = q('.cvp-r [data-a="play"]'), st = off ? "1" : "0"; if (pb.dataset.s !== st) { pb.dataset.s = st; pb.innerHTML = off ? IC.play : IC.pause }
      lab(pb, off ? u.play : u.pause); lab(q(".cvp-big"), u.play); P.classList.toggle("off", off);
      const mb = q('[data-a="mute"]'), ms = v.muted ? "1" : "0"; if (mb.dataset.s !== ms) { mb.dataset.s = ms; mb.innerHTML = v.muted ? IC.mute : IC.vol } lab(mb, v.muted ? u.unmute : u.mute);
    }
    function caps() { const c = cc && v.textTracks[0] && v.textTracks[0].activeCues, x = c && c.length ? c[c.length - 1].text : ""; cap.hidden = !x; cap.innerHTML = ""; if (x) { const s = document.createElement("span"); s.textContent = x.replace(/&lt;/g, "<").replace(/&amp;/g, "&"); cap.append(s) } }
    function show(stay) { if (!P.isConnected) return; P.classList.add("on"); clearTimeout(timer); if (!stay) timer = setTimeout(() => { if (!v.paused && !drag && menu.hidden && !P.querySelector(".cvp-c :focus-visible")) P.classList.remove("on") }, 2600) }
    const toggle = o => { menu.hidden = !o; q('[data-a="menu"]').setAttribute("aria-expanded", o); show() };
    /* changer de langue garde l'endroit : même chapitre, même avancement dans le chapitre */
    function set(l, at, play) {
      lang = l; const u = U[l], S = starts(); P.lang = l;
      el.querySelectorAll(".cvp-l button").forEach(b => b.setAttribute("aria-pressed", b.dataset.l === l));
      bar.innerHTML = S.map((s, i) => '<span style="flex:' + ((S[i + 1] || D()) - s) + '" title="' + name(i) + '"><b></b></span>').join(""); bar.setAttribute("aria-valuemax", D());
      menu.querySelector("b").textContent = u.ch; menu.querySelector("ol").innerHTML = S.map((s, i) => '<li><button type="button" data-t="' + s + '"><span>' + name(i) + "</span><small>" + hm(s) + "</small></button></li>").join("");
      lab(q('[data-a="menu"]'), u.ch); lab(q('[data-a="full"]'), full() ? u.unfull : u.full); lab(q('[data-a="x"]'), u.x); lab(bar, u.pos); bar.removeAttribute("title"); lab(q('[data-a="cc"]'), u.cc); q(".cvp-l").setAttribute("aria-label", u.lang);
      v.innerHTML = ""; cap.hidden = true; const tr = document.createElement("track"); tr.kind = "subtitles"; tr.srclang = l; tr.label = L[l]; tr.src = "videos/" + id + "-" + l + ".vtt?v=" + F.v;
      v.src = src(id, l); v.append(tr); tr.track.mode = "hidden"; tr.track.addEventListener("cuechange", caps);
      if (at) v.addEventListener("loadedmetadata", () => { v.currentTime = at }, { once: true });
      if (play) start(); draw(); show();
    }
    function screen() {
      if (document.fullscreenElement) return document.exitFullscreen();
      const fake = () => { P.classList.toggle("fs"); document.documentElement.classList.toggle("cv-lock", P.classList.contains("fs")); sync() };
      if (P.classList.contains("fs") || !P.requestFullscreen) return fake();
      P.requestFullscreen().then(() => { try { window.screen.orientation.lock("landscape").catch(() => {}) } catch (e) {} }, fake);
    }
    function sync() { if (!P.isConnected) return; const f = full(), b = q('[data-a="full"]'); if (!b) return; b.innerHTML = f ? IC.small : IC.full; lab(b, f ? U[lang].unfull : U[lang].full); show() }
    P.addEventListener("fullscreenchange", sync);
    function close() {
      v.pause(); clearTimeout(timer); document.documentElement.classList.remove("cv-lock"); if (document.fullscreenElement === P) document.exitFullscreen();
      const d = el.closest("dialog"); if (d) return d.close(); el.innerHTML = closed(id); el.querySelector("button").focus({ preventScroll: true });
    }
    ["timeupdate", "seeked", "play", "pause", "ended", "volumechange"].forEach(n => v.addEventListener(n, draw)); ["pause", "ended"].forEach(n => v.addEventListener(n, () => show(true))); v.addEventListener("play", () => { P.classList.add("st"); show() });
    P.addEventListener("pointermove", e => { if (e.pointerType === "mouse") show() }); P.addEventListener("pointerleave", e => { if (e.pointerType === "mouse" && !v.paused && menu.hidden && !drag) P.classList.remove("on") }); P.addEventListener("focusin", () => show());
    let touch = false, was = true; P.addEventListener("pointerdown", e => { touch = e.pointerType !== "mouse"; was = P.classList.contains("on") }, true);
    P.addEventListener("click", e => {
      const b = e.target.closest("button");
      if (!b) { if (e.target.closest(".cvp-c,.cvp-m")) return; if (!menu.hidden) return toggle(false);
        if (touch && !v.paused) return was ? P.classList.remove("on") : show(); return v.paused ? start() : v.pause() }
      if (b.dataset.t) { go(+b.dataset.t); toggle(false); return start() }
      if (b.dataset.l) { if (b.dataset.l === lang) return; const k = part(v.currentTime), A = starts(), a0 = A[k], a1 = A[k + 1] || D(), x = (v.currentTime - a0) / (a1 - a0), run = !v.paused; lang = b.dataset.l; const B = starts(); return set(lang, B[k] + ((B[k + 1] || D()) - B[k]) * Math.min(1, x), run) }
      const a = b.dataset.a;
      if (a === "play") v.paused ? start() : v.pause(); else if (a === "mute") v.muted = !v.muted; else if (a === "menu") toggle(menu.hidden); else if (a === "full") screen(); else if (a === "x") close();
      else if (a === "cc") { cc = !cc; b.setAttribute("aria-pressed", cc); caps() }
    });
    const at = e => { const r = bar.getBoundingClientRect(); go((e.clientX - r.left) / r.width * D()) };
    bar.addEventListener("pointerdown", e => { drag = true; bar.setPointerCapture(e.pointerId); at(e) }); bar.addEventListener("pointermove", e => { if (drag) at(e) });
    ["pointerup", "pointercancel"].forEach(n => bar.addEventListener(n, () => { drag = false; show() }));
    P.addEventListener("keydown", e => {
      const k = e.key, b = e.target.closest("button"); if (e.metaKey || e.ctrlKey || e.altKey) return;
      if ((k === " " || k === "k") && !(b && k === " ")) v.paused ? start() : v.pause(); else if (k === "ArrowRight") go(v.currentTime + 5); else if (k === "ArrowLeft") go(v.currentTime - 5); else if (k === "f") screen(); else if (k === "m") v.muted = !v.muted;
      else if (k === "Escape" && !menu.hidden) toggle(false); else if (k === "Escape" && P.classList.contains("fs")) screen(); else return;
      e.preventDefault(); e.stopPropagation(); show();
    });
    q('[data-a="cc"]').setAttribute("aria-pressed", true); set(lang, 0, true); P.focus({ preventScroll: true });
  }
  document.addEventListener("click", e => {
    const g = e.target.closest(".cv-go"); if (g) return void setTimeout(() => open(g.closest(".cv")));
    const p = e.target.closest("[data-cv-open]"); if (!p) return;
    const d = document.createElement("dialog"); d.className = "cv-dlg"; d.setAttribute("aria-label", "Le cours en vidéo");
    d.innerHTML = '<div class="cv" data-cv="' + p.dataset.cvOpen + '" style="' + p.dataset.cvStyle + '"></div>';
    document.body.append(d); d.addEventListener("close", () => { d.querySelector("video").pause(); d.remove() });
    d.addEventListener("click", x => { if (x.target === d) d.close() });
    d.showModal(); open(d.firstChild);
  });
  window.addEventListener("hashchange", () => document.querySelectorAll(".cv-dlg").forEach(d => d.close()));
  window.CVID = { has, band, btn, files: FILES };
})();
