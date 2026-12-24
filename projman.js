/* Project Management (cours projman, 1807) : fabriques des chapitres, fiches « l’essentiel », examens blancs et outils de calcul.
   Sources : supports MyCourses 2025-2026 (Lecture Sessions 1 à 6, Tutorial Sessions 1 à 3, manuel du cours, lectures). Corrigés recalculés.
   Chapitres déclarés dans index.html (« Semestre 2 »). À charger après le script principal. */
(function(){
const css=document.createElement('style');
css.textContent=`
.pm-net{overflow-x:auto;margin:14px 0}
.pm-net svg{display:block;min-width:620px;width:100%;height:auto}
.pm-net .nd rect{fill:var(--surface);stroke:var(--line);stroke-width:1.5}
.pm-net .nd.cr rect{fill:var(--accent-soft);stroke:var(--accent);stroke-width:2.5}
.pm-net text{fill:var(--ink);font-size:13px;text-anchor:middle}
.pm-net .nm{font-weight:700;font-size:16px}
.pm-net .mu{fill:var(--muted);font-size:12px}
.pm-net path{fill:none;stroke:var(--muted);stroke-width:1.5}
.pm-net path.cr{stroke:var(--accent);stroke-width:3}
.pm-net path.ah{fill:var(--muted);stroke:none}.pm-net path.ah.cr{fill:var(--accent)}
.pm-t{max-width:900px}
.pm-t table{width:100%;border-collapse:collapse;font-size:14.5px}
.pm-t th{text-align:left;padding:6px}
.pm-t td{padding:4px 6px;border-top:1px solid var(--line)}
.pm-t input{font:inherit;color:var(--ink);background:var(--paper);border:1px solid var(--line);border-radius:8px;padding:6px 9px;width:100%;box-sizing:border-box;min-width:54px}
.pm-t .out{border:2px solid var(--accent);border-radius:12px;padding:14px 16px;margin:16px 0;background:var(--accent-soft);line-height:1.6}
.pm-t .pick{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 14px}
.pm-t .g{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:12px;margin:0 0 14px}
.pm-t .g label{font-size:13.5px;color:var(--muted);display:grid;gap:4px}
.pm-t .err{color:var(--bad);font-weight:600}
.pm-f{background:var(--surface);border:1px solid var(--line);border-radius:12px;padding:12px 16px;margin:12px 0;text-align:center;font-size:17px;line-height:1.7;overflow-x:auto}
.pm-f small{display:block;font-size:13px;color:var(--muted)}
.pm-m td{text-align:center;width:44px;height:36px;border:1px solid var(--line);font-size:13px}
.pm-m .r{background:color-mix(in srgb,var(--bad) 30%,var(--surface))}.pm-m .y{background:color-mix(in srgb,#E2A400 30%,var(--surface))}.pm-m .n{background:color-mix(in srgb,var(--ok) 24%,var(--surface))}
`;
document.head.appendChild(css);
const P=window.PM={};
const r2=(x,d=2)=>Number.isInteger(x)?String(x):(+x.toFixed(d)).toString();
const money=(x,d=0)=>(x<0?'−':'')+'$'+Math.abs(x).toLocaleString('en-US',{minimumFractionDigits:d,maximumFractionDigits:d});
/* Fonction de répartition de la loi normale centrée réduite */
P.phi=z=>{const n=2000,a=Math.min(8,Math.abs(z)),h=a/n;let s=0;for(let i=0;i<n;i++){const x=(i+.5)*h;s+=Math.exp(-x*x/2)*h}const v=.5+s/Math.sqrt(2*Math.PI);return z<0?1-v:v};
/* « A::2:0.11;C:A:2:0.11 » = activité : prédécesseurs : durée : variance */
P.parse=s=>s.split(';').map(x=>{const [n,p,d,v]=x.split(':');return {n,p:p.split('').filter(Boolean),d:+d,v:v===undefined?null:+v}});
P.cpm=A=>{const M={};A.forEach(a=>M[a.n]={...a});const N=A.map(a=>a.n);
  for(const a of A)for(const q of a.p)if(!M[q])throw new Error('Unknown predecessor '+q+' for '+a.n);
  const done=new Set(),ord=[];while(ord.length<N.length){const k=N.find(n=>!done.has(n)&&M[n].p.every(q=>done.has(q)));if(!k)throw new Error('The network contains a loop');done.add(k);ord.push(k)}
  ord.forEach(n=>{const a=M[n];a.es=Math.max(0,...a.p.map(q=>M[q].ef));a.ef=a.es+a.d;a.lv=a.p.length?1+Math.max(...a.p.map(q=>M[q].lv)):0});
  const T=Math.max(...N.map(n=>M[n].ef));ord.slice().reverse().forEach(n=>{const a=M[n];a.s=N.filter(b=>M[b].p.includes(n));a.lf=a.s.length?Math.min(...a.s.map(b=>M[b].ls)):T;a.ls=a.lf-a.d;a.sl=Math.round((a.ls-a.es)*1e6)/1e6});
  const paths=[];const go=(n,l)=>{const a=M[n];l=l.concat(n);if(!a.s.length)paths.push(l);else a.s.filter(b=>M[b].sl===0&&Math.abs(M[b].es-a.ef)<1e-6).forEach(b=>go(b,l))};
  N.filter(n=>!M[n].p.length&&M[n].sl===0).forEach(n=>go(n,[]));return {M,N,T,paths:paths.filter(l=>Math.abs(M[l[l.length-1]].ef-T)<1e-6)}};
/* Réseau « activity-on-node ». lanes = {A:0,B:2…} pour placer les lignes à la main */
P.net=(s,o={})=>{const {M,N,T}=P.cpm(typeof s==='string'?P.parse(s):s);const st=N.filter(n=>!M[n].p.length),en=N.filter(n=>!M[n].s.length),S=st.length>1,E=en.length>1;
  const cols=[];N.forEach(n=>(cols[M[n].lv]=cols[M[n].lv]||[]).push(n));const mx=Math.max(...cols.map(c=>c.length)),lane={};
  cols.forEach((c,i)=>{if(i){const f=n=>M[n].p.reduce((t,q)=>t+lane[q],0)/M[n].p.length;c.sort((a,b)=>f(a)-f(b))}c.forEach((n,j)=>lane[n]=o.lanes&&o.lanes[n]!==undefined?o.lanes[n]:(mx-c.length)/2+j)});
  const w=104,h=78,gx=52,gy=26,off=S?86:12,Hh=(Math.max(...Object.values(lane))+1)*(h+gy)+10,X=n=>off+M[n].lv*(w+gx),Y=n=>8+lane[n]*(h+gy),W=off+cols.length*(w+gx)-gx+(E?86:12),my=(Hh-14)/2;
  const line=(x1,y1,x2,y2,c)=>{const m=Math.max(24,(x2-x1)*.45);return '<path class="'+(c?'cr':'')+'" d="M'+x1+' '+y1+'C'+(x1+m)+' '+y1+' '+(x2-m)+' '+y2+' '+(x2-7)+' '+y2+'"/><path class="ah'+(c?' cr':'')+'" d="M'+x2+' '+y2+'l-9 -5v10z"/>'};
  const cap=(x,t,wd)=>'<g class="nd"><rect x="'+x+'" y="'+(my-16)+'" width="'+wd+'" height="32" rx="16"/><text x="'+(x+wd/2)+'" y="'+(my+5)+'">'+t+'</text></g>';
  let g='';N.forEach(n=>M[n].p.forEach(q=>{g+=line(X(q)+w,Y(q)+h/2,X(n),Y(n)+h/2,M[q].sl===0&&M[n].sl===0&&Math.abs(M[q].ef-M[n].es)<1e-6)}));
  if(S){st.forEach(n=>g+=line(60,my,X(n),Y(n)+h/2,M[n].sl===0));g+=cap(4,'START',56)}
  if(E){en.forEach(n=>g+=line(X(n)+w,Y(n)+h/2,W-54,my,M[n].sl===0&&M[n].ef===T));g+=cap(W-54,'END',50)}
  N.forEach(n=>{const a=M[n],x=X(n),y=Y(n),t=(dx,dy,v,c)=>'<text'+(c?' class="'+c+'"':'')+' x="'+(x+dx)+'" y="'+(y+dy)+'">'+v+'</text>';g+='<g class="nd'+(a.sl===0?' cr':'')+'"><rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="9"/>'+t(w/2,36,n,'nm')+t(w/2,52,r2(a.d),'mu')+t(18,18,r2(a.es))+t(w-18,18,r2(a.ef))+t(18,h-8,r2(a.ls))+t(w/2,h-8,r2(a.sl),'mu')+t(w-18,h-8,r2(a.lf))+'</g>'});
  return '<div class="pm-net"><svg viewBox="0 0 '+W+' '+Hh+'" role="img" aria-label="Activity-on-node network, project duration '+r2(T)+'">'+g+'</svg></div>'};
P.table=s=>{const R=P.cpm(typeof s==='string'?P.parse(s):s);return '<div class="tbl"><table><thead><tr><th>Activity</th><th>Time</th><th>ES</th><th>EF</th><th>LS</th><th>LF</th><th>Slack</th><th>Critical?</th></tr></thead><tbody>'+R.N.map(n=>{const a=R.M[n];return '<tr><td><b>'+n+'</b></td><td>'+[a.d,a.es,a.ef,a.ls,a.lf].map(x=>r2(x)).join('</td><td>')+'</td><td>'+(a.sl===0?'<b>0</b>':r2(a.sl))+'</td><td>'+(a.sl===0?'<b>Yes</b>':'No')+'</td></tr>'}).join('')+'</tbody></table></div>'};
P.EX={milw:'A::2:0.11;B::3:0.11;C:A:2:0.11;D:AB:4:0.44;E:C:4:1;F:C:3:1.78;G:DE:5:1.78;H:FG:2:0.11',san:'A::3;B::5;C:AB:7;D:B:4',ex2:'A::2;B::5;C::1;D:B:10;E:AD:3;F:C:6;G:EF:8',air:'A::2;B:A:3;C:A:10;D:A:13;E:A:18;F:CD:15;G:BF:10;H:EG:5',mkt:'A::5;B:A:5;C:A:6;D:BC:13;E:B:6;F:D:4;G:C:9;H:EFG:2',t5:'A::11:2.25;B::4:1;C::10:1.778;D:AB:5:0.444;E:B:7:1.361;F:C:9:1.361;G:DE:4:0.444;H:F:4:1',t6:'A::11:4;B:A:3:1;C:A:12:1.778;D:A:6:1.361;E:B:6:0.444;F:B:8:0.444;G:CF:3:0.111;H:D:3:1;I:H:9:2.778;J:GI:7:2.778;K:EJ:5:1',t7:'A::6:0.69;B:A:7:0.25;C:A:5:1.78;D:B:3:5.44;E:C:4:0.69;F:C:5:1.36;G:DE:8:1.78;H:FG:3:3.36'};
const load=(k,d)=>{try{return JSON.parse(localStorage.getItem(k)||'null')||d}catch(e){return d}},save=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;');
/* ---------- Laboratoire CPM / PERT ---------- */
P.LAB=()=>({id:'cpm',label:'CPM lab',render(p){
  const L=[['milw','Milwaukee Paper'],['san','Sanitation facility'],['ex2','Exercise 2'],['air','Air Control'],['mkt','Survey project'],['t5','Tutorial ex. 5'],['t6','Tutorial ex. 6'],['t7','Tutorial ex. 7']],DUE={milw:16,t5:28,t6:42,t7:30};
  const rows=k=>P.parse(P.EX[k]).map(a=>({n:a.n,p:a.p.join(','),d:a.d,v:a.v}));let st=load('pm-lab',null)||{rows:rows('milw'),due:16};
  p.innerHTML='<div class="pm-t"><div class="box plus"><b class="t">How it works</b>Pick an exercise or type your own project: one letter per activity, predecessors separated by commas, a duration, and a variance if you want probabilities. The network, the four times, the slack and the critical path are recalculated as you type. <b>Do the exercise by hand first</b>, then check here.</div><div class="pick">'+L.map(l=>'<button class="btn" type="button" data-x="'+l[0]+'">'+l[1]+'</button>').join('')+'</div><div class="scroll"><table><thead><tr><th>Activity</th><th>Predecessors</th><th>Time</th><th>Variance</th></tr></thead><tbody></tbody></table></div><p><button class="btn" type="button" data-a="add">Add an activity</button> <button class="btn" type="button" data-a="del">Remove the last one</button></p><div class="g"><label>Deadline to test<input type="number" step="any" data-k="due"></label></div><div class="res"></div></div>';
  const tb=p.querySelector('tbody'),res=p.querySelector('.res'),due=p.querySelector('[data-k=due]'),NM={n:'Activity',p:'Predecessors',d:'Time',v:'Variance'};
  const draw=()=>{tb.innerHTML=st.rows.map((r,i)=>'<tr>'+['n','p','d','v'].map(k=>'<td><input data-i="'+i+'" data-f="'+k+'" aria-label="'+NM[k]+', row '+(i+1)+'" '+(k==='d'||k==='v'?'type="number" step="any" min="0"':'type="text" maxlength="'+(k==='n'?1:20)+'" autocomplete="off"')+' value="'+esc(r[k]??'')+'"></td>').join('')+'</tr>').join('');due.value=st.due??''};
  const calc=()=>{save('pm-lab',st);try{const A=st.rows.filter(r=>String(r.n).trim()).map(r=>({n:String(r.n).trim().toUpperCase(),p:[...new Set(String(r.p||'').toUpperCase().replace(/[^A-Z0-9]/g,'').split('').filter(Boolean))],d:Math.max(0,Number(r.d)||0),v:r.v===''||r.v==null?null:Number(r.v)}));
    if(!A.length)throw new Error('Add at least one activity');if(new Set(A.map(a=>a.n)).size<A.length)throw new Error('Two activities have the same name');const R=P.cpm(A);
    let h=P.net(A)+'<p class="hint">Top: ES and EF · middle: name and time · bottom: LS, slack, LF. Critical activities are highlighted.</p><div class="out"><b>Project duration: '+r2(R.T)+'</b><br>Critical path'+(R.paths.length>1?'s':'')+': '+R.paths.map(l=>'<b>'+l.map(esc).join(' – ')+'</b>').join(' and ');
    const V=R.paths[0].map(n=>R.M[n].v),all=V.every(v=>v!=null)&&V.some(v=>v>0);if(R.paths.length===1&&all){const v=V.reduce((a,b)=>a+b,0),s=Math.sqrt(v),D=parseFloat(st.due);h+='<br>Project variance: '+r2(v,3)+' · standard deviation: '+r2(s,4);if(!isNaN(D)){const z=Math.round((D-R.T)/s*100)/100;h+='<br>z = ('+r2(D)+' − '+r2(R.T)+') / '+r2(s,4)+' = '+z.toFixed(2)+' → <b>P(T ≤ '+r2(D)+') = '+(P.phi(z)*100).toFixed(2)+'%</b>'}}
    else if(all)h+='<br>Several critical paths: the probability method of the course needs a single one.';
    res.innerHTML=h+'</div>'+P.table(A)}catch(e){res.innerHTML='<p class="err">'+esc(e.message)+'.</p>'}};
  p.querySelector('.pick').onclick=e=>{const b=e.target.closest('[data-x]');if(!b)return;st={rows:rows(b.dataset.x),due:DUE[b.dataset.x]??''};draw();calc()};
  p.querySelector('[data-a=add]').onclick=()=>{const u=st.rows.map(r=>String(r.n).toUpperCase());st.rows.push({n:'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('').find(c=>!u.includes(c))||'',p:'',d:1,v:null});draw();calc()};
  p.querySelector('[data-a=del]').onclick=()=>{if(st.rows.length>1)st.rows.pop();draw();calc()};
  tb.oninput=e=>{const i=e.target;st.rows[i.dataset.i][i.dataset.f]=i.value;calc()};due.oninput=()=>{st.due=due.value;calc()};draw();calc();
}});
/* ---------- Sélection de projets ---------- */
P.SEL=()=>({id:'npv',label:'Payback & NPV calculator',render(p){
  let st=load('pm-npv',{i:10000,k:10,f:'6000, 7000'});const X=[['BrightWater','10000|10|6000, 7000'],['Exercise 2','50000|20|15000, 25000, 30000, 20000, 15000'],['Dust Devils','500000|20|50000, 250000, 350000'],['Osprey','250000|20|75000, 75000, 75000, 50000']];
  p.innerHTML='<div class="pm-t"><div class="box plus"><b class="t">How it works</b>Type the cash flows year by year, separated by commas and without thousand separators. Payback uses the course formula, when all the cash flows are equal.</div><div class="pick">'+X.map(x=>'<button class="btn" type="button" data-x="'+x[1]+'">'+x[0]+'</button>').join('')+'</div><div class="g"><label>Initial investment ($)<input data-k="i" type="number" min="0" step="any"></label><label>Required rate of return (%)<input data-k="k" type="number" step="any"></label><label>Cash flows, year 1 to T<input data-k="f" type="text"></label></div><div class="res"></div></div>';
  const I=[...p.querySelectorAll('[data-k]')],res=p.querySelector('.res');
  const calc=()=>{save('pm-npv',st);const F=String(st.f).split(/[,;]+/).map(x=>parseFloat(x.replace(/\s/g,''))).filter(x=>!isNaN(x)),k=Number(st.k)/100,i=Number(st.i)||0;if(!F.length||!(k>-1)){res.innerHTML='<p class="err">Check the cash flows and the rate.</p>';return}let s=-i;
    const rows=F.map((f,t)=>{const q=(1+k)**(t+1),v=f/q;s+=v;return '<tr><td>'+(t+1)+'</td><td>'+money(f)+'</td><td>'+(1/q).toFixed(4)+'</td><td>'+money(v,2)+'</td><td>'+money(s,2)+'</td></tr>'}).join('');const eq=F[0]>0&&F.every(f=>f===F[0]);
    res.innerHTML='<div class="tbl"><table><thead><tr><th>Year</th><th>Cash flow</th><th>1 / (1 + k)<sup>t</sup></th><th>Present value</th><th>Running total</th></tr></thead><tbody><tr><td>0</td><td>'+money(-i)+'</td><td>1</td><td>'+money(-i,2)+'</td><td>'+money(-i,2)+'</td></tr>'+rows+'</tbody></table></div><div class="out"><b>NPV = '+money(s,2)+'</b> → '+(s>0?'<b>accept</b>: the project meets the required rate of return.':s<0?'<b>reject</b>: it does not reach the required rate of return.':'exactly the required rate of return.')+(eq?'<br>Payback = '+money(i)+' / '+money(F[0])+' = <b>'+(i/F[0]).toFixed(2)+' years</b>':'')+'</div>'};
  const fill=()=>I.forEach(x=>x.value=st[x.dataset.k]);I.forEach(x=>x.oninput=()=>{st[x.dataset.k]=x.value;calc()});
  p.querySelector('.pick').onclick=e=>{const b=e.target.closest('[data-x]');if(!b)return;const [i,k,f]=b.dataset.x.split('|');st={i,k,f};fill();calc()};fill();calc();
}});
/* ---------- Arbre de décision fournisseurs ---------- */
P.EMV=()=>({id:'emv',label:'Supplier decision tree',render(p){
  let st=load('pm-emv',{S:.005,U:.04,L:1e7,C:1e4,n:3});const X=[['Shanghai','0.005,0.04,10000000,10000,4'],['Super-event at 50%','0.5,0.04,10000000,10000,3'],['Suzy Jones','0.05,0.08,100000,6000,2'],['Homework','0.02,0.1,10000000,30000,4']];
  p.innerHTML='<div class="pm-t"><div class="box plus"><b class="t">How it works</b>Enter the four parameters and the number of options to compare. The option with the <b>lowest</b> expected cost is the one to choose.</div><div class="pick">'+X.map(x=>'<button class="btn" type="button" data-x="'+x[1]+'">'+x[0]+'</button>').join('')+'</div><div class="g">'+[['S','S: super-event (0 to 1)'],['U','U: unique event (0 to 1)'],['L','L: loss if all fail ($)'],['C','C: cost per supplier ($)'],['n','Compare up to … suppliers']].map(x=>'<label>'+x[1]+'<input type="number" step="any" min="0" data-k="'+x[0]+'"></label>').join('')+'</div><div class="res"></div></div>';
  const I=[...p.querySelectorAll('[data-k]')],res=p.querySelector('.res');
  const calc=()=>{save('pm-emv',st);const S=+st.S,U=+st.U,L=+st.L,C=+st.C,N=Math.min(8,Math.max(1,Math.round(+st.n)||1));if([S,U].some(x=>!(x>=0&&x<=1))){res.innerHTML='<p class="err">S and U are probabilities: between 0 and 1.</p>';return}
    const R=[];for(let n=1;n<=N;n++){const q=S+(1-S)*U**n;R.push([n,q,n*C,L+n*C,n*C+q*L])}const b=R.reduce((a,x)=>x[4]<a[4]?x:a);
    res.innerHTML='<div class="tbl"><table><thead><tr><th>Suppliers</th><th>P(all fail)</th><th>Cost if at least one works</th><th>Cost if all fail</th><th>EMV</th></tr></thead><tbody>'+R.map(r=>'<tr><td><b>'+r[0]+'</b></td><td>'+r[1].toFixed(6)+'</td><td>'+money(r[2])+'</td><td>'+money(r[3])+'</td><td>'+(r===b?'<b>'+money(r[4])+' ✓</b>':money(r[4]))+'</td></tr>').join('')+'</tbody></table></div><div class="out">Choose <b>'+b[0]+' supplier'+(b[0]>1?'s':'')+'</b>: expected cost '+money(b[4])+'.<br><small>Exact probabilities are used: a result rounded to 6 decimals, as in class, can differ by a few dollars.</small></div>'};
  const fill=()=>I.forEach(x=>x.value=st[x.dataset.k]);I.forEach(x=>x.oninput=()=>{st[x.dataset.k]=x.value;calc()});
  p.querySelector('.pick').onclick=e=>{const b=e.target.closest('[data-x]');if(!b)return;const v=b.dataset.x.split(',').map(Number);st={S:v[0],U:v[1],L:v[2],C:v[3],n:v[4]};fill();calc()};fill();calc();
}});
/* ---------- Accélération pas à pas (Milwaukee Paper) ---------- */
P.LM={lanes:{A:0,C:0,F:0,E:1,B:2,D:2,G:2,H:1}};
P.CRASH=()=>({id:'crash',label:'Crash it yourself',render(p){
  const B=P.parse(P.EX.milw),C={A:[1,750],B:[1,2000],C:[1,1000],D:[3,1000],E:[2,1000],F:[2,500],G:[2,1500],H:[1,3000]};let cut={};
  p.innerHTML='<div class="pm-t"><div class="box plus"><b class="t">Your mission</b>The Milwaukee project takes 15 weeks. Bring it down to <b>13 weeks</b> at the <b>lowest cost</b>: click an activity to shorten it by one week. After each click, look at the critical path again.</div><div class="pick"></div><p><button class="btn" type="button" data-a="0">Start again</button></p><div class="res"></div></div>';
  const pick=p.querySelector('.pick'),res=p.querySelector('.res');
  const draw=()=>{const A=B.map(a=>({...a,d:a.d-(cut[a.n]||0)})),R=P.cpm(A),cost=Object.entries(cut).reduce((s,[n,k])=>s+k*C[n][1],0);
    pick.innerHTML=A.map(a=>{const lim=a.d<=C[a.n][0];return '<button class="btn" type="button" data-n="'+a.n+'"'+(lim?' disabled':'')+'>'+a.n+' · '+money(C[a.n][1])+(lim?' · limit':'')+'</button>'}).join('');
    const m=R.T>13?'Duration: <b>'+R.T+' weeks</b> · extra cost: <b>'+money(cost)+'</b>.':cost===2250&&R.T===13?'<b>13 weeks for $2,250: this is the lowest possible cost.</b>':'<b>'+R.T+' weeks for '+money(cost)+'.</b> The target is reached, but 13 weeks is possible for less. Try again.';
    res.innerHTML=P.net(A,P.LM)+'<div class="out">'+m+'<br>Critical path'+(R.paths.length>1?'s':'')+': '+R.paths.map(l=>l.join(' – ')).join(' and ')+'</div>'};
  pick.onclick=e=>{const b=e.target.closest('[data-n]');if(b&&!b.disabled){cut[b.dataset.n]=(cut[b.dataset.n]||0)+1;draw()}};p.querySelector('[data-a]').onclick=()=>{cut={};draw()};draw();
}});
/* ---------- Raccourcis d'écriture ---------- */
P.Q=(q,o,a,e)=>({q,o,a,e:e||''});
P.K=(tag,q,a)=>({tag,q,a});
P.F=(x,n)=>'<div class="pm-f">'+x+(n?'<small>'+n+'</small>':'')+'</div>';
P.T=(h,r)=>'<div class="tbl"><table><thead><tr>'+h.map(x=>'<th>'+x+'</th>').join('')+'</tr></thead><tbody>'+r.map(l=>'<tr>'+l.map(x=>'<td>'+x+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>';
P.SER=A=>{A.forEach((s,si)=>s.q.forEach((q,j)=>{const T=(j+si)%q.o.length;if(T===q.a)return;const o=q.o.slice();[o[q.a],o[T]]=[o[T],o[q.a]];q.o=o;q.a=T}));return A};
P.MK=(id,label,title,f)=>{CH[id]=function(){window.__SC=undefined;window.__TRI=undefined;const F=f();F.ess=ESS[id]||null;F.essMeta={course:'Project Management',label,title};F.nb=NB[id]||null;F.qcmSeries=P.SER(F.S);F.qcm=F.S[F.S.length-1].q;F.mixName='Random mix';const n=F.S.reduce((t,s)=>t+s.q.length,0);if(n<=20)F.mixDesc='The '+n+' questions in a random order';return F}};
})();
{
const {Q,K,F,T,LM}=PM;
/* ================= Session 1 ================= */
PM.MK('projman-1','Session 1','Project Definition and Selection',()=>({id:'pm1',
sections:[
{id:'proj',title:'What is a project?',html:`
<div class="def">A <b>project</b> is a <mark class="k">temporary</mark> endeavor undertaken to create a <mark class="k">unique</mark> product, service or result.</div>
<h3>Five characteristics</h3>
<ol><li>An established <b>objective</b>.</li><li>A defined <b>life span</b>, with a beginning and an end.</li><li>Usually <b>several departments</b> and professions.</li><li>Something that has <b>never been done</b> before.</li><li>Specific requirements of <b>time, cost and performance</b>.</li></ol>
${T(['Characteristic','Ebola treatment units, West Africa (2014–2016)','UNICEF “WASH in Schools”, Cox’s Bazar (2017–2019)'],[['Objective','Quickly open centres to contain and treat Ebola','Safe water, sanitation and hygiene for refugee children'],['Life span','Ended when the outbreak was under control','Scaled down once infrastructure was stable'],['Several professions','Doctors, logisticians, engineers, NGOs, military','Engineers, educators, health and child protection workers'],['Novelty','Never deployed at that speed and scale','Unprecedented in a camp of that size'],['Constraints','Strict infection control, very little time, limited cost','Tight budget, urgent deadlines, health results']])}
<h3>Project or routine work?</h3>
${T(['Routine, repetitive work','Project'],[['Taking class notes','Writing a term paper'],['Entering sales receipts every day','Setting up a sales kiosk for a professional meeting'],['Responding to a supply-chain request','Developing a supply-chain information system'],['Practising scales on the piano','Writing a new piano piece'],['Manufacturing an iPod','Designing the iPod']])}`},
{id:'pm',title:'Project management and the project manager',html:`
<div class="def"><b>Project management</b>: applying <mark class="k">knowledge, skills, tools and techniques</mark> to a broad range of activities to meet a project’s requirements.</div>
<h3>The triple constraint</h3>
<p>Three goals compete with each other: <mark class="k">time</mark> (the deadline), <mark class="k">cost</mark> (the budget) and <mark class="k">scope / performance</mark> (the deliverables). Improving one usually costs you something on another.</p>
<h3>What the project manager makes sure of</h3>
<ul><li>All activities are finished <b>in order and on time</b>.</li><li>The project stays <b>within budget</b>.</li><li>It meets its <b>quality</b> goals.</li><li>The team receives <b>motivation, direction and information</b>.</li></ul>
<p>Good project managers balance two sides: the <b>science</b> (formal, disciplined, logical: plans, schedules, budgets) and the <b>art</b>, or sociocultural side (people, and the link between the project and the outside world).</p>
<h3>Four phases, and the plan of the course</h3>
${T(['Phase','Content','Session'],[['1. Defining','definition and selection','1'],['2. Planning','tasks (WBS), schedule (CPM / PERT), budget, risk','2 to 5'],['3. Executing','acceleration, sustainability','6'],['4. Closing','closure and review','6']])}
<p>Project management belongs to <b>operations management</b>: managing any process that turns <b>inputs</b> into useful <b>outputs</b>. A project is a <b>temporary</b> process of this kind.</p>`},
{id:'sel',title:'How organisations select projects',html:`
<p><b>Project selection</b> is evaluating projects and choosing those that meet the firm’s objectives.</p>
${T(['Type of criteria','Examples'],[['<b>Financial</b>','payback period, net present value (NPV)'],['<b>Non-financial</b>','strategic importance to the firm'],['<b>Blended</b>','multi-weighted scoring models (not covered in this course)']])}
<h3>Payback period</h3>
${F('Payback (years) = <b>initial fixed investment ÷ annual net cash inflows</b>','The shorter, the better.')}
<div class="box piege"><b class="t">Three limits of payback</b>It assumes <b>constant</b> yearly cash flows, <b>ignores the time value of money</b>, and does <b>not measure profitability</b>.</div>
<div class="box ex"><b class="t">Example · EcoBuild</b>Alpha: 500,000 ÷ 140,000 = <b>3.5714 years</b>. Beta: 620,000 ÷ 180,000 = <b>3.4444 years</b>. Choose <b>Beta</b>, even though it costs more.</div>`},
{id:'npv',title:'Net present value (NPV)',html:`
<div class="def">NPV gives the value of a project <b>in today’s money</b>. A dollar today is worth more than a dollar tomorrow, because it can be invested and because of inflation.</div>
${F('NPV = −I<sub>0</sub> + F<sub>1</sub> / (1 + k)<sup>1</sup> + F<sub>2</sub> / (1 + k)<sup>2</sup> + … + F<sub>T</sub> / (1 + k)<sup>T</sup>','I₀ = initial investment · F<sub>t</sub> = expected cash flow in period t · k = required rate of return (hurdle rate)')}
<ul><li><b>NPV &gt; 0</b>: the project reaches the minimum rate of return, it is <mark class="k">eligible</mark>.</li><li><b>NPV &lt; 0</b>: the project is <mark class="k">rejected</mark>.</li><li>Between several projects, take the <b>highest positive</b> NPV.</li></ul>
<p>Think of 1 / (1 + k)<sup>t</sup> as an <b>exchange rate</b>: it converts money of year t into money of today, so that you can add the amounts.</p>
<div class="box ex"><b class="t">Example · BrightWater (10%)</b>−10,000 + 6,000 / 1.1 + 7,000 / 1.1² = −10,000 + 5,454.5455 + 5,785.1240 = <b>+1,239.67</b> → invest.</div>
<div class="box piege"><b class="t">Rounding rule of the course</b>Round only the <b>final</b> answer, unless the question says otherwise. If you show intermediate steps, keep <b>4 decimal places</b>. The point is the decimal separator, the comma separates thousands.</div>`},
{id:'norm',title:'Reminder: the normal distribution',html:`
<p>This is homework for Session 3. If X is normal with mean μ and standard deviation σ, convert the value into a <b>z score</b>, then read the probability in the standard normal table.</p>
${F('z = (X − μ) / σ','the number of standard deviations between X and the mean')}
<div class="box ex"><b class="t">Reaction times: μ = 0.53 s, σ = 0.11 s</b><b>P(X ≤ 0.65)</b>: z = 1.09 → 0.8621.<br><b>P(0.4 ≤ X ≤ 0.6)</b>: z from −1.18 to 0.64 → 0.7389 − 0.1190 = 0.6199.<br><b>P(X &gt; 0.8)</b>: z = 2.45 → 1 − 0.9929 = 0.0071.</div>`}],
diagrams:`
<div class="dg"><h3>The triple constraint</h3><p class="hint">Move one corner and the others move too.</p><div class="bz-grid"><div class="bz-card"><span class="en">when?</span><b>Time</b>the deadline</div><div class="bz-card"><span class="en">how much?</span><b>Cost</b>the budget</div><div class="bz-card"><span class="en">what?</span><b>Scope / performance</b>the deliverables</div></div></div>
<div class="dg"><h3>The life of a project</h3><p class="hint">The four phases organise the whole course.</p><ol class="steps"><li><b>Defining</b><small>definition, selection</small></li><li><b>Planning</b><small>tasks, schedule, budget, risk</small></li><li><b>Executing</b><small>acceleration, sustainability</small></li><li><b>Closing</b><small>delivery, lessons learned</small></li></ol></div>
<div class="dg"><h3>Payback or NPV?</h3><p class="hint">Two questions, two tools.</p><div class="ipo"><div class="node"><b>Payback</b><small>How fast do I recover my money? · smallest wins</small></div><div class="arrow">≠</div><div class="node acc"><b>NPV</b><small>How much value do I create, in today’s money? · largest positive wins</small></div></div></div>`,
extraTabs:[PM.SEL(),
TRI([{title:'Routine work or project?',cats:['Routine work','Project'],items:[{t:'Organising the integration weekend',c:1},{t:'Paying the salaries every month',c:0},{t:'Building a mobile clinic',c:1},{t:'Answering customer emails',c:0},{t:'Launching a new app',c:1},{t:'Restocking the shelves',c:0}]},
{title:'Payback or NPV?',cats:['Payback','NPV'],items:[{t:'Ignores the time value of money',c:0},{t:'Uses a required rate of return',c:1},{t:'The result is a number of years',c:0},{t:'The result is an amount of money',c:1},{t:'Assumes constant yearly cash flows',c:0},{t:'Converts future cash flows into today’s value',c:1}]}],'Sorting & matching'),
APPTAB('These are the class exercises. The student slides have no solutions: these were recalculated.',`
<h3 class="ex-h">Exercise 1 · Payback</h3><p>Alpha costs $150,000 and brings $40,000 a year. Beta costs $200,000 and brings $50,000 a year. Which is better from a cash-flow standpoint?</p>
${SOL('Solution','Alpha: 150,000 / 40,000 = <b>3.75 years</b>. Beta: 200,000 / 50,000 = <b>4 years</b>. Choose <b>Alpha</b>: the money comes back sooner.')}
<h3 class="ex-h">Exercise 2 · NPV</h3><p>A project costs $50,000 and brings $15,000, $25,000, $30,000, $20,000 and $15,000 over five years. Required rate: 20%. Accept or reject?</p>
${SOL('Solution','Present values: 12,500 + 17,361.1111 + 17,361.1111 + 9,645.0617 + 6,028.1636 = 62,895.4475.<br>NPV = 62,895.4475 − 50,000 = <b>$12,895.45</b> &gt; 0 → <b>accept</b>.')}
<h3 class="ex-h">Exercise 3 · Two projects at SIMSOX</h3><p>Required rate: 20%. <b>Dust Devils</b>: $500,000, then $50,000, $250,000, $350,000. <b>Osprey</b>: $250,000, then $75,000, $75,000, $75,000, $50,000.</p>
${SOL('Solution','Dust Devils: NPV = <b>−$82,176</b>. Osprey: NPV = <b>−$67,901</b>.<br>Both are negative: SIMSOX should fund <b>neither</b>. Osprey is only “less bad”.')}
<h3 class="ex-h">Tutorial 3 · Payback with three projects</h3><p>Gamma: $1,700,000 for $355,000 a year. Upsilon: $2,400,000 for $410,000. Theta: $3,800,000 for $678,000.</p>
${SOL('Solution','Gamma: <b>4.79 years</b>. Upsilon: 5.85. Theta: 5.60. Choose <b>Gamma</b>.')}
<h3 class="ex-h">Tutorial 3 · NPV with three projects (15.5%, round every step to the nearest whole number)</h3><p><b>PGE</b>: $1,500,000, then 250,000 / 450,000 / 750,000 / 850,000. <b>BIB</b>: $2,250,000, then 575,000 / 685,000 / 905,000 / 1,150,000. <b>PGP</b>: $1,000,000, then 100,000 / 300,000 / 500,000 / 700,000.</p>
${SOL('Solution','PGE: 216,450 + 337,325 + 486,760 + 477,629 − 1,500,000 = <b>18,164</b>.<br>BIB: 497,835 + 513,484 + 587,358 + 646,204 − 2,250,000 = <b>−5,119</b>.<br>PGP: 86,580 + 224,883 + 324,507 + 393,342 − 1,000,000 = <b>29,312</b>.<br>Fund <b>PGP</b>: the highest positive NPV, although it is the smallest project.')}`)],
flashcards:[
K('Project','Define a project.','A <b>temporary</b> endeavor undertaken to create a <b>unique</b> product, service or result.'),
K('Project','Name the five characteristics of a project.','Objective · life span · several departments · something new · time, cost and performance requirements.'),
K('Project','What is the triple constraint?','<b>Time, cost, scope / performance</b>.'),
K('Project','Define project management.','Applying knowledge, skills, tools and techniques to activities to meet a project’s requirements.'),
K('Project','What are the “art” and the “science” of project management?','<b>Science</b>: formal, logical tools. <b>Art</b>: the sociocultural side, people and environment.'),
K('Project','Name the four phases.','Defining · planning · executing · closing.'),
K('Project','What is operations management?','Managing any process that transforms <b>inputs</b> into useful <b>outputs</b>.'),
K('Selection','Three types of selection criteria?','Financial, non-financial, blended.'),
K('Selection','Payback formula?','Initial investment ÷ annual net cash inflows.'),
K('Selection','Three limits of payback?','Constant cash flows, no time value of money, no measure of profitability.'),
K('Selection','NPV formula?','−I₀ + Σ F<sub>t</sub> / (1 + k)<sup>t</sup>'),
K('Selection','What is k in the NPV formula?','The <b>required rate of return</b>, or hurdle rate.'),
K('Selection','NPV is negative. What do you do?','<b>Reject</b> the project.'),
K('Selection','Why can’t you simply add cash flows of different years?','They are not worth the same: money loses value over time. Convert them to today’s value first.'),
K('Selection','Two projects both have a negative NPV. Which one do you fund?','<b>Neither</b>.'),
K('Statistics','Formula of the z score?','z = (X − μ) / σ'),
K('Rules','How do you round in this course?','Only the final answer; 4 decimals for intermediate steps, unless told otherwise.')],
S:[
{name:'Part 1',desc:'Projects and project management',q:[
Q('Which word is part of the definition of a project?',['Permanent','Temporary','Profitable','Repetitive'],1),
Q('Which of these is a project?',['Entering receipts in the ledger','Writing a new piano piece','Attaching tags to products','Taking notes in every class'],1),
Q('The triple constraint is made of time, cost and:',['risk','people','scope','profit'],2,'Also called performance.'),
Q('What does the “art” side of project management refer to?',['Graphic design of reports','People and environment','Budget calculations','Drawing the network'],1),
Q('In which phase do you build the schedule?',['Defining','Planning','Executing','Closing'],1),
Q('Operations management is about processes that turn:',['ideas into patents','inputs into outputs','costs into prices','managers into leaders'],1),
Q('Which statement about projects is true?',['They never involve several departments','They have a beginning and an end','They repeat the same task every day','They have no performance target'],1)]},
{name:'Part 2',desc:'Selecting projects',q:[
Q('A machine costs $90,000 and saves $30,000 a year. Its payback is:',['2 years','3 years','4 years','30 years'],1,'90,000 / 30,000.'),
Q('Payback tells you:',['how profitable a project is in total','how fast you recover the investment','the value of money in ten years','the risk of losing everything'],1),
Q('Which method takes the time value of money into account?',['Payback','NPV','Both of them','Neither of them'],1),
Q('With a rate of 10%, $1,100 received in one year is worth today:',['$990','$1,000','$1,100','$1,210'],1,'1,100 / 1.1.'),
Q('A project has an NPV of −$500. You should:',['accept it','reject it','divide it by the rate','wait for the payback'],1),
Q('When k increases, the NPV of an ordinary investment:',['increases','decreases','stays the same','becomes a duration'],1,'Future cash flows are divided by a larger number.'),
Q('Projects X, Y and Z have NPVs of $2,000, $5,000 and −$9,000. Which one do you choose?',['X','Y','Z','None of the three'],1)]},
{name:'Final MCQ',desc:'The whole session',q:[
Q('“Designing the iPod” is a project, while “manufacturing iPods” is:',['a milestone','routine work','a deliverable','a constraint'],1),
Q('Payback of $240,000 invested for $60,000 a year:',['3 years','4 years','6 years','18 years'],1),
Q('Required rate 20%, investment $1,000, one cash flow of $1,320 after one year. NPV?',['−$100','$100','$320','$1,100'],1,'1,320 / 1.2 = 1,100; 1,100 − 1,000 = 100.'),
Q('The hurdle rate is:',['the probability that the project fails','the minimum rate of return required','the speed of the project team','the tax on yearly profits'],1),
Q('Which criterion is non-financial?',['Net present value','Payback period','Strategic importance','Yearly cash inflows'],2),
Q('Project Beta costs more than Alpha but has a shorter payback. With the payback method you choose:',['Alpha','Beta','both','the cheapest one'],1),
Q('Which is NOT a duty of the project manager?',['Keeping to the budget','Informing the team','Fixing market interest rates','Reaching the quality goals'],2),
Q('z = (X − μ) / σ measures:',['a probability between 0 and 1','a number of standard deviations','a variance in squared units','a duration in weeks'],1),
Q('In the course, an intermediate result is shown with:',['no decimals','2 decimals','4 decimals','as few digits as possible'],2)]}]
}));

/* ================= Session 2 ================= */
PM.MK('projman-2','Session 2','Project Planning I and Scheduling I',()=>({id:'pm2',
sections:[
{id:'prop',title:'The project proposal',html:`
<div class="def">The <b>project proposal</b> (or <b>project charter</b>) is the <mark class="k">roadmap</mark> of the project. It is written <b>early</b>, as a <b>team</b>, ideally in fewer than <b>10 pages</b>, so that all stakeholders agree on the scope, the budget and the deadline.</div>
<p>Its main purpose is to avoid <mark class="k">scope creep</mark>: the tendency of a project to grow over time because requirements, specifications and priorities keep changing.</p>
${T(['Section','Subsections'],[['1. Project overview','objectives · KPIs · stakeholders · priority matrix · milestones'],['2. Planning and scheduling','WBS · Gantt chart · AON network · critical path'],['3. Cost and budgeting','Session 4'],['4. Risk management','Session 4']])}
<p>You will use this outline for the <b>Solidarithon</b> report.</p>`},
{id:'over',title:'The five parts of the overview',html:`
<h3>1. Objectives: SMART</h3>
<p><b>S</b>pecific · <b>M</b>easurable · <b>A</b>ssignable · <b>R</b>ealistic · <b>T</b>ime-related. Write 3 or 4 of them, saying <b>what</b> will be done (scope), for <b>how much</b> (cost), <b>by when</b> (time) and <b>for whom</b>.</p>
<h3>2. Key performance indicators (KPIs)</h3>
<p>Measures that show whether the objectives are reached. They look at <mark class="k">results</mark>, <b>not activities</b>.</p>
<div class="box ex"><b class="t">Example · Community Water Access</b><b>Objective</b>: install pumps to give drinking water to 500 households of Village X, within 9 months, for USD 50,000.<br><b>KPI</b>: at least 90% of the households have safe water within 500 metres at the end of the project.<br><b>Not a KPI</b>: “hold three meetings with the village” (an activity).</div>
<h3>3. Stakeholders</h3>
<p>Any person or organisation involved in the project, or whose interests may be affected by it, <b>positively or negatively</b>: management, team, customers, customers’ customers, government, public…</p>
<h3>4. Priority matrix</h3>
${T(['Decision','Meaning'],[['<mark class="k">Constrain</mark>','the parameter is <b>fixed</b> and must be met'],['<mark class="k">Enhance</mark>','the parameter to <b>optimise</b>'],['<mark class="k">Accept</mark>','the parameter on which it is <b>tolerable to miss</b> the original target']])}
<p>Give <b>one different</b> decision to each of time, cost and scope. Example, a new router: performance constrained, time enhanced, cost accepted.</p>
<h3>5. Milestones</h3>
<p>Significant events that happen <b>at one point in time</b>. They serve as control points and are linked to a major deliverable or decision, not to a routine task.</p>`},
{id:'wbs',title:'WBS and Design Structure Matrix',html:`
<div class="def"><b>Work Breakdown Structure (WBS)</b>: a <mark class="k">hierarchical outline</mark> that breaks the project down into deliverables, then into smaller tasks.</div>
<ul><li><b>Level 0</b>: the project. <b>Level 1</b>: major deliverables. <b>Level 2</b>: tasks.</li><li>It is the framework for tracking cost and work.</li><li>It suits <b>design and build</b> projects with tangible results better than process-oriented projects.</li></ul>
<p>More practice in <a href="#projman-3">Session 3</a> and <a href="#projman-4">Session 4</a>.</p>
<div class="def"><b>Design Structure Matrix (DSM)</b>: shows which tasks <mark class="k">depend</mark> on which, by listing the <b>predecessors</b> of each task.</div>
<ul><li><b>Information requirement</b>: you need the design before you develop the prototype.</li><li><b>Physical requirement</b>: you need walls before you install the roof.</li></ul>`},
{id:'cpm',title:'The critical path method (CPM)',html:`
<h3>Six steps</h3>
<ol><li>Define the project and prepare the <b>WBS</b>.</li><li>Decide which activities <b>precede</b> and which follow.</li><li><b>Draw the network</b>.</li><li>Assign a <b>time</b> and/or a cost to each activity.</li><li>Compute the longest path: the <b>critical path</b>.</li><li>Use the network to plan, schedule, monitor and control.</li></ol>
<div class="def">The <b>critical path</b> is the <mark class="k">longest path</mark> through the network, and therefore the <mark class="k">shortest time</mark> in which the project can be completed. Its activities have <b>zero slack</b>: if one is late, the whole project is late.</div>
<p><b>Convention</b> (activity on node, AON): if several activities have no predecessor, add a <b>START</b> node of duration 0; if several have no successor, add an <b>END</b> node of duration 0.</p>
<h3>Forward pass: from start to end</h3>
${F('ES = <b>max</b> (EF of all immediate predecessors) &nbsp; · &nbsp; EF = ES + time')}
<p>An activity can start only when <b>all</b> its predecessors are finished: that is why you take the maximum.</p>
<h3>Backward pass: from end to start</h3>
${F('LF = <b>min</b> (LS of all immediate followers) &nbsp; · &nbsp; LS = LF − time','for the last activity, LF = EF')}
<h3>Slack</h3>
${F('Slack = LS − ES = LF − EF','how long an activity can be delayed without delaying the project')}
<div class="box plus"><b class="t">Nuance</b>The slides also call it “free float”. In most textbooks, LS − ES is the <b>total</b> slack, and <i>free</i> slack is the delay that does not even affect the next activity. In the exam, use the course formula.</div>`},
{id:'ex',title:'Two complete examples',html:`
<h3>Sanitation facility in a rural school (months)</h3>
${T(['Activity','Description','Predecessors','Time'],[['A','Assess the community and select the site','–','3'],['B','Buy materials and train workers','–','5'],['C','Build and equip toilets and washing areas','A, B','7'],['D','Teach students about hygiene','B','4']])}
${PM.net(PM.EX.san)}
<p>ES of C = max(3, 5) = 5. LF of B = min(5, 8) = 5. Critical path: <b>START – B – C – END, 12 months</b>. A can slip by 2 months, D by 3.</p>
<h3>Milwaukee Paper Manufacturing (weeks)</h3>
<p>The company installs pollution control equipment. This example comes back in Sessions 3 and 6.</p>
${T(['','A','B','C','D','E','F','G','H'],[['Predecessors','–','–','A','A, B','C','C','D, E','F, G'],['Weeks','2','3','2','4','4','3','5','2']])}
${PM.net(PM.EX.milw,LM)}
${PM.table(PM.EX.milw)}
<p>Critical path: <b>A – C – E – G – H, 15 weeks</b>. The sum of all the times is 25 weeks, but activities run in parallel.</p>
<div class="box piege"><b class="t">Slack is shared</b>B and D each show 1 week of slack, but it is the <b>same</b> week: they are on the same path. If B is one week late, D has none left.</div>`}],
diagrams:`
<div class="dg"><h3>How to read a node</h3><p class="hint">The notation used in class.</p>${T(['ES (earliest start)','','EF (earliest finish)'],[['','<b>Activity</b> and its time',''],['LS (latest start)','Slack','LF (latest finish)']])}</div>
<div class="dg"><h3>Two passes, two rules</h3><p class="hint">Max going forward, min coming back.</p><div class="ipo"><div class="node acc"><b>Forward →</b><small>ES = max of the EF before · EF = ES + time</small></div><div class="arrow">then</div><div class="node dark"><b>← Backward</b><small>LF = min of the LS after · LS = LF − time</small></div></div></div>`,
extraTabs:[PM.LAB(),
TRI([{title:'Constrain, enhance or accept?',cats:['Constrain','Enhance','Accept'],items:[{t:'The opening date cannot move',c:0},{t:'Going over budget is tolerable',c:2},{t:'Finish as early as possible to beat competitors',c:1},{t:'The safety standard is not negotiable',c:0},{t:'We can reduce the number of features',c:2},{t:'Save as much money as we can',c:1}]},
{title:'Objective, KPI, milestone or activity?',cats:['Objective','KPI','Milestone','Activity'],items:[{t:'Install 20 pumps in Village X in 9 months for $50,000',c:0},{t:'90% of households have safe water nearby',c:1},{t:'Contract signed on 1 March',c:2},{t:'Call three suppliers',c:3},{t:'40% fewer cases of disease after six months',c:1},{t:'First pump delivered',c:2}]},
{title:'Forward or backward pass?',cats:['Forward pass','Backward pass'],items:[{t:'Take the maximum',c:0},{t:'Take the minimum',c:1},{t:'ES and EF',c:0},{t:'LS and LF',c:1},{t:'Start from the last activity',c:1},{t:'Add the activity time',c:0}]}],'Sorting & matching'),
APPTAB('Class exercises and homework. Draw the network by hand first; the slides give only some of the final answers.',`
<h3 class="ex-h">Exercise 2 (days)</h3>${T(['','A','B','C','D','E','F','G'],[['Predecessors','–','–','–','B','A, D','C','E, F'],['Days','2','5','1','10','3','6','8']])}
${SOL('Solution',PM.net(PM.EX.ex2)+PM.table(PM.EX.ex2)+'<p>Critical path <b>B – D – E – G, 26 days</b>.</p>')}
<h3 class="ex-h">Air Control Company (homework and Tutorial 3)</h3>${T(['','A','B','C','D','E','F','G','H'],[['Predecessors','–','A','A','A','A','C, D','B, F','E, G'],['Time','2','3','10','13','18','15','10','5']])}
${SOL('Solution',PM.net(PM.EX.air)+PM.table(PM.EX.air)+'<p>Critical path <b>A – D – F – G – H, 45 days</b>.</p>')}
<h3 class="ex-h">Tutorial 1, exercise 4: survey project (weeks)</h3>${T(['','A','B','C','D','E','F','G','H'],[['Predecessors','–','A','A','B, C','B','D','C','E, F, G'],['Weeks','5','5','6','13','6','4','9','2']])}
${SOL('Solution',PM.net(PM.EX.mkt)+PM.table(PM.EX.mkt)+'<p>Critical path <b>A – C – D – F – H, 30 weeks</b>.</p>')}
<h3 class="ex-h">Group work · “Educate a Child”</h3><p>An NGO plans a two-day workshop on budgeting and hygiene for 210 underprivileged students in Metro Manila, in June 2027, with €2,000. Write objectives, KPIs and a priority matrix.</p>
${SOL('Suggested answer','<b>Objectives</b>: run a two-day workshop for 210 students from 5 to 7 public schools by mid-June 2027; stay within €2,000; give every participant a hygiene kit.<br><b>KPIs</b>: at least 90% of invited students attend both days; at least 80% pass a short quiz on budgeting at the end; at least 85% can show the correct handwashing steps.<br><b>Matrix</b>: cost <b>constrained</b> (fixed budget), scope <b>enhanced</b>, time <b>accepted</b> (the date can move by a few weeks). Other choices are possible if you justify them.')}`)],
flashcards:[
K('Proposal','What is a project charter for?','A short roadmap, written early, so that all stakeholders agree on scope, budget and deadline.'),
K('Proposal','What is scope creep?','The project’s scope <b>grows over time</b> because requirements and priorities change.'),
K('Proposal','What does SMART stand for here?','Specific, Measurable, <b>Assignable</b>, Realistic, Time-related.'),
K('Proposal','Do KPIs measure results or activities?','<b>Results</b>.'),
K('Proposal','What is a stakeholder?','Anyone involved in the project or affected by it, positively or negatively.'),
K('Proposal','Constrain, enhance, accept?','Fixed · to optimise · tolerable to miss.'),
K('Proposal','What is a milestone?','A significant event at <b>one point in time</b>, used as a control point.'),
K('WBS','What is a WBS?','A hierarchical outline that breaks the project into deliverables and tasks.'),
K('WBS','What does the DSM show?','The <b>dependencies</b> between tasks (predecessors).'),
K('WBS','Two types of requirement in a DSM?','Information and physical.'),
K('CPM','Define the critical path.','The <b>longest</b> path through the network = the <b>shortest</b> project duration.'),
K('CPM','ES formula?','The <b>maximum</b> EF of the immediate predecessors.'),
K('CPM','EF formula?','ES + activity time.'),
K('CPM','LF formula?','The <b>minimum</b> LS of the immediate followers.'),
K('CPM','LS formula?','LF − activity time.'),
K('CPM','Slack formula?','LS − ES, or LF − EF.'),
K('CPM','Slack of a critical activity?','<b>Zero</b>.'),
K('CPM','When do you add START and END nodes?','When several activities have no predecessor, or no successor. Duration 0.'),
K('CPM','Milwaukee Paper: critical path and duration?','<b>A – C – E – G – H, 15 weeks</b>.')],
S:[
{name:'Part 1',desc:'Proposal, WBS and DSM',q:[
Q('Scope creep means that the project:',['ends too early','keeps growing','loses its manager','costs less than planned'],1),
Q('In SMART, the letter A stands for (in this course):',['Ambitious','Assignable','Automatic','Accurate'],1),
Q('Which one is a good KPI?',['Organise two meetings','Print 200 posters for schools','Reduce waiting time by 60%','Write the final report'],2,'It measures a result.'),
Q('“The budget can be exceeded if necessary.” Cost is:',['constrained','enhanced','accepted','ignored'],2),
Q('Which of these is a milestone?',['Painting the walls for two weeks','Signature of the contract','Buying food every day','Training during the summer'],1,'One point in time.'),
Q('In a WBS, level 1 contains:',['the project itself','the major deliverables','the smallest tasks of all','the stakeholders'],1),
Q('“You need walls before the roof” is:',['an information requirement','a physical requirement','a milestone','a key performance indicator'],1)]},
{name:'Part 2',desc:'Critical path method',q:[
Q('The critical path is:',['the shortest path','the longest path','the cheapest path','the path with most activities'],1),
Q('X has two predecessors with EF = 6 and EF = 9. Its ES is:',['6','9','15','3'],1,'The maximum.'),
Q('Y is followed by two activities with LS = 12 and LS = 8. Its LF is:',['8','12','20','4'],0,'The minimum.'),
Q('ES = 4, time = 5, LF = 12. The slack is:',['0','3','7','8'],1,'EF = 9; 12 − 9 = 3.'),
Q('An activity with zero slack:',['is useless','is critical','has no duration','has no predecessor'],1),
Q('You add an END node when:',['the project is late by a week','several activities have no successor','there is only one critical path left','the last task is critical'],1),
Q('In Milwaukee Paper, F has a slack of 6. If F is 4 weeks late, the project is:',['4 weeks late','6 weeks late','on time','2 weeks early'],2)]},
{name:'Final MCQ',desc:'The whole session',q:[
Q('The project charter should be:',['written at the end','short and written early','kept secret from customers','at least 50 pages long'],1),
Q('Who can be a stakeholder?',['Only the shareholders','Only the project team','Anyone affected by the project','Only paying customers of the firm'],2),
Q('A WBS suits best a project that is:',['designed and built','purely routine','without deliverables','finished already'],0),
Q('Activities P (3) then Q (4), in parallel with R (6). Project duration?',['6','7','10','13'],1,'max(3 + 4, 6) = 7.'),
Q('In the same project, the slack of R is:',['0','1','4','6'],1,'7 − 6.'),
Q('EF equals:',['ES + time','LF + time','LS − ES','LF − slack − time'],0),
Q('The backward pass starts:',['at the first activity','at the last activity','anywhere on the network','with the cheapest activity'],1),
Q('In Milwaukee Paper, the 25 weeks of work take 15 weeks because:',['some of the work is cancelled','activities run in parallel','the team works at night','slack is subtracted twice'],1),
Q('Which activity delays the whole project if it is late?',['Any activity at all','A critical one','One with much slack','The START node'],1),
Q('Which decision means “this parameter is fixed”?',['Accept','Enhance','Constrain','Extend'],2)]}]
}));
}
{
const {Q,K,F,T}=PM;
/* ================= Session 3 ================= */
PM.MK('projman-3','Session 3','Project Planning II and Scheduling II',()=>({id:'pm3',
sections:[
{id:'tools',title:'Gantt, CPM and PERT',html:`
${T(['Tool','What it is','Activity times'],[['<mark class="k">Gantt chart</mark>','a planning chart used to schedule resources and allocate time; cheap and visual','one bar per activity'],['<mark class="k">CPM</mark>','the critical path method (Session 2)','<b>one</b> fixed time per activity'],['<mark class="k">PERT</mark>','Program Evaluation and Review Technique','<b>three</b> time estimates per activity']])}
<h3>When should each task start?</h3>
<ul><li>On the critical path: at its <b>earliest start</b>.</li><li>Off the critical path: at its earliest start, its latest start, or anywhere in between.</li></ul>`},
{id:'stoch',title:'When task times are uncertain',html:`
<p>CPM treats times as <mark class="k">deterministic</mark> (known and fixed). In real life they are <mark class="k">stochastic</mark>: they vary. We then know only an <b>expected time</b> and a <b>variance</b>.</p>
<h3>The PERT assumptions</h3>
<ol><li>Activity times follow a <mark class="k">Beta</mark> distribution.</li><li>The total project time follows a <mark class="k">Normal</mark> distribution.</li><li>Activity times are <b>independent</b>.</li></ol>
<div class="box plus"><b class="t">Complement</b>Computing the expected time and the variance is outside this course; the table gives them. For information, with an optimistic (a), most likely (m) and pessimistic (b) time: expected time = (a + 4m + b) / 6 and variance = ((b − a) / 6)².</div>`},
{id:'proba',title:'Probability of finishing on time',html:`
<h3>Method</h3>
<ol><li>Find the critical path with the <b>expected</b> times. Its length is the mean μ.</li><li><b>Project variance</b> = the sum of the variances of the <mark class="k">critical activities only</mark>.</li><li>Take the square root: standard deviation σ.</li><li>Compute z, then read the table.</li></ol>
${F('z = (due date − expected completion time) / σ<sub>p</sub>','σ²<sub>p</sub> = Σ variances on the critical path')}
<div class="box ex"><b class="t">Milwaukee Paper</b>Variances: A 0.11 · B 0.11 · C 0.11 · D 0.44 · E 1.00 · F 1.78 · G 1.78 · H 0.11.<br>On A – C – E – G – H: 0.11 + 0.11 + 1.00 + 1.78 + 0.11 = <b>3.11</b>, so σ = √3.11 = <b>1.76 weeks</b>.<br>P(T ≤ 16): z = (16 − 15) / 1.76 = 0.57 → <b>71.57%</b>.</div>
<h3>The reverse question: which deadline for 99%?</h3>
${F('Due date = μ + z × σ','99% → z = 2.33 · 95% → z = 1.645 · 60% → z = 0.25')}
<div class="box piege"><b class="t">Classic mistakes</b>Adding <b>all</b> the variances instead of the critical ones. Adding <b>standard deviations</b>: only variances add up. Forgetting the square root. Using P(T ≤ x) when the question asks “<b>later</b> than x”: take 1 − P.</div>
<p>In Excel: <code>=NORM.S.DIST(0.57;TRUE)</code>, in French <code>=LOI.NORMALE.STANDARD(0,57)</code>.</p>`},
{id:'adv',title:'Advantages and limits of CPM and PERT',html:`
${T(['Advantages','Limits'],[['Useful to schedule and control <b>large</b> projects','Activities must be clearly <b>defined, independent and stable</b>'],['Simple idea, little mathematics','<b>Precedence</b> relationships must be specified and networked'],['The network shows how activities are related','Time estimates are <b>subjective</b> and can be manipulated by managers'],['Critical path and slack show what to <b>watch closely</b>','Too much attention can go to the <b>critical path</b>'],['The documents show <b>who is responsible</b>',''],['Works for many projects, and for costs as well as time','']])}`},
{id:'wbs',title:'Building a good WBS',html:`
<div class="def">A good WBS respects the <mark class="k">MECE</mark> criterion: <b>Mutually Exclusive</b> (no overlap) and <b>Collectively Exhaustive</b> (nothing missing).</div>
<ul><li>Write the lowest level as <b>tasks</b>, starting with a <mark class="k">verb</mark>: “estimate costs”, not “cost estimation”.</li><li>Keep the lowest tasks at the <b>same level</b>.</li><li>Make them realistic, with a clear <b>deliverable</b> and a clear <b>owner</b>.</li><li>Involve people with experience, then check <b>bottom-up</b>: do the subtasks add up to the task above?</li><li>In this course: at most <b>two subdivisions</b> per activity.</li></ul>`},
{id:'case',title:'Case: the Manhattan Project',html:`
<p>Reading: an article from the <i>California Management Review</i> (2010), pages 33 to 36. The project built the first atomic bomb in under three years, under <b>General Leslie Groves</b>.</p>
<h3>Two huge unknowns</h3>
<ol><li>Which <b>material</b> to use (uranium or plutonium), and how to produce it.</li><li>Which <b>bomb design</b> would work.</li></ol>
<p>Asked how precise their estimate of the material needed was, the scientists answered “within a <b>factor of ten</b>”. Groves compared himself to a caterer told to expect between ten and a thousand guests: no reasonable planning was possible.</p>
<h3>His answer</h3>
<ul><li>Try several solutions <mark class="k">in parallel</mark>: several ways to enrich uranium, two bomb designs (“gun” and “implosion”).</li><li><mark class="k">Concurrency</mark>: do research and build the factories at the same time.</li><li>Accept <b>trial and error</b> and changes along the way.</li></ul>
<p>In spring 1944 the “gun” design proved unusable with plutonium. The backup team’s implosion design became the priority, and the separate enrichment methods were combined.</p>
${T(['Priority matrix','Parameter','Why'],[['Constrain','<b>Performance</b>','the bomb had to work'],['Enhance','<b>Time</b>','be faster than Nazi Germany'],['Accept','<b>Cost</b>','large overrun; budget was the lowest priority']])}
<div class="box retenir"><b class="t">Lesson</b>The step-by-step method seen in class assumes that tasks are known. When uncertainty is extreme, <b>flexibility and parallel trials</b> can beat control, but they are expensive.</div>`}],
diagrams:`
<div class="dg"><h3>From variances to a probability</h3><p class="hint">Milwaukee Paper, 16-week deadline.</p><ol class="steps"><li><b>Critical path</b><small>A – C – E – G – H, μ = 15</small></li><li><b>Add variances</b><small>0.11 + 0.11 + 1.00 + 1.78 + 0.11 = 3.11</small></li><li><b>Square root</b><small>σ = 1.76</small></li><li><b>z score</b><small>(16 − 15) / 1.76 = 0.57</small></li><li><b>Table</b><small>71.57%</small></li></ol></div>
<div class="dg"><h3>CPM or PERT?</h3><p class="hint">The network is the same. The nature of the times changes.</p><div class="ipo"><div class="node"><b>CPM</b><small>deterministic · one time · an exact duration</small></div><div class="arrow">≠</div><div class="node acc"><b>PERT</b><small>stochastic · mean and variance · a probability</small></div></div></div>`,
extraTabs:[PM.LAB(),
TRI([{title:'CPM or PERT?',cats:['CPM','PERT'],items:[{t:'One time per activity',c:0},{t:'Three time estimates',c:1},{t:'Deterministic times',c:0},{t:'Beta distribution',c:1},{t:'Probability of meeting the deadline',c:1}]},
{title:'Good or bad WBS task?',cats:['Good','Bad'],items:[{t:'Paint classrooms',c:0},{t:'Cost estimation',c:1,w:'Start with a verb: estimate costs.'},{t:'Train the local team',c:0},{t:'Infrastructure',c:1},{t:'Test the lighting system',c:0},{t:'General coordination and other things',c:1}]},
{title:'“Light Up the Village”: which deliverable?',cats:['Management and coordination','Procurement and delivery','Installation and testing','Training and handover'],items:[{t:'Prepare implementation plan and assign roles',c:0},{t:'Procure lamps, batteries and poles',c:1},{t:'Transport materials to site',c:1},{t:'Install panels and connect wiring',c:2},{t:'Conduct training for maintenance teams',c:3},{t:'Monitor and report progress',c:0}]}],'Sorting & matching'),
APPTAB('Class and tutorial exercises. The probabilities use z rounded to two decimals, as in the table.',`
<h3 class="ex-h">Questions 2 to 5 · Milwaukee Paper (μ = 15, σ = 1.76)</h3><p>Which due date gives a 99%, 95% and 60% chance of finishing on time? What is the probability of finishing within 20 weeks?</p>
${SOL('Solution','99%: 15 + 2.33 × 1.76 = <b>19.10 weeks</b>.<br>95%: 15 + 1.645 × 1.76 = <b>17.90 weeks</b>.<br>60%: 15 + 0.25 × 1.76 = <b>15.44 weeks</b>.<br>20 weeks: z = 5 / 1.76 = 2.84 → <b>99.77%</b>.')}
<h3 class="ex-h">Question 6 (days)</h3><p>Critical path A, B, C, D, H, I, N. Expected times: 2, 8, 13, 10, 4.33, 22.5, 1. Variances: 0.11, 0.11, 0.44, 0.44, 0.44, 10.03, 0. Probability of finishing in at most 65 days?</p>
${SOL('Solution','Expected time = <b>60.83 days</b>. Variance = <b>11.57</b>, σ = 3.4015.<br>z = (65 − 60.83) / 3.4015 = 1.23 → <b>89.07%</b>.')}
<h3 class="ex-h">Tutorial 1, exercise 5 · at most 28 days</h3>
${SOL('Solution',PM.net(PM.EX.t5)+'<p>Critical path <b>C – F – H, 23 days</b>. Variance 1.778 + 1.361 + 1 = 4.139, σ = 2.0345. z = 5 / 2.0345 = 2.46 → <b>99.31%</b>.</p>')}
<h3 class="ex-h">Tutorial 2, exercise 6 · at most 42 days</h3>
${SOL('Solution',PM.net(PM.EX.t6)+'<p>Critical path <b>A – D – H – I – J – K, 41 days</b>. Variance 12.917, σ = 3.594. z = 1 / 3.594 = 0.28 → <b>61.03%</b>.</p><p><b>Tutorial 3 version</b>: D takes 5.5 days, so the path lasts <b>40.5 days</b>. z = 1.5 / 3.594 = 0.42 → <b>66.28%</b>.</p>')}
<h3 class="ex-h">Tutorial 2, exercise 7 · at most 30 days</h3>
${SOL('Solution',PM.net(PM.EX.t7)+'<p>Critical path <b>A – B – D – G – H, 27 days</b>. Variance 11.52, σ = 3.3941. z = 3 / 3.3941 = 0.88 → <b>81.06%</b>.</p>')}
<h3 class="ex-h">WBS · “Back to School” project</h3><p>Four deliverables: assessment and planning, repair, distribution, monitoring. Place the activities.</p>
${SOL('Suggested answer','<b>1. Needs assessment and planning</b>: 1.1 Conduct survey of damaged schools · 1.2 Develop schedule and allocate resources.<br><b>2. Classroom repair and refurbishment</b>: 2.1 Repair roofs, walls and electrical fixtures · 2.2 Paint classrooms and install new furniture.<br><b>3. Distribution of educational materials</b>: 3.1 Purchase and deliver textbooks and kits · 3.2 Organise distribution event.<br><b>4. Project monitoring and reporting</b>: 4.1 Coordinate with education authorities · 4.2 Track progress and prepare final report.')}`)],
flashcards:[
K('Tools','What is a Gantt chart?','A planning chart, one bar per activity, used to schedule resources and time.'),
K('Tools','CPM vs PERT: how many time estimates?','CPM: <b>one</b>. PERT: <b>three</b>.'),
K('Tools','Deterministic or stochastic?','Deterministic = known and fixed. Stochastic = variable, random.'),
K('PERT','The three PERT assumptions?','Activity times: <b>Beta</b>. Project time: <b>Normal</b>. Activities: <b>independent</b>.'),
K('PERT','How do you get the project variance?','Add the variances of the <b>critical</b> activities only.'),
K('PERT','z score for a deadline?','(due date − expected completion time) / σ<sub>p</sub>'),
K('PERT','Which deadline gives a chosen probability?','μ + z × σ'),
K('PERT','z for 95% and 99%?','1.645 and 2.33.'),
K('PERT','Milwaukee Paper: σ and P(T ≤ 16)?','σ = 1.76 weeks · <b>71.57%</b>.'),
K('PERT','Can you add standard deviations?','<b>No</b>. Add variances, then take the square root.'),
K('Limits','Give two limits of CPM / PERT.','Subjective time estimates; too much focus on the critical path (also: activities must be defined and stable).'),
K('Limits','Give two advantages of CPM / PERT.','Shows what to watch closely; simple and useful for large projects.'),
K('WBS','What does MECE mean?','Mutually Exclusive, Collectively Exhaustive.'),
K('WBS','How should a task name start?','With a <b>verb</b>.'),
K('Case','Manhattan Project: how did Groves handle uncertainty?','Several solutions <b>in parallel</b>, research and production at the same time, trial and error.'),
K('Case','Manhattan Project: priority matrix?','Constrain performance · enhance time · accept cost.'),
K('Case','What did “within a factor of ten” imply?','No reasonable planning of the production plants was possible.')],
S:[
{name:'Part 1',desc:'Uncertain times and probabilities',q:[
Q('In PERT, the total project time is assumed to follow:',['a Beta distribution','a Normal distribution','a uniform distribution','no distribution at all'],1),
Q('Critical variances are 1, 2 and 6. The project standard deviation is:',['3','9','4.5','81'],0,'√9 = 3.'),
Q('μ = 20, σ = 2, deadline 23. z equals:',['0.67','1.5','3','11.5'],1),
Q('The deadline equals the expected completion time. The probability of being on time is:',['0%','50%','95%','100%'],1,'z = 0.'),
Q('Which variances do you add?',['All of them, without exception','Those of the critical path','The two largest','Those with slack'],1),
Q('P(T ≤ 30) = 0.81. What is the probability of finishing after day 30?',['0.09','0.19','0.81','1.81'],1),
Q('CPM assumes that activity times are:',['random','fixed','negative','equal'],1)]},
{name:'Part 2',desc:'Tools, WBS and Manhattan',q:[
Q('Which statement is a limit of CPM?',['It cannot be drawn by hand','Time estimates are subjective','It works for small projects only','It shows who is responsible'],1),
Q('MECE requires that tasks:',['overlap a little','do not overlap','have the same cost','follow one another'],1),
Q('Which is a well-written task?',['Infrastructure','Cost estimation','Repair the roofs','The new classrooms'],2),
Q('A non-critical task can start:',['only at its ES','only at its LS','between its ES and its LS','after its LF, if necessary'],2),
Q('Groves’ strategy was to:',['wait for the theory','test options in parallel','reduce the scope','respect the budget first'],1),
Q('In the Manhattan Project, the parameter “accepted” was:',['cost','time','performance','secrecy'],0),
Q('“Concurrency” means doing tasks:',['one after another','at the same time','without a budget','with competitors'],1)]},
{name:'Final MCQ',desc:'The whole session',q:[
Q('PERT uses how many time estimates per activity?',['1','2','3','4'],2),
Q('μ = 40, variance = 16. Which deadline gives about 95%?',['44','46.6','49.3','66.3'],1,'40 + 1.645 × 4 = 46.58.'),
Q('z = 0.57 corresponds to a probability of:',['57%','71.57%','28.43%','95%'],1),
Q('A bar chart that shows tasks over time is:',['a DSM','a Gantt chart','an AON network','a decision tree'],1),
Q('Raising the variance of a critical activity makes the completion date:',['earlier','more uncertain','exactly known','impossible to compute'],1),
Q('With μ = 27, σ = 3.39 and a deadline of 30, the probability is about:',['50%','81%','95%','99%'],1),
Q('What does “collectively exhaustive” mean for a WBS?',['Nothing is missing','Everybody is tired','Tasks are identical','The budget is spent'],0),
Q('The scientists’ “factor of ten” concerned:',['the number of workers','the amount of material','the size of the budget','the length of the war'],1),
Q('Which bomb design became the first priority after spring 1944?',['Gun','Implosion','The “Super”','Underwater'],1),
Q('Two independent critical tasks have σ = 3 and σ = 4. The project σ is:',['5','7','12','25'],0,'√(9 + 16) = 5.')]}]
}));

/* ================= Session 4 ================= */
const MAT='<div class="scroll"><table class="pm-m" style="border-collapse:collapse;margin:auto"><tbody>'+[5,4,3,2,1].map(l=>'<tr><td>'+l+'</td>'+[1,2,3,4,5].map(i=>{const s=l*i;return '<td class="'+(s>=12?'r':s>=5?'y':'n')+'">'+s+'</td>'}).join('')+'</tr>').join('')+'<tr><td></td>'+[1,2,3,4,5].map(i=>'<td>'+i+'</td>').join('')+'</tr></tbody></table></div><p class="hint">Rows: likelihood · columns: impact. The limits between the colours are an example (Complement).</p>';
PM.MK('projman-4','Session 4','Planning III, Budgeting I and Risk Management I',()=>({id:'pm4',
sections:[
{id:'bud',title:'What a budget is for',html:`
<div class="def">A <b>budget</b> plans the allocation of resources to project activities. It <mark class="k">links</mark> the project to the organisation’s objectives and lets top management <mark class="k">monitor and guide</mark> it (a control mechanism).</div>
<h3>Three types of costs</h3>
${T(['Type','Definition','Examples'],[['<mark class="k">Direct costs</mark>','clearly chargeable to a specific <b>work package</b>','labour, materials, equipment'],['<mark class="k">Direct project overhead</mark>','tied to the <b>project’s</b> deliverables or work packages','project manager’s salary, space rented for the team, specialised machinery'],['<mark class="k">General &amp; administrative (G&amp;A) overhead</mark>','<b>not</b> linked to a specific project','advertising, accounting, salaries of senior management']])}
<p>For the course and the Solidarithon, focus on <b>direct costs</b>: materials, labour, equipment, logistics, services. Mention <b>non-monetary</b> contributions such as volunteer work, and note your sources.</p>`},
{id:'td',title:'Top-down or bottom-up?',html:`
${T(['','Top-down','Bottom-up'],[['Who estimates?','top and middle <b>managers</b>, by judgement','the people who will <b>do</b> the tasks, from the WBS'],['How?','total cost first, then broken down to lower levels','task by task, then overhead and profit are added'],['Advantages','total budget well controlled by management · small tasks need not be listed','more <b>accurate</b> in detail · more <b>buy-in</b> from lower managers · catches unusual expenses'],['Disadvantages','decided by people who do little of the work · harder to get buy-in · internal competition for shares','small costly tasks can be forgotten · people <b>overstate</b> their needs · management then <b>cuts</b>']])}
<h3>When to prefer each</h3>
${T(['Condition','Top-down','Bottom-up'],[['Strategic decision','✓',''],['High uncertainty','✓',''],['Small internal project','✓',''],['Unstable scope','✓',''],['Cost and time are important','','✓'],['Fixed-price contract','','✓'],['Customer wants details','','✓']])}
<div class="box retenir"><b class="t">Top-down budgets are usually smaller</b>Managers are overconfident and want to motivate; employees are more pessimistic and protect themselves by adding a margin (<mark class="k">padding</mark>).</div>
<h3>The preferred approach</h3>
<ol><li>Rough <b>top-down</b> estimate.</li><li>Develop the <b>WBS</b>.</li><li><b>Bottom-up</b> estimates.</li><li>Schedules and budgets.</li><li><b>Reconcile</b> the differences.</li></ol>`},
{id:'ref',title:'Why budgets are too low',html:`
<p>Estimates must be refined all along the project, because:</p>
<ul><li><b>interaction costs</b> between tasks are hidden;</li><li>normal conditions do not apply, and things <b>go wrong</b>;</li><li>scope and plans <b>change</b>;</li><li>people are too <mark class="k">optimistic</mark>;</li><li>some use <mark class="k">strategic misrepresentation</mark>: they announce a low cost on purpose to get the project approved.</li></ul>`},
{id:'risk',title:'Risk management',html:`
<div class="def"><b>Risk</b>: an <mark class="k">uncertain event</mark> or condition that, if it occurs, has a <b>positive or negative</b> effect on project objectives.</div>
<div class="def"><b>Risk management</b>: recognising and managing potential, unforeseen trouble spots. What can go wrong? How can we reduce its impact? What can we do <b>before</b> (anticipation)? What will we do <b>if it happens</b> (contingency plan)?</div>
<p><b>Risk event graph</b>: the <b>chances</b> of a risk event are highest at the <b>beginning</b> of a project, but its <b>cost</b> grows as the project advances. So look for risks early.</p>
<p><b>Benefits</b>: proactive rather than reactive; fewer surprises; better control; better chances of finishing on time, within budget and at the required quality.</p>
<div class="box ex"><b class="t">Failure · McDonald’s Arch Deluxe (1996)</b>A premium burger for adults, $200 million of advertising, $1 billion of sales expected. It flopped: wrong target, loyal customers neglected, price too high, franchisees not convinced.</div>`},
{id:'steps',title:'Identify, then assess',html:`
<h3>Step 1 · Identification</h3>
<p>List all the possible risks by <b>brainstorming</b>. Focus on <mark class="k">events</mark> that could have consequences, <b>not on objectives</b>. Start with <b>macro</b> risks, then specific ones. A <b>risk profile</b> is a list of questions about the usual areas of uncertainty.</p>
<h3>Step 2 · Assessment</h3>
<p>Not all risks deserve attention. Four tools:</p>
<ol><li><b>Scenario analysis</b>: probability and impact of each event.</li><li><b>Risk assessment form</b>: likelihood, impact, <mark class="k">detection difficulty</mark>, and when it may occur.</li><li><b>Risk severity matrix</b>: red zone first, then yellow; green risks are usually ignored unless their status changes.</li><li><b>Probability analysis</b>: NPV, PERT, decision trees (Session 5).</li></ol>
${F('Risk value (FMEA) = <b>impact × probability × detection</b>','each scored from 1 to 5; for detection, 5 = very hard to detect')}
${T(['Risk event (new software)','Likelihood','Impact','Detection','Risk value','When'],[['Interface problems','4','4','4','<b>64</b>','Conversion'],['System freezing','2','5','5','<b>50</b>','Start-up'],['User backlash','4','3','3','<b>36</b>','Post-installation'],['Hardware malfunctioning','1','5','5','<b>25</b>','Installation']])}
<h3>Impact scale</h3>
${T(['Objective','1 very low','2 low','3 moderate','4 high','5 very high'],[['Cost','insignificant','&lt; 10%','10–20%','20–40%','&gt; 40%'],['Time','insignificant','&lt; 5%','5–10%','10–20%','&gt; 20%'],['Scope','barely noticeable','minor areas','major areas','unacceptable to sponsor','end item useless'],['Quality','barely noticeable','only demanding uses','needs sponsor’s approval','unacceptable to sponsor','end item useless']])}
<p><b>Qualitative</b> analysis ranks the risks (matrix). <b>Quantitative</b> analysis is more precise: FMEA, decision trees, simulation.</p>`}],
diagrams:`
<div class="dg"><h3>Risk severity matrix</h3><p class="hint">Likelihood × impact.</p>${MAT}</div>
<div class="dg"><h3>From a rough figure to a reliable budget</h3><p class="hint">The preferred approach combines both directions.</p><ol class="steps"><li><b>Top-down</b><small>rough total</small></li><li><b>WBS</b><small>list of tasks</small></li><li><b>Bottom-up</b><small>cost of each task</small></li><li><b>Schedule and budget</b><small>put on a calendar</small></li><li><b>Reconcile</b><small>explain the differences</small></li></ol></div>
<div class="dg"><h3>The risk event graph</h3><p class="hint">Why early risk management pays.</p><div class="ipo"><div class="node acc"><b>Start of the project</b><small>risk very likely · cheap to fix</small></div><div class="arrow">→</div><div class="node dark"><b>End of the project</b><small>risk less likely · very expensive to fix</small></div></div></div>`,
extraTabs:[
TRI([{title:'Which type of cost?',cats:['Direct cost','Direct project overhead','G&A overhead'],items:[{t:'Hygiene kits for participants',c:0},{t:'Salary of the project manager',c:1},{t:'Company accounting department',c:2},{t:'Hours of the electrician on a task',c:0},{t:'Office rented for the project team',c:1},{t:'Salary of the CEO',c:2}]},
{title:'Top-down or bottom-up?',cats:['Top-down','Bottom-up'],items:[{t:'Fixed-price contract',c:1},{t:'Strategic decision',c:0},{t:'The scope is unstable',c:0},{t:'The customer wants details',c:1},{t:'Risk of padding',c:1},{t:'Harder buy-in from the team',c:0}]},
{title:'Risk event or not?',cats:['Risk event','Not a risk event'],items:[{t:'The venue cancels two weeks before',c:0},{t:'Finish within the budget',c:1,w:'This is an objective.'},{t:'A storm stops transport',c:0},{t:'Write the final report',c:1,w:'This is a task.'},{t:'Half of the volunteers do not come',c:0}]}],'Sorting & matching'),
APPTAB('The group work has no single correct answer: these are suggestions built on the instructions.',`
<h3 class="ex-h">Group work 1 · WBS of “Educate a Child”</h3><p>12 to 15 tasks, at most two subdivisions per deliverable.</p>
${SOL('Version given in Tutorial 2','<b>1. Program design</b>: create the syllabi · create the schedule.<br><b>2. Budget planning</b>: create a budget.<br><b>3. Marketing, sponsorship and materials</b>: engage sponsors · order food and drinks · prepare kits.<br><b>4. Documentation and evaluation</b>: prepare evaluation forms · recruit volunteers to document the event.<br><b>5. Logistics and internal coordination</b>: coordinate with Ateneo de Manila · recruit and train volunteers · recruit and train lecturers.<br><b>6. External relations</b>: contact public schools · decide on selection criteria · coordinate transport.')}
<h3 class="ex-h">Group work 2 · Six risks of “Educate a Child”</h3><p>Fill in likelihood, one impact, detection difficulty and the moment.</p>
${SOL('Suggested answer',T(['Risk event','Likelihood','Impact (one only)','Detection','When'],[['Typhoon on the day of the event','3','Time 5','2','Event (June)'],['Sponsors withdraw','3','Cost 4','3','Sponsorship'],['Classrooms no longer available','2','Scope 4','2','Coordination with the university'],['Too few volunteers','3','Quality 3','3','Recruitment'],['Food prices rise','4','Cost 2','2','Food order'],['Schools refuse or cancel','2','Scope 4','3','Contact with schools']])+'<p>June is in the rainy season in Manila: the first risk is realistic, and the contingency plan could be a reserve date.</p>')}
<h3 class="ex-h">Tutorial 2 · Direct cost table</h3><p>210 students and 50 volunteers, two days, €2,000.</p>
${SOL('Method','List the costs of each WBS task: <b>materials</b> (kits, printing), <b>logistics</b> (transport, food), <b>equipment</b> (sound system), <b>labour</b> (volunteers: write €0 and “in kind”). For each line give quantity × unit price, the source and the assumption. Add subtotals, then the total.<br>Quick check: €2,000 / 260 people ≈ <b>€7.70 per person for two days</b>. Food and transport alone can use it all, so sponsors matter. Leave out rent, utilities and salaries of the NGO’s head office.')}
<h3 class="ex-h">FMEA practice</h3><p>Risk X: likelihood 3, impact 4, detection 2. Risk Y: likelihood 2, impact 4, detection 5. Which one comes first?</p>
${SOL('Solution','X = 3 × 4 × 2 = 24. Y = 2 × 4 × 5 = <b>40</b>. Treat <b>Y</b> first: it is less likely but much harder to detect.')}`)],
flashcards:[
K('Budget','What is a project budget for?','Allocating resources, linking the project to the firm’s objectives, monitoring it.'),
K('Budget','Three types of costs?','Direct · direct project overhead · general and administrative (G&A) overhead.'),
K('Budget','Is the project manager’s salary a direct cost?','No: <b>direct project overhead</b>.'),
K('Budget','Who estimates in top-down budgeting?','Top and middle <b>managers</b>.'),
K('Budget','Who estimates in bottom-up budgeting?','The people responsible for the <b>tasks</b>.'),
K('Budget','Which budget is usually smaller?','The <b>top-down</b> one.'),
K('Budget','What is padding?','Adding a safety margin to an estimate to protect yourself.'),
K('Budget','Fixed-price contract: which approach?','<b>Bottom-up</b>.'),
K('Budget','High uncertainty: which approach?','<b>Top-down</b>.'),
K('Budget','What is strategic misrepresentation?','Deliberately announcing low costs so that the project is accepted.'),
K('Risk','Define a risk.','An uncertain event that, if it occurs, has a <b>positive or negative</b> effect on objectives.'),
K('Risk','When are risks most likely, and when are they most expensive?','Most likely at the <b>start</b>, most expensive at the <b>end</b>.'),
K('Risk','Anticipation or contingency?','Anticipation: <b>before</b> the event. Contingency plan: <b>if it happens</b>.'),
K('Risk','First two steps of the process?','Risk <b>identification</b>, then risk <b>assessment</b>.'),
K('Risk','FMEA formula?','Impact × probability × detection.'),
K('Risk','What does a detection score of 5 mean?','Very <b>hard</b> to detect in advance.'),
K('Risk','Three quantitative techniques?','FMEA, decision tree, simulation.'),
K('Risk','Why did the Arch Deluxe fail?','Wrong target, core customers neglected, too expensive, franchisees not convinced.')],
S:[
{name:'Part 1',desc:'Budgeting',q:[
Q('Cement bought for one work package is:',['a direct cost','a project overhead','a G&A overhead','not a cost'],0),
Q('The salary of the company’s accountant is:',['a direct cost','a direct project overhead','a G&A overhead','a contingency fund'],2),
Q('Bottom-up budgeting starts from:',['the CEO’s judgement','the WBS tasks','last year’s profit','the price of competitors'],1),
Q('Which condition favours top-down estimates?',['Fixed-price contract','High uncertainty','Customer wants details','Cost is very important'],1),
Q('Why are top-down budgets usually smaller?',['Managers tend to be optimistic','They leave out all the salaries','Employees refuse to be paid','They contain more tasks'],0),
Q('The last step of the preferred approach is to:',['draw the WBS','reconcile the estimates','cancel all the overhead','ask for a loan'],1),
Q('“Padding” is a risk of:',['top-down budgeting','bottom-up budgeting','net present value','the Gantt chart'],1)]},
{name:'Part 2',desc:'Risk management',q:[
Q('A project risk can have:',['only negative effects on time','positive or negative effects','no effect at all','effects on cost only'],1),
Q('At the end of a project, a risk event is generally:',['more likely and cheap','less likely and expensive','impossible to fix','more likely and expensive'],1),
Q('Likelihood 2, impact 5, detection 3. Risk value?',['10','15','25','30'],3),
Q('Risk identification should focus on:',['objectives','events','salaries','milestones'],1),
Q('A plan prepared in case the event happens is a:',['contingency plan','project charter','priority matrix','severity scale'],0),
Q('In the severity matrix, which risks come first?',['Green','Yellow','Red','The most recent ones'],2),
Q('A cost increase of 25% has an impact score of:',['2','3','4','5'],2,'20–40% = high.')]},
{name:'Final MCQ',desc:'The whole session',q:[
Q('A budget is also a tool for:',['control','advertising','recruitment','network drawing'],0),
Q('Office space rented only for the project team is:',['a direct cost','a direct project overhead','a G&A overhead, like the CEO','a risk'],1),
Q('Which one is an advantage of bottom-up?',['Better buy-in','No detail needed','Smaller budgets','Decided in one hour'],0),
Q('Announcing a low cost on purpose to win approval is:',['padding for the whole team','strategic misrepresentation','reconciliation of budgets','risk assessment'],1),
Q('Which is a quantitative technique?',['Brainstorming','Risk profile','Decision tree','Colour matrix'],2),
Q('A delay of 7% has a time impact of:',['1','2','3','5'],2,'5–10% = moderate.'),
Q('Being proactive about risk means:',['waiting for problems','acting before the event','avoiding every project','insuring the CEO'],1),
Q('The Arch Deluxe was aimed at:',['children','adults','vegetarians','franchisees'],1),
Q('Detection difficulty 5 means that the risk is:',['easy to see','hard to detect','already solved','very cheap'],1),
Q('Scores: X 3×3×3, Y 5×2×2, Z 1×5×5. Which is first?',['X','Y','Z','All are equal'],0,'27, 20, 25.')]}]
}));
}
{
const {Q,K,F,T,LM}=PM;
/* ================= Session 5 ================= */
PM.MK('projman-5','Session 5','Budgeting II and Risk Management II',()=>({id:'pm5',
sections:[
{id:'nyc',title:'Case: the Second Avenue Subway',html:`
<p>Reading: Pinto, <i>Project Management</i>, 2019, pages 274–275. The first phase of this New York line opened in late <b>2016</b>: three stations, about two miles of track, roughly <b>$1.6 billion per kilometre</b>. Phase 2 was estimated at $2.2 billion per kilometre.</p>
<p>A study of projects in <b>44 countries</b> found that the four most expensive rail projects were American, this one among them.</p>
<h3>Five reasons</h3>
<ol><li><b>Regulation</b>: slow permits. The federal government and the MTA argued for over a year about a fire-suppression system partly made in Finland (“buy America” rules).</li><li><b>Many authorities</b> to satisfy: each compromise changes the scope.</li><li><b>Politics</b>: money is spent quickly so that nobody can stop the project later; politicians like their name on big projects.</li><li><b>Labour costs</b>: 25 workers on a tunnel-boring machine, where Spain uses nine.</li><li><b>Elaborate stations</b>: they cost more than the tunnels, partly because of their high ceilings.</li></ol>
<div class="box retenir"><b class="t">Lessons</b>Compare your costs with <mark class="k">similar projects elsewhere</mark> (benchmarking). Plan <mark class="k">contingency funds</mark> for regulation, scope changes and labour. Refuse scope changes that nobody pays for.</div>
<div class="box piege"><b class="t">Error in the slides</b>The guide question says “$5 billion <b>per kilometer</b>”. The text says about <b>$1.6 billion per kilometre</b>; $5 billion is the <b>total</b> for the two miles.</div>`},
{id:'tree',title:'Decision trees and expected monetary value',html:`
<p>To reduce the risk of a total stop, a company can use <b>several suppliers</b>. But each supplier costs money to manage. How many should it have?</p>
${T(['Symbol','Meaning'],[['<b>S</b>','probability of a <mark class="k">super-event</mark> that stops <b>all</b> suppliers at once (flood, national strike, pandemic)'],['<b>U</b>','probability of a <mark class="k">unique event</mark> that stops <b>only one</b> supplier (fire in a factory, local strike, cyberattack)'],['<b>L</b>','financial loss if <b>all</b> suppliers are stopped'],['<b>C</b>','cost of managing <b>one</b> supplier']])}
<p>All suppliers are stopped if the super-event occurs, <b>or</b> if it does not occur but every supplier has its own unique event:</p>
${F('P(n) = S + (1 − S) × U<sup>n</sup>','n = number of suppliers; the events are independent')}
${F('EMV(n) = [1 − P(n)] × nC + P(n) × (L + nC)','expected monetary value = probability × impact, added over the branches')}
<div class="box plus"><b class="t">Shortcut (Complement)</b>The formula simplifies to <b>EMV(n) = nC + P(n) × L</b>: you always pay the suppliers, and you add the expected loss. Use it to check your result.</div>
<div class="box piege"><b class="t">Here EMV is a cost</b>Choose the <b>lowest</b> one. If the exercise were about gains, you would choose the highest.</div>`},
{id:'sha',title:'Worked example: Shanghai Manufacturing',html:`
<p>S = 0.005 · U = 0.04 · L = $10,000,000 · C = $10,000 · one, two or three suppliers. Keep <b>6 decimal places</b> for the probabilities.</p>
<ol><li><b>Draw the tree</b>: a decision node with one branch per option, then a state-of-nature node with two outcomes.</li><li>Compute the <b>probabilities</b>.</li><li>Compute the <b>payoffs</b> (here, costs).</li><li>Compute the <b>EMV</b> of each option.</li></ol>
${T(['Suppliers','P(n): all fail','Cost if not','Cost if all fail','EMV'],[['1','0.005 + 0.995 × 0.04 = <b>0.044800</b>','$10,000','$10,010,000','$458,000'],['2','0.005 + 0.995 × 0.0016 = <b>0.006592</b>','$20,000','$10,020,000','$85,920'],['3','0.005 + 0.995 × 0.000064 = <b>0.005064</b>','$30,000','$10,030,000','<b>$80,640</b>']])}
<p>Choose <b>three suppliers</b>. 1 − P(3) means “at least one of the three suppliers still works”.</p>
<p>With a <b>fourth</b> supplier: P(4) = 0.005003 and EMV ≈ <b>$90,030</b> ($90,025 without rounding). It is worse: the risk hardly falls, but the supplier costs $10,000 more.</p>
<div class="box retenir"><b class="t">Why it stops falling</b>P(n) can never go below <b>S</b>. More suppliers protect you against unique events, not against a super-event.</div>`},
{id:'sam',title:'Case: Samsung’s Galaxy Note 7',html:`
<p>Reading: Pinto, 2019, pages 241–243.</p>
<ul><li><b>August 2016</b>: Samsung rushes the Note 7 to market before Apple’s iPhone 7, under pressure from Chinese competitors too, with many new features and a <b>very thin battery</b>.</li><li>After <b>35</b> recorded fires, it recalls the phones (between 1 and 2.5 million) and blames one supplier, Samsung SDI. It keeps shipping phones with batteries from its <b>other supplier</b>.</li><li><b>October 2016</b>: replacement phones catch fire too. The phone is banned from US aircraft, then withdrawn. Expected cost: <b>$6.2 billion</b>, plus lost trust.</li></ul>
<h3>What went wrong in risk management</h3>
<ol><li>Speed came before quality, and the risk of a rushed launch was not managed.</li><li>Samsung was the only manufacturer to <b>test its own batteries</b> instead of using one of the 28 certified labs. This is a <mark class="k">conflict of interest</mark>: testers who are employees feel pressure to approve. Assessment must be <b>independent</b>.</li><li>It treated a <b>symptom</b> (one supplier) without finding the <mark class="k">root cause</mark>, so its response failed.</li></ol>`}],
diagrams:`
<div class="dg"><h3>The decision tree with two options</h3><p class="hint">Shanghai Manufacturing, one or two suppliers.</p><div class="tree"><div class="node dark"><b>How many suppliers?</b><small>decision node</small></div><div class="vline"></div><div class="kids"><div class="node acc"><b>One</b><small>EMV $458,000</small><small>0.955200 → $10,000</small><small>0.044800 → $10,010,000</small></div><div class="node acc"><b>Two</b><small>EMV $85,920</small><small>0.993408 → $20,000</small><small>0.006592 → $10,020,000</small></div></div></div></div>
<div class="dg"><h3>Four steps</h3><p class="hint">Always in this order.</p><ol class="steps"><li><b>Tree</b><small>one branch per option</small></li><li><b>Probabilities</b><small>S + (1 − S) Uⁿ</small></li><li><b>Payoffs</b><small>nC and L + nC</small></li><li><b>EMV</b><small>the lowest cost wins</small></li></ol></div>`,
extraTabs:[PM.EMV(),
TRI([{title:'Super-event or unique event?',cats:['Super-event','Unique event'],items:[{t:'National transport strike',c:0},{t:'Fire at one supplier’s plant',c:1},{t:'Pandemic lockdown',c:0},{t:'Cyberattack on one supplier',c:1},{t:'Major flooding of the Seine',c:0},{t:'A machine breaks down in one workshop',c:1}]},
{title:'Which case?',cats:['Second Avenue Subway','Galaxy Note 7'],items:[{t:'Self-testing the batteries',c:1},{t:'Too many authorities to satisfy',c:0},{t:'Rushed launch to beat a competitor',c:1},{t:'Stations with high ceilings',c:0},{t:'Replacement products failed too',c:1},{t:'25 workers for a job done by nine elsewhere',c:0}]}],'Sorting & matching'),
APPTAB('Class exercises and homework, recalculated with the course formulas.',`
<h3 class="ex-h">Super-event at 50%</h3><p>Same data as Shanghai, but S = 0.5. How many suppliers?</p>
${SOL('Solution',T(['Suppliers','P(n)','EMV'],[['1','0.520000','$5,210,000'],['2','0.500800','<b>$5,028,000</b>'],['3','0.500032','$5,030,320']])+'<p>Choose <b>two</b>. When the super-event is very likely, extra suppliers help little.</p>')}
<h3 class="ex-h">Suzy Jones</h3><p>S = 5%, U = 8%, L = $100,000, C = $6,000. One or two suppliers?</p>
${SOL('Solution','P(1) = 0.05 + 0.95 × 0.08 = <b>0.126</b>; EMV = 0.874 × 6,000 + 0.126 × 106,000 = <b>$18,600</b>.<br>P(2) = 0.05 + 0.95 × 0.0064 = <b>0.05608</b>; EMV = 0.94392 × 12,000 + 0.05608 × 112,000 = <b>$17,608</b>.<br>Choose <b>two suppliers</b>.')}
<h3 class="ex-h">Homework</h3><p>S = 2%, U = 10%, four suppliers at $30,000 each, L = $10,000,000. Expected cost of the current arrangement?</p>
${SOL('Solution','P(4) = 0.02 + 0.98 × 0.0001 = <b>0.020098</b>.<br>EMV = 0.979902 × 120,000 + 0.020098 × 10,120,000 = 117,588.24 + 203,391.76 = <b>$320,980</b>.')}
<h3 class="ex-h">Guide questions on the cases</h3>
${SOL('Which contingency funds would you plan for the subway?','A reserve for <b>regulation</b> delays, one for <b>scope changes</b> asked by the authorities, and one for <b>technical</b> surprises underground. State who may use each reserve and when.')}
${SOL('Which principle did Samsung violate by testing its own batteries?','The <b>independence</b> of risk assessment. The people who approve must not have an interest in the launch.')}
${SOL('What do the replacement phones teach us?','Find the <b>root cause</b> before you act. A response based on a wrong diagnosis creates a second crisis, worse than the first for trust.')}`)],
flashcards:[
K('Tree','What is S?','Probability of a <b>super-event</b>, which stops all suppliers at once.'),
K('Tree','What is U?','Probability of a <b>unique event</b>, which stops one supplier only.'),
K('Tree','What are L and C?','L: loss if all suppliers fail. C: cost of managing one supplier.'),
K('Tree','Probability that all n suppliers fail?','P(n) = S + (1 − S) × Uⁿ'),
K('Tree','EMV formula?','[1 − P(n)] × nC + P(n) × (L + nC)'),
K('Tree','Shortcut for EMV?','nC + P(n) × L'),
K('Tree','Which EMV do you choose when it is a cost?','The <b>lowest</b>.'),
K('Tree','What does 1 − P(3) mean?','At least one of the three suppliers still works.'),
K('Tree','Why does P(n) never go below S?','More suppliers do not protect against a super-event.'),
K('Tree','Four steps of the method?','Tree · probabilities · payoffs · EMV.'),
K('Tree','Shanghai: how many suppliers?','<b>Three</b> (EMV $80,640).'),
K('Case','Second Avenue Subway: cost per kilometre?','About <b>$1.6 billion</b>.'),
K('Case','Give three reasons for the subway’s cost.','Regulation, many authorities and politics, labour costs, elaborate stations.'),
K('Case','Why compare costs with other countries?','To see whether your estimate is realistic (benchmarking).'),
K('Case','What was Samsung’s mistake with battery tests?','It tested them <b>itself</b>: a conflict of interest.'),
K('Case','Why did the replacement phones fail?','Samsung blamed one supplier without finding the <b>root cause</b>.')],
S:[
{name:'Part 1',desc:'Decision trees and EMV',q:[
Q('S = 0.01, U = 0.1, two suppliers. P(2)?',['0.0199','0.0110','0.1090','0.0200'],0,'0.01 + 0.99 × 0.01 = 0.0199.'),
Q('U concerns an event that stops:',['all suppliers','one supplier','the customers','the project manager'],1),
Q('With three suppliers and C = $5,000, the cost when at least one works is:',['$5,000','$15,000','L + $15,000','$0'],1),
Q('EMVs are $40,000, $35,000 and $38,000 (costs). You choose:',['the first','the second','the third','none of them'],1),
Q('Adding suppliers mostly protects you against:',['super-events','unique events','inflation','bad design'],1),
Q('P(1) = 0.1, L = $50,000, C = $2,000. EMV with one supplier?',['$5,000','$7,000','$50,200','$52,000'],1,'2,000 + 0.1 × 50,000.'),
Q('In a decision tree, the first step is to:',['compute the EMV','draw the branches','choose the option','assign payoffs'],1)]},
{name:'Part 2',desc:'The two cases',q:[
Q('The first phase of the Second Avenue line cost about:',['$16 million per km','$160 million per km','$1.6 billion per km','$5 billion per km'],2),
Q('Most of the subway’s cost came from:',['the trains','the stations','the tunnels','the advertising'],1),
Q('Politicians spend money quickly on a project so that:',['the total cost goes down','it cannot easily be stopped','workers finish earlier','fares can be reduced'],1),
Q('Samsung tested the Note 7 batteries:',['in certified outside labs','in its own facilities','with Apple','not at all'],1),
Q('The main problem with this choice is:',['a conflict of interest','the price of the tests','the language barrier','a lack of customers'],0),
Q('Replacement phones caught fire because:',['users opened them by mistake','the real cause was not found','they were too heavy','the software was old'],1)]},
{name:'Final MCQ',desc:'The whole session',q:[
Q('EMV stands for:',['estimated market value','expected monetary value','effective method of validation','early milestone variance'],1),
Q('S = 0.05, U = 0.2, one supplier. P(1)?',['0.20','0.24','0.25','0.01'],1,'0.05 + 0.95 × 0.2.'),
Q('Which event is a super-event?',['A strike in one warehouse','A pandemic lockdown','A quality issue in one workshop','A fire in one factory'],1),
Q('If S rises to 0.5, the value of a third supplier:',['increases','almost disappears','doubles every year','is unchanged'],1),
Q('Comparing your costs with similar projects is called:',['padding','benchmarking','reconciliation','scoping'],1),
Q('If all n suppliers fail, the total cost is:',['L','nC','L + nC','L − nC'],2),
Q('Which time pressure pushed Samsung?',['The Olympic Games in Rio','The launch of the iPhone 7','A law on batteries','A strike in Korea'],1),
Q('In the subway case, “buy America” rules caused:',['a dispute of over a year','a lower price for steel','a new station in Harlem','a change of architect'],0),
Q('P(2) = 0.02, C = $1,000, L = $100,000. EMV with two suppliers?',['$2,000','$3,000','$4,000','$102,000'],2,'2,000 + 2,000.')]}]
}));

/* ================= Session 6 ================= */
const CR=T(['Activity','Normal time','Crash time','Normal cost','Crash cost','Crash cost per week','Critical?'],[['A','2','1','$22,000','$22,750','<b>$750</b>','Yes'],['B','3','1','$30,000','$34,000','$2,000','No'],['C','2','1','$26,000','$27,000','$1,000','Yes'],['D','4','3','$48,000','$49,000','$1,000','No'],['E','4','2','$56,000','$58,000','$1,000','Yes'],['F','3','2','$30,000','$30,500','$500','No'],['G','5','2','$80,000','$84,500','$1,500','Yes'],['H','2','1','$16,000','$19,000','$3,000','Yes']]);
PM.MK('projman-6','Session 6','Acceleration, Sustainability and Closure',()=>({id:'pm6',
sections:[
{id:'acc',title:'Project acceleration (crashing)',html:`
<div class="def"><b>Project acceleration</b> (crashing, expediting, schedule compression): shortening individual tasks to <mark class="k">reduce the project duration</mark>.</div>
<ul><li>Two ways: <b>add resources</b> (people, equipment) or <b>reduce the scope</b> of the task.</li><li>Some tasks can be accelerated, others cannot, and each has its own cost.</li></ul>
<div class="box ex"><b class="t">Example</b>The São Paulo stadium for the 2014 World Cup would have been ready after the tournament. Acceleration made it possible to play the opening match there on 12 June 2014.</div>
<h3>Conditions for a good crash</h3>
<ol><li>The reduction is <b>permissible</b> (not below the crash time).</li><li>Together, the reductions meet the <b>due date</b>.</li><li>The total crash cost is <b>as small as possible</b>.</li></ol>`},
{id:'met',title:'The method in four steps',html:`
<ol><li>Compute the <b>crash cost per period</b> of each activity.</li><li>Find the <b>critical path(s)</b>.</li><li>One critical path: crash the critical activity with the <b>lowest</b> crash cost that can still be crashed. Several critical paths: shorten <b>all of them</b>, by one activity on each or by an activity they <mark class="k">share</mark>, at the lowest total cost.</li><li>Update the times. Deadline reached? Stop. If not, go back to step 2.</li></ol>
${F('Crash cost per period = <b>(crash cost − normal cost) / (normal time − crash time)</b>')}
<div class="box piege"><b class="t">Do not crash a non-critical activity</b>F is the cheapest in the table below ($500), but it has 6 weeks of slack. Crashing it costs money and saves <b>no</b> time.</div>
<div class="box piege"><b class="t">One period at a time</b>After each crash a new critical path may appear. Check again.</div>`},
{id:'mil',title:'Worked example: Milwaukee Paper in 13 weeks',html:`
<p>The project takes 15 weeks, but only 13 are available.</p>${CR}
<h3>From 15 to 14 weeks</h3>
<p>Critical path A – C – E – G – H. The cheapest is <b>A ($750)</b>. A reaches its limit (1 week).</p>
<p>There are now <b>two</b> critical paths: A – C – E – G – H and B – D – G – H, both 14 weeks.</p>
<h3>From 14 to 13 weeks</h3>
<ul><li>Crash C <b>and</b> D: $1,000 + $1,000 = $2,000.</li><li>Crash <b>G</b>, common to both paths: <b>$1,500</b>. ✓</li></ul>
${PM.net('A::1;B::3;C:A:2;D:AB:4;E:C:4;F:C:3;G:DE:4;H:FG:2',LM)}
<p>Total extra cost: 750 + 1,500 = <b>$2,250</b> for 13 weeks.</p>
<div class="box plus"><b class="t">Correction</b>One slide says that G is cheaper than crashing “both <b>B and C</b>”. It should read <b>C and D</b>, as on the other slides.</div>`},
{id:'pfi',title:'Case: Pfizer’s vaccine in record time',html:`
<p>Reading: Albert Bourla, <i>Harvard Business Review</i>, May–June 2021. A vaccine programme can take up to <b>10 years</b>. Pfizer and BioNTech started in March 2020 and had their results in <b>November 2020</b>.</p>
<ul><li><b>Benefit of mRNA</b>: made from the genetic code, so much <b>faster</b> than growing a weakened virus.</li><li><b>Downside</b>: no mRNA vaccine had <b>ever been approved</b>.</li></ul>
<h3>How they accelerated</h3>
<ol><li>Several candidates tested <mark class="k">in parallel</mark>, not one after another (20, then 4, then 2, then 1).</li><li>Trial phases <mark class="k">overlapped</mark>: animal tests with phase 1, then phases 2 and 3 combined, with the regulators’ agreement.</li><li>Production started <b>before</b> the results: 1.5 million doses ready in September, to be thrown away if the trial failed.</li><li><b>Less bureaucracy</b>: government funding refused, work begun on a letter of intent, financial details settled later.</li><li>Up to <b>$3 billion</b> committed; new equipment and cold-storage boxes.</li></ol>
${T(['Priority matrix','Parameter','Evidence'],[['Constrain','<b>Quality / performance</b>','speed was critical, but not at the expense of scientific rigour'],['Enhance','<b>Time</b>','a vaccine by the autumn'],['Accept','<b>Cost</b>','return on investment was never a consideration']])}
<p><b>Lessons he draws</b>: success is a team effort; put purpose first; ambitious goals motivate; encourage out-of-the-box thinking; protect scientists from financial concerns; cooperate.</p>`},
{id:'sus',title:'Sustainability and the Paris 2024 case',html:`
<div class="def"><b>Sustainability</b>: meeting the needs of the present <mark class="k">without compromising</mark> the ability of future generations to meet theirs.</div>
<ul><li><b>Triple bottom line</b>: <mark class="k">people, planet, profit</mark>. It is more than “going green”.</li><li><b>Corporate social responsibility (CSR)</b>: decisions that take environmental, social and financial impacts into account. <b>Shared value</b>: what is good for society can also make the company more competitive.</li><li><b>In project management</b>: balancing environmental, social and economic aspects of the project.</li></ul>
<h3>Paris 2024 (INSEAD Knowledge)</h3>
<ul><li><b>Goal</b>: cut greenhouse gas emissions by <b>50%</b> compared with the average of London 2012 and Rio 2016, with a <mark class="k">carbon budget</mark> fixed more than five years ahead.</li><li><b>Three sources</b>, about a third each: <b>transport, construction, games operations</b>.</li><li><b>Designed for sustainability from the start</b>: 95% of the infrastructure <b>existing or temporary</b>, most events within 10 km of the village and reachable by public transport; rent rather than buy; 80% of the food from France; reusable tableware; grid electricity instead of diesel generators.</li><li><b>Legacy</b>: the Olympic Village becomes homes and offices for about 12,000 people.</li></ul>
<div class="box plus"><b class="t">Nuance</b>The article was written <b>before</b> the Games: its figures are targets and estimates.</div>`},
{id:'clo',title:'Project closure',html:`
<div class="def"><b>Closure</b> is the last phase: the manager makes sure that all deliverables are <b>completed</b>, records <mark class="k">lessons learned</mark>, and finalises and archives the documents.</div>
<h3>Five types of closure</h3>
${T(['Type','Why the project ends'],[['<b>Normal</b>','it is completed and its results go into regular operations'],['<b>Premature</b>','closed early, deliverables incomplete, because of pressure or constraints'],['<b>Perpetual</b>','never really ends because of add-ons: closure must be forced'],['<b>Failed</b>','it cannot meet its objectives'],['<b>Changed priority</b>','the organisation’s priorities have moved']])}
<h3>Six wrap-up activities</h3>
<ol><li>Get the customer’s <b>acceptance</b>.</li><li>Shut down <b>resources</b> and release them.</li><li><b>Reassign</b> the team.</li><li>Close <b>accounts</b> and pay all bills.</li><li><b>Deliver</b> the project to the customer.</li><li>Write a <b>final report</b>.</li></ol>`}],
diagrams:`
<div class="dg"><h3>The crashing loop</h3><p class="hint">Repeat until the deadline is met.</p><ol class="steps"><li><b>Crash cost</b><small>per period, for each activity</small></li><li><b>Critical path(s)</b><small>with the current times</small></li><li><b>Cheapest cut</b><small>one that shortens every critical path</small></li><li><b>Update</b><small>deadline met: stop; if not, go back</small></li></ol></div>
<div class="dg"><h3>Triple constraint, triple bottom line</h3><p class="hint">Do not mix them up.</p><div class="ipo"><div class="node"><b>Triple constraint</b><small>time · cost · scope</small></div><div class="arrow">≠</div><div class="node acc"><b>Triple bottom line</b><small>people · planet · profit</small></div></div></div>
<div class="dg"><h3>Two extreme projects, one matrix</h3><p class="hint">Manhattan and Pfizer made the same choices.</p><div class="bz-grid"><div class="bz-card"><span class="en">constrain</span><b>Performance</b>it must work</div><div class="bz-card"><span class="en">enhance</span><b>Time</b>as fast as possible</div><div class="bz-card"><span class="en">accept</span><b>Cost</b>overruns tolerated</div></div></div>`,
extraTabs:[PM.CRASH(),
TRI([{title:'Which type of closure?',cats:['Normal','Premature','Perpetual','Failed','Changed priority'],items:[{t:'The bridge opens and the city takes it over',c:0},{t:'New features are added every month for years',c:2},{t:'The technology does not work and never will',c:3},{t:'The new CEO prefers another market',c:4},{t:'Launched early with half of the features',c:1}]},
{title:'People, planet or profit?',cats:['People','Planet','Profit'],items:[{t:'Safe working conditions',c:0},{t:'Less waste',c:1},{t:'Return for shareholders',c:2},{t:'Lower carbon emissions',c:1},{t:'Support for the local community',c:0},{t:'Higher sales',c:2}]},
{title:'Manhattan, Pfizer or Paris 2024?',cats:['Manhattan','Pfizer','Paris 2024'],items:[{t:'“Within a factor of ten”',c:0},{t:'Trial phases combined',c:1},{t:'A carbon budget',c:2},{t:'95% existing or temporary infrastructure',c:2},{t:'Two bomb designs in parallel',c:0},{t:'Government funding refused',c:1}]}],'Sorting & matching'),
APPTAB('Class and tutorial exercises, recalculated.',`
<h3 class="ex-h">What if crashing B cost less?</h3><p>In Milwaukee Paper, the crash cost of B is $31,000 instead of $34,000. Does the answer change?</p>
${SOL('Solution','New crash cost of B: (31,000 − 30,000) / 2 = <b>$500 per week</b>.<br>15 → 14: B is not critical, so crash <b>A ($750)</b> as before.<br>14 → 13: crash G ($1,500), <b>or</b> B with C ($500 + $1,000 = $1,500), or B with E ($1,500). It is a <b>tie</b>.<br>The minimum total stays <b>$2,250</b>; there are now several optimal solutions.')}
<h3 class="ex-h">Two activities on different critical paths</h3><p>B: 4 days, $6,000, or 3 days, $8,000. C: 6 days, $4,000, or 4 days, $6,000. The paths share no common node. How do you cut one day?</p>
${SOL('Solution','B: 2,000 / 1 = $2,000 per day. C: 2,000 / 2 = $1,000 per day.<br>Both paths are critical, so <b>both</b> must be shortened: crash <b>B and C</b>, adding <b>$3,000</b>.')}
<h3 class="ex-h">Tutorial 3 · Exercise I</h3><p>Three critical path activities. A: 9 days, $8,000, or 5 days, $12,000. B: 5 days, $9,200, or 4 days, $10,000. C: 12 days, $9,000, or 11 days, $12,000. No other path becomes critical.</p>
${SOL('Solution','Per day: A <b>$1,000</b>, B <b>$800</b>, C <b>$3,000</b>.<br>First day: crash <b>B</b>, + <b>$800</b>. B is then at its limit.<br>Second day: crash <b>A</b>, + <b>$1,000</b>.')}
<h3 class="ex-h">Tutorial 3 · Exercise II</h3><p>Normal → crash. A: 3 d $1,500 → 2 d $2,000. B: 5 d $3,500 → 4 d $5,000. C: 4 d $6,800 → 3 d $7,500. D: 5 d $2,500 → 3 d $6,000. E: 7 d $4,200 → 6 d $5,400. F: 4 d $2,000 → 3 d $2,700. Only A, C and E are critical.</p>
${SOL('Solution','Per day: A $500 · B $1,500 · C $700 · D $1,750 · E $1,200 · F $700.<br>Crash <b>A</b> first ($500), then C ($700), then E ($1,200), as long as no other path becomes critical.')}
<h3 class="ex-h">Closing “Educate a Child”</h3><p>What would you do as project manager?</p>
${SOL('Suggested answer','Hold the debriefing day with the NGO and get its <b>acceptance</b>; return the classrooms and equipment; thank and release the volunteers; pay the <b>bills</b> and close the account; measure the <b>KPIs</b>; write a <b>final report</b> with lessons learned and archive it for the next edition.')}`)],
flashcards:[
K('Crashing','What is project acceleration?','Shortening tasks to reduce the project duration. Synonym: <b>crashing</b>.'),
K('Crashing','Two ways to accelerate a task?','Add resources, or reduce its scope.'),
K('Crashing','Crash cost per period?','(crash cost − normal cost) / (normal time − crash time)'),
K('Crashing','Which activity do you crash first?','The <b>critical</b> one with the lowest crash cost per period that can still be crashed.'),
K('Crashing','Two critical paths: what do you do?','Shorten <b>both</b>, or an activity they share, at the lowest total cost.'),
K('Crashing','Why not crash F in Milwaukee Paper?','It is not critical: no time saved.'),
K('Crashing','Milwaukee Paper in 13 weeks?','Crash A ($750) then G ($1,500): <b>$2,250</b>.'),
K('Case','Pfizer: benefit and downside of mRNA?','Much faster to make; but none had ever been approved.'),
K('Case','Pfizer: three acceleration strategies?','Candidates in parallel, overlapping phases, production before the results.'),
K('Case','Pfizer: priority matrix?','Constrain quality · enhance time · accept cost.'),
K('Sustainability','Define sustainability.','Meeting present needs without compromising future generations.'),
K('Sustainability','What is the triple bottom line?','People, planet, profit.'),
K('Case','Paris 2024: goal and reference?','−50% emissions compared with the average of London 2012 and Rio 2016.'),
K('Case','Paris 2024: three carbon sources?','Transport, construction, games operations.'),
K('Closure','Five types of closure?','Normal, premature, perpetual, failed, changed priority.'),
K('Closure','First wrap-up activity?','Getting the customer’s <b>acceptance</b>.'),
K('Closure','What are lessons learned for?','Improving future projects.')],
S:[
{name:'Part 1',desc:'Crashing',q:[
Q('Normal: 6 days, $3,000. Crash: 4 days, $5,000. Crash cost per day?',['$500','$1,000','$2,000','$2,500'],1),
Q('You should crash first the cheapest activity that is:',['the longest','critical','at the end','without predecessor'],1),
Q('Two critical paths share activity G. Crashing G by one day:',['shortens one path','shortens both paths','changes nothing','creates a loop'],1),
Q('An activity already at its crash time:',['can be crashed again for free','cannot be crashed further','leaves the network','has the most slack'],1),
Q('Critical path costs per day: X $300, Y $200, Z $900. Two days to save; Y can lose only one day. Cost?',['$400','$500','$600','$1,100'],1,'Y 200 + X 300.'),
Q('After crashing an activity, you must:',['stop at once, whatever happens','check the critical path again','add the slack','change the hurdle rate'],1),
Q('Crashing a non-critical activity:',['saves a day','costs money for nothing','reduces the cost','is always the first step'],1)]},
{name:'Part 2',desc:'Pfizer, sustainability, closure',q:[
Q('Pfizer tested its vaccine candidates:',['one after another','in parallel','only on animals','without any regulator'],1),
Q('Which parameter did Pfizer accept to exceed?',['Safety','Cost','Quality','Scientific rigour'],1),
Q('The three Ps of the triple bottom line are people, planet and:',['price','profit','process','project'],1),
Q('Paris 2024 aimed to cut emissions by:',['10%','25%','50%','95%'],2),
Q('What share of the Paris 2024 infrastructure was existing or temporary?',['50%','65%','80%','95%'],3),
Q('A project that never ends because of add-ons has a closure called:',['normal','perpetual','premature','failed'],1),
Q('Which is a wrap-up activity?',['Drawing the network','Closing the accounts','Writing the charter','Choosing the hurdle rate'],1)]},
{name:'Final MCQ',desc:'The whole session',q:[
Q('Which word is a synonym of crashing?',['Closing','Expediting','Levelling','Outsourcing'],1),
Q('Normal: 10 weeks, $20,000. Crash: 7 weeks, $26,000. Cost per week saved?',['$600','$2,000','$3,000','$6,000'],1),
Q('Milwaukee Paper: which activity is crashed first?',['A','B','F','G'],0),
Q('Milwaukee Paper: why G rather than C and D together?',['G is a shorter activity','G costs less in total','C and D are not critical','D has no crash time'],1,'$1,500 against $2,000.'),
Q('The main benefit of mRNA was:',['a lower price','speed','easy storage','long experience'],1),
Q('Starting production before the trial results is:',['a financial risk','against the law','a way to save money','a closure activity'],0),
Q('Sustainability in a project balances environmental, social and:',['political aspects','economic aspects','technical aspects','artistic aspects'],1),
Q('Largest carbon sources of Paris 2024: transport, construction and:',['tourism before 2017','games operations','television sets','athletes’ clothes'],1),
Q('A project stopped because the strategy has changed is a closure of type:',['failed','changed priority','normal','perpetual and forced'],1),
Q('“Lessons learned” are collected during:',['selection','closure','crashing','estimation'],1)]}]
}));
}
{
const {Q,K,T}=PM;
/* ================= Exam toolkit ================= */
PM.MK('projman-ex','Exam toolkit','Formula sheet, methods and cases',()=>({id:'pmx',
sections:[
{id:'fmt',title:'The two exams',html:`
${T(['','Midterm','Final'],[['Weight','<mark class="k">30%</mark>','<mark class="k">70%</mark>'],['Length','60 minutes','90 minutes'],['Period','March','end of the semester'],['Content','Sessions <b>1 to 3</b>','Sessions <b>1 to 6</b>: theory, exercises <b>and case readings</b>'],['Format','on paper: MCQ and mostly problem-solving','on paper: MCQ and mostly problem-solving'],['Allowed','formula sheet provided, scratch paper, scientific calculator','the same']])}
<ul><li><b>No question</b> on the Gantt Project software.</li><li>The retake covers the same content as the final exam.</li><li>The course manual counts about <b>75 hours</b> of work: 24 in class and 51 on your own.</li></ul>
<div class="box piege"><b class="t">Attention · documents of 2025-2026</b>The files on MyCourses are those of last year. Check the format, the dates and the coverage when the course starts.</div>`},
{id:'form',title:'Formula sheet',html:`
${T(['Topic','Formula','Decision'],[['Payback','investment ÷ yearly cash inflow','shortest'],['NPV','−I₀ + Σ F<sub>t</sub> / (1 + k)<sup>t</sup>','&gt; 0, and the highest'],['Forward pass','ES = max(EF before) · EF = ES + time',''],['Backward pass','LF = min(LS after) · LS = LF − time',''],['Slack','LS − ES = LF − EF','0 → critical'],['Project variance','Σ variances of the critical path','then √'],['Probability','z = (due date − μ) / σ','table'],['Due date','μ + z × σ','95%: 1.645 · 99%: 2.33'],['FMEA','impact × probability × detection','highest first'],['All suppliers fail','P(n) = S + (1 − S) U<sup>n</sup>',''],['EMV','[1 − P(n)] nC + P(n)(L + nC)','lowest cost'],['Crash cost','(crash cost − normal cost) / (normal time − crash time)','lowest, on the critical path']])}
<div class="box plus"><b class="t">Good to know</b>The school provides a formula sheet, but its content is not on MyCourses. Learn these formulas anyway: the hard part is knowing <b>when</b> to use them.</div>`},
{id:'tab',title:'Standard normal table (extract)',html:`
<p>P(Z ≤ z). For a negative z: P(Z ≤ −z) = 1 − P(Z ≤ z).</p>
${T(['z','0.00','0.02','0.04','0.05','0.06','0.08'],[0,.2,.4,.6,.8,1,1.2,1.4,1.6,1.8,2,2.2,2.4,2.6,2.8].map(z=>['<b>'+z.toFixed(1)+'</b>'].concat([0,.02,.04,.05,.06,.08].map(d=>PM.phi(z+d).toFixed(4)))))}`},
{id:'spot',title:'Which method for which question?',html:`
${T(['The question says…','Use'],[['“how fast do we recover the investment?”','payback'],['a rate of return and cash flows by year','NPV'],['a list of activities with predecessors','network, then CPM'],['“how long can activity X be delayed?”','slack'],['variances and a deadline','z score'],['“what due date for a 95% chance?”','μ + zσ'],['super-event, unique event, suppliers','P(n), then EMV'],['normal and crash times and costs','crash cost per period'],['likelihood, impact, detection','FMEA']])}
<h3>Checks before you hand in</h3>
<ul><li>Investment counted as <b>negative</b> in the NPV?</li><li>Critical path: is slack zero from START to END without a break?</li><li>Only <b>critical</b> variances added? Square root taken?</li><li>EMV: did you choose the <b>lowest</b> cost?</li><li>Crashing: a critical activity, above its limit, one period at a time?</li><li>Final answer in a <b>sentence</b>, with the unit.</li></ul>`},
{id:'cases',title:'The five case readings on one page',html:`
${T(['Case','Topic','Remember'],[['<b>Manhattan Project</b> (S3)','uncertainty','“factor of ten” · options in parallel · performance constrained, time enhanced, cost accepted'],['<b>Second Avenue Subway</b> (S5)','budget','$1.6 bn per km · regulation, politics, labour, stations · benchmarking and contingency'],['<b>Galaxy Note 7</b> (S5)','risk','rushed launch · self-testing = conflict of interest · root cause not found · $6.2 bn'],['<b>Pfizer</b> (S6)','acceleration','mRNA · parallel candidates, combined phases · quality constrained, time enhanced, cost accepted'],['<b>Paris 2024</b> (S6)','sustainability','−50% emissions · transport, construction, operations · 95% existing or temporary']])}
<div class="box piege"><b class="t">Attention · one reading not covered here</b>Tutorial 1 has a sixth reading, on the preparation of a major golf tournament (scheduling). It is a scan and is not summarised here: read it on MyCourses, Tutorial Session 1. The exam covers the lecture sessions.</div>`}],
diagrams:`<div class="dg"><h3>One project, every method</h3><p class="hint">How the sessions follow one another.</p><ol class="steps"><li><b>Choose</b><small>payback, NPV · S1</small></li><li><b>Break down</b><small>WBS, DSM · S2–S4</small></li><li><b>Schedule</b><small>CPM · S2</small></li><li><b>Doubt</b><small>PERT, z · S3</small></li><li><b>Pay</b><small>top-down, bottom-up · S4–S5</small></li><li><b>Protect</b><small>FMEA, EMV · S4–S5</small></li><li><b>Speed up, close</b><small>crashing · S6</small></li></ol></div>`,
extraTabs:[PM.LAB(),PM.SEL(),PM.EMV(),PM.CRASH()],
flashcards:[
K('Exam','Weight of the midterm and of the final?','30% and 70%.'),
K('Exam','What does the midterm cover?','Lecture Sessions 1, 2 and 3.'),
K('Exam','Are there questions on Gantt Project?','<b>No</b>.'),
K('Method','“What due date gives a 99% chance?”','μ + 2.33 × σ'),
K('Method','A rate of return and yearly cash flows?','NPV.'),
K('Method','Normal and crash costs?','Crash cost per period, on the critical path.'),
K('Method','Sign of the initial investment in the NPV?','<b>Negative</b>.'),
K('Case','Which case illustrates a conflict of interest?','Samsung Galaxy Note 7.'),
K('Case','Which two cases share the same priority matrix?','Manhattan and Pfizer: performance constrained, time enhanced, cost accepted.'),
K('Case','Which case illustrates benchmarking?','The Second Avenue Subway.')],
S:[{name:'Which method?',desc:'Recognise the question',q:[
Q('“Each project has cash flows over four years and the firm requires 12%.”',['Payback','NPV','FMEA','EMV'],1),
Q('“By how many days can task F slip without consequences?”',['Slack','EMV','Crash cost','Payback'],0),
Q('“Three suppliers, a 1% risk of earthquake.”',['CPM','NPV','EMV','WBS'],2),
Q('“What is the chance of finishing within 50 days?”',['z score','Payback','FMEA','Milestone'],0),
Q('“The customer wants the project two weeks earlier.”',['Crashing','Closure','Padding','Benchmarking'],0),
Q('“Likelihood 4, impact 3, detection 5.”',['EMV','FMEA','PERT','DSM'],1),
Q('Which variances are added to get the project variance?',['All of them','The critical ones','The smallest ones','Those of the first task'],1),
Q('“Launch rushed, batteries tested in-house.”',['Pfizer','Samsung','Paris 2024','Manhattan'],1),
Q('“Infrastructure mostly existing or temporary.”',['Second Avenue','Paris 2024','São Paulo','Milwaukee'],1),
Q('“Several enrichment methods at the same time.”',['Manhattan','Samsung','Pfizer','McDonald’s'],0)]}]
}));

/* ================= Examens blancs ================= */
const FIN=PM.SER([
{name:'Mock midterm',desc:'Sessions 1 to 3 · 16 questions · 60 minutes',q:[
Q('Investment $360,000, cash inflow $80,000 a year. Payback?',['3.5 years','4 years','4.5 years','5 years'],2),
Q('Investment $2,000, then $1,210 at the end of years 1 and 2. Rate 10%. NPV?',['$100','$420','$200','−$100'],0,'1,100 + 1,000 − 2,000.'),
Q('Payback ignores:',['the initial fixed investment','the time value of money','the yearly cash inflow','the length in years'],1),
Q('Which one is NOT a characteristic of a project?',['A clear objective','A beginning and an end','Daily repetition','Specific requirements'],2),
Q('A: 4. B: 6. C after A: 5. D after A and B: 3. Project duration?',['7','9','10','18'],1,'A–C lasts 9 and B–D lasts 9.'),
Q('In the same network, how many critical paths are there?',['0','1','2','3'],2,'A–C and B–D both last 9.'),
Q('ES = 7, EF = 12, LS = 10. The LF is:',['12','13','15','17'],2,'Slack 3: 12 + 3.'),
Q('An activity has a slack of 5 and starts 3 days late. The project is:',['on time','3 days late','5 days late','2 days early'],0),
Q('Critical variances 0.5, 1.5, 2. Non-critical: 7. Project σ?',['2','3.32','4','11'],0,'√4.'),
Q('μ = 50, σ = 4, deadline 56. Probability?',['86.64%','93.32%','97.72%','66.81%'],1,'z = 1.5.'),
Q('μ = 50, σ = 4. Which date gives 99%?',['54.0','56.6','59.3','62.0'],2,'50 + 2.33 × 4 = 59.32.'),
Q('Time must be met at any price. In the priority matrix, time is:',['accepted','enhanced','constrained','deleted'],2),
Q('Which one is a KPI?',['Book the room for two days','80% of students pass the quiz','Hire two trainers','Sign the contract'],1),
Q('MECE is a rule for:',['the NPV','the WBS','the z score','the critical path'],1),
Q('PERT assumes that activity times follow:',['a Normal distribution','a Beta distribution','a constant','a Poisson distribution'],1),
Q('In the Manhattan Project, General Groves chose to:',['freeze the design early','run options in parallel','respect the budget','wait for more theory'],1)]},
{name:'Mock final',desc:'Sessions 1 to 6 · 20 questions · 90 minutes',q:[
Q('Project X: NPV $4,000, payback 6 years. Project Y: NPV −$500, payback 2 years. With the NPV rule you choose:',['X','Y','both','neither'],0),
Q('A: 3. B after A: 6. C after A: 4. D after B and C: 2. Slack of C?',['0','2','4','6'],1),
Q('In the same project, the total duration is:',['9','11','13','15'],1),
Q('Which budget is usually higher?',['Top-down','Bottom-up','They are always equal','The one from the CEO'],1),
Q('The rent of the company’s head office is:',['a direct cost','a direct project overhead','a G&A overhead','a crash cost'],2),
Q('A fixed-price contract calls for estimates that are:',['top-down','bottom-up','verbal','postponed'],1),
Q('Likelihood 3, impact 5, detection 4. Risk value?',['12','20','60','75'],2),
Q('Risks are most likely:',['at the start','in the middle','at the end','after closure'],0),
Q('S = 0.02, U = 0.05, two suppliers. P(2)?',['0.02245','0.06900','0.02450','0.07000'],0,'0.02 + 0.98 × 0.0025.'),
Q('P(1) = 0.08, L = $200,000, C = $5,000. EMV with one supplier?',['$16,000','$21,000','$20,600','$205,000'],1,'5,000 + 16,000.'),
Q('Costs are EMV(1) = $21,000, EMV(2) = $14,500, EMV(3) = $17,000. How many suppliers?',['1','2','3','0'],1),
Q('Normal 8 days $4,000, crash 6 days $5,400. Crash cost per day?',['$700','$1,400','$900','$233'],0),
Q('Critical: P ($400/day), R ($250/day). Non-critical: Q ($100/day). Crash first:',['P','Q','R','P and Q'],2),
Q('Two separate critical paths. Cheapest cuts: $300 on one, $450 on the other. No shared activity. Saving one day costs:',['$300','$450','$750','$375'],2),
Q('Who tested the Note 7 batteries?',['An independent lab','Samsung itself','Apple','The US government'],1),
Q('The Second Avenue Subway shows the need for:',['a carbon budget','cost benchmarking','overlapping trials','secret planning'],1),
Q('For Pfizer, quality was:',['accepted','enhanced','constrained','ignored'],2),
Q('Paris 2024 compared its emissions with those of:',['Tokyo 2020 and Beijing 2008','London 2012 and Rio 2016','Athens 2004','the French average'],1),
Q('The triple bottom line is:',['time, cost, scope','people, planet, profit','red, yellow, green light','ES, EF, slack'],1),
Q('Releasing the team and paying the last bills belongs to:',['defining','planning','executing','closing'],3)]}]);
QX.projman={chapters:{},finals:FIN};
CH['projman-final']=function(){const pool=[];M.courses.find(c=>c.id==='projman').chapters.forEach(x=>{if(x.final)return;(CH[x.id]().qcmSeries||[]).forEach(s=>s.q.forEach(q=>pool.push({...q,src:x.label})))});FIN.forEach(s=>s.q.forEach(q=>pool.push(q)));return {id:'final-projman',onlyQuiz:true,flashcards:[],qcm:[],qcmSeries:FIN,mixPool:pool,mixName:'Random mock exam',mixDesc:'20 questions drawn from the '+pool.length+' questions of the course'}};

Object.assign(ESS,{
'projman-1':{idea:'A project is <b>temporary and unique</b>, held between <b>time, cost and scope</b>; it is chosen because it pays back quickly or, better, because its <b>NPV is positive</b>.',blocks:[
{t:'Project',k:'def',items:[['Definition','temporary endeavor, unique result'],['5 traits','objective, life span, several departments, novelty, requirements'],['Triple constraint','time · cost · scope / performance']]},
{t:'Four phases',k:'flow',items:['Defining','Planning','Executing','Closing']},
{t:'Selection',k:'tab',head:['Method','Formula','Choose'],rows:[['Payback','investment ÷ yearly inflow','shortest'],['NPV','−I₀ + Σ F / (1 + k)<sup>t</sup>','&gt; 0 and highest']]},
{t:'Limits of payback',k:'list',items:['Constant cash flows','No time value of money','No profitability']},
{t:'z score',k:'list',items:['z = (X − μ) / σ, then the table']},
{t:'Traps',k:'trap',items:['The investment is negative in the NPV','Two negative NPVs: choose neither','Round only the final answer (4 decimals before)']}]},
'projman-2':{idea:'Plan with a <b>charter</b> and a <b>WBS</b>, link the tasks, then find the <b>longest path</b>: it sets the project duration.',blocks:[
{t:'Overview',k:'def',items:[['SMART','specific, measurable, assignable, realistic, time-related'],['KPI','a result, not an activity'],['Milestone','one point in time'],['Scope creep','the scope keeps growing']]},
{t:'Priority matrix',k:'def',items:[['Constrain','fixed'],['Enhance','optimise'],['Accept','tolerable to miss']]},
{t:'CPM',k:'tab',head:['Pass','Rule'],rows:[['Forward','ES = max EF before · EF = ES + t'],['Backward','LF = min LS after · LS = LF − t'],['Slack','LS − ES = LF − EF']]},
{t:'Critical path',k:'list',items:['Longest path = shortest duration','Zero slack','START / END nodes if several starts or ends']},
{t:'Milwaukee Paper',k:'list',items:['A – C – E – G – H = 15 weeks','Slack: B 1, D 1, F 6']},
{t:'Traps',k:'trap',items:['Max forward, min backward','Slack is shared along a path']}]},
'projman-3':{idea:'When task times are uncertain, add the <b>variances of the critical path</b> and use the <b>normal distribution</b> to get the chance of meeting a deadline.',blocks:[
{t:'Tools',k:'def',items:[['Gantt','bars over time'],['CPM','one fixed time'],['PERT','three estimates, uncertain times']]},
{t:'PERT assumptions',k:'list',items:['Activity times: Beta','Project time: Normal','Independent activities']},
{t:'Probability',k:'flow',items:['Critical path: μ','Σ critical variances','√ = σ','z = (D − μ) / σ','Table']},
{t:'Due date',k:'list',items:['μ + z σ · 95%: 1.645 · 99%: 2.33']},
{t:'WBS',k:'list',items:['MECE: no overlap, nothing missing','Tasks start with a verb']},
{t:'Manhattan',k:'list',items:['Options in parallel, concurrency','Performance constrained, time enhanced, cost accepted']},
{t:'Traps',k:'trap',items:['Only critical variances','Never add standard deviations','“After” the date: 1 − P']}]},
'projman-4':{idea:'Combine <b>top-down and bottom-up</b> estimates for the budget, and look for risks <b>early</b>, when they are likely but cheap to fix.',blocks:[
{t:'Costs',k:'def',items:[['Direct','a work package'],['Project overhead','the project (manager, team space)'],['G&A','the whole company']]},
{t:'Estimates',k:'tab',head:['Top-down','Bottom-up'],rows:[['managers','people doing the tasks'],['uncertain, strategic, small','fixed price, details wanted'],['usually smaller','risk of padding']]},
{t:'Preferred approach',k:'flow',items:['Top-down','WBS','Bottom-up','Budget','Reconcile']},
{t:'Risk',k:'def',items:[['Risk','uncertain event, + or − effect'],['Anticipation','before'],['Contingency','if it happens']]},
{t:'Assessment',k:'list',items:['FMEA = impact × probability × detection','Matrix: red, then yellow; green ignored','Scores from 1 to 5']},
{t:'Traps',k:'trap',items:['Detection 5 = hard to detect','An objective is not a risk','Project manager’s salary = overhead']}]},
'projman-5':{idea:'More suppliers protect against <b>unique events</b> but not against a <b>super-event</b>: compare the <b>expected cost</b> of each option.',blocks:[
{t:'Symbols',k:'def',items:[['S','super-event: all suppliers'],['U','unique event: one supplier'],['L','loss if all fail'],['C','cost per supplier']]},
{t:'Formulas',k:'list',items:['P(n) = S + (1 − S) U<sup>n</sup>','EMV = [1 − P] nC + P (L + nC)','Check: EMV = nC + P × L']},
{t:'Shanghai',k:'tab',head:['n','P(n)','EMV'],rows:[['1','0.044800','$458,000'],['2','0.006592','$85,920'],['3','0.005064','<b>$80,640</b>']]},
{t:'Second Avenue Subway',k:'list',items:['$1.6 bn per km','Regulation, politics, labour, stations','Benchmark, contingency funds']},
{t:'Galaxy Note 7',k:'list',items:['Rushed to beat the iPhone 7','Self-testing: conflict of interest','Root cause not found: second recall']},
{t:'Traps',k:'trap',items:['EMV is a cost: take the lowest','Keep 6 decimals for probabilities','P(n) never goes below S']}]},
'projman-6':{idea:'To finish earlier, crash the <b>cheapest critical</b> activity, one period at a time; then make the project <b>sustainable</b> and <b>close</b> it properly.',blocks:[
{t:'Crashing',k:'list',items:['Crash cost per period = (crash cost − normal cost) / (normal time − crash time)','Several critical paths: shorten all']},
{t:'Loop',k:'flow',items:['Costs','Critical path','Cheapest cut','Update']},
{t:'Milwaukee in 13 weeks',k:'list',items:['A: $750 → 14 weeks, two critical paths','G (shared): $1,500 → 13 weeks','Total $2,250']},
{t:'Pfizer',k:'list',items:['Parallel candidates, combined phases','Production before results','Quality constrained, time enhanced, cost accepted']},
{t:'Sustainability',k:'def',items:[['Triple bottom line','people, planet, profit'],['Paris 2024','−50% emissions, 95% existing or temporary']]},
{t:'Closure',k:'list',items:['Normal, premature, perpetual, failed, changed priority','Acceptance, resources, team, accounts, delivery, report']},
{t:'Traps',k:'trap',items:['Do not crash a non-critical activity','Triple constraint ≠ triple bottom line']}]},
'projman-ex':{idea:'Midterm <b>30%</b> (Sessions 1–3), final <b>70%</b> (Sessions 1–6): recognise the type of question, apply the formula, answer in a sentence.',blocks:[
{t:'Choose the method',k:'tab',head:['Clue','Tool'],rows:[['rate + yearly cash flows','NPV'],['predecessors','CPM'],['variances + deadline','z score'],['super-event, suppliers','EMV'],['normal / crash','crash cost'],['likelihood, impact, detection','FMEA']]},
{t:'Formulas',k:'list',items:['NPV = −I₀ + Σ F / (1 + k)<sup>t</sup>','Slack = LS − ES','z = (D − μ) / σ · D = μ + zσ','P(n) = S + (1 − S) U<sup>n</sup> · EMV = nC + P L','Crash = Δcost / Δtime']},
{t:'Useful z',k:'def',items:[['60%','0.25'],['95%','1.645'],['99%','2.33']]},
{t:'Cases',k:'def',items:[['Manhattan','uncertainty, parallel options'],['Second Avenue','costs, benchmarking'],['Note 7','independent testing, root cause'],['Pfizer','acceleration'],['Paris 2024','sustainability']]},
{t:'Traps',k:'trap',items:['Investment negative','Critical variances only','Lowest EMV when it is a cost','Crash one period at a time']}]}
});
}
