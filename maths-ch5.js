/* Maths · Chapitre 5 : optimisation d'une fonction à une seule variable */
MATHS.ch["maths-5"] = function () {
  const { H, box, exemple, exoHTML: X, plot, signs } = MATHS;
  const ex = Math.exp;

  /* ===================== EXERCICES ===================== */
  const E = {};
  E.d1 = { id: "d1", t: "p. 514 et 515", q: H`<p>Dériver les fonctions suivantes :</p><ol><li>(Ex. 1) ¤f(x)=\pi¤</li><li>(Ex. 3) ¤y=x^{17}¤</li><li>(Ex. 11) ¤y=\dfrac{3}{5}x^6¤</li><li>(Ex. 12) ¤f(p)=\sqrt{3}\,p^4¤</li><li>(Ex. 19) ¤g(p)=p^4-3p^3-1¤</li><li>(Ex. 21) ¤y=x^4-\sqrt[3]{x}¤</li></ol>`,
    a: H`<ol><li>¤f'(x)=0¤</li><li>¤y'=17x^{16}¤</li><li>¤y'=\dfrac{18}{5}x^5¤</li><li>¤f'(p)=4\sqrt{3}\,p^3¤</li><li>¤g'(p)=4p^3-9p^2¤</li><li>¤y=x^4-x^{1/3}¤, donc ¤y'=4x^3-\dfrac{1}{3}x^{-2/3}¤</li></ol>` };
  E.d54 = { id: "d54", t: "54", q: H`<p>Dériver ¤f(x)=\dfrac{x^3}{3}-\dfrac{3}{x^3}¤.</p>`,
    a: H`¤¤f(x)=\frac{1}{3}x^3-3x^{-3}\qquad f'(x)=x^2+9x^{-4}=x^2+\frac{9}{x^4}¤¤` };
  E.d69 = { id: "d69", t: "69", q: H`<p>Dériver ¤f(q)=\dfrac{3q^2+4q-2}{q}¤.</p>`,
    a: H`<p>¤u(q)=3q^2+4q-2¤, ¤u'(q)=6q+4¤ ; ¤v(q)=q¤, ¤v'(q)=1¤.</p>¤¤\begin{aligned}f'(q)&=\frac{u'v-v'u}{v^2}=\frac{(6q+4)q-(3q^2+4q-2)}{q^2}\\&=\frac{6q^2+4q-3q^2-4q+2}{q^2}=\frac{3q^2+2}{q^2}\end{aligned}¤¤` };
  E.d73 = { id: "d73", t: "73", q: H`<p>Soit ¤y=3x^2+4x-8¤. Déterminer l’équation de la tangente à la courbe de ¤y¤ en ¤x_0=2¤.</p>`,
    a: H`<p>¤y'=6x+4¤</p>¤¤T:\ y=y'(2)(x-2)+y(2)¤¤<p>¤y'(2)=16¤ ; ¤y(2)=3\times 4+4\times 2-8=12+8-8=12¤</p>¤¤T:\ y=16(x-2)+12=16x-32+12=16x-20¤¤` };
  E.t9 = { id: "t9", t: "9 p. 523", q: H`<p>La relation entre le revenu et le nombre d’années d’étude est donnée par l’équation ¤y=6x^{9/4}+5900¤, ¤4\leq x\leq 16¤, où ¤x¤ est le nombre d’années d’étude et ¤y¤ le revenu.</p><ol type="a"><li>Déterminer le taux de variation du revenu par rapport au nombre d’années d’étude.</li><li>Évaluer la fonction obtenue quand ¤x=16¤. Interpréter.</li></ol>`,
    a: H`<p><b>a)</b></p>¤¤\frac{dy}{dx}=y'=\left(6x^{9/4}\right)'+(5900)'=6\times\frac{9}{4}\times x^{\frac{9}{4}-1}+0=\frac{27}{2}x^{5/4}¤¤
<p><b>b)</b> ¤\dfrac{dy}{dx}=\dfrac{27}{2}\times 16^{5/4}=432¤</p><p>Quand on augmente d’une unité le nombre d’années d’étude, en passant de 16 à 17, le revenu augmente d’environ 432.</p>` };
  E.t1 = { id: "t1", t: "", q: H`<p>Soit ¤f(x)=3x^2-5x+25¤. Calculer le taux de variation relatif et le taux de variation en % quand ¤x=5¤.</p>`,
    a: H`<p>¤\dfrac{dy}{dx}=f'(x)=6x-5¤</p><p>Taux de variation relatif : ¤\dfrac{6x-5}{3x^2-5x+25}¤</p><p>Quand ¤x=5¤ : ¤\dfrac{30-5}{75-25+25}=\dfrac{25}{75}=\dfrac{1}{3}¤</p><p>Taux de variation en % : ¤\dfrac{1}{3}\times 100\approx 33{,}33\ \%¤</p>` };
  E.t9b = { id: "t9b", t: "9 p. 523 (suite)", q: H`<p>Reprendre l’exercice 9 p. 523 : calculer le taux de variation en % du revenu par rapport au nombre d’années d’étude quand ¤x=16¤ et interpréter le résultat obtenu.</p>`,
    a: H`¤¤\frac{\frac{dy}{dx}}{y}\times 100=\frac{432}{6\times 16^{9/4}+5900}\times 100\approx 4{,}81\ \%¤¤<p><b>Interprétation</b> : quand le nombre d’années d’études augmente d’une unité, en passant de 16 à 17 ans, le revenu augmenterait en moyenne d’environ 4,81 %.</p>` };
  E.ch0 = { id: "ch0", kind: "Exemple", t: "", q: H`<p>Soient ¤y=u^2¤ et ¤u=2x+1¤. Déterminer ¤\dfrac{dy}{dx}¤ en utilisant la règle de la chaîne.</p>`,
    a: H`<p>¤\dfrac{dy}{du}=2u¤ ; ¤\dfrac{du}{dx}=2¤</p>¤¤\frac{dy}{dx}=\frac{dy}{du}\times\frac{du}{dx}=2u\times 2=4u=4(2x+1)¤¤` };
  E.ch1 = { id: "ch1", t: "1 p. 541", q: H`<p>Soient ¤y=u^3+3u^2¤ et ¤u=x^2+1¤. Déterminer ¤\dfrac{dy}{dx}¤.</p>`,
    a: H`¤¤\frac{dy}{dx}=\frac{dy}{du}\times\frac{du}{dx}\qquad \frac{dy}{du}=3u^2+6u\qquad \frac{du}{dx}=2x¤¤
¤¤\begin{aligned}\frac{dy}{dx}&=(3u^2+6u)\times 2x=\big(3(x^2+1)^2+6(x^2+1)\big)\times 2x\\&=3(x^2+1)\big((x^2+1)+2\big)\times 2x=3(x^2+1)(x^2+3)\times 2x\\&=3(x^4+3x^2+x^2+3)\times 2x=(3x^4+12x^2+9)\times 2x\\&=6x^5+24x^3+18x\end{aligned}¤¤` };
  E.ch71 = { id: "ch71", t: "71 p. 542", q: H`<p>Le revenu d’une entreprise est ¤R=60q-0{,}5q^2¤. La fonction de demande est ¤q=100-1{,}1p¤, où ¤p¤ est le prix unitaire et ¤q¤ la quantité vendue. Déterminer le taux de variation du revenu par rapport au prix unitaire quand ¤p=50¤ $. Interpréter le résultat obtenu.</p>`,
    a: H`<p>D’après la règle de la chaîne :</p>¤¤\begin{aligned}\frac{dR}{dp}&=\frac{dR}{dq}\times\frac{dq}{dp}=(60-q)\times(-1{,}1)\\&=\big(60-(100-1{,}1p)\big)\times(-1{,}1)=(-40+1{,}1p)\times(-1{,}1)\\&=44-1{,}21p\end{aligned}¤¤
<p>Avec ¤p=50¤ : ¤44-1{,}21\times 50=-16{,}5¤.</p><p>Quand ¤p¤ augmente d’une unité, en passant de 50 à 51 $, le revenu baisserait d’environ 16,5 $.</p>` };
  E.el1 = { id: "el1", kind: "Exemple", t: "", q: H`<p>Soit ¤p=1200-q^2¤ la fonction de demande. Calculer l’élasticité de la demande quand ¤q=10¤. Interpréter ce résultat.</p>`,
    a: H`<p>On utilise ¤\eta=\dfrac{p/q}{dp/dq}¤ avec ¤\dfrac{dp}{dq}=f'(q)=-2q¤.</p><p>Avec ¤q=10¤ : ¤p=1200-10^2=1100¤ et ¤\dfrac{dp}{dq}=-20¤.</p>¤¤\eta(10)=\frac{\frac{1100}{10}}{-20}=\frac{110}{-20}=-5{,}5¤¤
<p>¤|\eta|=|-5{,}5|=5{,}5>1¤ : la demande est donc élastique.</p><p>Si le prix unitaire augmente de 1 % quand ¤q=10¤, la demande baisserait en moyenne d’environ ¤5{,}5\times 1\ \%=5{,}5\ \%¤. Si ¤p¤ baisse de ½ % quand ¤q=10¤, la demande augmenterait en moyenne d’environ ¤5{,}5\times\tfrac{1}{2}\ \%=2{,}75\ \%¤.</p>` };
  E.el2 = { id: "el2", t: "", q: H`<p>La fonction de demande d’un produit A est ¤q=p^2-40p+400¤. Calculer l’élasticité quand ¤p=15¤. Interpréter ce résultat.</p>`,
    a: H`<p>¤q'=2p-40¤, donc ¤\eta=\dfrac{p}{q}\times(2p-40)¤.</p><p>Avec ¤p=15¤ : ¤q=15^2-40\times 15+400=25¤.</p>¤¤\eta=\frac{15}{25}\times(2\times 15-40)=-6¤¤<p>¤|\eta|=|-6|=6>1¤ : la demande est élastique.</p><p>Si le prix augmente de 1 % quand ¤q=25¤, la demande baisserait en moyenne de ¤6\times 1\ \%=6\ \%¤. Si le prix baisse de ½ %, la demande augmenterait en moyenne de ¤6\times\tfrac{1}{2}\ \%=3\ \%¤.</p>` };
  E.el11 = { id: "el11", t: "11 p. 563", q: H`<p>La fonction de demande d’un produit A est ¤q=\sqrt{500-p}¤. Déterminer l’élasticité de la demande quand ¤p=400¤. Interpréter le résultat obtenu.</p>`,
    a: H`<p>¤q'=\dfrac{-1}{2\sqrt{500-p}}¤, donc ¤\eta=\dfrac{p}{q}\times\dfrac{-1}{2\sqrt{500-p}}¤.</p><p>Avec ¤p=400¤ : ¤q=\sqrt{500-400}=\sqrt{100}=10¤.</p>
¤¤\eta=\frac{400}{10}\times\frac{-1}{2\sqrt{100}}=40\times\frac{-1}{2\times 10}=\frac{-4}{2}=-2¤¤<p>Ainsi ¤|\eta|=|-2|=2>1¤ : la demande est élastique.</p><p>Si le prix augmente de 1 % quand ¤q=10¤, la demande baisse en moyenne de ¤2\times 1\ \%=2\ \%¤.</p>` };
  E.x3 = { id: "x3", kind: "Exemple", t: "", q: H`<p>Soit ¤f(x)=x^3¤. Déterminer les valeurs critiques de ¤f¤.</p>`,
    a: H`<p>¤D_f=\mathbb{R}¤ ; ¤f¤ est continue et dérivable sur ¤\mathbb{R}¤ ; ¤f'(x)=3x^2¤.</p><p>Pour déterminer les valeurs critiques, on résout ¤f'(x)=0 \iff 3x^2=0 \iff x=0¤. Il y a une seule valeur critique, ¤x_0=0¤.</p>` +
      plot({ x: [-2, 2], y: [-4, 4], c: [{ f: x => x ** 3, k: "acc", lab: "y = x³", at: [1.25, 3.6] }], h: 220, w: 300 }) +
      H`<p>Pourtant, ¤f¤ est strictement croissante : 0 n’est pas un extremum.</p>` };
  const fg = x => x + 4 / (x + 1);
  E.et1 = { id: "et1", t: "", q: H`<p>Étudier la fonction ¤y=f(x)=x+\dfrac{4}{x+1}¤.</p>`,
    a: H`<p><b>Domaine de définition</b> : ¤D_f=\mathbb{R}\setminus\{-1\}¤, car ¤x+1\neq 0¤ (dénominateur) ¤\Rightarrow x\neq -1¤.</p>
<p><b>Continuité et dérivabilité</b> : ¤f¤ est continue sur ¤]-\infty,-1[\,\cup\,]-1,+\infty[¤ et dérivable sur le même intervalle, car c’est la somme de deux fonctions continues et dérivables.</p>
¤¤\begin{aligned}f'(x)&=1+4\times\frac{-1}{(x+1)^2}=1-\frac{4}{(x+1)^2}=\frac{(x+1)^2-4}{(x+1)^2}\\&=\frac{\big((x+1)-2\big)\big((x+1)+2\big)}{(x+1)^2}=\frac{(x-1)(x+3)}{(x+1)^2}\end{aligned}¤¤
<p><b>Limites</b></p><ul><li>¤\lim_{x\to+\infty}f(x)=+\infty¤ car ¤\lim_{x\to+\infty}\dfrac{4}{x+1}=0¤ ;</li><li>¤\lim_{x\to-\infty}f(x)=-\infty¤ car ¤\lim_{x\to-\infty}\dfrac{4}{x+1}=0¤ ;</li><li>avec ¤\lim_{x\to-1^-}(x+1)=0^-¤ et ¤\lim_{X\to 0^-}\dfrac{1}{X}=-\infty¤ : ¤\lim_{x\to-1^-}f(x)=-\infty¤ ;</li><li>avec ¤\lim_{x\to-1^+}(x+1)=0^+¤ et ¤\lim_{X\to 0^+}\dfrac{1}{X}=+\infty¤ : ¤\lim_{x\to-1^+}f(x)=+\infty¤.</li></ul>
<p><b>Sens de variation</b></p>` +
      signs(["−∞", "−3", "−1", "1", "+∞"], [["¤(x-1)(x+3)¤", ["+", "0", "−", "", "−", "0", "+"]], ["¤(x+1)^2¤", ["+", "", "+", "0", "+", "", "+"]], ["¤f'(x)¤", ["+", "0", "−", "||", "−", "0", "+"]], ["=¤f(x)¤", ["↗", "−5", "↘", "||", "↘", "3", "↗"]]]) +
      H`<p>¤f(-3)=-5¤ ; ¤f(1)=3¤. ¤f¤ admet un maximum local (relatif) en ¤x=-3¤ et un minimum local en ¤x=1¤.</p><p><b>Représentation graphique</b></p>` +
      plot({ x: [-7, 5], y: [-10, 9], tx: [-3, -1, 1], ty: [-5, 3], c: [{ f: fg, d: [-7, -1.05], k: "acc" }, { f: fg, d: [-0.95, 5], k: "acc", lab: "Cf", at: [3.2, 7.4] }, { pts: [[-1, -10], [-1, 9]], k: "old" }], p: [{ x: -3, y: -5, l: "(−3, −5)", dy: -10, an: "middle" }, { x: 1, y: 3, l: "(1, 3)", dx: 8, dy: 14 }], h: 300 }) };
  E.et2 = { id: "et2", t: "", q: H`<p>Étudier ¤f(x)=x^2e^x¤.</p>`,
    a: H`<p>¤D_f=\mathbb{R}¤, car c’est le produit de 2 fonctions définies sur ¤\mathbb{R}¤. ¤f¤ est continue et dérivable sur ¤\mathbb{R}¤ (idem).</p>
<p><b>Limites</b> : ¤\lim_{x\to+\infty}f(x)=+\infty¤ ; ¤\lim_{x\to-\infty}f(x)=0¤ (croissance comparée).</p>
<p>¤f'(x)=u'v+v'u¤ avec ¤u=x^2¤, ¤u'=2x¤, ¤v=e^x¤, ¤v'=e^x¤ :</p>¤¤f'(x)=2x\times e^x+e^x\times x^2=2xe^x+x^2e^x=(2x+x^2)e^x¤¤
<p>Or ¤e^x>0¤ : on se focalise donc sur ¤2x+x^2=0¤, avec ¤a=1¤, ¤b=2¤, ¤c=0¤.</p><p>¤\Delta=b^2-4ac=2^2-4\times 1\times 0=4¤ ; ¤x_1=\dfrac{-2+\sqrt{4}}{2}=0¤ ; ¤x_2=\dfrac{-4}{2}=-2¤.</p>` +
      signs(["−∞", "−2", "0", "+∞"], [["¤2x+x^2¤", ["+", "0", "−", "0", "+"]], ["¤f'(x)¤", ["+", "0", "−", "0", "+"]], ["=¤f(x)¤", ["0 ↗", "4e⁻²", "↘", "0", "↗ +∞"]]]) +
      H`<p>¤f(-2)=(-2)^2\times e^{-2}=4e^{-2}\approx 0{,}54¤ ; ¤f(0)=0\times 1=0¤.</p>` +
      plot({ x: [-6, 2.2], y: [-0.3, 1.4], tx: [-5, -4, -3, -2, -1, 1, 2], ty: [{ v: 0.54, t: "0,54" }, { v: 1, t: "1" }], c: [{ f: x => x * x * ex(x), k: "acc", lab: "y = x²eˣ", at: [0.6, 1.25], an: "end" }], p: [{ x: -2, y: 4 * ex(-2), l: "max local", dy: -9, an: "middle" }, { x: 0, y: 0 }], h: 240 }) +
      H`<p>¤\forall x\in\mathbb{R},\ f(x)\geq f(0)=0¤ : ¤f¤ admet un minimum absolu en 0.</p>` };
  E.ab1 = { id: "ab1", t: "", q: H`<p>Soit ¤f(x)=x^2-4x+5¤. Déterminer les extremums absolus sur ¤[1,4]¤.</p>`,
    a: H`<p>¤D_f=\mathbb{R}¤ (fonction polynôme), donc ¤f¤ est définie sur ¤\mathbb{R}¤. La fonction est continue sur ¤[1,4]¤, donc elle admet un minimum absolu et un maximum absolu sur cet intervalle. Elle est dérivable sur ¤\mathbb{R}¤, donc sur ¤[1,4]¤.</p>
<p>¤f'(x)=2x-4¤ et ¤2x-4\geq 0 \iff 2x\geq 4 \iff x\geq 2¤.</p>` +
      signs(["−∞", "2", "+∞"], [["¤f'(x)¤", ["−", "0", "+"]], ["=¤f(x)¤", ["+∞ ↘", "1", "↗ +∞"]]]) +
      H`<p>¤f(2)=2^2-4\times 2+5=4-8+5=1¤ ; ¤f(1)=2¤ ; ¤f(4)=5¤.</p><p>¤\lim_{x\to\pm\infty}f(x)=\lim x^2\left(1-\tfrac{4}{x}+\tfrac{5}{x^2}\right)=+\infty¤.</p>` +
      plot({ x: [-0.5, 4.8], y: [-0.5, 6], grid: true, tx: [1, 2, 3, 4], ty: [1, 2, 3, 4, 5], c: [{ f: x => x * x - 4 * x + 5, d: [1, 4], k: "acc" }, { f: x => x * x - 4 * x + 5, d: [-0.2, 4.6], k: "old" }], p: [{ x: 1, y: 2, l: "(1, 2)", dx: -44, dy: -4 }, { x: 2, y: 1, l: "min absolu (2, 1)", dy: 18, an: "middle" }, { x: 4, y: 5, l: "max absolu (4, 5)", dx: -110, dy: -2 }], h: 260 }) +
      H`<p>Sur ¤[1,4]¤, ¤f¤ admet un minimum absolu en ¤x=2¤ (¤f(2)=1¤) et un maximum absolu en ¤x=4¤ (¤f(4)=5¤).</p>` };
  E.cv1 = { id: "cv1", t: "", q: H`<p>Soit ¤f(x)=ax^2+bx+c¤, ¤a\neq 0¤. Étudier la convexité sur ¤\mathbb{R}¤.</p>`,
    a: H`<p>¤\mathbb{R}¤ est bien un intervalle ouvert : ¤\mathbb{R}=\,]-\infty,+\infty[¤.</p><p>¤f¤ est dérivable sur ¤\mathbb{R}¤ (fonction quadratique) : ¤f'(x)=2ax+b¤.</p><p>¤f'¤ est dérivable sur ¤\mathbb{R}¤ (fonction affine) : ¤f''(x)=2a¤.</p>
<p>Or le signe de ¤f''¤ détermine la monotonie de ¤f'¤. Et ¤2>0¤, donc le signe de ¤f''¤ est déterminé exclusivement par le signe de ¤a¤.</p><ul><li>Si ¤a>0¤, ¤f'¤ est croissante et donc ¤f¤ est convexe.</li><li>Si ¤a<0¤, ¤f'¤ est décroissante et donc ¤f¤ est concave.</li></ul>` +
      '<div class="mtwo">' + plot({ x: [-2.5, 2.5], y: [-1.5, 3], c: [{ f: x => 0.8 * x * x - 0.9, k: "acc", lab: "a > 0", at: [1.1, 2.6] }], h: 180, w: 260 }) + plot({ x: [-2.5, 2.5], y: [-2.5, 2], c: [{ f: x => -0.8 * x * x + 1.2, k: "acc", lab: "a < 0", at: [1.1, -1.9] }], h: 180, w: 260 }) + "</div>" };
  E.cv2 = { id: "cv2", t: "", q: H`<p>Soit ¤f(x)=(x-1)^3+1¤. Étudier la convexité de ¤f¤.</p>`,
    a: H`<p>¤D_f=\mathbb{R}¤, ¤f¤ est dérivable sur ¤\mathbb{R}¤ : ¤f'(x)=3(x-1)^2\times 1=3(x-1)^2¤.</p><p>¤f'¤ est dérivable sur ¤\mathbb{R}¤ : ¤f''(x)=6(x-1)¤. On étudie donc le signe de ¤f''¤ :</p>¤¤f''(x)>0\iff 6x-6>0\iff 6x>6\iff x>1¤¤
<p>Donc ¤f¤ est convexe sur ¤]1,+\infty[¤ et concave sur ¤]-\infty,1[¤ : ¤f¤ admet un point d’inflexion en ¤x=1¤.</p>` +
      plot({ x: [-1, 3], y: [-3, 5], tx: [1], ty: [1], c: [{ f: x => (x - 1) ** 3 + 1, k: "acc" }], p: [{ x: 1, y: 1, l: "point d’inflexion", dx: 10, dy: 14 }], h: 220, w: 300 }) };
  E.cv3 = { id: "cv3", t: "", q: H`<p>Étudier la convexité de ¤f(x)=x^2e^x¤.</p>`,
    a: H`<p>¤f'(x)=(2x+x^2)e^x=u\times v¤ avec ¤u=2x+x^2¤, ¤u'=2x+2¤, ¤v=e^x¤, ¤v'=e^x¤.</p>¤¤f''(x)=u'v+v'u=(2x+2)e^x+(2x+x^2)e^x=(2x+2+2x+x^2)e^x=(x^2+4x+2)e^x¤¤
<p>On étudie le signe de ¤f''(x)¤ ; or ¤e^x>0¤, donc on regarde ¤x^2+4x+2¤.</p><p>¤\Delta=4^2-4\times 1\times 2=16-8=8¤ ; ¤x_1=\dfrac{-4+\sqrt{8}}{2}=-2+\sqrt{2}¤ ; ¤x_2=\dfrac{-4-\sqrt{8}}{2}=-2-\sqrt{2}¤.</p>` +
      signs(["−∞", "−2−√2", "−2+√2", "+∞"], [["¤f''(x)¤", ["+", "0", "−", "0", "+"]], ["=¤f¤", ["convexe", "", "concave", "", "convexe"]]]) +
      H`<p>¤f¤ admet 2 points d’inflexion, en ¤x=-2-\sqrt{2}¤ et ¤x=-2+\sqrt{2}¤.</p>` };
  E.cv4 = { id: "cv4", t: "", q: H`<p>Étudier la convexité de ¤f(x)=\dfrac{1}{x}¤.</p>`,
    a: H`<p>¤D_f=\mathbb{R}\setminus\{0\}=\mathbb{R}^*¤ ; ¤f¤ est 2 fois dérivable sur ¤\mathbb{R}^*¤.</p><p>¤f'(x)=-\dfrac{1}{x^2}¤ et ¤f''(x)=\dfrac{2}{x^3}¤.</p>` +
      signs(["−∞", "0", "+∞"], [["¤f''(x)¤", ["−", "||", "+"]], ["=¤f¤", ["concave", "||", "convexe"]]]) +
      box("rq", "0 n’est pas un point d’inflexion, car la fonction n’est pas définie en 0.") };
  E.ds1 = { id: "ds1", t: "", q: H`<p>Soit ¤y=18x-\dfrac{2}{3}x^3¤. Déterminer les valeurs critiques et leur nature.</p>`,
    a: H`<p>¤y'=18-2x^2¤ ; ¤y''=-4x¤.</p><p><b>Valeurs critiques</b> : ¤y'=0 \iff 18-\dfrac{2}{3}\times 3x^2=0 \iff x^2=9 \iff x=3¤ ou ¤x=-3¤.</p>
<p><b>Test de la dérivée seconde</b> : ¤y''(3)=-12<0¤ : maximum local en ¤x=3¤ ; ¤y''(-3)=12>0¤ : minimum local en ¤x=-3¤.</p>` };
  E.ds2 = { id: "ds2", t: "", q: H`<p>Soit ¤y=6x^4-8x^3+1¤. Déterminer les valeurs critiques et leur nature.</p>`,
    a: H`<p>¤y'(x)=24x^3-24x^2¤ ; ¤y''(x)=72x^2-48x¤.</p>¤¤y'(x)=0\iff 24x^3-24x^2=0\iff x^2(24x-24)=0\iff x=0\ \text{ou}\ x=1¤¤
<p>¤y''(1)=24>0¤ : minimum local en ¤x=1¤.</p><p>¤y''(0)=0¤ : le test de la dérivée seconde ne permet pas de conclure en 0 (on regarde alors le signe de ¤y'=24x^2(x-1)¤ : il est négatif de part et d’autre de 0, donc 0 n’est pas un extremum).</p>` };
  E.ec20 = { id: "ec20", t: "20 p. 524", q: H`<p>Le coût moyen par unité vendue est ¤\bar{c}=5+\dfrac{2000}{q}¤. Calculer le coût marginal quand ¤q=25¤ et ¤q=250¤.</p>`,
    a: H`¤¤c=\bar{c}\times q=\left(5+\frac{2000}{q}\right)\times q=5q+2000¤¤¤¤\text{Coût marginal}=\frac{dc}{dq}=5¤¤<p>Pour ¤q=25¤ comme pour ¤q=250¤, le coût marginal vaut 5 : quelle que soit la quantité vendue, le coût d’une unité supplémentaire est de 5 $.</p>` };
  E.ec19a = { id: "ec19a", t: "", q: H`<p>Le coût moyen par unité est ¤\bar{c}=0{,}02q+3+\dfrac{600}{q}¤.</p><ol type="a"><li>Calculer le coût marginal quand ¤q=40¤ et interpréter le résultat.</li><li>Pour quelle valeur de ¤q¤ le coût est-il minimal ?</li></ol>`,
    a: H`<p><b>a)</b> ¤c=\left(0{,}02q+3+\dfrac{600}{q}\right)\times q=0{,}02q^2+3q+600¤</p><p>Coût marginal ¤=\dfrac{dc}{dq}=0{,}04q+3¤ ; en ¤q=40¤ : ¤0{,}04\times 40+3=4{,}6¤ $.</p><p>Le coût de la 41<sup>e</sup> unité est d’environ 4,6 $.</p>
<p><b>b)</b> ¤\dfrac{dc}{dq}=0{,}04q+3>0¤ pour tout ¤q\geq 0¤ : le coût total est croissant. Il est donc minimal pour ¤q=0¤ (¤c(0)=600¤, le coût fixe).</p>` };
  E.ec25 = { id: "ec25", t: "25 p. 524", q: H`<p>Le revenu total est ¤r=240q+40q^2-2q^3¤, où ¤q¤ est la quantité vendue.</p><ol type="a"><li>Calculer le revenu marginal quand ¤q=10¤ et ¤q=15¤.</li><li>Pour quelle valeur de ¤q¤ le revenu est-il maximal ?</li></ol>`,
    a: H`<p><b>a)</b> ¤r'(q)=-6q^2+80q+240¤ ; ¤r'(10)=440¤ $ : le revenu généré par la 11<sup>e</sup> unité vendue est d’environ 440 $. ¤r'(15)=90¤ $.</p>
<p><b>b)</b> ¤\dfrac{dR}{dq}=240+80q-6q^2¤. Valeurs critiques : ¤\Delta=80^2+4\times 6\times 240=12\,160¤.</p>¤¤q_1=\frac{-80-\sqrt{12160}}{2\times(-6)}\approx 15{,}86\qquad q_2=\frac{-80+\sqrt{12160}}{2\times(-6)}\approx -2{,}52¤¤` +
      signs(["0", "15,86", "+∞"], [["¤r'(q)¤", ["+", "0", "−"]], ["=¤r(q)¤", ["↗", "max", "↘"]]]) +
      H`<p>Le revenu est maximal pour ¤q\approx 15{,}86¤, soit environ 16 unités.</p>` };
  E.ec65 = { id: "ec65", t: "65 p. 534", q: H`<p>Consommation ¤C=f(I)¤ (¤I¤ : revenu, <i>income</i>). Épargne ¤S=I-C¤. On a ¤C=2+3\sqrt{I}+5\sqrt[3]{I}¤ (en milliards de $). Calculer la propension marginale à consommer et la propension marginale à épargner quand ¤I=64¤. Interpréter les résultats obtenus.</p>`,
    a: H`¤¤\frac{dC}{dI}=\frac{3}{2\sqrt{I}}+\frac{5}{3}I^{-2/3}\qquad \left.\frac{dC}{dI}\right|_{I=64}=\frac{3}{2\sqrt{64}}+\frac{5}{3}\,64^{-2/3}\approx 0{,}2916\approx 29{,}16\ \%¤¤
¤¤\left.\frac{dS}{dI}\right|_{I=64}=1-\left.\frac{dC}{dI}\right|_{I=64}\approx 0{,}7083\approx 70{,}83\ \%¤¤
<p><b>Interprétation</b> : si le revenu augmente de 1 milliard de $, en passant de 64 à 65 milliards, la nation consommera environ 29,16 % et épargnera environ 70,83 % de cette augmentation.</p>` };
  E.ec65b = { id: "ec65b", t: "65 p. 542", q: H`<p>Un fabricant établit que ¤m¤ employés produiront un total de ¤q¤ unités d’un produit par jour, où ¤q=5m¤. La fonction de demande du produit est ¤p=-0{,}4q+50¤. Déterminer le produit marginal du revenu (<i>marginal revenue product</i>) ¤\dfrac{dR}{dm}¤ quand ¤m=6¤.</p>`,
    a: H`<p>Revenu = (prix unitaire) × (quantité vendue) ¤=p\times q¤ :</p>¤¤R=(-0{,}4q+50)\times q=-0{,}4q^2+50q¤¤<p>D’après la règle de la chaîne :</p>¤¤\frac{dR}{dm}=\frac{dR}{dq}\times\frac{dq}{dm}\qquad \frac{dR}{dq}=-0{,}8q+50\qquad \frac{dq}{dm}=5¤¤
¤¤\frac{dR}{dm}=(-0{,}8q+50)\times 5=-4q+250=-4\times 5m+250=-20m+250\qquad \left.\frac{dR}{dm}\right|_{m=6}=130\ \$¤¤<p><b>Explication</b> : le 7<sup>e</sup> employé générera un revenu d’environ 130 $.</p>` };
  E.ec45 = { id: "ec45", t: "45 p. 525", q: H`<p>Un commerçant réalise un revenu moyen de 250 $ en vendant 50 produits par mois. Son revenu marginal est de 200 $. À partir de ces informations, estimer le revenu total réalisé après la vente de 51 produits par mois.</p>`,
    a: H`<p>Le revenu total après la vente est ¤R=\bar{R}\times q=250\times 50=12\,500¤ $.</p><p>¤\left.\dfrac{dR}{dq}\right|_{q=50}\approx 200¤ $ : la 51<sup>e</sup> unité génère un revenu d’environ 200 $.</p><p>Le revenu total après la vente de 51 unités est ¤12\,500+200=12\,700¤ $.</p>` };
  E.ec19 = { id: "ec19", t: "19 p. 524", q: H`<p>Le coût moyen est ¤\bar{c}=0{,}0001q^2-0{,}02q+5+\dfrac{5000}{q}¤.</p><ol type="a"><li>Déterminer le coût marginal quand ¤q=40¤ et ¤q=50¤.</li><li>Pour quelle valeur de ¤q¤ le coût est-il minimal ?</li></ol>`,
    a: H`<p><b>a)</b> Coût total ¤=\bar{c}\times q=c=0{,}0001q^3-0{,}02q^2+5q+5000¤</p>¤¤\text{Coût marginal}=\frac{dc}{dq}=0{,}0003q^2-0{,}04q+5¤¤
<p>¤\left.\dfrac{dc}{dq}\right|_{q=40}=0{,}0003\times 40^2-0{,}04\times 40+5=3{,}88¤ ; ¤\left.\dfrac{dc}{dq}\right|_{q=50}=0{,}0003\times 50^2-0{,}04\times 50+5=3{,}75¤</p>
<p><b>b)</b> On regarde le sens de variation de la fonction. Valeurs critiques : ¤\dfrac{dc}{dq}=0¤ ; ¤\Delta=(-0{,}04)^2-4\times 0{,}0003\times 5=-0{,}0044<0¤ : pas de valeur critique, et ¤\dfrac{dc}{dq}>0¤ (signe de ¤a=0{,}0003>0¤).</p>` +
      signs(["0", "+∞"], [["¤dc/dq¤", ["+"]], ["=¤c¤", ["5000 ↗"]]]) +
      H`<p>Le coût est croissant pour ¤q\geq 0¤ : il est minimal en ¤q=0¤, avec ¤c(0)=5000¤.</p>` };

  /* ===================== SYNTHÈSE ===================== */
  const S = [];
  const tg = plot({ x: [-0.3, 3.2], y: [-0.5, 5], origin: false, tx: [{ v: 1.8, t: "x_0" }], ty: [{ v: 0.2 * ex(1.8) - 0.3, t: "f(x_0)" }], c: [{ f: x => 0.2 * ex(x) - 0.3 + 0.0 * x, d: [0, 3.2], k: "b", lab: "y = f(x)", at: [2.4, 4.6] }, { f: x => 0.2 * ex(1.8) * (x - 1.8) + 0.2 * ex(1.8) - 0.3, d: [0.6, 3], k: "p", lab: "tangente", at: [2.75, 2.2] }], p: [{ x: 1.8, y: 0.2 * ex(1.8) - 0.3 }], g: [[1.8, 0.2 * ex(1.8) - 0.3]], h: 240, w: 320 });
  S.push({ id: "diff", title: "I. Différentiabilité", html:
    H`<p>Ce chapitre sert à trouver le maximum ou le minimum d’une fonction (un profit, un coût, un revenu…). L’outil central est la <b>dérivée</b> : elle mesure la pente de la courbe, donc la vitesse à laquelle la fonction augmente ou diminue.</p><h3 class="mh3">A. Définition de la dérivée</h3>` +
    box("def", H`<p>Soit ¤f¤ une fonction réelle et ¤x_0\in\mathbb{R}¤. On pose ¤A=\dfrac{f(x)-f(x_0)}{x-x_0}¤.</p><p>Si ⟦\lim_{x\to x_0}A=a⟧ et ¤a¤ est fini, alors on dit que ¤f¤ est dérivable en ¤x_0¤ et ⟦f'(x_0)=a⟧.</p>`) +
    H`<h3 class="mh3">B. Interprétation de la dérivée</h3>` + tg +
    box("ret", H`<p>La pente de la tangente à ¤\mathcal{C}_f¤ au point ¤(x_0, f(x_0))¤ est ¤f'(x_0)¤. L’équation de la tangente à ¤\mathcal{C}_f¤ au point ¤(x_0, f(x_0))¤ est :</p>⟦⟦y=f'(x_0)(x-x_0)+f(x_0)⟧⟧`) +
    H`<h3 class="mh3">C. Dérivées usuelles</h3>` +
    '<div class="tbl"><table><thead><tr><th>' + H`¤f(x)¤</th><th>¤f'(x)¤</th><th>Intervalle de dérivabilité</th></tr></thead><tbody>` +
    [["k", "0", "\\mathbb{R}"], ["x", "1", "\\mathbb{R}"], ["x^n,\\ n\\in\\mathbb{N}^*", "nx^{n-1}", "\\mathbb{R}"], ["\\frac{1}{x}", "-\\frac{1}{x^2}", "\\mathbb{R}^*"], ["\\frac{1}{x^n}", "\\frac{-n}{x^{n+1}}", "\\mathbb{R}^*"], ["\\sqrt{x}", "\\frac{1}{2\\sqrt{x}}", "\\mathbb{R}_+^*"], ["x^{\\alpha},\\ \\alpha\\in\\mathbb{R}", "\\alpha x^{\\alpha-1}", "\\mathbb{R}_+^*"], ["\\ln(x)", "\\frac{1}{x}", "\\mathbb{R}_+^*"], ["e^x", "e^x", "\\mathbb{R}"]].map(r => "<tr><td>" + MATHS.T(r[0]) + "</td><td>" + MATHS.K(r[1]) + "</td><td>" + MATHS.T(r[2]) + "</td></tr>").join("") + "</tbody></table></div>" +
    H`<h3 class="mh3">D. Propriétés des fonctions dérivables</h3><p>Ces formules permettent de dériver une somme, un produit, un quotient ou une composée à partir des dérivées usuelles.</p>` +
    box("prop", H`<p>Soient ¤f¤ et ¤g¤ 2 fonctions dérivables, et ¤a¤ et ¤b¤ deux réels quelconques.</p><div class="mtwo"><div><ol><li>⟦(af+bg)'=af'+bg'⟧</li><li>⟦(fg)'=f'g+g'f⟧</li><li>⟦\left(\frac{f}{g}\right)'=\frac{f'g-g'f}{g^2},\ g\neq 0⟧</li><li>⟦\left(\frac{1}{f}\right)'=\frac{-f'}{f^2}⟧</li></ol></div><div><ol start="5"><li>⟦(f^{\alpha})'=f'\times\alpha f^{\alpha-1}⟧</li><li>⟦(\sqrt{f})'=\frac{f'}{2\sqrt{f}}⟧</li><li>⟦(e^f)'=f'\times e^f⟧</li><li>⟦(\ln f)'=\frac{f'}{f}⟧</li></ol></div></div>`, "Propriétés") +
    H`<h3 class="mh3">Exercices p. 514 et 515</h3><p>Pour dériver une racine, on la transforme d’abord en puissance (¤\sqrt[n]{x}=x^{1/n}¤), puis on applique ¤(x^{\alpha})'=\alpha x^{\alpha-1}¤.</p>` +
    X(E.d1) + X(E.d54) + X(E.d69) + X(E.d73) +
    H`<h3 class="mh3">E. La dérivée comme taux de variation</h3><p>Si ¤y=f(x)¤, alors</p>¤¤\frac{\Delta y}{\Delta x}=\frac{f(x+\Delta x)-f(x)}{\Delta x}¤¤<p>est le <b>taux moyen de variation</b> de ¤y¤ par rapport à ¤x¤ dans l’intervalle ¤[x, x+\Delta x]¤.</p>` +
    plot({ x: [-0.3, 3.3], y: [-0.4, 5.2], origin: false, tx: [{ v: 1.2, t: "x" }, { v: 2.5, t: "x+Δx" }], ty: [{ v: 0.3 * ex(1.2), t: "f(x)" }, { v: 0.3 * ex(2.5), t: "f(x+Δx)" }], c: [{ f: x => 0.3 * ex(x), d: [0, 3.2], k: "b" }, { f: x => 0.3 * ex(1.2) + (0.3 * ex(2.5) - 0.3 * ex(1.2)) / 1.3 * (x - 1.2), d: [0.4, 3.1], k: "p", lab: "(AB)", at: [3.0, 4.2] }], p: [{ x: 1.2, y: 0.3 * ex(1.2), l: "A", dx: -14, dy: -4 }, { x: 2.5, y: 0.3 * ex(2.5), l: "B", dx: 8, dy: 12 }], g: [[1.2, 0.3 * ex(1.2)], [2.5, 0.3 * ex(2.5)]], h: 260, w: 340 }) +
    H`<p>La pente de la droite passant par les points ¤A¤ et ¤B¤ est ¤\dfrac{f(x+\Delta x)-f(x)}{(x+\Delta x)-x}=\dfrac{\Delta y}{\Delta x}¤.</p><p>Quand ¤\Delta x\to 0¤, ¤x+\Delta x\to x¤ et</p>¤¤\frac{dy}{dx}=\lim_{\Delta x\to 0}\frac{f(x+\Delta x)-f(x)}{\Delta x}=\lim_{\Delta x\to 0}\frac{\Delta y}{\Delta x}¤¤<p>Dans ce cas, la droite ¤(AB)¤ devient la tangente à ¤f(x)¤ au point ¤(x, f(x))¤, donc la pente de la tangente au point ¤(x, f(x))¤ est ¤f'(x)¤.</p>` +
    box("ret", H`⟦⟦\frac{dy}{dx}=f'(x)⟧⟧<p>C’est le <b>taux de variation instantané</b> de ¤y¤ par rapport à ¤x¤ : quand ¤x¤ augmente d’une unité, ¤y¤ varie d’environ ¤f'(x)¤.</p>`) +
    X(E.t9) +
    H`<h3 class="mh3">F. Taux de variation relatif</h3><p>Le taux de variation dit de combien ¤y¤ change ; le taux <b>relatif</b> rapporte ce changement à la valeur de ¤y¤, ce qui permet de l’exprimer en pourcentage.</p>` +
    box("def", H`<p>Soit ¤y=f(x)¤ une fonction dérivable.</p><p>Le taux de variation relatif est ⟦\frac{f'(x)}{f(x)}=\frac{\frac{dy}{dx}}{y}⟧.</p><p>Le taux de variation en % est ⟦\frac{f'(x)}{f(x)}\times 100=\frac{\frac{dy}{dx}}{y}\times 100⟧.</p>`) +
    X(E.t1) + X(E.t9b) +
    H`<h3 class="mh3">G. La règle de la chaîne</h3><p>Quand ¤y¤ dépend de ¤u¤ et que ¤u¤ dépend de ¤x¤, on obtient la dérivée de ¤y¤ par rapport à ¤x¤ en multipliant les deux dérivées.</p>` +
    box("thm", H`<p>Soient ¤y=f(u)¤ et ¤u=g(x)¤ deux fonctions dérivables.</p>⟦⟦\frac{dy}{dx}=\frac{dy}{du}\times\frac{du}{dx}⟧⟧`, "La règle de la chaîne") +
    X(E.ch0) + X(E.ch1) + X(E.ch71) });

  S.push({ id: "elas", title: "II. Élasticité de la demande", html:
    box("def", H`<p>L’élasticité de la demande est un moyen par lequel les économistes mesurent comment le changement du prix d’un produit affectera la quantité demandée : elle fait référence à la réaction des consommateurs au changement de prix. C’est le rapport entre la variation en % de la quantité demandée et la variation en % du prix.</p>⟦⟦\text{Élasticité}=\frac{\text{variation de la quantité en \%}}{\text{variation du prix en \%}}=\frac{\frac{\Delta q}{q}}{\frac{\Delta p}{p}}⟧⟧`) +
    H`<h3 class="mh3">1<sup>er</sup> cas : la demande s’écrit ¤p=f(q)¤</h3>` +
    box("def", H`<p>Si ¤p=f(q)¤ est une fonction de demande dérivable, alors l’élasticité de la demande, notée ¤\eta¤ (êta), au point ¤(p, q)¤ est donnée par :</p>⟦⟦\eta=\eta(q)=\frac{\frac{p}{q}}{\frac{dp}{dq}}\qquad\text{où}\ \frac{dp}{dq}=f'(q)⟧⟧`) +
    H`<p>Il y a 3 catégories d’élasticité :</p><ol><li>quand ¤|\eta|>1¤, la demande est <b>élastique</b> : pour un pourcentage de variation de prix donné, il y aura une variation en % plus élevée de la quantité demandée ;</li><li>quand ¤|\eta|<1¤, la demande est <b>inélastique</b> : la variation en % de la quantité demandée est plus faible que celle du prix ;</li><li>quand ¤|\eta|=1¤, la demande a une <b>élasticité unitaire</b> : la variation en % de la quantité est égale à la variation en % du prix.</li></ol>` +
    box("ret", H`⟦⟦\text{variation de la quantité en \%}=\eta\times\text{variation du prix en \%}⟧⟧<p>En général ¤\eta<0¤ : quand le prix monte, la demande baisse.</p>`) +
    X(E.el1) +
    H`<h3 class="mh3">2<sup>e</sup> cas : la demande s’écrit ¤q=g(p)¤</h3>` +
    box("def", H`<p>Si ¤q=g(p)¤ est une fonction de demande dérivable, alors l’élasticité de la demande au point ¤(p, q)¤ est :</p>⟦⟦\eta(p)=\frac{p}{q}\times\frac{dq}{dp}\qquad\text{où}\ \frac{dq}{dp}=g'(p)⟧⟧`) +
    X(E.el2) + X(E.el11) });

  const ext = plot({ x: [-0.6, 7], y: [-2.5, 4.2], origin: true, tx: [{ v: 1.4, t: "a" }, { v: 3, t: "b" }, { v: 4.2, t: "c" }], pts: null,
    c: [{ pts: (() => { const P = []; for (let i = 0; i <= 200; i++) { const x = -0.4 + 7 * i / 200; const y = 3.6 * Math.exp(-((x - 1.4) ** 2) / 0.6) + 2.6 * Math.exp(-((x - 4.2) ** 2) / 0.35) + 0.9 - 0.55 * Math.max(0, x - 4.4) * 1.1 - 2.2 * Math.exp(-((x + 0.4) ** 2) / 0.3); P.push([x, y]); } return P; })(), k: "acc" }],
    t: [{ x: 1.4, y: 4.0, s: "maximum absolu", an: "middle", k: "p" }, { x: 3, y: 0.1, s: "minimum relatif (local)", an: "middle" }, { x: 5.2, y: 3.4, s: "maximum relatif (local)", an: "middle" }], h: 260 });
  S.push({ id: "optim", title: "III. Optimisation d’une fonction à une seule variable", html:
    H`<p>Optimiser, c’est chercher où une fonction atteint sa plus grande ou sa plus petite valeur. Au sommet d’une « bosse » ou au fond d’un « creux », la tangente est horizontale : la dérivée s’annule. C’est pour cela qu’on cherche les points où ¤f'(x)=0¤.</p><h3 class="mh3">A. Extremum (minimum ou maximum)</h3>` + ext +
    H`<p>¤f'(a)=0¤ et ¤f'(b)=0¤ : la tangente est parallèle à l’axe des abscisses.</p>` +
    box("def", H`<ul><li><b>Minimum relatif (local) en ¤x_0¤</b> : ¤f¤ admet un minimum local en ¤x_0¤ si et seulement s’il existe un intervalle ¤I=\,]\alpha,\beta[¤ contenant ¤x_0¤ tel que ⟦\forall x\in I,\ f(x)\geq f(x_0)⟧.</li><li><b>Maximum relatif (local) en ¤x_0¤</b> : ¤f¤ admet un maximum local en ¤x_0¤ si et seulement s’il existe un intervalle ¤I=\,]\alpha',\beta'[¤ contenant ¤x_0¤ tel que ⟦\forall x\in I,\ f(x)\leq f(x_0)⟧.</li><li><b>Minimum absolu en ¤x_0¤</b> : ¤f¤ admet un minimum absolu en ¤x_0¤ si et seulement si ⟦\forall x\in D_f,\ f(x)\geq f(x_0)⟧.</li><li><b>Maximum absolu en ¤x_0¤</b> : ¤f¤ admet un maximum absolu en ¤x_0¤ si et seulement si ⟦\forall x\in D_f,\ f(x)\leq f(x_0)⟧.</li></ul>`, "Définitions") +
    H`<h3 class="mh3">B. Sens de variation de ¤f¤</h3>` +
    box("thm", H`<p>Soit ¤f¤ une fonction dérivable sur un intervalle ¤I¤.</p><ul><li>Si ⟦\forall x\in I,\ f'(x)>0⟧, alors ¤f¤ est strictement croissante sur ¤I¤.</li><li>Si ⟦\forall x\in I,\ f'(x)<0⟧, alors ¤f¤ est strictement décroissante sur ¤I¤.</li><li>Si ⟦\forall x\in I,\ f'(x)=0⟧, alors ¤f¤ est une fonction constante.</li></ul>`) +
    box("def", H`<p>Soit ¤f¤ une fonction dérivable en ¤a¤. Si ⟦f'(a)=0⟧, alors ¤a¤ est une <b>valeur critique</b> de ¤f¤. Pour déterminer les valeurs critiques de ¤f¤, on résout l’équation ¤f'(x)=0¤.</p>`, "Point critique") +
    box("prop", H`<p>Si ¤f¤ admet un extremum en ¤a¤ et si ¤f¤ est dérivable en ¤a¤, alors ¤f'(a)=0¤.</p><p>La réciproque est fausse : si ¤f'(a)=0¤, on ne peut pas affirmer que ¤a¤ est un extremum.</p>`, "Proposition") +
    X(E.x3) +
    H`<h3 class="mh3">C. Étude d’une fonction réelle</h3><p>Voici les étapes à suivre pour étudier une fonction réelle :</p>` +
    box("met", H`<ol><li>Déterminer le domaine de définition ¤D_f¤.</li><li>Étudier la continuité et la dérivabilité de ¤f¤.</li><li>Déterminer les limites (aux bornes de ¤D_f¤).</li><li>Sens de variation : calculer ¤f'(x)¤, étudier le signe de ¤f'(x)¤, dresser le tableau de variation.</li><li>Représentation graphique de ¤f¤.</li></ol>`) +
    box("rap", H`<p>Les formes indéterminées : ¤\dfrac{0}{0}¤ ; ¤\dfrac{\infty}{\infty}¤ ; ¤+\infty-\infty¤ (ou ¤-\infty+\infty¤) ; ¤0\times\infty¤. Pour lever l’indétermination d’un quotient de polynômes en l’infini, on factorise par le terme de plus haut degré.</p>`, "Formes indéterminées") +
    exemple(H`<p>Déterminer la limite en ¤+\infty¤ de ¤\dfrac{5x^2+x}{x^2-5}¤.</p>¤¤\frac{5x^2+x}{x^2-5}=\frac{x^2\left(5+\frac{1}{x}\right)}{x^2\left(1-\frac{5}{x^2}\right)}=\frac{5+\frac{1}{x}}{1-\frac{5}{x^2}}¤¤<p>Or ¤\lim_{x\to+\infty}\left(5+\frac{1}{x}\right)=5¤ et ¤\lim_{x\to+\infty}\left(1-\frac{5}{x^2}\right)=1¤. Donc ¤\lim_{x\to+\infty}\dfrac{5x^2+x}{x^2-5}=5¤.</p>`) +
    X(E.et1) + X(E.et2) +
    H`<h3 class="mh3">D. Extremums absolus dans un intervalle fermé</h3>` +
    box("thm", H`<p>Si ¤f¤ est une fonction continue sur un intervalle fermé ¤I=[a,b]¤, alors ¤f¤ admet un maximum absolu et un minimum absolu sur ¤I¤.</p>`) +
    H`<p>Ces extremums absolus sont atteints soit en un point critique, soit aux <b>bornes</b> ¤a¤ ou ¤b¤ : il suffit donc de comparer les valeurs de ¤f¤ en ces points.</p>` +
    '<div class="mtwo">' + plot({ x: [0, 6.4], y: [-0.3, 4.5], origin: false, tx: [{ v: 0.5, t: "a" }, { v: 1.8, t: "c" }, { v: 2.8, t: "d" }, { v: 3.9, t: "e" }, { v: 5.8, t: "b" }], c: [{ f: x => 1.2 + 1.5 * Math.sin((x - 0.9) * 1.55) * (x < 3.9 ? 1 : 0.9) + 0.3 * x, d: [0.5, 5.8], k: "acc" }], p: [{ x: 0.5, y: 1.2 + 1.5 * Math.sin(-0.62) + 0.15, l: "min absolu", dx: 6, dy: 14 }, { x: 5.8, y: 1.2 + 1.35 * Math.sin(4.9 * 1.55) + 1.74, l: "max absolu", dx: -70, dy: -6 }], h: 200, w: 300, cap: "Schéma 1 : en ¤c¤ et ¤e¤ des maximums locaux, en ¤d¤ un minimum local ; minimum absolu en ¤a¤, maximum absolu en ¤b¤." }) +
    plot({ x: [0, 5], y: [-0.3, 4.5], origin: false, tx: [{ v: 0.6, t: "a" }, { v: 4.4, t: "b" }], c: [{ f: x => 2 + 1.8 * Math.sin((x - 0.3) * 1.3), d: [0.6, 4.4], k: "acc" }], h: 200, w: 300, cap: "Schéma 2 : extremums absolus atteints en des points critiques à l’intérieur de ¤[a,b]¤." }) + "</div>" +
    X(E.ab1) +
    H`<h3 class="mh3">E. Convexité d’une fonction réelle</h3><p>La convexité décrit la façon dont la courbe « tourne » : une fonction convexe a une courbe en forme de creux (∪), une fonction concave une courbe en forme de bosse (∩).</p>` +
    box("def", H`<p>Soit ¤f¤ une fonction dérivable sur l’intervalle ¤]a,b[¤.</p><ul><li>¤f¤ est <b>convexe</b> (<i>concave up</i>) sur ¤]a,b[¤ si ¤f'¤ est croissante sur ¤]a,b[¤.</li><li>¤f¤ est <b>concave</b> (<i>concave down</i>) sur ¤]a,b[¤ si ¤f'¤ est décroissante sur ¤]a,b[¤.</li></ul>`) +
    box("thm", H`<p>Soit ¤f¤ une fonction deux fois dérivable sur ¤]a,b[¤.</p><ul><li>Si ⟦f''(x)>0⟧ sur ¤]a,b[¤, alors ¤f¤ est convexe sur ¤]a,b[¤.</li><li>Si ⟦f''(x)<0⟧ sur ¤]a,b[¤, alors ¤f¤ est concave sur ¤]a,b[¤.</li></ul>`, "Théorème : critère de convexité") +
    X(E.cv1) + X(E.cv2) +
    box("def", H`<p>Le <b>point d’inflexion</b> est le point qui permet le passage de convexe à concave, ou de concave à convexe : ¤f''¤ s’y annule en changeant de signe. Au point d’inflexion, la courbe ¤\mathcal{C}_f¤ traverse sa tangente.</p>`, "Point d’inflexion") +
    X(E.cv3) + X(E.cv4) +
    H`<h3 class="mh3">F. Le test de la dérivée seconde</h3><p>On utilise la dérivée seconde pour déterminer si une valeur critique est un extremum relatif (local), sans dresser de tableau de variation.</p>` +
    box("thm", H`<p>Soit ¤a¤ un point critique de ¤f¤, donc ¤f'(a)=0¤.</p><ul><li>Si ⟦f''(a)>0⟧, alors ¤f¤ admet un minimum local en ¤x=a¤.</li><li>Si ⟦f''(a)<0⟧, alors ¤f¤ admet un maximum local en ¤x=a¤.</li></ul>`, "Théorème") +
    box("rq", H`Si ¤f''(a)=0¤, le test ne permet pas de conclure : on revient au signe de ¤f'¤.`) +
    X(E.ds1) + X(E.ds2) });

  S.push({ id: "eco", title: "IV. Application en économie", html:
    H`<p>En économie, le mot <b>marginal</b> désigne une dérivée : le coût marginal, le revenu marginal… mesurent ce que coûte ou rapporte <b>une unité de plus</b>.</p>` +
    box("def", H`<ul><li>⟦\text{Coût moyen}=\frac{\text{Coût total}}{q}⟧ : ¤\bar{c}=\dfrac{c}{q}¤, ou encore ¤c=\bar{c}\times q¤.</li><li>⟦\text{Coût marginal}=\frac{dc}{dq}⟧</li><li>⟦\text{Revenu moyen}=\frac{\text{Revenu total}}{q}⟧ : ¤\bar{R}=\dfrac{R}{q}¤, ou encore ¤R=\bar{R}\times q¤.</li><li>⟦\text{Revenu marginal}=\frac{dR}{dq}⟧</li></ul>`, "Coût et revenu moyens et marginaux") +
    H`<p>Le coût marginal en ¤q¤ donne, environ, le coût de la ¤(q+1)¤<sup>e</sup> unité ; le revenu marginal en ¤q¤, le revenu rapporté par la ¤(q+1)¤<sup>e</sup> unité.</p>` +
    X(E.ec20) + X(E.ec19a) + X(E.ec25) +
    box("def", H`<p>Consommation : ¤C=f(I)¤, où ¤I¤ est le revenu (<i>income</i>). Épargne (<i>save</i>) : ¤S=I-C¤.</p><ul><li>La propension marginale à consommer est ⟦\frac{dC}{dI}⟧.</li><li>La propension marginale à épargner est ⟦\frac{dS}{dI}=1-\frac{dC}{dI}⟧.</li></ul>`, "Consommation et épargne") +
    box("rap", H`<p>¤(x^{\alpha})'=\alpha x^{\alpha-1}¤ ; ¤(\sqrt{x})'=\dfrac{1}{2\sqrt{x}}¤ ; ¤\sqrt[n]{x}=x^{1/n}¤ ; ¤\sqrt[3]{x}=x^{1/3}¤ ; ¤(\sqrt[3]{x})'=(x^{1/3})'=\dfrac{1}{3}x^{\frac{1}{3}-1}=\dfrac{1}{3}x^{-2/3}¤</p>`, "Rappels") +
    X(E.ec65) +
    H`<p>Le <b>produit marginal du revenu</b> ¤\dfrac{dR}{dm}¤ mesure le revenu supplémentaire apporté par un employé de plus ; on le calcule avec la règle de la chaîne.</p>` +
    X(E.ec65b) + X(E.ec45) + X(E.ec19) });

  const parts = [
    { t: "I. Différentiabilité", ex: [E.d1, E.d54, E.d69, E.d73, E.t9, E.t1, E.t9b, E.ch0, E.ch1, E.ch71] },
    { t: "II. Élasticité de la demande", ex: [E.el1, E.el2, E.el11] },
    { t: "III. Optimisation", ex: [E.x3, E.et1, E.et2, E.ab1, E.cv1, E.cv2, E.cv3, E.cv4, E.ds1, E.ds2] },
    { t: "IV. Application en économie", ex: [E.ec20, E.ec19a, E.ec25, E.ec65, E.ec65b, E.ec45, E.ec19] }
  ];

  /* ===================== FLASHCARDS ===================== */
  const flashcards = [
    { tag: "Dérivée", q: "Définition de ¤f'(x_0)¤ ?", a: "¤f'(x_0)=\\lim_{x\\to x_0}\\dfrac{f(x)-f(x_0)}{x-x_0}¤ (si la limite existe et est finie)." },
    { tag: "Tangente", q: "Équation de la tangente à ¤\\mathcal{C}_f¤ en ¤(x_0, f(x_0))¤ ?", a: "¤y=f'(x_0)(x-x_0)+f(x_0)¤ ; sa pente est ¤f'(x_0)¤." },
    { tag: "Usuelles", q: "Dérivées de ¤x^n¤, ¤\\frac{1}{x}¤, ¤\\frac{1}{x^n}¤ ?", a: "¤nx^{n-1}¤ ; ¤-\\dfrac{1}{x^2}¤ ; ¤\\dfrac{-n}{x^{n+1}}¤" },
    { tag: "Usuelles", q: "Dérivées de ¤\\sqrt{x}¤, ¤x^{\\alpha}¤, ¤\\ln x¤, ¤e^x¤ ?", a: "¤\\dfrac{1}{2\\sqrt{x}}¤ ; ¤\\alpha x^{\\alpha-1}¤ ; ¤\\dfrac{1}{x}¤ ; ¤e^x¤" },
    { tag: "Propriétés", q: "¤(fg)'¤ et ¤\\left(\\frac{f}{g}\\right)'¤ ?", a: "¤f'g+g'f¤ ; ¤\\dfrac{f'g-g'f}{g^2}¤" },
    { tag: "Propriétés", q: "¤(f^{\\alpha})'¤, ¤(\\sqrt{f})'¤, ¤(e^f)'¤, ¤(\\ln f)'¤ ?", a: "¤f'\\alpha f^{\\alpha-1}¤ ; ¤\\dfrac{f'}{2\\sqrt{f}}¤ ; ¤f'e^f¤ ; ¤\\dfrac{f'}{f}¤" },
    { tag: "Taux", q: "Taux moyen et taux instantané de variation ?", a: "Moyen : ¤\\dfrac{\\Delta y}{\\Delta x}=\\dfrac{f(x+\\Delta x)-f(x)}{\\Delta x}¤. Instantané : ¤\\dfrac{dy}{dx}=f'(x)¤." },
    { tag: "Taux", q: "Taux de variation relatif et en % ?", a: "¤\\dfrac{f'(x)}{f(x)}¤ ; ¤\\dfrac{f'(x)}{f(x)}\\times 100¤." },
    { tag: "Chaîne", q: "Règle de la chaîne ?", a: "¤\\dfrac{dy}{dx}=\\dfrac{dy}{du}\\times\\dfrac{du}{dx}¤" },
    { tag: "Élasticité", q: "Élasticité quand ¤p=f(q)¤ ?", a: "¤\\eta(q)=\\dfrac{p/q}{dp/dq}¤" },
    { tag: "Élasticité", q: "Élasticité quand ¤q=g(p)¤ ?", a: "¤\\eta(p)=\\dfrac{p}{q}\\times\\dfrac{dq}{dp}¤" },
    { tag: "Élasticité", q: "Demande élastique, inélastique, unitaire ?", a: "¤|\\eta|>1¤ élastique ; ¤|\\eta|<1¤ inélastique ; ¤|\\eta|=1¤ élasticité unitaire." },
    { tag: "Élasticité", q: "Interprétation de ¤\\eta¤ ?", a: "Variation de la quantité en % ¤=\\eta\\times¤ variation du prix en % (ex. ¤\\eta=-2¤ : +1 % de prix ⟹ −2 % de demande)." },
    { tag: "Extremums", q: "Extremum local et absolu ?", a: "Local : comparaison sur un intervalle ¤]\\alpha,\\beta[¤ autour de ¤x_0¤. Absolu : comparaison sur tout ¤D_f¤." },
    { tag: "Variations", q: "Lien signe de ¤f'¤ / variations ?", a: "¤f'>0¤ : strictement croissante ; ¤f'<0¤ : strictement décroissante ; ¤f'=0¤ : constante." },
    { tag: "Critique", q: "Valeur critique ? La réciproque ?", a: "¤a¤ tel que ¤f'(a)=0¤. Un extremum (dérivable) donne ¤f'(a)=0¤, mais ¤f'(a)=0¤ n’implique pas un extremum (ex. ¤x^3¤ en 0)." },
    { tag: "Étude", q: "Les étapes de l’étude d’une fonction ?", a: "① ¤D_f¤ ② continuité, dérivabilité ③ limites ④ ¤f'¤, signe, tableau de variation ⑤ représentation graphique." },
    { tag: "Limites", q: "Les formes indéterminées ?", a: "¤\\frac{0}{0}¤, ¤\\frac{\\infty}{\\infty}¤, ¤+\\infty-\\infty¤, ¤0\\times\\infty¤." },
    { tag: "Fermé", q: "Fonction continue sur ¤[a,b]¤ ?", a: "Elle admet un maximum absolu et un minimum absolu, atteints en un point critique ou en ¤a¤ ou ¤b¤." },
    { tag: "Convexité", q: "Convexe / concave ?", a: "Convexe : ¤f'¤ croissante, ¤f''>0¤ (∪). Concave : ¤f'¤ décroissante, ¤f''<0¤ (∩)." },
    { tag: "Convexité", q: "Point d’inflexion ?", a: "Point où la courbe passe de convexe à concave (ou l’inverse) : ¤f''¤ change de signe ; la courbe traverse sa tangente." },
    { tag: "Test", q: "Test de la dérivée seconde ?", a: "¤f'(a)=0¤ et ¤f''(a)>0¤ : minimum local ; ¤f''(a)<0¤ : maximum local ; ¤f''(a)=0¤ : on ne conclut pas." },
    { tag: "Économie", q: "Coût moyen, coût marginal ?", a: "¤\\bar{c}=\\dfrac{c}{q}¤ (¤c=\\bar{c}q¤) ; coût marginal ¤\\dfrac{dc}{dq}¤." },
    { tag: "Économie", q: "Revenu moyen, revenu marginal ?", a: "¤\\bar{R}=\\dfrac{R}{q}¤ (¤R=\\bar{R}q¤) ; revenu marginal ¤\\dfrac{dR}{dq}¤." },
    { tag: "Économie", q: "Propensions marginales ?", a: "À consommer : ¤\\dfrac{dC}{dI}¤ ; à épargner : ¤\\dfrac{dS}{dI}=1-\\dfrac{dC}{dI}¤ (car ¤S=I-C¤)." },
    { tag: "Économie", q: "Produit marginal du revenu ?", a: "¤\\dfrac{dR}{dm}=\\dfrac{dR}{dq}\\times\\dfrac{dq}{dm}¤ (revenu d’un employé de plus)." }
  ];

  /* ===================== FICHE DE RÉVISION ===================== */
  const ess = {
    idea: "La <b>dérivée</b> mesure la pente et le taux de variation. Son <b>signe</b> donne les variations, ses <b>zéros</b> les valeurs critiques, la <b>dérivée seconde</b> la convexité et la nature des extremums. En économie : <b>élasticité</b>, grandeurs <b>marginales</b> et propensions.",
    blocks: [
      { k: "form", t: "Dérivée et tangente", items: [["Définition", "¤f'(x_0)=\\lim_{x\\to x_0}\\frac{f(x)-f(x_0)}{x-x_0}¤"], ["Tangente", "¤y=f'(x_0)(x-x_0)+f(x_0)¤"], ["Taux instantané", "¤\\frac{dy}{dx}=f'(x)¤"], ["Taux relatif", "¤\\frac{f'(x)}{f(x)}¤ (×100 en %)"], ["Chaîne", "¤\\frac{dy}{dx}=\\frac{dy}{du}\\times\\frac{du}{dx}¤"]] },
      { k: "form", t: "Dérivées usuelles", items: [["¤k¤ ; ¤x¤", "¤0¤ ; ¤1¤"], ["¤x^n¤", "¤nx^{n-1}¤"], ["¤\\frac{1}{x}¤ ; ¤\\frac{1}{x^n}¤", "¤-\\frac{1}{x^2}¤ ; ¤\\frac{-n}{x^{n+1}}¤"], ["¤\\sqrt{x}¤ ; ¤x^{\\alpha}¤", "¤\\frac{1}{2\\sqrt{x}}¤ ; ¤\\alpha x^{\\alpha-1}¤"], ["¤\\ln x¤ ; ¤e^x¤", "¤\\frac{1}{x}¤ ; ¤e^x¤"]] },
      { k: "form", t: "Opérations", items: [["¤(af+bg)'¤", "¤af'+bg'¤"], ["¤(fg)'¤", "¤f'g+g'f¤"], ["¤(\\frac{f}{g})'¤", "¤\\frac{f'g-g'f}{g^2}¤ ; ¤(\\frac{1}{f})'=\\frac{-f'}{f^2}¤"], ["¤(f^{\\alpha})'¤", "¤f'\\alpha f^{\\alpha-1}¤ ; ¤(\\sqrt{f})'=\\frac{f'}{2\\sqrt{f}}¤"], ["¤(e^f)'¤ ; ¤(\\ln f)'¤", "¤f'e^f¤ ; ¤\\frac{f'}{f}¤"]] },
      { k: "form", t: "Élasticité", items: [["¤p=f(q)¤", "¤\\eta=\\frac{p/q}{dp/dq}¤"], ["¤q=g(p)¤", "¤\\eta=\\frac{p}{q}\\times\\frac{dq}{dp}¤"], ["Catégories", "¤|\\eta|>1¤ élastique, ¤<1¤ inélastique, ¤=1¤ unitaire"], ["Lecture", "var. quantité % ¤=\\eta\\times¤ var. prix %"]] },
      { k: "form", t: "Optimisation", items: [["Variations", "¤f'>0¤ croissante ; ¤f'<0¤ décroissante"], ["Critique", "¤f'(a)=0¤ (pas forcément un extremum)"], ["¤[a,b]¤", "continue ⟹ max et min absolus (critiques ou bornes)"], ["Convexité", "¤f''>0¤ convexe ∪ ; ¤f''<0¤ concave ∩"], ["Inflexion", "¤f''¤ change de signe"], ["Test ¤f''¤", "¤f''(a)>0¤ min local ; ¤f''(a)<0¤ max local"]] },
      { k: "flow", t: "Étude d’une fonction", items: ["¤D_f¤", "Continuité, dérivabilité", "Limites", "¤f'¤ et son signe", "Tableau de variation", "Graphique"] },
      { k: "form", t: "Économie", items: [["Moyen", "¤\\bar{c}=\\frac{c}{q}¤ ; ¤\\bar{R}=\\frac{R}{q}¤"], ["Marginal", "¤\\frac{dc}{dq}¤ ; ¤\\frac{dR}{dq}¤ (une unité de plus)"], ["Propensions", "¤\\frac{dC}{dI}¤ ; ¤\\frac{dS}{dI}=1-\\frac{dC}{dI}¤"], ["Produit marginal", "¤\\frac{dR}{dm}=\\frac{dR}{dq}\\frac{dq}{dm}¤"]] },
      { k: "mem", t: "Schéma : extremums", items: [ext] }
    ]
  };

  /* ===================== ÉVALUATIONS ===================== */
  const T = "MÉTHODES QUANTITATIVES ET MATHÉMATIQUES";
  const cover = (d, b) => ["<b>Durée</b> : " + d, "<b>Calculatrice</b> : non programmable autorisée", "<b>Documents</b> : aucun", "<b>Barème</b> : sur " + b + " points"];
  const ev0 = { id: "mev-5-0", title: T, sub: "Évaluation éclair n° 0 · Chapitre 5 : optimisation", cover: cover("15 minutes", 10),
    intro: "Petite évaluation de 15 minutes sur les bases du chapitre 5. Réponds sous chaque question, puis ouvre la correction à droite.",
    ex: [{ h: "QUESTIONS RAPIDES", pts: "10 points", items: [
      { q: H`<p>1. Dériver ¤f(x)=4x^3-\dfrac{2}{x}+\sqrt{x}¤.</p>`, pt: "2 pts", z: .25, c: H`<p>¤f'(x)=12x^2+\dfrac{2}{x^2}+\dfrac{1}{2\sqrt{x}}¤</p>` },
      { q: H`<p>2. Dériver ¤g(x)=(x^2+1)e^{x}¤.</p>`, pt: "2 pts", z: .25, c: H`<p>¤g'(x)=2xe^x+(x^2+1)e^x=(x^2+2x+1)e^x=(x+1)^2e^x¤</p>` },
      { q: H`<p>3. Équation de la tangente à ¤y=x^2-3x¤ en ¤x_0=1¤.</p>`, pt: "2 pts", z: .25, c: H`<p>¤y'=2x-3¤, ¤y'(1)=-1¤, ¤y(1)=-2¤ : ¤y=-(x-1)-2=-x-1¤.</p>` },
      { q: H`<p>4. Demande ¤q=100-2p¤. Élasticité en ¤p=30¤ ? Élastique ?</p>`, pt: "2 pts", z: .3, c: H`<p>¤q=40¤, ¤\dfrac{dq}{dp}=-2¤ : ¤\eta=\dfrac{30}{40}\times(-2)=-1{,}5¤. ¤|\eta|>1¤ : élastique.</p>` },
      { q: H`<p>5. Valeurs critiques et nature pour ¤f(x)=x^3-12x¤ (test de la dérivée seconde).</p>`, pt: "2 pts", z: .3, c: H`<p>¤f'(x)=3x^2-12=0 \iff x=\pm 2¤ ; ¤f''(x)=6x¤ : ¤f''(2)=12>0¤ min local, ¤f''(-2)=-12<0¤ max local.</p>` }] }] };
  const ev1 = { id: "mev-5-1", title: T, sub: "Évaluation d’entraînement n° 1 · Chapitre 5 : optimisation", cover: cover("1 h 30", 20),
    intro: "Sujet d’entraînement sur le chapitre 5 uniquement. Écris sous chaque question, puis ouvre la correction à droite.",
    ex: [
      { h: "EXERCICE 1. DÉRIVÉES ET TANGENTE", pts: "4 points", items: [
        { q: H`<p>a. Dériver ¤f(x)=\dfrac{2x+1}{x-3}¤ et ¤g(x)=\ln(x^2+4)¤.</p>`, pt: "2 pts", z: .35, c: H`<p>¤f'(x)=\dfrac{2(x-3)-(2x+1)}{(x-3)^2}=\dfrac{-7}{(x-3)^2}¤ ; ¤g'(x)=\dfrac{2x}{x^2+4}¤.</p>` },
        { q: H`<p>b. Équation de la tangente à ¤h(x)=e^{2x}¤ en ¤x_0=0¤.</p>`, pt: "2 pts", z: .3, c: H`<p>¤h'(x)=2e^{2x}¤, ¤h'(0)=2¤, ¤h(0)=1¤ : ¤y=2x+1¤.</p>` }] },
      { h: "EXERCICE 2. TAUX DE VARIATION ET RÈGLE DE LA CHAÎNE", pts: "4 points", items: [
        { q: H`<p>a. ¤f(x)=x^2+10x+50¤. Taux de variation relatif et en % quand ¤x=5¤.</p>`, pt: "2 pts", z: .3, c: H`<p>¤f'(5)=20¤, ¤f(5)=125¤ : ¤\dfrac{20}{125}=0{,}16¤, soit 16 %.</p>` },
        { q: H`<p>b. ¤y=u^4¤ et ¤u=3x-2¤ : ¤\dfrac{dy}{dx}¤ avec la règle de la chaîne.</p>`, pt: "2 pts", z: .3, c: H`<p>¤\dfrac{dy}{du}=4u^3¤, ¤\dfrac{du}{dx}=3¤ : ¤\dfrac{dy}{dx}=12u^3=12(3x-2)^3¤.</p>` }] },
      { h: "EXERCICE 3. ÉLASTICITÉ", pts: "3 points", items: [
        { q: H`<p>La demande est ¤p=600-2q^2¤. Calculer l’élasticité quand ¤q=10¤ et interpréter.</p>`, pt: "3 pts", z: .45, c: H`<p>¤p=400¤, ¤\dfrac{dp}{dq}=-4q=-40¤ : ¤\eta=\dfrac{400/10}{-40}=-1¤. ¤|\eta|=1¤ : élasticité unitaire ; +1 % de prix entraîne environ −1 % de quantité demandée.</p>` }] },
      { h: "EXERCICE 4. ÉTUDE DE FONCTION", pts: "6 points", intro: H`<p>Soit ¤f(x)=x^3-3x^2-9x+5¤.</p>`, items: [
        { q: H`<p>a. Calculer ¤f'(x)¤, les valeurs critiques et dresser le tableau de variation.</p>`, pt: "3 pts", z: .55, c: H`<p>¤f'(x)=3x^2-6x-9=3(x-3)(x+1)¤ : valeurs critiques ¤-1¤ et ¤3¤.</p>` + signs(["−∞", "−1", "3", "+∞"], [["¤f'(x)¤", ["+", "0", "−", "0", "+"]], ["=¤f(x)¤", ["↗", "10", "↘", "−22", "↗"]]]) },
        { q: H`<p>b. Confirmer la nature des extremums avec le test de la dérivée seconde.</p>`, pt: "1,5 pt", z: .3, c: H`<p>¤f''(x)=6x-6¤ : ¤f''(-1)=-12<0¤ max local (10) ; ¤f''(3)=12>0¤ min local (−22).</p>` },
        { q: H`<p>c. Étudier la convexité et donner le point d’inflexion.</p>`, pt: "1,5 pt", z: .3, c: H`<p>¤f''(x)>0 \iff x>1¤ : concave sur ¤]-\infty,1[¤, convexe sur ¤]1,+\infty[¤, point d’inflexion en ¤x=1¤ (¤f(1)=-6¤).</p>` }] },
      { h: "EXERCICE 5. ÉCONOMIE", pts: "3 points", items: [
        { q: H`<p>Le coût moyen est ¤\bar{c}=0{,}5q+10+\dfrac{200}{q}¤. Coût total, coût marginal en ¤q=20¤, interprétation.</p>`, pt: "3 pts", z: .4, c: H`<p>¤c=0{,}5q^2+10q+200¤ ; ¤\dfrac{dc}{dq}=q+10¤ ; en 20 : 30 $. La 21<sup>e</sup> unité coûte environ 30 $.</p>` }] }
    ] };
  const ev2 = { id: "mev-5-2", title: T, sub: "Évaluation d’entraînement n° 2 · Chapitre 5 : optimisation", cover: cover("1 h 30", 20),
    intro: "Deuxième sujet d’entraînement sur le chapitre 5. Écris sous chaque question, puis ouvre la correction à droite.",
    ex: [
      { h: "EXERCICE 1. DÉRIVÉES", pts: "4 points", items: [
        { q: H`<p>Dériver : a. ¤f(x)=\sqrt{3x^2+1}¤ ; b. ¤g(x)=xe^{-x}¤ ; c. ¤h(x)=\dfrac{1}{(2x+1)^3}¤.</p>`, pt: "4 pts", z: .45, c: H`<p>a. ¤\dfrac{6x}{2\sqrt{3x^2+1}}=\dfrac{3x}{\sqrt{3x^2+1}}¤ ; b. ¤e^{-x}-xe^{-x}=(1-x)e^{-x}¤ ; c. ¤-\dfrac{6}{(2x+1)^4}¤.</p>` }] },
      { h: "EXERCICE 2. ÉLASTICITÉ", pts: "4 points", items: [
        { q: H`<p>La demande est ¤q=\sqrt{900-p}¤. Calculer l’élasticité quand ¤p=500¤. Que se passe-t-il si le prix augmente de 2 % ?</p>`, pt: "4 pts", z: .5, c: H`<p>¤q=20¤, ¤\dfrac{dq}{dp}=\dfrac{-1}{2\sqrt{400}}=-\dfrac{1}{40}¤ : ¤\eta=\dfrac{500}{20}\times\left(-\dfrac{1}{40}\right)=-0{,}625¤.</p><p>¤|\eta|<1¤ : inélastique. +2 % de prix : la demande baisse d’environ 1,25 %.</p>` }] },
      { h: "EXERCICE 3. ÉTUDE DE FONCTION", pts: "6 points", intro: H`<p>Soit ¤f(x)=\dfrac{x^2}{x-1}¤.</p>`, items: [
        { q: H`<p>a. Domaine, limites en ¤\pm\infty¤ et en ¤1¤.</p>`, pt: "2 pts", z: .45, c: H`<p>¤D_f=\mathbb{R}\setminus\{1\}¤. ¤\lim_{\pm\infty}f=\pm\infty¤ ; ¤\lim_{1^-}f=-\infty¤, ¤\lim_{1^+}f=+\infty¤.</p>` },
        { q: H`<p>b. ¤f'(x)¤, valeurs critiques, tableau de variation, extremums locaux.</p>`, pt: "4 pts", z: .6, c: H`<p>¤f'(x)=\dfrac{2x(x-1)-x^2}{(x-1)^2}=\dfrac{x(x-2)}{(x-1)^2}¤.</p>` + signs(["−∞", "0", "1", "2", "+∞"], [["¤f'(x)¤", ["+", "0", "−", "||", "−", "0", "+"]], ["=¤f(x)¤", ["↗", "0", "↘", "||", "↘", "4", "↗"]]]) + H`<p>Max local 0 en ¤x=0¤ ; min local 4 en ¤x=2¤.</p>` }] },
      { h: "EXERCICE 4. INTERVALLE FERMÉ ET CONVEXITÉ", pts: "3 points", items: [
        { q: H`<p>a. Extremums absolus de ¤f(x)=x^2-6x+10¤ sur ¤[0,5]¤.</p>`, pt: "1,5 pt", z: .35, c: H`<p>¤f'(x)=2x-6=0 \iff x=3¤ ; ¤f(0)=10¤, ¤f(3)=1¤, ¤f(5)=5¤ : min absolu 1 en 3, max absolu 10 en 0.</p>` },
        { q: H`<p>b. Convexité de ¤g(x)=\ln x¤ sur ¤]0,+\infty[¤.</p>`, pt: "1,5 pt", z: .25, c: H`<p>¤g''(x)=-\dfrac{1}{x^2}<0¤ : concave.</p>` }] },
      { h: "EXERCICE 5. ÉCONOMIE", pts: "3 points", items: [
        { q: H`<p>¤C=10+0{,}6I+0{,}2\sqrt{I}¤ (milliards). Propensions marginales à consommer et à épargner quand ¤I=25¤.</p>`, pt: "3 pts", z: .4, c: H`<p>¤\dfrac{dC}{dI}=0{,}6+\dfrac{0{,}1}{\sqrt{I}}=0{,}62¤ ; ¤\dfrac{dS}{dI}=0{,}38¤. Sur 1 milliard de revenu en plus, environ 62 % est consommé et 38 % épargné.</p>` }] }
    ] };

  return { fid: "maths-ch5", label: "Chapitre 5", title: "Optimisation d’une fonction à une seule variable", sections: S, parts, flashcards, ess, quick: ev0, evals: [ev1, ev2] };
};
