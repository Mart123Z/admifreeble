/* Carte mentale : Méthodes quantitatives et mathématiques (révision S1) */
CARTE.add("maths", F => { const R = String.raw, bell = x => Math.exp(-x * x / 2) / 2.5066;
return {
  sub: "Des fonctions pour décrire, des dérivées pour optimiser, des statistiques pour résumer.",
  b: [
    { ch: "maths-1", s: "Fonctions", t: "Les fonctions", c: [
      ["Domaine de définition", "", F.tab(["Dans f(x)", "Condition"], [["dénominateur", "≠ 0"], ["racine", "≥ 0"], ["racine au dénominateur", "&gt; 0"], ["logarithme", "&gt; 0"]])],
      ["Trinôme", "", F.fx(R`¤\Delta=b^2-4ac¤`, R`¤x=\dfrac{-b\pm\sqrt{\Delta}}{2a}¤`)],
      ["Sommet", "a &gt; 0 : minimum. a &lt; 0 : **maximum**, comme pour un profit.", F.plot({ x: [0, 10], y: [0, 10], h: 150, c: [{ f: x => 8 - .42 * (x - 5) ** 2 }], p: [[5, 8, "", 1]], tx: [[5, "−b/(2a)"]], yl: "a &lt; 0" })],
      ["Composée", "On applique g **d’abord**. En général f ∘ g ≠ g ∘ f.", F.flow(["x", "g(x)", "f(g(x))"])],
      ["Réciproque", "f⁻¹ n’est pas 1/f.", F.steps(["f strictement monotone sur I", "Poser y = f(x)", "Isoler x", "Donner le domaine de f⁻¹"])],
      ["En économie", "", F.fx("profit = revenu − coût total", "revenu = prix × quantité", "coût = fixe + unitaire × q")]
    ] },
    { ch: "maths-2", s: "Droites, systèmes", t: "Droites et systèmes d’équations", c: [
      ["La pente", "", F.fx(R`¤a=\dfrac{y_B-y_A}{x_B-x_A}¤`, "y = ax + b")],
      ["Deux droites", "", F.vs(["Parallèles", ["a = a′"]], ["Perpendiculaires", ["a × a′ = −1"]])],
      ["Combien de solutions ?", "det = ab′ − a′b", F.tab(["det", "Droites", "Solutions"], [["≠ 0", "sécantes", "une"], ["= 0", "confondues", "une infinité"], ["= 0", "parallèles", "aucune"]])],
      ["Seuil de rentabilité", "4q = 2q + 5 000, donc **q = 2 500**.", F.plot({ x: [0, 4200], y: [0, 17000], h: 160, c: [{ f: q => 4 * q, l: "revenu", at: 3500, dy: -8 }, { f: q => 2 * q + 5000, l: "coût", at: 300, dy: -10 }], p: [[2500, 10000, "", 1]], tx: [[2500, "2 500"]], ty: [[5000, "5k"], [10000, "10k"]], xl: "q" })],
      ["Équilibre et taxe", "Offre = demande. Une taxe t sur le producteur déplace l’**offre** : f(q) + t."]
    ] },
    { ch: "maths-3", s: "ln et exponentielle", t: "Logarithme et exponentielle", c: [
      ["Deux réciproques", "Symétriques par rapport à y = x.", F.plot({ x: [-3, 4], y: [-3, 4], h: 190, c: [{ f: Math.exp }, { f: x => x > 0 ? Math.log(x) : NaN, d: [.05, 4], l: "ln x", at: 3, dy: 17 }, { f: x => x, k: 4, dash: 1 }], tx: [[1, "1"]], lb: [[.6, 3.2, "eˣ"]] })],
      ["Règles du ln", "", F.fx(R`¤\ln(ab)=\ln a+\ln b¤`, R`¤\ln(a/b)=\ln a-\ln b¤`, R`¤\ln(a^n)=n\ln a¤`)],
      ["Le piège", "ln(a + b) ≠ ln a + ln b."],
      ["Résoudre", "", F.flow(["Domaine", "Un seul ln", "ln A = ln B ⟺ A = B", "Vérifier"])],
      ["Intérêts composés", "Pour trouver une durée, on prend le ln.", F.fx(R`¤S=P(1+i)^n¤`, R`¤n=\dfrac{\ln(S/P)}{\ln(1+i)}¤`)],
      ["Cobb-Douglas", "α et β sont des élasticités.", F.fx(R`¤Y=AK^{\alpha}L^{\beta}¤`, R`¤\ln Y=\ln A+\alpha\ln K+\beta\ln L¤`)]
    ] },
    { ch: "maths-4", s: "Matrices", t: "Résolution matricielle", c: [
      ["Déterminant", "", F.fx(R`¤\begin{vmatrix}a&b\\c&d\end{vmatrix}=ad-bc¤`)],
      ["Inverse", "Existe seulement si det ≠ 0. On échange a et d, on change le signe de b et c.", F.fx(R`¤A^{-1}=\dfrac{1}{\det A}\begin{pmatrix}d&-b\\-c&a\end{pmatrix}¤`)],
      ["Produit", "Ligne × colonne. En général **AB ≠ BA**."],
      ["Résoudre un système", "", F.steps(["Écrire AX = B", "Vérifier det(A) ≠ 0", "Calculer A⁻¹", "X = A⁻¹B"])],
      ["Exemple", "x + 3y = 7 et 3x − y = 1", F.fx(R`¤\det A=-10¤`, "x = 1, y = 2")]
    ] },
    { ch: "maths-5", s: "Une variable", t: "Optimiser à une variable", c: [
      ["Dérivées usuelles", "", F.tab(["f", "f′"], [[R`¤x^n¤`, R`¤nx^{n-1}¤`], [R`¤\ln x¤`, R`¤1/x¤`], [R`¤e^x¤`, R`¤e^x¤`], [R`¤\sqrt{x}¤`, R`¤\frac{1}{2\sqrt{x}}¤`]])],
      ["Opérations", "", F.fx(R`¤(fg)'=f'g+fg'¤`, R`¤\left(\dfrac{f}{g}\right)'=\dfrac{f'g-fg'}{g^2}¤`, R`¤\dfrac{dy}{dx}=\dfrac{dy}{du}\cdot\dfrac{du}{dx}¤`)],
      ["Trouver un extremum", "La tangente est horizontale. y = 18x − ⅔x³ :", F.plot({ x: [-5, 5], y: [-42, 42], h: 165, c: [{ f: x => 18 * x - 2 / 3 * x ** 3 }], p: [[3, 36, "max", 0, -12, -9], [-3, -36, "min", 0, -11, 17]], tx: [[3, "3"], [-3.2, "−3"]] })],
      ["Test de la dérivée seconde", "Au point où f′ = 0 :", F.vs(["f″ &gt; 0", ["convexe ∪", "minimum"]], ["f″ &lt; 0", ["concave ∩", "maximum"]])],
      ["Marginal = dérivée", "Coût marginal en q ≈ coût de l’unité suivante.", F.fx(R`¤C_m=\dfrac{dc}{dq}\qquad R_m=\dfrac{dR}{dq}¤`)],
      ["Élasticité", "", F.fx(R`¤\eta=\dfrac{p}{q}\times\dfrac{dq}{dp}¤`)]
    ] },
    { ch: "maths-6", s: "Plusieurs variables", t: "Optimiser à plusieurs variables", c: [
      ["Dérivée partielle", "On dérive selon x, **y reste constant**. f = x² + xy² :", F.fx(R`¤f_x=2x+y^2\qquad f_y=2xy¤`)],
      ["Point critique", "", F.flow(["f<sub>x</sub> = 0 et f<sub>y</sub> = 0", "Résoudre", "Tester D"])],
      ["Le test du D", "", F.fx(R`¤D=f_{xx}f_{yy}-(f_{xy})^2¤`) + F.tab(null, [["D &gt; 0, fₓₓ &gt; 0", "minimum"], ["D &gt; 0, fₓₓ &lt; 0", "maximum"], ["D &lt; 0", "point selle"], ["D = 0", "on ne sait pas"]])],
      ["Produits liés", "Si le prix de B monte :", F.vs(["Concurrents", ["demande de A ↑"]], ["Complémentaires", ["demande de A ↓"]])],
      ["Lagrangien", "Avec une contrainte g(x, y) = 0.", F.fx(R`¤L=f(x,y)-\lambda\,g(x,y)¤`) + F.steps(["Écrire L", "Annuler L<sub>x</sub>, L<sub>y</sub> et L<sub>λ</sub>", "Résoudre"])],
      ["Que dit λ ?", "Budget + 1 € : l’optimum varie d’environ **λ**."]
    ] },
    { ch: "maths-7", s: "Statistiques", t: "Statistiques descriptives", c: [
      ["Type de variable", "", F.tree("Variable", [["Qualitative nominale", "nationalité"], ["Qualitative ordinale", "satisfaction"], ["Quantitative discrète", "nombre d’enfants"], ["Quantitative continue", "salaire, taille"]])],
      ["Population ou échantillon ?", "On divise par n − 1 pour un échantillon.", F.fx(R`¤V=\dfrac{1}{N}\sum(x_i-\mu)^2¤`, R`¤S^2=\dfrac{1}{n-1}\sum(x_i-\bar{x})^2¤`)],
      ["Exemple : dix notes", "Moyenne 12, médiane 12, mode 12, étendue 8, σ ≈ 2,41.", F.cols([["8", 1], ["9", 1], ["10", 1], ["12", 4, 4, 2], ["14", 1], ["15", 1], ["16", 1]], { h: 135 })],
      ["Coefficient de variation", "Sans unité, il compare des dispersions.", F.fx(R`¤CV=\dfrac{\sigma}{\mu}\times 100¤`) + F.tab(null, [["&lt; 15 %", "faible"], ["15 à 30 %", "modérée"], ["&gt; 30 %", "forte"]])],
      ["Quel graphique ?", "", F.tab(null, [["Qualitative", "barres, circulaire"], ["Discrète", "bâtons"], ["Continue en classes", "histogramme (densités)"]])],
      ["Quartiles", "Q₁, médiane, Q₃ : fréquences cumulées de 25, 50 et 75 %."]
    ] },
    { ch: "maths-8", s: "Loi normale", t: "La loi normale", c: [
      ["La règle 68 – 95 – 99,7", "À 1, 2 et 3 écarts types de la moyenne.", F.plot({ x: [-3.4, 3.4], y: [0, .46], h: 165, area: [{ f: bell, d: [-2, 2] }, { f: bell, d: [-1, 1] }], c: [{ f: bell }], tx: [[-2, "μ−2σ"], [-1, "μ−σ"], [0, "μ"], [1, "μ+σ"], [2, "μ+2σ"]], lb: [[0.45, .16, "68 %"]] })],
      ["Centrer et réduire", "Le z-score : combien d’écarts types au-dessus ou au-dessous.", F.fx(R`¤Z=\dfrac{X-\mu}{\sigma}¤`)],
      ["Lire la table", "Elle donne P(Z ≤ a).", F.tab(null, [["P(Z ≥ a)", "1 − P(Z ≤ a)"], ["P(Z ≤ −a)", "1 − P(Z ≤ a)"], ["P(a ≤ Z ≤ b)", "P(Z ≤ b) − P(Z ≤ a)"], ["P(−a ≤ Z ≤ a)", "2P(Z ≤ a) − 1"]])],
      ["Exemple", "X ↪ N(6 ; 1,5) : P(X ≤ 3) = P(Z ≤ −2) = 1 − 0,9772 = **2,28 %**."],
      ["Les 95 % centraux", "", F.fx(R`¤\mu\pm 1{,}96\,\sigma¤`)],
      ["Variable continue", "Une probabilité est une **aire**. P(X = a) = 0."]
    ] }
  ] } });
