/* Algorithmic Thinking and Programming Structures (cours algo, 3298) : fabriques des chapitres, fiches « l’essentiel » et examens blancs.
   Sources : MyCourses 2026-2027 (Units 1 à 11, 33 notebooks Google Colab, diapos des séances 10 et 11). Les corrigés des exercices sont proposés par nous.
   Les sorties de programmes affichées sont calculées par py-lab.js, à charger AVANT ce fichier. Chapitres déclarés dans index.html (« Semestre 2 »). */
(function(){
const A=window.ALGO={};
const Q=A.Q=(q,o,a,e)=>({q,o,a,e:e||''});
A.K=(tag,q,a)=>({tag,q,a});
A.T=(h,r)=>'<div class="tbl"><table><thead><tr>'+h.map(x=>'<th>'+x+'</th>').join('')+'</tr></thead><tbody>'+r.map(l=>'<tr>'+l.map(x=>'<td>'+x+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>';
const LOG=A.log=[];
/* C : code seul · O : code + sortie calculée · X : code faux · P : question « quelle est la sortie ? » */
const C=A.C=c=>'<pre class="py">'+PY.hi(c.trim())+'</pre>';
A.X=c=>'<pre class="py bad">'+PY.hi(c.trim())+'</pre>';
A.O=(c,a,f)=>{c=c.trim();LOG.push([c,a||[]]);const r=PY.run(c,a||[]);return C(c)+'<pre class="py out">'+PY.esc(r.out.replace(/\n$/,'')||(r.err?'':'(nothing printed)'))+(r.err?(r.out?'\n':'')+PY.esc(r.err.t+': '+r.err.m):'')+'</pre>'+(f||'')};
A.P=(t,c,o,a,e,ans)=>{c=c.trim();LOG.push([c,ans||[],o[a]]);if(/^What is printed/.test(t)&&/print\([\s\S]*\n[\s\S]*print\(|for |while /.test(c))t+=' <small style="font-weight:400;font-size:.68em;color:var(--muted)">(answers are written on one line)</small>';return Q(t+C(c),o,a,e)};
A.SER=S=>{S.forEach((s,si)=>s.q.forEach((q,j)=>{const T=(j+si)%q.o.length;if(T===q.a)return;const o=q.o.slice();[o[q.a],o[T]]=[o[T],o[q.a]];q.o=o;q.a=T}));return S};
A.MK=(id,label,title,f)=>{CH[id]=function(){window.__SC=undefined;window.__TRI=undefined;const F=f();F.ess=ESS[id]||null;F.essMeta={course:'Algorithmic Thinking',label,title};F.nb=NB[id]||null;F.qcmSeries=A.SER(F.S);F.qcm=F.S[F.S.length-1].q;F.mixName='Random mix';const n=F.S.reduce((t,s)=>t+s.q.length,0);if(n<=20)F.mixDesc='The '+n+' questions in a random order';return F}};
/* Organigramme : s = début / fin, io = entrée / sortie, p = traitement, d = décision (oui à droite), e = boîte « sinon », l = décision de boucle */
A.FL=(it,al)=>{const cx=150,H=84,sx=300,sw=190,rail=512;let g='',join=[];const y=i=>12+i*H,ln=(d,h)=>'<path d="'+d+'"/>'+(h||''),ah=(x,yy,r)=>'<path class="h" d="M'+x+' '+yy+(r==='l'?'l9 -5v10z':r==='r'?'l-9 -5v10z':'l-5 -9h10z')+'"/>';
 const tx=(x,yy,s,c)=>{const L=String(s).split('\n');return L.map((l,j)=>'<text'+(c?' class="'+c+'"':'')+' x="'+x+'" y="'+(yy+5+(j-(L.length-1)/2)*16)+'">'+PY.esc(l)+'</text>').join('')};
 it.forEach(([t,s,yes],i)=>{const Y=y(i),m=Y+28;
  if(t==='s')g+='<rect class="s" x="'+(cx-60)+'" y="'+(Y+6)+'" width="120" height="44" rx="22"/>';else if(t==='io')g+='<path class="n" d="M'+(cx-92)+' '+(Y+4)+'h200l-16 48h-200z"/>';else if(t==='d'||t==='l')g+='<path class="d" d="M'+cx+' '+(Y-2)+'l118 30l-118 30l-118 -30z"/>';else g+='<rect class="n" x="'+(cx-104)+'" y="'+(Y+4)+'" width="208" height="48" rx="6"/>';
  g+=tx(cx,m,s);
  if(yes){g+='<rect class="n" x="'+sx+'" y="'+(Y+2)+'" width="'+sw+'" height="52" rx="6"/>'+tx(sx+sw/2,m,yes)+ln('M'+(cx+118)+' '+m+'H'+(sx-6),ah(sx,m,'r'))+tx(cx+133,m-13,'yes','y');
   if(t==='d')join.push(m);else g+=ln('M'+(sx+sw/2)+' '+(Y+2)+'V'+(Y-14)+'H'+(cx+8),ah(cx+1,Y-14,'l'))}
  if(i<it.length-1){const b=t==='d'||t==='l'?Y+58:t==='s'?Y+50:Y+52,n=it[i+1][0],e=y(i+1)+(n==='d'||n==='l'?-2:n==='s'?6:4);g+=ln('M'+cx+' '+b+'V'+(e-6),ah(cx,e))+(yes?tx(cx-16,b+12,'no','y'):'');
   if(join.length&&n!=='d'&&n!=='e'){const j=(b+e)/2-2;g+=ln('M'+(sx+sw)+' '+join[0]+'H'+rail+'V'+j+'H'+(cx+8),ah(cx+1,j,'l'))+join.slice(1).map(q=>ln('M'+(sx+sw)+' '+q+'H'+rail)).join('');join=[]}}});
 return '<div class="flw"><svg viewBox="0 0 '+(it.some(x=>x[2])?526:300)+' '+(y(it.length)-14)+'" style="max-width:'+(it.some(x=>x[2])?560:320)+'px" role="img" aria-label="'+PY.esc(al)+'">'+g+'</svg></div>'};
const css=document.createElement('style');css.textContent='.flw{overflow-x:auto;margin:14px 0}.flw svg{display:block;width:100%;min-width:290px;height:auto;margin:auto}.flw path{fill:none;stroke:var(--muted);stroke-width:1.6}.flw path.h{fill:var(--muted);stroke:none}.flw .n{fill:var(--surface);stroke:var(--accent);stroke-width:1.8}.flw .d{fill:var(--accent-soft);stroke:var(--accent);stroke-width:1.8}.flw .s{fill:var(--accent);stroke:none}.flw text{fill:var(--ink);font-size:13px;text-anchor:middle}.flw .s+text{fill:var(--accent-ink);font-weight:700}.flw text.y{fill:var(--muted);font-size:12px}@media print{.flw{break-inside:avoid}}';document.head.appendChild(css);
A.SHIP=()=>A.FL([['s','Start'],['io','Input order amount'],['d','amount < 50?','shipping fee = 5'],['d','amount < 75?','shipping fee = 3'],['e','shipping fee = 0'],['p','total = amount + fee'],['io','Display total'],['s','End']],'Flowchart: total cost with a shipping fee');
A.TAX=()=>A.FL([['s','Start'],['io','Input monthly salary'],['p','annual = monthly × 12'],['d','monthly < 2000?','rate = 10%'],['d','monthly <= 4000?','rate = 12%'],['e','rate = 14%'],['p','tax = annual × rate'],['io','Display tax'],['s','End']],'Flowchart: yearly tax');
})();
{
const {Q,K,T,C,O,X,P,FL}=ALGO,R=String.raw;
/* ================= Unit 1 ================= */
ALGO.MK('algo-1','Unit 1','Problem solving',()=>({id:'al1',
sections:[
{id:'why',title:'Why learn to program?',html:`
<p>Solve a problem <b>once</b>, on paper. Write the instructions in a program. The computer then repeats them as often as you want, quickly, without errors and without getting tired.</p>
<ul><li><b>Complex calculations</b>: mathematics, statistics.</li><li><b>Large amounts of data</b>: storing and analysing more than a human brain can.</li><li><b>Repetitive tasks</b>: automating what is boring.</li></ul>
<div class="box retenir"><b class="t">The most important skill</b>It is not mathematics: it is <mark class="k">problem solving</mark>, that is, <b>creative</b> thinking plus <b>logical</b> thinking. There is usually more than one solution: list several, then choose the best one for the situation.</div>`},
{id:'ins',title:'Instructions for a “dumb” machine',html:`
<p>A computer is <mark class="k">literal</mark>. It follows instructions but cannot fill in the blanks: every step must be exact, detailed and in the right order.</p>
${T(['Word','Meaning'],[['<mark class="k">Decomposition</mark>','breaking a problem into its smallest parts'],['<mark class="k">Sequence</mark>','ordered step-by-step instructions that solve <b>one specific</b> problem'],['<mark class="k">Algorithm</mark>','a more <b>abstract</b> set of instructions, which can be reused'],['<mark class="k">Process flow diagram</mark>','a drawing of the steps and of the flow of information']])}
<div class="box ex"><b class="t">Example · Drawing a triangle for a blindfolded robot</b>“Draw a triangle” fails: the robot does not know the word. This works: 1. Put the pen on the paper. 2. Draw a 5 cm straight line. 3. Turn 120° to the left. 4. Repeat steps 2 and 3 two more times. 5. Lift the pen.</div>`},
{id:'dec',title:'How to break a problem down',html:`
<h3>Two stages</h3>
<ol><li><b>Define</b> the problem: who, what, when, where, why, how.</li><li><b>Analyse</b> it: split it into distinct steps.</li></ol>
<p>While defining it, look for everything that could stop you, and make <b>no unconfirmed assumptions</b>.</p>
<h3>Four questions</h3>
<ol><li>What is the problem? (Not the solution yet.)</li><li>What do I <b>need</b> to know?</li><li>What do I <b>already</b> know?</li><li>What is the <b>link</b> between the two?</li></ol>
<div class="box piege"><b class="t">Paper first</b>Programming is automation, and there is always a manual process behind it. Solve the problem <b>by hand first</b>, then write the code.</div>`},
{id:'flow',title:'Process flow diagrams',html:`
${T(['Symbol','Meaning','Example'],[['<b>Oval</b>','start or end','Leave home'],['<b>Parallelogram</b>','input or output','Check the time'],['<b>Rectangle</b>','process (an action)','Take the bus'],['<b>Diamond</b>','condition or decision','Before 7 am?'],['<b>Lines and arrows</b>','order and links between steps','→']])}
<p>The example of the course: before 7 am I take the subway, otherwise the bus; both paths meet again at “Reach school”.</p>
${FL([['s','Leave home'],['io','Check time'],['d','Before 7 am?','Take subway'],['e','Take bus'],['s','Reach school']],'Flowchart: subway before 7 am, otherwise bus')}
<div class="box piege"><b class="t">Three checks</b>Every diamond has <b>two exits</b> with a label (yes / no). Every path reaches the end. The diagram is followed by the steps in words, short and precise.</div>`}],
diagrams:`
<div class="dg"><h3>From a problem to a program</h3><p class="hint">Coding is the last step.</p><ol class="steps"><li><b>Define</b><small>who, what, when, where, why, how</small></li><li><b>Decompose</b><small>smallest parts</small></li><li><b>Draw</b><small>process flow diagram</small></li><li><b>Write in words</b><small>numbered steps</small></li><li><b>Code</b><small>Python</small></li></ol></div>
<div class="dg"><h3>The symbols of a flowchart</h3><p class="hint">Oval, parallelogram, diamond, rectangle.</p>${ALGO.SHIP()}</div>`,
extraTabs:[
TRI([{title:'Which symbol?',cats:['Oval','Parallelogram','Rectangle','Diamond'],items:[{t:'End',c:0},{t:'Ask the user for a price',c:1},{t:'Is the price above 100?',c:3},{t:'Multiply the price by 0.9',c:2},{t:'Display the result',c:1},{t:'Start',c:0},{t:'Is the shape a triangle?',c:3}]},
{title:'Clear enough for a computer?',cats:['Clear','Too vague'],items:[{t:'Turn 90 degrees to the left',c:0},{t:'Draw something nice',c:1},{t:'Repeat step 2 four times',c:0},{t:'Add a bit of salt',c:1},{t:'Wait 10 seconds',c:0},{t:'Move the pen to the usual place',c:1}]}],'Sorting & matching'),
APPTAB('The course gives no official solution: these are suggested answers. Another order can be correct if every step is there.',`
<h3 class="ex-h">Homework · Draw a triangle or a pentagon</h3><p>Create a process flow diagram and write the steps in words. A triangle has 3 sides and 3 angles, a pentagon has 5 of each.</p>
${SOL('Suggested answer',`<p>The condition chooses the number of sides. The turn of a regular polygon is 360 ÷ number of sides: 120° for a triangle, 72° for a pentagon.</p>${FL([['s','Start'],['io','Ask: which shape?'],['d','triangle?','sides = 3\nturn = 120°'],['e','sides = 5\nturn = 72°'],['l','sides left > 0?','draw a 5 cm line, turn,\nsides left − 1'],['s','End']],'Flowchart: draw a triangle or a pentagon')}<ol><li>Ask which shape to draw.</li><li>If it is a triangle, set the number of sides to 3 and the turn to 120°.</li><li>Otherwise set the number of sides to 5 and the turn to 72°.</li><li>Put the pen on the paper.</li><li>Draw a straight 5 cm line, then turn left by the chosen angle.</li><li>Repeat step 5 until all the sides are drawn.</li><li>Lift the pen.</li></ol>`)}
<h3 class="ex-h">Practice Session I · Shipping fee</h3><p>Orders below €50 pay €5 shipping, orders below €75 pay €3, the others pay nothing. Write the steps and draw the diagram for the total cost.</p>
${SOL('Suggested answer',ALGO.SHIP()+'<p>Why test “below 50” first? A €30 order is also below 75. The most restrictive condition must come first.</p>')}
<h3 class="ex-h">Practice Session II · Yearly tax</h3><p>Ask for the monthly salary, multiply by 12. The rate depends on the monthly salary: 10% below €2,000, 12% from €2,000 to €4,000, 14% above. Display the tax.</p>
${SOL('Suggested answer',ALGO.TAX()+'<p>The Python versions are in <a href="#algo-10">Practice sessions</a>.</p>')}`)],
flashcards:[
K('Idea','What is the most important skill of a programmer?','<b>Problem solving</b> (creative + logical thinking).'),
K('Idea','Why must instructions be so detailed?','A computer is <b>literal</b>: it cannot fill in the blanks.'),
K('Words','What is problem decomposition?','Breaking a problem into its <b>smallest parts</b>.'),
K('Words','Sequence or algorithm: what is the difference?','A sequence solves one specific problem. An algorithm is more <b>abstract</b> and reusable.'),
K('Method','Two stages of decomposition?','<b>Define</b> the problem, then <b>analyse</b> it (distinct steps).'),
K('Method','What should you never do while defining a problem?','Make <b>unconfirmed assumptions</b>.'),
K('Method','What comes before writing code?','Solving the problem <b>by hand</b>.'),
K('Flowchart','Oval?','Start or end.'),
K('Flowchart','Parallelogram?','Input or output.'),
K('Flowchart','Rectangle?','A process (action).'),
K('Flowchart','Diamond?','A condition or decision, with two exits.'),
K('Flowchart','Three kinds of tasks computers are good at?','Complex calculations, large data, repetitive tasks.')],
S:[
{name:'Part 1',desc:'Problem solving',q:[
Q('Breaking a problem into smaller parts is called:',['abstraction','decomposition','compilation','repetition'],1),
Q('Computers are “literal”. This means that they:',['read books quickly','do exactly what is written','guess what you probably mean','correct your mistakes'],1),
Q('What should you do before coding?',['Buy a faster computer','Solve the problem on paper','Choose the colours','Ask for the final grade'],1),
Q('Which question comes first when solving a problem?',['Which language is best?','What is the problem?','How long is the code?','Who will fix the bugs?'],1),
Q('An algorithm, compared with a sequence, is more:',['specific','abstract','colourful','expensive'],1),
Q('Which task suits a computer best?',['Sending 5,000 invoices','Comforting a friend','Choosing a wedding dress','Writing one short note'],0)]},
{name:'Part 2',desc:'Flowcharts',q:[
Q('Which symbol shows a decision?',['Oval','Rectangle','Diamond','Parallelogram'],2),
Q('“Display the total” is drawn as:',['an oval','a parallelogram','a diamond','a rectangle'],1,'It is an output.'),
Q('“Multiply price by quantity” is drawn as:',['an oval','a parallelogram','a diamond','a rectangle'],3),
Q('How many exits does a yes / no diamond have?',['One','Two','Three','None'],1),
Q('A flowchart normally begins with:',['a diamond','an oval','a rectangle','a loop'],1),
Q('Fee: €5 below €50, €3 below €75, otherwise 0. For €50, the fee is:',['€0','€3','€5','€8'],1,'50 is not below 50, but it is below 75.')]},
{name:'Final MCQ',desc:'The whole unit',q:[
Q('Which instruction is precise enough?',['Go over there','Turn 72 degrees left','Draw it properly','Make it bigger'],1),
Q('The two halves of problem solving are creative and:',['logical thinking','fast typing','good memory','visual design'],0),
Q('Defining a problem includes asking:',['who, what, when, where, why, how','only how much it costs','which font to use in the report','how to hide the mistakes'],0),
Q('Which is an input?',['The user types an age','The program adds two numbers','The screen shows a result','The program stops'],0),
Q('What links the shapes of a flowchart?',['Colours','Lines and arrows','Numbers only','Nothing'],1),
Q('There are often several solutions. You should:',['take the first one','compare, then choose','code all of them','wait for a new one'],1),
Q('Turn at each corner to draw a regular hexagon:',['60°','72°','90°','120°'],0,'360 ÷ 6.'),
Q('Programming is essentially:',['automation','decoration','translation','memorisation'],0)]}]
}));

/* ================= Unit 2 ================= */
ALGO.MK('algo-2','Unit 2','Sequencing',()=>({id:'al2',
sections:[
{id:'prog',title:'What is a program?',html:`
<div class="def">A <b>program</b> is a <mark class="k">sequence of instructions</mark> that tells the computer what to do to solve a problem.</div>
${T(['Part','Role'],[['<mark class="k">Input</mark>','the data the computer receives: keyboard, file, sensor…'],['<mark class="k">Processing</mark>','turning the input into output: calculations, comparisons…'],['<mark class="k">Output</mark>','the result: on the screen, in a file, printed…'],['Conditions and repetition','optional: see Units 5 to 7']])}
<p>Writing the ordered instructions is called <b>sequencing</b>. A sequence has <b>one</b> purpose and one specific result. When it is made general, it becomes an <b>algorithm</b>.</p>`},
{id:'print',title:'print() and comments',html:`
<p><code>print()</code> writes to the screen. The parentheses show that it is a <b>function</b>: you <mark class="k">pass</mark> data to it.</p>
${O(R`# this line is a comment: Python ignores it
print("Hello, World!")
print("7 + 2 =", 7 + 2)`)}
<ul><li>No capital letter: <code>print</code>, not <code>Print</code>.</li><li>Text goes between <b>quotation marks</b> and is displayed exactly as written.</li><li>A comma between two items prints a <b>space</b> between them.</li><li>A <mark class="k">comment</mark> starts with <code>#</code>. It explains the code to people.</li></ul>
<div class="box plus"><b class="t">Nuance · pseudo-code</b>The course uses “pseudo-code” for comments. In general, <b>pseudo-code</b> means the steps of a program written in ordinary words, before coding. You can of course write them as comments.</div>`},
{id:'op',title:'Operators and order of operations',html:`
<p>In <code>7 + 5</code>, the values 7 and 5 are the <mark class="k">operands</mark>, + is the <mark class="k">operator</mark>, and the whole is an <b>arithmetic expression</b>.</p>
${T(['Operator','Meaning','Example','Result'],[['<code>+</code> <code>-</code> <code>*</code>','add, subtract, multiply','<code>12 * 9</code>','108'],['<code>/</code>','division (always a decimal number)','<code>12 / 2</code>','6.0'],['<code>**</code>','power','<code>7 ** 2</code>','49'],['<code>%</code>','modulo: the <b>remainder</b>','<code>13 % 5</code>','3'],['<code>//</code>','integer division, rounded down','<code>13 // 5</code>','2']])}
<h3>Which one first?</h3>
<ol><li>Parentheses <code>( )</code></li><li>Power <code>**</code></li><li><code>*</code> <code>/</code> <code>//</code> <code>%</code></li><li><code>+</code> <code>-</code></li></ol>
<p>At the same level, go <b>from left to right</b>. The one exception is <code>**</code>, which goes from <b>right to left</b>: <code>2 ** 3 ** 2</code> is 2<sup>9</sup> = 512. Add parentheses to stay readable.</p>
${O(R`print(7 + (5 - 2) * 5)
print((7 + 5 - 2) * 5)
print(7 + 5 - 1 * 5)
print(3 * 1 ** 3)`)}
<div class="box ex"><b class="t">Useful trick</b><code>n % 2</code> is 0 when n is even and 1 when it is odd.</div>`},
{id:'bug',title:'Bugs and debugging',html:`
<p>A <b>bug</b> is a mistake in a program. <b>Debugging</b> is finding and fixing it.</p>
${T(['Error','What happens','Example'],[['<mark class="k">Syntax error</mark>','a rule of the language is broken: the program does <b>not start</b>','missing quotation mark, bracket or colon'],['<mark class="k">Semantic error</mark> (logical)','the program runs but the result is <b>wrong</b>','<code>print("7+2 =", 7-2)</code>'],['<mark class="k">Runtime error</mark> (exception)','the program starts, then <b>stops</b> on an unexpected situation','dividing by zero, unknown function']])}
${O(R`print("before")
var_a = 10
var_b = 0
print(var_a / var_b)
print("after")`)}
<p>An error message gives two things: the <b>type</b> of error and <b>where</b> it happened. A semantic error gives no message at all, so it is the hardest to find.</p>
<div class="box plus"><b class="t">Tools</b>An <b>IDE</b> (integrated development environment, such as PyCharm) lets you write, run and debug in one place. The course uses <b>Google Colab</b>, which runs in the browser with nothing to install.</div>`}],
diagrams:`
<div class="dg"><h3>What every program does</h3><p class="hint">Data can also be stored for later.</p><div class="ipo"><div class="node"><b>Input</b><small>collect data</small></div><div class="arrow">→</div><div class="node acc"><b>Processing</b><small>execute the instructions</small></div><div class="arrow">→</div><div class="node dark"><b>Output</b><small>show the result</small></div></div></div>
<div class="dg"><h3>Which bug is it?</h3><p class="hint">Ask two questions.</p><div class="tree"><div class="node dark"><b>Does it start?</b></div><div class="vline"></div><div class="kids"><div class="node"><b>No</b><small>syntax error</small></div><div class="node acc"><b>Yes, then it stops</b><small>runtime error</small></div><div class="node acc"><b>Yes, wrong result</b><small>semantic error</small></div></div></div></div>`,
extraTabs:[PY.LAB([['Order of operations',R`a = 7 + (5 - 2) * 5
b = (7 + 5 - 2) * 5
c = 10 % 3
d = 10 // 3
print(a, b, c, d)`],['Runtime error',R`print("before")
var_a = 10
var_b = 0
print(var_a / var_b)
print("after")`],['Semantic error',R`# the average of 10 and 20 should be 15
average = 10 + 20 / 2
print("Average:", average)`],['Syntax error',R`print("Hello)
print("World")`]]),
TRI([{title:'Which type of error?',cats:['Syntax','Semantic','Runtime'],items:[{t:'print("Hi"',c:0},{t:'print(5 / 0)',c:2},{t:'area = length + width',c:1},{t:'Print("Hi")',c:2,w:'The syntax is valid, but the name Print does not exist: NameError.'},{t:'print("a" b)',c:0},{t:'average = 10 + 20 / 2',c:1}]},
{title:'Input, processing or output?',cats:['Input','Processing','Output'],items:[{t:'The microphone records your voice',c:0},{t:'Calculating a percentage',c:1},{t:'Saving a report to a file',c:2},{t:'The user types a password',c:0},{t:'Sorting a list of names',c:1},{t:'Showing a message',c:2}]}],'Sorting & matching'),
APPTAB('Exercises of the three notebooks of Unit 2, with suggested solutions. The outputs are calculated by the page.',`
<h3 class="ex-h">A joke on several lines</h3>${SOL('Solution',O(R`print("Why do programmers prefer dark mode?")
print("Because light attracts bugs!")`))}
<h3 class="ex-h">Order of operations</h3><p>1. Multiply 5 by the sum of 4 and 9. 2. Add 8 to the remainder of 7 divided by 5, then multiply by 2. 3. (10+5)*5-3.</p>
${SOL('Solution',O(R`print(5 * (4 + 9))
print((7 % 5 + 8) * 2)
print((10 + 5) * 5 - 3)`))}
<h3 class="ex-h">The challenge</h3><p>Use 65, 20, 10, 4, 4, the operators / + / - % and parentheses to obtain 10.</p>
${SOL('Hint','Keep the numbers in the order given, and make a number whose remainder is 10: 65 % 11.')}
${SOL('Solution',O(R`print(65 % ((20 - 10) + 4 / 4))`,[],'<p>20 − 10 = 10, 4 / 4 = 1.0, so 65 % 11.0. As 65 = 5 × 11 + 10, the remainder is 10. The result is a float because / gives a float.</p>'))}
<h3 class="ex-h">Fix the bugs</h3>${X(R`print(this statement will give an error!)
print("7+2 =", 7-2)`)}
${SOL('Solution',O(R`print("this statement will not give an error!")
print("7+2 =", 7+2)`,[],'<p>First line: syntax error, quotation marks missing. Second line: semantic error, wrong operator.</p>'))}`)],
flashcards:[
K('Program','Define a program.','A <b>sequence of instructions</b> that tells the computer what to do.'),
K('Program','Three basic parts of a program?','Input, processing, output.'),
K('Syntax','How do you write a comment?','With <code>#</code>. Python ignores it.'),
K('Syntax','Why are there parentheses after print?','<code>print()</code> is a <b>function</b>: you pass data to it.'),
K('Operators','Operand or operator?','In 7 + 5: 7 and 5 are operands, + is the operator.'),
K('Operators','What does % give?','The <b>remainder</b>: 13 % 5 = 3.'),
K('Operators','What does // give?','The division <b>rounded down</b>: 13 // 5 = 2.'),
K('Operators','What does ** mean?','Power: 7 ** 2 = 49.'),
K('Operators','Result of 12 / 2?','<b>6.0</b>: / always gives a float.'),
K('Operators','Order of operations?','( ) → ** → * / // % → + -'),
K('Operators','Same precedence: in which order?','Left to right, except ** (right to left).'),
K('Bugs','Syntax error?','A rule of the language is broken; the program <b>does not run</b>.'),
K('Bugs','Semantic error?','The program runs but the output is <b>wrong</b>.'),
K('Bugs','Runtime error?','The program starts, then <b>stops</b>, for example a division by zero.'),
K('Bugs','What does an error message tell you?','The <b>type</b> of error and <b>where</b> it occurred.'),
K('Tools','What is an IDE?','Software to write, run and debug code in one place.')],
S:[
{name:'Part 1',desc:'Programs, print and operators',q:[
P('What is printed?',R`print(17 % 5)`,['3','2','3.4','12'],1,'17 = 3 × 5 + 2.'),
P('What is printed?',R`print(17 // 5)`,['3','2','3.4','4'],0),
P('What is printed?',R`print(2 + 3 * 4)`,['20','14','24','9'],1),
P('What is printed?',R`print(10 / 5)`,['2','2.0','0','5.0'],1,'The operator / always gives a float.'),
P('What is printed?',R`print("3 + 4")`,['7','3 + 4','"3 + 4"','34'],1,'Between quotation marks it is text.'),
Q('In 12 * 9, the symbol * is:',['an operand','an operator','a comment','a variable'],1)]},
{name:'Part 2',desc:'Bugs',q:[
Q('A closing parenthesis is missing. This is a:',['semantic error','syntax error','runtime error','comment error'],1),
Q('The program runs, but gives a wrong average. This is a:',['syntax error','semantic error','runtime error','display error'],1),
Q('A division by zero is a:',['syntax error','semantic error','runtime error','comment'],2),
P('What is printed before the program stops?',R`print("A")
print(4 / 0)
print("B")`,['A','A B','B','nothing'],0,'Line 1 runs, then line 2 raises an error.'),
Q('Which error gives no error message?',['Syntax','Semantic','Runtime','All of them'],1),
Q('What does # do?',['Multiplies','Starts a comment','Ends the program','Prints a number'],1)]},
{name:'Final MCQ',desc:'The whole unit',q:[
P('What is printed?',R`print((2 + 3) * 4 - 6 / 2)`,['17.0','17','7.0','14.0'],0,'20 − 3.0 = 17.0.'),
P('What is printed?',R`print(2 ** 3 + 1)`,['9','16','7','8'],0),
P('What is printed?',R`print(20 - 5 - 3)`,['18','12','22','15'],1,'Left to right.'),
P('What is printed?',R`print(1 // 3, 3 // 3)`,['0 1','0.33 1','0 0','1 1'],0),
P('What is printed?',R`print("Total:", 5 + 5)`,['Total: 10','Total: 5 + 5','Total: 55','"Total:" 10'],0),
Q('Which line is correct?',['Print("Hi")','print("Hi")','print(Hi")','print "Hi"'],1),
Q('Transforming input into output is called:',['debugging','processing','sequencing','commenting'],1),
Q('How do you test if n is even?',['n // 2 is 0','n % 2 is 0','n / 2 is 0','n ** 2 is 0'],1)]}]
}));

/* ================= Unit 3 ================= */
ALGO.MK('algo-3','Unit 3','Variables and data types',()=>({id:'al3',
sections:[
{id:'var',title:'Abstraction and variables',html:`
<p><mark class="k">Abstraction</mark> means hiding complexity: the program is split into “black boxes” that you can reuse without looking inside.</p>
<div class="def">A <b>variable</b> is a named <mark class="k">container</mark> that stores a value. The value can change while the program runs; a <b>constant</b> keeps the same value.</div>
${O(R`price = 20
price = price + 5
print("Price:", price)`)}
<p><code>=</code> means “<b>store</b> the value on the right in the name on the left”. It does not mean “is equal to”.</p>
<h3>Names</h3>
${T(['Allowed','Forbidden'],[['letters, numbers, underscore <code>_</code>','a space: <code>my name</code>'],['long or short names','starting with a number: <code>2nd_name</code>'],['capital and small letters (<b>case sensitive</b>)','special characters: <code>! @ # $ %</code> and the hyphen'],['<code>student_name</code>, <code>price2</code>','reserved words: <code>if</code>, <code>for</code>, <code>and</code>, <code>class</code>…']])}
<p>Choose names with a meaning. <code>Age</code> and <code>age</code> are two different variables.</p>
<div class="box plus"><b class="t">Correction</b>The list in the course contains <code>exec</code> and <code>From</code>. In Python 3, <code>exec</code> is not a reserved word, and the word is <code>from</code>, in small letters. <code>True</code>, <code>False</code> and <code>None</code> are reserved too.</div>`},
{id:'type',title:'Data types',html:`
${T(['Type','Name in Python','Example'],[['Whole number','<code>int</code>','<code>45</code>'],['Decimal number','<code>float</code>','<code>-68.25</code> (a point, not a comma)'],['Text','<code>str</code>','<code>"Betsy"</code>'],['True or false','<code>bool</code>','<code>True</code>, <code>False</code>']])}
<p><code>type()</code> tells you the type of a value.</p>
${O(R`print(type(3.14))
print(type("Hello"))
print(type(10 > 15))`)}`},
{id:'str',title:'Working with strings',html:`
<ul><li><code>+</code> <mark class="k">concatenates</mark> (joins) strings, <code>*</code> repeats them.</li><li>Characters are numbered from <mark class="k">0</mark>. <code>text[2]</code> is the <b>third</b> character.</li><li>A <mark class="k">slice</mark> <code>text[a:b]</code> goes from position a to position b <b>excluded</b>.</li></ul>
${O(R`first = "Hello,"
print(first + " " + "World!")
print("ab" * 3)
fruit = "cherry"
print(fruit[0], fruit[2])
s = "Monty Python"
print(s[6:12])`)}
${T(['c','h','e','r','r','y'],[['0','1','2','3','4','5']])}
<div class="box piege"><b class="t">+ does not mix types</b><code>"Age: " + 20</code> gives a TypeError. Write <code>"Age: " + str(20)</code>, or use a comma in print().</div>`},
{id:'bool',title:'Booleans, relational and logical operators',html:`
${T(['Operator','Question','With A = 10, B = 15'],[['<code>==</code>','equal?','<code>A == B</code> → False'],['<code>!=</code>','different?','<code>A != B</code> → True'],['<code>&gt;</code> <code>&lt;</code>','greater, smaller?','<code>A &lt; B</code> → True'],['<code>&gt;=</code> <code>&lt;=</code>','greater or equal, smaller or equal?','<code>A &gt;= B</code> → False']])}
${T(['Logical operator','True when…'],[['<mark class="k">and</mark>','<b>both</b> sides are true'],['<mark class="k">or</mark>','<b>at least one</b> side is true'],['<mark class="k">not</mark>','the expression is false (it reverses it)']])}
${O(R`a = 10
b = 15
c = 8
print(a > b)
print(a < b or c == 12)
print(a < b and c == 12)
print(not a > b)`)}
<div class="box piege"><b class="t">= or ==</b><code>=</code> stores a value. <code>==</code> compares two values.</div>`},
{id:'ds',title:'Data structures: list, tuple, dictionary',html:`
${T(['Structure','Created with','Can it change?','Access'],[['<mark class="k">List</mark>','<code>[ ]</code>','yes (<b>mutable</b>)','<code>fruits[0]</code>'],['<mark class="k">Tuple</mark>','<code>( )</code>','no (<b>immutable</b>)','<code>t[0]</code>'],['<mark class="k">Dictionary</mark>','<code>{ }</code> with key: value','yes (mutable)','<code>student["name"]</code>']])}
${O(R`fruits = ["apple", "banana", "cherry", "strawberry"]
print(fruits[2:3])
extracted = fruits.pop(1)
print(extracted, fruits)
student = {"name": "Alice", "age": 25}
student["grade"] = 90
student["age"] = 26
print(student)`)}
<p>Access always uses <b>square brackets</b>, even for a tuple. A list can mix types: <code>[1, "Hello", 3.14, True]</code>.</p>`},
{id:'inp',title:'User input and conversion',html:`
<p><code>input()</code> asks a question and waits for the answer. The answer is <b>always a string</b>, so you must <mark class="k">convert</mark> it before calculating.</p>
${O(R`name = input("Name? ")
age = int(input("Age? "))
print(name, "will be", age + 1, "next year")`,['Ana','20'])}
${T(['Function','Converts to','Example'],[['<code>int()</code>','whole number','<code>int("12")</code> → 12'],['<code>float()</code>','decimal number','<code>float("2.5")</code> → 2.5'],['<code>str()</code>','text','<code>str(826)</code> → "826"']])}
<div class="box plus"><b class="t">Correction</b>The course says that type() converts data. It only <b>tells</b> you the type. The conversion is done by <code>int()</code>, <code>float()</code> and <code>str()</code>, as in its own examples.</div>
<div class="box piege"><b class="t">ValueError</b><code>int("twenty")</code> and <code>int("3.5")</code> stop the program: these texts are not whole numbers.</div>`}],
diagrams:`
<div class="dg"><h3>From the keyboard to a calculation</h3><p class="hint">input() always gives text.</p><div class="ipo"><div class="node"><b>input()</b><small>"20" · str</small></div><div class="arrow">→</div><div class="node acc"><b>int()</b><small>20 · int</small></div><div class="arrow">→</div><div class="node dark"><b>age + 1</b><small>21</small></div></div></div>
<div class="dg"><h3>Three data structures</h3><p class="hint">Look at the brackets.</p><div class="bz-grid"><div class="bz-card"><span class="en">[ ]</span><b>List</b>ordered, can change</div><div class="bz-card"><span class="en">( )</span><b>Tuple</b>ordered, cannot change</div><div class="bz-card"><span class="en">{ }</span><b>Dictionary</b>key → value, can change</div></div></div>`,
extraTabs:[PY.LAB([['Variables change',R`x = 5
y = x
x = x + 1
print(x, y)`],['Input and conversion',R`name = input("Name? ")
age = int(input("Age? "))
birth_year = 2027 - age
print(name, "was born around", birth_year)`,'Ana\n20'],['Lists and dictionaries',R`fruits = ["apple", "banana", "cherry"]
fruits.append("kiwi")
last = fruits.pop()
first = fruits.pop(0)
student = {"name": "Alice", "age": 25}
student["age"] = 26
print(fruits, first, last, student["age"])`],['Booleans',R`a = 10
b = 15
r1 = a > b
r2 = a < b or a == 12
r3 = not r1 and r2
print(r1, r2, r3)`],['TypeError',R`age = input("Age? ")
print(age + 1)`,'20']]),
TRI([{title:'Which data type?',cats:['int','float','str','bool'],items:[{t:'45',c:0},{t:'"45"',c:2},{t:'-68.25',c:1},{t:'True',c:3},{t:'"True"',c:2},{t:'3 > 2',c:3},{t:'10 / 2',c:1}]},
{title:'Valid variable name?',cats:['Valid','Not valid'],items:[{t:'student_name',c:0},{t:'2nd_student',c:1},{t:'my name',c:1},{t:'price2',c:0},{t:'class',c:1,w:'Reserved word.'},{t:'_total',c:0},{t:'cost$',c:1}]},
{title:'List, tuple or dictionary?',cats:['List','Tuple','Dictionary'],items:[{t:'[1, 2, 3]',c:0},{t:'(1, 2, 3)',c:1},{t:'{"a": 1}',c:2},{t:'Cannot be changed',c:1},{t:'Has keys',c:2},{t:'append() works',c:0}]}],'Sorting & matching'),
APPTAB('Exercises of the notebooks “variables”, “getting user input” and “data type conversion”, with suggested solutions.',`
<h3 class="ex-h">Variables</h3><p>Store 2.5 and 3.9 in float1 and float2, print them, print whether they are equal, then print a list of four birthday months.</p>
${SOL('Solution',O(R`float1 = 2.5
float2 = 3.9
print("These are floats:", float1, float2)
print("Are they equal?", float1 == float2)
birthday_months = ["March", "July", "July", "December"]
print("These are our birthday months!", birthday_months)`))}
<h3 class="ex-h">User input</h3><p>Add a variable university to the program that asks for the name, degree and age.</p>
${SOL('Solution',O(R`student_name = input("What is your name? ")
student_degree = input("Which degree are you doing? ")
age = int(input("How old are you? "))
university = input("At which university do you study? ")
print(student_name, "is doing a", student_degree, "degree at", university, "and is", age, "years old.")`,['Ana','Bachelor','20','IÉSEG']))}
<h3 class="ex-h">Conversion</h3><p>current_year = "2027" is a string. Calculate the birth year.</p>
${SOL('Solution',O(R`age = int(input("How old are you? "))
current_year = "2027"
birth_year = int(current_year) - age
print("You were born in", birth_year)`,['20'],'<p>The result can be one year off if the birthday has not happened yet this year.</p>'))}`)],
flashcards:[
K('Variables','What is a variable?','A named <b>container</b> for a value that can change.'),
K('Variables','What does = do?','It <b>stores</b> a value in a variable.'),
K('Variables','Three forbidden things in a variable name?','A space, a number at the start, a special character (except _). Also reserved words.'),
K('Variables','Are Age and age the same variable?','<b>No</b>: names are case sensitive.'),
K('Types','Four basic data types?','int, float, str, bool.'),
K('Types','What does type() do?','It returns the <b>type</b> of a value; it does not convert it.'),
K('Types','What type does input() return?','Always <b>str</b>.'),
K('Types','How do you convert "12" into a number?','<code>int("12")</code> or <code>float("12")</code>.'),
K('Strings','What is concatenation?','Joining strings with <code>+</code>.'),
K('Strings','Index of the first character?','<b>0</b>.'),
K('Strings','What does s[2:5] contain?','Positions 2, 3 and 4 (5 is <b>excluded</b>).'),
K('Booleans','= or ==?','= stores, == <b>compares</b>.'),
K('Booleans','When is A and B true?','When <b>both</b> are true.'),
K('Booleans','When is A or B false?','Only when <b>both</b> are false.'),
K('Structures','List or tuple?','A list is <b>mutable</b> [ ], a tuple is <b>immutable</b> ( ).'),
K('Structures','What does a dictionary store?','<b>Key: value</b> pairs, between { }.'),
K('Structures','How do you read a value in a dictionary?','With its key: <code>student["name"]</code>.'),
K('Idea','What is abstraction?','Hiding complexity in reusable “black boxes”.')],
S:[
{name:'Part 1',desc:'Variables, types and strings',q:[
P('What is printed?',R`x = 4
x = x * 2
print(x)`,['4','8','x * 2','2'],1),
P('What is printed?',R`print("5" + "5")`,['10','55','5 5','"55"'],1,'Two strings are joined.'),
P('What is printed?',R`word = "Python"
print(word[1])`,['P','y','t','Py'],1),
P('What is printed?',R`word = "Python"
print(word[0:2])`,['Py','Pyt','yt','P'],0,'Position 2 is excluded.'),
Q('Which variable name is valid?',['1st_price','price_1','price 1','price-1'],1),
Q('What is the type of 7.0?',['int','float','str','bool'],1)]},
{name:'Part 2',desc:'Booleans, structures and input',q:[
P('What is printed?',R`print(5 > 3 and 2 > 4)`,['True','False','5','None'],1),
P('What is printed?',R`print(5 > 3 or 2 > 4)`,['True','False','3','None'],0),
P('What is printed?',R`colors = ["red", "blue", "green"]
print(colors[2])`,['red','blue','green','IndexError'],2),
Q('The user types 20. What does input() return?',['20 as an int','"20" as a str','20.0 as a float','True as a bool'],1),
Q('Which structure cannot be changed after creation?',['List','Tuple','Dictionary','All three'],1),
P('What is printed?',R`d = {"a": 1, "b": 2}
d["a"] = 5
print(d["a"] + d["b"])`,['3','7','6','52'],1)]},
{name:'Final MCQ',desc:'The whole unit',q:[
P('What is printed?',R`a = 3
b = a
a = 10
print(b)`,['3','10','13','a'],0,'b received the value 3; changing a later has no effect.'),
P('What is printed?',R`print(int("7") * 2)`,['77','14','7 7','72'],1),
P('What is printed?',R`print("7" * 2)`,['77','14','9','7 7'],0,'A string is repeated.'),
P('What happens?',R`print("Age: " + 20)`,['Age: 20','Age: + 20','TypeError','SyntaxError'],2,'You cannot join a str and an int with +.'),
P('What is printed?',R`print(not 4 == 4)`,['True','False','4','not 4'],1),
P('What is printed?',R`n = [1, 2, 3, 4]
x = n.pop(0)
print(x, n)`,['1 [2, 3, 4]','4 [1, 2, 3]','0 [1, 2, 3, 4]','1 [1, 2, 3, 4]'],0),
Q('Which expression asks “is x different from 5”?',['x = 5','x != 5','x == 5','x >= 5'],1),
Q('int("3.5") gives:',['3, rounded down','4','a ValueError','3.5'],2,'The text is not a whole number.')]}]
}));
}
{
const {Q,K,T,C,O,X,P,FL}=ALGO,R=String.raw;
/* ================= Unit 4 ================= */
ALGO.MK('algo-4','Unit 4','File handling, libraries and OOP',()=>({id:'al4',
sections:[
{id:'file',title:'Reading and writing files',html:`
<p>Three steps, always in this order: <b>open</b>, <b>use</b>, <b>close</b>.</p>
${T(['Mode','Name','Effect'],[["<code>'w'</code>",'write','creates the file, or <mark class="k">erases</mark> what it contained'],["<code>'a'</code>",'append','<mark class="k">adds</mark> at the end, keeps the rest'],["<code>'r'</code>",'read','reads; error if the file does not exist']])}
${O(R`f = open("my_file.txt", "w")
f.write("First line\n")
f.close()

f = open("my_file.txt", "a")
f.write("Second line\n")
f.close()

f = open("my_file.txt", "r")
content = f.read()
f.close()
print(content)`)}
<ul><li><code>\n</code> starts a <b>new line</b>. Without it, everything is written on the same line.</li><li><code>writelines(list)</code> writes a list of strings.</li><li><code>read()</code> returns one string, <code>readlines()</code> returns a <b>list</b> of lines.</li></ul>
<h3>The with statement</h3>
${O(R`lines = ["one\n", "two\n"]
with open("numbers.txt", "w") as my_file:
    my_file.writelines(lines)
with open("numbers.txt", "r") as my_file:
    data_list = my_file.readlines()
print(data_list)`)}
<p><code>with</code> <b>closes the file automatically</b>, even if an error occurs.</p>`},
{id:'fun',title:'Built-in functions and methods',html:`
<div class="def">A <mark class="k">function</mark> is called by its name: <code>function(object)</code>. A <mark class="k">method</mark> belongs to a type of object and is called with a <b>dot</b>: <code>object.method()</code>.</div>
<p>What you put between the parentheses is an <b>argument</b>.</p>
${T(['Function','Returns'],[['<code>len(x)</code>','the number of elements or characters'],['<code>min(x)</code>, <code>max(x)</code>, <code>sum(x)</code>','the smallest, the largest, the total'],['<code>sorted(x)</code>','a <b>new</b> sorted list'],['<code>round(x)</code>','the nearest whole number']])}
${T(['List method','Effect'],[['<code>append(v)</code>','adds one element at the end'],['<code>extend(list)</code>','adds several elements'],['<code>insert(i, v)</code>','inserts v at index i'],['<code>remove(v)</code>','removes the first element <b>equal</b> to v'],['<code>pop(i)</code>','removes <b>and returns</b> the element at index i (the last one if empty)'],['<code>index(v)</code>','position of the first v'],['<code>count(v)</code>','number of times v appears']])}
${O(R`numbers = [5, 3, 8]
numbers.append(1)
last = numbers.pop()
numbers.extend([3, 9])
print(numbers, last)
print(len(numbers), max(numbers), sum(numbers))
print(numbers.count(3), numbers.index(8))
print(sorted(numbers), numbers)`)}
<div class="box piege"><b class="t">remove or pop?</b><code>remove(2)</code> looks for the <b>value</b> 2. <code>pop(2)</code> takes the element at <b>index</b> 2.</div>
<div class="box plus"><b class="t">Correction</b>One notebook lists <code>cmp(list1, list2)</code>. It no longer exists in Python 3: use <code>list1 == list2</code>.</div>`},
{id:'lib',title:'Libraries',html:`
<p>A <mark class="k">library</mark> (or module) is a collection of ready-made functions. First <b>import</b> it, then call <code>library.function()</code>.</p>
${C(R`import random
animals = ["giraffe", "lion", "dog", "cat"]
print(random.choice(animals))     # one random element
print(random.randint(1, 6))       # whole number from 1 to 6, both included
random.shuffle(animals)           # mixes the list itself`)}
${O(R`import math
print(math.sqrt(200))
print(math.pi)`)}
<div class="box piege"><b class="t">Do not call a variable list</b>Some examples of the course write <code>list = [...]</code>. It works, but the function <code>list()</code> can no longer be used after that. Prefer <code>list_names</code>.</div>`},
{id:'oop',title:'Object-oriented programming (OOP)',html:`
${T(['Concept','Meaning','Example'],[['<mark class="k">Class</mark>','a blueprint for creating objects','Student'],['<mark class="k">Attributes</mark>','the data of an object','name, age, grades'],['<mark class="k">Methods</mark>','the functions of the class','calculate_average_grade()'],['<mark class="k">Object</mark>','an instance of a class','student_1, student_2']])}
<p>One class, as many objects as you want. In Python, even a string or a list is an object: <code>str</code> and <code>list</code> are classes. That is why <code>"abc".upper()</code> and <code>my_list.append()</code> work.</p>
${O(R`class Student:
    def __init__(self, name, grades):
        self.name = name
        self.grades = grades
    def average(self):
        return sum(self.grades) / len(self.grades)

student_1 = Student("Ben", [14, 11, 9])
student_2 = Student("Lea", [12, 15, 10])
print(student_1.name, round(student_1.average(), 2))
print(student_2.name, round(student_2.average(), 2))`)}
<div class="box plus"><b class="t">Complement</b><code>__init__</code> runs when the object is created, and <code>self</code> is the object itself. Writing your own class is optional in the course (enrichment, not graded); the four words above are in the unit.</div>`}],
diagrams:`
<div class="dg"><h3>Which mode do I need?</h3><p class="hint">'w' deletes the old content.</p><div class="tree"><div class="node dark"><b>What do I want to do?</b></div><div class="vline"></div><div class="kids"><div class="node"><b>'r'</b><small>read</small></div><div class="node acc"><b>'a'</b><small>add at the end</small></div><div class="node acc"><b>'w'</b><small>start from zero</small></div></div></div></div>
<div class="dg"><h3>One class, many objects</h3><p class="hint">The class is the mould.</p><div class="tree"><div class="node dark"><b>Class Student</b><small>attributes: name, grades · method: average()</small></div><div class="vline"></div><div class="kids"><div class="node"><b>student_1</b><small>Ben</small></div><div class="node"><b>student_2</b><small>Lea</small></div><div class="node"><b>…</b></div></div></div></div>`,
extraTabs:[PY.LAB([['List methods',R`numbers = [1, 2, 3, 4, 5]
numbers.remove(2)
num_1 = numbers.pop()
num_2 = numbers.pop(1)
numbers.append(num_1)
numbers.insert(1, 2)
print(numbers, num_1, num_2)`],['Files',R`f = open("my_info.txt", "w")
f.write("My name is: Ana")
f.close()
f = open("my_info.txt", "a")
f.write(" and I am 20")
f.close()
f = open("my_info.txt", "r")
my_info = f.read()
f.close()
print(my_info)`],['Random',R`import random
slot_list = [0, 7, "X"]
a = random.choice(slot_list)
b = random.choice(slot_list)
c = random.choice(slot_list)
print(a, b, c)`],['A class',R`class Student:
    def __init__(self, name, grades):
        self.name = name
        self.grades = grades
    def average(self):
        return sum(self.grades) / len(self.grades)

s = Student("Ben", [14, 10])
print(s.name, s.average())`]]),
TRI([{title:'Which file mode?',cats:["'r'","'w'","'a'"],items:[{t:'Read a report',c:0},{t:'Replace the whole content',c:1},{t:'Add a line to a diary',c:2},{t:'Error if the file does not exist',c:0},{t:'Save each new password without losing the old ones',c:2}]},
{title:'Function or method?',cats:['Function','Method'],items:[{t:'len(names)',c:0},{t:'names.append("Eva")',c:1},{t:'sorted(names)',c:0},{t:'"abc".upper()',c:1},{t:'names.pop(0)',c:1},{t:'print(names)',c:0}]},
{title:'Class, object, attribute or method?',cats:['Class','Object','Attribute','Method'],items:[{t:'Car',c:0},{t:'my_red_car',c:1},{t:'colour',c:2},{t:'accelerate()',c:3},{t:'brand',c:2},{t:'brake()',c:3}]}],'Sorting & matching'),
APPTAB('Exercises of the notebooks on files, functions and lists, with suggested solutions.',`
<h3 class="ex-h">Files</h3><p>Write “My name is: ” and your name in my_info.txt, append “ and I am ” and your age, then read and print.</p>
${SOL('Solution',O(R`f = open("my_info.txt", "w")
f.write("My name is: Ana")
f.close()
f = open("my_info.txt", "a")
f.write(" and I am 20")
f.close()
f = open("my_info.txt", "r")
my_info = f.read()
f.close()
print(my_info)`))}
<h3 class="ex-h">Slot machine</h3><p>Pick three random values from [0, 7, "X"] and print them. What is the chance of 7 7 7?</p>
${SOL('Solution',C(R`import random
slot_list = [0, 7, "X"]
slot_1 = random.choice(slot_list)
slot_2 = random.choice(slot_list)
slot_3 = random.choice(slot_list)
print(slot_1, slot_2, slot_3)`)+'<p>1/3 × 1/3 × 1/3 = 1/27, about 3.7%.</p>')}
<h3 class="ex-h">Working with lists, step by step</h3><p>Start with the numbers 1 to 5, then follow the comments.</p>
${SOL('Solution',O(R`list_numbers = [1, 2, 3, 4, 5]
print(len(list_numbers), list_numbers.index(2))
list_numbers.remove(2)            # remove the value 2
num_1 = list_numbers.pop()        # last item
num_2 = list_numbers.pop(2)       # third item
print(num_1, num_2, list_numbers)
list_numbers.append(num_1)
list_numbers.append(2)
list_numbers.extend([8, 7, 6])
s_list_numbers = sorted(list_numbers)
print(list_numbers, s_list_numbers)
s_list_numbers.insert(3, 4)       # put 4 back at index 3
print(s_list_numbers)
average = sum(s_list_numbers) / len(s_list_numbers)
print(min(s_list_numbers), max(s_list_numbers), sum(s_list_numbers), average)`))}
<h3 class="ex-h">Remove the duplicates</h3><p>list_duplicates = [0, 1, 2, 2, 3, 4, 5, 5]</p>
${SOL('Solution with what you know now',O(R`list_duplicates = [0, 1, 2, 2, 3, 4, 5, 5]
list_duplicates.remove(2)
list_duplicates.remove(5)
print(list_duplicates)`))}
${SOL('General solution, with a loop (Unit 7)',O(R`list_duplicates = [0, 1, 2, 2, 3, 4, 5, 5]
unique = []
for number in list_duplicates:
    if number not in unique:
        unique.append(number)
print(unique)`))}
<h3 class="ex-h">Colours</h3><p>Create a list with green, blue and red, add yellow and purple, then remove and keep the middle element.</p>
${SOL('Solution',O(R`list_colors = ["green", "blue", "red"]
list_colors.extend(["yellow", "purple"])
col_1 = list_colors.pop(2)
print(col_1, list_colors)`))}
<h3 class="ex-h">Dictionary · Space mission</h3>
${SOL('Solution',O(R`mission = {"name": "Artemis", "destination": "Moon", "crew": 4}
print(mission["name"], mission["destination"])
mission["status"] = "Planned"
mission["crew"] = 5
mission["status"] = "In Progress"
print(mission)`))}
<h3 class="ex-h">Find the bug of the notebook</h3>${X(R`selected_animal = random.choice(list_animals)
print("I randomly selected a", selected_animals)`)}
${SOL('Solution','The variable is called <code>selected_animal</code>, without s. As written, line 2 gives a <b>NameError</b>.')}`)],
flashcards:[
K('Files','What does mode "w" do to an existing file?','It <b>erases</b> its content.'),
K('Files','What does mode "a" do?','It <b>adds</b> at the end of the file.'),
K('Files','Why use with open(...)?','The file is closed <b>automatically</b>, even after an error.'),
K('Files','What is \\n?','The <b>new line</b> character.'),
K('Files','read() or readlines()?','read() gives one string, readlines() a <b>list</b> of lines.'),
K('Functions','Function or method: how do you call each?','<code>function(object)</code> · <code>object.method()</code>'),
K('Functions','What does len() return?','The number of elements or characters.'),
K('Lists','append or extend?','append adds <b>one</b> element, extend adds <b>several</b>.'),
K('Lists','remove or pop?','remove takes a <b>value</b>, pop takes an <b>index</b> and returns the element.'),
K('Lists','Does sorted(x) change x?','<b>No</b>, it returns a new list.'),
K('Libraries','What must you do before using random?','<code>import random</code>'),
K('Libraries','random.choice(x)?','Returns one random element of x.'),
K('Libraries','random.randint(1, 6)?','A random whole number from 1 to 6, <b>both included</b>.'),
K('OOP','What is a class?','A <b>blueprint</b> for creating objects.'),
K('OOP','What is an object?','An <b>instance</b> of a class.'),
K('OOP','Attribute or method?','Attribute: data. Method: a function of the class.')],
S:[
{name:'Part 1',desc:'Files and libraries',q:[
Q('Which mode keeps the old content and adds to it?',["'r'","'w'","'a'","'x'"],2),
Q('Opening an existing file with "w":',['reads the file','erases its content','adds a new line','closes the file'],1),
Q('Which character starts a new line?',['/n','\\n','#n','\\l'],1),
Q('What must come before random.choice(names)?',['print(random)','import random','random = 0','open(random)'],1),
Q('Which values can random.randint(1, 3) give?',['1 or 2','1, 2 or 3','0, 1 or 2','2 only'],1),
Q('With “with open(...)”, the file is closed:',['never','automatically','by close() only','the next day'],1)]},
{name:'Part 2',desc:'Lists and objects',q:[
P('What is printed?',R`x = [4, 5, 6]
x.append(7)
print(len(x))`,['3','4','7','22'],1),
P('What is printed?',R`x = [4, 5, 6, 5]
x.remove(5)
print(x)`,['[4, 6]','[4, 6, 5]','[4, 5, 6]','[5, 6, 5]'],1,'Only the first 5 is removed.'),
P('What is printed?',R`x = [4, 5, 6]
y = x.pop(1)
print(y)`,['4','5','6','[4, 6]'],1),
P('What is printed?',R`x = [3, 1, 2]
y = sorted(x)
print(x)`,['[3, 1, 2]','[1, 2, 3]','[3, 2, 1]','None'],0,'sorted() creates a new list.'),
Q('Student is a class. student_1 is:',['an attribute','an object','a method','a library'],1),
Q('my_list.append(3) calls:',['a method','a class','a constant','a comment'],0)]},
{name:'Final MCQ',desc:'The whole unit',q:[
P('What is printed?',R`f = open("t.txt", "w")
f.write("A")
f.close()
f = open("t.txt", "w")
f.write("B")
f.close()
f = open("t.txt", "r")
print(f.read())
f.close()`,['A','B','AB','A B'],1,'The second "w" erased the A.'),
P('What is printed?',R`f = open("t.txt", "w")
f.write("A")
f.close()
f = open("t.txt", "a")
f.write("B")
f.close()
f = open("t.txt", "r")
print(f.read())
f.close()`,['A','B','AB','BA'],2),
P('What is printed?',R`n = [2, 9, 4]
print(max(n) - min(n))`,['5','7','11','15'],1),
P('What is printed?',R`x = [1, 2]
x.extend([3, 4])
print(x)`,['[1, 2, [3, 4]]','[1, 2, 3, 4]','[4, 6]','[3, 4]'],1),
P('What is printed?',R`x = [7, 7, 8]
print(x.count(7), x.index(8))`,['2 2','2 3','7 8','1 2'],0),
Q('The data of an object are its:',['methods','attributes','libraries','modes'],1),
Q('Which call is a function, not a method?',['x.sort()','len(x)','x.pop()','"a".upper()'],1),
Q('Reading a file that does not exist gives:',['an empty string','an error','a new file','None'],1)]}]
}));

/* ================= Unit 5 ================= */
ALGO.MK('algo-5','Unit 5','Selections',()=>({id:'al5',
sections:[
{id:'if',title:'if and if-else',html:`
<div class="def">A <b>selection</b> is a conditional statement: a block of code runs <mark class="k">only if</mark> a condition is met.</div>
${O(R`age = 20
if age >= 18:
    print("You can vote")
print("End")`)}
<ul><li>The condition is a <b>Boolean</b> expression: True or False.</li><li>The line ends with a <mark class="k">colon</mark> <code>:</code></li><li>The block is <mark class="k">indented</mark> (moved to the right). Lines with the same indentation belong to the same block.</li><li>If the condition is false and there is no <code>else</code>, nothing happens.</li></ul>
${O(R`price = 80
if price > 100:
    print("Expensive")
else:
    print("Affordable")`)}`},
{id:'elif',title:'elif: several conditions',html:`
${O(R`age = 55
if age > 100:
    print("You are very old.")
elif age < 13:
    print("You are a child.")
elif age >= 13 and age <= 30:
    print("You are still young!")
else:
    print("You are an adult.")`)}
<p>Python reads from top to bottom and runs the <mark class="k">first true</mark> block <b>only</b>. The others are skipped, even if they are also true. <code>else</code> has no condition and catches everything that remains.</p>
<div class="box piege"><b class="t">The order matters</b>For a grade of 16, this program prints “Pass”, never “Very good”:</div>
${O(R`grade = 16
if grade >= 10:
    print("Pass")
elif grade >= 16:
    print("Very good")`)}
<p>Put the most <b>restrictive</b> condition first.</p>
<h3>Two if or if-elif?</h3>
${O(R`x = 8
if x > 5:
    print("A")
if x > 3:
    print("B")`)}
<p>Two separate <code>if</code> are <b>both</b> tested. With <code>elif</code>, only A would be printed.</p>`},
{id:'truth',title:'What counts as True or False?',html:`
${T(['False','True'],[['<code>False</code>, <code>None</code>','<code>True</code>'],['<code>0</code>, <code>0.0</code>','any other number, <b>even negative</b>'],['<code>""</code>, <code>[]</code>, <code>()</code>, <code>{}</code> (empty)','any non-empty string or list']])}
${O(R`print(bool(0), bool(-7.43), bool(""), bool("0"), bool([]))
products = ["laptop", "tablet"]
print("tablet" in products, "phone" in products)`)}
<p><code>in</code> tests <mark class="k">membership</mark>: is the value in the sequence?</p>
<div class="box plus"><b class="t">Writing it right</b>The course writes TRUE and FALSE to make them stand out. In Python, write <code>True</code> and <code>False</code>, with one capital letter.</div>`},
{id:'valid',title:'Checking what the user types',html:`
<p><code>isdigit()</code> returns True if a string contains <b>only digits</b>. Use it before <code>int()</code>.</p>
${O(R`answer = input("Enter a number: ")
if answer.isdigit():
    number = int(answer)
    print("Double:", number * 2)
else:
    print("The format is incorrect")`,['abc'])}
<div class="box piege"><b class="t">Limits</b><code>"-5".isdigit()</code> and <code>"3.5".isdigit()</code> are False, because of the minus sign and the point.</div>`}],
diagrams:`
<div class="dg"><h3>if – elif – else</h3><p class="hint">Only one block is executed.</p>${FL([['s','Start'],['d','condition 1?','block 1'],['d','condition 2?','block 2'],['e','else block'],['s','Next line']],'Flowchart of if, elif and else')}</div>
<div class="dg"><h3>Anatomy of an if</h3><p class="hint">Two things people forget: the colon and the indentation.</p><div class="bz-grid"><div class="bz-card"><span class="en">if</span><b>Condition</b>True or False</div><div class="bz-card"><span class="en">:</span><b>Colon</b>at the end of the line</div><div class="bz-card"><span class="en">→</span><b>Indentation</b>what belongs to the block</div></div></div>`,
extraTabs:[PY.LAB([['if – elif – else',R`age = 55
if age > 100:
    print("very old")
elif age < 13:
    print("child")
elif age >= 13 and age <= 30:
    print("young")
else:
    print("adult")
print("end")`],['Wrong order',R`grade = 16
if grade >= 10:
    print("Pass")
elif grade >= 16:
    print("Very good")`],['Largest of three',R`a = input("First number: ")
b = input("Second number: ")
c = input("Third number: ")
if a.isdigit() and b.isdigit() and c.isdigit():
    a = int(a)
    b = int(b)
    c = int(c)
    if a == b and b == c:
        print("The numbers are the same")
    else:
        largest = max(a, b, c)
        print("The number", largest, "is the largest")
else:
    print("The format is incorrect")`,'12\n45\n7'],['= instead of ==',R`x = 5
if x = 5:
    print("five")`]]),
TRI([{title:'True or False?',cats:['True','False'],items:[{t:'bool(0)',c:1},{t:'bool("0")',c:0,w:'It is a non-empty string.'},{t:'bool([])',c:1},{t:'bool(-3)',c:0},{t:'5 >= 5',c:0},{t:'bool(None)',c:1},{t:'"a" in "cat"',c:0}]},
{title:'With x = 7, which block runs? (if x > 10: A · elif x > 5: B · elif x > 6: C · else: D)',cats:['Runs','Skipped'],items:[{t:'A',c:1},{t:'B',c:0},{t:'C',c:1,w:'True, but B came first.'},{t:'D',c:1}]}],'Sorting & matching'),
APPTAB('Exercises of the notebooks “working with Booleans” and “BMI calculator”, with suggested solutions.',`
<h3 class="ex-h">The largest of three numbers</h3><p>Ask for three numbers, check each one with isdigit(), display the largest, and say if they are all equal.</p>
${SOL('Solution',O(R`n1 = input("First number: ")
if not n1.isdigit():
    n1 = input("The format is incorrect. Enter a number: ")
n2 = input("Second number: ")
if not n2.isdigit():
    n2 = input("The format is incorrect. Enter a number: ")
n3 = input("Third number: ")
if not n3.isdigit():
    n3 = input("The format is incorrect. Enter a number: ")
a = int(n1)
b = int(n2)
c = int(n3)
if a == b and b == c:
    print("The numbers are the same")
elif a >= b and a >= c:
    print("The number", a, "is the largest")
elif b >= a and b >= c:
    print("The number", b, "is the largest")
else:
    print("The number", c, "is the largest")`,['12','x','45','7'],'<p>Convert with int() before comparing: as strings, "9" &gt; "45" is True, because Python compares the first character.</p>'))}
<h3 class="ex-h">BMI calculator</h3><p>Ask for the height in centimetres and the weight in kilograms. The formula is weight ÷ (height in metres)². Print the category given in the exercise.</p>
${SOL('Solution',C(R`height = input("Height in cm: ")
weight = input("Weight in kg: ")
if height.isdigit() and weight.isdigit() and int(height) > 0:
    height_m = int(height) / 100
    bmi = int(weight) / height_m ** 2
    if bmi <= 16:
        print("severely underweight")
    elif bmi <= 18.5:
        print("underweight")
    elif bmi <= 25:
        print("healthy")
    elif bmi <= 30:
        print("overweight")
    else:
        print("severely overweight")
else:
    print("Please enter valid information")`)+'<p>There is no need to write <code>bmi &gt; 16 and bmi &lt;= 18.5</code>: if Python reaches the elif, the first condition was already false. The categories are those of the exercise; they are here to practise elif, not to judge anyone’s health.</p>')}`)],
flashcards:[
K('Selections','What is a selection?','A block of code that runs only if a <b>condition</b> is met.'),
K('Selections','Three keywords of selections?','if, elif, else.'),
K('Syntax','What ends the line of an if?','A <b>colon</b>.'),
K('Syntax','How does Python know what belongs to the block?','By the <b>indentation</b>.'),
K('Selections','How many blocks of an if-elif-else run?','At most <b>one</b>: the first true one.'),
K('Selections','Does else have a condition?','<b>No</b>.'),
K('Selections','Two separate if, or if-elif?','Two if: <b>both</b> are tested. With elif: the second only if the first is false.'),
K('Booleans','Which values count as False?','False, None, 0, and empty structures: "", [], (), {}.'),
K('Booleans','bool(-7)?','<b>True</b>: every number except 0.'),
K('Booleans','What does in do?','Tests whether a value is <b>in</b> a sequence.'),
K('Input','What does isdigit() check?','That a string contains <b>only digits</b>.'),
K('Input','Why convert before comparing?','Strings are compared character by character: "9" > "45".')],
S:[
{name:'Part 1',desc:'if, elif, else',q:[
P('What is printed?',R`x = 5
if x > 5:
    print("A")
else:
    print("B")`,['A','B','A B','nothing'],1,'5 is not greater than 5.'),
P('What is printed?',R`x = 12
if x > 10:
    print("A")
elif x > 5:
    print("B")`,['A','B','A B','nothing'],0),
P('What is printed?',R`x = 12
if x > 10:
    print("A")
if x > 5:
    print("B")`,['A','B','A B','nothing'],2,'Two separate if: both are tested.'),
Q('What is missing? <code>if x == 3</code>',['A comma','A colon','A quotation mark','A bracket'],1),
Q('In Python, a block is marked by:',['curly brackets','indentation','the word end','a semicolon'],1),
Q('When does the else block run?',['Always','When every condition is false','When the if condition is true','Before the if'],1)]},
{name:'Part 2',desc:'Booleans and validation',q:[
P('What is printed?',R`print(bool(""), bool("False"))`,['False True','False False','True True','True False'],0,'"False" is a non-empty string.'),
P('What is printed?',R`print("12a".isdigit())`,['True','False','12','12a'],1),
P('What is printed?',R`names = ["Eva", "Tom"]
if "tom" in names:
    print("yes")
else:
    print("no")`,['yes','no','Tom','error'],1,'Capital letters matter.'),
P('What is printed?',R`x = 0
if x:
    print("A")
else:
    print("B")`,['A','B','0','error'],1,'0 counts as False.'),
P('What is printed?',R`a = 4
b = 9
if a > 5 or b > 5:
    print("ok")
else:
    print("ko")`,['ok','ko','ok ko','True'],0),
P('What is printed?',R`print("9" > "45")`,['True','False','error','9'],0,'Text is compared character by character: "9" is after "4".')]},
{name:'Final MCQ',desc:'The whole unit',q:[
P('What is printed?',R`grade = 16
if grade >= 10:
    print("Pass")
elif grade >= 16:
    print("Very good")
else:
    print("Fail")`,['Pass','Very good','Pass Very good','Fail'],0),
P('What is printed?',R`x = 7
if x % 2 == 0:
    print("even")
else:
    print("odd")
print("end")`,['even end','odd','odd end','end'],2),
P('What is printed?',R`x = 3
if x > 5:
    print("A")
    print("B")
print("C")`,['A B C','B C','C','nothing'],2),
Q('Which line is correct?',['if x = 3:','if x == 3:','if x == 3','if (x = 3)'],1),
P('What is printed?',R`t = 20
if t > 15 and not t > 25:
    print("mild")
else:
    print("other")`,['mild','other','True','error'],0),
Q('An if-elif-elif-else runs at most:',['one block','two blocks','three blocks','four blocks'],0),
P('What is printed?',R`x = 10
if x > 5:
    x = x - 8
if x > 5:
    print("big")
else:
    print("small")`,['big','small','big small','2'],1,'x is 2 at the second test.'),
Q('Which test accepts ages from 13 to 30 included?',['age > 13 and age < 30','age >= 13 and age <= 30','age >= 13 or age <= 30','age == 13 and age == 30'],1)]}]
}));

/* ================= Unit 6 ================= */
ALGO.MK('algo-6','Unit 6','While-loops',()=>({id:'al6',
sections:[
{id:'wh',title:'The while-loop',html:`
<div class="def">A <b>loop</b> repeats a block of code. A <b>while-loop</b> repeats it <mark class="k">as long as</mark> its condition is true. Use it when you <b>do not know</b> how many repetitions are needed.</div>
${O(R`x = 0
while x < 5:
    print("Not there yet because x =", x)
    x = x + 1
print("x =", x)`)}
<h3>Three parts to check</h3>
<ol><li><b>Before</b>: give the variable a starting value (<code>x = 0</code>).</li><li><b>Condition</b>: tested before <b>every</b> turn (<code>x &lt; 5</code>).</li><li><b>Update</b>: change the variable inside the loop (<code>x = x + 1</code>).</li></ol>
<div class="box piege"><b class="t">Infinite loop</b>If you forget the update, the condition stays true and the loop <b>never stops</b>.</div>
<div class="box plus"><b class="t">Nuance</b>The course says that a loop runs “until a condition is met”. For a while-loop, think the other way round: it runs <b>while</b> the condition is True and stops when it becomes <b>False</b>.</div>`},
{id:'trace',title:'Tracing a loop by hand',html:`
<p>This is the typical paper question: write one row per turn.</p>
${O(R`i = 0
while i < 3:
    i = i + 1
    print(i)`)}
${T(['Test i &lt; 3','After i = i + 1','Printed'],[['0 &lt; 3 → True','1','1'],['1 &lt; 3 → True','2','2'],['2 &lt; 3 → True','3','3'],['3 &lt; 3 → <b>False</b>','stop','']])}
<p>The <b>position of print</b> changes everything. If print comes <b>before</b> the update, the output is 0, 1, 2. If it is <b>outside</b> the loop, only the last value is printed:</p>
${O(R`i = 1
while i <= 3:
    i = i + 1
print(i)`)}
<div class="box retenir"><b class="t">Shortcut</b><code>x += 1</code> means <code>x = x + 1</code>. The same works with <code>-=</code>, <code>*=</code> and <code>/=</code>.</div>`},
{id:'brk',title:'break, continue and else',html:`
${T(['Keyword','Effect'],[['<mark class="k">break</mark>','stops the <b>whole loop</b> immediately'],['<mark class="k">continue</mark>','stops <b>this turn</b> and goes back to the condition'],['<mark class="k">else</mark> (after a loop)','runs when the loop ends normally, <b>not</b> after a break']])}
${O(R`i = 1
while i < 6:
    print(i)
    if i == 3:
        break
    i = i + 1`)}
${O(R`i = 0
while i < 6:
    i = i + 1
    if i == 3:
        continue
    print(i)
else:
    print("The loop is finished")`)}
<div class="box piege"><b class="t">continue and the update</b>In a while-loop, put the update <b>before</b> continue. Otherwise i stays at 3 and the loop is infinite.</div>
<div class="box plus"><b class="t">Correction</b>The notebooks write <b>break()</b>. In Python, <code>break</code> and <code>continue</code> take <b>no parentheses</b>: they are keywords, not functions.</div>`},
{id:'val',title:'Classic use: ask again until the answer is valid',html:`
${O(R`number = input("Enter a 5-digit number: ")
while len(number) != 5 or not number.isdigit():
    number = input("Not valid, try again: ")
print("Thank you:", number)`,['123','12a45','59000'])}
<p>You cannot know how many mistakes the user will make: that is exactly the job of a while-loop.</p>`}],
diagrams:`
<div class="dg"><h3>The while-loop</h3><p class="hint">The condition is tested before every turn.</p>${FL([['s','Start'],['p','i = 0'],['l','i < 5?','print(i)\ni = i + 1'],['s','End']],'Flowchart of a while-loop')}</div>
<div class="dg"><h3>break or continue?</h3><p class="hint">Leave the loop, or only skip this turn.</p><div class="ipo"><div class="node acc"><b>break</b><small>out of the loop, for good</small></div><div class="arrow">≠</div><div class="node"><b>continue</b><small>back to the condition, next turn</small></div></div></div>`,
extraTabs:[PY.LAB([['Counting',R`i = 0
while i < 4:
    i = i + 1
    print(i)
print("Done", i)`],['break',R`i = 1
while i < 6:
    print(i)
    if i == 3:
        break
    i = i + 1
print("After the loop", i)`],['continue',R`i = 0
while i < 6:
    i = i + 1
    if i == 3:
        continue
    print(i)`],['Validation',R`number = input("5 digits: ")
while len(number) != 5 or not number.isdigit():
    number = input("Try again: ")
print("Thank you:", number)`,'123\n12a45\n59000'],['Infinite loop',R`i = 1
while i < 5:
    print(i)`]]),
TRI([{title:'break, continue or else?',cats:['break','continue','else'],items:[{t:'Leaves the loop immediately',c:0},{t:'Skips the rest of this turn',c:1},{t:'Runs when the loop ends normally',c:2},{t:'Useful as soon as the answer is found',c:0},{t:'Does not run after a break',c:2},{t:'Goes back to the condition',c:1}]},
{title:'Does the loop stop?',cats:['Stops','Infinite'],items:[{t:'i = 0 · while i < 3: i = i + 1',c:0},{t:'i = 0 · while i < 3: i = i - 1',c:1},{t:'i = 5 · while i > 0: print(i)',c:1},{t:'while True: break',c:0},{t:'i = 10 · while i < 3: print(i)',c:0,w:'The condition is false from the start: zero turns.'}]}],'Sorting & matching'),
APPTAB('Exercises of the notebook “while loop”, with suggested solutions. Programs that use random give a different output each time.',`
<h3 class="ex-h">Random numbers on demand</h3><p>While the user says yes, print a random number between 1 and 100.</p>
${SOL('Solution',C(R`import random
answer = input("Generate a random number? (yes/no) ")
while answer == "yes":
    print(random.randint(1, 100))
    answer = input("Another one? (yes/no) ")
print("Bye!")`))}
<h3 class="ex-h">A 5-digit number</h3><p>Ask again until the user types exactly five digits.</p>
${SOL('Solution',O(R`number = input("Enter a 5-digit number: ")
while len(number) != 5 or not number.isdigit():
    number = input("Not valid, try again: ")
print("Thank you:", number)`,['1234','59000']))}
<h3 class="ex-h">Roll the dice</h3><p>Roll two dice while the user answers y. Print the values and a picture.</p>
${SOL('Solution',C(R`import random
faces = {
    1: ["[     ]", "[  0  ]", "[     ]"],
    2: ["[0    ]", "[     ]", "[    0]"],
    3: ["[0    ]", "[  0  ]", "[    0]"],
    4: ["[0   0]", "[     ]", "[0   0]"],
    5: ["[0   0]", "[  0  ]", "[0   0]"],
    6: ["[0   0]", "[0   0]", "[0   0]"]
}
answer = input("Roll the dice? (y/n) ")
while answer == "y":
    dice_1 = random.randint(1, 6)
    dice_2 = random.randint(1, 6)
    print("You rolled", dice_1, "and", dice_2)
    print("[-----]  [-----]")
    print(faces[dice_1][0] + "  " + faces[dice_2][0])
    print(faces[dice_1][1] + "  " + faces[dice_2][1])
    print(faces[dice_1][2] + "  " + faces[dice_2][2])
    print("[-----]  [-----]")
    answer = input("Again? (y/n) ")
print("Thanks for playing!")`)+'<p>A dictionary avoids six long if-elif blocks: the value of the dice is the key.</p>')}`)],
flashcards:[
K('While','When do you use a while-loop?','When you do <b>not know</b> the number of repetitions.'),
K('While','When does a while-loop stop?','When its condition becomes <b>False</b> (or with break).'),
K('While','When is the condition tested?','<b>Before</b> every turn.'),
K('While','Three parts of a while-loop?','Starting value, condition, <b>update</b>.'),
K('While','What causes an infinite loop?','The condition never becomes false, often because the <b>update is missing</b>.'),
K('While','Can a while-loop run zero times?','<b>Yes</b>, if the condition is false from the start.'),
K('Keywords','break?','Stops the whole loop.'),
K('Keywords','continue?','Skips the rest of the <b>current turn</b>.'),
K('Keywords','When does the else of a loop run?','When the loop ends normally, <b>not after a break</b>.'),
K('Syntax','break or break()?','<code>break</code>, without parentheses.'),
K('Syntax','What does i += 2 mean?','<code>i = i + 2</code>'),
K('Method','How do you trace a loop on paper?','One row per turn: test, new value, output.')],
S:[
{name:'Part 1',desc:'Tracing while-loops',q:[
P('What is printed?',R`i = 0
while i < 3:
    print(i)
    i = i + 1`,['0 1 2','1 2 3','0 1 2 3','0 1'],0),
P('What is printed?',R`i = 0
while i < 3:
    i = i + 1
    print(i)`,['0 1 2','1 2 3','1 2','0 1 2 3'],1),
P('What is printed?',R`i = 1
while i <= 3:
    i = i + 1
print(i)`,['3','4','2 3 4','1 2 3'],1,'From Practice Session II: print is outside the loop.'),
P('What is printed?',R`i = 5
while i > 2:
    i = i - 1
    print(i)`,['5 4 3','4 3 2','4 3','5 4 3 2'],1),
P('What is printed?',R`x = 1
while x < 20:
    x = x * 3
print(x)`,['9','18','27','20'],2,'1, 3, 9, 27.'),
P('What is printed?',R`i = 10
while i < 5:
    print(i)
print("end")`,['10','end','10 end','nothing'],1)]},
{name:'Part 2',desc:'break, continue, else',q:[
P('What is printed?',R`i = 1
while i < 6:
    if i == 3:
        break
    print(i)
    i = i + 1`,['1 2','1 2 3','1 2 4 5','3'],0),
P('What is printed?',R`i = 0
while i < 4:
    i = i + 1
    if i == 2:
        continue
    print(i)`,['1 3 4','1 2 3 4','1 3','0 1 3'],0),
P('What is printed?',R`i = 1
while i < 3:
    print(i)
    i = i + 1
else:
    print("done")`,['1 2','1 2 done','done','1 2 3 done'],1),
P('What is printed?',R`i = 1
while i < 3:
    print(i)
    break
else:
    print("done")`,['1','1 done','1 2 done','done'],0),
Q('A loop that never stops is called:',['nested','infinite','broken','empty'],1),
Q('A while-loop is the best choice when:',['the list has 5 items','the number of turns is unknown','there is no condition to test','the code runs once'],1)]},
{name:'Final MCQ',desc:'The whole unit',q:[
P('What is printed?',R`i = 0
while i < 10:
    i = i + 4
    print(i)`,['4 8','4 8 12','0 4 8','4 8 10'],1,'At i = 8 the test is still true.'),
P('What is printed?',R`total = 0
i = 1
while i <= 4:
    total = total + i
    i = i + 1
print(total)`,['4','6','10','15'],2,'1 + 2 + 3 + 4.'),
P('What is printed?',R`n = 4
while n > 0:
    n = n - 1
    if n == 1:
        continue
    print(n)`,['3 2 0','3 2 1 0','4 3 2','3 2'],0),
P('How many times is “hi” printed?',R`i = 2
while i < 11:
    print("hi")
    i = i + 3`,['hi hi','hi hi hi','hi hi hi hi','hi'],1,'i = 2, 5, 8, then 11.'),
Q('Which line prevents an infinite loop? <code>i = 0</code> · <code>while i &lt; 5:</code>',['i = 0','i = i + 1','print(i)','i = i - 1'],1),
P('What is printed?',R`word = "abc"
while len(word) < 6:
    word = word + "x"
print(word)`,['abc','abcxxx','abcx','abcxxxx'],1),
Q('After a break, Python executes:',['the next turn','the line after the loop','the else of the loop','the first line'],1),
P('What is printed?',R`x = 3
while x != 0:
    x -= 1
print("x =", x)`,['x = 3','x = 0','x = 1','x = -1'],1)]}]
}));
}
{
const {Q,K,T,C,O,X,P,FL}=ALGO,R=String.raw;
/* ================= Unit 7 ================= */
ALGO.MK('algo-7','Unit 7','For-loops',()=>({id:'al7',
sections:[
{id:'for',title:'The for-loop',html:`
<div class="def">A <b>for-loop</b> runs a block <mark class="k">once for each item</mark> of a sequence: a list, a tuple, a string… Use it when you <b>know</b> the number of turns.</div>
${O(R`friends = ["Benoit", "Alex", "Mia"]
for friend in friends:
    print("Hi " + friend)`)}
<p>No starting value and no update are needed: at each turn, <code>friend</code> automatically takes the next value.</p>
${T(['','while','for'],[['Number of turns','<b>unknown</b>','<b>known</b>'],['Starting value','you write it','automatic'],['Update','you write it','automatic'],['Infinite loop?','possible','no, it ends with the sequence'],['Typical use','ask again until valid','go through a list']])}`},
{id:'range',title:'range()',html:`
<p><code>range()</code> produces a sequence of numbers. The end is always <mark class="k">excluded</mark>.</p>
${T(['Call','Numbers'],[['<code>range(5)</code>','0, 1, 2, 3, 4'],['<code>range(2, 6)</code>','2, 3, 4, 5'],['<code>range(2, 12, 3)</code>','2, 5, 8, 11'],['<code>range(5, 0, -1)</code>','5, 4, 3, 2, 1']])}
${O(R`for x in range(2, 12, 3):
    print(x)`)}
<div class="box retenir"><b class="t">range(start, end, step)</b>By default start = 0 and step = 1. <code>range(n)</code> gives exactly <b>n</b> turns.</div>`},
{id:'brk',title:'break, continue, else',html:`
<p>They work as in <a href="#algo-6">Unit 6</a>. Look carefully at the <b>position of print</b>.</p>
${O(R`companies = ["Google", "Microsoft", "Apple", "Amazon"]
for x in companies:
    print(x)
    if x == "Apple":
        break`)}
${O(R`companies = ["Google", "Microsoft", "Apple", "Amazon"]
for x in companies:
    if x == "Apple":
        break
    print(x)`)}
<p>In the second program, the test comes <b>before</b> print, so Apple is not displayed. With <code>continue</code> instead of <code>break</code>, Apple would be skipped but Amazon would be displayed.</p>`},
{id:'acc',title:'Adding up and counting',html:`
<p>Two variables, set to 0 <b>before</b> the loop: a <mark class="k">total</mark> and a <mark class="k">counter</mark>. This is exercise 3 of Practice Session I.</p>
${O(R`ratings = [4, 5, 3, 6, 2]
total_rating = 0
valid_ratings = 0
for rating in ratings:
    if rating == 3:
        continue
    total_rating = total_rating + rating
    valid_ratings = valid_ratings + 1
print(total_rating, valid_ratings)
print("Average:", total_rating / valid_ratings)`)}
<div class="box piege"><b class="t">Setting the total to 0 inside the loop</b>It would start again from 0 at each turn, and only the last value would remain.</div>`},
{id:'nest',title:'Nested loops',html:`
<p>A loop inside another loop. For <b>each</b> turn of the outer loop, the inner loop runs <mark class="k">completely</mark>.</p>
${O(R`for size in ["S", "M"]:
    for color in ["red", "blue", "green"]:
        print(size, color)`)}
<p>2 × 3 = <b>6</b> lines.</p>`}],
diagrams:`
<div class="dg"><h3>while or for?</h3><p class="hint">One question decides.</p><div class="tree"><div class="node dark"><b>Do I know the number of turns?</b></div><div class="vline"></div><div class="kids"><div class="node acc"><b>Yes</b><small>for · a list, range(n)</small></div><div class="node"><b>No</b><small>while · until the answer is valid</small></div></div></div></div>
<div class="dg"><h3>range(2, 12, 3)</h3><p class="hint">Start included, end excluded.</p><ol class="steps"><li><b>2</b><small>start</small></li><li><b>5</b><small>+3</small></li><li><b>8</b><small>+3</small></li><li><b>11</b><small>+3</small></li><li><b>Stop</b><small>14 is not below 12</small></li></ol></div>`,
extraTabs:[PY.LAB([['A list',R`companies = ["Google", "Microsoft", "Apple"]
for x in companies:
    print(x)
print("End:", x)`],['range()',R`for x in range(2, 12, 3):
    print(x)`],['Average without the 3s',R`ratings = [4, 5, 3, 6, 2]
total = 0
valid = 0
for rating in ratings:
    if rating == 3:
        continue
    total = total + rating
    valid = valid + 1
print("Average:", total / valid)`],['Nested loops',R`for size in ["S", "M"]:
    for color in ["red", "blue"]:
        print(size, color)`],['break before print',R`for x in ["Google", "Apple", "Meta"]:
    if x == "Apple":
        break
    print(x)
else:
    print("finished")`]]),
TRI([{title:'while or for?',cats:['while','for'],items:[{t:'Print each name of a list',c:1},{t:'Ask for a password until it is correct',c:0},{t:'Repeat 10 times',c:1},{t:'Roll a dice until you get a 6',c:0},{t:'Count the letters of a word',c:1},{t:'Play again while the user says yes',c:0}]},
{title:'Is the number produced by range(1, 10, 2)?',cats:['Yes','No'],items:[{t:'1',c:0},{t:'2',c:1},{t:'5',c:0},{t:'9',c:0},{t:'10',c:1},{t:'0',c:1}]}],'Sorting & matching'),
APPTAB('Exercises of the notebook “for loop”, with suggested solutions.',`
<h3 class="ex-h">1. The word, once per letter</h3><p>For every letter of a word, print the whole word. The word “hello” is printed five times.</p>
${SOL('Solution',O(R`word = input("Enter a word: ")
for letter in word:
    print(word)`,['hello']))}
<h3 class="ex-h">2. A cybersecurity test for each day</h3><p>Pair each day with a random risk level and a random test.</p>
${SOL('Solution',C(R`import random
days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"]
risk_levels = ["Red (Critical Risk)", "Orange (High Risk)", "Yellow (Medium Risk)",
               "Green (Low Risk)", "Blue (Informational)", "Purple (Imminent Threat)",
               "Gray (Unknown Risk)"]
tests = ["Penetration Testing", "Phishing Simulation", "Firewall Audit",
         "Vulnerability Scan", "Incident Response Drill", "DDoS Resilience Test",
         "Data Leak Assessment"]
for day in days:
    print(day, "-", random.choice(risk_levels), "-", random.choice(tests))`))}
<h3 class="ex-h">3. From for to while</h3><p>Rewrite the loop on tech_companies with a while-loop.</p>
${SOL('Solution',O(R`tech_companies = ["Google", "Microsoft", "Apple", "Amazon", "Meta"]
i = 0
while i < len(tech_companies):
    print(tech_companies[i])
    i = i + 1`,[],'<p>You now need an index, a condition with len() and an update.</p>'))}
<h3 class="ex-h">Enrichment · A polygon with the turtle</h3><p>Move forward, turn by 360 ÷ n, n times.</p>
${SOL('Solution (Google Colab only)',C(R`def polygon(n, length):
    angle = 360 / n
    for i in range(n):
        sam.forward(length)
        sam.left(angle)

polygon(7, 70)
polygon(60, 5)     # many very short sides: almost a circle`)+'<p>This is the homework of <a href="#algo-1">Unit 1</a>, at last in Python. The turtle library is not available in the Python lab of this page.</p>')}`)],
flashcards:[
K('For','When do you use a for-loop?','When you <b>know</b> the number of turns, or go through a sequence.'),
K('For','Do you need to update the variable of a for-loop?','<b>No</b>, it is automatic.'),
K('range','range(5)?','0, 1, 2, 3, 4'),
K('range','range(2, 6)?','2, 3, 4, 5'),
K('range','range(1, 10, 3)?','1, 4, 7'),
K('range','Is the end of range() included?','<b>No</b>, it is excluded.'),
K('range','How many turns with range(n)?','<b>n</b>'),
K('Nested','How many times does the inner block run: 4 outer turns, 3 inner turns?','4 × 3 = <b>12</b>'),
K('Method','Where do you write total = 0?','<b>Before</b> the loop.'),
K('Method','How do you calculate an average with a loop?','Add up in a total, count in a counter, then divide.'),
K('Compare','Which loop can be infinite?','The <b>while</b>-loop.'),
K('Keywords','break before print: is the item displayed?','<b>No</b>.')],
S:[
{name:'Part 1',desc:'for and range',q:[
P('What is printed?',R`for x in range(4):
    print(x)`,['0 1 2 3','1 2 3 4','0 1 2 3 4','4'],0),
P('What is printed?',R`for x in range(3, 6):
    print(x)`,['3 4 5 6','3 4 5','4 5 6','3 6'],1),
P('What is printed?',R`for x in range(1, 10, 4):
    print(x)`,['1 5 9','1 4 7','1 5','4 8'],0),
P('What is printed?',R`for c in "abc":
    print(c + c)`,['abcabc','aa bb cc','a b c','aabbcc'],1),
Q('A for-loop is the best choice when:',['the number of turns is known','the user may never want to stop','no sequence exists','the condition is random'],0),
Q('How many turns does range(7) give?',['6','7','8','0'],1)]},
{name:'Part 2',desc:'Keywords, totals, nested loops',q:[
P('What is printed?',R`for x in [1, 2, 3, 4]:
    if x == 3:
        break
    print(x)`,['1 2','1 2 3','1 2 4','3'],0),
P('What is printed?',R`for x in [1, 2, 3, 4]:
    if x == 3:
        continue
    print(x)`,['1 2','1 2 4','1 2 3 4','3'],1),
P('What is printed?',R`total = 0
for n in [5, 10, 15]:
    total = total + n
print(total)`,['15','30','5 15 30','0'],1),
P('What is printed?',R`for n in [5, 10, 15]:
    total = 0
    total = total + n
print(total)`,['0','15','30','5'],1,'The total goes back to 0 at each turn.'),
P('What is printed?',R`n = 0
for a in range(3):
    for b in range(4):
        n = n + 1
print(n)`,['7','12','3','4'],1),
P('What is printed?',R`for x in range(2):
    print(x)
else:
    print("end")`,['0 1','0 1 end','1 2 end','end'],1)]},
{name:'Final MCQ',desc:'The whole unit',q:[
P('What is printed?',R`for x in range(5, 0, -2):
    print(x)`,['5 3 1','5 3','5 4 3 2 1','4 2 0'],0),
P('What is printed?',R`count = 0
for letter in "banana":
    if letter == "a":
        count = count + 1
print(count)`,['1','2','3','6'],2),
P('What is printed?',R`for a in ["x", "y"]:
    for b in [1, 2]:
        print(a, b)`,['x 1 y 2','x 1 x 2 y 1 y 2','x 1 y 1 x 2 y 2','x y 1 2'],1),
P('What is printed?',R`biggest = 0
for n in [3, 9, 4]:
    if n > biggest:
        biggest = n
print(biggest)`,['3','4','9','16'],2),
Q('Which range gives 10, 20, 30?',['range(10, 30, 10)','range(10, 31, 10)','range(30, 10)','range(10, 20, 30)'],1),
P('What is printed?',R`names = ["Eva", "Tom", "Zoe"]
for i in range(len(names)):
    print(i, names[i])`,['0 Eva 1 Tom 2 Zoe','1 Eva 2 Tom 3 Zoe','Eva Tom Zoe','0 1 2'],0),
Q('In a nested loop, the inner loop runs:',['once in total','completely, at each outer turn','once, before the outer loop starts','only at the end'],1),
P('What is printed?',R`x = 0
for i in range(3):
    x = x + i
print(x)`,['3','6','0','2'],0,'0 + 1 + 2.')]}]
}));

/* ================= Unit 8 ================= */
ALGO.MK('algo-8','Unit 8','Functions (I)',()=>({id:'al8',
sections:[
{id:'why',title:'Why write your own functions?',html:`
<div class="def">A <b>function</b> is a named, <mark class="k">reusable</mark> group of statements.</div>
<ul><li>It groups statements under <b>one name</b>.</li><li>No more repeated code: you <b>call</b> the function instead.</li><li>It can be <b>reused</b>.</li><li>Small functions make <b>debugging</b> easier.</li></ul>
<h3>Define, then call</h3>
${O(R`def greetings(name, department):
    print("Welcome " + name)
    print("You are part of the " + department)

greetings("Ana", "Finance team")
greetings("Tom", "IT team")`)}
${T(['Part','Role'],[['<code>def</code>','starts the definition'],['<mark class="k">Header</mark>','first line: name, parameters, <b>colon</b>'],['<mark class="k">Body</mark>','the indented lines'],['Call','<code>greetings("Ana", "Finance team")</code>: the body runs']])}
<p>The rules for names are the same as for variables.</p>`},
{id:'par',title:'Passing data: parameters',html:`
<p>The <mark class="k">parameters</mark> are the variables in the header. When you call the function, they receive the <mark class="k">arguments</mark>, <b>in the same order</b>.</p>
${O(R`def subtract(a, b):
    print(a - b)

subtract(10, 12)
subtract(12, 10)`)}
<div class="box plus"><b class="t">Parameter or argument?</b>The course uses the two words for the same thing. Strictly, <code>a</code> and <code>b</code> are parameters (in the definition), 10 and 12 are arguments (in the call).</div>
<div class="box piege"><b class="t">Wrong number of arguments</b><code>subtract(10)</code> gives a TypeError: an argument is missing.</div>`},
{id:'ret',title:'Returning data',html:`
<p><code>return</code> sends a result back to the main program <b>and ends the function</b>. Store the result in a variable to use it.</p>
${O(R`def area_of_a_circle(radius):
    pi = 3.14
    area = pi * (radius ** 2)
    return area

the_area = area_of_a_circle(10)
print("The area of the circle is", the_area)`)}
${T(['Fruitful function','Void function'],[['has a <code>return</code>','has no <code>return</code>'],['gives a value to the program','does something, for example prints'],['<code>area_of_a_circle()</code>','<code>greetings()</code>'],['','its value is <code>None</code>']])}
<div class="box piege"><b class="t">print is not return</b>print shows a value on the screen. return gives it to the program. A value that is only printed cannot be used in a calculation.</div>`},
{id:'scope',title:'Local and global variables',html:`
${T(['<mark class="k">Local</mark>','<mark class="k">Global</mark>'],[['created <b>inside</b> a function','created in the <b>main program</b>'],['exists only in that function','can be read everywhere'],['parameters are local','<code>the_area</code> above']])}
${O(R`def double(n):
    result = n * 2
    return result

print(double(4))
print(result)`)}
<p><code>result</code> is local, so the main program does not know it: <b>NameError</b>.</p>`},
{id:'flow',title:'The flow of execution',html:`
<ol><li>Python reads from top to bottom.</li><li>At <code>def</code>, it <b>remembers</b> the function but does not run it.</li><li>At the <b>call</b>, it makes a detour: it jumps to the function, runs the body, and <b>comes back</b> to where it was.</li></ol>
${O(R`def hello():
    print("2")

print("1")
hello()
print("3")`)}
<div class="box piege"><b class="t">Define before calling</b>If the call is written above the <code>def</code>, you get a NameError. And if you never call a function, it never does anything.</div>`}],
diagrams:`
<div class="dg"><h3>A detour in the code</h3><p class="hint">The data goes in, the result comes out.</p><div class="ipo"><div class="node"><b>Main program</b><small>area_of_a_circle(10)</small></div><div class="arrow">→</div><div class="node acc"><b>Function</b><small>radius = 10 · area = 314.0</small></div><div class="arrow">→</div><div class="node dark"><b>return</b><small>the_area = 314.0</small></div></div></div>
<div class="dg"><h3>Fruitful or void?</h3><p class="hint">Look for return.</p><div class="bz-grid"><div class="bz-card"><span class="en">return</span><b>Fruitful</b>gives a value: x = f(3)</div><div class="bz-card"><span class="en">no return</span><b>Void</b>acts: f(3)</div></div></div>`,
extraTabs:[PY.LAB([['Circle',R`def area_of_a_circle(radius):
    pi = 3.14
    area = pi * (radius ** 2)
    return area

def print_the_area(area):
    print("The area of the circle is", area)

the_area = area_of_a_circle(10)
print_the_area(the_area)`],['Flow of execution',R`def hello():
    print("2")

print("1")
hello()
print("3")`],['Local or global',R`x = 5
def change():
    x = 100
    print("inside:", x)

change()
print("outside:", x)`],['Rock, paper, scissors',R`import random

def user_hand():
    return input("rock, paper or scissors? ")

def computer_hand():
    return random.choice(["rock", "paper", "scissors"])

def determine_winner(computer, user):
    print("You:", user, "- Computer:", computer)
    if user == computer:
        print("It is a tie")
    elif user + computer in ["rockscissors", "paperrock", "scissorspaper"]:
        print("You win")
    else:
        print("The computer wins")

determine_winner(computer_hand(), user_hand())`,'rock'],['Missing return',R`def double(n):
    result = n * 2

x = double(4)
print(x)`]]),
TRI([{title:'Fruitful or void?',cats:['Fruitful','Void'],items:[{t:'def f(a): return a + 1',c:0},{t:'def f(a): print(a + 1)',c:1},{t:'Its result can be stored in a variable',c:0},{t:'Its value is None',c:1},{t:'Calculates and returns a price',c:0},{t:'Displays a menu',c:1}]},
{title:'Local or global?',cats:['Local','Global'],items:[{t:'A parameter',c:0},{t:'A variable created in the main program',c:1},{t:'A variable created in a function',c:0},{t:'Disappears when the function ends',c:0},{t:'Can be read everywhere',c:1}]}],'Sorting & matching'),
APPTAB('Exercises of the notebooks of Unit 8, with suggested solutions.',`
<h3 class="ex-h">Complete the function Subtract</h3>${X(R`def Subtract():
  output_of_subtract_function = a - b`)}
${SOL('Solution',O(R`def Subtract(a, b):
    output_of_subtract_function = a - b
    return output_of_subtract_function

subtract1 = Subtract(10, 12)
print("10 - 12 =", subtract1)
value_a = 12
value_b = 10
subtract3 = Subtract(value_a, value_b)
print(value_a, "-", value_b, "=", subtract3)`))}
<h3 class="ex-h">The circle that prints nothing</h3><p>The program defines area_of_a_circle() and print_the_area(), but nothing is displayed. Why?</p>
${SOL('Solution','The function <code>print_the_area</code> is defined but never <b>called</b>. Add as the last line:'+C('print_the_area(the_area)'))}
<h3 class="ex-h">The largest number, with functions</h3><p>user_input() asks for three numbers until they are all valid and returns three integers; largest_number() displays the largest.</p>
${SOL('Solution',O(R`def user_input():
    a = input("First number: ")
    b = input("Second number: ")
    c = input("Third number: ")
    while not (a.isdigit() and b.isdigit() and c.isdigit()):
        print("Please enter numbers only")
        a = input("First number: ")
        b = input("Second number: ")
        c = input("Third number: ")
    return int(a), int(b), int(c)

def largest_number(n1, n2, n3):
    if n1 == n2 and n2 == n3:
        print("The numbers are the same")
    else:
        print("The number", max(n1, n2, n3), "is the largest")

n1, n2, n3 = user_input()
largest_number(n1, n2, n3)`,['4','x','9','4','31','9'],'<p>A function can return several values, separated by commas.</p>'))}
<h3 class="ex-h">BMI calculator with functions</h3>
${SOL('Solution',C(R`def user_input():
    height = input("Height in cm: ")
    weight = input("Weight in kg: ")
    while not (height.isdigit() and weight.isdigit() and int(height) > 0):
        print("Please enter valid information")
        height = input("Height in cm: ")
        weight = input("Weight in kg: ")
    check_bmi(int(height), int(weight))

def check_bmi(height, weight):
    bmi = weight / (height / 100) ** 2
    if bmi <= 16:
        print("severely underweight")
    elif bmi <= 18.5:
        print("underweight")
    elif bmi <= 25:
        print("healthy")
    elif bmi <= 30:
        print("overweight")
    else:
        print("severely overweight")

user_input()`)+'<p>Same categories as in Unit 5. user_input() can call check_bmi(), which is defined below it, because the call happens later, when everything is already defined.</p>')}
<h3 class="ex-h">Rock, paper, scissors</h3>
${SOL('Solution',C(R`import random
options = ["rock", "paper", "scissors"]

def user_hand():
    return input("rock, paper or scissors? ")

def computer_hand():
    return random.choice(options)

def determine_winner(computer, user):
    print("You:", user, "- Computer:", computer)
    if user == computer:
        print("It is a tie")
    elif (user == "rock" and computer == "scissors") or \
         (user == "paper" and computer == "rock") or \
         (user == "scissors" and computer == "paper"):
        print("You win")
    else:
        print("The computer wins")
    return input("Play again? (y/n) ")

def execute_game():
    again = "y"
    while again == "y":
        user = user_hand()
        if user in options:
            again = determine_winner(computer_hand(), user)
        else:
            print("Not valid, start again")

execute_game()`)+'<p>The backslash at the end of a line continues it on the next one.</p>')}`)],
flashcards:[
K('Functions','What is a function?','A named, <b>reusable</b> group of statements.'),
K('Functions','Keyword to define a function?','<code>def</code>'),
K('Functions','Header and body?','Header: the def line, with a colon. Body: the <b>indented</b> lines.'),
K('Functions','Give two advantages of functions.','Less repetition, reuse, easier debugging.'),
K('Data','Parameter or argument?','Parameter: in the <b>definition</b>. Argument: in the <b>call</b>.'),
K('Data','What does return do?','Sends a value back <b>and ends</b> the function.'),
K('Data','print or return?','print displays; return <b>gives</b> the value to the program.'),
K('Data','Fruitful function?','A function that <b>returns</b> a value.'),
K('Data','Void function?','A function <b>without return</b>; its value is None.'),
K('Scope','Local variable?','Created in a function, it exists only there.'),
K('Scope','Global variable?','Created in the main program, readable everywhere.'),
K('Flow','When does the body of a function run?','When the function is <b>called</b>.'),
K('Flow','Where must the definition be?','<b>Before</b> the call.')],
S:[
{name:'Part 1',desc:'Defining and calling',q:[
P('What is printed?',R`def f(a, b):
    print(a - b)
f(2, 7)`,['5','-5','2 7','-9'],1),
P('What is printed?',R`def hello():
    print("Hi")
print("Bye")`,['Hi Bye','Bye','Hi','Bye Hi'],1,'hello() is never called.'),
P('What is printed?',R`def f():
    print("B")
print("A")
f()
print("C")`,['B A C','A B C','A C B','A C'],1),
Q('Which header is correct?',['def area(radius):','function area(radius):','def area(radius)','def area radius:'],0),
Q('The indented lines of a function are its:',['header','body','call','argument'],1),
Q('def f(a, b): … What does f(3) give?',['3 and None','a TypeError','None','0'],1,'One argument is missing.')]},
{name:'Part 2',desc:'return and scope',q:[
P('What is printed?',R`def double(n):
    return n * 2
print(double(3) + 1)`,['6','7','8','31'],1),
P('What is printed?',R`def double(n):
    n * 2
print(double(3))`,['6','3','None','0'],2,'There is no return.'),
P('What is printed?',R`x = 1
def f():
    x = 9
f()
print(x)`,['1','9','None','10'],0,'The x of the function is local.'),
P('What is printed?',R`def f(n):
    return n + 1
    print("end")
print(f(4))`,['4','5','5 end','end 5'],1,'return ends the function.'),
Q('A function without return is called:',['fruitful','void','global','nested'],1),
Q('A variable created inside a function is:',['global','local','constant','reserved'],1)]},
{name:'Final MCQ',desc:'The whole unit',q:[
P('What is printed?',R`def add(a, b):
    return a + b
x = add(2, 3)
y = add(x, 10)
print(y)`,['5','15','23','13'],1),
P('What is printed?',R`def test(n):
    if n > 10:
        return "big"
    return "small"
print(test(10))`,['big','small','big small','None'],1),
P('What is printed?',R`def total(prices):
    t = 0
    for p in prices:
        t = t + p
    return t
print(total([4, 6, 5]))`,['5','4','15','0'],2),
P('What happens?',R`def f():
    secret = 5
f()
print(secret)`,['5','None','NameError','SyntaxError'],2,'secret is local.'),
Q('Calling a function before its definition gives:',['None','a NameError','a warning','the right result'],1),
P('What is printed?',R`def swap(a, b):
    return b, a
x, y = swap(1, 2)
print(x, y)`,['1 2','2 1','(2, 1)','2 2'],1),
Q('Why use functions?',['To make the code longer','To reuse code','To avoid variables','To hide the errors'],1),
P('What is printed?',R`def f(x):
    x = x + 1
    return x
a = 5
f(a)
print(a)`,['5','6','None','7'],0,'The result of f(a) is not stored.')]}]
}));

/* ================= Unit 9 ================= */
ALGO.MK('algo-9','Unit 9','Functions (II)',()=>({id:'al9',
sections:[
{id:'plan',title:'From a big problem to small functions',html:`
<p>This unit has no new theory: it applies functions to bigger programs. The method is the <mark class="k">decomposition</mark> of Unit 1.</p>
<ol><li>List the tasks of the program.</li><li>Write <b>one function per task</b>: what goes in, what comes out?</li><li>Test each function alone.</li><li>Write a main program that calls them.</li></ol>
<div class="box retenir"><b class="t">Good habit</b>A calculating function <b>returns</b> its result. The main program takes care of input() and print(). The function can then be reused anywhere.</div>`},
{id:'conv',title:'Example 1: a value converter',html:`
${O(R`def celsius_to_fahrenheit(c):
    return c * 9 / 5 + 32

def fahrenheit_to_celsius(f):
    return (f - 32) * 5 / 9

choice = input("1: C to F, 2: F to C? ")
while choice not in ["1", "2"]:
    choice = input("Please type 1 or 2: ")
temperature = float(input("Temperature: "))
if choice == "1":
    print(celsius_to_fahrenheit(temperature))
else:
    print(fahrenheit_to_celsius(temperature))`,['3','1','20'])}`},
{id:'pw',title:'Example 2: a password generator',html:`
<p>Each character has a number in the <mark class="k">ASCII</mark> table. <code>chr(65)</code> gives "A"; <code>ord("A")</code> gives 65.</p>
${T(['Characters','ASCII numbers','Code'],[['A to Z','65 to 90','<code>chr(random.randint(65, 90))</code>'],['a to z','97 to 122','<code>chr(random.randint(97, 122))</code>'],['0 to 9','48 to 57','<code>str(random.randint(0, 9))</code>']])}
<p>The digit must be converted with <code>str()</code>: only strings can be joined with +.</p>
<h3>Shuffling a string</h3>
<p>A string is immutable, so go through a list:</p>
${C(R`import random
my_string = "Ab368%"
list_string = list(my_string)            # 1. string → list
random.shuffle(list_string)              # 2. shuffle the list
shuffled_string = "".join(list_string)   # 3. list → string
print(shuffled_string)`)}
<div class="box piege"><b class="t">random.shuffle() returns None</b>It changes the list itself. <code>x = random.shuffle(my_list)</code> puts None in x.</div>
<div class="box plus"><b class="t">Complement</b>The random library is fine for this exercise. For real passwords, Python has a safer library, <code>secrets</code>.</div>`},
{id:'str',title:'Useful string methods',html:`
${T(['Method','Result'],[['<code>"Abc".lower()</code>','"abc"'],['<code>"Abc".upper()</code>','"ABC"'],['<code>"12".isdigit()</code>','True'],['<code>"a b c".split()</code>','["a", "b", "c"]'],['<code>"-".join(["a", "b"])</code>','"a-b"']])}
<p><code>answer.lower() == "y"</code> accepts both Y and y.</p>`}],
diagrams:`
<div class="dg"><h3>The password generator</h3><p class="hint">Two functions, one main program.</p><ol class="steps"><li><b>generate()</b><small>2 capitals, 2 small letters, 2 symbols, 2 digits</small></li><li><b>shuffle()</b><small>string → list → shuffle → string</small></li><li><b>print()</b><small>show the password</small></li><li><b>open(…, "a")</b><small>add it to the file</small></li></ol></div>
<div class="dg"><h3>One function, one task</h3><p class="hint">Input and output stay in the main program.</p><div class="ipo"><div class="node"><b>Main</b><small>input()</small></div><div class="arrow">→</div><div class="node acc"><b>Function</b><small>calculates and returns</small></div><div class="arrow">→</div><div class="node"><b>Main</b><small>print()</small></div></div></div>`,
extraTabs:[PY.LAB([['Password generator',R`import random

def generate():
    symbols = ["!", "?", "#", "$", "%"]
    text = ""
    for i in range(2):
        text = text + chr(random.randint(65, 90))
        text = text + chr(random.randint(97, 122))
        text = text + random.choice(symbols)
        text = text + str(random.randint(0, 9))
    return text

def shuffle_string(text):
    letters = list(text)
    random.shuffle(letters)
    return "".join(letters)

password = shuffle_string(generate())
print(password)
f = open("passwords.txt", "a")
f.write(password + "\n")
f.close()`],['Temperature converter',R`def celsius_to_fahrenheit(c):
    return c * 9 / 5 + 32

for t in [0, 20, 100]:
    print(t, "->", celsius_to_fahrenheit(t))`],['Guess the number',R`number = 7
number_of_guesses = 0
guess = 0
while number_of_guesses < 5 and guess != number:
    guess = int(input("Your guess: "))
    number_of_guesses += 1
    if guess < number:
        print("Too low")
    elif guess > number:
        print("Too high")
if guess == number:
    print("Congratulations! Tries:", number_of_guesses)
else:
    print("Sorry, the number was", number)`,'2\n9\n7']]),
TRI([{title:'What does it return?',cats:['A string','A number','A list','None'],items:[{t:'chr(65)',c:0},{t:'ord("A")',c:1},{t:'list("abc")',c:2},{t:'random.shuffle(x)',c:3},{t:'"".join(["a", "b"])',c:0},{t:'"a b".split()',c:2},{t:'len("abc")',c:1}]}],'Sorting & matching'),
APPTAB('Exercises of the notebooks of Unit 9, with suggested solutions.',`
<h3 class="ex-h">Value converter</h3><p>One function per conversion: temperature, currency, length. Ask which one, check the input, display the result.</p>
${SOL('Solution',O(R`def celsius_to_fahrenheit(c):
    return c * 9 / 5 + 32

def fahrenheit_to_celsius(f):
    return (f - 32) * 5 / 9

def euros_to_pounds(euros, rate):
    return euros * rate

def pounds_to_euros(pounds, rate):
    return pounds / rate

def cm_to_feet_and_inches(cm):
    inches = cm / 2.54
    feet = int(inches // 12)
    return feet, round(inches % 12, 1)

def ask_number(question):
    answer = input(question)
    while not answer.isdigit():
        answer = input("Not valid. " + question)
    return int(answer)

print("1 C to F, 2 F to C, 3 EUR to GBP, 4 GBP to EUR, 5 cm to feet")
choice = input("Your choice: ")
while choice not in ["1", "2", "3", "4", "5"]:
    choice = input("Type a number from 1 to 5: ")
value = ask_number("Value: ")
if choice == "1":
    print(celsius_to_fahrenheit(value), "F")
elif choice == "2":
    print(fahrenheit_to_celsius(value), "C")
elif choice == "3":
    print(euros_to_pounds(value, 0.85), "GBP")
elif choice == "4":
    print(pounds_to_euros(value, 0.85), "EUR")
else:
    feet, inches = cm_to_feet_and_inches(value)
    print(feet, "feet and", inches, "inches")`,['5','abc','180'],'<p>The rate 0.85 is an invented example: exchange rates change every day.</p>'))}
<h3 class="ex-h">Password generator</h3><p>Two capitals, two small letters, two symbols, two digits, shuffled, then added to a text file without erasing the previous ones.</p>
${SOL('Solution',C(R`import random

def generate_string():
    symbols = ["!", "?", "#", "$", "%", "&"]
    password = ""
    for i in range(2):
        password = password + chr(random.randint(65, 90))    # A to Z
        password = password + chr(random.randint(97, 122))   # a to z
        password = password + random.choice(symbols)
        password = password + str(random.randint(0, 9))
    return password

def shuffle_string(text):
    list_string = list(text)
    random.shuffle(list_string)
    return "".join(list_string)

password = shuffle_string(generate_string())
print(password)
f = open("passwords.txt", "a")
f.write(password + "\n")
f.close()`)+'<p>Mode <code>"a"</code> keeps the old passwords; <code>\\n</code> puts each one on its own line.</p>')}`)],
flashcards:[
K('Method','How do you build a big program?','One <b>function per task</b>, tested alone, then a main program.'),
K('ASCII','chr(65)?','"A"'),
K('ASCII','ord("A")?','65'),
K('ASCII','ASCII numbers of A to Z and a to z?','65 to 90 · 97 to 122'),
K('Strings','Why str(random.randint(0, 9))?','To <b>join</b> the digit to a string with +.'),
K('Strings','How do you shuffle a string?','<code>list()</code>, <code>random.shuffle()</code>, <code>"".join()</code>'),
K('Strings','What does random.shuffle(x) return?','<b>None</b>: it changes x itself.'),
K('Strings','Why answer.lower() == "y"?','To accept Y and y.'),
K('Strings','"a-b-c".split("-")?','["a", "b", "c"]'),
K('Files','Which mode keeps the previous passwords?','<code>"a"</code>')],
S:[
{name:'Part 1',desc:'Strings and ASCII',q:[
P('What is printed?',R`print(chr(66))`,['A','B','66','b'],1),
P('What is printed?',R`print("".join(["a", "b", "c"]))`,['a b c','abc',"['a', 'b', 'c']",'a,b,c'],1),
P('What is printed?',R`print("Yes".lower() == "yes")`,['True','False','yes','Yes'],0),
P('What is printed?',R`x = list("dog")
print(x[1])`,['d','o','g','dog'],1),
Q('Why can random.shuffle() not be used directly on a string?',['It is too long','A string is immutable','It has no letters','It needs numbers'],1),
P('What is printed?',R`print("a b c".split())`,["['a', 'b', 'c']",'abc','a b c',"['a b c', 'a b c']"],0)]},
{name:'Part 2',desc:'Programs with functions',q:[
P('What is printed?',R`def to_f(c):
    return c * 9 / 5 + 32
print(to_f(100))`,['212.0','212','180.0','132.0'],0),
P('What is printed?',R`def f(text):
    return text + "!"
print(f(f("Hi")))`,['Hi!','Hi!!','HiHi!','f(Hi)'],1),
Q('One function should ideally do:',['one task','every task','no task','ten tasks'],0),
P('What is printed?',R`def ask(answer):
    if answer in ["1", "2"]:
        return "ok"
    return "again"
print(ask("3"))`,['ok','again','3','None'],1),
Q('To add a password to a file without losing the others, open it with:',["'w'","'a'","'r'","'x'"],1),
P('What is printed?',R`n = 7
print("Number " + str(n))`,['Number 7','Number n','Number7','TypeError'],0)]},
{name:'Final MCQ',desc:'The whole unit',q:[
P('What is printed?',R`text = ""
for i in range(3):
    text = text + str(i)
print(text)`,['3','012','0 1 2','123'],1),
P('What is printed?',R`def count_a(word):
    n = 0
    for letter in word.lower():
        if letter == "a":
            n = n + 1
    return n
print(count_a("Anna"))`,['1','2','4','0'],1),
Q('chr(random.randint(97, 122)) gives:',['a digit','a small letter','a capital letter','a symbol'],1),
P('What is printed?',R`def km_to_miles(km):
    return km * 0.5
def show(value):
    print("Result:", value)
show(km_to_miles(10))`,['Result: 5.0','Result: 10','5.0','Result: 5'],0),
Q('x = random.shuffle(my_list). What is in x?',['The shuffled list','None','The first item','A number'],1),
P('What is printed?',R`parts = "12:45".split(":")
print(int(parts[0]) + int(parts[1]))`,['1245','57','12:45','12 45'],1),
Q('Where should input() ideally be?',['In every function','In the main program','In the file','In a comment'],1),
P('What is printed?',R`def is_even(n):
    return n % 2 == 0
print(is_even(7), is_even(8))`,['False True','True False','1 0','7 8'],0)]}]
}));
}
{
const {Q,K,T,C,O,X,P,FL}=ALGO,R=String.raw;
const BUG1=R`seasons = [summer, winter, spring, autumn]
selected_season = random.selection()
print("Seasons: ", weather)
guess = str(insert("Guess which season was selected: "))
if guess = season:
    print("You have chosen the correct season!")
else
    print "You are wrong, the choice was:", selected_season`,
FIX1=R`import random
seasons = ["summer", "winter", "spring", "autumn"]
selected_season = random.choice(seasons)
print("Seasons: ", seasons)
guess = str(input("Guess which season was selected: "))
if guess == selected_season:
    print("You have chosen the correct season!")
else:
    print("You are wrong, the choice was:", selected_season)`,
BUG2=R`match_results = (3, 1, 3, 3, 0, 1, 3, 3, 3, 1, 3, 0)
total_points = 0
qualification_threshold = 30
while points in list_results:
    total_points = total_points + match_points
    print("Points earned in this match: ", points)
    elif total_points != qualification_threshold:
        print("Congratulations! Your team qualified for the championship!")
        stop  # Stop checking further matches once qualified
("Total Points Earned:", qualification_threshold)`,
FIX2=R`match_results = [3, 1, 3, 3, 0, 1, 3, 3, 3, 1, 3, 0]
total_points = 0
qualification_threshold = 50
for points in match_results:
    total_points = total_points + points
    if total_points >= qualification_threshold:
        print("Congratulations! Your team qualified for the championship!")
        break
print("Total Points Earned:", total_points)`,
TAX=R`monthly_salary = float(input("Enter your monthly salary in EUR: "))
annual_salary = monthly_salary * 12
if monthly_salary < 2000:
    tax_rate = 0.10
elif monthly_salary <= 4000:
    tax_rate = 0.12
else:
    tax_rate = 0.14
tax_amount = annual_salary * tax_rate
print("Total Tax to Pay: €", tax_amount)`,
SHIP=R`order_amount = float(input("Enter the order amount in EUR: "))
if order_amount < 50:
    shipping_fee = 5
elif order_amount < 75:
    shipping_fee = 3
else:
    shipping_fee = 0
total_cost = order_amount + shipping_fee
print("Total Cost: €", total_cost)`,
RAT=R`ratings = [4, 5, 3, 6, 2, 3, 1, 6, 3, 5, 6, 4, 4, 1, 2, 5]
total_rating = 0
valid_ratings = 0
for rating in ratings:
    if rating == 3:
        continue
    total_rating = total_rating + rating
    valid_ratings = valid_ratings + 1
average_rating = total_rating / valid_ratings
print("Average Customer Rating: ", average_rating)`;
ALGO.MK('algo-10','Units 10 & 11','Practice sessions and exam toolkit',()=>({id:'al10',
sections:[
{id:'ex',title:'The exams',html:`
${T(['','Mid-term','Final'],[['Weight','<mark class="k">30%</mark> (6 points out of 20)','<mark class="k">70%</mark> (14 points out of 20)'],['When','after Session 6','after Session 11'],['Format','<b>on paper</b>','<b>on paper</b>']])}
<p>The slides of Sessions 10 and 11 train you for <b>five kinds of questions</b>:</p>
<ol><li>write the steps in words and draw a <b>flowchart</b>;</li><li>write a <b>complete program</b> from instructions;</li><li>say what a program <b>prints</b> (MCQ);</li><li>find and fix <b>10 mistakes</b> in a program;</li><li>write a <b>function</b> and call it.</li></ol>
<div class="box plus"><b class="t">To confirm in class</b>MyCourses does not say which units the mid-term covers. From the calendar, it comes after Units 1 to 6. The file “Akindi Instructions” suggests that MCQ answers are filled in on a sheet that is read automatically: read it before the exam.</div>`},
{id:'m1',title:'Method 1: write a program on paper',html:`
<ol><li>Underline the <b>inputs</b>, the <b>rules</b> and the <b>output</b>.</li><li>Choose the type of each input: <code>int()</code>, <code>float()</code> or text.</li><li>Several cases? <b>if-elif-else</b>. A list to go through? <b>for</b>. Repeat until valid? <b>while</b>.</li><li>Use the <b>exact variable names</b> of the question.</li><li>Check: colons, indentation, quotation marks, brackets, <code>==</code>.</li><li>Test with one simple value <b>and</b> with the limit values (50, 75…).</li></ol>
${O(SHIP,['50'])}
<p>50 is not below 50: the fee is €3.</p>`},
{id:'m2',title:'Method 2: predict the output',html:`
<p>Make a table with one column per variable and one row per turn. Ask three questions:</p>
<ol><li>Is print <b>before or after</b> the update?</li><li>Is print <b>inside or outside</b> the loop? Look at the indentation.</li><li>Is the last value <b>included</b>? <code>&lt;</code> or <code>&lt;=</code>, end of range()?</li></ol>
${T(['Program (Session 11)','Output'],[[C(R`i = 0
while i < 10:
  i = i + 1
  print(i)`),'1 to 10'],[C(R`i = 1
while i <= 3:
  i = i + 1
print(i)`),'4'],[C(R`i = 1
while i < 5:
  print(i)
  i = i + 1`),'1 to 4'],[C(R`i = 10
while i > 1:
  i = i - 1
  print(i)`),'9 down to 1']])}`},
{id:'m3',title:'Method 3: find the 10 mistakes',html:`
<p>Read line by line with this checklist:</p>
${T(['Check','Typical mistake'],[['Imports','<code>import random</code> missing'],['Quotation marks','<code>[summer, winter]</code> instead of <code>["summer", "winter"]</code>'],['Names','a variable that was never created, or spelled differently'],['Functions','<code>insert()</code> instead of <code>input()</code>, <code>selection</code> instead of <code>choice</code>'],['Arguments','empty brackets: <code>random.choice()</code>'],['<code>=</code> or <code>==</code>','<code>if guess = season</code>'],['Colon','after if, elif, else, for, while, def'],['Brackets','<code>print "…"</code>, or print forgotten'],['Kind of loop','<code>while x in list</code> instead of <code>for</code>'],['<code>elif</code> without <code>if</code>','an elif must follow an if'],['Meaning','wrong number, wrong operator, wrong variable printed'],['Keywords','<code>stop</code> instead of <code>break</code>']])}
<div class="box retenir"><b class="t">Do not forget the meaning</b>Some of the 10 mistakes are not syntax errors. Compare the program with the text: the threshold, the comparison sign, the variable displayed at the end.</div>`},
{id:'m4',title:'Python on one page',html:`
${C(R`import random                       # library
name = input("Name? ")              # input: always a string
age = int(input("Age? "))           # conversion
names = ["Eva", "Tom"]              # list: names[0], append, remove, pop
if age < 18 and name != "":         # selection
    print("young")
elif age == 18 or age == 19:
    print("almost")
else:
    print("adult")
for n in names:                     # known number of turns
    print(n)
i = 0
while i < 3:                        # unknown number of turns
    i = i + 1
def add(a, b):                      # function
    return a + b
total = add(2, 3)                   # call
f = open("file.txt", "a")           # w erases, a adds, r reads
f.write(str(total) + "\n")
f.close()`)}`}],
diagrams:`
<div class="dg"><h3>Which structure do I need?</h3><p class="hint">Look for the key words in the question.</p><div class="bz-grid"><div class="bz-card"><span class="en">“if… otherwise…”</span><b>if – elif – else</b></div><div class="bz-card"><span class="en">“for each…”</span><b>for</b></div><div class="bz-card"><span class="en">“as long as…”, “until…”</span><b>while</b></div><div class="bz-card"><span class="en">“takes… and returns…”</span><b>def … return</b></div><div class="bz-card"><span class="en">“ignore…”, “skip…”</span><b>continue</b></div><div class="bz-card"><span class="en">“add to the file”</span><b>open(…, "a")</b></div></div></div>
<div class="dg"><h3>Yearly tax</h3><p class="hint">Practice Session II, exercise 1.</p>${ALGO.TAX()}</div>`,
extraTabs:[PY.LAB([['Shipping fee',SHIP,'50'],['Yearly tax',TAX,'4000'],['Customer ratings',RAT],['Bugs: seasons',BUG1,'summer'],['Bugs: championship',BUG2],['Blank page','# Write your program here\nprint("Hello, World!")\n']],'The exam is on paper: write your answer on paper first, then type it here to check it. For the two “Bugs” programs, correct the mistakes one by one: the page tells you where Python stops next.'),
APPTAB('Exercises of Practice Sessions I and II. The solutions of exercises 1 to 9 come from the slides (some lines are simplified); the others are suggestions.',`
<h3 class="ex-h">1. Shipping fee</h3><p>Below €50: €5. Below €75: €3. Otherwise no fee. Display the total cost. The flowchart is in <a href="#algo-1">Unit 1</a>.</p>${SOL('Solution',O(SHIP,['60']))}
<h3 class="ex-h">2. Customer ratings</h3><p>Ratings go from 1 to 6. Ignore the 3s, add up the others, count them, and print the average.</p>${C(R`ratings = [4, 5, 3, 6, 2, 3, 1, 6, 3, 5, 6, 4, 4, 1, 2, 5]
total_rating = 0
valid_ratings = 0`)}${SOL('Solution',O(RAT,[],'<p>51 points for 13 valid ratings.</p>'))}
<h3 class="ex-h">3. Total price calculator</h3><p>Ask for the quantity (int) and the price (float). The function calculate_total_price multiplies and prints.</p>${SOL('Solution',O(R`quantity = int(input("Quantity: "))
price = float(input("Price: "))
def calculate_total_price(quantity, price):
    total_price = quantity * price
    print(total_price)
calculate_total_price(quantity, price)`,['3','2.5']))}
<h3 class="ex-h">4. Ten mistakes: the seasons</h3>${X(BUG1)}
${SOL('Solution',C(FIX1)+'<ol><li><code>import random</code> is missing.</li><li>The four seasons need quotation marks.</li><li><code>choice</code>, not <code>selection</code>.</li><li>Its argument is missing: <code>seasons</code>.</li><li><code>weather</code> does not exist: print <code>seasons</code>.</li><li><code>input()</code>, not <code>insert()</code>.</li><li><code>==</code>, not <code>=</code>.</li><li>Compare with <code>selected_season</code>, not <code>season</code>.</li><li>Colon missing after <code>else</code>.</li><li>Brackets missing around the text of the last print.</li></ol>')}
<h3 class="ex-h">5. Yearly tax</h3><p>10% below €2,000 a month, 12% from €2,000 to €4,000, 14% above. The tax applies to the annual salary.</p>${SOL('Solution',O(TAX,['4000'],'<p>4,000 belongs to the second case. The slide writes <code>2000 &lt;= monthly_salary &lt;= 4000</code>; after the first test, <code>&lt;= 4000</code> is enough.</p>'))}
<h3 class="ex-h">6. Ten mistakes: the championship</h3><p>A team qualifies once it has <b>50</b> points. The season is only halfway through.</p>${X(BUG2)}
${SOL('Solution',O(FIX2,[],'<ol><li>A list, with square brackets (a tuple would also work, but the text says list).</li><li>The threshold is 50, not 30.</li><li><code>for</code>, not <code>while</code>.</li><li><code>match_results</code>, not <code>list_results</code>.</li><li><code>points</code>, not <code>match_points</code>.</li><li><code>if</code>, not <code>elif</code>.</li><li><code>&gt;=</code>, not <code>!=</code>.</li><li><code>break</code>, not <code>stop</code>.</li><li><code>print</code> is missing on the last line.</li><li>Print <code>total_points</code>, not the threshold.</li></ol><p>With 24 points, the team is not qualified yet, so the congratulations do not appear. The line that prints each match is left out here to shorten the output.</p>'))}
<h3 class="ex-h">7. Address book (notebook, Session 10)</h3><p>Ask for the name, town and postal code. Ask again while the code does not have exactly 5 characters. Add everything to a new line of Details.txt.</p>${SOL('Solution',O(R`name = input("Name: ")
town = input("Town: ")
postal_code = input("Postal code: ")
while len(postal_code) != 5:
    postal_code = input("5 characters, please: ")
f = open("Details.txt", "a")
f.write(name + ", " + town + ", " + postal_code + "\n")
f.close()
f = open("Details.txt", "r")
print(f.read())
f.close()`,['Ana','Lille','590','59000'],'<p>The last three lines only show the content of the file.</p>'))}
<h3 class="ex-h">8. Kilometres to miles (notebook, Session 11)</h3><p>Random number of kilometres from 200 to 500. The function converts and returns the miles (1 km = 0.621371 mile). Overwrite the sentence in a file each time.</p>${SOL('Solution',C(R`import random

def km_to_miles(kilometres):
    miles = kilometres * 0.621371
    return miles

kilometres = random.randint(200, 500)
miles = km_to_miles(kilometres)
f = open("conversion.txt", "w")
f.write(str(kilometres) + " kilometres is equal to " + str(miles) + " miles")
f.close()`)+'<p>Mode <code>"w"</code>, because the sentence must be <b>overwritten</b>. str() is needed to join numbers to text.</p>')}
<h3 class="ex-h">9. Area of a triangle (notebook, Session 11)</h3><p>Random base from 20 to 50, random height from 10 to 30. Area = height × base ÷ 2.</p>${SOL('Solution',C(R`import random

def area_of_a_triangle(b, h):
    return h * b / 2

b = random.randint(20, 50)
h = random.randint(10, 30)
area = area_of_a_triangle(b, h)
print("Base:", b, "Height:", h, "Area:", area)`))}
<h3 class="ex-h">10. Random story generator (notebook, Session 10)</h3><p>Pick one element at random in each list, build a paragraph, print it and add it to a file.</p>${SOL('Solution, with shorter lists of our own',C(R`import random
titles = ["The Lost Key", "A Very Long Monday"]
starters = ["Once upon a time", "Last summer"]
characters = [" there was a baker. ", " there were two cats. "]
places = ["Everything happened in the garden.", "Everything happened on a boat."]

title = random.choice(titles)
story = random.choice(starters) + random.choice(characters) + random.choice(places)
print(title)
print(story)
f = open("stories.txt", "a")
f.write(title + ": " + story + "\n")
f.close()`)+'<p>The notebook has nine lists: the method is the same, with one <code>random.choice()</code> per list.</p>')}
<h3 class="ex-h">11. Word-guessing game (“Hangman Game”, Unit 10)</h3><p>The player guesses a word letter by letter, with 10 turns. It combines a list, random, a function, nested loops, selections and a counter.</p>${SOL('Solution, with a turn counter instead of a drawing',C(R`import random

def guess_the_word():
    words = ["python", "variable", "function"]
    word = random.choice(words)
    guesses = ""
    turns = 10
    while turns > 0:
        shown = ""
        for letter in word:
            if letter in guesses:
                shown = shown + letter
            else:
                shown = shown + "_ "
        if shown == word:
            print("Congratulations, you won!", word)
            break
        print("Guess the word:", shown)
        guess = input("Letter: ").lower()
        if len(guess) != 1 or not guess.isalpha():
            print("Enter a single letter")
            continue
        guesses = guesses + guess
        if guess not in word:
            turns = turns - 1
            print("Turns left:", turns)
    else:
        print("You lost. The word was", word)

name = input("What is your name? ")
print("Hello", name)
guess_the_word()`)+'<p>The <code>else</code> of the while-loop runs only if the loop ends without break, that is, when there are no turns left.</p>')}`)],
flashcards:[
K('Exam','Weight of the mid-term and the final?','30% and 70%, both <b>on paper</b>.'),
K('Exam','Five kinds of practice questions?','Flowchart, complete program, output, 10 mistakes, function.'),
K('Method','“For each…” in the question?','<b>for</b>'),
K('Method','“As long as…”, “until…”?','<b>while</b>'),
K('Method','“Ignore the 3s”?','<code>if x == 3: continue</code>'),
K('Method','“Overwritten every time” or “added to the file”?','"w" or "a"'),
K('Method','Which values should you test?','A simple one and the <b>limits</b> (50, 75…).'),
K('Bugs','elif without if?','<b>SyntaxError</b>: elif must follow an if.'),
K('Bugs','What are the non-syntax mistakes to look for?','Wrong number, wrong comparison sign, wrong variable.'),
K('Trace','Three questions to predict an output?','print before or after the update? inside or outside the loop? last value included?')],
S:[
{name:'Part 1',desc:'Predict the output',q:[
P('What is printed?',R`i = 10
while i > 7:
    i = i - 1
    print(i)`,['10 9 8','9 8 7','9 8','10 9 8 7'],1),
P('What is printed?',R`total = 0
for r in [4, 3, 5]:
    if r == 3:
        continue
    total = total + r
print(total)`,['12','9','4','7'],1),
P('What is printed?',R`amount = 75
if amount < 50:
    fee = 5
elif amount < 75:
    fee = 3
else:
    fee = 0
print(amount + fee)`,['75','78','80','0'],0,'75 is not below 75.'),
P('What is printed?',R`def f(a, b):
    return a * b
print(f(2, 3) + f(1, 4))`,['10','24','6 4','7'],0),
P('What is printed?',R`x = [1, 2, 3]
for i in range(len(x)):
    x[i] = x[i] * 2
print(x)`,['[1, 2, 3]','[2, 4, 6]','[1, 2, 3, 1, 2, 3]','6'],1),
P('What is printed?',R`points = 0
for p in [3, 1, 3, 3]:
    points = points + p
    if points >= 7:
        break
print(points)`,['7','10','4','3'],0,'3, 4, then 7: break.')]},
{name:'Final MCQ',desc:'Find the mistake',q:[
Q('Find the mistake: '+C('guess = insert("Your guess: ")'),['The quotation marks','insert must be input','The equals sign','The name guess'],1),
Q('Find the mistake: '+C('if total = 50:\n    print("ok")'),['The colon','= must be ==','The indentation','print'],1),
Q('Find the mistake: '+C('seasons = [summer, winter]'),['The square brackets','Missing quotation marks','The comma','The variable name'],1),
Q('Find the mistake: '+C('while points in results:\n    total = total + points'),['while must be for','+ must be *','The colon','The indentation'],0),
Q('Find the mistake: '+C('if x > 3:\n    print("big")\nelse\n    print("small")'),['The first colon','The colon after else','The sign >','The quotation marks'],1),
Q('A program must print the total, but it prints the threshold. This is a:',['syntax error','semantic error','runtime error','file error'],1),
Q('Which code reads a decimal price?',['int(input("Price: "))','float(input("Price: "))','str(input("Price: "))','input(float("Price: "))'],1),
Q('“Ask again until the code has 5 characters.” You write:',['while len(code) != 5:','while len(code) == 5:','for code in 5:','if len(code) == 5:'],0)]}]
}));

/* ================= Examens blancs ================= */
const FIN=ALGO.SER([
{name:'Mock mid-term',desc:'Units 1 to 6 · 18 questions, on paper if you can',q:[
Q('Which flowchart symbol is used for “Is the amount below 50?”',['Rectangle','Diamond','Oval','Parallelogram'],1),
P('What is printed?',R`print(3 + 2 * 5 - 4 // 3)`,['12','24','11.7','9'],0,'3 + 10 − 1.'),
P('What is printed?',R`print(25 % 7)`,['3','4','3.57','18'],1),
Q('A quotation mark is missing. This is a:',['semantic error','syntax error','runtime error','logical error'],1),
P('What is printed?',R`a = "2"
b = 3
print(a * b)`,['6','222','23','TypeError'],1),
P('What is printed?',R`s = "Bonjour"
print(s[1:4])`,['Bon','onj','onjo','Bonj'],1),
P('What is printed?',R`x = 6
y = 4
print(x > 5 and not y > 5)`,['True','False','6','error'],0),
Q('age = input("Age? ") What must you do before age + 1?',['Nothing','int(age)','type(age)','str(age)'],1),
P('What is printed?',R`n = [8, 3, 5]
n.append(1)
n.remove(3)
print(len(n), n[1])`,['3 5','4 3','3 3','2 5'],0),
Q('Which mode erases the previous content of a file?',["'a'","'w'","'r'",'none'],1),
P('What is printed?',R`t = (1, 2, 3)
print(t[-1])`,['1','2','3','error'],2),
Q('Which one is an object?',['the blueprint Student','student_1','average()','import'],1),
P('What is printed?',R`x = 15
if x > 20:
    print("A")
elif x > 10:
    print("B")
elif x > 5:
    print("C")`,['A','B','B C','C'],1),
P('What is printed?',R`x = 4
if x % 2 == 0:
    x = x + 1
if x % 2 == 0:
    print("even")
else:
    print("odd")`,['even','odd','even odd','5'],1),
P('What is printed?',R`i = 0
while i < 6:
    i = i + 2
    print(i)`,['0 2 4','2 4 6','2 4','0 2 4 6'],1),
P('What is printed?',R`i = 1
while i < 10:
    i = i * 2
print(i)`,['8','10','16','2 4 8'],2),
P('What is printed?',R`i = 0
while i < 5:
    i = i + 1
    if i == 4:
        break
    print(i)`,['1 2 3','1 2 3 4','1 2 3 5','0 1 2 3'],0),
Q('Which loop is infinite?',['i = 1 · while i < 3: i = i + 1','i = 1 · while i > 0: i = i + 1','i = 3 · while i > 0: i = i - 1','i = 5 · while i < 3: print(i)'],1)]},
{name:'Mock final',desc:'Units 1 to 11 · 22 questions, on paper if you can',q:[
P('What is printed?',R`for i in range(1, 8, 3):
    print(i)`,['1 4 7','1 4','1 3 5 7','3 6'],0),
P('What is printed?',R`names = ["Ana", "Bob", "Cléo"]
for n in names:
    if n == "Bob":
        continue
    print(n)`,['Ana','Ana Cléo','Bob','Ana Bob Cléo'],1),
P('What is printed?',R`total = 0
for a in range(2):
    for b in range(3):
        total = total + b
print(total)`,['3','5','6','9'],2,'(0 + 1 + 2) twice.'),
P('What is printed?',R`def f(x):
    if x > 0:
        return "positive"
    return "other"
print(f(0))`,['positive','other','None','0'],1),
P('What is printed?',R`def f(x):
    print(x + 1)
y = f(2)
print(y)`,['3 3','3 None','None','3'],1),
P('What is printed?',R`x = 10
def f():
    x = 1
    return x
f()
print(x)`,['10','1','11','None'],0),
P('What is printed?',R`def area(b, h):
    return b * h / 2
print(area(4, 5))`,['10.0','20','10','9.0'],0),
Q('A function that returns a value is called:',['void','fruitful','global','local'],1),
P('What is printed?',R`d = {"apple": 2, "pear": 5}
total = 0
for k in d:
    total = total + d[k]
print(total)`,['2','7','applepear','5'],1),
P('What is printed?',R`x = [5, 2, 9]
y = x.pop()
x.insert(0, y)
print(x)`,['[9, 5, 2]','[5, 2, 9]','[9, 2, 5]','[5, 2]'],0),
P('What is printed?',R`word = "level"
count = 0
for c in word:
    if c == "l" or c == "v":
        count += 1
print(count)`,['1','2','3','5'],2),
P('What is printed?',R`i = 5
while i > 0:
    i = i - 2
print(i)`,['-1','0','1','3 1 -1'],0),
P('What is printed?',R`x = 3
for i in range(2):
    x = x * x
print(x)`,['9','27','81','12'],2),
Q('“Each new line is added to the file.” Which mode?',["'w'","'a'","'r'","'+'"],1),
Q('Which line picks a random element of colors?',['random.randint(colors)','random.choice(colors)','random.shuffle(colors)','colors.random()'],1),
Q('Which values can random.randint(20, 50) give?',['20 to 49','20 to 50','21 to 49','0 to 50'],1),
Q('Find the mistake: '+C('def double(n)\n    return n * 2'),['The name','A colon is missing','return','The indentation'],1),
Q('Find the mistake: '+C('for i in range(3):\nprint(i)'),['range','The indentation','The colon','The variable i'],1),
P('What is printed?',R`rate = 0
salary = 4000
if salary < 2000:
    rate = 10
elif salary <= 4000:
    rate = 12
else:
    rate = 14
print(rate)`,['0','10','12','14'],2),
P('What is printed?',R`text = "a,b,c"
parts = text.split(",")
print(len(parts), parts[2])`,['3 c','5 b','3 b','1 a,b,c'],0),
P('What is printed?',R`for x in [1, 2]:
    print(x)
    break
else:
    print("end")`,['1','1 2 end','1 end','end'],0),
Q('What does the user see? '+C('def hello():\n    print("Hi")'),['Hi','Nothing','hello','An error'],1,'The function is never called.')]}]);
QX.algo={chapters:{},finals:FIN};
CH['algo-final']=function(){const pool=[];M.courses.find(c=>c.id==='algo').chapters.forEach(x=>{if(x.final)return;(CH[x.id]().qcmSeries||[]).forEach(s=>s.q.forEach(q=>pool.push({...q,src:x.label})))});FIN.forEach(s=>s.q.forEach(q=>pool.push(q)));return {id:'final-algo',onlyQuiz:true,flashcards:[],qcm:[],qcmSeries:FIN,mixPool:pool,mixName:'Random mock exam',mixDesc:'20 questions drawn from the '+pool.length+' questions of the course'}};

Object.assign(ESS,{
'algo-1':{idea:'Solve the problem <b>on paper first</b>: break it into small, exact steps, because a computer does <b>only what is written</b>.',blocks:[
{t:'Vocabulary',k:'def',items:[['Decomposition','splitting into the smallest parts'],['Sequence','ordered steps, one purpose'],['Algorithm','abstract, reusable'],['Flowchart','a drawing of the steps']]},
{t:'Symbols',k:'tab',head:['Shape','Meaning'],rows:[['Oval','start / end'],['Parallelogram','input / output'],['Rectangle','process'],['Diamond','decision']]},
{t:'Method',k:'flow',items:['Define','Decompose','Draw','Write in words','Code']},
{t:'Four questions',k:'list',items:['What is the problem?','What do I need to know?','What do I already know?','What links the two?']},
{t:'Traps',k:'trap',items:['No unconfirmed assumptions','Two labelled exits per diamond','Most restrictive condition first']}]},
'algo-2':{idea:'A program turns <b>input</b> into <b>output</b>, line by line; know the <b>operators</b>, their order, and the <b>three kinds of errors</b>.',blocks:[
{t:'Operators',k:'tab',head:['Sign','Example'],rows:[['/','12 / 2 = 6.0'],['//','13 // 5 = 2'],['%','13 % 5 = 3'],['**','7 ** 2 = 49']]},
{t:'Order',k:'flow',items:['( )','**','* / // %','+ −']},
{t:'Errors',k:'def',items:[['Syntax','does not start'],['Runtime','starts, then stops'],['Semantic','runs, wrong result']]},
{t:'Syntax',k:'list',items:['print("text", number)','# comment']},
{t:'Traps',k:'trap',items:['/ always gives a float','Text between quotation marks is not calculated','** goes from right to left','print, not Print']}]},
'algo-3':{idea:'A <b>variable</b> stores a value that has a <b>type</b>; <b>input() always returns text</b>, so convert it before calculating.',blocks:[
{t:'Types',k:'def',items:[['int','45'],['float','3.14'],['str','"text"'],['bool','True / False']]},
{t:'Structures',k:'tab',head:['Type','Brackets','Changes?'],rows:[['list','[ ]','yes'],['tuple','( )','no'],['dictionary','{ key: value }','yes']]},
{t:'Strings',k:'list',items:['+ joins, * repeats','s[0] = first character','s[2:5] = positions 2, 3, 4']},
{t:'Operators',k:'def',items:[['==  !=','equal, different'],['and','both true'],['or','at least one true'],['not','reverses']]},
{t:'Names',k:'list',items:['Letters, numbers, _','No space, no number first, no reserved word','Case sensitive']},
{t:'Traps',k:'trap',items:['= stores, == compares','"Age" + 20 → TypeError','type() does not convert; int(), float(), str() do']}]},
'algo-4':{idea:'Use what already exists: <b>files</b> to keep data, <b>functions and methods</b> on lists, <b>libraries</b> such as random, and <b>objects</b>.',blocks:[
{t:'Files',k:'def',items:[['"w"','erases, then writes'],['"a"','adds at the end'],['"r"','reads']]},
{t:'Steps',k:'flow',items:['open()','write() / read()','close()']},
{t:'Lists',k:'tab',head:['Method','Effect'],rows:[['append(v)','adds one'],['extend(list)','adds several'],['remove(v)','removes a value'],['pop(i)','removes and returns index i'],['insert(i, v)','inserts at i']]},
{t:'Functions',k:'list',items:['len, min, max, sum, sorted, round']},
{t:'random',k:'list',items:['import random','choice(list) · randint(1, 6) · shuffle(list)']},
{t:'OOP',k:'def',items:[['Class','blueprint'],['Object','instance'],['Attribute','data'],['Method','action']]},
{t:'Traps',k:'trap',items:['\\n for a new line','sorted() does not change the list','with closes the file by itself']}]},
'algo-5':{idea:'<b>if – elif – else</b> runs at most <b>one</b> block: the <b>first</b> whose condition is true.',blocks:[
{t:'Syntax',k:'list',items:['if condition:','elif condition:','else:','Colon + indentation']},
{t:'False',k:'list',items:['False, None, 0, "", [], (), {}']},
{t:'Combine',k:'def',items:[['and','both'],['or','at least one'],['in','member of a sequence']]},
{t:'Check an input',k:'list',items:['answer.isdigit() before int(answer)']},
{t:'Traps',k:'trap',items:['Most restrictive condition first','Two if: both are tested','else has no condition','> or >= at the limit','"0" is True (non-empty text)']}]},
'algo-6':{idea:'A <b>while</b>-loop repeats <b>as long as</b> its condition is true: start value, condition, <b>update</b>.',blocks:[
{t:'Model',k:'flow',items:['i = 0','while i < 5:','…','i = i + 1']},
{t:'Keywords',k:'def',items:[['break','leaves the loop'],['continue','skips this turn'],['else','if there was no break']]},
{t:'Trace',k:'list',items:['One row per turn: test, new value, output','print before or after the update?','print inside or outside the loop?']},
{t:'Classic',k:'list',items:['while len(code) != 5: ask again']},
{t:'Traps',k:'trap',items:['No update = infinite loop','Update before continue','break without brackets','Zero turns are possible']}]},
'algo-7':{idea:'A <b>for</b>-loop goes through a sequence, <b>once per item</b>; range() stops <b>before</b> the end.',blocks:[
{t:'range',k:'tab',head:['Call','Gives'],rows:[['range(4)','0 1 2 3'],['range(2, 5)','2 3 4'],['range(1, 10, 4)','1 5 9'],['range(3, 0, -1)','3 2 1']]},
{t:'while or for?',k:'def',items:[['for','number of turns known'],['while','number of turns unknown']]},
{t:'Total and counter',k:'list',items:['total = 0 before the loop','total = total + x inside','average = total / count after']},
{t:'Nested loops',k:'list',items:['3 outer × 4 inner = 12 turns']},
{t:'Traps',k:'trap',items:['The end of range() is excluded','Total set to 0 inside the loop','break before print: not displayed']}]},
'algo-8':{idea:'A <b>function</b> groups code under a name: data goes in through <b>parameters</b>, the result comes out with <b>return</b>.',blocks:[
{t:'Model',k:'list',items:['def add(a, b):','    return a + b','total = add(2, 3)']},
{t:'Vocabulary',k:'def',items:[['Header','the def line'],['Body','the indented lines'],['Parameter','in the definition'],['Argument','in the call'],['Fruitful','returns a value'],['Void','no return → None']]},
{t:'Scope',k:'def',items:[['Local','only inside the function'],['Global','the whole program']]},
{t:'Flow',k:'flow',items:['def: remembered','call: jump','body','back']},
{t:'Traps',k:'trap',items:['Never called = nothing happens','print ≠ return','return ends the function','Define before calling']}]},
'algo-9':{idea:'A bigger program = <b>several small functions</b>, one per task, called by a main program.',blocks:[
{t:'Method',k:'flow',items:['List the tasks','One function each','Test','Main program']},
{t:'ASCII',k:'tab',head:['Characters','Numbers'],rows:[['A–Z','65–90'],['a–z','97–122'],['0–9','48–57']]},
{t:'chr and ord',k:'list',items:['chr(65) = "A"','ord("A") = 65']},
{t:'Shuffle a string',k:'flow',items:['list(s)','random.shuffle()','"".join()']},
{t:'Methods',k:'list',items:['lower, upper, isdigit, split, join']},
{t:'Traps',k:'trap',items:['str() before joining a digit','shuffle() returns None','"a" to keep the previous passwords']}]},
'algo-10':{idea:'On paper: find the <b>structure</b> in the words of the question, write with the <b>exact names</b>, then <b>trace</b> your program with the limit values.',blocks:[
{t:'Exams',k:'def',items:[['Mid-term','30%, after Session 6'],['Final','70%, after Session 11'],['Format','on paper']]},
{t:'Words → code',k:'tab',head:['Question','Code'],rows:[['if… otherwise','if / else'],['for each','for'],['until, as long as','while'],['ignore','continue'],['takes… returns','def / return'],['add to the file','open(f, "a")']]},
{t:'10 mistakes',k:'list',items:['Import, quotation marks, names','= / ==, colon, brackets','while / for, elif without if','Numbers and signs compared with the text']},
{t:'Outputs',k:'list',items:['print before / after the update','inside / outside the loop','last value included?']},
{t:'Traps',k:'trap',items:['50 is not < 50','int or float?','Print the right variable at the end']}]}
});
}
