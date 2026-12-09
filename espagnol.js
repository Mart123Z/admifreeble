/* LV1 Espagnol (Español Nivel 3 · S1 2026-2027) : composants communs (bouton ES/FR, exercices à trous, examen blanc),
   fabriques CH["espagnol-…"] et fiches ESS. Chargé après le script principal de index.html (META et le cours sont dans index.html). */
/* ===== Español N3 : composants communs (bouton ES/FR, accent, exercices à trous, examen) =====
   Autonome et idempotent : injecte son CSS et le bouton de langue, n'utilise que les variables du moteur. */
(function(){
if(window.ESP&&window.ESP.v===1)return;
const ESP=window.ESP={v:1};
const LSK='esp-lang';
const getL=()=>{try{return localStorage.getItem(LSK)||'es'}catch(e){return 'es'}};
const setL=l=>{try{localStorage.setItem(LSK,l)}catch(e){}};
/* T = texte bilingue en ligne, B = bloc bilingue */
window.T=(es,fr)=>`<span class="L-es" lang="es">${es}</span><span class="L-fr" lang="fr">${fr}</span>`;
window.B=(es,fr)=>`<div class="L-es" lang="es">${es}</div><div class="L-fr" lang="fr">${fr}</div>`;
const CSS=`
html[data-course="espagnol"]{--accent:#A3172C;--accent-soft:#F8E4E6;--accent-ink:#FFFFFF}
@media (prefers-color-scheme:dark){html[data-course="espagnol"]:not([data-theme="light"]){--accent:#F08A92;--accent-soft:#3A1A1E;--accent-ink:#2A0A0E}}
html[data-course="espagnol"][data-theme="dark"]{--accent:#F08A92;--accent-soft:#3A1A1E;--accent-ink:#2A0A0E}
html:not([data-lang="fr"]) .L-fr{display:none!important}
html[data-lang="fr"] .L-es{display:none!important}
.ghlang.esl{display:inline-flex;align-items:stretch;border:1px solid var(--line);border-radius:999px;overflow:hidden;background:var(--surface);flex:none;vertical-align:middle;margin:2px 0 4px;color:inherit;font-size:inherit}
.ghlang.esl button{border:0;background:none;padding:4px 10px;font:600 11.5px/1.2 var(--f-mono);letter-spacing:.06em;color:var(--muted);cursor:pointer;min-height:26px}
.ghlang.esl button+button{border-left:1px solid var(--line)}
.ghlang.esl button[aria-pressed="true"]{background:var(--c-lv1,var(--accent));color:#fff;cursor:default}
@media (prefers-color-scheme:dark){:root:not([data-theme="light"]) .ghlang.esl button[aria-pressed="true"]{color:#06222C}}
:root[data-theme="dark"] .ghlang.esl button[aria-pressed="true"]{color:#06222C}
.ghlang.esl button:focus-visible{outline:2px solid var(--accent);outline-offset:-2px}
.esl-bar{position:absolute;top:0;right:96px;z-index:5}.esl-bar .ghlang.esl{margin:0}.esl-bar .ghlang.esl button{min-height:29px}
@media print{.ghlang.esl{display:none}}
.ess-idea .L-es b:first-child,.ess-idea .L-fr b:first-child{display:inline;font-size:inherit;letter-spacing:normal;text-transform:none;color:inherit;margin:0}
.dr{background:var(--surface);border:1px solid var(--line);border-radius:14px;padding:14px 16px 16px;margin:0 0 20px}
.dr h3{font-family:var(--f-display);font-size:20px;margin:0 0 4px}
.dr .ins{color:var(--muted);font-size:14px;margin:0 0 10px}
.dr ol{margin:0;padding-left:22px}.dr li{margin:0 0 10px;line-height:1.9}
.dr input.g{font:inherit;color:var(--ink);background:var(--paper);border:1px solid var(--line);border-bottom:2px solid var(--accent);border-radius:6px;padding:2px 8px;min-width:90px;width:auto;max-width:100%}
.dr select.g{font:inherit;color:var(--ink);background:var(--paper);border:1px solid var(--line);border-radius:6px;padding:3px 6px;max-width:100%}
.dr input.g.ok,.dr select.g.ok{border-color:var(--ok);background:var(--ok-soft)}
.dr input.g.ko,.dr select.g.ko{border-color:var(--bad);background:var(--bad-soft)}
.dr input.g.tl{border-color:var(--gold);background:var(--gold-soft)}
.dr .fb{display:block;font-size:13.5px;color:var(--muted);line-height:1.45}
.dr .fb b{color:var(--ink)}
.dr .bar{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-top:8px}
.dr .res{font-weight:600}
.dr .tf{display:inline-flex;gap:6px;margin-left:6px}.dr .tf button{border:1px solid var(--line);background:var(--paper);border-radius:8px;padding:2px 10px;cursor:pointer}
.dr .tf button[aria-pressed="true"]{background:var(--accent);color:var(--accent-ink);border-color:var(--accent)}
.dr textarea{width:100%;min-height:70px;font:inherit;color:var(--ink);background:var(--paper);border:1px solid var(--line);border-radius:8px;padding:8px}
.rd{background:var(--paper);border:1px solid var(--line);border-left:4px solid var(--accent);border-radius:10px;padding:14px 18px;margin:0 0 14px;font-family:var(--f-display);font-size:17px;line-height:1.6}
.rd h4{margin:0 0 8px;font-size:20px}
.xm-head{display:flex;flex-wrap:wrap;gap:10px;align-items:center;justify-content:space-between;background:var(--surface);border:1px solid var(--line);border-radius:14px;padding:12px 16px;margin:0 0 18px;position:sticky;top:8px;z-index:5}
.xm-head .timer{font-family:var(--f-mono);font-size:22px}
.xm-score{font-family:var(--f-display);font-size:28px}
.pts{float:right;font-family:var(--f-mono);font-size:12.5px;color:var(--muted)}
.vt{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:8px;margin:0 0 16px}
.vt div{background:var(--surface);border:1px solid var(--line);border-radius:10px;padding:8px 10px;font-size:14.5px}
.vt div b{display:block}
@media (max-width:600px){.dg .cols{grid-template-columns:1fr 1fr!important}.dr input.g{max-width:100%}}.vt div small{color:var(--muted)}
`;
if(typeof document!=='undefined'){
  if(!document.getElementById('esp-css')){const st=document.createElement('style');st.id='esp-css';st.textContent=CSS;document.head.appendChild(st);}
  document.documentElement.dataset.lang=getL();
  const sync=()=>document.querySelectorAll('[data-esl]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.esl===document.documentElement.dataset.lang)));
  document.addEventListener('click',e=>{const b=e.target.closest('[data-esl]');if(!b)return;e.preventDefault();const l=b.dataset.esl;if(l===document.documentElement.dataset.lang)return;document.documentElement.dataset.lang=l;setL(l);sync();},true);
  /* page autonome (hors site) : la pastille se place en haut, dans l'en-tête du chapitre */
  const place=()=>{if(document.querySelector('.crumbs')||document.querySelector('[data-esl]'))return;const th=document.querySelector('button.theme');if(th){const w=document.createElement('div');w.className='esl-bar';w.innerHTML=ESP.btn();th.parentNode.insertBefore(w,th);requestAnimationFrame(()=>{w.style.right=(th.offsetWidth+8)+'px'});}};
  ESP.place=place;
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',()=>setTimeout(place,50));else setTimeout(place,50);
}
ESP.btn=function(){const L=getL();return '<span class="ghlang esl" role="group" aria-label="Idioma / Langue">'+['es','fr'].map(l=>'<button type="button" data-esl="'+l+'" aria-pressed="'+(l===L)+'" title="'+(l==='es'?'Versión en español':'Version française')+'">'+l.toUpperCase()+'</button>').join('')+'</span>'};
/* ---------- normalisation des réponses ---------- */
const norm=s=>String(s).toLowerCase().replace(/[¿?¡!.,;:«»"()]/g,' ').replace(/\s+/g,' ').trim();
const noacc=s=>s.normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/ñ/g,'n');
ESP.judge=(val,ans)=>{const v=norm(val);if(!v)return 'empty';const A=ans.map(norm);if(A.includes(v))return 'ok';if(A.map(noacc).includes(noacc(v)))return 'tl';return 'ko';};
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;');
let uid=0;
/* ---------- un exercice (trous, listes, vrai/faux, réponse libre) ----------
 items : {q:'texte avec ___', a:['réponse',...], x:'explication'}   → champ texte
         {q:'texte avec ___', o:['a','b','c'], a:1, x:''}           → liste déroulante
         {q:'affirmation', tf:true|false, x:''}                     → vrai / faux
         {q:'question ouverte', m:'réponse modèle'}                 → réponse libre (non notée) */
ESP.set=(title,ins,items,opt)=>{opt=opt||{};const id='d'+(++uid);ESP['_'+id]=items;
  const li=items.map((it,k)=>{let q=it.q;let f;
    if(it.o){f=`<select class="g" data-k="${k}"><option value="">…</option>${it.o.map((o,j)=>`<option value="${j}">${o}</option>`).join('')}</select>`;}
    else if(it.tf!==undefined){f=`<span class="tf" data-k="${k}"><button type="button" data-v="1">${T('Verdadero','Vrai')}</button><button type="button" data-v="0">${T('Falso','Faux')}</button></span>`;}
    else if(it.m){return `<li>${q}<textarea data-k="${k}" aria-label="Réponse"></textarea><span class="fb" data-f="${k}"></span></li>`;}
    else{const w=Math.max(90,Math.min(320,(Math.max(...it.a.map(x=>x.length))+3)*10));f=`<input class="g" data-k="${k}" style="width:${w}px" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Réponse">`;}
    q=q.includes('___')?q.replace('___',f):q+' '+f;
    return `<li>${q}<span class="fb" data-f="${k}"></span></li>`}).join('');
  return `<div class="dr" id="${id}" data-pts="${opt.pts||''}">${opt.pts?`<span class="pts">${opt.pts} pts</span>`:''}<h3>${title}</h3>${ins?`<p class="ins">${ins}</p>`:''}<ol>${li}</ol>${opt.noBtn?'':`<div class="bar"><button type="button" class="btn pri" onclick="ESP.check('${id}')">${T('Corregir','Corriger')}</button><button type="button" class="btn" onclick="ESP.reset('${id}')">${T('Borrar','Effacer')}</button><span class="res"></span></div>`}</div>`};
if(typeof document!=='undefined')document.addEventListener('click',e=>{const b=e.target.closest('.dr .tf button');if(!b)return;b.parentNode.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));});
ESP.check=id=>{const el=document.getElementById(id),items=ESP['_'+id];let ok=0,n=0;
  items.forEach((it,k)=>{const fb=el.querySelector(`[data-f="${k}"]`);
    if(it.m){fb.innerHTML=`<b>${T('Modelo','Modèle')} :</b> ${it.m}`;return;}
    n++;let r,good;
    if(it.o){const s=el.querySelector(`select[data-k="${k}"]`);r=s.value===''?'empty':(+s.value===it.a?'ok':'ko');good=it.o[it.a];s.classList.remove('ok','ko');s.classList.add(r==='ok'?'ok':'ko');}
    else if(it.tf!==undefined){const p=el.querySelector(`.tf[data-k="${k}"] [aria-pressed="true"]`);r=!p?'empty':((p.dataset.v==='1')===it.tf?'ok':'ko');good=it.tf?T('Verdadero','Vrai'):T('Falso','Faux');}
    else{const i=el.querySelector(`input[data-k="${k}"]`);r=ESP.judge(i.value,it.a);good=it.a[0];i.classList.remove('ok','ko','tl');i.classList.add(r==='ok'?'ok':r==='tl'?'tl':'ko');}
    if(r==='ok')ok++;
    fb.innerHTML=(r==='ok'?'✓ ':r==='tl'?`≈ ${T('Ojo con la tilde','Attention à l’accent')} : <b>${good}</b> `:`✗ <b>${good}</b> `)+(it.x?'— '+it.x:'');});
  const res=el.querySelector('.res');if(res)res.textContent=n?`${ok} / ${n}`:'';return {ok,n};};
ESP.reset=id=>{const el=document.getElementById(id);el.querySelectorAll('input.g').forEach(i=>{i.value='';i.classList.remove('ok','ko','tl')});el.querySelectorAll('select.g').forEach(s=>{s.value='';s.classList.remove('ok','ko')});el.querySelectorAll('textarea').forEach(t=>t.value='');el.querySelectorAll('.tf button').forEach(b=>b.setAttribute('aria-pressed','false'));el.querySelectorAll('.fb').forEach(f=>f.innerHTML='');const r=el.querySelector('.res');if(r)r.textContent='';};
/* onglet générique */
ESP.tab=(id,label,fn)=>({id,label,render(p){p.innerHTML=`<div class="prose" style="max-width:900px">${fn()}</div>`;}});
/* ---------- examen blanc chronométré ---------- */
ESP.exams={};
ESP.exam=(key,X)=>{ESP.exams[key]=X;const parts=X.parts.map(pt=>pt.read?`<div class="rd">${pt.read}</div>`:ESP.set(pt.t,pt.ins,pt.items,{pts:pt.pts,noBtn:true})).join('');
  return `<div class="xm" id="xm-${key}"><div class="xm-head"><div><b>${X.title}</b><br><small style="color:var(--muted)">${T('1 h 30 · gramática, vocabulario y comprensión lectora · nota sobre 20','1 h 30 · grammaire, vocabulaire et compréhension écrite · note sur 20')}</small></div><span class="timer">90:00</span><span style="display:flex;gap:8px;flex-wrap:wrap"><button type="button" class="btn" onclick="ESP.timer('${key}',this)">${T('Iniciar el cronómetro','Lancer le chrono')}</button><button type="button" class="btn pri" onclick="ESP.grade('${key}')">${T('Corregir el examen','Corriger l’examen')}</button><button type="button" class="btn" onclick="ESP.resetX('${key}')">${T('Reiniciar','Recommencer')}</button></span></div><div class="xm-out"></div>${parts}</div>`};
ESP.timer=(key,b)=>{const root=document.getElementById('xm-'+key),t=root.querySelector('.timer');if(ESP['_t'+key]){clearInterval(ESP['_t'+key]);ESP['_t'+key]=0;b.innerHTML=T('Reanudar','Reprendre');return;}
  let s=ESP['_s'+key]??5400;b.innerHTML=T('Pausa','Pause');ESP['_t'+key]=setInterval(()=>{s--;ESP['_s'+key]=s;t.textContent=String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0');if(s<=0){clearInterval(ESP['_t'+key]);ESP['_t'+key]=0;t.textContent='00:00';ESP.grade(key);}},1000);};
ESP.grade=key=>{const root=document.getElementById('xm-'+key);let tot=0,max=0;const rows=[];
  root.querySelectorAll('.dr').forEach(d=>{const r=ESP.check(d.id);const pts=+d.dataset.pts||0;if(!r.n)return;const g=pts*r.ok/r.n;tot+=g;max+=pts;rows.push(`<tr><td>${d.querySelector('h3').innerHTML}</td><td>${r.ok}/${r.n}</td><td>${g.toFixed(1)} / ${pts}</td></tr>`)});
  const n20=max?20*tot/max:0;
  root.querySelector('.xm-out').innerHTML=`<div class="box retenir"><b class="t">${T('Resultado','Résultat')}</b><div class="xm-score">${n20.toFixed(1)} / 20</div><div class="tbl"><table><tr><th>${T('Parte','Partie')}</th><th>${T('Aciertos','Bonnes réponses')}</th><th>Points</th></tr>${rows.join('')}</table></div><p>${T('Las respuestas correctas aparecen debajo de cada pregunta. Las preguntas abiertas no se puntúan: compara con el modelo.','Les bonnes réponses s’affichent sous chaque question. Les questions ouvertes ne sont pas notées : compare avec le modèle.')}</p></div>`;
  root.querySelector('.xm-out').scrollIntoView({behavior:'smooth',block:'start'});};
ESP.resetX=key=>{const root=document.getElementById('xm-'+key);root.querySelectorAll('.dr').forEach(d=>ESP.reset(d.id));root.querySelector('.xm-out').innerHTML='';clearInterval(ESP['_t'+key]);ESP['_t'+key]=0;ESP['_s'+key]=5400;root.querySelector('.timer').textContent='90:00';};
})();

CH["espagnol-4"]=function(){const F=(function(){window.__SC=undefined;window.__TRI=undefined;window.FICHE=undefined;window.__SERIES=undefined;
window.FICHE={
id:'esp4',
sections:[
{id:'familia',title:T('1. La familia','1. La famille'),html:`
${B(`<p>Para <mark class="k">hablar de la familia</mark> usamos el verbo <b>tener</b> (<i>tengo dos hermanos</i>), el verbo <b>llamarse</b> (<i>mi madre se llama Luisa</i>) y los <b>posesivos</b> (<i>mi, tu, su…</i>).</p>`,`<p>Pour <mark class="k">parler de la famille</mark>, on utilise <b>tener</b> (<i>tengo dos hermanos</i> = j’ai deux frères), <b>llamarse</b> (<i>mi madre se llama Luisa</i>) et les <b>possessifs</b> (<i>mi, tu, su…</i>).</p>`)}
<div class="tbl"><table><tr><th>${T('Masculino','Masculin')}</th><th>${T('Femenino','Féminin')}</th><th>${T('Significado','Sens')}</th></tr>
<tr><td>el padre</td><td>la madre</td><td>${T('los padres = padre + madre','père / mère · <i>los padres</i> = les parents')}</td></tr>
<tr><td>el hermano (mayor / menor)</td><td>la hermana</td><td>${T('mayor = nacido antes, menor = nacido después','frère / sœur (aîné·e / cadet·te)')}</td></tr>
<tr><td>el abuelo</td><td>la abuela</td><td>${T('padre o madre de tus padres','grand-père / grand-mère')}</td></tr>
<tr><td>el tío</td><td>la tía</td><td>${T('hermano/a de tu padre o madre','oncle / tante')}</td></tr>
<tr><td>el primo</td><td>la prima</td><td>${T('hijo/a de tus tíos','cousin / cousine')}</td></tr>
<tr><td>el sobrino</td><td>la sobrina</td><td>${T('hijo/a de tu hermano/a','neveu / nièce')}</td></tr>
<tr><td>el nieto</td><td>la nieta</td><td>${T('hijo/a de tu hijo/a','petit-fils / petite-fille')}</td></tr>
<tr><td>el hijo</td><td>la hija</td><td>${T('','fils / fille')}</td></tr>
<tr><td>el marido / el esposo</td><td>la mujer / la esposa</td><td>${T('','mari / femme (épouse)')}</td></tr>
<tr><td>el novio</td><td>la novia</td><td>${T('pareja sin casarse','petit ami / petite amie (aussi : fiancé·e le jour du mariage)')}</td></tr>
<tr><td>el prometido</td><td>la prometida</td><td>${T('con compromiso de boda','fiancé / fiancée')}</td></tr>
<tr><td colspan="2">la pareja</td><td>${T('el compañero sentimental','le / la partenaire, le couple')}</td></tr>
<tr><td>el cuñado</td><td>la cuñada</td><td>${T('hermano/a de tu pareja, o pareja de tu hermano/a','beau-frère / belle-sœur')}</td></tr>
<tr><td>el suegro</td><td>la suegra</td><td>${T('padre/madre de tu pareja','beau-père / belle-mère (parents du conjoint)')}</td></tr>
<tr><td>el yerno</td><td>la nuera</td><td>${T('marido de tu hija / mujer de tu hijo','gendre / belle-fille (bru)')}</td></tr>
<tr><td>el padrastro</td><td>la madrastra</td><td>${T('nueva pareja de tu padre o madre','beau-père / belle-mère (famille recomposée)')}</td></tr>
<tr><td>el hijastro</td><td>la hijastra</td><td>${T('hijo/a de tu pareja','beau-fils / belle-fille (enfant du conjoint)')}</td></tr>
<tr><td>el exesposo / el exnovio</td><td>la exesposa / la exnovia</td><td>${T('','ex-mari / ex-copine…')}</td></tr>
</table></div>
<div class="box retenir"><b class="t">${T('Fíjate','À retenir')}</b>${B(`<p>El <b>masculino plural</b> sirve para los dos sexos: <i>padre + madre → <b>los padres</b></i>; <i>hermano + hermana → <b>los hermanos</b></i>; <i>tío + tía → <b>los tíos</b></i>; <i>abuelo + abuela → <b>los abuelos</b></i>.</p>`,`<p>Le <b>masculin pluriel</b> désigne les deux sexes : <i>padre + madre → <b>los padres</b></i> (les parents) ; <i>hermano + hermana → <b>los hermanos</b></i> (frères et sœurs) ; <i>tíos</i> = oncle(s) et tante(s).</p>`)}</div>
<h3 class="ex-h">${T('Estado civil y tipos de familia','État civil et types de famille')}</h3>
<div class="vt">
<div><b>casado/a</b><small>${T('con marido / mujer','marié·e')}</small></div>
<div><b>soltero/a</b><small>${T('sin casar','célibataire')}</small></div>
<div><b>divorciado/a</b><small>${T('','divorcé·e')}</small></div>
<div><b>separado/a</b><small>${T('','séparé·e')}</small></div>
<div><b>viudo/a</b><small>${T('su pareja ha muerto','veuf / veuve')}</small></div>
<div><b>convivir</b><small>${T('vivir juntos','vivre ensemble')}</small></div>
<div><b>la familia nuclear</b><small>${T('padres + hijos','parents + enfants')}</small></div>
<div><b>la familia política</b><small>${T('la familia de tu pareja','la belle-famille')}</small></div>
<div><b>la familia recompuesta</b><small>${T('','famille recomposée')}</small></div>
<div><b>el pariente</b><small>${T('miembro de la familia','le parent (membre de la famille) ≠ <i>los padres</i>')}</small></div>
<div><b>la descendencia</b><small>${T('hijos, nietos…','la descendance')}</small></div>
</div>
<div class="box piege"><b class="t">${T('Cuidado','Piège')}</b>${B(`<p><b>Estar casado/a con</b> alguien (no <s>casado a</s>): <i>Mi tío está casado con Clara</i>. Los estados civiles se usan con <b>estar</b> o <b>ser</b>: <i>está soltero / es soltero</i>.</p><p><i>Los parientes</i> = toda la familia; <i>los padres</i> = solo padre y madre.</p>`,`<p>On dit <b>estar casado/a con</b> quelqu’un (pas <s>casado a</s>) : <i>Mi tío está casado con Clara</i>. L’état civil se dit avec <b>estar</b> ou <b>ser</b> : <i>está soltero / es soltero</i>.</p><p>Faux ami : <i>los parientes</i> = toute la famille ; <i>los padres</i> = uniquement le père et la mère.</p>`)}</div>
<div class="box ex"><b class="t">${T('Ejemplo del libro (p. 40)','Exemple du livre (p. 40)')}</b><p lang="es"><i>Esta es mi familia. Mi padre se llama Mateo y mi madre Luisa. Tengo una hermana menor que se llama Ana. Mi padre tiene una hermana mayor, mi tía Clara, que está casada con Jaime, mi tío. Jaime y Clara tienen tres hijos: dos hijas y un hijo; son mis primos. Mis padres, mis tíos, mis primos, mi hermana y yo vamos muchas veces a comer a casa de mis abuelos, Julia y Pepe, que se ponen muy contentos cuando ven a sus cinco nietos.</i></p></div>
`},
{id:'describir',title:T('2. Describir personas: físico y carácter','2. Décrire quelqu’un : physique et caractère'),html:`
<div class="tbl"><table><tr><th>${T('Verbo','Verbe')}</th><th>${T('Uso','Emploi')}</th><th>${T('Ejemplos','Exemples')}</th></tr>
<tr><td><b>ser</b> + ${T('adjetivo','adjectif')}</td><td>${T('aspecto físico general y carácter','silhouette générale et caractère')}</td><td>es alto/a, bajo/a, gordo/a, delgado/a, guapo/a, feo/a, moreno/a, rubio/a · es simpático/a, tímido/a</td></tr>
<tr><td><b>tener</b> + ${T('nombre','nom')}</td><td>${T('partes del cuerpo: ojos, pelo','yeux, cheveux (traits physiques)')}</td><td>tiene los ojos verdes / negros / marrones / azules / oscuros · tiene el pelo rubio, moreno, castaño, blanco, largo, corto, liso, rizado</td></tr>
<tr><td><b>tener / llevar</b></td><td>${T('barba, bigote','barbe, moustache')}</td><td>tiene / lleva barba y bigote</td></tr>
<tr><td><b>llevar</b> + ${T('ropa o complemento','vêtement ou accessoire')}</td><td>${T('lo que una persona tiene puesto','ce qu’on porte sur soi')}</td><td>lleva unos pantalones vaqueros y una camiseta roja · ¿llevas gafas?</td></tr>
<tr><td><b>estar</b> + ${T('adjetivo','adjectif')}</td><td>${T('estado del momento','état du moment')}</td><td>está contento / triste / serio · está casado</td></tr>
</table></div>
<div class="box retenir"><b class="t">${T('Contraste tener / llevar','Contraste tener / llevar')}</b>${B(`<ul><li><b>tener</b> = características <b>físicas</b> (no se pueden quitar): <i>Tiene el pelo rizado. Tiene los ojos azules.</i></li><li><b>llevar</b> = lo que te <b>pones y te quitas</b> (ropa, gafas, bolso, reloj) y también un estilo que eliges: <i>Lleva una falda vaquera. Lleva gafas. Lleva el pelo corto. Lleva barba.</i></li><li>Para la barba, el bigote o las gafas se aceptan los dos: <i>tiene / lleva barba</i>.</li></ul>`,`<ul><li><b>tener</b> = caractéristiques <b>physiques</b> (qu’on ne peut pas enlever) : <i>Tiene el pelo rizado</i> (il a les cheveux bouclés). <i>Tiene los ojos azules.</i></li><li><b>llevar</b> = ce qu’on <b>met et enlève</b> (vêtements, lunettes, sac, montre), ou un style qu’on choisit : <i>Lleva una falda vaquera</i> (elle porte une jupe en jean). <i>Lleva gafas. Lleva barba.</i></li><li>Pour barbe, moustache, lunettes, les deux sont acceptés : <i>tiene / lleva barba</i>.</li></ul>`)}</div>
<div class="box piege"><b class="t">${T('Error típico','Erreur typique')}</b>${B(`<p><s>Es los ojos azules</s> → <b>Tiene</b> los ojos azules. · <s>Tiene una camisa</s> (= la posee) ≠ <b>Lleva</b> una camisa (= la tiene puesta ahora). · El pelo y los ojos van con el <b>artículo</b>: <i>tiene <b>el</b> pelo largo</i>, <i>tiene <b>los</b> ojos verdes</i> (no <s>tiene pelo largo</s>).</p>`,`<p><s>Es los ojos azules</s> → <b>Tiene</b> los ojos azules. · <i>Tiene una camisa</i> = il possède une chemise ≠ <b>Lleva</b> una camisa = il la porte maintenant. · Cheveux et yeux prennent l’<b>article</b> : <i>tiene <b>el</b> pelo largo</i>, <i>tiene <b>los</b> ojos verdes</i>.</p>`)}</div>
<h3 class="ex-h">${T('Adjetivos de carácter (ser)','Adjectifs de caractère (ser)')}</h3>
<div class="tbl"><table><tr><th>${T('Adjetivo','Adjectif')}</th><th>${T('Contrario','Contraire')}</th><th>${T('Francés','Français')}</th></tr>
<tr><td>alegre</td><td>serio/a · triste</td><td>${T('','joyeux ≠ sérieux / triste')}</td></tr>
<tr><td>simpático/a</td><td>antipático/a</td><td>${T('','sympathique ≠ antipathique')}</td></tr>
<tr><td>sociable · abierto/a</td><td>tímido/a</td><td>${T('','sociable, ouvert ≠ timide')}</td></tr>
<tr><td>divertido/a</td><td>aburrido/a</td><td>${T('','drôle ≠ ennuyeux')}</td></tr>
<tr><td>trabajador/a</td><td>vago/a</td><td>${T('','travailleur ≠ paresseux')}</td></tr>
<tr><td>inteligente</td><td>tonto/a</td><td>${T('','intelligent ≠ bête')}</td></tr>
<tr><td>moderno/a</td><td>clásico/a</td><td>${T('','moderne ≠ classique')}</td></tr>
<tr><td>tranquilo/a · comprensivo/a</td><td>nervioso/a</td><td>${T('','calme, compréhensif ≠ nerveux')}</td></tr>
</table></div>
<div class="box plus"><b class="t">${T('Complemento','Complément')}</b>${B(`<p>Para matizar: <i>Eva es alegre <b>pero</b> muy tímida</i>; <i>es <b>un poco</b> bajita</i> (con adjetivos negativos se usa <b>un poco</b>: <s>un poco simpático</s> no suena natural); <i>es <b>bastante</b> / <b>muy</b> inteligente</i>.</p>`,`<p>Pour nuancer : <i>Eva es alegre <b>pero</b> muy tímida</i> ; <i>es <b>un poco</b> bajita</i> (« un peu » s’emploie surtout avec un défaut) ; <i>es <b>bastante</b> / <b>muy</b> inteligente</i> (assez / très).</p>`)}</div>
<div class="box ex"><b class="t">${T('Modelo de redacción (tus notas, corregido)','Modèle de rédaction (tes notes, corrigé)')}</b><p lang="es"><i>Durante este verano fui a Valencia, en España, y viví con una familia española. La madre tiene la piel blanca y el pelo rubio, es bastante bajita y se llama Elsa. Su hijo se llama Pierrick: tiene el pelo moreno y corto, lleva bigote, tiene los ojos marrones y la piel morena; es tan alto como su madre y tiene 22 años. Pierrick está casado con Elise, una chica que tiene el pelo rubio y es alta; tiene los ojos azules. El padre de Pierrick trabaja en los Estados Unidos y no lo conozco. La madre es tranquila y comprensiva: es una persona con quien podemos hablar de todo. El hijo es más serio con sus estudios, pero no habla mucho. Elise es más abierta y le gusta aprender español.</i></p>${B(`<p><small>Correcciones: <s>es marido con Elise</s> → <b>está casado con</b> Elise · <s>la piel rubia</s> → <b>el pelo rubio</b> · <s>está grande</s> → <b>es alta</b> (físico = <b>ser</b>) · <s>se gusta aprender</s> → <b>le gusta</b> aprender · <s>no lo sé cómo está</s> → <b>no lo conozco</b> · «tan alto <b>como</b>».</small></p>`,`<p><small>Corrections : <s>es marido con Elise</s> → <b>está casado con</b> Elise (marié avec) · <s>la piel rubia</s> → <b>el pelo rubio</b> · <s>está grande</s> → <b>es alta</b> (physique = <b>ser</b>) · <s>se gusta aprender</s> → <b>le gusta</b> aprender · <s>no lo sé cómo está</s> → <b>no lo conozco</b> (je ne le connais pas) · « tan alto <b>como</b> » (aussi grand que).</small></p>`)}</div>
`},
{id:'ropa',title:T('3. La ropa, los colores y los tejidos','3. Les vêtements, les couleurs et les tissus'),html:`
<div class="vt">
<div><b>los pantalones (vaqueros)</b><small>${T('','le pantalon (jean)')}</small></div>
<div><b>los pantalones cortos</b><small>${T('','le short')}</small></div>
<div><b>el jersey</b><small>${T('','le pull')}</small></div>
<div><b>el abrigo</b><small>${T('','le manteau')}</small></div>
<div><b>la chaqueta</b><small>${T('','la veste')}</small></div>
<div><b>la camisa (de manga larga / corta)</b><small>${T('','la chemise (manches longues / courtes)')}</small></div>
<div><b>la camiseta</b><small>${T('','le t-shirt')}</small></div>
<div><b>la falda (corta / larga)</b><small>${T('','la jupe')}</small></div>
<div><b>el vestido</b><small>${T('','la robe')}</small></div>
<div><b>el traje</b><small>${T('','le costume')}</small></div>
<div><b>la corbata</b><small>${T('','la cravate')}</small></div>
<div><b>la blusa</b><small>${T('','le chemisier')}</small></div>
<div><b>el bolso</b><small>${T('','le sac à main')}</small></div>
<div><b>los zapatos (de tacón)</b><small>${T('','les chaussures (à talons)')}</small></div>
<div><b>las zapatillas (deportivas)</b><small>${T('','les baskets')}</small></div>
<div><b>las botas</b><small>${T('','les bottes / chaussures de marche')}</small></div>
<div><b>la gorra · el sombrero</b><small>${T('','la casquette · le chapeau')}</small></div>
<div><b>las gafas</b><small>${T('','les lunettes')}</small></div>
<div><b>de rayas / de cuadros</b><small>${T('','à rayures / à carreaux')}</small></div>
</div>
<h3 class="ex-h">${T('Tejidos','Tissus')}</h3>
${B(`<p>Se dice <b>de</b> + tejido: <i>un jersey <b>de lana</b>, una falda <b>de algodón</b>, un bolso <b>de piel / de cuero</b>, una blusa <b>de seda</b></i>.</p>`,`<p>On dit <b>de</b> + matière : <i>un jersey <b>de lana</b></i> (laine), <i>una falda <b>de algodón</b></i> (coton), <i>un bolso <b>de piel / de cuero</b></i> (cuir), <i>una blusa <b>de seda</b></i> (soie).</p>`)}
<h3 class="ex-h">${T('Colores y concordancia','Couleurs et accord')}</h3>
<div class="tbl"><table><tr><th>${T('Cambian (‑o / ‑a)','Variables (‑o / ‑a)')}</th><th>${T('No cambian en género','Invariables en genre')}</th></tr>
<tr><td>negro/a · blanco/a · rojo/a · amarillo/a</td><td>gris · azul · verde · marrón · rosa · naranja</td></tr></table></div>
${B(`<p>Todos llevan <b>plural</b>: <i>unos zapatos verde<b>s</b>, unos pantalones azul<b>es</b>, unas camisas gris<b>es</b>, zapatos marron<b>es</b></i> (sin tilde en el plural). El color va <b>después</b> del nombre: <i>una camiseta roja</i>.</p>`,`<p>Toutes les couleurs prennent le <b>pluriel</b> : <i>zapatos verde<b>s</b>, pantalones azul<b>es</b>, camisas gris<b>es</b>, zapatos marron<b>es</b></i> (sans accent au pluriel). La couleur se place <b>après</b> le nom : <i>una camiseta roja</i>.</p>`)}
<div class="box plus"><b class="t">${T('Español de España / de América','Espagne / Amérique latine')}</b><div class="tbl"><table><tr><th>${T('España','Espagne')}</th><th>${T('América','Amérique')}</th></tr><tr><td>zapatillas (deportivas)</td><td>tenis</td></tr><tr><td>abrigo</td><td>tapado</td></tr><tr><td>camiseta</td><td>remera</td></tr><tr><td>falda</td><td>pollera</td></tr><tr><td>vaqueros</td><td>jeans, bluyín</td></tr></table></div></div>
`},
{id:'presente',title:T('4. Presente de indicativo regular e irregular','4. Présent de l’indicatif régulier et irrégulier'),html:`
${B(`<p>El presente expresa <b>acciones habituales</b> (<i>Los fines de semana paseamos por la playa</i>) o <b>acciones actuales</b> (<i>Estudio Económicas</i>). Está en el programa del examen final: hay que dominar los regulares <b>y</b> los irregulares.</p>`,`<p>Le présent exprime des <b>actions habituelles</b> (<i>Los fines de semana paseamos por la playa</i>) ou <b>actuelles</b> (<i>Estudio Económicas</i>). Il est au programme de l’examen final : réguliers <b>et</b> irréguliers.</p>`)}
<div class="tbl"><table><tr><th></th><th>hablar</th><th>aprender</th><th>escribir</th></tr>
<tr><td>yo</td><td>habl<b>o</b></td><td>aprend<b>o</b></td><td>escrib<b>o</b></td></tr>
<tr><td>tú</td><td>habl<b>as</b></td><td>aprend<b>es</b></td><td>escrib<b>es</b></td></tr>
<tr><td>él, ella, usted</td><td>habl<b>a</b></td><td>aprend<b>e</b></td><td>escrib<b>e</b></td></tr>
<tr><td>nosotros/as</td><td>habl<b>amos</b></td><td>aprend<b>emos</b></td><td>escrib<b>imos</b></td></tr>
<tr><td>vosotros/as</td><td>habl<b>áis</b></td><td>aprend<b>éis</b></td><td>escrib<b>ís</b></td></tr>
<tr><td>ellos, ellas, ustedes</td><td>habl<b>an</b></td><td>aprend<b>en</b></td><td>escrib<b>en</b></td></tr></table></div>
<h3 class="ex-h">${T('Los irregulares que hay que saber','Les irréguliers à connaître')}</h3>
<div class="tbl"><table><tr><th>${T('Tipo','Type')}</th><th>${T('Verbos','Verbes')}</th><th>${T('Ejemplo','Exemple')}</th></tr>
<tr><td><b>e → ie</b></td><td>querer, pensar, preferir, empezar, entender, cerrar, despertarse</td><td>qu<b>ie</b>ro, qu<b>ie</b>res, qu<b>ie</b>re, queremos, queréis, qu<b>ie</b>ren</td></tr>
<tr><td><b>o → ue</b></td><td>poder, dormir, volver, costar, encontrar, acostarse · <b>jugar (u → ue)</b></td><td>p<b>ue</b>do, p<b>ue</b>des, p<b>ue</b>de, podemos, podéis, p<b>ue</b>den · j<b>ue</b>go</td></tr>
<tr><td><b>e → i</b></td><td>pedir, vestirse, servir, repetir, elegir (elijo)</td><td>p<b>i</b>do, p<b>i</b>des, p<b>i</b>de, pedimos, pedís, p<b>i</b>den</td></tr>
<tr><td>${T('1.ª persona irregular','1<sup>re</sup> personne irrégulière')}</td><td>hacer, poner, salir, traer, conocer, saber, ver, dar</td><td>ha<b>go</b>, pon<b>go</b>, sal<b>go</b>, trai<b>go</b>, cono<b>zco</b>, <b>sé</b>, <b>veo</b>, <b>doy</b></td></tr>
<tr><td>${T('1.ª persona + cambio vocálico','1<sup>re</sup> pers. + diphtongue')}</td><td>tener, venir, decir</td><td>ten<b>go</b>, t<b>ie</b>nes… · ven<b>go</b>, v<b>ie</b>nes… · di<b>go</b>, d<b>i</b>ces…</td></tr>
<tr><td>‑uir → y</td><td>construir, destruir, incluir</td><td>constru<b>y</b>o, constru<b>y</b>es… construimos</td></tr>
<tr><td>${T('Muy irregulares','Très irréguliers')}</td><td>ser, estar, ir, oír</td><td>soy, eres, es, somos, sois, son · estoy, estás, está, estamos, estáis, están · voy, vas, va, vamos, vais, van · oigo, oyes, oye, oímos, oís, oyen</td></tr>
</table></div>
<div class="box retenir"><b class="t">${T('La «bota»','La « botte »')}</b>${B(`<p>En los verbos con cambio vocálico (e→ie, o→ue, e→i), <b>nosotros y vosotros no cambian</b>: <i>queremos, podéis, pedimos</i>. Si dibujas las personas que cambian, forman una bota.</p>`,`<p>Dans les verbes à diphtongue (e→ie, o→ue, e→i), <b>nosotros et vosotros ne changent pas</b> : <i>queremos, podéis, pedimos</i>. Les personnes qui changent dessinent une « botte » dans le tableau.</p>`)}</div>
<div class="box piege"><b class="t">${T('Errores de tus ejercicios','Erreurs relevées dans tes exercices')}</b>${B(`<ul><li><b>interesar</b> es <b>regular</b>: <i>me interesa, les interesan</i> (no <s>se interezco</s>, <s>les interezan</s>).</li><li><b>Amanda, Luis, ¿queréis</b> cenar conmigo? (vosotros → <b>queréis</b>, no <s>quieren</s> si tuteas al grupo en España).</li></ul>`,`<ul><li><b>interesar</b> est <b>régulier</b> : <i>me interesa, les interesan</i> (pas <s>se interezco</s>, <s>les interezan</s>, et toujours avec un <b>s</b>).</li><li><b>Amanda, Luis, ¿queréis</b> cenar conmigo? (vosotros → <b>queréis</b>, pas <s>quieren</s>, quand on tutoie un groupe en Espagne).</li></ul>`)}</div>
`},
{id:'gerundio',title:T('5. Estar + gerundio','5. Estar + gérondif (être en train de)'),html:`
${B(`<p>Para hablar de <mark class="k">acciones que se están desarrollando</mark> en este momento usamos <b>estar</b> (en presente) + <b>gerundio</b>.</p>`,`<p>Pour parler d’une <mark class="k">action en cours</mark> en ce moment, on utilise <b>estar</b> (au présent) + <b>gérondif</b> = « être en train de ».</p>`)}
<div class="tbl"><table><tr><th>estar</th><th>${T('Gerundio','Gérondif')}</th></tr>
<tr><td>estoy · estás · está · estamos · estáis · están</td><td>‑ar → <b>‑ando</b> (cocin<b>ando</b>) · ‑er, ‑ir → <b>‑iendo</b> (aprend<b>iendo</b>, escrib<b>iendo</b>)</td></tr></table></div>
<div class="box retenir"><b class="t">${T('Gerundios irregulares','Gérondifs irréguliers')}</b><div class="vt">
<div><b>dormir → durmiendo</b><small>o → u</small></div><div><b>morir → muriendo</b><small>o → u</small></div>
<div><b>pedir → pidiendo</b><small>e → i</small></div><div><b>vestir → vistiendo</b><small>e → i</small></div><div><b>decir → diciendo</b><small>e → i</small></div><div><b>repetir → repitiendo</b><small>e → i</small></div>
<div><b>leer → leyendo</b><small>‑yendo</small></div><div><b>oír → oyendo</b><small>‑yendo</small></div><div><b>ir → yendo</b><small>‑yendo</small></div><div><b>construir → construyendo</b><small>‑yendo</small></div></div></div>
<div class="box ex"><b class="t">${T('Ejemplos','Exemples')}</b><p lang="es"><i>¡Hola! En este momento estoy cocinando. · Lucas está hablando con su prima Eva. · José Luis y Arantxa están comiendo unos canapés. · Los niños están jugando a la pelota.</i></p></div>
<div class="box plus"><b class="t">${T('Complemento: los pronombres','Complément : les pronoms')}</b>${B(`<p>Con verbos reflexivos, el pronombre va <b>antes de estar</b> o <b>pegado al gerundio</b> (con tilde): <i><b>Se</b> está duchando = Está duchándo<b>se</b></i>.</p>`,`<p>Avec un verbe pronominal, le pronom se met <b>avant estar</b> ou <b>collé au gérondif</b> (avec accent écrit) : <i><b>Se</b> está duchando = Está duchándo<b>se</b></i> (il est en train de se doucher).</p>`)}</div>
`},
{id:'demostrativos',title:T('6. Adjetivos y pronombres demostrativos','6. Adjectifs et pronoms démonstratifs'),html:`
${B(`<p>Los demostrativos indican la <b>distancia</b> entre las personas que hablan y el objeto. Son <b>adjetivos</b> si acompañan al nombre (<i>esta falda</i>) y <b>pronombres</b> si van solos (<i>prefiero <b>esa</b></i>).</p>`,`<p>Les démonstratifs indiquent la <b>distance</b> entre ceux qui parlent et l’objet. Ils sont <b>adjectifs</b> devant un nom (<i>esta falda</i> = cette jupe-ci) et <b>pronoms</b> seuls (<i>prefiero <b>esa</b></i> = je préfère celle-là).</p>`)}
<div class="tbl"><table><tr><th></th><th>${T('Masc. sing.','Masc. sing.')}</th><th>${T('Fem. sing.','Fém. sing.')}</th><th>${T('Masc. plural','Masc. pluriel')}</th><th>${T('Fem. plural','Fém. pluriel')}</th><th>${T('Neutro','Neutre')}</th></tr>
<tr><td><b>aquí / acá</b> ${T('(cerca de mí)','(près de moi)')}</td><td>este</td><td>esta</td><td>estos</td><td>estas</td><td>esto</td></tr>
<tr><td><b>ahí</b> ${T('(cerca de ti)','(près de toi)')}</td><td>ese</td><td>esa</td><td>esos</td><td>esas</td><td>eso</td></tr>
<tr><td><b>allí / allá</b> ${T('(lejos de los dos)','(loin des deux)')}</td><td>aquel</td><td>aquella</td><td>aquellos</td><td>aquellas</td><td>aquello</td></tr></table></div>
<div class="box piege"><b class="t">${T('Cuidado','Piège')}</b>${B(`<ul><li>Masculino singular: <b>este, ese, aquel</b> (sin ‑o): <s>esto pantalón</s> → <b>este</b> pantalón.</li><li><b>Esto, eso, aquello</b> (neutros) nunca van con un nombre: <i>¿Qué es <b>esto</b>?</i></li><li>Concuerdan con el nombre: <i><b>estos</b> zapatos, <b>esas</b> camisas, <b>aquellos</b> pantalones</i>.</li></ul>`,`<ul><li>Masculin singulier : <b>este, ese, aquel</b> (sans ‑o) : <s>esto pantalón</s> → <b>este</b> pantalón.</li><li><b>Esto, eso, aquello</b> (neutres) ne s’emploient jamais devant un nom : <i>¿Qué es <b>esto</b>?</i> (Qu’est-ce que c’est ?)</li><li>Accord avec le nom : <i><b>estos</b> zapatos, <b>esas</b> camisas, <b>aquellos</b> pantalones</i>.</li></ul>`)}</div>
<div class="box ex"><b class="t">${T('Ejercicio 3.1 del libro (tus respuestas, correctas)','Exercice 3.1 du livre (tes réponses, justes)')}</b><p lang="es"><i>¿Te gustan <b>aquellos</b> pantalones? (allí) — No, prefiero comprar <b>esos</b>. (ahí) · Quiero <b>esta</b> falda roja. (aquí) · ¡<b>Estas</b> son perfectas! (aquí) · ¡<b>Aquel</b> bolso de piel es muy bonito! (allí) · ¿Cuánto cuesta <b>ese</b> abrigo rojo de ahí?</i></p></div>
`},
{id:'posesivos',title:T('7. Adjetivos posesivos','7. Adjectifs possessifs'),html:`
<div class="tbl"><table><tr><th></th><th>${T('Singular','Singulier')}</th><th>${T('Plural','Pluriel')}</th><th></th></tr>
<tr><td rowspan="3">${T('Un poseedor','Un possesseur')}</td><td>mi</td><td>mis</td><td>(yo)</td></tr><tr><td>tu</td><td>tus</td><td>(tú)</td></tr><tr><td>su</td><td>sus</td><td>(él, ella, usted)</td></tr>
<tr><td rowspan="3">${T('Varios poseedores','Plusieurs possesseurs')}</td><td>nuestro / nuestra</td><td>nuestros / nuestras</td><td>(nosotros/as)</td></tr><tr><td>vuestro / vuestra</td><td>vuestros / vuestras</td><td>(vosotros/as)</td></tr><tr><td>su</td><td>sus</td><td>(ellos, ellas, ustedes)</td></tr></table></div>
<div class="box retenir"><b class="t">${T('Regla de oro','Règle d’or')}</b>${B(`<p>El posesivo concuerda con la <b>cosa o persona poseída</b>, no con el poseedor: <i>Ella lleva <b>nuestros</b> libros</i> · <i>Estos son <b>mis</b> padres</i>. Solo <b>nuestro</b> y <b>vuestro</b> tienen femenino.</p><p><b>Su / sus</b> puede referirse a <i>él, ella, usted, ellos, ellas, ustedes</i>: <i>Voy a su casa</i> (de él, de ella, de ustedes…).</p>`,`<p>Le possessif s’accorde avec la <b>chose ou la personne possédée</b>, pas avec le possesseur : <i>Ella lleva <b>nuestros</b> libros</i> · <i>Estos son <b>mis</b> padres</i>. Seuls <b>nuestro</b> et <b>vuestro</b> ont un féminin.</p><p><b>Su / sus</b> = son, sa, ses, leur(s), votre/vos (usted/ustedes) : <i>Voy a su casa</i> peut être la maison de lui, d’elle, d’eux, de vous…</p>`)}</div>
<div class="box piege"><b class="t">${T('Cuidado','Piège')}</b>${B(`<ul><li><b>tu</b> (posesivo) ≠ <b>tú</b> (pronombre): <i>¿Es <b>tu</b> hermano? — Sí, y <b>tú</b>, ¿tienes hermanos?</i></li><li><i>Juan, Ana, ¿son esos <b>vuestros</b> padres?</i> — <i>Sí, son <b>nuestros</b> padres.</i></li><li>Ejercicio 1.7 de tus notas: en el n.º 6 la respuesta era <b>su</b> (un objeto, poseedor «usted/él»).</li></ul>`,`<ul><li><b>tu</b> (ton, ta) ≠ <b>tú</b> (toi, tu) : <i>¿Es <b>tu</b> hermano? — Sí, y <b>tú</b>, ¿tienes hermanos?</i></li><li><i>Juan, Ana, ¿son esos <b>vuestros</b> padres?</i> — <i>Sí, son <b>nuestros</b> padres.</i></li><li>Exercice 1.7 de tes notes : au n° 6 la réponse était <b>su</b> (un seul objet, possesseur « usted/él »).</li></ul>`)}</div>
<div class="box plus"><b class="t">${T('Complemento: posesivos tónicos','Complément : possessifs toniques')}</b>${B(`<p>Después del nombre o solos: <i>mío/a, tuyo/a, suyo/a, nuestro/a, vuestro/a, suyo/a</i> (+ s). <i>Un amigo <b>mío</b>. — ¿Es tuyo este bolso? — Sí, es <b>mío</b>.</i></p>`,`<p>Après le nom ou seuls : <i>mío/a, tuyo/a, suyo/a…</i> <i>Un amigo <b>mío</b></i> (un de mes amis). <i>¿Es tuyo? — Sí, es <b>mío</b></i> (c’est le mien).</p>`)}</div>
`},
{id:'frecuencia',title:T('8. Expresar frecuencia','8. Exprimer la fréquence'),html:`
<div class="steps" lang="es"><span class="chip">siempre</span> → <span class="chip">normalmente</span> → <span class="chip">a menudo / con frecuencia</span> → <span class="chip">a veces</span> → <span class="chip">casi nunca</span> → <span class="chip">nunca</span></div>
${B(`<p><i>Veo a mis abuelos <b>a menudo</b>. <b>Nunca</b> celebro mi cumpleaños.</i> Si <b>nunca</b> va después del verbo, hace falta <b>no</b>: <i><b>No</b> celebro <b>nunca</b> mi cumpleaños.</i></p><p>Cuando la pregunta empieza con una preposición, la respuesta usa la misma: <i>¿<b>Con</b> quién celebras tu cumpleaños? — <b>Con</b> mi familia.</i></p>`,`<p><i>Veo a mis abuelos <b>a menudo</b></i> (souvent). Si <b>nunca</b> est après le verbe, il faut <b>no</b> devant : <i><b>No</b> celebro <b>nunca</b> mi cumpleaños</i> (= Nunca celebro…).</p><p>Si la question commence par une préposition, la réponse reprend la même : <i>¿<b>Con</b> quién celebras tu cumpleaños? — <b>Con</b> mi familia.</i></p>`)}
`},
{id:'cultura',title:T('9. Cultura: diseñadores de aquí y de allá','9. Culture : créateurs de mode hispaniques'),html:`
<div class="tbl"><table><tr><th>${T('Diseñador','Créateur')}</th><th>${T('Lo que hay que saber','À savoir')}</th></tr>
<tr><td><b>Narciso Rodríguez</b></td><td>${T('Padres cubanos (EE. UU.). Diseñó el vestido de Michelle Obama para la inauguración presidencial de 2008. Lo llevan Salma Hayek, Sarah Jessica Parker…','Parents cubains (États-Unis). A dessiné la robe de Michelle Obama pour l’investiture présidentielle de 2008. Porté par Salma Hayek, Sarah Jessica Parker…')}</td></tr>
<tr><td><b>Carolina Herrera</b></td><td>${T('Nacida en Venezuela, la diseñadora hispana más reconocida mundialmente (Nicole Kidman, Lady Gaga…). También perfumes y maquillaje.','Née au Venezuela, la créatrice hispanique la plus reconnue au monde (Nicole Kidman, Lady Gaga…). Aussi parfums et maquillage.')}</td></tr>
<tr><td><b>Custo Dalmau</b></td><td>${T('Con su hermano David crea Custo Barcelona; famosos por sus camisetas de colores (serie <i>Friends</i>); hoy también línea completa de moda.','Avec son frère David, fonde Custo Barcelona ; célèbres pour leurs t-shirts colorés (série <i>Friends</i>) ; aujourd’hui ligne de mode complète.')}</td></tr>
<tr><td><b>Manolo Blahnik</b></td><td>${T('Padre checo y madre canaria; diseñador español de <b>zapatos</b>, una de las marcas más prestigiosas del mundo.','Père tchèque, mère canarienne ; créateur espagnol de <b>chaussures</b>, l’une des marques les plus prestigieuses au monde.')}</td></tr></table></div>
<div class="box plus"><b class="t">${T('Vídeo Hostal Babel 4: «Navidad en Babel»','Vidéo Hostal Babel 4 : « Navidad en Babel »')}</b>${B(`<p>Carla y Leo decoran el árbol de Navidad; Hugo celebra la Navidad con su familia (madre, tía, padre, hermano, primo, prima) y Carla está triste porque está lejos de la suya. Vocabulario útil: <i>adornar la casa, celebrar la Navidad, ir de fiesta, ir de compras</i>.</p>`,`<p>Carla et Leo décorent le sapin ; Hugo fête Noël avec sa famille et Carla est triste car elle est loin de la sienne. Vocabulaire utile : <i>adornar la casa</i> (décorer), <i>celebrar la Navidad, ir de fiesta, ir de compras</i>.</p>`)}</div>
`}
],
diagrams:`
<div class="dg"><h3>${T('El árbol de la familia de Esteban (libro p. 40)','L’arbre généalogique d’Esteban (livre p. 40)')}</h3><p class="hint">${T('Lee cada relación desde Esteban.','Lis chaque lien du point de vue d’Esteban.')}</p>
<div class="tree"><div class="cols" style="grid-template-columns:1fr;justify-items:center"><div class="node acc">Pepe ⚭ Julia<small>${T('sus abuelos','ses grands-parents')}</small></div></div><div class="vline"></div>
<div class="cols" style="grid-template-columns:1fr 1fr"><div class="node">Jaime ⚭ Clara<small>${T('sus tíos (Clara = hermana mayor de su padre)','son oncle et sa tante (Clara = sœur aînée de son père)')}</small></div><div class="node dark">Mateo ⚭ Luisa<small>${T('sus padres','ses parents')}</small></div></div><div class="vline"></div>
<div class="cols" style="grid-template-columns:1fr 1fr"><div class="node">Begoña · Ángela · Sergio<small>${T('sus primos','ses cousins')}</small></div><div class="node acc">Esteban · Ana<small>${T('Ana = su hermana menor','Ana = sa petite sœur')}</small></div></div></div>
<p class="hint">${T('Pepe y Julia tienen cinco nietos. Jaime es el cuñado de Mateo. Clara es la cuñada de Luisa. Luisa es la nuera de Pepe y Julia; Jaime es su yerno.','Pepe et Julia ont cinq petits-enfants. Jaime est le beau-frère de Mateo. Luisa est la belle-fille (bru) de Pepe et Julia ; Jaime est leur gendre.')}</p></div>
<div class="dg"><h3>${T('Demostrativos: la distancia','Démonstratifs : la distance')}</h3>
<div class="cols" style="grid-template-columns:repeat(3,1fr)"><div class="node acc">aquí<small>este · esta · estos · estas</small></div><div class="node">ahí<small>ese · esa · esos · esas</small></div><div class="node dark">allí<small>aquel · aquella · aquellos · aquellas</small></div></div>
<p class="hint">${T('Esta pelota (aquí) → esa pelota (ahí) → aquella pelota (allí).','Esta pelota (ici) → esa pelota (là) → aquella pelota (là-bas).')}</p></div>
<div class="dg"><h3>${T('¿Ser, estar, tener o llevar?','Ser, estar, tener ou llevar ?')}</h3>
<div class="cols" style="grid-template-columns:repeat(4,1fr)"><div class="node acc">ser<small>${T('alto, moreno, simpático','grand, brun, sympa')}</small></div><div class="node">estar<small>${T('contento, casado, triste','content, marié, triste')}</small></div><div class="node">tener<small>${T('los ojos azules, el pelo largo, 22 años','yeux bleus, cheveux longs, 22 ans')}</small></div><div class="node dark">llevar<small>${T('falda, gafas, traje','jupe, lunettes, costume')}</small></div></div></div>
<div class="dg"><h3>${T('Presente: los grupos de irregulares','Présent : les familles d’irréguliers')}</h3>
<div class="cols" style="grid-template-columns:repeat(3,1fr)"><div class="node acc">e → ie<small>querer, pensar, preferir</small></div><div class="node acc">o → ue<small>poder, dormir, jugar</small></div><div class="node acc">e → i<small>pedir, vestir, servir</small></div><div class="node">yo ‑go<small>hago, pongo, salgo, traigo, tengo, vengo, digo</small></div><div class="node">yo ‑zco<small>conozco</small></div><div class="node dark">ser · estar · ir<small>soy · estoy · voy</small></div></div></div>
`,
extraTabs:[
 TRI([
  {title:T('¿Tener o llevar?','Tener ou llevar ?'),cats:['tener','llevar'],items:[
   {t:'… los ojos verdes',c:0,w:T('parte del cuerpo','partie du corps')},{t:'… una camiseta de rayas',c:1,w:T('ropa','vêtement')},{t:'… el pelo rizado',c:0,w:T('característica física','trait physique')},{t:'… un traje gris',c:1},{t:'… 46 años',c:0,w:T('la edad = tener','l’âge = tener')},{t:'… unos zapatos de tacón',c:1},{t:'… una corbata azul',c:1},{t:'… la piel morena',c:0}]},
  {title:T('¿Físico o carácter?','Physique ou caractère ?'),cats:[T('Físico','Physique'),T('Carácter','Caractère')],items:[
   {t:'Es alta y delgada.',c:0},{t:'Es muy simpático.',c:1},{t:'Tiene barba.',c:0},{t:'Es un poco tímida.',c:1},{t:'Es moreno.',c:0},{t:'Es trabajador y divertido.',c:1},{t:'Es castaño y tiene los ojos oscuros.',c:0},{t:'Es serio pero sociable.',c:1}]},
  {title:T('¿Este, ese o aquel?','Este, ese ou aquel ?'),cats:['este/a (aquí)','ese/a (ahí)','aquel/la (allí)'],items:[
   {t:'… bolso que tengo en la mano',c:0},{t:'… chaqueta que llevas tú',c:1},{t:'… montaña que vemos lejos',c:2},{t:'… zapatos que me estoy probando',c:0},{t:'… señor del fondo de la calle',c:2},{t:'… libro que está a tu lado',c:1}]}
 ],T('Ejercicios de clasificación','Exercices de tri')),
 ESP.tab('dr',T('Ejercicios','Exercices à trous'),()=>
  ESP.set(T('Presente de indicativo','Présent de l’indicatif'),T('Conjuga el verbo.','Conjugue le verbe.'),[
   {q:'Mis hermanos ___ (vivir) en Madrid.',a:['viven']},{q:'Yo ___ (hacer) los deberes por la tarde.',a:['hago']},{q:'¿Tú ___ (querer) un café?',a:['quieres']},{q:'Nosotros ___ (poder) ir mañana.',a:['podemos'],x:T('nosotros no diptonga','nosotros ne diphtongue pas')},{q:'Mi padre ___ (dormir) mucho.',a:['duerme']},{q:'Yo no ___ (conocer) a tu suegra.',a:['conozco']},{q:'Ellos ___ (pedir) la cuenta.',a:['piden']},{q:'Yo ___ (salir) con mis primos.',a:['salgo']},{q:'¿Vosotros ___ (jugar) al fútbol?',a:['jugáis'],x:'jugar: juego, juegas… jugamos, jugáis'},{q:'Yo ___ (tener) dos sobrinos.',a:['tengo']},{q:'Mi abuela ___ (ir) al mercado los lunes.',a:['va']},{q:'¿Qué ___ (preferir) usted, té o café?',a:['prefiere']}])+
  ESP.set('Estar + gerundio',T('Completa con estar + gerundio.','Complète avec estar + gérondif.'),[
   {q:'Ahora mismo yo ___ (leer) un libro.',a:['estoy leyendo']},{q:'Los niños ___ (dormir).',a:['están durmiendo']},{q:'Mi tía ___ (hablar) por teléfono.',a:['está hablando']},{q:'¿Qué ___ (hacer, tú)?',a:['estás haciendo']},{q:'Nosotros ___ (pedir) la comida.',a:['estamos pidiendo']},{q:'Mi madre ___ (vestirse).',a:['se está vistiendo','está vistiéndose']}])+
  ESP.set(T('Demostrativos y posesivos','Démonstratifs et possessifs'),T('Elige la forma correcta.','Choisis la bonne forme.'),[
   {q:'¿Te gustan ___ zapatos de allí?',o:['estos','esos','aquellos'],a:2},{q:'Quiero ___ falda roja de aquí.',o:['esta','esa','aquella'],a:0},{q:'¿Cuánto cuesta ___ abrigo de ahí?',o:['este','ese','eso'],a:1},{q:'¿Qué es ___? — Un regalo para ti.',o:['este','esto','esta'],a:1},{q:'Ana y yo vamos a casa de ___ abuelos.',o:['nuestro','nuestros','sus'],a:1},{q:'Chicos, ¿dónde están ___ padres?',o:['vuestros','vuestro','sus'],a:0},{q:'Señor López, ¿es ___ hija?',o:['tu','su','vuestra'],a:1,x:T('usted → su','usted → su')},{q:'Tengo dos hermanas. ___ hermanas son médicas.',o:['Mi','Mis','Nuestras'],a:1}])+
  ESP.set(T('Vocabulario de la familia','Vocabulaire de la famille'),T('Escribe la palabra.','Écris le mot.'),[
   {q:'El padre de mi marido es mi ___.',a:['suegro']},{q:'La hija de mi hermano es mi ___.',a:['sobrina']},{q:'El marido de mi hija es mi ___.',a:['yerno']},{q:'La mujer de mi hijo es mi ___.',a:['nuera']},{q:'El hermano de mi mujer es mi ___.',a:['cuñado']},{q:'Una persona cuya pareja ha muerto está ___.',a:['viuda','viudo']},{q:'La nueva mujer de mi padre es mi ___.',a:['madrastra']},{q:'Los hijos de mis tíos son mis ___.',a:['primos']}]))
]
};

(function(){
const F=window.FICHE;
F.flashcards=[
{tag:'Familia',q:'el suegro / la suegra',a:T('padre / madre de tu pareja','le beau-père / la belle-mère (parents du conjoint)')},
{tag:'Familia',q:'el yerno / la nuera',a:T('marido de tu hija / mujer de tu hijo','le gendre / la belle-fille (bru)')},
{tag:'Familia',q:'el cuñado / la cuñada',a:T('hermano/a de tu pareja o pareja de tu hermano/a','le beau-frère / la belle-sœur')},
{tag:'Familia',q:'el padrastro / la madrastra',a:T('nueva pareja de tu padre / madre','le beau-père / la belle-mère (famille recomposée)')},
{tag:'Familia',q:'el hijastro / la hijastra',a:T('hijo/a de tu pareja','le beau-fils / la belle-fille (enfant du conjoint)')},
{tag:'Familia',q:'el sobrino / la sobrina',a:T('hijo/a de tu hermano/a','le neveu / la nièce')},
{tag:'Familia',q:'el nieto / la nieta',a:T('hijo/a de tu hijo/a','le petit-fils / la petite-fille')},
{tag:'Familia',q:'el prometido / el novio',a:T('prometido = con compromiso de boda · novio = pareja sin casar','fiancé · petit ami')},
{tag:'Familia',q:'el pariente',a:T('cualquier miembro de la familia (≠ los padres)','un membre de la famille (≠ <i>los padres</i> = les parents)')},
{tag:'Familia',q:'la familia política',a:T('la familia de tu pareja','la belle-famille')},
{tag:'Familia',q:'viudo/a · soltero/a',a:T('su pareja ha muerto · no está casado','veuf/veuve · célibataire')},
{tag:'Familia',q:'padre + madre = ?',a:'<b>los padres</b> '+T('(el masculino plural incluye los dos sexos)','(le masculin pluriel englobe les deux sexes)')},
{tag:'Descripción',q:T('¿Ser, tener o llevar? «… los ojos azules»','Ser, tener ou llevar ? « … los ojos azules »'),a:'<b>Tiene</b> los ojos azules.'},
{tag:'Descripción',q:T('¿Tener o llevar con la ropa?','Tener ou llevar pour les vêtements ?'),a:'<b>llevar</b>: '+T('lleva una falda vaquera (la tiene puesta)','<i>lleva una falda</i> = elle porte une jupe')},
{tag:'Descripción',q:T('Contrario de: simpático, sociable, alegre','Contraires de : simpático, sociable, alegre'),a:'antipático · tímido · serio / triste'},
{tag:'Descripción',q:T('¿Ser o estar? «Mi tío … casado con Clara»','Ser ou estar ? « Mi tío … casado con Clara »'),a:'<b>está</b> casado <b>con</b> Clara'},
{tag:'Ropa',q:'la falda · la camiseta · el abrigo',a:T('en América: la pollera · la remera · el tapado','jupe · t-shirt · manteau (Amérique : pollera, remera, tapado)')},
{tag:'Ropa',q:'algodón · lana · piel/cuero · seda',a:T('tejidos: un jersey de lana…','coton · laine · cuir · soie (<i>de</i> + matière)')},
{tag:'Ropa',q:T('¿Qué colores no cambian en género?','Quelles couleurs sont invariables en genre ?'),a:'gris, azul, verde, marrón, rosa, naranja (+ s / + es en plural)'},
{tag:'Presente',q:T('Presente de <b>pedir</b>','Présent de <b>pedir</b>'),a:'pido, pides, pide, pedimos, pedís, piden'},
{tag:'Presente',q:T('Presente de <b>jugar</b>','Présent de <b>jugar</b>'),a:'juego, juegas, juega, jugamos, jugáis, juegan'},
{tag:'Presente',q:T('1.ª persona: hacer, poner, salir, traer, conocer, saber','1<sup>re</sup> pers. : hacer, poner, salir, traer, conocer, saber'),a:'hago, pongo, salgo, traigo, conozco, sé'},
{tag:'Presente',q:T('Presente de <b>ir</b>','Présent de <b>ir</b>'),a:'voy, vas, va, vamos, vais, van'},
{tag:'Presente',q:T('¿Qué personas no diptongan en querer / poder?','Quelles personnes ne diphtonguent pas ?'),a:'nosotros y vosotros: queremos, queréis · podemos, podéis'},
{tag:'Gerundio',q:T('Formación del gerundio','Formation du gérondif'),a:'‑ar → ‑ando · ‑er/‑ir → ‑iendo'},
{tag:'Gerundio',q:T('Gerundio de dormir, pedir, leer, ir, decir, oír','Gérondif de dormir, pedir, leer, ir, decir, oír'),a:'durmiendo, pidiendo, leyendo, yendo, diciendo, oyendo'},
{tag:'Gerundio',q:T('¿Para qué sirve estar + gerundio?','À quoi sert estar + gérondif ?'),a:T('acción en desarrollo en este momento: <i>estoy cocinando</i>','action en cours : <i>estoy cocinando</i> = je suis en train de cuisiner')},
{tag:'Demostrativos',q:'aquí · ahí · allí',a:'este/esta/estos/estas · ese/esa/esos/esas · aquel/aquella/aquellos/aquellas'},
{tag:'Demostrativos',q:T('¿Esto o este? «¿Qué es …?»','Esto ou este ? « ¿Qué es …? »'),a:T('<b>esto</b> (neutro, sin nombre)','<b>esto</b> (neutre, jamais devant un nom)')},
{tag:'Posesivos',q:T('Posesivos de un poseedor','Possessifs (un possesseur)'),a:'mi/mis · tu/tus · su/sus'},
{tag:'Posesivos',q:T('Posesivos de varios poseedores','Possessifs (plusieurs possesseurs)'),a:'nuestro/a/os/as · vuestro/a/os/as · su/sus'},
{tag:'Posesivos',q:T('¿Con qué concuerda el posesivo?','Avec quoi s’accorde le possessif ?'),a:T('con la cosa poseída: <i>nuestros libros</i>','avec la chose possédée : <i>nuestros libros</i>')},
{tag:'Frecuencia',q:T('Ordena: a veces, siempre, nunca, a menudo, normalmente','Classe : a veces, siempre, nunca, a menudo, normalmente'),a:'siempre > normalmente > a menudo > a veces > nunca'},
{tag:'Cultura',q:'Manolo Blahnik',a:T('diseñador español de zapatos (padre checo, madre canaria)','créateur espagnol de chaussures')},
{tag:'Cultura',q:'Carolina Herrera',a:T('diseñadora venezolana, la más reconocida del mundo hispano','créatrice vénézuélienne, la plus célèbre du monde hispanique')}
];
const Q=(q,o,a,e)=>({q,o,a,e});
const S=[
{name:'Partie 1',desc:T('Familia y descripción','Famille et description'),q:[
Q(T('El padre de mi mujer es mi…','Le père de ma femme est mon…'),['cuñado','suegro','yerno','padrastro'],1,T('suegro = padre de la pareja.','suegro = père du conjoint.')),
Q(T('El marido de mi hija es mi…','Le mari de ma fille est mon…'),['nuero','sobrino','yerno','cuñado'],2,T('yerno / nuera.','yerno (gendre) / nuera (bru).')),
Q(T('«Mis padres» significa…','« Mis padres » signifie…'),[T('mi padre y mi madre','mon père et ma mère'),T('toda mi familia','toute ma famille'),T('mis abuelos paternos','mes grands-parents paternels'),T('mis parientes lejanos','mes parents éloignés')],0,T('Toda la familia = los parientes.','Toute la famille = los parientes.')),
Q(T('Completa: «Mi tía Clara … casada … Jaime.»','Complète : « Mi tía Clara … casada … Jaime. »'),['es / a','está / con','tiene / de','está / a'],1,T('estar casado/a con.','estar casado/a con.')),
Q(T('Completa: «Pierrick … los ojos marrones.»','Complète : « Pierrick … los ojos marrones. »'),['es','está','tiene','lleva'],2,T('Partes del cuerpo: tener.','Parties du corps : tener.')),
Q(T('Completa: «Hoy Ana … una falda roja.»','Complète : « Hoy Ana … una falda roja. »'),['tiene','es','está','lleva'],3,T('Ropa que tiene puesta: llevar.','Vêtement porté : llevar.')),
Q(T('Contrario de «sociable»:','Contraire de « sociable » :'),['tímido','divertido','trabajador','simpático'],0,'sociable ≠ tímido.'),
Q(T('¿Qué frase es correcta?','Quelle phrase est correcte ?'),['Tiene pelo largo.','Es el pelo largo.','Tiene el pelo largo.','Lleva los pelos largos.'],2,T('Con artículo: tiene el pelo largo.','Avec l’article : tiene el pelo largo.'))]},
{name:'Partie 2',desc:T('Ropa, colores, tener/llevar','Vêtements, couleurs, tener/llevar'),q:[
Q(T('«Un jersey … lana»','« Un jersey … lana »'),['en','de','con','por'],1,T('de + tejido.','de + matière.')),
Q(T('Plural correcto:','Pluriel correct :'),['unos zapatos marrónes','unos zapatos marrón','unos zapatos marrones','unos zapatos marrons'],2,T('marrón → marrones (sin tilde).','marrón → marrones (sans accent).')),
Q(T('«una camisa …» (azul)','« una camisa … » (bleue)'),['azula','azul','azules','azulo'],1,T('azul no cambia en femenino.','azul est invariable en genre.')),
Q(T('En América, «la falda» se dice…','En Amérique latine, « la falda » se dit…'),['la remera','la pollera','el tapado','los tenis'],1,'falda = pollera.'),
Q(T('¿Qué prenda llevas en los pies?','Que porte-t-on aux pieds ?'),['la gorra de lana','la corbata de seda','las zapatillas','el abrigo negro'],2,T('zapatillas (deportivas).','zapatillas = baskets.')),
Q(T('«¿Tú … gafas?» (llevar)','« ¿Tú … gafas? » (llevar)'),['llevas','llevan','lleva','llevamos'],0,T('tú → llevas.','tú → llevas.')),
Q(T('¿Qué color varía en ‑o/‑a?','Quelle couleur varie en ‑o/‑a ?'),['verde','gris','amarillo','rosa'],2,'amarillo/amarilla.')]},
{name:'Partie 3',desc:T('Presente y estar + gerundio','Présent et estar + gérondif'),q:[
Q(T('Yo … (conocer) a tus primos.','Yo … (conocer) a tus primos.'),['conoco','conozco','conozo','conosco'],1,'conocer → conozco.'),
Q(T('Nosotros … (querer) ir.','Nosotros … (querer) ir.'),['quieremos','queremos','queramos','quiramos'],1,T('nosotros no diptonga.','nosotros ne diphtongue pas.')),
Q(T('Ellos … (pedir) la cuenta.','Ellos … (pedir) la cuenta.'),['peden','piden','pidan','pedien'],1,'e → i: piden.'),
Q(T('Gerundio de «leer»:','Gérondif de « leer » :'),['leendo','leiendo','leyendo','lendo'],2,'leer → leyendo.'),
Q(T('Gerundio de «dormir»:','Gérondif de « dormir » :'),['dormiendo','duermiendo','durmiendo','dormando'],2,'o → u: durmiendo.'),
Q(T('«En este momento mis padres … la cena.»','« En este momento mis padres … la cena. »'),['están preparando','son preparando','preparan siempre','están preparado'],0,'estar + gerundio.'),
Q(T('Yo … (salir) con mis amigos los viernes.','Yo … (salir) con mis amigos los viernes.'),['salo','salgo','saligo','sale'],1,'salir → salgo.'),
Q(T('Mi hermano … (jugar) al tenis.','Mi hermano … (jugar) al tenis.'),['juga','juega','jugua','jiega'],1,'jugar → juega (u → ue).')]},
{name:'Partie 4',desc:T('Demostrativos, posesivos, frecuencia','Démonstratifs, possessifs, fréquence'),q:[
Q(T('«¿Te gustan … pantalones de allí?»','« ¿Te gustan … pantalones de allí? »'),['estos','esos','aquellos','aquellas'],2,T('allí → aquel/aquellos.','allí → aquellos.')),
Q(T('«¿Cuánto cuesta … bolso que tienes en la mano?» (tú lo tienes)','« ¿Cuánto cuesta … bolso que tienes en la mano? »'),['este','ese','aquel','eso'],1,T('Cerca de ti → ese.','Près de toi → ese.')),
Q(T('«¿Qué es …?»','« ¿Qué es …? »'),['este','esto','esta','ese'],1,T('Neutro sin nombre: esto.','Neutre sans nom : esto.')),
Q(T('«Juan, Ana, ¿son … padres?»','« Juan, Ana, ¿son … padres? »'),['vuestro','tus','vuestros','nuestro'],2,T('vosotros + plural: vuestros.','vosotros + pluriel : vuestros.')),
Q(T('«Ella lleva … libros» (de nosotros)','« Ella lleva … libros » (à nous)'),['nuestro','nuestros','sus','mis'],1,T('Concuerda con «libros».','Accord avec « libros ».')),
Q(T('«Voy a su casa» puede significar…','« Voy a su casa » peut signifier…'),[T('solo la casa de él, nunca la de ella','seulement chez lui, jamais chez elle'),T('la casa de él, de ella, de ellos o de usted','chez lui, elle, eux ou vous (usted)'),T('mi propia casa, donde vivo yo','chez moi, là où j’habite'),T('la casa de vosotros, mis amigos','chez vous (vosotros), mes amis')],1,T('su = un poseedor o varios.','su = un ou plusieurs possesseurs.')),
Q(T('Frecuencia más alta:','Fréquence la plus élevée :'),['a veces','a menudo','siempre','normalmente'],2,'siempre > normalmente > a menudo > a veces > nunca.'),
Q(T('«¿Con quién celebras tu cumpleaños?»','« ¿Con quién celebras tu cumpleaños? »'),['Mi familia.','Con mi familia.','A mi familia.','Para mi familia.'],1,T('Misma preposición en la respuesta.','Même préposition dans la réponse.'))]}
];
const FINAL=[
Q(T('La mujer de mi hijo es mi…','La femme de mon fils est ma…'),['suegra','cuñada','nuera','sobrina'],2,'nuera.'),
Q(T('«Mi hermano … el pelo corto y … una gorra.»','« Mi hermano … el pelo corto y … una gorra. »'),['es / tiene','tiene / lleva','lleva / es','está / tiene'],1,'tener + pelo · llevar + ropa.'),
Q(T('Gerundio de «vestir»:','Gérondif de « vestir » :'),['vestiendo','vistiendo','vestando','visteindo'],1,'e → i.'),
Q(T('Yo … (traer) el postre.','Yo … (traer) el postre.'),['traio','traigo','trago','traego'],1,'traer → traigo.'),
Q(T('«… zapatos de aquí son caros.»','« … zapatos de aquí son caros. »'),['Esos','Aquellos','Estos','Estas'],2,'aquí → estos.'),
Q(T('«Señora, ¿es … hijo?»','« Señora, ¿es … hijo? »'),['tu','su','vuestro','tuyo'],1,'usted → su.'),
Q(T('Contrario de «alegre»:','Contraire de « alegre » :'),['serio','abierto','divertido','sociable'],0,'alegre ≠ serio / triste.'),
Q(T('Mi abuela … (dormir) la siesta.','Mi abuela … (dormir) la siesta.'),['dorme','duerme','durme','duermi'],1,'o → ue.'),
Q(T('Abuelo + abuela =','Abuelo + abuela ='),['los abuelas','las abuelos','los abuelos','los padres'],2,T('masculino plural.','masculin pluriel.')),
Q(T('«Una blusa … seda»','« Una blusa … seda »'),['con','de','a','en'],1,'de + tejido.'),
Q(T('¿Qué frase es correcta?','Quelle phrase est correcte ?'),['Esto pantalón es bonito.','Este pantalón es bonito.','Esta pantalón es bonito.','Ese pantalones es bonito.'],1,'este + masc. sing.'),
Q(T('«Ahora … (nosotros, comer).»','« Ahora … (nosotros, comer). »'),['estamos comiendo','somos comiendo','estamos comendo','comemos siempre'],0,'estar + ‑iendo.'),
Q(T('Manolo Blahnik es famoso por sus…','Manolo Blahnik est célèbre pour ses…'),[T('camisetas de colores','t-shirts colorés'),T('perfumes','parfums'),T('zapatos','chaussures'),T('vestidos presidenciales','robes présidentielles')],2,T('Custo = camisetas; Narciso Rodríguez = vestido de Michelle Obama.','Custo = t-shirts ; Narciso Rodríguez = robe de Michelle Obama.')),
Q(T('Vosotros … (preferir) el té.','Vosotros … (preferir) el té.'),['prefieréis','preferís','prefieren','preferéis'],1,'vosotros no diptonga: preferís.'),
Q(T('«No celebro … mi cumpleaños.»','« No celebro … mi cumpleaños. »'),['siempre','nunca','a menudo','a veces'],1,T('no + verbo + nunca.','no + verbe + nunca.'))
];
window.__SERIES=S.concat([{name:'QCM final',desc:T('Toda la unidad 4','Toute l’unité 4')+' · '+FINAL.length+' questions',q:FINAL}]);
window.__SERIES.forEach((s,si)=>s.q.forEach((q,j)=>{const T2=(j+si)%q.o.length;if(T2===q.a)return;const o=q.o.slice();[o[q.a],o[T2]]=[o[T2],o[q.a]];q.o=o;q.a=T2;}));
F.qcm=FINAL;
})();

;return window.FICHE;})();F.ess=ESS["espagnol-4"]||null;F.essMeta={"course": "LV1 (Langue) · Espagnol", "label": "Unidad 4", "title": "En familia"};F.nb=NB["espagnol-4"]||null;F.qcmSeries=window.__SERIES;F.mixName="Mélange aléatoire";return F;};
CH["espagnol-6"]=function(){const F=(function(){window.__SC=undefined;window.__TRI=undefined;window.FICHE=undefined;window.__SERIES=undefined;
window.FICHE={
id:'esp6',
sections:[
{id:'ocio',title:T('1. Ocio y tiempo libre','1. Loisirs et temps libre'),html:`
${B(`<p>Actividades del libro (pp. 63‑65, Bilbao) y del oral: hay que saber <mark class="k">hablar de lo que haces en tu tiempo libre</mark> y reaccionar a los gustos de los demás.</p>`,`<p>Activités du livre (pp. 63‑65, Bilbao) et de l’oral : il faut savoir <mark class="k">parler de ses loisirs</mark> et réagir aux goûts des autres.</p>`)}
<div class="tbl"><table><tr><th>${T('Tipo','Type')}</th><th>${T('Actividades','Activités')}</th></tr>
<tr><td>${T('Culturales','Culturelles')}</td><td>ver una exposición · visitar un museo · ver una obra de teatro · ir a un concierto · escuchar un concierto de jazz · ver una película · leer · hacer fotos · ver espectáculos de danza</td></tr>
<tr><td>${T('Deporte','Sport')}</td><td>practicar deporte · hacer surf · jugar al voleibol / al baloncesto / al fútbol / al tenis · esquiar · montar en bicicleta · ver un partido de fútbol · practicar deportes de riesgo (escalada, rápel)</td></tr>
<tr><td>${T('Comida y bebida','Manger et boire')}</td><td>tomar pinchos / tapas · tomar algo de beber · comer / cenar fuera · ir de tapas (tapear)</td></tr>
<tr><td>${T('Al aire libre','En plein air')}</td><td>pasear por la playa / por la ciudad · hacer senderismo · descansar y disfrutar de la naturaleza · hacer una visita guiada</td></tr>
<tr><td>${T('Otros','Autres')}</td><td>ir de compras · bailar · cantar · ir a la discoteca · salir con amigos · chatear · ver la televisión · jugar a juegos de mesa · dormir</td></tr></table></div>
<div class="box retenir"><b class="t">${T('Fíjate','À retenir')}</b>${B(`<ul><li><b>tomar</b> = comer o beber: <i>tomar un café, tomar pinchos</i>.</li><li><b>jugar a</b> + deporte/juego (<i>jugar <b>al</b> fútbol</i>) ≠ <b>tocar</b> + instrumento (<i>tocar la guitarra</i>).</li><li><b>montar en</b> bicicleta (España) = <b>andar en</b> bicicleta (América). Baloncesto (España) = básquet (América).</li></ul>`,`<ul><li><b>tomar</b> = manger ou boire : <i>tomar un café, tomar pinchos</i>.</li><li><b>jugar a</b> + sport/jeu (<i>jugar <b>al</b> fútbol</i>) ≠ <b>tocar</b> + instrument (<i>tocar la guitarra</i>).</li><li><b>montar en</b> bicicleta (Espagne) = <b>andar en</b> bicicleta (Amérique). Baloncesto = básquet.</li></ul>`)}</div>
<div class="box plus"><b class="t">${T('Bilbao (libro pp. 64‑65)','Bilbao (livre pp. 64‑65)')}</b>${B(`<p>Playa de Arrietara (surf) · Museo Guggenheim (arte del siglo XX) · Auditorio Mitxelena (jazz) · Estadio de San Mamés (Athletic Club) · Casco Viejo o «las 7 calles» (más de 200 bares: pinchos) · Parque de Doña Casilda (jardín inglés, 1907) · Puente Colgante de Vizcaya (Patrimonio de la Humanidad) · Teatro Arriaga.</p>`,`<p>Plage d’Arrietara (surf) · Musée Guggenheim (art du XX<sup>e</sup> s.) · Auditorium Mitxelena (jazz) · Stade de San Mamés (Athletic Club) · Casco Viejo ou « les 7 rues » (plus de 200 bars : pinchos) · Parc Doña Casilda (jardin anglais, 1907) · Pont suspendu de Biscaye (patrimoine mondial) · Théâtre Arriaga.</p>`)}</div>
`},
{id:'gustar',title:T('2. Gustar, encantar, interesar','2. Gustar, encantar, interesar'),html:`
${B(`<p>Para <mark class="k">expresar gustos</mark> usamos <b>gustar</b> y <b>encantar</b>; para <mark class="k">expresar intereses</mark>, <b>interesar</b>. Tienen una construcción especial: <b>la cosa que gusta es el sujeto</b>, por eso el verbo concuerda con ella.</p>`,`<p>Pour <mark class="k">exprimer ses goûts</mark> : <b>gustar</b> (plaire) et <b>encantar</b> (adorer) ; pour ses <mark class="k">centres d’intérêt</mark> : <b>interesar</b>. Construction particulière : <b>la chose qui plaît est le sujet</b>, donc le verbe s’accorde avec elle (comme « ça me plaît / ils me plaisent »).</p>`)}
<div class="tbl"><table><tr><th>${T('(Refuerzo)','(Insistance)')}</th><th>${T('Pronombre','Pronom')}</th><th>${T('Verbo','Verbe')}</th><th>${T('Lo que gusta','Ce qui plaît')}</th></tr>
<tr><td>(a mí)</td><td><b>me</b></td><td rowspan="6">gust<b>a</b> · encant<b>a</b> · interes<b>a</b><br>—<br>gust<b>an</b> · encant<b>an</b> · interes<b>an</b></td><td rowspan="6">+ ${T('infinitivo / nombre singular','infinitif / nom singulier')}<br>—<br>+ ${T('nombre plural','nom pluriel')}</td></tr>
<tr><td>(a ti)</td><td><b>te</b></td></tr><tr><td>(a él, ella, usted)</td><td><b>le</b></td></tr><tr><td>(a nosotros/as)</td><td><b>nos</b></td></tr><tr><td>(a vosotros/as)</td><td><b>os</b></td></tr><tr><td>(a ellos, ellas, ustedes)</td><td><b>les</b></td></tr></table></div>
<div class="box ex"><b class="t">${T('Ejemplos','Exemples')}</b><p lang="es"><i>Me gusta jugar al tenis. · Me encanta el café. · Me interesan los libros de historia. · A Marta le gusta hacer fotos. · A mis amigos les encantan los juegos de mesa. · A Marta no le gusta ir de compras.</i></p></div>
<div class="box piege"><b class="t">${T('Errores que aparecen en tus ejercicios','Erreurs relevées dans tes exercices')}</b>${B(`<ul><li><s>A Marta <b>se</b> encantan los juegos de mesa</s> → A Marta <b>le</b> encantan… (nunca <b>se</b>).</li><li><s>A Marta no <b>les</b> gusta comer palomitas</s> → A Marta no <b>le</b> gusta… (una persona = <b>le</b>).</li><li><s>A María le <b>gusta</b> las flores amarillas</s> → le <b>gustan</b> las flores (plural).</li><li><s>Se interezco</s> → <b>me interesa</b> · <s>les interezan</s> → les <b>interesan</b>.</li><li><s>A mí gusta el café</s> → A mí <b>me</b> gusta (el pronombre es obligatorio; <i>a mí</i> es opcional).</li><li><s>Yo gusto el cine</s> → <b>Me gusta</b> el cine.</li></ul>`,`<ul><li><s>A Marta <b>se</b> encantan…</s> → A Marta <b>le</b> encantan… (jamais <b>se</b>).</li><li><s>A Marta no <b>les</b> gusta…</s> → no <b>le</b> gusta (une personne = <b>le</b>).</li><li><s>A María le <b>gusta</b> las flores</s> → le <b>gustan</b> las flores (pluriel).</li><li><s>Se interezco</s> → <b>me interesa</b> · <s>les interezan</s> → les <b>interesan</b>.</li><li><s>A mí gusta</s> → A mí <b>me</b> gusta (pronom obligatoire ; <i>a mí</i> est facultatif).</li><li><s>Yo gusto el cine</s> → <b>Me gusta</b> el cine.</li></ul>`)}</div>
<div class="box retenir"><b class="t">${T('Truco','Astuce')}</b>${B(`<p>Mira lo que va <b>después</b> del verbo (tus notas: «accorder avec la deuxième partie de la phrase»): infinitivo(s) o nombre singular → <b>‑a</b>; nombre plural → <b>‑an</b>. <i>Me gusta bailar y cantar</i> (infinitivos → singular).</p><p><b>Encantar</b> ya significa «gustar mucho»: <s>me encanta mucho</s>.</p>`,`<p>Regarde ce qui vient <b>après</b> le verbe (« accorder avec la deuxième partie de la phrase ») : infinitif(s) ou nom singulier → <b>‑a</b> ; nom pluriel → <b>‑an</b>. <i>Me gusta bailar y cantar</i> (des infinitifs → singulier).</p><p><b>Encantar</b> veut déjà dire « aimer beaucoup » : jamais <s>me encanta mucho</s>.</p>`)}</div>
`},
{id:'cuantif',title:T('3. Adverbios cuantificadores: mucho, bastante, poco, nada','3. Adverbes de quantité : mucho, bastante, poco, nada'),html:`
<div class="tbl"><table><tr><th></th><th>${T('Frase','Phrase')}</th><th>${T('Francés','Français')}</th></tr>
<tr><td>😍</td><td>Me <b>encanta</b> el cine.</td><td>${T('','J’adore le cinéma.')}</td></tr>
<tr><td>😊😊</td><td>Me gusta <b>mucho</b> el fútbol.</td><td>${T('','J’aime beaucoup le foot.')}</td></tr>
<tr><td>🙂</td><td>Me gusta <b>bastante</b> cocinar.</td><td>${T('','J’aime assez / plutôt bien cuisiner.')}</td></tr>
<tr><td>😕</td><td>Me gusta <b>poco</b> bailar. = <b>No</b> me gusta <b>mucho</b> bailar.</td><td>${T('','Je n’aime pas trop danser.')}</td></tr>
<tr><td>😖</td><td><b>No</b> me gustan <b>nada</b> los deportes de riesgo.</td><td>${T('','Je n’aime pas du tout…')}</td></tr></table></div>
<div class="box piege"><b class="t">${T('Cuidado','Piège')}</b>${B(`<ul><li><b>nada</b> necesita <b>no</b> delante del verbo: <i>No me gusta nada</i>.</li><li>El adverbio va detrás del verbo: <i>me gusta <b>mucho</b></i> (no <s>me mucho gusta</s>).</li><li>Con <b>encantar</b> no se usan estos adverbios: <s>me encanta mucho</s>.</li><li>Delante de un nombre, <i>mucho</i> es adjetivo y concuerda: <i>Hay <b>muchas</b> actividades</i>.</li></ul>`,`<ul><li><b>nada</b> exige <b>no</b> devant le verbe : <i>No me gusta nada</i>.</li><li>L’adverbe se place après le verbe : <i>me gusta <b>mucho</b></i>.</li><li>Pas d’adverbe avec <b>encantar</b> : <s>me encanta mucho</s>.</li><li>Devant un nom, <i>mucho</i> est adjectif et s’accorde : <i>Hay <b>muchas</b> actividades</i>.</li></ul>`)}</div>
`},
{id:'tambien',title:T('4. Reaccionar: también, tampoco, sí, no','4. Réagir : también, tampoco, sí, no'),html:`
<div class="tbl"><table><tr><th>${T('Lo que dice el otro','Ce que dit l’autre')}</th><th>${T('Mismo gusto','Même goût')}</th><th>${T('Gusto diferente','Goût différent')}</th></tr>
<tr><td>${T('Frase afirmativa','Phrase affirmative')}: <i>Me gusta el cine. / Voy al cine.</i></td><td><b>A mí también. / Yo también.</b></td><td><b>A mí no. / Yo no.</b></td></tr>
<tr><td>${T('Frase negativa','Phrase négative')}: <i>No me gusta el café. / No tomo café.</i></td><td><b>A mí tampoco. / Yo tampoco.</b></td><td><b>A mí sí. / Yo sí.</b></td></tr></table></div>
<div class="box retenir"><b class="t">${T('¿A mí o yo?','A mí ou yo ?')}</b>${B(`<p>Con <b>gustar, encantar, interesar</b> se reacciona con <b>a mí, a ti, a él…</b>: <i>Me encantan los coches. — <b>A mí</b> también.</i> Con los demás verbos, con <b>yo, tú, él…</b>: <i>Voy al cine. — <b>Yo</b> también.</i></p>`,`<p>Avec <b>gustar, encantar, interesar</b>, on réagit avec <b>a mí, a ti, a él…</b> : <i>Me encantan los coches. — <b>A mí</b> también.</i> Avec les autres verbes, avec <b>yo, tú…</b> : <i>Voy al cine. — <b>Yo</b> también.</i></p>`)}</div>
<div class="box piege"><b class="t">${T('La trampa','Le piège')}</b>${B(`<p>Ante una frase <b>negativa</b> con la que <b>estás de acuerdo</b>, no se dice <s>a mí también</s> sino <b>a mí tampoco</b> (= «moi non plus»). Si <b>no estás de acuerdo</b> con una negativa: <b>a mí sí</b> (= «moi si»).</p><p>Tus respuestas al ejercicio 3 (p. 73): <i>No me gusta la carne → A mí sí · A mis amigos y a mí nos gusta ir al cine → A mí también · …</i> ✔.</p>`,`<p>Face à une phrase <b>négative</b> avec laquelle tu es <b>d’accord</b>, on ne dit pas <s>a mí también</s> mais <b>a mí tampoco</b> (« moi non plus »). Si tu n’es <b>pas d’accord</b> avec une négative : <b>a mí sí</b> (« moi si »).</p><p>Tes réponses à l’exercice 3 (p. 73) : <i>No me gusta la carne → A mí sí · …nos gusta ir al cine → A mí también</i> ✔.</p>`)}</div>
`},
{id:'comida',title:T('5. La comida: menú del día, platos, preparaciones','5. La nourriture : menu du jour, plats, préparations'),html:`
${B(`<p>El <mark class="k">menú del día</mark> (comida de mediodía, de lunes a viernes) tiene un <b>primer plato</b>, un <b>segundo plato</b> y un <b>postre</b>; el precio suele incluir <b>pan, bebida y postre o café</b>.</p>`,`<p>Le <mark class="k">menú del día</mark> (menu du midi en semaine) comporte un <b>primer plato</b> (entrée), un <b>segundo plato</b> (plat principal) et un <b>postre</b> (dessert) ; le prix inclut en général <b>pain, boisson et dessert ou café</b>.</p>`)}
<div class="tbl"><table><tr><th>${T('Primeros platos','Entrées')}</th><th>${T('Segundos platos','Plats')}</th><th>${T('Postres','Desserts')}</th><th>${T('Bebidas','Boissons')}</th></tr>
<tr><td>tortilla de patatas · sopa de marisco · ensalada mixta · parrillada de verduras · gazpacho · crema de verduras · paella de marisco · consomé · huevos benedictine</td><td>pollo asado con patatas · hamburguesa con queso · filete de merluza a la plancha · salmón a la plancha · entrecot de ternera con salsa de setas · merluza con cebolla y pimientos · chuletas de cordero · callos a la madrileña · fabada asturiana</td><td>fruta del tiempo · flan casero · helado · tarta de chocolate · arroz con leche · crema catalana · natillas</td><td>agua (con gas / sin gas) · refresco · vino (tinto, blanco) · cerveza / una caña · zumo de naranja · gaseosa · café</td></tr></table></div>
<h3 class="ex-h">${T('Combinaciones típicas (Evaluación 1, p. 73)','Associations typiques (Évaluation 1, p. 73)')}</h3>
<div class="vt" lang="es"><div><b>flan</b><small>casero</small></div><div><b>tarta</b><small>de chocolate</small></div><div><b>agua</b><small>con gas / sin gas</small></div><div><b>pescado / carne / verduras</b><small>a la plancha / a la parrilla</small></div><div><b>sopa / crema</b><small>de marisco / de verduras</small></div><div><b>tortilla</b><small>de patatas / francesa</small></div><div><b>pollo</b><small>con patatas / con ensalada</small></div><div><b>sándwich</b><small>mixto</small></div></div>
<h3 class="ex-h">${T('Formas de preparación y tipos de platos (cuadernillo, ej. 17)','Modes de préparation et types de plats (cahier, ex. 17)')}</h3>
<div class="tbl"><table><tr><th>${T('Formas de preparación','Modes de préparation')}</th><th>${T('Tipos de platos','Types de plats')}</th></tr>
<tr><td>a la brasa · a la plancha · a la parrilla · al horno · al vapor · asado/a · cocido/a · crudo/a · estofado/a · fermentado/a · frito/a · hervido/a · pasado/a · pelado/a · picado/a · quemado/a · rallado/a · rebozado/a · a la romana · troceado/a · a la vinagreta · al punto · poco hecho · muy hecho</td><td>el aperitivo · el canapé · el pincho · la tapa · la ración · la media ración · la tosta · la sopa · el plato combinado · el plato único · el primer plato · el segundo plato · el postre</td></tr></table></div>
${B(`<p><small>Francés útil: a la plancha = grillé sur plaque · al horno = au four · asado = rôti · cocido / hervido = bouilli · crudo = cru · frito = frit · rebozado / a la romana = pané / en beignet · estofado = mijoté · al punto = à point · poco hecho = saignant · muy hecho = bien cuit.</small></p>`,`<p><small>a la plancha = grillé sur plaque · al horno = au four · asado = rôti · cocido / hervido = bouilli · crudo = cru · frito = frit · rebozado / a la romana = pané / en beignet · estofado = mijoté · al punto = à point · poco hecho = saignant · muy hecho = bien cuit.</small></p>`)}
<h3 class="ex-h">${T('Ingredientes','Ingrédients')}</h3>
<div class="vt" lang="es"><div><b>el aceite</b><small>${T('','huile')}</small></div><div><b>las aceitunas</b><small>${T('','olives')}</small></div><div><b>el ajo</b><small>${T('','ail')}</small></div><div><b>la cebolla</b><small>${T('','oignon')}</small></div><div><b>el arroz</b><small>${T('','riz')}</small></div><div><b>el huevo</b><small>${T('','œuf')}</small></div><div><b>el limón / la lima</b><small>${T('','citron / citron vert')}</small></div><div><b>el maíz</b><small>${T('','maïs')}</small></div><div><b>el marisco · las gambas / los camarones</b><small>${T('','fruits de mer · crevettes')}</small></div><div><b>el pescado</b><small>${T('','poisson')}</small></div><div><b>el pollo</b><small>${T('','poulet')}</small></div><div><b>la ternera / la res</b><small>${T('','bœuf (veau)')}</small></div><div><b>el queso</b><small>${T('','fromage')}</small></div><div><b>la sal · las especias</b><small>${T('','sel · épices')}</small></div><div><b>el caldo · la salsa</b><small>${T('','bouillon · sauce')}</small></div><div><b>las uvas</b><small>${T('','raisins')}</small></div><div><b>las alubias</b><small>${T('','haricots')}</small></div><div><b>el pimiento · el ají</b><small>${T('','poivron · piment')}</small></div><div><b>el trigo</b><small>${T('','blé')}</small></div><div><b>las setas</b><small>${T('','champignons')}</small></div></div>
<div class="box plus"><b class="t">${T('España / América','Espagne / Amérique')}</b><p lang="es">patata ↔ papa · zumo ↔ jugo · tarta / pastel ↔ torta · ternera ↔ res · gambas ↔ camarones · tapa ↔ botana · pimiento picante ↔ ají</p></div>
<h3 class="ex-h">${T('Las comidas del día','Les repas de la journée')}</h3>
${B(`<p><b>el desayuno</b> (mañana) · <b>el almuerzo</b> (media mañana o mediodía) · <b>la comida</b> (14‑15 h en España) · <b>la merienda</b> (tarde) · <b>la cena</b> (21‑22 h). Los horarios españoles son más tardíos que los franceses.</p>`,`<p><b>el desayuno</b> (petit-déjeuner) · <b>el almuerzo</b> (en-cas du matin ou déjeuner) · <b>la comida</b> (déjeuner, vers 14‑15 h en Espagne) · <b>la merienda</b> (goûter) · <b>la cena</b> (dîner, vers 21‑22 h). Horaires plus tardifs qu’en France.</p>`)}
`},
{id:'restaurante',title:T('6. En el restaurante','6. Au restaurant'),html:`
<div class="tbl"><table><tr><th>${T('Camarero/a','Serveur / serveuse')}</th><th>${T('Cliente','Client')}</th></tr>
<tr><td>¿Qué quieres/queréis tomar? (informal) · ¿Qué quiere/quieren tomar? (formal) · ¿Han elegido ya?</td><td>Sí. · No, todavía no. · Un momento, por favor.</td></tr>
<tr><td>¿Qué va(n) a tomar de primero? · ¿Y de segundo? · ¿Y de postre? · ¿Y de beber?</td><td>(De primero) yo quiero… · Para mí… · A mí me trae…</td></tr>
<tr><td>¿Quiere(n) tomar café / algo más? · ¿Con gas o sin gas? · ¿Cómo quiere el filete?</td><td>Sin gas, por favor. · Poco hecho / al punto / muy hecho.</td></tr></table></div>
<div class="tbl"><table><tr><th>${T('Pedir una explicación','Demander une explication')}</th><th>${T('Pedir la cuenta / pagar','Demander l’addition / payer')}</th><th>${T('Reservar / otros','Réserver / autres')}</th></tr>
<tr><td>¿Qué es / Qué lleva el gazpacho? · ¿Qué son / Qué llevan las albóndigas? · ¿De qué es la tarta de la casa? · ¿Con qué va el pollo? · ¿La paella es de marisco?</td><td>¿Cuánto es (todo)? (informal) · La cuenta, por favor. · ¿Me/Nos trae la cuenta, por favor? (formal) · ¿Podemos pagar por separado?</td><td>Quería reservar una mesa para cuatro personas a las nueve. · ¿Me trae la carta, por favor? · ¿Me puede cambiar el vaso? · ¿Dónde están los servicios? · ¿Tienen café descafeinado?</td></tr></table></div>
<div class="box ex"><b class="t">${T('Diálogo modelo (Evaluación 4, p. 73 — tus respuestas, correctas)','Dialogue modèle (Évaluation 4, p. 73 — tes réponses, justes)')}</b><p lang="es"><i>— Hola, buenos días. — Buenos días. — ¿Qué quieren tomar? — <b>Yo, de primero, quiero la ensalada mixta.</b> — Muy bien. ¿Y usted? — Para mí las verduras a la parrilla. — <b>¿Y de segundo?</b> — Para mí la merluza a la plancha. — <b>¿La paella es de marisco?</b> — Sí. — Pues yo quiero la paella. — <b>¿Y de beber?</b> — Yo, un refresco de naranja. ¿Y para usted? — <b>Para mí, agua.</b> — ¿Con gas o sin gas? — <b>Sin gas, por favor.</b></i></p></div>
<h3 class="ex-h">${T('Valorar un plato (cuadernillo, ej. 20)','Juger un plat (cahier, ex. 20)')}</h3>
<div class="tbl"><table><tr><th>${T('Positivas','Positives')}</th><th>${T('Negativas','Négatives')}</th></tr>
<tr><td>está buenísimo/a · está delicioso/a · está de muerte · está muy sabroso/a · es muy saludable · es muy ligero/a · sabe a gloria · es exquisito/a · está para chuparse los dedos</td><td>está asqueroso/a · es demasiado grasiento/a · está soso/a · sabe a rayos · es incomestible · está quemado/a · está malísimo/a · es horrible · es muy pesado/a · no sabe a nada · está demasiado hecho/a</td></tr></table></div>
${B(`<p><small><b>estar</b> = impresión de este plato concreto (<i>esta sopa está sosa</i>); <b>ser</b> = característica general (<i>la fabada es pesada</i>).</small></p>`,`<p><small><b>estar</b> = impression sur ce plat précis (<i>esta sopa está sosa</i> = fade) ; <b>ser</b> = caractéristique générale (<i>la fabada es pesada</i> = lourde). « Sabe a gloria » = délicieux ; « sabe a rayos » = infect.</small></p>`)}
<h3 class="ex-h">${T('Llevar, traer, poner (cuadernillo p. 13)','Llevar, traer, poner (cahier p. 13)')}</h3>
<div class="tbl"><table><tr><th>${T('Verbo','Verbe')}</th><th>${T('Idea','Idée')}</th><th>${T('Ejemplos','Exemples')}</th></tr>
<tr><td><b>llevar</b></td><td>${T('movimiento desde aquí hacia otro lugar; tener un ingrediente','mouvement d’ici vers ailleurs ; contenir un ingrédient')}</td><td>¿Es para comer aquí o para llevar? · La hamburguesa lleva queso. · Este plato no lleva sal. · Lleva tú el postre a casa de Mario.</td></tr>
<tr><td><b>traer</b></td><td>${T('movimiento hacia el hablante','mouvement vers celui qui parle')}</td><td>¿Me trae la carta, por favor? · Tráigame un café con leche. · Ahora le traigo el postre.</td></tr>
<tr><td><b>poner</b></td><td>${T('colocar, servir, añadir','placer, servir, ajouter')}</td><td>¿Le pongo algo de beber? · Te pongo otra tapa. · Ponle más sal. · Pon los cubiertos en la mesa.</td></tr></table></div>
<h3 class="ex-h">${T('Preposiciones en el contexto de la comida (cuadernillo p. 14)','Prépositions dans le contexte de la nourriture (cahier p. 14)')}</h3>
<div class="tbl"><table><tr><th>${T('Prep.','Prép.')}</th><th>${T('Uso','Emploi')}</th><th>${T('Ejemplos','Exemples')}</th></tr>
<tr><td><b>de</b></td><td>${T('sabor / origen / contenido','parfum / origine / contenu')}</td><td>helado de chocolate · plátano de Canarias · paella de marisco · bocadillo de tomate · zumo de naranja</td></tr>
<tr><td><b>a</b></td><td>${T('forma de cocinar','mode de cuisson')}</td><td>pollo a la plancha · arroz a la cubana · calamares a la romana</td></tr>
<tr><td><b>con</b></td><td>${T('acompañamiento / añadir','accompagnement / ajout')}</td><td>hamburguesa con patatas · café con hielo · hamburguesa con queso y bacon</td></tr>
<tr><td><b>sin</b></td><td>${T('quitar','enlever')}</td><td>leche sin lactosa · ensalada sin cebolla · agua sin gas</td></tr>
<tr><td><b>por</b></td><td>${T('cambio / sustitución','échange / remplacement')}</td><td>¿Puedo cambiar las patatas por verduras? · ¿Podemos cambiar el pescado por carne?</td></tr></table></div>
<h3 class="ex-h">${T('La mesa y las personas (anexo del cuadernillo)','La table et les personnes (annexe du cahier)')}</h3>
<div class="vt" lang="es"><div><b>los cubiertos</b><small>el cuchillo · el tenedor · la cuchara</small></div><div><b>la servilleta · el mantel</b><small>${T('','serviette · nappe')}</small></div><div><b>la copa · el vaso · la taza</b><small>${T('','verre à pied · verre · tasse')}</small></div><div><b>el plato hondo / llano</b><small>${T('','assiette creuse / plate')}</small></div><div><b>la jarra de agua · la bandeja</b><small>${T('','carafe · plateau')}</small></div><div><b>el salero · la aceitera · la vinagrera · el azucarero</b><small>${T('','salière · huilier · vinaigrier · sucrier')}</small></div><div><b>la carta · el menú del día · la propina</b><small>${T('','la carte · le menu · le pourboire')}</small></div><div><b>el camarero · el cocinero · el maître · el dueño · el comensal</b><small>${T('','serveur · cuisinier · maître d’hôtel · patron · convive')}</small></div><div><b>una caña · una copa de vino · una botella de agua · una jarra de sangría · un tinto de verano</b><small>${T('','demi de bière · verre de vin · bouteille · pichet · vin rouge + limonade')}</small></div></div>
`},
{id:'tapas',title:T('7. Las tapas','7. Les tapas'),html:`
${B(`<p>Una <mark class="k">tapa</mark> es un aperitivo que se sirve con la bebida; en algunas ciudades es <b>gratuita</b>. La tapa de mayor tamaño que se comparte es una <b>ración</b> (o media ración). Salir a comer o cenar tapas se llama <b>tapear</b> o <b>ir de tapas</b>. En el norte (País Vasco) se llaman <b>pinchos</b> (<i>pintxos</i> en euskera) y no son gratuitos. En México: <b>botana</b>.</p>`,`<p>Une <mark class="k">tapa</mark> est un amuse-bouche servi avec la boisson ; dans certaines villes elle est <b>gratuite</b>. Une portion plus grande à partager = <b>ración</b> (ou media ración). Sortir manger des tapas = <b>tapear</b> / <b>ir de tapas</b>. Dans le nord (Pays basque) : <b>pinchos</b> (<i>pintxos</i>), payants. Au Mexique : <b>botana</b>.</p>`)}
<div class="tbl"><table><tr><th>Tapa</th><th>${T('Descripción','Description')}</th></tr>
<tr><td><b>croquetas</b></td><td>${T('masa de bechamel con jamón, bacalao o pollo, rebozada en huevo y pan rallado y frita','béchamel (jambon, morue ou poulet) panée et frite')}</td></tr>
<tr><td><b>pulpo a la gallega</b></td><td>${T('pulpo cocido y troceado con pimentón (Galicia)','poulpe cuit, coupé, au paprika (Galice)')}</td></tr>
<tr><td><b>patatas bravas</b></td><td>${T('patatas fritas con salsa brava picante (a veces alioli)','pommes de terre frites, sauce piquante')}</td></tr>
<tr><td><b>pimientos de Padrón</b></td><td>${T('pimientos verdes pequeños fritos: «unos pican y otros no»','petits poivrons verts frits : « certains piquent, d’autres non »')}</td></tr>
<tr><td><b>huevos estrellados</b></td><td>${T('huevos fritos sobre patatas fritas con jamón ibérico','œufs au plat sur frites avec jambon ibérique')}</td></tr>
<tr><td><b>tortilla de patatas · jamón ibérico · gambas al ajillo · boquerones · calamares a la romana</b></td><td>${T('otras tapas clásicas','autres tapas classiques')}</td></tr></table></div>
`},
{id:'negocios',title:T('8. La comida de negocios','8. Le repas d’affaires'),html:`
${B(`<p>Para invitar a clientes importantes, el restaurante tiene que ser <b>tranquilo</b>, con <b>buen servicio</b>, <b>reservable</b>, a ser posible con <b>salón privado</b>, de <b>calidad</b> y adaptado a los gustos y restricciones de los invitados.</p>`,`<p>Pour inviter des clients importants, le restaurant doit être <b>calme</b>, avec un <b>bon service</b>, <b>réservable</b>, si possible avec un <b>salon privé</b>, de <b>qualité</b> et adapté aux goûts et régimes des invités.</p>`)}
<div class="box retenir"><b class="t">${T('Consejos para una comida de negocios (cuadernillo p. 17)','Conseils pour un repas d’affaires (cahier p. 17)')}</b>${B(`<ul><li><b>Conocer a tus invitados</b>: cultura, religión, alergias, qué alimentos consumen.</li><li>Que tus invitados <b>se sientan cómodos</b> en todo momento.</li><li>Si se habla de temas importantes, <b>reservar un comedor o salón privado</b>.</li><li>No confundir la competencia de los negocios con la <b>mala educación</b>.</li><li>Si la negociación va mal, usar la comida como <b>receso</b>, con una sonrisa.</li><li><b>No</b> entrar en discusiones acaloradas ni subir el tono.</li><li>Tener <b>pactado de antemano el pago de la cuenta</b>.</li><li><b>No ir acompañado</b>: es una comida profesional.</li></ul>`,`<ul><li><b>Connaître ses invités</b> : culture, religion, allergies, ce qu’ils mangent.</li><li>Faire en sorte qu’ils <b>se sentent à l’aise</b>.</li><li>Pour les sujets importants, <b>réserver un salon privé</b>.</li><li>Ne pas confondre compétition et <b>impolitesse</b>.</li><li>Si la négociation tourne mal, faire du repas une <b>pause</b>, avec le sourire.</li><li><b>Pas</b> de discussions animées ni de ton qui monte.</li><li><b>Régler l’addition à l’avance</b>.</li><li><b>Ne pas venir accompagné</b> : c’est un repas professionnel.</li></ul>`)}</div>
<div class="box ex"><b class="t">${T('Restaurantes del cuadernillo','Restaurants du cahier')}</b>${B(`<p><b>El Horno Universal</b>: cocina de toda la vida en entorno rural, magnífica bodega, terraza en verano, 45‑55 €. · <b>Mamma Mia</b>: cocina casera italiana, menú de mediodía 11 €, precio medio 15‑25 €, cierra los lunes a mediodía. · <b>Asador Cantabria</b>: carnes y pescados de calidad, <b>salones privados</b>, unos 40 €, cierra domingos, festivos y agosto → el mejor para una cena de negocios.</p>`,`<p><b>El Horno Universal</b> : cuisine traditionnelle à la campagne, belle cave, terrasse l’été, 45‑55 €. · <b>Mamma Mia</b> : cuisine italienne maison, menu du midi 11 €, 15‑25 €, fermé le lundi midi. · <b>Asador Cantabria</b> : viandes et poissons de qualité, <b>salons privés</b>, environ 40 €, fermé dimanche, jours fériés et août → le meilleur pour un dîner d’affaires.</p>`)}</div>
<div class="box plus"><b class="t">${T('Frases útiles','Phrases utiles')}</b><p lang="es"><i>Le propongo el Asador Cantabria porque tiene salones privados. · Prefiero un restaurante tranquilo para poder hablar. · ¿Tiene alguna alergia o algún alimento que no come? · Está todo pagado, no se preocupe.</i></p></div>
`},
{id:'encuesta',title:T('9. Expresar opinión sobre la comida rápida y los hábitos','9. Donner son avis sur les habitudes alimentaires'),html:`
${B(`<p>Encuesta del libro (p. 69): <i>¿Con qué frecuencia consumes comida rápida? ¿Dónde la comes? ¿Qué es más importante: sabor, calidad o precio?</i> Responde con frecuencia + gustos + causa: <i>Como comida rápida una vez a la semana porque es más barata, pero no me gusta mucho.</i></p><p>Tu texto sobre Francia (corregido): <i>Francia es considerada el país con la mejor gastronomía del mundo. Cada región tiene una gastronomía especial. Hay una amplia gama de platos: el bœuf bourguignon, la sopa de cebolla, el cordon bleu, el ratatouille… París es conocido por sus cervecerías. La comida es un momento importante del día, es un hecho cultural: comemos con toda la familia y durante mucho tiempo. En España la comida es muy grasa y en los restaurantes el agua no está incluida.</i></p>`,`<p>Enquête du livre (p. 69) : fréquence, lieu, critère (goût, qualité, prix). Réponds avec fréquence + goût + cause : <i>Como comida rápida una vez a la semana porque es más barata, pero no me gusta mucho.</i></p><p>Ton texte sur la France (corrigé) : <i>Francia es considerada el país con la mejor gastronomía del mundo… París es conocido por sus cervecerías…</i> (corrections : <s>la francia</s> → <b>Francia</b> sans article ; <s>del mondo</s> → <b>del mundo</b> ; <s>sin pescado… con carne</s> à reformuler en « desde platos con carne hasta platos vegetarianos »).</p>`)}
`}
],
diagrams:`
<div class="dg"><h3>${T('La construcción de gustar','La construction de gustar')}</h3>
<div class="cols" style="grid-template-columns:repeat(4,1fr)"><div class="node">(A Marta)<small>${T('opcional','facultatif')}</small></div><div class="node acc">le<small>${T('obligatorio','obligatoire')}</small></div><div class="node dark">gusta / gustan<small>${T('concuerda con lo que gusta','s’accorde avec ce qui plaît')}</small></div><div class="node">hacer fotos / las flores<small>${T('sujeto','sujet')}</small></div></div>
<p class="hint">${T('A Marta le gusta hacer fotos · A Marta le gustan las flores amarillas.','A Marta le gusta hacer fotos · A Marta le gustan las flores amarillas.')}</p></div>
<div class="dg"><h3>${T('Reaccionar a un gusto','Réagir à un goût')}</h3>
<div class="cols" style="grid-template-columns:1fr 1fr"><div class="node acc">😊 Me gusta…<small>${T('igual → A mí también · diferente → A mí no','pareil → A mí también · différent → A mí no')}</small></div><div class="node dark">😖 No me gusta…<small>${T('igual → A mí tampoco · diferente → A mí sí','pareil → A mí tampoco · différent → A mí sí')}</small></div></div></div>
<div class="dg"><h3>${T('La escala de los gustos','L’échelle des goûts')}</h3>
<div class="steps" lang="es"><span class="chip">me encanta</span> → <span class="chip">me gusta mucho</span> → <span class="chip">me gusta bastante</span> → <span class="chip">me gusta poco / no me gusta mucho</span> → <span class="chip">no me gusta nada</span></div></div>
<div class="dg"><h3>${T('Las etapas en el restaurante','Les étapes au restaurant')}</h3>
<div class="steps" lang="es"><span class="chip">reservar / saludar</span> → <span class="chip">pedir la carta</span> → <span class="chip">preguntar qué lleva un plato</span> → <span class="chip">de primero… de segundo…</span> → <span class="chip">de beber…</span> → <span class="chip">de postre / café</span> → <span class="chip">valorar</span> → <span class="chip">la cuenta</span> → <span class="chip">despedirse</span></div></div>
<div class="dg"><h3>${T('Llevar · traer · poner','Llevar · traer · poner')}</h3>
<div class="cols" style="grid-template-columns:repeat(3,1fr)"><div class="node">llevar →<small>${T('de aquí a otro sitio · contener','d’ici vers ailleurs · contenir')}</small></div><div class="node acc">← traer<small>${T('hacia mí','vers moi')}</small></div><div class="node dark">poner ↓<small>${T('servir, colocar, añadir','servir, poser, ajouter')}</small></div></div></div>
`,
extraTabs:[
 TRI([
  {title:T('Valoraciones','Appréciations'),cats:['😊','😖'],items:[{t:'Está buenísimo.',c:0},{t:'Sabe a rayos.',c:1},{t:'Está de muerte.',c:0},{t:'Está soso.',c:1},{t:'Sabe a gloria.',c:0},{t:'No sabe a nada.',c:1},{t:'Está para chuparse los dedos.',c:0},{t:'Es demasiado grasiento.',c:1},{t:'Es muy ligero.',c:0},{t:'Está demasiado hecho.',c:1}]},
  {title:T('Preparación o tipo de plato','Préparation ou type de plat'),cats:[T('Preparación','Préparation'),T('Tipo de plato','Type de plat')],items:[{t:'a la plancha',c:0},{t:'la ración',c:1},{t:'rebozado',c:0},{t:'el pincho',c:1},{t:'al vapor',c:0},{t:'el plato combinado',c:1},{t:'estofado',c:0},{t:'la tosta',c:1},{t:'a la romana',c:0},{t:'el aperitivo',c:1}]},
  {title:T('¿Primero, segundo o postre?','Entrée, plat ou dessert ?'),cats:[T('Primero','Entrée'),T('Segundo','Plat'),T('Postre','Dessert')],items:[{t:'gazpacho',c:0},{t:'chuletas de cordero',c:1},{t:'flan con nata',c:2},{t:'ensalada mixta',c:0},{t:'merluza rebozada',c:1},{t:'crema catalana',c:2},{t:'consomé',c:0},{t:'pollo asado',c:1},{t:'arroz con leche',c:2}]},
  {title:'Llevar · traer · poner',cats:['llevar','traer','poner'],items:[{t:'¿Me … la carta, por favor?',c:1},{t:'La hamburguesa … queso.',c:0},{t:'¿Le … algo de beber?',c:2},{t:'Es para …, no para comer aquí.',c:0},{t:'Ahora le … el postre.',c:1},{t:'… más sal, por favor.',c:2}]},
  {title:T('Reaccionar','Réagir'),cats:['A mí también','A mí tampoco','A mí sí','A mí no'],items:[{t:T('No me gusta el café. (a ti tampoco)','No me gusta el café. (toi non plus)'),c:1},{t:T('Me encantan las series. (a ti también)','Me encantan las series. (toi aussi)'),c:0},{t:T('No me gusta bailar. (a ti sí)','No me gusta bailar. (toi, si)'),c:2},{t:T('Me interesa el arte. (a ti no)','Me interesa el arte. (toi, non)'),c:3}]}
 ],T('Ejercicios de clasificación','Exercices de tri')),
 ESP.tab('dr',T('Ejercicios','Exercices à trous'),()=>
  ESP.set('Gustar · encantar · interesar',T('Pronombre + verbo (como el ej. 1.2 del libro).','Pronom + verbe (comme l’ex. 1.2 du livre).'),[
   {q:'___ (encantar, a mí) ir a exposiciones.',a:['me encanta','a mí me encanta','a mi me encanta']},{q:'A Pedro ___ (interesar) mucho el cine.',a:['le interesa']},{q:'A nosotros ___ (encantar) las hamburguesas con queso.',a:['nos encantan']},{q:'¿___ (gustar, a ti) la sopa de marisco?',a:['te gusta']},{q:'A ellos ___ (gustar) más el fútbol.',a:['les gusta']},{q:'A vosotros ___ (gustar) mucho las tapas, ¿verdad?',a:['os gustan']},{q:'A Sonia y a Paco ___ (gustar) dormir la siesta.',a:['les gusta'],x:T('infinitivo → singular','infinitif → singulier')},{q:'A mi hermana y a mí ___ (encantar) bailar.',a:['nos encanta']},{q:'¿___ (interesar, a ustedes) la fotografía?',a:['les interesa']},{q:'No ___ (gustar, a mí) nada cantar en público.',a:['me gusta']},{q:'A Marta ___ (gustar) las flores amarillas.',a:['le gustan']},{q:'A mis perros ___ (encantar) salir a pasear.',a:['les encanta']}])+
  ESP.set(T('Reaccionar','Réagir'),T('Reacciona con a mí también / tampoco / sí / no según la indicación.','Réagis avec a mí también / tampoco / sí / no selon l’indication.'),[
   {q:'— No me gusta la carne. — ___ (a mí me gusta)',a:['a mí sí','a mi si']},{q:'— Nos gusta ir al cine. — ___ (a mí me gusta)',a:['a mí también','a mi tambien']},{q:'— A Rocío le gusta bailar. — ___ (a mí no me gusta)',a:['a mí no','a mi no']},{q:'— No me gustan los deportes de riesgo. — ___ (a mí no me gustan)',a:['a mí tampoco','a mi tampoco']},{q:'— Yo no tomo café. — ___ (yo tampoco tomo)',a:['yo tampoco']},{q:'— Voy al gimnasio los lunes. — ___ (yo también voy)',a:['yo también','yo tambien']}])+
  ESP.set(T('Preposiciones y restaurante','Prépositions et restaurant'),T('Ejercicio 31 del cuadernillo y frases útiles.','Exercice 31 du cahier et phrases utiles.'),[
   {q:'Helado ___ vainilla',a:['de']},{q:'Pollo ___ la plancha',a:['a']},{q:'Hamburguesa ___ queso y bacon',a:['con']},{q:'Café ___ leche vegetal',a:['con']},{q:'Ensalada ___ cebolla (no la quiero)',a:['sin']},{q:'Prefiero arroz ___ verduras en lugar de arroz ___ pollo',a:['con'],x:T('con… con','con… con')},{q:'Zumo ___ naranja natural',a:['de']},{q:'Paella ___ marisco',a:['de']},{q:'¿Podemos cambiar el pescado ___ carne?',a:['por']},{q:'¿Me ___ (traer, usted) la cuenta, por favor?',a:['trae']},{q:'¿Le ___ (poner, yo) algo de beber?',a:['pongo']},{q:'Este plato no ___ (llevar) sal.',a:['lleva']}])+
  ESP.set(T('Cuantificadores','Adverbes de quantité'),T('Elige.','Choisis.'),[
   {q:'No me gustan ___ los documentales. 😖',o:['nada','poco','mucho'],a:0},{q:'Me gusta ___ cocinar. 🙂',o:['bastante','nada','muy'],a:0},{q:'Me ___ el cine. 😍',o:['encanta mucho','encanta','gusta nada'],a:1},{q:'Hay ___ actividades en Bilbao.',o:['mucho','muchas','muchos'],a:1},{q:'Me gusta ___ bailar = no me gusta mucho.',o:['poco','bastante','nada'],a:0}]))
]
};

(function(){
const F=window.FICHE;
F.flashcards=[
{tag:'Gustar',q:T('Estructura de gustar','Structure de gustar'),a:'(a mí) me · (a ti) te · (a él) le · (a nosotros) nos · (a vosotros) os · (a ellos) les + gusta / gustan'},
{tag:'Gustar',q:T('¿Gusta o gustan? «Me … bailar y cantar»','Gusta ou gustan ? « Me … bailar y cantar »'),a:T('<b>gusta</b> (infinitivos → singular)','<b>gusta</b> (des infinitifs → singulier)')},
{tag:'Gustar',q:T('Corrige: «A Marta se encantan los juegos»','Corrige : « A Marta se encantan los juegos »'),a:'A Marta <b>le</b> encantan los juegos de mesa.'},
{tag:'Gustar',q:T('Corrige: «A mí gusta el café»','Corrige : « A mí gusta el café »'),a:'A mí <b>me</b> gusta el café.'},
{tag:'Gustar',q:T('¿Se puede decir «me encanta mucho»?','Peut-on dire « me encanta mucho » ?'),a:T('No: encantar ya es el grado máximo.','Non : encantar est déjà le degré maximal.')},
{tag:'Cuantificadores',q:T('Escala de gustos','Échelle des goûts'),a:'me encanta > me gusta mucho > me gusta bastante > me gusta poco > no me gusta nada'},
{tag:'Cuantificadores',q:T('«Me gusta poco» =','« Me gusta poco » ='),a:'No me gusta mucho.'},
{tag:'Reaccionar',q:'— No me gusta la carne. (a ti tampoco)',a:'<b>A mí tampoco.</b>'},
{tag:'Reaccionar',q:'— No me gusta la carne. (a ti sí)',a:'<b>A mí sí.</b>'},
{tag:'Reaccionar',q:'— Me encanta el cine. (a ti no)',a:'<b>A mí no.</b>'},
{tag:'Reaccionar',q:T('¿«A mí también» o «yo también»? — Voy al cine.','« A mí también » ou « yo también » ? — Voy al cine.'),a:T('<b>Yo también</b> (ir no funciona como gustar).','<b>Yo también</b> (ir ne se construit pas comme gustar).')},
{tag:'Ocio',q:T('tomar = ?','tomar = ?'),a:T('comer o beber: tomar pinchos, tomar un café','manger ou boire : tomar pinchos, tomar un café')},
{tag:'Ocio',q:'jugar ≠ tocar',a:T('jugar al fútbol / tocar la guitarra','jouer à un sport / d’un instrument')},
{tag:'Menú',q:T('Partes del menú del día','Les parties du menu du jour'),a:T('primer plato, segundo plato, postre (+ pan y bebida)','entrée, plat, dessert (+ pain et boisson)')},
{tag:'Menú',q:'flan · tarta · agua · tortilla · sándwich',a:'flan casero · tarta de chocolate · agua con/sin gas · tortilla de patatas / francesa · sándwich mixto'},
{tag:'Preparación',q:'a la plancha · al horno · rebozado · al punto',a:T('a la plancha · al horno · empanado · ni crudo ni muy hecho','grillé · au four · pané · à point')},
{tag:'Preparación',q:'poco hecho / muy hecho',a:T('la carne casi cruda / muy cocinada','saignant / bien cuit')},
{tag:'Restaurante',q:T('Pedir explicación de un plato','Demander ce qu’est un plat'),a:'¿Qué es / qué lleva el gazpacho? · ¿Qué son / qué llevan las albóndigas? · ¿Con qué va el pollo?'},
{tag:'Restaurante',q:T('Pedir la cuenta (formal)','Demander l’addition (formel)'),a:'¿Me/Nos trae la cuenta, por favor?'},
{tag:'Restaurante',q:T('El camarero pregunta por la bebida','Le serveur demande la boisson'),a:'¿Y de beber? · ¿Le pongo algo de beber?'},
{tag:'Restaurante',q:'llevar · traer · poner',a:T('llevar: de aquí a otro sitio / contener · traer: hacia mí · poner: servir, añadir','llevar : d’ici vers ailleurs / contenir · traer : vers moi · poner : servir, ajouter')},
{tag:'Preposiciones',q:'de · a · con · sin · por',a:T('de: sabor/origen · a: forma de cocinar · con: acompañamiento · sin: quitar · por: cambio','de : parfum/origine · a : cuisson · con : accompagnement · sin : sans · por : échange')},
{tag:'Valorar',q:'sabe a gloria · sabe a rayos',a:T('está delicioso · está malísimo','c’est délicieux · c’est infect')},
{tag:'Valorar',q:'soso · grasiento · pesado',a:T('sin sal ni sabor · con mucha grasa · difícil de digerir','fade · gras · lourd')},
{tag:'Tapas',q:T('¿Qué es una ración?','Qu’est-ce qu’une ración ?'),a:T('una tapa grande para compartir','une grande portion à partager')},
{tag:'Tapas',q:T('Pinchos / botana','Pinchos / botana'),a:T('tapas del País Vasco (pintxos) / tapas en México','tapas du Pays basque / tapas au Mexique')},
{tag:'Tapas',q:'pimientos de Padrón',a:T('«unos pican y otros no»','« certains piquent, d’autres non »')},
{tag:'Mesa',q:'los cubiertos',a:T('el cuchillo, el tenedor, la cuchara','couteau, fourchette, cuillère')},
{tag:'Mesa',q:'la servilleta · el mantel · la propina',a:T('','serviette · nappe · pourboire')},
{tag:'Negocios',q:T('3 consejos para una comida de negocios','3 conseils pour un repas d’affaires'),a:T('conocer a tus invitados · reservar un salón privado · pactar antes el pago de la cuenta','connaître ses invités · réserver un salon privé · régler l’addition à l’avance')},
{tag:'Comidas',q:'desayuno · almuerzo · comida · merienda · cena',a:T('','petit-déj · en-cas / déjeuner · déjeuner (14‑15 h) · goûter · dîner (21‑22 h)')},
{tag:'España/América',q:'patata · zumo · tarta · ternera',a:'papa · jugo · torta · res'}
];
const Q=(q,o,a,e)=>({q,o,a,e});
const S=[
{name:'Partie 1',desc:'Gustar · encantar · interesar',q:[
Q('A Marta … las flores amarillas.',['le gusta','le gustan','se gustan','les gusta'],1,T('Plural → gustan; una persona → le.','Pluriel → gustan ; une personne → le.')),
Q('A mis amigos … jugar al fútbol.',['les gusta','les gustan','le gusta','se gusta'],0,T('Infinitivo → singular; ellos → les.','Infinitif → singulier ; ils → les.')),
Q('¿A vosotros … las series?',['os gusta','vos gustan','os gustan','les gustan'],2,'vosotros → os + gustan.'),
Q(T('¿Qué frase es correcta?','Quelle phrase est correcte ?'),['A mí gusta el té.','Yo gusto el té.','Me gusta el té.','Me gusto el té.'],2,T('El pronombre es obligatorio.','Le pronom est obligatoire.')),
Q('A nosotros … la historia.',['nos interesa','nos interesan','nos interesamos','nos interezca'],0,T('la historia = singular.','singulier.')),
Q(T('¿Qué frase es incorrecta?','Quelle phrase est incorrecte ?'),['Me encanta el cine.','Me encanta mucho el cine.','Me gusta mucho el cine.','No me gusta nada el cine.'],1,T('encantar no se gradúa.','encantar ne se gradue pas.')),
Q('A usted … los museos.',['te interesan','le interesan','les interesa','se interesan'],1,'usted → le.'),
Q('A Rocío y a mí … bailar.',['nos encanta','les encanta','nos encantan','me encanta'],0,T('Rocío y yo = nosotros; infinitivo → singular.','Rocío et moi = nosotros ; infinitif → singulier.'))]},
{name:'Partie 2',desc:T('Cuantificadores y reacciones','Quantité et réactions'),q:[
Q('— No me gusta el café. — (Yo pienso igual)',['A mí también.','A mí tampoco.','A mí sí.','Yo no.'],1,T('Negativa + acuerdo = tampoco.','Négative + accord = tampoco.')),
Q('— No me gustan las discotecas. — (A mí me gustan)',['A mí sí.','A mí también.','A mí tampoco.','A mí no.'],0,T('Negativa + desacuerdo = sí.','Négative + désaccord = sí.')),
Q('— Me encanta esquiar. — (A mí no me gusta)',['A mí tampoco.','A mí sí.','A mí no.','Yo también.'],2,T('Afirmativa + desacuerdo = no.','Affirmative + désaccord = no.')),
Q('— Voy al gimnasio los lunes. — (Yo voy también)',['A mí también.','Yo también.','Yo tampoco.','A mí sí.'],1,T('Verbo normal → yo.','Verbe normal → yo.')),
Q(T('«Me gusta poco» significa…','« Me gusta poco » signifie…'),['No me gusta mucho.','Me gusta bastante.','Me encanta.','No me gusta nada.'],0,'poco = no mucho.'),
Q('No me gustan … los deportes de riesgo.',['mucho','nada','poco','bastante'],1,'no… nada.'),
Q(T('Orden correcto:','Ordre correct :'),['Me mucho gusta.','Me gusta mucho.','Mucho me gusta.','Me gusta muy.'],1,T('Adverbio detrás.','Adverbe après le verbe.'))]},
{name:'Partie 3',desc:T('Comida y menú','Nourriture et menu'),q:[
Q(T('En el menú del día, el plato principal es…','Dans le menu du jour, le plat principal est…'),[T('el primer plato','le premier plat'),T('el segundo plato','le second plat'),T('el aperitivo','l’apéritif'),T('el postre','le dessert')],1,T('primer plato = entrante.','primer plato = entrée.')),
Q('Flan …',['mixto','casero','con gas','a la plancha'],1,'flan casero.'),
Q('Agua …',['con gas','de chocolate','casera','mixta'],0,'con gas / sin gas.'),
Q(T('¿Qué es una forma de preparación?','Lequel est un mode de préparation ?'),['la ración','la tosta','rebozado','el canapé'],2,T('Los otros son tipos de plato.','Les autres sont des types de plats.')),
Q(T('«Poco hecho» se dice de…','« Poco hecho » se dit…'),[T('una carne casi cruda','d’une viande presque crue'),T('un postre sin azúcar','d’un dessert sans sucre'),T('un plato quemado','d’un plat brûlé'),T('una sopa fría','d’une soupe froide')],0,T('poco hecho / al punto / muy hecho.','saignant / à point / bien cuit.')),
Q(T('En América, «patata» se dice…','En Amérique, « patata » se dit…'),['jugo','papa','res','torta'],1,'patata = papa.'),
Q(T('Comida de media tarde en España:','Repas de l’après-midi en Espagne :'),['la cena','la merienda','el almuerzo','el desayuno'],1,T('merienda = goûter.','merienda = goûter.')),
Q(T('Un postre típico:','Un dessert typique :'),['el gazpacho andaluz','la fabada asturiana','la crema catalana','los callos a la madrileña'],2,T('Gazpacho = primero; fabada y callos = segundos.','Gazpacho = entrée ; fabada, callos = plats.'))]},
{name:'Partie 4',desc:T('Restaurante, tapas, negocios','Restaurant, tapas, affaires'),q:[
Q('¿Me … la carta, por favor?',['lleva','trae','pone','da'],1,T('Hacia el cliente: traer.','Vers le client : traer.')),
Q('La hamburguesa … queso.',['trae','pone','lleva','tiene que'],2,T('llevar = contener un ingrediente.','llevar = contenir.')),
Q('¿Le … algo de beber?',['llevo','traigo','pongo','tomo'],2,T('poner = servir.','poner = servir.')),
Q(T('Para preguntar por los ingredientes:','Pour demander les ingrédients :'),['¿Qué lleva el gazpacho?','¿Cuánto es el gazpacho?','¿Quién trae el gazpacho?','¿Cómo se llama el gazpacho?'],0,'¿Qué lleva…?'),
Q('¿Podemos cambiar las patatas … verduras?',['para','por','de','con'],1,T('por = cambio.','por = échange.')),
Q(T('Una tapa grande para compartir es…','Une grande tapa à partager est…'),['un pincho','una ración','una botana','un canapé'],1,'ración.'),
Q(T('Consejo para una comida de negocios:','Conseil pour un repas d’affaires :'),[T('ir acompañado de tu pareja','venir avec son conjoint'),T('pactar antes el pago de la cuenta','régler l’addition à l’avance'),T('hablar muy alto para convencer','parler fort pour convaincre'),T('elegir un bar de tapas muy animado','choisir un bar à tapas très animé')],1,T('Y no ir acompañado.','Et ne pas venir accompagné.')),
Q(T('Valoración positiva:','Appréciation positive :'),['Sabe a rayos.','Está soso.','Está de muerte.','Es incomestible.'],2,T('Está de muerte = buenísimo.','Está de muerte = excellent.'))]}
];
const FINAL=[
Q('A mis padres … los documentales.',['les encanta','les encantan','le encantan','se encantan'],1,'les + plural.'),
Q('— No me gusta bailar. — (Yo tampoco)',['A mí también.','A mí tampoco.','A mí sí.','Yo sí.'],1,'tampoco.'),
Q('¿Qué … de primero? (camarero, formal)',['vas a tomar','va a tomar','tomas','toman tú'],1,'usted → va a tomar.'),
Q('Me gusta … cocinar. 🙂',['bastante','nada','muy','muchos'],0,'bastante.'),
Q('Pollo … la plancha',['de','a','con','por'],1,'a + forma de cocinar.'),
Q('¿Nos … la cuenta, por favor?',['trae','lleva','pone','toma'],0,'traer.'),
Q(T('Respuesta correcta a «¿Qué lleva la tortilla?»','Bonne réponse à « ¿Qué lleva la tortilla? »'),[T('Huevos, patatas y a veces cebolla.','Des œufs, des pommes de terre, parfois de l’oignon.'),T('La lleva el camarero a la mesa.','Le serveur l’apporte à table.'),T('Cuesta cinco euros con la bebida.','Elle coûte cinq euros avec la boisson.'),T('Está en la mesa de la terraza.','Elle est sur la table de la terrasse.')],0,T('llevar = ingredientes.','llevar = ingrédients.')),
Q('A ti … la música clásica, ¿verdad?',['te interesa','te interesan','ti interesa','le interesa'],0,'te + singular.'),
Q(T('Las tapas en el País Vasco se llaman…','Au Pays basque, les tapas s’appellent…'),['botanas','pinchos','raciones','canapés'],1,'pinchos / pintxos.'),
Q('Ensalada … cebolla, por favor (no la quiero).',['con','sin','de','por'],1,'sin.'),
Q(T('¿Qué no se hace en una comida de negocios?','Que ne fait-on pas dans un repas d’affaires ?'),[T('reservar un salón privado','réserver un salon privé'),T('conocer las alergias de los invitados','connaître les allergies des invités'),T('subir el tono en una discusión','hausser le ton dans une discussion'),T('pactar el pago de la cuenta','prévoir le paiement')],2,T('Evitar discusiones acaloradas.','Éviter les discussions animées.')),
Q('— Me interesa el arte. — (A ti no)',['A mí tampoco.','A mí no.','Yo no.','A mí sí.'],1,'a mí no.'),
Q(T('Comida principal de mediodía en España:','Repas principal de midi en Espagne :'),['la merienda','la comida','la cena','el desayuno'],1,T('la comida, hacia las 14‑15 h.','la comida, vers 14‑15 h.')),
Q('Te … otra tapa.',['llevo','pongo','traes','gusto'],1,'poner = servir.'),
Q(T('Está … : sin sal ni sabor.','Está … : sans sel ni goût.'),['soso','sabroso','exquisito','ligero'],0,'soso = fade.')
];
window.__SERIES=S.concat([{name:'QCM final',desc:T('Toda la unidad 6 + cuadernillo','Toute l’unité 6 + cahier')+' · '+FINAL.length+' questions',q:FINAL}]);
window.__SERIES.forEach((s,si)=>s.q.forEach((q,j)=>{const T2=(j+si)%q.o.length;if(T2===q.a)return;const o=q.o.slice();[o[q.a],o[T2]]=[o[T2],o[q.a]];q.o=o;q.a=T2;}));
F.qcm=FINAL;
})();

;return window.FICHE;})();F.ess=ESS["espagnol-6"]||null;F.essMeta={"course": "LV1 (Langue) · Espagnol", "label": "Unidad 6", "title": "¡Me encanta! · Restaurante y comida de negocios"};F.nb=NB["espagnol-6"]||null;F.qcmSeries=window.__SERIES;F.mixName="Mélange aléatoire";return F;};
CH["espagnol-7"]=function(){const F=(function(){window.__SC=undefined;window.__TRI=undefined;window.FICHE=undefined;window.__SERIES=undefined;
window.FICHE={
id:'esp7',
sections:[
{id:'excursion',title:T('1. Excursiones: montaña, sol y playa','1. Excursions : montagne, soleil et plage'),html:`
${B(`<p>Objetos que llevamos cuando hacemos una <mark class="k">excursión</mark> o vamos a la playa (libro p. 76):</p>`,`<p>Objets qu’on emporte en <mark class="k">excursion</mark> ou à la plage (livre p. 76) :</p>`)}
<div class="vt" lang="es">
<div><b>1. una gorra</b><small>${T('','casquette')}</small></div><div><b>2. unas botas (de montaña)</b><small>${T('','chaussures de marche')}</small></div><div><b>3. un sombrero</b><small>${T('','chapeau')}</small></div><div><b>4. unas chanclas</b><small>${T('','tongs')}</small></div><div><b>5. unas gafas de sol</b><small>${T('','lunettes de soleil')}</small></div><div><b>6. un bañador</b><small>${T('','maillot de bain')}</small></div><div><b>7. la crema solar / el protector solar</b><small>${T('','crème solaire')}</small></div><div><b>8. una linterna</b><small>${T('','lampe de poche')}</small></div><div><b>9. una toalla</b><small>${T('','serviette de plage')}</small></div><div><b>10. una tienda de campaña</b><small>${T('','tente')}</small></div><div><b>11. unos prismáticos</b><small>${T('','jumelles')}</small></div><div><b>12. un impermeable</b><small>${T('','imperméable')}</small></div><div><b>13. una cámara de fotos</b><small>${T('','appareil photo')}</small></div><div><b>la mochila · la navaja · la cesta</b><small>${T('','sac à dos · couteau suisse · panier')}</small></div><div><b>ropa cómoda / de abrigo · calzado deportivo</b><small>${T('','vêtements confortables / chauds · chaussures de sport')}</small></div>
</div>
<div class="box piege"><b class="t">${T('Correcciones de tus notas','Corrections de tes notes')}</b>${B(`<p>N.º 2: no son <s>zapatos</s> sino <b>botas</b> (de montaña). N.º 7: <b>crema solar</b> (no <s>crema por manos</s>). N.º 8: <b>linterna</b> (no <s>luz</s>). N.º 11: <b>prismáticos</b>. N.º 13: <b>cámara de fotos</b> (no <s>película</s>). España: <i>linterna, bañador</i> · México: <i>lámpara</i> · Argentina: <i>malla</i> (de baño).</p>`,`<p>N° 2 : pas <s>zapatos</s> mais <b>botas</b> (de montaña). N° 7 : <b>crema solar</b>. N° 8 : <b>linterna</b> (pas <s>luz</s>). N° 11 : <b>prismáticos</b> (jumelles). N° 13 : <b>cámara de fotos</b> (pas <s>película</s> = film). Espagne : <i>linterna, bañador</i> · Mexique : <i>lámpara</i> · Argentine : <i>malla</i>.</p>`)}</div>
<h3 class="ex-h">${T('Actividades de excursión','Activités d’excursion')}</h3>
<p lang="es">hacer senderismo · acampar (bajo las estrellas) · bañarse en el río / en el mar · observar el vuelo de los buitres / las aves · hacer una travesía en piragua / en kayak · bucear · recolectar setas · hacer una visita guiada · pasear en barca · hacer rutas en ferri · ver fauna marina</p>
`},
{id:'aula',title:T('2. Lenguaje del aula: combinaciones de palabras','2. Langage de la classe : associations de mots'),html:`
<div class="tbl"><table><tr><th>${T('Verbo','Verbe')}</th><th>${T('Combinaciones','Associations')}</th></tr>
<tr><td><b>hacer</b></td><td>los deberes · ejercicios · una actividad · preguntas · un intercambio con un/a nativo/a</td></tr>
<tr><td><b>hablar</b></td><td>con un/a nativo/a · con un/a compañero/a · en clase · en grupo · en parejas · con el/la profesor/a</td></tr>
<tr><td><b>leer</b></td><td>libros y revistas · mensajes · comentarios · notas · gramática</td></tr>
<tr><td><b>escribir</b></td><td>mensajes · comentarios · notas · a un/a compañero/a · un diario</td></tr>
<tr><td><b>escuchar</b></td><td>la radio · música · canciones · al profesor · a un/a compañero/a</td></tr>
<tr><td><b>preguntar</b></td><td>las dudas · al/a la profesor/a · a un/a compañero/a · palabras</td></tr>
<tr><td><b>aprender</b></td><td>gramática · palabras · canciones · de mis compañeros</td></tr>
<tr><td><b>buscar</b></td><td>información en internet · palabras en el diccionario</td></tr>
<tr><td><b>trabajar</b></td><td>en grupo · en parejas · con un/a compañero/a</td></tr></table></div>
${B(`<p><small>Recuerda: <b>a</b> delante de una persona complemento: <i>escuchar <b>al</b> profesor, preguntar <b>a</b> un compañero</i>.</small></p>`,`<p><small>Rappel : <b>a</b> devant une personne complément : <i>escuchar <b>al</b> profesor, preguntar <b>a</b> un compañero</i>.</small></p>`)}
`},
{id:'ira',title:T('3. Ir a + infinitivo y marcadores de futuro','3. Ir a + infinitif et marqueurs du futur'),html:`
${B(`<p>Para <mark class="k">hablar de planes y proyectos en un futuro próximo</mark> usamos <b>ir a + infinitivo</b>: <i>Este fin de semana voy a ir a la playa.</i> También se usa cuando algo <b>va a ocurrir de manera inminente</b>: <i>El tren va a salir. El globo va a explotar.</i></p>`,`<p>Pour <mark class="k">parler de projets dans un futur proche</mark> : <b>ir a + infinitif</b> (= aller + infinitif) : <i>Este fin de semana voy a ir a la playa.</i> Aussi pour quelque chose d’<b>imminent</b> : <i>El tren va a salir. El globo va a explotar</i> (le ballon va éclater).</p>`)}
<div class="tbl"><table><tr><th>ir (${T('presente','présent')})</th><th>+ a +</th><th>${T('infinitivo','infinitif')}</th></tr><tr><td>voy · vas · va · vamos · vais · van</td><td>a</td><td>viajar, estudiar, comer…</td></tr></table></div>
<div class="box ex"><b class="t">${T('Evaluación 1 (p. 85) — tus respuestas','Évaluation 1 (p. 85) — tes réponses')}</b><p lang="es"><i>El globo va a explotar. · La mujer va a estornudar. · Los médicos van a operar al paciente. · La mujer va a tener un bebé. · Va a llover en el campo.</i></p>${B(`<p><small>Ojo: con «los médicos» → <b>van</b> a operar (plural).</small></p>`,`<p><small>Attention : avec « los médicos » → <b>van</b> a operar (pluriel).</small></p>`)}</div>
<h3 class="ex-h">${T('Marcadores temporales de futuro','Marqueurs temporels du futur')}</h3>
<div class="vt" lang="es"><div><b>esta tarde / esta noche</b><small>${T('','cet après-midi / ce soir')}</small></div><div><b>este fin de semana / este verano / este lunes</b><small>${T('','ce week-end / cet été…')}</small></div><div><b>el próximo año / la próxima semana</b><small>${T('','l’an prochain / la semaine prochaine')}</small></div><div><b>el año que viene / la semana que viene</b><small>${T('','l’année qui vient…')}</small></div><div><b>el lunes, el martes…</b><small>${T('','lundi, mardi…')}</small></div><div><b>en enero, en febrero… · en verano, en invierno</b><small>${T('','en janvier… · en été…')}</small></div><div><b>mañana · pasado mañana</b><small>${T('','demain · après-demain')}</small></div><div><b>dentro de dos días / un mes</b><small>${T('Complemento','dans deux jours (complément)')}</small></div></div>
<div class="box retenir"><b class="t">${T('Presente con valor de futuro','Présent à valeur de futur')}</b>${B(`<p>Con estos marcadores se puede usar el <b>presente</b> cuando el plan es <b>seguro</b>: <i>El domingo como con mis padres.</i></p>`,`<p>Avec ces marqueurs, on peut employer le <b>présent</b> quand le projet est <b>sûr</b> : <i>El domingo como con mis padres</i> (dimanche je déjeune avec mes parents).</p>`)}</div>
<div class="box piege"><b class="t">${T('Cuidado','Piège')}</b>${B(`<ul><li>No olvides la <b>a</b>: <s>voy comer</s> → voy <b>a</b> comer.</li><li><b>a + el = al</b>: <i>voy a ir <b>al</b> concierto</i>.</li><li>Con <i>ir</i> de movimiento: <i>voy a ir a la montaña</i> (es correcto repetir <i>ir</i>).</li><li>Días, meses y estaciones se escriben en <b>minúscula</b>: <i>lunes, enero, verano</i>.</li></ul>`,`<ul><li>N’oublie pas le <b>a</b> : <s>voy comer</s> → voy <b>a</b> comer.</li><li><b>a + el = al</b> : <i>voy a ir <b>al</b> concierto</i>.</li><li><i>Voy a ir a la montaña</i> est correct (on répète <i>ir</i>).</li><li>Jours, mois et saisons en <b>minuscule</b> : <i>lunes, enero, verano</i>.</li></ul>`)}</div>
<div class="box ex"><b class="t">${T('Tu texto (corregido)','Ton texte (corrigé)')}</b><p lang="es"><i>Este fin de semana voy a ir a mi casa con mis padres, en Grenoble. Durante el fin de semana, con mi familia, voy a ir al chalé de la familia.</i></p>${B(`<p><small><s>Durante la fin de semana</s> → <b>el</b> fin de semana (masculino) · <s>chalete</s> → <b>chalé</b>.</small></p>`,`<p><small><s>la fin de semana</s> → <b>el</b> fin de semana (masculin en espagnol) · <s>chalete</s> → <b>chalé</b>.</small></p>`)}</div>
`},
{id:'perifrasis',title:T('4. Obligación, necesidad, deseo, intención','4. Obligation, besoin, désir, intention'),html:`
<div class="tbl"><table><tr><th>${T('Estructura','Structure')}</th><th>${T('Para…','Pour…')}</th><th>${T('Ejemplo','Exemple')}</th></tr>
<tr><td><b>tener que</b> + inf.</td><td>${T('obligación o necesidad <b>personal</b>','obligation / nécessité <b>personnelle</b>')}</td><td>Tengo que hacer los deberes para mañana. · Tengo que hacer la compra porque no hay nada en la nevera.</td></tr>
<tr><td><b>hay que</b> + inf.</td><td>${T('obligación o consejo <b>general, impersonal</b>','obligation / conseil <b>général, impersonnel</b> (il faut)')}</td><td>Para aprobar hay que estudiar mucho. · Hay que llevar navaja y cesta.</td></tr>
<tr><td><b>necesitar</b> + inf. / nombre</td><td>${T('necesidad','besoin')}</td><td>Necesito descansar. · Necesitas una linterna.</td></tr>
<tr><td><b>querer</b> + inf. / nombre</td><td>${T('deseo','désir')}</td><td>El próximo año quiero trabajar menos y viajar más. · Quieren comer pizza.</td></tr>
<tr><td><b>pensar</b> + inf.</td><td>${T('intención de hacer algo en el futuro','intention')}</td><td>El próximo año pienso estudiar francés.</td></tr>
<tr><td><b>ir a</b> + inf.</td><td>${T('plan, proyecto','projet')}</td><td>Voy a nadar.</td></tr>
<tr><td><b>poder</b> + inf.</td><td>${T('posibilidad, consejo suave','possibilité, conseil doux')}</td><td>Puedes usar aplicaciones móviles.</td></tr></table></div>
<div class="box retenir"><b class="t">${T('Conjugaciones irregulares','Conjugaisons irrégulières')}</b><p lang="es">tener: <b>tengo</b>, tienes, tiene, tenemos, tenéis, tienen · querer: quiero, quieres, quiere, queremos, queréis, quieren · pensar: pienso, piensas, piensa, pensamos, pensáis, piensan · poder: puedo, puedes… · <b>hay</b> (invariable)</p></div>
<div class="box piege"><b class="t">${T('Hay que / tener que (tu ejercicio 6)','Hay que / tener que (ton exercice 6)')}</b>${B(`<ul><li><b>hay que</b> nunca lleva sujeto: <s>yo hay que</s> → <b>tengo que</b>.</li><li><b>tener que</b> se conjuga con la persona: <i>tú <b>tienes que</b>, ellos <b>tienen que</b></i>.</li><li>No confundir <b>tener que</b> (obligación) con <b>tener</b> (posesión): <i>Tengo un examen → Tengo que estudiar</i>.</li><li><b>Querer que</b> + subjuntivo no es de este nivel: <s>quiero que llamar</s> → <i>tengo que llamar</i> / <i>quiero llamar</i>.</li></ul>`,`<ul><li><b>hay que</b> n’a jamais de sujet : <s>yo hay que</s> → <b>tengo que</b>.</li><li><b>tener que</b> se conjugue : <i>tú <b>tienes que</b>, ellos <b>tienen que</b></i>.</li><li><b>tener que</b> (devoir) ≠ <b>tener</b> (avoir).</li><li><b>querer que</b> + subjonctif n’est pas à ce niveau : dans l’Évaluation 5 tu avais écrit <s>quiero que</s> au n° 2 → <b>tengo que</b> llamar.</li></ul>`)}</div>
`},
{id:'planes',title:T('5. Proponer planes, aceptar y rechazar','5. Proposer, accepter et refuser'),html:`
<div class="tbl"><table><tr><th>${T('Función','Fonction')}</th><th>${T('Expresiones','Expressions')}</th></tr>
<tr><td>${T('Preguntar por planes','Demander les projets')}</td><td>¿Vas a + inf.? <i>¿Vas a estar aquí el fin de semana?</i> · ¿Verbo en presente + marcador? <i>¿Haces algo mañana?</i> · <i>¿Vas a salir?</i></td></tr>
<tr><td>${T('Proponer / sugerir','Proposer')}</td><td>¿Quieres + inf./nombre? <i>¿Quieres ir conmigo al teatro?</i> · ¿Te apetece + inf./nombre? <i>¿Te apetece un paseo por el parque?</i> · ¿Por qué no vamos…? · ¿Vamos a…?</td></tr>
<tr><td>${T('Aceptar','Accepter')}</td><td>(Sí,) vale. · De acuerdo. · Vale, ¿por qué no? · Bueno, vale, pero… · Sí, claro. · ¡Genial!</td></tr>
<tr><td>${T('Rechazar','Refuser')}</td><td>(No,) lo siento, es que + ${T('explicación','explication')}: <i>No, lo siento, es que tengo que estudiar.</i> · No puedo, es que… · Lo siento, no puedo.</td></tr></table></div>
<div class="box retenir"><b class="t">${T('Rechazar con educación','Refuser poliment')}</b>${B(`<p>Cuando se rechaza una propuesta es necesario <b>justificar</b> el rechazo. Lo habitual es usar <b>es que</b>: <i>Lo siento, es que tengo que trabajar.</i></p>`,`<p>Quand on refuse, il faut <b>se justifier</b>. On utilise <b>es que</b> (« c’est que… ») : <i>Lo siento, es que tengo que trabajar.</i></p>`)}</div>
<div class="box piege"><b class="t">${T('Evaluación 4 (p. 85) corregida','Évaluation 4 (p. 85) corrigée')}</b>${B(`<p><b>Preguntar</b>: 2 (¿Vas a salir?), 10 (¿Qué haces mañana?) · <b>Proponer</b>: 1 (¿Te apetece ver una exposición…?), 5 (¿Quieres ir a bailar esta noche?) · <b>Aceptar</b>: 3 (¿Por qué no?), 4 (Vale), 6 (De acuerdo), 8 (Sí, vale) · <b>Rechazar</b>: 7 (Lo siento, no puedo), 9 (No, es que tengo que estudiar). <br>«¿Por qué no?» <b>acepta</b> (no es una pregunta: tú lo corregiste con la flecha ✔).</p>`,`<p><b>Demander</b> : 2, 10 · <b>Proposer</b> : 1, 5 · <b>Accepter</b> : 3 (¿Por qué no? = pourquoi pas !), 4, 6, 8 · <b>Refuser</b> : 7, 9. « ¿Por qué no? » <b>accepte</b> (tu l’avais bien déplacé avec la flèche ✔).</p>`)}</div>
<div class="box ex"><b class="t">${T('Evaluación 5 (p. 85) — ir, querer, tener','Évaluation 5 (p. 85) — ir, querer, tener')}</b><p lang="es"><i>1. Este año Candela y Flora <b>van a</b> viajar a Venezuela. 2. Mañana <b>tengo que</b> llamar a mi amiga Sonia porque es su cumpleaños. 3. La próxima semana mis padres <b>van a</b> ir al teatro. 4. Amanda, Luis, ¿<b>queréis</b> cenar conmigo esta noche? 5. Chema no <b>va a</b> salir esta noche porque <b>tiene que</b> estudiar. 6. Jorge y Lidia <b>tienen que</b> aprender italiano porque el próximo año <b>van a</b> estudiar en Roma.</i></p>${B(`<p><small>Tus errores: n.º 2 <s>quiero que</s> → <b>tengo que</b>; n.º 4 <s>quieren</s> → <b>queréis</b> (hablas a Amanda y Luis: vosotros).</small></p>`,`<p><small>Tes erreurs : n° 2 <s>quiero que</s> → <b>tengo que</b> ; n° 4 <s>quieren</s> → <b>queréis</b> (on s’adresse à Amanda et Luis : vosotros).</small></p>`)}</div>
`},
{id:'consejos',title:T('6. Dar consejos y opinar','6. Donner des conseils et son avis'),html:`
${B(`<p>Para <mark class="k">dar consejos</mark> de manera general: <b>hay que</b> + inf.; de manera personal: <b>tienes que</b> + inf., <b>puedes</b> + inf.</p>`,`<p>Pour <mark class="k">conseiller</mark> de façon générale : <b>hay que</b> + inf. ; de façon personnelle : <b>tienes que</b> + inf. (tu dois), <b>puedes</b> + inf. (tu peux).</p>`)}
<div class="box ex"><b class="t">${T('«7 consejos para aprender un idioma más rápido» (p. 81)','« 7 conseils pour apprendre une langue plus vite » (p. 81)')}</b>${B(`<ol><li>Hay que estudiar usando solo el idioma que estás aprendiendo.</li><li>Tienes que ver películas o series y escuchar música en el idioma.</li><li>Tienes que buscar un compañero para hablar o hacer intercambios.</li><li>Puedes usar aplicaciones móviles.</li><li>Hay que relacionar las palabras nuevas con las de tu lengua materna.</li><li>Hay que hablar desde el principio, sin muchos conocimientos.</li><li>Hay que imitar el acento: escuchar a nativos y repetir.</li></ol>`,`<ol><li>Étudier en n’utilisant que la langue apprise.</li><li>Regarder des films / séries, écouter de la musique dans la langue.</li><li>Trouver un partenaire pour parler ou faire des échanges.</li><li>Utiliser des applications.</li><li>Relier les mots nouveaux à sa langue maternelle.</li><li>Parler dès le début.</li><li>Imiter l’accent : écouter des natifs et répéter.</li></ol>`)}</div>
<h3 class="ex-h">${T('Dar una opinión y valorar','Donner son avis et évaluer')}</h3>
<div class="tbl"><table><tr><th>${T('Estructura','Structure')}</th><th>${T('Ejemplo','Exemple')}</th></tr>
<tr><td>(Yo) <b>creo que</b> + frase</td><td>Yo creo que aprender español no es fácil. · Yo creo que estudiar usando solo el español es muy difícil.</td></tr>
<tr><td><b>Es (muy / bastante / un poco) + adjetivo + infinitivo</b></td><td>Es muy importante preguntar al profesor las dudas. · Es útil / necesario / bueno / malo / difícil / fácil / aburrido / divertido + inf.</td></tr>
<tr><td><b>Para mí</b>, …</td><td>Para mí, es más fácil aprender con canciones.</td></tr></table></div>
<div class="box piege"><b class="t">${T('Cuidado','Piège')}</b>${B(`<p><s>Es importante de estudiar</s> → Es importante <b>estudiar</b> (sin preposición). · <s>Yo creo de que</s> → Yo creo <b>que</b>.</p>`,`<p><s>Es importante de estudiar</s> → Es importante <b>estudiar</b> (pas de préposition, contrairement au français « il est important <b>d’</b>étudier »). · <s>Creo de que</s> → Creo <b>que</b>.</p>`)}</div>
`},
{id:'porpara',title:T('7. Contraste por / para · causa y finalidad','7. Contraste por / para · cause et but'),html:`
<div class="tbl"><table><tr><th></th><th><b>POR</b></th><th><b>PARA</b></th></tr>
<tr><td>${T('Idea principal','Idée principale')}</td><td>${T('<b>causa</b> (¿por qué?)','la <b>cause</b> (pourquoi ?)')}</td><td>${T('<b>finalidad</b> (¿para qué?)','le <b>but</b> (pour quoi faire ?)')}</td></tr>
<tr><td>${T('Ejemplos','Exemples')}</td><td>¿<b>Por qué</b> estudias español? — <b>Porque</b> trabajo en Argentina. · Está en la cama <b>por</b> la fiebre.</td><td>¿<b>Para qué</b> quieres aprender español? — <b>Para</b> viajar por Hispanoamérica.</td></tr>
<tr><td>${T('Tiempo','Temps')}</td><td>${T('tiempo aproximado / parte del día','moment approximatif / partie de la journée')}: <i><b>Por</b> la mañana voy al gimnasio.</i></td><td>${T('plazo, fecha límite','échéance')}: <i>Este ejercicio es <b>para</b> mañana.</i></td></tr>
<tr><td>${T('Lugar','Lieu')}</td><td>${T('lugar aproximado / a través de','lieu approximatif / à travers')}: <i>¿Está mi libro <b>por</b> aquí? · pasear <b>por</b> la ciudad.</i></td><td>${T('dirección, destino','direction, destination')}: <i>Vamos <b>para</b> Madrid.</i></td></tr>
<tr><td>${T('Otros (complemento)','Autres (complément)')}</td><td>${T('medio','moyen')}: <i>hablar <b>por</b> teléfono</i> · ${T('cambio / precio','échange / prix')}: <i>cambiar las patatas <b>por</b> verduras · <b>por</b> 20 €</i></td><td>${T('destinatario','destinataire')}: <i>un regalo <b>para</b> ti</i> · ${T('opinión','opinion')}: <i><b>Para</b> mí, es fácil.</i></td></tr></table></div>
<div class="box retenir"><b class="t">${T('Estructuras','Structures')}</b>${B(`<p><b>Porque</b> + frase · <b>por</b> + nombre (causa) · <b>para</b> + infinitivo / nombre (finalidad). <b>¿Por qué?</b> (pregunta, dos palabras con tilde) ≠ <b>porque</b> (respuesta, una palabra).</p>`,`<p><b>Porque</b> + phrase (parce que) · <b>por</b> + nom (à cause de) · <b>para</b> + infinitif / nom (pour). <b>¿Por qué?</b> (question, deux mots avec accent) ≠ <b>porque</b> (réponse, un mot).</p>`)}</div>
<div class="box ex"><b class="t">${T('Tu ejercicio 15 (usos)','Ton exercice 15 (emplois)')}</b><p lang="es">a finalidad (para) · b tiempo (por/para) · c lugar aproximado (por) · d dirección (para) · e causa (por) · f opinión (para mí) · g medio (por) · h tiempo / plazo (para)</p></div>
`},
{id:'cultura',title:T('8. Cultura: excursiones y parques nacionales','8. Culture : excursions et parcs nationaux'),html:`
<div class="tbl"><table><tr><th>${T('Lugar','Lieu')}</th><th>${T('Lo esencial','L’essentiel')}</th></tr>
<tr><td><b>Cuevas del Drach</b> (Islas Baleares)</td><td>${T('paseo en barca por el lago Martel y concierto de música clásica; 1 hora; 21 °C y 80 % de humedad; visitas colectivas, pero <b>no guiadas</b>.','balade en barque sur le lac Martel et concert classique ; 1 h ; 21 °C, 80 % d’humidité ; visites collectives mais <b>non guidées</b>.')}</td></tr>
<tr><td><b>Covaleda y Navaleno</b> (Soria)</td><td>${T('aprender a recolectar <b>setas</b> entre pinos con expertos; llevar agua, botas, mochila, ropa cómoda y de abrigo; 20 € (incluye la cesta y la navaja).','apprendre à cueillir des <b>champignons</b> dans les pins ; 20 € (panier et couteau inclus).')}</td></tr>
<tr><td><b>Parque natural Islas Cíes</b> (Pontevedra)</td><td>${T('playas de aguas azules, buceo, senderismo, kayak; <b>solo se puede llegar por mar</b>: ferris de junio a septiembre, Semana Santa y fines de semana de mayo.','plages, plongée, randonnée, kayak ; <b>accès uniquement par la mer</b> : ferries de juin à septembre, Semaine sainte et week-ends de mai.')}</td></tr>
<tr><td><b>Parque Nacional Canaima</b> (Venezuela)</td><td>${T('estado Bolívar; 30 000 km²; sexto parque nacional más grande del mundo; <b>tepuyes</b> (mesetas de roca, 65 % del parque); <b>Salto Ángel</b>, el salto de agua más alto del mundo (979 m), desde el Auyantepuy; fauna: pumas, jaguares, osos hormigueros, colibríes, rana negra del Roraima (2 cm); jacuzzis naturales del monte Roraima.','État de Bolívar ; 30 000 km² ; 6<sup>e</sup> plus grand parc national du monde ; <b>tepuyes</b> (plateaux rocheux, 65 % du parc) ; <b>Salto Ángel</b>, plus haute chute d’eau du monde (979 m) ; faune : pumas, jaguars, fourmiliers, colibris, grenouille noire du Roraima.')}</td></tr></table></div>
${B(`<p>Las palabras en ‑y forman el plural en <b>‑yes</b>: <i>tepuy → tepuyes, rey → reyes</i>; pero <i>jersey → jerséis, espray → espráis</i>.</p><p><b>Vídeo Hostal Babel 7: «Uvas y campanadas»</b> — en España, en Nochevieja (31 de diciembre) se comen <b>doce uvas</b> con las doce campanadas de medianoche para tener suerte el año nuevo.</p>`,`<p>Les mots en ‑y font leur pluriel en <b>‑yes</b> : <i>tepuy → tepuyes, rey → reyes</i> ; mais <i>jersey → jerséis</i>.</p><p><b>Vidéo Hostal Babel 7 : « Uvas y campanadas »</b> — en Espagne, le 31 décembre, on mange <b>douze grains de raisin</b> aux douze coups de minuit pour avoir de la chance.</p>`)}
`}
],
diagrams:`
<div class="dg"><h3>${T('Expresiones verbales con infinitivo','Périphrases verbales + infinitif')}</h3>
<div class="cols" style="grid-template-columns:repeat(3,1fr)"><div class="node acc">ir a + inf.<small>${T('plan / algo inminente','projet / imminent')}</small></div><div class="node acc">pensar + inf.<small>${T('intención','intention')}</small></div><div class="node acc">querer + inf.<small>${T('deseo','désir')}</small></div><div class="node dark">tener que + inf.<small>${T('obligación personal','obligation personnelle')}</small></div><div class="node dark">hay que + inf.<small>${T('obligación general','obligation générale')}</small></div><div class="node">necesitar + inf.<small>${T('necesidad','besoin')}</small></div></div></div>
<div class="dg"><h3>${T('Proponer un plan: el diálogo','Proposer un plan : le dialogue')}</h3>
<div class="steps" lang="es"><span class="chip">¿Haces algo el sábado?</span> → <span class="chip">¿Te apetece ir al cine?</span> → <span class="chip">Vale, ¿por qué no? / Lo siento, es que tengo que…</span> → <span class="chip">¿A qué hora quedamos?</span></div></div>
<div class="dg"><h3>${T('Por o para','Por ou para')}</h3>
<div class="cols" style="grid-template-columns:1fr 1fr"><div class="node acc">POR ←<small>${T('causa · tiempo/lugar aproximado · medio · cambio','cause · temps/lieu approximatif · moyen · échange')}</small></div><div class="node dark">PARA →<small>${T('finalidad · plazo · destino · destinatario · opinión','but · échéance · destination · destinataire · opinion')}</small></div></div>
<p class="hint">${T('Por mira hacia atrás (el origen, la causa); para mira hacia delante (el objetivo).','Por regarde en arrière (l’origine, la cause) ; para regarde en avant (l’objectif).')}</p></div>
<div class="dg"><h3>${T('Línea del tiempo del futuro','Ligne du temps du futur')}</h3>
<div class="steps" lang="es"><span class="chip">ahora</span> → <span class="chip">esta tarde / esta noche</span> → <span class="chip">mañana</span> → <span class="chip">pasado mañana</span> → <span class="chip">este fin de semana</span> → <span class="chip">la semana que viene</span> → <span class="chip">el mes que viene</span> → <span class="chip">el próximo año</span></div></div>
`,
extraTabs:[
 TRI([
  {title:T('Preguntar, proponer, aceptar, rechazar','Demander, proposer, accepter, refuser'),cats:[T('Preguntar','Demander'),T('Proponer','Proposer'),T('Aceptar','Accepter'),T('Rechazar','Refuser')],items:[{t:'¿Te apetece ver una exposición este fin de semana?',c:1},{t:'¿Vas a salir?',c:0},{t:'¿Por qué no?',c:2},{t:'Vale.',c:2},{t:'¿Quieres ir a bailar esta noche?',c:1},{t:'De acuerdo.',c:2},{t:'Lo siento, no puedo.',c:3},{t:'Sí, vale.',c:2},{t:'No, es que tengo que estudiar.',c:3},{t:'¿Qué haces mañana?',c:0}]},
  {title:T('¿Por o para?','Por ou para ?'),cats:['por','para'],items:[{t:'Estudio español … viajar.',c:1},{t:'… la mañana voy al gimnasio.',c:0},{t:'Este ejercicio es … mañana.',c:1},{t:'Está en la cama … la fiebre.',c:0},{t:'Vamos … Madrid.',c:1},{t:'Hablo con mi madre … teléfono.',c:0},{t:'… mí, el español es fácil.',c:1},{t:'¿Está mi libro … aquí?',c:0},{t:'Un regalo … ti.',c:1},{t:'Paseamos … la ciudad.',c:0}]},
  {title:T('¿Tener que o hay que?','Tener que ou hay que ?'),cats:['tengo/tienes… que','hay que'],items:[{t:'Para aprobar … estudiar mucho. (general)',c:1},{t:'Mañana yo … llamar a Sonia.',c:0},{t:'En la biblioteca … hablar bajo. (norma)',c:1},{t:'Chema … estudiar esta noche.',c:0},{t:'Para aprender un idioma … hablar con nativos.',c:1},{t:'Tú … ir al médico.',c:0}]}
 ],T('Ejercicios de clasificación','Exercices de tri')),
 ESP.tab('dr',T('Ejercicios','Exercices à trous'),()=>
  ESP.set('Ir a + infinitivo',T('¿Qué va a pasar? / ¿Qué van a hacer?','Que va-t-il se passer ?'),[
   {q:'El globo ___ (explotar).',a:['va a explotar']},{q:'Los médicos ___ (operar) al paciente.',a:['van a operar']},{q:'Mira las nubes: ___ (llover).',a:['va a llover']},{q:'Este fin de semana yo ___ (quedar) con mis amigos.',a:['voy a quedar']},{q:'¿Vosotros ___ (ir) al concierto?',a:['vais a ir']},{q:'Nosotros ___ (escalar) la montaña.',a:['vamos a escalar']},{q:'Silvia ___ (ver) una película de terror.',a:['va a ver']}])+
  ESP.set(T('Ir, querer, tener (que)','Ir, querer, tener (que)'),T('Como la Evaluación 5 del libro.','Comme l’Évaluation 5 du livre.'),[
   {q:'Este año Candela y Flora ___ viajar a Venezuela.',a:['van a']},{q:'Mañana ___ llamar a Sonia porque es su cumpleaños. (yo, obligación)',a:['tengo que']},{q:'Amanda, Luis, ¿___ cenar conmigo esta noche?',a:['queréis']},{q:'Chema no va a salir porque ___ estudiar.',a:['tiene que']},{q:'Jorge y Lidia ___ aprender italiano.',a:['tienen que']},{q:'Para aprender un idioma ___ practicar todos los días. (general)',a:['hay que']},{q:'El próximo año ___ (pensar, yo) estudiar francés.',a:['pienso']},{q:'¿Te ___ (apetecer) un café?',a:['apetece']}])+
  ESP.set('Por / para',T('Completa.','Complète.'),[
   {q:'¿___ qué estudias español? — Porque trabajo en Argentina.',a:['por'],x:'¿Por qué? → Porque…'},{q:'Quiero aprender español ___ viajar.',a:['para']},{q:'___ la tarde estudio en la biblioteca.',a:['por']},{q:'Los deberes son ___ el lunes.',a:['para']},{q:'El tren sale ___ Barcelona.',a:['para']},{q:'No vamos a la playa ___ la lluvia.',a:['por']},{q:'___ mí, es muy importante hablar con nativos.',a:['para']},{q:'Te llamo ___ teléfono.',a:['por']}])+
  ESP.set(T('Vocabulario de excursión','Vocabulaire d’excursion'),T('Escribe el objeto.','Écris l’objet.'),[
   {q:'Para dormir en el campo necesito una ___.',a:['tienda de campaña','tienda']},{q:'Para ver los pájaros de lejos: unos ___.',a:['prismáticos']},{q:'Para ver de noche: una ___.',a:['linterna']},{q:'Para bañarme en el río: un ___.',a:['bañador']},{q:'Para protegerme del sol: la ___.',a:['crema solar','protector solar']},{q:'Si llueve: un ___.',a:['impermeable']},{q:'Para secarme: una ___.',a:['toalla']},{q:'En la playa, en los pies: unas ___.',a:['chanclas']}]))
]
};

(function(){
const F=window.FICHE;
F.flashcards=[
{tag:'Excursión',q:'la linterna · los prismáticos · la tienda de campaña',a:T('','lampe de poche · jumelles · tente')},
{tag:'Excursión',q:'el bañador · las chanclas · la toalla',a:T('(Argentina: la malla)','maillot de bain · tongs · serviette (Argentine : la malla)')},
{tag:'Excursión',q:'la gorra · el sombrero · las gafas de sol',a:T('','casquette · chapeau · lunettes de soleil')},
{tag:'Excursión',q:'el impermeable · la crema solar · las botas',a:T('','imperméable · crème solaire · chaussures de marche')},
{tag:'Excursión',q:'acampar · bañarse · recolectar setas',a:T('','camper · se baigner · cueillir des champignons')},
{tag:'Aula',q:'escuchar · preguntar + persona',a:'escuchar <b>al</b> profesor · preguntar <b>a</b> un compañero'},
{tag:'Aula',q:T('Combinaciones con «hacer»','Associations avec « hacer »'),a:'hacer los deberes / ejercicios / una actividad / un intercambio'},
{tag:'Ir a',q:T('¿Para qué sirve ir a + infinitivo?','À quoi sert ir a + infinitif ?'),a:T('planes en futuro próximo y algo inminente: <i>El tren va a salir.</i>','projets proches et imminence : <i>El tren va a salir.</i>')},
{tag:'Ir a',q:T('Presente de ir','Présent de ir'),a:'voy, vas, va, vamos, vais, van'},
{tag:'Futuro',q:T('5 marcadores de futuro','5 marqueurs du futur'),a:'esta tarde · mañana · este fin de semana · la semana que viene · el próximo año'},
{tag:'Futuro',q:T('¿Presente con valor de futuro?','Présent à valeur de futur ?'),a:T('sí, si el plan es seguro: <i>El domingo como con mis padres.</i>','oui, si le projet est sûr : <i>El domingo como con mis padres.</i>')},
{tag:'Obligación',q:'tener que vs hay que',a:T('tener que = obligación personal (conjugado) · hay que = general, impersonal (invariable)','tener que = obligation personnelle (conjugué) · hay que = il faut (invariable)')},
{tag:'Obligación',q:T('Corrige: «Yo hay que estudiar»','Corrige : « Yo hay que estudiar »'),a:'<b>Tengo que</b> estudiar.'},
{tag:'Deseo',q:T('Deseo / intención','Désir / intention'),a:'querer + inf. (quiero viajar) · pensar + inf. (pienso estudiar francés)'},
{tag:'Planes',q:T('Proponer un plan','Proposer un plan'),a:'¿Quieres + inf.? · ¿Te apetece + inf./nombre? · ¿Por qué no…? · ¿Vamos a…?'},
{tag:'Planes',q:T('Aceptar','Accepter'),a:'Vale · De acuerdo · Vale, ¿por qué no? · Bueno, vale, pero…'},
{tag:'Planes',q:T('Rechazar','Refuser'),a:'Lo siento, es que + '+T('excusa','excuse')+': <i>Lo siento, es que tengo que estudiar.</i>'},
{tag:'Planes',q:T('«¿Por qué no?» ¿pregunta o acepta?','« ¿Por qué no? » : question ou acceptation ?'),a:T('Acepta (= ¡claro!).','Accepte (= pourquoi pas !).')},
{tag:'Opinión',q:T('Dar una opinión','Donner son avis'),a:'(Yo) creo que… · Es muy importante + inf. · Para mí…'},
{tag:'Opinión',q:T('Corrige: «Es importante de estudiar»','Corrige : « Es importante de estudiar »'),a:'Es importante <b>estudiar</b>.'},
{tag:'Consejos',q:T('Dar un consejo general','Conseil général'),a:'Hay que hablar con nativos. · Tienes que ver series. · Puedes usar aplicaciones.'},
{tag:'Por/para',q:'por = ?',a:T('causa · tiempo aproximado (por la mañana) · lugar aproximado (por aquí) · medio (por teléfono) · cambio','cause · temps approximatif · lieu approximatif · moyen · échange')},
{tag:'Por/para',q:'para = ?',a:T('finalidad (para viajar) · plazo (para mañana) · dirección (para Madrid) · destinatario · opinión (para mí)','but · échéance · direction · destinataire · opinion')},
{tag:'Por/para',q:'¿Por qué? / porque',a:T('pregunta (2 palabras, tilde) / respuesta (1 palabra)','question (2 mots, accent) / réponse (1 mot)')},
{tag:'Cultura',q:'Islas Cíes',a:T('Pontevedra; solo se llega por mar (ferris)','Pontevedra ; accès seulement par la mer')},
{tag:'Cultura',q:'Salto Ángel',a:T('Canaima (Venezuela), el salto de agua más alto del mundo: 979 m','Canaima (Venezuela), plus haute chute d’eau du monde : 979 m')},
{tag:'Cultura',q:'tepuy → ?',a:'tepuyes (rey → reyes; pero jersey → jerséis)'},
{tag:'Cultura',q:T('Las uvas de Nochevieja','Les raisins du 31 décembre'),a:T('12 uvas con las 12 campanadas de medianoche','12 grains aux 12 coups de minuit')}
];
const Q=(q,o,a,e)=>({q,o,a,e});
const S=[
{name:'Partie 1',desc:T('Ir a y marcadores de futuro','Ir a et futur'),q:[
Q('Este fin de semana (yo) … ir a la playa.',['voy','voy a','va a','vamos'],1,'ir a + inf.'),
Q(T('Mira el cielo: … llover.','Regarde le ciel : … llover.'),['va a','vas a','van a','va'],0,T('Algo inminente.','Imminent.')),
Q('Los médicos … operar al paciente.',['va a','van a','vamos a','van'],1,'plural → van a.'),
Q(T('¿Qué marcador NO es de futuro?','Quel marqueur N’est PAS du futur ?'),['la semana que viene','el próximo año','ayer','pasado mañana'],2,T('ayer = pasado.','ayer = hier.')),
Q('El domingo … con mis padres (plan seguro).',['como','comí','comer','comiendo'],0,T('Presente con valor de futuro.','Présent à valeur de futur.')),
Q('¿Vosotros … venir a la fiesta?',['vais a','vas a','van a','vamos'],0,'vosotros → vais a.'),
Q(T('¿Cuál está bien escrito?','Lequel est bien écrit ?'),['el Lunes','en Enero','en verano','el Martes'],2,T('Minúscula.','Minuscule.'))]},
{name:'Partie 2',desc:T('Obligación, deseo, intención','Obligation, désir, intention'),q:[
Q('Para aprobar … estudiar mucho.',['tengo','hay que','hay','tiene'],1,T('General: hay que.','Général : hay que.')),
Q('Mañana yo … llamar a Sonia.',['hay que','tengo que','tengo','quiero que'],1,T('Obligación personal.','Obligation personnelle.')),
Q('Amanda, Luis, ¿… cenar conmigo?',['quieren','queréis','quieres','querís'],1,'vosotros → queréis.'),
Q('El próximo año … estudiar francés (intención).',['pienso','pensa','penso','piensa yo'],0,'pensar → pienso.'),
Q('Jorge y Lidia … aprender italiano.',['tiene que','tienen que','hay que','tenen que'],1,'ellos → tienen que.'),
Q(T('¿Qué expresa «Necesito descansar»?','Qu’exprime « Necesito descansar » ?'),[T('una necesidad','un besoin'),T('un plan seguro','un projet sûr'),T('una opinión','une opinion'),T('un rechazo','un refus')],0,'necesitar + inf.'),
Q(T('¿Qué frase es correcta?','Quelle phrase est correcte ?'),['Tú hay que venir.','Tienes que venir.','Tienes venir.','Hay que tú venir.'],1,T('hay que no tiene sujeto.','hay que n’a pas de sujet.'))]},
{name:'Partie 3',desc:T('Planes, invitaciones, opinión','Projets, invitations, avis'),q:[
Q(T('Para proponer un plan:','Pour proposer un plan :'),['¿Te apetece ir al cine?','Lo siento, no puedo.','Vale, de acuerdo.','Es que tengo que estudiar.'],0,'¿Te apetece…?'),
Q(T('«¿Por qué no?» sirve para…','« ¿Por qué no? » sert à…'),[T('aceptar','accepter'),T('rechazar','refuser'),T('preguntar por planes','demander les projets'),T('dar una causa','donner une cause')],0,T('= vale, sí.','= d’accord.')),
Q(T('Rechazo correcto:','Refus correct :'),['No, y no quiero explicar nada.','Lo siento, es que tengo que trabajar.','¡Genial, me encanta la idea!','Vale, ¿por qué no? Me apetece.'],1,T('Hay que justificar con «es que».','Il faut se justifier avec « es que ».')),
Q(T('Para preguntar por planes:','Pour demander les projets :'),['¿Haces algo mañana?','Me apetece mucho.','Vale.','Para mí, sí.'],0,T('verbo en presente + marcador.','présent + marqueur.')),
Q('Es muy importante … al profesor.',['de preguntar','preguntar','a preguntar','que preguntar'],1,T('Sin preposición.','Sans préposition.')),
Q('(Yo) … que aprender español no es fácil.',['creo','creo de','pienso de','creer'],0,'creo que.'),
Q(T('Consejo general:','Conseil général :'),['Hay que hablar desde el principio.','Ayer fui a clase de español.','Me gusta mucho hablar en clase.','Estoy hablando con un nativo.'],0,'hay que + inf.')]},
{name:'Partie 4',desc:'Por / para · '+T('vocabulario','vocabulaire'),q:[
Q('Estudio español … trabajar en México.',['por','para','porque','por qué'],1,T('finalidad.','but.')),
Q('No salgo … la lluvia.',['para','por','porque','a'],1,T('causa + nombre.','cause + nom.')),
Q('… la mañana voy al gimnasio.',['Para','Por','En el','A'],1,T('parte del día.','partie de la journée.')),
Q('Este ejercicio es … mañana.',['por','para','a','de'],1,T('plazo.','échéance.')),
Q('— ¿… estudias? — … tengo un examen.',['Por qué / Porque','Porque / Por qué','Para qué / Para','Por / Para'],0,'¿Por qué? / Porque…'),
Q(T('Para ver los pájaros de lejos:','Pour voir les oiseaux de loin :'),['la linterna','los prismáticos','la toalla','las chanclas'],1,T('prismáticos = jumelles.','prismáticos = jumelles.')),
Q(T('A las Islas Cíes se llega…','On rejoint les îles Cíes…'),[T('en tren','en train'),T('solo por mar','seulement par la mer'),T('en coche','en voiture'),T('a pie desde Vigo','à pied depuis Vigo')],1,T('ferris de junio a septiembre.','ferries de juin à septembre.')),
Q(T('El Salto Ángel está en…','Le Salto Ángel se trouve…'),['México','Venezuela','Argentina','España'],1,'Parque Nacional Canaima.')]}
];
const FINAL=[
Q('La próxima semana mis padres … ir al teatro.',['va a','van a','vamos a','vais a'],1,'van a.'),
Q('Chema no va a salir porque … estudiar.',['tiene que','hay que','tiene','tienes que'],0,'tener que.'),
Q('¿Te … un paseo por el parque?',['apetece','apeteces','gustas','quieres'],0,'apetecer como gustar.'),
Q('Voy … Madrid mañana.',['por','para','porque','de'],1,T('dirección / destino.','direction.')),
Q(T('Plural de «tepuy»:','Pluriel de « tepuy » :'),['tepuys','tepuíes','tepuyes','tepuy'],2,'‑y → ‑yes.'),
Q('Para aprender un idioma … imitar el acento.',['hay que','tiene','tengo','haber que'],0,'hay que.'),
Q(T('«Vale, ¿por qué no?» =','« Vale, ¿por qué no? » ='),[T('aceptar','accepter'),T('rechazar','refuser'),T('proponer','proposer'),T('preguntar','demander')],0,'aceptar.'),
Q('El próximo verano … (yo) viajar a Perú.',['quiero','quero','quiere','quieres'],0,'querer → quiero.'),
Q('Hablo con mi abuela … teléfono.',['para','por','en','con'],1,T('medio.','moyen.')),
Q(T('Para dormir en el campo:','Pour dormir à la campagne :'),['la tienda de campaña','la gorra de béisbol','el bañador de rayas','la crema solar'],0,T('tienda de campaña = tente.','tente.')),
Q('Yo creo … es necesario practicar.',['de que','que','por que','para que'],1,'creo que.'),
Q(T('¿Qué frase expresa un plan?','Quelle phrase exprime un projet ?'),['Voy a estudiar en Roma.','Hay que estudiar mucho.','Tengo que estudiar hoy.','Me gusta estudiar idiomas.'],0,'ir a + inf.'),
Q('Lo siento, … tengo que trabajar.',['es que','porque es','por','para que'],0,T('Rechazar: es que…','Refuser : es que…')),
Q(T('… mí, es fácil.','… mí, es fácil.'),['Por','Para','A','En'],1,T('opinión: para mí.','opinion : para mí.')),
Q(T('En Nochevieja en España se comen…','Le 31 décembre en Espagne, on mange…'),[T('12 uvas','12 grains de raisin'),T('un roscón','une galette'),T('12 tapas','12 tapas'),T('turrón a las 12','du touron à minuit')],0,T('una uva por campanada.','un grain par coup de cloche.'))
];
window.__SERIES=S.concat([{name:'QCM final',desc:T('Toda la unidad 7','Toute l’unité 7')+' · '+FINAL.length+' questions',q:FINAL}]);
window.__SERIES.forEach((s,si)=>s.q.forEach((q,j)=>{const T2=(j+si)%q.o.length;if(T2===q.a)return;const o=q.o.slice();[o[q.a],o[T2]]=[o[T2],o[q.a]];q.o=o;q.a=T2;}));
F.qcm=FINAL;
})();

;return window.FICHE;})();F.ess=ESS["espagnol-7"]||null;F.essMeta={"course": "LV1 (Langue) · Espagnol", "label": "Unidad 7", "title": "Buenas intenciones"};F.nb=NB["espagnol-7"]||null;F.qcmSeries=window.__SERIES;F.mixName="Mélange aléatoire";return F;};
CH["espagnol-final"]=function(){const F=(function(){window.__SC=undefined;window.__TRI=undefined;window.FICHE=undefined;window.__SERIES=undefined;
(function(){
const RA=`<h4>Un correo de Lucía</h4><p lang="es">¡Hola, Camille!</p><p lang="es">¿Qué tal estás? Yo estoy muy contenta porque este mes mi hermana mayor, Paula, se casa con su novio, Andrés. Andrés es alto, moreno y muy simpático, pero un poco tímido. Su familia es enorme: tiene cuatro hermanos, y sus padres están divorciados, así que va a venir también su madrastra. Mi madre dice que es una familia recompuesta muy unida. Yo voy a llevar un vestido azul de seda y unos zapatos de tacón que me encantan, aunque no son nada cómodos.</p><p lang="es">Ahora mismo estoy escribiéndote desde la biblioteca porque tengo que estudiar para mis exámenes: hay que aprobar todo para poder hacer el Erasmus en Francia el año que viene. ¡Pienso ir a Lille! ¿Por qué no vienes a Madrid en Semana Santa? Podemos ir de tapas por La Latina: a mí me encantan las croquetas de jamón y a mi novio le gustan mucho los pimientos de Padrón. A él no le gusta nada el pulpo… ¡y a mí tampoco!</p><p lang="es">El sábado mi jefe nos invita a una comida de negocios con unos clientes japoneses. Ha reservado un salón privado en un asador muy elegante para poder hablar tranquilamente, y ya está pagada la cuenta. Yo voy a pedir de primero una ensalada mixta y de segundo un entrecot poco hecho.</p><p lang="es">Escríbeme pronto. Un abrazo,<br>Lucía</p>`;
const RB=`<h4>Un fin de semana en Bilbao</h4><p lang="es">Me llamo Íñigo y vivo en Bilbao con mi mujer, Ane, y nuestros dos hijos. Los fines de semana normalmente nos levantamos tarde y paseamos por el Casco Viejo. A mis hijos les encanta el Museo Guggenheim, pero a mí me interesa más el fútbol: siempre que puedo voy a San Mamés a ver un partido del Athletic. Mi suegra vive con nosotros desde hace un año; es viuda y es una persona muy alegre y abierta.</p><p lang="es">Este fin de semana vamos a hacer una excursión al parque natural de Urkiola. Tenemos que llevar botas de montaña, impermeables porque va a llover, y la cámara de fotos de Ane, que siempre hace fotos de los buitres. Mi hijo pequeño no quiere venir: dice que prefiere jugar a los videojuegos. ¡No me gusta nada esa idea!</p><p lang="es">El domingo por la noche cenamos con unos amigos en un restaurante de pinchos. Allí los pinchos no son gratuitos, pero están buenísimos. Para mí, lo mejor de Bilbao es su gastronomía: aquí la comida es un momento para compartir con la familia y los amigos.</p>`;
const XA={title:T('Examen blanco A','Examen blanc A'),parts:[
 {read:RA},
 {t:T('1. Comprensión lectora','1. Compréhension écrite'),pts:5,ins:T('¿Verdadero o falso? Después responde a las preguntas abiertas.','Vrai ou faux ? Puis réponds aux questions ouvertes.'),items:[
  {q:'Paula es la hermana menor de Lucía.',tf:false,x:T('Es su hermana mayor.','C’est sa sœur aînée.')},
  {q:'Andrés es simpático pero un poco tímido.',tf:true},
  {q:'Los padres de Andrés están casados.',tf:false,x:T('Están divorciados; viene su madrastra.','Divorcés ; sa belle-mère vient.')},
  {q:'Lucía está en la biblioteca en este momento.',tf:true,x:'«Ahora mismo estoy escribiéndote desde la biblioteca».'},
  {q:'Al novio de Lucía no le gusta el pulpo, pero a ella sí.',tf:false,x:T('«A él no le gusta nada el pulpo… ¡y a mí tampoco!»','À elle non plus.')},
  {q:'La comida de negocios es en un lugar tranquilo y la cuenta ya está pagada.',tf:true,x:T('salón privado; cuenta pagada.','salon privé ; addition réglée.')},
  {q:'Lucía va a pedir pescado de segundo.',tf:false,x:T('un entrecot poco hecho (carne).','une entrecôte saignante (viande).')},
  {q:'¿Qué planes tiene Lucía para el año que viene? ¿Por qué tiene que estudiar?',m:'Lucía piensa hacer el Erasmus en Lille (Francia). Tiene que estudiar porque hay que aprobar todo para poder irse.'},
  {q:'¿Qué propone Lucía a Camille? Responde aceptando o rechazando la invitación con una justificación.',m:'Le propone ir a Madrid en Semana Santa e ir de tapas por La Latina. — ¡Vale, me encanta la idea! / Lo siento, es que en Semana Santa tengo que trabajar.'}]},
 {t:T('2. Presente de indicativo','2. Présent de l’indicatif'),pts:3,ins:T('Conjuga.','Conjugue.'),items:[
  {q:'Mi madre ___ (preferir) el té.',a:['prefiere']},{q:'Yo no ___ (saber) nadar.',a:['sé']},{q:'Nosotros ___ (volver) a casa a las ocho.',a:['volvemos']},{q:'Mis primos ___ (jugar) al baloncesto.',a:['juegan']},{q:'Yo ___ (poner) la mesa.',a:['pongo']},{q:'¿Vosotros ___ (pedir) el menú del día?',a:['pedís']},{q:'Mi abuelo ___ (dormir) la siesta.',a:['duerme']},{q:'Yo ___ (conocer) un restaurante muy bueno.',a:['conozco']},{q:'Tú ___ (ir) al gimnasio los lunes.',a:['vas']},{q:'Ellos ___ (decir) la verdad.',a:['dicen']}]},
 {t:T('3. Demostrativos y posesivos','3. Démonstratifs et possessifs'),pts:2,ins:T('Elige.','Choisis.'),items:[
  {q:'¿Te gusta ___ camisa que llevo? (aquí)',o:['esta','esa','aquella'],a:0},{q:'Mira ___ montañas de allí.',o:['estas','esas','aquellas'],a:2},{q:'¿Qué es ___ que tienes en la mano?',o:['ese','eso','esa'],a:1},{q:'Chicos, ¿son ___ hijos?',o:['vuestros','vuestro','sus'],a:0},{q:'Nosotros vivimos con ___ abuela.',o:['nuestro','nuestra','nuestras'],a:1},{q:'Don Pedro, ¿es ___ coche?',o:['tu','su','suyo'],a:1}]},
 {t:T('4. Describir: ser, estar, tener, llevar + gerundio','4. Décrire : ser, estar, tener, llevar + gérondif'),pts:2,ins:T('Completa con la forma correcta.','Complète avec la bonne forme.'),items:[
  {q:'Mi cuñado ___ (ser/tener) los ojos verdes.',a:['tiene']},{q:'Hoy Marta ___ (llevar) un jersey de lana.',a:['lleva']},{q:'Mi hermana ___ (ser/estar) casada con un chileno.',a:['está']},{q:'Ahora mismo los niños ___ (dormir).',a:['están durmiendo']},{q:'¿Qué ___ (hacer, tú) en este momento?',a:['estás haciendo']},{q:'Mi suegro ___ (ser/estar) muy trabajador.',a:['es']}]},
 {t:T('5. Gustos y reacciones','5. Goûts et réactions'),pts:3,ins:T('Completa.','Complète.'),items:[
  {q:'A mis padres ___ (encantar) los documentales.',a:['les encantan']},{q:'A Pedro ___ (interesar) la política.',a:['le interesa']},{q:'¿A vosotros ___ (gustar) cocinar?',a:['os gusta']},{q:'A mí ___ (gustar) las tapas.',a:['me gustan']},{q:'No nos gusta ___ el fútbol. 😖',a:['nada']},{q:'— No me gusta el café. — A mí ___. (yo pienso igual)',a:['tampoco']},{q:'— Me encanta viajar. — A mí ___. (yo también)',a:['también']},{q:'— No me interesa el arte. — A mí ___. (a mí me interesa)',a:['sí']}]},
 {t:T('6. Vocabulario','6. Vocabulaire'),pts:1,ins:T('Escribe la palabra.','Écris le mot.'),items:[
  {q:'La madre de mi mujer es mi ___.',a:['suegra']},{q:'El hijo de mi hermana es mi ___.',a:['sobrino']},{q:'Una camiseta ___ algodón.',a:['de']},{q:'El postre típico: flan ___.',a:['casero']},{q:'Agua con gas o ___ gas.',a:['sin']},{q:'Carne cocinada en una plancha: a la ___.',a:['plancha']}]},
 {t:T('7. En el restaurante','7. Au restaurant'),pts:1,ins:T('Elige la frase adecuada.','Choisis la phrase adaptée.'),items:[
  {q:'Camarero: — ¿Qué van a tomar de primero? — Cliente: ___',o:['Para mí, la sopa de marisco.','La cuenta, por favor.','Sí, me encanta.'],a:0},{q:'Cliente, para saber los ingredientes: ___',o:['¿Qué lleva el gazpacho?','¿Cuánto es el gazpacho?','¿Dónde está el gazpacho?'],a:0},{q:'Camarero, para ofrecer bebida: ___',o:['¿Le pongo algo de beber?','¿Me trae algo de beber?','¿Lleva algo de beber?'],a:0},{q:'Cliente, para pagar: ___',o:['¿Me trae la cuenta, por favor?','¿Me pone la cuenta?','¿Llevo la cuenta?'],a:0},{q:'¿Podemos cambiar las patatas ___ ensalada?',o:['por','para','de'],a:0}]},
 {t:T('8. Planes, obligaciones y deseos','8. Projets, obligations et désirs'),pts:1.5,ins:T('Completa con ir a, tener que, hay que, querer o pensar.','Complète avec ir a, tener que, hay que, querer ou pensar.'),items:[
  {q:'Mira las nubes: ___ llover.',a:['va a']},{q:'Mañana (yo) ___ trabajar, no puedo salir.',a:['tengo que']},{q:'Para aprobar ___ estudiar todos los días.',a:['hay que']},{q:'Laura y Raúl, ¿___ venir a cenar? (deseo)',a:['queréis']},{q:'El año que viene ___ (yo, intención) estudiar en Lille.',a:['pienso']},{q:'Este verano nosotros ___ viajar a Perú.',a:['vamos a']}]},
 {t:'9. Por / para',pts:1.5,ins:T('Completa.','Complète.'),items:[
  {q:'Estudio español ___ trabajar en México.',a:['para']},{q:'___ la noche salgo con mis amigos.',a:['por']},{q:'No vamos a la playa ___ el frío.',a:['por']},{q:'El informe es ___ el viernes.',a:['para']},{q:'Este regalo es ___ tu madre.',a:['para']},{q:'¿___ qué no vienes? — Porque estoy cansado.',a:['por']}]}
]};
const XB={title:T('Examen blanco B','Examen blanc B'),parts:[
 {read:RB},
 {t:T('1. Comprensión lectora','1. Compréhension écrite'),pts:5,ins:T('¿Verdadero o falso? Después responde a las preguntas abiertas.','Vrai ou faux ? Puis réponds aux questions ouvertes.'),items:[
  {q:'Íñigo tiene dos hijos.',tf:true},
  {q:'A Íñigo le interesa más el Guggenheim que el fútbol.',tf:false,x:T('Le interesa más el fútbol.','Il préfère le foot.')},
  {q:'La suegra de Íñigo es la madre de Ane.',tf:true,x:T('suegra = madre de su mujer.','suegra = mère de sa femme.')},
  {q:'La suegra está casada.',tf:false,x:T('Es viuda.','Elle est veuve.')},
  {q:'Van a llevar impermeables porque va a llover.',tf:true},
  {q:'Al hijo pequeño le apetece mucho la excursión.',tf:false,x:T('Prefiere jugar a los videojuegos.','Il préfère les jeux vidéo.')},
  {q:'En el restaurante del domingo los pinchos son gratuitos.',tf:false,x:T('En el País Vasco los pinchos no son gratuitos.','Au Pays basque, les pinchos sont payants.')},
  {q:'¿Qué tienen que llevar a la excursión y por qué?',m:'Tienen que llevar botas de montaña, impermeables porque va a llover y la cámara de fotos para hacer fotos de los buitres.'},
  {q:'Describe a la suegra de Íñigo y di si a ti también te gusta el fútbol.',m:'Es viuda, muy alegre y abierta; vive con ellos desde hace un año. — A mí también me gusta el fútbol / A mí no me gusta nada.'}]},
 {t:T('2. Presente de indicativo','2. Présent de l’indicatif'),pts:3,ins:T('Conjuga.','Conjugue.'),items:[
  {q:'Yo ___ (hacer) senderismo los domingos.',a:['hago']},{q:'Mi hermano ___ (querer) ser bombero.',a:['quiere']},{q:'Nosotros ___ (pensar) ir a Cuenca.',a:['pensamos']},{q:'Yo ___ (traer) el pan.',a:['traigo']},{q:'¿Tú ___ (poder) venir?',a:['puedes']},{q:'Mis tíos ___ (servir) la cena a las diez.',a:['sirven']},{q:'Yo ___ (tener) tres primas.',a:['tengo']},{q:'Vosotros ___ (ser) muy simpáticos.',a:['sois']},{q:'Yo ___ (salir) de casa a las ocho.',a:['salgo']},{q:'Mi madre ___ (vestirse) muy elegante.',a:['se viste']}]},
 {t:T('3. Demostrativos y posesivos','3. Démonstratifs et possessifs'),pts:2,ins:T('Elige.','Choisis.'),items:[
  {q:'¿Cuánto cuestan ___ zapatos? (los tienes tú)',o:['estos','esos','aquellos'],a:1},{q:'___ chico de allí es mi primo.',o:['Este','Aquel','Aquello'],a:1},{q:'Quiero ___ tarta de aquí.',o:['esta','esa','esto'],a:0},{q:'Ana, ¿dónde están ___ gafas?',o:['tu','tus','su'],a:1},{q:'Mis hermanos y yo visitamos a ___ abuelos.',o:['nuestros','nuestro','sus'],a:0},{q:'Señores, ¿es esta ___ mesa?',o:['vuestra','su','sus'],a:1}]},
 {t:T('4. Describir: ser, estar, tener, llevar + gerundio','4. Décrire : ser, estar, tener, llevar + gérondif'),pts:2,ins:T('Completa con la forma correcta.','Complète avec la bonne forme.'),items:[
  {q:'Mi abuela ___ (tener/llevar) gafas para leer.',a:['lleva','tiene']},{q:'Mi novio ___ (ser/tener) el pelo rizado.',a:['tiene']},{q:'Mis padres ___ (ser/estar) divorciados.',a:['están']},{q:'En este momento Ane ___ (leer) el periódico.',a:['está leyendo']},{q:'Nosotros ___ (pedir) la cuenta ahora mismo.',a:['estamos pidiendo']},{q:'Mi hermana ___ (ser/estar) alta y morena.',a:['es']}]},
 {t:T('5. Gustos y reacciones','5. Goûts et réactions'),pts:3,ins:T('Completa.','Complète.'),items:[
  {q:'A mis hijos ___ (encantar) el museo.',a:['les encanta']},{q:'A ti ___ (gustar) los pimientos de Padrón.',a:['te gustan']},{q:'A Ane ___ (interesar) los pájaros.',a:['le interesan']},{q:'A nosotros ___ (gustar) mucho pasear.',a:['nos gusta']},{q:'Me gusta ___ bailar = no me gusta mucho.',a:['poco']},{q:'— No me gustan los videojuegos. — A mí ___. (a mí me gustan)',a:['sí']},{q:'— Me interesa el arte. — A mí ___. (no me interesa)',a:['no']},{q:'— No me gusta el pulpo. — A mí ___. (tampoco me gusta)',a:['tampoco']}]},
 {t:T('6. Vocabulario','6. Vocabulaire'),pts:1,ins:T('Escribe la palabra.','Écris le mot.'),items:[
  {q:'El marido de mi hija es mi ___.',a:['yerno']},{q:'Para ver los buitres de lejos: unos ___.',a:['prismáticos']},{q:'Para dormir en el campo: una ___ de campaña.',a:['tienda']},{q:'Tapa grande para compartir: una ___.',a:['ración']},{q:'Una persona cuyo marido ha muerto está ___.',a:['viuda']},{q:'Contrario de «simpático»: ___.',a:['antipático']}]},
 {t:T('7. En el restaurante','7. Au restaurant'),pts:1,ins:T('Elige la frase adecuada.','Choisis la phrase adaptée.'),items:[
  {q:'— ¿Y de beber? — ___',o:['Para mí, una caña.','Para mí, poco hecho.','Para mí, el flan.'],a:0},{q:'Esta sopa no tiene sal: está ___.',o:['sosa','de muerte','exquisita'],a:0},{q:'Hamburguesa ___ queso y bacon.',o:['con','de','a'],a:0},{q:'¿Es para comer aquí o para ___?',o:['llevar','traer','poner'],a:0},{q:'Consejo para una comida de negocios:',o:['Reservar un salón privado.','Ir con tu pareja.','Hablar muy alto.'],a:0}]},
 {t:T('8. Planes, obligaciones y deseos','8. Projets, obligations et désirs'),pts:1.5,ins:T('Completa con ir a, tener que, hay que, querer, pensar o apetecer.','Complète avec ir a, tener que, hay que, querer, pensar ou apetecer.'),items:[
  {q:'¿Te ___ ir al cine esta noche?',a:['apetece']},{q:'Lo siento, es que ___ (yo) estudiar.',a:['tengo que']},{q:'En la montaña ___ llevar agua. (general)',a:['hay que']},{q:'Este domingo mis amigos ___ cenar en un restaurante de pinchos.',a:['van a']},{q:'Mi hijo no ___ (deseo) venir a la excursión.',a:['quiere']},{q:'Mis padres ___ (intención) vender la casa el año que viene.',a:['piensan']}]},
 {t:'9. Por / para',pts:1.5,ins:T('Completa.','Complète.'),items:[
  {q:'Paseamos ___ el Casco Viejo.',a:['por']},{q:'Llevamos la cámara ___ hacer fotos.',a:['para']},{q:'___ mí, la gastronomía es lo mejor.',a:['para']},{q:'Te llamo ___ teléfono esta tarde.',a:['por']},{q:'Mañana salimos ___ Urkiola.',a:['para']},{q:'No vamos ___ la lluvia.',a:['por']}]}
]};
window.FICHE={
id:'espx',
only:['fiche','synthese','xa','xb','flash','qcm'],
sections:[
{id:'modalidades',title:T('1. El examen final: modalidades','1. L’examen final : modalités'),html:`
<div class="tbl"><table><tr><th>${T('Punto','Point')}</th><th>${T('Lo que dice el programa','Ce que dit le programme')}</th></tr>
<tr><td>${T('Peso','Poids')}</td><td>${T('<b>35 %</b> de la nota final (EXE1 25 % + EXE2 25 % + Digitalización 15 % + Examen final 35 %)','<b>35 %</b> de la note finale (EXE1 25 % + EXE2 25 % + Digitalisation 15 % + Examen final 35 %)')}</td></tr>
<tr><td>${T('Duración','Durée')}</td><td>${T('<b>1 h 30</b>','<b>1 h 30</b>')}</td></tr>
<tr><td>${T('Contenido','Contenu')}</td><td>${T('preguntas de <b>gramática y vocabulario</b> + una <b>comprensión lectora</b>','questions de <b>grammaire et vocabulaire</b> + une <b>compréhension écrite</b>')}</td></tr>
<tr><td>${T('Programa','Programme')}</td><td>${T('Unidades <b>4, 6 y 7</b> de Frecuencias Directo (íntegramente) + <b>presente de indicativo regular e irregular</b> + cuaderno de ejercicios + cuadernillo «Material complementario»','Unités <b>4, 6 et 7</b> de Frecuencias Directo (intégralement) + <b>présent régulier et irrégulier</b> + cahier d’exercices + cahier « Material complementario »')}</td></tr>
<tr><td>Retake</td><td>${T('todo el contenido; examen escrito (70 %) + oral por Zoom con batería de preguntas (30 %)','tout le contenu ; écrit (70 %) + oral sur Zoom (30 %)')}</td></tr></table></div>
<div class="box retenir"><b class="t">${T('Cómo usar esta página','Mode d’emploi')}</b>${B(`<p>1) Repasa la <b>lista de control</b> (sección 2). 2) Haz el <b>Examen blanco A</b> con el cronómetro (1 h 30) y corrige: la nota sale sobre 20. 3) Repasa las unidades donde fallas (páginas Unidad 4, 6 y 7). 4) Haz el <b>Examen blanco B</b>. 5) Termina con las <b>flashcards de errores típicos</b> y el QCM final.</p><p><small>Los exámenes blancos están construidos a partir de las modalidades del programa y de los ejercicios del libro y del cuadernillo; no son el examen real.</small></p>`,`<p>1) Relis la <b>liste de contrôle</b> (section 2). 2) Fais l’<b>Examen blanc A</b> avec le chrono (1 h 30) et corrige : note sur 20. 3) Retravaille les unités où tu bloques (pages Unité 4, 6 et 7). 4) Fais l’<b>Examen blanc B</b>. 5) Termine par les <b>flashcards d’erreurs typiques</b> et le QCM final.</p><p><small>Les examens blancs sont construits d’après les modalités du programme et les exercices du livre et du cahier ; ce ne sont pas les vrais sujets.</small></p>`)}</div>
`},
{id:'checklist',title:T('2. Lista de control: todo lo que entra','2. Liste de contrôle : tout ce qui tombe'),html:`
<div class="tbl"><table><tr><th>${T('Unidad','Unité')}</th><th>${T('Gramática','Grammaire')}</th><th>${T('Léxico y comunicación','Lexique et communication')}</th></tr>
<tr><td><b>${T('Base','Base')}</b></td><td>${T('Presente de indicativo regular e irregular (e→ie, o→ue, e→i, ‑go, ‑zco, ser, estar, ir…)','Présent régulier et irrégulier')}</td><td>—</td></tr>
<tr><td><b>4 · En familia</b></td><td>${T('demostrativos (este/ese/aquel, esto) · posesivos (mi, tu, su, nuestro, vuestro) · estar + gerundio (y gerundios irregulares) · contraste tener / llevar','démonstratifs · possessifs · estar + gérondif · tener / llevar')}</td><td>${T('familia (suegro, yerno, nuera, cuñado, padrastro…) · estado civil · descripción física y carácter · ropa, colores, tejidos · frecuencia · diseñadores hispanos','famille · état civil · physique et caractère · vêtements, couleurs, tissus · fréquence · créateurs')}</td></tr>
<tr><td><b>6 · ¡Me encanta!</b></td><td>${T('gustar / encantar / interesar · mucho, bastante, poco, nada · también, tampoco, sí, no · llevar / traer / poner · preposiciones de, a, con, sin, por','gustar / encantar / interesar · quantité · también / tampoco · llevar / traer / poner · prépositions')}</td><td>${T('ocio y tiempo libre · comida, bebida, platos, preparaciones · menú del día · pedir en el restaurante · valorar un plato · tapas · comida de negocios · la mesa','loisirs · plats, préparations · menu · commander · juger un plat · tapas · repas d’affaires · la table')}</td></tr>
<tr><td><b>7 · Buenas intenciones</b></td><td>${T('ir a + inf. · tener que · querer · pensar · hay que · necesitar + inf. · marcadores de futuro · por / para','ir a · tener que · querer · pensar · hay que · necesitar · marqueurs du futur · por / para')}</td><td>${T('excursiones, montaña, sol y playa · lenguaje del aula · proponer, aceptar, rechazar · consejos · opinar (creo que, es importante + inf.) · causa y finalidad · parques nacionales','excursions · langage de la classe · proposer / accepter / refuser · conseils · avis · cause et but · parcs nationaux')}</td></tr></table></div>
`},
{id:'metodo',title:T('3. Método para el día del examen','3. Méthode pour le jour J'),html:`
${B(`<ul><li><b>Comprensión lectora primero</b> (unos 25 min): lee las preguntas antes del texto, subraya las palabras clave y busca la frase exacta; cuidado con las <b>negaciones</b> y con <i>también / tampoco</i>.</li><li><b>Gramática</b>: antes de escribir, identifica el sujeto real (con <i>gustar</i>, es la cosa), la persona (vosotros → ‑áis/‑éis/‑ís) y la distancia (demostrativos).</li><li>Revisa siempre: <b>tildes</b> (está, sé, también, prismáticos, jugáis), <b>concordancias</b> (gustan + plural, nuestras + femenino plural) y la <b>a</b> de <i>ir a</i>.</li><li>Deja 10 minutos para releer.</li></ul>`,`<ul><li><b>Compréhension écrite d’abord</b> (≈ 25 min) : lis les questions avant le texte, souligne les mots-clés et cherche la phrase exacte ; attention aux <b>négations</b> et à <i>también / tampoco</i>.</li><li><b>Grammaire</b> : identifie le vrai sujet (avec <i>gustar</i>, c’est la chose), la personne (vosotros → ‑áis/‑éis/‑ís) et la distance (démonstratifs).</li><li>Vérifie toujours : <b>accents</b> (está, sé, también, prismáticos, jugáis), <b>accords</b> (gustan + pluriel, nuestras) et le <b>a</b> de <i>ir a</i>.</li><li>Garde 10 minutes pour relire.</li></ul>`)}
`},
{id:'errores',title:T('4. Tus errores típicos (sacados de tus notas)','4. Tes erreurs typiques (tirées de tes notes)'),html:`
<div class="tbl"><table><tr><th>${T('Error','Erreur')}</th><th>${T('Correcto','Correct')}</th><th>${T('Regla','Règle')}</th></tr>
<tr><td><s>A Marta se encantan</s></td><td>A Marta <b>le</b> encantan</td><td>${T('gustar: me, te, le, nos, os, les','pronoms me, te, le, nos, os, les')}</td></tr>
<tr><td><s>A Marta no les gusta</s></td><td>A Marta no <b>le</b> gusta</td><td>${T('una persona → le','une personne → le')}</td></tr>
<tr><td><s>A María le gusta las flores</s></td><td>le <b>gustan</b> las flores</td><td>${T('plural → gustan','pluriel → gustan')}</td></tr>
<tr><td><s>se interezco / les interezan</s></td><td><b>me interesa / les interesan</b></td><td>${T('interesar es regular, con s','interesar est régulier, avec s')}</td></tr>
<tr><td><s>se gusta aprender</s></td><td><b>le</b> gusta aprender</td><td>${T('nunca «se» con gustar','jamais « se » avec gustar')}</td></tr>
<tr><td><s>¿Quieren cenar conmigo?</s> (a Amanda y Luis)</td><td>¿<b>Queréis</b>…?</td><td>${T('vosotros','vosotros')}</td></tr>
<tr><td><s>quiero que llamar</s></td><td><b>tengo que</b> llamar</td><td>${T('obligación personal','obligation personnelle')}</td></tr>
<tr><td><s>yo hay que</s></td><td><b>tengo que</b> / hay que (sin sujeto)</td><td>${T('hay que es impersonal','hay que est impersonnel')}</td></tr>
<tr><td><s>es marido con Elise</s></td><td><b>está casado con</b> Elise</td><td>${T('estar casado con','estar casado con')}</td></tr>
<tr><td><s>está grande / la piel rubia</s></td><td><b>es alta</b> / <b>el pelo rubio</b></td><td>${T('físico con ser; pelo y ojos con tener','physique avec ser')}</td></tr>
<tr><td><s>la fin de semana</s></td><td><b>el</b> fin de semana</td><td>${T('masculino','masculin')}</td></tr>
<tr><td>«¿Por qué no?» = ${T('pregunta','question')}</td><td>«¿Por qué no?» = <b>${T('aceptar','accepter')}</b></td><td>${T('expresión de aceptación','formule d’acceptation')}</td></tr>
<tr><td><s>zapatos / luz / película</s> (excursión)</td><td><b>botas · linterna · cámara de fotos</b></td><td>${T('vocabulario p. 76','vocabulaire p. 76')}</td></tr></table></div>
`}
],
extraTabs:[
 ESP.tab('xa',T('Examen blanco A','Examen blanc A'),()=>ESP.exam('A',XA)),
 ESP.tab('xb',T('Examen blanco B','Examen blanc B'),()=>ESP.exam('B',XB))
]
};
})();

(function(){
const F=window.FICHE;
F.flashcards=[
{tag:'Trampa',q:'A Marta … encantan los juegos de mesa.',a:'A Marta <b>le</b> encantan…'},
{tag:'Trampa',q:'A mis amigos … gusta salir.',a:'<b>les</b> gusta (infinitivo → singular)'},
{tag:'Trampa',q:'— No me gusta el café. — (igual)',a:'A mí <b>tampoco</b>.'},
{tag:'Trampa',q:'— No me gusta el café. — (diferente)',a:'A mí <b>sí</b>.'},
{tag:'Trampa',q:'Amanda, Luis, ¿… (querer) cenar?',a:'<b>queréis</b>'},
{tag:'Trampa',q:'Yo … (conocer / hacer / salir / traer)',a:'conozco · hago · salgo · traigo'},
{tag:'Trampa',q:T('Gerundios irregulares','Gérondifs irréguliers'),a:'durmiendo · pidiendo · vistiendo · leyendo · yendo · diciendo · oyendo'},
{tag:'Trampa',q:'… pantalón (aquí) · ¿Qué es …?',a:'<b>este</b> pantalón · ¿Qué es <b>esto</b>?'},
{tag:'Trampa',q:T('Posesivo de vosotros + «padres»','Possessif de vosotros + « padres »'),a:'<b>vuestros</b> padres'},
{tag:'Trampa',q:'Tiene / lleva: «… el pelo largo» · «… una falda»',a:'<b>tiene</b> el pelo largo · <b>lleva</b> una falda'},
{tag:'Trampa',q:'Está casado … Clara.',a:'casado <b>con</b>'},
{tag:'Trampa',q:'Me encanta … el cine?',a:T('Nada: no se dice «me encanta mucho».','Rien : on ne dit pas « me encanta mucho ».')},
{tag:'Trampa',q:'No me gusta … (du tout)',a:'No me gusta <b>nada</b>.'},
{tag:'Trampa',q:'¿Me … la carta? · La pizza … queso · ¿Le … un café?',a:'trae · lleva · pongo'},
{tag:'Trampa',q:'Pollo … la plancha · helado … chocolate · cambiar … carne',a:'a · de · por'},
{tag:'Trampa',q:'Voy … comer. (ir a)',a:'Voy <b>a</b> comer.'},
{tag:'Trampa',q:'Yo … estudiar (obligación personal)',a:'<b>Tengo que</b> estudiar (no «yo hay que»).'},
{tag:'Trampa',q:'Es importante … estudiar.',a:T('Es importante estudiar (sin «de»).','Sans « de ».')},
{tag:'Trampa',q:'¿… qué? — … (causa)',a:'¿Por qué? — Porque…'},
{tag:'Trampa',q:'Estudio … viajar · … la mañana',a:'para viajar · por la mañana'},
{tag:'Trampa',q:'Rechazar una invitación',a:'Lo siento, <b>es que</b> tengo que trabajar.'},
{tag:'Trampa',q:'¿Por qué no?',a:T('= aceptar','= accepter')},
{tag:'Trampa',q:'el fin de semana / la semana',a:T('fin de semana es masculino','fin de semana est masculin')},
{tag:'Trampa',q:'marrón → plural',a:'marrones (sin tilde)'}
];
const Q=(q,o,a,e)=>({q,o,a,e});
const S=[
{name:'Repaso U4',desc:T('Familia, descripción, demostrativos, posesivos','Famille, description, démonstratifs, possessifs'),q:[
Q(T('El hermano de mi marido es mi…','Le frère de mon mari est mon…'),['suegro','cuñado','yerno','primo'],1,'cuñado.'),
Q('Ahora mismo mi padre … (leer).',['está leyendo','es leyendo','está leiendo','lee siempre'],0,'estar + leyendo.'),
Q('¿… gafas? (llevar, tú)',['Llevas','Tienes los','Eres','Estás'],0,'llevar gafas.'),
Q('… chaqueta que llevas tú es bonita.',['Esta','Esa','Aquella','Eso'],1,T('cerca de ti → esa.','près de toi → esa.')),
Q('Señora, ¿son … hijos?',['tus','sus','vuestros','suyos'],1,'usted → sus.'),
Q('Yo … (dar) clases de inglés.',['do','doy','dio','dé'],1,'dar → doy.')]},
{name:'Repaso U6',desc:T('Gustos, restaurante, cuadernillo','Goûts, restaurant, cahier'),q:[
Q('A Juan y a mí … las croquetas.',['nos encantan','les encantan','nos encanta','me encantan'],0,'nosotros + plural.'),
Q('— Me gusta el tenis. — (yo no)',['A mí tampoco.','A mí no.','A mí sí.','Yo no gusto.'],1,'a mí no.'),
Q('¿Qué … el gazpacho? (ingredientes)',['lleva','trae','pone','tiene que'],0,'llevar.'),
Q('Ensalada … aliñar',['con','sin','de','a'],1,'sin.'),
Q(T('Valoración negativa:','Appréciation négative :'),['sabe a gloria','está de muerte','no sabe a nada','es exquisito'],2,T('no sabe a nada = sin sabor.','sans goût.')),
Q(T('Consejo de negocios:','Conseil d’affaires :'),[T('no ir acompañado','ne pas venir accompagné'),T('pagar por separado delante del cliente','payer séparément devant le client'),T('elegir un bar ruidoso','choisir un bar bruyant'),T('hablar de temas delicados en voz alta','parler fort de sujets délicats')],0,T('Es una comida profesional.','Repas professionnel.'))]},
{name:'Repaso U7',desc:T('Planes, obligación, por/para','Projets, obligation, por/para'),q:[
Q('Mañana nosotros … visitar el museo.',['vamos a','vamos','van a','vais a'],0,'ir a.'),
Q('En clase … hablar español. (norma general)',['hay que','tengo','tienes','hay'],0,'hay que.'),
Q('¿Te … ir a la playa?',['apetece','apeteces','quieres','gustas'],0,'apetecer.'),
Q('Vamos a la montaña … ver los buitres.',['por','para','porque','de'],1,T('finalidad.','but.')),
Q('No puedo, … tengo que estudiar.',['es que','por qué','para','así'],0,'es que.'),
Q(T('Plan seguro con presente:','Projet sûr au présent :'),['El sábado ceno con Ana.','Ayer ceno con Ana.','Ceno siempre con Ana ayer.','Cenando con Ana.'],0,T('presente + marcador de futuro.','présent + marqueur du futur.'))]}
];
const FINAL=[
Q('A mi hermana … los pimientos de Padrón.',['le gusta','le gustan','les gustan','se gustan'],1,'le + gustan.'),
Q('Yo … (salir) a las ocho.',['salo','salgo','sale','salgio'],1,'salgo.'),
Q('… zapatos de allí son caros.',['Estos','Esos','Aquellos','Aquel'],2,'allí → aquellos.'),
Q('Mi suegra … viuda.',['es','tiene','lleva','hay'],0,T('estado civil: ser o estar (es / está viuda).','état civil : ser ou estar.')),
Q('— No me gustan las series. — (yo tampoco)',['A mí también.','A mí tampoco.','A mí sí.','Yo también.'],1,'tampoco.'),
Q('¿Nos … la cuenta, por favor?',['trae','lleva','pone','tomas'],0,'traer.'),
Q('El año que viene … estudiar en Lille (intención).',['pienso','pienso de','penso','pensar'],0,'pensar + inf.'),
Q('Los niños … (dormir) ahora.',['están dormiendo','están durmiendo','son durmiendo','duermen siempre'],1,'durmiendo.'),
Q('Hablo … teléfono con mi abuela.',['para','por','a','con'],1,T('medio.','moyen.')),
Q('Chicos, ¿dónde están … libros?',['vuestro','vuestros','su','tus'],1,'vuestros.'),
Q('Me gusta … el cine 😊😊',['mucho','muy','muchos','nada'],0,'mucho.'),
Q(T('Para la playa necesito…','Pour la plage il me faut…'),['un bañador y una toalla','una linterna y un impermeable','una tienda y botas','un abrigo de lana'],0,T('bañador + toalla.','maillot + serviette.')),
Q('Para aprobar … estudiar.',['hay que','tengo','hay','tiene'],0,'hay que.'),
Q('Lleva un jersey … lana.',['en','de','con','por'],1,'de.'),
Q(T('¿Qué frase es correcta?','Quelle phrase est correcte ?'),['Es importante de practicar.','Creo de que es fácil.','Es importante practicar.','Es importante a practicar.'],2,T('sin preposición.','sans préposition.')),
Q('Mi padre … (jugar) al pádel.',['juga','juega','jueja','jugá'],1,'juega.'),
Q('Amanda, Luis, ¿… cenar conmigo?',['quieren','queréis','quieres','quierís'],1,'queréis.'),
Q('¿… qué estudias español? — … trabajo en Chile.',['Por / Porque','Para / Para','Porque / Por qué','Por / Para'],0,'¿Por qué? Porque…'),
Q(T('«Está para chuparse los dedos» significa…','« Está para chuparse los dedos » signifie…'),[T('está delicioso','c’est délicieux'),T('está muy caliente','c’est brûlant'),T('está sucio','c’est sale'),T('hay que comer con las manos','il faut manger avec les doigts')],0,T('valoración positiva.','appréciation positive.')),
Q(T('Tapas en México:','Tapas au Mexique :'),['botanas','pinchos','raciones','tostas'],0,'botana.')
];
window.__SERIES=S.concat([{name:'QCM final',desc:T('Todo el semestre','Tout le semestre')+' · '+FINAL.length+' questions',q:FINAL}]);
window.__SERIES.forEach((s,si)=>s.q.forEach((q,j)=>{const T2=(j+si)%q.o.length;if(T2===q.a)return;const o=q.o.slice();[o[q.a],o[T2]]=[o[T2],o[q.a]];q.o=o;q.a=T2;}));
F.qcm=FINAL;
})();

;return window.FICHE;})();F.ess=ESS["espagnol-final"]||null;F.essMeta={"course": "LV1 (Langue) · Espagnol", "label": "Examen final", "title": "Examen blanco y repaso final"};F.nb=NB["espagnol-final"]||null;F.qcmSeries=window.__SERIES;F.mixName="Mélange aléatoire";return F;};
Object.assign(ESS,{"espagnol-4": {"idea": "<span class=\"L-es\" lang=\"es\">Hablar de la <b>familia</b>, <b>describir</b> a una persona (ser / tener / llevar), su <b>ropa</b>, decir lo que <b>está haciendo</b> (estar + gerundio) y señalar con <b>demostrativos</b> y <b>posesivos</b>.</span><span class=\"L-fr\" lang=\"fr\">Parler de la <b>famille</b>, <b>décrire</b> quelqu’un (ser / tener / llevar) et ses <b>vêtements</b>, dire ce qu’il <b>est en train de faire</b> (estar + gérondif), montrer avec les <b>démonstratifs</b> et les <b>possessifs</b>.</span>", "blocks": [{"t": "<span class=\"L-es\" lang=\"es\">Familia</span><span class=\"L-fr\" lang=\"fr\">Famille</span>", "k": "def", "items": [["suegro/a", "<span class=\"L-es\" lang=\"es\">padre/madre de tu pareja</span><span class=\"L-fr\" lang=\"fr\">beau-père / belle-mère</span>"], ["yerno / nuera", "<span class=\"L-es\" lang=\"es\">marido de tu hija / mujer de tu hijo</span><span class=\"L-fr\" lang=\"fr\">gendre / bru</span>"], ["cuñado/a", "<span class=\"L-es\" lang=\"es\">hermano/a de tu pareja</span><span class=\"L-fr\" lang=\"fr\">beau-frère / belle-sœur</span>"], ["padrastro / madrastra", "<span class=\"L-es\" lang=\"es\">nueva pareja de tu padre/madre</span><span class=\"L-fr\" lang=\"fr\">beau-parent</span>"], ["sobrino · nieto · primo", "neveu · petit-fils · cousin"], ["viudo · soltero · divorciado", "veuf · célibataire · divorcé"]]}, {"t": "<span class=\"L-es\" lang=\"es\">Describir</span><span class=\"L-fr\" lang=\"fr\">Décrire</span>", "k": "tab", "head": ["<span class=\"L-es\" lang=\"es\">Verbo</span><span class=\"L-fr\" lang=\"fr\">Verbe</span>", "<span class=\"L-es\" lang=\"es\">Uso</span><span class=\"L-fr\" lang=\"fr\">Emploi</span>"], "rows": [["ser", "<span class=\"L-es\" lang=\"es\">alto, moreno, simpático, tímido</span><span class=\"L-fr\" lang=\"fr\">silhouette, caractère</span>"], ["tener", "<span class=\"L-es\" lang=\"es\">los ojos azules, el pelo rizado, 22 años</span><span class=\"L-fr\" lang=\"fr\">yeux, cheveux, âge</span>"], ["llevar", "<span class=\"L-es\" lang=\"es\">una falda, gafas, un traje</span><span class=\"L-fr\" lang=\"fr\">vêtements, accessoires</span>"], ["estar", "<span class=\"L-es\" lang=\"es\">contento, casado con…</span><span class=\"L-fr\" lang=\"fr\">état, état civil</span>"]]}, {"t": "Estar + gerundio", "k": "list", "items": ["‑ar → ‑ando · ‑er/‑ir → ‑iendo", "durmiendo · pidiendo · vistiendo · diciendo · leyendo · oyendo · yendo", "<span class=\"L-es\" lang=\"es\">estoy cocinando = acción en curso</span><span class=\"L-fr\" lang=\"fr\">= être en train de</span>"]}, {"t": "<span class=\"L-es\" lang=\"es\">Demostrativos</span><span class=\"L-fr\" lang=\"fr\">Démonstratifs</span>", "k": "tab", "head": ["", "m.", "f.", "pl."], "rows": [["aquí", "este", "esta", "estos / estas"], ["ahí", "ese", "esa", "esos / esas"], ["allí", "aquel", "aquella", "aquellos / aquellas"]]}, {"t": "<span class=\"L-es\" lang=\"es\">Posesivos</span><span class=\"L-fr\" lang=\"fr\">Possessifs</span>", "k": "list", "items": ["mi(s) · tu(s) · su(s)", "nuestro/a(s) · vuestro/a(s) · su(s)", "<span class=\"L-es\" lang=\"es\">concuerda con la cosa poseída: <i>nuestros libros</i></span><span class=\"L-fr\" lang=\"fr\">accord avec la chose possédée</span>"]}, {"t": "<span class=\"L-es\" lang=\"es\">Presente irregular</span><span class=\"L-fr\" lang=\"fr\">Présent irrégulier</span>", "k": "list", "items": ["e→ie: quiero · o→ue: puedo, juego · e→i: pido", "hago, pongo, salgo, traigo, tengo, vengo, digo, conozco, sé, doy, veo", "soy · estoy · voy · oigo · construyo", "<span class=\"L-es\" lang=\"es\">nosotros / vosotros no diptongan</span><span class=\"L-fr\" lang=\"fr\">nosotros / vosotros ne diphtonguent pas</span>"]}, {"t": "<span class=\"L-es\" lang=\"es\">Trampas</span><span class=\"L-fr\" lang=\"fr\">Pièges</span>", "k": "trap", "items": ["<span class=\"L-es\" lang=\"es\"><s>es los ojos azules</s> → tiene los ojos azules</span><span class=\"L-fr\" lang=\"fr\"><s>es los ojos azules</s> → tiene</span>", "<span class=\"L-es\" lang=\"es\"><s>esto pantalón</s> → este pantalón</span><span class=\"L-fr\" lang=\"fr\"><s>esto pantalón</s> → este</span>", "<span class=\"L-es\" lang=\"es\"><s>está casado a</s> → está casado con</span><span class=\"L-fr\" lang=\"fr\">casado <b>con</b></span>", "<span class=\"L-es\" lang=\"es\">los padres = padre + madre; los parientes = la familia</span><span class=\"L-fr\" lang=\"fr\">los parientes = la famille</span>"]}]}, "espagnol-6": {"idea": "<span class=\"L-es\" lang=\"es\">Expresar <b>gustos e intereses</b> (gustar, encantar, interesar), graduarlos (mucho, bastante, poco, nada), <b>reaccionar</b> (también, tampoco, sí, no) y <b>desenvolverse en un restaurante</b>, de tapas o en una <b>comida de negocios</b>.</span><span class=\"L-fr\" lang=\"fr\">Exprimer <b>goûts et intérêts</b> (gustar, encantar, interesar), les graduer, <b>réagir</b> (también, tampoco, sí, no) et <b>se débrouiller au restaurant</b>, aux tapas ou lors d’un <b>repas d’affaires</b>.</span>", "blocks": [{"t": "Gustar", "k": "flow", "items": ["(a mí) me · te · le · nos · os · les", "gusta + inf. / sing.", "gustan + plural"]}, {"t": "<span class=\"L-es\" lang=\"es\">Escala</span><span class=\"L-fr\" lang=\"fr\">Échelle</span>", "k": "list", "items": ["me encanta > me gusta mucho > bastante > poco > no me gusta nada", "<span class=\"L-es\" lang=\"es\"><s>me encanta mucho</s></span><span class=\"L-fr\" lang=\"fr\">jamais <s>me encanta mucho</s></span>"]}, {"t": "<span class=\"L-es\" lang=\"es\">Reaccionar</span><span class=\"L-fr\" lang=\"fr\">Réagir</span>", "k": "tab", "head": ["", "<span class=\"L-es\" lang=\"es\">igual</span><span class=\"L-fr\" lang=\"fr\">pareil</span>", "<span class=\"L-es\" lang=\"es\">diferente</span><span class=\"L-fr\" lang=\"fr\">différent</span>"], "rows": [["Me gusta…", "A mí también", "A mí no"], ["No me gusta…", "A mí tampoco", "A mí sí"]]}, {"t": "<span class=\"L-es\" lang=\"es\">Restaurante</span><span class=\"L-fr\" lang=\"fr\">Restaurant</span>", "k": "list", "items": ["¿Qué va(n) a tomar? · De primero / de segundo / de postre / de beber", "¿Qué lleva…? · ¿Con qué va…? · ¿De qué es…?", "¿Me/Nos trae la cuenta, por favor?", "llevar (contener, para llevar) · traer (hacia mí) · poner (servir)"]}, {"t": "<span class=\"L-es\" lang=\"es\">Preposiciones</span><span class=\"L-fr\" lang=\"fr\">Prépositions</span>", "k": "def", "items": [["de", "<span class=\"L-es\" lang=\"es\">sabor/origen: helado de chocolate</span><span class=\"L-fr\" lang=\"fr\">parfum</span>"], ["a", "<span class=\"L-es\" lang=\"es\">preparación: a la plancha</span><span class=\"L-fr\" lang=\"fr\">cuisson</span>"], ["con / sin", "<span class=\"L-es\" lang=\"es\">con patatas / sin cebolla</span><span class=\"L-fr\" lang=\"fr\">avec / sans</span>"], ["por", "<span class=\"L-es\" lang=\"es\">cambio: patatas por verduras</span><span class=\"L-fr\" lang=\"fr\">échange</span>"]]}, {"t": "<span class=\"L-es\" lang=\"es\">Platos y preparaciones</span><span class=\"L-fr\" lang=\"fr\">Plats et préparations</span>", "k": "list", "items": ["flan casero · tarta de chocolate · agua con/sin gas · tortilla de patatas · sándwich mixto", "a la plancha · al horno · asado · frito · rebozado · poco hecho / al punto / muy hecho", "tapa · ración · pincho (País Vasco) · botana (México)"]}, {"t": "<span class=\"L-es\" lang=\"es\">Comida de negocios</span><span class=\"L-fr\" lang=\"fr\">Repas d’affaires</span>", "k": "list", "items": ["<span class=\"L-es\" lang=\"es\">conocer a los invitados · salón privado · pago pactado · no ir acompañado · nada de discusiones</span><span class=\"L-fr\" lang=\"fr\">connaître ses invités · salon privé · addition réglée · pas d’accompagnant · pas de dispute</span>"]}, {"t": "<span class=\"L-es\" lang=\"es\">Trampas</span><span class=\"L-fr\" lang=\"fr\">Pièges</span>", "k": "trap", "items": ["<span class=\"L-es\" lang=\"es\"><s>A Marta se encantan</s> → le encantan</span><span class=\"L-fr\" lang=\"fr\"><s>se</s> → le</span>", "<span class=\"L-es\" lang=\"es\"><s>A mí gusta</s> → a mí me gusta</span><span class=\"L-fr\" lang=\"fr\">pronom obligatoire</span>", "<span class=\"L-es\" lang=\"es\">Me gusta bailar y cantar (singular)</span><span class=\"L-fr\" lang=\"fr\">infinitifs → singulier</span>", "<span class=\"L-es\" lang=\"es\">interesar es regular: me interesa</span><span class=\"L-fr\" lang=\"fr\">interesar régulier</span>"]}]}, "espagnol-7": {"idea": "<span class=\"L-es\" lang=\"es\">Hablar de <b>planes</b> (ir a, pensar, querer + inf.), de <b>obligaciones</b> (tener que, hay que, necesitar), <b>proponer, aceptar y rechazar</b>, <b>aconsejar y opinar</b>, y expresar <b>causa y finalidad</b> (por / para).</span><span class=\"L-fr\" lang=\"fr\">Parler de <b>projets</b> (ir a, pensar, querer + inf.), d’<b>obligations</b> (tener que, hay que, necesitar), <b>proposer, accepter, refuser</b>, <b>conseiller et donner son avis</b>, exprimer <b>cause et but</b> (por / para).</span>", "blocks": [{"t": "<span class=\"L-es\" lang=\"es\">Perífrasis</span><span class=\"L-fr\" lang=\"fr\">Périphrases</span>", "k": "def", "items": [["ir a + inf.", "<span class=\"L-es\" lang=\"es\">plan / inminente</span><span class=\"L-fr\" lang=\"fr\">projet / imminent</span>"], ["pensar + inf.", "intención"], ["querer + inf.", "<span class=\"L-es\" lang=\"es\">deseo</span><span class=\"L-fr\" lang=\"fr\">désir</span>"], ["tener que + inf.", "<span class=\"L-es\" lang=\"es\">obligación personal</span><span class=\"L-fr\" lang=\"fr\">obligation perso.</span>"], ["hay que + inf.", "<span class=\"L-es\" lang=\"es\">obligación general</span><span class=\"L-fr\" lang=\"fr\">il faut</span>"], ["necesitar + inf.", "<span class=\"L-es\" lang=\"es\">necesidad</span><span class=\"L-fr\" lang=\"fr\">besoin</span>"]]}, {"t": "<span class=\"L-es\" lang=\"es\">Futuro</span><span class=\"L-fr\" lang=\"fr\">Futur</span>", "k": "list", "items": ["esta tarde · mañana · este fin de semana · la semana que viene · el próximo año · en verano", "<span class=\"L-es\" lang=\"es\">presente para un plan seguro: el domingo como con mis padres</span><span class=\"L-fr\" lang=\"fr\">présent pour un projet sûr</span>"]}, {"t": "<span class=\"L-es\" lang=\"es\">Planes</span><span class=\"L-fr\" lang=\"fr\">Projets</span>", "k": "tab", "head": ["<span class=\"L-es\" lang=\"es\">Función</span><span class=\"L-fr\" lang=\"fr\">Fonction</span>", "<span class=\"L-es\" lang=\"es\">Expresión</span><span class=\"L-fr\" lang=\"fr\">Expression</span>"], "rows": [["<span class=\"L-es\" lang=\"es\">Preguntar</span><span class=\"L-fr\" lang=\"fr\">Demander</span>", "¿Vas a…? · ¿Haces algo mañana?"], ["<span class=\"L-es\" lang=\"es\">Proponer</span><span class=\"L-fr\" lang=\"fr\">Proposer</span>", "¿Quieres…? · ¿Te apetece…?"], ["<span class=\"L-es\" lang=\"es\">Aceptar</span><span class=\"L-fr\" lang=\"fr\">Accepter</span>", "Vale · De acuerdo · ¿Por qué no?"], ["<span class=\"L-es\" lang=\"es\">Rechazar</span><span class=\"L-fr\" lang=\"fr\">Refuser</span>", "Lo siento, es que…"]]}, {"t": "<span class=\"L-es\" lang=\"es\">Opinar y aconsejar</span><span class=\"L-fr\" lang=\"fr\">Avis et conseils</span>", "k": "list", "items": ["(Yo) creo que… · Para mí…", "Es muy importante / útil / difícil + inf.", "Hay que… · Tienes que… · Puedes…"]}, {"t": "Por / para", "k": "tab", "head": ["por", "para"], "rows": [["<span class=\"L-es\" lang=\"es\">causa</span><span class=\"L-fr\" lang=\"fr\">cause</span>", "<span class=\"L-es\" lang=\"es\">finalidad</span><span class=\"L-fr\" lang=\"fr\">but</span>"], ["por la mañana", "para mañana (plazo)"], ["por aquí (aprox.)", "para Madrid (destino)"], ["por teléfono · por 20 €", "para ti · para mí (opinión)"]]}, {"t": "<span class=\"L-es\" lang=\"es\">Excursión</span><span class=\"L-fr\" lang=\"fr\">Excursion</span>", "k": "list", "items": ["gorra · botas · sombrero · chanclas · gafas de sol · bañador · crema solar · linterna · toalla · tienda de campaña · prismáticos · impermeable · cámara de fotos"]}, {"t": "<span class=\"L-es\" lang=\"es\">Trampas</span><span class=\"L-fr\" lang=\"fr\">Pièges</span>", "k": "trap", "items": ["<span class=\"L-es\" lang=\"es\"><s>yo hay que</s> → tengo que</span><span class=\"L-fr\" lang=\"fr\">hay que sans sujet</span>", "<span class=\"L-es\" lang=\"es\"><s>voy comer</s> → voy a comer</span><span class=\"L-fr\" lang=\"fr\">le « a »</span>", "<span class=\"L-es\" lang=\"es\"><s>es importante de</s> → es importante + inf.</span><span class=\"L-fr\" lang=\"fr\">sans « de »</span>", "<span class=\"L-es\" lang=\"es\">¿Por qué? (pregunta) ≠ porque (respuesta)</span><span class=\"L-fr\" lang=\"fr\">¿Por qué? ≠ porque</span>"]}]}, "espagnol-final": {"idea": "<span class=\"L-es\" lang=\"es\">Examen final: <b>35 %</b>, <b>1 h 30</b>, <b>gramática + vocabulario + comprensión lectora</b> sobre las unidades 4, 6 y 7, el presente y los cuadernillos.</span><span class=\"L-fr\" lang=\"fr\">Examen final : <b>35 %</b>, <b>1 h 30</b>, <b>grammaire + vocabulaire + compréhension écrite</b> sur les unités 4, 6 et 7, le présent et les cahiers.</span>", "blocks": [{"t": "<span class=\"L-es\" lang=\"es\">Lo que entra</span><span class=\"L-fr\" lang=\"fr\">Ce qui tombe</span>", "k": "list", "items": ["<span class=\"L-es\" lang=\"es\">Presente regular e irregular</span><span class=\"L-fr\" lang=\"fr\">Présent régulier et irrégulier</span>", "U4: demostrativos, posesivos, estar + gerundio, tener / llevar, familia, ropa", "U6: gustar / encantar / interesar, mucho / poco…, también / tampoco, restaurante, tapas, comida de negocios, llevar / traer / poner, preposiciones", "U7: ir a, tener que, hay que, querer, pensar, necesitar, marcadores de futuro, proponer / aceptar / rechazar, opinar, por / para, excursiones"]}, {"t": "<span class=\"L-es\" lang=\"es\">Método</span><span class=\"L-fr\" lang=\"fr\">Méthode</span>", "k": "flow", "items": ["<span class=\"L-es\" lang=\"es\">Leer las preguntas</span><span class=\"L-fr\" lang=\"fr\">Lire les questions</span>", "<span class=\"L-es\" lang=\"es\">Comprensión (25 min)</span><span class=\"L-fr\" lang=\"fr\">Compréhension (25 min)</span>", "<span class=\"L-es\" lang=\"es\">Gramática y léxico</span><span class=\"L-fr\" lang=\"fr\">Grammaire et lexique</span>", "<span class=\"L-es\" lang=\"es\">Relectura: tildes y concordancias</span><span class=\"L-fr\" lang=\"fr\">Relecture : accents et accords</span>"]}, {"t": "<span class=\"L-es\" lang=\"es\">Tus errores típicos</span><span class=\"L-fr\" lang=\"fr\">Tes erreurs typiques</span>", "k": "trap", "items": ["<s>A Marta se encantan</s> → le encantan", "<s>¿Quieren?</s> (vosotros) → ¿Queréis?", "<s>yo hay que</s> → tengo que", "<s>es marido con</s> → está casado con", "«¿Por qué no?» = <span class=\"L-es\" lang=\"es\">aceptar</span><span class=\"L-fr\" lang=\"fr\">accepter</span>", "<s>la fin de semana</s> → el fin de semana"]}]}});
