/* Maths · Chapitre 1 : les fonctions (cours complet, exercices, flashcards, fiche, évaluations) */
MATHS.ch["maths-1"] = function () {
  const { H, box, exemple, exoHTML: X, plot, venn, signs, vari } = MATHS;
  const sq = Math.sqrt;

  /* ===================== EXERCICES (une seule définition, utilisée dans la synthèse et l'onglet Exercices) ===================== */
  const E = {};
  E.d5 = { id: "d5", t: "5 p. 106", q: H`<p>Déterminer le domaine de définition de ¤f(x)=\dfrac{6}{x-1}¤.</p>`,
    a: H`<p>¤x-1=0 \iff x=1¤</p><p>¤D_f=\mathbb{R}\setminus\{1\}=\,]-\infty\,;1[\,\cup\,]1\,;+\infty[¤</p>` };
  E.d7 = { id: "d7", t: "7 p. 106", q: H`<p>Déterminer le domaine de définition de ¤f(x)=\sqrt{\dfrac{x-2}{x+1}}¤.</p>`,
    a: H`<p>¤x-2\geq 0 \iff x\geq 2¤<br>¤x+1\geq 0 \iff x\geq -1¤<br>¤x+1\neq 0 \iff x\neq -1¤</p>` +
      signs(["−∞", "−1", "2", "+∞"], [["¤x-2¤", ["−", "", "−", "0", "+"]], ["¤x+1¤", ["−", "0", "+", "", "+"]], ["=¤\\dfrac{x-2}{x+1}¤", ["+", "||", "−", "0", "+"]]]) +
      H`<p>¤x\in\,]-\infty\,;-1[\,\cup\,[2\,;+\infty[¤</p><p>¤D_f=\,]-\infty\,;-1[\,\cup\,[2\,;+\infty[¤</p>` };
  E.d12 = { id: "d12", t: "12 p. 106", q: H`<p>Déterminer le domaine de définition de ¤g(x)=\sqrt{2-3x}¤.</p>`,
    a: H`<p>¤2-3x\geq 0 \iff 2\geq 3x \iff x\leq \tfrac{2}{3}¤</p><p>¤D_g=\,]-\infty\,;\tfrac{2}{3}]¤</p>` };
  E.d14 = { id: "d14", t: "14 p. 106", q: H`<p>Déterminer le domaine de définition de ¤f(x)=\dfrac{x+5}{x^2+x-6}¤.</p>`,
    a: H`<p>¤x+5¤ : pas de condition.<br>¤x^2+x-6\neq 0¤ ?</p><p>¤x^2+x-6=0¤ : ¤\Delta=1+24=25¤</p>
<p>¤x_1=\dfrac{-1-5}{2}=\dfrac{-6}{2}=-3¤ &nbsp;&nbsp; ¤x_2=\dfrac{-1+5}{2}=\dfrac{4}{2}=2¤</p><p>¤(x-2)(x+3)=0¤</p><p>¤D_f=\mathbb{R}\setminus\{-3\,;2\}¤</p>` };
  E.dsup = { id: "dsup", kind: "Exercice supplémentaire", t: "", q: H`<p>Déterminer le domaine de définition de ¤f(x)=\sqrt{\dfrac{x+5}{x^2+x-6}}¤.</p>`,
    a: H`<p>Il faut ¤\dfrac{x+5}{x^2+x-6}\geq 0¤ (et ¤x^2+x-6\neq 0¤).</p><p>¤x+5\geq 0 \iff x\geq -5¤</p><p>¤x^2+x-6¤ : ¤\Delta=1-4\times(-6)=25¤, racines ¤-3¤ et ¤2¤.</p>` +
      signs(["−∞", "−3", "2", "+∞"], [["¤x^2+x-6¤", ["+", "0", "−", "0", "+"]]]) +
      signs(["−∞", "−5", "−3", "2", "+∞"], [["¤x+5¤", ["−", "0", "+", "", "+", "", "+"]], ["¤x^2+x-6¤", ["+", "", "+", "0", "−", "0", "+"]], ["=¤\\dfrac{x+5}{x^2+x-6}¤", ["−", "0", "+", "||", "−", "||", "+"]]]) +
      H`<p>¤D_f=[-5\,;-3[\,\cup\,]2\,;+\infty[¤</p>` };
  E.eg1 = { id: "eg1", t: "1 p. 106", q: H`<p>Les fonctions ¤f(x)=\sqrt{x^2}¤ et ¤g(x)=x¤ sont-elles égales ?</p>`,
    a: H`<p>¤D_f=\mathbb{R}¤ &nbsp;&nbsp; ¤D_g=\mathbb{R}¤</p><p>¤f(-2)=2¤ et ¤g(-2)=-2¤, donc ¤f(-2)\neq g(-2)¤.</p><p>Donc ¤f¤ n’est pas égale à ¤g¤.</p>` };
  E.eg2 = { id: "eg2", t: "2 p. 106", q: H`<p>Les fonctions ¤f(x)=\left(\sqrt{x+3}\right)^2¤ et ¤g(x)=x+3¤ sont-elles égales ?</p>`,
    a: H`<ul><li>¤x+3\geq 0 \iff x\geq -3¤ : ¤D_f=[-3\,;+\infty[¤</li><li>¤D_g=\mathbb{R}¤</li></ul><p>¤D_g\neq D_f¤ donc ¤f¤ n’est pas égale à ¤g¤.</p>` };
  E.abs = { id: "abs", t: "", q: H`<p>Représenter ¤f(x)=|2x-3|¤.</p>`,
    a: H`<p>¤f(0)=|-3|=3¤<br>¤f(1)=|-1|=1¤<br>¤f(-1)=|-5|=5¤</p>
<p>¤f(x)=|2x-3|=2x-3¤ si ¤2x-3\geq 0 \iff x\geq \tfrac{3}{2}¤</p>
<p>¤f(x)=|2x-3|=-(2x-3)=-2x+3¤ si ¤2x-3<0 \iff x<\tfrac{3}{2}¤</p>
¤¤f(x)=\begin{cases}2x-3 & \text{si } x\geq \tfrac{3}{2}\\ -2x+3 & \text{si } x<\tfrac{3}{2}\end{cases}¤¤
<div class="mtwo"><div class="msig"><table><tr><th class="l">¤x¤</th><th>¤\tfrac{3}{2}¤</th><th>2</th></tr><tr><td class="l">¤2x-3¤</td><td>0</td><td>1</td></tr></table></div>
<div class="msig"><table><tr><th class="l">¤x¤</th><th>¤\tfrac{3}{2}¤</th><th>−2</th><th>0</th></tr><tr><td class="l">¤-2x+3¤</td><td>0</td><td>7</td><td>3</td></tr></table></div></div>` +
      plot({ x: [-4.5, 4.5], y: [-0.8, 7.5], grid: true, tx: [-4, -3, -2, -1, 1, 2, 3, 4], ty: [1, 2, 3, 4, 5, 6, 7], c: [{ f: x => Math.abs(2 * x - 3), k: "acc", lab: "f(x) = |2x − 3|", at: [2.6, 6.6] }], p: [{ x: 1.5, y: 0, l: "3/2", dy: 16, an: "middle" }, { x: 0, y: 3 }, { x: 2, y: 1 }], h: 300 }) };
  E.c1 = { id: "c1", t: "1 p. 116 (combinaisons)", q: H`<p>Soient ¤f(x)=x+3¤ et ¤g(x)=x+5¤. Déterminer ¤f+g¤, ¤f-g¤, ¤fg¤, ¤\dfrac{f}{g}¤ et ¤2f+3g¤, ainsi que leur domaine de définition.</p>`,
    a: H`<p>¤f(x)=x+3¤ : ¤D_f=\mathbb{R}¤ &nbsp;&nbsp; ¤g(x)=x+5¤ : ¤D_g=\mathbb{R}¤</p>
<p>¤(f+g)(x)=2x+8¤ &nbsp;&nbsp; ¤D_{f+g}=\mathbb{R}¤</p>
<p>¤(f-g)(x)=-2¤ &nbsp;&nbsp; ¤D_{f-g}=\mathbb{R}¤</p>
¤¤(fg)(x)=(x+3)(x+5)=x^2+5x+3x+15=x^2+8x+15 \qquad D_{fg}=\mathbb{R}¤¤
¤¤\left(\frac{f}{g}\right)(x)=\frac{x+3}{x+5}\qquad D_{\frac{f}{g}}=\mathbb{R}\setminus\{-5\}¤¤
¤¤(2f+3g)(x)=2(x+3)+3(x+5)=2x+6+3x+15=5x+21\qquad D_{2f+3g}=\mathbb{R}¤¤` };
  E.c1b = { id: "c1b", t: "1 p. 116 (composée)", q: H`<p>Soient ¤f(x)=x+3¤ et ¤g(x)=x+5¤. Déterminer ¤f\circ g¤ et ¤g\circ f¤.</p>`,
    a: H`<p>¤(f\circ g)(x)=f(x+5)=x+5+3=x+8¤ &nbsp;&nbsp; ¤D_{f\circ g}=\mathbb{R}¤</p><p>¤(g\circ f)(x)=g(x+3)=x+3+5=x+8¤ &nbsp;&nbsp; ¤D_{g\circ f}=\mathbb{R}¤</p>` };
  E.c3 = { id: "c3", t: "3 p. 116", q: H`<p>Soient ¤f(x)=x^2-1¤ et ¤g(x)=x^2+x¤. Déterminer ¤f\circ g¤ et ¤g\circ f¤.</p>`,
    a: H`¤¤\begin{aligned}(f\circ g)(x)&=f(x^2+x)\\&=(x^2+x)^2-1\\&=(x^2)^2+2x^2\cdot x+x^2-1\\&=x^4+2x^3+x^2-1\end{aligned}¤¤<p>¤D_{f\circ g}=\mathbb{R}¤</p>
¤¤\begin{aligned}(g\circ f)(x)&=g(x^2-1)\\&=(x^2-1)^2+(x^2-1)\\&=x^4-2x^2+1+x^2-1\\&=x^4-x^2=x^2(x-1)(x+1)\end{aligned}¤¤<p>¤D_{g\circ f}=\mathbb{R}¤</p>` };
  E.c6 = { id: "c6", t: "6 p. 116", q: H`<p>Soient ¤f(p)=\dfrac{4}{p}¤ et ¤g(p)=\dfrac{p-2}{3}¤. Déterminer ¤(f\circ g)(p)¤ et ¤(g\circ f)(p)¤.</p>`,
    a: H`<p>¤D_f=\mathbb{R}^*¤ &nbsp;&nbsp; ¤D_g=\mathbb{R}¤</p>
¤¤(f\circ g)(p)=f\!\left(\frac{p-2}{3}\right)=\frac{4}{\frac{p-2}{3}}=\frac{4\times 3}{p-2}=\frac{12}{p-2}\qquad D_{f\circ g}=\mathbb{R}\setminus\{2\}¤¤
¤¤(g\circ f)(p)=g\!\left(\frac{4}{p}\right)=\frac{\frac{4}{p}-2}{3}=\frac{\frac{4-2p}{p}}{3}=\frac{4-2p}{3p}\qquad D_{g\circ f}=\mathbb{R}^*¤¤` };
  E.verif = { id: "verif", t: "", q: H`<p>Vérifier que ¤f\circ f^{-1}(x)=f^{-1}\circ f(x)=x¤ pour ¤f(x)=ax+b¤ (¤a\neq 0¤) et ¤f^{-1}(x)=\dfrac{1}{a}x-\dfrac{b}{a}¤.</p>`,
    a: H`¤¤f^{-1}\circ f(x)=\frac{1}{a}(ax+b)-\frac{b}{a}=x+\frac{b}{a}-\frac{b}{a}=x¤¤¤¤f\circ f^{-1}(x)=a\left(\frac{1}{a}x-\frac{b}{a}\right)+b=x-b+b=x¤¤` };
  E.p121 = { id: "p121", kind: "Exercice", t: "(exemple du cours) p. 121", q: H`<p>Soit ¤y=f(x)=x^2+2x-3¤. Déterminer le sommet de la parabole et ses points d’intersection avec les axes, puis représenter ¤f¤.</p>`,
    a: H`<p>¤f(x)=0 \iff x^2+2x-3=0 \iff (x-1)(x+3)=0 \iff x=1¤ ou ¤x=-3¤</p><p>¤C(1\,;0)\in\mathcal{C}_f¤ &nbsp;&nbsp; ¤B(-3\,;0)\in\mathcal{C}_f¤</p>
<p>¤a=1>0¤ donc ¤f¤ admet un minimum en ¤x=-\dfrac{b}{2a}=-\dfrac{2}{2\times 1}=-1¤.</p><p>¤f(-1)=1-2-3=-4¤ &nbsp;&nbsp; ¤f(1)=0¤ &nbsp;&nbsp; ¤f(-3)=0¤</p>` +
      box("met", H`<ol><li>¤f\left(-\frac{b}{2a}\right)¤</li><li>¤f(x)=0¤</li><li>¤f(0)=\,?¤</li></ol>`) +
      plot({ x: [-4.5, 2.5], y: [-4.8, 5], grid: true, tx: [-4, -3, -2, -1, 1, 2], ty: [-4, -3, -2, -1, 1, 2, 3, 4], c: [{ f: x => x * x + 2 * x - 3, k: "acc" }], p: [{ x: -3, y: 0, l: "B", dx: -14 }, { x: 1, y: 0, l: "C", dx: 7 }, { x: -1, y: -4, l: "A : sommet (vertex)", dy: 18, an: "middle", k: "r" }, { x: 0, y: -3, l: "D", dx: 7, dy: 4 }], h: 320 }) +
      H`<p>Rencontre de la courbe avec l’axe des abscisses (<i>x-intercept</i> ou abscisses à l’origine) : on résout l’équation ¤f(x)=0¤.</p><p>Rencontre de la courbe avec l’axe des ordonnées : ¤f(0)=-3¤, ¤D(0\,;-3)\in\mathcal{C}_f¤.</p>
<p>¤f¤ est strictement croissante et continue sur ¤[-1\,;+\infty[¤ donc elle admet une réciproque sur ¤[-1\,;+\infty[¤.</p><p>¤f¤ est strictement décroissante et continue sur ¤]-\infty\,;-1]¤ donc elle admet une réciproque sur ¤]-\infty\,;-1]¤.</p>` };
  E.carre = { id: "carre", t: "", q: H`<p>Soit ¤f(x)=x^2¤.</p><ol type="a"><li>Sur quels intervalles ¤f¤ admet-elle une fonction réciproque ?</li><li>Déterminer ¤f^{-1}¤ sur ¤[0\,;+\infty[¤.</li><li>Représenter ¤f^{-1}¤.</li></ol>`,
    a: H`<p><b>a)</b> Soit ¤f(x)=x^2¤, c’est la fonction carré.</p>` + vari(["−∞", "0", "+∞"], [{ t: "+∞", h: true }, { t: "0", h: false }, { t: "+∞", h: true }]) +
      H`<p>Sur ¤]-\infty\,;0]¤, ¤f¤ admet une réciproque ¤f^{-1}¤ car la fonction est strictement décroissante et continue sur ¤]-\infty\,;0]¤.</p><p>Sur ¤[0\,;+\infty[¤, ¤f¤ admet une réciproque ¤f^{-1}¤ car la fonction est strictement croissante et continue sur ¤[0\,;+\infty[¤.</p>
<p><b>b)</b> Soit ¤f : \mathbb{R}_+\to\mathbb{R}_+,\ x\mapsto y=x^2¤. Déterminons ¤f^{-1}¤ sur ¤[0\,;+\infty[¤.</p><p>¤f([0\,;+\infty[)=[0\,;+\infty[¤ : c’est le <i>range</i> (ensemble image) de ¤f¤.</p>` +
      box("rap", H`¤\sqrt{x^2}=|x|¤`, "⚠ Rappel") +
      H`¤¤\text{D'où}\quad y=x^2 \iff \sqrt{x^2}=\sqrt{y} \iff |x|=\sqrt{y} \iff x=\sqrt{y}\ \text{ car } x\in\mathbb{R}_+¤¤
<p>Ainsi, ¤f^{-1} : \mathbb{R}_+\to\mathbb{R}_+,\ y\mapsto x=\sqrt{y}¤.</p><p><b>La réciproque de ¤f(x)=x^2¤ sur ¤[0\,;+\infty[¤ est ¤f^{-1}(x)=\sqrt{x}¤.</b></p><p><b>c)</b></p>` +
      plot({ x: [-0.3, 2.6], y: [-0.3, 2.6], tx: [1, 2], ty: [1, 2], c: [{ f: x => x * x, d: [0, 1.62], k: "acc", lab: "f : y = x²", at: [1.05, 2.3], an: "end" }, { f: x => x, k: "old", lab: "y = x", at: [2.2, 2.45] }, { f: x => sq(Math.max(0, x)), d: [0, 2.6], k: "b", lab: "f⁻¹ : y = √x", at: [2.0, 1.2] }], p: [{ x: 1, y: 1, l: "(1 ; 1)", dx: 8, dy: 14 }], g: [[1, 1]], h: 300 }) +
      H`<p>¤\mathcal{C}_f¤ et ¤\mathcal{C}_{f^{-1}}¤ sont symétriques par rapport à la droite d’équation ¤y=x¤ (la 1<sup>re</sup> bissectrice).</p>` };
  E.r9 = { id: "r9", t: "9 p. 119", q: H`<p>Soit ¤f(x)=(5x+12)^2¤.</p><ol type="a"><li>Sur quel intervalle ¤f¤ admet-elle une réciproque (fonction inverse) ?</li><li>Déterminer ¤f^{-1}¤ sur l’intervalle ¤\left[-\tfrac{12}{5}\,;+\infty\right[¤.</li></ol>`,
    a: H`<p><b>a)</b> ¤f(x)=25x^2+2\times 5\times 12x+144=25x^2+120x+144¤</p><p>¤a=25¤, ¤b=120¤, ¤c=144¤ : ¤\Delta=b^2-4ac=120^2-4\times 25\times 144=0¤</p>
<p>¤a=25>0¤ donc ¤f¤ admet un minimum en ¤x=-\dfrac{b}{2a}=-\dfrac{120}{2\times 25}=-\dfrac{12}{5}¤.</p>` +
      vari(["−∞", "−12/5", "+∞"], [{ t: "", h: true }, { t: "0", h: false }, { t: "", h: true }]) +
      H`<p>¤f\left(-\tfrac{12}{5}\right)=\left(5\times\left(-\tfrac{12}{5}\right)+12\right)^2=0¤ &nbsp;&nbsp; ¤y=f(0)=(5\times 0+12)^2=144¤</p>
<div class="mtwo">` + plot({ x: [-5.2, 1.2], y: [-15, 175], ty: [{ v: 144, t: "144" }], tx: [{ v: -2.4, t: "−12/5" }], c: [{ f: x => (5 * x + 12) ** 2, k: "acc" }], p: [{ x: -2.4, y: 0 }, { x: 0, y: 144 }], h: 260, w: 340 }) +
      H`<div><p>¤f¤ est strictement croissante sur ¤\left[-\tfrac{12}{5}\,;+\infty\right[¤ donc elle admet une réciproque sur ¤\left[-\tfrac{12}{5}\,;+\infty\right[¤.</p><p>¤f¤ est strictement décroissante sur ¤\left]-\infty\,;-\tfrac{12}{5}\right]¤ donc elle admet une réciproque sur ¤\left]-\infty\,;-\tfrac{12}{5}\right]¤.</p></div></div>
<p><b>b)</b> ¤f : \left[-\tfrac{12}{5}\,;+\infty\right[\to\mathbb{R}_+,\ x\mapsto y=(5x+12)^2¤</p><p>¤f\left(\left[-\tfrac{12}{5}\,;+\infty\right[\right)=\mathbb{R}_+¤ (graphique).</p>` +
      box("rq", H`Le <i>range</i> de ¤f¤ est ¤f\left(\left[-\tfrac{12}{5}\,;+\infty\right[\right)=\mathbb{R}_+¤.`) +
      H`<p>Ainsi, ¤y=(5x+12)^2 \iff \sqrt{y}=|5x+12|¤</p><ul><li>¤|5x+12|=5x+12¤ si ¤x\geq -\tfrac{12}{5}¤</li><li>¤|5x+12|=-5x-12¤ si ¤x\leq -\tfrac{12}{5}¤</li></ul>
¤¤\iff \sqrt{y}=5x+12 \iff x=\frac{\sqrt{y}-12}{5}¤¤<p>D’où la réciproque (fonction inverse) de ¤f¤ : ¤f^{-1} : \mathbb{R}_+\to\left[-\tfrac{12}{5}\,;+\infty\right[,\ y\mapsto x=\dfrac{\sqrt{y}-12}{5}¤</p>
<p><b>La réciproque de ¤f(x)=(5x+12)^2¤ sur ¤\left[-\tfrac{12}{5}\,;+\infty\right[¤ est ¤f^{-1}(x)=\dfrac{1}{5}\sqrt{x}-\dfrac{12}{5}¤.</b></p>` };
  E.q1 = { id: "q1", t: "", q: H`<p>Soit ¤f(x)=x^2+2x-3¤.</p><ol type="a"><li>Représenter graphiquement ¤f(x)¤ sur ¤\mathbb{R}¤.</li><li>Sur quel(s) intervalle(s) ¤f¤ admet-elle une réciproque ?</li><li>Déterminer ¤f^{-1}¤ sur ¤[-1\,;+\infty[¤.</li><li>Déterminer la réciproque sur ¤]-\infty\,;-1]¤.</li></ol>`,
    a: H`<p><b>a)</b> Voir l’exemple du cours p. 121 : sommet ¤A(-1\,;-4)¤, ¤B(-3\,;0)¤, ¤C(1\,;0)¤, ¤D(0\,;-3)¤.</p>
<p><b>b)</b> ¤f¤ est strictement décroissante et continue sur ¤]-\infty\,;-1]¤ donc elle admet une fonction réciproque sur ¤]-\infty\,;-1]¤.<br>¤f¤ est strictement croissante et continue sur ¤[-1\,;+\infty[¤, donc ¤f¤ admet une réciproque sur ¤[-1\,;+\infty[¤.</p><p>Le <i>range</i> de ¤f¤ est ¤f(]-\infty\,;+\infty[)=[-4\,;+\infty[¤.</p>
<p><b>c)</b> D’après la proposition : ¤\alpha=-\dfrac{b}{2a}=-\dfrac{2}{2\times 1}=-1¤ et ¤f(-1)=-4¤. D’où ¤f(x)=(x+1)^2-4=y¤.</p>
¤¤\begin{aligned}y=(x+1)^2-4 &\iff y+4=(x+1)^2\\&\iff \sqrt{y+4}=|x+1|\\&\iff \sqrt{y+4}=x+1 \quad\text{car } x+1\geq 0 \text{ sur } [-1\,;+\infty[\\&\iff x=\sqrt{y+4}-1\end{aligned}¤¤
<p><b>La réciproque de ¤f(x)=(x+1)^2-4¤ sur ¤[-1\,;+\infty[¤ est ¤f^{-1}(x)=\sqrt{x+4}-1¤.</b></p><p>¤f^{-1} : [-4\,;+\infty[\to[-1\,;+\infty[,\ x\mapsto y=\sqrt{x+4}-1¤</p>
<p><b>d)</b> Soit ¤f(x)=(x+1)^2-4=y¤.</p>
¤¤\begin{aligned}y=(x+1)^2-4 &\iff y+4=(x+1)^2\\&\iff \sqrt{y+4}=|x+1|\\&\iff \sqrt{y+4}=-x-1 \quad\text{car } x+1\leq 0 \text{ sur } ]-\infty\,;-1]\\&\iff x=-1-\sqrt{y+4}\end{aligned}¤¤
<p><b>La réciproque de ¤f(x)=(x+1)^2-4¤ sur ¤]-\infty\,;-1]¤ est ¤f^{-1}(x)=-1-\sqrt{x+4}¤.</b></p><p>¤f^{-1} : [-4\,;+\infty[\to\,]-\infty\,;-1],\ x\mapsto y=-1-\sqrt{x+4}¤</p>` +
      box("nb", "Il faut faire attention à la valeur absolue.") };
  E.q2 = { id: "q2", t: "", q: H`<p>Soit ¤f(x)=-x^2+4x-3¤ (mêmes questions que l’exercice précédent).</p><ol type="a"><li>Représenter graphiquement ¤f(x)¤ sur ¤\mathbb{R}¤.</li><li>Sur quel(s) intervalle(s) ¤f¤ admet-elle une réciproque ?</li><li>Déterminer les réciproques sur chaque intervalle.</li></ol>`,
    a: H`<p><b>a)</b> ¤D_f=\mathbb{R}¤ &nbsp;&nbsp; ¤\Delta=b^2-4ac=4^2-4\times(-1)\times(-3)=16-12=4¤</p>
¤¤x_1=\frac{-4+\sqrt{4}}{-2}=\frac{-2}{-2}=1 \qquad x_2=\frac{-4-\sqrt{4}}{-2}=\frac{-6}{-2}=3¤¤<p>¤f(x)=-x^2+4x-3=-(x-1)(x-3)¤</p>
<p>¤a<0¤ donc ¤f¤ admet un maximum en ¤x=-\dfrac{b}{2a}¤ : ¤f\left(-\dfrac{b}{2a}\right)=f\left(\dfrac{-4}{-2}\right)=f(2)=-4+8-3=1¤</p><p>Intersection avec l’axe des ordonnées : ¤f(0)=-3¤.</p>` +
      plot({ x: [-1.5, 5], y: [-4.5, 2.2], grid: true, tx: [-1, 1, 2, 3, 4], ty: [-4, -3, -2, -1, 1, 2], c: [{ f: x => -x * x + 4 * x - 3, k: "acc" }], p: [{ x: 1, y: 0 }, { x: 3, y: 0 }, { x: 2, y: 1, l: "sommet (2 ; 1)", dy: -9, an: "middle", k: "r" }, { x: 0, y: -3, l: "−3", dx: 8, dy: 4 }], h: 290 }) +
      H`<p><b>b)</b> ¤f¤ est strictement croissante et continue sur ¤]-\infty\,;2]¤ donc elle admet une fonction réciproque sur ¤]-\infty\,;2]¤.<br>¤f¤ est strictement décroissante et continue sur ¤[2\,;+\infty[¤ donc elle admet une fonction réciproque sur ¤[2\,;+\infty[¤.</p>
<p><b>c)</b> Déterminons les réciproques sur chaque intervalle. On peut écrire ¤f(x)=-(x-2)^2+1=y¤, et ¤f(\mathbb{R})=\,]-\infty\,;1]¤.</p><p><u>Sur ¤]-\infty\,;2]¤</u></p>
¤¤\begin{aligned}y=-(x-2)^2+1&\iff 1-y=(x-2)^2\\&\iff \sqrt{1-y}=|x-2|\\&\iff \sqrt{1-y}=-(x-2)\quad\text{car } x-2\leq 0 \text{ sur } ]-\infty\,;2]\\&\iff x=2-\sqrt{1-y}\end{aligned}¤¤
<p><b>La réciproque de ¤f(x)=-(x-2)^2+1¤ sur ¤]-\infty\,;2]¤ est ¤f^{-1}(x)=2-\sqrt{1-x}¤.</b></p><p>¤f^{-1} : ]-\infty\,;1]\to\,]-\infty\,;2],\ x\mapsto y=2-\sqrt{1-x}¤</p><p><u>Sur ¤[2\,;+\infty[¤</u></p>
¤¤\begin{aligned}y=-(x-2)^2+1&\iff 1-y=(x-2)^2\\&\iff \sqrt{1-y}=|x-2|\\&\iff \sqrt{1-y}=x-2\quad\text{car } x-2\geq 0 \text{ sur } [2\,;+\infty[\\&\iff x=2+\sqrt{1-y}\end{aligned}¤¤
<p><b>La réciproque de ¤f(x)=-(x-2)^2+1¤ sur ¤[2\,;+\infty[¤ est ¤f^{-1}(x)=2+\sqrt{1-x}¤.</b></p><p>¤f^{-1} : ]-\infty\,;1]\to[2\,;+\infty[,\ x\mapsto y=2+\sqrt{1-x}¤</p>` };
  E.e29 = { id: "e29", t: "29 p. 167 (Profit)", q: H`<p>La fonction de demande d’un produit A est donnée par ¤q=-10s+1500¤, où ¤s¤ est le prix unitaire du produit A. Le coût de fabrication par unité est de 12 $.</p><ol><li>Déterminer le prix unitaire qui maximise le profit.</li><li>Déterminer le profit correspondant.</li></ol>`,
    a: H`¤¤\begin{aligned}R&=s\times q\quad(\text{prix unitaire}\times\text{quantité})\\&=s\times(-10s+1500)\\&=-10s^2+1500s=R(s)\end{aligned}¤¤<p>On dit que c’est une fonction de ¤s¤.</p>
¤¤\begin{aligned}C_T&=C_F+C_V=0+12q=12q\\&=12\times(-10s+1500)\\&=-120s+18000=C_T(s)\end{aligned}¤¤
¤¤\begin{aligned}\text{Profit}=\Pi&=R(s)-C_T(s)\\&=-10s^2+1500s-(-120s+18000)\\&=-10s^2+1500s+120s-18000\\&=-10s^2+1620s-18000\end{aligned}¤¤
<p>C’est une fonction quadratique : ¤a=-10<0¤, ¤b=1620¤, ¤c=-18000¤.</p><p>¤a<0¤ donc ¤\Pi(s)¤ admet un maximum en ¤s=-\dfrac{b}{2a}=-\dfrac{1620}{2\times(-10)}=\dfrac{1620}{2\times 10}=\dfrac{162}{2}=81¤ $.</p>
¤¤\Pi(81)=-10\times 81^2+1620\times 81-18000=47\,610¤¤<p>Le profit est maximal pour un prix unitaire de <b>81 $</b> ; le profit correspondant est de <b>47 610 $</b>.</p>` };
  E.e30 = { id: "e30", t: "30 p. 167 (Revenu)", q: H`<p>La fonction de demande d’un produit A est ¤p=-5q+15000¤, où ¤p¤ est le prix unitaire et ¤q¤ la quantité vendue. Déterminer la quantité qui maximise le revenu et déterminer le revenu correspondant.</p>`,
    a: H`¤¤\begin{aligned}\text{Revenu}&=p\times q\\&=(-5q+15000)\,q\\&=-5q^2+15000q=R(q)\end{aligned}¤¤<p>¤a=-5¤, ¤b=15000¤, ¤c=0¤.</p><p>¤a=-5<0¤ donc maximum en ¤-\dfrac{b}{2a}¤ :</p>
¤¤q=-\frac{b}{2a}=-\frac{15000}{2\times(-5)}=\frac{15000}{10}=1500¤¤<p>Donc pour faire un revenu maximal, il faut vendre 1 500 unités.</p>
¤¤R(1500)=-5\,(1500)^2+15000\times 1500=11\,250\,000¤¤<p>Le revenu maximal est de <b>11 250 000 $</b>.</p>` +
      box("rq", H`Calculer ¤q¤ en fonction de ¤p¤ : ¤p=-5q+15000 \iff q=-\dfrac{1}{5}p+\dfrac{15000}{5}=-\dfrac{1}{5}p+3000¤`) };
  E.e31 = { id: "e31", t: "31 p. 167 (Coût)", q: H`<p>Le coût variable (unitaire) d’un article A est ¤c=2q-44¤. Le coût fixe de fabrication est de 600 $.</p><ol><li>Déterminer la quantité qui minimise le coût total.</li><li>Calculer le coût correspondant.</li></ol>`,
    a: H`¤¤C_T=q(2q-44)+600=2q^2-44q+600=C_T(q)¤¤<p>¤a=2¤, ¤b=-44¤, ¤c=600¤.</p><p>¤a>0¤ donc ¤C_T(q)¤ admet un minimum en ¤-\dfrac{b}{2a}¤ : ¤q=\dfrac{44}{4}=11¤</p>
¤¤C_T(11)=2\times(11)^2-44\times 11+600=242-484+600=358¤¤<p>Donc le coût est minimal pour la production de 11 unités, avec un coût correspondant de <b>358 $</b>.</p>` };
  /* Série d'exercices p. 106 (fin des notes) */
  E.s5 = { id: "s5", t: "5 et 6 p. 106", q: H`<p>Déterminer le domaine de définition de :</p><ol><li>¤f(x)=\dfrac{6}{x-1}¤</li><li>¤g(x)=\dfrac{x}{5}¤</li></ol>`,
    a: H`<ol><li>¤D_f=\mathbb{R}\setminus\{1\}¤</li><li>¤D_g=\mathbb{R}¤</li></ol>` };
  E.s7 = { id: "s7", t: "7 p. 106", q: H`<p>Déterminer le domaine de définition de ¤h(x)=\sqrt{\dfrac{x-2}{x+1}}¤.</p>`,
    a: H`<ul><li>¤x+1\neq 0 \iff x\neq -1¤</li><li>¤\dfrac{x-2}{x+1}\geq 0¤</li></ul>` +
      signs(["−∞", "−1", "2", "+∞"], [["¤x-2¤", ["−", "", "−", "0", "+"]], ["¤x+1¤", ["−", "0", "+", "", "+"]], ["=¤\\dfrac{x-2}{x+1}¤", ["+", "||", "−", "0", "+"]]]) +
      H`<ul><li>¤x-2\geq 0 \iff x\geq 2¤</li><li>¤x+1\geq 0 \iff x\geq -1¤</li></ul><p>¤D_h=\,]-\infty\,;-1[\,\cup\,[2\,;+\infty[¤</p>` };
  E.s11 = { id: "s11", t: "11 p. 106", q: H`<p>Déterminer le domaine de définition de ¤f(x)=\dfrac{9x-9}{2x+7}¤.</p>`,
    a: H`<p>¤2x+7\neq 0 \iff 2x\neq -7 \iff x\neq -\tfrac{7}{2}¤</p><p>¤D_f=\mathbb{R}\setminus\left\{-\tfrac{7}{2}\right\}¤</p>` };
  E.s12 = { id: "s12", t: "12 p. 106", q: H`<p>Déterminer le domaine de définition de ¤g(x)=\sqrt{2-3x}¤.</p>`,
    a: H`<p>¤2-3x\geq 0 \iff 2\geq 3x \iff x\leq\tfrac{2}{3}¤</p><p>¤D_g=\,]-\infty\,;\tfrac{2}{3}]¤</p>` };
  E.s14 = { id: "s14", t: "14 p. 106", q: H`<p>Déterminer le domaine de définition de ¤\varphi(x)=\dfrac{x+5}{x^2+x-6}¤.</p>`,
    a: H`<p>¤x^2+x-6=0 \iff (x-2)(x+3)=0 \iff x=2¤ ou ¤x=-3¤</p><p>D’où ¤D_\varphi=\mathbb{R}\setminus\{-3\,;2\}¤</p>` };
  E.s16 = { id: "s16", t: "16 p. 106", q: H`<p>Déterminer le domaine de définition de ¤G(r)=\dfrac{2}{r^2+1}¤.</p>`,
    a: H`<p>¤r^2+1=0 \iff r^2=-1¤ : impossible car ¤\forall r\in\mathbb{R},\ r^2\geq 0¤.</p><p>¤D_G=\mathbb{R}¤</p>` };
  E.s17 = { id: "s17", t: "17 p. 106", q: H`<p>Soit ¤f(x)=3-5x¤. Calculer ¤f(0)¤, ¤f(2)¤ et ¤f(-2)¤.</p>`,
    a: H`<ul><li>¤f(0)=3¤</li><li>¤f(2)=-7¤</li><li>¤f(-2)=13¤</li></ul>` };
  E.s19 = { id: "s19", t: "19 p. 106", q: H`<p>Soit ¤G(x)=2-x^2¤. Calculer ¤G(-8)¤, ¤G(u)¤ et ¤G(u^2)¤.</p>`,
    a: H`<ul><li>¤G(-8)=2-64=-62¤</li><li>¤G(u)=2-u^2¤</li><li>¤G(u^2)=2-u^4¤</li></ul>` };
  E.s21 = { id: "s21", t: "21 p. 106", q: H`<p>Soit ¤g(u)=2u^2-u¤. Calculer ¤g(-2)¤, ¤g(2v)¤ et ¤g(x+a)¤.</p>`,
    a: H`<ul><li>¤g(-2)=2\times 4+2=10¤</li><li>¤g(2v)=2(2v)^2-2v=8v^2-2v¤</li><li>¤g(x+a)=2(x+a)^2-(x+a)=2(x^2+2xa+a^2)-(x+a)=2x^2+4xa+2a^2-x-a¤</li></ul>` };
  E.s23 = { id: "s23", t: "23 p. 106", q: H`<p>Soit ¤f(x)=x^2+2x+1¤. Calculer ¤f(1)¤, ¤f(-1)¤ et ¤f(x+h)¤.</p>`,
    a: H`<ul><li>¤f(1)=1+2+1=4¤</li><li>¤f(-1)=1-2+1=0¤</li><li>¤f(x+h)=(x+h)^2+2(x+h)+1=x^2+2xh+h^2+2x+2h+1¤</li></ul>` };

  /* ===================== SYNTHÈSE : le cours complet ===================== */
  const S = [];
  S.push({ id: "def", title: "I. Définitions", html:
    H`<p>Une fonction est une correspondance entre deux ensembles ¤E¤ et ¤F¤.</p>` +
    venn({ L: ["", "", ""], R: ["", "", "", ""], a: [[0, 1], [1, 0], [2, 2]], sub: ["Antécédents", "Images"] }) +
    H`<p>¤E¤ : ensemble de départ<br>¤F¤ : ensemble d’arrivée</p>` +
    exemple(H`¤¤f : \begin{array}{l}\mathbb{R}\to\mathbb{R}\\ x\mapsto f(x)=2x+3\end{array}¤¤<p>¤f¤ est une fonction affine.<br>¤D_f=\mathbb{R}¤<br>¤a=2>0¤, c’est une fonction croissante.<br>La représentation d’une fonction affine est une droite.<br>Par 2 points passe 1 et 1 seule droite.</p>`) +
    exemple(H`<p><b>Fonction de demande</b> : ¤p=-4q+5¤ (¤p¤ : prix, ¤q¤ : quantité demandée). La fonction est décroissante.</p><p><b>Fonction de l’offre</b> : ¤p=2q+5¤ (¤p¤ : prix, ¤q¤ : quantité). La fonction offre est croissante.</p>` +
      plot({ x: [0, 10], y: [0, 10], origin: false, xl: "q", yl: "p", tx: [{ v: 4.5, t: "q_E" }], ty: [{ v: 5, t: "p_E" }], c: [{ f: x => 0.85 * x + 1.17, d: [0.5, 9.5], k: "b", lab: "offre", at: [7.2, 6.4] }, { f: x => -0.95 * x + 9.28, d: [0.3, 9.4], k: "p", lab: "demande", at: [7.3, 1.9] }], p: [{ x: 4.5, y: 5, l: "Point d’équilibre", dx: 8, dy: -6 }], g: [[4.5, 5]], h: 280 })) +
    box("nb", "Le point d’équilibre est quand l’offre est égale à la demande.") +
    exemple(H`¤¤f : \begin{array}{l}\mathbb{R}\to\mathbb{R}\\ x\mapsto y=f(x)=2x^2+x+5\end{array}¤¤<p>¤f¤ est une fonction polynôme de degré 2 ou une fonction quadratique.</p>`) +
    box("def", H`<p><b>Fonction polynôme de degré ¤n¤</b></p>⟦⟦P_n(x)=a_nx^n+a_{n-1}x^{n-1}+\dots+a_1x+a_0⟧⟧`) +
    exemple(H`<p>¤f(x)=x^5+2x^3+x^2+1¤</p><p>¤f¤ est une fonction de degré 5.</p><p>¤a_5=1¤ ; ¤a_4=0¤ ; ¤a_3=2¤ ; ¤a_2=1¤ ; ¤a_1=0¤ ; ¤a_0=1¤</p>`) +
    exemple(H`<p>¤g(x)=5¤</p><p>¤g¤ est une fonction polynôme de degré 0.</p>`) +
    H`<h3 class="mh3">Fonction rationnelle</h3><p>¤f(x)=\dfrac{x+5}{x^2+3x+4}¤ est une fonction rationnelle.</p>` +
    box("def", H`⟦⟦f(x)=\frac{P_n(x)}{P_m(x)}⟧⟧<p>¤P_n(x)¤ : polynôme de degré ¤n¤ ; ¤P_m(x)¤ : polynôme de degré ¤m¤.</p>`) +
    exemple(H`¤¤f(x)=2x^2+5x+7=\frac{2x^2+5x+7}{1}¤¤<p>¤f¤ est une fonction rationnelle.</p>`) +
    box("ret", "Tout polynôme est une fonction rationnelle.") +
    box("def", H`⟦⟦f(x)=\frac{P_m(x)}{P_n(x)}\qquad D_f=\{x\in\mathbb{R}\ |\ P_n(x)\neq 0\}⟧⟧`, "Domaine de définition d’une fonction rationnelle") });

  S.push({ id: "dom", title: "II. Domaine de définition", html:
    H`<p>Le <b>domaine de définition</b> ¤D_f¤ d’une fonction est l’ensemble des réels ¤x¤ pour lesquels on peut calculer ¤f(x)¤. En pratique, il y a deux interdits :</p><ul><li>on ne divise jamais par 0 : un dénominateur doit être <b>différent de 0</b> ;</li><li>on ne prend pas la racine carrée d’un nombre négatif : ce qui est sous la racine doit être <b>positif ou nul</b> (et strictement positif si la racine est au dénominateur).</li></ul><p>Méthode : on écrit les conditions, on les résout (avec un tableau de signes quand il y a un quotient ou un trinôme), puis on écrit ¤D_f¤ sous forme d’intervalles.</p>` +
    X(E.d5) + X(E.d7) +
    box("rap", H`<p><b>Signe de ¤ax+b¤, ¤a\neq 0¤</b></p>` + signs(["−∞", "−b/a", "+∞"], [["¤ax+b¤", ["signe contraire de a", "0", "signe de a"]]])) +
    X(E.d12) + X(E.d14) +
    box("rap", H`<p>¤f(x)=ax^2+bx+c¤, ¤a\neq 0¤ ; ¤f(x)=0 \iff ax^2+bx+c=0¤</p>⟦⟦\Delta=b^2-4ac⟧⟧
<div><div><p><b>¤\Delta>0¤ : 2 racines</b></p>⟦⟦x_1=\frac{-b+\sqrt{\Delta}}{2a}\qquad x_2=\frac{-b-\sqrt{\Delta}}{2a}⟧⟧⟦⟦f(x)=a(x-x_1)(x-x_2)⟧⟧` +
      signs(["−∞", "x₁", "x₂", "+∞"], [["¤f(x)¤", ["signe de a", "0", "signe contraire", "0", "signe de a"]]]) +
      H`</div><div><p><b>¤\Delta=0¤ : racine double</b> ⟦\alpha=-\frac{b}{2a}⟧</p>⟦⟦f(x)=a(x-\alpha)^2⟧⟧` +
      signs(["−∞", "α", "+∞"], [["¤f(x)¤", ["signe de a", "0", "signe de a"]]]) +
      H`<p><b>¤\Delta<0¤ : pas de racine réelle</b></p>` + signs(["−∞", "+∞"], [["¤f(x)¤", ["signe de a"]]]) + "</div></div>", "Rappel : le trinôme du second degré") +
    X(E.dsup) });

  S.push({ id: "egal", title: "III. Égalité de fonctions", html:
    H`<p>Deux fonctions peuvent avoir la même formule « en apparence » sans être égales : il faut comparer à la fois leurs <b>domaines</b> et leurs <b>valeurs</b>.</p>` +
    box("def", H`<p>Soient ¤f¤ et ¤g¤ deux fonctions réelles. ¤f¤ et ¤g¤ sont égales si et seulement si :</p><ol><li>¤f¤ et ¤g¤ ont le même ensemble de définition ¤D¤ ;</li><li>⟦\forall x\in D,\ f(x)=g(x)⟧.</li></ol>`) +
    H`<p>Pour montrer que deux fonctions <b>ne sont pas</b> égales, il suffit donc de trouver une différence : des domaines différents, ou une seule valeur de ¤x¤ où ¤f(x)\neq g(x)¤.</p>` +
    X(E.eg1) + X(E.eg2) });

  S.push({ id: "abs", title: "IV. Fonction valeur absolue", html:
    H`<p>La valeur absolue d’un nombre, c’est ce nombre « sans son signe » : c’est sa distance à 0, donc elle est toujours positive ou nulle.</p>` +
    box("def", H`⟦⟦f(x)=|x|\qquad\begin{cases}|x|=x & \text{si } x\geq 0\\ |x|=-x & \text{si } x\leq 0\end{cases}⟧⟧<p>¤|5|=5¤ ; ¤|-5|=5=-(-5)¤</p><p>⟦\forall x\in\mathbb{R},\ |x|\geq 0⟧</p>`) +
    H`<h3 class="mh3">Représentation graphique de ¤f(x)=|x|¤</h3>¤¤f(x)=|x|=\begin{cases}x & \text{si } x\geq 0\\ -x & \text{si } x\leq 0\end{cases}¤¤` +
    plot({ x: [-4, 4], y: [-1.5, 4], tx: [-1, 1], ty: [1], c: [{ f: x => Math.abs(x), k: "acc", lab: "f(x) = |x|", at: [2.4, 3.4] }], g: [[1, 1], [-1, 1]], yl: "f(x)", h: 250 }) +
    box("rq", H`<p>¤f¤ est continue sur ¤\mathbb{R}¤.<br>¤f¤ est dérivable sur ¤\mathbb{R}^*¤.</p>`) +
    H`<p>Pour représenter une fonction du type ¤|ax+b|¤, on l’écrit sans valeur absolue en étudiant le signe de ¤ax+b¤ : on obtient deux morceaux de droites qui se rejoignent là où ¤ax+b=0¤.</p>` +
    X(E.abs) });

  S.push({ id: "comb", title: "V. Combinaisons et composée de fonctions", html:
    H`<h3 class="mh3">A. Combinaison de fonctions</h3>` +
    H`<p>À partir de deux fonctions ¤f¤ et ¤g¤, on peut en fabriquer de nouvelles en les additionnant, en les multipliant, en les divisant… On calcule simplement avec les images ¤f(x)¤ et ¤g(x)¤. Attention au domaine du quotient : on enlève les ¤x¤ qui annulent ¤g(x)¤.</p>` +
    box("def", H`<p>Soient ¤f¤ et ¤g¤ 2 fonctions réelles et ¤a¤ et ¤b¤ 2 réels quelconques.</p><ol><li>⟦(f+g)(x)=f(x)+g(x)⟧</li><li>⟦(f-g)(x)=f(x)-g(x)⟧</li><li>⟦(f\times g)(x)=f(x)\,g(x)⟧</li><li>⟦\left(\frac{f}{g}\right)(x)=\frac{f(x)}{g(x)},\ g(x)\neq 0⟧</li><li>⟦(af+bg)(x)=af(x)+bg(x)⟧</li></ol>`) +
    X(E.c1) +
    H`<h3 class="mh3">B. Composition de fonctions</h3>` +
    H`<p>Composer, c’est enchaîner deux fonctions : on applique d’abord ¤g¤, puis ¤f¤ au résultat. Pour calculer ¤(f\circ g)(x)¤, on remplace donc chaque ¤x¤ de la formule de ¤f¤ par l’expression entière de ¤g(x)¤, entre parenthèses.</p>` +
    box("def", H`<p>Soient ¤f¤ et ¤g¤ 2 fonctions réelles.</p>⟦⟦(f\circ g)(x)=f\big(g(x)\big)⟧⟧⟦⟦(g\circ f)(x)=g\big(f(x)\big)⟧⟧`) +
    X(E.c1b) +
    box("rap", H`<div class="mtwo"><div>⟦⟦(ab)^n=a^nb^n⟧⟧⟦⟦a^m\,a^n=a^{m+n}⟧⟧⟦⟦a^{-n}=\frac{1}{a^n}⟧⟧</div><div>⟦⟦a^0=1⟧⟧⟦⟦\frac{a^n}{a^m}=a^{n-m}⟧⟧</div></div>`, "Rappel : puissances") +
    X(E.c3) +
    box("ret", H`<p>En général, ⟦f\circ g\neq g\circ f⟧ : la composée de fonctions n’est pas commutative.</p>`) +
    X(E.c6) });

  S.push({ id: "inv", title: "VI. Inverse d’une fonction", html:
    H`<p>La fonction réciproque ¤f^{-1}¤ « défait » ce que fait ¤f¤ : si ¤f¤ envoie ¤x¤ sur ¤y¤, alors ¤f^{-1}¤ renvoie ¤y¤ sur ¤x¤. Ce n’est possible que si chaque image a un seul antécédent : c’est la notion de fonction <i>one to one</i>.</p>` +
    H`<h3 class="mh3">A. Fonction <i>one to one</i> (bijective)</h3><div class="mtwo"><div>` +
    venn({ f: "f", L: ["a", "b", "c"], R: ["1", "3", "7"], a: [[0, 0], [1, 2], [2, 1]] }) +
    H`<p>¤f¤ est <i>one to one</i> car chaque image admet 1 et 1 seul antécédent.</p></div><div>` +
    venn({ f: "f", L: ["a", "b", "c"], R: ["1", "3", "7"], a: [[0, 0], [1, 0], [2, 2]] }) +
    H`<p>¤f¤ n’est pas <i>one to one</i> car l’image 1 admet 2 antécédents et l’image 3 n’admet pas d’antécédent.</p></div></div>` +
    box("def", H`¤¤f : \begin{array}{l}E\to F\\ x\mapsto y=f(x)\end{array}¤¤<p>¤f¤ est <i>one to one</i> ssi ⟦\forall y\in F,\ \exists!\,x\in E\ |\ y=f(x)⟧.</p>`) +
    H`<h3 class="mh3">B. Théorème 1</h3>` +
    box("thm", H`<p>Soit ¤f¤ une fonction réelle définie sur un intervalle ¤I¤. Si ¤f¤ est <b>continue</b> et <b>strictement monotone</b> (strictement décroissante ou strictement croissante) sur ¤I¤, alors elle est <i>one-to-one</i> sur ¤I¤.</p>`, "Théorème 1") +
    '<div class="mtwo"><div>' + plot({ x: [-1.5, 4.5], y: [-2.5, 3.5], origin: false, c: [{ f: x => 0.55 * (x - 1.6) ** 2 - 1.9, k: "acc" }], h: 230, w: 320 }) +
    H`<p>¤f¤ n’est pas <i>one to one</i> car elle n’est pas strictement monotone sur ¤\mathbb{R}¤.</p></div><div>` +
    plot({ x: [-2.2, 2.2], y: [-3, 3], origin: false, c: [{ f: x => 0.32 * x ** 3, k: "acc" }], h: 230, w: 320 }) +
    H`<p>¤f¤ est <i>one to one</i> sur ¤\mathbb{R}¤ car elle est strictement croissante et continue sur ¤\mathbb{R}¤.</p></div></div>` +
    H`<h3 class="mh3">C. Théorème 2</h3>` +
    box("thm", H`<p>Toute fonction <i>one-to-one</i> sur ¤I¤ admet une fonction réciproque (inverse) ¤g¤ telle que</p>⟦⟦f\circ g(x)=g\circ f(x)=x⟧⟧<p><b>Notation</b> : ⟦g=f^{-1}⟧</p>`, "Théorème 2") +
    H`<h3 class="mh3">D. Inverse (réciproque) d’une fonction affine</h3><p>Soit ¤f(x)=ax+b¤ où ¤a\neq 0¤.</p><div class="mtwo">` +
    plot({ x: [-3, 3], y: [-3, 3], c: [{ f: x => 0.5 * x + 0.6, k: "acc", lab: "a > 0", at: [1.2, 2] }], yl: "f(x)", h: 220, w: 300 }) +
    plot({ x: [-3, 3], y: [-3, 3], c: [{ f: x => -1.1 * x, k: "acc", lab: "a < 0", at: [0.8, 2.3] }], yl: "f(x)", h: 220, w: 300 }) +
    H`</div><p>¤f¤ est une fonction strictement monotone et continue sur ¤\mathbb{R}¤, donc elle est <i>one-to-one</i>, donc elle admet une réciproque sur ¤\mathbb{R}¤.</p>
¤¤f : \begin{array}{l}\mathbb{R}\to\mathbb{R}\\ x\mapsto y=ax+b\end{array}\qquad\qquad f^{-1} : \begin{array}{l}\mathbb{R}\to\mathbb{R}\\ y\mapsto x=\frac{1}{a}y-\frac{b}{a}\end{array}¤¤` +
    box("ret", H`<p>La réciproque de la fonction affine ¤f(x)=ax+b¤ (¤a\neq 0¤) sur ¤\mathbb{R}¤ est</p>⟦⟦f^{-1}(x)=\frac{1}{a}x-\frac{b}{a}⟧⟧`) +
    H`<p>Méthode pour trouver la réciproque : on écrit ¤y=f(x)¤, on isole ¤x¤ en fonction de ¤y¤, puis on échange les noms des variables.</p>` +
    X(E.verif) });

  S.push({ id: "quad", title: "VII. Réciproque (inverse) de la fonction quadratique", html:
    H`<p>Une parabole descend puis remonte (ou l’inverse) : elle n’est donc pas strictement monotone sur ¤\mathbb{R}¤ et n’admet pas de réciproque sur ¤\mathbb{R}¤ tout entier. On la coupe en deux au niveau du <b>sommet</b> : sur chaque moitié, elle est strictement monotone et continue, donc elle admet une réciproque (théorèmes 1 et 2).</p>` +
    H`<p>Soit ¤f(x)=ax^2+bx+c¤, ¤a\neq 0¤.</p><div class="mtwo">` +
    plot({ x: [-2.5, 3], y: [-2, 4], c: [{ f: x => 0.9 * (x - 0.4) ** 2 - 1.2, k: "acc", lab: "a > 0", at: [1.9, 3.4] }], yl: "f(x)", h: 220, w: 300 }) +
    plot({ x: [-2.5, 3], y: [-2.5, 3], c: [{ f: x => -0.9 * (x - 0.4) ** 2 + 2, k: "acc", lab: "a < 0", at: [1.9, 2.5] }], yl: "f(x)", h: 220, w: 300 }) +
    "</div>" +
    box("ret", H`<p>Si ¤a>0¤, ¤f(x)¤ admet un <b>minimum</b> en ⟦x=-\frac{b}{2a}⟧.</p><p>Si ¤a<0¤, ¤f(x)¤ admet un <b>maximum</b> en ⟦x=-\frac{b}{2a}⟧.</p>`) +
    H`<p>Pour étudier une parabole, on cherche donc d’abord son sommet, puis ses points d’intersection avec les axes, et on en déduit les intervalles où elle est monotone.</p>` +
    X(E.p121) + X(E.carre) + X(E.r9) +
    box("prop", H`<p>¤f(x)=ax^2+bx+c¤, ¤a\neq 0¤. On peut écrire</p>⟦⟦f(x)=a(x-\alpha)^2+\beta\qquad\text{où}\quad \alpha=-\frac{b}{2a}\quad\text{et}\quad \beta=f(\alpha)⟧⟧`, "Proposition") +
    H`<p>Grâce à cette forme (dite <b>canonique</b>), on isole facilement ¤x¤ : ¤y=a(x-\alpha)^2+\beta \iff (x-\alpha)^2=\dfrac{y-\beta}{a}¤, puis on prend la racine carrée sans oublier la valeur absolue ¤|x-\alpha|¤, qu’on enlève selon l’intervalle choisi.</p>` +
    X(E.q1) + X(E.q2) });

  S.push({ id: "eco", title: "VIII. Application à l’économie", html:
    H`<p>Les fonctions quadratiques servent à <b>optimiser</b> : le revenu, le profit ou le coût d’une entreprise s’écrivent souvent ¤ax^2+bx+c¤. Leur maximum (si ¤a<0¤) ou leur minimum (si ¤a>0¤) est atteint au sommet, en ¤-\dfrac{b}{2a}¤. Il suffit donc d’écrire la bonne fonction, puis d’appliquer la formule du sommet.</p>` +
    box("nb", H`<p>Le profit, c’est le revenu auquel on enlève le coût de fabrication.</p><ul><li>⟦\text{Profit}=\text{Revenu}-\text{Coût total}⟧</li><li>⟦\text{Revenu}=\text{Quantité vendue}\times\text{Prix unitaire}⟧</li><li>⟦\text{Coût total}=\text{Coût fixe}+\text{Coût variable}⟧ (coût fixe, exemple : payer un loyer)</li><li>⟦\text{Coût variable}=\text{Coût variable unitaire}\times\text{Quantité}⟧</li></ul>`) +
    H`<p>Méthode : exprimer le revenu et le coût en fonction d’une seule variable (le prix ou la quantité), calculer le profit, repérer ¤a¤, ¤b¤ et ¤c¤, puis calculer le sommet et la valeur correspondante.</p>` +
    X(E.e29) + X(E.e30) + X(E.e31) });

  S.push({ id: "serie", title: "Exercices p. 106", html:
    H`<p>Série d’exercices d’entraînement sur les parties I et II : calculer des images (on remplace ¤x¤ par la valeur ou l’expression donnée, entre parenthèses) et déterminer des domaines de définition.</p>` +
    X(E.s5) + X(E.s7) + X(E.s11) + X(E.s12) + X(E.s14) + X(E.s16) + X(E.s17) + X(E.s19) + X(E.s21) + X(E.s23) });

  const parts = [
    { t: "II. Domaine de définition", ex: [E.d5, E.d7, E.d12, E.d14, E.dsup] },
    { t: "III. Égalité de fonctions", ex: [E.eg1, E.eg2] },
    { t: "IV. Fonction valeur absolue", ex: [E.abs] },
    { t: "V. Combinaisons et composée de fonctions", ex: [E.c1, E.c1b, E.c3, E.c6] },
    { t: "VI. Inverse d’une fonction", ex: [E.verif] },
    { t: "VII. Réciproque (inverse) de la fonction quadratique", ex: [E.p121, E.carre, E.r9, E.q1, E.q2] },
    { t: "VIII. Application à l’économie", ex: [E.e29, E.e30, E.e31] },
    { t: "Exercices p. 106", ex: [E.s5, E.s7, E.s11, E.s12, E.s14, E.s16, E.s17, E.s19, E.s21, E.s23] }
  ];

  /* ===================== FLASHCARDS ===================== */
  const flashcards = [
    { tag: "Définition", q: "Qu’est-ce qu’une fonction ?", a: "Une correspondance entre deux ensembles : ¤E¤ (ensemble de départ, les antécédents) et ¤F¤ (ensemble d’arrivée, les images)." },
    { tag: "Familles", q: "Forme d’une fonction polynôme de degré ¤n¤ ?", a: "¤P_n(x)=a_nx^n+a_{n-1}x^{n-1}+\\dots+a_1x+a_0¤" },
    { tag: "Familles", q: "Quand ¤f(x)=ax+b¤ est-elle croissante ? décroissante ?", a: "Croissante si ¤a>0¤, décroissante si ¤a<0¤. Sa représentation est une droite." },
    { tag: "Familles", q: "Qu’est-ce qu’une fonction rationnelle ?", a: "¤f(x)=\\dfrac{P_n(x)}{P_m(x)}¤, quotient de deux polynômes. Tout polynôme est une fonction rationnelle (dénominateur 1)." },
    { tag: "Économie", q: "Qu’est-ce que le point d’équilibre ?", a: "Le point où l’offre est égale à la demande (¤q_E¤, ¤p_E¤)." },
    { tag: "Domaine", q: "Domaine de ¤f(x)=\\dfrac{P_m(x)}{P_n(x)}¤ ?", a: "¤D_f=\\{x\\in\\mathbb{R}\\ |\\ P_n(x)\\neq 0\\}¤" },
    { tag: "Domaine", q: "Condition pour ¤\\sqrt{u(x)}¤ ? pour ¤\\sqrt{\\dfrac{u(x)}{v(x)}}¤ ?", a: "¤u(x)\\geq 0¤ ; pour le quotient : ¤\\dfrac{u(x)}{v(x)}\\geq 0¤ et ¤v(x)\\neq 0¤ (tableau de signes)." },
    { tag: "Signe", q: "Signe de ¤ax+b¤ (¤a\\neq 0¤) ?", a: "Signe contraire de ¤a¤ avant ¤-\\dfrac{b}{a}¤, 0 en ¤-\\dfrac{b}{a}¤, signe de ¤a¤ après." },
    { tag: "Trinôme", q: "Discriminant et racines de ¤ax^2+bx+c¤ (¤\\Delta>0¤) ?", a: "¤\\Delta=b^2-4ac¤ ; ¤x_1=\\dfrac{-b+\\sqrt{\\Delta}}{2a}¤, ¤x_2=\\dfrac{-b-\\sqrt{\\Delta}}{2a}¤ ; ¤f(x)=a(x-x_1)(x-x_2)¤." },
    { tag: "Trinôme", q: "Si ¤\\Delta=0¤ ? Si ¤\\Delta<0¤ ?", a: "¤\\Delta=0¤ : racine double ¤\\alpha=-\\dfrac{b}{2a}¤, ¤f(x)=a(x-\\alpha)^2¤. ¤\\Delta<0¤ : pas de racine réelle, ¤f(x)¤ a toujours le signe de ¤a¤." },
    { tag: "Trinôme", q: "Signe de ¤ax^2+bx+c¤ quand ¤\\Delta>0¤ ?", a: "Signe de ¤a¤ à l’extérieur des racines, signe contraire de ¤a¤ entre les racines." },
    { tag: "Égalité", q: "Quand deux fonctions ¤f¤ et ¤g¤ sont-elles égales ?", a: "Si et seulement si elles ont le même ensemble de définition ¤D¤ et ¤\\forall x\\in D,\\ f(x)=g(x)¤." },
    { tag: "Valeur absolue", q: "Définition de ¤|x|¤ ?", a: "¤|x|=x¤ si ¤x\\geq 0¤ ; ¤|x|=-x¤ si ¤x\\leq 0¤. ¤\\forall x\\in\\mathbb{R},\\ |x|\\geq 0¤. Continue sur ¤\\mathbb{R}¤, dérivable sur ¤\\mathbb{R}^*¤." },
    { tag: "Valeur absolue", q: "¤\\sqrt{x^2}=\\,?¤", a: "¤\\sqrt{x^2}=|x|¤ (et non ¤x¤)." },
    { tag: "Combinaisons", q: "¤(af+bg)(x)¤ et ¤\\left(\\dfrac{f}{g}\\right)(x)¤ ?", a: "¤(af+bg)(x)=af(x)+bg(x)¤ ; ¤\\left(\\dfrac{f}{g}\\right)(x)=\\dfrac{f(x)}{g(x)}¤ avec ¤g(x)\\neq 0¤." },
    { tag: "Composée", q: "Définition de ¤f\\circ g¤ et ¤g\\circ f¤ ?", a: "¤(f\\circ g)(x)=f(g(x))¤ ; ¤(g\\circ f)(x)=g(f(x))¤. En général ¤f\\circ g\\neq g\\circ f¤ : la composée n’est pas commutative." },
    { tag: "Puissances", q: "¤a^m a^n¤, ¤\\dfrac{a^n}{a^m}¤, ¤a^{-n}¤, ¤(ab)^n¤, ¤a^0¤ ?", a: "¤a^{m+n}¤ ; ¤a^{n-m}¤ ; ¤\\dfrac{1}{a^n}¤ ; ¤a^nb^n¤ ; ¤1¤." },
    { tag: "Réciproque", q: "Quand ¤f : E\\to F¤ est-elle <i>one to one</i> ?", a: "Ssi ¤\\forall y\\in F,\\ \\exists!\\,x\\in E\\ |\\ y=f(x)¤ : chaque image admet 1 et 1 seul antécédent." },
    { tag: "Réciproque", q: "Théorème 1 ?", a: "Si ¤f¤ est continue et strictement monotone sur un intervalle ¤I¤, alors elle est <i>one-to-one</i> sur ¤I¤." },
    { tag: "Réciproque", q: "Théorème 2 ?", a: "Toute fonction <i>one-to-one</i> sur ¤I¤ admet une réciproque ¤f^{-1}¤ telle que ¤f\\circ f^{-1}(x)=f^{-1}\\circ f(x)=x¤." },
    { tag: "Réciproque", q: "Réciproque de ¤f(x)=ax+b¤ (¤a\\neq 0¤) ?", a: "¤f^{-1}(x)=\\dfrac{1}{a}x-\\dfrac{b}{a}¤" },
    { tag: "Réciproque", q: "Réciproque de ¤f(x)=x^2¤ sur ¤[0\\,;+\\infty[¤ ?", a: "¤f^{-1}(x)=\\sqrt{x}¤. ¤\\mathcal{C}_f¤ et ¤\\mathcal{C}_{f^{-1}}¤ sont symétriques par rapport à ¤y=x¤." },
    { tag: "Quadratique", q: "Extremum de ¤f(x)=ax^2+bx+c¤ ?", a: "En ¤x=-\\dfrac{b}{2a}¤ : minimum si ¤a>0¤, maximum si ¤a<0¤." },
    { tag: "Quadratique", q: "Forme canonique (proposition) ?", a: "¤f(x)=a(x-\\alpha)^2+\\beta¤ avec ¤\\alpha=-\\dfrac{b}{2a}¤ et ¤\\beta=f(\\alpha)¤." },
    { tag: "Quadratique", q: "Les 3 étapes pour tracer une parabole ?", a: "① le sommet ¤f\\left(-\\frac{b}{2a}\\right)¤ ; ② les abscisses à l’origine : ¤f(x)=0¤ ; ③ l’ordonnée à l’origine : ¤f(0)¤." },
    { tag: "Quadratique", q: "Méthode pour la réciproque d’un trinôme sur un intervalle ?", a: "Écrire ¤y=a(x-\\alpha)^2+\\beta¤, isoler ¤(x-\\alpha)^2¤, prendre la racine : ¤|x-\\alpha|¤, puis enlever la valeur absolue selon le signe de ¤x-\\alpha¤ sur l’intervalle." },
    { tag: "Économie", q: "Profit, revenu, coût total, coût variable ?", a: "Profit = Revenu − Coût total ; Revenu = Quantité × Prix unitaire ; Coût total = Coût fixe + Coût variable ; Coût variable = Coût variable unitaire × Quantité." }
  ];

  /* ===================== FICHE DE RÉVISION (formules et schémas) ===================== */
  const ess = {
    idea: "Une fonction associe à chaque antécédent une image. On étudie son <b>domaine</b>, on la <b>combine</b> ou la <b>compose</b>, on cherche sa <b>réciproque</b> quand elle est <i>one to one</i>, et la fonction <b>quadratique</b> sert à optimiser profit, revenu et coût.",
    blocks: [
      { k: "form", t: "Familles de fonctions", items: [["Affine", "¤f(x)=ax+b¤ (droite ; croissante si ¤a>0¤)"], ["Polynôme", "¤P_n(x)=a_nx^n+\\dots+a_1x+a_0¤"], ["Rationnelle", "¤f(x)=\\dfrac{P_n(x)}{P_m(x)}¤"], ["Domaine", "¤D_f=\\{x\\in\\mathbb{R}\\ |\\ P_m(x)\\neq 0\\}¤"]] },
      { k: "form", t: "Trinôme ¤ax^2+bx+c¤", items: [["Discriminant", "¤\\Delta=b^2-4ac¤"], ["¤\\Delta>0¤", "¤x_{1,2}=\\dfrac{-b\\pm\\sqrt{\\Delta}}{2a}¤, ¤f(x)=a(x-x_1)(x-x_2)¤"], ["¤\\Delta=0¤", "¤f(x)=a(x-\\alpha)^2¤, ¤\\alpha=-\\frac{b}{2a}¤"], ["¤\\Delta<0¤", "pas de racine : signe de ¤a¤"], ["Extremum", "en ¤x=-\\frac{b}{2a}¤ (min si ¤a>0¤, max si ¤a<0¤)"], ["Forme canonique", "¤a(x-\\alpha)^2+\\beta¤, ¤\\beta=f(\\alpha)¤"]] },
      { k: "mem", t: "Signes", items: [MATHS.signs(["−∞", "−b/a", "+∞"], [["¤ax+b¤", ["contraire de a", "0", "signe de a"]]]), MATHS.signs(["−∞", "x₁", "x₂", "+∞"], [["¤ax^2+bx+c¤", ["signe de a", "0", "contraire", "0", "signe de a"]]])] },
      { k: "form", t: "Égalité et valeur absolue", items: [["¤f=g¤", "même ¤D¤ et ¤\\forall x\\in D,\\ f(x)=g(x)¤"], ["¤|x|¤", "¤x¤ si ¤x\\geq 0¤ ; ¤-x¤ si ¤x\\leq 0¤"], ["Racine", "¤\\sqrt{x^2}=|x|¤"]] },
      { k: "form", t: "Combinaisons, composée, puissances", items: [["¤af+bg¤", "¤af(x)+bg(x)¤"], ["¤\\frac{f}{g}¤", "¤\\frac{f(x)}{g(x)}¤, ¤g(x)\\neq 0¤"], ["¤f\\circ g¤", "¤f(g(x))¤ (¤\\neq g\\circ f¤ en général)"], ["Puissances", "¤a^ma^n=a^{m+n}¤, ¤\\frac{a^n}{a^m}=a^{n-m}¤, ¤a^{-n}=\\frac{1}{a^n}¤, ¤(ab)^n=a^nb^n¤, ¤a^0=1¤"]] },
      { k: "form", t: "Réciproque", items: [["<i>One to one</i>", "¤\\forall y\\in F,\\ \\exists!\\,x\\in E\\ |\\ y=f(x)¤"], ["Théorème 1", "continue + strictement monotone sur ¤I¤ ⟹ <i>one to one</i>"], ["Théorème 2", "¤f\\circ f^{-1}(x)=f^{-1}\\circ f(x)=x¤"], ["Affine", "¤f^{-1}(x)=\\frac{1}{a}x-\\frac{b}{a}¤"], ["Carré", "sur ¤[0\\,;+\\infty[¤ : ¤f^{-1}(x)=\\sqrt{x}¤"]] },
      { k: "mem", t: "Schéma : ¤\\mathcal{C}_f¤ et ¤\\mathcal{C}_{f^{-1}}¤ symétriques par rapport à ¤y=x¤", items: [MATHS.plot({ x: [-0.3, 2.6], y: [-0.3, 2.6], tx: [1], ty: [1], c: [{ f: x => x * x, d: [0, 1.62], k: "acc", lab: "y = x²", at: [1.05, 2.3], an: "end" }, { f: x => x, k: "old", lab: "y = x", at: [2.2, 2.45] }, { f: x => Math.sqrt(Math.max(0, x)), d: [0, 2.6], k: "b", lab: "y = √x", at: [2.1, 1.25] }], g: [[1, 1]], h: 230, w: 300 })] },
      { k: "form", t: "Économie", items: [["Profit", "¤\\Pi=R-C_T¤"], ["Revenu", "¤R=p\\times q¤"], ["Coût total", "¤C_T=C_F+C_V¤"], ["Coût variable", "¤C_V=c_u\\times q¤"], ["Optimum", "¤-\\frac{b}{2a}¤ puis on calcule la valeur"]] },
      { k: "mem", t: "Schéma : offre et demande", items: [MATHS.plot({ x: [0, 10], y: [0, 10], origin: false, xl: "q", yl: "p", tx: [{ v: 4.5, t: "q_E" }], ty: [{ v: 5, t: "p_E" }], c: [{ f: x => 0.85 * x + 1.17, d: [0.5, 9.5], k: "b", lab: "offre", at: [7.2, 6.4] }, { f: x => -0.95 * x + 9.28, d: [0.3, 9.4], k: "p", lab: "demande", at: [7.3, 1.9] }], p: [{ x: 4.5, y: 5, l: "équilibre", dx: 8, dy: -6 }], g: [[4.5, 5]], h: 220, w: 300 })] }
    ]
  };

  /* ===================== ÉVALUATIONS D'ENTRAÎNEMENT ===================== */
  const cover = d => ["<b>Durée</b> : " + d, "<b>Calculatrice</b> : non programmable autorisée", "<b>Documents</b> : aucun", "<b>Barème</b> : sur 20 points"];
  const ev0 = {
    id: "mev-1-0", title: "MÉTHODES QUANTITATIVES ET MATHÉMATIQUES", sub: "Évaluation éclair n° 0 · Chapitre 1 : les fonctions", cover: ["<b>Durée</b> : 15 minutes", "<b>Calculatrice</b> : non programmable autorisée", "<b>Documents</b> : aucun", "<b>Barème</b> : sur 10 points"],
    intro: "Petite évaluation de 15 minutes pour vérifier les bases du chapitre 1. Réponds sous chaque question, puis ouvre la correction à droite.",
    ex: [
      { h: "QUESTIONS RAPIDES", pts: "10 points", items: [
        { q: H`<p>1. Déterminer le domaine de définition de ¤f(x)=\dfrac{x+2}{x^2-4x+3}¤.</p>`, pt: "2 pts", z: .3, c: H`<p>¤x^2-4x+3=(x-1)(x-3)¤ (¤\Delta=16-12=4¤, racines 1 et 3).</p><p>¤D_f=\mathbb{R}\setminus\{1\,;3\}¤</p>` },
        { q: H`<p>2. Déterminer le domaine de définition de ¤g(x)=\sqrt{6-2x}¤.</p>`, pt: "1,5 pt", z: .22, c: H`<p>¤6-2x\geq 0 \iff x\leq 3¤ : ¤D_g=\,]-\infty\,;3]¤</p>` },
        { q: H`<p>3. Soient ¤f(x)=x^2+1¤ et ¤g(x)=x-2¤. Calculer ¤(f\circ g)(x)¤ et ¤(g\circ f)(x)¤.</p>`, pt: "2 pts", z: .3, c: H`<p>¤(f\circ g)(x)=(x-2)^2+1=x^2-4x+5¤</p><p>¤(g\circ f)(x)=x^2+1-2=x^2-1¤</p>` },
        { q: H`<p>4. Donner la réciproque de ¤f(x)=4x-8¤.</p>`, pt: "1,5 pt", z: .22, c: H`<p>¤f^{-1}(x)=\dfrac{1}{4}x-\dfrac{-8}{4}=\dfrac{1}{4}x+2¤</p>` },
        { q: H`<p>5. La demande d’un produit est ¤p=-2q+400¤. Quelle quantité maximise le revenu ? Quel est ce revenu ?</p>`, pt: "3 pts", z: .35, c: H`<p>¤R(q)=pq=-2q^2+400q¤ ; ¤a=-2<0¤ : maximum en ¤q=-\dfrac{400}{2\times(-2)}=100¤.</p><p>¤R(100)=-20000+40000=20\,000¤ $.</p>` }] }
    ]
  };
  const ev1 = {
    id: "mev-1-1", title: "MÉTHODES QUANTITATIVES ET MATHÉMATIQUES", sub: "Évaluation d’entraînement n° 1 · Chapitre 1 : les fonctions", cover: cover("1 h 30"),
    intro: "Sujet d’entraînement sur le chapitre 1 uniquement. Écris sous chaque question, puis ouvre la correction : elle s’affiche à droite de ta copie.",
    ex: [
      { h: "EXERCICE 1. DOMAINES DE DÉFINITION", pts: "4 points", items: [
        { q: H`<p>a. ¤f(x)=\dfrac{3x+1}{x^2-5x+6}¤</p>`, pt: "1,5 pt", z: .35, c: H`<p>¤x^2-5x+6=0¤ : ¤\Delta=25-24=1¤, ¤x_1=\dfrac{5+1}{2}=3¤, ¤x_2=\dfrac{5-1}{2}=2¤.</p><p>¤D_f=\mathbb{R}\setminus\{2\,;3\}¤</p>` },
        { q: H`<p>b. ¤g(x)=\sqrt{4-2x}¤</p>`, pt: "1 pt", z: .25, c: H`<p>¤4-2x\geq 0 \iff x\leq 2¤</p><p>¤D_g=\,]-\infty\,;2]¤</p>` },
        { q: H`<p>c. ¤h(x)=\sqrt{\dfrac{x+3}{x-1}}¤</p>`, pt: "1,5 pt", z: .45, c: signs(["−∞", "−3", "1", "+∞"], [["¤x+3¤", ["−", "0", "+", "", "+"]], ["¤x-1¤", ["−", "", "−", "0", "+"]], ["=¤\\frac{x+3}{x-1}¤", ["+", "0", "−", "||", "+"]]]) + H`<p>¤D_h=\,]-\infty\,;-3]\,\cup\,]1\,;+\infty[¤</p>` }] },
      { h: "EXERCICE 2. ÉGALITÉ ET VALEUR ABSOLUE", pts: "3 points", items: [
        { q: H`<p>a. Les fonctions ¤f(x)=\dfrac{x^2-9}{x-3}¤ et ¤g(x)=x+3¤ sont-elles égales ? Justifier.</p>`, pt: "1,5 pt", z: .35, c: H`<p>¤D_f=\mathbb{R}\setminus\{3\}¤ et ¤D_g=\mathbb{R}¤ : les domaines sont différents, donc ¤f¤ n’est pas égale à ¤g¤ (même si ¤f(x)=x+3¤ pour ¤x\neq 3¤).</p>` },
        { q: H`<p>b. Écrire ¤k(x)=|3x+6|¤ sans valeur absolue, puis calculer ¤k(-4)¤ et ¤k(0)¤.</p>`, pt: "1,5 pt", z: .4, c: H`<p>¤3x+6\geq 0 \iff x\geq -2¤.</p>¤¤k(x)=\begin{cases}3x+6 & \text{si } x\geq -2\\ -3x-6 & \text{si } x<-2\end{cases}¤¤<p>¤k(-4)=12-6=6¤ ; ¤k(0)=6¤.</p>` }] },
      { h: "EXERCICE 3. COMBINAISONS ET COMPOSÉE", pts: "4 points", intro: H`<p>Soient ¤f(x)=2x-1¤ et ¤g(x)=x^2+3¤.</p>`, items: [
        { q: H`<p>a. Déterminer ¤(f+g)(x)¤, ¤(fg)(x)¤ et ¤\left(\dfrac{f}{g}\right)(x)¤ et leur domaine.</p>`, pt: "2 pts", z: .5, c: H`<p>¤(f+g)(x)=x^2+2x+2¤, ¤D=\mathbb{R}¤</p><p>¤(fg)(x)=(2x-1)(x^2+3)=2x^3-x^2+6x-3¤, ¤D=\mathbb{R}¤</p><p>¤\left(\dfrac{f}{g}\right)(x)=\dfrac{2x-1}{x^2+3}¤ ; ¤x^2+3\geq 3>0¤ donc ¤D=\mathbb{R}¤.</p>` },
        { q: H`<p>b. Déterminer ¤(f\circ g)(x)¤ et ¤(g\circ f)(x)¤, puis ¤(f\circ g)(1)¤ et ¤(g\circ f)(1)¤. Que remarque-t-on ?</p>`, pt: "2 pts", z: .5, c: H`<p>¤(f\circ g)(x)=f(x^2+3)=2(x^2+3)-1=2x^2+5¤</p><p>¤(g\circ f)(x)=g(2x-1)=(2x-1)^2+3=4x^2-4x+4¤</p><p>¤(f\circ g)(1)=7¤ et ¤(g\circ f)(1)=4¤ : ¤f\circ g\neq g\circ f¤, la composée n’est pas commutative.</p>` }] },
      { h: "EXERCICE 4. FONCTION QUADRATIQUE ET RÉCIPROQUE", pts: "5 points", intro: H`<p>Soit ¤f(x)=x^2-4x+1¤.</p>`, items: [
        { q: H`<p>a. Déterminer le sommet de la parabole et ses points d’intersection avec les axes.</p>`, pt: "1,5 pt", z: .5, c: H`<p>¤a=1>0¤ : minimum en ¤x=-\dfrac{b}{2a}=2¤, ¤f(2)=4-8+1=-3¤ : sommet ¤(2\,;-3)¤.</p><p>¤\Delta=16-4=12¤ : ¤x_{1,2}=\dfrac{4\pm\sqrt{12}}{2}=2\pm\sqrt{3}¤ (≈ 0,27 et 3,73).</p><p>¤f(0)=1¤ : point ¤(0\,;1)¤.</p>` },
        { q: H`<p>b. Sur quels intervalles ¤f¤ admet-elle une réciproque ? Quel est son <i>range</i> ?</p>`, pt: "1 pt", z: .3, c: H`<p>¤f¤ est continue et strictement décroissante sur ¤]-\infty\,;2]¤, strictement croissante sur ¤[2\,;+\infty[¤ : elle admet une réciproque sur chacun de ces intervalles.</p><p>Range : ¤f(\mathbb{R})=[-3\,;+\infty[¤.</p>` },
        { q: H`<p>c. Écrire ¤f¤ sous la forme ¤a(x-\alpha)^2+\beta¤.</p>`, pt: "0,5 pt", z: .2, c: H`<p>¤\alpha=2¤, ¤\beta=f(2)=-3¤ : ¤f(x)=(x-2)^2-3¤.</p>` },
        { q: H`<p>d. Déterminer ¤f^{-1}¤ sur ¤[2\,;+\infty[¤ puis sur ¤]-\infty\,;2]¤ (préciser les ensembles de départ et d’arrivée).</p>`, pt: "2 pts", z: .7, c: H`¤¤y=(x-2)^2-3 \iff y+3=(x-2)^2 \iff \sqrt{y+3}=|x-2|¤¤<p>Sur ¤[2\,;+\infty[¤ : ¤x-2\geq 0¤ donc ¤x=2+\sqrt{y+3}¤ : ¤f^{-1}(x)=2+\sqrt{x+3}¤, de ¤[-3\,;+\infty[¤ vers ¤[2\,;+\infty[¤.</p><p>Sur ¤]-\infty\,;2]¤ : ¤x-2\leq 0¤ donc ¤x=2-\sqrt{y+3}¤ : ¤f^{-1}(x)=2-\sqrt{x+3}¤, de ¤[-3\,;+\infty[¤ vers ¤]-\infty\,;2]¤.</p>` }] },
      { h: "EXERCICE 5. APPLICATION À L’ÉCONOMIE", pts: "4 points", intro: H`<p>La demande d’un produit est ¤q=-20p+2000¤, où ¤p¤ est le prix unitaire (en $). Le coût fixe est de 5 000 $ et le coût de fabrication par unité de 30 $.</p>`, items: [
        { q: H`<p>a. Exprimer le revenu ¤R(p)¤ et le coût total ¤C_T(p)¤ en fonction de ¤p¤.</p>`, pt: "1,5 pt", z: .4, c: H`<p>¤R(p)=p\times q=p(-20p+2000)=-20p^2+2000p¤</p><p>¤C_T=5000+30q=5000+30(-20p+2000)=-600p+65000¤</p>` },
        { q: H`<p>b. En déduire le profit ¤\Pi(p)¤, le prix qui le maximise, le profit maximal et la quantité vendue à ce prix.</p>`, pt: "2,5 pts", z: .6, c: H`<p>¤\Pi(p)=-20p^2+2000p-(-600p+65000)=-20p^2+2600p-65000¤</p><p>¤a=-20<0¤ : maximum en ¤p=-\dfrac{2600}{2\times(-20)}=65¤ $.</p><p>¤\Pi(65)=-20\times 65^2+2600\times 65-65000=19\,500¤ $.</p><p>¤q=-20\times 65+2000=700¤ unités.</p>` }] }
    ]
  };
  const ev2 = {
    id: "mev-1-2", title: "MÉTHODES QUANTITATIVES ET MATHÉMATIQUES", sub: "Évaluation d’entraînement n° 2 · Chapitre 1 : les fonctions", cover: cover("1 h 30"),
    intro: "Deuxième sujet d’entraînement sur le chapitre 1. Écris sous chaque question, puis ouvre la correction à droite.",
    ex: [
      { h: "EXERCICE 1. DOMAINES DE DÉFINITION", pts: "3 points", items: [
        { q: H`<p>a. ¤f(x)=\dfrac{5}{2x+8}¤</p>`, pt: "0,5 pt", z: .2, c: H`<p>¤2x+8\neq 0 \iff x\neq -4¤ : ¤D_f=\mathbb{R}\setminus\{-4\}¤</p>` },
        { q: H`<p>b. ¤g(x)=\sqrt{x^2-x-12}¤</p>`, pt: "1,5 pt", z: .4, c: H`<p>¤\Delta=1+48=49¤, racines ¤\dfrac{1-7}{2}=-3¤ et ¤\dfrac{1+7}{2}=4¤ : ¤x^2-x-12=(x+3)(x-4)¤.</p><p>¤a=1>0¤ : positif à l’extérieur des racines. ¤D_g=\,]-\infty\,;-3]\,\cup\,[4\,;+\infty[¤</p>` },
        { q: H`<p>c. ¤h(x)=\dfrac{x+1}{x^2+1}¤</p>`, pt: "1 pt", z: .2, c: H`<p>¤x^2+1=0¤ est impossible (¤x^2\geq 0¤) : ¤D_h=\mathbb{R}¤</p>` }] },
      { h: "EXERCICE 2. VALEUR ABSOLUE ET ÉGALITÉ", pts: "4 points", items: [
        { q: H`<p>a. Écrire ¤f(x)=|x+2|¤ sans valeur absolue et dresser un tableau de valeurs (¤x=-4,\,-2,\,0,\,2¤). Décrire sa courbe.</p>`, pt: "2,5 pts", z: .6, c: H`¤¤f(x)=\begin{cases}x+2 & \text{si } x\geq -2\\ -x-2 & \text{si } x<-2\end{cases}¤¤<p>¤f(-4)=2¤, ¤f(-2)=0¤, ¤f(0)=2¤, ¤f(2)=4¤.</p><p>Courbe en « V » de sommet ¤(-2\,;0)¤ : deux demi-droites de pentes ¤-1¤ et ¤1¤.</p>` + plot({ x: [-5, 3], y: [-1, 5], grid: true, tx: [-4, -2, 2], ty: [2, 4], c: [{ f: x => Math.abs(x + 2), k: "acc" }], h: 200, w: 300 }) },
        { q: H`<p>b. Les fonctions ¤f(x)=\sqrt{(x-1)^2}¤ et ¤g(x)=x-1¤ sont-elles égales ?</p>`, pt: "1,5 pt", z: .3, c: H`<p>¤D_f=D_g=\mathbb{R}¤ mais ¤f(0)=\sqrt{1}=1¤ et ¤g(0)=-1¤ : ¤f\neq g¤ (en fait ¤f(x)=|x-1|¤).</p>` }] },
      { h: "EXERCICE 3. COMPOSÉE ET RÉCIPROQUE AFFINE", pts: "4 points", intro: H`<p>Soient ¤f(x)=\dfrac{1}{x}¤ et ¤g(x)=3x-2¤.</p>`, items: [
        { q: H`<p>a. Déterminer ¤(f\circ g)(x)¤ et ¤(g\circ f)(x)¤ avec leur domaine.</p>`, pt: "2 pts", z: .45, c: H`<p>¤(f\circ g)(x)=\dfrac{1}{3x-2}¤, ¤D=\mathbb{R}\setminus\left\{\tfrac{2}{3}\right\}¤</p><p>¤(g\circ f)(x)=\dfrac{3}{x}-2=\dfrac{3-2x}{x}¤, ¤D=\mathbb{R}^*¤</p>` },
        { q: H`<p>b. Justifier que ¤g¤ admet une réciproque sur ¤\mathbb{R}¤, la déterminer, puis vérifier que ¤g\circ g^{-1}(x)=x¤.</p>`, pt: "2 pts", z: .45, c: H`<p>¤g¤ est affine avec ¤a=3\neq 0¤ : continue et strictement croissante sur ¤\mathbb{R}¤, donc <i>one to one</i>.</p><p>¤g^{-1}(x)=\dfrac{1}{3}x+\dfrac{2}{3}=\dfrac{x+2}{3}¤</p><p>¤g\circ g^{-1}(x)=3\times\dfrac{x+2}{3}-2=x¤.</p>` }] },
      { h: "EXERCICE 4. FONCTION QUADRATIQUE", pts: "5 points", intro: H`<p>Soit ¤f(x)=-2x^2+8x-6¤.</p>`, items: [
        { q: H`<p>a. Calculer ¤\Delta¤, les racines, le sommet et ¤f(0)¤. Tracer l’allure de la courbe.</p>`, pt: "2 pts", z: .6, c: H`<p>¤\Delta=64-48=16¤ ; ¤x_1=\dfrac{-8+4}{-4}=1¤, ¤x_2=\dfrac{-8-4}{-4}=3¤.</p><p>¤a<0¤ : maximum en ¤x=-\dfrac{8}{-4}=2¤, ¤f(2)=-8+16-6=2¤ ; ¤f(0)=-6¤.</p>` + plot({ x: [-0.5, 4.5], y: [-6.5, 3], grid: true, tx: [1, 2, 3, 4], ty: [-6, -4, -2, 2], c: [{ f: x => -2 * x * x + 8 * x - 6, k: "acc" }], p: [{ x: 2, y: 2 }], h: 210, w: 300 }) },
        { q: H`<p>b. Donner les intervalles où ¤f¤ admet une réciproque, son <i>range</i> et sa forme canonique.</p>`, pt: "1 pt", z: .35, c: H`<p>Strictement croissante sur ¤]-\infty\,;2]¤, strictement décroissante sur ¤[2\,;+\infty[¤ (continue) : réciproque sur chacun. Range ¤]-\infty\,;2]¤.</p><p>¤f(x)=-2(x-2)^2+2¤</p>` },
        { q: H`<p>c. Déterminer ¤f^{-1}¤ sur ¤[2\,;+\infty[¤.</p>`, pt: "2 pts", z: .55, c: H`¤¤y=-2(x-2)^2+2 \iff (x-2)^2=\frac{2-y}{2} \iff |x-2|=\sqrt{\frac{2-y}{2}}¤¤<p>Sur ¤[2\,;+\infty[¤, ¤x-2\geq 0¤ : ¤x=2+\sqrt{\dfrac{2-y}{2}}¤.</p><p>¤f^{-1}(x)=2+\sqrt{\dfrac{2-x}{2}}¤, de ¤]-\infty\,;2]¤ vers ¤[2\,;+\infty[¤.</p>` }] },
      { h: "EXERCICE 5. COÛT ET REVENU", pts: "4 points", items: [
        { q: H`<p>a. Le coût variable unitaire d’un article est ¤c=3q-90¤ et le coût fixe est de 1 200 $. Déterminer la quantité qui minimise le coût total et ce coût.</p>`, pt: "2 pts", z: .45, c: H`<p>¤C_T(q)=q(3q-90)+1200=3q^2-90q+1200¤</p><p>¤a=3>0¤ : minimum en ¤q=\dfrac{90}{6}=15¤ ; ¤C_T(15)=675-1350+1200=525¤ $.</p>` },
        { q: H`<p>b. La demande d’un autre produit est ¤p=-4q+800¤. Déterminer la quantité qui maximise le revenu et le revenu maximal.</p>`, pt: "2 pts", z: .45, c: H`<p>¤R(q)=pq=-4q^2+800q¤ ; ¤a<0¤ : maximum en ¤q=\dfrac{800}{8}=100¤.</p><p>¤R(100)=-40000+80000=40\,000¤ $ (prix ¤p=400¤ $).</p>` }] }
    ]
  };

  return { fid: "maths-ch1", label: "Chapitre 1", title: "Les fonctions", sections: S, parts, flashcards, ess, quick: ev0, evals: [ev1, ev2] };
};
