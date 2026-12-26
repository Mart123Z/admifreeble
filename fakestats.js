/* Robust and Fake Statistics in Business (cours fakestats, 3525) : fabriques des chapitres, fiches « l’essentiel », QCM blancs et outils.
   Sources : MyCourses (séances 1 et 2, jeux de données, documents de révision, sujet d’exemple). Résultats recalculés.
   Chapitres déclarés dans index.html (« Semestre 2 »). À charger après quantfin.js (mêmes aides d’écriture et mêmes styles qf-). */
(function(){
const A=window.FKS={},LOG=A.log=[];
const {K,T,F,fr,n,g,m,SER}=QMF;
const Q=(q,o,a,e,v)=>{if(v!==undefined)LOG.push([q,o[a],v]);return {q,o,a,e:e||''}};
const TRAP=(t,b)=>'<div class="box piege"><b class="t">'+t+'</b>'+b+'</div>',KEEP=(t,b)=>'<div class="box retenir"><b class="t">'+t+'</b>'+b+'</div>',PLUS=(t,b)=>'<div class="box plus"><b class="t">'+t+'</b>'+b+'</div>',EX=(t,b)=>'<div class="box ex"><b class="t">'+t+'</b>'+b+'</div>';
A.MK=(id,label,title,f)=>{CH[id]=function(){window.__SC=undefined;window.__TRI=undefined;const F=f();F.ess=ESS[id]||null;F.essMeta={course:'Fake Statistics',label,title};F.nb=NB[id]||null;F.qcmSeries=SER(F.S);F.qcm=F.S[F.S.length-1].q;F.mixName='Random mix';const k=F.S.reduce((t,s)=>t+s.q.length,0);if(k<=20)F.mixDesc='The '+k+' questions in a random order';return F}};
const css=document.createElement('style');css.textContent='[data-course="fakestats"] .two{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,270px),1fr));gap:12px}[data-course="fakestats"] .two .qf-g svg{min-width:0}';document.head.append(css);
/* ---------- Calculs ---------- */
const S=A.S={};
S.mean=a=>m.sum(a)/a.length;
S.q=(a,p)=>{const s=[...a].sort((x,y)=>x-y),k=(s.length-1)*p,f=Math.floor(k);return s[f]+(k-f)*((s[f+1]??s[f])-s[f])};
S.sd=(a,pop)=>{const e=S.mean(a);return Math.sqrt(m.sum(a.map(x=>(x-e)**2))/(a.length-(pop?0:1)))};
S.box=a=>{const q1=S.q(a,.25),q2=S.q(a,.5),q3=S.q(a,.75),i=q3-q1,lo=q1-1.5*i,hi=q3+1.5*i,l3=q1-3*i,h3=q3+3*i,ins=a.filter(x=>x>=lo&&x<=hi);return {q1,q2,q3,i,lo,hi,l3,h3,wl:Math.min(...ins),wh:Math.max(...ins),out:a.filter(x=>x<lo||x>hi).sort((x,y)=>x-y),ext:a.filter(x=>x<l3||x>h3)}};
S.geo=r=>r.reduce((p,x)=>p*(1+x),1)**(1/r.length)-1;
const pc=(x,d=2)=>n(x*100,d)+'%';
/* ---------- Données du cours ---------- */
const D=A.D={
cap:[200135,195420,200562,21025,325000,21541,23212,2152,8565,2152,20182,256231,25410,2896,7851,9624,46251,69845,25698,45812,58623,75454,54545,96253,9562,95421,2120,5452,56568,89561,74855,95462,259641,25648,36541,56945,25698,54516,59456,25642,55658,59874,126987,265894,45687,212036,183654],
A:[14.33,20.76137,21.953259,19.812725,26.797491,27.842644,24.387865,31.88653,33.520191,52.09951,45.026047],
B:[51.08,66.802635,58.533207,44.092007,55.238335,55.390594,44.466568,48.762585,32.78249,57.371284,90.231705],
x:[-100,-50,0,50,100,150],p:[.55,.35,.05,.02,.02,.01]};
D.rA=D.A.slice(1).map((v,i)=>v/D.A[i]-1);D.rB=D.B.slice(1).map((v,i)=>v/D.B[i]-1);
/* ---------- Dessins ---------- */
const svg=(w,h,b,al,mx)=>'<div class="qf-g"><svg viewBox="0 0 '+w+' '+h+'" style="max-width:'+(mx||w)+'px" role="img" aria-label="'+al+'">'+b+'</svg></div>';
const tx=(x,y,s,c,o)=>'<text x="'+x+'" y="'+y+'"'+(c?' class="'+c+'"':'')+(o||'')+'>'+s+'</text>';
/* barres sur un axe qui va de lo à hi (l’axe peut être tronqué) */
const BARS=A.BARS=(xs,ys,lo,hi,al,o={})=>{const w=o.w||360,h=220,st=(w-64)/xs.length,bw=Math.min(o.full?st:64,st*(o.full?1:.6)),Y=v=>176-Math.max(0,Math.min(1,(v-lo)/(hi-lo)))*140,f=o.f||(v=>g(v,2));let b='<path class="ax" d="M50 26V176H'+(w-10)+'"/>'+[lo,(lo+hi)/2,hi].map(v=>tx(42,Y(v)+4,f(v),'s',' style="text-anchor:end"')).join('');xs.forEach((x,i)=>{const X=54+st*i+st/2;b+='<rect class="b'+(o.h&&o.h(i)?' h':'')+'" x="'+(X-bw/2).toFixed(1)+'" y="'+Y(ys[i]).toFixed(1)+'" width="'+bw.toFixed(1)+'" height="'+(176-Y(ys[i])).toFixed(1)+'"/>'+tx(X,194,x,o.full?'s':'')+(o.nl?'':tx(X,Y(ys[i])-6,f(ys[i]),'s'))});return svg(w,h,b+(o.t?tx(w/2,14,o.t,'n'):'')+(o.x?tx(w/2,212,o.x,'s'):''),al)};
/* courbes : L = [[nom, valeurs, tirets]] */
const LINES=A.LINES=(xs,L,lo,hi,al,o={})=>{const w=o.w||560,h=250,X=i=>54+i*(w-156)/(xs.length-1),Y=v=>206-(v-lo)/(hi-lo)*180;let b='<path class="ax" d="M50 18V206H'+(w-98)+'"/>'+[lo,(lo+hi)/2,hi].map(v=>tx(42,Y(v)+4,g(v,hi>=100?0:2),'s',' style="text-anchor:end"')).join('')+xs.map((x,i)=>tx(X(i),224,x,'s')).join('');L.forEach(l=>{b+='<path class="c" '+(l[2]?'stroke-dasharray="6 5" style="stroke:var(--muted)" ':'')+'d="'+l[1].map((v,i)=>(i?'L':'M')+X(i).toFixed(1)+' '+Y(v).toFixed(1)).join('')+'"/>'+tx(X(xs.length-1)+8,Y(l[1].at(-1))+4,l[0],'n',' style="text-anchor:start"')});return svg(w,h,b+(o.x?tx(w/2-20,244,o.x,'s'):''),al)};
/* boxplot : rond = outlier, étoile = extrême, croix = moyenne */
const BOXP=A.BOXP=(a,al,f)=>{const B=S.box(a),e=S.mean(a),mn=Math.min(...a),mx=Math.max(...a),w=560,X=v=>30+(v-mn)/((mx-mn)||1)*(w-60);f=f||(v=>g(v,2));const L=[[mn],[B.q2],[mx]].map(v=>tx(X(v[0]),118,f(v[0]),'s',v[0]===mn?' style="text-anchor:start"':v[0]===mx?' style="text-anchor:end"':'')).join('');
 return svg(w,126,'<path class="ax" d="M'+X(B.wl)+' 56H'+X(B.q1)+'M'+X(B.q3)+' 56H'+X(B.wh)+'M'+X(B.wl)+' 44V68M'+X(B.wh)+' 44V68"/><rect class="b" x="'+X(B.q1)+'" y="30" width="'+Math.max(1,X(B.q3)-X(B.q1))+'" height="52"/><path class="c" d="M'+X(B.q2)+' 30V82"/><path class="ax" d="M'+(X(e)-5)+' 51l10 10m0 -10l-10 10"/>'+B.out.map(v=>B.ext.includes(v)?tx(X(v),64,'★','e'):'<circle class="d" cx="'+X(v)+'" cy="56" r="4.5"/>').join('')+tx(X(B.q1),22,'Q1','s')+tx(X(B.q3),22,'Q3','s')+L,al)};
const HIST=(c,lo,hi,al,o={})=>BARS(c.map((_,i)=>i%Math.ceil(c.length/5)?'':g(lo+(hi-lo)*(i+.5)/c.length,Math.abs(hi-lo)>20?0:2)),c,0,Math.max(...c)*1.05||1,al,{full:1,w:480,nl:c.length>10,...o});
/* ---------- Outils ---------- */
const ld=(k,d)=>{try{return JSON.parse(localStorage.getItem('fs-'+k)||'null')||d}catch(e){return d}},sv=(k,v)=>{try{localStorage.setItem('fs-'+k,JSON.stringify(v))}catch(e){}};
const esc=s=>String(s??'').replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;');
const ex=s=>{s=String(s).trim().replace(/\s/g,'').replace(/−/g,'-').replace(/%$/,'');const q=s.match(/^(-?[\d.]+)\/([\d.]+)$/);return q?q[1]/q[2]:s===''?NaN:Number(s)};
const TOOL=(id,label,intro,P,fields,calc,btn)=>({id,label,render(p){let st=ld(id,P[0][1]);p.innerHTML='<div class="qf-t"><div class="box plus"><b class="t">How it works</b>'+intro+'</div><div class="pick">'+P.map((x,i)=>'<button class="btn" type="button" data-x="'+i+'">'+x[0]+'</button>').join('')+'</div><div class="fg">'+fields.map(f=>'<label'+(f[3]?' class="wide"':'')+'>'+f[1]+(f[2]?'<select data-k="'+f[0]+'">'+f[2].map(o=>'<option value="'+o[0]+'">'+o[1]+'</option>').join('')+'</select>':'<input data-k="'+f[0]+'" type="text" autocomplete="off">')+'</label>').join('')+'</div>'+(btn?'<div class="pick"><button class="btn" type="button" data-go>'+btn+'</button></div>':'')+'<div class="res" aria-live="polite"></div></div>';
 const I=[...p.querySelectorAll('[data-k]')],R=p.querySelector('.res');const go=()=>{sv(id,st);let h;try{h=calc(st)}catch(e){h='<p class="err">'+esc(e.message||'Check the values.')+'</p>'}R.innerHTML=h},fill=()=>I.forEach(i=>{i.value=st[i.dataset.k]??'';if(i.tagName==='SELECT'&&i.selectedIndex<0)i.selectedIndex=0});
 I.forEach(i=>i.oninput=()=>{st={...st,[i.dataset.k]:i.value};go()});p.querySelector('.pick').onclick=e=>{const b=e.target.closest('[data-x]');if(b){st={...P[+b.dataset.x][1]};fill();go()}};const b=p.querySelector('[data-go]');if(b)b.onclick=go;fill();go()}});
const list=(s,k=1)=>{const l=String(s).split(/[;,\s]+/).filter(Boolean).map(ex);if(l.length<k||l.some(v=>!isFinite(v)))throw Error('Write at least '+k+' numbers separated by spaces, with a point for decimals.');return l},num=(v,t,c)=>{const x=ex(v);if(!isFinite(x)||(c&&!c(x)))throw Error('Check “'+t+'”.');return x},out=h=>'<div class="out">'+h+'</div>';
A.AXIS=()=>TOOL('axis','Truncated axis lab','The same numbers are drawn twice: on an axis that starts at zero, then on the axis you choose. Compare the <b>real ratio</b> with the <b>visual ratio</b>.',[['Strike rates',{l:'Year1 Year2',v:'19.84 22.5',lo:'18',hi:'23'}],['Nearly equal sales',{l:'Q1 Q2 Q3 Q4',v:'101 102 103 105',lo:'100',hi:'106'}],['Flattened change',{l:'2010 2015 2020',v:'2 2.5 3',lo:'0',hi:'20'}],['Honest axis',{l:'North South',v:'40 55',lo:'0',hi:'60'}]],[['l','Labels'],['v','Values'],['lo','Axis starts at'],['hi','Axis ends at']],s=>{const v=list(s.v,2),l=String(s.l).split(/[;,\s]+/).filter(Boolean),lo=num(s.lo,'Axis starts at'),hi=num(s.hi,'Axis ends at',x=>x>lo),a=Math.min(...v),b=Math.max(...v);if(v.length>10)throw Error('Ten bars at most.');if(a<0)throw Error('Use positive values.');if(l.length!==v.length)throw Error('Write one label for each value.');const L=l.map(esc),r=a>0?b/a:NaN,vr=a>lo?(b-lo)/(a-lo):NaN;
 return '<div class="two">'+BARS(L,v,0,b*1.1,'Bar chart starting at zero',{t:'Axis from 0'})+BARS(L,v,lo,hi,'Bar chart on the chosen axis',{t:'Axis from '+g(lo)})+'</div>'+out('Real ratio, largest ÷ smallest: <b>'+(r?g(r,2):'undefined')+'</b><br>Visual ratio, height ÷ height: '+(vr?'('+g(b)+' − '+g(lo)+') ÷ ('+g(a)+' − '+g(lo)+') = <b>'+g(vr,2)+'</b>':'<b>infinite</b>, the smallest bar disappears')+'<br>'+(lo>0?'The axis does not start at zero, so the difference is <b>exaggerated</b>.':hi>b*2.5?'The scale is much too large, so the changes look <b>flat</b>.':'The bars show the real proportions.'))});
A.AVG=()=>TOOL('avg','Mean, median and boxplot','Type a list of values. Quartiles use the Excel function <code>QUARTILE.INC</code>. On the boxplot, the cross is the mean, a dot is an outlier and a star is an extreme value.',[['Bank: capital',{v:D.cap.join(' ')}],['Fund B: prices',{v:D.B.map(x=>n(x,2)).join(' ')}],['A typing error',{v:'2 3 1 4 3 2 3 20 4 3'}],['Salaries',{v:'1800 1900 2000 2100 2200 2300 15000'}]],[['v','Values',0,1]],s=>{const v=list(s.v,4),B=S.box(v),i=v.filter(x=>!B.out.includes(x)),e=S.mean(v);
 return BOXP(v,'Boxplot')+T(['n','Mean','Median','Q1','Q3','IQR','Sample SD'],[[v.length,'<b>'+g(e)+'</b>','<b>'+g(B.q2)+'</b>',g(B.q1),g(B.q3),g(B.i),g(S.sd(v))]])+out('Lower limit: Q1 − 1.5 × IQR = '+g(B.lo)+' · Upper limit: Q3 + 1.5 × IQR = <b>'+g(B.hi)+'</b><br>Outliers: <b>'+(B.out.length?B.out.map(x=>g(x)+(B.ext.includes(x)?' ★':'')).join(' · '):'none')+'</b>'+(B.out.length?'<br>Without them, the mean goes from '+g(e)+' to '+g(S.mean(i))+' and the median from '+g(B.q2)+' to '+g(S.q(i,.5))+'.':''))});
A.RET=()=>TOOL('ret','Return calculator','Type the yearly returns in %. The arithmetic mean ignores compounding; the geometric mean gives the real average growth.',[['Example of the slides',{r:'5 10 20 -50 20',c:'1000'}],['Fund A',{r:D.rA.map(x=>(x*100).toFixed(2)).join(' '),c:'1000'}],['Fund B',{r:D.rB.map(x=>(x*100).toFixed(2)).join(' '),c:'1000'}],['+50% then −50%',{r:'50 -50',c:'100'}],['Four quarters of sales',{r:'2 -5 -3 10',c:'100'}]],[['c','Starting amount'],['r','Returns in %',0,1]],s=>{const r=list(s.r,1).map(x=>x/100),c=num(s.c,'Starting amount',x=>x>0);if(r.length>40)throw Error('Forty returns at most.');if(r.some(x=>x<-1))throw Error('A return cannot be below −100%.');const V=[c];r.forEach(x=>V.push(V.at(-1)*(1+x)));const a=S.mean(r),e=S.geo(r),H=r.map((_,i)=>c*(1+a)**(i+1));
 return LINES(V.map((_,i)=>V.length>14&&i%5?'':i),[['Real',V],['Arithmetic',[c,...H],1]],0,Math.max(...V,...H)*1.08,'Real value and value predicted by the arithmetic mean',{x:'period'})+out('Arithmetic mean = <b>'+pc(a)+'</b> → would predict '+n(c*(1+a)**r.length)+'<br>Geometric mean = ('+r.map(x=>g(1+x)).join(' × ')+')<sup>1/'+r.length+'</sup> − 1 = <b>'+pc(e)+'</b><br>Real final amount = <b>'+n(V.at(-1))+'</b> · total return '+pc(V.at(-1)/c-1))});
const rat=(s,t)=>{const q=String(s).replace(/\s/g,'').match(/^(\d+)\/(\d+)$/);if(!q||+q[2]===0||+q[1]>+q[2])throw Error('Check “'+t+'”: write successes/total, for example 81/87.');return [+q[1],+q[2]]};
A.SIMP=()=>TOOL('simp','Simpson calculator','Two options, A and B, compared inside two groups, then overall. Write each cell as <b>successes/total</b>.',[['Kidney stones',{g1:'Small stones',g2:'Large stones',a1:'81/87',b1:'234/270',a2:'192/263',b2:'55/80'}],['No paradox',{g1:'Small stones',g2:'Large stones',a1:'93/100',b1:'87/100',a2:'73/100',b2:'69/100'}],['Two sales teams',{g1:'Easy clients',g2:'Hard clients',a1:'18/20',b1:'64/80',a2:'24/80',b2:'4/20'}]],[['g1','Group 1'],['g2','Group 2'],['a1','A in group 1'],['b1','B in group 1'],['a2','A in group 2'],['b2','B in group 2']],s=>{const G=[esc(s.g1)||'Group 1',esc(s.g2)||'Group 2'],a=[rat(s.a1,'A in group 1'),rat(s.a2,'A in group 2')],b=[rat(s.b1,'B in group 1'),rat(s.b2,'B in group 2')],t=z=>[z[0][0]+z[1][0],z[0][1]+z[1][1]],r=z=>z[0]/z[1],c=z=>z[0]+'/'+z[1]+' = <b>'+pc(r(z),1)+'</b>',w=(x,y)=>r(x)>r(y)?'A':r(x)<r(y)?'B':'equal',W=[w(a[0],b[0]),w(a[1],b[1])],W3=w(t(a),t(b)),P=W[0]===W[1]&&W[0]!=='equal'&&W3!=='equal'&&W3!==W[0];
 return T(['','A','B','Better'],[[G[0],c(a[0]),c(b[0]),W[0]],[G[1],c(a[1]),c(b[1]),W[1]],['<b>All</b>',c(t(a)),c(t(b)),'<b>'+W3+'</b>']])+out((P?'<b>Simpson’s paradox</b>: '+W[0]+' is better in both groups, but '+W3+' looks better overall.':'<b>No reversal</b> with these numbers.')+'<br>Weights: '+pc(a[0][1]/t(a)[1],0)+' of A is in “'+G[0]+'”, against '+pc(b[0][1]/t(b)[1],0)+' of B.')});
A.CLT=()=>TOOL('clt','Sampling simulator','The computer draws 6,000 random samples of size n and calculates the mean of each one. The histogram shows the <b>sampling distribution of the mean</b>.',[['Risky returns, n = 10',{x:D.x.join(' '),p:D.p.join(' '),n:'10'}],['Returns, n = 100',{x:D.x.join(' '),p:D.p.join(' '),n:'100'}],['Defaults, n = 80',{x:'0 1 2 3',p:'0.68 0.12 0.15 0.05',n:'80'}],['A die, n = 2',{x:'1 2 3 4 5 6',p:'1/6 1/6 1/6 1/6 1/6 1/6',n:'2'}]],[['n','Sample size n'],['x','Values',0,1],['p','Probabilities',0,1]],s=>{const x=list(s.x,2),p=list(s.p,2),N=num(s.n,'Sample size n',v=>v>=1&&v<=500&&v%1===0);if(x.length!==p.length)throw Error('There must be as many probabilities as values.');if(p.some(v=>v<0)||Math.abs(m.sum(p)-1)>.002)throw Error('The probabilities must be positive and add up to 1.');const e=m.E(x,p),sd=m.S(x,p),se=sd/Math.sqrt(N),R=[];if(!sd)throw Error('The variable must have at least two possible values.');for(let k=0;k<6000;k++){let t=0;for(let i=0;i<N;i++){let u=Math.random(),j=0;while(j<x.length-1&&u>=p[j])u-=p[j++];t+=x[j]}R.push(t/N)}const o=[...x].sort((a,b)=>a-b),d=Math.min(...o.slice(1).map((v,i)=>v-o[i]).filter(v=>v>0))/N,L=Math.max(o[0],e-4*se),H=Math.min(o.at(-1),e+4*se),W=d*Math.max(1,Math.ceil((H-L)/d/17)),lo=o[0]+d*Math.floor((L-o[0])/d+1e-9)-d/2,k=Math.floor((H-lo)/W+1e-9)+1,hi=lo+k*W,c=Array(k).fill(0);R.forEach(v=>{const i=Math.floor((v-lo)/W);if(i>=0&&i<k)c[i]+=100/6000});const sm=S.mean(R),ss=S.sd(R),sk=m.sum(x.map((v,i)=>(v-e)**3*p[i]))/sd**3;
 return '<div class="two">'+BARS(x.map(v=>g(v,2)),p.map(v=>v*100),0,Math.max(...p)*105,'Population',{t:'Population (% of values)',f:v=>g(v,1)})+HIST(c,lo,hi,'Sampling distribution',{w:360,t:'6,000 sample means (%)',f:v=>g(v,1),x:'from '+g(lo,2)+' to '+g(hi,2),nl:1})+'</div>'+T(['','Theory','6,000 samples'],[['Mean of the sample means','μ = <b>'+g(e)+'</b>',g(sm)],['Standard error','σ/√n = '+g(sd)+'/√'+N+' = <b>'+g(se)+'</b>',g(ss)],['Skewness','population '+g(sk,2)+' → means '+g(sk/Math.sqrt(N),2),g(S.mean(R.map(v=>((v-sm)/ss)**3)),2)]])},'Draw new samples');
const Z={90:1.645,95:1.96,99:2.576};
A.MOE=()=>TOOL('moe','Margin of error','For a <b>percentage</b> found in a large simple random sample. It also gives the sample size needed for a target margin.',[['Poll of 1,000 people',{p:'50',n:'1000',c:'95',t:'3'}],['Bank: 47 clients, 34% default',{p:'34',n:'47',c:'95',t:'5'}],['Stricter: 99%',{p:'50',n:'1000',c:'99',t:'3'}]],[['p','Percentage found'],['n','Sample size'],['c','Confidence level',[['90','90%'],['95','95%'],['99','99%']]],['t','Target margin (points)']],s=>{const p=num(s.p,'Percentage found',v=>v>=0&&v<=100)/100,N=num(s.n,'Sample size',v=>v>=1&&v%1===0),z=Z[s.c]||1.96,t=num(s.t,'Target margin',v=>v>0&&v<=50)/100,e=z*Math.sqrt(p*(1-p)/N);return out('Margin = '+z+' × √('+g(p)+' × '+g(1-p)+' ÷ '+n(N,0)+') = <b>± '+n(e*100,1)+' points</b><br>Interval: from '+pc(Math.max(0,p-e),1)+' to '+pc(Math.min(1,p+e),1)+'<br>For ± '+g(t*100,2)+' points: n = '+z+'² × p(1 − p) ÷ '+g(t)+'² = <b>'+n(Math.ceil(z*z*p*(1-p)/t/t-1e-9),0)+'</b>'+(N*p<5||N*(1-p)<5?'<br>Few cases in one of the two categories: this formula is not reliable here.':''))+KEEP('What it does not measure','The margin of error covers <b>chance only</b>. A biased sample can have a tiny margin and a very wrong answer.')});

/* ================= Chapter 1 ================= */
A.MK('fakestats-1','Chapter 1','Misleading graphs',()=>({id:'fks1',
sections:[
{id:'why',title:'Why statistics matter in business',html:`
<p>Companies, banks and governments decide with numbers. This is why you must know how to produce good statistics, and how to recognise bad ones.</p>
${T(['Use','Question answered','Example'],[['<mark class="k">Descriptive statistics</mark>','What does the data look like?','mean number of customers a day, share of bank clients who default, average income, GDP'],['<mark class="k">Data visualisation</mark>','Is there a trend?','new clients and sales both peak in the last quarter: hire and stock in advance'],['<mark class="k">Regression</mark>','How are variables linked?','one more dollar of online ads is linked to more revenue than one more dollar of TV ads'],['<mark class="k">Cluster analysis</mark>','Which groups of consumers are similar?','households grouped by income, size, job and distance from the city'],['<mark class="k">Forecasting</mark>','What comes next?','expected sales, then the number of people to hire']])}
<div class="def">A <b>fake</b> or <b>misleading statistic</b> gives a wrong idea of reality. The numbers can be false, but very often they are <mark class="k">true and badly presented</mark>.</div>
${T(['Where it goes wrong','Chapter'],[['The <b>graph</b>','this chapter'],['The <b>calculation</b>','<a href="#fakestats-2">Chapter 2</a>'],['The <b>interpretation</b>','<a href="#fakestats-3">Chapter 3</a>'],['The <b>sample</b>','<a href="#fakestats-4">Chapters 4</a> and <a href="#fakestats-5">5</a>']])}`},
{id:'fam',title:'The three families of misleading graphs',html:`
${T(['Family','What is wrong','How it shows'],[['<mark class="k">1. Accurate but misleading</mark>','the drawing is correct, the message is not','irrelevant correlation · important variables ignored · missing information · cherry picking · no labels'],['<mark class="k">2. Distorted scale</mark>','the axis changes the impression','does not start at zero · enlarged · much too small · no scale or no unit'],['<mark class="k">3. Not accurately drawn</mark>','the drawing does not match the numbers','pieces too large or too small (3-D, pictures) · percentages that do not add up to 100 · wrong ratios · axis upside down · uneven steps']])}
<p><b>Cherry picking</b> means showing only the data, the period or the group that supports your message.</p>
${KEEP('Three questions, in this order','1. Does the drawing match the numbers? 2. What does the axis do? 3. What is missing?')}`},
{id:'axis',title:'The truncated axis',html:`
<p>A baseball player has a strike rate of <b>19.84%</b> one year and <b>22.5%</b> the next. On a graph whose axis starts at <b>18</b>, the second bar looks more than twice as tall.</p>
<div class="two">${BARS(['Year 1','Year 2'],[19.84,22.5],0,25,'Strike rates on an axis from 0',{t:'Axis from 0'})}${BARS(['Year 1','Year 2'],[19.84,22.5],18,23,'Strike rates on an axis from 18',{t:'Axis from 18'})}</div>
${F('visual ratio = '+fr('b − start of the axis','a − start of the axis'))}
${T(['','Calculation','Ratio'],[['Reality','22.5 ÷ 19.84','<b>'+g(22.5/19.84,2)+'</b>'],['On the graph','(22.5 − 18) ÷ (19.84 − 18) = 4.5 ÷ 1.84','<b>'+g(4.5/1.84,2)+'</b>']])}
<p>The real increase is 13.4%. The graph suggests +145%.</p>
${TRAP('The opposite trick','A scale that is <b>much too large</b> hides a change. Sugar costs about $2.5 in Canada: on an axis from 0 to 10, its variations look flat.')}
${PLUS('Nuance: bars and lines','A <b>bar chart</b> must start at zero, because we compare heights. A <b>line chart</b> may start higher, because we read the slope; the axis must then be clearly labelled.')}`},
{id:'chart',title:'The wrong chart',html:`
${T(['You want to show','Good chart','Avoid'],[['parts of a whole','pie chart with <b>few</b> categories, stacked bars','a pie with 12 TV categories: nobody can compare the slices'],['a comparison between groups','bar chart','a pie, or 3-D bars that hide each other'],['a change over time','line chart','a bar chart with uneven dates'],['the distribution of a quantity','histogram, boxplot','only the mean'],['the link between two quantities','scatter plot','two curves on two different axes']])}
<p>A pie chart shows shares of <b>one total</b>. If several answers are possible and the sum is more than 100%, a pie chart is wrong: use bars.</p>`},
{id:'pic',title:'3-D charts and pictures',html:`
<p>In a <b>3-D</b> pie or bar chart, the pieces in front look larger. The third dimension gives no information: remove it.</p>
<p>With <b>pictures</b>, the problem is the area. One chart compares two restaurant chains with their logos: McDonald’s <b>$41 billion</b>, Burger King <b>$11.3 billion</b>.</p>
${T(['','Calculation','Times larger'],[['Sales','41 ÷ 11.3','<b>'+g(41/11.3,1)+'</b>'],['Height of the logo','the same ratio','3.6'],['<b>Area</b> of the logo','3.6 × 3.6','<b>about 13</b>']])}
${KEEP('Rule','If the height <b>and</b> the width are multiplied by k, the area is multiplied by <b>k²</b>. The eye sees the area.')}`},
{id:'miss',title:'What is missing',html:`
<ul><li><b>No labels.</b> A chart with GROUP 1 to GROUP 4 and no title, unit or source says nothing.</li>
<li><b>Counts instead of rates.</b> A map with the <b>number</b> of cases mostly shows where many people live. Use a rate, for example <mark class="k">cases per 10,000 inhabitants</mark>.</li>
<li><b>No sample size and no source.</b> “80% of users” can mean 4 people out of 5.</li>
<li><b>A period chosen on purpose.</b> A graph that starts in a very bad year always shows growth.</li></ul>
${EX('Count or rate?','Region A: 500 cases, 5,000,000 inhabitants. Region B: 200 cases, 400,000 inhabitants.<br>A: 500 ÷ 5,000,000 × 10,000 = <b>1</b> per 10,000 · B: 200 ÷ 400,000 × 10,000 = <b>5</b> per 10,000. B has fewer cases and a risk five times higher.')}`},
{id:'read',title:'Read a news headline with the same questions',html:`
<p>“<b>90% of Canadians have fallen for fake news.</b>” The headline comes from an online survey of 25,229 internet users in several countries. Look at the answers:</p>
${T(['How often have you believed a fake story?','Share'],[['Never','10%'],['Seldom','52%'],['Sometimes','33%'],['Frequently','5%']])}
<p>90% is true only if “seldom” counts as “has fallen for”. Another headline, “62% never or seldom believe fake news”, uses the <b>same data</b>. Two more limits: people <b>judge themselves</b>, and only <b>internet users</b> could answer (<a href="#fakestats-5">Chapter 5</a>).</p>`},
{id:'good',title:'A good graph',html:`
<ol class="steps"><li><b>Right chart</b><small>for the type of data</small></li><li><b>Zero</b><small>for bars, and even steps</small></li><li><b>Words</b><small>title, axes, units, legend</small></li><li><b>Context</b><small>source, date, sample size</small></li><li><b>Simple</b><small>no 3-D, no useless picture</small></li></ol>
<p>An example of a good graph in the course is “Room for growth”: 100% stacked bars, one per country, with the percentages written inside. The total is always 100%, so the comparison is fair.</p>`}],
diagrams:`
<div class="dg"><h3>Check a graph in three steps</h3><p class="hint">One step per family.</p><ol class="steps"><li><b>Drawing</b><small>sizes, sum of 100%, 3-D</small></li><li><b>Axis</b><small>zero, steps, unit</small></li><li><b>Message</b><small>what is missing or chosen?</small></li></ol></div>
<div class="dg"><h3>Same numbers, two impressions</h3><p class="hint">Values: 101, 102, 103, 105.</p><div class="two">${BARS(['Q1','Q2','Q3','Q4'],[101,102,103,105],0,110,'Axis from zero',{t:'“Sales are stable”',f:v=>g(v,1)})}${BARS(['Q1','Q2','Q3','Q4'],[101,102,103,105],100,106,'Axis from 100',{t:'“Sales explode”',f:v=>g(v,1)})}</div></div>
<div class="dg"><h3>Pictures cheat with the area</h3><p class="hint">Height × 2 and width × 2.</p>${svg(360,150,'<rect class="b" x="60" y="80" width="50" height="50"/><rect class="b h" x="180" y="30" width="100" height="100"/>'+tx(85,146,'value 1, area 1','s')+tx(230,146,'value 2, area 4','s'),'A square twice as high has an area four times larger')}</div>`,
extraTabs:[FKS.AXIS(),
TRI([{title:'Which family?',cats:['Accurate but misleading','Distorted scale','Not accurately drawn'],items:[{t:'The axis starts at 18',c:1},{t:'The slices add up to 112%',c:2},{t:'Only the best three months are shown',c:0},{t:'The axis has no unit',c:1},{t:'A 3-D slice in front looks larger than its value',c:2},{t:'Two unrelated curves are drawn together',c:0},{t:'The axis is upside down',c:2},{t:'The scale is ten times too large',c:1}]},
{title:'Which chart?',cats:['Pie or stacked bars','Line chart','Histogram','Scatter plot'],items:[{t:'Market shares of three firms',c:0},{t:'Unemployment rate from 2010 to 2024',c:1},{t:'Distribution of the capital of clients',c:2},{t:'Advertising and sales of 50 shops',c:3},{t:'Monthly sales over five years',c:1},{t:'Split of a budget between four items',c:0}]},
{title:'Exaggerates or hides the difference?',cats:['Exaggerates','Hides'],items:[{t:'Bars that start at 95',c:0},{t:'Values near 3 on an axis from 0 to 100',c:1},{t:'Logos enlarged in height and width',c:0},{t:'A very flat, very wide graph',c:1}]}],'Sorting & matching'),
APPTAB('Typical questions on graphs. The numbers come from the examples of the course or are simple invented cases.',`
<h3 class="ex-h">1. The strike rate</h3><p>A bar chart shows 19.84% and 22.5%, with an axis that starts at 18. What is the problem? Prove it with a number.</p>
${SOL('Solution','The scale is distorted: the axis does not start at zero. Real ratio: 22.5 ÷ 19.84 = <b>1.13</b>. Visual ratio: 4.5 ÷ 1.84 = <b>2.45</b>. The graph makes an increase of 13% look like the rate more than doubled. Start the axis at zero.')}
<h3 class="ex-h">2. The logos</h3><p>Sales are $41 billion and $11.3 billion. The logos have heights in the same ratio. Why is the chart misleading?</p>
${SOL('Solution','The width grows with the height. The height is multiplied by 3.6, so the area is multiplied by 3.6² ≈ <b>13</b>. We see a difference of 13 to 1 instead of 3.6 to 1. Use bars of the same width.')}
<h3 class="ex-h">3. The map</h3><p>City X reports 900 thefts for 1,500,000 inhabitants, city Y 240 thefts for 120,000. Which city is riskier?</p>
${SOL('Solution','Per 10,000 inhabitants: X = 900 ÷ 150 = <b>6</b>; Y = 240 ÷ 12 = <b>20</b>. Y is riskier, although it has fewer thefts. The count follows the size of the population.')}
<h3 class="ex-h">4. The pie chart</h3><p>“Which social networks do you use?” gives 70%, 60% and 45%, drawn as a pie. What is wrong?</p>
${SOL('Solution','The sum is 175%, because several answers were possible. The parts do not belong to one total, so the drawing is <b>not accurate</b>. Use one bar per network, from 0 to 100%.')}
<h3 class="ex-h">5. Two countries</h3><p>In the same fake-news survey, one country is at 72% “have fallen for fake news” and another at 93%. The headline says “People in the first country are less naive”. Give two criticisms.</p>
${SOL('Solution','1. People <b>judge themselves</b>: a lower score can also mean that they do not notice fake news, or do not admit it. 2. Only <b>internet users who answered online</b> are included, and they differ from the whole population. The number may be true; the conclusion is not proved.')}`)],
flashcards:[
K('Families','The three families of misleading graphs?','Accurate but misleading · distorted scale · not accurately drawn.'),
K('Families','What is cherry picking?','Showing only the data that supports your message.'),
K('Families','Percentages add up to 112%: which family?','Not accurately drawn.'),
K('Families','No unit on the axis: which family?','Distorted scale.'),
K('Axis','What does a truncated axis do?','It <b>exaggerates</b> the difference between bars.'),
K('Axis','Visual ratio on an axis that starts at s?','(b − s) ÷ (a − s)'),
K('Axis','What does a scale that is much too large do?','It hides the change: the graph looks flat.'),
K('Axis','Which chart must always start at zero?','The <b>bar chart</b>.'),
K('Pictures','Height and width × 3: area?','× 9'),
K('Pictures','Why avoid 3-D?','The pieces in front look larger, and the third dimension gives no information.'),
K('Charts','Chart for a change over time?','Line chart.'),
K('Charts','Chart for the link between two quantities?','Scatter plot.'),
K('Charts','When is a pie chart wrong?','Many categories, or parts that do not form one total.'),
K('Context','Why use a rate instead of a count?','The count depends on the <b>size of the population</b>.'),
K('Business','Four uses of statistics in business?','Describe, visualise trends, link variables (regression), group consumers (clusters).')],
S:[
{name:'Part 1',desc:'Families and scales',q:[
Q('A graph is drawn correctly but shows only the best months. Family?',['Distorted scale','Accurate but misleading','Not accurately drawn','Good graph'],1,'This is cherry picking.'),
Q('Which one is a distorted scale?',['A pie of 12 categories','An axis without a unit','Percentages that add up to 110%','A 3-D pie'],1),
Q('Bars of 52 and 56 on an axis that starts at 50. Visual ratio?',['1.08','2','3','6'],2,'6 ÷ 2.',3),
Q('For the same bars, the real ratio is about:',['1.08','1.4','2','3'],0,'56 ÷ 52.',1.08),
Q('Values between 2 and 3 on an axis from 0 to 100:',['exaggerate the change','hide the change','respect the change','reverse the change'],1),
Q('Which graph must start at zero?',['A line chart','A scatter plot','A bar chart','A boxplot'],2,'We compare the heights of the bars.')]},
{name:'Part 2',desc:'Charts, pictures and context',q:[
Q('A logo is four times higher and four times wider. Its area is multiplied by:',['4','8','16','64'],2,'',16),
Q('Best chart for the unemployment rate over 15 years?',['Pie chart','Line chart','3-D bars','Boxplot'],1),
Q('Best chart for the link between price and quantity sold in 40 shops?',['Scatter plot','Pie chart','Stacked bars','Histogram'],0),
Q('300 cases for 600,000 inhabitants. Rate per 10,000?',['0.5','2','5','50'],2,'300 ÷ 60.',5),
Q('A map shows the number of cases in each region. The main risk is to see:',['the age of people','where many people live','the quality of hospitals','the price of care'],1),
Q('Several answers are possible and the total is 160%. You should use:',['a pie chart','a 3-D pie','one bar per answer','no chart at all'],2)]},
{name:'Final MCQ',desc:'The whole chapter',q:[
Q('A misleading statistic is always false.',['True, the numbers are invented','False, true numbers can mislead','True, except in the press','False, only graphs mislead'],1),
Q('A scale can be distorted because:',['it does not start at zero','it is enlarged','it has no unit','all of these'],3),
Q('Bars of 80 and 88 on an axis that starts at 76. The second bar looks:',['1.1 times taller','twice as tall','3 times taller','12 times taller'],2,'12 ÷ 4.',3),
Q('Which chart suits the distribution of the capital of 47 clients?',['Histogram','Pie chart','Line chart','Map'],0),
Q('A 3-D pie chart is a problem because:',['it uses colours','the front slices look larger','it needs a legend','it shows percentages'],1),
Q('Grouping similar consumers is the aim of:',['regression','forecasting','cluster analysis','a boxplot'],2),
Q('A graph has no source and no sample size. This is:',['a distorted scale','missing information','a wrong ratio','a rate'],1),
Q('Sales go from 200 to 210. The honest sentence is:',['Sales doubled','Sales rose by 5%','Sales rose by 10%','Sales exploded'],1,'10 ÷ 200.',5)]}]
}));

/* ================= Chapter 2 ================= */
A.MK('fakestats-2','Chapter 2','Misleading calculations: averages, outliers and returns',()=>{const bc=S.box(D.cap),bA=S.box(D.A),bB=S.box(D.B);return {id:'fks2',
sections:[
{id:'mm',title:'Mean or median?',html:`
${T(['','Mean','Median'],[['Definition','sum ÷ number of values','the value in the middle of the <b>sorted</b> list'],['Uses','<b>all</b> the values','only the order of the values'],['Outliers','<mark class="k">very sensitive</mark>','<mark class="k">robust</mark>: almost no effect'],['Best for','symmetric data, totals','skewed data: salaries, capital, prices of houses']])}
${EX('Seven salaries','1,800 · 1,900 · 2,000 · 2,100 · 2,200 · 2,300 · 15,000<br>Mean = 27,300 ÷ 7 = <b>3,900</b> · Median = <b>2,100</b>. Six people out of seven earn less than the “average”.')}
<div class="def">A statistic is <b>robust</b> when a few extreme values do not change it much. The median and the interquartile range are robust; the mean and the standard deviation are not.</div>
${T(['Shape','Sign'],[['Symmetric','mean ≈ median'],['Skewed to the <b>right</b> (a few very large values)','mean &gt; median'],['Skewed to the <b>left</b> (a few very small values)','mean &lt; median']])}
${KEEP('Always ask “which average?”','A union can quote the median and the management the mean. Both numbers are true.')}`},
{id:'wm',title:'The weighted mean',html:`
<p>Four groups of clients have default rates of 0.02, 0.14, 0.30 and 0.54. Is the default rate of the bank (0.02 + 0.14 + 0.30 + 0.54) ÷ 4 = 0.25? <b>Only if the four groups have the same size.</b></p>
${F('weighted mean = Σ (weight × value)','the weights are the shares of each group and add up to 1')}
${EX('With 70%, 20%, 8% and 2% of the clients','0.7 × 0.02 + 0.2 × 0.14 + 0.08 × 0.30 + 0.02 × 0.54 = <b>'+g(m.E([.02,.14,.3,.54],[.7,.2,.08,.02]))+'</b>, about 7.7% and not 25%.')}
${EX('Children per family','72 families: 8, 16, 22, 14, 6, 4 and 2 of them have 0, 1, 2, 3, 4, 5 and 6 children.<br>Mean = (0 × 8 + 1 × 16 + 2 × 22 + 3 × 14 + 4 × 6 + 5 × 4 + 6 × 2) ÷ 72 = 158 ÷ 72 = <b>2.19</b>. Not 21 ÷ 7 = 3.')}
${TRAP('Never average averages','Without the weights, an average of percentages is wrong. This is also the source of <a href="#fakestats-3">Simpson’s paradox</a>.')}`},
{id:'out',title:'Outliers',html:`
<div class="def">An <b>outlier</b> is a value that is very far from the others. It can be an <mark class="k">error</mark> or a <mark class="k">real</mark> value.</div>
<p>Example: a hygiene score is given on a scale from 0 to 4, and one line says <b>20</b>. It is impossible, so it is an error, probably a missing point (2.0).</p>
${T(['Situation','What to do'],[['Error that you can fix','<b>correct</b> it (check the original document)'],['Error that you cannot fix','replace it by the <b>mean</b> or the <b>median</b> of the variable'],['Real value','<b>keep</b> it and use robust statistics, or replace it by the next value that is not an outlier'],['Whole person','delete only if they are <b>outside the population</b>, or if they create many outliers and bias the results']])}
${TRAP('Do not delete because it is annoying','Deleting real values to get a nicer result is manipulation. Say what you changed and why.')}`},
{id:'box',title:'The boxplot rule',html:`
<p>The capital of the 47 clients of the bank:</p>
${BOXP(D.cap,'Boxplot of the capital of 47 clients',v=>n(v,0))}
<p class="hint">Box: from Q1 to Q3, with the median inside. Cross: mean. Dot: outlier. Star: extreme value.</p>
<ol class="steps"><li><b>Quartiles</b><small>Q1 = 22,376.50 · Q3 = 95,441.50</small></li><li><b>IQR</b><small>Q3 − Q1 = 73,065</small></li><li><b>Limits</b><small>Q3 + 1.5 IQR = 205,039</small></li><li><b>Compare</b><small>every value above is an outlier</small></li></ol>
${F('outlier: below Q1 − 1.5 IQR or above Q3 + 1.5 IQR','extreme value: beyond 3 IQR')}
<p>Five outliers: ${bc.out.map(v=>n(v,0)).join(' · ')}. The limit for extreme values is 95,441.5 + 3 × 73,065 = <b>314,636.50</b>, so only <b>325,000</b> is extreme.</p>
<p>Mean <b>79,091.85</b>, median <b>54,545</b>: the distribution is skewed to the right.</p>
${TRAP('The lower limit is negative','Q1 − 1.5 IQR = 22,376.50 − 109,597.50 = −87,221. No capital can be so low, so there is no low outlier.')}
${PLUS('Nuance: two Excel functions','<code>QUARTILE.INC</code> and <code>QUARTILE.EXC</code> give slightly different quartiles. For the prices of fund A below, 52.10 is an outlier with INC (limit '+n(bA.hi)+') but not with EXC (limit 52.66). State which one you use.')}`},
{id:'ret',title:'Arithmetic or geometric mean of returns?',html:`
<p>You invest $1,000. The yearly returns are +5%, +10%, +20%, −50% and +20%.</p>
${T(['','Calculation','Result'],[['Arithmetic mean','(5 + 10 + 20 − 50 + 20) ÷ 5','<b>+1%</b>'],['Final amount','1,000 × 1.05 × 1.10 × 1.20 × 0.50 × 1.20','<b>$831.60</b>'],['Geometric mean','0.8316<sup>1/5</sup> − 1','<b>−3.62%</b>']])}
<p>“An average return of +1% a year” is a correct calculation, and you have <b>lost</b> $168.40.</p>
${F('geometric mean = [(1 + r₁)(1 + r₂) … (1 + r<sub>n</sub>)]<sup>1/n</sup> − 1','shortcut with prices: (last price ÷ first price)<sup>1/n</sup> − 1')}
${LINES([0,1,2,3,4,5],[['Real',[1000,1050,1155,1386,693,831.6]],['+1%',[1000,1010,1020.1,1030.301,1040.604,1051.01],1]],0,1500,'Real value of the investment and value with one percent a year',{x:'years'})}
${KEEP('Which mean?','<b>Growth rates that follow each other</b>: geometric mean. It is always lower than or equal to the arithmetic mean, and equal only if all the returns are the same.')}`},
{id:'fund',title:'Case: which fund is better?',html:`
<p>Prices of two funds from 2012 to 2022, that is 11 prices and <b>10</b> yearly returns.</p>
${T(['','Fund A','Fund B'],[['Price 2012 → 2022','14.33 → 45.03','51.08 → 90.23'],['Arithmetic mean of the returns','14.53%','10.87%'],['<b>Geometric mean</b>','<b>12.13%</b>','<b>5.85%</b>'],['$1,000 becomes','<b>$3,142.08</b>','<b>$1,766.48</b>'],['Outlier among the prices','52.10 (with INC)','90.23'],['Outlier among the returns','none','none']])}
<p>The gap between the two means is larger for B, because its returns vary more: the more a return <b>varies</b>, the more the arithmetic mean flatters it.</p>
${TRAP('Count the periods','11 prices give 10 returns: the exponent is 1/10, not 1/11.')}`}],
diagrams:`
<div class="dg"><h3>What do I do with this strange value?</h3><p class="hint">Error or reality?</p>${T(['Question','Yes','No'],[['1. Is it possible?','go to 3','it is an error: go to 2'],['2. Can I find the right value?','correct it','use the mean or the median'],['3. Does the person belong to the population?','keep the value, use robust statistics','delete the person']])}</div>
<div class="dg"><h3>Which average?</h3><p class="hint">Look at the data first.</p><div class="ipo"><div class="node"><b>Mean</b><small>symmetric data</small></div><div class="node"><b>Median</b><small>skewed data, outliers</small></div><div class="node"><b>Weighted mean</b><small>groups of different sizes</small></div><div class="node acc"><b>Geometric mean</b><small>successive growth rates</small></div></div></div>
<div class="dg"><h3>Fund B: the last price is an outlier</h3><p class="hint">Q1 = ${n(bB.q1)} · Q3 = ${n(bB.q3)} · limit ${n(bB.hi)}.</p>${BOXP(D.B,'Boxplot of the prices of fund B')}</div>`,
extraTabs:[FKS.AVG(),FKS.RET(),
TRI([{title:'Which average?',cats:['Mean','Median','Weighted mean','Geometric mean'],items:[{t:'Typical price of a house in a city with some castles',c:1},{t:'Average yearly growth of sales over five years',c:3},{t:'Default rate of a bank from the rates of four groups of different sizes',c:2},{t:'Average height of students, symmetric data',c:0},{t:'Typical salary with one very high salary',c:1},{t:'Average return of a fund over ten years',c:3}]},
{title:'What do you do with the value?',cats:['Correct it','Mean or median instead','Keep it','Delete the person'],items:[{t:'Age 230 instead of 23, the form is available',c:0},{t:'Age 230, the form is lost',c:1},{t:'A real client with a capital of €325,000',c:2},{t:'A teacher answered a survey for students',c:3}]},
{title:'Robust or not?',cats:['Robust','Not robust'],items:[{t:'Median',c:0},{t:'Mean',c:1},{t:'Interquartile range',c:0},{t:'Standard deviation',c:1},{t:'Range (max − min)',c:1}]}],'Sorting & matching'),
APPTAB('Exercises from the revision documents and the two funds. The results were recalculated.',`
<h3 class="ex-h">1. Growth of sales</h3><p>Sales change by +2%, −5%, −3% and +10% over four quarters. Average growth per quarter?</p>
${SOL('Solution','(1.02 × 0.95 × 0.97 × 1.10)<sup>1/4</sup> − 1 = 1.033923<sup>1/4</sup> − 1 = <b>0.0084</b>, that is 0.84%. The arithmetic mean gives 1%, which is too high.')}
<h3 class="ex-h">2. A robust description of the bank</h3><p>Mean capital 79,091.85, median 54,545. Which one do you give, and why?</p>
${SOL('Solution','The <b>median</b>. There are five outliers above 205,039, which pull the mean upwards. Half of the clients have less than 54,545. Give the mean too if you need the total: 47 × 79,091.85.')}
<h3 class="ex-h">3. Find the outliers</h3><p>For the prices of fund B, Q1 = ${n(bB.q1)} and Q3 = ${n(bB.q3)}. Is 90.23 an outlier? Is it extreme?</p>
${SOL('Solution','IQR = '+n(bB.i)+'. Q3 + 1.5 IQR = <b>'+n(bB.hi)+'</b>: 90.23 is above, so it is an <b>outlier</b>. Q3 + 3 IQR = '+n(bB.h3)+': 90.23 is below, so it is not extreme. It is a real price, so we keep it.')}
<h3 class="ex-h">4. +50% then −50%</h3><p>A share gains 50%, then loses 50%. Average return?</p>
${SOL('Solution','Arithmetic mean: 0%. Reality: 100 × 1.5 × 0.5 = 75. Geometric mean: 0.75<sup>1/2</sup> − 1 = <b>−13.40%</b> a year.')}
<h3 class="ex-h">5. An impossible score</h3><p>In a survey on hygiene from 0 to 4, the highest value is 20. What do you do?</p>
${SOL('Solution','20 is impossible, so it is an <b>error</b>. If you can find the original form, correct it (perhaps 2.0). If not, replace it by the mean of the valid scores or by the median. Do not delete the person: the other answers are useful.')}
<h3 class="ex-h">6. An advertisement</h3><p>“Our fund B returned 10.87% a year on average.” Is it honest?</p>
${SOL('Solution','The calculation is correct, but it is the <b>arithmetic</b> mean. An investor really earned <b>5.85%</b> a year: $1,000 became $1,766.48, whereas 10.87% a year would give '+n(1000*(1+S.mean(D.rB))**10)+'. The advertisement is misleading.')}`)],
flashcards:[
K('Averages','Mean or median: which is robust?','The <b>median</b>.'),
K('Averages','Mean larger than the median?','Distribution skewed to the <b>right</b>.'),
K('Averages','When do you need a weighted mean?','When the groups have different sizes.'),
K('Averages','Formula of the weighted mean?','Σ (weight × value), with weights that add up to 1.'),
K('Outliers','What is an outlier?','A value very far from the others: an error or a real value.'),
K('Outliers','Error that you cannot fix?','Replace it by the mean or the median.'),
K('Outliers','A real outlier?','Keep it and use robust statistics, or replace it by the next value that is not an outlier.'),
K('Outliers','When can you delete a person?','Outside the population, or many outliers that bias the results.'),
K('Boxplot','IQR?','Q3 − Q1'),
K('Boxplot','Upper limit for outliers?','Q3 + 1.5 × IQR'),
K('Boxplot','Limit for extreme values?','Q3 + 3 × IQR (or Q1 − 3 × IQR)'),
K('Boxplot','Does the classic boxplot show the mean?','No, it shows the <b>median</b>. Excel adds a cross for the mean.'),
K('Returns','Which mean for successive returns?','The <b>geometric</b> mean.'),
K('Returns','Formula of the geometric mean?','[(1 + r₁) … (1 + r<sub>n</sub>)]<sup>1/n</sup> − 1'),
K('Returns','Shortcut with prices?','(last ÷ first)<sup>1/n</sup> − 1, n = number of periods.'),
K('Returns','+50% then −50%?','75% of the start: −25% in total.')],
S:[
{name:'Part 1',desc:'Averages and weights',q:[
Q('Values 2, 3, 4, 5, 86. The mean and the median are:',['20 and 4','20 and 5','4 and 20','4 and 4'],0,'100 ÷ 5 and the middle value.',20),
Q('Mean 50, median 32. The distribution is probably:',['symmetric','skewed to the right','skewed to the left','uniform'],1),
Q('80% of clients default at 1%, 20% at 6%. Overall rate?',['2%','3.5%','5%','7%'],0,'0.8 × 1 + 0.2 × 6.',2),
Q('The simple average of group rates is correct if:',['the rates are small','the groups have the same size','there are four groups','the sample is large'],1),
Q('Which statistic is the least affected by an outlier?',['Mean','Variance','Median','Maximum'],2),
Q('10 families have 1 child, 30 have 2 and 10 have 3. Mean?',['1.8','2','2.5','6'],1,'(10 + 60 + 30) ÷ 50.',2)]},
{name:'Part 2',desc:'Outliers and boxplots',q:[
Q('Q1 = 20, Q3 = 30. Upper limit for outliers?',['35','40','45','60'],2,'30 + 1.5 × 10.',45),
Q('Q1 = 20, Q3 = 30. The value 58 is:',['normal','an outlier, not extreme','an extreme value','impossible to classify'],1,'45 &lt; 58 &lt; 60.'),
Q('Q1 = 20, Q3 = 30. Lower limit for outliers?',['0','5','10','15'],1,'20 − 15.',5),
Q('An age of 199 cannot be checked. Best choice?',['Keep it','Delete all the ages','Replace it by the median','Replace it by 99'],2),
Q('A real, very rich client in a bank file should be:',['deleted','kept, with robust statistics','set to zero','counted twice'],1),
Q('A classic boxplot does <b>not</b> show:',['the median','Q1','Q3','the variance'],3)]},
{name:'Part 3',desc:'Returns',q:[
Q('Returns +10% then −10%. Final amount for $100?',['$99','$100','$101','$90'],0,'100 × 1.1 × 0.9.',99),
Q('A price goes from 100 to 121 in two years. Yearly growth?',['10%','10.5%','11%','21%'],0,'√1.21 − 1.',10),
Q('The geometric mean is never:',['negative','larger than the arithmetic mean','equal to the arithmetic mean','below 1%'],1),
Q('You have 8 yearly prices. How many returns?',['6','7','8','9'],1,'',7),
Q('Returns +100% then −50%. Geometric mean?',['0%','12.5%','25%','50%'],0,'2 × 0.5 = 1.',0),
Q('Returns +20%, +20%, +20%. The two means are:',['equal','different','both 60%','both 0%'],0)]},
{name:'Final MCQ',desc:'The whole chapter',q:[
Q('“The average salary is 3,900” and “half earn less than 2,100”:',['contradict each other','can both be true','are both false','use the same average'],1),
Q('Q1 = 12, Q3 = 16. Which value is an outlier?',['8','11','21','23'],3,'The limits are 6 and 22.'),
Q('A fund triples in 10 years. Yearly growth rate?',['3%','11.6%','20%','30%'],1,'3<sup>1/10</sup> − 1.',11.6),
Q('Which mean suits rates that follow each other?',['Arithmetic','Geometric','Median','Weighted'],1),
Q('The interquartile range is:',['Q3 − Q1','max − min','Q3 + Q1','1.5 × Q3'],0),
Q('A value is far from the others but correct. It is:',['not an outlier','an outlier to delete','a real outlier','a typing error'],2),
Q('For the capital of the 47 clients, the mean exceeds the median because of:',['small clients','a few very large values','the number of clients','a wrong formula'],1),
Q('A person outside the population answered the survey. You:',['keep the answers','replace them by the mean','delete the person','correct the answers'],2)]}]
}});

/* ================= Chapter 3 ================= */
A.MK('fakestats-3','Chapter 3','Misleading interpretations: correlation and Simpson’s paradox',()=>({id:'fks3',
sections:[
{id:'cor',title:'Correlation is not causation',html:`
<div class="def">Two variables are <b>correlated</b> when they move together. The coefficient r goes from −1 to 1. It measures a <mark class="k">linear link</mark>, never a cause.</div>
<p>Some real, absurd correlations from the site <i>Spurious Correlations</i> (T. Vigen):</p>
${T(['Two series over the years','r'],[['Divorce rate in Maine and margarine consumption','<b>0.99</b>'],['Cheese consumption and deaths by tangling in bedsheets','<b>0.95</b>'],['Number of bee colonies and juvenile arrests for marijuana','<b>−0.93</b>'],['Films with Nicolas Cage and drownings in a pool','<b>0.67</b>']])}
<p>These are <mark class="k">spurious correlations</mark>. With thousands of series and only ten years of data, some of them match by chance.</p>`},
{id:'why',title:'Why can A and B be correlated?',html:`
${T(['Explanation','Diagram','Example'],[['A causes B','A → B','more rain, more umbrellas sold'],['B causes A (<b>reverse</b>)','B → A','more firefighters at larger fires: the fire brings the firefighters'],['A third variable causes both','A ← <mark class="k">Z</mark> → B','ice cream and drownings: summer heat'],['Both','A ⇄ B','income and education'],['Chance','no link','margarine and divorces']])}
<div class="def">A <b>confounding variable</b> (lurking variable) influences both variables and creates or hides a link between them.</div>
${KEEP('How to prove a cause','The best tool is a <b>randomised experiment</b>: chance decides who receives the treatment, so the groups are similar in everything else. Without an experiment, compare <b>within sub-groups</b> and look for the confounding variables.')}`},
{id:'five',title:'Five pairs to discuss',html:`
<p>For each pair: is there a plausible cause, in which direction, and which third variable could explain it?</p>
${T(['Pair','Discussion'],[['Income and education','plausible in both directions: diplomas lead to better jobs, and rich families pay for longer studies'],['Rainy days and population growth','no plausible link: spurious, or a common trend over time'],['Obesity and education','probably indirect: income, information and access to healthy food'],['Obesity and number of junk food restaurants','plausible, but restaurants also open where there is demand; compare rates, not counts'],['Homework and grades','plausible, but motivation can explain both; weak students may also work longer']])}`},
{id:'sim',title:'Simpson’s paradox',html:`
<p>Two treatments for kidney stones, 350 patients each. Which one is better?</p>
${T(['','Treatment A','Treatment B','Better'],[['Small stones','81/87 = <b>93%</b>','234/270 = 87%','A'],['Large stones','192/263 = <b>73%</b>','55/80 = 69%','A'],['<b>All</b>','273/350 = 78%','289/350 = <b>83%</b>','<b>B</b>']])}
<div class="def"><b>Simpson’s paradox</b>: a trend that appears in <mark class="k">every group</mark> disappears or <mark class="k">reverses</mark> when the groups are combined.</div>
<p>Explanation: the <b>size of the stone</b> is a confounding variable. It influences the success (large stones are harder) <b>and</b> the choice of the treatment: 75% of the patients of A had large stones, against 23% for B. A looks worse because it received the hard cases.</p>
${F('overall rate = Σ (share of the group × rate of the group)','A: 0.249 × 93.1% + 0.751 × 73.0% = 78% · B: 0.771 × 86.7% + 0.229 × 68.8% = 83%')}
${KEEP('Two conditions','1. A variable has an effect on the result. 2. It is <b>not distributed in the same way</b> in the two groups that you compare.')}`},
{id:'more',title:'Three more cases',html:`
${T(['Case','Overall','By group','Hidden variable'],[['Smoking, 1,314 women followed for 20 years','24% of smokers died (139/582), 31% of non-smokers (230/732)','at the same age, smokers die more often','<b>age</b>: the non-smokers were older'],['Admissions at Berkeley, 1973','44% of men admitted, 35% of women','inside most departments, no disadvantage for women','<b>department</b>: women applied to the most selective ones'],['Baseball, two seasons','Jeter 31%, Justice 27%','Justice is better in each season','<b>season</b>: very different numbers of attempts']])}
<p>The same care is needed with couples in France in 2019: people with a Bac + 5 live in a couple <b>less often</b> than those with the Bac at 25 (36.0% against 49.8%), and <b>more often</b> at 40 (76.0% against 70.8%). Without the age, the comparison means little.</p>`},
{id:'cou',title:'Case: living in a couple (Insee)',html:`
<p>Share of women living in a couple, by age:</p>
${LINES([20,25,30,35,40,45,50,55,60,65,70,75],[['1975',[33.3,75.2,84.5,86.6,85.7,83.2,79.4,73.5,66.4,56.6,44.1,29],1],['2019',[11.6,46.5,67.5,72.5,71.7,68.1,65.7,65.4,64.4,62.9,59.3,52]]],0,100,'Share of women living in a couple by age in 1975 and 2019',{x:'age'})}
<ul><li>Before 60, women lived in a couple more often in <b>1975</b>. From 65, more often in <b>2019</b>: probably because husbands live longer and more people form a new couple.</li><li>“Fewer women live in a couple” is true at 30 (84.5% → 67.5%) and false at 75 (29% → 52%). <b>One average would hide it.</b></li></ul>
<p>Share living in a couple between 30 and 39, by diploma:</p>
${T(['','No diploma','Bac','More than Bac + 2'],[['Women 1990','77.0%','<b>79.5%</b>','72.4%'],['Women 2019','61.7%','71.1%','<b>74.1%</b>'],['Men 1990','66.2%','<b>80.5%</b>','78.6%'],['Men 2019','56.2%','67.8%','<b>70.9%</b>']])}
<p>For women with long studies the share <b>rises</b> (72.4% → 74.1%), while it falls in the two other groups. Again, look at the groups.</p>`}],
diagrams:`
<div class="dg"><h3>The confounding variable</h3><p class="hint">Z acts on both sides.</p><div class="ipo"><div class="node"><b>Treatment</b><small>A or B</small></div><div class="arrow">←</div><div class="node acc"><b>Size of the stone</b><small>hidden variable Z</small></div><div class="arrow">→</div><div class="node"><b>Success</b><small>yes or no</small></div></div></div>
<div class="dg"><h3>The reversal</h3><p class="hint">Success rates of A, then B, in %.</p><div class="two">${BARS(['A small','B small','A large','B large'],[93.1,86.7,73,68.8],0,100,'A is better in both groups',{t:'By group: A wins twice',f:v=>g(v,0),h:i=>i%2===0})}${BARS(['A','B'],[78,82.6],0,100,'B is better overall',{t:'Overall: B wins',f:v=>g(v,0),h:i=>i===0})}</div></div>
<div class="dg"><h3>Before you say “cause”</h3><p class="hint">Four checks.</p><ol class="steps"><li><b>Chance?</b><small>few data, many series</small></li><li><b>Direction?</b><small>A → B or B → A</small></li><li><b>Third variable?</b><small>age, income, season</small></li><li><b>Experiment?</b><small>random groups</small></li></ol></div>`,
extraTabs:[FKS.SIMP(),
TRI([{title:'What explains the correlation?',cats:['Third variable','Reverse cause','Chance','Plausible cause'],items:[{t:'Ice cream sales and drownings',c:0},{t:'Margarine and divorces in Maine',c:2},{t:'More police officers in cities with more crime',c:1},{t:'Hours of sun and electricity from solar panels',c:3},{t:'Shoe size of children and reading level',c:0},{t:'Nicolas Cage films and drownings',c:2},{t:'Sick people take more medicine, so medicine makes you sick',c:1}]},
{title:'Which hidden variable?',cats:['Age','Department','Size of the stone','Season'],items:[{t:'Smokers seem to die less often',c:0},{t:'Women seem less often admitted at Berkeley',c:1},{t:'Treatment B seems better',c:2},{t:'Ice cream seems dangerous for swimmers',c:3}]},
{title:'Correct conclusion?',cats:['Correct','Wrong'],items:[{t:'r = 0.9, so A causes B',c:1},{t:'r = 0.9: A and B move together',c:0},{t:'r = −0.93 is a strong link',c:0},{t:'A better in each group, so A better overall',c:1}]}],'Sorting & matching'),
APPTAB('Exercises from the course and the revision documents. The results were recalculated.',`
<h3 class="ex-h">1. Two departments</h3><p>Success rates in department A: men 50%, women 10%. In department B: men 40%, women 40%. Can the overall success rate of A be higher than that of B?</p>
${SOL('Solution','Let w be the share of men in A. Rate of A = 0.5w + 0.1(1 − w) = 0.1 + 0.4w. Rate of B = 40%, whatever the mix. A is higher if 0.1 + 0.4w &gt; 0.4, that is <b>w &gt; 75%</b>. With 90% of men, A has 0.45 + 0.01 = <b>46%</b>. The overall rate depends on the weights.')}
<h3 class="ex-h">2. Kidney stones</h3><p>Which treatment do you recommend, and why?</p>
${SOL('Solution','<b>Treatment A</b>. It has the better success rate for small stones (93% against 87%) and for large stones (73% against 69%). B looks better overall only because it treated mostly small, easy stones: 270 patients out of 350. This is Simpson’s paradox.')}
<h3 class="ex-h">3. What if the patients had been balanced?</h3><p>Suppose that each treatment has 50% of small and 50% of large stones, with the same rates.</p>
${SOL('Solution','A: 0.5 × 93.1 + 0.5 × 73.0 = <b>'+g(50*(81/87+192/263),1)+'%</b>. B: 0.5 × 86.7 + 0.5 × 68.8 = <b>'+g(50*(234/270+55/80),1)+'%</b>. With the same mix, the paradox disappears and A wins.')}
<h3 class="ex-h">4. Smoking protects?</h3><p>139 of 582 smokers died, 230 of 732 non-smokers. A journalist writes “Smoking protects you”. Answer.</p>
${SOL('Solution','24% against 31% is correct, but the non-smokers were <b>older</b> on average. Age increases the risk of death and differs between the groups: it is a confounding variable. At the same age, smokers die more often.')}
<h3 class="ex-h">5. Homework and grades</h3><p>A study finds r = 0.6 between hours of homework and grades. “Give more homework and the grades will rise.” Comment.</p>
${SOL('Solution','The correlation is positive, but the cause is not proved. <b>Motivation</b> or help at home may raise both. To test the cause, choose at random the classes that receive more homework, then compare the grades.')}
<h3 class="ex-h">6. Couples</h3><p>In 2019, at 25, 49.8% of people with the Bac live in a couple, against 36.0% with Bac + 5. At 40: 70.8% and 76.0%. Does a long education keep people single?</p>
${SOL('Solution','No. The order <b>reverses</b> with age: graduates start later, because they are still studying at 25, and are ahead at 40. At 60 the order changes again (64.7% and 60.8%). The conclusion depends on the age group, so always give the age.')}`)],
flashcards:[
K('Correlation','What does r measure?','The strength and direction of a <b>linear</b> link, from −1 to 1.'),
K('Correlation','r = 0.99: is there a cause?','Not necessarily.'),
K('Correlation','What is a spurious correlation?','A correlation without any real link.'),
K('Correlation','Four explanations of a correlation other than A → B?','B → A · third variable · both directions · chance.'),
K('Cause','What is a confounding variable?','A variable that influences the two variables studied.'),
K('Cause','Best proof of a cause?','A <b>randomised experiment</b>.'),
K('Cause','No experiment possible?','Compare inside sub-groups and look for confounding variables.'),
K('Simpson','Define Simpson’s paradox.','A trend present in every group disappears or reverses when the groups are combined.'),
K('Simpson','Two conditions?','A variable affects the result, and it is distributed differently in the groups compared.'),
K('Simpson','Kidney stones: hidden variable?','The <b>size of the stone</b>.'),
K('Simpson','Smoking study: hidden variable?','<b>Age</b>.'),
K('Simpson','Berkeley: hidden variable?','The <b>department</b>.'),
K('Simpson','Overall rate from group rates?','Σ (share × rate)')],
S:[
{name:'Part 1',desc:'Correlation and cause',q:[
Q('r = −0.93 between two series means:',['no link','a strong negative link','a weak link','a proved cause'],1),
Q('Towns with more storks have more births. Likely explanation?',['Storks bring babies','Babies attract storks','Larger, rural areas have more of both','A calculation error'],2),
Q('The best design to prove a cause is:',['a larger file','a randomised experiment','a better graph','a higher r'],1),
Q('More doctors are present where more people are sick. This is mostly:',['chance','reverse causation','a wrong scale','a weighted mean'],1),
Q('Margarine and divorces have r = 0.99. This correlation is:',['causal','spurious','negative','weak'],1),
Q('A confounding variable:',['is always the result','influences both variables','is a typing error','has no effect'],1)]},
{name:'Part 2',desc:'Simpson’s paradox',q:[
Q('A is better than B in both groups but worse overall. This is:',['an outlier','Simpson’s paradox','survivorship bias','a truncated axis'],1),
Q('Group 1: 80% success, 30 people. Group 2: 40%, 70 people. Overall?',['48%','52%','60%','68%'],1,'(24 + 28) ÷ 100.',52),
Q('In the kidney stones study, A looks worse overall because:',['it is worse everywhere','it treated more large stones','it had fewer patients','it is older'],1),
Q('Smokers seemed to die less often because:',['they did more sport','the non-smokers were older','the sample was small','tobacco protects'],1),
Q('The paradox disappears if the two options have:',['the same mix of groups','the same results','more patients','a higher r'],0),
Q('Rates 50% and 10% with 75% of people in the first group. Overall?',['30%','35%','40%','45%'],2,'37.5 + 2.5.',40)]},
{name:'Final MCQ',desc:'The whole chapter',q:[
Q('Which sentence is correct?',['Correlation proves a cause','A cause always gives r = 1','Correlation can come from a third variable','r can be 1.5'],2),
Q('To compare two hospitals fairly, look first at:',['their size','the severity of the cases','the colour of the graph','the year of construction'],1),
Q('Overall, X has 60% and Y 55%, but Y is better in every group. You choose:',['X','Y','neither, the data is wrong','the largest one'],1,'The groups are the fair comparison.'),
Q('A chooses “easy” clients 80% of the time (90% success), else “hard” (20%). Overall?',['55%','70%','76%','90%'],2,'0.8 × 90 + 0.2 × 20.',76),
Q('B has 95% on easy clients and 25% on hard ones, with 20% easy. Overall?',['25%','39%','60%','95%'],1,'0.2 × 95 + 0.8 × 25.',39),
Q('In the two last questions, the better salesperson is:',['A, 76% against 39%','B, better in each group','impossible to say, both equal','A, in each group'],1),
Q('Sun hours and sales of sunglasses, r = 0.8. The most plausible reading:',['glasses bring the sun','the sun increases sales','pure chance','a reversed scale'],1),
Q('With thousands of series compared two by two, you will find:',['no high correlation','only causes','some high correlations by chance','only negative values'],2)]}]
}));

/* ================= Chapter 4 ================= */
A.MK('fakestats-4','Chapter 4','The sample mean, the central limit theorem and the margin of error',()=>{const X=[0,1,2,3],P=[.68,.12,.15,.05];return {id:'fks4',
sections:[
{id:'pop',title:'Population and sample',html:`
${T(['','Population','Sample'],[['What','<b>all</b> the individuals studied','the individuals that we observe'],['Number','called <b>parameter</b>, fixed and usually unknown','called <b>statistic</b>, changes with the sample'],['Mean','μ','x̄'],['Standard deviation','σ','s'],['Size','N','n']])}
<p>We calculate x̄ on the sample to <mark class="k">estimate</mark> μ. The question of this chapter: how far from μ can x̄ be, only by chance?</p>
${PLUS('In Excel','<code>STDEV.P</code> gives σ (division by N, whole population). <code>STDEV.S</code> gives s (division by n − 1, sample).')}`},
{id:'sd',title:'The sampling distribution of the mean',html:`
<p>Take a random sample of n clients and calculate the mean. Take another sample: the mean is different. Do it thousands of times and draw the histogram of all the means.</p>
<div class="def">The <b>sampling distribution of the mean</b> is the distribution of <mark class="k">x̄ over all possible samples</mark> of the same size n.</div>
${T(['Property','Formula','Meaning'],[['Centre','E(x̄) = <b>μ</b>','on average, a random sample is right'],['Spread','SE = <b>σ ÷ √n</b>','the <mark class="k">standard error</mark>: larger samples give closer means'],['Shape','closer and closer to a normal distribution','central limit theorem']])}
${TRAP('Three distributions, do not mix them','The distribution of the <b>population</b>, of <b>one sample</b> (it looks like the population) and of the <b>sample means</b> (narrow and nearly normal).')}`},
{id:'clt',title:'The central limit theorem',html:`
<div class="def"><b>CLT</b>: if n is large enough, the mean of a random sample follows approximately a <mark class="k">normal distribution</mark> with mean μ and standard deviation σ/√n, <b>whatever the shape of the population</b>.</div>
<p>A common rule is n ≥ 30. A very skewed population needs more.</p>
${EX('Number of defaults per client','X takes the values 0, 1, 2, 3 with probabilities 0.68, 0.12, 0.15, 0.05.<br>μ = 0 × 0.68 + 1 × 0.12 + 2 × 0.15 + 3 × 0.05 = <b>'+g(m.E(X,P))+'</b><br>σ = √(0.12 + 4 × 0.15 + 9 × 0.05 − 0.57²) = √0.8451 = <b>'+g(m.S(X,P),3)+'</b><br>Samples of n = 80: SE = 0.919 ÷ √80 = <b>'+g(m.S(X,P)/Math.sqrt(80),3)+'</b>')}
<div class="two">${BARS(['0','1','2','3'],[68,12,15,5],0,75,'Population',{t:'Population: % of clients',f:v=>g(v,1)})}${BARS(['.27','.35','.43','.51','.59','.67','.75','.83','.91'],[.36,2.68,13.22,25.55,27.05,21.18,7.6,2.04,.32],0,30,'Sampling distribution',{full:1,t:'Means of samples of 80 (%)',f:v=>g(v,0),nl:1,w:360})}</div>
<p>The population is very skewed, with 68% of zeros. The means form a bell around 0.57. By the normal distribution, about 95% of the means are between 0.57 − 1.96 × 0.103 and 0.57 + 1.96 × 0.103, that is between <b>0.37 and 0.77</b>.</p>`},
{id:'small',title:'When n is too small',html:`
<p>A very risky investment has these returns (in %):</p>
${T(['Return','−100','−50','0','50','100','150'],[['Probability','0.55','0.35','0.05','0.02','0.02','0.01']])}
<p>Mean <b>−68</b>, standard deviation <b>47.18</b>. For samples of n = 10, SE = 47.18 ÷ √10 = <b>14.92</b>.</p>
<p>The mean of the 6,000 sample means is close to −68 and their standard deviation close to 14.92, <b>whatever n</b>. But the histogram is still <b>skewed to the right</b>: the skewness goes only from 2.21 to 0.70.</p>
${KEEP('What needs a large n?','The centre μ and the spread σ/√n are exact for every n. Only the <b>normal shape</b> needs a large n.')}`},
{id:'prop',title:'A percentage is a mean',html:`
<p>Code “yes” as 1 and “no” as 0. The mean of this 0/1 variable is the <b>proportion</b> p of “yes”.</p>
${F('σ = √[p(1 − p)] &nbsp;·&nbsp; SE = √[p(1 − p) ÷ n]')}
${EX('12,797 companies','6,116 are in industry: p = 6,116 ÷ 12,797 = <b>'+g(6116/12797)+'</b>, and 0.5221 are not.<br>Samples of n = 102: SE = √(0.4779 × 0.5221 ÷ 102) = <b>'+g(Math.sqrt(6116/12797*(1-6116/12797)/102))+'</b>.')}
${TRAP('No outliers in a 0/1 variable','A variable with 4,729 zeros and 8,068 ones has quartiles 0 and 1, IQR 1 and limits −1.5 and 2.5: no outlier is possible.')}`},
{id:'moe',title:'The margin of error',html:`
<p>A poll says “50%, margin of error ± 3 points”. The interval 47%–53% contains the real value for 95% of the samples that we could draw.</p>
${F('margin of error = z × SE','z = 1.645 (90%) · 1.96 (95%) · 2.576 (99%)')}
${EX('Poll of 1,000 people, 50% yes','1.96 × √(0.5 × 0.5 ÷ 1,000) = 1.96 × 0.0158 = 0.031, that is <b>± 3.1 points</b>.')}
${T(['Change','Margin of error'],[['larger sample','smaller'],['4 times more people','divided by <b>2</b>'],['higher confidence level','larger'],['p closer to 50%','larger']])}
${TRAP('A small gap proves nothing','51% against 49% with a margin of ± 3 points: you cannot say who is ahead.')}
${PLUS('Nuance: size of the population','It matters only when the sample is a large part of it. 1,000 people give almost the same margin for a city or for a country.')}`}],
diagrams:`
<div class="dg"><h3>From population to conclusion</h3><p class="hint">The loop of statistics.</p><ol class="steps"><li><b>Population</b><small>μ unknown</small></li><li><b>Random sample</b><small>n individuals</small></li><li><b>Statistic</b><small>x̄ and s</small></li><li><b>Estimate</b><small>μ ≈ x̄ ± margin</small></li></ol></div>
<div class="dg"><h3>Larger n, narrower bell</h3><p class="hint">Same mean, standard error divided by 2 when n is multiplied by 4.</p><div class="two">${QMF.CUR(x=>Math.exp(-x*x/2)*.4,-4,4,-1.96,1.96,'n equals 25',{max:.85,ticks:[-1.96,0,1.96],y:'n = 25'})}${QMF.CUR(x=>Math.exp(-2*x*x)*.8,-4,4,-.98,.98,'n equals 100',{max:.85,ticks:[-.98,0,.98],y:'n = 100'})}</div></div>
<div class="dg"><h3>What does the CLT say?</h3><p class="hint">About the means, never about the data.</p>${T(['','Changes when n grows?'],[['Shape of the population','no'],['Centre of the sample means','no, it stays at μ'],['Spread of the sample means','yes, σ/√n falls'],['Shape of the sample means','yes, closer to normal']])}</div>`,
extraTabs:[FKS.CLT(),FKS.MOE(),
TRI([{title:'Parameter or statistic?',cats:['Parameter','Statistic'],items:[{t:'μ',c:0},{t:'x̄',c:1},{t:'Average income of all the French',c:0},{t:'Average income of 1,500 people interviewed',c:1},{t:'σ',c:0},{t:'s',c:1}]},
{title:'Effect on the standard error',cats:['It rises','It falls','No change'],items:[{t:'n goes from 50 to 200',c:1},{t:'The population is more spread out',c:0},{t:'μ is higher, same σ',c:2},{t:'n is divided by 4',c:0},{t:'You draw more samples of the same size',c:2}]},
{title:'Which distribution?',cats:['Population','One sample','Sample means'],items:[{t:'Capital of all the clients of the bank',c:0},{t:'Capital of 80 clients drawn at random',c:1},{t:'Averages of 6,000 samples of 80 clients',c:2},{t:'Nearly normal when n is large, whatever the data',c:2}]}],'Sorting & matching'),
APPTAB('Exercises on sampling. The method follows the revision documents; the results were recalculated.',`
<h3 class="ex-h">1. The risky investment</h3><p>Returns −100, −50, 0, 50, 100, 150 with probabilities 0.55, 0.35, 0.05, 0.02, 0.02, 0.01. A computer draws 6,000 samples of size 10. What mean and what standard deviation do you expect for the 6,000 sample means? Is the histogram normal?</p>
${SOL('Solution','μ = −55 − 17.5 + 0 + 1 + 2 + 1.5 = <b>−68</b>.<br>E(X²) = 5,500 + 875 + 0 + 50 + 200 + 225 = 6,850. σ = √(6,850 − 4,624) = √2,226 = <b>47.1805</b>.<br>Mean of the means ≈ <b>−68</b>; standard deviation ≈ 47.1805 ÷ √10 = <b>14.9198</b>.<br>The histogram is <b>not</b> normal: n = 10 is too small for such a skewed population. It is still skewed to the right.')}
<h3 class="ex-h">2. More samples or larger samples?</h3><p>To make the histogram more normal, do you draw 60,000 samples of size 10, or 6,000 samples of size 100?</p>
${SOL('Solution','<b>6,000 samples of size 100</b>. The number of samples only makes the histogram smoother. The size n makes it narrower (SE = 4.72) and closer to a normal distribution.')}
<h3 class="ex-h">3. Halve the error</h3><p>With n = 400 the standard error is 0.6. Which n gives 0.3?</p>
${SOL('Solution','SE is divided by 2, so n is multiplied by 2² = 4: <b>n = 1,600</b>.')}
<h3 class="ex-h">4. A poll</h3><p>In a random sample of 600 voters, 48% support a project. 95% interval?</p>
${SOL('Solution','SE = √(0.48 × 0.52 ÷ 600) = 0.0204. Margin = 1.96 × 0.0204 = 0.0400. Interval: <b>44.0% to 52.0%</b>. The project may have a majority: the poll does not decide.')}
<h3 class="ex-h">5. Sample size</h3><p>How many people for a margin of ± 2 points at 95%, with p unknown?</p>
${SOL('Solution','Take the worst case p = 0.5: n = 1.96² × 0.25 ÷ 0.02² = <b>2,401</b>.')}`)],
flashcards:[
K('Notions','Parameter or statistic?','Parameter: population. Statistic: sample.'),
K('Notions','Symbols of the two means?','μ for the population, x̄ for the sample.'),
K('Notions','What is the sampling distribution of the mean?','The distribution of x̄ over all possible samples of size n.'),
K('Notions','STDEV.P or STDEV.S?','P: whole population · S: sample (n − 1).'),
K('CLT','What does the CLT say?','For a large n, x̄ is approximately normal, whatever the population.'),
K('CLT','Mean of the sample means?','μ'),
K('CLT','Standard error?','σ ÷ √n'),
K('CLT','What needs a large n?','Only the <b>normal shape</b>.'),
K('CLT','Does the CLT make the data normal?','<b>No</b>, only the sample means.'),
K('CLT','n × 4: standard error?','Divided by 2.'),
K('Percentages','Standard error of a proportion?','√[p(1 − p) ÷ n]'),
K('Margin','Margin of error?','z × SE, with z = 1.96 at 95%.'),
K('Margin','Smaller margin: which sample?','A <b>larger</b> sample.'),
K('Margin','Higher confidence: which margin?','A larger margin.'),
K('Margin','Does the margin include the bias?','<b>No</b>, only chance.')],
S:[
{name:'Part 1',desc:'Sampling distribution',q:[
Q('σ = 20 and n = 100. Standard error?',['0.2','2','5','10'],1,'20 ÷ 10.',2),
Q('The mean of all possible sample means is:',['x̄','μ','σ/√n','0'],1),
Q('X is 0 or 10 with probability 0.5 each. For n = 25, the standard error is:',['0.2','1','2','5'],1,'σ = 5, then 5 ÷ 5.',1),
Q('n goes from 100 to 900. The standard error is:',['divided by 3','divided by 9','multiplied by 3','unchanged'],0),
Q('The average age of 500 people drawn at random is:',['a parameter','a statistic','a population','a standard error'],1),
Q('The distribution of one large random sample looks like:',['a normal distribution, always','the population','the sampling distribution of the mean','a uniform distribution'],1)]},
{name:'Part 2',desc:'Central limit theorem',q:[
Q('The CLT concerns the distribution of:',['the population','one sample','the sample means','the outliers'],2),
Q('The population is very skewed and n = 5. The sample means are:',['exactly normal','still skewed','uniform','all equal'],1),
Q('To make the sample means closer to normal, increase:',['the number of samples','the size of each sample','the mean','the number of classes'],1),
Q('μ = 50, σ = 12, n = 36. About 95% of the sample means are between:',['26 and 74','38 and 62','46 and 54','49 and 51'],2,'50 ± 1.96 × 2.'),
Q('Which statement holds for every n?',['x̄ is normal','E(x̄) = μ','x̄ = μ','SE = σ'],1),
Q('μ = 0.57, σ = 0.919, n = 80. Standard error?',['0.0115','0.103','0.57','0.919'],1,'',.103)]},
{name:'Part 3',desc:'Margin of error',q:[
Q('p = 0.2 and n = 100. Standard error of the proportion?',['0.002','0.04','0.16','0.4'],1,'√(0.16 ÷ 100).',.04),
Q('A smaller margin of error requires:',['a smaller sample','a larger sample','a higher confidence level','a larger population'],1),
Q('60% ± 4 points means that the interval is:',['56% to 64%','58% to 62%','60% to 64%','57.6% to 62.4%'],0),
Q('At 99% instead of 95%, the margin is:',['smaller','the same','larger','zero'],2,'z goes from 1.96 to 2.576.'),
Q('52% against 48%, margin ± 3 points. You conclude:',['the first wins','no clear winner','the second wins','the poll is false'],1),
Q('A huge online poll with volunteers has a tiny margin. The result is:',['reliable','possibly biased','exact','normal'],1)]},
{name:'Final MCQ',desc:'The whole chapter',q:[
Q('Which one is a parameter?',['x̄','s','μ','n'],2),
Q('σ = 45 and SE = 3. What is n?',['15','45','135','225'],3,'(45 ÷ 3)².',225),
Q('The sampling distribution of the mean becomes narrower when:',['n rises','σ rises','more samples are drawn','μ falls'],0),
Q('The CLT needs:',['a normal population','a random sample with a large enough n','a population without outliers','a mean of zero'],1),
Q('6,000 samples of size 100 from a population with μ = −68. The mean of the means is about:',['−680','−68','−6.8','0'],1,'',-68),
Q('In Excel, the standard deviation of a sample is:',['STDEV.P','STDEV.S','AVERAGE','QUARTILE.INC'],1),
Q('p = 0.5, n = 400, 95%. Margin of error?',['± 1.2 points','± 2.5 points','± 4.9 points','± 9.8 points'],2,'1.96 × 0.025.',4.9),
Q('The margin of error measures:',['chance only','bias only','typing errors','the size of the population'],0)]}]
}});

/* ================= Chapter 5 ================= */
A.MK('fakestats-5','Chapter 5','Random samples and selection bias',()=>({id:'fks5',
sections:[
{id:'rep',title:'A representative sample',html:`
<div class="def">A sample is <b>representative</b> when its characteristics are close to those of the population.</div>
<p>A school has 50% girls and 50% boys. A sample with 90% boys cannot tell you what the whole school thinks.</p>
<p>The required <b>size</b> grows with the confidence level and when you want a <b>smaller</b> margin of error; for small populations, it also depends on the number of people (<a href="#fakestats-4">Chapter 4</a>).</p>
${KEEP('Quality before quantity','A small random sample is better than an enormous biased one. More data does not remove a bias.')}`},
{id:'met',title:'Three ways to draw a random sample',html:`
${T(['Method','How','Example','Point to watch'],[['<mark class="k">Simple random</mark>','every individual has the <b>same chance</b>, every group of n too','draw 80 companies out of 5,012 with <code>RAND()</code>','small groups can be missed by chance'],['<mark class="k">Systematic</mark>','order the list, choose a random start, then take one in every k','5,012 ÷ 80 ≈ 62: start at 17, then 79, 141…','a list with a regular cycle'],['<mark class="k">Stratified</mark>','cut the population into groups (strata), then draw at random <b>in each group</b>','40 men and 40 women, or by region','you must know the group of everyone']])}
${F('step k = N ÷ n','systematic sampling: 5,012 ÷ 80 = 62.65, so one company in 62')}
${T(['Simple random sample','Advantages and limits'],[['<b>+</b>','easy to understand; no selection bias if everyone answers; the CLT applies'],['<b>−</b>','needs a complete list of the population; can be long and expensive; may miss a small group']])}`},
{id:'big',title:'What happens without chance: 5,012 companies',html:`
<p>The mean revenue is <b>31.2 million</b>, the median 10.3 million. You need 80 companies.</p>
${T(['Choice of the 80 companies','What happens'],[['The first 80 of the file, sorted by revenue','mean of <b>482 million</b>, more than 15 times too high'],['80 companies drawn at random','a mean that varies around 31.2 million, without a systematic error']])}
<p>As a few giants pull the mean, two random samples can still give quite different means. The median is more stable.</p>
${TRAP('The top of a list is not a sample','Files are almost always sorted by date, name or size. “The first 100 lines” is a biased choice.')}`},
{id:'bias',title:'Selection biases',html:`
<div class="def">There is a <b>selection bias</b> when some individuals are <mark class="k">more likely</mark> to be in the sample than others, and this is linked to the answer.</div>
${T(['Bias','What happens','Example'],[['<mark class="k">Undercoverage</mark>','part of the population <b>cannot</b> be selected','an online survey misses people without internet'],['<mark class="k">Self-selection</mark>','people <b>choose</b> to take part','book ratings: mostly those who loved or hated it'],['<mark class="k">Nonresponse</mark>','selected people <b>do not answer</b>, and they are different','busy people do not answer a survey on work time'],['<mark class="k">Survivorship</mark>','only the “survivors” are observed','studying successful start-ups and forgetting those that closed'],['<mark class="k">Attrition</mark>','people <b>leave</b> during the study','patients who feel bad stop the treatment']])}
<p>Another problem has nothing to do with selection. <b>Response bias</b>: people answer, but not the truth, because the question is sensitive or leading.</p>
${TRAP('Nonresponse, attrition, self-selection','Not selected but volunteer: self-selection. Selected and never answered: nonresponse. Started, then left: attrition.')}`},
{id:'sal',title:'Case: 88,082 salaried people in France',html:`
<p>Compare the whole file with several ways to choose a part of it.</p>
${T(['','Average age','Women','≥ €50,000','&lt; €10,000'],[['<b>Population</b> (88,082)','42.12','53.5%','7.8%','18.0%'],['Random sample 1','42.10','53.2%','7.5%','17.7%'],['Random sample 2','42.24','53.1%','8.2%','17.8%'],['Only Île-de-France (17,824)','41.88','54.6%','<b>12.4%</b>','16.8%'],['Only full time (66,227)','41.63','<b>48.0%</b>','10.0%','<b>8.0%</b>']])}
<ul><li>The <b>random</b> samples are close to the population on every line.</li><li><b>Île-de-France</b> has too many high salaries.</li><li><b>Full time</b> loses women, who work part time more often, and low salaries.</li></ul>
<p>The two last groups are very large, 17,824 and 66,227 people, and yet they are biased. Size does not help.</p>`},
{id:'quiz',title:'Seven situations',html:`
${T(['Situation','Problem'],[['Online poll on voting intentions','people without internet are missed (undercoverage), and volunteers answer (self-selection)'],['Survey on literacy sent by e-mail; people over 60 do not receive it','undercoverage'],['Opinion on frozen pizza, asked to people who buy it every week','the others are excluded: undercoverage'],['“Average salary of the French”, measured on people who work','people without a job are excluded; correct only if the population is “people who work”'],['Optional ratings of a book','self-selection'],['Online survey about homework, few students answer','nonresponse: students who do not work much answer less'],['Survey on absenteeism in class on a Thursday at 8 AM','the absent students are precisely those who are missing: undercoverage']])}
${KEEP('How to answer','1. Define the <b>population</b>. 2. Say <b>who is missing</b>. 3. Explain in which <b>direction</b> the result is wrong. The name of the bias comes last.')}`}],
diagrams:`
<div class="dg"><h3>At which step does the bias appear?</h3><p class="hint">Follow the individual.</p><ol class="steps"><li><b>In the list?</b><small>no: undercoverage</small></li><li><b>Chosen at random?</b><small>no: self-selection</small></li><li><b>Did they answer?</b><small>no: nonresponse</small></li><li><b>The truth?</b><small>no: response bias</small></li><li><b>Until the end?</b><small>no: attrition</small></li></ol></div>
<div class="dg"><h3>Three methods in a picture</h3><p class="hint">Dark dots are chosen.</p>${(()=>{const row=(y,t,f)=>tx(8,y+4,t,'n',' style="text-anchor:start"')+Array.from({length:24},(_,i)=>'<circle class="b'+(f(i)?' h':'')+'" cx="'+(118+i*17+(t==='Stratified'?Math.floor(i/8)*8:0))+'" cy="'+y+'" r="6"/>').join('');return svg(545,140,row(26,'Simple',i=>[2,3,9,14,16,22].includes(i))+row(68,'Systematic',i=>i%4===2)+row(110,'Stratified',i=>[1,6,8,13,18,23].includes(i)),'Simple, systematic and stratified sampling')})()}<p>Stratified: two individuals at random in each of the three groups.</p></div>
<div class="dg"><h3>Bias or chance?</h3><p class="hint">Two different errors.</p><div class="ipo"><div class="node"><b>Sampling error</b><small>chance · smaller with a larger n</small></div><div class="arrow">≠</div><div class="node acc"><b>Bias</b><small>bad method · a larger n changes nothing</small></div></div></div>`,
extraTabs:[
TRI([{title:'Which bias?',cats:['Undercoverage','Self-selection','Nonresponse','Survivorship','Attrition'],items:[{t:'A call by landline misses young people',c:0},{t:'“Vote on our website!”',c:1},{t:'Only 12% of the selected clients send the form back',c:2},{t:'“Billionaires left school, so leave school”',c:3},{t:'Half of the participants leave a 12-month diet',c:4},{t:'The returns of funds that still exist today',c:3},{t:'Comments on a restaurant site',c:1},{t:'A list of clients without the newest ones',c:0}]},
{title:'Which sampling method?',cats:['Simple random','Systematic','Stratified','Not random'],items:[{t:'One client in 50 on the list, random start',c:1},{t:'20 students drawn at random in each year',c:2},{t:'100 numbers drawn by computer among all the clients',c:0},{t:'The first 100 people who enter the shop',c:3},{t:'The 80 largest companies',c:3}]},
{title:'Would a larger sample solve the problem?',cats:['Yes, it helps','No'],items:[{t:'Two random samples of 20 give different means',c:0},{t:'Only volunteers answer',c:1},{t:'People over 60 are not on the list',c:1},{t:'The margin of error of a random poll is too large',c:0}]}],'Sorting & matching'),
APPTAB('Exercises from the second session and the revision documents.',`
<h3 class="ex-h">1. 80 companies out of 5,012</h3><p>Describe how you draw a systematic sample. Why not take the first 80?</p>
${SOL('Solution','Step: 5,012 ÷ 80 = 62.65, so k = <b>62</b>. Draw a start at random between 1 and 62, for example 17, then take 17, 79, 141… until you have 80 companies. The first 80 are the largest because the file is sorted: their mean is 482 million against 31.2 million for all the companies.')}
<h3 class="ex-h">2. The three questions</h3><p>A brand asks its online followers if they like its new product: 92% say yes. Criticise.</p>
${SOL('Solution','<b>Population</b>: all the possible customers. <b>Missing</b>: people who do not follow the brand, or do not use the internet (undercoverage), and followers who did not feel like answering (self-selection). <b>Direction</b>: followers already like the brand, so 92% is probably too high.')}
<h3 class="ex-h">3. Absenteeism</h3><p>A school measures absenteeism by asking the students in class on Thursday at 8 AM. Which direction is the error?</p>
${SOL('Solution','The students who are often absent are less likely to be there. The survey <b>underestimates</b> absenteeism. Use the attendance lists, or draw students at random from the complete list.')}
<h3 class="ex-h">4. Survivorship</h3><p>“The 50 funds of our bank that are at least ten years old gained 9% a year.” What is hidden?</p>
${SOL('Solution','The bad funds were closed before ten years and are not counted. The mean of the <b>survivors</b> is higher than the mean of all the funds that existed ten years ago.')}
<h3 class="ex-h">5. Sensitive question</h3><p>“Do you cheat in exams?” Everybody answers, and 2% say yes. Which bias?</p>
${SOL('Solution','<b>Response bias</b>, not nonresponse: everybody answered, but many do not tell the truth. An anonymous form reduces the problem.')}
<h3 class="ex-h">6. Stratified sample</h3><p>A company has 600 workers, 300 employees and 100 managers. Draw 50 people with the same proportions.</p>
${SOL('Solution','50 ÷ 1,000 = 5% of each group: <b>30 workers, 15 employees and 5 managers</b>, each time drawn at random. A simple random sample could contain only one manager by chance.')}`)],
flashcards:[
K('Sample','What is a representative sample?','Its characteristics are close to those of the population.'),
K('Sample','Large biased sample or small random one?','The small <b>random</b> one.'),
K('Methods','Simple random sampling?','Every individual has the same chance to be chosen.'),
K('Methods','Systematic sampling?','Random start, then one individual in every k.'),
K('Methods','Step k?','N ÷ n'),
K('Methods','Stratified sampling?','A random draw <b>inside each group</b>.'),
K('Bias','Undercoverage?','Part of the population cannot be selected.'),
K('Bias','Self-selection?','People choose to take part.'),
K('Bias','Nonresponse?','Selected people do not answer.'),
K('Bias','Survivorship?','Only those who “survived” are observed.'),
K('Bias','Attrition?','Participants leave during the study.'),
K('Bias','Response bias?','People answer, but not the truth.'),
K('Bias','Does a larger sample remove a bias?','<b>No</b>.'),
K('Method','Three steps to criticise a sample?','Define the population · who is missing? · in which direction is the error?')],
S:[
{name:'Part 1',desc:'Sampling methods',q:[
Q('N = 3,000 and n = 150. Systematic step?',['15','20','150','450'],1,'',20),
Q('Drawing 30 people at random in each region is:',['simple random','systematic','stratified','self-selection'],2),
Q('In a simple random sample:',['everyone has the same chance','volunteers are chosen','groups are balanced exactly','the list is sorted'],0),
Q('A systematic sample starts at 8 with a step of 25. The third individual is:',['33','50','58','75'],2,'8, 33, 58.',58),
Q('Which one is <b>not</b> a random sample?',['80 numbers from RAND()','One client in 40, random start','The first 80 lines of the file','Ten people drawn in each group'],2),
Q('800 workers and 200 managers. Proportional stratified sample of 50. Managers?',['5','10','20','25'],1,'5% of 200.',10)]},
{name:'Part 2',desc:'Selection biases',q:[
Q('Optional ratings on an online shop:',['Attrition','Self-selection','Survivorship','No bias'],1),
Q('Selected clients do not send the form back:',['Nonresponse','Undercoverage','Survivorship','Response bias'],0),
Q('A study of planes that came back from the war forgets those that crashed:',['Attrition','Nonresponse','Survivorship','Self-selection'],2),
Q('A survey by e-mail does not reach people over 60:',['Undercoverage','Response bias','Attrition','Self-selection'],0),
Q('40% of the patients leave the study after three months:',['Undercoverage','Attrition','Self-selection','Response bias'],1),
Q('People say that they read more books than they really do:',['Nonresponse','Undercoverage','Response bias','Survivorship'],2)]},
{name:'Final MCQ',desc:'The whole chapter',q:[
Q('A poll of 2 million volunteers is worse than a random poll of 1,000 people because:',['it is too expensive','it is biased','its margin is too large','it has outliers'],1),
Q('You keep only full-time employees. The share of low salaries:',['rises','falls','does not change','becomes negative'],1),
Q('A sampling error:',['comes from a bad list','comes from chance','never exists','is a lie'],1),
Q('Asking weekly buyers if they like frozen pizza gives a result that is:',['too high','too low','exact','impossible to discuss'],0),
Q('To be sure to have small groups in the sample, choose:',['a simple random sample','a stratified sample','the first lines','volunteers'],1),
Q('Before you name a bias, you should first:',['calculate the mean','define the population','draw a graph','delete the outliers'],1),
Q('“All the successful founders I met worked at night.” Main problem?',['Survivorship','Attrition','Systematic sampling','Scale'],0),
Q('The mean revenue of the 80 largest companies is used for all 5,012. The estimate is:',['too low','too high','correct','random'],1)]}]
}));

/* ================= Chapter 6 ================= */
A.MK('fakestats-6','Chapter 6','The Excel case study',()=>({id:'fks6',
sections:[
{id:'plan',title:'A method for any dataset',html:`
<ol class="steps"><li><b>Look</b><small>one line = who? units? size?</small></li><li><b>Type</b><small>of each variable</small></li><li><b>Clean</b><small>errors and outliers</small></li><li><b>Describe</b><small>tables, mean, median</small></li><li><b>Compare</b><small>cross tables, conditional means</small></li><li><b>Conclude</b><small>one careful sentence</small></li></ol>
<p>The course trains on a small file, <b>Bank</b>: 47 clients, with their number of defaults, their capital, their risk class (A, B, C), and yes/no variables such as “has savings” and “is a multi-borrower”.</p>`},
{id:'type',title:'The type of variable decides everything',html:`
${T(['Type','Example','Table','Graph','Summary'],[['<mark class="k">Qualitative</mark>','risk class','frequencies','bars or pie','most frequent category'],['<mark class="k">Discrete</mark>','number of defaults: 0, 1, 2, 3','frequencies of each value','bars','mean, median'],['<mark class="k">Continuous</mark>','capital','frequencies by <b>classes</b>','histogram, boxplot','mean, median, SD, quartiles']])}
${TRAP('A code is not a quantity','A region coded 1 to 13 is qualitative. Its “average” has no meaning.')}`},
{id:'piv',title:'Frequencies with a pivot table',html:`
<ol><li>Click in the data, then <b>Insert &gt; PivotTable</b>.</li><li>Put the variable in <b>Rows</b> and an identifier in <b>Values</b>, with the function <b>Count</b>.</li><li>For percentages: right click on a value, <b>Show Values As &gt; % of Column Total</b>.</li><li>For a continuous variable: right click on a row label, <b>Group</b>, then choose the start and the width of the classes.</li></ol>
${T(['Number of defaults','Clients','Frequency'],[['0','31','0.6596'],['1','9','0.1915'],['2','4','0.0851'],['3','3','0.0638'],['<b>Total</b>','<b>47</b>','<b>1</b>']])}
${T(['Capital (classes of 50,000)','0–50','50–100','100–150','150–200','200–250','250–300','300–350'],[['Clients','22','15','1','2','3','3','1']])}
${TRAP('Count, not Sum','If the variable contains numbers, Excel proposes the <b>sum</b>. Change it: <b>Value Field Settings &gt; Count</b>.')}`},
{id:'cross',title:'Cross tables: which percentage?',html:`
<p>Do clients with savings have fewer defaults?</p>
${T(['','Savings: yes','Savings: no','Total'],[['No default','26','5','31'],['At least one default','8','8','16'],['<b>Total</b>','<b>34</b>','<b>13</b>','<b>47</b>']])}
${T(['Percentage','Question','Result'],[['<b>By row</b>','among clients without default, how many have savings?','26/31 = <b>83.9%</b> (with default: 8/16 = 50.0%)'],['<b>By column</b>','among clients with savings, how many default?','8/34 = <b>23.5%</b> (without savings: 8/13 = 61.5%)'],['<b>Of the total</b>','how many clients have savings and a default?','8/47 = 17.0%']])}
${KEEP('Percentage inside the groups that you compare','To compare savers with non-savers, each of these two groups must add up to 100%.')}
<p>Another table: 9 of the 38 multi-borrowers default (<b>23.7%</b>), against 7 of the 9 other clients (<b>77.8%</b>). It is surprising, but the second group has only <b>9 people</b>: do not generalise.</p>`},
{id:'cond',title:'Conditional means',html:`
<p>Put a category in <b>Rows</b> and the quantity in <b>Values</b> with the function <b>Average</b>. The same result with a formula: <code>AVERAGEIF</code>.</p>
${T(['Group','Clients','Mean capital'],[['No default','31','71,655.19'],['At least one default','16','<b>93,500.38</b>'],['All','47','79,091.85']])}
<p>Do rich clients default more? Be careful. The two groups contain outliers, for example 325,000 in the group with defaults. The median of this group is ${n(S.q([7851,21541,23212,25410,36541,45687,46251,55658,74855,75454,95421,96253,126987,183654,256231,325000],.5))}, far below its mean.</p>
${F('overall mean = weighted mean of the group means','(31 × 71,655.19 + 16 × 93,500.38) ÷ 47 = 79,091.85')}
${EX('A larger file: 12,797 companies','The average of one financial ratio is 0.0334 in industry (6,115 companies) and 0.0144 elsewhere (6,681). The medians are 0.0500 and 0.0103. Mean and median agree: industry is higher. In industry the mean is below the median, so a few very low values pull it down.')}`},
{id:'func',title:'Useful functions',html:`
${T(['Need','Excel function'],[['Mean, median','<code>AVERAGE</code>, <code>MEDIAN</code>'],['Quartiles','<code>QUARTILE.INC(range, 1)</code>, then 3'],['Standard deviation','<code>STDEV.S</code> (sample), <code>STDEV.P</code> (population)'],['Count with conditions','<code>COUNTIF</code>, <code>COUNTIFS</code>'],['Mean with a condition','<code>AVERAGEIF(range, criterion, average_range)</code>'],['Weighted mean','<code>SUMPRODUCT(values, weights) / SUM(weights)</code>'],['Geometric mean','<code>GEOMEAN</code> of the factors (1 + r), then − 1'],['Correlation','<code>CORREL</code>'],['Mark the outliers','<code>=IF(OR(B2&lt;low, B2&gt;high), "outlier", "")</code>'],['Random sample','<code>RAND()</code> in a new column, paste as values, sort, keep the first n lines']])}
${TRAP('RAND changes all the time','Copy the column and <b>paste as values</b> before you sort. Otherwise you cannot find the same sample again.')}
${TRAP('GEOMEAN refuses negative numbers','Do not give it the returns. Give it 1 + r: 1.05, 1.10, 0.50…')}`},
{id:'write',title:'Write the conclusion',html:`
<p>A good answer has three parts: the <b>number</b>, its <b>meaning</b> in the context, and its <b>limit</b>.</p>
${EX('Example','“61.5% of the clients without savings have at least one default, against 23.5% of the clients with savings. Defaults are therefore more frequent among clients without savings. The sample is small (13 clients without savings), and the link does not prove a cause: income may explain both.”')}
${KEEP('Rounding','Keep four decimals in your answers, for example 0.6596, unless the question says otherwise, and round only at the end.')}`}],
diagrams:`
<div class="dg"><h3>Which pivot table?</h3><p class="hint">Start from the question.</p>${T(['Question','Rows','Columns','Values'],[['How many clients in each risk class?','risk','—','count'],['Do savers default less?','savings','default','count, % of row total'],['Is the capital higher with defaults?','default','—','average of the capital'],['How is the capital distributed?','capital, grouped','—','count']])}</div>
<div class="dg"><h3>Capital of the 47 clients</h3><p class="hint">Classes of 50,000: most clients on the left, a long tail on the right.</p>${BARS(['0','50','100','150','200','250','300'],[22,15,1,2,3,3,1],0,24,'Histogram of the capital',{full:1,w:480,f:v=>g(v,0),x:'start of the class, in thousands'})}</div>
<div class="dg"><h3>Clean the data</h3><p class="hint">Before any calculation.</p><ol class="steps"><li><b>Sort</b><small>look at both ends</small></li><li><b>Limits</b><small>Q1 − 1.5 IQR, Q3 + 1.5 IQR</small></li><li><b>Error or real?</b><small>is it possible?</small></li><li><b>Decide</b><small>and write it down</small></li></ol></div>`,
extraTabs:[
TRI([{title:'Type of variable?',cats:['Qualitative','Discrete','Continuous'],items:[{t:'Risk class A, B, C',c:0},{t:'Number of defaults',c:1},{t:'Capital in euros',c:2},{t:'Postcode',c:0},{t:'Number of children',c:1},{t:'Weight of a parcel',c:2},{t:'Has savings: yes or no',c:0}]},
{title:'Which function?',cats:['QUARTILE.INC','COUNTIFS','AVERAGEIF','GEOMEAN','SUMPRODUCT'],items:[{t:'Find the limits for the outliers',c:0},{t:'Number of clients in class A with savings',c:1},{t:'Mean capital of the clients in class B',c:2},{t:'Average growth of a price',c:3},{t:'Mean with weights',c:4}]},
{title:'Row or column percentage? (rows: savings, columns: default)',cats:['% of row total','% of column total','% of grand total'],items:[{t:'Share of savers who default',c:0},{t:'Share of defaulting clients who have savings',c:1},{t:'Share of all clients who save and default',c:2}]}],'Sorting & matching'),
APPTAB('Do them with the Bank file, then compare. All the results were recalculated from the 47 lines.',`
<h3 class="ex-h">1. Risk classes</h3><p>Frequencies of the classes A, B and C.</p>
${SOL('Solution','A: 25 clients, <b>0.5319</b> · B: 19, <b>0.4043</b> · C: 3, <b>0.0638</b>.')}
<h3 class="ex-h">2. Average number of defaults</h3><p>Calculate it from the frequency table.</p>
${SOL('Solution','(0 × 31 + 1 × 9 + 2 × 4 + 3 × 3) ÷ 47 = 26 ÷ 47 = <b>0.5532</b>.')}
<h3 class="ex-h">3. Outliers of the capital</h3><p>Find the limits and the outliers.</p>
${SOL('Solution','Q1 = 22,376.5, Q3 = 95,441.5, IQR = 73,065. Upper limit = <b>205,039</b>. Five outliers: 212,036; 256,231; 259,641; 265,894; 325,000. No low outlier.')}
<h3 class="ex-h">4. Risk and default</h3><p>In class A, 11 clients out of 25 have at least one default; in class B, 5 out of 19; in class C, 0 out of 3. Comment.</p>
${SOL('Solution','A: <b>44.0%</b>, B: <b>26.3%</b>, C: <b>0%</b>. Defaults are more frequent in class A. The 0% of class C is not reliable: only three clients.')}
<h3 class="ex-h">5. Without the outliers</h3><p>Mean of the capital if you remove the five outliers? What do you conclude?</p>
${SOL('Solution',n(S.mean(D.cap.filter(x=>x<=205039)))+' instead of 79,091.85. Five clients out of 47 change the mean by about a third. They are real clients, so do not delete them: give the <b>median</b>, 54,545.')}
<h3 class="ex-h">6. Two means and a total</h3><p>31 clients have a mean capital of 71,655.19 and 16 of 93,500.38. A colleague averages the two and finds 82,577.79. Correct?</p>
${SOL('Solution','No, the groups have different sizes. Weighted mean: (31 × 71,655.19 + 16 × 93,500.38) ÷ 47 = <b>79,091.85</b>.')}`)],
flashcards:[
K('Variables','Three types of variables?','Qualitative · discrete · continuous.'),
K('Variables','Graph for a continuous variable?','Histogram or boxplot.'),
K('Variables','Is a postcode quantitative?','<b>No</b>, it is a code.'),
K('Pivot table','Frequencies of a variable?','Variable in Rows, <b>Count</b> in Values.'),
K('Pivot table','Percentages?','Show Values As &gt; % of column, row or grand total.'),
K('Pivot table','Continuous variable in Rows?','Right click, <b>Group</b>, choose the width of the classes.'),
K('Pivot table','Conditional mean?','Category in Rows, <b>Average</b> of the quantity in Values.'),
K('Cross table','Which percentage to compare two groups?','Each group must add up to <b>100%</b>.'),
K('Functions','Mean with one condition?','AVERAGEIF'),
K('Functions','Weighted mean?','SUMPRODUCT ÷ SUM of the weights'),
K('Functions','Geometric mean with GEOMEAN?','Use 1 + r, then subtract 1.'),
K('Functions','Draw a random sample?','RAND(), paste as values, sort, keep the first n.'),
K('Conclusion','Three parts of an answer?','Number · meaning · limit.')],
S:[
{name:'Part 1',desc:'Variables and pivot tables',q:[
Q('The number of defaults (0, 1, 2, 3) is:',['qualitative','discrete','continuous','a code'],1),
Q('For the frequencies of a category, the pivot table must use:',['Sum','Average','Count','Max'],2),
Q('31 clients out of 47 have no default. Frequency?',['0.3404','0.6596','0.7381','1.5161'],1,'',.6596),
Q('To put the capital into classes of 50,000, use:',['Group','Filter','Sort','Average'],0),
Q('Best graph for the capital?',['Pie chart','Histogram','Line chart','Map'],1),
Q('The average of postcodes is:',['useful','meaningless','a median','a weighted mean'],1)]},
{name:'Part 2',desc:'Cross tables and functions',q:[
Q('8 of the 34 savers default. Rate?',['17.0%','23.5%','50.0%','61.5%'],1,'',23.5),
Q('Among the 16 clients with a default, 8 have savings. Share?',['17.0%','23.5%','50.0%','83.9%'],2,'',50),
Q('Mean capital of the clients of class B only:',['COUNTIF','AVERAGEIF','MEDIAN','CORREL'],1),
Q('GEOMEAN must receive:',['the returns r','the factors 1 + r','the prices only','the squares'],1),
Q('Q1 = 100 and Q3 = 180. Which test marks the high outliers?',['value &gt; 180','value &gt; 260','value &gt; 300','value &gt; 420'],2,'180 + 1.5 × 80.'),
Q('Before you sort a RAND column, you should:',['delete it','paste it as values','round it','group it'],1)]},
{name:'Final MCQ',desc:'The whole chapter',q:[
Q('40 clients with a mean of 10, 10 clients with a mean of 20. Overall mean?',['12','14','15','16'],0,'600 ÷ 50.',12),
Q('To compare the default rates of men and women, use the percentages:',['inside each sex','of the grand total','inside each default group','of the largest cell'],0),
Q('77.8% of 9 clients default. You should add:',['that it is certain','that the group is very small','that the mean is 9','nothing'],1),
Q('Excel shows the sum of an identifier. You must:',['keep it','change it to Count','change it to Average','delete the table'],1),
Q('The mean of a group is 93,500 and its median 65,257. The group probably has:',['some very large values','some very small values','a symmetric shape','no outlier, for sure'],0),
Q('A good conclusion contains:',['only the number','the number, its meaning and its limit','only an opinion','all the raw data'],1),
Q('For the standard deviation of a sample, use:',['STDEV.S','STDEV.P','VAR.P','CORREL'],0),
Q('26 defaults in total for 47 clients. Mean?',['0.3404','0.5532','1.8077','2.6'],1,'',.5532)]}]
}));

/* ================= Toolkit ================= */
A.MK('fakestats-ex','Toolkit','Formulas, model answers and lexicon',()=>({id:'fksx',
sections:[
{id:'for',title:'All the formulas',html:`
${T(['Name','Formula','Chapter'],[['Visual ratio of two bars','(b − start) ÷ (a − start)','1'],['Rate per 10,000','cases ÷ population × 10,000','1'],['Weighted mean','Σ (weight × value)','2'],['Interquartile range','IQR = Q3 − Q1','2'],['Limits for outliers','Q1 − 1.5 IQR and Q3 + 1.5 IQR','2'],['Limits for extreme values','Q1 − 3 IQR and Q3 + 3 IQR','2'],['Geometric mean of returns','[(1 + r₁) … (1 + r<sub>n</sub>)]<sup>1/n</sup> − 1','2'],['The same with prices','(last ÷ first)<sup>1/n</sup> − 1','2'],['Overall rate','Σ (share of the group × rate of the group)','3'],['Mean of a discrete variable','μ = Σ x p','4'],['Standard deviation','σ = √(Σ x² p − μ²)','4'],['Standard error','σ ÷ √n','4'],['Standard error of a proportion','√[p(1 − p) ÷ n]','4'],['Margin of error at 95%','1.96 × standard error','4'],['Step of a systematic sample','k = N ÷ n','5']])}`},
{id:'words',title:'From the words of the question to the tool',html:`
${T(['You read…','You think of…'],[['“What is wrong with this graph?”','the three families: drawing, scale, message'],['“average return”, “average growth”','geometric mean'],['groups of different sizes','weighted mean'],['“typical” value, salaries, capital','median'],['“A is better in each group”','Simpson’s paradox, then the hidden variable'],['“r = 0.9, so…”','correlation is not causation'],['“the means of 6,000 samples”','centre μ, spread σ/√n, shape by the CLT'],['“volunteers”, “online”, “who answered”','selection bias'],['“those who are still there”','survivorship bias']])}`},
{id:'model',title:'Model answers',html:`
${EX('A misleading graph','“The graph belongs to the family of <b>distorted scales</b>: the axis starts at 18. The real ratio is 1.13, but the second bar looks 2.45 times taller. The axis should start at zero.”')}
${EX('An outlier','“Q3 + 1.5 IQR = 205,039. The value 212,036 is above this limit, so it is an <b>outlier</b>. It is a possible amount, therefore a real value: I keep it and I use the median.”')}
${EX('A return','“The arithmetic mean (+1%) ignores compounding. The geometric mean is <b>−3.62%</b>: $1,000 became $831.60.”')}
${EX('Simpson’s paradox','“A is better for small stones and for large stones, but worse overall. The <b>size of the stone</b> affects the success and is not distributed equally: 75% of A’s patients had large stones, against 23% for B. I recommend A.”')}
${EX('A histogram of sample means','“The histogram shows the <b>sampling distribution of the mean</b>. It is centred on μ = −68 and its standard deviation is 47.18 ÷ √10 = 14.92. It is still skewed, because n = 10 is too small for the central limit theorem.”')}
${EX('A biased sample','“The population is all the students. The absent students cannot answer: this is <b>undercoverage</b>. The survey underestimates absenteeism.”')}`},
{id:'mis',title:'Points to correct in the documents',html:`
${T(['Document','Correction'],[['Linked article on representative samples','it says that a smaller margin of error needs a smaller sample. It is the <b>opposite</b>: a smaller margin needs a <b>larger</b> sample.'],['Linked article on Simpson’s paradox','it writes 79% for treatment A. 273 ÷ 350 = <b>78%</b>.'],['Revision exercise on 12,797 companies','the text gives a sample size of 102, then speaks of 100 observations. With 102 the standard error is 0.0495; with 100 it is 0.0500.']])}`},
{id:'more',title:'To go further',html:`
<ul><li><a href="https://www.tylervigen.com/spurious-correlations" target="_blank" rel="noopener">Spurious Correlations</a>, the source of the absurd correlations of Chapter 3.</li>
<li><a href="https://scienceetonnante.com/2013/04/29/le-paradoxe-de-simpson/" target="_blank" rel="noopener">Le paradoxe de Simpson</a>, Science étonnante (in French).</li>
<li><a href="https://www.statology.org/representative-sample/" target="_blank" rel="noopener">Representative samples</a>, Statology (read it with the correction above).</li></ul>`},
{id:'lex',title:'English–French lexicon',html:`
${T(['English','French'],[['average, mean','moyenne'],['median','médiane'],['weighted mean','moyenne pondérée'],['geometric mean','moyenne géométrique'],['standard deviation','écart-type'],['standard error','erreur-type (écart-type de la moyenne)'],['quartile, interquartile range','quartile, écart interquartile'],['outlier','valeur aberrante ou atypique'],['boxplot','boîte à moustaches'],['skewed to the right','étalé à droite'],['robust','robuste, peu sensible aux valeurs extrêmes'],['misleading','trompeur'],['truncated axis','axe tronqué'],['cherry picking','choix des seules données favorables'],['spurious correlation','corrélation fallacieuse'],['confounding variable','facteur de confusion'],['sample, sampling','échantillon, échantillonnage'],['survey, poll','enquête, sondage'],['margin of error','marge d’erreur'],['central limit theorem','théorème central limite'],['selection bias','biais de sélection'],['undercoverage','défaut de couverture'],['self-selection','autosélection'],['survivorship bias','biais du survivant'],['nonresponse','non-réponse'],['attrition','attrition, abandon en cours d’étude'],['pivot table','tableau croisé dynamique'],['default','défaut de paiement'],['savings','épargne']])}`}],
diagrams:`
<div class="dg"><h3>Five questions for any statistic</h3><p class="hint">From the newspaper to the board meeting.</p><ol class="steps"><li><b>Who?</b><small>source and interest</small></li><li><b>On whom?</b><small>population, sample, missing people</small></li><li><b>How calculated?</b><small>mean, median, weights</small></li><li><b>How drawn?</b><small>axis, type of graph</small></li><li><b>So what?</b><small>cause or simple link?</small></li></ol></div>
<div class="dg"><h3>Chance, bias, presentation</h3><p class="hint">Three sources of error, three remedies.</p>${T(['Source','Remedy'],[['Chance','a larger random sample'],['Bias','a better way to choose the individuals'],['Presentation','the right average, an honest graph, the groups shown']])}</div>`,
extraTabs:[FKS.AVG(),FKS.RET(),FKS.SIMP(),FKS.CLT(),FKS.MOE()],
flashcards:[
K('Reflex','“Average growth”?','Geometric mean.'),
K('Reflex','“Typical salary”?','Median.'),
K('Reflex','“Better in each group”?','Simpson’s paradox: find the hidden variable.'),
K('Reflex','“r = 0.95, so”?','Correlation is not causation.'),
K('Reflex','“Online survey”?','Undercoverage and self-selection.'),
K('Reflex','Bars that start at 95?','Distorted scale, exaggerated difference.'),
K('Formula','Outlier limits?','Q1 − 1.5 IQR · Q3 + 1.5 IQR'),
K('Formula','Standard error?','σ ÷ √n'),
K('Formula','Standard error of a proportion?','√[p(1 − p) ÷ n]'),
K('Formula','Geometric mean from two prices?','(last ÷ first)<sup>1/n</sup> − 1'),
K('Formula','Margin of error at 95%?','1.96 × SE'),
K('Vocabulary','“Default” in a bank file?','Défaut de paiement.')],
S:[
{name:'Choose the tool',desc:'Which method for which question?',q:[
Q('“Average yearly return of a fund over ten years”:',['Arithmetic mean','Geometric mean','Median','Mode'],1),
Q('“Overall success rate from the rates of five unequal groups”:',['Weighted mean','Simple mean','Median','Range'],0),
Q('“Is 90.23 abnormal among these prices?”:',['Standard error','Boxplot rule','Correlation','CLT'],1),
Q('“How far can the sample mean be from μ?”:',['Standard error','Quartiles','Geometric mean','Visual ratio'],0),
Q('“The bars exaggerate the difference”:',['Weighted mean','Visual ratio','Systematic step','Margin of error'],1),
Q('“Only satisfied clients answered”:',['Selection bias','Truncated axis','Reverse cause','Compounding'],0)]},
{name:'Quick calculations',desc:'With a simple calculator',q:[
Q('Q1 = 40, Q3 = 60. Upper limit?',['70','80','90','120'],2,'',90),
Q('σ = 30, n = 225. Standard error?',['0.13','2','7.5','15'],1,'',2),
Q('N = 9,000, n = 300. Step?',['3','30','90','300'],1,'',30),
Q('A price goes from 80 to 125 in two years. Yearly growth?',['22.5%','25%','28.1%','56.3%'],1,'√1.5625 − 1.',25),
Q('45 cases for 150,000 people. Rate per 10,000?',['0.3','3','30','33'],1,'',3),
Q('Bars of 104 and 112, axis from 100. Visual ratio?',['1.08','2','3','8'],2,'12 ÷ 4.',3),
Q('60% of clients at 5%, 40% at 10%. Overall?',['6%','7%','7.5%','8%'],1,'3 + 4.',7),
Q('p = 0.1, n = 900. Standard error?',['0.0001','0.01','0.03','0.09'],1,'',.01)]}]
}));

/* ================= QCM blancs ================= */
const FIN=[
{name:'Mock MCQ 1',desc:'11 questions, 6 options, one correct answer',q:[
Q('Which sentence about a graph is correct?',['A graph with true numbers cannot mislead','A bar chart should start at zero','A 3-D effect adds information','A pie chart suits 12 categories','An axis does not need a unit','A line chart is only for categories'],1),
Q('Bars of 60 and 66 on an axis that starts at 57. How many times taller does the second bar look?',['1.1','1.5','2','3','6','9'],3,'9 ÷ 3.',3),
Q('A classic boxplot shows directly:',['the mean and the variance','the median and the quartiles','the standard error','the number of individuals','the correlation','the geometric mean'],1),
Q('Q1 = 15, Q3 = 25. The value 57 is:',['between Q1 and Q3','not an outlier','an outlier but not extreme','an extreme value','the median','certainly an error'],3,'Q3 + 3 IQR = 55.'),
Q('Sales grow by 10%, then 20%, then fall by 25%. Average rate per period?',['5.00%','1.67%','0.00%','−0.33%','−1.00%','−5.00%'],3,'(1.1 × 1.2 × 0.75)<sup>1/3</sup> − 1 = 0.99<sup>1/3</sup> − 1.',-.33),
Q('Default rates are 2%, 14%, 30% and 54% in four groups. The rate of the whole bank is 25%:',['always','if the four groups have the same size','if the first group is the largest','if the median is 25%','never','only with more than 1,000 clients'],1),
Q('Treatment A is better in each group and worse overall. The reason is:',['a rounding error','a sample that is too small','a hidden variable distributed unequally','an outlier','a truncated axis','a geometric mean'],2),
Q('In a simple random sample:',['volunteers are chosen first','every individual has the same chance','each group has the same number of people','one individual in k is taken','the largest individuals are taken','the sample is identical to the population'],1),
Q('σ = 48 and n = 64. Standard deviation of the sample mean?',['0.75','6','8','12','48','384'],1,'48 ÷ 8.',6),
Q('The sampling distribution of the mean is the distribution of:',['the values of the population','the values of one sample','the means of all possible samples of size n','the outliers','the sizes of the samples','the standard deviations'],2),
Q('A study on wealth contacts companies that still exist after 20 years. The bias is:',['attrition','response bias','self-selection','survivorship','nonresponse','no bias'],3)]},
{name:'Mock MCQ 2',desc:'15 questions, all the chapters',q:[
Q('Showing only the three best months of the year is:',['cherry picking','a wrong ratio','a weighted mean','an outlier'],0),
Q('The logo of a company is drawn 2.5 times higher and wider. The area is multiplied by:',['2.5','5','6.25','15.6'],2,'2.5².',6.25),
Q('Which statistic changes the least if the largest salary doubles?',['Mean','Median','Range','Standard deviation'],1),
Q('Values 4, 6, 7, 9, 10, 60. Median and mean?',['8 and 16','7 and 16','8 and 96','9 and 10'],0,'(7 + 9) ÷ 2 and 96 ÷ 6.',8),
Q('$2,000 becomes $2,420 in two years. Yearly return?',['10%','10.5%','21%','4.2%'],0,'√1.21 − 1.',10),
Q('Returns of +30% and −30%. Total result?',['0%','−9%','+9%','−30%'],1,'1.3 × 0.7 = 0.91.',-9),
Q('An error in the file cannot be corrected. A usual solution is:',['delete the variable','use the mean or the median of the variable','use zero','use the largest value'],1),
Q('Two series have r = 0.95. The best conclusion is:',['A causes B','B causes A','they move together; look for a cause','no link'],2),
Q('Group 1: 45/50. Group 2: 30/100. Overall rate?',['50%','60%','65%','75%'],0,'75 ÷ 150.',50),
Q('To divide the standard error by 3, n must be multiplied by:',['3','6','9','27'],2,'',9),
Q('The central limit theorem says that:',['the data becomes normal','the sample means become nearly normal','the outliers disappear','the mean becomes zero'],1),
Q('40% yes among 600 people. Standard error?',['0.0004','0.02','0.04','0.24'],1,'√(0.24 ÷ 600).',.02),
Q('A list of clients does not contain those without an e-mail address. This is:',['undercoverage','attrition','survivorship','response bias'],0),
Q('In a cross table, 18 of the 60 women and 10 of the 40 men are managers. You compare:',['18 with 10','18% with 10%','30% with 25%','64% with 36%'],2,'18/60 and 10/40.',30),
Q('Which change repairs a biased sample?',['A larger sample','A better way to choose the individuals','A 3-D graph','More decimals'],1)]}];
CH['fakestats-final']=function(){const pool=[];M.courses.find(c=>c.id==='fakestats').chapters.forEach(x=>{if(x.final)return;(CH[x.id]().qcmSeries||[]).forEach(s=>s.q.forEach(q=>pool.push({...q,src:x.label})))});SER(FIN).forEach(s=>s.q.forEach(q=>pool.push(q)));return {id:'final-fakestats',onlyQuiz:true,flashcards:[],qcm:[],qcmSeries:FIN,mixPool:pool,mixName:'Random mock MCQ',mixDesc:'20 questions drawn from the '+pool.length+' questions of the course'}};
QX.fakestats={chapters:{},finals:FIN};

/* ================= Fiches « l’essentiel » ================= */
Object.assign(ESS,{
'fakestats-1':{idea:'A graph can be true and still <b>mislead</b>: check the drawing, the <b>axis</b> and what is missing.',blocks:[
{t:'Three families',k:'def',items:[['Accurate but misleading','cherry picking, missing information'],['Distorted scale','no zero, too large, no unit'],['Not accurately drawn','3-D, pictures, sum ≠ 100%']]},
{t:'Truncated axis',k:'list',items:['Visual ratio = (b − start) ÷ (a − start)','19.84% and 22.5%, axis from 18: 2.45 instead of 1.13']},
{t:'Pictures',k:'list',items:['Size × k: area × k²','$41bn and $11.3bn: 3.6 becomes 13']},
{t:'Right chart',k:'tab',head:['Data','Chart'],rows:[['parts of a whole','pie, few slices'],['time','line'],['groups','bars'],['distribution','histogram, boxplot'],['two quantities','scatter plot']]},
{t:'Good graph',k:'flow',items:['Right chart','Zero','Title, units','Source','Simple']},
{t:'Traps',k:'trap',items:['Counts instead of rates','Several answers possible: no pie','A scale too large hides the change']}]},
'fakestats-2':{idea:'The <b>median</b> resists outliers, the <b>weighted mean</b> respects sizes, the <b>geometric mean</b> gives the real growth.',blocks:[
{t:'Which average?',k:'tab',head:['Data','Average'],rows:[['symmetric','mean'],['skewed, outliers','median'],['groups of different sizes','weighted mean'],['successive growth rates','geometric mean']]},
{t:'Boxplot rule',k:'list',items:['IQR = Q3 − Q1','Outlier: beyond 1.5 IQR from the box','Extreme: beyond 3 IQR']},
{t:'Strange value',k:'def',items:[['Error, fixable','correct it'],['Error, not fixable','mean or median'],['Real','keep, robust statistics'],['Outside the population','delete the person']]},
{t:'Geometric mean',k:'list',items:['[(1 + r₁) … (1 + r<sub>n</sub>)]<sup>1/n</sup> − 1','(last ÷ first)<sup>1/n</sup> − 1']},
{t:'Example',k:'list',items:['+5, +10, +20, −50, +20%','Arithmetic +1%, geometric −3.62%','$1,000 → $831.60']},
{t:'Traps',k:'trap',items:['Never average percentages without weights','11 prices = 10 returns','Mean &gt; median: skewed to the right']}]},
'fakestats-3':{idea:'A <b>correlation</b> is not a cause, and an overall result can <b>reverse</b> inside the groups.',blocks:[
{t:'Why are A and B correlated?',k:'list',items:['A → B, or B → A','A third variable Z','Pure chance']},
{t:'To prove a cause',k:'list',items:['Randomised experiment','Otherwise: compare inside sub-groups']},
{t:'Kidney stones',k:'tab',head:['','A','B'],rows:[['Small','93%','87%'],['Large','73%','69%'],['All','78%','<b>83%</b>']]},
{t:'Simpson: two conditions',k:'list',items:['A variable affects the result','It is distributed unequally between the groups']},
{t:'Hidden variables',k:'def',items:[['Kidney stones','size of the stone'],['Smoking','age'],['Berkeley','department']]},
{t:'Traps',k:'trap',items:['r = 0.99 proves nothing','Look at the groups before you conclude','Overall rate = Σ share × rate']}]},
'fakestats-4':{idea:'The mean of a random sample varies around <b>μ</b> with a spread of <b>σ/√n</b>, and becomes <b>normal</b> when n is large.',blocks:[
{t:'Vocabulary',k:'def',items:[['Parameter','population: μ, σ'],['Statistic','sample: x̄, s'],['Standard error','spread of the sample means']]},
{t:'Sample mean',k:'list',items:['E(x̄) = μ','SE = σ ÷ √n','n × 4: SE ÷ 2']},
{t:'CLT',k:'list',items:['Large random sample (often n ≥ 30)','x̄ nearly normal, whatever the population']},
{t:'Proportion',k:'list',items:['SE = √[p(1 − p) ÷ n]']},
{t:'Margin of error',k:'list',items:['z × SE, z = 1.96 at 95%','1,000 people: ± 3 points']},
{t:'Traps',k:'trap',items:['The data does not become normal','More samples ≠ larger samples','The margin ignores the bias']}]},
'fakestats-5':{idea:'Choose by <b>chance</b>: a large sample does not repair a <b>selection bias</b>.',blocks:[
{t:'Random methods',k:'def',items:[['Simple','same chance for all'],['Systematic','random start, one in k = N/n'],['Stratified','a draw in each group']]},
{t:'Biases',k:'def',items:[['Undercoverage','cannot be selected'],['Self-selection','volunteers'],['Nonresponse','selected, no answer'],['Survivorship','only those who remain'],['Attrition','leave during the study']]},
{t:'Method',k:'flow',items:['Population','Who is missing?','Direction of the error','Name']},
{t:'Example',k:'list',items:['80 largest companies: 482 million','All 5,012 companies: 31.2 million']},
{t:'Traps',k:'trap',items:['The first lines of a file are not a sample','Response bias: they answer, but not the truth','Bias ≠ chance']}]},
'fakestats-6':{idea:'Find the <b>type</b> of each variable, build the right <b>pivot table</b>, then write a number, its meaning and its limit.',blocks:[
{t:'Type → table',k:'tab',head:['Type','Table'],rows:[['qualitative','count'],['discrete','count of each value'],['continuous','grouped classes']]},
{t:'Pivot table',k:'list',items:['Rows: variable · Values: Count','Show Values As: % of row or column','Average for a conditional mean']},
{t:'Functions',k:'list',items:['QUARTILE.INC, MEDIAN, STDEV.S','COUNTIFS, AVERAGEIF, SUMPRODUCT','GEOMEAN of 1 + r, minus 1']},
{t:'Bank file',k:'list',items:['No default: 0.6596','Default: 23.5% of savers, 61.5% of the others','Capital: mean 79,091.85, median 54,545']},
{t:'Answer',k:'flow',items:['Number','Meaning','Limit']},
{t:'Traps',k:'trap',items:['Excel proposes Sum: choose Count','100% inside the groups that you compare','Paste RAND as values']}]},
'fakestats-ex':{idea:'Five questions for any statistic: <b>who</b>, <b>on whom</b>, <b>how calculated</b>, <b>how drawn</b>, <b>so what</b>?',blocks:[
{t:'Formulas',k:'list',items:['Outliers: Q1 − 1.5 IQR, Q3 + 1.5 IQR','Geometric: (last ÷ first)<sup>1/n</sup> − 1','SE = σ ÷ √n · √[p(1 − p) ÷ n]','Step: N ÷ n']},
{t:'Words → tool',k:'def',items:[['average growth','geometric mean'],['typical value','median'],['unequal groups','weighted mean'],['better in each group','Simpson'],['volunteers','self-selection']]},
{t:'Three errors',k:'tab',head:['Error','Remedy'],rows:[['chance','larger n'],['bias','better selection'],['presentation','right average, honest graph']]},
{t:'Traps',k:'trap',items:['Smaller margin: larger sample','Correlation is not a cause','Round only at the end']}]}
});
})();
