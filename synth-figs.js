/* Schémas et graphiques animés insérés dans la Synthèse, à côté des explications.
   Les onglets « Schémas » et « Graphiques animés » restent inchangés.
   Placement : section choisie par proximité de vocabulaire, sauf correction dans OVR. */
(function () {
  const STOP = new Set("avec dans pour plus moins sont elle elles leur leurs mais cette cela ceci tout tous toute toutes entre sans sous comme quand donc ainsi aussi alors autre autres être avoir fait faire peut peuvent doit doivent chaque même mêmes deux trois quel quelle quels quelles dont vers selon après avant encore très bien that this with from what which when their there they your have will into more than each also only were been does such these those about other some most must over then them very what".split(" "));
  const norm = s => String(s).replace(/<[^>]+>/g, " ").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
  const toks = s => norm(s).split(/[^a-z0-9]+/).filter(w => w.length >= 4 && !STOP.has(w)).map(w => w.length > 6 ? w.slice(0, 6) : w);
  function bag(s, wt, into) { const m = into || new Map(); toks(s).forEach(w => m.set(w, (m.get(w) || 0) + wt)); return m; }
  function score(a, b, idf) { let s = 0; a.forEach((v, w) => { if (b.has(w)) s += Math.min(v, 3) * Math.min(b.get(w), 3) * (idf.get(w) || 0); }); return s; }

  /* Corrections manuelles : OVR[fiche][clé] = id de section ('-' pour ne pas insérer). Clé : d0, d1… (schémas), a0, a1… (graphiques animés) */
  const OVR = Object.assign({
    ecoch0: { d1: "plan" },
    pdc6: { d2: "graphique" },
    biz11: { d0: "s2" }
  }, window.SYF_OVR || {});

  function renameDefs(el) {
    const ids = [...el.querySelectorAll("defs [id], marker[id], linearGradient[id], radialGradient[id], clipPath[id], pattern[id], mask[id], filter[id], symbol[id]")].map(e => e.id);
    if (!ids.length) return;
    const map = {}; ids.forEach(id => { map[id] = id + "-sy"; });
    el.querySelectorAll("*").forEach(n => {
      if (map[n.id]) n.id = map[n.id];
      for (const at of [...n.attributes]) {
        if (!/#/.test(at.value)) continue;
        let v = at.value; ids.forEach(id => { v = v.split("url(#" + id + ")").join("url(#" + map[id] + ")"); if (v === "#" + id) v = "#" + map[id]; });
        if (v !== at.value) n.setAttribute(at.name, v);
      }
    });
  }

  function pieces(D) {
    const out = [];
    const tmp = document.createElement("div"); tmp.innerHTML = D.diagrams || "";
    [...tmp.children].forEach((el, i) => {
      if (el.matches("style,script")) return;
      const t = el.querySelector("h3,h4"); out.push({ key: "d" + i, kind: "dg", el, title: t ? t.textContent : "", text: el.textContent });
    });
    const at = (D.extraTabs || []).find(t => t.id === "anim");
    const scs = at ? (Array.isArray(at.sc) ? at.sc : (/__SC/.test(String(at.render)) && Array.isArray(window.__SC) ? window.__SC : null)) : null;
    if (scs) scs.forEach((sc, i) => out.push({ key: "a" + i, kind: "anim", sc, title: (sc.t || "") + " " + (sc.tag || ""), text: (sc.t || "") + " " + (sc.tag || "") + " " + (sc.res || "") + " " + (sc.steps || []).map(s => s.txt || "").join(" ") }));
    return out;
  }

  function plan(D, prose) {
    const secs = [...prose.querySelectorAll(":scope > section[id^='s-']")];
    if (!secs.length) return [];
    const P = pieces(D); if (!P.length) return [];
    const sb = secs.map(s => { const h = s.querySelector("h2"); const m = bag(h ? h.textContent : "", 4); bag(s.textContent, 1, m); return m; });
    const df = new Map(); sb.forEach(m => m.forEach((v, w) => df.set(w, (df.get(w) || 0) + 1)));
    const idf = new Map(); df.forEach((n, w) => idf.set(w, Math.log(1 + secs.length / n)));
    const ov = OVR[D.id] || {};
    return P.map(pc => {
      const pb = bag(pc.title, 4); bag(pc.text, 1, pb);
      let si = -1;
      if (ov[pc.key] === "-") return null;
      if (ov[pc.key]) si = secs.findIndex(s => s.id === "s-" + ov[pc.key]);
      if (si < 0) { let best = -1; sb.forEach((m, i) => { const v = score(pb, m, idf); if (v > best) { best = v; si = i; } }); }
      const sec = secs[si];
      /* bloc le plus proche dans la section */
      const blocks = [...sec.children].filter(b => b.tagName !== "H2" && !b.classList.contains("sy-fig"));
      let bi = -1, bv = 0;
      blocks.forEach((b, i) => { const v = score(pb, bag(b.textContent, 1, b.matches("h3,h4") ? bag(b.textContent, 3) : null), idf); if (v > bv * 1.0001) { bv = v; bi = i; } });
      let after = bi >= 0 && bv > 0.5 ? blocks[bi] : blocks[blocks.length - 1];
      if (after && after.matches("h3,h4") && after.nextElementSibling) after = after.nextElementSibling;
      return { pc, sec, after };
    }).filter(Boolean);
  }

  function place(D, prose) {
    let P; try { P = plan(D, prose); } catch (e) { return; }
    if (!P.length) return;
    const lastAfter = new Map();
    P.forEach(({ pc, sec, after }) => {
      const fig = document.createElement("figure");
      fig.className = "sy-fig sy-" + pc.kind; fig.dataset.k = pc.key;
      fig.innerHTML = '<figcaption class="sy-cap">' + (pc.kind === "anim" ? "Graphique animé" : "Schéma") + "</figcaption>";
      if (pc.kind === "dg") { renameDefs(pc.el); fig.appendChild(pc.el); }
      else { const box = document.createElement("div"); box.className = "sy-anim-box"; fig.appendChild(box); try { ECO.stepper(box, [pc.sc]); } catch (e) { fig.remove(); return; } }
      /* plusieurs figures au même endroit : on les garde dans l’ordre */
      const ref = lastAfter.get(after) || after;
      if (ref && ref.parentNode === sec) ref.after(fig); else sec.appendChild(fig);
      lastAfter.set(after, fig);
    });
    if (D.onDiagrams && prose.querySelector(".sy-dg")) { try { D.onDiagrams(prose); } catch (e) {} }
  }
  window.SYF = { place, plan, pieces };
})();
