/* Advanced Excel (S2) : exercices intégrés des Blocks 6 à 9, révision du semestre et cinq anciens examens, avec réponses.
   Énoncés résumés en français ; les fichiers de départ sont sur MyCourses. Exercices : corrigés officiels vérifiés.
   Examens : aucun corrigé officiel, réponses recalculées dans les fichiers de départ.
   Une question = [numéro, énoncé, réponse (texte = formule, tableau = plusieurs formules, {s:[…]} = étapes), résultat, explication, Block].
   Pages « excelii-ex » et « excelii-exam » (déclarées dans index.html). « Réussi » est mémorisé avec la progression (fiche-xlex-ok, fiche-xlan-ok). */
(function(){
const css=document.createElement('style');css.textContent=`
.xe-bar{display:flex;flex-wrap:wrap;gap:10px 14px;align-items:center;margin:0 0 18px}.xe-bar .n{color:var(--muted);font-size:14.5px;margin-right:auto}
.xe-in{color:var(--ink);max-width:78ch;margin:0 0 14px}.xe-f{overflow-wrap:anywhere}
.xe h3{font-family:var(--f-display);font-size:21px;margin:28px 0 10px}.xe h2{font-family:var(--f-display);font-size:25px;margin:30px 0 10px}
.xq2{background:var(--surface);border:1px solid var(--line);border-radius:12px;padding:12px 16px;margin:0 0 12px}
.xq2 .t{display:grid;grid-template-columns:auto minmax(0,1fr) auto;gap:4px 12px;align-items:start}.xq2 .t p{margin:0}
.xq2 .k{font-family:var(--f-mono);font-weight:600;font-size:13px;color:var(--accent);background:var(--accent-soft);border-radius:999px;padding:2px 10px;white-space:nowrap}
.xq2 label{display:inline-flex;gap:6px;align-items:center;font-size:13px;color:var(--muted);white-space:nowrap;cursor:pointer}.xq2 input{accent-color:var(--accent);width:17px;height:17px}
.xq2.ok{border-color:var(--accent)}.xq2 details{margin-top:9px}.xq2 summary{cursor:pointer;color:var(--accent);font-weight:600;font-size:14.5px;width:fit-content}
.xq2 .a{margin-top:9px;display:grid;gap:7px;font-size:15px}.xq2 .a p,.xq2 .a ol{margin:0}.xq2 .a ol{padding-left:20px}.xq2 .a>div{min-width:0}
.xq2 code{overflow-wrap:anywhere}.xe .scroll{overflow-x:auto}.xe-m td:not(:first-child),.xe-m th:not(:first-child){text-align:center;white-space:nowrap}.xe-m td,.xe-m th{padding:6px 10px}
@media (max-width:560px){.xq2 .t{grid-template-columns:auto 1fr}.xq2 .t>div{grid-column:1/-1;grid-row:2}.xq2 label{justify-self:end}}
@media print{.xq2{break-inside:avoid}}`;document.head.append(css);
const e=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;'),fx=s=>'<div><code class="fx">'+e(s)+'</code></div>';
const S=(...s)=>({s}),bk=n=>'<a href="#'+(n<6?'excel-':'excelii-')+n+'">Block '+n+'</a>';
const ans=q=>(typeof q[2]==='string'?fx(q[2]):Array.isArray(q[2])?q[2].map(fx).join(''):'<ol>'+q[2].s.map(x=>'<li>'+x+'</li>').join('')+'</ol>')+(q[3]?'<p><b>Résultat :</b> '+q[3]+'</p>':'')+(q[4]?'<p>'+q[4]+'</p>':'')+(q[5]?'<p>À revoir : '+[].concat(q[5]).map(bk).join(', ')+'</p>':'');
const box=(c,t,b)=>'<div class="box '+c+'"><b class="t">'+t+'</b>'+b+'</div>';
/* recette du graphique, reprise dans plusieurs sujets */
const GR=(sd,why)=>S('Dans les cellules grises, pour chaque colonne : moyenne <code>AVERAGE</code>, écart type <code>'+sd+'</code> ('+why+'), erreur type = écart type ÷ <code>SQRT(COUNT(…))</code>, marge = 1.96 × erreur type.','Sélectionner les moyennes avec leurs titres, puis Insert ▸ Clustered Column.','Chart Design ▸ <b>Switch Row/Column</b> : chaque barre devient une série, avec sa couleur et sa propre barre d’erreur.','Cliquer sur une barre, + ▸ Error Bars ▸ More Options ▸ Custom ▸ Specify Value : la <b>marge</b> de cette barre, en positif et en négatif. Recommencer pour l’autre barre.','Comparer avec le modèle : titre, légende, axe, couleurs.');

/* ================= Exercices ================= */
const EX=[
{id:'b6',t:'Block 6',f:'IntegratedTrainingExerciseBlock6InitialFile.csv, Resource1.txt et Resource2.txt',i:'100 demandes de prix. Il manque les prix et les quantités de deux ressources, à récupérer dans deux fichiers texte. Si l’import bloque, le fichier « ALLdata.csv » contient toutes les données.',q:[
['Préparer','Ouvrir le .csv et l’enregistrer en .xlsx, puis charger les deux fichiers .txt et les enregistrer aussi en .xlsx.',S('File ▸ Open, choisir le .txt, <b>Delimited</b>, Next.','Cocher <b>Comma</b> pour Resource1, <b>Semicolon</b> pour Resource2. Vérifier l’aperçu.','Save As ▸ Excel Workbook (*.xlsx).'),'','Rester en .csv ferait perdre les formules et les couleurs.',6],
['D:G','Récupérer le prix et la quantité des ressources 1 et 2 dans les deux autres classeurs.','=XLOOKUP($A15,[Block6Resource1.xlsx]Sheet1!$A$15:$A$114,[Block6Resource1.xlsx]Sheet1!D$15:D$114)','14 et 15 pour la première ligne (ressource 1)','Laisser les classeurs ouverts et cliquer dans l’autre fichier : Excel écrit le nom du classeur. Adapter le nom de la feuille, les lignes et les colonnes à ce que montre ton import.',1],
['Q1','C1 : quantité de ressource 1 pour le produit écrit en B1.','=XLOOKUP(B1,A15:A114,E15:E114)','15','',1],
['Q2','C2 : nombre de produits du groupe écrit en B2.','=COUNTIF(B15:B114,B2)','15','',3],
['Q3','B3 : corrélation entre le coût total (J) et le prix de la ressource 2 (F).','=CORREL(F15:F114,J15:J114)','≈ 0.458','',4],
['Q4','C4 : coût total des produits du groupe écrit en B4.','=SUMIF(B15:B114,B4,J15:J114)','9 171','',3],
['Q5','C5 : coût total moyen des produits du groupe écrit en B5.','=AVERAGEIF(B15:B114,B5,J15:J114)','390.75','',3],
['Q6','E6 : nombre de produits du groupe B6 dans la région D6.','=COUNTIFS(B15:B114,B6,C15:C114,D6)','5','',3],
['Q7','K15:M114 : coût total augmenté du pourcentage de la ligne 1. Une seule formule, à recopier partout.','=$J15*(1+K$1)','597.30 · 651.60 · 705.90 sur la première ligne','<b>$J</b> bloque la colonne du coût, <b>$1</b> bloque la ligne des pourcentages.',3],
['Q8','B7 : chiffre d’affaires attendu, avec les prix M et les quantités N.','=SUMPRODUCT(M15:M114,N15:N114)','4 767 218.30','',3],
['Q9','Recalculer le coût en O, puis trouver avec IF le produit dont le coût en J est faux.',['=D15*E15+F15*G15+H15*I15','=IF(O15<>J15,"ERROR","OK")'],'Ligne 40, produit Healthyex : 999 au lieu de 644','<code>&lt;&gt;</code> veut dire « différent de ».',2]]},
{id:'b7',t:'Block 7',f:'Block7IntegratedTrainingExercise1InitialExcel.xlsx et Exercise2InitialExcel.csv',i:'Deux exercices de texte et de recherche. Le premier découpe un code comme <code>P03-2122.S1.MIS-1701..1a</code> : salle, année, semestre, majeure, cours, groupe.',q:[
'Exercice 1 : découper un code',
['H','Position du premier « - » dans G.','=FIND("-",G3)','4','',7],
['I, J','La salle : avec la colonne H, puis en une seule formule.',['=LEFT(G3,H3-1)','=LEFT(G3,FIND("-",G3)-1)'],'P03','−1 pour ne pas garder le tiret.',7],
['K, L','Nombre de caractères, puis position de « .. ».',['=LEN(G3)','=FIND("..",G3)'],'24 et 21','',7],
['M, N','Le groupe : avec K et L, puis en une seule formule.',['=RIGHT(G3,K3-L3-1)','=RIGHT(G3,LEN(G3)-FIND("..",G3)-1)'],'1a','FIND donne la position du <b>premier</b> des deux points : on enlève 1 de plus pour le second.',7],
['O, P','Tout sauf la salle, puis l’année.',['=RIGHT(G3,K3-H3)','=LEFT(O3,FIND(".",O3)-1)'],'2122.S1.MIS-1701..1a, puis 2122','',7],
['Q à T','La majeure, en quatre étapes : sans le groupe, sans le cours, après le premier point, après le second.',['=LEFT(G3,FIND("..",G3)-1)','=LEFT(Q3,FIND("-",Q3,6)-1)','=RIGHT(R3,LEN(R3)-FIND(".",R3))','=RIGHT(S3,LEN(S3)-FIND(".",S3))'],'MIS','Le <b>6</b> de FIND fait commencer la recherche après le premier tiret, qui est en position 4 ou 5.',7],
'Exercice 2 : 1 000 visiteurs',
['Q1','Supprimer les 10 noms en double.',S('Sélectionner A12:C1022 (titres compris).','Data ▸ Remove Duplicates, <b>My data has headers</b>, cocher seulement la colonne du nom.'),'1 000 lignes restent (13 à 1012)','',7],
['Q2','D : écrire UNKNOWN si l’âge manque, sinon rien.','=IF(ISBLANK(B13),"UNKNOWN","")','30 âges inconnus','',7],
['Q3','Fond rouge si l’âge est inférieur à B1 ou inconnu, lettres rouges s’il dépasse B2.',S('Sélectionner B13:B1012.','Highlight Cells Rules ▸ Less Than : <code>=$B$1</code>, Custom Format ▸ Fill rouge.','Highlight Cells Rules ▸ Greater Than : <code>=$B$2</code>, Custom Format ▸ Font rouge.'),'','Une cellule vide compte pour 0, donc « inférieur à 18 » : la première règle suffit pour les âges inconnus.',7],
['Q4','A4 : liste déroulante avec tous les noms.',S('Data ▸ Data Validation ▸ Allow : <b>List</b>.','Source : <code>=$A$13:$A$1012</code>.'),'','',7],
['Q5','C4 : la personne choisie a-t-elle payé ?','=VLOOKUP(A4,A13:C1012,3,FALSE)','N pour Mr. A. Blanchard','FALSE = correspondance exacte.',7],
['Q6','C5 : à quelle ligne de A13:A1012 se trouve ce nom ?','=MATCH(A4,A13:A1012,0)','4','',7],
['Q8, Q9','A7 : liste avec « Age » et « Paid ». C7 : numéro de la colonne choisie.','=MATCH(A7,B12:C12,0)','2 pour Paid','Source de la liste : <code>=$B$12:$C$12</code>. L’énoncé n’a pas de Q7.',7],
['Q10','A9 : liste des dix premiers noms. A10 : Age ou Paid. B9 : la valeur correspondante.','=INDEX(B13:C22,MATCH(A9,A13:A22,0),MATCH(A10,B12:C12,0))','30 pour Mr. A. Blanchard et Age','Premier MATCH : la ligne. Second MATCH : la colonne.',7],
['Q11, Q12','E : enlever les espaces en trop. F : tout en majuscules.',['=TRIM(A13)','=UPPER(E13)'],'Ms. A. Krzywdzik (Antoine !*)','',7],
['Q13','Les initiales du prénom : en trois étapes (G, H, I), puis en une formule (J).',['=RIGHT(E13,LEN(E13)-4)','=FIND(". ",G13)','=LEFT(G13,H13)','=LEFT(RIGHT(E13,LEN(E13)-4),FIND(". ",RIGHT(E13,LEN(E13)-4)))'],'A.','« Ms. » et l’espace font 4 caractères.',7],
['Q14','K : le nom de famille.',['=RIGHT(LEFT(E13,FIND(" (",E13)-1),LEN(LEFT(E13,FIND(" (",E13)-1))-FIND(". ",LEFT(E13,FIND(" (",E13)-1),4)-1)','=MID(E13,5+LEN(I13)+1,FIND(" (",E13)-LEN(I13)-6)'],'Krzywdzik','La première est celle du corrigé. La seconde, plus courte, part des initiales trouvées en I : elle commence après « Ms. », les initiales et un espace.',7],
['Q15, Q16','L : nom - initiales. M : la colonne E sans le point après Ms ou Mr.',['=CONCAT(K13," - ",I13)','=REPLACE(E13,3,1,"")'],'Krzywdzik - A. et Ms A. Krzywdzik (Antoine !*)','REPLACE travaille à une <b>position</b> : le 3<sup>e</sup> caractère, sur 1 caractère.',7]]},
{id:'b8',t:'Block 8',f:'Block8IntegratedTrainingExercise1InitialExcel.xlsx',i:'1 000 trajets de 15 camions. L’identifiant <code>AEC_255269606</code> cache les dimensions : largeur 255, hauteur 269, longueur 606 (3 ou 4 chiffres). La cellule H19 contient une erreur exprès : ne pas la corriger.',q:[
'Feuille TransportDetails',
['Q1','C : garder seulement les chiffres.','=RIGHT(A16,LEN(A16)-FIND("_",A16))','2432891220','',7],
['Q2 à Q4','D, E, F : largeur, hauteur, longueur.',['=LEFT(C16,3)','=MID(C16,4,3)','=RIGHT(C16,LEN(C16)-6)'],'243, 289, 1220','La longueur a 3 <b>ou</b> 4 chiffres : on enlève les 6 premiers au lieu de compter depuis la fin.',7],
['Q5','G : capacité en m³.','=D16*E16*F16/1000000','85.67694','De cm³ à m³ : diviser par 1 000 000. La multiplication convertit le texte en nombres ; sinon, utiliser VALUE.',7],
['Q6','I : charge maximale du camion, sur la feuille TruckMasterData.','=VLOOKUP(A16,TruckMasterData!B$2:C$16,2,FALSE)','228.56','',7],
['Q7','J : capacité restante, arrondie au multiple de 0.05 <b>supérieur</b>. Fond rouge si elle dépasse 5. Taper 5 en J19.','=CEILING(I16-H16,0.05)','3.85','MROUND irait au plus proche, parfois vers le bas. Mise en forme : Highlight Cells Rules ▸ Greater Than ▸ 5.',8],
['Q8, Q9','C1:C3 : 1<sup>re</sup>, 5<sup>e</sup> et 20<sup>e</sup> plus grandes capacités restantes. C5:C6 : la plus petite et la 10<sup>e</sup> plus petite.',['=LARGE(J16:J1015,5)','=SMALL(J16:J1015,10)'],'70.25, 70.05, 69.80, puis 0 et 0.05','',4],
['Q10, Q11','C8 : rang de 3.85 depuis le haut. C9 : rang de 33 depuis le bas. Sans moyenne des rangs.',['=RANK.EQ(3.85,J16:J1015)','=RANK.EQ(33,J16:J1015,1)'],'952 et 458','Le <b>1</b> final classe du plus petit au plus grand. Le corrigé écrit RANK, qui donne la même chose.',8],
['Q12','C11 : charge moyenne, malgré l’erreur en H19.','=AGGREGATE(1,6,H16:H1015)','≈ 134.10','1 = AVERAGE, 6 = ignorer les erreurs.',8],
['Q13','C13 : 1 000 unités à livrer avec le premier camion, toujours plein sauf au dernier trajet. Combien au dernier ?','=MOD(1000,I16)','85.76','4 trajets pleins : 4 × 228.56 = 914.24.',8],
'Autres feuilles',
['Q14','OverviewOfTrucks : la liste des camions, chacun une fois.','=UNIQUE(TransportDetails!A16:A1015)','15 camions','',8],
['Q15','SortedTransports : tous les trajets, triés par camion.','=SORT(TransportDetails!A16:J1015,1,1)','','',8],
['Q16','RidesForSelectedTruck1 et 2 : les trajets du camion choisi en A1, puis moyenne, écart type, erreur type et marge.',['=FILTER(TransportDetails!A16:J1015,TransportDetails!A16:A1015=A1)','=AVERAGE(H10:H1009)','=STDEV.S(H10:H1009)','=H3/SQRT(COUNT(H10:H1009))','=H4*1.96'],'HJINB_243259606 : 61.70, 20.46, 2.92, 5.73<br>AEC_255269606 : 87.98, 20.03, 2.19, 4.28','Prendre une plage assez longue : le nombre de lignes change avec le camion. L’énoncé ajoute <code>"&lt;&gt;"""</code> dans COUNT ; c’est inutile, COUNT ne compte déjà que les nombres.',8],
['Q17','Graphique des deux moyennes avec leurs intervalles de confiance à 95 %.',GR('STDEV.S','échantillon'),'','Sans Switch Row/Column, les deux barres partagent la même marge.',8],
['Q18','Trajets dont la charge maximale est ≥ 200 <b>et</b> la capacité restante < 20.','=FILTER(TransportDetails!A16:J1015,(TransportDetails!I16:I1015>=200)*(TransportDetails!J16:J1015<20))','132 trajets','<b>*</b> veut dire ET, <b>+</b> veut dire OU.',8],
['Q19a','Scenarios : enregistrer les huit tailles de carton dans D5:F5.',S('Data ▸ What-If Analysis ▸ Scenario Manager ▸ Add.','Un nom, Changing cells <code>D5:F5</code>, puis largeur, hauteur, longueur.','Répéter, puis Summary avec Result cells <code>L5,M5</code>.'),'Le moins d’espace perdu : 70 × 70 × 100, avec 8.77 m³ et 288 min. Le moins de temps : 110 × 110 × 110 ou 110 × 120 × 110, avec 88 min.','Entre ces deux derniers, le second perd moins de place (15.44 m³ contre 20.77).',8],
['Q19b','Réécrire les formules G5:K5.',['=ROUNDDOWN(A5/D5,0)','=ROUNDDOWN(B5/E5,0)','=ROUNDDOWN(C5/F5,0)','=G5*H5*I5','=J5*D5*E5*F5/1000000'],'Cartons de 50 : 4 × 5 × 24 = 480 cartons, 60 m³','On arrondit vers le bas : un carton ne rentre pas à moitié.',8]]},
{id:'b9',t:'Block 9',f:'les fichiers « Block9 » : Part1, Offset, DataTables, MacroTrainingExercise et MonteCarloSimulation',i:'Cinq petits exercices : dates, OFFSET, Data Tables, macro et simulation.',q:[
'Dates et heures (feuille DateTime, B3 = 24/03/2023 11:12:42)',
['B4:B9','Année, mois, jour, heure, minutes, secondes de B3.',['=YEAR(B3)','=MONTH(B3)','=DAY(B3)','=HOUR(B3)','=MINUTE(B3)','=SECOND(B3)'],'2023, 3, 24, 11, 12, 42','',9],
['D4, E4','La date seule : avec B4:B6, puis avec B3 seulement.',['=DATE(B4,B5,B6)','=DATE(YEAR(B3),MONTH(B3),DAY(B3))'],'24/03/2023','',9],
['D7, E7','L’heure seule, de la même façon.',['=TIME(B7,B8,B9)','=TIME(HOUR(B3),MINUTE(B3),SECOND(B3))'],'11:12:42','',9],
['B11, B12','Date et heure de maintenant, puis date du jour.',['=NOW()','=TODAY()'],'','F9 actualise.',1],
['E9, E10','Fin d’un abonnement de 3 puis 6 mois.',['=EDATE(B3,3)','=EDATE(B3,6)'],'24/06/2023 et 24/09/2023','',9],
['B17, B18','Dernier jour du mois, puis 100 jours avant.',['=EOMONTH(B3,0)','=B3-100'],'31/03/2023 et 14/12/2022','',9],
['B19, B20','Jours ouvrés entre B18 et B3, sans puis avec les jours fériés E17:E20.',['=NETWORKDAYS(B18,B3)','=NETWORKDAYS(B18,B3,E17:E20)'],'73 et 72','Un seul des quatre jours fériés tombe en semaine : le lundi 2 janvier 2023.',9],
['B21','10 jours ouvrés après B18, en comptant B18.','=WORKDAY(B18,10-1)','27/12/2022','WORKDAY ne compte pas le jour de départ, NETWORKDAYS si : d’où le −1.',9],
['B22, B23','Retrouver B3 à partir de B18 et du nombre de jours ouvrés.',['=WORKDAY(B18,B19-1)','=WORKDAY(B18,B20-1,E17:E20)'],'24/03/2023','',9],
['B25, B26','Début d’un abonnement de 1 mois fini le 25/12/2022, puis de 3 mois fini le 01/01/2023.',['=EDATE(E17,-1)','=EDATE(E19,-3)'],'25/11/2022 et 01/10/2022','Un nombre négatif remonte dans le temps.',9],
['Conversions','°C en °F, °F en °C, km en miles, miles en km.',['=CONVERT(B3,"C","F")','=CONVERT(B7,"km","mi")'],'37 °C = 98.6 °F','Les unités respectent les majuscules.',9],
['Dice','Lancer deux dés 500 fois, puis un histogramme à 11 classes.',['=RANDBETWEEN(1,6)','=SUM(B2:C2)','=AVERAGE(D2:D501)'],'Moyenne proche de 7','11 classes : les sommes vont de 2 à 12.',9],
'OFFSET',
['1.1','48 mois de ventes : total par trimestre, une seule formule à recopier.','=SUM(OFFSET(B$2:B$4,(E2-1)*3,0))','52, 42, 49, 45…','Le premier bloc, décalé de 3 lignes à chaque trimestre.',9],
['1.2, 1.3','Total par semestre (K), puis par année (O).',['=SUM(OFFSET(B$2:B$7,(I2-1)*6,0))','=SUM(OFFSET(B$2:B$13,(N2-1)*12,0))'],'94, 94, 90… puis 188, 165, 175, 175','La consigne dit « O1 » pour l’année : c’est O2, O1 est le titre.',9],
['2.1 à 2.3','10 jours par vendeur : 5 premiers jours, 5 derniers, puis les 10, pour le vendeur F2.',['=SUM(OFFSET(C$2:C$6,(F2-1)*10,0))','=SUM(OFFSET(C$7:C$11,(F2-1)*10,0))','=SUM(OFFSET(C$2:C$11,(F2-1)*10,0))'],'30, 36, 66 pour le vendeur 1','Taille du bloc et pas du décalage sont deux choses différentes : 5 lignes, mais un pas de 10.',9],
['2.4','Vérifier le total du vendeur sans OFFSET.','=SUMIF(A2:A201,F2,C2:C201)','66','La consigne écrit COUNTIF, qui compte les lignes. Le corrigé utilise bien <b>SUMIF</b>.',3],
['3','20 matchs, 7 joueurs par équipe : score total, puis meilleur score, à domicile et à l’extérieur.',['=SUM(OFFSET($C$2:$C$8,14*(F2-1),0))','=SUM(OFFSET($C$9:$C$15,14*(F2-1),0))','=MAX(OFFSET($C$2:$C$8,14*(J2-1),0))','=MAX(OFFSET($C$9:$C$15,14*(J2-1),0))'],'64, 61, 14, 21 au premier match','Un match occupe 2 × 7 = 14 lignes.',9],
'Data Tables',
['Travellers','Facture pour 1 à 14 voyageurs, listés en G3:G16.',S('H2 : <code>=D12</code>, une ligne au-dessus et une colonne à droite.','Sélectionner G2:H16, Data ▸ What-If Analysis ▸ Data Table.','<b>Column</b> input cell : <code>D5</code>.'),'390, 505, 620… : 115 de plus par voyageur','',9],
['Travellers 2','Pareil, mais les nombres sont en ligne (H2:U2).',S('G3 : <code>=D12</code>.','Sélectionner G2:U3, Data Table.','<b>Row</b> input cell : <code>D5</code>.'),'','',9],
['Stocktrading','Profit pour plusieurs prix d’achat (colonne F) et de vente (ligne 3).',S('F3, dans le coin : <code>=C8</code>.','Sélectionner F3:U18, Data Table.','Row input cell : <code>C5</code> (vente). Column input cell : <code>C3</code> (achat).'),'Achat 20, vente 100 : 63.40','Frais = 3 % de l’achat + 20 % du gain ; <code>MAX(0,…)</code> évite une taxe en cas de perte.',9],
'Macro',
['House1 à 5','Enregistrer une macro sur House1, puis la lancer sur les autres maisons.',S('Sélectionner A1, puis View ▸ Macros ▸ <b>Record Macro</b>. Nom sans espace.','Cliquer sur A1, puis C7 : « Price per m2 of total surface », D7 : <code>=G9/G8</code>.','C8 : « surface building », D8 : <code>=G8-G11</code>. C9 : « Price per m2 of building », D9 : <code>=G9/D8</code>.','G14 : Highlight Cells Rules ▸ Equal To ▸ L, fond rouge. <b>Stop Recording</b>.','Autre feuille : sélectionner A1, View ▸ Macros ▸ Run.'),'House1 : 225, 400 et 1 125','Enregistrer en <b>.xlsm</b>, sinon la macro est perdue.',9],
'Monte-Carlo',
['Moving time','Temps de trajet aléatoire de 4 à 12 minutes, moyenne 8, pour 150 étudiants.',S('I2:L2 : <code>=RANDBETWEEN(1,3)</code>. M2 : <code>=SUM(I2:L2)</code>.','D5 : <code>=M2</code>. Sélectionner C5:D155, Data Table, Column input cell : <b>la cellule vide C4</b>.','G5 : <code>=FREQUENCY(D6:D155,F5:F18)</code>, puis un graphique en barres.','I5 : <code>=COUNTIF(D6:D25,"&gt;10")</code> pour les 20 premiers étudiants.'),'Change à chaque F9','Additionner plusieurs tirages donne une forme en cloche. Un seul RANDBETWEEN(4,12) donnerait une distribution plate.',9],
['Moving Time Adv','Même chose pour 4 000 étudiants, puis 100 séances : combien commencent avec au moins 3 retardataires ?',['=COUNTIF(OFFSET(D$6:D$25,20*(I23-1),0),">10")','=COUNTIF(OFFSET(D$6:D$45,40*(I23-1),0),">10")','=COUNTIF(J23:J122,">=3")'],'Environ 12 séances sur 100 avec 20 étudiants, 45 avec 40','<i>Complément</i> : valeurs exactes par le calcul. Un étudiant est en retard avec une probabilité de 5/81.',9],
['GettingToWork','8 activités de durée aléatoire, 1 000 simulations : quand partir pour arriver à l’heure ?',S('E2 : <code>=RANDBETWEEN(C2,D2)</code>, à recopier. E11 : <code>=SUM(E2:E9)</code>.','H2 : <code>=E11</code>. Sélectionner G2:H1002, Data Table, Column input cell : une cellule vide.','<code>AVERAGE</code>, <code>STDEV.S</code>, puis moyenne + 1.96 × écart type.'),'Environ 42.5 + 1.96 × 5 ≈ 52 minutes','<i>Nuance</i> : 1.96 laisse 2.5 % de chaque côté, donc 52 minutes donnent 97.5 % de chances d’être à l’heure. Pour 95 % d’un seul côté, ce serait 1.645, soit 51 minutes.',9]]},
{id:'s2',t:'Révision S2',f:'IntegratedTrainingExerciseS2_InitialExcel.xlsx',i:'Un exercice sur tout le semestre. Dans l’énoncé Word, des indices sont écrits en blanc dans la colonne de droite.',q:[
'Sheet1 : codes produit',
['G','Assembler A à F pour obtenir 2018-BE_A.4.a-Blue.','=CONCATENATE(A3,"-",B3,"_",C3,".",D3,".",E3,"-",F3)','2018-BE_A.4.a-Blue','',7],
['I','Couper le code à 10 caractères, le 10<sup>e</sup> étant « ! ».','=REPLACE(H3,10,20,"!")','2018-BE_A!','À partir du 10<sup>e</sup> caractère, on remplace 20 caractères (donc toute la fin) par « ! ».',7],
['J','Remplacer chaque point par %.','=SUBSTITUTE(H3,".","%")','2018-BE_A%4%a-Blue','',7],
['K','L’année.','=LEFT(H3,4)','2018','C’est du texte : utiliser VALUE si on veut un nombre.',7],
['L','Le code pays.',['=LEFT(RIGHT(H3,LEN(H3)-5),FIND("_",RIGHT(H3,LEN(H3)-5))-1)','=MID(H3,6,FIND("_",H3)-6)'],'BE','La première est celle du corrigé, la seconde fait la même chose avec MID.',7],
['M','Le groupe de produits complet.',['=LEFT(RIGHT(H3,LEN(H3)-FIND("_",H3)),FIND("-",RIGHT(H3,LEN(H3)-FIND("_",H3)))-1)','=MID(H3,FIND("_",H3)+1,FIND("-",H3,6)-FIND("_",H3)-1)'],'A.4.a','Même remarque. Le 6 fait sauter le premier tiret.',7],
['N','Tout en majuscules.','=UPPER(H3)','2018-BE_A.4.A-BLUE','',7],
['O42','Chiffre d’affaires total.','=SUMPRODUCT(O3:O40,P3:P40)','8 898','',3],
['O43 à O45','Quantité moyenne pour BE, pour BE en 2019, puis nombre de lignes FR.',['=AVERAGEIF(L3:L40,"BE",P3:P40)','=AVERAGEIFS(P3:P40,L3:L40,"BE",K3:K40,2019)','=COUNTIF(L3:L40,"FR")'],'4, 3.75 et 15','AVERAGEIFS commence par la plage à moyenner, AVERAGEIF la met à la fin.',3],
'Sheet2 : températures',
['B1, B2','Listes déroulantes des années et des pays.',S('Data Validation ▸ List, source <code>=$C$9:$Q$9</code>.','Puis <code>=$B$10:$B$24</code>.'),'','',7],
['D2, E2, B3','Position de l’année, position du pays, puis la température.',['=MATCH(B1,C9:Q9,0)','=MATCH(B2,B10:B24,0)','=INDEX(C10:Q24,E2,D2)'],'France en 2023 : 1, 2 et 16 °C','INDEX : la ligne d’abord, la colonne ensuite.',7],
['B4','La même en Fahrenheit.','=CONVERT(B3,"C","F")','60.8','',9],
['B5, B6','France pour l’année choisie, puis 2022 pour le pays choisi.',['=HLOOKUP(B1,C9:Q11,3,FALSE)','=XLOOKUP(B1,C9:Q9,C11:Q11)','=VLOOKUP(B2,B10:D24,3,FALSE)','=XLOOKUP(B2,B10:B24,D10:D24)'],'16 et 10','Dans HLOOKUP, la ligne des années compte pour 1 : la France est la ligne 3.',7],
['F2, G2','3<sup>e</sup> plus haute valeur de 2020, 4<sup>e</sup> plus basse de 2019.',['=LARGE(F10:F24,3)','=SMALL(G10:G24,4)'],'23 et 12','',4],
['H2, I2','Rang de 13 en 2018 (le plus chaud = 1), rang de 17 en 2017 (le plus froid = 1).',['=RANK.EQ(13,H10:H24)','=RANK.EQ(17,I10:I24,1)'],'9 et 7','',8],
['J2','Moyenne de 2016, malgré l’erreur en J14.','=AGGREGATE(1,6,J10:J24)','≈ 16.07','<b>Erreur du corrigé</b> : il prend J10:K24, donc aussi 2015, et trouve 15.55.',8],
['S à Y','Lignes 10 à 13 : moyenne, écart type, erreur type, marge, bornes, puis graphique.',['=AVERAGE(C10:Q10)','=STDEV.S(C10:Q10)','=T10/SQRT(15)','=1.96*U10','=S10+V10','=S10-V10'],'Bulgarie : 8.13 ± 0.81 · France : 15.13 ± 1.72 · Allemagne : 7.73 ± 0.95 · Iran : 20.60 ± 1.31','Dans Error Bars ▸ Custom, donner la marge (V), pas les bornes.',8],
['Protection','Tout verrouiller, sauf les cellules jaunes.',S('Cellules jaunes : Format Cells ▸ Protection ▸ décocher <b>Locked</b>.','Review ▸ <b>Protect Sheet</b>.'),'','',6],
'Sheet3 : couleurs et dates',
['C3','La liste des six couleurs.','=UNIQUE(A3:A320)','Blue, Red, White, Black, Pink, Purple','',8],
['E','Garder chaque couleur une fois, sans formule.',S('Sélectionner E3:E320, Data ▸ Remove Duplicates.'),'','',7],
['J','Trouver et corriger la faute de frappe.',S('Sélectionner J3:J320, Data Validation ▸ List, source <code>=$C$3:$C$8</code>.','Data Validation ▾ ▸ <b>Circle Invalid Data</b>.','Corriger la cellule entourée.'),'J87 : « Whyte » devient « White »','',7],
['N4','Ventes par couleur, à recopier jusqu’en N9.','=SUMIF(J$3:J$320,M4,K$3:K$320)','799, 474, 677, 343, 64, 59','White donne 667 tant que la faute n’est pas corrigée.',3],
['N12 à N16','Jour, mois, année, heure, minutes de I3.',['=DAY(I3)','=MONTH(I3)','=YEAR(I3)','=HOUR(I3)','=MINUTE(I3)'],'29, 12, 2017, 19, 15','',9],
['N17 à N19','Fin du mois, fin du mois trois mois plus tard, même jour deux mois plus tard.',['=EOMONTH(I3,0)','=EOMONTH(I3,3)','=EDATE(I3,2)'],'31/12/2017, 31/03/2018, 28/02/2018','Il n’y a pas de 29 février 2018 : EDATE s’arrête au 28.',9],
['N20 à N22','Jours ouvrés entre I3 et I4, sans puis avec les jours fériés ; fin d’un projet de 30 jours ouvrés.',['=NETWORKDAYS(I3,I4)','=NETWORKDAYS(I3,I4,M28:M68)','=WORKDAY(I3,30)'],'1 251, 1 225 et 09/02/2018','',9],
['N23, N24','Fin d’un abonnement de 30 jours qui commence le lendemain, puis date de demain.',['=I3+30','=TODAY()+1'],'28/01/2018','',9],
'Sheet4',
['E','Couper « 1,Russia,Moskva,8297000 » en quatre colonnes.',S('Sélectionner la colonne E, Data ▸ Text to Columns.','Delimited ▸ <b>Comma</b> seulement, Finish.'),'','Ne pas cocher Space : « St Petersburg » serait coupé en deux.',6]]}];

/* ================= Anciens examens ================= */
const AN=[
{id:'m26',t:'Mai 2026',k:'mai 2026',f:'InitialFileExamAdvancedExcelmay26 MadePublic.xlsx',i:'Résultats de matchs de tennis : vainqueur, main, taille, âge, score, durée.',q:[
'Sheet1',
['Q1','B3 : nom du vainqueur (E) du match dont le numéro (A) est en C3.','=XLOOKUP(C3,A17:A70,E17:E70)','Alejandro Davidovich Fokina (match 37)','Aussi possible : <code>=INDEX(E17:E70,MATCH(C3,A17:A70,0))</code>.',[1,7]],
['Q2','B4 : taille du 3<sup>e</sup> plus grand vainqueur (G), avec le rang en C4.','=LARGE(G17:G70,C4)','198','',4],
['Q3','B5 : liste déroulante avec les deux tournois, réglée sur Brisbane.',S('Data ▸ Data Validation ▸ Allow : <b>List</b>.','Source : <code>Brisbane,United Cup</code> (avec un point-virgule si ton Excel sépare les arguments par « ; »).','Choisir Brisbane.'),'','',7],
['Q4','B6 : âge moyen (I) des vainqueurs gauchers (F = L), arrondi à la demi-année <b>supérieure</b>.','=CEILING(AVERAGEIF(F17:F70,"L",I17:I70),0.5)','33 (moyenne : 32.86)','MROUND arrondirait au plus proche : 28.14 donnerait 28 au lieu de 28.5.',[3,8]],
['Q5','D : le numéro de série 45292 doit s’afficher comme une date.',S('Sélectionner D17:D70.','Home ▸ format de nombre ▸ <b>Short Date</b>.'),'01/01/2024','La valeur ne change pas, seulement son affichage.',9],
['Q6','B7 : jours du lundi au vendredi entre D17 et le jour d’ouverture du fichier, les deux compris.','=NETWORKDAYS(D17,TODAY())','780 le 27 décembre 2026','<b>TODAY()</b>, pas une date tapée : le résultat doit changer chaque jour.',9],
['Q7','B8 : position de la durée C8 dans P17:P70, de la plus longue à la plus courte.','=RANK.EQ(C8,P17:P70)','4','Sans troisième argument : ordre décroissant.',8],
['Q8','B9 : écrire exactement « The loser had 6 points », où 6 est le nombre entre parenthèses du score C9.','="The loser had "&MID(C9,FIND("(",C9)+1,FIND(")",C9)-FIND("(",C9)-1)&" points"','The loser had 6 points','Le nombre peut avoir deux chiffres : on calcule sa longueur entre les parenthèses. Garder les espaces à l’intérieur des guillemets.',7],
['Q9','A, B, C : fond vert sur les lignes des vainqueurs gauchers.',S('Sélectionner <b>A17:C70</b>.','Conditional Formatting ▸ New Rule ▸ Use a formula : <code>=$F17="L"</code>.','Format ▸ Fill ▸ vert.'),'Lignes 28, 39, 41, 61 et 62','<b>$F</b> : les trois colonnes regardent toutes la colonne F. 17 : la première ligne sélectionnée.',7],
'Sheet2 à Sheet5',
['Q10','Sheet2, A13:K28 : le tableau A1:P11 avec lignes et colonnes échangées.','=TRANSPOSE(A1:P11)','16 lignes × 11 colonnes','Une seule formule en A13. Paste Special ▸ Transpose ne garderait pas le lien.',8],
['Q11','Sheet3, C2 : chaque nationalité une seule fois.','=UNIQUE(A2:A55)','20 nationalités, de BUL à CRO','Sans TRUE à la fin : TRUE ne garderait que celles qui n’apparaissent qu’une fois.',8],
['Q12','Sheet4 : graphique de la taille moyenne dans deux tournois, avec intervalles à 95 %. Données = échantillon.',GR('STDEV.S','<b>échantillon</b>'),'186.79 ± 1.40 et 191.59 ± 2.26 (39 matchs chacun)','L’axe du modèle commence à 180 : Format Axis ▸ Minimum. Les intervalles (185.4 à 188.2 et 189.3 à 193.9) ne se chevauchent pas : la différence est significative.',8],
['Q13','Sheet5, G2:H11 : total des aces et des doubles fautes par jour, avec 5 matchs par jour.','=SUM(OFFSET(B$2:B$6,5*($F2-1),0))','Jour 1 : 48 et 72 · jour 2 : 46 et 53','Une seule formule pour les deux colonnes : B devient C en recopiant à droite, et $F reste bloquée.',9]]},
{id:'m24',t:'Mai 2024',k:'mai 2024 (rattrapage)',f:'Advanced Excel Retake InitialFile May2024 AVAILABLE ONLINE.xlsx',i:'Empreinte carbone de sites web et de leurs hébergeurs.',q:[
'Dataset',
['T1','Q2 : ligne de l’identifiant P2 dans A1:A200.','=MATCH(P2,A1:A200,0)','45','La plage part de A1 : le titre compte pour la ligne 1.',7],
['T2','Q3 : adresse (B) qui se trouve à la ligne P3.','=INDEX(B1:B200,P3)','generic.wg.spotify.com','',7],
['T3','R4 : nombre de sites « Certified Gold Partner » hébergés par « Google Inc. » (P4 et Q4).','=COUNTIFS(C1:C200,P4,E1:E200,Q4)','3','',3],
['T4 à T6','I, J, K : année, mois, jour de 2023_08_11, en texte.',['=LEFT(H2,4)','=MID(H2,6,2)','=RIGHT(H2,2)'],'2023, 08, 11','',7],
['T7','L : la vraie date, au format DD/MM/YYYY.','=DATE(I2,J2,K2)','11/08/2023','Format Cells ▸ Custom : <code>dd/mm/yyyy</code>.',9],
['T8','M : le nombre écrit en texte dans G.','=VALUE(G2)','595','',7],
['T9','Q5 : 6<sup>e</sup> plus grande empreinte (D), avec le rang en P5.','=LARGE(D2:D200,P5)','1.95','',4],
['T10','Q6 : la partie entière de P6 (84.786).','=ROUNDDOWN(P6,0)','84','<code>=INT(P6)</code> marche aussi ici. ROUND donnerait 85.',8],
'Tableaux dynamiques',
['T11','HostedByWebsiteOnce, A2 : hébergeurs (F) qui apparaissent <b>exactement une fois</b>.','=UNIQUE(Dataset!F2:F200,FALSE,TRUE)','22 adresses','Le troisième argument, TRUE, fait toute la différence.',8],
['T12','SelectedPartners, A4 : lignes dont le statut est A1 <b>ou</b> B1.','=FILTER(Dataset!A2:G200,(Dataset!C2:C200=A1)+(Dataset!C2:C200=B1))','34 lignes (8 Silver et 26 Gold)','<b>+</b> veut dire OU, et chaque condition a ses parenthèses.',8],
'Measurements et Calculations',
['T13','F et G : consommation de jour (12 lignes), puis de nuit (12 lignes suivantes), pour 30 jours.',['=SUM(OFFSET(C$2:C$13,24*(E2-1),0))','=SUM(OFFSET(C$14:C$25,24*(E2-1),0))'],'Jour 1 : 1 599 et 1 135','Blocs de 12 lignes, mais un pas de <b>24</b> : une journée entière.',9],
['T14','Graphique de la moyenne de C2:C721 avec son intervalle à 95 %. Données = population entière.',S('<code>=AVERAGE(C2:C721)</code>, puis <code>=STDEV.P(C2:C721)</code> car c’est la <b>population</b>.','Erreur type : écart type ÷ <code>SQRT(COUNT(C2:C721))</code>. Marge : 1.96 × erreur type.','Graphique en barres avec la moyenne seule, puis Error Bars ▸ Custom avec la marge.','Axe du modèle : de 0 à 120, de 5 en 5.'),'109.29 ± 1.54','',8],
['T15','G3:U17 : prix total selon les quantités du produit 1 (F) et du produit 2 (ligne 2).',S('F2, dans le coin : <code>=D22</code>.','Sélectionner F2:U17, Data ▸ What-If Analysis ▸ Data Table.','Row input cell : <code>C20</code> (produit 2). Column input cell : <code>B20</code> (produit 1).'),'1 et 1 : 351 · 2 et 3 : 1 000','Vérifier avec la case qui correspond au formulaire de départ : 2 et 3 doit donner 1 000.',9]]},
{id:'a24',t:'Avril 2024',k:'avril 2024',f:'AdvanceExcel Exam InitialFile April2024 AVAILABLE ONLINE.xlsx',i:'Trois notes par pays, par année et par produit. 10 pays, toujours dans le même ordre.',q:[
'TestData',
['Q1','D11:D810 : un code pays_année_produit.','=A11&"_"&B11&"_"&C11','FR_2015_D001','Avec TEXTJOIN : <code>=TEXTJOIN("_",FALSE,A11:C11)</code>.',7],
['Q2','H11:H810 : moyenne des trois notes, malgré des erreurs.','=AGGREGATE(1,6,E11:G11)','3.67, puis 3 en H12','AVERAGE afficherait #DIV/0! dès qu’une note est en erreur.',8],
['Q3','I11:I810 : le code pays en majuscules.','=UPPER(A11)','FR, puis BE','',7],
['Q4','E11:E810 : fond rouge si la note est de 3 ou moins.',S('Sélectionner E11:E810.','Conditional Formatting ▸ Highlight Cells Rules ▸ More Rules ▸ <b>less than or equal to</b> 3, fond rouge.'),'487 cellules','« Less Than 3 » oublierait les 3.',7],
['Q5','D4 : l’année du code C4 (Be_2016_F02).','=MID(C4,FIND("_",C4)+1,4)','2016','Le code pays a 1, 2 ou 3 lettres : chercher le premier « _ » au lieu de compter.',7],
['Q6','D5 : ligne du code C5 dans D11:D810.','=MATCH(C5,D11:D810,0)','2','Q1 doit être faite : MATCH cherche dans ses codes.',7],
['Q7','D6 : la date 6 mois après C6 (31/03/2024).','=EDATE(C6,6)','30/09/2024','Septembre n’a pas de 31 : EDATE s’en occupe. C6 + 180 serait faux.',9],
['Q8','C7 : liste déroulante des 10 pays, réglée sur UK.',S('Data Validation ▸ List, source <code>=$A$11:$A$20</code>.','Choisir UK.'),'','',7],
['Q9','E8 : une date au hasard entre C8 et D8.','=RANDBETWEEN(C8,D8)','Entre le 11/01/2024 et le 31/03/2024','Une date est un nombre. Mettre la cellule au format Date.',9],
['Q10','L et M : moyenne de Rating_1 pour les 5 premiers pays, puis les 5 derniers, de chaque groupe de 10 lignes.',['=AVERAGE(OFFSET(E$11:E$15,10*(N11-1),0))','=AVERAGE(OFFSET(E$16:E$20,10*(N11-1),0))'],'L11 : 3.6, L12 : 2.2 · M11 : 3.2, M12 : 3.4','La colonne N donne déjà le numéro du groupe. Sans elle : <code>ROW()-11</code>.',9],
'Autres feuilles',
['Q11','SelectedData, A4 : lignes du pays A1 <b>et</b> du produit C1.','=FILTER(TestData!A11:G810,(TestData!A11:A810=A1)*(TestData!C11:C810=C1))','10 lignes, de 2015 à 2024','<b>*</b> veut dire ET.',8],
['Q12','MakeManyColumns : couper « France*20423*D001 » de la colonne B en trois colonnes, sans toucher à A.',S('Sélectionner B2:B302, Data ▸ Text to Columns ▸ Delimited.','<b>Other</b> : taper <code>*</code>.','Destination : <code>$B$2</code>.'),'France | 20423 | D001','',6],
['Q13','Picture1 : tricheurs par cours en 2022 et 2024, avec intervalles à 95 %. Données = population entière.',GR('STDEV.P','<b>population</b>'),'42.83 ± 4.66 et 146.25 ± 25.87','Titre et légende du modèle à recopier, barres bleue et orange.',8],
['Q14','Final, H4:N18 : prix du carrelage selon la taille des carreaux (G) et la surface (ligne 3).',S('G3, dans le coin : <code>=C7</code>.','Sélectionner G3:N18, Data Table.','Row input cell : <code>C5</code> (surface). Column input cell : <code>C3</code> (taille).'),'0.5 et 200 : 9 600 · 1 et 300 : 20 400','',9]]},
{id:'j23',t:'Juin 2023',k:'juin 2023 (rattrapage)',f:'Retake1803june23InitialExcelFile_PUBLIC.xlsx',i:'999 ventes, une par jour. Certaines cellules contiennent des erreurs : ne pas les modifier.',q:[
'Sheet1',
['Q1','D5 : nombre de ventes avec la note C5.','=COUNTIF(K2:K1000,C5)','205','',3],
['Q2','D6 : note de la vente dont l’identifiant est en C6.','=XLOOKUP(C6,H2:H1000,K2:K1000)','1','',1],
['Q3','D7 : pays (G) à la ligne C7, titre compris.','=INDEX(G1:G1000,C7)','CY','',7],
['Q4','D8 : code de sécurité de 9-AB_11_63%148.','=MID(C8,FIND("-",C8)+1,FIND("_",C8)-FIND("-",C8)-1)','AB','Le code n’a pas toujours deux lettres : on calcule sa longueur entre « - » et « _ ».',7],
['Q5','D9 : 18<sup>e</sup> plus petite vente, malgré des erreurs dans J.','=AGGREGATE(15,6,J2:J1000,C9)','21','15 = SMALL, 6 = ignorer les erreurs, puis le rang. SMALL seul renverrait une erreur.',8],
['Q6, Q7','D10 : le mois de C10. D11 : le dernier jour du mois de C11.',['=MONTH(C10)','=EOMONTH(C11,0)'],'2 et 31/01/2019','Mettre D11 au format Date.',9],
['Q8','D15:D114 : note moyenne de chaque semaine de 7 jours.','=AVERAGE(OFFSET(K$2:K$8,7*(C15-1),0))','3, puis 1.86','',9],
'Autres feuilles',
['Q9','Question9, A4 : prix de Sheet2 qui apparaissent <b>exactement une fois</b>.','=UNIQUE(Sheet2!C2:C500,FALSE,TRUE)','12 prix : 26, 29, 1, 32, 34, 35, 37, 41, 44, 48, 49, 51','',8],
['Q10','Question10 : couper « 1985_Chicago_Joan Samuelson_2_21_21 » en colonnes.',S('Sélectionner A1:A54, Data ▸ Text to Columns ▸ Delimited.','<b>Other</b> : <code>_</code>. Ne pas cocher Space.'),'6 colonnes','',6],
['Q11','Sheet3, B2:C503 : fond jaune sous 80.',S('Highlight Cells Rules ▸ Less Than ▸ 80, Custom Format ▸ Fill jaune.'),'187 cellules','',7],
['Q12','A2:A503 : trouver et corriger le mauvais code pays (codes valides en E2:E28).',S('Data Validation ▸ List, source <code>=$E$2:$E$28</code>.','<b>Circle Invalid Data</b>, corriger la cellule entourée.','Laisser la validation en place.'),'A200 : « Fl » (L minuscule) devient « FI »','',7],
['Q13','Sheet4 : émissions moyennes de deux pays, avec intervalles à 95 %. Données = échantillon.',GR('STDEV.S','<b>échantillon</b>'),'9 509.55 ± 239.23 et 8 042.97 ± 57.10','Les intervalles sont loin l’un de l’autre : les émissions du pays A sont significativement plus élevées.',8],
['Q14','FinalQuestions, F3 : un nombre décimal au hasard entre 0 et 1.','=RAND()','','',9],
['Q15','J3:J52 : profit pour 1 à 50 vendeurs.',S('J2 : <code>=F20</code>.','Sélectionner I2:J52, Data Table.','Column input cell : <code>F9</code>.'),'−25, 150, 325… puis 8 550 pour 50 vendeurs','',9]]},
{id:'m23',t:'Mai 2023',k:'mai 2023',f:'FinalExamInitialFile_PostedPublicly.xlsx',i:'Même fichier de ventes que juin 2023, avec d’autres questions.',q:[
'Sheet1',
['Q1','D5 : vente moyenne du pays C5.','=AVERAGEIF(G2:G1000,C5,J2:J1000)','≈ 58.89','',3],
['Q2','D6 : vente dont l’identifiant est en C6.','=XLOOKUP(C6,H2:H1000,J2:J1000)','32','',1],
['Q3','D7 : ligne de la date C7 dans F1:F1000, titre compris.','=MATCH(C7,F1:F1000,0)','23','',7],
['Q4','D8 : la largeur (63) dans 9-AB_11_63%148.',['=RIGHT(C8,LEN(C8)-FIND("_",C8))','=RIGHT(M5,LEN(M5)-FIND("_",M5))','=LEFT(N5,FIND("%",N5)-1)'],'63','En trois étapes : M5 enlève tout jusqu’au premier « _ », N5 jusqu’au second, et D8 s’arrête avant « % ».',7],
['Q5','D9 : 7<sup>e</sup> plus grande vente.','=LARGE(J2:J1000,C9)','100','',4],
['Q6','D10 : dernier jour du mois, 3 mois après C10 (22/02/2019).','=EOMONTH(C10,3)','31/05/2019','',9],
['Q7','C11 : note moyenne, malgré des erreurs dans K.','=AGGREGATE(1,6,K2:K1000)','≈ 3.02','',8],
['Q8','D15:D114 : ventes de chaque semaine de 7 jours.','=SUM(OFFSET(J$2:J$8,7*(C15-1),0))','396, puis 501','',9],
'Autres feuilles',
['Q9','Question9, A6 : lignes de Sheet2 dont le pays est B3 (MT).','=FILTER(Sheet2!A2:D500,Sheet2!B2:B500=B3)','18 lignes','Les dates s’affichent en nombres : mettre la colonne A au format Date.',8],
['Q10','Question10 : couper « 1985,Chicago,Joan Samuelson,2,21,21 » en colonnes.',S('Sélectionner A1:A54, Data ▸ Text to Columns ▸ Delimited.','<b>Comma</b>. Ne pas cocher Space.'),'6 colonnes','',6],
['Q11','Sheet3, B2:C28 : fond vert au-dessus de 90.',S('Highlight Cells Rules ▸ Greater Than ▸ 90, Custom Format ▸ Fill vert.'),'29 cellules','',7],
['Q12','A2:A28 : trouver et corriger le mauvais code pays.',S('Data Validation ▸ List, source <code>=$E$2:$E$28</code>, puis <b>Circle Invalid Data</b>.'),'A18 : « R0 » (zéro) devient « RO »','',7],
['Q13','Note moyenne de deux publicités, avec intervalles à 95 %. Données = population entière.',GR('STDEV.P','<b>population</b>'),'84.48 ± 5.08 et 93.48 ± 1.42','Titre du modèle : Comparing two commercials.',8],
['Q14','FinalQuestions, F3 : un nombre au hasard entre 20 et 50.','=RANDBETWEEN(20,50)','','',9],
['Q15','J5:J24 : profit pour 1 à 20 vendeurs.',S('J4 : <code>=F18</code>.','Sélectionner I4:J24, Data Table.','Column input cell : <code>F7</code>.'),'−700 pour 1 vendeur, 166.67 pour 5, 3 190.48 pour 20','Profit positif à partir de 5 vendeurs.',9]]}];

/* ---------- Ce qui revient ---------- */
const MX=[['Recherche : XLOOKUP, INDEX, MATCH','Q2, Q3','Q2, Q3','Q6','T1, T2','Q1'],['Extraire un morceau de texte','Q4','Q4','Q5','T4 à T6','Q8'],['Dates','Q6','Q6, Q7','Q7','T7','Q5, Q6'],['OFFSET, un bloc par ligne','Q8','Q8','Q10','T13','Q13'],['FILTER, UNIQUE, TRANSPOSE','Q9','Q9','Q11','T11, T12','Q10, Q11'],['Graphique avec intervalle à 95 %','Q13','Q13','Q13','T14','Q12'],
['LARGE, SMALL, RANK','Q5','Q5','','T9','Q2, Q7'],['COUNTIF(S), AVERAGEIF','Q1','Q1','','T3','Q4'],['Mise en forme conditionnelle','Q11','Q11','Q4','','Q9'],['Data Validation','Q12','Q12','Q8','','Q3'],['Data Table','Q15','Q15','Q14','T15',''],
['Ignorer les erreurs : AGGREGATE','Q7','Q5','Q2','',''],['Text to Columns','Q10','Q10','Q12','',''],['Hasard : RAND, RANDBETWEEN','Q14','Q14','Q9','',''],['Assembler, majuscules, convertir','','','Q1, Q3','T8','Q8'],['Arrondir','','','','T10','Q4']];
const TOP=()=>'<p class="xe-in">Les six premières lignes sont dans les <b>cinq</b> sujets : commence par elles.</p><div class="tbl scroll"><table class="xe-m"><thead><tr><th>Compétence</th><th>Mai 23</th><th>Juin 23</th><th>Avril 24</th><th>Mai 24</th><th>Mai 26</th></tr></thead><tbody>'+MX.map(r=>'<tr><td>'+r[0]+'</td>'+r.slice(1).map(x=>'<td>'+(x||'·')+'</td>').join('')+'</tr>').join('')+'</tbody></table></div><p class="xe-in">Macros, Scenario Manager, protection de feuille et CONVERT ne sont dans aucun de ces sujets. Ils font quand même partie du cours.</p>'+
'<h2>Quatre méthodes à savoir refaire</h2>'+
box('retenir','OFFSET : un total par bloc',fx('=SUM(OFFSET(B$2:B$6,5*($F2-1),0))')+'<ol><li>Écrire la plage du <b>premier</b> bloc, avec les lignes bloquées par $.</li><li>Trouver le <b>pas</b> : combien de lignes entre deux débuts de bloc.</li><li>Décaler de pas × (numéro − 1). Le premier bloc est décalé de 0.</li></ol>')+
box('retenir','Extraire entre deux symboles',fx('=MID(C9,FIND("(",C9)+1,FIND(")",C9)-FIND("(",C9)-1)')+'<p>Début : position du premier symbole + 1. Longueur : position du second − position du premier − 1. Ne jamais compter à la main : la longueur change d’une ligne à l’autre.</p>')+
box('retenir','Graphique avec intervalle de confiance à 95 %','<ol>'+GR('STDEV.S ou STDEV.P','voir ci-dessous').s.map(x=>'<li>'+x+'</li>').join('')+'</ol><p>L’énoncé dit « <b>sample</b> » : STDEV.S. Il dit « <b>entire population</b> » : STDEV.P. Les sujets utilisent 1.96 × erreur type ; CONFIDENCE.T donne une marge un peu plus grande.</p>')+
box('retenir','Data Table','<ol><li>Répéter la formule de résultat : dans le <b>coin</b> avec deux variables, ou une ligne au-dessus et une colonne à droite des valeurs avec une seule.</li><li>Sélectionner tout le bloc, formule comprise.</li><li>Valeurs écrites en <b>ligne</b> : Row input cell. En <b>colonne</b> : Column input cell. On y met la cellule du modèle que ces valeurs remplacent.</li></ol>')+
box('piege','Pièges de ces sujets','<ul><li><b>MATCH</b> compte depuis le début de la plage : F1:F1000 et F2:F1000 ne donnent pas le même numéro.</li><li><b>UNIQUE(…,FALSE,TRUE)</b> garde les valeurs présentes une seule fois ; <b>UNIQUE(…)</b> garde chaque valeur une fois.</li><li>Arrondir « vers le haut » : CEILING ou ROUNDUP, pas MROUND.</li><li>Utiliser la <b>cellule</b> demandée (C4, P5…) dans la formule, jamais une valeur tapée à la main : le résultat doit changer quand la cellule change.</li></ul>');

/* ---------- Affichage ---------- */
const NQ=s=>s.q.filter(Array.isArray).length;
const card=(s,q,j,open)=>'<div class="xq2" data-q="'+s.id+'-'+j+'"><div class="t"><span class="k">'+q[0]+'</span><div>'+q[1].replace(/ < /g,' &lt; ')+'</div><label class="xe-ok"><input type="checkbox"> Réussi</label></div>'+(open?'<div class="a">'+ans(q)+'</div>':'<details><summary>Réponse</summary><div class="a">'+ans(q)+'</div></details>')+'</div>';
const body=(s,open)=>'<p class="xe-in">'+s.i+'</p><p class="xe-in xe-f"><b>À ouvrir :</b> '+s.f+' (sur MyCourses).</p>'+s.q.map((q,j)=>Array.isArray(q)?card(s,q,j,open):'<h3>'+q+'</h3>').join('');
const render=s=>(p,{store})=>{
  p.innerHTML='<div class="xe"><div class="xe-bar"><span class="n" aria-live="polite"></span><button type="button" class="btn" data-all>Afficher toutes les réponses</button><button type="button" class="btn dlb" data-dl="cours">Télécharger en PDF</button></div>'+body(s)+'</div>';
  const n=p.querySelector('.n'),D=[...p.querySelectorAll('.xq2 details')],b=p.querySelector('[data-all]'),mine=k=>k.startsWith(s.id+'-');
  const up=()=>{const ok=store.get('ok',[]);n.textContent=ok.filter(mine).length+' / '+NQ(s)+' réussies';p.querySelectorAll('.xq2').forEach(c=>{const on=ok.includes(c.dataset.q);c.classList.toggle('ok',on);c.querySelector('input').checked=on})};
  const lab=()=>{b.textContent=D.every(d=>d.open)?'Masquer toutes les réponses':'Afficher toutes les réponses'};
  b.onclick=()=>{const o=!D.every(d=>d.open);D.forEach(d=>{d.open=o});lab()};D.forEach(d=>d.addEventListener('toggle',lab));
  p.addEventListener('change',v=>{const c=v.target.closest('.xq2');if(!c)return;const k=c.dataset.q,ok=store.get('ok',[]).filter(x=>x!==k);if(v.target.checked)ok.push(k);store.set('ok',ok);up()});up()};
/* « sections » n'est pas affiché ici : il sert au PDF et à SAiM. */
const F=(id,L,top)=>()=>({id,flashcards:[],qcm:[],qcmSeries:[],noDrill:true,diagrams:'',only:(top?['top']:[]).concat(L.map(s=>s.id)),
  sections:(top?[{id:'top',title:'Ce qui revient',html:TOP()}]:[]).concat(L.map(s=>({id:s.id,title:s.k?'Examen de '+s.k:s.t,html:body(s,1)}))),
  extraTabs:(top?[{id:'top',label:'Ce qui revient',render(p){p.innerHTML='<div class="xe">'+TOP()+'</div>'}}]:[]).concat(L.map(s=>({id:s.id,label:s.t,count:NQ(s),render:render(s)})))});
CH['excelii-ex']=F('xlex',EX);CH['excelii-exam']=F('xlan',AN,1);
window.XLEX={EX,AN,NQ};
})();
