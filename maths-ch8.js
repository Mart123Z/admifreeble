/* Maths · Chapitre 8 : loi normale (notes du cours + exercices des diapositives MyCourses, traduits) */
MATHS.ch["maths-8"] = function () {
  const { H, box, exemple, exoHTML: X, plot } = MATHS;
  const phi = (t, m, s) => Math.exp(-(((t - m) / s) ** 2) / 2) / (s * Math.sqrt(2 * Math.PI));

  /* Courbe en cloche avec zone hachurée [a, b] (en unités de σ autour de 0) */
  function bell(a, b, labs, cap, h) {
    const W = 420, Hh = h || 210, m = 26, X_ = x => m + (x + 4) / 8 * (W - 2 * m), Y_ = y => Hh - 30 - y / 0.42 * (Hh - 50);
    let d = "", area = "";
    for (let i = 0; i <= 200; i++) { const x = -4 + 8 * i / 200; d += (i ? "L" : "M") + X_(x).toFixed(1) + "," + Y_(phi(x, 0, 1)).toFixed(1); }
    const lo = Math.max(-4, a), hi = Math.min(4, b);
    area = "M" + X_(lo) + "," + Y_(0);
    for (let i = 0; i <= 80; i++) { const x = lo + (hi - lo) * i / 80; area += "L" + X_(x).toFixed(1) + "," + Y_(phi(x, 0, 1)).toFixed(1); }
    area += "L" + X_(hi) + "," + Y_(0) + "Z";
    let s = '<svg class="mplot" viewBox="0 0 ' + W + " " + Hh + '"><path d="' + area + '" fill="var(--accent-soft)" stroke="none"/>';
    s += '<line class="ma" x1="' + m + '" y1="' + Y_(0) + '" x2="' + (W - m) + '" y2="' + Y_(0) + '"/><path class="mc k-acc" d="' + d + '"/>';
    (labs || []).forEach(l => { s += '<line class="ms" x1="' + X_(l.x) + '" y1="' + Y_(0) + '" x2="' + X_(l.x) + '" y2="' + Y_(phi(l.x, 0, 1)) + '"/><text class="mt" x="' + X_(l.x) + '" y="' + (Y_(0) + 15) + '" text-anchor="middle">' + l.t + "</text>"; });
    if (labs && labs.pct) s += '<text class="mlab k-acc" x="' + X_((lo + hi) / 2) + '" y="' + (Y_(0.12)) + '" text-anchor="middle">' + labs.pct + "</text>";
    return '<figure class="mfig">' + s + "</svg>" + (cap ? "<figcaption>" + MATHS.fmt(cap) + "</figcaption>" : "") + "</figure>";
  }
  const L = (arr, pct) => { arr.pct = pct; return arr; };
  const tab = (head, rows) => '<div class="tbl"><table><thead><tr>' + head.map(h => "<th>" + MATHS.fmt(h) + "</th>").join("") + "</tr></thead><tbody>" + rows.map(r => "<tr>" + r.map(c => "<td>" + MATHS.fmt(String(c)) + "</td>").join("") + "</tr>").join("") + "</tbody></table></div>";

  /* ===================== EXERCICES ===================== */
  const E = {};
  E.de = { id: "de", kind: "Exemple", t: "loi d’une VAD", q: H`<p>On lance un dé non pipé à 6 faces. Soit ¤X¤ la VA définie par : ¤X=0¤ si on obtient « 1 » ou « 2 » ; ¤X=1¤ si on obtient « 3 » ; ¤X=2¤ si on obtient « 4 » ; ¤X=5¤ si on obtient « 5 » ou « 6 ». Déterminer la loi de probabilité de ¤X¤.</p>`,
    a: H`<p>Les réalisations de ¤X¤ sont 0, 1, 2 et 5.</p>¤¤P(X=0)=P(\{1,2\})=\frac{2}{6}=\frac{1}{3}\qquad P(X=1)=\frac{1}{6}¤¤¤¤P(X=2)=\frac{1}{6}\qquad P(X=5)=\frac{2}{6}=\frac{1}{3}¤¤` +
      tab(["¤x_i¤", "0", "1", "2", "5"], [["¤P(X=x_i)¤", "¤\\frac{1}{3}¤", "¤\\frac{1}{6}¤", "¤\\frac{1}{6}¤", "¤\\frac{1}{3}¤"]]) + H`<p>On vérifie : ¤\sum P(X=x_i)=\tfrac{1}{3}+\tfrac{1}{6}+\tfrac{1}{6}+\tfrac{1}{3}=1¤.</p>` };
  E.r18 = { id: "r18", t: "règle empirique", q: H`<p>Soit ¤X\hookrightarrow N(18,2)¤. Calculer :</p><ol type="a"><li>¤P(16\leq X\leq 20)¤</li><li>¤P(X\geq 22)¤</li><li>¤P(12\leq X\leq 18)¤</li><li>¤P(14\leq X\leq 24)¤</li><li>¤P(X\leq 12\ \text{ou}\ X\geq 20)¤</li></ol>`,
    a: H`<p>¤\mu=E(X)=18¤ ; ¤\sigma=\sigma(X)=2¤.</p>
<p><b>a)</b> ¤16=\mu-\sigma¤ et ¤20=\mu+\sigma¤ : ¤P(\mu-\sigma\leq X\leq\mu+\sigma)\approx 68\ \%¤.</p>
<p><b>b)</b> ¤22=\mu+2\sigma¤ : ¤P(X\geq\mu+2\sigma)\approx 2{,}5\ \%¤.</p>
<p><b>c)</b> ¤12=\mu-3\sigma¤ : ¤P(\mu-3\sigma\leq X\leq\mu)\approx\dfrac{99{,}7\ \%}{2}=49{,}85\ \%¤.</p>
<p><b>d)</b> ¤14=\mu-2\sigma¤ et ¤24=\mu+3\sigma¤ : ¤P\approx\dfrac{95\ \%}{2}+\dfrac{99{,}7\ \%}{2}=47{,}5\ \%+49{,}85\ \%=97{,}35\ \%¤.</p>
<p><b>e)</b> Les deux événements sont incompatibles : ¤P(A\cup B)=P(A)+P(B)-P(A\cap B)¤ avec ¤P(A\cap B)=0¤.</p>¤¤P(X\leq\mu-3\sigma)+P(X\geq\mu+\sigma)\approx 0{,}0015+0{,}16=0{,}1615=16{,}15\ \%¤¤` };
  E.t1 = { id: "t1", kind: "Exemple", t: "lecture de la table", q: H`<p>Calculer ¤P(Z\leq 2{,}21)¤ puis ¤P(Z\geq 1{,}98)¤.</p>`,
    a: H`<p>¤2{,}21=2{,}2¤ (ligne) ¤+\ 0{,}01¤ (colonne) : on lit ¤P(Z\leq 2{,}21)=0{,}9864¤.</p>¤¤P(Z\geq 1{,}98)=1-P(Z\leq 1{,}98)\qquad 1{,}98=1{,}9+0{,}08¤¤¤¤=1-0{,}9761=0{,}0239=2{,}39\ \%¤¤` };
  E.e3 = { id: "e3", t: "3 (lecture de la table de Z)", q: H`<p>¤Z\hookrightarrow N(0,1)¤. Calculer, en s’aidant d’une courbe en cloche :</p><ol><li>¤P(Z\leq 1{,}5)¤</li><li>¤P(Z\geq 1{,}25)¤</li><li>¤P(1\leq Z\leq 2{,}2)¤</li><li>¤P(-2\leq Z\leq 2)¤</li><li>¤P(Z\leq -1{,}23)¤</li><li>¤P(-0{,}43\leq Z\leq 1{,}53)¤</li></ol>`,
    a: H`<ol><li>¤P(Z\leq 1{,}5)=0{,}9332¤</li><li>¤P(Z\geq 1{,}25)=1-P(Z\leq 1{,}25)=1-0{,}8944=0{,}1056¤</li><li>¤P(1\leq Z\leq 2{,}2)=P(Z\leq 2{,}2)-P(Z\leq 1)=0{,}9861-0{,}8413=0{,}1448¤</li><li>¤P(-2\leq Z\leq 2)=2P(Z\leq 2)-1=2\times 0{,}9772-1=0{,}9544¤</li><li>¤P(Z\leq -1{,}23)=P(Z\geq 1{,}23)=1-P(Z\leq 1{,}23)=1-0{,}8907=0{,}1093¤</li><li>¤P(-0{,}43\leq Z\leq 1{,}53)=P(Z\leq 1{,}53)-P(Z\leq -0{,}43)=P(Z\leq 1{,}53)-\big(1-P(Z\leq 0{,}43)\big)=0{,}9370-1+0{,}6664=0{,}6034¤</li></ol>` +
      bell(-0.43, 1.53, L([{ x: -0.43, t: "−0,43" }, { x: 1.53, t: "1,53" }], "0,6034"), "¤P(-0{,}43\\leq Z\\leq 1{,}53)¤") };
  E.e1 = { id: "e1", t: "1", q: H`<p>Le temps de récupération d’un patient après une opération chirurgicale suit une loi normale de moyenne 6 jours et d’écart type 1,5 jour. Sur 1 000 patients :</p><ol type="A"><li>combien récupéreront en moins de 3 jours ?</li><li>combien récupéreront en plus de 4,5 jours ?</li><li>combien auront besoin de 3 à 9 jours pour récupérer ?</li></ol><p>Répondre par la règle empirique, puis par le calcul.</p>`,
    a: H`<p>¤X¤ = temps de récupération d’un patient après une opération ; ¤X¤ est une VAC, ¤X\hookrightarrow N(6;1{,}5)¤, ¤\mu=6¤, ¤\sigma=1{,}5¤.</p>
<p><b>A. ¤P(X\leq 3)¤</b></p><p>① <i>Règle empirique</i> : ¤3=6-2\times 1{,}5=\mu-2\sigma¤, donc ¤P(X\leq 3)=P(X\leq\mu-2\sigma)\approx 2{,}5\ \%¤ : environ 25 patients sur 1 000 ont un temps de récupération inférieur à 3 jours.</p>
<p>② <i>Par le calcul</i> :</p>¤¤\begin{aligned}P(X\leq 3)&=P\left(Z\leq\frac{3-6}{1{,}5}\right)=P(Z\leq -2)=1-P(Z\leq 2)\\&=1-0{,}9772=0{,}0228=2{,}28\ \%\end{aligned}¤¤<p>Soit environ 23 patients.</p>
<p><b>B. ¤P(X\geq 4{,}5)¤</b></p><p>① <i>Règle empirique</i> : ¤4{,}5=6-1{,}5=\mu-\sigma¤, donc ¤P(X\geq 4{,}5)=1-P(X\leq\mu-\sigma)\approx 1-0{,}16=84\ \%¤.</p>
<p>② <i>Par le calcul</i> :</p>¤¤\begin{aligned}P(X\geq 4{,}5)&=1-P\left(Z\leq\frac{4{,}5-6}{1{,}5}\right)=1-P(Z\leq -1)\\&=1-\big(1-P(Z\leq 1)\big)=P(Z\leq 1)=0{,}8413\approx 84{,}13\ \%\end{aligned}¤¤<p>Soit environ 841 patients.</p>
<p><b>C. ¤P(3\leq X\leq 9)¤</b></p><p>① <i>Règle empirique</i> : ¤3=\mu-2\sigma¤ et ¤9=\mu+2\sigma¤, donc ¤P(\mu-2\sigma\leq X\leq\mu+2\sigma)\approx 95\ \%¤.</p>
<p>② <i>Par le calcul</i> :</p>¤¤P(3\leq X\leq 9)=P(-2\leq Z\leq 2)=2P(Z\leq 2)-1=2\times 0{,}9772-1=0{,}9544¤¤<p>Soit environ 954 patients.</p>` };
  E.e2 = { id: "e2", t: "2 (très important)", q: H`<p>Le temps nécessaire pour trouver une place de parking à 9 h suit une loi normale de moyenne 7 minutes et d’écart type 2 minutes. Calculer l’intervalle qui contient les 95 % centraux de la distribution du temps. Même question pour les 68 % centraux.</p>`,
    a: H`<p>¤X¤ = temps pour trouver une place ; ¤X¤ est une VAC, ¤X\hookrightarrow N(7,2)¤, ¤\mu=7¤, ¤\sigma=2¤.</p>
<p><b>Méthode empirique</b> : on cherche ¤P(a\leq X\leq b)=95\ \%¤.</p>¤¤a=\mu-2\sigma=7-2\times 2=3\qquad b=\mu+2\sigma=7+2\times 2=11¤¤
<p>L’intervalle est ¤[3,11]¤ : environ 95 % des conducteurs mettent entre 3 et 11 minutes pour trouver une place de parking à 9 h.</p>
<p>Pour ¤P(a\leq X\leq b)=68\ \%¤ : ¤a=\mu-\sigma=5¤, ¤b=\mu+\sigma=9¤ : l’intervalle est ¤[5,9]¤.</p>
<p><b>Méthode par le calcul</b> : on cherche le réel ¤d¤ tel que ¤P(7-d\leq X\leq 7+d)=0{,}95¤.</p>
¤¤\begin{aligned}&\iff P\left(\frac{(7-d)-7}{2}\leq Z\leq\frac{(7+d)-7}{2}\right)=0{,}95\iff P\left(-\frac{d}{2}\leq Z\leq\frac{d}{2}\right)=0{,}95\\&\iff 2P\left(Z\leq\frac{d}{2}\right)-1=0{,}95\iff P\left(Z\leq\frac{d}{2}\right)=\frac{1{,}95}{2}=0{,}975\end{aligned}¤¤
<p>Dans la table, ¤P(Z\leq 1{,}96)=0{,}975¤, donc ¤\dfrac{d}{2}=1{,}96 \Rightarrow d=1{,}96\times 2=3{,}92¤.</p>¤¤[\mu-d,\mu+d]=[7-3{,}92;7+3{,}92]=[3{,}08;10{,}92]¤¤` +
      bell(-1.96, 1.96, L([{ x: -1.96, t: "−1,96" }, { x: 1.96, t: "1,96" }], "95 %"), "95 % centraux : ¤-1{,}96\\leq Z\\leq 1{,}96¤") };
  E.e4 = { id: "e4", t: "4", q: H`<ol><li>Un étudiant a obtenu un score centré réduit (<i>z-score</i>) de ¤-2¤ à un examen. Que nous apprend ce score sur le rang de cet étudiant dans sa promotion ?</li><li>L’entrée dans une université est déterminée par un test national. Les scores à ce test suivent une loi normale de moyenne 500 et d’écart type 100. Pour être admis, il faut faire mieux qu’au moins 70 % des candidats. Vous avez obtenu 585. Serez-vous admis ?</li></ol>`,
    a: H`<p><b>1.</b> ¤X¤ = note obtenue par un étudiant quelconque ; ¤X\hookrightarrow N(\mu;\sigma)¤, ¤\mu¤ et ¤\sigma¤ sont des paramètres inconnus. Soit ¤a¤ la note de l’étudiant dont le z-score vaut ¤-2¤.</p>
<p>Pour déterminer le rang de l’étudiant, on calcule la proportion des étudiants qui ont obtenu une note inférieure ou égale à la sienne :</p>¤¤P(X\leq a)=P(Z\leq\text{z-score de }a)=P(Z\leq -2)=1-P(Z\leq 2)=1-0{,}9772=0{,}0228=2{,}28\ \%¤¤
<p>Ainsi, 2,28 % des étudiants ont obtenu une note inférieure à la sienne.</p>` + box("rq", H`On peut appliquer la règle empirique : ¤P(Z\leq -2)=P(X\leq\mu-2\sigma)\approx 2{,}5\ \%¤.`) +
      H`<p><b>2.</b> ¤\mu=500¤, ¤\sigma=100¤ ; ¤X¤ = score obtenu au test, ¤X\hookrightarrow N(500,100)¤.</p>¤¤P(X\leq 585)=P\left(Z\leq\frac{585-500}{100}\right)=P(Z\leq 0{,}85)=0{,}8023=80{,}23\ \%¤¤
<p>Avec un score de 585 au test, l’étudiant fait mieux que 80,23 % des candidats. Or ¤80{,}23\ \%\geq 70\ \%¤, donc il sera bien admis à l’université.</p>
<p><b>Autre méthode</b> : on cherche le score minimal ¤d¤ tel que ¤P\left(Z\leq\dfrac{d-500}{100}\right)=0{,}70¤. Dans la table, ¤P(Z\leq 0{,}53)\approx 0{,}70¤ :</p>¤¤\frac{d-500}{100}=0{,}53\iff d=553¤¤<p>Le score d’entrée minimum est de 553 ; or ¤585>553¤.</p>` };
  E.e5 = { id: "e5", t: "5", q: H`<p>Un grand groupe d’étudiants a passé un examen de physique ; les notes finales ont une moyenne de 70 et un écart type de 10. On approche leur distribution par une loi normale. Quel pourcentage d’étudiants :</p><ol type="a"><li>a obtenu plus de 80 ?</li><li>devrait réussir l’examen (note ≥ 60) ?</li><li>devrait échouer (note < 60) ?</li></ol>`,
    a: H`<p>¤X\hookrightarrow N(70,10)¤.</p><p><b>a)</b> ¤P(X>80)=P(Z>1)=1-0{,}8413=0{,}1587=15{,}87\ \%¤.</p><p><b>b)</b> ¤P(X\geq 60)=P(Z\geq -1)=P(Z\leq 1)=0{,}8413=84{,}13\ \%¤.</p><p><b>c)</b> ¤P(X<60)=1-0{,}8413=15{,}87\ \%¤.</p>` };
  E.ex18 = { id: "ex18", kind: "Exemple", t: "temps de téléchargement", q: H`<p>Soit ¤X¤ le temps, en secondes, pour télécharger une image sur Internet, avec ¤X\hookrightarrow N(18;5)¤. Calculer ¤P(X<18{,}6)¤, ¤P(X>18{,}6)¤, ¤P(18<X<18{,}6)¤ et ¤P(17{,}4<X<18)¤.</p>`,
    a: H`<p>z-score de 18,6 : ¤\dfrac{18{,}6-18}{5}=0{,}12¤ ; z-score de 17,4 : ¤-0{,}12¤.</p><ul><li>¤P(X<18{,}6)=P(Z<0{,}12)=0{,}5478¤</li><li>¤P(X>18{,}6)=1-P(Z\leq 0{,}12)=1-0{,}5478=0{,}4522¤</li><li>¤P(18<X<18{,}6)=P(0<Z<0{,}12)=0{,}5478-0{,}5=0{,}0478¤</li><li>¤P(17{,}4<X<18)=P(-0{,}12<Z<0)=P(Z<0)-P(Z\leq -0{,}12)=0{,}5-0{,}4522=0{,}0478¤ (même valeur, par symétrie).</li></ul>` };
  E.e8 = { id: "e8", t: "6", q: H`<p>¤X¤ représente les dépôts mensuels dans une agence bancaire ; ¤X\hookrightarrow N(60\,000;1\,000)¤ (en euros). Calculer :</p><ol type="a"><li>¤P(X<60\,000)¤</li><li>¤P(X<62\,000)¤</li><li>¤P(59\,000<X<61\,000)¤</li><li>¤P(56\,000<X<62\,000)¤</li></ol>`,
    a: H`<p>¤Z=\dfrac{X-60\,000}{1\,000}\hookrightarrow N(0,1)¤.</p><ol type="a"><li>¤P(Z<0)=0{,}5¤</li><li>¤P(Z<2)=0{,}9772¤</li><li>¤P(-1<Z<1)=2\times 0{,}8413-1=0{,}6826¤</li><li>¤P(-4<Z<2)=P(Z<2)-P(Z\leq -4)\approx 0{,}9772-0{,}00003\approx 0{,}9772¤</li></ol>` };
  E.e9 = { id: "e9", t: "7", q: H`<p>D’après ses données passées, General Electric sait qu’une ampoule de 100 W dure en moyenne 2 500 heures avant de griller, avec un écart type de 725 heures ; la durée d’éclairage suit une loi normale. On choisit une ampoule au hasard.</p><ol><li>Probabilité qu’elle dure au plus 3 250 heures ?</li><li>Au moins 3 250 heures ?</li><li>Au plus 2 000 heures ?</li><li>Entre 2 000 et 3 250 heures ?</li><li>Limites inférieure et supérieure, symétriques autour de la moyenne, entre lesquelles durent 75 % des ampoules ?</li><li>Sur un stock de 50 000 ampoules, combien grilleront avant 3 250 heures ? combien entre 2 000 et 3 250 heures ?</li></ol>`,
    a: H`<p>¤X\hookrightarrow N(2500;725)¤.</p><ol><li>¤P(X\leq 3250)=P\left(Z\leq\dfrac{750}{725}\right)=P(Z\leq 1{,}03)\approx 0{,}8485=84{,}85\ \%¤</li><li>¤P(X\geq 3250)\approx 1-0{,}8485=15{,}15\ \%¤</li><li>¤P(X\leq 2000)=P(Z\leq -0{,}69)\approx 0{,}2451=24{,}51\ \%¤</li><li>¤84{,}85\ \%-24{,}51\ \%=60{,}34\ \%¤</li><li>¤2P(Z\leq z)-1=0{,}75 \iff P(Z\leq z)=0{,}875 \iff z\approx 1{,}15¤ : ¤2500\pm 1{,}15\times 725¤, soit environ ¤[1666;3334]¤ heures.</li><li>¤50\,000\times 84{,}85\ \%\approx 42\,425¤ ampoules ; ¤50\,000\times 60{,}34\ \%\approx 30\,170¤ ampoules.</li></ol>` };

  /* ===================== SYNTHÈSE ===================== */
  const S = [];
  S.push({ id: "va", title: "I. Variable aléatoire", html:
    H`<p>Une variable aléatoire associe un nombre au résultat d’une expérience dont on ne connaît pas l’issue à l’avance. Sa <b>loi de probabilité</b> dit avec quelle probabilité elle prend chaque valeur (cas discret) ou tombe dans chaque intervalle (cas continu).</p><h3 class="mh3">A. Définition</h3>` +
    box("def", H`<p>Une VA (variable aléatoire) est une fonction définie à partir d’une expérience aléatoire.</p>`) +
    exemple(H`<p>Le lancer d’un dé est une expérience aléatoire. ¤X=0¤ si on obtient « 1 », « 2 » ou « 3 » ; ¤X=1¤ si on obtient « 4 » ou « 5 » ; ¤X=2¤ si on obtient un « 6 ».</p>`) +
    H`<h3 class="mh3">B. VA discrète (VAD)</h3>` +
    box("def", H`<p>Une VAD prend des valeurs <b>isolées</b>.</p><p>La loi de probabilité (ou distribution de probabilité) d’une VAD est définie par les réalisations de ¤X¤ et les probabilités ¤p_i¤ associées à ces réalisations, avec</p>⟦⟦\sum_{k} P(X=k)=1⟧⟧`) +
    X(E.de) +
    box("def", H`<p>Soit ¤X¤ une VAD, ¤X\hookrightarrow\mathcal{B}(n,p)¤ avec ¤n\geq 1¤ et ¤0<p<1¤ (et ¤q=1-p¤) :</p>⟦⟦P(X=k)=\binom{n}{k}p^k q^{n-k}⟧⟧`, "Exemple : la loi binomiale") +
    H`<h3 class="mh3">C. VA continue (VAC)</h3>` +
    box("def", H`<p>Une VAC ¤X¤ peut prendre <b>toutes les valeurs d’un intervalle</b>. Sa loi de probabilité est définie par une fonction ¤f¤ appelée <b>densité de probabilité</b> de ¤X¤.</p>`) +
    box("thm", H`<p>Toute fonction ¤f¤ vérifiant les 3 conditions suivantes est une densité de probabilité d’une VAC ¤X¤ :</p><ol><li>⟦f\geq 0⟧ ;</li><li>⟦\int f=1⟧ ;</li><li>¤f¤ est continue par morceaux.</li></ol>`) +
    H`<p>Pour une VAC, une probabilité est une <b>aire</b> sous la courbe de ¤f¤ : ¤P(a\leq X\leq b)¤ est l’aire entre ¤a¤ et ¤b¤, et l’aire totale vaut 1 (100 %). La probabilité d’obtenir exactement une valeur est nulle, donc ¤P(a\leq X\leq b)=P(a<X<b)¤.</p>` });

  S.push({ id: "ln", title: "II. Loi normale", html:
    H`<p>La loi normale est la loi de probabilité la plus utilisée : elle décrit très bien les grandeurs qui se regroupent autour d’une moyenne (tailles, notes, temps, durées de vie…). Sa courbe a la forme d’une <b>cloche</b>.</p><h3 class="mh3">A. Définition</h3>` +
    box("def", H`<p>Soit ¤X¤ une VAC. ⟦X\hookrightarrow N(\mu,\sigma)⟧ : ¤X¤ suit la loi normale de paramètres ¤\mu¤ (¤\mu=E(X)¤) et ¤\sigma¤ (¤\sigma=\sigma(X)¤).</p><p>La courbe de la densité de probabilité ¤f¤ de ¤X¤ est une courbe <b>symétrique par rapport à la moyenne ¤\mu¤</b>, avec un seul sommet. L’aire sous la courbe vaut 1.</p>`) +
    plot({ x: [-4, 4], y: [-0.03, 0.45], origin: false, xl: "t", yl: "f(t)", tx: [{ v: 0, t: "μ" }], c: [{ f: x => phi(x, 0, 1), k: "acc" }], t: [{ x: 1.6, y: 0.33, s: "∫ f = 1 (aire totale)" }], h: 200, w: 340 }) +
    H`<h3 class="mh3">B. Propriétés</h3><p>Par symétrie, ¤P(X\leq\mu)=P(X\geq\mu)=0{,}5=50\ \%¤ : ¤\mu¤ est donc la <b>médiane</b>. ¤\mu¤ est aussi le point où la courbe est la plus haute : c’est le <b>mode</b>.</p>` +
    box("prop", H`<p>Si ¤X\hookrightarrow N(\mu;\sigma)¤, alors</p>⟦⟦\mu=\text{moyenne}=\text{médiane}=\text{mode}⟧⟧`, "Propriété 1") +
    plot({ x: [-4.5, 4.5], y: [-0.03, 0.85], origin: false, xl: "t", yl: "f(t)", tx: [{ v: 0, t: "μ" }], c: [{ f: x => phi(x, 0, 1.3), k: "b", lab: "X₁ ↪ N(μ, σ₁)", at: [1.6, 0.26] }, { f: x => phi(x, 0, 0.5), k: "p", lab: "X₂ ↪ N(μ, σ₂)", at: [0.6, 0.72] }], h: 220, w: 360 }) +
    H`<p>Les valeurs de ¤X_1¤ sont plus dispersées autour de la moyenne que les valeurs de ¤X_2¤ : ¤\sigma_1>\sigma_2¤.</p>` +
    box("prop", H`<p>Plus l’écart type est grand, moins la courbe en cloche est concentrée autour de la moyenne, et plus elle est étalée.</p>`, "Propriété 2") });

  S.push({ id: "emp", title: "III. La règle empirique", html:
    H`<p>Quelle que soit la loi normale, la proportion des valeurs situées à 1, 2 ou 3 écarts types de la moyenne est toujours la même. Cela permet des calculs rapides sans table. Soit ¤X\hookrightarrow N(\mu,\sigma)¤.</p>` +
    '<div class="mtwo">' + bell(-1, 1, L([{ x: -1, t: "μ−σ" }, { x: 1, t: "μ+σ" }], "68 %"), "1<sup>er</sup> cas") + bell(-2, 2, L([{ x: -2, t: "μ−2σ" }, { x: 2, t: "μ+2σ" }], "95 %"), "2<sup>e</sup> cas") + "</div>" +
    bell(-3, 3, L([{ x: -3, t: "μ−3σ" }, { x: 3, t: "μ+3σ" }], "99,7 %"), "3<sup>e</sup> cas") +
    box("ret", tab(["", "Entre les bornes", "Chaque queue"], [["⟦[\\mu-\\sigma,\\mu+\\sigma]⟧", "⟦\\approx 0{,}68⟧", "⟦\\approx 0{,}16⟧"], ["⟦[\\mu-2\\sigma,\\mu+2\\sigma]⟧", "⟦\\approx 0{,}95⟧", "⟦\\approx 0{,}025⟧"], ["⟦[\\mu-3\\sigma,\\mu+3\\sigma]⟧", "⟦\\approx 0{,}997⟧", "⟦\\approx 0{,}0015⟧"]]) +
      H`<p>Par exemple : ¤P(\mu-\sigma\leq X\leq\mu+\sigma)\approx 0{,}68¤, ¤P(X\leq\mu-\sigma)\approx 0{,}16¤, ¤P(X\geq\mu+\sigma)\approx 0{,}16¤.</p>`, "La règle empirique") +
    exemple(H`<p>Les notes de statistiques ¤X¤ ont une distribution en cloche de moyenne 13 et d’écart type 2. Alors 68 % des étudiants ont entre 11 et 15 (¤13\pm 2¤), 95 % entre 9 et 17 (¤13\pm 2\times 2¤) et 99,7 % entre 7 et 19 (¤13\pm 3\times 2¤).</p>`) +
    box("rap", H`<p>Si ¤A¤ et ¤B¤ sont incompatibles, ¤P(A\cup B)=P(A)+P(B)¤, car ¤P(A\cup B)=P(A)+P(B)-P(A\cap B)¤ avec ¤P(A\cap B)=0¤.</p>`) +
    X(E.r18) });

  S.push({ id: "z", title: "IV. La loi normale centrée réduite Z", html:
    H`<h3 class="mh3">A. Définition</h3>` +
    box("def", H`<p>La loi normale centrée réduite ¤Z¤ a pour moyenne ¤\mu=0¤ et pour écart type ¤\sigma=1¤ :</p>⟦⟦Z\hookrightarrow N(0,1)⟧⟧`) +
    H`<h3 class="mh3">B. Propriétés</h3>` + bell(-4, -1.3, L([{ x: -1.3, t: "−a" }, { x: 1.3, t: "a" }], ""), "Par symétrie, l’aire à gauche de ¤-a¤ est égale à l’aire à droite de ¤a¤.") +
    box("prop", H`<ol><li>⟦P(Z\leq 0)=P(Z\geq 0)=0{,}5⟧</li><li>⟦P(Z\leq -a)=P(Z\geq a)=1-P(Z\leq a)⟧</li><li>⟦P(a\leq Z\leq b)=P(Z\leq b)-P(Z\leq a)⟧</li><li>⟦P(-a\leq Z\leq a)=2P(Z\leq a)-1⟧</li></ol>`, "Propriétés") +
    H`<h3 class="mh3">C. Table de la loi centrée réduite Z</h3><p><b>Lecture directe</b> : la table donne ¤P(Z\leq a)¤ pour ¤a\geq 0¤. On décompose ¤a¤ en ligne (unités et dixièmes) et colonne (centièmes). On utilise la table qui commence par 0,5 et finit par environ 1. Pour un ¤a¤ négatif ou une queue à droite, on se ramène à ¤P(Z\leq a)¤ avec les propriétés ci-dessus.</p>` +
    bell(-4, 1.2, L([{ x: 1.2, t: "a" }], "P(Z ≤ a)"), "La table donne l’aire à gauche de ¤a¤.") +
    tab(["¤a¤", ".00", ".01", ".02", ".03", ".05", ".08"], [["0,0", "0,5000", "0,5040", "0,5080", "0,5120", "0,5199", "0,5319"], ["0,4", "0,6554", "0,6591", "0,6628", "0,6664", "0,6736", "0,6844"], ["0,5", "0,6915", "0,6950", "0,6985", "0,7019", "0,7088", "0,7190"], ["0,8", "0,7881", "0,7910", "0,7939", "0,7967", "0,8023", "0,8106"], ["1,0", "0,8413", "0,8438", "0,8461", "0,8485", "0,8531", "0,8599"], ["1,2", "0,8849", "0,8869", "0,8888", "0,8907", "0,8944", "0,8997"], ["1,5", "0,9332", "0,9345", "0,9357", "0,9370", "0,9394", "0,9429"], ["1,9", "0,9713", "0,9719", "0,9726", "0,9732", "0,9744", "0,9761"], ["2,0", "0,9772", "0,9778", "0,9783", "0,9788", "0,9798", "0,9812"], ["2,2", "0,9861", "0,9864", "0,9868", "0,9871", "0,9878", "0,9887"]]) +
    H`<p>Extrait de la table (la table complète est dans les documents du cours).</p>` +
    X(E.t1) + X(E.e3) +
    H`<h3 class="mh3">D. Passer de X à Z (centrer-réduire)</h3><p>Toute loi normale peut être transformée en loi centrée réduite : on retranche la moyenne et on divise par l’écart type. La forme de la courbe ne change pas, seule l’échelle change. Le <b>z-score</b> d’une valeur indique de combien d’écarts types elle est au-dessus (z > 0) ou au-dessous (z < 0) de la moyenne.</p>` +
    box("thm", H`<p>Si ¤X\hookrightarrow N(\mu,\sigma)¤, alors</p>⟦⟦Z=\frac{X-\mu}{\sigma}\hookrightarrow N(0,1)⟧⟧⟦⟦P(X\leq a)=P(Z\leq\text{z-score de }a)\qquad P(X\geq a)=P(Z\geq\text{z-score de }a)⟧⟧<p>Le z-score de ¤a¤ est ⟦\frac{a-\mu}{\sigma}⟧.</p>`, "Centrer-réduire") +
    exemple(H`<p>Si ¤X¤ suit une loi normale de moyenne 100 et d’écart type 50, le z-score de ¤X=200¤ est ¤\dfrac{200-100}{50}=2¤ : 200 est situé 2 écarts types au-dessus de la moyenne.</p>`) +
    X(E.ex18) +
    H`<h3 class="mh3">E. Exercices</h3><p>Méthode générale : (1) écrire ¤X\hookrightarrow N(\mu,\sigma)¤ ; (2) traduire la question en probabilité ; (3) estimer avec la règle empirique si les bornes sont à 1, 2 ou 3 écarts types ; (4) sinon, centrer-réduire et lire la table ; (5) conclure en pourcentage ou en nombre d’individus. Pour retrouver une valeur à partir d’une probabilité, on lit la table « à l’envers ».</p>` +
    X(E.e1) + X(E.e2) + X(E.e4) + X(E.e5) + X(E.e8) + X(E.e9) });

  const parts = [
    { t: "I. Variable aléatoire", ex: [E.de] },
    { t: "III. La règle empirique", ex: [E.r18] },
    { t: "IV. La loi normale centrée réduite Z", ex: [E.t1, E.e3, E.ex18, E.e1, E.e2, E.e4, E.e5, E.e8, E.e9] }
  ];

  /* ===================== FLASHCARDS ===================== */
  const flashcards = [
    { tag: "VA", q: "Qu’est-ce qu’une variable aléatoire ?", a: "Une fonction définie à partir d’une expérience aléatoire." },
    { tag: "VAD", q: "Loi de probabilité d’une VAD ?", a: "Les réalisations ¤x_i¤ et les probabilités associées, avec ¤\\sum P(X=x_i)=1¤." },
    { tag: "Binomiale", q: "¤P(X=k)¤ pour ¤X\\hookrightarrow\\mathcal{B}(n,p)¤ ?", a: "¤\\binom{n}{k}p^kq^{n-k}¤, avec ¤q=1-p¤." },
    { tag: "VAC", q: "Conditions pour une densité de probabilité ?", a: "¤f\\geq 0¤ ; ¤\\int f=1¤ ; ¤f¤ continue par morceaux." },
    { tag: "VAC", q: "Que représente ¤P(a\\leq X\\leq b)¤ pour une VAC ?", a: "L’aire sous la densité entre ¤a¤ et ¤b¤ ; et ¤P(a\\leq X\\leq b)=P(a<X<b)¤." },
    { tag: "Loi normale", q: "Que signifie ¤X\\hookrightarrow N(\\mu,\\sigma)¤ ?", a: "¤X¤ suit la loi normale de moyenne ¤\\mu=E(X)¤ et d’écart type ¤\\sigma¤ : courbe en cloche symétrique par rapport à ¤\\mu¤." },
    { tag: "Propriété 1", q: "Moyenne, médiane et mode d’une loi normale ?", a: "Ils sont égaux : ¤\\mu¤." },
    { tag: "Propriété 2", q: "Effet de l’écart type sur la cloche ?", a: "Plus ¤\\sigma¤ est grand, plus la courbe est étalée (moins concentrée autour de ¤\\mu¤)." },
    { tag: "Règle empirique", q: "Les 3 pourcentages de la règle empirique ?", a: "68 % dans ¤\\mu\\pm\\sigma¤ ; 95 % dans ¤\\mu\\pm 2\\sigma¤ ; 99,7 % dans ¤\\mu\\pm 3\\sigma¤." },
    { tag: "Règle empirique", q: "Les queues de la règle empirique ?", a: "16 % au-delà de ¤\\mu+\\sigma¤ ; 2,5 % au-delà de ¤\\mu+2\\sigma¤ ; 0,15 % au-delà de ¤\\mu+3\\sigma¤ (de même à gauche)." },
    { tag: "Z", q: "Loi normale centrée réduite ?", a: "¤Z\\hookrightarrow N(0,1)¤ : moyenne 0, écart type 1." },
    { tag: "Z", q: "¤P(Z\\leq -a)¤ ?", a: "¤P(Z\\geq a)=1-P(Z\\leq a)¤." },
    { tag: "Z", q: "¤P(a\\leq Z\\leq b)¤ et ¤P(-a\\leq Z\\leq a)¤ ?", a: "¤P(Z\\leq b)-P(Z\\leq a)¤ ; ¤2P(Z\\leq a)-1¤." },
    { tag: "Table", q: "Comment lire ¤P(Z\\leq 2{,}21)¤ dans la table ?", a: "Ligne 2,2 et colonne 0,01 : 0,9864." },
    { tag: "Centrer-réduire", q: "Passage de ¤X¤ à ¤Z¤ ?", a: "¤Z=\\dfrac{X-\\mu}{\\sigma}¤ ; ¤P(X\\leq a)=P\\left(Z\\leq\\dfrac{a-\\mu}{\\sigma}\\right)¤." },
    { tag: "z-score", q: "Que signifie un z-score de ¤-2¤ ?", a: "La valeur est 2 écarts types sous la moyenne : environ 2,28 % des valeurs sont inférieures." },
    { tag: "Valeurs utiles", q: "Valeurs de ¤z¤ pour 95 % centraux ? pour ¤P(Z\\leq z)=0{,}70¤ ?", a: "¤\\pm 1{,}96¤ (car ¤P(Z\\leq 1{,}96)=0{,}975¤) ; ¤z\\approx 0{,}53¤." },
    { tag: "Intervalle", q: "Intervalle centré contenant 95 % des valeurs de ¤N(\\mu,\\sigma)¤ (calcul exact) ?", a: "¤[\\mu-1{,}96\\sigma;\\mu+1{,}96\\sigma]¤ (règle empirique : ¤[\\mu-2\\sigma;\\mu+2\\sigma]¤)." }
  ];

  /* ===================== FICHE ===================== */
  const ess = {
    idea: "Une loi normale ¤N(\\mu,\\sigma)¤ est une cloche symétrique autour de ¤\\mu¤ (moyenne = médiane = mode). On calcule ses probabilités par la <b>règle empirique</b> (68 / 95 / 99,7 %) ou en <b>centrant-réduisant</b> : ¤Z=\\frac{X-\\mu}{\\sigma}¤, puis lecture de la <b>table</b>.",
    blocks: [
      { k: "form", t: "Variables aléatoires", items: [["VAD", "valeurs isolées ; ¤\\sum P(X=x_i)=1¤"], ["Binomiale", "¤P(X=k)=\\binom{n}{k}p^kq^{n-k}¤"], ["VAC", "densité ¤f\\geq 0¤, ¤\\int f=1¤, continue par morceaux"], ["Probabilité", "aire sous la courbe"]] },
      { k: "form", t: "Loi normale", items: [["Notation", "¤X\\hookrightarrow N(\\mu,\\sigma)¤, ¤\\mu=E(X)¤"], ["Propriété 1", "moyenne = médiane = mode = ¤\\mu¤"], ["Propriété 2", "¤\\sigma¤ grand ⟹ cloche étalée"]] },
      { k: "tab", t: "Règle empirique", head: ["Intervalle", "Dedans", "Chaque queue"], rows: [["¤\\mu\\pm\\sigma¤", "68 %", "16 %"], ["¤\\mu\\pm 2\\sigma¤", "95 %", "2,5 %"], ["¤\\mu\\pm 3\\sigma¤", "99,7 %", "0,15 %"]] },
      { k: "form", t: "Loi Z", items: [["Définition", "¤Z\\hookrightarrow N(0,1)¤"], ["Symétrie", "¤P(Z\\leq -a)=1-P(Z\\leq a)¤"], ["Entre", "¤P(a\\leq Z\\leq b)=P(Z\\leq b)-P(Z\\leq a)¤"], ["Centré", "¤P(-a\\leq Z\\leq a)=2P(Z\\leq a)-1¤"], ["Centrer-réduire", "¤Z=\\frac{X-\\mu}{\\sigma}¤ ; z-score ¤\\frac{a-\\mu}{\\sigma}¤"], ["À connaître", "¤P(Z\\leq 1)=0{,}8413¤ ; ¤P(Z\\leq 2)=0{,}9772¤ ; 95 % : ¤\\pm 1{,}96¤"]] },
      { k: "mem", t: "Schéma : règle empirique", items: [bell(-2, 2, L([{ x: -3, t: "μ−3σ" }, { x: -2, t: "μ−2σ" }, { x: -1, t: "μ−σ" }, { x: 0, t: "μ" }, { x: 1, t: "μ+σ" }, { x: 2, t: "μ+2σ" }, { x: 3, t: "μ+3σ" }], "95 %"), "")] }
    ]
  };

  /* ===================== ÉVALUATIONS ===================== */
  const T = "MÉTHODES QUANTITATIVES ET MATHÉMATIQUES";
  const cover = (d, b) => ["<b>Durée</b> : " + d, "<b>Calculatrice</b> : non programmable autorisée", "<b>Documents</b> : table de la loi normale centrée réduite", "<b>Barème</b> : sur " + b + " points"];
  const ev0 = { id: "mev-8-0", title: T, sub: "Évaluation éclair n° 0 · Chapitre 8 : loi normale", cover: cover("15 minutes", 10),
    intro: "Petite évaluation de 15 minutes sur les bases du chapitre 8. Réponds sous chaque question, puis ouvre la correction à droite.",
    ex: [{ h: "QUESTIONS RAPIDES", pts: "10 points", intro: H`<p>¤X\hookrightarrow N(50;4)¤.</p>`, items: [
      { q: H`<p>1. Par la règle empirique : ¤P(46\leq X\leq 54)¤ et ¤P(X\geq 58)¤.</p>`, pt: "3 pts", z: .3, c: H`<p>¤46=\mu-\sigma¤, ¤54=\mu+\sigma¤ : ≈ 68 %. ¤58=\mu+2\sigma¤ : ≈ 2,5 %.</p>` },
      { q: H`<p>2. Par le calcul : ¤P(X\leq 45)¤.</p>`, pt: "2,5 pts", z: .3, c: H`<p>¤P(Z\leq -1{,}25)=1-0{,}8944=0{,}1056¤.</p>` },
      { q: H`<p>3. Par le calcul : ¤P(46{,}8\leq X\leq 54{,}8)¤.</p>`, pt: "2,5 pts", z: .3, c: H`<p>¤P(-0{,}8\leq Z\leq 1{,}2)=0{,}8849-(1-0{,}7881)=0{,}6730¤.</p>` },
      { q: H`<p>4. Quelle valeur ¤a¤ vérifie ¤P(X\leq a)=0{,}975¤ ?</p>`, pt: "2 pts", z: .2, c: H`<p>¤\dfrac{a-50}{4}=1{,}96 \Rightarrow a=57{,}84¤.</p>` }] }] };
  const ev1 = { id: "mev-8-1", title: T, sub: "Évaluation d’entraînement n° 1 · Chapitre 8 : loi normale", cover: cover("1 h 30", 20),
    intro: "Sujet d’entraînement sur le chapitre 8. Écris sous chaque question, puis ouvre la correction à droite.",
    ex: [
      { h: "EXERCICE 1. VARIABLE DISCRÈTE", pts: "4 points", items: [
        { q: H`<p>On lance un dé équilibré. ¤X=10¤ si on obtient 6, ¤X=2¤ si on obtient 4 ou 5, ¤X=0¤ sinon. Loi de ¤X¤ et vérification.</p>`, pt: "4 pts", z: .4, c: H`<p>¤P(X=0)=\tfrac{3}{6}=\tfrac{1}{2}¤ ; ¤P(X=2)=\tfrac{2}{6}=\tfrac{1}{3}¤ ; ¤P(X=10)=\tfrac{1}{6}¤ ; somme ¤=1¤.</p>` }] },
      { h: "EXERCICE 2. TABLE DE Z", pts: "6 points", items: [
        { q: H`<p>Calculer ¤P(Z\leq 1{,}03)¤, ¤P(Z\geq 0{,}5)¤, ¤P(Z\leq -1{,}5)¤, ¤P(-1\leq Z\leq 2)¤.</p>`, pt: "6 pts", z: .55, c: H`<p>¤0{,}8485¤ ; ¤1-0{,}6915=0{,}3085¤ ; ¤1-0{,}9332=0{,}0668¤ ; ¤0{,}9772-(1-0{,}8413)=0{,}8185¤.</p>` }] },
      { h: "EXERCICE 3. CONDITIONNEMENT", pts: "10 points", intro: H`<p>Le poids des paquets de café d’une machine suit ¤N(250;5)¤ (en grammes). Un paquet est refusé s’il pèse moins de 240 g.</p>`, items: [
        { q: H`<p>a. Par la règle empirique, proportion de paquets entre 245 et 255 g ? refusés ?</p>`, pt: "3 pts", z: .3, c: H`<p>¤[\mu-\sigma,\mu+\sigma]¤ : ≈ 68 %. ¤240=\mu-2\sigma¤ : ≈ 2,5 % refusés.</p>` },
        { q: H`<p>b. Par le calcul, proportion de paquets refusés, puis nombre sur 10 000 paquets.</p>`, pt: "3 pts", z: .35, c: H`<p>¤P(Z\leq -2)=0{,}0228¤ ; environ 228 paquets.</p>` },
        { q: H`<p>c. Intervalle centré contenant 95 % des poids (calcul exact).</p>`, pt: "2 pts", z: .3, c: H`<p>¤250\pm 1{,}96\times 5=[240{,}2;259{,}8]¤ g.</p>` },
        { q: H`<p>d. Poids ¤a¤ tel que 70 % des paquets pèsent moins de ¤a¤.</p>`, pt: "2 pts", z: .25, c: H`<p>¤\dfrac{a-250}{5}=0{,}53 \Rightarrow a\approx 252{,}65¤ g.</p>` }] }
    ] };
  const ev2 = { id: "mev-8-2", title: T, sub: "Évaluation d’entraînement n° 2 · Chapitre 8 : loi normale", cover: cover("1 h 30", 20),
    intro: "Deuxième sujet d’entraînement sur le chapitre 8. Écris sous chaque question, puis ouvre la correction à droite.",
    ex: [
      { h: "EXERCICE 1. COURS", pts: "4 points", items: [
        { q: H`<p>a. Citer les 3 conditions d’une densité de probabilité.</p>`, pt: "1,5 pt", z: .25, c: H`<p>¤f\geq 0¤ ; ¤\int f=1¤ ; ¤f¤ continue par morceaux.</p>` },
        { q: H`<p>b. Deux lois normales ont la même moyenne, avec ¤\sigma_1=3¤ et ¤\sigma_2=1¤. Laquelle a la cloche la plus étalée ? Que valent leurs médianes ?</p>`, pt: "2,5 pts", z: .3, c: H`<p>Celle de ¤\sigma_1=3¤. Leurs médianes valent ¤\mu¤ (moyenne = médiane = mode).</p>` }] },
      { h: "EXERCICE 2. SALAIRES", pts: "8 points", intro: H`<p>Les salaires mensuels d’une entreprise suivent ¤N(2400;300)¤ (en euros). L’entreprise compte 500 salariés.</p>`, items: [
        { q: H`<p>a. Proportion de salariés gagnant plus de 3 000 € (règle empirique puis calcul).</p>`, pt: "3 pts", z: .35, c: H`<p>¤3000=\mu+2\sigma¤ : ≈ 2,5 %. Calcul : ¤1-0{,}9772=2{,}28\ \%¤, soit environ 11 salariés.</p>` },
        { q: H`<p>b. ¤P(2100\leq X\leq 2550)¤.</p>`, pt: "3 pts", z: .35, c: H`<p>¤P(-1\leq Z\leq 0{,}5)=0{,}6915-(1-0{,}8413)=0{,}5328¤.</p>` },
        { q: H`<p>c. Un salarié a un z-score de 1,5. Quel est son salaire ? Quelle part gagne moins que lui ?</p>`, pt: "2 pts", z: .3, c: H`<p>¤2400+1{,}5\times 300=2850¤ € ; ¤P(Z\leq 1{,}5)=93{,}32\ \%¤.</p>` }] },
      { h: "EXERCICE 3. CONCOURS", pts: "8 points", intro: H`<p>Les notes d’un concours suivent ¤N(12;2{,}5)¤. Les 10 % meilleurs candidats sont admis.</p>`, items: [
        { q: H`<p>a. ¤P(X\geq 15)¤ et ¤P(X\leq 7)¤.</p>`, pt: "4 pts", z: .4, c: H`<p>¤P(Z\geq 1{,}2)=1-0{,}8849=0{,}1151¤ ; ¤P(Z\leq -2)=0{,}0228¤.</p>` },
        { q: H`<p>b. Note minimale d’admission (¤P(Z\leq z)=0{,}90 \Rightarrow z\approx 1{,}28¤).</p>`, pt: "4 pts", z: .35, c: H`<p>¤a=12+1{,}28\times 2{,}5=15{,}2¤.</p>` }] }
    ] };

  return { fid: "maths-ch8", label: "Chapitre 8", title: "Loi normale", sections: S, parts, flashcards, ess, quick: ev0, evals: [ev1, ev2] };
};
