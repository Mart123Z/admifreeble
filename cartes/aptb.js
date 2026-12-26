/* Carte mentale : APTB, Com Orga (révision S1) */
CARTE.add("aptb", F => ({
  sub: "Organiser, rédiger, apprendre, présenter : les méthodes utiles dans toutes les matières.",
  b: [
    { ch: "aptb-1", s: "Réunion", t: "Organiser une réunion efficace", c: [
      ["Avant, pendant, après", "", F.time([["Avant", "objectif, participants, ordre du jour"], ["Pendant", "rôles, temps, désaccords"], ["Après", "compte rendu et suivi"]])],
      ["Trois rôles", "", F.tab(null, [["Animateur", "distribue la parole"], ["Secrétaire", "note décisions et actions"], ["Maître du temps", "fait respecter les durées"]])],
      ["Types de réunion", "", F.vs(["Kick-off", ["lance le projet"]], ["Comité de pilotage", ["arbitre et valide"]])],
      ["CC ou CCI ?", "", F.vs(["CC", ["copie visible"]], ["CCI", ["copie cachée"]])],
      ["Compte rendu", "Les **décisions** et les **actions**, pas tout ce qui a été dit."]
    ] },
    { ch: "aptb-2", s: "Word", t: "Maîtriser Word", c: [
      ["Tout part des styles", "", F.flow(["Styles Titre 1 et 2", "Table des matières automatique"])],
      ["Saut de page ou de section ?", "", F.vs(["Page", ["commence une nouvelle page"]], ["Section", ["change la numérotation", "elle démarre à l’introduction"]])],
      ["Ordre du document", "", F.steps(["Page de garde", "Table des matières", "Introduction", "Deux parties", "Conclusion", "Bibliographie **APA**"])],
      ["Mise en forme", "", F.ul(["texte **justifié**, interligne 1,5", "légendes automatiques", "en-tête et pied de page"])]
    ] },
    { ch: "aptb-3", s: "Apprendre", t: "Apprendre à apprendre", c: [
      ["Apprendre", "", F.flow(["Comprendre : relier", "+ Mémoriser : se tester"])],
      ["L’oubli est rapide", "Chaque révision le ralentit (Ebbinghaus).", F.plot({ x: [0, 10], y: [0, 12.5], h: 160, c: [{ pts: Array.from({ length: 41 }, (_, i) => { const t = i / 4, k = t < 1.5 ? [0, 1.1] : t < 4 ? [1.5, .5] : t < 7 ? [4, .2] : [7, .07]; return [t, 10 * Math.exp(-(t - k[0]) * k[1])] }) }, { f: x => 10 * Math.exp(-x * 1.1) + .3, dash: 1 }], lb: [[7.3, 11.3, "avec révisions"], [4.7, 1.3, "sans révision"]], xl: "temps", note: "Forme seulement, sans chiffres réels." })],
      ["Boîte de Leitner", "Une carte ratée revient en **boîte 1**.", F.cols([["B1", 1, "1 j"], ["B2", 2, "2 j"], ["B3", 3, "7 j"], ["B4", 4, "14 j"], ["B5", 5, "1 mois"]], { h: 130, note: "Temps entre deux révisions (hauteurs non proportionnelles)." })],
      ["Méthode des J", "", F.flow(["J+3", "J+7", "J+15", "J+30", "J+60"])],
      ["Ce qui marche", "", F.vs(["Efficace", ["se tester", "étaler", "4 × 1 h &gt; 4 h la veille"]], ["Peu efficace", ["relire", "surligner", "résumer"]])],
      ["Technique Feynman", "Expliquer simplement pour repérer ce qu’on ne comprend pas."]
    ] },
    { ch: "aptb-4", s: "Diaporama", t: "Construire un support oral", c: [
      ["Méthode 1664", "", F.svg(292, 74, [["1", "idée"], ["6", "points"], ["6", "mots par point"], ["4", "visuels"]].map((p, i) => '<rect class="cm-bx" x="' + (2 + i * 73) + '" y="2" width="69" height="42" rx="8"/><text x="' + (36.5 + i * 73) + '" y="31" text-anchor="middle" class="cm-b" style="font-size:22px">' + p[0] + '</text><text x="' + (36.5 + i * 73) + '" y="62" text-anchor="middle" style="font-size:10px">' + p[1] + "</text>").join(""), "1 idée, 6 points, 6 mots par point, 4 visuels")],
      ["Le fil", "", F.flow(["Accroche", "Problématique", "Plan", "Développement", "Conclusion"])],
      ["Rythme", "**2 minutes maximum** par slide. Les visuels portent le discours, ils ne décorent pas."]
    ] },
    { ch: "aptb-5", s: "Éloquence", t: "Présenter avec éloquence", c: [
      ["Fond et forme", "", F.vs(["Fond", ["préparation", "choix des mots"]], ["Forme", ["voix, rythme, silences", "sourire, gestes"]])],
      ["Feedback DESC", "Des faits et une solution, jamais un jugement.", F.steps(["**D**écrire les faits", "**E**xprimer son ressenti, en « je »", "**S**uggérer une solution", "**C**onséquences positives"])]
    ] }
  ] }));
