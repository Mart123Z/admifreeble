/* Carte mentale : Compétences bureautiques, Excel Blocks 1 à 5 (révision S1) */
CARTE.add("excel", F => {
  const v = [["Région", "Produit", "Montant"], ["Nord", "Stylos", 120], ["Sud", "Cahiers", 340], ["Nord", "Cahiers", 90]];
  return {
  sub: "Saisir, bloquer, compter sous condition, résumer, puis optimiser.",
  b: [
    { ch: "excel-1", s: "Bases, XLOOKUP", t: "Les bases et XLOOKUP", c: [
      ["Additionner, moyenner", "AVERAGE ignore les cellules vides, mais **compte les 0**.", F.xl([["", "Ventes"], ["Lun", 10], ["Mar", 0], ["Mer", 20], ["SUM", 30], ["AVERAGE", 10]], ["B5", "B6"])],
      ["XLOOKUP", "Cherche dans une colonne, renvoie l’info d’une autre.", F.xl([["Code", "Prix"], ["P01", 1.5], ["P02", 3.2]], ["A3", "B3"]) + '<pre class="cm-code" style="margin-top:7px">=XLOOKUP("P02",A2:A3,B2:B3)\n→ 3.2</pre>'],
      ["match_mode", "", F.tab(null, [["0", "exact (par défaut)"], ["−1", "exact ou inférieur"], ["1", "exact ou supérieur"], ["2", "jokers * et ?"]])],
      ["Dates", "", F.vs(["=TODAY()", ["la date"]], ["=NOW()", ["la date et l’heure"]])]
    ] },
    { ch: "excel-2", s: "IF, tri, TCD", t: "IF, tri, filtres et tableaux croisés", c: [
      ["IF", "", F.tree("Condition ?", [["VRAI", "value_if_true"], ["FAUX", "value_if_false"]]) + '<pre class="cm-code" style="margin-top:7px">=IF(B2>=10,"Oui","Non")</pre>'],
      ["Comparer", "", F.tab(null, [["=", "égal"], ["&lt;&gt;", "différent"], ["&gt;=", "supérieur ou égal"], ["&lt;=", "inférieur ou égal"]])],
      ["Trier ou filtrer ?", "", F.vs(["Trier", ["change l’ordre des lignes"]], ["Filtrer", ["masque des lignes"]])],
      ["Tableau croisé dynamique", "Résume une longue liste sans formule.", F.xl(v) + '<div class="cm-flow" style="justify-content:center;margin:6px 0"><i>↓ somme par région</i></div>' + F.xl([["Nord", 210], ["Sud", 340]], ["B1", "B2"])]
    ] },
    { ch: "excel-3", s: "$, SUMIFS, logique", t: "Références $ et fonctions conditionnelles", c: [
      ["Le $ bloque", "Touche **F4** pour passer de l’un à l’autre.", F.tab(null, [["$B$2", "colonne et ligne"], ["B$2", "la ligne"], ["$B2", "la colonne"]])],
      ["Combien de critères ?", "", F.tab(null, [["Un", "COUNTIF, SUMIF, AVERAGEIF"], ["Plusieurs (ET)", "COUNTIFS, SUMIFS, AVERAGEIFS"]])],
      ["SUMIFS", "La plage à additionner vient en **premier**.", F.xl(v, ["C2"]) + '<pre class="cm-code" style="margin-top:7px">=SUMIFS(C2:C4,A2:A4,"Nord",\n  B2:B4,"Stylos")\n→ 120</pre>'],
      ["L’ordre s’inverse", "", F.vs(["SUMIF", ["critères d’abord", "somme à la fin"]], ["SUMIFS", ["somme d’abord", "critères ensuite"]])],
      ["AND, OR, NOT", "", F.tab(null, [["AND", "toutes les conditions"], ["OR", "au moins une"], ["NOT", "inverse"]])],
      ["IFS", "Renvoie la valeur de la **première** condition vraie. TRUE à la fin = sinon."],
      ["SUMPRODUCT", "Multiplie ligne à ligne, puis additionne.", F.flow(["2 × 5", "+ 3 × 4", "= 22"])]
    ] },
    { ch: "excel-4", s: "Statistiques", t: "Statistiques et graphiques", c: [
      ["Extrêmes", "", F.tab(null, [["MIN, MAX", "plus petite, plus grande"], ["LARGE(plage, k)", "k-ième plus grande"], ["SMALL(plage, k)", "k-ième plus petite"], ["MAXIFS, MINIFS", "sous conditions"]])],
      ["Quartiles", "QUARTILE.INC(plage, n)", F.svg(292, 86, '<path class="cm-ln" d="M20 36H90M200 36H272M20 24V48M272 24V48"/><rect class="cm-bx" x="90" y="18" width="110" height="36"/><path class="cm-ln cr" d="M140 18V54"/>' + [[20, "0", "min"], [90, "1", "Q1"], [140, "2", "médiane"], [200, "3", "Q3"], [272, "4", "max"]].map(p => '<text text-anchor="middle" class="cm-b" x="' + p[0] + '" y="68">' + p[1] + '</text><text text-anchor="middle" x="' + p[0] + '" y="82">' + p[2] + "</text>").join(""), "Boîte à moustaches et numéros de quartile")],
      [".S ou .P ?", "", F.vs(["STDEV.S, VAR.S", ["un échantillon", "n − 1"]], ["STDEV.P, VAR.P", ["toute la population", "n"]])],
      ["FREQUENCY", "Compte les valeurs par classe. Une classe **de plus** que de bornes."],
      ["CORREL", "De −1 à +1.", F.plot({ x: [0, 10], y: [0, 10], h: 130, p: [[1, 1.6], [2.2, 2.4], [3, 3.9], [4.3, 4], [5.4, 6], [6.5, 6.1], [7.6, 8], [8.8, 8.3]], note: "Points inventés : corrélation proche de +1." })]
    ] },
    { ch: "excel-5", s: "Solveur, import", t: "Valeur cible, Solveur, import", c: [
      ["Goal Seek", "Une seule cellule change pour atteindre une valeur.", F.steps(["Set cell : la formule", "To value : le résultat voulu", "By changing cell : l’inconnue"])],
      ["Solver", "Plusieurs cellules, un objectif, des **contraintes**.", F.flow(["Objective", "Max, Min ou Value Of", "Variable cells", "Constraints"])],
      ["Lequel choisir ?", "", F.vs(["Goal Seek", ["une inconnue", "une cible"]], ["Solver", ["plusieurs inconnues", "optimiser"]])],
      ["Importer un fichier", "", F.flow(["From Text/CSV", "Delimiter", "Load", "Save As .xlsx"])]
    ] }
  ] } });
