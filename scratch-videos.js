/* Vidéos explicatives du cours Computing Logic (Scratch) : une par chapitre.
   Même lecteur, même menu et même voix que les vidéos Excel (xl-videos.js, à charger avant) ;
   seule la scène change : un éditeur à blocs simplifié, qui EXÉCUTE vraiment les scripts affichés
   (petit interpréteur plus bas), pour que le résultat à l'écran soit toujours celui des blocs.
   Éditeur et personnages dessinés pour Admifreeble (ni logo ni mascotte de Scratch).
   Scénarios en bas du fichier ; la liste par chapitre dans BY_FICHE. */
(function () {
  "use strict";
  if (!window.XLV) return;
  const SW = 720, SH = 405, TOP = 44, CATW = 48, PALW = 132, WX = CATW + PALW, RX = 474;   // géométrie de la scène
  const STX = 477, STY = 68;                                                          // scène 480 × 360 affichée à moitié (240 × 180)
  const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  const COL = { motion: "#2C6BC9", looks: "#7A4CC4", sound: "#B5459B", events: "#B98200", control: "#CF6A12", sensing: "#1E8598", operators: "#2E8A57", variables: "#BF4A24", myblocks: "#C93F66" };   // nuances propres à Admifreeble, mêmes familles que dans le cours (Motion bleu, Looks violet…)
  const CATS = [["motion", "Motion"], ["looks", "Looks"], ["sound", "Sound"], ["events", "Events"], ["control", "Control"], ["sensing", "Sensing"], ["operators", "Operators"], ["variables", "Variables"], ["myblocks", "My Blocks"]];
  const FLAG = '<svg class="sv-fl" viewBox="0 0 14 14"><path d="M2.5 1v12" stroke="#2E7D43" stroke-width="1.8" stroke-linecap="round"/><path d="M3 2c3-1.6 5 1.6 9 0v6c-4 1.6-6-1.6-9 0z" fill="#3FBC4E"/></svg>';

  /* ---------- Blocs : c = catégorie, t = texte (%0, %1… = entrées), k = type d'entrée (n valeur, d menu, b condition), d = valeurs par défaut ---------- */
  const OPS = {
    move: { c: "motion", t: "move %0 steps", k: "n", d: [10] }, turn: { c: "motion", t: "turn ↻ %0 degrees", k: "n", d: [15] },
    goto: { c: "motion", t: "go to x: %0 y: %1", k: "nn", d: [0, 0] }, glide: { c: "motion", t: "glide %0 secs to x: %1 y: %2", k: "nnn", d: [1, 0, 0] },
    dir: { c: "motion", t: "point in direction %0", k: "n", d: [90] }, chx: { c: "motion", t: "change x by %0", k: "n", d: [10] }, chy: { c: "motion", t: "change y by %0", k: "n", d: [10] },
    bounce: { c: "motion", t: "if on edge, bounce", k: "", d: [] }, rot: { c: "motion", t: "set rotation style %0", k: "d", d: ["left-right"] },
    xpos: { c: "motion", t: "x position", k: "", d: [], r: 1 }, ypos: { c: "motion", t: "y position", k: "", d: [], r: 1 },
    sayfor: { c: "looks", t: "say %0 for %1 seconds", k: "nn", d: ["Hello!", 2] }, say: { c: "looks", t: "say %0", k: "n", d: ["Hello!"] },
    thinkfor: { c: "looks", t: "think %0 for %1 seconds", k: "nn", d: ["Hmm…", 2] }, think: { c: "looks", t: "think %0", k: "n", d: ["Hmm…"] },
    costume: { c: "looks", t: "switch costume to %0", k: "d", d: ["costume1"] }, next: { c: "looks", t: "next costume", k: "", d: [] }, backdrop: { c: "looks", t: "switch backdrop to %0", k: "d", d: ["Night"] },
    chsize: { c: "looks", t: "change size by %0", k: "n", d: [10] }, size: { c: "looks", t: "set size to %0 %", k: "n", d: [100] }, show: { c: "looks", t: "show", k: "", d: [] }, hide: { c: "looks", t: "hide", k: "", d: [] },
    soundw: { c: "sound", t: "play sound %0 until done", k: "d", d: ["Bip"] }, sound: { c: "sound", t: "start sound %0", k: "d", d: ["Bip"] }, vol: { c: "sound", t: "change volume by %0", k: "n", d: [-10] },
    flag: { c: "events", t: "when ⚑ clicked", k: "", d: [], h: 1 }, key: { c: "events", t: "when %0 key pressed", k: "d", d: ["space"], h: 1 }, clicked: { c: "events", t: "when this sprite clicked", k: "", d: [], h: 1 },
    recv: { c: "events", t: "when I receive %0", k: "d", d: ["message1"], h: 1 }, bcast: { c: "events", t: "broadcast %0", k: "d", d: ["message1"] },
    wait: { c: "control", t: "wait %0 seconds", k: "n", d: [1] }, repeat: { c: "control", t: "repeat %0", k: "n", d: [10], b: 1 }, forever: { c: "control", t: "forever", k: "", d: [], b: 1 },
    if: { c: "control", t: "if %0 then", k: "b", d: [null], b: 1 }, ifelse: { c: "control", t: "if %0 then", k: "b", d: [null], b: 2 }, until: { c: "control", t: "repeat until %0", k: "b", d: [null], b: 1 },
    cstart: { c: "control", t: "when I start as a clone", k: "", d: [], h: 1 }, clone: { c: "control", t: "create clone of %0", k: "d", d: ["myself"] }, cdel: { c: "control", t: "delete this clone", k: "", d: [] },
    ask: { c: "sensing", t: "ask %0 and wait", k: "n", d: ["What’s your name?"] }, answer: { c: "sensing", t: "answer", k: "", d: [], r: 1 },
    add: { c: "operators", t: "%0 + %1", k: "nn", d: ["", ""], r: 1 }, sub: { c: "operators", t: "%0 − %1", k: "nn", d: ["", ""], r: 1 }, rnd: { c: "operators", t: "pick random %0 to %1", k: "nn", d: [1, 10], r: 1 },
    gt: { c: "operators", t: "%0 > %1", k: "nn", d: ["", 50], r: 2 }, lt: { c: "operators", t: "%0 < %1", k: "nn", d: ["", 50], r: 2 }, eq: { c: "operators", t: "%0 = %1", k: "nn", d: ["", 50], r: 2 },
    join: { c: "operators", t: "join %0 %1", k: "nn", d: ["apple ", "banana"], r: 1 },
    v: { c: "variables", t: "%v", k: "", d: [], r: 1 }, setv: { c: "variables", t: "set %0 to %1", k: "dn", d: ["Score", 0] }, chv: { c: "variables", t: "change %0 by %1", k: "dn", d: ["Score", 1] },
    def: { c: "myblocks", t: "define %v", k: "", d: [], h: 1 }, call: { c: "myblocks", t: "%v", k: "", d: [] }, par: { c: "myblocks", t: "%v", k: "", d: [], r: 1 }
  };
  const PAL = {
    motion: ["move", "turn", "goto", "glide", "dir", "chx", "chy", "bounce", "rot", "xpos", "ypos"], looks: ["sayfor", "say", "thinkfor", "think", "costume", "next", "backdrop", "chsize", "size", "show", "hide"],
    sound: ["soundw", "sound", "vol"], events: ["flag", "key", "clicked", "recv", "bcast"], control: ["wait", "repeat", "forever", "if", "ifelse", "until", "cstart", "clone", "cdel"],
    sensing: ["ask", "answer"], operators: ["add", "sub", "rnd", "gt", "lt", "eq", "join"], variables: [], myblocks: []
  };

  /* ---------- Personnages et décors (dessins originaux) ---------- */
  const ART = {
    robot: c => `<svg viewBox="0 0 60 60"><g stroke="#1F3A4D" stroke-width="2" stroke-linejoin="round" stroke-linecap="round">
<path d="M27 11V5" fill="none"/><circle cx="27" cy="4.5" r="2.6" fill="#F2B632"/>
${c ? '<path d="M24 45l-8 9h8M34 45l7 8h7" fill="none" stroke-width="4"/>' : '<path d="M25 45v10h7M35 45v10h7" fill="none" stroke-width="4"/>'}
<rect x="18" y="29" width="23" height="18" rx="5" fill="#E8674A"/><rect x="13" y="11" width="33" height="20" rx="8" fill="#35A79C"/>
<rect x="27" y="15" width="19" height="11" rx="5" fill="#fff"/><circle cx="39" cy="20.5" r="2.6" fill="#1F3A4D" stroke="none"/>
<path d="${c ? "M28 35l12 4" : "M28 35l5 8"}" fill="none" stroke-width="4"/></g></svg>`,
    star: c => `<svg viewBox="0 0 60 60"><path d="M30 6l7 16 17 1.500-13 11.500 4 17L30 43 15 52l4-17L6 23.500 23 22z" fill="${c ? "#F58A3C" : "#F7C531"}" stroke="#8A5A00" stroke-width="2.500" stroke-linejoin="round"/><circle cx="25" cy="28" r="2.200" fill="#4A3200"/><circle cx="35" cy="28" r="2.200" fill="#4A3200"/><path d="M26 34q4 4 8 0" fill="none" stroke="#4A3200" stroke-width="2" stroke-linecap="round"/></svg>`,
    ball: () => `<svg viewBox="0 0 60 60"><circle cx="30" cy="30" r="20" fill="#D8433B" stroke="#7A1E19" stroke-width="2.500"/><path d="M12 24q18 12 36 0M13 39q17-9 34 0" fill="none" stroke="#fff" stroke-width="3"/></svg>`,
    fish: () => `<svg viewBox="0 0 60 60"><path d="M14 30L4 20v20z" fill="#2F78C4" stroke="#173F69" stroke-width="2" stroke-linejoin="round"/><ellipse cx="32" cy="30" rx="20" ry="13" fill="#4E9BE6" stroke="#173F69" stroke-width="2"/><circle cx="43" cy="27" r="2.500" fill="#173F69"/></svg>`
  };
  const BACK = {
    blank: "", Night: '<svg viewBox="0 0 240 180" preserveAspectRatio="none"><rect width="240" height="180" fill="#22315E"/><circle cx="195" cy="36" r="15" fill="#F6E7A8"/><g fill="#fff"><circle cx="30" cy="30" r="1.500"/><circle cx="72" cy="52" r="1.200"/><circle cx="118" cy="24" r="1.500"/><circle cx="150" cy="62" r="1.200"/><circle cx="48" cy="82" r="1.200"/></g><path d="M0 140q60-34 120-6t120-10v56H0z" fill="#31508A"/><path d="M0 156q70-18 130 0t110-6v30H0z" fill="#1B2748"/></svg>',
    Meadow: '<svg viewBox="0 0 240 180" preserveAspectRatio="none"><rect width="240" height="180" fill="#BFE6F7"/><circle cx="34" cy="32" r="14" fill="#FFD95A"/><path d="M0 120q60-30 130-4t110-12v76H0z" fill="#8FCB6B"/><path d="M0 146q80-18 240 0v34H0z" fill="#6DB24F"/></svg>'
  };

  /* ---------- Prononciation : les mots anglais des blocs écrits pour une voix française ---------- */
  const PH = [
    [/Computing Logic/g, "Compiouting Lodjic"], [/My Blocks/g, "Maï Blox"], [/Make a Variable/g, "Méïke a Vériabeul"], [/Make a Block/g, "Méïke a Blok"], [/Choose a Sprite/g, "Tchouze a Spraïte"],
    [/Choose a Backdrop/g, "Tchouze a Bacdrope"], [/Show/g, "Chô"], [/\bsprites?\b/gi, "spraïte"], [/\bbackdrops?\b/gi, "bacdrope"], [/\bMotion\b/g, "Môchonne"], [/\bLooks\b/g, "Louks"], [/\bSound\b/g, "Saounde"],
    [/\bEvents?\b/g, "Ivènte"], [/\bControl\b/g, "Conntrôle"], [/\bSensing\b/g, "Sènnsinng"], [/\bOperators\b/g, "Opéréïteurz"], [/\bVariables\b(?= \(|<)/g, "Vériabeulz"],
    [/when I start as a clone/g, "ouènn aï starte az a clone"], [/create clone of myself/g, "criéïte clone of maïsself"], [/delete this clone/g, "dilite zisse clone"], [/when I receive/g, "ouènn aï rissive"], [/broadcast/g, "brôdcaste"],
    [/when this sprite clicked|when this spraïte clicked/g, "ouènn zisse spraïte clict"], [/when right arrow key pressed/g, "ouènn raïte arrô ki preste"], [/when green flag clicked/g, "ouènn grine flague clict"],
    [/play sound until done/g, "pléï saounde eunntil deunne"], [/start sound/g, "starte saounde"], [/next costume/g, "nexte costioume"], [/if on edge, bounce/g, "if onn èdje, baounce"],
    [/set rotation style/g, "sète rotéïchonne staïle"], [/left-right/g, "lèfte-raïte"], [/all around/g, "ol araounde"], [/don’t rotate/g, "donnte rotéïte"], [/point in direction/g, "poïnte inne dairèkchonne"],
    [/repeat until/g, "ripite eunntil"], [/\brepeat\b/g, "ripite"], [/\bforever\b/g, "forèveur"], [/if then else/g, "if zènn else"], [/if then/g, "if zènn"], [/\belse\b/g, "else"],
    [/ask and wait/g, "aske ande ouéïte"], [/\banswer\b/g, "annsseur"], [/\bjoin\b/g, "djoïne"], [/\bwait\b/g, "ouéïte"], [/\bglide\b/g, "glaïde"], [/move 10 steps/g, "mouve dix steps"], [/\bmove\b/g, "mouve"],
    [/say for/g, "séï for"], [/\bsay\b/g, "séï"], [/\bthink\b/g, "sinnk"], [/\bhide\b/g, "haïde"], [/\bset\b/g, "sète"], [/change y by/g, "tchéinnje i grec baï"], [/change x by/g, "tchéinnje x baï"], [/\bchange\b(?= ajoute|,| en| par)/g, "tchéinnje"],
    [/\bdefine\b/g, "difaïne"], [/\bDestroy\b/g, "Distroï"], [/\bForward\b/g, "Forouorde"], [/\bReverse\b/g, "Riveursse"], [/\bpath\b/g, "passe"], [/\bScore\b/g, "Score"], [/game over/gi, "guéïme oveur"],
    [/\by\b(?= (−|\d|va|position|diminue|descend))/g, "i grec"], [/−\s?(?=\d)/g, "moins "], [/ \+ /g, " plus "], [/×/g, " fois "], [/ > /g, " supérieur à "], [/ < /g, " inférieur à "], [/ = /g, " égale "], [/…/g, "."], [/[«»"“”]/g, ""]
  ];

  /* ---------- CSS ---------- */
  const CSS = `
.xlv-scr{--c-excel:var(--c-scratch,#B8641A);--c-excel-soft:var(--c-scratch-soft,#FAEBDD)}
.xlv-scr>summary .xlv-ic,.xlv-scr .xlv-ctl button.pri{color:var(--accent-ink,#fff)}
.sv{position:absolute;left:0;top:0;width:${SW}px;height:${SH}px;transform-origin:0 0;background:#FBFAF8;color:#2B3440;font-family:"IBM Plex Sans",system-ui,sans-serif;font-size:12px;line-height:1.2;overflow:hidden;-webkit-font-smoothing:antialiased;text-align:left}
.sv *{box-sizing:border-box}.sv.fast *{transition:none!important;animation:none!important}
.sv svg{display:block}
.sv-bar{position:absolute;left:0;top:0;width:100%;height:20px;background:#8F4A10;color:#fff;font-size:11px;display:flex;align-items:center;justify-content:center;font-weight:500}
.sv-tabs{position:absolute;left:0;top:20px;width:100%;height:24px;background:#F1ECE6;border-bottom:1px solid #DED5CA;display:flex;gap:3px;padding:3px 0 0 6px}
.sv-tabs span{padding:4px 13px 0;font-size:11.5px;border-radius:6px 6px 0 0;color:#6A6257}
.sv-tabs span.on{background:#fff;color:#8F4A10;font-weight:600;box-shadow:0 0 0 1px #DED5CA}
.sv-cats{position:absolute;left:0;top:${TOP}px;bottom:0;width:${CATW}px;background:#fff;border-right:1px solid #E6DFD6}
.sv-cats div{height:37px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;font-size:8.5px;color:#4D5560}
.sv-cats i{width:14px;height:14px;border-radius:5px}
.sv-cats .on{background:#F6EDE2;font-weight:600}
.sv-pal{position:absolute;left:${CATW}px;top:${TOP}px;bottom:0;width:${PALW}px;background:#F8F5F1;border-right:1px solid #E6DFD6;padding:7px 0 0 7px;overflow:hidden}
.sv-pal h6{margin:0 0 6px;font:600 11px/1.2 "IBM Plex Sans",system-ui,sans-serif;color:#2B3440;letter-spacing:0;text-transform:none}
.sv-pal .it{margin-bottom:7px;width:max-content}
.sv-pal .sv-b,.sv-pal .it>.sv-r{font-size:9.5px;line-height:17px}
.sv-mk{display:inline-block;border:1px solid #CFC6BA;background:#fff;border-radius:5px;padding:4px 8px;font-size:10px;margin-bottom:8px}
.sv-mk.hot{background:#F6E3CE}
.sv-ws{position:absolute;left:${WX}px;top:${TOP}px;bottom:0;width:${RX - WX}px;overflow:hidden;background:#FDFCFB radial-gradient(#E4DDD3 1px,transparent 1.2px) 0 0/18px 18px}
.sv-scr{position:absolute;display:flex;flex-direction:column;align-items:flex-start}
.sv-b{position:relative;display:flex;align-items:center;gap:4px;white-space:nowrap;color:#fff;font-weight:600;font-size:12px;line-height:17px;padding:3px 10px 3px 9px;border-radius:8px;border:0;margin-top:3px;width:max-content;background:var(--c);transition:filter .12s,box-shadow .12s}
.sv-b+.sv-b:before,.sv-cb+.sv-b:before,.sv-b+.sv-cb>.cc:before{content:"";position:absolute;left:12px;top:-5px;width:3px;height:5px;background:#8B7F70;border-radius:2px}
.sv-b.hat{border-radius:15px 15px 8px 8px;padding-top:6px}
.sv .in{background:#fff;color:#3D4654;border-radius:9px;min-width:20px;min-height:17px;padding:0 7px;font-weight:500;text-align:center;white-space:pre}
.sv .dd{background:rgba(0,0,0,.17);border-radius:4px;padding:0 6px;font-weight:500}
.sv .dd:after{content:" ▾";font-size:.8em}
.sv .bo{background:rgba(0,0,0,.22);width:34px;height:16px;clip-path:polygon(8px 0,calc(100% - 8px) 0,100% 50%,calc(100% - 8px) 100%,8px 100%,0 50%)}
.sv-b .in.foc{box-shadow:0 0 0 2px #17202B}
.sv-r{display:inline-flex;align-items:center;gap:4px;background:var(--c);color:#fff;border-radius:11px;padding:1px 7px;box-shadow:inset 0 0 0 1px rgba(0,0,0,.22);font-weight:600}
.sv-r.hex{border-radius:0;box-shadow:none;padding:2px 13px;clip-path:polygon(9px 0,calc(100% - 9px) 0,100% 50%,calc(100% - 9px) 100%,9px 100%,0 50%);filter:brightness(.97)}
.sv-fl{display:inline-block!important;width:1.15em;height:1.15em;vertical-align:-.2em;background:#fff;border-radius:4px;padding:1px}
.sv-in{border-left:6px solid var(--c);min-height:17px;display:flex;flex-direction:column;align-items:flex-start;padding:0 0 3px 7px}
.sv-ft{width:74px;height:7px;background:var(--c);border-radius:0 5px 5px 6px}
.sv-b.cc{border-bottom-left-radius:0}.sv-b.mid{border-radius:0 8px 8px 0;margin-top:0}.sv-b.mid:before{display:none}
.sv .run{box-shadow:0 0 0 3px #FFE27A,0 0 12px 3px #FFD23F;z-index:3}
.sv .hid{opacity:0}
.sv-ctl{position:absolute;left:${RX}px;top:${TOP}px;right:0;height:${STY - TOP}px;background:#F1ECE6;border-left:1px solid #E0D8CD;display:flex;align-items:center;gap:8px;padding-left:8px}
.sv-go,.sv-stop{width:20px;height:20px;border-radius:5px;display:grid;place-items:center}
.sv-go svg{width:15px;height:15px;padding:0;background:none}.sv-go.hot{background:#CFEBD4}
.sv-stop:before{content:"";width:12px;height:12px;border-radius:4px;background:#D9544D}
.sv-side{position:absolute;left:${RX}px;top:${STY}px;right:0;bottom:0;background:#F1ECE6;border-left:1px solid #E0D8CD}
.sv-st{position:absolute;left:${STX}px;top:${STY}px;width:240px;height:180px;background:#fff;border-radius:6px;box-shadow:0 0 0 1px #D8CFC3;overflow:hidden}
.sv-bg{position:absolute;inset:0}.sv-bg svg{width:100%;height:100%}
.sv-ax{position:absolute;inset:0;font-size:9px;color:#5B6470;font-weight:600;animation:svin .3s}
.sv-ax:before{content:"";position:absolute;left:0;right:0;top:90px;border-top:1px dashed #7C8794}.sv-ax:after{content:"";position:absolute;top:0;bottom:0;left:120px;border-left:1px dashed #7C8794}
.sv-ax b{position:absolute;background:#fff;padding:1px 3px;border-radius:3px;font-weight:600;z-index:1}
.sv-sp{position:absolute;left:0;top:0;width:46px;height:46px;margin:-23px 0 0 -23px;transition:transform .3s linear,opacity .2s}
.sv-sp>div{width:100%;height:100%;transition:transform .25s}
.sv-sp.cl svg{filter:hue-rotate(40deg)}
.sv-bub{position:absolute;background:#fff;border:1.5px solid #B9C0C9;border-radius:9px;padding:4px 8px;font-size:11px;font-weight:500;max-width:150px;z-index:8;animation:svin .2s;color:#2B3440;transition:left .3s linear,top .3s linear}
.sv-bub:after{content:"";position:absolute;left:12px;bottom:-5px;width:7px;height:7px;background:#fff;border:solid #B9C0C9;border-width:0 1.5px 1.5px 0;transform:rotate(45deg)}
.sv-bub.th:after{border-radius:50%;border-width:1.5px;bottom:-8px;transform:none}
.sv-mon{position:absolute;left:6px;top:6px;display:flex;flex-direction:column;gap:4px;z-index:7}
.sv-mon div{background:#EDF0F4;border:1px solid #C6CDD6;border-radius:5px;padding:2px 4px 2px 7px;font-size:10.5px;font-weight:600;display:flex;gap:6px;align-items:center;width:max-content}
.sv-mon b{background:${COL.variables};color:#fff;border-radius:4px;padding:1px 7px;min-width:26px;text-align:center}
.sv-mon b.fl{animation:svpop .35s}
@keyframes svpop{40%{transform:scale(1.35)}}
@keyframes svin{from{opacity:0;transform:scale(.94)}to{opacity:1}}
.sv-ask{position:absolute;left:6px;right:6px;bottom:6px;background:#fff;border:1.5px solid ${COL.sensing};border-radius:8px;height:27px;padding:5px 9px;font-size:12px;z-index:9;animation:svin .2s}
.sv-ask:after{content:"✓";position:absolute;right:5px;top:3px;width:18px;height:18px;border-radius:50%;background:${COL.sensing};color:#fff;font-size:11px;display:grid;place-items:center}
.sv-inf{position:absolute;left:${STX}px;top:254px;width:240px;background:#fff;border-radius:6px;box-shadow:0 0 0 1px #D8CFC3;padding:6px 7px;font-size:10px;display:grid;grid-template-columns:1.5fr 1fr 1fr;gap:5px 6px;transition:box-shadow .2s}
.sv-inf span{display:flex;align-items:center;gap:4px;color:#6A6257;white-space:nowrap}
.sv-inf b{flex:1;border:1px solid #D5CCC0;border-radius:8px;padding:1px 6px;font-weight:600;color:#2B3440;min-width:0;overflow:hidden}
.sv-inf.hot{box-shadow:0 0 0 2.5px #B8641A}
.sv-ths{position:absolute;left:${STX}px;top:309px;width:180px;bottom:6px;display:flex;gap:6px;align-content:flex-start;padding-top:3px}
.sv-th{width:52px;height:56px;border-radius:7px;background:#fff;box-shadow:0 0 0 1px #D8CFC3;font-size:9px;text-align:center;padding-top:3px;animation:svin .25s}
.sv-th svg{width:34px;height:34px;margin:0 auto 1px}.sv-th.on{box-shadow:0 0 0 2px #B8641A}
.sv-stg{position:absolute;left:668px;top:312px;width:49px;height:56px;border-radius:7px;background:#fff;box-shadow:0 0 0 1px #D8CFC3;font-size:9px;text-align:center;padding-top:3px}
.sv-stg div{width:40px;height:30px;margin:0 auto 4px;border:1px solid #D8CFC3;border-radius:3px;overflow:hidden}.sv-stg svg{width:100%;height:100%}
.sv-btn{position:absolute;bottom:6px;height:20px;border-radius:10px;background:#8F4A10;color:#fff;font-size:10px;font-weight:600;padding:4px 10px;white-space:nowrap}
.sv-btn.hot,.sv-ok.hot{filter:brightness(1.25)}
.sv-cos{position:absolute;left:0;top:${TOP}px;bottom:0;width:${RX}px;background:#FBFAF8;display:none;z-index:4}.sv.cost .sv-cos{display:block}
.sv-cos .l{position:absolute;left:0;top:0;bottom:0;width:92px;background:#fff;border-right:1px solid #E6DFD6;padding:8px}
.sv-cos .c{border-radius:8px;box-shadow:0 0 0 1px #D8CFC3;text-align:center;font-size:10px;padding:4px 0;margin-bottom:8px}.sv-cos .c.on{box-shadow:0 0 0 2px #B8641A}
.sv-cos .c svg{width:46px;height:46px;margin:0 auto}
.sv-cos .big{position:absolute;left:112px;top:20px;right:20px;bottom:20px;background:#fff;border-radius:10px;box-shadow:0 0 0 1px #E0D8CD;display:grid;place-items:center}.sv-cos .big svg{width:200px;height:200px}
.sv-lib{position:absolute;left:60px;top:58px;width:400px;z-index:22;background:#fff;border-radius:10px;box-shadow:0 12px 34px rgba(0,0,0,.28);overflow:hidden;animation:svin .25s}
.sv-lib .h{background:#8F4A10;color:#fff;font-weight:600;text-align:center;padding:7px}
.sv-lib .g{display:flex;gap:12px;padding:16px;justify-content:center}
.sv-lib .g div{width:84px;border:1.5px solid #DED5CA;border-radius:9px;text-align:center;padding:8px 4px 6px;font-size:11px}.sv-lib .g div.hot{border-color:#B8641A;background:#FBF1E6}
.sv-lib .g svg{width:60px;height:52px;margin:0 auto 5px;border-radius:4px}
.sv-dlg .bd{padding:14px 18px}.sv-dlg .bd span{display:block;margin-bottom:5px}.sv-dlg .bd p{margin:0;border:1.5px solid #B8641A;border-radius:6px;height:27px;padding:5px 9px;font-size:13px;line-height:1.2}
.sv-dlg{left:120px;width:270px}.sv-ok{display:block;width:60px;margin:0 18px 14px auto;background:#8F4A10;color:#fff;border-radius:6px;text-align:center;padding:5px;font-weight:600}
.sv-ov{position:absolute;inset:0;pointer-events:none;z-index:30}
.sv-gh{position:absolute;z-index:35;transition:left .6s cubic-bezier(.4,.1,.2,1),top .6s cubic-bezier(.4,.1,.2,1);filter:drop-shadow(0 5px 7px rgba(0,0,0,.28))}
.sv-cur{position:absolute;left:330px;top:260px;width:18px;height:22px;z-index:40;transition:left .6s cubic-bezier(.4,.1,.2,1),top .6s cubic-bezier(.4,.1,.2,1);opacity:0}.sv-cur.on{opacity:1}
.sv-cur svg{width:18px;height:22px;filter:drop-shadow(0 1px 1px rgba(0,0,0,.3))}
.sv-rip{position:absolute;width:26px;height:26px;margin:-13px 0 0 -13px;border-radius:50%;border:2px solid #B8641A;animation:svrip .45s forwards}
@keyframes svrip{from{transform:scale(.3);opacity:1}to{transform:scale(1.4);opacity:0}}
.sv-note{position:absolute;max-width:230px;background:#17202B;color:#fff;font-size:12.5px;line-height:1.35;padding:7px 10px;border-radius:8px;box-shadow:0 4px 14px rgba(0,0,0,.18);animation:svin .3s}.sv-note b{color:#FFC98F}
.sv-key{position:absolute;left:327px;bottom:16px;transform:translateX(-50%);z-index:45;display:flex;gap:6px}
.sv-key kbd{font-family:inherit;font-size:15px;font-weight:600;min-width:38px;text-align:center;padding:6px 10px;border-radius:7px;background:#fff;border:1px solid #BDBDBD;box-shadow:0 3px 0 #BDBDBD;color:#222}
`;
  (function () { const st = document.createElement("style"); st.id = "sv-css"; st.textContent = CSS; document.head.appendChild(st); })();

  /* ---------- Dessin des blocs ---------- */
  const bodies = b => { const n = 1 + OPS[b[0]].k.length; return Array.from({ length: OPS[b[0]].b || 0 }, (_, i) => b[n + i] || (b[n + i] = [])); };
  function inner(b) {
    const o = OPS[b[0]];
    if (b[0] === "def") return `define ${esc(b[1])}` + (b[2] ? " " + rep(["par", b[2]]) : "");
    if (b[0] === "call") return esc(b[1]) + (b.length > 2 ? ` <span class="in" data-i="0">${esc(b[2])}</span>` : "");
    return esc(o.t).replace(/⚑/, FLAG).replace(/%v/, () => esc(b[1])).split(/(%\d)/).map(p => {
      const m = /^%(\d)$/.exec(p); if (!m) return p.trim() ? `<span>${p.trim()}</span>` : "";
      const i = +m[1], a = b[1 + i], k = o.k[i];
      if (Array.isArray(a)) return `<span data-i="${i}">${rep(a)}</span>`;
      return k === "b" ? `<span class="bo" data-i="${i}"></span>` : `<span class="${k === "d" ? "dd" : "in"}" data-i="${i}">${esc(a == null ? "" : String(a).replace(/^-(?=\d)/, "−"))}</span>`;
    }).join(" ");
  }
  const rep = b => `<span class="sv-r${OPS[b[0]].r === 2 ? " hex" : ""}" style="--c:${COL[OPS[b[0]].c]}">${inner(b)}</span>`;
  function blk(b, path) {
    const o = OPS[b[0]], st = `style="--c:${COL[o.c]}"`, p = path != null ? ` data-p="${path}"` : "";
    if (o.r) return rep(b);
    if (!o.b) return `<div class="sv-b st${o.h ? " hat" : ""}" ${st}${p}>${inner(b)}</div>`;
    const bs = bodies(b);
    return `<div class="sv-cb" ${st}><div class="sv-b cc"${p}>${inner(b)}</div>` + bs.map((l, i) => (i ? '<div class="sv-b mid">else</div>' : "") + `<div class="sv-in">${list(l, path != null ? path + "." + i + "." : null)}</div>`).join("") + '<div class="sv-ft"></div></div>';
  }
  const list = (l, pre) => l.map((b, i) => blk(b, pre == null ? null : pre + i)).join("");

  /* ---------- Scène + interpréteur ---------- */
  function Stage(host) {
    const S = { fast: false, token: 0 }, ABORT = { abort: 1 }, STOP = { stop: 1 };
    const root = document.createElement("div"); root.className = "sv"; host.appendChild(root);
    root.innerHTML = `<div class="sv-bar">Atelier à blocs</div><div class="sv-tabs"><span data-t="Code">Code</span><span data-t="Costumes">Costumes</span><span data-t="Sounds">Sounds</span></div>
<div class="sv-cats">${CATS.map(([k, n]) => `<div data-c="${k}"><i style="background:${COL[k]}"></i>${n}</div>`).join("")}</div><div class="sv-pal"></div><div class="sv-ws"></div><div class="sv-cos"></div>
<div class="sv-side"></div><div class="sv-ctl"><span class="sv-go">${FLAG}</span><span class="sv-stop"></span></div><div class="sv-st"><div class="sv-bg"></div><div class="sv-act"></div><div class="sv-mon"></div></div>
<div class="sv-inf"></div><div class="sv-ths"></div><div class="sv-stg"><div></div>Stage</div><span class="sv-btn" data-b="sprite" style="left:${STX}px">+ Choose a Sprite</span><span class="sv-btn" data-b="back" style="right:3px">+ Backdrop</span>
<div class="sv-ov"></div><div class="sv-cur"><svg viewBox="0 0 18 22"><path d="M2 1 L2 17 L6 13 L9 20 L12 19 L9 12 L15 12 Z" fill="#fff" stroke="#111" stroke-width="1.3" stroke-linejoin="round"/></svg></div>`;
    const $ = s => root.querySelector(s), ws = $(".sv-ws"), act = $(".sv-act"), ov = $(".sv-ov"), cur = $(".sv-cur"), st = $(".sv-st");
    S.root = root; S.ABORT = ABORT;
    const W = S.W = ms => {
      const tk = S.token; if (S.fast || !ms) return Promise.resolve();
      return new Promise((res, rej) => setTimeout(() => tk === S.token && root.isConnected ? res() : rej(ABORT), ms));
    };
    /* "@script/chemin#entrée" = un bloc ; "&Nom" = un sprite sur la scène ; "%Nom" = sa vignette ; sinon sélecteur CSS */
    function el(t) {
      if (typeof t !== "string") return t;
      if (t[0] === "@") { const m = /^@(\w+)(?:\/([\d.]+))?(?:#(\d))?$/.exec(t), s = ws.querySelector(`[data-s="${m[1]}"]`); if (!s || m[2] == null) return s; const b = s.querySelector(`[data-p="${m[2]}"]`); return b && m[3] != null ? b.querySelector(`[data-i="${m[3]}"]`) : b; }
      if (t[0] === "&") return (S.inst.find(i => i.n === t.slice(1)) || {}).el;
      if (t[0] === "%") return root.querySelector(`.sv-th[data-n="${t.slice(1)}"]`);
      return root.querySelector(t);
    }
    function rect(t) {
      if (t && typeof t === "object" && "x" in t) return t;
      const e = el(t); if (!e) return { x: 300, y: 190, w: 0, h: 0 };
      const R = root.getBoundingClientRect(), r = e.getBoundingClientRect(), k = R.width / SW || 1; return { x: (r.left - R.left) / k, y: (r.top - R.top) / k, w: r.width / k, h: r.height / k };
    }
    const me = () => S.inst.find(i => i.n === S.sel && !i.cl);
    const f1 = v => String(Math.round(v)).replace("-", "−");
    function info() {
      const i = me(); if (!i) return;
      $(".sv-inf").innerHTML = `<span>Sprite <b>${esc(i.n)}</b></span><span>x <b>${f1(i.x)}</b></span><span>y <b>${f1(i.y)}</b></span><span>Show <b>${i.vis ? "yes" : "no"}</b></span><span>Size <b>${f1(i.size)}</b></span><span>Dir. <b>${f1(i.dir)}</b></span>`;
    }
    function draw(i, ms) {
      i.el.style.transitionDuration = (ms == null ? 250 : ms) + "ms"; i.el.style.transform = `translate(${120 + i.x / 2}px,${90 - i.y / 2}px) scale(${i.size / 100})`; i.el.style.opacity = i.vis ? 1 : 0;
      const g = i.el.firstChild; g.style.transform = i.rot === "all around" ? `rotate(${i.dir - 90}deg)` : i.rot === "left-right" && i.dir < 0 ? "scaleX(-1)" : "none";
      if (i.bub) { if (!i.vis) bubble(i, null); else posB(i, ms); }
      if (i === me()) info();
    }
    function art(i) { i.el.firstChild.innerHTML = ART[i.k](i.cos); }
    function posB(i, ms) { const b = i.bub, h = b.offsetHeight, w = b.offsetWidth, x = 120 + i.x / 2, y = 90 - i.y / 2 - 22 * i.size / 100; b.style.transitionDuration = (ms || 0) + "ms"; b.style.left = Math.max(3, Math.min(237 - w, x + 2)) + "px"; b.style.top = Math.max(3, Math.min(177 - h, y - h - 3)) + "px"; }
    function bubble(i, txt, th) { if (i.bub) { i.bub.remove(); i.bub = null; } if (txt == null || txt === "" || !i.vis) return; const b = i.bub = document.createElement("div"); b.className = "sv-bub" + (th ? " th" : ""); b.textContent = txt; st.appendChild(b); posB(i, 0); }
    function mk(o, cl) {
      const i = Object.assign({ n: "Robot", k: "robot", x: 0, y: 0, dir: 90, size: 100, vis: true, cos: 0, rot: "all around" }, o, { cl: !!cl, bub: null });
      i.el = document.createElement("div"); i.el.className = "sv-sp" + (cl ? " cl" : ""); i.el.innerHTML = "<div></div>"; act.appendChild(i.el); S.inst.push(i); art(i); draw(i, 0); return i;
    }
    function thumbs() { $(".sv-ths").innerHTML = S.inst.filter(i => !i.cl).map(i => `<div class="sv-th${i.n === S.sel ? " on" : ""}" data-n="${esc(i.n)}">${ART[i.k](0)}${esc(i.n)}</div>`).join(""); info(); }
    function back(n) { S.back = n; $(".sv-bg").innerHTML = BACK[n] || ""; $(".sv-stg div").innerHTML = BACK[n] || ""; }
    function mons(hit) { $(".sv-mon").innerHTML = S.mon.map(n => `<div>${esc(n)} <b class="${n === hit ? "fl" : ""}">${esc(S.vars[n])}</b></div>`).join(""); }
    function palette(c) {
      S.cat = c; root.querySelectorAll(".sv-cats div").forEach(d => d.classList.toggle("on", d.dataset.c === c));
      let items = PAL[c].map(o => [o].concat(OPS[o].d)), h = "";
      if (c === "variables") { h = '<span class="sv-mk" data-mk="v">Make a Variable</span>'; const n = Object.keys(S.vars); items = n.map(v => ["v", v]); if (n.length) items.push(["setv", n[0], 0], ["chv", n[0], 1]); }
      if (c === "myblocks") { h = '<span class="sv-mk" data-mk="b">Make a Block</span>'; items = S.my.map(m => ["call", m[0]].concat(m[1] ? [""] : [])); }
      $(".sv-pal").innerHTML = `<h6>${CATS.find(x => x[0] === c)[1]}</h6>${h}` + items.map(b => `<div class="it" data-op="${b[0]}">${blk(b, null)}</div>`).join("");
    }
    function render() { ws.innerHTML = Object.entries(S.sc).filter(([, s]) => (s.sp || S.first) === S.sel).map(([id, s]) => `<div class="sv-scr" data-s="${id}" style="left:${s.x}px;top:${s.y}px">${list(s.b, "")}</div>`).join(""); }
    const clone = b => JSON.parse(JSON.stringify(b));
    const at = (l, p) => { const q = p.split(".").map(Number); let b = l[q[0]]; for (let i = 1; i < q.length; i += 2) b = bodies(b)[q[i]][q[i + 1]]; return b; };

    S.reset = v => {
      root.classList.add("fast"); root.classList.remove("cost"); ov.innerHTML = ""; act.innerHTML = ""; root.querySelectorAll(".sv-bub,.sv-ask,.sv-lib,.sv-ax,.sv-key,.sv-gh").forEach(e => e.remove());
      cur.classList.remove("on"); cur.style.left = "330px"; cur.style.top = "260px"; root.querySelectorAll(".hot").forEach(e => e.classList.remove("hot"));
      const c = v.sc || {}; S.inst = []; S.sc = clone(c.scripts || {}); S.vars = Object.assign({}, c.vars); S.mon = Object.keys(S.vars); S.my = []; S.ans = ""; S.rn = 0; S.pend = [];
      (c.sprites || [{}]).forEach(o => mk(o)); S.first = S.sel = S.inst[0].n; back(c.back || "blank"); mons(); thumbs(); palette(c.cat || "motion"); render(); tabs("Code");
    };
    function tabs(n) { root.querySelectorAll(".sv-tabs span").forEach(t => t.classList.toggle("on", t.dataset.t === n)); root.classList.toggle("cost", n === "Costumes"); if (n === "Costumes") costs(); }
    function costs() { const i = me(); $(".sv-cos").innerHTML = `<div class="l">${[0, 1].map(c => `<div class="c${i.cos === c ? " on" : ""}" data-k="${c}">${ART[i.k](c)}costume${c + 1}</div>`).join("")}</div><div class="big">${ART[i.k](i.cos)}</div>`; }

    /* --- valeurs --- */
    const num = v => { const n = parseFloat(String(v).replace("−", "-")); return isNaN(n) ? 0 : n; };
    const isN = v => String(v).trim() !== "" && !isNaN(Number(v));
    const RND = [.82, .14, .55, .95, .33, .68];
    function val(a, c) {
      if (!Array.isArray(a)) return a; const x = i => val(a[i], c);
      switch (a[0]) {
        case "add": return Math.round((num(x(1)) + num(x(2))) * 1e6) / 1e6; case "sub": return num(x(1)) - num(x(2));
        case "join": return String(x(1)) + String(x(2)); case "gt": return cmp(x(1), x(2)) > 0; case "lt": return cmp(x(1), x(2)) < 0; case "eq": return cmp(x(1), x(2)) === 0;
        case "rnd": { const p = num(x(1)), q = num(x(2)); return Math.round(p + (q - p) * RND[S.rn++ % RND.length]); }
        case "xpos": return Math.round(c.i.x); case "ypos": return Math.round(c.i.y); case "answer": return S.ans; case "v": return S.vars[a[1]]; case "par": return (c.loc || {})[a[1]];
      }
    }
    const cmp = (a, b) => isN(a) && isN(b) ? Number(a) - Number(b) : String(a).toLowerCase() < String(b).toLowerCase() ? -1 : String(a).toLowerCase() > String(b).toLowerCase() ? 1 : 0;

    /* --- exécution d'un bloc --- */
    async function seq(l, pre, c) { for (let k = 0; k < l.length; k++) await exec(l[k], pre + k, c); }
    async function exec(b, p, c) {
      const i = c.i, d = c.o.d || 320, e = c.o.quiet ? null : el(`@${c.s}/${p}`), a = k => val(b[k], c); if (i.dead) throw STOP;
      if (e) e.classList.add("run");
      try {
        switch (b[0]) {
          case "move": { const r = (90 - i.dir) * Math.PI / 180, n = num(a(1)); i.x = lim(i.x + n * Math.cos(r), 232); i.y = lim(i.y + n * Math.sin(r), 172); draw(i, d); await W(d); break; }
          case "turn": i.dir = norm(i.dir + num(a(1))); draw(i, d); await W(d); break;
          case "dir": i.dir = norm(num(a(1))); draw(i, d); await W(d); break;
          case "goto": i.x = num(a(1)); i.y = num(a(2)); draw(i, 0); await W(d); break;
          case "glide": { const t = num(a(1)) * 1000; i.x = num(a(2)); i.y = num(a(3)); draw(i, t); await W(t); break; }
          case "chx": i.x = lim(i.x + num(a(1)), 232); draw(i, d); await W(d); break;
          case "chy": i.y = lim(i.y + num(a(1)), 172); draw(i, d); await W(d); break;
          case "bounce": if (Math.abs(i.x) > 190) { i.dir = norm(i.x > 0 === i.dir > 0 ? -i.dir : i.dir); draw(i, 0); } await W(c.o.d ? d / 3 : 120); break;
          case "rot": i.rot = a(1); draw(i, d); await W(d); break;
          case "say": case "think": bubble(i, a(1), b[0] === "think"); await W(c.o.say || d); break;
          case "sayfor": case "thinkfor": bubble(i, a(1), b[0] === "thinkfor"); await W(num(a(2)) * 900); bubble(i, null); break;
          case "costume": i.cos = /2/.test(a(1)) ? 1 : 0; art(i); await W(d); break;
          case "next": i.cos = 1 - i.cos; art(i); await W(d); break;
          case "backdrop": back(a(1)); await W(d); break;
          case "chsize": i.size += num(a(1)); draw(i, d); await W(d); break; case "size": i.size = Math.max(5, num(a(1))); draw(i, d); await W(d); break;
          case "show": i.vis = true; draw(i, 0); await W(d); break; case "hide": i.vis = false; draw(i, 200); await W(d); break;
          case "sound": case "soundw": if (!S.fast) { const n = document.createElement("div"); n.className = "sv-bub"; n.style.cssText = `left:${Math.min(205, 136 + i.x / 2)}px;top:${80 - i.y / 2}px;color:${COL.sound};font-size:14px`; n.textContent = "♪ ♫"; st.appendChild(n); setTimeout(() => n.remove(), 1400); } await W(b[0] === "soundw" ? 1400 : d); break;
          case "wait": await W(num(a(1)) * 900); break;
          case "repeat": { const n = num(a(1)); await W(d / 2); for (let k = 0; k < n; k++) { if (e) e.querySelector(".in").textContent = n > 1 ? `${k + 1}/${n}` : n; await seq(bodies(b)[0], p + ".0.", c); } if (e) e.querySelector("[data-i]").textContent = n; break; }
          case "forever": for (let k = 0; k < (c.o.n || 8); k++) await seq(bodies(b)[0], p + ".0.", c); break;
          case "until": for (let k = 0; k < 60 && !a(1); k++) { await W(d / 3); await seq(bodies(b)[0], p + ".0.", c); } await W(d); break;
          case "if": case "ifelse": { const ok = a(1); if (c.o.test && !S.fast) { A.note(ok ? "Condition <b>vraie</b> (true)" : "Condition <b>fausse</b> (false)", e, "r"); await W(c.o.test); A.note(null); } else await W(d / 2); const l = bodies(b)[ok ? 0 : 1]; if (l) await seq(l, p + (ok ? ".0." : ".1."), c); break; }
          case "ask": {
            const t = String((c.o.ans || ["42"])[S.ak++ % (c.o.ans || [1]).length]); bubble(i, a(1)); const q = document.createElement("div"); q.className = "sv-ask"; st.appendChild(q);
            try { await W(900); if (!S.fast) for (const ch of t) { q.textContent += ch; await W(130); } await W(450); } finally { q.remove(); } S.ans = t; bubble(i, null); break;
          }
          case "setv": S.vars[b[1]] = a(2); mons(b[1]); await W(d); break; case "chv": S.vars[b[1]] = num(S.vars[b[1]]) + num(a(2)); mons(b[1]); await W(d); break;
          case "bcast": await W(d); S.pend.push(...start(x => x[0] === "recv" && x[1] === b[1], null, c.o)); break;
          case "clone": { const n = mk(Object.assign({}, i, { el: null }), true); await W(60); S.pend.push(...start(x => x[0] === "cstart", n, c.o)); await W(d); break; }
          case "cdel": if (i.cl) { i.dead = true; bubble(i, null); i.el.remove(); S.inst = S.inst.filter(x => x !== i); throw STOP; } await W(d); break;
          case "call": { const s = Object.entries(S.sc).find(([, s]) => s.b[0][0] === "def" && s.b[0][1] === b[1]); await W(d); if (s) { const h = el(`@${s[0]}/0`); if (h) h.classList.add("run"); try { await W(d / 2); for (let k = 1; k < s[1].b.length; k++) await exec(s[1].b[k], "" + k, { i, o: c.o, s: s[0], loc: s[1].b[0][2] ? { [s[1].b[0][2]]: b[2] } : {} }); } finally { if (h) h.classList.remove("run"); } } break; }
          default: await W(d / 2);
        }
      } finally { if (e) { e.classList.remove("run"); } }
    }
    const lim = (v, m) => Math.max(-m, Math.min(m, v)), norm = d => { d = ((d + 180) % 360 + 360) % 360 - 180; return d === -180 ? 180 : d; };
    const go = (id, i, o) => { const p = seq(S.sc[id].b, "", { i, o, s: id }).catch(e => { if (e !== STOP) throw e; }); p.catch(() => {}); return p; };
    /* lance tous les scripts dont le chapeau correspond ; only = un seul exemplaire (clone) */
    function start(test, only, o, nm) {
      const out = []; S.inst.slice().forEach(i => { if (only && i !== only) return; if (nm && i.n !== nm) return; Object.entries(S.sc).forEach(([id, s]) => { if ((s.sp || S.first) === i.n && test(s.b[0])) out.push(go(id, i, o)); }); }); return out;
    }
    async function drain(ps) { await Promise.all(ps); while (S.pend.length) { const q = S.pend; S.pend = []; await Promise.all(q); } }

    /* ---------- actions des scénarios ---------- */
    const setPos = (e, R) => { e.style.left = R.x + "px"; e.style.top = R.y + "px"; };
    async function drag(src, html, dest, reveal) {   // glisse une copie du bloc de la palette jusqu'à sa place
      if (S.fast) { reveal(); return; }
      await A.cur(src, { l: 10 }); await A.click(); const g = document.createElement("div"); g.className = "sv-gh"; g.innerHTML = html; root.appendChild(g); setPos(g, rect(src)); void g.offsetWidth;
      try { const R = rect(dest); setPos(g, R); cur.style.left = R.x + 8 + "px"; cur.style.top = R.y + 8 + "px"; await W(640); } finally { g.remove(); } reveal(); await W(160);
    }
    const A = S.A = {
      wait: ms => W(ms), hide: () => cur.classList.remove("on"),
      cur: async (t, o) => { const R = rect(t); o = o || {}; cur.classList.add("on"); cur.style.left = (o.l ? R.x + o.l : R.x + R.w / 2) - 2 + "px"; cur.style.top = (o.l ? R.y + R.h - 6 : R.y + R.h / 2 - 1) + "px"; await W(620); },
      click: async () => { if (!S.fast) { const r = document.createElement("div"); r.className = "sv-rip"; r.style.left = parseFloat(cur.style.left) + 2 + "px"; r.style.top = parseFloat(cur.style.top) + 1 + "px"; ov.appendChild(r); setTimeout(() => r.remove(), 500); } await W(220); },
      press: async s => { await A.cur(s); const e = el(s); if (e) e.classList.add("hot"); await A.click(); if (e) e.classList.remove("hot"); },
      hot: async (s, on) => { const e = el(s); if (e) e.classList.toggle("hot", on !== false); await W(100); },
      note: async (text, t, side) => {
        ov.querySelectorAll(".sv-note").forEach(n => n.remove()); if (!text) return;
        const n = document.createElement("div"); n.className = "sv-note"; n.innerHTML = text; ov.appendChild(n); const R = rect(t), w = n.offsetWidth, h = n.offsetHeight; side = side || "r";
        const x = side === "r" ? R.x + R.w + 10 : side === "l" ? R.x - w - 10 : R.x + R.w / 2 - w / 2, y = side === "b" ? R.y + R.h + 9 : side === "t" ? R.y - h - 8 : R.y + R.h / 2 - h / 2;
        n.style.left = Math.max(6, Math.min(SW - w - 6, x)) + "px"; n.style.top = Math.max(TOP + 2, Math.min(SH - h - 6, y)) + "px"; await W(200);
      },
      key: async k => { if (S.fast) return; root.querySelectorAll(".sv-key").forEach(e => e.remove()); const d = document.createElement("div"); d.className = "sv-key"; d.innerHTML = `<kbd>${esc(k)}</kbd>`; root.appendChild(d); setTimeout(() => d.remove(), 900); await W(260); },
      axes: async on => { root.querySelectorAll(".sv-ax").forEach(e => e.remove()); if (on === false) return; const d = document.createElement("div"); d.className = "sv-ax"; d.innerHTML = '<b style="left:3px;top:93px">x −240</b><b style="right:3px;top:93px">x 240</b><b style="left:124px;top:3px">y 180</b><b style="left:124px;bottom:3px">y −180</b><b style="left:124px;top:93px">(0, 0)</b>'; st.appendChild(d); await W(300); },
      sp: async (n, o) => { const i = S.inst.find(x => x.n === n && !x.cl); Object.assign(i, o); art(i); draw(i, 300); await W(320); },
      back: async n => { back(n); await W(300); },
      unclone: () => { S.inst.filter(i => i.cl).forEach(i => { bubble(i, null); i.el.remove(); }); S.inst = S.inst.filter(i => !i.cl); },
      quiet: () => { S.inst.forEach(i => bubble(i, null)); },
      sel: async n => { await A.cur("%" + n); await A.click(); S.sel = n; thumbs(); render(); await W(250); },
      cat: async c => { if (S.cat === c) return; await A.cur(`.sv-cats [data-c="${c}"]`); await A.click(); palette(c); await W(200); },
      tab: async n => { await A.cur(`.sv-tabs [data-t="${n}"]`); await A.click(); tabs(n); await W(250); },
      cos: async c => { await A.cur(`.sv-cos [data-k="${c}"]`); await A.click(); const i = me(); i.cos = c; art(i); costs(); await W(350); },
      lib: async (title, items, pick, done) => {
        if (!S.fast) {
          const d = document.createElement("div"); d.className = "sv-lib"; d.innerHTML = `<div class="h">${title}</div><div class="g">${items.map(([n, k]) => `<div data-l="${n}">${(ART[k] || (() => BACK[n]))(0)}${n}</div>`).join("")}</div>`; root.appendChild(d);
          try { await W(500); await A.press(`.sv-lib [data-l="${pick}"]`); } finally { d.remove(); }
        }
        if (done) { mk(done); S.sel = done.n; thumbs(); render(); } else back(pick); await W(300);
      },
      dlg: async (title, label, text) => {
        if (S.fast) return; const d = document.createElement("div"); d.className = "sv-lib sv-dlg"; d.innerHTML = `<div class="h">${title}</div><div class="bd"><span>${label}</span><p></p></div><span class="sv-ok">OK</span>`; root.appendChild(d);
        try { await W(350); for (const ch of text) { d.querySelector("p").textContent += ch; await W(75); } await A.press(".sv-ok"); } finally { d.remove(); }
      },
      mkvar: async n => { await A.cat("variables"); await A.press('.sv-mk[data-mk="v"]'); await A.dlg("New Variable", "New variable name:", n); S.vars[n] = 0; S.mon.push(n); mons(n); palette("variables"); await W(250); },
      mkblk: async (id, n, x, y, par) => { await A.cat("myblocks"); await A.press('.sv-mk[data-mk="b"]'); await A.dlg("Make a Block", "Block name:", n); S.my.push([n, par]); S.sc[id] = { x, y, b: [["def", n].concat(par ? [par] : [])], sp: S.sel }; palette("myblocks"); render(); await W(250); },
      /* charge ou retire des scripts d'un coup */
      load: async o => { Object.entries(clone(o)).forEach(([k, s]) => { if (s) S.sc[k] = Object.assign({ sp: S.sel }, s); else delete S.sc[k]; }); render(); await W(300); },
      wipe: async () => { S.sc = {}; render(); await W(200); },
      /* glisse un bloc depuis la palette : where = "chemin:n" (dans la branche n d'un bloc) ou un numéro (position) ; sinon à la fin */
      put: async (id, b, where) => {
        b = clone(b); if (Array.isArray(id)) { S.sc[id[0]] = { x: id[1], y: id[2], b: [], sp: S.sel }; id = id[0]; }
        await A.cat(OPS[b[0]].c); let l = S.sc[id].b, pre = "", k; if (typeof where === "string") { const [p, n] = where.split(":"); l = bodies(at(l, p))[+n]; pre = p + "." + n + "."; } k = typeof where === "number" ? where : l.length; l.splice(k, 0, b); render();
        const e = el(`@${id}/${pre + k}`), box = e.closest(".sv-cb") && OPS[b[0]].b ? e.parentNode : e; box.classList.add("hid");
        await drag(`.sv-pal [data-op="${b[0]}"] > *`, blk(b, null), box, () => box.classList.remove("hid"));
      },
      /* glisse un bloc rond ou pointu dans l'entrée n d'un bloc ; sub = entrées à suivre pour un bloc imbriqué */
      slot: async (id, p, n, r, sub) => {
        r = clone(r); await A.cat(OPS[r[0]].c); let b = at(S.sc[id].b, p); (sub || []).forEach(q => { b = b[1 + q]; }); let e = el(`@${id}/${p}`); (sub || []).concat(n).forEach(q => { e = e && [...e.querySelectorAll(`[data-i="${q}"]`)][0]; });
        const src = `.sv-pal [data-op="${r[0]}"] > *`; await drag(src, rep(r), e || `@${id}/${p}`, () => { b[1 + n] = r; render(); });
      },
      /* tape une valeur dans l'entrée n */
      arg: async (id, p, n, v) => { const b = at(S.sc[id].b, p), k = b[0] === "call" ? 2 : 1 + n, t = `@${id}/${p}#${n}`; if (!S.fast) { await A.cur(t); await A.click(); let e = el(t); e.classList.add("foc"); if (e.classList.contains("in")) { e.textContent = ""; for (const ch of String(v)) { e.textContent += ch; await W(80); } } await W(150); } b[k] = v; render(); await W(150); },
      /* clique sur un script pour le lancer */
      run: async (id, o) => { o = o || {}; S.ak = 0; await A.cur(`@${id}/0`, { l: 16 }); for (let k = 0; k < (o.rep || 1); k++) { await A.click(); await drain([go(id, S.inst.find(i => i.n === (S.sc[id].sp || S.first) && !i.cl), o)]); } },
      /* événements : "flag", "key:right arrow", "click:Robot" */
      fire: async (ev, o) => {
        o = o || {}; S.ak = 0; const [k, v] = ev.split(":"); if (k !== "key") { await A.cur(k === "flag" ? ".sv-go" : "&" + v); }
        for (let r = 0; r < (o.rep || 1); r++) {
          if (k === "key") await A.key({ "right arrow": "→", "left arrow": "←", "up arrow": "↑", "down arrow": "↓" }[v] || v); else await A.click();
          await drain(start(b => k === "flag" ? b[0] === "flag" : k === "key" ? b[0] === "key" && b[1] === v : b[0] === "clicked", null, o, k === "click" ? v : null));
        }
      }
    };
    return S;
  }

  /* =====================================================================
     SCÉNARIOS : s = sous-titre (lu par la voix) ; a = actions jouées pendant la phrase.
     ===================================================================== */
  const B = s => `<b>${s}</b>`;
  const add = v => { XLV.VIDEOS[v.id] = Object.assign({ Stage, PH, skin: "xlv-scr" }, v); };

  /* ---- Chapitre I : Sprites ---- */
  add({ id: "scr-sprites", t: "Sprites", sub: "Le sprite, la scène, les costumes et les blocs Motion, Looks et Sound", d: "Appuie sur Lecture : le chapitre I en une vidéo.",
    steps: [
      { s: `Un ${B("sprite")} est un objet que l’on programme. Il vit sur la ${B("scène")}, en haut à droite : il peut bouger, parler et réagir.`, a: [["cur", "&Robot"], ["click"], ["note", "Un <b>sprite</b>", "&Robot", "l"]] },
      { s: "La scène mesure 480 sur 360. Le centre est le point 0, 0. x va de −240 à 240, et y va de −180 à 180.", a: [["note", null], ["hide"], ["axes"]] },
      { s: `Sous la scène, on lit les ${B("propriétés")} du sprite : sa position, sa direction, sa taille, et s’il est visible.`, a: [["axes", false], ["hot", ".sv-inf"], ["cur", ".sv-inf"], ["wait", 1500], ["sp", "Robot", { x: -80, y: 40 }], ["wait", 500], ["sp", "Robot", { x: 0, y: 0 }], ["hot", ".sv-inf", false]] },
      { s: `Un projet peut contenir plusieurs sprites. ${B("Choose a Sprite")} en ajoute un. Chaque sprite a ses propres scripts.`, a: [["press", ".sv-btn[data-b=sprite]"], ["lib", "Choose a Sprite", [["Star", "star"], ["Ball", "ball"], ["Fish", "fish"]], "Star", { n: "Star", k: "star", x: 140, y: 90 }], ["sel", "Robot"]] },
      { s: `Les blocs bleus ${B("Motion")} changent la position et la direction. On les glisse dans la zone de script, puis on clique dessus.`, a: [["put", ["a", 16, 18], ["goto", -150, 0]], ["put", "a", ["glide", 1, 100, 0]], ["run", "a"]] },
      { s: `Le piège des directions : 90, c’est la droite. −90 la gauche, 0 le haut, et 180 le bas.`, a: [["load", { a: null, b: { x: 16, y: 18, b: [["dir", 0]] } }], ["sp", "Robot", { x: 0, y: -20 }], ["run", "b"], ["note", "0 = haut", "&Robot", "l"], ["wait", 700], ["arg", "b", "0", 0, 180], ["run", "b"], ["note", "180 = bas", "&Robot", "l"], ["wait", 700], ["arg", "b", "0", 0, 90], ["run", "b"], ["note", "90 = droite", "&Robot", "l"]] },
      { s: `Les blocs violets ${B("Looks")} changent l’apparence : parler, changer de taille, se cacher ou se montrer.`, a: [["note", null], ["load", { b: null }], ["put", ["c", 16, 18], ["sayfor", "Hello!", 2]], ["put", "c", ["size", 150]], ["put", "c", ["hide"]], ["put", "c", ["show"]], ["run", "c", { d: 700 }]] },
      { s: `Les ${B("costumes")} sont les différentes images d’un même sprite.`, a: [["sp", "Robot", { size: 100 }], ["tab", "Costumes"], ["cos", 1], ["cos", 0]] },
      { s: `En passant de l’un à l’autre avec ${B("next costume")}, on crée une animation : le robot marche.`, a: [["tab", "Code"], ["load", { c: null }], ["sp", "Robot", { x: -120 }], ["put", ["d", 16, 18], ["next"]], ["put", "d", ["move", 20]], ["run", "d", { rep: 8, d: 110 }]] },
      { s: `Les blocs roses ${B("Sound")} jouent des sons. ${B("start sound")} n’attend pas la fin du son ; ${B("play sound until done")} attend avant de continuer.`, a: [["load", { d: null }], ["sp", "Robot", { x: 0 }], ["put", ["e", 16, 18], ["sound", "Bip"]], ["put", "e", ["say", "Tout de suite !"]], ["run", "e", { say: 900 }], ["quiet"], ["put", ["f", 16, 100], ["soundw", "Bip"]], ["put", "f", ["say", "Après le son"]], ["run", "f", { say: 900 }], ["quiet"]] },
      { s: `Enfin, le ${B("backdrop")} est l’image de fond de la scène. Ce n’est pas un sprite, et un projet peut en avoir plusieurs.`, a: [["press", ".sv-btn[data-b=back]"], ["lib", "Choose a Backdrop", [["Night"], ["Meadow"]], "Meadow"], ["note", "Le backdrop n’est <b>pas</b> un sprite", ".sv-st", "l"]] }
    ] });

  /* ---- Chapitre II : Functions ---- */
  add({ id: "scr-functions", t: "Functions", sub: "Des blocs réutilisables, exécutés de haut en bas", d: "Appuie sur Lecture : le chapitre II en une vidéo.",
    steps: [
      { s: `Une ${B("fonction")} est un bloc, ou un groupe de blocs, réutilisable, qui fait une tâche précise.`, a: [["put", ["a", 16, 20], ["move", 10]]] },
      { s: "Un clic sur le bloc l’exécute. Trois clics : il s’exécute trois fois, et le sprite avance de 30 pas.", a: [["run", "a", { rep: 3, d: 500 }], ["note", "3 × 10 = <b>30 pas</b>", ".sv-inf", "l"]] },
      { s: `Quand on empile des blocs, ils s’exécutent ${B("de haut en bas")}, l’un après l’autre. C’est une séquence.`, a: [["note", null], ["load", { a: null }], ["put", ["b", 14, 20], ["glide", 1, -180, 120]], ["put", "b", ["wait", 2]], ["put", "b", ["glide", 1, 180, -120]]] },
      { s: "Le sprite glisse en haut à gauche, attend 2 secondes, puis glisse en bas à droite. L’ordre des blocs est l’ordre des actions.", a: [["run", "b"]] },
      { s: `Attention au temps. ${B("say for 2 seconds")} attend la fin de la bulle : on a le temps de lire les deux messages.`, a: [["load", { b: null }], ["sp", "Robot", { x: 0, y: -30 }], ["load", { c: { x: 16, y: 20, b: [["sayfor", "Bonjour", 2], ["sayfor", "Au revoir", 2]] } }], ["run", "c"]] },
      { s: `Mais ${B("say")} sans durée n’attend pas. Le deuxième message remplace le premier tout de suite : on ne voit que la fin.`, a: [["load", { c: null, d: { x: 16, y: 20, b: [["say", "Bonjour"], ["say", "Au revoir"]] } }], ["run", "d", { d: 40 }], ["note", "« Bonjour » a disparu", "@d", "r"]] },
      { s: `La solution : ajouter un bloc ${B("wait")} entre les deux, pour que l’utilisateur voie chaque étape.`, a: [["note", null], ["quiet"], ["put", "d", ["wait", 2], 1], ["run", "d"], ["wait", 700]] },
      { s: `Même idée pour les sons : ${B("start sound")} n’attend pas, ${B("play sound until done")} attend.`, a: [["quiet"], ["load", { d: null, e: { x: 16, y: 20, b: [["sound", "Bip"], ["move", 60]] }, f: { x: 16, y: 110, b: [["soundw", "Bip"], ["move", -60]] } }], ["note", "Bouge pendant le son", "@e/1", "r"], ["run", "e"], ["wait", 800], ["note", "Bouge après le son", "@f/1", "r"], ["run", "f"]] }
    ] });

  /* ---- Chapitre III : Events ---- */
  add({ id: "scr-events", t: "Events", sub: "Drapeau vert, touches, clic : ce qui déclenche un script", d: "Appuie sur Lecture : le chapitre III en une vidéo.", sc: { cat: "events" },
    steps: [
      { s: `Un ${B("événement")} est un déclencheur : il lance un script quand quelque chose se passe.`, a: [["cur", ".sv-pal", { l: 50 }], ["note", "Les blocs jaunes <b>Events</b>", ".sv-pal", "r"]] },
      { s: "Son bloc jaune a un chapeau arrondi : il se place toujours tout en haut de la pile.", a: [["note", null], ["put", ["a", 14, 16], ["key", "space"]], ["arg", "a", "0", 0, "right arrow"], ["put", "a", ["dir", 90]], ["put", "a", ["move", 10]]] },
      { s: "Ici, chaque appui sur la flèche droite fait avancer le sprite de 10 pas. Pas besoin du drapeau vert.", a: [["hide"], ["fire", "key:right arrow", { rep: 5, d: 160 }]] },
      { s: "Pour aller à gauche, on fait la même chose avec la direction −90. Mais le robot se retrouve la tête en bas !", a: [["load", { b: { x: 14, y: 118, b: [["key", "left arrow"], ["dir", -90], ["move", 10]] } }], ["fire", "key:left arrow", { rep: 4, d: 160 }], ["note", "Style <b>all around</b> : le sprite tourne", "&Robot", "l"]] },
      { s: `${B("set rotation style left-right")} règle ça : le costume se retourne, sans tourner. ${B("don’t rotate")} garderait toujours la même image.`, a: [["note", null], ["put", "b", ["rot", "left-right"], 1], ["fire", "key:left arrow", { rep: 4, d: 160 }], ["wait", 200], ["fire", "key:right arrow", { rep: 4, d: 160 }]] },
      { s: `Pour monter ou descendre, ${B("change y by")} 10 ou −10 suffit : pas besoin de direction.`, a: [["load", { a: null, b: null }], ["load", { c: { x: 14, y: 16, b: [["key", "up arrow"], ["chy", 10]] }, d: { x: 14, y: 100, b: [["key", "down arrow"], ["chy", -10]] } }], ["fire", "key:up arrow", { rep: 4, d: 130 }], ["fire", "key:down arrow", { rep: 4, d: 130 }]] },
      { s: `Plusieurs scripts peuvent avoir le même événement. Ici, deux scripts ${B("when this sprite clicked")}.`, a: [["load", { c: null, d: null }], ["sp", "Robot", { x: -60, y: -20, dir: 90 }], ["load", { e: { x: 14, y: 16, b: [["clicked"], ["move", 50], ["sound", "Bip"]] }, f: { x: 14, y: 130, b: [["clicked"], ["sayfor", "Hello", 2]] } }]] },
      { s: `Un seul clic, et ils démarrent ${B("en même temps")} : le robot avance, joue le son et parle.`, a: [["fire", "click:Robot", { d: 900 }]] },
      { s: `Le plus courant reste ${B("when green flag clicked")}, le drapeau vert : il démarre le projet. Avec ${B("if on edge, bounce")}, le sprite rebondit au lieu de sortir de la scène.`, a: [["load", { e: null, f: null }], ["put", ["g", 14, 16], ["flag"]], ["load", { g: { x: 14, y: 16, b: [["flag"], ["rot", "left-right"], ["forever", [["move", 30], ["bounce"]]]] } }], ["fire", "flag", { n: 15, d: 150 }]] }
    ] });

  /* ---- Chapitre IV : Values ---- */
  add({ id: "scr-values", t: "Values", sub: "Nombres, textes, join et la réponse de l’utilisateur", d: "Appuie sur Lecture : le chapitre IV en une vidéo.", sc: { cat: "looks", sprites: [{ x: -60, y: -40 }] },
    steps: [
      { s: `Une ${B("valeur")}, c’est le nombre ou le texte qu’un bloc utilise. Ici, le texte « Hello! ».`, a: [["put", ["a", 14, 20], ["say", "Hello!"]], ["run", "a"], ["wait", 500]] },
      { s: `À la place du texte, on peut glisser un bloc vert ${B("Operators")}. On met une addition : 10 + 10.`, a: [["quiet"], ["slot", "a", "0", 0, ["add", 10, 10]]] },
      { s: `Scratch calcule d’abord, puis affiche le résultat. Le sprite dit ${B("20")}, pas « 10 + 10 ».`, a: [["run", "a"], ["note", "Calculé <b>avant</b> d’être dit", "@a", "b"]] },
      { s: `Le bloc ${B("join")}, lui, colle deux textes bout à bout.`, a: [["note", null], ["quiet"], ["load", { a: { x: 14, y: 20, b: [["say", "Hello!"]] } }], ["slot", "a", "0", 0, ["join", "10", "50"]]] },
      { s: `Le piège : join de 10 et 50 donne ${B("1050")}, et pas 60. Pour join, les nombres sont du texte.`, a: [["run", "a"], ["note", "« 10 » puis « 50 » → <b>1050</b>", "@a", "b"]] },
      { s: `${B("ask and wait")} pose une question et attend. Ce que l’utilisateur tape est rangé dans le bloc ${B("answer")}.`, a: [["note", null], ["quiet"], ["load", { a: null }], ["put", ["b", 14, 20], ["flag"]], ["put", "b", ["ask", "How many apples?"]], ["cur", ".sv-pal [data-op=answer]"], ["note", "La réponse est ici", ".sv-pal [data-op=answer]", "r"]] },
      { s: "On glisse answer dans un join pour fabriquer une phrase.", a: [["note", null], ["put", "b", ["say", "Hello!"]], ["slot", "b", "2", 0, ["join", "I will buy ", "apples"]], ["slot", "b", "2", 1, ["answer"], [0]]] },
      { s: "L’utilisateur tape 23 : le sprite dit « I will buy 23 ».", a: [["fire", "flag", { ans: ["23"], say: 1200 }]] },
      { s: `Mais answer peut aussi servir de nombre : ici, on tape 90, et le sprite tourne de 90 degrés.`, a: [["quiet"], ["load", { b: { x: 14, y: 20, b: [["flag"], ["ask", "How many degrees?"], ["turn", ["answer"]]] } }], ["fire", "flag", { ans: ["90"], d: 900 }], ["note", "answer utilisé comme un <b>nombre</b>", "@b/2", "b"]] }
    ] });

  /* ---- Chapitre V : Conditions ---- */
  add({ id: "scr-conditions", t: "Conditions", sub: "if then, if then else, et les if imbriqués", d: "Appuie sur Lecture : le chapitre V en une vidéo.", sc: { cat: "control", sprites: [{ x: -60, y: -40 }] },
    steps: [
      { s: `Une ${B("condition")} vérifie si une phrase est vraie ou fausse, et décide quels blocs s’exécutent.`, a: [["put", ["a", 14, 16], ["flag"]], ["put", "a", ["if", null]]] },
      { s: `La condition se glisse dans le trou pointu. On utilise les comparaisons vertes : supérieur, inférieur ou égal.`, a: [["slot", "a", "1", 0, ["gt", 20, 50]], ["put", "a", ["sayfor", "Vrai !", 2], "1:0"]] },
      { s: `20 > 50 est faux. Avec ${B("if then")}, l’intérieur est sauté : il ne se passe rien.`, a: [["fire", "flag", { test: 1500 }]] },
      { s: `Avec ${B("if then else")}, il y a deux branches. Une seule s’exécute, jamais les deux.`, a: [["load", { a: { x: 14, y: 16, b: [["flag"]] } }], ["put", "a", ["ifelse", null]], ["slot", "a", "1", 0, ["gt", 20, 50]], ["put", "a", ["thinkfor", "Correct!", 2], "1:0"], ["put", "a", ["thinkfor", "Incorrect!", 2], "1:1"]] },
      { s: `La condition est fausse, donc c’est la branche ${B("else")} qui s’exécute : « Incorrect! ».`, a: [["fire", "flag", { test: 1300 }]] },
      { s: `Attention : un if est vérifié ${B("une seule fois")}, au moment où le script passe dessus. Il ne surveille pas en permanence.`, a: [["load", { a: { x: 14, y: 16, b: [["key", "right arrow"], ["move", 60], ["if", ["gt", ["xpos"], 100], [["sayfor", "Arrivé !", 1]]]] } }], ["note", "Vérifié à chaque appui sur →", "@a", "b"], ["hide"]] },
      { s: "À chaque appui sur la flèche, le script repasse sur le if. Dès que x dépasse 100, le robot dit « Arrivé ! ».", a: [["note", null], ["fire", "key:right arrow", { rep: 3, test: 700 }]] },
      { s: `On peut aussi ${B("imbriquer")} les conditions : un if dans le else d’un autre, pour avoir trois cas.`, a: [["sp", "Robot", { x: -60 }], ["load", { a: { x: 14, y: 12, b: [["flag"], ["ask", "Ta note sur 20 ?"], ["ifelse", ["gt", ["answer"], 15], [["sayfor", "Très bien", 2]], [["ifelse", ["gt", ["answer"], 9], [["sayfor", "Validé", 2]], [["sayfor", "À revoir", 2]]]]]] } }], ["wait", 600]] },
      { s: "Avec 12 : la première condition est fausse, on passe dans le else. La deuxième est vraie : « Validé ».", a: [["fire", "flag", { ans: ["12"], test: 1300 }]] }
    ] });

  /* ---- Chapitre VI : Loops ---- */
  add({ id: "scr-loops", t: "Loops", sub: "repeat, forever et repeat until", d: "Appuie sur Lecture : le chapitre VI en une vidéo.", sc: { cat: "control", sprites: [{ x: -150, y: 0, rot: "left-right" }] },
    steps: [
      { s: `Une ${B("boucle")} répète des blocs plusieurs fois. Sans elle, il faudrait empiler dix fois le même bloc.`, a: [["load", { z: { x: 14, y: 14, b: Array.from({ length: 10 }, () => ["move", 10]) } }], ["note", "10 fois le même bloc…", "@z", "r"]] },
      { s: `${B("repeat 10")} fait la même chose avec un seul bloc à l’intérieur.`, a: [["note", null], ["load", { z: null }], ["put", ["a", 14, 16], ["flag"]], ["put", "a", ["repeat", 10]], ["put", "a", ["move", 10], "1:0"]] },
      { s: "La boucle tourne exactement 10 fois : 10 × 10, le sprite avance de 100 pas. Avec repeat 100, ce serait 1 000 pas.", a: [["fire", "flag", { d: 210 }], ["note", "10 × 10 = <b>100 pas</b>", "@a", "b"]] },
      { s: "Une boucle peut contenir une autre boucle. Ici, 3 tours de 4 tours : le bloc move s’exécute 12 fois.", a: [["note", null], ["sp", "Robot", { x: -150 }], ["load", { a: { x: 14, y: 16, b: [["flag"], ["repeat", 3, [["repeat", 4, [["move", 10]]]]]] } }], ["fire", "flag", { d: 230 }], ["note", "3 × 4 = <b>12 fois</b>, 120 pas", "@a", "b"]] },
      { s: `${B("forever")} répète tant que le projet tourne. Elle ne s’arrête jamais toute seule, et on ne peut rien accrocher dessous.`, a: [["note", null], ["sp", "Robot", { x: -100 }], ["load", { a: { x: 14, y: 16, b: [["flag"]] } }], ["put", "a", ["forever"]], ["put", "a", ["move", 10], "1:0"], ["arg", "a", "1.0.0", 0, 30], ["put", "a", ["bounce"], "1:0"], ["fire", "flag", { n: 16, d: 130 }], ["note", "On l’arrête avec le bouton rouge", ".sv-stop", "b"]] },
      { s: `${B("repeat until")} répète jusqu’à ce que la condition devienne ${B("vraie")}.`, a: [["note", null], ["sp", "Robot", { x: -120, dir: 90 }], ["load", { a: { x: 14, y: 16, b: [["flag"]] } }], ["put", "a", ["until", null]], ["slot", "a", "1", 0, ["gt", ["xpos"], 100]], ["put", "a", ["move", 20], "1:0"], ["put", "a", ["say", "Stop !"]]] },
      { s: "Tant que x ne dépasse pas 100, le robot avance. Dès que c’est vrai, la boucle s’arrête et le script continue en dessous.", a: [["fire", "flag", { d: 190, say: 900 }], ["note", "x a dépassé 100", ".sv-inf", "l"]] },
      { s: "La condition est vérifiée avant chaque tour. Si elle est déjà vraie au départ, la boucle ne fait aucun tour.", a: [["note", null], ["quiet"], ["wait", 300], ["fire", "flag", { d: 250, say: 900 }], ["note", "Déjà vrai → <b>0 tour</b>", "@a", "b"]] }
    ] });

  /* ---- Chapitre VII : Variables ---- */
  add({ id: "scr-variables", t: "Variables", sub: "Créer un Score, le remettre à zéro et s’en servir", d: "Appuie sur Lecture : le chapitre VII en une vidéo.", sc: { cat: "variables" },
    steps: [
      { s: `Une ${B("variable")} garde une information, nombre ou texte, qui peut changer pendant que le projet tourne.`, a: [["cur", ".sv-mk"]] },
      { s: `On clique sur ${B("Make a Variable")}, et on lui donne un nom : Score. Elle apparaît aussi sur la scène.`, a: [["mkvar", "Score"], ["note", "La valeur actuelle", ".sv-mon", "b"]] },
      { s: `${B("set")} lui donne une valeur précise. Au drapeau vert, on met Score à 0.`, a: [["note", null], ["put", ["a", 14, 16], ["flag"]], ["put", "a", ["setv", "Score", 0]]] },
      { s: `${B("change")} ajoute à la valeur actuelle. À chaque clic sur le sprite, on ajoute 2. Un nombre négatif enlèverait des points.`, a: [["put", ["b", 14, 100], ["clicked"]], ["put", "b", ["chv", "Score", 1]], ["arg", "b", "1", 1, 2]] },
      { s: `On démarre, puis cinq clics : 0 + 5 × 2, le score vaut ${B("10")}.`, a: [["fire", "flag"], ["fire", "click:Robot", { rep: 5, d: 330 }], ["note", "5 × 2 = <b>10</b>", ".sv-mon", "r"]] },
      { s: "Le piège : une variable ne revient pas à zéro toute seule. Sans le bloc set, la partie suivante commence à 10.", a: [["note", null], ["load", { a: { x: 14, y: 16, b: [["flag"]] } }], ["fire", "flag"], ["note", "Toujours <b>10</b> !", ".sv-mon", "r"], ["wait", 1200]] },
      { s: "Il faut donc la remettre à zéro au début du script.", a: [["note", null], ["put", "a", ["setv", "Score", 0]], ["fire", "flag"], ["wait", 400]] },
      { s: "Le bloc orange Score se glisse dans d’autres blocs, par exemple dans une condition : si Score > 4, le robot dit « Gagné ! ».", a: [["put", "b", ["if", null]], ["slot", "b", "2", 0, ["gt", "", 4]], ["slot", "b", "2", 0, ["v", "Score"], [0]], ["put", "b", ["sayfor", "Gagné !", 1], "2:0"]] },
      { s: "Premier clic : 2. Deuxième : 4, ce n’est pas encore plus grand que 4. Troisième : 6, gagné !", a: [["fire", "click:Robot", { rep: 3, d: 500, test: 900 }]] },
      { s: "On peut aussi régler la taille du sprite avec le score. La variable ne change que si un bloc la change.", a: [["load", { b: { x: 14, y: 100, b: [["clicked"], ["chv", "Score", 40], ["size", ["v", "Score"]]] } }], ["fire", "click:Robot", { rep: 3, d: 600 }]] }
    ] });

  /* ---- Chapitre VIII : Abstraction ---- */
  add({ id: "scr-abstraction", t: "Abstraction", sub: "Créer son propre bloc avec My Blocks, puis un paramètre", d: "Appuie sur Lecture : le chapitre VIII en une vidéo.", sc: { cat: "myblocks", sprites: [{ x: 0, y: 120 }] },
    steps: [
      { s: "Le robot tombe, et on veut le cacher quand il arrive en bas. Ça marche, mais le script s’allonge vite, et il faut recopier ces blocs partout.", a: [["load", { a: { x: 14, y: 14, b: [["flag"], ["forever", [["chy", -10], ["if", ["lt", ["ypos"], -100], [["hide"]]]]]] } }], ["wait", 700], ["note", "À recopier partout ?", "@a", "b"]] },
      { s: `L’${B("abstraction")} consiste à regrouper ces blocs dans un seul bloc, et à cacher les détails. On ouvre ${B("My Blocks")}, puis ${B("Make a Block")}.`, a: [["note", null], ["load", { a: { x: 14, y: 14, b: [["flag"], ["forever", [["chy", -10]]]] } }], ["mkblk", "d", "Destroy", 14, 150]] },
      { s: `Sous le chapeau rose ${B("define")}, on place ce que le bloc doit faire : si y est inférieur à −100, se cacher.`, a: [["put", "d", ["if", null]], ["slot", "d", "1", 0, ["lt", "", -100]], ["slot", "d", "1", 0, ["ypos"], [0]], ["put", "d", ["hide"], "1:0"]] },
      { s: `Mais définir ne suffit pas. Un bloc personnel ne s’exécute que s’il est ${B("appelé")} dans un script. On glisse Destroy dans la boucle.`, a: [["put", "a", ["call", "Destroy"], "1:0"]] },
      { s: "À chaque tour, le robot descend, puis Destroy vérifie sa position. Passé −100, il disparaît.", a: [["fire", "flag", { n: 23, d: 70 }], ["note", "Caché sous −100", ".sv-st", "l"]] },
      { s: "L’avantage : le code est rangé à un seul endroit. Il est plus lisible, et on le corrige une seule fois.", a: [["note", "Un seul endroit à modifier", "@d", "r"], ["cur", "@d/0"]] },
      { s: `Un bloc peut aussi recevoir un ${B("paramètre")} : une entrée qui lui dit quelle version exécuter. Ici, elle s’appelle path.`, a: [["note", null], ["wipe"], ["sp", "Robot", { x: 0, y: 0, vis: true }], ["mkblk", "m", "Go", 14, 14, "path"], ["load", { m: { x: 14, y: 14, b: [["def", "Go", "path"], ["ifelse", ["eq", ["par", "path"], "Forward"], [["move", 80]], [["move", -80]]]] } }], ["note", "Le paramètre", "@m/0", "r"]] },
      { s: `On appelle le même bloc avec ${B("Forward")} : il avance. Avec ${B("Reverse")} : il recule.`, a: [["note", null], ["put", ["r", 14, 190], ["flag"]], ["put", "r", ["call", "Go", ""]], ["arg", "r", "1", 0, "Forward"], ["fire", "flag", { d: 700 }], ["arg", "r", "1", 0, "Reverse"], ["fire", "flag", { d: 700 }]] }
    ] });

  /* ---- Chapitre IX : Building from scratch ---- */
  add({ id: "scr-building", t: "Building from scratch", sub: "Messages, clones et score : les outils d’un vrai jeu", d: "Appuie sur Lecture : le chapitre IX en une vidéo.", sc: { cat: "events", sprites: [{ x: -110, y: -40 }, { n: "Star", k: "star", x: 90, y: 30 }] },
    steps: [
      { s: `Pour construire un jeu, les sprites doivent se parler. ${B("broadcast")} envoie un message à tout le projet.`, a: [["put", ["a", 14, 16], ["clicked"]], ["put", "a", ["bcast", "game over"]]] },
      { s: `Chaque script qui commence par ${B("when I receive")} ce message démarre, dans n’importe quel sprite. On en met un sur le robot…`, a: [["put", ["b", 14, 110], ["recv", "game over"]], ["put", "b", ["sayfor", "Game over!", 2]]] },
      { s: "…et un autre sur l’étoile. Chaque sprite a sa propre zone de script.", a: [["sel", "Star"], ["put", ["c", 14, 16], ["recv", "game over"]], ["put", "c", ["sayfor", "Bien joué !", 2]]] },
      { s: "Un clic sur le robot, et les deux réagissent ensemble. C’est bien plus sûr que de deviner des temps d’attente.", a: [["sel", "Robot"], ["fire", "click:Robot", { d: 500 }]] },
      { s: `Deuxième outil, les ${B("clones")}. ${B("create clone of myself")} fabrique une copie du sprite pendant que le projet tourne.`, a: [["wipe"], ["sel", "Star"], ["put", ["d", 14, 14], ["flag"]], ["put", "d", ["repeat", 3]], ["put", "d", ["clone", "myself"], "1:0"], ["put", "d", ["wait", 1], "1:0"]] },
      { s: `${B("when I start as a clone")} dit ce que fait chaque nouveau clone. Ici, il va à un endroit au hasard, tombe, puis s’efface avec ${B("delete this clone")}.`, a: [["put", ["e", 14, 156], ["cstart"]], ["load", { e: { x: 14, y: 156, b: [["cstart"], ["goto", ["rnd", -99, 99], 99], ["glide", 2, ["xpos"], -150], ["cdel"]] } }], ["wait", 500]] },
      { s: "Chaque clone agit de façon indépendante. Et quand il est supprimé, l’étoile d’origine ne bouge pas.", a: [["fire", "flag"], ["note", "L’original est toujours là", "&Star", "l"]] },
      { s: `Troisième outil, le ${B("score")} : une variable mise à 0 au début, et qui change pendant la partie.`, a: [["note", null], ["wipe"], ["mkvar", "Score"], ["load", { f: { x: 14, y: 14, b: [["flag"], ["setv", "Score", 0]] } }], ["wait", 300], ["load", { g: { x: 14, y: 96, b: [["clicked"], ["chv", "Score", 1], ["goto", ["rnd", -40, 99], 60], ["if", ["eq", ["v", "Score"], 3], [["bcast", "game over"]]]] } }], ["wait", 500]] },
      { s: "On assemble tout : chaque clic sur l’étoile donne un point et la déplace. À 3 points, elle envoie « game over »…", a: [["load", { h: { x: 14, y: 16, sp: "Robot", b: [["recv", "game over"], ["sayfor", "Game over!", 2]] } }], ["fire", "flag"], ["fire", "click:Star", { d: 420 }], ["fire", "click:Star", { d: 420 }]] },
      { s: "…et le robot répond. Événements, conditions, variables et messages : tu as les briques d’un jeu complet.", a: [["fire", "click:Star", { d: 420 }]] }
    ] });

  Object.assign(XLV.BY_FICHE, { scr1: ["scr-sprites"], scr2: ["scr-functions"], scr3: ["scr-events"], scr4: ["scr-values"], scr5: ["scr-conditions"], scr6: ["scr-loops"], scr7: ["scr-variables"], scr8: ["scr-abstraction"], scr9: ["scr-building"] });
})();
