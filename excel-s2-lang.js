/* Advanced Excel (S2) : case « English ». Français par défaut ; cochée, le cours s'affiche en anglais.
   Ici : le choix de la langue et les titres anglais. Le contenu anglais (excel-s2-en.js, cartes/excelii-en.js) n'est chargé que si la case est cochée.
   Modifier le cours = modifier les deux langues, puis augmenter V (et la version de excelii dans carte.js pour la carte mentale).
   Les Blocks 1 à 5 (S1) restent en français. À charger après excel-s2-ex.js. */
(function () {
  "use strict";
  const V = 1;
  const EN = {
    "footer": "Revision sheets built from the Advanced Excel course page, its exercises and its past exams, and from Microsoft’s Excel 365 documentation for the details of the functions. The past exams have no official solutions: the answers are suggestions, checked in the initial files.",
    "ch": {
      "excelii-6": {
        "label": "Block 6",
        "title": "S1 review, Text to Columns, protection and precise ranges",
        "lede": "S1 formulas to review, importing .csv and .txt files, Text to Columns, protecting a sheet, precise ranges rather than whole columns."
      },
      "excelii-7": {
        "label": "Block 7",
        "title": "Lookup, errors, text, conditional formatting and validation",
        "lede": "VLOOKUP, HLOOKUP, INDEX and MATCH, IFERROR and IS functions, text functions, conditional formatting, Data Validation and Remove Duplicates."
      },
      "excelii-8": {
        "label": "Block 8",
        "title": "Ranks, rounding, dynamic arrays, error bars and scenarios",
        "lede": "RANK, ROUND, MROUND, AGGREGATE, MOD, UNIQUE, SORT, SORTBY, FILTER, TRANSPOSE, confidence intervals and Scenario Manager."
      },
      "excelii-9": {
        "label": "Block 9",
        "title": "Dates, OFFSET, random numbers, macros, Data Tables and Monte Carlo",
        "lede": "Dates and working days, TRANSPOSE and OFFSET, CONVERT, RAND, macros, Data Tables and Monte Carlo simulation."
      },
      "excelii-ex": {
        "label": "Exercises",
        "title": "Integrated exercises for Blocks 6 to 9 and S2 review",
        "lede": "The course exercises, question by question, with the formula, the expected result and the Block to review."
      },
      "excelii-exam": {
        "label": "Past exams",
        "title": "Five past exams with answers",
        "lede": "May 2023, June 2023, April 2024, May 2024 and May 2026, with the answers and the skills that come up every time."
      }
    }
    };
  const WHAT = { "excelii-6": "Formula sheet and summary", "excelii-7": "Formula sheet and summary", "excelii-8": "Formula sheet and summary", "excelii-9": "Formula sheet and summary", "excelii-ex": "Exercises with answers", "excelii-exam": "Papers with answers" };
  const mine = h => /^excelii-/.test(h || "");
  const XLE = window.XLE = {};
  let ch = null, ess = null, wait = null, done = null;
  /* Choix enregistré : clé « hub- », donc retrouvé sur tous les appareils du compte */
  XLE.want = () => { try { return JSON.parse(localStorage.getItem("hub-xllang")) === "en" } catch (e) { return false } };
  const set = en => { try { S.set("hub-xllang", en ? "en" : "fr") } catch (e) { try { localStorage.setItem("hub-xllang", JSON.stringify(en ? "en" : "fr")) } catch (_) {} } };
  /* Anglais demandé et chargé */
  XLE.on = () => !!ch && XLE.want();
  XLE.ready = (c, e) => { ch = c; ess = e; if (done) done() };
  const load = () => ch ? Promise.resolve() : wait || (wait = new Promise((ok, ko) => {
    const s = document.createElement("script"), no = () => { wait = null; s.remove(); ko(new Error("excel-s2-en.js")) };
    done = ok; s.src = "excel-s2-en.js?v=" + V; s.onerror = no; s.onload = () => { if (!ch) no() }; document.head.appendChild(s);
  }));

  /* Titres du cours et des chapitres dans la langue choisie */
  const course = M.courses.find(c => c.id === "excelii"), FR = { footer: course.footer, ch: {} };
  course.chapters.forEach(c => { FR.ch[c.id] = { label: c.label, title: c.title, lede: c.lede, what: META[c.id].what } });
  function apply() {
    const en = XLE.want(), L = en ? EN : FR;
    course.footer = L.footer;
    course.chapters.forEach(c => { const t = L.ch[c.id]; c.label = t.label; c.title = t.title; c.lede = t.lede; const w = en ? WHAT[c.id] : FR.ch[c.id].what; if (w) META[c.id].what = w; else delete META[c.id].what });
  }
  /* Retient l'affichage d'un chapitre le temps de charger l'anglais */
  XLE.hold = h => { apply(); if (!mine(h) || !XLE.want() || ch) return false; const go = () => { route(); if (window.I18N_BIZ) I18N_BIZ.sync() }; load().then(go, () => { set(false); go() }); return true };
  Object.keys(EN.ch).forEach(id => { const fr = CH[id], e = ESS[id]; CH[id] = () => { const en = XLE.on(); if (e) ESS[id] = en ? ess[id] : e; return (en ? ch[id] : fr)() } });

  XLE.btn = () => '<label class="xllang" title="Afficher le cours en anglais (Blocks 6 à 9, exercices, examens)"><input type="checkbox" data-xle' + (XLE.want() ? " checked" : "") + ">English</label>";
  XLE.pdf = id => mine(id) && XLE.on();
  document.addEventListener("change", e => {
    const b = e.target.closest && e.target.closest("[data-xle]"); if (!b) return;
    const y = window.scrollY, en = b.checked; set(en);
    const go = () => {
      route(); if (window.I18N_BIZ) I18N_BIZ.sync();
      if (!/^#carte-/.test(location.hash)) window.scrollTo(0, y);
      const n = document.querySelector("[data-xle]"); if (n) n.focus({ preventScroll: true });
    };
    if (en && !ch) { b.disabled = true; load().then(go, () => { set(false); b.disabled = false; b.checked = false }) } else go();
  });
})();
