/* Maths · Chapitre 7 : statistiques descriptives (notes du cours + notes complémentaires) */
MATHS.ch["maths-7"] = function () {
  const { H, box, exemple, exoHTML: X } = MATHS;

  /* ---------- Petits graphiques statistiques (SVG) ---------- */
  const svgBox = (W, Hh, inner, cap) => '<figure class="mfig"><svg class="mplot" viewBox="0 0 ' + W + " " + Hh + '">' + inner + "</svg>" + (cap ? "<figcaption>" + cap + "</figcaption>" : "") + "</figure>";
  function axes(W, Hh, m, ymax, step, fmt) {
    let s = '<line class="ma" x1="' + m.l + '" y1="' + (Hh - m.b) + '" x2="' + (W - m.r) + '" y2="' + (Hh - m.b) + '"/><line class="ma" x1="' + m.l + '" y1="' + (Hh - m.b) + '" x2="' + m.l + '" y2="' + m.t + '"/>';
    for (let v = 0; v <= ymax + 1e-9; v += step) {
      const y = Hh - m.b - v / ymax * (Hh - m.b - m.t);
      s += '<line class="mg" x1="' + m.l + '" y1="' + y + '" x2="' + (W - m.r) + '" y2="' + y + '"/><text class="mt" x="' + (m.l - 6) + '" y="' + (y + 4) + '" text-anchor="end">' + (fmt ? fmt(v) : v) + "</text>";
    }
    return s;
  }
  /* Diagramme en barres (une ou plusieurs séries côte à côte) */
  function bars(cats, series, ymax, step, fmt, cap) {
    const W = 460, Hh = 260, m = { l: 44, r: 10, t: 14, b: 44 }, gw = (W - m.l - m.r) / cats.length, bw = gw * .7 / series.length;
    let s = axes(W, Hh, m, ymax, step, fmt);
    cats.forEach((c, i) => {
      series.forEach((se, k) => {
        const v = se.v[i], h = v / ymax * (Hh - m.b - m.t), x = m.l + gw * i + gw * .15 + bw * k;
        s += '<rect x="' + x + '" y="' + (Hh - m.b - h) + '" width="' + (bw - 2) + '" height="' + h + '" fill="' + se.c + '" rx="2"/>';
      });
      s += '<text class="mt" x="' + (m.l + gw * (i + .5)) + '" y="' + (Hh - m.b + 16) + '" text-anchor="middle">' + c + "</text>";
    });
    if (series.length > 1) series.forEach((se, k) => { s += '<rect x="' + (m.l + 10 + k * 80) + '" y="' + (Hh - 14) + '" width="12" height="10" fill="' + se.c + '"/><text class="mt" x="' + (m.l + 26 + k * 80) + '" y="' + (Hh - 5) + '">' + se.n + "</text>"; });
    return svgBox(W, Hh, s, cap);
  }
  /* Diagramme en bâtons */
  function sticks(xs, ys, ymax, step, cap) {
    const W = 420, Hh = 250, m = { l: 40, r: 14, t: 14, b: 30 }, gw = (W - m.l - m.r) / xs.length;
    let s = axes(W, Hh, m, ymax, step);
    xs.forEach((x, i) => { const cx = m.l + gw * (i + .5), h = ys[i] / ymax * (Hh - m.b - m.t); s += '<line x1="' + cx + '" y1="' + (Hh - m.b) + '" x2="' + cx + '" y2="' + (Hh - m.b - h) + '" stroke="var(--accent)" stroke-width="4" stroke-linecap="round"/><text class="mt" x="' + cx + '" y="' + (Hh - m.b + 16) + '" text-anchor="middle">' + x + "</text>"; });
    return svgBox(W, Hh, s, cap);
  }
  /* Histogramme : classes [b_i ; b_{i+1}[ et densités */
  function histo(b, d, ymax, step, cap) {
    const W = 460, Hh = 250, m = { l: 40, r: 14, t: 14, b: 30 }, x0 = b[0] - 10, x1 = b[b.length - 1] + 5;
    const X_ = x => m.l + (x - x0) / (x1 - x0) * (W - m.l - m.r);
    let s = axes(W, Hh, m, ymax, step);
    d.forEach((v, i) => { const h = v / ymax * (Hh - m.b - m.t); s += '<rect x="' + X_(b[i]) + '" y="' + (Hh - m.b - h) + '" width="' + (X_(b[i + 1]) - X_(b[i])) + '" height="' + h + '" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1.5"/>'; });
    b.forEach(v => { s += '<text class="mt" x="' + X_(v) + '" y="' + (Hh - m.b + 16) + '" text-anchor="middle">' + v + "</text>"; });
    return svgBox(W, Hh, s, cap);
  }
  /* Tableau HTML simple */
  const tab = (head, rows, cls) => '<div class="tbl' + (cls ? " " + cls : "") + '"><table><thead><tr>' + head.map(h => "<th>" + MATHS.fmt(h) + "</th>").join("") + "</tr></thead><tbody>" + rows.map(r => "<tr>" + r.map(c => "<td>" + MATHS.fmt(String(c)) + "</td>").join("") + "</tr>").join("") + "</tbody></table></div>";

  /* ===================== EXERCICES ===================== */
  const E = {};
  const notes = [8, 12, 10, 14, 12, 16, 9, 12, 15, 12];
  E.ex1 = { id: "ex1", t: "1 (données brutes ou non groupées)", q: H`<p>Un professeur a donné un devoir à 10 élèves. Voici les notes obtenues sur 20 :</p>` +
      tab(["N°", "1", "2", "3", "4", "5", "6", "7", "8", "9", "10"], [["Note ¤x_i¤"].concat(notes)]) +
      H`<ol><li>Décrire la situation statistique.</li><li>Calculer la médiane.</li><li>Calculer le mode.</li><li>Calculer l’étendue.</li><li>Calculer la moyenne.</li><li>Calculer la variance et l’écart type.</li><li>Construire un tableau d’effectif et de fréquence (distribution).</li></ol>`,
    a: H`<p><b>1)</b> Décrire la situation statistique revient à déterminer la population et sa taille, l’individu (ou l’unité statistique) et la variable étudiée et sa nature.</p><ul><li>Population et sa taille : 10 élèves d’une classe.</li><li>Individu : 1 élève.</li><li>Variable étudiée : ¤X¤ = note (variable quantitative continue).</li></ul>
<p><b>2)</b> On classe les observations par ordre croissant (ou décroissant) : 8, 9, 10, 12, 12, 12, 12, 14, 15, 16.</p>
<p>¤N=10¤ est pair, donc ¤Me=\dfrac{x_5+x_6}{2}=\dfrac{12+12}{2}=12¤.</p>
<p><b>3)</b> Le mode est la valeur qui apparaît le plus souvent dans la série statistique : ¤Mo=12¤ (cette valeur apparaît 4 fois).</p>
<p><b>4)</b> ¤E=x_{\max}-x_{\min}=16-8=8¤.</p>
<p><b>5)</b> ¤\mu=\dfrac{1}{N}\sum x_i=\dfrac{120}{10}=12¤.</p>
<p><b>6)</b></p>` + tab(["N°", "Note ¤x_i¤", "¤x_i-\\mu¤", "¤(x_i-\\mu)^2¤"], notes.map((n, i) => [i + 1, n, n - 12, (n - 12) ** 2]).concat([["Total", 120, "", 58]])) +
      H`¤¤V=\frac{1}{N}\sum(x_i-\mu)^2=\frac{58}{10}=5{,}8\qquad\qquad \sigma=\sqrt{V}=\sqrt{5{,}8}\approx 2{,}41¤¤
<p><b>Interprétation de ¤\sigma¤</b> : les notes s’écartent en moyenne de 2,41 autour de la moyenne 12. Les élèves ont des notes relativement rapprochées : il y a peu de dispersion.</p>
<p><b>7)</b></p>` + tab(["Note", "Effectif ¤n_i¤", "Fréquence ¤f_i¤ en %"], [[8, 1, "10 %"], [9, 1, "10 %"], [10, 1, "10 %"], [12, 4, "40 %"], [14, 1, "10 %"], [15, 1, "10 %"], [16, 1, "10 %"], ["Total", 10, "100 %"]]) +
      H`<p>Le tableau des effectifs et des fréquences est la <b>distribution</b> de la série statistique.</p>` };
  E.cv = { id: "cv", kind: "Exemple", t: "coefficient de variation", q: H`<p>Chez Renault, le salaire moyen est ¤\mu_1=2300¤ € avec un écart type ¤\sigma_1=100¤ €. Chez Nissan, ¤\mu_2=5600¤ ¥ et ¤\sigma_2=900¤ ¥. Comparer la dispersion des salaires chez Nissan et chez Renault.</p>`,
    a: H`<p>Les salaires ne sont pas dans la même unité : on compare les coefficients de variation.</p>¤¤CV_{\text{Renault}}=\frac{\sigma_1}{\mu_1}\times 100=\frac{100}{2300}\times 100\approx 4{,}35\ \%\qquad CV_{\text{Nissan}}=\frac{900}{5600}\times 100\approx 16{,}07\ \%¤¤
<p>¤CV_{\text{Renault}}<CV_{\text{Nissan}}¤ : les salaires chez Renault sont nettement moins dispersés que chez Nissan (dispersion faible chez Renault, modérée chez Nissan).</p>` };
  const sp = ["Football", "Tennis", "Judo", "Basket-ball", "Équitation", "Ski"], n09 = [160, 125, 75, 65, 40, 35], n10 = [162, 120, 70, 80, 35, 33];
  const pc = v => (v / 5).toFixed(1).replace(".", ",") + " %";
  const graph2 = bars(["Football", "Tennis", "Judo", "Basket", "Équit.", "Ski"], [{ n: "2009", c: "#2F8FB0", v: n09.map(v => v / 5) }, { n: "2010", c: "#D0457A", v: n10.map(v => v / 5) }], 35, 5, v => v + " %", "Répartition des sportifs selon le sport pratiqué en 2009 et 2010 (barres côte à côte).");
  E.ex2 = { id: "ex2", t: "2 (variable qualitative)", q: H`<p>Le tableau ci-dessous donne la distribution de personnes titulaires d’une seule licence sportive en fonction de la discipline qu’elles pratiquent.</p>` +
      tab(["Sport", "2009 : ¤n_i¤", "2009 : ¤f_i¤", "2010 : ¤n_i¤", "2010 : ¤f_i¤"], sp.map((s, i) => [s, n09[i], "", n10[i], ""]).concat([["Total", "", "", "", ""]])) +
      H`<ol><li>Décrire la situation statistique.</li><li>Compléter le tableau.</li><li>Déterminer le mode en 2009 et en 2010.</li><li>Représenter graphiquement les fréquences en 2009 et en 2010.</li></ol>`,
    a: H`<p><b>1)</b> Population : les sportifs détenant une seule licence. Taille : en 2009, ¤N=500¤ ; en 2010, ¤N=500¤. Individu (ou unité statistique) : 1 sportif. Variable étudiée : le sport ; c’est une variable qualitative nominale.</p><p><b>2)</b> ¤f_i=\dfrac{n_i}{N}¤ (dans Excel : <code>=B3/$B$9</code> ; total : <code>=SUM(B3:B8)</code>).</p>` +
      tab(["Sport", "2009 : ¤n_i¤", "2009 : ¤f_i¤", "2010 : ¤n_i¤", "2010 : ¤f_i¤"], sp.map((s, i) => [s, n09[i], pc(n09[i]), n10[i], pc(n10[i])]).concat([["Total", 500, "100 %", 500, "100 %"]])) +
      H`<p><b>3)</b> Le mode est la modalité qui a la plus grande fréquence (ou le plus grand effectif) : en 2009, ¤Mo=¤ football ; en 2010, ¤Mo=¤ football.</p>` +
      box("rq", "Pour une variable qualitative nominale, on ne peut pas calculer la médiane (les modalités ne se rangent pas).") +
      H`<p><b>4)</b> On représente les années 2009 et 2010 graphiquement, soit par un diagramme en barres côte à côte (<i>side by side</i>), soit par un diagramme en barres empilées.</p>` + graph2 };
  const k3 = [12, 21, 32, 20, 11, 292], f3 = ["3,1", "5,4", "8,2", "5,2", "2,8", "75,3"], F3 = ["3,1", "8,5", "16,8", "21,9", "24,7", "100"];
  E.ex3 = { id: "ex3", t: "3 (variable quantitative discrète)", q: H`<p>Une enquête statistique a été réalisée auprès d’une population de 388 familles afin d’étudier leur composition selon le nombre d’enfants. Les résultats obtenus sont présentés dans le tableau suivant :</p>` +
      tab(["Nombre d’enfants par famille ¤x_i¤", "0", "1", "2", "3", "4", "5", "Total"], [["Effectif ¤n_i¤", 12, 21, 32, 20, 11, "?", 388]]) +
      H`<ol><li>Décrire la situation statistique.</li><li>Compléter le tableau en calculant l’effectif manquant.</li><li>Déterminer le mode.</li><li>Calculer ¤Q_1¤, la médiane et ¤Q_3¤. Interpréter les FCC.</li><li>Calculer la moyenne arithmétique du nombre d’enfants par famille.</li><li>Calculer la variance et l’écart type.</li><li>Représenter graphiquement le nombre d’enfants par famille.</li><li>(Bonus) Calculer le premier décile ¤D_1¤.</li></ol>`,
    a: H`<p><b>1)</b> Population et sa taille : 388 familles. Individu (ou unité statistique) : 1 famille. Variable étudiée : ¤X¤ = nombre d’enfants par famille ; c’est une variable quantitative discrète.</p>
<p><b>2)</b> ¤388-(12+21+32+20+11)=292¤.</p>` +
      tab(["¤x_i¤", "¤n_i¤", "NCC", "¤f_i¤ (%)", "FCC (%)", "¤n_ix_i¤", "¤n_i(x_i-\\mu)^2¤"], [0, 1, 2, 3, 4, 5].map(i => [i, k3[i], [12, 33, 65, 85, 96, 388][i], f3[i], F3[i], k3[i] * i, ["216,7500", "221,8125", "162,0000", "31,2500", "0,6875", "164,2500"][i]]).concat([["Total", 388, "", "100", "", 1649, "796,7500"]])) +
      H`<p><b>3)</b> Mode ¤Mo=5¤ enfants : c’est la modalité qui a le plus grand effectif.</p>
<p><b>4)</b> Pour déterminer ¤Q_1¤, ¤Q_2=¤ médiane ¤Me¤ et ¤Q_3¤, on utilise soit les effectifs cumulés croissants (NCC), soit les fréquences cumulées croissantes (FCC). Pour les données groupées, les ¤x_i¤ sont répétés ¤n_i¤ fois.</p>
<ul><li><b>Calcul de ¤Q_1¤</b> : ¤Q_1¤ correspond à une FCC de 25 % (à un NCC de ¤\frac{N}{4}=\frac{388}{4}=97¤). ¤24{,}7\ \%<25\ \%\leq 100\ \%¤ (ou ¤96<97\leq 388¤), donc ¤Q_1=5¤ enfants par famille.</li><li><b>Calcul de ¤Q_2=Me¤</b> : FCC de 50 % ; ¤24{,}7\ \%<50\ \%\leq 100\ \%¤, donc ¤Me=Q_2=5¤ enfants par famille.</li><li><b>Calcul de ¤Q_3¤</b> : FCC de 75 % ; ¤24{,}7\ \%<75\ \%\leq 100\ \%¤, donc ¤Q_3=5¤ enfants par famille.</li></ul>
<p><b>Interprétation des FCC</b> : 3,1 % des familles n’ont pas d’enfants ; 16,8 % des familles ont au plus 2 enfants ; 100 % des familles ont au plus 5 enfants.</p>
<p><b>5)</b> ¤\mu=\dfrac{1}{N}\sum n_ix_i=\dfrac{1649}{388}\approx 4{,}25¤ enfants par famille.</p>
<p><b>6)</b> ¤V=\dfrac{1}{N}\sum n_i(x_i-\mu)^2=\dfrac{796{,}75}{388}\approx 2{,}05¤ ; ¤\sigma=\sqrt{V}\approx 1{,}43¤ enfant par famille.</p>
<p>Le nombre moyen d’enfants par famille est de 4,25, avec une dispersion par rapport à la moyenne (écart type) d’environ 1,43 enfant par famille.</p>
<p><b>7)</b> On représente une variable quantitative discrète par un <b>diagramme en bâtons</b> : en abscisse, la variable ¤x¤ ; en ordonnée, soit les effectifs, soit les fréquences.</p>` +
      sticks([0, 1, 2, 3, 4, 5], k3, 300, 50, "Nombre de familles selon le nombre d’enfants.") +
      H`<p><b>8) Bonus</b> : ¤D_1¤ correspond à une FCC de 10 % (ou à un NCC de ¤\frac{N}{10}¤). ¤8{,}5\ \%<10\ \%\leq 16{,}8\ \%¤, donc ¤D_1=2¤ enfants par famille.</p>` };
  const n4 = [25, 10, 15, 5, 15], cl = ["[10, 20[", "[20, 35[", "[35, 40[", "[40, 50[", "[50, 70["];
  E.ex4 = { id: "ex4", t: "4 (variable quantitative continue)", q: H`<p>Une association organise une collecte de fonds afin de financer ses activités sociales. À la fin de cette opération, elle relève les sommes collectées auprès des 70 étudiants qui ont participé à cette initiative. Les résultats sont regroupés dans le tableau suivant :</p>` +
      tab(["Sommes collectées (€)"].concat(cl).concat(["Total"]), [["Nombre d’étudiants ¤n_i¤"].concat(n4).concat([70])]) +
      H`<ol><li>Décrire la situation statistique.</li><li>Déterminer la classe du premier quartile ¤Q_1¤ et du troisième quartile ¤Q_3¤.</li><li>Déterminer la médiane et interpréter les FCC.</li><li>Déterminer la classe modale.</li><li>Calculer la moyenne des sommes collectées.</li><li>Calculer la variance et l’écart type des sommes collectées.</li><li>Déterminer l’étendue.</li><li>Représenter graphiquement la variable ¤X¤ = somme collectée.</li></ol>`,
    a: tab(["Classe", "¤n_i¤", "¤f_i=\\frac{n_i}{N}¤", "FCC", "Amplitude ¤a_i¤", "Densité ¤d_i=\\frac{n_i}{a_i}¤"], [0, 1, 2, 3, 4].map(i => [cl[i], n4[i], ["35,7 %", "14,3 %", "21,4 %", "7,1 %", "21,4 %"][i], ["35,7 %", "50,0 %", "71,4 %", "78,6 %", "100 %"][i], [10, 15, 5, 10, 20][i], ["2,5", "0,67", "3", "0,5", "0,75"][i]]).concat([["Total", 70, "100 %", "", "", ""]])) +
      tab(["Classe", "Centre ¤c_i¤", "¤n_ic_i¤", "¤n_i(c_i-\\mu)^2¤"], [0, 1, 2, 3, 4].map(i => [cl[i], [15, "27,5", "37,5", 45, 60][i], [375, 275, "562,5", 225, 900][i], ["8 457,43", "347,26", "253,03", "673,63", "10 619,10"][i]]).concat([["Total", "", "2 337,5", "20 350,45"]])) +
      H`<p><b>1)</b> Population et sa taille : 70 étudiants. Individu : 1 étudiant. Variable étudiée : ¤X¤ = somme collectée par un étudiant ; c’est une variable quantitative continue, représentée par des classes d’amplitudes différentes.</p>
<p><b>2)</b> ¤Q_1¤ correspond à une FCC de 25 % : ¤25\ \%\leq 35{,}7\ \%¤, donc ¤Q_1\in[10, 20[¤. ¤Q_3¤ correspond à une FCC de 75 % : ¤71{,}4\ \%<75\ \%<78{,}6\ \%¤, donc ¤Q_3\in[40, 50[¤.</p>
<p><b>3)</b> ¤Me¤ correspond à une FCC de 50 %, atteinte exactement à la fin de la classe ¤[20, 35[¤ : ¤Me\approx 35¤ €.</p>
<p><b>Interprétation des FCC</b> : 35,7 % des étudiants ont récolté moins de 20 € ; 50 % des étudiants ont récolté moins de 35 € ; 78,6 % des étudiants ont récolté moins de 50 €.</p>
<p><b>4)</b> Les classes n’ont pas la même amplitude : on utilise la densité. La classe modale est la classe qui a la plus grande densité : ¤[35, 40[¤ (¤d_i=3¤), donc le mode ¤Mo\in[35, 40[¤.</p>
<p><b>5)</b> On remplace chaque classe ¤[a, b[¤ par son centre ¤\dfrac{a+b}{2}¤ :</p>¤¤\mu=\frac{1}{N}\sum n_ic_i=\frac{2337{,}5}{70}\approx 33{,}39\ €¤¤
<p><b>6)</b> ¤V=\dfrac{1}{N}\sum n_i(c_i-\mu)^2=\dfrac{20\,350{,}45}{70}\approx 290{,}72¤ ; ¤\sigma=\sqrt{V}\approx 17{,}05¤ €.</p>
<p>La somme moyenne collectée par un étudiant est de 33,39 €, avec une dispersion par rapport à la moyenne (écart type) d’environ 17,05 €.</p>
<p><b>7)</b> ¤E=x_{\max}-x_{\min}=70-10=60¤ €.</p>
<p><b>8)</b> Lorsqu’on a une variable quantitative continue représentée par des classes d’amplitudes différentes, la représentation graphique est un <b>histogramme</b> : en abscisse, la variable ¤X¤ ; en ordonnée, les densités ¤d_i¤.</p>` +
      histo([10, 20, 35, 40, 50, 70], [2.5, 0.67, 3, 0.5, 0.75], 3.5, 0.5, "Histogramme des sommes collectées (hauteur = densité).") };

  /* ===================== SYNTHÈSE ===================== */
  const S = [];
  S.push({ id: "def", title: "I. Définition de la statistique descriptive", html:
    box("def", H`<p>La statistique descriptive permet de <b>collecter</b>, <b>organiser</b>, <b>résumer</b>, <b>présenter</b> et <b>analyser</b> des données concernant une population afin d’en dégager des informations utiles.</p><p>Elle utilise notamment des <b>tableaux</b>, des <b>graphiques</b> et des <b>indicateurs statistiques</b> (moyenne, médiane, écart type, etc.).</p>`) });
  S.push({ id: "pop", title: "II. Population, échantillon et individu", html:
    box("def", H`<ul><li><b>Population statistique</b> : ensemble des individus sur lesquels porte une étude statistique.</li><li><b>Individu</b> (ou <b>unité statistique</b>) : élément appartenant à la population étudiée.</li><li><b>Échantillon</b> : sous-ensemble de la population sélectionné pour réaliser une étude statistique.</li><li><b>Effectif total</b> (¤N¤) : le nombre total d’individus étudiés.</li></ul>`) +
    exemple(H`<p><b>Recensement</b>. Population : 66 millions de Français. Individu : 1 Français. Variable étudiée (caractère) : ¤X¤ = taille d’un Français.</p><p>On collecte 66 millions de données : ce sont des <b>données brutes</b>. On calcule ¤\mu=¤ taille moyenne ¤=\dfrac{1}{N}\sum x_i¤.</p><p>L’avantage : on obtient des valeurs exactes. L’inconvénient : le temps et l’argent.</p>`) +
    H`<p><b>Alternative</b> : un échantillon représentatif de taille ¤n¤ (c’est la <b>statistique inférentielle</b>). À chaque individu, on associe ¤X_i¤ = sa taille : ¤(X_1, X_2, \dots, X_n)¤ sont ¤n¤ variables aléatoires. On estime les paramètres ¤\mu¤ et ¤\sigma¤ par :</p><ul><li>¤\bar{x}¤ = la moyenne de l’échantillon ;</li><li>¤S¤ = l’écart type de l’échantillon.</li></ul>` +
    box("ret", H`<p>¤\bar{x}¤ et ¤S¤ s’appellent les <b>variables d’échantillonnage</b>. ⟦\bar{X}⟧ est un estimateur de ¤\mu¤ ; ⟦S⟧ est un estimateur de ¤\sigma¤.</p><p>¤\mu¤, ¤V¤ et ¤\sigma¤ sont les <b>paramètres de la population</b> ; ¤\bar{x}¤, ¤S^2¤ et ¤S¤ sont des <b>statistiques d’échantillon</b> (ce sont des variables aléatoires).</p>`) });
  S.push({ id: "var", title: "III. Caractère statistique (variable statistique)", html:
    box("def", H`<p>Un caractère statistique est une propriété que l’on observe ou mesure chez chaque individu de la population. On distingue 2 grandes catégories.</p>`) +
    H`<h3 class="mh3">A. Variable qualitative</h3><p>Elle décrit une caractéristique <b>non numérique</b>. On distingue 2 catégories :</p>
<ol><li><b>Qualitative nominale</b> : les modalités ne peuvent pas être classées dans un ordre particulier. <i>Exemples</i> : nationalité, sexe, couleur des yeux.</li><li><b>Qualitative ordinale</b> : les modalités peuvent être classées selon un ordre logique. <i>Exemples</i> : niveau de satisfaction, niveau d’études.</li></ol>
<h3 class="mh3">B. Variable quantitative</h3><p>Elle prend des <b>valeurs numériques</b>. On distingue 2 catégories :</p>
<ol><li><b>Quantitative discrète</b> : elle prend des valeurs isolées, généralement entières. <i>Exemples</i> : nombre d’enfants par famille, nombre de salariés d’une entreprise, etc.</li><li><b>Quantitative continue</b> (la plus utilisée) : elle peut prendre toutes les valeurs d’un intervalle. <i>Exemples</i> : salaire, taille, poids, hauteur (on raisonne comme l’ordinateur, qui peut donner autant de décimales qu’on veut).</li></ol>` +
    tab(["Type de variable", "Sous-type", "Exemples"], [["Qualitative", "nominale", "nationalité, sexe, couleur des yeux"], ["Qualitative", "ordinale", "niveau de satisfaction, niveau d’études"], ["Quantitative", "discrète", "nombre d’enfants, nombre de salariés"], ["Quantitative", "continue", "salaire, taille, poids"]]) });
  S.push({ id: "ind", title: "IV. Les principaux indicateurs statistiques", html:
    H`<h3 class="mh3">A. Les indicateurs de tendance centrale</h3><p>Ils permettent de déterminer <b>autour de quelles valeurs</b> les observations se concentrent : la moyenne arithmétique, la médiane, le mode, les quartiles.</p>
<h3 class="mh3">B. Les indicateurs de dispersion</h3><p>Ils mesurent la <b>variabilité</b> des observations : l’étendue, la variance, l’écart type, l’écart interquartile.</p>
<h3 class="mh3">Définitions et formules</h3>` +
    box("def", H`<ul><li><b>Médiane</b> ¤Me¤ : valeur qui partage la série rangée par ordre croissant en deux moitiés. Si ¤N¤ est pair, ⟦Me=\frac{x_{N/2}+x_{N/2+1}}{2}⟧ ; si ¤N¤ est impair, ⟦Me=x_{\frac{N+1}{2}}⟧.</li><li><b>Mode</b> ¤Mo¤ : la valeur (ou modalité) qui apparaît le plus souvent, celle qui a le plus grand effectif.</li><li><b>Étendue</b> : ⟦E=x_{\max}-x_{\min}⟧.</li><li><b>Quartiles</b> : ¤Q_1¤, ¤Q_2=Me¤, ¤Q_3¤ correspondent à des FCC de 25 %, 50 % et 75 % ; le <b>premier décile</b> ¤D_1¤ à une FCC de 10 %.</li><li><b>Écart interquartile</b> : ⟦Q_3-Q_1⟧.</li></ul>`, "Définitions") +
    box("ret", tab(["", "Population de taille ¤N¤", "Échantillon de taille ¤n¤"], [["Moyenne", "⟦\\mu=\\frac{1}{N}\\sum x_i⟧", "⟦\\bar{x}=\\frac{1}{n}\\sum x_i⟧"], ["Variance", "⟦V=\\frac{1}{N}\\sum(x_i-\\mu)^2⟧", "⟦S^2=\\frac{1}{n-1}\\sum(x_i-\\bar{x})^2⟧"], ["Écart type", "⟦\\sigma=\\sqrt{V}⟧", "⟦S=\\sqrt{S^2}⟧"]]), "Formules importantes : données brutes (non groupées)") +
    X(E.ex1) +
    H`<h3 class="mh3">C. Coefficient de variation</h3><p>L’écart type dépend de l’unité des données : on ne peut pas comparer directement un écart type en euros et un écart type en yens. Le coefficient de variation rapporte l’écart type à la moyenne.</p>` +
    box("def", H`⟦⟦CV=\frac{\text{écart type}}{\text{moyenne}}\times 100⟧⟧<p>Le ¤CV¤ n’a pas d’unité : il sert à comparer la dispersion de 2 ou plusieurs populations.</p><ul><li>Si ⟦CV<15\ \%⟧, la dispersion est <b>faible</b> ;</li><li>si ⟦15\ \%\leq CV\leq 30\ \%⟧, la dispersion est <b>modérée</b> ;</li><li>si ⟦CV>30\ \%⟧, la dispersion est <b>forte</b>.</li></ul>`, "Coefficient de variation (CV)") +
    box("rq", "On utilise l’écart type et non la variance pour interpréter, car l’écart type et les observations ¤x_i¤ ont la même unité.") +
    X(E.cv) +
    H`<h3 class="mh3">D. Données groupées</h3><p>Quand les données sont présentées dans un tableau d’effectifs, chaque valeur ¤x_i¤ est répétée ¤n_i¤ fois : on pondère donc par les effectifs. Les fréquences sont ¤f_i=\dfrac{n_i}{N}¤ ; les effectifs cumulés croissants (NCC) et les fréquences cumulées croissantes (FCC) servent à trouver les quartiles.</p>` +
    box("ret", tab(["", "Population de taille ¤N¤", "Échantillon de taille ¤n¤"], [["Moyenne", "⟦\\mu=\\frac{1}{N}\\sum n_ix_i⟧", "⟦\\bar{x}=\\frac{1}{n}\\sum n_ix_i⟧"], ["Variance", "⟦V=\\frac{1}{N}\\sum n_i(x_i-\\mu)^2⟧", "⟦S^2=\\frac{1}{n-1}\\sum n_i(x_i-\\bar{x})^2⟧"], ["Écart type", "⟦\\sigma=\\sqrt{V}⟧", "⟦S=\\sqrt{S^2}⟧"]]), "Formules pour données groupées") +
    H`<p><b>Méthode pour les quartiles</b> : on cherche la première modalité (ou classe) dont la FCC atteint ou dépasse 25 % (¤Q_1¤), 50 % (¤Me¤) ou 75 % (¤Q_3¤). Avec les effectifs : ¤\frac{N}{4}¤, ¤\frac{N}{2}¤, ¤\frac{3N}{4}¤.</p>` +
    box("def", H`<p>Pour une variable continue représentée par des classes ¤[b_i, b_{i+1}[¤ :</p><ul><li><b>Amplitude</b> : ⟦a_i=b_{i+1}-b_i⟧ ;</li><li><b>Centre</b> : ⟦c_i=\frac{b_i+b_{i+1}}{2}⟧ (il remplace ¤x_i¤ dans la moyenne et la variance) ;</li><li><b>Densité</b> : ⟦d_i=\frac{n_i}{a_i}⟧ ou ⟦d_i=\frac{f_i}{a_i}⟧.</li></ul><p>Lorsqu’on a des classes d’amplitudes différentes, on utilise la densité ¤d_i¤ pour déterminer le mode et pour représenter la variable. La <b>classe modale</b> est la classe qui a la plus grande densité.</p>`, "Classes : amplitude, centre et densité") +
    X(E.ex3) + X(E.ex4) });
  S.push({ id: "graph", title: "V. Représentation graphique", html:
    H`<p>Le graphique dépend de la nature de la variable :</p>` +
    tab(["Variable", "Représentation"], [["Qualitative", "diagramme en barres (côte à côte ou empilées), diagramme circulaire"], ["Quantitative discrète", "diagramme en bâtons"], ["Quantitative continue représentée par des classes", "histogramme (ordonnée : densités ¤d_i¤)"]]) +
    '<div class="mtwo">' + bars(["Foot", "Tennis", "Judo", "Basket", "Équit.", "Ski"], [{ n: "2009", c: "#2F8FB0", v: n09.map(v => v / 5) }], 35, 5, v => v + " %", "Diagramme en barres (variable qualitative).") +
    sticks([0, 1, 2, 3, 4, 5], k3, 300, 50, "Diagramme en bâtons (variable discrète).") + "</div>" +
    histo([10, 20, 35, 40, 50, 70], [2.5, 0.67, 3, 0.5, 0.75], 3.5, 0.5, "Histogramme (variable continue en classes).") +
    X(E.ex2) });

  const parts = [
    { t: "IV. Indicateurs statistiques", ex: [E.ex1, E.cv, E.ex3, E.ex4] },
    { t: "V. Représentation graphique", ex: [E.ex2] }
  ];

  /* ===================== FLASHCARDS ===================== */
  const flashcards = [
    { tag: "Définition", q: "À quoi sert la statistique descriptive ?", a: "Collecter, organiser, résumer, présenter et analyser des données sur une population, avec des tableaux, des graphiques et des indicateurs." },
    { tag: "Vocabulaire", q: "Population, individu, échantillon, effectif total ?", a: "Population : ensemble étudié. Individu (unité statistique) : un élément. Échantillon : sous-ensemble sélectionné. ¤N¤ : nombre total d’individus." },
    { tag: "Vocabulaire", q: "Que décrit-on dans « décrire la situation statistique » ?", a: "La population et sa taille, l’individu (unité statistique), la variable étudiée et sa nature." },
    { tag: "Estimateurs", q: "Paramètres de la population / statistiques d’échantillon ?", a: "¤\\mu¤, ¤V¤, ¤\\sigma¤ : paramètres. ¤\\bar{x}¤, ¤S^2¤, ¤S¤ : statistiques d’échantillon (variables aléatoires) ; ¤\\bar{X}¤ estime ¤\\mu¤, ¤S¤ estime ¤\\sigma¤." },
    { tag: "Variables", q: "Qualitative nominale vs ordinale ?", a: "Nominale : modalités sans ordre (nationalité, sexe). Ordinale : modalités ordonnées (satisfaction, niveau d’études)." },
    { tag: "Variables", q: "Quantitative discrète vs continue ?", a: "Discrète : valeurs isolées, souvent entières (nombre d’enfants). Continue : toutes les valeurs d’un intervalle (salaire, taille)." },
    { tag: "Indicateurs", q: "Indicateurs de tendance centrale ? de dispersion ?", a: "Centrale : moyenne, médiane, mode, quartiles. Dispersion : étendue, variance, écart type, écart interquartile." },
    { tag: "Médiane", q: "Médiane de données brutes ?", a: "Série rangée ; ¤N¤ pair : ¤\\frac{x_{N/2}+x_{N/2+1}}{2}¤ ; ¤N¤ impair : ¤x_{\\frac{N+1}{2}}¤." },
    { tag: "Mode", q: "Mode ? Classe modale ?", a: "Modalité de plus grand effectif. Avec des classes d’amplitudes différentes : la classe de plus grande densité ¤d_i¤." },
    { tag: "Formules", q: "Moyenne, variance, écart type (population, données brutes) ?", a: "¤\\mu=\\frac{1}{N}\\sum x_i¤ ; ¤V=\\frac{1}{N}\\sum(x_i-\\mu)^2¤ ; ¤\\sigma=\\sqrt{V}¤." },
    { tag: "Formules", q: "Variance et écart type d’un échantillon ?", a: "¤S^2=\\frac{1}{n-1}\\sum(x_i-\\bar{x})^2¤ ; ¤S=\\sqrt{S^2}¤." },
    { tag: "Formules", q: "Moyenne et variance pour données groupées ?", a: "¤\\mu=\\frac{1}{N}\\sum n_ix_i¤ ; ¤V=\\frac{1}{N}\\sum n_i(x_i-\\mu)^2¤ (centres ¤c_i¤ pour des classes)." },
    { tag: "Dispersion", q: "Étendue et écart interquartile ?", a: "¤E=x_{\\max}-x_{\\min}¤ ; ¤Q_3-Q_1¤." },
    { tag: "CV", q: "Coefficient de variation et lecture ?", a: "¤CV=\\frac{\\sigma}{\\mu}\\times 100¤, sans unité. ¤<15\\ \\%¤ faible ; 15 à 30 % modérée ; ¤>30\\ \\%¤ forte." },
    { tag: "Interprétation", q: "Pourquoi interpréter l’écart type plutôt que la variance ?", a: "L’écart type a la même unité que les observations." },
    { tag: "Quartiles", q: "À quelles FCC correspondent ¤Q_1¤, ¤Me¤, ¤Q_3¤, ¤D_1¤ ?", a: "25 %, 50 %, 75 %, 10 % (NCC : ¤\\frac{N}{4}¤, ¤\\frac{N}{2}¤, ¤\\frac{3N}{4}¤, ¤\\frac{N}{10}¤)." },
    { tag: "Classes", q: "Amplitude, centre, densité d’une classe ¤[b_i, b_{i+1}[¤ ?", a: "¤a_i=b_{i+1}-b_i¤ ; ¤c_i=\\frac{b_i+b_{i+1}}{2}¤ ; ¤d_i=\\frac{n_i}{a_i}¤." },
    { tag: "Graphiques", q: "Quel graphique pour quelle variable ?", a: "Qualitative : barres ou circulaire. Discrète : bâtons. Continue en classes : histogramme (ordonnée = densités)." },
    { tag: "Remarque", q: "Peut-on calculer la médiane d’une variable qualitative nominale ?", a: "Non : ses modalités ne peuvent pas être rangées." }
  ];

  /* ===================== FICHE ===================== */
  const ess = {
    idea: "On <b>décrit</b> la situation (population, individu, variable et sa nature), on <b>résume</b> la série par des indicateurs de tendance centrale et de dispersion, et on la <b>représente</b> avec le graphique adapté à la nature de la variable.",
    blocks: [
      { k: "tab", t: "Types de variables", head: ["Type", "Sous-type", "Graphique"], rows: [["Qualitative", "nominale / ordinale", "barres, circulaire"], ["Quantitative", "discrète", "bâtons"], ["Quantitative", "continue (classes)", "histogramme"]] },
      { k: "form", t: "Données brutes", items: [["Moyenne", "¤\\mu=\\frac{1}{N}\\sum x_i¤ ; ¤\\bar{x}=\\frac{1}{n}\\sum x_i¤"], ["Variance", "¤V=\\frac{1}{N}\\sum(x_i-\\mu)^2¤ ; ¤S^2=\\frac{1}{n-1}\\sum(x_i-\\bar{x})^2¤"], ["Écart type", "¤\\sigma=\\sqrt{V}¤ ; ¤S=\\sqrt{S^2}¤"], ["Médiane", "pair : ¤\\frac{x_{N/2}+x_{N/2+1}}{2}¤ ; impair : ¤x_{\\frac{N+1}{2}}¤"], ["Étendue", "¤E=x_{\\max}-x_{\\min}¤"]] },
      { k: "form", t: "Données groupées", items: [["Moyenne", "¤\\mu=\\frac{1}{N}\\sum n_ix_i¤"], ["Variance", "¤V=\\frac{1}{N}\\sum n_i(x_i-\\mu)^2¤"], ["Fréquence", "¤f_i=\\frac{n_i}{N}¤"], ["Quartiles", "FCC 25 %, 50 %, 75 % ; ¤D_1¤ : 10 %"]] },
      { k: "form", t: "Classes", items: [["Amplitude", "¤a_i=b_{i+1}-b_i¤"], ["Centre", "¤c_i=\\frac{b_i+b_{i+1}}{2}¤"], ["Densité", "¤d_i=\\frac{n_i}{a_i}¤ ; classe modale : ¤d_i¤ max"]] },
      { k: "form", t: "Coefficient de variation", items: [["Formule", "¤CV=\\frac{\\sigma}{\\mu}\\times 100¤ (sans unité)"], ["Lecture", "¤<15\\ \\%¤ faible ; 15–30 % modérée ; ¤>30\\ \\%¤ forte"]] },
      { k: "mem", t: "Schéma : histogramme", items: [histo([10, 20, 35, 40, 50, 70], [2.5, 0.67, 3, 0.5, 0.75], 3.5, 1, "")] }
    ]
  };

  /* ===================== ÉVALUATIONS ===================== */
  const T = "MÉTHODES QUANTITATIVES ET MATHÉMATIQUES";
  const cover = (d, b) => ["<b>Durée</b> : " + d, "<b>Calculatrice</b> : non programmable autorisée", "<b>Documents</b> : aucun", "<b>Barème</b> : sur " + b + " points"];
  const ev0 = { id: "mev-7-0", title: T, sub: "Évaluation éclair n° 0 · Chapitre 7 : statistiques descriptives", cover: cover("15 minutes", 10),
    intro: "Petite évaluation de 15 minutes sur les bases du chapitre 7. Réponds sous chaque question, puis ouvre la correction à droite.",
    ex: [{ h: "QUESTIONS RAPIDES", pts: "10 points", intro: H`<p>Notes de 8 étudiants : 11, 7, 14, 9, 11, 16, 12, 8.</p>`, items: [
      { q: H`<p>1. Nature de la variable « note » ? Et de la variable « filière d’études » ?</p>`, pt: "1,5 pt", z: .2, c: H`<p>Note : quantitative continue. Filière : qualitative nominale.</p>` },
      { q: H`<p>2. Médiane, mode et étendue des notes.</p>`, pt: "3 pts", z: .3, c: H`<p>Rangées : 7, 8, 9, 11, 11, 12, 14, 16. ¤Me=\dfrac{11+11}{2}=11¤ ; ¤Mo=11¤ ; ¤E=16-7=9¤.</p>` },
      { q: H`<p>3. Moyenne, variance et écart type (population).</p>`, pt: "3,5 pts", z: .35, c: H`<p>¤\mu=\dfrac{88}{8}=11¤. Écarts au carré : 0, 16, 9, 4, 0, 25, 1, 9, somme 64. ¤V=8¤, ¤\sigma\approx 2{,}83¤.</p>` },
      { q: H`<p>4. Coefficient de variation et lecture.</p>`, pt: "2 pts", z: .2, c: H`<p>¤CV=\dfrac{2{,}83}{11}\times 100\approx 25{,}7\ \%¤ : dispersion modérée.</p>` }] }] };
  const ev1 = { id: "mev-7-1", title: T, sub: "Évaluation d’entraînement n° 1 · Chapitre 7 : statistiques descriptives", cover: cover("1 h 30", 20),
    intro: "Sujet d’entraînement sur le chapitre 7. Écris sous chaque question, puis ouvre la correction à droite.",
    ex: [
      { h: "EXERCICE 1. VARIABLE DISCRÈTE", pts: "10 points", intro: H`<p>On a interrogé 200 clients d’une librairie sur le nombre de livres achetés dans le mois.</p>` + tab(["¤x_i¤", "0", "1", "2", "3", "4", "Total"], [["¤n_i¤", 30, 60, 50, 40, "?", 200]]), items: [
        { q: H`<p>a. Décrire la situation statistique et compléter l’effectif manquant.</p>`, pt: "2 pts", z: .3, c: H`<p>Population : 200 clients ; individu : 1 client ; ¤X¤ = nombre de livres achetés, quantitative discrète. Effectif manquant : ¤200-180=20¤.</p>` },
        { q: H`<p>b. Calculer les fréquences et les FCC, puis le mode, ¤Q_1¤, ¤Me¤ et ¤Q_3¤.</p>`, pt: "4 pts", z: .5, c: H`<p>¤f_i¤ : 15 %, 30 %, 25 %, 20 %, 10 % ; FCC : 15 %, 45 %, 70 %, 90 %, 100 %.</p><p>¤Mo=1¤ ; ¤Q_1=1¤ (15 % < 25 % ≤ 45 %) ; ¤Me=2¤ (45 % < 50 % ≤ 70 %) ; ¤Q_3=3¤ (70 % < 75 % ≤ 90 %).</p>` },
        { q: H`<p>c. Moyenne, variance, écart type et interprétation.</p>`, pt: "4 pts", z: .45, c: H`<p>¤\sum n_ix_i=0+60+100+120+80=360¤ : ¤\mu=1{,}8¤ livre.</p><p>¤\sum n_i(x_i-\mu)^2=30(3{,}24)+60(0{,}64)+50(0{,}04)+40(1{,}44)+20(4{,}84)=97{,}2+38{,}4+2+57{,}6+96{,}8=292¤ : ¤V=1{,}46¤, ¤\sigma\approx 1{,}21¤ livre.</p><p>En moyenne 1,8 livre par client, avec une dispersion d’environ 1,21 livre.</p>` }] },
      { h: "EXERCICE 2. VARIABLE CONTINUE", pts: "10 points", intro: H`<p>Salaires mensuels (en centaines d’euros) de 50 salariés :</p>` + tab(["Classe", "[10, 15[", "[15, 20[", "[20, 30[", "[30, 50["], [["¤n_i¤", 10, 20, 15, 5]]), items: [
        { q: H`<p>a. Calculer ¤f_i¤, FCC, amplitudes, densités et centres.</p>`, pt: "3 pts", z: .45, c: H`<p>¤f_i¤ : 20 %, 40 %, 30 %, 10 % ; FCC : 20 %, 60 %, 90 %, 100 %. ¤a_i¤ : 5, 5, 10, 20 ; ¤d_i¤ : 2 ; 4 ; 1,5 ; 0,25 ; ¤c_i¤ : 12,5 ; 17,5 ; 25 ; 40.</p>` },
        { q: H`<p>b. Classes de ¤Q_1¤, ¤Me¤, ¤Q_3¤ et classe modale.</p>`, pt: "2,5 pts", z: .3, c: H`<p>¤Q_1\in[15,20[¤ ; ¤Me\in[15,20[¤ ; ¤Q_3\in[20,30[¤ ; classe modale ¤[15,20[¤ (densité 4).</p>` },
        { q: H`<p>c. Moyenne, écart type et CV.</p>`, pt: "3 pts", z: .45, c: H`<p>¤\sum n_ic_i=125+350+375+200=1050¤ : ¤\mu=21¤ (2 100 €).</p><p>¤\sum n_i(c_i-21)^2=722{,}5+245+240+1805=3012{,}5¤ : ¤V=60{,}25¤, ¤\sigma\approx 7{,}76¤ ; ¤CV\approx 37\ \%¤ : dispersion forte.</p>` },
        { q: H`<p>d. Quel graphique faut-il tracer ? Que met-on en ordonnée ?</p>`, pt: "1,5 pt", z: .2, c: H`<p>Un histogramme, avec les densités ¤d_i¤ en ordonnée (classes d’amplitudes différentes).</p>` }] }
    ] };
  const ev2 = { id: "mev-7-2", title: T, sub: "Évaluation d’entraînement n° 2 · Chapitre 7 : statistiques descriptives", cover: cover("1 h 30", 20),
    intro: "Deuxième sujet d’entraînement sur le chapitre 7. Écris sous chaque question, puis ouvre la correction à droite.",
    ex: [
      { h: "EXERCICE 1. DONNÉES BRUTES", pts: "7 points", intro: H`<p>Temps de trajet (en minutes) d’un échantillon de 6 salariés : 20, 35, 25, 30, 40, 30.</p>`, items: [
        { q: H`<p>a. Médiane, mode, étendue.</p>`, pt: "2 pts", z: .3, c: H`<p>Rangés : 20, 25, 30, 30, 35, 40 ; ¤Me=30¤ ; ¤Mo=30¤ ; ¤E=20¤.</p>` },
        { q: H`<p>b. ¤\bar{x}¤, ¤S^2¤ et ¤S¤ (il s’agit d’un échantillon).</p>`, pt: "3 pts", z: .4, c: H`<p>¤\bar{x}=\dfrac{180}{6}=30¤ ; écarts au carré : 100, 25, 0, 0, 25, 100, somme 250 ; ¤S^2=\dfrac{250}{5}=50¤ ; ¤S\approx 7{,}07¤ min.</p>` },
        { q: H`<p>c. Pourquoi divise-t-on par ¤n-1¤ ? Que représentent ¤\bar{x}¤ et ¤S¤ ?</p>`, pt: "2 pts", z: .3, c: H`<p>Pour un échantillon, on divise par ¤n-1¤ dans la formule de ¤S^2¤. ¤\bar{x}¤ et ¤S¤ sont des statistiques d’échantillon (variables aléatoires) qui estiment ¤\mu¤ et ¤\sigma¤.</p>` }] },
      { h: "EXERCICE 2. VARIABLE QUALITATIVE", pts: "5 points", intro: H`<p>Moyen de transport de 400 salariés : voiture 180, transports en commun 120, vélo 60, marche 40.</p>`, items: [
        { q: H`<p>Nature de la variable, fréquences, mode, peut-on calculer une médiane ? Quel graphique ?</p>`, pt: "5 pts", z: .5, c: H`<p>Qualitative nominale. ¤f_i¤ : 45 %, 30 %, 15 %, 10 %. Mode : voiture. Pas de médiane (pas d’ordre). Diagramme en barres ou circulaire.</p>` }] },
      { h: "EXERCICE 3. COMPARAISON DE DISPERSIONS", pts: "8 points", items: [
        { q: H`<p>Entreprise A : ¤\mu=1800¤ €, ¤\sigma=540¤ €. Entreprise B (Suisse) : ¤\mu=6000¤ CHF, ¤\sigma=600¤ CHF. Comparer les dispersions des salaires et conclure.</p>`, pt: "8 pts", z: .55, c: H`<p>¤CV_A=\dfrac{540}{1800}\times 100=30\ \%¤ (modérée, à la limite de forte) ; ¤CV_B=\dfrac{600}{6000}\times 100=10\ \%¤ (faible).</p><p>Les unités diffèrent, on compare les CV : les salaires sont bien plus dispersés dans l’entreprise A.</p>` }] }
    ] };

  return { fid: "maths-ch7", label: "Chapitre 7", title: "Statistiques descriptives", sections: S, parts, flashcards, ess, quick: ev0, evals: [ev1, ev2] };
};
