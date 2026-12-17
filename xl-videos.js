/* Vidéos explicatives du cours Excel (Compétences bureautiques).
   Chaque « vidéo » est une animation : une interface Excel simplifiée qui se remplit pas à pas,
   avec une voix de synthèse (celle de l'appareil, en français) et des sous-titres.
   Ajoutée par-dessus les cours sans les modifier : un menu dépliant en haut de la Fiche et de la Synthèse.
   Les scénarios sont dans VIDEOS (en bas du fichier) ; la liste par bloc dans BY_FICHE. */
(function () {
  "use strict";
  const SW = 720, SH = 405;                       // taille logique de la scène (16:9), mise à l'échelle ensuite
  const TOP = 116, HDR = 18, RH = 24, RW = 30, NROWS = 11;
  const PC = ["#1F5FBF", "#C25400", "#1E7A46", "#8A3FB8", "#B3261E", "#0B7A84"];   // couleurs des références (= paramètres colorés des fiches)
  const TABS = ["File", "Home", "Insert", "Page Layout", "Formulas", "Data", "Review", "View"];
  const RIB = {
    Home: ["Paste", "|", "Font", "Alignment", "Number", "|", "Conditional Formatting", "Format as Table", "|", "AutoSum", "Sort & Filter", "Find & Select"],
    Insert: ["PivotTable", "Recommended PivotTables", "Table", "|", "Pictures", "|", "Recommended Charts", "Charts", "|", "Sparklines"],
    Formulas: ["Insert Function", "AutoSum", "|", "Logical", "Text", "Date & Time", "Lookup & Reference", "Math & Trig", "|", "Name Manager"],
    Data: ["Get Data", "From Text/CSV", "|", "Refresh All", "|", "Sort", "Filter", "|", "What-If Analysis", "Forecast Sheet", "|", "Solver"],
    View: ["Normal", "Page Break Preview", "|", "Freeze Panes", "Split", "|", "Zoom"]
  };
  const ICON = { "Paste": "▤", "AutoSum": "Σ", "Sort & Filter": "⇅", "Find & Select": "⌕", "PivotTable": "▦", "Recommended PivotTables": "▦", "Table": "▥", "Recommended Charts": "▮", "Charts": "◔",
    "Insert Function": "fx", "Logical": "?", "Lookup & Reference": "⌕", "Math & Trig": "θ", "Get Data": "⇩", "From Text/CSV": "≡", "Refresh All": "↻", "Sort": "⇅", "Filter": "▽",
    "What-If Analysis": "?", "Forecast Sheet": "↗", "Solver": "?", "Freeze Panes": "❄", "Text to Columns": "⫴", "Font": "A", "Alignment": "≡", "Number": "%", "Conditional Formatting": "▤", "Format as Table": "▥", "Pictures": "▣", "Sparklines": "∿", "Text": "T", "Date & Time": "◷", "Name Manager": "⌗", "Normal": "▭", "Page Break Preview": "▭", "Split": "⊞", "Zoom": "⌕" };

  const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  const colN = c => c.split("").reduce((n, ch) => n * 26 + ch.charCodeAt(0) - 64, 0);
  const colL = n => { let s = ""; while (n > 0) { const m = (n - 1) % 26; s = String.fromCharCode(65 + m) + s; n = (n - m - 1) / 26; } return s; };
  const parse = r => { const m = /^([A-Z]+)(\d+)$/.exec(r.replace(/\$/g, "")); return { c: colN(m[1]), r: +m[2] }; };
  const isRef = t => typeof t === "string" && /^\$?[A-Z]{1,2}\$?\d+(:\$?[A-Z]{1,2}\$?\d+)?$/.test(t);
  const numLike = v => /^\s*(−|-)?[\d  ,.]+\s*%?\s*$|^#[A-Z\/0!?]+$/.test(String(v).replace(/<[^>]+>/g, ""));

  /* ---------- Voix ---------- */
  const synth = window.speechSynthesis || null;
  let voices = [];
  function loadVoices() {
    if (!synth) return;
    voices = synth.getVoices().filter(v => /^fr(-|_|$)/i.test(v.lang));
    voices.sort((a, b) => vscore(b) - vscore(a));
  }
  function vscore(v) {
    let s = 0;
    if (/fr[-_]FR/i.test(v.lang)) s += 4;
    if (/natural|neural|online|premium|enhanced|amélioré/i.test(v.name)) s += 8;
    if (/denise|vivienne|henri|eloise|remy|amélie|amelie|audrey|thomas|marie|google/i.test(v.name)) s += 3;
    if (/compact|espeak/i.test(v.name)) s -= 6;
    if (v.localService === false) s += 1;
    return s;
  }
  if (synth) { loadVoices(); if ("onvoiceschanged" in synth) synth.addEventListener("voiceschanged", loadVoices); }
  const pref = { get(k, d) { try { const v = localStorage.getItem("xlv-" + k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } },
                 set(k, v) { try { localStorage.setItem("xlv-" + k, JSON.stringify(v)); } catch (e) {} } };
  /* Prononciation : les mots anglais d'Excel écrits pour une voix française */
  const PH = [
    [/=(?=[A-Z])/g, "égal "], [/\$([A-Z]+)\$(\d+)/g, "dollar $1 dollar $2"], [/\b([A-Z]+)\$(\d+)/g, "$1 dollar $2"], [/\$([A-Z]+)(\d+)/g, "dollar $1 $2"],
    [/\b([A-Z]{1,2}\d+):([A-Z]{1,2}\d+)\b/g, "$1 à $2"],
    [/QUARTILE\.INC/g, "quartile point inc"], [/QUARTILE\.EXC/g, "quartile point exe"], [/PERCENTILE\.INC/g, "peurcenntaïle point inc"], [/PERCENTILE\.EXC/g, "peurcenntaïle point exe"],
    [/\.INC\b/g, " point inc"], [/\.EXC\b/g, " point exe"], [/COUNTIF\b/g, "caonnte-if"], [/AVERAGEIF\b/g, "avèreuge-if"], [/\bNOT\b/g, "notte"],
    [/\.csv\b/g, " point C S V"], [/\.txt\b/g, " point T X T"], [/\.xlsx\b/g, " point X L S X"], [/UTF-8/g, "U T F 8"], [/From Text\/CSV/g, "Frome Texte C S V"],
    [/Get Data/g, "Guète Data"], [/File Origin/g, "Faïle Origine"], [/Delimiter/g, "Délimiteur"], [/Transform Data/g, "Transforme Data"], [/Power Query/g, "Paoueur Kouéri"],
    [/Save As/g, "Sève Az"], [/Excel Workbook/g, "Excel Work-bouk"], [/Change Chart Type/g, "Tchéinnje Tcharte Taïpe"], [/Format Axis/g, "Format Axis"], [/Bin width/g, "Bine ouidth"],
    [/Trendline/g, "Trènnde-laïne"], [/\bPie\b/g, "Païe"], [/\bLine\b/g, "Laïne"], [/Histogram/g, "Histogramme"], [/\bColumn\b/g, "Collomne"], [/\bLoad\b/g, "Lôde"], [/\bFile\b/g, "Faïle"],
    [/R²/g, "R deux"],
    [/XLOOKUP/g, "ix-loukeup"], [/SUMIFS/g, "seume-ifs"], [/COUNTIFS/g, "caonnte-ifs"], [/AVERAGEIFS/g, "avèreuge-ifs"], [/SUMIF\b/g, "seume-if"],
    [/SUMPRODUCT/g, "seume-prodeukt"], [/FREQUENCY/g, "frikouènnsi"], [/\bIFS\b/g, "ifse"], [/\bIF\b/g, "ife"], [/\bAND\b/g, "ènde"], [/\bOR\b/g, "or"],
    [/#N\/A/g, "dièse N A"], [/#VALUE!/g, "dièse valiou"], [/#NUM!/g, "dièse num"], [/\bTRUE\b/g, "trou"], [/\bFALSE\b/g, "folse"],
    [/Goal Seek/g, "Gôle Sique"], [/What-If Analysis/g, "Ouate-ife Analyssisse"], [/Set cell/g, "Sète Cèl"], [/To value/g, "Tou Valiou"],
    [/By changing cell/g, "Baï tchéindjinng cèl"], [/Set Objective/g, "Sète Objèctive"], [/By Changing Variable Cells/g, "Baï tchéindjinng Vériabeul Cèls"],
    [/Subject to the Constraints/g, "Seubjècte tou ze Constrèïnnts"], [/Keep Solver Solution/g, "Kip Solveur Solouchonne"], [/Simplex LP/g, "Simplexe L P"],
    [/\bSolve\b/g, "Solve"], [/\bSolver\b/g, "Solveur"], [/Add-ins/g, "Adde-innse"], [/PivotTable/g, "Pivote Tébeul"], [/Value Field Settings/g, "Valiou Filde Sètinngs"],
    [/\bRows\b/g, "Rôze"], [/\bValues\b/g, "Valiouze"], [/\bColumns\b/g, "Collomnze"], [/\bInsert\b/g, "Innseurte"], [/\bRefresh\b/g, "Rifrèche"],
    [/\bData\b/g, "Data"], [/\bCount\b/g, "Caonnte"], [/\bAverage\b/g, "Avèreuge"], [/\bSum\b/g, "Seume"], [/\bCancel\b/g, "Cancèl"],
    [/Ctrl/g, "Contrôle"], [/Shift/g, "Chifte"], [/Alt\+F5/g, "Alte F5"], [/ \+ /g, " plus "], [/\+/g, " "], [/×/g, " fois "], [/≤/g, " inférieur ou égal à "], [/≥/g, " supérieur ou égal à "],
    [/>=/g, " supérieur ou égal à "], [/<=/g, " inférieur ou égal à "], [/>/g, " supérieur à "], [/</g, " inférieur à "], [/…/g, "."], [/[«»"]/g, ""]
  ];
  const sayText = s => PH.reduce((t, [re, rep]) => t.replace(re, rep), String(s).replace(/<[^>]+>/g, ""));
  const est = s => Math.max(1400, String(s).replace(/<[^>]+>/g, "").length * 66);   // durée lue sans voix (ms)

  /* ---------- CSS ---------- */
  const CSS = `
.xlv{margin:0 0 22px;border:1px solid var(--line,#DDE2E9);border-radius:12px;background:var(--surface,#fff);overflow:hidden}
.xlv>summary{list-style:none;cursor:pointer;display:flex;align-items:center;gap:10px;padding:11px 16px;font-weight:600;user-select:none}
.xlv>summary::-webkit-details-marker{display:none}
.xlv>summary .xlv-ic{width:26px;height:26px;border-radius:50%;display:grid;place-items:center;background:var(--c-excel,#1D6B40);color:#fff;flex:none}
.xlv>summary .xlv-ic svg{width:12px;height:12px;margin-left:2px}
.xlv>summary small{font-family:"IBM Plex Mono",ui-monospace,monospace;font-weight:500;font-size:11px;letter-spacing:.12em;text-transform:uppercase;color:var(--muted,#586374);margin-left:auto}
.xlv>summary .xlv-ch{transition:transform .2s;color:var(--muted,#586374)}
.xlv[open]>summary .xlv-ch{transform:rotate(180deg)}
.xlv-body{padding:2px 16px 16px;border-top:1px solid var(--line,#DDE2E9)}
.xlv-list{display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:10px;margin-top:14px}
.xlv-it{display:flex;gap:10px;align-items:flex-start;text-align:left;font:inherit;color:inherit;background:var(--paper,#F5F6F8);border:1px solid var(--line,#DDE2E9);border-radius:10px;padding:10px 12px;cursor:pointer}
.xlv-it:hover{border-color:var(--c-excel,#1D6B40)}
.xlv-it[aria-current="true"]{border-color:var(--c-excel,#1D6B40);box-shadow:0 0 0 1px var(--c-excel,#1D6B40) inset}
.xlv-it .xlv-pl{flex:none;width:30px;height:30px;border-radius:50%;display:grid;place-items:center;background:var(--c-excel-soft,#E1F0E7);color:var(--c-excel,#1D6B40)}
.xlv-it b{display:block;font-size:14px;line-height:1.3}
.xlv-it span.d{display:block;font-size:12.5px;color:var(--muted,#586374);line-height:1.35;margin-top:2px}
.xlv-it span.t{font-family:"IBM Plex Mono",ui-monospace,monospace;font-size:11px;color:var(--muted,#586374)}
.xlv-player{margin-top:14px}
.xlv-wrap{position:relative;width:100%;border-radius:10px;overflow:hidden;border:1px solid var(--line,#DDE2E9);background:#fff}
.xlv-cap{min-height:3.2em;margin:10px 2px 6px;font-size:15.5px;line-height:1.45}
.xlv-cap b{color:var(--c-excel,#1D6B40)}
.xlv-ctl{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.xlv-ctl button{font:inherit;font-size:13px;display:inline-flex;align-items:center;gap:6px;border:1px solid var(--line,#DDE2E9);background:var(--surface,#fff);color:inherit;border-radius:999px;padding:6px 12px;cursor:pointer;min-height:32px}
.xlv-ctl button.pri{background:var(--c-excel,#1D6B40);border-color:var(--c-excel,#1D6B40);color:#fff}
.xlv-ctl button svg{width:13px;height:13px}
.xlv-ctl select{font:inherit;font-size:12.5px;max-width:190px;border:1px solid var(--line,#DDE2E9);border-radius:999px;padding:5px 8px;background:var(--surface,#fff);color:inherit}
.xlv-prog{flex:1 1 140px;display:flex;gap:3px;align-items:center;min-width:120px}
.xlv-prog i{flex:1;height:6px;border-radius:3px;background:var(--line,#DDE2E9);cursor:pointer}
.xlv-prog i.done{background:var(--c-excel,#1D6B40)}
.xlv-prog i.cur{background:var(--c-excel,#1D6B40);opacity:.55}
.xlv-num{font-family:"IBM Plex Mono",ui-monospace,monospace;font-size:11.5px;color:var(--muted,#586374)}
.xlv-hint{font-size:12.5px;color:var(--muted,#586374);margin:8px 2px 0}
@media print{.xlv{display:none}}
/* --- scène : Excel simplifié (toujours en clair, comme Excel) --- */
.xv{position:absolute;left:0;top:0;width:${SW}px;height:${SH}px;transform-origin:0 0;background:#fff;color:#1f1f1f;font-family:"Segoe UI","IBM Plex Sans",system-ui,sans-serif;font-size:12px;overflow:hidden;line-height:1.2;-webkit-font-smoothing:antialiased}
.xv *{box-sizing:border-box}
.xv.fast *{transition:none!important;animation:none!important}
.xv-title{position:absolute;left:0;top:0;width:100%;height:20px;background:#107C41;color:#fff;font-size:11px;display:flex;align-items:center;justify-content:center}
.xv-title:before{content:"";position:absolute;left:8px;top:4px;width:12px;height:12px;border-radius:2px;background:#fff;opacity:.85}
.xv-tabs{position:absolute;left:0;top:20px;width:100%;height:22px;background:#F3F3F3;display:flex;gap:2px;padding-left:6px}
.xv-tabs span{padding:4px 9px 0;font-size:11.5px;color:#333;border-bottom:2px solid transparent}
.xv-tabs span.on{color:#107C41;border-bottom-color:#107C41;font-weight:600}
.xv-tabs span.hot{background:#E1EFE6}
.xv-rib{position:absolute;left:0;top:42px;width:100%;height:50px;background:#F9F9F9;border-bottom:1px solid #E1E1E1;display:flex;align-items:stretch;padding:3px 6px;gap:2px}
.xv-b{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;padding:0 6px;border-radius:3px;font-size:10px;color:#333;max-width:86px;text-align:center;line-height:1.05;transition:background .2s}
.xv-b i{font-style:normal;font-size:15px;line-height:18px;width:22px;height:20px;display:grid;place-items:center;border-radius:3px;color:#107C41;font-weight:600}
.xv-b.hot{background:#D3E8DA;box-shadow:inset 0 0 0 1px #9CC8AC}
.xv-sep{width:1px;background:#DDD;margin:4px 4px}
.xv-fbar{position:absolute;left:0;top:92px;width:100%;height:24px;border-bottom:1px solid #D4D4D4;display:flex;align-items:center;background:#fff}
.xv-nb{width:62px;height:18px;margin-left:4px;border:1px solid #D4D4D4;font-size:11px;padding:2px 5px}
.xv-fx{width:34px;text-align:center;color:#666;font-style:italic;font-family:Georgia,serif;font-size:12px;border-right:1px solid #E4E4E4}
.xv-ft{flex:1;padding:0 8px;font-family:Consolas,"IBM Plex Mono",ui-monospace,monospace;font-size:12px;white-space:pre;overflow:hidden}
.xv-grid{position:absolute;left:0;top:${TOP}px;width:100%;height:${SH - TOP}px}
.xv-ch,.xv-rh{position:absolute;background:#F3F3F3;color:#555;font-size:10.5px;display:flex;align-items:center;justify-content:center;border-right:1px solid #D9D9D9;border-bottom:1px solid #D9D9D9}
.xv-c{position:absolute;border-right:1px solid #E6E6E6;border-bottom:1px solid #E6E6E6;padding:0 5px;display:flex;align-items:center;white-space:nowrap;overflow:hidden;transition:background .35s,color .35s,opacity .35s}
.xv-c.num{justify-content:flex-end}
.xv-c.ed{overflow:visible;z-index:6;background:#fff;font-family:Consolas,"IBM Plex Mono",ui-monospace,monospace;font-size:11.5px;justify-content:flex-start}
.xv-c.ed span.v{background:#fff;padding-right:4px;box-shadow:0 0 0 1px #fff}
.xv-c.ok{background:#E2F3E8;font-weight:600}
.xv-c.no{color:#B9B9B9}
.xv-c.hit{background:#FFF2B3;font-weight:600}
.xv-c.fl{animation:xvfl .9s}
@keyframes xvfl{0%{background:#BFE5CC}100%{background:transparent}}
.xv-c i.g{font-style:normal;color:#7A7A7A}
.xv-sel{position:absolute;border:2px solid #107C41;z-index:7;pointer-events:none;transition:all .32s ease}
.xv-sel:after{content:"";position:absolute;right:-4px;bottom:-4px;width:6px;height:6px;background:#107C41;border:1px solid #fff}
.xv-box{position:absolute;z-index:5;pointer-events:none;border:2px solid;transition:opacity .25s;animation:xvin .3s}
.xv-box.spill{border-style:dashed;border-width:1.5px}
@keyframes xvin{from{opacity:0;transform:scale(1.04)}to{opacity:1}}
.xv-ov{position:absolute;inset:0;pointer-events:none;z-index:20}
.xv-cur{position:absolute;left:360px;top:260px;width:18px;height:22px;z-index:40;transition:left .55s cubic-bezier(.4,.1,.2,1),top .55s cubic-bezier(.4,.1,.2,1);opacity:0}
.xv-cur.on{opacity:1}
.xv-cur svg{width:18px;height:22px;filter:drop-shadow(0 1px 1px rgba(0,0,0,.3))}
.xv-cur .plus{display:none}.xv-cur.cross .plus{display:block}.xv-cur.cross .arr{display:none}
.xv-rip{position:absolute;width:26px;height:26px;margin:-13px 0 0 -13px;border-radius:50%;border:2px solid #107C41;z-index:39;animation:xvrip .45s forwards}
@keyframes xvrip{from{transform:scale(.3);opacity:1}to{transform:scale(1.4);opacity:0}}
.xv-note{position:absolute;z-index:30;max-width:250px;background:#17202B;color:#fff;font-size:12.5px;line-height:1.35;padding:7px 10px;border-radius:8px;box-shadow:0 4px 14px rgba(0,0,0,.18);transition:opacity .25s;animation:xvin .3s}
.xv-note b{color:#9FE0B6}
.xv-key{position:absolute;left:50%;bottom:16px;transform:translateX(-50%);z-index:45;display:flex;gap:6px;animation:xvin .2s}
.xv-key kbd{font-family:inherit;font-size:16px;font-weight:600;min-width:38px;text-align:center;padding:6px 10px;border-radius:7px;background:#fff;border:1px solid #BDBDBD;box-shadow:0 3px 0 #BDBDBD;color:#222}
.xv-menu{position:absolute;z-index:25;background:#fff;border:1px solid #C8C8C8;box-shadow:0 6px 18px rgba(0,0,0,.16);padding:3px 0;min-width:150px;animation:xvin .2s}
.xv-menu div{padding:5px 14px;font-size:11.5px;white-space:nowrap}
.xv-menu div.hot{background:#D3E8DA}
.xv-dlg{position:absolute;z-index:22;background:#fff;border:1px solid #9E9E9E;box-shadow:0 10px 30px rgba(0,0,0,.25);border-radius:4px;animation:xvin .25s;font-size:11.5px}
.xv-dlg .h{background:#fff;border-bottom:1px solid #E3E3E3;padding:6px 10px;font-weight:600;display:flex;justify-content:space-between}
.xv-dlg .h:after{content:"✕";font-weight:400;color:#777}
.xv-dlg .bd{padding:8px 12px 6px}
.xv-dlg .r{display:flex;align-items:center;gap:8px;margin:5px 0}
.xv-dlg .r.col{flex-direction:column;align-items:stretch;gap:3px}
.xv-dlg .l{flex:none;color:#222}
.xv-dlg .in{flex:1;min-width:70px;height:21px;border:1px solid #8A8A8A;padding:2px 5px;font-family:Consolas,"IBM Plex Mono",monospace;font-size:11.5px;white-space:pre;transition:box-shadow .2s;overflow:hidden}
.xv-dlg .in.foc{border-color:#107C41;box-shadow:0 0 0 1px #107C41}
.xv-dlg .rad{display:flex;gap:12px}
.xv-dlg .rad span:before{content:"";display:inline-block;width:10px;height:10px;border:1px solid #777;border-radius:50%;margin-right:4px;vertical-align:-1px;background:#fff}
.xv-dlg .rad span.on:before{background:radial-gradient(#107C41 40%,#fff 45%)}
.xv-dlg .lst{border:1px solid #8A8A8A;padding:3px 5px;font-family:Consolas,"IBM Plex Mono",monospace;font-size:11.5px;overflow:hidden}
.xv-dlg .lst div{animation:xvin .25s}
.xv-dlg .lst div.on{background:#D3E8DA}
.xv-dlg .chk:before{content:"";display:inline-block;width:10px;height:10px;border:1px solid #777;margin-right:5px;vertical-align:-1px}
.xv-dlg .chk.on:before{background:#107C41;box-shadow:inset 0 0 0 2px #fff}
.xv-dlg .ft{display:flex;justify-content:flex-end;gap:6px;padding:6px 10px 9px}
.xv-dlg .ft span{border:1px solid #9E9E9E;border-radius:3px;padding:3px 14px;background:#F4F4F4;transition:background .15s}
.xv-dlg .ft span.p{border-color:#107C41;box-shadow:inset 0 0 0 1px #107C41}
.xv-dlg .ft span.hot{background:#BFE0CB}
.xv-dlg .msg{line-height:1.4}
.xv-pp{position:absolute;right:0;top:${TOP}px;width:206px;height:${SH - TOP}px;background:#fff;border-left:1px solid #D4D4D4;z-index:12;padding:8px;font-size:11px;animation:xvin .3s}
.xv-pp .h{font-weight:600;font-size:12px;margin-bottom:6px}
.xv-pp .fld{padding:2px 0}
.xv-pp .fld:before{content:"";display:inline-block;width:10px;height:10px;border:1px solid #777;margin-right:6px;vertical-align:-1px}
.xv-pp .fld.on:before{background:#107C41;box-shadow:inset 0 0 0 2px #fff}
.xv-pp .ar{position:absolute;width:92px;height:72px;border:1px solid #D4D4D4;padding:16px 4px 4px;font-size:10px}
.xv-pp .ar>em{position:absolute;left:4px;top:2px;font-style:normal;color:#555}
.xv-chip{position:absolute;z-index:14;max-width:86px;overflow:hidden;text-overflow:ellipsis;background:#E9F3EC;border:1px solid #9CC8AC;border-radius:3px;padding:2px 6px;font-size:10.5px;white-space:nowrap;transition:left .6s cubic-bezier(.4,.1,.2,1),top .6s cubic-bezier(.4,.1,.2,1)}
.xv-arw{position:absolute;inset:0;z-index:8;pointer-events:none}
.xv-chart{position:absolute;z-index:11;background:#fff;border:1px solid #BFBFBF;box-shadow:0 2px 8px rgba(0,0,0,.12);animation:xvin .3s}
.xv-chart svg{display:block;width:100%;height:100%}
.xv-chart .bar{transform-box:fill-box;transform-origin:50% 100%;animation:xvgrow .7s ease-out both}
.xv-chart .sl{animation:xvin .5s both}
@keyframes xvgrow{from{transform:scaleY(0)}to{transform:scaleY(1)}}
.xv-mono{font-family:Consolas,"IBM Plex Mono",monospace;font-size:11px;line-height:1.45;background:#FAFAFA;border:1px solid #DDD;padding:5px 7px;white-space:pre}
.xv-arw path{stroke-dasharray:400;stroke-dashoffset:400;animation:xvdraw .6s forwards}
@keyframes xvdraw{to{stroke-dashoffset:0}}
`;
  function injectCSS() {
    if (document.getElementById("xlv-css")) return;
    const st = document.createElement("style"); st.id = "xlv-css"; st.textContent = CSS; document.head.appendChild(st);
  }

  /* ---------- Scène ---------- */
  function Stage(host) {
    const S = { cells: {}, f: {}, ed: null, buf: "", toks: [], fast: false, token: 0, cols: {}, boxes: [] };
    const root = document.createElement("div"); root.className = "xv"; host.appendChild(root);
    root.innerHTML = `<div class="xv-title">Classeur1 - Excel</div><div class="xv-tabs"></div><div class="xv-rib"></div>
<div class="xv-fbar"><div class="xv-nb">A1</div><div class="xv-fx">fx</div><div class="xv-ft"></div></div><div class="xv-grid"></div><div class="xv-ov"></div>
<div class="xv-cur"><svg viewBox="0 0 18 22"><path class="arr" d="M2 1 L2 17 L6 13 L9 20 L12 19 L9 12 L15 12 Z" fill="#fff" stroke="#111" stroke-width="1.3" stroke-linejoin="round"/><g class="plus" stroke="#fff" stroke-width="5"><path d="M9 2v18M0 11h18"/></g><g class="plus" stroke="#111" stroke-width="2"><path d="M9 3v16M1 11h16"/></g></svg></div>`;
    const $ = s => root.querySelector(s);
    const grid = $(".xv-grid"), ov = $(".xv-ov"), cur = $(".xv-cur"), ft = $(".xv-ft"), nb = $(".xv-nb");
    S.root = root;

    /* géométrie */
    function colX(c) { let x = RW; for (let i = 1; i < c; i++) x += S.cols[colL(i)] || 72; return x; }
    function cellRect(ref) { const p = parse(ref); return { x: colX(p.c), y: TOP + HDR + (p.r - 1) * RH, w: S.cols[colL(p.c)] || 72, h: RH }; }
    function rangeRect(rg) {
      const [a, b] = rg.replace(/\$/g, "").split(":"); const A = cellRect(a), B = cellRect(b || a);
      const x = Math.min(A.x, B.x), y = Math.min(A.y, B.y); return { x, y, w: Math.max(A.x + A.w, B.x + B.w) - x, h: Math.max(A.y + A.h, B.y + B.h) - y };
    }
    function scale() { const r = root.getBoundingClientRect(); return r.width / SW || 1; }
    function rect(t) {
      if (t && typeof t === "object" && "x" in t) return t;
      if (isRef(t)) return rangeRect(t);
      const el = typeof t === "string" ? root.querySelector(t) : t;
      if (!el) return { x: SW / 2, y: SH / 2, w: 0, h: 0 };
      const R = root.getBoundingClientRect(), r = el.getBoundingClientRect(), k = scale();
      return { x: (r.left - R.left) / k, y: (r.top - R.top) / k, w: r.width / k, h: r.height / k };
    }
    S.rect = rect;

    function buildGrid(cfg) {
      S.cols = Object.assign({}, cfg.cols || {});
      let h = `<div class="xv-ch" style="left:0;top:0;width:${RW}px;height:${HDR}px"></div>`;
      let x = RW, c = 1;
      while (x < SW) { const w = S.cols[colL(c)] || 72; h += `<div class="xv-ch" style="left:${x}px;top:0;width:${w}px;height:${HDR}px">${colL(c)}</div>`; x += w; c++; }
      S.ncol = c - 1;
      for (let r = 1; r <= NROWS; r++) {
        h += `<div class="xv-rh" style="left:0;top:${HDR + (r - 1) * RH}px;width:${RW}px;height:${RH}px">${r}</div>`;
        for (let k = 1; k <= S.ncol; k++) { const ref = colL(k) + r, R = cellRect(ref); h += `<div class="xv-c" data-r="${ref}" style="left:${R.x}px;top:${R.y - TOP}px;width:${R.w}px;height:${RH}px"></div>`; }
      }
      grid.innerHTML = h + `<div class="xv-sel"></div>`;
    }
    const cellEl = ref => grid.querySelector(`[data-r="${ref.replace(/\$/g, "")}"]`);
    function setCell(ref, v) {
      ref = ref.replace(/\$/g, ""); S.cells[ref] = v; const el = cellEl(ref); if (!el) return;
      el.innerHTML = v == null ? "" : v; el.classList.toggle("num", v != null && numLike(v));
    }
    function place(el, R) { el.style.left = R.x + "px"; el.style.top = R.y + "px"; el.style.width = R.w + "px"; el.style.height = R.h + "px"; }
    function placeSel(rg) {
      const R = rangeRect(rg), el = grid.querySelector(".xv-sel");
      place(el, { x: R.x - 1, y: R.y - TOP - 1, w: R.w + 1, h: R.h + 1 }); nb.textContent = rg.split(":")[0].replace(/\$/g, "");
    }
    function showFormula(ref) { ref = ref.replace(/\$/g, "").split(":")[0]; ft.textContent = S.f[ref] != null ? S.f[ref] : String(S.cells[ref] == null ? "" : S.cells[ref]).replace(/<[^>]+>/g, ""); }

    function setTab(name) {
      S.tab = name;
      $(".xv-tabs").innerHTML = TABS.map(t => `<span data-t="${t}" class="${t === name ? "on" : ""}">${t}</span>`).join("");
      const items = RIB[name] || RIB.Home;
      $(".xv-rib").innerHTML = items.map(b => b === "|" ? `<div class="xv-sep"></div>` : `<div class="xv-b" data-b="${esc(b)}"><i>${ICON[b] || "▪"}</i>${esc(b)}</div>`).join("");
    }
    function colorize(txt, toks) {
      let out = "", i = 0;
      toks.filter(t => t.shown).sort((a, b) => a.s - b.s).forEach(t => {
        if (t.s < i) return; out += esc(txt.slice(i, t.s)) + `<span style="color:${PC[t.c % 6]}">${esc(txt.slice(t.s, Math.min(t.e, txt.length)))}</span>`; i = Math.min(t.e, txt.length);
      });
      return out + esc(txt.slice(i));
    }
    function drawEdit() {
      const h = colorize(S.buf, S.toks); ft.innerHTML = h;
      const el = cellEl(S.ed); if (el) el.innerHTML = `<span class="v">${h}</span>`;
    }
    function addBox(rg, c, cls) {
      const R = rangeRect(rg), b = document.createElement("div"); b.className = "xv-box" + (cls ? " " + cls : "");
      b.style.borderColor = PC[c % 6]; b.style.background = cls === "spill" ? "transparent" : PC[c % 6] + "14";
      place(b, { x: R.x - 1, y: R.y - TOP - 1, w: R.w + 1, h: R.h + 1 }); grid.appendChild(b); return b;
    }
    function clearBoxes() { grid.querySelectorAll(".xv-box").forEach(b => b.remove()); }

    function reset(v) {
      S.cells = {}; S.f = {}; S.ed = null; S.buf = ""; S.toks = []; root.classList.add("fast");
      ov.innerHTML = ""; root.querySelectorAll(".xv-dlg,.xv-menu,.xv-pp,.xv-chip,.xv-note,.xv-key,.xv-arw").forEach(e => e.remove());
      root.querySelector(".xv-title").textContent = (v.file || "Classeur1") + " - Excel";
      buildGrid(v.sheet || {}); setTab(v.tab || "Home");
      const sh = v.sheet || {};
      (sh.rows || []).forEach((row, i) => row.forEach((val, j) => { if (val !== "" && val != null) setCell(colL(j + 1) + (i + (sh.first || 1)), (sh.hdr && i === 0) ? `<b>${val}</b>` : val); }));
      Object.entries(sh.cells || {}).forEach(([k, val]) => setCell(k, val));
      Object.assign(S.f, sh.f || {});
      placeSel(sh.sel || "A1"); showFormula(sh.sel || "A1");
      cur.classList.remove("on", "cross"); cur.style.left = "560px"; cur.style.top = "300px";
    }

    /* temps (annulable) */
    const ABORT = { abort: 1 };
    function W(ms) {
      const tk = S.token;
      if (S.fast || !ms) return tk === S.token ? Promise.resolve() : Promise.reject(ABORT);
      return new Promise((res, rej) => setTimeout(() => (tk === S.token && root.isConnected) ? res() : rej(ABORT), ms));
    }
    S.ABORT = ABORT; S.W = W;

    /* ---------- actions ---------- */
    const A = {
      wait: ms => W(ms),
      tab: async name => { setTab(name); await W(250); },
      file: name => { root.querySelector(".xv-title").textContent = name + " - Excel"; },
      sel: async rg => { placeSel(rg); showFormula(rg); await W(380); },
      set: async (ref, v, flash) => { setCell(ref, v); if (flash && !S.fast) { const el = cellEl(ref); el.classList.remove("fl"); void el.offsetWidth; el.classList.add("fl"); } await W(flash ? 120 : 0); },
      setf: (ref, f) => { S.f[ref.replace(/\$/g, "")] = f; },
      cells: async (obj, gap) => { for (const [k, v] of Object.entries(obj)) { await A.set(k, v, true); await W(gap || 140); } },
      clear: async () => { Object.keys(S.cells).forEach(k => setCell(k, "")); S.cells = {}; S.f = {}; await W(200); },
      type: async (ref, text, refs) => {
        ref = ref.replace(/\$/g, "");
        if (S.ed !== ref) { placeSel(ref); S.ed = ref; S.buf = ""; S.toks = []; S.scan = 0; cellEl(ref).classList.add("ed"); cellEl(ref).classList.remove("num"); await W(250); }
        const full = S.buf + text;
        (refs || []).forEach(([tk, rg, c]) => { const i = full.indexOf(tk, S.scan); if (i < 0) return; S.toks.push({ s: i, e: i + tk.length, rg, c, shown: false }); S.scan = i + tk.length; });
        for (const ch of text) {
          S.buf += ch;
          S.toks.forEach(t => { if (!t.shown && S.buf.length >= t.e) { t.shown = true; if (t.rg) addBox(t.rg, t.c); } });
          drawEdit(); await W(/[ ,]/.test(ch) ? 70 : 46);
        }
      },
      setbuf: async (ref, text, refs) => {
        ref = ref.replace(/\$/g, "");
        if (S.ed !== ref) { placeSel(ref); S.ed = ref; cellEl(ref).classList.add("ed"); }
        S.buf = text; S.toks = []; clearBoxes(); let scan = 0;
        (refs || []).forEach(([tk, rg, c]) => { const i = text.indexOf(tk, scan); if (i < 0) return; S.toks.push({ s: i, e: i + tk.length, rg, c, shown: true }); scan = i + tk.length; if (rg) addBox(rg, c); });
        S.scan = scan; drawEdit(); await W(200);
      },
      enter: async (v, keep) => {
        const ref = S.ed; if (!ref) return; S.f[ref] = S.buf; const el = cellEl(ref); el.classList.remove("ed");
        setCell(ref, v); if (!keep) clearBoxes(); S.ed = null; ft.textContent = S.buf;
        if (!S.fast) { el.classList.remove("fl"); void el.offsetWidth; el.classList.add("fl"); } await W(350);
      },
      box: async (rg, c, cls) => { addBox(rg, c || 0, cls); await W(220); },
      clr: () => { clearBoxes(); },
      mark: async (refs, cls) => { refs.forEach(r => { const e = cellEl(r); if (e) e.classList.add(cls); }); await W(250); },
      unmark: () => { grid.querySelectorAll(".xv-c.ok,.xv-c.no,.xv-c.hit").forEach(e => e.classList.remove("ok", "no", "hit")); },
      note: async (text, target, side) => {
        ov.querySelectorAll(".xv-note").forEach(n => n.remove()); if (!text) return;
        const n = document.createElement("div"); n.className = "xv-note"; n.innerHTML = text; ov.appendChild(n);
        const R = rect(target || { x: SW / 2, y: 200, w: 0, h: 0 }), w = n.offsetWidth, h = n.offsetHeight; side = side || "r";
        let x = side === "r" ? R.x + R.w + 10 : side === "l" ? R.x - w - 10 : R.x + R.w / 2 - w / 2;
        let y = side === "b" ? R.y + R.h + 8 : side === "t" ? R.y - h - 8 : R.y + R.h / 2 - h / 2;
        x = Math.max(6, Math.min(SW - w - 6, x)); y = Math.max(TOP + 2, Math.min(SH - h - 6, y));
        n.style.left = x + "px"; n.style.top = y + "px"; await W(200);
      },
      key: async (...keys) => {
        if (S.fast) return; root.querySelectorAll(".xv-key").forEach(e => e.remove());
        const k = document.createElement("div"); k.className = "xv-key"; k.innerHTML = keys.map(x => `<kbd>${esc(x)}</kbd>`).join(""); root.appendChild(k);
        const tk = S.token; setTimeout(() => { k.remove(); }, 1500); await W(650); if (tk !== S.token) k.remove();
      },
      cur: async (target, dx, dy, cross) => {
        const R = rect(target); cur.classList.add("on"); cur.classList.toggle("cross", !!cross);
        cur.style.left = (R.x + R.w / 2 + (dx || 0) - 2) + "px"; cur.style.top = (R.y + R.h / 2 + (dy || 0) - 1) + "px"; await W(600);
      },
      hide: () => { cur.classList.remove("on"); },
      click: async () => {
        if (!S.fast) { const r = document.createElement("div"); r.className = "xv-rip"; r.style.left = (parseFloat(cur.style.left) + 2) + "px"; r.style.top = (parseFloat(cur.style.top) + 1) + "px"; ov.appendChild(r); setTimeout(() => r.remove(), 500); }
        await W(260);
      },
      hot: async (sel, on) => { root.querySelectorAll(sel).forEach(e => e.classList.toggle("hot", on !== false)); await W(120); },
      press: async sel => { await A.cur(sel); await A.hot(sel); await A.click(); await A.hot(sel, false); },
      menu: async (anchor, items) => {
        root.querySelectorAll(".xv-menu").forEach(m => m.remove()); if (!anchor) return;
        const R = rect(anchor), m = document.createElement("div"); m.className = "xv-menu";
        m.innerHTML = items.map(t => `<div data-m="${esc(t)}">${esc(t)}</div>`).join(""); root.appendChild(m);
        m.style.left = Math.min(SW - m.offsetWidth - 4, R.x) + "px"; m.style.top = (R.y + R.h + 1) + "px"; await W(300);
      },
      pick: async item => { const s = `.xv-menu [data-m="${item}"]`; await A.cur(s, -10); await A.hot(s); await A.click(); await A.menu(null); },
      dlg: async spec => {
        root.querySelectorAll(".xv-dlg").forEach(d => d.remove()); if (!spec) return;
        const d = document.createElement("div"); d.className = "xv-dlg";
        d.innerHTML = `<div class="h">${esc(spec.t)}</div><div class="bd">${(spec.f || []).map((f, i) => {
          if (f.t === "msg") return `<div class="r msg" data-f="${i}">${f.l}</div>`;
          if (f.t === "radio") return `<div class="r"><span class="l">${esc(f.l)}</span><span class="rad" data-f="${i}">${f.o.map((o, k) => `<span class="${k === f.s ? "on" : ""}">${esc(o)}</span>`).join("")}</span>${f.in ? `<span class="in" data-fi="${i}" style="flex:0 0 ${f.in}px"></span>` : ""}</div>`;
          if (f.t === "list") return `<div class="r col"><span class="l">${esc(f.l)}</span><div class="lst" data-f="${i}" style="height:${f.h || 50}px">${(f.v || []).map(x => `<div>${esc(x)}</div>`).join("")}</div></div>`;
          if (f.t === "chk") return `<div class="r"><span class="chk ${f.on ? "on" : ""}" data-f="${i}">${esc(f.l)}</span></div>`;
          return `<div class="r${f.col ? " col" : ""}"><span class="l" style="${f.lw ? "width:" + f.lw + "px" : ""}">${esc(f.l)}</span><span class="in" data-f="${i}">${esc(f.v || "")}</span></div>`;
        }).join("")}</div><div class="ft">${(spec.b || ["OK", "Cancel"]).map((b, k) => `<span data-btn="${esc(b)}" class="${k === 0 ? "p" : ""}">${esc(b)}</span>`).join("")}</div>`;
        d.style.width = (spec.w || 300) + "px"; root.appendChild(d);
        d.style.left = (spec.x != null ? spec.x : (SW - d.offsetWidth) / 2) + "px";
        d.style.top = (spec.y != null ? spec.y : Math.max(TOP + 4, (SH - d.offsetHeight) / 2 + 20)) + "px"; await W(350);
      },
      fill: async (i, text, refs, sel) => {
        const el = root.querySelector(`.xv-dlg [data-${sel ? "fi" : "f"}="${i}"]`);
        await A.cur(el, -10); await A.click();
        root.querySelectorAll(".xv-dlg .in").forEach(e => e.classList.remove("foc")); el.classList.add("foc"); el.textContent = "";
        for (const ch of text) { el.textContent += ch; await W(55); }
        (refs || []).forEach(([rg, c]) => addBox(rg, c)); await W(200);
      },
      radio: async (i, k) => {
        const sp = root.querySelectorAll(`.xv-dlg [data-f="${i}"] span`); await A.cur(sp[k], -12); await A.click();
        sp.forEach((s, j) => s.classList.toggle("on", j === k)); await W(150);
      },
      chk: async (i, on) => { const el = root.querySelector(`.xv-dlg [data-f="${i}"]`); await A.cur(el, -40); await A.click(); el.classList.toggle("on", on); },
      additem: async (i, text) => { const el = root.querySelector(`.xv-dlg [data-f="${i}"]`); const r = document.createElement("div"); r.textContent = text; el.appendChild(r); await W(450); },
      listsel: async (i, k) => { const it = root.querySelectorAll(`.xv-dlg [data-f="${i}"] div`); await A.cur(it[k], -20); await A.click(); it.forEach((e, j) => e.classList.toggle("on", j === k)); await W(150); },
      btn: async b => { await A.press(`.xv-dlg [data-btn="${b}"]`); },
      tw: async (ms, fn) => {
        if (S.fast) { fn(1); return; }
        const t0 = performance.now(), tk = S.token;
        await new Promise((res, rej) => { const f = now => { if (tk !== S.token) return rej(ABORT); const t = Math.min(1, (now - t0) / ms); fn(t); t < 1 ? requestAnimationFrame(f) : res(); }; requestAnimationFrame(f); });
      },
      count: async (ms, list) => {   // list = [[ref, from, to, fmt], …]
        await A.tw(ms, t => { const e = 1 - Math.pow(1 - t, 3); list.forEach(([ref, a, b, fmt]) => setCell(ref, (fmt || fmtN)(t >= 1 ? b : a + (b - a) * e))); });
      },
      filldown: async (from, to, vals, f) => {
        const R = rangeRect(from); await A.cur({ x: R.x + R.w - 1, y: R.y + R.h - 1, w: 0, h: 0 }, 2, 6, true); await A.click();
        placeSel(from + ":" + to); await W(650); Object.assign(S.f, f || {});
        for (const [k, v] of Object.entries(vals)) { await A.set(k, v, true); await W(110); }
        A.hide();
      },
      arrow: async (from, to, c) => {
        root.querySelectorAll(".xv-arw").forEach(e => e.remove()); if (!from) return;
        const a = rect(from), b = rect(to), x1 = a.x + a.w, y1 = a.y + a.h / 2, x2 = b.x - 4, y2 = b.y + b.h / 2, col = PC[(c || 0) % 6];
        const s = document.createElementNS("http://www.w3.org/2000/svg", "svg"); s.setAttribute("class", "xv-arw"); s.setAttribute("viewBox", `0 0 ${SW} ${SH}`);
        s.innerHTML = `<path d="M${x1} ${y1} C ${x1 + 40} ${y1 - 18}, ${x2 - 40} ${y2 - 18}, ${x2} ${y2}" fill="none" stroke="${col}" stroke-width="2.2"/><path d="M${x2 - 8} ${y2 - 5} L${x2} ${y2} L${x2 - 8} ${y2 + 5}" fill="none" stroke="${col}" stroke-width="2.2"/>`;
        root.appendChild(s); await W(500);
      },
      /* tableau croisé dynamique : volet des champs */
      pp: async fields => {
        root.querySelectorAll(".xv-pp,.xv-chip").forEach(e => e.remove()); if (!fields) return;
        const p = document.createElement("div"); p.className = "xv-pp";
        p.innerHTML = `<div class="h">PivotTable Fields</div>${fields.map(f => `<div class="fld" data-fld="${esc(f)}">${esc(f)}</div>`).join("")}
<div class="ar" style="left:8px;top:120px" data-ar="Filters"><em>▽ Filters</em></div><div class="ar" style="left:106px;top:120px" data-ar="Columns"><em>▥ Columns</em></div>
<div class="ar" style="left:8px;top:198px" data-ar="Rows"><em>≡ Rows</em></div><div class="ar" style="left:106px;top:198px" data-ar="Values"><em>Σ Values</em></div>`;
        root.appendChild(p); await W(400);
      },
      pdrag: async (field, area, label) => {
        const f = root.querySelector(`.xv-pp [data-fld="${field}"]`), ar = root.querySelector(`.xv-pp [data-ar="${area}"]`);
        await A.cur(f, -30); const R = rect(f), T = rect(ar);
        const ch = document.createElement("div"); ch.className = "xv-chip"; ch.textContent = label || field; ch.dataset.chip = area;
        ch.style.left = (R.x + 10) + "px"; ch.style.top = (R.y) + "px"; root.appendChild(ch); await W(120);
        const n = root.querySelectorAll(`.xv-chip[data-chip="${area}"]`).length - 1;
        ch.style.left = (T.x + 5) + "px"; ch.style.top = (T.y + 17 + n * 20) + "px";
        cur.style.left = (T.x + 30) + "px"; cur.style.top = (T.y + 26 + n * 20) + "px"; await W(650);
        f.classList.add("on"); await W(150);
      },
      dlgmsg: async (i, html) => { const el = root.querySelector(`.xv-dlg [data-f="${i}"]`); if (el) el.innerHTML = html; await W(250); },
      chart: async spec => { root.querySelectorAll(".xv-chart").forEach(e => e.remove()); if (!spec) return; const d = document.createElement("div"); d.className = "xv-chart";
        const x = spec.x || 330, y = spec.y || TOP + 22, w = spec.w || 360, h = spec.h || 250; d.style.cssText = `left:${x}px;top:${y}px;width:${w}px;height:${h}px`;
        d.innerHTML = chartSVG(spec, w, h); root.appendChild(d); await W(800); },
      chip: async (area, label) => { const c = root.querySelector(`.xv-chip[data-chip="${area}"]`); if (c) c.textContent = label; await W(100); }
    };
    const fmtN = v => { const r = Math.round(v); return (r < 0 ? "−" : "") + String(Math.abs(r)).replace(/\B(?=(\d{3})+(?!\d))/g, " "); };
    S.A = A; S.reset = reset; S.fmtN = fmtN;
    return S;
  }

  /* ---------- Graphiques (dessin SVG simple, couleurs d'Excel) ---------- */
  const XC = ["#4472C4", "#ED7D31", "#A5A5A5", "#FFC000", "#5B9BD5", "#70AD47"];
  function chartSVG(c, W0, H0) {
    const L = c.labels, V = c.values, n = V.length, t = `<text x="${W0 / 2}" y="20" text-anchor="middle" font-size="13" fill="#404040">${esc(c.title || "")}</text>`;
    const nf = v => String(Math.round(v * 100) / 100).replace(".", ",");
    if (c.type === "pie") {
      const tot = V.reduce((a, b) => a + b, 0), cx = W0 / 2 - 50, cy = H0 / 2 + 12, r = Math.min(W0, H0) / 2 - 38; let a0 = -Math.PI / 2, out = t;
      V.forEach((v, i) => { const a1 = a0 + v / tot * 2 * Math.PI, big = a1 - a0 > Math.PI ? 1 : 0, am = (a0 + a1) / 2;
        out += `<path class="sl" style="animation-delay:${i * .15}s" d="M${cx} ${cy}L${cx + r * Math.cos(a0)} ${cy + r * Math.sin(a0)}A${r} ${r} 0 ${big} 1 ${cx + r * Math.cos(a1)} ${cy + r * Math.sin(a1)}Z" fill="${XC[i % 6]}" stroke="#fff" stroke-width="2"/>`;
        out += `<text class="sl" style="animation-delay:${i * .15 + .3}s" x="${cx + r * .62 * Math.cos(am)}" y="${cy + r * .62 * Math.sin(am) + 4}" text-anchor="middle" font-size="12" fill="#fff" font-weight="600">${Math.round(v / tot * 100)} %</text>`;
        out += `<rect x="${W0 - 92}" y="${cy - 30 + i * 20}" width="10" height="10" fill="${XC[i % 6]}"/><text x="${W0 - 77}" y="${cy - 21 + i * 20}" font-size="11" fill="#404040">${esc(L[i])}</text>`; a0 = a1; });
      return `<svg viewBox="0 0 ${W0} ${H0}">${out}</svg>`;
    }
    const pl = 42, pr = c.cum ? 40 : 14, pt = 34, pb = 30, cw = W0 - pl - pr, ch = H0 - pt - pb;
    const max = c.max || Math.ceil(Math.max(...V) * 1.15 / (c.step || 100)) * (c.step || 100), step = c.step || max / 4;
    let out = t;
    for (let g = 0; g <= max + 1e-9; g += step) { const yy = pt + ch - g / max * ch; out += `<line x1="${pl}" x2="${pl + cw}" y1="${yy}" y2="${yy}" stroke="#E4E4E4"/><text x="${pl - 6}" y="${yy + 4}" text-anchor="end" font-size="10" fill="#595959">${nf(g)}</text>`; }
    const bw = cw / n, gap = c.type === "hist" ? 1 : bw * .35;
    L.forEach((l, i) => { out += `<text x="${pl + bw * i + bw / 2}" y="${pt + ch + 16}" text-anchor="middle" font-size="10.5" fill="#595959">${esc(l)}</text>`; });
    if (c.type === "line") {
      const pts = V.map((v, i) => [pl + bw * i + bw / 2, pt + ch - v / max * ch]);
      out += `<polyline class="sl" points="${pts.map(p => p.join(",")).join(" ")}" fill="none" stroke="${XC[0]}" stroke-width="2.5"/>` + pts.map(p => `<circle class="sl" cx="${p[0]}" cy="${p[1]}" r="3" fill="${XC[0]}"/>`).join("");
      if (c.trend) {
        const xs = V.map((_, i) => i + 1), mx = (n + 1) / 2, my = V.reduce((a, b) => a + b, 0) / n;
        const sxy = xs.reduce((a, x, i) => a + (x - mx) * (V[i] - my), 0), sxx = xs.reduce((a, x) => a + (x - mx) ** 2, 0), syy = V.reduce((a, v) => a + (v - my) ** 2, 0);
        const b = sxy / sxx, a = my - b * mx, r2 = sxy * sxy / (sxx * syy), Y = x => pt + ch - (a + b * x) / max * ch;
        out += `<line class="sl" style="animation-delay:.3s" x1="${pl + bw / 2}" y1="${Y(1)}" x2="${pl + bw * (n - .5)}" y2="${Y(n)}" stroke="#404040" stroke-width="1.5" stroke-dasharray="5 4"/>`;
        out += `<text class="sl" style="animation-delay:.5s" x="${pl + 10}" y="${pt + 14}" font-size="11.5" fill="#262626">y = ${nf(b)}x + ${nf(a)}   R² = ${String(Math.round(r2 * 10000) / 10000).replace(".", ",")}</text>`;
      }
    } else {
      V.forEach((v, i) => { const hh = v / max * ch; out += `<rect class="bar" style="animation-delay:${i * .08}s" x="${pl + bw * i + gap / 2}" y="${pt + ch - hh}" width="${bw - gap}" height="${hh}" fill="${XC[0]}"/>`; });
      if (c.cum) {
        const tot = V.reduce((a, b) => a + b, 0); let acc = 0; const pts = V.map((v, i) => { acc += v; return [pl + bw * i + bw / 2, pt + ch - acc / tot * ch, acc / tot]; });
        out += `<polyline class="sl" style="animation-delay:.5s" points="${pts.map(p => p[0] + "," + p[1]).join(" ")}" fill="none" stroke="${XC[1]}" stroke-width="2.5"/>`;
        out += pts.map(p => `<circle class="sl" style="animation-delay:.5s" cx="${p[0]}" cy="${p[1]}" r="3" fill="${XC[1]}"/><text class="sl" style="animation-delay:.6s" x="${p[0]}" y="${p[1] - 7}" text-anchor="middle" font-size="10" fill="${XC[1]}">${Math.round(p[2] * 100)} %</text>`).join("");
        [0, 25, 50, 75, 100].forEach(g => { out += `<text x="${pl + cw + 6}" y="${pt + ch - g / 100 * ch + 4}" font-size="10" fill="#595959">${g} %</text>`; });
      }
    }
    return `<svg viewBox="0 0 ${W0} ${H0}">${out}<line x1="${pl}" x2="${pl + cw}" y1="${pt + ch}" y2="${pt + ch}" stroke="#BFBFBF"/></svg>`;
  }

  /* ---------- Lecteur ---------- */
  const ICO = {
    play: '<svg viewBox="0 0 12 12"><path d="M2 1l9 5-9 5z" fill="currentColor"/></svg>',
    pause: '<svg viewBox="0 0 12 12"><path d="M2 1h3v10H2zM7 1h3v10H7z" fill="currentColor"/></svg>',
    prev: '<svg viewBox="0 0 12 12"><path d="M10 1L4 6l6 5zM2 1h2v10H2z" fill="currentColor"/></svg>',
    next: '<svg viewBox="0 0 12 12"><path d="M2 1l6 5-6 5zM8 1h2v10H8z" fill="currentColor"/></svg>',
    again: '<svg viewBox="0 0 12 12"><path d="M6 1.5A4.5 4.5 0 1 1 1.7 7.3" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M5.6 0v3.4L8.6 1.7z" fill="currentColor"/></svg>',
    son: '<svg viewBox="0 0 12 12"><path d="M1 4h2.5L7 1v10L3.5 8H1z" fill="currentColor"/><path d="M8.6 3.6a3.4 3.4 0 0 1 0 4.8M10 2.2a5.4 5.4 0 0 1 0 7.6" stroke="currentColor" fill="none" stroke-width="1.2"/></svg>',
    mute: '<svg viewBox="0 0 12 12"><path d="M1 4h2.5L7 1v10L3.5 8H1z" fill="currentColor"/><path d="M8.5 4.2l3 3.6M11.5 4.2l-3 3.6" stroke="currentColor" stroke-width="1.3"/></svg>'
  };
  let active = null;   // un seul lecteur à la fois sur la page
  function stopActive() { if (active) active.stop(); }

  function Player(box, v) {
    box.innerHTML = `<div class="xlv-wrap"></div><p class="xlv-cap" aria-live="polite"></p>
<div class="xlv-ctl"><button type="button" class="pri" data-a="play"></button><button type="button" data-a="prev" title="Étape précédente" aria-label="Étape précédente">${ICO.prev}</button><button type="button" data-a="next" title="Étape suivante" aria-label="Étape suivante">${ICO.next}</button><button type="button" data-a="again" title="Recommencer" aria-label="Recommencer">${ICO.again}</button>
<div class="xlv-prog">${v.steps.map((s, i) => `<i data-i="${i}" title="Étape ${i + 1}"></i>`).join("")}</div><span class="xlv-num"></span><button type="button" data-a="snd"></button><select data-a="voice" aria-label="Voix" hidden></select></div>
<p class="xlv-hint" hidden></p>`;
    const wrap = box.querySelector(".xlv-wrap"), cap = box.querySelector(".xlv-cap"), q = s => box.querySelector(s);
    const S = Stage(wrap); let idx = 0, playing = false, muted = pref.get("mute", false) || !synth;
    const fit = () => { const k = wrap.clientWidth / SW; S.root.style.transform = `scale(${k})`; wrap.style.height = (SH * k) + "px"; };
    fit(); const ro = window.ResizeObserver ? new ResizeObserver(fit) : null; ro && ro.observe(wrap);

    function voiceUI() {
      const sel = q('[data-a="voice"]');
      if (!synth || !voices.length) { sel.hidden = true; return; }
      const want = pref.get("voice", ""); sel.innerHTML = voices.map(x => `<option value="${esc(x.name)}"${x.name === want ? " selected" : ""}>${esc(x.name.replace(/^Microsoft |^Google /, "").replace(/ - .*| \(.*\)/, ""))}</option>`).join("");
      sel.hidden = voices.length < 2 || muted;
    }
    const pickVoice = () => voices.find(x => x.name === pref.get("voice", "")) || voices[0] || null;
    function ui() {
      q('[data-a="play"]').innerHTML = playing ? ICO.pause + "Pause" : ICO.play + (idx >= v.steps.length ? "Revoir" : idx > 0 ? "Reprendre" : "Lecture");
      q('[data-a="snd"]').innerHTML = muted ? ICO.mute + "Son coupé" : ICO.son + "Voix";
      q('[data-a="snd"]').disabled = !synth;
      box.querySelectorAll(".xlv-prog i").forEach((e, i) => { e.className = i < idx ? "done" : i === idx && playing ? "cur" : ""; });
      q(".xlv-num").textContent = Math.min(idx + 1, v.steps.length) + " / " + v.steps.length;
      const hint = q(".xlv-hint");
      if (!synth) { hint.hidden = false; hint.textContent = "Ce navigateur ne lit pas la voix de synthèse : suis les sous-titres."; }
      else if (!muted && !voices.length) { hint.hidden = false; hint.textContent = "Aucune voix française n’est installée sur cet appareil : la vidéo avance avec les sous-titres."; }
      else hint.hidden = true;
      voiceUI();
    }
    const capOf = i => cap.innerHTML = v.steps[i] ? v.steps[i].s : "";

    function speak(text) {
      const ms = est(text);
      if (muted || !synth || !voices.length) return S.W(ms + 300);
      const tk = S.token;
      return new Promise((res, rej) => {
        let done = false; const end = () => { if (done) return; done = true; clearTimeout(t); tk === S.token ? res() : rej(S.ABORT); };
        const u = new SpeechSynthesisUtterance(sayText(text)); const vo = pickVoice(); if (vo) u.voice = vo;
        u.lang = vo ? vo.lang : "fr-FR"; u.rate = 1.02; u.onend = end; u.onerror = end;
        const t = setTimeout(end, ms * 2.4 + 4000);   // sécurité si la fin n'est jamais signalée
        synth.speak(u);
      });
    }
    async function rebuild(i, keepVoice) {   // remet la scène dans l'état du début de l'étape i
      S.token++; if (synth && !keepVoice) synth.cancel(); S.fast = true; S.reset(v);
      for (let j = 0; j < i; j++) for (const a of v.steps[j].a || []) await S.A[a[0]](...a.slice(1));
      S.fast = false; void S.root.offsetWidth; S.root.classList.remove("fast");
      idx = i; capOf(Math.min(i, v.steps.length - 1));
    }
    async function play(from) {
      if (active && active !== api) active.stop(); active = api;
      if (synth && !muted) { try { synth.cancel(); synth.speak(new SpeechSynthesisUtterance(" ")); } catch (e) {} }   // débloque la voix (iPhone) dans le geste
      await rebuild(from, true); playing = true; ui(); const tk = S.token;
      try { await S.W(80); } catch (e) { return; }
      try {
        for (let i = from; i < v.steps.length; i++) {
          idx = i; capOf(i); ui(); const st = v.steps[i];
          const anim = (async () => { for (const a of st.a || []) await S.A[a[0]](...a.slice(1)); })();
          await Promise.all([speak(st.s), anim]); await S.W(450);
        }
        idx = v.steps.length; playing = false; S.A.hide(); ui();
      } catch (e) { if (e !== S.ABORT) { console.error(e); playing = false; ui(); } else if (tk === S.token) { playing = false; ui(); } }
    }
    function pause() { S.token++; if (synth) synth.cancel(); playing = false; ui(); }
    const api = { stop: pause, destroy() { pause(); ro && ro.disconnect(); if (active === api) active = null; } };
    box.addEventListener("click", e => {
      const b = e.target.closest("[data-a],.xlv-prog i"); if (!b) return;
      if (b.matches(".xlv-prog i")) { play(+b.dataset.i); return; }
      const a = b.dataset.a;
      if (a === "play") { if (playing) pause(); else play(idx >= v.steps.length ? 0 : idx); }
      else if (a === "again") play(0);
      else if (a === "prev") play(Math.max(0, Math.min(idx, v.steps.length) - 1));
      else if (a === "next") { if (idx + 1 < v.steps.length) play(idx + 1); }
      else if (a === "snd") { muted = !muted; pref.set("mute", muted); if (playing) play(idx); else ui(); }
    });
    q('[data-a="voice"]').addEventListener("change", e => { pref.set("voice", e.target.value); if (playing) play(idx); });
    if (synth && "onvoiceschanged" in synth) synth.addEventListener("voiceschanged", ui);
    rebuild(0).then(() => { ui(); capOf(0); cap.innerHTML = `<span style="color:var(--muted,#586374)">${v.d}</span>`; });
    return api;
  }

  /* ---------- Menu dépliant ---------- */
  const totalSec = v => Math.round(v.steps.reduce((t, s) => t + est(s.s) + 450, 0) / 1000 / 5) * 5;
  function place(D, container) {
    const ids = D && BY_FICHE[D.id]; if (!ids || !container) return;
    injectCSS(); stopActive();
    const list = ids.map(id => VIDEOS[id]).filter(Boolean);
    const det = document.createElement("details"); det.className = "xlv";
    det.innerHTML = `<summary><span class="xlv-ic">${ICO.play}</span>Vidéos explicatives<small>${list.length} vidéo${list.length > 1 ? "s" : ""}</small><span class="xlv-ch">▾</span></summary>
<div class="xlv-body"><div class="xlv-list">${list.map(v => `<button type="button" class="xlv-it" data-v="${v.id}"><span class="xlv-pl">${ICO.play}</span><span><b>${v.t}</b><span class="d">${v.sub}</span><span class="t">≈ ${totalSec(v)} s</span></span></button>`).join("")}</div><div class="xlv-player" hidden></div></div>`;
    const bar = container.querySelector(":scope > .toolbar");
    bar ? bar.after(det) : container.prepend(det);
    let pl = null;
    const open = id => {
      det.querySelectorAll(".xlv-it").forEach(b => b.setAttribute("aria-current", b.dataset.v === id ? "true" : "false"));
      const box = det.querySelector(".xlv-player"); box.hidden = false; if (pl) pl.destroy();
      const inner = document.createElement("div"); box.replaceChildren(inner);   // nouvel élément : l'ancien lecteur ne reçoit plus les clics
      pl = Player(inner, VIDEOS[id]); return pl;
    };
    det.addEventListener("click", e => { const b = e.target.closest(".xlv-it"); if (!b) return; open(b.dataset.v); det.querySelector(".xlv-player").scrollIntoView({ behavior: "smooth", block: "nearest" }); });
    det.addEventListener("toggle", () => { if (!det.open && pl) pl.stop(); else if (det.open && !pl && list.length) open(list[0].id); });
    /* la vidéo s'arrête si on change d'onglet ou de page */
    const mo = new MutationObserver(() => { if (!det.isConnected) { if (pl) pl.destroy(); mo.disconnect(); } });
    mo.observe(document.body, { childList: true, subtree: true });
  }
  window.addEventListener("pagehide", () => { stopActive(); if (synth) synth.cancel(); });
  document.addEventListener("visibilitychange", () => { if (document.hidden) stopActive(); });

  /* =====================================================================
     SCÉNARIOS
     s = sous-titre (lu par la voix) ; a = actions jouées pendant la phrase.
     ===================================================================== */
  const B = s => `<b>${s}</b>`;
  const VIDEOS = {};
  const add = v => { VIDEOS[v.id] = v; };

  /* ---- Block 1 : XLOOKUP ---- */
  add({ id: "xlookup", t: "XLOOKUP", sub: "Retrouver le prix d’un produit à partir de son code", d: "Appuie sur Lecture : XLOOKUP pas à pas, sur une petite liste de produits.",
    sheet: { cols: { A: 62, B: 92, C: 70, D: 24, E: 24, F: 80, G: 110 }, hdr: 1,
      rows: [["Code", "Produit", "Prix"], ["P01", "Stylo", "1,50"], ["P02", "Cahier", "3,20"], ["P03", "Classeur", "4,90"], ["P04", "Gomme", "0,80"], ["P05", "Règle", "2,10"]],
      cells: { F2: "<b>Code</b>", G2: "P03", F3: "<b>Prix</b>" } },
    steps: [
      { s: `${B("XLOOKUP")} cherche une valeur dans une colonne, et renvoie l’information de la même ligne dans une autre colonne.`, a: [["sel", "A1:C6"], ["wait", 600]] },
      { s: "Ici, on veut le prix du produit dont le code est tapé en G2 : P03.", a: [["sel", "G2"], ["note", "Code cherché", "G2", "b"]] },
      { s: `On se place en G3 et on tape =XLOOKUP. Premier argument : la ${B("valeur cherchée")}, G2.`, a: [["note", null], ["type", "G3", "=XLOOKUP(G2", [["G2", "G2", 0]]]] },
      { s: `Deuxième argument : la colonne ${B("où chercher")}, les codes de A2 à A6.`, a: [["type", "G3", ", A2:A6", [["A2:A6", "A2:A6", 1]]]] },
      { s: `Troisième : la colonne ${B("d’où renvoyer")} le résultat, les prix de C2 à C6. Même nombre de lignes que la colonne des codes.`, a: [["type", "G3", ", C2:C6", [["C2:C6", "C2:C6", 2]]]] },
      { s: "En option, le texte à afficher si rien n’est trouvé. Sans lui, Excel affiche #N/A.", a: [["type", "G3", ", \"Introuvable\")"]] },
      { s: "Excel trouve P03 à la quatrième ligne de la feuille…", a: [["mark", ["A4", "B4"], "hit"], ["note", "P03 trouvé ligne 4", "A4", "l"]] },
      { s: "…et renvoie le prix de la même ligne : 4,90.", a: [["note", null], ["mark", ["C4"], "hit"], ["enter", "4,90", 1], ["wait", 300]] },
      { s: "Si on change le code, le résultat se met à jour tout seul : P05 donne 2,10.", a: [["clr"], ["unmark"], ["sel", "G2"], ["set", "G2", "P05", 1], ["mark", ["A6", "B6", "C6"], "hit"], ["set", "G3", "2,10", 1]] },
      { s: "Et un code qui n’existe pas, comme P09, affiche Introuvable.", a: [["unmark"], ["set", "G2", "P09", 1], ["wait", 300], ["set", "G3", "Introuvable", 1], ["sel", "G3"]] }
    ] });

  /* ---- Block 2 : IF ---- */
  add({ id: "if", t: "IF", sub: "Une prime seulement si la vente dépasse 1 000", d: "Appuie sur Lecture : la fonction IF et la recopie vers le bas.",
    sheet: { cols: { A: 96, B: 90, C: 90 }, hdr: 1,
      rows: [["Vendeur", "Montant", "Prime"], ["Alice", "1 200"], ["Bruno", "800"], ["Chloé", "1 500"], ["David", "950"], ["Emma", "2 000"]] },
    steps: [
      { s: `${B("IF")} teste une condition, et renvoie une valeur si elle est vraie, une autre si elle est fausse.`, a: [["sel", "A1:C6"], ["wait", 500]] },
      { s: "Exemple : une prime de 5 % pour chaque vente de plus de 1 000.", a: [["sel", "C2"]] },
      { s: `Premier argument, le ${B("test logique")} : B2 > 1000. Il vaut TRUE ou FALSE.`, a: [["type", "C2", "=IF(B2>1000", [["B2>1000", "B2", 0]]]] },
      { s: `Deuxième : la ${B("valeur si vrai")}. Ce peut être un calcul : B2 × 5 %.`, a: [["type", "C2", ", B2*5%", [["B2*5%", null, 1]]]] },
      { s: `Troisième : la ${B("valeur si faux")}, ici 0.`, a: [["type", "C2", ", 0)", [["0", null, 2]]]] },
      { s: "Alice a vendu 1 200 : le test est vrai, sa prime vaut 60.", a: [["enter", "60"], ["note", "1 200 > 1000 → <b>TRUE</b><br>1 200 × 5 % = 60", "C2", "r"]] },
      { s: "On recopie vers le bas avec la poignée de recopie : B2 devient B3, B4… à chaque ligne.", a: [["note", null], ["filldown", "C2", "C6", { C3: "0", C4: "75", C5: "0", C6: "100" }, { C3: "=IF(B3>1000, B3*5%, 0)", C4: "=IF(B4>1000, B4*5%, 0)", C5: "=IF(B5>1000, B5*5%, 0)", C6: "=IF(B6>1000, B6*5%, 0)" }]] },
      { s: "Bruno et David n’ont pas dépassé 1 000 : le test est faux, leur prime vaut 0.", a: [["sel", "C3"], ["mark", ["B3", "C3", "B5", "C5"], "hit"], ["note", "800 > 1000 → <b>FALSE</b> → 0", "C3", "r"]] }
    ] });

  /* ---- Block 2 : tableau croisé dynamique ---- */
  const DATA3 = [["Nord", "Stylos", "120"], ["Sud", "Cahiers", "340"], ["Nord", "Cahiers", "200"], ["Est", "Stylos", "90"], ["Sud", "Stylos", "150"], ["Nord", "Classeurs", "410"], ["Est", "Cahiers", "260"], ["Sud", "Classeurs", "180"]];
  add({ id: "pivot", t: "Tableau croisé dynamique", sub: "PivotTable : le total des ventes par région en quelques clics", d: "Appuie sur Lecture : créer un PivotTable et changer le calcul.",
    sheet: { cols: { A: 84, B: 112, C: 80 }, hdr: 1, rows: [["Région", "Produit", "Montant"]].concat(DATA3) },
    steps: [
      { s: `Un ${B("tableau croisé dynamique")}, ou PivotTable, résume une longue liste en quelques clics. Ici : le total des ventes par région.`, a: [["sel", "A1:C9"], ["wait", 500]] },
      { s: "On clique dans les données, puis onglet Insert, PivotTable.", a: [["sel", "A2"], ["cur", ".xv-tabs [data-t=\"Insert\"]"], ["click"], ["tab", "Insert"], ["press", ".xv-b[data-b=\"PivotTable\"]"]] },
      { s: "Excel propose toute la plage du tableau, et une nouvelle feuille. On valide par OK.", a: [["dlg", { t: "Create PivotTable", w: 330, f: [{ l: "Table/Range:", v: "Sheet1!$A$1:$C$9", lw: 82 }, { t: "radio", l: "Place it in:", o: ["New Worksheet", "Existing Worksheet"], s: 0 }] }], ["box", "A1:C9", 0, "spill"], ["wait", 700], ["btn", "OK"], ["dlg", null], ["clr"]] },
      { s: `Le volet des champs s’ouvre à droite. On glisse ${B("Région")} dans la zone ${B("Rows")} : une ligne par région.`, a: [["file", "Classeur1 · Sheet2"], ["clear"], ["sel", "A3"], ["pp", ["Région", "Produit", "Montant"]], ["pdrag", "Région", "Rows"], ["cells", { A3: "<b>Row Labels</b>", A4: "Est", A5: "Nord", A6: "Sud", A7: "<b>Grand Total</b>" }, 90]] },
      { s: `Puis ${B("Montant")} dans la zone ${B("Values")} : Excel additionne les ventes de chaque région.`, a: [["pdrag", "Montant", "Values", "Sum of Montant"], ["cells", { B3: "<b>Sum of Montant</b>", B4: "350", B5: "730", B6: "670", B7: "<b>1 750</b>" }, 110]] },
      { s: `Pour une moyenne ou un comptage : clic sur le champ, ${B("Value Field Settings")}, puis on choisit Count, Average, Max ou Min.`, a: [["cur", ".xv-chip[data-chip=\"Values\"]"], ["click"], ["menu", ".xv-chip[data-chip=\"Values\"]", ["Move Up", "Remove Field", "Value Field Settings…"]], ["pick", "Value Field Settings…"],
        ["dlg", { t: "Value Field Settings", w: 250, x: 250, f: [{ t: "list", l: "Summarize value field by", v: ["Sum", "Count", "Average", "Max", "Min"], h: 88 }] }], ["listsel", 0, 0], ["listsel", 0, 1], ["btn", "OK"], ["dlg", null],
        ["chip", "Values", "Count of Montant"], ["cells", { B3: "<b>Count of Montant</b>", B4: "2", B5: "3", B6: "3", B7: "<b>8</b>" }, 90]] },
      { s: `Attention : si la liste de départ change, le tableau ne se met pas à jour seul. Clic droit, ${B("Refresh")}, ou Alt+F5.`, a: [["sel", "B5"], ["key", "Alt", "F5"], ["note", "Données modifiées → <b>Refresh</b>", "B5", "r"]] }
    ] });

  /* ---- Block 3 : références $ ---- */
  add({ id: "dollar", t: "Références $ et F4", sub: "Bloquer une cellule quand on recopie une formule", d: "Appuie sur Lecture : pourquoi et comment bloquer une référence avec $.",
    sheet: { cols: { A: 92, B: 84, C: 84 }, rows: [["<b>Taux TVA</b>", "20 %"], ["<b>Produit</b>", "<b>Prix HT</b>", "<b>TVA</b>"], ["Stylo", "10"], ["Cahier", "25"], ["Classeur", "40"], ["Sac", "60"]] },
    steps: [
      { s: "Quand on recopie une formule, Excel décale ses références. C’est pratique… sauf quand une cellule doit rester fixe.", a: [["sel", "A1:C6"], ["wait", 400]] },
      { s: "En C3, la TVA : le prix fois le taux, =B3*B1. Résultat : 2.", a: [["type", "C3", "=B3*B1", [["B3", "B3", 0], ["B1", "B1", 1]]], ["wait", 300], ["enter", "2"]] },
      { s: "On recopie vers le bas…", a: [["filldown", "C3", "C6", { C4: "#VALUE!", C5: "400", C6: "1 500" }, { C4: "=B4*B2", C5: "=B5*B3", C6: "=B6*B4" }]] },
      { s: "Résultats faux ! En C4, la formule est devenue B4*B2 : le taux a glissé vers le bas, comme le prix.", a: [["sel", "C4"], ["box", "B4", 0], ["box", "B2", 1], ["note", "B1 est devenu <b>B2</b>", "B2", "t"]] },
      { s: "Il faut bloquer B1. On revient dans la formule de C3, on se place sur B1 et on appuie sur F4.", a: [["note", null], ["clr"], ["setbuf", "C3", "=B3*B1", [["B3", "B3", 0], ["B1", "B1", 1]]], ["wait", 400], ["key", "F4"], ["setbuf", "C3", "=B3*$B$1", [["B3", "B3", 0], ["$B$1", "B1", 1]]]] },
      { s: `B1 devient $B$1. Le dollar devant la lettre bloque la ${B("colonne")}, devant le chiffre il bloque la ${B("ligne")}.`, a: [["note", "<b>$</b>B<b>$</b>1 : colonne et ligne bloquées", "B1", "r"], ["wait", 400], ["enter", "2"]] },
      { s: "On recopie à nouveau : cette fois, chaque ligne utilise bien le taux de B1.", a: [["note", null], ["filldown", "C3", "C6", { C4: "5", C5: "8", C6: "12" }, { C4: "=B4*$B$1", C5: "=B5*$B$1", C6: "=B6*$B$1" }], ["sel", "C5"], ["box", "B5", 0], ["box", "B1", 1]] },
      { s: "F4 fait tourner les quatre types : $B$1, puis B$1, puis $B1, et de nouveau B1.", a: [["clr"], ["setbuf", "C5", "=B5*$B$1", [["B5", "B5", 0], ["$B$1", "B1", 1]]], ["key", "F4"], ["setbuf", "C5", "=B5*B$1", [["B5", "B5", 0], ["B$1", "B1", 1]]], ["wait", 700], ["key", "F4"], ["setbuf", "C5", "=B5*$B1", [["B5", "B5", 0], ["$B1", "B1", 1]]], ["wait", 700], ["key", "F4"], ["setbuf", "C5", "=B5*B1", [["B5", "B5", 0], ["B1", "B1", 1]]], ["wait", 500], ["key", "Échap"], ["setbuf", "C5", "=B5*$B$1", []], ["enter", "8"]] }
    ] });

  /* ---- Block 3 : SUMIFS ---- */
  const rows9 = c => [2, 3, 4, 5, 6, 7, 8, 9].map(r => c + r);
  add({ id: "sumifs", t: "SUMIFS", sub: "Additionner seulement les lignes qui remplissent plusieurs conditions", d: "Appuie sur Lecture : SUMIFS avec deux critères.",
    sheet: { cols: { A: 74, B: 86, C: 74, D: 22, E: 110, F: 76 }, hdr: 1, rows: [["Région", "Produit", "Montant"]].concat(DATA3), cells: { E2: "<b>Stylos du Sud</b>" } },
    steps: [
      { s: `${B("SUMIFS")} additionne seulement les nombres dont la ligne remplit ${B("toutes")} les conditions. Ici : les ventes de stylos dans le Sud.`, a: [["sel", "A1:C9"], ["wait", 400], ["sel", "F2"]] },
      { s: `Attention à l’ordre : le premier argument est la ${B("plage à additionner")}, les montants de C2 à C9.`, a: [["type", "F2", "=SUMIFS(C2:C9", [["C2:C9", "C2:C9", 0]]]] },
      { s: `Ensuite, les critères vont par paires. La plage des régions, A2 à A9, et le critère "Sud", entre guillemets.`, a: [["type", "F2", ", A2:A9, \"Sud\"", [["A2:A9", "A2:A9", 1], ["\"Sud\"", null, 2]]], ["mark", ["A3", "A6", "A9"], "ok"], ["mark", ["A2", "A4", "A5", "A7", "A8"], "no"]] },
      { s: `Deuxième paire : la plage des produits, B2 à B9, et le critère "Stylos".`, a: [["type", "F2", ", B2:B9, \"Stylos\")", [["B2:B9", "B2:B9", 3], ["\"Stylos\"", null, 4]]], ["mark", ["B6"], "ok"], ["mark", ["B2", "B3", "B4", "B5", "B7", "B8", "B9"], "no"]] },
      { s: "Une seule ligne remplit les deux conditions : Sud et Stylos. Résultat : 150.", a: [["mark", ["C6"], "hit"], ["mark", ["C2", "C3", "C4", "C5", "C7", "C8", "C9"], "no"], ["wait", 300], ["enter", "150"]] },
      { s: `Un critère peut aussi être une comparaison entre guillemets, comme ">150", ou une cellule. COUNTIFS et AVERAGEIFS marchent de la même façon.`, a: [["unmark"], ["note", "Critères possibles :<br><b>\"Sud\"</b> · <b>\">150\"</b> · <b>F1</b> · <b>\">\"&amp;F1</b>", "F2", "b"]] }
    ] });

  /* ---- Block 3 : SUMPRODUCT ---- */
  add({ id: "sumproduct", t: "SUMPRODUCT", sub: "Le chiffre d’affaires total sans colonne intermédiaire", d: "Appuie sur Lecture : SUMPRODUCT multiplie ligne à ligne puis additionne.",
    sheet: { cols: { A: 92, B: 70, C: 80, D: 22, E: 120 }, hdr: 1, rows: [["Produit", "Prix", "Quantité"], ["Stylo", "2", "10"], ["Cahier", "5", "4"], ["Classeur", "3", "6"]], cells: { A6: "<b>CA total</b>" } },
    steps: [
      { s: `${B("SUMPRODUCT")} multiplie deux plages ligne par ligne, puis additionne les résultats.`, a: [["sel", "A1:C4"], ["wait", 400]] },
      { s: "Ici, le chiffre d’affaires : la somme des prix fois les quantités, en une seule formule.", a: [["sel", "C6"]] },
      { s: "On donne les prix, B2 à B4, puis les quantités, C2 à C4 : deux plages de même taille.", a: [["type", "C6", "=SUMPRODUCT(B2:B4, C2:C4)", [["B2:B4", "B2:B4", 0], ["C2:C4", "C2:C4", 1]]]] },
      { s: "Excel calcule ligne par ligne : 2 × 10, 5 × 4, 3 × 6…", a: [["cells", { E2: "<i class=\"g\">2 × 10 = 20</i>", E3: "<i class=\"g\">5 × 4 = 20</i>", E4: "<i class=\"g\">3 × 6 = 18</i>" }, 650]] },
      { s: "…puis additionne : 20 + 20 + 18, soit 58.", a: [["enter", "58", 1], ["note", "20 + 20 + 18 = <b>58</b>", "C6", "r"]] },
      { s: "Si les deux plages n’ont pas la même taille, Excel renvoie #VALUE!.", a: [["note", "B2:B4 avec C2:C5 → <b>#VALUE!</b>", "C6", "r"]] }
    ] });

  /* ---- Block 3 : IF imbriqués et IFS ---- */
  add({ id: "nested", t: "IF imbriqués et IFS", sub: "Trois mentions selon la note", d: "Appuie sur Lecture : plus de deux cas avec IF imbriqués, puis IFS.",
    sheet: { cols: { A: 90, B: 64, C: 100 }, hdr: 1, rows: [["Étudiant", "Note", "Mention"], ["Léa", "17"], ["Hugo", "13"], ["Inès", "9"], ["Tom", "12"]] },
    steps: [
      { s: "Pour plus de deux cas, on imbrique des IF : on met un deuxième IF à la place de la valeur si faux.", a: [["sel", "A1:C5"], ["wait", 400], ["sel", "C2"]] },
      { s: "Premier test : la note est-elle d’au moins 16 ? Si oui, Très bien.", a: [["type", "C2", "=IF(B2>=16, \"Très bien\", ", [["B2>=16", "B2", 0], ["\"Très bien\"", null, 1]]]] },
      { s: "Sinon, Excel passe au deuxième IF : au moins 12, Bien. Sinon, Passable.", a: [["type", "C2", "IF(B2>=12, \"Bien\", \"Passable\"))", [["B2>=12", null, 2], ["\"Bien\"", null, 3], ["\"Passable\"", null, 4]]]] },
      { s: "Léa a 17 : Très bien. On recopie vers le bas.", a: [["enter", "Très bien"], ["filldown", "C2", "C5", { C3: "Bien", C4: "Passable", C5: "Bien" }, { C3: "=IF(B3>=16, \"Très bien\", IF(B3>=12, \"Bien\", \"Passable\"))", C4: "=IF(B4>=16, \"Très bien\", IF(B4>=12, \"Bien\", \"Passable\"))", C5: "=IF(B5>=16, \"Très bien\", IF(B5>=12, \"Bien\", \"Passable\"))" }]] },
      { s: "Tom a 12 : supérieur ou égal inclut 12, donc Bien.", a: [["sel", "C5"], ["mark", ["B5", "C5"], "hit"], ["note", "12 >= 12 → <b>TRUE</b>", "C5", "r"]] },
      { s: `Avec ${B("IFS")}, c’est plus lisible : des couples test, valeur, dans l’ordre. Excel s’arrête au premier test vrai, et TRUE en dernier sert de « sinon ».`, a: [["note", null], ["unmark"], ["sel", "C2"], ["setbuf", "C2", "=IFS(B2>=16, \"Très bien\", B2>=12, \"Bien\", TRUE, \"Passable\")", [["B2>=16", null, 0], ["\"Très bien\"", null, 1], ["B2>=12", null, 2], ["\"Bien\"", null, 3], ["TRUE", null, 5], ["\"Passable\"", null, 4]]], ["wait", 2500], ["enter", "Très bien"]] }
    ] });

  /* ---- Block 4 : FREQUENCY ---- */
  const N = ["8", "12", "15", "9", "14", "12", "17", "6", "11", "13"], G = ["A", "B", "A", "B", "A", "B", "A", "B", "A", "B"];
  add({ id: "frequency", t: "FREQUENCY", sub: "Compter combien de notes tombent dans chaque classe", d: "Appuie sur Lecture : FREQUENCY, les bornes et le résultat qui déborde.",
    sheet: { cols: { A: 76, B: 62, C: 56, D: 20, E: 70, F: 90 }, hdr: 1, rows: [["Étudiant", "Groupe", "Note", "", "Bornes", "Effectif"]].concat(N.map((v, i) => ["E" + (i + 1), G[i], v])) },
    steps: [
      { s: `${B("FREQUENCY")} compte combien de valeurs tombent dans chaque classe. Ici, les notes de dix étudiants.`, a: [["sel", "C2:C11"], ["wait", 400]] },
      { s: `En E2 à E4, on écrit les ${B("bornes supérieures")} des classes : 9, 12 et 15, par ordre croissant.`, a: [["sel", "E2"], ["cells", { E2: "9", E3: "12", E4: "15" }, 300], ["sel", "E2:E4"]] },
      { s: "En F2, on tape =FREQUENCY : d’abord les données, C2 à C11, puis les bornes, E2 à E4.", a: [["type", "F2", "=FREQUENCY(C2:C11, E2:E4)", [["C2:C11", "C2:C11", 0], ["E2:E4", "E2:E4", 1]]]] },
      { s: `Résultat : quatre nombres, ${B("un de plus")} que le nombre de bornes. Dans Excel 365, ils débordent tout seuls vers le bas.`, a: [["enter", "3"], ["cells", { F3: "3", F4: "3", F5: "1" }, 160], ["box", "F2:F5", 0, "spill"]] },
      { s: "Jusqu’à 9 : les notes 8, 9 et 6. Soit 3.", a: [["clr"], ["mark", ["C2", "C5", "C9"], "hit"], ["mark", ["E2", "F2"], "ok"]] },
      { s: "De 10 à 12 : encore 3. Attention, 12 compte dans la classe « jusqu’à 12 », pas dans la suivante.", a: [["unmark"], ["mark", ["C3", "C7", "C10"], "hit"], ["mark", ["E3", "F3"], "ok"], ["note", "12 ≤ 12 → classe <b>« ≤ 12 »</b>", "C7", "r"]] },
      { s: "Puis 3 notes de 13 à 15, et une seule au-dessus de 15 : le 17. C’est la case en plus.", a: [["note", null], ["unmark"], ["mark", ["C4", "C6", "C11"], "hit"], ["mark", ["E4", "F4"], "ok"], ["wait", 1400], ["unmark"], ["mark", ["C8"], "hit"], ["mark", ["F5"], "ok"], ["note", "&gt; 15", "F5", "r"]] },
      { s: "Dans les anciennes versions d’Excel, on sélectionne d’abord les quatre cellules, puis on valide par Ctrl+Shift+Entrée.", a: [["note", null], ["unmark"], ["sel", "F2:F5"], ["key", "Ctrl", "Shift", "Entrée"]] }
    ] });

  /* ---- Block 5 : Goal Seek ---- */
  add({ id: "goalseek", t: "Goal Seek (valeur cible)", sub: "Trouver le seuil de rentabilité", d: "Appuie sur Lecture : Goal Seek sur le calcul du bénéfice.",
    tab: "Home",
    sheet: { cols: { A: 170, B: 96 }, rows: [["Prix unitaire", "25"], ["Coût variable unitaire", "15"], ["Quantité", "800"], ["Coûts fixes", "10 000"], ["<b>Bénéfice</b>", "−2 000"]], f: { B5: "=(B1-B2)*B3-B4" }, sel: "A1" },
    steps: [
      { s: `${B("Goal Seek")}, la valeur cible, trouve la valeur d’une cellule d’entrée pour qu’une formule atteigne le résultat voulu.`, a: [["sel", "A1:B5"], ["wait", 300]] },
      { s: "Ici, le bénéfice en B5 est une formule qui dépend de la quantité vendue, en B3. Avec 800 unités, on perd 2 000.", a: [["sel", "B5"], ["box", "B1", 0], ["box", "B2", 1], ["box", "B3", 2], ["box", "B4", 3]] },
      { s: "Question : combien faut-il vendre pour que le bénéfice soit nul ? C’est le seuil de rentabilité.", a: [["clr"], ["note", "Bénéfice = <b>0</b> ⇒ Quantité = <b>?</b>", "B5", "r"]] },
      { s: `Onglet ${B("Data")}, What-If Analysis, puis Goal Seek.`, a: [["note", null], ["cur", ".xv-tabs [data-t=\"Data\"]"], ["click"], ["tab", "Data"], ["press", ".xv-b[data-b=\"What-If Analysis\"]"], ["menu", ".xv-b[data-b=\"What-If Analysis\"]", ["Scenario Manager…", "Goal Seek…", "Data Table…"]], ["pick", "Goal Seek…"],
        ["dlg", { t: "Goal Seek", w: 250, x: 400, y: 150, f: [{ l: "Set cell:", lw: 100 }, { l: "To value:", lw: 100 }, { l: "By changing cell:", lw: 100 }] }]] },
      { s: `Set cell : la ${B("cellule résultat")}, qui doit contenir une formule. Ici B5.`, a: [["fill", 0, "$B$5", [["B5", 0]]]] },
      { s: `To value : la ${B("valeur à atteindre")}, tapée comme un nombre : 0.`, a: [["fill", 1, "0"]] },
      { s: `By changing cell : la ${B("cellule qu’Excel peut modifier")}, la quantité, B3.`, a: [["fill", 2, "$B$3", [["B3", 2]]]] },
      { s: "OK : Excel essaie des valeurs jusqu’à trouver la bonne.", a: [["btn", "OK"], ["dlg", null], ["count", 1800, [["B3", 800, 1000], ["B5", -2000, 0]]]] },
      { s: "Il faut vendre 1 000 unités. OK garde cette valeur, Cancel revient en arrière.", a: [["dlg", { t: "Goal Seek Status", w: 250, x: 400, y: 150, f: [{ t: "msg", l: "Goal Seeking with Cell B5<br>found a solution.<br><br>Target value: 0<br>Current value: 0" }] }], ["mark", ["B3"], "hit"], ["wait", 600], ["btn", "OK"], ["dlg", null], ["clr"], ["sel", "B3"]] }
    ] });

  /* ---- Block 5 : Solver ---- */
  add({ id: "solver", t: "Solver (Solveur)", sub: "Combien produire pour gagner le plus, sous contraintes", d: "Appuie sur Lecture : le Solveur sur un petit problème de production.",
    tab: "Home",
    sheet: { cols: { A: 118, B: 62, C: 62, D: 56, E: 50 }, rows: [["", "<b>Produit A</b>", "<b>Produit B</b>", "<b>Total</b>", "<b>Limite</b>"], ["Quantité", "0", "0"], ["Heures machine", "2", "3", "0", "120"], ["Matière (kg)", "1", "1", "0", "50"], ["<b>Bénéfice unitaire</b>", "30", "40", "<b>0</b>"]],
      f: { D3: "=SUMPRODUCT($B$2:$C$2,B3:C3)", D4: "=SUMPRODUCT($B$2:$C$2,B4:C4)", D5: "=SUMPRODUCT($B$2:$C$2,B5:C5)" } },
    steps: [
      { s: `Le ${B("Solveur")} trouve les valeurs de ${B("plusieurs")} cellules pour maximiser ou minimiser un résultat, en respectant des contraintes.`, a: [["sel", "A1:E5"], ["wait", 300]] },
      { s: "Ici : combien produire de A et de B pour gagner le plus, avec 120 heures machine et 50 kilos de matière ?", a: [["sel", "D5"], ["box", "B2:C2", 2], ["box", "D5", 0], ["box", "E3:E4", 4]] },
      { s: `Le Solveur est un complément : on l’active une fois dans File, Options, Add-ins. Il apparaît alors dans l’onglet ${B("Data")}.`, a: [["clr"], ["cur", ".xv-tabs [data-t=\"Data\"]"], ["click"], ["tab", "Data"], ["press", ".xv-b[data-b=\"Solver\"]"],
        ["dlg", { t: "Solver Parameters", w: 330, x: 384, y: 96, b: ["Solve", "Close"], f: [{ l: "Set Objective:", lw: 150 }, { t: "radio", l: "To:", o: ["Max", "Min", "Value Of:"], s: 0, in: 40 }, { l: "By Changing Variable Cells:", lw: 150 }, { t: "list", l: "Subject to the Constraints:", h: 52 }, { t: "chk", l: "Make Unconstrained Variables Non-Negative", on: true }, { l: "Select a Solving Method:", lw: 150, v: "GRG Nonlinear" }] }]] },
      { s: `Set Objective : la cellule à optimiser, le bénéfice total en D5. To : ${B("Max")}.`, a: [["fill", 0, "$D$5", [["D5", 0]]], ["radio", 1, 0]] },
      { s: "By Changing Variable Cells : les quantités à produire, B2 à C2.", a: [["fill", 2, "$B$2:$C$2", [["B2:C2", 2]]]] },
      { s: "Subject to the Constraints : avec le bouton Add, on ajoute les limites. D3 ≤ 120, D4 ≤ 50, et des quantités entières.", a: [["additem", 3, "$D$3 <= 120"], ["additem", 3, "$D$4 <= 50"], ["additem", 3, "$B$2:$C$2 = integer"]] },
      { s: "Le modèle est linéaire : on choisit la méthode Simplex LP. Puis Solve.", a: [["fill", 5, "Simplex LP"], ["wait", 300], ["btn", "Solve"], ["dlg", null], ["clr"],
        ["count", 1600, [["B2", 0, 30], ["C2", 0, 20], ["D3", 0, 120], ["D4", 0, 50], ["D5", 0, 1700, v => "<b>" + (Math.round(v) >= 1000 ? Math.floor(Math.round(v) / 1000) + " " + String(Math.round(v) % 1000).padStart(3, "0") : Math.round(v)) + "</b>"]]]] },
      { s: "Solution : 30 A et 20 B, pour un bénéfice de 1 700. Toutes les heures machine et toute la matière sont utilisées.", a: [["mark", ["B2", "C2"], "hit"], ["mark", ["D5"], "ok"], ["note", "120 h ≤ 120 · 50 kg ≤ 50", "D4", "r"]] },
      { s: `On clique ${B("Keep Solver Solution")} pour garder ces valeurs. Un Answer Report peut résumer le résultat.`, a: [["note", null], ["dlg", { t: "Solver Results", w: 290, x: 410, y: 150, f: [{ t: "msg", l: "Solver found a solution. All Constraints and optimality conditions are satisfied." }, { t: "radio", l: "", o: ["Keep Solver Solution", "Restore Original Values"], s: 0 }] }], ["radio", 1, 0], ["btn", "OK"], ["dlg", null], ["unmark"], ["sel", "D5"]] }
    ] });

  /* ---- Block 3 : COUNTIF, SUMIF, AVERAGEIF ---- */
  add({ id: "countif", t: "COUNTIF, SUMIF, AVERAGEIF", sub: "Compter, additionner et faire la moyenne avec une condition", d: "Appuie sur Lecture : les trois fonctions à une seule condition.",
    sheet: { cols: { A: 74, B: 86, C: 74, D: 22, E: 120, F: 76 }, hdr: 1, rows: [["Région", "Produit", "Montant"]].concat(DATA3), cells: { E2: "<b>Nombre Nord</b>", E3: "<b>Total Nord</b>", E4: "<b>Moyenne Nord</b>" } },
    steps: [
      { s: `${B("COUNTIF")}, ${B("SUMIF")} et ${B("AVERAGEIF")} comptent, additionnent ou font la moyenne, mais seulement pour les lignes qui remplissent ${B("une")} condition.`, a: [["sel", "A1:C9"], ["wait", 400], ["sel", "F2"]] },
      { s: "COUNTIF : d’abord la plage où l’on teste, les régions de A2 à A9, puis le critère, \"Nord\" entre guillemets.", a: [["type", "F2", "=COUNTIF(A2:A9, \"Nord\")", [["A2:A9", "A2:A9", 0], ["\"Nord\"", null, 1]]], ["mark", ["A2", "A4", "A7"], "ok"]] },
      { s: "Excel compte les cellules qui valent Nord : 3 ventes.", a: [["enter", "3"]] },
      { s: `SUMIF : la plage du critère, le critère, puis la ${B("plage à additionner")}, les montants, en dernier.`, a: [["type", "F3", "=SUMIF(A2:A9, \"Nord\", C2:C9)", [["A2:A9", "A2:A9", 0], ["\"Nord\"", null, 1], ["C2:C9", "C2:C9", 2]]], ["mark", ["C2", "C4", "C7"], "hit"]] },
      { s: "Il additionne les montants des lignes du Nord : 120 + 200 + 410, soit 730.", a: [["enter", "730"], ["note", "120 + 200 + 410 = <b>730</b>", "F3", "b"]] },
      { s: "AVERAGEIF prend les arguments dans le même ordre, et fait la moyenne : 730 divisé par 3, environ 243,33.", a: [["note", null], ["type", "F4", "=AVERAGEIF(A2:A9, \"Nord\", C2:C9)", [["A2:A9", "A2:A9", 0], ["\"Nord\"", null, 1], ["C2:C9", "C2:C9", 2]]], ["enter", "243,33"]] },
      { s: `Piège : dans SUMIF, la plage à additionner est ${B("à la fin")} ; dans SUMIFS, elle est ${B("au début")}. Et un critère de comparaison s’écrit entre guillemets, comme ">150".`, a: [["unmark"], ["note", "SUMIF(<b>range</b>, criteria, <b>sum_range</b>)<br>SUMIFS(<b>sum_range</b>, criteria_range1, criteria1, …)", "F4", "b"]] }
    ] });

  /* ---- Block 3 : IF avec AND, OR, NOT ---- */
  add({ id: "ifand", t: "IF avec AND, OR, NOT", sub: "Tester plusieurs conditions dans un seul IF", d: "Appuie sur Lecture : AND, OR et NOT à l’intérieur de IF.",
    sheet: { cols: { A: 74, B: 86, C: 74, D: 80 }, hdr: 1, rows: [["Région", "Produit", "Montant", "Prime"]].concat(DATA3) },
    steps: [
      { s: `${B("AND")}, ${B("OR")} et ${B("NOT")} renvoient TRUE ou FALSE. Placées dans le test de IF, elles permettent de tester plusieurs conditions à la fois.`, a: [["sel", "A1:D9"], ["wait", 400], ["sel", "D2"]] },
      { s: "Exemple : une prime pour les ventes du Nord de plus de 200. On tape =IF, puis AND avec les deux conditions.", a: [["type", "D2", "=IF(AND(A2=\"Nord\", C2>200)", [["A2=\"Nord\"", "A2", 0], ["C2>200", "C2", 1]]]] },
      { s: `AND est vraie seulement si ${B("toutes")} les conditions sont vraies.`, a: [["note", "AND(vrai, vrai) → <b>TRUE</b><br>AND(vrai, faux) → <b>FALSE</b>", "D2", "b"]] },
      { s: "Si c’est vrai : \"Prime\". Sinon, deux guillemets collés : la cellule reste vide.", a: [["note", null], ["type", "D2", ", \"Prime\", \"\")", [["\"Prime\"", null, 2], ["\"\"", null, 3]]]] },
      { s: "On recopie vers le bas : seule la ligne 7, Nord et 410, reçoit la prime. Attention, 200 n’est pas supérieur à 200.", a: [["enter", ""], ["filldown", "D2", "D9", { D7: "Prime" }, { D3: "=IF(AND(A3=\"Nord\", C3>200), \"Prime\", \"\")", D4: "=IF(AND(A4=\"Nord\", C4>200), \"Prime\", \"\")", D7: "=IF(AND(A7=\"Nord\", C7>200), \"Prime\", \"\")" }], ["mark", ["A7", "C7", "D7"], "ok"], ["mark", ["A4", "C4"], "hit"], ["note", "Nord, 200 : 200 > 200 → <b>FALSE</b>", "D4", "r"]] },
      { s: `Avec ${B("OR")}, il suffit qu’${B("une")} condition soit vraie. Par exemple : la région est Nord, ou Est.`, a: [["note", null], ["unmark"], ["sel", "D2"], ["setbuf", "D2", "=IF(OR(A2=\"Nord\", A2=\"Est\"), \"Prime\", \"\")", [["A2=\"Nord\"", "A2", 0], ["A2=\"Est\"", null, 1], ["\"Prime\"", null, 2]]], ["wait", 900], ["enter", "Prime"],
        ["cells", { D4: "Prime", D5: "Prime", D7: "Prime", D8: "Prime" }, 120], ["mark", ["A2", "A4", "A5", "A7", "A8"], "ok"]] },
      { s: "NOT inverse un test : NOT(A2=\"Sud\") est vrai pour toutes les régions sauf le Sud. C’est comme A2<>\"Sud\", différent de Sud.", a: [["unmark"], ["note", "NOT(A2=\"Sud\")  ⇔  A2&lt;&gt;\"Sud\"", "D2", "r"]] }
    ] });

  /* ---- Block 4 : quartiles et percentiles ---- */
  add({ id: "quartile", t: "QUARTILE et PERCENTILE", sub: "INC ou EXC : couper les notes en parts égales", d: "Appuie sur Lecture : quartiles, percentiles, et la différence entre INC et EXC.",
    sheet: { cols: { A: 70, B: 58, C: 52, D: 18, E: 92, F: 70 }, hdr: 1, rows: [["Étudiant", "Groupe", "Note"]].concat(N.map((v, i) => ["E" + (i + 1), G[i], v])),
      cells: { E2: "<b>Q1 (INC)</b>", E3: "<b>Q3 (INC)</b>", E4: "<b>Q1 (EXC)</b>", E5: "<b>P90 (INC)</b>", E6: "<b>P90 (EXC)</b>" } },
    steps: [
      { s: `Les ${B("quartiles")} coupent les données triées en quatre parts égales. Ici, les dix notes, que l’on imagine rangées dans l’ordre.`, a: [["sel", "C2:C11"], ["note", "Triées : 6 · 8 · 9 · 11 · 12 · 12 · 13 · 14 · 15 · 17", "C2", "r"]] },
      { s: "QUARTILE.INC : la plage des notes, puis le numéro du quartile. 1 pour le premier quartile, la limite des 25 % les plus basses.", a: [["note", null], ["type", "F2", "=QUARTILE.INC(C2:C11, 1)", [["C2:C11", "C2:C11", 0], ["1", null, 1]]]] },
      { s: "Résultat : 9,5. Un quart des notes est en dessous. Excel interpole entre 9 et 11.", a: [["enter", "9,5"], ["note", "6 · 8 · <b>9 | 11</b> · 12 · …  →  9,5", "F2", "b"]] },
      { s: "Avec 3, le troisième quartile : 13,75. Le 2 donne la médiane, 0 le minimum et 4 le maximum.", a: [["note", null], ["type", "F3", "=QUARTILE.INC(C2:C11, 3)", [["C2:C11", "C2:C11", 0]]], ["enter", "13,75"], ["note", "0 = MIN · 1 = Q1 · 2 = médiane · 3 = Q3 · 4 = MAX", "F3", "b"]] },
      { s: `QUARTILE.EXC est la variante ${B("exclusive")} : le premier quartile vaut 8,75. Elle n’accepte que 1, 2 ou 3 ; 0 ou 4 donnent #NUM!.`, a: [["note", null], ["type", "F4", "=QUARTILE.EXC(C2:C11, 1)", [["C2:C11", "C2:C11", 0]]], ["enter", "8,75"]] },
      { s: "PERCENTILE.INC prend un pourcentage entre 0 et 1 : 0,9 pour le 90e percentile. Résultat 15,2 : 90 % des notes sont inférieures ou égales.", a: [["type", "F5", "=PERCENTILE.INC(C2:C11, 0.9)", [["C2:C11", "C2:C11", 0], ["0.9", null, 1]]], ["enter", "15,2"]] },
      { s: "PERCENTILE.EXC donne 16,8 : 0 et 1 sont exclus, et une valeur de k trop proche des bords renvoie #NUM!.", a: [["type", "F6", "=PERCENTILE.EXC(C2:C11, 0.9)", [["C2:C11", "C2:C11", 0], ["0.9", null, 1]]], ["enter", "16,8"], ["mark", ["F2", "F4"], "hit"], ["note", "INC et EXC : même idée,<br>résultats un peu différents", "F4", "r"]] }
    ] });

  /* ---- Block 4 : graphiques ---- */
  const REG = { labels: ["Nord", "Sud", "Est"], values: [730, 670, 350] };
  add({ id: "chart", t: "Graphiques", sub: "Column, Pie, Line, Histogram, Pareto : lequel choisir", d: "Appuie sur Lecture : insérer un graphique et choisir le bon type.",
    sheet: { cols: { A: 62, B: 58, C: 18, D: 50, E: 50 }, rows: [["<b>Région</b>", "<b>Ventes</b>", "", "<b>Mois</b>", "<b>CA</b>"], ["Nord", "730", "", "Jan", "100"], ["Sud", "670", "", "Fév", "120"], ["Est", "350", "", "Mar", "115"], ["", "", "", "Avr", "140"], ["", "", "", "Mai", "150"], ["", "", "", "Juin", "170"]] },
    steps: [
      { s: "Pour faire un graphique, on sélectionne les données, titres compris, puis onglet Insert, Charts.", a: [["sel", "A1:B4"], ["cur", ".xv-tabs [data-t=\"Insert\"]"], ["click"], ["tab", "Insert"], ["press", ".xv-b[data-b=\"Charts\"]"], ["menu", ".xv-b[data-b=\"Charts\"]", ["Column", "Bar", "Line", "Pie", "Histogram", "Pareto"]], ["pick", "Column"], ["hide"]] },
      { s: `${B("Column")}, ou Bar à l’horizontale : pour ${B("comparer des catégories")}. Ici, les ventes par région.`, a: [["chart", Object.assign({ type: "col", title: "Ventes par région", step: 200, max: 800 }, REG)]] },
      { s: `${B("Pie")}, le camembert : la ${B("part de chaque élément dans un total")}. Une seule série de données. On change avec Change Chart Type.`, a: [["chart", Object.assign({ type: "pie", title: "Part des ventes" }, REG)]] },
      { s: `${B("Line")} : une ${B("évolution dans le temps")}, ici le chiffre d’affaires par mois.`, a: [["chart", null], ["sel", "D1:E7"], ["chart", { type: "line", title: "CA par mois", labels: ["Jan", "Fév", "Mar", "Avr", "Mai", "Juin"], values: [100, 120, 115, 140, 150, 170], max: 200, step: 50 }]] },
      { s: `On peut ajouter une ${B("Trendline")}, une courbe de tendance : Excel affiche son équation et le R², qui mesure si les points suivent bien la droite.`, a: [["chart", { type: "line", title: "CA par mois", labels: ["Jan", "Fév", "Mar", "Avr", "Mai", "Juin"], values: [100, 120, 115, 140, 150, 170], max: 200, step: 50, trend: 1 }]] },
      { s: `${B("Histogram")} : la ${B("distribution")} d’une liste, par exemple les notes. Dans Format Axis, Bin width règle la largeur des classes.`, a: [["chart", { type: "hist", title: "Notes (classes de 3 points)", labels: ["[6 ; 9]", "]9 ; 12]", "]12 ; 15]", "]15 ; 18]"], values: [3, 3, 3, 1], max: 4, step: 1 }], ["note", "Format Axis ▸ <b>Bin width</b> = 3", ".xv-chart", "l"]] },
      { s: `${B("Pareto")} : des barres triées de la plus grande à la plus petite, avec une courbe du ${B("pourcentage cumulé")}.`, a: [["note", null], ["sel", "A1:B4"], ["chart", Object.assign({ type: "col", title: "Pareto des ventes", step: 200, max: 1750, cum: 1 }, REG)]] }
    ] });

  /* ---- Block 5 : import .csv ---- */
  const CSVTXT = (acc) => `<div class="xv-mono">${acc ? "Région" : "RÃ©gion"}  Produit  Montant\nNord    Stylos   120\nSud     Cahiers  340\nNord    Cahiers  200\nEst     Stylos    90</div>`;
  add({ id: "csv", t: "Importer un .csv", sub: "Data ▸ From Text/CSV, puis enregistrer en .xlsx", d: "Appuie sur Lecture : importer un fichier texte et le garder en classeur Excel.",
    sheet: { cols: { A: 80, B: 90, C: 80 } },
    steps: [
      { s: "Un fichier .csv ou .txt contient des données en texte, séparées par des virgules, des points-virgules ou des tabulations.", a: [["dlg", { t: "ventes.csv - Bloc-notes", w: 300, x: 210, y: 140, b: [], f: [{ t: "msg", l: "<div class=\"xv-mono\">Région;Produit;Montant\nNord;Stylos;120\nSud;Cahiers;340\nNord;Cahiers;200\nEst;Stylos;90</div>" }] }]] },
      { s: `Pour l’importer : onglet ${B("Data")}, From Text/CSV, puis on choisit le fichier.`, a: [["dlg", null], ["cur", ".xv-tabs [data-t=\"Data\"]"], ["click"], ["tab", "Data"], ["press", ".xv-b[data-b=\"From Text/CSV\"]"],
        ["dlg", { t: "Import Data", w: 300, x: 210, y: 130, b: ["Import", "Cancel"], f: [{ t: "list", l: "Téléchargements", v: ["budget.xlsx", "ventes.csv", "notes.txt"], h: 64 }] }], ["listsel", 0, 1], ["btn", "Import"]] },
      { s: `Excel montre un aperçu. ${B("File Origin")}, c’est l’encodage : si les accents s’affichent mal, on choisit 65001, Unicode UTF-8.`, a: [["dlg", { t: "ventes.csv", w: 420, x: 150, y: 124, b: ["Load", "Transform Data", "Cancel"], f: [{ l: "File Origin", v: "1252: Western European", lw: 128 }, { l: "Delimiter", v: "Semicolon", lw: 128 }, { l: "Data Type Detection", v: "Based on first 200 rows", lw: 128 }, { t: "msg", l: CSVTXT(0) }] }], ["wait", 900], ["fill", 0, "65001: Unicode (UTF-8)"], ["dlgmsg", 3, CSVTXT(1)]] },
      { s: `${B("Delimiter")} : le séparateur des colonnes. Ici le point-virgule, Semicolon. Excel devine aussi le type de chaque colonne.`, a: [["fill", 1, "Semicolon"]] },
      { s: `${B("Load")} place les données dans une feuille. ${B("Transform Data")} ouvre d’abord Power Query, pour les nettoyer.`, a: [["btn", "Load"], ["dlg", null], ["cells", { A1: "<b>Région</b>", B1: "<b>Produit</b>", C1: "<b>Montant</b>", A2: "Nord", B2: "Stylos", C2: "120", A3: "Sud", B3: "Cahiers", C3: "340", A4: "Nord", B4: "Cahiers", C4: "200", A5: "Est", B5: "Stylos", C5: "90" }, 45], ["sel", "A1:C5"]] },
      { s: `Dernière étape : File, Save As, et on choisit ${B("Excel Workbook, .xlsx")}. En restant en .csv, on perd les formules, la mise en forme et les autres feuilles.`, a: [["dlg", { t: "Save As", w: 380, x: 300, y: 150, b: ["Save", "Cancel"], f: [{ l: "File name:", v: "ventes", lw: 92 }, { l: "Save as type:", v: "CSV UTF-8 (Comma delimited) (*.csv)", lw: 92 }] }], ["wait", 500], ["fill", 1, "Excel Workbook (*.xlsx)"], ["btn", "Save"], ["dlg", null], ["file", "ventes.xlsx"]] }
    ] });

  const BY_FICHE = { xl1: ["xlookup"], xl2: ["if", "pivot"], xl3: ["dollar", "countif", "sumifs", "sumproduct", "ifand", "nested"], xl4: ["frequency", "quartile", "chart"], xl5: ["goalseek", "solver", "csv"] };
  window.XLV = { place, VIDEOS, BY_FICHE };
})();
