/* English for Business S1 (cours efb) : fabriques des chapitres, fiches « l’essentiel », séries d’examen blanc.
   Généré par build.py à partir des sources (un fichier par module). Chargé après le script principal de index.html. */
/* English for Business S1 : outils partagés (exercices à trous, lecteur de nombres, quiz de style de leadership, échelle de grit, rédaction).
   Les fabriques CH["efb-…"] sont plus bas dans ce fichier. */
(function(){
const css=document.createElement('style');
css.textContent=`
.efb-gap .gset{margin:0 0 34px}
.efb-gap .gbank{display:flex;flex-wrap:wrap;gap:6px;margin:0 0 12px}
.efb-gap .gbank .chip{font-size:12.5px}
.efb-gap ol.glist{margin:0;padding-left:26px;display:grid;gap:10px;font-size:15px;line-height:1.9}
.efb-gap ol.glist.prose-gap{list-style:none;padding-left:0}
.efb-gap input.gi{font:inherit;font-size:14.5px;color:var(--ink);background:var(--paper);border:0;border-bottom:2px solid var(--line);border-radius:4px 4px 0 0;padding:1px 6px;min-width:4ch;max-width:100%;outline:none}
.efb-gap input.gi:focus{border-bottom-color:var(--accent);background:var(--accent-soft)}
.efb-gap input.gi.ok{border-bottom-color:var(--ok);background:color-mix(in srgb,var(--ok) 14%,transparent)}
.efb-gap input.gi.ko{border-bottom-color:var(--bad);background:color-mix(in srgb,var(--bad) 12%,transparent)}
.efb-gap .gw{display:none;font-size:13px;color:var(--muted);line-height:1.5;margin-top:2px}
.efb-gap .gw b{color:var(--ok)}
.efb-gap .shown .gw{display:block}
.efb-gap .gbar{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-top:14px}
.efb-gap .gscore{font-weight:600;color:var(--accent)}
.efb-num .row{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin:0 0 14px}
.efb-num input{font:inherit;font-size:20px;color:var(--ink);background:var(--paper);border:1px solid var(--line);border-radius:10px;padding:8px 12px;width:min(100%,320px)}
.efb-num .out{display:grid;gap:8px;margin:12px 0 0}
.efb-num .out div{background:var(--paper);border:1px solid var(--line);border-radius:10px;padding:10px 14px;font-size:15.5px}
.efb-num .out small{display:block;font-family:var(--f-mono);font-size:11.5px;color:var(--accent);letter-spacing:.05em;text-transform:uppercase;margin-bottom:2px}
.efb-num .hid{filter:blur(6px);cursor:pointer;user-select:none}
.efb-q .qi{background:var(--paper);border:1px solid var(--line);border-radius:12px;padding:12px 14px;margin:0 0 10px}
.efb-q .qi p{margin:0 0 8px;font-weight:600}
.efb-q label{display:flex;gap:8px;align-items:flex-start;padding:4px 0;font-size:14.5px;cursor:pointer}
.efb-q label input{margin-top:4px}
.efb-q .res{border:2px solid var(--accent);border-radius:12px;padding:14px 16px;margin:14px 0;background:var(--accent-soft)}
.efb-w .task{border:1px solid var(--line);border-radius:12px;padding:14px 16px;margin:0 0 26px;background:var(--surface)}
.efb-w .task h3{margin:0 0 6px;font-family:var(--f-display);font-size:21px}
.efb-w textarea{font:inherit;font-size:15px;line-height:1.6;color:var(--ink);background:var(--paper);border:1px solid var(--line);border-radius:10px;padding:10px 12px;width:100%;min-height:260px;box-sizing:border-box;resize:vertical}
.efb-w .wc{font-family:var(--f-mono);font-size:12.5px;color:var(--muted);margin:4px 0 10px}
.efb-w .ck{list-style:none;padding:0;margin:8px 0;display:grid;gap:4px;font-size:14px}
.efb-w .ck label{display:flex;gap:8px;align-items:flex-start;cursor:pointer}
.efb-w .model{white-space:normal}
.efb-w .model p{margin:0 0 8px}
.efb-bars{display:grid;gap:8px}
.efb-bars div{display:grid;grid-template-columns:120px minmax(0,1fr);gap:10px;align-items:center;font-size:14px}
.efb-bars i{display:block;height:24px;border-radius:6px;background:var(--accent);color:var(--accent-ink);font-style:normal;font-weight:600;font-size:13px;line-height:24px;padding-left:8px;box-sizing:border-box}
.efb-trend{display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:10px}
.efb-trend>div{border:1px solid var(--line);border-radius:10px;padding:10px 12px;background:var(--paper);font-size:14px}
.efb-trend svg{display:block;width:100%;height:46px;margin:0 0 6px}
.efb-trend svg path{fill:none;stroke:var(--accent);stroke-width:3;stroke-linecap:round;stroke-linejoin:round}
.efb-trend b{display:block;margin-bottom:2px}
.efb-tl{display:grid;gap:10px}
.efb-tl .ln{position:relative;height:40px;border-bottom:2px solid var(--ink);margin:0 10px}
.efb-tl .ln span{position:absolute;bottom:-9px;width:16px;height:16px;border-radius:50%;background:var(--accent);transform:translateX(-50%)}
.efb-tl .ln span.now{background:var(--ink)}
.efb-tl .ln em{position:absolute;bottom:14px;transform:translateX(-50%);font-style:normal;font-size:12px;color:var(--muted);white-space:nowrap}
.efb-tl .ln i{position:absolute;bottom:-5px;height:8px;border-radius:4px;background:var(--accent);opacity:.55}
.efb-pron td:nth-child(2){font-family:var(--f-mono);font-size:13px}
.efb-pron td:nth-child(3) b{color:var(--accent)}
`;
document.head.appendChild(css);
const E=window.EFB={};
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const norm=s=>String(s).toLowerCase().replace(/[’‘`]/g,"'").replace(/[“”]/g,'"').replace(/\s+/g,' ').replace(/^[\s.,;:!?]+|[\s.,;:!?]+$/g,'').trim();
E.norm=norm;
/* Tableau de prononciation : [mot, API, syllabe accentuée (avec la syllabe forte en MAJUSCULES), exemple] */
E.PRON=rows=>'<div class="tbl efb-pron"><table><thead><tr><th>Word</th><th>IPA</th><th>Stress</th><th>Example</th></tr></thead><tbody>'+rows.map(r=>'<tr><td><b>'+r[0]+'</b></td><td>'+r[1]+'</td><td>'+r[2].replace(/([A-Z]{2,})/g,'<b>$1</b>')+'</td><td><i>'+r[3]+'</i></td></tr>').join('')+'</tbody></table></div>';
/* Exercices à trous. sets = [{title, intro?, bank?:[…], prose?:bool, items:[{s:'texte avec ___', a:['rép1|alt', 'rép2'], w?:'explication'}]}] */
E.GAP=(sets,label,id)=>({id:id||'gap',label:label||'Gap-fill exercises',render(p,u){
  const KEY='efb-gap-'+(id||'gap')+'-'+location.hash;
  let saved={};try{saved=JSON.parse(localStorage.getItem(KEY)||'{}')||{}}catch(e){}
  const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(saved))}catch(e){}};
  const fill=(it,si,ii)=>{let k=0;const parts=it.s.split('___');let h='';
    parts.forEach((t,j)=>{h+=t;if(j<parts.length-1){const ans=(it.a[k]||'').split('|');const w=Math.max(5,Math.min(28,Math.max(...ans.map(a=>a.length))+2));const key=si+'-'+ii+'-'+k;
      h+='<input class="gi" data-k="'+key+'" data-a="'+esc(it.a[k]||'')+'" style="width:'+w+'ch" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="blank '+(k+1)+'" value="'+esc(saved[key]||'')+'">';k++}});
    return h+'<div class="gw"><b>'+it.a.map(a=>a.split('|')[0]).join(' · ')+'</b>'+(it.w?' — '+it.w:'')+'</div>'};
  p.innerHTML='<div class="efb-gap" style="max-width:900px"><div class="box plus"><b class="t">How it works</b>Type your answer in each blank, then <b>Check</b>. Alternatives accepted by the course are accepted here; capital letters and final punctuation do not matter. Your answers are kept on this device.</div>'+
   sets.map((s,si)=>'<div class="gset" data-s="'+si+'"><h3 class="ex-h">'+s.title+'</h3>'+(s.intro?'<p class="hint">'+s.intro+'</p>':'')+
    (s.bank?'<p class="gbank">'+s.bank.map(b=>'<span class="chip">'+b+'</span>').join('')+'</p>':'')+
    '<ol class="glist'+(s.prose?' prose-gap':'')+'">'+s.items.map((it,ii)=>'<li>'+fill(it,si,ii)+'</li>').join('')+'</ol>'+
    '<div class="gbar"><button class="btn gchk" type="button">Check</button><button class="btn gshow" type="button">Show answers</button><button class="btn grst" type="button">Reset</button><span class="gscore"></span></div></div>').join('')+'</div>';
  p.querySelectorAll('input.gi').forEach(i=>i.addEventListener('input',()=>{saved[i.dataset.k]=i.value;save();i.classList.remove('ok','ko')}));
  p.querySelectorAll('.gset').forEach(g=>{
    const ins=[...g.querySelectorAll('input.gi')],sc=g.querySelector('.gscore');
    g.querySelector('.gchk').onclick=()=>{let ok=0;ins.forEach(i=>{const good=i.dataset.a.split('|').some(a=>norm(a)===norm(i.value));i.classList.toggle('ok',good);i.classList.toggle('ko',!good);if(good)ok++});
      g.querySelectorAll('li').forEach(li=>{const all=[...li.querySelectorAll('input.gi')];if(all.some(i=>i.classList.contains('ko')))li.classList.add('shown')});
      sc.textContent=ok+' / '+ins.length};
    g.querySelector('.gshow').onclick=()=>g.querySelectorAll('li').forEach(li=>li.classList.toggle('shown'));
    g.querySelector('.grst').onclick=()=>{ins.forEach(i=>{i.value='';i.classList.remove('ok','ko');delete saved[i.dataset.k]});save();sc.textContent='';g.querySelectorAll('li').forEach(li=>li.classList.remove('shown'))};
  });
}});
/* ---------- Lire les nombres à voix haute (anglais britannique / américain) ---------- */
const ONES=['zero','one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve','thirteen','fourteen','fifteen','sixteen','seventeen','eighteen','nineteen'];
const TENS=['','','twenty','thirty','forty','fifty','sixty','seventy','eighty','ninety'];
const two=n=>n<20?ONES[n]:TENS[Math.floor(n/10)]+(n%10?'-'+ONES[n%10]:'');
const three=(n,uk)=>{const h=Math.floor(n/100),r=n%100;return (h?ONES[h]+' hundred':'')+(h&&r?(uk?' and ':' '):'')+(r||!h?two(r):'')};
function int(n,uk){if(n===0)return 'zero';const sc=[[1e12,'trillion'],[1e9,'billion'],[1e6,'million'],[1e3,'thousand']];const out=[];
  for(const [v,w] of sc){if(n>=v){out.push(three(Math.floor(n/v),uk)+' '+w);n%=v}}
  if(n){if(out.length&&n<100&&uk)return out.join(', ')+' and '+three(n,uk);out.push(three(n,uk))}
  return out.join(', ')}
E.int=int;
const digits=s=>s.split('').map(d=>ONES[+d]).join(' ');
function year(n,uk){if(n<1000||n>2099)return null;
  if(n>=2000&&n<2010)return 'two thousand'+(n%10?(uk?' and ':' ')+ONES[n%10]:'');
  const a=Math.floor(n/100),b=n%100;if(b===0)return two(a)+' hundred';
  return two(a)+' '+(b<10?'oh '+ONES[b]:two(b))}
E.say=function(raw){
  let s=String(raw).trim();const res=[];if(!s)return res;
  const cur={'£':['pound','pounds','penny','pence'],'$':['dollar','dollars','cent','cents'],'€':['euro','euros','cent','cents']};
  let c=null;const m=s.match(/^([£$€])\s*(.*)$/)||s.match(/^(.*?)\s*([£$€])$/);
  if(m){if('£$€'.includes(m[1])){c=m[1];s=m[2]}else{c=m[2];s=m[1]}}
  const pct=/%$/.test(s);if(pct)s=s.slice(0,-1).trim();
  if(!/^\d{1,3}(,\d{3})*(\.\d+)?$|^\d+(\.\d+)?$/.test(s))return [{k:'Not recognised',v:'Type a number such as 454,137 · 6.982 · 0.0529% · $1,905.50 · £8,794.32 · 1995.'}];
  const [ip,dp]=s.replace(/,/g,'').split('.');const n=parseInt(ip,10);
  if(n>=1e15)return [{k:'Too big',v:'Try a number below one thousand trillion.'}];
  ['uk','us'].forEach(v=>{const uk=v==='uk';let t;
    if(c){const C=cur[c];t=int(n,uk)+' '+(n===1?C[0]:C[1]);
      if(dp){const cents=parseInt((dp+'0').slice(0,2),10);if(cents)t+=' (and) '+two(cents)+' ('+(cents===1?C[2]:C[3])+')'}}
    else{t=int(n,uk)+(dp?' point '+digits(dp):'')+(pct?(uk?' per cent':' percent'):'')}
    res.push({k:uk?'British English':'American English',v:t})});
  if(!c&&!dp&&!pct&&!/,/.test(s)){const y1=year(n,true),y2=year(n,false);if(y1){res.push({k:'As a year (UK)',v:y1});if(y2!==y1)res.push({k:'As a year (US)',v:y2})}}
  return res};
E.NUMTAB=(label)=>({id:'num',label:label||'Say the number',render(p){
  const GAME=['454,137','7,235,914','6.982','0.0529%','$1,905.50','£8,794.32','1513','1,999','3,560','598,347','2,300,402','£9.99','$25.50','€2.80','1995','1266','2001','2007','2025','153,699','1,234,567,890','9,987,543,210','30.5%','£2.50','1,245','6.238'];
  p.innerHTML='<div class="efb-num" style="max-width:820px"><p>Type a number, a price or a year and see how to say it. Or press <b>Game</b> to get a number from the class game, say it aloud, then tap the blurred answer to check.</p>'+
   '<div class="row"><input id="nIn" inputmode="decimal" value="£153,699" aria-label="number"><button class="btn" id="nGo" type="button">Say it</button><button class="btn" id="nGame" type="button">Game</button></div><div class="out" id="nOut"></div>'+
   '<div class="box retenir" style="margin-top:18px"><b class="t">Rules from the course</b><ul><li>UK English adds <b>and</b> after hundred (three thousand, five hundred <b>and</b> sixty); US English usually does not.</li><li>Comma = thousands separator; point = decimals, read digit by digit (6.238 = six <b>point</b> two three eight).</li><li><b>10 million, 2 billion</b> (no -s) but <b>2 million dollars</b>, <b>170 pounds</b> (the currency takes -s).</li><li>Prices: the currency replaces the decimal point: £9.99 = nine pounds (and) ninety-nine (pence).</li><li>A number before a noun is singular: a <b>fifty-minute</b> lesson, a <b>twenty-pound</b> discount.</li></ul></div></div>';
  const inp=p.querySelector('#nIn'),out=p.querySelector('#nOut');
  const run=(hide)=>{out.innerHTML=E.say(inp.value).map(r=>'<div><small>'+r.k+'</small><span class="'+(hide?'hid':'')+'">'+r.v+'</span></div>').join('');
    out.querySelectorAll('.hid').forEach(x=>x.onclick=()=>x.classList.remove('hid'))};
  p.querySelector('#nGo').onclick=()=>run(false);inp.addEventListener('keydown',e=>{if(e.key==='Enter')run(false)});
  p.querySelector('#nGame').onclick=()=>{inp.value=GAME[Math.floor(Math.random()*GAME.length)];run(true)};
  run(false);
}});
/* ---------- Questionnaires à score (leadership, grit) ---------- */
E.SCORE=(cfg)=>({id:cfg.id,label:cfg.label,render(p){
  const KEY='efb-score-'+cfg.id;let st={};try{st=JSON.parse(localStorage.getItem(KEY)||'{}')||{}}catch(e){}
  p.innerHTML='<div class="efb-q" style="max-width:820px">'+cfg.intro+cfg.q.map((q,i)=>'<div class="qi"><p>'+(i+1)+'. '+q.t+'</p>'+q.o.map((o,k)=>'<label><input type="radio" name="'+cfg.id+i+'" value="'+k+'"'+(st[i]===k?' checked':'')+'><span>'+o+'</span></label>').join('')+'</div>').join('')+
   '<div class="res" id="'+cfg.id+'R"></div><button class="btn" type="button" id="'+cfg.id+'X">Reset</button></div>';
  const R=p.querySelector('#'+cfg.id+'R');
  const upd=()=>{const n=Object.keys(st).length;R.innerHTML=n<cfg.q.length?'<b>'+n+' / '+cfg.q.length+'</b> answered. Answer every question to see your result.':cfg.result(st)};
  p.querySelectorAll('input[type=radio]').forEach(r=>r.onchange=()=>{st[+r.name.slice(cfg.id.length)]=+r.value;try{localStorage.setItem(KEY,JSON.stringify(st))}catch(e){}upd()});
  p.querySelector('#'+cfg.id+'X').onclick=()=>{st={};try{localStorage.removeItem(KEY)}catch(e){}p.querySelectorAll('input[type=radio]').forEach(r=>r.checked=false);upd()};
  upd();
}});
/* ---------- Rédaction (examen blanc, partie 3) ---------- */
E.WRITE=(tasks,label)=>({id:'write',label:label||'Writing practice',render(p){
  const KEY='efb-write-';
  p.innerHTML='<div class="efb-w" style="max-width:900px">'+tasks.map((t,i)=>'<div class="task"><span class="chip">'+t.tag+'</span><h3>'+t.title+'</h3>'+t.prompt+
   '<textarea data-i="'+i+'" placeholder="Write your answer here (saved on this device)…"></textarea><div class="wc">0 words</div>'+
   '<p style="margin:6px 0 0"><b>Before you hand in, check:</b></p><ul class="ck">'+t.check.map(c=>'<li><label><input type="checkbox"><span>'+c+'</span></label></li>').join('')+'</ul>'+
   SOL('Model answer',''+'<div class="model">'+t.model+'</div>')+(t.notes?SOL('Why it works',t.notes):'')+'</div>').join('')+'</div>';
  p.querySelectorAll('textarea').forEach(ta=>{const wc=ta.nextElementSibling;const k=KEY+ta.dataset.i;try{ta.value=localStorage.getItem(k)||''}catch(e){}
    const cnt=()=>{const n=(ta.value.trim().match(/\S+/g)||[]).length;wc.textContent=n+' word'+(n===1?'':'s')};cnt();
    ta.addEventListener('input',()=>{cnt();try{localStorage.setItem(k,ta.value)}catch(e){}})});
}});
/* Petits blocs de mise en page */
E.TL=(rows)=>'<div class="efb-tl">'+rows.map(r=>'<div><div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap"><b>'+r.t+'</b><span class="chip" style="width:auto">'+r.f+'</span></div><div class="ln">'+(r.bar?'<i style="left:'+r.bar[0]+'%;width:'+(r.bar[1]-r.bar[0])+'%"></i>':'')+r.pts.map(x=>'<span class="'+(x.now?'now':'')+'" style="left:'+x.x+'%"></span><em style="left:'+x.x+'%">'+x.l+'</em>').join('')+'</div><small style="color:var(--muted)">'+r.ex+'</small></div>').join('')+'</div>';
E.TREND=(items)=>'<div class="efb-trend">'+items.map(x=>'<div><svg viewBox="0 0 100 46" preserveAspectRatio="none" aria-hidden="true"><path d="'+x.d+'"/></svg><b>'+x.t+'</b>'+x.w+'</div>').join('')+'</div>';
})();

CH["efb-1"]=function(){const F=(function(){window.__SC=undefined;window.__TRI=undefined;window.FICHE=undefined;window.__SERIES=undefined;
window.FICHE={id:'efb1',
sections:[
{id:'intro',title:'Presentations: types, styles and your TED-style talk',html:`
<p>There are many <mark class="k">types of presentations</mark>: company presentations, product presentations, financial presentations, <b>welcoming visitors</b>… There is also a range of <mark class="k">presentation styles</mark>:</p>
<div class="tbl"><table><thead><tr><th>Formal</th><th>Informal</th></tr></thead><tbody>
<tr><td>Structured, <b>rehearsed</b>, questions taken <b>at the end</b></td><td>Partly <b>improvised</b>, <b>interacting</b> with the audience</td></tr></tbody></table></div>
<p>The style you choose depends on your <b>audience and its expectations</b>, but also on <b>you and your personality</b>.</p>
<h3>CONT1 · Individual presentation (15% of the course)</h3>
<ul><li><b>TED talk</b> style, <b>5 minutes</b>, slides compulsory.</li><li>Objective: <mark class="k">make a point or defend a point of view</mark>. The goal is to <b>convince</b> your audience.</li><li>AI-generated topics or slides are <b>forbidden</b>.</li><li>Criteria: <b>structure</b> (hook, overview slide, conclusion slide, transitions, timekeeping), <b>communication style</b> (non-verbal: posture, eye contact, body language, use of space, enthusiasm; verbal: intonation, volume, stress), <b>quality of visuals</b> (text/image balance, relevant images, rule of 6, consistency, design, animation), <b>language</b> (grammar, vocabulary incl. presentation expressions, pronunciation, fluency, spelling on slides).</li></ul>
<div class="box retenir"><b class="t">The objective is a statement, not a question</b>Not “Why is Brittany the best part of France?” but <b>“The objective of my presentation is to explain that Brittany is the best place in France, in three parts.”</b> If you start by fudging the objective, the talk can only go downhill.</div>`},
{id:'open',title:'Opening a presentation: the phrases you need',html:`
<div class="tbl"><table><thead><tr><th>Function</th><th>Phrases</th></tr></thead><tbody>
<tr><td><b>Welcome</b></td><td>OK, let’s get started. Good morning everyone and <mark class="k">welcome to</mark>… · Before I begin, I’d like to <b>thank</b> (name) <b>for inviting me</b> here today. · <mark class="k">On behalf of</mark> (company), I’d like to welcome you here… · It’s good to see so many people here today. · I’m very happy to be here.</td></tr>
<tr><td><b>Personal introduction</b></td><td>Let me start by <b>introducing myself</b>. My name is… · I’m <mark class="k">in charge of</mark>… / I’m <b>responsible for</b>… · <b>Just a few words about myself</b>, …</td></tr>
<tr><td><b>Objective</b></td><td>The <b>title</b> of my presentation is… · This morning I’m going to <b>talk about</b>… · The <mark class="k">aim</mark> of this short talk is to…</td></tr>
<tr><td><b>Get attention and interest (hook)</b></td><td>Let me ask you a question… (<b>rhetorical question</b>) · (Name) once said… (<b>quotation</b>) · Did you know that…? (<b>surprising statistic</b>)</td></tr>
<tr><td><b>Audience benefit</b></td><td>I hope this presentation will <b>enable you to</b>… · By the end of my talk you will…</td></tr>
<tr><td><b>Structure</b></td><td>I’ll speak for about 30 minutes. · I’ve <mark class="k">divided</mark> my talk <b>into</b> four main parts/sections. · <b>First / First of all</b>, I’d like to… · <b>Then</b> I’ll talk a little about… · <b>After that</b> I’ll <mark class="k">move on to</mark>… · <b>Finally / Lastly</b>, I’ll… · <b>Last but not least</b>… · If you have any questions, please feel free to <mark class="k">interrupt</mark>. · OK, let’s <b>begin with</b> the first point/slide, which is…</td></tr>
</tbody></table></div>
<h3>Model opening (handout, “welcoming visitors”)</h3>
<div class="box ex"><b class="t">BCC International · Anna Edelmann</b>“Well, good morning everyone. <b>On behalf of</b> BCC International, I’d like to <b>welcome</b> you here to our offices. Can everyone see at the back? OK. The <b>aim</b> of this short talk is to give you an overview of our company and its products. I’ll <b>speak</b> for about 30 minutes, and then we’ll take a break for coffee… Before we begin, just a few <b>words</b> about myself. My name is Anna Edelmann and I’m in <b>charge</b> of Public Relations here at BCC. I should also <b>introduce</b> my colleague Mr Anderson… I’ve <b>divided</b> this presentation into four sections. <b>First</b> I’d like to show you a timeline of our company… <b>Then</b> I’ll talk a little about our market… <b>After that</b> I’ll <b>move on</b> to discuss customization… <b>Finally</b>, I’ll give you a little technical background… If you have any questions, please feel free to <b>interrupt</b>. OK, let’s <b>begin with</b> this first slide, which shows…”</div>
<div class="box plus"><b class="t">Complement · answers</b>The handout leaves these words blank: the answers above are the standard ones from the phrase box (alternatives accepted: <i>purpose/objective</i> for aim, <i>talk</i> for speak, <i>mention</i> for introduce, <i>Lastly</i> for Finally).</div>
<h3>Exercise 1 · Matching (answers)</h3>
<div class="tbl"><table><tbody>
<tr><td>On behalf <b>of BCC I’d like to…</b></td><td>Can everyone <b>see at the back?</b></td></tr>
<tr><td>Just a few <b>words about myself.</b></td><td>I’m in charge <b>of Public Relations.</b></td></tr>
<tr><td>I’d like <b>to show you…</b></td><td>I’ll talk <b>about our market and how…</b></td></tr>
<tr><td>I’ll move <b>on to discuss customization.</b></td><td>We focus <b>on tailoring our products.</b></td></tr>
<tr><td>I’ll give you <b>a little technical background.</b></td><td>Let’s begin <b>with this first slide.</b></td></tr></tbody></table></div>`},
{id:'body',title:'Main body and conclusion: signposting',html:`
<p>Signposting phrases make your talk <b>easy to follow</b>:</p>
<ul><li><mark class="k">Signposts</mark>: say where you are going in terms of the <b>main topics</b>.</li><li><mark class="k">Develop a topic</mark>: mini-signposts <b>within</b> a topic.</li><li><mark class="k">Focus</mark>: show that you want to <b>emphasize</b> certain points.</li><li><mark class="k">Refer to visuals</mark>: don’t rely too much on slides, they can send people into a “trance of boredom”.</li><li><mark class="k">Ask for contributions</mark>: stop at several points to take questions, it creates interest and makes the talk more interactive.</li><li><mark class="k">Conclusion</mark>: always conclude properly with a conclusion phrase.</li></ul>
<div class="tbl"><table><thead><tr><th>Function</th><th>Phrases</th></tr></thead><tbody>
<tr><td><b>Signposts</b></td><td>OK, let’s <b>move on to</b>… / <b>turn our attention to</b>… / <b>take a look at</b>… · This <b>leads me to</b> my next point, which is… · <b>Earlier I mentioned</b>… · I’ll say more about this later / I’ll <b>come back to</b> this in a moment. · Just to <mark class="k">digress</mark> for a moment, …</td></tr>
<tr><td><b>Develop a topic</b></td><td>It might be useful to provide a little <b>background</b> here. · Let’s <b>examine this in more detail</b>. · Let me explain with a <b>concrete example</b>. · My own view on this is…</td></tr>
<tr><td><b>Focus</b></td><td><b>Basically</b>, … / <b>To put it simply</b>, … · So, for me the <b>main issue</b> here is… · I think that there are three questions to focus on. · I would like to <mark class="k">stress / emphasize</mark> that…</td></tr>
<tr><td><b>Refer to visuals</b></td><td>As you can see on this next slide… · I’d like to <b>highlight</b> two things on this table / chart / diagram… · What is interesting on this slide is… · I’d like to <mark class="k">draw your attention to</mark>…</td></tr>
<tr><td><b>Ask for contributions</b></td><td>Are there any questions <b>so far</b>? · Does anyone have any comments? · How does this <b>relate to</b> your own particular context?</td></tr>
<tr><td><b>Conclusion</b></td><td>That <mark class="k">brings me to the end</mark> of my presentation. · That <b>concludes</b> my presentation. · <b>To sum up</b> / To conclude / In conclusion…</td></tr>
<tr><td><b>Q&amp;A</b></td><td>Thank you for your attention – I’d be glad to answer any questions you might have.</td></tr></tbody></table></div>`},
{id:'tech',title:'Presentation techniques',html:`
<div class="tbl"><table><thead><tr><th>Technique</th><th>How</th></tr></thead><tbody>
<tr><td><mark class="k">Hook</mark> the audience</td><td>Get their attention from the first line (question, quotation, surprising statistic, story).</td></tr>
<tr><td><mark class="k">Storytelling</mark></td><td>“Let me tell you about a time…”</td></tr>
<tr><td><mark class="k">Rhetorical questions</mark></td><td>A question you don’t expect the audience to answer: “You know what they are, don’t you?”</td></tr>
<tr><td><mark class="k">Repetition</mark> is the key</td><td>A good introduction, main body and conclusion: tell them what you will say, say it, tell them what you said.</td></tr>
<tr><td><mark class="k">Links and transitions</mark></td><td>Not only on your PowerPoint but in what you say (signposting).</td></tr>
<tr><td>Put yourself in the <mark class="k">audience’s shoes</mark></td><td>Can they see you and hear you?</td></tr></tbody></table></div>`},
{id:'nv',title:'Body language, voice and first impressions',html:`
<h3>Mehrabian’s rule</h3>
<div class="tbl"><table><thead><tr><th>Part</th><th>Share</th><th>What it includes</th></tr></thead><tbody>
<tr><td><b>Visual</b></td><td><b>55%</b></td><td>Body position (posture), gestures, eye contact, facial expression</td></tr>
<tr><td><b>Vocal</b></td><td><b>38%</b></td><td>Volume, speed, stress, tones, pronunciation, pauses, emotion</td></tr>
<tr><td><b>Words</b></td><td><b>7%</b></td><td>Only you can come up with the words: a talk you prepare yourself is a story you know, so you are confident.</td></tr></tbody></table></div>
<div class="box plus"><b class="t">Nuance</b>Dr Albert Mehrabian’s 55/38/7 figures come from experiments on how people judge <b>feelings and attitudes</b> when words and tone contradict each other. They do not mean that words carry only 7% of every message. In the exam, quote the figures as the course gives them; in an essay, you can add this nuance.</div>
<h3>Do’s and don’ts of body language</h3>
<div class="cols" style="grid-template-columns:repeat(auto-fit,minmax(240px,1fr))">
<div class="box retenir"><b class="t">Do</b><ol><li>Maintain a good <b>posture</b>, sitting or standing</li><li>Keep your hands <b>in front of you or at your side</b></li><li>Keep <b>eye contact</b> with the audience: it shows confidence</li><li><b>Move purposefully</b>, use the space provided</li><li><b>Smile</b></li></ol></div>
<div class="box piege"><b class="t">Don’t</b><ol><li>Cross your arms or legs, or <b>slouch</b></li><li>Put your hands <b>in your pockets</b></li><li>Look down at the floor or at your slides</li><li>Make excess movement, kicking</li><li><b>Frown</b></li></ol></div></div>
<div class="def"><b>Proxemics</b>: the use of <mark class="k">physical space</mark> to convey messages and build a relationship between the presenter and the audience: <b>distance</b>, <b>orientation</b> and <b>territoriality</b>. It influences how the audience perceives you, how engaged and how comfortable they are.</div>
<h3>The vocal part (38%)</h3>
<ul><li>Match your <b>VOLUME</b> to the room size · control the <b>SPEED</b> · <b>STRESS</b> the important points · use a wide range of <b>TONES</b> · <b>PRONOUNCE</b> each word separately · <b>PAUSE</b> occasionally · add <b>EMOTION</b> to your voice.</li></ul>
<div class="box ex"><b class="t">Stress changes the meaning</b>“<b>I</b> can give you a great deal” (me, not someone else) · “I <b>can</b> give you…” (it is possible) · “I can <b>give</b> you…” (for free) · “I can give <b>you</b>…” (you in particular) · “…a <b>great</b> deal” (a very good one) · “…a great <b>deal</b>” (a deal, not a gift).</div>
<h3>First impressions (interview with Anneliese Guérin-LeTendre, Communicaid)</h3>
<ul><li>The first <b>two minutes</b> (or less) are the hardest: you must make a vital <b>first impression</b>.</li><li>Much of it is <b>body language</b> / non-verbal communication: some say <mark class="k">60 to 90%</mark> of our communication is non-verbal.</li><li>The audience builds a <b>composite picture</b> from <b>clusters</b> of signals: voice, facial expression, gestures, the way you use the room and the space, the way you move… before they really hear what you say (though the first words are also essential).</li></ul>
<div class="box retenir"><b class="t">Tips for a good first impression (second part of the interview)</b><ul><li>The way you stand, your <b>posture</b>, matters: be upright but not rigid.</li><li>Take <b>ownership of the space</b>; don’t hide behind the table or the lectern.</li><li>Use a <b>remote</b> to “liberate you from your laptop”.</li><li>Use <b>eye contact</b> to scan the whole room, not just the first rows.</li><li>Use <b>pitch</b> and intonation to bring light and dark <b>colours</b> into your voice; don’t shout; test the microphone beforehand.</li><li>Control your <b>mannerisms</b> so that they don’t become a <b>distraction</b>.</li></ul>The exact gap words come from the audio: check them with your booklet.</div>
<div class="tbl"><table><thead><tr><th>Word</th><th>Definition</th></tr></thead><tbody>
<tr><td><mark class="k">mannerism</mark></td><td>a way of speaking or moving that is typical of a particular person</td></tr>
<tr><td><mark class="k">flick</mark></td><td>to make something move with a sudden, quick gesture (flicking your hair)</td></tr>
<tr><td><mark class="k">fidget</mark></td><td>to keep moving your hands or feet because you are bored or nervous</td></tr>
<tr><td><mark class="k">adjustment</mark></td><td>a slight movement of something you are wearing so that it is neater or more comfortable (adjusting your tie or glasses)</td></tr></tbody></table></div>`},
{id:'aud',title:'Reading your audience: the silent signals',html:`
<p>Check the audience’s body language. If they look <b>puzzled</b>, stop and let them ask questions.</p>
<div class="tbl"><table><thead><tr><th>Verb</th><th>Meaning</th><th>Signal</th></tr></thead><tbody>
<tr><td><mark class="k">nod</mark> (your head)</td><td>move your head up and down</td><td>agreement</td></tr>
<tr><td><mark class="k">nod off</mark></td><td>fall asleep for a short time</td><td>boredom</td></tr>
<tr><td><mark class="k">lean towards</mark> (you)</td><td>bend your body forward</td><td>interest, listening</td></tr>
<tr><td><b>lean back</b> (arms folded)</td><td>bend your body backwards</td><td>boredom or misinterpretation</td></tr>
<tr><td><mark class="k">slouch</mark> (in your seat)</td><td>sit with your shoulders and head bent forward</td><td>lack of interest</td></tr>
<tr><td>let your eyes <mark class="k">wander</mark></td><td>look around without focusing</td><td>lack of interest</td></tr>
<tr><td><mark class="k">fold</mark> your arms (across your chest)</td><td>cross your arms</td><td>with staring: maybe offended</td></tr>
<tr><td><mark class="k">stare</mark> (at you)</td><td>look at someone for a long time</td><td>with folded arms: maybe offended</td></tr></tbody></table></div>
<div class="box ex"><b class="t">Handout text (answers)</b>Are people <b>nodding</b> their heads in agreement or are they <b>nodding off</b>? … Are they <b>leaning towards</b> you to listen or are they <b>leaning</b> back with their arms folded? When members of your audience are <b>slouching</b> in their seats and letting their eyes <b>wander</b>, it usually means they’re uninterested… if they’re sitting with their arms <b>folded</b> across their chest, <b>staring</b> at you, then they may have been offended… you can catch this and <b>clarify</b> your statement.</div>`},
{id:'lang',title:'Prepositions and useful verbs for presentations',html:`
<h3>Exercise 2 · Prepositions (answers)</h3>
<ol><li>Thanks to all <b>for</b> coming <b>at</b> such short notice.</li><li>The purpose <b>of</b> this meeting is to…</li><li>Consider the matter <b>as</b> a whole.</li><li>I’d like to begin <b>by</b> outlining the main problems.</li><li>I’ll answer questions <b>at</b> the end.</li><li>Bring you <b>up</b> to date with the results.</li><li><b>As</b> you know, our company has come in <b>for</b> a lot of criticism.</li><li>To sum <b>up</b>, …</li><li>First <b>of</b> all, …</li><li><b>On</b> one hand…, but <b>on</b> the other hand…</li><li>Draw your attention <b>to</b> this last slide.</li><li>That brings me <b>to</b> the end of my presentation.</li><li>Can I get back to you <b>on</b> that one?</li></ol>
<div class="box piege"><b class="t">French speakers’ traps</b><b>at</b> short notice (not <i>on</i>) · begin <b>by</b> + -ing · <b>as</b> you know (not <i>like</i> you know) · come in <b>for</b> criticism · draw attention <b>to</b> · get back to you <b>on</b> sth.</div>
<h3>Useful verbs</h3>
<div class="tbl"><table><thead><tr><th>Verb</th><th>In context</th></tr></thead><tbody>
<tr><td><mark class="k">clarify</mark></td><td>Before we go on, let me clarify one point.</td></tr>
<tr><td>focus on</td><td>We need to focus on customer service.</td></tr>
<tr><td><mark class="k">highlight</mark></td><td>Let me highlight the following points.</td></tr>
<tr><td><mark class="k">illustrate</mark></td><td>This chart illustrates our success story.</td></tr>
<tr><td>indicate</td><td>The figures on the left indicate sales in France.</td></tr>
<tr><td>lead to</td><td>This leads to my next point, which is…</td></tr>
<tr><td>mention</td><td>As I mentioned earlier, our staff is well-qualified.</td></tr>
<tr><td>move on to</td><td>Let’s now move on to the next question.</td></tr>
<tr><td>notice</td><td>You’ll notice a sharp drop in August.</td></tr>
<tr><td><mark class="k">outline</mark></td><td>I’d like to outline our strategy for the next five years.</td></tr>
<tr><td><mark class="k">run through</mark></td><td>I’ll just run through these points briefly with you.</td></tr>
<tr><td>summarize</td><td>Before I go on, let me summarize the key issues.</td></tr>
<tr><td><mark class="k">update</mark></td><td>I’d like to update you on the project status.</td></tr></tbody></table></div>
<h3>Exercise 3 · Verbs (answers)</h3>
<ol><li>To <b>illustrate</b> these figures, I am going to show you a pie chart.</li><li>I’ll just <b>run through</b> the background briefly with you before I <b>move on</b> to our main topic.</li><li>As I <b>mentioned</b> earlier in my talk, …</li><li>…you will <b>notice</b> that there was a dip in sales in July.</li><li>I’d like to <b>highlight</b> two things in this diagram.</li><li>…an explanation to <b>clarify</b> my last point.</li><li>…the opportunity to <b>update</b> you on the latest sales figures.</li><li>…who is going to <b>outline</b> our sales strategy for next year.</li><li>The results of our latest market research <b>indicate</b> that…</li></ol>`},
{id:'ppt',title:'Creating an effective PowerPoint',html:`
<div class="cols" style="grid-template-columns:repeat(auto-fit,minmax(260px,1fr))">
<div class="box piege"><b class="t">Most common mistakes</b><ol><li>Putting everything you are going to say on the slide</li><li>Excessive bullet-pointing (key points only)</li><li>Bad choice of colours (font/background)</li><li>Unclear slides with too much information</li><li>Animation that is not useful</li><li>Too many slides</li></ol></div>
<div class="box retenir"><b class="t">Design advice</b><ul><li>A clear <b>sans-serif</b> font</li><li><b>No more than 2 font sizes</b></li><li>Dark text on a light background (or vice versa)</li><li>Avoid clutter</li><li>Illustrations and visuals to show your ideas</li><li>Be creative: create your own template/background</li></ul></div></div>
<div class="def"><b>The 6 × 6 rule</b> (rule of 6): <mark class="k">maximum 6 bullet points per slide</mark> and <mark class="k">6 words per bullet point</mark>.</div>
<p><b>Make it dynamic</b>: intelligent animation that serves your message, slide transitions (don’t overdo it), a <b>remote</b> to change slides, embedded video, infographics, your own background matching the topic.</p>
<div class="box ex"><b class="t">The golden rules (sample answer)</b>Limit text quantity on slides · good <b>text/image balance</b> · a clear font in <b>2 sizes</b> · your own slide background · <b>clear and legible graphs</b>. Conclusion: explore PowerPoint’s options, make sure it is legible on a big screen and remember that <b>less is more</b>.</div>`},
{id:'pron',title:'Pronunciation · Module 1',html:`
${EFB.PRON([
['presentation','/ˌprez.ənˈteɪ.ʃən/','pre-zen-TAY-shun (3rd syllable)','Today, I will give a short presentation on our new product line.'],
['audience','/ˈɔː.di.əns/','AW-dee-ens (1st)','It’s important to know your audience.'],
['inspirational','/ˌɪn.spəˈreɪ.ʃən.əl/','in-spuh-RAY-shun-uhl (3rd)','Her speech was truly inspirational.'],
['customization','/ˌkʌs.tə.maɪˈzeɪ.ʃən/','cus-tuh-my-ZAY-shun (4th)','We offer full customization.'],
['gestures','/ˈdʒes.tʃərz/','JES-chers (1st)','Use open gestures to appear confident.'],
['highlight','/ˈhaɪ.laɪt/','HIGH-light (1st)','I’d like to highlight three key features.'],
['illustrate','/ˈɪl.ə.streɪt/','ILL-uh-strayt (1st)','This diagram will illustrate how it works.'],
['outline','/ˈaʊt.laɪn/','OUT-line (1st)','Let me outline the main goals.'],
['introduce','/ˌɪn.trəˈdjuːs/ (UK) · /ˌɪn.trəˈduːs/ (US)','in-truh-DJOOS (last)','Let me introduce our guest speaker.'],
['impression','/ɪmˈpreʃ.ən/','im-PRE-shun (2nd)','Your body language creates a strong first impression.']])}
<div class="box retenir"><b class="t">Pattern to remember</b>Words ending in <b>-tion / -sion</b> are stressed on the syllable <b>just before</b> the ending: presen<b>TA</b>tion, customi<b>ZA</b>tion, im<b>PRES</b>sion, inspi<b>RA</b>tional.</div>`}
],
diagrams:`
<div class="dg"><h3>The shape of a presentation</h3><p class="hint">Each stage has its own set of phrases.</p>
<ol class="steps">
<li><b>Welcome + introduce yourself</b><small>On behalf of… I’d like to welcome you · I’m in charge of…</small></li>
<li><b>Hook</b><small>rhetorical question · quotation · surprising statistic · story</small></li>
<li><b>Objective + audience benefit</b><small>The aim of this talk is to… · By the end of my talk you will…</small></li>
<li><b>Structure (overview slide)</b><small>I’ve divided my talk into… First… Then… After that… Finally…</small></li>
<li><b>Main body with signposts</b><small>Let’s move on to… · This leads me to… · As you can see on this slide…</small></li>
<li><b>Conclusion</b><small>To sum up… · That brings me to the end of my presentation.</small></li>
<li><b>Q&amp;A</b><small>Thank you for your attention – I’d be glad to answer any questions.</small></li></ol></div>
<div class="dg"><h3>Mehrabian’s rule</h3><p class="hint">How the audience receives your message (course figures).</p>
<div class="efb-bars"><div><b>Visual</b><i style="width:100%">55%</i></div><div><b>Vocal</b><i style="width:69%">38%</i></div><div><b>Words</b><i style="width:13%">7%</i></div></div></div>
<div class="dg"><h3>Signposting map</h3><p class="hint">Which family does the phrase belong to?</p>
<div class="bz-grid">
<div class="bz-card"><span class="en">signpost</span><b>Let’s move on to…</b>Moving between main topics.<small>This leads me to my next point · Earlier I mentioned…</small></div>
<div class="bz-card"><span class="en">develop</span><b>Let me explain with a concrete example</b>Inside a topic.<small>A little background · Let’s examine this in more detail</small></div>
<div class="bz-card"><span class="en">focus</span><b>I would like to stress that…</b>Emphasizing.<small>Basically… · To put it simply… · The main issue is…</small></div>
<div class="bz-card"><span class="en">visuals</span><b>I’d like to draw your attention to…</b>Pointing at a slide.<small>As you can see… · What is interesting here is…</small></div>
<div class="bz-card"><span class="en">contributions</span><b>Are there any questions so far?</b>Involving the audience.<small>Does anyone have any comments?</small></div>
<div class="bz-card" style="border-top-color:var(--ink)"><span class="en">conclusion</span><b>That brings me to the end…</b>Closing.<small>To sum up · In conclusion · That concludes my presentation</small></div></div></div>
<div class="dg"><h3>The 6 × 6 rule</h3><p class="hint">One slide = at most 6 bullets × 6 words.</p>
<div class="cols" style="grid-template-columns:repeat(auto-fit,minmax(220px,1fr))"><div class="node"><b>6 bullet points max</b><small>key points only, no full sentences</small></div><div class="node acc"><b>6 words per bullet</b><small>you say the rest</small></div><div class="node dark"><b>2 font sizes, 1 clear font</b><small>sans-serif, high contrast</small></div></div></div>`,
extraTabs:[
TRI([
{title:'Which part of the presentation?',cats:['Opening','Main body','Conclusion / Q&A'],items:[
 {t:'On behalf of BCC, I’d like to welcome you here.',c:0},{t:'I’ve divided my talk into four main parts.',c:0},{t:'The aim of this short talk is to…',c:0},
 {t:'This leads me to my next point, which is…',c:1},{t:'I’d like to draw your attention to this chart.',c:1},{t:'Just to digress for a moment, …',c:1},
 {t:'That brings me to the end of my presentation.',c:2},{t:'Thank you for your attention – I’d be glad to answer any questions.',c:2},{t:'To sum up, …',c:2},
 {t:'Did you know that 60% of…? (surprising statistic)',c:0,w:'A hook: it opens the talk.'},{t:'Let me explain with a concrete example.',c:1,w:'Develops a topic.'}]},
{title:'Function of the phrase',cats:['Signpost','Develop a topic','Focus','Refer to visuals','Ask for contributions'],items:[
 {t:'OK, let’s turn our attention to…',c:0},{t:'I’ll come back to this in a moment.',c:0},{t:'It might be useful to provide a little background here.',c:1},{t:'My own view on this is…',c:1},
 {t:'Basically, …',c:2},{t:'So, for me the main issue here is…',c:2},{t:'What is interesting on this slide is…',c:3},{t:'As you can see on this next slide…',c:3},
 {t:'How does this relate to your own context?',c:4},{t:'Does anyone have any comments?',c:4}]},
{title:'Body language: do or don’t?',cats:['Do','Don’t'],items:[
 {t:'Keep eye contact with the whole room',c:0},{t:'Put your hands in your pockets',c:1},{t:'Move purposefully and use the space',c:0},{t:'Cross your arms',c:1},{t:'Smile',c:0},{t:'Look down at your slides',c:1},{t:'Keep your hands in front of you or at your side',c:0},{t:'Frown',c:1},{t:'Hide behind the lectern',c:1,w:'Take ownership of the space instead.'},{t:'Use a remote to free yourself from the laptop',c:0}]},
{title:'What is the audience telling you?',cats:['Interested / agrees','Bored / uninterested','Maybe offended'],items:[
 {t:'They are nodding their heads.',c:0},{t:'They are leaning towards you.',c:0},{t:'They are nodding off.',c:1},{t:'They are slouching in their seats.',c:1},{t:'Their eyes are wandering.',c:1},{t:'Arms folded across the chest, staring at you.',c:2}]},
{title:'Match the word to its definition',cats:['mannerism','flick','fidget','adjustment'],items:[
 {t:'A way of speaking or moving typical of one person',c:0},{t:'Make something move with a sudden, quick gesture',c:1},{t:'Keep moving your hands or feet because you are bored or nervous',c:2},{t:'Slight movement of something you are wearing to make it neater',c:3}]}
],'Sorting & matching'),
EFB.GAP([
{title:'Opening a presentation (BCC International)',intro:'Fill the gaps with words from the phrase box.',prose:true,items:[
 {s:'Well, good morning everyone. ___ BCC International, I’d like to ___ you here to our offices.',a:['on behalf of','welcome']},
 {s:'The ___ of this short talk is to give you an overview of our company. I’ll ___ for about 30 minutes.',a:['aim|purpose|objective','speak|talk']},
 {s:'Before we begin, just a few ___ about myself. My name is Anna Edelmann and I’m in ___ of Public Relations.',a:['words','charge']},
 {s:'I should also ___ my colleague Mr Anderson over there in the corner.',a:['introduce|mention']},
 {s:'I’ve ___ this presentation into four sections. ___ I’d like to show you a timeline of our company.',a:['divided','first|first of all']},
 {s:'___ I’ll talk a little about our market. ___ ___ I’ll move ___ to discuss customization.',a:['then|second|secondly|next','after','that','on'],w:'After that, I’ll move on to…'},
 {s:'___, I’ll give you a little technical background.',a:['finally|lastly']},
 {s:'If you have any questions, please feel free to ___. OK, let’s begin ___ this first slide.',a:['interrupt','with']}]},
{title:'Exercise 2 · Prepositions in presentations',items:[
 {s:'Thanks to all ___ coming ___ such short notice.',a:['for','at']},{s:'The purpose ___ this meeting is to talk about the future of the company.',a:['of']},
 {s:'I’d like to consider the matter ___ a whole.',a:['as']},{s:'I’d like to begin ___ outlining the main problems.',a:['by']},
 {s:'I’ll answer questions ___ the end.',a:['at']},{s:'I would like to bring you ___ to date with the results of our latest survey.',a:['up']},
 {s:'___ you know, our company has come in ___ a lot of criticism.',a:['as','for']},{s:'To sum ___, we can tackle this problem in three ways.',a:['up']},
 {s:'First ___ all, I’d like you to look at this chart.',a:['of']},{s:'___ one hand, we need to invest more in R&D, but ___ the other hand, our profit has decreased.',a:['on','on']},
 {s:'I would like to draw your attention ___ this last slide.',a:['to']},{s:'That brings me ___ the end of my presentation.',a:['to']},{s:'Can I get back to you ___ that one?',a:['on']}]},
{title:'Exercise 3 · Verbs in presentations',bank:['clarify','highlight','illustrate','indicate','mention','move on','notice','outline','run through','update'],items:[
 {s:'To ___ these figures, I am going to show you a pie chart.',a:['illustrate']},
 {s:'I’ll just ___ the background briefly with you before I ___ to our main topic.',a:['run through','move on']},
 {s:'As I ___ earlier in my talk, we have seen a boom in sales of smartphones this year.',a:['mentioned']},
 {s:'If you look at this bar chart, you will ___ that there was a dip in sales in July.',a:['notice']},
 {s:'I’d like to ___ two things in this diagram.',a:['highlight']},
 {s:'If I can just take two minutes to give you an explanation to ___ my last point.',a:['clarify']},
 {s:'I would like to make the most of the opportunity to ___ you on the latest sales figures.',a:['update']},
 {s:'Our new Sales Director is going to ___ our sales strategy for next year.',a:['outline']},
 {s:'The results of our latest market research ___ that we should make considerable modifications.',a:['indicate']}]},
{title:'Decoding the silent signals',bank:['lean','lean towards','nod','nod off','slouch','stare','wander','fold'],items:[
 {s:'Are people ___ their heads in agreement or are they ___?',a:['nodding','nodding off']},
 {s:'Are they ___ you to listen or are they ___ back with their arms folded?',a:['leaning towards','leaning']},
 {s:'When members of your audience are ___ in their seats and letting their eyes ___, they’re uninterested.',a:['slouching','wander']},
 {s:'If they’re sitting with their arms ___ across their chest, ___ at you, they may have been offended.',a:['folded','staring']}]}
],'Gap-fill exercises')
]};
(function(){
const F=window.FICHE;
F.flashcards=[
{tag:'Opening',q:'Welcome visitors on behalf of your company',a:'<b>On behalf of</b> BCC, I’d like to <b>welcome</b> you here.'},
{tag:'Opening',q:'Introduce yourself and your job (2 phrases)',a:'Let me start by introducing myself. My name is… I’m <b>in charge of</b>… / I’m <b>responsible for</b>…'},
{tag:'Opening',q:'State your objective',a:'The <b>aim</b> of this short talk is to… / This morning I’m going to talk about…'},
{tag:'Opening',q:'Three ways to hook the audience (course)',a:'A <b>rhetorical question</b>, a <b>quotation</b> (X once said…), a <b>surprising statistic</b> (Did you know that…?). Also: a story.'},
{tag:'Opening',q:'Announce the structure',a:'I’ve <b>divided</b> my talk <b>into</b> four parts. First… Then… After that I’ll move on to… Finally…'},
{tag:'Opening',q:'Audience benefit',a:'I hope this presentation will <b>enable you to</b>… / By the end of my talk you will…'},
{tag:'Opening',q:'Invite questions during the talk',a:'If you have any questions, please feel free to <b>interrupt</b>.'},
{tag:'Body',q:'Move to the next main topic',a:'OK, let’s <b>move on to</b>… / <b>turn our attention to</b>… / This <b>leads me to</b> my next point.'},
{tag:'Body',q:'Leave the topic briefly',a:'Just to <b>digress</b> for a moment, …'},
{tag:'Body',q:'Refer to a slide (3 phrases)',a:'As you can see on this next slide… · I’d like to <b>highlight</b>… · I’d like to <b>draw your attention to</b>…'},
{tag:'Body',q:'Emphasize a point',a:'I would like to <b>stress / emphasize</b> that… · Basically… · To put it simply…'},
{tag:'Body',q:'Ask for contributions',a:'Are there any questions <b>so far</b>? · Does anyone have any comments?'},
{tag:'Conclusion',q:'Close the presentation',a:'That <b>brings me to the end</b> of my presentation. / That concludes my presentation. / To sum up…'},
{tag:'Conclusion',q:'Open the Q&A',a:'Thank you for your attention – I’d be glad to answer any questions you might have.'},
{tag:'Delivery',q:'Mehrabian’s rule',a:'<b>55%</b> visual (posture, gestures, eye contact, face) · <b>38%</b> vocal · <b>7%</b> words.'},
{tag:'Delivery',q:'The 7 vocal elements',a:'Volume · speed · stress · tones · pronouncing each word · pauses · emotion.'},
{tag:'Delivery',q:'Proxemics',a:'The use of <b>physical space</b> (distance, orientation, territoriality) to convey messages and build a relationship with the audience.'},
{tag:'Delivery',q:'5 body-language don’ts',a:'Cross arms/legs or slouch · hands in pockets · look at the floor/slides · excess movement · frown.'},
{tag:'Delivery',q:'What share of communication is non-verbal (interview)?',a:'Some say <b>60 to 90%</b>. First impressions form in the first two minutes or less.'},
{tag:'Vocab',q:'mannerism · fidget',a:'<b>Mannerism</b>: a way of moving/speaking typical of one person. <b>Fidget</b>: keep moving hands/feet because bored or nervous.'},
{tag:'Vocab',q:'flick · adjustment',a:'<b>Flick</b>: move something with a quick, sudden gesture. <b>Adjustment</b>: slight movement of clothing to make it neater.'},
{tag:'Vocab',q:'nod vs nod off',a:'<b>Nod</b>: move your head up and down (agreement). <b>Nod off</b>: fall asleep (boredom).'},
{tag:'Vocab',q:'slouch · stare · wander',a:'<b>Slouch</b>: sit badly, shoulders forward · <b>stare</b>: look fixedly · eyes <b>wander</b>: look around without focus.'},
{tag:'Prepositions',q:'… such short notice · begin … outlining',a:'<b>at</b> such short notice · begin <b>by</b> outlining.'},
{tag:'Prepositions',q:'draw your attention … · get back to you … that',a:'draw your attention <b>to</b> · get back to you <b>on</b> that.'},
{tag:'Verbs',q:'run through · outline · update',a:'<b>Run through</b>: go over quickly · <b>outline</b>: give the main points · <b>update</b> sb <b>on</b> sth: give the latest news.'},
{tag:'Slides',q:'The 6 × 6 rule',a:'Maximum <b>6 bullet points</b> per slide, <b>6 words</b> per bullet point.'},
{tag:'Slides',q:'Golden rules of PowerPoint',a:'Limited text · text/image balance · a clear font in <b>no more than 2 sizes</b> · your own background · clear, legible graphs. Less is more.'},
{tag:'CONT1',q:'Individual presentation: format',a:'TED-talk style, <b>5 minutes</b>, slides compulsory, make or <b>defend a point of view</b>, no AI. 15% of the grade.'},
{tag:'CONT1',q:'How to phrase the objective',a:'As a <b>statement</b>, not a question: “The objective of my presentation is to explain that…”.'},
{tag:'Pronunciation',q:'Stress: presentation · customization · impression',a:'presen<b>TA</b>tion · customi<b>ZA</b>tion · im<b>PRES</b>sion (syllable before -tion/-sion).'},
{tag:'Pronunciation',q:'Stress: audience · highlight · illustrate · outline',a:'<b>AU</b>dience · <b>HIGH</b>light · <b>IL</b>lustrate · <b>OUT</b>line (1st syllable).'}
];
const Q=(q,o,a,e)=>({q,o,a,e});
const S=[
{name:'Part 1',desc:'Opening, signposting and closing phrases',q:[
Q('“___ BCC International, I’d like to welcome you here.”',['On behalf of','In the name for','On the part from','In charge of'],0,'On behalf of + company.'),
Q('“I’m in ___ of Public Relations here at BCC.”',['responsibility','charge','head','control'],1,'Be in charge of = be responsible for.'),
Q('Which phrase announces the structure of the talk?',['I’ve divided my talk into four main parts.','That brings me to the end of my presentation today.','Does anyone have any comments or questions so far?','Just to digress for a moment, …'],0,'Structure = divided into… First… Then…'),
Q('“Did you know that…?” followed by a surprising statistic is a way to:',['Conclude the presentation politely','Get the audience’s attention','Introduce your colleague','Ask for contributions'],1,'A hook.'),
Q('“Just to ___ for a moment, …” (leave the main topic briefly)',['digest','digress','divide','direct'],1,'Digress = move away from the main subject.'),
Q('Which phrase refers to a visual?',['To put it simply, the main issue here is the price.','I’d like to draw your attention to this chart.','My own view on this is…','Are there any questions or comments so far, everyone?'],1,''),
Q('“That ___ me to the end of my presentation.”',['takes','leads','brings','gets'],2,'That brings me to the end…'),
Q('“If you have any questions, please feel free to ___.”',['interrupt','interfere','intervene me','disturb me'],0,'')]},
{name:'Part 2',desc:'Delivery, body language and the audience',q:[
Q('According to Mehrabian’s rule (course), the visual part represents:',['7% of the message','38% of the message','55% of the message','90% of the message'],2,'55 visual · 38 vocal · 7 words.'),
Q('Proxemics refers to:',['The use of physical space to convey messages','The speed, volume and intonation of your voice','The maximum number of bullet points per slide','The order of the parts of a talk'],0,''),
Q('Which is a body-language “don’t”?',['Keeping your hands at your side','Moving purposefully on the stage','Putting your hands in your pockets','Keeping eye contact with the room'],2,''),
Q('Someone who keeps moving their hands or feet because they are nervous:',['fidgets','flicks','nods','stares'],0,''),
Q('If audience members are slouching and their eyes are wandering, they are probably:',['Offended by something you have just said','Uninterested in what you are saying','Waiting for your next slide','Agreeing completely with your argument'],1,''),
Q('“Are they ___ towards you to listen?”',['leaning','lending','learning','leading'],0,'lean towards = bend forward (interest).'),
Q('The interview says first impressions are formed:',['After the Q&A session','In the first two minutes or even less','Only from the words you choose','Only from the quality of your slides'],1,''),
Q('Stressing “I can give you a GREAT deal” insists on:',['Who gives the deal','The fact that it is possible','How good the deal is','The person who receives it'],2,'')]},
{name:'Part 3',desc:'Prepositions, verbs, slides and pronunciation',q:[
Q('“Thanks for coming ___ such short notice.”',['on','at','in','with'],1,''),
Q('“I’d like to begin ___ outlining the main problems.”',['with','by','for','in'],1,'begin by + -ing.'),
Q('“___ you know, our company has come in for a lot of criticism.”',['Like','As','How','Such'],1,'As you know (not like).'),
Q('“I’ll just ___ these points briefly with you.” (go over quickly)',['run through','run out','run into','run over'],0,''),
Q('The 6 × 6 rule means:',['6 slides lasting 6 minutes each at most','6 bullet points max, 6 words per bullet','6 colours and 6 different fonts at most','6 parts and 6 transitions'],1,''),
Q('Design advice from the course:',['Use at least four different font sizes','Use a clear sans-serif font, two sizes max','Write every sentence you will say on the slide','Avoid using any images or graphs on your slides'],1,''),
Q('Where is the stress in “customization”?',['CUS-to-mi-za-tion','cus-TO-mi-za-tion','cus-to-mi-ZA-tion','cus-to-mi-za-TION'],2,''),
Q('Where is the stress in “audience”?',['AU-di-ence','au-DI-ence','au-di-ENCE','it is not stressed'],0,'')]}
];
const FINAL=[
Q('Which sentence correctly states a TED-talk objective?',['Why is Brittany the best region of France, and why should you visit it?','The objective of my talk is to explain that Brittany is the best region.','Is Brittany really the best region of France? That is my question today.','Brittany, maybe the best region? Let’s see.'],1,'A statement you can defend, not a question.'),
Q('“I’ll move ___ to discuss customization.”',['in','on','up','over'],1,''),
Q('“We focus ___ tailoring our products to our customers’ needs.”',['in','at','on','to'],2,''),
Q('Which phrase develops a topic?',['Let me explain with a concrete example.','That concludes my presentation for today.','Good morning and welcome to…','Are there any questions or comments so far?'],0,''),
Q('“I would like to ___ that quality is our priority.” (emphasize)',['stress','stretch','strain','state off'],0,''),
Q('In the CONT1 presentation, slides are:',['Optional','Compulsory','Forbidden','Only for the conclusion'],1,''),
Q('The vocal part includes:',['Posture and gestures','Volume, speed and pauses','Font size and colours','Facial expression and smile'],1,''),
Q('A rhetorical question is:',['A question the audience asks during the Q&A session','A question you don’t expect the audience to answer','A difficult question that ends your presentation','A question you ask your teacher'],1,''),
Q('“You’ll ___ a sharp drop in August.” (see)',['notify','notice','note down','notion'],1,''),
Q('“As I ___ earlier, our staff is well-qualified.”',['mentioned','mentionned','mention','am mentioning'],0,'Past simple, one n.'),
Q('Folded arms + staring at the presenter may mean the audience:',['Is about to fall asleep','Has been offended','Wants a coffee break','Cannot see the slides'],1,''),
Q('“Can everyone ___ at the back?”',['see','look','watch','view'],0,''),
Q('Which is a PowerPoint mistake according to the course?',['Using intelligent animation that serves the message','Writing everything you will say on the slide','Using a remote control to change your slides','Embedding a video in a slide'],1,''),
Q('“I’d like to ___ you on the project status.” (give the latest news)',['upgrade','update','uplift','upload'],1,''),
Q('Where is the stress in “impression”?',['IM-pres-sion','im-PRES-sion','im-pres-SION','IM-PRES-sion'],1,'')
];
window.__SERIES=S.concat([{name:'Final MCQ',desc:'The whole module · '+FINAL.length+' questions',q:FINAL}]);
window.__SERIES.forEach((s,si)=>s.q.forEach((q,j)=>{const T=(j+si)%q.o.length;if(T===q.a)return;const o=q.o.slice();[o[q.a],o[T]]=[o[T],o[q.a]];q.o=o;q.a=T;}));
F.qcm=FINAL;
})();

;return window.FICHE;})();F.ess=ESS["efb-1"]||null;F.essMeta={"course": "English for business", "label": "Module 1", "title": "Presentations"};F.nb=NB["efb-1"]||null;F.qcmSeries=window.__SERIES;F.mixName="Random mix";return F;};
CH["efb-2"]=function(){const F=(function(){window.__SC=undefined;window.__TRI=undefined;window.FICHE=undefined;window.__SERIES=undefined;
window.FICHE={id:'efb2',
sections:[
{id:'types',title:'Types of graphs and charts',html:`
<div class="def"><b>Graph</b> (also called <b>chart</b>): “a drawing depicting the relation between certain sets of numbers or quantities by means of a series of dots, lines, etc., plotted with reference to a set of axes” (Collins English Dictionary).</div>
<div class="tbl"><table><thead><tr><th>Name</th><th>What it looks like</th><th>Talk about…</th></tr></thead><tbody>
<tr><td><mark class="k">pie chart</mark></td><td>a circle cut into <b>segments</b></td><td>“These segments are…” – shares of a whole</td></tr>
<tr><td><mark class="k">line graph</mark></td><td>one or more <b>lines</b> on x/y axes</td><td>“These lines represent…” – change over time</td></tr>
<tr><td><mark class="k">scatter plot</mark> / graph</td><td>dots that show the relation between two variables</td><td>correlation</td></tr>
<tr><td><mark class="k">bar chart</mark></td><td>horizontal <b>bars</b></td><td>comparing categories</td></tr>
<tr><td><mark class="k">column chart</mark></td><td>vertical bars (“These columns are…”)</td><td>comparing categories or years</td></tr>
<tr><td><mark class="k">area chart</mark></td><td>a line graph with the area underneath filled in</td><td>volumes over time</td></tr>
<tr><td><b>table</b></td><td><b>rows</b> and columns</td><td>“These rows are…”</td></tr>
<tr><td><b>flow chart</b></td><td>boxes and arrows</td><td>a process</td></tr>
<tr><td><b>Venn diagram</b></td><td>overlapping circles</td><td>what groups have in common</td></tr>
<tr><td><b>Pareto chart</b></td><td>bars + a cumulative line (combining charts)</td><td>the main causes of a problem</td></tr></tbody></table></div>
<p>The <mark class="k">y-axis</mark> is the <b>vertical</b> axis; the <mark class="k">x-axis</mark> is the <b>horizontal</b> axis.</p>
<div class="box retenir"><b class="t">Graph and chart tips</b><ul><li>Is your chart <b>readable</b> for all participants? Is the <b>font size</b> large enough?</li><li>Is it <b>out of focus</b>? Be careful when copying images.</li><li>Is there <b>too much information</b>? Do you have to present everything that is shown?</li><li>Be creative (e.g. a coffee-cup pie chart) but watch out for <b>misleading graphs</b> (cut axes, distorted scales).</li></ul></div>`},
{id:'trend',title:'Describing trends: verbs, nouns, adjectives, adverbs',html:`
<div class="tbl"><table><thead><tr><th>Movement</th><th>Vocabulary</th></tr></thead><tbody>
<tr><td><b>UP</b> ↗</td><td>increase · rise · grow · go up · <mark class="k">soar</mark> · double · multiply · climb · exceed · surge · rocket · leap · <mark class="k">shoot up</mark></td></tr>
<tr><td><b>DOWN</b> ↘</td><td>decrease · drop · fall · decline · <mark class="k">plummet</mark> · halve · depreciate · <mark class="k">plunge</mark> · dip · dive</td></tr>
<tr><td><b>UP &amp; DOWN</b> ↝</td><td><mark class="k">fluctuate</mark> · vary · (a fluctuation, a variation)</td></tr>
<tr><td><b>SAME</b> →</td><td>stable (stabilise) · <mark class="k">level off</mark> · remain constant / steady · consistent</td></tr>
<tr><td><b>TOP</b> ⌃</td><td><mark class="k">reach a peak</mark> · peak · reach its highest level</td></tr>
<tr><td><b>BOTTOM</b> ⌄</td><td><mark class="k">bottom out</mark> · hit a low · reach the lowest level</td></tr></tbody></table></div>
<div class="cols" style="grid-template-columns:repeat(auto-fit,minmax(260px,1fr))">
<div class="box ex"><b class="t">Big change</b><b>plunge, plummet</b> = a big decrease · <b>soar, shoot up, surge, rocket</b> = a big increase. Adverbs: sharply, suddenly, rapidly, abruptly, dramatically, significantly, considerably, spectacularly, steeply.</div>
<div class="box ex"><b class="t">Small or regular change</b><b>dip</b> = a small fall · adverbs: gently, gradually, slightly, steadily, modestly, marginally, a little. <b>Negligible</b> = practically no difference.</div></div>
<h3>Noun or verb? Adjective or adverb?</h3>
<div class="tbl"><table><thead><tr><th>Verb + adverb</th><th>= there was / has been + adjective + noun</th></tr></thead><tbody>
<tr><td>Sales <b>rose sharply</b>.</td><td>There was a <b>sharp rise</b> <mark class="k">in</mark> sales.</td></tr>
<tr><td>Profits <b>declined significantly</b> in Q2.</td><td>There was a <b>significant decline</b> in profits in Q2.</td></tr>
<tr><td>Interest <b>increased gradually</b> after 2013.</td><td>There was a <b>gradual increase</b> in levels of interest after 2013.</td></tr>
<tr><td>Their income <b>fluctuated</b> between 2014 and 2016.</td><td>There was a lot of <b>fluctuation</b> in their income.</td></tr>
<tr><td>Ownership of tablets <b>surged dramatically</b>.</td><td>There was a <b>dramatic surge</b> in ownership of tablets.</td></tr></tbody></table></div>
<div class="box piege"><b class="t">Traps</b><ul><li><b>rise</b> (no object: <i>prices rose</i>) vs <b>raise</b> (with an object: <i>we raised prices</i>); <b>rise – rose – risen</b>, <b>fall – fell – fallen</b>.</li><li>A rise <b>in</b> sales (the thing) <b>of</b> 3% (the amount): see Grammar, unit 49.</li><li>Increase <b>by</b> 5% (the difference) vs increase <b>to</b> 50% (the final level) vs <b>from</b> 40% <b>to</b> 45%.</li><li>A change between two percentages is measured in <mark class="k">percentage points</mark>: social media use grew from 2% to 80% = +78 percentage points.</li></ul></div>`},
{id:'prop',title:'Proportions and approximate numbers',html:`
<div class="tbl"><table><thead><tr><th>Small</th><th>Large</th><th>Fractions and approximations</th></tr></thead><tbody>
<tr><td>a small fraction · a small number · <b>a minority</b></td><td>a large portion · <b>a significant majority</b></td><td>nearly a fifth · almost 10% · in the <b>region of</b> 40% · more than a half · over a quarter · around two thirds · more or less three quarters · exactly one in ten · approximately a third</td></tr></tbody></table></div>
<h3>Being deliberately imprecise</h3>
<p>In business we often don’t want to give the exact figure:</p>
<ol><li>Somewhere in the <b>region</b> of $3m.</li><li>Somewhere <b>between</b> ten and twelve thousand.</li><li>Sometime <b>around</b> the middle of September.</li><li>About £5,000, <b>give or take</b> a couple of hundred either way.</li><li><b>Less</b> than 7%.</li><li><b>No more than</b> £15,000.</li><li><b>Towards</b> the end of the year.</li><li><b>Roughly</b> 60 or 70.</li></ol>
<div class="box plus"><b class="t">Complement · answers</b>The slide gives the eight words (around, between, towards, no more than, less, roughly, region, give or take) without the key. Several are interchangeable: <i>around/roughly</i> 60 or 70, <i>roughly/no more than</i> £15,000.</div>`},
{id:'dae',title:'Presenting a graph: description, analysis, evaluation',html:`
<ol class="steps">
<li><b>Description</b> – what is it?<small>The graph from (source) presents data on / shows / illustrates (title)… · If we look at this graph on (title) from (source) you can see… · The y-axis (vertical) is… and the x-axis (horizontal) is… · These lines represent… / These columns are… / These segments are… / These rows are…</small></li>
<li><b>Analysis</b> – what does it show?<small>Overall, there is / has been… · Generally, there is… · What you can see is… / From the graph we can see… · I’d like to focus your attention on… · If you look at this…, you’ll see / notice… · Two key significant areas are… · What is interesting here is… · An interesting observation is… · Looking at…</small></li>
<li><b>Evaluation</b> – why? so what?<small>This seems to suggest that… · This is possibly because of… · This is (clearly) due to… · One reason for this could be… · An evaluation of this data suggests / provides evidence for / highlights… · Overall, this highlights the significance of… · Therefore, this provides evidence that…</small></li>
<li><b>Prediction</b><small>A future prediction is that…</small></li></ol>
<div class="box ex"><b class="t">Template from the handout</b>The graph from (source) shows (title)… The y-axis is… and the x-axis is… Overall, GDP has remained… between… I’d like to focus your attention on <b>two key significant areas</b>. (Analysis) The first one is… (Evaluation) This was possibly because of… (Analysis) The second one is… (Evaluation) This was clearly due to… Overall, this graph highlights the evidence that… A future prediction is that…</div>`},
{id:'text',title:'Model text: technology adoption in the UK (2000–2015)',html:`
<div class="box ex"><b class="t">Key sentences of the handout text</b><ul><li>The graph shows the <b>rate</b> at which British people <mark class="k">adopted</mark> new technology over a 15-year period; figures are percentages of the population.</li><li><b>Overall</b>, there was <mark class="k">widespread</mark> adoption: nearly <b>nine out of ten</b> people were online in 2015; broadband, smartphones and social media at around 70–80%; nearly half owned a tablet. Exception: smartwatch <mark class="k">ownership</mark> <b>remained</b> comparatively low at 5%.</li><li>The <mark class="k">uptake</mark> of new technology <b>increased dramatically</b>: internet usage <b>tripled</b>, social media usage grew <mark class="k">strikingly</mark> by 78 percentage points.</li><li>Smartphones and tablets followed a <b>steep upward <mark class="k">trajectory</mark></b>.</li><li>For some products growth <b>slowed down noticeably</b> after an initial <mark class="k">surge</mark>: social media was near zero in 2005, <b>shot up</b> to 52% in 2010, then climbed more slowly to 80%.</li><li>Broadband <b>rose <mark class="k">steadily</mark></b> by 30 points every five years, then by a <mark class="k">modest</mark> 4 points. Tablets showed no sign of <b>levelling off</b>.</li></ul></div>
<h3>Vocabulary matching (answers)</h3>
<div class="tbl"><table><tbody>
<tr><td><b>ownership</b></td><td>possession; having something</td><td><b>trends</b></td><td>change or develop in a general direction</td></tr>
<tr><td><b>steadily</b></td><td>gradually; consistently; in a controlled way</td><td><b>to adopt sth</b></td><td>to accept or start to use something new</td></tr>
<tr><td><b>remained</b></td><td>stayed in the same condition</td><td><b>a surge</b></td><td>a sudden, large increase</td></tr>
<tr><td><b>strikingly</b></td><td>noticeably; remarkably</td><td><b>widespread</b></td><td>existing among many people or in many places</td></tr>
<tr><td><b>modest</b></td><td>not large</td><td><b>a trajectory</b></td><td>the path that an object follows</td></tr></tbody></table></div>
<h3>Check your vocabulary (answers)</h3>
<div class="tbl"><table><thead><tr><th>big decrease</th><th>decrease</th><th>no change</th><th>increase</th><th>big increase</th></tr></thead><tbody>
<tr><td>plunge · plummet</td><td>decline · drop</td><td>level off</td><td>grow · rise</td><td>soar · shoot up · surge</td></tr></tbody></table></div>
<h3>Gap fills (answers)</h3>
<ol><li>There was a <b>sharp</b> increase in profits last year.</li><li>Numbers of young people using the product grew <b>steadily</b>.</li><li>Sales declined <b>dramatically</b>, despite increased advertising.</li><li>The difference between 2012 and 2013 was <b>negligible</b>.</li><li>The graph shows a <b>modest</b> rise over the spring and summer.</li><li><b>Notably</b>, production was moved out of the country before 2015.</li></ol>
<ol><li>The <b>growth in</b> sales was rapid in the first quarter…</li><li>Their income <b>fluctuated (a lot)</b> between 2014 and 2016.</li><li>There was a <b>considerable decline</b> in the popularity of the sport…</li><li>There was a <b>dramatic surge in</b> ownership of tablets…</li><li>Levels of interest <b>increased/rose gradually</b> after 2013.</li><li>Although sales <b>levelled off</b> in 2012, production was increased.</li><li>Profits <b>declined/fell significantly in</b> the second quarter.</li><li>The price suddenly <b>shot/surged up</b> at the end of 2016.</li></ol>`},
{id:'say',title:'Saying numbers',html:`
<p>Long numbers are hard for an audience: say them <b>slowly and clearly</b> and <b>point them out</b> while speaking. €153,699 = one hundred and fifty-three thousand, six hundred and ninety-nine euros.</p>
<div class="tbl"><table><thead><tr><th>Number</th><th>British English</th><th>American English</th></tr></thead><tbody>
<tr><td>3,560</td><td>three thousand, five hundred <b>and</b> sixty</td><td>three thousand, five hundred sixty</td></tr>
<tr><td>598,347</td><td>five hundred <b>and</b> ninety-eight thousand, three hundred <b>and</b> forty-seven</td><td>five hundred ninety-eight thousand, three hundred forty-seven</td></tr>
<tr><td>2,300,402</td><td>two million, three hundred thousand, four hundred <b>and</b> two</td><td>two million, three hundred thousand, four hundred two</td></tr></tbody></table></div>
<div class="cols" style="grid-template-columns:repeat(auto-fit,minmax(260px,1fr))">
<div class="box retenir"><b class="t">Remember</b><ul><li>A <b>comma</b> separates thousands: 1,245 = one thousand, two hundred and forty-five.</li><li>A <b>decimal point</b>: 6.238 = six <b>point</b> two three eight (digit by digit).</li><li><mark class="k">10 million, 2 billion</mark> – NOT 10 millions.</li><li><mark class="k">2 million dollars, 170 pounds</mark> – NOT 2 million dollar.</li></ul></div>
<div class="box retenir"><b class="t">Prices</b>The currency replaces the decimal separator:<br>£9.99 = nine pounds (and) ninety-nine (pence)<br>$25.50 = twenty-five dollars (and) fifty (cents)<br>€2.80 = two euros (and) eighty (cents)</div></div>
<div class="def"><b>Numbers as adjectives</b>: before a noun a number is <mark class="k">always singular</mark> and hyphenated: a <b>fifty-minute</b> lesson · a sixteen-week semester · a fifteen-minute walk · a twenty-pound discount · a four-week waiting list.</div>
<h3>Time and years</h3>
<ul><li>5:15 = <b>quarter past five</b> / five fifteen (AM/PM) / fifteen minutes past five · 8:00 = <b>eight o’clock</b> / eight AM · 2:50 = <b>ten to three</b> / two fifty.</li><li>Years: 1995 = <b>nineteen ninety-five</b> · 1266 = twelve sixty-six · 2001 = <b>two thousand and one</b> · 2007 = two thousand and seven · 2025 = <b>twenty twenty-five</b>.</li></ul>
<h3>Symbols</h3>
<div class="tbl"><table><tbody>
<tr><td><b>@</b> at</td><td><b>/</b> slash</td><td><b>\\</b> backslash</td><td><b>//</b> double slash</td></tr>
<tr><td><b>#</b> hashtag / number</td><td><b>-</b> dash / hyphen</td><td><b>:</b> colon</td><td><b>.</b> dot</td></tr>
<tr><td><b>_</b> underscore</td><td colspan="3">greenpress@outlook.com = greenpress <b>at</b> outlook <b>dot</b> com · https://www.bbc.co.uk = h-t-t-p-s <b>colon double slash</b> w-w-w dot b-b-c dot c-o dot u-k · brad_pitt = brad <b>underscore</b> pitt</td></tr></tbody></table></div>
<h3>Find the mistake (answers)</h3>
<div class="tbl"><table><thead><tr><th>Wrong</th><th>Correct</th></tr></thead><tbody>
<tr><td>Three hours and a half</td><td><b>Three and a half hours</b></td></tr>
<tr><td>One thousand and two hundred and twenty three</td><td>One thousand, two hundred and twenty-three</td></tr>
<tr><td>Seven past four</td><td>Seven <b>minutes</b> past four</td></tr>
<tr><td>Nine pounds point eight nine pence</td><td>Nine pounds and eighty-nine pence / nine pounds eighty-nine</td></tr>
<tr><td>Five o’clock pm</td><td>Five o’clock / five pm</td></tr>
<tr><td>Three hundreds of people</td><td><b>Three hundred people</b></td></tr>
<tr><td>Four point five hundred and sixty nine</td><td>Four point five six nine</td></tr>
<tr><td>Two and a half pounds</td><td>Two pounds and fifty pence / two pounds fifty</td></tr></tbody></table></div>`},
{id:'pair',title:'Numbers pairwork: Datasoft and CasaFina (answers)',html:`
<div class="tbl"><table><thead><tr><th></th><th>Datasoft Inc. last year</th><th>year before</th><th>CasaFina SA last year</th><th>year before</th></tr></thead><tbody>
<tr><td>Turnover</td><td>$32 billion</td><td>$36 billion</td><td>€4 billion</td><td>€3 billion</td></tr>
<tr><td>Countries</td><td>42</td><td>40</td><td>18</td><td>13</td></tr>
<tr><td>Products sold</td><td>1.9 million</td><td>2.4 million</td><td>12,500</td><td>11,000</td></tr>
<tr><td>Domestic market share</td><td>48%</td><td>56%</td><td>16%</td><td>16%</td></tr>
<tr><td>World market share</td><td>30%</td><td>38%</td><td>4%</td><td>3.7%</td></tr>
<tr><td>New products</td><td>0</td><td>16</td><td>7</td><td>0</td></tr>
<tr><td>Employees</td><td>4,000</td><td>6,000</td><td>850</td><td>800</td></tr></tbody></table></div>
<div class="box ex"><b class="t">Datasoft</b>Last year Datasoft Inc’s turnover <b>was</b> $<b>32 billion</b>, a decrease of $<b>4 billion</b> from the year before. They <b>sold</b> over <b>1.9 million</b> products in <b>42</b> different countries. Their share of the domestic market <b>went</b> down by <b>8</b> (percentage points) to <b>48</b>% and they <b>had</b> a <b>30</b>% share of the world market. During the year they <b>launched</b> <b>no</b> new products. At the same time they <b>reduced</b> their number of employees by <b>2,000</b> from <b>6,000</b> to <b>4,000</b>.</div>
<div class="box ex"><b class="t">CasaFina</b>Last year CasaFina SA <b>increased</b> their turnover by <b>33</b>% (a third) from €<b>3 billion</b> to €<b>4 billion</b>. They <b>sold</b> <b>12,500</b> products and <b>exported</b> to <b>18</b> different countries. Their share of the domestic market <b>stayed</b> the same at <b>16</b>%, but their share of the world market <b>went</b> up from <b>3.7</b>% to <b>4</b>%. They <b>launched</b> <b>7</b> new products and <b>employed</b> <b>50</b> new staff. The total number of employees <b>was</b> <b>850</b> last year.</div>
<div class="box plus"><b class="t">Nuance</b>The handout writes “went down by __%”: from 56% to 48% is a fall of <b>8 percentage points</b> (a relative fall of about 14%). Irregular past forms to know: be–was, sell–sold, go–went, have–had.</div>`},
{id:'write',title:'Writing practice: hybrid vs plug-in electric vehicles in the US',html:`
<p>Task: “This chart shows the annual sales of two types of vehicles sold in the USA between 2000 and 2021. Summarise the information by selecting and reporting the main features. Make comparisons where relevant.” (values in thousands of vehicles, read from the handout chart)</p>
<div class="tbl"><table><thead><tr><th></th><th>2000</th><th>2004</th><th>2007</th><th>2011</th><th>2013</th><th>2015</th><th>2017</th><th>2020</th><th>2021</th></tr></thead><tbody>
<tr><td>Hybrid (HEV)</td><td>9.4</td><td>84.2</td><td>351.1</td><td>266.5</td><td>495.5</td><td>384.4</td><td>≈ 360</td><td>454.9</td><td>637.4</td></tr>
<tr><td>Plug-in (PEV)</td><td>–</td><td>–</td><td>–</td><td>≈ 18</td><td>≈ 97</td><td>114.0</td><td>195.7</td><td>≈ 308</td><td>607.6</td></tr></tbody></table></div>
<div class="box ex"><b class="t">Model answer (≈ 200 words)</b><p>The bar chart compares annual US sales of hybrid-electric vehicles (HEVs) and plug-in electric vehicles (PEVs) between 2000 and 2021. The figures are given in thousands of passenger cars.</p><p>Overall, sales of both types of vehicle increased dramatically over the period, and by 2021 plug-in vehicles had almost caught up with hybrids.</p><p>Hybrid sales rose from just 9,400 in 2000 to 351,100 in 2007. After a decline to around 266,500 in 2011, they peaked at nearly 500,000 in 2013, then fluctuated between roughly 350,000 and 450,000 until 2020. In 2021 they shot up to a record 637,400.</p><p>Plug-in vehicles only appeared in 2010–2011. Their sales grew steadily, from about 53,000 in 2012 to 195,700 in 2017, and then surged to 607,600 in 2021, so they multiplied by more than ten in ten years.</p><p>This is possibly due to falling battery prices and government incentives. A future prediction is that plug-in sales will soon overtake hybrid sales.</p></div>`},
{id:'pron',title:'Pronunciation · Module 2',html:`
${EFB.PRON([
['plummet','/ˈplʌm.ɪt/','PLUM-it (1st)','Sales plummeted after the product recall.'],
['soar','/sɔːr/','one syllable, long vowel: SORE','Stock prices soared to a record high.'],
['fluctuate','/ˈflʌk.tʃu.eɪt/','FLUC-tu-ate (1st)','Oil prices fluctuate throughout the year.'],
['trajectory','/trəˈdʒek.tər.i/','truh-JEK-tuh-ree (2nd)','The business is on a strong growth trajectory.'],
['gradually','/ˈɡrædʒ.u.ə.li/','GRAD-joo-uh-lee (1st)','The number of users gradually increased.'],
['dramatically','/drəˈmæt.ɪ.kəl.i/','druh-MAT-i-kuh-lee (2nd)','Internet access dramatically expanded.'],
['significant','/sɪɡˈnɪf.ɪ.kənt/','sig-NIF-i-kənt (2nd)','There was a significant drop in sales.'],
['steady','/ˈsted.i/','STED-ee (1st)','Subscriptions rose steadily for a decade.'],
['ownership','/ˈəʊ.nə.ʃɪp/','OWN-er-ship (1st)','Tablet ownership increased sharply.'],
['peak','/piːk/','one syllable: PEEK','Smartphone usage peaked in 2020.']])}`}
],
diagrams:`
<div class="dg"><h3>Trend vocabulary at a glance</h3><p class="hint">Match the shape to the words.</p>
${EFB.TREND([
{t:'UP',w:'increase · rise · grow · climb',d:'M4 40 L96 8'},
{t:'BIG UP',w:'soar · shoot up · surge · rocket',d:'M4 42 L60 38 L70 6 L96 4'},
{t:'DOWN',w:'decrease · fall · drop · decline',d:'M4 8 L96 40'},
{t:'BIG DOWN',w:'plunge · plummet · dive',d:'M4 6 L55 9 L66 42 L96 43'},
{t:'UP & DOWN',w:'fluctuate · vary',d:'M4 30 L18 12 L32 34 L46 10 L60 32 L74 14 L88 28 L96 20'},
{t:'SAME',w:'level off · remain stable / steady',d:'M4 40 L40 14 L96 13'},
{t:'TOP',w:'peak · reach a peak',d:'M4 42 L50 5 L96 40'},
{t:'BOTTOM',w:'bottom out · hit a low',d:'M4 5 L50 42 L96 8'},
{t:'DIP',w:'a dip = a small, short fall',d:'M4 20 L40 20 L50 30 L60 20 L96 18'}])}</div>
<div class="dg"><h3>Speed and size of the change</h3><p class="hint">Adjective + noun = verb + adverb.</p>
<div class="cols" style="grid-template-columns:repeat(auto-fit,minmax(220px,1fr))">
<div class="node acc"><b>Big / fast</b><small>sharp(ly) · sudden(ly) · rapid(ly) · abrupt(ly) · dramatic(ally) · significant(ly) · considerable / considerably · marked · substantial · spectacular(ly) · steep(ly)</small></div>
<div class="node"><b>Small / slow</b><small>slight(ly) · gentle / gently · gradual(ly) · steady / steadily · modest(ly) · marginal(ly) · consistent</small></div>
<div class="node dark"><b>Almost nothing</b><small>negligible · stable · constant</small></div></div></div>
<div class="dg"><h3>Presenting a graph in 4 moves</h3><p class="hint">Description → analysis → evaluation → prediction.</p>
<div class="ipo" style="grid-template-columns:minmax(0,1fr) 22px minmax(0,1fr) 22px minmax(0,1fr) 22px minmax(0,1fr)">
<div class="node">Description<small>The graph from… shows… · The y-axis is…</small></div><div class="arrow">→</div>
<div class="node">Analysis<small>Overall… · I’d like to focus your attention on…</small></div><div class="arrow">→</div>
<div class="node acc">Evaluation<small>This is possibly because of… · This is clearly due to…</small></div><div class="arrow">→</div>
<div class="node dark">Prediction<small>A future prediction is that…</small></div></div></div>
<div class="dg"><h3>Prepositions with figures</h3><p class="hint">Sales rose from 40 to 50 = a rise of 10 = rose by 10.</p>
<div class="bz-grid"><div class="bz-card"><b>from … to …</b>start and end level<small>rose from €3bn to €4bn</small></div><div class="bz-card"><b>by</b>the size of the change<small>fell by 2,000 employees</small></div><div class="bz-card"><b>to</b>the new level<small>dropped to 48%</small></div><div class="bz-card"><b>at</b>a stable level<small>stayed the same at 16%</small></div><div class="bz-card"><b>a rise in … of …</b>thing + amount<small>a rise in profit of 3%</small></div></div></div>`,
extraTabs:[
EFB.NUMTAB('Say the number'),
TRI([
{title:'Which direction?',cats:['Up','Down','Up & down','No change'],items:[
 {t:'soar',c:0},{t:'plummet',c:1},{t:'fluctuate',c:2},{t:'level off',c:3},{t:'climb',c:0},{t:'halve',c:1},{t:'vary',c:2},{t:'remain steady',c:3},{t:'exceed',c:0},{t:'depreciate',c:1},{t:'shoot up',c:0},{t:'plunge',c:1},{t:'double',c:0},{t:'stabilise',c:3}]},
{title:'Size of the change (handout multiple choice)',cats:['Big decrease','Decrease','No change','Increase','Big increase'],items:[
 {t:'to plunge',c:0},{t:'to decline',c:1},{t:'to soar',c:4},{t:'to grow',c:3},{t:'to shoot up',c:4},{t:'to level off',c:2},{t:'to drop',c:1},{t:'to rise',c:3},{t:'to surge',c:4},{t:'to plummet',c:0}]},
{title:'Big or small change?',cats:['Big / sudden','Small / gradual'],items:[
 {t:'sharply',c:0},{t:'gradually',c:1},{t:'dramatically',c:0},{t:'slightly',c:1},{t:'steeply',c:0},{t:'marginally',c:1},{t:'considerably',c:0},{t:'modestly',c:1},{t:'abruptly',c:0},{t:'gently',c:1}]},
{title:'Name the chart',cats:['Pie chart','Line graph','Bar / column chart','Scatter plot','Table'],items:[
 {t:'“These segments are…”',c:0},{t:'“These lines represent…”',c:1},{t:'“These columns are…”',c:2},{t:'Dots showing the relation between two variables',c:3},{t:'“These rows are…”',c:4},{t:'Shares of a whole, like a cake',c:0},{t:'Change over time on x/y axes',c:1}]},
{title:'Match word and definition (handout)',cats:['ownership','trend','steadily','adopt','surge','widespread','modest','trajectory'],items:[
 {t:'possession; having something',c:0},{t:'change or develop in a general direction',c:1},{t:'gradually; consistently; in a controlled way',c:2},{t:'accept or start to use something new',c:3},{t:'a sudden, large increase',c:4},{t:'existing among many people or in many places',c:5},{t:'not large',c:6},{t:'the path that an object follows',c:7}]}
],'Sorting & matching'),
EFB.GAP([
{title:'Gap fill 1 · adjective or adverb',bank:['sharp','Notably','dramatically','modest','negligible','steadily'],items:[
 {s:'There was a ___ increase in profits last year. (sudden, big change)',a:['sharp']},
 {s:'Numbers of young people using the product grew ___. (consistent rate)',a:['steadily']},
 {s:'Sales declined ___, despite increased advertising. (big change)',a:['dramatically']},
 {s:'The difference between the figures for 2012 and 2013 was ___. (practically no difference)',a:['negligible']},
 {s:'The graph shows a ___ rise over the spring and summer period. (small change)',a:['modest']},
 {s:'___, production was moved out of the country before 2015. (important change)',a:['notably']}]},
{title:'Gap fill 2 · same meaning, two or three words',items:[
 {s:'Sales grew rapidly in Q1. → The ___ sales was rapid in the first quarter.',a:['growth in|growth of']},
 {s:'There was a lot of fluctuation in their income. → Their income ___ between 2014 and 2016.',a:['fluctuated a lot|fluctuated|fluctuated greatly|varied a lot']},
 {s:'The popularity of the sport declined considerably. → There was a ___ in the popularity of the sport.',a:['considerable decline|considerable fall|considerable decrease']},
 {s:'Ownership of tablets surged dramatically. → There was a ___ ownership of tablets.',a:['dramatic surge in']},
 {s:'There was a gradual increase in levels of interest after 2013. → Levels of interest ___ after 2013.',a:['increased gradually|rose gradually|grew gradually|gradually increased|gradually rose']},
 {s:'Despite the levelling-off of sales in 2012… → Although sales ___ in 2012, production was increased.',a:['levelled off|leveled off']},
 {s:'There was a significant decline in profits in Q2. → Profits ___ the second quarter.',a:['declined significantly in|fell significantly in|decreased significantly in|significantly declined in']},
 {s:'The price suddenly surged at the end of 2016. → The price ___ up at the end of 2016.',a:['suddenly shot|shot|suddenly went|surged']}]},
{title:'Being deliberately imprecise',bank:['around','between','towards','no more than','less','roughly','region','give or take'],items:[
 {s:'Somewhere in the ___ of $3m.',a:['region']},{s:'Somewhere ___ ten and twelve thousand.',a:['between']},{s:'Sometime ___ the middle of September.',a:['around|towards']},
 {s:'About £5,000, ___ a couple of hundred either way.',a:['give or take']},{s:'___ than 7%.',a:['less']},{s:'___ £15,000.',a:['no more than|roughly|around']},
 {s:'___ the end of the year.',a:['towards']},{s:'___ 60 or 70.',a:['roughly|around']}]},
{title:'Numbers pairwork · Datasoft (use the table in the Summary)',items:[
 {s:'Last year Datasoft’s turnover ___ (be) $32 billion, a decrease of $___ from the year before.',a:['was','4 billion|4bn|4,000,000,000']},
 {s:'They ___ (sell) over 1.9 million products in ___ different countries.',a:['sold','42']},
 {s:'Their share of the domestic market ___ (go) down by ___ % to 48%.',a:['went','8']},
 {s:'During the year they ___ (launch) no new products.',a:['launched']},
 {s:'They ___ (reduce) their number of employees by ___ from 6,000 to 4,000.',a:['reduced','2,000|2000']}]},
{title:'Find and correct the mistake',items:[
 {s:'“Three hours and a half” → ___',a:['three and a half hours']},
 {s:'“Three hundreds of people” → ___',a:['three hundred people']},
 {s:'“We made 10 millions euros.” → We made ___ euros.',a:['10 million|ten million']},
 {s:'“A fifty-minutes lesson” → a ___ lesson',a:['fifty-minute|fifty minute']},
 {s:'“Four point five hundred and sixty-nine” (4.569) → four point ___',a:['five six nine']}]}
],'Gap-fill exercises')
]};
(function(){
const F=window.FICHE;
F.flashcards=[
{tag:'Charts',q:'Name 6 types of graph from the handout',a:'Pie chart · line graph · scatter plot/graph · bar chart · column chart · area chart (+ flow chart, Venn diagram, Pareto).'},
{tag:'Charts',q:'x-axis / y-axis',a:'<b>x-axis</b> = horizontal · <b>y-axis</b> = vertical.'},
{tag:'Charts',q:'Refer to the parts of a pie / line / bar / table',a:'These <b>segments</b> are… · These <b>lines</b> represent… · These <b>columns</b> are… · These <b>rows</b> are…'},
{tag:'Trends',q:'5 verbs for a BIG increase',a:'soar · shoot up · surge · rocket · leap (also: double, multiply).'},
{tag:'Trends',q:'3 verbs for a BIG decrease',a:'plunge · plummet · dive (also: halve).'},
{tag:'Trends',q:'Go up and down irregularly',a:'<b>fluctuate</b> / vary → a fluctuation, a variation.'},
{tag:'Trends',q:'Stop rising or falling and stay stable',a:'<b>level off</b> · remain constant/steady · stabilise.'},
{tag:'Trends',q:'Top and bottom of a curve',a:'reach a <b>peak</b> / peak · <b>bottom out</b> / hit a low.'},
{tag:'Trends',q:'A small, short fall',a:'a <b>dip</b>.'},
{tag:'Grammar',q:'Rewrite: Sales rose sharply.',a:'There was a <b>sharp rise in</b> sales.'},
{tag:'Grammar',q:'rise vs raise',a:'<b>rise</b>, rose, risen (no object) · <b>raise</b> prices (with an object).'},
{tag:'Grammar',q:'by / to / from…to with figures',a:'fell <b>by</b> 2,000 (the change) · fell <b>to</b> 4,000 (new level) · <b>from</b> 6,000 <b>to</b> 4,000.'},
{tag:'Vocab',q:'widespread · uptake · ownership',a:'<b>widespread</b>: among many people/places · <b>uptake</b>: rate of adoption · <b>ownership</b>: possession.'},
{tag:'Vocab',q:'trajectory · strikingly · modest',a:'the path something follows · noticeably, remarkably · not large.'},
{tag:'Vocab',q:'negligible',a:'So small that it practically makes no difference.'},
{tag:'Presenting',q:'The 3 stages of presenting a graph (+1)',a:'<b>Description</b> (what it is) → <b>Analysis</b> (what it shows) → <b>Evaluation</b> (why) → prediction.'},
{tag:'Presenting',q:'Two evaluation phrases',a:'This is possibly because of… · This is clearly due to… · One reason for this could be…'},
{tag:'Approximation',q:'Give 4 ways to be deliberately imprecise',a:'in the region of · give or take · roughly · around · somewhere between · no more than · towards the end of.'},
{tag:'Approximation',q:'Say 19% and 66% approximately',a:'<b>nearly a fifth</b> · <b>around two thirds</b>.'},
{tag:'Numbers',q:'UK vs US: 3,560',a:'UK: three thousand, five hundred <b>and</b> sixty · US: three thousand, five hundred sixty.'},
{tag:'Numbers',q:'10 millions or 10 million?',a:'<b>10 million</b>, 2 billion (no -s) – but 2 million <b>dollars</b>.'},
{tag:'Numbers',q:'Say 6.238',a:'six <b>point</b> two three eight.'},
{tag:'Numbers',q:'Say £9.99 and $25.50',a:'nine pounds (and) ninety-nine (pence) · twenty-five dollars (and) fifty (cents).'},
{tag:'Numbers',q:'A walk that lasts 15 minutes',a:'a <b>fifteen-minute</b> walk (number before a noun = singular).'},
{tag:'Numbers',q:'Say 1995, 2001 and 2025',a:'nineteen ninety-five · two thousand and one · twenty twenty-five.'},
{tag:'Numbers',q:'Say 2:50 and 5:15',a:'ten to three / two fifty · quarter past five / five fifteen.'},
{tag:'Symbols',q:'@ / \\ - _ :',a:'at · slash · backslash · dash/hyphen · underscore · colon.'},
{tag:'Symbols',q:'Say b-johns@tesco.net',a:'b <b>dash/hyphen</b> johns <b>at</b> tesco <b>dot</b> net.'},
{tag:'Pronunciation',q:'Stress: trajectory · significant · dramatically',a:'tra<b>JEC</b>tory · sig<b>NIF</b>icant · dra<b>MA</b>tically (2nd syllable).'},
{tag:'Pronunciation',q:'Stress: plummet · fluctuate · gradually',a:'<b>PLUM</b>met · <b>FLUC</b>tuate · <b>GRAD</b>ually (1st syllable).'}
];
const Q=(q,o,a,e)=>({q,o,a,e});
const S=[
{name:'Part 1',desc:'Charts and trend vocabulary',q:[
Q('A chart made of segments of a circle is a:',['line graph','pie chart','scatter plot','flow chart'],1,''),
Q('The vertical axis is the:',['x-axis','y-axis','z-axis','main axis'],1,''),
Q('“To plummet” means:',['a big increase','a small increase','no change','a big decrease'],3,''),
Q('“To soar” means:',['a big increase','a small decrease','no change','a big decrease'],0,''),
Q('“To level off” means:',['to fall sharply and suddenly over time','to stop changing and stay stable','to reach the lowest point','to go up and down in an irregular way'],1,''),
Q('Prices that go up and down irregularly:',['plunge','fluctuate','bottom out','peak'],1,''),
Q('“Sales reached their highest level in June” = sales ___ in June.',['peaked','bottomed out','dipped','levelled'],0,''),
Q('A “dip” is:',['a sudden large increase','a small, short decrease','a long period of stability','the highest point'],1,'')]},
{name:'Part 2',desc:'Grammar of trends, approximations and presenting',q:[
Q('“Sales rose sharply.” = There was a ___ in sales.',['sharply rise','sharp rise','sharp raise','sharp rising'],1,'Adjective + noun.'),
Q('“Profits ___ by 5% last year.”',['raised','rose','risen','arose'],1,'rise–rose–risen; no object.'),
Q('Market share went down ___ 56% ___ 48%.',['of … at','from … to','by … at','in … of'],1,''),
Q('“There has been a rise ___ operating profit ___ 3%.”',['of … in','in … of','on … by','at … of'],1,'rise in (thing) of (amount).'),
Q('“Somewhere in the ___ of $3m.”',['area','region','zone','range'],1,''),
Q('“About £5,000, ___ a couple of hundred either way.”',['give or take','more or less of','take or give','plus or less'],0,''),
Q('“This is possibly because of…” belongs to the:',['description','analysis','evaluation','title'],2,''),
Q('“The graph from the BBC shows…” belongs to the:',['description','evaluation','prediction','conclusion'],0,'')]},
{name:'Part 3',desc:'Saying numbers',q:[
Q('How do you say 3,560 in British English?',['three thousand five hundred sixty','three thousand, five hundred and sixty','three thousands, five hundreds and sixty','thirty-five hundred and sixty'],1,''),
Q('Which is correct?',['10 millions of euros','10 million euros','10 millions euros','10 million euro'],1,''),
Q('How do you say 6.238?',['six point two hundred thirty-eight','six comma two three eight','six point two three eight','six and two three eight'],2,''),
Q('£9.99 is said:',['nine point nine nine pounds','nine pounds ninety-nine','nine pounds point ninety-nine','nine ninety-nine pound'],1,''),
Q('Which is correct?',['a fifty-minutes lesson','a fifty-minute lesson','a fifty minutes’ lesson','a lesson of fifty-minute'],1,''),
Q('How do you usually say 2025?',['two thousand twenty-five hundred','twenty twenty-five','twenty and twenty-five','two zero two five'],1,''),
Q('What is “_” called?',['dash','backslash','underscore','double slash'],2,''),
Q('Which is correct?',['three hours and a half','three and a half hours','three and half hours','three hours half'],1,'')]}
];
const FINAL=[
Q('“The figures on the left ___ sales in France.”',['indicate','indicates','are indicate','indicating'],0,''),
Q('Internet usage tripled = it was multiplied by:',['2','3','4','30'],1,''),
Q('Social media use grew from 2% to 80%: it rose by 78…',['percent','percentage points','per cents','points of percent'],1,''),
Q('“A sudden, large increase” is:',['a trend','a surge','a trajectory','an ownership'],1,''),
Q('“Widespread” means:',['existing among many people or in many places','growing slowly and steadily over a long period','not large, modest','completely new and unknown on the market'],0,''),
Q('“Steadily” means:',['suddenly and sharply','gradually and consistently','dramatically and briefly','never'],1,''),
Q('Which adverb describes a small change?',['steeply','marginally','abruptly','spectacularly'],1,''),
Q('Which pair is correct?',['sharp – sharply','gradual – gradualy','steady – steadyly','dramatic – dramaticly'],0,''),
Q('“Two key significant areas are…” belongs to the:',['analysis','description','title','source'],0,''),
Q('How do you say 2,300,402 (UK)?',['two million, three hundred thousand, four hundred and two','two millions, three hundreds thousands, four hundreds and two','two million three hundred four thousand and two','twenty-three hundred thousand and four hundred two'],0,''),
Q('Which is correct?',['three hundred people','three hundreds people','three hundreds of people','three hundred of people'],0,''),
Q('“@” is read:',['at','hashtag','about','arobase'],0,''),
Q('2:50 can be said:',['ten to three','ten past two','fifty past two','ten to two'],0,''),
Q('Datasoft cut its staff from 6,000 to 4,000: it reduced its workforce ___ 2,000.',['by','of','to','at'],0,''),
Q('Where is the stress in “trajectory”?',['TRA-jec-to-ry','tra-JEC-to-ry','tra-jec-TO-ry','tra-jec-to-RY'],1,'')
];
window.__SERIES=S.concat([{name:'Final MCQ',desc:'The whole module · '+FINAL.length+' questions',q:FINAL}]);
window.__SERIES.forEach((s,si)=>s.q.forEach((q,j)=>{const T=(j+si)%q.o.length;if(T===q.a)return;const o=q.o.slice();[o[q.a],o[T]]=[o[T],o[q.a]];q.o=o;q.a=T;}));
F.qcm=FINAL;
})();

;return window.FICHE;})();F.ess=ESS["efb-2"]||null;F.essMeta={"course": "English for business", "label": "Module 2", "title": "Graphs & Numbers"};F.nb=NB["efb-2"]||null;F.qcmSeries=window.__SERIES;F.mixName="Random mix";return F;};
CH["efb-3"]=function(){const F=(function(){window.__SC=undefined;window.__TRI=undefined;window.FICHE=undefined;window.__SERIES=undefined;
window.FICHE={id:'efb3',
sections:[
{id:'email',title:'Writing an effective business email',html:`
<p>A business email is a <b>professional communication tool</b>, often the <mark class="k">first impression</mark> you make. It is used for job applications, networking and business inquiries.</p>
<div class="box piege"><b class="t">Common mistakes to avoid</b>Informal language · <b>no subject line</b> · poor formatting · typos and grammatical errors · lack of clarity or purpose.</div>
<h3>The structure of a business email</h3>
<div class="tbl"><table><thead><tr><th>Part</th><th>Rule</th><th>Examples</th></tr></thead><tbody>
<tr><td><mark class="k">Subject line</mark></td><td>Clear and specific; avoid vague subjects like “Hi” or “Question”.</td><td>Meeting Request: Thursday at 10 AM · Follow-up on Proposal Submission</td></tr>
<tr><td><mark class="k">Salutation</mark> (greeting)</td><td>Formal unless you know the person.</td><td>Dear Mr Smith, · Hello Ms Johnson, · To Whom It May Concern (name unknown)</td></tr>
<tr><td><b>Opening line / purpose</b></td><td>Briefly say who you are (if necessary) and the <b>reason for writing</b>.</td><td>I hope this message finds you well. I’m writing to inquire about…</td></tr>
<tr><td><b>Body</b></td><td>Concise and organized: paragraphs or bullet points, <b>one topic per paragraph</b>, polite and professional.</td><td></td></tr>
<tr><td><mark class="k">Closing line / call to action</mark></td><td>Summarize your request or the action needed; show appreciation.</td><td>I look forward to your response. · Please let me know if you need any additional information.</td></tr>
<tr><td><mark class="k">Sign-off</mark> and signature</td><td><b>Yours faithfully</b> (name unknown) · <b>Yours sincerely</b> (you used the name) · <b>Kind regards</b> (first name). Then full name, position, contact details.</td><td></td></tr></tbody></table></div>
<div class="box ex"><b class="t">Model email (course)</b><p><b>Subject: Request for Meeting: Marketing Internship</b></p><p>Dear Ms Turner,</p><p>I hope you are well. I’m a senior marketing student at IESEG School of Management and am writing to request a brief meeting to discuss internship opportunities at your agency.</p><p>I’m available Tuesday or Thursday afternoon this week and can adjust to your schedule.</p><p>Thank you for your time and consideration.</p><p>Yours sincerely,<br>Alex Rodriguez<br>email · phone</p></div>
<div class="box plus"><b class="t">Email practice (class task)</b>Write an email to your boss, <b>James Nolan</b>, explaining a chart (Tesla global sales by quarter, or projected global energy production in gigawatts) with some details, and say how this information could <b>affect your business</b>. Respect the structure and the formality. A worked version is in the Mock exam chapter (Writing practice).</div>`},
{id:'sal',title:'Salutations and closings',html:`
<div class="tbl"><table><thead><tr><th>Situation</th><th>Opening</th><th>Closing</th></tr></thead><tbody>
<tr><td>You <b>know the name</b></td><td>Dear Mrs / Mr / Ms Smith,</td><td><mark class="k">Yours sincerely,</mark></td></tr>
<tr><td>Name unknown, but you know if it’s a man or a woman</td><td>Dear Sir, / Dear Madam,</td><td><mark class="k">Yours faithfully,</mark></td></tr>
<tr><td>Name and gender unknown</td><td>Dear Sir or Madam, · To whom it may concern,</td><td>Yours faithfully,</td></tr>
<tr><td>Several unknown people / a whole department</td><td>Dear Sirs,</td><td>Yours faithfully,</td></tr>
<tr><td>First-name terms, business partners</td><td>Dear John,</td><td>Kind regards, / Best regards,</td></tr></tbody></table></div>
<div class="tbl"><table><thead><tr><th>Title</th><th>Use</th></tr></thead><tbody>
<tr><td><b>Mr</b></td><td>a man</td></tr><tr><td><b>Mrs</b></td><td>a married woman</td></tr><tr><td><b>Miss</b></td><td>a single woman</td></tr><tr><td><mark class="k">Ms</mark></td><td>a woman whose marital status is unknown (the safe, neutral choice)</td></tr></tbody></table></div>
<div class="box piege"><b class="t">Trap</b><b>S</b>ir → <b>S</b>incerely? No! Remember: name known → <b>sincerely</b>; name unknown (Sir/Madam) → <b>faithfully</b>. Never “Yours faithfully” after “Dear Ms Millar”. “Best regards” is too informal for a cover letter.</div>
<h3>British vs American English</h3>
<div class="tbl"><table><thead><tr><th>British</th><th>American</th></tr></thead><tbody>
<tr><td>CV / curriculum vitae</td><td><mark class="k">résumé / resume</mark></td></tr>
<tr><td>covering letter / application letter</td><td>cover letter</td></tr>
<tr><td>Mr, Mrs, Ms (no full stop)</td><td>Mr., Mrs., Ms. (with a period)</td></tr>
<tr><td>Dear Sir or Madam, → Yours faithfully,</td><td>Dear Sir/Madam, To whom it may concern, → <b>Yours truly,</b></td></tr>
<tr><td>Dear Mr Smith, → Yours sincerely,</td><td>Dear Mr. Smith: → <b>Sincerely,</b> / Sincerely yours, / Yours truly,</td></tr>
<tr><td>Dear Sirs,</td><td>Gentlemen:</td></tr>
<tr><td>Date <b>DD/MM/YYYY</b>: 30/12/2017 or 30 December 2017</td><td>Date <b>MM/DD/YYYY</b>: 12/30/2017 or December 30th, 2017</td></tr>
<tr><td>A4 paper (210 × 297 mm)</td><td>Letter (8½ × 11 inches)</td></tr>
<tr><td>Managing Director (MD)</td><td>Chief Executive Officer (CEO) / General Manager</td></tr>
<tr><td>labour, organise, colour</td><td>labor, organize, color</td></tr></tbody></table></div>
<div class="box plus"><b class="t">Complement</b>Because 01/11/2020 means 1 November in the UK but January 11 in the US, write the month in letters (<b>1 November 2020</b>) in an international letter. These are guides only: there are no strict rules.</div>`},
{id:'cl',title:'The cover letter: purpose, tips and layout',html:`
<div class="def">A <mark class="k">CV</mark> gives information about your educational qualifications and professional experience, whereas a <mark class="k">cover letter</mark> explains <b>why you want the job</b>. A cover letter should <mark class="k">complement</mark>, not duplicate, your CV. Its main purpose is to <mark class="k">persuade</mark> the reader to read your CV and consider you for the vacant <b>position</b>. It is often your earliest written contact with a potential <b>employer</b> (a critical first impression); a well-written, <b>well-focused</b> letter shows your written communication skills and helps you get the all-important <b>interview</b>. It follows the guidelines for all <b>business</b> letters: an <b>introduction</b>, a main body and a final paragraph.</div>
<div class="box retenir"><b class="t">Tips (PPT)</b><ul><li>Address your letter to a <b>specific person</b>.</li><li>Keep it <b>short and to the point</b>.</li><li><b>Refer to your enclosed CV</b>.</li><li>Show <b>enthusiasm</b> and interest.</li><li>Explain what you can <b>contribute</b>.</li><li>Don’t forget to <b>hand-sign</b> the letter.</li></ul></div>
<h3>Layout and structure (handout)</h3>
<ol class="steps">
<li><b>Your contact information</b><small>name · address (with country) · telephone +33 (0)6… · professional email address</small></li>
<li><b>Date</b></li>
<li><b>Employer contact information</b><small>name (if known) · job title · address (with country)</small></li>
<li><b>Subject line</b><small>Re: Application for the position of…</small></li>
<li><b>Opening salutation</b><small>Dear…</small></li>
<li><b>Paragraph 1 · “YOU”</b><small>why you are applying for the position and what you like about the company (values, position content, work abroad, sector)</small></li>
<li><b>Paragraph 2 · “ME”</b><small>identify yourself · how and when you learned of the position</small></li>
<li><b>Paragraph 3 · “ME”</b><small>your suitability: how you can contribute to the company or team (personal qualities, voluntary work) · support each statement with <b>evidence</b></small></li>
<li><b>Paragraph 4 · “US”</b><small>willingness to provide more information and availability for an <b>interview</b> · thank the employer · you look forward to hearing from them</small></li>
<li><b>Closing salutation · signature · printed name · Enclosures</b><small>Enc: CV</small></li></ol>
<div class="box plus"><b class="t">Nuance · two versions in your documents</b>The handout puts “YOU” first (the company), then “ME” (who you are, then your suitability), then “US”. The PPT diagram groups the same ideas slightly differently (identify yourself and say how you heard about the position, then why you apply, then your qualities, then the interview). Both keep the same logic. The FR/US/UK handout adds that <b>“Vous–Moi–Nous” is a French convention</b>: a US letter is more direct and achievement-driven (hook, evidence with figures, confident call to action); a UK letter is more measured (role and source, match with the requirements, modest closing).</div>
<div class="tbl"><table><thead><tr><th></th><th>France</th><th>United States</th><th>United Kingdom</th></tr></thead><tbody>
<tr><td>Model</td><td>Vous – Moi – Nous</td><td>Achievement-driven narrative</td><td>Structured checklist, understated</td></tr>
<tr><td>Self-promotion</td><td>Diplomatic, indirect</td><td><b>Direct, assertive</b> (“sell yourself”)</td><td><b>Muted</b> (understatement)</td></tr>
<tr><td>Register</td><td>Formal, somewhat self-effacing</td><td>Confident, energetic, results-first</td><td>Professional, measured, courteous</td></tr>
<tr><td>Typical opening</td><td>Votre entreprise, leader du secteur…</td><td>When I saw [Company]’s achievement, I knew…</td><td>I am writing to apply for the position of…, as advertised on…</td></tr></tbody></table></div>
<h3>What a recruiter recommends (listening: Vicky Tang and Felix)</h3>
<p>Formal language ✓ · the same letter for every application ✗ · show that you have researched the company ✓ · emphasize your suitability for the post ✓ · enclose copies of all your certificates ✗ (likely answers: check them against your booklet).</p>`},
{id:'phr',title:'Cover letter phrases',html:`
<div class="tbl"><table><thead><tr><th>Function</th><th>Phrases</th></tr></thead><tbody>
<tr><td><b>Apply and say where you saw the job</b></td><td>I am writing <mark class="k">to apply for</mark> the position of… which was advertised on (date) in (paper) / on (website). · I wish to apply / I am very interested in applying for… · I am writing <b>in response to</b> your advertisement posted on… · It was with great interest that I noticed your advertisement for… · (Name) suggested I contact you <b>regarding</b> the position of… · I was referred to you by…</td></tr>
<tr><td><b>Why this company / position</b></td><td>I have always had a strong interest in… · The fact that (company) <b>prides itself on</b> its (value) appeals to me… · I am <b>keen to</b> further develop my skills in… · As (company) is a leader in its field, I would be thrilled to take on the challenges…</td></tr>
<tr><td><b>Who you are</b></td><td>I recently graduated from (university) with a (level) degree in (field). · I have been working for (company) as (position) since… · Currently I am working for… and my responsibilities include…</td></tr>
<tr><td><b>How you can contribute</b></td><td>I believe I have the experience / skills you are looking for. · My experience in (area) <b>makes me an ideal candidate</b> for the position. · I would be <b>well suited to</b> the position because… · <b>From my enclosed CV</b>, you will find that my skills meet the requirements… · Although I have no previous experience in…, I have had… · Even under pressure I can maintain high standards. · My mother tongue is…, but I can also speak… · I have an excellent command of… / a working knowledge of… · I am an experienced user of…</td></tr>
<tr><td><b>Interview and closing</b></td><td>I would appreciate the chance to meet you to discuss my application in more detail <b>at an interview</b>. · I would welcome the opportunity to discuss… · Please <mark class="k">do not hesitate to contact me</mark> if you require further information. · Should you have any questions… · I can supply excellent references if required. · Please find my CV attached. · Thank you for your time and consideration. · I <mark class="k">look forward to hearing from you</mark>.</td></tr></tbody></table></div>
<h3>Skills vocabulary</h3>
<div class="tbl"><table><tbody>
<tr><td><b>communication skills</b></td><td>share information with and explain things to colleagues</td><td><b>interpersonal skills</b></td><td>manage and communicate with colleagues effectively</td></tr>
<tr><td><b>analytical skills</b></td><td>assess things in detail</td><td><b>logical thinking</b></td><td>build ideas in a precise, well-thought-out way</td></tr>
<tr><td><b>negotiation skills</b></td><td>do business deals effectively</td><td><b>presentation skills</b></td><td>communicate ideas in front of a large group</td></tr></tbody></table></div>
<div class="box piege"><b class="t">Grammar traps</b>look forward to + <b>-ing</b> (to hearing, not to hear) · apply <b>for</b> a job · interested <b>in</b> · experience <b>in/of</b> · responsible <b>for</b> · Please find <b>attached</b> my CV.</div>`},
{id:'formal',title:'Formal vs informal language',html:`
<div class="tbl"><table><thead><tr><th>Informal</th><th>Formal</th><th>Informal</th><th>Formal</th></tr></thead><tbody>
<tr><td>get</td><td><b>receive</b></td><td>about</td><td><b>concerning / regarding</b></td></tr>
<tr><td>need</td><td><b>require</b></td><td>extra / more</td><td><b>additional / further / greater</b></td></tr>
<tr><td>want</td><td><b>would like</b></td><td>make sure</td><td><b>ensure</b></td></tr>
<tr><td>give</td><td><b>provide sb with</b></td><td>get in touch with</td><td><b>contact</b></td></tr>
<tr><td>tell</td><td><b>inform</b></td><td>talk about</td><td><b>discuss</b></td></tr>
<tr><td>ask for</td><td><b>request</b></td><td>show</td><td><b>demonstrate</b></td></tr>
<tr><td>boss</td><td><b>employer</b></td><td>work / job</td><td><b>employment</b></td></tr>
<tr><td>looking for</td><td><b>searching for / seeking</b></td><td></td><td></td></tr></tbody></table></div>
<div class="box ex"><b class="t">Sentences (answers)</b><ol><li>I am writing in response to our telephone conversation on 9th May <b>concerning/regarding</b> the secretarial vacancy.</li><li>I have recently graduated with a master’s degree in computing and am currently <b>searching</b> for suitable <b>employment</b> in the electronics field.</li><li>I would appreciate the opportunity to meet you, where I could <b>demonstrate</b> my skills… in <b>greater/further</b> detail.</li><li>I would be happy to <b>provide</b> you <b>with</b> further references should you require them.</li><li>Should you <b>require</b> any <b>additional/further</b> information <b>regarding/concerning</b> my application, please do not hesitate to <b>contact</b> me.</li></ol></div>
<div class="box plus"><b class="t">Complement</b>In formal writing also avoid contractions (I’m → I am, don’t → do not) and phrasal verbs when a single verb exists (find out → discover, put off → postpone).</div>`},
{id:'cv',title:'The CV (résumé)',html:`
<p><b>CV</b> stands for <mark class="k">curriculum vitae</mark> (US: <b>résumé</b>). Its purpose is to present your qualifications, skills and experience so that you get an interview.</p>
<div class="cols" style="grid-template-columns:repeat(auto-fit,minmax(260px,1fr))">
<div class="box retenir"><b class="t">Information to include</b>Contact information · personal statement / career objective · education · qualifications / certificates · work experience (professional experience) · voluntary work · IT skills · languages spoken · extracurricular activities / interests · references.</div>
<div class="box retenir"><b class="t">What makes a good CV?</b>✓ Typed ✓ <b>Mistake-free</b> ✓ Clear and easy to read ✓ <b>One page only</b> ✓ <b>Truthful</b>! And <b>tailored</b> to each job.</div></div>
<div class="box plus"><b class="t">Complement · CV for the UK or the USA</b>The course asks what NOT to put on a CV sent to the USA or the UK and why. The usual answer: no <b>photo</b>, <b>age / date of birth</b>, <b>marital status</b>, nationality or religion, because <b>anti-discrimination</b> laws mean recruiters must not select on these criteria. Check each country on the Visual CV website.</div>
<div class="tbl"><table><thead><tr><th>Best fonts</th><th>Worst fonts</th></tr></thead><tbody><tr><td>Garamond · Cambria · Constantia · Georgia · Gill Sans · Calibri · Didot, Lato, Helvetica, Avenir</td><td>Times New Roman · Arial · Courier · Brush Script · Papyrus · Comic Sans · Impact · Century Gothic</td></tr></tbody></table></div>
<h3>Common CV mistakes (listening: Alex Mencken and Ella)</h3>
<p>Spelling mistakes, CVs that are too long (recruiters skim, so be <b>short and concise</b>), lying (you will be found out at the interview or when references are checked), and sending the <b>same CV</b> for every job instead of tailoring it.</p>
<h3>Correcting spelling mistakes (answers)</h3>
<ol><li>In my <b>previous</b> job I was <b>responsible</b> for <b>dealing</b> with my bosses’ <b>correspondence</b>, passing on their telephone <b>messages</b>, and <b>arranging</b> <b>appointments</b> with visitors. (7)</li><li>Apart <b>from</b> the academic <b>benefits</b>, the experience <b>of</b> <b>studying</b> <b>abroad</b> enabled me to practise my <b>foreign</b> <b>language</b> skills and develop my <b>strengths</b>… (8)</li><li>During my time as an <b>assistant</b> in the <b>personnel</b> department, my main <b>achievement</b> was when I <b>led</b> a project <b>which</b> <b>focused</b> on <b>improving</b> <b>strategic</b> <b>business</b> <b>planning</b>. (10)</li></ol>
<div class="box plus"><b class="t">Nuance</b>“Focussed” is an accepted British spelling, but the exercise counts it as a mistake: write <b>focused</b>. Note <b>personnel</b> (staff, HR) vs <b>personal</b> (private), and <b>led</b> (past of lead) vs lead (the metal).</div>`},
{id:'ps',title:'The personal statement (profile)',html:`
<div class="def"><b>Personal statement</b>: “a brief statement of the type of person you are, your skills and your achievements, located at the <b>top of your CV</b>.” It presents the facts in the most positive way and makes the employer want to find out more. It should <b>highlight your strengths</b>, say <b>what</b> you want to do and <b>when</b>. Always <mark class="k">tailor</mark> it to each position; for an internship, include your <b>availability and the length</b> of the internship.</div>
<div class="box ex"><b class="t">Analysed example</b>“Well-organised, highly-motivated communications strategy adviser.” → <b>area of professional expertise</b> · “Geography graduate with recent professional experience developing communication strategy for positive change.” → <b>most important qualification</b> · “Currently completing a Master’s in Development Studies…” → <b>what I am doing at the moment</b> · “Fluent spoken and written English.” → <b>additional skills</b> · “Self-motivated, resourceful and able to motivate others, with excellent communication and interpersonal skills.” → <b>what sort of person I am</b>.</div>
<div class="box ex"><b class="t">Completed statements (answers)</b><ol><li>Recent <b>graduate</b> of IESEG with a qualification in business, eager to use my knowledge as a starting point to learn and apply new <b>skills</b> in the finance field. Strengths include data collection and analysis, <b>problem-solving</b>, organizing, planning and the ability to work under pressure to meet <b>tight deadlines</b>. Looking for a 6-month <b>internship</b> starting June 2017 as financial analyst.</li><li>Professional, <b>well-organised</b> business graduate. Communicates <b>confidently and effectively</b> at all levels and demonstrates initiative both independently and within a team environment.</li></ol></div>
<div class="box ex"><b class="t">Model for a first-year student</b>Organised and hard-working 1st-year business student looking for a 2-month internship in the field of digital marketing from June 2027.</div>`},
{id:'letter',title:'Application letter clinic: Class 1 Personnel',html:`
<p><b>The job ad</b>: Class 1 Personnel (Houndslow, UK) recruits <b>bar and waiting staff</b> for events in major European cities (£13.70–£16.00 gross per hour, gap/temp, part-time/holiday, ref. <b>E02230410</b>). Skills: good judgement and excellent communication, working under pressure, team player, organisation, professional work ethic, flexible and enthusiastic attitude, numerical accuracy, fluent English. Apply with a <b>letter of application and CV</b> to <b>Rosanna Millar</b>.</p>
<div class="box piege"><b class="t">Mistakes in Jeanne Dupont’s letter</b><ol><li><b>Date</b> 01/11/2020: ambiguous → <b>1 November 2020</b>.</li><li>The contact’s name is known (Rosanna Millar) but the letter is not addressed to her: add her name and job title in the address and write <b>Dear Ms Millar,</b>.</li><li><b>Best regards</b> is too informal → <b>Yours sincerely,</b> (name known).</li><li>The subject line gives only the reference: add the job title (<b>bar and waiting staff</b>).</li><li><b>Age</b> (“eighteen-year-old”) is personal information you should not give in the UK.</li><li>Qualities are listed with no <b>evidence</b> (motivated, dynamic, perfectionist): give an example for each, linked to the ad (team work, pressure, numerical accuracy, fluent English).</li><li>No paragraph on why <b>this company</b> (events, festivals, travelling to London, Amsterdam, Berlin).</li><li>No <b>closing paragraph</b>: availability for an interview + thanks.</li><li>No signature and no <b>Enc: CV</b>.</li></ol></div>`},
{id:'pron',title:'Pronunciation · Module 3',html:`
${EFB.PRON([
['cover letter','/ˈkʌv.ər ˌlet.ər/','COV-er LET-ter','I always write a strong cover letter.'],
['recruitment','/rɪˈkruːt.mənt/','re-CROOT-ment (2nd)','The recruitment process is very thorough.'],
['prospects','/ˈprɒs.pekts/ (UK) · /ˈprɑːs.pekts/ (US)','PROS-pects (1st)','Her career prospects are excellent.'],
['formal','/ˈfɔː.məl/ (UK) · /ˈfɔːr.məl/ (US)','FOR-mal (1st)','Make sure your language is formal.'],
['qualifications','/ˌkwɒl.ɪ.fɪˈkeɪ.ʃənz/','qual-i-fi-CA-tions (4th of 5)','List your qualifications clearly.'],
['enclose','/ɪnˈkləʊz/ (UK) · /ɪnˈkloʊz/ (US)','en-CLOSE (2nd)','Please enclose your resume.'],
['correspondence','/ˌkɒr.ɪˈspɒn.dəns/','cor-re-SPON-dence (3rd)','All correspondence should be answered within 24 hours.'],
['demonstrate','/ˈdem.ən.streɪt/','DEM-on-strate (1st)','Demonstrate your skills with real examples.'],
['interpersonal','/ˌɪn.təˈpɜː.sən.əl/','in-ter-PER-son-al (3rd)','Good interpersonal skills are essential.'],
['sustainability','/səˌsteɪ.nəˈbɪl.ɪ.ti/','sus-tai-na-BIL-i-ty (4th of 6)','The company values sustainability.']])}
<div class="box plus"><b class="t">Correction of the handout</b>The handout says <i>qualifications</i> has four syllables and <i>sustainability</i> four syllables: they have <b>five</b> (qual-i-fi-ca-tions) and <b>six</b> (sus-tai-na-bi-li-ty). The stress positions given are correct.</div>`}
],
diagrams:`
<div class="dg"><h3>Business email skeleton</h3><p class="hint">Six parts, in this order.</p>
<ol class="steps"><li><b>Subject line</b><small>Request for Meeting: Marketing Internship</small></li><li><b>Salutation</b><small>Dear Ms Turner,</small></li><li><b>Opening line / purpose</b><small>I’m writing to request…</small></li><li><b>Body</b><small>one topic per paragraph, bullet points if useful</small></li><li><b>Closing line / call to action</b><small>I look forward to your response.</small></li><li><b>Sign-off + signature</b><small>Yours sincerely, · full name · position · contact details</small></li></ol></div>
<div class="dg"><h3>Which closing?</h3><p class="hint">Follow the opening.</p>
<div class="ipo"><div class="col"><div class="node">Dear Sir / Madam / Sir or Madam<small>name unknown</small></div><div class="node">Dear Ms Millar<small>name known</small></div><div class="node">Dear John<small>first-name terms</small></div></div><div class="arrow">→</div><div class="col"><div class="node acc">Yours faithfully,<small>US: Yours truly,</small></div><div class="node acc">Yours sincerely,<small>US: Sincerely,</small></div><div class="node">Kind regards,<small>informal</small></div></div><div class="arrow"></div><div class="col"><div class="node dark">Never mix!<small>Dear Ms Millar … Yours faithfully ✗</small></div></div></div></div>
<div class="dg"><h3>Cover letter: YOU – ME – ME – US</h3><p class="hint">Handout structure.</p>
<div class="bz-grid"><div class="bz-card"><span class="en">§1 · you</span><b>Why this company and job</b>values, sector, work abroad<small>The fact that X prides itself on… appeals to me</small></div><div class="bz-card"><span class="en">§2 · me</span><b>Who I am</b>+ how and when I learned of the job<small>I am writing to apply for… advertised on…</small></div><div class="bz-card"><span class="en">§3 · me</span><b>Why I am suitable</b>qualities + evidence<small>My experience in… makes me an ideal candidate</small></div><div class="bz-card" style="border-top-color:var(--ink)"><span class="en">§4 · us</span><b>Interview + thanks</b><small>I would welcome the opportunity to… I look forward to hearing from you.</small></div></div></div>
<div class="dg"><h3>CV sections</h3><p class="hint">Typical order on a one-page CV.</p>
<div class="funnel"><div style="width:100%"><b>Contact information</b></div><div style="width:94%"><b>Personal statement / career objective</b><small>tailored to the job</small></div><div style="width:88%"><b>Education and qualifications</b></div><div style="width:82%"><b>Professional experience</b><small>+ voluntary work</small></div><div style="width:76%"><b>Skills</b><small>IT · languages</small></div><div style="width:70%"><b>Interests</b><small>extracurricular activities</small></div><div style="width:64%"><b>References</b></div></div></div>`,
extraTabs:[
TRI([
{title:'Opening ↔ closing',cats:['Yours sincerely,','Yours faithfully,','Kind regards,'],items:[
 {t:'Dear Ms Millar,',c:0},{t:'Dear Sir or Madam,',c:1},{t:'Dear Madam,',c:1},{t:'Dear Mr Smith,',c:0},{t:'To whom it may concern,',c:1},{t:'Dear Sirs,',c:1},{t:'Dear John, (first-name terms)',c:2},{t:'Dear Mrs Turner,',c:0}]},
{title:'Formal or informal?',cats:['Formal','Informal'],items:[
 {t:'require',c:0},{t:'get in touch with',c:1},{t:'regarding',c:0},{t:'boss',c:1},{t:'ensure',c:0},{t:'make sure',c:1},{t:'demonstrate',c:0},{t:'ask for',c:1},{t:'provide you with',c:0},{t:'want',c:1},{t:'further information',c:0},{t:'talk about',c:1}]},
{title:'Which paragraph of the cover letter? (handout)',cats:['§1 YOU','§2 ME (who)','§3 ME (suitability)','§4 US'],items:[
 {t:'The fact that your company prides itself on its sustainability appeals to me.',c:0},
 {t:'I am a first-year student at IESEG and saw your advertisement on Employment 4 Students.',c:1},
 {t:'As treasurer of a student association, I managed a budget of €5,000: I am accurate with figures.',c:2},
 {t:'I would welcome the opportunity to discuss my application at an interview.',c:3},
 {t:'Thank you for considering my application.',c:3},
 {t:'Working at festivals across Europe would let me combine my interests with this placement.',c:0}]},
{title:'Good CV practice?',cats:['Do','Don’t'],items:[
 {t:'One page only',c:0},{t:'A photo and your age on a CV for the UK',c:1},{t:'Tailor your personal statement to each job',c:0},{t:'Use Comic Sans or Papyrus',c:1},{t:'Exaggerate your level in a language',c:1,w:'A CV must be truthful.'},{t:'Check every word for spelling mistakes',c:0},{t:'The same CV for all applications',c:1},{t:'Typed and easy to read',c:0}]},
{title:'British or American?',cats:['British','American'],items:[
 {t:'CV',c:0},{t:'résumé',c:1},{t:'Yours faithfully,',c:0},{t:'Yours truly,',c:1},{t:'30/12/2017',c:0},{t:'12/30/2017',c:1},{t:'labour',c:0},{t:'Sincerely,',c:1},{t:'Managing Director',c:0},{t:'Gentlemen:',c:1}]}
],'Sorting & matching'),
EFB.GAP([
{title:'What is a cover letter?',bank:['business','complement','cover letter','CV','employer','interview','introduction','persuade','position','well-focused'],items:[
 {s:'A ___ gives information about your qualifications and experience, whereas a ___ explains why you want the job.',a:['CV','cover letter']},
 {s:'A cover letter should ___, not duplicate, your CV.',a:['complement']},
 {s:'Its main purpose is to ___ the reader to read your CV and consider you for the vacant ___.',a:['persuade','position']},
 {s:'It is often your earliest written contact with a potential ___.',a:['employer']},
 {s:'A well-written, ___ cover letter will help you to get that all-important ___.',a:['well-focused','interview']},
 {s:'It follows the guidelines for all ___ letters: an ___, a main body and a final paragraph.',a:['business','introduction']}]},
{title:'Formal language',items:[
 {s:'I am writing in response to our telephone conversation on 9th May ___ the secretarial vacancy. (about)',a:['concerning|regarding']},
 {s:'I am currently ___ for suitable ___ in the electronics field. (looking · work)',a:['searching','employment']},
 {s:'…where I could ___ my skills in ___ detail. (show · more)',a:['demonstrate','greater|further']},
 {s:'I would be happy to ___ you ___ further references. (give)',a:['provide','with']},
 {s:'Should you ___ any ___ information, please do not hesitate to ___ me. (need · extra · get in touch with)',a:['require','additional|further','contact']}]},
{title:'Correct the spelling (one word per blank)',items:[
 {s:'In my prevous job → In my ___ job',a:['previous']},{s:'I was responsable for → I was ___ for',a:['responsible']},
 {s:'my bosses’ correspondance → my bosses’ ___',a:['correspondence']},{s:'arrangeing apointments → ___ ___',a:['arranging','appointments']},
 {s:'studing abraod → ___ ___',a:['studying','abroad']},{s:'my foriegn langage skills → my ___ ___ skills',a:['foreign','language']},
 {s:'my strenghts → my ___',a:['strengths']},{s:'an assistent in the personal department → an ___ in the ___ department',a:['assistant','personnel']},
 {s:'my main acheivement → my main ___',a:['achievement']},{s:'when I lead a project witch focussed on… → when I ___ a project ___ ___ on…',a:['led','which','focused']},
 {s:'startegic buisness planing → ___ ___ ___',a:['strategic','business','planning']}]},
{title:'Personal statements',bank:['confidently and effectively','skills','internship','graduate','tight deadlines','well-organised','problem-solving'],items:[
 {s:'Recent ___ of IESEG with a qualification in business, eager to learn and apply new ___ in the finance field.',a:['graduate','skills']},
 {s:'Strengths include data collection and analysis, ___, organizing, planning and the ability to meet ___.',a:['problem-solving','tight deadlines']},
 {s:'Looking for a 6-month ___ starting June 2017 as financial analyst.',a:['internship']},
 {s:'Professional, ___ business graduate. Communicates ___ at all levels.',a:['well-organised|well-organized','confidently and effectively']}]},
{title:'Key phrases',items:[
 {s:'I look forward ___ hearing from you.',a:['to']},{s:'I am writing to apply ___ the position of sales assistant.',a:['for']},
 {s:'Please do not ___ to contact me if you require further information.',a:['hesitate']},{s:'My experience in retail makes me an ideal ___ for the position.',a:['candidate']},
 {s:'I would be well ___ to the position because I speak three languages.',a:['suited']},{s:'Please find ___ my CV.',a:['attached|enclosed']}]}
],'Gap-fill exercises'),
APPTAB('The letter is the one from the course (“Letter – Correct the mistakes”), answering the Class 1 Personnel job ad. The corrected version below is a proposal that keeps Jeanne’s ideas and follows the handout layout.',`
<h3 class="ex-h">Corrected application letter (proposal)</h3>
<div class="box ex"><p>Jeanne Dupont<br>1 rue de la Liberté<br>75001 Paris, France<br>+33 (0)6 55 66 77 88<br>jeanne.dupont@ieseg.fr</p>
<p>1 November 2020</p>
<p>Ms Rosanna Millar<br>Class 1 Personnel<br>2nd Floor, Ashley House<br>86–94 Houndslow High Street<br>Houndslow TW3 1NH<br>United Kingdom</p>
<p><b>Re: Application for bar and waiting staff, ref. E02230410, advertised on the Employment 4 Students website</b></p>
<p>Dear Ms Millar,</p>
<p>I am writing to apply for the position of bar and waiting staff advertised on the Employment 4 Students website. Working at festivals, conferences and premieres in cities such as London, Amsterdam and Berlin particularly appeals to me, as I plan to develop international events and conferences in the future.</p>
<p>I am currently a first-year student at IESEG School of Management in France. As part of my studies I must gain work experience over the summer, and I will be available from 21 June to 18 August.</p>
<p>I believe I have the skills you are looking for. As you will see from my enclosed CV, I worked as a waitress in a busy restaurant last summer, where I learnt to stay calm and accurate under pressure, especially when handling payments. When I am part of a team, I always listen to my colleagues’ point of view and look for compromises, and I can also work effectively alone to meet deadlines. I speak fluent English, which would help me serve international guests.</p>
<p>I would welcome the opportunity to discuss my application with you at an interview. Thank you for considering my application. I look forward to hearing from you.</p>
<p>Yours sincerely,</p><p><i>(signature)</i><br>Jeanne Dupont</p><p>Enc: CV</p></div>
${SOL('What changed and why',`<ul><li>Addressed to the named contact → <b>Dear Ms Millar … Yours sincerely</b>.</li><li>Unambiguous date, country added to both addresses.</li><li>Order: why the job/company → who I am and availability → suitability with <b>evidence</b> (the restaurant job is an example to adapt to your own experience) → interview and thanks.</li><li>Age removed; <b>Enc: CV</b> added; vague adjectives (“motivated and dynamic”, “perfectionist”) replaced by facts.</li></ul>`)}`)
]};
(function(){
const F=window.FICHE;
F.flashcards=[
{tag:'Email',q:'The 6 parts of a business email',a:'Subject line · salutation · opening line/purpose · body · closing line/call to action · sign-off and signature.'},
{tag:'Email',q:'5 common email mistakes',a:'Informal language · no subject line · poor formatting · typos and grammar errors · lack of clarity or purpose.'},
{tag:'Email',q:'A good subject line',a:'Clear and specific: “Meeting Request: Thursday at 10 AM” – not “Hi” or “Question”.'},
{tag:'Email',q:'Opening line of a formal email',a:'I hope this message finds you well. I am writing to inquire about / to request…'},
{tag:'Email',q:'Two closing lines / calls to action',a:'I look forward to your response. · Please let me know if you need any additional information.'},
{tag:'Salutations',q:'Dear Sir or Madam → ?',a:'<b>Yours faithfully,</b> (US: Yours truly,)'},
{tag:'Salutations',q:'Dear Ms Smith → ?',a:'<b>Yours sincerely,</b> (US: Sincerely,)'},
{tag:'Salutations',q:'Ms vs Mrs vs Miss',a:'<b>Ms</b>: marital status unknown · <b>Mrs</b>: married · <b>Miss</b>: single.'},
{tag:'Salutations',q:'Several unknown people / a department',a:'Dear Sirs, (US: Gentlemen:) → Yours faithfully.'},
{tag:'Salutations',q:'When can you use “Kind regards”?',a:'With people you are on <b>first-name terms</b> with: informal, not for a cover letter.'},
{tag:'UK/US',q:'CV in American English',a:'résumé / resume (and cover letter vs UK covering letter).'},
{tag:'UK/US',q:'Date formats',a:'UK <b>DD/MM/YYYY</b> (30 December 2017) · US <b>MM/DD/YYYY</b> (December 30th, 2017).'},
{tag:'Cover letter',q:'CV vs cover letter',a:'CV: qualifications and experience · cover letter: <b>why you want the job</b>; it complements, not duplicates, the CV.'},
{tag:'Cover letter',q:'Main purpose of a cover letter',a:'To <b>persuade</b> the reader to read your CV and consider you for the position (→ get an interview).'},
{tag:'Cover letter',q:'6 tips from the PPT',a:'Specific person · short and to the point · refer to your enclosed CV · enthusiasm · what you can contribute · hand-sign it.'},
{tag:'Cover letter',q:'Handout structure of the body',a:'§1 <b>YOU</b> (why this job/company) · §2 <b>ME</b> (who I am, how I heard) · §3 <b>ME</b> (suitability + evidence) · §4 <b>US</b> (interview, thanks).'},
{tag:'Cover letter',q:'What comes after the signature?',a:'Your printed name and <b>Enclosures</b> (Enc: CV).'},
{tag:'Cover letter',q:'US vs UK cover letter tone',a:'US: direct, assertive, results with figures · UK: measured, understated · France: Vous–Moi–Nous, diplomatic.'},
{tag:'Phrases',q:'Say where you saw the job',a:'I am writing to apply for the position of… which was advertised on (website) on (date).'},
{tag:'Phrases',q:'Ask for an interview',a:'I would welcome the opportunity to discuss my application with you at an interview.'},
{tag:'Phrases',q:'Language levels',a:'I have an <b>excellent command</b> of English · a <b>working knowledge</b> of Spanish · my <b>mother tongue</b> is French.'},
{tag:'Formal',q:'Formal: about · need · give',a:'concerning/regarding · require · provide sb with.'},
{tag:'Formal',q:'Formal: get in touch with · show · talk about',a:'contact · demonstrate · discuss.'},
{tag:'Formal',q:'Formal: tell · ask for · boss · job',a:'inform · request · employer · employment.'},
{tag:'CV',q:'What makes a good CV (5)',a:'Typed · mistake-free · clear and easy to read · one page · truthful (+ tailored).'},
{tag:'CV',q:'Typical CV sections',a:'Contact details · personal statement · education · professional experience · skills (IT, languages) · interests · references.'},
{tag:'CV',q:'What not to put on a UK/US CV',a:'Photo, age/date of birth, marital status… (anti-discrimination rules).'},
{tag:'CV',q:'Personal statement',a:'A brief statement of the type of person you are, your skills and achievements, at the top of the CV: strengths + what you want + when. Tailored.'},
{tag:'Spelling',q:'Correct: responsable · correspondance · acheivement · buisness',a:'responsible · correspondence · achievement · business.'},
{tag:'Spelling',q:'personal vs personnel',a:'<b>personal</b>: private · <b>personnel</b>: staff (the personnel department = HR).'},
{tag:'Pronunciation',q:'Stress: recruitment · enclose · correspondence',a:'re<b>CRUIT</b>ment · en<b>CLOSE</b> · corre<b>SPON</b>dence.'},
{tag:'Pronunciation',q:'Stress: demonstrate · interpersonal · sustainability',a:'<b>DEM</b>onstrate · inter<b>PER</b>sonal · sustaina<b>BIL</b>ity.'}
];
const Q=(q,o,a,e)=>({q,o,a,e});
const S=[
{name:'Part 1',desc:'Business emails, salutations and closings',q:[
Q('Which is the best subject line?',['Hi, a quick question about something','Question about the thing we discussed','Follow-up on Proposal Submission','Important!!!'],2,'Clear and specific.'),
Q('“Dear Sir or Madam,” is closed with:',['Yours sincerely,','Yours faithfully,','Kind regards,','Best wishes,'],1,''),
Q('“Dear Ms Turner,” is closed with:',['Yours faithfully,','Yours sincerely,','Cheers,','Yours truly faithfully,'],1,''),
Q('You don’t know the woman’s marital status. You write:',['Dear Mrs Smith,','Dear Miss Smith,','Dear Ms Smith,','Dear Madam Smith,'],2,''),
Q('“Kind regards” is appropriate when:',['You write to “Dear Sir or Madam” in a formal letter','You are on first-name terms with the reader','You apply for a job with a formal cover letter','You write to a government office'],1,''),
Q('The call to action comes in the:',['subject line','salutation','closing line','signature'],2,''),
Q('In American English, “Yours faithfully” becomes:',['Yours truly,','Sincerely yours faithfully,','Faithfully,','Regards truly,'],0,''),
Q('A US date written 12/30/2017 means:',['12 March 2017','30 December 2017','December 12th','It is not a valid date'],1,'MM/DD/YYYY.')]},
{name:'Part 2',desc:'Cover letter and formal language',q:[
Q('A cover letter should ___ your CV.',['duplicate','complement','replace','summarize word for word'],1,''),
Q('The main purpose of a cover letter is to:',['List all your grades and diplomas since secondary school','Persuade the reader to read your CV and consider you','Ask for a higher salary than the one in the advert','Describe your family'],1,''),
Q('In the handout structure, paragraph 4 (“US”) contains:',['Your education, diplomas and professional experience','Your availability for an interview and thanks','Why you like the company','How and when you heard about the job advertisement'],1,''),
Q('“Enc: CV” at the end of a letter means:',['the CV is enclosed','the CV is coming later','the letter is encrypted','the CV is not needed'],0,''),
Q('Formal equivalent of “get in touch with”:',['contact','reach out to me','ping','touch base'],0,''),
Q('Formal equivalent of “about”:',['regarding','around','approximately','on top of'],0,''),
Q('“I look forward to ___ from you.”',['hear','hearing','be hearing','heard'],1,'look forward to + -ing.'),
Q('“I have a ___ knowledge of Spanish.” (intermediate)',['working','worked','work','workable'],0,'')]},
{name:'Part 3',desc:'CV, personal statement, UK/US and spelling',q:[
Q('CV stands for:',['curriculum vitae','career value','certified vitae','course vitae'],0,''),
Q('According to the course, a good CV is:',['Two to three pages long','One page, typed and mistake-free','Handwritten to look personal','The same for every application'],1,''),
Q('The personal statement is placed:',['at the end of the CV','at the top of the CV','in the cover letter only','on the back of the page'],1,''),
Q('Which is correctly spelt?',['responsable','responsible','responsibel','responssible'],1,''),
Q('Which is correctly spelt?',['achievement','acheivement','achievment','acheivment'],0,''),
Q('The department that deals with staff is the ___ department.',['personal','personnel','personel','personnal'],1,''),
Q('Which font does the course list among the WORST for a CV?',['Garamond','Calibri','Comic Sans','Georgia'],2,''),
Q('Where is the stress in “recruitment”?',['RE-cruit-ment','re-CRUIT-ment','re-cruit-MENT','RE-CRUIT-ment'],1,'')]}
];
const FINAL=[
Q('Which part of an email says why you are writing?',['the sign-off','the opening line','the signature','the subject line only'],1,''),
Q('“To whom it may concern” is used when:',['you know the reader very well','the name and gender are unknown','you write to a friend','you reply to a colleague'],1,''),
Q('After “Dear Mr Smith,” in the US you can close with:',['Sincerely,','Yours faithfully,','Cheers,','Love,'],0,''),
Q('Which tip comes from the cover letter PPT?',['Don’t forget to hand-sign the letter','Use the same letter for every job','Copy your CV into the letter','Write at least two pages'],0,''),
Q('Formal equivalent of “need”:',['require','want to have','got to','lack of'],0,''),
Q('Formal equivalent of “show”:',['demonstrate','display off','point out to','tell about'],0,''),
Q('“I would be happy to provide you ___ further references.”',['of','with','for','by'],1,''),
Q('“Should you ___ any further information, please contact me.”',['require','requiring','required','to require'],0,'Inversion of “If you require…”.'),
Q('The “Vous–Moi–Nous” model is:',['the standard US model','a French convention','a British law','used only in emails'],1,''),
Q('A UK cover letter is usually:',['assertive and full of self-promotion','measured and understated','written in the first person plural','informal and chatty'],1,''),
Q('What should NOT appear on a CV sent to the UK?',['Your education','Your age and photo','Your work experience','Your language skills'],1,''),
Q('A personal statement for an internship must include:',['the names and jobs of your parents and family','your availability and the length of the internship','your salary expectations and preferred working hours','your full address history'],1,''),
Q('Correct the spelling: “correspondance”',['correspondence','corespondence','correspondanse','correspondense'],0,''),
Q('In British English, CV; in American English:',['résumé','vitae','career sheet','profile letter'],0,''),
Q('Where is the stress in “interpersonal”?',['IN-ter-per-son-al','in-TER-per-son-al','in-ter-PER-son-al','in-ter-per-SON-al'],2,'')
];
window.__SERIES=S.concat([{name:'Final MCQ',desc:'The whole module · '+FINAL.length+' questions',q:FINAL}]);
window.__SERIES.forEach((s,si)=>s.q.forEach((q,j)=>{const T=(j+si)%q.o.length;if(T===q.a)return;const o=q.o.slice();[o[q.a],o[T]]=[o[T],o[q.a]];q.o=o;q.a=T;}));
F.qcm=FINAL;
})();

;return window.FICHE;})();F.ess=ESS["efb-3"]||null;F.essMeta={"course": "English for business", "label": "Module 3", "title": "Business Writing"};F.nb=NB["efb-3"]||null;F.qcmSeries=window.__SERIES;F.mixName="Random mix";return F;};
CH["efb-4"]=function(){const F=(function(){window.__SC=undefined;window.__TRI=undefined;window.FICHE=undefined;window.__SERIES=undefined;
window.FICHE={id:'efb4',
sections:[
{id:'succ',title:'Defining success',html:`
<div class="def"><b>Success</b> (Oxford Dictionary): “the <mark class="k">accomplishment of an aim or purpose</mark>” · “the <b>attainment</b> of fame, wealth, or social status” · “a person or thing that <b>achieves</b> desired aims or <b>attains</b> fame, wealth, etc.”</div>
<p>Discussion themes: your personal <b>ambitions</b>, whether it is important to have ambitions, what makes people successful, how to <b>measure success</b> (money, fame, happiness, impact, balance), the disadvantages of being successful.</p>
<h3>Success adjectives and their nouns</h3>
<div class="tbl"><table><thead><tr><th>Adjective</th><th>Noun</th><th>Adjective</th><th>Noun</th></tr></thead><tbody>
<tr><td>ambitious</td><td><mark class="k">ambition</mark></td><td>imaginative</td><td><mark class="k">imagination</mark></td></tr>
<tr><td>charismatic</td><td><mark class="k">charisma</mark></td><td>intelligent</td><td>intelligence</td></tr>
<tr><td>confident</td><td>confidence</td><td>intuitive</td><td><mark class="k">intuition</mark></td></tr>
<tr><td>creative</td><td><mark class="k">creativity</mark></td><td>lucky</td><td>luck</td></tr>
<tr><td>dedicated</td><td>dedication</td><td>motivated</td><td>motivation</td></tr>
<tr><td>determined</td><td>determination</td><td>passionate</td><td>passion</td></tr>
<tr><td>driven</td><td><mark class="k">drive</mark></td><td>persistent</td><td><mark class="k">persistence</mark></td></tr>
<tr><td>energetic</td><td>energy</td><td>ruthless</td><td><mark class="k">ruthlessness</mark></td></tr>
<tr><td>enthusiastic</td><td><mark class="k">enthusiasm</mark></td><td>talented</td><td>talent</td></tr>
<tr><td>focused</td><td>focus</td><td>tough</td><td><mark class="k">toughness</mark></td></tr></tbody></table></div>
<div class="box plus"><b class="t">Complement · the other adjectives on the slide</b>persevering (perseverance) · resilient (resilience) · adaptable (adaptability) · disciplined (discipline) · adventurous · daring · hard-working · good-looking · clever · considerate (thoughtful towards others) · generous (generosity) · rich. <b>Ruthless</b> = ready to hurt others to get what you want (negative!); <b>driven</b> = strongly motivated to succeed.</div>
<div class="box piege"><b class="t">Spelling traps</b>enthusia<b>sm</b> · persist<b>ence</b> (not -ance) · charism<b>a</b> · intuit<b>ion</b> · ambit<b>ion</b> · determinat<b>ion</b> · creativ<b>ity</b>.</div>`},
{id:'grit',title:'Grit: Angela Duckworth',html:`
<div class="def"><b>Grit</b>: “a combination of <mark class="k">passion and perseverance</mark> for a singularly important goal” (Angela Duckworth, professor of psychology at the University of Pennsylvania). It is <b>passionate persistence over time</b>, more than ambition: the perseverance to stick at short-term hurdles while aiming for a bigger, <b>long-term goal</b>.</div>
<h3>The TED talk “Grit: the power of passion and perseverance” (quiz answers)</h3>
<ol><li>As a maths teacher in New York City public schools, she concluded that <b>intelligence doesn’t necessarily lead to success</b>: less intelligent students could still be very successful (IQ was not the only difference).</li><li>She became a <b>psychologist</b> and studied children and adults in challenging situations (West Point military academy, the National Spelling Bee, teachers in tough neighbourhoods, sales people) to see who succeeded.</li><li>A person with grit is <b>willing to work hard to achieve long-term goals even in very challenging circumstances</b> (“living life like it’s a marathon, not a sprint”).</li><li><mark class="k">Growth mindset</mark> (Carol Dweck): the belief that the ability to learn is not fixed and can <b>change with effort</b>. Children with a growth mindset are more likely to build grit because they believe failure is not permanent.</li><li>“We need to be gritty about getting our kids grittier”: we must <b>work hard and persevere</b> in the difficult task of finding out what makes children gritty.</li></ol>
<h3>The article “Win at life (this woman knows how)” (Red, June 2016)</h3>
<ul><li>Duckworth’s TED talk had been watched by over <b>eight million</b> people; her book <i>Grit: The Power of Passion and Perseverance</i> was praised by Arianna Huffington and Malcolm Gladwell.</li><li>Key finding: grit almost always wins over <b>natural talent</b> and moderate drive. “The correlation between talent and effort is <b>zero</b>.”</li><li>Her story: child of Chinese immigrants, her father said she was no genius; Harvard, a Master’s in neuroscience at Oxford, a PhD; <b>MacArthur Fellowship</b> (“genius grant”) in 2013. At 27 she left management consultancy to teach maths.</li><li>Our society (talent shows such as <i>The X Factor</i>) over-emphasises talent: people give up too early because they think talent matters so much.</li><li>The <mark class="k">four keys to grit</mark>: <b>Interest</b> (passion for what you do) · <b>Practice</b> (work on your weaknesses again and again) · <b>Purpose</b> (believing your work matters) · <b>Hope</b> (keep going when you are knocked down).</li><li>How to grow your grit: understand how your work benefits others; <b>have hope</b> (even the grittiest fail: be upset, then start again); <b>lean on your loved ones</b> for support, challenge and honest feedback.</li><li>Grit works in all areas of life, not just careers. Its darker side: obsession (“it’s a pre-occupation”). None of the 301 people interviewed wanted to be <b>less</b> gritty.</li><li>Beyoncé example: discipline learnt running in Parkwood (her “park”) → the name of her brand Ivy Park.</li></ul>
<h3>The Short Grit Scale (8 items)</h3>
<p>Items 2, 4, 7, 8 (setbacks don’t discourage me, I am a hard worker, I finish whatever I begin, I am diligent) score <b>5 → 1</b> from “very much like me” to “not like me at all”; items 1, 3, 5, 6 (distracted by new ideas, lose interest, change goals, difficulty keeping focus) are <b>reversed</b> (1 → 5). Add the points and <b>divide by 8</b>: 5 = extremely gritty, 1 = not at all gritty (Duckworth &amp; Quinn, 2009). Try it in the “Grit scale” tab.</p>`},
{id:'rsj',title:'Richard St John: 8 secrets of success',html:`
<p>Video exercise: Richard St John’s TED talk. He wanted to answer the question <b>“What really leads to success?”</b> and carried out around <b>500 interviews</b> with successful people over about ten years.</p>
<div class="bz-grid">
<div class="bz-card"><b>Passion</b>Do it for love, not money.</div><div class="bz-card"><b>Work</b>Work hard (and have fun).</div><div class="bz-card"><b>Good</b>Get good at something: practise.</div><div class="bz-card"><b>Focus</b>Focus on one thing.</div>
<div class="bz-card"><b>Push</b>Push yourself, physically and mentally.</div><div class="bz-card"><b>Serve</b>Serve others something of value.</div><div class="bz-card"><b>Ideas</b>Listen, observe, ask, solve problems.</div><div class="bz-card"><b>Persist</b>Persist through failure and CRAP (criticism, rejection, assholes, pressure).</div></div>
<div class="box plus"><b class="t">Complement</b>The handout leaves the answers blank: the eight words above are those of the talk “8 secrets of success” (2005). Notice how close <b>Persist + Passion</b> is to Duckworth’s grit.</div>`},
{id:'lead',title:'Leaders and leadership quotes',html:`
<p>Discussion: famous leaders, why they are successful, their positive <b>attributes</b>.</p>
<div class="tbl"><table><thead><tr><th>Quote</th><th>Author (as on the slide)</th><th>Idea</th></tr></thead><tbody>
<tr><td>“If your actions inspire others to dream more, learn more, do more and become more, you are a leader.”</td><td>John Quincy Adams</td><td>Leadership = <b>inspiring</b> others</td></tr>
<tr><td>“Effective leadership is not about making speeches or being liked; leadership is defined by results not attributes.”</td><td>Peter Drucker</td><td>Leadership = <b>results</b></td></tr>
<tr><td>“Good leadership consists of showing average people how to do the work of superior people.”</td><td>John D. Rockefeller</td><td>Leadership = <b>developing</b> people</td></tr>
<tr><td>“No man will ever make a great leader who wants to do it all himself or get all the credit for doing it.”</td><td>Andrew Carnegie</td><td>Leadership = <b>delegating</b> and sharing credit</td></tr></tbody></table></div>
<div class="box plus"><b class="t">Nuance</b>The first quote is widely attributed to John Quincy Adams, but no historical source confirms it. Quote it “as attributed to” him in an essay.</div>`},
{id:'styles',title:'Leadership styles',html:`
<div class="tbl"><table><thead><tr><th>Style</th><th>Description (handout)</th></tr></thead><tbody>
<tr><td><mark class="k">Coach</mark></td><td>Quickly recognizes team members’ <b>strengths, weaknesses and motivations</b> to help each individual improve; sets goals, gives <b>regular feedback</b> and challenging projects to promote growth.</td></tr>
<tr><td><mark class="k">Visionary</mark></td><td>Powerful ability to <b>drive progress and initiate periods of change</b> by inspiring employees and earning trust for new ideas; builds a strong organizational bond and fosters confidence.</td></tr>
<tr><td><mark class="k">Autocratic</mark> (authoritarian)</td><td>Focused almost entirely on <b>results and efficiency</b>; makes decisions alone or with a small trusted group and expects employees to do exactly what they are asked – like a <b>military commander</b>.</td></tr>
<tr><td><mark class="k">Laissez-faire</mark> (hands-off, delegating)</td><td>The opposite of autocratic: <b>delegates</b> many tasks and provides <b>little to no supervision</b>, so has more time for other projects.</td></tr>
<tr><td><mark class="k">Democratic</mark> (participative)</td><td><b>Asks for input</b> and considers feedback from the team before deciding; credited with higher <b>employee engagement</b> and workplace satisfaction.</td></tr>
<tr><td><mark class="k">Transformational</mark></td><td>Clear communication, <b>goal-setting</b> and employee <b>motivation</b>; often associated with <b>charismatic</b> leadership; driven by a commitment to organizational objectives.</td></tr>
<tr><td><mark class="k">Transactional</mark></td><td>Focused on <b>performance</b>; predetermined <b>incentives</b> – usually <b>monetary rewards</b> for success and <b>disciplinary action</b> for failure; also mentorship, instruction and training to reach goals.</td></tr></tbody></table></div>
<div class="box piege"><b class="t">Don’t confuse</b><b>Visionary</b> = change, new ideas, the future · <b>Transformational</b> = goals + motivation + charisma · <b>Transactional</b> = rewards and punishments (a “transaction”) · <b>Coach</b> = develops individuals.</div>
<h3>“What type of leader are you?” quiz (PPT)</h3>
<p>12 questions, A = 1 point, B = 2 points, C = 3 points. Take it in the “Leadership style quiz” tab.</p>
<div class="tbl"><table><thead><tr><th>Score</th><th>Style</th><th>Strengths</th><th>Risks</th></tr></thead><tbody>
<tr><td><b>12–20</b></td><td><b>Authoritarian / autocratic</b>: you tell people what you want, when and how</td><td>Works well in a <b>crisis</b>, when a task must be done quickly</td><td>Demoralizes and demotivates people; high <b>absenteeism</b> and staff <b>turnover</b>; stifles innovation and creativity</td></tr>
<tr><td><b>21–27</b></td><td><b>Democratic / participative</b>: you set the parameters and have the final say, but involve the team</td><td>Builds <b>trust</b>; people feel engaged and valued</td><td>Slow in high-pressure situations needing a fast turnaround; hard if you dislike disagreement</td></tr>
<tr><td><b>28–36</b></td><td><b>Delegating / laissez-faire</b>: free rein to the team</td><td>Ideal with highly <b>skilled and motivated</b> people, trusted contractors and freelancers</td><td>Can backfire catastrophically with inexperienced or untrustworthy people, or if you lose sight of what is going on</td></tr></tbody></table></div>`},
{id:'skills',title:'Leadership skills test (answers)',html:`
<ol><li>An important quality of a good leader: <b>leading by example</b>.</li><li>Handling conflict: <b>listen to both sides and mediate fairly</b>.</li><li>Communicating expectations: <b>be clear and direct</b>.</li><li>Building trust: <b>keep promises and be consistent</b>.</li><li>Why delegate? <b>To allow team growth and manage the workload</b>.</li><li>After a mistake: <b>admit it and learn from it</b>.</li><li>Motivating the team: <b>recognize achievements and provide encouragement</b>.</li><li><mark class="k">Active listening</mark>: <b>paying full attention and responding thoughtfully</b>.</li><li>Decision-making: <b>involve the team and consider their input</b>.</li><li><mark class="k">Emotional intelligence</mark> matters because <b>it helps leaders control and understand emotions</b>.</li></ol>`},
{id:'cont2',title:'CONT2 · Successful leader presentation',html:`
<ul><li>Groups of <b>4</b>, <b>15 minutes</b>, slides compulsory (PowerPoint or Canva), <b>session 9</b>, <b>21%</b> of the final grade. Formal presentation: dress professionally.</li><li>Content: <b>brief</b> background on the person · why you chose them · why they are considered a successful leader · their <b>leadership style</b> · the personal characteristics behind that style · <b>a related graph</b> that must be commented on.</li><li>AI = a tool for ideas only; fact-check with reliable sources; a <b>Sources page</b> is required (−5 points without it).</li><li>Rule of 6, relevant images, notecards with bullet points or no notes (reading full sentences → grade below 10), no phone notes (−5 points).</li></ul>`},
{id:'case',title:'Case study: Kensington United (Market Leader, unit 4)',html:`
<p><b>Background</b>: Kensington United is one of the great success stories of English football: second in the Premier Division, third round of the European Champions League, over 40,000 spectators at home matches, adored Italian manager <b>Marco Conti</b>, and a commercial success. Reasons: a clear strategy from the start, young players from the club’s <b>youth training scheme</b>, one or two carefully chosen foreign players.</p>
<p><b>Current situation</b>: the four-year <b>sponsorship deal</b> with an insurance company is about to finish. Commercial Director <b>Ingrid Tauber</b> is negotiating a better deal with <b>Universal Communications plc</b>, a media group interested in the club’s fame (4 million fans in the UK, 40 million in Asia; a friendly match in India; a TV audience of 250 million in China) to boost sales of its mobile phones in Asia.</p>
<p><b>Negotiation agenda</b>: total value of the contract · timing of payments · advertising · control of players and club activities · control of spectators · official supplier of football boots · other commercial opportunities · fringe benefits for players · other points.</p>
<div class="box ex"><b class="t">Writing task</b>If the negotiation succeeded: a <b>press release</b> outlining the main points and benefits of the agreement, in a tone that expresses <b>pleasure and optimism</b>. If it failed: a <b>letter to your opposite number</b> expressing <b>regret</b> that you could not make a deal, saying you might reopen negotiations in the future because there could be areas of mutual benefit. Model answers are in the Mock exam chapter.</div>`},
{id:'pron',title:'Pronunciation · Module 4',html:`
${EFB.PRON([
['ambitious','/æmˈbɪʃ.əs/','am-BI-tious (2nd)','She is very ambitious and wants to become CEO.'],
['charisma','/kəˈrɪz.mə/','cha-RIS-ma (2nd)','Her natural charisma makes people follow her.'],
['charismatic','/ˌkær.ɪzˈmæt.ɪk/','cha-ris-MA-tic (3rd)','A charismatic leader can inspire a whole team.'],
['determined','/dɪˈtɜː.mɪnd/','de-TER-mined (2nd)','He was determined to finish on time.'],
['persistence','/pəˈsɪs.təns/','per-SIS-tence (2nd)','Her persistence helped her overcome obstacles.'],
['transformational','/ˌtræns.fəˈmeɪ.ʃən.əl/','trans-for-MA-tion-al (3rd)','The CEO showed transformational leadership.'],
['autocratic','/ˌɔː.təˈkræt.ɪk/','au-to-CRAT-ic (3rd)','An autocratic leader decides alone.'],
['delegate (verb)','/ˈdel.ɪ.ɡeɪt/','DEL-e-gate (1st)','A good leader knows when to delegate.'],
['visionary','/ˈvɪʒ.ən.ri/ (UK) · /ˈvɪʒ.ə.ner.i/ (US)','VI-sion-ar-y (1st)','She is a visionary leader.'],
['enthusiasm','/ɪnˈθjuː.zi.æz.əm/','en-THU-si-asm (2nd)','His enthusiasm motivates the entire team.']])}
<div class="box plus"><b class="t">Correction of the handout</b>For <i>ambitious</i> the handout writes /ˈæm.bɪ.ʃəs/ (stress mark on the 1st syllable) while saying the stress is on the 2nd: the correct transcription is <b>/æmˈbɪʃ.əs/</b>. <i>Transformational</i> is stressed on the 3rd syllable written “-ma-” (trans-for-<b>MA</b>-tion-al), whatever count you use. Delegate as a <b>noun</b> (a representative) is /ˈdel.ɪ.ɡət/.</div>`}
],
diagrams:`
<div class="dg"><h3>The leadership-style spectrum (PPT quiz)</h3><p class="hint">From the leader deciding everything to the team deciding everything.</p>
<div class="ipo"><div class="node acc"><b>Autocratic</b><small>12–20 points · tells · crisis · risk: turnover, no innovation</small></div><div class="arrow">↔</div><div class="node"><b>Democratic</b><small>21–27 · involves the team, final say · trust · slow under pressure</small></div><div class="arrow">↔</div><div class="node dark"><b>Laissez-faire</b><small>28–36 · free rein · skilled, motivated teams · can backfire</small></div></div></div>
<div class="dg"><h3>Seven leadership styles in one word</h3><p class="hint">The key word that identifies each description.</p>
<div class="bz-grid">
<div class="bz-card"><span class="en">coach</span><b>develops individuals</b>strengths, feedback, growth</div>
<div class="bz-card"><span class="en">visionary</span><b>drives change</b>new ideas, trust, bond</div>
<div class="bz-card"><span class="en">autocratic</span><b>commands</b>results, alone, military</div>
<div class="bz-card"><span class="en">laissez-faire</span><b>lets go</b>delegates, little supervision</div>
<div class="bz-card"><span class="en">democratic</span><b>consults</b>input, engagement</div>
<div class="bz-card"><span class="en">transformational</span><b>motivates</b>goals, charisma</div>
<div class="bz-card"><span class="en">transactional</span><b>rewards / punishes</b>incentives, performance</div></div></div>
<div class="dg"><h3>Grit = passion + perseverance</h3><p class="hint">Duckworth’s four keys (article).</p>
<ol class="steps"><li><b>Interest</b><small>find the passion that comes from loving what you do</small></li><li><b>Practice</b><small>zero in on your weaknesses, again and again</small></li><li><b>Purpose</b><small>believe your work matters to others</small></li><li><b>Hope</b><small>keep going when you are knocked down</small></li></ol></div>`,
extraTabs:[
EFB.SCORE({id:'lead',label:'Leadership style quiz',intro:'<div class="box plus"><b class="t">The PPT quiz</b>Answer honestly: A = 1 point, B = 2, C = 3. On the slide, question 11 is the only one where “yes” (A) is the people-oriented answer; it is scored as printed (A = 1).</div>',
 q:[{t:'If there is serious conflict within my team:',o:['A. I remind everyone that we have goals to meet.','B. I bring my people together so that we can talk it through.','C. I let them work by themselves so that they don’t have to bother one another.']},
 {t:'I trust my team members:',o:['A. Not at all.','B. A fair amount.','C. Very much.']},
 {t:'Some of my people are highly skilled and motivated. They:',o:['A. Are subject to the same workplace strategies and processes as everyone else.','B. Often hold creative planning sessions with me.','C. Can be set free to weave their magic.']},
 {t:'The best way for me to ensure that my team meets its goals is to:',o:['A. Lead from the front.','B. Delegate often and widely.','C. Encourage participation from everyone.']},
 {t:'We have an eight-hour deadline for a project that I think requires 16 hours, so I:',o:['A. Issue instructions and deadlines to each team member.','B. Ask my team members what they feel is the fastest way to complete it.','C. Relay the deadline and let everyone get on with it.']},
 {t:'Poor performance should be:',o:['A. Punished, so that it doesn’t happen again.','B. Talked through with the individual, so that we can learn.','C. Left. It will work itself out.']},
 {t:'I need to develop and apply a new social media strategy, so I:',o:['A. Draw up the strategy myself and then sell it to the team.','B. Tell my team what the challenge is and ask for suggestions.','C. Hand over the project to my team and ask them to come back with a plan.']},
 {t:'I like to:',o:['A. Make a decision but not until I have told the team my rationale.','B. Make a decision but not until my team has had input.','C. Let my team make the decisions.']},
 {t:'I have a new starter in my team, so I:',o:['A. Sit with him until he understands the processes and the quality that I expect.','B. Invite him into team collaborative meetings.','C. Let him discover the best way of working.']},
 {t:'I think that great leaders:',o:['A. Know best. That’s why they’re leaders.','B. Are humble and understand that a team works best collectively.','C. Give their team members plenty of space to let them get on.']},
 {t:'When asked whether I like to serve my team, I:',o:['A. Say yes, wholeheartedly.','B. Am not sure.','C. Frown.']},
 {t:'I notice that a member of my team is demotivated, so I:',o:['A. Closely manage each of her tasks to ensure that she follows procedures correctly.','B. Make an extra effort to ensure that she is involved in team discussions.','C. Back off, as she probably needs some space.']}],
 result:st=>{const s=Object.values(st).reduce((n,v)=>n+v+1,0);const r=s<=20?['Authoritarian / autocratic','You rarely consult your team and tell them what you want, when and how. Works well in a crisis; used all the time it demotivates people (absenteeism, turnover) and stifles innovation.']:s<=27?['Democratic / participative','You set the parameters and have the final say, but involve the team: builds trust and engagement, but it is slow when a fast turnaround is needed.']:['Delegating / laissez-faire','You give free rein: ideal with skilled, motivated people and trusted freelancers; it can backfire with inexperienced or untrustworthy people.'];
  return '<b>Your score: '+s+' / 36</b> → <b>'+r[0]+'</b><br>'+r[1]}}),
EFB.SCORE({id:'grit',label:'Grit scale',intro:'<div class="box plus"><b class="t">Short Grit Scale (Duckworth &amp; Quinn, 2009)</b>Be honest: there are no right or wrong answers. Items marked * are scored in reverse.</div>',
 q:['New ideas and projects sometimes distract me from previous ones.*','Setbacks don’t discourage me.','I have been obsessed with a certain idea or project for a short time but later lost interest.*','I am a hard worker.','I often set a goal but later choose to pursue a different one.*','I have difficulty maintaining my focus on projects that take more than a few months to complete.*','I finish whatever I begin.','I am diligent.'].map(t=>({t,o:['Very much like me','Mostly like me','Somewhat like me','Not much like me','Not like me at all']})),
 result:st=>{const rev=[0,2,4,5];let s=0;Object.keys(st).forEach(i=>{const v=st[i];s+=rev.includes(+i)?v+1:5-v});const g=(s/8).toFixed(2);
  return '<b>Your grit score: '+g+' / 5</b> (total '+s+' ÷ 8). 5 = extremely gritty · 1 = not at all gritty. The journalist in the article scored 3.7.'}}),
TRI([
{title:'Match the leadership style',cats:['Coach','Visionary','Autocratic','Laissez-faire','Democratic','Transformational','Transactional'],items:[
 {t:'Recognizes each person’s strengths and weaknesses, gives regular feedback to help them improve',c:0},
 {t:'Drives progress and initiates periods of change by inspiring trust in new ideas',c:1},
 {t:'Focused on results and efficiency, decides alone, like a military commander',c:2},
 {t:'Delegates many tasks, provides little to no supervision',c:3},
 {t:'Asks for input and considers the team’s feedback before deciding',c:4},
 {t:'Clear communication, goal-setting and motivation, often charismatic',c:5},
 {t:'Predetermined incentives: monetary rewards for success, discipline for failure',c:6}]},
{title:'Positive or negative trait for a leader?',cats:['Usually positive','Usually negative'],items:[
 {t:'persistent',c:0},{t:'ruthless',c:1},{t:'considerate',c:0},{t:'charismatic',c:0},{t:'resilient',c:0},{t:'arrogant',c:1,w:'Not on the slide, but useful in an essay.'},{t:'dedicated',c:0},{t:'indecisive',c:1}]},
{title:'Which key to grit? (article)',cats:['Interest','Practice','Purpose','Hope'],items:[
 {t:'The passion that comes from loving what you do',c:0},{t:'Zero in on your weaknesses again and again',c:1},{t:'Believing your work matters',c:2},{t:'Learning to keep going when you are knocked down',c:3}]}
],'Sorting & matching'),
EFB.GAP([
{title:'Adjective → noun',items:[
 {s:'ambitious → ___',a:['ambition']},{s:'charismatic → ___',a:['charisma']},{s:'creative → ___',a:['creativity']},{s:'driven → ___',a:['drive']},{s:'enthusiastic → ___',a:['enthusiasm']},
 {s:'imaginative → ___',a:['imagination']},{s:'intuitive → ___',a:['intuition']},{s:'persistent → ___',a:['persistence']},{s:'ruthless → ___',a:['ruthlessness']},{s:'tough → ___',a:['toughness']},
 {s:'determined → ___',a:['determination']},{s:'dedicated → ___',a:['dedication']},{s:'confident → ___',a:['confidence']},{s:'energetic → ___',a:['energy']},{s:'passionate → ___',a:['passion']}]},
{title:'Grit',items:[
 {s:'Grit is a combination of ___ and ___ for a singularly important goal.',a:['passion','perseverance']},
 {s:'“The correlation between talent and effort is ___.”',a:['zero|0']},
 {s:'The four keys to grit: Interest, ___, Purpose and ___.',a:['practice','hope']},
 {s:'A growth ___ is the belief that the ability to learn can change with effort.',a:['mindset']},
 {s:'Grit means living life like it’s a ___, not a sprint.',a:['marathon']}]},
{title:'Leadership vocabulary',items:[
 {s:'A good leader knows when to ___ tasks to team members.',a:['delegate']},
 {s:'Paying full attention and responding thoughtfully is called ___ listening.',a:['active']},
 {s:'Emotional ___ helps leaders control and understand emotions.',a:['intelligence']},
 {s:'Autocratic leadership can lead to high absenteeism and staff ___.',a:['turnover']},
 {s:'A laissez-faire leader gives the team free ___.',a:['rein|reign']},
 {s:'A good quality of a leader is leading by ___.',a:['example']}]}
],'Gap-fill exercises')
]};
(function(){
const F=window.FICHE;
F.flashcards=[
{tag:'Success',q:'Define success (Oxford)',a:'The <b>accomplishment of an aim or purpose</b>; the attainment of fame, wealth or social status.'},
{tag:'Nouns',q:'ambitious · charismatic · creative',a:'ambition · charisma · creativity.'},
{tag:'Nouns',q:'driven · enthusiastic · persistent',a:'drive · enthusiasm · persistence.'},
{tag:'Nouns',q:'intuitive · imaginative · ruthless · tough',a:'intuition · imagination · ruthlessness · toughness.'},
{tag:'Vocab',q:'ruthless',a:'Ready to hurt others to get what you want (negative).'},
{tag:'Vocab',q:'resilient · considerate',a:'<b>resilient</b>: recovers quickly from difficulties · <b>considerate</b>: thinks of other people’s feelings.'},
{tag:'Grit',q:'Duckworth’s definition of grit',a:'A combination of <b>passion and perseverance</b> for a singularly important (long-term) goal.'},
{tag:'Grit',q:'What did Duckworth notice as a teacher?',a:'IQ was not the only difference: <b>intelligence doesn’t necessarily lead to success</b>.'},
{tag:'Grit',q:'Growth mindset',a:'The belief that the ability to learn is not fixed and can change with effort (Carol Dweck) → helps build grit.'},
{tag:'Grit',q:'The four keys to grit',a:'<b>Interest · Practice · Purpose · Hope</b>.'},
{tag:'Grit',q:'Talent and effort',a:'“The correlation between talent and effort is <b>zero</b>.” Grit almost always wins over natural talent.'},
{tag:'Grit',q:'How is the Short Grit Scale scored?',a:'8 items, 1–5 points (4 items reversed), total ÷ 8 → 1 (not gritty) to 5 (extremely gritty).'},
{tag:'Success',q:'Richard St John’s 8 traits',a:'Passion · Work · Good · Focus · Push · Serve · Ideas · Persist (≈500 interviews).'},
{tag:'Styles',q:'Coach',a:'Recognizes strengths, weaknesses and motivations; sets goals, regular feedback, challenging projects.'},
{tag:'Styles',q:'Visionary',a:'Drives progress and initiates change by inspiring trust in new ideas; strong organizational bond.'},
{tag:'Styles',q:'Autocratic',a:'Results and efficiency; decides alone or with a small group; like a military commander.'},
{tag:'Styles',q:'Laissez-faire',a:'Opposite of autocratic: delegates, little or no supervision.'},
{tag:'Styles',q:'Democratic',a:'Asks for input before deciding → higher engagement and satisfaction.'},
{tag:'Styles',q:'Transformational',a:'Clear communication, goal-setting, motivation; often charismatic; committed to organizational objectives.'},
{tag:'Styles',q:'Transactional',a:'Performance + predetermined incentives: monetary rewards for success, discipline for failure.'},
{tag:'Quiz',q:'Autocratic style: when useful, what risks?',a:'Useful in a <b>crisis</b>; risks: demotivation, absenteeism, <b>turnover</b>, no innovation.'},
{tag:'Quiz',q:'Laissez-faire: when ideal?',a:'With highly skilled, motivated people and trusted freelancers; backfires with inexperienced people.'},
{tag:'Skills',q:'Active listening',a:'Paying full attention and responding thoughtfully.'},
{tag:'Skills',q:'How to build trust / handle conflict',a:'Keep promises and be consistent · listen to both sides and mediate fairly.'},
{tag:'Skills',q:'Why delegate?',a:'To allow team growth and manage the workload.'},
{tag:'Quotes',q:'“Leadership is defined by results not attributes.”',a:'Peter Drucker.'},
{tag:'Quotes',q:'“No man will ever make a great leader who wants to do it all himself…”',a:'Andrew Carnegie (delegate, share the credit).'},
{tag:'CONT2',q:'Successful leader presentation: format',a:'4 students, 15 min, session 9, 21%; background, why chosen, why successful, style, characteristics, <b>a graph</b>, sources page.'},
{tag:'Case',q:'Kensington United: what is negotiated?',a:'A new <b>sponsorship deal</b> with Universal Communications (mobile phones in Asia).'},
{tag:'Pronunciation',q:'Stress: ambitious · charisma · determined · persistence',a:'am<b>BI</b>tious · cha<b>RIS</b>ma · de<b>TER</b>mined · per<b>SIS</b>tence (2nd).'},
{tag:'Pronunciation',q:'Stress: charismatic · autocratic · delegate · visionary',a:'charis<b>MA</b>tic · auto<b>CRA</b>tic · <b>DE</b>legate · <b>VI</b>sionary.'}
];
const Q=(q,o,a,e)=>({q,o,a,e});
const S=[
{name:'Part 1',desc:'Success vocabulary and grit',q:[
Q('The noun of “persistent” is:',['persistance','persistence','persistency','persisting'],1,''),
Q('The noun of “enthusiastic” is:',['enthusiasm','enthousiasm','enthusiasticness','enthusiast'],0,''),
Q('The noun of “driven” is:',['drive','driving','drivenness','driver'],0,''),
Q('“Ruthless” describes someone who:',['is ready to hurt others to win','always helps colleagues who need support','never gives up','has a lot of luck in business'],0,''),
Q('Duckworth defines grit as:',['natural talent plus a little bit of luck','passion and perseverance for a long-term goal','a high IQ score and good school results','charisma and confidence'],1,''),
Q('According to the article, the correlation between talent and effort is:',['very strong','zero','about 50%','negative'],1,''),
Q('Which is NOT one of Duckworth’s four keys to grit?',['Interest','Practice','Talent','Hope'],2,''),
Q('A growth mindset is the belief that:',['failure is a permanent condition for most people','the ability to learn can change with effort','talent decides everything','children should study how the brain works'],1,'')]},
{name:'Part 2',desc:'Leadership styles',q:[
Q('A leader who decides alone and expects orders to be followed is:',['democratic','autocratic','laissez-faire','visionary'],1,''),
Q('A leader who asks for input before deciding is:',['democratic','transactional','autocratic','authoritarian'],0,''),
Q('A leader who delegates and gives little supervision is:',['coach','laissez-faire','transformational','autocratic'],1,''),
Q('Rewards for success and disciplinary action for failure:',['visionary','transactional','democratic','coach'],1,''),
Q('A leader who helps each individual improve with regular feedback:',['coach','autocratic','hands-off','transactional'],0,''),
Q('In the PPT, the autocratic style works well:',['with freelancers','in a crisis','for creative brainstorming','with very skilled teams'],1,''),
Q('A risk of the laissez-faire style:',['it is too slow when a decision is urgent','it can backfire with inexperienced people','it causes conflict at every meeting','it requires far too many team meetings'],1,''),
Q('In the PPT quiz, a score of 21–27 points means:',['autocratic / authoritarian','democratic / participative','delegating / laissez-faire','transactional'],1,'')]},
{name:'Part 3',desc:'Leadership skills, quotes and pronunciation',q:[
Q('Active listening means:',['waiting patiently for your turn to speak','paying full attention and responding thoughtfully','ignoring non-verbal cues','taking notes without looking at the speaker'],1,''),
Q('When a leader makes a mistake, they should:',['deny that it ever happened','admit it and learn from it','blame someone else in the team','hide it from the team'],1,''),
Q('Why delegate tasks?',['to avoid doing any of the work themselves','to allow team growth and manage the workload','because leaders are lazy','to punish the weakest members of the team'],1,''),
Q('“Leadership is defined by results not attributes” is attributed to:',['Peter Drucker','Andrew Carnegie','John D. Rockefeller','Angela Duckworth'],0,''),
Q('The CONT2 presentation must include:',['a related graph that is commented on','a video lasting at least five minutes','a quiz for the audience at the end','no more than three slides'],0,''),
Q('Where is the stress in “charismatic”?',['CHA-ris-ma-tic','cha-RIS-ma-tic','cha-ris-MA-tic','cha-ris-ma-TIC'],2,''),
Q('Where is the stress in “ambitious”?',['AM-bi-tious','am-BI-tious','am-bi-TIOUS','it has no stress'],1,''),
Q('Where is the stress in the verb “delegate”?',['DE-le-gate','de-LE-gate','de-le-GATE','de-LE-GATE'],0,'')]}
];
const FINAL=[
Q('Success is “the ___ of an aim or purpose”.',['accomplishment','accomplice','accompaniment','account'],0,''),
Q('The noun of “intuitive” is:',['intuitiveness','intuition','intuit','intuitivity'],1,''),
Q('The noun of “charismatic” is:',['charisma','charism','charismaticity','charme'],0,''),
Q('“Tough” → noun:',['toughness','toughity','tough','toughment'],0,''),
Q('In her TED talk, Duckworth says grit means living life like:',['a sprint','a marathon','a game','a lottery'],1,''),
Q('In the article, Duckworth says gritty people:',['never fail because they work so hard','also fail, but start again the next day','are always the most talented people','avoid long-term goals'],1,''),
Q('Richard St John’s research asked:',['What really leads to success?','Why are leaders autocratic?','How much do CEOs earn?','What is a growth mindset?'],0,''),
Q('Which style “drives progress and initiates change”?',['visionary','transactional','laissez-faire','autocratic'],0,''),
Q('Which style is “often associated with charismatic leadership” and goal-setting?',['transformational','transactional','hands-off','autocratic'],0,''),
Q('Over-using the autocratic style can cause high staff:',['turnover','takeover','turnaround','turnout'],0,''),
Q('The democratic style is not ideal when:',['you need a fast turnaround','the team is highly motivated','trust matters','you want employee engagement'],0,''),
Q('Best way to communicate expectations:',['be clear and direct','assume others know','keep it vague','send no messages'],0,''),
Q('How can a leader motivate the team?',['recognize achievements and encourage','threaten punishment for every mistake','demand results without giving feedback','take all the credit'],0,''),
Q('Kensington United needs a new:',['Italian manager','sponsorship deal','stadium','youth training scheme'],1,''),
Q('Where is the stress in “persistence”?',['PER-sis-tence','per-SIS-tence','per-sis-TENCE','PER-SIS-tence'],1,'')
];
window.__SERIES=S.concat([{name:'Final MCQ',desc:'The whole module · '+FINAL.length+' questions',q:FINAL}]);
window.__SERIES.forEach((s,si)=>s.q.forEach((q,j)=>{const T=(j+si)%q.o.length;if(T===q.a)return;const o=q.o.slice();[o[q.a],o[T]]=[o[T],o[q.a]];q.o=o;q.a=T;}));
F.qcm=FINAL;
})();

;return window.FICHE;})();F.ess=ESS["efb-4"]||null;F.essMeta={"course": "English for business", "label": "Module 4", "title": "Success & Leadership"};F.nb=NB["efb-4"]||null;F.qcmSeries=window.__SERIES;F.mixName="Random mix";return F;};
CH["efb-g"]=function(){const F=(function(){window.__SC=undefined;window.__TRI=undefined;window.FICHE=undefined;window.__SERIES=undefined;
window.FICHE={id:'efbg',
sections:[
{id:'prog',title:'The self-study programme: what to revise',html:`
<p>Book: Emmerson, P. (2010). <i>Business Grammar Builder: Intermediate to upper-intermediate</i> (2nd ed.). Macmillan. Only the units below are on the programme (3 Socrative quizzes, 8% each, and <b>30 points of the final exam</b>, with questions from the same pool as the quizzes).</p>
<div class="tbl"><table><thead><tr><th>Test</th><th>Session</th><th>Units</th></tr></thead><tbody>
<tr><td><b>1</b></td><td>4</td><td>Units <b>3 &amp; 4</b> Past time · Units <b>5 &amp; 6</b> Connecting past and present · Unit <b>30</b> Countable and uncountable nouns · Units <b>37 &amp; 38</b> Comparing</td></tr>
<tr><td><b>2</b></td><td>6</td><td>Unit <b>47</b> Verb + preposition · Unit <b>48</b> Adjective + preposition · Unit <b>49</b> Noun + preposition</td></tr>
<tr><td><b>3</b></td><td>8</td><td>Units <b>7 &amp; 8</b> Future · Units <b>15 &amp; 16</b> Questions · Units <b>34 &amp; 35</b> Articles</td></tr></tbody></table></div>
<div class="box plus"><b class="t">How this chapter works</b>Each section sums up one or two units of the book with its examples, then lists the traps French speakers fall into. The quizzes and the exam use short “underline the correct form / complete the sentence” items: practise with the Gap-fill and Sorting tabs, then the MCQ series (one per group of units).</div>`},
{id:'u3',title:'Units 3 & 4 · Past time',html:`
<h3>Past simple (unit 3)</h3>
<p>Form: verb + <b>-ed</b> (checked, liked) or irregular form (bought, did, ate, went, sold, thought). Negative and questions with <b>did + infinitive</b>: <i>I <b>didn’t go</b>. <b>Did</b> you <b>check</b> the figures? Yes, I did.</i> The verb <b>be</b> has no <i>did</i>: <i>He wasn’t late. Was he late?</i></p>
<p>Use: actions and states in a <mark class="k">completed period of time</mark>; we know when it happened (said or clear). Also <b>past habits</b>: <i>Every evening we went out and ate in a different restaurant.</i> Time expressions: <b>at</b> twelve o’clock / the end of the year · <b>in</b> the morning / June / 2008 / the nineties · <b>on</b> Friday / the second of April · no preposition: <b>last week, yesterday, … ago</b>.</p>
<h3>Past continuous (unit 3)</h3>
<p>Form: <b>was/were + -ing</b>. Use: a situation <mark class="k">in progress</mark> in the past, often the <b>background</b> to a completed action in the past simple: <i>I <b>was trying</b> to call you but my battery <b>died</b>.</i> Several situations at the same time: <i>The company <b>was losing</b> its way and many employees <b>were leaving</b>.</i></p>
<ul><li><b>when / while / as</b> + past continuous = during the time that: <i>While we were developing the software, we carried out simulations.</i></li><li>“At the time that” → only <b>when + past simple</b>: <i>He wasn’t happy <b>when I told</b> him</i> (NOT while I told).</li><li>Past simple = separate, complete event; past continuous = emphasizes the <b>duration</b>: <i>We <b>were discussing</b> the report for over an hour.</i></li></ul>
<h3>Past perfect (unit 4)</h3>
<p>Form: <b>had + past participle</b> (’d, hadn’t). Use: shows that one past event happened <mark class="k">before another past event</mark>: <i>When we arrived at Sue’s office, she <b>had left</b>.</i> (compare: Sue left at 2 pm; we arrived at 2.15). With <b>before/after</b> the past simple is also possible. Often with verbs of thinking: <i>I realized I’d left all my papers behind.</i> Time expressions: after, once, by, already, just, never, meanwhile; <b>still</b> with negatives: <i>It was Friday and I still hadn’t finished the report.</i></p>
<h3>Past perfect continuous (unit 4)</h3>
<p>Form: <b>had been + -ing</b>. A situation in progress <b>up to</b> a point in the past, emphasizing duration: <i>I’d been thinking of changing my job for a long time before I finally made the decision.</i></p>
<h3>used to / would (unit 4)</h3>
<p><mark class="k">used to</mark> + infinitive: a past habit, state or repeated action that is <b>no longer true</b>: <i>I used to work in marketing.</i> Negative/question: <i>didn’t <b>use</b> to, Did you <b>use</b> to…?</i> <mark class="k">would</mark>: only <b>repeated actions</b>, not states (slightly more formal): <i>We would archive every email</i> but <i>Our company <b>used to</b> belong to an American multinational</i> (NOT would belong).</p>
<div class="box piege"><b class="t">French speakers’ traps</b><ul><li>Past simple after <b>ago, yesterday, last…, in 2008</b> – never present perfect (<i>I saw him two days ago</i>, not “I have seen”).</li><li>“Did you got” ✗ → Did you <b>get</b> (infinitive after did).</li><li>Imparfait ≠ always past continuous: a past <b>habit</b> is past simple or used to (<i>Je travaillais à Lyon</i> = I <b>used to work</b> / I worked in Lyon).</li><li>Plus-que-parfait → past perfect: <i>il était déjà parti</i> = he <b>had</b> already left.</li></ul></div>`},
{id:'u5',title:'Units 5 & 6 · Connecting past and present',html:`
<h3>Present perfect (unit 5)</h3>
<p>Form: <b>have/has + past participle</b>. A present situation <mark class="k">connected to the past</mark>:</p>
<ul><li>a situation that started in the past and <b>continues</b>: <i>I’ve lived here for about ten years.</i></li><li>a series of actions in our life <b>up to now</b> (experience): <i>I’ve been to Singapore many times.</i></li><li>a <b>present result</b> of a past event (when is not important): <i>I think I’ve set up the spreadsheet incorrectly.</i></li></ul>
<p>Time expressions: <b>ever / never</b> (life experience; details then in the past simple: <i>Yes, I have. Last year I went…</i>) · <b>already</b> (affirmative) · <b>yet</b> (questions and negatives) · <b>just</b> (a short time ago) · unfinished time: <b>this morning, today, this month, so far, up to now, recently, lately, over the last few years</b> · <mark class="k">for</mark> + length of time (for three months) / <mark class="k">since</mark> + starting point (since May).</p>
<div class="box ex"><b class="t">been to vs gone to</b><i>She’s <b>been</b> to Head Office.</i> (she went and came back) · <i>She’s <b>gone</b> to Head Office.</i> (she is still there)</div>
<h3>Past simple or present perfect? (unit 6)</h3>
<div class="tbl"><table><thead><tr><th>Past simple</th><th>Present perfect</th></tr></thead><tbody>
<tr><td><b>Completed</b> time period: <i>I lived in Milan many years ago.</i></td><td>Time period <b>includes the present</b>: <i>I’ve lived in Milan since 2008.</i></td></tr>
<tr><td>yesterday, last month, ago, in 2010</td><td>since, never, this month, so far</td></tr>
<tr><td>Telling a story: <i>So, we won the contract, and then…</i></td><td>Recent news: <i>Good news! We’ve won the contract!</i></td></tr>
<tr><td><i>Did you speak to Sue this morning?</i> (it’s 3 pm)</td><td><i>Have you spoken to Sue this morning?</i> (it’s 11 am)</td></tr></tbody></table></div>
<p><b>Present simple or present perfect?</b> <i>I <b>work</b> here</i> (a permanent state) vs <i>I<b>’ve worked</b> here <b>for</b> two years</i> (I started two years ago and still work here). <b>Never</b> “I work here since 2 years”.</p>
<h3>Present perfect continuous (unit 6)</h3>
<p>Form: <b>have/has been + -ing</b>. An action in progress from the past <b>up to now</b>, emphasizing the <b>length of time</b>: <i>Production has been increasing steadily since we started.</i> <i>I’ve been working on this report all week.</i> Repeated actions: <i>I’ve been calling her all afternoon.</i> Time expressions: all day, for months, for ages, recently, over the last few years, since, for.</p>
<div class="tbl"><table><thead><tr><th>Present perfect = result</th><th>Present perfect continuous = activity</th></tr></thead><tbody>
<tr><td><i>I’ve written the report. Here it is.</i></td><td><i>I’ve been writing the report. I’m exhausted.</i></td></tr>
<tr><td>With <b>how many / how much</b>: <i>I’ve written three reports this week.</i> (no continuous)</td><td><i>I’ve worked / I’ve been working here for two years.</i> (both possible)</td></tr></tbody></table></div>
<div class="box piege"><b class="t">French speakers’ traps</b><ul><li><b>Depuis</b> + action still true → present perfect (continuous), not present: <i>I <b>have been</b> here <b>since</b> Monday / <b>for</b> three days.</i></li><li><b>for</b> + duration (for ten years), <b>since</b> + date/point (since 2020, since I arrived).</li><li>Passé composé ≠ present perfect: <i>J’ai fini hier</i> = I <b>finished</b> yesterday.</li><li><i>yet</i> at the end of questions/negatives; <i>already</i> before the participle.</li></ul></div>`},
{id:'u30',title:'Unit 30 · Countable and uncountable nouns',html:`
<p><b>Countable</b> nouns have a singular and a plural and can take numbers (one bank, four banks; one person, ten people). <b>Uncountable</b> nouns have one form, a <b>singular verb</b>, and no number: <i>The new equipment <b>is</b> a big improvement</i> (NOT equipments are).</p>
<div class="tbl"><table><thead><tr><th>Typical uncountables</th><th>Examples</th></tr></thead><tbody>
<tr><td>substances, materials</td><td>water, rice, air, oil, money, steel, food, fire</td></tr>
<tr><td>abstract ideas</td><td>life, fun, freedom, progress, health, time, trouble, supply, demand, experience, power, influence, ownership, productivity</td></tr>
<tr><td>activities</td><td>work, travel, sleep, football, help, music, research, training, production</td></tr>
<tr><td>human qualities / feelings</td><td>honesty, patience, hope, respect, courage, love</td></tr></tbody></table></div>
<div class="box piege"><b class="t">Uncountable in English (but often countable in French)</b><mark class="k">accommodation, advice, baggage, behaviour, cash, equipment, expenditure, furniture, health, homework, information, knowledge, luggage, machinery, money, permission, scenery, traffic, travel, wealth, work</mark>. Say <i>some information, a piece of advice, two items of news</i> – NOT “an information”, “advices”. Uncountables ending in -s: athletics, diabetes, economics, gymnastics, <b>news</b>, politics (<i>The news <b>is</b> good</i>).</div>
<ul><li><b>Singular or plural verb</b> (groups): army, audience, board, committee, company, data, family, government, group, management, media, press, public, staff, team, union → <i>The company is/are doing well.</i></li><li><b>Plural only</b>: clothes, contents, <b>earnings</b>, expenses, feelings, <b>goods</b>, <b>headquarters</b>, means (of transport), police, <b>premises</b>, refreshments, remains, surroundings, trousers.</li></ul>
<div class="tbl"><table><thead><tr><th>Word</th><th>With</th><th>Example</th></tr></thead><tbody>
<tr><td>a / an</td><td>singular countable only</td><td>We have <b>a</b> new customer.</td></tr>
<tr><td>a lot of / lots of</td><td>plural + uncountable</td><td>a lot of customers · lots of free time</td></tr>
<tr><td><mark class="k">many / few / a few</mark></td><td>plural countable only</td><td>not many customers · <b>a few</b> customers replied (positive) · <b>few</b> replied (negative, formal)</td></tr>
<tr><td><mark class="k">much / little / a little</mark></td><td>uncountable only</td><td>not much free time · <b>a little</b> time is left (positive) · <b>little</b> time is left (negative)</td></tr></tbody></table></div>
<p><b>Specific vs general meaning</b>: <i>a noise</i> (one) / <i>noise</i> (in general) · <i>a business</i> (a company) / <i>business</i> (commercial activity) · <i>a coffee</i> (a cup) / coffee · <i>a glass</i> / glass (material) · <i>a paper</i> (at a conference) / paper · <i>spaces</i> (car park) / <i>space</i> (room).</p>`},
{id:'u37',title:'Units 37 & 38 · Comparing',html:`
<div class="tbl"><table><thead><tr><th>Adjective</th><th>Comparative</th><th>Superlative</th></tr></thead><tbody>
<tr><td>1 syllable: cheap, nice</td><td>cheap<b>er</b>, nic<b>er</b></td><td>the cheap<b>est</b>, the nic<b>est</b></td></tr>
<tr><td>1 syllable vowel + consonant: big, hot</td><td>bi<b>gg</b>er, ho<b>tt</b>er</td><td>the biggest, the hottest</td></tr>
<tr><td>ending in -y: risky, easy</td><td>risk<b>ier</b>, eas<b>ier</b></td><td>the riskiest, the easiest</td></tr>
<tr><td>2+ syllables: modern, expensive</td><td><b>more</b> modern / <b>less</b> modern</td><td><b>the most</b> / <b>the least</b> expensive</td></tr>
<tr><td>either form: clever, common, narrow, polite, quiet, simple, tired</td><td>commoner / more common</td><td>the commonest / the most common</td></tr>
<tr><td>irregular</td><td>good → <b>better</b> · bad → <b>worse</b> · far → farther/<b>further</b></td><td>the <b>best</b> · the <b>worst</b> · the farthest/furthest</td></tr></tbody></table></div>
<ul><li><b>than</b> after a comparative; <b>the</b> (or a possessive) before a superlative: <i>This is our most powerful model.</i></li><li>Superlative + present perfect with <b>ever</b>: <i>the most fuel-efficient car we have ever produced</i>.</li><li><b>(just) as … as</b> = equal · <b>not as … as</b> = not equal. Comparing actions: <i>You’ve done more work than me / than I have.</i></li></ul>
<h3>Small and large differences (unit 38)</h3>
<p>Small: <b>a bit / a little / slightly</b> more expensive · <b>almost / nearly / not quite</b> as expensive as. Large: <b>considerably / much / a lot / far</b> more expensive · <b>not nearly</b> as expensive as · <b>twice</b> as expensive as · <b>even</b> more expensive (emphasis).</p>
<ul><li>Increasing change: <b>bigger and bigger</b>, <b>more and more</b> sophisticated.</li><li>Dependence: <mark class="k">the + comparative …, the + comparative</mark>: <i>The quicker we sign the deal, the sooner we can start production.</i></li><li>Useful phrases: exactly / just / almost / more or less <b>the same … as</b> · very <b>similar to</b> · <b>different from</b> (to) · <b>like</b> · <b>compared to / in comparison with</b> · comparatively / relatively.</li><li>Superlative phrases: <b>one of the</b> largest retailers · <b>by far the / easily the</b> largest · the <b>second</b> largest.</li><li>Adverbs: hard–harder · early–earlier · effectively–<b>more effectively</b> · well–<b>better</b>–the best · badly–<b>worse</b>–the worst.</li><li>Nouns: countable → <b>more / fewer / the fewest / (not) as many … as</b>; uncountable → <b>more / less / the least / (not) as much … as</b>: <i>We have <b>fewer</b> people… I earn considerably <b>less</b> money.</i></li></ul>
<div class="box piege"><b class="t">Traps</b>“more cheaper” ✗ · “the worse of all” ✗ → the <b>worst</b> · “less people” → <b>fewer</b> people (countable) · “different than” is American; the book gives <b>different from / to</b> · “as … than” ✗ → as … <b>as</b>.</div>`},
{id:'u47',title:'Unit 47 · Verb + preposition',html:`
<div class="tbl"><table><thead><tr><th>Preposition</th><th>Verbs</th></tr></thead><tbody>
<tr><td><b>for</b></td><td>account for · allow for · <mark class="k">apply for</mark> · budget for · cater for · hope for · pay for · prepare for · <mark class="k">qualify for</mark> · wait for</td></tr>
<tr><td><b>on</b></td><td>base on · comment on · concentrate on · <mark class="k">count on</mark> · decide on · <mark class="k">depend on</mark> · focus on · <mark class="k">insist on</mark> · plan on · <mark class="k">rely on</mark></td></tr>
<tr><td><b>of</b></td><td>approve of · <mark class="k">consist of</mark> · take care of</td></tr>
<tr><td><b>to</b></td><td><mark class="k">belong to</mark> · lead to · listen to · <mark class="k">object to</mark> · refer to · welcome to</td></tr>
<tr><td><b>with</b></td><td>compete with · <mark class="k">comply with</mark> · cooperate with · coordinate with · liaise with</td></tr>
<tr><td><b>from</b></td><td><mark class="k">benefit from</mark> · graduate from · recover from · suffer from</td></tr>
<tr><td><b>in</b></td><td>believe in · <mark class="k">specialize in</mark></td></tr>
<tr><td><b>about</b></td><td>know about · worry about</td></tr></tbody></table></div>
<p>Some verbs can stand alone (<i>I hope. It depends. I’ve decided.</i>); others always need preposition + object (<i>It belongs to me. The process consists of four stages.</i>). In questions the preposition goes <b>at the end</b>: <i>Who does this belong to? What did you pay all that money for?</i></p>
<h3>Verb + object + preposition</h3>
<p>add sth <b>to</b> sth · ask sb <b>about/for</b> sth · <b>blame</b> sb <b>for</b> sth · borrow sth <b>from</b> sb · charge sb <b>for</b> sth · compare sth <b>with/to</b> sth · <b>congratulate</b> sb <b>on</b> sth · divide/split sth <b>into</b> sth · exchange sth <b>for</b> sth · <b>explain</b> sth <b>to</b> sb · inform sb <b>about/of</b> sth · insure sth <b>against</b> sth · involve sb <b>in</b> sth · invite sb <b>to</b> sth · <b>invest</b> sth <b>in</b> sth · <b>prevent</b> sb <b>from</b> sth · protect sb <b>against</b> sth · share sth <b>with</b> sb · <b>spend</b> sth <b>on</b> sth · substitute sth <b>for</b> sth · <b>supply</b> sb <b>with</b> sth · tell sb <b>about</b> sth · thank sb <b>for</b> sth · translate sth <b>into</b> sth · waste sth <b>on</b> sth.</p>
<h3>One verb, different prepositions</h3>
<ul><li><b>agree with</b> sb · agree <b>to</b> a demand · agree <b>on</b> a compromise · agree <b>about</b> sth</li><li><b>apologize to</b> sb <b>for</b> sth · <b>complain to</b> sb <b>about</b> sth</li><li>ask <b>for</b> the bill · ask the waiter <b>about</b> the dish</li><li><b>hear about</b> news <b>from</b> sb · <b>hear of</b> a company (know it exists)</li><li><b>look at</b> designs · <b>look for</b> a solution</li><li><b>result from</b> (cause) · <b>result in</b> (consequence)</li><li><b>think of</b> (opinion: What did you think of the meeting?) · <b>think about</b> (consider)</li><li><b>remind</b> sb <b>about</b> sth (don’t forget) · remind sb <b>of</b> sb (similar)</li><li><b>work at</b> UBS (place) · work <b>for</b> a company (employer) · work <b>on</b> a proposal (project)</li></ul>
<div class="box piege"><b class="t">French speakers’ traps</b>depend <b>on</b> (not of) · <b>explain</b> sth <b>to</b> sb (not explain sb sth) · <b>listen to</b> · wait <b>for</b> · pay <b>for</b> sth · <b>discuss</b> sth (no preposition) · <b>enter</b> a room · <b>reach</b> sb · <b>lack</b> sth (no of after the verb).</div>`},
{id:'u48',title:'Unit 48 · Adjective + preposition',html:`
<p>After an adjective + preposition, a verb takes <b>-ing</b>: <i>I’m responsible for <b>authorizing</b> loans. Are you interested in <b>looking</b> around?</i> Adjective + <b>to</b>-infinitive, with <b>for</b> sb: <i>It’s important <b>for us</b> to move quickly.</i></p>
<div class="tbl"><table><thead><tr><th>Preposition</th><th>Adjectives (feelings and others)</th></tr></thead><tbody>
<tr><td><b>about</b></td><td>doubtful · enthusiastic · <mark class="k">excited</mark> · optimistic · pessimistic · serious · <mark class="k">worried</mark> · certain · angry/annoyed (about sth) · sorry (about sth)</td></tr>
<tr><td><b>with</b></td><td>bored · <mark class="k">disappointed</mark> · fed up · pleased · <mark class="k">satisfied</mark> · compatible · popular · angry/annoyed (with sb) · happy (with sth) · good/bad (with figures, people)</td></tr>
<tr><td><b>of</b></td><td>afraid · fond · nervous · <mark class="k">proud</mark> · suspicious · tired · <mark class="k">aware</mark> · capable · full · guilty · sure · typical</td></tr>
<tr><td><b>in</b></td><td><mark class="k">interested</mark> · experienced · involved · lacking · rich</td></tr>
<tr><td><b>on</b></td><td>keen · <mark class="k">dependent</mark> · based</td></tr>
<tr><td><b>at / by</b></td><td>amazed · shocked · surprised (at/by) · fascinated (by) · <b>good/bad at</b> (ability)</td></tr>
<tr><td><b>to</b></td><td>kind · nice · polite · rude (behaviour) · accustomed · <mark class="k">used to</mark> · answerable · attached · limited · married · opposed · related · relevant · similar · sympathetic to/towards · responsible to sb</td></tr>
<tr><td><b>for</b></td><td>famous · important · late · prepared · ready · <mark class="k">responsible</mark> (for sth) · suitable · useful · good/bad for (health) · happy for sb · sorry for (doing / sb)</td></tr>
<tr><td><b>from</b></td><td>safe</td></tr></tbody></table></div>
<div class="box piege"><b class="t">Traps</b>interested <b>in</b> (not by) · good <b>at</b> maths (ability) vs good <b>for</b> you (benefit) vs good <b>with</b> people · angry <b>with</b> someone / <b>about</b> something · <b>used to</b> + -ing (be accustomed: <i>We’re used to delays</i>) ≠ used to + infinitive (past habit) · responsible <b>for</b> a task / <b>to</b> a boss · married <b>to</b> (not with) · similar <b>to</b> · aware <b>of</b>.</div>`},
{id:'u49',title:'Unit 49 · Noun + preposition',html:`
<div class="tbl"><table><thead><tr><th>Preposition</th><th>Nouns</th></tr></thead><tbody>
<tr><td><b>of</b></td><td>advantage · cause · cost · example · experience of/in · hope · knowledge · <mark class="k">lack of</mark> · method · opinion · price · approval · awareness · fear</td></tr>
<tr><td><b>for</b></td><td>reason · substitute · <b>need / request words</b>: application, <mark class="k">demand</mark>, need, order, preference, request · budget · payment · preparation · responsibility · suitability</td></tr>
<tr><td><b>to</b></td><td>alternative · reply · <mark class="k">solution to</mark> · invitation · objection · reference · opposition · similarity</td></tr>
<tr><td><b>with</b></td><td>difficulty · trouble · matter (What’s the matter with…?) · agreement · comparison · compliance · satisfaction</td></tr>
<tr><td><b>on</b></td><td>advice · tax · decision · focus · insistence · spending</td></tr>
<tr><td><b>in</b></td><td>ability · success at/in · belief · <mark class="k">investment in</mark> · interest · involvement</td></tr>
<tr><td><b>about</b></td><td>complaint · decision · information · certainty · doubt · excitement · optimism · pessimism · worry</td></tr>
<tr><td><b>against</b></td><td>insurance · protection</td></tr></tbody></table></div>
<ul><li>Increases and decreases: <mark class="k">a rise in</mark> (the thing) <mark class="k">of</mark> (the amount): <i>There has been a rise <b>in</b> operating profit <b>of</b> 3%.</i> Same with increase, reduction, fall.</li><li><b>relationship / connection / contrast / difference / link</b> <b>with</b> sth, or <b>between</b> two things.</li></ul>
<h3>Preposition + noun (fixed phrases)</h3>
<div class="tbl"><table><tbody>
<tr><td><b>at</b></td><td>at our expense · <b>at short notice</b> · at cost price · at a good price · at a profit/loss · at first sight</td></tr>
<tr><td><b>by</b></td><td>by accident · by car/taxi · by chance · by (credit) card · by hand · by law · <b>by mistake</b> · by courier · by return</td></tr>
<tr><td><b>for</b></td><td>for a change · for lunch · for pleasure · <b>for sale</b></td></tr>
<tr><td><b>in</b></td><td><b>in advance</b> · in bulk · in cash · in charge of · in debt · <b>in demand</b> · in the end · in favour of · in full · in a hurry · in my opinion · <b>in stock</b> · in the pipeline · in touch · in writing · in other words</td></tr>
<tr><td><b>on</b></td><td>on arrival · on average · on business · on foot · on hold · on holiday · on the Internet · <b>on purpose</b> · on sale · on schedule · on strike · <b>on time</b>/on track · on the whole · on the market (products)</td></tr>
<tr><td><b>out of / under / up to</b></td><td>out of business · <b>out of date</b> · out of order · out of stock · out of work · out of the question · under pressure · <b>up to date</b> · it’s up to you</td></tr></tbody></table></div>
<div class="box ex"><b class="t">for sale vs on sale</b>Both = available to buy; <b>on sale</b> can also mean “at a reduced price”.</div>`},
{id:'u7',title:'Units 7 & 8 · Future',html:`
<div class="tbl"><table><thead><tr><th>Form</th><th>Use</th><th>Example</th></tr></thead><tbody>
<tr><td><mark class="k">will</mark> + infinitive</td><td>predictions and facts about the future · <b>instant decisions</b> · with I think / I hope / I expect / probably</td><td><i>I’ll call you tomorrow. He’ll probably agree. He probably won’t agree.</i></td></tr>
<tr><td><mark class="k">be going to</mark></td><td><b>plans and intentions</b> already decided · predictions with <b>present evidence</b></td><td><i>I’m going to email her this afternoon. Be careful! It’s going to fall.</i></td></tr>
<tr><td><mark class="k">present continuous</mark></td><td><b>fixed arrangements</b> (time and place), with a future time expression</td><td><i>I’m meeting my bank manager at two.</i></td></tr>
<tr><td>present simple</td><td>fixed <b>timetables</b>, programmes, calendars</td><td><i>Jim’s plane leaves at 12.20.</i></td></tr>
<tr><td>future continuous: will be + -ing</td><td>an activity <b>in progress</b> at a future time; something that will definitely happen</td><td><i>Next year I’ll be working in our São Paulo office.</i></td></tr>
<tr><td>future perfect: will have + pp</td><td>looking back from a future point; with <b>by / by the time</b></td><td><i>By the end of the year we’ll have sold 20,000 units.</i></td></tr>
<tr><td>was / were going to</td><td>a past plan that did <b>not</b> happen</td><td><i>I was going to call this morning, but…</i></td></tr></tbody></table></div>
<ul><li>Probably: <i>will <b>probably</b></i> but <i><b>probably</b> won’t</i>.</li><li><b>will vs going to</b> for decisions: <i>Great idea! I’ll do it tomorrow</i> (instant) / <i>I know, I’m going to do it tomorrow</i> (already decided). Predictions: will = general belief; going to = evidence now (<i>We’re going to make a loss: I have the figures</i>).</li><li><b>going to vs present continuous</b>: <i>I’m going to meet her next week</i> (plan, details open) / <i>I’m meeting her at ten in my office</i> (fixed).</li><li>After <mark class="k">when, after, before, unless, in case, as soon as, until, by the time, the next time</mark> → <b>present simple or present perfect, not will</b>: <i>When I <b>see</b> her, I’ll pass on your message. As soon as I’ve finished, I’ll tell you.</i></li><li>Other ways: expect / hope / intend / would like / plan / want + to-infinitive · <b>be due to</b> (expected soon) · <b>be about to</b> (very soon) · <b>Shall I/we…?</b> for suggestions.</li><li>Probability: will / be certain to (100%) · should, be likely to (80%) · may, might, could (30–70%) · won’t (0%).</li></ul>
<div class="box piege"><b class="t">French speakers’ traps</b><i>Quand je <b>serai</b> à Londres, je t’appellerai</i> = When I <b>am</b> in London, I’ll call you (no will after when). Arrangements with people → present continuous, not will (<i>I’m having lunch with a client on Friday</i>).</div>`},
{id:'u15',title:'Units 15 & 16 · Questions',html:`
<h3>Direct questions (unit 15)</h3>
<ul><li>Yes/no questions: <b>auxiliary + subject + main verb</b>; short answers repeat the auxiliary: <i>Do you speak French? – Yes, I do. Have you seen these figures? – No, I haven’t.</i> With <b>be</b> as main verb: <i>Are you ready? Was it useful?</i></li><li>Question words (what, when, where, which, who, whose, why, how) + same structure: <i>Which project <b>are you</b> working on? Why <b>have you</b> cut the budget?</i></li><li><b>What</b> + noun (many possible answers, things) vs <b>which</b> + noun (limited choice, people/organizations); <i>which of / which one</i> (NOT what of). How + adjective: how many, how much, how old, how far, how often, how long, how fast.</li><li><mark class="k">Subject questions</mark>: when who/what is the <b>subject</b>, no do/does/did: <i>Who <b>met</b> you at the airport? What <b>happened</b>?</i> (NOT What did happen?) vs object question: <i>Who <b>did you meet</b>?</i></li><li><b>Negative questions</b>: to disagree politely (<i>Don’t you think the costs are too high?</i>), when we expect “no”, or to show surprise (<i>Don’t you accept American Express?</i>).</li></ul>
<h3>Indirect questions, tags and more (unit 16)</h3>
<ul><li><mark class="k">Indirect questions</mark> are more polite: <i>Could you tell me…? Do you know…? I’d like to know… I was wondering whether…</i> Word order of a <b>statement</b>: <i>Could I ask how old <b>you are</b>?</i> (NOT how old are you). Yes/no → <b>if / whether</b>: <i>Do you know if Jane still works here?</i></li><li>Prepositions stay at the end: <i>Where do you come <b>from</b>? What were they talking <b>about</b>?</i></li><li><b>What … for?</b> = why (purpose): <i>What is this switch for?</i> · <b>What … like?</b> = how is it (opinion): <i>What was the conference like?</i></li><li><mark class="k">Question tags</mark>: affirmative statement → negative tag, and vice versa: <i>You went to the conference, <b>didn’t you</b>? He isn’t here, <b>is he</b>?</i> Main verb have → tag with do (<i>You had a meeting, didn’t you?</i>); auxiliary have → have (<i>You’ve been to Austria, haven’t you?</i>); <b>I am → aren’t I?</b>; <b>Let’s → shall we?</b> Uses: request information, confirmation, attack, defence. Rare in American English (they say <i>Right?</i>).</li><li><b>Reply questions</b> show interest, surprise or uncertainty, with no change of polarity: <i>I went to Head Office. – <b>Did you?</b> · I can’t install it. – <b>Can’t you?</b></i></li></ul>
<div class="box piege"><b class="t">Traps</b>“Can you tell me where is the station?” ✗ → where the station <b>is</b> · “Who did call you?” ✗ → Who <b>called</b> you? · “Do you know if does he…” ✗ → if he works… · Tag after “I’m late” → <b>aren’t I?</b></div>`},
{id:'u34',title:'Units 34 & 35 · Articles',html:`
<div class="tbl"><table><thead><tr><th>Article</th><th>Use</th><th>Examples</th></tr></thead><tbody>
<tr><td><mark class="k">a / an</mark> (indefinite)</td><td>new information, first mention · one of a group · jobs · adjective + noun description · measurement (twice <b>a</b> month, 300 units <b>an</b> hour) · never with plurals or uncountables</td><td><i>I have an idea. Fiona is <b>a</b> financial consultant. Cairo is an enormous city.</i></td></tr>
<tr><td><mark class="k">the</mark> (definite)</td><td>the listener knows which one: mentioned before, clear from context, shared knowledge, only one · nationalities and groups (<i>the Italians, the rich</i>) · superlatives</td><td><i>We must have a meeting… The meeting should focus on… I’ll speak to the boss. The fastest machine.</i></td></tr>
<tr><td><mark class="k">no article</mark></td><td>general meaning with plurals and uncountables · most companies</td><td><i>Time is money. Jobs are hard to find. I work for HSBC.</i></td></tr></tbody></table></div>
<p><b>a or an?</b> It depends on the <b>sound</b>, not the letter: <b>a</b> manager, a job, <b>a university</b>, a one-way street, a European law · <b>an</b> idea, an employer, <b>an hour</b>, <b>an MBA</b>.</p>
<h3>Place names (unit 35)</h3>
<div class="cols" style="grid-template-columns:repeat(auto-fit,minmax(260px,1fr))">
<div class="box retenir"><b class="t">No article</b>continents, countries, states, islands, mountains, lakes, cities, parks, streets, squares, palaces, castles, cathedrals, stations, airports: <i>Europe, China, California, Malta, Mount Everest, Lake Lucerne, Hyde Park, Times Square, Windsor Castle, Orly Airport</i>.</div>
<div class="box retenir"><b class="t">The</b>plurals (<i>the Alps, the Netherlands, the Bahamas</i>) · adjective + place (<i>the Middle East</i>, but <i>Northern Italy</i>) · phrases with of (<i>the South of France</i>) · political names (<i>the UK, the US</i>) · rivers, canals, oceans, seas · numbered roads (<i>the A8</i>) · theatres, galleries, hotels, famous buildings (<i>the Louvre, the Marriott, the White House</i>).</div></div>
<ul><li><b>Special uses of the</b>: international institutions (<i>the EU, the IMF</i>) · nationalities and groups (<i>the Spanish, the unemployed</i>) · <i>in the past, at the moment, in the future</i> (but <i>at present</i>) · decades and centuries (<i>the 1960s, the 21st century</i>) · compass points (<i>in the south-west</i>) · instruments (<i>play the guitar</i>) · job titles (<i>the Marketing Director</i>) · newspapers (<i>The Economist</i>).</li><li><b>No article</b>: company names · years, months, days (<i>in 2001, on Thursday</i>) · <i>at Christmas</i> · <i>at night, at midnight</i> (but <i>in the morning</i>) · languages (<i>English</i>) · transport in general (<i>by car, on foot</i>) · meals in general (<i>lunch</i>) · <i>in hospital / prison / bed / class / court</i>, <i>at/to work / school / university</i> · <mark class="k">at home, go home</mark> (NOT go to the home).</li><li><b>General vs specific</b>: <i>Cars are a big problem in city centres</i> / <i>The cars our salesforce use are all VWs</i> · <i>Money makes the world go round</i> / <i>The money we’ve invested…</i></li></ul>
<div class="box piege"><b class="t">French speakers’ traps</b>Generalisations take <b>no article</b> in English: <i>La vie est belle</i> = <b>Life</b> is beautiful; <i>Les jobs sont rares</i> = <b>Jobs</b> are hard to find; <i>J’aime le football</i> = I like <b>football</b>. Jobs take <b>a</b>: <i>She is <b>an</b> engineer</i> (elle est ingénieure).</div>`}
],
diagrams:`
<div class="dg"><h3>Past and present tenses on a timeline</h3><p class="hint">Dark dot = now; bar = duration.</p>
${EFB.TL([
{t:'Past simple',f:'did',pts:[{x:30,l:'yesterday'},{x:90,l:'now',now:true}],ex:'I checked the figures yesterday. (finished, time known)'},
{t:'Past continuous',f:'was doing',bar:[18,42],pts:[{x:32,l:'phone rang'},{x:90,l:'now',now:true}],ex:'I was working when the phone rang. (background + event)'},
{t:'Past perfect',f:'had done',pts:[{x:20,l:'she left'},{x:40,l:'we arrived'},{x:90,l:'now',now:true}],ex:'When we arrived, she had left. (earlier past)'},
{t:'Present perfect',f:'have done',bar:[30,90],pts:[{x:30,l:'2016'},{x:90,l:'now',now:true}],ex:'I’ve lived here for ten years / since 2016. (still true)'},
{t:'Present perfect continuous',f:'have been doing',bar:[50,90],pts:[{x:50,l:'Monday'},{x:90,l:'now',now:true}],ex:'I’ve been working on this report all week. (activity, duration)'}])}</div>
<div class="dg"><h3>Future forms</h3><p class="hint">From decision to certainty.</p>
<div class="bz-grid">
<div class="bz-card"><span class="en">will</span><b>Instant decision / prediction</b>I’ll call you back.<small>I think it’ll rain.</small></div>
<div class="bz-card"><span class="en">going to</span><b>Plan / evidence</b>I’m going to email her.<small>It’s going to fall!</small></div>
<div class="bz-card"><span class="en">present continuous</span><b>Fixed arrangement</b>I’m meeting Jack at two.</div>
<div class="bz-card"><span class="en">present simple</span><b>Timetable</b>The plane leaves at 12.20.<small>+ after when / as soon as / until</small></div>
<div class="bz-card"><span class="en">will be -ing</span><b>In progress in the future</b>Next year I’ll be working in Brazil.</div>
<div class="bz-card"><span class="en">will have done</span><b>Completed before a future point</b>By June we’ll have sold 20,000.</div></div></div>
<div class="dg"><h3>Quantity words</h3><p class="hint">Countable vs uncountable.</p>
<div class="cols" style="grid-template-columns:repeat(auto-fit,minmax(220px,1fr))">
<div class="node acc"><b>Countable (customers)</b><small>a/an · many · few · a few · fewer · the fewest · (not) as many … as</small></div>
<div class="node"><b>Both</b><small>a lot of · lots of · some · any · more · the most</small></div>
<div class="node dark"><b>Uncountable (information)</b><small>much · little · a little · less · the least · (not) as much … as · a piece of</small></div></div></div>
<div class="dg"><h3>Comparatives in one picture</h3><p class="hint">Adjective length decides the form.</p>
<div class="ipo"><div class="col"><div class="node">cheap → cheaper → the cheapest</div><div class="node">big → bigger → the biggest</div><div class="node">easy → easier → the easiest</div></div><div class="arrow">|</div><div class="col"><div class="node acc">expensive → more / less expensive → the most / least expensive</div><div class="node">good → better → the best</div><div class="node">bad → worse → the worst</div></div><div class="arrow">|</div><div class="col"><div class="node dark">as … as · not as … as · twice as … as</div><div class="node">the sooner…, the better…</div></div></div></div>
<div class="dg"><h3>Question building</h3><p class="hint">Direct, subject, indirect, tag.</p>
<ol class="steps"><li><b>Direct</b>: (question word) + auxiliary + subject + verb<small>Where <b>did you</b> stay?</small></li><li><b>Subject question</b>: who/what + verb (no do)<small>Who <b>called</b>?</small></li><li><b>Indirect</b>: polite phrase + statement order<small>Could you tell me where <b>you stayed</b>? · Do you know <b>if</b> he’s here?</small></li><li><b>Tag</b>: + statement → − tag; − statement → + tag<small>You work here, <b>don’t you</b>? · I’m late, <b>aren’t I</b>? · Let’s go, <b>shall we</b>?</small></li></ol></div>`,
extraTabs:[
TRI([
{title:'Countable or uncountable?',cats:['Countable','Uncountable'],items:[
 {t:'information',c:1},{t:'customer',c:0},{t:'advice',c:1},{t:'equipment',c:1},{t:'suggestion',c:0},{t:'furniture',c:1},{t:'luggage',c:1},{t:'job',c:0},{t:'work (activity)',c:1},{t:'news',c:1},{t:'machine',c:0},{t:'research',c:1},{t:'report',c:0},{t:'traffic',c:1},{t:'accommodation',c:1},{t:'trip',c:0}]},
{title:'a, an, the or no article?',cats:['a','an','the','no article'],items:[
 {t:'___ university',c:0,w:'Sound /j/.'},{t:'___ hour',c:1,w:'Silent h.'},{t:'___ MBA',c:1,w:'Sound /em/.'},{t:'___ European law',c:0,w:'Sound /j/.'},{t:'___ Netherlands',c:2},{t:'___ Lake Lucerne',c:3},{t:'___ EU',c:2},{t:'I work for ___ HSBC.',c:3},{t:'___ Time is money.',c:3},{t:'___ Atlantic',c:2},{t:'go ___ home',c:3},{t:'She is ___ engineer.',c:1}]},
{title:'Which tense?',cats:['Past simple','Present perfect','Past perfect','Past continuous'],items:[
 {t:'I ___ (meet) her two years ago.',c:0},{t:'I ___ (know) her since 2019.',c:1},{t:'When I arrived, the meeting ___ (already/start).',c:2},{t:'I ___ (drive) to work when the accident happened.',c:3},{t:'Have you ever ___ (be) to Singapore?',c:1},{t:'We ___ (sign) the contract last Friday.',c:0},{t:'Good news! We ___ (win) the contract!',c:1},{t:'I realized I ___ (leave) my papers behind.',c:2}]},
{title:'Which preposition? (units 47–49)',cats:['on','for','of','to','with','in'],items:[
 {t:'depend ___',c:0},{t:'apply ___ a job',c:1},{t:'consist ___',c:2},{t:'belong ___',c:3},{t:'comply ___',c:4},{t:'specialize ___',c:5},{t:'interested ___',c:5},{t:'responsible ___',c:1},{t:'aware ___',c:2},{t:'similar ___',c:3},{t:'disappointed ___',c:4},{t:'keen ___',c:0},{t:'a solution ___ a problem',c:3},{t:'a lack ___ time',c:2},{t:'demand ___ a product',c:1},{t:'investment ___ R&D',c:5}]},
{title:'Which future form?',cats:['will','be going to','present continuous','present simple'],items:[
 {t:'The phone is ringing! – I ___ answer it.',c:0,w:'Instant decision.'},{t:'Look at those clouds! It ___ rain.',c:1,w:'Present evidence.'},{t:'I ___ (meet) the bank manager at 2 pm tomorrow.',c:2,w:'Fixed arrangement.'},{t:'The train ___ (leave) at 8.15.',c:3,w:'Timetable.'},{t:'When she ___ (arrive), I’ll tell her.',c:3,w:'After when → present.'},{t:'We’ve decided: we ___ open an office in Lyon.',c:1,w:'Plan already decided.'}]}
],'Sorting exercises'),
EFB.GAP([
{title:'Test 1 · Past time (units 3–4)',items:[
 {s:'A: Did you ___ (get) the email I sent you? B: Yes, thanks, I ___.',a:['get','did']},
 {s:'While we ___ (market) the product, our main distributor suddenly went bust.',a:['were marketing']},
 {s:'Anne ___ (explain) her proposals when Pedro suddenly ___ (interrupt) her.',a:['was explaining','interrupted']},
 {s:'When we arrived at Sue’s office, she ___ (leave) – she wasn’t there.',a:['had left']},
 {s:'It was Friday lunchtime and I still ___ (not finish) the report.',a:['hadn’t finished|had not finished']},
 {s:'I ___ (think) of changing my job for a long time before I finally decided.',a:['had been thinking|’d been thinking']},
 {s:'We ___ do a big sales promotion every summer, but now we don’t.',a:['used to']},
 {s:'Our company ___ (belong) to an American multinational. (state: used to or would?)',a:['used to belong']},
 {s:'He wasn’t very happy ___ I told him the news. (when / while)',a:['when']}]},
{title:'Test 1 · Present perfect (units 5–6)',items:[
 {s:'I ___ (live) in Milan many years ago.',a:['lived']},
 {s:'I ___ (live) in Milan since 2008 and I still love it.',a:['have lived|’ve lived|have been living|’ve been living']},
 {s:'He’s worked here ___ three months / ___ May.',a:['for','since']},
 {s:'Have you finished the report ___? – No, not ___.',a:['yet','yet']},
 {s:'We have ___ made 75% of our planned investment.',a:['already']},
 {s:'She’s ___ to Head Office. I hope everything will be sorted out. (she is still there)',a:['gone']},
 {s:'I ___ (write) three reports this week.',a:['have written|’ve written']},
 {s:'You’re late! I ___ (wait) here for ages!',a:['have been waiting|’ve been waiting']},
 {s:'Have you ever ___ (speak) to a large audience? – Yes, last year I ___ (give) a talk in Berne.',a:['spoken','gave']}]},
{title:'Test 1 · Nouns and comparing (units 30, 37–38)',items:[
 {s:'Can you give me some ___? (information / informations)',a:['information']},
 {s:'There aren’t ___ spaces in the car park. (many / much)',a:['many']},
 {s:'I don’t have ___ free time. (many / much)',a:['much']},
 {s:'Luckily, ___ time is still left. (a little / a few)',a:['a little']},
 {s:'Model C40 is more powerful ___ model C30.',a:['than']},
 {s:'Of all the hotel breakfasts I’ve had, this one is the ___. (bad)',a:['worst']},
 {s:'The C40 is not ___ powerful ___ the C60.',a:['as|so','as']},
 {s:'The ___ we sign the deal, the ___ we can start production. (quick, soon)',a:['quicker','sooner']},
 {s:'We have ___ people working for us now than two years ago. (less / fewer)',a:['fewer']},
 {s:'This is ___ largest retailer in the US. (very large difference: by far / easily)',a:['by far the|easily the']}]},
{title:'Test 2 · Prepositions (units 47–49)',items:[
 {s:'It depends ___ the price.',a:['on']},{s:'I’ve applied ___ a job at Siemens.',a:['for']},{s:'The process consists ___ four main stages.',a:['of']},
 {s:'Does your machinery comply ___ safety regulations?',a:['with']},{s:'We’ve spent €2m ___ advertising this year.',a:['on']},{s:'Can you explain the problem ___ me?',a:['to']},
 {s:'I must apologize ___ Susan ___ my behaviour.',a:['to','for']},{s:'This situation results ___ bad planning and will result ___ chaos.',a:['from','in']},
 {s:'She is very good ___ figures and good ___ difficult customers.',a:['with|at','with']},{s:'Are you interested ___ looking around the plant?',a:['in']},
 {s:'I’m responsible ___ all the transport and logistics.',a:['for']},{s:'We’re used ___ delays on the metro.',a:['to']},
 {s:'There has been a rise ___ operating profit ___ 3%.',a:['in','of']},{s:'There is a big demand ___ this product.',a:['for']},
 {s:'I apologize for calling this meeting ___ such short notice.',a:['at']},{s:'Your software is quite out ___ date.',a:['of']}]},
{title:'Test 3 · Future (units 7–8)',items:[
 {s:'Great idea! I ___ (do) it tomorrow. (instant decision)',a:['will do|’ll do']},
 {s:'I’m busy on Tuesday: I ___ (see) Jack at two.',a:['am seeing|’m seeing']},
 {s:'When I ___ (see) her, I’ll pass on your message.',a:['see']},
 {s:'We’ll discuss it again after you ___ (get) back.',a:['get']},
 {s:'By the end of the year we ___ (sell) around 20,000 units.',a:['will have sold|’ll have sold']},
 {s:'Next year I ___ (work) in our São Paulo office.',a:['will be working|’ll be working']},
 {s:'I ___ (call) this morning, but we had an urgent problem. (past plan)',a:['was going to call']},
 {s:'He’ll ___ agree with you. / He ___ won’t agree with you. (probably)',a:['probably','probably']}]},
{title:'Test 3 · Questions (units 15–16)',items:[
 {s:'Who ___ you at the airport? (meet: subject question)',a:['met']},
 {s:'What ___? (happen: subject question)',a:['happened']},
 {s:'Could I ask how old ___? (you are)',a:['you are']},
 {s:'Do you know ___ Jane still works here?',a:['if|whether']},
 {s:'You went to the conference, ___?',a:['didn’t you']},
 {s:'He isn’t here, ___?',a:['is he']},
 {s:'I’m a fool, ___?',a:['aren’t I']},
 {s:'Let’s break for coffee now, ___?',a:['shall we']},
 {s:'You had a meeting this morning, ___?',a:['didn’t you']},
 {s:'What was the conference ___? (= How was it?)',a:['like']}]},
{title:'Test 3 · Articles (units 34–35)',items:[
 {s:'I have ___ idea I’d like to discuss.',a:['an']},{s:'Fiona is ___ financial consultant.',a:['a']},{s:'This is ___ fastest machine in our range.',a:['the']},
 {s:'We try to reply to emails within 24 hours, twice ___ day.',a:['a']},{s:'I admire ___ Italians for their sense of design.',a:['the']},
 {s:'___ Time is money. (no article: leave blank or write “-”)',a:['-|–|no article|']},{s:'She studied in ___ United Kingdom.',a:['the']},
 {s:'He has ___ MBA from INSEAD.',a:['an']},{s:'We met in ___ South of France.',a:['the']},{s:'I was at ___ home yesterday evening. (no article: leave blank or write “-”)',a:['-|–|no article|']}]}
],'Gap-fill exercises')
]};
(function(){
const F=window.FICHE;
F.flashcards=[
{tag:'Unit 3',q:'Past simple: use + 3 time expressions',a:'Completed actions in a finished period: <b>yesterday, last week, two days ago, in 2008</b>.'},
{tag:'Unit 3',q:'Past continuous: use',a:'An action <b>in progress</b> in the past / the background to a completed action: I was working when the phone rang.'},
{tag:'Unit 3',q:'when vs while',a:'<b>while/when/as</b> + past continuous (during) · “at the time that” → only <b>when</b> + past simple.'},
{tag:'Unit 4',q:'Past perfect: form and use',a:'<b>had + past participle</b>: the earlier of two past events. When we arrived, she had left.'},
{tag:'Unit 4',q:'used to vs would',a:'<b>used to</b>: habits and states no longer true · <b>would</b>: repeated actions only (not states).'},
{tag:'Unit 4',q:'Negative / question of used to',a:'I didn’t <b>use</b> to… · Did you <b>use</b> to…?'},
{tag:'Unit 5',q:'3 uses of the present perfect',a:'Situation continuing up to now · life experience (ever/never) · present result of a past event.'},
{tag:'Unit 5',q:'for vs since',a:'<b>for</b> + length of time (for three months) · <b>since</b> + starting point (since May).'},
{tag:'Unit 5',q:'been to vs gone to',a:'<b>been to</b>: went and came back · <b>gone to</b>: is still there.'},
{tag:'Unit 5',q:'already / yet / just',a:'<b>already</b> affirmative · <b>yet</b> questions and negatives (end) · <b>just</b> a short time ago.'},
{tag:'Unit 6',q:'Past simple or present perfect?',a:'Finished time (yesterday, ago) → past simple · time including now (since, so far, this month) → present perfect.'},
{tag:'Unit 6',q:'Present perfect continuous',a:'<b>have been + -ing</b>: activity from the past up to now, emphasizing duration. Not with how many/how much.'},
{tag:'Unit 6',q:'“Je travaille ici depuis 2 ans”',a:'I <b>have worked / have been working</b> here <b>for</b> two years.'},
{tag:'Unit 30',q:'10 nouns uncountable in English',a:'accommodation · advice · equipment · furniture · information · knowledge · luggage · news · research · traffic (+ work, travel, money…).'},
{tag:'Unit 30',q:'many/few vs much/little',a:'<b>many, few, a few</b> + plural · <b>much, little, a little</b> + uncountable · a lot of: both.'},
{tag:'Unit 30',q:'a few vs few',a:'<b>a few</b> = some (positive) · <b>few</b> = not many (negative). Same for a little / little.'},
{tag:'Unit 30',q:'Plural-only nouns',a:'clothes · contents · earnings · expenses · goods · headquarters · premises · police · surroundings.'},
{tag:'Unit 37',q:'Comparatives: cheap, big, easy, modern',a:'cheaper · bigger · easier · more modern.'},
{tag:'Unit 37',q:'good / bad / far',a:'better, the best · worse, the worst · farther/further, the farthest/furthest.'},
{tag:'Unit 38',q:'Small vs large differences',a:'a bit / slightly more… · much / far / considerably more… · not nearly as… as · twice as… as.'},
{tag:'Unit 38',q:'“Plus… plus…”',a:'<b>The</b> quicker we sign, <b>the</b> sooner we start.'},
{tag:'Unit 38',q:'fewer vs less',a:'<b>fewer</b> + countable (people) · <b>less</b> + uncountable (money).'},
{tag:'Unit 47',q:'depend · rely · insist · focus',a:'all + <b>on</b>.'},
{tag:'Unit 47',q:'apply · pay · wait · qualify · cater',a:'all + <b>for</b>.'},
{tag:'Unit 47',q:'consist · approve · belong · comply · benefit',a:'consist <b>of</b> · approve <b>of</b> · belong <b>to</b> · comply <b>with</b> · benefit <b>from</b>.'},
{tag:'Unit 47',q:'result from vs result in',a:'<b>from</b> = the cause · <b>in</b> = the consequence.'},
{tag:'Unit 47',q:'work at / for / on',a:'<b>at</b> a place (UBS) · <b>for</b> an employer · <b>on</b> a project.'},
{tag:'Unit 48',q:'interested · good (ability) · responsible · aware · keen',a:'interested <b>in</b> · good <b>at</b> · responsible <b>for</b> · aware <b>of</b> · keen <b>on</b>.'},
{tag:'Unit 48',q:'angry with / about',a:'angry <b>with</b> a person · angry <b>about</b> a thing.'},
{tag:'Unit 48',q:'be used to',a:'= be accustomed to + noun / <b>-ing</b>: We’re used to working late.'},
{tag:'Unit 49',q:'a rise ___ profit ___ 3%',a:'a rise <b>in</b> profit <b>of</b> 3%.'},
{tag:'Unit 49',q:'demand · need · request · solution · lack',a:'demand/need/request <b>for</b> · solution <b>to</b> · lack <b>of</b>.'},
{tag:'Unit 49',q:'in advance · in stock · on purpose · by mistake · at short notice',a:'beforehand · available in the warehouse · deliberately · accidentally · with little warning.'},
{tag:'Unit 7',q:'will vs going to (decisions)',a:'<b>will</b>: instant decision · <b>going to</b>: plan already made.'},
{tag:'Unit 7',q:'Present continuous for the future',a:'Fixed <b>arrangements</b> with time/place: I’m meeting her at ten.'},
{tag:'Unit 8',q:'After when / as soon as / until…',a:'Present simple or present perfect, <b>not will</b>: When I see her, I’ll tell her.'},
{tag:'Unit 8',q:'Future continuous vs future perfect',a:'<b>will be doing</b>: in progress at a future time · <b>will have done</b>: completed before a future point (by…).'},
{tag:'Unit 8',q:'was going to',a:'A past plan that didn’t happen.'},
{tag:'Unit 15',q:'Subject question',a:'Who/what = subject → no do: Who <b>called</b>? What <b>happened</b>?'},
{tag:'Unit 15',q:'What vs which',a:'<b>what</b>: many possible answers · <b>which</b>: limited choice; which of / which one.'},
{tag:'Unit 16',q:'Indirect question word order',a:'Statement order: Could you tell me where <b>the station is</b>? · Do you know <b>if</b> he works here?'},
{tag:'Unit 16',q:'Tags: I am… / Let’s… / You had (main verb)…',a:'aren’t I? · shall we? · didn’t you?'},
{tag:'Unit 16',q:'What … for? / What … like?',a:'= why (purpose) · = how (opinion, description).'},
{tag:'Unit 34',q:'a or an?',a:'It depends on the sound: <b>a</b> university, a European · <b>an</b> hour, an MBA.'},
{tag:'Unit 34',q:'General meaning',a:'No article with plurals/uncountables: <b>Time</b> is money. <b>Jobs</b> are hard to find.'},
{tag:'Unit 35',q:'Places with “the”',a:'Plurals (the Alps) · the UK/US · rivers, seas, oceans · hotels, theatres, famous buildings · the South of France.'},
{tag:'Unit 35',q:'No article',a:'Countries, cities, lakes, mountains, streets, airports · companies · at home · by car · at night · in 2001.'}
];
const Q=(q,o,a,e)=>({q,o,a,e});
const S=[
{name:'Part 1',desc:'Units 3–4 · Past time',q:[
Q('“I ___ the figures very carefully yesterday.”',['have checked','checked','was checking','had checked'],1,'Finished time: past simple.'),
Q('“How ___ when they told you about the job cuts?”',['you felt','did you feel','did you felt','were you feel'],1,'did + infinitive.'),
Q('“I ___ in the departure lounge for two hours when they announced the delay.”',['waited','was waiting','have waited','wait'],1,'Background in progress.'),
Q('“He wasn’t very happy ___ I told him the news.”',['while','when','during','as long as'],1,'At the time that → when + past simple.'),
Q('“When I got to their office, I realized I ___ all my papers behind.”',['left','had left','have left','was leaving'],1,'Earlier past event.'),
Q('“I ___ to work in marketing, but now I’m in finance.”',['use','used','was used','would'],1,''),
Q('“Our company ___ belong to an American multinational.”',['would','used to','was used to','had used'],1,'State → used to, not would.'),
Q('“Did you ___ to spend so much time on reports?”',['used','use','using','uses'],1,'')]},
{name:'Part 2',desc:'Units 5–6 · Connecting past and present',q:[
Q('“I ___ here for about ten years.” (I still live here)',['live','lived','have lived','am living'],2,''),
Q('“He’s worked here ___ May.”',['for','since','during','from'],1,''),
Q('“Have you finished the report ___?”',['already','yet','just','still'],1,''),
Q('“She’s ___ to Head Office. Everything is sorted out now.” (she’s back)',['gone','been','went','go'],1,''),
Q('“Good news! We ___ the contract!”',['won','have won','had won','were winning'],1,'Recent news, present in my mind.'),
Q('“I ___ in Milan many years ago.”',['have lived','lived','have been living','am living'],1,''),
Q('“I’ve ___ on this report all week. I’m exhausted.”',['been working','worked','be working','work'],0,'Activity, duration.'),
Q('“I’ve ___ three reports this week.”',['been writing','written','wrote','writing'],1,'How many → simple.')]},
{name:'Part 3',desc:'Units 30, 37–38 · Nouns and comparing',q:[
Q('Which noun is uncountable?',['suggestion','advice','report','customer'],1,''),
Q('“The new equipment ___ a big improvement.”',['are','is','were','have been'],1,''),
Q('“I don’t have ___ free time.”',['many','much','few','a few'],1,''),
Q('“___ customers replied to our questionnaire. I’m pleased.”',['Few','A few','Little','A little'],1,'Positive meaning.'),
Q('“This year’s profits will be a little higher ___ last year’s.”',['that','than','as','then'],1,''),
Q('“It’s one of the ___ years we have ever had.”',['worse','worst','baddest','most bad'],1,''),
Q('“A is ___ more expensive than B.” (large difference)',['only slightly','considerably','a tiny bit','a little'],1,''),
Q('“We have ___ people working for us now.”',['less','fewer','lesser','few of'],1,'')]},
{name:'Part 4',desc:'Units 47–49 · Prepositions',q:[
Q('“It all depends ___ the price.”',['of','on','from','at'],1,''),
Q('“The process consists ___ four main stages.”',['in','of','on','with'],1,''),
Q('“Does your machinery comply ___ safety regulations?”',['to','with','at','for'],1,''),
Q('“Who does this belong ___?”',['for','to','of','at'],1,''),
Q('“I’m very excited ___ starting my new job.”',['for','about','on','with'],1,''),
Q('“I’ve never been very good ___ dealing with conflict.”',['in','at','with','on'],1,''),
Q('“There has been a rise ___ operating profit of 3%.”',['of','in','on','at'],1,''),
Q('“We need 25% of the total price ___ advance.”',['on','in','at','by'],1,'')]},
{name:'Part 5',desc:'Units 7–8 · Future',q:[
Q('“Great idea! I ___ it tomorrow.” (decided now)',['’m going to do','’ll do','do','’m doing'],1,'Instant decision.'),
Q('“I’m busy on Tuesday: I ___ my bank manager at two.”',['will meet','am meeting','meet','would meet'],1,'Fixed arrangement.'),
Q('“When I ___ her, I’ll pass on your message.”',['will see','see','would see','am going to see'],1,''),
Q('“Be careful! It’s ___ fall.” (I can see it on the edge)',['will','going to','about','due'],1,''),
Q('“By the end of the year we ___ around 20,000 units.”',['will sell have','will have sold','have sold','are selling'],1,''),
Q('“He ___ agree with you.” (negative + probably)',['won’t probably','probably won’t','will not probably','probably will not to'],1,''),
Q('“Jim’s plane ___ at 12.20.” (timetable)',['leaves','will leaving','is leave','left'],0,''),
Q('“I ___ call this morning, but we had an urgent problem.”',['am going to','was going to','will','would have'],1,'Past plan that didn’t happen.')]},
{name:'Part 6',desc:'Units 15–16 · Questions',q:[
Q('“Who ___ you at the airport?” (who is the subject)',['did meet','met','did met','meets did'],1,''),
Q('“What ___?”',['did happen','happened','did happened','was happen'],1,''),
Q('“Could you tell me where ___?”',['is the station','the station is','does the station','station is it'],1,''),
Q('“Do you know ___ Jane still works here?”',['that','if','does','what'],1,''),
Q('“You went to the conference, ___?”',['did you','didn’t you','weren’t you','haven’t you'],1,''),
Q('“I’m late, ___?”',['am not I','aren’t I','isn’t it','don’t I'],1,''),
Q('“Let’s break for coffee, ___?”',['will we','shall we','don’t we','let’s not'],1,''),
Q('“What was the conference ___?” (= How was it?)',['for','like','as','about'],1,'')]},
{name:'Part 7',desc:'Units 34–35 · Articles',q:[
Q('“I’ve got ___ MBA from INSEAD.”',['a','an','the','—'],1,'Vowel sound /em/.'),
Q('“He works for ___ university in Lyon.”',['an','a','the','—'],1,'Sound /j/.'),
Q('“___ is money.”',['The time','Time','A time','The times'],1,''),
Q('“Fiona is ___ financial consultant.”',['—','a','the','an'],1,''),
Q('Which needs “the”?',['France','Lake Lucerne','Netherlands','Hyde Park'],2,'the Netherlands (plural).'),
Q('“I was at ___ yesterday evening.”',['the home','home','a home','my the home'],1,''),
Q('“I admire ___ Italians for their sense of design.”',['—','the','an','some of'],1,''),
Q('“I work for ___ Accenture.”',['the','—','an','a'],1,'Company names: no article.')]}
];
const FINAL=[
Q('“I ___ him two days ago.”',['have seen','saw','had seen','was seeing'],1,''),
Q('“We ___ the report for over an hour when the fire alarm rang.”',['discussed','were discussing','have discussed','discuss'],1,''),
Q('“The rain ___ by the time I arrived.”',['stopped','had stopped','has stopped','was stopping'],1,''),
Q('“I ___ here since Monday.”',['am','have been','was','had been'],1,''),
Q('“Have you ever ___ to a large audience?”',['spoke','spoken','speak','speaking'],1,''),
Q('Which is correct?',['some informations','an information','some information','a few information'],2,''),
Q('“Model C60 is ___ powerful model we make.”',['the most','the more','most','more'],0,''),
Q('“Investors are becoming ___ sophisticated.”',['more and more','most and most','the more','much more and'],0,''),
Q('“I’ve applied ___ a job at Siemens.”',['to','for','on','at'],1,''),
Q('“I’m responsible ___ authorizing new loans.”',['of','for','to','about'],1,''),
Q('“We’re looking ___ a way out of this contract.”',['at','for','after','on'],1,''),
Q('“As soon as I ___, I’ll tell you.”',['will finish','’ve finished','would finish','finished will'],1,''),
Q('“Next year I ___ in our São Paulo office.”',['will be working','will working','am work','would working'],0,''),
Q('“Could I ask how old ___?”',['are you','you are','do you','you be'],1,''),
Q('“You had a meeting this morning, ___?”',['hadn’t you','didn’t you','haven’t you','wasn’t it'],1,''),
Q('“Where do you come ___?”',['from','of','at','in'],0,''),
Q('“She lives in ___ United States.”',['—','the','a','an'],1,''),
Q('“___ are hard to find these days.”',['The jobs','Jobs','A jobs','The job'],1,''),
Q('“There aren’t ___ products on the market now as there used to be.”',['as many','as much','so much','as more'],0,''),
Q('“Dana reminds me ___ my sister.” (she is like her)',['about','of','for','to'],1,'')
];
window.__SERIES=S.concat([{name:'Final MCQ',desc:'All 16 units · '+FINAL.length+' questions',q:FINAL}]);
window.__SERIES.forEach((s,si)=>s.q.forEach((q,j)=>{const T=(j+si)%q.o.length;if(T===q.a)return;const o=q.o.slice();[o[q.a],o[T]]=[o[T],o[q.a]];q.o=o;q.a=T;}));
F.qcm=FINAL;
})();

;return window.FICHE;})();F.ess=ESS["efb-g"]||null;F.essMeta={"course": "English for business", "label": "Grammar", "title": "The 16 units of the self-study programme"};F.nb=NB["efb-g"]||null;F.qcmSeries=window.__SERIES;F.mixName="Random mix";return F;};
CH["efb-exam"]=function(){const F=(function(){window.__SC=undefined;window.__TRI=undefined;window.FICHE=undefined;window.__SERIES=undefined;
window.FICHE={id:'efbx',
sections:[
{id:'fmt',title:'The final exam: format and grading',html:`
<div class="tbl"><table><thead><tr><th>Part</th><th>Points</th><th>What it looks like</th><th>How to revise</th></tr></thead><tbody>
<tr><td><b>1 · Grammar</b></td><td><b>30</b></td><td>Questions from the <b>same pool as the Socrative quizzes</b> of the semester (MCQ, choose the correct form)</td><td>The 16 units of the self-study programme: <b>Grammar</b> chapter (Summary, Gap-fill, 7 MCQ series)</td></tr>
<tr><td><b>2 · Vocabulary</b></td><td><b>30</b></td><td>Questions <b>very similar to the handout exercises</b>: MCQ, definitions, matching exercises, sentences to complete</td><td>All the handouts and PowerPoints of the 4 modules: Sorting &amp; matching and Gap-fill tabs of each module</td></tr>
<tr><td><b>3 · Written expression</b></td><td><b>20</b></td><td>An <b>email</b>, a <b>letter</b> or an <b>essay</b> answering a question, based on one or several of the 4 modules</td><td>Writing practice tab below (6 tasks with model answers)</td></tr></tbody></table></div>
<div class="def"><b>Final mark</b>: 80 points in total, <b>divided by 4</b> → a mark out of 20. The final exam counts for <mark class="k">30% of the course grade</mark>. Date: <b>10 December 2026</b>.</div>
<div class="tbl"><table><thead><tr><th>Course grade (S1)</th><th>Weight</th></tr></thead><tbody>
<tr><td>Participation</td><td>10%</td></tr><tr><td>3 self-study grammar tests</td><td>24%</td></tr><tr><td><b>Final exam</b></td><td><b>30%</b></td></tr><tr><td>CONT1 · Individual presentation</td><td>15%</td></tr><tr><td>CONT2 · Successful leader presentation</td><td>21%</td></tr></tbody></table></div>
<div class="box plus"><b class="t">Complement</b>The exam information slides do not give the length of the written part or the duration of the exam: the advice below (about 200–250 words, a plan before writing, 5 minutes to proofread) is a safe default. Ask your teacher if you can.</div>`},
{id:'plan',title:'A two-day revision plan',html:`
<ol class="steps">
<li><b>Grammar (30 pts)</b><small>Read the Grammar summary unit by unit, do the Gap-fill sets, then the 7 MCQ series. Note every mistake in the “traps” boxes.</small></li>
<li><b>Vocabulary (30 pts)</b><small>For each module: Revision sheet → Sorting &amp; matching → Gap-fill → Flashcards (“to review” pile) → Final MCQ.</small></li>
<li><b>Writing (20 pts)</b><small>Learn one skeleton per format (email, letter, essay) and 10 phrases each; write one task in 30 minutes and compare with the model.</small></li>
<li><b>Mock exam</b><small>Take Mock exam A here (grammar + vocabulary, 60 questions), then Mock exam B in “Mock exams”. Aim for 25/30 in each part.</small></li></ol>`},
{id:'wem',title:'Writing an email or a letter in the exam',html:`
<div class="cols" style="grid-template-columns:repeat(auto-fit,minmax(260px,1fr))">
<div class="box retenir"><b class="t">Email checklist</b><ul><li><b>Subject line</b>: clear and specific</li><li><b>Salutation</b>: Dear Mr/Ms + name (or Dear Sir or Madam)</li><li><b>Purpose</b> in the first line: I am writing to…</li><li><b>Body</b>: one idea per paragraph (bullet points allowed)</li><li><b>Call to action</b>: what you want the reader to do, by when</li><li><b>Sign-off</b> that matches the salutation + full name, position</li></ul></div>
<div class="box retenir"><b class="t">Letter checklist</b><ul><li>Your address, the <b>date</b> (8 December 2026), the recipient’s name, job title and address</li><li><b>Re:</b> subject line</li><li>Dear Ms X → <b>Yours sincerely</b> · Dear Sir or Madam → <b>Yours faithfully</b></li><li>Cover letter: YOU – ME – ME – US; evidence for each quality</li><li>Formal words: require, regarding, provide, ensure, discuss, contact</li><li>Signature, printed name, <b>Enc:</b></li></ul></div></div>
<div class="box piege"><b class="t">Points lost easily</b>Contractions in a formal letter (I’m, don’t) · “Dear Ms Smith … Yours faithfully” · no subject line · “I look forward to hear” · informal words (boss, get, want, a lot of) · no paragraph breaks · spelling of the key words (responsible, business, achievement, sincerely, faithfully).</div>
<h3>Describing a chart in an email (Module 2 + 3)</h3>
<p>Use the description → analysis → evaluation structure inside the body: what the chart shows (source, axes), the overall trend, two key points with figures (soared, levelled off, a sharp drop), the possible reasons, then <b>what it means for the business</b> and a call to action.</p>`},
{id:'wes',title:'Writing an essay (opinion question)',html:`
<ol class="steps">
<li><b>Introduction</b> (3–4 sentences)<small>Hook (question, quotation, surprising fact) · rephrase the question · your position (thesis) · announce the plan.</small></li>
<li><b>Body paragraph 1</b><small>Topic sentence + explanation + <b>example</b> from the course (Duckworth, Mehrabian, a leader, a figure).</small></li>
<li><b>Body paragraph 2</b><small>Second argument or the other side (However, …) + example.</small></li>
<li><b>Conclusion</b><small>To sum up / In conclusion · answer the question clearly · a final thought or recommendation.</small></li></ol>
<div class="tbl"><table><thead><tr><th>Function</th><th>Linking words</th></tr></thead><tbody>
<tr><td>Adding</td><td>Firstly, … Secondly, … Moreover, … Furthermore, … In addition, …</td></tr>
<tr><td>Contrasting</td><td>However, … On the one hand… on the other hand… Although… Whereas… Nevertheless, …</td></tr>
<tr><td>Giving examples</td><td>For example, … For instance, … such as… A good illustration of this is…</td></tr>
<tr><td>Cause and consequence</td><td>because (of) · due to · As a result, … Therefore, … This is why…</td></tr>
<tr><td>Opinion</td><td>In my opinion, … I believe that… It seems to me that… From my point of view, …</td></tr>
<tr><td>Concluding</td><td>To sum up, … In conclusion, … All in all, … Overall, …</td></tr></tbody></table></div>
<div class="box ex"><b class="t">Course content to reuse in an essay</b><ul><li><b>Success</b>: Oxford definition; Richard St John’s 8 traits; adjectives and nouns (determination, persistence, drive).</li><li><b>Grit</b>: passion + perseverance; “the correlation between talent and effort is zero”; Interest, Practice, Purpose, Hope; growth mindset.</li><li><b>Leadership</b>: 7 styles; autocratic in a crisis vs democratic for engagement; Drucker (results), Carnegie (delegation); active listening, emotional intelligence, leading by example.</li><li><b>Presentations</b>: hook, signposting, Mehrabian 55/38/7, rule of 6, eye contact.</li></ul></div>`},
{id:'topics',title:'Possible writing subjects by module',html:`
<div class="tbl"><table><thead><tr><th>Module</th><th>Email / letter</th><th>Essay question</th></tr></thead><tbody>
<tr><td><b>1 · Presentations</b></td><td>Email inviting colleagues to a presentation / sending your slides and asking for feedback</td><td>What makes a great presentation? Is body language more important than words?</td></tr>
<tr><td><b>2 · Graphs &amp; numbers</b></td><td>Email to your boss describing a chart and its consequences for the business</td><td>Are figures always reliable? (misleading graphs)</td></tr>
<tr><td><b>3 · Business writing</b></td><td>Cover letter answering a job ad · formal email requesting a meeting or an internship</td><td>Should a CV include a photo? Is the cover letter still useful?</td></tr>
<tr><td><b>4 · Success &amp; leadership</b></td><td>Letter of regret / press release (Kensington United)</td><td>Is grit more important than talent? What makes a successful leader? Are leaders born or made?</td></tr></tbody></table></div>`}
],
diagrams:`
<div class="dg"><h3>The exam in one picture</h3><p class="hint">80 points ÷ 4 = mark /20 · 30% of the course.</p>
<div class="efb-bars"><div><b>Grammar</b><i style="width:100%">30 pts</i></div><div><b>Vocabulary</b><i style="width:100%">30 pts</i></div><div><b>Writing</b><i style="width:67%">20 pts</i></div></div></div>
<div class="dg"><h3>Three writing skeletons</h3><p class="hint">Learn them by heart.</p>
<div class="bz-grid">
<div class="bz-card"><span class="en">email</span><b>Subject → Dear… → purpose → body → call to action → sign-off</b><small>I am writing to… · I look forward to your response.</small></div>
<div class="bz-card"><span class="en">letter</span><b>Addresses + date → Re: → Dear… → YOU / ME / ME / US → Yours… → Enc:</b><small>name known → sincerely · unknown → faithfully</small></div>
<div class="bz-card" style="border-top-color:var(--ink)"><span class="en">essay</span><b>Hook + thesis → argument 1 → argument 2 / however → conclusion</b><small>Firstly · Moreover · However · To sum up</small></div></div></div>`,
extraTabs:[
EFB.WRITE([
{tag:'Email · Modules 2 + 3',title:'Email to your boss about a chart',prompt:'<p>You work for a car dealership network in the US. Write an email to your boss, <b>James Nolan</b>, explaining the chart on US sales of hybrid (HEV) and plug-in (PEV) electric vehicles, 2000–2021 (see Module 2, Writing practice). Give some details and say how this information could <b>affect your business</b>. Respect the structure and the formality.</p>',
 check:['Specific subject line','Dear Mr Nolan, … Yours sincerely / Kind regards (if first-name terms)','Purpose in the first sentence','Description + two key trends with figures (soared, peaked, levelled off)','Reasons (possibly because of… / due to…)','Consequences for the business + call to action','No contractions or informal words'],
 model:'<p><b>Subject: US electric vehicle sales 2000–2021 – impact on our 2027 strategy</b></p><p>Dear Mr Nolan,</p><p>I am writing to share an analysis of US sales of hybrid-electric (HEV) and plug-in electric vehicles (PEV) between 2000 and 2021, as requested at our last meeting.</p><p>The bar chart shows annual sales in thousands of vehicles. Overall, sales of both types increased dramatically. Hybrid sales rose from fewer than 10,000 units in 2000 to a peak of nearly 500,000 in 2013, then fluctuated before shooting up to a record 637,400 in 2021. Plug-in vehicles only appeared around 2011, but their sales grew steadily and then surged to 607,600 in 2021, almost catching up with hybrids.</p><p>This is possibly due to lower battery prices and government incentives. If the trend continues, plug-in vehicles are likely to overtake hybrids within the next two years.</p><p>For our business, this means that we should increase our stock of plug-in models, train our sales staff in charging solutions and consider installing charging points at our main sites.</p><p>I would be happy to discuss these proposals at our meeting next week. Please let me know if you require any further information.</p><p>Yours sincerely,</p><p>Alex Martin<br>Sales Analyst</p>',
 notes:'<ul><li>Structure of the course email + the description/analysis/evaluation structure of Module 2.</li><li>Trend vocabulary with figures; prediction (“likely to overtake”).</li><li>Clear call to action and formal closing line (require, further information).</li></ul>'},
{tag:'Letter · Module 3',title:'Cover letter for an internship',prompt:'<p>You saw this advertisement on the <b>Welcome to the Jungle</b> website (ref. DM-27): <i>“BrightBox, a London digital marketing agency, is looking for a motivated business student for a 2-month summer internship (July–August 2027). Requirements: fluent English, social media skills, creativity, team spirit. Send your CV and a cover letter to Ms Sarah Collins, HR Manager, 12 Camden Road, London NW1 9DP.”</i> Write the cover letter.</p>',
 check:['Your address, date, recipient’s name/title/address','Re: line with the position and reference','Dear Ms Collins, … Yours sincerely,','§1 why BrightBox · §2 who you are + where you saw the ad · §3 qualities with evidence · §4 interview + thanks','Availability and length of the internship','Enc: CV','No age, no photo, no contractions'],
 model:'<p>Léa Martin<br>3 rue de la Digue<br>59800 Lille, France<br>+33 (0)6 12 34 56 78<br>lea.martin@ieseg.fr</p><p>8 December 2026</p><p>Ms Sarah Collins<br>HR Manager<br>BrightBox<br>12 Camden Road<br>London NW1 9DP<br>United Kingdom</p><p><b>Re: Application for the summer internship in digital marketing (ref. DM-27)</b></p><p>Dear Ms Collins,</p><p>The fact that BrightBox prides itself on bold, creative campaigns for young brands strongly appeals to me, as I am keen to develop my skills in digital marketing in an international environment.</p><p>I am a first-year student at IESEG School of Management in Lille and I am writing to apply for the summer internship advertised on the Welcome to the Jungle website. I would be available from 1 July to 31 August 2027.</p><p>I believe I have the skills you are looking for. Last year I managed the Instagram account of my student association and increased its number of followers by 40% in six months, which taught me to plan content and analyse engagement figures. I also enjoy working in a team: during a group project this semester, I coordinated four students and we delivered our presentation on time. Finally, I have an excellent command of English and a working knowledge of Spanish.</p><p>I would welcome the opportunity to discuss my application with you at an interview. Thank you for considering my application. I look forward to hearing from you.</p><p>Yours sincerely,</p><p><i>(signature)</i><br>Léa Martin</p><p>Enc: CV</p>',
 notes:'<ul><li>Handout layout and YOU–ME–ME–US structure.</li><li>Each quality is supported by a piece of evidence (+40% followers, coordinated four students).</li><li>Availability and length of the internship, as the handout requires.</li></ul>'},
{tag:'Letter · Module 4',title:'Kensington United: letter of regret',prompt:'<p>You are Ingrid Tauber, Commercial Director of Kensington United. The negotiation with Universal Communications plc about a new sponsorship deal has failed. Write a letter to your opposite number, <b>Mr David Hall</b>, Head of Sponsorship, expressing your <b>regret</b> that you were unable to make a deal, and saying that you might be willing to <b>reopen negotiations</b> in the future, as there could be areas of mutual benefit.</p>',
 check:['Formal layout, Re: line','Dear Mr Hall, … Yours sincerely,','Thanks + regret','Main reasons, stated diplomatically','Areas of mutual benefit + door open for the future','Polite closing line'],
 model:'<p><b>Re: Sponsorship negotiations – 10 May</b></p><p>Dear Mr Hall,</p><p>Thank you for the time you and your team spent at Kensington Football Ground on 10 May to discuss a possible sponsorship agreement between Kensington United and Universal Communications.</p><p>I very much regret that we were unable to reach an agreement. As you know, our positions remained too far apart on two key points: the total value of the contract and the timing of payments. We were also unable to accept the level of control over our players’ activities that your proposal required.</p><p>However, I am convinced that there are clear areas of mutual benefit. Our popularity in Asia, with around 40 million fans, could help Universal Communications boost sales of its mobile phones, and our youth training scheme and international matches offer many commercial opportunities.</p><p>For this reason, we would be willing to reopen negotiations in the future, should your company wish to review its proposal. Please do not hesitate to contact me if you would like to arrange a further meeting.</p><p>I look forward to hearing from you.</p><p>Yours sincerely,</p><p>Ingrid Tauber<br>Commercial Director, Kensington United</p>',
 notes:'<ul><li>The tone the task asks for: regret, diplomacy, door left open.</li><li>Reuses the case-study facts (agenda items, 40 million fans in Asia).</li></ul>'},
{tag:'Essay · Module 4',title:'Is grit more important than talent for success?',prompt:'<p>Answer the question in a structured essay (about 250 words), using examples from the course.</p>',
 check:['Hook + clear thesis in the introduction','Two body paragraphs with topic sentences','At least two course examples (Duckworth, St John, a leader)','Linking words (Firstly, Moreover, However…)','A conclusion that answers the question','Varied vocabulary: perseverance, determination, resilience'],
 model:'<p>Why do some gifted people never succeed while others with average abilities reach the top? Many people believe that success depends on natural talent. In my opinion, however, grit is more important than talent, although talent still plays a role.</p><p>Firstly, research supports the power of grit. Angela Duckworth, a psychologist at the University of Pennsylvania, defines grit as passion and perseverance for long-term goals. When she taught maths in New York, she noticed that some of her best students did not have the highest IQ scores. Her later studies, at West Point for example, showed that grit was a better predictor of success than intelligence. As she says, “the correlation between talent and effort is zero”.</p><p>Moreover, successful people themselves describe hard work and persistence as their secret. Richard St John interviewed around 500 successful people and found eight common traits, including passion, work, focus and persistence. None of them is a natural gift: they can all be developed, which matches the idea of a growth mindset.</p><p>However, talent should not be ignored. In sport or music, a minimum of ability is necessary, and talent makes progress faster. Grit is what turns that talent into real achievement.</p><p>To sum up, talent may open the door, but grit keeps you in the room. For students, this is good news: perseverance, practice and hope are qualities that anyone can build.</p>',
 notes:'<ul><li>Clear thesis with a nuance (talent still plays a role).</li><li>Precise course references: Duckworth’s definition and quote, St John’s 8 traits, growth mindset.</li><li>Linking words: Firstly, Moreover, However, To sum up.</li></ul>'},
{tag:'Essay · Module 4',title:'What makes a successful leader?',prompt:'<p>Write an essay of about 250 words. Refer to leadership styles and personal qualities studied in Module 4.</p>',
 check:['Definition or hook in the introduction','Qualities with nouns (charisma, determination, vision)','At least two leadership styles compared','An example of a real leader','Conclusion with your own view'],
 model:'<p>Peter Drucker wrote that “leadership is defined by results, not attributes”. Yet the results of a team depend largely on the qualities and the style of its leader. In my view, a successful leader combines strong personal qualities with the ability to adapt their leadership style.</p><p>Firstly, successful leaders share certain qualities. They are determined and persistent, so they do not give up when the team faces obstacles. They also need charisma and enthusiasm to inspire others, and emotional intelligence to understand their team. Finally, a good leader leads by example: they keep their promises, admit their mistakes and learn from them.</p><p>Secondly, there is no single best style. An autocratic style can be effective in a crisis, when decisions must be taken quickly, but if it is used all the time it demotivates people and increases staff turnover. A democratic leader, who asks for input before deciding, builds trust and engagement, while a laissez-faire style works only with highly skilled and motivated people. A visionary leader such as Steve Jobs drove change by inspiring trust in new ideas, even if he could also be very demanding.</p><p>Finally, as Andrew Carnegie said, no one can be a great leader who wants to do everything alone. Delegating allows the team to grow and helps the leader manage the workload.</p><p>In conclusion, a successful leader is not born with one perfect style: they combine determination, charisma and empathy, and choose the right style for each situation.</p>',
 notes:'<ul><li>Quotes from the slides (Drucker, Carnegie) used as hook and argument.</li><li>The three styles of the PPT quiz with their advantages and risks.</li><li>Nouns from the success vocabulary.</li></ul>'},
{tag:'Essay · Module 1',title:'Is body language more important than words in a presentation?',prompt:'<p>Write an essay of about 250 words using what you learnt in Module 1.</p>',
 check:['Hook + thesis','Mehrabian’s figures used carefully (with the nuance)','Examples of good and bad body language','The role of words and structure (signposting)','Conclusion'],
 model:'<p>According to Dr Albert Mehrabian, 55% of a message is visual, 38% is vocal and only 7% comes from the words we use. Does this mean that body language matters more than words in a presentation? I believe that body language is essential to make a good impression, but that a presentation also needs carefully chosen words.</p><p>On the one hand, the audience forms its first impression in the first two minutes, mostly from non-verbal signals. A presenter with a good posture, who keeps eye contact, smiles and moves purposefully, looks confident. On the contrary, a speaker who crosses their arms, puts their hands in their pockets or looks at their slides loses the audience. The voice matters too: volume, pauses and stress on key words keep people listening.</p><p>On the other hand, Mehrabian’s figures concern the communication of feelings and attitudes, not every message. In a business presentation, the audience must understand and remember information. This is why words remain crucial: a clear objective, a strong hook and signposting phrases such as “This leads me to my next point” make the talk easy to follow. Without them, even a confident speaker will not convince anyone.</p><p>To sum up, body language and words work together. Body language wins the audience’s attention and trust, while words carry the message. A good presenter prepares both: the story they know and the way they tell it.</p>',
 notes:'<ul><li>Uses the figures and adds the nuance seen in the Summary.</li><li>Vocabulary of the module: posture, eye contact, signposting, hook.</li></ul>'}
],'Writing practice')
]};
(function(){
const F=window.FICHE;
F.flashcards=[
{tag:'Exam',q:'Structure of the final exam',a:'Grammar <b>30</b> + Vocabulary <b>30</b> + Writing <b>20</b> = 80 points ÷ 4 → /20 · <b>30%</b> of the course grade.'},
{tag:'Exam',q:'Where do the grammar questions come from?',a:'The same pool as the <b>Socrative quizzes</b> (units 3–8, 15–16, 30, 34–35, 37–38, 47–49).'},
{tag:'Exam',q:'What do the vocabulary questions look like?',a:'Very similar to the handout exercises: MCQ, definitions, matching, sentences to complete.'},
{tag:'Email',q:'Open a formal email (purpose)',a:'I am writing to inquire about / to request / to inform you that…'},
{tag:'Email',q:'Refer to an attachment',a:'Please find attached… / I have attached… for your information.'},
{tag:'Email',q:'Call to action',a:'Could you please confirm… by Friday? · I would be grateful if you could…'},
{tag:'Email',q:'Formal closing line',a:'Please do not hesitate to contact me if you require any further information.'},
{tag:'Letter',q:'Express regret',a:'I very much regret that we were unable to reach an agreement.'},
{tag:'Letter',q:'Leave the door open',a:'We would be willing to reopen negotiations in the future, as there could be areas of mutual benefit.'},
{tag:'Letter',q:'Thank someone formally',a:'Thank you for the time you spent… / Thank you for considering my application.'},
{tag:'Essay',q:'Give your opinion (3 ways)',a:'In my opinion… · I believe that… · From my point of view…'},
{tag:'Essay',q:'Add an argument',a:'Firstly… Secondly… Moreover… Furthermore… In addition…'},
{tag:'Essay',q:'Contrast',a:'However… · On the one hand… on the other hand… · Although… · Nevertheless…'},
{tag:'Essay',q:'Conclude',a:'To sum up… · In conclusion… · All in all…'},
{tag:'Essay',q:'Cause and consequence',a:'due to · because of · As a result… · Therefore… · This is why…'},
{tag:'Chart email',q:'Describe a chart in two sentences',a:'The chart shows… Overall, X soared/fell… This is possibly due to…'},
{tag:'Chart email',q:'Link the chart to the business',a:'For our business, this means that we should… · This could affect our sales/costs by…'}
];
const Q=(q,o,a,e)=>({q,o,a,e});
const G=[
Q('“While I ___ for the USB stick, I suddenly remembered I had left it at home.”',['looked','was looking','have looked','had looked'],1,'Unit 3'),
Q('“After the group ___ the company, they started to sell the assets.”',['were buying','had bought','have bought','buys'],1,'Unit 4'),
Q('“Dieter ___ a PC, but then he changed to an Apple.”',['used to have','was having','has had','would have'],0,'Unit 4'),
Q('“The last time something like this ___, she called a press conference.”',['happened','has happened','was happening','happens'],0,'Unit 3'),
Q('“I ___ this software before. It’s new to me.”',['never used','have never used','had never use','am never using'],1,'Unit 5'),
Q('“Growth in Asia ___ 5% annually over the past few years.”',['exceeded','has exceeded','exceeds','had exceeded'],1,'Unit 5'),
Q('“How long ___ here?” – “Since 2022.”',['do you work','have you worked','did you work','are you working'],1,'Unit 6'),
Q('“I’ve been calling her ___ afternoon, but she’s always in a meeting.”',['all','since','for','during the all'],0,'Unit 6'),
Q('“The news ___ very good this morning.”',['are','is','were','have been'],1,'Unit 30'),
Q('“Can I give you ___ advice?”',['an','a piece of','many pieces','a few of'],1,'Unit 30'),
Q('“There isn’t ___ space in my office.”',['many','much','few','a few'],1,'Unit 30'),
Q('“This is the most fuel-efficient car we have ___ produced.”',['never','ever','yet','already'],1,'Unit 37'),
Q('“Their share price rose almost as rapidly ___ it fell.”',['than','as','that','like'],1,'Unit 38'),
Q('“The new BMW is slightly different ___ its predecessor.”',['of','from','than','with'],1,'Unit 38'),
Q('“Can I count ___ your support?”',['with','on','for','in'],1,'Unit 47'),
Q('“We’ve spent a lot ___ advertising.”',['for','on','in','at'],1,'Unit 47'),
Q('“I’ve never heard ___ that company in my life.”',['about','of','from','on'],1,'Unit 47'),
Q('“Are you happy ___ my suggestion?”',['for','with','on','in'],1,'Unit 48'),
Q('“The Finance Director is directly responsible ___ the CEO.”',['for','to','of','with'],1,'Unit 48'),
Q('“Our company is famous ___ the quality of its engineering.”',['of','for','by','with'],1,'Unit 48'),
Q('“Is there an alternative ___ this plan?”',['of','to','for','at'],1,'Unit 49'),
Q('“We don’t have that colour ___ stock.”',['on','in','at','by'],1,'Unit 49'),
Q('“I think we’ll ___ open an office in Taipei next year.”',['probably','be probably','probable','probably to'],0,'Unit 7'),
Q('“Our boss ___ next year.” (fixed date in the calendar)',['retires','will be retire','retired','is retire'],0,'Unit 8'),
Q('“He is ___ to name his replacement within the next few days.”',['due','about','going','expected for'],0,'Unit 8'),
Q('“___ of the proposals did you accept?”',['What','Which','Who','How'],1,'Unit 15'),
Q('“Don’t you think the costs are too high?” is used to:',['ask for a price','disagree politely','give an order','check a fact'],1,'Unit 15'),
Q('“What is this switch ___?”',['like','for','about','to'],1,'Unit 16'),
Q('“We use the ___ with superlatives.”',['a','the','an','zero article'],1,'Unit 34'),
Q('“He was taken to ___ hospital for a check-up.” (general purpose)',['the','—','a','an'],1,'Unit 35')
];
const V=[
Q('“___ of BCC, I’d like to welcome you here.”',['On behalf','In name','On the part','In charge'],0,'M1'),
Q('“I’d like to ___ your attention to this chart.”',['draw','pull','take','bring up'],0,'M1'),
Q('A rhetorical question is used to:',['end the Q&A','hook the audience','introduce a colleague','count the participants'],1,'M1'),
Q('Someone in the audience is falling asleep: they are ___.',['nodding','nodding off','leaning towards you','staring'],1,'M1'),
Q('The use of physical space to communicate is called:',['proxemics','posture','intonation','mannerism'],0,'M1'),
Q('The 6 × 6 rule limits:',['the number of slides and minutes of the talk','bullet points per slide and words per bullet','the number of fonts and colours on each slide','questions and answers'],1,'M1'),
Q('“Let me ___ the main goals of this quarter.” (give the main points)',['outline','outrun','outdo','outset'],0,'M1'),
Q('A sudden, large increase:',['a dip','a surge','a trend','a level'],1,'M2'),
Q('Prices that stop rising and stay stable have:',['bottomed out','levelled off','plummeted','peaked'],1,'M2'),
Q('Which verb means a big decrease?',['soar','plunge','climb','grow'],1,'M2'),
Q('“There was a ___ increase in profits.” (sudden, big)',['sharp','sharply','steady','modest'],0,'M2'),
Q('“Somewhere in the ___ of $3m.”',['region','zone','area','range'],0,'M2'),
Q('How do you say $25.50?',['twenty-five point fifty dollars','twenty-five dollars fifty','twenty-five dollar and fifty','twenty-five fifty dollar cents'],1,'M2'),
Q('Which is correct?',['a four-week waiting list','a four-weeks waiting list','a four weeks’ waiting list','a waiting list of four-week'],0,'M2'),
Q('“Ownership” means:',['possession','a sudden increase','a general direction','a path'],0,'M2'),
Q('A clear subject line is:',['“Hi, just a quick question for you”','“Follow-up on Proposal Submission”','“Question about what we discussed”','“Urgent!!!”'],1,'M3'),
Q('“Dear Sir or Madam” → closing:',['Yours sincerely,','Yours faithfully,','Kind regards,','Cheers,'],1,'M3'),
Q('Formal equivalent of “get in touch with”:',['contact','ping','reach out','touch'],0,'M3'),
Q('Formal equivalent of “give”:',['provide','hand out','pass','offer up'],0,'M3'),
Q('A cover letter should ___ your CV.',['complement','duplicate','replace','copy'],0,'M3'),
Q('In American English a CV is a:',['résumé','cover','profile sheet','vitae'],0,'M3'),
Q('Which is correctly spelt?',['buisness','business','bussiness','busness'],1,'M3'),
Q('A brief statement at the top of the CV about who you are:',['a letter of reference','a personal statement','a list of enclosures','a subject line'],1,'M3'),
Q('The noun of “persistent” is:',['persistence','persistance','persisting','persistency'],0,'M4'),
Q('The noun of “creative” is:',['creation','creativity','creativeness','creator'],1,'M4'),
Q('Grit is a combination of:',['natural talent and luck','passion and perseverance','charisma and money','intelligence and confidence'],1,'M4'),
Q('A leader who asks for input before deciding is:',['autocratic','democratic','laissez-faire','transactional'],1,'M4'),
Q('A leader focused on rewards and disciplinary action:',['transactional','visionary','coach','democratic'],0,'M4'),
Q('“Paying full attention and responding thoughtfully” is:',['active listening','leading by example','delegating','mediating'],0,'M4'),
Q('Over-using an autocratic style increases staff:',['turnover','takeover','turnout','output'],0,'M4')
];
const S=[{name:'Mock exam A · Grammar',desc:'Part 1 · 30 points · units of the self-study programme',q:G},{name:'Mock exam A · Vocabulary',desc:'Part 2 · 30 points · the 4 modules',q:V}];
window.__SERIES=S;
window.__SERIES.forEach((s,si)=>s.q.forEach((q,j)=>{const T=(j*3+si)%q.o.length;if(T===q.a)return;const o=q.o.slice();[o[q.a],o[T]]=[o[T],o[q.a]];q.o=o;q.a=T;}));
F.qcm=V;
})();

;return window.FICHE;})();F.ess=ESS["efb-exam"]||null;F.essMeta={"course": "English for business", "label": "Mock exam A", "title": "Final exam: format, writing practice and mock exam"};F.nb=NB["efb-exam"]||null;F.qcmSeries=window.__SERIES;F.mixName="Random mix";return F;};
CH["efb-final"]=function(){const pool=[];M.courses.find(c=>c.id==="efb").chapters.forEach(x=>{if(x.final)return;const F=CH[x.id]();(F.qcmSeries||[]).forEach(s=>s.q.forEach(q=>pool.push(q.src?q:{...q,src:x.label})))});const fin=QX["efb"].finals;fin.forEach(s=>s.q.forEach(q=>pool.push(q)));return {id:"final-efb",onlyQuiz:true,flashcards:[],qcm:[],qcmSeries:fin,mixPool:pool,mixName:"Random mock exam",mixDesc:"20 questions drawn from the "+pool.length+" questions of the course"}};
Object.assign(QX,{"efb": {"chapters": {}, "finals": [{"name": "Mock exam B · Grammar", "desc": "Part 1 · 30 points", "q": [{"q": "“I ___ some fantastic meals when I was in Brussels.”", "o": ["was eating", "ate", "have eaten", "had eaten"], "a": 1, "e": "Completed actions in a finished period.", "src": "Unit 3"}, {"q": "“Everyone ___ for Hans when he called to say he was stuck in traffic.”", "o": ["was waiting", "waited", "has waited", "waits"], "a": 0, "e": "Background in progress.", "src": "Unit 3"}, {"q": "“I was sure that I ___ the security alarm before leaving.”", "o": ["set", "was setting", "have set", "had set"], "a": 3, "e": "Earlier past event + verb of thinking.", "src": "Unit 4"}, {"q": "“When the company went public, they ___ wind generators for over ten years.”", "o": ["produced", "have been producing", "had been producing", "were produced"], "a": 2, "e": "Situation in progress up to a past point.", "src": "Unit 4"}, {"q": "“Before they built the motorway it ___ take me an hour to get to work.”", "o": ["was", "would", "had", "has"], "a": 1, "e": "Repeated past action: would or used to.", "src": "Unit 4"}, {"q": "“I’ve ___ spoken to her on the phone.” (a few minutes ago)", "o": ["just", "yet", "ever", "since"], "a": 0, "e": "", "src": "Unit 5"}, {"q": "“Our lawyers have often ___ us good advice.”", "o": ["gave", "giving", "give", "given"], "a": 3, "e": "", "src": "Unit 5"}, {"q": "“Production at this site ___ steadily since we started here.”", "o": ["increased", "increases", "has been increasing", "had been increased"], "a": 2, "e": "From the past up to now.", "src": "Unit 6"}, {"q": "“I ___ here. I come every day.” (permanent state)", "o": ["have worked", "work", "am working", "worked"], "a": 1, "e": "Present simple for a permanent state.", "src": "Unit 6"}, {"q": "“Have you spoken to Sue ___ morning?” (it is 11 am)", "o": ["this", "last", "yesterday", "the"], "a": 0, "e": "Unfinished time.", "src": "Unit 6"}, {"q": "Which noun takes a plural verb?", "o": ["equipment", "advice", "information", "premises"], "a": 3, "e": "Plural only: premises, goods, headquarters…", "src": "Unit 30"}, {"q": "“___ time is left, unfortunately.”", "o": ["A little", "A few", "Little", "Few"], "a": 2, "e": "Negative meaning.", "src": "Unit 30"}, {"q": "“Business ___ going well at the moment.” (activity in general)", "o": ["are", "is", "were", "have"], "a": 1, "e": "", "src": "Unit 30"}, {"q": "“The C60 runs faster than the C40 ___.”", "o": ["does", "do", "is", "runs it"], "a": 0, "e": "Auxiliary at the end.", "src": "Unit 37"}, {"q": "“It’s a lot more difficult ___ I thought.”", "o": ["as", "that", "then", "than"], "a": 3, "e": "", "src": "Unit 37"}, {"q": "“A is ___ as expensive as B.” (B costs half the price)", "o": ["double of", "two", "twice", "two times more"], "a": 2, "e": "", "src": "Unit 38"}, {"q": "“Vietnam is one of the ___ developing countries in the world.”", "o": ["more rapid", "most rapidly", "rapidliest", "most rapid"], "a": 1, "e": "Adverb + present participle.", "src": "Unit 38"}, {"q": "“We cater ___ all tastes and budgets.”", "o": ["for", "to", "with", "at"], "a": 0, "e": "", "src": "Unit 47"}, {"q": "“Ask the waiter ___ the dish of the day.”", "o": ["for", "after", "on", "about"], "a": 3, "e": "", "src": "Unit 47"}, {"q": "“We agreed ___ a compromise.”", "o": ["with", "to", "on", "at"], "a": 2, "e": "", "src": "Unit 47"}, {"q": "“I’m very angry ___ them for causing this delay.”", "o": ["about", "with", "on", "for"], "a": 1, "e": "With a person.", "src": "Unit 48"}, {"q": "“Brazil is rich ___ natural resources.”", "o": ["in", "of", "with", "for"], "a": 0, "e": "", "src": "Unit 48"}, {"q": "“There is a strong relationship ___ the two results.”", "o": ["of", "among", "with each", "between"], "a": 3, "e": "", "src": "Unit 49"}, {"q": "“The concert is cancelled due to circumstances ___ our control.”", "o": ["over", "out", "beyond", "under"], "a": 2, "e": "", "src": "Unit 49"}, {"q": "“I’m sure they ___ the new design.” (general belief)", "o": ["are liking", "will like", "like", "are going to liking"], "a": 1, "e": "", "src": "Unit 7"}, {"q": "“The ECB ___ monitor inflation closely.” (plan)", "o": ["is going to", "goes to", "will to", "is about"], "a": 0, "e": "", "src": "Unit 7"}, {"q": "“The pace of development is not ___ slow down.” (very soon)", "o": ["will", "due", "going", "about to"], "a": 3, "e": "", "src": "Unit 8"}, {"q": "“___ I open the window?” (suggestion)", "o": ["Do", "Will", "Shall", "Am"], "a": 2, "e": "", "src": "Unit 8"}, {"q": "“I went to Head Office last week.” – “___?” (interest)", "o": ["Went you", "Did you", "Do you", "Have you"], "a": 1, "e": "Reply question.", "src": "Unit 16"}, {"q": "“We use no article with ___.”", "o": ["company names", "superlatives", "rivers", "the UK"], "a": 0, "e": "", "src": "Unit 35"}]}, {"name": "Mock exam B · Vocabulary", "desc": "Part 2 · 30 points", "q": [{"q": "“The ___ of this short talk is to give you an overview.”", "o": ["top", "end", "aim", "head"], "a": 2, "e": "", "src": "Module 1"}, {"q": "“I’ll come ___ to this in a moment.”", "o": ["on", "back", "over", "after"], "a": 1, "e": "", "src": "Module 1"}, {"q": "“Basically, …” and “To put it simply, …” are used to:", "o": ["focus / emphasize", "refer to visuals", "welcome the audience", "end the Q&A"], "a": 0, "e": "", "src": "Module 1"}, {"q": "Keeping moving your hands because you are nervous:", "o": ["flick", "slouch", "nod", "fidget"], "a": 3, "e": "", "src": "Module 1"}, {"q": "Mehrabian’s rule (course): words represent:", "o": ["55%", "38%", "7%", "93%"], "a": 2, "e": "", "src": "Module 1"}, {"q": "A body-language “do”:", "o": ["frown", "keep eye contact", "put your hands in your pockets", "look at the floor"], "a": 1, "e": "", "src": "Module 1"}, {"q": "“Thanks to all for coming ___ such short notice.”", "o": ["at", "on", "in", "by"], "a": 0, "e": "", "src": "Module 1"}, {"q": "A line graph is used to show:", "o": ["shares of a whole", "the overlap between groups", "a process", "change over time"], "a": 3, "e": "", "src": "Module 2"}, {"q": "“Halve” means:", "o": ["stay the same", "multiply by two", "divide by two", "reach a peak"], "a": 2, "e": "", "src": "Module 2"}, {"q": "“To bottom out” means:", "o": ["to reach the highest point", "to reach the lowest point", "to fluctuate", "to double"], "a": 1, "e": "", "src": "Module 2"}, {"q": "“Modest” means:", "o": ["not large", "very sudden", "widespread", "remarkable"], "a": 0, "e": "", "src": "Module 2"}, {"q": "Which adverb means “gradually, consistently”?", "o": ["dramatically", "strikingly", "abruptly", "steadily"], "a": 3, "e": "", "src": "Module 2"}, {"q": "“Profits declined significantly” = There was a ___ in profits.", "o": ["significant declining", "significantly decline", "significant decline", "declined significance"], "a": 2, "e": "", "src": "Module 2"}, {"q": "How do you say 1,245 (UK)?", "o": ["one thousand and two hundred and forty-five", "one thousand, two hundred and forty-five", "twelve hundreds forty-five", "one comma two four five"], "a": 1, "e": "", "src": "Module 2"}, {"q": "“#” can be read:", "o": ["hashtag", "at", "slash", "dot"], "a": 0, "e": "", "src": "Module 2"}, {"q": "“Yours sincerely” follows:", "o": ["Dear Sir or Madam,", "Dear Sirs,", "To whom it may concern,", "Dear Mr Smith,"], "a": 3, "e": "", "src": "Module 3"}, {"q": "Ms is used for a woman:", "o": ["who is married to a man", "who is single and has no children", "whose marital status is unknown", "who is older"], "a": 2, "e": "", "src": "Module 3"}, {"q": "Formal equivalent of “tell”:", "o": ["say to", "inform", "chat", "speak"], "a": 1, "e": "", "src": "Module 3"}, {"q": "Formal equivalent of “make sure”:", "o": ["ensure", "assure me", "check up", "sure up"], "a": 0, "e": "", "src": "Module 3"}, {"q": "“I wish to apply ___ the position of sales assistant.”", "o": ["to", "on", "at", "for"], "a": 3, "e": "", "src": "Module 3"}, {"q": "“I have an excellent ___ of English.”", "o": ["control", "order", "command", "mastering"], "a": 2, "e": "", "src": "Module 3"}, {"q": "“Enc:” at the end of a letter refers to:", "o": ["encryption", "enclosures", "the end of the letter", "encouragement"], "a": 1, "e": "", "src": "Module 3"}, {"q": "Which is correctly spelt?", "o": ["achievement", "acheivement", "achievment", "acheivment"], "a": 0, "e": "", "src": "Module 3"}, {"q": "The noun of “ambitious”:", "o": ["ambit", "ambitiousness", "ambitive", "ambition"], "a": 3, "e": "", "src": "Module 4"}, {"q": "The noun of “intelligent”:", "o": ["intellect", "intelligency", "intelligence", "intelligentness"], "a": 2, "e": "", "src": "Module 4"}, {"q": "“Ruthless” means:", "o": ["very generous with other people", "ready to hurt others to succeed", "always lucky in business", "very patient"], "a": 1, "e": "", "src": "Module 4"}, {"q": "Which leadership style “drives progress and initiates change”?", "o": ["visionary", "laissez-faire", "transactional", "autocratic"], "a": 0, "e": "", "src": "Module 4"}, {"q": "A coach leader:", "o": ["only uses money as a reward for success", "decides everything alone, like a commander", "gives no supervision", "helps each person improve with regular feedback"], "a": 3, "e": "", "src": "Module 4"}, {"q": "Duckworth’s four keys to grit are Interest, Practice, Purpose and:", "o": ["Luck", "Talent", "Hope", "Money"], "a": 2, "e": "", "src": "Module 4"}, {"q": "How should a leader handle conflict?", "o": ["avoid the issue and hope it disappears", "listen to both sides and mediate fairly", "punish both parties to set an example", "let the strongest win"], "a": 1, "e": "", "src": "Module 4"}]}]}});
Object.assign(ESS,{"efb-1": {"idea": "A presentation has a clear <b>shape</b> (welcome, hook, objective, structure, body with <b>signposts</b>, conclusion, Q&amp;A) and is delivered with the <b>body</b> (55%) and the <b>voice</b> (38%) as much as with words (7%).", "blocks": [{"t": "Opening phrases", "k": "def", "items": [["Welcome", "On behalf of (company), I’d like to welcome you…"], ["Introduce yourself", "I’m in charge of… / responsible for…"], ["Objective", "The aim of this short talk is to…"], ["Hook", "rhetorical question · quotation · surprising statistic"], ["Structure", "I’ve divided my talk into… First… Then… After that I’ll move on to… Finally…"], ["Questions", "Please feel free to interrupt."]]}, {"t": "Main body and end", "k": "def", "items": [["Signpost", "Let’s move on to… · This leads me to… · Just to digress…"], ["Develop", "Let me explain with a concrete example."], ["Focus", "I would like to stress that… · Basically…"], ["Visuals", "I’d like to draw your attention to…"], ["Contributions", "Are there any questions so far?"], ["Conclusion", "That brings me to the end of my presentation."]]}, {"t": "Delivery", "k": "list", "items": ["Mehrabian: 55% visual · 38% vocal · 7% words (feelings and attitudes)", "Do: posture, hands at your side, eye contact, move purposefully, smile", "Don’t: cross arms, hands in pockets, look at slides, fidget, frown", "Voice: volume, speed, stress, tones, pauses, emotion", "Proxemics = use of space (distance, orientation, territoriality)"]}, {"t": "Audience signals", "k": "tab", "head": ["Signal", "Meaning"], "rows": [["nodding · leaning towards you", "interest, agreement"], ["nodding off · slouching · eyes wandering", "boredom"], ["arms folded + staring", "maybe offended → clarify"]]}, {"t": "Slides", "k": "list", "items": ["6 × 6 rule: 6 bullets, 6 words each", "Clear sans-serif font, max 2 sizes", "Text/image balance, clear graphs, less is more"]}, {"t": "Traps", "k": "trap", "items": ["at short notice · begin by + -ing · as you know (not like)", "draw attention to · get back to you on", "The objective is a statement, not a question", "presenTAtion · AUdience · imPRESsion"]}]}, "efb-2": {"idea": "Present a graph in four moves (<b>description → analysis → evaluation → prediction</b>) with precise <b>trend vocabulary</b> (verb + adverb = adjective + noun) and say numbers the English way.", "blocks": [{"t": "Trend verbs", "k": "tab", "head": ["Movement", "Words"], "rows": [["Up", "increase, rise, grow, climb · big: soar, shoot up, surge, rocket"], ["Down", "decrease, fall, drop, decline · big: plunge, plummet"], ["Up & down", "fluctuate, vary"], ["Same", "level off, remain stable/steady"], ["Top / bottom", "peak, reach a peak · bottom out, hit a low"]]}, {"t": "Size of the change", "k": "def", "items": [["Big", "sharp(ly), dramatic(ally), significant(ly), considerable/-ably, steep(ly)"], ["Small", "slight(ly), gradual(ly), steady/steadily, modest(ly), marginal(ly)"], ["None", "negligible, stable"]]}, {"t": "Presenting a graph", "k": "flow", "items": ["The graph from (source) shows…", "The y-axis is… the x-axis is…", "Overall, … I’d like to focus your attention on…", "This is possibly because of / clearly due to…", "A future prediction is that…"]}, {"t": "Saying numbers", "k": "list", "items": ["UK: three thousand, five hundred AND sixty", "10 million, 2 billion (no -s) · 2 million dollars", "6.238 = six point two three eight", "£9.99 = nine pounds ninety-nine", "a fifty-minute lesson (singular)", "1995 nineteen ninety-five · 2001 two thousand and one · 2025 twenty twenty-five"]}, {"t": "Approximations", "k": "list", "items": ["in the region of · give or take · roughly · around", "nearly a fifth · around two thirds · a significant majority"]}, {"t": "Traps", "k": "trap", "items": ["rise/rose/risen (no object) vs raise prices", "a rise IN sales OF 3% · fell BY 2,000 TO 4,000", "% to % change = percentage points", "three hundred people (not hundreds of)"]}]}, "efb-3": {"idea": "Professional writing follows fixed <b>structures</b> (email, cover letter, CV) and a <b>formal register</b>: the salutation decides the closing, every claim needs <b>evidence</b>, and British and American conventions differ.", "blocks": [{"t": "Business email", "k": "flow", "items": ["Subject line (specific)", "Salutation", "Opening line / purpose", "Body (one topic per paragraph)", "Closing line / call to action", "Sign-off + signature"]}, {"t": "Salutation → closing", "k": "tab", "head": ["Opening", "Closing"], "rows": [["Dear Ms Smith (name known)", "Yours sincerely (US Sincerely)"], ["Dear Sir or Madam / Dear Sirs", "Yours faithfully (US Yours truly)"], ["Dear John (first name)", "Kind regards"]]}, {"t": "Cover letter (handout)", "k": "flow", "items": ["Your details · date · employer details · Re:", "§1 YOU: why this company/job", "§2 ME: who I am, how I heard", "§3 ME: suitability + evidence", "§4 US: interview, thanks", "Yours… · signature · Enc: CV"]}, {"t": "Formal words", "k": "def", "items": [["about", "concerning / regarding"], ["need · want", "require · would like"], ["give · tell", "provide sb with · inform"], ["get in touch with", "contact"], ["show · talk about", "demonstrate · discuss"], ["boss · job", "employer · employment"]]}, {"t": "CV", "k": "list", "items": ["Typed, mistake-free, clear, one page, truthful, tailored", "Personal statement at the top: who you are, skills, what and when", "UK/US: no photo, no age, no marital status", "UK CV = US résumé · UK DD/MM/YYYY vs US MM/DD/YYYY"]}, {"t": "Traps", "k": "trap", "items": ["Dear Ms X … Yours faithfully ✗", "look forward to hearing (-ing)", "responsible · correspondence · achievement · business · personnel", "Best regards is too informal for a cover letter"]}]}, "efb-4": {"idea": "Success needs <b>grit</b> (passion + perseverance) more than talent, and leaders succeed by combining qualities (charisma, determination, emotional intelligence) with the right <b>leadership style</b>.", "blocks": [{"t": "Adjective → noun", "k": "list", "items": ["ambitious → ambition · charismatic → charisma · creative → creativity", "driven → drive · enthusiastic → enthusiasm · persistent → persistence", "intuitive → intuition · imaginative → imagination · ruthless → ruthlessness · tough → toughness"]}, {"t": "Grit (Duckworth)", "k": "list", "items": ["Passion and perseverance for a long-term goal", "Talent and effort: correlation zero", "4 keys: Interest, Practice, Purpose, Hope", "Growth mindset: ability to learn can change", "Short Grit Scale: 8 items ÷ 8 → 1 to 5"]}, {"t": "Leadership styles", "k": "def", "items": [["Coach", "develops individuals, feedback"], ["Visionary", "drives change, trust in new ideas"], ["Autocratic", "results, decides alone, military"], ["Laissez-faire", "delegates, little supervision"], ["Democratic", "asks for input, engagement"], ["Transformational", "goals, motivation, charisma"], ["Transactional", "rewards and discipline"]]}, {"t": "PPT quiz scores", "k": "tab", "head": ["Score", "Style"], "rows": [["12–20", "autocratic: crisis ✓, turnover ✗"], ["21–27", "democratic: trust ✓, slow ✗"], ["28–36", "laissez-faire: skilled teams ✓, can backfire ✗"]]}, {"t": "Leadership skills", "k": "list", "items": ["Lead by example · keep promises", "Listen to both sides and mediate fairly", "Delegate to let the team grow", "Admit mistakes · active listening · emotional intelligence"]}, {"t": "Traps", "k": "trap", "items": ["ruthless = negative", "visionary (change) ≠ transformational (goals, motivation) ≠ transactional (rewards)", "persistence (-ence) · enthusiasm", "amBItious · chaRISma · charisMAtic · DELegate"]}]}, "efb-g": {"idea": "Sixteen units: <b>past and present perfect</b> tenses, <b>countable/uncountable</b> nouns, <b>comparing</b>, verb/adjective/noun + <b>preposition</b>, <b>future</b> forms, <b>questions</b> and <b>articles</b>.", "blocks": [{"t": "Tenses", "k": "def", "items": [["Past simple", "finished time: yesterday, ago, in 2010"], ["Past continuous", "in progress / background"], ["Past perfect", "the earlier of two past events"], ["used to / would", "past habits (would: actions only)"], ["Present perfect", "up to now: for/since, ever, yet, already, just"], ["Pres. perf. continuous", "activity + duration (not how many)"]]}, {"t": "Future", "k": "def", "items": [["will", "instant decision, prediction"], ["going to", "plan, evidence"], ["present continuous", "fixed arrangement"], ["present simple", "timetable; after when/as soon as/until"], ["will be -ing / will have done", "in progress / completed by…"], ["was going to", "past plan not done"]]}, {"t": "Nouns and comparing", "k": "list", "items": ["Uncountable: advice, information, equipment, furniture, news, luggage, research, work", "many/few + plural · much/little + uncountable · a few/a little = positive", "-er/-est (1 syllable), more/most (2+), better/best, worse/worst", "not as … as · twice as … as · the sooner…, the better… · fewer (countable) / less"]}, {"t": "Prepositions", "k": "list", "items": ["depend/rely/insist/focus ON · apply/pay/wait FOR · consist OF · belong/object TO · comply WITH · benefit FROM", "interested IN · good AT · responsible FOR · aware OF · keen ON · used TO + -ing", "a rise IN x OF 3% · demand FOR · solution TO · lack OF", "in advance · in stock · on purpose · by mistake · at short notice · out of date"]}, {"t": "Questions and articles", "k": "list", "items": ["Who called? (subject: no do) · Could you tell me where it IS?", "Tags: aren’t I? · shall we? · You had…, didn’t you?", "a university / an hour / an MBA", "No article: general (Time is money), companies, countries, at home", "The: the UK, the Netherlands, rivers, seas, hotels, superlatives"]}, {"t": "Traps", "k": "trap", "items": ["I have been here SINCE Monday / FOR three days", "When I see her (not will see), I’ll tell her", "an information ✗ · less people ✗ · more cheaper ✗", "explain sth TO sb · depend ON · discuss (no preposition)"]}]}, "efb-exam": {"idea": "Final exam (10 Dec 2026): <b>grammar 30</b> + <b>vocabulary 30</b> + <b>writing 20</b> = 80 ÷ 4 → /20, <b>30%</b> of the course grade.", "blocks": [{"t": "The three parts", "k": "tab", "head": ["Part", "Content"], "rows": [["Grammar 30", "Socrative quiz pool: 16 units"], ["Vocabulary 30", "like the handouts: MCQ, definitions, matching, sentences"], ["Writing 20", "email, letter or essay on one or several modules"]]}, {"t": "Email", "k": "flow", "items": ["Subject", "Dear…", "I am writing to…", "Body", "Call to action", "Yours sincerely / faithfully"]}, {"t": "Essay", "k": "flow", "items": ["Hook + thesis", "Argument 1 + example", "Argument 2 / However…", "To sum up…"]}, {"t": "Linking words", "k": "list", "items": ["Firstly · Moreover · Furthermore · In addition", "However · On the one hand… on the other hand · Although", "For example · For instance · such as", "Therefore · As a result · due to · To sum up"]}, {"t": "Traps", "k": "trap", "items": ["No contractions or informal words in formal writing", "Match the closing to the salutation", "Use course examples (Duckworth, Mehrabian, styles)", "Keep 5 minutes to proofread spelling"]}]}});
Object.assign(META,{"efb-1": {"fid": "efb1", "fc": 32, "q": 39, "q1": 8, "series": [{"key": "best", "n": 8}, {"key": "best1", "n": 8}, {"key": "best2", "n": 8}, {"key": "best3", "n": 15}, {"key": "bestmix", "n": 20}], "tabs": ["Fiche de révision", "Synthèse", "Schémas", "Sorting & matching", "Gap-fill exercises", "Flashcards", "QCM"]}, "efb-2": {"fid": "efb2", "fc": 30, "q": 39, "q1": 8, "series": [{"key": "best", "n": 8}, {"key": "best1", "n": 8}, {"key": "best2", "n": 8}, {"key": "best3", "n": 15}, {"key": "bestmix", "n": 20}], "tabs": ["Fiche de révision", "Synthèse", "Schémas", "Say the number", "Sorting & matching", "Gap-fill exercises", "Flashcards", "QCM"]}, "efb-3": {"fid": "efb3", "fc": 32, "q": 39, "q1": 8, "series": [{"key": "best", "n": 8}, {"key": "best1", "n": 8}, {"key": "best2", "n": 8}, {"key": "best3", "n": 15}, {"key": "bestmix", "n": 20}], "tabs": ["Fiche de révision", "Synthèse", "Schémas", "Sorting & matching", "Gap-fill exercises", "Applications corrigées", "Flashcards", "QCM"]}, "efb-4": {"fid": "efb4", "fc": 31, "q": 39, "q1": 8, "series": [{"key": "best", "n": 8}, {"key": "best1", "n": 8}, {"key": "best2", "n": 8}, {"key": "best3", "n": 15}, {"key": "bestmix", "n": 20}], "tabs": ["Fiche de révision", "Synthèse", "Schémas", "Leadership style quiz", "Grit scale", "Sorting & matching", "Gap-fill exercises", "Flashcards", "QCM"]}, "efb-g": {"fid": "efbg", "fc": 47, "q": 76, "q1": 8, "series": [{"key": "best", "n": 8}, {"key": "best1", "n": 8}, {"key": "best2", "n": 8}, {"key": "best3", "n": 8}, {"key": "best4", "n": 8}, {"key": "best5", "n": 8}, {"key": "best6", "n": 8}, {"key": "best7", "n": 20}, {"key": "bestmix", "n": 20}], "tabs": ["Fiche de révision", "Synthèse", "Schémas", "Sorting exercises", "Gap-fill exercises", "Flashcards", "QCM"]}, "efb-exam": {"fid": "efbx", "fc": 17, "q": 60, "q1": 30, "series": [{"key": "best", "n": 30}, {"key": "best1", "n": 30}, {"key": "bestmix", "n": 20}], "tabs": ["Fiche de révision", "Synthèse", "Schémas", "Writing practice", "Flashcards", "QCM"]}, "efb-final": {"fid": "final-efb", "fc": 0, "q": 60, "final": true, "series": [{"key": "best", "n": 30}, {"key": "best1", "n": 30}, {"key": "bestmix", "n": 20}], "tabs": ["Mock exams"]}});
