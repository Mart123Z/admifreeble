/* Responsabilité juridique (cours respjur, 1808) : fabriques des chapitres, fiches « l’essentiel », examens blancs et outils.
   Sources : MyCourses (cours commun, supports 2027 et sujets d’entraînement). Articles relus dans leur version en vigueur en décembre 2026 ;
   ce qui s’écarte du support est signalé (Mise à jour, Nuance, Complément, Correction).
   Chapitres déclarés dans index.html (« Semestre 2 »). À charger après le script principal. */
(function(){
const A=window.RJF={};
A.K=(tag,q,a)=>({tag,q,a});
A.Q=(q,o,a,e)=>({q,o,a,e:e||''});
A.T=(h,r)=>'<div class="tbl"><table><thead><tr>'+h.map(x=>'<th>'+x+'</th>').join('')+'</tr></thead><tbody>'+r.map(l=>'<tr>'+l.map(x=>'<td>'+x+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>';
const B=k=>(t,h)=>'<div class="box '+k+'"><b class="t">'+t+'</b>'+h+'</div>';
A.R=B('retenir');A.X=B('piege');A.P=B('plus');A.E=B('ex');
A.D=(h,s)=>'<div class="def">'+h+(s?'<span class="src">'+s+'</span>':'')+'</div>';
/* arbre dessiné : N(titre, sous-titre, enfants, style) */
A.N=(t,s,k,c)=>'<div class="tree"><div class="node '+(c||'')+'"><b>'+t+'</b>'+(s?'<small>'+s+'</small>':'')+'</div>'+(k?'<div class="vline"></div><div class="kids">'+k.join('')+'</div>':'')+'</div>';
A.G=(t,h,b)=>'<div class="dg"><h3>'+t+'</h3><p class="hint">'+h+'</p><div class="scroll">'+b+'</div></div>';
A.FL=l=>'<div class="rj-fl">'+l.map((x,i)=>(i?'<i aria-hidden="true">→</i>':'')+'<div class="node'+(x[2]?' '+x[2]:'')+'"><b>'+x[0]+'</b>'+(x[1]?'<small>'+x[1]+'</small>':'')+'</div>').join('')+'</div>';
/* corrigé rédigé en 4 temps */
A.CP=(q,r,f,c)=>'<p><b>Question de droit.</b> '+q+'</p><p><b>Majeure (la règle).</b> '+r+'</p><p><b>Mineure (en l’espèce).</b> '+f+'</p><p><b>Conclusion.</b> '+c+'</p>';
A.SER=S=>{S.forEach((s,si)=>s.q.forEach((q,j)=>{const T=(j+si)%q.o.length;if(T===q.a)return;const o=q.o.slice();[o[q.a],o[T]]=[o[T],o[q.a]];q.o=o;q.a=T}));return S};
A.MK=(id,label,title,f)=>{CH[id]=function(){window.__SC=undefined;window.__TRI=undefined;const F=f();F.ess=ESS[id]||null;F.essMeta={course:'Responsabilité juridique',label,title};F.nb=NB[id]||null;F.qcmSeries=A.SER(F.S);F.qcm=F.S[F.S.length-1].q;F.mixName='Mélange aléatoire';const k=F.S.reduce((t,s)=>t+s.q.length,0);if(k<=20)F.mixDesc='Les '+k+' questions dans un ordre aléatoire';return F}};
/* ---------- Outil 1 : arbre de décision. Nœud = {q, h?, o:[[réponse, nœud]…]} ; résultat = {r, h, no?} ---------- */
A.ARB=(id,label,intro,tree,ex)=>({id,label,render(p){let path=ex[0][2].slice(),cur=0;
 const draw=()=>{let n=tree,h='';path.forEach((c,i)=>{h+='<li><span>'+n.q+'</span><button type="button" data-back="'+i+'" title="Changer cette réponse">'+n.o[c][0]+'</button></li>';n=n.o[c][1]});
  p.innerHTML='<div class="rj-t"><div class="box plus"><b class="t">Mode d’emploi</b>'+intro+' Clique sur une réponse déjà donnée pour la changer.</div><div class="pick">'+ex.map((x,i)=>'<button class="btn" type="button" data-ex="'+i+'" aria-pressed="'+(i===cur)+'">'+x[0]+'</button>').join('')+'<button class="btn" type="button" data-ex="-1" aria-pressed="'+(cur<0)+'">Mon propre cas</button></div>'+(cur>=0?'<p class="cas">'+ex[cur][1]+'</p>':'')+(h?'<ol class="path">'+h+'</ol>':'')+(n.q?'<div class="ask"><b>'+n.q+'</b>'+(n.h?'<small>'+n.h+'</small>':'')+'<div>'+n.o.map((x,i)=>'<button class="btn" type="button" data-o="'+i+'">'+x[0]+'</button>').join('')+'</div></div>':'<div class="out'+(n.no?' no':'')+'" aria-live="polite"><b>'+n.r+'</b><p>'+n.h+'</p></div>')+'</div>'};
 p.onclick=e=>{const b=e.target.closest('button');if(!b||!p.contains(b))return;const d=b.dataset;if(d.ex!==undefined){cur=+d.ex;path=cur<0?[]:ex[cur][2].slice()}else if(d.back!==undefined){path=path.slice(0,+d.back)}else if(d.o!==undefined)path.push(+d.o);else return;draw()};draw()}});
/* ---------- Outil 2 : qualification à cocher. cas = [nom, énoncé, [indices justes], explication] ---------- */
A.QLF=(id,label,intro,lab,cas)=>({id,label,render(p){let c=0,S=new Set(),v=false;
 const draw=()=>{const ok=new Set(cas[c][2]);const good=lab.every((_,i)=>ok.has(i)===S.has(i));p.innerHTML='<div class="rj-t"><div class="box plus"><b class="t">Mode d’emploi</b>'+intro+'</div><div class="pick">'+cas.map((x,i)=>'<button class="btn" type="button" data-c="'+i+'" aria-pressed="'+(i===c)+'">'+x[0]+'</button>').join('')+'</div><p class="cas">'+cas[c][1]+'</p><div class="lab">'+lab.map((l,i)=>'<button type="button" data-l="'+i+'" aria-pressed="'+S.has(i)+'"'+(v?' class="'+(ok.has(i)?'ok':S.has(i)?'ko':'')+'"':'')+'>'+l+'</button>').join('')+'</div><button class="btn" type="button" data-v="1">'+(v?'Recommencer':'Vérifier')+'</button>'+(v?'<div class="out'+(good?'':' no')+'" aria-live="polite"><b>'+(good?'Tout est juste.':'À corriger : les bonnes réponses sont en vert.')+'</b><p>'+cas[c][3]+'</p></div>':'')+'</div>'};
 p.onclick=e=>{const b=e.target.closest('button');if(!b||!p.contains(b))return;const d=b.dataset;if(d.c!==undefined){c=+d.c;S=new Set();v=false}else if(d.l!==undefined){if(v)return;S.has(+d.l)?S.delete(+d.l):S.add(+d.l)}else if(d.v){if(v)S=new Set();v=!v}else return;draw()};draw()}});
/* ---------- Outil 3 : formulaire. champs = [clé, libellé, options?] ---------- */
A.FRM=(id,label,intro,pre,ch,calc)=>({id,label,render(p){let st={...pre[0][1]};p.innerHTML='<div class="rj-t"><div class="box plus"><b class="t">Mode d’emploi</b>'+intro+'</div><div class="pick">'+pre.map((x,i)=>'<button class="btn" type="button" data-x="'+i+'">'+x[0]+'</button>').join('')+'</div><div class="fg">'+ch.map(f=>'<label>'+f[1]+(f[2]?'<select data-k="'+f[0]+'">'+f[2].map(o=>'<option value="'+o[0]+'">'+o[1]+'</option>').join('')+'</select>':'<input data-k="'+f[0]+'" inputmode="decimal" autocomplete="off">')+'</label>').join('')+'</div><div class="res" aria-live="polite"></div></div>';
 const I=[...p.querySelectorAll('[data-k]')],R=p.querySelector('.res'),go=()=>{R.innerHTML=calc(st)},fill=()=>{I.forEach(i=>i.value=st[i.dataset.k]);go()};I.forEach(i=>i.oninput=()=>{st[i.dataset.k]=i.value;go()});p.querySelector('.pick').onclick=e=>{const b=e.target.closest('[data-x]');if(b){st={...pre[+b.dataset.x][1]};fill()}};fill()}});
A.nb=s=>{const v=parseFloat(String(s).replace(/\s/g,'').replace(',','.'));return isFinite(v)?v:NaN};
A.eur=x=>Math.round(x).toLocaleString('fr-FR')+' €';
const css=document.createElement('style');css.textContent=`
.rj-fl{display:flex;flex-wrap:wrap;gap:8px;align-items:center;justify-content:center}.rj-fl>i{font-style:normal;color:var(--muted)}.dg .scroll>.tree .kids .tree{flex:0 1 auto}
.rj-t{max-width:900px}.rj-t .pick{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 14px}.rj-t .pick .btn[aria-pressed=true]{background:var(--accent-soft);border-color:var(--accent);color:var(--ink)}
.rj-t .cas{border-left:3px solid var(--accent);padding:4px 0 4px 14px;margin:0 0 14px}
.rj-t .path{list-style:none;padding:0;margin:0 0 14px;display:grid;gap:6px}.rj-t .path li{display:flex;flex-wrap:wrap;gap:4px 10px;justify-content:space-between;align-items:center;border-bottom:1px solid var(--line);padding:5px 0;font-size:15px}.rj-t .path span{color:var(--muted);flex:1 1 220px}
.rj-t .path button,.rj-t .lab button{font:inherit;font-size:14.5px;color:var(--ink);background:var(--surface);border:1px solid var(--line);border-radius:999px;padding:6px 14px;cursor:pointer;text-align:left}.rj-t .path button{font-weight:600}
.rj-t .ask{border:1px solid var(--line);border-radius:12px;background:var(--surface);padding:16px}.rj-t .ask small{display:block;color:var(--muted);margin-top:4px}.rj-t .ask div{display:flex;flex-wrap:wrap;gap:8px;margin-top:12px}
.rj-t .out{border:2px solid var(--accent);border-radius:12px;padding:12px 16px;margin:14px 0;background:var(--accent-soft);line-height:1.6}.rj-t .out.no{border-color:var(--line);background:var(--surface)}.rj-t .out p{margin:6px 0 0}
.rj-t .lab{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 14px}.rj-t .lab button[aria-pressed=true]{border-color:var(--accent);background:var(--accent-soft)}.rj-t .lab .ok{border-color:var(--ok)!important;color:var(--ok)!important;font-weight:600}.rj-t .lab .ko{border-color:var(--bad)!important;color:var(--bad)!important;text-decoration:line-through}
.rj-t .fg{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:12px;margin:0 0 14px}.rj-t .fg label{font-size:13.5px;color:var(--muted);display:grid;gap:4px;align-content:end}.rj-t input,.rj-t select{font:inherit;font-size:15px;color:var(--ink);background:var(--paper);border:1px solid var(--line);border-radius:8px;padding:7px 10px;width:100%;box-sizing:border-box;min-width:0}
@media print{.rj-fl{break-inside:avoid}}`;document.head.appendChild(css);
})();
{
const {K,Q,T,R,X,P,E,D,N,G,FL,CP}=RJF;
/* ================= Chapitre 1 ================= */
RJF.MK('respjur-1','Chapitre 1','Qualifier un bien',()=>({id:'rj1',
sections:[
{id:'chose',title:'Chose ou bien ?',html:`
${D('Une <mark class="k">chose</mark> est tout ce qui existe : une étoile, une table, du gaz… Un <mark class="k">bien</mark> est une chose <b>appropriable</b>, que le droit prend en compte et qui peut devenir la propriété d’une personne.')}
<p>Tout bien est donc une chose, mais toute chose n’est pas un bien : la lumière ou l’air n’appartiennent à personne.</p>
${R('Le réflexe','Qualifier un bien, c’est lui donner <b>toutes</b> ses étiquettes : meuble ou immeuble (et de quel type), fongible ou non, consomptible ou non, corporel ou incorporel.')}`},
{id:'immeubles',title:'Les trois catégories d’immeubles',html:`
<p>L’article <b>517</b> du Code civil prévoit trois catégories.</p>
${T(['Immeuble…','Critère','Exemples'],[['<mark class="k">par nature</mark>','La <b>fixité</b> : le sol et tout ce qui y est fixé','Terrain, maison, pont, canalisation, arbre, fruit non cueilli, matériaux intégrés au bâtiment'],['<mark class="k">par destination</mark>','Un bien <b>mobile</b>, mais accessoire d’un immeuble par nature','Tracteur et animaux d’une exploitation, statue dans sa niche, tableau scellé au mur'],['<mark class="k">par l’objet</mark> auquel il s’applique','Un <b>droit</b> qui porte sur un immeuble (toujours incorporel)','Usufruit d’une maison, servitude, action en justice sur un immeuble']])}
<h3>Les deux conditions de l’immeuble par destination</h3>
<ol><li><b>Unité de propriétaire</b> : le meuble et l’immeuble appartiennent à la même personne.</li>
<li><b>Volonté</b> du propriétaire de créer un lien entre les deux. Ce lien est :<ul><li><mark class="k">économique</mark> : le bien sert à l’exploitation du fonds (tracteur de la ferme) ;</li><li>ou une <mark class="k">attache à perpétuelle demeure</mark> : lien <b>matériel</b> (on ne peut pas le détacher sans l’abîmer) ou <b>intellectuel</b> (l’immeuble a été adapté pour le recevoir, comme une niche).</li></ul></li></ol>
${X('Le tracteur','Un tracteur roule, mais celui d’une exploitation agricole est un <b>immeuble par destination</b>. Chez un concessionnaire, c’est un meuble par nature. Regarde toujours à quoi sert le bien et à qui il appartient.')}`},
{id:'meubles',title:'Les trois catégories de meubles',html:`
${T(['Meuble…','Définition','Exemples'],[['<mark class="k">par nature</mark>','Peut être transporté d’un lieu à un autre','Voiture, armoire, pomme achetée au magasin'],['<mark class="k">par détermination de la loi</mark>','Droits et actions qui <b>ne portent pas sur un immeuble</b>, biens incorporels','Créance, marque, clientèle, fonds de commerce, parts sociales'],['<mark class="k">par anticipation</mark>','Immeuble par nature traité comme un meuble, car il va être <b>détaché du sol</b>','Récolte vendue sur pied, arbres vendus pour être coupés']])}
${E('Une pomme, trois qualifications','Sur l’arbre : <b>immeuble par nature</b>. Sur l’arbre, mais récolte déjà vendue : <b>meuble par anticipation</b>. Dans mon panier de courses : <b>meuble par nature</b>.')}
${P('Et les animaux ?','L’article 515-14 du Code civil dit que les animaux sont des <b>êtres vivants doués de sensibilité</b>. Ils restent soumis au régime des biens. Le chat de la maison suit donc le régime des meubles ; les poules d’un élevage, celui des immeubles par destination.')}`},
{id:'autres',title:'Fongible, consomptible, corporel',html:`
${T(['Distinction','Oui','Non'],[['<mark class="k">Fongible</mark>','<b>Interchangeable</b> (chose de genre) : argent, blé, paquet de pâtes','<b>Individualisé</b> (corps certain) : une maison, une voiture d’occasion'],['<mark class="k">Consomptible</mark>','Détruit par le <b>premier usage</b> : aliments, essence','Survit à l’usage, même s’il perd de la valeur : une voiture'],['<mark class="k">Corporel</mark>','Matériel, on peut le toucher : une table','Immatériel : une marque, une créance']])}
${X('Deux mots proches','<b>Fongible</b> = remplaçable. <b>Consomptible</b> = se consomme. Une poule pondeuse est fongible mais <b>non</b> consomptible.')}`},
{id:'fruits',title:'Fruits et produits',html:`
${T(['','Substance du bien','Périodicité','Exemples'],[['<mark class="k">Fruits</mark>','<b>Intacte</b>','Réguliers','Pommes, loyers, intérêts'],['<mark class="k">Produits</mark>','<b>Entamée</b>','Pas de régularité','Pierres d’une carrière, or d’une mine']])}
<p>Les fruits se classent en trois groupes (naturels, industriels, civils) : voir le <a href="#respjur-2">chapitre 2</a>.</p>`},
{id:'reel',title:'Droit réel ou droit personnel ?',html:`
${T(['','Droit <mark class="k">réel</mark>','Droit <mark class="k">personnel</mark> (créance)'],[['Porte sur','Une <b>chose</b>','La prestation d’une <b>personne</b>'],['Exemple','Propriété, usufruit, servitude','Réclamer un loyer à son locataire'],['Opposable','À <b>tous</b> (absolu)','Au seul <b>débiteur</b> (relatif)'],['Avantages','<b>Droit de suite</b> (retrouver le bien en toutes mains) et <b>droit de préférence</b> (être payé avant les autres)','Aucun des deux']])}
<p>Les droits réels <b>principaux</b> sont la propriété et ses démembrements (usufruit, servitude). Les droits réels <b>accessoires</b> garantissent une dette : <mark class="k">hypothèque</mark> sur un immeuble, <mark class="k">gage</mark> sur un meuble.</p>`},
{id:'interet',title:'À quoi sert la distinction meuble / immeuble ?',html:`
<ul><li><b>Acquisition par possession</b> : immédiate pour un meuble de bonne foi, 10 ou 30 ans pour un immeuble (<a href="#respjur-3">chapitre 3</a>).</li><li><b>Publicité</b> : la vente d’un immeuble doit être publiée pour être opposable aux tiers.</li><li><b>Garantie</b> : hypothèque ou gage.</li><li><b>Tribunal compétent</b> : pour un immeuble, celui du lieu où il se trouve.</li></ul>
${E('Quand la qualification change','<ul><li>Une <b>bibliothèque sur mesure</b>, faite pour une pièce précise : immeuble par destination.</li><li>Des <b>fresques</b> détachées du mur d’une église : elles deviennent des meubles (Ass. plén., 15 avril 1988).</li><li>Un <b>tuyau</b> retiré du mur redevient un meuble.</li></ul>')}
${R('Meuble par anticipation : trois conditions','Une <b>intention</b> de séparer le bien du sol, une intention <b>réelle et sérieuse</b>, et une séparation à <b>bref délai</b>.')}`},
{id:'sansmaitre',title:'Choses communes, sans maître, hors commerce',html:`
${T(['Catégorie','Sens','Exemples'],[['<mark class="k">Choses communes</mark> (<i>res communes</i>)','N’appartiennent à personne, usage commun à tous','Air, lumière, eau de mer'],['<mark class="k"><i>Res nullius</i></mark>','N’ont <b>jamais</b> eu de maître, mais on peut se les approprier','Coquillage, gibier, poisson de mer'],['<mark class="k"><i>Res derelictae</i></mark>','<b>Abandonnées</b> volontairement par leur maître','Meuble laissé sur le trottoir (soumis au droit des déchets)'],['<b>Hors du commerce</b>','Ne peuvent pas être l’objet d’un contrat','Organes du corps humain']])}
${X('Perdu n’est pas abandonné','L’abandon suppose la perte de la chose <b>et</b> la volonté d’y renoncer. Une poule échappée chez le voisin appartient toujours à son maître. Un objet perdu aussi.')}`}],
diagrams:G('La carte des biens','Commence par la première question : le bien est-il fixé au sol, ou rattaché à un immeuble ?',N('Bien','chose appropriable',[N('Immeuble','fixité ou rattachement',[N('Par nature','sol, bâtiment, arbre'),N('Par destination','tracteur de la ferme'),N('Par l’objet','usufruit, servitude')],'acc'),N('Meuble','tout le reste',[N('Par nature','voiture, chaise'),N('Par la loi','marque, créance'),N('Par anticipation','récolte vendue sur pied')],'acc')],'dark'))+
G('Les deux conditions de l’immeuble par destination','Les deux sont nécessaires.',FL([['Même propriétaire','pour le meuble et l’immeuble'],['Volonté de lier','lien économique ou perpétuelle demeure'],['Immeuble par destination','','acc']])),
extraTabs:[RJF.QLF('qualif','Qualifier un bien','Choisis un bien, coche <b>toutes</b> les qualifications qui conviennent, puis vérifie.',['Une chose','Un bien','Immeuble par nature','Immeuble par destination','Immeuble par l’objet','Meuble par nature','Meuble par la loi','Meuble par anticipation','Fongible','Non fongible','Consomptible','Non consomptible','Corporel','Incorporel'],[
['Tracteur','Le tracteur qu’un agriculteur utilise sur son exploitation, dont il est propriétaire.',[0,1,3,9,11,12],'Il est affecté au service du fonds : immeuble par destination. Un tracteur déjà utilisé est individualisé, donc non fongible.'],
['Paquet de pâtes','Le paquet de pâtes rangé dans mon armoire.',[0,1,5,8,10,12],'Il se déplace, il est interchangeable et il disparaît au premier usage.'],
['Statue','La statue de la Vierge placée dans une niche creusée pour elle dans la façade de la maison.',[0,1,3,9,11,12],'L’immeuble a été adapté pour la recevoir : attache à perpétuelle demeure par un lien intellectuel.'],
['Récolte vendue','Les pommes encore sur l’arbre, alors que le producteur a déjà vendu sa récolte.',[0,1,7,8,10,12],'Elles seront bientôt détachées du sol : meubles par anticipation.'],
['Fonds de commerce','Le fonds de commerce d’une boulangerie.',[0,1,6,9,11,13],'C’est un bien incorporel, meuble par détermination de la loi.'],
['Usufruit','L’usufruit d’une maison.',[0,1,4,9,11,13],'C’est un droit portant sur un immeuble : immeuble par l’objet auquel il s’applique.'],
['Lumière','La lumière du soleil.',[0],'Elle existe, mais personne ne peut se l’approprier : une chose, pas un bien.']]),
TRI([{title:'Meuble ou immeuble ?',cats:['Immeuble par nature','Immeuble par destination','Meuble par nature','Meuble par la loi','Meuble par anticipation'],items:[{t:'Un pont',c:0},{t:'Le pommier de mon jardin',c:0},{t:'Les vaches d’une exploitation laitière',c:1,w:'Elles servent à l’exploitation du fonds.'},{t:'Un miroir scellé dans le mur',c:1},{t:'Une armoire',c:2},{t:'Une marque',c:3},{t:'Une créance de 200 €',c:3},{t:'Du blé vendu sur pied',c:4}]},
{title:'Fruit ou produit ?',cats:['Fruit','Produit'],items:[{t:'Les loyers d’un studio',c:0},{t:'Les œufs des poules',c:0},{t:'Le marbre d’une carrière',c:1},{t:'Les intérêts d’un livret',c:0}]}]),
APPTAB('Questions tirées du cours et des sujets d’entraînement. Les réponses sont proposées par nous quand le support n’a pas de corrigé.',`
<h3 class="ex-h">1. Qualifie en une ligne</h3><p>Le pommier de mon jardin · la pomme achetée au magasin · le chat de ma grand-mère · un fonds de commerce.</p>
${SOL('Corrigé proposé','<b>Pommier</b> : immeuble par nature. <b>Pomme</b> : meuble par nature, fongible, consomptible. <b>Chat</b> : être vivant doué de sensibilité, soumis au régime des biens (meuble). <b>Fonds de commerce</b> : meuble par détermination de la loi, incorporel.')}
<h3 class="ex-h">2. Les poules de Jessica</h3><p>Jessica élève des poules pondeuses sur son exploitation. Qualifie les poules et leurs œufs.</p>
${SOL('Corrigé du cours, reformulé','<ul><li><b>Êtres vivants doués de sensibilité</b>, soumis au régime des biens.</li><li><b>Immeubles par destination</b> : mobiles, mais affectées à l’exploitation.</li><li><b>Fongibles</b> (interchangeables), <b>non consomptibles</b>, <b>corporelles</b>.</li><li>Les œufs sont des <b>fruits naturels</b>.</li></ul>')}
<h3 class="ex-h">3. L’or de la mine</h3><p>M. Jean extrait chaque semaine de l’or de sa mine. Quelle est la nature juridique de cet or ?</p>
${SOL('Corrigé proposé','Un <b>produit</b> : l’extraction entame la substance du bien. Les loyers d’un appartement sont au contraire des <b>fruits civils</b>.<br><b>Nuance :</b> pour une mine déjà exploitée régulièrement, certains auteurs parlent de fruits. Justifie par l’altération de la substance.')}
<h3 class="ex-h">4. La vente de la ferme</h3><p>Un agriculteur vend sa ferme avec « tout ce qui est immeuble ». Il veut emporter le veau de l’élevage et la terre de bruyère stockée pour les cultures. En a-t-il le droit ?</p>
${SOL('Corrigé proposé','L’animal et la terre se déplacent : ce sont des meubles à l’origine. Mais ils appartiennent au propriétaire du fonds et servent à son <b>exploitation</b> : ce sont des <b>immeubles par destination</b>. Ils suivent la ferme. L’agriculteur ne peut pas les emporter, sauf clause contraire dans l’acte de vente.')}`)],
flashcards:[
K('Bases','Différence entre une chose et un bien ?','Une chose est tout ce qui existe ; un bien est une chose <b>appropriable</b>.'),
K('Immeubles','Les 3 catégories d’immeubles ?','Par <b>nature</b>, par <b>destination</b>, par <b>l’objet</b> auquel ils s’appliquent.'),
K('Immeubles','Critère de l’immeuble par nature ?','La <b>fixité</b> au sol.'),
K('Immeubles','2 conditions de l’immeuble par destination ?','<b>Unité de propriétaire</b> et <b>volonté</b> de lier le meuble à l’immeuble.'),
K('Immeubles','2 types de lien pour l’immeuble par destination ?','<b>Économique</b> (exploitation) ou <b>attache à perpétuelle demeure</b> (matérielle ou intellectuelle).'),
K('Immeubles','Qualifie l’usufruit d’une maison.','<b>Immeuble par l’objet</b> auquel il s’applique (incorporel).'),
K('Meubles','Les 3 catégories de meubles ?','Par <b>nature</b>, par <b>détermination de la loi</b>, par <b>anticipation</b>.'),
K('Meubles','Qu’est-ce qu’un meuble par anticipation ?','Un immeuble par nature destiné à être <b>détaché du sol</b> : une récolte vendue sur pied.'),
K('Meubles','Qualifie une marque.','<b>Meuble par détermination de la loi</b>, incorporel.'),
K('Distinctions','Comment appelle-t-on un bien interchangeable ?','Un bien <b>fongible</b> (chose de genre).'),
K('Distinctions','Qu’est-ce qu’un corps certain ?','Un bien <b>non fongible</b>, individualisé.'),
K('Distinctions','Qu’est-ce qu’une chose consomptible ?','Une chose détruite par son <b>premier usage</b>.'),
K('Fruits','Fruit ou produit : quel critère ?','Le produit <b>entame la substance</b> du bien, le fruit non.'),
K('Animaux','Statut juridique d’un animal ?','Être vivant doué de <b>sensibilité</b>, soumis au régime des <b>biens</b> (art. 515-14).'),
K('Droits','Les 2 avantages d’un droit réel ?','<b>Droit de suite</b> et <b>droit de préférence</b>.'),
K('Droits','Hypothèque ou gage ?','Hypothèque : garantie sur un <b>immeuble</b>. Gage : garantie sur un <b>meuble</b>.'),
K('Choses','<i>Res nullius</i> ou <i>res derelictae</i> ?','<i>Nullius</i> : jamais appropriée. <i>Derelictae</i> : <b>abandonnée</b> par son maître.'),
K('Meubles','3 conditions du meuble par anticipation ?','Intention de séparer, <b>réelle et sérieuse</b>, à <b>bref délai</b>.')],
S:[
{name:'Partie 1',desc:'Meubles et immeubles',q:[
Q('Quelle chose n’est pas un bien ?',['La lumière du soleil','Une pomme achetée au marché','Une créance de 50 €','Un terrain non construit'],0,'Elle n’est pas appropriable.'),
Q('Le critère de l’immeuble par nature est :',['sa valeur en argent','sa fixité au sol','sa durée de vie','son utilité économique'],1),
Q('La vache d’une exploitation laitière est :',['un meuble par anticipation','un immeuble par nature','un immeuble par destination','un meuble par détermination de la loi'],2,'Elle est affectée au service du fonds.'),
Q('Un locataire apporte sa propre armoire dans l’appartement. Elle est :',['un immeuble par destination','un meuble par nature','un immeuble par l’objet auquel il s’applique','un meuble par anticipation'],1,'Pas d’unité de propriétaire.'),
Q('Une récolte de blé vendue sur pied est :',['un immeuble par destination','un immeuble par l’objet','un meuble par nature','un meuble par anticipation'],3),
Q('Une servitude de passage est :',['un immeuble par l’objet','un meuble par détermination de la loi','un immeuble par destination','un meuble par anticipation'],0,'C’est un droit portant sur un immeuble.'),
Q('Une créance de 1 000 € est :',['un immeuble par l’objet auquel elle s’applique','un meuble par détermination de la loi','un meuble par nature et fongible','une chose non appropriable'],1)]},
{name:'Partie 2',desc:'Autres distinctions, fruits et produits',q:[
Q('Un bien interchangeable est dit :',['consomptible','corporel','fongible','immobilier'],2),
Q('Une voiture d’occasion est :',['fongible et consomptible au premier usage','non fongible et non consomptible','fongible et non consomptible','non fongible et consomptible'],1),
Q('L’essence d’un réservoir est :',['non consomptible et incorporelle','fongible et consomptible','non fongible et corporelle','un immeuble par destination'],1),
Q('Les pierres extraites d’une carrière sont :',['des fruits industriels','des fruits civils','des fruits naturels','des produits'],3,'L’extraction entame la substance.'),
Q('Un corps certain est un bien :',['individualisé','interchangeable','consommé au premier usage','sans existence matérielle'],0)]},
{name:'QCM final',desc:'Tout le chapitre',q:[
Q('Le tracteur d’une exploitation agricole n’est PAS :',['une chose','un bien','un immeuble par destination','un meuble par anticipation'],3),
Q('Quel lien fait d’une statue dans sa niche un immeuble par destination ?',['Un lien économique avec l’exploitation','Une attache à perpétuelle demeure','Un contrat signé avec le vendeur','La valeur artistique de la statue'],1),
Q('Une pomme encore sur l’arbre, non vendue, est :',['un immeuble par nature','un meuble par nature','un meuble par anticipation','un immeuble par destination'],0),
Q('Un fonds de commerce est :',['un immeuble, car il a une adresse','un meuble corporel et fongible','un immeuble par l’objet auquel il s’applique','un meuble incorporel'],3),
Q('Les œufs d’un élevage sont :',['des produits','des fruits','des immeubles par nature','des biens incorporels'],1),
Q('Le chat d’un particulier suit le régime :',['des personnes','des choses non appropriables','des meubles','des immeubles par nature'],2),
Q('Quelle paire est exacte ?',['Fongible : remplaçable','Consomptible : individualisé','Corporel : immatériel','Produit : laisse la substance intacte'],0),
Q('Les pierres intégrées au mur d’une maison sont :',['des meubles par nature','des immeubles par destination','des meubles par anticipation','des immeubles par nature'],3)]}]
}));

/* ================= Chapitre 2 ================= */
RJF.MK('respjur-2','Chapitre 2','Le droit de propriété',()=>({id:'rj2',
sections:[
{id:'textes',title:'Les textes qui protègent la propriété',html:`
${D('« La propriété est le droit de jouir et disposer des choses de la manière la plus absolue, pourvu qu’on n’en fasse pas un usage prohibé par les lois ou par les règlements. »','Article 544 du Code civil')}
<ul><li><b>DDHC de 1789</b> : la propriété est un droit naturel (art. 2), « inviolable et sacré » (art. 17). Elle a valeur constitutionnelle.</li><li><b>Article 545</b> du Code civil : on ne peut être forcé à céder sa propriété que pour cause d’<b>utilité publique</b> et contre une juste et préalable indemnité.</li></ul>`},
{id:'attributs',title:'Les trois attributs : usus, fructus, abusus',html:`
${T(['Attribut','Pouvoir','Exemples'],[['<mark class="k">Usus</mark>','<b>Utiliser</b> la chose, ou choisir de ne pas s’en servir','Habiter sa maison, conduire sa voiture'],['<mark class="k">Fructus</mark>','Percevoir les <b>fruits</b>','Encaisser un loyer, cueillir ses pommes'],['<mark class="k">Abusus</mark>','<b>Disposer</b> de la chose','Vendre, donner, léguer, abandonner, transformer, détruire']])}
<h3>Les trois sortes de fruits (art. 582 et suivants)</h3>
<ul><li><mark class="k">Naturels</mark> : produits par la nature seule (pommes du pommier).</li><li><mark class="k">Industriels</mark> : issus du travail de l’homme (récolte de maïs).</li><li><mark class="k">Civils</mark> : revenus périodiques (loyers, intérêts).</li></ul>
<h3>Les deux faces de l’abusus</h3>
<p>Disposition <b>physique</b> (modifier, détruire) et disposition <b>juridique</b> (abandonner, transmettre à sa mort, transmettre de son vivant).</p>
${P('Démembrer la propriété','L’<b>usufruitier</b> a l’usus et le fructus. Le <b>nu-propriétaire</b> garde l’abusus.')}`},
{id:'absolu',title:'Un droit absolu… et ses limites',html:`
${D('<mark class="k">Caractère absolu</mark> : le propriétaire peut faire de sa chose <b>tout ce qui n’est pas interdit</b>.')}
<h3>1. Limites posées par la loi</h3>
<ul><li><b>Expropriation</b> pour cause d’utilité publique (contre indemnité).</li><li><b>Nationalisation</b> : l’État devient propriétaire, contre indemnité.</li><li><b>Servitudes</b> d’utilité publique (urbanisme).</li></ul>
<h3>2. Limites dans l’intérêt des voisins</h3>
${T(['','Abus du droit de propriété','Trouble anormal du voisinage'],[['Source','Arrêt <mark class="k">Clément-Bayard</mark>, 1915','Jurisprudence, puis <b>art. 1253</b> du Code civil (loi du 15 avril 2024)'],['Conditions','<b>Intention de nuire</b> et <b>absence d’intérêt personnel</b> (cumulatives)','Un trouble qui <b>dépasse les inconvénients normaux</b> du voisinage'],['Intention de nuire','À prouver','<b>Pas nécessaire</b>'],['Responsabilité','Extracontractuelle <b>pour faute</b>','Extracontractuelle <b>sans faute</b>'],['Sanction','Réparation et fin du trouble','Réparation et fin du trouble']])}
${E('Clément-Bayard','Un propriétaire plante de hautes tiges de fer sur son terrain, sans utilité pour lui, afin d’abîmer les dirigeables de son voisin. C’est un abus de droit.')}
<p>Pour juger de l’anormalité, le juge regarde la <b>fréquence</b>, l’<b>intensité</b> et le <b>lieu</b> (bruit, fumée, odeurs, risques).</p>
${P('Mise à jour : l’antériorité','L’article 1253 prévoit une exception. Pas de responsabilité si l’activité <b>existait avant</b> l’arrivée du voisin, qu’elle est légale et que le trouble ne s’est pas aggravé. L’auteur du trouble peut être un propriétaire, un locataire ou un occupant.')}`},
{id:'exclusif',title:'Un droit exclusif',html:`
${D('<mark class="k">Caractère exclusif</mark> : le propriétaire a un <b>monopole</b> sur son bien. Il peut en exclure les autres.')}
<p><b>Conséquence : pas d’empiètement.</b> Une construction qui déborde chez le voisin peut être démolie, même si le débordement est minuscule et le constructeur de bonne foi.</p>
${E('Le mur à raboter (Cass. 3<sup>e</sup> civ., 10 novembre 2016)','Un garage empiète de 0,04 m² sur le terrain voisin. La cour d’appel ordonne de tout démolir. La Cour de cassation casse : il fallait chercher si <b>raboter le mur</b> suffisait.')}
<p><b>Limites</b> : la <mark class="k">mitoyenneté</mark> (clôture commune), la <mark class="k">copropriété</mark> et l’indivision.</p>
${P('L’image du bien','Le propriétaire n’a pas de droit exclusif sur l’<b>image</b> de sa chose. Il peut s’opposer à son usage par un tiers si elle lui cause un trouble anormal (Ass. plén., 7 mai 2004).')}`},
{id:'perpetuel',title:'Un droit perpétuel',html:`
${D('<mark class="k">Caractère perpétuel</mark> : la propriété dure autant que la chose. Elle <b>ne se perd pas par le non-usage</b> : elle est imprescriptible.')}
${E('L’étang Napoléon (Ass. plén., 23 juin 1972)','La mer avale un étang, puis le cordon de sable se reforme environ 70 ans plus tard. Le propriétaire <b>retrouve son droit</b> : seules les forces de la nature l’en avaient privé.')}
<p><b>Limite</b> : la <mark class="k">possession</mark>. Un tiers qui se comporte longtemps en propriétaire peut acquérir le bien (<a href="#respjur-3">chapitre 3</a>).</p>
${X('Attention au vocabulaire','<b>3 attributs</b> : usus, fructus, abusus. <b>3 caractères</b> : absolu, exclusif, perpétuel. La confusion est fréquente.')}`},
{id:'etendue',title:'Jusqu’où va la propriété du sol ?',html:`
${D('« La propriété du sol emporte la propriété du dessus et du dessous. »','Article 552 du Code civil')}
${T(['','Ce que tu peux faire','Limites'],[['<b>Dessus</b>','Construire, planter, exiger du voisin qu’il <b>coupe ses branches</b> (art. 673)','Urbanisme, navigation aérienne, lignes électriques'],['<b>Dessous</b>','Creuser, utiliser les eaux souterraines, <b>couper toi-même</b> les racines et ronces du voisin','Mines, fouilles archéologiques']])}
${X('Branches ou racines ?','Les <b>branches</b> : tu demandes au voisin de couper. Les <b>racines, ronces et brindilles</b> : tu coupes toi-même, à la limite de ton terrain. Les fruits tombés naturellement chez toi sont à toi.')}
${P('Des propriétés temporaires','Certains droits de propriété intellectuelle ont une durée limitée : 20 ans pour un brevet ; pour une œuvre, la vie de l’auteur puis 70 ans après sa mort.')}`},
{id:'exemples',title:'Abus ou trouble anormal : d’autres exemples',html:`
<ul><li><b>Abus</b> : une fausse cheminée construite seulement pour priver le voisin de lumière (Colmar, 1855) ; un pompage qui vide la source voisine sans utiliser l’eau (Saint-Galmier, 1902).</li><li><b>Défense contre un empiètement</b> : réclamer la fin d’un empiètement n’est <b>jamais un abus</b>, même pour un demi-centimètre (Cass. 3<sup>e</sup> civ., 20 mars 2002).</li></ul>
${R('Comment prouver l’intention de nuire ?','Souvent, elle se déduit des faits : l’acte est <b>nuisible</b> au voisin et <b>inutile</b> à son auteur.')}
${P('Clause d’inaliénabilité','Une clause peut interdire de vendre un bien, donc limiter l’abusus. Elle doit être <b>temporaire</b> et justifiée par un <b>intérêt sérieux et légitime</b> (art. 900-1 pour les donations et les legs).')}`}],
diagrams:G('Attributs et caractères','Les attributs disent ce que le propriétaire peut faire. Les caractères disent comment est son droit.',N('Droit de propriété','art. 544',[N('3 attributs','les pouvoirs',[N('Usus','utiliser'),N('Fructus','percevoir'),N('Abusus','disposer')],'acc'),N('3 caractères','les qualités du droit',[N('Absolu','limites : loi, voisinage'),N('Exclusif','limites : mitoyenneté, copropriété'),N('Perpétuel','limite : possession')],'acc')],'dark'))+
G('Un voisin me gêne : quel fondement ?','La question clé est l’intention de nuire.',N('Trouble causé par le voisin','',[N('Il veut nuire, sans intérêt pour lui','Abus de droit · avec faute',null,'acc'),N('Trouble anormal, sans intention','Art. 1253 · sans faute',null,'acc'),N('Il déborde sur mon terrain','Empiètement · démolition',null,'acc'),N('Gêne normale','Pas de responsabilité')],'dark')),
extraTabs:[RJF.ARB('voisin','Conflit de voisinage','Réponds aux questions pour trouver le fondement à utiliser.',
{q:'Une construction déborde-t-elle sur ton terrain ?',o:[['Oui',{r:'Empiètement : atteinte au caractère exclusif',h:'Tu peux obtenir la suppression de la partie qui déborde, même si elle est minime et le voisin de bonne foi. Le juge vérifie si une solution moins lourde que la démolition totale suffit.'}],['Non',{q:'Le voisin agit-il pour te nuire, sans intérêt pour lui-même ?',h:'Les deux éléments sont nécessaires et c’est à toi de les prouver.',o:[['Oui, je peux le prouver',{r:'Abus du droit de propriété (Clément-Bayard, 1915)',h:'Responsabilité extracontractuelle pour faute (art. 1240). Conditions : intention de nuire et absence d’intérêt personnel. Sanction : réparation et fin du trouble.'}],['Non, ou je ne peux pas le prouver',{q:'Le trouble dépasse-t-il les inconvénients normaux du voisinage ?',h:'Regarde la fréquence, l’intensité, les horaires et le lieu.',o:[['Oui',{q:'L’activité existait-elle déjà avant ton arrivée, légale et sans aggravation ?',o:[['Oui',{r:'Pas de responsabilité : exception d’antériorité',h:'L’article 1253, alinéa 2, protège l’activité antérieure.',no:1}],['Non',{r:'Trouble anormal du voisinage (art. 1253)',h:'Responsabilité extracontractuelle sans faute. Pas besoin de prouver une intention de nuire. Sanction : réparation et cessation du trouble.'}]]}],['Non',{r:'Pas de responsabilité',h:'Tout voisinage crée une gêne normale, que chacun doit supporter.',no:1}]]}]]}]]},
[['Les tiges de fer','Un voisin plante des piquets de fer sans utilité pour lui, afin d’abîmer les ballons d’à côté.',[1,0]],['Le refuge pour chiens','Un refuge s’installe à côté de chez Jessica. Les chiens aboient sans cesse.',[1,1,0,1]],['Le garage','Le garage du voisin dépasse de quelques centimètres sur ta parcelle.',[0]],['Le barbecue annuel','Une fois par an, le voisin organise un barbecue bruyant jusqu’à 22 heures.',[1,1,1]]]),
TRI([{title:'Usus, fructus ou abusus ?',cats:['Usus','Fructus','Abusus'],items:[{t:'Habiter sa maison',c:0},{t:'Encaisser un loyer',c:1},{t:'Vendre son vélo',c:2},{t:'Laisser son vélo au garage',c:0,w:'Ne pas utiliser fait partie du droit d’usage.'},{t:'Détruire un vieux meuble',c:2},{t:'Récolter son maïs',c:1},{t:'Léguer un appartement',c:2}]},
{title:'Quel caractère est en cause ?',cats:['Absolu','Exclusif','Perpétuel'],items:[{t:'Le mur du voisin déborde chez moi',c:1},{t:'Le voisin fait hurler ses coqs la nuit',c:0},{t:'Je n’utilise pas mon terrain depuis 40 ans',c:2},{t:'La commune exproprie pour une route',c:0},{t:'La clôture appartient aux deux voisins',c:1}]}]),
APPTAB('Cas pratiques du cours et des sujets d’entraînement, reformulés. Corrigés proposés en syllogisme.',`
<h3 class="ex-h">1. La ferme et les coqs</h3><p>Une société rachète une ferme pour tourner une émission. Ses coqs sont dressés pour chanter entre 3 h et 7 h. Rolland, le voisin, surprend le producteur en train de les exciter à 4 h 30.</p>
${SOL('Corrigé proposé',CP('Le propriétaire de coqs bruyants engage-t-il sa responsabilité envers son voisin ?','Le droit de propriété est <b>absolu</b> (art. 544), mais limité. L’<b>abus de droit</b> suppose une intention de nuire et l’absence d’intérêt personnel. Le <b>trouble anormal du voisinage</b> (art. 1253) suppose seulement une gêne qui dépasse les inconvénients normaux ; c’est une responsabilité sans faute.','L’intention de nuire n’est pas établie : les coqs servent à l’émission, donc la société a un intérêt personnel. L’abus de droit échoue. En revanche, les chants sont provoqués toutes les nuits, à une heure de sommeil. Le trouble est fréquent, intense et anormal, même à la campagne. L’activité est nouvelle : pas d’antériorité.','La société est responsable sur le fondement du <b>trouble anormal du voisinage</b>. Rolland peut obtenir des dommages et intérêts et la cessation du trouble.'))}
<h3 class="ex-h">2. Le refuge à côté de chez Jessica</h3><p>Un refuge pour chiens s’installe chez son voisin : aboiements sans arrêt et route encombrée. Un chien s’échappe et tue ses poules.</p>
${SOL('Corrigé proposé','<b>Bruit et circulation :</b> trouble anormal du voisinage (art. 1253), sans faute à prouver. Sanction : indemnisation et cessation.<br><b>Poules tuées :</b> responsabilité du fait des animaux (art. 1243) contre le gardien du chien, voir le <a href="#respjur-5">chapitre 5</a>.')}
<h3 class="ex-h">3. Question de cours</h3><p>Quels sont les caractères du droit de propriété ?</p>
${SOL('Réponse attendue','<b>Absolu</b> : tout ce qui n’est pas interdit est permis. <b>Exclusif</b> : monopole du propriétaire. <b>Perpétuel</b> : ne s’éteint pas par le non-usage, sauf prescription acquisitive d’un tiers.')}
<h3 class="ex-h">4. Gilda et son voisin Alphonse</h3><p>L’extension de la villa de Gilda, dans une station balnéaire, dépasse sur le terrain d’Alphonse. Elle donne une fête un soir de juillet jusqu’à 23 heures. Elle installe aussi un poulailler : odeurs, et un coq qui chante chaque matin à l’aube. Alphonse agit en justice.</p>
${SOL('Corrigé proposé','<b>L’extension</b> : c’est un <b>empiètement</b>, contraire au caractère exclusif. La bonne foi de Gilda et la petite taille de la surface ne comptent pas. Alphonse peut obtenir la suppression de ce qui dépasse.<br><b>La fête</b> : un soir isolé, en été, à une heure raisonnable. Pas de trouble anormal.<br><b>Le poulailler</b> : le trouble est quotidien, tôt le matin, avec des odeurs, dans une station urbaine et non à la campagne. Il peut dépasser les inconvénients normaux (<b>art. 1253</b>). Le juge apprécie selon le lieu, l’intensité et la fréquence. Aucune intention de nuire n’est à prouver.')}`)],
flashcards:[
K('Textes','Quel article définit la propriété ?','L’article <b>544</b> du Code civil.'),
K('Attributs','Les 3 attributs du droit de propriété ?','<b>Usus</b>, <b>fructus</b>, <b>abusus</b>.'),
K('Attributs','Qu’est-ce que l’usus ?','Le droit d’<b>utiliser</b> la chose, ou de ne pas s’en servir.'),
K('Attributs','Quel attribut permet d’encaisser un loyer ?','Le <b>fructus</b>.'),
K('Attributs','Les deux dimensions de l’abusus ?','Disposition <b>physique</b> (détruire) et <b>juridique</b> (vendre, donner).'),
K('Fruits','Les 3 sortes de fruits ?','<b>Naturels</b>, <b>industriels</b>, <b>civils</b>.'),
K('Fruits','Qualifie un loyer.','Un <b>fruit civil</b>.'),
K('Caractères','Les 3 caractères du droit de propriété ?','<b>Absolu</b>, <b>exclusif</b>, <b>perpétuel</b>.'),
K('Absolu','Quel arrêt fonde l’abus du droit de propriété ?','<b>Clément-Bayard</b>, 1915.'),
K('Absolu','2 conditions de l’abus de droit ?','<b>Intention de nuire</b> et <b>absence d’intérêt personnel</b>.'),
K('Absolu','Condition du trouble anormal du voisinage ?','Un trouble qui <b>excède les inconvénients normaux</b>. Pas de faute à prouver.'),
K('Absolu','Quel article prévoit le trouble anormal du voisinage ?','L’article <b>1253</b> du Code civil, depuis 2024.'),
K('Exclusif','Sanction de l’empiètement ?','La <b>démolition</b> de ce qui déborde (ou un rabotage s’il suffit).'),
K('Exclusif','2 limites au caractère exclusif ?','La <b>mitoyenneté</b> et la <b>copropriété</b>.'),
K('Perpétuel','Que dit l’affaire de l’étang Napoléon ?','La propriété <b>ne se perd pas</b> par une privation due à la nature (1972).'),
K('Perpétuel','Limite au caractère perpétuel ?','La <b>possession</b> prolongée par un tiers.'),
K('Étendue','Que donne la propriété du sol ?','Le <b>dessus</b> et le <b>dessous</b> (art. 552).'),
K('Étendue','Branches et racines du voisin : que puis-je faire ?','Branches : lui <b>demander</b> de couper. Racines : les <b>couper</b> moi-même (art. 673).'),
K('Exclusif','Demander la fin d’un empiètement minime, est-ce un abus ?','<b>Non</b>, jamais.')],
S:[
{name:'Partie 1',desc:'Attributs et fruits',q:[
Q('Quel attribut permet de percevoir des loyers ?',['L’usus','Le fructus','L’abusus','Le corpus'],1),
Q('Démolir sa cabane de jardin relève :',['de l’usus','du fructus','de l’abusus','de l’animus'],2),
Q('Ne pas utiliser sa résidence secondaire relève :',['de l’usus','de l’abusus','du fructus','d’une perte de propriété'],0),
Q('Une récolte de maïs est un fruit :',['naturel','industriel','civil','anticipé'],1,'Elle demande un travail.'),
Q('Les intérêts d’un prêt sont des fruits :',['civils','industriels','naturels','consomptibles'],0),
Q('L’usufruitier dispose :',['de l’abusus et du fructus','de l’usus et du fructus','des trois attributs','du fructus seul'],1)]},
{name:'Partie 2',desc:'Caractères et limites',q:[
Q('Lequel n’est pas un caractère du droit de propriété ?',['Absolu','Exclusif','Perpétuel','Fongible'],3),
Q('L’abus du droit de propriété exige :',['une simple gêne répétée','une intention de nuire, sans intérêt personnel','une construction, même minime, sur le terrain du voisin','un contrat entre les deux voisins'],1),
Q('Le trouble anormal du voisinage est une responsabilité :',['sans faute','pénale','contractuelle','réservée aux propriétaires'],0),
Q('L’étang Napoléon illustre le caractère :',['absolu','exclusif','perpétuel','fongible'],2),
Q('La mitoyenneté limite le caractère :',['perpétuel','exclusif','absolu','imprescriptible'],1),
Q('L’expropriation suppose :',['l’accord écrit et préalable du propriétaire','une faute du propriétaire','l’utilité publique et une indemnité','une possession de 30 ans'],2)]},
{name:'QCM final',desc:'Tout le chapitre',q:[
Q('L’arrêt Clément-Bayard fonde :',['le trouble anormal du voisinage','l’abus du droit de propriété','la responsabilité du fait des choses','la prescription acquisitive'],1),
Q('Un garage déborde de 4 cm chez le voisin, par erreur. Le voisin peut :',['ne rien demander, l’atteinte est minime','demander seulement un loyer pour la bande','demander la fin de l’empiètement','devenir propriétaire du garage'],2),
Q('Un propriétaire n’a pas visité son terrain depuis 35 ans. Personne ne l’occupe. Il :',['reste propriétaire','a perdu son droit par prescription','n’a plus que l’usufruit','doit le céder à la commune'],0),
Q('Pour le trouble anormal du voisinage, la victime doit prouver :',['l’intention de nuire du voisin','la faute du voisin','une gêne au-delà de la normale','l’absence d’intérêt du voisin'],2),
Q('Une usine légale tournait avant ton emménagement, sans aggravation. Son bruit :',['engage sa responsabilité de plein droit','n’engage pas sa responsabilité','est un abus de droit','est un empiètement'],1,'Art. 1253, al. 2.'),
Q('Léguer sa maison relève :',['du fructus','de l’usus','de l’abusus','de la mitoyenneté'],2),
Q('Quelle association est exacte ?',['Loyer : fruit industriel','Pomme du pommier : fruit civil','Or d’une mine : fruit naturel','Intérêts : fruit civil'],3),
Q('Le principe « tout ce qui n’est pas interdit est permis » décrit le caractère :',['absolu','exclusif','perpétuel','mitoyen'],0)]}]
}));

/* ================= Chapitre 3 ================= */
RJF.MK('respjur-3','Chapitre 3','Devenir propriétaire',()=>({id:'rj3',
sections:[
{id:'modes',title:'Modes originaires et modes dérivés',html:`
${T(['Mode','Idée','Exemples du cours'],[['<mark class="k">Originaire</mark>','Le bien n’appartenait <b>à personne</b> avant','<b>Occupation</b> (coquillage ramassé), <b>accession naturelle</b>'],['<mark class="k">Dérivé</mark>','La propriété <b>passe</b> d’une personne à une autre','<b>Contrat</b>, succession, accession artificielle, <b>possession</b> prolongée']])}
${P('Nuance','Beaucoup d’auteurs classent la prescription acquisitive parmi les modes originaires, car le possesseur ne tient pas son droit de l’ancien propriétaire. Le cours commun la range dans les modes dérivés : c’est la classification retenue ici.')}`},
{id:'contrat',title:'Acquérir par le contrat',html:`
${D('<b>Principe</b> : la propriété est transférée <mark class="k">dès l’échange des consentements</mark> (<i>solo consensu</i>), même sans livraison ni paiement.','Article 1196 du Code civil')}
${X('Les risques suivent la propriété','Si la chose est détruite entre l’accord et la livraison, c’est en principe l’<b>acheteur</b> qui supporte la perte.')}
<h3>Les exceptions : un transfert retardé</h3>
${T(['Cause du retard','Moment du transfert'],[['Clause qui reporte le transfert','Date choisie, souvent la livraison'],['<mark class="k">Clause de réserve de propriété</mark>','<b>Paiement complet</b> du prix, même si le bien est déjà livré'],['Choses <b>futures</b>','Achèvement du bien'],['Choses <b>fongibles</b>','<b>Individualisation</b>, en pratique à la livraison']])}
${R('Tu achètes en tant que consommateur','Les <b>risques</b> ne passent à l’acheteur que lorsqu’il prend <b>physiquement possession</b> du bien (art. L. 216-2 du Code de la consommation). Des bouteilles cassées pendant le transport restent à la charge du vendeur professionnel.')}`},
{id:'accession',title:'Acquérir par accession',html:`
${D('<mark class="k">Accession</mark> : le propriétaire d’un bien devient propriétaire de ce que ce bien <b>produit</b> et de ce qui <b>s’y unit</b>.','Article 546 du Code civil')}
<ul><li><b>Par production</b> : fruits et produits.</li><li><b>Par incorporation</b> :<ul><li><b>mobilière</b> : deux meubles unis. Le propriétaire du principal acquiert le tout et indemnise l’autre ;</li><li><b>immobilière naturelle</b> : l’eau ou les animaux agissent seuls (alluvions) ;</li><li><b>immobilière artificielle</b> : construction ou plantation par l’homme.</li></ul></li></ul>
<h3>L’accession artificielle</h3>
<p>Deux présomptions <b>simples</b> (art. 553) : les constructions sont réputées faites par le propriétaire du sol, à ses frais, et lui appartenir.</p>
${T(['Situation','Solution'],[['Je construis <b>chez moi</b> avec les matériaux <b>d’autrui</b> (art. 554)','Je deviens propriétaire. Je dois la <b>valeur</b> des matériaux, et parfois des dommages et intérêts. Leur ancien propriétaire ne peut pas les reprendre.'],['Quelqu’un construit <b>chez moi</b>, de <b>bonne foi</b> (art. 555)','Je <b>dois garder</b> la construction et indemniser le constructeur.'],['Quelqu’un construit <b>chez moi</b>, de <b>mauvaise foi</b> (art. 555)','Je choisis : <b>garder</b> et indemniser, ou faire <b>démolir à ses frais</b>.']])}
<p>L’indemnité est, au choix du propriétaire du sol, la <b>plus-value</b> du terrain ou le <b>coût</b> des matériaux et de la main-d’œuvre.</p>
${X('Bonne foi, ici','Le constructeur doit avoir un titre (par exemple un acte de vente) dont il ignorait le défaut. « Je croyais que c’était chez moi » ne suffit pas. L’article 555 vise les constructions <b>nouvelles</b> ; si le bâtiment est à cheval sur deux terrains, c’est un <b>empiètement</b>.')}`},
{id:'possession',title:'La possession utile',html:`
${D('La <mark class="k">possession</mark> est un pouvoir de <b>fait</b> sur une chose. La propriété est un pouvoir de <b>droit</b>.')}
<h3>Deux éléments</h3>
<ul><li><mark class="k">Corpus</mark> (matériel) : agir comme un propriétaire (tondre, planter, clôturer).</li><li><mark class="k">Animus</mark> (psychologique) : se considérer comme le propriétaire. Il est <b>présumé</b>.</li></ul>
${X('Le locataire n’est pas possesseur','Il a le corpus mais pas l’animus : il reconnaît le droit du bailleur. C’est un <b>détenteur précaire</b>.')}
<h3>Quatre qualités (possession utile)</h3>
${T(['Qualité','Sens'],[['<mark class="k">Continue</mark>','Actes réguliers'],['<mark class="k">Paisible</mark>','Sans violence ni menace'],['<mark class="k">Publique</mark>','Visible, pas cachée'],['<mark class="k">Non équivoque</mark>','Sans ambiguïté sur l’intention d’être propriétaire']])}`},
{id:'effets',title:'Les effets de la possession',html:`
<h3>Meubles</h3>
<p>« En fait de meubles, la possession vaut titre » (<b>art. 2276</b>). Le possesseur de bonne foi devient propriétaire <b>tout de suite</b>.</p>
<p><b>Exception</b> : une chose <b>perdue ou volée</b> peut être revendiquée pendant <mark class="k">3 ans</mark> à partir de la perte ou du vol. Le possesseur évincé peut se retourner contre son vendeur.</p>
<h3>Immeubles : la prescription acquisitive (usucapion)</h3>
${T(['','Droit commun','Abrégée'],[['Délai (art. 2272)','<mark class="k">30 ans</mark>','<mark class="k">10 ans</mark>'],['Possession utile','Oui','Oui'],['Bonne foi','<b>Pas exigée</b>','Exigée'],['Juste titre','<b>Pas exigé</b>','Exigé (acte reçu de quelqu’un qui n’était pas le vrai propriétaire)']])}
<p>L’effet est <b>rétroactif</b> : le possesseur est réputé propriétaire depuis le premier jour. Il doit <b>invoquer</b> la prescription.</p>
<h3>Défendre sa propriété</h3><p>Le propriétaire dispose de l’<b>action en revendication</b>, en principe imprescriptible.</p>`},
{id:'preuve',title:'Prouver et protéger sa propriété',html:`
<p>La propriété se prouve <b>par tous moyens</b> : titre, possession, témoins, bornage, cadastre (simple indice). Prouver toute la chaîne des anciens propriétaires est presque impossible : c’est la <mark class="k">preuve diabolique</mark>. La possession prolongée évite cette difficulté.</p>
${T(['Atteinte','Action'],[['Bien <b>abîmé ou détruit</b>','Responsabilité contractuelle ou extracontractuelle'],['Usage <b>gêné</b>','Contrat, ou trouble anormal du voisinage'],['Bien <b>pris</b>','Action contractuelle, ou <b>référé</b> pour faire cesser vite le trouble'],['Droit <b>contesté</b>','<mark class="k">Action en revendication</mark>, imprescriptible']])}
${P('Complément','Les anciennes « actions possessoires » ont été supprimées par la loi du 16 février 2015.')}
<h3>Après une revendication réussie</h3>
<ul><li>Le possesseur de <b>bonne foi</b> garde les fruits ; celui de <b>mauvaise foi</b> les rend.</li><li>Le propriétaire rembourse les dépenses <b>nécessaires</b> et la plus-value des dépenses <b>utiles</b>, pas les dépenses de luxe.</li></ul>`},
{id:'details',title:'Possession : les points précis',html:`
${T(['Vice','Qui peut l’invoquer ?'],[['<b>Violence</b>, <b>clandestinité</b>','Seulement la victime du vice (vice <b>relatif</b>)'],['<b>Équivoque</b>, <b>discontinuité</b>','Toute personne intéressée (vice <b>absolu</b>)']])}
<ul><li>Ces vices sont <b>temporaires</b> : quand ils cessent, la possession utile commence.</li><li>La <b>bonne foi</b> est <b>présumée</b> et s’apprécie au <b>début</b> de la possession (art. 2274 et 2275).</li><li><b>Jonction</b> : on peut ajouter à sa possession celle de son vendeur ou du défunt dont on hérite.</li><li><b>Interruption</b> : le délai repart de zéro (action en justice). <b>Suspension</b> : il s’arrête, puis reprend.</li><li>Le juge ne peut pas relever la prescription <b>d’office</b> (art. 2247).</li></ul>
${X('Interversion de titre','Un locataire ne devient jamais possesseur par le seul temps qui passe. Il faut un événement qui change son titre, par exemple s’opposer clairement au droit du propriétaire (art. 2268).')}
${R('Meuble volé acheté dans un marché','Si le possesseur de bonne foi l’a acheté dans une foire, un marché ou chez un marchand de choses pareilles, le propriétaire doit lui <b>rembourser le prix</b> (art. 2277).')}
<p>Un possesseur de <b>mauvaise foi</b> d’un meuble ne peut pas utiliser l’article 2276. Les supports retiennent pour lui un délai de <b>30 ans</b>.</p>`},
{id:'tresor',title:'L’occupation et le trésor',html:`
<p><mark class="k">Occupation</mark> : prendre un meuble corporel <b>sans maître</b>. Un immeuble sans maître revient à la commune ou à l’État : on ne l’acquiert pas ainsi.</p>
${D('<mark class="k">Trésor</mark> : chose cachée ou enfouie, dont personne ne peut prouver qu’elle lui appartient, découverte par le <b>pur effet du hasard</b>.','Article 716 du Code civil')}
<ul><li>Trouvé <b>chez soi</b> : il est tout entier à celui qui le trouve.</li><li>Trouvé <b>chez autrui</b> : moitié pour l’inventeur, moitié pour le propriétaire du fonds.</li></ul>
<h3>Trois façons d’unir deux meubles</h3><p><b>Adjonction</b> (deux choses réunies mais séparables), <b>spécification</b> (créer un objet avec la matière d’un autre), <b>mélange</b>.</p>`}],
diagrams:G('Les modes d’acquisition','Le plan du chapitre.',N('Devenir propriétaire','',[N('Contrat','transfert dès l’accord'),N('Accession','le bien attire ce qui s’y unit',[N('Production','fruits, produits'),N('Incorporation','mobilière ou immobilière')]),N('Possession','le fait devient droit',[N('Meuble','immédiat · 3 ans si vol'),N('Immeuble','30 ans ou 10 ans')])],'dark'))+
G('De la possession à la propriété immobilière','Il faut toutes les étapes.',FL([['Corpus + animus','possession'],['4 qualités','possession utile'],['30 ans','ou 10 ans : bonne foi + juste titre'],['Propriété','rétroactive','acc']])),
extraTabs:[RJF.ARB('poss','Suis-je propriétaire ?','Vérifie si la possession permet d’acquérir le bien.',
{q:'La personne se comporte-t-elle matériellement comme le propriétaire (corpus) ?',o:[['Oui',{q:'Se considère-t-elle comme le propriétaire (animus) ?',h:'Un locataire ou un emprunteur sait que le bien est à un autre.',o:[['Oui',{q:'La possession est-elle continue, paisible, publique et non équivoque ?',o:[['Oui',{q:'Le bien est-il un meuble ou un immeuble ?',o:[['Un meuble',{q:'La personne est-elle de bonne foi ?',o:[['Oui',{q:'Le bien avait-il été perdu ou volé depuis moins de 3 ans ?',o:[['Oui',{r:'Le propriétaire peut encore le reprendre',h:'Art. 2276, al. 2 : revendication pendant 3 ans à compter de la perte ou du vol. Le possesseur se retourne contre son vendeur.',no:1}],['Non',{r:'Propriétaire immédiatement',h:'Art. 2276 : en fait de meubles, la possession vaut titre.'}]]}],['Non',{r:'Pas propriétaire par l’article 2276',h:'Le possesseur de mauvaise foi ne profite pas de cette règle.',no:1}]]}],['Un immeuble',{q:'Combien d’années de possession ?',o:[['Moins de 10 ans',{r:'Pas encore propriétaire',h:'Aucun délai n’est atteint.',no:1}],['Entre 10 et 30 ans',{q:'A-t-elle un juste titre et était-elle de bonne foi à l’achat ?',o:[['Oui, les deux',{r:'Propriétaire par prescription abrégée',h:'Art. 2272, al. 2 : 10 ans.'}],['Non',{r:'Pas encore propriétaire',h:'Sans juste titre ou sans bonne foi, il faut 30 ans.',no:1}]]}],['30 ans ou plus',{r:'Propriétaire par prescription de droit commun',h:'Art. 2272, al. 1 : 30 ans, même de mauvaise foi et sans titre. Effet rétroactif.'}]]}]]}],['Non',{r:'Possession viciée',h:'Sans les quatre qualités, la possession ne produit pas d’effet.',no:1}]]}],['Non',{r:'Simple détention précaire',h:'Le corpus sans l’animus ne permet pas de prescrire.',no:1}]]}],['Non',{r:'Pas de possession',h:'Il manque le corpus.',no:1}]]},
[['La bande de Robert','Depuis 1984, Robert plante et tond une bande de terrain qu’il croit à lui. Le cadastre la place chez Marcel.',[0,0,0,1,2]],['Le locataire','Malik loue une maison depuis 35 ans.',[0,1]],['Le vélo volé','Tu achètes de bonne foi un vélo volé il y a un an.',[0,0,0,0,0,0]],['La maison mal vendue','Il y a 12 ans, Léa a acheté de bonne foi une maison à une personne qui n’en était pas propriétaire. Elle a un acte de vente.',[0,0,0,1,1,0]]]),
TRI([{title:'Corpus ou animus ?',cats:['Corpus','Animus','Qualité de la possession'],items:[{t:'Tondre la pelouse chaque mois',c:0},{t:'Se dire propriétaire du terrain',c:1},{t:'Ne pas cacher ses actes',c:2},{t:'Planter des arbres',c:0},{t:'Occuper sans violence',c:2}]},
{title:'À quel moment la propriété est-elle transférée ?',cats:['Accord des parties','Livraison ou individualisation','Paiement complet'],items:[{t:'Vente d’un tableau unique',c:0},{t:'Vente de 100 kg de blé',c:1},{t:'Vente avec réserve de propriété',c:2},{t:'Vente d’une voiture d’occasion choisie',c:0}]}]),
APPTAB('Cas du cours et des sujets d’entraînement, reformulés.',`
<h3 class="ex-h">1. Robert, Marcel et la pelouse</h3><p>Depuis 1984, Robert plante et tond une bande de terrain, persuadé qu’elle est à lui. Marcel montre que le cadastre la situe chez lui. Robert peut-il en être propriétaire ?</p>
${SOL('Corrigé',CP('Une occupation prolongée permet-elle d’acquérir un terrain ?','La <b>prescription acquisitive</b> suppose une possession (<b>corpus</b> et <b>animus</b>), <b>utile</b> (continue, paisible, publique, non équivoque) et <b>prolongée</b> : 30 ans, ou 10 ans avec bonne foi et juste titre (art. 2272).','Planter et tondre : corpus. Se croire propriétaire : animus. Les actes sont réguliers, visibles, sans violence ni ambiguïté. Robert n’a pas de juste titre : le délai est de 30 ans. De 1984 à aujourd’hui, plus de 40 ans se sont écoulés.','Robert peut se faire reconnaître propriétaire. Le cadastre, document fiscal, ne prouve pas à lui seul la propriété.'))}
<h3 class="ex-h">2. Les bouteilles de Jean-Yves</h3><p>Jean-Yves, particulier, commande six bouteilles à un vendeur professionnel. Elles arrivent cassées. Qui supporte la perte ?</p>
${SOL('Corrigé proposé','<b>Principe</b> : les risques passent à l’acheteur dès l’accord. <b>Exception</b> : pour un consommateur, ils passent à la prise de possession physique. Jean-Yves n’a rien reçu d’intact : le <b>vendeur</b> supporte la perte.')}
<h3 class="ex-h">3. Deux questions courtes</h3><p>Les types d’accession · Les modes originaires d’acquisition.</p>
${SOL('Réponses','<b>Accession</b> : par production ; par incorporation, mobilière ou immobilière (naturelle ou artificielle).<br><b>Modes originaires</b> : l’occupation et l’accession naturelle.')}
<h3 class="ex-h">4. Le vase dans le jardin</h3><p>Un jardinier plante un arbre chez son client. Il découvre par hasard un vase rempli de pièces anciennes. Personne ne prouve qu’elles lui appartiennent. À qui sont-elles ?</p>
${SOL('Corrigé proposé','C’est un <b>trésor</b> (art. 716) : chose enfouie, sans propriétaire connu, trouvée par hasard. Le terrain appartient à autrui : <b>moitié pour le jardinier, moitié pour le client</b>. S’il avait été engagé pour chercher un trésor, le hasard manquerait.<br><b>Complément :</b> des règles spéciales protègent les découvertes archéologiques.')}`)],
flashcards:[
K('Modes','Mode originaire d’acquisition ?','Le bien <b>n’appartenait à personne</b> : occupation, accession naturelle.'),
K('Contrat','Quand la propriété est-elle transférée, en principe ?','Dès l’<b>échange des consentements</b> (art. 1196).'),
K('Contrat','Qui supporte la perte entre l’accord et la livraison ?','En principe, l’<b>acheteur</b>. Exception : le consommateur.'),
K('Contrat','Effet d’une clause de réserve de propriété ?','Le vendeur reste propriétaire jusqu’au <b>paiement complet</b>.'),
K('Contrat','Transfert des choses fongibles ?','À leur <b>individualisation</b>, en pratique à la livraison.'),
K('Accession','Les 2 grands types d’accession ?','Par <b>production</b> et par <b>incorporation</b>.'),
K('Accession','Construction chez autrui de bonne foi ?','Le propriétaire du sol doit la <b>garder</b> et <b>indemniser</b>.'),
K('Accession','Construction chez autrui de mauvaise foi ?','Il choisit : garder et indemniser, ou <b>démolir</b> aux frais du constructeur.'),
K('Possession','Les 2 éléments de la possession ?','<b>Corpus</b> (matériel) et <b>animus</b> (intention).'),
K('Possession','Les 4 qualités de la possession utile ?','<b>Continue, paisible, publique, non équivoque</b>.'),
K('Possession','Pourquoi un locataire ne peut-il pas prescrire ?','Il n’a pas l’<b>animus</b> : détention précaire.'),
K('Meubles','Que dit l’article 2276 ?','« En fait de meubles, la <b>possession vaut titre</b>. »'),
K('Meubles','Délai pour reprendre un meuble volé ?','<b>3 ans</b> à compter du vol.'),
K('Immeubles','Délai de l’usucapion de droit commun ?','<b>30 ans</b>, même de mauvaise foi.'),
K('Immeubles','Conditions de l’usucapion en 10 ans ?','<b>Bonne foi</b> et <b>juste titre</b>, avec une possession utile.'),
K('Trésor','À qui est un trésor trouvé chez autrui ?','<b>Moitié</b> à l’inventeur, <b>moitié</b> au propriétaire du fonds (art. 716).'),
K('Preuve','Comment prouve-t-on la propriété ?','<b>Par tous moyens</b>. Le cadastre n’est qu’un indice.'),
K('Possession','Quand la bonne foi s’apprécie-t-elle ?','Au <b>début</b> de la possession. Elle est présumée.')],
S:[
{name:'Partie 1',desc:'Contrat et accession',q:[
Q('Par principe, la propriété d’un bien vendu est transférée :',['au paiement du prix','à la livraison du bien','à l’échange des consentements','à la signature chez le notaire'],2),
Q('Un vélo unique est vendu entre particuliers, puis détruit par la foudre avant la livraison. La perte est pour :',['le vendeur','l’acheteur','chacun pour moitié','l’État'],1),
Q('Avec une clause de réserve de propriété, le transfert a lieu :',['à la signature du bon','à la livraison','au paiement complet','après 3 ans'],2),
Q('Un colis commandé par un consommateur est cassé pendant le transport. Le risque pèse sur :',['le consommateur','le vendeur professionnel','le voisin qui l’a réceptionné','personne'],1),
Q('Un mode originaire d’acquisition est :',['l’occupation','la vente','la donation','la succession'],0),
Q('Une personne construit de mauvaise foi sur ton terrain. Tu peux :',['seulement garder la construction','exiger la démolition à ses frais','lui céder le terrain de force','rien, elle est propriétaire'],1),
Q('Tu construis chez toi avec les briques d’autrui. Leur ancien propriétaire peut :',['les reprendre dans le mur','devenir copropriétaire de la maison','demander leur valeur','exiger la démolition'],2)]},
{name:'Partie 2',desc:'Possession',q:[
Q('Le corpus est :',['l’intention d’être propriétaire','la maîtrise matérielle de la chose','le titre de propriété','le délai de prescription'],1),
Q('Un locataire est :',['possesseur de mauvaise foi','possesseur de bonne foi','nu-propriétaire','détenteur précaire'],3),
Q('Quelle qualité n’est pas exigée de la possession utile ?',['Continue','Paisible','Publique','Onéreuse'],3),
Q('Le délai de l’usucapion sans titre est de :',['3 ans','5 ans','10 ans','30 ans'],3),
Q('Un meuble volé peut être revendiqué pendant :',['1 an','3 ans','10 ans','30 ans'],1),
Q('La prescription en 10 ans exige :',['la bonne foi seule','le juste titre seul, même de mauvaise foi','la bonne foi et le juste titre','l’accord du propriétaire'],2)]},
{name:'QCM final',desc:'Tout le chapitre',q:[
Q('Usucaper de mauvaise foi en 30 ans est :',['possible','impossible','possible pour les meubles seulement','réservé aux voisins'],0),
Q('Tondre et planter prouvent :',['l’animus','le corpus','le juste titre','la détention précaire'],1),
Q('L’alluvion déposée par une rivière est une accession :',['mobilière','par production','immobilière naturelle','immobilière artificielle'],2),
Q('Une occupation cachée n’est pas :',['publique','continue','paisible','matérielle'],0),
Q('100 kg de blé sont vendus. La propriété passe :',['à l’accord','à l’individualisation','au bout de 3 ans','à la récolte suivante'],1),
Q('Un bâtiment déborde en partie sur le terrain voisin. Les règles de l’accession :',['s’appliquent si le constructeur est de bonne foi','s’appliquent toujours','ne s’appliquent pas : c’est un empiètement','ne s’appliquent qu’après 10 ans'],2),
Q('L’effet de l’usucapion est :',['limité à l’avenir','rétroactif','suspendu au paiement','automatique, sans l’invoquer'],1),
Q('Le cadastre :',['prouve toujours et à lui seul la propriété','ne suffit pas à prouver la propriété','interdit la prescription','remplace l’acte de vente'],1)]}]
}));
}
{
const {K,Q,T,R,X,P,E,D,N,G,FL,CP}=RJF;
/* ================= Chapitre 4 ================= */
RJF.MK('respjur-4','Chapitre 4','La responsabilité du fait personnel',()=>({id:'rj4',
sections:[
{id:'types',title:'Quelle responsabilité ?',html:`
${T(['','Pénale','Civile'],[['But','<b>Punir</b> une atteinte à la société','<b>Réparer</b> le dommage d’une victime'],['Sanction','Peine (amende, prison)','Dommages et intérêts, réparation en nature'],['Procès','Ministère public contre l’auteur','Victime contre responsable'],['Textes','Interprétation <b>stricte</b> (légalité des délits et des peines)','Textes généraux, interprétation large']])}
<p>Un même fait peut entraîner les deux : une agression est punie <b>et</b> réparée.</p>
<h3>Responsabilité civile : contractuelle ou extracontractuelle ?</h3>
${T(['','Contractuelle (RC)','Extracontractuelle (REC)'],[['Quand ?','Le dommage vient de l’<b>inexécution d’un contrat</b> entre les parties','Dans tous les autres cas'],['Exemple','Le peintre ne finit pas les travaux','Le chien du voisin me mord']])}
${X('Non-cumul (Cass., 1922)','Si les conditions de la responsabilité <b>contractuelle</b> sont réunies, la victime ne peut pas choisir la voie extracontractuelle.')}
${R('Les trois conditions de la responsabilité civile','<mark class="k">Fait générateur</mark> + <mark class="k">dommage</mark> + <mark class="k">lien de causalité</mark>. Pour la REC, le fait générateur est un fait personnel, le fait d’une chose ou le fait d’autrui.')}`},
{id:'faute',title:'La faute',html:`
${D('« Tout fait quelconque de l’homme, qui cause à autrui un dommage, oblige celui par la faute duquel il est arrivé à le réparer. »','Article 1240 du Code civil')}
<p>L’article <b>1241</b> ajoute la <b>négligence</b> et l’<b>imprudence</b>. La faute peut donc être une action ou une omission.</p>
${D('<mark class="k">Faute</mark> : comportement qui s’écarte de celui d’une personne <b>normalement raisonnable et avisée</b>.')}
<ul><li><b>Appréciation <i>in abstracto</i></b> : on compare avec un modèle, pas avec les habitudes de l’auteur.</li><li><b>Preuve</b> : c’est à la <b>victime</b> de prouver la faute.</li><li><b>Discernement</b> : il n’est <b>plus exigé</b>. Une personne atteinte d’un trouble mental (loi du 3 janvier 1968) ou un très jeune enfant (Ass. plén., 9 mai 1984) peut commettre une faute civile.</li></ul>
${X('Le piège du petit enfant','Un enfant de 5 ans peut engager <b>sa propre</b> responsabilité civile. La faute est <b>objective</b>.')}`},
{id:'justif',title:'Les faits justificatifs',html:`
<p>Le comportement a causé un dommage, mais une raison efface la faute.</p>
${T(['Fait justificatif','Conditions','Exemple'],[['<mark class="k">Ordre de la loi</mark>','La loi impose ou autorise l’acte','Perquisition ; médecin qui déclare une maladie contagieuse'],['<mark class="k">État de nécessité</mark>','Danger actuel ou imminent, acte nécessaire et <b>proportionné</b>','Casser une vitre pour sauver un enfant enfermé dans une voiture'],['<mark class="k">Légitime défense</mark>','Agression <b>réelle et injustifiée</b> ; défense <b>immédiate, nécessaire, proportionnée</b>','Repousser un agresseur'],['<mark class="k">Consentement de la victime</mark>','Valable pour un dommage <b>matériel</b> ; insuffisant pour un dommage <b>corporel</b>','Autoriser un ami à démonter son vélo'],['<mark class="k">Acceptation des risques</mark>','Activité dangereuse pratiquée en connaissance de cause','Match de boxe']])}
<p>Pour défendre un <b>bien</b>, la légitime défense ne justifie jamais un homicide volontaire.</p>
${E('L’affaire Lesage (Crim., 28 juin 1958)','Un conducteur provoque une collision pour éviter sa femme et son enfant, éjectés de la voiture. État de nécessité <b>refusé</b> : il savait que la portière était défectueuse.')}
${P('Mise à jour : acceptation des risques','Depuis 2010 (Cass. 2<sup>e</sup> civ., 4 novembre 2010), on ne peut plus l’opposer à la victime quand on agit sur le fondement du <b>fait des choses</b>. Exception pour les dommages <b>matériels</b> entre sportifs, en compétition ou à l’entraînement (art. L. 321-3-1 du Code du sport).')}`},
{id:'diff',title:'Contractuelle ou extracontractuelle : quelles conséquences ?',html:`
${T(['','Contractuelle','Extracontractuelle'],[['Dommage réparé','En principe, seulement ce qui était <b>prévisible</b> à la signature (art. 1231-3)','Même imprévisible'],['Clause qui limite la réparation','Possible, avec des limites','<b>Sans effet</b> : un panneau « la direction décline toute responsabilité » ne protège pas'],['Délai pour agir','5 ans ; 10 ans pour un dommage corporel','5 ans ; 10 ans pour un dommage corporel']])}
<p>Le délai de 10 ans part de la <b>consolidation</b> du dommage corporel : le moment où l’état de la victime ne change plus.</p>
${R('Le pénal influence le civil','« <mark class="k">Le criminel tient le civil en l’état</mark> » : le juge civil saisi de la réparation attend la décision pénale. Il ne peut pas contredire ce que le juge pénal a décidé.')}`},
{id:'formes',title:'Les trois formes de faute',html:`
${T(['Forme','Exemple'],[['<b>Intention</b> de nuire','Rayer volontairement une voiture'],['<b>Violation d’une règle</b> (loi, règle du jeu)','Rouler à vélo en sens interdit ; plaquer un joueur sans ballon'],['Comportement <b>déraisonnable</b>','Skier trop vite sur une piste pleine d’enfants']])}
${P('Et le handicap ?','Un handicap <b>physique</b> entre dans la comparaison : on ne reproche pas à une personne sans odorat de ne pas avoir senti le gaz. Le trouble <b>mental</b>, lui, n’efface pas la faute.')}
${P('Une société fautive ?','Une personne morale répond de son fait personnel si son <b>représentant</b> a agi <b>en son nom et pour son compte</b>.')}`}],
diagrams:G('Trouver la bonne responsabilité','Commence toujours par chercher un contrat.',N('Un dommage','',[N('Responsabilité pénale','infraction · peine'),N('Responsabilité civile','réparation',[N('Contractuelle','contrat mal exécuté'),N('Extracontractuelle','pas de contrat',[N('Fait personnel','art. 1240 · faute',null,'acc'),N('Fait des choses','art. 1242, al. 1'),N('Fait d’autrui','art. 1242')])])],'dark'))+
G('Les trois conditions','Il en manque une ? Pas de responsabilité.',FL([['Faute','prouvée par la victime'],['Lien de causalité','direct'],['Dommage','certain, licite, personnel'],['Réparation','intégrale','acc']])),
extraTabs:[
TRI([{title:'Quelle responsabilité ?',cats:['Pénale seulement','Contractuelle','Extracontractuelle','Pénale et extracontractuelle'],items:[{t:'Le chien du voisin me mord',c:2},{t:'Le peintre abandonne le chantier',c:1},{t:'Je grille un feu rouge, sans accident',c:0,w:'Infraction, mais pas de dommage.'},{t:'Une personne en agresse une autre dans la rue',c:3},{t:'Le livreur ne livre pas',c:1},{t:'Un ballon casse ma vitre',c:2}]},
{title:'Quel fait justificatif ?',cats:['Ordre de la loi','État de nécessité','Légitime défense','Aucun'],items:[{t:'Un policier perquisitionne avec une autorisation',c:0},{t:'Je casse une porte pour échapper à un incendie',c:1},{t:'Je repousse celui qui m’attaque',c:2},{t:'Je frappe mon agresseur le lendemain',c:3,w:'La défense n’est pas immédiate.'},{t:'Un médecin déclare un cas de choléra',c:0}]}]),
APPTAB('Exercices du cours, reformulés. Corrigés proposés.',`
<h3 class="ex-h">1. La sieste de Juliette</h3><p>Juliette garde son neveu Julien, 5 ans, et un petit voisin. Elle fait la sieste. Julien éborgne son camarade avec une flèche. Juliette et Julien ont-ils commis une faute ?</p>
${SOL('Corrigé',CP('Une adulte qui dort et un enfant de 5 ans peuvent-ils être responsables de leur fait personnel ?','L’article <b>1240</b> exige une faute, un dommage et un lien de causalité. La faute est l’écart avec une personne normalement raisonnable et avisée. Le discernement n’est pas exigé.','<b>Juliette</b> : une personne raisonnable ne dort pas quand elle surveille un enfant de 5 ans. <b>Julien</b> : une personne raisonnable ne tire pas de flèche vers quelqu’un. Son âge ne change rien. L’œil perdu est un dommage corporel, causé par ces deux fautes.','Les deux peuvent engager leur responsabilité du fait personnel. Les <b>parents</b> sont aussi responsables du fait de leur enfant : voir le <a href="#respjur-6">chapitre 6</a>.'))}
<h3 class="ex-h">2. La vitre cassée</h3><p>Un passant brise la vitre d’une voiture en plein soleil pour en sortir un bébé inconscient. Le propriétaire demande le prix de la vitre.</p>
${SOL('Corrigé proposé','<b>État de nécessité</b> : danger actuel pour l’enfant, acte nécessaire, moyen proportionné (une vitre contre une vie). La faute est neutralisée : pas de responsabilité du fait personnel.')}
<h3 class="ex-h">3. Le panneau du parking</h3><p>Un commerçant raye la voiture d’un passant en déchargeant sa marchandise. Il montre une affiche : « La direction décline toute responsabilité ». Est-ce efficace ?</p>
${SOL('Corrigé proposé','Non. Aucun contrat ne lie le passant au commerçant : la responsabilité est <b>extracontractuelle</b> (art. 1240). Dans ce domaine, une clause ou une affiche ne peut pas écarter la réparation. Le commerçant maladroit doit réparer.')}`)],
flashcards:[
K('Bases','But de la responsabilité pénale ? civile ?','Pénale : <b>punir</b>. Civile : <b>réparer</b>.'),
K('Bases','Les 3 conditions de la responsabilité civile ?','<b>Fait générateur, dommage, lien de causalité</b>.'),
K('Bases','Quand la responsabilité est-elle contractuelle ?','Quand le dommage vient de l’<b>inexécution d’un contrat</b> entre les parties.'),
K('Bases','Principe de non-cumul ?','Si la responsabilité <b>contractuelle</b> s’applique, l’extracontractuelle est exclue.'),
K('Bases','Les 3 faits générateurs de la REC ?','Fait <b>personnel</b>, fait des <b>choses</b>, fait d’<b>autrui</b>.'),
K('Faute','Fondement du fait personnel ?','Article <b>1240</b> du Code civil (et 1241 pour la négligence).'),
K('Faute','Définition de la faute ?','Écart avec une personne <b>normalement raisonnable et avisée</b>.'),
K('Faute','Qui prouve la faute ?','La <b>victime</b>.'),
K('Faute','Un enfant de 4 ans peut-il commettre une faute civile ?','<b>Oui</b> : le discernement n’est plus exigé (Ass. plén., 1984).'),
K('Justification','Les 5 faits justificatifs du cours ?','Ordre de la loi, état de nécessité, légitime défense, consentement, acceptation des risques.'),
K('Justification','Conditions de la légitime défense ?','Agression réelle et injustifiée ; défense <b>immédiate, nécessaire, proportionnée</b>.'),
K('Justification','Limite du consentement de la victime ?','Il ne suffit pas pour un dommage <b>corporel</b>.'),
K('Justification','Qu’est-ce que l’état de nécessité ?','Causer un dommage pour en <b>éviter un plus grave</b>.'),
K('Bases','Une affiche peut-elle écarter la responsabilité extracontractuelle ?','<b>Non</b>.'),
K('Bases','Quel délai pour agir ?','<b>5 ans</b>, ou <b>10 ans</b> pour un dommage corporel (depuis la consolidation).'),
K('Bases','« Le criminel tient le civil en l’état » ?','Le juge civil <b>attend</b> la décision pénale.')],
S:[
{name:'Partie 1',desc:'Types de responsabilité',q:[
Q('La responsabilité civile sert à :',['punir l’auteur','réparer un dommage','protéger l’ordre public','fixer une amende'],1),
Q('Un artisan ne termine pas les travaux prévus au contrat. Sa responsabilité est :',['contractuelle','extracontractuelle','pénale','du fait d’autrui'],0),
Q('Un inconnu te renverse à vélo. Sa responsabilité civile est :',['contractuelle','extracontractuelle','impossible sans contrat','administrative'],1),
Q('Le principe de non-cumul interdit :',['de punir et de réparer un même fait','de choisir la REC quand la RC s’applique','de poursuivre deux responsables à la fois','de réparer plusieurs préjudices'],1),
Q('Laquelle n’est pas une condition de la responsabilité civile ?',['Le dommage','Le lien de causalité','Le fait générateur','L’infraction'],3),
Q('Griller un feu sans causer de dommage engage :',['la responsabilité pénale','la responsabilité contractuelle','la responsabilité du fait des choses','les trois à la fois'],0)]},
{name:'Partie 2',desc:'Faute et faits justificatifs',q:[
Q('La faute s’apprécie par rapport à :',['l’âge et au caractère exacts de l’auteur','une personne normalement raisonnable','l’avis de la victime','les habitudes de l’auteur'],1),
Q('Un enfant de 3 ans casse un vase. Sur sa propre responsabilité :',['elle est exclue avant 13 ans','elle exige son discernement','elle est possible','elle est toujours pénale'],2),
Q('Oublier de signaler un trou devant chez soi peut être une faute :',['de négligence','contractuelle uniquement','justifiée par la loi','intentionnelle par nature'],0),
Q('Une riposte plusieurs heures après l’agression :',['est une légitime défense','n’est pas une légitime défense','relève de l’ordre de la loi','est un état de nécessité'],1),
Q('Le consentement de la victime ne neutralise pas la faute si le dommage est :',['matériel','financier','corporel','minime'],2),
Q('Dans l’affaire Lesage, l’état de nécessité est refusé car :',['le danger venait d’un défaut connu','la victime avait donné son accord','la riposte était tardive','la loi l’interdisait'],0)]},
{name:'QCM final',desc:'Tout le chapitre',q:[
Q('Le fondement de la responsabilité du fait personnel est l’article :',['1128','1240','1242','1253'],1),
Q('Qui doit prouver la faute ?',['Le juge','L’auteur du dommage','La victime','Le ministère public'],2),
Q('La responsabilité du fait personnel exige :',['un simple fait, même normal','la capacité de discernement','un comportement anormal','un contrat rompu'],2),
Q('Un médecin déclare une maladie comme la loi l’impose. Il :',['viole toujours le secret professionnel','est couvert par l’ordre de la loi','est en état de nécessité','est en légitime défense'],1),
Q('Tuer volontairement un voleur pour défendre sa télévision :',['est permis au titre de la légitime défense','relève de l’état de nécessité','n’est jamais justifié par la défense du bien','relève du consentement de la victime'],2),
Q('Depuis 2010, l’acceptation des risques est en principe inopposable à la victime qui invoque :',['la faute de l’auteur','le fait des choses','le contrat','la légitime défense'],1),
Q('Une agression dans la rue peut entraîner :',['une peine et une réparation','une peine seulement','une réparation seulement','ni l’une ni l’autre'],0),
Q('La faute civile est dite objective car :',['elle doit toujours être prouvée par un écrit','elle ne tient pas compte du discernement','elle vise une chose','elle est punie par la loi pénale'],1)]}]
}));

/* ================= Chapitre 5 ================= */
RJF.MK('respjur-5','Chapitre 5','La responsabilité du fait des choses',()=>({id:'rj5',
sections:[
{id:'general',title:'Le régime général',html:`
${D('On est responsable du dommage causé par le fait « des choses que l’on a sous sa garde ».','Article 1242, alinéa 1<sup>er</sup>, du Code civil')}
<p>C’est une responsabilité <mark class="k">de plein droit</mark> : la victime n’a <b>pas de faute</b> à prouver (arrêt <mark class="k">Jand’heur</mark>, 1930).</p>
${R('Les conditions','Un dommage, <b>une chose</b>, <b>un fait de la chose</b>, <b>un gardien</b>, et un lien de causalité.')}
<h3>Une chose</h3>
<p>Toute chose : meuble ou immeuble, solide, liquide ou gaz, dangereuse ou non. On exclut celles qui ont un <b>régime spécial</b> : animaux, bâtiments en ruine, véhicules terrestres à moteur (loi Badinter de 1985).</p>`},
{id:'fait',title:'Le fait de la chose',html:`
<p>La chose doit avoir joué un <b>rôle actif</b>. La preuve dépend de la situation.</p>
${T(['','Contact avec la victime','Pas de contact'],[['Chose en <b>mouvement</b>','Rôle actif <mark class="k">présumé</mark>','La victime prouve l’<b>anormalité</b>'],['Chose <b>inerte</b>','La victime prouve l’<b>anormalité</b>','La victime prouve l’<b>anormalité</b>']])}
<p>L’<mark class="k">anormalité</mark> tient à l’<b>état</b> de la chose (sol glissant), à sa <b>position</b> (échelle en travers du passage) ou à sa <b>dangerosité</b>.</p>
${E('Le muret du supermarché (Cass. 2<sup>e</sup> civ., 29 mars 2012)','Un client trébuche sur un muret blanc, bien visible et en bon état. Le muret est inerte et sa position est normale : pas de rôle actif, pas de responsabilité.')}`},
{id:'garde',title:'Le gardien',html:`
${D('Le <mark class="k">gardien</mark> a la maîtrise de la chose : pouvoirs d’<b>usage</b>, de <b>direction</b> et de <b>contrôle</b>.','Arrêt Franck, 2 décembre 1941')}
<ul><li><b>Usage</b> : s’en servir. <b>Direction</b> : décider comment. <b>Contrôle</b> : la surveiller.</li>
<li>Le <b>propriétaire</b> est <mark class="k">présumé gardien</mark>. C’est une présomption <b>simple</b>.</li>
<li>Il s’en libère en prouvant un <b>transfert de garde</b> : <b>volontaire</b> (prêt, location) ou <b>involontaire</b> (vol).</li>
<li>Peuvent être gardiens : un enfant, une personne atteinte d’un trouble mental, une société. <b>Jamais un préposé</b> (salarié) : il n’a pas le pouvoir de direction.</li></ul>
${E('L’arrêt Franck','La voiture du docteur Franck est volée, puis le voleur renverse un piéton. Le docteur n’avait plus l’usage, la direction ni le contrôle : il n’est <b>plus gardien</b>.')}
${P('Garde commune','La garde est en principe alternative : un seul gardien à la fois. Mais plusieurs personnes qui ont les <b>mêmes pouvoirs</b> sur la chose peuvent être gardiennes ensemble.')}`},
{id:'speciaux',title:'Les deux régimes spéciaux du Code civil',html:`
${T(['','Animaux (art. 1243)','Bâtiments en ruine (art. 1244)'],[['Visés','Animaux <b>appropriés</b> : domestiques, d’élevage, de zoo. Dangereux ou non','Tout ouvrage <b>incorporé au sol</b>'],['Fait','Mêmes règles que le régime général, même si l’animal s’est <b>échappé</b>','<b>Effondrement</b> total ou partiel'],['Preuve en plus','Aucune','<b>Défaut d’entretien</b> ou <b>vice de construction</b>'],['Responsable','Le <b>gardien</b> (propriétaire ou celui qui s’en sert)','Le <b>propriétaire</b>'],['Faute','Pas nécessaire','Pas nécessaire']])}
${X('La tuile','Une simple tuile qui tombe n’est <b>pas une ruine</b> : on revient au régime général (art. 1242, al. 1). Un pan de toiture délabrée qui s’effondre relève de l’article 1244. La victime n’a alors plus le choix contre le propriétaire.')}
<p>Si l’immeuble en ruine est loué, la victime peut agir contre le <b>locataire</b>, gardien, sur le régime général.</p>`},
{id:'histoire',title:'Comment la règle est née',html:`
${FL([['1896 · Teffaine','l’alinéa 1 devient une règle autonome'],['1930 · Jand’heur','plus de faute à prouver'],['1941 · Franck','définition de la garde'],['1984 · Gabillet','un enfant de 3 ans peut être gardien','acc']])}
<p>À l’origine, le Code civil ne visait que les animaux et les bâtiments en ruine. Avec les accidents de machines, les juges ont créé un principe général.</p>`},
{id:'cascomplexes',title:'Plusieurs gardiens possibles',html:`
${T(['Situation','Solution'],[['<mark class="k">Garde collective</mark> : des joueurs avec un même ballon','Tous gardiens. La victime extérieure peut demander <b>toute</b> la réparation à chacun. Un cogardien blessé ne peut pas agir contre les autres sur ce fondement'],['<mark class="k">Garde de la structure</mark>','Le <b>fabricant</b> ou propriétaire, si le dommage vient d’un défaut interne (bouteille qui explose)'],['<mark class="k">Garde du comportement</mark>','<b>Celui qui utilise</b> la chose, si le dommage vient de son usage'],['Client qui manipule un produit en rayon','En principe, le <b>magasin</b> reste gardien : une prise en main brève ne transfère pas la garde']])}
<p>La distinction structure / comportement vient de l’arrêt <b>Oxygène liquide</b> (1956).</p>
${X('Le vice interne n’est pas une excuse','Le gardien ne peut pas invoquer un défaut <b>interne</b> de sa chose comme force majeure : ce défaut n’est pas <b>extérieur</b>.')}
<p>Le <b>corps humain</b> n’est pas une chose. Mais un skieur et ses skis forment un ensemble : une collision peut relever du fait des choses. Les <b>produits défectueux</b> ont aussi leur propre régime (art. 1245).</p>`}],
diagrams:G('Quel régime pour quelle chose ?','Cherche d’abord un régime spécial.',N('Une chose cause un dommage','',[N('Animal','art. 1243 · gardien'),N('Bâtiment en ruine','art. 1244 · propriétaire'),N('Véhicule à moteur','loi de 1985'),N('Toute autre chose','art. 1242, al. 1 · gardien',null,'acc')],'dark'))+
G('Le gardien','Trois pouvoirs, et une présomption.',N('Propriétaire','présumé gardien',[N('Il garde les 3 pouvoirs','il est responsable',null,'acc'),N('Prêt ou location','l’emprunteur devient gardien'),N('Vol','le voleur devient gardien')],'dark')),
extraTabs:[RJF.ARB('chose','Qui est responsable de la chose ?','Suis les conditions dans l’ordre d’une copie.',
{q:'De quelle chose s’agit-il ?',o:[['Un animal approprié',{q:'Qui avait l’usage, la direction et le contrôle de l’animal ?',o:[['Son propriétaire',{r:'Responsabilité du fait des animaux (art. 1243) : le propriétaire',h:'De plein droit, même si l’animal s’est échappé. Pas de faute à prouver.'}],['Un salarié du propriétaire',{r:'Art. 1243 : l’employeur, propriétaire',h:'Un préposé n’est jamais gardien : il lui manque la direction.'}],['Un emprunteur ou un voleur',{r:'Art. 1243 : celui qui s’en sert',h:'La garde a été transférée.'}]]}],['Un bâtiment qui s’effondre',{q:'La victime prouve-t-elle un défaut d’entretien ou un vice de construction ?',o:[['Oui',{r:'Responsabilité du fait des bâtiments en ruine (art. 1244)',h:'Le propriétaire est responsable de plein droit.'}],['Non',{r:'Pas de responsabilité du propriétaire',h:'Quand la ruine est reconnue, la victime ne peut pas revenir au régime général contre le propriétaire.',no:1}]]}],['Un véhicule terrestre à moteur',{r:'Loi Badinter du 5 juillet 1985',h:'Régime spécial des accidents de la circulation, hors programme.',no:1}],['Une autre chose',{q:'La chose était-elle en mouvement et a-t-elle touché la victime ?',o:[['Oui',{q:'Qui avait l’usage, la direction et le contrôle ?',o:[['Le propriétaire',{r:'Art. 1242, al. 1 : le propriétaire, gardien',h:'Rôle actif présumé, responsabilité de plein droit.'}],['Quelqu’un d’autre (prêt, vol)',{r:'Art. 1242, al. 1 : le nouveau gardien',h:'Le propriétaire prouve le transfert de garde et se libère.'}]]}],['Non : inerte ou sans contact',{q:'La victime prouve-t-elle une anormalité (état, position, dangerosité) ?',o:[['Oui',{r:'Art. 1242, al. 1 : le gardien est responsable',h:'La chose a joué un rôle actif. Le propriétaire est présumé gardien.'}],['Non',{r:'Pas de responsabilité',h:'La chose n’a pas été l’instrument du dommage, comme le muret de 2012.',no:1}]]}]]}]]},
[['Rex','Le voisin lâche par mégarde la laisse de son chien Rex, qui mord Marie.',[0,0]],['Le vélo volé','Un voleur renverse un piéton avec le vélo de Robert.',[3,0,1]],['Le sol glissant','Ronaldo se fracture le coude sur le sol glissant d’un magasin.',[3,1,0]],['Le muret','Un client trébuche sur un muret bien visible.',[3,1,1]],['La toiture','Un pan de toiture d’un immeuble délabré s’effondre sur Julie.',[1,0]]]),
TRI([{title:'Quel fondement ?',cats:['Art. 1242, al. 1','Art. 1243','Art. 1244'],items:[{t:'Un parasol s’envole et blesse un passant',c:0},{t:'Une abeille d’une ruche pique le voisin',c:1},{t:'Un balcon mal entretenu s’effondre',c:2},{t:'Une tuile tombe d’un toit en bon état',c:0},{t:'Un cheval échappé abîme une voiture',c:1}]},
{title:'Rôle actif présumé ou à prouver ?',cats:['Présumé','À prouver'],items:[{t:'Une balle de golf frappe un joueur',c:0},{t:'Une chute sur un escalier mouillé',c:1},{t:'Une branche tombe sur un promeneur',c:0},{t:'Un cycliste chute en évitant un ballon qui roule',c:1,w:'Mouvement, mais pas de contact.'}]}]),
APPTAB('Mini-cas du cours et des sujets d’entraînement, reformulés. Corrigés proposés.',`
<h3 class="ex-h">1. Rex</h3><p>Le voisin lâche la laisse de son chien par mégarde. Rex mord Marie.</p>
${SOL('Corrigé',CP('Le maître d’un chien échappé est-il responsable de la morsure ?','L’article <b>1243</b> rend le gardien d’un animal approprié responsable du dommage, même si l’animal est <b>échappé</b>. Aucune faute n’est exigée.','Rex est un animal domestique. Il a mordu : contact et mouvement, son rôle est présumé. Le voisin, propriétaire, est présumé gardien. Marie subit un dommage corporel, causé par la morsure.','Le voisin est responsable de plein droit. Sa maladresse n’a pas besoin d’être discutée.'))}
<h3 class="ex-h">2. Le vélo de Robert</h3><p>On vole le vélo de Robert. Le voleur renverse un piéton et s’enfuit. Le piéton attaque Robert.</p>
${SOL('Corrigé','Robert est propriétaire, donc <b>présumé gardien</b>. La présomption est simple. Le vol est un <b>transfert involontaire</b> de la garde (arrêt Franck) : Robert n’avait plus l’usage, la direction ni le contrôle. Il n’est <b>pas responsable</b> ; le voleur l’est.')}
<h3 class="ex-h">3. Nounou, la dog-sitter et le passant</h3><p>Mme Lenord emploie Jeanne en CDD pour promener son chien Nounou. La laisse casse, le chien saute sur Max, qui se casse le bras. Quelle responsabilité ?</p>
${SOL('Corrigé proposé','<b>Fait des animaux de Mme Lenord</b> (réponse D du sujet). Jeanne est salariée : un préposé <b>n’est pas gardien</b>. Aucune faute de Jeanne n’est décrite (la laisse a cassé) : ni son fait personnel, ni la responsabilité de l’employeur du fait de sa préposée ne sont établis.')}
<h3 class="ex-h">4. La planche de surf</h3><p>Une planche posée sur la plage s’envole et te casse le nez. « C’est la faute du vent », dit son propriétaire.</p>
${SOL('Corrigé proposé','Il invoque la <b>force majeure</b> : il faut un événement <b>extérieur, imprévisible et irrésistible</b>. Le vent est extérieur, mais il était prévisible (« il y a du vent ») et on pouvait attacher la planche. Pas d’exonération : il reste responsable (art. 1242, al. 1).')}
<h3 class="ex-h">5. Quatre situations rapides</h3><p>a) Julie reçoit une tuile sur la tête. b) La voiture volée de Robert finit dans la vitrine d’un restaurant. c) Ronaldo tombe sur le sol glissant d’un magasin. d) Un joueur de l’équipe est blessé par le ballon que tous utilisaient.</p>
${SOL('Corrigé proposé','a) <b>Art. 1242, al. 1</b> : une tuile n’est pas une ruine. Mouvement et contact : rôle actif présumé.<br>b) Robert a perdu la garde par le vol : <b>le voleur</b> répond. Un accident de la circulation relève aussi de la loi de 1985.<br>c) Chose inerte : Ronaldo prouve l’<b>anormalité</b> (sol glissant). Le magasin est gardien.<br>d) <b>Garde collective</b> : la victime était elle-même cogardienne. Elle ne peut pas agir sur ce fondement contre ses coéquipiers.')}`)],
flashcards:[
K('Général','Fondement du régime général ?','Article <b>1242, alinéa 1<sup>er</sup></b>.'),
K('Général','Faut-il prouver une faute du gardien ?','<b>Non</b> : responsabilité de plein droit (Jand’heur, 1930).'),
K('Général','Quelles choses sont exclues du régime général ?','<b>Animaux</b>, <b>bâtiments en ruine</b>, <b>véhicules</b> terrestres à moteur.'),
K('Fait','Quand le rôle actif est-il présumé ?','<b>Mouvement + contact</b> avec la victime.'),
K('Fait','Que prouver si la chose est inerte ?','Son <b>anormalité</b> : état, position ou dangerosité.'),
K('Garde','Les 3 pouvoirs du gardien ?','<b>Usage, direction, contrôle</b> (arrêt Franck, 1941).'),
K('Garde','Qui est présumé gardien ?','Le <b>propriétaire</b> (présomption simple).'),
K('Garde','2 sortes de transfert de garde ?','<b>Volontaire</b> (prêt) et <b>involontaire</b> (vol).'),
K('Garde','Un salarié peut-il être gardien ?','<b>Non</b> : le préposé n’a pas la direction.'),
K('Animaux','Fondement du fait des animaux ?','Article <b>1243</b>.'),
K('Animaux','Le chien s’est échappé : le maître est-il responsable ?','<b>Oui</b>.'),
K('Ruine','Fondement et responsable ?','Article <b>1244</b> : le <b>propriétaire</b>.'),
K('Ruine','Que doit prouver la victime d’une ruine ?','Un <b>défaut d’entretien</b> ou un <b>vice de construction</b>.'),
K('Ruine','Une tuile tombe : quel régime ?','Le régime <b>général</b> : ce n’est pas une ruine.'),
K('Histoire','Que décide l’arrêt Teffaine (1896) ?','Il crée un <b>principe général</b> du fait des choses.'),
K('Garde','Garde de la structure ou du comportement ?','Structure : défaut <b>interne</b>, fabricant. Comportement : <b>usage</b>, utilisateur.'),
K('Garde','Le ballon d’un match a combien de gardiens ?','<b>Tous les joueurs</b> qui l’utilisent : garde collective.')],
S:[
{name:'Partie 1',desc:'Régime général',q:[
Q('La responsabilité générale du fait des choses est :',['fondée sur une faute prouvée','de plein droit','réservée aux choses dangereuses','réservée aux meubles'],1),
Q('Une balle de tennis te frappe à la tête. Son rôle actif est :',['présumé','à prouver par toi','exclu','sans importance'],0),
Q('Tu glisses sur une flaque dans un magasin. Tu dois prouver :',['la faute du caissier','l’anormalité du sol','l’intention du gérant','le mouvement de la flaque'],1),
Q('L’arrêt Franck définit :',['la faute','la ruine','la garde','le préposé'],2),
Q('Ta trottinette non motorisée est volée et le voleur blesse quelqu’un. Le gardien est :',['toi, car tu es propriétaire','le voleur','le fabricant','la victime'],1),
Q('Qui ne peut pas être gardien ?',['Une personne atteinte d’un trouble','Une société','Un salarié dans ses fonctions','Un emprunteur'],2)]},
{name:'Partie 2',desc:'Animaux et bâtiments',q:[
Q('L’article 1243 vise :',['les animaux appropriés','les animaux dangereux seulement','tous les animaux sauvages','les bâtiments en ruine'],0),
Q('Un jockey salarié monte un cheval qui blesse un spectateur. Le gardien est :',['le jockey, car il est sur le cheval','l’employeur, propriétaire du cheval','le spectateur','l’hippodrome, toujours'],1),
Q('Pour l’article 1244, la victime prouve :',['une faute personnelle du propriétaire','le mouvement du bâtiment','un défaut d’entretien ou un vice','l’absence de locataire'],2),
Q('Une simple tuile tombe sur un passant. Le fondement est l’article :',['1240, alinéa 1','1242, alinéa 1','1243, alinéa 1','1244, alinéa 1'],1),
Q('Si la ruine est établie, le responsable est :',['le locataire','l’architecte','le propriétaire','le dernier visiteur'],2)]},
{name:'QCM final',desc:'Tout le chapitre',q:[
Q('L’arrêt Jand’heur (1930) retient que le gardien :',['est responsable sans faute','doit être majeur','doit être propriétaire','peut prouver son absence de faute pour se libérer'],0),
Q('Une chose inerte et normale touchée par la victime :',['engage toujours le gardien','n’engage pas le gardien','engage le propriétaire du terrain','relève de l’article 1243'],1),
Q('Tu prêtes ta tondeuse. Le voisin blesse quelqu’un avec. Le gardien est :',['toi','le voisin','la victime','le vendeur de la tondeuse'],1),
Q('Le pouvoir de « direction » signifie :',['surveiller la chose','être le vrai propriétaire de la chose','décider comment utiliser la chose','réparer la chose'],2),
Q('Le tigre d’un zoo blesse un visiteur. Le fondement est l’article :',['1240','1242, alinéa 1','1243','1244'],2,'Un animal sauvage approprié.'),
Q('Un accident de voiture relève en principe :',['de la loi de 1985','de l’article 1243','de l’article 1244','de l’article 1128'],0),
Q('La présomption de garde du propriétaire est :',['irréfragable','simple','pénale','limitée aux animaux'],1),
Q('Le régime de la ruine est, pour la victime :',['plus favorable que le régime général','moins favorable que le régime général','identique au régime général','un régime contractuel'],1,'Elle doit prouver l’origine de la ruine.')]}]
}));

/* ================= Chapitre 6 ================= */
RJF.MK('respjur-6','Chapitre 6','La responsabilité du fait d’autrui',()=>({id:'rj6',
sections:[
{id:'principe',title:'Le principe',html:`
${D('Une personne est responsable du dommage causé par <b>une autre personne</b> dont elle doit répondre.','Article 1242 du Code civil')}
<p>En principe, chacun répond de ses propres actes. Le Code civil prévoit cinq exceptions, et la jurisprudence en a ajouté une plus générale en 1991.</p>
${T(['Responsable','Pour le fait de…'],[['<b>Parents</b>','leur enfant mineur'],['<b>Commettant</b> (employeur)','son préposé (salarié)'],['Maître','son domestique'],['Artisan','son apprenti'],['Instituteur','son élève, si l’on <b>prouve sa faute</b>']])}`},
{id:'parents',title:'Les parents du fait de leur enfant',html:`
${D('Les parents, en tant qu’ils exercent l’autorité parentale, sont, de plein droit, solidairement responsables du dommage causé par leurs enfants mineurs, sauf lorsque ceux-ci ont été confiés à un tiers par une décision administrative ou judiciaire.','Article 1242, alinéa 4, version en vigueur depuis le 25 juin 2025')}
${T(['Condition','Précision'],[['1. Des <b>parents</b> qui exercent l’<mark class="k">autorité parentale</mark>','Pas les grands-parents, oncles ou tantes. Le divorce ne met pas fin à l’exercice en commun, sauf décision du juge'],['2. Un enfant <mark class="k">mineur</mark>','Moins de 18 ans le jour du dommage, quel que soit son âge'],['3. Un <mark class="k">fait de l’enfant</mark>','Un simple fait suffit, <b>même non fautif</b> (Levert, 2001 ; Ass. plén., 2002)'],['4. Pas de placement chez un tiers','Par décision administrative ou judiciaire']])}
${X('Mise à jour importante : la cohabitation','Tes supports citent encore une condition de <b>cohabitation</b> (résidence habituelle). Elle a disparu en deux temps :<ul><li>Ass. plén., <b>28 juin 2024</b> : les deux parents qui exercent l’autorité parentale sont responsables, même celui chez qui l’enfant n’habite pas ;</li><li>loi du <b>23 juin 2025</b> : les mots « habitant avec eux » sont supprimés du texte.</li></ul><b>Dans une copie</b>, donne la règle actuelle et cite l’ancienne condition en une phrase, car les supports l’enseignent encore.')}
<h3>Effets</h3>
<ul><li>Responsabilité <b>solidaire</b> : la victime peut tout demander à un seul parent.</li><li>Responsabilité <b>de plein droit</b> : prouver une bonne éducation ne sert à rien. Seules la <b>force majeure</b> et la <b>faute de la victime</b> exonèrent (arrêt <mark class="k">Bertrand</mark>, 1997).</li><li>L’enfant peut <b>aussi</b> être responsable de son fait personnel.</li></ul>`},
{id:'commettant',title:'Le commettant du fait de son préposé',html:`
<p>Fondement : article <b>1242, alinéa 5</b>.</p>
${T(['Condition','Précision'],[['1. Un <mark class="k">lien de préposition</mark>','Rapport d’<b>autorité</b>, en général un contrat de travail'],['2. Une <mark class="k">faute du préposé</mark>','Écart avec une personne raisonnable et avisée'],['3. <mark class="k">Dans l’exercice des fonctions</mark>','Pas d’abus de fonction']])}
<h3>L’abus de fonction (Ass. plén., 19 mai 1988)</h3>
<p>Le commettant échappe à sa responsabilité si le préposé a agi, <b>à la fois</b> : <b>sans autorisation</b>, dans un but <b>étranger</b> à ses attributions, et <b>hors de ses fonctions</b>. Les juges l’admettent rarement.</p>
<h3>Et le préposé ?</h3>
<ul><li><b>Principe</b> : il est <mark class="k">protégé</mark>. Il n’est pas responsable s’il reste dans les limites de sa mission (<mark class="k">Costedoat</mark>, 2000).</li><li><b>Exception</b> : il répond de son <b>infraction pénale intentionnelle</b> (<mark class="k">Cousin</mark>, 2001).</li></ul>`},
{id:'general',title:'Le principe général : l’arrêt Blieck',html:`
${E('Blieck (Ass. plén., 29 mars 1991)','Une personne handicapée, accueillie dans un centre, met le feu à une forêt pendant une sortie. Le centre est responsable. La liste du Code civil n’est donc <b>pas limitative</b>.')}
<p><b>Conditions</b> : un fait dommageable (faute de l’auteur, ou fait d’une chose qu’il garde) et un <mark class="k">lien de dépendance</mark>. Deux hypothèses sont admises :</p>
<ol><li>les <b>établissements</b> qui accueillent des personnes handicapées ou des mineurs placés ;</li><li>les <b>associations sportives</b>, qui organisent, dirigent et contrôlent l’activité de leurs membres.</li></ol>
<p>Refus pour les <b>grands-parents, oncles et tantes</b>.</p>
${P('Complément : le sport','Pour un club, il faut en plus une <b>violation des règles du jeu</b> par le joueur (Ass. plén., 29 juin 2007).')}`},
{id:'autres',title:'Artisans, instituteurs, clubs',html:`
${T(['Responsable','Régime'],[['<b>Artisan</b> pour son apprenti','Faute <b>présumée</b> : il peut prouver qu’il n’a pas pu empêcher le fait'],['<b>Instituteur</b> pour son élève','Faute <b>à prouver</b> par la victime. L’<b>État</b> prend sa place dans le procès'],['<b>Association sportive</b> pour ses joueurs','De plein droit, si une règle du jeu a été violée (principe né le 22 mai 1995)']])}
<h3>Précisions sur les régimes principaux</h3>
<ul><li>Un mineur <b>émancipé</b> n’engage plus ses parents.</li><li>Le lien de préposition peut exister <b>sans contrat de travail</b> : une autorité de fait, même ponctuelle, suffit.</li><li>Une faute pénale <b>non intentionnelle</b> ne fait pas perdre au préposé son immunité civile (Crim., 27 mai 2014).</li><li>Dans le principe général, prouver l’<b>absence de faute</b> n’exonère pas (Crim., 26 mars 1997).</li></ul>`}],
diagrams:G('Qui répond de qui ?','Trois régimes à connaître.',N('Fait d’autrui','art. 1242',[N('Parents','al. 4 · simple fait de l’enfant',null,'acc'),N('Commettant','al. 5 · faute du préposé',null,'acc'),N('Principe général','Blieck, 1991 · lien de dépendance',null,'acc')],'dark'))+
G('L’auteur direct est-il aussi responsable ?','La réponse change selon le régime.',N('La victime peut-elle aussi agir contre…','',[N('L’enfant ?','Oui, s’il a commis une faute'),N('Le préposé ?','Non, sauf infraction intentionnelle',null,'acc'),N('La personne accueillie ?','Oui, s’il y a faute')],'dark')),
extraTabs:[RJF.ARB('autrui','Qui répond du dommage ?','Pars de l’auteur du dommage.',
{q:'Qui a causé le dommage ?',o:[['Un enfant mineur',{q:'Contre qui la victime veut-elle agir ?',o:[['Ses parents',{q:'Exercent-ils l’autorité parentale, sans placement de l’enfant par décision ?',o:[['Oui',{r:'Responsabilité des parents (art. 1242, al. 4)',h:'De plein droit et solidaire. Un simple fait de l’enfant suffit. Depuis 2025, la cohabitation n’est plus exigée.'}],['Non',{r:'Parents non responsables sur ce fondement',h:'Si l’enfant est placé, l’établissement peut répondre de lui (Blieck).',no:1}]]}],['Un grand-parent, un oncle ou une tante',{q:'A-t-il commis une faute de surveillance ?',o:[['Oui',{r:'Fait personnel du gardien d’un jour (art. 1240)',h:'Pas de responsabilité du fait d’autrui pour la famille élargie, mais sa propre faute compte.'}],['Non',{r:'Pas de responsabilité',h:'Ni fait d’autrui, ni faute personnelle.',no:1}]]}],['L’enfant lui-même',{q:'S’est-il écarté du comportement d’une personne raisonnable ?',o:[['Oui',{r:'Fait personnel de l’enfant (art. 1240)',h:'Son âge et son discernement ne comptent pas.'}],['Non',{r:'Pas de fait personnel',h:'Les parents peuvent tout de même répondre de son simple fait.',no:1}]]}]]}],['Un salarié',{q:'A-t-il commis une faute dans l’exercice de ses fonctions ?',o:[['Oui',{q:'S’agit-il d’une infraction pénale intentionnelle ?',o:[['Non',{r:'Le commettant seul (art. 1242, al. 5)',h:'Le préposé est protégé (Costedoat, 2000).'}],['Oui',{r:'Le commettant et le préposé',h:'L’infraction intentionnelle fait perdre l’immunité (Cousin, 2001).'}]]}],['Non : abus de fonction',{r:'Le préposé seul (art. 1240)',h:'Sans autorisation, dans un but étranger et hors de ses fonctions : les trois conditions sont nécessaires.'}]]}],['Une personne accueillie dans un centre, ou un joueur de club',{r:'Principe général (Blieck, 1991)',h:'L’établissement ou l’association répond du dommage. Pour un club, il faut une violation des règles du jeu.'}]]},
[['Julien et sa flèche','Julien, 5 ans, gardé par sa tante, éborgne un camarade. La victime agit contre les parents.',[0,0,0]],['La tante','Même affaire, contre la tante qui faisait la sieste.',[0,1,0]],['Jessica et le feu','À la demande de son employeur, Jessica détruit des dossiers en les brûlant. Le feu gagne l’immeuble voisin.',[1,0,0]],['Blieck','Une personne accueillie dans un centre met le feu à une forêt.',[2]]]),
TRI([{title:'Responsable du fait d’autrui ?',cats:['Oui','Non'],items:[{t:'La mère d’un mineur, qui exerce l’autorité parentale',c:0},{t:'La grand-mère qui garde l’enfant',c:1},{t:'L’employeur d’un livreur fautif',c:0},{t:'Un club de rugby, pour un geste interdit',c:0},{t:'Les parents d’un étudiant de 19 ans',c:1},{t:'Un centre pour personnes handicapées',c:0}]},
{title:'Faut-il une faute de l’auteur direct ?',cats:['Un simple fait suffit','Une faute est nécessaire'],items:[{t:'Enfant mineur',c:0},{t:'Salarié',c:1},{t:'Joueur de club',c:1,w:'Une violation des règles du jeu.'}]}]),
APPTAB('Cas du cours et des sujets d’entraînement, reformulés.',`
<h3 class="ex-h">1. La flèche de Julien</h3><p>Julien, 5 ans, est gardé par sa tante Juliette. Elle dort. Il éborgne un camarade avec une flèche. Quelles responsabilités ?</p>
${SOL('Corrigé, trois responsables possibles',RJF.T(['','Parents','Julien','Juliette'],[['Fondement','Art. 1242, al. 4','Art. 1240','Art. 1240'],['Conditions','Autorité parentale, mineur de 5 ans, fait de l’enfant (la flèche)','Faute : viser un camarade','Faute : dormir au lieu de surveiller'],['Faute exigée ?','Non','Oui, sans discernement','Oui'],['Résultat','Responsables de plein droit, solidaires','Responsable','Responsable']])+'<p>Pour chacun : dommage (œil perdu) et lien de causalité. La tante n’est <b>pas</b> responsable du fait d’autrui. La garde d’un mercredi ne changeait rien à la cohabitation, même avant 2024 : on regardait la résidence habituelle.</p>')}
<h3 class="ex-h">2. Jessica met le feu</h3><p>M. Chef demande à sa secrétaire de détruire des documents. Elle les brûle. Le feu détruit le bâtiment voisin.</p>
${SOL('Corrigé proposé',CP('L’employeur répond-il de l’incendie causé par sa salariée ?','Art. <b>1242, al. 5</b> : lien de préposition, faute du préposé, dans l’exercice des fonctions. Le commettant est responsable de plein droit. Le préposé est protégé, sauf infraction pénale intentionnelle.','Jessica est salariée. Une personne raisonnable ne brûle pas des dossiers près d’un bâtiment. Elle agissait à la demande de M. Chef : pas d’abus de fonction. Elle ne voulait pas détruire l’immeuble : pas d’infraction intentionnelle.','<b>M. Chef</b> est responsable. <b>Jessica</b> bénéficie de l’immunité du préposé.'))}
<h3 class="ex-h">3. Léa et la bombe de peinture</h3><p>Léa, 8 ans, passe un mois chez ses grands-parents. Elle peint la voiture du voisin.</p>
${SOL('Corrigé proposé','<ul><li><b>Les parents</b> : art. 1242, al. 4.</li><li><b>Léa</b> : fait personnel, art. 1240.</li><li><b>Les grands-parents</b> : fait personnel, art. 1240, si un défaut de surveillance est prouvé.</li></ul>Le dommage est <b>matériel</b> et le préjudice <b>patrimonial</b>.')}
<h3 class="ex-h">4. Deux frères au rugby</h3><p>Pendant un match amateur, un plaquage régulier de Jérémie, 17 ans, blesse un adversaire. Son frère Étienne, 19 ans, blesse aussi quelqu’un. Leurs parents sont divorcés, mais exercent ensemble l’autorité parentale. Le club est-il responsable ? Et les parents ?</p>
${SOL('Corrigé proposé','<b>Le club</b> : il répond de ses joueurs seulement en cas de violation des règles du jeu. Le plaquage de Jérémie est régulier : pas de responsabilité.<br><b>Les parents, pour Jérémie</b> : mineur, autorité parentale, simple fait dommageable. Une faute n’est pas exigée : <b>les deux parents</b> sont responsables, solidairement.<br><b>Les parents, pour Étienne</b> : il est majeur, ils ne répondent plus de lui.')}
<h3 class="ex-h">5. Le couteau de la cantine</h3><p>George, 7 ans, vit quelque temps chez son oncle et sa tante. À la cantine, il blesse Diego avec un couteau. Qui répond ?</p>
${SOL('Corrigé proposé','<b>Les parents</b> de George : responsables de plein droit, même loin de lui. <b>L’oncle et la tante</b> : pas de responsabilité du fait d’autrui, seulement une faute personnelle si elle est prouvée. <b>L’école</b> : il faut prouver une faute de surveillance. <b>George</b> : son fait personnel (art. 1240), malgré son âge.<br><b>Préjudices de Diego</b> : frais de santé, souffrances, cicatrice. « Il serait devenu champion » est trop incertain sans chance réelle et sérieuse.')}
<h3 class="ex-h">6. Marie et la toupie</h3><p>Marie, 5 ans, est en vacances chez sa tante. En jouant, elle bouscule sans le vouloir la petite voisine, qui se casse les jambes. Qui est responsable ?</p>
${SOL('Corrigé proposé','<b>Ses parents</b> (art. 1242, al. 4) : enfant mineure, autorité parentale, simple fait. Les vacances ne changent rien. La <b>tante</b> ne répond que de sa propre faute de surveillance, si la victime la prouve.')}`)],
flashcards:[
K('Parents','Fondement de la responsabilité des parents ?','Article <b>1242, alinéa 4</b>.'),
K('Parents','Faut-il une faute de l’enfant ?','<b>Non</b>, un simple fait suffit (Levert, 2001).'),
K('Parents','La cohabitation est-elle encore exigée ?','<b>Non</b> : Ass. plén. 28 juin 2024, puis loi du 23 juin 2025.'),
K('Parents','Comment les parents s’exonèrent-ils ?','<b>Force majeure</b> ou <b>faute de la victime</b> (Bertrand, 1997).'),
K('Parents','Les grands-parents répondent-ils du fait d’autrui ?','<b>Non</b>. Seulement de leur propre faute.'),
K('Parents','Que veut dire « solidairement » ?','La victime peut demander <b>toute</b> la réparation à un seul parent.'),
K('Commettant','Fondement ?','Article <b>1242, alinéa 5</b>.'),
K('Commettant','3 conditions ?','Lien de <b>préposition</b>, <b>faute</b> du préposé, <b>dans ses fonctions</b>.'),
K('Commettant','Qu’est-ce qu’un préposé ?','Celui qui agit sous l’<b>autorité</b> d’un autre, en général un salarié.'),
K('Commettant','Les 3 conditions de l’abus de fonction ?','<b>Sans autorisation</b>, but <b>étranger</b>, <b>hors</b> des fonctions.'),
K('Commettant','Que dit l’arrêt Costedoat (2000) ?','Le préposé qui reste dans sa mission <b>n’est pas responsable</b>.'),
K('Commettant','Que dit l’arrêt Cousin (2001) ?','L’<b>infraction intentionnelle</b> fait perdre l’immunité.'),
K('Général','Que dit l’arrêt Blieck (1991) ?','Il existe un <b>principe général</b> : la liste du Code n’est pas limitative.'),
K('Général','2 hypothèses du principe général ?','<b>Établissements</b> d’accueil et <b>associations sportives</b>.'),
K('Autres','Régime de l’instituteur ?','Faute <b>à prouver</b> ; l’<b>État</b> est poursuivi à sa place.'),
K('Autres','Régime de l’artisan pour son apprenti ?','Faute <b>présumée</b>, preuve contraire possible.')],
S:[
{name:'Partie 1',desc:'Les parents',q:[
Q('Les parents sont responsables si l’enfant a commis :',['une faute intentionnelle','une infraction pénale','un simple fait dommageable','un acte avec discernement'],2),
Q('Depuis la loi du 23 juin 2025, l’article 1242 n’exige plus :',['l’autorité parentale','la cohabitation','la minorité','un dommage'],1),
Q('Un enfant gardé par sa tante cause un dommage. Répondent du fait d’autrui :',['la tante seule','la tante et les parents','les parents','personne'],2),
Q('Les parents prouvent qu’ils ont bien éduqué l’enfant. Ils :',['sont exonérés','restent responsables','sont exonérés pour moitié','transfèrent la responsabilité à l’école'],1),
Q('« Solidairement » signifie que :',['chaque parent paie exactement la moitié','la victime peut tout demander à un seul','l’enfant paie avec ses parents','l’assurance paie toujours'],1),
Q('Un enfant de 17 ans cause un dommage. Les parents :',['ne répondent plus de lui après 16 ans','répondent de lui','répondent de lui s’il est scolarisé','répondent de lui s’il est fautif'],1)]},
{name:'Partie 2',desc:'Commettant et principe général',q:[
Q('Le commettant est en général :',['le salarié','l’employeur','la victime','l’assureur'],1),
Q('Un livreur pressé renverse un étalage pendant sa tournée. La victime agit contre :',['l’employeur','le livreur seul','les parents du livreur','personne'],0),
Q('L’abus de fonction suppose :',['une seule condition','deux conditions au choix','trois conditions réunies','l’accord du commettant'],2),
Q('Un vigile vole volontairement un client pendant son service. Il :',['bénéficie de l’immunité','perd son immunité','n’est pas un préposé','est protégé par l’arrêt Costedoat'],1,'Infraction intentionnelle : arrêt Cousin.'),
Q('L’arrêt Blieck concerne :',['un club de sport dont un joueur blesse un adversaire','un centre accueillant des personnes handicapées','des grands-parents','une école primaire'],1),
Q('Pour un instituteur, la victime doit prouver :',['sa faute','son contrat de travail','l’autorité parentale','rien de particulier'],0)]},
{name:'QCM final',desc:'Tout le chapitre',q:[
Q('Le fondement de la responsabilité des commettants est l’article 1242 :',['alinéa 1','alinéa 4','alinéa 5','alinéa 8'],2),
Q('Une grand-mère laisse son petit-fils jouer avec des allumettes. Elle peut répondre :',['du fait d’autrui','de son fait personnel','du fait des animaux','de rien, elle n’est pas parent'],1),
Q('Le préposé qui reste dans sa mission :',['est responsable avec le commettant','n’est pas responsable','paie la moitié','est responsable s’il est en CDI'],1),
Q('Les parents peuvent s’exonérer par :',['leur absence ce jour-là','la bonne éducation de l’enfant','la force majeure','le jeune âge de l’enfant'],2),
Q('Un club de football répond de son joueur si celui-ci :',['a blessé un adversaire dans un choc normal','a violé les règles du jeu','est mineur','est salarié du club seulement'],1),
Q('Des parents divorcés exercent ensemble l’autorité parentale. Sont responsables :',['celui chez qui l’enfant dort ce soir-là','le père seulement','les deux','aucun des deux'],2),
Q('Le lien de préposition est un rapport :',['d’amitié','d’autorité','de voisinage','de filiation'],1),
Q('La liste des responsables du fait d’autrui dans le Code civil est :',['limitative','non limitative depuis 1991','réservée aux parents seuls','abrogée depuis 2016'],1)]}]
}));

/* ================= Chapitre 7 ================= */
RJF.MK('respjur-7','Chapitre 7','Préjudice, causalité et exonération',()=>({id:'rj7',
sections:[
{id:'dommage',title:'Dommage et préjudice',html:`
${D('<mark class="k">Dommage</mark> : le <b>siège</b> de l’atteinte (« où j’ai mal »). <mark class="k">Préjudice</mark> : la <b>conséquence</b> que le droit accepte de réparer.')}
<p>Le dommage est <b>matériel</b> (atteinte à un bien) ou <b>corporel</b> (atteinte à une personne). Un même dommage peut causer plusieurs préjudices.</p>
${R('Réparation intégrale','Tout le préjudice, mais rien que le préjudice. Deux formes : <b>en nature</b> (remettre dans l’état d’avant) ou <b>par équivalent</b> (dommages et intérêts).')}`},
{id:'types',title:'Les préjudices réparables',html:`
${T(['<mark class="k">Patrimoniaux</mark> (évaluables en argent)','<mark class="k">Extrapatrimoniaux</mark> (moraux)'],[['<b>Dommage matériel</b> : bien détruit ou abîmé, intérêt financier atteint. On compte la <b>perte éprouvée</b> et le <b>gain manqué</b>','<b>Intégrité physique</b> : voir la liste ci-dessous'],['<b>Dommage corporel</b> : frais de santé, logement ou véhicule adapté, aide d’une tierce personne, perte de salaire, préjudice scolaire','<b>Intégrité morale</b> : honneur, vie privée. <b>Sentiments</b> : perte d’un proche, et même d’un animal']])}
<h3>Les préjudices extrapatrimoniaux corporels</h3>
${T(['Préjudice','Ce qu’il répare'],[['Déficit fonctionnel','Perte de qualité de vie, hospitalisation'],['Souffrances endurées (<i>pretium doloris</i>)','Douleur physique et morale'],['Esthétique','Cicatrice, apparence modifiée'],['<mark class="k">D’agrément</mark>','Ne plus pouvoir pratiquer un sport ou un loisir'],['Sexuel','Atteinte à la vie sexuelle ou à la procréation'],['<mark class="k">D’établissement</mark>','Ne plus pouvoir construire une vie de famille']])}
<p>Ces postes viennent de la <b>nomenclature Dintilhac</b>. Elle n’est pas obligatoire, mais la plupart des juges l’utilisent.</p>`},
{id:'caracteres',title:'Un préjudice certain, licite et personnel',html:`
${T(['Caractère','Sens'],[['<mark class="k">Certain</mark>','Prouvé, <b>actuel</b> ou <b>futur certain</b>. Pas hypothétique'],['<mark class="k">Licite</mark>','On ne répare pas la perte d’un gain illégal (travail non déclaré)'],['<mark class="k">Personnel</mark>','Subi par celui qui agit : victime <b>directe</b> ou victime <b>par ricochet</b> (un proche)']])}
${E('La perte de chance','Paul est blessé en allant à un concours. On ne sait pas s’il aurait réussi, mais il a perdu une <b>chance</b> réelle. Ce préjudice est certain. L’indemnité dépend de la <b>probabilité</b> de réussite et reste inférieure au gain espéré.')}
${P('Victime par ricochet','Elle peut demander les frais d’obsèques, les pertes de revenus ou le préjudice d’affection. Si l’indemnité de la victime directe est réduite, la sienne l’est aussi.')}`},
{id:'causalite',title:'Le lien de causalité',html:`
<p>Il faut un lien <b>direct</b> entre le fait générateur et le dommage.</p>
${T(['Théorie','Idée'],[['<mark class="k">Équivalence des conditions</mark>','Tout événement <b>sans lequel</b> le dommage n’aurait pas eu lieu est une cause'],['<mark class="k">Causalité adéquate</mark>','Seul l’événement qui devait <b>normalement</b> produire le dommage est une cause']])}
<p>Les juges sont pragmatiques : ils utilisent l’une ou l’autre selon l’affaire.</p>
<p><b>Preuve</b> : à la charge de la <b>victime</b>, <b>par tous moyens</b>, car c’est un fait juridique (témoins, expertise, certificat médical).</p>`},
{id:'exo',title:'L’exonération',html:`
<p>Les conditions sont réunies, mais le responsable invoque un <b>fait extérieur</b>.</p>
${D('<mark class="k">Force majeure</mark> : événement <b>extérieur</b>, <b>imprévisible</b> et <b>irrésistible</b>. Les trois caractères sont nécessaires.')}
${T(['Cause','Avec force majeure','Sans force majeure'],[['Événement naturel ou anonyme','Exonération <b>totale</b>','<b>Aucune</b> exonération'],['Fait d’un tiers','Exonération <b>totale</b>','<b>Aucune</b> envers la victime. Coauteurs tenus <i>in solidum</i>, puis <b>action récursoire</b> entre eux'],['Fait de la victime','Exonération <b>totale</b>','<b>Partielle</b> si elle a commis une <b>faute</b>. Aucune si son fait n’est pas fautif']])}
${X('Le fait d’un tiers','Sans force majeure, la victime est payée <b>en entier</b> par celui qu’elle choisit. C’est ensuite à lui de réclamer sa part à l’autre auteur.')}`},
{id:'jurisprudence',title:'Causalité : les affaires à connaître',html:`
${T(['Affaire','Ce qu’elle montre'],[['<b>La petite voleuse</b> (Cass. 2<sup>e</sup> civ., 20 juin 1985) : une enfant surprise dans un magasin, puis retenue, se jette par la fenêtre','Pas de lien direct entre le vol et la mort : <b>causalité adéquate</b>'],['<b>Le cheval et le bagage</b> (Cass. 2<sup>e</sup> civ., 24 mai 1971)','Chaque événement nécessaire compte : <b>équivalence des conditions</b>'],['<b>Accident puis erreur médicale</b>','L’auteur de l’accident répond aussi de l’aggravation : sans lui, pas d’opération'],['<b>Vaccins et maladies</b>','Sans preuve scientifique, le juge accepte des indices <b>graves, précis et concordants</b>']])}
<p>Une troisième théorie existe : l’<mark class="k">empreinte continue du mal</mark>. On suit la chaîne des défauts, sans rupture, du dommage jusqu’à la faute.</p>
${E('Les chasseurs','Deux chasseurs tirent en même temps. Un seul plomb blesse la victime, mais on ignore lequel. Les juges peuvent les condamner <b><i>in solidum</i></b> : la victime n’a pas à supporter le doute.')}`},
{id:'limites',title:'Qui peut agir, et pour quoi ?',html:`
<ul><li>Une <b>concubine</b> peut demander réparation du décès de son compagnon (Ch. mixte, 27 février 1970).</li><li>Un syndicat ou une association agréée peut défendre un <b>intérêt collectif</b>.</li><li>On ne peut pas obtenir réparation <b>deux fois</b> pour le même préjudice.</li><li>Les <b>dommages punitifs</b> n’existent pas : on répare, on ne punit pas.</li></ul>
${P('L’affaire Perruche (Ass. plén., 17 novembre 2000)','Un enfant né handicapé après une erreur de diagnostic avait été indemnisé. La loi du <b>4 mars 2002</b> a mis fin à cette solution : nul ne peut se plaindre du seul fait de sa naissance.')}`}],
diagrams:G('La chaîne de la responsabilité','Le dommage est l’atteinte, le préjudice sa conséquence.',FL([['Fait générateur','personnel, choses, autrui'],['Causalité','directe'],['Dommage','matériel ou corporel'],['Préjudice','patrimonial ou non'],['Réparation','intégrale','acc']]))+
G('Quel effet pour le fait extérieur ?','Cherche d’abord la force majeure.',N('Fait extérieur','',[N('Force majeure','extérieur, imprévisible, irrésistible',[N('Exonération totale','0 € de réparation',null,'acc')]),N('Pas de force majeure','',[N('Nature ou tiers','aucune exonération'),N('Faute de la victime','réparation réduite',null,'acc')])],'dark')),
extraTabs:[RJF.FRM('exo','Simulateur d’exonération','Entre le montant du préjudice et la situation. Le partage en pourcentage est décidé par le juge : il sert ici d’exemple.',[['Tornade imprévisible',{m:'20000',c:'n',f:'o',p:'0'}],['Deux coauteurs',{m:'20000',c:'t',f:'n',p:'40'}],['Victime imprudente',{m:'20000',c:'v',f:'n',p:'25'}],['Vent prévisible',{m:'3000',c:'n',f:'n',p:'0'}]],[['m','Préjudice total (€)'],['c','Cause extérieure',[['n','Événement naturel ou anonyme'],['t','Fait d’un tiers'],['v','Faute de la victime']]],['f','Extérieure, imprévisible et irrésistible ?',[['o','Oui : force majeure'],['n','Non']]],['p','Part du tiers ou de la victime (%)']],s=>{const m=RJF.nb(s.m),p=RJF.nb(s.p||0),e=RJF.eur;if(!(m>=0)||!(p>=0&&p<=100))return '<p>Entre un montant positif et une part entre 0 et 100.</p>';const o=(t,h)=>'<div class="out"><b>'+t+'</b><p>'+h+'</p></div>';if(s.f==='o')return o('Exonération totale : 0 €','La force majeure est considérée comme la seule cause du dommage. Le défendeur ne paie rien.');if(s.c==='n')return o('Aucune exonération : '+e(m),'Un événement naturel sans force majeure ne réduit pas la réparation.');if(s.c==='t')return o('La victime peut réclamer '+e(m)+' au défendeur','Obligation <i>in solidum</i>. Il se retourne ensuite contre le tiers pour '+e(m*p/100)+' (action récursoire) et garde '+e(m*(1-p/100))+' à sa charge.');return o('Exonération partielle : la victime reçoit '+e(m*(1-p/100)),'Sa faute réduit la réparation de '+e(m*p/100)+'.')}),
TRI([{title:'Patrimonial ou extrapatrimonial ?',cats:['Patrimonial','Extrapatrimonial'],items:[{t:'Frais d’hôpital',c:0},{t:'Cicatrice au visage',c:1},{t:'Salaire perdu',c:0},{t:'Douleur physique',c:1},{t:'Voiture détruite',c:0},{t:'Ne plus pouvoir jouer du piano',c:1},{t:'Atteinte à la vie privée',c:1}]},
{title:'Quel caractère manque ?',cats:['Certain','Licite','Personnel'],items:[{t:'« J’aurais peut-être gagné au loto un jour »',c:0},{t:'Perte d’un salaire au noir',c:1},{t:'Demander réparation pour un inconnu',c:2}]}]),
APPTAB('Questions du cours et des sujets d’entraînement, reformulées.',`
<h3 class="ex-h">1. Paul rate son concours</h3><p>Blessé dans un accident, Paul ne peut pas passer un concours. Que peut-il demander ?</p>
${SOL('Corrigé proposé','Une <b>perte de chance</b> de réussir : préjudice certain, licite et personnel. Réparation <b>par équivalent</b> (dommages et intérêts), calculée selon ses chances de réussite. Il est la victime <b>directe</b>.')}
<h3 class="ex-h">2. Qualifie les préjudices de Julie</h3><p>Julie reçoit un morceau de toit : maux de tête, grande cicatrice au front, deux semaines sans salaire, plus de tennis.</p>
${SOL('Corrigé proposé','Dommage <b>corporel</b>. Patrimonial : <b>frais de santé</b> et <b>perte de salaire</b>. Extrapatrimonial : <b>souffrances endurées</b>, préjudice <b>esthétique</b> (cicatrice), préjudice <b>d’agrément</b> (tennis).')}
<h3 class="ex-h">3. Les caractères de la force majeure</h3>
${SOL('Réponse','<b>Extériorité</b>, <b>imprévisibilité</b>, <b>irrésistibilité</b>. Ils sont cumulatifs.')}
<h3 class="ex-h">4. Le jogging et le chirurgien</h3><p>Un cycliste imprudent renverse une joggeuse. À l’hôpital, une erreur médicale aggrave sa blessure. Contre qui peut-elle agir ?</p>
${SOL('Corrigé proposé','Avec l’<b>équivalence des conditions</b>, sans l’accident il n’y aurait pas eu d’opération : le cycliste et le responsable médical ont tous deux contribué au dommage final. Ils sont tenus <b><i>in solidum</i></b>. La victime demande la totalité à l’un d’eux, qui exerce ensuite une <b>action récursoire</b>.')}
<h3 class="ex-h">5. Le passager à la mer</h3><p>Un bateau vire brusquement. Un passager tombe sur un autre, qui passe par-dessus bord. Quelle est la cause du dommage ? Et si le bateau évitait un iceberg ?</p>
${SOL('Corrigé proposé','<b>Équivalence</b> : le virage, la chute du passager et l’iceberg sont tous des causes. <b>Causalité adéquate</b> : on retient ce qui rendait la chute probable, donc surtout le virage brusque. L’iceberg n’exonère totalement que s’il est <b>extérieur, imprévisible et irrésistible</b> ; dans une zone connue pour ses glaces, il est prévisible.')}`)],
flashcards:[
K('Dommage','Différence entre dommage et préjudice ?','Dommage : le <b>siège</b> de l’atteinte. Préjudice : sa <b>conséquence</b> réparable.'),
K('Dommage','Les 2 types de dommage ?','<b>Matériel</b> et <b>corporel</b>.'),
K('Réparation','Principe de la réparation ?','La réparation <b>intégrale</b>.'),
K('Réparation','2 formes de réparation ?','<b>En nature</b> et <b>par équivalent</b>.'),
K('Préjudices','Qu’est-ce qu’un préjudice patrimonial ?','Un préjudice <b>évaluable en argent</b>.'),
K('Préjudices','Préjudice d’agrément ?','Ne plus pouvoir pratiquer un <b>sport ou un loisir</b>.'),
K('Préjudices','Préjudice d’établissement ?','Perdre la possibilité d’un <b>projet de vie familiale</b>.'),
K('Préjudices','Pretium doloris ?','Les <b>souffrances endurées</b>.'),
K('Caractères','3 caractères du préjudice réparable ?','<b>Certain, licite, personnel</b>.'),
K('Caractères','Qu’est-ce qu’une perte de chance ?','La disparition d’une <b>possibilité réelle</b> d’un événement favorable.'),
K('Caractères','Victime par ricochet ?','Un <b>proche</b> qui subit un préjudice à cause du dommage de la victime directe.'),
K('Causalité','2 théories de la causalité ?','<b>Équivalence des conditions</b> et <b>causalité adéquate</b>.'),
K('Causalité','Comment prouver le lien de causalité ?','<b>Par tous moyens</b>, par la victime.'),
K('Exonération','3 caractères de la force majeure ?','<b>Extérieure, imprévisible, irrésistible</b>.'),
K('Exonération','Effet de la faute de la victime sans force majeure ?','Exonération <b>partielle</b>.'),
K('Exonération','Un tiers a participé au dommage, sans force majeure ?','Pas d’exonération : <b><i>in solidum</i></b>, puis action récursoire.'),
K('Causalité','Et si la preuve scientifique manque ?','Des présomptions <b>graves, précises et concordantes</b> suffisent.'),
K('Causalité','Deux chasseurs, un seul plomb inconnu ?','Condamnation possible <b><i>in solidum</i></b>.'),
K('Réparation','Les dommages punitifs existent-ils en France ?','<b>Non</b> : on répare le préjudice, rien de plus.')],
S:[
{name:'Partie 1',desc:'Préjudices',q:[
Q('Une cicatrice au visage est un préjudice :',['patrimonial','esthétique','d’agrément','d’établissement'],1),
Q('Une perte de salaire après un accident est un préjudice :',['patrimonial, né d’un dommage corporel','patrimonial, né d’un dommage matériel','extrapatrimonial, né d’un dommage corporel','moral, donc non réparable'],0),
Q('Un pianiste ne peut plus jouer pour son plaisir. C’est un préjudice :',['d’établissement','d’agrément','esthétique','matériel'],1),
Q('La perte d’un revenu non déclaré n’est pas réparée, car elle n’est pas :',['certaine','personnelle','licite','directe'],2),
Q('L’indemnité pour perte de chance est :',['toujours égale au gain espéré','fonction de la probabilité','toujours nulle','fixée par la loi'],1),
Q('La fille d’une victime décédée est une victime :',['directe','par ricochet','anonyme','contractuelle'],1)]},
{name:'Partie 2',desc:'Causalité et exonération',q:[
Q('« Sans cet événement, pas de dommage » résume :',['la théorie de la causalité adéquate','l’équivalence des conditions','la force majeure','la réparation intégrale'],1),
Q('Le lien de causalité se prouve :',['par écrit seulement','par acte notarié','par tous moyens','par serment'],2),
Q('Lequel n’est pas un caractère de la force majeure ?',['Extérieure','Imprévisible','Irrésistible','Volontaire'],3),
Q('Une tempête annoncée depuis trois jours fait tomber une enseigne. Le gardien :',['est exonéré totalement','n’est pas exonéré','est exonéré pour moitié','se retourne contre la météo'],1,'Elle était prévisible.'),
Q('Un tiers a contribué au dommage, sans force majeure. La victime peut demander au défendeur :',['la moitié','rien','la totalité','sa part seulement'],2),
Q('La victime a commis une faute, sans force majeure. La réparation est :',['supprimée','réduite','inchangée','doublée'],1)]},
{name:'QCM final',desc:'Tout le chapitre',q:[
Q('Le préjudice sexuel est :',['patrimonial, né d’un dommage corporel','extrapatrimonial, né d’un dommage corporel','patrimonial, né d’un dommage matériel','extrapatrimonial, né d’un dommage matériel'],1),
Q('Une voiture repeinte par un enfant est un dommage :',['corporel','moral','matériel','d’agrément'],2),
Q('Le gain manqué est :',['un profit que la victime n’a pas pu réaliser','une dépense que la victime a déjà dû payer','un préjudice moral','une peine d’amende'],0),
Q('La nomenclature Dintilhac est :',['une loi obligatoire pour le juge','une liste utilisée en pratique','un arrêt de 1941','un barème pénal'],1),
Q('Remettre la chose en état est une réparation :',['par équivalent','en nature','par ricochet','récursoire'],1),
Q('Le fait non fautif de la victime, sans force majeure :',['exonère totalement','exonère partiellement','n’exonère pas','annule le procès'],2),
Q('L’action récursoire permet à un coauteur :',['de se retourner contre l’autre','de faire appel','de poursuivre la victime','d’éviter de payer la victime'],0),
Q('Le dommage est :',['la conséquence juridique réparée','le siège de l’atteinte','la somme versée','la faute de l’auteur'],1)]}]
}));
}
{
const {K,Q,T,R,X,P,E,D,N,G,FL,CP}=RJF;
/* ================= Chapitre 8 ================= */
RJF.MK('respjur-8','Chapitre 8','Le contrat : définition et classification',()=>({id:'rj8',
sections:[
{id:'def',title:'Qu’est-ce qu’un contrat ?',html:`
${D('« Le contrat est un accord de volontés entre deux ou plusieurs personnes destiné à créer, modifier, transmettre ou éteindre des obligations. »','Article 1101 du Code civil')}
<p>Une <mark class="k">obligation</mark> est un lien de droit. Le <b>débiteur</b> doit une prestation, le <b>créancier</b> peut l’exiger. Vue du créancier, elle s’appelle une <b>créance</b> ; vue du débiteur, une <b>dette</b>.</p>
<h3>Ne pas confondre les actes juridiques</h3>
${T(['Acte','Combien de volontés ?','Exemple'],[['<b>Unilatéral</b>','Une seule','Testament, reconnaissance d’un enfant'],['<b>Bilatéral</b> ou contrat','Au moins deux, avec des intérêts différents','Vente, bail'],['<b>Collectif</b>','Plusieurs, avec un but commun','Vote d’une assemblée de copropriétaires']])}
${X('Contrat unilatéral ≠ acte unilatéral','Un <b>acte</b> unilatéral naît d’une seule volonté (testament). Un <b>contrat</b> unilatéral naît de deux volontés, mais n’oblige qu’une seule partie (donation acceptée).')}`},
{id:'principes',title:'Les grands principes du contrat',html:`
${T(['Principe','Sens','Article'],[['<mark class="k">Liberté contractuelle</mark>','Choisir de contracter ou non, avec qui, sur quoi et sous quelle forme, dans les limites de la loi et de l’ordre public','1102'],['<mark class="k">Force obligatoire</mark>','Le contrat « tient lieu de loi » à ceux qui l’ont fait. On ne le modifie que d’un commun accord','1103 et 1193'],['<mark class="k">Bonne foi</mark>','Pendant la négociation, la formation et l’exécution. Règle d’ordre public','1104'],['<mark class="k">Effet relatif</mark>','Le contrat n’oblige que les parties, pas les tiers','1199'],['<mark class="k">Consensualisme</mark>','L’accord suffit en principe, sans écrit','1172']])}
${P('Et les tiers ?','Ils ne sont ni créanciers ni débiteurs, mais ils doivent <b>respecter</b> la situation créée par le contrat (<b>opposabilité</b>, art. 1200). Exception à l’effet relatif : la <mark class="k">stipulation pour autrui</mark>, comme une assurance-vie au profit d’un proche.')}`},
{id:'classes',title:'Les neuf classements à connaître',html:`
<p>Pour qualifier un contrat, passe chaque ligne en revue.</p>
${T(['Question','Si oui…','Sinon…'],[
['La loi prévoit-elle un régime propre ?','<mark class="k">Nommé</mark> : vente, bail, prêt','<mark class="k">Innommé</mark> : contrat inventé par les parties'],
['Les obligations sont-elles réciproques ? (1106)','<mark class="k">Synallagmatique</mark> : vente, bail, travail','<mark class="k">Unilatéral</mark> : donation, prêt entre particuliers'],
['Chacun reçoit-il un avantage en échange ? (1107)','À titre <mark class="k">onéreux</mark> : vente','À titre <mark class="k">gratuit</mark> : donation'],
['Les prestations sont-elles connues dès le départ ? (1108)','<mark class="k">Commutatif</mark> : vente classique','<mark class="k">Aléatoire</mark> : viager, assurance, pari'],
['L’accord suffit-il ? (1109)','<mark class="k">Consensuel</mark> : vente','<mark class="k">Solennel</mark> (forme imposée) ou <mark class="k">réel</mark> (remise de la chose)'],
['Les clauses sont-elles négociables ? (1110)','De <mark class="k">gré à gré</mark>','D’<mark class="k">adhésion</mark> : clauses non négociables, fixées à l’avance par une partie'],
['Fixe-t-il les règles de contrats futurs ? (1111)','<mark class="k">Contrat-cadre</mark>','<mark class="k">Contrat d’application</mark> : il exécute le cadre'],
['L’exécution tient-elle en une prestation unique ? (1111-1)','<mark class="k">Instantanée</mark> : achat d’un livre','<mark class="k">Successive</mark> : bail, abonnement'],
['La personne est-elle déterminante ?','<mark class="k"><i>Intuitu personae</i></mark> : portrait commandé à un peintre','La personne importe peu : achat en magasin']])}
${X('Correction du support','Le cours commun inverse les définitions du contrat de gré à gré et du contrat d’adhésion. Retiens l’article 1110 : <b>gré à gré = négociable</b>, <b>adhésion = non négociable</b>.')}`},
{id:'forme',title:'Consensuel, solennel ou réel',html:`
${T(['Type','Condition de formation','Exemples'],[['<b>Consensuel</b> (principe)','L’échange des consentements','Vente, bail'],['<b>Solennel</b>','L’accord <b>et</b> une forme imposée, sinon le contrat est nul','Donation, contrat de mariage, hypothèque (devant notaire)'],['<b>Réel</b>','L’accord <b>et</b> la remise de la chose','Prêt entre particuliers, dépôt']])}
${P('Nuance : la vente d’une maison','Une fiche du cours la cite comme contrat solennel. En principe, la vente est <b>consensuelle</b>, même pour un immeuble (art. 1583). L’acte notarié sert à la <b>publier</b>, donc à la rendre opposable aux tiers.')}
${P('Preuve','L’écrit n’est pas toujours nécessaire pour former un contrat, mais il est utile pour le <b>prouver</b>. Au-delà de 1 500 €, un écrit est en principe exigé entre particuliers (art. 1359). Un contrat synallagmatique sous seing privé se fait en <b>plusieurs originaux</b> ; une reconnaissance de dette porte la somme en <b>chiffres et en lettres</b>.')}`},
{id:'valide',title:'Les trois conditions de validité',html:`
${D('« Sont nécessaires à la validité d’un contrat : le consentement des parties ; leur capacité de contracter ; un contenu licite et certain. »','Article 1128 du Code civil')}
<h3>La capacité</h3>
<p>Toute personne physique peut contracter, <b>sauf</b> les <mark class="k">mineurs non émancipés</mark> et les <mark class="k">majeurs protégés</mark> (art. 1146). Ils peuvent quand même accomplir les <mark class="k">actes courants</mark> autorisés par la loi ou l’usage, à des conditions normales (art. 1148) : acheter une baguette ou un ticket de bus.</p>
<p>Une société n’existe juridiquement qu’à partir de son <b>immatriculation</b>.</p>
<h3>Le contenu</h3>
${T(['Le contenu doit être…','Contre-exemple'],[['<b>Licite</b>, conforme à l’ordre public (art. 1162)','Vente d’un organe, contrat de mère porteuse'],['<b>Possible</b> (art. 1163)','Voyage sur Pluton la semaine prochaine'],['<b>Déterminé ou déterminable</b> (art. 1163)','« Je te vends un truc »'],['Avec une <b>vraie contrepartie</b>, si le contrat est onéreux (art. 1169)','Loyer dérisoire, prix symbolique']])}
<p>Un <b>déséquilibre</b> entre les prestations ne suffit pas à annuler (art. 1168). La <mark class="k">lésion</mark> n’est sanctionnée que dans des cas précis : par exemple, immeuble vendu avec une perte de plus de <b>7/12</b> de sa valeur (art. 1674).</p>`},
{id:'clauses',title:'Clauses interdites, condition et terme',html:`
<h3>Deux clauses réputées non écrites</h3>
<ul><li>La clause qui <b>vide de son sens l’obligation essentielle</b> (art. 1170). Origine : l’arrêt <mark class="k">Chronopost</mark> (Com., 22 octobre 1996), sur un transporteur « rapide » qui limitait sa responsabilité en cas de retard.</li><li>Dans un contrat d’<b>adhésion</b>, la clause non négociable qui crée un <mark class="k">déséquilibre significatif</mark> (art. 1171).</li></ul>
${P('Correction','Un support date l’arrêt Chronopost du 22 décembre 1996. La bonne date est le <b>22 octobre 1996</b>.')}
<h3>Condition ou terme ?</h3>
${T(['','<mark class="k">Condition</mark> : événement futur <b>incertain</b>','<mark class="k">Terme</mark> : événement futur <b>certain</b>'],[['Suspensif','Achat d’un logement <b>si</b> le prêt est accordé','Bail qui commence le 1<sup>er</sup> mai'],['Qui met fin','Condition résolutoire : contrat annulé <b>si</b> le diplôme n’est pas obtenu','Terme extinctif : fin d’un CDD']])}
<p>Une condition suspensive qui dépend de la <b>seule volonté du débiteur</b> (« si je veux ») est nulle : elle est <mark class="k">potestative</mark> (art. 1304-2).</p>`}],
diagrams:G('Les trois conditions de validité','Une seule manque : le contrat peut être annulé.',N('Contrat valide','art. 1128',[N('Consentement','réel et non vicié',[N('Chap. 9','offre + acceptation'),N('Chap. 10','erreur, dol, violence')],'acc'),N('Capacité','ni mineur, ni majeur protégé',null,'acc'),N('Contenu','licite et certain',null,'acc')],'dark'))+
G('Deux exemples complètement qualifiés','Compare chaque ligne.',T(['','Achat d’un livre en magasin','Donation d’un bijou devant notaire'],[['Nommé ?','Oui (vente)','Oui'],['Obligations','Synallagmatique','Unilatéral'],['Avantage','Onéreux, commutatif','Gratuit'],['Forme','Consensuel','Solennel'],['Exécution','Instantanée','Instantanée']])),
extraTabs:[RJF.QLF('contrat','Qualifier un contrat','Choisis un contrat, coche <b>toutes</b> les qualifications qui conviennent, puis vérifie.',['Nommé','Innommé','Synallagmatique','Unilatéral','Onéreux','Gratuit','Commutatif','Aléatoire','Consensuel','Solennel','Réel','Instantané','Successif'],[
['Vente d’un vélo','Zoé vend son vélo 80 € à Karim. Ils se mettent d’accord à l’oral.',[0,2,4,6,8,11],'La vente est prévue par la loi. Zoé doit le vélo, Karim doit le prix. L’accord suffit.'],
['Donation','Une grand-mère donne un tableau à sa petite-fille devant notaire.',[0,3,5,9,11],'Une seule partie s’oblige, sans contrepartie. La forme notariée est imposée.'],
['Vente en viager','Marcel vend sa maison contre une rente versée jusqu’à sa mort.',[0,2,4,7,8,12],'La durée des versements dépend d’un événement incertain. La rente s’exécute dans le temps.'],
['Prêt entre amis','Inès prête 200 € à Tom, sans intérêt. Il remboursera en dix mensualités.',[0,3,5,10,12],'Le contrat se forme à la remise de l’argent. Ensuite, seul Tom a une obligation : rembourser. Le cours le classe dans l’exécution successive.'],
['Bail','Lina loue un studio 600 € par mois.',[0,2,4,6,8,12],'Logement contre loyer, mois après mois. Pour une résidence principale, la loi impose aussi un écrit, qui protège le locataire.']]),
TRI([{title:'Condition ou terme ?',cats:['Condition','Terme'],items:[{t:'Si la banque accorde le prêt',c:0},{t:'À partir du 1er septembre',c:1},{t:'Au décès du vendeur',c:1,w:'La date est inconnue, mais l’événement est certain.'},{t:'Si j’obtiens mon diplôme',c:0},{t:'Jusqu’au 30 juin',c:1}]},
{title:'Quelle condition de validité manque ?',cats:['Consentement','Capacité','Contenu'],items:[{t:'Vente d’un rein',c:2},{t:'Un enfant de 12 ans achète une moto',c:1},{t:'Une signature obtenue sous la menace',c:0},{t:'Vente d’une voiture à 1 €, sans intention de donner',c:2,w:'La contrepartie est dérisoire.'}]}]),
APPTAB('Exercices du cours, reformulés. Corrigés proposés.',`
<h3 class="ex-h">1. Victor et son téléphone</h3><p>Victor, 16 ans, achète seul un téléphone à 1 500 € dans un magasin. La vente est-elle valable ? Que conseiller au magasin ?</p>
${SOL('Corrigé proposé',CP('Un mineur peut-il acheter seul un téléphone de 1 500 € ?','Un contrat valide exige un consentement, la <b>capacité</b> et un contenu licite et certain (art. 1128). Le mineur non émancipé est incapable (art. 1146), sauf pour un <b>acte courant</b> à des conditions normales (art. 1148).','Le consentement et le contenu ne posent pas de problème. Rien n’indique que Victor est émancipé. Un téléphone est un achat fréquent, mais 1 500 € est une somme élevée pour un adolescent : le juge peut refuser d’y voir un acte courant.','La vente risque la <b>nullité relative</b>, à la demande de Victor ou de ses parents. Le magasin devrait demander l’<b>accord d’un parent</b>.'))}
<h3 class="ex-h">2. Qualifie la vente d’un livre</h3>
${SOL('Corrigé proposé','Nommé, synallagmatique, à titre onéreux, commutatif, consensuel, à exécution instantanée. En magasin, le prix n’est pas négocié : souvent d’adhésion.')}
<h3 class="ex-h">3. Le transport « en 24 heures »</h3><p>Un transporteur vend une livraison garantie en 24 heures. Une clause écarte toute responsabilité en cas de retard. Est-elle valable ?</p>
${SOL('Corrigé proposé','La rapidité est l’<b>obligation essentielle</b>. La clause la vide de son sens : elle est <b>réputée non écrite</b> (art. 1170, arrêt Chronopost). Le reste du contrat demeure.')}`)],
flashcards:[
K('Bases','Définition du contrat ?','Un <b>accord de volontés</b> destiné à créer, modifier, transmettre ou éteindre des <b>obligations</b> (art. 1101).'),
K('Bases','Débiteur ou créancier ?','Le <b>débiteur</b> doit, le <b>créancier</b> peut exiger.'),
K('Principes','Que dit l’article 1103 ?','Le contrat a <b>force obligatoire</b> entre les parties.'),
K('Principes','Que dit l’article 1104 ?','Le contrat se négocie, se forme et s’exécute de <b>bonne foi</b>.'),
K('Principes','Qu’est-ce que l’effet relatif ?','Le contrat n’oblige <b>que les parties</b>.'),
K('Classes','Synallagmatique ou unilatéral ?','Obligations <b>réciproques</b>, ou d’un <b>seul côté</b>.'),
K('Classes','Commutatif ou aléatoire ?','Prestations <b>connues</b> dès le départ, ou qui dépendent d’un <b>événement incertain</b>.'),
K('Classes','Gré à gré ou adhésion ?','Clauses <b>négociables</b>, ou <b>non négociables</b> et fixées par une partie.'),
K('Classes','Consensuel, solennel, réel ?','Accord seul ; accord + <b>forme</b> ; accord + <b>remise de la chose</b>.'),
K('Classes','Qualifie une donation.','Nommée, unilatérale, à titre <b>gratuit</b>, <b>solennelle</b>.'),
K('Classes','Contrat unilatéral ou acte unilatéral ?','Contrat : <b>2 volontés</b>, 1 obligé. Acte : <b>1 volonté</b>.'),
K('Validité','Les 3 conditions de validité ?','<b>Consentement</b>, <b>capacité</b>, <b>contenu licite et certain</b> (art. 1128).'),
K('Validité','Qui est incapable de contracter ?','Le <b>mineur non émancipé</b> et le <b>majeur protégé</b>.'),
K('Validité','Que peut faire un mineur seul ?','Les <b>actes courants</b>, à des conditions normales.'),
K('Clauses','Que juge l’arrêt Chronopost ?','La clause qui vide l’<b>obligation essentielle</b> est écartée.'),
K('Clauses','Condition ou terme ?','Condition : futur <b>incertain</b>. Terme : futur <b>certain</b>.')],
S:[
{name:'Partie 1',desc:'Définition et classification',q:[
Q('Le contrat est avant tout :',['un document signé','un accord de volontés','un acte devant notaire','une promesse faite à soi-même'],1),
Q('Le bail est un contrat :',['unilatéral et à titre gratuit','synallagmatique et successif','aléatoire et solennel','réel et instantané'],1),
Q('L’assurance incendie est un contrat :',['commutatif','gratuit','aléatoire','innommé'],2),
Q('Un contrat dont une partie impose les clauses non négociables est :',['un contrat de gré à gré','un contrat-cadre','un contrat réel','un contrat d’adhésion'],3),
Q('Un testament est :',['un acte unilatéral','un contrat unilatéral','un contrat aléatoire','un acte collectif'],0),
Q('La donation devant notaire est un contrat :',['consensuel','solennel','réel','aléatoire'],1)]},
{name:'Partie 2',desc:'Principes et validité',q:[
Q('La force obligatoire signifie que :',['le juge peut toujours réécrire le contrat','les tiers doivent exécuter le contrat','les parties doivent respecter le contrat','le contrat doit être écrit'],2),
Q('Laquelle n’est pas une condition de validité de l’article 1128 ?',['Le consentement','La capacité','Un contenu licite et certain','Un écrit signé'],3),
Q('Un enfant de 10 ans achète un pain au chocolat. Le contrat est :',['nul, car il est mineur','valable : acte courant','valable s’il a un écrit','valable si le boulanger est majeur'],1),
Q('« Je te vends ma moto si j’en ai envie » contient une condition :',['potestative','extinctive','certaine','solennelle'],0),
Q('La fin d’un CDD au 30 juin est :',['une condition suspensive','une condition résolutoire','un terme extinctif','un terme suspensif'],2),
Q('Un prix simplement trop élevé :',['annule toujours le contrat','ne suffit pas à annuler le contrat','rend la vente gratuite','est une clause abusive par nature'],1)]},
{name:'QCM final',desc:'Tout le chapitre',q:[
Q('La vente est en principe :',['consensuelle','solennelle','réelle','gratuite'],0),
Q('Le prêt d’argent entre particuliers se forme :',['par le seul accord des parties','par la signature du notaire','par la remise de l’argent','par le remboursement'],2),
Q('Le bénéficiaire d’une assurance-vie peut demander l’exécution grâce à :',['l’effet relatif','la stipulation pour autrui','la condition potestative','la lésion'],1),
Q('Une clause réputée non écrite :',['annule tout le contrat','est supprimée, le reste demeure','doit être réécrite à la main','est valable entre professionnels'],1),
Q('Le contrat-cadre sert à :',['régler à l’amiable un litige déjà né','remplacer un contrat annulé','protéger un mineur','fixer les règles de contrats futurs'],3),
Q('Une société peut contracter à partir de :',['la première réunion des associés','l’idée du projet','son immatriculation','son premier bénéfice'],2),
Q('« Voyage sur Pluton dans une semaine » : le contenu est :',['illicite','impossible','indéterminé','aléatoire'],1),
Q('Le contrat unilatéral suppose :',['deux volontés et un seul obligé','une seule volonté et un seul obligé','deux obligés','aucune obligation'],0)]}]
}));

/* ================= Chapitre 9 ================= */
RJF.MK('respjur-9','Chapitre 9','La formation du contrat',()=>({id:'rj9',
sections:[
{id:'nego',title:'Les pourparlers',html:`
${D('<mark class="k">Pourparlers</mark> : période de négociation. Chacun est <b>libre</b> de commencer, de continuer et d’arrêter, mais il doit rester de <b>bonne foi</b>.','Article 1112 du Code civil')}
${T(['Question','Réponse'],[['Rompre est-il une faute ?','Non en principe. Oui si la rupture est <b>abusive</b> : brutale, tardive, ou négociation menée sans vraie intention de conclure'],['Quelle responsabilité ?','<b>Extracontractuelle</b> (art. 1240) : le contrat n’existe pas encore'],['Que répare-t-on ?','Les <b>frais</b> engagés'],['Que ne répare-t-on pas ?','Les <b>bénéfices attendus</b> du contrat, ni la <b>perte de chance</b> de les obtenir']])}
<p>La solution vient de l’arrêt <mark class="k">Manoukian</mark> (Com., 26 novembre 2003), repris par l’article 1112.</p>
<h3>Deux devoirs pendant la négociation</h3>
<ul><li><mark class="k">Informer</mark> (art. 1112-1) : donner l’information <b>déterminante</b> que l’autre ignore légitimement. Ce devoir ne porte <b>pas</b> sur l’estimation de la <b>valeur</b>.</li><li><mark class="k">Garder le secret</mark> (art. 1112-2) : ne pas utiliser ni révéler une information confidentielle.</li></ul>
${P('Petite erreur d’un support','Un support cite « l’article 112 » pour les pourparlers. Il s’agit de l’article <b>1112</b>.')}`},
{id:'avant',title:'Les avant-contrats',html:`
${T(['Avant-contrat','Engagement','Si on ne le respecte pas'],[['<mark class="k">Pacte de préférence</mark> (art. 1123)','Proposer le contrat <b>en priorité</b> au bénéficiaire, <b>si</b> on décide de contracter','Dommages et intérêts. En plus, <b>nullité</b> ou <b>substitution</b> si le tiers connaissait le pacte <b>et</b> l’intention du bénéficiaire d’en profiter'],['<mark class="k">Promesse unilatérale</mark> (art. 1124)','Le promettant a <b>déjà consenti</b>. Le bénéficiaire peut lever l’<b>option</b>','Se rétracter n’empêche <b>pas</b> le contrat. Le contrat conclu avec un tiers qui savait est <b>nul</b>'],['<mark class="k">Promesse synallagmatique</mark>','<b>Les deux</b> s’engagent','Elle vaut vente s’il y a accord sur la chose et le prix (art. 1589)']])}
${X('Préférence ou promesse ?','Dans le pacte de préférence, rien n’oblige à vendre. Dans la promesse unilatérale, le vendeur a déjà dit oui.')}
<p>Le tiers peut demander au bénéficiaire s’il existe un pacte et s’il veut en profiter : c’est l’<b>action interrogatoire</b>.</p>`},
{id:'offre',title:'L’offre',html:`
${D('<mark class="k">Offre</mark> : proposition <b>précise</b> (les éléments essentiels du contrat) et <b>ferme</b> (volonté d’être lié en cas d’acceptation).','Article 1114 du Code civil')}
<p>Sinon, c’est une simple <b>invitation à négocier</b>. Pour une vente, il faut au moins la <b>chose</b> et le <b>prix</b>. L’offre peut être écrite, orale ou même gestuelle ; elle vise une personne ou le public.</p>
${E('Offre ou pas ?',T(['Proposition','Offre ?'],[['« Mon ordinateur t’intéresserait ? »','Non : pas de prix'],['« 500 €, me faire une proposition »','Non : pas ferme'],['« Je te vends mon MacBook Air de 2018 pour 500 € »','Oui'],['Ordinateur à 1 129 € sur un site marchand','Oui'],['« Je vends mon ordi, si ça intéresse quelqu’un »','Non : ni précise, ni ferme']]))}
<h3>Peut-on retirer son offre ?</h3>
${T(['Moment','Règle'],[['Avant qu’elle arrive au destinataire','Retrait <b>libre</b> (art. 1115)'],['Après, pendant le délai fixé ou un délai <b>raisonnable</b>','Retrait <b>fautif</b> : le contrat n’est pas formé, mais l’auteur engage sa responsabilité <b>extracontractuelle</b>, sans réparer les bénéfices attendus (art. 1116)'],['Après la fin du délai','L’offre est <mark class="k">caduque</mark>']])}
<p>L’offre devient aussi caduque en cas de <b>décès</b> ou d’incapacité de son auteur, ou de décès du destinataire (art. 1117).</p>`},
{id:'accept',title:'L’acceptation',html:`
${D('<mark class="k">Acceptation</mark> : volonté d’être lié <b>dans les termes de l’offre</b>.','Article 1118 du Code civil')}
<ul><li>Elle doit être <b>pure et simple</b>. « D’accord, mais à 450 € » est une <mark class="k">contre-proposition</mark> : l’offre initiale est refusée et une nouvelle offre naît.</li><li>Elle est expresse (« oui », signature, clic) ou <b>tacite</b> (payer, commencer à exécuter).</li><li>Le <mark class="k">silence</mark> ne vaut <b>pas</b> acceptation, sauf si la loi, les usages, les relations d’affaires ou des circonstances particulières le prévoient (art. 1120).</li></ul>
<h3>Quand le contrat est-il formé à distance ?</h3>
<p>Quand l’acceptation <b>arrive</b> chez l’auteur de l’offre : théorie de la <mark class="k">réception</mark> (art. 1121). Le contrat est réputé conclu au lieu où elle arrive.</p>
${P('Protections particulières','<ul><li>Achat en ligne : le <b>double clic</b>, vérifier puis confirmer (art. 1127-2).</li><li>Consommateur, contrat à distance : <b>14 jours</b> pour se rétracter en principe.</li><li>Prêt immobilier : <b>10 jours</b> de réflexion avant de pouvoir accepter.</li></ul>')}`},
{id:'consent',title:'Un consentement réel et sérieux',html:`
<ul><li><b>Réel</b> : il faut être <mark class="k">sain d’esprit</mark> (art. 1129). Un trouble mental, l’alcool ou une drogue peuvent supprimer le consentement.</li><li><b>Sérieux</b> : une plaisanterie ou un engagement purement moral ne forment pas un contrat.</li><li><b>Même objet</b> : si l’un croit vendre et l’autre recevoir un cadeau, il n’y a pas d’accord. C’est l’<mark class="k">erreur-obstacle</mark>.</li></ul>
<p>Le consentement doit aussi être <b>non vicié</b> : voir le <a href="#respjur-10">chapitre 10</a>.</p>`}],
diagrams:G('De la négociation au contrat','Chaque étape a sa responsabilité.',FL([['Pourparlers','liberté + bonne foi'],['Avant-contrat','facultatif'],['Offre','précise et ferme'],['Acceptation','pure et simple, reçue'],['Contrat formé','force obligatoire','acc']]))+
G('L’offre est retirée','Cherche si le délai court encore.',N('Retrait de l’offre','',[N('Pas encore reçue','libre'),N('Pendant le délai','',[N('Pas de contrat','art. 1116'),N('Faute','responsabilité extracontractuelle')],'acc'),N('Délai expiré','offre caduque')],'dark')),
extraTabs:[RJF.ARB('forme','Le contrat est-il formé ?','Suis la discussion, de l’offre à l’acceptation.',
{q:'La proposition est-elle précise (éléments essentiels) et ferme ?',o:[['Oui, c’est une offre',{q:'L’offre était-elle encore valable au moment de la réponse ?',o:[['Oui',{q:'Quelle est la réponse ?',o:[['Oui, sans changement',{q:'L’acceptation est-elle arrivée chez l’auteur de l’offre ?',o:[['Oui',{r:'Contrat formé',h:'Offre et acceptation se sont rencontrées (art. 1113 et 1121). Le contrat a force obligatoire.'}],['Pas encore',{r:'Pas encore de contrat',h:'L’acceptation peut être retirée tant qu’elle n’est pas reçue (art. 1118).',no:1}]]}],['Oui, mais à d’autres conditions',{r:'Contre-proposition',h:'Pas de contrat. C’est une nouvelle offre, que l’autre peut accepter.',no:1}],['Silence',{r:'Pas de contrat, en principe',h:'Le silence ne vaut pas acceptation, sauf loi, usages, relations d’affaires ou circonstances particulières (art. 1120).',no:1}]]}],['Non, retirée pendant le délai',{r:'Pas de contrat, mais une faute',h:'Responsabilité extracontractuelle de l’auteur de l’offre (art. 1116). On ne répare pas les bénéfices attendus.',no:1}],['Non, délai expiré ou décès',{r:'Offre caduque',h:'Plus d’offre à accepter (art. 1117).',no:1}]]}],['Non',{q:'La négociation a-t-elle été rompue de façon abusive ?',o:[['Oui',{r:'Responsabilité extracontractuelle',h:'On répare les frais engagés, pas les bénéfices attendus (art. 1112).'}],['Non',{r:'Simples pourparlers',h:'Chacun peut arrêter librement, de bonne foi.',no:1}]]}]]},
[['La moto','Une moto est proposée à 10 000 €, offre valable jusqu’à fin janvier. Le vendeur la retire le 15, avant toute réponse.',[0,1]],['L’ordinateur','« Je te vends mon MacBook 500 €. » Réponse : « D’accord pour 450 €. »',[0,0,1]],['Le site marchand','Tu confirmes ton achat en ligne et le site reçoit ta commande.',[0,0,0,0]],['La négociation rompue','Une société négocie un an sans vouloir conclure, puis arrête la veille de la signature.',[1,0]]]),
TRI([{title:'Offre ou invitation à négocier ?',cats:['Offre','Invitation à négocier'],items:[{t:'Chaussures à 60 € en vitrine',c:0},{t:'« Prix à débattre »',c:1},{t:'« Je te vends ce livre 5 € »',c:0},{t:'« Tu serais intéressé par ma voiture ? »',c:1}]},
{title:'Quel avant-contrat ?',cats:['Pacte de préférence','Promesse unilatérale','Promesse synallagmatique'],items:[{t:'« Si je vends un jour, tu seras prévenu en premier »',c:0},{t:'« Je te vends 9 000 €, tu as un mois pour décider »',c:1},{t:'« Je m’engage à vendre, tu t’engages à acheter »',c:2}]}]),
APPTAB('Cas du cours et des sujets d’entraînement, reformulés. Corrigés proposés.',`
<h3 class="ex-h">1. La moto retirée</h3><p>Un vendeur propose sa moto à 10 000 € jusqu’à fin janvier. Le 15, il change d’avis. Le 20, l’acheteur répond « j’accepte ». La vente existe-t-elle ?</p>
${SOL('Corrigé',CP('Retirer une offre avant la fin de son délai empêche-t-il le contrat ?','L’offre ne peut pas être retirée avant la fin du délai fixé (art. 1116). Un retrait fautif <b>empêche</b> pourtant le contrat. Il engage la responsabilité <b>extracontractuelle</b> de son auteur, sans réparation des avantages attendus du contrat.','La moto et le prix sont précisés, et le délai court jusqu’à fin janvier : c’est une offre. Elle est retirée le 15, donc trop tôt. L’acceptation du 20 arrive après le retrait.','La vente n’est <b>pas formée</b>. L’acheteur peut obtenir réparation de ses frais, mais pas la moto ni le gain espéré.'))}
<h3 class="ex-h">2. Le bijoutier</h3><p>Un bijoutier annonce un bracelet à prix réduit jusqu’au 24 décembre. Le 20, il refuse de vendre à une cliente qui se présente. Et si elle avait dit oui avant qu’il retire son offre ?</p>
${SOL('Corrigé proposé','<b>Offre retirée avant l’acceptation</b> : pas de vente, mais une faute (art. 1116).<br><b>Acceptation avant le retrait</b> : offre et acceptation se sont rencontrées. La vente est <b>formée</b> et la cliente peut en exiger l’exécution.')}
<h3 class="ex-h">3. Raoul et la fleuriste</h3><p>Raoul négocie pendant des mois avec une fleuriste, qui paie des études et prépare des fleurs séchées. Il n’a jamais voulu conclure et rompt au dernier moment.</p>
${SOL('Corrigé proposé','La rupture est libre, mais Raoul a négocié de <b>mauvaise foi</b> (art. 1112). Sa responsabilité est <b>extracontractuelle</b>. La fleuriste récupère ses <b>frais</b> (études, préparation), pas les bénéfices attendus ni la chance de les réaliser.')}
<h3 class="ex-h">4. La voiture de Jean</h3><p>Jean promet à Jacques de lui proposer sa voiture en premier s’il la vend. Il la vend à Julien sans prévenir Jacques. Que peut demander Jacques ?</p>
${SOL('Corrigé proposé','C’est un <b>pacte de préférence</b> (art. 1123). Jean l’a violé : <b>dommages et intérêts</b>. Si Jacques prouve que Julien connaissait le pacte <b>et</b> son intention d’en profiter, il peut aussi demander la <b>nullité</b> de la vente ou prendre la place de Julien (<b>substitution</b>).')}`)],
flashcards:[
K('Pourparlers','Peut-on rompre des pourparlers ?','<b>Oui</b>, sauf rupture <b>abusive</b> (art. 1112).'),
K('Pourparlers','Que répare-t-on après une rupture abusive ?','Les <b>frais</b> ; pas les bénéfices attendus ni la chance de les obtenir.'),
K('Pourparlers','Le devoir d’information porte-t-il sur la valeur ?','<b>Non</b> (art. 1112-1).'),
K('Avant-contrats','Qu’est-ce qu’un pacte de préférence ?','S’engager à proposer <b>en priorité</b>, si on décide de contracter.'),
K('Avant-contrats','Conditions pour obtenir la nullité ou la substitution ?','Le tiers connaissait le <b>pacte</b> et l’<b>intention</b> du bénéficiaire.'),
K('Avant-contrats','Promesse unilatérale : que se passe-t-il si le promettant se rétracte ?','Le contrat <b>se forme quand même</b> si l’option est levée (art. 1124).'),
K('Offre','2 caractères de l’offre ?','<b>Précise</b> et <b>ferme</b>.'),
K('Offre','Éléments essentiels d’une vente ?','La <b>chose</b> et le <b>prix</b>.'),
K('Offre','Offre retirée pendant le délai ?','<b>Pas de contrat</b>, mais responsabilité extracontractuelle (art. 1116).'),
K('Offre','Quand l’offre est-elle caduque ?','Délai expiré, <b>décès</b> de l’auteur ou du destinataire, incapacité de l’auteur.'),
K('Acceptation','Qu’est-ce qu’une contre-proposition ?','Une réponse qui <b>modifie</b> l’offre : elle la refuse et en crée une nouvelle.'),
K('Acceptation','Le silence vaut-il acceptation ?','<b>Non</b>, sauf exceptions (art. 1120).'),
K('Acceptation','Quand se forme un contrat à distance ?','Quand l’acceptation est <b>reçue</b> (art. 1121).'),
K('Consentement','Consentement réel : quelle condition ?','Être <b>sain d’esprit</b> (art. 1129).')],
S:[
{name:'Partie 1',desc:'Pourparlers et avant-contrats',q:[
Q('Rompre une négociation est :',['toujours une faute','libre, sauf abus','interdit après un mois','possible par écrit uniquement'],1),
Q('Après une rupture abusive, on peut obtenir :',['les bénéfices espérés','la signature forcée du contrat','le remboursement des frais','une amende pénale'],2),
Q('La responsabilité pour rupture abusive des pourparlers est :',['contractuelle','extracontractuelle','pénale','du fait d’autrui'],1),
Q('« Si je vends, je te préviens en premier » est :',['un pacte de préférence','une promesse synallagmatique','une offre au public','une vente parfaite'],0),
Q('Dans une promesse unilatérale, le bénéficiaire :',['doit acheter','a une option','a déjà payé le prix','doit trouver un autre acheteur'],1),
Q('Le devoir d’information précontractuelle ne couvre pas :',['un défaut grave du produit','la valeur de la prestation','une règle qui empêche l’usage','une donnée déterminante ignorée'],1)]},
{name:'Partie 2',desc:'Offre et acceptation',q:[
Q('Laquelle est une offre ?',['« Je vends ma console, prix à débattre »','« Ma console t’intéresse ? »','« Je te vends ma console 100 € »','« Je pense vendre ma console »'],2),
Q('« J’accepte, mais je veux aussi la housse » est :',['une acceptation tacite','une contre-proposition','un pacte de préférence','une offre caduque'],1),
Q('L’offre retirée pendant son délai :',['oblige à conclure la vente','empêche le contrat, mais c’est une faute','est sans aucune conséquence pour son auteur','devient une promesse unilatérale'],1),
Q('Un contrat par courrier est conclu quand l’acceptation est :',['écrite','envoyée','reçue','archivée'],2),
Q('Un club t’écrit : « Sans réponse, vous êtes abonné ». Tu ne réponds pas. Tu es :',['abonné','abonné après 14 jours','abonné si tu as lu la lettre','non abonné'],3),
Q('L’auteur de l’offre meurt avant toute réponse. L’offre est :',['transmise à ses héritiers','caduque','acceptée tacitement','irrévocable'],1)]},
{name:'QCM final',desc:'Tout le chapitre',q:[
Q('L’arrêt Manoukian (2003) concerne :',['le dol du vendeur d’art','la rupture des pourparlers','la garde de la chose','les clauses abusives'],1),
Q('Pour être substitué au tiers, le bénéficiaire du pacte doit prouver que le tiers :',['a payé un prix trop élevé pour le bien','connaissait seulement le vendeur','savait pour le pacte et son intention','a signé devant notaire'],2),
Q('Une offre doit être :',['précise et ferme','écrite et signée','longue et détaillée','publique et gratuite'],0),
Q('Payer le prix demandé sans rien dire est :',['un silence sans effet','une acceptation tacite','une contre-proposition','un pourparler'],1),
Q('Une personne très ivre signe un contrat. Le problème concerne :',['l’offre, qui n’est pas assez précise','le contenu, qui est illicite','le consentement, qui n’est pas réel','la forme, qui est solennelle'],2),
Q('L’un croit vendre, l’autre croit recevoir un cadeau. C’est :',['un dol','une erreur-obstacle','une violence','une erreur sur la valeur'],1),
Q('Le promettant qui se rétracte pendant l’option :',['n’empêche pas le contrat','annule la promesse','paie une amende','redevient libre de vendre'],0),
Q('Retirer une offre qui n’est pas encore arrivée est :',['une faute','une rupture abusive','possible librement','un dol'],2)]}]
}));

/* ================= Chapitre 10 ================= */
RJF.MK('respjur-10','Chapitre 10','Les vices du consentement',()=>({id:'rj10',
sections:[
{id:'idee',title:'L’idée commune',html:`
${D('L’erreur, le dol et la violence vicient le consentement quand, sans eux, l’une des parties <b>n’aurait pas contracté</b> ou aurait contracté à des conditions <b>substantiellement différentes</b>.','D’après l’article 1130 du Code civil')}
<p>Le vice doit donc être <mark class="k">déterminant</mark>. Le juge regarde les personnes et les circonstances.</p>
${T(['Vice','En une phrase','Articles'],[['<mark class="k">Erreur</mark>','Je me suis trompé <b>tout seul</b>','1132 à 1136'],['<mark class="k">Dol</mark>','On m’a <b>trompé volontairement</b>','1137 à 1139'],['<mark class="k">Violence</mark>','On m’a <b>forcé</b>','1140 à 1143']])}
${R('Même sanction','La <b>nullité relative</b> (art. 1131) : seule la victime peut la demander, pendant <b>5 ans</b>. Le délai part de la <b>découverte</b> de l’erreur ou du dol, ou du jour où la violence <b>cesse</b> (art. 1144).')}`},
{id:'erreur',title:'L’erreur',html:`
${D('<mark class="k">Erreur</mark> : se faire une idée fausse de la réalité.')}
<p>Pour annuler le contrat, elle doit être :</p>
<ol><li><b>déterminante</b> ;</li><li><mark class="k">excusable</mark> : une personne raisonnable pouvait se tromper. Un professionnel est jugé plus sévèrement ;</li><li>portée sur un <b>objet admis</b>.</li></ol>
${T(['Objet de l’erreur','Nullité ?'],[['<b>Qualités essentielles</b> de la prestation (art. 1133) : authenticité d’une œuvre','<b>Oui</b>, si elles étaient convenues, expressément ou tacitement. L’erreur peut porter sur sa propre prestation'],['<b>Qualités essentielles du cocontractant</b> (art. 1134)','<b>Oui</b>, seulement si le contrat est conclu en considération de la personne'],['<b>Valeur</b> ou prix (art. 1136)','<b>Non</b>'],['Simple <b>motif</b> (art. 1135)','<b>Non</b>, sauf si les parties en ont fait un élément déterminant. Exception pour une <b>donation</b> ou un legs'],['<b>Aléa accepté</b> (art. 1133)','<b>Non</b> : « attribué à… », sans garantie']])}
${E('Valeur ou qualité essentielle ?','Vendre 100 € un vieux tableau sans savoir qu’il est d’un grand maître : l’erreur porte sur l’<b>authenticité</b>, donc sur une qualité essentielle. Savoir qui l’a peint mais mal estimer son prix : simple erreur sur la <b>valeur</b>.')}
<p>Un <b>doute sérieux</b> sur l’authenticité peut suffire, si l’acheteur croyait à une œuvre certaine (Cass. 1<sup>re</sup> civ., 13 janvier 1998, à propos d’un tableau attribué à Mary Cassatt).</p>
${X('L’étiquette mal placée','Une montre de 1 000 € affichée 100 € : si le prix est <b>dérisoire</b> par rapport à la valeur, les juges peuvent admettre une <b>erreur-obstacle</b>. Il n’y a pas eu d’accord sur le prix.')}`},
{id:'dol',title:'Le dol',html:`
${D('Le <mark class="k">dol</mark> est le fait d’obtenir le consentement de l’autre par des <b>manœuvres</b> ou des <b>mensonges</b>. La <b>dissimulation intentionnelle</b> d’une information que l’on sait déterminante pour l’autre est aussi un dol.','D’après l’article 1137 du Code civil')}
${T(['Élément','Contenu'],[['<b>Matériel</b>','Manœuvre (compteur trafiqué), mensonge, ou silence volontaire : la <mark class="k">réticence dolosive</mark>'],['<b>Intentionnel</b>','La volonté de tromper. Se tromper soi-même de bonne foi n’est pas un dol'],['<b>Déterminant</b>','Sans le dol, pas de contrat ou un contrat très différent'],['<b>Auteur</b>','Le cocontractant, son représentant, ou un tiers de connivence (art. 1138)']])}
${R('Le dol rattrape l’erreur','Une erreur provoquée par un dol est <b>toujours excusable</b>. Elle annule le contrat même si elle porte sur la <b>valeur</b> ou un simple <b>motif</b> (art. 1139).')}
${X('L’exception de la valeur','Ne pas révéler son <b>estimation</b> de la valeur n’est <b>pas</b> un dol (art. 1137, al. 3). L’acheteur de photographies de <mark class="k">Baldus</mark> n’avait pas à dire à la vendeuse qu’elles valaient bien plus (Cass. 1<sup>re</sup> civ., 3 mai 2000).')}
<p><b>Sanctions</b> : nullité relative <b>et</b>, si un préjudice existe, dommages et intérêts sur le terrain <b>extracontractuel</b>.</p>`},
{id:'violence',title:'La violence',html:`
${D('<mark class="k">Violence</mark> : s’engager sous une <b>contrainte</b> qui fait craindre un mal considérable pour soi, sa fortune ou ses proches.','D’après l’article 1140 du Code civil')}
<ul><li>Elle est <b>physique</b>, <b>morale</b> ou <b>économique</b>.</li><li>Elle peut venir d’un <b>tiers</b> (art. 1142).</li><li>Menacer d’un <b>procès</b> est permis, sauf si la menace est détournée de son but ou procure un avantage manifestement excessif (art. 1141).</li></ul>
<h3>L’abus de dépendance (art. 1143)</h3>
<p>Il faut trois éléments : un état de <mark class="k">dépendance</mark>, un <b>abus</b> de cet état et un avantage <b>manifestement excessif</b>.</p>
${E('Une dépendance, mais pas toujours un abus','Un distributeur accepte la hausse de prix raisonnable de son seul fournisseur. Il est dépendant, mais sans avantage excessif : pas de violence.')}`}],
diagrams:G('Quel vice ?','Pose les questions dans cet ordre.',N('Consentement vicié ?','le vice doit être déterminant',[N('On m’a trompé','volontairement',[N('Dol','manœuvre, mensonge, silence')],'acc'),N('Je me suis trompé','seul',[N('Erreur','excusable, qualités essentielles')],'acc'),N('On m’a forcé','menace ou dépendance',[N('Violence','physique, morale, économique')],'acc')],'dark'))+
G('Erreur seule ou erreur provoquée ?','Le dol est plus large.',T(['Erreur sur…','Erreur seule','Provoquée par un dol'],[['Qualité essentielle','Nullité','Nullité'],['Valeur','Pas de nullité','Nullité'],['Motif','Pas de nullité','Nullité'],['Inexcusable','Pas de nullité','Toujours excusable']])),
extraTabs:[RJF.ARB('vice','Peut-on annuler le contrat ?','Cherche d’abord un comportement de l’autre partie.',
{q:'Que s’est-il passé ?',o:[['Menace ou pression',{q:'De quelle pression s’agit-il ?',o:[['Peur d’un mal considérable',{r:'Violence (art. 1140) : nullité relative',h:'Action pendant 5 ans à partir du jour où la violence cesse.'}],['Simple menace d’un procès justifié',{r:'Pas de violence',h:'Menacer d’utiliser son droit est permis, sauf détournement ou avantage excessif (art. 1141).',no:1}],['Situation de dépendance',{q:'Y a-t-il un abus et un avantage manifestement excessif ?',o:[['Oui',{r:'Abus de dépendance (art. 1143) : nullité relative',h:'Dépendance + abus + avantage manifestement excessif.'}],['Non',{r:'Pas de violence',h:'La dépendance seule ne suffit pas.',no:1}]]}]]}],['Mensonge, manœuvre ou silence volontaire',{q:'Sur quoi porte le silence ou le mensonge ?',o:[['Une information déterminante',{r:'Dol (art. 1137) : nullité et dommages et intérêts',h:'L’erreur provoquée est toujours excusable, même sur la valeur (art. 1139).'}],['Silence sur sa propre estimation de la valeur',{r:'Pas de dol',h:'Art. 1137, al. 3, et arrêt Baldus.',no:1}]]}],['Je me suis trompé tout seul',{q:'L’erreur est-elle excusable ?',o:[['Oui',{q:'Sur quoi porte-t-elle ?',o:[['Une qualité essentielle convenue',{r:'Erreur (art. 1132) : nullité relative',h:'Si elle a été déterminante et sans aléa accepté.'}],['La valeur ou un simple motif',{r:'Pas de nullité',h:'Art. 1135 et 1136. Exception : motif érigé en élément déterminant par les parties.',no:1}]]}],['Non',{r:'Pas de nullité',h:'Une erreur inexcusable n’est pas protégée. Un professionnel est jugé plus sévèrement.',no:1}]]}]]},
[['Le ballon signé','Un vendeur affirme à tort, en le sachant, que le ballon a été signé par une star : 5 000 € au lieu de 20 €.',[1,0]],['Les photographies','Une dame vend 100 € des photos rares. L’acheteur connaît leur vraie valeur et ne dit rien.',[1,1]],['Le serrurier','Un serrurier demande 10 000 € à une personne enfermée dehors, la nuit, avec un bébé.',[0,2,0]],['Le studio','J’ai acheté un studio, puis ma mutation a été annulée. Je n’en avais pas parlé au vendeur.',[2,0,1]]]),
TRI([{title:'Erreur, dol ou violence ?',cats:['Erreur','Dol','Violence','Aucun vice'],items:[{t:'Le vendeur a trafiqué le compteur kilométrique',c:1},{t:'« Signe ou je révèle ta vie privée »',c:2},{t:'Vendeur et acheteur croyaient de bonne foi le tableau authentique',c:0},{t:'J’ai payé trop cher, sans mensonge',c:3},{t:'Le vendeur cache l’inondation annuelle de la cave',c:1}]},
{title:'Quel type de violence ?',cats:['Physique','Morale','Économique'],items:[{t:'Contrat signé sous la menace d’une arme',c:0},{t:'Menace de publier des photos intimes',c:1},{t:'Menace injuste de licencier un salarié',c:2}]}]),
APPTAB('Cas du cours et des sujets d’entraînement, reformulés. Corrigés proposés.',`
<h3 class="ex-h">1. L’ordinateur de la graphiste</h3><p>Une graphiste demande un ordinateur capable de faire tourner son logiciel 3D. Le vendeur sait que le modèle à 3 500 € ne convient pas, mais affirme le contraire. Ensuite, il répond : « il fallait vérifier ».</p>
${SOL('Corrigé',CP('Un mensonge du vendeur sur l’usage du produit permet-il d’annuler la vente ?','Le <b>dol</b> (art. 1137) suppose un élément matériel (manœuvre, mensonge ou silence), une intention de tromper et un effet déterminant. L’erreur provoquée par un dol est <b>toujours excusable</b> (art. 1139).','Le vendeur a menti et connaissait la vérité. La cliente avait annoncé son besoin : sans ce mensonge, elle n’aurait pas acheté. L’argument « il fallait vérifier » ne vaut rien face à un dol.','La vente est <b>annulable</b>. La cliente rend l’ordinateur et récupère 3 500 €. Elle peut demander des dommages et intérêts si elle prouve un préjudice.'))}
<h3 class="ex-h">2. Le ballon de la star</h3><p>Un collectionneur paie 5 000 € un ballon présenté comme signé par un champion de basket. C’est une copie à 20 €. Le vendeur le savait. Et s’il l’ignorait ?</p>
${SOL('Corrigé proposé','<b>Il le savait</b> : dol (mensonge, intention, élément déterminant).<br><b>Il l’ignorait</b> : pas d’intention, donc pas de dol. Mais l’<b>erreur</b> porte sur l’authenticité, <b>qualité essentielle</b>. Si elle est excusable, la nullité reste possible.')}
<h3 class="ex-h">3. Le gant de Pierre</h3><p>Pierre vend 50 € un vieux gant. L’acheteur sait qu’il a appartenu à un boxeur célèbre et ne le dit pas. Pierre peut-il annuler ?</p>
${SOL('Corrigé proposé','<b>Erreur</b> : Pierre s’est trompé sur l’origine du gant, une qualité essentielle de <b>sa propre</b> prestation. C’est admis si l’erreur est excusable.<br><b>Dol</b> : l’acheteur peut taire son <b>estimation de la valeur</b>, mais cacher volontairement l’<b>origine</b> de l’objet est plus discutable. Présente les deux arguments, puis conclus sur l’erreur, plus sûre.')}
<h3 class="ex-h">4. Louise et les étais</h3><p>Son mur menace de tomber. Un artisan, seul disponible, exige 1 000 € pour des étais qui en valent 100. Elle accepte.</p>
${SOL('Corrigé proposé','<b>Abus de dépendance</b> (art. 1143) : Louise est en situation d’urgence et sans autre solution, l’artisan en profite et l’avantage est manifestement excessif (dix fois le prix). Nullité relative possible.')}
<h3 class="ex-h">5. Le tableau « russe »</h3><p>Un acheteur prend un tableau annoncé « attribué à » un peintre russe, sans garantie. Une expertise l’écarte. Peut-il annuler ?</p>
${SOL('Corrigé proposé','L’acheteur a <b>accepté un aléa</b> sur l’auteur : l’erreur est exclue (art. 1133, al. 3). La réponse change si le vendeur avait garanti l’authenticité ou caché ses doutes : dans ce dernier cas, on discute le dol.')}`)],
flashcards:[
K('Bases','Les 3 vices du consentement ?','<b>Erreur</b>, <b>dol</b>, <b>violence</b> (art. 1130).'),
K('Bases','Condition commune ?','Le vice doit être <b>déterminant</b>.'),
K('Bases','Sanction commune ?','La <b>nullité relative</b>, pendant 5 ans.'),
K('Bases','Départ du délai de 5 ans ?','<b>Découverte</b> de l’erreur ou du dol ; <b>fin</b> de la violence (art. 1144).'),
K('Erreur','3 caractères de l’erreur admise ?','<b>Déterminante</b>, <b>excusable</b>, sur une <b>qualité essentielle</b>.'),
K('Erreur','L’erreur sur la valeur annule-t-elle ?','<b>Non</b> (art. 1136), sauf si un dol l’a provoquée.'),
K('Erreur','Erreur sur la personne ?','Admise si le contrat est conclu <b><i>intuitu personae</i></b>.'),
K('Erreur','Et si un aléa a été accepté ?','L’erreur est <b>exclue</b>.'),
K('Dol','2 éléments du dol ?','<b>Matériel</b> (manœuvre, mensonge, silence) et <b>intentionnel</b>.'),
K('Dol','Qu’est-ce que la réticence dolosive ?','<b>Taire volontairement</b> une information que l’on sait déterminante pour l’autre.'),
K('Dol','Que dit l’article 1139 ?','L’erreur née d’un dol est <b>toujours excusable</b>, même sur la valeur.'),
K('Dol','Que juge l’arrêt Baldus ?','L’acheteur n’a pas à révéler la <b>valeur</b> du bien.'),
K('Violence','3 types de violence ?','<b>Physique, morale, économique</b>.'),
K('Violence','3 éléments de l’abus de dépendance ?','<b>Dépendance</b>, <b>abus</b>, avantage <b>manifestement excessif</b>.'),
K('Violence','Menacer d’un procès, est-ce une violence ?','<b>Non</b>, sauf détournement ou avantage excessif.')],
S:[
{name:'Partie 1',desc:'L’erreur',q:[
Q('Une erreur sur l’authenticité d’un tableau porte sur :',['un simple motif personnel','une qualité essentielle','la valeur seulement','la forme du contrat'],1),
Q('Tu paies une veste deux fois son prix habituel, sans mensonge. Tu peux :',['obtenir la nullité pour erreur','obtenir la nullité pour dol','obtenir la moitié du prix','ne pas obtenir la nullité'],3,'Erreur sur la valeur : art. 1136.'),
Q('L’erreur d’un expert sur un objet de sa spécialité est souvent jugée :',['inexcusable','dolosive','violente','sans aucune importance'],0),
Q('J’achète une maison pour un futur emploi, sans le dire. L’emploi est annulé. Mon erreur porte sur :',['une qualité essentielle','un simple motif','la personne du vendeur','la nature du contrat'],1),
Q('Acheter un tableau « attribué à… », sans garantie, c’est :',['subir un dol','subir une violence','accepter un aléa','conclure un contrat nul'],2),
Q('L’erreur sur la personne compte surtout pour :',['l’achat d’un stylo','un portrait commandé à un peintre','un ticket de métro','l’achat d’un livre d’occasion en ligne'],1)]},
{name:'Partie 2',desc:'Le dol et la violence',q:[
Q('Un vendeur trafique le compteur d’une voiture. C’est :',['une erreur-obstacle','une violence économique','un dol','une lésion'],2),
Q('Le vendeur cache volontairement un défaut décisif. C’est :',['une réticence dolosive','un simple conseil oublié','une erreur sur le motif','un droit du vendeur'],0),
Q('Le dol exige :',['un écrit mensonger','une menace physique','l’intention de tromper','un prix trop élevé'],2),
Q('Face à un dol, l’argument « il fallait vérifier » est :',['efficace, car l’acheteur est prudent','inefficace : l’erreur est excusable','efficace pour un achat en magasin','réservé aux professionnels du droit'],1),
Q('Menacer de publier des photos intimes pour obtenir une signature est une violence :',['physique','économique','morale','légitime'],2),
Q('L’abus de dépendance exige un avantage :',['simplement utile','manifestement excessif','promis par écrit','partagé entre les parties'],1)]},
{name:'QCM final',desc:'Tout le chapitre',q:[
Q('La sanction des vices du consentement est :',['la nullité absolue','la nullité relative','la résiliation','la caducité'],1),
Q('Un bijou « en or » est en laiton. Le vendeur, sincère, l’ignorait. On invoque :',['le dol','la violence','l’erreur','l’abus de dépendance'],2),
Q('L’acheteur connaît la vraie valeur du bien et se tait. En principe :',['c’est un dol','ce n’est pas un dol','c’est une violence morale','le contrat est inexistant'],1),
Q('L’erreur sur la valeur provoquée par un mensonge :',['peut annuler le contrat','n’annule jamais le contrat','est punie d’une amende','rend le contrat gratuit'],0),
Q('Le délai pour agir en cas de violence part :',['de la signature','de la fin de la violence','de la première menace','du paiement du prix'],1),
Q('Le dol commis par un tiers de connivence avec le vendeur :',['ne compte jamais','compte aussi','est une violence','relève du droit pénal seulement'],1),
Q('Un vice « déterminant » signifie que :',['sans lui, le contrat aurait été différent','le contrat a été signé trop rapidement par écrit','le juge a déjà décidé','la victime est un consommateur'],0),
Q('Un salarié dépendant accepte une clause équilibrée. Il y a :',['violence, car il est dépendant','dol par réticence de l’employeur','pas de violence','erreur sur la personne'],2)]}]
}));

/* ================= Chapitre 11 ================= */
RJF.MK('respjur-11','Chapitre 11','Nullité et inexécution du contrat',()=>({id:'rj11',
sections:[
{id:'mots',title:'Quatre mots à ne pas confondre',html:`
${T(['Mot','Quand ?','Effet'],[['<mark class="k">Nullité</mark>','Un problème existe dès la <b>formation</b>','Contrat effacé depuis le début : <b>rétroactif</b>'],['<mark class="k">Résolution</mark>','Contrat valable, mais <b>mal exécuté</b>','Fin du contrat ; restitutions si les prestations n’étaient utiles qu’ensemble'],['<mark class="k">Résiliation</mark>','Même chose, pour un contrat qui dure','Fin pour l’<b>avenir</b> seulement'],['<mark class="k">Caducité</mark>','Un élément essentiel <b>disparaît</b> après la formation (art. 1186)','Fin du contrat']])}
${R('La première question à te poser','Le problème date-t-il de la <b>naissance</b> du contrat (nullité) ou de son <b>exécution</b> (sanctions de l’inexécution) ?')}`},
{id:'nullite',title:'La nullité',html:`
${T(['','<mark class="k">Nullité absolue</mark>','<mark class="k">Nullité relative</mark>'],[['Protège (art. 1179)','L’<b>intérêt général</b>','Un <b>intérêt privé</b>'],['Exemples','Contenu <b>illicite</b>, forme solennelle non respectée','<b>Vices du consentement</b>, incapacité'],['Qui peut agir ?','<b>Toute personne</b> qui a un intérêt, et le ministère public','Seulement la <b>personne protégée</b>'],['Confirmation','Impossible','Possible : la victime renonce à agir, par exemple en exécutant le contrat en connaissance de cause'],['Délai','5 ans','5 ans']])}
<p>Le contrat annulé est censé <b>n’avoir jamais existé</b> (art. 1178). Chacun <b>restitue</b> ce qu’il a reçu. La nullité est prononcée par le juge, ou constatée d’un commun accord.</p>
${P('Nuance : l’absence de consentement','Un support classe l’absence de consentement dans la nullité absolue. L’article 1179 regarde l’intérêt protégé : pour une personne qui n’était pas <b>saine d’esprit</b>, il s’agit de sa propre protection, donc d’une nullité <b>relative</b> (art. 414-2). Justifie ta réponse par l’intérêt protégé.')}`},
{id:'sanctions',title:'Les sanctions de l’inexécution',html:`
<p>L’article <b>1217</b> en prévoit cinq. La victime choisit et peut ajouter des <b>dommages et intérêts</b> aux autres.</p>
${T(['Sanction','Contenu','Condition'],[['<mark class="k">Exception d’inexécution</mark> (1219)','« Tu n’exécutes pas, donc j’arrête aussi »','Obligations réciproques et exigibles, inexécution <b>assez grave</b>'],['<mark class="k">Exécution forcée en nature</mark> (1221)','Obliger l’autre à faire ce qu’il a promis','Mise en demeure. Refusée si elle est <b>impossible</b> ou si son coût est manifestement <b>disproportionné</b> pour un débiteur de bonne foi'],['<mark class="k">Réduction du prix</mark> (1223)','Accepter une prestation imparfaite et payer moins','Mise en demeure, puis réduction <b>proportionnelle</b>'],['<mark class="k">Résolution</mark> (1224)','Mettre fin au contrat','Clause résolutoire, ou inexécution <b>suffisamment grave</b> : par notification ou par le juge'],['<mark class="k">Dommages et intérêts</mark> (1231-1)','Réparer le préjudice','Fait générateur, dommage, lien de causalité']])}
<p><mark class="k">Mise en demeure</mark> : demander officiellement au débiteur de s’exécuter, par exemple par lettre recommandée.</p>
${X('Une exécution, pas deux','On ne peut pas demander à la fois l’exécution forcée et la résolution. En revanche, les dommages et intérêts se cumulent avec toutes les sanctions.')}`},
{id:'rc',title:'La responsabilité contractuelle',html:`
${R('Quatre éléments','Un <b>contrat valable</b>, une <b>inexécution</b> (totale, partielle, tardive), un <b>dommage</b>, un <b>lien de causalité</b>.')}
${T(['Obligation','Promesse','Qui prouve quoi ?','Exemples'],[['<mark class="k">De résultat</mark>','Atteindre un résultat précis','La victime montre que le résultat <b>manque</b>','Livrer un colis, transporter un voyageur'],['<mark class="k">De moyens</mark>','Faire <b>de son mieux</b>','La victime prouve la <b>faute</b>','Soigner un patient, défendre un client']])}
<p>On répare la <b>perte</b> subie et le <b>gain</b> manqué (art. 1231-2), mais en principe seulement ce qui était <mark class="k">prévisible</mark> au moment du contrat, sauf faute lourde ou dolosive (art. 1231-3).</p>
<h3>La clause pénale</h3>
<p>Elle fixe <b>à l’avance</b> la somme due en cas d’inexécution. Le juge peut la modifier si elle est manifestement <b>excessive</b> ou <b>dérisoire</b> (art. 1231-5).</p>`},
{id:'excuses',title:'Exonération et imprévision',html:`
${D('<mark class="k">Force majeure</mark> en matière contractuelle : événement qui <b>échappe au contrôle</b> du débiteur, qui ne pouvait pas être <b>raisonnablement prévu</b> à la conclusion du contrat, et dont les effets ne peuvent pas être <b>évités</b>.','D’après l’article 1218 du Code civil')}
<ul><li>Empêchement <b>temporaire</b> : le contrat est suspendu, sauf si le retard justifie sa fin.</li><li>Empêchement <b>définitif</b> : le contrat prend fin et chacun est libéré.</li><li>La <b>faute du créancier</b> peut aussi réduire ou supprimer la réparation.</li></ul>
<h3>L’imprévision (art. 1195)</h3>
<p>Un changement <b>imprévisible</b> rend l’exécution <b>excessivement onéreuse</b>, mais pas impossible.</p>
${FL([['1. Renégocier','en continuant d’exécuter'],['2. D’accord ensemble','fin du contrat ou adaptation par le juge'],['3. Pas d’accord','une partie saisit le juge, qui révise ou met fin','acc']])}
<p>Avant 2016, le juge refusait toute révision (<mark class="k">Canal de Craponne</mark>, 6 mars 1876). Les parties peuvent écarter l’article 1195 dans leur contrat.</p>
${X('Impossible ou trop cher ?','Exécution <b>impossible</b> : force majeure. Exécution <b>possible mais ruineuse</b> : imprévision.')}`}],
diagrams:G('Problème de formation ou d’exécution ?','Cette question décide de tout le reste.',N('Le contrat pose problème','',[N('À la formation','validité',[N('Intérêt général','nullité absolue'),N('Intérêt privé','nullité relative')],'acc'),N('À l’exécution','art. 1217',[N('Garder le contrat','exception, exécution forcée, prix réduit'),N('Y mettre fin','résolution, résiliation')],'acc')],'dark'))+
G('Résultat ou moyens ?','La différence porte sur la preuve.',T(['Obligation de résultat','Obligation de moyens'],[['Résultat absent = inexécution','Résultat absent ≠ inexécution'],['Le débiteur se libère par la force majeure','La victime prouve une faute']])),
extraTabs:[RJF.ARB('sanction','Quelle sanction demander ?','Pars du moment où le problème est né.',
{q:'Quand le problème est-il né ?',o:[['À la formation du contrat',{q:'Quelle règle a été violée ?',o:[['Une règle d’intérêt général (contenu illicite…)',{r:'Nullité absolue',h:'Toute personne intéressée peut agir pendant 5 ans. Pas de confirmation.'}],['Une règle qui protège une personne (vice, incapacité…)',{r:'Nullité relative',h:'Seule la personne protégée peut agir pendant 5 ans. Elle peut confirmer le contrat.'}]]}],['Pendant l’exécution',{q:'Le débiteur est-il empêché par une force majeure ?',o:[['Oui',{r:'Force majeure (art. 1218)',h:'Contrat suspendu ou terminé, sans dommages et intérêts.',no:1}],['Non, mais c’est devenu ruineux de façon imprévisible',{r:'Imprévision (art. 1195)',h:'Renégociation d’abord, puis juge si les parties n’y arrivent pas.'}],['Non',{q:'Que veut la victime ?',o:[['Suspendre sa propre prestation',{r:'Exception d’inexécution (art. 1219)',h:'Si l’inexécution de l’autre est assez grave.'}],['Obtenir ce qui était promis',{r:'Exécution forcée en nature (art. 1221)',h:'Après mise en demeure, sauf impossibilité ou coût manifestement disproportionné.'}],['Garder la prestation et payer moins',{r:'Réduction du prix (art. 1223)',h:'Après mise en demeure.'}],['Mettre fin au contrat',{r:'Résolution ou résiliation (art. 1224)',h:'Clause résolutoire, notification ou juge, si l’inexécution est suffisamment grave. Dommages et intérêts en plus.'}]]}]]}]]},
[['La vitrine de Mina','Le vitrier devait livrer sous 7 jours. Après un mois et une mise en demeure, rien. Mina veut toujours sa vitrine.',[1,2,1]],['L’acompte','Raymond n’a pas payé l’acompte prévu. L’artisan ne veut pas commencer.',[1,2,0]],['L’organe','Un contrat porte sur la vente d’un rein.',[0,0]],['Le compteur','Un vendeur a trafiqué le compteur d’une voiture.',[0,1]]]),
TRI([{title:'Nullité, résolution ou résiliation ?',cats:['Nullité','Résolution','Résiliation'],items:[{t:'Vente obtenue par un mensonge',c:0},{t:'Voiture neuve payée, jamais livrée',c:1},{t:'Loyers impayés depuis six mois',c:2},{t:'Donation sans notaire',c:0}]},
{title:'Résultat ou moyens ?',cats:['Obligation de résultat','Obligation de moyens'],items:[{t:'Livrer un colis',c:0},{t:'Soigner un patient',c:1},{t:'Transporter un voyageur en train',c:0},{t:'Donner des cours pour préparer un examen',c:1}]}]),
APPTAB('Cas du cours et des sujets d’entraînement, reformulés. Corrigés proposés.',`
<h3 class="ex-h">1. L’école de plongée</h3><p>Un élève est blessé pendant une plongée avec un instructeur. Il est immobilisé un mois. Quel fondement ? Quelle obligation pèse sur l’école ?</p>
${SOL('Corrigé proposé',CP('L’école est-elle responsable de l’accident de son élève ?','Un contrat lie l’élève et l’école : la responsabilité est <b>contractuelle</b> (art. 1231-1). L’obligation de sécurité est en principe <b>de moyens</b> quand le client participe activement à l’activité.','L’élève plonge lui-même : il a un rôle actif. L’accident ne suffit donc pas. Il doit prouver une <b>faute</b> : matériel en mauvais état, absence de consignes, mauvaise surveillance.','L’école est responsable seulement si cette faute et le lien de causalité sont prouvés. L’action extracontractuelle est exclue par le <b>non-cumul</b>.'))}
<h3 class="ex-h">2. Raymond n’a pas payé l’acompte</h3><p>Le contrat prévoit un acompte avant les travaux. Raymond ne le verse pas. L’artisan refuse de commencer. Raymond veut le faire condamner.</p>
${SOL('Corrigé proposé','Les obligations sont <b>réciproques</b> et l’acompte était dû en premier. L’artisan utilise l’<b>exception d’inexécution</b> (art. 1219). Le non-paiement est assez grave. Raymond ne peut pas lui reprocher son refus.')}
<h3 class="ex-h">3. La vitrine de Mina</h3><p>Mina commande une vitrine à 800 €, livrée sous 7 jours. Un mois après, rien. Un concurrent en propose une à 500 €. Que peut-elle faire ?</p>
${SOL('Corrigé proposé','Le délai promis est une obligation de <b>résultat</b> : elle est violée.<br><b>Étape 1</b> : <b>mettre en demeure</b> le vendeur.<br><b>Étape 2, au choix</b> : <b>exécution forcée</b> si elle veut encore cette vitrine, ou <b>résolution</b> si le retard est assez grave. Le vendeur rend alors ce qu’elle a payé et elle achète ailleurs.<br><b>En plus</b> : dommages et intérêts si le retard lui a fait perdre des ventes. L’offre à 500 €, seule, ne justifie pas la rupture.')}
<h3 class="ex-h">4. La boutique de Murielle</h3><p>Murielle loue un local 50 € par mois, alors qu’il en vaut 1 500. Elle commande aussi 300 revues ordinaires. Elles brûlent chez le fournisseur avant d’être mises de côté pour elle.</p>
${SOL('Corrigé proposé','<b>Le loyer</b> : la contrepartie peut être jugée <b>dérisoire</b> (art. 1169). Le bailleur demande la nullité. Un prix bas ne suffit pas : il faut une contrepartie presque inexistante, ou une intention de donner.<br><b>Les revues</b> : ce sont des choses <b>fongibles</b>. Sans <b>individualisation</b>, ni la propriété ni les risques ne sont passés à Murielle. Le <b>fournisseur</b> supporte la perte et doit livrer d’autres revues.')}`)],
flashcards:[
K('Mots','Nullité ou résolution ?','Nullité : problème à la <b>formation</b>. Résolution : problème à l’<b>exécution</b>.'),
K('Mots','Résolution ou résiliation ?','La résiliation ne vaut que pour l’<b>avenir</b> (contrats successifs).'),
K('Mots','Qu’est-ce que la caducité ?','Un élément essentiel <b>disparaît</b> après la formation.'),
K('Nullité','Critère nullité absolue / relative ?','L’intérêt protégé : <b>général</b> ou <b>privé</b> (art. 1179).'),
K('Nullité','Qui peut demander la nullité relative ?','La <b>personne protégée</b> seulement.'),
K('Nullité','Délai pour agir en nullité ?','<b>5 ans</b>.'),
K('Nullité','Effet de la nullité ?','Contrat effacé <b>rétroactivement</b> et <b>restitutions</b>.'),
K('Inexécution','Les 5 sanctions de l’article 1217 ?','<b>Exception d’inexécution</b>, <b>exécution forcée</b>, <b>réduction du prix</b>, <b>résolution</b>, <b>dommages et intérêts</b>.'),
K('Inexécution','Qu’est-ce que l’exception d’inexécution ?','Suspendre sa prestation tant que l’autre <b>n’exécute pas</b> la sienne.'),
K('Inexécution','2 limites à l’exécution forcée ?','<b>Impossibilité</b> et coût <b>manifestement disproportionné</b>.'),
K('RC','Obligation de résultat ou de moyens ?','<b>Atteindre</b> le résultat, ou faire <b>de son mieux</b>.'),
K('RC','Quel dommage contractuel est réparé ?','En principe le dommage <b>prévisible</b> (art. 1231-3).'),
K('RC','Qu’est-ce qu’une clause pénale ?','Une somme fixée <b>à l’avance</b> en cas d’inexécution.'),
K('Excuses','Force majeure contractuelle ?','Hors du <b>contrôle</b>, <b>imprévisible</b>, <b>inévitable</b> (art. 1218).'),
K('Excuses','Force majeure ou imprévision ?','<b>Impossible</b>, ou possible mais <b>excessivement onéreux</b>.')],
S:[
{name:'Partie 1',desc:'La nullité',q:[
Q('La nullité sanctionne un problème de :',['livraison','formation','paiement','retard'],1),
Q('La vente d’un organe est frappée de :',['nullité relative','résiliation','nullité absolue','réduction du prix'],2),
Q('Qui peut demander la nullité pour dol ?',['Toute personne intéressée','La victime du dol','L’auteur du dol','Le ministère public'],1),
Q('Un contrat annulé est :',['valable jusqu’au jugement','censé n’avoir jamais existé','suspendu pendant 5 ans','transformé en donation'],1),
Q('Exécuter le contrat en connaissant le vice peut valoir :',['confirmation','résolution','caducité','mise en demeure'],0),
Q('L’action en nullité se prescrit en principe par :',['1 an','3 ans','5 ans','30 ans'],2)]},
{name:'Partie 2',desc:'L’inexécution',q:[
Q('Le client ne paie pas l’acompte dû. L’artisan suspend les travaux. C’est :',['une résolution judiciaire','une exception d’inexécution','une clause pénale','une nullité relative'],1),
Q('Un contrat de bail rompu pour loyers impayés est :',['annulé','caduc','résilié','confirmé'],2),
Q('Le médecin a en principe une obligation :',['de résultat','de moyens','de garantie totale','sans sanction'],1),
Q('Le dommage contractuel réparé est en principe :',['prévisible','imprévisible','moral uniquement','forfaitaire par nature'],0),
Q('Avant de demander l’exécution forcée, il faut :',['déposer plainte au commissariat','faire annuler le contrat','payer une amende','mettre en demeure le débiteur'],3),
Q('L’exécution devient ruineuse, mais reste possible. On pense à :',['la force majeure','l’imprévision','la caducité','l’état de nécessité'],1)]},
{name:'QCM final',desc:'Tout le chapitre',q:[
Q('Une peinture mal finie, que tu veux garder en payant moins : tu demandes',['la nullité','la résiliation du contrat','une réduction du prix','une confirmation'],2),
Q('La nullité relative protège :',['l’ordre public','un intérêt privé','l’intérêt général','les tiers seulement'],1),
Q('Une obligation de résultat est violée dès que :',['le résultat n’est pas atteint','la faute du débiteur est prouvée','le juge est saisi','le client est mécontent'],0),
Q('Le juge peut modifier une clause pénale :',['jamais, car le contrat tient lieu de loi','si elle est manifestement excessive','si le débiteur est étudiant','si elle est écrite à la main'],1),
Q('Les dommages et intérêts :',['excluent toute autre sanction','sont réservés aux contrats écrits','se cumulent avec une autre sanction','remplacent toujours l’exécution'],2),
Q('L’arrêt Canal de Craponne (1876) :',['refusait la révision du contrat','crée la notion de garde de la chose','annule les clauses abusives','définit la faute'],0),
Q('La force majeure contractuelle définitive :',['double les dommages et intérêts','oblige à payer une clause pénale','libère le débiteur','annule le contrat pour vice'],2),
Q('Un colis promis pour lundi n’arrive jamais. Le client agit en responsabilité :',['du fait personnel','contractuelle','du fait des choses','pénale'],1)]}]
}));
}
{
const {K,Q,T,R,X,P,E,D,N,G,FL,CP}=RJF;
/* ================= Boîte à outils ================= */
RJF.MK('respjur-ex','Boîte à outils','Réussir un cas pratique',()=>({id:'rjex',
sections:[
{id:'methode',title:'La méthode du cas pratique',html:`
<p>Un cas pratique ne demande pas ton opinion. Il demande une <b>déduction</b> : des faits et des règles vers la solution.</p>
${T(['Étape','Ce que tu écris','Formule utile'],[['1. <mark class="k">Faits</mark>','Résumé court, dans l’ordre, avec les mots du droit (« un commettant », « un mineur »)','« Une personne… »'],['2. <mark class="k">Question</mark>','Une question juridique, sans prénom','« Le gardien d’un animal échappé est-il responsable… ? »'],['3. <mark class="k">Majeure</mark>','La règle : article, conditions, arrêt','« Selon l’article 1243 du Code civil… »'],['4. <mark class="k">Mineure</mark>','<b>Chaque condition</b> vérifiée avec les faits','« En l’espèce… »'],['5. <mark class="k">Conclusion</mark>','La réponse à la question','« Par conséquent… »']])}
${X('Mots à éviter','« Je pense que », « selon moi », « c’est normal que ». Ne donne pas la solution avant de l’avoir justifiée. Utilise « donc », « ainsi », « il en résulte que ».')}
${R('L’ordre à suivre pour une responsabilité','<ol><li>Y a-t-il un <b>contrat</b> entre les parties ? Si oui et si le dommage vient de son inexécution : contractuelle.</li><li>Sinon, cherche le <b>fait générateur</b> : personnel, chose, autrui.</li><li>Vérifie le <b>dommage</b> et le <b>lien de causalité</b>.</li><li>Termine par l’<b>exonération</b> et la <b>réparation</b>.</li></ol>')}`},
{id:'regimes',title:'Tous les régimes en un tableau',html:`
${T(['Régime','Texte','Conditions propres','Faute à prouver ?'],[
['Fait personnel','1240, 1241','Faute','<b>Oui</b>'],
['Fait des choses','1242, al. 1','Chose, rôle actif, garde','Non'],
['Animaux','1243','Animal approprié, garde','Non'],
['Bâtiment en ruine','1244','Ruine, défaut d’entretien ou vice de construction','Non, mais origine à prouver'],
['Parents','1242, al. 4','Mineur, autorité parentale, simple fait','Non'],
['Commettant','1242, al. 5','Préposition, faute du préposé, dans les fonctions','Celle du <b>préposé</b>'],
['Principe général','1242, al. 1 (Blieck)','Établissement ou association, fait dommageable','Celle de l’auteur, souvent'],
['Voisinage','1253','Trouble au-delà des inconvénients normaux','Non'],
['Contrat, obligation de moyens','1231-1','Contrat, inexécution','<b>Oui</b>'],
['Contrat, obligation de résultat','1231-1','Contrat, résultat absent','Non']])}`},
{id:'arrets',title:'Les arrêts à connaître',html:`
${T(['Arrêt','Date','Idée'],[
['Clément-Bayard','3 août 1915','Abus du droit de propriété'],['Étang Napoléon','23 juin 1972','La propriété est perpétuelle'],['Image des biens','7 mai 2004','Pas de droit exclusif sur l’image de sa chose'],
['Teffaine','16 juin 1896','Principe général du fait des choses'],['Jand’heur','13 février 1930','Responsabilité sans faute du gardien'],['Franck','2 décembre 1941','Garde : usage, direction, contrôle'],
['Derguini, Lemaire, Gabillet','9 mai 1984','Le discernement de l’enfant ne compte pas'],['Bertrand','19 février 1997','Parents : responsabilité de plein droit'],['Levert','10 mai 2001','Un simple fait de l’enfant suffit'],['Blieck','29 mars 1991','Principe général du fait d’autrui'],['Costedoat','25 février 2000','Immunité du préposé'],['Cousin','14 décembre 2001','Exception : infraction intentionnelle'],
['Chronopost','22 octobre 1996','Clause contraire à l’obligation essentielle'],['Baldus','3 mai 2000','L’acheteur peut taire la valeur'],['Manoukian','26 novembre 2003','Rupture des pourparlers : pas les gains espérés'],['Canal de Craponne','6 mars 1876','Pas de révision, avant l’article 1195']])}`},
{id:'paires',title:'Les mots que l’on confond',html:`
${T(['A','B'],[['<b>Chose</b> : tout ce qui existe','<b>Bien</b> : chose appropriable'],['<b>Fongible</b> : remplaçable','<b>Consomptible</b> : détruit au premier usage'],['<b>Fruit</b> : substance intacte','<b>Produit</b> : substance entamée'],['<b>Possesseur</b> : corpus + animus','<b>Détenteur précaire</b> : corpus seul'],['<b>Abus de droit</b> : intention de nuire','<b>Trouble anormal</b> : sans faute'],['<b>Dommage</b> : l’atteinte','<b>Préjudice</b> : sa conséquence'],['<b>Commettant</b> : l’employeur','<b>Préposé</b> : le salarié'],['<b>Erreur</b> : seul','<b>Dol</b> : trompé'],['<b>Nullité</b> : formation','<b>Résolution</b> : exécution'],['<b>Résolution</b> : le contrat prend fin et peut être défait','<b>Résiliation</b> : pour l’avenir'],['<b>Force majeure</b> : impossible','<b>Imprévision</b> : trop onéreux']])}`},
{id:'maj',title:'Là où le droit s’écarte des supports',html:`
<ul>
<li><b>Cohabitation des parents</b> : condition supprimée (Ass. plén., 28 juin 2024, puis loi du 23 juin 2025).</li>
<li><b>Trouble anormal du voisinage</b> : désormais dans l’article 1253 (loi du 15 avril 2024).</li>
<li><b>Empiètement</b> : le juge cherche si une mesure plus légère que la démolition totale suffit (2016).</li>
<li><b>Gré à gré et adhésion</b> : définitions inversées dans le cours commun ; retiens l’article 1110.</li>
<li><b>Vente immobilière</b> : consensuelle en principe, l’acte notarié sert à la publicité.</li>
<li><b>Pourparlers</b> : article 1112, et non 112.</li>
<li><b>Chronopost</b> : 22 octobre 1996, et non 22 décembre.</li></ul>
${P('Que faire dans une copie ?','Donne la règle actuelle. Si le support enseigne encore l’ancienne condition, cite-la en une phrase et explique ce qui a changé.')}`}],
diagrams:G('La copie en cinq étapes','Garde toujours cet ordre.',FL([['Faits','qualifiés'],['Question','sans prénom'],['Majeure','la règle'],['Mineure','« En l’espèce »'],['Conclusion','« Par conséquent »','acc']]))+
G('Trouver le bon régime','De gauche à droite : contrat, puis fait générateur.',N('Dommage à réparer','',[N('Contrat entre les parties','inexécution',[N('Contractuelle','art. 1231-1')],'acc'),N('Pas de contrat','extracontractuelle',[N('Personnel','1240'),N('Choses','1242 al. 1, 1243, 1244'),N('Autrui','1242 al. 4 et 5, Blieck'),N('Voisinage','1253')],'acc')],'dark')),
extraTabs:[RJF.ARB('quelle','Quelle responsabilité ?','Trouve le fondement, puis ouvre le chapitre pour les conditions.',
{q:'Un contrat lie-t-il la victime et le responsable, et le dommage vient-il de son inexécution ?',o:[['Oui',{r:'Responsabilité contractuelle (art. 1231-1)',h:'Vérifie : contrat valable, inexécution, dommage prévisible, causalité. Obligation de moyens ou de résultat ? Voir le <a href="#respjur-11">chapitre 11</a>.'}],['Non',{q:'Qu’est-ce qui a causé le dommage ?',o:[['Le comportement du défendeur',{r:'Fait personnel (art. 1240)',h:'La victime prouve la faute. Voir le <a href="#respjur-4">chapitre 4</a>.'}],['Une chose',{q:'Laquelle ?',o:[['Un animal',{r:'Fait des animaux (art. 1243)',h:'Contre le gardien, de plein droit. Voir le <a href="#respjur-5">chapitre 5</a>.'}],['Un bâtiment qui s’effondre',{r:'Bâtiment en ruine (art. 1244)',h:'Contre le propriétaire, avec preuve du défaut d’entretien ou du vice.'}],['Autre chose',{r:'Fait des choses (art. 1242, al. 1)',h:'Contre le gardien. Rôle actif présumé si mouvement et contact.'}]]}],['Une autre personne',{q:'Qui est l’auteur direct ?',o:[['Un enfant mineur',{r:'Responsabilité des parents (art. 1242, al. 4)',h:'Simple fait de l’enfant. Voir le <a href="#respjur-6">chapitre 6</a>.'}],['Un salarié en mission',{r:'Responsabilité du commettant (art. 1242, al. 5)',h:'Faute du préposé, sans abus de fonction.'}],['Un joueur ou une personne accueillie',{r:'Principe général (Blieck)',h:'Contre l’association ou l’établissement.'}]]}],['Une gêne entre voisins',{r:'Trouble anormal (art. 1253) ou abus de droit',h:'Voir le <a href="#respjur-2">chapitre 2</a>.'}]]}]]},
[['Le colis perdu','Un transporteur payé par la victime perd son colis.',[0]],['Le ballon','Un ballon lancé par un enfant de 9 ans casse une vitre. La victime veut agir contre les parents.',[1,2,0]],['Le chien','Un chien échappé renverse un cycliste.',[1,1,0]],['Le livreur','Un livreur bouscule un passant pendant sa tournée.',[1,2,1]],['Le voisin bruyant','Un voisin utilise une scie toutes les nuits.',[1,3]]]),
TRI([{title:'Quel article ?',cats:['1240','1242','1231-1','1253'],items:[{t:'Fait personnel',c:0},{t:'Parents',c:1},{t:'Inexécution d’un contrat',c:2},{t:'Bruit excessif d’un voisin',c:3},{t:'Commettant',c:1},{t:'Fait des choses',c:1}]},
{title:'Majeure, mineure ou conclusion ?',cats:['Majeure','Mineure','Conclusion'],items:[{t:'« Selon l’article 1240 du Code civil… »',c:0},{t:'« En l’espèce, l’enfant a 5 ans »',c:1},{t:'« Par conséquent, les parents doivent réparer »',c:2},{t:'« Trois conditions sont nécessaires »',c:0}]}]),
APPTAB('Des questions courtes et un cas complet. Réponds à l’écrit avant d’ouvrir le corrigé.',`
<h3 class="ex-h">1. Dix questions courtes</h3>
<ol><li>Les attributs du droit de propriété</li><li>Les conditions de la possession utile</li><li>Les pouvoirs du gardien</li><li>Les conditions de la responsabilité du commettant</li><li>Les caractères du préjudice réparable</li><li>Les conditions de validité du contrat</li><li>Les vices du consentement</li><li>Les caractères de l’offre</li><li>Les sanctions de l’inexécution</li><li>Les trois types d’immeubles</li></ol>
${SOL('Réponses','<ol><li>Usus, fructus, abusus.</li><li>Continue, paisible, publique, non équivoque.</li><li>Usage, direction, contrôle.</li><li>Lien de préposition, faute du préposé, dans l’exercice des fonctions.</li><li>Certain, licite, personnel.</li><li>Consentement, capacité, contenu licite et certain.</li><li>Erreur, dol, violence.</li><li>Précise et ferme.</li><li>Exception d’inexécution, exécution forcée, réduction du prix, résolution, dommages et intérêts.</li><li>Par nature, par destination, par l’objet auquel ils s’appliquent.</li></ol>')}
<h3 class="ex-h">2. La friteuse</h3><p>Dans un restaurant, un cuisinier salarié oublie une friteuse allumée. L’incendie abîme la boutique voisine. Une cliente du restaurant est brûlée. Qui peut agir, contre qui, et comment ?</p>
${SOL('Corrigé proposé','<b>La boutique voisine</b> n’a pas de contrat avec le restaurant : responsabilité extracontractuelle.<ul><li><b>Employeur, fait du préposé</b> (art. 1242, al. 5) : salarié, faute de négligence, dans ses fonctions. Il est responsable.</li><li><b>Cuisinier</b> : protégé par l’arrêt Costedoat, car il est resté dans sa mission sans intention.</li></ul><b>Attention</b> : pour un incendie né chez quelqu’un, l’article 1242, alinéa 2, exige une <b>faute</b>. Le fait des choses ordinaire ne suffit pas.<br><b>La cliente</b> a un contrat avec le restaurant : responsabilité <b>contractuelle</b>, à cause du non-cumul. Son dommage est corporel ; elle peut demander ses frais, ses pertes de revenus et ses souffrances.')}`)],
flashcards:[
K('Méthode','Les 5 étapes du cas pratique ?','<b>Faits, question, majeure, mineure, conclusion</b>.'),
K('Méthode','Que contient la majeure ?','La <b>règle</b> : article, conditions, jurisprudence.'),
K('Méthode','Que contient la mineure ?','L’<b>application</b> de chaque condition aux faits.'),
K('Méthode','Premier réflexe devant un dommage ?','Chercher s’il existe un <b>contrat</b>.'),
K('Articles','Article 544 ?','Définition de la <b>propriété</b>.'),
K('Articles','Article 1128 ?','Conditions de <b>validité</b> du contrat.'),
K('Articles','Article 1217 ?','Sanctions de l’<b>inexécution</b>.'),
K('Articles','Article 1137 ?','Le <b>dol</b>.'),
K('Articles','Article 2276 ?','« En fait de meubles, la <b>possession vaut titre</b>. »'),
K('Articles','Article 1218 ?','La <b>force majeure</b> dans le contrat.'),
K('Arrêts','Jand’heur, 1930 ?','Gardien responsable <b>sans faute</b>.'),
K('Arrêts','Costedoat, 2000 ?','<b>Immunité</b> du préposé qui reste dans sa mission.')],
S:[
{name:'Partie 1',desc:'Méthode et articles',q:[
Q('« En l’espèce » introduit :',['la question','la majeure','la mineure','la conclusion'],2),
Q('La question de droit doit :',['reprendre tous les prénoms','être générale et juridique','donner déjà la réponse','résumer tous les faits'],1),
Q('L’article 1240 concerne :',['le fait personnel','la formation du contrat','les animaux','la propriété'],0),
Q('L’article 1128 concerne :',['l’inexécution du contrat','la validité du contrat','le dol','la possession'],1),
Q('Le premier réflexe devant un dommage est de chercher :',['un témoin','une infraction pénale','un contrat','une assurance'],2)]},
{name:'Partie 2',desc:'Arrêts',q:[
Q('L’arrêt Blieck concerne :',['le fait des choses','le fait d’autrui','le dol','la propriété'],1),
Q('L’arrêt Franck concerne :',['la garde','les parents','le contrat','la possession'],0),
Q('L’arrêt Baldus concerne :',['la force majeure','le voisinage','la réticence sur la valeur','la responsabilité des parents'],2),
Q('L’arrêt Costedoat protège :',['le commettant','le préposé','la victime','le propriétaire'],1),
Q('L’arrêt Clément-Bayard concerne :',['un ballon dirigeable','une montre mal affichée','un incendie','un colis'],0)]},
{name:'QCM final',desc:'Trouver le bon fondement',q:[
Q('Un pot de fleurs tombe d’un balcon sur un passant :',['art. 1242, al. 1','art. 1242, al. 4','art. 1244','art. 1253'],0),
Q('Ton chat griffe un visiteur :',['art. 1240','art. 1243','art. 1244','art. 1231-1'],1),
Q('Le menuisier livre une table bancale à son client :',['art. 1240','art. 1242','art. 1231-1','art. 1253'],2),
Q('Un salarié casse la vitre d’un tiers en travaillant. Contre l’employeur :',['art. 1242, al. 4','art. 1242, al. 5','art. 1243','art. 1112'],1),
Q('Un bar fait trembler les murs voisins chaque nuit :',['art. 1253','art. 1244','art. 1128','art. 2276'],0),
Q('Un vendeur ment sur l’état d’une voiture. L’acheteur veut annuler :',['art. 1137','art. 1195','art. 1217','art. 1253'],0),
Q('Une société rompt une négociation de mauvaise foi :',['art. 1103','art. 1112','art. 1217','art. 1242'],1),
Q('Un inconnu renverse son café sur ton ordinateur par maladresse :',['art. 1231-1','art. 1243','art. 1241','art. 1128'],2,'Négligence ou imprudence.')]}]
}));

/* ================= Examens blancs ================= */
const FIN=RJF.SER([
{name:'Entraînement 1',desc:'Chapitres 1 à 7 · biens et responsabilité · 20 questions',q:[
Q('Une statue scellée dans la niche d’un château, appartenant au propriétaire du château, est :',['un meuble par nature','un immeuble par destination','un immeuble par nature','un meuble par anticipation'],1),
Q('Une marque est :',['un meuble incorporel','un immeuble par l’objet','une chose commune','un meuble corporel'],0),
Q('Du blé vendu avant la moisson est :',['un immeuble par destination','un meuble par la loi','un meuble par anticipation','un produit incorporel'],2),
Q('Un tapis abandonné sur un trottoir est :',['une chose commune','une <i>res derelictae</i>','un trésor','un immeuble'],1),
Q('Le nu-propriétaire conserve :',['l’usus','le fructus','l’abusus','l’usus et le fructus'],2),
Q('Une haie plantée seulement pour priver le voisin de soleil évoque :',['l’abus de droit','l’expropriation','la mitoyenneté','l’accession'],0),
Q('Le trouble anormal du voisinage exige :',['une intention de nuire','une faute prouvée','une gêne excessive','un contrat de bail'],2),
Q('Les racines du voisin avancent dans ton sol. Tu peux :',['les couper toi-même','demander seulement un loyer','ne rien faire avant 30 ans','réclamer la propriété de l’arbre'],0),
Q('Une voiture d’occasion précise est vendue. Sauf clause, l’acheteur en devient propriétaire :',['à la livraison','au paiement complet','dès l’accord','après 14 jours'],2),
Q('Un squatteur sait que la maison n’est pas à lui. S’il possède utilement, il peut prescrire en :',['3 ans','10 ans','30 ans','5 ans'],2),
Q('Tu trouves par hasard des pièces anciennes enterrées chez ton voisin. En principe :',['elles sont toutes à toi','elles sont toutes au voisin','elles sont partagées','elles sont à la mairie'],2),
Q('La faute civile suppose toujours :',['une intention de nuire','un écart de conduite','un discernement','une infraction'],1),
Q('Un pompier casse une porte pour sauver un habitant. On invoque :',['la perte de chance','l’état de nécessité','l’abus de fonction','la garde'],1),
Q('Une échelle immobile, posée normalement contre un mur, est heurtée. Le gardien :',['est toujours responsable','est responsable si elle est à lui','n’est pas responsable','partage par moitié'],2),
Q('Tu prêtes ton vélo à un ami, qui blesse un piéton. Le gardien est :',['toi','ton ami','le piéton','le fabricant'],1),
Q('Une mère prouve qu’elle surveillait bien son fils mineur. Elle :',['est exonérée','reste responsable','paie la moitié','devient commettant'],1),
Q('Un salarié commet volontairement un vol pendant son service. Il :',['garde son immunité','perd son immunité','n’est plus préposé','est gardien'],1),
Q('Ne plus pouvoir jouer au football est un préjudice :',['esthétique','d’agrément','patrimonial','par ricochet'],1),
Q('La victime a commis une faute sans force majeure. La réparation est :',['réduite','supprimée','doublée','inchangée'],0),
Q('Le fait d’un tiers sans force majeure :',['exonère totalement le défendeur','exonère pour moitié','n’exonère pas envers la victime','annule le préjudice'],2)]},
{name:'Entraînement 2',desc:'Tout le cours · 24 questions',q:[
Q('L’usufruit d’un appartement est :',['un meuble par la loi','un immeuble par l’objet','un immeuble par nature','une chose commune'],1),
Q('Les loyers sont :',['des fruits civils','des produits','des fruits industriels','des choses communes'],0),
Q('Une construction empiète de 2 cm sur ton terrain. Tu demandes sa fin. C’est :',['un abus de droit','ton droit','une expropriation','un trouble anormal'],1),
Q('Un locataire occupe une maison depuis 40 ans. Il :',['est propriétaire','est propriétaire s’il est de bonne foi','est détenteur précaire','est usufruitier'],2),
Q('Un parasol mal fixé s’envole et blesse un baigneur. Le fondement contre le gardien est l’article :',['1231, al. 1','1242, al. 1','1243, al. 1','1244, al. 1'],1),
Q('Un enfant blesse un camarade. Ses parents divorcés exercent ensemble l’autorité parentale. Répondent :',['la mère seule','le père seul','les deux parents','aucun parent'],2),
Q('Une chance sur deux de réussir un concours a été perdue par accident. On répare :',['la moitié des frais du procès','une perte de chance','le gain total','rien, c’est incertain'],1),
Q('Le client d’un coiffeur est brûlé par un produit. Sa voie est :',['contractuelle','extracontractuelle au choix','pénale seulement','fermée'],0),
Q('Le contrat de travail est :',['unilatéral','synallagmatique','innommé et réel','gratuit'],1),
Q('Une donation signée sur un coin de table, sans notaire, est en principe :',['valable','nulle','résiliée','caduque'],1),
Q('« Je vends mon scooter, faire offre » est :',['une offre ferme','une invitation à négocier','une promesse unilatérale','une vente'],1),
Q('Le silence d’un client après un devis vaut en principe :',['acceptation','refus définitif et motivé','absence d’acceptation','contre-proposition'],2),
Q('Rompre sans raison valable, la veille de signer, une négociation menée de mauvaise foi engage :',['la responsabilité extracontractuelle','la responsabilité contractuelle de l’auteur','la responsabilité pénale','aucune responsabilité'],0),
Q('Le tiers acheteur ignorait le pacte de préférence. Le bénéficiaire peut obtenir :',['la nullité de la vente passée avec ce tiers','la substitution','des dommages et intérêts du promettant','une peine contre le tiers'],2),
Q('Acheter une copie en la croyant originale, sans mensonge, relève de :',['l’erreur','la violence','la lésion','la caducité'],0),
Q('Un agent immobilier cache volontairement une future autoroute devant la maison. C’est :',['une erreur sur la valeur','un dol','une violence','un aléa'],1),
Q('L’acheteur se tait sur sa propre estimation du prix. En principe :',['il y a dol','il n’y a pas de dol','il y a violence','la vente est caduque'],1),
Q('Le contrat signé sous la menace est frappé de :',['nullité relative','nullité absolue','résiliation','caducité'],0),
Q('Le vendeur ne livre pas une machine neuve. L’acheteur veut mettre fin à la vente. Il demande :',['la nullité','la résolution','la confirmation','la réduction du prix'],1),
Q('Un avocat perd un procès malgré un travail sérieux. Il :',['a forcément violé une obligation de résultat','n’a pas violé son obligation de moyens','doit rembourser le double','est gardien du dossier'],1),
Q('Une guerre imprévisible rend une livraison impossible. On invoque :',['l’imprévision','la force majeure','le dol','la confirmation'],1),
Q('Une clause pénale manifestement excessive peut être :',['modérée par le juge','doublée par le créancier','appliquée sans limite','transformée en offre'],0),
Q('Un mineur de 13 ans achète seul une moto. La nullité est :',['absolue','relative','impossible','automatique, sans juge ni accord'],1),
Q('L’exécution forcée est refusée si :',['le créancier la demande par écrit','elle est impossible','le contrat est oral','le débiteur est une société'],1)]}]);
QX.respjur={chapters:{},finals:FIN};
CH['respjur-final']=function(){const pool=[];M.courses.find(c=>c.id==='respjur').chapters.forEach(x=>{if(x.final)return;(CH[x.id]().qcmSeries||[]).forEach(s=>s.q.forEach(q=>pool.push({...q,src:x.label})))});FIN.forEach(s=>s.q.forEach(q=>pool.push(q)));return {id:'final-respjur',onlyQuiz:true,flashcards:[],qcm:[],qcmSeries:FIN,mixPool:pool,mixName:'Mélange du cours',mixDesc:'20 questions tirées des '+pool.length+' questions du cours'}};
}

/* ================= Fiches de révision A4 ================= */
Object.assign(ESS,{
'respjur-1':{idea:'Un <b>bien</b> est une chose appropriable. Le qualifier, c’est lui donner toutes ses étiquettes : meuble ou immeuble, fongible, consomptible, corporel.',blocks:[
{t:'Meubles et immeubles',k:'tab',head:['Type','Critère','Exemple'],rows:[['Immeuble par nature','fixité','terrain, arbre'],['Immeuble par destination','mobile, lié au fonds','tracteur de la ferme'],['Immeuble par l’objet','droit sur un immeuble','usufruit, servitude'],['Meuble par nature','déplaçable','voiture'],['Meuble par la loi','droit incorporel','créance, marque'],['Meuble par anticipation','bientôt détaché du sol','récolte vendue sur pied']]},
{t:'Immeuble par destination : 2 conditions',k:'flow',items:['Même propriétaire','Lien économique ou perpétuelle demeure','Immeuble']},
{t:'Autres distinctions',k:'def',items:[['Fongible','remplaçable (≠ corps certain)'],['Consomptible','détruit au premier usage'],['Corporel','matériel, que l’on peut toucher'],['Fruit / produit','substance intacte / entamée']]},
{t:'Choses non appropriées',k:'def',items:[['Communes','air, lumière'],['Res nullius','jamais appropriées : gibier'],['Res derelictae','abandonnées']]},
{t:'Droit réel ou personnel',k:'list',items:['<b>Réel</b> : sur une chose, opposable à tous, droit de suite et de préférence.','<b>Personnel</b> : contre un débiteur.','Hypothèque : immeuble. Gage : meuble.']},
{t:'Pièges',k:'trap',items:['Un tracteur chez le vendeur est un meuble ; à la ferme, un immeuble par destination.','Perdu ne veut pas dire abandonné.','Un animal est un être sensible, soumis au régime des biens.']}]},
'respjur-2':{idea:'La propriété (<b>art. 544</b>) donne trois pouvoirs (<b>usus, fructus, abusus</b>) et a trois caractères (<b>absolu, exclusif, perpétuel</b>), avec des limites.',blocks:[
{t:'Les 3 attributs',k:'def',items:[['Usus','utiliser, ou ne pas utiliser'],['Fructus','percevoir les fruits (naturels, industriels, civils)'],['Abusus','disposer : vendre, donner, détruire']]},
{t:'Les 3 caractères',k:'tab',head:['Caractère','Sens','Limites'],rows:[['Absolu','tout sauf l’interdit','loi, expropriation, voisinage'],['Exclusif','monopole','mitoyenneté, copropriété'],['Perpétuel','pas de perte par non-usage','possession d’un tiers']]},
{t:'Conflits de voisinage',k:'tab',head:['','Abus de droit','Trouble anormal'],rows:[['Source','Clément-Bayard, 1915','art. 1253'],['Preuve','intention de nuire + aucun intérêt','gêne excessive'],['Faute','oui','non']]},
{t:'Étendue',k:'list',items:['Le sol donne le <b>dessus</b> et le <b>dessous</b> (art. 552).','Branches : demander au voisin. Racines : couper soi-même.','Empiètement : suppression, même minime.']},
{t:'À citer',k:'list',items:['DDHC, art. 2 et 17 ; art. 545.','Étang Napoléon, 1972.','Image des biens, Ass. plén., 7 mai 2004.']},
{t:'Pièges',k:'trap',items:['Ne confonds pas attributs et caractères.','Antériorité : l’activité légale déjà présente est protégée.','Réclamer la fin d’un empiètement n’est jamais un abus.']}]},
'respjur-3':{idea:'On devient propriétaire par <b>contrat</b>, par <b>accession</b>, par <b>occupation</b> ou par une <b>possession</b> utile et prolongée.',blocks:[
{t:'Contrat',k:'list',items:['Transfert <b>dès l’accord</b> (art. 1196). Les risques suivent.','Retardé : clause, réserve de propriété, chose future, chose fongible.','Consommateur : risques à la <b>remise</b> du bien.']},
{t:'Construire chez autrui (art. 555)',k:'def',items:[['Bonne foi','garder et indemniser'],['Mauvaise foi','garder et indemniser, ou démolir aux frais du constructeur']]},
{t:'Possession',k:'flow',items:['Corpus + animus','Continue, paisible, publique, non équivoque','Délai','Propriété rétroactive']},
{t:'Délais',k:'tab',head:['Bien','Conditions','Délai'],rows:[['Meuble','bonne foi','immédiat'],['Meuble perdu ou volé','revendication','3 ans'],['Immeuble','bonne foi + juste titre','10 ans'],['Immeuble','possession utile seule','30 ans']]},
{t:'Aussi',k:'def',items:[['Trésor','moitié pour l’inventeur, moitié pour le fonds (716)'],['Revendication','action imprescriptible'],['Preuve','par tous moyens']]},
{t:'Pièges',k:'trap',items:['Le locataire est <b>détenteur précaire</b> : pas d’animus.','Le cadastre ne prouve pas seul la propriété.','La bonne foi s’apprécie au début de la possession.']}]},
'respjur-4':{idea:'La responsabilité civile <b>répare</b>. Sans contrat, celui qui commet une <b>faute</b> doit réparer le dommage qu’elle cause (<b>art. 1240</b>).',blocks:[
{t:'Pénale ou civile',k:'def',items:[['Pénale','punir ; textes stricts'],['Civile','réparer la victime'],['Contractuelle','inexécution d’un contrat'],['Extracontractuelle','tous les autres cas']]},
{t:'Les 3 conditions',k:'flow',items:['Fait générateur','Lien de causalité','Dommage']},
{t:'La faute',k:'list',items:['Écart avec une personne <b>raisonnable et avisée</b>.','Action, omission, négligence (1241).','Prouvée par la <b>victime</b>.','Discernement non exigé : enfant, trouble mental.']},
{t:'Faits justificatifs',k:'def',items:[['Ordre de la loi','acte imposé ou autorisé'],['État de nécessité','éviter un mal plus grave, proportionné'],['Légitime défense','immédiate, nécessaire, proportionnée'],['Consentement','dommage matériel seulement'],['Risques acceptés','sport ; inopposable au fait des choses depuis 2010']]},
{t:'Délais',k:'list',items:['5 ans en général.','10 ans pour un dommage corporel.']},
{t:'Pièges',k:'trap',items:['<b>Non-cumul</b> : si le contrat s’applique, pas de 1240.','Un enfant de 3 ans peut commettre une faute civile.','« Nous déclinons toute responsabilité » : sans effet hors contrat.']}]},
'respjur-5':{idea:'Le <b>gardien</b> d’une chose répond du dommage qu’elle cause, <b>sans faute</b> (<b>art. 1242, al. 1</b>).',blocks:[
{t:'Conditions',k:'flow',items:['Une chose','Un rôle actif','Un gardien','Dommage + causalité']},
{t:'Le rôle actif',k:'tab',head:['Chose','Contact','Pas de contact'],rows:[['En mouvement','présumé','anormalité à prouver'],['Inerte','anormalité à prouver','anormalité à prouver']]},
{t:'Le gardien (Franck, 1941)',k:'list',items:['<b>Usage, direction, contrôle</b>.','Propriétaire présumé gardien (présomption simple).','Transfert : prêt, vol.','Un <b>préposé</b> n’est jamais gardien.']},
{t:'Régimes spéciaux',k:'tab',head:['','Animaux','Ruine'],rows:[['Article','1243','1244'],['Responsable','gardien','propriétaire'],['Preuve en plus','aucune','défaut d’entretien ou vice']]},
{t:'Arrêts',k:'def',items:[['Teffaine 1896','principe général'],['Jand’heur 1930','plein droit'],['Gabillet 1984','un enfant peut être gardien'],['Oxygène liquide 1956','structure et comportement']]},
{t:'Pièges',k:'trap',items:['Une tuile n’est pas une ruine.','Anormalité : état, position, dangerosité.','Véhicule à moteur : loi de 1985.']}]},
'respjur-6':{idea:'On répond parfois du dommage causé par <b>une autre personne</b> : parents, commettant, et depuis <b>Blieck</b> (1991) d’autres responsables.',blocks:[
{t:'Trois régimes',k:'tab',head:['','Parents','Commettant','Principe général'],rows:[['Texte','1242, al. 4','1242, al. 5','1242, al. 1'],['Lien','autorité parentale','préposition','établissement, association'],['Auteur','simple fait du mineur','faute du préposé','fait dommageable'],['L’auteur répond aussi ?','oui, s’il est fautif','non, sauf exception','oui, s’il est fautif']]},
{t:'Commettant',k:'def',items:[['Costedoat, 2000','préposé protégé dans sa mission'],['Cousin, 2001','sauf infraction intentionnelle'],['Abus de fonction','sans autorisation + but étranger + hors fonctions']]},
{t:'Parents',k:'list',items:['Levert, 2001 : pas de faute de l’enfant.','Bertrand, 1997 : exonération par force majeure ou faute de la victime.','Responsabilité <b>solidaire</b>.']},
{t:'Mise à jour',k:'list',items:['La <b>cohabitation</b> n’est plus exigée : Ass. plén., 28 juin 2024, puis loi du 23 juin 2025.']},
{t:'Autres',k:'def',items:[['Instituteur','faute à prouver, action contre l’État'],['Artisan','faute présumée'],['Club sportif','violation des règles du jeu']]},
{t:'Pièges',k:'trap',items:['Grands-parents, oncles, tantes : seulement leur <b>propre</b> faute.','Une bonne éducation n’exonère pas.']}]},
'respjur-7':{idea:'Il faut un <b>préjudice</b> réparable et un <b>lien de causalité</b>. Un fait extérieur peut exonérer le responsable.',blocks:[
{t:'Dommage et préjudice',k:'def',items:[['Dommage','l’atteinte : matériel ou corporel'],['Préjudice','sa conséquence : patrimonial ou extrapatrimonial'],['Réparation','intégrale : en nature ou par équivalent']]},
{t:'Préjudices moraux',k:'list',items:['Souffrances endurées, esthétique, <b>agrément</b> (loisir), établissement (famille), affection (proche).']},
{t:'3 caractères',k:'def',items:[['Certain','actuel ou futur certain ; perte de chance réelle'],['Licite','pas de gain illégal'],['Personnel','victime directe ou par ricochet']]},
{t:'Causalité',k:'def',items:[['Équivalence','tout ce sans quoi rien ne serait arrivé'],['Adéquate','ce qui devait normalement causer le dommage'],['Preuve','par la victime, par tous moyens']]},
{t:'Exonération',k:'tab',head:['Cause','Force majeure','Sinon'],rows:[['Nature','totale','aucune'],['Tiers','totale','aucune ; in solidum puis recours'],['Victime fautive','totale','partielle']]},
{t:'Pièges',k:'trap',items:['Force majeure : <b>extérieure, imprévisible, irrésistible</b>, les trois.','Pas de dommages punitifs en France.','Perte de chance : jamais le gain entier.']}]},
'respjur-8':{idea:'Le contrat est un <b>accord de volontés</b> qui crée des obligations (<b>art. 1101</b>). Il est valable avec un <b>consentement</b>, la <b>capacité</b> et un <b>contenu licite et certain</b>.',blocks:[
{t:'Principes',k:'def',items:[['Liberté (1102)','avec qui, sur quoi, comment'],['Force obligatoire (1103)','le contrat fait loi'],['Bonne foi (1104)','du début à la fin'],['Effet relatif (1199)','seulement les parties']]},
{t:'Classer un contrat',k:'tab',head:['A','B'],rows:[['Nommé','Innommé'],['Synallagmatique','Unilatéral'],['Onéreux','Gratuit'],['Commutatif','Aléatoire'],['Consensuel','Solennel ou réel'],['Gré à gré (négociable)','Adhésion (imposé)'],['Cadre','Application'],['Instantané','Successif']]},
{t:'Validité (1128)',k:'list',items:['Consentement réel et non vicié.','Capacité : ni mineur non émancipé, ni majeur protégé, sauf <b>acte courant</b>.','Contenu licite, possible, déterminé ou déterminable.']},
{t:'Clauses écartées',k:'def',items:[['1170','vide l’obligation essentielle (Chronopost)'],['1171','déséquilibre significatif, contrat d’adhésion']]},
{t:'Condition ou terme',k:'def',items:[['Condition','futur <b>incertain</b>'],['Terme','futur <b>certain</b>']]},
{t:'Pièges',k:'trap',items:['Contrat unilatéral : deux volontés, un seul obligé.','La vente est consensuelle, même sans écrit.','Prix élevé ne veut pas dire contrat nul.']}]},
'respjur-9':{idea:'Le contrat naît quand une <b>offre</b> précise et ferme rencontre une <b>acceptation</b> pure et simple. Avant, on négocie librement, de <b>bonne foi</b>.',blocks:[
{t:'Le chemin',k:'flow',items:['Pourparlers','Avant-contrat','Offre','Acceptation reçue','Contrat']},
{t:'Pourparlers (1112)',k:'list',items:['Rupture libre, sauf <b>abus</b>.','Responsabilité <b>extracontractuelle</b>.','On répare les frais, pas les gains espérés (Manoukian, 2003).']},
{t:'Avant-contrats',k:'def',items:[['Préférence (1123)','proposer en priorité'],['Promesse unilatérale (1124)','l’un a déjà dit oui, l’autre a une option'],['Promesse synallagmatique','les deux s’engagent : vaut vente']]},
{t:'Offre',k:'tab',head:['Moment du retrait','Effet'],rows:[['Avant réception','libre'],['Pendant le délai','pas de contrat, mais faute'],['Après le délai','offre caduque']]},
{t:'Acceptation',k:'list',items:['Pure et simple, sinon <b>contre-proposition</b>.','Le silence ne vaut pas acceptation (1120).','Contrat formé à la <b>réception</b> (1121).']},
{t:'Pièges',k:'trap',items:['Offre retirée trop tôt : pas de vente forcée.','Promesse unilatérale : se rétracter ne bloque pas le contrat.','Substitution : le tiers savait pour le pacte <b>et</b> l’intention.']}]},
'respjur-10':{idea:'Le consentement est vicié par l’<b>erreur</b>, le <b>dol</b> ou la <b>violence</b>, si le vice a été <b>déterminant</b>. Sanction : <b>nullité relative</b>.',blocks:[
{t:'Trois vices',k:'tab',head:['Erreur','Dol','Violence'],rows:[['je me trompe','on me trompe','on me force'],['1132','1137','1140'],['excusable, qualité essentielle','manœuvre, mensonge ou silence + intention','menace ou abus de dépendance']]},
{t:'Quelle erreur annule ?',k:'def',items:[['Oui','qualités essentielles ; personne si <i>intuitu personae</i>'],['Non','valeur, simple motif, aléa accepté, erreur inexcusable']]},
{t:'Le dol en plus',k:'list',items:['L’erreur provoquée est <b>toujours excusable</b> (1139).','Même sur la valeur ou le motif.','Dommages et intérêts possibles.']},
{t:'Dépendance (1143)',k:'flow',items:['Dépendance','Abus','Avantage manifestement excessif']},
{t:'Délai',k:'list',items:['5 ans depuis la <b>découverte</b> (erreur, dol) ou la <b>fin</b> (violence).']},
{t:'Pièges',k:'trap',items:['Baldus, 2000 : l’acheteur peut taire son estimation.','Menacer d’un procès est permis, sauf abus.','Se tromper de bonne foi n’est pas un dol.']}]},
'respjur-11':{idea:'Problème à la <b>formation</b> : <b>nullité</b>. Problème à l’<b>exécution</b> : les sanctions de l’<b>article 1217</b>.',blocks:[
{t:'Nullité',k:'tab',head:['','Absolue','Relative'],rows:[['Protège','intérêt général','intérêt privé'],['Exemple','contenu illicite','vice, incapacité'],['Agit','tout intéressé','personne protégée'],['Délai','5 ans','5 ans']]},
{t:'5 sanctions (1217)',k:'def',items:[['Exception d’inexécution','j’arrête tant que tu n’exécutes pas'],['Exécution forcée','sauf impossible ou disproportionnée'],['Réduction du prix','je garde, je paie moins'],['Résolution','fin du contrat'],['Dommages et intérêts','cumulables avec les autres']]},
{t:'Responsabilité contractuelle',k:'flow',items:['Contrat valable','Inexécution','Dommage prévisible','Causalité']},
{t:'Obligations',k:'def',items:[['De résultat','résultat absent = inexécution'],['De moyens','la victime prouve la faute']]},
{t:'Circonstances',k:'def',items:[['Force majeure (1218)','impossible : libère'],['Imprévision (1195)','trop onéreux : renégocier, puis juge']]},
{t:'Pièges',k:'trap',items:['Résolution ≠ résiliation (avenir seulement).','Mise en demeure avant d’agir.','Clause pénale : modifiable si manifestement excessive ou dérisoire.']}]},
'respjur-ex':{idea:'Un cas pratique se résout par <b>déduction</b> : une règle, des faits, une conclusion. Commence toujours par chercher un <b>contrat</b>.',blocks:[
{t:'La copie',k:'flow',items:['Faits qualifiés','Question','Majeure : la règle','Mineure : en l’espèce','Conclusion']},
{t:'Quel fondement ?',k:'tab',head:['Situation','Article'],rows:[['Contrat mal exécuté','1231-1'],['Faute, négligence','1240, 1241'],['Chose','1242, al. 1'],['Animal','1243'],['Bâtiment en ruine','1244'],['Enfant mineur','1242, al. 4'],['Salarié','1242, al. 5'],['Voisinage','1253']]},
{t:'Articles du contrat',k:'def',items:[['1101','définition'],['1112','pourparlers'],['1114 à 1121','offre, acceptation'],['1128','validité'],['1130','vices'],['1178, 1179','nullité'],['1217','inexécution']]},
{t:'Articles de la propriété',k:'def',items:[['544, 545','propriété, expropriation'],['552','dessus et dessous'],['555','construire chez autrui'],['2272, 2276','prescription, meubles']]},
{t:'Écrire juste',k:'list',items:['Oui : « donc », « ainsi », « par conséquent ».','Non : « je pense », « selon moi ».','Vérifie <b>chaque condition</b>, même évidente.']},
{t:'Pièges',k:'trap',items:['Cohabitation des parents : supprimée.','Gré à gré = négociable ; adhésion = imposé.','Une tuile isolée : 1242, pas 1244.']}]}
});
