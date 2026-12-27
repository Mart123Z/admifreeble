/* Financial Accounting Fundamentals (cours compta, 3299) : fabriques des séances, fiches « l’essentiel », examens blancs et outils.
   Sources : MyCourses (diapos des séances 1 à 4, exercices des séances 1 à 3). Aucun corrigé officiel : tout est recalculé.
   Un exercice s'écrit dans CASES : une ligne = [texte, {compte: montant}, lignes du compte de résultat, lignes de trésorerie].
   Les totaux, le compte de résultat, le bilan et le tableau de trésorerie en sont déduits ; FAF.check() vérifie l'équilibre.
   Séances déclarées dans index.html (« Semestre 2 »). À charger après quantfin.js (mêmes aides d'écriture et mêmes styles qf-). */
(function(){
const A=window.FAF={},LOG=A.log=[];
const {K,T,F,fr,m,SER}=QMF;
const n=(x,d)=>{const v=Math.round(x*100)/100;return (v<0?'−':'')+Math.abs(v).toLocaleString('en-US',{minimumFractionDigits:d??(Number.isInteger(v)?0:2),maximumFractionDigits:2})},E=x=>(x<0?'−':'')+'€'+n(Math.abs(x));
const Q=(q,o,a,e,v)=>{if(v!==undefined)LOG.push([q,o[a],v]);return {q,o,a,e:e||''}};
const box=k=>(t,b)=>'<div class="box '+k+'"><b class="t">'+t+'</b>'+b+'</div>',TRAP=box('piege'),KEEP=box('retenir'),PLUS=box('plus'),EX=box('ex');
A.MK=(id,label,title,f)=>{CH[id]=function(){window.__SC=undefined;window.__TRI=undefined;const F=f();F.ess=ESS[id]||null;F.essMeta={course:'Financial Accounting',label,title};F.nb=NB[id]||null;F.qcmSeries=SER(F.S);F.qcm=F.S[F.S.length-1].q;F.mixName='Random mix';const k=F.S.reduce((t,s)=>t+s.q.length,0);if(k<=20)F.mixDesc='The '+k+' questions in a random order';return F}};
const css=document.createElement('style');css.textContent=`
.fa-w table{font-size:13px;width:100%}.fa-w th,.fa-w td{padding:6px 7px!important}.fa-w th{font-size:11px!important;letter-spacing:0!important;text-transform:none!important;vertical-align:bottom!important}
.fa-w td.v,.fa-w th.v{text-align:right;white-space:nowrap;font-variant-numeric:tabular-nums}.fa-w td.L,.fa-w th.L{background:color-mix(in srgb,var(--bad) 7%,transparent)}.fa-w td.E,.fa-w th.E{background:var(--accent-soft)}
.fa-w td:first-child{min-width:150px}.fa-w tr.tot td{font-weight:700;border-top:2px solid var(--accent)}.fa-w tr.new td{outline:1.5px solid var(--accent);outline-offset:-1.5px}
.fa-s{border:1px solid var(--line);border-radius:12px;background:var(--surface);padding:12px 14px;margin:12px 0;break-inside:avoid;overflow-x:auto}.fa-s h4{margin:0 0 2px;font-size:15px}.fa-s>small{color:var(--muted);display:block;margin-bottom:8px}
.fa-s table{width:100%;border-collapse:collapse;font-size:14px}.fa-s td{padding:4px 2px;border-bottom:1px solid var(--line)}.fa-s td:last-child{text-align:right;white-space:nowrap;font-variant-numeric:tabular-nums;padding-left:12px}
.fa-s tr.h td{font-weight:700;color:var(--accent);border-bottom:0;padding-top:9px}.fa-s tr.t td{font-weight:700;border-top:1.5px solid var(--ink)}
.fa-2{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,290px),1fr));gap:12px;align-items:start}
.fa-eq{display:flex;flex-wrap:wrap;align-items:stretch;justify-content:center;gap:8px;margin:14px 0;text-align:center}.fa-eq>b{align-self:center;font-size:22px}.fa-eq>div{flex:1 1 130px;max-width:230px;border:2px solid var(--accent);border-radius:12px;padding:10px;background:var(--accent-soft)}.fa-eq small{display:block;color:var(--muted);line-height:1.4}
.fa-tr{font-size:16px;line-height:1.55;border-left:4px solid var(--accent);padding:8px 14px;margin:0 0 12px;background:var(--surface);border-radius:0 10px 10px 0}
@media print{.fa-w table{font-size:10.5px}.fa-w th,.fa-w td{padding:4px!important}.fa-w td:first-child{min-width:110px}.fa-w th{font-size:9px!important}}`;document.head.append(css);
/* ---------- Comptes ---------- */
const ACC={intan:['Intangible assets','A'],ppe:['PPE','A'],dep:['Accum. depr.','A'],inv:['Inventory','A'],sup:['Supplies','A'],ar:['Accounts receiv.','A'],cash:['Cash','A'],debt:['Financial debt','L'],ap:['Accounts payable','L'],sal:['Salaries payable','L'],rp:['Rent payable','L'],tax:['Tax payable','L'],od:['Bank overdraft','L'],cap:['Share capital','E'],re:['Retained earnings','E'],rev:['Revenues','E'],exp:['Expenses','E'],div:['Dividends','E']};
const KEYS=Object.keys(ACC),side=(t,s)=>m.sum(KEYS.filter(k=>ACC[k][1]===s).map(k=>t[k]||0));
const tot=(c,k)=>{const t={...(c.open||{})};c.rows.slice(0,k??c.rows.length).forEach(r=>{for(const a in r[1])t[a]=(t[a]||0)+r[1][a]});return t};
const used=c=>KEYS.filter(k=>(c.open&&c.open[k])||c.rows.some(r=>r[1][k]));
/* tableau d'analyse : une colonne par compte */
const TAB=A.TAB=(c,o={})=>{const U=used(c),k=o.k??c.rows.length,t=tot(c,k),cell=(x,a,z)=>'<td class="v '+ACC[a][1]+'">'+(x?n(x):z?'0':'')+'</td>';
 return '<div class="tbl fa-w"><table><thead><tr><th>Transaction</th>'+U.map(a=>'<th class="v '+ACC[a][1]+'">'+ACC[a][0]+'</th>').join('')+'</tr></thead><tbody>'+(c.open?'<tr><td><b>Opening balances</b></td>'+U.map(a=>cell(c.open[a],a)).join('')+'</tr>':'')+c.rows.slice(0,k).map((r,i)=>'<tr'+(o.k&&i===k-1?' class="new"':'')+'><td>'+(i+1)+'. '+(r[4]||r[0])+'</td>'+U.map(a=>cell(r[1][a],a)).join('')+'</tr>').join('')+'<tr class="tot"><td>Total</td>'+U.map(a=>cell(t[a],a,1)).join('')+'</tr></tbody></table></div>'+(o.nochk?'':'<p class="hint">Check: assets '+n(side(t,'A'))+' = liabilities '+n(side(t,'L'))+' + equity '+n(side(t,'E'))+'.</p>')};
const ST=(h,s,r)=>'<div class="fa-s"><h4>'+h+'</h4><small>'+s+'</small><table><tbody>'+r.filter(Boolean).map(x=>'<tr'+(x[2]?' class="'+x[2]+'"':'')+'><td>'+x[0]+'</td><td>'+(x[1]===''?'':typeof x[1]==='number'?n(x[1]):x[1])+'</td></tr>').join('')+'</tbody></table></div>';
const lines=(c,i)=>{const o=[];c.rows.forEach(r=>(r[i]||[]).forEach(l=>{const f=o.find(x=>x[0]===l[0]&&(i===2||x[2]===l[2]));f?f[1]+=l[1]:o.push([...l])}));return o};
const IS=A.IS=c=>{const L=lines(c,2),R=L.filter(x=>x[1]>0),X=L.filter(x=>x[1]<0&&x[0]!=='Income tax'),tx=L.find(x=>x[0]==='Income tax'),r=m.sum(R.map(x=>x[1])),x=-m.sum(X.map(x=>x[1]));return ST('Income statement · '+c.name,'for '+c.per,[['Revenues',r,'t'],...R.map(l=>[l[0],l[1]]),['Expenses',x,'t'],...X.map(l=>[l[0],-l[1]]),tx&&['Income before tax',r-x,'t'],tx&&['Income tax',-tx[1]],['Net income',r-x+(tx?tx[1]:0),'t']])};
const BS=A.BS=c=>{const t=tot(c),g=(a,f)=>a.filter(k=>t[k]).map(k=>[f&&f[k]||ACC[k][0],t[k]]),ni=(t.rev||0)+(t.exp||0),re=(t.re||0)+(t.div||0);return '<div class="fa-2">'+ST('Balance sheet · '+c.name,'as of '+c.at+' · assets',[['Non-current assets','','h'],...g(['intan','ppe','dep'],{ppe:'Property, plant, equipment',dep:'Accumulated depreciation'}),['Current assets','','h'],...g(['inv','sup','ar','cash'],{ar:'Accounts receivable'}),['Total assets',side(t,'A'),'t']])+ST('Balance sheet · '+c.name,'as of '+c.at+' · equity and liabilities',[['Equity','','h'],['Share capital',t.cap||0],(re||c.open)&&['Retained earnings'+(t.div?' ('+n(t.re)+' − dividends '+n(-t.div)+')':''),re],['Net income of the period',ni],...(t.debt?[['Non-current liabilities','','h'],['Financial debt',t.debt]]:[]),...(g(['ap','sal','rp','tax','od']).length?[['Current liabilities','','h'],...g(['ap','sal','rp','tax','od'])]:[]),['Total equity and liabilities',side(t,'L')+side(t,'E'),'t']])+'</div>'};
const CF=A.CF=c=>{const L=lines(c,3),op=(c.open&&c.open.cash)||0,S={O:'Operating activities',I:'Investing activities',F:'Financing activities'},s=k=>m.sum(L.filter(l=>l[2]===k).map(l=>l[1])),net=s('O')+s('I')+s('F');return ST('Cash flow statement · '+c.name,'for '+c.per+' · direct method',[...Object.keys(S).flatMap(k=>[[S[k],'','h'],...L.filter(l=>l[2]===k).map(l=>[l[0],l[1]]),['Net cash from '+S[k].toLowerCase(),s(k),'t']]),['Net change in cash',net,'t'],['Cash at the beginning',op],['Cash at the end',op+net,'t']])};
/* ---------- Exercices ---------- */
const sale=(c,a,g)=>[['Sales revenues',c+a],...(g?[['Cost of goods sold',-g]]:[])];
const C=A.CASES={
soft:{name:'SoftApp',per:'the first year',at:'the end of year 1',rows:[
['The founders invest €10,000 of their own savings.',{cash:10000,cap:10000},0,[['Issue of shares',10000,'F']],'Founders invest'],
['Office supplies are bought for €500 in cash.',{cash:-500,sup:500},0,[['Supplies',-500,'O']],'Office supplies'],
['The bank grants a loan of €7,000.',{cash:7000,debt:7000},0,[['New loan',7000,'F']],'Bank loan'],
['A powerful computer is bought for €6,000 in cash.',{cash:-6000,ppe:6000},0,[['Purchase of PPE and software',-6000,'I']],'Computer'],
['Coding software is bought for €5,000 in cash.',{cash:-5000,intan:5000},0,[['Purchase of PPE and software',-5000,'I']],'Software'],
['€1,000 of the loan is repaid.',{cash:-1000,debt:-1000},0,[['Loan repaid',-1000,'F']],'Loan repaid'],
['Apps are sold for €2,000 in cash.',{cash:2000,rev:2000},[['Sales revenues',2000]],[['Received from customers',2000,'O']],'Apps sold'],
['The electricity bill of €200 is paid in cash.',{cash:-200,exp:-200},[['Electricity expense',-200]],[['Electricity',-200,'O']],'Electricity']]},
chen:{name:'Chen’s Travel Agency',per:'April 2022',at:'April 30, 2022',rows:[
['Shareholders invest €15,000 in cash in exchange for shares.',{cash:15000,cap:15000},0,[['Issue of shares',15000,'F']],'Shares issued'],
['The April office rent, €600, is paid in cash.',{cash:-600,exp:-600},[['Rent expense',-600]],[['Rent',-600,'O']],'April rent'],
['A computer is bought for €3,000 in cash.',{cash:-3000,ppe:3000},0,[['Computer',-3000,'I']],'Computer'],
['€700 is paid for Facebook ads.',{cash:-700,exp:-700},[['Advertising expense',-700]],[['Advertising',-700,'O']],'Facebook ads'],
['Office supplies are bought for €900 in cash.',{cash:-900,sup:900},0,[['Supplies',-900,'O']],'Supplies bought'],
['Services worth €10,000 are performed and paid in cash.',{cash:10000,rev:10000},[['Service revenues',10000]],[['Received from customers',10000,'O']],'Services performed'],
['€200 of the office supplies are used.',{sup:-200,exp:-200},[['Supplies expense',-200]],0,'Supplies used'],
['Salaries of €2,500 are paid in cash.',{cash:-2500,exp:-2500},[['Salary expense',-2500]],[['Salaries',-2500,'O']],'Salaries'],
['The bank lends €5,000 to finance future investments.',{cash:5000,debt:5000},0,[['New loan',5000,'F']],'Bank loan']]},
sb:{name:'StrawBerry.com',per:'January 2022',at:'January 31, 2022',rows:[
['The founders invest €20,000 in cash in exchange for shares.',{cash:20000,cap:20000},0,[['Issue of shares',20000,'F']],'Shares issued'],
['Computer equipment is bought for €4,500 in cash. No depreciation in the first month.',{cash:-4500,ppe:4500},0,[['Computer equipment',-4500,'I']],'Computers'],
['Display shelves are bought for €5,400 with a 3-year bank loan at 8% a year. No depreciation in the first month.',{ppe:5400,debt:5400},0,0,'Shelves, bank loan'],
['Design software is bought for €1,500 in cash.',{cash:-1500,intan:1500},0,[['Software and licence',-1500,'I']],'Software'],
['1,200 plain T-shirts are bought at €7 each, in cash.',{cash:-8400,inv:8400},0,[['Merchandise',-8400,'O']],'T-shirts bought'],
['A shop buys T-shirts for €4,800 in cash. They cost €700.',{cash:4800,inv:-700,rev:4800,exp:-700},sale(4800,0,700),[['Received from customers',4800,'O']],'Sale, cost €700'],
['The January insurance, €1,200, is paid in cash.',{cash:-1200,exp:-1200},[['Insurance expense',-1200]],[['Insurance',-1200,'O']],'Insurance'],
['An IT licence for the cash register is bought for €4,000 in cash.',{cash:-4000,intan:4000},0,[['Software and licence',-4000,'I']],'IT licence'],
['January salaries (€2,500) and rent (€900) are paid in cash.',{cash:-3400,exp:-3400},[['Salary expense',-2500],['Rent expense',-900]],[['Salaries and rent',-3400,'O']],'Salaries and rent'],
['The first monthly instalment of the loan is paid: principal and interest.',{cash:-186,debt:-150,exp:-36},[['Interest expense',-36]],[['Interest',-36,'O'],['Loan repaid',-150,'F']],'Loan: 150 + 36']]},
truck:{name:'J&J food truck',per:'April 2023',at:'April 30, 2023',rows:[
['Jack and Jill invest €20,000 of savings.',{cash:20000,cap:20000},0,[['Issue of shares',20000,'F']],'Own savings'],
['The bank lends €30,000.',{cash:30000,debt:30000},0,[['New loan',30000,'F']],'Bank loan'],
['They choose a location and negotiate with the owner.',{},0,0,'Location: nothing to record'],
['A designer creates the logo: €1,200, on credit.',{intan:1200,ap:1200},0,0,'Logo, on credit'],
['The truck is bought and customised: €40,000 in cash.',{cash:-40000,ppe:40000},0,[['Food truck',-40000,'I']],'Food truck'],
['Raw materials (€1,000) and equipment (€3,000) are bought on credit.',{inv:1000,ppe:3000,ap:4000},0,0,'Ingredients, equipment'],
['€700 of ingredients become dishes and sandwiches.',{},0,0,'Cooking: stays in inventory'],
['Dishes that cost €400 are sold for €1,500 in cash and €500 on credit.',{cash:1500,ar:500,inv:-400,rev:2000,exp:-400},sale(1500,500,400),[['Received from customers',1500,'O']],'Sale, cost €400'],
['The suppliers of transaction 6 are paid.',{cash:-4000,ap:-4000},0,[['Suppliers of ingredients',-1000,'O'],['Equipment',-3000,'I']],'Suppliers paid'],
['Wages of €450 are paid in cash.',{cash:-450,exp:-450},[['Wages expense',-450]],[['Wages',-450,'O']],'Wages'],
['€300 of the loan is repaid, plus €50 of interest.',{cash:-350,debt:-300,exp:-50},[['Interest expense',-50]],[['Interest',-50,'O'],['Loan repaid',-300,'F']],'Loan: 300 + 50'],
['The mechanic repairs the truck: €500, on credit.',{ap:500,exp:-500},[['Repair expense',-500]],0,'Repair, on credit']]},
ben:{name:'Ben & Jenny’s',per:'June 2023',at:'June 30, 2023',rows:[
['Each of the two associates brings €4,000.',{cash:8000,cap:8000},0,[['Issue of shares',8000,'F']],'Two × €4,000'],
['The bank lends €5,000 at 6% a year.',{cash:5000,debt:5000},0,[['New loan',5000,'F']],'Bank loan'],
['An old van is bought for €3,500 in cash.',{cash:-3500,ppe:3500},0,[['Van',-3500,'I']],'Van'],
['Two yoghurt machines (€1,200 each) and a freezer (€1,800) are bought, payable in 45 days.',{ppe:4200,ap:4200},0,0,'Machines, on credit'],
['The first monthly rent, €600, is paid.',{cash:-600,exp:-600},[['Rent expense',-600]],[['Rent',-600,'O']],'Rent'],
['1,000 litres of milk are bought at €0.80, in cash.',{cash:-800,inv:800},0,[['Milk and cups',-800,'O']],'1,000 L of milk'],
['4,080 paper cups are bought at €0.10, in cash.',{cash:-408,sup:408},0,[['Milk and cups',-408,'O']],'4,080 cups'],
['3,400 frozen yoghurts are sold at €2.50, in cash.',{cash:8500,rev:8500},[['Sales revenues',8500]],[['Received from customers',8500,'O']],'3,400 yoghurts'],
['850 litres of milk have been used.',{inv:-680,exp:-680},[['Cost of goods sold (milk)',-680]],0,'850 L used'],
['3,400 cups have been used.',{sup:-340,exp:-340},[['Cups used',-340]],0,'3,400 cups used'],
['One month of interest is paid.',{cash:-25,exp:-25},[['Interest expense',-25]],[['Interest',-25,'O']],'Interest']]},
sucre:{name:'Château de Sucre',per:'July 2020',at:'July 31, 2020',open:{ppe:45000,inv:10000,ar:2000,cash:12000,debt:5000,ap:10000,sal:4000,cap:30000,re:20000},rows:[
['July 1: equipment is bought for €6,000, half in cash, half with a bank loan.',{cash:-3000,ppe:6000,debt:3000},0,[['Equipment',-3000,'I']],'Equipment, half loan'],
['July 2: the June salaries, €4,000, are paid.',{cash:-4000,sal:-4000},0,[['Salaries of June',-4000,'O']],'June salaries paid'],
['July 5: inventory is bought on account for €7,000.',{inv:7000,ap:7000},0,0,'Inventory, on account'],
['July 7: pastries that cost €3,000 are sold for €6,500; customers pay €3,000 now.',{cash:3000,ar:3500,inv:-3000,rev:6500,exp:-3000},sale(3000,3500,3000),[['Received from customers',3000,'O']],'Sale, cost €3,000'],
['July 12: €2,000 of the bank loan is repaid.',{cash:-2000,debt:-2000},0,[['Loan repaid',-2000,'F']],'Loan repaid'],
['July 23: customers of July 7 pay €2,000.',{cash:2000,ar:-2000},0,[['Received from customers',2000,'O']],'Customers pay'],
['July 25: a cake that cost €1,500 is delivered and paid €3,500 in cash.',{cash:3500,inv:-1500,rev:3500,exp:-1500},sale(3500,0,1500),[['Received from customers',3500,'O']],'Cake, cost €1,500'],
['July 31: the internet service of July, €1,000, is paid.',{cash:-1000,exp:-1000},[['Internet expense',-1000]],[['Internet',-1000,'O']],'Internet'],
['July 31: the rent of July, €3,000, is paid.',{cash:-3000,exp:-3000},[['Rent expense',-3000]],[['Rent',-3000,'O']],'Rent']]},
pe:{name:'P&E',per:'January 2025',at:'January 31, 2025',open:{ppe:31500,dep:-1500,ar:10000,cash:40000,ap:10000,rp:3000,cap:60000,re:7000},rows:[
['Jan 2: a packing robot is bought for €55,000: €25,000 by bank transfer, the rest with a 5-year loan at 5% a year.',{cash:-25000,ppe:55000,debt:30000},0,[['Packing robot',-25000,'I']],'Robot, part loan'],
['Jan 3: the unpaid rent of 2024, €3,000, is paid.',{cash:-3000,rp:-3000},0,[['Rent',-3000,'O']],'Rent of 2024 paid'],
['Jan 10: apple juice is bought for €10,000, payable in 30 days.',{inv:10000,ap:10000},0,0,'Apple juice, credit'],
['Jan 11: customers pay €4,000 of their open accounts.',{cash:4000,ar:-4000},0,[['Received from customers',4000,'O']],'Customers pay'],
['Jan 12: the January insurance, €1,500, is paid.',{cash:-1500,exp:-1500},[['Insurance expense',-1500]],[['Insurance',-1500,'O']],'Insurance'],
['Jan 13: pear juice is bought for €7,000 in cash.',{cash:-7000,inv:7000},0,[['Merchandise',-7000,'O']],'Pear juice, cash'],
['Jan 15: the owners receive a cash dividend of €3,000.',{cash:-3000,div:-3000},0,[['Dividend',-3000,'F']],'Dividend'],
['Jan 21: the pear juice (cost €7,000) is sold for €18,000, half in cash, half in 7 days.',{cash:9000,ar:9000,inv:-7000,rev:18000,exp:-7000},sale(9000,9000,7000),[['Received from customers',9000,'O']],'Sale, cost €7,000'],
['Jan 27: the customer of Jan 21 pays the rest.',{cash:9000,ar:-9000},0,[['Received from customers',9000,'O']],'Customer pays'],
['Jan 29: apple juice that cost €8,500 is delivered; the customer transfers €17,000.',{cash:17000,inv:-8500,rev:17000,exp:-8500},sale(17000,0,8500),[['Received from customers',17000,'O']],'Sale, cost €8,500'],
['Jan 31: the electricity bill of January arrives, €1,100, payable in 15 days.',{ap:1100,exp:-1100},[['Electricity expense',-1100]],0,'Electricity, unpaid'],
['Jan 31: the rent of January, €10,000, is paid.',{cash:-10000,exp:-10000},[['Rent expense',-10000]],[['Rent',-10000,'O']],'Rent of January'],
['Jan 31: the first loan instalment is paid: principal and interest.',{cash:-625,debt:-500,exp:-125},[['Interest expense',-125]],[['Interest',-125,'O'],['Loan repaid',-500,'F']],'Loan: 500 + 125'],
['Jan 31: one month of depreciation on the truck and on the robot.',{dep:-1000,exp:-1000},[['Depreciation expense',-1000]],0,'Depreciation 250 + 750'],
['Jan 31: income tax, 25% of the profit before tax, payable in February.',{tax:1443.75,exp:-1443.75},[['Income tax',-1443.75]],0,'Income tax']]},
bike:{name:'Lumen Bikes',per:'March',at:'March 31',open:{ppe:24000,dep:-6000,inv:4000,ar:3000,cash:8000,debt:6000,ap:5000,cap:15000,re:7000},rows:[
['Mar 1: a workshop lift is bought for €7,200, half in cash, half with a new bank loan. Useful life 5 years, no residual value.',{cash:-3600,ppe:7200,debt:3600},0,[['Workshop lift',-3600,'I']],'Lift, half loan'],
['Mar 3: the suppliers of February are paid €5,000.',{cash:-5000,ap:-5000},0,[['Suppliers',-5000,'O']],'Suppliers paid'],
['Mar 5: bikes are bought on account for €9,000.',{inv:9000,ap:9000},0,0,'Bikes, on account'],
['Mar 8: customers pay the €3,000 of February.',{cash:3000,ar:-3000},0,[['Received from customers',3000,'O']],'Customers pay'],
['Mar 12: bikes are sold for €16,000: €10,000 in cash, €6,000 in April.',{cash:10000,ar:6000,rev:16000},[['Sales revenues',16000]],[['Received from customers',10000,'O']],'Bikes sold'],
['Mar 20: the shareholders bring €4,000 of new capital.',{cash:4000,cap:4000},0,[['Issue of shares',4000,'F']],'New capital'],
['Mar 25: the wages of March, €2,500, are paid.',{cash:-2500,exp:-2500},[['Wages expense',-2500]],[['Wages',-2500,'O']],'Wages'],
['Mar 28: a dividend of €1,000 is paid.',{cash:-1000,div:-1000},0,[['Dividend',-1000,'F']],'Dividend'],
['Mar 31: the electricity bill of March arrives, €300, payable in April.',{ap:300,exp:-300},[['Electricity expense',-300]],0,'Electricity, unpaid'],
['Mar 31: the bikes left in the shop cost €4,600.',{inv:-8400,exp:-8400},[['Cost of goods sold',-8400]],0,'COGS'],
['Mar 31: €200 of the loan is repaid, plus €40 of interest.',{cash:-240,debt:-200,exp:-40},[['Interest expense',-40]],[['Interest',-40,'O'],['Loan repaid',-200,'F']],'Loan: 200 + 40'],
['Mar 31: one month of depreciation. The old equipment (€24,000) has a useful life of 5 years and no residual value.',{dep:-520,exp:-520},[['Depreciation expense',-520]],0,'Depreciation 400 + 120'],
['Mar 31: income tax, 25% of the profit before tax, payable later.',{tax:1060,exp:-1060},[['Income tax',-1060]],0,'Income tax']]}};
A.tot=tot;A.check=()=>{const bad=[];for(const k in C){const c=C[k],e=(a,b,t)=>Math.abs(a-b)<.005||bad.push(k+' '+t+' '+a+' / '+b);if(c.open)e(side(c.open,'A'),side(c.open,'L')+side(c.open,'E'),'opening');c.rows.forEach((r,i)=>{const x=r[1];e(side(x,'A'),side(x,'L')+side(x,'E'),'row '+(i+1));e(m.sum((r[2]||[]).map(l=>l[1])),(x.rev||0)+(x.exp||0),'income row '+(i+1));e(m.sum((r[3]||[]).map(l=>l[1])),x.cash||0,'cash row '+(i+1))})}return bad};
const STM=(l)=>'<ol>'+C[l].rows.map(r=>'<li>'+r[0]+'</li>').join('')+'</ol>',OPEN=l=>{const o=C[l].open;return '<p>Opening balances: '+KEYS.filter(k=>o[k]).map(k=>(k==='ppe'||ACC[k][0]==='PPE'?'PPE':ACC[k][0].toLowerCase())+' '+n(o[k])).join(' · ')+'.</p>'};
/* ---------- Outils ---------- */
const ld=(k,d)=>{try{return JSON.parse(localStorage.getItem('fa-'+k)||'null')||d}catch(e){return d}},sv=(k,v)=>{try{localStorage.setItem('fa-'+k,JSON.stringify(v))}catch(e){}};
const esc=s=>String(s??'').replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;');
const ex=s=>{s=String(s).trim().replace(/[\s,€]/g,'').replace(/−/g,'-').replace(/%$/,'');return s===''?NaN:Number(s)};
const num=(v,t,c)=>{const x=ex(v);if(!isFinite(x)||(c&&!c(x)))throw Error('Check “'+t+'”.');return x},out=h=>'<div class="out">'+h+'</div>',list=s=>String(s).split(/[;\s]+/).filter(Boolean).map(v=>num(v,'the amounts'));
const TOOL=(id,label,intro,P,fields,calc)=>({id,label,render(p){let st=ld(id,P[0][1]);p.innerHTML='<div class="qf-t"><div class="box plus"><b class="t">How it works</b>'+intro+'</div><div class="pick">'+P.map((x,i)=>'<button class="btn" type="button" data-x="'+i+'">'+x[0]+'</button>').join('')+'</div><div class="fg">'+fields.map(f=>'<label'+(f[3]?' class="wide"':'')+'>'+f[1]+(f[2]?'<select data-k="'+f[0]+'">'+f[2].map(o=>'<option value="'+o[0]+'">'+o[1]+'</option>').join('')+'</select>':'<input data-k="'+f[0]+'" type="text" autocomplete="off">')+'</label>').join('')+'</div><div class="res" aria-live="polite"></div></div>';
 const I=[...p.querySelectorAll('[data-k]')],R=p.querySelector('.res');const go=()=>{sv(id,st);let h;try{h=calc(st)}catch(e){h='<p class="err">'+esc(e.message||'Check the values.')+'</p>'}R.innerHTML=h},fill=()=>I.forEach(i=>{i.value=st[i.dataset.k]??'';if(i.tagName==='SELECT'&&i.selectedIndex<0)i.selectedIndex=0});
 I.forEach(i=>i.oninput=()=>{st={...st,[i.dataset.k]:i.value};go()});p.querySelector('.pick').onclick=e=>{const b=e.target.closest('[data-x]');if(b){st={...P[+b.dataset.x][1]};fill();go()}};fill();go()}});
/* exercices pas à pas */
A.STEP=ks=>({id:'steps',label:'Transactions step by step',render(p){let k=ks[0],i=0,s=false;const d=()=>{const c=C[k],N=c.rows.length,end=i>=N;
 p.innerHTML='<div class="qf-t"><div class="box plus"><b class="t">How it works</b>Read the transaction, say aloud which accounts change and by how much, then show the answer. At the end, the financial statements are built from your table.</div><div class="pick">'+ks.map(x=>'<button class="btn" type="button" data-c="'+x+'" aria-pressed="'+(x===k)+'">'+C[x].name+'</button>').join('')+'</div>'+(end?KEEP('All the transactions are recorded','Now read the statements: they only use the totals of the table.'):'<p class="hint">Transaction '+(i+1)+' of '+N+'</p><div class="fa-tr">'+c.rows[i][0]+'</div>')+'<div class="pick">'+(end?'<button class="btn" type="button" data-r>Start again</button>':s?'<button class="btn" type="button" data-n>Next transaction</button>':'<button class="btn" type="button" data-s>Show the answer</button>')+(i?'<button class="btn" type="button" data-b>Previous</button>':'')+(end?'':'<button class="btn" type="button" data-e>Go to the statements</button>')+'</div>'+((i||s||c.open)?TAB(c,{k:Math.min(N,i+(s?1:0))}):'')+(end?IS(c)+BS(c)+CF(c):'')+'</div>';
 p.querySelector('.qf-t').onclick=e=>{const b=e.target.closest('button');if(!b)return;const D=b.dataset;if(D.c){k=D.c;i=0;s=false}else if('s' in D)s=true;else if('n' in D){i++;s=false}else if('b' in D){i--;s=false}else if('e' in D){i=N;s=false}else if('r' in D){i=0;s=false}d()}};d()}});
const eqP=[['Happy Casting',{a:'130000',l:'60000',c:'0',r:'130000',x:'50000',d:'60000'}],['A year with a loss',{a:'80000',l:'30000',c:'5000',r:'40000',x:'52000',d:'0'}],['Stoneland',{a:'3500',l:'1500',c:'0',r:'0',x:'0',d:'0'}]];
A.EQ=()=>TOOL('eq','Equity calculator','Type the assets and liabilities at the start, then what happened during the period. The tool gives the equity at the start and at the end.',eqP,[['a','Assets, start'],['l','Liabilities, start'],['c','New capital'],['r','Revenues'],['x','Expenses'],['d','Dividends']],s=>{const v=k=>num(s[k],{a:'Assets',l:'Liabilities',c:'New capital',r:'Revenues',x:'Expenses',d:'Dividends'}[k],z=>z>=0),e=v('a')-v('l'),ni=v('r')-v('x'),ch=v('c')+ni-v('d');return out('Equity at the start = '+n(v('a'))+' − '+n(v('l'))+' = <b>'+E(e)+'</b><br>Net income = '+n(v('r'))+' − '+n(v('x'))+' = <b>'+E(ni)+'</b><br>Change = '+n(v('c'))+' + '+(ni<0?'('+n(ni)+')':n(ni))+' − '+n(v('d'))+' = <b>'+E(ch)+'</b><br>Equity at the end = <b>'+E(e+ch)+'</b>')});
/* amortissement linéaire : [année, dotation, cumul, valeur nette] */
const SL=A.SL=(c,r,L,y,mo)=>{const a=(c-r)/L,R=[];let cu=0;const f=(13-mo)/12;for(let i=0;i<=L;i++){const q=i===0?f:i===L?1-f:1;if(q<1e-9)continue;cu+=a*q;R.push([y+i,a*q,cu,c-cu])}return R};
const MON=['January','February','March','April','May','June','July','August','September','October','November','December'];
const SLT=A.SLT=(c,r,L,y,mo)=>T(['Year','Depreciation expense','Accumulated depreciation','Book value, Dec 31'],SL(c,r,L,y,mo).map(x=>[x[0],n(x[1]),n(x[2]),'<b>'+n(x[3])+'</b>']));
A.DEP=()=>TOOL('dep','Depreciation calculator','Straight-line method. The asset is ready to use on the first day of the month you choose.',[['J&J oven, January',{c:'16000',r:'1000',l:'5',y:'2020',m:'1'}],['J&J oven, October',{c:'16000',r:'1000',l:'5',y:'2020',m:'10'}],['Xanadu, April',{c:'96000',r:'12000',l:'5',y:'2020',m:'4'}],['SolarTech, March',{c:'83000',r:'10000',l:'5',y:'2023',m:'3'}]],[['c','Cost'],['r','Residual (salvage) value'],['l','Useful life in years'],['y','Year of purchase'],['m','First month of use',MON.map((x,i)=>[i+1,x])]],s=>{const c=num(s.c,'Cost',v=>v>0),r=num(s.r,'Residual value',v=>v>=0&&v<=c),L=num(s.l,'Useful life',v=>v>=1&&v<=40&&v%1===0),y=num(s.y,'Year',v=>v>1900&&v<2200&&v%1===0),mo=+s.m||1,a=(c-r)/L;return out('Depreciable amount = '+n(c)+' − '+n(r)+' = '+n(c-r)+'<br>Full year = '+n(c-r)+' ÷ '+L+' = <b>'+E(a)+'</b> · one month = <b>'+E(a/12)+'</b>'+(mo>1?'<br>First year: '+(13-mo)+' months out of 12 = <b>'+E(a*(13-mo)/12)+'</b>':''))+SLT(c,r,L,y,mo)});
A.COGS=()=>TOOL('cogs','COGS calculator','For a shop, leave the two lines of raw materials at 0. For a manufacturer, the raw materials used first become finished goods.',[['ABC, a shop',{a:'0',b:'0',c:'0',o:'15000',p:'40000',e:'10000'}],['XYZ, a manufacturer',{a:'12000',b:'25000',c:'8000',o:'18000',p:'0',e:'10000'}],['Lumen Bikes',{a:'0',b:'0',c:'0',o:'4000',p:'9000',e:'4600'}]],[['a','Raw materials, opening'],['b','Raw materials, purchases'],['c','Raw materials, ending'],['o','Goods, opening'],['p','Goods, purchases'],['e','Goods, ending']],s=>{const v=(k,t)=>num(s[k],t,z=>z>=0),u=v('a','Raw materials, opening')+v('b','Raw materials, purchases')-v('c','Raw materials, ending'),av=v('o','Goods, opening')+v('p','Goods, purchases')+u,g=av-v('e','Goods, ending');if(u<0||g<0)throw Error('The ending inventory is larger than the goods available.');return out((u||+s.a||+s.b?'Raw materials used = '+n(ex(s.a))+' + '+n(ex(s.b))+' − '+n(ex(s.c))+' = <b>'+n(u)+'</b><br>':'')+'Goods available for sale = <b>'+n(av)+'</b><br>COGS = '+n(av)+' − '+n(ex(s.e))+' = <b>'+E(g)+'</b>')});
A.CFT=()=>TOOL('cft','Cash flow calculator','Write the amounts of each activity separated by spaces: inflows are positive, outflows are negative.',[['Wapidoo',{b:'5600',o:'34500 -15600 -75 -5000 -500 11000 -1500',i:'-25000 4000',f:'-5000 10000 5000 -2000'}],['P&E',{b:'40000',o:'39000 -13000 -1500 -7000 -125',i:'-25000',f:'-3000 -500'}],['Cash becomes negative',{b:'2000',o:'3000 -4000',i:'-6000',f:'1000'}]],[['b','Cash at the beginning'],['o','Operating',0,1],['i','Investing',0,1],['f','Financing',0,1]],s=>{const b=num(s.b,'Cash at the beginning'),[o,i,f]=['o','i','f'].map(k=>m.sum(list(s[k]||'0'))),e=b+o+i+f;return ST('Cash flow statement','direct method',[['A. Operating activities',o],['B. Investing activities',i],['C. Financing activities',f],['Net change in cash, A + B + C',o+i+f,'t'],['Cash at the beginning',b],['Cash at the end',e,'t']])+(e<0?TRAP('Negative cash','On the balance sheet, cash is <b>0</b> and a <b>bank overdraft of '+E(-e)+'</b> appears in the current liabilities.'):'')});
/* ---------- Dessins ---------- */
const svg=A.svg=(w,h,b,al)=>'<div class="qf-g"><svg viewBox="0 0 '+w+' '+h+'" style="max-width:'+w+'px" role="img" aria-label="'+al+'">'+b+'</svg></div>',tx=A.tx=(x,y,s,c)=>'<text x="'+x+'" y="'+y+'"'+(c?' class="'+c+'"':'')+'>'+s+'</text>';
const bx=(x,y,w,h,t,s,c)=>'<rect class="b" style="opacity:'+(c||.22)+'" x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="8"/>'+tx(x+w/2,y+h/2+(s?-1:5),t,'n')+(s?tx(x+w/2,y+h/2+16,s,'s'):''),ar=(a,b,c,d)=>{const t=Math.atan2(d-b,c-a),p=k=>(c-9*Math.cos(t+k)).toFixed(1)+' '+(d-9*Math.sin(t+k)).toFixed(1);return '<path class="ax" d="M'+a+' '+b+'L'+c+' '+d+'M'+p(.45)+'L'+c+' '+d+'L'+p(-.45)+'"/>'};
const FLOW=svg(600,190,bx(6,14,140,60,'Opening inventory','last balance sheet')+bx(6,104,140,60,'+ Purchases','of the period')+bx(226,44,150,90,'Goods available','for sale',.38)+bx(454,14,140,60,'Sold: COGS','income statement')+bx(454,104,140,60,'Ending inventory','new balance sheet')+ar(148,44,222,76)+ar(148,134,222,104)+ar(378,76,450,44)+ar(378,104,450,134),'Opening inventory plus purchases become cost of goods sold or ending inventory');
const LINK=svg(620,200,bx(6,60,130,72,'Balance sheet','start of the period')+bx(200,8,210,50,'Income statement','revenues − expenses')+bx(200,72,210,50,'Changes in equity','capital, profit, dividends')+bx(200,136,210,50,'Cash flow statement','cash in − cash out')+bx(484,60,130,72,'Balance sheet','end of the period')+ar(138,84,197,36)+ar(138,96,197,97)+ar(138,108,197,158)+ar(412,34,481,84)+ar(412,97,481,96)+ar(412,160,481,108),'The balance sheets are pictures at two dates, the other statements explain the change between them');
const EQV='<div class="fa-eq"><div><b>Assets</b><small>what the firm owns or controls</small></div><b>=</b><div><b>Liabilities</b><small>financed by others</small></div><b>+</b><div><b>Equity</b><small>financed by the owners</small></div></div>';
const LADDER=(a,al)=>{const w=600,h=230,M=Math.max(...a),st=(w-70)/a.length;return svg(w,h,'<path class="ax" d="M50 16V190H'+(w-10)+'"/>'+a.map((v,i)=>{const H=v/M*150,X=56+i*st;return '<rect class="b'+(i===a.length-1?' h':'')+'" x="'+X+'" y="'+(190-H)+'" width="'+st*.72+'" height="'+H+'"/>'+tx(X+st*.36,183-H,n(v),'s')+tx(X+st*.36,208,i?'end of year '+i:'purchase','s')}).join(''),al)};
Object.assign(A,{T,F,K,Q,fr,n,E,m,TRAP,KEEP,PLUS,EX,ST,STM,OPEN,FLOW,LINK,EQV,LADDER,SER});
})();
(function(){
const A=FAF,{T,F,K,Q,fr,n,E,TRAP,KEEP,PLUS,EX,ST,STM,OPEN,TAB,IS,BS,CF,SLT,FLOW,LINK,EQV,LADDER,CASES:C}=A;
const NOSOL='MyCourses gives no official solution for these exercises: the answers are suggestions, recalculated and checked (assets always equal liabilities plus equity).';
/* ================= Session 1 ================= */
/* Section de la Synthèse où se place chaque schéma */
window.SYF_OVR=Object.assign(window.SYF_OVR||{},{fa1:{d0:'eq',d1:'eqy',d2:'fs'},fa2:{d0:'cla',d1:'acc',d2:'cogs'},fa3:{d0:'sl',d1:'dep',d2:'tax'}});
A.MK('compta-1','Session 1','The accounting equation',()=>({id:'fa1',
sections:[
{id:'what',title:'What accounting is',html:`
<p>Accounting is often called the <b>language of business</b>. It turns everything a company does into numbers that other people can use.</p>
<div class="def"><b>Accounting</b> is the system that <mark class="k">records, analyses and reports</mark> all the business transactions of a company, in order to give useful information to users.</div>
<ol class="steps"><li><b>Identify</b><small>select the economic events (transactions)</small></li><li><b>Record</b><small>record, classify and summarise them</small></li><li><b>Communicate</b><small>prepare the reports, then analyse and interpret them for users</small></li></ol>
${PLUS('Accounting or bookkeeping?','<b>Bookkeeping</b> is only the recording step. Accounting also includes the choice of rules, the reports and their interpretation.')}`},
{id:'who',title:'Who uses it: stakeholders',html:`
<p><b>Stakeholders</b> are the people interested in the financial situation of the firm. They do not all ask the same question.</p>
${T(['','Who','Typical question'],[['<mark class="k">External</mark>','investors','Does the company earn enough? How does it compare with a competitor?'],['External','creditors (banks, suppliers)','Will it be able to pay its debts on time?'],['<mark class="k">Internal</mark>','management','Which product line is the most profitable? Should we stop one?'],['Internal','marketing','Which price gives the best net income?'],['Internal','finance','Is there enough cash to pay a dividend?'],['Internal','human resources','Can we afford a pay rise this year?']])}`},
{id:'two',title:'Financial or managerial accounting',html:`
${T(['','Financial accounting','Managerial accounting'],[['Users','<b>external</b> and internal','<b>internal</b> only'],['Output','periodic <b>financial statements</b>','detailed plans and reports, made to measure'],['Obligation','<b>mandatory</b>','not mandatory'],['Rules','strict rules, so the reports are standardised','no rules, custom reports']])}
<p>There is also <b>tax accounting</b>, and <b>non-financial reporting</b> on social, environmental and governance issues.</p>
<p>Financial statements describe <b>one economic entity</b> (only the transactions of the company), in <b>one monetary unit</b>, and assume <b>going concern</b> (the company will continue for at least one year).</p>
<p>In France, a company is concerned by the size criteria of the course when it exceeds at least <b>two</b> of these three: more than <b>50 employees</b>, sales above <b>€10 million</b>, total assets above <b>€5 million</b>. An independent <mark class="k">auditor</mark> then checks the statements, for example to avoid fraud.</p>
${PLUS('Nuance: small companies too','In French law, <b>every</b> trader, large or small, must prepare annual accounts (Code de commerce, art. L123-12). Size mainly decides extra obligations, such as having an auditor.')}`},
{id:'eq',title:'The fundamental accounting equation',html:`
<p>A car maker needs resources: robots, raw material, cash, patents. Someone has to pay for them: investors, banks, suppliers who wait for their money. The two amounts are always the same.</p>
${T(['','Definition','Examples'],[['<mark class="k">Asset</mark>','a resource that the business <b>owns or controls</b>, resulting from a <b>past event</b>, with <b>future benefits</b>','cash, inventory, equipment, buildings'],['<mark class="k">Liability</mark>','an <b>obligation</b> to a third party (a <b>creditor</b>), to be settled in the future','bank loan, salaries payable'],['<mark class="k">Equity</mark>','the claim of the <b>shareholders</b> on the assets','share capital, profits kept']])}
${KEEP('Why “residual interest”?','Equity = Assets − Liabilities. If the company stopped, the creditors would be paid first; the owners would receive <b>what is left</b>.')}
${EX('Stoneland','Assets €3,500, equity €2,000. Liabilities = 3,500 − 2,000 = <b>€1,500</b>.')}`},
{id:'eqy',title:'What makes equity move',html:`
${T(['Element','Meaning','Effect on equity'],[['<b>Share capital</b>','what shareholders paid for their shares','<b>+</b>'],['<b>Revenues</b>','what the company earns from customers for goods or services <b>delivered</b>','<b>+</b>'],['<b>Expenses</b>','cost of the assets consumed or services used to earn the revenues','<b>−</b>'],['<b>Dividends</b>','cash, other assets or shares distributed to shareholders','<b>−</b>']])}
<p>Share capital comes from outside: it is <b>exogenous</b> wealth. Profits are created by the company: <b>endogenous</b> wealth.</p>
${F('Change in equity = New capital + Revenues − Expenses − Dividends')}
${TRAP('A dividend is not an expense','It reduces equity, but it does not help to earn revenues: it is a <b>distribution of profit</b>. It never appears in the income statement.')}
${EX('Happy Casting Services','Assets 130,000 and liabilities 60,000 at the start: equity 70,000. Revenues 130,000, expenses 50,000, dividend 60,000.<br>Change = 130,000 − 50,000 − 60,000 = <b>+€20,000</b>. Final equity = 90,000.')}`},
{id:'tab',title:'Recording transactions in a table',html:`
<p>Each transaction changes <b>at least two items</b>, so the equation stays balanced: this is <mark class="k">double-entry accounting</mark>. Example: SoftApp, a start-up that sells apps.</p>
${TAB(C.soft)}
${T(['Type of transaction','What moves'],[['Owners invest cash','cash ↑ · share capital ↑'],['Loan received','cash ↑ · financial debt ↑'],['Asset bought in cash','asset ↑ · cash ↓ (total assets do <b>not</b> change)'],['Loan repaid','cash ↓ · financial debt ↓'],['Sale in cash','cash ↑ · revenues ↑'],['Expense paid in cash','cash ↓ · expenses ↑, so equity ↓']])}
${TRAP('Buying is not always an expense','A computer or office supplies still have a future benefit: they are <b>assets</b>. They become an expense only when they are <b>used</b>.')}`},
{id:'fs',title:'The four financial statements',html:`
${T(['Statement','Question','Date'],[['<b>Income statement</b>','Is the activity profitable? Net income = Revenues − Expenses','<b>for a period</b>'],['<b>Balance sheet</b> (statement of financial position)','What does the company own and owe?','<b>at one date</b>, like a photograph'],['<b>Cash flow statement</b>','Where did the cash come from, where did it go?','for a period'],['<b>Statement of changes in equity</b>','Why did equity change?','for a period']])}`},
{id:'jj',title:'Reading the statements of J&J',html:`
<p>J&J is the food truck used in the whole course. It started on January 1, 2020 and prepares monthly statements.</p>
<div class="fa-2">${ST('Income statement · J&J','for the month ended January 31, 2020 (€)',[['Revenues',6560,'t'],['Sales revenues',6500],['Deliveries',60],['Expenses',3310,'t'],['Cost of goods sold',2925],['Depreciation expense',135],['Rent expense',200],['Interest expense',50],['Income before tax',3250,'t'],['Income tax (40%)',1300],['Net income',1950,'t']])}${ST('Balance sheet · J&J','as of January 31, 2020 (€)',[['Trademark',1990],['Property, plant, equipment',35000],['Accumulated depreciation',-175],['Inventory',275],['Cash',17860],['Total assets',54950,'t'],['Share capital',20000],['Retained earnings',0],['Net income of January',1950],['Financial debt',31700],['Income tax payable',1300],['Total equity and liabilities',54950,'t']])}</div>
${KEEP('The bridge between the two','The <b>net income</b> of the income statement is the same number as “Net income of the period” in the equity of the balance sheet. The words revenues and expenses <b>never</b> appear on a balance sheet.')}`}],
diagrams:`
<div class="dg"><h3>The accounting equation</h3><p class="hint">The same amount seen from two sides: use and source of the money.</p>${EQV}</div>
<div class="dg"><h3>What makes equity go up or down</h3><p class="hint">Two increases, two decreases.</p><div class="cols"><div class="node"><b>+ Share capital</b><small>from the owners</small></div><div class="node"><b>+ Revenues</b><small>from customers</small></div><div class="node"><b>− Expenses</b><small>resources used</small></div><div class="node"><b>− Dividends</b><small>paid to the owners</small></div></div></div>
<div class="dg"><h3>How the statements fit together</h3><p class="hint">Two photographs and, between them, the film.</p>${LINK}</div>`,
extraTabs:[A.STEP(['soft','chen','sb']),A.EQ(),
TRI([{title:'Asset, liability or equity?',cats:['Asset','Liability','Equity'],items:[{t:'Cash',c:0},{t:'Bank loan',c:1},{t:'Share capital',c:2},{t:'Office supplies',c:0},{t:'Salaries payable',c:1},{t:'Software',c:0},{t:'Net income of the year',c:2},{t:'Unpaid supplier invoice',c:1}]},
{title:'Effect on total assets',cats:['Increase','Decrease','No change'],items:[{t:'The bank grants a loan',c:0},{t:'A computer is bought in cash',c:2},{t:'The rent is paid in cash',c:1},{t:'Owners bring cash',c:0},{t:'Part of a loan is repaid',c:1},{t:'Supplies are bought in cash',c:2},{t:'Services are sold for cash',c:0},{t:'Supplies are used',c:1}]},
{title:'Financial or managerial?',cats:['Financial accounting','Managerial accounting'],items:[{t:'Mandatory',c:0},{t:'Custom reports for one manager',c:1},{t:'Useful for banks and investors',c:0},{t:'No imposed rules',c:1},{t:'Balance sheet published each year',c:0},{t:'Profit of each product line',c:1}]}],'Sorting & matching'),
APPTAB(NOSOL,`
<h3 class="ex-h">Exercise 1.1. Chen’s Travel Agency</h3><p>First month of operations, April 2022, without taxes. Prepare the table, then calculate the net income.</p>${STM('chen')}
${SOL('Solution',TAB(C.chen)+IS(C.chen)+'<p>The agency makes a <b>profit of €6,000</b>. Only €200 of supplies are an expense; the €700 left are still an asset. No dividend was paid, so this column is empty.</p><p class="hint">The text announces ten transactions, but lists nine.</p>')}
<h3 class="ex-h">Exercise 1.2. StrawBerry.com</h3><p>January 2022, without taxes. Prepare the table, the income statement and the balance sheet.</p>${STM('sb')}
${SOL('The loan instalment','<p>Principal: 5,400 ÷ 36 months = <b>€150</b>. Interest: 5,400 × 8% ÷ 12 = <b>€36</b>. Cash paid: €186. Only the interest is an expense.</p><p class="hint">Assumptions: equal repayments of principal, and a full month of interest for January.</p>')}
${SOL('Solution',TAB(C.sb)+IS(C.sb)+BS(C.sb)+'<p>The month ends with a <b>loss of €536</b>, although cash is positive: a new company often starts with a loss. 100 T-shirts were sold (700 ÷ 7): the 1,100 that remain (1,100 × 7 = 7,700) are the inventory.</p>')}`)],
flashcards:[
K('Basics','What is accounting?','The system that <b>records, analyses and reports</b> the transactions of a company to give useful information to users.'),
K('Basics','The three tasks of the accountant?','Identify, record, communicate.'),
K('Basics','What is an auditor?','An <b>independent</b> professional who checks that the financial reports are accurate.'),
K('Users','Two external users?','Investors and creditors.'),
K('Users','Which accounting is mandatory?','<b>Financial</b> accounting. Managerial accounting is optional and internal.'),
K('Equation','The accounting equation?','Assets = Liabilities + Equity'),
K('Equation','Definition of an asset?','A resource <b>owned or controlled</b>, from a <b>past event</b>, with <b>future benefits</b>.'),
K('Equation','Definition of a liability?','An <b>obligation</b> to a third party, to be settled in the future.'),
K('Equation','Why is equity a “residual interest”?','It is what remains for the owners once the liabilities are deducted from the assets.'),
K('Equation','What is double-entry accounting?','Every transaction changes at least <b>two</b> items, so the equation stays balanced.'),
K('Equity','Four elements that change equity?','Share capital (+), revenues (+), expenses (−), dividends (−).'),
K('Equity','Is a dividend an expense?','<b>No.</b> It is a distribution of profit to the shareholders.'),
K('Equity','Exogenous or endogenous wealth?','Exogenous: share capital, brought from outside. Endogenous: profits created by the company.'),
K('Statements','The four financial statements?','Income statement, balance sheet, cash flow statement, statement of changes in equity.'),
K('Statements','Period or date?','The balance sheet is <b>at a date</b>. The three others are <b>for a period</b>.'),
K('Statements','Net income?','Revenues − Expenses. It also appears in the equity of the balance sheet.'),
K('Loan','A loan instalment has two parts. Which one is an expense?','The <b>interest</b>. The principal only reduces the debt.')],
S:[
{name:'Part 1',desc:'Accounting and its users',q:[
Q('Which group is an external stakeholder?',['The marketing team','The bank that lends money','The human resources manager','The production manager'],1),
Q('Managerial accounting is:',['mandatory and standardised','reserved for investors','internal and made to measure','checked by the tax office'],2),
Q('The order of the accountant’s tasks is:',['record, identify, communicate','identify, record, communicate','communicate, record, identify','identify, communicate, record'],1),
Q('“Going concern” means that the company:',['will continue its activity','makes a profit each year','is listed on a stock exchange','has several subsidiaries'],0),
Q('The role of the auditor is to:',['choose the dividend','keep the books every day','check the accounts independently','set the price of the products'],2),
Q('Bookkeeping is:',['another word for auditing','the recording part of accounting','the analysis of the statements','a tax on small companies'],1)]},
{name:'Part 2',desc:'The equation and the transactions',q:[
Q('Assets are €3,500 and equity is €2,000. Liabilities are:',['€1,500','€2,000','€3,500','€5,500'],0,'3,500 − 2,000.',1500),
Q('A computer is bought in cash. Total assets:',['increase','decrease','do not change','depend on the supplier'],2,'One asset replaces another.'),
Q('The owners put cash into the company. What moves?',['Cash and revenues','Cash and share capital','Cash and financial debt','Only cash'],1),
Q('€1,000 of a loan is repaid. The effect is:',['cash ↓, debt ↓','cash ↓, expenses ↑','cash ↓, equity ↓','cash ↑, debt ↓'],0),
Q('€900 of supplies are bought and €200 are used. The expense is:',['€0','€200','€700','€900'],1,'The €700 left are still an asset.',200),
Q('Which one is not an asset?',['Inventory of goods','Accounting software','Salaries payable','An office building'],2),
Q('A loan of €5,400 at 8% a year is repaid over 36 months in equal parts of principal. First payment?',['€150','€186','€432','€582'],1,'150 + 5,400 × 8% ÷ 12 = 150 + 36.',186)]},
{name:'Part 3',desc:'Equity and financial statements',q:[
Q('A dividend is:',['an expense of the period','a reduction of equity','a liability to the bank','a revenue for the company'],1),
Q('Revenues 130,000, expenses 50,000, dividends 60,000. Change in equity?',['+20,000','+80,000','+140,000','−20,000'],0,'130 − 50 − 60, in thousands.',20000),
Q('Which statement is a photograph at one date?',['Income statement','Balance sheet','Cash flow statement','Changes in equity'],1),
Q('Revenues €10,000, expenses €4,000, new capital €15,000. Net income?',['€6,000','€10,000','€21,000','€25,000'],0,'Capital is not a revenue.',6000),
Q('Where does net income appear?',['Only in the income statement','Only in the balance sheet','In both statements','In the cash account'],2),
Q('Endogenous wealth is:',['the capital of the founders','the profit created by the firm','the loan of the bank','the credit of the suppliers'],1)]},
{name:'Final MCQ',desc:'The whole session',q:[
Q('Complete: Assets = Liabilities + …',['Revenues','Cash','Equity','Expenses'],2),
Q('Services of €10,000 are sold for cash. Equity:',['increases by €10,000','decreases by €10,000','does not change','increases by €20,000'],0,'',10000),
Q('A creditor is someone:',['who owns shares of the company','to whom the company owes money','who audits the yearly accounts','who buys the products on credit'],1),
Q('Assets +€5,400 and liabilities +€5,400. This can be:',['a purchase financed by a loan','a purchase paid fully in cash','a dividend paid in cash','a sale paid in cash'],0),
Q('An income statement is prepared:',['at one date','for a period','only after an audit','only by large firms'],1),
Q('Expenses are greater than revenues. The company has:',['a net loss','no cash','no equity','a dividend'],0),
Q('Assets €17,800, debt €6,000, capital €10,000. Net income of this first year?',['€1,800','€4,000','€7,800','€11,800'],0,'17,800 − 6,000 − 10,000.',1800),
Q('Which item can appear on a balance sheet?',['Rent expense','Sales revenues','Retained earnings','Cost of goods sold'],2)]}]
}));

/* ================= Session 2 ================= */
const JR=[['','Paid now in cash','40% paid in February'],['Revenues of January','<b>6,500</b>','<b>6,500</b>'],['Cash at the end of January','+6,500','+3,900'],['Accounts receivable','0','+2,600']];
A.MK('compta-2','Session 2','Classified balance sheet and accrual accounting',()=>({id:'fa2',
sections:[
{id:'cla',title:'The classified balance sheet',html:`
<div class="def">A balance sheet is <b>classified</b> when similar items are grouped into classes defined by the accounting standards. The limit between <mark class="k">current</mark> and <mark class="k">non-current</mark> is <b>one year</b>.</div>
<h4>Assets</h4>
${T(['Class','Item','Meaning'],[['<b>Current</b>, less than 1 year','Cash and cash equivalents','cash, bank account, securities that become cash in less than 90 days'],['','Receivables','money to be received: <b>accounts</b> receivable (customers), <b>notes</b> receivable (written promise to pay)'],['','Inventory','bought to be <b>sold</b>: raw material, goods in process, finished goods'],['','Supplies','bought to be <b>used</b> soon: office material, cleaning products'],['<b>Non-current</b>, more than 1 year','PPE: property, plant and equipment','physical items to use for a long time (<b>tangible</b>): land, buildings, vehicles'],['','Intangible assets','no physical substance: patents, licences, brands, software'],['','Long-term investments','property, shares or bonds held to earn a return']])}
<h4>Liabilities and equity</h4>
${T(['Class','Item','Owed to'],[['<b>Current liabilities</b>','Accounts payable','suppliers'],['','Salaries payable','employees'],['','Taxes payable','the government'],['','Short-term loans','banks, usually with interest'],['<b>Non-current liabilities</b>','Long-term loans · notes payable','banks · another party, after a written promise'],['<b>Equity</b>','Share capital','the owners'],['','Retained earnings','profits of <b>previous</b> years kept in the company'],['','Net income of the year','profit of <b>this</b> year, before it is distributed or kept']])}
${KEEP('Inventory, supplies or PPE?','Ask <b>why</b> it was bought. To sell it: inventory. To use it quickly: supplies. To use it for years: PPE. A laptop is inventory in a computer shop and PPE in a bank.')}`},
{id:'ord',title:'In which order?',html:`
${T(['','Europe (used in this course)','United States'],[['Assets','<b>increasing</b> liquidity: non-current first, cash last','decreasing liquidity: cash first'],['Other side','equity, non-current liabilities, then current liabilities','current liabilities first, equity last']])}
<p><b>Liquidity</b> is the speed at which an asset becomes cash. Total assets are the same in both presentations.</p>
${PLUS('Complement: a loan can be in two classes','The part of a long loan that must be repaid in the next 12 months is, strictly, a current liability. The exercises of the course keep the loan on one line, “Financial debt”.')}`},
{id:'acc',title:'Accrual accounting, not cash accounting',html:`
<div class="def"><b>Accrual accounting</b>: revenues and expenses are recorded <mark class="k">when the events really happen</mark>, not when the cash is exchanged.</div>
<p>Cash alone does not show the real performance of a period. It is therefore not accepted for financial statements.</p>
${T(['Principle','Rule','If the payment comes later'],[['<b>Revenue recognition</b>','the revenue is earned when the <mark class="k">performance obligation is satisfied</mark>: the good or service is <b>delivered</b>','<b>accounts receivable</b> (asset): “sale on account”, “credit sale”'],['<b>Expense recognition</b>','the expense exists when the resource is <mark class="k">consumed</mark> or the service used','<b>accounts payable</b> (liability): “purchase on account”']])}
${KEEP('Matching principle','“Let the expenses follow the revenues”: a cost is recorded in the same period as the revenue that it helps to earn.')}
<h4>Fresh Colors, a painter</h4>
<p>The work is done in December: €50,000 of costs, paid in December. The customer is billed €80,000 on December 30 and pays in January.</p>
${T(['','December','January'],[['<b>Accrual</b>: revenue − expense','80,000 − 50,000 = <b>30,000</b>','0'],['Cash accounting (not accepted)','0 − 50,000 = −50,000','80,000']])}`},
{id:'rev',title:'Two questions for each transaction',html:`
<ol class="steps"><li><b>When?</b><small>is the service delivered, or the resource used? This gives the month of the revenue or expense.</small></li><li><b>Paid how?</b><small>now: cash. Later: receivable or payable.</small></li></ol>
<p>In January, J&J sells 500 meals at €8, 250 drinks at €2 and 400 desserts at €5: 4,000 + 500 + 2,000 = <b>€6,500</b>.</p>
${T(JR[0],JR.slice(1))}
<p>The rent of the parking spot for January is €200. Paid on January 31 or on February 5, it is an <b>expense of January</b>.</p>
${T(['','First','Later'],[['Sale, paid now','revenues ↑ · cash ↑','nothing'],['Sale on account','revenues ↑ · <b>accounts receivable</b> ↑','receivable ↓ · cash ↑'],['Expense, paid now','expenses ↑ · cash ↓','nothing'],['Expense on account','expenses ↑ · <b>accounts payable</b> ↑','payable ↓ · cash ↓']])}
${TRAP('Do not count it twice','When the customer finally pays, there is <b>no new revenue</b>. When you pay last month’s salaries, there is <b>no new expense</b>: only the liability disappears.')}`},
{id:'cogs',title:'Cost of goods sold (COGS)',html:`
<p>When goods are delivered, <b>two</b> things must be recorded: the revenue, and the cost of the goods that leave the inventory.</p>
<div class="def"><b>Cost of goods sold</b>: the direct cost of the goods sold by the company. It is usually the first line of the expenses.</div>
${F('COGS = Opening inventory + Purchases − Ending inventory','goods available for sale = opening inventory + purchases')}
${EX('100 cans','J&J buys 100 cans at €1.50 on account, then sells 20 cans at €2.50 on account.<br>Purchase: inventory +150, accounts payable +150. No expense yet.<br>Sale: accounts receivable +50 and revenues +50; inventory −30 and COGS +30.<br>Net income <b>€20</b>, inventory left <b>€120</b>, cash 0.')}
${TRAP('Buying goods is not an expense','The purchase goes into inventory, an <b>asset</b>. Only the goods that are <b>sold</b> become an expense.')}`},
{id:'case',title:'A complete month: the food truck',html:`
<p>April 2023, first month of J&J. The twelve events of the course:</p>
${TAB(C.truck)}
<p>Transactions 3 and 7 change no total: a negotiation is not a transaction, and cooking only turns ingredients into finished goods, still in inventory. Net income is <b>€600</b>.</p>
${PLUS('Nuance: the logo','The logo is recorded here as an intangible asset, like the trademark in the balance sheet of J&J. International standards are stricter: a brand created by the company itself is an expense.')}`},
{id:'comp',title:'Three types of companies',html:`
${T(['Type','Activity','Main cost'],[['<b>Service</b>','sells a service, no physical product','salaries'],['<b>Merchandising</b>','buys and sells goods without transforming them','cost of goods sold'],['<b>Manufacturing</b>','buys materials, transforms them and sells the result','raw materials, work, machines']])}`},
{id:'qual',title:'What makes information useful',html:`
${T(['Fundamental quality','Meaning'],[['<mark class="k">Relevance</mark>','it can change a decision. It has a <b>predictive</b> or <b>confirmatory</b> value. An item is <b>material</b> if its size can influence an investor or a creditor.'],['<mark class="k">Faithful representation</mark>','it shows what really happened: <b>complete, neutral, free from error</b>.']])}
${T(['Enhancing quality','Meaning'],[['Comparability','different companies use the same principles'],['Consistency','the same company uses the same methods every year'],['Verifiability','independent people obtain similar results'],['Timeliness','it arrives early enough to be useful'],['Understandability','it is clear and concise']])}
${T(['Assumption','Meaning'],[['Monetary unit','only what can be expressed in money is recorded'],['Economic entity','each company is separate from its owners and from other companies'],['Going concern','the business will continue for the foreseeable future'],['Periodicity','accounting periods are regular (month, quarter, year), so they can be compared']])}`}],
diagrams:`
<div class="dg"><h3>Which class of assets?</h3><p class="hint">First the time, then the purpose.</p><div class="tree"><div class="node acc">Will it become cash or be used within one year?</div><div class="vline"></div><div class="kids"><div class="node"><b>Yes: current</b><small>cash · receivables · inventory (to sell) · supplies (to use)</small></div><div class="node"><b>No: non-current</b><small>PPE (physical) · intangible · long-term investments</small></div></div></div></div>
<div class="dg"><h3>Event and payment</h3><p class="hint">The event decides the revenue or the expense. The payment decides the second account.</p>${T(['','Paid now','Paid later'],[['<b>I deliver</b>','cash ↑, revenues ↑','accounts receivable ↑, revenues ↑'],['<b>I consume</b>','cash ↓, expenses ↑','accounts payable ↑, expenses ↑']])}</div>
<div class="dg"><h3>The flow of goods</h3><p class="hint">What is not sold stays on the balance sheet.</p>${FLOW}</div>`,
extraTabs:[A.STEP(['truck','ben','sucre']),A.COGS(),
TRI([{title:'Where on the balance sheet?',cats:['Current asset','Non-current asset','Current liability','Non-current liability','Equity'],items:[{t:'Cash',c:0},{t:'Supplies',c:0},{t:'Machinery',c:1},{t:'Retained earnings',c:4},{t:'Bank loan due in 5 years',c:3},{t:'Inventory',c:0},{t:'Intangible assets',c:1},{t:'Share capital',c:4},{t:'Building',c:1},{t:'Bank loan due in 5 months',c:2}]},
{title:'Expense of June?',cats:['Yes, June','No'],items:[{t:'June electricity, bill paid in July',c:0},{t:'May salaries, paid in June',c:1},{t:'Goods bought in June and still in the shop',c:1},{t:'Goods bought in May and sold in June',c:0},{t:'June rent, paid on June 1',c:0},{t:'Repayment of a loan in June',c:1},{t:'Interest of June on the loan',c:0}]},
{title:'Which quality or assumption?',cats:['Relevance','Faithful representation','Consistency','Economic entity'],items:[{t:'The information can change a decision',c:0},{t:'Nothing important is omitted',c:1},{t:'Same method as last year',c:2},{t:'The owner’s private car is not recorded',c:3},{t:'The report is neutral',c:1},{t:'The amount is material',c:0}]}],'Sorting & matching'),
APPTAB(NOSOL,`
<h3 class="ex-h">Exercise 2.1. Ben & Jenny’s</h3><p>Two graduates open a frozen yoghurt stand near Nice. June 2023 is their first month:</p>
<ul><li>each associate brings €4,000; the bank lends €5,000 at 6% a year, payable monthly;</li><li>a van for €3,500 in cash; two yoghurt machines at €1,200 and a freezer at €1,800, payable in 45 days;</li><li>rent of €600 a month, paid at the start of the month;</li><li>1,000 litres of milk at €0.80 in cash; 150 litres are left at the end;</li><li>one litre makes four portions, sold at €2.50 in cash;</li><li>paper cups at €0.10, bought in cash; 680 are left.</li></ul>
<p>How many yoghurts were sold? Prepare the table and the statements.</p>
${SOL('Quantities','<p>Milk used: 1,000 − 150 = 850 litres. Portions: 850 × 4 = <b>3,400</b>. Revenues: 3,400 × 2.50 = <b>€8,500</b>.</p><p>Cost of the milk used: 850 × 0.80 = €680. Milk left: 150 × 0.80 = €120.</p><p>Cups bought: 3,400 + 680 = 4,080, so €408. Cups used: €340. Cups left: €68.</p><p>Interest: 5,000 × 6% ÷ 12 = €25.</p>')}
${SOL('Solution',TAB(C.ben)+IS(C.ben)+BS(C.ben)+'<p class="hint">Assumptions: one cup per yoghurt, everything produced is sold, the interest of June is paid in June, no depreciation (no useful life is given) and no tax.</p>')}
<h3 class="ex-h">Exercise 2.2. Château de Sucre</h3><p>This is not the first period: the table starts with the <b>opening balances</b> of June 30, 2020. Retained earnings of 20,000 = 19,000 + the net income of June, 1,000.</p>${OPEN('sucre')}${STM('sucre')}
${SOL('Solution',TAB(C.sucre)+IS(C.sucre)+BS(C.sucre)+'<p>The €4,000 paid on July 2 are the salaries of <b>June</b>: they were already an expense in June. The €2,000 received on July 23 are not a new revenue.</p>')}
<h3 class="ex-h">Exercise. The food truck in April 2023</h3><p>The table is in the lesson. Build the two statements.</p>
${SOL('Solution',IS(C.truck)+BS(C.truck))}`)],
flashcards:[
K('Balance sheet','Limit between current and non-current?','<b>One year.</b>'),
K('Balance sheet','Inventory or supplies?','Inventory: to <b>sell</b>. Supplies: to <b>use</b> in the short run.'),
K('Balance sheet','Tangible or intangible?','Tangible: physical (PPE). Intangible: patents, licences, brands, software.'),
K('Balance sheet','Order of the assets in Europe?','Increasing liquidity: non-current first, <b>cash last</b>.'),
K('Balance sheet','Retained earnings and net income in this course?','Retained earnings: profits of <b>previous</b> years. Net income of the year: profit of <b>this</b> year.'),
K('Accrual','Accrual accounting?','Revenues and expenses are recorded when the event happens, not when cash moves.'),
K('Accrual','When is a revenue recognised?','When the performance obligation is satisfied: <b>delivery</b>.'),
K('Accrual','When is an expense recognised?','When the resource is <b>consumed</b> or the service used.'),
K('Accrual','Matching principle?','Let the expenses follow the revenues: same period.'),
K('Accrual','Sale on account: which accounts?','Revenues ↑ and accounts receivable ↑. Later: cash ↑ and receivable ↓.'),
K('Accrual','Expense on account: which accounts?','Expenses ↑ and accounts payable ↑. Later: cash ↓ and payable ↓.'),
K('COGS','COGS formula?','Opening inventory + Purchases − Ending inventory'),
K('COGS','A sale of goods: two records?','1. Revenue and cash (or receivable). 2. COGS ↑ and inventory ↓.'),
K('COGS','Goods available for sale?','Opening inventory + Purchases'),
K('Companies','Three types of companies?','Service, merchandising, manufacturing.'),
K('Qualities','Two fundamental qualities?','<b>Relevance</b> and <b>faithful representation</b>.'),
K('Qualities','Five enhancing qualities?','Comparability, consistency, verifiability, timeliness, understandability.'),
K('Qualities','What is material?','An item large enough to influence the decision of an investor or creditor.'),
K('Assumptions','Four assumptions?','Monetary unit, economic entity, going concern, periodicity.')],
S:[
{name:'Part 1',desc:'The classified balance sheet',q:[
Q('A bank loan due in 5 months is:',['a non-current liability','a current liability','a current asset','equity'],1),
Q('A shop sells laptops. The laptops on its shelves are:',['PPE','supplies','inventory','intangible assets'],2),
Q('Software licences are:',['intangible assets','tangible assets','supplies','inventory'],0),
Q('In the European order, the last line of the assets is:',['PPE','inventory','cash','software'],2),
Q('“Net income of the year” is part of:',['liabilities','equity','current assets','revenues'],1),
Q('Salaries payable are owed to:',['the suppliers','the State','the employees','the shareholders'],2),
Q('Shares of another company, kept for many years, are:',['long-term investments','share capital of the firm','cash and cash equivalents','accounts receivable'],0)]},
{name:'Part 2',desc:'Accrual accounting',q:[
Q('Work done and billed in December, paid in January. The revenue belongs to:',['December','January','half to each month','the month of the order'],0),
Q('J&J sells €6,500; 40% will be paid in February. Accounts receivable at the end of January?',['€0','€2,600','€3,900','€6,500'],1,'6,500 × 40%.',2600),
Q('A customer pays a sale of last month. The effect is:',['cash ↑, revenues ↑','cash ↑, accounts receivable ↓','cash ↑, accounts payable ↓','no effect'],1),
Q('January rent paid on February 5. At the end of January there is:',['an expense and a payable','a payable without expense','a receivable','nothing to record'],0),
Q('In July, a company pays the salaries of June. In July this is:',['a new expense','a decrease of a liability','a decrease of revenues','a dividend'],1),
Q('The matching principle says that:',['expenses follow revenues','cash follows expenses','assets follow debts','profits follow dividends'],0),
Q('Costs €50,000 paid in December, sale €80,000 delivered in December, paid in January. Net income of December?',['−€50,000','€0','€30,000','€80,000'],2,'80,000 − 50,000.',30000)]},
{name:'Part 3',desc:'COGS and useful information',q:[
Q('20 cans bought at €1.50 are sold at €2.50. COGS?',['€20','€30','€50','€150'],1,'20 × 1.50.',30),
Q('Goods are bought and none are sold. The expense is:',['the purchase price','the selling price','zero','half of the purchase'],2),
Q('Opening inventory 10,000, purchases 7,000, ending inventory 12,500. COGS?',['4,500','9,500','15,500','29,500'],0,'10,000 + 7,000 − 12,500.',4500),
Q('Milk: 1,000 litres bought, 150 left, 4 portions per litre. Portions sold?',['600','3,400','4,000','4,600'],1,'850 × 4.',3400),
Q('“Complete, neutral, free from error” describes:',['relevance and materiality','timeliness of the report','faithful representation','comparability of firms'],2),
Q('Using the same method from year to year is:',['consistency','materiality','verifiability','going concern'],0),
Q('The private expenses of the owner are not recorded. This is the assumption of:',['the monetary unit','the economic entity','periodicity','going concern'],1)]},
{name:'Final MCQ',desc:'The whole session',q:[
Q('Which one is a current asset?',['A patent','A building','Accounts receivable','Accounts payable'],2),
Q('Accrual accounting records a revenue when:',['the customer sends an order','the goods are delivered','the cash arrives at the bank','the accounting year ends'],1),
Q('A repair is done and will be paid next month. You record:',['nothing before the payment','expenses ↑ and accounts payable ↑','expenses ↑ and accounts receivable ↓','PPE ↑ and accounts payable ↑'],1),
Q('Goods costing €400 are sold for €1,500 cash and €500 credit. Effect on net income?',['+€1,100','+€1,500','+€1,600','+€2,000'],2,'2,000 − 400.',1600),
Q('Loan of €5,000 at 6% a year. Interest for one month?',['€25','€30','€50','€300'],0,'5,000 × 6% ÷ 12.',25),
Q('A company that buys and sells without transformation is a:',['service company','merchandising company','manufacturing company','holding company'],1),
Q('Which pair moves when inventory is bought on account?',['Inventory and share capital','Inventory and accounts payable','Expenses and accounts payable','Inventory and accounts receivable'],1),
Q('An item is material when:',['it has a physical substance and a price','it is large enough to influence a decision','it is paid in cash before the end of the year','it belongs to the class of tangible assets'],1),
Q('A meal is cooked but not sold yet. The ingredients are:',['still in inventory','already an expense','a receivable','a revenue to come'],0)]}]
}));

/* ================= Session 3 ================= */
A.MK('compta-3','Session 3','Depreciation, income tax and COGS',()=>({id:'fa3',
sections:[
{id:'re',title:'Retained earnings and net income, year after year',html:`
<p>French balance sheets show two lines. On December 31, 2024:</p>
${T(['Line','Content'],[['<b>Net income of the year</b>','the profit of 2024'],['<b>Retained earnings</b>','the profits of the previous years that were kept']])}
${F('RE<sub>2024</sub> = RE<sub>2023</sub> + Net income<sub>2023</sub> − Dividends<sub>2023</sub>','the dividend for 2023 is decided in 2024, by the shareholders’ meeting')}
${KEEP('Timeline','<b>Dec 31, 2023</b>: the profit of 2023 is known, no dividend is decided yet. <b>Spring 2024</b>: the shareholders vote the dividend. The part they do not take joins the retained earnings.')}
${EX('Numbers','Retained earnings 2023: 40,000. Net income 2023: 12,000. Dividend voted in 2024: 5,000. Net income 2024: 15,000.<br>On December 31, 2024: retained earnings = 40,000 + 12,000 − 5,000 = <b>47,000</b>, net income of the year = <b>15,000</b>.')}`},
{id:'tan',title:'Tangible assets',html:`
<div class="def"><b>Tangible assets</b> (plant assets, PPE) have a <mark class="k">physical substance</mark>, are <mark class="k">used in the operations</mark>, are <mark class="k">not for sale</mark> and serve for <mark class="k">more than one year</mark>.</div>
<p>On January 2, J&J buys an oven for €16,000. PPE increases by 16,000, and cash decreases (or accounts payable increase) by 16,000. No expense on that day: one asset replaces another.</p>
${T(['Asset','When it is used, it becomes…'],[['Supplies','supplies expense'],['Inventory','cost of goods sold'],['Tangible assets','<b>depreciation</b> expense'],['Intangible assets','<b>amortization</b> expense']])}`},
{id:'dep',title:'What depreciation is',html:`
<div class="def"><b>Depreciation</b>: spreading the <b>cost</b> of a tangible asset over its <b>useful life</b>, in a rational and systematic way.</div>
<p>It applies the expense recognition principle: the oven helps to earn revenues for several years, so each year receives a part of its cost. All tangible assets are depreciable, <b>except land</b>.</p>
${T(['Where','What changes'],[['Income statement','<b>depreciation expense</b> of the period: net income ↓'],['Balance sheet','<b>accumulated depreciation</b>, a negative line under PPE: assets ↓'],['Cash','<b>nothing</b>']])}
${F('Book value = Cost − Accumulated depreciation','also called net amount')}
${TRAP('Expense or accumulated?','The <b>expense</b> concerns one period. The <b>accumulated</b> depreciation adds all the periods since the purchase. PPE itself stays at its original cost.')}
${TRAP('Not a market price','Depreciation does not measure what the asset could be sold for, and it does not put cash aside to replace it.')}`},
{id:'sl',title:'The straight-line method',html:`
<p>Three elements are needed: the initial <b>cost</b>, the <b>useful life</b>, and the <b>residual value</b> (or salvage value), expected at the end.</p>
${F('Annual depreciation = '+fr('Cost − Residual value','Useful life'),'one month = annual amount ÷ 12')}
${EX('The oven, bought on January 1, 2020','(16,000 − 1,000) ÷ 5 = <b>€3,000 a year</b>. After five years, the book value is 1,000, the residual value.')}
${SLT(16000,1000,5,2020,1)}
<h4>Bought during the year</h4>
<p>If the oven is bought on <b>October 1</b>, it is used for only three months in 2020: 3,000 × 3/12 = <b>€750</b>. The last nine months are in 2025: <b>€2,250</b>.</p>
${SLT(16000,1000,5,2020,10)}
${KEEP('Count the months','A 5-year life that starts during the year touches <b>6</b> calendar years. First year + last year = one full year.')}
<p>Two other methods exist, not used in this course: <b>double declining</b> and <b>units of activity</b>.</p>`},
{id:'cost',title:'What belongs to the cost',html:`
<p>The cost includes everything that is necessary to make the asset <b>ready for use</b>.</p>
${T(['Included in the cost','Not included'],[['purchase price','lubricant, electricity, maintenance'],['transport','insurance after the purchase'],['installation, tests','training, interest of the loan']])}
${EX('SolarTech','Machine €80,000, transport and installation €3,000, one year of lubricant €800, residual value €10,000, 5 years.<br>Cost = 80,000 + 3,000 = <b>83,000</b>. Depreciation = (83,000 − 10,000) ÷ 5 = <b>€14,600 a year</b>. The lubricant is an expense as it is used.')}`},
{id:'real',title:'In a real annual report',html:`
<p>In its 2022 accounts, Carrefour shows on the balance sheet only the <b>net</b> amount of its property and equipment. The gross value, €31,277 million, and the accumulated depreciation, about €18,100 million, are in the notes.</p>
${F('Share already used = Accumulated depreciation ÷ Gross value','about 18,100 ÷ 31,277 = 58%')}
<p>A high percentage means that the assets are old and may soon need to be replaced.</p>`},
{id:'tax',title:'Corporate income tax',html:`
${F('Income tax expense = Income before tax × Tax rate')}
<ul><li>The rate depends on the country: <b>25%</b> in France in 2025. The J&J examples use <b>40%</b>.</li><li>In case of a <b>loss</b>, no income tax is due.</li><li>If it is paid later, it becomes a current liability: <b>income tax payable</b>.</li></ul>
${EX('J&J, January 2020','Revenues 6,560 − expenses 3,310 = 3,250. Tax: 3,250 × 40% = <b>1,300</b>. Net income: <b>1,950</b>.')}
${KEEP('Always last','Calculate the tax when all the other revenues and expenses, <b>depreciation and interest included</b>, are recorded.')}`},
{id:'cg',title:'COGS in a shop and in a factory',html:`
${EX('ABC, a shop','Opening inventory 15,000 + purchases 40,000 − ending inventory 10,000 = COGS <b>€45,000</b>.')}
<p>A manufacturer has two inventories. Work in <b>two steps</b>:</p>
<ol class="steps"><li><b>Raw materials used</b><small>opening + purchases − ending</small></li><li><b>COGS</b><small>opening finished goods + raw materials used − ending finished goods</small></li></ol>
${EX('XYZ, a furniture maker','Raw materials used: 12,000 + 25,000 − 8,000 = <b>29,000</b>.<br>COGS: 18,000 + 29,000 − 10,000 = <b>€37,000</b>.')}
${PLUS('A simplification','In real companies, the cost of a product also includes the <b>labour</b> of the people who make it and the <b>overhead</b> (rent, electricity, machines). The course ignores them.')}`}],
diagrams:`
<div class="dg"><h3>The value of the oven goes down in equal steps</h3><p class="hint">Cost 16,000, residual value 1,000, 5 years.</p>${LADDER([16000,13000,10000,7000,4000,1000],'Book value from 16,000 to 1,000 in five equal steps')}</div>
<div class="dg"><h3>One expense, two statements</h3><p class="hint">Cash does not move.</p><div class="cols"><div class="node"><b>Income statement</b><small>depreciation expense +X, net income −X</small></div><div class="node"><b>Balance sheet, assets</b><small>accumulated depreciation −X</small></div><div class="node"><b>Balance sheet, equity</b><small>net income −X</small></div></div></div>
<div class="dg"><h3>From sales to net income</h3><p class="hint">Follow this order at the end of the period.</p><ol class="steps"><li><b>Revenues</b><small>everything delivered</small></li><li><b>COGS</b><small>opening + purchases − ending</small></li><li><b>Other expenses</b><small>paid or not</small></li><li><b>Depreciation</b><small>each asset, right number of months</small></li><li><b>Interest</b><small>debt × rate ÷ 12</small></li><li><b>Tax</b><small>on the profit before tax</small></li></ol></div>`,
extraTabs:[A.DEP(),A.STEP(['pe']),A.COGS(),
TRI([{title:'In the cost of the machine?',cats:['Yes, in the cost','No, an expense'],items:[{t:'Purchase price',c:0},{t:'Transport to the factory',c:0},{t:'Annual insurance',c:1},{t:'Installation',c:0},{t:'Lubricant for one year',c:1},{t:'Tests before the first use',c:0},{t:'Repair after two years',c:1}]},
{title:'What does the asset become?',cats:['Depreciation','Amortization','COGS','Supplies expense','Nothing'],items:[{t:'Delivery truck',c:0},{t:'Patent',c:1},{t:'Goods sold',c:2},{t:'Printer paper used',c:3},{t:'Land',c:4},{t:'Building',c:0},{t:'Software',c:1}]},
{title:'Which statement?',cats:['Income statement','Balance sheet'],items:[{t:'Depreciation expense',c:0},{t:'Accumulated depreciation',c:1},{t:'Income tax expense',c:0},{t:'Income tax payable',c:1},{t:'Cost of goods sold',c:0},{t:'Retained earnings',c:1}]}],'Sorting & matching'),
APPTAB(NOSOL,`
<h3 class="ex-h">Xanadu A/S</h3><p>Machine bought for €96,000, residual value €12,000, 5 years. Calculate the depreciation of each year: a) bought on January 1, 2020; b) bought on April 1, 2020, with the book values.</p>
${SOL('Solution a','<p>(96,000 − 12,000) ÷ 5 = <b>€16,800</b> for each year from 2020 to 2024.</p>')}
${SOL('Solution b','<p>2020: 9 months, 16,800 × 9/12 = <b>€12,600</b>. 2025: 3 months, <b>€4,200</b>.</p>'+SLT(96000,12000,5,2020,4))}
<h3 class="ex-h">Exercise 3.1. SolarTech Manufacturing</h3><p>A machine costs €80,000, useful life 5 years, salvage value €10,000, paid one month after the purchase. Draw the depreciation table: a) bought on January 1, 2023; b) on March 1, 2023; c) on March 1, 2023, with €3,000 of transport and installation and €800 of lubricant for one year, paid in cash.</p>
${SOL('Solution a',SLT(80000,10000,5,2023,1))}
${SOL('Solution b','<p>From March to December: 10 months. 14,000 × 10/12 = €11,666.67.</p>'+SLT(80000,10000,5,2023,3))}
${SOL('Solution c','<p>Cost = 80,000 + 3,000 = 83,000. Annual depreciation = 73,000 ÷ 5 = €14,600.</p>'+SLT(83000,10000,5,2023,3)+'<p>The lubricant is not part of the cost. It is consumed over one year: 10 months in 2023 (€666.67) and 2 months in 2024 (€133.33).</p>')}
${SOL('The three transactions in the table (scenario a)',T(['Transaction','Cash','PPE','Accum. depr.','Accounts payable','Expenses'],[['Purchase on account','','80,000','','80,000',''],['Supplier paid','−80,000','','','−80,000',''],['Depreciation on Dec 31, 2023','','','−14,000','','−14,000'],['<b>Total</b>','<b>−80,000</b>','<b>80,000</b>','<b>−14,000</b>','<b>0</b>','<b>−14,000</b>']])+'<p>In scenario b, the depreciation is −11,666.67. In scenario c, PPE is 83,000 and the depreciation is −12,166.67.</p>')}
<h3 class="ex-h">Exercise 3.2. P&E, fruit juices</h3><p>January 2025. The truck was bought on July 1, 2024: cost €31,500, 8 years, salvage value €7,500. The robot has a useful life of 5 years and a salvage value of €10,000.</p>${OPEN('pe')}${STM('pe')}
${SOL('End-of-month calculations','<ul><li>Loan: 30,000 ÷ 60 = <b>500</b> of principal; 30,000 × 5% ÷ 12 = <b>125</b> of interest.</li><li>Truck: (31,500 − 7,500) ÷ 8 ÷ 12 = <b>250</b>.</li><li>Robot: (55,000 − 10,000) ÷ 5 ÷ 12 = <b>750</b>.</li><li>Income before tax: 35,000 − 15,500 − 1,500 − 1,100 − 10,000 − 125 − 1,000 = <b>5,775</b>.</li><li>Tax: 5,775 × 25% = <b>1,443.75</b>.</li></ul>')}
${SOL('Solution',TAB(C.pe)+IS(C.pe)+BS(C.pe)+'<p>The rent of 2024 paid on January 3 is not an expense of January 2025, and the dividend is not an expense at all.</p>')}`)],
flashcards:[
K('Equity','Retained earnings at the end of 2024?','RE 2023 + Net income 2023 − Dividends for 2023.'),
K('Equity','When is the dividend for 2023 decided?','In <b>2024</b>, by the shareholders’ meeting.'),
K('Assets','Four features of a tangible asset?','Physical, used in operations, not for sale, more than one year.'),
K('Depreciation','Definition of depreciation?','Spreading the cost of a tangible asset over its useful life.'),
K('Depreciation','Which tangible asset is not depreciated?','<b>Land.</b>'),
K('Depreciation','Depreciation or amortization?','Tangible: depreciation. Intangible: amortization.'),
K('Depreciation','Straight-line formula?','(Cost − Residual value) ÷ Useful life'),
K('Depreciation','Book value?','Cost − Accumulated depreciation'),
K('Depreciation','Effect of depreciation on cash?','<b>None.</b>'),
K('Depreciation','Book value at the end of the useful life?','The residual value.'),
K('Depreciation','5-year asset bought on April 1: how many calendar years?','<b>6</b>: 9 months in the first, 3 months in the last.'),
K('Cost','What is included in the cost of an asset?','Price, transport, installation: everything needed to make it ready for use.'),
K('Tax','Income tax expense?','Income before tax × rate. Zero in case of a loss.'),
K('Tax','Corporate tax rate in France in 2025?','<b>25%</b>'),
K('Tax','Tax calculated but not paid?','A current liability: income tax payable.'),
K('COGS','COGS of a manufacturer?','Opening finished goods + raw materials used − ending finished goods.'),
K('COGS','What does real COGS include, beyond materials?','Labour and overhead.')],
S:[
{name:'Part 1',desc:'Depreciation: ideas',q:[
Q('Depreciation is:',['a fall in the market price','the spreading of a cost over time','cash put aside to buy a new asset','the cost of repairs in a year'],1),
Q('Which one is never depreciated?',['A building','A truck','Land','An oven'],2),
Q('Depreciation of the month changes:',['cash and depreciation expense','expenses and accumulated depreciation','the original cost of PPE and cash','accounts payable and retained earnings'],1),
Q('For a patent, we speak of:',['depreciation','amortization','inventory','salvage'],1),
Q('Book value is equal to:',['cost − accumulated depreciation','cost − expected residual value','cost ÷ useful life in years','residual value + annual expense'],0),
Q('Transport and installation of a machine are:',['an expense of the month','part of its cost','a liability','part of COGS'],1)]},
{name:'Part 2',desc:'Depreciation: calculations',q:[
Q('Cost 16,000, residual value 1,000, 5 years. Annual depreciation?',['3,000','3,200','3,400','15,000'],0,'15,000 ÷ 5.',3000),
Q('Same oven, bought on October 1. Depreciation of the first year?',['250','750','2,250','3,000'],1,'3 months out of 12.',750),
Q('Cost 96,000, residual 12,000, 5 years, bought on April 1. First year?',['4,200','12,600','14,400','16,800'],1,'16,800 × 9/12.',12600),
Q('Same machine: book value at the end of the first year?',['71,400','79,200','83,400','91,800'],2,'96,000 − 12,600.',83400),
Q('Price 80,000, installation 3,000, lubricant 800. Cost of the asset?',['80,000','80,800','83,000','83,800'],2,'',83000),
Q('Truck: cost 31,500, salvage 7,500, 8 years. One month of depreciation?',['250','328','3,000','3,938'],0,'24,000 ÷ 96.',250),
Q('Gross value 31,277, accumulated depreciation about 18,100. Share already used?',['42%','58%','73%','173%'],1,'',58)]},
{name:'Part 3',desc:'Tax, COGS and equity',q:[
Q('Income before tax 5,775, rate 25%. Net income?',['1,443.75','4,331.25','5,775','7,218.75'],1,'5,775 × 75%.',4331.25),
Q('A company makes a loss of 2,000. Income tax?',['0','500','800','−500'],0,'',0),
Q('Opening 15,000, purchases 40,000, ending 10,000. COGS?',['35,000','45,000','55,000','65,000'],1,'',45000),
Q('Raw materials: 12,000 at the start, 25,000 bought, 8,000 left. Used?',['21,000','29,000','37,000','45,000'],1,'',29000),
Q('Finished goods 18,000 at the start, 10,000 at the end, 29,000 of materials used. COGS?',['21,000','29,000','37,000','57,000'],2,'18,000 + 29,000 − 10,000.',37000),
Q('RE 40,000, net income 12,000, dividend 5,000. Next retained earnings?',['47,000','52,000','57,000','35,000'],0,'',47000),
Q('Tax of January, payable in February, is on January 31:',['a current asset','a current liability','not recorded yet','a part of equity'],1)]},
{name:'Final MCQ',desc:'The whole session',q:[
Q('The purchase of an oven in cash changes:',['net income','the mix of assets','total equity','total liabilities'],1),
Q('Accumulated depreciation is shown:',['as a non-current liability','as a negative line in the assets','as a line of the cash flow statement','as a deduction from share capital'],1),
Q('Cost 7,200, no residual value, 5 years. One month?',['60','120','144','1,440'],1,'7,200 ÷ 60.',120),
Q('If the useful life is longer, the annual expense is:',['lower','higher','the same','zero'],0),
Q('The tax is calculated on:',['total revenues','the cash received','income before tax','the total assets'],2),
Q('Ending inventory is overstated. COGS is:',['too high','too low','correct','negative'],1,'A larger ending inventory reduces COGS.'),
Q('An 8-year asset is bought on July 1. How many calendar years are concerned?',['7','8','9','10'],2,'6 months in the first and in the ninth.',9),
Q('At the end of its useful life, an asset still appears for:',['its cost','its residual value','its market price','half of its cost'],1),
Q('Loan of 30,000 over 5 years at 5%. First monthly payment, equal principal?',['500','566','625','2,000'],2,'500 + 125.',625)]}]
}));

/* ================= Session 4 ================= */
A.MK('compta-4','Session 4','The cash flow statement',()=>({id:'fa4',
sections:[
{id:'king',title:'Cash is king',html:`
<p>A company can be profitable and still have no cash, for example if its customers pay late. Without cash, it cannot pay its suppliers, salaries, taxes, interest or loans.</p>
<ol class="steps"><li><b>Not enough cash</b><small>payments are due, receipts are late</small></li><li><b>Liquidity problems</b><small>bills stay unpaid</small></li><li><b>Bankruptcy</b><small>even with good products</small></li></ol>
${KEEP('Profit is not cash','Net income uses <b>accruals</b>: credit sales, unpaid bills, depreciation. The cash flow statement keeps only the money that really <b>came in</b> or <b>went out</b>.')}`},
{id:'def',title:'What the statement tells us',html:`
<div class="def">The <b>cash flow statement</b> (CFS) shows the <mark class="k">cash receipts</mark> (inflows) and <mark class="k">cash payments</mark> (outflows) of a period.</div>
<p>It answers three questions: where did the cash come from, what was it used for, and how much did the cash balance change?</p>
<p>Investors use it to judge whether the company can generate cash in the future, pay its debts and dividends, and how it invests and finances itself.</p>`},
{id:'cl',title:'Three types of activities',html:`
${T(['Activity','Inflows (+)','Outflows (−)'],[['<mark class="k">Operating</mark>: the core business','sale of goods and services · <b>interest and dividends received</b>','suppliers of inventory · wages · taxes · other operating expenses · <b>interest paid</b>'],['<mark class="k">Investing</mark>: long-term assets','sale of PPE, intangibles or investments','purchase of PPE, intangibles, shares or bonds of other companies'],['<mark class="k">Financing</mark>: suppliers of capital','issue of shares · new loans','<b>dividends paid</b> · repayment of debt · purchase of its own shares']])}
${TRAP('Interest is not financing','In this course, the <b>interest</b> paid to a bank is <b>operating</b>. The <b>principal</b> repaid is <b>financing</b>. A loan instalment must be split in two.')}
${TRAP('Dividends: two directions','Dividends <b>paid</b> to the shareholders: financing. Dividends <b>received</b> from another company: operating.')}`},
{id:'non',title:'What does not appear',html:`
${T(['Event','Why it is not in the CFS'],[['Sale to be paid in 20 days','no cash yet'],['Expense recognised but not paid','no cash yet'],['Depreciation','never a payment'],['Inventory bought on account','no cash yet'],['Use of supplies','the cash went out at the purchase']])}
<p>When the customer or the company finally pays, the cash appears in <b>that</b> period.</p>`},
{id:'dir',title:'Prepare it with the direct method',html:`
<ol class="steps"><li><b>Keep only the cash column</b><small>every line where cash moved</small></li><li><b>Classify</b><small>operating, investing or financing</small></li><li><b>Add</b><small>A + B + C = change in cash</small></li><li><b>Add the opening cash</b><small>from the previous balance sheet</small></li><li><b>Check</b><small>closing cash = cash on the new balance sheet</small></li></ol>
${T(['Order of presentation',''],[['Operating activities','A'],['Investing activities','B'],['Financing activities','C'],['<b>Net increase or decrease in cash</b>','<b>A + B + C</b>'],['Cash at the beginning of the period','D'],['<b>Cash at the end of the period</b>','<b>D + A + B + C</b>']])}`},
{id:'ex',title:'Example: P&E in January 2025',html:`
<p>The transactions are those of <a href="#compta-3">Session 3</a>, exercise 3.2.</p>
${CF(C.pe)}
<p>Net income is <b>+€4,331.25</b>, but cash <b>falls by €11,125</b>: the robot was paid partly in cash, and a dividend was paid.</p>
${PLUS('Nuance: the part of the robot financed by the loan','The bank pays €30,000 of the robot directly, so no cash moves for P&E. If the €30,000 first arrived in its bank account, you would write −55,000 in investing and +30,000 in financing. The change in cash would be the same.')}`},
{id:'od',title:'When cash becomes negative: the bank overdraft',html:`
<div class="def">Cash is <b>never negative</b> on a balance sheet. The missing amount is a <mark class="k">bank overdraft</mark>, a <b>short-term liability</b> to the bank.</div>
${EX('P&E pays too much','Opening cash 40,000. Robot: −25,000. Salaries: −20,000. Balance: <b>−5,000</b>.<br>Extra line at the end of the period: cash <b>+5,000</b> and bank overdraft <b>+5,000</b>. On the balance sheet: cash 0, bank overdraft 5,000 in the current liabilities.')}
${KEEP('The equation still holds','Assets and liabilities both increase by 5,000. Equity does not change.')}`}],
diagrams:`
<div class="dg"><h3>Three activities, one cash balance</h3><p class="hint">Which question do you ask for each flow?</p><div class="cols"><div class="node acc"><b>Operating</b><small>Is it the daily business? Customers, suppliers, wages, tax, interest</small></div><div class="node acc"><b>Investing</b><small>Is it a long-term asset? Truck, software, land, shares of others</small></div><div class="node acc"><b>Financing</b><small>Is it an owner or a lender? Shares, loans, dividends paid</small></div></div></div>
<div class="dg"><h3>One loan instalment, two activities</h3><p class="hint">P&E pays €625.</p>${T(['Part','Amount','Activity','Expense?'],[['Principal','500','financing','no'],['Interest','125','operating','yes']])}</div>
<div class="dg"><h3>Profit or cash?</h3><p class="hint">The same month, two different pictures.</p>${T(['Event','Net income','Cash'],[['Sale on account','↑','no change'],['Customer pays later','no change','↑'],['Depreciation','↓','no change'],['Machine bought in cash','no change','↓'],['Loan received','no change','↑'],['Rent of the month paid','↓','↓']])}</div>`,
extraTabs:[A.CFT(),A.STEP(['pe','truck','bike']),
TRI([{title:'Operating, investing or financing?',cats:['Operating','Investing','Financing'],items:[{t:'Issue of new shares',c:2},{t:'Purchase of inventory',c:0},{t:'Dividend paid',c:2},{t:'Service delivered and paid',c:0},{t:'Advertising paid',c:0},{t:'Purchase of equipment',c:1},{t:'Sale of old equipment',c:1},{t:'Purchase of land',c:1},{t:'Loan from a bank',c:2},{t:'Salaries paid',c:0},{t:'3-year loan received from another company',c:2}]},
{title:'Tricky cases',cats:['Operating','Investing','Financing','Not in the CFS'],items:[{t:'Interest paid to the bank',c:0},{t:'Principal of a loan repaid',c:2},{t:'Dividend received',c:0},{t:'Depreciation',c:3},{t:'Goods sold, payable in 20 days',c:3},{t:'Income tax paid',c:0},{t:'Shares of another firm bought',c:1},{t:'Rent expense not paid yet',c:3}]}],'Sorting & matching'),
APPTAB(NOSOL,`
<h3 class="ex-h">Alpha Company</h3><p>Classify each event of 2020 and say if it is an inflow or an outflow: shares issued €20,000 in cash; equipment bought €200,000 in cash; operating charges paid €7,000; payment of a €10,000 rent expense postponed; land sold at its cost, €250,000, in cash; dividend paid €18,000; merchandise sold €20,000 in cash; suppliers paid €5,000; interest paid €1,000; dividends received €12,000; loan repaid €3,000; goods sold, payable in 20 days.</p>
${SOL('Solution',T(['Activity','Flows','Total'],[['Operating','+20,000 − 7,000 − 5,000 − 1,000 + 12,000','<b>+19,000</b>'],['Investing','−200,000 + 250,000','<b>+50,000</b>'],['Financing','+20,000 − 18,000 − 3,000','<b>−1,000</b>'],['<b>Change in cash</b>','','<b>+68,000</b>']])+'<p>The postponed rent and the credit sale are <b>not</b> in the statement: no cash moved.</p>')}
<h3 class="ex-h">Exercise 4.1. Wapidoo</h3><p>October 2021, opening cash €5,600. Cash movements: sales €34,500; payment of merchandise bought in September €15,600; loan repaid €5,000 and interest €75; make-up bought €5,000; new truck €25,000; old truck sold €4,000; new shares €10,000; new loan €5,000; income tax €500; customers of September €11,000; YouTube advertisement that starts in December €1,500; dividends €2,000.</p>
${SOL('Solution',ST('Cash flow statement · Wapidoo','for October 2021 · direct method',[['Operating activities','','h'],['Sales in cash',34500],['Customers of September',11000],['Merchandise of September',-15600],['Make-up',-5000],['Interest',-75],['Income tax',-500],['Advertisement',-1500],['Net cash from operating activities',22825,'t'],['Investing activities','','h'],['New truck',-25000],['Old truck',4000],['Net cash from investing activities',-21000,'t'],['Financing activities','','h'],['New shares',10000],['New loan',5000],['Loan repaid',-5000],['Dividends',-2000],['Net cash from financing activities',8000,'t'],['Net change in cash',9825,'t'],['Cash at the beginning',5600],['Cash at the end',15425,'t']])+'<p>The advertisement will be an <b>expense</b> of December, but the cash goes out in October: it is in this statement.</p>')}
<h3 class="ex-h">Exercise 4.2. P&E, continued</h3><p>Prepare the cash flow statement of January 2025 from the table of exercise 3.2.</p>
${SOL('Solution',CF(C.pe)+'<p>Check: 28,875 is the cash on the balance sheet of January 31, 2025.</p>')}
<h3 class="ex-h">Complement. The food truck in April 2023</h3><p>Use the table of <a href="#compta-2">Session 2</a>.</p>
${SOL('Solution',CF(C.truck)+'<p>The €4,000 paid to the suppliers is split: €1,000 of ingredients (operating) and €3,000 of equipment (investing).</p>')}`)],
flashcards:[
K('Cash','Why can a profitable company go bankrupt?','It can lack <b>cash</b>: customers pay late, bills are due now.'),
K('CFS','What does the cash flow statement show?','The cash receipts and payments of a period, by activity.'),
K('CFS','The three activities?','Operating, investing, financing.'),
K('CFS','Operating activities?','The core business: customers, suppliers, wages, taxes, interest.'),
K('CFS','Investing activities?','Purchase and sale of <b>long-term assets</b>.'),
K('CFS','Financing activities?','Shareholders and lenders: shares, loans, repayments, dividends paid.'),
K('Traps','Interest paid: which activity?','<b>Operating.</b>'),
K('Traps','Loan principal repaid?','<b>Financing.</b>'),
K('Traps','Dividends paid? Dividends received?','Paid: financing. Received: operating.'),
K('Traps','Depreciation in the direct method?','It does not appear: no cash moves.'),
K('Traps','Sale on account?','Not in the CFS until the customer pays.'),
K('Method','Order of the statement?','Operating, investing, financing, change in cash, opening cash, closing cash.'),
K('Method','Where is the opening cash?','On the balance sheet at the end of the <b>previous</b> period.'),
K('Method','Final check?','Closing cash = cash on the new balance sheet.'),
K('Overdraft','Cash is −5,000. What do you do?','Cash = 0 and a <b>bank overdraft of 5,000</b> in the current liabilities.')],
S:[
{name:'Part 1',desc:'Classify the flows',q:[
Q('Buying a delivery truck in cash is:',['operating','investing','financing','not in the statement'],1),
Q('Interest paid to the bank is, in this course:',['operating','investing','financing','not in the statement'],0),
Q('Repaying the principal of a loan is:',['operating','investing','financing','an expense'],2),
Q('A dividend paid to shareholders is:',['operating','investing','financing','not in the statement'],2),
Q('A dividend received from another company is:',['operating','investing','financing','equity'],0),
Q('Selling an old machine for cash is:',['an operating inflow','an investing inflow','a financing inflow','an investing outflow'],1),
Q('Income tax paid is:',['operating','investing','financing','never recorded'],0)]},
{name:'Part 2',desc:'Prepare the statement',q:[
Q('Which event is absent from the statement?',['Wages paid','Goods sold on account','A new bank loan','Land bought in cash'],1),
Q('Operating +22,825, investing −21,000, financing +8,000. Change in cash?',['+1,825','+9,825','+15,425','+51,825'],1,'',9825),
Q('Change +9,825, opening cash 5,600. Closing cash?',['4,225','9,825','15,425','21,025'],2,'',15425),
Q('The opening cash is found on:',['the last income statement','the previous balance sheet','the contract of the bank loan','the next balance sheet'],1),
Q('An advertisement for December is paid in October. In the October statement it is:',['absent','an operating outflow','an investing outflow','a financing outflow'],1),
Q('A payment of 625 includes 500 of principal. Operating part?',['0','125','500','625'],1,'',125)]},
{name:'Final MCQ',desc:'The whole session',q:[
Q('Net income is positive but cash falls. A possible reason:',['a machine was bought in cash','a bank loan was received','customers paid in advance','new shares were issued'],0),
Q('Depreciation reduces:',['cash and profit','profit, not cash','cash, not profit','neither'],1),
Q('Bank overdraft is:',['a negative asset','a current liability','an expense','a part of equity'],1),
Q('Cash 40,000, then −25,000 and −20,000. The balance sheet shows:',['cash −5,000','cash 0 and overdraft 5,000','cash 5,000','only an expense of 5,000'],1),
Q('Issuing shares for cash is:',['an operating inflow','an investing inflow','a financing inflow','a revenue'],2),
Q('Operating flows: +20,000, −7,000, −5,000, −1,000, +12,000. Total?',['+7,000','+19,000','+21,000','+45,000'],1,'',19000),
Q('Buying shares of another company to keep them is:',['operating','investing','financing','a dividend'],1),
Q('Closing cash in the statement must be equal to:',['net income of the period','cash on the balance sheet','the total of current assets','the change in equity'],1),
Q('Lack of cash first leads to:',['higher net profits','liquidity problems','more share capital','lower income taxes'],1)]}]
}));

/* ================= Toolkit ================= */
A.MK('compta-ex','Toolkit','Formulas, method, full case and lexicon',()=>({id:'fax',
sections:[
{id:'for',title:'All the formulas',html:`
${T(['Name','Formula','Session'],[['Accounting equation','Assets = Liabilities + Equity','1'],['Net income','Revenues − Expenses','1'],['Change in equity','New capital + Net income − Dividends','1'],['Monthly principal (equal parts)','Loan ÷ number of months','1'],['Monthly interest','Remaining loan × annual rate ÷ 12','1'],['COGS','Opening inventory + Purchases − Ending inventory','2, 3'],['Raw materials used','Opening + Purchases − Ending','3'],['Retained earnings, year N','RE<sub>N−1</sub> + Net income<sub>N−1</sub> − Dividends<sub>N−1</sub>','3'],['Straight-line depreciation','(Cost − Residual value) ÷ Useful life','3'],['First year','Annual amount × months of use ÷ 12','3'],['Book value','Cost − Accumulated depreciation','3'],['Income tax','Income before tax × rate, 0 if loss','3'],['Change in cash','Operating + Investing + Financing','4'],['Closing cash','Opening cash + Change in cash','4']])}`},
{id:'met',title:'The method, from the text to the statements',html:`
<ol class="steps"><li><b>Opening line</b><small>copy the last balance sheet; last period’s net income joins the retained earnings</small></li><li><b>One line per transaction</b><small>at least two accounts, check the balance</small></li><li><b>End of period</b><small>COGS, interest, depreciation, unpaid bills, tax last</small></li><li><b>Totals</b><small>assets = liabilities + equity</small></li><li><b>Income statement</b><small>revenue and expense columns</small></li><li><b>Balance sheet</b><small>totals of all the other columns, plus net income</small></li><li><b>Cash flow statement</b><small>cash column, line by line</small></li></ol>
${KEEP('Three checks','1. The table balances. 2. The net income is the same in the income statement and in the balance sheet. 3. The closing cash is the same in the cash flow statement and in the balance sheet.')}`},
{id:'gui',title:'Which accounts move?',html:`
${T(['You read…','Accounts'],[['“invests in exchange for shares”','cash ↑ · share capital ↑'],['“takes out a loan”','cash (or the asset bought) ↑ · financial debt ↑'],['“purchases… on account / on credit”','asset or inventory ↑ · accounts payable ↑'],['“sells… on account”','accounts receivable ↑ · revenues ↑, <b>and</b> COGS ↑ · inventory ↓'],['“pays the salaries of last month”','cash ↓ · salaries payable ↓, no expense'],['“receives the bill, payable later”','expenses ↑ · accounts payable ↑'],['“customers settle their accounts”','cash ↑ · accounts receivable ↓'],['“pays the instalment”','cash ↓ · debt ↓ (principal) · expenses ↑ (interest)'],['“distributes a dividend”','cash ↓ · dividends ↑, equity ↓'],['“uses / consumes”','asset ↓ · expenses ↑'],['“negotiates”, “signs”, “prepares”','nothing'],['“end-of-period entries”','depreciation, then income tax']])}`},
{id:'th',title:'Theory: model answers',html:`
${EX('Why is accrual accounting used instead of cash accounting?','“Cash accounting mixes the periods. Under accrual accounting, a revenue is recorded when the good is <b>delivered</b> and an expense when the resource is <b>consumed</b>. Costs are matched with the revenues they help to earn, so net income shows the real performance of the period.”')}
${EX('Why is a dividend not an expense?','“An expense is the cost of resources used to earn revenues. A dividend is a <b>distribution</b> of profit to the owners. It reduces equity through retained earnings and does not appear in the income statement.”')}
${EX('Explain depreciation to a manager.','“The machine will help us for five years, so we spread its cost over five years. The expense reduces our profit each year, but <b>no cash</b> goes out: the cash went out at the purchase.”')}
${EX('Can a profitable company go bankrupt?','“Yes. Profit includes sales that are not paid yet. If customers pay late and bills are due, the company has <b>no cash</b>. This is why the cash flow statement completes the income statement.”')}
${EX('Current or non-current: why does it matter?','“Current assets become cash within one year, and current liabilities must be paid within one year. Comparing them shows whether the company can pay its <b>short-term</b> debts.”')}`},
{id:'mis',title:'Points to correct in the documents',html:`
${T(['Document','Correction'],[['Session 3, slide 24','it writes “Ending inventory = Opening + Purchases <b>+</b> COGS”. The sign must be <b>minus</b>. The second line of the slide is right.'],['Session 3, slide 22','the example shows expenses of 3,960. The lines add up to <b>3,310</b>, and 6,560 − 3,310 = 3,250.'],['Session 4, exercises 3.2 and 4.2','the truck is said to be bought on July 1, <b>2023</b>. With 250 a month, the accumulated depreciation of 1,500 means six months: July 1, <b>2024</b>, as in the exercise sheet.'],['Session 4, exercise 4.2','question 4 asks for January 2023: it is January <b>2025</b>.'],['Session 1, exercise 1.1','“ten transactions” are announced, nine are listed.'],['Session 1, balance sheet of J&J','accumulated depreciation is 175, but the expense of this first month is 135. The two should be equal; the slides do not say which one is right.']])}`},
{id:'lex',title:'English–French lexicon',html:`
${T(['English','French'],[['balance sheet','bilan'],['income statement','compte de résultat'],['cash flow statement','tableau de flux de trésorerie'],['asset, liability, equity','actif, passif (dettes), capitaux propres'],['share capital','capital social'],['retained earnings','report à nouveau et réserves'],['net income','résultat net'],['revenues, expenses','produits, charges'],['accounts receivable, payable','créances clients, dettes fournisseurs'],['inventory, supplies','stocks, fournitures'],['cost of goods sold','coût des marchandises vendues'],['property, plant and equipment','immobilisations corporelles'],['intangible assets','immobilisations incorporelles'],['depreciation, amortization','amortissement (corporel, incorporel)'],['useful life, residual value','durée d’utilisation, valeur résiduelle'],['book value','valeur nette comptable'],['accrual accounting','comptabilité d’engagement'],['on account, on credit','à crédit'],['bank overdraft','découvert bancaire'],['going concern','continuité d’exploitation'],['stakeholders','parties prenantes'],['auditor','commissaire aux comptes']])}`}],
diagrams:`
<div class="dg"><h3>One table, three statements</h3><p class="hint">Each column of the table has its place.</p>${T(['Columns','Statement'],[['Revenues, expenses','<b>income statement</b>, gives net income'],['Assets, liabilities, capital, retained earnings, dividends','<b>balance sheet</b>, receives net income'],['Cash, line by line','<b>cash flow statement</b>, gives closing cash']])}</div>
<div class="dg"><h3>How the statements fit together</h3><p class="hint">Two photographs and, between them, the film.</p>${LINK}</div>`,
extraTabs:[
APPTAB('This full case was written for these sheets, to practise the four sessions together. It does not come from the course.',`
<h3 class="ex-h">Full case. Lumen Bikes</h3><p>A bike shop, month of March. Prepare the table, the income statement, the balance sheet and the cash flow statement.</p>${OPEN('bike')}${STM('bike').replace('The bikes left in the shop cost €4,600.','A count shows that the bikes left in the shop cost €4,600. Calculate the COGS.')}
${SOL('Help: the four calculations','<ul><li>COGS = 4,000 + 9,000 − 4,600 = <b>8,400</b></li><li>Depreciation: 24,000 ÷ 60 = 400 and 7,200 ÷ 60 = 120, total <b>520</b></li><li>Income before tax: 16,000 − 8,400 − 2,500 − 300 − 40 − 520 = <b>4,240</b></li><li>Tax: 4,240 × 25% = <b>1,060</b></li></ul>')}
${SOL('The table',TAB(C.bike))}
${SOL('Income statement and balance sheet',IS(C.bike)+BS(C.bike))}
${SOL('Cash flow statement',CF(C.bike)+'<p>Net income is 3,180 and cash increases by 4,660. The two numbers have no reason to be equal.</p>')}`),
A.STEP(['bike','pe','sucre','ben','truck','sb','chen','soft']),A.DEP(),A.COGS(),A.CFT(),A.EQ()],
flashcards:[
K('Reflex','“On account”: which account?','Seller: accounts receivable. Buyer: accounts payable.'),
K('Reflex','“Pays last month’s salaries”?','Liability ↓ and cash ↓. No expense.'),
K('Reflex','“Receives the electricity bill, payable later”?','Expense now, accounts payable.'),
K('Reflex','“Goods delivered”?','Revenue <b>and</b> cost of goods sold.'),
K('Reflex','“Signs a contract”, “negotiates”?','Nothing to record.'),
K('Reflex','“Pays the instalment of the loan”?','Principal: debt ↓. Interest: expense.'),
K('Check','Three checks at the end?','The table balances; same net income twice; same closing cash twice.'),
K('Order','Which calculation comes last?','Income <b>tax</b>, after depreciation and interest.'),
K('Lexicon','Compte de résultat?','Income statement'),
K('Lexicon','Bilan?','Balance sheet'),
K('Lexicon','Créances clients?','Accounts receivable'),
K('Lexicon','Valeur nette comptable?','Book value')],
S:[
{name:'Which accounts?',desc:'From the sentence to the accounts',q:[
Q('“Purchases inventory on account”:',['inventory ↑, cash ↓','inventory ↑, accounts payable ↑','COGS ↑, accounts payable ↑','inventory ↑, accounts receivable ↑'],1),
Q('“Pays the rent of last year, not paid before”:',['expenses ↑, cash ↓','rent payable ↓, cash ↓','equity ↓, cash ↓','rent payable ↑, cash ↓'],1),
Q('“Buys a robot, partly with a loan”:',['PPE ↑, cash ↓, debt ↑','PPE ↑, cash ↑, debt ↑','expenses ↑, cash ↓, debt ↑','PPE ↑, cash ↓, equity ↑'],0),
Q('“Distributes a cash dividend”:',['cash ↓, expenses ↑','cash ↓, equity ↓','cash ↓, debt ↓','no effect'],1),
Q('“Records one month of depreciation”:',['cash ↓, depreciation expense ↑','accumulated depreciation ↑, expenses ↑','original cost of PPE ↓, retained earnings ↓','accounts payable ↑, expenses ↑'],1),
Q('“The customer transfers the amount due”:',['cash ↑, revenues ↑','cash ↑, accounts receivable ↓','cash ↑, accounts payable ↑','cash ↑, equity ↑'],1)]},
{name:'Final MCQ',desc:'Link the statements',q:[
Q('Revenues 16,000, COGS 8,400, other expenses 3,360, tax 25%. Net income?',['1,060','3,180','4,240','7,600'],1,'4,240 × 75%.',3180),
Q('Net income appears in the balance sheet inside:',['the current assets','the liabilities','the equity','the cash line'],2),
Q('Depreciation is present in:',['the income statement only','the cash flow statement and the income statement','the income statement and the balance sheet','the balance sheet only'],2),
Q('Opening RE 7,000, dividend 1,000 paid this month. RE line at the end?',['6,000','7,000','8,000','9,180'],0,'Net income of the month is on its own line.',6000),
Q('A new loan of 10,000 changes:',['net income','cash and debt','revenues','retained earnings'],1),
Q('Assets do not equal liabilities plus equity. The first thing to do is:',['change the cash until the totals agree','look for a line with one account only','add an expense for the difference','ignore the gap if it is small enough'],1),
Q('Which statement uses the opening cash?',['The income statement','The cash flow statement','None','The statement of COGS'],1)]}]
}));

/* ================= Examens blancs ================= */
const FIN=[
{name:'Mock MCQ 1',desc:'14 questions, one company from the first day to the statements',q:[
Q('Two friends open a bakery with €30,000 of savings. This increases:',['revenues','share capital','retained earnings','financial debt'],1),
Q('The bank lends €24,000 over 48 months at 6% a year. Monthly principal?',['€120','€500','€620','€1,440'],1,'24,000 ÷ 48.',500),
Q('Interest of the first month?',['€30','€120','€500','€1,440'],1,'24,000 × 6% ÷ 12.',120),
Q('An oven costs €13,000, installation €800, residual value €1,800, 5 years. Annual depreciation?',['€2,240','€2,400','€2,600','€2,760'],1,'(13,800 − 1,800) ÷ 5.',2400),
Q('The oven is used from October 1. Depreciation of the first year?',['€200','€600','€1,800','€2,400'],1,'3 months.',600),
Q('Flour: €0 at the start, €5,000 bought, €1,200 left. COGS?',['€1,200','€3,800','€5,000','€6,200'],1,'',3800),
Q('Sales are €14,000, of which 25% will be paid next month. Revenue of the month?',['€3,500','€10,500','€14,000','€17,500'],2,'Delivery counts, not cash.',14000),
Q('Accounts receivable at the end of the month?',['€0','€3,500','€10,500','€14,000'],1,'',3500),
Q('The electricity bill of the month (€400) is unpaid. On the balance sheet:',['nothing','a current liability of €400','an asset of €400','a non-current liability of €400'],1),
Q('Income before tax is €6,000, tax rate 25%. Net income?',['€1,500','€4,500','€6,000','€7,500'],1,'',4500),
Q('The payment of the oven is, in the cash flow statement:',['operating','investing','financing','absent'],1),
Q('The unsold flour appears in:',['the expenses','the inventory','the supplies expense','the revenues'],1),
Q('A dividend of €1,000 is paid. Net income:',['falls by €1,000','does not change','rises by €1,000','becomes zero'],1),
Q('The last check of the cash flow statement compares closing cash with:',['the net income of the month','the cash of the balance sheet','the sales paid in cash','the capital of the owners'],1)]},
{name:'Mock MCQ 2',desc:'14 questions, all the sessions',q:[
Q('Which one is a fundamental quality of information?',['Timeliness','Relevance','Consistency','Understandability'],1),
Q('Assets rise by €9,000 and liabilities by €4,000. Equity:',['rises by €5,000','rises by €13,000','falls by €5,000','does not change'],0,'',5000),
Q('A note receivable is:',['a liability','an asset','an expense','equity'],1),
Q('Cost €60,000, residual €6,000, 9 years. Book value after 2 full years?',['€46,667','€48,000','€54,000','€42,000'],1,'60,000 − 2 × 6,000.',48000),
Q('Supplies: €300 at the start, €500 bought, €150 left. Expense?',['€350','€500','€650','€950'],2,'',650),
Q('Sale of goods for €2,000 on account, cost €1,300. Total assets change by:',['−€1,300','+€700','+€2,000','+€3,300'],1,'Receivable +2,000, inventory −1,300.',700),
Q('Operating −€2,000, investing −€6,000, financing +€5,000, opening cash €1,000. The balance sheet shows:',['cash −€2,000','overdraft €2,000','overdraft €3,000','cash €1,000'],1,'1,000 − 3,000 = −2,000.'),
Q('Profit before tax is −€3,000. The tax is:',['€0','€750','−€750','€1,200'],0,'',0),
Q('Which event changes net income?',['A loan received','A purchase of land','One month of depreciation','Customers settling accounts'],2),
Q('“Each company is separate from its owners” is the assumption of:',['going concern','economic entity','monetary unit','periodicity'],1),
Q('In the European format, which class of liabilities comes last?',['Non-current liabilities','Current liabilities','Equity','Intangible assets'],1),
Q('RE 2023: €20,000. Net income 2023: €9,000. Dividend for 2023: €4,000. RE at the end of 2024?',['€15,000','€24,000','€25,000','€29,000'],2,'',25000),
Q('Interest received and dividends received are:',['operating inflows','investing inflows','financing inflows','not cash flows'],0),
Q('Goods bought in May are sold in June and paid by the customer in July. COGS belongs to:',['May','June','July','the end of the year'],1)]}];
CH['compta-final']=function(){const pool=[];M.courses.find(c=>c.id==='compta').chapters.forEach(x=>{if(x.final)return;(CH[x.id]().qcmSeries||[]).forEach(s=>s.q.forEach(q=>pool.push({...q,src:x.label})))});A.SER(FIN).forEach(s=>s.q.forEach(q=>pool.push(q)));return {id:'final-compta',onlyQuiz:true,flashcards:[],qcm:[],qcmSeries:FIN,mixPool:pool,mixName:'Random mock MCQ',mixDesc:'20 questions drawn from the '+pool.length+' questions of the course'}};
QX.compta={chapters:{},finals:FIN};

/* ================= Fiches « l’essentiel » ================= */
Object.assign(ESS,{
'compta-1':{idea:'What the company <b>owns</b> always equals what it <b>owes</b> plus what belongs to its <b>owners</b>.',blocks:[
{t:'The equation',k:'def',items:[['Assets','owned or controlled, past event, future benefits'],['Liabilities','obligations to creditors'],['Equity','residual interest of the owners']]},
{t:'Equity moves with',k:'tab',head:['+','−'],rows:[['share capital','dividends'],['revenues','expenses']]},
{t:'Four statements',k:'def',items:[['Income statement','revenues − expenses, period'],['Balance sheet','assets, liabilities, equity, one date'],['Cash flow statement','cash in and out, period'],['Changes in equity','period']]},
{t:'Typical entries',k:'list',items:['Loan received: cash ↑, debt ↑','Asset bought in cash: asset ↑, cash ↓','Expense paid: cash ↓, equity ↓']},
{t:'Two types',k:'tab',head:['Financial','Managerial'],rows:[['mandatory, rules','optional, free'],['external and internal','internal']]},
{t:'Traps',k:'trap',items:['A dividend is not an expense','Buying an asset is not an expense','Loan: only the interest is an expense']}]},
'compta-2':{idea:'Record revenues when you <b>deliver</b> and expenses when you <b>consume</b>, whatever the date of <b>payment</b>.',blocks:[
{t:'Current (&lt; 1 year)',k:'list',items:['Cash, receivables, inventory, supplies','Accounts, salaries and taxes payable, short-term loans']},
{t:'Non-current (&gt; 1 year)',k:'list',items:['PPE, intangibles, long-term investments','Long-term loans, notes payable']},
{t:'Paid later?',k:'def',items:[['I sell','accounts receivable (asset)'],['I buy or consume','accounts payable (liability)']]},
{t:'COGS',k:'list',items:['Opening + Purchases − Ending inventory','At the sale: revenue <b>and</b> COGS']},
{t:'Useful information',k:'def',items:[['Fundamental','relevance, faithful representation'],['Enhancing','comparable, consistent, verifiable, timely, understandable'],['Assumptions','monetary unit, entity, going concern, periodicity']]},
{t:'Traps',k:'trap',items:['Customer pays later: no second revenue','June salaries paid in July: no July expense','Purchase of goods = inventory, not expense']}]},
'compta-3':{idea:'The cost of a tangible asset is <b>spread</b> over its useful life; income <b>tax</b> comes last.',blocks:[
{t:'Straight line',k:'list',items:['(Cost − Residual value) ÷ Useful life','First year: × months ÷ 12','Book value = Cost − Accumulated depreciation']},
{t:'Example',k:'list',items:['16,000 − 1,000 over 5 years: 3,000 a year','From October 1: 750, then 4 × 3,000, then 2,250']},
{t:'Cost of the asset',k:'tab',head:['In','Out'],rows:[['price, transport','maintenance'],['installation','insurance, lubricant']]},
{t:'Income tax',k:'list',items:['Income before tax × rate','France 25% (2025) · loss: 0','Unpaid: income tax payable']},
{t:'COGS in a factory',k:'flow',items:['Raw materials used','+ opening finished goods','− ending finished goods']},
{t:'Retained earnings',k:'list',items:['RE<sub>N</sub> = RE<sub>N−1</sub> + NI<sub>N−1</sub> − Div<sub>N−1</sub>']},
{t:'Traps',k:'trap',items:['Land is not depreciated','Depreciation moves no cash','Expense of the year ≠ accumulated']}]},
'compta-4':{idea:'<b>Profit is not cash</b>: classify each real cash movement as operating, investing or financing.',blocks:[
{t:'Three activities',k:'def',items:[['Operating','customers, suppliers, wages, tax, <b>interest</b>'],['Investing','long-term assets bought or sold'],['Financing','shares, loans, principal, dividends paid']]},
{t:'Order',k:'flow',items:['A operating','B investing','C financing','+ opening cash','= closing cash']},
{t:'Not in the statement',k:'list',items:['Sales and purchases on account','Depreciation','Unpaid expenses']},
{t:'Overdraft',k:'list',items:['Cash is never negative','Cash 0, bank overdraft in current liabilities']},
{t:'P&E',k:'tab',head:['Activity','Cash'],rows:[['Operating','+17,375'],['Investing','−25,000'],['Financing','−3,500'],['Change','−11,125']]},
{t:'Traps',k:'trap',items:['Interest: operating. Principal: financing','Dividends received: operating. Paid: financing','Closing cash = balance sheet']}]},
'compta-ex':{idea:'One <b>table</b> gives the three statements: balance every line, finish with depreciation and <b>tax</b>.',blocks:[
{t:'Method',k:'flow',items:['Opening line','Transactions','End of period','Totals','Statements']},
{t:'Formulas',k:'list',items:['A = L + E','COGS = opening + purchases − ending','Depreciation = (cost − residual) ÷ life','Interest = debt × rate ÷ 12','Tax = income before tax × rate']},
{t:'Words → accounts',k:'def',items:[['on account','receivable or payable'],['instalment','principal + interest'],['end of period','COGS, depreciation, tax'],['negotiates','nothing']]},
{t:'Three checks',k:'list',items:['A = L + E','Same net income twice','Same closing cash twice']},
{t:'Traps',k:'trap',items:['Dividend: equity, not expense','Tax: always last','Opening RE includes last period’s net income']}]}
});
})();
