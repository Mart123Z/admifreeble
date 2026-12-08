/* Maths · Chapitre 2 : droites et systèmes d'équations */
MATHS.ch["maths-2"] = function () {
  const { H, box, exemple, exoHTML: X, plot } = MATHS;

  /* ===================== EXERCICES ===================== */
  const E = {};
  E.d3 = { id: "d3", t: "3 p. 154", q: H`<p>Déterminer la pente (<i>slope</i>) de la droite passant par les points ¤(6\,;-2)¤ et ¤(8\,;-3)¤.</p>`,
    a: H`¤¤a=\frac{-3-(-2)}{8-6}=\frac{-3+2}{2}=-\frac{1}{2}¤¤<p>La pente de la droite est de coefficient ¤-\dfrac{1}{2}¤.</p>` };
  E.d9 = { id: "d9", t: "9 p. 154", q: H`<p>Déterminer l’équation de la droite passant par ¤A=(-1\,;7)¤, de pente ¤-5¤.</p>`,
    a: H`<p>Soit l’équation de droite ¤y=-5x+b¤ : on cherche ¤b¤.</p><p>Ainsi, on injecte ¤A¤, tel que ¤A¤ appartient à la droite :</p>¤¤7=(-5)\times(-1)+b \iff b=7-5 \iff b=2¤¤<p>Ainsi, l’équation de la droite est ¤y=-5x+2¤.</p>` };
  E.d14 = { id: "d14", t: "14 p. 154", q: H`<p>Déterminer l’équation de la droite passant par les points ¤(5\,;2)¤ et ¤(6\,;-4)¤.</p>`,
    a: H`<p>Soit ¤y=ax+b¤.</p>¤¤a=\frac{-4-2}{6-5}=\frac{-6}{1}=-6¤¤<p>D’où ¤y=-6x+b¤. Avec ¤(5\,;2)¤ qui appartient à la droite :</p>¤¤2=-6\times 5+b \iff 2=-30+b \iff b=32¤¤<p>Donc ¤y=-6x+32¤.</p>` };
  E.d18 = { id: "d18", t: "18 p. 154", q: H`<p>Déterminer l’équation de la droite de pente 5 et de <i>y-intercept</i> (ordonnée à l’origine) ¤-7¤.</p>`,
    a: H`<p>¤y=5x-7¤</p>` };
  E.d21 = { id: "d21", t: "21 p. 154", q: H`<p>Déterminer l’équation de la droite horizontale passant par ¤(3\,;-2)¤.</p>`,
    a: H`<p>¤y=-2¤, car la droite est horizontale : tous ses points ont pour ordonnée ¤-2¤.</p>` +
      plot({ x: [-4, 4.5], y: [-3, 3], tx: [-3, 3], ty: [2, -2], c: [{ f: () => -2, k: "acc", lab: "y = −2", at: [3.3, -1.6] }], p: [{ x: 3, y: -2 }], h: 200, w: 320 }) };
  E.d22 = { id: "d22", t: "22 p. 154", q: H`<p>Déterminer l’équation de la droite verticale passant par ¤(-1\,;1)¤.</p>`,
    a: H`<p>¤x=-1¤</p>` +
      plot({ x: [-3.5, 4.5], y: [-2.5, 2.5], tx: [-3, -2, -1, 1, 2, 3, 4], ty: [1, -1], c: [{ pts: [[-1, -2.5], [-1, 2.5]], k: "acc", lab: "x = −1", at: [-0.9, 2.1] }], p: [{ x: -1, y: 1 }], h: 200, w: 320 }) };
  E.d51 = { id: "d51", t: "51 p. 154", q: H`<p>Déterminer l’équation de la droite passant par ¤(0\,;7)¤ et parallèle à la droite d’équation ¤2y-4x-7=0¤.</p>`,
    a: H`¤¤2y-4x-7=0 \iff 2y=4x+7 \iff y=2x+\frac{7}{2}¤¤<p>La droite cherchée a pour pente 2 et passe par ¤(0\,;7)¤ : ¤y=2x+b¤ et ¤(0\,;7)¤ doit lui appartenir.</p>¤¤7=2\times 0+b \iff b=7¤¤<p>D’où ¤y=2x+7¤.</p>` };
  E.d55 = { id: "d55", t: "55 p. 154", q: H`<p>Déterminer la droite perpendiculaire à la droite d’équation ¤y=3x-5¤ et passant par ¤(3\,;4)¤.</p>`,
    a: H`<p>Si la droite est perpendiculaire, son coefficient directeur est l’opposé de l’inverse de 3. Donc l’équation de la droite perpendiculaire est ¤y=-\dfrac{1}{3}x+b¤.</p><p>Quand ¤x=3¤, ¤y=4¤, alors :</p>¤¤4=-\frac{1}{3}\times 3+b \iff b=5¤¤<p>Donc l’équation de la droite est ¤y=-\dfrac{1}{3}x+5¤.</p>` };

  E.add = { id: "add", kind: "Exemple", t: "méthode d’addition", q: H`<p>Résoudre dans ¤\mathbb{R}^2¤ le système suivant :</p>¤¤(S)\begin{cases}3x-4y=13 & (L_1)\\ 2x+3y=3 & (L_2)\end{cases}¤¤`,
    a: H`¤¤\det(S)=\begin{vmatrix}3&-4\\2&3\end{vmatrix}=3\times 3-2\times(-4)=9+8=17\neq 0¤¤<p>Le système admet une seule solution.</p>
¤¤(S)\iff\begin{cases}2x+3y=3 & L_1\leftarrow L_2\\ 3x-4y=13 & L_2\leftarrow L_1\end{cases}\iff\begin{cases}2x+3y=3 & L_1\\ 17y=-17 & L_2\leftarrow 3L_1-2L_2\end{cases}¤¤
¤¤\iff\begin{cases}2x+3\times(-1)=3\\ y=-1\end{cases}\iff\begin{cases}2x=6\\ y=-1\end{cases}\iff\begin{cases}x=3\\ y=-1\end{cases}¤¤<p>¤S=\{(3\,;-1)\}¤</p>` };
  E.sub = { id: "sub", kind: "Exemple", t: "méthode de substitution", q: H`<p>Résoudre le même système par substitution :</p>¤¤(S)\begin{cases}3x-4y=13 & (L_1)\\ 2x+3y=3 & (L_2)\end{cases}¤¤`,
    a: H`<p>Dans ¤L_1¤, par exemple, on calcule ¤x¤ en fonction de ¤y¤ :</p>¤¤3x=13+4y \iff x=\frac{13+4y}{3}¤¤<p>Dans ¤L_2¤, on remplace ¤x¤ par ¤\dfrac{13+4y}{3}¤ :</p>
¤¤\begin{aligned}2\times\frac{13+4y}{3}+3y=3 &\iff \frac{26}{3}+\frac{8}{3}y+3y=3\\&\iff \frac{26}{3}+\frac{8}{3}y+\frac{9y}{3}=\frac{9}{3}\\&\iff 17y=-17\\&\iff y=-1\end{aligned}¤¤
¤¤\text{Donc}\quad x=\frac{13+4\times(-1)}{3}=\frac{9}{3}=3¤¤<p>¤S=\{(3\,;-1)\}¤</p>` };
  E.inf = { id: "inf", kind: "Exemple", t: "une infinité de solutions", q: H`<p>Résoudre dans ¤\mathbb{R}^2¤ :</p>¤¤(S)\begin{cases}2x-5y=13 & (L_1)\\ 6x-15y=39 & (L_2)\end{cases}¤¤`,
    a: H`¤¤\det(S)=\begin{vmatrix}2&-5\\6&-15\end{vmatrix}=2\times(-15)-6\times(-5)=-30+30=0¤¤<p>¤(S)¤ admet soit aucune solution, soit une infinité de solutions.</p>
¤¤3L_1-L_2 \iff (6x-15y)-(6x-15y)=39-39 \iff 0=0¤¤<p>¤(S)¤ admet une infinité de solutions : ¤S=\{(x,y)\ |\ 2x-5y=13\}¤.</p>
<p><b>Autre façon</b> : ¤2x-5y=13 \iff x=\dfrac{5y+13}{2}¤, donc ¤(x,y)=\left(\dfrac{5y+13}{2}\,;y\right)¤ :</p>¤¤S=\left\{\left(\frac{5y+13}{2}\,;y\right)\ \Big|\ y\in\mathbb{R}\right\}¤¤
<p>¤y=0¤ : ¤\left(\tfrac{13}{2}\,;0\right)\in S¤ ; ¤y=1¤ : ¤(9\,;1)\in S¤ ; …</p>
¤¤(S)\iff\begin{cases}-5y=13-2x\\ -15y=39-6x\end{cases}\iff\begin{cases}y=\frac{2}{5}x-\frac{13}{5}\\ y=\frac{2}{5}x-\frac{13}{5}\end{cases}¤¤<p>Les deux droites sont confondues.</p>` };
  E.vide = { id: "vide", kind: "Exemple", t: "aucune solution", q: H`<p>Résoudre dans ¤\mathbb{R}^2¤ le système suivant :</p>¤¤(S)\begin{cases}x+y=7 & (L_1)\\ \frac{1}{5}x+\frac{1}{5}y=3 & (L_2)\end{cases}¤¤`,
    a: H`¤¤\det(S)=\begin{vmatrix}1&1\\ \frac{1}{5}&\frac{1}{5}\end{vmatrix}=1\times\frac{1}{5}-\frac{1}{5}\times 1=0¤¤<p>Le système admet soit une infinité de solutions, soit aucune.</p>
¤¤(S)\iff\begin{cases}x+y=7 & L_1\\ 0=3-\frac{7}{5} & L_2\leftarrow L_2-\frac{1}{5}L_1\end{cases}¤¤<p>¤0=3-\tfrac{7}{5}¤ est impossible, donc pas de solution : ¤S=\varnothing¤.</p>` };

  E.s3 = { id: "s3", kind: "Exemple", t: "", q: H`<p>Résoudre dans ¤\mathbb{R}^3¤ le système suivant :</p>¤¤(S)\begin{cases}2x+y+z=3 & (L_1)\\ -x+2y+2z=1 & (L_2)\\ x-y-3z=-6 & (L_3)\end{cases}¤¤`,
    a: H`<p><b>Méthode d’addition</b></p>¤¤(S)\iff\begin{cases}x-y-3z=-6 & L_1\leftarrow L_3\\ 2x+y+z=3 & L_2\leftarrow L_1\\ -x+2y+2z=1 & L_3\leftarrow L_2\end{cases}\iff\begin{cases}x-y-3z=-6 & L_1\\ 3y+7z=15 & L_2\leftarrow L_2-2L_1\\ y-z=-5 & L_3\leftarrow L_3+L_1\end{cases}¤¤
¤¤\iff\begin{cases}x-y-3z=-6 & L_1\\ 3y+7z=15 & L_2\\ -10z=-30 & L_3\leftarrow 3L_3-L_2\end{cases}¤¤<p>¤z=3¤ ; ¤3y+21=15 \iff y=-2¤ ; ¤x=-6+y+3z=-6-2+9=1¤.</p><p>¤S=\{(1\,;-2\,;3)\}¤</p>
<p><b>Méthode de substitution</b></p><p>¤(L_3)¤ : ¤x=y+3z-6¤. On remplace ¤x¤ par ¤y+3z-6¤ dans ¤(L_2)¤ et ¤(L_1)¤ :</p>
¤¤\begin{cases}-(y+3z-6)+2y+2z=1\\ 2(y+3z-6)+y+z=3\end{cases}\iff\begin{cases}-y-3z+6+2y+2z=1\\ 2y+6z-12+y+z=3\end{cases}\iff\begin{cases}y-z=-5\\ 3y+7z=15\end{cases}¤¤
¤¤\iff\begin{cases}y=-5+z\\ 3(-5+z)+7z=15\end{cases}\iff\begin{cases}y=-5+z\\ 10z=30\end{cases}\iff\begin{cases}z=3\\ y=-2\end{cases}¤¤¤¤x=y+3z-6=-2+3\times 3-6=1¤¤` };
  E.e1 = { id: "e1", t: "1 p. 177", q: H`<p>Résoudre dans ¤\mathbb{R}^2¤ :</p>¤¤(S)\begin{cases}x+4y=3 & L_1\\ 3x-2y=-5 & L_2\end{cases}¤¤`,
    a: H`¤¤\det(S)=1\times(-2)-3\times 4=-14\neq 0¤¤¤¤(S)\iff\begin{cases}x+4y=3\\ -14y=-14 & L_2\leftarrow L_2-3L_1\end{cases}\iff\begin{cases}x=-1\\ y=1\end{cases}¤¤<p>¤S=\{(-1\,;1)\}¤</p>` };
  E.uv = { id: "uv", t: "", q: H`<p>Résoudre dans ¤\mathbb{R}^2¤ :</p>¤¤(S)\begin{cases}u+v=5\\ u-v=7\end{cases}¤¤`,
    a: H`¤¤\det(S)=1\times(-1)-1\times 1=-2\neq 0¤¤<p>Une seule solution.</p>¤¤(S)\iff\begin{cases}u+v=5\\ -2v=2 & L_2\leftarrow L_2-L_1\end{cases}\iff\begin{cases}u+v=5\\ v=-1\end{cases}\iff\begin{cases}u=6\\ v=-1\end{cases}¤¤<p>¤S=\{(6\,;-1)\}¤</p>` };
  E.e15 = { id: "e15", t: "15 p. 177", q: H`<p>Résoudre dans ¤\mathbb{R}^3¤ :</p>¤¤(S)\begin{cases}2x+y+6z=3\\ x-y+4z=1\\ 3x+2y-2z=2\end{cases}¤¤`,
    a: H`¤¤(S)\iff\begin{cases}x-y+4z=1 & L_1\leftarrow L_2\\ 2x+y+6z=3 & L_2\leftarrow L_1\\ 3x+2y-2z=2 & L_3\end{cases}\iff\begin{cases}x-y+4z=1 & L_1\\ 3y-2z=1 & L_2\leftarrow L_2-2L_1\\ 5y-14z=-1 & L_3\leftarrow L_3-3L_1\end{cases}¤¤
¤¤\iff\begin{cases}x-y+4z=1 & L_1\\ 3y-2z=1 & L_2\\ -32z=-8 & L_3\leftarrow 3L_3-5L_2\end{cases}¤¤
<p>¤z=\dfrac{8}{32}=\dfrac{1}{4}¤ ; ¤3y-2\times\dfrac{1}{4}=1 \iff 3y=\dfrac{3}{2} \iff y=\dfrac{1}{2}¤ ; ¤x-\dfrac{1}{2}+4\times\dfrac{1}{4}=1 \iff x=\dfrac{1}{2}¤</p><p>¤S=\left\{\left(\tfrac{1}{2}\,;\tfrac{1}{2}\,;\tfrac{1}{4}\right)\right\}¤</p>` };

  E.eq1 = { id: "eq1", t: "1 p. 186", q: H`<p>La fonction de l’offre est ¤p=\dfrac{3}{100}q+5¤ et la fonction de la demande est ¤p=-\dfrac{5}{100}q+11¤. Déterminer le point d’équilibre.</p>`,
    a: H`<p>On résout le système suivant :</p>¤¤\begin{cases}p=\frac{3}{100}q+5\\ p=-\frac{5}{100}q+11\end{cases}\iff\begin{cases}p-\frac{3}{100}q=5 & L_1\\ p+\frac{5}{100}q=11 & L_2\end{cases}\iff\begin{cases}p-\frac{3}{100}q=5 & L_1\\ \frac{8}{100}q=6 & L_2\leftarrow L_2-L_1\end{cases}¤¤
¤¤\iff\begin{cases}p-\frac{3}{100}q=5\\ q=75\end{cases}\iff\begin{cases}p=7{,}25\\ q=75\end{cases}¤¤<p>Le point d’équilibre a pour coordonnées ¤q_E=75¤ et ¤p_E=7{,}25¤ $.</p>` };
  E.eq5 = { id: "eq5", t: "5", q: H`<p>Fonction de l’offre : ¤p=2q+20¤. Fonction de la demande : ¤p=200-2q^2¤.</p><ol><li>Justifier que la fonction de l’offre est croissante et celle de la demande décroissante.</li><li>Déterminer le point d’équilibre.</li></ol>`,
    a: H`<p><b>1)</b> • L’offre : ¤2>0¤, donc strictement croissante, car c’est le coefficient de la fonction affine.</p><p>• La demande : ¤200-2q^2=0 \iff 2(10-q)(10+q)=0¤, donc ¤q=10¤ ou ¤q=-10¤.</p>
<p>¤a=-2¤, ¤b=0¤, ¤c=200¤ : ¤a<0¤ donc ¤p=200-2q^2¤ admet un maximum en ¤q=-\dfrac{b}{2a}=0¤. Pour ¤q\geq 0¤ (une quantité est positive), la fonction est décroissante.</p>` +
      plot({ x: [-1, 12], y: [-20, 230], origin: false, xl: "q", yl: "p", tx: [{ v: 10, t: "10" }], ty: [{ v: 200, t: "200" }], c: [{ f: q => 200 - 2 * q * q, d: [0, 10.4], k: "p", lab: "demande décroissante", at: [6, 160] }], h: 200, w: 320 }) +
      H`<p><b>2)</b> Pour trouver le point d’équilibre, on résout le système</p>¤¤(S)\begin{cases}p=200-2q^2 & (L_1)\ \text{équation non linéaire}\\ p=2q+20 & (L_2)\ \text{équation linéaire}\end{cases}¤¤<p>Le système ¤(S)¤ est un système non linéaire.</p>
¤¤(L_1)-(L_2)\iff 0=(2q+20)-(200-2q^2)\iff 0=2q^2+2q-180\iff 0=q^2+q-90¤¤
¤¤\Delta=b^2-4ac=1^2-4\times 1\times(-90)=361¤¤¤¤q_1=\frac{-1+\sqrt{361}}{2\times 1}=\frac{18}{2}=9\qquad q_2=\frac{-1-19}{2}=\frac{-20}{2}=-10\ \text{(impossible)}¤¤
¤¤p=2\times 9+20=38\ \$¤¤<p>Le point d’équilibre est ¤q_E=9¤, ¤p_E=38¤ $.</p>` };
  const ex15graph = plot({ x: [-5, 120], y: [-20, 330], origin: true, xl: "q", yl: "p", tx: [{ v: 49, t: "49" }, { v: 50, t: "" }, { v: 100, t: "100" }], ty: [{ v: 100, t: "100" }, { v: 225, t: "225" }, { v: 300, t: "300" }],
    c: [{ f: q => q / 2 + 200, d: [0, 118], k: "b", lab: "offre p = ½q + 200", at: [62, 250] }, { f: q => q / 2 + 202, d: [0, 118], k: "b", dash: true, lab: "après la taxe", at: [80, 268] }, { f: q => -1.5 * q + 300, d: [0, 118], k: "p", lab: "demande", at: [102, 120] }],
    p: [{ x: 50, y: 225, l: "prix d’équilibre (225 $)", dx: 10, dy: 14 }], g: [[50, 225]], h: 300 });
  E.eq15 = { id: "eq15", t: "15 p. 186", q: H`<p>Les fonctions de l’offre et de la demande d’un produit A sont ¤2p-q-400=0¤ et ¤2p+3q-600=0¤.</p><ol><li>Déterminer le point d’équilibre par le calcul et graphiquement.</li><li>Si on impose une taxe de 2 $ par unité vendue, déterminer le nouveau point d’équilibre après la taxe.</li></ol>`,
    a: H`<p><b>1)</b> Pour déterminer le point d’équilibre, on résout le système :</p>¤¤(S)\begin{cases}2p-q-400=0 & (L_1)\\ 2p+3q-600=0 & (L_2)\end{cases}\iff\begin{cases}2p-q-400=0 & L_1\\ 4q-200=0 & L_2\leftarrow L_2-L_1\end{cases}\iff\begin{cases}p=225\\ q=50\end{cases}¤¤
<p>Pour trouver le point d’équilibre graphiquement, on représente les équations : ¤2p-q-400=0 \iff p=\dfrac{1}{2}q+200¤ et ¤2p+3q-600=0 \iff p=-\dfrac{3}{2}q+300¤.</p>` + ex15graph +
      H`<p><b>2)</b> ⚠ La fonction de demande ne change pas : c’est la fonction de l’offre qui va changer.</p><p>Avant la taxe : ¤2p-q-400=0 \iff p=\dfrac{1}{2}q+200¤ (prix unitaire avant la taxe).</p>
¤¤\text{Après la taxe : } p=\frac{1}{2}q+200+2=\frac{1}{2}q+202¤¤<p>La nouvelle fonction de l’offre est ¤p=\dfrac{1}{2}q+202 \iff 2p-q-404=0¤. Pour trouver le prix d’équilibre avec la taxe, on résout le système :</p>
¤¤(S)\begin{cases}2p-q-404=0 & L_1\\ 2p+3q-600=0 & L_2\end{cases}\iff\begin{cases}2p-q-404=0 & L_1\\ 4q-196=0 & L_2\leftarrow L_2-L_1\end{cases}\iff\begin{cases}p=226{,}5\\ q=\frac{196}{4}=49\end{cases}¤¤
<p>Graphiquement, avec les nouvelles fonctions ¤p=\dfrac{1}{2}q+202¤ et ¤p=-\dfrac{3}{2}q+300¤ : le graphique est le même, mais la droite de l’offre est un peu plus haut (pointillés).</p>` };
  E.ex181 = { id: "ex181", kind: "Exemple", t: "1 p. 181", q: H`<p>Fonction de demande : ¤p=-\dfrac{7}{100}q+65¤. Fonction d’offre : ¤p=\dfrac{8}{100}q+50¤.</p><ol type="a"><li>Déterminer le point d’équilibre.</li><li>Déterminer le nouveau point d’équilibre avec une taxe de 1,50 $ sur le prix de l’offre.</li></ol>`,
    a: H`<p><b>a)</b> On cherche à résoudre le système suivant :</p>¤¤(S)\begin{cases}p=-\frac{7}{100}q+65\\ p=\frac{8}{100}q+50\end{cases}\iff\begin{cases}p+\frac{7}{100}q-65=0 & L_1\\ p-\frac{8}{100}q-50=0 & L_2\end{cases}\iff\begin{cases}p+\frac{7}{100}q-65=0 & L_1\\ -\frac{15}{100}q+15=0 & L_2\leftarrow L_2-L_1\end{cases}\iff\begin{cases}p=58\\ q=100\end{cases}¤¤
<p><b>b)</b> Avec une taxe de 1,50 $ sur le prix de l’offre (la demande ne change pas) :</p><p>Avant la taxe : ¤p=\dfrac{8}{100}q+50¤ ; après la taxe : ¤p=\dfrac{8}{100}q+51{,}50¤.</p><p>La nouvelle fonction de l’offre est ¤p=\dfrac{8}{100}q+51{,}50¤. Pour déterminer le nouveau prix d’équilibre, on résout le système :</p>
¤¤(S)\begin{cases}p=-\frac{7}{100}q+65\\ p=\frac{8}{100}q+51{,}50\end{cases}\iff\begin{cases}p+\frac{7}{100}q-65=0 & L_1\\ -\frac{15}{100}q+13{,}5=0 & L_2\leftarrow L_2-L_1\end{cases}\iff\begin{cases}p=58{,}7\\ q=90\end{cases}¤¤` };
  E.br9 = { id: "br9", t: "9 p. 186", q: H`<p>Revenu total ¤R(q)=4q¤ ; coût total ¤C(q)=2q+5000¤. Quand atteint-on le seuil de rentabilité ?</p>`,
    a: H`<p>Seuil de rentabilité : quand ¤R(q)=C(q)¤</p>¤¤4q=2q+5000 \iff 2q=5000 \iff q=\frac{5000}{2} \iff q=2500¤¤` +
      plot({ x: [-150, 4200], y: [-900, 16500], origin: true, xl: "q", yl: "$", tx: [{ v: 2500, t: "2 500" }], ty: [{ v: 5000, t: "5 000" }, { v: 10000, t: "10 000" }], c: [{ f: q => 4 * q, d: [0, 4000], k: "acc", lab: "R(q) = 4q", at: [3200, 15200] }, { f: q => 2 * q + 5000, d: [0, 4100], k: "p", lab: "C(q) = 2q + 5 000", at: [3250, 11000] }], p: [{ x: 2500, y: 10000, l: "seuil", dx: -40, dy: -8 }], g: [[2500, 10000]], t: [{ x: 1250, y: -650, s: "← perte →", an: "middle" }, { x: 3400, y: -650, s: "gain →", an: "middle", k: "g" }], h: 280 }) +
      H`<p>Avant 2 500 unités, l’entreprise est en perte ; au-delà, elle fait un gain.</p>` };
  E.br17 = { id: "br17", t: "17 p. 187", q: H`<p>Le prix unitaire de vente d’un produit A est de 5,50 $. Le coût fixe est de 1 000 $. Le coût variable par unité est de 1,40 $.</p><ol><li>À quel niveau de production y aura-t-il un bénéfice de 2 700 $ ?</li><li>À quel niveau de production y aura-t-il une perte de 450 $ ?</li><li>À quel niveau de production le seuil de rentabilité est-il atteint ?</li></ol>`,
    a: H`<p>¤R_T(q)=5{,}50\times q¤ ; ¤C_T(q)=1000+1{,}40\times q¤</p>¤¤\text{Profit}\quad \Pi(q)=R_T(q)-C_T(q)=5{,}50q-1{,}40q-1000=4{,}1q-1000¤¤
<p><b>1)</b> On résout ¤2700=4{,}1\times q-1000 \iff q=\dfrac{3700}{4{,}1}\approx 902{,}4¤. Il faut produire et vendre environ 903 unités pour un bénéfice de 2 700 $.</p>
<p><b>2)</b> On résout ¤-450=4{,}1q-1000 \iff q=\dfrac{550}{4{,}1}\approx 134¤. Il faut vendre 134 unités pour perdre 450 $.</p>
<p><b>3)</b> Seuil de rentabilité ⟺ ¤\Pi(q)=0 \iff 4{,}1q-1000=0 \iff q=\dfrac{1000}{4{,}1}\approx 243{,}9¤, soit environ 244 unités.</p>` };

  /* ===================== SYNTHÈSE ===================== */
  const S = [];
  S.push({ id: "droites", title: "I. Droites", html:
    H`<p>Une droite (non verticale) a une équation de la forme ¤y=ax+b¤. Le nombre ¤a¤ est sa <b>pente</b> (ou coefficient directeur) : quand ¤x¤ augmente de 1, ¤y¤ augmente de ¤a¤. Le nombre ¤b¤ est l’<b>ordonnée à l’origine</b> (<i>y-intercept</i>) : c’est la valeur de ¤y¤ quand ¤x=0¤.</p><p>Pour trouver l’équation d’une droite, on calcule d’abord la pente (avec deux points, ou à partir d’une droite parallèle ou perpendiculaire), puis on trouve ¤b¤ en remplaçant ¤x¤ et ¤y¤ par les coordonnées d’un point de la droite.</p><h3 class="mh3">Exercices p. 154</h3>` + X(E.d3) +
    box("rap", '<div class="mtwo">' + plot({ x: [-1.5, 5], y: [-1, 4.2], origin: false, tx: [{ v: 1.2, t: "x_A" }, { v: 4, t: "x_B" }], ty: [{ v: 1.6, t: "y_A" }, { v: 3.5, t: "y_B" }], c: [{ f: x => 0.68 * x + 0.78, k: "acc", lab: "D", at: [4.4, 3.5] }], p: [{ x: 1.2, y: 1.6, l: "A", dx: -14 }, { x: 4, y: 3.5, l: "B", dx: -4, dy: -9 }], g: [[1.2, 1.6], [4, 3.5]], h: 200, w: 300 }) + H`<div><p>La pente de ¤D¤ est</p>⟦⟦a=\frac{y_B-y_A}{x_B-x_A}⟧⟧</div></div>`) +
    X(E.d9) +
    box("rap", '<div class="mtwo"><div>' + H`<p>L’équation d’une droite ¤D¤ de pente ¤a¤ est</p>⟦⟦y=ax+b⟧⟧<p>¤b¤ : <i>y-intercept</i> (ordonnée à l’origine).</p></div>` + plot({ x: [-3, 3], y: [-2, 3], c: [{ f: x => 0.5 * x + 0.7, k: "acc", lab: "y = ax + b", at: [-2.9, -0.9] }], p: [{ x: 0, y: 0.7, l: "y-intercept", dx: 8, dy: -8 }], h: 190, w: 300 }) + "</div>") +
    X(E.d14) + X(E.d18) + X(E.d21) +
    box("rq", H`Toutes les droites horizontales ont pour équation ⟦y=b⟧.`) +
    X(E.d22) +
    box("rq", H`Toutes les droites verticales ont pour équation ⟦x=c⟧ (¤c¤ constante).`) +
    box("rq", H`<ul><li>L’équation de l’axe des abscisses est ⟦y=0⟧.</li><li>L’équation de l’axe des ordonnées est ⟦x=0⟧.</li></ul>`) +
    box("rap", H`<p>Soit ¤D¤ la droite d’équation ¤y=ax+b¤ avec ¤a\neq 0¤ et ¤D'¤ la droite d’équation ¤y=a'x+b'¤ avec ¤a'\neq 0¤.</p>⟦⟦D\parallel D' \iff a=a'⟧⟧`) +
    X(E.d51) + X(E.d55) +
    box("rap", H`<p>¤D¤ d’équation ¤y=ax+b¤, ¤a\neq 0¤ ; ¤D'¤ d’équation ¤y=a'x+b'¤, ¤a'\neq 0¤.</p>⟦⟦D\perp D' \iff a'=-\frac{1}{a}\quad(a\times a'=-1)⟧⟧`) });

  const c1 = plot({ x: [-3, 3], y: [-3, 3], tx: [{ v: 0.75, t: "x₀" }], ty: [{ v: 0.75, t: "y₀" }], c: [{ f: x => 0.3 * x + 0.53, k: "acc", lab: "D", at: [2.3, 1.6] }, { f: x => -x + 1.5, k: "b", lab: "D′", at: [2.2, -1.2] }], p: [{ x: 0.75, y: 0.75 }], g: [[0.75, 0.75]], h: 200, w: 280 });
  const c2 = plot({ x: [-3, 3], y: [-3, 3], c: [{ f: x => 0.6 * x + 0.8, k: "acc", lab: "D = D′", at: [1.2, 2.4] }], h: 200, w: 280 });
  const c3 = plot({ x: [-3, 3], y: [-3, 3], c: [{ f: x => -0.6 * x + 0.3, k: "acc", lab: "D", at: [1.6, 0.2] }, { f: x => -0.6 * x - 0.9, k: "b", lab: "D′", at: [1.4, -2.3] }], h: 200, w: 280 });
  S.push({ id: "sys2", title: "II. Système d’équations linéaires à 2 inconnues", html:
    H`<p>Un système de 2 équations linéaires à 2 inconnues, c’est deux équations du type ¤ax+by=c¤ qui doivent être vraies <b>en même temps</b>. Chaque équation est celle d’une droite : résoudre le système revient à chercher les points communs aux deux droites.</p><h3 class="mh3">A. Résolution graphique</h3><p>Résoudre dans ¤\mathbb{R}^2¤ le système</p>¤¤(S)\begin{cases}ax+by=c & L_1\\ a'x+b'y=c' & L_2\end{cases}¤¤` +
    H`<div class="mtwo"><div><p><b>1<sup>er</sup> cas : ¤D¤ et ¤D'¤ ne sont pas parallèles</b></p>${c1}<p>Le système ¤S¤ admet 1 seule solution : ¤S=\{(x_0\,;y_0)\}¤.</p></div>
<div><p><b>2<sup>e</sup> cas : ¤D=D'¤ (les 2 droites sont confondues)</b></p>${c2}<p>Le système ¤S¤ admet une infinité de solutions : ¤S=\{(x,y)\ |\ ax+by=c\}¤.</p></div>
<div><p><b>3<sup>e</sup> cas : ¤D\parallel D'¤ et ¤D\neq D'¤</b></p>${c3}<p>Le système n’admet aucune solution : ¤S=\varnothing¤.</p></div></div>` +
    H`<h3 class="mh3">B. Déterminant d’un système de 2 équations linéaires à 2 inconnues</h3>` +
    box("def", H`¤¤(S)\begin{cases}ax+by=c\\ a'x+b'y=c'\end{cases}¤¤⟦⟦\det(S)=\begin{vmatrix}a&b\\a'&b'\end{vmatrix}=a\times b'-a'\times b⟧⟧<ul><li>Si ⟦\det(S)\neq 0⟧, alors ¤S¤ admet 1 et 1 seule solution.</li><li>Si ⟦\det(S)=0⟧, alors ¤S¤ admet soit une infinité de solutions, soit aucune solution.</li></ul>`) +
    H`<h3 class="mh3">C. Méthode de résolution : addition</h3><p>On combine les lignes (en les multipliant par des nombres bien choisis, puis en les additionnant ou en les soustrayant) pour faire disparaître une inconnue. On trouve alors la seconde inconnue, puis on remplace pour trouver la première.</p>` + X(E.add) +
    H`<h3 class="mh3">D. Méthode de substitution</h3><p>On exprime une inconnue en fonction de l’autre dans une des équations, puis on remplace (on « substitue ») cette expression dans l’autre équation, qui n’a plus qu’une inconnue.</p>` + X(E.sub) +
    H`<p>Quand le déterminant est nul, la combinaison des lignes fait disparaître les deux inconnues. Si l’on obtient ¤0=0¤ (toujours vrai), les droites sont confondues : il y a une infinité de solutions. Si l’on obtient ¤0=k¤ avec ¤k\neq 0¤ (toujours faux), les droites sont parallèles : il n’y a aucune solution.</p>` + X(E.inf) + X(E.vide) });

  S.push({ id: "sys3", title: "III. Système d’équations linéaires de 3 équations à 3 inconnues", html:
    H`<p>Avec 3 inconnues ¤x¤, ¤y¤, ¤z¤, on utilise les mêmes méthodes, de façon méthodique : on élimine ¤x¤ des lignes 2 et 3, puis ¤y¤ de la ligne 3. Le système devient « en escalier » : la dernière ligne donne ¤z¤, on remonte pour trouver ¤y¤, puis ¤x¤. Pensez à placer en première ligne l’équation dont le coefficient de ¤x¤ vaut 1.</p>` +
    X(E.s3) + H`<h3 class="mh3">Exercices p. 177</h3><p>Exercices d’application des méthodes d’addition et de substitution, à 2 puis à 3 inconnues.</p>` + X(E.e1) + X(E.uv) + X(E.e15) });

  S.push({ id: "eco", title: "IV. Application économique", html:
    H`<p>En économie, l’offre et la demande d’un produit sont deux fonctions qui relient le prix ¤p¤ à la quantité ¤q¤. Les systèmes d’équations permettent de trouver le prix et la quantité pour lesquels le marché est à l’équilibre, de mesurer l’effet d’une taxe, et de savoir à partir de quelle production une entreprise devient rentable.</p><h3 class="mh3">A. Point d’équilibre</h3>` +
    box("def", H`⟦⟦\text{Offre}=\text{Demande}⟧⟧<p>Offre : ¤p=f(q)¤ ; demande : ¤p=g(q)¤. Pour déterminer le point d’équilibre, il faut résoudre</p>⟦⟦\begin{cases}p=f(q)\\ p=g(q)\end{cases}⟧⟧`) +
    X(E.eq1) + X(E.eq5) + X(E.eq15) + X(E.ex181) +
    box("ret", H`<p>Quand on impose une taxe de ¤t¤ $ par unité sur le prix de vente, la fonction de demande ne change pas : c’est la fonction de l’offre qui change.</p>⟦⟦p_{\text{après taxe}}=p_{\text{avant taxe}}+t⟧⟧<p>Exercice 15 p. 186 : ¤p=\dfrac{1}{2}q+200¤ devient ¤p=\dfrac{1}{2}q+202¤, et le point d’équilibre passe de ¤(50\,;225)¤ à ¤(49\,;226{,}5)¤.</p>`, "Remarque concernant les taxes") +
    H`<h3 class="mh3">B. Seuil de rentabilité (<i>break-even point</i>)</h3>` +
    box("def", H`<p>Le seuil de rentabilité est atteint quand le revenu total est égal au coût total :</p>⟦⟦R(q)=C(q)\iff \Pi(q)=0⟧⟧`) +
    H`<p>Avant le seuil, les coûts sont supérieurs au revenu : l’entreprise perd de l’argent. Après le seuil, elle fait du profit. Avec un prix unitaire ¤p¤, un coût fixe ¤C_F¤ et un coût variable unitaire ¤c¤, le profit vaut ¤\Pi(q)=(p-c)q-C_F¤.</p>` + X(E.br9) + X(E.br17) });

  const parts = [
    { t: "I. Droites", ex: [E.d3, E.d9, E.d14, E.d18, E.d21, E.d22, E.d51, E.d55] },
    { t: "II. Système d’équations linéaires à 2 inconnues", ex: [E.add, E.sub, E.inf, E.vide] },
    { t: "III. Systèmes de 3 équations à 3 inconnues", ex: [E.s3, E.e1, E.uv, E.e15] },
    { t: "IV. Application économique", ex: [E.eq1, E.eq5, E.eq15, E.ex181, E.br9, E.br17] }
  ];

  /* ===================== FLASHCARDS ===================== */
  const flashcards = [
    { tag: "Droites", q: "Pente de la droite passant par ¤A(x_A\\,;y_A)¤ et ¤B(x_B\\,;y_B)¤ ?", a: "¤a=\\dfrac{y_B-y_A}{x_B-x_A}¤" },
    { tag: "Droites", q: "Équation d’une droite de pente ¤a¤ ? Que représente ¤b¤ ?", a: "¤y=ax+b¤ ; ¤b¤ est le <i>y-intercept</i> (ordonnée à l’origine)." },
    { tag: "Droites", q: "Méthode pour trouver ¤b¤ quand on connaît la pente et un point ?", a: "On injecte les coordonnées du point (qui appartient à la droite) dans ¤y=ax+b¤ et on résout en ¤b¤." },
    { tag: "Droites", q: "Équation d’une droite horizontale ? verticale ?", a: "Horizontale : ¤y=b¤. Verticale : ¤x=c¤." },
    { tag: "Droites", q: "Équations des axes ?", a: "Axe des abscisses : ¤y=0¤. Axe des ordonnées : ¤x=0¤." },
    { tag: "Droites", q: "Condition de parallélisme de ¤y=ax+b¤ et ¤y=a'x+b'¤ ?", a: "¤D\\parallel D' \\iff a=a'¤ (même pente)." },
    { tag: "Droites", q: "Condition de perpendicularité de ¤y=ax+b¤ et ¤y=a'x+b'¤ ?", a: "¤D\\perp D' \\iff a'=-\\dfrac{1}{a}¤, c’est-à-dire ¤a\\times a'=-1¤." },
    { tag: "Systèmes", q: "Les 3 cas de la résolution graphique d’un système 2 × 2 ?", a: "Droites sécantes : 1 seule solution. Droites confondues : une infinité de solutions. Droites parallèles distinctes : aucune solution." },
    { tag: "Systèmes", q: "Déterminant de ¤\\begin{cases}ax+by=c\\\\a'x+b'y=c'\\end{cases}¤ ?", a: "¤\\det(S)=ab'-a'b¤" },
    { tag: "Systèmes", q: "Que dit le déterminant ?", a: "¤\\det(S)\\neq 0¤ : une seule solution. ¤\\det(S)=0¤ : soit une infinité de solutions, soit aucune." },
    { tag: "Systèmes", q: "Méthode d’addition ?", a: "Combiner les lignes (ex. ¤L_2\\leftarrow 3L_1-2L_2¤) pour éliminer une inconnue, résoudre, puis remonter." },
    { tag: "Systèmes", q: "Méthode de substitution ?", a: "Exprimer une inconnue en fonction des autres dans une équation, la remplacer dans les autres équations." },
    { tag: "Systèmes", q: "Si une combinaison donne ¤0=0¤ ? ¤0=k¤ avec ¤k\\neq 0¤ ?", a: "¤0=0¤ : une infinité de solutions. ¤0=k¤ : impossible, ¤S=\\varnothing¤." },
    { tag: "Systèmes", q: "Méthode pour un système 3 × 3 ?", a: "Mettre en 1<sup>re</sup> ligne une équation simple, éliminer ¤x¤ des lignes 2 et 3, puis ¤y¤ de la ligne 3 : on obtient ¤z¤, puis ¤y¤, puis ¤x¤." },
    { tag: "Économie", q: "Comment trouve-t-on le point d’équilibre ?", a: "Offre = Demande : on résout ¤\\begin{cases}p=f(q)\\\\p=g(q)\\end{cases}¤." },
    { tag: "Économie", q: "Effet d’une taxe de ¤t¤ $ par unité ?", a: "La demande ne change pas ; l’offre se déplace vers le haut : ¤p_{\\text{après}}=p_{\\text{avant}}+t¤. Nouveau système à résoudre." },
    { tag: "Économie", q: "Seuil de rentabilité (<i>break-even point</i>) ?", a: "Atteint quand revenu total = coût total : ¤R(q)=C(q)¤, soit ¤\\Pi(q)=0¤." },
    { tag: "Économie", q: "Profit avec prix unitaire ¤p¤, coût fixe ¤C_F¤, coût variable unitaire ¤c¤ ?", a: "¤\\Pi(q)=pq-(C_F+cq)=(p-c)q-C_F¤" },
    { tag: "Économie", q: "Équilibre avec une demande non linéaire (ex. ¤p=200-2q^2¤) ?", a: "On égalise offre et demande, on obtient un trinôme, on calcule ¤\\Delta¤ et on ne garde que la racine positive (une quantité est ≥ 0)." }
  ];

  /* ===================== FICHE DE RÉVISION ===================== */
  const ess = {
    idea: "Une droite se définit par sa <b>pente</b> et son <b>ordonnée à l’origine</b> ; un <b>système</b> se résout par le déterminant, l’addition ou la substitution ; en économie, on l’utilise pour trouver le <b>point d’équilibre</b> (offre = demande), l’effet d’une <b>taxe</b> et le <b>seuil de rentabilité</b>.",
    blocks: [
      { k: "form", t: "Droites", items: [["Pente", "¤a=\\dfrac{y_B-y_A}{x_B-x_A}¤"], ["Équation", "¤y=ax+b¤ (¤b¤ : <i>y-intercept</i>)"], ["Horizontale", "¤y=b¤ ; axe des abscisses ¤y=0¤"], ["Verticale", "¤x=c¤ ; axe des ordonnées ¤x=0¤"], ["Parallèles", "¤a=a'¤"], ["Perpendiculaires", "¤a'=-\\frac{1}{a}¤ ⟺ ¤aa'=-1¤"]] },
      { k: "form", t: "Systèmes 2 × 2", items: [["Déterminant", "¤\\det(S)=ab'-a'b¤"], ["¤\\det\\neq 0¤", "une seule solution"], ["¤\\det=0¤", "infinité (¤0=0¤) ou aucune (¤0=k¤)"], ["Méthodes", "addition, substitution"]] },
      { k: "mem", t: "Schéma : les 3 cas", items: ['<div class="mtwo">' + c1 + c2 + c3 + "</div>", "Sécantes : 1 solution · confondues : infinité · parallèles : aucune."] },
      { k: "form", t: "Systèmes 3 × 3", items: [["Étape 1", "éliminer ¤x¤ de ¤L_2¤ et ¤L_3¤"], ["Étape 2", "éliminer ¤y¤ de ¤L_3¤"], ["Étape 3", "trouver ¤z¤, puis ¤y¤, puis ¤x¤"]] },
      { k: "form", t: "Économie", items: [["Équilibre", "¤\\begin{cases}p=f(q)\\ \\text{(offre)}\\\\p=g(q)\\ \\text{(demande)}\\end{cases}¤"], ["Taxe ¤t¤", "offre : ¤p\\to p+t¤ (la demande ne change pas)"], ["Seuil", "¤R(q)=C(q)\\iff\\Pi(q)=0¤"], ["Profit", "¤\\Pi(q)=(p-c)q-C_F¤"]] },
      { k: "mem", t: "Schéma : équilibre et taxe", items: [ex15graph] }
    ]
  };

  /* ===================== ÉVALUATIONS ===================== */
  const T = "MÉTHODES QUANTITATIVES ET MATHÉMATIQUES";
  const cover = (d, b) => ["<b>Durée</b> : " + d, "<b>Calculatrice</b> : non programmable autorisée", "<b>Documents</b> : aucun", "<b>Barème</b> : sur " + b + " points"];
  const ev0 = { id: "mev-2-0", title: T, sub: "Évaluation éclair n° 0 · Chapitre 2 : droites et systèmes d’équations", cover: cover("15 minutes", 10),
    intro: "Petite évaluation de 15 minutes sur les bases du chapitre 2. Réponds sous chaque question, puis ouvre la correction à droite.",
    ex: [{ h: "QUESTIONS RAPIDES", pts: "10 points", items: [
      { q: H`<p>1. Déterminer la pente et l’équation de la droite passant par ¤(1\,;3)¤ et ¤(4\,;9)¤.</p>`, pt: "2 pts", z: .3, c: H`<p>¤a=\dfrac{9-3}{4-1}=2¤ ; ¤3=2\times 1+b \iff b=1¤ : ¤y=2x+1¤.</p>` },
      { q: H`<p>2. Équation de la droite parallèle à ¤y=-3x+4¤ passant par ¤(2\,;1)¤.</p>`, pt: "1,5 pt", z: .25, c: H`<p>Même pente ¤-3¤ : ¤1=-6+b \iff b=7¤ : ¤y=-3x+7¤.</p>` },
      { q: H`<p>3. Résoudre ¤\begin{cases}x+2y=8\\ 3x-y=3\end{cases}¤ (calculer d’abord le déterminant).</p>`, pt: "3 pts", z: .4, c: H`<p>¤\det(S)=1\times(-1)-3\times 2=-7\neq 0¤ : une seule solution.</p><p>¤L_2\leftarrow L_2-3L_1¤ : ¤-7y=-21 \iff y=3¤ ; ¤x=8-6=2¤. ¤S=\{(2\,;3)\}¤</p>` },
      { q: H`<p>4. Offre : ¤p=0{,}5q+10¤ ; demande : ¤p=-q+40¤. Point d’équilibre ?</p>`, pt: "2 pts", z: .3, c: H`<p>¤0{,}5q+10=-q+40 \iff 1{,}5q=30 \iff q=20¤ ; ¤p=20¤ $.</p>` },
      { q: H`<p>5. ¤R(q)=12q¤ et ¤C(q)=7q+2000¤. Seuil de rentabilité ?</p>`, pt: "1,5 pt", z: .22, c: H`<p>¤12q=7q+2000 \iff 5q=2000 \iff q=400¤ unités.</p>` }] }] };
  const ev1 = { id: "mev-2-1", title: T, sub: "Évaluation d’entraînement n° 1 · Chapitre 2 : droites et systèmes d’équations", cover: cover("1 h 30", 20),
    intro: "Sujet d’entraînement sur le chapitre 2 uniquement. Écris sous chaque question, puis ouvre la correction : elle s’affiche à droite de ta copie.",
    ex: [
      { h: "EXERCICE 1. DROITES", pts: "5 points", items: [
        { q: H`<p>a. Déterminer la pente et l’équation de la droite passant par ¤(-2\,;5)¤ et ¤(3\,;-5)¤.</p>`, pt: "1,5 pt", z: .35, c: H`<p>¤a=\dfrac{-5-5}{3-(-2)}=\dfrac{-10}{5}=-2¤ ; ¤5=-2\times(-2)+b \iff b=1¤ : ¤y=-2x+1¤.</p>` },
        { q: H`<p>b. Déterminer la droite perpendiculaire à ¤y=4x-1¤ passant par ¤(8\,;3)¤.</p>`, pt: "1,5 pt", z: .35, c: H`<p>¤a'=-\dfrac{1}{4}¤ ; ¤3=-\dfrac{1}{4}\times 8+b \iff b=5¤ : ¤y=-\dfrac{1}{4}x+5¤.</p>` },
        { q: H`<p>c. Donner l’équation de la droite horizontale et celle de la droite verticale passant par ¤(-4\,;6)¤.</p>`, pt: "1 pt", z: .2, c: H`<p>Horizontale : ¤y=6¤ ; verticale : ¤x=-4¤.</p>` },
        { q: H`<p>d. Déterminer la droite parallèle à ¤3y-6x+1=0¤ passant par ¤(1\,;-1)¤.</p>`, pt: "1 pt", z: .3, c: H`<p>¤3y=6x-1 \iff y=2x-\tfrac{1}{3}¤ : pente 2. ¤-1=2+b \iff b=-3¤ : ¤y=2x-3¤.</p>` }] },
      { h: "EXERCICE 2. SYSTÈMES À 2 INCONNUES", pts: "5 points", intro: H`<p>Pour chaque système, calculer le déterminant puis résoudre.</p>`, items: [
        { q: H`<p>a. ¤\begin{cases}2x+3y=12\\ 5x-2y=11\end{cases}¤</p>`, pt: "2 pts", z: .45, c: H`<p>¤\det=2\times(-2)-5\times 3=-19\neq 0¤.</p><p>¤2L_1+3L_2¤ : ¤4x+15x=24+33 \iff 19x=57 \iff x=3¤ ; ¤3y=12-6 \iff y=2¤. ¤S=\{(3\,;2)\}¤</p>` },
        { q: H`<p>b. ¤\begin{cases}4x-6y=10\\ -6x+9y=-15\end{cases}¤</p>`, pt: "1,5 pt", z: .35, c: H`<p>¤\det=4\times 9-(-6)\times(-6)=36-36=0¤.</p><p>¤3L_1+2L_2¤ : ¤0=30-30 \iff 0=0¤ : infinité de solutions, ¤S=\{(x,y)\ |\ 2x-3y=5\}¤ (droites confondues).</p>` },
        { q: H`<p>c. ¤\begin{cases}x-2y=3\\ -2x+4y=1\end{cases}¤</p>`, pt: "1,5 pt", z: .35, c: H`<p>¤\det=1\times 4-(-2)\times(-2)=0¤.</p><p>¤2L_1+L_2¤ : ¤0=7¤, impossible : ¤S=\varnothing¤ (droites parallèles distinctes).</p>` }] },
      { h: "EXERCICE 3. SYSTÈME À 3 INCONNUES", pts: "4 points", items: [
        { q: H`<p>Résoudre ¤\begin{cases}x+y+z=6\\ 2x-y+z=3\\ x+2y-z=2\end{cases}¤</p>`, pt: "4 pts", z: .8, c: H`¤¤\begin{cases}x+y+z=6\\ -3y-z=-9 & L_2\leftarrow L_2-2L_1\\ y-2z=-4 & L_3\leftarrow L_3-L_1\end{cases}\iff\begin{cases}x+y+z=6\\ -3y-z=-9\\ -7z=-21 & L_3\leftarrow 3L_3+L_2\end{cases}¤¤<p>¤z=3¤ ; ¤y=-4+2z=2¤ ; ¤x=6-2-3=1¤. ¤S=\{(1\,;2\,;3)\}¤</p>` }] },
      { h: "EXERCICE 4. POINT D’ÉQUILIBRE ET TAXE", pts: "4 points", intro: H`<p>Offre : ¤p=\dfrac{1}{20}q+10¤. Demande : ¤p=-\dfrac{1}{10}q+40¤.</p>`, items: [
        { q: H`<p>a. Déterminer le point d’équilibre.</p>`, pt: "2 pts", z: .4, c: H`<p>¤\dfrac{1}{20}q+10=-\dfrac{1}{10}q+40 \iff \dfrac{3}{20}q=30 \iff q=200¤ ; ¤p=\dfrac{200}{20}+10=20¤ $.</p>` },
        { q: H`<p>b. On impose une taxe de 3 $ par unité vendue. Nouveau point d’équilibre ?</p>`, pt: "2 pts", z: .4, c: H`<p>La demande ne change pas ; nouvelle offre ¤p=\dfrac{1}{20}q+13¤.</p><p>¤\dfrac{3}{20}q=27 \iff q=180¤ ; ¤p=\dfrac{180}{20}+13=22¤ $.</p>` }] },
      { h: "EXERCICE 5. SEUIL DE RENTABILITÉ", pts: "2 points", intro: H`<p>Prix de vente unitaire : 8 $ ; coût fixe : 3 600 $ ; coût variable par unité : 3,50 $.</p>`, items: [
        { q: H`<p>Écrire le profit ¤\Pi(q)¤, puis trouver le seuil de rentabilité et la production qui donne un bénéfice de 900 $.</p>`, pt: "2 pts", z: .4, c: H`<p>¤\Pi(q)=8q-3{,}5q-3600=4{,}5q-3600¤.</p><p>Seuil : ¤4{,}5q=3600 \iff q=800¤. Bénéfice 900 $ : ¤4{,}5q=4500 \iff q=1000¤.</p>` }] }
    ] };
  const ev2 = { id: "mev-2-2", title: T, sub: "Évaluation d’entraînement n° 2 · Chapitre 2 : droites et systèmes d’équations", cover: cover("1 h 30", 20),
    intro: "Deuxième sujet d’entraînement sur le chapitre 2. Écris sous chaque question, puis ouvre la correction à droite.",
    ex: [
      { h: "EXERCICE 1. DROITES", pts: "4 points", items: [
        { q: H`<p>a. Équation de la droite passant par ¤A(2\,;-1)¤ de pente 3.</p>`, pt: "1 pt", z: .25, c: H`<p>¤-1=6+b \iff b=-7¤ : ¤y=3x-7¤.</p>` },
        { q: H`<p>b. Équation de la droite passant par ¤(-1\,;4)¤ et ¤(3\,;-4)¤.</p>`, pt: "1 pt", z: .3, c: H`<p>¤a=\dfrac{-4-4}{3+1}=-2¤ ; ¤4=2+b \iff b=2¤ : ¤y=-2x+2¤.</p>` },
        { q: H`<p>c. Les droites ¤y=-2x+2¤ et ¤y=\dfrac{1}{2}x+1¤ sont-elles perpendiculaires ?</p>`, pt: "1 pt", z: .22, c: H`<p>¤-2\times\dfrac{1}{2}=-1¤ : oui, elles sont perpendiculaires.</p>` },
        { q: H`<p>d. Donner la pente et l’ordonnée à l’origine de la droite ¤5x+2y-8=0¤.</p>`, pt: "1 pt", z: .22, c: H`<p>¤y=-\dfrac{5}{2}x+4¤ : pente ¤-\dfrac{5}{2}¤, ordonnée à l’origine 4.</p>` }] },
      { h: "EXERCICE 2. SYSTÈMES À 2 INCONNUES", pts: "5 points", items: [
        { q: H`<p>a. Résoudre ¤\begin{cases}3x+2y=7\\ x-4y=7\end{cases}¤ par addition, puis vérifier par substitution.</p>`, pt: "3 pts", z: .55, c: H`<p>¤\det=3\times(-4)-1\times 2=-14\neq 0¤.</p><p>¤L_2\leftarrow L_1-3L_2¤ : ¤2y+12y=7-21 \iff 14y=-14 \iff y=-1¤ ; ¤x=7+4y=3¤.</p><p>Substitution : ¤x=7+4y¤ dans ¤L_1¤ : ¤21+12y+2y=7 \iff y=-1¤, ¤x=3¤. ¤S=\{(3\,;-1)\}¤</p>` },
        { q: H`<p>b. Résoudre ¤\begin{cases}x+y=10\\ 0{,}5x+0{,}5y=4\end{cases}¤ et interpréter graphiquement.</p>`, pt: "2 pts", z: .4, c: H`<p>¤\det=1\times 0{,}5-0{,}5\times 1=0¤.</p><p>¤L_2\leftarrow L_2-0{,}5L_1¤ : ¤0=4-5=-1¤, impossible : ¤S=\varnothing¤. Les droites ¤y=-x+10¤ et ¤y=-x+8¤ sont parallèles et distinctes.</p>` }] },
      { h: "EXERCICE 3. SYSTÈME À 3 INCONNUES", pts: "4 points", items: [
        { q: H`<p>Résoudre ¤\begin{cases}x+2y-z=3\\ 2x-y+3z=6\\ 3x+y+z=8\end{cases}¤</p>`, pt: "4 pts", z: .8, c: H`¤¤\begin{cases}x+2y-z=3\\ -5y+5z=0 & L_2\leftarrow L_2-2L_1\\ -5y+4z=-1 & L_3\leftarrow L_3-3L_1\end{cases}\iff\begin{cases}x+2y-z=3\\ -5y+5z=0\\ -z=-1 & L_3\leftarrow L_3-L_2\end{cases}¤¤<p>¤z=1¤ ; ¤y=z=1¤ ; ¤x=3-2+1=2¤. ¤S=\{(2\,;1\,;1)\}¤</p>` }] },
      { h: "EXERCICE 4. ÉQUILIBRE NON LINÉAIRE", pts: "4 points", intro: H`<p>Offre : ¤p=4q+40¤. Demande : ¤p=100-q^2¤ (¤q\geq 0¤).</p>`, items: [
        { q: H`<p>a. Justifier que l’offre est croissante et la demande décroissante pour ¤q\geq 0¤.</p>`, pt: "1 pt", z: .3, c: H`<p>Offre : coefficient ¤4>0¤, croissante. Demande : ¤a=-1<0¤, maximum en ¤q=-\dfrac{b}{2a}=0¤, donc décroissante pour ¤q\geq 0¤.</p>` },
        { q: H`<p>b. Déterminer le point d’équilibre.</p>`, pt: "3 pts", z: .5, c: H`<p>¤4q+40=100-q^2 \iff q^2+4q-60=0¤ ; ¤\Delta=16+240=256¤.</p><p>¤q_1=\dfrac{-4+16}{2}=6¤, ¤q_2=\dfrac{-4-16}{2}=-10¤ (impossible).</p><p>¤p=4\times 6+40=64¤ $ : équilibre ¤(6\,;64)¤.</p>` }] },
      { h: "EXERCICE 5. SEUIL DE RENTABILITÉ", pts: "3 points", intro: H`<p>Prix unitaire : 25 $ ; coût fixe : 4 500 $ ; coût variable par unité : 16 $.</p>`, items: [
        { q: H`<p>a. Seuil de rentabilité ?</p>`, pt: "1 pt", z: .25, c: H`<p>¤\Pi(q)=25q-16q-4500=9q-4500=0 \iff q=500¤ unités.</p>` },
        { q: H`<p>b. Production pour un bénéfice de 1 800 $ ? pour une perte de 900 $ ?</p>`, pt: "2 pts", z: .35, c: H`<p>¤9q-4500=1800 \iff q=700¤. ¤9q-4500=-900 \iff q=400¤.</p>` }] }
    ] };

  return { fid: "maths-ch2", label: "Chapitre 2", title: "Droites et systèmes d’équations", sections: S, parts, flashcards, ess, quick: ev0, evals: [ev1, ev2] };
};
