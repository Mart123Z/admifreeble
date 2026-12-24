/* English for Business S2 (cours efbii) : fabriques des chapitres, fiches « l’essentiel » et outils.
   À charger après efb.js (utilise EFB.GAP, TRI, APPTAB, SOL). Chapitres déclarés dans index.html (« Semestre 2 »).
   Supports manquants : champ « warn » d'un chapitre (incomplet) et liste « missing » du cours (rien reçu), dans index.html. */
(function(){
const css=document.createElement('style');
css.textContent=`
.efb2-t{max-width:860px}
.efb2-t .rw{display:grid;grid-template-columns:minmax(0,1fr) 64px 96px;gap:10px;align-items:center;padding:8px 0;border-bottom:1px solid var(--line);font-size:15px}
.efb2-t .rw small{display:block;color:var(--muted);font-size:12.5px}
.efb2-t .rw>b{font-family:var(--f-mono);font-size:13px;color:var(--accent);text-align:right}
.efb2-t input[type=number],.efb2-t textarea{font:inherit;color:var(--ink);background:var(--paper);border:1px solid var(--line);border-radius:8px;padding:7px 10px;width:100%;box-sizing:border-box}
.efb2-t textarea{font-size:15px;line-height:1.55;min-height:74px;resize:vertical}
.efb2-t .out{border:2px solid var(--accent);border-radius:12px;padding:14px 16px;margin:16px 0;background:var(--accent-soft);line-height:1.6}
.efb2-t .bt{margin:0 0 14px}
.efb2-t .bt label{display:flex;justify-content:space-between;gap:10px;font-weight:600;font-size:15px;margin:0 0 2px}
.efb2-t .bt label span{font-family:var(--f-mono);font-size:12px;font-weight:500;color:var(--muted);white-space:nowrap}
.efb2-t .bt p{margin:0 0 6px;font-size:13.5px;color:var(--muted)}
.efb2-t .tm{height:10px;border-radius:999px;background:var(--line);overflow:hidden;margin:8px 0}
.efb2-t .tm i{display:block;height:100%;background:var(--accent)}
.efb2-t .tm.over i{background:var(--bad)}
.efb2-t .ck{list-style:none;padding:0;margin:0 0 18px}
.efb2-t .ck label{display:flex;gap:10px;align-items:flex-start;padding:7px 0;border-bottom:1px solid var(--line);font-size:15px;cursor:pointer}
.efb2-t .ck input{margin-top:5px;flex:none}
.efb2-t .ck small{display:block;color:var(--muted)}
`;
document.head.appendChild(css);
const load=(k,d)=>{try{return JSON.parse(localStorage.getItem(k)||'null')||d}catch(e){return d}};
const save=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;');
const E=window.EFB2={};
/* Calculateur de note : coefficients du document « Course Evaluation Weightings » */
E.GRADE=()=>({id:'grade',label:'Grade calculator',render(p){
  const K='efb2-grade',R=[['Participation','PARTN',10],['CONT1 · Product pitch video','CONT1',15],['CONT2 · Marketing & promotion proposal','CONT2',21],['Grammar test 1','EXERC1',8],['Grammar test 2','EXERC2',8],['Grammar test 3','EXERC3',8],['Final exam','ENDT',30]];
  let v=load(K,{});
  p.innerHTML='<div class="efb2-t"><div class="box plus"><b class="t">How it works</b>Type the marks you already have (out of 20) and leave the others empty. The tool shows your average so far and the mark you need on everything that is left.</div>'+
   R.map((r,i)=>'<div class="rw"><span>'+r[0]+'<small>'+r[1]+'</small></span><b>'+r[2]+'%</b><input type="number" min="0" max="20" step="0.25" inputmode="decimal" data-i="'+i+'" aria-label="'+r[0]+' mark out of 20" value="'+esc(v[i]??'')+'"></div>').join('')+
   '<div class="rw"><span>Target<small>final grade you are aiming for</small></span><b></b><input type="number" min="0" max="20" step="0.25" data-i="t" aria-label="Target grade" value="'+esc(v.t??12)+'"></div><div class="out" aria-live="polite"></div></div>';
  const out=p.querySelector('.out');
  const upd=()=>{let w=0,s=0;R.forEach((r,i)=>{const x=parseFloat(v[i]);if(!isNaN(x)){w+=r[2];s+=x*r[2]}});const t=parseFloat(v.t??12),left=100-w;
    let h=w?'<b>Average so far: '+(s/w).toFixed(2)+' / 20</b> on '+w+'% of the grade.<br>':'<b>No marks yet.</b> ';
    if(left&&!isNaN(t)){const n=(t*100-s)/left;h+=n<=0?'Your target of '+t+' is already secured.':n>20?'A final grade of '+t+' is out of reach: it would take '+n.toFixed(2)+' / 20 on the remaining '+left+'%.':'To finish with '+t+' / 20 you need <b>'+n.toFixed(2)+' / 20</b> on average on the remaining '+left+'%.'}
    else if(!left)h='<b>Final grade: '+(s/100).toFixed(2)+' / 20</b>';
    out.innerHTML=h};
  p.querySelectorAll('input').forEach(i=>i.oninput=()=>{v[i.dataset.i]=i.value;save(K,v);upd()});upd();
}});
/* Préparation du pitch : un champ par étape, durée estimée à 140 mots par minute */
E.PITCH=()=>({id:'pitch',label:'90-second pitch builder',render(p){
  const K='efb2-pitch',WPM=140,B=[['Hook','10 s','A surprising fact, a question or a short scene. No “Hello, my name is…”.'],['Problem','20 s','The hero’s world and what goes wrong in it. Who suffers, and what existing products do not solve.'],['Solution','20 s','Your product steps in: what it is, in one sentence, then how it works. This is slide 1.'],['Benefits','20 s','Feature → advantage → benefit, for one or two features only. This is slide 2.'],['Weakness','10 s','The question the angels will ask, and what you will do about it.'],['Ask + FOMO','10 s','What you want from them, and what they would miss by saying no.']];
  let v=load(K,{});
  p.innerHTML='<div class="efb2-t"><div class="box plus"><b class="t">How it works</b>Write what you will <b>say</b>, one step at a time. The time is estimated at 140 words a minute, a calm pace for a non-native speaker. It is a preparation tool: in the video, you may not use notes or read from a screen. Your text stays on this device.</div>'+
   B.map((b,i)=>'<div class="bt"><label for="pb'+i+'">'+(i+1)+'. '+b[0]+'<span></span></label><p>'+b[2]+' <i>About '+b[1]+'.</i></p><textarea id="pb'+i+'" data-i="'+i+'">'+esc(v[i]||'')+'</textarea></div>').join('')+'<div class="out" aria-live="polite"></div></div>';
  const n=t=>(String(t||'').trim().match(/\S+/g)||[]).length,out=p.querySelector('.out'),L=[...p.querySelectorAll('.bt label span')];
  const upd=()=>{let s=0;B.forEach((b,i)=>{const w=n(v[i]);s+=w;L[i].textContent=w+(w===1?' word':' words')+' · '+Math.round(w/WPM*60)+' s'});const sec=Math.round(s/WPM*60);
    out.innerHTML='<b>Total: '+s+' words, about '+sec+' seconds</b><div class="tm'+(sec>100?' over':'')+'"><i style="width:'+Math.min(100,sec/90*100)+'%"></i></div>'+(s===0?'A 90-second pitch is about 210 words.':sec>100?'Too long: cut about '+(s-210)+' words, or you will have to rush.':sec<80?'You still have room for about '+(210-s)+' words.':'Good length for “approximately 90 seconds”.')};
  p.querySelectorAll('textarea').forEach(t=>t.oninput=()=>{v[t.dataset.i]=t.value;save(K,v);upd()});upd();
}});
/* Liste à cocher mémorisée : groups=[[titre,[[texte, précision?]…]]…] */
E.CHECK=(id,label,intro,groups)=>({id,label,render(p){
  const K='efb2-ck-'+id;let v=load(K,{});const N=groups.reduce((s,g)=>s+g[1].length,0);
  p.innerHTML='<div class="efb2-t"><div class="box plus"><b class="t">How it works</b>'+intro+'</div>'+groups.map((g,a)=>'<h3 class="ex-h">'+g[0]+'</h3><ul class="ck">'+g[1].map((x,b)=>'<li><label><input type="checkbox" data-k="'+a+'-'+b+'"'+(v[a+'-'+b]?' checked':'')+'><span>'+x[0]+(x[1]?'<small>'+x[1]+'</small>':'')+'</span></label></li>').join('')+'</ul>').join('')+'<div class="out" aria-live="polite"></div></div>';
  const out=p.querySelector('.out'),upd=()=>{const d=Object.values(v).filter(Boolean).length;out.innerHTML='<b>'+d+' / '+N+'</b> '+(d===N?'Everything is ready.':'done.')};
  p.querySelectorAll('input').forEach(i=>i.onchange=()=>{v[i.dataset.k]=i.checked;save(K,v);upd()});upd();
}});
E.series=(S,FINAL,desc)=>{const A=S.concat(FINAL?[{name:'Final MCQ',desc:desc+' · '+FINAL.length+' questions',q:FINAL}]:[]);
  A.forEach((s,si)=>s.q.forEach((q,j)=>{const T=(j+si)%q.o.length;if(T===q.a)return;const o=q.o.slice();[o[q.a],o[T]]=[o[T],o[q.a]];q.o=o;q.a=T}));return A};
})();

/* ================= Overview ================= */
CH["efbii-0"]=function(){const F=(function(){window.__SC=undefined;window.__TRI=undefined;window.FICHE=undefined;window.__SERIES=undefined;
window.FICHE={id:'efb2o',
sections:[
{id:'glance',title:'The course at a glance',html:`
<p>English for Business S2 is worth <mark class="k">2 ECTS</mark>, which means <b>60 hours of work</b>: <b>9 sessions of 2 h 40</b> (24 hours in class) and about <b>3 hours a week</b> on your own (grammar, homework, assignments).</p>
<h3>What you should be able to do at the end</h3>
<ul><li>Explain how a <b>company is organised</b> and talk about its <b>finance</b> with the right terms.</li><li>Give a <b>convincing pitch</b> with a pitch deck.</li><li>Use the key concepts and tools of the <b>marketing mix</b>.</li><li>Build a full <b>marketing proposal</b> to bring a product to a new market.</li></ul>
<div class="tbl"><table><thead><tr><th>Module</th><th>Topic</th><th>Where it is assessed</th></tr></thead><tbody>
<tr><td>1</td><td>Company Organisation &amp; Finance</td><td>Final exam</td></tr>
<tr><td>2</td><td>New Product Development &amp; Innovation</td><td>CONT1 (pitch video) + final exam</td></tr>
<tr><td>3</td><td>Marketing &amp; Promotion</td><td>CONT2 (group proposal) + final exam</td></tr>
<tr><td>4</td><td>Social Media Marketing</td><td>CONT2 (group proposal) + final exam</td></tr></tbody></table></div>
<div class="box piege"><b class="t">All four modules are in the final exam</b>The weightings table links Module 1 only to the exam, but the welcome slides say the exam tests the vocabulary of <b>the four modules</b>.</div>`},
{id:'marks',title:'How the grade is calculated',html:`
<div class="tbl"><table><thead><tr><th>Assessment</th><th>Aurion code</th><th>Weight</th></tr></thead><tbody>
<tr><td>Participation</td><td>PARTN</td><td><mark class="k">10%</mark></td></tr>
<tr><td>Three self-study grammar tests</td><td>EXERC1, 2, 3</td><td><mark class="k">24%</mark> (3 × 8%)</td></tr>
<tr><td>CONT1: individual product pitch video</td><td>CONT1</td><td><mark class="k">15%</mark></td></tr>
<tr><td>CONT2: group marketing &amp; promotion proposal</td><td>CONT2</td><td><mark class="k">21%</mark></td></tr>
<tr><td>Final exam</td><td>ENDT</td><td><mark class="k">30%</mark></td></tr></tbody></table></div>
<p>The two assignments together weigh <b>36%</b>, more than the final exam. Grammar counts twice: 24% in the tests, then again in the exam. Try the “Grade calculator” tab.</p>
<h3>What the participation mark rewards</h3>
<p>Regular attendance, active participation, a positive atmosphere, speaking <b>only English</b>, attentiveness, homework done, and no phone or laptop unless the teacher says so. <b>Being late counts as an absence.</b></p>`},
{id:'gram',title:'The three grammar tests',html:`
<div class="tbl"><table><thead><tr><th>Test</th><th>Lesson</th><th>Units</th><th>Topics</th></tr></thead><tbody>
<tr><td><b>1</b></td><td>Lesson 3</td><td>9–10<br>11–14</td><td><mark class="k">Active and passive voice</mark><br><mark class="k">Modals</mark></td></tr>
<tr><td><b>2</b></td><td>Lesson 5</td><td>17–18<br>22–23</td><td><mark class="k">Conditionals</mark><br><mark class="k">Phrasal verbs</mark></td></tr>
<tr><td><b>3</b></td><td>Lesson 8</td><td>19–20<br>25</td><td><mark class="k">Verb + -ing or infinitive</mark><br><mark class="k">Make, do, have, get</mark></td></tr></tbody></table></div>
<p>These are <b>13 units</b> of self-study: nobody goes through them for you in class.</p>`},
{id:'exam',title:'The final exam (30%)',html:`
<p>The welcome slides announce three parts:</p>
<ol><li><b>Grammar</b> from the self-study programme (the 13 units above).</li><li><b>Vocabulary</b> from the four modules.</li><li><b>One written expression question</b> about one of the modules.</li></ol>
<div class="box plus"><b class="t">Not stated in the course material</b>The length of the exam, the number of points per part and the number of words expected are not given. Ask your teacher.</div>`},
{id:'rules',title:'Assignment rules that cost marks',html:`
<ul><li><b>CONT1</b>: upload the video on <b>MyCourses</b>. It is <b>never accepted by email</b>. Up to <b>48 hours late</b>, you get half the grade; after that, <b>0</b>.</li>
<li><b>CONT2</b>: send the slides to the teacher <b>before</b> the session. A <b>slide with your sources</b> is expected and will be checked.</li>
<li><b>No notecards</b> in the second semester, for any presentation.</li>
<li>If you miss a graded presentation, tell the teacher <b>and</b> your group beforehand.</li>
<li>If you miss a lesson, check MyCourses, ask a classmate or write to the teacher, and catch up <b>before</b> the next one.</li></ul>
<div class="box piege"><b class="t">Attention · dates from last year</b>The documents are those of <b>January 2026</b>: the CONT1 deadline they give (Friday 13 March 2026, 6 p.m.) has passed. Wait for the 2027 date on MyCourses.</div>`},
{id:'llm',title:'Using AI (LLMs) in your research',html:`
<p>The course shares a page adapted from the USC writing guide. An <b>LLM</b> (<i>large language model</i>) can help you:</p>
<ul><li>explore a topic and turn it into a <b>research question</b>, then into sub-questions;</li><li>start looking for <b>sources</b> and summarise them to judge whether they are relevant;</li><li>outline and structure an <b>argument</b>, then draft and improve in several rounds.</li></ul>
<p>Its limits, according to the page: information that can be <mark class="k">out of date</mark>, weak <mark class="k">long, structured texts</mark>, trouble with <mark class="k">several tasks at once</mark>, <mark class="k">hidden bias</mark>, and answers that sound right but are <mark class="k">inaccurate</mark>. So always <b>proofread and verify</b>.</p>
<div class="box plus"><b class="t">Nuance</b>The page describes older tools. It says most LLMs are not connected to the Internet and accept only text, while warning that this is changing quickly. Many current assistants can search the web and read images. The advice to check every source still holds, and your teacher will check yours.</div>`},
{id:'cover',title:'What is missing on this site',html:`
<div class="box piege"><b class="t">Attention · checked on MyCourses on 24 December 2026</b>For your group, the course page has only the general documents, the two assignment guidelines and three video modules. The class handouts are not there.</div>
<div class="tbl"><table><thead><tr><th>Part of the syllabus</th><th>Status</th><th>What is missing</th></tr></thead><tbody>
<tr><td>Module 1 · Company Organisation &amp; Finance</td><td><b>Missing</b></td><td>Everything</td></tr>
<tr><td>Module 2 · New Product Development &amp; Innovation</td><td><b>Incomplete</b></td><td>Class slides and handouts, including the “pitching techniques in class”</td></tr>
<tr><td>Module 3 · Marketing &amp; Promotion</td><td><b>Incomplete</b></td><td>Class slides and handouts, including the marketing vocabulary</td></tr>
<tr><td>Module 4 · Social Media Marketing</td><td><b>Missing</b></td><td>Everything</td></tr>
<tr><td>Grammar · 13 units</td><td><b>Missing</b></td><td>The pages of units 9–14, 17–20, 22, 23 and 25</td></tr></tbody></table></div>`}
],
diagrams:`
<div class="dg"><h3>Where the 100% comes from</h3><p class="hint">Continuous assessment is worth 70% before you even sit the exam.</p>
<div class="efb-bars"><div><span>Final exam</span><i style="width:100%">30%</i></div><div><span>Grammar tests</span><i style="width:80%">24%</i></div><div><span>CONT2</span><i style="width:70%">21%</i></div><div><span>CONT1</span><i style="width:50%">15%</i></div><div><span>Participation</span><i style="width:33.3%">10%</i></div></div></div>
<div class="dg"><h3>The nine sessions</h3><p class="hint">Only the dates given in the course material. The CONT1 deadline is a date, not a session.</p>
<ol class="steps"><li><b>Lesson 3</b><small>grammar test 1 · passive, modals</small></li><li><b>Lesson 5</b><small>grammar test 2 · conditionals, phrasal verbs</small></li><li><b>Lesson 8</b><small>grammar test 3 · -ing / infinitive, make / do / have / get</small></li><li><b>Lesson 9</b><small>CONT2 · group presentation</small></li><li><b>Exam period</b><small>final exam · grammar, vocabulary, writing</small></li></ol></div>`,
extraTabs:[EFB2.GRADE()]
};
(function(){
const F=window.FICHE;
F.flashcards=[
{tag:'Course',q:'How many ECTS and hours of work?',a:'<b>2 ECTS = 60 hours</b>, including 24 hours in class.'},
{tag:'Course',q:'How many sessions, and how long?',a:'<b>9 sessions of 2 h 40</b>.'},
{tag:'Course',q:'Name the four modules.',a:'1 Company Organisation &amp; Finance · 2 New Product Development &amp; Innovation · 3 Marketing &amp; Promotion · 4 Social Media Marketing.'},
{tag:'Grade',q:'Weight of the final exam?',a:'<b>30%</b> (ENDT).'},
{tag:'Grade',q:'Weight of CONT1 and CONT2?',a:'CONT1 <b>15%</b>, CONT2 <b>21%</b>: 36% together.'},
{tag:'Grade',q:'Weight of the grammar tests?',a:'3 tests × 8% = <b>24%</b>.'},
{tag:'Grade',q:'Weight of participation?',a:'<b>10%</b>.'},
{tag:'Grammar',q:'Test 1: when, and on what?',a:'Lesson 3 · active and passive voice (units 9–10), modals (units 11–14).'},
{tag:'Grammar',q:'Test 2: when, and on what?',a:'Lesson 5 · conditionals (17–18), phrasal verbs (22–23).'},
{tag:'Grammar',q:'Test 3: when, and on what?',a:'Lesson 8 · verb + -ing or infinitive (19–20), make / do / have / get (25).'},
{tag:'Exam',q:'What are the three parts of the final exam?',a:'Self-study <b>grammar</b>, <b>vocabulary</b> of the four modules, one <b>written expression</b> question.'},
{tag:'Rules',q:'You submit CONT1 one day late. What happens?',a:'You get <b>half the grade</b> (up to 48 hours late), then 0.'},
{tag:'Rules',q:'Can you send the CONT1 video by email?',a:'<b>No</b>, only through MyCourses.'},
{tag:'Rules',q:'Which slide will the teacher check in CONT2?',a:'The <b>sources</b> slide.'},
{tag:'AI',q:'What does LLM stand for?',a:'<b>Large language model</b>.'},
{tag:'AI',q:'Give three limits of LLMs listed in the course.',a:'Out-of-date information, hidden bias, inaccurate answers (also: long structured texts, several tasks at once).'}];
const Q=(q,o,a,e)=>({q,o,a,e});
window.__SERIES=EFB2.series([
{name:'Course and grading',desc:'Weights, tests and exam',q:[
Q('How much is the final exam worth?',['24%','30%','36%','40%'],1,'ENDT: 30%.'),
Q('Which single assessment weighs the most after the final exam?',['Participation','CONT1, the pitch video','CONT2, the group proposal','Grammar test 3'],2,'CONT2 is worth 21%; each grammar test is worth 8%.'),
Q('Grammar test 1 covers:',['Conditionals and phrasal verbs','The passive voice and modals','Make, do, have and get','Verb + -ing or infinitive'],1,'Units 9 to 14, in lesson 3.'),
Q('In which lesson does the second grammar test take place?',['Lesson 3','Lesson 5','Lesson 8','Lesson 9'],1,'Tests are in lessons 3, 5 and 8.'),
Q('Which part of the course is assessed only in the final exam, according to the weightings table?',['Module 1','Module 2','Module 3','Module 4'],0,'Company Organisation & Finance.'),
Q('What is NOT announced as part of the final exam?',['Vocabulary from the modules','A written expression question','A listening comprehension','Grammar from the self-study units'],2,'The slides mention grammar, vocabulary and writing only.')]},
{name:'Rules and AI',desc:'Assignments, conduct, LLMs',q:[
Q('You upload the CONT1 video 24 hours after the deadline. You get:',['0','Half the grade','The full grade','The full grade minus 2 points'],1,'Half the grade up to 48 hours late, then 0.'),
Q('How do you submit the CONT1 video?',['By email to the teacher','On a USB key in class','On MyCourses','On YouTube, with a public link'],2,'Videos are not accepted by email.'),
Q('In the second semester, notecards are:',['Allowed for bullet points only','Compulsory for the group work','Allowed if they are handwritten','Not allowed in presentations'],3,'The slides say no notecards in S2.'),
Q('Arriving late to a session counts as:',['A warning for the group','An absence','Half an absence','A lower CONT2 mark'],1,'“Lateness = absence”.'),
Q('According to the course page on LLMs, what must you always do with the output?',['Translate it','Quote it word for word','Proofread and verify it','Shorten it by half before using it'],2,'Answers can sound right and still be wrong.'),
Q('Which use of an LLM does the course page suggest?',['Turning a topic into research questions','Replacing the sources slide','Recording the pitch in your place','Writing the essay without checking facts'],0,'It can help explore, question, summarise, outline and redraft.')]}
]);
F.qcm=window.__SERIES[0].q;F.mixDesc='The 12 questions in a random order';
})();
return window.FICHE;})();F.ess=ESS["efbii-0"]||null;F.essMeta={"course":"English for Business S2","label":"Overview","title":"The course at a glance"};F.nb=NB["efbii-0"]||null;F.qcmSeries=window.__SERIES;F.mixName="Random mix";return F;};

/* ================= Module 2 ================= */
CH["efbii-2"]=function(){const F=(function(){window.__SC=undefined;window.__TRI=undefined;window.FICHE=undefined;window.__SERIES=undefined;
window.FICHE={id:'efb22',
sections:[
{id:'ideas',title:'Where good ideas come from (video module)',html:`
<p>TED talk by the author <b>Steven Johnson</b> (Oxford, 2010). His question: which <b>environments</b> produce unusual levels of creativity and innovation? He looked at coffeehouses, cities, the web, coral reefs and rainforests, and found the <b>same patterns</b> again and again.</p>
<div class="def">For Johnson, <b>an idea is a <mark class="k">network</mark></b>: a new combination of existing elements (neurons in your brain, people in a room), not a single “eureka” moment.</div>
<h3>1. The coffeehouse</h3>
<p>The Grand Café in Oxford is presented as the first coffeehouse in <b>England</b> (<b>1650</b>). Coffeehouses mattered for two reasons:</p>
<ul><li>People had been drinking alcohol all day because water was not safe. Swapping a <mark class="k">depressant</mark> for a <mark class="k">stimulant</mark> (tea, coffee) made minds sharper.</li><li>The <b>space</b> itself brought together people with different backgrounds and expertise, who shared and combined ideas. This helped feed the <mark class="k">Enlightenment</mark>.</li></ul>
<h3>2. Building with what is around you: NeoNurture</h3>
<p>Modern <b>incubators</b> for premature babies cost about $40,000 and stop working in villages where nobody can repair them. <b>Timothy Prestero</b> and his organisation Design that Matters saw that the same villages kept their <b>cars</b> running. They designed an incubator made of <b>car parts</b>: headlights for warmth, a fan, door chimes as an alarm, a car battery. Lesson: innovation often means <b>recombining</b> what already exists.</p>
<h3>3. Breakthroughs happen around a table</h3>
<p>The researcher <b>Kevin Dunbar</b> filmed scientists at work. Most important ideas did not appear alone at the microscope but in the <b>weekly lab meeting</b>, when people shared data, mistakes and surprises. Johnson calls this kind of environment a <mark class="k">liquid network</mark>.</p>
<h3>4. The slow hunch</h3>
<p><b>Darwin</b> wrote that natural selection came to him in a flash while reading Malthus in 1838. His notebooks show that he had had the full theory for months. Great ideas often stay in the background for a long time: this is the <mark class="k">slow hunch</mark>. Companies can protect it: Google’s <b>20% time</b> let engineers work on their own projects.</p>
<h3>5. GPS: an unplanned innovation</h3>
<p>In October <b>1957</b>, two young researchers, Guier and Weiffenbach, decided over lunch to listen to the signal of <b>Sputnik</b>, and worked out its position from the ground. Their boss then asked the opposite question: from a satellite, can we find a position <b>on the ground</b>? The need was military (submarines). The system was later opened to everyone, and today it helps you find a café.</p>
<div class="box retenir"><b class="t">His conclusion</b>“Chance favours the connected mind.” It is as valuable to <b>connect</b> ideas as to protect them with intellectual property.</div>
<div class="box piege"><b class="t">Two traps in the module</b>The Grand Café was the first coffeehouse in <b>England</b>, not in Europe: the module marks “in Europe” as false. The module’s summary also writes “Timothy Prestorow”: his name is <b>Timothy Prestero</b>.</div>`},
{id:'voc1',title:'Vocabulary: ideas and innovation',html:`
<div class="tbl"><table><thead><tr><th>Word</th><th>Meaning</th><th>Close to</th></tr></thead><tbody>
<tr><td><mark class="k">a hunch</mark></td><td>something you feel is true, without proof</td><td>an instinct</td></tr>
<tr><td><mark class="k">a breakthrough</mark></td><td>an important discovery after a long effort</td><td>a leap forward</td></tr>
<tr><td><mark class="k">innovation</mark></td><td>creating new products or methods, or improving old ones</td><td>an invention</td></tr>
<tr><td><mark class="k">a pattern</mark></td><td>something that repeats itself in a regular way</td><td>a trend</td></tr>
<tr><td><mark class="k">a network</mark></td><td>people or things connected so that they can exchange</td><td>a system</td></tr>
<tr><td><mark class="k">expertise</mark></td><td>special knowledge or skill in one field</td><td>know-how</td></tr>
<tr><td><mark class="k">an incubator</mark></td><td>a machine that keeps premature babies warm</td><td>a device</td></tr>
<tr><td><mark class="k">an experiment</mark></td><td>a test to discover or confirm something</td><td>a trial</td></tr>
<tr><td><mark class="k">research</mark> (uncountable)</td><td>careful study to find new information</td><td>a study</td></tr>
<tr><td><mark class="k">a challenge</mark></td><td>something difficult that takes effort</td><td>an obstacle</td></tr>
<tr><td><mark class="k">intellectual property</mark></td><td>legal rights over creations of the mind</td><td>patents, trademarks, copyright</td></tr>
<tr><td><mark class="k">an open platform</mark></td><td>a system that anyone can use and build on</td><td></td></tr></tbody></table></div>
<div class="box piege"><b class="t">False friends for French speakers</b><b>an experiment</b> = une expérience scientifique, but <b>experience</b> = l’expérience acquise. <b>Research</b> has no plural: <i>some research</i>, not “researches”. In business, <b>an incubator</b> is also an organisation that helps start-ups grow.</div>`},
{id:'pitch',title:'How to pitch an idea (video module)',html:`
<p>TED video by <b>Mar Hershenson</b>, an investor who hears around <b>2,000 pitches a year</b>. Her secret: <mark class="k">FOMO</mark>, the <b>fear of missing out</b>. A good pitch is a <b>story</b> that makes the audience feel they would lose something important by saying no.</p>
<h3>Step 1 · Know your audience</h3>
<p>Do not think about yourself (your voice, your nerves). Think about <b>them</b>: what do they care about?</p>
<div class="tbl"><table><thead><tr><th>You are talking to</th><th>Show them</th></tr></thead><tbody>
<tr><td>a <mark class="k">venture capitalist</mark></td><td>a huge <b>market opportunity</b> and a high <b>return</b></td></tr>
<tr><td>a <mark class="k">philanthropist</mark> or a non-profit</td><td>a lasting <b>social impact</b></td></tr>
<tr><td>your own company</td><td>how it helps the decision-makers: <b>customer loyalty</b>, <b>revenue</b>, their career</td></tr></tbody></table></div>
<h3>Step 2 · Tell a hero’s journey</h3>
<ol><li><b>The hero’s world</b>: the <mark class="k">status quo</mark>, the situation today.</li><li><b>Tension and conflict</b>: the problems that existing products do not solve.</li><li><b>The hero steps in</b>: your product or your team, then the <mark class="k">resolution</mark>, how things change.</li></ol>
<p>Her example: a company making <b>plant-based proteins</b>. It opened with the water and carbon cost of milk, then showed how its scientists get plants to produce animal-like proteins, and how a small crop could give a lot of cheese.</p>
<h3>Step 3 · Face your weaknesses</h3>
<p>A missing team member, strong competition, something never done before: do <b>not</b> hide it, because the audience will notice. Name the problem, then say <b>what you will do about it</b>. Being open about strengths <b>and</b> weaknesses inspires <mark class="k">confidence</mark>.</p>`},
{id:'voc2',title:'Vocabulary: pitching and investing',html:`
<div class="tbl"><table><thead><tr><th>Word</th><th>Meaning</th></tr></thead><tbody>
<tr><td><mark class="k">to pitch / a pitch</mark></td><td>to present an idea in order to persuade people to support it</td></tr>
<tr><td><mark class="k">a pitch deck</mark></td><td>the slides that support a pitch</td></tr>
<tr><td><mark class="k">an angel investor</mark>, a business angel</td><td>a person who puts their own money into a young company</td></tr>
<tr><td><mark class="k">a venture capitalist (VC)</mark></td><td>an investor who finances start-ups with high growth potential, usually for a share of the company</td></tr>
<tr><td><mark class="k">equity</mark></td><td>a share of the ownership of a company</td></tr>
<tr><td><mark class="k">a return</mark></td><td>the profit made on an investment</td></tr>
<tr><td><mark class="k">revenue</mark></td><td>the money a company takes in from its sales</td></tr>
<tr><td><mark class="k">customer loyalty</mark></td><td>when customers keep buying from the same brand</td></tr>
<tr><td><mark class="k">the audience</mark></td><td>the people you are speaking to</td></tr>
<tr><td><mark class="k">storytelling</mark></td><td>using a story to get a message across</td></tr>
<tr><td><mark class="k">sustainable</mark></td><td>that can last without harming the environment</td></tr>
<tr><td><mark class="k">a weakness</mark></td><td>a weak point (opposite: a strength)</td></tr></tbody></table></div>
<div class="box plus"><b class="t">Complement · angel or VC?</b>CONT1 is addressed to <b>business angels</b>, who invest their <b>own</b> money. A venture capitalist manages a <b>fund</b>, mostly with other people’s money, and usually invests later and larger amounts.</div>
<div class="box piege"><b class="t">Revenue is not profit</b><b>Revenue</b> (also <b>turnover</b> in British English) = le chiffre d’affaires. <b>Profit</b> = what remains after the costs.</div>`},
{id:'fab',title:'Slide 2: FAB or Problem–Solution',html:`
<div class="box piege"><b class="t">Attention · class material missing</b>The guidelines say “see pitching techniques in class”, but those slides are not on MyCourses. This section is a <b>Complement</b> based on the usual definitions. Check it against your class notes.</div>
<div class="def"><b>FAB</b>: <mark class="k">Feature</mark> (what it <b>is</b> or has) → <mark class="k">Advantage</mark> (what it <b>does</b> better) → <mark class="k">Benefit</mark> (what the customer <b>gains</b>).</div>
<div class="tbl"><table><thead><tr><th></th><th>Question</th><th>Example: a water bottle with a filter</th></tr></thead><tbody>
<tr><td><b>Feature</b></td><td>What does it have?</td><td>It has a built-in filter.</td></tr>
<tr><td><b>Advantage</b></td><td>So what does it do?</td><td>It makes tap water clean in seconds.</td></tr>
<tr><td><b>Benefit</b></td><td>What’s in it for me?</td><td>You stop buying plastic bottles, so you save money.</td></tr></tbody></table></div>
<p><b>Problem–Solution</b> is simpler: one side of the slide shows the <b>problem</b> (who has it, how serious it is), the other shows your <b>solution</b> and the result.</p>
<div class="box retenir"><b class="t">Which one?</b>Choose <b>Problem–Solution</b> if people already feel the pain. Choose <b>FAB</b> if the product is new enough to need explaining. To find the benefit, take a feature and ask “<b>so what?</b>” until the answer is about the customer.</div>`},
{id:'cont1',title:'CONT1: the 90-second pitch video (15%)',html:`
<p><b>The situation</b>: a TV show, <i>Angels Invest</i>, is looking for inventors to pitch to business angels. You have a revolutionary product but no money. You send a video to be selected.</p>
<ul><li><b>Individual</b> work, video of about <mark class="k">90 seconds</mark>.</li><li>An <b>innovative product</b> that is <b>not yet well known</b> and that you believe is revolutionary.</li><li>A pitch deck of <mark class="k">2 slides</mark>: slide 1 shows the <b>product</b>, slide 2 shows <b>FAB or Problem–Solution</b>. Key words, images, key figures, and creativity.</li><li>You are <b>visible the whole time</b>, <b>standing up</b>, next to the big screen.</li><li><b>No notes</b>, and no reading from a computer screen.</li><li>You must watch the videos on MyCourses before you can upload yours.</li></ul>
<h3>How it is marked (20 points)</h3>
<div class="tbl"><table><thead><tr><th>Criterion</th><th>Points</th><th>What the teacher looks at</th></tr></thead><tbody>
<tr><td>Grammar and vocabulary</td><td>5</td><td>correct forms, appropriate words</td></tr>
<tr><td>Discourse management</td><td>5</td><td>content, organisation, <b>linking words</b></td></tr>
<tr><td>Pronunciation</td><td>5</td><td><b>-s</b> and <b>-ed</b> endings, word and sentence stress, intonation, easy to understand</td></tr>
<tr><td>Communicative achievement</td><td>5</td><td>persuasion, energy, body language, pitch deck, video quality and lighting, <b>not reading</b></td></tr></tbody></table></div>
<div class="box piege"><b class="t">Late work</b>The TV advert says late videos “will not be considered”, but that is part of the story. The real rule: <b>half the grade up to 48 hours late, then 0</b>.</div>`},
{id:'lang',title:'Useful language and a model pitch',html:`
<div class="box plus"><b class="t">Complement</b>These phrases and the model are suggestions, not course material.</div>
<div class="tbl"><table><thead><tr><th>Step</th><th>Phrases</th></tr></thead><tbody>
<tr><td>Hook</td><td>Did you know that…? · Imagine… · What if you could…?</td></tr>
<tr><td>Problem</td><td>The problem is that… · Every year, … · Until now, the only option has been…</td></tr>
<tr><td>Solution</td><td>That’s why I created… · Unlike existing products, … · It works by + <b>-ing</b></td></tr>
<tr><td>Benefits</td><td>which means that… · so you can… · As a result, …</td></tr>
<tr><td>Weakness</td><td>You may be wondering… · The biggest challenge is… Here is how we will deal with it.</td></tr>
<tr><td>Ask</td><td>We are looking for… in return for… · Join us now, before…</td></tr></tbody></table></div>
${SOL('Model pitch: FreshLid (invented product and figures)',`<p><b>[Hook]</b> Think about your fridge. What will you throw away this week?</p>
<p><b>[Problem]</b> Most of us cook too much, put the leftovers in a box, and forget them. Three days later, we look at the box and ask the same question: is it still safe? We are not sure, so we throw it away. We waste good food, and we waste money. The date on the packet doesn’t help, because once the packet is open, it means nothing.</p>
<p><b>[Solution]</b> That’s why I created FreshLid. It’s a lid that fits the boxes you already own. A small sensor inside measures the gases that food releases when it starts to go bad. A light on top turns from green to orange, and then to red.</p>
<p><b>[Benefits]</b> There’s no app and nothing to scan, which means that the whole family can use it. As a result, you eat what you buy, and you save money every month.</p>
<p><b>[Weakness]</b> You may be wondering about the price of the sensor. Today, it’s our biggest challenge. We have already found a partner who can halve the cost if we order ten thousand units.</p>
<p><b>[Ask]</b> And that’s where you come in. We’re looking for fifty thousand euros in return for ten per cent of the company. Every kitchen will have one of these. The only question is whether you’ll be part of it.</p>`)}`}
],
diagrams:`
<div class="dg"><h3>A good idea is a network</h3><p class="hint">Four stories, one message: ideas need time and other people.</p>
<div class="bz-grid"><div class="bz-card"><span class="en">coffeehouse</span><b>mix people</b>different backgrounds, sharp minds</div><div class="bz-card"><span class="en">NeoNurture</span><b>recombine</b>an incubator made of car parts</div><div class="bz-card"><span class="en">Darwin</span><b>wait</b>the slow hunch</div><div class="bz-card"><span class="en">GPS</span><b>open up</b>from submarines to cafés</div></div></div>
<div class="dg"><h3>The three steps of a pitch that creates FOMO</h3><p class="hint">Mar Hershenson’s method.</p>
<ol class="steps"><li><b>Know your audience</b><small>what do they care about?</small></li><li><b>Tell a hero’s journey</b><small>world → conflict → hero → change</small></li><li><b>Face your weaknesses</b><small>name the problem, give the plan</small></li></ol></div>
<div class="dg"><h3>From feature to benefit</h3><p class="hint">Ask “so what?” at each arrow. (Complement)</p>
<div class="ipo"><div class="node"><b>Feature</b><small>what it has</small></div><div class="arrow">→</div><div class="node acc"><b>Advantage</b><small>what it does better</small></div><div class="arrow">→</div><div class="node dark"><b>Benefit</b><small>what the customer gains</small></div></div></div>`,
extraTabs:[
EFB2.PITCH(),
TRI([
{title:'Which story from the talk?',cats:['Coffeehouse','NeoNurture','Darwin','GPS'],items:[
 {t:'A stimulant replaces a depressant',c:0},{t:'Headlights keep a baby warm',c:1},{t:'Notebooks contradict the “flash” of inspiration',c:2},{t:'It starts with a conversation over lunch in 1957',c:3},{t:'People from different fields share a room',c:0},{t:'A military need becomes an everyday tool',c:3},{t:'The slow hunch',c:2,w:'His notebooks show he had the theory months earlier.'},{t:'Local people can repair it',c:1}]},
{title:'What matters most to this audience?',cats:['Venture capitalist','Philanthropist','Your own company'],items:[
 {t:'A very large market',c:0},{t:'Lasting social impact',c:1},{t:'A high return on investment',c:0},{t:'Reaching this year’s internal goals',c:2},{t:'Better lives for a community',c:1},{t:'More loyalty from our current customers',c:2}]},
{title:'Feature, advantage or benefit?',cats:['Feature','Advantage','Benefit'],items:[
 {t:'The backpack has a solar panel.',c:0},{t:'It charges your phone while you walk.',c:1},{t:'You are never stuck with a dead phone.',c:2},{t:'The lamp has a motion sensor.',c:0},{t:'It switches off when the room is empty.',c:1},{t:'You pay less for electricity.',c:2}]}
],'Sorting & matching'),
EFB.GAP([
{title:'Ideas and innovation',bank:['breakthrough','expertise','hunch','network','pattern','research'],items:[
 {s:'I can’t prove it, but I have a ___ that this product will sell.',a:['hunch']},{s:'After ten years of work, the team finally made a ___.',a:['breakthrough']},{s:'Coffeehouses brought together people with different ___.',a:['expertise']},{s:'He noticed the same ___ in cities, reefs and offices.',a:['pattern']},{s:'They have done a lot of ___ into batteries.',a:['research'],w:'uncountable: no plural'},{s:'An idea is not a single flash; it is a ___.',a:['network']}]},
{title:'Pitching to investors',bank:['audience','equity','loyalty','missing out','return','sustainable','weaknesses'],items:[
 {s:'Know your ___: what do they care about?',a:['audience']},{s:'FOMO is the fear of ___.',a:['missing out']},{s:'The angel offered €50,000 for 10% ___.',a:['equity']},{s:'Investors expect a high ___ on their money.',a:['return']},{s:'Don’t hide your ___: explain how you will deal with them.',a:['weaknesses']},{s:'Good service builds customer ___.',a:['loyalty']},{s:'The packaging is ___: it can be reused for years.',a:['sustainable']}]},
{title:'Linking words for your pitch',bank:['as a result','because','that’s why','unlike','which means that'],items:[
 {s:'People throw food away ___ they are not sure it is safe.',a:['because']},{s:'Nobody had solved this problem. ___ I created FreshLid.',a:['that’s why|that is why']},{s:'___ existing products, it needs no app.',a:['unlike']},{s:'It has no app, ___ children can use it too.',a:['which means that|which means']},{s:'You waste less. ___, you save money.',a:['as a result']}]}
]),
APPTAB('The exam includes one written expression question on one of the modules. The wording is not known: these two questions are examples, and the answers are suggestions.',`
<h3 class="ex-h">1. “Great ideas come from lonely geniuses.” Do you agree?</h3>
${SOL('Suggested answer',`<p>We often imagine an inventor alone in a room, waiting for a flash of inspiration. I disagree with this picture, for two reasons.</p><p>First, ideas need other people. According to Steven Johnson, an idea is a network. In the seventeenth century, English coffeehouses brought together people with different expertise, and this mix helped new ideas to appear. In the same way, Kevin Dunbar’s research shows that most scientific breakthroughs happen in meetings rather than alone at a microscope.</p><p>Second, ideas need time. Darwin described his theory as a sudden discovery, but his notebooks prove that he had been working on it for months. Johnson calls this a slow hunch.</p><p>Of course, talent and concentration still matter. However, a company that wants to innovate should connect its employees and give them time, instead of waiting for a genius.</p>`)}
<h3 class="ex-h">2. Explain how to prepare a successful pitch to an investor.</h3>
${SOL('Suggested answer',`<p>A successful pitch makes investors afraid of missing out. To achieve this, I would follow three steps.</p><p>To begin with, I would study my audience. A venture capitalist is looking for a large market and a high return, whereas a philanthropist cares about social impact. The same speech cannot convince both.</p><p>Then, I would tell a story. I would describe the current situation, show the problem that existing products do not solve, and introduce my product as the hero.</p><p>Finally, I would talk about my weaknesses openly. If my team has no engineer, for example, investors will notice. It is better to mention it and explain my plan, because honesty inspires confidence.</p>`)}`)
]
};
(function(){
const F=window.FICHE;
F.flashcards=[
{tag:'Ideas',q:'What is an idea, for Steven Johnson?',a:'A <b>network</b>: a new combination of existing elements.'},
{tag:'Ideas',q:'What is a “slow hunch”?',a:'An idea that takes a <b>long time</b> to develop, often for years in the background.'},
{tag:'Ideas',q:'What is a “liquid network”?',a:'An environment where different people and ideas <b>meet and mix freely</b>.'},
{tag:'Ideas',q:'Why did coffee help innovation in England?',a:'It replaced alcohol: a <b>stimulant</b> instead of a <b>depressant</b>.'},
{tag:'Ideas',q:'The Grand Café, Oxford: which date and which record?',a:'<b>1650</b>, the first coffeehouse in <b>England</b> (not in Europe).'},
{tag:'Ideas',q:'What is NeoNurture made of, and why?',a:'<b>Car parts</b>, because local people already know how to repair cars.'},
{tag:'Ideas',q:'What did Kevin Dunbar discover?',a:'Most breakthroughs happen in <b>lab meetings</b>, not alone at the microscope.'},
{tag:'Ideas',q:'What do Darwin’s notebooks show?',a:'He had his theory <b>months before</b> the “flash” he remembered.'},
{tag:'Ideas',q:'How did GPS begin?',a:'In 1957, two researchers tracked <b>Sputnik</b>. Then the question was reversed: find a position on the ground.'},
{tag:'Ideas',q:'Complete: “Chance favours…”',a:'“…the <b>connected mind</b>.”'},
{tag:'Words',q:'a breakthrough',a:'an important discovery after a long effort (une percée)'},
{tag:'Words',q:'expertise',a:'special knowledge or skill (uncountable)'},
{tag:'Words',q:'an experiment ≠ experience',a:'<b>an experiment</b> = a scientific test · <b>experience</b> = what you have lived and learnt'},
{tag:'Words',q:'intellectual property',a:'legal rights over creations of the mind: patents, trademarks, copyright'},
{tag:'Pitch',q:'What does FOMO mean?',a:'<b>Fear of missing out</b>: the feeling that you will miss an opportunity.'},
{tag:'Pitch',q:'The three steps of Mar Hershenson’s method?',a:'Know your <b>audience</b> · tell a <b>hero’s journey</b> · face your <b>weaknesses</b>.'},
{tag:'Pitch',q:'The three acts of the hero’s journey?',a:'The hero’s <b>world</b> (status quo) · <b>tension</b> and conflict · the <b>hero</b> steps in and things change.'},
{tag:'Pitch',q:'What do you show a venture capitalist?',a:'A huge <b>market opportunity</b> and a high <b>return</b>.'},
{tag:'Pitch',q:'What do you show a philanthropist?',a:'A lasting <b>social impact</b>.'},
{tag:'Pitch',q:'What should you do with a weakness?',a:'Say it openly, then explain <b>what you will do about it</b>.'},
{tag:'Words',q:'equity',a:'a share of the ownership of a company'},
{tag:'Words',q:'revenue ≠ profit',a:'<b>revenue</b> = money from sales · <b>profit</b> = what is left after costs'},
{tag:'Words',q:'an angel investor',a:'a person who puts their <b>own</b> money into a young company'},
{tag:'Words',q:'sustainable',a:'that can last without harming the environment'},
{tag:'FAB',q:'What does FAB stand for?',a:'<b>Feature</b> (has) · <b>Advantage</b> (does) · <b>Benefit</b> (customer gains).'},
{tag:'CONT1',q:'What goes on the two slides?',a:'Slide 1: the <b>product</b>. Slide 2: <b>FAB or Problem–Solution</b>.'},
{tag:'CONT1',q:'How long is the video, and how do you stand?',a:'About <b>90 seconds</b>, <b>standing up</b>, visible at all times, no notes.'},
{tag:'CONT1',q:'What are the four marking criteria?',a:'Grammar and vocabulary · discourse management · pronunciation · communicative achievement (<b>5 points each</b>).'}];
const Q=(q,o,a,e)=>({q,o,a,e});
const S=[
{name:'Part 1',desc:'Where good ideas come from',q:[
Q('According to Steven Johnson, an idea is best described as:',['a flash of light','a network','a personal gift','a business secret'],1,'A new combination of connected elements.'),
Q('What changed when coffee and tea replaced alcohol during the day?',['People slept less at night','Drinks became much cheaper','People became more alert','Water became safe to drink at last'],2,'A stimulant replaced a depressant.'),
Q('Why was the coffeehouse good for innovation?',['It was reserved for scientists and scholars','It mixed people from different backgrounds','It offered silence for individual work','It was financed by the University'],1,'Ideas from different fields could meet.'),
Q('The NeoNurture incubator was made of car parts because:',['local people could repair it','car makers gave them for free','hospitals had no electricity','the parts looked more modern'],0,'Expensive incubators stopped working when nobody could fix them.'),
Q('In Kevin Dunbar’s study, where did most breakthroughs happen?',['Alone at the microscope','At home, late in the evening','In the weekly lab meeting','During international conferences abroad'],2,'When researchers shared data and mistakes.'),
Q('What does Darwin’s case illustrate?',['The liquid network','The slow hunch','Intellectual property','The open platform'],1,'His notebooks show the theory was there months earlier.'),
Q('GPS was first developed to:',['guide tourists in cities','find cafés and restaurants nearby','help submarines know their position','track the weather across the oceans'],2,'The need was military; everyday uses came later.'),
Q('“Chance favours the ___ mind.”',['prepared','connected','open','curious'],1,'Johnson’s closing line. “Prepared” is Louis Pasteur’s original version.')]},
{name:'Part 2',desc:'Pitching and investing',q:[
Q('What is FOMO?',['A type of investor','A financing method','The fear of missing out','A model with four steps for a pitch deck'],2,'It makes the audience want to join.'),
Q('Who is most interested in a very large market?',['A philanthropist','A venture capitalist','A volunteer','A non-profit organisation'],1,'They look for high returns.'),
Q('In a hero’s journey pitch, what comes just after the hero’s world?',['The price of the product','The tension and conflict','The team’s qualifications','The final request for money'],1,'The problems that existing solutions do not solve.'),
Q('Your team has no engineer. In your pitch, you should:',['hope that nobody notices it','apologise several times for it','mention it and explain your plan','change the subject if they ask'],2,'Openness inspires confidence.'),
Q('What is “equity”?',['A share of ownership','A bank loan','A fair price','A yearly tax on profits'],0,'Angels often invest in return for equity.'),
Q('“Revenue” means:',['the profit after all costs','the money from sales','the salary of the manager','the value of the shares'],1,'Not to be confused with profit.'),
Q('The best way to start preparing a pitch is to think about:',['your voice','your slides','your nerves','your audience'],3,'The pitch should face outwards.'),
Q('In the plant-based protein example, the pitch opened with:',['the founder’s childhood','the environmental cost of milk','a tasting of the new cheese','the financial results of the year'],1,'Water use and carbon emissions.')]},
{name:'Part 3',desc:'CONT1 and slide techniques',q:[
Q('How long should the CONT1 video be?',['60 seconds','About 90 seconds','3 minutes','5 minutes at most'],1,'Approximately 90 seconds.'),
Q('How many slides does the pitch deck have?',['1','2','5','As many as you like'],1,'Slide 1: product. Slide 2: FAB or Problem–Solution.'),
Q('Which product should you choose?',['A famous product that everyone uses','An innovative product, not yet well known','A product sold only in France','Any product, if your family already makes it'],1,'It must be innovative and not yet well known.'),
Q('Which of these is allowed?',['Sitting at your desk','Reading from your screen','Standing next to the slides','Using small notecards'],2,'You must stand, be visible, and not read.'),
Q('“It has a built-in filter” is:',['a feature','an advantage','a benefit','a problem'],0,'It says what the product has.'),
Q('Which sentence is a benefit?',['It weighs 200 grams.','It folds in two seconds.','It is made of aluminium.','You arrive at work relaxed.'],3,'A benefit is what the customer gains.'),
Q('Using linking words helps you mainly with:',['pronunciation','discourse management','video quality and lighting','body language'],1,'Content, organisation, linking words: 5 points.'),
Q('What happens if you upload the video three days late?',['You lose 2 points','You get half the grade','You get 0','You must do it again in front of the class'],2,'Half the grade up to 48 hours, then 0.')]}];
const FINAL=[
Q('A “hunch” is:',['a proven fact','an instinct','a contract','a short break'],1,''),
Q('Which word means an important discovery after a long effort?',['breakthrough','background','breakdown','feedback'],0,''),
Q('Choose the correct sentence.',['They did many researches.','They made a research.','They did a lot of research.','They did several research about it.'],2,'Research is uncountable.'),
Q('Google’s 20% time was a way to:',['reduce working hours','pay engineers a bonus','support slow hunches','control every project'],2,'Engineers could work on their own projects.'),
Q('Where was the Grand Café presented as the first coffeehouse?',['In Europe','In England','In London','In the world'],1,'Oxford, 1650.'),
Q('Johnson thinks companies should worry less about ___ ideas and more about connecting them.',['protecting','funding','writing down','testing'],0,''),
Q('The “status quo” is:',['the final result','the current situation','the main competitor','the best solution'],1,''),
Q('A business angel usually invests:',['public money','the bank’s money','their own money','the customers’ money'],2,''),
Q('“Sustainable” packaging:',['is very cheap to print','protects the environment','can only be used once','attracts young customers'],1,''),
Q('Which phrase introduces a solution?',['That’s why I created…','Did you know that…?','The problem is that…','You may be wondering…'],0,''),
Q('Which phrase introduces a weakness honestly?',['Imagine a world where…','As a result, you save…','The biggest challenge is…','Join us now, before…'],2,''),
Q('It works by ___ the air in the room.',['clean','cleans','to clean','cleaning'],3,'Preposition + -ing.'),
Q('In FAB, the A stands for:',['audience','advantage','ambition','action'],1,''),
Q('Pitching to your own company, you should show how the project helps:',['the decision-makers’ goals','your personal holidays','a competitor’s image','the neighbours of the office'],0,''),
Q('How many points is pronunciation worth in CONT1?',['2','5','10','15'],1,'Four criteria, 5 points each.')];
window.__SERIES=EFB2.series(S,FINAL,'The whole module');
F.qcm=FINAL;
})();
return window.FICHE;})();F.ess=ESS["efbii-2"]||null;F.essMeta={"course":"English for Business S2","label":"Module 2","title":"New Product Development & Innovation"};F.nb=NB["efbii-2"]||null;F.qcmSeries=window.__SERIES;F.mixName="Random mix";return F;};

/* ================= Module 3 ================= */
CH["efbii-3"]=function(){const F=(function(){window.__SC=undefined;window.__TRI=undefined;window.FICHE=undefined;window.__SERIES=undefined;
window.FICHE={id:'efb23',
sections:[
{id:'brand',title:'10,000 years of branding (video module)',html:`
<p>Big Think video by <b>Debbie Millman</b>, brand designer, chair of the Master’s in Branding at the School of Visual Arts (New York) and host of the podcast <i>Design Matters</i>.</p>
<div class="def">For her, design and <b>branding</b> are a <mark class="k">non-verbal</mark> way of telling others <b>who we are, what we believe in and what matters to us</b>.</div>
<h3>Three periods</h3>
<div class="tbl"><table><thead><tr><th>Period</th><th>Model</th><th>Who creates the brands?</th></tr></thead><tbody>
<tr><td>From about <b>10,000 years ago</b></td><td><mark class="k">bottom-up</mark></td><td>People create symbols to share their beliefs, for each other and for free.</td></tr>
<tr><td>The last <b>250 years</b> or so</td><td><mark class="k">top-down</mark></td><td><b>Corporations</b> use the same behaviour to make their products recognised.</td></tr>
<tr><td>The last <b>10 years</b> or so</td><td>back to <mark class="k">bottom-up</mark></td><td>Communities and movements build brands again.</td></tr></tbody></table></div>
<p>Religions, political platforms and sugar-free drinks all use branding for the same purpose: to build <mark class="k">consensus</mark> and <mark class="k">recognition</mark>.</p>
<h3>What consumers want now</h3>
<p>People used to react to a new shape, form or flavour. Today they look at <b>what a company stands for</b>. They have more power, which she calls the <mark class="k">democratisation</mark> of branding. Branding is not only a tool of capitalism: it is also an expression of the human spirit.</p>`},
{id:'move',title:'When a movement works like a brand',html:`
<div class="tbl"><table><thead><tr><th>Example</th><th>What it shows</th></tr></thead><tbody>
<tr><td><b>Nike</b> and Colin Kaepernick</td><td>The brand took a position. There was anger at first, but it faded, and most people supported Nike in the long run.</td></tr>
<tr><td><b>Black Lives Matter</b></td><td>It has the elements of a brand: a <b>name</b>, a <b>hashtag</b>, a <b>website</b>, a <b>logo</b> and a strong <b>belief</b>. But it is a <b>movement</b>, which questions behaviour and pushes it to change.</td></tr>
<tr><td>The <b>pink pussy hat</b> and <b>#MeToo</b></td><td>Movements started by ordinary people changed what society accepts.</td></tr></tbody></table></div>
<h3>The two questions to ask before creating a brand</h3>
<ol><li><mark class="k">Why do we need it?</mark></li><li><mark class="k">What is the benefit?</mark> For a product, it may be money; for a movement, what it brings to humanity.</li></ol>
<div class="box retenir"><b class="t">How do you measure a brand’s success?</b>By <b>how many people believe in it</b>. Being recognised is not enough: the module marks as false the idea that a brand succeeds “regardless of support or belief”.</div>
<div class="box plus"><b class="t">Nuance</b>This is Debbie Millman’s point of view. Marketers also measure success with figures such as sales, market share and brand awareness.</div>`},
{id:'voc',title:'Vocabulary: branding and marketing',html:`
<div class="tbl"><table><thead><tr><th>Word</th><th>Meaning</th></tr></thead><tbody>
<tr><td><mark class="k">a brand / branding</mark></td><td>the identity of a product or organisation / building that identity (name, logo, message)</td></tr>
<tr><td><mark class="k">a logo</mark></td><td>the graphic sign that identifies a brand</td></tr>
<tr><td><mark class="k">a slogan</mark></td><td>a short, memorable phrase used in advertising</td></tr>
<tr><td><mark class="k">a consumer</mark></td><td>a person who buys goods or services for their own use</td></tr>
<tr><td><mark class="k">a corporation</mark></td><td>a large company, a legal entity separate from its owners</td></tr>
<tr><td><mark class="k">recognition</mark></td><td>when people can identify the brand</td></tr>
<tr><td><mark class="k">consensus</mark></td><td>general agreement in a group</td></tr>
<tr><td><mark class="k">a belief</mark> (plural: beliefs)</td><td>something you think is true</td></tr>
<tr><td><mark class="k">to stand for</mark></td><td>to represent, to defend (values)</td></tr>
<tr><td><mark class="k">a target market</mark></td><td>the group of customers you want to reach</td></tr>
<tr><td><mark class="k">a brand launch</mark></td><td>the moment a brand arrives on a market</td></tr>
<tr><td><mark class="k">a billboard</mark></td><td>a very large outdoor poster</td></tr></tbody></table></div>
<div class="box piege"><b class="t">Careful</b><b>a brand</b> = une marque, but <b>a mark</b> = une note or une trace. <b>behaviour</b> (UK) / <b>behavior</b> (US, used in the module). <b>An advertisement</b> (an ad, an advert) = une publicité; <b>advertising</b> = la publicité in general, uncountable. <b>Publicity</b> = media attention.</div>`},
{id:'cont2',title:'CONT2: the marketing & promotion proposal (21%)',html:`
<p><b>The situation</b>: you work for a <b>French marketing and advertising agency</b>. A company from the <b>UK or the US</b> wants to launch its product in <b>France</b>, where it is not widely available yet. You present your proposal to its international marketing team, and you compete with other agencies.</p>
<ul><li>Groups of <b>3 or 4</b>; <mark class="k">15 minutes for 3 students, 20 minutes for 4</mark>.</li><li>In the <b>final lesson</b> (session 9). Slides are compulsory. <b>No notes.</b></li><li>The <b>product is given</b>: the guidelines contain a link to a wheel that draws it.</li></ul>
<h3>The eight things the brief asks for</h3>
<ol><li>Good <b>knowledge</b> of the product and of the <b>state of the market</b> in France.</li><li>The <mark class="k">target market</mark>.</li><li>The <mark class="k">marketing mix</mark>: you have the Product, you choose <b>Price, Place and Promotion</b>.</li><li>The <b>promotional tools</b>, and how you will use them.</li><li>The <b>media</b>, with your reasons, showing that you understand the <b>French media</b>.</li><li>A new <mark class="k">slogan in English</mark> for the French market.</li><li>A <mark class="k">billboard</mark> for big cities.</li><li>A <mark class="k">TikTok-style promotional video</mark>.</li></ol>
<p>Also expected: a professional attitude, the marketing vocabulary learnt in class, visual ideas on the slides, a <b>sources</b> slide, and answers to <b>questions</b> at the end. The “Proposal checklist” tab follows this list.</p>`},
{id:'mix',title:'The marketing mix for a launch in France',html:`
<div class="box piege"><b class="t">Attention · class material missing</b>The brief names the marketing mix but the class slides are not on MyCourses. The questions below are a <b>Complement</b>. For the full theory, see your Business course on this site: <a href="#business-10">Chapter 10 (marketing mix, segmentation)</a> and <a href="#business-11">Chapter 11 (digital marketing)</a>.</div>
<div class="tbl"><table><thead><tr><th>P</th><th>Meaning</th><th>Questions for your proposal</th></tr></thead><tbody>
<tr><td><mark class="k">Product</mark></td><td>what you sell</td><td>Given to you. Does the taste, name or packaging need to change for France?</td></tr>
<tr><td><mark class="k">Price</mark></td><td>what customers pay</td><td>How much do French competitors cost? Premium, average or low price? Why?</td></tr>
<tr><td><mark class="k">Place</mark></td><td>where and how it is sold</td><td>Supermarkets, specialist shops, online? In which cities first?</td></tr>
<tr><td><mark class="k">Promotion</mark></td><td>how people hear about it</td><td>Which tools and media reach your target? With which message?</td></tr></tbody></table></div>
<h3>Promotional tools you can describe</h3>
<p><b>advertising</b> (TV, radio, press, outdoor, online) · <b>sales promotion</b> (discounts, free samples, a “buy one, get one free” offer) · <b>public relations</b> (press releases, events) · <b>sponsorship</b> · <b>direct marketing</b> (emails) · <b>influencer partnerships</b> · <b>point-of-sale</b> displays and tastings.</p>`},
{id:'fr',title:'Two French rules to know',html:`
<div class="box plus"><b class="t">Complement · not in the course material</b>General information to make your proposal credible. Check the details for your product.</div>
<ul><li><b>Your English slogan needs a translation.</b> Under the <b>Toubon law</b> (1994), advertising in France must be in French. A slogan in a foreign language is possible if a French translation appears with it, as easy to read as the original. Put it on your billboard: few groups will think of it.</li><li><b>Alcohol</b>: the <b>Évin law</b> (1991) strictly limits alcohol advertising. It is banned on television and in cinemas, for example. If you draw a drink with alcohol, your media plan changes completely.</li></ul>`},
{id:'lang',title:'Useful language for the proposal',html:`
<div class="box plus"><b class="t">Complement</b>Suggested phrases. For opening, signposting and closing, see <a href="#efb-1">Module 1 of S1 (Presentations)</a>.</div>
<div class="tbl"><table><thead><tr><th>To…</th><th>Say</th></tr></thead><tbody>
<tr><td>present the market</td><td>The French market is worth… · The main competitors are… · There is a gap in the market for…</td></tr>
<tr><td>define the target</td><td>We recommend targeting… · Our typical customer is a…, aged…, who…</td></tr>
<tr><td>justify a price</td><td>We suggest positioning the product as… · At €…, it would be slightly more expensive than…, because…</td></tr>
<tr><td>choose the media</td><td>We have chosen… because it reaches… · This would allow us to…</td></tr>
<tr><td>show the billboard</td><td>As you can see, … · The slogan plays on the idea of…</td></tr>
<tr><td>convince</td><td>What makes our proposal different is… · We are confident that…</td></tr>
<tr><td>handle a question</td><td>That’s a good point. · Let me go back to the slide on… · We don’t have that figure today, but we can send it to you.</td></tr></tbody></table></div>
<div class="box piege"><b class="t">Grammar that marks you out</b><b>suggest / recommend + -ing</b>: “We suggest <b>launching</b> in Paris”, not “We suggest you to launch”. <b>Would</b> is the natural form for a proposal: “The campaign <b>would</b> start in May.”</div>`}
],
diagrams:`
<div class="dg"><h3>Who builds brands?</h3><p class="hint">Debbie Millman’s three periods.</p>
<div class="ipo"><div class="node"><b>Bottom-up</b><small>from 10,000 years ago · people, for free, to share beliefs</small></div><div class="arrow">→</div><div class="node dark"><b>Top-down</b><small>last 250 years · corporations, to be recognised</small></div><div class="arrow">→</div><div class="node acc"><b>Bottom-up again</b><small>last 10 years · communities and movements</small></div></div></div>
<div class="dg"><h3>The logic of the CONT2 proposal</h3><p class="hint">Each step justifies the next one. The order is a suggestion.</p>
<ol class="steps"><li><b>Market</b><small>product, competitors, state of the French market</small></li><li><b>Target</b><small>who will buy it first?</small></li><li><b>Mix</b><small>price, place, promotion</small></li><li><b>Tools and media</b><small>how, where, why</small></li><li><b>Creation</b><small>slogan, billboard, TikTok-style video</small></li><li><b>Close</b><small>why us, sources, questions</small></li></ol></div>
<div class="dg"><h3>The marketing mix</h3><p class="hint">In CONT2, the first P is given and you decide the other three.</p>
<div class="bz-grid"><div class="bz-card"><span class="en">given</span><b>Product</b>what you sell</div><div class="bz-card"><span class="en">your choice</span><b>Price</b>what they pay</div><div class="bz-card"><span class="en">your choice</span><b>Place</b>where it is sold</div><div class="bz-card"><span class="en">your choice</span><b>Promotion</b>how they hear about it</div></div></div>`,
extraTabs:[
EFB2.CHECK('cont2','Proposal checklist','Tick each item when your group has finished it. The first two lists come from the assignment guidelines and the welcome slides; the last one is a Complement. Your ticks stay on this device.',[
['Content asked for in the brief',[['We can explain the product and its home market'],['We have figures on the French market','with a source for each figure'],['Our target market is defined'],['Price, with a comparison to competitors'],['Place: shops, online, cities'],['Promotion: every tool is described, with how it is used'],['Media are chosen and justified for France'],['A new slogan in English'],['A billboard'],['A TikTok-style video']]],
['Presentation rules',[['Slides sent to the teacher before the session'],['A slide with all our sources'],['15 minutes for 3 students, 20 minutes for 4','timed at least once'],['Nobody uses notes'],['Everybody can answer questions on every part']]],
['Details that make a difference',[['A French translation of the slogan on the billboard','Toubon law'],['Speaking time shared equally'],['The video plays on the classroom computer','and we have a copy on a USB key'],['Marketing vocabulary from class used in every part']]]]),
TRI([
{title:'Bottom-up or top-down?',cats:['Bottom-up','Top-down'],items:[
 {t:'Prehistoric symbols shared for free',c:0},{t:'A corporation imposes its logo worldwide',c:1},{t:'#MeToo',c:0},{t:'A drinks company launches a campaign',c:1},{t:'People knit pink hats for a march',c:0}]},
{title:'Which P of the marketing mix?',cats:['Product','Price','Place','Promotion'],items:[
 {t:'A smaller pack for the French market',c:0},{t:'€3.50, slightly above competitors',c:1},{t:'Sold in organic shops first',c:2},{t:'A billboard in the metro',c:3},{t:'A 20% launch discount',c:3,w:'A temporary discount is a sales promotion. The usual price belongs to Price.'},{t:'Available on the brand’s website',c:2},{t:'Free samples at the station',c:3}]},
{title:'Which promotional tool?',cats:['Advertising','Sales promotion','Public relations','Sponsorship'],items:[
 {t:'A 30-second TV spot',c:0},{t:'Buy one, get one free',c:1},{t:'A press release about the launch',c:2},{t:'The logo on a football shirt',c:3},{t:'A poster at a bus stop',c:0},{t:'Free samples in a supermarket',c:1}]}
],'Sorting & matching'),
EFB.GAP([
{title:'Branding',bank:['beliefs','bottom-up','consensus','corporations','logo','recognition','stands for'],items:[
 {s:'Consumers want to know what a company ___.',a:['stands for']},{s:'Early symbols expressed people’s ___.',a:['beliefs']},{s:'For 250 years, ___ controlled branding.',a:['corporations']},{s:'A movement created by ordinary people is a ___ brand.',a:['bottom-up|bottom up']},{s:'The ___ is the graphic sign of the brand.',a:['logo']},{s:'After a long discussion, the team reached a ___.',a:['consensus']},{s:'The campaign increased brand ___.',a:['recognition']}]},
{title:'The proposal',bank:['billboard','launch','mix','slogan','target'],items:[
 {s:'Our ___ market is students aged 18 to 25.',a:['target']},{s:'The marketing ___ has four elements.',a:['mix']},{s:'We will put a giant ___ in the centre of Lyon.',a:['billboard']},{s:'The ___ must be short and easy to remember.',a:['slogan']},{s:'The brand ___ is planned for September.',a:['launch']}]},
{title:'Put the verb in the right form',items:[
 {s:'We suggest ___ (start) in Paris.',a:['starting']},{s:'We recommend ___ (use) short videos.',a:['using']},{s:'This campaign would ___ (allow) us to reach young adults.',a:['allow']},{s:'We are confident of ___ (reach) our goal.',a:['reaching']},{s:'People are more interested in ___ (know) what a brand believes.',a:['knowing']}]}
]),
APPTAB('The exam includes one written expression question on one of the modules. The wording is not known: these two questions are examples, and the answers are suggestions.',`
<h3 class="ex-h">1. Should brands take a position on social issues?</h3>
${SOL('Suggested answer',`<p>Today, many consumers want to know what a company stands for before they buy its products. In my opinion, brands can take a position, but only under certain conditions.</p><p>On the one hand, it can strengthen a brand. When Nike supported Colin Kaepernick, some customers were angry at first. However, according to Debbie Millman, most people supported the company in the long run, because its action showed its values.</p><p>On the other hand, a position must be sincere. If a company talks about equality but does not respect its own employees, consumers will notice, and it will lose their trust.</p><p>To conclude, I believe that brands should speak only when their behaviour matches their message. If they do not have a clear answer to the question “why?”, it is better to stay silent.</p>`)}
<h3 class="ex-h">2. A British biscuit company wants to enter the French market. What would you advise?</h3>
${SOL('Suggested answer',`<p>I would advise the company to begin with a study of the market. French consumers already have many biscuits to choose from, so the brand needs a clear difference.</p><p>First, I would target young adults who travel and are curious about British food. Second, I would recommend a price slightly above the average, in order to present the biscuits as a treat. As for the place, I would suggest starting in a few big cities and online before entering supermarkets all over the country.</p><p>Finally, the promotion should let people taste the product. Free samples in stations and short videos on social media would create interest quickly. The slogan could stay in English, with a French translation, to keep a British identity.</p>`)}`)
]
};
(function(){
const F=window.FICHE;
F.flashcards=[
{tag:'Branding',q:'What do design and branding do, for Debbie Millman?',a:'They tell others, <b>without words</b>, who we are and what we believe in.'},
{tag:'Branding',q:'When did humans start creating symbols, according to the video?',a:'About <b>10,000 years ago</b>.'},
{tag:'Branding',q:'What is “bottom-up” branding?',a:'Brands created <b>by people, for people</b>, starting from the community.'},
{tag:'Branding',q:'What is “top-down” branding?',a:'Brands created and controlled by <b>corporations</b> (about 250 years).'},
{tag:'Branding',q:'What has changed in the last ten years?',a:'The model is moving back from top-down to <b>bottom-up</b>.'},
{tag:'Branding',q:'What does “democratisation” of branding mean?',a:'Consumers have <b>more power</b>, and everyone can take part.'},
{tag:'Branding',q:'What does the Nike / Kaepernick example show?',a:'Taking a position can cause anger at first but win <b>long-term support</b>.'},
{tag:'Branding',q:'Why can Black Lives Matter be seen as a brand?',a:'It has a <b>name, hashtag, website, logo</b> and a strong <b>belief</b>.'},
{tag:'Branding',q:'The two questions to ask before creating a brand?',a:'<b>Why</b> do we need it? What is the <b>benefit</b>?'},
{tag:'Branding',q:'How do you measure a brand’s success, for Millman?',a:'By <b>how many people believe in it</b>.'},
{tag:'Words',q:'to stand for',a:'to represent, to defend (values)'},
{tag:'Words',q:'consensus',a:'general agreement in a group'},
{tag:'Words',q:'a corporation',a:'a large company, a legal entity separate from its owners'},
{tag:'Words',q:'a target market',a:'the group of customers you want to reach'},
{tag:'Words',q:'a billboard',a:'a very large outdoor poster (un panneau publicitaire)'},
{tag:'Words',q:'an advertisement ≠ advertising ≠ publicity',a:'one ad · the activity in general (uncountable) · attention from the media'},
{tag:'Words',q:'behaviour or behavior?',a:'<b>behaviour</b> in British English, <b>behavior</b> in American English'},
{tag:'Mix',q:'What are the four Ps?',a:'<b>Product, Price, Place, Promotion</b>.'},
{tag:'Mix',q:'In CONT2, which P is given to you?',a:'The <b>Product</b>. You decide the other three.'},
{tag:'Mix',q:'Name four promotional tools.',a:'Advertising, sales promotion, public relations, sponsorship (also direct marketing, influencers).'},
{tag:'CONT2',q:'Who are you, and who is the client?',a:'A <b>French agency</b>; a company from the <b>UK or the US</b>.'},
{tag:'CONT2',q:'How long is the presentation?',a:'<b>15 minutes</b> for 3 students, <b>20 minutes</b> for 4.'},
{tag:'CONT2',q:'Which three creations must you show?',a:'A <b>slogan</b> in English, a <b>billboard</b>, a <b>TikTok-style video</b>.'},
{tag:'CONT2',q:'When is it, and what is it worth?',a:'Final lesson (<b>session 9</b>), <b>21%</b> of the grade.'},
{tag:'France',q:'What must go with an English slogan in France?',a:'A <b>French translation</b> (Toubon law, 1994). Complement.'},
{tag:'Language',q:'We suggest ___ (launch) in Paris.',a:'<b>launching</b>: suggest / recommend + -ing'}];
const Q=(q,o,a,e)=>({q,o,a,e});
const S=[
{name:'Part 1',desc:'10,000 years of branding',q:[
Q('For Debbie Millman, branding is first of all a way to:',['raise the price of a product','signal who we are without words','hide the faults of a company','replace advertising on television'],1,'A non-verbal signal of identity and beliefs.'),
Q('How was branding 10,000 years ago?',['Top-down','Bottom-up','Paid for by companies','Reserved for kings and priests'],1,'Made by people, for each other, for free.'),
Q('Who made branding “top-down”?',['Artists','Corporations','Consumers','Religious leaders'],1,'Over the last 250 years or so.'),
Q('What do consumers look at more closely today?',['The shape of the bottle','The age of the company','What the company stands for','The number of shops in their city'],2,'Values matter more than small product differences.'),
Q('What happened after Nike supported Colin Kaepernick?',['The anger faded and most people backed Nike','Nike cancelled the campaign','Nike had to change its logo and its slogan','Nobody noticed'],0,'Anger first, support in the long run.'),
Q('Black Lives Matter is different from an ordinary brand because it:',['has no logo or website','sells no slogans','aims to change behaviour','was created by an agency'],2,'It uses the tools of a brand but works as a movement.'),
Q('Which question should come first when you create a brand?',['Why do we need it?','Which colour is best?','Who are our rivals?','How much will the logo cost?'],0,'Then: what is the benefit?'),
Q('According to the video, a brand is successful when:',['its logo is old','many people believe in it','its products are cheap','its advertising is everywhere'],1,'Belief, not just recognition.')]},
{name:'Part 2',desc:'Marketing vocabulary and the mix',q:[
Q('“Place” in the marketing mix refers to:',['the position of the logo','the country of origin','where the product is sold','the head office'],2,'Shops, online, regions.'),
Q('“Buy one, get one free” is:',['sponsorship','a sales promotion','public relations','a press release'],1,''),
Q('A target market is:',['the group you want to reach','a big shop in a city centre','a list of competitors','the total sales of a sector'],0,''),
Q('Which word is uncountable?',['advert','billboard','advertising','campaign'],2,'Advertising = the activity in general.'),
Q('“Consensus” means:',['a survey','a disagreement','a general agreement','a customer’s complaint'],2,''),
Q('Choose the correct sentence.',['We suggest to launch in May.','We suggest launching in May.','We suggest you to launch in May.','We are suggest launching in May.'],1,'suggest + -ing.'),
Q('A billboard is:',['a bill sent to a client','a large outdoor poster','a board of directors','a sign on a product'],1,''),
Q('A press release belongs to:',['public relations','sales promotion','direct marketing','sponsorship'],0,'')]},
{name:'Part 3',desc:'CONT2: the brief',q:[
Q('In CONT2, you play the role of:',['a British start-up','an American supermarket','a French marketing agency','a group of business angels'],2,''),
Q('Where does the product come from?',['France','The UK or the US','Any country in Europe','Your own imagination'],1,''),
Q('How long must a group of four speak?',['10 minutes','15 minutes','20 minutes','30 minutes'],2,'15 minutes for three students.'),
Q('Which element of the mix do you NOT have to decide?',['Product','Price','Place','Promotion'],0,'The product is given.'),
Q('In which language is the new slogan?',['French only','English','Both are forbidden','The language of your choice'],1,'The brief asks for a slogan in English.'),
Q('Which of these is required in the brief?',['A radio jingle','A TikTok-style video','A shop design','A printed catalogue'],1,'Also a slogan and a billboard.'),
Q('What will the teacher check in your slides?',['The sources','The font size','The number of photos','The colour of the logo'],0,'A sources slide is expected.'),
Q('When should the slides reach the teacher?',['During the presentation','The week after','Before the session','Only if there is a problem with the computer'],2,'To avoid delays and technical issues.')]}];
const FINAL=[
Q('“To stand for” something means:',['to represent it','to wait for it','to refuse it','to pay for it'],0,''),
Q('The modern return to bottom-up branding began roughly:',['250 years ago','50 years ago','10 years ago','10,000 years ago'],2,'According to the video.'),
Q('Which is a bottom-up example?',['A bank’s new logo','The pink pussy hat','A soft drink campaign','A car brand’s slogan'],1,''),
Q('The benefit of a movement, for Millman, is measured by what it brings to:',['shareholders','humanity','advertisers','the media'],1,''),
Q('Which verb form is correct? “The campaign ___ start in September if you accept.”',['would','will','did','has'],1,'First conditional: if + present, will.'),
Q('Setting a price slightly above competitors gives an image that is:',['premium','low-cost','average','temporary'],0,''),
Q('Free samples are a form of:',['sponsorship','advertising','sales promotion','public relations'],2,''),
Q('“Brand recognition” is when people:',['can identify the brand','work for the brand','criticise the brand','sell the brand'],0,''),
Q('American spelling of “comportement”:',['behaviour','behavior','behaviur','behaver'],1,''),
Q('The French word “marque” (Nike, Apple) is:',['mark','brand','sign','label'],1,''),
Q('Under the Toubon law, an English slogan on a French billboard needs:',['a special tax','a French translation','the mayor’s approval','a smaller logo'],1,'Complement.'),
Q('Your proposal is presented to:',['French customers','business angels','the client’s marketing team','a TV audience watching at home'],2,''),
Q('CONT2 is worth:',['15%','21%','24%','30%'],1,''),
Q('“There is a gap in the market” means that:',['a need is not satisfied','the market has collapsed','prices are too different','the shops are too far away'],0,''),
Q('Which is the best reason for choosing a medium?',['It is the most expensive one','It reaches our target market','We use it ourselves','It has existed for a long time'],1,'The brief asks for reasons.')];
window.__SERIES=EFB2.series(S,FINAL,'The whole module');
F.qcm=FINAL;
})();
return window.FICHE;})();F.ess=ESS["efbii-3"]||null;F.essMeta={"course":"English for Business S2","label":"Module 3","title":"Marketing & Promotion"};F.nb=NB["efbii-3"]||null;F.qcmSeries=window.__SERIES;F.mixName="Random mix";return F;};

Object.assign(ESS,{
"efbii-0":{idea:"70% of the grade is decided <b>before</b> the final exam: grammar tests (24%), CONT2 (21%), CONT1 (15%) and participation (10%).",blocks:[
 {t:"Grade",k:"tab",head:["Assessment","Weight"],rows:[["Final exam (ENDT)","30%"],["3 grammar tests (EXERC1–3)","24%"],["CONT2 · group proposal","21%"],["CONT1 · pitch video","15%"],["Participation","10%"]]},
 {t:"Grammar tests",k:"def",items:[["Test 1 · lesson 3","passive (9–10), modals (11–14)"],["Test 2 · lesson 5","conditionals (17–18), phrasal verbs (22–23)"],["Test 3 · lesson 8","-ing or infinitive (19–20), make / do / have / get (25)"]]},
 {t:"Final exam",k:"list",items:["Grammar of the 13 self-study units","Vocabulary of the four modules","One written expression question on a module"]},
 {t:"Rules",k:"list",items:["CONT1 only on MyCourses, never by email","Late: half the grade up to 48 hours, then 0","CONT2: slides sent before the session, with sources","No notecards in S2 · late = absent · English only"]},
 {t:"AI",k:"list",items:["Useful to explore, question, summarise, outline","Risks: bias, errors, old information","Always proofread and verify"]},
 {t:"Attention",k:"trap",items:["Module 1, Module 4 and grammar: no material yet","Modules 2 and 3: class handouts missing","Dates in the documents are those of 2026"]}]},
"efbii-2":{idea:"Good ideas come from <b>connections and time</b>, not from a flash; to sell one, tell a <b>story</b> that makes the audience afraid of <b>missing out</b>.",blocks:[
 {t:"Where ideas come from",k:"def",items:[["Idea","a network, a new combination"],["Liquid network","a place where people and ideas mix"],["Slow hunch","an idea that takes a long time to develop"]]},
 {t:"The examples",k:"tab",head:["Story","Lesson"],rows:[["Coffeehouse, Oxford 1650","mix people, stay sharp"],["NeoNurture","recombine: car parts"],["Dunbar’s labs","ideas appear in meetings"],["Darwin","slow hunch"],["GPS, 1957","open platform, unplanned uses"]]},
 {t:"Pitch in 3 steps",k:"flow",items:["Know your audience","Hero’s journey: world, conflict, hero","Face your weaknesses"]},
 {t:"What to show",k:"def",items:[["Venture capitalist","market size, return"],["Philanthropist","social impact"],["Your company","loyalty, revenue, internal goals"]]},
 {t:"FAB (Complement)",k:"flow",items:["Feature: it has","Advantage: it does","Benefit: you gain"]},
 {t:"CONT1",k:"list",items:["Alone, 90 seconds, standing, no notes","2 slides: product, then FAB or Problem–Solution","Innovative product, not yet well known","4 criteria × 5 points: grammar, discourse, pronunciation, communication"]},
 {t:"Traps",k:"trap",items:["First coffeehouse in England, not in Europe","research: no plural","experiment ≠ experience","revenue ≠ profit"]}]},
"efbii-3":{idea:"Brands began with people, were taken over by corporations and are <b>going back to people</b>: to launch a product, start with <b>why</b> and with the <b>target</b>.",blocks:[
 {t:"Three periods of branding",k:"tab",head:["Period","Model"],rows:[["from 10,000 years ago","bottom-up"],["last 250 years","top-down (corporations)"],["last 10 years","bottom-up again"]]},
 {t:"Key ideas",k:"list",items:["Branding = saying who we are without words","Consumers look at what a company stands for","Two questions: why? what benefit?","Success = how many people believe in it"]},
 {t:"Examples",k:"def",items:[["Nike / Kaepernick","anger, then long-term support"],["Black Lives Matter","tools of a brand, aims of a movement"],["#MeToo, pink pussy hat","grassroots change"]]},
 {t:"Marketing mix",k:"def",items:[["Product","given in CONT2"],["Price","compared with competitors"],["Place","shops, online, cities"],["Promotion","tools, media, message"]]},
 {t:"CONT2: 8 items",k:"list",items:["Market · target · mix · tools · media","Slogan in English · billboard · TikTok-style video","3 students: 15 min · 4 students: 20 min · session 9","No notes, sources slide, questions at the end"]},
 {t:"Traps",k:"trap",items:["suggest / recommend + -ing","brand ≠ mark · advertising ≠ publicity","English slogan: add the French translation","behaviour (UK), behavior (US)"]}]}
});
