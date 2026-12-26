/* Carte mentale : Environnement économique (révision S1) */
CARTE.add("eco", F => { const R = String.raw;
  const x2 = (o) => F.plot(Object.assign({ x: [0, 10], y: [0, 10], h: 168 }, o));
return {
  sub: "Mesurer l’économie, comprendre un choc, puis suivre une relance dans trois modèles.",
  b: [
    { ch: "eco-0", s: "Vue d’ensemble", t: "L’environnement économique", c: [
      ["Micro ou macro ?", "", F.vs(["Micro", ["les choix des agents"]], ["Macro", ["croissance, inflation, chômage"]])],
      ["PESTEL", "Ce cours lit le premier **E**.", F.tab(null, [["P", "politique"], ["**E**", "**économique**"], ["S", "socioculturel"], ["T", "technologique"], ["E", "écologique"], ["L", "légal"]])],
      ["Quel modèle ?", "", F.tab(["Modèle", "Horizon", "Économie"], [["IS-LM", "court terme", "fermée"], ["AD-AS", "moyen, long terme", "fermée"], ["Mundell-Fleming", "court terme", "ouverte"]])]
    ] },
    { ch: "eco-1", s: "PIB, inflation", t: "Les agrégats économiques", c: [
      ["Le PIB", "Valeur des biens et services **finaux** produits sur le territoire.", F.fx(R`¤Y=C+I+G+(X-M)¤`)],
      ["Nominal ou réel ?", "Seul le PIB **réel** mesure la croissance.", F.fx(R`Nominal : ¤\sum P_t\times Q_t¤`, R`Réel : ¤\sum P_{base}\times Q_t¤`)],
      ["Taux de croissance", "", F.fx(R`¤\dfrac{V_f-V_i}{V_i}\times 100¤`)],
      ["Déflateur ou IPC ?", "", F.tab(["", "Déflateur", "IPC"], [["Quantités", "année t", "année de base"], ["Champ", "tout ce qui est produit", "ce qui est consommé"]]) + F.fx(R`¤\text{Déflateur}=\dfrac{\text{PIB nominal}}{\text{PIB réel}}\times 100¤`)],
      ["Le cycle", "", F.plot({ x: [0, 10], y: [0, 10], c: [{ f: x => 2.2 + .42 * x + 1.9 * Math.sin(x * 1.05 - .6) }], p: [[2.07, 4.97, "sommet", 0, -20, -10], [5.0, 2.45, "creux", 0, -14, 17]], lb: [[7.1, 8.6, "expansion"]], xl: "temps", yl: "PIB", h: 150, note: "Forme seulement, sans chiffres réels." })],
      ["Limites du PIB", "Il ne dit rien du bien-être, de la répartition, de la pollution ni du travail domestique. On le complète par l’**IDH**."]
    ] },
    { ch: "eco-2", s: "Chocs, politiques", t: "Les chocs et les politiques", c: [
      ["Choc ou politique ?", "", F.vs(["Choc", ["subi, exogène"]], ["Politique", ["voulue"]])],
      ["Deux leviers", "", F.tab(["", "Expansive", "Restrictive"], [["Budgétaire", "G ↑, T ↓", "G ↓, T ↑"], ["Monétaire", "i ↓, monnaie ↑", "i ↑, monnaie ↓"]])],
      ["Transmission monétaire", "", F.flow(["Taux directeur ↓", "i ↓", "Crédit ↑", "I et C ↑"])],
      ["Quel horizon ?", "", F.vs(["Conjoncturelle", ["la demande", "court terme"]], ["Structurelle", ["l’offre", "long terme"]])],
      ["Leurs limites", "", F.vs(["Budgétaire", ["dette", "éviction : i ↑, I privé ↓", "délais"]], ["Monétaire", ["trappe à liquidité", "I peu sensible à i"]])],
      ["Policy mix", "Budget et monnaie ensemble : on limite la hausse de i. **Tinbergen** : un instrument par objectif."]
    ] },
    { ch: "eco-3", s: "IS-LM", t: "Le modèle IS-LM", c: [
      ["L’équilibre", "Court terme, économie fermée, prix **rigides**.", x2({ c: [{ f: x => 9 - .8 * x, l: "IS", at: 8.7, dy: -8 }, { f: x => 1 + .8 * x, l: "LM", at: 8.7, dy: -4 }], p: [[5, 5, "", 1]], tx: [[5, "Y*"]], ty: [[5, "i*"]], xl: "Y", yl: "i" })],
      ["Les deux courbes", "", F.tab(null, [["IS ↘", "marché des biens : i ↑ → I ↓ → Y ↓"], ["LM ↗", "marché de la monnaie : Y ↑ → demande de monnaie ↑ → i ↑"]])],
      ["Relance budgétaire", "IS va à droite : Y ↑, i ↑, d’où l’**éviction**.", x2({ c: [{ f: x => 8 - .8 * x, l: "IS", at: 1.2, dy: 22, k: 1 }, { f: x => 11 - .8 * x, l: "IS′", at: 3, dy: -6, k: 1, dash: 1 }, { f: x => 1 + .8 * x, l: "LM", at: 8.6, dy: -4, k: 2 }], p: [[4.375, 4.5, ""], [6.25, 6, ""]], ar: [[4.7, 2.2, 7.6, 2.2]], xl: "Y", yl: "i" })],
      ["Relance monétaire", "LM va à droite : Y ↑, i ↓.", x2({ c: [{ f: x => 9 - .8 * x, l: "IS", at: 8.6, dy: -8, k: 1 }, { f: x => 2 + .8 * x, l: "LM", at: 7.2, dy: -14, k: 2 }, { f: x => -1 + .8 * x, l: "LM′", at: 8.8, dy: 25, k: 2, dash: 1 }], p: [[4.375, 5.5, ""], [6.25, 4, ""]], ar: [[2, 2.6, 4, 2.6]], xl: "Y", yl: "i" })],
      ["Le multiplicateur", "Il monte avec c et α, il baisse avec t.", F.fx(R`¤K_G=\dfrac{1}{1-c+ct-\alpha}¤`, R`¤C=C_0+c\,(Y-T)¤`)],
      ["Rédiger une analyse", "", F.steps(["Quelle courbe bouge ?", "Par quel mécanisme ?", "Ajustement sur l’autre marché", "Bilan : Y et i", "Limites"])]
    ] },
    { ch: "eco-4", s: "AD-AS", t: "Le modèle AD-AS", c: [
      ["Relance à moyen terme", "AD va à droite : Y ↑ **et** P ↑.", x2({ c: [{ f: x => 8 - .8 * x, l: "AD", at: 1.2, dy: 22, k: 1 }, { f: x => 11 - .8 * x, l: "AD′", at: 3, dy: -6, k: 1, dash: 1 }, { f: x => 1 + .8 * x, l: "AS", at: 8.6, dy: -4, k: 2 }], p: [[4.375, 4.5, ""], [6.25, 6, ""]], xl: "Y", yl: "P" })],
      ["Trois formes de AS", "", x2({ c: [{ f: () => 2.4, d: [.4, 6.6], l: "très court terme", at: .6, dy: 15 }, { f: x => 1 + .9 * x, d: [1.6, 8], l: "moyen terme", at: 2.9, dy: -48 }, { pts: [[8.6, .3], [8.6, 9.2]], l: "long terme", at: 9.4, ly: 9.6, dy: 2 }], xl: "Y", yl: "P" })],
      ["Puis les salaires suivent", "", F.flow(["P ↑", "w/P ↓", "Salaires ↑", "Coûts ↑", "AS ←"])],
      ["Indexation des salaires", "", F.vs(["Parfaite", ["Y revient au départ", "seuls les prix ont monté"]], ["Imparfaite", ["Y un peu plus haut", "inflation modérée"]])],
      ["Conclusion", "Une relance de la demande perd son efficacité à moyen et long terme et crée de l’**inflation**."]
    ] },
    { ch: "eco-5", s: "Mundell-Fleming", t: "Le modèle Mundell-Fleming", c: [
      ["IS-LM + le reste du monde", "Capitaux parfaitement mobiles : BP est horizontale, **i = i***.", x2({ c: [{ f: x => 9 - .8 * x, l: "IS", at: 8.6, dy: -8 }, { f: x => 1 + .8 * x, l: "LM", at: 8.6, dy: -4 }, { f: () => 5, l: "BP", at: .4, k: 3 }], p: [[5, 5, ""]], ty: [[5, "i*"]], xl: "Y", yl: "i" })],
      ["Les capitaux bougent", "", F.vs(["i &gt; i*", ["entrées de capitaux", "appréciation"]], ["i &lt; i*", ["sorties", "dépréciation"]])],
      ["Quelle relance marche ?", "", F.tab(["Relance", "Changes fixes", "Flottants"], [["Budgétaire", "**très efficace**", "inefficace"], ["Monétaire", "inefficace", "**très efficace**"]])],
      ["Moyen de s’en souvenir", "En changes fixes, le **budget** est roi ; en flottants, c’est la **monnaie**."],
      ["Qui s’ajuste ?", "", F.vs(["Fixes", ["LM bouge", "la banque centrale injecte ou retire"]], ["Flottants", ["IS bouge", "X − M change"]])]
    ] },
    { ch: "eco-6", s: "Okun, Phillips", t: "L’efficacité des politiques", c: [
      ["Loi d’Okun", "", F.flow(["Y ↑", "Embauches ↑", "Chômage ↓"])],
      ["Courbe de Phillips", "À court terme : moins de chômage contre plus d’inflation. À long terme : plus d’arbitrage.", x2({ c: [{ f: x => 11 / (x + .6) - .3, d: [.7, 9], l: "court terme", at: 5.6, dy: -10 }, { pts: [[4, .2], [4, 9]], l: "long terme", at: 4.1, ly: 8.6, dy: 0 }], xl: "chômage", yl: "inflation" })],
      ["Critique de Friedman", "", F.steps(["Les salariés anticipent l’inflation", "Les salaires montent", "Le chômage revient à son niveau", "Reste l’inflation"])],
      ["La suite logique", "Seules les politiques d’**offre** baissent durablement le chômage. Le risque d’une relance répétée : la **stagflation**."]
    ] },
    { ch: "eco-7", s: "Chômage", t: "Le marché du travail", c: [
      ["Taux de chômage", "Sur la population **active**, pas sur toute la population en âge de travailler.", F.fx(R`¤\dfrac{\text{chômeurs}}{\text{population active}}\times 100¤`)],
      ["Population active", "", F.flow(["Actifs occupés", "+ Chômeurs"])],
      ["Pourquoi du chômage ?", "", F.vs(["Keynes", ["demande de biens insuffisante"]], ["Classiques", ["coût du travail trop élevé"]])],
      ["Deux politiques", "", F.vs(["Passives", ["indemnisation", "préretraites"]], ["Actives", ["formation", "aides à l’embauche", "emplois publics"]])]
    ] },
    { ch: "eco-monnaie", s: "Monnaie, BCE", t: "Monnaie, inflation et BCE", c: [
      ["Qui crée la monnaie ?", "Les **banques commerciales**.", F.vs(["Crédit", ["crée un dépôt", "monnaie ↑"]], ["Remboursement", ["détruit la monnaie", "monnaie ↓"]])],
      ["Agrégats emboîtés", "", F.svg(292, 132, '<rect class="cm-bx" x="6" y="4" width="280" height="124" rx="10"/><rect class="cm-bx" x="20" y="34" width="216" height="86" rx="9"/><rect class="cm-bx" x="34" y="64" width="150" height="48" rx="8"/><text x="18" y="23"><tspan class="cm-b">M3</tspan> + titres &lt; 2 ans</text><text x="32" y="53"><tspan class="cm-b">M2</tspan> + livrets, dépôts ≤ 2 ans</text><text x="46" y="84" class="cm-b">M1</text><text x="46" y="101">billets, pièces, à vue</text>', "M1 dans M2 dans M3")],
      ["Trois mots à distinguer", "", F.tab(null, [["Inflation", "hausse durable et générale"], ["Désinflation", "la hausse ralentit"], ["Déflation", "les prix baissent"]])],
      ["Nominal et réel", "", F.fx("taux réel ≈ taux nominal − inflation") + '<p style="margin-top:7px">L’inflation aide les <b>emprunteurs</b>, pénalise les <b>épargnants</b>.</p>'],
      ["Le corridor de la BCE", "Objectif : 2 % d’inflation à moyen terme.", F.tab(null, [["Plafond", "prêt marginal (24 h)"], ["Au milieu", "refinancement, OPR (1 semaine)"], ["Plancher", "facilité de dépôt (24 h)"]])],
      ["Si la BCE monte ses taux", "", F.flow(["Taux ↑", "Demande ↓", "Prix ↓, après plusieurs mois"])]
    ] }
  ] } });
