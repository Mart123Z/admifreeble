/* Vidéos explicatives d'Advanced Excel (S2, Blocks 6 à 9). Même lecteur et même Excel simplifié que xl-videos.js,
   à charger après lui. Les vidéos du S1 encore utiles sont reprises par leur nom dans BY_FICHE. */
(function () {
  "use strict";
  if (!window.XLV) return;
  const B = s => `<b>${s}</b>`;
  const PH = [
    [/ISNONTEXT/g, "iz-nonne-texte"], [/ISNUMBER/g, "iz-nommbeur"], [/ISTEXT/g, "iz-texte"], [/ISBLANK/g, "iz-blannke"], [/ISERROR/g, "iz-èreur"], [/ISERR\b/g, "iz-eur"], [/IFERROR/g, "if-èreur"],
    [/VLOOKUP/g, "vi-loukeup"], [/HLOOKUP/g, "eïtche-loukeup"], [/\bMATCH\b/g, "matche"], [/\bRIGHT\b/g, "raïte"], [/\bUPPER\b/g, "eupeur"], [/\bLOWER\b/g, "loweur"], [/\bPROPER\b/g, "propeur"], [/\bFIND\b/g, "faïnde"], [/\bSEARCH\b/g, "seurtche"],
    [/TEXTJOIN/g, "texte-djoïne"], [/CONCATENATE/g, "conne-caténéïte"], [/\bREPLACE\b/g, "ripléïce"], [/SUBSTITUTE/g, "seubstitioute"], [/\bVALUE\b/g, "valiou"], [/\bREPT\b/g, "ripite"],
    [/RANK\.EQ/g, "rannke E Q"], [/RANK\.AVG/g, "rannke A V G"], [/ROUNDDOWN/g, "raonde-daoune"], [/MROUND/g, "èmme-raonde"], [/ROUNDUP/g, "raonde-eup"], [/\bROUND\b/g, "raonde"], [/\bCEILING\b/g, "siline"], [/\bFLOOR\b/g, "flore"], [/AGGREGATE/g, "aggréguéïte"],
    [/\bUNIQUE\b/g, "iounike"], [/SORTBY/g, "sorte-baï"], [/\bFILTER\b/g, "filteur"], [/#SPILL!/g, "erreur spill"], [/#CALC!/g, "erreur calc"], [/TRANSPOSE/g, "transpose"],
    [/NETWORKDAYS/g, "nette-work-déïz"], [/WORKDAY/g, "work-déï"], [/EDATE/g, "i-déïte"], [/EOMONTH/g, "i-o-monnthe"], [/\bDATE\b/g, "déïte"], [/OFFSET/g, "offsète"], [/CONVERT/g, "connveurte"],
    [/RANDBETWEEN/g, "rannde-bitouine"], [/RANDARRAY/g, "rannde-aréï"], [/\bRAND\b/g, "rannde"], [/Text to Columns/g, "Texte tou Collomnz"], [/Protect Sheet/g, "Protecte Chite"], [/Data Validation/g, "Déïta Validéïcheune"], [/Remove Duplicates/g, "Rimouve Diouplikéïtz"],
    [/Conditional Formatting/g, "Conditionnal Formatine"], [/Scenario Manager/g, "Scénario Manadjeur"], [/Error Bars/g, "Èreur Barz"], [/Record Macro/g, "Ricorde Macro"], [/Data Table/g, "Déïta Téïbeul"], [/\.xlsm\b/g, " point X L S M"]
  ].concat(window.XLV.PH || []);
  const RIB = {
    Data: ["Get Data", "From Text/CSV", "|", "Sort", "Filter", "|", "Text to Columns", "Remove Duplicates", "Data Validation", "|", "What-If Analysis", "Solver"],
    Review: ["Spelling", "|", "New Comment", "|", "Protect Sheet", "Protect Workbook"],
    View: ["Normal", "Page Break Preview", "|", "Freeze Panes", "Split", "|", "Zoom", "|", "Macros"]
  };
  const add = v => { window.XLV.VIDEOS[v.id] = Object.assign({ PH, rib: RIB, d: "Appuie sur Lecture : " + v.sub.charAt(0).toLowerCase() + v.sub.slice(1) + "." }, v); };
  const go = (tab, b) => [["cur", `.xv-tabs [data-t="${tab}"]`], ["click"], ["tab", tab], ["press", `.xv-b[data-b="${b}"]`]];
  const DATA = [["Nord", "Stylos", "120"], ["Sud", "Cahiers", "340"], ["Nord", "Cahiers", "200"], ["Est", "Stylos", "90"], ["Sud", "Stylos", "150"], ["Nord", "Classeurs", "410"], ["Est", "Cahiers", "260"], ["Sud", "Classeurs", "180"]];
  const VENTES = (cells, cols) => ({ cols: Object.assign({ A: 58, B: 76, C: 62, D: 20 }, cols || {}), hdr: 1, rows: [["Région", "Produit", "Montant"]].concat(DATA), cells: cells || {} });
  const PROD = (cells, cols) => ({ cols: Object.assign({ A: 54, B: 76, C: 56, D: 56, E: 20 }, cols || {}), hdr: 1, rows: [["Code", "Produit", "Prix", "Stock"], ["P01", "Stylo", "1,50", "120"], ["P02", "Cahier", "3,20", "80"], ["P03", "Classeur", "4,90", "35"], ["P04", "Gomme", "0,80", "200"], ["P05", "Règle", "2,10", "60"]], cells: cells || {} });
  const abc = (r, l) => l.map(c => c + r);

  /* ===== Block 6 ===== */
  add({ id: "s2-ttc", t: "Text to Columns", sub: "Couper une colonne de texte en plusieurs colonnes",
    sheet: { cols: { A: 150, B: 80, C: 80, D: 80 }, rows: [["00421;Lille;120"], ["00387;Paris;95"], ["01204;Lyon;140"]] },
    steps: [
      { s: "Le fichier texte s’est mal chargé : tout est resté dans la colonne A, séparé par des points-virgules.", a: [["sel", "A1:A3"], ["wait", 500]] },
      { s: `On sélectionne la colonne, puis onglet Data, ${B("Text to Columns")}.`, a: go("Data", "Text to Columns") },
      { s: `${B("Delimited")} : un caractère sépare les données. Fixed width couperait à des positions fixes.`, a: [["dlg", { t: "Text to Columns - Step 1", w: 320, x: 340, b: ["Next >", "Cancel"], f: [{ t: "radio", l: "Type:", o: ["Delimited", "Fixed width"], s: 1 }] }], ["radio", 0, 0], ["btn", "Next >"]] },
      { s: `On coche le bon séparateur : ${B("Semicolon")}, le point-virgule.`, a: [["dlg", { t: "Text to Columns - Step 2", w: 300, x: 360, b: ["Next >", "Cancel"], f: [{ t: "chk", l: "Tab" }, { t: "chk", l: "Semicolon" }, { t: "chk", l: "Comma" }, { t: "chk", l: "Space" }] }], ["chk", 1, true], ["btn", "Next >"]] },
      { s: `Pour les codes, on choisit le format ${B("Text")}. Sinon, Excel enlève les zéros du début : 00421 devient 421.`, a: [["dlg", { t: "Text to Columns - Step 3", w: 320, x: 340, b: ["Finish", "Cancel"], f: [{ t: "radio", l: "Format:", o: ["General", "Text", "Date"], s: 0 }, { l: "Destination:", v: "$B$1", lw: 80 }] }], ["radio", 0, 1], ["btn", "Finish"], ["dlg", null]] },
      { s: "Chaque donnée a maintenant sa colonne. Attention : le résultat écrase ce qui se trouve à droite.", a: [["cells", { B1: "00421\u200b", C1: "Lille", D1: "120", B2: "00387\u200b", C2: "Paris", D2: "95", B3: "01204\u200b", C3: "Lyon", D3: "140" }, 90], ["sel", "B1:D3"]] }
    ] });
  add({ id: "s2-protect", t: "Protéger une feuille", sub: "Déverrouiller les cellules de saisie, puis Protect Sheet",
    sheet: { cols: { A: 100, B: 80 }, rows: [["<b>Prix</b>", "25"], ["<b>Quantité</b>", "800"], ["<b>Total</b>", "20 000"]], f: { B3: "=B1*B2" } },
    steps: [
      { s: "On veut laisser modifier le prix et la quantité, mais pas la formule du total.", a: [["sel", "B3"], ["wait", 500]] },
      { s: `Étape 1 : on sélectionne les cellules de saisie, Ctrl+1, onglet Protection, et on décoche ${B("Locked")}.`, a: [["sel", "B1:B2"], ["key", "Ctrl", "1"], ["dlg", { t: "Format Cells ▸ Protection", w: 280, x: 350, f: [{ t: "chk", l: "Locked", on: 1 }, { t: "chk", l: "Hidden" }] }], ["chk", 0, false], ["btn", "OK"], ["dlg", null]] },
      { s: `Pour l’instant, rien n’est protégé. Étape 2 : onglet Review, ${B("Protect Sheet")}.`, a: [...go("Review", "Protect Sheet"), ["dlg", { t: "Protect Sheet", w: 310, x: 340, f: [{ l: "Password:", v: "", lw: 70 }, { t: "chk", l: "Select locked cells", on: 1 }, { t: "chk", l: "Select unlocked cells", on: 1 }, { t: "chk", l: "Format cells" }] }]] },
      { s: "Le mot de passe est facultatif. Les cases disent ce qui reste permis. On valide.", a: [["fill", 0, "••••"], ["btn", "OK"], ["dlg", null]] },
      { s: "La quantité se modifie encore, et le total se recalcule.", a: [["sel", "B2"], ["set", "B2", "900", 1], ["set", "B3", "22 500", 1]] },
      { s: "Mais si on touche au total, Excel refuse. Pour tout débloquer : Review, Unprotect Sheet.", a: [["sel", "B3"], ["dlg", { t: "Microsoft Excel", w: 330, x: 300, b: ["OK"], f: [{ t: "msg", l: "The cell you're trying to change is on a protected sheet." }] }], ["wait", 1200], ["btn", "OK"], ["dlg", null]] }
    ] });
  add({ id: "s2-ranges", t: "Plages précises ou colonnes entières", sub: "Pourquoi C2:C5 vaut mieux que C:C",
    sheet: { cols: { A: 90, B: 80, C: 80, D: 20, E: 100, F: 80 }, hdr: 1, rows: [["Vendeur", "Région", "Ventes"], ["Alice", "Nord", "100"], ["Bruno", "Sud", "200"], ["Chloé", "Nord", "300"], ["David", "Est", "400"], ["", "", ""], ["<b>Total</b>", "", "1 000"]], cells: { E2: "<b>=SUM(C:C)</b>", E3: "<b>=SUM(C2:C5)</b>" } },
    steps: [
      { s: "On veut la somme des quatre ventes : 1 000. Plus bas dans la même colonne, il y a déjà un total.", a: [["sel", "C2:C5"], ["wait", 500]] },
      { s: "Avec la colonne entière, C:C, Excel additionne aussi ce total : 2 000. Le résultat est faux, sans message d’erreur.", a: [["type", "F2", "=SUM(C:C)", [["C:C", "C1:C11", 0]]], ["enter", "2 000", 1], ["mark", ["C7", "F2"], "hit"]] },
      { s: `Avec une ${B("plage précise")}, C2 à C5, on obtient bien 1 000.`, a: [["clr"], ["unmark"], ["type", "F3", "=SUM(C2:C5)", [["C2:C5", "C2:C5", 2]]], ["enter", "1 000", 1], ["mark", ["F3"], "ok"]] },
      { s: "Autres risques : une référence circulaire si la formule est dans la colonne C, et un calcul plus lent.", a: [["clr"], ["note", "Formule dans C + plage C:C<br>→ <b>référence circulaire</b>", "C7", "r"]] },
      { s: "Pour sélectionner vite la bonne plage : Ctrl, Shift et flèche du bas. Et on la bloque avec F4 avant de recopier.", a: [["note", null], ["sel", "C2"], ["key", "Ctrl", "Shift", "↓"], ["sel", "C2:C5"]] }
    ] });

  /* ===== Block 7 ===== */
  add({ id: "s2-condfmt", t: "Mise en forme conditionnelle", sub: "Colorer des cellules, puis des lignes entières",
    sheet: VENTES(),
    steps: [
      { s: `La ${B("mise en forme conditionnelle")} colore les cellules selon leur valeur. Exemple : les montants de plus de 200.`, a: [["sel", "C2:C9"], ["wait", 400]] },
      { s: `Home, Conditional Formatting, Highlight Cells Rules, ${B("Greater Than")}, et on tape 200.`, a: [["press", ".xv-b[data-b=\"Conditional Formatting\"]"], ["menu", ".xv-b[data-b=\"Conditional Formatting\"]", ["Highlight Cells Rules ▸ Greater Than…", "Top/Bottom Rules", "Data Bars", "Color Scales", "Icon Sets", "New Rule…", "Manage Rules…"]], ["pick", "Highlight Cells Rules ▸ Greater Than…"], ["dlg", { t: "Greater Than", w: 290, x: 380, f: [{ l: "Greater than:", v: "", lw: 90 }] }], ["fill", 0, "200"], ["btn", "OK"], ["dlg", null], ["mark", ["C3", "C7", "C8"], "hit"]] },
      { s: "Si une valeur change, la couleur suit : 120 devient 500, la cellule se colore.", a: [["sel", "C2"], ["set", "C2", "500", 1], ["mark", ["C2"], "hit"], ["wait", 700], ["set", "C2", "120", 1], ["unmark"]] },
      { s: `Pour colorer la ${B("ligne entière")}, on sélectionne tout le tableau, puis New Rule, Use a formula.`, a: [["sel", "A2:C9"], ["press", ".xv-b[data-b=\"Conditional Formatting\"]"], ["menu", ".xv-b[data-b=\"Conditional Formatting\"]", ["Highlight Cells Rules", "New Rule…", "Manage Rules…"]], ["pick", "New Rule…"], ["dlg", { t: "New Formatting Rule", w: 340, x: 350, f: [{ t: "msg", l: "Use a formula to determine which cells to format" }, { l: "Formula:", v: "", lw: 60 }] }]] },
      { s: `La formule est écrite pour la première ligne : =$C2>200. Le ${B("dollar devant C")} garde la colonne C pour toutes les cellules de la ligne.`, a: [["fill", 1, "=$C2>200"], ["btn", "OK"], ["dlg", null], ["mark", [...abc(3, ["A", "B", "C"]), ...abc(7, ["A", "B", "C"]), ...abc(8, ["A", "B", "C"])], "hit"]] },
      { s: "Pour modifier ou supprimer une règle : Conditional Formatting, Manage Rules.", a: [["note", "Conditional Formatting ▸ <b>Manage Rules</b>", "C5", "r"]] }
    ] });
  add({ id: "s2-vlookup", t: "VLOOKUP et HLOOKUP", sub: "Valeur exacte, valeur approchée, tableau horizontal",
    sheet: PROD({ F1: "<b>Dès</b>", G1: "<b>Taux</b>", F2: "0", G2: "0 %", F3: "1 000", G3: "3 %", F4: "5 000", G4: "5 %", F5: "10 000", G5: "8 %", A8: "<b>Prix P03</b>", F8: "<b>Taux 6 200</b>" }, { F: 90, G: 90 }),
    steps: [
      { s: `${B("VLOOKUP")} cherche une valeur dans la première colonne d’un tableau, et renvoie une colonne plus à droite.`, a: [["sel", "A1:D6"], ["wait", 400]] },
      { s: "La valeur cherchée, P03, puis le tableau entier, bloqué avec des dollars.", a: [["type", "B8", "=VLOOKUP(\"P03\", $A$2:$D$6", [["\"P03\"", null, 0], ["$A$2:$D$6", "A2:D6", 1]]]] },
      { s: `Puis le ${B("numéro de la colonne")} : 3, le prix. Et ${B("FALSE")}, pour une valeur exacte.`, a: [["type", "B8", ", 3, FALSE)", [["3", "C2:C6", 2], ["FALSE", null, 3]]], ["mark", ["A4", "C4"], "hit"], ["enter", "4,90"]] },
      { s: "Si on oublie FALSE, Excel cherche une valeur approchée et peut renvoyer un résultat faux, sans erreur.", a: [["note", "Sans <b>FALSE</b> : valeur approchée !", "B8", "r"]] },
      { s: `La valeur approchée sert pour des ${B("tranches")}. Pour 6 200, avec TRUE, Excel prend la plus grande valeur inférieure ou égale : 5 000, donc 5 %.`, a: [["note", null], ["unmark"], ["type", "G8", "=VLOOKUP(6200, F2:G5, 2, TRUE)", [["F2:G5", "F2:G5", 1], ["TRUE", null, 3]]], ["mark", ["F4", "G4"], "hit"], ["enter", "5 %"]] },
      { s: `${B("HLOOKUP")} fait la même chose quand les titres sont sur la première ligne : on donne un numéro de ligne, au lieu d’un numéro de colonne.`, a: [["unmark"], ["note", "=HLOOKUP(\"Fév\", A1:D3, <b>3</b>, FALSE)<br>→ ligne 3 du tableau", "B8", "b"]] }
    ] });
  add({ id: "s2-indexmatch", t: "MATCH, INDEX et IFERROR", sub: "Trouver une position, renvoyer la valeur, gérer l’erreur",
    sheet: PROD({ F2: "<b>MATCH</b>", F3: "<b>INDEX</b>", F4: "<b>Code Gomme</b>", F5: "<b>Code Stylet</b>" }, { F: 100, G: 110 }),
    steps: [
      { s: `${B("MATCH")} donne la position d’une valeur dans une liste. P03 est à la troisième place.`, a: [["type", "G2", "=MATCH(\"P03\", A2:A6, 0)", [["A2:A6", "A2:A6", 0]]], ["mark", ["A4"], "hit"], ["enter", "3"]] },
      { s: "Le zéro final demande une valeur exacte. Et c’est la position dans la plage, pas le numéro de ligne de la feuille.", a: [["note", "3<sup>e</sup> de A2:A6, mais ligne <b>4</b> de la feuille", "A4", "r"]] },
      { s: `${B("INDEX")} fait l’inverse : on donne une position, il renvoie la valeur. Troisième ligne, deuxième colonne : Classeur.`, a: [["note", null], ["unmark"], ["type", "G3", "=INDEX(A2:D6, 3, 2)", [["A2:D6", "A2:D6", 0]]], ["mark", ["B4"], "hit"], ["enter", "Classeur"]] },
      { s: `Ensemble, ils cherchent dans tous les sens. Ici le code est ${B("à gauche")} du produit : VLOOKUP ne saurait pas faire.`, a: [["unmark"], ["type", "G4", "=INDEX(A2:A6, MATCH(\"Gomme\", B2:B6, 0))", [["A2:A6", "A2:A6", 0], ["B2:B6", "B2:B6", 1]]]] },
      { s: "MATCH trouve Gomme en quatrième position, INDEX renvoie le quatrième code : P04.", a: [["mark", ["B5", "A5"], "hit"], ["enter", "P04"]] },
      { s: `Si le produit n’existe pas, on obtient #N/A. Avec ${B("IFERROR")}, on affiche un texte à la place.`, a: [["unmark"], ["sel", "G5"], ["set", "G5", "#N/A", 1], ["wait", 700], ["type", "G5", "=IFERROR(INDEX(A2:A6, MATCH(\"Stylet\", B2:B6, 0)), \"Introuvable\")"], ["enter", "Introuvable"]] }
    ] });
  add({ id: "s2-is", t: "ISTEXT, ISNUMBER, ISERROR…", sub: "Tester le contenu d’une cellule",
    sheet: { cols: { A: 90, B: 84, C: 94, D: 84, E: 84, F: 84 }, hdr: 1, rows: [["Contenu", "ISTEXT", "ISNUMBER", "ISBLANK", "ISERROR", "ISERR"], ["Lille"], ["120"], [""], ["#N/A"], ["#DIV/0!"]] },
    steps: [
      { s: "Ces fonctions répondent TRUE ou FALSE à une question sur la cellule.", a: [["sel", "A2:A6"], ["wait", 400]] },
      { s: `${B("ISTEXT")} : est-ce du texte ? Oui pour Lille, non pour les autres.`, a: [["type", "B2", "=ISTEXT(A2)", [["A2", "A2", 0]]], ["enter", "TRUE"], ["cells", { B3: "FALSE", B4: "FALSE", B5: "FALSE", B6: "FALSE" }, 90], ["mark", ["B2"], "ok"]] },
      { s: `${B("ISNUMBER")} : est-ce un nombre ? Oui pour 120.`, a: [["type", "C2", "=ISNUMBER(A2)", [["A2", "A2", 0]]], ["enter", "FALSE"], ["cells", { C3: "TRUE", C4: "FALSE", C5: "FALSE", C6: "FALSE" }, 90], ["mark", ["C3"], "ok"]] },
      { s: `${B("ISBLANK")} : est-ce vide ? Oui pour A4. ISNONTEXT, lui, dit TRUE pour tout ce qui n’est pas du texte, cellule vide comprise.`, a: [["type", "D2", "=ISBLANK(A2)", [["A2", "A2", 0]]], ["enter", "FALSE"], ["cells", { D3: "FALSE", D4: "TRUE", D5: "FALSE", D6: "FALSE" }, 90], ["mark", ["D4"], "ok"]] },
      { s: `${B("ISERROR")} repère toutes les erreurs.`, a: [["type", "E2", "=ISERROR(A2)", [["A2", "A2", 0]]], ["enter", "FALSE"], ["cells", { E3: "FALSE", E4: "FALSE", E5: "TRUE", E6: "TRUE" }, 90], ["mark", ["E5", "E6"], "ok"]] },
      { s: `${B("ISERR")} aussi, sauf une : #N/A. C’est toute la différence entre les deux.`, a: [["type", "F2", "=ISERR(A2)", [["A2", "A2", 0]]], ["enter", "FALSE"], ["cells", { F3: "FALSE", F4: "FALSE", F5: "FALSE", F6: "TRUE" }, 90], ["mark", ["F6"], "ok"], ["mark", ["F5"], "hit"]] }
    ] });
  add({ id: "s2-case", t: "TRIM, UPPER, LOWER, PROPER", sub: "Nettoyer des noms mal saisis",
    sheet: { cols: { A: 150, B: 130, C: 130 }, hdr: 1, rows: [["Nom saisi", "TRIM", "PROPER"], ["\u00a0\u00a0marie \u00a0\u00a0DUPONT"], ["paul martin\u00a0\u00a0"]] },
    steps: [
      { s: "Ces noms ont été mal saisis : espaces en trop, majuscules au hasard.", a: [["sel", "A2:A3"], ["wait", 500]] },
      { s: `${B("TRIM")} enlève les espaces au début, à la fin, et en double entre les mots.`, a: [["type", "B2", "=TRIM(A2)", [["A2", "A2", 0]]], ["enter", "marie DUPONT"], ["set", "B3", "paul martin", 1]] },
      { s: `${B("PROPER")} met une majuscule au début de chaque mot.`, a: [["type", "C2", "=PROPER(B2)", [["B2", "B2", 0]]], ["enter", "Marie Dupont"], ["set", "C3", "Paul Martin", 1]] },
      { s: "On peut tout faire en une formule : PROPER de TRIM.", a: [["setbuf", "C2", "=PROPER(TRIM(A2))", [["A2", "A2", 0]]], ["wait", 1200], ["enter", "Marie Dupont"]] },
      { s: `${B("UPPER")} met tout en majuscules, ${B("LOWER")} tout en minuscules.`, a: [["type", "B5", "=UPPER(C2)", [["C2", "C2", 0]]], ["enter", "MARIE DUPONT"], ["type", "B6", "=LOWER(C2)", [["C2", "C2", 0]]], ["enter", "marie dupont"]] }
    ] });
  add({ id: "s2-extract", t: "LEFT, RIGHT, MID, FIND, LEN", sub: "Découper une référence et séparer prénom et nom",
    sheet: { cols: { A: 130, B: 170, C: 100 }, rows: [["REF-2027-LIL"], [""], [""], [""], [""], ["Marie Dupont"]] },
    steps: [
      { s: `${B("LEFT")} garde le début du texte. Trois caractères : REF. ${B("RIGHT")} garde la fin : LIL.`, a: [["type", "B1", "=LEFT(A1, 3)", [["A1", "A1", 0]]], ["enter", "REF"], ["type", "B2", "=RIGHT(A1, 3)", [["A1", "A1", 0]]], ["enter", "LIL"]] },
      { s: `${B("MID")} prend un morceau au milieu : à partir du cinquième caractère, quatre caractères. 2027.`, a: [["type", "B3", "=MID(A1, 5, 4)", [["A1", "A1", 0], ["5", null, 1], ["4", null, 2]]], ["enter", "2027\u200b"]] },
      { s: `${B("FIND")} donne la position d’un caractère : le premier tiret est en quatrième position. SEARCH fait pareil, sans distinguer les majuscules.`, a: [["type", "B4", "=FIND(\"-\", A1)", [["A1", "A1", 0]]], ["enter", "4"]] },
      { s: "Pour le prénom, la longueur change à chaque ligne. On cherche donc l’espace, et on garde tout ce qui est avant.", a: [["type", "B6", "=LEFT(A6, FIND(\" \", A6)-1)", [["A6", "A6", 0]]], ["enter", "Marie"], ["note", "Espace en position 6 → 6 − 1 = <b>5</b> lettres", "B6", "b"]] },
      { s: `Pour le nom : ${B("LEN")} compte tous les caractères, 12. On enlève la position de l’espace, 6 : il reste 6 lettres à droite.`, a: [["note", null], ["type", "B7", "=RIGHT(A6, LEN(A6)-FIND(\" \", A6))", [["A6", "A6", 0]]], ["enter", "Dupont"], ["note", "12 − 6 = <b>6</b>", "B7", "r"]] }
    ] });
  add({ id: "s2-join", t: "&, CONCAT et TEXTJOIN", sub: "Assembler des textes, avec ou sans séparateur",
    sheet: { cols: { A: 80, B: 80, C: 80, D: 200 }, hdr: 1, rows: [["Prénom", "Nom", "Ville", "Résultat"], ["Marie", "Dupont", "Lille"], ["Paul", "", "Paris"]] },
    steps: [
      { s: `Le signe ${B("&")} colle des textes. Il faut ajouter l’espace soi-même, entre guillemets.`, a: [["type", "D2", "=A2&\" \"&B2", [["A2", "A2", 0], ["B2", "B2", 1]]], ["enter", "Marie Dupont"]] },
      { s: "CONCATENATE fait exactement la même chose, en plus long.", a: [["setbuf", "D2", "=CONCATENATE(A2, \" \", B2)", [["A2", "A2", 0], ["B2", "B2", 1]]], ["wait", 1100], ["enter", "Marie Dupont"]] },
      { s: `${B("CONCAT")} accepte une plage entière, mais sans séparateur : tout est collé.`, a: [["type", "D4", "=CONCAT(A2:C2)", [["A2:C2", "A2:C2", 0]]], ["enter", "MarieDupontLille"]] },
      { s: `${B("TEXTJOIN")} ajoute un séparateur. D’abord le séparateur, puis TRUE pour sauter les cellules vides, puis la plage.`, a: [["type", "D5", "=TEXTJOIN(\", \", TRUE, A2:C2)", [["\", \"", null, 1], ["TRUE", null, 2], ["A2:C2", "A2:C2", 0]]], ["enter", "Marie, Dupont, Lille"]] },
      { s: "Pour Paul, le nom est vide. Grâce à TRUE, il n’y a pas de double virgule.", a: [["type", "D6", "=TEXTJOIN(\", \", TRUE, A3:C3)", [["A3:C3", "A3:C3", 0]]], ["enter", "Paul, Paris"], ["mark", ["D6"], "ok"]] }
    ] });
  add({ id: "s2-text", t: "TEXT, VALUE, REPT, REPLACE, SUBSTITUTE", sub: "Convertir et remplacer du texte",
    sheet: { cols: { A: 120, B: 230, C: 100 }, rows: [["0,256"], ["REF-2027-LIL"], [""], ["4"]] },
    steps: [
      { s: `${B("TEXT")} transforme un nombre en texte mis en forme. Ici, un pourcentage avec une décimale.`, a: [["type", "B1", "=TEXT(A1, \"0.0%\")", [["A1", "A1", 0]]], ["enter", "25.6%\u200b"], ["note", "C’est du <b>texte</b> : SUM l’ignore", "B1", "r"]] },
      { s: `${B("VALUE")} fait l’inverse : du texte vers un nombre. Utile après MID, qui renvoie toujours du texte.`, a: [["note", null], ["type", "B2", "=VALUE(MID(A2, 5, 4))", [["A2", "A2", 0]]], ["enter", "2027"]] },
      { s: `${B("REPLACE")} remplace à une position : à partir du cinquième caractère, quatre caractères.`, a: [["type", "B3", "=REPLACE(A2, 5, 4, \"2028\")", [["A2", "A2", 0]]], ["enter", "REF-2028-LIL"]] },
      { s: `${B("SUBSTITUTE")} remplace un texte précis, où qu’il soit. Tous les tirets deviennent des barres.`, a: [["type", "B5", "=SUBSTITUTE(A2, \"-\", \"/\")", [["A2", "A2", 0]]], ["enter", "REF/2027/LIL"]] },
      { s: `${B("REPT")} répète un texte. Quatre étoiles pour une note de 4.`, a: [["type", "B6", "=REPT(\"★\", A4)", [["A4", "A4", 0]]], ["enter", "★★★★"]] }
    ] });
  add({ id: "s2-validation", t: "Data Validation", sub: "N’accepter que des notes entre 0 et 20",
    sheet: { cols: { A: 90, B: 80, C: 80 }, hdr: 1, rows: [["Étudiant", "Note"], ["Léa", "15"], ["Hugo", "25"], ["Inès", "12"], ["Tom", ""]] },
    steps: [
      { s: `${B("Data Validation")} limite ce qu’on peut taper. Ici : des notes entières entre 0 et 20.`, a: [["sel", "B2:B5"], ...go("Data", "Data Validation")] },
      { s: "On choisit Whole number, puis le minimum et le maximum.", a: [["dlg", { t: "Data Validation", w: 300, x: 360, f: [{ l: "Allow:", v: "Any value", lw: 70 }, { l: "Minimum:", v: "", lw: 70 }, { l: "Maximum:", v: "", lw: 70 }] }], ["fill", 0, "Whole number"], ["fill", 1, "0"], ["fill", 2, "20"], ["btn", "OK"], ["dlg", null]] },
      { s: "Maintenant, si on tape 30, Excel refuse.", a: [["sel", "B5"], ["set", "B5", "30", 1], ["dlg", { t: "Microsoft Excel", w: 330, x: 320, b: ["Retry", "Cancel"], f: [{ t: "msg", l: "This value doesn't match the data validation restrictions defined for this cell." }] }], ["wait", 1300], ["btn", "Cancel"], ["dlg", null], ["set", "B5", ""]] },
      { s: "Mais le 25 de Hugo était déjà là : la règle ne l’a pas signalé.", a: [["sel", "B3"], ["mark", ["B3"], "hit"]] },
      { s: `Pour le repérer : Data Validation, ${B("Circle Invalid Data")}. Excel entoure les valeurs interdites.`, a: [["press", ".xv-b[data-b=\"Data Validation\"]"], ["menu", ".xv-b[data-b=\"Data Validation\"]", ["Data Validation…", "Circle Invalid Data", "Clear Validation Circles"]], ["pick", "Circle Invalid Data"], ["box", "B3", 4]] },
      { s: "Avec Allow, List, on obtient un menu déroulant : la source est une plage, ou des choix séparés par des virgules.", a: [["note", "Allow : <b>List</b><br>Source : Oui,Non", "B5", "r"]] }
    ] });
  add({ id: "s2-duplicates", t: "Remove Duplicates", sub: "Supprimer les lignes en double",
    sheet: { cols: { A: 90, B: 90 }, hdr: 1, rows: [["Client", "Ville"], ["Alice", "Lille"], ["Bruno", "Paris"], ["Alice", "Lille"], ["Alice", "Lyon"], ["Bruno", "Paris"]] },
    steps: [
      { s: "Cette liste contient des doublons : Alice Lille et Bruno Paris apparaissent deux fois.", a: [["sel", "A1:B6"], ["mark", ["A4", "B4", "A6", "B6"], "hit"]] },
      { s: `Data, ${B("Remove Duplicates")}. On indique que la première ligne contient les titres.`, a: [...go("Data", "Remove Duplicates"), ["dlg", { t: "Remove Duplicates", w: 270, x: 380, f: [{ t: "chk", l: "My data has headers", on: 1 }, { t: "chk", l: "Client", on: 1 }, { t: "chk", l: "Ville", on: 1 }] }]] },
      { s: "Les colonnes cochées sont comparées : une ligne est un doublon si elles sont toutes identiques.", a: [["wait", 900], ["btn", "OK"], ["dlg", null], ["unmark"], ["cells", { A4: "Alice", B4: "Lyon", A5: "", B5: "", A6: "", B6: "" }, 90]] },
      { s: "Il reste trois lignes. Alice Lyon est gardée : la ville est différente.", a: [["sel", "A2:B4"], ["mark", ["A4", "B4"], "ok"]] },
      { s: "Si on avait coché seulement Client, Alice Lyon aurait disparu aussi. Et la suppression est définitive : mieux vaut travailler sur une copie.", a: [["note", "Seulement <b>Client</b> coché → 2 lignes", "B4", "r"]] }
    ] });

  /* ===== Block 8 ===== */
  add({ id: "s2-rank", t: "RANK.EQ et RANK.AVG", sub: "Classer sans trier, et gérer les ex æquo",
    sheet: { cols: { A: 80, B: 60, C: 90, D: 90 }, hdr: 1, rows: [["Étudiant", "Note", "RANK.EQ", "RANK.AVG"], ["Léa", "17"], ["Hugo", "12"], ["Inès", "15"], ["Tom", "12"], ["Zoé", "9"]] },
    steps: [
      { s: `${B("RANK.EQ")} donne le rang d’une note dans la liste, sans la trier.`, a: [["type", "C2", "=RANK.EQ(B2, $B$2:$B$6", [["B2", "B2", 0], ["$B$2:$B$6", "B2:B6", 1]]]] },
      { s: "La liste est bloquée avec des dollars, pour pouvoir recopier. Le zéro final : la plus grande note est première.", a: [["type", "C2", ", 0)", [["0", null, 2]]], ["enter", "1"], ["filldown", "C2", "C6", { C3: "3", C4: "2", C5: "3", C6: "5" }, {}]] },
      { s: "Hugo et Tom ont 12 tous les deux : ils sont troisièmes ex æquo. Il n’y a pas de quatrième, Zoé est cinquième.", a: [["mark", ["C3", "C5"], "hit"], ["mark", ["C6"], "ok"]] },
      { s: `${B("RANK.AVG")} donne aux ex æquo la moyenne de leurs rangs : 3 et 4, donc 3,5.`, a: [["unmark"], ["type", "D2", "=RANK.AVG(B2, $B$2:$B$6, 0)", [["B2", "B2", 0], ["$B$2:$B$6", "B2:B6", 1]]], ["enter", "1"], ["filldown", "D2", "D6", { D3: "3,5", D4: "2", D5: "3,5", D6: "5" }, {}], ["mark", ["D3", "D5"], "hit"]] },
      { s: "Avec 1 à la place de 0, la plus petite valeur est première : utile pour des temps de course.", a: [["unmark"], ["note", "order = <b>1</b> → le plus petit est 1<sup>er</sup>", "D4", "r"]] }
    ] });
  add({ id: "s2-round", t: "ROUND, MROUND, CEILING, FLOOR", sub: "Arrondir à une décimale ou à un multiple",
    sheet: { cols: { A: 100, B: 190, C: 90 }, rows: [["1234,567"], [""], ["12,301"], ["12,39"], ["17"]] },
    steps: [
      { s: `${B("ROUND")} arrondit au plus proche. Avec 1 : une décimale.`, a: [["type", "B1", "=ROUND(A1, 1)", [["A1", "A1", 0]]], ["enter", "1234,6"]] },
      { s: "Un nombre négatif arrondit avant la virgule : moins 2, à la centaine. 1 200.", a: [["type", "B2", "=ROUND(A1, -2)", [["A1", "A1", 0]]], ["enter", "1200"]] },
      { s: `${B("ROUNDUP")} s’éloigne toujours de zéro : 12,301 devient 12,4. ${B("ROUNDDOWN")} va vers zéro : 12,39 devient 12,3.`, a: [["type", "B3", "=ROUNDUP(A3, 1)", [["A3", "A3", 0]]], ["enter", "12,4"], ["type", "B4", "=ROUNDDOWN(A4, 1)", [["A4", "A4", 0]]], ["enter", "12,3"]] },
      { s: `${B("MROUND")} arrondit au multiple le plus proche. 17, par paquets de 5 : 15.`, a: [["type", "B5", "=MROUND(A5, 5)", [["A5", "A5", 0], ["5", null, 1]]], ["enter", "15"]] },
      { s: `${B("CEILING")} prend le multiple supérieur : 20. ${B("FLOOR")}, le multiple inférieur : 15.`, a: [["type", "B6", "=CEILING(A5, 5)", [["A5", "A5", 0]]], ["enter", "20"], ["type", "B7", "=FLOOR(A5, 5)", [["A5", "A5", 0]]], ["enter", "15"]] }
    ] });
  add({ id: "s2-aggregate", t: "AGGREGATE", sub: "Une somme qui ignore les erreurs",
    sheet: { cols: { A: 80, B: 80, C: 20, D: 110, E: 100 }, hdr: 1, rows: [["Mois", "CA"], ["Jan", "10"], ["Fév", "20"], ["Mar", "#N/A"], ["Avr", "30"], ["Mai", "40"]], cells: { D2: "<b>SUM</b>", D3: "<b>AGGREGATE</b>", D4: "<b>2<sup>e</sup> plus grand</b>" } },
    steps: [
      { s: "Une seule erreur dans la colonne, et SUM renvoie aussi une erreur.", a: [["type", "E2", "=SUM(B2:B6)", [["B2:B6", "B2:B6", 0]]], ["enter", "#N/A"], ["mark", ["B4", "E2"], "hit"]] },
      { s: `${B("AGGREGATE")} : le premier argument choisit le calcul. 9, c’est la somme.`, a: [["unmark"], ["type", "E3", "=AGGREGATE(9", [["9", null, 0]]], ["note", "1 AVERAGE · 4 MAX · 5 MIN<br><b>9 SUM</b> · 14 LARGE · 15 SMALL", "E3", "b"]] },
      { s: "Le deuxième dit quoi ignorer : 5, les lignes masquées ; 6, les erreurs ; 7, les deux.", a: [["note", null], ["type", "E3", ", 6", [["6", null, 1]]], ["note", "5 lignes masquées · <b>6 erreurs</b> · 7 les deux", "E3", "b"]] },
      { s: "Puis la plage. Résultat : 100, l’erreur est ignorée.", a: [["note", null], ["type", "E3", ", B2:B6)", [["B2:B6", "B2:B6", 2]]], ["mark", ["B4"], "no"], ["enter", "100"], ["mark", ["E3"], "ok"]] },
      { s: "Avec 14, LARGE, on ajoute le rang à la fin : la deuxième plus grande valeur, 30.", a: [["unmark"], ["type", "E4", "=AGGREGATE(14, 6, B2:B6, 2)", [["B2:B6", "B2:B6", 2]]], ["enter", "30"]] }
    ] });
  add({ id: "s2-mod", t: "MOD", sub: "Le reste d’une division, et une ligne sur deux colorée",
    sheet: VENTES({ E2: "<b>17 ÷ 5</b>" }, { E: 90, F: 100 }),
    steps: [
      { s: `${B("MOD")} donne le reste d’une division. 17 divisé par 5 : 3 fois 5, et il reste 2.`, a: [["type", "F2", "=MOD(17, 5)", [["17", null, 0], ["5", null, 1]]], ["enter", "2"]] },
      { s: "MOD d’un nombre par 2 vaut 0 si le nombre est pair, 1 s’il est impair.", a: [["note", "MOD(8, 2) = <b>0</b><br>MOD(9, 2) = <b>1</b>", "F2", "b"]] },
      { s: "On s’en sert pour colorer une ligne sur deux. On sélectionne le tableau, Conditional Formatting, New Rule, Use a formula.", a: [["note", null], ["sel", "A2:C9"], ["press", ".xv-b[data-b=\"Conditional Formatting\"]"], ["dlg", { t: "New Formatting Rule", w: 330, x: 370, f: [{ t: "msg", l: "Use a formula to determine which cells to format" }, { l: "Formula:", v: "", lw: 60 }] }]] },
      { s: "La formule : MOD du numéro de ligne par 2, égal à 0. ROW donne le numéro de la ligne.", a: [["fill", 1, "=MOD(ROW(),2)=0"], ["btn", "OK"], ["dlg", null]] },
      { s: "Les lignes paires se colorent : 2, 4, 6 et 8.", a: [["mark", [2, 4, 6, 8].flatMap(r => abc(r, ["A", "B", "C"])), "tb"]] }
    ] });
  add({ id: "s2-unique", t: "Tableaux dynamiques et UNIQUE", sub: "Une formule qui déborde, une liste sans doublons",
    sheet: { cols: { A: 90, B: 20, C: 110, D: 20, E: 130 }, hdr: 1, rows: [["Client", "", "UNIQUE", "", "Une seule fois"], ["Alice"], ["Bruno"], ["Alice"], ["Chloé"], ["Bruno"], ["David"]] },
    steps: [
      { s: "Dans Excel 365, une seule formule peut remplir plusieurs cellules : on dit que le résultat déborde.", a: [["sel", "A2:A7"], ["wait", 400]] },
      { s: `${B("UNIQUE")} renvoie chaque client une fois : quatre noms, à partir d’une seule formule en C2.`, a: [["type", "C2", "=UNIQUE(A2:A7)", [["A2:A7", "A2:A7", 0]]], ["enter", "Alice"], ["cells", { C3: "Bruno", C4: "Chloé", C5: "David" }, 130], ["box", "C2:C5", 0, "spill"]] },
      { s: `Avec TRUE en troisième argument, on garde seulement ceux qui n’apparaissent ${B("qu’une fois")} au départ : Chloé et David.`, a: [["clr"], ["type", "E2", "=UNIQUE(A2:A7, FALSE, TRUE)", [["A2:A7", "A2:A7", 0], ["TRUE", null, 2]]], ["mark", ["A5", "A7"], "hit"], ["enter", "Chloé"], ["set", "E3", "David", 1], ["box", "E2:E3", 0, "spill"]] },
      { s: "Si une cellule gêne dans la zone du résultat, Excel affiche #SPILL!.", a: [["clr"], ["unmark"], ["sel", "C4"], ["set", "C4", "note", 1], ["set", "C3", ""], ["set", "C5", ""], ["set", "C2", "#SPILL!", 1], ["mark", ["C4"], "hit"]] },
      { s: "On vide la cellule, et le résultat revient. Pour parler de tout le résultat : C2 suivi d’un dièse.", a: [["unmark"], ["set", "C2", "Alice", 1], ["set", "C3", "Bruno", 1], ["set", "C4", "Chloé", 1], ["set", "C5", "David", 1], ["note", "=COUNTA(<b>C2#</b>) → 4", "C5", "b"]] }
    ] });
  add({ id: "s2-sort", t: "SORT et SORTBY", sub: "Trier avec une formule, sans toucher à l’original",
    sheet: VENTES({}, { D: 16, E: 62, F: 80, G: 66 }),
    steps: [
      { s: `${B("SORT")} renvoie la plage triée, sans changer l’original. Les titres ne font pas partie de la plage.`, a: [["type", "E2", "=SORT(A2:C9", [["A2:C9", "A2:C9", 0]]]] },
      { s: "Puis le numéro de la colonne de tri, 3, et l’ordre : moins 1, du plus grand au plus petit.", a: [["type", "E2", ", 3, -1)", [["3", null, 1], ["-1", null, 2]]], ["enter", "Nord"], ["cells", { F2: "Classeurs", G2: "410", E3: "Sud", F3: "Cahiers", G3: "340", E4: "Est", F4: "Cahiers", G4: "260", E5: "Nord", F5: "Cahiers", G5: "200", E6: "Sud", F6: "Classeurs", G6: "180", E7: "Sud", F7: "Stylos", G7: "150", E8: "Nord", F8: "Stylos", G8: "120", E9: "Est", F9: "Stylos", G9: "90" }, 35], ["box", "E2:G9", 0, "spill"]] },
      { s: "Pour deux critères, on met des accolades : par région, puis par montant décroissant.", a: [["note", "=SORT(A2:C9, <b>{1,3}</b>, <b>{1,-1}</b>)", "G4", "r"], ["wait", 1200]] },
      { s: `${B("SORTBY")} trie selon une autre plage. Ici, on affiche région et produit, triés par montant, sans montrer les montants.`, a: [["note", null], ["clr"], ["cells", { G2: "", G3: "", G4: "", G5: "", G6: "", G7: "", G8: "", G9: "" }, 5], ["setbuf", "E2", "=SORTBY(A2:B9, C2:C9, -1)", [["A2:B9", "A2:B9", 0], ["C2:C9", "C2:C9", 1]]], ["wait", 1400], ["enter", "Nord"], ["box", "E2:F9", 0, "spill"]] },
      { s: "La plage de tri doit avoir le même nombre de lignes que la plage à trier.", a: [["clr"], ["note", "A2:B9 et C2:C9 : <b>8 lignes</b> chacune", "F9", "r"]] }
    ] });
  const FO = o => [].concat(...o.map((r, i) => [["E" + (i + 2), r[0]], ["F" + (i + 2), r[1]], ["G" + (i + 2), r[2]]]));
  const FILL = o => { const m = {}; for (let r = 2; r <= 9; r++) ["E", "F", "G"].forEach(c => m[c + r] = ""); FO(o).forEach(([k, v]) => m[k] = v); return m; };
  const pick = (...i) => i.map(k => DATA[k - 1]);
  const hl = (...i) => ["mark", i.flatMap(k => abc(k + 1, ["A", "B", "C"])), "hit"];
  const fi = (sign, ...i) => [["clr"], ["unmark"], ["cells", FILL([]), 3], ["setbuf", "E2", `=FILTER(A2:C9, (A2:A9="Nord")${sign}(B2:B9="Stylos"))`, [["(A2:A9=\"Nord\")", "A2:A9", 0], ["(B2:B9=\"Stylos\")", "B2:B9", 1]]], ["wait", 900], hl(...i), ["enter", DATA[i[0] - 1][0]], ["cells", FILL(pick(...i)), 5]];
  add({ id: "s2-filter", t: "FILTER et ses combinaisons", sub: "Conditions avec +, *, =, − et >",
    sheet: VENTES({}, { D: 16, E: 62, F: 80, G: 66 }),
    steps: [
      { s: `${B("FILTER")} garde les lignes qui remplissent une condition : ici, les ventes du Nord.`, a: [["type", "E2", "=FILTER(A2:C9, A2:A9=\"Nord\", \"Aucun\")", [["A2:C9", "A2:C9", 0], ["A2:A9", "A2:A9", 1]]], hl(1, 3, 6), ["enter", "Nord"], ["cells", FILL(pick(1, 3, 6)), 5]] },
      { s: `Avec deux conditions, chacune entre parenthèses. Le ${B("plus")} veut dire OU : Nord, ou Stylos. Cinq lignes.`, a: fi("+", 1, 3, 4, 5, 6) },
      { s: `L’${B("étoile")} veut dire ET : Nord et Stylos. Une seule ligne.`, a: fi("*", 1) },
      { s: `Le signe ${B("égal")} : les deux conditions vraies, ou les deux fausses. Quatre lignes.`, a: fi("=", 1, 2, 7, 8) },
      { s: `Le ${B("moins")} : une seule des deux conditions, mais pas les deux.`, a: fi("-", 3, 4, 5, 6) },
      { s: `Le signe ${B("supérieur")} : la première, mais pas la deuxième. Les ventes du Nord qui ne sont pas des stylos.`, a: fi(">", 3, 6) }
    ] });
  add({ id: "s2-transpose", t: "TRANSPOSE", sub: "Échanger lignes et colonnes en gardant le lien",
    sheet: { cols: { A: 80, B: 80, C: 80, D: 80 }, rows: [["<b>Mois</b>", "<b>CA</b>"], ["Jan", "100"], ["Fév", "120"], ["Mar", "115"]] },
    steps: [
      { s: `${B("TRANSPOSE")} échange les lignes et les colonnes.`, a: [["sel", "A1:B4"], ["wait", 400]] },
      { s: "On donne la plage, quatre lignes sur deux colonnes…", a: [["type", "A7", "=TRANSPOSE(A1:B4)", [["A1:B4", "A1:B4", 0]]]] },
      { s: "…et le résultat déborde sur deux lignes et quatre colonnes.", a: [["enter", "Mois"], ["cells", { B7: "Jan", C7: "Fév", D7: "Mar", A8: "CA", B8: "100", C8: "120", D8: "115" }, 90], ["box", "A7:D8", 0, "spill"]] },
      { s: "Le lien est gardé : si février change dans l’original, le résultat change aussi.", a: [["clr"], ["sel", "B3"], ["set", "B3", "200", 1], ["wait", 300], ["set", "C8", "200", 1], ["mark", ["B3", "C8"], "hit"]] },
      { s: "Le collage spécial Transpose, lui, donne une copie figée. Dans une ancienne version d’Excel, on sélectionne toute la zone et on valide par Ctrl+Shift+Entrée.", a: [["unmark"], ["sel", "A7:D8"], ["key", "Ctrl", "Shift", "Entrée"]] }
    ] });
  add({ id: "s2-errorbars", t: "Barres d’erreur à 95 %", sub: "Afficher un intervalle de confiance sur un graphique",
    sheet: { cols: { A: 80, B: 72, C: 72 }, hdr: 1, rows: [["Groupe", "Moyenne", "Marge"], ["A", "13", "2"], ["B", "10", "3"], ["C", "12", "1"]] },
    steps: [
      { s: "Pour chaque groupe, on a calculé la moyenne et la marge de l’intervalle de confiance à 95 %.", a: [["sel", "A1:C4"], ["note", "Marge : CONFIDENCE.T(0.05, écart type, n)", "C4", "b"]] },
      { s: "On trace les moyennes en colonnes.", a: [["note", null], ["sel", "A1:B4"], ["tab", "Insert"], ["press", ".xv-b[data-b=\"Charts\"]"], ["hide"], ["chart", { type: "col", title: "Moyenne par groupe", labels: ["A", "B", "C"], values: [13, 10, 12], max: 20, step: 5 }]] },
      { s: `On clique sur le graphique, puis sur le plus : ${B("Error Bars")}, More Options, Custom, Specify Value.`, a: [["dlg", { t: "Custom Error Bars", w: 270, x: 40, y: 230, f: [{ l: "Positive:", v: "", lw: 60 }, { l: "Negative:", v: "", lw: 60 }] }]] },
      { s: `On donne la plage des ${B("marges")}, en positif et en négatif.`, a: [["fill", 0, "=$C$2:$C$4"], ["fill", 1, "=$C$2:$C$4"], ["btn", "OK"], ["dlg", null], ["hide"], ["chart", { type: "col", title: "Moyenne par groupe, IC à 95 %", labels: ["A", "B", "C"], values: [13, 10, 12], err: [2, 3, 1], max: 20, step: 5 }]] },
      { s: "Le groupe B a la barre la plus longue : sa moyenne est la moins précise. Attention, l’option Standard error d’Excel ne trace pas un intervalle à 95 %.", a: [["mark", ["C3"], "hit"]] }
    ] });
  const MODEL = [["<b>Prix</b>", "25"], ["<b>Coût unitaire</b>", "15"], ["<b>Quantité</b>", "800"], ["<b>Coûts fixes</b>", "10 000"], ["<b>Bénéfice</b>", "−2 000"]];
  add({ id: "s2-scenario", t: "Scenario Manager", sub: "Comparer plusieurs jeux d’hypothèses",
    sheet: { cols: { A: 110, B: 80, C: 20, D: 110, E: 90, F: 90 }, rows: MODEL, f: { B5: "=(B1-B2)*B3-B4" } },
    steps: [
      { s: "Avec ces hypothèses, on perd 2 000. Et si le prix et la quantité changeaient ?", a: [["sel", "B5"], ["wait", 500]] },
      { s: `Data, What-If Analysis, ${B("Scenario Manager")}, puis Add.`, a: [...go("Data", "What-If Analysis"), ["menu", ".xv-b[data-b=\"What-If Analysis\"]", ["Scenario Manager…", "Goal Seek…", "Data Table…"]], ["pick", "Scenario Manager…"], ["dlg", { t: "Add Scenario", w: 300, x: 360, f: [{ l: "Scenario name:", v: "", lw: 96 }, { l: "Changing cells:", v: "", lw: 96 }] }]] },
      { s: "On donne un nom, et les cellules qui changent : le prix et la quantité.", a: [["fill", 0, "Optimiste"], ["fill", 1, "$B$1,$B$3", [["B1", 0], ["B3", 0]]], ["btn", "OK"]] },
      { s: "Puis leurs valeurs pour ce scénario : 28 et 1 500.", a: [["dlg", { t: "Scenario Values", w: 260, x: 380, f: [{ l: "$B$1", v: "", lw: 50 }, { l: "$B$3", v: "", lw: 50 }] }], ["fill", 0, "28"], ["fill", 1, "1500"], ["btn", "OK"], ["dlg", null], ["clr"]] },
      { s: `${B("Show")} met ces valeurs dans la feuille : le bénéfice passe à 9 500. Les anciennes valeurs sont remplacées, d’où l’intérêt d’un scénario Actuel.`, a: [["set", "B1", "28", 1], ["set", "B3", "1500", 1], ["set", "B5", "9 500", 1], ["mark", ["B1", "B3", "B5"], "hit"]] },
      { s: `${B("Summary")} crée une feuille qui compare tous les scénarios. Elle ne se met pas à jour toute seule.`, a: [["unmark"], ["cells", { D1: "<b>Summary</b>", E1: "<b>Actuel</b>", F1: "<b>Optimiste</b>", D2: "Prix", E2: "25", F2: "28", D3: "Quantité", E3: "800", F3: "1500", D4: "<b>Bénéfice</b>", E4: "−2 000", F4: "9 500" }, 60], ["sel", "D1:F4"]] }
    ] });

  /* ===== Block 9 ===== */
  add({ id: "s2-dates", t: "DATE, YEAR, TIME, HOUR", sub: "Construire une date, la découper, compter des heures",
    sheet: { cols: { A: 110, B: 160, C: 110 }, rows: [["<b>Date</b>", "15/01/2027"], ["<b>Année</b>"], ["<b>Mois</b>"], ["<b>Jour</b>"], ["<b>Début</b>", "09:00"], ["<b>Fin</b>", "17:30"], ["<b>Heures</b>"]] },
    steps: [
      { s: "Pour Excel, une date est un nombre de jours. Le format change seulement l’affichage.", a: [["sel", "B1"], ["note", "15/01/2027 = <b>46402</b>", "B1", "r"]] },
      { s: `${B("DATE")} construit une date : année, mois, jour. On évite ainsi la confusion entre dates américaines et européennes.`, a: [["note", null], ["type", "B1", "=DATE(2027, 1, 15)", [["2027", null, 0], ["1", null, 1], ["15", null, 2]]], ["enter", "15/01/2027"]] },
      { s: "YEAR, MONTH et DAY font l’inverse : ils découpent la date.", a: [["type", "B2", "=YEAR(B1)", [["B1", "B1", 0]]], ["enter", "2027"], ["type", "B3", "=MONTH(B1)", [["B1", "B1", 0]]], ["enter", "1"], ["type", "B4", "=DAY(B1)", [["B1", "B1", 0]]], ["enter", "15"]] },
      { s: "Une heure est une fraction de jour. La fin moins le début donne une fraction…", a: [["type", "B7", "=B6-B5", [["B6", "B6", 0], ["B5", "B5", 1]]], ["enter", "0,354"]] },
      { s: `…qu’on ${B("multiplie par 24")} pour avoir des heures : 8,5.`, a: [["type", "B7", "=(B6-B5)*24", [["B6", "B6", 0], ["B5", "B5", 1]]], ["enter", "8,5"], ["mark", ["B7"], "ok"]] }
    ] });
  add({ id: "s2-workdays", t: "NETWORKDAYS, WORKDAY, EDATE, EOMONTH", sub: "Jours ouvrés et fins de mois",
    sheet: { cols: { A: 120, B: 110, C: 20, D: 110, E: 20, F: 90 }, rows: [["<b>Début</b>", "04/01/2027", "", "<b>Férié</b>"], ["<b>Fin</b>", "29/01/2027", "", "13/01/2027"], ["<b>Jours ouvrés</b>"], ["<b>+ 10 jours</b>"], ["<b>+ 1 mois</b>"], ["<b>Fin du mois</b>"]] },
    steps: [
      { s: `${B("NETWORKDAYS")} compte les jours du lundi au vendredi, date de début et de fin comprises : 20.`, a: [["type", "B3", "=NETWORKDAYS(B1, B2)", [["B1", "B1", 0], ["B2", "B2", 1]]], ["enter", "20"]] },
      { s: "On peut enlever les jours fériés, avec une plage en troisième argument : 19. La date de cet exemple est inventée.", a: [["type", "B3", "=NETWORKDAYS(B1, B2, D2)", [["B1", "B1", 0], ["B2", "B2", 1], ["D2", "D2", 2]]], ["enter", "19"]] },
      { s: `${B("WORKDAY")} fait l’inverse : quelle date, dix jours ouvrés après le début ? Le 18 janvier.`, a: [["type", "B4", "=WORKDAY(B1, 10)", [["B1", "B1", 0], ["10", null, 1]]], ["enter", "18/01/2027"]] },
      { s: `${B("EDATE")} ajoute des mois : un mois plus tard, le 4 février.`, a: [["type", "B5", "=EDATE(B1, 1)", [["B1", "B1", 0], ["1", null, 1]]], ["enter", "04/02/2027"]] },
      { s: `${B("EOMONTH")} donne le dernier jour du mois. Zéro : le mois en cours, donc le 31 janvier.`, a: [["type", "B6", "=EOMONTH(B1, 0)", [["B1", "B1", 0], ["0", null, 1]]], ["enter", "46418"], ["wait", 900], ["set", "B6", "31/01/2027", 1], ["note", "46418 → format <b>Date</b>", "B6", "r"]] }
    ] });
  add({ id: "s2-offset", t: "OFFSET", sub: "Une plage qui se déplace, comme les trois derniers mois",
    sheet: { cols: { A: 70, B: 70, C: 20, D: 110, E: 80 }, hdr: 1, rows: [["Mois", "CA"], ["Jan", "100"], ["Fév", "120"], ["Mar", "115"], ["Avr", "140"], ["Mai", "150"], ["Juin", "170"]], cells: { D2: "<b>Une cellule</b>", D3: "<b>3 premiers</b>", D4: "<b>3 derniers</b>" } },
    steps: [
      { s: `${B("OFFSET")} part d’une cellule et se déplace. Depuis A1 : 3 lignes vers le bas, 1 colonne à droite.`, a: [["type", "E2", "=OFFSET(A1, 3, 1)", [["A1", "A1", 0], ["3", null, 1], ["1", null, 2]]], ["wait", 500], ["mark", ["B4"], "hit"], ["enter", "115"]] },
      { s: "On arrive en B4 : 115.", a: [["note", "A1 → 3 ↓ → 1 → = <b>B4</b>", "B4", "r"]] },
      { s: `Avec une ${B("hauteur")} et une largeur, OFFSET renvoie toute une plage. Ici, 3 cellules à partir de B2, additionnées par SUM : 335.`, a: [["note", null], ["unmark"], ["type", "E3", "=SUM(OFFSET(B1, 1, 0, 3, 1))", [["B1", "B1", 0], ["3", null, 1]]], ["mark", ["B2", "B3", "B4"], "hit"], ["enter", "335"]] },
      { s: "Pour les trois derniers mois : COUNT compte les mois : 6. On descend de 6 moins 2, soit 4 lignes, jusqu’à avril, et on prend 3 cellules.", a: [["unmark"], ["type", "E4", "=SUM(OFFSET(B1, COUNT(B2:B100)-2, 0, 3, 1))", [["B1", "B1", 0], ["COUNT(B2:B100)-2", null, 1]]], ["mark", ["B5", "B6", "B7"], "hit"], ["enter", "460"]] },
      { s: "On ajoute juillet, 200 : la plage se déplace toute seule. 150 + 170 + 200, soit 520.", a: [["unmark"], ["cells", { A8: "Juil", B8: "200" }, 150], ["set", "E4", "520", 1], ["mark", ["B6", "B7", "B8", "E4"], "hit"]] }
    ] });
  add({ id: "s2-convert", t: "CONVERT", sub: "Kilomètres en miles, Celsius en Fahrenheit",
    sheet: { cols: { A: 80, B: 90, C: 190, D: 90 }, rows: [["10", "km"], ["20", "°C"], ["5", "km"]] },
    steps: [
      { s: `${B("CONVERT")} change d’unité. La valeur, l’unité de départ, l’unité d’arrivée, entre guillemets.`, a: [["type", "C1", "=CONVERT(A1, \"km\", \"mi\")", [["A1", "A1", 0], ["\"km\"", null, 1], ["\"mi\"", null, 2]]], ["enter", "6,2137"]] },
      { s: "20 degrés Celsius font 68 degrés Fahrenheit.", a: [["type", "C2", "=CONVERT(A2, \"C\", \"F\")", [["A2", "A2", 0]]], ["enter", "68"]] },
      { s: "Les deux unités doivent mesurer la même chose. Des kilomètres en kilos : #N/A.", a: [["type", "C3", "=CONVERT(A3, \"km\", \"kg\")", [["A3", "A3", 0]]], ["enter", "#N/A"], ["mark", ["C3"], "hit"]] },
      { s: "Majuscules et minuscules comptent aussi : l’unité s’écrit exactement comme dans la liste proposée par Excel.", a: [["note", "\"km\" oui · \"KM\" non → <b>#N/A</b>", "C3", "b"]] }
    ] });
  add({ id: "s2-random", t: "RAND, RANDBETWEEN, RANDARRAY", sub: "Tirer des nombres au hasard, puis les figer",
    sheet: { cols: { A: 110, B: 190, C: 80, D: 60, E: 60 }, rows: [["<b>RAND</b>"], ["<b>Dé</b>"], ["<b>RANDARRAY</b>"]] },
    steps: [
      { s: `${B("RAND")} donne un nombre décimal au hasard entre 0 et 1. Il n’a pas d’argument.`, a: [["type", "B1", "=RAND()"], ["enter", "0,4183"]] },
      { s: `${B("RANDBETWEEN")} donne un entier entre deux bornes incluses. De 1 à 6 : un dé.`, a: [["type", "B2", "=RANDBETWEEN(1, 6)", [["1", null, 0], ["6", null, 1]]], ["enter", "4"]] },
      { s: "À chaque recalcul, tout change. On peut le provoquer avec F9.", a: [["key", "F9"], ["set", "B1", "0,9027", 1], ["set", "B2", "2", 1], ["wait", 400], ["key", "F9"], ["set", "B1", "0,1536", 1], ["set", "B2", "5", 1]] },
      { s: `${B("RANDARRAY")} remplit tout un tableau : 3 lignes, 2 colonnes, de 1 à 100, et TRUE pour des entiers.`, a: [["type", "B3", "=RANDARRAY(3, 2, 1, 100, TRUE)", [["3", null, 0], ["2", null, 1]]], ["enter", "47"], ["cells", { C3: "8", B4: "91", C4: "33", B5: "15", C5: "76" }, 90], ["box", "B3:C5", 0, "spill"]] },
      { s: "Pour garder un tirage : on copie, puis collage spécial, Values.", a: [["clr"], ["sel", "B3:C5"], ["key", "Ctrl", "C"], ["key", "Ctrl", "Alt", "V"], ["note", "Paste Special ▸ <b>Values</b>", "C4", "r"]] }
    ] });
  add({ id: "s2-macro", t: "Enregistrer une macro", sub: "Record Macro, Stop Recording, Run, et le format .xlsm", tab: "View",
    sheet: { cols: { A: 90, B: 80, C: 80 }, rows: [["Région", "Ventes", "Objectif"], ["Nord", "730", "700"], ["Sud", "670", "700"], ["Est", "350", "300"]] },
    steps: [
      { s: `Une macro enregistre des actions pour les rejouer. View, Macros, ${B("Record Macro")}.`, a: [["sel", "A1"], ["press", ".xv-b[data-b=\"Macros\"]"], ["menu", ".xv-b[data-b=\"Macros\"]", ["View Macros", "Record Macro…", "Use Relative References"]], ["pick", "Record Macro…"]] },
      { s: "On donne un nom sans espace, et un raccourci, ici Ctrl+Shift+M.", a: [["dlg", { t: "Record Macro", w: 310, x: 350, f: [{ l: "Macro name:", v: "", lw: 90 }, { l: "Shortcut key: Ctrl+", v: "", lw: 110 }, { l: "Store macro in:", v: "This Workbook", lw: 90 }] }], ["fill", 0, "MiseEnForme"], ["fill", 1, "Shift+M"], ["btn", "OK"], ["dlg", null]] },
      { s: "À partir de maintenant, tout est enregistré. On sélectionne les titres et on les met en forme.", a: [["note", "● Enregistrement", "C4", "r"], ["sel", "A1:C1"], ["mark", ["A1", "B1", "C1"], "th"]] },
      { s: `On arrête : Macros, ${B("Stop Recording")}. Sinon, Excel continue d’enregistrer.`, a: [["press", ".xv-b[data-b=\"Macros\"]"], ["menu", ".xv-b[data-b=\"Macros\"]", ["View Macros", "Stop Recording"]], ["pick", "Stop Recording"], ["note", null], ["hide"]] },
      { s: "Sur une autre feuille, le raccourci refait tout d’un coup.", a: [["unmark", "th"], ["clear"], ["cells", { A1: "Produit", B1: "Prix", C1: "Stock", A2: "Stylo", B2: "1,50", C2: "120" }, 60], ["key", "Ctrl", "Shift", "M"], ["mark", ["A1", "B1", "C1"], "th"]] },
      { s: `Pour garder la macro, il faut enregistrer en ${B(".xlsm")}, Excel Macro-Enabled Workbook. En .xlsx, elle est perdue.`, a: [["dlg", { t: "Save As", w: 390, x: 290, y: 170, b: ["Save", "Cancel"], f: [{ l: "Save as type:", v: "Excel Workbook (*.xlsx)", lw: 86 }] }], ["fill", 0, "Excel Macro-Enabled Workbook (*.xlsm)"], ["btn", "Save"], ["dlg", null], ["file", "Classeur1.xlsm"]] }
    ] });
  add({ id: "s2-datatable", t: "Data Tables", sub: "Le bénéfice pour plusieurs quantités d’un coup",
    sheet: { cols: { A: 110, B: 80, C: 20, D: 80, E: 90 }, rows: MODEL, f: { B5: "=(B1-B2)*B3-B4" } },
    steps: [
      { s: "On veut le bénéfice pour plusieurs quantités, sans changer B3 à la main à chaque fois.", a: [["sel", "B3"], ["wait", 500]] },
      { s: "On écrit les quantités en colonne, de D2 à D5.", a: [["cells", { D2: "500", D3: "1000", D4: "1500", D5: "2000" }, 150]] },
      { s: `La formule de résultat va ${B("une ligne au-dessus, une colonne à droite")} : en E1, égal B5.`, a: [["type", "E1", "=B5", [["B5", "B5", 0]]], ["enter", "−2 000"]] },
      { s: `On sélectionne tout le bloc, D1 à E5. Data, What-If Analysis, ${B("Data Table")}.`, a: [["sel", "D1:E5"], ...go("Data", "What-If Analysis"), ["menu", ".xv-b[data-b=\"What-If Analysis\"]", ["Scenario Manager…", "Goal Seek…", "Data Table…"]], ["pick", "Data Table…"], ["dlg", { t: "Data Table", w: 270, x: 420, f: [{ l: "Row input cell:", v: "", lw: 110 }, { l: "Column input cell:", v: "", lw: 110 }] }]] },
      { s: `Les quantités sont en colonne : on remplit ${B("Column input cell")}, avec B3, la cellule qu’elles remplacent.`, a: [["fill", 1, "$B$3", [["B3", 2]]], ["btn", "OK"], ["dlg", null], ["clr"], ["cells", { E2: "−5 000", E3: "0", E4: "5 000", E5: "10 000" }, 200]] },
      { s: "Le seuil de rentabilité se lit tout de suite : 1 000 unités. Avec deux variables, la formule va dans le coin, et on remplit aussi Row input cell.", a: [["mark", ["D3", "E3"], "hit"]] }
    ] });
  add({ id: "s2-montecarlo", t: "Simulation de Monte-Carlo", sub: "Des centaines de tirages pour estimer un risque",
    sheet: { cols: { A: 110, B: 90, C: 20, D: 60, E: 90, F: 20, G: 130, H: 80 }, rows: MODEL, f: { B5: "=(B1-B2)*B3-B4" } },
    steps: [
      { s: "On ne connaît pas la quantité vendue. Au lieu d’un seul chiffre, on la tire au hasard entre 800 et 1 600.", a: [["type", "B3", "=RANDBETWEEN(800, 1600)", [["800", null, 0], ["1600", null, 1]]], ["enter", "1 120"], ["set", "B5", "1 200", 1]] },
      { s: "On numérote les répétitions, de 1 à 1 000, et on met égal B5 en haut de la colonne d’à côté.", a: [["cells", { D2: "1", D3: "2", D4: "3", D5: "4", D6: "…", D7: "1000" }, 90], ["type", "E1", "=B5", [["B5", "B5", 0]]], ["enter", "1 200"]] },
      { s: `Puis une Data Table. L’astuce : pour Column input cell, on choisit une ${B("cellule vide")}. Chaque ligne refait un tirage.`, a: [["sel", "D1:E7"], ["dlg", { t: "Data Table", w: 270, x: 420, y: 230, f: [{ l: "Row input cell:", v: "", lw: 110 }, { l: "Column input cell:", v: "", lw: 110 }] }], ["fill", 1, "$C$8", [["C8", 2]]], ["btn", "OK"], ["dlg", null], ["clr"], ["cells", { E2: "3 450", E3: "−1 280", E4: "910", E5: "4 720", E6: "…", E7: "2 060" }, 110]] },
      { s: "On résume ensuite les 1 000 résultats : la moyenne, et la part des cas où l’on perd de l’argent. Les chiffres sont un exemple.", a: [["cells", { G1: "<b>Moyenne</b>", G2: "<b>Risque de perte</b>" }, 60], ["type", "H1", "=AVERAGE(E2:E1001)"], ["enter", "1 985"], ["type", "H2", "=COUNTIF(E2:E1001, \"<0\")/1000"], ["enter", "25 %"]] },
      { s: "Un histogramme montre toute la répartition. Et F9 relance la simulation entière.", a: [["chart", { type: "hist", title: "Bénéfice en milliers, 1 000 tirages (exemple)", labels: ["[−2 ; 0[", "[0 ; 2[", "[2 ; 4[", "[4 ; 6]"], values: [250, 248, 252, 250], max: 400, step: 100, x: 330, y: 190, w: 370, h: 200 }], ["key", "F9"]] }
    ] });

  Object.assign(window.XLV.BY_FICHE, {
    xl6: ["s2-ttc", "s2-protect", "s2-ranges", "csv", "xlookup", "dollar", "paste", "countif", "sumifs", "sumproduct", "variance", "correl", "frequency", "quartile"],
    xl7: ["s2-condfmt", "s2-vlookup", "s2-indexmatch", "s2-is", "s2-case", "s2-extract", "s2-join", "s2-text", "s2-validation", "s2-duplicates"],
    xl8: ["s2-rank", "minmax", "s2-round", "s2-aggregate", "s2-mod", "s2-unique", "s2-sort", "s2-filter", "s2-transpose", "s2-errorbars", "s2-scenario"],
    xl9: ["s2-dates", "today", "s2-workdays", "s2-transpose", "s2-offset", "s2-convert", "s2-random", "s2-macro", "s2-datatable", "s2-montecarlo"]
  });
})();
