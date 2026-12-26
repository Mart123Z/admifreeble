/* Carte mentale : Processus de décision du consommateur (révision S1) */
CARTE.add("conso", F => { const R = String.raw, P = o => F.plot(Object.assign({ x: [0, 10], y: [0, 10], h: 165 }, o));
return {
  sub: "Ce que je peux acheter + ce que je veux = mon choix, puis la demande du marché.",
  b: [
    { ch: "conso-1", s: "Méthode", t: "La science économique", c: [
      ["L’économie", "La **science du choix** : des ressources rares, des besoins illimités."],
      ["Ceteris paribus", "Toutes choses égales par ailleurs : on isole l’effet d’**une** variable."],
      ["Positif ou normatif ?", "Positif ne veut pas dire vrai.", F.vs(["Positif", ["ce qui est"]], ["Normatif", ["ce qui devrait être"]])],
      ["Corrélation ≠ cause", "Briquets et cancers : la variable omise est le tabac.", F.svg(292, 112, '<path class="cm-ln" d="M128 34L72 74M164 34L220 74"/><path class="cm-ah" d="M66 78l12 -1l-6 -9zM226 78l-12 -1l6 -9z"/><rect class="cm-bx" x="106" y="8" width="80" height="27" rx="7"/><text x="146" y="26" text-anchor="middle" class="cm-b">tabac</text><rect class="cm-bx" x="18" y="80" width="86" height="27" rx="7"/><text x="61" y="98" text-anchor="middle">briquets</text><rect class="cm-bx" x="188" y="80" width="86" height="27" rx="7"/><text x="231" y="98" text-anchor="middle">cancers</text><path class="cm-gd" d="M108 94H184"/>', "Le tabac explique à la fois les briquets et les cancers")]
    ] },
    { ch: "conso-2", s: "Offre, demande", t: "L’offre et la demande", c: [
      ["L’équilibre", "", P({ c: [{ f: x => 9 - .8 * x, l: "demande", at: 7.4, dy: -5 }, { f: x => 1 + .8 * x, l: "offre", at: 8.4, dy: -5 }], p: [[5, 5, "", 1]], tx: [[5, "Q*"]], ty: [[5, "P*"]], xl: "Q", yl: "P" })],
      ["Prix hors équilibre", "", F.vs(["Trop haut", ["excédent", "P ↓"]], ["Trop bas", ["pénurie", "P ↑"]])],
      ["Le long ou déplacement ?", "", F.vs(["Le prix change", ["on glisse **le long** de la courbe"]], ["Autre chose change", ["la courbe se **déplace**", "revenu, goûts, coûts…"]])],
      ["Un choc de demande", "La demande augmente : P ↑ et Q ↑.", P({ c: [{ f: x => 8 - .8 * x, l: "D", at: 1, dy: 20, k: 1 }, { f: x => 11 - .8 * x, l: "D′", at: 3, dy: -6, k: 1, dash: 1 }, { f: x => 1 + .8 * x, l: "O", at: 8.7, dy: -4, k: 2 }], p: [[4.375, 4.5, ""], [6.25, 6, ""]], ar: [[4.7, 2.2, 7.6, 2.2]], xl: "Q", yl: "P" })],
      ["Deux chocs à la fois", "Un des deux effets reste incertain.", F.tab(["Offre", "Demande", "P*", "Q*"], [["+", "+", "?", "↑"], ["+", "−", "↓", "?"], ["−", "+", "↑", "?"], ["−", "−", "?", "↓"]])],
      ["Structures de marché", "", F.tab(["Offreurs", "Demandeurs", ""], [["un", "nombreux", "monopole"], ["quelques", "nombreux", "oligopole"], ["nombreux", "un", "monopsone"], ["nombreux", "nombreux", "CPP"]])]
    ] },
    { ch: "conso-3", s: "Arbitrages", t: "Les arbitrages", c: [
      ["Coût d’opportunité", "Ce que rapportait la **deuxième meilleure** option, et elle seule."],
      ["Exemple : étudier", "", F.tab(null, [["Coûts payés", "frais, logement, livres"], ["Coût d’opportunité", "le salaire non gagné"]])],
      ["Raisonner à la marge", "À quoi consacrer l’heure **suivante** ? Marginal ≠ moyen."],
      ["Choisir", "", F.flow(["Alternatives", "Coûts et avantages", "Coût d’opportunité", "La meilleure"])]
    ] },
    { ch: "conso-4", s: "Budget", t: "La contrainte budgétaire", c: [
      ["La droite de budget", "R = 30, P<sub>V</sub> = 2, P<sub>N</sub> = 1 : Q<sub>N</sub> = 30 − 2Q<sub>V</sub>.", F.plot({ x: [0, 18], y: [0, 34], h: 165, area: [{ f: x => 30 - 2 * x, d: [0, 15] }], c: [{ f: x => 30 - 2 * x, d: [0, 15] }], tx: [[15, "15"]], ty: [[30, "30"]], lb: [[5, 8, "possible"]], xl: "Qv", yl: "Qn" })],
      ["Équation et pente", "La pente est le **prix relatif**, imposé par le marché.", F.fx(R`¤Q_N=\dfrac{R}{P_N}-\dfrac{P_V}{P_N}\,Q_V¤`)],
      ["Le revenu augmente", "Déplacement **parallèle** : la pente ne change pas.", F.plot({ x: [0, 18], y: [0, 34], h: 140, c: [{ f: x => 20 - 2 * x, d: [0, 10], k: 1 }, { f: x => 30 - 2 * x, d: [0, 15], k: 1, dash: 1 }], ar: [[6, 9.5, 9.3, 10.5]], xl: "Qv", yl: "Qn" })],
      ["Un prix augmente", "La droite **pivote** : seul le maximum de ce bien baisse.", F.plot({ x: [0, 18], y: [0, 34], h: 140, c: [{ f: x => 30 - 2 * x, d: [0, 15], k: 2 }, { f: x => 30 - 3.75 * x, d: [0, 8], k: 2, dash: 1 }], ar: [[12.5, 2.5, 8.6, 2.5]], xl: "Qv", yl: "Qn" })]
    ] },
    { ch: "conso-5", s: "Préférences", t: "Les préférences", c: [
      ["Courbes d’indifférence", "Même satisfaction sur toute la courbe. Plus loin de l’origine = mieux.", P({ c: [{ f: x => 9 / x, d: [.9, 7.7], l: "U₁", at: 7.7, dy: 4 }, { f: x => 18 / x, d: [1.8, 7.7], l: "U₂", at: 7.7, dy: 4 }, { f: x => 32 / x, d: [3.2, 7.7], l: "U₃", at: 7.7, dy: 4 }], xl: "Qv", yl: "Qn" })],
      ["Quatre propriétés", "", F.ul(["décroissantes", "ne se croisent pas", "plus haut = plus d’utilité", "convexes"])],
      ["TMS", "Combien de N je cède pour une unité de V.", F.fx(R`¤TMS=-\dfrac{\Delta Q_N}{\Delta Q_V}=\dfrac{Um_V}{Um_N}¤`)],
      ["Utilité marginale", "Positive et **décroissante**. L’utilité est **ordinale** : elle classe, elle ne mesure pas."],
      ["Cas extrêmes", "", F.vs(["Substituts parfaits", ["des droites"]], ["Compléments parfaits", ["un angle droit", "thé + eau chaude"]])]
    ] },
    { ch: "conso-6", s: "Optimum", t: "L’optimum du consommateur", c: [
      ["La tangence", "La droite touche la courbe la plus haute possible.", P({ c: [{ f: x => 9 - .9 * x, l: "budget", at: 6.1, dy: 33, k: 2 }, { f: x => 22.5 / x, d: [2.3, 9.5], l: "U*", at: 8.5, k: 1 }, { f: x => 12 / x, d: [1.25, 5.8], k: 1, dash: 1 }], p: [[5, 4.5, "", 1]], tx: [[5, "X*"]], ty: [[4.5, "Y*"]], xl: "X", yl: "Y" })],
      ["La condition", "", F.fx(R`¤TMS=\dfrac{Um_X}{Um_Y}=\dfrac{P_X}{P_Y}¤`)],
      ["Méthode", "", F.steps(["Calculer Um et TMS", "Poser TMS = rapport des prix", "Écrire Y en fonction de X", "Remplacer dans le budget", "X*, Y*, puis U*"])],
      ["Exemple", "U = 4X<sup>½</sup>Y<sup>½</sup>, P<sub>X</sub> = 6, P<sub>Y</sub> = 8, R = 120.", F.fx("Y = 0,75X", "X* = 10 et Y* = 7,5", "U* ≈ 34,64")],
      ["Raccourci Cobb-Douglas", "", F.fx(R`¤X^*=\dfrac{a}{a+b}\cdot\dfrac{R}{P_X}¤`)]
    ] },
    { ch: "conso-7", s: "Demande individuelle", t: "De la demande individuelle…", c: [
      ["Deux courbes", "", F.tab(null, [["Engel", "quantité selon le **revenu**"], ["Demande", "quantité selon le **prix**"]])],
      ["Normal ou inférieur ?", "", F.vs(["Normal", ["R ↑ → Q ↑"]], ["Inférieur", ["R ↑ → Q ↓"]])],
      ["Le prix monte", "Effet prix = effet de **substitution** + effet **revenu**.", F.tab(["Bien", "ES", "ER", "Total"], [["Normal", "↓", "↓", "↓"], ["Inférieur", "↓", "↑ faible", "↓"], ["Giffen", "↓", "↑ fort", "↑"]])],
      ["À retenir", "Tout bien de Giffen est inférieur, mais pas l’inverse."]
    ] },
    { ch: "conso-8", s: "Demande de marché", t: "… à la demande de marché", c: [
      ["Une somme horizontale", "On additionne les **quantités** à chaque prix, jamais les prix."],
      ["Exemple, à P = 2 €", "Steve : 4 − 4P · Joe : 5 − 2P · David : 6 − 2P.", F.bar([["Steve", 0, "0"], ["Joe", 1, "1"], ["David", 2, "2"], ["Marché", 3, "3"]])],
      ["Surplus du consommateur", "Ce que j’étais prêt à payer − ce que je paie.", P({ area: [{ f: x => 9 - .8 * x, g: () => 4, d: [0, 6.25] }], c: [{ f: x => 9 - .8 * x, l: "demande", at: 7.6, dy: -10 }, { f: () => 4, d: [0, 6.25], k: 2 }], ty: [[4, "P"]], lb: [[2.1, 5.2, "surplus"]], xl: "Q", yl: "P" })]
    ] },
    { ch: "conso-9", s: "Élasticités", t: "Les élasticités", c: [
      ["Élasticité-prix", "", F.fx(R`¤\varepsilon_P=\dfrac{\%\Delta Q}{\%\Delta P}=\dfrac{\Delta Q}{\Delta P}\times\dfrac{P}{Q}¤`)],
      ["Lire |ε|", "", F.vs(["Moins de 1", ["inélastique", "P ↑ → recette ↑"]], ["Plus de 1", ["élastique", "P ↑ → recette ↓"]])],
      ["Demande linéaire", "La pente est constante, pas l’élasticité.", P({ c: [{ f: x => 9 - .9 * x }], p: [[5, 4.5, "|ε| = 1"]], lb: [[3.8, 8, "|ε| &gt; 1"], [8.4, 3.4, "|ε| &lt; 1"]], xl: "Q", yl: "P" })],
      ["Revenu et croisée", "", F.tab(null, [["Revenu &lt; 0", "bien inférieur"], ["Revenu 0 à 1", "nécessité"], ["Revenu &gt; 1", "luxe"], ["Croisée &gt; 0", "substituts"], ["Croisée &lt; 0", "compléments"]])],
      ["Plus élastique si…", "", F.ul(["beaucoup de substituts proches", "un horizon de temps long"])]
    ] },
    { ch: "conso-10", s: "Inégalités", t: "Les inégalités de revenu", c: [
      ["Courbe de Lorenz", "Plus elle est creusée, plus les revenus sont inégaux.", F.plot({ x: [0, 100], y: [0, 100], h: 190, area: [{ f: x => x, g: x => 100 * (x / 100) ** 2.4, d: [0, 100], k: 1 }], c: [{ f: x => x, k: 2 }, { f: x => 100 * (x / 100) ** 2.4, k: 1 }], lb: [[26, 48, "égalité"], [58, 43, "A"], [78, 22, "B"]], xl: "% population", yl: "% revenus" })],
      ["Indice de Gini", "0 = égalité parfaite, 1 = inégalité maximale.", F.fx(R`¤G=\dfrac{A}{A+B}¤`)],
      ["Taux de pauvreté", "Part de la population sous **60 %** du revenu médian (Europe)."],
      ["Quatre philosophies", "", F.tab(null, [["Égalitarisme", "réduire les écarts"], ["Utilitarisme", "maximiser la somme des utilités"], ["Rawls", "maximin, voile d’ignorance"], ["Nozick", "un processus juste, sans redistribution"]])],
      ["Trois outils", "", F.ul(["SMIC", "prestations", "impôt négatif"])]
    ] }
  ] } });
