/* Maths · Chapitre 3 : logarithme et exponentielle */
MATHS.ch["maths-3"] = function () {
  const { H, box, exemple, exoHTML: X, plot, vari, signs } = MATHS;

  /* ===================== EXERCICES ===================== */
  const E = {};
  E.p1 = { id: "p1", t: "1", q: H`<p>Écrire ¤\ln\left(\dfrac{x}{zw}\right)¤ en fonction de ¤\ln(x)¤, ¤\ln(z)¤ et ¤\ln(w)¤.</p>`,
    a: H`¤¤\ln\left(\frac{x}{zw}\right)=\ln(x)-\ln(zw)=\ln(x)-\big(\ln(z)+\ln(w)\big)=\ln(x)-\ln(z)-\ln(w)¤¤` };
  E.p2 = { id: "p2", t: "2", q: H`<p>Écrire ¤\ln\sqrt[3]{\dfrac{x^5(x-2)^8}{x-3}}¤ en fonction de ¤\ln(x)¤, ¤\ln(x-2)¤ et ¤\ln(x-3)¤.</p>`,
    a: H`¤¤\sqrt[3]{\frac{x^5(x-2)^8}{x-3}}=\frac{\left(x^5(x-2)^8\right)^{1/3}}{(x-3)^{1/3}}¤¤
¤¤\begin{aligned}\ln\sqrt[3]{\frac{x^5(x-2)^8}{x-3}}&=\frac{1}{3}\ln\left(\frac{x^5(x-2)^8}{x-3}\right)\\&=\frac{1}{3}\Big(\ln\big(x^5(x-2)^8\big)-\ln(x-3)\Big)\\&=\frac{1}{3}\Big(\ln(x^5)+\ln\big((x-2)^8\big)-\ln(x-3)\Big)\\&=\frac{1}{3}\Big(5\ln(x)+8\ln(x-2)-\ln(x-3)\Big)\\&=\frac{5}{3}\ln(x)+\frac{8}{3}\ln(x-2)-\frac{1}{3}\ln(x-3)\end{aligned}¤¤` };
  E.p3 = { id: "p3", t: "3", q: H`<p>Simplifier ¤\ln(e^{3x})¤.</p>`,
    a: H`<p>¤\ln(e^{3x})=3x¤, car ¤\ln(x)¤ et ¤e^x¤ sont des fonctions réciproques.</p>` };
  E.e49 = { id: "e49", t: "49 p. 209", q: H`<p>Résoudre dans ¤\mathbb{R}¤ l’équation ¤e^{5x}=7¤.</p>`,
    a: H`<p>¤D_f=\mathbb{R}¤</p>¤¤e^{5x}=7 \iff \ln(e^{5x})=\ln(7) \iff 5x=\ln(7) \iff x=\frac{\ln(7)}{5}\approx 0{,}389¤¤` };
  E.e51 = { id: "e51", t: "51 p. 209", q: H`<p>Résoudre dans ¤\mathbb{R}¤ l’équation ¤e^{2x-5}+1=4¤.</p>`,
    a: H`<p>¤D_f=\mathbb{R}¤</p>¤¤\begin{aligned}e^{2x-5}+1=4&\iff e^{2x-5}=3\\&\iff \ln(e^{2x-5})=\ln(3)\\&\iff 2x-5=\ln(3)\\&\iff 2x=\ln(3)+5\\&\iff x=\frac{\ln(3)+5}{2}\end{aligned}¤¤<p>¤S=\left\{\dfrac{\ln(3)+5}{2}\right\}¤ (≈ 3,05)</p>` };
  E.e52 = { id: "e52", t: "52 p. 209", q: H`<p>Résoudre dans ¤\mathbb{R}¤ l’équation ¤6e^{2x}-1=\dfrac{1}{2}¤.</p>`,
    a: H`<p>¤D_f=\mathbb{R}¤</p>¤¤\begin{aligned}6e^{2x}-1=\frac{1}{2}&\iff 6e^{2x}=\frac{3}{2}\iff e^{2x}=\frac{3}{2\times 6}\iff e^{2x}=\frac{1}{4}\\&\iff \ln(e^{2x})=\ln\left(\tfrac{1}{4}\right)\iff 2x=\ln\left(\tfrac{1}{4}\right)\\&\iff x=\frac{1}{2}\ln\left(\tfrac{1}{4}\right)=-\frac{1}{2}\ln(4)=-\ln(2)\end{aligned}¤¤<p>¤S=\{-\ln(2)\}¤ (≈ −0,693)</p>` };
  E.e5 = { id: "e5", t: "5 p. 219", q: H`<p>Résoudre dans ¤\mathbb{R}¤ l’équation ¤\ln(-x)=\ln(x^2-6)¤.</p>`,
    a: H`<p><b>1<sup>re</sup> condition</b> : ¤-x>0 \iff x<0 \iff x\in\,]-\infty\,;0[¤</p><p><b>2<sup>e</sup> condition</b> : ¤x^2-6>0 \iff (x-\sqrt{6})(x+\sqrt{6})>0¤</p>` +
      signs(["−∞", "−√6", "√6", "+∞"], [["¤x^2-6¤", ["+", "0", "−", "0", "+"]]]) +
      H`<p>¤\iff x\in\,]-\infty\,;-\sqrt{6}[\,\cup\,]\sqrt{6}\,;+\infty[¤. D’où ¤D_f=\,]-\infty\,;-\sqrt{6}[¤.</p>
¤¤\ln(-x)=\ln(x^2-6)\iff e^{\ln(-x)}=e^{\ln(x^2-6)}\iff -x=x^2-6\iff x^2+x-6=0¤¤
<p>¤\Delta=1-4\times 1\times(-6)=25¤ : ¤x_1=\dfrac{-1+5}{2}=2\notin D_f¤ ; ¤x_2=\dfrac{-1-5}{2}=-3\in D_f¤.</p><p>D’où ¤S=\{-3\}¤.</p>` };
  E.e31 = { id: "e31", t: "31 p. 219", q: H`<p>Résoudre dans ¤\mathbb{R}¤ l’équation ¤\ln(x+3)+\ln(x+5)=1¤.</p>`,
    a: H`<ul><li>¤x+3>0 \iff x>-3¤</li><li>¤x+5>0 \iff x>-5¤</li></ul><p>D’où ¤D_f=\,]-3\,;+\infty[¤.</p>
¤¤\begin{aligned}\ln(x+3)+\ln(x+5)=1&\iff \ln\big((x+3)(x+5)\big)=1\\&\iff (x+3)(x+5)=e^1\\&\iff x^2+8x+15=e\\&\iff x^2+8x+15-e=0\end{aligned}¤¤
¤¤\Delta=8^2-4\times 1\times(15-e)=64-60+4e=4+4e\approx 14{,}873>0¤¤
<p>D’où ¤x_1=\dfrac{-8+\sqrt{\Delta}}{2}\approx -2{,}0717\in D_f¤ et ¤x_2=\dfrac{-8-\sqrt{\Delta}}{2}\approx -5{,}928\notin D_f¤.</p>
¤¤S=\left\{\frac{-8+\sqrt{\Delta}}{2}\right\}=\left\{-4+\sqrt{1+e}\right\}\approx\{-2{,}0717\}¤¤` };
  E.e29 = { id: "e29", t: "29 p. 209", q: H`<p>Résoudre dans ¤\mathbb{R}¤ l’équation ¤\log_7(x)=3¤.</p>`,
    a: H`<p>¤D_f=\,]0\,;+\infty[¤</p>¤¤\begin{aligned}\log_7(x)=3&\iff\frac{\ln(x)}{\ln(7)}=3\iff\ln(x)=3\ln(7)\\&\iff\ln(x)=\ln(7^3)\iff x=7^3\iff x=343\end{aligned}¤¤
<p><b>Autre méthode</b> : ¤\log_7(x)=3 \Rightarrow 7^{\log_7(x)}=7^3 \Rightarrow x=343¤.</p><p>De même : ¤\ln(x)=A \iff \log_e(x)=A \iff x=e^A¤.</p>` };
  E.e43 = { id: "e43", t: "43 p. 209", q: H`<p>Résoudre dans ¤\mathbb{R}¤ l’équation ¤\log_x(12-x)=2¤.</p>`,
    a: H`<p><b>1<sup>re</sup> condition</b> (la base est ¤b=x¤) : ¤x\in\,]0\,;1[\,\cup\,]1\,;+\infty[¤</p><p><b>2<sup>e</sup> condition</b> : ¤12-x>0 \iff x<12 \iff x\in\,]-\infty\,;12[¤</p><p>¤D_f=\,]0\,;1[\,\cup\,]1\,;12[¤</p>
¤¤\begin{aligned}\log_x(12-x)=2&\iff\frac{\ln(12-x)}{\ln(x)}=2\iff\ln(12-x)=2\ln(x)=\ln(x^2)\\&\iff 12-x=x^2\iff x^2+x-12=0\end{aligned}¤¤
<p>¤\Delta=49¤ : ¤x_1=\dfrac{-1+7}{2}=\dfrac{6}{2}=3\in D_f¤ ; ¤x_2=\dfrac{-1-7}{2}=\dfrac{-8}{2}=-4\notin D_f¤.</p><p>¤S=\{3\}¤</p>` };
  E.e4 = { id: "e4", t: "4 p. 219", q: H`<p>Résoudre dans ¤\mathbb{R}¤ l’équation ¤\log_2(x)+3\log_2(2)=\log_2\left(\dfrac{2}{x}\right)¤.</p>`,
    a: H`<p><b>Condition 1</b> (la base) : ¤2\in\,]0\,;1[\,\cup\,]1\,;+\infty[¤, ok.</p><p><b>Condition 2</b> : ¤x>0¤.</p><p><b>Condition 3</b> : ¤\dfrac{2}{x}>0 \iff x>0¤.</p><p>D’où ¤D_f=\,]0\,;+\infty[¤.</p>
¤¤\begin{aligned}&\iff \frac{\ln(x)}{\ln(2)}+3\,\frac{\ln(2)}{\ln(2)}=\frac{\ln(2/x)}{\ln(2)}\\&\iff \ln(x)+\ln(2^3)=\ln\left(\tfrac{2}{x}\right)\iff \ln(x)+\ln(8)=\ln\left(\tfrac{2}{x}\right)\\&\iff \ln(8x)=\ln\left(\tfrac{2}{x}\right)\iff 8x=\frac{2}{x}\iff 8x^2=2\iff x^2=\frac{1}{4}\\&\iff \left(x-\tfrac{1}{2}\right)\left(x+\tfrac{1}{2}\right)=0\iff x=-\tfrac{1}{2}\notin D_f\ \text{ ou }\ x=\tfrac{1}{2}\in D_f\end{aligned}¤¤<p>¤S=\left\{\tfrac{1}{2}\right\}¤</p>` };
  E.i1 = { id: "i1", t: "1", q: H`<p>On place un capital initial de 200 $ pendant une durée de 3 ans au taux d’intérêt annuel de 2 %. Déterminer la valeur acquise et le montant total des intérêts gagnés au terme des 3 années de placement, dans les 3 cas suivants :</p><ol type="a"><li>les intérêts sont composés annuellement ;</li><li>les intérêts sont composés semestriellement ;</li><li>les intérêts sont composés mensuellement.</li></ol><p>Quelle capitalisation choisir pour ce placement ?</p>`,
    a: H`<p><b>a)</b> ¤P=200¤ $ ; ¤i=¤ taux annuel ¤=0{,}02¤ ; ¤n=¤ nombre d’années ¤=3¤.</p>¤¤S=P(1+i)^n=200(1+0{,}02)^3=200(1{,}02)^3=212{,}24\ \$¤¤<p>Montant total des intérêts : ¤212{,}24-200=12{,}24¤ $.</p>
<p><b>b)</b> ¤P=200¤ $ ; ¤i=\dfrac{0{,}02}{2}=0{,}01¤ ; ¤n=¤ nb d’années ¤\times 2=6¤.</p>¤¤S=200(1+0{,}01)^6=212{,}30\ \$¤¤<p>Montant total des intérêts : ¤212{,}30-200=12{,}30¤ $.</p>
<p><b>c)</b> ¤P=200¤ $ ; ¤i=\dfrac{0{,}02}{12}\approx 0{,}001667¤ ; ¤n=¤ nb d’années ¤\times 12=36¤.</p>¤¤S=200\left(1+\frac{0{,}02}{12}\right)^{36}=212{,}36\ \$¤¤<p>Montant total des intérêts : ¤212{,}36-200=12{,}36¤ $.</p>
<p>Donc la formule la plus rentable est celle par mois (capitalisation mensuelle).</p>` };
  E.i2 = { id: "i2", t: "2", q: H`<p>Une somme de 6 000 $ sera disponible dans 3 ans. Le taux d’intérêt annuel est de 4 %. Déterminer la valeur actuelle de cette somme dans les cas suivants :</p><ol type="a"><li>intérêts composés annuellement ;</li><li>intérêts composés mensuellement.</li></ol><p>Quelle capitalisation choisir ?</p>`,
    a: H`<p>On cherche la valeur actuelle : ¤P=S(1+i)^{-n}¤.</p><p><b>a)</b> ¤S=6000¤ ; ¤i=0{,}04¤ ; ¤n=3¤</p>¤¤P=6000\times(1+0{,}04)^{-3}=5\,333{,}98\ \$¤¤
<p><b>b)</b> ¤S=6000¤ ; ¤i=\dfrac{0{,}04}{12}¤ ; ¤n=12\times 3=36¤</p>¤¤P=6000\times\left(1+\frac{0{,}04}{12}\right)^{-36}=5\,322{,}58\ \$¤¤
<p>La meilleure capitalisation est la b), car il y a moins à investir pour le même résultat.</p>` };
  E.i3 = { id: "i3", t: "3", q: H`<p>On place un capital initial à un taux d’intérêt de 4 % avec des intérêts composés semestriellement. Déterminer le nombre d’années nécessaires pour que le capital initial soit triplé.</p>`,
    a: H`<p>¤i=\dfrac{0{,}04}{2}=0{,}02¤ ; ¤S=3P¤ ; ¤n=¤ nombre de semestres à déterminer.</p>
¤¤\begin{aligned}S=P(1{,}02)^n&\iff 3P=P(1{,}02)^n\\&\iff 3=(1{,}02)^n\\&\iff \ln(3)=n\ln(1{,}02)\\&\iff n=\frac{\ln(3)}{\ln(1{,}02)}\\&\iff n\approx 55{,}48\ \text{semestres}\end{aligned}¤¤<p>En années : ¤n=\dfrac{55{,}48}{2}\approx 27{,}74¤ ans.</p>` };

  /* ===================== SYNTHÈSE ===================== */
  const S = [];
  const lnexp = plot({ x: [-3, 7.5], y: [-3.5, 7.2], grid: true, tx: [1, 2, 3, 4, 5, 6, 7], ty: [1, 2, 3, 4, 5, 6, 7], c: [{ f: x => Math.exp(x), d: [-3, 2.05], k: "p", lab: "y = eˣ", at: [1.4, 6.6], an: "end" }, { f: x => x, k: "b", lab: "y = x", at: [6.2, 6.8], an: "end" }, { f: x => Math.log(x), d: [0.03, 7.5], k: "acc", lab: "y = ln(x)", at: [5.5, 2.3] }], p: [{ x: 0, y: 1, l: "(0 ; 1)", dx: -50, dy: -2 }, { x: 1, y: 0, l: "(1 ; 0)", dx: 4, dy: 16 }], h: 320 });
  S.push({ id: "lnexp", title: "I. Fonction ln(x) et fonction eˣ", html:
    H`<p>La fonction <b>logarithme népérien</b> ¤\ln¤ et la fonction <b>exponentielle</b> ¤x\mapsto e^x¤ (avec ¤e\approx 2{,}718¤) sont deux fonctions « miroirs » : l’une défait ce que fait l’autre. Elles servent à résoudre les équations où l’inconnue est en exposant, et en économie à travailler avec la croissance et les intérêts composés.</p>` + lnexp +
    '<div class="mtwo">' +
    box("def", H`<p><b>¤\ln(x)¤</b></p><ul><li>¤D_f=\,]0\,;+\infty[¤</li><li>¤\ln(x)¤ est continue et dérivable sur ¤]0\,;+\infty[¤</li><li>¤\ln(x)¤ est strictement croissante sur ¤]0\,;+\infty[¤</li><li><i>Range</i> : ¤\ln(]0\,;+\infty[)=\,]-\infty\,;+\infty[¤</li></ul>` + vari(["0", "+∞"], [{ t: "−∞", h: false }, { t: "+∞", h: true }], "ln(x)"), "La fonction ln") +
    box("def", H`<p><b>¤e^x¤</b></p><ul><li>¤D_f=\,]-\infty\,;+\infty[=\mathbb{R}¤</li><li>¤e^x¤ est continue et dérivable sur ¤]-\infty\,;+\infty[¤</li><li>¤e^x¤ est strictement croissante sur ¤]-\infty\,;+\infty[¤</li><li><i>Range</i> : ¤\exp(]-\infty\,;+\infty[)=\,]0\,;+\infty[¤</li></ul>` + vari(["−∞", "+∞"], [{ t: "0", h: false }, { t: "+∞", h: true }], "eˣ"), "La fonction exponentielle") + "</div>" +
    H`<p>Retenez en particulier : on ne peut prendre le logarithme que d’un nombre <b>strictement positif</b>, et une exponentielle est <b>toujours strictement positive</b>.</p>` +
    box("prop", H`<p>Les courbes de ¤\ln(x)¤ et de ¤e^x¤ sont symétriques par rapport à la droite ¤y=x¤, donc ¤e^x¤ et ¤\ln(x)¤ sont des fonctions réciproques.</p>`, "Propriété 1") +
    box("rap", H`<p>¤f¤ et ¤g¤ sont des fonctions réciproques ssi ¤f\circ g(x)=g\circ f(x)=x¤. On a donc :</p>⟦⟦e^{\ln(x)}=x\ \ (x>0)\qquad\text{et}\qquad \ln(e^x)=x⟧⟧`) +
    H`<h3 class="mh3">Propriétés</h3><p>Le logarithme transforme les produits en sommes et les puissances en multiplications ; l’exponentielle fait l’inverse. Pour ¤a>0¤ et ¤b>0¤ :</p>` +
    '<div class="tbl"><table><thead><tr><th>' + H`¤\ln(x)¤` + "</th><th>" + H`¤e^x¤` + "</th></tr></thead><tbody>" +
    [["\\ln(ab)=\\ln(a)+\\ln(b)", "e^{a+b}=e^a\\times e^b"], ["\\ln\\left(\\frac{a}{b}\\right)=\\ln(a)-\\ln(b)", "e^{a-b}=\\frac{e^a}{e^b}"], ["\\ln(a^n)=n\\ln(a)", "e^{-a}=\\frac{1}{e^a}"], ["\\ln\\left(\\frac{1}{a}\\right)=-\\ln(a)", "(e^a)^n=e^{an}"], ["\\ln(e)=1\\ ;\\ \\ln(1)=0", "e^0=1\\ ;\\ e^1=e"]].map((r, k) => "<tr><td>" + (k + 1) + ") " + MATHS.K(r[0]) + "</td><td>" + (k + 1) + ") " + MATHS.K(r[1]) + "</td></tr>").join("") + "</tbody></table></div>" +
    H`<h3 class="mh3">Exercices</h3><p>On utilise ces propriétés pour « développer » un logarithme (le transformer en somme de logarithmes simples) ou pour simplifier une expression.</p>` +
    X(E.p1) + X(E.p2) + X(E.p3) +
    H`<h3 class="mh3">Résoudre une équation avec une exponentielle</h3><p>Pour faire « descendre » l’inconnue de l’exposant, on isole l’exponentielle, puis on applique ¤\ln¤ des deux côtés, en utilisant ¤\ln(e^{A})=A¤.</p>` +
    X(E.e49) + X(E.e51) + X(E.e52) +
    H`<h3 class="mh3">Résoudre une équation avec des logarithmes</h3><p>On commence toujours par le <b>domaine de définition</b> (chaque logarithme doit porter sur une quantité strictement positive). Ensuite, on regroupe les logarithmes avec les propriétés, on applique l’exponentielle des deux côtés (¤e^{\ln(A)}=A¤), on résout, et on ne garde que les solutions qui sont dans le domaine.</p>` +
    X(E.e5) + X(E.e31) });

  S.push({ id: "logb", title: "II. Logarithme à base b", html:
    H`<p>Le logarithme népérien est le logarithme de base ¤e¤. On peut définir un logarithme dans n’importe quelle base ¤b¤ (positive et différente de 1) : par exemple, ¤\log_{10}(1000)=3¤ car ¤10^3=1000¤, et ¤\log_2(8)=3¤ car ¤2^3=8¤.</p>` +
    box("def", H`⟦⟦\log_b(x)=\frac{\ln(x)}{\ln(b)}⟧⟧<p>avec ¤b>0¤ et ¤b\neq 1¤.</p>`) +
    H`<ul><li>Si ¤\ln(b)>0 \iff b>1¤, alors ¤\log_b(x)¤ est strictement croissante.</li><li>Si ¤\ln(b)<0 \iff 0<b<1¤, alors ¤\log_b(x)¤ est strictement décroissante.</li></ul>` +
    '<div class="mtwo"><div><p><b>' + H`¤b>1¤` + "</b></p>" + vari(["0", "+∞"], [{ t: "−∞", h: false }, { t: "+∞", h: true }], "log_b(x)") + "</div><div><p><b>" + H`¤0<b<1¤` + "</b></p>" + vari(["0", "+∞"], [{ t: "+∞", h: true }, { t: "−∞", h: false }], "log_b(x)") + "</div></div>" +
    box("not", H`<ul><li>⟦\log_e(x)=\ln(x)⟧</li><li>⟦\log_{10}(x)=\log(x)⟧</li></ul>`, "Notations") +
    H`<p>La fonction réciproque de ¤\log_e(x)=\ln(x)¤ est ¤e^x¤. De même, la fonction réciproque de ¤\log_b(x)¤ est ¤b^x¤.</p>` +
    box("ret", H`<p>Relation entre ¤b^x¤ et ¤e^x¤ :</p>⟦⟦b^x=e^{x\ln(b)}⟧⟧`) +
    H`<p>Pour résoudre une équation avec ¤\log_b¤, on remplace chaque ¤\log_b¤ par ¤\dfrac{\ln}{\ln(b)}¤ et on se ramène aux méthodes de la partie I. Si la base contient l’inconnue (¤\log_x¤), il faut ajouter la condition ¤x>0¤ et ¤x\neq 1¤.</p>` +
    X(E.e29) + X(E.e43) + X(E.e4) });

  S.push({ id: "cobb", title: "III. Les fonctions de production Cobb-Douglas", html:
    H`<p>Une fonction de production indique la quantité produite ¤Y¤ par une entreprise (ou un pays) en fonction des facteurs de production utilisés : le capital ¤K¤ (machines, bâtiments…) et le travail ¤L¤ (heures de travail, salariés).</p>` +
    box("def", H`⟦⟦Y(K,L)=A\,K^{\alpha}L^{\beta}⟧⟧<ul><li>¤K¤ : capital ; ¤L¤ : travail ;</li><li>¤Y(K,L)¤ est une fonction de production ;</li><li>¤\alpha¤ et ¤\beta¤ : élasticités de production du capital et du travail ;</li><li>¤A¤ est une constante.</li></ul>`, "Fonction de production Cobb-Douglas") +
    H`<p><b>Explication de ¤\alpha¤ et de ¤\beta¤.</b> Si ¤L¤ est constant, quand ¤K¤ augmente de 1 %, alors la production ¤Y¤ augmente de ¤\alpha¤ %. Si ¤K¤ est constant, quand ¤L¤ augmente de 1 %, alors la production ¤Y¤ augmente de ¤\beta¤ %.</p>
<p><b>Linéarisation.</b> En prenant le logarithme, on transforme le produit en une somme : l’expression devient « linéaire » en ¤\ln(K)¤ et ¤\ln(L)¤, ce qui la rend beaucoup plus simple à étudier.</p>
¤¤\begin{aligned}Y&=AK^{\alpha}L^{\beta}\\ \ln(Y)&=\ln(AK^{\alpha}L^{\beta})\\ \ln(Y)&=\ln(A)+\ln(K^{\alpha})+\ln(L^{\beta})\end{aligned}¤¤` +
    box("ret", H`⟦⟦\ln(Y)=\ln(A)+\alpha\ln(K)+\beta\ln(L)⟧⟧`) });

  S.push({ id: "taux", title: "IV. Taux d’intérêt", html:
    H`<p>Quand on place une somme à intérêts <b>composés</b>, les intérêts de chaque période s’ajoutent au capital et rapportent à leur tour des intérêts : à chaque période, le capital est multiplié par ¤(1+i)¤.</p><p>On place une somme ¤P¤ sur ¤n¤ périodes avec un taux périodique ¤i¤. La valeur acquise au cours de ces ¤n¤ périodes est :</p>` +
    box("def", H`⟦⟦S=P(1+i)^n\qquad\qquad P=S(1+i)^{-n}⟧⟧<ul><li>¤S¤ : valeur acquise ;</li><li>¤P¤ : valeur actuelle ;</li><li>¤n¤ : nombre de périodes ;</li><li>¤i¤ : taux périodique.</li></ul>`, "Intérêts composés") +
    H`<p>Le taux annoncé est en général un taux <b>annuel</b> ; il faut le convertir dans la période de capitalisation, et compter ¤n¤ dans la même unité :</p>` +
    box("ret", H`⟦⟦\text{Taux périodique}=\frac{\text{taux annuel}}{\text{nombre de périodes par an}}⟧⟧<div class="mtwo"><div>⟦⟦\text{Taux semestriel}=\frac{\text{taux annuel}}{2}⟧⟧⟦⟦\text{Taux trimestriel}=\frac{\text{taux annuel}}{4}⟧⟧</div><div>⟦⟦\text{Taux mensuel}=\frac{\text{taux annuel}}{12}⟧⟧⟦⟦\text{Taux journalier}=\frac{\text{taux annuel}}{365}⟧⟧</div></div>`) +
    H`<p>Plus la capitalisation est fréquente (mensuelle plutôt qu’annuelle), plus la valeur acquise est grande. Pour trouver une <b>durée</b>, l’inconnue ¤n¤ est en exposant : on utilise le logarithme.</p>` +
    X(E.i1) + X(E.i2) + X(E.i3) });

  const parts = [
    { t: "I. Fonction ln(x) et fonction eˣ", ex: [E.p1, E.p2, E.p3, E.e49, E.e51, E.e52, E.e5, E.e31] },
    { t: "II. Logarithme à base b", ex: [E.e29, E.e43, E.e4] },
    { t: "IV. Taux d’intérêt", ex: [E.i1, E.i2, E.i3] }
  ];

  /* ===================== FLASHCARDS ===================== */
  const flashcards = [
    { tag: "ln", q: "Domaine, variations et <i>range</i> de ¤\\ln(x)¤ ?", a: "¤D=\\,]0\\,;+\\infty[¤, continue, strictement croissante, <i>range</i> ¤\\mathbb{R}¤." },
    { tag: "exp", q: "Domaine, variations et <i>range</i> de ¤e^x¤ ?", a: "¤D=\\mathbb{R}¤, continue, strictement croissante, <i>range</i> ¤]0\\,;+\\infty[¤ (toujours ¤>0¤)." },
    { tag: "ln / exp", q: "Lien entre ¤\\ln¤ et ¤e^x¤ ?", a: "Fonctions réciproques (courbes symétriques par rapport à ¤y=x¤) : ¤e^{\\ln(x)}=x¤ (¤x>0¤) et ¤\\ln(e^x)=x¤." },
    { tag: "Propriétés", q: "¤\\ln(ab)¤, ¤\\ln\\left(\\frac{a}{b}\\right)¤, ¤\\ln(a^n)¤, ¤\\ln\\left(\\frac{1}{a}\\right)¤ ?", a: "¤\\ln(a)+\\ln(b)¤ ; ¤\\ln(a)-\\ln(b)¤ ; ¤n\\ln(a)¤ ; ¤-\\ln(a)¤." },
    { tag: "Propriétés", q: "¤e^{a+b}¤, ¤e^{a-b}¤, ¤e^{-a}¤, ¤(e^a)^n¤ ?", a: "¤e^a e^b¤ ; ¤\\dfrac{e^a}{e^b}¤ ; ¤\\dfrac{1}{e^a}¤ ; ¤e^{an}¤." },
    { tag: "Valeurs", q: "¤\\ln(1)¤, ¤\\ln(e)¤, ¤e^0¤, ¤e^1¤ ?", a: "¤0¤ ; ¤1¤ ; ¤1¤ ; ¤e\\approx 2{,}718¤." },
    { tag: "Équations", q: "Résoudre ¤e^{u(x)}=k¤ (¤k>0¤) ?", a: "¤u(x)=\\ln(k)¤ (on applique ¤\\ln¤ des deux côtés)." },
    { tag: "Équations", q: "Méthode pour une équation avec des ¤\\ln¤ ?", a: "Domaine (arguments ¤>0¤), regrouper avec les propriétés, appliquer ¤e^{\\ldots}¤, résoudre, ne garder que les solutions du domaine." },
    { tag: "Base b", q: "Définition de ¤\\log_b(x)¤ ?", a: "¤\\log_b(x)=\\dfrac{\\ln(x)}{\\ln(b)}¤ avec ¤b>0¤, ¤b\\neq 1¤." },
    { tag: "Base b", q: "Sens de variation de ¤\\log_b¤ ?", a: "Strictement croissante si ¤b>1¤, strictement décroissante si ¤0<b<1¤." },
    { tag: "Base b", q: "Notations ¤\\log_e¤ et ¤\\log_{10}¤ ? Réciproque de ¤\\log_b¤ ?", a: "¤\\log_e=\\ln¤ ; ¤\\log_{10}=\\log¤. La réciproque de ¤\\log_b(x)¤ est ¤b^x¤." },
    { tag: "Base b", q: "Relation entre ¤b^x¤ et ¤e^x¤ ?", a: "¤b^x=e^{x\\ln(b)}¤" },
    { tag: "Cobb-Douglas", q: "Forme d’une fonction de production Cobb-Douglas ?", a: "¤Y(K,L)=AK^{\\alpha}L^{\\beta}¤ : ¤K¤ capital, ¤L¤ travail, ¤A¤ constante, ¤\\alpha¤, ¤\\beta¤ élasticités." },
    { tag: "Cobb-Douglas", q: "Interprétation de ¤\\alpha¤ ?", a: "À ¤L¤ constant, si ¤K¤ augmente de 1 %, la production augmente de ¤\\alpha¤ %." },
    { tag: "Cobb-Douglas", q: "Linéarisation de ¤Y=AK^{\\alpha}L^{\\beta}¤ ?", a: "¤\\ln(Y)=\\ln(A)+\\alpha\\ln(K)+\\beta\\ln(L)¤" },
    { tag: "Intérêts", q: "Valeur acquise et valeur actuelle (intérêts composés) ?", a: "¤S=P(1+i)^n¤ ; ¤P=S(1+i)^{-n}¤ (¤i¤ taux périodique, ¤n¤ nombre de périodes)." },
    { tag: "Intérêts", q: "Taux périodique ?", a: "Taux annuel ÷ nombre de périodes par an : /2 semestriel, /4 trimestriel, /12 mensuel, /365 journalier." },
    { tag: "Intérêts", q: "Comment trouver une durée ¤n¤ ?", a: "¤\\dfrac{S}{P}=(1+i)^n \\iff n=\\dfrac{\\ln(S/P)}{\\ln(1+i)}¤ (en périodes, à reconvertir en années)." }
  ];

  /* ===================== FICHE DE RÉVISION ===================== */
  const ess = {
    idea: "¤\\ln¤ et ¤e^x¤ sont <b>réciproques</b> : on les utilise pour faire « descendre » une inconnue d’un exposant ou pour se débarrasser d’un logarithme. Le logarithme en <b>base b</b> se ramène à ¤\\ln¤, la <b>Cobb-Douglas</b> se linéarise avec ¤\\ln¤, et les <b>intérêts composés</b> suivent ¤S=P(1+i)^n¤.",
    blocks: [
      { k: "form", t: "ln et exp", items: [["¤\\ln¤", "¤D=\\,]0;+\\infty[¤, croissante, <i>range</i> ¤\\mathbb{R}¤"], ["¤e^x¤", "¤D=\\mathbb{R}¤, croissante, <i>range</i> ¤]0;+\\infty[¤"], ["Réciproques", "¤e^{\\ln x}=x¤ (¤x>0¤), ¤\\ln(e^x)=x¤"], ["Valeurs", "¤\\ln 1=0¤, ¤\\ln e=1¤, ¤e^0=1¤"]] },
      { k: "form", t: "Propriétés", items: [["¤\\ln(ab)¤", "¤\\ln a+\\ln b¤"], ["¤\\ln\\frac{a}{b}¤", "¤\\ln a-\\ln b¤"], ["¤\\ln a^n¤", "¤n\\ln a¤ ; ¤\\ln\\frac{1}{a}=-\\ln a¤"], ["¤e^{a+b}¤", "¤e^ae^b¤ ; ¤e^{a-b}=\\frac{e^a}{e^b}¤"], ["¤e^{-a}¤", "¤\\frac{1}{e^a}¤ ; ¤(e^a)^n=e^{an}¤"]] },
      { k: "mem", t: "Schéma : ¤\\ln¤ et ¤e^x¤ symétriques par rapport à ¤y=x¤", items: [plot({ x: [-3, 6], y: [-3, 6], c: [{ f: x => Math.exp(x), d: [-3, 1.8], k: "p", lab: "eˣ", at: [1.6, 5.4], an: "end" }, { f: x => x, k: "old", lab: "y = x", at: [5.6, 5.0], an: "end" }, { f: x => Math.log(x), d: [0.05, 6], k: "acc", lab: "ln x", at: [4.8, 2.1] }], p: [{ x: 0, y: 1 }, { x: 1, y: 0 }], h: 220, w: 300 })] },
      { k: "form", t: "Équations", items: [["¤e^{u}=k¤", "¤u=\\ln k¤ (¤k>0¤)"], ["¤\\ln u=\\ln v¤", "¤u=v¤, avec ¤u>0¤ et ¤v>0¤"], ["¤\\ln u=k¤", "¤u=e^k¤"], ["Toujours", "domaine d’abord, vérifier les solutions"]] },
      { k: "form", t: "Logarithme base ¤b¤", items: [["Définition", "¤\\log_b x=\\frac{\\ln x}{\\ln b}¤, ¤b>0¤, ¤b\\neq 1¤"], ["Variations", "croissante si ¤b>1¤, décroissante si ¤0<b<1¤"], ["Notations", "¤\\log_e=\\ln¤, ¤\\log_{10}=\\log¤"], ["Réciproque", "¤b^x=e^{x\\ln b}¤"]] },
      { k: "form", t: "Cobb-Douglas", items: [["Forme", "¤Y=AK^{\\alpha}L^{\\beta}¤"], ["¤\\alpha¤, ¤\\beta¤", "+1 % de ¤K¤ (ou ¤L¤) ⟹ +¤\\alpha¤ % (ou ¤\\beta¤ %) de ¤Y¤"], ["Linéarisation", "¤\\ln Y=\\ln A+\\alpha\\ln K+\\beta\\ln L¤"]] },
      { k: "form", t: "Intérêts composés", items: [["Valeur acquise", "¤S=P(1+i)^n¤"], ["Valeur actuelle", "¤P=S(1+i)^{-n}¤"], ["Taux périodique", "annuel ÷ 2, 4, 12 ou 365"], ["Durée", "¤n=\\frac{\\ln(S/P)}{\\ln(1+i)}¤"]] }
    ]
  };

  /* ===================== ÉVALUATIONS ===================== */
  const T = "MÉTHODES QUANTITATIVES ET MATHÉMATIQUES";
  const cover = (d, b) => ["<b>Durée</b> : " + d, "<b>Calculatrice</b> : non programmable autorisée", "<b>Documents</b> : aucun", "<b>Barème</b> : sur " + b + " points"];
  const ev0 = { id: "mev-3-0", title: T, sub: "Évaluation éclair n° 0 · Chapitre 3 : logarithme et exponentielle", cover: cover("15 minutes", 10),
    intro: "Petite évaluation de 15 minutes sur les bases du chapitre 3. Réponds sous chaque question, puis ouvre la correction à droite.",
    ex: [{ h: "QUESTIONS RAPIDES", pts: "10 points", items: [
      { q: H`<p>1. Simplifier ¤\ln(e^{4x})¤ et ¤e^{\ln 5}¤.</p>`, pt: "1,5 pt", z: .2, c: H`<p>¤\ln(e^{4x})=4x¤ ; ¤e^{\ln 5}=5¤.</p>` },
      { q: H`<p>2. Écrire ¤\ln\left(\dfrac{x^2y}{z}\right)¤ en fonction de ¤\ln x¤, ¤\ln y¤, ¤\ln z¤.</p>`, pt: "2 pts", z: .25, c: H`<p>¤2\ln x+\ln y-\ln z¤</p>` },
      { q: H`<p>3. Résoudre ¤e^{3x}=12¤.</p>`, pt: "2 pts", z: .25, c: H`<p>¤3x=\ln 12 \iff x=\dfrac{\ln 12}{3}\approx 0{,}828¤.</p>` },
      { q: H`<p>4. Résoudre ¤\log_2(x)=5¤.</p>`, pt: "1,5 pt", z: .2, c: H`<p>¤D=\,]0;+\infty[¤ ; ¤\ln x=5\ln 2=\ln 2^5¤ donc ¤x=32¤.</p>` },
      { q: H`<p>5. On place 1 000 $ à 3 % par an, intérêts composés annuellement, pendant 4 ans. Valeur acquise ?</p>`, pt: "3 pts", z: .3, c: H`<p>¤S=1000(1{,}03)^4\approx 1\,125{,}51¤ $.</p>` }] }] };
  const ev1 = { id: "mev-3-1", title: T, sub: "Évaluation d’entraînement n° 1 · Chapitre 3 : logarithme et exponentielle", cover: cover("1 h 30", 20),
    intro: "Sujet d’entraînement sur le chapitre 3 uniquement. Écris sous chaque question, puis ouvre la correction : elle s’affiche à droite de ta copie.",
    ex: [
      { h: "EXERCICE 1. PROPRIÉTÉS", pts: "4 points", items: [
        { q: H`<p>a. Écrire ¤\ln\left(\dfrac{\sqrt{x}\,y^3}{z^2}\right)¤ en fonction de ¤\ln x¤, ¤\ln y¤, ¤\ln z¤.</p>`, pt: "1,5 pt", z: .3, c: H`<p>¤\dfrac{1}{2}\ln x+3\ln y-2\ln z¤</p>` },
        { q: H`<p>b. Simplifier ¤2\ln 3+\ln 5-\ln 9¤, puis ¤e^{2\ln 3}¤ et ¤\ln\left(\dfrac{1}{e^2}\right)¤.</p>`, pt: "2,5 pts", z: .35, c: H`<p>¤\ln 9+\ln 5-\ln 9=\ln 5¤ ; ¤e^{2\ln 3}=e^{\ln 9}=9¤ ; ¤\ln(e^{-2})=-2¤.</p>` }] },
      { h: "EXERCICE 2. ÉQUATIONS EXPONENTIELLES", pts: "5 points", items: [
        { q: H`<p>a. ¤e^{2x+1}=5¤</p>`, pt: "1,5 pt", z: .25, c: H`<p>¤2x+1=\ln 5 \iff x=\dfrac{\ln 5-1}{2}\approx 0{,}305¤</p>` },
        { q: H`<p>b. ¤3e^{x}-2=10¤</p>`, pt: "1,5 pt", z: .25, c: H`<p>¤e^x=4 \iff x=\ln 4\approx 1{,}386¤</p>` },
        { q: H`<p>c. ¤e^{2x}-5e^{x}+6=0¤ (poser ¤X=e^x¤)</p>`, pt: "2 pts", z: .4, c: H`<p>¤X^2-5X+6=0¤ : ¤\Delta=1¤, ¤X=2¤ ou ¤X=3¤ (tous deux ¤>0¤).</p><p>¤e^x=2 \iff x=\ln 2¤ ; ¤e^x=3 \iff x=\ln 3¤. ¤S=\{\ln 2\,;\ln 3\}¤</p>` }] },
      { h: "EXERCICE 3. ÉQUATIONS LOGARITHMIQUES", pts: "5 points", items: [
        { q: H`<p>a. ¤\ln(x-1)+\ln(x+1)=\ln 8¤</p>`, pt: "2 pts", z: .4, c: H`<p>¤D_f=\,]1\,;+\infty[¤. ¤\ln\big((x-1)(x+1)\big)=\ln 8 \iff x^2-1=8 \iff x=3¤ ou ¤x=-3\notin D_f¤. ¤S=\{3\}¤</p>` },
        { q: H`<p>b. ¤\ln(2x+3)=\ln(x^2)¤</p>`, pt: "2 pts", z: .4, c: H`<p>¤D_f¤ : ¤x>-\tfrac{3}{2}¤ et ¤x\neq 0¤. ¤2x+3=x^2 \iff x^2-2x-3=0¤ : ¤\Delta=16¤, ¤x=3¤ ou ¤x=-1¤, tous deux dans ¤D_f¤. ¤S=\{-1\,;3\}¤</p>` },
        { q: H`<p>c. ¤\log_3(x)=4¤</p>`, pt: "1 pt", z: .2, c: H`<p>¤x=3^4=81¤</p>` }] },
      { h: "EXERCICE 4. COBB-DOUGLAS", pts: "2 points", intro: H`<p>Une entreprise a pour fonction de production ¤Y=5K^{0,4}L^{0,6}¤.</p>`, items: [
        { q: H`<p>Linéariser cette fonction et interpréter le coefficient 0,4.</p>`, pt: "2 pts", z: .35, c: H`<p>¤\ln Y=\ln 5+0{,}4\ln K+0{,}6\ln L¤.</p><p>À travail constant, si le capital augmente de 1 %, la production augmente de 0,4 %.</p>` }] },
      { h: "EXERCICE 5. INTÉRÊTS COMPOSÉS", pts: "4 points", items: [
        { q: H`<p>a. On place 5 000 $ à 6 % par an, intérêts composés trimestriellement, pendant 5 ans. Valeur acquise ?</p>`, pt: "1,5 pt", z: .3, c: H`<p>¤i=\dfrac{0{,}06}{4}=0{,}015¤, ¤n=20¤ : ¤S=5000(1{,}015)^{20}\approx 6\,734{,}28¤ $.</p>` },
        { q: H`<p>b. Valeur actuelle de 10 000 $ disponibles dans 4 ans, à 5 % par an composé annuellement ?</p>`, pt: "1,5 pt", z: .3, c: H`<p>¤P=10000(1{,}05)^{-4}\approx 8\,227{,}02¤ $.</p>` },
        { q: H`<p>c. Combien de temps pour doubler un capital à 6 % par an, intérêts composés mensuellement ?</p>`, pt: "1 pt", z: .3, c: H`<p>¤i=0{,}005¤ : ¤2=(1{,}005)^n \iff n=\dfrac{\ln 2}{\ln 1{,}005}\approx 138{,}98¤ mois, soit environ 11,6 ans.</p>` }] }
    ] };
  const ev2 = { id: "mev-3-2", title: T, sub: "Évaluation d’entraînement n° 2 · Chapitre 3 : logarithme et exponentielle", cover: cover("1 h 30", 20),
    intro: "Deuxième sujet d’entraînement sur le chapitre 3. Écris sous chaque question, puis ouvre la correction à droite.",
    ex: [
      { h: "EXERCICE 1. PROPRIÉTÉS ET BASE b", pts: "4 points", items: [
        { q: H`<p>a. Écrire ¤\ln\left(\dfrac{(x+1)^4}{\sqrt{x-2}}\right)¤ à l’aide de ¤\ln(x+1)¤ et ¤\ln(x-2)¤.</p>`, pt: "1,5 pt", z: .3, c: H`<p>¤4\ln(x+1)-\dfrac{1}{2}\ln(x-2)¤</p>` },
        { q: H`<p>b. Simplifier ¤e^{\ln x+\ln 2}¤ (¤x>0¤).</p>`, pt: "1 pt", z: .2, c: H`<p>¤e^{\ln(2x)}=2x¤</p>` },
        { q: H`<p>c. Calculer ¤\log_2(32)¤, ¤\log(1000)¤ et ¤\log_5\left(\dfrac{1}{25}\right)¤.</p>`, pt: "1,5 pt", z: .25, c: H`<p>¤5¤ ; ¤3¤ ; ¤-2¤</p>` }] },
      { h: "EXERCICE 2. ÉQUATIONS EXPONENTIELLES", pts: "5 points", items: [
        { q: H`<p>a. ¤e^{-0{,}5x}=0{,}2¤</p>`, pt: "1,5 pt", z: .25, c: H`<p>¤-0{,}5x=\ln 0{,}2 \iff x=-2\ln 0{,}2=2\ln 5\approx 3{,}219¤</p>` },
        { q: H`<p>b. ¤2^{x}=10¤</p>`, pt: "1,5 pt", z: .25, c: H`<p>¤x\ln 2=\ln 10 \iff x=\dfrac{\ln 10}{\ln 2}\approx 3{,}32¤</p>` },
        { q: H`<p>c. ¤4e^{3x-1}+2=10¤</p>`, pt: "2 pts", z: .3, c: H`<p>¤e^{3x-1}=2 \iff 3x-1=\ln 2 \iff x=\dfrac{\ln 2+1}{3}\approx 0{,}564¤</p>` }] },
      { h: "EXERCICE 3. ÉQUATIONS LOGARITHMIQUES", pts: "5 points", items: [
        { q: H`<p>a. ¤\ln(x)+\ln(x-3)=\ln(10)¤</p>`, pt: "2 pts", z: .4, c: H`<p>¤D_f=\,]3\,;+\infty[¤. ¤x(x-3)=10 \iff x^2-3x-10=0¤ : ¤x=5¤ ou ¤x=-2\notin D_f¤. ¤S=\{5\}¤</p>` },
        { q: H`<p>b. ¤\log_x(6-x)=2¤</p>`, pt: "2 pts", z: .4, c: H`<p>¤D_f=\,]0\,;1[\,\cup\,]1\,;6[¤. ¤\ln(6-x)=\ln(x^2) \iff x^2+x-6=0¤ : ¤x=2¤ ou ¤x=-3\notin D_f¤. ¤S=\{2\}¤</p>` },
        { q: H`<p>c. ¤\ln(x+2)-\ln(x)=1¤</p>`, pt: "1 pt", z: .3, c: H`<p>¤D_f=\,]0\,;+\infty[¤. ¤\dfrac{x+2}{x}=e \iff x+2=ex \iff x=\dfrac{2}{e-1}\approx 1{,}164¤</p>` }] },
      { h: "EXERCICE 4. COBB-DOUGLAS", pts: "2 points", intro: H`<p>¤Y=10K^{0,3}L^{0,7}¤.</p>`, items: [
        { q: H`<p>Linéariser ¤Y¤. Si le capital augmente de 2 % à travail constant, de combien augmente environ la production ?</p>`, pt: "2 pts", z: .35, c: H`<p>¤\ln Y=\ln 10+0{,}3\ln K+0{,}7\ln L¤. Environ ¤0{,}3\times 2=0{,}6¤ %.</p>` }] },
      { h: "EXERCICE 5. INTÉRÊTS", pts: "4 points", items: [
        { q: H`<p>a. 8 000 $ placés à 2,4 % par an, intérêts composés mensuellement, pendant 3 ans. Valeur acquise ?</p>`, pt: "1,5 pt", z: .3, c: H`<p>¤i=0{,}002¤, ¤n=36¤ : ¤S=8000(1{,}002)^{36}\approx 8\,596{,}62¤ $.</p>` },
        { q: H`<p>b. Sur un an, vaut-il mieux 4 % composés annuellement ou 3,9 % composés mensuellement ?</p>`, pt: "1,5 pt", z: .3, c: H`<p>¤1{,}04¤ contre ¤\left(1+\dfrac{0{,}039}{12}\right)^{12}\approx 1{,}0397¤ : le placement à 4 % annuel rapporte (un peu) plus.</p>` },
        { q: H`<p>c. Combien de semestres pour passer de 2 000 $ à 3 000 $ à 5 % par an, intérêts composés semestriellement ?</p>`, pt: "1 pt", z: .3, c: H`<p>¤i=0{,}025¤ : ¤1{,}5=(1{,}025)^n \iff n=\dfrac{\ln 1{,}5}{\ln 1{,}025}\approx 16{,}4¤, soit 17 semestres (8,5 ans).</p>` }] }
    ] };

  return { fid: "maths-ch3", label: "Chapitre 3", title: "Logarithme et exponentielle", sections: S, parts, flashcards, ess, quick: ev0, evals: [ev1, ev2] };
};
