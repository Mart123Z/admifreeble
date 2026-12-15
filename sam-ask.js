/* Post-it SAM : poser une question à SAM (l'assistant de SAiM) sans quitter le cours.
   - Barre de surlignage (Synthèse, Fiche) : bouton au logo de SAiM → question sur le passage sélectionné.
   - QCM, Grand Test et flashcards : le même logo en haut à droite de la question.
   La fenêtre s'ouvre au-dessus du cours, se déplace comme la note d'un surlignage, et SAM sait
   d'où vient la question (matière, chapitre, onglet, section, passage ou question).

   Tout passe par SAiM, sur la même origine (mart123z.github.io) :
   - clés d'API et préférences : celles de SAiM sur cet appareil (localStorage « saim-… ») ;
   - conversations : enregistrées dans l'historique de SAiM (IndexedDB « saim ») avec l'étiquette
     « Admifreeble », et recopiées sur le compte (document saim/{uid}, 3 dernières) ;
   - réponses : mêmes modules que SAiM (cours, consignes, fournisseurs d'IA, affichage). */
const SAIM = /(^|\.)github\.io$|^(localhost|127\.0\.0\.1)$/.test(location.hostname) ? new URL("../SAiM/", location.href).href : "https://mart123z.github.io/SAiM/";
const FB = "https://www.gstatic.com/firebasejs/10.12.2/";
const LOGO_G = '<g transform="translate(5.72 0.14) scale(0.9457)" fill="none" stroke="url(#samask-g)" stroke-width="8.46" stroke-linecap="round" stroke-linejoin="round"><path d="M35.30 61.29C35.43 61.23 35.84 61.08 36.11 60.96C36.38 60.84 36.64 60.71 36.90 60.56C37.16 60.41 37.42 60.25 37.67 60.08C37.92 59.91 38.16 59.72 38.40 59.53C38.64 59.33 38.87 59.13 39.10 58.91C39.32 58.69 39.54 58.46 39.75 58.22C39.96 57.98 40.17 57.74 40.36 57.48C40.55 57.22 40.74 56.96 40.92 56.68C41.09 56.41 41.26 56.13 41.41 55.84C41.57 55.55 41.72 55.25 41.85 54.95C41.99 54.65 42.11 54.35 42.23 54.04C42.34 53.73 42.44 53.41 42.54 53.09C42.63 52.77 42.71 52.45 42.78 52.13C42.84 51.80 42.90 51.48 42.94 51.15C42.99 50.82 43.02 50.49 43.04 50.17C43.06 49.84 43.07 49.51 43.07 49.19C43.06 48.86 43.05 48.54 43.02 48.22C42.99 47.90 42.95 47.58 42.90 47.26C42.84 46.95 42.78 46.64 42.70 46.34C42.63 46.03 42.54 45.73 42.44 45.44C42.34 45.15 42.23 44.86 42.11 44.58C41.99 44.31 41.86 44.03 41.72 43.77C41.57 43.51 41.42 43.25 41.26 43.01C41.09 42.77 40.92 42.53 40.74 42.31C40.56 42.08 40.37 41.87 40.17 41.66C39.97 41.46 39.76 41.27 39.54 41.09C39.33 40.91 39.10 40.74 38.87 40.59C38.64 40.43 38.41 40.29 38.16 40.16C37.92 40.03 37.67 39.91 37.42 39.81C37.16 39.71 36.90 39.62 36.64 39.54C36.38 39.47 36.11 39.40 35.84 39.36C35.57 39.31 35.30 39.28 35.03 39.26C34.75 39.24 34.47 39.23 34.20 39.24C33.92 39.25 33.64 39.28 33.36 39.32C33.08 39.35 32.81 39.41 32.53 39.47C32.25 39.54 31.98 39.62 31.70 39.71C31.43 39.81 31.16 39.92 30.89 40.04C30.62 40.16 30.36 40.29 30.10 40.44C29.84 40.59 29.58 40.75 29.33 40.92C29.08 41.09 28.84 41.28 28.60 41.47C28.36 41.67 28.13 41.87 27.90 42.09C27.68 42.31 27.46 42.54 27.25 42.78C27.04 43.02 26.83 43.26 26.64 43.52C26.45 43.78 26.26 44.04 26.08 44.32C25.91 44.59 25.74 44.87 25.59 45.16C25.43 45.45 25.28 45.75 25.15 46.05C25.01 46.35 24.89 46.65 24.77 46.96C24.66 47.27 24.56 47.59 24.46 47.91C24.37 48.23 24.29 48.55 24.22 48.87C24.16 49.20 24.10 49.52 24.06 49.85C24.01 50.18 23.98 50.51 23.96 50.83C23.94 51.16 23.93 51.49 23.93 51.81C23.94 52.14 23.95 52.46 23.98 52.78C24.01 53.10 24.05 53.42 24.10 53.74C24.16 54.05 24.22 54.36 24.30 54.66C24.37 54.97 24.46 55.27 24.56 55.56C24.66 55.85 24.77 56.14 24.89 56.42C25.01 56.69 25.14 56.97 25.28 57.23C25.43 57.49 25.58 57.75 25.74 57.99C25.91 58.23 26.08 58.47 26.26 58.69C26.44 58.92 26.63 59.13 26.83 59.34C27.03 59.54 27.24 59.73 27.46 59.91C27.67 60.09 27.90 60.26 28.13 60.41C28.36 60.57 28.59 60.71 28.84 60.84C29.08 60.97 29.33 61.09 29.58 61.19C29.84 61.29 30.10 61.38 30.36 61.46C30.62 61.53 30.89 61.60 31.16 61.64C31.43 61.69 31.70 61.72 31.97 61.74C32.25 61.76 32.53 61.77 32.80 61.76C33.08 61.75 33.36 61.72 33.64 61.68C33.92 61.65 34.19 61.59 34.47 61.53C34.75 61.46 34.73 61.55 35.30 61.29C35.86 61.02 36.98 60.50 37.85 59.96C38.72 59.42 39.61 58.75 40.51 58.04C41.41 57.33 42.33 56.52 43.25 55.69C44.17 54.86 45.10 53.95 46.02 53.04C46.94 52.14 47.86 51.19 48.77 50.26C49.67 49.33 50.57 48.38 51.45 47.47C52.33 46.57 53.20 45.67 54.04 44.85C54.87 44.02 55.69 43.22 56.47 42.52C57.25 41.82 58.22 41.04 58.71 40.64C59.20 40.23 59.18 40.26 59.43 40.09C59.67 39.92 59.93 39.77 60.18 39.62C60.43 39.48 60.69 39.35 60.96 39.23C61.22 39.11 61.48 39.00 61.75 38.91C62.02 38.82 62.29 38.74 62.56 38.67C62.83 38.61 63.10 38.55 63.38 38.52C63.65 38.48 63.92 38.45 64.19 38.44C64.46 38.43 64.74 38.44 65.00 38.46C65.27 38.48 65.54 38.51 65.80 38.55C66.07 38.60 66.33 38.66 66.59 38.73C66.84 38.81 67.10 38.90 67.35 39.00C67.59 39.10 67.84 39.21 68.08 39.34C68.31 39.46 68.55 39.60 68.77 39.76C69.00 39.91 69.21 40.07 69.43 40.25C69.64 40.43 69.84 40.62 70.04 40.81C70.23 41.01 70.42 41.22 70.60 41.44C70.77 41.66 70.94 41.90 71.10 42.14C71.26 42.38 71.41 42.63 71.55 42.88C71.69 43.14 71.82 43.41 71.94 43.68C72.05 43.95 72.16 44.24 72.26 44.52C72.36 44.81 72.44 45.10 72.51 45.40C72.59 45.70 72.65 46.01 72.70 46.31C72.75 46.62 72.79 46.93 72.82 47.25C72.85 47.56 72.86 47.88 72.87 48.20C72.87 48.52 72.86 48.84 72.84 49.16C72.82 49.48 72.79 49.81 72.75 50.13C72.70 50.45 72.65 50.77 72.58 51.09C72.51 51.41 72.43 51.72 72.34 52.04C72.25 52.35 72.15 52.66 72.04 52.96C71.93 53.27 71.81 53.57 71.67 53.87C71.54 54.16 71.40 54.45 71.24 54.74C71.09 55.02 70.93 55.30 70.75 55.57C70.58 55.83 70.40 56.10 70.21 56.35C70.02 56.60 69.82 56.85 69.62 57.08C69.41 57.31 69.19 57.54 68.97 57.75C68.75 57.97 68.52 58.17 68.29 58.36C68.06 58.56 67.82 58.74 67.57 58.91C67.33 59.08 67.07 59.23 66.82 59.38C66.57 59.52 66.31 59.65 66.04 59.77C65.78 59.89 65.52 60.00 65.25 60.09C64.98 60.18 64.71 60.26 64.44 60.33C64.17 60.39 63.90 60.45 63.62 60.48C63.35 60.52 63.08 60.55 62.81 60.56C62.54 60.57 62.26 60.56 62.00 60.54C61.73 60.52 61.46 60.49 61.20 60.45C60.93 60.40 60.67 60.34 60.41 60.27C60.16 60.19 59.90 60.10 59.65 60.00C59.41 59.90 59.16 59.79 58.92 59.66C58.69 59.54 58.45 59.40 58.23 59.24C58.00 59.09 57.79 58.93 57.57 58.75C57.36 58.57 57.16 58.38 56.96 58.19C56.77 57.99 56.58 57.78 56.40 57.56C56.23 57.34 56.06 57.10 55.90 56.86C55.74 56.62 55.59 56.37 55.45 56.12C55.31 55.86 55.18 55.59 55.06 55.32C54.95 55.05 54.84 54.76 54.74 54.48C54.64 54.19 54.56 53.90 54.49 53.60C54.41 53.30 54.35 52.99 54.30 52.69C54.25 52.38 54.21 52.07 54.18 51.75C54.15 51.44 54.14 51.12 54.13 50.80C54.13 50.48 54.14 50.16 54.16 49.84C54.18 49.52 54.21 49.19 54.25 48.87C54.30 48.55 54.35 48.23 54.42 47.91C54.49 47.59 54.57 47.28 54.66 46.96C54.75 46.65 54.85 46.34 54.96 46.04C55.07 45.73 55.19 45.43 55.33 45.13C55.46 44.84 55.60 44.55 55.76 44.26C55.91 43.98 56.07 43.70 56.25 43.43C56.42 43.17 56.60 42.90 56.79 42.65C56.98 42.40 57.18 42.15 57.38 41.92C57.59 41.69 57.81 41.46 58.03 41.25C58.25 41.03 58.48 40.83 58.71 40.64C58.94 40.44 59.18 40.26 59.43 40.09C59.67 39.92 59.93 39.77 60.18 39.62C60.43 39.48 60.69 39.35 60.96 39.23C61.22 39.11 61.48 39.00 61.75 38.91C62.02 38.82 62.29 38.74 62.56 38.67C62.83 38.61 63.10 38.55 63.38 38.52C63.65 38.48 63.92 38.45 64.19 38.44C64.46 38.43 64.74 38.44 65.00 38.46C65.27 38.48 65.54 38.51 65.80 38.55C66.07 38.60 66.08 38.56 66.59 38.73C67.10 38.91 68.12 39.29 68.87 39.62C69.62 39.94 70.36 40.29 71.07 40.68C71.78 41.06 72.47 41.47 73.13 41.91C73.80 42.36 74.43 42.83 75.03 43.33C75.62 43.83 76.19 44.36 76.71 44.93C77.22 45.49 77.70 46.08 78.13 46.71C78.55 47.33 78.93 47.98 79.24 48.67C79.55 49.36 79.81 50.07 80.00 50.82C80.19 51.57 80.28 52.30 80.38 53.17C80.47 54.03 80.54 55.05 80.57 56.00C80.59 56.95 80.57 57.90 80.51 58.84C80.45 59.79 80.34 60.74 80.20 61.68C80.06 62.62 79.87 63.55 79.64 64.48C79.42 65.40 79.15 66.32 78.85 67.23C78.54 68.13 78.19 69.03 77.81 69.90C77.43 70.78 77.00 71.64 76.54 72.48C76.08 73.32 75.58 74.14 75.05 74.94C74.52 75.74 73.95 76.52 73.35 77.27C72.74 78.02 72.11 78.75 71.44 79.44C70.78 80.14 70.08 80.81 69.35 81.45C68.63 82.08 67.87 82.69 67.09 83.26C66.31 83.84 65.50 84.38 64.67 84.88C63.85 85.38 62.99 85.85 62.12 86.28C61.25 86.71 60.36 87.11 59.45 87.46C58.54 87.81 57.62 88.13 56.68 88.40C55.75 88.67 54.79 88.91 53.84 89.10C52.88 89.29 51.91 89.44 50.93 89.54C49.96 89.65 48.98 89.72 48.00 89.74C47.02 89.76 46.03 89.74 45.05 89.67C44.07 89.61 43.09 89.50 42.12 89.35C41.15 89.20 40.18 89.01 39.22 88.78C38.26 88.54 37.31 88.27 36.37 87.95C35.44 87.63 34.51 87.27 33.60 86.87C32.70 86.47 31.81 86.03 30.94 85.56C30.07 85.08 29.21 84.56 28.39 84.01C27.56 83.46 26.76 82.87 25.98 82.24C25.20 81.62 24.45 80.96 23.73 80.27C23.01 79.58 22.32 78.86 21.66 78.10C21.00 77.35 20.37 76.57 19.78 75.76C19.18 74.95 18.63 74.12 18.11 73.26C17.59 72.40 17.10 71.52 16.66 70.62C16.21 69.71 15.80 68.79 15.44 67.85C15.08 66.91 14.75 65.95 14.47 64.98C14.19 64.02 13.95 63.03 13.75 62.04C13.55 61.05 13.40 60.04 13.29 59.04C13.18 58.03 13.11 57.01 13.09 56.00C13.07 54.99 13.09 53.97 13.16 52.95C13.22 51.94 13.34 50.92 13.49 49.92C13.65 48.91 13.85 47.90 14.09 46.91C14.33 45.92 14.62 44.94 14.95 43.97C15.28 43.00 15.65 42.05 16.07 41.11C16.48 40.17 16.93 39.25 17.43 38.35C17.92 37.45 18.46 36.57 19.03 35.71C19.60 34.86 20.21 34.03 20.86 33.23C21.50 32.42 22.19 31.64 22.90 30.90C23.61 30.16 24.36 29.44 25.14 28.76C25.92 28.08 26.73 27.43 27.57 26.82C28.40 26.20 29.27 25.63 30.15 25.09C31.04 24.55 31.96 24.05 32.89 23.59C33.82 23.13 34.78 22.71 35.75 22.34C36.72 21.96 37.71 21.63 38.71 21.34C39.71 21.04 40.73 20.80 41.76 20.59C42.78 20.39 43.82 20.23 44.86 20.12C45.90 20.01 46.95 19.94 48.00 19.92C49.05 19.90 50.10 19.92 51.15 19.99C52.20 20.06 53.25 20.18 54.29 20.34C55.33 20.50 56.37 20.71 57.39 20.96C58.41 21.21 59.43 21.51 60.43 21.85C61.43 22.19 62.42 22.58 63.39 23.00C64.35 23.43 65.76 24.18 66.24 24.41"/><path d="M56.26 25.07L66.24 24.41L61.30 15.72"/></g>';
const LOGO = '<svg class="sam-logo" viewBox="8 8 84 84" aria-hidden="true" focusable="false"><use href="#samask-logo"/></svg>';
const POS_KEY = "samw-pos";

/* ---------- Logo (une seule définition, réutilisée partout) ---------- */
function sprite() {
  if (document.getElementById("samask-logo")) return;
  const d = document.createElement("div");
  d.innerHTML = '<svg width="0" height="0" style="position:absolute;width:0;height:0;overflow:hidden" aria-hidden="true" focusable="false"><defs>' +
    '<linearGradient id="samask-g" gradientUnits="userSpaceOnUse" x1="13.09" y1="15.72" x2="80.57" y2="89.74"><stop offset="0" class="sg1"/><stop offset=".5" class="sg2"/><stop offset="1" class="sg3"/></linearGradient>' +
    '<symbol id="samask-logo" viewBox="8 8 84 84">' + LOGO_G + "</symbol></defs></svg>";
  document.body.prepend(d.firstChild);
}

/* ---------- Contexte : où est l'élève ---------- */
function chapterInfo() {
  let id = null; try { id = CUR; } catch (e) {}                    /* CUR, M : globales du script principal */
  let course = null, ch = null;
  try { if (id && typeof M !== "undefined") for (const c of M.courses) { const x = (c.chapters || []).find(k => k.id === id); if (x) { course = c; ch = x; break; } } } catch (e) {}
  return { id, short: course ? course.short || course.name : "", course: course ? course.name : "", label: ch ? ch.label || "" : "", title: ch ? ch.title || "" : "" };
}
const tabLabel = () => { const t = document.querySelector('[role="tab"][id^="tab-"][aria-selected="true"]'); return t ? t.childNodes[0].textContent.trim() : ""; };
const clean = el => { if (!el) return ""; const c = el.cloneNode(true); c.querySelectorAll(".sam-q,.katex-mathml,script,style").forEach(x => x.remove()); return c.textContent.replace(/\s+/g, " ").trim(); };
const cut = (s, n) => (s.length > n ? s.slice(0, n - 1) + "…" : s);

/* Titre de section le plus proche au-dessus d'un nœud */
export function sectionOf(root, node) {
  if (!root || !node) return "";
  let h = null;
  root.querySelectorAll("h1,h2,h3,h4").forEach(x => { if (x.contains(node) || (x.compareDocumentPosition(node) & Node.DOCUMENT_POSITION_FOLLOWING)) h = x; });
  if (!h) return "";
  const c = h.cloneNode(true); c.querySelectorAll(".katex-mathml").forEach(x => x.remove());
  return [...c.childNodes].map(n => n.textContent.replace(/\s+/g, " ").trim()).filter(Boolean).join(" ");
}

function qcmCtx(btn) {
  const quiz = btn.closest(".quiz"); if (!quiz) return null;
  const opts = [...quiz.querySelectorAll(".opt")].map((o, k) => ({ t: clean(o.querySelector("span:last-child")), right: o.classList.contains("right"), wrong: o.classList.contains("wrong"), sel: o.classList.contains("sel") }));
  const done = opts.some(o => o.right);
  const expl = quiz.querySelector(".qx .expl");
  const head = quiz.querySelector(".q-head span");
  return { kind: "qcm", where: head ? clean(head) : "QCM", q: clean(quiz.querySelector(".q-text")), opts, done, expl: expl ? clean(expl) : "", src: clean(quiz.querySelector(".q-src")) };
}
function flashCtx(btn) {
  const card = btn.closest(".card"); if (!card) return null;
  const pos = card.querySelector("#fcPos");
  return { kind: "flash", where: "Flashcard" + (pos && pos.textContent ? " " + pos.textContent : ""), q: clean(card.querySelector("#fcQ")), a: clean(card.querySelector("#fcA")), tag: clean(card.querySelector("#fcTag")), flipped: card.classList.contains("flip") };
}
function gtCtx(btn) {
  const q = btn.closest(".gt-q"); if (!q) return null;
  const opts = [...q.querySelectorAll(".gt-o")].map(o => ({ t: clean(o), right: /\b(ok|good|right|is-ok)\b/.test(o.className), wrong: /\b(ko|bad|wrong)\b/.test(o.className) }));
  return { kind: "qcm", where: "Grand Test · " + clean(q.querySelector(".gt-qn")), q: clean(q.querySelector(".gt-qt")), opts, done: !!q.querySelector(".gt-cor"), expl: clean(q.querySelector(".gt-cor")), src: clean(q.querySelector(".gt-tag")) };
}

/* Texte envoyé à SAM au début de la conversation (lisible aussi dans l'historique de SAiM) */
function ctxText(ctx, info) {
  const place = ["Admifreeble", [info.short, [info.label, info.title].filter(Boolean).join(" : ")].filter(Boolean).join(" › ")].filter(Boolean).join(" · ");
  const L = ["[" + place + "]"];
  if (ctx.kind === "passage") {
    L.push((ctx.tabLabel || "Cours") + (ctx.section ? " › " + ctx.section : "") + " · passage surligné :");
    L.push("« " + cut(ctx.q, 1500) + " »");
  } else if (ctx.kind === "qcm") {
    L.push(ctx.where + (ctx.src ? " (" + ctx.src + ")" : "") + " :");
    L.push(cut(ctx.q, 800));
    ctx.opts.forEach((o, k) => L.push("ABCDE"[k] + ". " + cut(o.t, 300) + (ctx.done && o.right ? "  ✓ bonne réponse" : "") + (o.wrong ? "  ✗ réponse choisie par l’élève" : "")));
    if (!ctx.done) L.push("(L’élève n’a pas encore répondu : ne donne pas la bonne réponse sauf s’il la demande, guide-le plutôt.)");
    else if (ctx.expl) L.push("Correction affichée : " + cut(ctx.expl, 600));
  } else if (ctx.kind === "flash") {
    L.push(ctx.where + (ctx.tag ? " (" + ctx.tag + ")" : "") + " :");
    L.push("Recto : " + cut(ctx.q, 600));
    L.push("Verso : " + cut(ctx.a, 900) + (ctx.flipped ? "" : "  (l’élève n’a pas encore retourné la carte : ne révèle pas le verso sauf s’il le demande)"));
  }
  return L.join("\n");
}
function ctxHTML(ctx, info) {
  const esc = s => String(s || "").replace(/[&<>"]/g, m => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[m]));
  const top = [info.short, info.label].filter(Boolean).join(" › ") + " · " + (ctx.kind === "passage" ? (ctx.tabLabel || "Cours") + (ctx.section ? " › " + ctx.section : "") : ctx.where);
  const body = ctx.kind === "passage" ? "<q>" + esc(cut(ctx.q, 260)) + "</q>" : esc(cut(ctx.q, 260));
  return "<small>" + esc(top) + "</small>" + body;
}

/* ---------- Modules de SAiM (chargés à la première question) ---------- */
let mods = null;
function loadCSS(href) { return new Promise(res => { if (document.querySelector('link[href="' + href + '"]')) return res(); const l = document.createElement("link"); l.rel = "stylesheet"; l.href = href; l.onload = l.onerror = () => res(); document.head.append(l); }); }
function loadScript(src, test) { return new Promise((res, rej) => { if (test()) return res(); const s = document.createElement("script"); s.src = src; s.onload = res; s.onerror = rej; document.head.append(s); }); }
function load() {
  if (!mods) mods = Promise.all([
    import(SAIM + "js/store.js"), import(SAIM + "js/providers.js"), import(SAIM + "js/kb.js"), import(SAIM + "js/prompt.js"), import(SAIM + "js/render.js"),
    import(SAIM + "js/cloud.js"),
    import(FB + "firebase-app.js"), import(FB + "firebase-auth.js"), import(FB + "firebase-firestore.js"),
    loadScript(SAIM + "vendor/marked.min.js", () => window.marked), loadScript(SAIM + "vendor/purify.min.js", () => window.DOMPurify),
    loadCSS("sam-md.css?v=3")
  ]).then(([store, prov, kb, prompt, render, cloud, fapp, fauth, fs]) => ({ store, prov, kb, prompt, render, cloud, fapp, fauth, fs }))
    .catch(e => { mods = null; throw e; });
  return mods;
}

/* ---------- Fenêtre ---------- */
let win = null, list = null, input = null, send = null, ctxBox = null, openLink = null;
let conv = null, ctxNow = null, busy = null, user = null;
function ensureWin() {
  if (win) return;
  win = document.createElement("div"); win.className = "samw"; win.hidden = true;
  win.setAttribute("role", "dialog"); win.setAttribute("aria-label", "Question à SAM");
  win.innerHTML = '<div class="samw-h" title="Glisser pour déplacer"><span class="samw-grip" aria-hidden="true"></span>' + LOGO + "<b>SAM</b>" +
    '<button type="button" class="samw-btn" data-new title="Nouvelle question sur le même passage">Nouvelle</button>' +
    '<a class="samw-btn" data-open target="_blank" rel="noopener" title="Continuer cette conversation dans SAiM">Ouvrir dans SAiM</a>' +
    '<button type="button" class="samw-x" aria-label="Fermer" title="Fermer">×</button></div>' +
    '<div class="samw-ctx"></div><div class="samw-list" aria-live="polite"></div>' +
    '<div class="samw-in"><textarea rows="1" placeholder="Pose ta question à SAM…" aria-label="Ta question"></textarea><button type="button" class="samw-send">Envoyer</button></div>' +
    '<div class="samw-f">Conversation enregistrée dans SAiM (historique « Admifreeble »).</div>';
  document.body.append(win);
  list = win.querySelector(".samw-list"); input = win.querySelector("textarea"); send = win.querySelector(".samw-send");
  ctxBox = win.querySelector(".samw-ctx"); openLink = win.querySelector("[data-open]");
  win.querySelector(".samw-x").onclick = close;
  win.querySelector("[data-new]").onclick = () => { if (ctxNow) start(ctxNow); input.focus(); };
  send.onclick = () => { if (busy) busy.abort(); else ask(); };
  input.addEventListener("keydown", e => { if (e.key === "Enter" && !e.shiftKey && !e.isComposing) { e.preventDefault(); if (!busy) ask(); } });
  input.addEventListener("input", grow);
  win.addEventListener("keydown", e => { if (e.key === "Escape") { e.stopPropagation(); close(); } });
  /* glisser-déposer par l'en-tête (souris et doigt) */
  const head = win.querySelector(".samw-h"); let drag = null;
  head.addEventListener("pointerdown", e => {
    if (e.target.closest("button,a") || matchMedia("(max-width:600px)").matches) return;
    e.preventDefault(); const r = win.getBoundingClientRect();
    drag = { dx: e.clientX - r.left, dy: e.clientY - r.top }; head.setPointerCapture(e.pointerId); win.classList.add("drag");
  });
  head.addEventListener("pointermove", e => { if (drag) move(e.clientX - drag.dx, e.clientY - drag.dy); });
  const end = () => { if (!drag) return; drag = null; win.classList.remove("drag"); try { localStorage.setItem(POS_KEY, JSON.stringify({ x: parseFloat(win.style.left), y: parseFloat(win.style.top) })); } catch (e) {} };
  head.addEventListener("pointerup", end); head.addEventListener("pointercancel", end);
  window.addEventListener("resize", () => { if (!win.hidden) move(parseFloat(win.style.left) || 0, parseFloat(win.style.top) || 0); });
}
function grow() { input.style.height = "auto"; input.style.height = Math.min(140, input.scrollHeight) + "px"; }
function move(x, y) {
  const w = win.offsetWidth, h = win.offsetHeight, vw = document.documentElement.clientWidth, vh = window.innerHeight;
  win.style.left = Math.min(Math.max(8, x), Math.max(8, vw - w - 8)) + "px";
  win.style.top = Math.min(Math.max(8, y), Math.max(8, vh - h - 8)) + "px";
}
function place(rect) {
  let pos = null; try { pos = JSON.parse(localStorage.getItem(POS_KEY) || "null"); } catch (e) {}
  const w = win.offsetWidth, vw = document.documentElement.clientWidth;
  if (pos && typeof pos.x === "number") move(pos.x, pos.y);
  else if (rect) move(rect.right + 16 + w < vw ? rect.right + 16 : rect.left - w - 16 > 0 ? rect.left - w - 16 : vw - w - 16, Math.max(70, rect.top - 40));
  else move(vw - w - 24, 90);
}
function close() { if (win) win.hidden = true; }
function focusInput() { const f = () => { if (!win.hidden) input.focus({ preventScroll: true }); }; f(); setTimeout(f, 60); setTimeout(f, 300); }
const scroll = () => { list.scrollTop = list.scrollHeight; };

function hello(html) { list.innerHTML = '<p class="samw-hello">' + html + "</p>"; }
function userBubble(t) { const d = document.createElement("div"); d.className = "samw-u"; d.textContent = t; list.append(d); return d; }
function samBubble() { const d = document.createElement("div"); d.className = "samw-a"; d.innerHTML = LOGO + '<div class="m-body md pending cursor">…</div>'; list.append(d); return d.querySelector(".m-body"); }

/* Nouvelle conversation sur un passage / une question */
function start(ctx) {
  if (busy) busy.abort();
  ctxNow = ctx; conv = null;
  ctxBox.innerHTML = ctxHTML(ctx, ctx.info);
  openLink.hidden = true;
  const ph = { passage: "Que veux-tu savoir sur ce passage ?", qcm: "Une question sur ce QCM ?", flash: "Une question sur cette carte ?" }[ctx.kind];
  hello(ph + "<br><small>SAM sait où tu en es dans le cours.</small>");
  input.value = ""; grow(); send.textContent = "Envoyer"; send.classList.remove("busy");
}

async function currentUser(m) {
  const auth = m.fauth.getAuth(m.fapp.getApp());
  const u = auth.currentUser; if (!u) return null;
  return { uid: u.uid, name: (u.email || "").split("@")[0] };
}
function pickKey(m, uid) {
  const keys = m.store.Local.keys(uid) || [], act = m.store.Local.active(uid);
  const k = (act && keys.find(x => x.id === act.key)) || keys[0];
  if (!k) return null;
  return Object.assign({}, k, { model: (act && act.key === k.id && act.model) || k.model });
}

async function ask() {
  const text = input.value.trim(); if (!text || !ctxNow) return;
  let m;
  try { m = await load(); } catch (e) { hello("SAM n’a pas pu être chargé. Vérifie ta connexion internet."); return; }
  user = await currentUser(m).catch(() => null);
  if (!user) { hello("Connecte-toi à Admifreeble pour parler à SAM."); return; }
  const k = pickKey(m, user.uid), p = k && m.prov.byId(k.p);
  if (!k || !p) { hello('Pour parler à SAM, ajoute d’abord ta clé d’API dans <a href="' + SAIM + '" target="_blank" rel="noopener">SAiM</a> (Réglages › Clés), sur cet appareil. Elle servira aussi ici.'); return; }
  if (list.querySelector(".samw-hello")) list.innerHTML = "";
  input.value = ""; grow();

  const info = ctxNow.info;
  if (!conv) {
    conv = { id: m.store.uidGen(), uid: user.uid, src: "admi", title: cut((info.short ? info.short + " · " : "") + text.replace(/\s+/g, " "), 60), created: Date.now(), updated: Date.now(), msgs: [] };
    conv.msgs.push({ r: "u", t: ctxText(ctxNow, info) + "\n\n" + text, ts: Date.now() });
  } else conv.msgs.push({ r: "u", t: text, ts: Date.now() });
  userBubble(text); scroll();
  await save(m);
  openLink.href = SAIM + "#c=" + conv.id; openLink.hidden = false;

  /* Réglages de SAiM sur cet appareil ; le semestre du chapitre ouvert est toujours inclus */
  const prefs = m.store.Local.prefs(user.uid);
  await m.kb.KB.load().catch(() => {});
  const here = info.id && m.kb.KB.chapter(info.id);
  m.kb.KB.setSems(prefs.sems.concat(here ? [here.c.sem || 1] : []));
  const see = m.prov.canSee(p, k.model, (k.models || []).find(x => x.id === k.model));
  /* Agenda (Ultra) : cours Outlook, dates du calendrier et dates perso ; SAM peut proposer d'en ajouter */
  let agenda = null;
  try { const A = await Promise.race([import(SAIM + "js/agenda.js?v=2"), new Promise((_, no) => setTimeout(no, 5000))]); const v = await Promise.race([A.loadAll(), new Promise((_, no) => setTimeout(no, 5000))]); agenda = { ok: !!v.ok, text: A.promptText(v), rule: A.AGENDA_RULE }; } catch (e) {}
  const req = m.prompt.buildRequest(conv, { eco: prefs.eco, name: user.name, perso: null, agenda, native: m.prov.nativePdf(p), vision: see !== false });
  const system = req.system + "\n\n" + POSTIT_RULE + (info.id ? "\nChapitre ouvert par l’élève : " + info.id + "." : "");

  const body = samBubble(); scroll();
  const a = { r: "a", t: "", ts: Date.now(), model: k.model }, cache = new Map();
  const ctl = new AbortController(); busy = ctl;
  send.textContent = "Arrêter"; send.classList.add("busy");
  let raf = 0;
  const paint = () => { raf = 0; body.classList.remove("pending"); m.render.renderMarkdown(body, a.t, { cache, choiceDone: true }); body.classList.add("cursor"); const near = list.scrollHeight - list.scrollTop - list.clientHeight < 140; if (near) scroll(); };
  let err = null;
  try {
    await m.prov.chat({ provider: p, key: k.key, model: k.model, system, messages: req.messages, signal: ctl.signal, onText: (_, all) => { a.t = all; if (!raf) raf = requestAnimationFrame(paint); } });
    if (!a.t.trim()) err = "Le modèle a renvoyé une réponse vide. Réessaie ou change de modèle dans SAiM.";
  } catch (e) {
    if (e.name === "AbortError") { if (!a.t) a.t = "_(Réponse arrêtée.)_"; }
    else err = m.prov.explain(e, p);
  } finally {
    cancelAnimationFrame(raf); busy = null;
    send.textContent = "Envoyer"; send.classList.remove("busy");
  }
  body.classList.remove("cursor", "pending");
  if (err) { const box = body.parentNode; box.innerHTML = LOGO + '<div class="samw-err"><b>SAM n’a pas pu répondre.</b> </div>'; box.querySelector(".samw-err").append(err); scroll(); return; }
  m.render.renderMarkdown(body, a.t, { cache, choiceDone: true });
  conv.msgs.push({ r: "a", t: a.t, ts: a.ts, model: a.model });
  await save(m);
  if (!win.hidden) focusInput();
}

const POSTIT_RULE = `FENÊTRE POST-IT D’ADMIFREEBLE : l’élève te pose cette question depuis une petite fenêtre ouverte au-dessus de son cours, à propos du passage, du QCM ou de la flashcard indiqués entre crochets au début de la conversation. Appuie-toi d’abord sur ce passage et sur le chapitre ouvert. Réponds court et clair (en général 3 à 10 lignes) : Markdown simple, LaTeX et encadrés possibles ; pas de bloc « choix », pas de carte, de frise ni de graphique sauf si c’est vraiment indispensable. Le bloc source n’est utile que si tu renvoies vers un AUTRE chapitre que celui ouvert.`;

/* ---------- Enregistrement : historique de SAiM + compte ---------- */
let cloudTimer = null;
async function save(m) {
  conv.updated = Date.now();
  try { await m.store.Convs.put(conv); } catch (e) {}
  clearTimeout(cloudTimer);
  const c = conv;
  cloudTimer = setTimeout(() => pushCloud(m, c).catch(() => {}), 2500);
}
/* Lecture puis écriture du document saim/{uid} : on remplace ou ajoute cette conversation,
   on garde les 3 plus récentes et on ne touche ni aux réglages ni aux clés. */
async function pushCloud(m, c) {
  if (!user || !c.msgs.length) return;
  const db = m.fs.getFirestore(m.fapp.getApp()), ref = m.fs.doc(db, "saim", user.uid);
  const snap = await m.fs.getDoc(ref), d = snap.exists() ? snap.data() : {};
  const convs = (d.convs || []).filter(x => x.id !== c.id).concat([c]).sort((a, b) => (b.updated || 0) - (a.updated || 0)).slice(0, m.cloud.CLOUD_CONVS || 3);
  const data = { convs: m.cloud.fit(convs), prefs: d.prefs || {}, keys: d.keys || [], updated: m.fs.serverTimestamp() };
  await m.fs.setDoc(ref, data);
}

/* ---------- Ouverture ---------- */
async function open(ctx, rect) {
  sprite(); ensureWin();
  ctx.info = chapterInfo();
  if (!ctx.tabLabel) ctx.tabLabel = tabLabel();
  await loadCSS("sam-md.css?v=3");
  start(ctx);
  win.hidden = false; place(rect);
  focusInput();
  load().catch(() => {});                                   /* on prépare SAM pendant que l'élève écrit */
}

/* ---------- Logo sur les questions (QCM, Grand Test, flashcards) ---------- */
function addBtn(host, where, title) {
  if (host.querySelector(":scope>.sam-q")) return;
  const b = document.createElement("button");
  b.type = "button"; b.className = "sam-q"; b.title = title; b.setAttribute("aria-label", title); b.innerHTML = LOGO;
  b.addEventListener("pointerdown", e => e.stopPropagation());
  b.addEventListener("click", e => {
    e.preventDefault(); e.stopPropagation();
    const ctx = where === "qcm" ? qcmCtx(b) : where === "gt" ? gtCtx(b) : flashCtx(b);
    if (ctx) open(ctx, b.getBoundingClientRect());
  });
  b.addEventListener("keydown", e => e.stopPropagation());     /* Espace / Entrée ne retournent pas la flashcard */
  host.classList.add("has-sam");
  if (where === "qcm") host.prepend(b); else host.append(b);
}
function scan() {
  document.querySelectorAll(".quiz .q-text").forEach(x => addBtn(x, "qcm", "Demander à SAM à propos de cette question"));
  document.querySelectorAll(".card .face").forEach(x => { if (x.closest(".fc-stage")) addBtn(x, "flash", "Demander à SAM à propos de cette carte"); });
  document.querySelectorAll(".gt-q .gt-qh").forEach(x => addBtn(x, "gt", "Demander à SAM à propos de cette question"));
}
let pend = 0;
new MutationObserver(() => { if (!pend) pend = requestAnimationFrame(() => { pend = 0; scan(); }); }).observe(document.body, { childList: true, subtree: true });
sprite(); scan();

window.SAMASK = { open, sectionOf, LOGO };
