/* Maths · Chapitre 6 : optimisation d'une fonction à plusieurs variables */
MATHS.ch["maths-6"] = function () {
  const { H, box, exemple, exoHTML: X, plot } = MATHS;

  /* ===================== EXERCICES ===================== */
  const E = {};
  E.prod = { id: "prod", kind: "Exemple", t: "", q: H`<p>La fonction de production d’une entreprise est ¤P=\sqrt{k\ell}¤ (¤k¤ : capital ; ¤\ell¤ : <i>labour</i>, travail). Déterminer les fonctions de production marginale quand ¤\ell=400¤ et ¤k=16¤.</p>`,
    a: H`<p>¤P=f(k,\ell)¤. Les fonctions de production marginale sont ¤\dfrac{\partial P}{\partial k}¤ et ¤\dfrac{\partial P}{\partial \ell}¤.</p>
<p><b>Calcul de ¤\dfrac{\partial P}{\partial k}¤</b> (rappel : ¤(\sqrt{u})'=\dfrac{u'}{2\sqrt{u}}¤) :</p>¤¤\frac{\partial P}{\partial k}=\frac{\partial}{\partial k}\left(\sqrt{k\ell}\right)=\frac{\frac{\partial}{\partial k}(k\ell)}{2\sqrt{k\ell}}=\frac{\ell}{2\sqrt{k\ell}}\qquad\qquad \frac{\partial P}{\partial \ell}=\frac{k}{2\sqrt{k\ell}}¤¤
¤¤\left.\frac{\partial P}{\partial k}\right|_{\ell=400,\,k=16}=\frac{400}{2\sqrt{400\times 16}}=\frac{5}{2}=2{,}5\qquad \left.\frac{\partial P}{\partial \ell}\right|_{\ell=400,\,k=16}=\frac{16}{2\sqrt{400\times 16}}=\frac{1}{10}=0{,}1¤¤
<p><b>Interprétation</b> : si ¤\ell=400¤ et ¤k=16¤, augmenter ¤\ell¤ à 401 en maintenant ¤k¤ à 16 augmentera la production d’environ ¤\tfrac{1}{10}¤. Mais si on augmente ¤k¤ à 17 en maintenant ¤\ell¤ à 400, la production augmentera d’environ ¤\tfrac{5}{2}¤.</p>` };
  E.b1 = { id: "b1", t: "", q: H`<p>Soit ¤z=f(x,y)=x^2+xy^2¤. Déterminer le domaine de définition puis les dérivées partielles d’ordre 1 ¤f_x(x,y)¤ et ¤f_y(x,y)¤.</p>`,
    a: H`<p>¤x\in\mathbb{R}¤ et ¤y\in\mathbb{R}¤ : ¤D_f(x,y)=\{(x,y)\ |\ x\in\mathbb{R}\ \text{et}\ y\in\mathbb{R}\}=\mathbb{R}\times\mathbb{R}¤.</p>
<p>Pour déterminer ¤f_x(x,y)¤, on considère ¤y¤ constante et on dérive par rapport à ¤x¤ :</p>¤¤f_x(x,y)=(x^2)'+y^2\times(x)'=2x+y^2¤¤
<p>Pour déterminer ¤f_y(x,y)¤, on considère ¤x¤ constante et on dérive par rapport à ¤y¤ :</p>¤¤f_y(x,y)=0+x\times(y^2)'=x\times 2y=2xy¤¤` };
  E.b2 = { id: "b2", t: "", q: H`<p>Soit ¤z=f(x,y)=\dfrac{x^2}{y^2}¤. Déterminer le domaine de définition de ¤f(x,y)¤, puis calculer les dérivées partielles d’ordre 1 ¤f_x(x,y)¤ et ¤f_y(x,y)¤.</p>`,
    a: H`<p><b>Domaine de définition</b> : ¤x\in\mathbb{R}¤ et ¤y\in\mathbb{R}^*¤ (car le dénominateur doit être différent de 0).</p>¤¤D_f(x,y)=\{(x,y)\ |\ x\in\mathbb{R}\ \text{et}\ y\in\mathbb{R}^*\}=\mathbb{R}\times\mathbb{R}^*¤¤<p>Graphiquement : le plan privé de l’axe ¤y=0¤ (l’axe des abscisses).</p>
<p><b>Dérivées partielles</b> :</p>¤¤f_x(x,y)=\frac{2x}{y^2}\qquad\qquad f_y(x,y)=x^2\times\frac{-2}{y^3}=\frac{-2x^2}{y^3}¤¤` };
  E.e1 = { id: "e1", t: "1 p. 753", q: H`<p>Soit ¤f(x,y)=2x^2+3xy+4y^2+5x+6y-7¤. Déterminer les dérivées partielles d’ordre 1 ¤f_x(x,y)¤ et ¤f_y(x,y)¤.</p>`,
    a: H`<p>¤D_f(x,y)=\mathbb{R}\times\mathbb{R}¤</p>¤¤f_x(x,y)=4x+3y+5\qquad\qquad f_y(x,y)=3x+8y+6¤¤` };
  E.e7 = { id: "e7", t: "7 p. 753", q: H`<p>Soit ¤g(p,q)=\sqrt{pq}¤. Déterminer les dérivées partielles d’ordre 1.</p>`,
    a: H`¤¤g_p(p,q)=\frac{\sqrt{q}}{2\sqrt{p}}=\frac{q}{2\sqrt{pq}}\qquad\qquad g_q(p,q)=\frac{\sqrt{p}}{2\sqrt{q}}=\frac{p}{2\sqrt{pq}}¤¤` };
  E.e9 = { id: "e9", t: "9 p. 753", q: H`<p>Soit ¤h(s,t)=\dfrac{s^2+1}{t^2-1}=\dfrac{1}{t^2-1}(s^2+1)¤ (¤s¤ en abscisse, ¤t¤ en ordonnée). Déterminer le domaine de définition, puis calculer les dérivées partielles d’ordre 1 de ¤h(s,t)¤.</p>`,
    a: H`<p><b>Domaine de définition</b> : ¤s\in\mathbb{R}¤ ; ¤t^2-1=0¤ ssi ¤(t-1)(t+1)=0 \iff t=1¤ ou ¤t=-1¤.</p>¤¤D_h(s,t)=\mathbb{R}\times\mathbb{R}\setminus\{1,-1\}¤¤
<p>¤t=1¤ et ¤t=-1¤ sont des droites horizontales : le domaine est le plan privé des droites d’équation ¤t=1¤ et ¤t=-1¤.</p>` +
      plot({ x: [-3, 3], y: [-2, 2], xl: "s", yl: "t", ty: [1, -1], c: [{ f: () => 1, k: "p", dash: true, lab: "t = 1", at: [2.2, 1.2] }, { f: () => -1, k: "p", dash: true, lab: "t = −1", at: [2.1, -0.8] }], h: 200, w: 320 }) +
      H`<p><b>Dérivées partielles</b> :</p>¤¤h_s(s,t)=\frac{2s}{t^2-1}\qquad\qquad h_t(s,t)=\frac{-2t}{(t^2-1)^2}\times(s^2+1)=\frac{-2t(s^2+1)}{(t^2-1)^2}¤¤` };
  E.prod2 = { id: "prod2", kind: "Exemple", t: "", q: H`<p>¤P=\sqrt{\ell k}¤ (fonction de production), où ¤\ell¤ est le travail et ¤k¤ le capital. Calculer les fonctions de production marginales ¤\dfrac{\partial P}{\partial \ell}¤ et ¤\dfrac{\partial P}{\partial k}¤, puis leurs valeurs en ¤\ell=400¤, ¤k=16¤.</p>`,
    a: H`¤¤\frac{\partial P}{\partial k}=\frac{\frac{\partial}{\partial k}(k\ell)}{2\sqrt{k\ell}}=\frac{\sqrt{\ell}}{2\sqrt{k}}\qquad\qquad \frac{\partial P}{\partial \ell}=\frac{\sqrt{k}}{2\sqrt{\ell}}¤¤
¤¤\left.\frac{\partial P}{\partial \ell}\right|_{\ell=400,\,k=16}=\frac{1}{10}\qquad\qquad \left.\frac{\partial P}{\partial k}\right|_{\ell=400,\,k=16}=\frac{5}{2}¤¤<p>Même interprétation que dans l’exemple du A.</p>` };
  E.conc = { id: "conc", t: "", q: H`<p>On donne ¤q_A=\dfrac{50\sqrt[3]{p_B}}{\sqrt{p_A}}¤ et ¤q_B=\dfrac{75\,p_A}{\sqrt[3]{p_B^{\,2}}}¤. Déterminer si les produits A et B sont concurrents ou complémentaires.</p>`,
    a: H`¤¤q_A=\frac{50\times p_B^{1/3}}{p_A^{1/2}}\qquad\qquad q_B=\frac{75\,p_A}{p_B^{2/3}}¤¤
¤¤\frac{\partial q_A}{\partial p_B}=50\times\frac{1}{3}\times p_B^{\frac{1}{3}-1}\times p_A^{-1/2}=\frac{50}{3}\,p_B^{-2/3}\,p_A^{-1/2}>0¤¤
¤¤\frac{\partial q_B}{\partial p_A}=75\times p_B^{-2/3}>0¤¤<p>Donc les 2 produits sont <b>concurrents</b>.</p>` };
  E.o2a = { id: "o2a", kind: "Exemple", t: "", q: H`<p>Soit ¤z=f(x,y)=x^2y+x^2y^2¤.</p><ol type="a"><li>Calculer les dérivées partielles d’ordre 1.</li><li>Calculer les dérivées partielles d’ordre 2.</li></ol>`,
    a: H`<p><b>a)</b> ¤f_x(x,y)=2xy+2xy^2¤ ; ¤f_y(x,y)=x^2+2yx^2¤</p><p><b>b)</b> Il y a 4 dérivées partielles d’ordre 2 :</p>¤¤f_{xx}(x,y)=2y+2y^2\qquad f_{yy}(x,y)=2x^2\qquad f_{xy}(x,y)=2x+4xy\qquad f_{yx}(x,y)=2x+4xy¤¤` };
  E.e761a = { id: "e761a", t: "1 p. 761", q: H`<p>Soit ¤f(x,y)=3xy^2¤. Calculer les dérivées partielles d’ordre 2.</p>`,
    a: H`¤¤f_x(x,y)=3y^2\qquad f_y(x,y)=6xy¤¤¤¤f_{xx}(x,y)=0\qquad f_{xy}(x,y)=6y\qquad f_{yy}(x,y)=6x\qquad f_{yx}(x,y)=6y¤¤` };
  E.e761b = { id: "e761b", t: "5 p. 761", q: H`<p>Soit ¤f(x,y)=9e^{2xy}¤. Calculer les dérivées partielles d’ordre 2.</p>`,
    a: H`¤¤f_x(x,y)=9\times 2y\,e^{2xy}=18y\,e^{2xy}\qquad f_y(x,y)=18x\,e^{2xy}¤¤
¤¤f_{xx}(x,y)=2y\times 18y\,e^{2xy}=36y^2e^{2xy}\qquad f_{yy}(x,y)=36x^2e^{2xy}¤¤
<p>Pour ¤f_{xy}¤, on dérive ¤f_x=18y\,e^{2xy}¤ par rapport à ¤y¤ (produit de ¤18y¤ et de ¤e^{2xy}¤) :</p>¤¤f_{xy}(x,y)=18e^{2xy}+18y\times 2x\,e^{2xy}=(18+36xy)\,e^{2xy}=f_{yx}(x,y)¤¤` };
  E.pc1 = { id: "pc1", kind: "Exemple", t: "", q: H`<p>Soit ¤z=f(x,y)=2x^2+y^2-2xy+5x-3y+1¤. Déterminer le(s) point(s) critique(s) de ¤f(x,y)¤.</p>`,
    a: H`<p>On doit résoudre le système suivant :</p>¤¤(S)\begin{cases}f_x(x,y)=0\\ f_y(x,y)=0\end{cases}\iff\begin{cases}4x-2y+5=0\\ 2y-2x-3=0\end{cases}\iff\begin{cases}4x-2y=-5 & L_1\\ 2x=-2 & L_2\leftarrow L_1+L_2\end{cases}¤¤
<p>¤x=-1¤, puis ¤-4-2y=-5 \iff y=\tfrac{1}{2}¤.</p><p><b>Conclusion</b> : le point de coordonnées ¤\left(-1,\tfrac{1}{2}\right)¤ est un point critique de ¤f¤.</p>` };
  E.pc2 = { id: "pc2", kind: "Exemple", t: "2", q: H`<p>Soit ¤f(\ell,k)=\ell^3+k^3-\ell k¤. Déterminer le(s) point(s) critique(s).</p>`,
    a: H`<p>¤f_\ell(\ell,k)=3\ell^2-k¤ ; ¤f_k(\ell,k)=3k^2-\ell¤. On résout :</p>¤¤\begin{cases}3\ell^2-k=0 & (L_1)\\ 3k^2-\ell=0 & (L_2)\end{cases}¤¤
<p>On remarque que ce n’est pas un système linéaire. ¤(L_1)\Rightarrow k=3\ell^2¤ ; dans ¤(L_2)¤, on remplace ¤k¤ par ¤3\ell^2¤ :</p>
¤¤\begin{aligned}3\times(3\ell^2)^2-\ell=0&\iff 27\ell^4-\ell=0\iff \ell(27\ell^3-1)=0\\&\iff \ell=0\ \text{ou}\ \ell^3=\tfrac{1}{27}\iff \ell=0\ \text{ou}\ \ell=\left(\tfrac{1}{27}\right)^{1/3}=\tfrac{1}{3}\end{aligned}¤¤
<p>Si ¤\ell=0¤ : ¤k=3\times 0^2=0¤. Si ¤\ell=\tfrac{1}{3}¤ : ¤k=3\times\left(\tfrac{1}{3}\right)^2=\tfrac{1}{3}¤.</p><p>2 points critiques : ¤(0,0)¤ et ¤\left(\tfrac{1}{3},\tfrac{1}{3}\right)¤.</p>` };
  E.n1 = { id: "n1", kind: "Exemple", t: "1", q: H`<p>Soit ¤z=f(x,y)=y^2-x^2¤. Déterminer le(s) point(s) critique(s) de ¤f(x,y)¤ et leur nature.</p>`,
    a: H`<p><b>Dérivées partielles</b> : ¤f_x(x,y)=-2x¤ ; ¤f_y(x,y)=2y¤.</p><p>Pour connaître les points critiques, on résout ¤(S)\begin{cases}-2x=0\\ 2y=0\end{cases}\iff\begin{cases}x=0\\ y=0\end{cases}¤ : l’unique point critique est ¤(0,0)¤.</p>
<p>¤f_{xx}(x,y)=-2¤ ; ¤f_{yy}(x,y)=2¤ ; ¤f_{xy}(x,y)=0¤ ; ¤D(x,y)=-2\times 2-0^2=-4¤.</p><p>Donc ¤D(0,0)=-4<0¤ : le point ¤(0,0)¤ est un <b>point selle</b>.</p>` };
  E.n2 = { id: "n2", kind: "Exemple", t: "2", q: H`<p>Soit ¤z=f(x,y)=x^3+y^3-xy¤. Déterminer les points critiques et leur nature.</p>`,
    a: H`<p>¤f_x(x,y)=3x^2-y¤ ; ¤f_y(x,y)=3y^2-x¤ ; ¤f_{xx}(x,y)=6x¤ ; ¤f_{yy}(x,y)=6y¤ ; ¤f_{xy}(x,y)=-1¤.</p>
<p>Pour trouver les points critiques, on résout :</p>¤¤(S)\begin{cases}3x^2-y=0\\ -x+3y^2=0\end{cases}\iff\begin{cases}y=3x^2 & (L_1)\\ -x+3y^2=0 & (L_2)\end{cases}¤¤
¤¤\begin{aligned}(L_2):\ -x+3(3x^2)^2=0&\iff -x+27x^4=0\iff x(27x^3-1)=0\\&\iff x=0\ \text{ou}\ x=\tfrac{1}{3}\end{aligned}¤¤
<p>On détermine les ¤y¤ correspondants : les points critiques associés sont ¤(0,0)¤ et ¤\left(\tfrac{1}{3},\tfrac{1}{3}\right)¤.</p>
<p>¤D(x,y)=(6x\times 6y)-(-1)^2=36xy-1¤.</p><ul><li>¤D(0,0)=0-1=-1<0¤ : ¤(0,0)¤ est un point selle.</li><li>¤D\left(\tfrac{1}{3},\tfrac{1}{3}\right)=2\times 2-1=3>0¤ et ¤f_{xx}\left(\tfrac{1}{3},\tfrac{1}{3}\right)=2>0¤ : ¤\left(\tfrac{1}{3},\tfrac{1}{3}\right)¤ est un minimum local de ¤f¤.</li></ul>` };
  E.e767 = { id: "e767", t: "6 p. 767", q: H`<p>Soit ¤P=f(\ell,k)=0{,}54\ell^2-0{,}02\ell^3+1{,}89k^2-0{,}09k^3¤ la fonction de production d’une manufacture de jouets. Déterminer les valeurs de ¤\ell¤ et de ¤k¤ qui maximisent la fonction de production.</p>`,
    a: H`¤¤f_\ell(\ell,k)=1{,}08\ell-0{,}06\ell^2\qquad f_k(\ell,k)=3{,}78k-0{,}27k^2¤¤<p>Pour trouver les points critiques, on résout le système suivant :</p>
¤¤(S)\begin{cases}1{,}08\ell-0{,}06\ell^2=0\\ 3{,}78k-0{,}27k^2=0\end{cases}\iff\begin{cases}\ell(1{,}08-0{,}06\ell)=0\\ k(3{,}78-0{,}27k)=0\end{cases}\iff\begin{cases}\ell=0\ \text{ou}\ \ell=\frac{1{,}08}{0{,}06}=18\\ k=0\ \text{ou}\ k=\frac{3{,}78}{0{,}27}=14\end{cases}¤¤
<p>Les points critiques sont ¤(0,0)¤, ¤(0,14)¤, ¤(18,0)¤ et ¤(18,14)¤.</p>
¤¤f_{\ell\ell}(\ell,k)=1{,}08-0{,}12\ell\qquad f_{kk}(\ell,k)=3{,}78-0{,}54k\qquad f_{\ell k}(\ell,k)=0¤¤
¤¤D(\ell,k)=f_{\ell\ell}\times f_{kk}-(f_{\ell k})^2=(1{,}08-0{,}12\ell)(3{,}78-0{,}54k)¤¤
<p><b>Nature des points critiques</b></p><ul><li>¤D(0,0)=1{,}08\times 3{,}78=4{,}0824>0¤ et ¤f_{\ell\ell}(0,0)=1{,}08>0¤ : minimum local.</li><li>¤D(0,14)=1{,}08\times(-3{,}78)=-4{,}08<0¤ : point selle.</li><li>¤D(18,0)=-1{,}08\times 3{,}78=-4{,}08<0¤ : point selle.</li><li>¤D(18,14)=(-1{,}08)\times(-3{,}78)=4{,}08>0¤ et ¤f_{\ell\ell}(18,14)=-1{,}08<0¤ : maximum local.</li></ul>
<p>Les valeurs de ¤\ell¤ et de ¤k¤ qui maximisent la fonction de production sont ¤\ell=18¤ et ¤k=14¤.</p>` };
  E.lg1 = { id: "lg1", t: "", q: H`<p>Un consommateur dispose d’un revenu de 150 € qu’il souhaite consacrer à l’achat de 2 biens : le bien A, dont le prix unitaire est de 12 €, et le bien B, dont le prix unitaire est de 21 €. Les quantités consommées des 2 biens sont respectivement notées ¤x¤ et ¤y¤. Les préférences du consommateur sont représentées par la fonction d’utilité ¤U(x,y)=2xy+3x¤.</p><p>Déterminer les quantités ¤x¤ et ¤y¤ qui maximisent la satisfaction du consommateur sous la contrainte de son budget, en utilisant la méthode du multiplicateur de Lagrange. Interpréter le multiplicateur ¤\lambda¤.</p>`,
    a: H`<p><b>Contrainte budgétaire</b> : ¤12x+21y=150 \iff 12x+21y-150=0¤, donc ¤g(x,y)=12x+21y-150¤.</p>
<p><b>Problème avec contrainte</b> : ¤\max U(x,y)¤ SC ¤12x+21y-150=0¤.</p>
¤¤\begin{aligned}L(x,y,\lambda)&=U(x,y)-\lambda g(x,y)=2xy+3x-\lambda(12x+21y-150)\\&=2xy+3x-12\lambda x-21\lambda y+150\lambda\end{aligned}¤¤
<p><b>Points critiques de ¤L(x,y,\lambda)¤</b> :</p>¤¤\begin{cases}L_x=0\\ L_y=0\\ L_\lambda=0\end{cases}\iff\begin{cases}2y+3-12\lambda=0\\ 2x-21\lambda=0\\ -12x-21y+150=0\end{cases}¤¤
<p>La 2<sup>e</sup> équation donne ¤\lambda=\dfrac{2x}{21}¤. Dans la 1<sup>re</sup> : ¤2y+3=12\times\dfrac{2x}{21}=\dfrac{8x}{7} \iff y=\dfrac{4}{7}x-\dfrac{3}{2}¤. Dans la contrainte :</p>
¤¤12x+21\left(\frac{4}{7}x-\frac{3}{2}\right)=150\iff 24x-\frac{63}{2}=150\iff x=\frac{121}{16}\approx 7{,}56¤¤
¤¤y=\frac{4}{7}\times\frac{121}{16}-\frac{3}{2}=\frac{79}{28}\approx 2{,}82¤¤
<p><b>Conclusion</b> : le consommateur maximise sa satisfaction en achetant environ 7,56 unités de A et 2,82 unités de B. Il dépense la totalité de son revenu de 150 €.</p>
<p><b>Interprétation du multiplicateur de Lagrange ¤\lambda¤</b></p>¤¤U_{\max}=U\left(\tfrac{121}{16},\tfrac{79}{28}\right)\approx 65{,}36\qquad \lambda=\frac{2x}{21}=\frac{2}{21}\times\frac{121}{16}\approx 0{,}72¤¤
<p>On démontre que ¤\dfrac{dU_{\max}}{dR}\approx\lambda¤ (¤R¤ : le revenu). Quand ¤R¤ augmente d’une unité, en passant de 150 à 151 €, l’utilité maximale du consommateur augmentera d’environ 0,72 : ¤65{,}36\rightsquigarrow 65{,}36+0{,}72=66{,}08¤.</p>` };
  E.lg2 = { id: "lg2", t: "", q: H`<p>Une entreprise fabrique 2 produits A et B en quantités respectives ¤q_1¤ et ¤q_2¤. Le coût total de production des 2 produits est donné par la fonction suivante : ¤c(q_1,q_2)=2q_1^2+q_1q_2+q_2^2+200¤. L’entreprise doit satisfaire une demande totale de 200 unités, réparties entre les 2 produits. Déterminer les quantités ¤q_1¤ et ¤q_2¤ qui minimisent le coût total de production.</p>`,
    a: H`<p><b>Contrainte</b> : ¤q_1+q_2=200 \iff q_1+q_2-200=0¤, donc ¤g(q_1,q_2)=q_1+q_2-200¤.</p>
<p><b>Problème avec contrainte</b> : ¤\min c(q_1,q_2)=2q_1^2+q_1q_2+q_2^2+200¤ SC ¤q_1+q_2-200=0¤.</p>
¤¤L(q_1,q_2,\lambda)=2q_1^2+q_1q_2+q_2^2+200-\lambda(q_1+q_2-200)¤¤
¤¤\begin{cases}4q_1+q_2-\lambda=0\\ q_1+2q_2-\lambda=0\\ -q_1-q_2=-200\end{cases}\iff\begin{cases}4q_1+q_2-\lambda=0\\ 7q_2-3\lambda=0 & L_2\leftarrow 4L_2-L_1\\ -3q_2-\lambda=-800 & L_3\leftarrow 4L_3+L_1\end{cases}¤¤
¤¤\iff\begin{cases}4q_1+q_2-\lambda=0\\ 7q_2-3\lambda=0\\ -16\lambda=-5600 & L_3\leftarrow 7L_3+3L_2\end{cases}\iff\begin{cases}\lambda=350\\ q_2=150\\ q_1=50\end{cases}¤¤
<p><b>Conclusion</b> : les quantités qui minimisent le coût sont ¤q_1=50¤ et ¤q_2=150¤.</p>` };
  E.lg3 = { id: "lg3", t: "", q: H`<p>Un consommateur dispose d’un revenu de 48 € qu’il souhaite consacrer à l’achat de 2 biens A (¤p_A=2¤ €) et B (¤p_B=3¤ €). L’utilité est définie par ¤f(x,y)=x^3y^3¤. Déterminer les valeurs de ¤x¤ et ¤y¤ qui maximisent l’utilité sous la contrainte budgétaire.</p>`,
    a: H`<p><b>Contrainte</b> : ¤R=2x+3y \iff 48=2x+3y \iff g(x,y)=2x+3y-48¤.</p><p><b>Problème avec contrainte</b> : ¤\max f(x,y)=x^3y^3¤ SC ¤2x+3y-48=0¤.</p>
¤¤L(x,y,\lambda)=f(x,y)-\lambda g(x,y)=x^3y^3-\lambda(2x+3y-48)¤¤
¤¤\begin{cases}L_x=0\\ L_y=0\\ L_\lambda=0\end{cases}\iff\begin{cases}3x^2y^3-2\lambda=0\\ 3x^3y^2-3\lambda=0\\ 2x+3y-48=0\end{cases}\iff\begin{cases}3x^2y^3-2\lambda=0\\ \lambda=x^3y^2\\ 2x+3y-48=0\end{cases}¤¤
¤¤\iff\begin{cases}3x^2y^3-2x^3y^2=0\iff x^2y^2(3y-2x)=0\\ \lambda=x^3y^2\\ 2x+3y-48=0\end{cases}¤¤
<p>¤x=0¤ ou ¤y=0¤ donnent une utilité nulle ; on garde ¤3y-2x=0 \iff x=\tfrac{3}{2}y¤.</p>
<p><b>Autre méthode de résolution</b> : les deux premières équations donnent ¤\lambda=\tfrac{3}{2}x^2y^3¤ et ¤\lambda=x^3y^2¤ ; donc ¤(L_1)=(L_2)¤ :</p>
¤¤\frac{3}{2}x^2y^3=x^3y^2\iff\frac{3}{2}y=x¤¤¤¤(L_3):\ 2\times\frac{3}{2}y+3y-48=0\iff 6y=48\iff y=8\Rightarrow x=12¤¤
<p>Les valeurs qui maximisent l’utilité du consommateur sont ¤x=12¤ et ¤y=8¤ : ¤f_{\max}=f(12,8)=12^3\times 8^3=884\,736¤.</p>` };

  /* ===================== SYNTHÈSE ===================== */
  const S = [];
  S.push({ id: "intro", title: "I. Introduction", html:
    H`<p>Jusqu’ici, les fonctions dépendaient d’une seule variable. En économie, une quantité dépend souvent de plusieurs : la production dépend du capital <b>et</b> du travail, la demande d’un produit de son prix <b>et</b> du prix des autres. On étudie alors une fonction de deux variables ¤z=f(x,y)¤ en faisant varier <b>une variable à la fois</b>, l’autre restant fixe : c’est la dérivée partielle.</p>
<h3 class="mh3">A. Dérivée partielle d’ordre 1</h3>` +
    X(E.prod) +
    box("ret", H`<p>Les fonctions de production marginale sont</p>⟦⟦\frac{\partial P}{\partial k}\qquad\text{et}\qquad\frac{\partial P}{\partial \ell}⟧⟧<ul><li>¤\dfrac{\partial P}{\partial k}¤ : le taux de variation de ¤P¤ par rapport à ¤k¤ quand ¤\ell¤ est constant ;</li><li>¤\dfrac{\partial P}{\partial \ell}¤ : le taux de variation de ¤P¤ par rapport à ¤\ell¤ quand ¤k¤ est constant.</li></ul>`) +
    H`<h3 class="mh3">B. Exercices</h3><p>Méthode : pour calculer ¤f_x¤, on traite ¤y¤ comme une constante et on dérive par rapport à ¤x¤ ; pour ¤f_y¤, on fait l’inverse. Le domaine de définition est un ensemble de <b>couples</b> ¤(x,y)¤ : une partie du plan.</p>` +
    X(E.b1) +
    box("not", H`⟦⟦f_x(x,y)=\frac{\partial f(x,y)}{\partial x}\qquad\qquad f_y(x,y)=\frac{\partial f(x,y)}{\partial y}⟧⟧`, "Notation") +
    X(E.b2) + X(E.e1) + X(E.e7) + X(E.e9) +
    H`<h3 class="mh3">C. Application des dérivées partielles en économie</h3>` +
    box("def", H`<p>Soit ¤z=f(x,y)¤.</p><ul><li>⟦f_x(x,y)=\frac{\partial z}{\partial x}=\frac{\partial f(x,y)}{\partial x}⟧ est le taux de variation de ¤z¤ par rapport à ¤x¤ lorsque ¤y¤ est maintenu fixe.</li><li>⟦f_y(x,y)=\frac{\partial z}{\partial y}=\frac{\partial f(x,y)}{\partial y}⟧ est le taux de variation de ¤z¤ par rapport à ¤y¤ lorsque ¤x¤ est maintenu fixe.</li></ul>`) +
    X(E.prod2) +
    H`<h3 class="mh3">D. Produits compétitifs ou complémentaires</h3><p>Deux produits sont <b>concurrents</b> (ou substituables) quand l’un remplace l’autre : si le prix de B monte, on achète plus de A. Ils sont <b>complémentaires</b> quand on les utilise ensemble : si le prix de B monte, on achète moins de B, donc moins de A.</p>` +
    box("def", H`<p>Soit ¤q_A¤ la quantité demandée pour le produit A et ¤q_B¤ la quantité demandée pour le produit B ; soit ¤p_A¤ le prix unitaire du produit A et ¤p_B¤ le prix unitaire du produit B. On suppose que ¤q_A=f(p_A,p_B)¤ et ¤q_B=g(p_A,p_B)¤.</p><ul><li>A et B sont des produits <b>concurrents</b> ssi ⟦\frac{\partial q_A}{\partial p_B}>0\ \text{et}\ \frac{\partial q_B}{\partial p_A}>0⟧.</li><li>A et B sont des produits <b>complémentaires</b> ssi ⟦\frac{\partial q_A}{\partial p_B}<0\ \text{et}\ \frac{\partial q_B}{\partial p_A}<0⟧.</li></ul>`) +
    X(E.conc) });

  S.push({ id: "sans", title: "II. Optimisation d’une fonction à 2 variables sans contraintes", html:
    H`<p>Comme au chapitre 5, on cherche les extremums. Avec deux variables, un point critique annule les <b>deux</b> dérivées partielles, et ce sont les dérivées partielles d’ordre 2 qui indiquent s’il s’agit d’un maximum, d’un minimum ou d’un point selle.</p><h3 class="mh3">A. Dérivée partielle d’ordre 2</h3><p>On dérive une seconde fois ¤f_x¤ et ¤f_y¤, par rapport à ¤x¤ ou à ¤y¤ : il y a donc 4 dérivées partielles d’ordre 2.</p>` +
    X(E.o2a) + X(E.e761a) + X(E.e761b) +
    box("not", H`<p>Soit ¤z=f(x,y)¤.</p><div class="mtwo"><div>⟦⟦f_{xx}(x,y)=\frac{\partial^2 z}{\partial x^2}=\frac{\partial^2 f(x,y)}{\partial x^2}⟧⟧⟦⟦f_{yy}(x,y)=\frac{\partial^2 z}{\partial y^2}=\frac{\partial^2 f(x,y)}{\partial y^2}⟧⟧</div><div>⟦⟦f_{xy}(x,y)=\frac{\partial^2 z}{\partial x\,\partial y}=\frac{\partial^2 f(x,y)}{\partial x\,\partial y}⟧⟧⟦⟦f_{yx}(x,y)=\frac{\partial^2 z}{\partial y\,\partial x}=\frac{\partial^2 f(x,y)}{\partial y\,\partial x}⟧⟧</div></div>`, "Notation") +
    H`<p>On remarque dans les exemples que ¤f_{xy}=f_{yx}¤ : les deux dérivées croisées sont égales.</p><h3 class="mh3">B. Extremums relatifs, points critiques</h3>` +
    box("def", H`<p>Soit ¤z=f(x,y)¤. ¤(a,b)¤ est un point critique de ¤f(x,y)¤ ssi ¤(a,b)¤ est solution du système :</p>⟦⟦(S)\begin{cases}f_x(x,y)=0\\ f_y(x,y)=0\end{cases}⟧⟧`) +
    X(E.pc1) + X(E.pc2) +
    box("prop", H`<p>Soit ¤z=f(x,y)¤. Si ¤(a,b)¤ est un extremum de ¤f(x,y)¤, alors ¤(a,b)¤ est un point critique de ¤f(x,y)¤.</p><p>La réciproque est fausse : si ¤(a,b)¤ est un point critique de ¤f(x,y)¤, on ne peut pas affirmer que ¤(a,b)¤ est un extremum local.</p>`, "Proposition") +
    H`<p>On utilise les dérivées partielles d’ordre 2 pour déterminer la nature du point critique.</p>` +
    box("thm", H`⟦⟦D(x,y)=f_{xx}(x,y)\,f_{yy}(x,y)-\big(f_{xy}(x,y)\big)^2⟧⟧<p>Soit ¤(a,b)¤ un point critique de ¤f(x,y)¤.</p><ol><li>Si ⟦D(a,b)>0⟧ et ⟦f_{xx}(a,b)<0⟧, alors ¤(a,b)¤ est un <b>maximum local</b> de ¤f¤.</li><li>Si ⟦D(a,b)>0⟧ et ⟦f_{xx}(a,b)>0⟧, alors ¤(a,b)¤ est un <b>minimum local</b> de ¤f¤.</li><li>Si ⟦D(a,b)<0⟧, alors ¤(a,b)¤ est un <b>point selle</b> (<i>saddle point</i>).</li><li>Si ⟦D(a,b)=0⟧, on ne peut pas conclure.</li></ol>`, "Nature d’un point critique (test du D)") +
    H`<p>Un point selle ressemble à une selle de cheval : dans une direction la surface monte, dans l’autre elle descend. Ce n’est ni un maximum ni un minimum.</p>` +
    X(E.n1) + X(E.n2) + X(E.e767) });

  S.push({ id: "avec", title: "III. Optimisation d’une fonction à 2 variables avec contraintes (lagrangien)", html:
    H`<p>Souvent, les variables ne sont pas libres : un consommateur ne peut pas dépenser plus que son revenu, une entreprise doit produire une quantité donnée. On optimise alors sous une <b>contrainte</b>. La méthode de Lagrange transforme ce problème en un problème sans contrainte, que l’on sait résoudre (partie II).</p>` +
    box("def", H`<p>Soit ¤z=f(x,y)¤ une fonction à 2 variables et ¤g(x,y)¤ la contrainte.</p><p><b>Problème avec contrainte</b> : optimiser ¤f(x,y)¤ sous la contrainte ¤g(x,y)=0¤.</p><p>On transforme le problème avec contrainte en un problème <b>sans</b> contrainte en introduisant une 3<sup>e</sup> variable ¤\lambda¤ :</p>⟦⟦L(x,y,\lambda)=f(x,y)-\lambda\,g(x,y)⟧⟧<ul><li>¤L(x,y,\lambda)¤ : le <b>lagrangien</b> ;</li><li>¤\lambda¤ : le <b>multiplicateur de Lagrange</b>.</li></ul>`, "Le lagrangien") +
    box("met", H`<ol><li>Écrire la contrainte sous la forme ¤g(x,y)=0¤.</li><li>Écrire le lagrangien ¤L(x,y,\lambda)=f(x,y)-\lambda g(x,y)¤.</li><li>Chercher les points critiques de ¤L¤ : résoudre ¤L_x=0¤, ¤L_y=0¤, ¤L_\lambda=0¤ (la dernière équation redonne la contrainte).</li><li>Conclure et, si on le demande, interpréter ¤\lambda¤.</li></ol>`) +
    box("ret", H`<p>¤\lambda¤ mesure l’effet d’un relâchement de la contrainte : si le budget ¤R¤ augmente d’une unité, la valeur optimale varie d’environ ¤\lambda¤ :</p>⟦⟦\frac{dU_{\max}}{dR}\approx\lambda⟧⟧`, "Interprétation du multiplicateur") +
    X(E.lg1) + X(E.lg2) + X(E.lg3) });

  const parts = [
    { t: "I. Introduction", ex: [E.prod, E.b1, E.b2, E.e1, E.e7, E.e9, E.prod2, E.conc] },
    { t: "II. Optimisation sans contraintes", ex: [E.o2a, E.e761a, E.e761b, E.pc1, E.pc2, E.n1, E.n2, E.e767] },
    { t: "III. Optimisation avec contraintes (lagrangien)", ex: [E.lg1, E.lg2, E.lg3] }
  ];

  /* ===================== FLASHCARDS ===================== */
  const flashcards = [
    { tag: "Dérivée partielle", q: "Comment calculer ¤f_x(x,y)¤ et ¤f_y(x,y)¤ ?", a: "¤f_x¤ : ¤y¤ constante, on dérive par rapport à ¤x¤. ¤f_y¤ : ¤x¤ constante, on dérive par rapport à ¤y¤." },
    { tag: "Notation", q: "Autres écritures de ¤f_x(x,y)¤ et ¤f_y(x,y)¤ ?", a: "¤\\dfrac{\\partial f(x,y)}{\\partial x}=\\dfrac{\\partial z}{\\partial x}¤ et ¤\\dfrac{\\partial f(x,y)}{\\partial y}=\\dfrac{\\partial z}{\\partial y}¤." },
    { tag: "Économie", q: "Que mesure ¤\\dfrac{\\partial z}{\\partial x}¤ ?", a: "Le taux de variation de ¤z¤ par rapport à ¤x¤ lorsque ¤y¤ est maintenu fixe." },
    { tag: "Économie", q: "Fonctions de production marginale de ¤P(k,\\ell)¤ ?", a: "¤\\dfrac{\\partial P}{\\partial k}¤ et ¤\\dfrac{\\partial P}{\\partial \\ell}¤ : supplément de production pour une unité de capital (ou de travail) en plus, l’autre facteur fixé." },
    { tag: "Domaine", q: "Domaine de ¤f(x,y)=\\dfrac{x^2}{y^2}¤ ?", a: "¤\\mathbb{R}\\times\\mathbb{R}^*¤ : le plan privé de l’axe ¤y=0¤." },
    { tag: "Produits", q: "Produits concurrents ?", a: "¤\\dfrac{\\partial q_A}{\\partial p_B}>0¤ et ¤\\dfrac{\\partial q_B}{\\partial p_A}>0¤." },
    { tag: "Produits", q: "Produits complémentaires ?", a: "¤\\dfrac{\\partial q_A}{\\partial p_B}<0¤ et ¤\\dfrac{\\partial q_B}{\\partial p_A}<0¤." },
    { tag: "Ordre 2", q: "Les 4 dérivées partielles d’ordre 2 ?", a: "¤f_{xx}=\\dfrac{\\partial^2 f}{\\partial x^2}¤, ¤f_{yy}=\\dfrac{\\partial^2 f}{\\partial y^2}¤, ¤f_{xy}=\\dfrac{\\partial^2 f}{\\partial x\\partial y}¤, ¤f_{yx}=\\dfrac{\\partial^2 f}{\\partial y\\partial x}¤ (en pratique ¤f_{xy}=f_{yx}¤)." },
    { tag: "Point critique", q: "Point critique de ¤f(x,y)¤ ?", a: "¤(a,b)¤ solution de ¤\\begin{cases}f_x(x,y)=0\\\\f_y(x,y)=0\\end{cases}¤." },
    { tag: "Point critique", q: "Un point critique est-il toujours un extremum ?", a: "Non : un extremum est un point critique, mais la réciproque est fausse (ex. point selle)." },
    { tag: "Test du D", q: "Formule de ¤D(x,y)¤ ?", a: "¤D=f_{xx}f_{yy}-(f_{xy})^2¤" },
    { tag: "Test du D", q: "Nature d’un point critique ¤(a,b)¤ ?", a: "¤D>0¤, ¤f_{xx}<0¤ : max local ; ¤D>0¤, ¤f_{xx}>0¤ : min local ; ¤D<0¤ : point selle ; ¤D=0¤ : on ne conclut pas." },
    { tag: "Lagrange", q: "Lagrangien d’un problème « optimiser ¤f¤ sous ¤g(x,y)=0¤ » ?", a: "¤L(x,y,\\lambda)=f(x,y)-\\lambda g(x,y)¤, ¤\\lambda¤ : multiplicateur de Lagrange." },
    { tag: "Lagrange", q: "Système à résoudre ?", a: "¤L_x=0¤, ¤L_y=0¤, ¤L_\\lambda=0¤ (cette dernière redonne la contrainte)." },
    { tag: "Lagrange", q: "Interprétation de ¤\\lambda¤ ?", a: "¤\\dfrac{dU_{\\max}}{dR}\\approx\\lambda¤ : +1 € de revenu fait varier la valeur optimale d’environ ¤\\lambda¤." },
    { tag: "Lagrange", q: "Écrire une contrainte budgétaire avec revenu ¤R¤ et prix ¤p_A¤, ¤p_B¤ ?", a: "¤p_Ax+p_By=R \\iff g(x,y)=p_Ax+p_By-R=0¤." }
  ];

  /* ===================== FICHE DE RÉVISION ===================== */
  const ess = {
    idea: "Pour une fonction de deux variables, on dérive <b>une variable à la fois</b> (dérivées partielles). Les points critiques annulent ¤f_x¤ et ¤f_y¤ ; le <b>test du D</b> donne leur nature. Avec une contrainte, on passe par le <b>lagrangien</b> ¤L=f-\\lambda g¤.",
    blocks: [
      { k: "form", t: "Dérivées partielles", items: [["¤f_x¤", "¤\\frac{\\partial f}{\\partial x}¤ : ¤y¤ constante"], ["¤f_y¤", "¤\\frac{\\partial f}{\\partial y}¤ : ¤x¤ constante"], ["Ordre 2", "¤f_{xx}=\\frac{\\partial^2 f}{\\partial x^2}¤, ¤f_{yy}=\\frac{\\partial^2 f}{\\partial y^2}¤, ¤f_{xy}=f_{yx}=\\frac{\\partial^2 f}{\\partial x\\partial y}¤"], ["Production", "¤\\frac{\\partial P}{\\partial k}¤, ¤\\frac{\\partial P}{\\partial \\ell}¤ : marginales"]] },
      { k: "form", t: "Produits A et B", items: [["Concurrents", "¤\\frac{\\partial q_A}{\\partial p_B}>0¤ et ¤\\frac{\\partial q_B}{\\partial p_A}>0¤"], ["Complémentaires", "¤\\frac{\\partial q_A}{\\partial p_B}<0¤ et ¤\\frac{\\partial q_B}{\\partial p_A}<0¤"]] },
      { k: "form", t: "Sans contrainte", items: [["Point critique", "¤f_x=0¤ et ¤f_y=0¤"], ["¤D¤", "¤D=f_{xx}f_{yy}-(f_{xy})^2¤"], ["Max local", "¤D>0¤ et ¤f_{xx}<0¤"], ["Min local", "¤D>0¤ et ¤f_{xx}>0¤"], ["Selle", "¤D<0¤ ; ¤D=0¤ : pas de conclusion"]] },
      { k: "form", t: "Avec contrainte", items: [["Contrainte", "¤g(x,y)=0¤"], ["Lagrangien", "¤L(x,y,\\lambda)=f(x,y)-\\lambda g(x,y)¤"], ["Système", "¤L_x=0¤, ¤L_y=0¤, ¤L_\\lambda=0¤"], ["¤\\lambda¤", "¤\\frac{dU_{\\max}}{dR}\\approx\\lambda¤"]] },
      { k: "flow", t: "Méthode de Lagrange", items: ["Écrire ¤g(x,y)=0¤", "Lagrangien ¤L¤", "¤L_x=L_y=L_\\lambda=0¤", "Résoudre", "Conclure, interpréter ¤\\lambda¤"] }
    ]
  };

  /* ===================== ÉVALUATIONS ===================== */
  const T = "MÉTHODES QUANTITATIVES ET MATHÉMATIQUES";
  const cover = (d, b) => ["<b>Durée</b> : " + d, "<b>Calculatrice</b> : non programmable autorisée", "<b>Documents</b> : aucun", "<b>Barème</b> : sur " + b + " points"];
  const ev0 = { id: "mev-6-0", title: T, sub: "Évaluation éclair n° 0 · Chapitre 6 : optimisation à plusieurs variables", cover: cover("15 minutes", 10),
    intro: "Petite évaluation de 15 minutes sur les bases du chapitre 6. Réponds sous chaque question, puis ouvre la correction à droite.",
    ex: [{ h: "QUESTIONS RAPIDES", pts: "10 points", items: [
      { q: H`<p>1. Soit ¤f(x,y)=x^3y+2y^2-5x¤. Calculer ¤f_x¤ et ¤f_y¤.</p>`, pt: "2 pts", z: .25, c: H`<p>¤f_x=3x^2y-5¤ ; ¤f_y=x^3+4y¤.</p>` },
      { q: H`<p>2. Calculer ¤f_{xx}¤, ¤f_{yy}¤ et ¤f_{xy}¤ pour la même fonction.</p>`, pt: "2 pts", z: .25, c: H`<p>¤f_{xx}=6xy¤ ; ¤f_{yy}=4¤ ; ¤f_{xy}=3x^2¤.</p>` },
      { q: H`<p>3. Point critique et nature de ¤f(x,y)=x^2+y^2-4x+2y¤.</p>`, pt: "3 pts", z: .35, c: H`<p>¤f_x=2x-4=0¤, ¤f_y=2y+2=0¤ : ¤(2,-1)¤. ¤D=2\times 2-0=4>0¤, ¤f_{xx}=2>0¤ : minimum local.</p>` },
      { q: H`<p>4. ¤q_A=100-2p_A+p_B¤ et ¤q_B=80+p_A-3p_B¤. Produits concurrents ou complémentaires ?</p>`, pt: "1,5 pt", z: .2, c: H`<p>¤\dfrac{\partial q_A}{\partial p_B}=1>0¤ et ¤\dfrac{\partial q_B}{\partial p_A}=1>0¤ : concurrents.</p>` },
      { q: H`<p>5. Écrire le lagrangien du problème : maximiser ¤U=xy¤ avec un budget ¤4x+2y=40¤.</p>`, pt: "1,5 pt", z: .2, c: H`<p>¤g(x,y)=4x+2y-40¤ ; ¤L(x,y,\lambda)=xy-\lambda(4x+2y-40)¤.</p>` }] }] };
  const ev1 = { id: "mev-6-1", title: T, sub: "Évaluation d’entraînement n° 1 · Chapitre 6 : optimisation à plusieurs variables", cover: cover("1 h 30", 20),
    intro: "Sujet d’entraînement sur le chapitre 6 uniquement. Écris sous chaque question, puis ouvre la correction à droite.",
    ex: [
      { h: "EXERCICE 1. DÉRIVÉES PARTIELLES", pts: "5 points", items: [
        { q: H`<p>a. Domaine et dérivées partielles d’ordre 1 de ¤f(x,y)=\dfrac{x+y}{x-2}¤.</p>`, pt: "2,5 pts", z: .4, c: H`<p>¤D_f=\mathbb{R}\setminus\{2\}\times\mathbb{R}¤ (plan privé de la droite ¤x=2¤).</p><p>¤f_x=\dfrac{(x-2)-(x+y)}{(x-2)^2}=\dfrac{-2-y}{(x-2)^2}¤ ; ¤f_y=\dfrac{1}{x-2}¤.</p>` },
        { q: H`<p>b. Les 4 dérivées partielles d’ordre 2 de ¤g(x,y)=x^2e^{y}¤.</p>`, pt: "2,5 pts", z: .35, c: H`<p>¤g_x=2xe^y¤, ¤g_y=x^2e^y¤ ; ¤g_{xx}=2e^y¤, ¤g_{yy}=x^2e^y¤, ¤g_{xy}=g_{yx}=2xe^y¤.</p>` }] },
      { h: "EXERCICE 2. PRODUCTION MARGINALE", pts: "3 points", items: [
        { q: H`<p>¤P=20\,k^{0,5}\ell^{0,5}¤. Calculer les productions marginales en ¤k=25¤, ¤\ell=100¤ et interpréter.</p>`, pt: "3 pts", z: .45, c: H`<p>¤\dfrac{\partial P}{\partial k}=10\sqrt{\dfrac{\ell}{k}}=20¤ ; ¤\dfrac{\partial P}{\partial \ell}=10\sqrt{\dfrac{k}{\ell}}=5¤.</p><p>Une unité de capital en plus (travail fixe) apporte environ 20 unités produites ; une unité de travail en plus, environ 5.</p>` }] },
      { h: "EXERCICE 3. OPTIMISATION SANS CONTRAINTE", pts: "6 points", intro: H`<p>¤f(x,y)=x^3-3xy+y^3¤.</p>`, items: [
        { q: H`<p>a. Points critiques.</p>`, pt: "3 pts", z: .5, c: H`<p>¤f_x=3x^2-3y=0 \Rightarrow y=x^2¤ ; ¤f_y=-3x+3y^2=0 \Rightarrow x=y^2=x^4 \Rightarrow x(x^3-1)=0¤ : ¤(0,0)¤ et ¤(1,1)¤.</p>` },
        { q: H`<p>b. Nature des points critiques.</p>`, pt: "3 pts", z: .45, c: H`<p>¤f_{xx}=6x¤, ¤f_{yy}=6y¤, ¤f_{xy}=-3¤ : ¤D=36xy-9¤.</p><p>¤D(0,0)=-9<0¤ : point selle. ¤D(1,1)=27>0¤, ¤f_{xx}=6>0¤ : minimum local (¤f(1,1)=-1¤).</p>` }] },
      { h: "EXERCICE 4. LAGRANGIEN", pts: "6 points", items: [
        { q: H`<p>Un consommateur dispose de 60 € pour deux biens de prix 3 € et 2 €. Son utilité est ¤U(x,y)=xy¤. Déterminer ¤x¤ et ¤y¤ optimaux par la méthode de Lagrange, puis ¤U_{\max}¤ et ¤\lambda¤ ; interpréter ¤\lambda¤.</p>`, pt: "6 pts", z: .9, c: H`<p>¤g=3x+2y-60¤ ; ¤L=xy-\lambda(3x+2y-60)¤.</p>¤¤\begin{cases}y-3\lambda=0\\ x-2\lambda=0\\ 3x+2y=60\end{cases}\Rightarrow x=2\lambda,\ y=3\lambda,\ 12\lambda=60¤¤<p>¤\lambda=5¤, ¤x=10¤, ¤y=15¤, ¤U_{\max}=150¤. Un euro de plus augmenterait l’utilité maximale d’environ 5.</p>` }] }
    ] };
  const ev2 = { id: "mev-6-2", title: T, sub: "Évaluation d’entraînement n° 2 · Chapitre 6 : optimisation à plusieurs variables", cover: cover("1 h 30", 20),
    intro: "Deuxième sujet d’entraînement sur le chapitre 6. Écris sous chaque question, puis ouvre la correction à droite.",
    ex: [
      { h: "EXERCICE 1. DÉRIVÉES PARTIELLES", pts: "4 points", items: [
        { q: H`<p>¤f(x,y)=\ln(x^2+y^2)¤. Domaine, ¤f_x¤ et ¤f_y¤.</p>`, pt: "4 pts", z: .4, c: H`<p>Il faut ¤x^2+y^2>0¤ : ¤D_f=\mathbb{R}\times\mathbb{R}\setminus\{(0,0)\}¤.</p><p>¤f_x=\dfrac{2x}{x^2+y^2}¤ ; ¤f_y=\dfrac{2y}{x^2+y^2}¤.</p>` }] },
      { h: "EXERCICE 2. PRODUITS", pts: "3 points", items: [
        { q: H`<p>¤q_A=\dfrac{200}{p_A\,p_B}¤ et ¤q_B=\dfrac{300}{p_A\sqrt{p_B}}¤. Concurrents ou complémentaires ?</p>`, pt: "3 pts", z: .4, c: H`<p>¤\dfrac{\partial q_A}{\partial p_B}=-\dfrac{200}{p_A p_B^2}<0¤ ; ¤\dfrac{\partial q_B}{\partial p_A}=-\dfrac{300}{p_A^2\sqrt{p_B}}<0¤ : complémentaires.</p>` }] },
      { h: "EXERCICE 3. PROFIT À DEUX PRODUITS", pts: "6 points", intro: H`<p>Le profit d’une entreprise est ¤\Pi(x,y)=-x^2-2y^2+xy+20x+30y-100¤.</p>`, items: [
        { q: H`<p>a. Point critique.</p>`, pt: "3 pts", z: .45, c: H`<p>¤\Pi_x=-2x+y+20=0¤ ; ¤\Pi_y=-4y+x+30=0¤. ¤y=2x-20¤, puis ¤-8x+80+x+30=0 \Rightarrow x=\dfrac{110}{7}\approx 15{,}71¤, ¤y=\dfrac{80}{7}\approx 11{,}43¤.</p>` },
        { q: H`<p>b. Nature du point critique.</p>`, pt: "3 pts", z: .35, c: H`<p>¤\Pi_{xx}=-2¤, ¤\Pi_{yy}=-4¤, ¤\Pi_{xy}=1¤ : ¤D=8-1=7>0¤ et ¤\Pi_{xx}<0¤ : maximum local (profit maximal).</p>` }] },
      { h: "EXERCICE 4. COÛT SOUS CONTRAINTE", pts: "7 points", items: [
        { q: H`<p>¤c(q_1,q_2)=q_1^2+2q_2^2+q_1q_2¤, avec ¤q_1+q_2=100¤. Quantités minimisant le coût (Lagrange) et valeur de ¤\lambda¤.</p>`, pt: "7 pts", z: .9, c: H`<p>¤L=q_1^2+2q_2^2+q_1q_2-\lambda(q_1+q_2-100)¤.</p>¤¤\begin{cases}2q_1+q_2-\lambda=0\\ 4q_2+q_1-\lambda=0\\ q_1+q_2=100\end{cases}\Rightarrow 2q_1+q_2=q_1+4q_2\Rightarrow q_1=3q_2¤¤<p>¤4q_2=100 \Rightarrow q_2=25¤, ¤q_1=75¤, ¤\lambda=175¤. Une unité de demande en plus coûterait environ 175.</p>` }] }
    ] };

  return { fid: "maths-ch6", label: "Chapitre 6", title: "Optimisation d’une fonction à plusieurs variables", sections: S, parts, flashcards, ess, quick: ev0, evals: [ev1, ev2] };
};
