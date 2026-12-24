/* Quantitative Methods for Economics and Finance (cours quantfin, 3297) : fabriques des chapitres, fiches « l’essentiel », examens blancs et outils.
   Sources : MyCourses (diapos, Problem Sets et corrigés, Exit Tickets, lexiques, chapitres 1 à 10). Résultats recalculés ; erreurs des supports signalées.
   Chapitres déclarés dans index.html (« Semestre 2 »). À charger après le script principal. */
(function(){
const A=window.QMF={},LOG=A.log=[];
/* ---------- Calculs ---------- */
const m=A.m={};
m.sum=a=>a.reduce((x,y)=>x+y,0);
m.E=(x,p)=>m.sum(x.map((v,i)=>v*p[i]));m.V=(x,p)=>m.sum(x.map((v,i)=>v*v*p[i]))-m.E(x,p)**2;m.S=(x,p)=>Math.sqrt(Math.max(0,m.V(x,p)));
m.C=(n,r)=>{if(r<0||r>n)return 0;let v=1;for(let i=1;i<=Math.min(r,n-r);i++)v=v*(n-Math.min(r,n-r)+i)/i;return Math.round(v)};
m.B=(n,p,x)=>m.C(n,x)*p**x*(1-p)**(n-x);
m.phi=z=>{const n=2000,a=Math.min(9,Math.abs(z)),h=a/n;let s=0;for(let i=0;i<n;i++){const x=(i+.5)*h;s+=Math.exp(-x*x/2)*h}const v=.5+s/Math.sqrt(2*Math.PI);return z<0?1-v:v};
m.int=(f,a,b,n=4000)=>{const h=(b-a)/n;let s=f(a)+f(b);for(let i=1;i<n;i++)s+=f(a+i*h)*(i%2?4:2);return s*h/3};
m.fv=(c,r,k,t)=>c*(1+r/k)**(k*t);m.pv=(c,r,k,t)=>c*(1+r/k)**(-k*t);m.ann=(c,r,k,N)=>c/(r/k)*(1-(1+r/k)**-N);m.afv=(c,r,k,N)=>c/(r/k)*((1+r/k)**N-1);m.pay=(v,r,k,N)=>v*r/k/(1-(1+r/k)**-N);m.per=(v,r,k,c)=>-Math.log(1-v*r/c/k)/Math.log(1+r/k);m.ear=(r,k)=>(1+r/k)**k-1;
const n=A.n=(x,d=2)=>(x<0?'−':'')+Math.abs(x).toLocaleString('en-US',{minimumFractionDigits:d,maximumFractionDigits:d});
const g=A.g=(x,d=4)=>{const v=+x.toFixed(d);return (v<0?'−':'')+Math.abs(v).toLocaleString('en-US',{maximumFractionDigits:d})};
/* ---------- Écriture ---------- */
A.K=(tag,q,a)=>({tag,q,a});
A.Q=(q,o,a,e,v)=>{if(v!==undefined)LOG.push([q,o[a],v]);return {q,o,a,e:e||''}};
A.T=(h,r)=>'<div class="tbl"><table><thead><tr>'+h.map(x=>'<th>'+x+'</th>').join('')+'</tr></thead><tbody>'+r.map(l=>'<tr>'+l.map(x=>'<td>'+x+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>';
A.F=(x,s)=>'<div class="qf-f">'+x+(s?'<small>'+s+'</small>':'')+'</div>';
const fr=A.fr=(a,b)=>'<span class="qf-r"><span>'+a+'</span><span>'+b+'</span></span>';
A.I=(a,b)=>'<span class="qf-i">∫<span><sup>'+(b||'')+'</sup><sub>'+(a||'')+'</sub></span></span>';
A.SER=S=>{S.forEach((s,si)=>s.q.forEach((q,j)=>{const T=(j+si)%q.o.length;if(T===q.a)return;const o=q.o.slice();[o[q.a],o[T]]=[o[T],o[q.a]];q.o=o;q.a=T}));return S};
A.MK=(id,label,title,f)=>{CH[id]=function(){window.__SC=undefined;window.__TRI=undefined;const F=f();F.ess=ESS[id]||null;F.essMeta={course:'Quantitative Methods',label,title};F.nb=NB[id]||null;F.qcmSeries=A.SER(F.S);F.qcm=F.S[F.S.length-1].q;F.mixName='Random mix';const k=F.S.reduce((t,s)=>t+s.q.length,0);if(k<=20)F.mixDesc='The '+k+' questions in a random order';return F}};
/* ---------- Dessins ---------- */
const svg=(w,h,b,al,mx)=>'<div class="qf-g"><svg viewBox="0 0 '+w+' '+h+'" style="max-width:'+(mx||w)+'px" role="img" aria-label="'+al+'">'+b+'</svg></div>';
const tx=(x,y,s,c)=>'<text x="'+x+'" y="'+y+'"'+(c?' class="'+c+'"':'')+'>'+s+'</text>';
A.BAR=(xs,ps,al,hi)=>{const w=440,h=210,mx=Math.max(...ps)||1,st=(w-60)/xs.length,bw=Math.min(46,st*.7);let b='<path class="ax" d="M44 14V170H'+(w-8)+'"/>';xs.forEach((x,i)=>{const H=ps[i]/mx*140,X=50+st*i+st/2;b+='<rect class="b'+(hi&&hi(x)?' h':'')+'" x="'+(X-bw/2)+'" y="'+(170-H)+'" width="'+bw+'" height="'+H+'"/>'+tx(X,188,x)+(xs.length<=12?tx(X,164-H,g(ps[i],3),'s'):'')});return svg(w,h,b+tx(24,24,'f(x)','s')+tx(w-14,204,'x','s'),al)};
A.STEP=(xs,ps,al)=>{const w=440,h=210,st=(w-60)/(xs.length+1);let b='<path class="ax" d="M44 14V170H'+(w-8)+'"/>',c=0,p='M44 170';xs.forEach((x,i)=>{const X=44+st*(i+1);p+='H'+X;c+=ps[i];p+='V'+(170-c*140);b+=tx(X,188,x)+tx(X+st/2,162-c*140,g(c,3),'s')});return svg(w,h,b+'<path class="c" d="'+p+'H'+(w-8)+'"/>'+tx(24,24,'F(x)','s'),al)};
/* courbe f sur [x0,x1], aire coloriée de a à b, rectangles facultatifs */
A.CUR=(f,x0,x1,a,b,al,o={})=>{const w=440,h=220,N=200;let M=o.max||0,mn=0;for(let i=0;i<=N;i++){const y=f(x0+(x1-x0)*i/N);if(!o.max)M=Math.max(M,y);mn=Math.min(mn,y)}M=M||1;const X=x=>44+(x-x0)/(x1-x0)*(w-60),Y=y=>14+(M-y)/(M-mn)*(166),pt=(s,e)=>{let d='';for(let i=0;i<=N;i++){const x=s+(e-s)*i/N;d+=(i?'L':'')+X(x).toFixed(1)+' '+Y(Math.min(M,f(x))).toFixed(1)}return d};let r='';
 if(o.rect){const k=o.rect,d=(b-a)/k;for(let i=0;i<k;i++){const y=f(a+i*d);r+='<rect class="b" x="'+X(a+i*d)+'" y="'+Math.min(Y(y),Y(0))+'" width="'+(X(a+d)-X(a))+'" height="'+Math.abs(Y(0)-Y(y))+'"/>'}}else if(b>a)r+='<path class="a" d="M'+X(a)+' '+Y(0)+'L'+pt(a,b)+'L'+X(b)+' '+Y(0)+'Z"/>';
 const tk=(o.ticks||[a,b]).map(x=>tx(X(x),Y(0)+18,g(x,2))).join('');return svg(w,h,r+'<path class="ax" d="M44 10V'+Y(mn)+'M44 '+Y(0)+'H'+(w-8)+'"/><path class="c" d="M'+pt(x0,x1)+'"/>'+tk+tx(24,20,o.y||'f(x)','s')+(o.y2?tx(24,Y(M*0)+4,'0','s'):''),al)};
/* arbre : t = [[p, nom, [[p, nom], …]], …] */
A.TREE=(t,al)=>{const L=m.sum(t.map(x=>x[2].length)),h=L*46+20,w=560;let b='<circle class="d" cx="16" cy="'+h/2+'" r="5"/>',i=0;t.forEach(x=>{const y0=20+i*46,k=x[2].length,Y=y0+(k-1)*23+10;b+='<path class="l" d="M21 '+h/2+'L150 '+Y+'"/>'+tx(84,(h/2+Y)/2-8,x[0],'s')+tx(172,Y+5,x[1],'n');x[2].forEach((z,j)=>{const y=y0+j*46+10;b+='<path class="l" d="M196 '+Y+'L340 '+y+'"/>'+tx(268,(Y+y)/2-6,z[0],'s')+tx(362,y+5,z[1],'n')+(z[2]?tx(476,y+5,z[2],'e'):'')});i+=k});return svg(w,h,b,al)};
A.TL=(l,c,al,u='Years')=>{const k=l.length,w=Math.max(360,k*72+90),X=i=>110+i*((w-150)/(k-1));let b='<path class="ax" d="M96 42H'+(w-24)+'"/>'+tx(40,30,u,'s')+tx(40,72,'Cash flows','s');l.forEach((x,i)=>{b+='<path class="ax" d="M'+X(i)+' 36V48"/>'+tx(X(i),28,x)+tx(X(i),72,c[i],'n')});return svg(w,88,b,al,Math.min(680,w))};
A.VEN=(k,t)=>{const id='v'+k,a='<circle cx="72" cy="58" r="38"/>',b='<circle cx="112" cy="58" r="38"/>';const F={u:'<g class="f">'+a+b+'</g>',i:'<clipPath id="'+id+'">'+a+'</clipPath><g class="f" clip-path="url(#'+id+')">'+b+'</g>',c:'<rect class="f" x="6" y="6" width="172" height="104"/><g class="w">'+a+'</g>',x:'<g class="f"><circle cx="48" cy="58" r="32"/><circle cx="134" cy="58" r="32"/></g>'};return '<div class="qf-v"><svg viewBox="0 0 184 116" role="img" aria-label="'+t+'">'+F[k]+'<rect class="o" x="6" y="6" width="172" height="104"/>'+(k==='x'?tx(48,63,'A')+tx(134,63,'B'):'<g class="o">'+a+b+'</g>'+tx(54,63,'A')+tx(130,63,'B'))+'</svg><b>'+t+'</b></div>'};
/* ---------- Outils interactifs ---------- */
const ld=(k,d)=>{try{return JSON.parse(localStorage.getItem('qf-'+k)||'null')||d}catch(e){return d}},sv=(k,v)=>{try{localStorage.setItem('qf-'+k,JSON.stringify(v))}catch(e){}};
const esc=s=>String(s??'').replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;');
const ex=s=>{s=String(s).trim().replace(/\s/g,'').replace(/−/g,'-');const q=s.match(/^(-?[\d.]+)\/([\d.]+)$/);const v=q?q[1]/q[2]:s===''?NaN:Number(s);return v};
const TOOL=(id,label,intro,P,fields,calc)=>({id,label,render(p){let st=ld(id,P[0][1]);p.innerHTML='<div class="qf-t"><div class="box plus"><b class="t">How it works</b>'+intro+'</div><div class="pick">'+P.map((x,i)=>'<button class="btn" type="button" data-x="'+i+'">'+x[0]+'</button>').join('')+'</div><div class="fg">'+fields.map(f=>'<label'+(f[3]?' class="wide"':'')+'>'+f[1]+(f[2]?'<select data-k="'+f[0]+'">'+f[2].map(o=>'<option value="'+o[0]+'">'+o[1]+'</option>').join('')+'</select>':'<input data-k="'+f[0]+'" type="text" inputmode="text" autocomplete="off">')+'</label>').join('')+'</div><div class="res" aria-live="polite"></div></div>';
 const I=[...p.querySelectorAll('[data-k]')],R=p.querySelector('.res');const go=()=>{sv(id,st);let h;try{h=calc(st)}catch(e){h='<p class="err">'+esc(e.message||'Check the values.')+'</p>'}R.innerHTML=h},fill=()=>I.forEach(i=>{i.value=st[i.dataset.k]??'';if(i.tagName==='SELECT'&&i.selectedIndex<0)i.selectedIndex=0});
 I.forEach(i=>i.oninput=()=>{st={...st,[i.dataset.k]:i.value};go()});p.querySelector('.pick').onclick=e=>{const b=e.target.closest('[data-x]');if(b){st={...P[+b.dataset.x][1]};fill();go()}};fill();go()}});
const list=s=>String(s).split(/[;,\s]+/).filter(Boolean).map(ex),num=(v,t,c)=>{const x=ex(v);if(!isFinite(x)||(c&&!c(x)))throw Error('Check “'+t+'”.');return x},out=h=>'<div class="out">'+h+'</div>';
A.DIST=()=>TOOL('dist','Distribution calculator','Type the values and their probabilities, separated by spaces. Fractions such as 1/3 work. The table is the one you must be able to write on paper.',[['VR-cade',{x:'0 1 2 3 4 5',p:'0.05 0.05 0.15 0.3 0.3 0.15'}],['New product',{x:'10000 5000 1000',p:'1/3 1/3 1/3'}],['A die',{x:'1 2 3 4 5 6',p:'1/6 1/6 1/6 1/6 1/6 1/6'}],['Commission',{x:'0 1 2 3 4',p:'0.05 0.15 0.3 0.3 0.2'}]],[['x','Values x',0,1],['p','Probabilities f(x)',0,1]],s=>{let x=list(s.x),p=list(s.p);if(!x.length||x.length!==p.length)throw Error('There must be as many probabilities as values.');if([...x,...p].some(v=>!isFinite(v)))throw Error('Write numbers only, for example 0.25 or 1/4.');if(p.some(v=>v<0))throw Error('A probability cannot be negative.');const S=m.sum(p),o=x.map((v,i)=>[v,p[i]]).sort((a,b)=>a[0]-b[0]);x=o.map(v=>v[0]);p=o.map(v=>v[1]);let c=0;const ok=Math.abs(S-1)<.002;
 return A.T(['x','f(x)','F(x)','x · f(x)','x² · f(x)'],x.map((v,i)=>[g(v),g(p[i]),g(c+=p[i]),g(v*p[i]),g(v*v*p[i])]).concat([['<b>Sum</b>','<b>'+g(S)+'</b>','','<b>'+g(m.E(x,p))+'</b>','<b>'+g(m.sum(x.map((v,i)=>v*v*p[i])))+'</b>']]))+(ok?out('<b>E(X) = '+g(m.E(x,p))+'</b> · Var(X) = '+g(m.E(x.map(v=>v*v),p))+' − '+g(m.E(x,p))+'² = '+g(m.V(x,p))+' · <b>σ = '+g(m.S(x,p))+'</b>')+(x.length<=14?'<div class="two">'+A.BAR(x.map(v=>g(v,2)),p,'pmf')+A.STEP(x.map(v=>g(v,2)),p,'CDF')+'</div>':''):'<p class="err">The probabilities add up to '+g(S)+', not 1: this is not a proper distribution.</p>')});
A.BAY=()=>TOOL('bayes','Bayes calculator','Enter the prior probability P(D) and the two conditional probabilities. The tree, the law of total probability and Bayes’ formula follow.',[['Covid test',{d:'0.08',a:'0.95',b:'0.03'}],['Computer chips',{d:'0.05',a:'0.9',b:'0.02'}],['Croissant and coffee',{d:'0.7',a:'0.8',b:'0.05'}],['Microsoft down (T), Google up (D)',{d:'0.8',a:'0.3',b:'0.9'}]],[['d','P(D), the prior'],['a','P(T | D)'],['b','P(T | D′)']],s=>{const c=v=>v>=0&&v<=1,d=num(s.d,'P(D)',c),a=num(s.a,'P(T | D)',c),b=num(s.b,'P(T | D′)',c),t=a*d+b*(1-d);return A.TREE([[g(d),'D',[[g(a),'T',g(a*d)],[g(1-a),'T′',g((1-a)*d)]]],[g(1-d),'D′',[[g(b),'T',g(b*(1-d))],[g(1-b),'T′',g((1-b)*(1-d))]]]],'Probability tree')+out('P(T) = '+g(a)+' × '+g(d)+' + '+g(b)+' × '+g(1-d)+' = <b>'+g(t)+'</b><br>P(D | T) = '+g(a)+' × '+g(d)+' ÷ '+g(t)+' = <b>'+(t?g(a*d/t):'undefined')+'</b><br>P(D | T′) = '+(t<1?g((1-a)*d/(1-t)):'undefined')+(t?'<br>Seeing T moves the probability of D from '+g(d)+' to '+g(a*d/t)+(Math.abs(a-b)<1e-9?': no change, D and T are independent.':'.'):''))});
A.BIN=()=>TOOL('binom','Binomial explorer','n trials, probability of success p, and the event you are interested in.',[['3D printers, more than 2',{n:'10',p:'0.05',x:'2',o:'gt'}],['5 printers, exactly 1',{n:'5',p:'0.05',x:'1',o:'eq'}],['5 coins, exactly 3',{n:'5',p:'0.5',x:'3',o:'eq'}],['10 tasks, all on time',{n:'10',p:'0.75',x:'10',o:'eq'}]],[['n','n, number of trials'],['p','p, success'],['o','Event',[['eq','X = x'],['le','X ≤ x'],['lt','X < x'],['ge','X ≥ x'],['gt','X > x']]],['x','x']],s=>{const N=num(s.n,'n',v=>v>=1&&v<=60&&v%1===0),p=num(s.p,'p',v=>v>=0&&v<=1),x=num(s.x,'x',v=>v>=0&&v<=N&&v%1===0),t={eq:k=>k===x,le:k=>k<=x,lt:k=>k<x,ge:k=>k>=x,gt:k=>k>x}[s.o]||(k=>k===x),X=Array.from({length:N+1},(_,i)=>i),f=X.map(k=>m.B(N,p,k)),S={eq:'=',le:'≤',lt:'<',ge:'≥',gt:'>'}[s.o]||'=';return out('P(X '+S+' '+x+') = <b>'+m.sum(f.filter((_,k)=>t(k))).toPrecision(5)+'</b><br>'+(s.o==='eq'||!s.o?'<sub>'+N+'</sub>C<sub>'+x+'</sub> = '+n(m.C(N,x),0)+' · ':'')+'E(X) = np = '+g(N*p)+' · Var(X) = npq = '+g(N*p*(1-p))+' · σ = '+g(Math.sqrt(N*p*(1-p))))+(N<=20?A.BAR(X,f,'Binomial pmf',t):'')+(N<=12?A.T(['x','f(x)','F(x)'],X.map(k=>[k,f[k].toPrecision(4),m.sum(f.slice(0,k+1)).toFixed(6)])):'')});
A.JNT=()=>TOOL('joint','Joint distribution calculator','One line per value of Y, separated by a slash. The first box holds the values of X, the second the values of Y.',[['E!Coffee!',{x:'0 1 2 3',y:'1 2 3',p:'0.08 0.05 0.04 0 / 0.03 0.1 0.12 0.05 / 0.02 0.14 0.22 0.15'}],['Hotline (zero correlation)',{x:'10 20',y:'1 2 3',p:'0.2 0.175 / 0.1 0.15 / 0.2 0.175'}],['Training and errors',{x:'1 2 3',y:'0 1 2',p:'0.05 0.1 0.15 / 0.1 0.15 0.1 / 0.2 0.1 0.05'}],['Innovation and climate',{x:'0 1',y:'0 1',p:'0.12 0.28 / 0.18 0.42'}]],[['x','Values of X'],['y','Values of Y'],['p','Probabilities, line by line',0,1]],s=>{const x=list(s.x),y=list(s.y),P=String(s.p).split('/').map(list);if(P.length!==y.length||P.some(r=>r.length!==x.length))throw Error('You need '+y.length+' lines of '+x.length+' probabilities, separated by /.');if(P.flat().concat(x,y).some(v=>!isFinite(v))||P.flat().some(v=>v<0))throw Error('Check the numbers.');const fx=x.map((_,j)=>m.sum(P.map(r=>r[j]))),fy=P.map(m.sum),S=m.sum(fy);if(Math.abs(S-1)>.002)return '<p class="err">The probabilities add up to '+g(S)+', not 1.</p>';const EX=m.E(x,fx),EY=m.E(y,fy),XY=m.sum(P.map((r,i)=>m.sum(r.map((v,j)=>v*x[j]*y[i])))),c=XY-EX*EY,sx=m.S(x,fx),sy=m.S(y,fy);let bad=null;P.forEach((r,i)=>r.forEach((v,j)=>{if(!bad&&Math.abs(v-fx[j]*fy[i])>1e-6)bad=[x[j],y[i],v,fx[j]*fy[i]]}));const ce=P.map((r,i)=>m.sum(r.map((v,j)=>v*x[j]))/fy[i]);
 return A.T(['Y \\ X',...x.map(v=>g(v)),'f<sub>Y</sub>(y)','E(X | Y = y)'],P.map((r,i)=>['<b>'+g(y[i])+'</b>',...r.map(v=>g(v)),'<b>'+g(fy[i])+'</b>',g(ce[i])]).concat([['<b>f<sub>X</sub>(x)</b>',...fx.map(v=>'<b>'+g(v)+'</b>'),'1','<b>'+g(EX)+'</b>']]))+out('E(X) = '+g(EX)+' · E(Y) = '+g(EY)+' · E(XY) = '+g(XY)+'<br>Cov(X, Y) = '+g(XY)+' − '+g(EX)+' × '+g(EY)+' = <b>'+g(Math.abs(c)<1e-10?0:c)+'</b><br>Corr(X, Y) = '+g(c)+' ÷ ('+g(sx)+' × '+g(sy)+') = <b>'+(sx*sy?g(Math.abs(c)<1e-10?0:c/sx/sy):'undefined')+'</b><br>Independent? '+(bad?'<b>No</b>: P(X = '+g(bad[0])+', Y = '+g(bad[1])+') = '+g(bad[2])+' but f<sub>X</sub> × f<sub>Y</sub> = '+g(bad[3])+'.':'<b>Yes</b>: every cell equals the product of its two margins.')+'<br>E[E(X | Y)] = '+g(m.E(ce,fy))+' = E(X)')});
const FN={a:['1 + t/2',t=>1+t/2,t=>t+t*t/4],b:['4 − x',x=>4-x,x=>4*x-x*x/2],c:['3x²',x=>3*x*x,x=>x**3],d:['2e⁻ˣ',x=>2*Math.exp(-x),x=>-2*Math.exp(-x)],e:['x² − 4',x=>x*x-4,x=>x**3/3-4*x]};
A.INT=()=>TOOL('integ','Area explorer','Choose a function and bounds, then increase the number of rectangles: the sum gets closer and closer to the integral.',[['Revenue, 5 blocks',{f:'a',a:'0',b:'5',k:'5'}],['Revenue, 50 blocks',{f:'a',a:'0',b:'5',k:'50'}],['4 − x on [0, 4]',{f:'b',a:'0',b:'4',k:'8'}],['x² − 4: negative area',{f:'e',a:'0',b:'2',k:'10'}]],[['f','Function',Object.entries(FN).map(([k,v])=>[k,v[0]])],['a','Lower bound'],['b','Upper bound'],['k','Number of rectangles']],s=>{const f=FN[s.f]||FN.a,a=num(s.a,'Lower bound',v=>Math.abs(v)<=20),b=num(s.b,'Upper bound',v=>v>a&&v<=20),k=num(s.k,'Number of rectangles',v=>v>=1&&v<=400&&v%1===0),d=(b-a)/k;let S=0;for(let i=0;i<k;i++)S+=f[1](a+i*d)*d;const V=f[2](b)-f[2](a);return A.CUR(f[1],a,b,a,b,'Rectangles under the curve',{rect:k,ticks:[a,b]})+out('Sum of '+k+' rectangles: <b>'+g(S)+'</b><br>Exact integral F('+g(b)+') − F('+g(a)+'): <b>'+g(V)+'</b><br>Difference: '+g(Math.abs(V-S))+(V<0?'<br>The function is mostly negative here, so the integral is negative.':''))});
A.CONT=()=>TOOL('cont','Density explorer','The probability is the area under the density between the two bounds. For a normal distribution, a and b are μ and σ.',[['Delivery 1 to 2 PM',{d:'u',a:'1',b:'2',l:'1',u:'1.5'}],['Tram: 7 minutes or less',{d:'u',a:'0',b:'10',l:'0',u:'7'}],['Profit 8,000 to 12,000',{d:'n',a:'10000',b:'2000',l:'8000',u:'12000'}],['Profit above 14,000',{d:'n',a:'10000',b:'2000',l:'14000',u:'100000'}]],[['d','Distribution',[['u','Uniform U(a, b)'],['n','Normal N(μ, σ)']]],['a','a, or μ'],['b','b, or σ'],['l','From'],['u','To']],s=>{const a=num(s.a,'a'),b=num(s.b,'b'),l=num(s.l,'From'),u=num(s.u,'To',v=>v>=l);if(s.d==='n'){if(b<=0)throw Error('σ must be positive.');const f=x=>Math.exp(-(((x-a)/b)**2)/2)/b/Math.sqrt(2*Math.PI),z1=(l-a)/b,z2=(u-a)/b,x0=a-4*b,x1=a+4*b,L=Math.max(x0,Math.min(l,x1)),U=Math.min(x1,Math.max(u,x0));return A.CUR(f,x0,x1,L,U,'Normal density',{ticks:[a-2*b,a,a+2*b]})+out('z from '+g(z1,2)+' to '+g(z2,2)+'<br><b>P = '+g(m.phi(z2)-m.phi(z1))+'</b><br>E(X) = μ = '+g(a)+' · Var(X) = σ² = '+g(b*b)+' · skewness 0 · kurtosis 3')}
 if(b<=a)throw Error('b must be greater than a.');const f=x=>x>=a&&x<=b?1/(b-a):0,w=(b-a)*.25,L=Math.max(a,Math.min(l,b)),U=Math.min(b,Math.max(u,a));return A.CUR(f,a-w,b+w,L,Math.max(L,U),'Uniform density',{ticks:[a,b],max:1.3/(b-a)})+out('f(x) = 1 ÷ ('+g(b)+' − '+g(a)+') = '+g(1/(b-a))+'<br><b>P = '+g(Math.max(0,U-L)/(b-a))+'</b><br>E(X) = '+g((a+b)/2)+' · Var(X) = '+g((b-a)**2/12)+' · σ = '+g((b-a)/Math.sqrt(12)))});
A.TVM=()=>TOOL('tvm','Time value calculator','Choose a problem, then enter the amount, the nominal annual rate in %, the compounding periods per year and the number of years.',[['Lump sum: future value',{t:'fv',c:'100',r:'1.5',k:'1',y:'5'}],['Lump sum: present value',{t:'pv',c:'1000',r:'5',k:'1',y:'5'}],['Lottery: 10 × $100',{t:'an',c:'100',r:'3',k:'1',y:'10'}],['Saving €100 a month',{t:'af',c:'100',r:'3',k:'12',y:'5'}],['Quarterly dividend forever',{t:'pe',c:'2',r:'10',k:'4',y:'1'}]],[['t','Problem',[['fv','Future value of a lump sum'],['pv','Present value of a lump sum'],['an','Present value of an annuity'],['ad','Present value of an annuity due'],['af','Future value of an annuity'],['pe','Present value of a perpetuity']]],['c','Cash flow (per period)'],['r','Annual rate r (%)'],['k','Periods per year',[['1','1 · yearly'],['2','2 · semi-annual'],['4','4 · quarterly'],['12','12 · monthly'],['52','52 · weekly'],['365','365 · daily'],['c','∞ · continuous']]],['y','Years T']],s=>{const c=num(s.c,'Cash flow'),r=num(s.r,'Annual rate',v=>v>0&&v<=100)/100,T=num(s.y,'Years',v=>v>=0&&v<=200),t=s.t||'fv';if(s.k==='c'){if(!['fv','pv'].includes(t))throw Error('Continuous compounding is only used for lump sums in this course.');const v=c*Math.exp((t==='fv'?1:-1)*r*T);return out((t==='fv'?'FV = ':'PV = ')+g(c)+' × e<sup>'+(t==='fv'?'':'−')+g(r)+' × '+g(T)+'</sup> = <b>'+n(v)+'</b>')}
 const k=+s.k||1,N=k*T,rp=r/k;if(!Number.isInteger(+N.toFixed(6))&&['an','ad','af'].includes(t))throw Error('The number of payments must be a whole number.');const v={fv:()=>m.fv(c,r,k,T),pv:()=>m.pv(c,r,k,T),an:()=>m.ann(c,r,k,N),ad:()=>c+m.ann(c,r,k,N-1),af:()=>m.afv(c,r,k,N),pe:()=>c/rp}[t]();const f={fv:'CF (1 + r/m)<sup>N</sup>',pv:'CF (1 + r/m)<sup>−N</sup>',an:'CF ÷ (r/m) × [1 − (1 + r/m)<sup>−N</sup>]',ad:'CF + CF ÷ (r/m) × [1 − (1 + r/m)<sup>−(N − 1)</sup>]',af:'CF ÷ (r/m) × [(1 + r/m)<sup>N</sup> − 1]',pe:'CF ÷ (r/m)'}[t];return out('Rate per period r/m = '+g(rp*100,6)+'%'+(t==='pe'?'':' · N = mT = '+g(N))+'<br>'+f+' = <b>'+n(v)+'</b>'+(t==='af'?'<br>You pay in '+n(c*N)+' and earn '+n(v-c*N)+' of interest.':''))});
A.LOAN=()=>TOOL('loan','Loan calculator','Leave one of the two boxes empty: the number of payments, or the payment. The tool finds it and writes the amortization schedule.',[['Offer 2: quarterly',{v:'10000',r:'5',k:'4',n:'16',c:''}],['Offer 1: monthly',{v:'10000',r:'5',k:'12',n:'48',c:''}],['Payment of $650',{v:'10000',r:'5',k:'4',n:'',c:'650'}],['$100 in 3 months',{v:'100',r:'7',k:'12',n:'3',c:''}]],[['v','Loan amount'],['r','Nominal annual rate (%)'],['k','Payments per year',[['1','1'],['2','2'],['4','4'],['12','12']]],['n','Number of payments N'],['c','Payment CF']],s=>{const V=num(s.v,'Loan amount',v=>v>0),r=num(s.r,'Nominal annual rate',v=>v>0&&v<=100)/100,k=+s.k||12,q=r/k;let N,C,h='';if(String(s.n??'').trim()){N=num(s.n,'Number of payments',v=>v>=1&&v<=600&&v%1===0);C=m.pay(V,r,k,N);h='Payment: <b>'+n(C)+'</b>'}else{C=num(s.c,'Payment',v=>v>0);if(C<=V*q)throw Error('The payment does not even cover the first interest ('+n(V*q)+'): the loan would never be repaid.');const e=m.per(V,r,k,C);N=Math.ceil(e-1e-9);h='N = '+g(e,2)+' → rounded up: <b>'+N+' payments</b>'}
 let B=V,I=0,rows=[['0','','','',n(V)]];for(let i=1;i<=N;i++){const x=B*q,pay=Math.min(C,B+x);I+=x;B=Math.max(0,B+x-pay);if(i<=24||i===N)rows.push([i,n(pay),n(x),n(pay-x),n(B)]);else if(i===25)rows.push(['…','…','…','…','…'])}return out(h+'<br>EAR = (1 + '+g(q,6)+')<sup>'+k+'</sup> − 1 = <b>'+g(m.ear(r,k)*100,2)+'%</b> · total interest: '+n(I))+A.T(['No','Payment','Interest','Principal','Balance'],rows)});
const css=document.createElement('style');css.textContent=`
.qf-f{background:var(--surface);border:1px solid var(--line);border-radius:12px;padding:12px 16px;margin:12px 0;text-align:center;font-size:17px;line-height:1.9;overflow-x:auto}.qf-f small{display:block;font-size:13px;line-height:1.5;color:var(--muted)}
.qf-r{display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.35;margin:0 3px}.qf-r>span:first-child{border-bottom:1.3px solid currentColor;padding:0 5px 1px}.qf-r>span:last-child{padding:1px 5px 0}
.qf-i{display:inline-flex;align-items:center;font-size:1.35em;line-height:1;vertical-align:middle;margin:0 2px}.qf-i>span{display:inline-flex;flex-direction:column;justify-content:space-between;font-size:.5em;height:2.5em}.qf-i sup,.qf-i sub{position:static;font-size:1em;line-height:1;vertical-align:baseline}
.qf-g{overflow-x:auto;margin:12px 0}.qf-g svg{display:block;width:100%;min-width:300px;height:auto;margin:auto}.qf-g text,.qf-v text{fill:var(--ink);font-size:13px;text-anchor:middle}.qf-g text.s{fill:var(--muted);font-size:12px}.qf-g text.n{font-weight:700;font-size:14px}.qf-g text.e{fill:var(--accent);font-weight:700}
.qf-g .ax,.qf-g .l{fill:none;stroke:var(--muted);stroke-width:1.4}.qf-g .c{fill:none;stroke:var(--accent);stroke-width:2.6}.qf-g .a{fill:var(--accent);opacity:.28}.qf-g .b{fill:var(--accent);opacity:.38;stroke:var(--accent);stroke-width:.6}.qf-g .b.h{opacity:.95}.qf-g .d{fill:var(--accent)}
.qf-vs{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:12px;margin:12px 0}.qf-v{text-align:center;font-size:14px}.qf-v svg{width:100%;max-width:220px;height:auto}.qf-v .f{fill:var(--accent);opacity:.4}.qf-v .w{fill:var(--surface)}.qf-v .o{fill:none;stroke:var(--ink);stroke-width:1.4}.qf-v b{display:block}
.qf-t{max-width:900px}.qf-t .pick{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 14px}.qf-t .fg{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:12px;margin:0 0 14px}.qf-t .fg label{font-size:13.5px;color:var(--muted);display:grid;gap:4px;align-content:end}.qf-t .fg .wide{grid-column:1/-1}.qf-t input,.qf-t select{font:inherit;font-size:15px;color:var(--ink);background:var(--paper);border:1px solid var(--line);border-radius:8px;padding:7px 10px;width:100%;box-sizing:border-box;min-width:0}
.qf-t .out{border:2px solid var(--accent);border-radius:12px;padding:12px 16px;margin:14px 0;background:var(--accent-soft);line-height:1.7;overflow-wrap:anywhere}.qf-t .tbl table{width:100%}.qf-t .err{color:var(--bad);font-weight:600}.qf-t .two{display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:12px}
@media print{.qf-f,.qf-g,.qf-vs{break-inside:avoid}}`;document.head.appendChild(css);
})();
{
const {K,Q,T,F,fr,I,m,n,g,BAR,STEP,CUR,TREE,VEN}=QMF;
const VX=[0,1,2,3,4,5],VP=[.05,.05,.15,.3,.3,.15];
/* ================= Chapter 1 ================= */
QMF.MK('quantfin-1','Chapter 1','Random experiments and expected value',()=>({id:'qf1',
sections:[
{id:'re',title:'Random experiments, outcomes and events',html:`
<p>The example of the course: a small business launches a <b>new product</b>. It can be a Hit (H), a Moderate success (M) or a Failure (F).</p>
<div class="def">A <b>random experiment</b> is a process by which we observe something uncertain. It is <mark class="k">unpredictable</mark>, <mark class="k">repeatable</mark>, and has a <mark class="k">well-defined set of outcomes</mark>. Each repetition is a <b>trial</b>.</div>
${T(['Notion','Meaning','Example'],[['<mark class="k">Sample space</mark> S','the set of all possible outcomes','S = {H, M, F} · a die: {1, 2, 3, 4, 5, 6}'],['<b>Outcome</b> (sample point)','one element of S','H'],['<mark class="k">Event</mark>','a <b>subset</b> of S','A = {H, M}: a hit or a moderate success'],['<b>Mutually exclusive</b> events','cannot occur together: A ∩ B = ∅','H and F'],['<b>Exhaustive</b> events','at least one of them occurs: their union is S','H, M and F together']])}`},
{id:'set',title:'The language of sets',html:`
<div class="qf-vs">${VEN('u','A ∪ B: A or B')}${VEN('i','A ∩ B: both A and B')}${VEN('c','A′: not A')}${VEN('x','A ∩ B = ∅: exclusive')}</div>
${T(['Symbol','Read','Meaning'],[['a ∈ A','a belongs to A','a is an element of A'],['A ⊆ B','A is a subset of B','every element of A is in B'],['A ∪ B','union','in A, in B, or in both'],['A ∩ B','intersection','in A and in B'],['A \\ B','A except B','in A but not in B'],['A′','complement of A','everything in S except A'],['∅','empty set','no element'],['#A','cardinality','number of elements of A']])}
<div class="box retenir"><b class="t">De Morgan’s laws</b>(A ∪ B)′ = A′ ∩ B′ &nbsp; and &nbsp; (A ∩ B)′ = A′ ∪ B′. The prime turns “or” into “and”, and the other way round.</div>`},
{id:'pr',title:'Probability and its axioms',html:`
${T(['Approach','Based on'],[['<mark class="k">Subjective</mark>','personal judgement or experience, for example an expert’s opinion'],['<mark class="k">Frequentist</mark> (empirical)','the relative frequency after <b>many trials</b>'],['<mark class="k">Classical</mark>','equally likely outcomes (<a href="#quantfin-4">Chapter 4</a>)']])}
<p>An <b>axiom</b> is a rule that is declared, not proven. There are three:</p>
<ol><li><b>Non-negativity</b>: P(A) ≥ 0.</li><li><b>Normalization</b>: P(S) = 1.</li><li><b>Additivity</b>: for <b>mutually exclusive</b> events, P(A ∪ B) = P(A) + P(B).</li></ol>
<div class="box piege"><b class="t">Add only if the events are exclusive</b>Otherwise the intersection is counted twice. The general rule is in <a href="#quantfin-3">Chapter 3</a>.</div>`},
{id:'ev',title:'Random variables and expected value',html:`
<div class="def">A <b>random variable</b> (R.V.) is a <mark class="k">numerical</mark> variable whose value is determined by a random experiment. X is the variable, x one of its values, R<sub>X</sub> its <b>range</b> (all possible values).</div>
<div class="def">The <b>expected value</b> E(X), or μ, is the theoretical mean: the <mark class="k">weighted average</mark> of the values, with their probabilities as weights.</div>
${F('E(X) = Σ x · P(X = x)')}
<div class="box ex"><b class="t">Example · sales of the new product</b>$10,000, $5,000 or $1,000, each with probability 1/3:<br>E(X) = 10,000 × 1/3 + 5,000 × 1/3 + 1,000 × 1/3 = <b>$5,333.33</b>.</div>
<p>The result has a <b>unit</b>, and it does not need to be a possible value: sales are never exactly $5,333.33.</p>`},
{id:'prop',title:'Properties of the expected value',html:`
${T(['Property','Example'],[['E(aX) = a E(X)','the profit is half of sales: 0.5 × 5,333.33 = $2,666.67'],['E(X + Y) = E(X) + E(Y)','other products bring $10,000: total $15,333.33'],['E(b) = b','fixed costs of $5,000 are the same whatever happens']])}
${F('E(aX + cY + b) = a E(X) + c E(Y) + b')}
<div class="box ex"><b class="t">Total profit of the business</b>Variable costs are 50% of the sales of X and 40% of the sales of Y; fixed costs are $5,000.<br>E(0.5X + 0.6Y − 5,000) = 0.5 × 5,333.33 + 0.6 × 10,000 − 5,000 = <b>$3,666.67</b>.</div>
<div class="box piege"><b class="t">Costs of 40% leave 60%</b>Use 0.6, not 0.4, for the profit.</div>`}],
diagrams:`
<div class="dg"><h3>From chance to a number</h3><p class="hint">What each word means.</p><ol class="steps"><li><b>Random experiment</b><small>launching the product</small></li><li><b>Outcome</b><small>H, M or F</small></li><li><b>Random variable</b><small>10,000, 5,000 or 1,000</small></li><li><b>Expected value</b><small>5,333.33</small></li></ol></div>
<div class="dg"><h3>Exclusive or exhaustive?</h3><p class="hint">Two different questions.</p><div class="ipo"><div class="node"><b>Mutually exclusive</b><small>Can they occur together? No.</small></div><div class="arrow">≠</div><div class="node acc"><b>Exhaustive</b><small>Do they cover all the cases? Yes.</small></div></div></div>`,
extraTabs:[QMF.DIST(),
TRI([{title:'Suppliers: G makes material A, H makes material B, J is certified',cats:['G ∪ H','G ∩ H','G \\ J','J′'],items:[{t:'Suppliers of A or B',c:0},{t:'Suppliers of both A and B',c:1},{t:'Suppliers of A that are not certified',c:2},{t:'All suppliers that are not certified',c:3}]},
{title:'Which approach to probability?',cats:['Subjective','Frequentist','Classical'],items:[{t:'An expert says 30%',c:0},{t:'7 hits in 20 trials',c:1},{t:'A fair die: 1/6',c:2},{t:'“I feel it will work”',c:0},{t:'2% of the last 10,000 parts were defective',c:1}]},
{title:'Mutually exclusive?',cats:['Yes','No'],items:[{t:'Heads and tails on one toss',c:0},{t:'Buying a coffee and buying a pastry',c:1},{t:'Even number and 3 on one die',c:0},{t:'Rain and a late train',c:1}]}],'Sorting & matching'),
APPTAB('Problem Set of Chapter 1. The method follows the official solutions; the results were recalculated.',`
<h3 class="ex-h">1. Wiz Tech Fork</h3><p>P(A) = 0.3 (large success), P(B) = 0.4 (medium), P(C) = 0.2 (flop), P(D) = 0.1 (collapse). G = A ∪ B ∪ C and H = B ∪ C ∪ D. Find P(A ∪ B), P(B ∩ C), G′, H′, P(G ∩ H), P(G ∪ H).</p>
${SOL('Solution','The four events are exclusive and exhaustive (0.3 + 0.4 + 0.2 + 0.1 = 1).<br>P(A ∪ B) = <b>0.7</b> · P(B ∩ C) = <b>0</b> · G′ = D · H′ = A.<br>G ∩ H = B ∪ C, so P(G ∩ H) = <b>0.6</b>. G ∪ H = S, so P(G ∪ H) = <b>1</b>. G and H are exhaustive but not exclusive.')}
<h3 class="ex-h">2 to 5. Expected values</h3>
${SOL('Solutions',T(['Exercise','Calculation','E(X)'],[['Website visitors per hour','100 × 0.2 + 200 × 0.3 + 300 × 0.3 + 400 × 0.1 + 500 × 0.1','<b>'+g(m.E([100,200,300,400,500],[.2,.3,.3,.1,.1]))+' visitors</b>'],['Weekly sales','0 × 0.05 + 1 × 0.15 + 2 × 0.3 + 3 × 0.3 + 4 × 0.2','<b>'+g(m.E([0,1,2,3,4],[.05,.15,.3,.3,.2]))+' sales</b>'],['Calls per hour','5 × 0.1 + 6 × 0.2 + 7 × 0.3 + 8 × 0.2 + 9 × 0.1 + 10 × 0.1','<b>'+g(m.E([5,6,7,8,9,10],[.1,.2,.3,.2,.1,.1]))+' calls</b>'],['Weeks for a critical task','1 × 0.2 + 2 × 0.4 + 3 × 0.3 + 4 × 0.1','<b>'+g(m.E([1,2,3,4],[.2,.4,.3,.1]))+' weeks</b>']]))}
<h3 class="ex-h">9. Market shares</h3><p>Customers buy only one of three products: P(A) = 0.3, P(B) = 0.4, P(C) = 0.2.</p>
${SOL('Solution','The three events are <b>not exhaustive</b>: 0.9 &lt; 1. Add D, “buys nothing”, with P(D) = <b>0.1</b>.<br>As a customer buys only one product, the events are exclusive: P(A ∪ B) = <b>0.7</b> and P(A ∪ B ∪ C) = <b>0.9</b>.<div class="box plus"><b class="t">Correction</b>The official solution says that the events overlap, so that P(A ∪ B) cannot be calculated. This contradicts the question, which states that customers can buy only one product. If they could buy several, the official answer would be right.</div>')}
<h3 class="ex-h">10. Consultants</h3><p>A firm expects 18 junior consultants ($200 a day) and 12 senior consultants ($350 a day), plus $100 of fixed costs. Expected daily cost?</p>
${SOL('Solution','E(200J + 350S + 100) = 200 × 18 + 350 × 12 + 100 = <b>$7,900</b>.')}
<h3 class="ex-h">11. Find the mistake</h3><p>GDP growth is 2% with probability 0.2, 1% with probability 0.6, 0% with probability 0.2. A colleague writes 20% × 2% + 6% × 1% + 2% × 0% = 0.46%.</p>
${SOL('Solution','The probabilities 0.6 and 0.2 were written 6% and 2% instead of 60% and 20%. Correct: 2% × 0.2 + 1% × 0.6 + 0% × 0.2 = <b>1%</b>. Keep probabilities in decimals when the variable is already in %.')}
<h3 class="ex-h">12. Study time with breaks</h3><p>9 h (probability 0.5), 12 h (0.3) or 15 h (0.2) a week, plus a 10-minute break per hour.</p>
${SOL('Quick solution','E(T) = 11.1 h. With breaks: E(T + T/6) = 7/6 × 11.1 = <b>12.95 h</b>, that is 12 h 57 min.')}`)],
flashcards:[
K('Notions','Three characteristics of a random experiment?','Unpredictable, repeatable, well-defined set of outcomes.'),
K('Notions','What is the sample space?','The set of <b>all possible outcomes</b>, S.'),
K('Notions','What is an event?','A <b>subset</b> of the sample space.'),
K('Notions','Mutually exclusive events?','They cannot occur together: A ∩ B = ∅.'),
K('Notions','Exhaustive events?','At least one occurs: their union is S.'),
K('Sets','A ∪ B and A ∩ B?','A or B (or both) · both A and B.'),
K('Sets','De Morgan’s laws?','(A ∪ B)′ = A′ ∩ B′ · (A ∩ B)′ = A′ ∪ B′'),
K('Sets','What does A \\ B mean?','A <b>except</b> B.'),
K('Probability','Three axioms?','Non-negativity, normalization P(S) = 1, additivity for exclusive events.'),
K('Probability','What is an axiom?','A rule that is <b>declared</b>, not proven.'),
K('Probability','Subjective or frequentist?','Personal belief · relative frequency over many trials.'),
K('Expected value','Formula of E(X)?','Σ x · P(X = x)'),
K('Expected value','Must E(X) be a possible value of X?','<b>No</b>.'),
K('Expected value','E(aX + b)?','a E(X) + b'),
K('Expected value','E(X + Y)?','E(X) + E(Y), always.')],
S:[
{name:'Part 1',desc:'Events, sets and axioms',q:[
Q('S is the sample space of a die. #S is:',['1','6','21','36'],1),
Q('A = {1, 2, 3} and B = {3, 4}. A ∩ B is:',['{1, 2, 3, 4}','{3}','∅','{4}'],1),
Q('A = {1, 2, 3} and B = {3, 4}. A \\ B is:',['{1, 2}','{3}','{4}','{1, 2, 4}'],0),
Q('(A ∪ B)′ equals:',['A′ ∪ B′','A′ ∩ B′','A ∩ B','S'],1),
Q('P(A) = 0.3, P(B) = 0.5, A and B exclusive. P(A ∪ B)?',['0.15','0.2','0.8','1'],2,'',.8),
Q('An expert estimates a 60% chance of success. This probability is:',['classical','frequentist','subjective','formal'],2)]},
{name:'Part 2',desc:'Expected value',q:[
Q('X is 0 with probability 0.4 and 10 with probability 0.6. E(X)?',['4','5','6','10'],2,'',6),
Q('E(X) = 20. E(3X + 5)?',['23','60','65','75'],2,'3 × 20 + 5.',65),
Q('E(X) = 8 and E(Y) = 3. E(X − 2Y)?',['2','5','11','14'],0,'8 − 6.',2),
Q('Fixed costs are $700. E(700) is:',['0','$350','$700','unknown'],2,'',700),
Q('Variable costs are 30% of sales. The expected profit before fixed costs is:',['0.3 E(X)','0.7 E(X)','1.3 E(X)','E(X) − 0.3'],1),
Q('A game pays $30 with probability 0.2, otherwise nothing. A ticket costs $5. Expected gain?',['−$5','$1','$6','$25'],1,'30 × 0.2 − 5.',1)]},
{name:'Final MCQ',desc:'The whole chapter',q:[
Q('Which event set is exhaustive for a die?',['{1, 2, 3} and {3, 4, 5}','{1, 2, 3} and {3, 4, 5, 6}','{2, 4} and {6}','{1} and {6}'],1,'They overlap in 3, but they cover S.'),
Q('P(A) = 0.35. P(A′)?',['0.35','0.5','0.65','1.35'],2,'',.65),
Q('Which one cannot be a probability?',['0','0.001','1','1.2'],3),
Q('X: 1, 2 or 3 with probabilities 0.5, 0.3, 0.2. E(X)?',['1.7','2','2.3','6'],0,'',1.7),
Q('Three events have probabilities 0.4, 0.3 and 0.2 and are exclusive. They are:',['exhaustive','not exhaustive','impossible','independent'],1,'The sum is 0.9.'),
Q('Repeating the same random experiment once more is called:',['an event','a trial','a range','an axiom'],1),
Q('E(X) = 50 units, selling price €4, fixed costs €60. Expected profit?',['€140','€190','€200','€260'],0,'4 × 50 − 60.',140),
Q('The expected value is best described as:',['the most frequent value','a weighted average','the largest value','the middle of the range'],1)]}]
}));

/* ================= Chapter 2 ================= */
QMF.MK('quantfin-2','Chapter 2','Probability distributions and risk',()=>({id:'qf2',
sections:[
{id:'def',title:'A formal definition of probability',html:`
<p>“Chance” and “likelihood” are only synonyms. In the 1930s, <b>Kolmogorov</b> gave the solution: probability is a <mark class="k">measure</mark>, like the metre for distance. It is defined by a <b>function</b>.</p>
${F('P : 2<sup>S</sup> → [0, 1]','from the set of all events to a number between 0 and 1')}
<p>2<sup>S</sup> is the <mark class="k">power set</mark>: all the subsets of S, including ∅ and S. For a coin: {∅, {Heads}, {Tails}, S}, with probabilities 0, 0.5, 0.5 and 1.</p>
<h3>Three levels of uncertainty</h3>
${T(['','Outcomes known?','Probabilities known?','Example'],[['<b>Uncertainty</b> (risk)','yes','yes','a die'],['<mark class="k">Knightian</mark> uncertainty','yes','<b>no</b>','a start-up’s new product; future CO₂ prices'],['<mark class="k">Radical</mark> uncertainty','<b>no</b>','<b>no</b>','generative AI before it existed; wars; climate change']])}`},
{id:'rv',title:'Discrete and continuous random variables',html:`
<p>Formally, a random variable is a <b>function</b> from the sample space to the real numbers: X : S → ℝ. It gives a number to each outcome, for example Heads → 1 and Tails → 0.</p>
${T(['Type','Range','Example'],[['<mark class="k">Discrete</mark>','<b>countable</b>: you can list the values, even if the list never ends','number of customers'],['<mark class="k">Continuous</mark>','<b>uncountable</b>: an interval of real numbers','a delivery time (<a href="#quantfin-7">Chapter 7</a>)']])}`},
{id:'dist',title:'pmf and CDF',html:`
<p>VR-cade is open 5 hours a day, one customer per hour. X is the number of customers in a day.</p>
<div class="def"><b>Probability mass function (pmf)</b>: f(x) = P(X = x). It is proper if every f(x) ≥ 0 and <mark class="k">Σ f(x) = 1</mark>.<br><b>Cumulative distribution function (CDF)</b>: F(x) = <mark class="k">P(X ≤ x)</mark>.</div>
<p>The CDF of a discrete variable is a <b>step function</b>. It never goes down, starts at 0 and ends at 1.</p>
${T(['You want','You calculate','VR-cade'],[['P(X ≤ 3)','F(3)','<b>0.55</b>'],['P(X &lt; 3)','F(2)','<b>0.25</b>'],['P(X &gt; 3)','1 − F(3)','<b>0.45</b>'],['P(X ≥ 3)','1 − F(2)','<b>0.75</b>'],['P(2 &lt; X ≤ 4)','F(4) − F(2)','<b>0.60</b>'],['P(X &lt; 2 or X &gt; 4)','F(1) + 1 − F(4)','<b>0.25</b>']])}
<div class="box piege"><b class="t">&lt; or ≤ ?</b>For a discrete variable it changes the answer. “Less than 3” stops at 2.</div>`},
{id:'var',title:'Variance and standard deviation',html:`
<div class="def">The <b>variance</b> is the expected squared distance to the mean. The <b>standard deviation</b> σ is its square root. In business they measure <mark class="k">risk</mark>.</div>
${F('Var(X) = E[(X − μ)²] = <b>E(X²) − μ²</b> &nbsp; · &nbsp; σ = √Var(X)')}
<h3>VR-cade, in one table</h3>
${T(['x','f(x)','x f(x)','x² f(x)'],VX.map((x,i)=>[x,VP[i],g(x*VP[i]),g(x*x*VP[i])]).concat([['<b>Sum</b>','<b>1</b>','<b>3.2</b>','<b>11.9</b>']]))}
<p>μ = <b>3.2 customers</b>. Var(X) = 11.9 − 3.2² = <b>1.66</b> customers². σ = √1.66 ≈ <b>1.29 customers</b>.</p>
<div class="box piege"><b class="t">E(X²) is not [E(X)]²</b>If they were equal, the variance would always be 0.</div>
<h3>Units</h3>
<p>If X is in dollars, the variance is in <b>dollars squared</b> and σ is in <b>dollars</b>. That is why σ is easier to interpret. A probability has no unit.</p>
${F('σ(aX) = |a| σ(X) &nbsp; · &nbsp; Var(aX) = a² Var(X)','Complement: exercise 6 of the Problem Set shows it with a = 100')}`},
{id:'uni',title:'The discrete uniform distribution',html:`
<p>All values have the <mark class="k">same probability</mark>: 1/6 for each face of a die. With a die, E(X) = 3.5, Var(X) = 35/12 ≈ 2.92 and σ ≈ 1.71.</p>
${BAR([1,2,3,4,5,6],Array(6).fill(1/6),'Uniform pmf of a die')}`}],
diagrams:`
<div class="dg"><h3>Two graphs for one distribution</h3><p class="hint">VR-cade: the height of a bar, then the running total.</p>${BAR(VX,VP,'pmf')}${STEP(VX,VP,'CDF')}</div>
<div class="dg"><h3>Three steps to the standard deviation</h3><p class="hint">One table is enough.</p><ol class="steps"><li><b>μ</b><small>Σ x f(x)</small></li><li><b>E(X²)</b><small>Σ x² f(x)</small></li><li><b>Var</b><small>E(X²) − μ²</small></li><li><b>σ</b><small>√Var</small></li></ol></div>`,
extraTabs:[QMF.DIST(),
TRI([{title:'Which level of uncertainty?',cats:['Risk','Knightian','Radical'],items:[{t:'A lottery with known odds',c:0},{t:'Will my new product be a hit?',c:1},{t:'The next unknown technology',c:2},{t:'Tossing a coin',c:0},{t:'Three CO₂ price scenarios, no probabilities',c:1},{t:'A political event nobody imagined',c:2}]},
{title:'Which formula? (X discrete)',cats:['F(5)','F(4)','1 − F(5)','1 − F(4)'],items:[{t:'P(X ≤ 5)',c:0},{t:'P(X < 5)',c:1},{t:'P(X > 5)',c:2},{t:'P(X ≥ 5)',c:3},{t:'“at most 5”',c:0},{t:'“at least 5”',c:3},{t:'“more than 5”',c:2}]}],'Sorting & matching'),
APPTAB('Problem Set of Chapter 2. The method follows the official solutions; the results were recalculated.',`
<h3 class="ex-h">1. Prove that Var(X) = E(X²) − μ²</h3>
${SOL('Proof','E[(X − μ)²] = E[X² − 2μX + μ²] = E(X²) − 2μE(X) + μ² (properties of E; μ is a constant)<br>= E(X²) − 2μ² + μ² = <b>E(X²) − μ²</b>.')}
<h3 class="ex-h">3. Office hour</h3><p>f(1) = 0.2, f(2) = 0.4, f(3) = 0.4. Find E(X), Var(X), σ, F(1.5), P(X &gt; 1) and P(1 &lt; X ≤ 3).</p>
${SOL('Solution','E(X) = <b>2.2 students</b>. E(X²) = 5.4, so Var(X) = 5.4 − 4.84 = <b>0.56 students²</b> and σ = <b>0.7483 students</b>.<br>The pmf at 1.5 is 0 (impossible value) but the CDF is F(1.5) = <b>0.2</b>.<br>P(X &gt; 1) = 1 − 0.2 = <b>0.8</b> · P(1 &lt; X ≤ 3) = 1 − 0.2 = <b>0.8</b>.')}
<h3 class="ex-h">5 to 9. Five businesses</h3>
${SOL('Solutions',T(['Exercise','E(X)','σ','Question c)'],[['Website (server limit 350)',g(m.E([100,200,300,400,500],[.2,.3,.3,.1,.1])),g(m.S([100,200,300,400,500],[.2,.3,.3,.1,.1])),'P(X &gt; 350) = <b>0.2</b>'],['Weekly sales',g(m.E([0,1,2,3,4],[.05,.15,.3,.3,.2])),g(m.S([0,1,2,3,4],[.05,.15,.3,.3,.2])),'commission of $100 per sale: E = $245, σ = $111.69'],['Call center (8 calls handled)',g(m.E([5,6,7,8,9,10],[.1,.2,.3,.2,.1,.1])),g(m.S([5,6,7,8,9,10],[.1,.2,.3,.2,.1,.1])),'P(X &gt; 8) = <b>0.2</b>'],['Critical task (3 weeks)',g(m.E([1,2,3,4],[.2,.4,.3,.1])),g(m.S([1,2,3,4],[.2,.4,.3,.1])),'P(X &gt; 3) = <b>0.1</b>'],['Daily demand',g(m.E([0,1,2,3,4],[.1,.2,.3,.3,.1])),g(m.S([0,1,2,3,4],[.1,.2,.3,.3,.1])),'F(3) = 0.9 → stock <b>3 units</b>']]))}
<h3 class="ex-h">10. Deliveries: 4, 5, 6, 7 or 8, equally likely</h3>
${SOL('Solution','Uniform distribution: f(x) = 1/5. E(X) = <b>6 deliveries</b>, Var(X) = 38 − 36 = <b>2</b>, σ ≈ <b>1.41 deliveries</b>.')}
<h3 class="ex-h">11. Flash sale: 10 to 15 orders, equally likely</h3>
${SOL('Solution','P(X ≤ 12) = 3/6 = <b>0.5</b> · P(X &gt; 13) = 1 − 4/6 = <b>1/3</b> · P(11 &lt; X ≤ 14) = 5/6 − 2/6 = <b>0.5</b>.')}
<h3 class="ex-h">12. Compensation equal to X²</h3><p>E(X) = $2,800, σ = $1,249. Find E(X²) without the table.</p>
${SOL('Solution','From Var(X) = E(X²) − μ²: E(X²) = σ² + μ² = 1,560,000 + 7,840,000 = <b>9,400,000</b>, so $9.4 million.')}`)],
flashcards:[
K('Definition','Formal definition of probability?','A <b>function</b> P from the power set 2<sup>S</sup> to [0, 1] that respects the axioms.'),
K('Definition','What is the power set?','The set of <b>all subsets</b> of S, including ∅ and S.'),
K('Uncertainty','Knightian uncertainty?','Outcomes known, <b>probabilities unknown</b>.'),
K('Uncertainty','Radical uncertainty?','<b>Neither</b> the outcomes nor the probabilities are known.'),
K('R.V.','Formal definition of a random variable?','A function from S to the real numbers.'),
K('R.V.','Discrete or continuous?','Countable range · uncountable range.'),
K('pmf / CDF','What is the pmf?','f(x) = P(X = x)'),
K('pmf / CDF','What is the CDF?','F(x) = P(X ≤ x)'),
K('pmf / CDF','P(a < X ≤ b)?','F(b) − F(a)'),
K('pmf / CDF','P(X > a)?','1 − F(a)'),
K('pmf / CDF','Two conditions for a proper pmf?','f(x) ≥ 0 and Σ f(x) = 1'),
K('Variance','Two formulas of the variance?','E[(X − μ)²] = E(X²) − μ²'),
K('Variance','Unit of the variance if X is in euros?','<b>Euros squared</b>; σ is in euros.'),
K('Variance','What does σ measure in business?','<b>Risk</b>, dispersion around the mean.'),
K('Variance','σ(100X)?','100 σ(X)'),
K('Uniform','Discrete uniform distribution?','All values have the same probability.')],
S:[
{name:'Part 1',desc:'Definitions, pmf and CDF',q:[
Q('S has 3 elements. The power set has:',['3 elements','6 elements','8 elements','9 elements'],2,'2³.'),
Q('Outcomes are known but probabilities are not. This is:',['risk','Knightian uncertainty','radical uncertainty','certainty'],1),
Q('f(0) = 0.2, f(1) = 0.5, f(2) = k. For a proper pmf, k is:',['0.2','0.3','0.7','1'],1,'',.3),
Q('F(4) = 0.7 and F(2) = 0.25. P(2 < X ≤ 4)?',['0.25','0.45','0.7','0.95'],1,'',.45),
Q('X is a whole number and F(5) = 0.6. P(X ≥ 6)?',['0.4','0.5','0.6','1'],0,'',.4),
Q('The CDF of a discrete variable looks like:',['a bell','a staircase','a straight line down','a circle'],1)]},
{name:'Part 2',desc:'Variance and units',q:[
Q('E(X) = 3 and E(X²) = 13. Var(X)?',['2','4','10','16'],1,'13 − 9.',4),
Q('Var(X) = 25 dollars². σ is:',['5 dollars','5 dollars²','12.5 dollars','625 dollars'],0,'',5),
Q('X is 0 or 1 with probability 0.5 each. σ is:',['0.25','0.5','0.71','1'],1,'√(0.5 − 0.25).',.5),
Q('σ(X) = 2. σ(10X) is:',['2','12','20','200'],2,'',20),
Q('Two projects have the same expected profit. The riskier one has:',['the larger σ','the smaller σ','the larger μ','the lower price'],0),
Q('X is in days. Its variance is in:',['days','days²','√days','no unit'],1)]},
{name:'Final MCQ',desc:'The whole chapter',q:[
Q('X: 0, 1, 2 with probabilities 0.25, 0.5, 0.25. Var(X)?',['0.25','0.5','1','1.5'],1,'E(X²) = 1.5, μ = 1.',.5),
Q('For a fair die, P(X < 3) is:',['1/6','1/3','1/2','2/3'],1),
Q('F(−∞) and F(∞) are:',['0 and 1','−1 and 1','0 and ∞','1 and 0'],0),
Q('X: 10 or 20, equally likely. E(X) and σ?',['15 and 5','15 and 25','10 and 5','15 and 10'],0),
Q('“At least 4” means:',['X > 4','X ≥ 4','X ≤ 4','X < 4'],1),
Q('A CDF can never:',['be flat','go down','equal 0.5','reach 1'],1),
Q('σ = 3 and μ = 4. E(X²)?',['7','16','25','49'],2,'9 + 16.',25),
Q('Which quantity has no unit?',['The variance','A probability','The expected value','The standard deviation'],1)]}]
}));

/* ================= Chapter 3 ================= */
const HT=[['1/2','A',[['5/12','H','5/24'],['1/3','M','1/6'],['1/4','F','1/8']]],['1/2','A′',[['1/4','H','1/8'],['1/3','M','1/6'],['5/12','F','5/24']]]];
QMF.MK('quantfin-3','Chapter 3','Conditional probability and Bayes',()=>({id:'qf3',
sections:[
{id:'add',title:'The addition law',html:`
${F('P(A ∪ B) = P(A) + P(B) − <b>P(A ∩ B)</b>')}
<p>The intersection was counted twice, so it is subtracted once. If A and B are <b>mutually exclusive</b>, P(A ∩ B) = 0 and you simply add.</p>`},
{id:'cond',title:'Conditional probability',html:`
<div class="def">P(A | B), “the probability of A <b>given</b> B”, is the probability of A when we <mark class="k">know that B has occurred</mark>. Without this information, P(A) is <b>unconditional</b>.</div>
${F('P(A | B) = '+fr('P(A ∩ B)','P(B)'),'with P(B) ≠ 0')}
<p>Knowing B <mark class="k">reduces the sample space</mark> to B: we look at the share of B that is also in A.</p>
<h3>Example · advertising (A) and success of the product</h3>
${T(['','H','M','F','Total'],[['<b>A</b> (ads)','5/24','1/6','1/8','<b>1/2</b>'],['<b>A′</b> (no ads)','1/8','1/6','5/24','<b>1/2</b>'],['<b>Total</b>','<b>1/3</b>','<b>1/3</b>','<b>1/3</b>','<b>1</b>']])}
<p>P(H | A) = (5/24) ÷ (1/2) = <b>5/12</b> ≈ 0.417. It is higher than P(H) = 1/3: advertising is <b>informative</b>.</p>
<div class="box piege"><b class="t">Inside the table or conditional?</b>The cells give P(A <b>and</b> H). To get P(H <b>given</b> A), divide by the total of the line A.</div>`},
{id:'mult',title:'Multiplication law and probability tree',html:`
${F('P(A ∩ B) = P(A | B) P(B) = P(B | A) P(A)')}
<p>A <mark class="k">probability tree</mark> shows two or more experiments in sequence. <b>Multiply along a branch, add between branches.</b> The order of the experiments does not change the results.</p>`},
{id:'ind',title:'Independent events',html:`
<div class="def">A and B are <b>independent</b> if knowing one does not change the probability of the other: <mark class="k">P(A | B) = P(A)</mark>.</div>
${F('Independent ⇔ P(A ∩ B) = P(A) P(B)')}
<p>Weather changes the sales of a barbecue, but not those of a 3D printer. One condition is enough to prove independence. If A and B are independent, so are A and B′.</p>
${T(['','Mutually exclusive','Independent'],[['Together?','never: P(A ∩ B) = 0','possible: P(A ∩ B) = P(A) P(B)'],['Information','if A occurs, B is impossible','A says nothing about B'],['Example','Hit and Failure','two coin tosses']])}
<div class="box piege"><b class="t">Not the same thing!</b>Two exclusive events with positive probabilities are <b>never</b> independent. And independence is about probabilities, not about causes.</div>`},
{id:'bayes',title:'Total probability and Bayes’ formula',html:`
${F('P(T) = P(T | D) P(D) + P(T | D′) P(D′)','law of total probability: add the branches of the tree that end in T')}
${F('P(D | T) = '+fr('P(T | D) P(D)','P(T)'),'Bayes’ formula: it reverses the event and the condition')}
${T(['Word','Meaning'],[['<mark class="k">Prior</mark> P(D)','before the observation'],['<mark class="k">Posterior</mark> P(D | T)','after observing T'],['<b>Bayesian updating</b>','moving from the prior to the posterior']])}
<div class="box ex"><b class="t">Example of the course · Covid test</b>P(D) = 0.08, P(T | D) = 0.95, P(T | D′) = 0.03.<br>P(T) = 0.95 × 0.08 + 0.03 × 0.92 = <b>0.1036</b>.<br>P(D | T) = 0.076 ÷ 0.1036 = <b>0.734</b>. After a positive test, the person has a 73% chance of being ill, not 95%.</div>
${TREE([['0.08','D',[['0.95','T','0.0760'],['0.05','T′','0.0040']]],['0.92','D′',[['0.03','T','0.0276'],['0.97','T′','0.8924']]]],'Probability tree of the Covid test')}
<div class="box plus"><b class="t">Correction</b>On the croissant slide, the fraction in the “alternative solution” is first written upside down. The right one is P(Cr | Co) = P(Co | Cr) × P(Cr) ÷ P(Co) = 0.8 × 0.7 ÷ 0.575 = <b>0.974</b>, as in the calculation below it.</div>`}],
diagrams:`
<div class="dg"><h3>The tree of the new product</h3><p class="hint">Multiply along, add between: P(H) = 5/24 + 1/8 = 1/3.</p>${TREE(HT,'Advertising, then success')}</div>
<div class="dg"><h3>Which law do I need?</h3><p class="hint">Read the words of the question.</p><div class="bz-grid"><div class="bz-card"><span class="en">“or”</span><b>Addition law</b></div><div class="bz-card"><span class="en">“and”, “both”</span><b>Multiplication law</b></div><div class="bz-card"><span class="en">“given”, “if”, “among”</span><b>Conditional probability</b></div><div class="bz-card"><span class="en">overall probability</span><b>Total probability</b></div><div class="bz-card"><span class="en">reverse the condition</span><b>Bayes</b></div></div></div>`,
extraTabs:[QMF.BAY(),
TRI([{title:'How do you write it? (L: late, B: bad weather)',cats:['P(L)','P(L | B)','P(L ∩ B)','P(B | L)'],items:[{t:'5% of students are late',c:0},{t:'In bad weather, 20% are late',c:1},{t:'2% of days have both bad weather and late students',c:2},{t:'Among late days, 40% had bad weather',c:3}]},
{title:'Exclusive, independent, or neither?',cats:['Exclusive','Independent','Neither'],items:[{t:'Hit and Failure of the same product',c:0},{t:'Two different coin tosses',c:1},{t:'P(A) = 0.5, P(B) = 0.4, P(A ∩ B) = 0.2',c:1},{t:'P(A) = 0.5, P(B) = 0.4, P(A ∩ B) = 0',c:0},{t:'P(A) = 0.5, P(B) = 0.4, P(A ∩ B) = 0.3',c:2}]}],'Sorting & matching'),
APPTAB('Problem Set of Chapter 3. The method follows the official solutions; the results were recalculated.',`
<h3 class="ex-h">2. Can exclusive events be independent?</h3>
${SOL('Solution','No. Exclusive means P(A ∩ B) = 0. Independent means P(A ∩ B) = P(A) P(B). Both together would require P(A) = 0 or P(B) = 0, which is excluded.')}
<h3 class="ex-h">4 and 5. Defects and cash registers</h3><p>Independent defects: screen 0.03, battery 0.05. Both? · Two registers fail with probabilities 0.08 and 0.05. Neither fails?</p>
${SOL('Solution','Both defects: 0.03 × 0.05 = <b>0.0015</b>. No failure: 0.92 × 0.95 = <b>0.874</b>.')}
<h3 class="ex-h">6. Beta testing</h3>${T(['','Breakthrough G','Mixed M','Unsuccessful U'],[['Beta testing B','0.24','0.12','0.04'],['No beta testing B′','0.12','0.18','0.30']])}
${SOL('Solution','P(G | B) = 0.24 ÷ 0.40 = <b>0.6</b> but P(G) = 0.36: <b>not independent</b>.<br>P(U | B) = 0.04 ÷ 0.40 = <b>0.1</b> and P(U | B′) = 0.30 ÷ 0.60 = <b>0.5</b>. An unsuccessful launch is less likely with beta testing. Do not say that beta testing <b>causes</b> it: the data show a link, not a cause.')}
<h3 class="ex-h">7. Social media campaign</h3><p>P(C) = 0.4, P(B | C) = 0.7, P(B) = 0.5. Find P(C | B).</p>
${SOL('Solution','P(C | B) = 0.7 × 0.4 ÷ 0.5 = <b>0.56</b>.')}
<h3 class="ex-h">8. Computer chips</h3><p>P(D) = 0.05, P(T | D) = 0.9, P(T | D′) = 0.02.</p>
${SOL('Solution','P(T) = 0.9 × 0.05 + 0.02 × 0.95 = <b>0.064</b>. P(D | T) = 0.045 ÷ 0.064 ≈ <b>0.703</b>.')}
<h3 class="ex-h">10. Google and Microsoft</h3><p>P(G) = 0.8, P(M | G) = 0.7, P(M′ | G′) = 0.9. Find P(G ∩ M), then P(G | M′).</p>
${SOL('Solution','P(G ∩ M) = 0.7 × 0.8 = <b>0.56</b>.<br>P(M′) = 0.3 × 0.8 + 0.9 × 0.2 = 0.42, so P(G | M′) = 0.24 ÷ 0.42 ≈ <b>0.571</b>. The bad news from Microsoft lowers the prior 0.8 to 0.571.')}
<h3 class="ex-h">11. Training and satisfaction</h3><p>P(T) = 0.75, P(C | T) = 0.8, P(C′ | T′) = 0.6. Satisfaction is low: P(T | C′)?</p>
${SOL('Solution','P(T ∩ C) = 0.8 × 0.75 = 0.6. P(C′) = 0.2 × 0.75 + 0.6 × 0.25 = <b>0.3</b>.<br>P(T | C′) = 0.2 × 0.75 ÷ 0.3 = <b>0.5</b>. Prior 0.75, posterior 0.5.<div class="box plus"><b class="t">Correction</b>The official solution finds 0.167 because it uses P(T) = 0.25 in Bayes’ formula. But 0.25 is P(T′); the question gives <b>P(T) = 0.75</b>, which the solution itself uses in the previous steps.</div>')}
<h3 class="ex-h">12. Film and weather</h3><p>70% chance of success if the weather is bad, and 30% chance of failure if it is good. Does the weather help you predict?</p>
${SOL('Solution','No. The probability of success is 70% in both cases: the events are <b>independent</b>, so the posterior equals the prior.')}
<h3 class="ex-h">13. Reverse the tree</h3><p>From the tree of the new product, find P(A | H), P(A | M), P(A | F).</p>
${SOL('Solution','P(A | H) = (5/24) ÷ (1/3) = <b>5/8</b> · P(A | M) = <b>1/2</b> · P(A | F) = (1/8) ÷ (1/3) = <b>3/8</b>.')}`)],
flashcards:[
K('Laws','Addition law?','P(A ∪ B) = P(A) + P(B) − P(A ∩ B)'),
K('Laws','Conditional probability?','P(A | B) = P(A ∩ B) ÷ P(B)'),
K('Laws','Multiplication law?','P(A ∩ B) = P(A | B) P(B)'),
K('Laws','Law of total probability?','P(T) = P(T | D) P(D) + P(T | D′) P(D′)'),
K('Laws','Bayes’ formula?','P(D | T) = P(T | D) P(D) ÷ P(T)'),
K('Tree','Two rules of the probability tree?','<b>Multiply</b> along a branch, <b>add</b> between branches.'),
K('Independence','Definition of independent events?','P(A | B) = P(A)'),
K('Independence','Multiplication law for independent events?','P(A ∩ B) = P(A) P(B)'),
K('Independence','Can exclusive events be independent?','<b>No</b> (if their probabilities are positive).'),
K('Independence','A and B independent: what about A and B′?','Independent too.'),
K('Bayes','Prior and posterior?','Before the observation · after it.'),
K('Bayes','What is Bayes’ formula for?','To <b>reverse</b> the event and the condition.'),
K('Bayes','Covid test: P(D | T)?','About <b>73%</b>, although the test detects 95% of cases.'),
K('Idea','What is the reduced sample space?','The event that we know has occurred.')],
S:[
{name:'Part 1',desc:'Laws and independence',q:[
Q('P(A) = 0.5, P(B) = 0.4, P(A ∩ B) = 0.2. P(A ∪ B)?',['0.2','0.7','0.9','1.1'],1,'',.7),
Q('Same data. P(A | B)?',['0.2','0.4','0.5','0.8'],2,'0.2 ÷ 0.4.',.5),
Q('Same data. A and B are:',['exclusive','independent','exhaustive','identical'],1,'0.5 × 0.4 = 0.2.'),
Q('P(B) = 0.3 and P(A | B) = 0.6. P(A ∩ B)?',['0.18','0.3','0.5','0.9'],0,'',.18),
Q('In a tree, along one branch you:',['add','multiply','divide','subtract'],1),
Q('Three independent machines work with probability 0.9 each. All work?',['0.27','0.729','0.81','0.9'],1,'0.9³.',.729)]},
{name:'Part 2',desc:'Total probability and Bayes',q:[
Q('P(D) = 0.1, P(T | D) = 0.8, P(T | D′) = 0.2. P(T)?',['0.08','0.18','0.26','1'],2,'0.08 + 0.18.',.26),
Q('Same data. P(D | T)?',['0.08','0.31','0.8','0.9'],1,'0.08 ÷ 0.26.',.08/.26),
Q('The posterior probability is the one:',['before the observation','after the observation','without condition','of the sample space'],1),
Q('P(D | T) = P(D). Observing T is:',['very informative','not informative','impossible','certain'],1),
Q('Bayes’ formula is used to find P(A | B) from:',['P(B | A)','P(A′)','P(A ∪ B) alone','P(S)'],0),
Q('A disease is rare. After a positive test, P(D | T) is often:',['equal to 1, by definition','lower than people expect','negative','equal to P(T)'],1)]},
{name:'Final MCQ',desc:'The whole chapter',q:[
Q('P(A) = 0.6 and P(B) = 0.5, independent. P(A ∪ B)?',['0.3','0.8','1','1.1'],1,'0.6 + 0.5 − 0.3.',.8),
Q('A and B are exclusive, P(A) = 0.3, P(B) = 0.2. P(A | B)?',['0','0.06','0.3','0.5'],0,'',0),
Q('40% of clients are students. 25% of students and 10% of others buy. P(buy)?',['0.10','0.16','0.25','0.35'],1,'0.1 + 0.06.',.16),
Q('Same data. A client buys. Probability of being a student?',['0.25','0.4','0.625','0.84'],2,'0.10 ÷ 0.16.',.625),
Q('P(late) = 0.05 and P(late | snow) = 0.2. Late and snow are:',['independent','not independent','exclusive','exhaustive'],1),
Q('The order of two experiments in a tree:',['changes the final results','does not change the results','must be alphabetical','depends on S'],1),
Q('P(A) = 0.4, P(A | B) = 0.4. P(A | B′)?',['0','0.4','0.6','1'],1,'Independence also holds with B′.',.4),
Q('P(H ∩ A) = 5/24 and P(A) = 1/2. P(H | A)?',['5/48','5/24','5/12','1/2'],2)]}]
}));

/* ================= Chapter 4 ================= */
const B5=[0,1,2,3,4,5].map(x=>m.B(5,.05,x)),B10=[...Array(11).keys()].map(x=>m.B(10,.05,x));
QMF.MK('quantfin-4','Chapter 4','Counting and the binomial distribution',()=>({id:'qf4',
sections:[
{id:'cnt',title:'Classical approach and counting principle',html:`
<div class="def"><b>Classical approach</b>: when all outcomes are <mark class="k">equally likely</mark>, P(A) = favourable outcomes ÷ total number of outcomes.</div>
<div class="def"><b>Basic counting principle</b>: a procedure with k stages and n<sub>i</sub> possibilities at each stage has <mark class="k">n₁ × n₂ × … × n<sub>k</sub></mark> possibilities in total.</div>
${F('∏ n<sub>i</sub> = n₁ · n₂ · … · n<sub>k</sub>','∏ is to multiplication what Σ is to addition')}
${T(['Situation','Total','Probability'],[['Two dice, two 6s','6 × 6 = 36','1/36 ≈ 0.028'],['Two coins and a die: Heads, Heads, 6','2 × 2 × 6 = 24','1/24 ≈ 0.042'],['MCQ, 10 questions, 4 choices','4¹⁰ = 1,048,576 ways to answer','all right by chance: 1/1,048,576'],['Subsets of a set of n elements','2ⁿ','{H, M, F}: 2³ = 8']])}`},
{id:'comb',title:'Combinations',html:`
<div class="def">A <b>combination</b> is a way of choosing r items out of n when the <mark class="k">order does not matter</mark>.</div>
${F('<sub>n</sub>C<sub>r</sub> = '+fr('n!','r! (n − r)!'),'“n choose r” · n! = n × (n − 1) × … × 1 · 0! = 1')}
<div class="box ex"><b class="t">Example</b>2 defective printers among 5: ${'<sub>5</sub>C<sub>2</sub>'} = (5 × 4) ÷ (2 × 1) = <b>10</b> possibilities.</div>
<p>Learn where the <b>nCr</b> key is on your calculator. For large numbers, simplify by hand: <sub>150</sub>C<sub>2</sub> = 150 × 149 ÷ 2 = 11,175, whereas 150! causes an error.</p>`},
{id:'bern',title:'Bernoulli trials',html:`
<div class="def">A <b>Bernoulli trial</b> is a random experiment with <mark class="k">two outcomes</mark>: “success” (probability p) and “failure” (probability q = 1 − p). The trials are <b>independent</b> and p never changes.</div>
<p>“Success” is only a name: here it means finding a <b>defective</b> printer.</p>`},
{id:'bin',title:'The binomial distribution',html:`
<div class="def">X, the <b>number of successes</b> in n independent Bernoulli trials, follows a <mark class="k">binomial distribution</mark>: X ~ B(n, p).</div>
${F('P(X = x) = <sub>n</sub>C<sub>x</sub> p<sup>x</sup> q<sup>n − x</sup>','number of arrangements × probability of each one')}
${F('E(X) = np &nbsp; · &nbsp; Var(X) = npq &nbsp; · &nbsp; σ = √(npq)')}
<h3>Five printers, 5% defective</h3>
${T(['x','<sub>5</sub>C<sub>x</sub>','f(x)','F(x)'],[0,1,2,3].map(x=>[x,m.C(5,x),n(B5[x],6),n(m.sum(B5.slice(0,x+1)),6)]))}
${BAR([0,1,2,3,4,5],B5,'Binomial pmf, n = 5, p = 0.05')}
<h3>Ten printers a day: more than 2 defective?</h3>
<p>“More than 2” covers 8 cases. Use the <b>complement</b>:</p>
${F('P(X &gt; 2) = 1 − f(0) − f(1) − f(2) = 1 − 0.5987 − 0.3151 − 0.0746 = <b>0.0115</b>')}
<p>E(X) = 10 × 0.05 = <b>0.5 printer</b> and σ = √0.475 ≈ <b>0.69 printer</b>.</p>
<div class="box plus"><b class="t">Correction</b>The slide gives σ = 0.68. The exact value is 0.6892, which rounds to 0.69.</div>
<div class="box retenir"><b class="t">Is it binomial? Four checks</b>A fixed number of trials · two outcomes · the same p each time · independent trials.</div>`}],
diagrams:`
<div class="dg"><h3>Reading the binomial formula</h3><p class="hint">P(X = 2) with 5 printers.</p><div class="ipo"><div class="node"><b><sub>5</sub>C<sub>2</sub> = 10</b><small>where are the 2 defective ones?</small></div><div class="arrow">×</div><div class="node acc"><b>0.05²</b><small>2 successes</small></div><div class="arrow">×</div><div class="node acc"><b>0.95³</b><small>3 failures</small></div><div class="arrow">=</div><div class="node dark"><b>0.0214</b></div></div></div>
<div class="dg"><h3>Ten printers, p = 5%</h3><p class="hint">Darker bars: more than 2 defective printers.</p>${BAR([0,1,2,3,4,5],B10.slice(0,6),'Binomial pmf, n = 10',x=>x>2)}</div>`,
extraTabs:[QMF.BIN(),
TRI([{title:'Which counting tool?',cats:['n₁ × n₂ × …','nCr','2ⁿ'],items:[{t:'3 colours and 2 sizes of T-shirt',c:0},{t:'A committee of 3 out of 7 people',c:1},{t:'All possible sub-teams of 10 people',c:2},{t:'Two products out of 150',c:1},{t:'4 themes and 3 channels',c:0}]},
{title:'Binomial or not?',cats:['Binomial','Not binomial'],items:[{t:'Number of heads in 20 tosses',c:0},{t:'Number of tosses until the first head',c:1,w:'The number of trials is not fixed.'},{t:'Responses among 500 independent customers',c:0},{t:'Defective parts drawn without replacement from a box of 10',c:1,w:'p changes after each draw.'},{t:'Deals closed in 6 independent meetings',c:0}]}],'Sorting & matching'),
APPTAB('Problem Set of Chapter 4. The method follows the official solutions; the results were recalculated.',`
<h3 class="ex-h">1 to 4. Counting</h3>
${SOL('Solutions','T-shirts: 3 × 2 = <b>6</b>. Campaigns: 4 × 3 = <b>12</b>. Three customer segments: 2³ = <b>8</b> subsets. Ten employees: 2¹⁰ = <b>1,024</b> sub-teams, including the empty one.')}
<h3 class="ex-h">6. Joe, Brooks and Kerry</h3><p>6, 3 and 4 applications for three positions, chosen at random.</p>
${SOL('Solution','6 × 3 × 4 = 72 teams, only one is the right one: 1/72 = <b>0.0139</b>.')}
<h3 class="ex-h">7 and 8. Combinations</h3><p>3 members out of 7 · 2 products out of 150.</p>
${SOL('Solution','<sub>7</sub>C<sub>3</sub> = <b>35</b>. <sub>150</sub>C<sub>2</sub> = <b>11,175</b>.')}
<h3 class="ex-h">9. Focus group of 20, 80% like the product</h3>
${SOL('Solution','a) P(X ≤ 1) = 0.2²⁰ + 20 × 0.8 × 0.2¹⁹ ≈ <b>8.49 × 10⁻¹³</b>, almost impossible.<br>b) P(X &gt; 2) = 1 − F(2) ≈ <b>1</b>.<br>c) E(X) = <b>16 people</b>. d) σ = √3.2 ≈ <b>1.789 people</b>.')}
<h3 class="ex-h">10. Survey sent to 500 customers, 40% answer</h3>
${SOL('Solution','E(X) = <b>200 responses</b>, σ = √120 ≈ <b>10.95 responses</b>.')}
<h3 class="ex-h">11. Ten tasks, 75% on time</h3>
${SOL('Solution','All on time: 0.75¹⁰ = <b>0.0563</b>. E(X) = <b>7.5 tasks</b>, σ = √1.875 ≈ <b>1.369 tasks</b>.')}
<h3 class="ex-h">12. Six meetings, 20% success, $1,000 per deal</h3>
${SOL('Solution','E(X) = 1.2 deals, so E(1,000X) = <b>$1,200</b>. σ ≈ 0.98.<br>Great day: μ + 2σ ≈ 3.16 → 3 deals, <b>$3,000</b>. Bad day: μ − 2σ ≈ −0.76 → 0 deals, <b>$0</b>.')}
<h3 class="ex-h">13. Exactly 3 heads in 5 tosses, two ways</h3>
${SOL('Solution','Binomial: <sub>5</sub>C<sub>3</sub> × 0.5³ × 0.5² = <b>0.3125</b>. Classical: 10 favourable sequences out of 2⁵ = 32 → 10/32 = <b>0.3125</b>. The two methods agree when p = 0.5, because all the sequences are then equally likely.')}`)],
flashcards:[
K('Counting','Classical probability?','Favourable outcomes ÷ total number, if all are <b>equally likely</b>.'),
K('Counting','Basic counting principle?','Multiply the possibilities of each stage.'),
K('Counting','Number of subsets of a set with n elements?','2ⁿ'),
K('Counting','Formula of nCr?','n! ÷ [r! (n − r)!]'),
K('Counting','When do you use a combination?','When the <b>order does not matter</b>.'),
K('Counting','0! ?','1'),
K('Bernoulli','What is a Bernoulli trial?','An experiment with two outcomes, success (p) and failure (q = 1 − p).'),
K('Binomial','Binomial formula?','P(X = x) = nCx p<sup>x</sup> q<sup>n−x</sup>'),
K('Binomial','E(X) and σ of a binomial?','np · √(npq)'),
K('Binomial','Four conditions?','Fixed n, two outcomes, constant p, independent trials.'),
K('Binomial','“At least one”: quick method?','1 − P(X = 0) = 1 − qⁿ'),
K('Binomial','P(X > 2)?','1 − f(0) − f(1) − f(2)')],
S:[
{name:'Part 1',desc:'Counting',q:[
Q('A code has 4 digits from 0 to 9. How many codes?',['40','256','5,040','10,000'],3,'10⁴.',10000),
Q('<sub>6</sub>C<sub>2</sub> is:',['12','15','30','36'],1,'6 × 5 ÷ 2.',15),
Q('A set has 5 elements. Number of subsets?',['10','25','32','120'],2,'2⁵.',32),
Q('Two dice: probability of a double 1?',['1/6','1/12','1/36','2/6'],2),
Q('Choosing 2 employees out of 10 for the same task. How many pairs?',['20','45','90','100'],1,'',45),
Q('4! equals:',['4','10','16','24'],3,'',24)]},
{name:'Part 2',desc:'Binomial distribution',q:[
Q('n = 3, p = 0.5. P(X = 3)?',['0.125','0.25','0.375','0.5'],0,'',m.B(3,.5,3)),
Q('n = 4, p = 0.1. P(X = 0)?',['0.0001','0.4','0.6561','0.9'],2,'0.9⁴.',m.B(4,.1,0)),
Q('n = 50, p = 0.2. E(X)?',['5','8','10','40'],2,'',10),
Q('n = 100, p = 0.5. σ?',['5','10','25','50'],0,'√25.',5),
Q('n = 2, p = 0.3. P(X = 1)?',['0.09','0.21','0.42','0.49'],2,'2 × 0.3 × 0.7.',m.B(2,.3,1)),
Q('In a binomial distribution, p:',['increases at each trial','stays the same','is always 0.5','is larger than 1'],1)]},
{name:'Final MCQ',desc:'The whole chapter',q:[
Q('n = 10, p = 0.05. Probability of at least one defect?',['0.05','0.4013','0.5','0.5987'],1,'1 − 0.95¹⁰.',1-.95**10),
Q('A menu has 3 starters, 4 mains and 2 desserts. How many menus?',['9','12','24','36'],2,'',24),
Q('n = 5, p = 0.5. P(X = 2)?',['0.1563','0.25','0.3125','0.5'],2,'10 ÷ 32.',m.B(5,.5,2)),
Q('E(X) = 6 and n = 20. p?',['0.12','0.3','0.6','0.7'],1,'',.3),
Q('<sub>8</sub>C<sub>8</sub> is:',['0','1','8','64'],1,'',1),
Q('Which one is a Bernoulli trial?',['Rolling a die and reading the number','Testing if a part is defective','Measuring a delivery time','Counting the daily visitors'],1),
Q('Each deal earns $500. n = 8, p = 0.25. Expected revenue?',['$500','$1,000','$2,000','$4,000'],1,'2 deals.',1000),
Q('P(X > 1) equals:',['1 − f(1)','1 − f(0) − f(1)','f(0) + f(1)','1 − f(0)'],1)]}]
}));
}
{
const {K,Q,T,F,fr,I,m,n,g,BAR,STEP,CUR}=QMF;
/* ================= Chapter 5 ================= */
const JT=T(['Satisfaction Y \\ Purchases X','0','1','2','3','f<sub>Y</sub>(y)'],[['<b>1</b> (low)','0.08','0.05','0.04','0','<b>0.17</b>'],['<b>2</b>','0.03','0.10','0.12','0.05','<b>0.30</b>'],['<b>3</b> (high)','0.02','0.14','0.22','0.15','<b>0.53</b>'],['<b>f<sub>X</sub>(x)</b>','<b>0.13</b>','<b>0.29</b>','<b>0.38</b>','<b>0.20</b>','<b>1</b>']]);
QMF.MK('quantfin-5','Chapter 5','Two random variables: covariance and correlation',()=>({id:'qf5',
sections:[
{id:'joint',title:'Joint and marginal distributions',html:`
<p>E!Coffee! sells coffee online. X is the number of purchases in a month, Y the satisfaction rating from 1 to 3. Do satisfied customers buy more?</p>
<div class="def">The <b>joint pmf</b> f<sub>XY</sub>(x, y) = P(X = x, Y = y) gives the probability of each <mark class="k">pair</mark> of values. All the cells add up to 1.</div>
${JT}
<div class="def">The <b>marginal pmf</b> is the distribution of one variable alone. It is in the <mark class="k">margins</mark>: add over the other variable.</div>
${F('f<sub>X</sub>(x) = Σ<sub>y</sub> f<sub>XY</sub>(x, y) &nbsp; · &nbsp; f<sub>Y</sub>(y) = Σ<sub>x</sub> f<sub>XY</sub>(x, y)')}
<p>For example, P(X = 0) = 0.08 + 0.03 + 0.02 = <b>0.13</b>. With the margins: E(X) = <b>1.65 purchases</b> and E(Y) = <b>2.36</b>.</p>`},
{id:'cond',title:'Conditional distribution and independence',html:`
${F('f<sub>X|Y</sub>(x | y) = '+fr('f<sub>XY</sub>(x, y)','f<sub>Y</sub>(y)'),'the cell divided by the total of its line')}
<p>P(X = 3 | Y = 3) = 0.15 ÷ 0.53 = <b>0.283</b>, whereas P(X = 3) = 0.20. Knowing Y changes the distribution of X.</p>
<div class="def">X and Y are <b>independent</b> if, for <mark class="k">all</mark> values, f<sub>XY</sub>(x, y) = f<sub>X</sub>(x) × f<sub>Y</sub>(y). Equivalently, f<sub>X|Y</sub>(x | y) = f<sub>X</sub>(x).</div>
<div class="box retenir"><b class="t">One cell is enough to say no</b>To prove that X and Y are <b>not</b> independent, find <b>one</b> cell that does not match. To prove that they <b>are</b>, check <b>every</b> cell.</div>
<p>The multiplication law, the law of total probability and Bayes’ formula of <a href="#quantfin-3">Chapter 3</a> work in the same way with random variables.</p>`},
{id:'ce',title:'Conditional and iterated expectations',html:`
<p>How many purchases can we expect from a <b>very satisfied</b> customer? Use the conditional distribution instead of the marginal one:</p>
${F('E(X | Y = 3) = '+fr('0 × 0.02 + 1 × 0.14 + 2 × 0.22 + 3 × 0.15','0.53')+' = <b>1.943</b>')}
${T(['y','E(X | Y = y)','f<sub>Y</sub>(y)'],[['1','0.7647','0.17'],['2','1.6333','0.30'],['3','1.9434','0.53']])}
<div class="def"><b>Law of iterated expectations</b>: the average of the conditional averages is the overall average.</div>
${F('E[E(X | Y)] = Σ<sub>y</sub> E(X | Y = y) f<sub>Y</sub>(y) = <b>E(X)</b>')}
<p>0.7647 × 0.17 + 1.6333 × 0.3 + 1.9434 × 0.53 = <b>1.65</b> ✓</p>
<div class="box ex"><b class="t">Use · split a difficult forecast into scenarios</b>Expected sales are $10,000 if GDP falls by 1% (probability 0.25), $20,000 if it grows by 1% (0.4), $40,000 if it grows by 3% (0.35).<br>E(X) = 2,500 + 8,000 + 14,000 = <b>$24,500</b>.</div>`},
{id:'cov',title:'Covariance and correlation',html:`
${F('Cov(X, Y) = E[(X − μ<sub>X</sub>)(Y − μ<sub>Y</sub>)] = <b>E(XY) − μ<sub>X</sub> μ<sub>Y</sub></b>')}
${F('ρ = Corr(X, Y) = '+fr('Cov(X, Y)','σ<sub>X</sub> σ<sub>Y</sub>')+' &nbsp; with −1 ≤ ρ ≤ 1')}
<p>Both measure the <mark class="k">linear</mark> association. The sign gives the direction. The covariance has a strange unit (unit of X × unit of Y); the correlation has <b>no unit</b> and can be compared.</p>
<div class="box ex"><b class="t">E!Coffee!</b>E(XY) = 1 × 0.05 + 2 × 0.10 + 3 × 0.14 + 2 × 0.04 + 4 × 0.12 + 6 × 0.22 + 6 × 0.05 + 9 × 0.15 = 4.2.<br>Cov = 4.2 − 1.65 × 2.36 = <b>0.306</b>.<br>ρ = 0.306 ÷ √(0.8875 × 0.5704) = <b>0.43</b>: a moderate positive association.</div>
${T(['ρ','Meaning'],[['+1','perfect increasing line'],['between 0 and 1','they tend to move in the same direction'],['0','no <b>linear</b> association'],['between −1 and 0','they tend to move in opposite directions'],['−1','perfect decreasing line']])}`},
{id:'zero',title:'Two traps: causation and independence',html:`
<div class="box piege"><b class="t">Correlation is not causation</b>ρ = 0.43 does not prove that satisfaction <b>makes</b> people buy.</div>
<div class="box piege"><b class="t">Zero correlation is not independence</b>Independent ⇒ ρ = 0. But ρ = 0 does <b>not</b> imply independence: the relationship may be non-linear.</div>
<p>Example of the hotline: T is the call time (10 or 20 minutes), S the satisfaction.</p>
${T(['S \\ T','10','20','Total'],[['1','0.200','0.175','0.375'],['2','0.100','0.150','0.250'],['3','0.200','0.175','0.375'],['Total','0.5','0.5','1']])}
<p>E(S) = 2, E(T) = 15, E(ST) = 30, so Cov = 30 − 2 × 15 = <b>0</b>. Yet P(S = 1 | T = 10) = 0.2 ÷ 0.5 = 0.4 ≠ 0.375: <b>not independent</b>.</p>`}],
diagrams:`
<div class="dg"><h3>Where to look in the joint table</h3><p class="hint">Three distributions in one table.</p>${JT}<div class="bz-grid"><div class="bz-card"><span class="en">cells</span><b>Joint</b>P(X = x and Y = y)</div><div class="bz-card"><span class="en">totals</span><b>Marginal</b>P(X = x)</div><div class="bz-card"><span class="en">cell ÷ total</span><b>Conditional</b>P(X = x given Y = y)</div></div></div>
<div class="dg"><h3>Independence and correlation</h3><p class="hint">The arrow goes one way only.</p><div class="ipo"><div class="node acc"><b>Independent</b><small>no relationship at all</small></div><div class="arrow">⇒</div><div class="node"><b>ρ = 0</b><small>no linear relationship</small></div></div></div>`,
extraTabs:[QMF.JNT(),
TRI([{title:'E!Coffee!: joint, marginal or conditional?',cats:['Joint','Marginal','Conditional'],items:[{t:'P(X = 3, Y = 3) = 0.15',c:0},{t:'P(X = 3) = 0.20',c:1},{t:'P(X = 3 | Y = 3) = 0.283',c:2},{t:'Share of 3-purchase customers among the very satisfied',c:2},{t:'Share of very satisfied customers',c:1},{t:'Share of customers with 0 purchases and a rating of 1',c:0}]},
{title:'True or false?',cats:['True','False'],items:[{t:'Independent ⇒ correlation 0',c:0},{t:'Correlation 0 ⇒ independent',c:1},{t:'Correlation has no unit',c:0},{t:'Covariance is always between −1 and 1',c:1},{t:'One cell is enough to reject independence',c:0},{t:'A high correlation proves a cause',c:1}]}],'Sorting & matching'),
APPTAB('Problem Set of Chapter 5. The method follows the official solutions; the results were recalculated. Check your tables in the “Joint distribution calculator” tab.',`
<h3 class="ex-h">1. Training days and production errors</h3>${T(['Errors Y \\ Days X','1','2','3'],[['0','0.05','0.10','0.15'],['1','0.10','0.15','0.10'],['2','0.20','0.10','0.05']])}
${SOL('Solution','f<sub>X</sub>: 0.35, 0.35, 0.30 → E(X) = <b>1.95 days</b>, σ<sub>X</sub> = √0.6475 ≈ <b>0.805</b>.<br>f<sub>Y</sub>: 0.30, 0.35, 0.35 → E(Y) = <b>1.05 errors</b>, σ<sub>Y</sub> ≈ <b>0.805</b>.<br>f(Y = 0 | X = 1) = 0.05 ÷ 0.35 = 0.143 ≠ 0.30: <b>not independent</b>.<br>E(XY) = 1.8, Cov = 1.8 − 1.95 × 1.05 = <b>−0.2475</b>, ρ = −0.2475 ÷ 0.6475 ≈ <b>−0.382</b>. More training goes with fewer errors.')}
<h3 class="ex-h">2. Chantal and Roland pick morels</h3><p>Independent. X: 1, 2, 3, 4 with 0.3, 0.4, 0.2, 0.1. Y: 0, 1, 2, 3 with 0.4, 0.35, 0.15, 0.1.</p>
${SOL('Solution','E(X) = <b>2.1</b>, Var(X) = <b>0.89</b>; E(Y) = <b>0.95</b>, Var(Y) = <b>0.9475</b>.<br>P(X = 2, Y = 2) = 0.4 × 0.15 = <b>0.06</b>.<br>P(X + Y = 4) = 0.3 × 0.1 + 0.4 × 0.15 + 0.2 × 0.35 + 0.1 × 0.4 = <b>0.20</b>.<br>Correlation: <b>0</b>, because they are independent.')}
<h3 class="ex-h">3. Contracts and accidents</h3>${T(['X \\ Y','0','1','2'],[['2','0.09','0.04','0.01'],['3','0.23','0.11','0.02'],['4','0.14','0.16','0.03'],['5','0.05','0.06','0.06']])}
${SOL('Solution','E(X) = <b>3.53 contracts</b>, E(Y) = <b>0.61 accident</b>, E(XY) = 2.35.<br>Cov = 2.35 − 3.53 × 0.61 = <b>0.1967</b> ≠ 0, so X and Y are <b>not independent</b>.')}
<h3 class="ex-h">4. INTEC and ICM shares</h3>${T(['X \\ Y','−5','5','10'],[['−10','0.05','0.15','0'],['8','0.05','0.35','0.10'],['20','0.10','0.10','0.10']])}
${SOL('Solution','f<sub>X</sub>: 0.2, 0.5, 0.3. f<sub>Y</sub>: 0.2, 0.6, 0.2. f(−10 | −5) = 0.05 ÷ 0.2 = 0.25 ≠ 0.2: <b>not independent</b>.')}
<h3 class="ex-h">5. Subscription (X: 1 or 0) and satisfaction (Y: 2, 1, 0)</h3>${T(['X \\ Y','2','1','0'],[['1 (yes)','0.20','0.30','0.10'],['0 (no)','0.05','0.15','0.20']])}
${SOL('Solution','E(X) = 0.6, E(Y) = 0.95, σ<sub>X</sub> ≈ 0.4899, σ<sub>Y</sub> ≈ 0.7399.<br>E(X | Y = 0) = 0.333, E(X | Y = 1) = 0.667, E(X | Y = 2) = 0.8.<br>Cov = 0.7 − 0.57 = <b>0.13</b>, ρ ≈ <b>0.359</b>. Not independent.<br>Iterated: 0.333 × 0.3 + 0.667 × 0.45 + 0.8 × 0.25 = <b>0.6</b> = E(X) ✓')}
<h3 class="ex-h">6. Innovation and economic climate</h3><p>f(1, 1) = 0.42, f(1, 0) = 0.28, f(0, 1) = 0.18, f(0, 0) = 0.12.</p>
${SOL('Solution','f<sub>X</sub>(1) = 0.7 and f<sub>Y</sub>(1) = 0.6. Products: 0.42, 0.28, 0.18, 0.12. All the cells match: <b>independent</b>.')}
<h3 class="ex-h">7. Global growth in two scenarios</h3><p>If the war stops (probability 0.3): 2%, 4% or 5% with 0.3, 0.4, 0.3. Otherwise: −1%, 1% or 3% with 0.2, 0.3, 0.5.</p>
${SOL('Solution','E(X | stops) = 3.7%, E(X | continues) = 1.6%. E(X) = 3.7 × 0.3 + 1.6 × 0.7 = <b>2.23%</b>.')}`)],
flashcards:[
K('Distributions','Joint pmf?','f<sub>XY</sub>(x, y) = P(X = x, Y = y)'),
K('Distributions','How do you get the marginal pmf of X?','Add the joint pmf over <b>all values of Y</b>.'),
K('Distributions','Conditional pmf of X given Y?','f<sub>XY</sub>(x, y) ÷ f<sub>Y</sub>(y)'),
K('Independence','Definition for two random variables?','f<sub>XY</sub>(x, y) = f<sub>X</sub>(x) f<sub>Y</sub>(y) for <b>all</b> x and y.'),
K('Independence','How do you prove that they are not independent?','Find <b>one</b> cell that does not match.'),
K('Expectation','How do you calculate E(X | Y = y)?','With the <b>conditional</b> distribution: Σ x f(x | y).'),
K('Expectation','Law of iterated expectations?','E[E(X | Y)] = E(X)'),
K('Association','Quick formula of the covariance?','E(XY) − μ<sub>X</sub> μ<sub>Y</sub>'),
K('Association','Formula of the correlation?','Cov(X, Y) ÷ (σ<sub>X</sub> σ<sub>Y</sub>)'),
K('Association','Range of the correlation?','From <b>−1 to 1</b>, without unit.'),
K('Association','What kind of association do they measure?','<b>Linear</b> only.'),
K('Traps','ρ = 0: independent?','<b>Not necessarily</b>.'),
K('Traps','Independent: ρ = ?','<b>0</b>'),
K('Traps','Does correlation prove causation?','<b>No</b>.')],
S:[
{name:'Part 1',desc:'Joint, marginal, conditional',q:[
Q('f(0, 0) = 0.2, f(0, 1) = 0.3, f(1, 0) = 0.1, f(1, 1) = 0.4 (X first). P(X = 0)?',['0.2','0.3','0.5','0.6'],2,'',.5),
Q('Same table. P(Y = 1)?',['0.3','0.4','0.5','0.7'],3,'',.7),
Q('Same table. P(X = 1 | Y = 1)?',['0.4','0.571','0.7','0.8'],1,'0.4 ÷ 0.7.',.4/.7),
Q('Same table. X and Y are:',['independent','not independent','exclusive','identical'],1,'0.5 × 0.7 = 0.35 ≠ 0.4.'),
Q('Marginal distributions are found:',['in the cells','in the totals of the table','by multiplying the cells','only with a computer'],1),
Q('X and Y independent, P(X = 2) = 0.4, P(Y = 1) = 0.25. P(X = 2, Y = 1)?',['0.1','0.15','0.625','0.65'],0,'',.1)]},
{name:'Part 2',desc:'Expectations and association',q:[
Q('E(XY) = 12, E(X) = 3, E(Y) = 5. Covariance?',['−3','3','4','60'],0,'12 − 15.',-3),
Q('Cov = 6, σ<sub>X</sub> = 4, σ<sub>Y</sub> = 3. Correlation?',['0.5','0.86','2','6'],0,'',.5),
Q('E(X | Y = 0) = 10, E(X | Y = 1) = 20, P(Y = 1) = 0.3. E(X)?',['13','15','17','30'],0,'10 × 0.7 + 20 × 0.3.',13),
Q('A correlation of −0.9 means:',['no link','a strong negative linear link','a weak negative link','a mistake in the calculation'],1),
Q('ρ = 0 means that there is:',['no link of any kind','no linear link','a perfect link','a cause'],1),
Q('The unit of the correlation is:',['the unit of X','the unit of Y','the product of both','none'],3)]},
{name:'Final MCQ',desc:'The whole chapter',q:[
Q('X and Y are independent. Cov(X, Y)?',['−1','0','1','unknown'],1,'',0),
Q('Which value is impossible for a correlation?',['−1','0','0.99','1.3'],3),
Q('f(x | y) = f(x) for all x and y. The variables are:',['correlated','independent','continuous','negative'],1),
Q('E(X) = 2, E(Y) = 4, Cov = 1. E(XY)?',['7','8','9','10'],2,'1 + 8.',9),
Q('Ice cream sales and sunburns are correlated because of the sun. This shows that:',['ice cream burns the skin','correlation is not causation','the correlation must be 0','the variables are independent'],1),
Q('Var(X) = 4, Var(Y) = 9, ρ = 0.5. Covariance?',['1.5','3','6','18'],1,'0.5 × 2 × 3.',3),
Q('The law of iterated expectations averages:',['conditional variances','conditional expectations','correlations','units'],1),
Q('To calculate E(X | Y = 1), you need:',['the marginal of X','the conditional distribution','only the covariance of X and Y','the variance of Y'],1)]}]
}));

/* ================= Chapter 6 ================= */
QMF.MK('quantfin-6','Chapter 6','From rates to totals: integrals',()=>({id:'qf6',
sections:[
{id:'rate',title:'Rates and totals',html:`
<div class="def">A <b>derivative</b> tells how fast something changes: a <mark class="k">rate</mark>. An <b>integral</b> tells how much has accumulated: a <mark class="k">total</mark>. One undoes the other.</div>
${T(['Rate (“per”)','Integral = total'],[['cost per unit (€/unit)','total cost (€)'],['revenue per day (€/day)','total revenue (€)'],['visitors per week','number of visitors']])}
<p>When the rate <b>changes</b>, you cannot simply multiply it by the time.</p>`},
{id:'area',title:'The integral is an area',html:`
<p>Revenue after the launch: f(t) = 1 + t/2, in thousand euros per day. What is the total after 5 days? Cut the time into blocks and add the rectangles:</p>
${T(['Blocks','Total'],[['1 day','€10,000'],['½ day','€10,625'],['¼ day','€10,937.50'],['1/10 day','€11,125'],['<b>infinitely small</b>','<b>€11,250</b>']])}
${CUR(t=>1+t/2,0,5,0,5,'Area under the revenue curve',{y:'f(t)'})}
${F(I(0,5)+' (1 + t/2) dt = [t + t²/4]<sub>0</sub><sup>5</sup> = 5 + 6.25 = <b>11.25</b>','thousand euros')}`},
{id:'rules',title:'The six rules',html:`
<div class="def">An <b>antiderivative</b> F of f is a function whose derivative is f. The <b>indefinite integral</b> is the most general one: ∫ f(x) dx = F(x) + <mark class="k">C</mark>.</div>
${T(['Rule','Formula','Example'],[['1. Constant','∫ k dx = kx + C','∫ 7 dx = 7x + C'],['2. Power (a ≠ −1)','∫ x<sup>a</sup> dx = '+fr('x<sup>a+1</sup>','a + 1')+' + C','∫ x² dx = x³/3 + C'],['3. Inverse','∫ '+fr('1','x')+' dx = ln x + C, for x &gt; 0','∫ 5/x dx = 5 ln x + C'],['4. Exponential','∫ e<sup>x</sup> dx = e<sup>x</sup> + C','∫ 3e<sup>x</sup> dx = 3e<sup>x</sup> + C'],['4b.','∫ e<sup>ax</sup> dx = '+fr('1','a')+' e<sup>ax</sup> + C','∫ e<sup>2x</sup> dx = e<sup>2x</sup>/2 + C'],['5. Constant factor','∫ k f(x) dx = k ∫ f(x) dx','∫ 6x dx = 3x² + C'],['6. Sum','∫ [f(x) ± g(x)] dx = ∫ f(x) dx ± ∫ g(x) dx','∫ (x² + 3x) dx = x³/3 + 3x²/2 + C']])}
<div class="box retenir"><b class="t">Always check</b>Take the <b>derivative</b> of your answer: you must find the original function.</div>`},
{id:'init',title:'Finding C: the initial condition',html:`
<p>If you know <b>one point</b> of F, you can find C. In business, C is often the <mark class="k">fixed cost</mark> or the starting amount.</p>
${T(['Rate','Known point','Total'],[['consultant: €120 per hour','€100 of fixed fees: F(0) = 100','F(t) = 120t + 100'],['marginal cost 2q','fixed cost €1,000','F(q) = q² + 1,000'],['traffic e<sup>t</sup>','500 visitors at the start','e⁰ + C = 500 → F(t) = e<sup>t</sup> + <b>499</b>']])}
<div class="box piege"><b class="t">e⁰ = 1, not 0</b>With an exponential, C is not directly the starting value.</div>`},
{id:'def',title:'Definite and improper integrals',html:`
${F(I('a','b')+' f(x) dx = [F(x)]<sub>a</sub><sup>b</sup> = <b>F(b) − F(a)</b>','fundamental theorem of calculus · a and b are the bounds of integration')}
<ul><li>The constant C cancels out: no need to write it.</li><li>The area is counted as <b>negative</b> when the function is below the axis.</li><li><b>Indefinite</b> integral: a function. <b>Definite</b> integral: a number.</li></ul>
<div class="def">An <b>improper integral</b> has an infinite bound. Take the limit: e<sup>−x</sup> → 0 when x → ∞.</div>
${F(I(0,'∞')+' 5e<sup>−2x</sup> dx = [−2.5 e<sup>−2x</sup>]<sub>0</sub><sup>∞</sup> = 0 − (−2.5) = <b>2.5</b>')}
<h3>Average of a changing rate</h3>
${F('average = '+fr('1','b − a')+' '+I('a','b')+' f(x) dx','the total divided by the length of the interval')}`}],
diagrams:`
<div class="dg"><h3>Rectangles, then the exact area</h3><p class="hint">Five blocks give 10; the integral gives 11.25.</p>${CUR(t=>1+t/2,0,5,0,5,'Five rectangles under the curve',{rect:5,y:'f(t)'})}</div>
<div class="dg"><h3>Rate and total</h3><p class="hint">Two operations that cancel each other.</p><div class="ipo"><div class="node"><b>Rate f</b><small>marginal cost, revenue per day</small></div><div class="arrow">⇄</div><div class="node acc"><b>Total F</b><small>total cost, total revenue</small></div></div><p>Integrate to go from f to F, differentiate to go back.</p></div>`,
extraTabs:[QMF.INT(),
TRI([{title:'Rate or total?',cats:['Rate','Total'],items:[{t:'€5,000 per week',c:0},{t:'€30,000 over 6 weeks',c:1},{t:'Marginal cost',c:0},{t:'Number of visitors since the launch',c:1},{t:'kWh per hour',c:0},{t:'Total revenue of the year',c:1}]},
{title:'Which antiderivative?',cats:['x³ + C','ln x + C','e²ˣ/2 + C','3x + C'],items:[{t:'3x²',c:0},{t:'1/x',c:1},{t:'e²ˣ',c:2},{t:'3',c:3}]}],'Sorting & matching'),
APPTAB('Problem Set of Chapter 6. The method follows the official solutions; the results were recalculated.',`
<h3 class="ex-h">Part A · Integration rules</h3>
${SOL('Solutions of the main ones',T(['Integral','Answer'],[['∫ −12 dt','−12t + C'],['∫ 4x² dx','4x³/3 + C'],['∫ 10x⁵ dx','5x⁶/3 + C'],['∫ q<sup>1/2</sup> dq','(2/3) q<sup>3/2</sup> + C'],['∫ (2x³ − 5x + 1) dx','x⁴/2 − 5x²/2 + x + C'],['∫ (e<sup>x</sup> + 1/x) dx','e<sup>x</sup> + ln x + C']]))}
<h3 class="ex-h">Part B · Initial conditions</h3><p>€150 per hour, fixed cost €200 · marginal cost 4q, fixed cost €2,000 · revenue rate e<sup>t</sup>, R(0) = €1,000.</p>
${SOL('Solutions','F(t) = <b>150t + 200</b> · TC(q) = <b>2q² + 2,000</b> · R(t) = <b>e<sup>t</sup> + 999</b>.')}
<h3 class="ex-h">Part C · Definite integrals</h3>
${SOL('Solutions',T(['Problem','Calculation','Answer'],[['Revenue 2 + t (thousand €), days 0 to 4','[2t + t²/2]₀⁴','<b>€16,000</b>'],['Marginal cost 3q², 0 to 5 units','[q³]₀⁵','<b>$125</b>'],['Energy 10 + 2t, hours 1 to 3','[10t + t²]₁³ = 39 − 11','<b>28 kWh</b>'],['Advertising 5t, 6 weeks','[5t²/2]₀⁶','<b>$90</b>'],['Users 100e<sup>0.1t</sup>, 0 to 5','1,000 (e<sup>0.5</sup> − 1)','<b>648.7 users</b>'],['Maintenance 200/x, from 1 to 4','200 ln 4','<b>€277.26</b>']]))}
<h3 class="ex-h">27 and 30. Areas</h3><p>∫ 3x dx from 0 to 2 · f(x) = 2x on [0, 1], then 2 on ]1, 3].</p>
${SOL('Solutions','27: triangle of base 2 and height f(2) = 6: 2 × 6 ÷ 2 = <b>6</b>. (The official solution writes f(2) = 5, but then uses 6.)<br>30: 1 + 4 = <b>5</b>.')}
<h3 class="ex-h">31. The marketing campaign</h3><p>v(t) = 800t additional visits per week for 6 weeks, €0.50 profit per visit, cost €5,000 per week.</p>
${SOL('Solution','v(t) is a <b>rate</b>. v(6) × 6 would be wrong: v(6) is the rate of the last moment, not the average.<br>Visits: [400t²]₀⁶ = <b>14,400</b>. Profit: 0.5 × 14,400 = <b>€7,200</b>. Cost: 5,000 × 6 = <b>€30,000</b>.<br>Net result: <b>−€22,800</b>. The campaign is a loss.')}
<h3 class="ex-h">32 and 33. Average rates</h3><p>MC(q) = 4 + q/10 for 10 products · r(q) = q²/100 − q/5 + 5 for 10 units.</p>
${SOL('Solutions','32: total cost [4q + q²/20]₀¹⁰ = 45, average <b>€4.50</b>. By geometry: (4 + 5) ÷ 2 = 4.50 ✓<br>33: total revenue [q³/300 − q²/10 + 5q]₀¹⁰ = <b>€43.33</b>, average <b>€4.33 per unit</b>.')}`)],
flashcards:[
K('Idea','What does an integral calculate?','A <b>total</b> from a rate: the area under the curve.'),
K('Idea','Integral of a marginal cost?','The <b>total cost</b> (plus fixed costs: C).'),
K('Rules','∫ k dx?','kx + C'),
K('Rules','∫ x<sup>a</sup> dx?','x<sup>a+1</sup> ÷ (a + 1) + C, for a ≠ −1'),
K('Rules','∫ 1/x dx?','ln x + C'),
K('Rules','∫ e<sup>ax</sup> dx?','e<sup>ax</sup> ÷ a + C'),
K('Rules','How do you check an antiderivative?','<b>Differentiate</b> it.'),
K('Constant','How do you find C?','With an <b>initial condition</b>, a known point of F.'),
K('Constant','F(t) = e<sup>t</sup> + C and F(0) = 500. C?','<b>499</b>, because e⁰ = 1.'),
K('Definite','Fundamental theorem of calculus?','∫ from a to b = F(b) − F(a)'),
K('Definite','Function below the axis: sign of the integral?','<b>Negative</b>.'),
K('Definite','Average of a rate on [a, b]?','Total ÷ (b − a)'),
K('Improper','What is an improper integral?','One with an <b>infinite</b> bound.')],
S:[
{name:'Part 1',desc:'Rules and constant',q:[
Q('∫ 8x dx =',['8 + C','4x² + C','8x² + C','x⁸ + C'],1),
Q('∫ x⁴ dx =',['4x³ + C','x⁵ + C','x⁵/5 + C','5x⁵ + C'],2),
Q('∫ 3/x dx =',['3 ln x + C','−3/x² + C','3x + C','ln(3) + C'],0),
Q('∫ e<sup>4x</sup> dx =',['4e⁴ˣ + C','e⁴ˣ/4 + C','e⁴ˣ + C','e⁵ˣ/5 + C'],1),
Q('Marginal cost 6q, fixed cost €50. Total cost?',['6q + 50','3q² + 50','6q² + 50','3q² − 50'],1),
Q('F(t) = e<sup>t</sup> + C and F(0) = 20. C?',['0','1','19','20'],2,'',19)]},
{name:'Part 2',desc:'Definite integrals',q:[
Q('∫ from 0 to 3 of 2x dx?',['3','6','9','18'],2,'[x²] = 9.',m.int(x=>2*x,0,3)),
Q('∫ from 1 to 2 of 3x² dx?',['3','7','8','9'],1,'8 − 1.',m.int(x=>3*x*x,1,2)),
Q('Revenue 100 + 20t per day. Total for the first 5 days?',['€500','€600','€750','€1,000'],2,'500 + 250.',m.int(t=>100+20*t,0,5)),
Q('∫ from 0 to ∞ of e<sup>−x</sup> dx?',['0','1','e','∞'],1,'',1),
Q('Why does C not appear in a definite integral?',['It is always 0','It cancels out','It is infinite','It is forgotten'],1),
Q('Total of 45 over 10 units. Average rate?',['0.45','4.5','35','450'],1,'',4.5)]},
{name:'Final MCQ',desc:'The whole chapter',q:[
Q('“€3 per unit” is:',['a total','a rate','an area','a constant of integration'],1),
Q('With more and more rectangles, the sum gets close to:',['0','the integral','the derivative','infinity'],1),
Q('∫ (6x² − 4) dx =',['12x + C','2x³ − 4x + C','6x³ − 4 + C','3x³ − 4x + C'],1),
Q('∫ from 0 to 2 of (x − 3) dx?',['−4','−2','2','4'],0,'2 − 6: the function is negative.',m.int(x=>x-3,0,2)),
Q('∫ from 0 to 4 of (4 − x) dx?',['4','8','12','16'],1,'',8),
Q('The derivative of F is f. F is called:',['a marginal rate','an antiderivative','a bound','a limit'],1),
Q('Average of f(t) = 2t on [0, 10]?',['5','10','20','100'],1,'100 ÷ 10.',10),
Q('A rate rises from 0 to 60 in 6 weeks, in a straight line. The total is:',['60','180','360','600'],1,'Triangle: 6 × 60 ÷ 2.',180)]}]
}));

/* ================= Chapter 7 ================= */
const nd=(mu,s)=>x=>Math.exp(-(((x-mu)/s)**2)/2)/s/Math.sqrt(2*Math.PI);
QMF.MK('quantfin-7','Chapter 7','Continuous random variables and moments',()=>({id:'qf7',
sections:[
{id:'pdf',title:'Density instead of probability',html:`
<p>A parcel arrives between 1 PM and 2 PM. T can take <b>any</b> value in between: the range is <b>uncountable</b>. The probability of one exact instant is <mark class="k">zero</mark>: P(T = 1:30) = 0. It is not impossible, but a single point has no area.</p>
<div class="def">The <b>probability density function (pdf)</b> f(x) is not a probability. The probability is the <mark class="k">area</mark> under the pdf between two bounds.</div>
${F('P(a &lt; X ≤ b) = '+I('a','b')+' f(x) dx = F(b) − F(a)')}
${T(['','Discrete','Continuous'],[['Function','pmf: f(x) = P(X = x)','pdf: a density, P(X = x) = 0'],['Total','Σ f(x) = 1','∫ f(x) dx = 1'],['E(X)','Σ x f(x)','∫ x f(x) dx'],['Var(X)','Σ x² f(x) − μ²','∫ x² f(x) dx − μ²'],['CDF','F(x) = P(X ≤ x)','F(x) = '+I('−∞','x')+' f(s) ds'],['&lt; or ≤','makes a difference','<b>no difference</b>']])}
<div class="box piege"><b class="t">A density can be greater than 1</b>For a uniform distribution on [0, 0.5], f(x) = 2. Only the area must equal 1.</div>
<p>The pdf is the <b>slope</b> of the CDF: f(x) = F′(x). Where the CDF is steep, the density is high.</p>`},
{id:'uni',title:'The continuous uniform distribution',html:`
<div class="def">X ~ U(a, b): the density is <mark class="k">flat</mark> between a and b.</div>
${F('f(x) = '+fr('1','b − a')+' &nbsp; · &nbsp; F(x) = '+fr('x − a','b − a')+' &nbsp; · &nbsp; E(X) = '+fr('a + b','2')+' &nbsp; · &nbsp; Var(X) = '+fr('(b − a)²','12'))}
<div class="box ex"><b class="t">Delivery, X ~ U(1, 2)</b>E(X) = 1.5, that is 1:30 PM. Var(X) = 1/12, σ = 0.2887 hour ≈ 17 minutes. P(1 &lt; X ≤ 1.5) = F(1.5) − F(1) = <b>0.5</b>.</div>
${CUR(x=>x>=1&&x<=2?1:0,.7,2.3,1,1.5,'Uniform density between 1 and 2',{max:1.3,ticks:[1,1.5,2]})}`},
{id:'norm',title:'The normal distribution',html:`
<div class="def">X ~ N(μ, σ²): a <mark class="k">symmetric bell</mark> centred on μ. σ gives the width. The range is all real numbers.</div>
${CUR(nd(10000,2000),3000,17000,8000,12000,'Normal density of the profit',{ticks:[6000,8000,10000,12000,14000]})}
<p>Profit of the small business: μ = $10,000, σ = $2,000. Its CDF has <b>no formula</b>: you need a table or a computer (<b>numerical integration</b>: thousands of small rectangles).</p>
<div class="box plus"><b class="t">Complement · the 68–95 rule</b>About 68% of the values are within one σ of the mean (here $8,000 to $12,000) and about 95% within two σ.</div>`},
{id:'mom',title:'The four moments',html:`
<p>A <b>moment</b> of order k is E(X<sup>k</sup>). Moments describe the <b>shape</b> of a distribution. From order 2 they are <b>centred</b> (minus μ); from order 3 they are also <b>scaled</b> (divided by σ<sup>k</sup>).</p>
${T(['Order','Name','Formula','It describes','For an investor'],[['1','<mark class="k">Expected value</mark>','E(X) = μ','location','expected profit: high is good'],['2','<mark class="k">Variance</mark>','E[(X − μ)²]','width','risk: low is good'],['3','<mark class="k">Skewness</mark>','E[(X − μ)³] ÷ σ³','asymmetry','positive: long <b>right</b> tail, large gains possible'],['4','<mark class="k">Kurtosis</mark>','E[(X − μ)⁴] ÷ σ⁴','thickness of the tails','high: extreme results more likely, usually disliked']])}
<div class="box retenir"><b class="t">Symmetric ⇒ skewness = 0</b>In the exam, you can state this directly, without calculating the integral. The normal distribution has skewness 0 and kurtosis <b>3</b>.</div>`},
{id:'fam',title:'Three distributions derived from the normal',html:`
${T(['Distribution','Parameters','Range','Skewness','Remember'],[['<b>Student’s t</b>','v (degrees of freedom)','ℝ','0','fatter tails than the normal: kurtosis &gt; 3; some moments do not exist when v is small'],['<b>Chi-squared</b> χ²','v','[0, ∞[','&gt; 0','sum of v squared standard normals; E(X) = v, Var(X) = 2v'],['<b>F</b>','v₁, v₂','[0, ∞[','&gt; 0','ratio of two chi-squared, each divided by its v']])}
<p>With v = 1, Student’s t has <b>no</b> expected value at all: the integral does not converge.</p>
<div class="box plus"><b class="t">Correction</b>The slide says that the variance of the F distribution is undefined for v₂ ≤ 3. It exists only when v₂ <b>&gt; 4</b>.</div>`}],
diagrams:`
<div class="dg"><h3>Probability = area</h3><p class="hint">Between 8,000 and 12,000: about 68% of the total area.</p>${CUR(nd(10,2),3,17,8,12,'Area under a normal density',{ticks:[6,8,10,12,14]})}</div>
<div class="dg"><h3>Four moments, four questions</h3><p class="hint">In this order.</p><ol class="steps"><li><b>1 · Mean</b><small>Where is it?</small></li><li><b>2 · Variance</b><small>How wide?</small></li><li><b>3 · Skewness</b><small>Which side is longer?</small></li><li><b>4 · Kurtosis</b><small>How thick are the tails?</small></li></ol></div>`,
extraTabs:[QMF.CONT(),
TRI([{title:'Which moment?',cats:['Mean','Variance','Skewness','Kurtosis'],items:[{t:'Expected profit',c:0},{t:'Risk around the mean',c:1},{t:'Possibility of very large gains, longer right tail',c:2},{t:'Probability of extreme results on both sides',c:3},{t:'It is 0 for a symmetric distribution, whatever its centre',c:2},{t:'It is 3 for a normal distribution',c:3}]},
{title:'Which distribution?',cats:['Uniform','Normal','Student’s t','Chi-squared'],items:[{t:'Flat density',c:0},{t:'Bell, kurtosis exactly 3',c:1},{t:'Bell with fat tails',c:2},{t:'Never negative, skewed to the right',c:3},{t:'Waiting time for a tram every 10 minutes',c:0}]}],'Sorting & matching'),
APPTAB('Problem Set of Chapter 7. The method follows the official solutions; the results were recalculated.',`
<h3 class="ex-h">1. f(2) = 0.8 and f(5) = 0.3. Which value is more likely?</h3>
${SOL('Solution','Neither: P(X = 2) = P(X = 5) = 0. The density says that the probability is more <b>concentrated around</b> 2.')}
<h3 class="ex-h">3. Is f(x) = e<sup>−x</sup>, x ≥ 0, a valid pdf?</h3>
${SOL('Solution','It is positive, and ∫ from 0 to ∞ = [−e<sup>−x</sup>] = 0 + 1 = 1. <b>Yes</b>.')}
<h3 class="ex-h">5. Annual sales, f(x) = 1/3 − x/18 on [0, 6] (thousand €)</h3>
${SOL('Solution','a) f ≥ 0 on [0, 6] and [x/3 − x²/36]₀⁶ = 2 − 1 = 1 ✓<br>b) E(X) = [x²/6 − x³/54]₀⁶ = 6 − 4 = <b>2</b>, so €2,000.<br>c) E(X²) = [x³/9 − x⁴/72]₀⁶ = 24 − 18 = 6; Var = 6 − 4 = 2; σ = √2 ≈ <b>€1,414</b>.<br>d) F(x) = <b>x/3 − x²/36</b>.<br>e) F(3) = 1 − 0.25 = <b>0.75</b>. f) P(X &gt; 3) = <b>0.25</b>.<br>g) Median: x/3 − x²/36 = 0.5 → x² − 12x + 18 = 0 → x = 6 − √18 ≈ <b>1.757</b>, so €1,757 (the other root, 10.24, is out of the range).')}
<h3 class="ex-h">6. F(x) = x/10 on [0, 10]</h3>
${SOL('Solution','P(3 &lt; X ≤ 7) = <b>0.4</b> · P(X &gt; 8) = <b>0.2</b>.<div class="box plus"><b class="t">Correction</b>The official solution writes 7/10 − 3/10 = 1/2. The right result is 4/10 = 0.4.</div>')}
<h3 class="ex-h">8 and 9. Prove E(X) and Var(X) for U(a, b)</h3>
${SOL('Proof','E(X) = ∫ x/(b − a) dx = (b² − a²) ÷ [2(b − a)] = <b>(a + b)/2</b>, because b² − a² = (b − a)(b + a).<br>E(X²) = (b³ − a³) ÷ [3(b − a)] = (a² + ab + b²)/3. Var = (a² + ab + b²)/3 − (a + b)²/4 = <b>(b − a)²/12</b>.')}
<h3 class="ex-h">10. A tram every 10 minutes</h3>
${SOL('Solution','T ~ U(0, 10): f(t) = 1/10. E(T) = <b>5 min</b>, σ = 10/√12 ≈ <b>2.89 min</b>, P(T ≤ 7) = <b>0.7</b>, F(t) = t/10.')}
<h3 class="ex-h">12. First customer feedback, f(t) = t/50 on [0, 10]</h3>
${SOL('Solution','E(T) = [t³/150]₀¹⁰ ≈ <b>6.67 days</b>. E(T²) = [t⁴/200]₀¹⁰ = 50, Var ≈ 5.56, σ ≈ <b>2.36 days</b>. F(t) = t²/100, so F(5) = <b>0.25</b>.')}
<h3 class="ex-h">16 and 17. Which company?</h3>
${SOL('Solution','Positive skewness: very large <b>profits</b> are possible. Negative skewness: very large <b>losses</b>. High kurtosis: extreme results in both directions, which most investors dislike.')}
<h3 class="ex-h">18. The four moments of U(−1, 1)</h3>
${SOL('Solution','Mean <b>0</b>, variance (1 + 1)²/12 = <b>1/3</b>, skewness <b>0</b> (symmetric), kurtosis E(X⁴) ÷ σ⁴ = (1/5) ÷ (1/9) = <b>1.8</b>.')}
<h3 class="ex-h">22. The four moments of a die</h3>
${SOL('Solution','Mean <b>3.5</b>, variance 91/6 − 12.25 = <b>2.9167</b>, skewness <b>0</b>, kurtosis 14.7292 ÷ 2.9167² = <b>1.7314</b>.')}`)],
flashcards:[
K('Density','P(X = x) for a continuous variable?','<b>0</b>'),
K('Density','What is a pdf?','A <b>density</b>; the probability is the area under it.'),
K('Density','Can f(x) be greater than 1?','<b>Yes</b> for a density. Only the area equals 1.'),
K('Density','Two conditions for a valid pdf?','f(x) ≥ 0 and ∫ f(x) dx = 1'),
K('Density','Link between pdf and CDF?','f(x) = F′(x)'),
K('Uniform','pdf of U(a, b)?','1 ÷ (b − a)'),
K('Uniform','E(X) and Var(X) of U(a, b)?','(a + b)/2 · (b − a)²/12'),
K('Uniform','CDF of U(a, b)?','(x − a) ÷ (b − a)'),
K('Normal','Skewness and kurtosis of a normal distribution?','<b>0 and 3</b>'),
K('Normal','Why do we need a table or a computer?','Its CDF has <b>no closed formula</b>.'),
K('Moments','What do the four moments describe?','Location, width, asymmetry, tails.'),
K('Moments','Positive skewness?','Longer <b>right</b> tail: large gains possible.'),
K('Moments','High kurtosis?','<b>Fat tails</b>: extreme results more likely.'),
K('Family','Student’s t compared with the normal?','Symmetric too, but <b>fatter tails</b>.'),
K('Family','E(X) and Var(X) of a chi-squared with v degrees of freedom?','v and 2v'),
K('Family','Skewness of the chi-squared and F?','<b>Positive</b>.')],
S:[
{name:'Part 1',desc:'Densities and uniform',q:[
Q('X ~ U(2, 6). f(x) between 2 and 6?',['0.2','0.25','0.5','4'],1,'',.25),
Q('X ~ U(2, 6). P(X ≤ 3)?',['0.25','0.33','0.5','0.75'],0,'',.25),
Q('X ~ U(0, 12). E(X) and Var(X)?',['6 and 1','6 and 12','12 and 6','6 and 36'],1,'144 ÷ 12 = 12.'),
Q('For a continuous X, P(X < 5) and P(X ≤ 5) are:',['equal','different','both 0','impossible to compare'],0),
Q('f(x) = kx on [0, 2] is a pdf. k?',['0.25','0.5','1','2'],1,'[kx²/2] = 2k = 1.',.5),
Q('F(x) = x²/100 on [0, 10]. P(X > 6)?',['0.36','0.4','0.6','0.64'],3,'1 − 0.36.',.64)]},
{name:'Part 2',desc:'Normal, moments and family',q:[
Q('The kurtosis of any normal distribution is:',['0','1','3','σ'],2,'',3),
Q('Two investments have the same mean and variance. B has a high kurtosis. B has:',['more extreme results','no risk of a loss','a higher mean','a flat density'],0),
Q('A long right tail means a skewness that is:',['negative','zero','positive','equal to 3'],2),
Q('E(X) of a chi-squared with 7 degrees of freedom?',['3.5','7','14','49'],1,'',7),
Q('Student’s t differs from the normal by its:',['asymmetry','thicker tails','negative values','flat shape'],1),
Q('The variance is the moment that is:',['of order 1','centred, of order 2','scaled, of order 3','scaled, of order 4'],1)]},
{name:'Final MCQ',desc:'The whole chapter',q:[
Q('X ~ U(10, 20). P(12 < X ≤ 17)?',['0.2','0.35','0.5','0.7'],2,'',.5),
Q('A symmetric distribution has a mean of 50. Its skewness is:',['0','3','25','50'],0,'',0),
Q('f(3) = 1.4 for a pdf. This is:',['impossible','possible','a probability of 1.4','a CDF'],1),
Q('f(x) = x/8 on [0, 4]. E(X)?',['2','2.67','3','4'],1,'[x³/24] = 64/24.',m.int(x=>x*x/8,0,4)),
Q('The pdf is large where the CDF is:',['flat','steep','equal to 1','equal to 0'],1),
Q('σ of U(0, 12)?',['3.46','4','6','12'],0,'√12.',Math.sqrt(12)),
Q('A risk-averse investor, same mean, prefers:',['a larger variance','a smaller variance','a higher kurtosis','negative skewness'],1),
Q('Which distribution is never negative?',['Normal','Student’s t','Chi-squared','U(−1, 1)'],2)]}]
}));
}
{
const {K,Q,T,F,fr,m,n,g,TL}=QMF;
/* ================= Chapter 8 ================= */
const MS=[[1,'yearly'],[2,'semi-annual'],[4,'quarterly'],[12,'monthly'],[52,'weekly'],[365,'daily']];
QMF.MK('quantfin-8','Chapter 8','Time value of money',()=>({id:'qf8',
sections:[
{id:'idea',title:'Why $1,000 today is not $1,000 in a year',html:`
<div class="def"><b>Time value of money</b>: money in your hand <mark class="k">today is worth more</mark> than the same amount received later, because you can save or invest it.</div>
<p>If you are willing to wait a year for $1,050 instead of $1,000 now, your personal <mark class="k">discount rate</mark> is 50 ÷ 1,000 = 5%.</p>
<ul><li>This is <b>not</b> inflation. The course assumes that there is no inflation.</li><li>In economics, <b>saving and investing</b> are the same thing: consuming less now to have more later.</li></ul>
${T(['Symbol','Meaning'],[['PV','present value: value today'],['FV','future value'],['CF','cash flow: <b>positive</b> if received, <b>negative</b> if paid'],['r','annual <mark class="k">nominal</mark> (stated) interest rate'],['m','number of compounding periods per year'],['r<sub>p</sub> = r/m','rate per period'],['T','number of years'],['N = mT','total number of periods']])}`},
{id:'comp',title:'Simple and compound interest',html:`
<p><b>Simple interest</b> of one period = CF × r<sub>p</sub>. Borrowing $100 for a year at 5% costs $5.</p>
<div class="def"><b>Compounding</b>: interest is added to the balance and then earns <mark class="k">interest on interest</mark>.</div>
${F('FV = PV (1 + r/m)<sup>mT</sup>')}
<div class="box ex"><b class="t">The power of compounding</b>$1 saved in 1492 at 5%, 533 years ago: with simple interest, <b>$27.65</b>. With compounding, 1.05⁵³³ ≈ <b>$197 billion</b>.</div>
<p>Another example: $100 for 5 years at 1.5% gives 100 × 1.015⁵ = <b>$107.73</b>.</p>`},
{id:'freq',title:'Compounding more often',html:`
<p>FV of $1 after one year at 5%:</p>
${T(['m','Name','FV'],MS.map(([k,l])=>[k,l,'$'+(1.05&&(1+.05/k)**k).toFixed(6)]).concat([['∞','<b>continuous</b>','<b>$'+Math.exp(.05).toFixed(6)+'</b>']]))}
<p>More periods, more interest on interest. But the gain gets smaller and smaller: it has a limit, <mark class="k">continuous compounding</mark>.</p>
${F('FV = PV e<sup>rT</sup> &nbsp; · &nbsp; PV = FV e<sup>−rT</sup>','m → ∞')}
<div class="box retenir"><b class="t">Good or bad?</b>For <b>savings</b>, you prefer a <b>large</b> m. For a <b>loan</b>, you prefer a <b>small</b> m.</div>`},
{id:'disc',title:'Discounting: back to today',html:`
${F('PV = FV (1 + r/m)<sup>−mT</sup>')}
<p>How much must you save today to have $1,000 in 5 years at 5%?</p>
${T(['Compounding','PV'],MS.map(([k,l])=>[l,'$'+n(m.pv(1000,.05,k,5))]).concat([['continuous','$'+n(1000*Math.exp(-.25))]]))}
<p>To compare amounts at <b>different dates</b>, bring them all to the <b>same date</b>, usually today. Then you can add them.</p>
<div class="box ex"><b class="t">The lottery paid later</b>$1,000 received in 25 years, at 3%, is worth 1,000 × 1.03<sup>−25</sup> = <b>$${n(m.pv(1000,.03,1,25))}</b> today.</div>
<div class="box piege"><b class="t">Negative cash flows</b>A debt of $1,000 payable in a year at 1.5% has a present value of <b>−$985.22</b>. Paying later makes the debt lighter.</div>`},
{id:'solve',title:'Finding the rate',html:`
${F('r = '+fr('FV','PV')+' − 1 &nbsp; (1 year) &nbsp; · &nbsp; r = ('+fr('FV','PV')+')<sup>1/T</sup> − 1 &nbsp; (T years)')}
<p>From $500 to $550 in one year: r = <b>10%</b>. From €1,000 to €1,080 in two years: r = √1.08 − 1 = <b>3.92%</b>. This is the rate at which you are <b>indifferent</b> between the two amounts.</p>
<div class="box piege"><b class="t">Rounding rules of the course</b>Money: to the <b>cent</b>. Rates: in <b>%</b>. Never round intermediate results. The point is the decimal separator and the comma separates thousands.</div>`}],
diagrams:`
<div class="dg"><h3>Travelling in time</h3><p class="hint">Multiply to go forward, divide to come back.</p><div class="ipo"><div class="node"><b>PV</b><small>today</small></div><div class="arrow">⇄</div><div class="node acc"><b>FV</b><small>in T years</small></div></div><p>Compounding: × (1 + r/m)<sup>mT</sup>. Discounting: ÷ (1 + r/m)<sup>mT</sup>.</p></div>
<div class="dg"><h3>Four questions before calculating</h3><p class="hint">Write them on your paper.</p><ol class="steps"><li><b>PV or FV?</b><small>go back or forward</small></li><li><b>m?</b><small>yearly 1, quarterly 4, monthly 12</small></li><li><b>r/m</b><small>rate per period</small></li><li><b>N = mT</b><small>number of periods</small></li></ol></div>`,
extraTabs:[QMF.TVM(),
TRI([{title:'Compounding or discounting?',cats:['Compounding (FV)','Discounting (PV)'],items:[{t:'How much will I have in 10 years?',c:0},{t:'What is this future prize worth today?',c:1},{t:'How much should I deposit now to have €5,000?',c:1},{t:'What will I owe the bank in 5 years?',c:0},{t:'Multiply by (1 + r)ᴺ',c:0},{t:'Multiply by (1 + r)⁻ᴺ',c:1}]},
{title:'Same nominal rate: which one do you prefer?',cats:['Yearly compounding','Monthly compounding'],items:[{t:'I save',c:1},{t:'I borrow',c:0},{t:'I want the highest future value',c:1},{t:'I want to repay as little as possible',c:0}]}],'Sorting & matching'),
APPTAB('Problem Set of Chapter 8. The method follows the official solutions; the results were recalculated.',`
<h3 class="ex-h">1 and 7. Simple interest of one period</h3>
${SOL('Solutions','€250 at 4.5% a year: <b>€11.25</b>. $1,000 at 0.5% a month: <b>$5</b>. €50 at 3%: <b>€1.50</b>. $1,000 at 4% per half-year: <b>$40</b>. €1,200 at 1.5% a quarter: <b>€18</b>.')}
<h3 class="ex-h">2 and 17. Several cash flows</h3><p>$10,000 now and $14,000 in a year, 5% · €300 today, €500 in 1 year, €800 in 2 years, 5%.</p>
${SOL('Solutions','10,000 + 14,000 ÷ 1.05 = <b>$23,333.33</b>.<br>300 + 500 ÷ 1.05 + 800 ÷ 1.05² = <b>€'+n(300+500/1.05+800/1.1025)+'</b>.')}
<h3 class="ex-h">3, 4, 8 to 12. Future and present values</h3>
${SOL('Solutions',T(['Problem','Answer'],[['Loan of €5,000, 5 years, 5% monthly','<b>€'+n(m.fv(5000,.05,12,5))+'</b> (yearly: €'+n(m.fv(5000,.05,1,5))+')'],['€750, 5 years, 5.5% quarterly','<b>€'+n(m.fv(750,.055,4,5))+'</b> (monthly: €'+n(m.fv(750,.055,12,5))+')'],['€2,000, 3 years, 4% yearly','<b>€'+n(m.fv(2000,.04,1,3))+'</b>, interest €'+n(m.fv(2000,.04,1,3)-2000)],['Loan of €3,000, 2 years, 6% monthly','<b>€'+n(m.fv(3000,.06,12,2))+'</b>'],['Deposit to have $5,000 in 4 years, 3%','<b>$'+n(m.pv(5000,.03,1,4))+'</b>'],['€1,000, 1 year, 4%: yearly or quarterly','€1,040.00 or <b>€'+n(m.fv(1000,.04,4,1))+'</b>'],['€500, 8 years, 3% continuous','<b>€'+n(500*Math.exp(.24))+'</b>'],['€100, 10 years, 2.4% continuous','<b>€'+n(100*Math.exp(.24))+'</b>']]))}
<h3 class="ex-h">14. €950 today or €1,000 in a year, 4%?</h3>
${SOL('Solution','1,000 ÷ 1.04 = €961.54 &gt; €950: <b>wait for the €1,000</b>.')}
<h3 class="ex-h">19. €1,000 today or €1,080 in two years?</h3>
${SOL('Solution','Indifference: (1 + r)² = 1.08, r ≈ <b>3.92%</b>. If your rate is 3%, below this threshold, choose <b>€1,080</b>.')}
<h3 class="ex-h">20. 6% a year, or 5.8% compounded daily?</h3>
${SOL('Solution','The nominal rate alone is not enough: the frequency also matters. Let us calculate: (1 + 0.058/365)³⁶⁵ − 1 = <b>5.97%</b>. The first bank is still <b>slightly better</b> with 6%, if it compounds once a year.<div class="box plus"><b class="t">Correction</b>The official solution says that the second bank is “likely better”. The calculation shows the opposite: even with continuous compounding, 5.8% gives only 5.97%. The reasoning about frequency is right, but the difference in rates is too large here.</div>')}
<h3 class="ex-h">23. “€10,000 in 5 years: very profitable!”</h3>
${SOL('Solution','Incomplete. You need a <b>discount rate</b> to calculate the present value, and the <b>cost</b> of the project to compare it with.')}`)],
flashcards:[
K('Idea','What is the time value of money?','An amount today is worth <b>more</b> than the same amount later.'),
K('Idea','Is it the same as inflation?','<b>No</b>. The course assumes no inflation.'),
K('Notation','r/m and mT?','Rate per period · total number of periods N.'),
K('Notation','Sign of a payment that you make?','<b>Negative</b>.'),
K('Formulas','Future value of a lump sum?','PV (1 + r/m)<sup>mT</sup>'),
K('Formulas','Present value of a lump sum?','FV (1 + r/m)<sup>−mT</sup>'),
K('Formulas','Continuous compounding?','FV = PV e<sup>rT</sup> · PV = FV e<sup>−rT</sup>'),
K('Formulas','Rate from PV and FV over T years?','(FV/PV)<sup>1/T</sup> − 1'),
K('Compounding','What is compounding?','Earning <b>interest on interest</b>.'),
K('Compounding','Savings: large or small m?','<b>Large</b>.'),
K('Compounding','Loan: large or small m?','<b>Small</b>.'),
K('Method','Can you add €100 today and €100 in a year?','Not directly: bring them to the <b>same date</b> first.'),
K('Method','Rounding?','Money to the cent, rates in %, no rounding in between.')],
S:[
{name:'Part 1',desc:'Compounding',q:[
Q('$1,000 for 2 years at 10%, yearly. FV?',['$1,100','$1,200','$1,210','$1,221'],2,'',m.fv(1000,.1,1,2)),
Q('€200 for 1 year at 6%, semi-annual. FV?',['€206.00','€212.00','€212.18','€224.72'],2,'200 × 1.03².',m.fv(200,.06,2,1)),
Q('r = 8%, quarterly compounding, 3 years. r/m and N?',['8% and 3','2% and 12','2% and 3','4% and 6'],1),
Q('More compounding periods per year make a loan:',['cheaper to repay','more expensive','shorter','free'],1),
Q('$100 for 10 years at 5%, continuous. FV?',['$150.00','$162.89','$164.70','$164.87'],3,'100 e<sup>0.5</sup>.',100*Math.exp(.5)),
Q('Simple interest for one month on $2,000 at 0.5% a month?',['$1','$10','$100','$120'],1,'',10)]},
{name:'Part 2',desc:'Discounting and rates',q:[
Q('PV of $1,100 in 1 year at 10%?',['$990','$1,000','$1,100','$1,210'],1,'',1000),
Q('PV of €5,000 in 3 years at 4%?',['€4,400.00','€4,444.98','€4,807.69','€5,624.32'],1,'',m.pv(5000,.04,1,3)),
Q('€900 becomes €945 in a year. Rate?',['4.5%','4.76%','5%','45%'],2,'',5),
Q('When the discount rate rises, the present value:',['rises','falls','does not change','becomes negative'],1),
Q('You must pay €500 in 2 years at 5%. PV?',['−€453.51','€453.51','−€551.25','−€500'],0,'',-m.pv(500,.05,1,2)),
Q('€100 becomes €121 in 2 years. Annual rate?',['10%','10.5%','11%','21%'],0,'√1.21 = 1.1.',10)]},
{name:'Final MCQ',desc:'The whole chapter',q:[
Q('Time value of money exists because money can be:',['lost','invested','printed','counted'],1),
Q('$50 today plus $110 in a year at 10%. PV of the whole?',['$145.45','$150','$160','$171'],1,'50 + 100.',150),
Q('Which FV is the largest, at the same nominal rate?',['Yearly','Quarterly','Daily','Continuous'],3),
Q('€1,000 now or €1,050 in a year. Your rate is 6%. You choose:',['€1,000 now','€1,050 later','either one','neither'],0,'1,050 ÷ 1.06 = 990.57.'),
Q('PV of $2,000 in 2 years at 6%, monthly compounding?',['$1,774.37','$1,779.99','$1,880.00','$2,254.32'],0,'2,000 × 1.005⁻²⁴.',m.pv(2000,.06,12,2)),
Q('FV = PV (1 + r/m)<sup>mT</sup>. With monthly compounding over 5 years, the exponent is:',['5','12','17','60'],3,'',60),
Q('The effect of moving from daily to continuous compounding is:',['very large','very small','negative','infinite'],1),
Q('Discounting is the reverse of:',['borrowing','compounding','inflation','investing'],1)]}]
}));

/* ================= Chapter 9 ================= */
QMF.MK('quantfin-9','Chapter 9','Streams of cash flows',()=>({id:'qf9',
sections:[
{id:'tl',title:'Lump sums, streams and timelines',html:`
<div class="def">A <b>lump sum</b> is a single cash flow. A <b>stream</b> is a series of cash flows. Always draw the <mark class="k">timeline</mark> first.</div>
${TL(['0','1','2','3','4'],['0','0','100','200','500'],'Timeline of an irregular stream')}
<p>t = 0 is <b>today</b>. t = 1 is “in one year”, that is, the <b>end</b> of year 1.</p>
${F('PV = Σ '+fr('CF<sub>n</sub>','(1 + r/m)<sup>n</sup>'),'the present value of a stream is the sum of the present values')}
<p>At 10%: 100/1.1² + 200/1.1³ + 500/1.1⁴ = <b>$574.41</b>. You should be indifferent between this stream and $574.41 today.</p>
${T(['When…','PV of a cash flow'],[['CF increases','larger'],['r increases','<b>smaller</b>'],['T increases','<b>smaller</b>']])}`},
{id:'ann',title:'Annuity',html:`
<div class="def">An <b>annuity</b> is a stream of <mark class="k">equal</mark> cash flows at <mark class="k">regular</mark> intervals. The first one comes at the <b>end of the first period</b>.</div>
${TL(['0','1','2','3','…','10'],['0','100','100','100','…','100'],'Timeline of an annuity')}
${F('PV = '+fr('CF','r/m')+' [1 − '+fr('1','(1 + r/m)<sup>N</sup>')+'] &nbsp; with N = mT')}
<div class="box ex"><b class="t">The lottery</b>$100 a year for 10 years at 3%: 100/0.03 × (1 − 1/1.03¹⁰) = <b>$853.02</b>, not $1,000.</div>
<div class="box ex"><b class="t">Your studies</b>€20,000 a year for 5 years, starting in a year, at 3%: PV = <b>−€91,594.14</b>.</div>`},
{id:'due',title:'Annuity due',html:`
<div class="def">In an <b>annuity due</b>, the first cash flow is <mark class="k">today</mark>. It is one payment today plus an ordinary annuity of N − 1 payments.</div>
${F('PV = CF + '+fr('CF','r/m')+' [1 − '+fr('1','(1 + r/m)<sup>N − 1</sup>')+']')}
<p>10 payments of $100 starting today, at 3%: 100 + 100/0.03 × (1 − 1/1.03⁹) = <b>$878.61</b>. More than $853.02, because every payment comes a year earlier.</p>`},
{id:'fv',title:'Future value of an annuity',html:`
${F('FV = '+fr('CF','r/m')+' [(1 + r/m)<sup>N</sup> − 1]','it is the PV of the annuity × (1 + r/m)<sup>N</sup>')}
<div class="box ex"><b class="t">Saving for a car</b>€100 a month for 5 years at 3%, monthly: 100/0.0025 × (1.0025⁶⁰ − 1) = <b>€${n(m.afv(100,.03,12,60))}</b>. You paid €6,000; the rest is interest.</div>
<div class="box plus"><b class="t">Correction</b>The slide gives €6,467.67. The exact result is €6,464.67.</div>`},
{id:'perp',title:'Perpetuity and growing perpetuity',html:`
<div class="def">A <b>perpetuity</b> is an annuity that <mark class="k">never ends</mark>.</div>
${F('PV = '+fr('CF','r/m')+' &nbsp; · &nbsp; growing at rate g: PV = '+fr('CF<sub>1</sub>','r − g')+' with r &gt; g','CF₁ is the first cash flow, one period from now')}
<ul><li>$2 every quarter forever at 10%: 2 ÷ 0.025 = <b>$80</b>.</li><li>Dividend of $2 growing by 3% a year at 10%: 2 ÷ 0.07 = <b>$28.57</b>.</li></ul>
<div class="box plus"><b class="t">Where is the growing perpetuity?</b>It is not on the slides, but exercises 13 and 14 of the Problem Set use it. Learn the formula.</div>
<div class="box piege"><b class="t">A perpetuity that starts later</b>CF/r gives the value <b>one period before the first payment</b>. If the first payment is in year 5, CF/r is a value at year <b>4</b>: discount it over 4 years.</div>`}],
diagrams:`
<div class="dg"><h3>Which formula?</h3><p class="hint">Look at the amounts, the dates and the end.</p><div class="tree"><div class="node dark"><b>Are the cash flows equal and regular?</b></div><div class="vline"></div><div class="kids"><div class="node"><b>No</b><small>discount one by one, then add</small></div><div class="node acc"><b>Yes, N payments</b><small>annuity; annuity due if the first is today</small></div><div class="node acc"><b>Yes, forever</b><small>perpetuity</small></div></div></div></div>
<div class="dg"><h3>Annuity and annuity due</h3><p class="hint">Same payments, one period earlier.</p>${TL(['0','1','2','…','9','10'],['0','100','100','…','100','100'],'Ordinary annuity')}${TL(['0','1','2','…','9','10'],['100','100','100','…','100','0'],'Annuity due')}</div>`,
extraTabs:[QMF.TVM(),
TRI([{title:'Which stream?',cats:['Lump sum','Annuity','Annuity due','Perpetuity'],items:[{t:'€200 to a cousin in six months',c:0},{t:'Rent of €600 for 12 months, first payment today',c:2},{t:'$2 dividend every quarter, forever',c:3},{t:'Loan repaid in 48 equal payments from next month',c:1},{t:'Birthday gift of €500 today and each year for 4 years',c:2},{t:'Tax refund at the end of the year',c:0}]},
{title:'The present value of an annuity…',cats:['Increases','Decreases'],items:[{t:'if CF increases',c:0},{t:'if r increases',c:1},{t:'if N increases',c:0},{t:'if the first payment moves to today',c:0}]}],'Sorting & matching'),
APPTAB('Problem Set of Chapter 9. The method follows the official solutions; the results were recalculated.',`
<h3 class="ex-h">1 and 2. Lump sums</h3>
${SOL('Solutions','€5,000 in 3 years, 4%: <b>€'+n(m.pv(5000,.04,1,3))+'</b>. €2,000 in 5 years, 6%: <b>€'+n(m.pv(2000,.06,1,5))+'</b>. €10,000 in 10 years, 3% monthly: <b>€'+n(m.pv(10000,.03,12,10))+'</b>.<br>Project A, €15,000 in 5 years at 7%: €'+n(m.pv(15000,.07,1,5))+'. Project B, €12,000 in 3 years: €'+n(m.pv(12000,.07,1,3))+'. Choose <b>A</b>.')}
<h3 class="ex-h">3 and 4. Should you invest?</h3><p>€1,000 for 200 (year 2), 400 (year 3), 700 (year 5) at 8% · €5,000 for 1,500 (1), 2,000 (2), 2,500 (4) at 6%.</p>
${SOL('Solutions','3: PV = <b>€965.41</b> &lt; €1,000 → <b>no</b>.<br>4: PV = <b>€'+n(1500/1.06+2000/1.06**2+2500/1.06**4)+'</b> &gt; €5,000 → <b>yes</b>.')}
<h3 class="ex-h">5. Cost savings at 12%</h3><p>$10,000, $12,000, then $14,000 for three years.</p>
${SOL('Solution','PV = <b>$'+n(10000/1.12+12000/1.12**2+14000/1.12**3+14000/1.12**4+14000/1.12**5)+'</b>.')}
<h3 class="ex-h">6 and 7. Annuity and annuity due</h3><p>€4,000 a month for 4 years at 4% · €500 today and every year for 4 years at 3%.</p>
${SOL('Solutions','6: N = 48, PV = <b>€'+n(m.ann(4000,.04,12,48))+'</b>.<br>7: five payments, the first one today: 500 + 500/0.03 × (1 − 1/1.03⁴) = <b>€'+n(500+m.ann(500,.03,1,4))+'</b>.')}
<h3 class="ex-h">8. Price of a bond</h3><p>Principal $1,000 in 3 years, interest of $30 every six months, rate 5%.</p>
${SOL('Solution','An annuity of 6 × $30 plus a lump sum: at 2.5% per period, 165.24 + 862.30 = <b>$'+n(m.ann(30,.05,2,6)+m.pv(1000,.05,2,3))+'</b>.')}
<h3 class="ex-h">9 to 12. Perpetuities</h3>
${SOL('Solutions','9: 1.20 ÷ (0.13/4) = <b>$36.92</b>.<br>10: first payment of $2,000 in year 5, at 15%: value at year 4 = 13,333.33, today 13,333.33 ÷ 1.15⁴ = <b>$'+n(2000/.15/1.15**4)+'</b> &gt; $5,000 → <b>accept</b>.<br>11: r = 1,900 × 4 ÷ 100,000 = <b>7.6%</b>.<br>12: 125 ÷ 0.02 = 500 ÷ 0.08 = $6,250: <b>indifferent</b>.')}
<h3 class="ex-h">13 and 14. Growing dividends</h3>
${SOL('Solutions','13: 2 ÷ (0.10 − 0.03) = <b>$28.57</b>.<br>14: 50 = 3 ÷ (r − 0.02) → r = 3/50 + 0.02 = <b>8%</b>.')}
<h3 class="ex-h">15 and 16. Saving every month</h3><p>€50 a month for 5 years at 2% · how much a month to have €10,000 in 5 years at 3%?</p>
${SOL('Solutions','15: <b>€'+n(m.afv(50,.02,12,60))+'</b>.<br>16: CF = 10,000 × 0.0025 ÷ (1.0025⁶⁰ − 1) = <b>€'+n(10000/m.afv(1,.03,12,60))+'</b> a month.')}`)],
flashcards:[
K('Basics','PV of an irregular stream?','<b>Sum</b> of the present values of each cash flow.'),
K('Basics','What does t = 1 mean?','In one period, at the <b>end</b> of period 1.'),
K('Annuity','What is an annuity?','<b>Equal</b> cash flows at <b>regular</b> intervals.'),
K('Annuity','PV of an annuity?','CF ÷ (r/m) × [1 − (1 + r/m)<sup>−N</sup>]'),
K('Annuity','FV of an annuity?','CF ÷ (r/m) × [(1 + r/m)<sup>N</sup> − 1]'),
K('Annuity','What is an annuity due?','An annuity whose first payment is <b>today</b>.'),
K('Annuity','PV of an annuity due?','CF + PV of an annuity of <b>N − 1</b> payments'),
K('Perpetuity','PV of a perpetuity?','CF ÷ (r/m)'),
K('Perpetuity','PV of a growing perpetuity?','CF₁ ÷ (r − g), with r > g'),
K('Perpetuity','First payment in year 5: at which date is CF/r valid?','Year <b>4</b>.'),
K('Effects','r rises: PV of a stream?','<b>Falls</b>.'),
K('Decision','PV of the gains is lower than the cost?','<b>Do not invest</b>.')],
S:[
{name:'Part 1',desc:'Streams and annuities',q:[
Q('$100 in 1 year and $100 in 2 years at 10%. PV?',['$165.29','$173.55','$181.82','$200.00'],1,'90.91 + 82.64.',100/1.1+100/1.21),
Q('An annuity needs cash flows that are:',['equal and regular','growing','positive only','paid today'],0),
Q('$1,000 a year for 3 years at 5%, first in 1 year. PV?',['$2,591.51','$2,723.25','$2,859.41','$3,000.00'],1,'',m.ann(1000,.05,1,3)),
Q('Same payments, but the first one is today. PV?',['$2,723.25','$2,859.41','$3,000.00','$3,152.50'],1,'1,000 + 1,859.41.',1000+m.ann(1000,.05,1,2)),
Q('€200 a month for 2 years, monthly compounding. N?',['2','12','24','200'],2,'',24),
Q('Which PV is larger, with the same payments?',['The annuity','The annuity due','They are equal','It depends on CF'],1)]},
{name:'Part 2',desc:'Future values and perpetuities',q:[
Q('$1,000 a year for 2 years at 10%. FV?',['$2,000','$2,100','$2,200','$2,310'],1,'1,000 × 1.1 + 1,000.',m.afv(1000,.1,1,2)),
Q('$60 a year forever at 5%. PV?',['$300','$630','$1,200','$6,000'],2,'',1200),
Q('$3 every quarter forever at 8%. PV?',['$37.50','$96','$150','$375'],2,'3 ÷ 0.02.',150),
Q('Dividend of $4 next year, growing by 2%, rate 10%. PV?',['$33.33','$40','$50','$200'],2,'4 ÷ 0.08.',50),
Q('A perpetuity costs $5,000 and pays $400 a year. Rate?',['4%','8%','12.5%','40%'],1,'',8),
Q('A growing perpetuity formula requires:',['r < g','r = g','r > g','g = 0'],2)]},
{name:'Final MCQ',desc:'The whole chapter',q:[
Q('First payment of $100 in year 3, then forever, at 10%. PV today?',['$751.31','$826.45','$1,000','$1,210'],1,'1,000 at year 2, ÷ 1.1².',1000/1.21),
Q('€100 a month for 1 year at 12%, monthly. FV?',['€1,200.00','€1,268.25','€1,344.00','€1,125.51'],1,'',m.afv(100,.12,12,12)),
Q('An investment costs $900. PV of its cash flows: $880. You:',['invest','do not invest','are indifferent','borrow more'],1),
Q('The FV of an annuity is its PV:',['divided by N','times (1 + r/m)ᴺ','plus CF','times r'],1),
Q('When r rises, the price of a bond:',['rises','falls','is constant','doubles'],1),
Q('The timeline of an annuity due starts with a payment at:',['t = 0','t = 1','t = N','t = N + 1'],0),
Q('PV of $500 in 1 year and $500 in 3 years at 8%?',['$859.88','$891.63','$925.93','$1,000.00'],0,'462.96 + 396.92.',500/1.08+500/1.08**3),
Q('The PV of a very long annuity gets close to that of:',['a lump sum','a perpetuity','an annuity due','zero'],1)]}]
}));

/* ================= Chapter 10 ================= */
const SCH=(V,r,k,N,C)=>{let B=V;const R=[['0','','','',n(V)]];for(let i=1;i<=N;i++){const x=B*r/k;B-=C-x;R.push([i,n(C),n(x),n(C-x),n(Math.abs(B)<.005?0:B)])}return R},P2=m.pay(10000,.05,4,16);
QMF.MK('quantfin-10','Chapter 10','Loans, savings and amortization schedules',()=>({id:'qf10',
sections:[
{id:'ear',title:'The effective annual rate (EAR)',html:`
<p>A machine costs $10,000. Two offers at the same nominal rate of 5% over 4 years: 48 <b>monthly</b> payments of $230.29, or 16 <b>quarterly</b> payments of $693.47. Which one is better?</p>
<div class="def">The <b>effective annual rate</b> takes the <mark class="k">compounding frequency</mark> into account. It is the only fair way of comparing offers.</div>
${F('EAR = (1 + r/m)<sup>m</sup> − 1')}
${T(['Offer','Calculation','EAR'],[['Monthly','(1 + 0.05/12)¹² − 1','<b>5.12%</b>'],['Quarterly','(1 + 0.05/4)⁴ − 1','<b>5.09%</b> ← better loan']])}
<ul><li><b>Loan</b>: choose the <mark class="k">lowest</mark> EAR. <b>Savings</b>: choose the <mark class="k">highest</mark>.</li><li>The EAR does <b>not</b> depend on the amount or on the length of the loan.</li><li>In France, it is the <b>TAEG</b>. Displaying it is mandatory, and it also includes the cost of a compulsory insurance.</li></ul>
<p>With the EAR, one compounding per year is enough: FV = CF (1 + EAR)<sup>T</sup>.</p>
${F('from EAR to nominal rate: r = m [(1 + EAR)<sup>1/m</sup> − 1]')}`},
{id:'am',title:'The amortization schedule',html:`
<div class="def">The <b>principal</b> is the amount borrowed. <b>Amortization</b> is repaying it little by little. Each payment has two parts: <mark class="k">interest</mark> and <mark class="k">principal</mark>.</div>
<ol><li><b>Interest</b> = previous balance × r/m</li><li><b>Principal</b> repaid = payment − interest</li><li><b>New balance</b> = previous balance − principal repaid</li><li>Repeat until the balance is 0.</li></ol>
${T(['No','Payment','Interest','Principal','Balance'],SCH(10000,.05,4,4,P2).concat([['…','…','…','…','…']]))}
<p>First line: 10,000 × 0.0125 = 125.00; 693.47 − 125.00 = 568.47; 10,000 − 568.47 = 9,431.53.</p>
<div class="box retenir"><b class="t">Over time</b>The payment is constant. The interest part <b>falls</b>, because the balance falls. The principal part <b>rises</b>. The balance falls faster and faster.</div>
<div class="box plus"><b class="t">Rounding</b>A final balance of $0.01 is normal and is not penalised in the exam.</div>`},
{id:'solve',title:'Four elements: find the missing one',html:`
<p>The loan is an <b>annuity</b>: its amount is the present value of its payments.</p>
${T(['You look for','Formula','Example'],[['the <b>amount</b> PV',fr('CF','r/m')+' [1 − (1 + r/m)<sup>−N</sup>]','€500 a month, 4 years, 6%: <b>€21,290.16</b>'],['the <b>payment</b> CF',fr('PV × r/m','1 − (1 + r/m)<sup>−N</sup>'),'$10,000, 16 quarters, 4.5%: <b>$686.44</b>'],['the <b>number</b> N','− '+fr('ln(1 − PV × r ÷ (CF × m))','ln(1 + r/m)'),'$10,000 at 5%, $650 a quarter: 17.19 → <b>18</b>'],['the <b>rate</b> r','no formula: Excel, financial calculator','—']])}
<div class="box piege"><b class="t">Always round N up</b>5.089 payments means <b>6</b>: after 5 payments, something remains to be paid. <code>log</code> or <code>ln</code> give the same result.</div>
<div class="box ex"><b class="t">“12 payments of $100, EAR 7%”: price of the computer?</b>r = 12 × (1.07<sup>1/12</sup> − 1) = 6.78%. PV = 100 ÷ (r/12) × [1 − (1 + r/12)<sup>−12</sup>] ≈ <b>$1,157</b>.</div>`},
{id:'cmp',title:'Comparing loans: two wrong methods',html:`
<div class="box piege"><b class="t">Do not add up the interest</b>€72.30 of interest over 18 months and €79.74 over 6 quarters are not comparable: the payments do not occur on the same dates.</div>
<div class="box piege"><b class="t">Do not add three monthly payments</b>3 × 87.35 = 262.05 is not a quarterly payment, for the same reason.</div>
<p>The right method: compare the <b>EAR</b>. The amounts have to be brought to the same date before you add them. This is the key idea of the last three chapters.</p>`}],
diagrams:`
<div class="dg"><h3>What happens to one payment</h3><p class="hint">Payment no. 9 of the quarterly loan.</p><div class="ipo"><div class="node dark"><b>$693.47</b><small>payment</small></div><div class="arrow">=</div><div class="node"><b>$65.60</b><small>interest: 5,248.25 × 1.25%</small></div><div class="arrow">+</div><div class="node acc"><b>$627.86</b><small>principal → new balance 4,620.38</small></div></div></div>
<div class="dg"><h3>One loan, four elements</h3><p class="hint">Three are given, you find the fourth.</p><div class="bz-grid"><div class="bz-card"><span class="en">PV</span><b>Amount</b>formula of the annuity</div><div class="bz-card"><span class="en">CF</span><b>Payment</b>solve for CF</div><div class="bz-card"><span class="en">N</span><b>Number</b>logarithm, round up</div><div class="bz-card"><span class="en">r</span><b>Rate</b>computer only</div></div></div>`,
extraTabs:[QMF.LOAN(),QMF.TVM(),
TRI([{title:'During a loan with constant payments…',cats:['Rises','Falls','Is constant'],items:[{t:'The payment',c:2},{t:'The interest part',c:1},{t:'The principal part',c:0},{t:'The balance',c:1},{t:'The interest rate',c:2}]},
{title:'Which offer is better? (same nominal rate)',cats:['Fewer periods per year','More periods per year'],items:[{t:'I borrow $10,000',c:0},{t:'I put $10,000 in savings',c:1},{t:'I want the lowest EAR',c:0},{t:'I want the highest EAR',c:1}]}],'Sorting & matching'),
APPTAB('Problem Set of Chapter 10 and Exit Ticket. The method follows the official solutions; the results were recalculated.',`
<h3 class="ex-h">1. €1,000 at 1.5%, 26 periods a year</h3>
${SOL('Solution','FV after 2 years = 1,000 × (1 + 0.015/26)⁵² = <b>€'+n(m.fv(1000,.015,26,2))+'</b>. EAR = <b>'+(m.ear(.015,26)*100).toFixed(4)+'%</b>. With the EAR: 1,000 × (1 + EAR)² gives the same amount. Do not round the EAR in between.')}
<h3 class="ex-h">2. Price forecast of a share</h3><p>€66.55 today, €73.50 in one year, continuous compounding.</p>
${SOL('Solution','r = ln(FV/PV) ÷ T = ln(73.50/66.55) = <b>9.933%</b>.')}
<h3 class="ex-h">3. Which nominal rate is the lowest?</h3><p>A $400 smartphone. Offer 1: first interest of $1.67. Offer 2: first interest of $2.00, both monthly.</p>
${SOL('Solution','Rate per month = first interest ÷ amount: 1.67/400 = 0.4175% (<b>5.01%</b> a year) and 2/400 = 0.5% (<b>6%</b> a year). Offer <b>1</b>.')}
<h3 class="ex-h">4. $10,000 at 8%: quarterly or semi-annual?</h3>
${SOL('Solution','EAR: 1.02⁴ − 1 = 8.24% and 1.04² − 1 = <b>8.16%</b>. Offer 2, semi-annual.')}
<h3 class="ex-h">5. Nominal rate of an EAR of 6.37%, monthly</h3>
${SOL('Solution','r = 12 × (1.0637<sup>1/12</sup> − 1) = <b>6.19%</b>. (The official solution prints 0.0636 in the formula, but its result is the one for 0.0637.)')}
<h3 class="ex-h">6. $100 in 3 monthly payments of $33.72, at 7%</h3>
${SOL('Solution',T(['Month','Payment','Interest','Principal','Balance'],[['0','','','','100.00'],['1','33.72','0.58','33.14','66.86'],['2','33.72','0.39','33.33','33.53'],['3','33.72','0.20','33.52','0.01']])+'<p>The last cent comes from rounding.</p>')}
<h3 class="ex-h">7 and 8. Same loan: 4 payments, or $20 a month</h3>
${SOL('Solutions','7: CF = <b>$'+n(m.pay(100,.07,12,4))+'</b>. 8: N = 5.089 → <b>6 payments</b>.')}
<h3 class="ex-h">9. Your uncle’s cars</h3><p>€500 a month, 4 years, 6% · €400 a month, 6 years, 7%.</p>
${SOL('Solutions','<b>€'+n(m.ann(500,.06,12,48))+'</b> and <b>€'+n(m.ann(400,.07,12,72))+'</b>.')}
<h3 class="ex-h">10. Smallest payment for €1,000 at 5%</h3>
${SOL('Solution','The first interest is 1,000 × 0.05/12 = €4.1667. The payment must be higher: <b>€4.17</b>. Then N = 1,715.17 → <b>1,716 months</b>, 143 years!')}
<h3 class="ex-h">12. The laptop</h3><p>€1,500 at 6% over 1.5 years: 18 × €87.35 or 6 × €263.29.</p>
${SOL('Solution','EAR: <b>6.17%</b> (monthly) and <b>6.14%</b> (quarterly). The quarterly offer is better, even if its total interest is higher.')}
<h3 class="ex-h">Exit Ticket · Laptop of €2,000 at 7%</h3><p>Payment over 2 years, monthly? How many months at €150?</p>
${SOL('Solution','CF = <b>€'+n(m.pay(2000,.07,12,24))+'</b>. N = 13.92 → <b>14 months</b>.')}`)],
flashcards:[
K('EAR','Formula of the EAR?','(1 + r/m)<sup>m</sup> − 1'),
K('EAR','What is the EAR for?','Comparing offers with <b>different compounding frequencies</b>.'),
K('EAR','Loan: lowest or highest EAR?','<b>Lowest</b>. For savings, highest.'),
K('EAR','Does the EAR depend on the length of the loan?','<b>No</b>.'),
K('EAR','French name of the EAR?','<b>TAEG</b> (it also includes compulsory insurance).'),
K('EAR','Nominal rate from the EAR?','m [(1 + EAR)<sup>1/m</sup> − 1]'),
K('Schedule','Interest of period n?','Balance of period n − 1 × r/m'),
K('Schedule','Principal repaid?','Payment − interest'),
K('Schedule','How do the interest and principal parts change?','Interest <b>falls</b>, principal <b>rises</b>.'),
K('Loan','Payment of a loan?','PV × r/m ÷ [1 − (1 + r/m)<sup>−N</sup>]'),
K('Loan','N = 5.089: how many payments?','<b>6</b>: always round up.'),
K('Loan','Can you find r with a formula?','<b>No</b>: computer or financial calculator.'),
K('Loan','Smallest possible payment?','Just above the <b>first interest</b>.'),
K('Comparison','Can you compare loans by total interest?','<b>No</b>: the payments have different dates.')],
S:[
{name:'Part 1',desc:'EAR and schedule',q:[
Q('Nominal rate 12%, monthly. EAR?',['12%','12.36%','12.68%','13%'],2,'',m.ear(.12,12)*100),
Q('Nominal rate 8%, semi-annual. EAR?',['8%','8.16%','8.24%','8.3%'],1,'',m.ear(.08,2)*100),
Q('Balance $6,000, r = 6%, monthly. Interest of the next month?',['$30','$36','$60','$360'],0,'0.5%.',30),
Q('Payment $200, interest $30. The balance falls by:',['$30','$170','$200','$230'],1,'',170),
Q('During the loan, the interest part of the payment:',['rises','falls','is constant','is always zero'],1),
Q('Two loans at 6%, monthly, over 5 and 6 years. Their EAR:',['is higher for 5 years','is higher for 6 years','is the same','cannot be found'],2)]},
{name:'Part 2',desc:'Finding PV, CF and N',q:[
Q('Loan of $1,000, 2 yearly payments, 10%. Payment?',['$500.00','$550.00','$576.19','$605.00'],2,'',m.pay(1000,.1,1,2)),
Q('12 monthly payments of €100 at 6%. Amount borrowed?',['€1,132.08','€1,161.89','€1,200.00','€1,233.56'],1,'',m.ann(100,.06,12,12)),
Q('The formula gives N = 23.1. Number of payments?',['22','23','23.1','24'],3),
Q('A payment equal to the interest means that the loan:',['ends quickly','is never repaid','is free','has a negative rate'],1),
Q('$500 repaid with $50 a month at 12%. N?',['10','10.6 → 11','12','12.7 → 13'],1,'',10.59),
Q('Which element of a loan cannot be found by hand?',['PV','CF','N','r'],3)]},
{name:'Final MCQ',desc:'The whole chapter',q:[
Q('Savings accounts: 4% monthly or 4% yearly. You choose:',['monthly','yearly','either','the shorter one'],0),
Q('EAR 5%, monthly payments. Nominal rate?',['4.89%','5%','5.12%','5.5%'],0,'',12*(1.05**(1/12)-1)*100),
Q('Balance $2,000, rate 1% per month, payment $300. New balance?',['$1,680','$1,700','$1,720','$1,980'],2,'Interest 20, principal 280.',1720),
Q('The sum of all the “principal” parts equals:',['the total interest','the amount borrowed','the payment','zero'],1),
Q('The right way to compare two loans is:',['the total interest','the payment','the EAR','the number of payments'],2),
Q('€1,000 at an EAR of 3% for 2 years. FV?',['€1,030.00','€1,060.00','€1,060.90','€1,092.73'],2,'',1060.9),
Q('Loan of $300, first monthly interest of $3. Nominal annual rate?',['1%','3%','12%','36%'],2,'1% a month.',12),
Q('A longer loan, same amount and rate, has:',['a higher payment','a lower payment','the same payment','no interest'],1)]}]
}));
}
{
const {K,Q,T,F,fr,m,n,g}=QMF;
/* ================= Exam toolkit ================= */
QMF.MK('quantfin-ex','Exam toolkit','Formula sheet, methods and lexicon',()=>({id:'qfx',
sections:[
{id:'fmt',title:'How the course is graded',html:`
${T(['Assessment','Weight','Content'],[['Mid-term exam','<mark class="k">40%</mark>','Chapters <b>1 to 4</b> (title of the revision documents)'],['Final exam','<mark class="k">50%</mark>','not specified on MyCourses'],['Two quizzes','<mark class="k">2 × 5%</mark>','not specified on MyCourses']])}
<ul><li>The formula sheet will <b>not</b> be provided in the exam: learn it.</li><li>Bring pen, paper and a calculator with the <b>nCr</b>, <b>e<sup>x</sup></b> and <b>ln</b> keys.</li><li>The online quizzes on MyCourses are only for practice: they do not count, and you can repeat them.</li></ul>
<div class="box piege"><b class="t">Attention · to confirm in class</b>The formula sheet is dated 2025-2026. Ask your teacher for the coverage of the final exam and the dates of the two quizzes.</div>`},
{id:'f1',title:'Formulas · probability (Chapters 1 to 5)',html:`
${T(['Topic','Formula'],[['Expected value','E(X) = Σ x f(x) · E(aX + bY + c) = aE(X) + bE(Y) + c'],['Variance','Var(X) = E(X²) − μ² · σ = √Var(X)'],['CDF','F(x) = P(X ≤ x) · P(a &lt; X ≤ b) = F(b) − F(a)'],['Addition','P(A ∪ B) = P(A) + P(B) − P(A ∩ B)'],['Conditional','P(A | B) = P(A ∩ B) ÷ P(B)'],['Independence','P(A ∩ B) = P(A) P(B)'],['Total probability','P(T) = P(T | D) P(D) + P(T | D′) P(D′)'],['Bayes','P(D | T) = P(T | D) P(D) ÷ P(T)'],['Combinations','nCr = n! ÷ [r! (n − r)!]'],['Binomial','P(X = x) = nCx p<sup>x</sup> q<sup>n−x</sup> · E = np · σ = √(npq)'],['Covariance','Cov = E(XY) − μ<sub>X</sub> μ<sub>Y</sub>'],['Correlation','ρ = Cov ÷ (σ<sub>X</sub> σ<sub>Y</sub>)'],['Iterated expectations','E(X) = Σ E(X | Y = y) f<sub>Y</sub>(y)']])}`},
{id:'f2',title:'Formulas · integrals and continuous variables (6 and 7)',html:`
${T(['Topic','Formula'],[['Rules','∫ k dx = kx · ∫ x<sup>a</sup> dx = x<sup>a+1</sup>/(a + 1) · ∫ 1/x dx = ln x · ∫ e<sup>ax</sup> dx = e<sup>ax</sup>/a (+ C)'],['Definite integral','F(b) − F(a)'],['Continuous variable','P(a &lt; X ≤ b) = ∫ f(x) dx · E(X) = ∫ x f(x) dx'],['Uniform U(a, b)','f = 1/(b − a) · E = (a + b)/2 · Var = (b − a)²/12'],['Normal','skewness 0 · kurtosis 3'],['Chi-squared, v','E = v · Var = 2v']])}`},
{id:'f3',title:'Formulas · time value of money (8 to 10)',html:`
${T(['Topic','Formula'],[['Notation','r<sub>p</sub> = r/m · N = mT'],['Lump sum','FV = PV (1 + r/m)<sup>N</sup> · PV = FV (1 + r/m)<sup>−N</sup>'],['Continuous','FV = PV e<sup>rT</sup>'],['Annuity, PV','CF ÷ (r/m) × [1 − (1 + r/m)<sup>−N</sup>]'],['Annuity due','CF + annuity of N − 1 payments'],['Annuity, FV','CF ÷ (r/m) × [(1 + r/m)<sup>N</sup> − 1]'],['Perpetuity','CF ÷ (r/m) · growing: CF₁ ÷ (r − g)'],['EAR','(1 + r/m)<sup>m</sup> − 1'],['Payment','PV × r/m ÷ [1 − (1 + r/m)<sup>−N</sup>]'],['Number of payments','−ln[1 − PV × r ÷ (CF × m)] ÷ ln(1 + r/m), rounded up']])}`},
{id:'which',title:'Which method for which question?',html:`
${T(['The question says…','Use'],[['“on average”, “can expect”','expected value'],['“risk”, “how much can it vary”','standard deviation'],['“given that”, “among those who”','conditional probability'],['“the test is positive, probability of being ill?”','Bayes'],['“n independent trials, x successes”','binomial'],['“at least one”','1 − P(none)'],['“is there a link between X and Y?”','correlation, or compare the cells with the margins'],['“rate per…”, “total over…”','definite integral'],['“at any time between”','continuous uniform'],['“value today”','present value'],['“every month for 5 years”','annuity'],['“forever”','perpetuity'],['“which offer is better?”','EAR']])}
<h3>Before you hand in</h3>
<ul><li>Define the random variable: “Let X be the number of…”.</li><li>Write the <b>unit</b>, and money to the cent.</li><li>No rounding in the intermediate steps.</li><li>Is the result possible? A probability between 0 and 1, a PV smaller than the sum of the payments.</li></ul>`},
{id:'err',title:'Mistakes in the course documents',html:`
<p>These results were recalculated. If your teacher uses the same documents, ask before the exam.</p>
${T(['Where','Printed','Correct'],[['Ch. 1, Problem 9','P(A ∪ B) cannot be calculated','0.7, if customers buy only one product'],['Ch. 3, Problem 11 d','0.167','<b>0.5</b> (P(T) = 0.75)'],['Ch. 4, slides','σ = 0.68','0.69'],['Ch. 7, Problem 6 b','1/2','<b>0.4</b>'],['Ch. 8, Problem 20','5.8% daily is likely better than 6%','5.97% &lt; 6%'],['Ch. 9, slides','€6,467.67','€6,464.67']])}`},
{id:'lex',title:'English–French lexicon',html:`
${T(['English','Français'],[['Sample space','Univers'],['Mutually exclusive events','Événements incompatibles'],['Expected value','Espérance'],['Standard deviation','Écart-type'],['Cumulative distribution function','Fonction de répartition'],['Probability density function','Densité de probabilité'],['Conditional probability','Probabilité conditionnelle'],['Joint / marginal distribution','Loi conjointe / marginale'],['Combination','Combinaison'],['Antiderivative','Primitive'],['Definite / improper integral','Intégrale définie / impropre'],['Skewness · kurtosis','Coefficient d’asymétrie · d’aplatissement'],['Compounding','Capitalisation'],['Discounting','Actualisation'],['Present / future value','Valeur actuelle / future'],['Annuity · perpetuity','Annuité · rente perpétuelle'],['Principal','Capital emprunté'],['Amortization schedule','Tableau d’amortissement'],['Installment','Échéance, mensualité'],['Effective annual rate','Taux annuel effectif (TAEG)']])}`}],
diagrams:`<div class="dg"><h3>One course, two parts</h3><p class="hint">Probability first, then financial mathematics.</p><ol class="steps"><li><b>Chance</b><small>events, E(X), σ · 1–2</small></li><li><b>Information</b><small>conditional, Bayes · 3</small></li><li><b>Counting</b><small>binomial · 4</small></li><li><b>Two variables</b><small>covariance · 5</small></li><li><b>Continuous</b><small>integrals, normal · 6–7</small></li><li><b>Time and money</b><small>PV, FV, annuities · 8–9</small></li><li><b>Loans</b><small>EAR, schedule · 10</small></li></ol></div>`,
extraTabs:[QMF.DIST(),QMF.BAY(),QMF.BIN(),QMF.JNT(),QMF.TVM(),QMF.LOAN()],
flashcards:[
K('Exam','Weight of the mid-term, final and quizzes?','40%, 50%, 2 × 5%.'),
K('Exam','Is the formula sheet provided?','<b>No</b>.'),
K('Exam','Chapters of the mid-term?','<b>1 to 4</b>.'),
K('Method','“At least one”?','1 − P(none)'),
K('Method','“Among those who…”?','Conditional probability.'),
K('Method','“Forever”?','Perpetuity: CF ÷ (r/m).'),
K('Method','Comparing two loans?','EAR.'),
K('Lexicon','Discounting in French?','Actualisation.'),
K('Lexicon','Expected value in French?','Espérance.'),
K('Lexicon','Amortization schedule in French?','Tableau d’amortissement.')],
S:[{name:'Which method?',desc:'Recognise the question',q:[
Q('“You receive $50 every quarter, forever.”',['Annuity due','Perpetuity','Lump sum','Binomial'],1),
Q('“8 independent calls, 30% answer. Exactly 3 answers?”',['Bayes','Binomial','Covariance','Integral'],1),
Q('“The alarm rings. Probability of a real fire?”',['Bayes','Binomial','EAR','Uniform'],0),
Q('“The bus arrives at any time between 8:00 and 8:20.”',['Binomial','Continuous uniform','Discrete uniform','Annuity'],1),
Q('“Marginal cost is 3q + 2. Total cost of 10 units?”',['Derivative','Definite integral','Correlation test','Perpetuity'],1),
Q('“Do advertising and sales move together?”',['Correlation','Factorial','EAR','CDF'],0),
Q('“4.9% daily or 5% yearly?”',['Bayes','EAR','Variance','Combination'],1),
Q('“How many groups of 4 among 12 students?”',['12⁴','<sub>12</sub>C<sub>4</sub>','4¹²','12 × 4'],1),
Q('“€300 a month for 3 years, starting next month. Value today?”',['PV of an annuity','FV of an annuity','Perpetuity','Lump sum'],0),
Q('“How far can the profit be from its average?”',['Expected value','Standard deviation','Skewness only','Median'],1)]}]
}));

/* ================= Examens blancs ================= */
const FIN=QMF.SER([
{name:'Mock mid-term',desc:'Chapters 1 to 4 · 18 questions · calculator allowed',q:[
Q('A, B and C are exclusive and exhaustive. P(A) = 0.45, P(B) = 0.35. P(C)?',['0.1','0.2','0.55','0.8'],1,'',.2),
Q('X: 0, 5, 20 with probabilities 0.5, 0.3, 0.2. E(X)?',['4','5.5','8.3','25'],1,'1.5 + 4.',5.5),
Q('Same X. σ?',['7.57','8.5','57.25','87.5'],0,'E(X²) = 87.5; 87.5 − 30.25 = 57.25.',Math.sqrt(57.25)),
Q('E(X) = 40. E(0.6X − 9)?',['15','24','31','33'],0,'',15),
Q('Outcomes and probabilities are both unknown:',['risk','Knightian uncertainty','radical uncertainty','uniform distribution'],2),
Q('F(2) = 0.3, F(5) = 0.85. P(2 < X ≤ 5)?',['0.15','0.3','0.55','0.85'],2,'',.55),
Q('X in minutes. The unit of Var(X) is:',['minutes','minutes²','√minutes','none'],1),
Q('P(A) = 0.7, P(B) = 0.4, P(A ∪ B) = 0.8. P(A ∩ B)?',['0.1','0.28','0.3','0.4'],2,'',.3),
Q('Same data. P(B | A)?',['0.3','0.43','0.57','0.75'],1,'0.3 ÷ 0.7.',.3/.7),
Q('Two independent servers fail with probabilities 0.1 and 0.2. Both fail?',['0.02','0.15','0.28','0.3'],0,'',.02),
Q('30% of parts come from factory X. Defects: 5% in X, 1% elsewhere. P(defect)?',['0.015','0.022','0.03','0.06'],1,'0.015 + 0.007.',.022),
Q('Same data. A part is defective. Probability that it comes from X?',['0.30','0.50','0.68','0.83'],2,'0.015 ÷ 0.022.',.015/.022),
Q('A password has 2 letters (26) then 2 digits (10). How many?',['72','6,760','67,600','260,000'],2,'26² × 10².',67600),
Q('<sub>9</sub>C<sub>3</sub>?',['27','84','504','729'],1,'',84),
Q('n = 6, p = 0.2. P(X = 0)?',['0.0001','0.2621','0.4','0.8'],1,'0.8⁶.',.8**6),
Q('n = 6, p = 0.2. P(X ≥ 1)?',['0.2','0.2621','0.7379','0.8'],2,'',1-.8**6),
Q('n = 25, p = 0.2. σ?',['2','4','5','20'],0,'√4.',2),
Q('n = 4, p = 0.5. P(X = 2)?',['0.25','0.375','0.5','0.75'],1,'6 ÷ 16.',.375)]},
{name:'Mock final',desc:'Chapters 1 to 10 · 22 questions · calculator allowed',q:[
Q('P(late) = 0.1. P(late | strike) = 0.6. P(strike) = 0.05. P(strike | late)?',['0.03','0.3','0.5','0.6'],1,'0.6 × 0.05 ÷ 0.1.',.3),
Q('f(1, 1) = 0.3, f<sub>X</sub>(1) = 0.6, f<sub>Y</sub>(1) = 0.5. In this cell, X and Y look:',['independent','dependent','exclusive','negative'],0,'0.6 × 0.5 = 0.3.'),
Q('E(XY) = 20, E(X) = 4, E(Y) = 4, σ<sub>X</sub> = 2, σ<sub>Y</sub> = 4. ρ?',['0.25','0.5','0.8','4'],1,'Cov = 4; 4 ÷ 8.',.5),
Q('E(X | rain) = 50, E(X | dry) = 90, P(rain) = 0.25. E(X)?',['60','70','80','140'],2,'',80),
Q('ρ = 0 between X and Y. We can be sure that they:',['are fully independent','have no linear association','have a common cause','are identical'],1),
Q('∫ from 0 to 2 of (3x² + 1) dx?',['8','10','12','13'],1,'8 + 2.',m.int(x=>3*x*x+1,0,2)),
Q('Marginal cost 2q + 5, fixed cost €30. Total cost of 10 units?',['€125','€150','€155','€180'],3,'100 + 50 + 30.',180),
Q('∫ 6e<sup>2x</sup> dx =',['12e²ˣ + C','3e²ˣ + C','6e²ˣ + C','2e⁶ˣ + C'],1),
Q('X ~ U(5, 25). P(X > 20)?',['0.2','0.25','0.5','0.8'],1,'',.25),
Q('f(x) = 2x on [0, 1]. E(X)?',['1/3','1/2','2/3','1'],2,'',undefined),
Q('A distribution has mean 10, skewness −1.5. It has a longer:',['left tail','right tail','middle','upper bound'],0),
Q('Kurtosis of 8, compared with a normal distribution:',['thinner tails','fatter tails','same tails','no tails'],1),
Q('€2,500 for 3 years at 4%, quarterly. FV?',['€2,800.00','€2,812.16','€2,817.06','€2,818.68'],2,'2,500 × 1.01¹².',m.fv(2500,.04,4,3)),
Q('PV of $8,000 in 6 years at 5%, yearly?',['$5,600.00','$5,969.72','$6,268.21','$7,619.05'],1,'',m.pv(8000,.05,1,6)),
Q('$2,000 at 3% continuous for 4 years. FV?',['$2,240.00','$2,251.02','$2,254.99','$2,260.00'],2,'2,000 e<sup>0.12</sup>.',2000*Math.exp(.12)),
Q('€150 a month for 3 years at 6%, monthly. PV?',['€4,930.65','€5,400.00','€5,900.42','€4,809.62'],0,'',m.ann(150,.06,12,36)),
Q('Same payments. FV?',['€5,400.00','€5,724.00','€5,900.42','€6,431.47'],2,'',m.afv(150,.06,12,36)),
Q('$12 a year forever at 4%, first payment in 1 year. PV?',['$48','$288','$300','$480'],2,'',300),
Q('Nominal 9%, monthly. EAR?',['9%','9.2%','9.38%','9.42%'],2,'',m.ear(.09,12)*100),
Q('Loan of €6,000, 24 monthly payments, 5%. Payment?',['€250.00','€262.50','€263.23','€275.00'],2,'',m.pay(6000,.05,12,24)),
Q('Same loan. Interest of the first month?',['€12.50','€25.00','€30.00','€300.00'],1,'6,000 × 0.05 ÷ 12.',25),
Q('Two loans, same nominal rate and length. The cheaper one has:',['more payments per year','fewer payments per year','a higher EAR','a higher m'],1)]}]);
QX.quantfin={chapters:{},finals:FIN};
CH['quantfin-final']=function(){const pool=[];M.courses.find(c=>c.id==='quantfin').chapters.forEach(x=>{if(x.final)return;(CH[x.id]().qcmSeries||[]).forEach(s=>s.q.forEach(q=>pool.push({...q,src:x.label})))});FIN.forEach(s=>s.q.forEach(q=>pool.push(q)));return {id:'final-quantfin',onlyQuiz:true,flashcards:[],qcm:[],qcmSeries:FIN,mixPool:pool,mixName:'Random mock exam',mixDesc:'20 questions drawn from the '+pool.length+' questions of the course'}};

Object.assign(ESS,{
'quantfin-1':{idea:'Describe uncertainty with <b>sets</b>, give each event a <b>probability</b>, then summarise with the <b>expected value</b>.',blocks:[
{t:'Vocabulary',k:'def',items:[['Sample space S','all the outcomes'],['Event','a subset of S'],['Exclusive','A ∩ B = ∅'],['Exhaustive','the union is S']]},
{t:'Symbols',k:'def',items:[['∪','or'],['∩','and'],['A′','not A'],['\\','except']]},
{t:'Axioms',k:'list',items:['P(A) ≥ 0','P(S) = 1','Exclusive events: add']},
{t:'Expected value',k:'list',items:['E(X) = Σ x P(X = x)','E(aX + bY + c) = aE(X) + bE(Y) + c']},
{t:'Three approaches',k:'def',items:[['Subjective','personal judgement'],['Frequentist','many trials'],['Classical','equally likely outcomes']]},
{t:'Traps',k:'trap',items:['Add only exclusive events','Costs of 40% leave 60%','E(X) may be an impossible value','Give the unit']}]},
'quantfin-2':{idea:'The <b>pmf</b> gives P(X = x), the <b>CDF</b> gives P(X ≤ x); the <b>standard deviation</b> measures risk.',blocks:[
{t:'Probability',k:'list',items:['A function P: 2<sup>S</sup> → [0, 1]','2<sup>S</sup> = all the subsets of S']},
{t:'Uncertainty',k:'def',items:[['Risk','outcomes and probabilities known'],['Knightian','probabilities unknown'],['Radical','both unknown']]},
{t:'With the CDF',k:'tab',head:['You want','Use'],rows:[['P(X ≤ a)','F(a)'],['P(X > a)','1 − F(a)'],['P(a < X ≤ b)','F(b) − F(a)']]},
{t:'Variance',k:'list',items:['Var(X) = E(X²) − μ²','σ = √Var(X)','σ(aX) = |a| σ(X)']},
{t:'Method',k:'flow',items:['Σ x f(x)','Σ x² f(x)','minus μ²','√']},
{t:'Traps',k:'trap',items:['P(X < 3) = F(2) when X is a whole number','E(X²) ≠ [E(X)]²','Variance in squared units']}]},
'quantfin-3':{idea:'New <b>information</b> changes probabilities: divide by the probability of what you know, and use <b>Bayes</b> to reverse the condition.',blocks:[
{t:'Laws',k:'tab',head:['Law','Formula'],rows:[['Addition','P(A) + P(B) − P(A ∩ B)'],['Conditional','P(A ∩ B) ÷ P(B)'],['Multiplication','P(A | B) P(B)'],['Total','P(T | D) P(D) + P(T | D′) P(D′)'],['Bayes','P(T | D) P(D) ÷ P(T)']]},
{t:'Tree',k:'list',items:['Multiply along a branch','Add between branches']},
{t:'Independent',k:'list',items:['P(A | B) = P(A)','P(A ∩ B) = P(A) P(B)']},
{t:'Bayes',k:'def',items:[['Prior','before observing'],['Posterior','after observing']]},
{t:'Covid test',k:'list',items:['P(D) = 0.08, detects 95%, 3% false positives','P(D | T) = 73%']},
{t:'Traps',k:'trap',items:['Exclusive ≠ independent','P(A | B) ≠ P(B | A)','A link is not a cause']}]},
'quantfin-4':{idea:'Count the possibilities, then use the <b>binomial</b> formula for the number of successes in n independent trials.',blocks:[
{t:'Counting',k:'tab',head:['Situation','Tool'],rows:[['stages','n₁ × n₂ × …'],['choose r among n','nCr'],['all the subsets','2ⁿ']]},
{t:'Combination',k:'list',items:['n! ÷ [r! (n − r)!]','Order does not matter']},
{t:'Binomial',k:'list',items:['P(X = x) = nCx p<sup>x</sup> q<sup>n−x</sup>','E = np · σ = √(npq)']},
{t:'Four conditions',k:'list',items:['Fixed n','Two outcomes','Same p','Independent trials']},
{t:'Quick methods',k:'def',items:[['At least one','1 − qⁿ'],['More than 2','1 − f(0) − f(1) − f(2)']]},
{t:'Traps',k:'trap',items:['“Success” can be a defect','Classical only if equally likely','150! causes an error: simplify']}]},
'quantfin-5':{idea:'A <b>joint table</b> contains everything: margins, conditional distributions, and the <b>covariance</b> that measures the linear link.',blocks:[
{t:'Three distributions',k:'def',items:[['Joint','the cells'],['Marginal','the totals'],['Conditional','cell ÷ total']]},
{t:'Association',k:'list',items:['Cov = E(XY) − μ<sub>X</sub> μ<sub>Y</sub>','ρ = Cov ÷ (σ<sub>X</sub> σ<sub>Y</sub>), from −1 to 1']},
{t:'Independence',k:'list',items:['Every cell = product of its margins','One wrong cell is enough to say no']},
{t:'Expectations',k:'list',items:['E(X | Y = y) = Σ x f(x | y)','E[E(X | Y)] = E(X)']},
{t:'E!Coffee!',k:'list',items:['Cov = 4.2 − 1.65 × 2.36 = 0.306','ρ = 0.43']},
{t:'Traps',k:'trap',items:['ρ = 0 does not mean independent','Correlation is not causation','The covariance has a unit, ρ has none']}]},
'quantfin-6':{idea:'An <b>integral</b> turns a <b>rate</b> into a <b>total</b>: it is the area under the curve.',blocks:[
{t:'Rules (+ C)',k:'tab',head:['f(x)','∫ f(x) dx'],rows:[['k','kx'],['x<sup>a</sup>','x<sup>a+1</sup>/(a + 1)'],['1/x','ln x'],['e<sup>ax</sup>','e<sup>ax</sup>/a']]},
{t:'Definite integral',k:'list',items:['F(b) − F(a)','Negative below the axis']},
{t:'Find C',k:'list',items:['Use a known point of F','Fixed cost = F(0)']},
{t:'Average rate',k:'list',items:['Total ÷ (b − a)']},
{t:'Improper',k:'list',items:['Infinite bound: take the limit','e<sup>−x</sup> → 0']},
{t:'Traps',k:'trap',items:['e⁰ = 1','Do not multiply a changing rate by the time','Check by differentiating']}]},
'quantfin-7':{idea:'For a <b>continuous</b> variable, the probability is an <b>area</b>; four <b>moments</b> describe the shape.',blocks:[
{t:'Density',k:'list',items:['P(X = x) = 0','P(a < X ≤ b) = F(b) − F(a)','f(x) = F′(x)','∫ f(x) dx = 1']},
{t:'Uniform U(a, b)',k:'list',items:['f = 1/(b − a)','E = (a + b)/2','Var = (b − a)²/12']},
{t:'Moments',k:'tab',head:['Order','It describes'],rows:[['1 Mean','location'],['2 Variance','width'],['3 Skewness','asymmetry'],['4 Kurtosis','tails']]},
{t:'Family',k:'def',items:[['Normal','skewness 0, kurtosis 3'],['Student’s t','fat tails'],['χ²','E = v, Var = 2v'],['F','skewed to the right']]},
{t:'Traps',k:'trap',items:['A density can exceed 1','< and ≤ are equivalent','Symmetric: skewness 0']}]},
'quantfin-8':{idea:'Money has a <b>date</b>: compound to go forward, discount to come back to today.',blocks:[
{t:'Notation',k:'def',items:[['r/m','rate per period'],['N = mT','number of periods'],['CF','+ received, − paid']]},
{t:'Formulas',k:'list',items:['FV = PV (1 + r/m)<sup>N</sup>','PV = FV (1 + r/m)<sup>−N</sup>','Continuous: FV = PV e<sup>rT</sup>']},
{t:'Rate',k:'list',items:['r = (FV/PV)<sup>1/T</sup> − 1']},
{t:'Frequency',k:'def',items:[['Savings','large m'],['Loan','small m']]},
{t:'Method',k:'flow',items:['PV or FV?','m','r/m','N','Calculate']},
{t:'Traps',k:'trap',items:['Never add amounts of different dates','Not the same as inflation','Round only at the end, to the cent']}]},
'quantfin-9':{idea:'Draw the <b>timeline</b>, recognise the stream, then apply the formula: annuity, annuity due or perpetuity.',blocks:[
{t:'Streams',k:'def',items:[['Irregular','discount one by one'],['Annuity','equal, regular, from t = 1'],['Annuity due','from t = 0'],['Perpetuity','forever']]},
{t:'Formulas',k:'tab',head:['Stream','Value'],rows:[['Annuity PV','CF/r<sub>p</sub> [1 − (1 + r<sub>p</sub>)<sup>−N</sup>]'],['Annuity FV','CF/r<sub>p</sub> [(1 + r<sub>p</sub>)<sup>N</sup> − 1]'],['Due','CF + annuity of N − 1'],['Perpetuity','CF/r<sub>p</sub>'],['Growing','CF₁/(r − g)']]},
{t:'Decision',k:'list',items:['PV of the gains > cost: invest']},
{t:'Examples',k:'list',items:['10 × $100 at 3%: $853.02','Starting today: $878.61']},
{t:'Traps',k:'trap',items:['t = 1 is the end of period 1','First payment in year 5: CF/r is at year 4','Monthly: r/12 and 12T']}]},
'quantfin-10':{idea:'Compare loans with the <b>EAR</b>, and split each payment into <b>interest</b> and <b>principal</b>.',blocks:[
{t:'EAR',k:'list',items:['(1 + r/m)<sup>m</sup> − 1','Loan: lowest · savings: highest','In France: TAEG']},
{t:'Schedule',k:'flow',items:['Interest = balance × r/m','Principal = payment − interest','New balance']},
{t:'Find…',k:'tab',head:['Element','How'],rows:[['PV','annuity formula'],['CF','PV r<sub>p</sub> ÷ [1 − (1 + r<sub>p</sub>)<sup>−N</sup>]'],['N','logarithm, round up'],['r','computer']]},
{t:'Over time',k:'def',items:[['Payment','constant'],['Interest','falls'],['Principal','rises']]},
{t:'Traps',k:'trap',items:['Do not compare total interest','Always round N up','Payment > first interest','The EAR does not depend on the length']}]},
'quantfin-ex':{idea:'Mid-term <b>40%</b>, final <b>50%</b>, quizzes <b>10%</b>: no formula sheet, so learn the formulas <b>and</b> when to use them.',blocks:[
{t:'Probability',k:'list',items:['E(X) = Σ x f(x) · Var = E(X²) − μ²','P(A | B) = P(A ∩ B) ÷ P(B)','Bayes: P(T | D) P(D) ÷ P(T)','Binomial: nCx p<sup>x</sup> q<sup>n−x</sup>']},
{t:'Two variables',k:'list',items:['Cov = E(XY) − μ<sub>X</sub> μ<sub>Y</sub>','ρ = Cov ÷ (σ<sub>X</sub> σ<sub>Y</sub>)']},
{t:'Finance',k:'list',items:['PV = FV (1 + r/m)<sup>−mT</sup>','Annuity: CF/r<sub>p</sub> [1 − (1 + r<sub>p</sub>)<sup>−N</sup>]','Perpetuity: CF/r<sub>p</sub>','EAR = (1 + r/m)<sup>m</sup> − 1']},
{t:'Words → tool',k:'def',items:[['at least one','1 − P(none)'],['given that','conditional'],['per… total','integral'],['forever','perpetuity'],['which offer','EAR']]},
{t:'Traps',k:'trap',items:['Define X, give the unit','No rounding in between','Is the result possible?']}]}
});
}
