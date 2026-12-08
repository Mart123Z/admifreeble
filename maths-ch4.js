/* Maths · Chapitre 4 : résolution matricielle d'un système linéaire de 2 équations à 2 inconnues */
MATHS.ch["maths-4"] = function () {
  const { H, box, exemple, exoHTML: X } = MATHS;

  /* ===================== EXERCICES ===================== */
  const E = {};
  E.mul = { id: "mul", t: "", q: H`<p>Soient ¤A=\begin{pmatrix}1&5\\2&3\end{pmatrix}¤, ¤B=\begin{pmatrix}-3&0\\1&2\end{pmatrix}¤ et ¤I=\begin{pmatrix}1&0\\0&1\end{pmatrix}¤. Calculer ¤AB¤, ¤BA¤, ¤AI¤ et ¤IA¤. Que remarque-t-on ?</p>`,
    a: H`¤¤AB=\begin{pmatrix}1\times(-3)+5\times 1 & 1\times 0+5\times 2\\ 2\times(-3)+3\times 1 & 2\times 0+3\times 2\end{pmatrix}=\begin{pmatrix}2&10\\-3&6\end{pmatrix}¤¤
¤¤BA=\begin{pmatrix}-3\times 1+0\times 2 & -3\times 5+0\times 3\\ 1\times 1+2\times 2 & 1\times 5+2\times 3\end{pmatrix}=\begin{pmatrix}-3&-15\\5&11\end{pmatrix}¤¤
<p>On a ¤AB\neq BA¤ : la multiplication de matrices carrées n’est pas commutative.</p>
¤¤AI=\begin{pmatrix}1&5\\2&3\end{pmatrix}\qquad IA=\begin{pmatrix}1&5\\2&3\end{pmatrix}¤¤<p><b>Conclusion</b> : ¤AI=IA=A¤. C’est l’équivalent, dans ¤\mathbb{R}¤, de ¤x\times 1=1\times x=x¤ : ¤I¤ est l’élément neutre des matrices carrées d’ordre 2.</p>` };
  E.inv = { id: "inv", t: "", q: H`<p>Soit ¤A=\begin{pmatrix}5&2\\1&3\end{pmatrix}¤.</p><ol><li>Montrer que ¤A¤ est inversible.</li><li>Déterminer ¤A^{-1}¤.</li><li>Vérifier que ¤AA^{-1}=I¤ et ¤A^{-1}A=I¤.</li></ol>`,
    a: H`<p><b>1)</b> ¤\det(A)=5\times 3-1\times 2=15-2=13\neq 0¤. Ainsi, ¤A¤ est inversible.</p>
<p><b>2)</b> Sachant que ¤A¤ est inversible :</p>¤¤A^{-1}=\frac{1}{13}\begin{pmatrix}3&-2\\-1&5\end{pmatrix}¤¤
<p><b>3)</b></p>¤¤\begin{aligned}AA^{-1}&=\frac{1}{13}\begin{pmatrix}5&2\\1&3\end{pmatrix}\begin{pmatrix}3&-2\\-1&5\end{pmatrix}=\frac{1}{13}\begin{pmatrix}5\times 3-1\times 2 & -2\times 5+5\times 2\\ 3-3 & -2+3\times 5\end{pmatrix}\\&=\frac{1}{13}\begin{pmatrix}13&0\\0&13\end{pmatrix}=\begin{pmatrix}1&0\\0&1\end{pmatrix}=I_2\end{aligned}¤¤
¤¤A^{-1}A=\frac{1}{13}\begin{pmatrix}3&-2\\-1&5\end{pmatrix}\begin{pmatrix}5&2\\1&3\end{pmatrix}=\frac{1}{13}\begin{pmatrix}15-2&6-6\\-5+5&-2+15\end{pmatrix}=\frac{1}{13}\begin{pmatrix}13&0\\0&13\end{pmatrix}=I_2¤¤` };
  E.vec = { id: "vec", kind: "Exemple", t: "", q: H`<p>Soient ¤A=\begin{pmatrix}-5&-3\\2&0\end{pmatrix}¤ et ¤B=\begin{pmatrix}-1\\7\end{pmatrix}¤. Calculer ¤AB¤.</p>`,
    a: H`¤¤AB=\begin{pmatrix}-5&-3\\2&0\end{pmatrix}\begin{pmatrix}-1\\7\end{pmatrix}=\begin{pmatrix}(-5)\times(-1)+(-3)\times 7\\ 2\times(-1)+0\times 7\end{pmatrix}=\begin{pmatrix}-16\\-2\end{pmatrix}¤¤` };
  E.e21 = { id: "e21", t: "21 p. 301", q: H`<p>Résoudre matriciellement le système suivant :</p>¤¤\begin{cases}6x+5y=2\\ x+y=-3\end{cases}¤¤`,
    a: H`¤¤\underbrace{\begin{pmatrix}6&5\\1&1\end{pmatrix}}_{A}\underbrace{\begin{pmatrix}x\\y\end{pmatrix}}_{X}=\underbrace{\begin{pmatrix}2\\-3\end{pmatrix}}_{B}¤¤
<p>¤\det\begin{pmatrix}6&5\\1&1\end{pmatrix}=6-5=1\neq 0¤, donc l’inverse de la matrice existe.</p>
¤¤AX=B\iff A^{-1}AX=A^{-1}B\iff IX=A^{-1}B\iff X=A^{-1}B¤¤
¤¤\text{avec}\quad A^{-1}=\frac{1}{1}\begin{pmatrix}1&-5\\-1&6\end{pmatrix}=\begin{pmatrix}1&-5\\-1&6\end{pmatrix}¤¤
¤¤A^{-1}B=\begin{pmatrix}1&-5\\-1&6\end{pmatrix}\begin{pmatrix}2\\-3\end{pmatrix}=\begin{pmatrix}2+15\\-2-18\end{pmatrix}=\begin{pmatrix}17\\-20\end{pmatrix}¤¤<p>D’où ¤S=\{(17\,;-20)\}¤.</p>` };
  E.e25 = { id: "e25", t: "25 p. 301", q: H`<p>Résoudre matriciellement le système suivant :</p>¤¤\begin{cases}x+3y=7\\ 3x-y=1\end{cases}¤¤`,
    a: H`<p>Avec ¤AX=B¤ :</p>¤¤\begin{pmatrix}1&3\\3&-1\end{pmatrix}\begin{pmatrix}x\\y\end{pmatrix}=\begin{pmatrix}7\\1\end{pmatrix}¤¤
<p>Et ¤\det(A)=1\times(-1)-3\times 3=-1-9=-10\neq 0¤.</p>¤¤\text{D’où}\quad A^{-1}=\frac{1}{-10}\begin{pmatrix}-1&-3\\-3&1\end{pmatrix}¤¤
¤¤AX=B\iff A^{-1}AX=A^{-1}B\iff IX=A^{-1}B\iff X=A^{-1}B¤¤
¤¤A^{-1}B=\frac{1}{-10}\begin{pmatrix}-1&-3\\-3&1\end{pmatrix}\begin{pmatrix}7\\1\end{pmatrix}=\frac{1}{-10}\begin{pmatrix}-10\\-20\end{pmatrix}=\begin{pmatrix}1\\2\end{pmatrix}¤¤<p>¤S=\{(1\,;2)\}¤</p>` };

  /* ===================== SYNTHÈSE ===================== */
  const S = [];
  S.push({ id: "mat", title: "I. Matrice carrée d’ordre 2", html:
    H`<p>Une matrice est un tableau de nombres. Dans ce chapitre, on travaille avec des matrices <b>carrées d’ordre 2</b> (2 lignes et 2 colonnes) : elles permettent d’écrire un système de 2 équations à 2 inconnues de façon très compacte, puis de le résoudre en une seule opération.</p>
<h3 class="mh3">A. Définition</h3>` +
    box("def", H`<p>Une matrice carrée d’ordre 2 est définie par 2 lignes et 2 colonnes :</p>⟦⟦A=\begin{pmatrix}a&b\\c&d\end{pmatrix}⟧⟧<p>où ¤a¤, ¤b¤, ¤c¤ et ¤d¤ sont des réels.</p>`) +
    exemple(H`<p>¤A=\begin{pmatrix}2&0\\-5&4\end{pmatrix}¤ ; &nbsp; ¤O_2=\begin{pmatrix}0&0\\0&0\end{pmatrix}¤ (matrice nulle) ; &nbsp; ¤I=\begin{pmatrix}1&0\\0&1\end{pmatrix}¤ (matrice unité).</p>`) +
    H`<h3 class="mh3">B. Addition de matrices</h3><p>On additionne deux matrices <b>case par case</b> : chaque coefficient de ¤A¤ s’ajoute au coefficient de ¤B¤ placé au même endroit.</p>` +
    box("def", H`<p>Soient ¤A=\begin{pmatrix}a&b\\c&d\end{pmatrix}¤ et ¤B=\begin{pmatrix}a'&b'\\c'&d'\end{pmatrix}¤.</p>⟦⟦A+B=\begin{pmatrix}a+a'&b+b'\\c+c'&d+d'\end{pmatrix}⟧⟧`) +
    H`¤¤B+A=\begin{pmatrix}a'+a&b'+b\\c'+c&d'+d\end{pmatrix}¤¤` +
    box("ret", H`⟦A+B=B+A⟧ : l’addition des matrices est commutative.`) +
    H`<h3 class="mh3">C. Multiplication de matrices</h3><p>La multiplication ne se fait <b>pas</b> case par case : pour obtenir le coefficient situé à la ligne ¤i¤ et à la colonne ¤j¤ de ¤AB¤, on multiplie la ligne ¤i¤ de ¤A¤ par la colonne ¤j¤ de ¤B¤ (premier élément × premier élément + second × second).</p>` +
    box("def", H`<p>Soient ¤A=\begin{pmatrix}a&b\\c&d\end{pmatrix}¤ et ¤B=\begin{pmatrix}a'&b'\\c'&d'\end{pmatrix}¤.</p>⟦⟦A\times B=\begin{pmatrix}a&b\\c&d\end{pmatrix}\begin{pmatrix}a'&b'\\c'&d'\end{pmatrix}=\begin{pmatrix}aa'+bc'&ab'+bd'\\ca'+dc'&cb'+dd'\end{pmatrix}⟧⟧`) +
    X(E.mul) +
    box("ret", H`<ul><li>En général ⟦AB\neq BA⟧ : la multiplication de matrices carrées n’est pas commutative (l’ordre compte).</li><li>⟦AI=IA=A⟧ : ¤I¤ est l’élément neutre des matrices carrées d’ordre 2.</li></ul>`) +
    H`<h3 class="mh3">D. Inverse d’une matrice carrée d’ordre 2</h3><p>Dans ¤\mathbb{R}¤, l’inverse d’un nombre ¤a\neq 0¤ est ¤a^{-1}=\frac{1}{a}¤, car ¤a\times a^{-1}=1¤. Pour les matrices, on cherche de même une matrice ¤A^{-1}¤ telle que ¤AA^{-1}=I¤. Elle n’existe que si le <b>déterminant</b> de ¤A¤ n’est pas nul.</p>` +
    box("def", H`<p>Une matrice réelle ¤A¤ est inversible ssi ⟦\det(A)\neq 0⟧, avec</p>⟦⟦A=\begin{pmatrix}a&b\\c&d\end{pmatrix}\qquad \det(A)=\begin{vmatrix}a&b\\c&d\end{vmatrix}=a\times d-c\times b⟧⟧<p>L’inverse de ¤A¤, noté ¤A^{-1}¤, est</p>⟦⟦A^{-1}=\frac{1}{\det(A)}\begin{pmatrix}d&-b\\-c&a\end{pmatrix}⟧⟧<p>On a ⟦AA^{-1}=I⟧ et ⟦A^{-1}A=I⟧.</p>`) +
    H`<p>Méthode : on <b>échange</b> les deux coefficients de la diagonale (¤a¤ et ¤d¤), on <b>change le signe</b> des deux autres (¤b¤ et ¤c¤), puis on divise tout par le déterminant.</p>` +
    X(E.inv) +
    H`<h3 class="mh3">E. Multiplication d’une matrice carrée d’ordre 2 par un vecteur colonne</h3><p>Un vecteur colonne est une matrice à 2 lignes et 1 colonne. On applique la même règle « ligne × colonne » : le résultat est encore un vecteur colonne.</p>` +
    box("def", H`¤¤A=\begin{pmatrix}a&b\\c&d\end{pmatrix}_{2,2}\qquad B=\begin{pmatrix}u\\v\end{pmatrix}_{2,1}¤¤⟦⟦AB=\begin{pmatrix}a\times u+b\times v\\c\times u+d\times v\end{pmatrix}⟧⟧<p>¤AB¤ est une matrice colonne.</p>`) +
    X(E.vec) });

  S.push({ id: "res", title: "II. Résolution matricielle d’un système linéaire de 2 équations à 2 inconnues", html:
    H`<p>On reprend les systèmes du chapitre 2, mais on les résout avec les matrices : on regroupe les coefficients dans une matrice ¤A¤, les inconnues dans un vecteur ¤X¤ et les seconds membres dans un vecteur ¤B¤.</p>¤¤(S)\begin{cases}ax+by=c\\ a'x+b'y=c'\end{cases}¤¤` +
    box("def", H`<p><b>Écriture matricielle du système ¤(S)¤</b></p>⟦⟦(S)\iff AX=B⟧⟧<p>où ¤A=\begin{pmatrix}a&b\\a'&b'\end{pmatrix}¤ ; ¤X=\begin{pmatrix}x\\y\end{pmatrix}¤ ; ¤B=\begin{pmatrix}c\\c'\end{pmatrix}¤.</p>`) +
    H`<p>En effet :</p>¤¤AX=B\iff\begin{pmatrix}a&b\\a'&b'\end{pmatrix}\begin{pmatrix}x\\y\end{pmatrix}=\begin{pmatrix}c\\c'\end{pmatrix}\iff\begin{pmatrix}ax+by\\a'x+b'y\end{pmatrix}=\begin{pmatrix}c\\c'\end{pmatrix}\iff\begin{cases}ax+by=c\\ a'x+b'y=c'\end{cases}¤¤` +
    box("rq", H`<p>Dans ¤\mathbb{R}¤ : ¤ax=b¤ ⟺ (si ¤a\neq 0¤, ¤a^{-1}¤ est l’inverse de ¤a¤) ¤a^{-1}ax=a^{-1}b \iff 1\times x=a^{-1}b \iff x=a^{-1}b=\dfrac{b}{a}¤. On fait exactement la même chose avec les matrices.</p>`) +
    box("thm", H`<p>¤AX=B¤ (1). Si ¤\det(A)\neq 0¤, alors ¤A^{-1}¤ existe et</p>⟦⟦(1)\iff A^{-1}AX=A^{-1}B\iff IX=A^{-1}B\iff X=A^{-1}B⟧⟧`, "Résolution") +
    H`<p>Méthode : (1) écrire ¤A¤, ¤X¤ et ¤B¤ ; (2) calculer ¤\det(A)¤ et vérifier qu’il n’est pas nul ; (3) calculer ¤A^{-1}¤ ; (4) calculer ¤A^{-1}B¤ : ses deux coefficients sont ¤x¤ et ¤y¤. Pensez à vérifier la solution dans le système de départ.</p>` +
    X(E.e21) + X(E.e25) });

  const parts = [
    { t: "I. Matrice carrée d’ordre 2", ex: [E.mul, E.inv, E.vec] },
    { t: "II. Résolution matricielle", ex: [E.e21, E.e25] }
  ];

  /* ===================== FLASHCARDS ===================== */
  const flashcards = [
    { tag: "Matrices", q: "Qu’est-ce qu’une matrice carrée d’ordre 2 ?", a: "Un tableau de réels à 2 lignes et 2 colonnes : ¤A=\\begin{pmatrix}a&b\\\\c&d\\end{pmatrix}¤." },
    { tag: "Matrices", q: "Matrice nulle ¤O_2¤ et matrice unité ¤I¤ ?", a: "¤O_2=\\begin{pmatrix}0&0\\\\0&0\\end{pmatrix}¤ ; ¤I=\\begin{pmatrix}1&0\\\\0&1\\end{pmatrix}¤." },
    { tag: "Addition", q: "Comment additionne-t-on deux matrices ? Est-ce commutatif ?", a: "Case par case. Oui : ¤A+B=B+A¤." },
    { tag: "Produit", q: "Produit ¤\\begin{pmatrix}a&b\\\\c&d\\end{pmatrix}\\begin{pmatrix}a'&b'\\\\c'&d'\\end{pmatrix}¤ ?", a: "¤\\begin{pmatrix}aa'+bc'&ab'+bd'\\\\ca'+dc'&cb'+dd'\\end{pmatrix}¤ (ligne × colonne)." },
    { tag: "Produit", q: "La multiplication de matrices est-elle commutative ?", a: "Non : en général ¤AB\\neq BA¤." },
    { tag: "Produit", q: "Rôle de ¤I¤ ?", a: "Élément neutre : ¤AI=IA=A¤ (comme ¤x\\times 1=x¤ dans ¤\\mathbb{R}¤)." },
    { tag: "Inverse", q: "Déterminant de ¤\\begin{pmatrix}a&b\\\\c&d\\end{pmatrix}¤ ?", a: "¤\\det(A)=ad-cb¤" },
    { tag: "Inverse", q: "Quand ¤A¤ est-elle inversible ?", a: "Ssi ¤\\det(A)\\neq 0¤." },
    { tag: "Inverse", q: "Formule de ¤A^{-1}¤ ?", a: "¤A^{-1}=\\dfrac{1}{\\det(A)}\\begin{pmatrix}d&-b\\\\-c&a\\end{pmatrix}¤ : on échange ¤a¤ et ¤d¤, on change le signe de ¤b¤ et ¤c¤." },
    { tag: "Inverse", q: "Comment vérifier ¤A^{-1}¤ ?", a: "¤AA^{-1}=A^{-1}A=I¤." },
    { tag: "Vecteur", q: "¤\\begin{pmatrix}a&b\\\\c&d\\end{pmatrix}\\begin{pmatrix}u\\\\v\\end{pmatrix}=\\,?¤", a: "¤\\begin{pmatrix}au+bv\\\\cu+dv\\end{pmatrix}¤ (une matrice colonne)." },
    { tag: "Systèmes", q: "Écriture matricielle de ¤\\begin{cases}ax+by=c\\\\a'x+b'y=c'\\end{cases}¤ ?", a: "¤AX=B¤ avec ¤A=\\begin{pmatrix}a&b\\\\a'&b'\\end{pmatrix}¤, ¤X=\\begin{pmatrix}x\\\\y\\end{pmatrix}¤, ¤B=\\begin{pmatrix}c\\\\c'\\end{pmatrix}¤." },
    { tag: "Systèmes", q: "Solution de ¤AX=B¤ quand ¤\\det(A)\\neq 0¤ ?", a: "¤X=A^{-1}B¤ (car ¤A^{-1}AX=IX=X¤)." }
  ];

  /* ===================== FICHE DE RÉVISION ===================== */
  const ess = {
    idea: "Une matrice carrée d’ordre 2 range 4 nombres en 2 lignes et 2 colonnes. On sait les <b>additionner</b> (case par case), les <b>multiplier</b> (ligne × colonne, pas commutatif) et les <b>inverser</b> si le déterminant n’est pas nul : un système s’écrit alors ¤AX=B¤ et se résout par ¤X=A^{-1}B¤.",
    blocks: [
      { k: "form", t: "Opérations", items: [["Matrice", "¤A=\\begin{pmatrix}a&b\\\\c&d\\end{pmatrix}¤"], ["Somme", "¤\\begin{pmatrix}a+a'&b+b'\\\\c+c'&d+d'\\end{pmatrix}¤ ; ¤A+B=B+A¤"], ["Produit", "¤\\begin{pmatrix}aa'+bc'&ab'+bd'\\\\ca'+dc'&cb'+dd'\\end{pmatrix}¤"], ["Attention", "¤AB\\neq BA¤ en général"], ["Neutre", "¤I=\\begin{pmatrix}1&0\\\\0&1\\end{pmatrix}¤, ¤AI=IA=A¤"]] },
      { k: "form", t: "Inverse", items: [["Déterminant", "¤\\det(A)=ad-cb¤"], ["Inversible", "ssi ¤\\det(A)\\neq 0¤"], ["Formule", "¤A^{-1}=\\dfrac{1}{\\det A}\\begin{pmatrix}d&-b\\\\-c&a\\end{pmatrix}¤"], ["Vérification", "¤AA^{-1}=A^{-1}A=I¤"]] },
      { k: "form", t: "Matrice × vecteur", items: [["Produit", "¤\\begin{pmatrix}a&b\\\\c&d\\end{pmatrix}\\begin{pmatrix}u\\\\v\\end{pmatrix}=\\begin{pmatrix}au+bv\\\\cu+dv\\end{pmatrix}¤"]] },
      { k: "flow", t: "Résoudre un système", items: ["Écrire ¤AX=B¤", "¤\\det(A)\\neq 0¤ ?", "Calculer ¤A^{-1}¤", "¤X=A^{-1}B¤", "Vérifier"] }
    ]
  };

  /* ===================== ÉVALUATIONS ===================== */
  const T = "MÉTHODES QUANTITATIVES ET MATHÉMATIQUES";
  const cover = (d, b) => ["<b>Durée</b> : " + d, "<b>Calculatrice</b> : non programmable autorisée", "<b>Documents</b> : aucun", "<b>Barème</b> : sur " + b + " points"];
  const ev0 = { id: "mev-4-0", title: T, sub: "Évaluation éclair n° 0 · Chapitre 4 : résolution matricielle", cover: cover("15 minutes", 10),
    intro: "Petite évaluation de 15 minutes sur les bases du chapitre 4. Réponds sous chaque question, puis ouvre la correction à droite.",
    ex: [{ h: "QUESTIONS RAPIDES", pts: "10 points", items: [
      { q: H`<p>1. Soient ¤A=\begin{pmatrix}2&1\\0&3\end{pmatrix}¤ et ¤B=\begin{pmatrix}1&-1\\4&2\end{pmatrix}¤. Calculer ¤A+B¤ et ¤AB¤.</p>`, pt: "3 pts", z: .35, c: H`¤¤A+B=\begin{pmatrix}3&0\\4&5\end{pmatrix}\qquad AB=\begin{pmatrix}2+4&-2+2\\0+12&0+6\end{pmatrix}=\begin{pmatrix}6&0\\12&6\end{pmatrix}¤¤` },
      { q: H`<p>2. Calculer le déterminant et l’inverse de ¤M=\begin{pmatrix}4&3\\1&1\end{pmatrix}¤.</p>`, pt: "3 pts", z: .3, c: H`<p>¤\det(M)=4-3=1\neq 0¤ ; ¤M^{-1}=\begin{pmatrix}1&-3\\-1&4\end{pmatrix}¤.</p>` },
      { q: H`<p>3. Résoudre matriciellement ¤\begin{cases}2x+y=5\\ x+y=3\end{cases}¤.</p>`, pt: "4 pts", z: .4, c: H`<p>¤A=\begin{pmatrix}2&1\\1&1\end{pmatrix}¤, ¤\det A=1¤, ¤A^{-1}=\begin{pmatrix}1&-1\\-1&2\end{pmatrix}¤.</p>¤¤X=A^{-1}B=\begin{pmatrix}5-3\\-5+6\end{pmatrix}=\begin{pmatrix}2\\1\end{pmatrix}\qquad S=\{(2\,;1)\}¤¤` }] }] };
  const ev1 = { id: "mev-4-1", title: T, sub: "Évaluation d’entraînement n° 1 · Chapitre 4 : résolution matricielle", cover: cover("1 h 30", 20),
    intro: "Sujet d’entraînement sur le chapitre 4 uniquement. Écris sous chaque question, puis ouvre la correction : elle s’affiche à droite de ta copie.",
    ex: [
      { h: "EXERCICE 1. OPÉRATIONS SUR LES MATRICES", pts: "6 points", intro: H`<p>Soient ¤A=\begin{pmatrix}1&2\\3&-1\end{pmatrix}¤ et ¤B=\begin{pmatrix}0&4\\-2&1\end{pmatrix}¤.</p>`, items: [
        { q: H`<p>a. Calculer ¤A+B¤.</p>`, pt: "1 pt", z: .25, c: H`¤¤A+B=\begin{pmatrix}1&6\\1&0\end{pmatrix}¤¤` },
        { q: H`<p>b. Calculer ¤AB¤ et ¤BA¤. Conclure.</p>`, pt: "4 pts", z: .55, c: H`¤¤AB=\begin{pmatrix}0-4&4+2\\0+2&12-1\end{pmatrix}=\begin{pmatrix}-4&6\\2&11\end{pmatrix}\qquad BA=\begin{pmatrix}0+12&0-4\\-2+3&-4-1\end{pmatrix}=\begin{pmatrix}12&-4\\1&-5\end{pmatrix}¤¤<p>¤AB\neq BA¤ : le produit n’est pas commutatif.</p>` },
        { q: H`<p>c. Sans calcul, que vaut ¤AI¤ ? Pourquoi ?</p>`, pt: "1 pt", z: .2, c: H`<p>¤AI=A¤, car ¤I¤ est l’élément neutre.</p>` }] },
      { h: "EXERCICE 2. INVERSE", pts: "5 points", items: [
        { q: H`<p>a. Montrer que ¤M=\begin{pmatrix}3&4\\2&3\end{pmatrix}¤ est inversible, calculer ¤M^{-1}¤ et vérifier que ¤MM^{-1}=I¤.</p>`, pt: "3,5 pts", z: .55, c: H`<p>¤\det M=9-8=1\neq 0¤ : inversible. ¤M^{-1}=\begin{pmatrix}3&-4\\-2&3\end{pmatrix}¤.</p>¤¤MM^{-1}=\begin{pmatrix}9-8&-12+12\\6-6&-8+9\end{pmatrix}=I¤¤` },
        { q: H`<p>b. ¤N=\begin{pmatrix}2&6\\1&3\end{pmatrix}¤ est-elle inversible ?</p>`, pt: "1,5 pt", z: .2, c: H`<p>¤\det N=6-6=0¤ : ¤N¤ n’est pas inversible.</p>` }] },
      { h: "EXERCICE 3. MATRICE × VECTEUR", pts: "3 points", items: [
        { q: H`<p>Calculer ¤\begin{pmatrix}2&-1\\4&3\end{pmatrix}\begin{pmatrix}3\\-2\end{pmatrix}¤.</p>`, pt: "3 pts", z: .3, c: H`¤¤\begin{pmatrix}6+2\\12-6\end{pmatrix}=\begin{pmatrix}8\\6\end{pmatrix}¤¤` }] },
      { h: "EXERCICE 4. RÉSOLUTION MATRICIELLE", pts: "6 points", items: [
        { q: H`<p>Résoudre matriciellement ¤\begin{cases}3x+2y=12\\ x-y=-1\end{cases}¤ en détaillant toutes les étapes, puis vérifier.</p>`, pt: "6 pts", z: .9, c: H`<p>¤A=\begin{pmatrix}3&2\\1&-1\end{pmatrix}¤, ¤X=\begin{pmatrix}x\\y\end{pmatrix}¤, ¤B=\begin{pmatrix}12\\-1\end{pmatrix}¤.</p><p>¤\det A=-3-2=-5\neq 0¤ ; ¤A^{-1}=-\dfrac{1}{5}\begin{pmatrix}-1&-2\\-1&3\end{pmatrix}¤.</p>¤¤X=A^{-1}B=-\frac{1}{5}\begin{pmatrix}-12+2\\-12-3\end{pmatrix}=-\frac{1}{5}\begin{pmatrix}-10\\-15\end{pmatrix}=\begin{pmatrix}2\\3\end{pmatrix}¤¤<p>Vérification : ¤6+6=12¤ et ¤2-3=-1¤. ¤S=\{(2\,;3)\}¤</p>` }] }
    ] };
  const ev2 = { id: "mev-4-2", title: T, sub: "Évaluation d’entraînement n° 2 · Chapitre 4 : résolution matricielle", cover: cover("1 h 30", 20),
    intro: "Deuxième sujet d’entraînement sur le chapitre 4. Écris sous chaque question, puis ouvre la correction à droite.",
    ex: [
      { h: "EXERCICE 1. OPÉRATIONS", pts: "5 points", intro: H`<p>¤A=\begin{pmatrix}-1&3\\2&0\end{pmatrix}¤ et ¤B=\begin{pmatrix}4&1\\-3&2\end{pmatrix}¤.</p>`, items: [
        { q: H`<p>Calculer ¤A+B¤, ¤AB¤ et ¤BA¤.</p>`, pt: "5 pts", z: .7, c: H`¤¤A+B=\begin{pmatrix}3&4\\-1&2\end{pmatrix}\quad AB=\begin{pmatrix}-4-9&-1+6\\8&2\end{pmatrix}=\begin{pmatrix}-13&5\\8&2\end{pmatrix}\quad BA=\begin{pmatrix}-4+2&12\\3+4&-9\end{pmatrix}=\begin{pmatrix}-2&12\\7&-9\end{pmatrix}¤¤` }] },
      { h: "EXERCICE 2. INVERSE", pts: "5 points", items: [
        { q: H`<p>a. Calculer l’inverse de ¤P=\begin{pmatrix}7&3\\2&1\end{pmatrix}¤.</p>`, pt: "2,5 pts", z: .3, c: H`<p>¤\det P=7-6=1¤ : ¤P^{-1}=\begin{pmatrix}1&-3\\-2&7\end{pmatrix}¤.</p>` },
        { q: H`<p>b. Pour quelles valeurs de ¤k¤ la matrice ¤\begin{pmatrix}k&2\\3&6\end{pmatrix}¤ est-elle inversible ?</p>`, pt: "2,5 pts", z: .3, c: H`<p>¤\det=6k-6\neq 0 \iff k\neq 1¤.</p>` }] },
      { h: "EXERCICE 3. ÉCRITURE MATRICIELLE", pts: "4 points", items: [
        { q: H`<p>Écrire ¤\begin{cases}5x+2y=1\\ 2x+y=0\end{cases}¤ sous la forme ¤AX=B¤, expliquer pourquoi ¤X=A^{-1}B¤, puis résoudre.</p>`, pt: "4 pts", z: .6, c: H`<p>¤A=\begin{pmatrix}5&2\\2&1\end{pmatrix}¤, ¤B=\begin{pmatrix}1\\0\end{pmatrix}¤. ¤\det A=1\neq 0¤ donc ¤A^{-1}¤ existe et ¤A^{-1}AX=A^{-1}B \iff IX=A^{-1}B \iff X=A^{-1}B¤.</p>¤¤A^{-1}=\begin{pmatrix}1&-2\\-2&5\end{pmatrix}\qquad X=\begin{pmatrix}1\\-2\end{pmatrix}¤¤<p>¤S=\{(1\,;-2)\}¤</p>` }] },
      { h: "EXERCICE 4. RÉSOLUTION MATRICIELLE", pts: "6 points", items: [
        { q: H`<p>Résoudre matriciellement ¤\begin{cases}2x+5y=-4\\ 3x-y=11\end{cases}¤ et vérifier.</p>`, pt: "6 pts", z: .9, c: H`<p>¤\det A=2\times(-1)-3\times 5=-17¤ ; ¤A^{-1}=-\dfrac{1}{17}\begin{pmatrix}-1&-5\\-3&2\end{pmatrix}¤.</p>¤¤X=-\frac{1}{17}\begin{pmatrix}4-55\\12+22\end{pmatrix}=-\frac{1}{17}\begin{pmatrix}-51\\34\end{pmatrix}=\begin{pmatrix}3\\-2\end{pmatrix}¤¤<p>Vérification : ¤6-10=-4¤ et ¤9+2=11¤. ¤S=\{(3\,;-2)\}¤</p>` }] }
    ] };

  return { fid: "maths-ch4", label: "Chapitre 4", title: "Résolution matricielle d’un système linéaire", sections: S, parts, flashcards, ess, quick: ev0, evals: [ev1, ev2] };
};
