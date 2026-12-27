/* Advanced Excel (S2) en anglais : fiches des Blocks 6 à 9, exercices, anciens examens et vidéos.
   Traduction de index.html (CH["excelii-…"], ESS), excel-s2-ex.js et xl-videos-s2.js : si le français change, reporter le changement ici.
   Chargé seulement quand la case « English » est cochée (voir excel-s2-lang.js). Mêmes identifiants, donc même progression. */
(function(){
if(!window.XLE)return;
const CH={},ESS={};
Object.assign(ESS,{"excelii-6": {"idea": "", "blocks": [{"t": "Formulas", "k": "tab", "head": ["Formula or tool", "What it does"], "rows": [["<code class=\"fx\">Blocks 1 to 5</code>", "XLOOKUP, $, Paste Special, COUNTIF(S), SUMIF(S), AVERAGEIF(S), SUMPRODUCT, CORREL, VAR, STDEV, FREQUENCY, PERCENTILE, QUARTILE"], ["<b>Import a .csv or .txt file</b>: <span class=\"p1\">File Origin</span>, <span class=\"p2\">Delimiter</span>, <span class=\"p3\">Load / Transform Data</span>", "import a .csv / .txt file (then Save As .xlsx)"], ["<b>Text to Columns</b>: <span class=\"p1\">Delimited / Fixed width</span>, <span class=\"p2\">Delimiters</span>, <span class=\"p3\">Column data format</span>, <span class=\"p4\">Destination</span>, <span class=\"p5\">Advanced</span>", "split a text column into several columns"], ["<b>Unlock the input cells</b>: <span class=\"p1\">Locked</span>, <span class=\"p2\">Hidden</span>", "choose what stays editable"], ["<b>Protect Sheet</b>: <span class=\"p1\">Password to unprotect sheet</span>, <span class=\"p2\">Allow all users of this worksheet to</span>", "prevent changes to locked cells"], ["<code class=\"fx\">=<b>SUM</b>(<span class=\"p1\">C2:C500</span>)</code>", "prefer a precise range to C:C"]]}]}, "excelii-7": {"idea": "", "blocks": [{"t": "Formulas", "k": "tab", "head": ["Formula or tool", "What it does"], "rows": [["<b>Conditional Formatting</b>: <span class=\"p1\">Highlight Cells Rules</span>, <span class=\"p2\">Top/Bottom Rules</span>, <span class=\"p3\">Data Bars · Color Scales · Icon Sets</span>, <span class=\"p4\">New Rule ▸ Use a formula</span>", "colour cells according to their value"], ["<code class=\"fx\">=<b>VLOOKUP</b>(<span class=\"p1\">lookup_value</span>, <span class=\"p2\">table_array</span>, <span class=\"p3\">col_index_num</span>, <span class=\"fo\">[<span class=\"p4\">range_lookup</span>]</span>)</code>", "look on the left, return a column to the right"], ["<code class=\"fx\">=<b>HLOOKUP</b>(<span class=\"p1\">lookup_value</span>, <span class=\"p2\">table_array</span>, <span class=\"p3\">row_index_num</span>, <span class=\"fo\">[<span class=\"p4\">range_lookup</span>]</span>)</code>", "the same, but in the first row"], ["<code class=\"fx\">=<b>MATCH</b>(<span class=\"p1\">lookup_value</span>, <span class=\"p2\">lookup_array</span>, <span class=\"fo\">[<span class=\"p3\">match_type</span>]</span>)</code>", "give the position of a value in a list"], ["<code class=\"fx\">=<b>INDEX</b>(<span class=\"p1\">array</span>, <span class=\"p2\">row_num</span>, <span class=\"fo\">[<span class=\"p3\">column_num</span>]</span>)</code>", "return the value at a given position"], ["<code class=\"fx\">=<b>INDEX</b>(<span class=\"p1\">result</span>, <b>MATCH</b>(<span class=\"p2\">value</span>, <span class=\"p3\">list</span>, <span class=\"p4\">0</span>))</code>", "look up in any direction"], ["<code class=\"fx\">=<b>IFERROR</b>(<span class=\"p1\">value</span>, <span class=\"p2\">value_if_error</span>)</code>", "replace an error with a text or a value"], ["<code class=\"fx\"><b>ISTEXT · ISNUMBER · ISNONTEXT · ISBLANK</b>(<span class=\"p1\">value</span>)</code>", "test the content (TRUE / FALSE)"], ["<code class=\"fx\"><b>ISERROR · ISERR</b>(<span class=\"p1\">value</span>)</code>", "any error · any error except #N/A"], ["<code class=\"fx\"><b>UPPER · LOWER · PROPER</b>(<span class=\"p1\">text</span>)</code>", "capitals · lower case · A Capital For Each Word"], ["<code class=\"fx\">=<b>TRIM</b>(<span class=\"p1\">text</span>)</code>", "remove extra spaces"], ["<code class=\"fx\"><b>LEFT · RIGHT</b>(<span class=\"p1\">text</span>, [<span class=\"p2\">num_chars</span>])</code>", "keep the start · the end"], ["<code class=\"fx\">=<b>MID</b>(<span class=\"p1\">text</span>, <span class=\"p2\">start_num</span>, <span class=\"p3\">num_chars</span>)</code>", "keep a piece from the middle"], ["<code class=\"fx\">=<b>FIND</b>(<span class=\"p1\">find_text</span>, <span class=\"p2\">within_text</span>, <span class=\"fo\">[<span class=\"p3\">start_num</span>]</span>)</code>", "position of a text (case-sensitive)"], ["<code class=\"fx\">=<b>SEARCH</b>(<span class=\"p1\">find_text</span>, <span class=\"p2\">within_text</span>, <span class=\"fo\">[<span class=\"p3\">start_num</span>]</span>)</code>", "the same, not case-sensitive"], ["<code class=\"fx\">=<b>LEN</b>(<span class=\"p1\">text</span>)</code>", "count the characters"], ["<code class=\"fx\">=<b>CONCATENATE</b>(<span class=\"p1\">text1</span>, <span class=\"fo\">[<span class=\"p2\">text2</span>]</span>, <span class=\"dots\">…</span>)</code>", "join texts (or &amp;)"], ["<code class=\"fx\">=<b>CONCAT</b>(<span class=\"p1\">text1</span>, <span class=\"fo\">[<span class=\"p2\">text2</span>]</span>, <span class=\"dots\">…</span>)</code>", "join a whole range"], ["<code class=\"fx\">=<b>TEXTJOIN</b>(<span class=\"p1\">delimiter</span>, <span class=\"p2\">ignore_empty</span>, <span class=\"p3\">text1</span>, <span class=\"fo\">[<span class=\"p4\">text2</span>]</span>, <span class=\"dots\">…</span>)</code>", "join with a separator"], ["<code class=\"fx\">=<b>TEXT</b>(<span class=\"p1\">value</span>, <span class=\"p2\">format_text</span>)</code>", "number or date → formatted text"], ["<code class=\"fx\">=<b>VALUE</b>(<span class=\"p1\">text</span>)</code>", "text → number"], ["<code class=\"fx\">=<b>REPT</b>(<span class=\"p1\">text</span>, <span class=\"p2\">number_times</span>)</code>", "repeat a text"], ["<code class=\"fx\">=<b>REPLACE</b>(<span class=\"p1\">old_text</span>, <span class=\"p2\">start_num</span>, <span class=\"p3\">num_chars</span>, <span class=\"p4\">new_text</span>)</code>", "replace at a given position"], ["<code class=\"fx\">=<b>SUBSTITUTE</b>(<span class=\"p1\">text</span>, <span class=\"p2\">old_text</span>, <span class=\"p3\">new_text</span>, <span class=\"fo\">[<span class=\"p4\">instance_num</span>]</span>)</code>", "replace a specific text"], ["<b>Data Validation</b>: <span class=\"p1\">Allow</span>, <span class=\"p2\">Data / Source</span>, <span class=\"p3\">Input Message</span>, <span class=\"p4\">Error Alert</span>", "accept only certain entries"], ["<b>Remove Duplicates</b>: <span class=\"p1\">My data has headers</span>, <span class=\"p2\">Columns</span>", "delete duplicate rows"]]}]}, "excelii-8": {"idea": "", "blocks": [{"t": "Formulas", "k": "tab", "head": ["Formula or tool", "What it does"], "rows": [["<code class=\"fx\">=<b>RANK.EQ</b>(<span class=\"p1\">number</span>, <span class=\"p2\">ref</span>, <span class=\"fo\">[<span class=\"p3\">order</span>]</span>)</code>", "rank; ties = same rank"], ["<code class=\"fx\">=<b>RANK.AVG</b>(<span class=\"p1\">number</span>, <span class=\"p2\">ref</span>, <span class=\"fo\">[<span class=\"p3\">order</span>]</span>)</code>", "rank; ties = average rank"], ["<code class=\"fx\"><b>LARGE · SMALL</b>(<span class=\"p1\">array</span>, <span class=\"p2\">k</span>)</code>", "k-th largest · smallest (Block 4)"], ["<code class=\"fx\">=<b>ROUND</b>(<span class=\"p1\">number</span>, <span class=\"p2\">num_digits</span>)</code>", "round to the nearest"], ["<code class=\"fx\">=<b>ROUNDUP</b>(<span class=\"p1\">number</span>, <span class=\"p2\">num_digits</span>)</code>", "round away from 0"], ["<code class=\"fx\">=<b>ROUNDDOWN</b>(<span class=\"p1\">number</span>, <span class=\"p2\">num_digits</span>)</code>", "round towards 0"], ["<code class=\"fx\">=<b>MROUND</b>(<span class=\"p1\">number</span>, <span class=\"p2\">multiple</span>)</code>", "to the nearest multiple"], ["<code class=\"fx\">=<b>CEILING</b>(<span class=\"p1\">number</span>, <span class=\"p2\">significance</span>)</code>", "up to the next multiple"], ["<code class=\"fx\">=<b>FLOOR</b>(<span class=\"p1\">number</span>, <span class=\"p2\">significance</span>)</code>", "down to the previous multiple"], ["<code class=\"fx\">=<b>AGGREGATE</b>(<span class=\"p1\">function_num</span>, <span class=\"p2\">options</span>, <span class=\"p3\">ref1</span>, <span class=\"fo\">[<span class=\"p4\">k</span>]</span>)</code>", "calculate while ignoring errors or hidden rows"], ["<code class=\"fx\">=<b>MOD</b>(<span class=\"p1\">number</span>, <span class=\"p2\">divisor</span>)</code>", "remainder of a division"], ["<code class=\"fx\">=<b>UNIQUE</b>(<span class=\"p1\">array</span>, <span class=\"fo\">[<span class=\"p2\">by_col</span>]</span>, <span class=\"fo\">[<span class=\"p3\">exactly_once</span>]</span>)</code>", "list without duplicates"], ["<code class=\"fx\">=<b>SORT</b>(<span class=\"p1\">array</span>, <span class=\"fo\">[<span class=\"p2\">sort_index</span>]</span>, <span class=\"fo\">[<span class=\"p3\">sort_order</span>]</span>, <span class=\"fo\">[<span class=\"p4\">by_col</span>]</span>)</code>", "sort by a column of the result"], ["<code class=\"fx\">=<b>SORTBY</b>(<span class=\"p1\">array</span>, <span class=\"p2\">by_array1</span>, <span class=\"fo\">[<span class=\"p3\">sort_order1</span>]</span>, <span class=\"fo\">[<span class=\"p4\">by_array2</span>]</span>, <span class=\"dots\">…</span>)</code>", "sort by another range"], ["<code class=\"fx\">=<b>FILTER</b>(<span class=\"p1\">array</span>, <span class=\"p2\">include</span>, <span class=\"fo\">[<span class=\"p3\">if_empty</span>]</span>)</code>", "keep the rows that meet a condition"], ["<code class=\"fx\">+ &nbsp; * &nbsp; = &nbsp; − &nbsp; &gt;</code>", "FILTER: OR · AND · both or neither · only one of the two · X but not Y"], ["<code class=\"fx\">=<b>TRANSPOSE</b>(<span class=\"p1\">array</span>)</code>", "rows ↔ columns, still linked"], ["<code class=\"fx\">=<b>CONFIDENCE.T</b>(<span class=\"p1\">alpha</span>, <span class=\"p2\">standard_dev</span>, <span class=\"p3\">size</span>)</code>", "margin of a confidence interval"], ["<b>Error Bars</b>: <span class=\"p1\">Direction</span>, <span class=\"p2\">Error Amount</span>, <span class=\"p3\">Custom ▸ Specify Value</span>", "show uncertainty on a chart"], ["<b>Scenario Manager</b>: <span class=\"p1\">Add ▸ Scenario name</span>, <span class=\"p2\">Changing cells</span>, <span class=\"p3\">Scenario Values</span>, <span class=\"p4\">Show</span>, <span class=\"p5\">Summary ▸ Result cells</span>", "save and compare several sets of assumptions"]]}]}, "excelii-9": {"idea": "", "blocks": [{"t": "Formulas", "k": "tab", "head": ["Formula or tool", "What it does"], "rows": [["<code class=\"fx\">=<b>DATE</b>(<span class=\"p1\">year</span>, <span class=\"p2\">month</span>, <span class=\"p3\">day</span>)</code>", "build a date"], ["<code class=\"fx\"><b>YEAR · MONTH · DAY</b>(<span class=\"p1\">date</span>)</code>", "year · month · day"], ["<code class=\"fx\">=<b>TIME</b>(<span class=\"p1\">hour</span>, <span class=\"p2\">minute</span>, <span class=\"p3\">second</span>)</code>", "build a time"], ["<code class=\"fx\"><b>HOUR · MINUTE · SECOND</b>(<span class=\"p1\">time</span>)</code>", "hour · minute · second"], ["<code class=\"fx\">=<b>TODAY</b>() · =<b>NOW</b>()</code>", "today’s date · date and time (Block 1)"], ["<code class=\"fx\">=<b>NETWORKDAYS</b>(<span class=\"p1\">start_date</span>, <span class=\"p2\">end_date</span>, <span class=\"fo\">[<span class=\"p3\">holidays</span>]</span>)</code>", "count working days"], ["<code class=\"fx\">=<b>WORKDAY</b>(<span class=\"p1\">start_date</span>, <span class=\"p2\">days</span>, <span class=\"fo\">[<span class=\"p3\">holidays</span>]</span>)</code>", "date after n working days"], ["<code class=\"fx\">=<b>EDATE</b>(<span class=\"p1\">start_date</span>, <span class=\"p2\">months</span>)</code>", "same day, n months later"], ["<code class=\"fx\">=<b>EOMONTH</b>(<span class=\"p1\">start_date</span>, <span class=\"p2\">months</span>)</code>", "last day of the month"], ["<code class=\"fx\">=<b>TRANSPOSE</b>(<span class=\"p1\">array</span>)</code>", "rows ↔ columns, still linked"], ["<code class=\"fx\">=<b>OFFSET</b>(<span class=\"p1\">reference</span>, <span class=\"p2\">rows</span>, <span class=\"p3\">cols</span>, <span class=\"fo\">[<span class=\"p4\">height</span>]</span>, <span class=\"fo\">[<span class=\"p5\">width</span>]</span>)</code>", "range shifted from a cell"], ["<code class=\"fx\">=<b>CONVERT</b>(<span class=\"p1\">number</span>, <span class=\"p2\">from_unit</span>, <span class=\"p3\">to_unit</span>)</code>", "change units"], ["<code class=\"fx\">=<b>RAND</b>()</code>", "random number between 0 and 1"], ["<code class=\"fx\">=<b>RANDBETWEEN</b>(<span class=\"p1\">bottom</span>, <span class=\"p2\">top</span>)</code>", "random whole number between two bounds"], ["<code class=\"fx\">=<b>RANDARRAY</b>(<span class=\"fo\">[<span class=\"p1\">rows</span>]</span>, <span class=\"fo\">[<span class=\"p2\">columns</span>]</span>, <span class=\"fo\">[<span class=\"p3\">min</span>]</span>, <span class=\"fo\">[<span class=\"p4\">max</span>]</span>, <span class=\"fo\">[<span class=\"p5\">integer</span>]</span>)</code>", "array of random numbers"], ["<b>Record Macro</b>: <span class=\"p1\">Macro name</span>, <span class=\"p2\">Shortcut key</span>, <span class=\"p3\">Store macro in</span>, <span class=\"p4\">Description</span>", "record actions to replay them"], ["<b>Data Table</b>: <span class=\"p1\">Setup</span>, <span class=\"p2\">Row input cell</span>, <span class=\"p3\">Column input cell</span>", "recalculate a result for many values"], ["<b>Monte Carlo</b>: <span class=\"p1\">random assumptions</span>, <span class=\"p2\">Data Table</span>, <span class=\"p3\">AVERAGE, PERCENTILE, COUNTIF</span>", "simulate hundreds of cases and summarise"]]}]}});
CH["excelii-6"]=function(){const F=(function(){window.__SC=undefined;window.__TRI=undefined;window.FICHE=undefined;window.__SERIES=undefined;
/* ---------- Outils communs au cours Excel : formules à paramètres colorés ---------- */
(function(){
if(window.XLEN) return;
const P=i=>'p'+((i%6)+1);
/* f = {n:'SUMIFS', a:[[nom, explication, optionnel?], ...], use:'…', ex:{a:[...], r:'…'}, trap:'…', rep:true si « … » (arguments répétables)} */
function sig(f,withEq){
  const parts=f.a.map((x,i)=>{const s='<span class="'+P(i)+'">'+x[0]+'</span>';return x[2]?'<span class="fo">['+s+']</span>':s});
  if(f.rep) parts.push('<span class="dots">…</span>');
  return '<code class="fx">'+(withEq===false?'':'=')+'<b>'+f.n+'</b>('+parts.join(', ')+')</code>';
}
function exf(f){
  if(!f.ex) return '';
  const parts=f.ex.a.map((x,i)=>'<span class="'+P(f.ex.map?f.ex.map[i]:i)+'">'+x+'</span>');
  return "<div class=\"fex\"><span class=\"fex-l\">Example</span><code class=\"fx\">=<b>"+f.n+'</b>('+parts.join(', ')+')</code>'+(f.ex.r?'<p>'+f.ex.r+'</p>':'')+'</div>';
}
function card(f){
  return '<div class="fcard" id="f-'+f.n.replace(/\W/g,'')+'"><div class="fh">'+sig(f)+'</div><p class="fuse">'+f.use+'</p>'+
   (f.a.length?'<table class="fargs"><tbody>'+f.a.map((x,i)=>'<tr><td><span class="pchip '+P(i)+'">'+x[0]+'</span>'+(x[2]?"<small>optional</small>":'')+'</td><td>'+x[1]+'</td></tr>').join('')+'</tbody></table>':'')+
   exf(f)+(f.trap?"<p class=\"ftrap\"><b>Watch out</b> "+f.trap+'</p>':'')+'</div>';
}
function table(list,title){
  return "<div class=\"tbl ftab\"><table><thead><tr><th>Formula</th><th>What it does</th></tr></thead><tbody>"+
   list.map(f=>'<tr><td>'+sig(f)+'</td><td>'+f.use+'</td></tr>').join('')+'</tbody></table></div>';
}
/* Feuille miniature : cols = ['A','B',…] ; rows = [[…],[…]] ; first = numéro de la 1re ligne ; hl = {'B3':'p1'} */
function sheet(cols,rows,first,hl){
  first=first||1;hl=hl||{};
  return '<div class="scroll"><table class="xsheet"><thead><tr><th></th>'+cols.map(c=>'<th>'+c+'</th>').join('')+'</tr></thead><tbody>'+
   rows.map((r,i)=>'<tr><th>'+(first+i)+'</th>'+r.map((v,j)=>{const k=cols[j]+(first+i);return '<td'+(hl[k]?' class="hl '+hl[k]+'"':'')+'>'+(v===undefined?'':v)+'</td>'}).join('')+'</tr>').join('')+'</tbody></table></div>';
}
/* Pour la fiche A4 (ESS) : signature en texte coloré compact */
function ess(f){return sig(f)}
window.XLEN={sig,card,table,sheet,ess,P};
})();

(function(){
const X=window.XLEN;
/* Boîte de dialogue à champs colorés, comme au Block 5 */
const DLG=d=>'<div class="fcard"><div class="fh"><code class="fx"><b>'+d.t+'</b> · '+d.path+'</code></div><p class="fuse">'+d.use+'</p><table class="fargs"><tbody>'+
 d.f.map((x,i)=>'<tr><td><span class="pchip '+X.P(i)+'">'+x[0]+'</span>'+(x[2]?"<small>optional</small>":'')+'</td><td>'+x[1]+'</td></tr>').join('')+'</tbody></table>'+
 (d.ex?"<div class=\"fex\"><span class=\"fex-l\">Example</span>"+d.ex.map((v,i)=>v?'<div><span class="'+X.P(i)+'"><b>'+d.f[i][0]+'</b></span> : <code>'+v+'</code></div>':'').join('')+(d.r?'<p>'+d.r+'</p>':'')+'</div>':'')+(d.trap?"<p class=\"ftrap\"><b>Watch out</b> "+d.trap+'</p>':'')+'</div>';
const cards=(...l)=>l.map(X.card).join('');
const DATA=[["North","Pens",120],["South","Notebooks",340],["North","Notebooks",200],["East","Pens",90],["South","Pens",150],["North","Binders",410],["East","Notebooks",260],["South","Binders",180]];
const VENTES=()=>X.sheet(['A','B','C'],[["<b>Region</b>","<b>Product</b>","<b>Amount</b>"]].concat(DATA));
/* ---------- Advanced Excel · Block 6 : rappels du S1, Text to Columns, protection, plages précises ---------- */
const L=(n,t)=>'<a href="#excel-'+n+'">'+(t||'Block '+n)+'</a>';
const R=(f,u,b)=>'<tr><td><code class="fx">'+f+'</code></td><td>'+u+'</td><td>'+L(b)+'</td></tr>';
const IMP={t:"Import a .csv or .txt file",path:'Data ▸ Get Data ▸ From Text/CSV',use:"Brings text data into Excel. After the import, check that numbers and dates have not stayed as <b>text</b>.",
 f:[['File Origin',"The encoding: <b>65001: Unicode (UTF-8)</b> if accented letters display incorrectly."],['Delimiter',"The column separator: Comma, Semicolon, Tab…"],['Load / Transform Data',"<b>Load</b> puts the data in a sheet; <b>Transform Data</b> opens Power Query first."]],
 trap:"Save straight away with <b>File ▸ Save As ▸ Excel Workbook (*.xlsx)</b>, not “Strict Open XML Spreadsheet”. In .csv or .txt, formulas and formatting are lost."};
const TTC={t:'Text to Columns',path:'Data ▸ Text to Columns',use:"Splits the text of <b>one</b> column into several columns. Useful when a .csv or .txt file has loaded entirely into column A.",s:"split a text column into several columns",
 f:[['Delimited / Fixed width',"<b>Delimited</b>: a character separates the data. <b>Fixed width</b>: the text is cut at fixed positions."],['Delimiters',"Tab, Semicolon, Comma, Space or <b>Other</b> (type the character, e.g. <code>|</code>). <i>Treat consecutive delimiters as one</i>: several spaces count as one."],['Column data format',"For each column: General, <b>Text</b> (keeps the zeros of “00421”), <b>Date</b> (give the order DMY, MDY…) or <b>Do not import column</b>."],['Destination',"The first cell of the result."],['Advanced',"The file’s decimal and thousands separators (e.g. <code>1.250,50</code>).",1]],
 ex:['Delimited','Semicolon',"General; Text for codes",'$B$1'],r:"“00421;Lille;120” becomes 00421 | Lille | 120 in three cells.",
 trap:"The result <b>overwrites</b> the cells to the right: leave empty columns. In General format, “00421” becomes 421."};
const UNL={t:"Unlock the input cells",path:'Home ▸ Format ▸ Format Cells ▸ Protection',use:"<b>Step 1</b>: choose the cells that will stay editable, <b>before</b> protecting the sheet.",s:"choose what stays editable",
 f:[['Locked',"Ticked by default on <b>all</b> cells. Untick it for the input cells."],['Hidden',"Hides the formula in the formula bar once the sheet is protected.",1]]};
const PRO={t:'Protect Sheet',path:'Review ▸ Protect Sheet',use:"<b>Step 2</b>: turn the protection on. Locked cells can no longer be changed.",s:"prevent changes to locked cells",
 f:[['Password to unprotect sheet',"The password required to remove the protection.",1],['Allow all users of this worksheet to',"What stays allowed: Select locked cells, Select unlocked cells, Format cells, Sort, Use AutoFilter…"]],
 trap:"Locked has <b>no effect</b> until the sheet is protected. To stop people adding, deleting or renaming sheets, use <b>Protect Workbook</b>. To remove everything: Review ▸ Unprotect Sheet."};
window.FICHE={
 id:'xl6',only:['fiche','synthese'],
 sections:[
 {id:'r',title:"1. To review from S1",html:`
<p>Block 6 mostly goes back over S1: the next blocks build on it.</p>
<div class="tbl ftab"><table><thead><tr><th>Formula or tool</th><th>What it does</th><th>Course</th></tr></thead><tbody>
${R('<b>XLOOKUP</b>',"find a value in another column",1)}
${R('$B$2 · B$2 · $B2',"lock a reference (F4): <b>extremely important</b> according to the course",3)}
${R('Paste Special','Values, Column widths, Paste Link, Formats, Transpose',3)}
${R('<b>COUNTIF · SUMIF · AVERAGEIF</b>',"a single condition",3)}
${R('<b>COUNTIFS · SUMIFS · AVERAGEIFS</b>',"several conditions; the range to add up comes first",3)}
${R('<b>SUMPRODUCT</b>',"multiply row by row, then add up",3)}
${R('<b>CORREL · VAR.S/P · STDEV.S/P</b>',"correlation, variance, standard deviation",4)}
${R('<b>FREQUENCY</b>',"sort values into classes",4)}
${R('<b>PERCENTILE · QUARTILE</b>','PERCENTILE = PERCENTILE.INC',4)}
${R('From Text/CSV',"import a .csv or .txt file",5)}</tbody></table></div>`},
 {id:'i',title:'2. Import .csv / .txt',html:DLG(IMP)},
 {id:'t',title:'3. Text to Columns',html:DLG(TTC)},
 {id:'p',title:"4. Protect a sheet",html:DLG(UNL)+DLG(PRO)},
 {id:'c',title:"5. Precise ranges rather than whole columns",html:`
<div class="tbl"><table><thead><tr><th>Avoid</th><th>Better</th></tr></thead><tbody>
<tr><td><code>=SUM(C:C)</code></td><td><code>=SUM(C2:C500)</code></td></tr>
<tr><td><code>=SUMIFS(C:C,A:A,"North")</code></td><td><code>=SUMIFS($C$2:$C$500,$A$2:$A$500,"North")</code></td></tr></tbody></table></div>
<ul><li>A whole column also picks up whatever is <b>further down</b>: a total, a note, another table.</li>
<li>Written in the same column, the formula counts itself: <b>circular reference</b>.</li>
<li><code>=SUMPRODUCT(B:B*C:C)</code> hits the headers (text): <code>#VALUE!</code>. The calculation is slow too.</li>
<li>Lock the range with <b>$</b> before copying. Ctrl+Shift+↓ selects down to the last filled row.</li></ul>`}],
 diagrams:'',extraTabs:[]
};
})();

(function(){const F=window.FICHE;F.flashcards=[];F.qcm=[];window.__SERIES=[];})();

;return window.FICHE;})();F.ess=ESS["excelii-6"]||null;F.essMeta={"course": "Advanced Excel", "label": "Block 6", "title": "S1 review, Text to Columns, protection and precise ranges"};F.nb=NB["excelii-6"]||null;F.qcmSeries=window.__SERIES;F.mixName="Random mix";return F;};
CH["excelii-7"]=function(){const F=(function(){window.__SC=undefined;window.__TRI=undefined;window.FICHE=undefined;window.__SERIES=undefined;
/* ---------- Outils communs au cours Excel : formules à paramètres colorés ---------- */
(function(){
if(window.XLEN) return;
const P=i=>'p'+((i%6)+1);
/* f = {n:'SUMIFS', a:[[nom, explication, optionnel?], ...], use:'…', ex:{a:[...], r:'…'}, trap:'…', rep:true si « … » (arguments répétables)} */
function sig(f,withEq){
  const parts=f.a.map((x,i)=>{const s='<span class="'+P(i)+'">'+x[0]+'</span>';return x[2]?'<span class="fo">['+s+']</span>':s});
  if(f.rep) parts.push('<span class="dots">…</span>');
  return '<code class="fx">'+(withEq===false?'':'=')+'<b>'+f.n+'</b>('+parts.join(', ')+')</code>';
}
function exf(f){
  if(!f.ex) return '';
  const parts=f.ex.a.map((x,i)=>'<span class="'+P(f.ex.map?f.ex.map[i]:i)+'">'+x+'</span>');
  return "<div class=\"fex\"><span class=\"fex-l\">Example</span><code class=\"fx\">=<b>"+f.n+'</b>('+parts.join(', ')+')</code>'+(f.ex.r?'<p>'+f.ex.r+'</p>':'')+'</div>';
}
function card(f){
  return '<div class="fcard" id="f-'+f.n.replace(/\W/g,'')+'"><div class="fh">'+sig(f)+'</div><p class="fuse">'+f.use+'</p>'+
   (f.a.length?'<table class="fargs"><tbody>'+f.a.map((x,i)=>'<tr><td><span class="pchip '+P(i)+'">'+x[0]+'</span>'+(x[2]?"<small>optional</small>":'')+'</td><td>'+x[1]+'</td></tr>').join('')+'</tbody></table>':'')+
   exf(f)+(f.trap?"<p class=\"ftrap\"><b>Watch out</b> "+f.trap+'</p>':'')+'</div>';
}
function table(list,title){
  return "<div class=\"tbl ftab\"><table><thead><tr><th>Formula</th><th>What it does</th></tr></thead><tbody>"+
   list.map(f=>'<tr><td>'+sig(f)+'</td><td>'+f.use+'</td></tr>').join('')+'</tbody></table></div>';
}
/* Feuille miniature : cols = ['A','B',…] ; rows = [[…],[…]] ; first = numéro de la 1re ligne ; hl = {'B3':'p1'} */
function sheet(cols,rows,first,hl){
  first=first||1;hl=hl||{};
  return '<div class="scroll"><table class="xsheet"><thead><tr><th></th>'+cols.map(c=>'<th>'+c+'</th>').join('')+'</tr></thead><tbody>'+
   rows.map((r,i)=>'<tr><th>'+(first+i)+'</th>'+r.map((v,j)=>{const k=cols[j]+(first+i);return '<td'+(hl[k]?' class="hl '+hl[k]+'"':'')+'>'+(v===undefined?'':v)+'</td>'}).join('')+'</tr>').join('')+'</tbody></table></div>';
}
/* Pour la fiche A4 (ESS) : signature en texte coloré compact */
function ess(f){return sig(f)}
window.XLEN={sig,card,table,sheet,ess,P};
})();

(function(){
const X=window.XLEN;
/* Boîte de dialogue à champs colorés, comme au Block 5 */
const DLG=d=>'<div class="fcard"><div class="fh"><code class="fx"><b>'+d.t+'</b> · '+d.path+'</code></div><p class="fuse">'+d.use+'</p><table class="fargs"><tbody>'+
 d.f.map((x,i)=>'<tr><td><span class="pchip '+X.P(i)+'">'+x[0]+'</span>'+(x[2]?"<small>optional</small>":'')+'</td><td>'+x[1]+'</td></tr>').join('')+'</tbody></table>'+
 (d.ex?"<div class=\"fex\"><span class=\"fex-l\">Example</span>"+d.ex.map((v,i)=>v?'<div><span class="'+X.P(i)+'"><b>'+d.f[i][0]+'</b></span> : <code>'+v+'</code></div>':'').join('')+(d.r?'<p>'+d.r+'</p>':'')+'</div>':'')+(d.trap?"<p class=\"ftrap\"><b>Watch out</b> "+d.trap+'</p>':'')+'</div>';
const cards=(...l)=>l.map(X.card).join('');
const DATA=[["North","Pens",120],["South","Notebooks",340],["North","Notebooks",200],["East","Pens",90],["South","Pens",150],["North","Binders",410],["East","Notebooks",260],["South","Binders",180]];
const VENTES=()=>X.sheet(['A','B','C'],[["<b>Region</b>","<b>Product</b>","<b>Amount</b>"]].concat(DATA));
/* ---------- Advanced Excel · Block 7 : recherche, erreurs, texte, mise en forme conditionnelle, validation ---------- */
const PROD=[['<b>Code</b>',"<b>Product</b>","<b>Price</b>",'<b>Stock</b>'],['P01',"Pen",'1.50',120],['P02',"Notebook",'3.20',80],['P03',"Binder",'4.90',35],['P04',"Eraser",'0.80',200],['P05',"Ruler",'2.10',60]];
const VA=[['lookup_value',"The value to look for, in the <b>first column</b> of the table."],['table_array',"The whole table, locked with $ before copying."],['col_index_num',"The <b>number</b> of the column to return, counted from the left of the table (1 = the first)."],['range_lookup',"<b>FALSE</b> (or 0) = exact value; <b>TRUE</b> (or 1, the default) = approximate value, first column sorted in ascending order.",1]];
const F={
 V:{n:'VLOOKUP',a:VA,s:"look on the left, return a column to the right",use:"Looks for a value in the first column of a table and returns another column of the same row. The older version of XLOOKUP.",ex:{a:['"P03"','$A$2:$D$6','3','FALSE'],r:"Price of P03: 4.90."},
  trap:"Without FALSE, Excel looks for an <b>approximate</b> value and may return a wrong result with no error. VLOOKUP never looks <b>to the left</b> of the lookup column."},
 V2:{n:'VLOOKUP',a:VA,use:"<b>Approximate</b> value: for brackets (commissions, grades, discounts). Excel takes the largest value <b>less than or equal</b> to it.",ex:{a:['6200','$F$2:$G$5','2','TRUE'],r:"6,200 falls in the bracket that starts at 5,000: 5%."}},
 H:{n:'HLOOKUP',a:[['lookup_value',"The value to look for, in the <b>first row</b> of the table."],['table_array',"The whole table."],['row_index_num',"The number of the <b>row</b> to return."],['range_lookup',"FALSE = exact, TRUE = approximate.",1]],s:"the same, but in the first row",use:"Like VLOOKUP, for a <b>horizontal</b> table: the headers are in the first row.",ex:{a:["\"Feb\"",'A1:D3','3','FALSE'],r:"February costs: 70."}},
 M:{n:'MATCH',a:[['lookup_value',"The value to look for."],['lookup_array',"A single row or a single column."],['match_type',"<b>0</b> = exact; <b>1</b> (default) = largest value ≤, ascending list; <b>−1</b> = smallest value ≥, descending list.",1]],s:"give the position of a value in a list",use:"Returns the <b>position</b> of a value in a list, not the value itself.",ex:{a:['"P03"','A2:A6','0'],r:"3: third in the range (not the row number in the sheet)."}},
 I:{n:'INDEX',a:[['array',"The range to take the value from."],['row_num',"The row number <b>within the range</b>."],['column_num',"The column number within the range.",1]],s:"return the value at a given position",use:"Returns the value at a given position.",ex:{a:['A2:D6','3','2'],r:"3rd row, 2nd column: Binder."}},
 IM:{n:'INDEX',a:[['array',"The <b>result</b> range."],['row_num',"MATCH finds the row."],['column_num',"A second MATCH can find the column.",1]],use:"<b>INDEX + MATCH</b>: MATCH gives the position, INDEX returns the value. It also works towards the <b>left</b>.",ex:{a:['A2:A6',"MATCH(\"Eraser\",B2:B6,0)"],r:"Code of the eraser: P04.<br>Two-way lookup: <code>=INDEX(A2:D6,MATCH(\"P05\",A2:A6,0),MATCH(\"Stock\",A1:D1,0))</code> → 60."},trap:"The INDEX range and the MATCH range must start on the <b>same row</b>."},
 IFE:{n:'IFERROR',a:[['value',"The formula to calculate."],['value_if_error',"What to display if it gives an error."]],s:"replace an error with a text or a value",use:"Displays the result, or a replacement value if there is an error.",ex:{a:['VLOOKUP("P09",$A$2:$D$6,3,FALSE)',"\"Not found\""],r:"P09 does not exist: “Not found” instead of #N/A."},trap:"IFERROR hides <b>all</b> errors, even a typo (#NAME?). Check the formula without IFERROR first."},
 T:{n:'ISTEXT',a:[['value',"The cell to test."]],s:"is it text?",use:"TRUE if the cell contains <b>text</b>.",ex:{a:['A3'],r:"TRUE if A3 contains “12” stored as text: handy for spotting a failed import."}},
 N:{n:'ISNUMBER',a:[['value',"The cell or formula to test."]],s:"is it a number?",use:"TRUE if it is a <b>number</b> (a date is one).",ex:{a:['SEARCH("lille",A2)'],r:"TRUE if A2 contains “lille”: SEARCH then returns a position, so a number."}},
 NT:{n:'ISNONTEXT',a:[['value',"The cell to test."]],s:"is it anything other than text?",use:"TRUE if it is <b>not text</b>. An <b>empty</b> cell therefore gives TRUE."},
 B:{n:'ISBLANK',a:[['value',"The cell to test."]],s:"is it empty?",use:"TRUE if the cell is <b>really empty</b>.",trap:"A cell whose formula returns <code>\"\"</code> looks empty, but ISBLANK returns FALSE."},
 E:{n:'ISERROR',a:[['value',"The formula to test."]],s:"is there an error, whichever it is?",use:"TRUE for <b>any</b> error, including #N/A."},
 ER:{n:'ISERR',a:[['value',"The formula to test."]],s:"an error, except #N/A?",use:"TRUE for all errors <b>except #N/A</b>."},
 U:{n:'UPPER',a:[['text',"The text to convert."]],s:"all in capitals",use:"All in capitals.",ex:{a:['"Lille"'],r:'LILLE'}},
 LO:{n:'LOWER',a:[['text',"The text to convert."]],s:"all in lower case",use:"All in lower case.",ex:{a:['"Lille"'],r:'lille'}},
 P:{n:'PROPER',a:[['text',"The text to convert."]],s:"a capital for each word",use:"A capital at the start of each word.",ex:{a:['"marie DUPONT"'],r:'Marie Dupont'}},
 TR:{n:'TRIM',a:[['text',"The text to clean."]],s:"remove extra spaces",use:"Removes spaces at the start, at the end and doubled between words.",ex:{a:['"  Marie   Dupont "'],r:"“Marie Dupont”, with a single space."}},
 LE:{n:'LEFT',a:[['text',"The text."],['num_chars',"The number of characters to keep (1 by default).",1]],s:"keep the start",use:"Keeps the characters on the <b>left</b>.",ex:{a:['A2','3'],r:'REF'}},
 RI:{n:'RIGHT',a:[['text',"The text."],['num_chars',"The number of characters to keep.",1]],s:"keep the end",use:"Keeps the characters on the <b>right</b>.",ex:{a:['A2','3'],r:'LIL'}},
 MI:{n:'MID',a:[['text',"The text."],['start_num',"The position of the first character to take."],['num_chars',"How many characters to take."]],s:"keep a piece from the middle",use:"Takes a piece from the <b>middle</b> of the text.",ex:{a:['A2','5','4'],r:'2027'},trap:"LEFT, RIGHT and MID return <b>text</b>: “2027” is not a number. Add VALUE() to calculate with it."},
 FI:{n:'FIND',a:[['find_text',"The text to look for."],['within_text',"The text to search in."],['start_num',"The position to start from.",1]],s:"position of a text (case-sensitive)",use:"Position of a text inside another. <b>Case-sensitive</b>.",ex:{a:['"-"','A2'],r:"4: position of the first hyphen. If there is none: <code>#VALUE!</code>."}},
 SE:{n:'SEARCH',a:[['find_text',"The text to look for; accepts <code>*</code> and <code>?</code>."],['within_text',"The text to search in."],['start_num',"The position to start from.",1]],s:"the same, not case-sensitive",use:"Like FIND, but <b>not</b> case-sensitive.",ex:{a:['"lil"','A2'],r:"10. With FIND, “lil” would give #VALUE!."}},
 LN:{n:'LEN',a:[['text',"The text."]],s:"count the characters",use:"Number of characters, including spaces.",ex:{a:['A2'],r:'12'}},
 CE:{n:'CONCATENATE',a:[['text1',"First text."],['text2',"Next text.",1]],rep:1,s:"join texts (or &amp;)",use:"Joins texts end to end. <code>&amp;</code> does the same thing, only shorter.",ex:{a:['A2','" "','B2'],r:"Marie Dupont; same as <code>=A2&amp;\" \"&amp;B2</code>."}},
 CO:{n:'CONCAT',a:[['text1',"A text or a whole <b>range</b>."],['text2',"Next text or range.",1]],rep:1,s:"join a whole range",use:"Like CONCATENATE, but accepts a range. No separator.",ex:{a:['A2:C2'],r:'MarieDupontLille'}},
 TJ:{n:'TEXTJOIN',a:[['delimiter',"The separator to put between the texts."],['ignore_empty',"TRUE = skips empty cells."],['text1',"Text or range."],['text2',"Next one.",1]],rep:1,s:"join with a separator",use:"Joins a range with a <b>separator</b>, skipping empty cells.",ex:{a:['", "','TRUE','A2:C2'],r:'Marie, Dupont, Lille'}},
 TX:{n:'TEXT',a:[['value',"The number or date."],['format_text',"The format, in quotation marks: <code>\"0.00\"</code>, <code>\"0.0%\"</code>, <code>\"#,##0\"</code>, <code>\"dd/mm/yyyy\"</code>, <code>\"dddd\"</code>."]],s:"number or date → formatted text",use:"Turns a number or a date into formatted <b>text</b>.",ex:{a:['0.256','"0.0%"'],r:'25.6%'},trap:"The result is text: SUM ignores it. With French settings, the date codes are <code>\"jj/mm/aaaa\"</code>."},
 VA:{n:'VALUE',a:[['text',"A text that looks like a number."]],s:"text → number",use:"Turns a text into a <b>number</b>.",ex:{a:['MID(A2,5,4)'],r:"The number 2027, which you can calculate with."}},
 RE:{n:'REPT',a:[['text',"The text to repeat."],['number_times',"The number of times."]],s:"repeat a text",use:"Repeats a text.",ex:{a:['"★"','4'],r:'★★★★'}},
 RP:{n:'REPLACE',a:[['old_text',"The original text."],['start_num',"The <b>position</b> to start from."],['num_chars',"How many characters to replace."],['new_text',"The new text."]],s:"replace at a given position",use:"Replaces the characters at a given <b>position</b>.",ex:{a:['A2','5','4','"2028"'],r:'REF-2028-LIL'}},
 SU:{n:'SUBSTITUTE',a:[['text',"The original text."],['old_text',"The text to replace."],['new_text',"The new text."],['instance_num',"Which one to replace (2 = the second). Without it: all of them.",1]],s:"replace a specific text",use:"Replaces a <b>specific text</b>, wherever it is.",ex:{a:['A2','"-"','"/"'],r:"REF/2027/LIL; with 2 as the last argument: REF-2027/LIL."}}
};
const CF={t:'Conditional Formatting',path:'Home ▸ Conditional Formatting',s:"colour cells according to their value",use:"Formats cells <b>according to their content</b>; the colour changes when the value changes.",
 f:[['Highlight Cells Rules','Greater Than, Less Than, Between, Equal To, Text that Contains, <b>Duplicate Values</b>…'],['Top/Bottom Rules',"Top 10 Items, Top 10%, Above Average…"],['Data Bars · Color Scales · Icon Sets',"Bars, gradients or icons, depending on the value."],['New Rule ▸ Use a formula',"The colour applies when the formula is <b>TRUE</b>. Used to colour the <b>whole row</b>."]],
 ex:[null,null,null,'=$C2&gt;200'],r:"On the selection A2:C9: the whole row is coloured if the amount is above 200. The <b>$</b> before C keeps column C for every cell in the row.",
 trap:"The formula is written for the <b>first cell</b> of the selection. To edit, delete or reorder: <b>Manage Rules</b>."};
const DV={t:'Data Validation',path:'Data ▸ Data Validation',s:"accept only certain entries",use:"Limits what can be typed in a cell, or spots existing data that breaks the rule.",
 f:[['Allow',"Whole number, Decimal, <b>List</b>, Date, Time, Text length or <b>Custom</b> (a formula)."],['Data / Source',"The limits (between, greater than…) or the list of choices: a range or <code>Yes,No</code>."],['Input Message',"A message shown when the cell is selected.",1],['Error Alert',"<b>Stop</b> rejects the entry; Warning and Information let it through after a message."]],
 ex:['Whole number','between 0 and 20',"Mark out of 20",'Stop'],r:"Typing 25 is rejected. For data already there: Data Validation ▸ <b>Circle Invalid Data</b> circles the errors in red.",
 trap:"The rule does not check values <b>already entered</b> by itself, and a <b>copy and paste</b> can bypass or erase it."};
const RD={t:'Remove Duplicates',path:'Data ▸ Remove Duplicates',s:"delete duplicate rows",use:"Deletes duplicate rows and keeps the <b>first</b> one.",
 f:[['My data has headers',"Tick it if the first row contains the headers."],['Columns',"The columns to compare: a row is a duplicate if <b>all</b> the ticked columns are identical."]],
 trap:"The deletion is permanent (Ctrl+Z right afterwards). Work on a copy, or spot duplicates first with Conditional Formatting ▸ Duplicate Values."};
window.FICHE={
 id:'xl7',only:['fiche','synthese'],
 sections:[
 {id:'c',title:"1. Conditional formatting",html:DLG(CF)},
 {id:'r',title:"2. Look up a value",html:`
<p>Examples based on this list:</p>${X.sheet(['A','B','C','D'],PROD)}
${cards(F.V)}<p>Commission brackets:</p>${X.sheet(['F','G'],[["<b>From</b>","<b>Rate</b>"],['0','0%'],['1000','3%'],['5000','5%'],['10000','8%']])}
${cards(F.V2)}<p>Horizontal table:</p>${X.sheet(['A','B','C','D'],[['','<b>Jan</b>',"<b>Feb</b>",'<b>Mar</b>'],['<b>CA</b>',100,120,115],["<b>Costs</b>",60,70,75]])}
${cards(F.H,F.M,F.I,F.IM)}`},
 {id:'e',title:"3. Test a cell and handle errors",html:`${cards(F.IFE,F.T,F.N,F.NT,F.B,F.E,F.ER)}
<div class="tbl"><table><thead><tr><th>Error</th><th>Usual cause</th></tr></thead><tbody>
<tr><td><code>#N/A</code></td><td>value not found (VLOOKUP, MATCH…)</td></tr><tr><td><code>#DIV/0!</code></td><td>division by zero or by an empty cell</td></tr>
<tr><td><code>#VALUE!</code></td><td>text where a number is needed</td></tr><tr><td><code>#REF!</code></td><td>deleted cell, or column outside the table</td></tr>
<tr><td><code>#NAME?</code></td><td>misspelt function name, missing quotation marks</td></tr><tr><td><code>#NUM!</code></td><td>impossible number (e.g. k too large in LARGE)</td></tr></tbody></table></div>`},
 {id:'t',title:"4. Text functions",html:`
<h3>Clean</h3>${cards(F.TR,F.U,F.LO,F.P)}
<h3>Split</h3><p>Examples with <b>A2 = REF-2027-LIL</b>:</p>${cards(F.LE,F.RI,F.MI,F.FI,F.SE,F.LN)}
<div class="tbl"><table><thead><tr><th>With A3 = Marie Dupont</th><th>Result</th></tr></thead><tbody>
<tr><td><code>=LEFT(A3,FIND(" ",A3)-1)</code></td><td>Marie (everything before the space)</td></tr>
<tr><td><code>=RIGHT(A3,LEN(A3)-FIND(" ",A3))</code></td><td>Dupont (everything after it)</td></tr></tbody></table></div>
<h3>Join</h3><p>With A2 = Marie, B2 = Dupont, C2 = Lille:</p>${cards(F.CE,F.CO,F.TJ)}
<h3>Convert and replace</h3><p>With A2 = REF-2027-LIL:</p>${cards(F.TX,F.VA,F.RE,F.RP,F.SU)}`},
 {id:'v',title:"5. Validation and duplicates",html:DLG(DV)+DLG(RD)}],
 diagrams:'',extraTabs:[]
};
})();

(function(){const F=window.FICHE;F.flashcards=[];F.qcm=[];window.__SERIES=[];})();

;return window.FICHE;})();F.ess=ESS["excelii-7"]||null;F.essMeta={"course": "Advanced Excel", "label": "Block 7", "title": "Lookup, errors, text, conditional formatting and validation"};F.nb=NB["excelii-7"]||null;F.qcmSeries=window.__SERIES;F.mixName="Random mix";return F;};
CH["excelii-8"]=function(){const F=(function(){window.__SC=undefined;window.__TRI=undefined;window.FICHE=undefined;window.__SERIES=undefined;
/* ---------- Outils communs au cours Excel : formules à paramètres colorés ---------- */
(function(){
if(window.XLEN) return;
const P=i=>'p'+((i%6)+1);
/* f = {n:'SUMIFS', a:[[nom, explication, optionnel?], ...], use:'…', ex:{a:[...], r:'…'}, trap:'…', rep:true si « … » (arguments répétables)} */
function sig(f,withEq){
  const parts=f.a.map((x,i)=>{const s='<span class="'+P(i)+'">'+x[0]+'</span>';return x[2]?'<span class="fo">['+s+']</span>':s});
  if(f.rep) parts.push('<span class="dots">…</span>');
  return '<code class="fx">'+(withEq===false?'':'=')+'<b>'+f.n+'</b>('+parts.join(', ')+')</code>';
}
function exf(f){
  if(!f.ex) return '';
  const parts=f.ex.a.map((x,i)=>'<span class="'+P(f.ex.map?f.ex.map[i]:i)+'">'+x+'</span>');
  return "<div class=\"fex\"><span class=\"fex-l\">Example</span><code class=\"fx\">=<b>"+f.n+'</b>('+parts.join(', ')+')</code>'+(f.ex.r?'<p>'+f.ex.r+'</p>':'')+'</div>';
}
function card(f){
  return '<div class="fcard" id="f-'+f.n.replace(/\W/g,'')+'"><div class="fh">'+sig(f)+'</div><p class="fuse">'+f.use+'</p>'+
   (f.a.length?'<table class="fargs"><tbody>'+f.a.map((x,i)=>'<tr><td><span class="pchip '+P(i)+'">'+x[0]+'</span>'+(x[2]?"<small>optional</small>":'')+'</td><td>'+x[1]+'</td></tr>').join('')+'</tbody></table>':'')+
   exf(f)+(f.trap?"<p class=\"ftrap\"><b>Watch out</b> "+f.trap+'</p>':'')+'</div>';
}
function table(list,title){
  return "<div class=\"tbl ftab\"><table><thead><tr><th>Formula</th><th>What it does</th></tr></thead><tbody>"+
   list.map(f=>'<tr><td>'+sig(f)+'</td><td>'+f.use+'</td></tr>').join('')+'</tbody></table></div>';
}
/* Feuille miniature : cols = ['A','B',…] ; rows = [[…],[…]] ; first = numéro de la 1re ligne ; hl = {'B3':'p1'} */
function sheet(cols,rows,first,hl){
  first=first||1;hl=hl||{};
  return '<div class="scroll"><table class="xsheet"><thead><tr><th></th>'+cols.map(c=>'<th>'+c+'</th>').join('')+'</tr></thead><tbody>'+
   rows.map((r,i)=>'<tr><th>'+(first+i)+'</th>'+r.map((v,j)=>{const k=cols[j]+(first+i);return '<td'+(hl[k]?' class="hl '+hl[k]+'"':'')+'>'+(v===undefined?'':v)+'</td>'}).join('')+'</tr>').join('')+'</tbody></table></div>';
}
/* Pour la fiche A4 (ESS) : signature en texte coloré compact */
function ess(f){return sig(f)}
window.XLEN={sig,card,table,sheet,ess,P};
})();

(function(){
const X=window.XLEN;
/* Boîte de dialogue à champs colorés, comme au Block 5 */
const DLG=d=>'<div class="fcard"><div class="fh"><code class="fx"><b>'+d.t+'</b> · '+d.path+'</code></div><p class="fuse">'+d.use+'</p><table class="fargs"><tbody>'+
 d.f.map((x,i)=>'<tr><td><span class="pchip '+X.P(i)+'">'+x[0]+'</span>'+(x[2]?"<small>optional</small>":'')+'</td><td>'+x[1]+'</td></tr>').join('')+'</tbody></table>'+
 (d.ex?"<div class=\"fex\"><span class=\"fex-l\">Example</span>"+d.ex.map((v,i)=>v?'<div><span class="'+X.P(i)+'"><b>'+d.f[i][0]+'</b></span> : <code>'+v+'</code></div>':'').join('')+(d.r?'<p>'+d.r+'</p>':'')+'</div>':'')+(d.trap?"<p class=\"ftrap\"><b>Watch out</b> "+d.trap+'</p>':'')+'</div>';
const cards=(...l)=>l.map(X.card).join('');
const DATA=[["North","Pens",120],["South","Notebooks",340],["North","Notebooks",200],["East","Pens",90],["South","Pens",150],["North","Binders",410],["East","Notebooks",260],["South","Binders",180]];
const VENTES=()=>X.sheet(['A','B','C'],[["<b>Region</b>","<b>Product</b>","<b>Amount</b>"]].concat(DATA));
/* ---------- Advanced Excel · Block 8 : rangs, arrondis, tableaux dynamiques, barres d'erreur, scénarios ---------- */
const N=[8,12,15,9,14,12,17,6,11,13];
const num=['number',"The number to round."];
const F={
 RE:{n:'RANK.EQ',a:[['number',"The value whose rank you want."],['ref',"The whole list, locked with <b>$</b>."],['order',"<b>0</b> or nothing = the largest is 1st; <b>1</b> = the smallest is 1st.",1]],s:"rank; ties = same rank",use:"Rank of a value in a list, <b>without sorting</b>. Ties get the same rank, and the next rank is skipped. RANK is the old name.",ex:{a:['C3','$C$2:$C$11','0'],r:"The mark 12 is 5th. There are two 12s: no 6th, and 11 is 7th."}},
 RA:{n:'RANK.AVG',a:[['number',"The value."],['ref',"The whole list."],['order',"0 or 1.",1]],s:"rank; ties = average rank",use:"Like RANK.EQ, but ties get the <b>average</b> of their ranks.",ex:{a:['C3','$C$2:$C$11','0'],r:"5.5 for both 12s (average of 5 and 6)."}},
 R:{n:'ROUND',a:[num,['num_digits',"Number of decimals. <b>0</b> = whole number; <b>negative</b> = tens (−1), hundreds (−2)…"]],s:"round to the nearest",use:"Rounds to the nearest value.",ex:{a:['1234.567','1'],r:"1234.6; with −2: 1200."},trap:"Changing the display format does not change the value. ROUND does."},
 RU:{n:'ROUNDUP',a:[num,['num_digits',"Number of decimals."]],s:"round away from 0",use:"Always rounds <b>away from zero</b>.",ex:{a:['12.301','1'],r:'12.4'}},
 RD:{n:'ROUNDDOWN',a:[num,['num_digits',"Number of decimals."]],s:"round towards 0",use:"Always rounds <b>towards zero</b>.",ex:{a:['12.39','1'],r:'12.3'}},
 MR:{n:'MROUND',a:[num,['multiple',"The multiple you want (5, 0.05, \"0:15\" for a quarter of an hour…)."]],s:"to the nearest multiple",use:"Rounds to the nearest <b>multiple</b>.",ex:{a:['17','5'],r:'15'},trap:"Both arguments must have the same sign, otherwise <code>#NUM!</code>."},
 CE:{n:'CEILING',a:[num,['significance',"The multiple you want."]],s:"up to the next multiple",use:"Rounds <b>up</b> to a multiple.",ex:{a:['17','5'],r:"20: for 17 items sold in packs of 5, you have to buy 20."}},
 FL:{n:'FLOOR',a:[num,['significance',"The multiple you want."]],s:"down to the previous multiple",use:"Rounds <b>down</b> to a multiple.",ex:{a:['17','5'],r:'15'}},
 AG:{n:'AGGREGATE',a:[['function_num',"The calculation: <b>1</b> AVERAGE, <b>2</b> COUNT, <b>4</b> MAX, <b>5</b> MIN, <b>9</b> SUM, <b>12</b> MEDIAN, <b>14</b> LARGE, <b>15</b> SMALL…"],['options',"What to ignore: <b>5</b> = hidden rows, <b>6</b> = errors, <b>7</b> = both."],['ref1',"The range."],['k',"The rank, only for LARGE, SMALL, PERCENTILE, QUARTILE.",1]],s:"calculate while ignoring errors or hidden rows",use:"Calculates while <b>ignoring errors</b> or hidden rows. More complete than SUBTOTAL.",ex:{a:['9','6','B2:B6'],r:"With 10, 20, #N/A, 30, 40: 100. SUM would give #N/A."}},
 MO:{n:'MOD',a:[['number',"The number to divide."],['divisor',"The divisor."]],s:"remainder of a division",use:"<b>Remainder</b> of a division. MOD(n,2) is 0 for an even number.",ex:{a:['17','5'],r:"2, because 17 = 3 × 5 + 2.<br>Every other row coloured: conditional formatting rule <code>=MOD(ROW(),2)=0</code>."}},
 UN:{n:'UNIQUE',a:[['array',"The range."],['by_col',"TRUE = compare columns; FALSE (default) = rows.",1],['exactly_once',"<b>FALSE</b> (default) = each value once; <b>TRUE</b> = only those that appear <b>just once</b> in the original.",1]],s:"list without duplicates",use:"A list without duplicates that updates by itself.",ex:{a:['A2:A7','FALSE','TRUE'],r:"With Alice, Bruno, Alice, Chloé, Bruno, David: Chloé and David. <code>=UNIQUE(A2:A7)</code> gives Alice, Bruno, Chloé, David."}},
 SO:{n:'SORT',a:[['array',"The range to sort, <b>without the headers</b>."],['sort_index',"The number of the column to sort by (1 by default).",1],['sort_order',"<b>1</b> = ascending, <b>−1</b> = descending.",1],['by_col',"TRUE to sort from left to right.",1]],s:"sort by a column of the result",use:"Returns the sorted range, without touching the original.",ex:{a:['A2:C9','3','-1'],r:"From the largest amount (410) to the smallest (90).<br>Two criteria: <code>=SORT(A2:C9,{1,3},{1,-1})</code> sorts by region, then by descending amount."}},
 SB:{n:'SORTBY',a:[['array',"The range to return."],['by_array1',"The range used for sorting, <b>same height</b>."],['sort_order1',"1 or −1.",1],['by_array2',"Second criterion.",1]],rep:1,s:"sort by another range",use:"Sorts a range by <b>another range</b>, which does not have to appear in the result.",ex:{a:['A2:B9','C2:C9','-1'],r:"Regions and products, from the largest amount to the smallest, without showing the amounts."}},
 FI:{n:'FILTER',a:[['array',"The range to return."],['include',"The condition, on a range of the <b>same height</b>."],['if_empty',"What to display if nothing matches. Without it: <code>#CALC!</code>.",1]],s:"keep the rows that meet a condition",use:"Keeps the rows that meet a condition.",ex:{a:['A2:C9',"A2:A9=\"North\"","\"None\""],r:"The three sales in the North: 120, 200 and 410."},trap:"Each condition goes in <b>parentheses</b> as soon as you combine several."},
 TR:{n:'TRANSPOSE',a:[['array',"The range to flip."]],s:"rows ↔ columns, still linked",use:"Swaps rows and columns while keeping the <b>link</b> with the original (Paste Special ▸ Transpose gives a static copy).",ex:{a:['A1:C9'],r:"9 rows × 3 columns become 3 rows × 9 columns."}},
 CT:{n:'CONFIDENCE.T',a:[['alpha',"1 − confidence level: <b>0.05</b> for 95%."],['standard_dev',"The sample standard deviation (STDEV.S)."],['size',"The number of observations (COUNT)."]],s:"margin of a confidence interval",use:"<b>Margin</b> of the confidence interval of a mean: the interval runs from mean − margin to mean + margin. <i>Complement.</i>",ex:{a:['0.05','STDEV.S(C2:C11)','COUNT(C2:C11)'],r:"≈ 2.39. With a mean of 11.7: from 9.31 to 14.09."}}
};
const EB={t:'Error Bars',path:'Chart Elements (+) ▸ Error Bars ▸ More Options',s:"show uncertainty on a chart",use:"Adds to each bar or point a line showing its <b>uncertainty</b>, for example the 95% confidence interval.",
 f:[['Direction',"Both, Plus or Minus."],['Error Amount',"Fixed value, Percentage, Standard deviation, Standard error or <b>Custom</b>."],['Custom ▸ Specify Value',"The cells that contain the <b>margins</b>, in Positive Error Value <b>and</b> in Negative Error Value."]],
 ex:['Both','Custom','=Sheet1!$C$2:$C$4'],r:"A different margin for each bar.",
 trap:"Enter the <b>margin</b> (2.39), not the bounds of the interval (9.31 and 14.09). Excel’s Standard error option does <b>not</b> draw a 95% interval."};
const SC={t:'Scenario Manager',path:'Data ▸ What-If Analysis ▸ Scenario Manager',s:"save and compare several sets of assumptions",use:"Saves several sets of assumptions (pessimistic, normal, optimistic) and compares them.",
 f:[['Add ▸ Scenario name',"The name of the scenario."],['Changing cells',"The assumption cells, which contain <b>values</b> (32 at most)."],['Scenario Values',"The value of each cell for this scenario."],['Show',"Puts the values of the chosen scenario in the sheet."],['Summary ▸ Result cells',"Creates a sheet that compares all the scenarios on the result cells."]],
 ex:["Optimistic",'$B$1,$B$3',"28 and 1500",null,'$B$5'],r:"Price 28, quantity 1,500: profit of 9,500.",
 trap:"<b>Show</b> replaces the values in the sheet: create a “Current” scenario first. The Summary sheet does <b>not update</b>: create it again after a change."};
const LOG=(op,sens,f,r)=>'<tr><td><code>'+op+'</code></td><td>'+sens+'</td><td><code>'+f+'</code></td><td>'+r+'</td></tr>';
window.FICHE={
 id:'xl8',only:['fiche','synthese'],
 sections:[
 {id:'r',title:"1. Rank",html:`
<p>Examples based on these 10 marks. MAX, MIN, LARGE and SMALL: see <a href="#excel-4">Block 4</a>.</p>${X.sheet(['A','B','C'],[["<b>Student</b>","<b>Group</b>","<b>Mark</b>"]].concat(N.map((v,i)=>['E'+(i+1),i%2?'B':'A',v])))}
${cards(F.RE,F.RA)}`},
 {id:'a',title:"2. Round and calculate without errors",html:cards(F.R,F.RU,F.RD,F.MR,F.CE,F.FL,F.AG,F.MO)},
 {id:'d',title:"3. Dynamic arrays",html:`
<p>A single formula fills several cells: the result <b>spills</b> by itself. Only in Excel 365 and recent versions.</p>
<ul><li>You only edit the <b>first</b> cell; the others are greyed out.</li>
<li><code>#SPILL!</code>: a cell in the area is not empty, or you are inside a table (Format as Table).</li>
<li><code>E2#</code> means the whole result starting in E2, e.g. <code>=COUNTA(E2#)</code>.</li></ul>
<p>Examples based on these sales:</p>${VENTES()}
${cards(F.UN,F.SO,F.SB,F.FI)}
<h3>Combine conditions in FILTER</h3>
<p>X = <code>(A2:A9="North")</code> and Y = <code>(B2:B9="Pens")</code>:</p>
<div class="tbl"><table><thead><tr><th>Sign</th><th>Meaning</th><th>include</th><th>Rows kept</th></tr></thead><tbody>
${LOG('+',"OR: at least one",'X+Y','5')}${LOG('*',"AND: both",'X*Y',"1 (North, Pens, 120)")}${LOG('=',"both, or neither",'X=Y','4')}${LOG('-',"only one of the two (exclusive OR)",'X-Y','4')}${LOG('&gt;',"X but not Y",'X&gt;Y',"2 (200 and 410)")}</tbody></table></div>
<p>With three conditions: <code>=FILTER(A2:C9,((A2:A9="North")+(A2:A9="South"))*(C2:C9&gt;=200))</code> keeps North or South, from 200 upwards: 340, 200 and 410.</p>
${cards(F.TR)}`},
 {id:'e',title:"4. Error bars and confidence interval",html:`
<p>For each group, calculate the mean and the margin, plot the means as a <b>Column</b> chart, then add the error bars.</p>${cards(F.CT)}${DLG(EB)}`},
 {id:'s',title:'5. Scenario Manager',html:`${X.sheet(['A','B'],[["Unit price",'25'],["Unit variable cost",'15'],["Quantity",'800'],["Fixed costs","10,000"],["<b>Profit</b>",'=(B1-B2)*B3-B4']],1,{B1:'p2',B3:'p2',B5:'p5'})}${DLG(SC)}`}],
 diagrams:'',extraTabs:[]
};
})();

(function(){const F=window.FICHE;F.flashcards=[];F.qcm=[];window.__SERIES=[];})();

;return window.FICHE;})();F.ess=ESS["excelii-8"]||null;F.essMeta={"course": "Advanced Excel", "label": "Block 8", "title": "Ranks, rounding, dynamic arrays, error bars and scenarios"};F.nb=NB["excelii-8"]||null;F.qcmSeries=window.__SERIES;F.mixName="Random mix";return F;};
CH["excelii-9"]=function(){const F=(function(){window.__SC=undefined;window.__TRI=undefined;window.FICHE=undefined;window.__SERIES=undefined;
/* ---------- Outils communs au cours Excel : formules à paramètres colorés ---------- */
(function(){
if(window.XLEN) return;
const P=i=>'p'+((i%6)+1);
/* f = {n:'SUMIFS', a:[[nom, explication, optionnel?], ...], use:'…', ex:{a:[...], r:'…'}, trap:'…', rep:true si « … » (arguments répétables)} */
function sig(f,withEq){
  const parts=f.a.map((x,i)=>{const s='<span class="'+P(i)+'">'+x[0]+'</span>';return x[2]?'<span class="fo">['+s+']</span>':s});
  if(f.rep) parts.push('<span class="dots">…</span>');
  return '<code class="fx">'+(withEq===false?'':'=')+'<b>'+f.n+'</b>('+parts.join(', ')+')</code>';
}
function exf(f){
  if(!f.ex) return '';
  const parts=f.ex.a.map((x,i)=>'<span class="'+P(f.ex.map?f.ex.map[i]:i)+'">'+x+'</span>');
  return "<div class=\"fex\"><span class=\"fex-l\">Example</span><code class=\"fx\">=<b>"+f.n+'</b>('+parts.join(', ')+')</code>'+(f.ex.r?'<p>'+f.ex.r+'</p>':'')+'</div>';
}
function card(f){
  return '<div class="fcard" id="f-'+f.n.replace(/\W/g,'')+'"><div class="fh">'+sig(f)+'</div><p class="fuse">'+f.use+'</p>'+
   (f.a.length?'<table class="fargs"><tbody>'+f.a.map((x,i)=>'<tr><td><span class="pchip '+P(i)+'">'+x[0]+'</span>'+(x[2]?"<small>optional</small>":'')+'</td><td>'+x[1]+'</td></tr>').join('')+'</tbody></table>':'')+
   exf(f)+(f.trap?"<p class=\"ftrap\"><b>Watch out</b> "+f.trap+'</p>':'')+'</div>';
}
function table(list,title){
  return "<div class=\"tbl ftab\"><table><thead><tr><th>Formula</th><th>What it does</th></tr></thead><tbody>"+
   list.map(f=>'<tr><td>'+sig(f)+'</td><td>'+f.use+'</td></tr>').join('')+'</tbody></table></div>';
}
/* Feuille miniature : cols = ['A','B',…] ; rows = [[…],[…]] ; first = numéro de la 1re ligne ; hl = {'B3':'p1'} */
function sheet(cols,rows,first,hl){
  first=first||1;hl=hl||{};
  return '<div class="scroll"><table class="xsheet"><thead><tr><th></th>'+cols.map(c=>'<th>'+c+'</th>').join('')+'</tr></thead><tbody>'+
   rows.map((r,i)=>'<tr><th>'+(first+i)+'</th>'+r.map((v,j)=>{const k=cols[j]+(first+i);return '<td'+(hl[k]?' class="hl '+hl[k]+'"':'')+'>'+(v===undefined?'':v)+'</td>'}).join('')+'</tr>').join('')+'</tbody></table></div>';
}
/* Pour la fiche A4 (ESS) : signature en texte coloré compact */
function ess(f){return sig(f)}
window.XLEN={sig,card,table,sheet,ess,P};
})();

(function(){
const X=window.XLEN;
/* Boîte de dialogue à champs colorés, comme au Block 5 */
const DLG=d=>'<div class="fcard"><div class="fh"><code class="fx"><b>'+d.t+'</b> · '+d.path+'</code></div><p class="fuse">'+d.use+'</p><table class="fargs"><tbody>'+
 d.f.map((x,i)=>'<tr><td><span class="pchip '+X.P(i)+'">'+x[0]+'</span>'+(x[2]?"<small>optional</small>":'')+'</td><td>'+x[1]+'</td></tr>').join('')+'</tbody></table>'+
 (d.ex?"<div class=\"fex\"><span class=\"fex-l\">Example</span>"+d.ex.map((v,i)=>v?'<div><span class="'+X.P(i)+'"><b>'+d.f[i][0]+'</b></span> : <code>'+v+'</code></div>':'').join('')+(d.r?'<p>'+d.r+'</p>':'')+'</div>':'')+(d.trap?"<p class=\"ftrap\"><b>Watch out</b> "+d.trap+'</p>':'')+'</div>';
const cards=(...l)=>l.map(X.card).join('');
const DATA=[["North","Pens",120],["South","Notebooks",340],["North","Notebooks",200],["East","Pens",90],["South","Pens",150],["North","Binders",410],["East","Notebooks",260],["South","Binders",180]];
const VENTES=()=>X.sheet(['A','B','C'],[["<b>Region</b>","<b>Product</b>","<b>Amount</b>"]].concat(DATA));
/* ---------- Advanced Excel · Block 9 : dates, OFFSET, CONVERT, hasard, macros, Data Tables, Monte-Carlo ---------- */
const d1=['serial_number',"The date (a cell or DATE)."],t1=['serial_number',"The time, or the date with a time."];
const F={
 D:{n:'DATE',a:[['year',"The year, in 4 digits."],['month',"The month, from 1 to 12."],['day',"The day."]],s:"build a date",use:"Builds a date. Avoids confusion between American and European formats.",ex:{a:['2027','1','15'],r:"15 January 2027.<br>Month 13 rolls over to the next January: <code>=DATE(2027,13,1)</code> → 1 January 2028."}},
 Y:{n:'YEAR',a:[d1],s:"year, month, day of a date",use:"The year of a date. <b>MONTH</b> gives the month, <b>DAY</b> the day.",ex:{a:['A2'],r:"With A2 = 15/01/2027: YEAR → 2027, MONTH → 1, DAY → 15."}},
 T:{n:'TIME',a:[['hour',"The hours."],['minute',"The minutes."],['second',"The seconds."]],s:"build a time",use:"Builds a time.",ex:{a:['14','30','0'],r:"14:30, i.e. the fraction 0.604 of a day."}},
 H:{n:'HOUR',a:[t1],s:"hour, minute, second",use:"The hour (0 to 23). <b>MINUTE</b> and <b>SECOND</b> work the same way.",ex:{a:['B2'],r:"With B2 = 14:30: HOUR → 14, MINUTE → 30, SECOND → 0."},trap:"A duration is a fraction of a day: to get hours, <b>multiply by 24</b>. <code>=(C2-B2)*24</code>."},
 NW:{n:'NETWORKDAYS',a:[['start_date',"Start date, <b>included</b>."],['end_date',"End date, <b>included</b>."],['holidays',"Range of public holidays to remove.",1]],s:"count working days",use:"Number of working days (Monday to Friday) between two dates.",ex:{a:['DATE(2027,1,4)','DATE(2027,1,29)'],r:"20 days. With one public holiday on a weekday: 19."}},
 WD:{n:'WORKDAY',a:[['start_date',"Start date, <b>not included</b>."],['days',"Number of working days to add (negative to go back)."],['holidays',"Range of public holidays.",1]],s:"date after n working days",use:"The date n working days later.",ex:{a:['DATE(2027,1,4)','10'],r:"18 January 2027."}},
 ED:{n:'EDATE',a:[['start_date',"Start date."],['months',"Number of months to add (negative to go back)."]],s:"same day, n months later",use:"The same day, n months later.",ex:{a:['DATE(2027,1,31)','1'],r:"28 February 2027: the 31st does not exist, so Excel takes the last day."}},
 EO:{n:'EOMONTH',a:[['start_date',"Start date."],['months',"0 = current month, 1 = next month, −1 = previous month."]],s:"last day of the month",use:"The <b>last day</b> of the month.",ex:{a:['DATE(2027,1,15)','0'],r:"31 January 2027. First day of the next month: add +1."},trap:"A result such as 46418 is a date shown as a number: apply a Date format."},
 TR:{n:'TRANSPOSE',a:[['array',"The range to flip."]],s:"rows ↔ columns, still linked",use:"Swaps rows and columns while keeping the link with the original. Dynamic formula: the result spills.",ex:{a:['A1:B7'],r:"7 rows × 2 columns become 2 rows × 7 columns."},trap:"In an older version: select the whole area first, then <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>Enter</kbd>."},
 OF:{n:'OFFSET',a:[['reference',"The starting cell."],['rows',"Rows to move down (negative = up)."],['cols',"Columns to the right (negative = left)."],['height',"Height of the returned range, in rows (positive number).",1],['width',"Width, in columns.",1]],s:"range shifted from a cell",use:"Returns a cell or a range <b>shifted</b> from a starting point.",ex:{a:['A1','3','1'],r:"From A1, 3 rows down and 1 column to the right: B4, i.e. 115."}},
 OS:{n:'SUM',a:[['number1',"The range returned by OFFSET."]],use:"<b>OFFSET inside SUM</b>: add up a range that moves or grows.",ex:{a:['OFFSET(B1,1,0,3,1)'],r:"The first 3 months: 100 + 120 + 115 = 335.<br>The <b>last</b> 3 months, even if more are added: <code>=SUM(OFFSET(B1,COUNT(B2:B100)-2,0,3,1))</code> → 460."},trap:"A range of several cells with no SUM or AVERAGE around it <b>spills</b> into the sheet. If you go outside the sheet: <code>#REF!</code>."},
 CV:{n:'CONVERT',a:[['number',"The value to convert."],['from_unit',"The starting unit, in quotation marks."],['to_unit',"The target unit."]],s:"change units",use:"Converts a measurement from one unit to another.",ex:{a:['10','"km"','"mi"'],r:'≈ 6.21 miles. <code>=CONVERT(20,"C","F")</code> → 68.'},trap:"Upper and lower case matter. Incompatible or misspelt units: <code>#N/A</code>."},
 RA:{n:'RAND',a:[],s:"random number between 0 and 1",use:"Random decimal number, from 0 included to 1 excluded. Between a and b: <code>=a+RAND()*(b-a)</code>."},
 RB:{n:'RANDBETWEEN',a:[['bottom',"The smallest possible whole number."],['top',"The largest, <b>included</b>."]],s:"random whole number between two bounds",use:"Random <b>whole</b> number between two bounds, both included.",ex:{a:['1','6'],r:"A roll of a die."},trap:"The draws change at <b>every recalculation</b> (F9). To freeze them: copy, then Paste Special ▸ Values."},
 RR:{n:'RANDARRAY',a:[['rows',"Number of rows.",1],['columns',"Number of columns.",1],['min',"Minimum (0 by default).",1],['max',"Maximum (1 by default).",1],['integer',"TRUE = whole numbers; FALSE = decimals.",1]],s:"array of random numbers",use:"A whole array of random numbers, which spills.",ex:{a:['5','2','1','100','TRUE'],r:"5 rows × 2 columns of whole numbers from 1 to 100."}},
 NI:{n:'NORM.INV',a:[['probability',"A probability: here <code>RAND()</code>."],['mean',"The expected mean."],['standard_dev',"The standard deviation."]],s:"draw from a normal distribution",use:"With RAND(), draws a number from a <b>normal distribution</b>: often near the mean, rarely far from it. <i>Complement.</i>",ex:{a:['RAND()','1200','200'],r:"A random demand, around 1,200."}}
};
const MA={t:'Record Macro',path:'View ▸ Macros ▸ Record Macro',s:"record actions to replay them",use:"Records a series of actions so you can <b>replay</b> them in one click.",
 f:[['Macro name',"Starts with a letter, <b>no spaces</b>."],['Shortcut key',"Ctrl + a letter; choose a capital so as not to replace Ctrl+C, Ctrl+S…",1],['Store macro in',"This Workbook, New Workbook or Personal Macro Workbook (available in all workbooks)."],['Description',"What the macro does.",1]],
 ex:["FormatHeaders",'Ctrl+Shift+M','This Workbook'],r:"Carry out the actions, then <b>View ▸ Macros ▸ Stop Recording</b>. To run it: the shortcut, or Macros ▸ View Macros (Alt+F8) ▸ <b>Run</b>.",
 trap:"An <b>.xlsx</b> workbook does not keep macros: you need <b>Excel Macro-Enabled Workbook (*.xlsm)</b>. Ctrl+Z does not undo a macro. To make it start from the active cell: <b>Use Relative References</b> before recording."};
const DT={t:'Data Table',path:'Data ▸ What-If Analysis ▸ Data Table',s:"recalculate a result for many values",use:"Recalculates a formula for <b>a whole list</b> of values, with one or two variables.",
 f:[["Setup","The values to test in a column; the result formula <b>one row above and one column to the right</b>. With two variables: the formula in the corner, one list in a column, the other in a row."],['Row input cell',"The model cell replaced by the list written <b>in a row</b>.",1],['Column input cell',"The model cell replaced by the list written <b>in a column</b>.",1]],
 ex:["D2:D5 = quantities; E1: =B5; selection D1:E5","(empty)",'$B$3'],r:"Quantities 500, 1,000, 1,500, 2,000: profits −5,000, 0, 5,000, 10,000.",
 trap:"Are the values in a column? Then use <b>Column</b> input cell. You cannot delete a single result cell: delete the whole block."};
window.FICHE={
 id:'xl9',only:['fiche','synthese'],
 sections:[
 {id:'d',title:"1. Dates and times",html:`
<p>A date is a <b>number of days</b>, a time is a <b>fraction of a day</b>: so you can subtract them. Format: Ctrl+1 ▸ Number ▸ Date or Custom (<code>dd/mm/yyyy</code>, <code>dddd</code>, <code>mmm-yy</code>, <code>hh:mm</code>).</p>
<div class="box piege"><b class="t">Watch out</b>03/04/2027 is 4 March in the United States and 3 April in Europe. Check with the format <code>dddd d mmmm yyyy</code>, or build the date with DATE.</div>
${cards(F.D,F.Y,F.T,F.H)}<p><code class="fx">=<b>TODAY</b>()</code> and <code class="fx">=<b>NOW</b>()</code>: see <a href="#excel-1">Block 1</a>.</p>${cards(F.NW,F.WD,F.ED,F.EO)}`},
 {id:'o',title:"2. TRANSPOSE and OFFSET (to study for the exam)",html:`
<p>The course page asks you to study these two functions carefully for the exam. Examples based on these sales:</p>${X.sheet(['A','B'],[["<b>Month</b>",'<b>CA</b>'],['Jan',100],["Feb",120],['Mar',115],["Apr",140],["May",150],["Jun",170]],1,{B4:'p1'})}
${cards(F.TR,F.OF,F.OS)}`},
 {id:'c',title:"3. Conversions and random numbers",html:`${cards(F.CV)}
<div class="tbl"><table><thead><tr><th>Measure</th><th>Unit codes</th></tr></thead><tbody><tr><td>Distance</td><td><code>"m"</code> <code>"km"</code> <code>"cm"</code> <code>"mi"</code> <code>"ft"</code> <code>"in"</code></td></tr><tr><td>Mass</td><td><code>"g"</code> <code>"kg"</code> <code>"lbm"</code> <code>"ozm"</code></td></tr><tr><td>Temperature</td><td><code>"C"</code> <code>"F"</code> <code>"K"</code></td></tr><tr><td>Time</td><td><code>"day"</code> <code>"hr"</code> <code>"mn"</code> <code>"sec"</code></td></tr></tbody></table></div>
${cards(F.RA,F.RB,F.RR)}`},
 {id:'m',title:'4. Macros',html:DLG(MA)},
 {id:'t',title:'5. Data Tables',html:`${X.sheet(['A','B','C','D','E'],[["Unit price",'25','','','=B5'],["Unit variable cost",'15','','500',"−5,000"],["Quantity",'800','','1000','0'],["Fixed costs","10,000",'','1500',"5,000"],["<b>Profit</b>",'=(B1-B2)*B3-B4','','2000',"10,000"]],1,{B3:'p3',B5:'p1',E1:'p1'})}${DLG(DT)}`},
 {id:'s',title:"6. Monte Carlo simulation",html:`
<p>Instead of a single forecast, you draw the assumptions <b>at random</b> hundreds of times, then look at how the results are distributed.</p>
<ol><li><b>Model</b>: replace the uncertain assumption with a random draw, e.g. the quantity <code>=RANDBETWEEN(800,1600)</code> or a normal distribution.</li>
<li><b>Repetitions</b>: number 1 to 1,000 in a column, and put <code>=B5</code> one row above, one column to the right.</li>
<li><b>Data Table</b> with an <b>empty cell</b> as Column input cell: each row makes a new draw.</li>
<li><b>Summarise</b> the results column, here E2:E1001.</li></ol>
${cards(F.NI)}
<div class="tbl"><table><thead><tr><th>Question</th><th>Formula</th></tr></thead><tbody>
<tr><td>Average profit</td><td><code>=AVERAGE(E2:E1001)</code></td></tr><tr><td>Probability of a loss</td><td><code>=COUNTIF(E2:E1001,"&lt;0")/COUNT(E2:E1001)</code></td></tr>
<tr><td>Central 90% range</td><td><code>=PERCENTILE.INC(E2:E1001,0.05)</code> to <code>=PERCENTILE.INC(E2:E1001,0.95)</code></td></tr></tbody></table></div>
<p>The results change at every recalculation (<b>F9</b>). To keep them: Paste Special ▸ Values. If the workbook becomes slow: Formulas ▸ Calculation Options ▸ <b>Automatic Except for Data Tables</b>.</p>`}],
 diagrams:'',extraTabs:[]
};
})();

(function(){const F=window.FICHE;F.flashcards=[];F.qcm=[];window.__SERIES=[];})();

;return window.FICHE;})();F.ess=ESS["excelii-9"]||null;F.essMeta={"course": "Advanced Excel", "label": "Block 9", "title": "Dates, OFFSET, random numbers, macros, Data Tables and Monte Carlo"};F.nb=NB["excelii-9"]||null;F.qcmSeries=window.__SERIES;F.mixName="Random mix";return F;};
/* ===== Exercises and past exams ===== */
(function(){
/* same styles as excel-s2-ex.js */
const e=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;'),fx=s=>'<div><code class="fx">'+e(s)+'</code></div>';
const S=(...s)=>({s}),bk=n=>'<a href="#'+(n<6?'excel-':'excelii-')+n+'">Block '+n+'</a>';
const ans=q=>(typeof q[2]==='string'?fx(q[2]):Array.isArray(q[2])?q[2].map(fx).join(''):'<ol>'+q[2].s.map(x=>'<li>'+x+'</li>').join('')+'</ol>')+(q[3]?"<p><b>Result:</b> "+q[3]+'</p>':'')+(q[4]?'<p>'+q[4]+'</p>':'')+(q[5]?"<p>To review: "+[].concat(q[5]).map(bk).join(', ')+'</p>':'');
const box=(c,t,b)=>'<div class="box '+c+'"><b class="t">'+t+'</b>'+b+'</div>';
/* recette du graphique, reprise dans plusieurs sujets */
const GR=(sd,why)=>S("In the grey cells, for each column: mean <code>AVERAGE</code>, standard deviation <code>"+sd+'</code> ('+why+"), standard error = standard deviation ÷ <code>SQRT(COUNT(…))</code>, margin = 1.96 × standard error.","Select the means with their headers, then Insert ▸ Clustered Column.","Chart Design ▸ <b>Switch Row/Column</b>: each bar becomes a series, with its own colour and its own error bar.","Click a bar, + ▸ Error Bars ▸ More Options ▸ Custom ▸ Specify Value: the <b>margin</b> of that bar, positive and negative. Repeat for the other bar.","Compare with the model: title, legend, axis, colours.");

/* ================= Exercices ================= */
const EX=[
{id:'b6',t:'Block 6',f:"IntegratedTrainingExerciseBlock6InitialFile.csv, Resource1.txt and Resource2.txt",i:"100 price requests. The prices and quantities of two resources are missing and must be fetched from two text files. If the import fails, the file “ALLdata.csv” contains all the data.",q:[
["Setup","Open the .csv and save it as .xlsx, then load both .txt files and save them as .xlsx too.",S("File ▸ Open, choose the .txt, <b>Delimited</b>, Next.","Tick <b>Comma</b> for Resource1, <b>Semicolon</b> for Resource2. Check the preview.",'Save As ▸ Excel Workbook (*.xlsx).'),'',"Staying in .csv would lose the formulas and the colours.",6],
['D:G',"Fetch the price and quantity of resources 1 and 2 from the two other workbooks.",'=XLOOKUP($A15,[Block6Resource1.xlsx]Sheet1!$A$15:$A$114,[Block6Resource1.xlsx]Sheet1!D$15:D$114)',"14 and 15 for the first row (resource 1)","Leave the workbooks open and click in the other file: Excel writes the workbook name. Adapt the sheet name, the rows and the columns to what your import shows.",1],
['Q1',"C1: quantity of resource 1 for the product written in B1.",'=XLOOKUP(B1,A15:A114,E15:E114)','15','',1],
['Q2',"C2: number of products in the group written in B2.",'=COUNTIF(B15:B114,B2)','15','',3],
['Q3',"B3: correlation between the total cost (J) and the price of resource 2 (F).",'=CORREL(F15:F114,J15:J114)','≈ 0.458','',4],
['Q4',"C4: total cost of the products in the group written in B4.",'=SUMIF(B15:B114,B4,J15:J114)',"9,171",'',3],
['Q5',"C5: average total cost of the products in the group written in B5.",'=AVERAGEIF(B15:B114,B5,J15:J114)','390.75','',3],
['Q6',"E6: number of products of group B6 in region D6.",'=COUNTIFS(B15:B114,B6,C15:C114,D6)','5','',3],
['Q7',"K15:M114: total cost increased by the percentage in row 1. A single formula, to copy everywhere.",'=$J15*(1+K$1)',"597.30 · 651.60 · 705.90 on the first row","<b>$J</b> locks the cost column, <b>$1</b> locks the row of percentages.",3],
['Q8',"B7: expected revenue, with prices M and quantities N.",'=SUMPRODUCT(M15:M114,N15:N114)',"4,767,218.30",'',3],
['Q9',"Recalculate the cost in O, then use IF to find the product whose cost in J is wrong.",['=D15*E15+F15*G15+H15*I15','=IF(O15<>J15,"ERROR","OK")'],"Row 40, product Healthyex: 999 instead of 644","<code>&lt;&gt;</code> means “different from”.",2]]},
{id:'b7',t:'Block 7',f:"Block7IntegratedTrainingExercise1InitialExcel.xlsx and Exercise2InitialExcel.csv",i:"Two exercises on text and lookups. The first splits a code such as <code>P03-2122.S1.MIS-1701..1a</code>: room, year, semester, major, course, group.",q:[
"Exercise 1: split a code",
['H',"Position of the first “-” in G.",'=FIND("-",G3)','4','',7],
['I, J',"The room: with column H, then in a single formula.",['=LEFT(G3,H3-1)','=LEFT(G3,FIND("-",G3)-1)'],'P03',"−1 so as not to keep the hyphen.",7],
['K, L',"Number of characters, then position of “..”.",['=LEN(G3)','=FIND("..",G3)'],"24 and 21",'',7],
['M, N',"The group: with K and L, then in a single formula.",['=RIGHT(G3,K3-L3-1)','=RIGHT(G3,LEN(G3)-FIND("..",G3)-1)'],'1a',"FIND gives the position of the <b>first</b> of the two dots: subtract 1 more for the second.",7],
['O, P',"Everything except the room, then the year.",['=RIGHT(G3,K3-H3)','=LEFT(O3,FIND(".",O3)-1)'],"2122.S1.MIS-1701..1a, then 2122",'',7],
["Q to T","The major, in four steps: without the group, without the course, after the first dot, after the second.",['=LEFT(G3,FIND("..",G3)-1)','=LEFT(Q3,FIND("-",Q3,6)-1)','=RIGHT(R3,LEN(R3)-FIND(".",R3))','=RIGHT(S3,LEN(S3)-FIND(".",S3))'],'MIS',"The <b>6</b> in FIND starts the search after the first hyphen, which is in position 4 or 5.",7],
"Exercise 2: 1,000 visitors",
['Q1',"Delete the 10 duplicate names.",S("Select A12:C1022 (headers included).","Data ▸ Remove Duplicates, <b>My data has headers</b>, tick only the name column."),"1,000 rows remain (13 to 1012)",'',7],
['Q2',"D: write UNKNOWN if the age is missing, otherwise nothing.",'=IF(ISBLANK(B13),"UNKNOWN","")',"30 unknown ages",'',7],
['Q3',"Red background if the age is below B1 or unknown, red letters if it is above B2.",S("Select B13:B1012.","Highlight Cells Rules ▸ Less Than: <code>=$B$1</code>, Custom Format ▸ red Fill.","Highlight Cells Rules ▸ Greater Than: <code>=$B$2</code>, Custom Format ▸ red Font."),'',"An empty cell counts as 0, so “below 18”: the first rule is enough for unknown ages.",7],
['Q4',"A4: drop-down list with all the names.",S("Data ▸ Data Validation ▸ Allow: <b>List</b>.","Source: <code>=$A$13:$A$1012</code>."),'','',7],
['Q5',"C4: has the chosen person paid?",'=VLOOKUP(A4,A13:C1012,3,FALSE)',"N for Mr. A. Blanchard","FALSE = exact match.",7],
['Q6',"C5: in which row of A13:A1012 is this name?",'=MATCH(A4,A13:A1012,0)','4','',7],
['Q8, Q9',"A7: list with “Age” and “Paid”. C7: number of the chosen column.",'=MATCH(A7,B12:C12,0)',"2 for Paid","Source of the list: <code>=$B$12:$C$12</code>. The instructions have no Q7.",7],
['Q10',"A9: list of the first ten names. A10: Age or Paid. B9: the matching value.",'=INDEX(B13:C22,MATCH(A9,A13:A22,0),MATCH(A10,B12:C12,0))',"30 for Mr. A. Blanchard and Age","First MATCH: the row. Second MATCH: the column.",7],
['Q11, Q12',"E: remove extra spaces. F: all in capitals.",['=TRIM(A13)','=UPPER(E13)'],'Ms. A. Krzywdzik (Antoine !*)','',7],
['Q13',"The initials of the first name: in three steps (G, H, I), then in one formula (J).",['=RIGHT(E13,LEN(E13)-4)','=FIND(". ",G13)','=LEFT(G13,H13)','=LEFT(RIGHT(E13,LEN(E13)-4),FIND(". ",RIGHT(E13,LEN(E13)-4)))'],'A.',"“Ms.” and the space make 4 characters.",7],
['Q14',"K: the last name.",['=RIGHT(LEFT(E13,FIND(" (",E13)-1),LEN(LEFT(E13,FIND(" (",E13)-1))-FIND(". ",LEFT(E13,FIND(" (",E13)-1),4)-1)','=MID(E13,5+LEN(I13)+1,FIND(" (",E13)-LEN(I13)-6)'],'Krzywdzik',"The first is the one in the official solution. The second, shorter, uses the initials found in I: it starts after “Ms.”, the initials and a space.",7],
['Q15, Q16',"L: last name - initials. M: column E without the dot after Ms or Mr.",['=CONCAT(K13," - ",I13)','=REPLACE(E13,3,1,"")'],"Krzywdzik - A. and Ms A. Krzywdzik (Antoine !*)","REPLACE works at a <b>position</b>: the 3rd character, over 1 character.",7]]},
{id:'b8',t:'Block 8',f:'Block8IntegratedTrainingExercise1InitialExcel.xlsx',i:"1,000 trips by 15 trucks. The identifier <code>AEC_255269606</code> hides the dimensions: width 255, height 269, length 606 (3 or 4 digits). Cell H19 contains an error on purpose: do not correct it.",q:[
"TransportDetails sheet",
['Q1',"C: keep only the digits.",'=RIGHT(A16,LEN(A16)-FIND("_",A16))','2432891220','',7],
["Q2 to Q4","D, E, F: width, height, length.",['=LEFT(C16,3)','=MID(C16,4,3)','=RIGHT(C16,LEN(C16)-6)'],'243, 289, 1220',"The length has 3 <b>or</b> 4 digits: remove the first 6 instead of counting from the end.",7],
['Q5',"G: capacity in m³.",'=D16*E16*F16/1000000','85.67694',"From cm³ to m³: divide by 1,000,000. The multiplication converts the text into numbers; otherwise, use VALUE.",7],
['Q6',"I: maximum load of the truck, on the TruckMasterData sheet.",'=VLOOKUP(A16,TruckMasterData!B$2:C$16,2,FALSE)','228.56','',7],
['Q7',"J: remaining capacity, rounded <b>up</b> to a multiple of 0.05. Red background if it is above 5. Type 5 in J19.",'=CEILING(I16-H16,0.05)','3.85',"MROUND would go to the nearest, sometimes downwards. Formatting: Highlight Cells Rules ▸ Greater Than ▸ 5.",8],
['Q8, Q9',"C1:C3: 1st, 5th and 20th largest remaining capacities. C5:C6: the smallest and the 10th smallest.",['=LARGE(J16:J1015,5)','=SMALL(J16:J1015,10)'],"70.25, 70.05, 69.80, then 0 and 0.05",'',4],
['Q10, Q11',"C8: rank of 3.85 from the top. C9: rank of 33 from the bottom. No average ranks.",['=RANK.EQ(3.85,J16:J1015)','=RANK.EQ(33,J16:J1015,1)'],"952 and 458","The final <b>1</b> ranks from smallest to largest. The official solution uses RANK, which gives the same result.",8],
['Q12',"C11: average load, despite the error in H19.",'=AGGREGATE(1,6,H16:H1015)','≈ 134.10',"1 = AVERAGE, 6 = ignore errors.",8],
['Q13',"C13: 1,000 units to deliver with the first truck, always full except on the last trip. How many on the last one?",'=MOD(1000,I16)','85.76',"4 full trips: 4 × 228.56 = 914.24.",8],
"Other sheets",
['Q14',"OverviewOfTrucks: the list of trucks, each one once.",'=UNIQUE(TransportDetails!A16:A1015)',"15 trucks",'',8],
['Q15',"SortedTransports: all the trips, sorted by truck.",'=SORT(TransportDetails!A16:J1015,1,1)','','',8],
['Q16',"RidesForSelectedTruck1 and 2: the trips of the truck chosen in A1, then mean, standard deviation, standard error and margin.",['=FILTER(TransportDetails!A16:J1015,TransportDetails!A16:A1015=A1)','=AVERAGE(H10:H1009)','=STDEV.S(H10:H1009)','=H3/SQRT(COUNT(H10:H1009))','=H4*1.96'],"HJINB_243259606: 61.70, 20.46, 2.92, 5.73<br>AEC_255269606: 87.98, 20.03, 2.19, 4.28","Take a long enough range: the number of rows changes with the truck. The instructions add <code>\"&lt;&gt;\"\"\"</code> in COUNT; it is not needed, since COUNT only counts numbers anyway.",8],
['Q17',"Chart of the two means with their 95% confidence intervals.",GR('STDEV.S',"sample"),'',"Without Switch Row/Column, both bars share the same margin.",8],
['Q18',"Trips whose maximum load is ≥ 200 <b>and</b> whose remaining capacity is < 20.",'=FILTER(TransportDetails!A16:J1015,(TransportDetails!I16:I1015>=200)*(TransportDetails!J16:J1015<20))',"132 trips","<b>*</b> means AND, <b>+</b> means OR.",8],
['Q19a',"Scenarios: save the eight box sizes in D5:F5.",S('Data ▸ What-If Analysis ▸ Scenario Manager ▸ Add.',"A name, Changing cells <code>D5:F5</code>, then width, height, length.","Repeat, then Summary with Result cells <code>L5,M5</code>."),"Least wasted space: 70 × 70 × 100, with 8.77 m³ and 288 min. Least time: 110 × 110 × 110 or 110 × 120 × 110, with 88 min.","Between these last two, the second wastes less space (15.44 m³ against 20.77).",8],
['Q19b',"Rewrite the formulas in G5:K5.",['=ROUNDDOWN(A5/D5,0)','=ROUNDDOWN(B5/E5,0)','=ROUNDDOWN(C5/F5,0)','=G5*H5*I5','=J5*D5*E5*F5/1000000'],"Boxes of 50: 4 × 5 × 24 = 480 boxes, 60 m³","Round down: half a box does not fit.",8]]},
{id:'b9',t:'Block 9',f:"the “Block9” files: Part1, Offset, DataTables, MacroTrainingExercise and MonteCarloSimulation",i:"Five small exercises: dates, OFFSET, Data Tables, macro and simulation.",q:[
"Dates and times (DateTime sheet, B3 = 24/03/2023 11:12:42)",
['B4:B9',"Year, month, day, hour, minutes, seconds of B3.",['=YEAR(B3)','=MONTH(B3)','=DAY(B3)','=HOUR(B3)','=MINUTE(B3)','=SECOND(B3)'],'2023, 3, 24, 11, 12, 42','',9],
['D4, E4',"The date alone: with B4:B6, then with B3 only.",['=DATE(B4,B5,B6)','=DATE(YEAR(B3),MONTH(B3),DAY(B3))'],'24/03/2023','',9],
['D7, E7',"The time alone, in the same way.",['=TIME(B7,B8,B9)','=TIME(HOUR(B3),MINUTE(B3),SECOND(B3))'],'11:12:42','',9],
['B11, B12',"Current date and time, then today’s date.",['=NOW()','=TODAY()'],'',"F9 refreshes.",1],
['E9, E10',"End of a 3-month then a 6-month subscription.",['=EDATE(B3,3)','=EDATE(B3,6)'],"24/06/2023 and 24/09/2023",'',9],
['B17, B18',"Last day of the month, then 100 days earlier.",['=EOMONTH(B3,0)','=B3-100'],"31/03/2023 and 14/12/2022",'',9],
['B19, B20',"Working days between B18 and B3, without then with the public holidays E17:E20.",['=NETWORKDAYS(B18,B3)','=NETWORKDAYS(B18,B3,E17:E20)'],"73 and 72","Only one of the four public holidays falls on a weekday: Monday 2 January 2023.",9],
['B21',"10 working days after B18, counting B18.",'=WORKDAY(B18,10-1)','27/12/2022',"WORKDAY does not count the start day, NETWORKDAYS does: hence the −1.",9],
['B22, B23',"Find B3 again from B18 and the number of working days.",['=WORKDAY(B18,B19-1)','=WORKDAY(B18,B20-1,E17:E20)'],'24/03/2023','',9],
['B25, B26',"Start of a 1-month subscription that ended on 25/12/2022, then of a 3-month one that ended on 01/01/2023.",['=EDATE(E17,-1)','=EDATE(E19,-3)'],"25/11/2022 and 01/10/2022","A negative number goes back in time.",9],
['Conversions',"°C to °F, °F to °C, km to miles, miles to km.",['=CONVERT(B3,"C","F")','=CONVERT(B7,"km","mi")'],'37 °C = 98.6 °F',"Units are case-sensitive.",9],
['Dice',"Roll two dice 500 times, then draw a histogram with 11 classes.",['=RANDBETWEEN(1,6)','=SUM(B2:C2)','=AVERAGE(D2:D501)'],"Mean close to 7","11 classes: the sums run from 2 to 12.",9],
'OFFSET',
['1.1',"48 months of sales: total per quarter, a single formula to copy.",'=SUM(OFFSET(B$2:B$4,(E2-1)*3,0))','52, 42, 49, 45…',"The first block, shifted by 3 rows for each quarter.",9],
['1.2, 1.3',"Total per half-year (K), then per year (O).",['=SUM(OFFSET(B$2:B$7,(I2-1)*6,0))','=SUM(OFFSET(B$2:B$13,(N2-1)*12,0))'],"94, 94, 90… then 188, 165, 175, 175","The instructions say “O1” for the year: it is O2, O1 is the header.",9],
["2.1 to 2.3","10 days per salesperson: first 5 days, last 5, then all 10, for salesperson F2.",['=SUM(OFFSET(C$2:C$6,(F2-1)*10,0))','=SUM(OFFSET(C$7:C$11,(F2-1)*10,0))','=SUM(OFFSET(C$2:C$11,(F2-1)*10,0))'],"30, 36, 66 for salesperson 1","Block size and shift step are two different things: 5 rows, but a step of 10.",9],
['2.4',"Check the salesperson’s total without OFFSET.",'=SUMIF(A2:A201,F2,C2:C201)','66',"The instructions say COUNTIF, which counts the rows. The official solution does use <b>SUMIF</b>.",3],
['3',"20 matches, 7 players per team: total score, then best score, home and away.",['=SUM(OFFSET($C$2:$C$8,14*(F2-1),0))','=SUM(OFFSET($C$9:$C$15,14*(F2-1),0))','=MAX(OFFSET($C$2:$C$8,14*(J2-1),0))','=MAX(OFFSET($C$9:$C$15,14*(J2-1),0))'],"64, 61, 14, 21 in the first match","One match takes up 2 × 7 = 14 rows.",9],
'Data Tables',
['Travellers',"Bill for 1 to 14 travellers, listed in G3:G16.",S("H2: <code>=D12</code>, one row above and one column to the right.","Select G2:H16, Data ▸ What-If Analysis ▸ Data Table.","<b>Column</b> input cell: <code>D5</code>."),"390, 505, 620…: 115 more per traveller",'',9],
['Travellers 2',"The same, but the numbers are in a row (H2:U2).",S("G3: <code>=D12</code>.","Select G2:U3, Data Table.","<b>Row</b> input cell: <code>D5</code>."),'','',9],
['Stocktrading',"Profit for several buying prices (column F) and selling prices (row 3).",S("F3, in the corner: <code>=C8</code>.","Select F3:U18, Data Table.","Row input cell: <code>C5</code> (selling). Column input cell: <code>C3</code> (buying)."),"Buying at 20, selling at 100: 63.40","Fees = 3% of the purchase + 20% of the gain; <code>MAX(0,…)</code> avoids a tax when there is a loss.",9],
'Macro',
["House1 to 5","Record a macro on House1, then run it on the other houses.",S("Select A1, then View ▸ Macros ▸ <b>Record Macro</b>. Name without spaces.","Click A1, then C7: “Price per m2 of total surface”, D7: <code>=G9/G8</code>.","C8: “surface building”, D8: <code>=G8-G11</code>. C9: “Price per m2 of building”, D9: <code>=G9/D8</code>.","G14: Highlight Cells Rules ▸ Equal To ▸ L, red background. <b>Stop Recording</b>.","Another sheet: select A1, View ▸ Macros ▸ Run."),"House1: 225, 400 and 1,125","Save as <b>.xlsm</b>, otherwise the macro is lost.",9],
"Monte Carlo",
['Moving time',"Random travel time from 4 to 12 minutes, mean 8, for 150 students.",S("I2:L2: <code>=RANDBETWEEN(1,3)</code>. M2: <code>=SUM(I2:L2)</code>.","D5: <code>=M2</code>. Select C5:D155, Data Table, Column input cell: <b>the empty cell C4</b>.","G5: <code>=FREQUENCY(D6:D155,F5:F18)</code>, then a bar chart.","I5: <code>=COUNTIF(D6:D25,\"&gt;10\")</code> for the first 20 students."),"Changes at every F9","Adding up several draws gives a bell shape. A single RANDBETWEEN(4,12) would give a flat distribution.",9],
['Moving Time Adv',"The same for 4,000 students, then 100 sessions: how many start with at least 3 latecomers?",['=COUNTIF(OFFSET(D$6:D$25,20*(I23-1),0),">10")','=COUNTIF(OFFSET(D$6:D$45,40*(I23-1),0),">10")','=COUNTIF(J23:J122,">=3")'],"About 12 sessions out of 100 with 20 students, 45 with 40","<i>Complement</i>: exact values by calculation. A student is late with a probability of 5/81.",9],
['GettingToWork',"8 activities of random duration, 1,000 simulations: when should you leave to arrive on time?",S("E2: <code>=RANDBETWEEN(C2,D2)</code>, to copy down. E11: <code>=SUM(E2:E9)</code>.","H2: <code>=E11</code>. Select G2:H1002, Data Table, Column input cell: an empty cell.","<code>AVERAGE</code>, <code>STDEV.S</code>, then mean + 1.96 × standard deviation."),"About 42.5 + 1.96 × 5 ≈ 52 minutes","<i>Nuance</i>: 1.96 leaves 2.5% on each side, so 52 minutes give a 97.5% chance of being on time. For 95% on one side only, it would be 1.645, i.e. 51 minutes.",9]]},
{id:'s2',t:"S2 review",f:'IntegratedTrainingExerciseS2_InitialExcel.xlsx',i:"One exercise on the whole semester. In the Word instructions, hints are written in white in the right-hand column.",q:[
"Sheet1: product codes",
['G',"Join A to F to get 2018-BE_A.4.a-Blue.",'=CONCATENATE(A3,"-",B3,"_",C3,".",D3,".",E3,"-",F3)','2018-BE_A.4.a-Blue','',7],
['I',"Cut the code at 10 characters, the 10th being “!”.",'=REPLACE(H3,10,20,"!")','2018-BE_A!',"From the 10th character, replace 20 characters (so everything to the end) with “!”.",7],
['J',"Replace every dot with %.",'=SUBSTITUTE(H3,".","%")','2018-BE_A%4%a-Blue','',7],
['K',"The year.",'=LEFT(H3,4)','2018',"It is text: use VALUE if you want a number.",7],
['L',"The country code.",['=LEFT(RIGHT(H3,LEN(H3)-5),FIND("_",RIGHT(H3,LEN(H3)-5))-1)','=MID(H3,6,FIND("_",H3)-6)'],'BE',"The first is the one in the official solution, the second does the same with MID.",7],
['M',"The full product group.",['=LEFT(RIGHT(H3,LEN(H3)-FIND("_",H3)),FIND("-",RIGHT(H3,LEN(H3)-FIND("_",H3)))-1)','=MID(H3,FIND("_",H3)+1,FIND("-",H3,6)-FIND("_",H3)-1)'],'A.4.a',"Same remark. The 6 skips the first hyphen.",7],
['N',"All in capitals.",'=UPPER(H3)','2018-BE_A.4.A-BLUE','',7],
['O42',"Total revenue.",'=SUMPRODUCT(O3:O40,P3:P40)',"8,898",'',3],
["O43 to O45","Average quantity for BE, for BE in 2019, then number of FR rows.",['=AVERAGEIF(L3:L40,"BE",P3:P40)','=AVERAGEIFS(P3:P40,L3:L40,"BE",K3:K40,2019)','=COUNTIF(L3:L40,"FR")'],"4, 3.75 and 15","AVERAGEIFS starts with the range to average, AVERAGEIF puts it at the end.",3],
"Sheet2: temperatures",
['B1, B2',"Drop-down lists of the years and the countries.",S('Data Validation ▸ List, source <code>=$C$9:$Q$9</code>.',"Then <code>=$B$10:$B$24</code>."),'','',7],
['D2, E2, B3',"Position of the year, position of the country, then the temperature.",['=MATCH(B1,C9:Q9,0)','=MATCH(B2,B10:B24,0)','=INDEX(C10:Q24,E2,D2)'],"France in 2023: 1, 2 and 16 °C","INDEX: the row first, then the column.",7],
['B4',"The same in Fahrenheit.",'=CONVERT(B3,"C","F")','60.8','',9],
['B5, B6',"France for the chosen year, then 2022 for the chosen country.",['=HLOOKUP(B1,C9:Q11,3,FALSE)','=XLOOKUP(B1,C9:Q9,C11:Q11)','=VLOOKUP(B2,B10:D24,3,FALSE)','=XLOOKUP(B2,B10:B24,D10:D24)'],"16 and 10","In HLOOKUP, the row of years counts as 1: France is row 3.",7],
['F2, G2',"3rd highest value of 2020, 4th lowest of 2019.",['=LARGE(F10:F24,3)','=SMALL(G10:G24,4)'],"23 and 12",'',4],
['H2, I2',"Rank of 13 in 2018 (hottest = 1), rank of 17 in 2017 (coldest = 1).",['=RANK.EQ(13,H10:H24)','=RANK.EQ(17,I10:I24,1)'],"9 and 7",'',8],
['J2',"Mean of 2016, despite the error in J14.",'=AGGREGATE(1,6,J10:J24)','≈ 16.07',"<b>Mistake in the official solution</b>: it takes J10:K24, so 2015 as well, and finds 15.55.",8],
["S to Y","Rows 10 to 13: mean, standard deviation, standard error, margin, bounds, then the chart.",['=AVERAGE(C10:Q10)','=STDEV.S(C10:Q10)','=T10/SQRT(15)','=1.96*U10','=S10+V10','=S10-V10'],"Bulgaria: 8.13 ± 0.81 · France: 15.13 ± 1.72 · Germany: 7.73 ± 0.95 · Iran: 20.60 ± 1.31","In Error Bars ▸ Custom, enter the margin (V), not the bounds.",8],
['Protection',"Lock everything except the yellow cells.",S("Yellow cells: Format Cells ▸ Protection ▸ untick <b>Locked</b>.",'Review ▸ <b>Protect Sheet</b>.'),'','',6],
"Sheet3: colours and dates",
['C3',"The list of the six colours.",'=UNIQUE(A3:A320)','Blue, Red, White, Black, Pink, Purple','',8],
['E',"Keep each colour once, without a formula.",S("Select E3:E320, Data ▸ Remove Duplicates."),'','',7],
['J',"Find and correct the typo.",S("Select J3:J320, Data Validation ▸ List, source <code>=$C$3:$C$8</code>.",'Data Validation ▾ ▸ <b>Circle Invalid Data</b>.',"Correct the circled cell."),"J87: “Whyte” becomes “White”",'',7],
['N4',"Sales per colour, to copy down to N9.",'=SUMIF(J$3:J$320,M4,K$3:K$320)','799, 474, 677, 343, 64, 59',"White gives 667 until the typo is corrected.",3],
["N12 to N16","Day, month, year, hour, minutes of I3.",['=DAY(I3)','=MONTH(I3)','=YEAR(I3)','=HOUR(I3)','=MINUTE(I3)'],'29, 12, 2017, 19, 15','',9],
["N17 to N19","End of the month, end of the month three months later, same day two months later.",['=EOMONTH(I3,0)','=EOMONTH(I3,3)','=EDATE(I3,2)'],'31/12/2017, 31/03/2018, 28/02/2018',"There is no 29 February 2018: EDATE stops at the 28th.",9],
["N20 to N22","Working days between I3 and I4, without then with public holidays; end of a project of 30 working days.",['=NETWORKDAYS(I3,I4)','=NETWORKDAYS(I3,I4,M28:M68)','=WORKDAY(I3,30)'],"1,251, 1,225 and 09/02/2018",'',9],
['N23, N24',"End of a 30-day subscription that starts the next day, then tomorrow’s date.",['=I3+30','=TODAY()+1'],'28/01/2018','',9],
'Sheet4',
['E',"Split “1,Russia,Moskva,8297000” into four columns.",S("Select column E, Data ▸ Text to Columns.","Delimited ▸ <b>Comma</b> only, Finish."),'',"Do not tick Space: “St Petersburg” would be cut in two.",6]]}];

/* ================= Anciens examens ================= */
const AN=[
{id:'m26',t:"May 2026",k:"May 2026",f:'InitialFileExamAdvancedExcelmay26 MadePublic.xlsx',i:"Tennis match results: winner, hand, height, age, score, duration.",q:[
'Sheet1',
['Q1',"B3: name of the winner (E) of the match whose number (A) is in C3.",'=XLOOKUP(C3,A17:A70,E17:E70)','Alejandro Davidovich Fokina (match 37)',"Also possible: <code>=INDEX(E17:E70,MATCH(C3,A17:A70,0))</code>.",[1,7]],
['Q2',"B4: height of the 3rd tallest winner (G), with the rank in C4.",'=LARGE(G17:G70,C4)','198','',4],
['Q3',"B5: drop-down list with both tournaments, set to Brisbane.",S("Data ▸ Data Validation ▸ Allow: <b>List</b>.","Source: <code>Brisbane,United Cup</code> (with a semicolon if your Excel separates arguments with “;”).","Choose Brisbane."),'','',7],
['Q4',"B6: average age (I) of left-handed winners (F = L), rounded <b>up</b> to the half-year.",'=CEILING(AVERAGEIF(F17:F70,"L",I17:I70),0.5)',"33 (mean: 32.86)","MROUND would round to the nearest: 28.14 would give 28 instead of 28.5.",[3,8]],
['Q5',"D: the serial number 45292 must be displayed as a date.",S("Select D17:D70.","Home ▸ number format ▸ <b>Short Date</b>."),'01/01/2024',"The value does not change, only the way it is displayed.",9],
['Q6',"B7: days from Monday to Friday between D17 and the day the file is opened, both included.",'=NETWORKDAYS(D17,TODAY())',"780 on 27 December 2026","<b>TODAY()</b>, not a typed date: the result must change every day.",9],
['Q7',"B8: position of duration C8 in P17:P70, from longest to shortest.",'=RANK.EQ(C8,P17:P70)','4',"Without a third argument: descending order.",8],
['Q8',"B9: write exactly “The loser had 6 points”, where 6 is the number in parentheses in the score C9.",'="The loser had "&MID(C9,FIND("(",C9)+1,FIND(")",C9)-FIND("(",C9)-1)&" points"','The loser had 6 points',"The number can have two digits: calculate its length between the parentheses. Keep the spaces inside the quotation marks.",7],
['Q9',"A, B, C: green background on the rows of left-handed winners.",S("Select <b>A17:C70</b>.","Conditional Formatting ▸ New Rule ▸ Use a formula: <code>=$F17=\"L\"</code>.","Format ▸ Fill ▸ green."),"Rows 28, 39, 41, 61 and 62","<b>$F</b>: all three columns look at column F. 17: the first selected row.",7],
"Sheet2 to Sheet5",
['Q10',"Sheet2, A13:K28: the table A1:P11 with rows and columns swapped.",'=TRANSPOSE(A1:P11)',"16 rows × 11 columns","A single formula in A13. Paste Special ▸ Transpose would not keep the link.",8],
['Q11',"Sheet3, C2: each nationality only once.",'=UNIQUE(A2:A55)',"20 nationalities, from BUL to CRO","Without TRUE at the end: TRUE would keep only those that appear just once.",8],
['Q12',"Sheet4: chart of the average height in two tournaments, with 95% intervals. Data = sample.",GR('STDEV.S',"<b>sample</b>"),"186.79 ± 1.40 and 191.59 ± 2.26 (39 matches each)","The axis of the model starts at 180: Format Axis ▸ Minimum. The intervals (185.4 to 188.2 and 189.3 to 193.9) do not overlap: the difference is significant.",8],
['Q13',"Sheet5, G2:H11: total aces and double faults per day, with 5 matches per day.",'=SUM(OFFSET(B$2:B$6,5*($F2-1),0))',"Day 1: 48 and 72 · day 2: 46 and 53","A single formula for both columns: B becomes C when copied to the right, and $F stays locked.",9]]},
{id:'m24',t:"May 2024",k:"May 2024 (retake)",f:'Advanced Excel Retake InitialFile May2024 AVAILABLE ONLINE.xlsx',i:"Carbon footprint of websites and their hosts.",q:[
'Dataset',
['T1',"Q2: row of the identifier P2 in A1:A200.",'=MATCH(P2,A1:A200,0)','45',"The range starts at A1: the header counts as row 1.",7],
['T2',"Q3: address (B) found in row P3.",'=INDEX(B1:B200,P3)','generic.wg.spotify.com','',7],
['T3',"R4: number of “Certified Gold Partner” sites hosted by “Google Inc.” (P4 and Q4).",'=COUNTIFS(C1:C200,P4,E1:E200,Q4)','3','',3],
["T4 to T6","I, J, K: year, month, day of 2023_08_11, as text.",['=LEFT(H2,4)','=MID(H2,6,2)','=RIGHT(H2,2)'],'2023, 08, 11','',7],
['T7',"L: the real date, in DD/MM/YYYY format.",'=DATE(I2,J2,K2)','11/08/2023',"Format Cells ▸ Custom: <code>dd/mm/yyyy</code>.",9],
['T8',"M: the number stored as text in G.",'=VALUE(G2)','595','',7],
['T9',"Q5: 6th largest footprint (D), with the rank in P5.",'=LARGE(D2:D200,P5)','1.95','',4],
['T10',"Q6: the whole part of P6 (84.786).",'=ROUNDDOWN(P6,0)','84',"<code>=INT(P6)</code> works here too. ROUND would give 85.",8],
"Dynamic arrays",
['T11',"HostedByWebsiteOnce, A2: hosts (F) that appear <b>exactly once</b>.",'=UNIQUE(Dataset!F2:F200,FALSE,TRUE)',"22 addresses","The third argument, TRUE, makes all the difference.",8],
['T12',"SelectedPartners, A4: rows whose status is A1 <b>or</b> B1.",'=FILTER(Dataset!A2:G200,(Dataset!C2:C200=A1)+(Dataset!C2:C200=B1))',"34 rows (8 Silver and 26 Gold)","<b>+</b> means OR, and each condition has its own parentheses.",8],
"Measurements and Calculations",
['T13',"F and G: daytime consumption (12 rows), then night-time (next 12 rows), for 30 days.",['=SUM(OFFSET(C$2:C$13,24*(E2-1),0))','=SUM(OFFSET(C$14:C$25,24*(E2-1),0))'],"Day 1: 1,599 and 1,135","Blocks of 12 rows, but a step of <b>24</b>: a full day.",9],
['T14',"Chart of the mean of C2:C721 with its 95% interval. Data = entire population.",S("<code>=AVERAGE(C2:C721)</code>, then <code>=STDEV.P(C2:C721)</code> because it is the <b>population</b>.","Standard error: standard deviation ÷ <code>SQRT(COUNT(C2:C721))</code>. Margin: 1.96 × standard error.","Bar chart with the mean alone, then Error Bars ▸ Custom with the margin.","Axis of the model: from 0 to 120, in steps of 5."),'109.29 ± 1.54','',8],
['T15',"G3:U17: total price depending on the quantities of product 1 (F) and product 2 (row 2).",S("F2, in the corner: <code>=D22</code>.","Select F2:U17, Data ▸ What-If Analysis ▸ Data Table.","Row input cell: <code>C20</code> (product 2). Column input cell: <code>B20</code> (product 1)."),"1 and 1: 351 · 2 and 3: 1,000","Check with the cell that matches the original form: 2 and 3 must give 1,000.",9]]},
{id:'a24',t:"April 2024",k:"April 2024",f:'AdvanceExcel Exam InitialFile April2024 AVAILABLE ONLINE.xlsx',i:"Three ratings per country, per year and per product. 10 countries, always in the same order.",q:[
'TestData',
['Q1',"D11:D810: a country_year_product code.",'=A11&"_"&B11&"_"&C11','FR_2015_D001',"With TEXTJOIN: <code>=TEXTJOIN(\"_\",FALSE,A11:C11)</code>.",7],
['Q2',"H11:H810: average of the three ratings, despite errors.",'=AGGREGATE(1,6,E11:G11)',"3.67, then 3 in H12","AVERAGE would display #DIV/0! as soon as one rating is an error.",8],
['Q3',"I11:I810: the country code in capitals.",'=UPPER(A11)',"FR, then BE",'',7],
['Q4',"E11:E810: red background if the rating is 3 or less.",S("Select E11:E810.","Conditional Formatting ▸ Highlight Cells Rules ▸ More Rules ▸ <b>less than or equal to</b> 3, red background."),"487 cells","“Less Than 3” would miss the 3s.",7],
['Q5',"D4: the year of the code C4 (Be_2016_F02).",'=MID(C4,FIND("_",C4)+1,4)','2016',"The country code has 1, 2 or 3 letters: look for the first “_” instead of counting.",7],
['Q6',"D5: row of the code C5 in D11:D810.",'=MATCH(C5,D11:D810,0)','2',"Q1 must be done first: MATCH searches in its codes.",7],
['Q7',"D6: the date 6 months after C6 (31/03/2024).",'=EDATE(C6,6)','30/09/2024',"September has no 31st: EDATE takes care of it. C6 + 180 would be wrong.",9],
['Q8',"C7: drop-down list of the 10 countries, set to UK.",S('Data Validation ▸ List, source <code>=$A$11:$A$20</code>.',"Choose UK."),'','',7],
['Q9',"E8: a random date between C8 and D8.",'=RANDBETWEEN(C8,D8)',"Between 11/01/2024 and 31/03/2024","A date is a number. Set the cell to Date format.",9],
['Q10',"L and M: average of Rating_1 for the first 5 countries, then the last 5, of each group of 10 rows.",['=AVERAGE(OFFSET(E$11:E$15,10*(N11-1),0))','=AVERAGE(OFFSET(E$16:E$20,10*(N11-1),0))'],"L11: 3.6, L12: 2.2 · M11: 3.2, M12: 3.4","Column N already gives the group number. Without it: <code>ROW()-11</code>.",9],
"Other sheets",
['Q11',"SelectedData, A4: rows of country A1 <b>and</b> product C1.",'=FILTER(TestData!A11:G810,(TestData!A11:A810=A1)*(TestData!C11:C810=C1))',"10 rows, from 2015 to 2024","<b>*</b> means AND.",8],
['Q12',"MakeManyColumns: split “France*20423*D001” in column B into three columns, without touching A.",S("Select B2:B302, Data ▸ Text to Columns ▸ Delimited.","<b>Other</b>: type <code>*</code>.","Destination: <code>$B$2</code>."),'France | 20423 | D001','',6],
['Q13',"Picture1: cheaters per course in 2022 and 2024, with 95% intervals. Data = entire population.",GR('STDEV.P','<b>population</b>'),"42.83 ± 4.66 and 146.25 ± 25.87","Copy the title and legend of the model, with blue and orange bars.",8],
['Q14',"Final, H4:N18: price of tiling depending on tile size (G) and surface (row 3).",S("G3, in the corner: <code>=C7</code>.","Select G3:N18, Data Table.","Row input cell: <code>C5</code> (surface). Column input cell: <code>C3</code> (size)."),"0.5 and 200: 9,600 · 1 and 300: 20,400",'',9]]},
{id:'j23',t:"June 2023",k:"June 2023 (retake)",f:'Retake1803june23InitialExcelFile_PUBLIC.xlsx',i:"999 sales, one per day. Some cells contain errors: do not change them.",q:[
'Sheet1',
['Q1',"D5: number of sales with the rating C5.",'=COUNTIF(K2:K1000,C5)','205','',3],
['Q2',"D6: rating of the sale whose identifier is in C6.",'=XLOOKUP(C6,H2:H1000,K2:K1000)','1','',1],
['Q3',"D7: country (G) in row C7, header included.",'=INDEX(G1:G1000,C7)','CY','',7],
['Q4',"D8: security code of 9-AB_11_63%148.",'=MID(C8,FIND("-",C8)+1,FIND("_",C8)-FIND("-",C8)-1)','AB',"The code does not always have two letters: calculate its length between “-” and “_”.",7],
['Q5',"D9: 18th smallest sale, despite errors in J.",'=AGGREGATE(15,6,J2:J1000,C9)','21',"15 = SMALL, 6 = ignore errors, then the rank. SMALL alone would return an error.",8],
['Q6, Q7',"D10: the month of C10. D11: the last day of the month of C11.",['=MONTH(C10)','=EOMONTH(C11,0)'],"2 and 31/01/2019","Set D11 to Date format.",9],
['Q8',"D15:D114: average rating for each 7-day week.",'=AVERAGE(OFFSET(K$2:K$8,7*(C15-1),0))',"3, then 1.86",'',9],
"Other sheets",
['Q9',"Question9, A4: prices in Sheet2 that appear <b>exactly once</b>.",'=UNIQUE(Sheet2!C2:C500,FALSE,TRUE)',"12 prices: 26, 29, 1, 32, 34, 35, 37, 41, 44, 48, 49, 51",'',8],
['Q10',"Question10: split “1985_Chicago_Joan Samuelson_2_21_21” into columns.",S("Select A1:A54, Data ▸ Text to Columns ▸ Delimited.","<b>Other</b>: <code>_</code>. Do not tick Space."),"6 columns",'',6],
['Q11',"Sheet3, B2:C503: yellow background below 80.",S("Highlight Cells Rules ▸ Less Than ▸ 80, Custom Format ▸ yellow Fill."),"187 cells",'',7],
['Q12',"A2:A503: find and correct the wrong country code (valid codes in E2:E28).",S('Data Validation ▸ List, source <code>=$E$2:$E$28</code>.',"<b>Circle Invalid Data</b>, correct the circled cell.","Leave the validation in place."),"A200: “Fl” (lower-case L) becomes “FI”",'',7],
['Q13',"Sheet4: average emissions of two countries, with 95% intervals. Data = sample.",GR('STDEV.S',"<b>sample</b>"),"9,509.55 ± 239.23 and 8,042.97 ± 57.10","The intervals are far apart: the emissions of country A are significantly higher.",8],
['Q14',"FinalQuestions, F3: a random decimal number between 0 and 1.",'=RAND()','','',9],
['Q15',"J3:J52: profit for 1 to 50 salespeople.",S("J2: <code>=F20</code>.","Select I2:J52, Data Table.","Column input cell: <code>F9</code>."),"−25, 150, 325… then 8,550 for 50 salespeople",'',9]]},
{id:'m23',t:"May 2023",k:"May 2023",f:'FinalExamInitialFile_PostedPublicly.xlsx',i:"Same sales file as June 2023, with different questions.",q:[
'Sheet1',
['Q1',"D5: average sale of country C5.",'=AVERAGEIF(G2:G1000,C5,J2:J1000)','≈ 58.89','',3],
['Q2',"D6: sale whose identifier is in C6.",'=XLOOKUP(C6,H2:H1000,J2:J1000)','32','',1],
['Q3',"D7: row of the date C7 in F1:F1000, header included.",'=MATCH(C7,F1:F1000,0)','23','',7],
['Q4',"D8: the width (63) in 9-AB_11_63%148.",['=RIGHT(C8,LEN(C8)-FIND("_",C8))','=RIGHT(M5,LEN(M5)-FIND("_",M5))','=LEFT(N5,FIND("%",N5)-1)'],'63',"In three steps: M5 removes everything up to the first “_”, N5 up to the second, and D8 stops before “%”.",7],
['Q5',"D9: 7th largest sale.",'=LARGE(J2:J1000,C9)','100','',4],
['Q6',"D10: last day of the month, 3 months after C10 (22/02/2019).",'=EOMONTH(C10,3)','31/05/2019','',9],
['Q7',"C11: average rating, despite errors in K.",'=AGGREGATE(1,6,K2:K1000)','≈ 3.02','',8],
['Q8',"D15:D114: sales for each 7-day week.",'=SUM(OFFSET(J$2:J$8,7*(C15-1),0))',"396, then 501",'',9],
"Other sheets",
['Q9',"Question9, A6: rows of Sheet2 whose country is B3 (MT).",'=FILTER(Sheet2!A2:D500,Sheet2!B2:B500=B3)',"18 rows","The dates are displayed as numbers: set column A to Date format.",8],
['Q10',"Question10: split “1985,Chicago,Joan Samuelson,2,21,21” into columns.",S("Select A1:A54, Data ▸ Text to Columns ▸ Delimited.","<b>Comma</b>. Do not tick Space."),"6 columns",'',6],
['Q11',"Sheet3, B2:C28: green background above 90.",S("Highlight Cells Rules ▸ Greater Than ▸ 90, Custom Format ▸ green Fill."),"29 cells",'',7],
['Q12',"A2:A28: find and correct the wrong country code.",S("Data Validation ▸ List, source <code>=$E$2:$E$28</code>, then <b>Circle Invalid Data</b>."),"A18: “R0” (zero) becomes “RO”",'',7],
['Q13',"Average rating of two commercials, with 95% intervals. Data = entire population.",GR('STDEV.P','<b>population</b>'),"84.48 ± 5.08 and 93.48 ± 1.42","Title of the model: Comparing two commercials.",8],
['Q14',"FinalQuestions, F3: a random number between 20 and 50.",'=RANDBETWEEN(20,50)','','',9],
['Q15',"J5:J24: profit for 1 to 20 salespeople.",S("J4: <code>=F18</code>.","Select I4:J24, Data Table.","Column input cell: <code>F7</code>."),"−700 for 1 salesperson, 166.67 for 5, 3,190.48 for 20","Positive profit from 5 salespeople upwards.",9]]}];

/* ---------- Ce qui revient ---------- */
const MX=[["Lookup: XLOOKUP, INDEX, MATCH",'Q2, Q3','Q2, Q3','Q6','T1, T2','Q1'],["Extract a piece of text",'Q4','Q4','Q5',"T4 to T6",'Q8'],['Dates','Q6','Q6, Q7','Q7','T7','Q5, Q6'],["OFFSET, one block per row",'Q8','Q8','Q10','T13','Q13'],['FILTER, UNIQUE, TRANSPOSE','Q9','Q9','Q11','T11, T12','Q10, Q11'],["Chart with a 95% interval",'Q13','Q13','Q13','T14','Q12'],
['LARGE, SMALL, RANK','Q5','Q5','','T9','Q2, Q7'],['COUNTIF(S), AVERAGEIF','Q1','Q1','','T3','Q4'],["Conditional formatting",'Q11','Q11','Q4','','Q9'],['Data Validation','Q12','Q12','Q8','','Q3'],['Data Table','Q15','Q15','Q14','T15',''],
["Ignore errors: AGGREGATE",'Q7','Q5','Q2','',''],['Text to Columns','Q10','Q10','Q12','',''],["Random: RAND, RANDBETWEEN",'Q14','Q14','Q9','',''],["Join, capitals, convert",'','','Q1, Q3','T8','Q8'],["Round",'','','','T10','Q4']];
const TOP=()=>"<p class=\"xe-in\">The first six rows are in all <b>five</b> papers: start with them.</p><div class=\"tbl scroll\"><table class=\"xe-m\"><thead><tr><th>Skill</th><th>May 23</th><th>June 23</th><th>April 24</th><th>May 24</th><th>May 26</th></tr></thead><tbody>"+MX.map(r=>'<tr><td>'+r[0]+'</td>'+r.slice(1).map(x=>'<td>'+(x||'·')+'</td>').join('')+'</tr>').join('')+"</tbody></table></div><p class=\"xe-in\">Macros, Scenario Manager, sheet protection and CONVERT are in none of these papers. They are still part of the course.</p>"+
"<h2>Four methods to be able to redo</h2>"+
box('retenir',"OFFSET: one total per block",fx('=SUM(OFFSET(B$2:B$6,5*($F2-1),0))')+"<ol><li>Write the range of the <b>first</b> block, with the rows locked by $.</li><li>Find the <b>step</b>: how many rows between the starts of two blocks.</li><li>Shift by step × (number − 1). The first block is shifted by 0.</li></ol>")+
box('retenir',"Extract between two symbols",fx('=MID(C9,FIND("(",C9)+1,FIND(")",C9)-FIND("(",C9)-1)')+"<p>Start: position of the first symbol + 1. Length: position of the second − position of the first − 1. Never count by hand: the length changes from one row to the next.</p>")+
box('retenir',"Chart with a 95% confidence interval",'<ol>'+GR("STDEV.S or STDEV.P","see below").s.map(x=>'<li>'+x+'</li>').join('')+"</ol><p>If the question says “<b>sample</b>”: STDEV.S. If it says “<b>entire population</b>”: STDEV.P. The papers use 1.96 × standard error; CONFIDENCE.T gives a slightly larger margin.</p>")+
box('retenir','Data Table',"<ol><li>Repeat the result formula: in the <b>corner</b> with two variables, or one row above and one column to the right of the values with only one.</li><li>Select the whole block, formula included.</li><li>Values written in a <b>row</b>: Row input cell. In a <b>column</b>: Column input cell. Enter the model cell that these values replace.</li></ol>")+
box('piege',"Traps in these papers","<ul><li><b>MATCH</b> counts from the start of the range: F1:F1000 and F2:F1000 do not give the same number.</li><li><b>UNIQUE(…,FALSE,TRUE)</b> keeps the values present only once; <b>UNIQUE(…)</b> keeps each value once.</li><li>Rounding “up”: CEILING or ROUNDUP, not MROUND.</li><li>Use the requested <b>cell</b> (C4, P5…) in the formula, never a value typed by hand: the result must change when the cell changes.</li></ul>");

/* ---------- Affichage ---------- */
const NQ=s=>s.q.filter(Array.isArray).length;
const card=(s,q,j,open)=>'<div class="xq2" data-q="'+s.id+'-'+j+'"><div class="t"><span class="k">'+q[0]+'</span><div>'+q[1].replace(/ < /g,' &lt; ')+"</div><label class=\"xe-ok\"><input type=\"checkbox\"> Got it</label></div>"+(open?'<div class="a">'+ans(q)+'</div>':"<details><summary>Answer</summary><div class=\"a\">"+ans(q)+'</div></details>')+'</div>';
const body=(s,open)=>'<p class="xe-in">'+s.i+"</p><p class=\"xe-in xe-f\"><b>To open:</b> "+s.f+" (on MyCourses).</p>"+s.q.map((q,j)=>Array.isArray(q)?card(s,q,j,open):'<h3>'+q+'</h3>').join('');
const render=s=>(p,{store})=>{
  p.innerHTML="<div class=\"xe\"><div class=\"xe-bar\"><span class=\"n\" aria-live=\"polite\"></span><button type=\"button\" class=\"btn\" data-all>Show all answers</button><button type=\"button\" class=\"btn dlb\" data-dl=\"cours\">Download as PDF</button></div>"+body(s)+'</div>';
  const n=p.querySelector('.n'),D=[...p.querySelectorAll('.xq2 details')],b=p.querySelector('[data-all]'),mine=k=>k.startsWith(s.id+'-');
  const up=()=>{const ok=store.get('ok',[]);n.textContent=ok.filter(mine).length+' / '+NQ(s)+" correct";p.querySelectorAll('.xq2').forEach(c=>{const on=ok.includes(c.dataset.q);c.classList.toggle('ok',on);c.querySelector('input').checked=on})};
  const lab=()=>{b.textContent=D.every(d=>d.open)?"Hide all answers":"Show all answers"};
  b.onclick=()=>{const o=!D.every(d=>d.open);D.forEach(d=>{d.open=o});lab()};D.forEach(d=>d.addEventListener('toggle',lab));
  p.addEventListener('change',v=>{const c=v.target.closest('.xq2');if(!c)return;const k=c.dataset.q,ok=store.get('ok',[]).filter(x=>x!==k);if(v.target.checked)ok.push(k);store.set('ok',ok);up()});up()};
/* « sections » n'est pas affiché ici : il sert au PDF et à SAiM. */
const F=(id,L,top)=>()=>({id,flashcards:[],qcm:[],qcmSeries:[],noDrill:true,diagrams:'',only:(top?['top']:[]).concat(L.map(s=>s.id)),
  sections:(top?[{id:'top',title:"What comes up",html:TOP()}]:[]).concat(L.map(s=>({id:s.id,title:s.k?"Exam: "+s.k:s.t,html:body(s,1)}))),
  extraTabs:(top?[{id:'top',label:"What comes up",render(p){p.innerHTML='<div class="xe">'+TOP()+'</div>'}}]:[]).concat(L.map(s=>({id:s.id,label:s.t,count:NQ(s),render:render(s)})))});
CH['excelii-ex']=F('xlex',EX);CH['excelii-exam']=F('xlan',AN,1);
XLE.ex={EX,AN,NQ};
})();

/* ===== Videos ===== */
(function () {
  "use strict";
  if (!window.XLV) return;
  const B = s => `<b>${s}</b>`;
  /* Pronunciation for an English voice */
  const PH = [
    [/=(?=[A-Z])/g, "equals "], [/\$([A-Z]+)\$(\d+)/g, "dollar $1 dollar $2"], [/\b([A-Z]+)\$(\d+)/g, "$1 dollar $2"], [/\$([A-Z]+)(\d+)/g, "dollar $1 $2"],
    [/\b([A-Z]{1,2}\d+):([A-Z]{1,2}\d+)\b/g, "$1 to $2"], [/\b([A-Z]):([A-Z])\b/g, "$1 to $2"], [/\b([A-Z]\d+)\*([A-Z]\d+)/g, "$1 times $2"], [/>(?=\$?[A-Z\d])/g, " greater than "],
    [/\.(INC|EXC|EQ|AVG|S|P)\b/g, " dot $1"], [/\bINC\b/g, "ink"], [/\bEXC\b/g, "exc"], [/\.(csv|txt|xlsx|xlsm)\b/g, " dot $1"], [/\bcsv\b/g, "C S V"], [/\bxlsx\b/g, "X L S X"], [/\bxlsm\b/g, "X L S M"],
    [/([VHX])LOOKUP/g, "$1 lookup"], [/IFERROR/g, "if error"], [/IS(NONTEXT|TEXT|NUMBER|BLANK|ERROR)/g, (m, a) => "is " + a.toLowerCase().replace("nontext", "non text")], [/\bISERR\b/g, "is err"],
    [/(COUNT|SUM|AVERAGE)IFS\b/g, "$1 ifs"], [/(COUNT|SUM|AVERAGE)IF\b/g, "$1 if"], [/SUMPRODUCT/g, "sum product"], [/TEXTJOIN/g, "text join"], [/SORTBY/g, "sort by"], [/MROUND/g, "M round"], [/ROUND(UP|DOWN)/g, "round $1"],
    [/NETWORKDAYS/g, "net work days"], [/EDATE/g, "E date"], [/EOMONTH/g, "E O month"], [/RANDBETWEEN/g, "rand between"], [/RANDARRAY/g, "rand array"], [/STDEV/g, "standard deviation"], [/\bVAR\b/g, "var"], [/CORREL/g, "correl"], [/\bREPT\b/g, "rept"],
    [/#N\/A/g, "hash N A"], [/#(VALUE|NUM|SPILL|CALC)!/g, "hash $1"], [/\(\)/g, ""], [/ × /g, " times "], [/ − /g, " minus "], [/−/g, "minus "], [/ \+ /g, " plus "], [/\+(?=\d)/g, "plus "], [/\+/g, " "], [/ ▸ /g, ", "], [/ = /g, " equals "], [/…/g, "."], [/[“”"]/g, ""]
  ];
  const RIB = {
    Data: ["Get Data", "From Text/CSV", "|", "Sort", "Filter", "|", "Text to Columns", "Remove Duplicates", "Data Validation", "|", "What-If Analysis", "Solver"],
    Review: ["Spelling", "|", "New Comment", "|", "Protect Sheet", "Protect Workbook"],
    View: ["Normal", "Page Break Preview", "|", "Freeze Panes", "Split", "|", "Zoom", "|", "Macros"]
  };
  const add = v => { window.XLV.VIDEOS["en-" + v.id] = Object.assign({ PH, en: true, file: "Book1", rib: RIB, d: "Press Play: " + (/^[A-Z][a-z]+ [a-z]/.test(v.sub) ? v.sub.charAt(0).toLowerCase() + v.sub.slice(1) : v.sub) + "." }, v, { id: "en-" + v.id }); };
  const go = (tab, b) => [["cur", `.xv-tabs [data-t="${tab}"]`], ["click"], ["tab", tab], ["press", `.xv-b[data-b="${b}"]`]];
  const DATA = [["North", "Pens", "120"], ["South", "Notebooks", "340"], ["North", "Notebooks", "200"], ["East", "Pens", "90"], ["South", "Pens", "150"], ["North", "Binders", "410"], ["East", "Notebooks", "260"], ["South", "Binders", "180"]];
  const VENTES = (cells, cols) => ({ cols: Object.assign({ A: 58, B: 76, C: 62, D: 20 }, cols || {}), hdr: 1, rows: [["Region", "Product", "Amount"]].concat(DATA), cells: cells || {} });
  const PROD = (cells, cols) => ({ cols: Object.assign({ A: 54, B: 76, C: 56, D: 56, E: 20 }, cols || {}), hdr: 1, rows: [["Code", "Product", "Price", "Stock"], ["P01", "Pen", "1.50", "120"], ["P02", "Notebook", "3.20", "80"], ["P03", "Binder", "4.90", "35"], ["P04", "Eraser", "0.80", "200"], ["P05", "Ruler", "2.10", "60"]], cells: cells || {} });
  const abc = (r, l) => l.map(c => c + r);

  /* ===== Block 6 ===== */
  add({ id: "s2-ttc", t: "Text to Columns", sub: "Split a text column into several columns",
    sheet: { cols: { A: 150, B: 80, C: 80, D: 80 }, rows: [["00421;Lille;120"], ["00387;Paris;95"], ["01204;Lyon;140"]] },
    steps: [
      { s: "The text file loaded badly: everything stayed in column A, separated by semicolons.", a: [["sel", "A1:A3"], ["wait", 500]] },
      { s: `Select the column, then the Data tab, ${B("Text to Columns")}.`, a: go("Data", "Text to Columns") },
      { s: `${B("Delimited")}: a character separates the data. Fixed width would cut at fixed positions.`, a: [["dlg", { t: "Text to Columns - Step 1", w: 320, x: 340, b: ["Next >", "Cancel"], f: [{ t: "radio", l: "Type:", o: ["Delimited", "Fixed width"], s: 1 }] }], ["radio", 0, 0], ["btn", "Next >"]] },
      { s: `Tick the right separator: ${B("Semicolon")}.`, a: [["dlg", { t: "Text to Columns - Step 2", w: 300, x: 360, b: ["Next >", "Cancel"], f: [{ t: "chk", l: "Tab" }, { t: "chk", l: "Semicolon" }, { t: "chk", l: "Comma" }, { t: "chk", l: "Space" }] }], ["chk", 1, true], ["btn", "Next >"]] },
      { s: `For codes, choose the ${B("Text")} format. Otherwise Excel removes the leading zeros: 00421 becomes 421.`, a: [["dlg", { t: "Text to Columns - Step 3", w: 320, x: 340, b: ["Finish", "Cancel"], f: [{ t: "radio", l: "Format:", o: ["General", "Text", "Date"], s: 0 }, { l: "Destination:", v: "$B$1", lw: 80 }] }], ["radio", 0, 1], ["btn", "Finish"], ["dlg", null]] },
      { s: "Each piece of data now has its own column. Careful: the result overwrites whatever is on the right.", a: [["cells", { B1: "00421\u200b", C1: "Lille", D1: "120", B2: "00387\u200b", C2: "Paris", D2: "95", B3: "01204\u200b", C3: "Lyon", D3: "140" }, 90], ["sel", "B1:D3"]] }
    ] });
  add({ id: "s2-protect", t: "Protect a sheet", sub: "Unlock the input cells, then Protect Sheet",
    sheet: { cols: { A: 100, B: 80 }, rows: [["<b>Price</b>", "25"], ["<b>Quantity</b>", "800"], ["<b>Total</b>", "20,000"]], f: { B3: "=B1*B2" } },
    steps: [
      { s: "We want people to be able to change the price and the quantity, but not the formula for the total.", a: [["sel", "B3"], ["wait", 500]] },
      { s: `Step 1: select the input cells, Ctrl+1, Protection tab, and untick ${B("Locked")}.`, a: [["sel", "B1:B2"], ["key", "Ctrl", "1"], ["dlg", { t: "Format Cells ▸ Protection", w: 280, x: 350, f: [{ t: "chk", l: "Locked", on: 1 }, { t: "chk", l: "Hidden" }] }], ["chk", 0, false], ["btn", "OK"], ["dlg", null]] },
      { s: `For now, nothing is protected. Step 2: Review tab, ${B("Protect Sheet")}.`, a: [...go("Review", "Protect Sheet"), ["dlg", { t: "Protect Sheet", w: 310, x: 340, f: [{ l: "Password:", v: "", lw: 70 }, { t: "chk", l: "Select locked cells", on: 1 }, { t: "chk", l: "Select unlocked cells", on: 1 }, { t: "chk", l: "Format cells" }] }]] },
      { s: "The password is optional. The boxes show what stays allowed. Confirm.", a: [["fill", 0, "••••"], ["btn", "OK"], ["dlg", null]] },
      { s: "The quantity can still be changed, and the total is recalculated.", a: [["sel", "B2"], ["set", "B2", "900", 1], ["set", "B3", "22,500", 1]] },
      { s: "But if you touch the total, Excel refuses. To unlock everything: Review, Unprotect Sheet.", a: [["sel", "B3"], ["dlg", { t: "Microsoft Excel", w: 330, x: 300, b: ["OK"], f: [{ t: "msg", l: "The cell you're trying to change is on a protected sheet." }] }], ["wait", 1200], ["btn", "OK"], ["dlg", null]] }
    ] });
  add({ id: "s2-ranges", t: "Precise ranges or whole columns", sub: "Why C2:C5 is better than C:C",
    sheet: { cols: { A: 90, B: 80, C: 80, D: 20, E: 100, F: 80 }, hdr: 1, rows: [["Seller", "Region", "Sales"], ["Alice", "North", "100"], ["Bruno", "South", "200"], ["Chloé", "North", "300"], ["David", "East", "400"], ["", "", ""], ["<b>Total</b>", "", "1,000"]], cells: { E2: "<b>=SUM(C:C)</b>", E3: "<b>=SUM(C2:C5)</b>" } },
    steps: [
      { s: "We want the sum of the four sales: 1,000. Further down in the same column, there is already a total.", a: [["sel", "C2:C5"], ["wait", 500]] },
      { s: "With the whole column, C:C, Excel also adds that total: 2,000. The result is wrong, with no error message.", a: [["type", "F2", "=SUM(C:C)", [["C:C", "C1:C11", 0]]], ["enter", "2,000", 1], ["mark", ["C7", "F2"], "hit"]] },
      { s: `With a ${B("precise range")}, C2 to C5, we do get 1,000.`, a: [["clr"], ["unmark"], ["type", "F3", "=SUM(C2:C5)", [["C2:C5", "C2:C5", 2]]], ["enter", "1,000", 1], ["mark", ["F3"], "ok"]] },
      { s: "Other risks: a circular reference if the formula is in column C, and a slower calculation.", a: [["clr"], ["note", "Formula in C + range C:C<br>→ <b>circular reference</b>", "C7", "r"]] },
      { s: "To select the right range quickly: Ctrl, Shift and the down arrow. Then lock it with F4 before copying.", a: [["note", null], ["sel", "C2"], ["key", "Ctrl", "Shift", "↓"], ["sel", "C2:C5"]] }
    ] });

  /* ===== Block 7 ===== */
  add({ id: "s2-condfmt", t: "Conditional formatting", sub: "Colour cells, then whole rows",
    sheet: VENTES(),
    steps: [
      { s: `${B("Conditional formatting")} colours cells according to their value. Example: amounts above 200.`, a: [["sel", "C2:C9"], ["wait", 400]] },
      { s: `Home, Conditional Formatting, Highlight Cells Rules, ${B("Greater Than")}, and type 200.`, a: [["press", ".xv-b[data-b=\"Conditional Formatting\"]"], ["menu", ".xv-b[data-b=\"Conditional Formatting\"]", ["Highlight Cells Rules ▸ Greater Than…", "Top/Bottom Rules", "Data Bars", "Color Scales", "Icon Sets", "New Rule…", "Manage Rules…"]], ["pick", "Highlight Cells Rules ▸ Greater Than…"], ["dlg", { t: "Greater Than", w: 290, x: 380, f: [{ l: "Greater than:", v: "", lw: 90 }] }], ["fill", 0, "200"], ["btn", "OK"], ["dlg", null], ["mark", ["C3", "C7", "C8"], "hit"]] },
      { s: "If a value changes, the colour follows: 120 becomes 500, and the cell is coloured.", a: [["sel", "C2"], ["set", "C2", "500", 1], ["mark", ["C2"], "hit"], ["wait", 700], ["set", "C2", "120", 1], ["unmark"]] },
      { s: `To colour the ${B("whole row")}, select the whole table, then New Rule, Use a formula.`, a: [["sel", "A2:C9"], ["press", ".xv-b[data-b=\"Conditional Formatting\"]"], ["menu", ".xv-b[data-b=\"Conditional Formatting\"]", ["Highlight Cells Rules", "New Rule…", "Manage Rules…"]], ["pick", "New Rule…"], ["dlg", { t: "New Formatting Rule", w: 340, x: 350, f: [{ t: "msg", l: "Use a formula to determine which cells to format" }, { l: "Formula:", v: "", lw: 60 }] }]] },
      { s: `The formula is written for the first row: =$C2>200. The ${B("dollar before C")} keeps column C for every cell in the row.`, a: [["fill", 1, "=$C2>200"], ["btn", "OK"], ["dlg", null], ["mark", [...abc(3, ["A", "B", "C"]), ...abc(7, ["A", "B", "C"]), ...abc(8, ["A", "B", "C"])], "hit"]] },
      { s: "To edit or delete a rule: Conditional Formatting, Manage Rules.", a: [["note", "Conditional Formatting ▸ <b>Manage Rules</b>", "C5", "r"]] }
    ] });
  add({ id: "s2-vlookup", t: "VLOOKUP and HLOOKUP", sub: "Exact value, approximate value, horizontal table",
    sheet: PROD({ F1: "<b>From</b>", G1: "<b>Rate</b>", F2: "0", G2: "0%", F3: "1,000", G3: "3%", F4: "5,000", G4: "5%", F5: "10,000", G5: "8%", A8: "<b>Price P03</b>", F8: "<b>Rate 6,200</b>" }, { F: 90, G: 90 }),
    steps: [
      { s: `${B("VLOOKUP")} looks for a value in the first column of a table, and returns a column further to the right.`, a: [["sel", "A1:D6"], ["wait", 400]] },
      { s: "The value to look for, P03, then the whole table, locked with dollars.", a: [["type", "B8", "=VLOOKUP(\"P03\", $A$2:$D$6", [["\"P03\"", null, 0], ["$A$2:$D$6", "A2:D6", 1]]]] },
      { s: `Then the ${B("column number")}: 3, the price. And ${B("FALSE")}, for an exact value.`, a: [["type", "B8", ", 3, FALSE)", [["3", "C2:C6", 2], ["FALSE", null, 3]]], ["mark", ["A4", "C4"], "hit"], ["enter", "4.90"]] },
      { s: "If you forget FALSE, Excel looks for an approximate value and may return a wrong result, with no error.", a: [["note", "Without <b>FALSE</b>: approximate value!", "B8", "r"]] },
      { s: `The approximate value is used for ${B("brackets")}. For 6,200, with TRUE, Excel takes the largest value less than or equal to it: 5,000, so 5%.`, a: [["note", null], ["unmark"], ["type", "G8", "=VLOOKUP(6200, F2:G5, 2, TRUE)", [["F2:G5", "F2:G5", 1], ["TRUE", null, 3]]], ["mark", ["F4", "G4"], "hit"], ["enter", "5%"]] },
      { s: `${B("HLOOKUP")} does the same when the headers are in the first row: you give a row number instead of a column number.`, a: [["unmark"], ["note", "=HLOOKUP(\"Feb\", A1:D3, <b>3</b>, FALSE)<br>→ row 3 of the table", "B8", "b"]] }
    ] });
  add({ id: "s2-indexmatch", t: "MATCH, INDEX and IFERROR", sub: "Find a position, return the value, handle the error",
    sheet: PROD({ F2: "<b>MATCH</b>", F3: "<b>INDEX</b>", F4: "<b>Eraser code</b>", F5: "<b>Stylus code</b>" }, { F: 100, G: 110 }),
    steps: [
      { s: `${B("MATCH")} gives the position of a value in a list. P03 is in third place.`, a: [["type", "G2", "=MATCH(\"P03\", A2:A6, 0)", [["A2:A6", "A2:A6", 0]]], ["mark", ["A4"], "hit"], ["enter", "3"]] },
      { s: "The final zero asks for an exact value. And it is the position in the range, not the row number in the sheet.", a: [["note", "3rd in A2:A6, but row <b>4</b> of the sheet", "A4", "r"]] },
      { s: `${B("INDEX")} does the opposite: you give a position, it returns the value. Third row, second column: Binder.`, a: [["note", null], ["unmark"], ["type", "G3", "=INDEX(A2:D6, 3, 2)", [["A2:D6", "A2:D6", 0]]], ["mark", ["B4"], "hit"], ["enter", "Binder"]] },
      { s: `Together, they look up in any direction. Here the code is ${B("to the left")} of the product: VLOOKUP could not do it.`, a: [["unmark"], ["type", "G4", "=INDEX(A2:A6, MATCH(\"Eraser\", B2:B6, 0))", [["A2:A6", "A2:A6", 0], ["B2:B6", "B2:B6", 1]]]] },
      { s: "MATCH finds Eraser in fourth position, INDEX returns the fourth code: P04.", a: [["mark", ["B5", "A5"], "hit"], ["enter", "P04"]] },
      { s: `If the product does not exist, we get #N/A. With ${B("IFERROR")}, we display a text instead.`, a: [["unmark"], ["sel", "G5"], ["set", "G5", "#N/A", 1], ["wait", 700], ["type", "G5", "=IFERROR(INDEX(A2:A6, MATCH(\"Stylus\", B2:B6, 0)), \"Not found\")"], ["enter", "Not found"]] }
    ] });
  add({ id: "s2-is", t: "ISTEXT, ISNUMBER, ISERROR…", sub: "Test the content of a cell",
    sheet: { cols: { A: 90, B: 84, C: 94, D: 84, E: 84, F: 84 }, hdr: 1, rows: [["Content", "ISTEXT", "ISNUMBER", "ISBLANK", "ISERROR", "ISERR"], ["Lille"], ["120"], [""], ["#N/A"], ["#DIV/0!"]] },
    steps: [
      { s: "These functions answer TRUE or FALSE to a question about the cell.", a: [["sel", "A2:A6"], ["wait", 400]] },
      { s: `${B("ISTEXT")}: is it text? Yes for Lille, no for the others.`, a: [["type", "B2", "=ISTEXT(A2)", [["A2", "A2", 0]]], ["enter", "TRUE"], ["cells", { B3: "FALSE", B4: "FALSE", B5: "FALSE", B6: "FALSE" }, 90], ["mark", ["B2"], "ok"]] },
      { s: `${B("ISNUMBER")}: is it a number? Yes for 120.`, a: [["type", "C2", "=ISNUMBER(A2)", [["A2", "A2", 0]]], ["enter", "FALSE"], ["cells", { C3: "TRUE", C4: "FALSE", C5: "FALSE", C6: "FALSE" }, 90], ["mark", ["C3"], "ok"]] },
      { s: `${B("ISBLANK")}: is it empty? Yes for A4. ISNONTEXT says TRUE for anything that is not text, including an empty cell.`, a: [["type", "D2", "=ISBLANK(A2)", [["A2", "A2", 0]]], ["enter", "FALSE"], ["cells", { D3: "FALSE", D4: "TRUE", D5: "FALSE", D6: "FALSE" }, 90], ["mark", ["D4"], "ok"]] },
      { s: `${B("ISERROR")} spots all errors.`, a: [["type", "E2", "=ISERROR(A2)", [["A2", "A2", 0]]], ["enter", "FALSE"], ["cells", { E3: "FALSE", E4: "FALSE", E5: "TRUE", E6: "TRUE" }, 90], ["mark", ["E5", "E6"], "ok"]] },
      { s: `${B("ISERR")} does too, except one: #N/A. That is the only difference between the two.`, a: [["type", "F2", "=ISERR(A2)", [["A2", "A2", 0]]], ["enter", "FALSE"], ["cells", { F3: "FALSE", F4: "FALSE", F5: "FALSE", F6: "TRUE" }, 90], ["mark", ["F6"], "ok"], ["mark", ["F5"], "hit"]] }
    ] });
  add({ id: "s2-case", t: "TRIM, UPPER, LOWER, PROPER", sub: "Clean up badly typed names",
    sheet: { cols: { A: 150, B: 130, C: 130 }, hdr: 1, rows: [["Typed name", "TRIM", "PROPER"], ["\u00a0\u00a0marie \u00a0\u00a0DUPONT"], ["paul martin\u00a0\u00a0"]] },
    steps: [
      { s: "These names were badly typed: extra spaces, random capitals.", a: [["sel", "A2:A3"], ["wait", 500]] },
      { s: `${B("TRIM")} removes spaces at the start, at the end, and doubled between words.`, a: [["type", "B2", "=TRIM(A2)", [["A2", "A2", 0]]], ["enter", "marie DUPONT"], ["set", "B3", "paul martin", 1]] },
      { s: `${B("PROPER")} puts a capital at the start of each word.`, a: [["type", "C2", "=PROPER(B2)", [["B2", "B2", 0]]], ["enter", "Marie Dupont"], ["set", "C3", "Paul Martin", 1]] },
      { s: "You can do it all in one formula: PROPER of TRIM.", a: [["setbuf", "C2", "=PROPER(TRIM(A2))", [["A2", "A2", 0]]], ["wait", 1200], ["enter", "Marie Dupont"]] },
      { s: `${B("UPPER")} puts everything in capitals, ${B("LOWER")} everything in lower case.`, a: [["type", "B5", "=UPPER(C2)", [["C2", "C2", 0]]], ["enter", "MARIE DUPONT"], ["type", "B6", "=LOWER(C2)", [["C2", "C2", 0]]], ["enter", "marie dupont"]] }
    ] });
  add({ id: "s2-extract", t: "LEFT, RIGHT, MID, FIND, LEN", sub: "Split a reference, and separate first and last names",
    sheet: { cols: { A: 130, B: 170, C: 100 }, rows: [["REF-2027-LIL"], [""], [""], [""], [""], ["Marie Dupont"]] },
    steps: [
      { s: `${B("LEFT")} keeps the start of the text. Three characters: REF. ${B("RIGHT")} keeps the end: LIL.`, a: [["type", "B1", "=LEFT(A1, 3)", [["A1", "A1", 0]]], ["enter", "REF"], ["type", "B2", "=RIGHT(A1, 3)", [["A1", "A1", 0]]], ["enter", "LIL"]] },
      { s: `${B("MID")} takes a piece from the middle: from the fifth character, four characters. 2027.`, a: [["type", "B3", "=MID(A1, 5, 4)", [["A1", "A1", 0], ["5", null, 1], ["4", null, 2]]], ["enter", "2027\u200b"]] },
      { s: `${B("FIND")} gives the position of a character: the first hyphen is in fourth position. SEARCH does the same, but is not case-sensitive.`, a: [["type", "B4", "=FIND(\"-\", A1)", [["A1", "A1", 0]]], ["enter", "4"]] },
      { s: "For the first name, the length changes on every row. So we look for the space, and keep everything before it.", a: [["type", "B6", "=LEFT(A6, FIND(\" \", A6)-1)", [["A6", "A6", 0]]], ["enter", "Marie"], ["note", "Space in position 6 → 6 − 1 = <b>5</b> letters", "B6", "b"]] },
      { s: `For the last name: ${B("LEN")} counts all the characters, 12. Subtract the position of the space, 6: that leaves 6 letters on the right.`, a: [["note", null], ["type", "B7", "=RIGHT(A6, LEN(A6)-FIND(\" \", A6))", [["A6", "A6", 0]]], ["enter", "Dupont"], ["note", "12 − 6 = <b>6</b>", "B7", "r"]] }
    ] });
  add({ id: "s2-join", t: "&, CONCAT and TEXTJOIN", sub: "Join texts, with or without a separator",
    sheet: { cols: { A: 80, B: 80, C: 80, D: 200 }, hdr: 1, rows: [["First name", "Last name", "City", "Result"], ["Marie", "Dupont", "Lille"], ["Paul", "", "Paris"]] },
    steps: [
      { s: `The sign ${B("&")} joins texts. You have to add the space yourself, in quotation marks.`, a: [["type", "D2", "=A2&\" \"&B2", [["A2", "A2", 0], ["B2", "B2", 1]]], ["enter", "Marie Dupont"]] },
      { s: "CONCATENATE does exactly the same thing, only longer.", a: [["setbuf", "D2", "=CONCATENATE(A2, \" \", B2)", [["A2", "A2", 0], ["B2", "B2", 1]]], ["wait", 1100], ["enter", "Marie Dupont"]] },
      { s: `${B("CONCAT")} accepts a whole range, but with no separator: everything is stuck together.`, a: [["type", "D4", "=CONCAT(A2:C2)", [["A2:C2", "A2:C2", 0]]], ["enter", "MarieDupontLille"]] },
      { s: `${B("TEXTJOIN")} adds a separator. First the separator, then TRUE to skip empty cells, then the range.`, a: [["type", "D5", "=TEXTJOIN(\", \", TRUE, A2:C2)", [["\", \"", null, 1], ["TRUE", null, 2], ["A2:C2", "A2:C2", 0]]], ["enter", "Marie, Dupont, Lille"]] },
      { s: "For Paul, the last name is empty. Thanks to TRUE, there is no double comma.", a: [["type", "D6", "=TEXTJOIN(\", \", TRUE, A3:C3)", [["A3:C3", "A3:C3", 0]]], ["enter", "Paul, Paris"], ["mark", ["D6"], "ok"]] }
    ] });
  add({ id: "s2-text", t: "TEXT, VALUE, REPT, REPLACE, SUBSTITUTE", sub: "Convert and replace text",
    sheet: { cols: { A: 120, B: 230, C: 100 }, rows: [["0.256"], ["REF-2027-LIL"], [""], ["4"]] },
    steps: [
      { s: `${B("TEXT")} turns a number into formatted text. Here, a percentage with one decimal.`, a: [["type", "B1", "=TEXT(A1, \"0.0%\")", [["A1", "A1", 0]]], ["enter", "25.6%\u200b"], ["note", "This is <b>text</b>: SUM ignores it", "B1", "r"]] },
      { s: `${B("VALUE")} does the opposite: from text to a number. Useful after MID, which always returns text.`, a: [["note", null], ["type", "B2", "=VALUE(MID(A2, 5, 4))", [["A2", "A2", 0]]], ["enter", "2027"]] },
      { s: `${B("REPLACE")} replaces at a position: from the fifth character, four characters.`, a: [["type", "B3", "=REPLACE(A2, 5, 4, \"2028\")", [["A2", "A2", 0]]], ["enter", "REF-2028-LIL"]] },
      { s: `${B("SUBSTITUTE")} replaces a specific text, wherever it is. All the hyphens become slashes.`, a: [["type", "B5", "=SUBSTITUTE(A2, \"-\", \"/\")", [["A2", "A2", 0]]], ["enter", "REF/2027/LIL"]] },
      { s: `${B("REPT")} repeats a text. Four stars for a rating of 4.`, a: [["type", "B6", "=REPT(\"★\", A4)", [["A4", "A4", 0]]], ["enter", "★★★★"]] }
    ] });
  add({ id: "s2-validation", t: "Data Validation", sub: "Accept only marks between 0 and 20",
    sheet: { cols: { A: 90, B: 80, C: 80 }, hdr: 1, rows: [["Student", "Mark"], ["Léa", "15"], ["Hugo", "25"], ["Inès", "12"], ["Tom", ""]] },
    steps: [
      { s: `${B("Data Validation")} limits what can be typed. Here: whole marks between 0 and 20.`, a: [["sel", "B2:B5"], ...go("Data", "Data Validation")] },
      { s: "Choose Whole number, then the minimum and the maximum.", a: [["dlg", { t: "Data Validation", w: 300, x: 360, f: [{ l: "Allow:", v: "Any value", lw: 70 }, { l: "Minimum:", v: "", lw: 70 }, { l: "Maximum:", v: "", lw: 70 }] }], ["fill", 0, "Whole number"], ["fill", 1, "0"], ["fill", 2, "20"], ["btn", "OK"], ["dlg", null]] },
      { s: "Now, if you type 30, Excel refuses.", a: [["sel", "B5"], ["set", "B5", "30", 1], ["dlg", { t: "Microsoft Excel", w: 330, x: 320, b: ["Retry", "Cancel"], f: [{ t: "msg", l: "This value doesn't match the data validation restrictions defined for this cell." }] }], ["wait", 1300], ["btn", "Cancel"], ["dlg", null], ["set", "B5", ""]] },
      { s: "But Hugo’s 25 was already there: the rule did not flag it.", a: [["sel", "B3"], ["mark", ["B3"], "hit"]] },
      { s: `To spot it: Data Validation, ${B("Circle Invalid Data")}. Excel circles the values that are not allowed.`, a: [["press", ".xv-b[data-b=\"Data Validation\"]"], ["menu", ".xv-b[data-b=\"Data Validation\"]", ["Data Validation…", "Circle Invalid Data", "Clear Validation Circles"]], ["pick", "Circle Invalid Data"], ["box", "B3", 4]] },
      { s: "With Allow, List, you get a drop-down menu: the source is a range, or choices separated by commas.", a: [["note", "Allow: <b>List</b><br>Source: Yes,No", "B5", "r"]] }
    ] });
  add({ id: "s2-duplicates", t: "Remove Duplicates", sub: "Delete duplicate rows",
    sheet: { cols: { A: 90, B: 90 }, hdr: 1, rows: [["Customer", "City"], ["Alice", "Lille"], ["Bruno", "Paris"], ["Alice", "Lille"], ["Alice", "Lyon"], ["Bruno", "Paris"]] },
    steps: [
      { s: "This list contains duplicates: Alice Lille and Bruno Paris appear twice.", a: [["sel", "A1:B6"], ["mark", ["A4", "B4", "A6", "B6"], "hit"]] },
      { s: `Data, ${B("Remove Duplicates")}. Tell Excel that the first row contains the headers.`, a: [...go("Data", "Remove Duplicates"), ["dlg", { t: "Remove Duplicates", w: 270, x: 380, f: [{ t: "chk", l: "My data has headers", on: 1 }, { t: "chk", l: "Customer", on: 1 }, { t: "chk", l: "City", on: 1 }] }]] },
      { s: "The ticked columns are compared: a row is a duplicate if they are all identical.", a: [["wait", 900], ["btn", "OK"], ["dlg", null], ["unmark"], ["cells", { A4: "Alice", B4: "Lyon", A5: "", B5: "", A6: "", B6: "" }, 90]] },
      { s: "Three rows remain. Alice Lyon is kept: the city is different.", a: [["sel", "A2:B4"], ["mark", ["A4", "B4"], "ok"]] },
      { s: "If only Customer had been ticked, Alice Lyon would have gone too. And the deletion is permanent: it is better to work on a copy.", a: [["note", "Only <b>Customer</b> ticked → 2 rows", "B4", "r"]] }
    ] });

  /* ===== Block 8 ===== */
  add({ id: "s2-rank", t: "RANK.EQ and RANK.AVG", sub: "Rank without sorting, and handle ties",
    sheet: { cols: { A: 80, B: 60, C: 90, D: 90 }, hdr: 1, rows: [["Student", "Mark", "RANK.EQ", "RANK.AVG"], ["Léa", "17"], ["Hugo", "12"], ["Inès", "15"], ["Tom", "12"], ["Zoé", "9"]] },
    steps: [
      { s: `${B("RANK.EQ")} gives the rank of a mark in the list, without sorting it.`, a: [["type", "C2", "=RANK.EQ(B2, $B$2:$B$6", [["B2", "B2", 0], ["$B$2:$B$6", "B2:B6", 1]]]] },
      { s: "The list is locked with dollars, so the formula can be copied. The final zero: the highest mark comes first.", a: [["type", "C2", ", 0)", [["0", null, 2]]], ["enter", "1"], ["filldown", "C2", "C6", { C3: "3", C4: "2", C5: "3", C6: "5" }, {}]] },
      { s: "Hugo and Tom both have 12: they are tied for third. There is no fourth, Zoé is fifth.", a: [["mark", ["C3", "C5"], "hit"], ["mark", ["C6"], "ok"]] },
      { s: `${B("RANK.AVG")} gives ties the average of their ranks: 3 and 4, so 3.5.`, a: [["unmark"], ["type", "D2", "=RANK.AVG(B2, $B$2:$B$6, 0)", [["B2", "B2", 0], ["$B$2:$B$6", "B2:B6", 1]]], ["enter", "1"], ["filldown", "D2", "D6", { D3: "3.5", D4: "2", D5: "3.5", D6: "5" }, {}], ["mark", ["D3", "D5"], "hit"]] },
      { s: "With 1 instead of 0, the smallest value comes first: useful for race times.", a: [["unmark"], ["note", "order = <b>1</b> → the smallest is 1st", "D4", "r"]] }
    ] });
  add({ id: "s2-round", t: "ROUND, MROUND, CEILING, FLOOR", sub: "Round to one decimal or to a multiple",
    sheet: { cols: { A: 100, B: 190, C: 90 }, rows: [["1234.567"], [""], ["12.301"], ["12.39"], ["17"]] },
    steps: [
      { s: `${B("ROUND")} rounds to the nearest. With 1: one decimal.`, a: [["type", "B1", "=ROUND(A1, 1)", [["A1", "A1", 0]]], ["enter", "1234.6"]] },
      { s: "A negative number rounds before the decimal point: minus 2, to the hundred. 1,200.", a: [["type", "B2", "=ROUND(A1, -2)", [["A1", "A1", 0]]], ["enter", "1200"]] },
      { s: `${B("ROUNDUP")} always moves away from zero: 12.301 becomes 12.4. ${B("ROUNDDOWN")} moves towards zero: 12.39 becomes 12.3.`, a: [["type", "B3", "=ROUNDUP(A3, 1)", [["A3", "A3", 0]]], ["enter", "12.4"], ["type", "B4", "=ROUNDDOWN(A4, 1)", [["A4", "A4", 0]]], ["enter", "12.3"]] },
      { s: `${B("MROUND")} rounds to the nearest multiple. 17, in packs of 5: 15.`, a: [["type", "B5", "=MROUND(A5, 5)", [["A5", "A5", 0], ["5", null, 1]]], ["enter", "15"]] },
      { s: `${B("CEILING")} takes the multiple above: 20. ${B("FLOOR")}, the multiple below: 15.`, a: [["type", "B6", "=CEILING(A5, 5)", [["A5", "A5", 0]]], ["enter", "20"], ["type", "B7", "=FLOOR(A5, 5)", [["A5", "A5", 0]]], ["enter", "15"]] }
    ] });
  add({ id: "s2-aggregate", t: "AGGREGATE", sub: "A sum that ignores errors",
    sheet: { cols: { A: 80, B: 80, C: 20, D: 110, E: 100 }, hdr: 1, rows: [["Month", "CA"], ["Jan", "10"], ["Feb", "20"], ["Mar", "#N/A"], ["Apr", "30"], ["May", "40"]], cells: { D2: "<b>SUM</b>", D3: "<b>AGGREGATE</b>", D4: "<b>2nd largest</b>" } },
    steps: [
      { s: "A single error in the column, and SUM returns an error too.", a: [["type", "E2", "=SUM(B2:B6)", [["B2:B6", "B2:B6", 0]]], ["enter", "#N/A"], ["mark", ["B4", "E2"], "hit"]] },
      { s: `${B("AGGREGATE")}: the first argument chooses the calculation. 9 is the sum.`, a: [["unmark"], ["type", "E3", "=AGGREGATE(9", [["9", null, 0]]], ["note", "1 AVERAGE · 4 MAX · 5 MIN<br><b>9 SUM</b> · 14 LARGE · 15 SMALL", "E3", "b"]] },
      { s: "The second says what to ignore: 5, hidden rows; 6, errors; 7, both.", a: [["note", null], ["type", "E3", ", 6", [["6", null, 1]]], ["note", "5 hidden rows · <b>6 errors</b> · 7 both", "E3", "b"]] },
      { s: "Then the range. Result: 100, the error is ignored.", a: [["note", null], ["type", "E3", ", B2:B6)", [["B2:B6", "B2:B6", 2]]], ["mark", ["B4"], "no"], ["enter", "100"], ["mark", ["E3"], "ok"]] },
      { s: "With 14, LARGE, add the rank at the end: the second largest value, 30.", a: [["unmark"], ["type", "E4", "=AGGREGATE(14, 6, B2:B6, 2)", [["B2:B6", "B2:B6", 2]]], ["enter", "30"]] }
    ] });
  add({ id: "s2-mod", t: "MOD", sub: "The remainder of a division, and every other row coloured",
    sheet: VENTES({ E2: "<b>17 ÷ 5</b>" }, { E: 90, F: 100 }),
    steps: [
      { s: `${B("MOD")} gives the remainder of a division. 17 divided by 5: 3 times 5, and 2 left over.`, a: [["type", "F2", "=MOD(17, 5)", [["17", null, 0], ["5", null, 1]]], ["enter", "2"]] },
      { s: "MOD of a number by 2 is 0 if the number is even, 1 if it is odd.", a: [["note", "MOD(8, 2) = <b>0</b><br>MOD(9, 2) = <b>1</b>", "F2", "b"]] },
      { s: "It is used to colour every other row. Select the table, Conditional Formatting, New Rule, Use a formula.", a: [["note", null], ["sel", "A2:C9"], ["press", ".xv-b[data-b=\"Conditional Formatting\"]"], ["dlg", { t: "New Formatting Rule", w: 330, x: 370, f: [{ t: "msg", l: "Use a formula to determine which cells to format" }, { l: "Formula:", v: "", lw: 60 }] }]] },
      { s: "The formula: MOD of the row number by 2, equal to 0. ROW gives the row number.", a: [["fill", 1, "=MOD(ROW(),2)=0"], ["btn", "OK"], ["dlg", null]] },
      { s: "The even rows are coloured: 2, 4, 6 and 8.", a: [["mark", [2, 4, 6, 8].flatMap(r => abc(r, ["A", "B", "C"])), "tb"]] }
    ] });
  add({ id: "s2-unique", t: "Dynamic arrays and UNIQUE", sub: "A formula that spills, a list without duplicates",
    sheet: { cols: { A: 90, B: 20, C: 110, D: 20, E: 130 }, hdr: 1, rows: [["Customer", "", "UNIQUE", "", "Just once"], ["Alice"], ["Bruno"], ["Alice"], ["Chloé"], ["Bruno"], ["David"]] },
    steps: [
      { s: "In Excel 365, a single formula can fill several cells: we say that the result spills.", a: [["sel", "A2:A7"], ["wait", 400]] },
      { s: `${B("UNIQUE")} returns each customer once: four names, from a single formula in C2.`, a: [["type", "C2", "=UNIQUE(A2:A7)", [["A2:A7", "A2:A7", 0]]], ["enter", "Alice"], ["cells", { C3: "Bruno", C4: "Chloé", C5: "David" }, 130], ["box", "C2:C5", 0, "spill"]] },
      { s: `With TRUE as the third argument, we keep only those that appear ${B("just once")} in the original: Chloé and David.`, a: [["clr"], ["type", "E2", "=UNIQUE(A2:A7, FALSE, TRUE)", [["A2:A7", "A2:A7", 0], ["TRUE", null, 2]]], ["mark", ["A5", "A7"], "hit"], ["enter", "Chloé"], ["set", "E3", "David", 1], ["box", "E2:E3", 0, "spill"]] },
      { s: "If a cell is in the way in the result area, Excel displays #SPILL!.", a: [["clr"], ["unmark"], ["sel", "C4"], ["set", "C4", "note", 1], ["set", "C3", ""], ["set", "C5", ""], ["set", "C2", "#SPILL!", 1], ["mark", ["C4"], "hit"]] },
      { s: "Empty the cell, and the result comes back. To refer to the whole result: C2 followed by a hash sign.", a: [["unmark"], ["set", "C2", "Alice", 1], ["set", "C3", "Bruno", 1], ["set", "C4", "Chloé", 1], ["set", "C5", "David", 1], ["note", "=COUNTA(<b>C2#</b>) → 4", "C5", "b"]] }
    ] });
  add({ id: "s2-sort", t: "SORT and SORTBY", sub: "Sort with a formula, without touching the original",
    sheet: VENTES({}, { D: 16, E: 62, F: 80, G: 66 }),
    steps: [
      { s: `${B("SORT")} returns the sorted range, without changing the original. The headers are not part of the range.`, a: [["type", "E2", "=SORT(A2:C9", [["A2:C9", "A2:C9", 0]]]] },
      { s: "Then the number of the column to sort by, 3, and the order: minus 1, from largest to smallest.", a: [["type", "E2", ", 3, -1)", [["3", null, 1], ["-1", null, 2]]], ["enter", "North"], ["cells", { F2: "Binders", G2: "410", E3: "South", F3: "Notebooks", G3: "340", E4: "East", F4: "Notebooks", G4: "260", E5: "North", F5: "Notebooks", G5: "200", E6: "South", F6: "Binders", G6: "180", E7: "South", F7: "Pens", G7: "150", E8: "North", F8: "Pens", G8: "120", E9: "East", F9: "Pens", G9: "90" }, 35], ["box", "E2:G9", 0, "spill"]] },
      { s: "For two criteria, use curly brackets: by region, then by descending amount.", a: [["note", "=SORT(A2:C9, <b>{1,3}</b>, <b>{1,-1}</b>)", "G4", "r"], ["wait", 1200]] },
      { s: `${B("SORTBY")} sorts by another range. Here, we display region and product, sorted by amount, without showing the amounts.`, a: [["note", null], ["clr"], ["cells", { G2: "", G3: "", G4: "", G5: "", G6: "", G7: "", G8: "", G9: "" }, 5], ["setbuf", "E2", "=SORTBY(A2:B9, C2:C9, -1)", [["A2:B9", "A2:B9", 0], ["C2:C9", "C2:C9", 1]]], ["wait", 1400], ["enter", "North"], ["box", "E2:F9", 0, "spill"]] },
      { s: "The sorting range must have the same number of rows as the range to sort.", a: [["clr"], ["note", "A2:B9 and C2:C9: <b>8 rows</b> each", "F9", "r"]] }
    ] });
  const FO = o => [].concat(...o.map((r, i) => [["E" + (i + 2), r[0]], ["F" + (i + 2), r[1]], ["G" + (i + 2), r[2]]]));
  const FILL = o => { const m = {}; for (let r = 2; r <= 9; r++) ["E", "F", "G"].forEach(c => m[c + r] = ""); FO(o).forEach(([k, v]) => m[k] = v); return m; };
  const pick = (...i) => i.map(k => DATA[k - 1]);
  const hl = (...i) => ["mark", i.flatMap(k => abc(k + 1, ["A", "B", "C"])), "hit"];
  const fi = (sign, ...i) => [["clr"], ["unmark"], ["cells", FILL([]), 3], ["setbuf", "E2", `=FILTER(A2:C9, (A2:A9="North")${sign}(B2:B9="Pens"))`, [["(A2:A9=\"North\")", "A2:A9", 0], ["(B2:B9=\"Pens\")", "B2:B9", 1]]], ["wait", 900], hl(...i), ["enter", DATA[i[0] - 1][0]], ["cells", FILL(pick(...i)), 5]];
  add({ id: "s2-filter", t: "FILTER and its combinations", sub: "Conditions with +, *, =, − and >",
    sheet: VENTES({}, { D: 16, E: 62, F: 80, G: 66 }),
    steps: [
      { s: `${B("FILTER")} keeps the rows that meet a condition: here, the sales in the North.`, a: [["type", "E2", "=FILTER(A2:C9, A2:A9=\"North\", \"None\")", [["A2:C9", "A2:C9", 0], ["A2:A9", "A2:A9", 1]]], hl(1, 3, 6), ["enter", "North"], ["cells", FILL(pick(1, 3, 6)), 5]] },
      { s: `With two conditions, each in parentheses. The ${B("plus")} means OR: North, or Pens. Five rows.`, a: fi("+", 1, 3, 4, 5, 6) },
      { s: `The ${B("asterisk")} means AND: North and Pens. A single row.`, a: fi("*", 1) },
      { s: `The sign ${B("equals")}: both conditions true, or both false. Four rows.`, a: fi("=", 1, 2, 7, 8) },
      { s: `The ${B("minus")}: only one of the two conditions, but not both.`, a: fi("-", 3, 4, 5, 6) },
      { s: `The sign ${B("greater than")}: the first, but not the second. The sales in the North that are not pens.`, a: fi(">", 3, 6) }
    ] });
  add({ id: "s2-transpose", t: "TRANSPOSE", sub: "Swap rows and columns while keeping the link",
    sheet: { cols: { A: 80, B: 80, C: 80, D: 80 }, rows: [["<b>Month</b>", "<b>CA</b>"], ["Jan", "100"], ["Feb", "120"], ["Mar", "115"]] },
    steps: [
      { s: `${B("TRANSPOSE")} swaps rows and columns.`, a: [["sel", "A1:B4"], ["wait", 400]] },
      { s: "Give the range, four rows by two columns…", a: [["type", "A7", "=TRANSPOSE(A1:B4)", [["A1:B4", "A1:B4", 0]]]] },
      { s: "…and the result spills over two rows and four columns.", a: [["enter", "Month"], ["cells", { B7: "Jan", C7: "Feb", D7: "Mar", A8: "CA", B8: "100", C8: "120", D8: "115" }, 90], ["box", "A7:D8", 0, "spill"]] },
      { s: "The link is kept: if February changes in the original, the result changes too.", a: [["clr"], ["sel", "B3"], ["set", "B3", "200", 1], ["wait", 300], ["set", "C8", "200", 1], ["mark", ["B3", "C8"], "hit"]] },
      { s: "Paste Special, Transpose, on the other hand, gives a static copy. In an older version of Excel, select the whole area and confirm with Ctrl+Shift+Enter.", a: [["unmark"], ["sel", "A7:D8"], ["key", "Ctrl", "Shift", "Enter"]] }
    ] });
  add({ id: "s2-errorbars", t: "95% error bars", sub: "Show a confidence interval on a chart",
    sheet: { cols: { A: 80, B: 72, C: 72 }, hdr: 1, rows: [["Group", "Mean", "Margin"], ["A", "13", "2"], ["B", "10", "3"], ["C", "12", "1"]] },
    steps: [
      { s: "For each group, we have calculated the mean and the margin of the 95% confidence interval.", a: [["sel", "A1:C4"], ["note", "Margin: CONFIDENCE.T(0.05, standard deviation, n)", "C4", "b"]] },
      { s: "Plot the means as columns.", a: [["note", null], ["sel", "A1:B4"], ["tab", "Insert"], ["press", ".xv-b[data-b=\"Charts\"]"], ["hide"], ["chart", { type: "col", title: "Mean per group", labels: ["A", "B", "C"], values: [13, 10, 12], max: 20, step: 5 }]] },
      { s: `Click on the chart, then on the plus sign: ${B("Error Bars")}, More Options, Custom, Specify Value.`, a: [["dlg", { t: "Custom Error Bars", w: 270, x: 40, y: 230, f: [{ l: "Positive:", v: "", lw: 60 }, { l: "Negative:", v: "", lw: 60 }] }]] },
      { s: `Enter the range of the ${B("margins")}, positive and negative.`, a: [["fill", 0, "=$C$2:$C$4"], ["fill", 1, "=$C$2:$C$4"], ["btn", "OK"], ["dlg", null], ["hide"], ["chart", { type: "col", title: "Mean per group, 95% CI", labels: ["A", "B", "C"], values: [13, 10, 12], err: [2, 3, 1], max: 20, step: 5 }]] },
      { s: "Group B has the longest bar: its mean is the least precise. Careful: Excel’s Standard error option does not draw a 95% interval.", a: [["mark", ["C3"], "hit"]] }
    ] });
  const MODEL = [["<b>Price</b>", "25"], ["<b>Unit cost</b>", "15"], ["<b>Quantity</b>", "800"], ["<b>Fixed costs</b>", "10,000"], ["<b>Profit</b>", "−2,000"]];
  add({ id: "s2-scenario", t: "Scenario Manager", sub: "Compare several sets of assumptions",
    sheet: { cols: { A: 110, B: 80, C: 20, D: 110, E: 90, F: 90 }, rows: MODEL, f: { B5: "=(B1-B2)*B3-B4" } },
    steps: [
      { s: "With these assumptions, we lose 2,000. What if the price and the quantity changed?", a: [["sel", "B5"], ["wait", 500]] },
      { s: `Data, What-If Analysis, ${B("Scenario Manager")}, then Add.`, a: [...go("Data", "What-If Analysis"), ["menu", ".xv-b[data-b=\"What-If Analysis\"]", ["Scenario Manager…", "Goal Seek…", "Data Table…"]], ["pick", "Scenario Manager…"], ["dlg", { t: "Add Scenario", w: 300, x: 360, f: [{ l: "Scenario name:", v: "", lw: 96 }, { l: "Changing cells:", v: "", lw: 96 }] }]] },
      { s: "Give a name, and the cells that change: the price and the quantity.", a: [["fill", 0, "Optimistic"], ["fill", 1, "$B$1,$B$3", [["B1", 0], ["B3", 0]]], ["btn", "OK"]] },
      { s: "Then their values for this scenario: 28 and 1,500.", a: [["dlg", { t: "Scenario Values", w: 260, x: 380, f: [{ l: "$B$1", v: "", lw: 50 }, { l: "$B$3", v: "", lw: 50 }] }], ["fill", 0, "28"], ["fill", 1, "1500"], ["btn", "OK"], ["dlg", null], ["clr"]] },
      { s: `${B("Show")} puts these values in the sheet: the profit becomes 9,500. The old values are replaced, which is why a Current scenario is useful.`, a: [["set", "B1", "28", 1], ["set", "B3", "1500", 1], ["set", "B5", "9,500", 1], ["mark", ["B1", "B3", "B5"], "hit"]] },
      { s: `${B("Summary")} creates a sheet that compares all the scenarios. It does not update by itself.`, a: [["unmark"], ["cells", { D1: "<b>Summary</b>", E1: "<b>Current</b>", F1: "<b>Optimistic</b>", D2: "Price", E2: "25", F2: "28", D3: "Quantity", E3: "800", F3: "1500", D4: "<b>Profit</b>", E4: "−2,000", F4: "9,500" }, 60], ["sel", "D1:F4"]] }
    ] });

  /* ===== Block 9 ===== */
  add({ id: "s2-dates", t: "DATE, YEAR, TIME, HOUR", sub: "Build a date, split it, count hours",
    sheet: { cols: { A: 110, B: 160, C: 110 }, rows: [["<b>Date</b>", "15/01/2027"], ["<b>Year</b>"], ["<b>Month</b>"], ["<b>Day</b>"], ["<b>Start</b>", "09:00"], ["<b>End</b>", "17:30"], ["<b>Hours</b>"]] },
    steps: [
      { s: "For Excel, a date is a number of days. The format only changes how it is displayed.", a: [["sel", "B1"], ["note", "15/01/2027 = <b>46402</b>", "B1", "r"]] },
      { s: `${B("DATE")} builds a date: year, month, day. This avoids confusion between American and European dates.`, a: [["note", null], ["type", "B1", "=DATE(2027, 1, 15)", [["2027", null, 0], ["1", null, 1], ["15", null, 2]]], ["enter", "15/01/2027"]] },
      { s: "YEAR, MONTH and DAY do the opposite: they split the date.", a: [["type", "B2", "=YEAR(B1)", [["B1", "B1", 0]]], ["enter", "2027"], ["type", "B3", "=MONTH(B1)", [["B1", "B1", 0]]], ["enter", "1"], ["type", "B4", "=DAY(B1)", [["B1", "B1", 0]]], ["enter", "15"]] },
      { s: "A time is a fraction of a day. The end minus the start gives a fraction…", a: [["type", "B7", "=B6-B5", [["B6", "B6", 0], ["B5", "B5", 1]]], ["enter", "0.354"]] },
      { s: `…which you ${B("multiply by 24")} to get hours: 8.5.`, a: [["type", "B7", "=(B6-B5)*24", [["B6", "B6", 0], ["B5", "B5", 1]]], ["enter", "8.5"], ["mark", ["B7"], "ok"]] }
    ] });
  add({ id: "s2-workdays", t: "NETWORKDAYS, WORKDAY, EDATE, EOMONTH", sub: "Working days and month ends",
    sheet: { cols: { A: 120, B: 110, C: 20, D: 110, E: 20, F: 90 }, rows: [["<b>Start</b>", "04/01/2027", "", "<b>Holiday</b>"], ["<b>End</b>", "29/01/2027", "", "13/01/2027"], ["<b>Working days</b>"], ["<b>+ 10 days</b>"], ["<b>+ 1 month</b>"], ["<b>Month end</b>"]] },
    steps: [
      { s: `${B("NETWORKDAYS")} counts the days from Monday to Friday, including the start and end dates: 20.`, a: [["type", "B3", "=NETWORKDAYS(B1, B2)", [["B1", "B1", 0], ["B2", "B2", 1]]], ["enter", "20"]] },
      { s: "You can remove public holidays, with a range as the third argument: 19. The date in this example is made up.", a: [["type", "B3", "=NETWORKDAYS(B1, B2, D2)", [["B1", "B1", 0], ["B2", "B2", 1], ["D2", "D2", 2]]], ["enter", "19"]] },
      { s: `${B("WORKDAY")} does the opposite: which date is ten working days after the start? 18 January.`, a: [["type", "B4", "=WORKDAY(B1, 10)", [["B1", "B1", 0], ["10", null, 1]]], ["enter", "18/01/2027"]] },
      { s: `${B("EDATE")} adds months: one month later, 4 February.`, a: [["type", "B5", "=EDATE(B1, 1)", [["B1", "B1", 0], ["1", null, 1]]], ["enter", "04/02/2027"]] },
      { s: `${B("EOMONTH")} gives the last day of the month. Zero: the current month, so 31 January.`, a: [["type", "B6", "=EOMONTH(B1, 0)", [["B1", "B1", 0], ["0", null, 1]]], ["enter", "46418"], ["wait", 900], ["set", "B6", "31/01/2027", 1], ["note", "46418 → <b>Date</b> format", "B6", "r"]] }
    ] });
  add({ id: "s2-offset", t: "OFFSET", sub: "A range that moves, such as the last three months",
    sheet: { cols: { A: 70, B: 70, C: 20, D: 110, E: 80 }, hdr: 1, rows: [["Month", "CA"], ["Jan", "100"], ["Feb", "120"], ["Mar", "115"], ["Apr", "140"], ["May", "150"], ["Jun", "170"]], cells: { D2: "<b>One cell</b>", D3: "<b>First 3</b>", D4: "<b>Last 3</b>" } },
    steps: [
      { s: `${B("OFFSET")} starts from a cell and moves. From A1: 3 rows down, 1 column to the right.`, a: [["type", "E2", "=OFFSET(A1, 3, 1)", [["A1", "A1", 0], ["3", null, 1], ["1", null, 2]]], ["wait", 500], ["mark", ["B4"], "hit"], ["enter", "115"]] },
      { s: "We land on B4: 115.", a: [["note", "A1 → 3 ↓ → 1 → = <b>B4</b>", "B4", "r"]] },
      { s: `With a ${B("height")} and a width, OFFSET returns a whole range. Here, 3 cells starting from B2, added up by SUM: 335.`, a: [["note", null], ["unmark"], ["type", "E3", "=SUM(OFFSET(B1, 1, 0, 3, 1))", [["B1", "B1", 0], ["3", null, 1]]], ["mark", ["B2", "B3", "B4"], "hit"], ["enter", "335"]] },
      { s: "For the last three months: COUNT counts the months: 6. Move down 6 minus 2, i.e. 4 rows, to April, and take 3 cells.", a: [["unmark"], ["type", "E4", "=SUM(OFFSET(B1, COUNT(B2:B100)-2, 0, 3, 1))", [["B1", "B1", 0], ["COUNT(B2:B100)-2", null, 1]]], ["mark", ["B5", "B6", "B7"], "hit"], ["enter", "460"]] },
      { s: "Add July, 200: the range moves by itself. 150 + 170 + 200, i.e. 520.", a: [["unmark"], ["cells", { A8: "Jul", B8: "200" }, 150], ["set", "E4", "520", 1], ["mark", ["B6", "B7", "B8", "E4"], "hit"]] }
    ] });
  add({ id: "s2-convert", t: "CONVERT", sub: "Kilometres to miles, Celsius to Fahrenheit",
    sheet: { cols: { A: 80, B: 90, C: 190, D: 90 }, rows: [["10", "km"], ["20", "°C"], ["5", "km"]] },
    steps: [
      { s: `${B("CONVERT")} changes units. The value, the starting unit, the target unit, in quotation marks.`, a: [["type", "C1", "=CONVERT(A1, \"km\", \"mi\")", [["A1", "A1", 0], ["\"km\"", null, 1], ["\"mi\"", null, 2]]], ["enter", "6.2137"]] },
      { s: "20 degrees Celsius is 68 degrees Fahrenheit.", a: [["type", "C2", "=CONVERT(A2, \"C\", \"F\")", [["A2", "A2", 0]]], ["enter", "68"]] },
      { s: "Both units must measure the same thing. Kilometres to kilos: #N/A.", a: [["type", "C3", "=CONVERT(A3, \"km\", \"kg\")", [["A3", "A3", 0]]], ["enter", "#N/A"], ["mark", ["C3"], "hit"]] },
      { s: "Upper and lower case matter too: the unit is written exactly as in the list offered by Excel.", a: [["note", "\"km\" yes · \"KM\" no → <b>#N/A</b>", "C3", "b"]] }
    ] });
  add({ id: "s2-random", t: "RAND, RANDBETWEEN, RANDARRAY", sub: "Draw random numbers, then freeze them",
    sheet: { cols: { A: 110, B: 190, C: 80, D: 60, E: 60 }, rows: [["<b>RAND</b>"], ["<b>Die</b>"], ["<b>RANDARRAY</b>"]] },
    steps: [
      { s: `${B("RAND")} gives a random decimal number between 0 and 1. It has no argument.`, a: [["type", "B1", "=RAND()"], ["enter", "0.4183"]] },
      { s: `${B("RANDBETWEEN")} gives a whole number between two bounds, both included. From 1 to 6: a die.`, a: [["type", "B2", "=RANDBETWEEN(1, 6)", [["1", null, 0], ["6", null, 1]]], ["enter", "4"]] },
      { s: "At every recalculation, everything changes. You can trigger it with F9.", a: [["key", "F9"], ["set", "B1", "0.9027", 1], ["set", "B2", "2", 1], ["wait", 400], ["key", "F9"], ["set", "B1", "0.1536", 1], ["set", "B2", "5", 1]] },
      { s: `${B("RANDARRAY")} fills a whole array: 3 rows, 2 columns, from 1 to 100, and TRUE for whole numbers.`, a: [["type", "B3", "=RANDARRAY(3, 2, 1, 100, TRUE)", [["3", null, 0], ["2", null, 1]]], ["enter", "47"], ["cells", { C3: "8", B4: "91", C4: "33", B5: "15", C5: "76" }, 90], ["box", "B3:C5", 0, "spill"]] },
      { s: "To keep a draw: copy, then Paste Special, Values.", a: [["clr"], ["sel", "B3:C5"], ["key", "Ctrl", "C"], ["key", "Ctrl", "Alt", "V"], ["note", "Paste Special ▸ <b>Values</b>", "C4", "r"]] }
    ] });
  add({ id: "s2-macro", t: "Record a macro", sub: "Record Macro, Stop Recording, Run, and the .xlsm format", tab: "View",
    sheet: { cols: { A: 90, B: 80, C: 80 }, rows: [["Region", "Sales", "Target"], ["North", "730", "700"], ["South", "670", "700"], ["East", "350", "300"]] },
    steps: [
      { s: `A macro records actions so you can replay them. View, Macros, ${B("Record Macro")}.`, a: [["sel", "A1"], ["press", ".xv-b[data-b=\"Macros\"]"], ["menu", ".xv-b[data-b=\"Macros\"]", ["View Macros", "Record Macro…", "Use Relative References"]], ["pick", "Record Macro…"]] },
      { s: "Give a name without spaces, and a shortcut, here Ctrl+Shift+M.", a: [["dlg", { t: "Record Macro", w: 310, x: 350, f: [{ l: "Macro name:", v: "", lw: 90 }, { l: "Shortcut key: Ctrl+", v: "", lw: 110 }, { l: "Store macro in:", v: "This Workbook", lw: 90 }] }], ["fill", 0, "FormatHeaders"], ["fill", 1, "Shift+M"], ["btn", "OK"], ["dlg", null]] },
      { s: "From now on, everything is recorded. Select the headers and format them.", a: [["note", "● Recording", "C4", "r"], ["sel", "A1:C1"], ["mark", ["A1", "B1", "C1"], "th"]] },
      { s: `To stop: Macros, ${B("Stop Recording")}. Otherwise, Excel keeps recording.`, a: [["press", ".xv-b[data-b=\"Macros\"]"], ["menu", ".xv-b[data-b=\"Macros\"]", ["View Macros", "Stop Recording"]], ["pick", "Stop Recording"], ["note", null], ["hide"]] },
      { s: "On another sheet, the shortcut does it all again in one go.", a: [["unmark", "th"], ["clear"], ["cells", { A1: "Product", B1: "Price", C1: "Stock", A2: "Pen", B2: "1.50", C2: "120" }, 60], ["key", "Ctrl", "Shift", "M"], ["mark", ["A1", "B1", "C1"], "th"]] },
      { s: `To keep the macro, you have to save as ${B(".xlsm")}, Excel Macro-Enabled Workbook. In .xlsx, it is lost.`, a: [["dlg", { t: "Save As", w: 390, x: 290, y: 170, b: ["Save", "Cancel"], f: [{ l: "Save as type:", v: "Excel Workbook (*.xlsx)", lw: 86 }] }], ["fill", 0, "Excel Macro-Enabled Workbook (*.xlsm)"], ["btn", "Save"], ["dlg", null], ["file", "Book1.xlsm"]] }
    ] });
  add({ id: "s2-datatable", t: "Data Tables", sub: "The profit for several quantities at once",
    sheet: { cols: { A: 110, B: 80, C: 20, D: 80, E: 90 }, rows: MODEL, f: { B5: "=(B1-B2)*B3-B4" } },
    steps: [
      { s: "We want the profit for several quantities, without changing B3 by hand each time.", a: [["sel", "B3"], ["wait", 500]] },
      { s: "Write the quantities in a column, from D2 to D5.", a: [["cells", { D2: "500", D3: "1000", D4: "1500", D5: "2000" }, 150]] },
      { s: `The result formula goes ${B("one row above, one column to the right")}: in E1, equals B5.`, a: [["type", "E1", "=B5", [["B5", "B5", 0]]], ["enter", "−2,000"]] },
      { s: `Select the whole block, D1 to E5. Data, What-If Analysis, ${B("Data Table")}.`, a: [["sel", "D1:E5"], ...go("Data", "What-If Analysis"), ["menu", ".xv-b[data-b=\"What-If Analysis\"]", ["Scenario Manager…", "Goal Seek…", "Data Table…"]], ["pick", "Data Table…"], ["dlg", { t: "Data Table", w: 270, x: 420, f: [{ l: "Row input cell:", v: "", lw: 110 }, { l: "Column input cell:", v: "", lw: 110 }] }]] },
      { s: `The quantities are in a column: fill in ${B("Column input cell")}, with B3, the cell they replace.`, a: [["fill", 1, "$B$3", [["B3", 2]]], ["btn", "OK"], ["dlg", null], ["clr"], ["cells", { E2: "−5,000", E3: "0", E4: "5,000", E5: "10,000" }, 200]] },
      { s: "The break-even point is easy to read: 1,000 units. With two variables, the formula goes in the corner, and you also fill in Row input cell.", a: [["mark", ["D3", "E3"], "hit"]] }
    ] });
  add({ id: "s2-montecarlo", t: "Monte Carlo simulation", sub: "Hundreds of draws to estimate a risk",
    sheet: { cols: { A: 110, B: 90, C: 20, D: 60, E: 90, F: 20, G: 130, H: 80 }, rows: MODEL, f: { B5: "=(B1-B2)*B3-B4" } },
    steps: [
      { s: "We do not know the quantity sold. Instead of a single figure, we draw it at random between 800 and 1,600.", a: [["type", "B3", "=RANDBETWEEN(800, 1600)", [["800", null, 0], ["1600", null, 1]]], ["enter", "1,120"], ["set", "B5", "1,200", 1]] },
      { s: "Number the repetitions from 1 to 1,000, and put equals B5 at the top of the next column.", a: [["cells", { D2: "1", D3: "2", D4: "3", D5: "4", D6: "…", D7: "1000" }, 90], ["type", "E1", "=B5", [["B5", "B5", 0]]], ["enter", "1,200"]] },
      { s: `Then a Data Table. The trick: for Column input cell, choose an ${B("empty cell")}. Each row makes a new draw.`, a: [["sel", "D1:E7"], ["dlg", { t: "Data Table", w: 270, x: 420, y: 230, f: [{ l: "Row input cell:", v: "", lw: 110 }, { l: "Column input cell:", v: "", lw: 110 }] }], ["fill", 1, "$C$8", [["C8", 2]]], ["btn", "OK"], ["dlg", null], ["clr"], ["cells", { E2: "3,450", E3: "−1,280", E4: "910", E5: "4,720", E6: "…", E7: "2,060" }, 110]] },
      { s: "Then summarise the 1,000 results: the mean, and the share of cases where we lose money. The figures are an example.", a: [["cells", { G1: "<b>Mean</b>", G2: "<b>Risk of loss</b>" }, 60], ["type", "H1", "=AVERAGE(E2:E1001)"], ["enter", "1,985"], ["type", "H2", "=COUNTIF(E2:E1001, \"<0\")/1000"], ["enter", "25%"]] },
      { s: "A histogram shows the whole distribution. And F9 runs the entire simulation again.", a: [["chart", { type: "hist", title: "Profit in thousands, 1,000 draws (example)", labels: ["[−2, 0)", "[0, 2)", "[2, 4)", "[4, 6]"], values: [250, 248, 252, 250], max: 400, step: 100, x: 330, y: 190, w: 370, h: 200 }], ["key", "F9"]] }
    ] });

  /* ===== S1 videos used again in Blocks 6 to 9 ===== */
  {
  const add = v => { window.XLV.VIDEOS["en-" + v.id] = Object.assign({ PH, en: true, file: "Book1" }, v, { id: "en-" + v.id }); };
  const DATA3 = [["North", "Pens", "120"], ["South", "Notebooks", "340"], ["North", "Notebooks", "200"], ["East", "Pens", "90"], ["South", "Pens", "150"], ["North", "Binders", "410"], ["East", "Notebooks", "260"], ["South", "Binders", "180"]];
  const N = ["8", "12", "15", "9", "14", "12", "17", "6", "11", "13"], G = ["A", "B", "A", "B", "A", "B", "A", "B", "A", "B"];
  const HRS = ["3", "5", "7", "4", "6", "4", "8", "2", "5", "6"];
  const CSVTXT = (acc) => `<div class="xv-mono">${acc ? "Région" : "RÃ©gion"}  Product  Amount\nNorth   Pens      120\nSouth   Notebooks 340\nNorth   Notebooks 200\nEast    Pens       90</div>`;
  const NOTES4 = { cols: { A: 70, B: 58, C: 52, D: 18, E: 118, F: 60 }, hdr: 1, rows: [["Student", "Group", "Mark"]].concat(N.map((v, i) => ["E" + (i + 1), G[i], v])) };
add({ id: "xlookup", t: "XLOOKUP", sub: "Find the price of a product from its code", d: "Press Play: XLOOKUP step by step, on a small list of products.",
    sheet: { cols: { A: 62, B: 92, C: 70, D: 24, E: 24, F: 80, G: 110 }, hdr: 1,
      rows: [["Code", "Product", "Price"], ["P01", "Pen", "1.50"], ["P02", "Notebook", "3.20"], ["P03", "Binder", "4.90"], ["P04", "Eraser", "0.80"], ["P05", "Ruler", "2.10"]],
      cells: { F2: "<b>Code</b>", G2: "P03", F3: "<b>Price</b>" } },
    steps: [
      { s: `${B("XLOOKUP")} looks for a value in one column, and returns the information from the same row in another column.`, a: [["sel", "A1:C6"], ["wait", 600]] },
      { s: "Here, we want the price of the product whose code is typed in G2: P03.", a: [["sel", "G2"], ["note", "Code to look for", "G2", "b"]] },
      { s: `Go to G3 and type =XLOOKUP. First argument: the ${B("lookup value")}, G2.`, a: [["note", null], ["type", "G3", "=XLOOKUP(G2", [["G2", "G2", 0]]]] },
      { s: `Second argument: the column ${B("to search")}, the codes from A2 to A6.`, a: [["type", "G3", ", A2:A6", [["A2:A6", "A2:A6", 1]]]] },
      { s: `Third: the column ${B("to return")} the result from, the prices from C2 to C6. Same number of rows as the column of codes.`, a: [["type", "G3", ", C2:C6", [["C2:C6", "C2:C6", 2]]]] },
      { s: "Optionally, the text to display if nothing is found. Without it, Excel displays #N/A.", a: [["type", "G3", ", \"Not found\")"]] },
      { s: "Excel finds P03 in the fourth row of the sheet…", a: [["mark", ["A4", "B4"], "hit"], ["note", "P03 found in row 4", "A4", "l"]] },
      { s: "…and returns the price from the same row: 4.90.", a: [["note", null], ["mark", ["C4"], "hit"], ["enter", "4.90", 1], ["wait", 300]] },
      { s: "If you change the code, the result updates by itself: P05 gives 2.10.", a: [["clr"], ["unmark"], ["sel", "G2"], ["set", "G2", "P05", 1], ["mark", ["A6", "B6", "C6"], "hit"], ["set", "G3", "2.10", 1]] },
      { s: "And a code that does not exist, such as P09, displays Not found.", a: [["unmark"], ["set", "G2", "P09", 1], ["wait", 300], ["set", "G3", "Not found", 1], ["sel", "G3"]] }
    ] });
add({ id: "dollar", t: "$ references and F4", sub: "Lock a cell when copying a formula", d: "Press Play: why and how to lock a reference with $.",
    sheet: { cols: { A: 92, B: 84, C: 84 }, rows: [["<b>VAT rate</b>", "20%"], ["<b>Product</b>", "<b>Price excl. VAT</b>", "<b>TVA</b>"], ["Pen", "10"], ["Notebook", "25"], ["Binder", "40"], ["Bag", "60"]] },
    steps: [
      { s: "When you copy a formula, Excel shifts its references. That is handy… except when a cell has to stay fixed.", a: [["sel", "A1:C6"], ["wait", 400]] },
      { s: "In C3, the VAT: the price times the rate, =B3*B1. Result: 2.", a: [["type", "C3", "=B3*B1", [["B3", "B3", 0], ["B1", "B1", 1]]], ["wait", 300], ["enter", "2"]] },
      { s: "Copy it down…", a: [["filldown", "C3", "C6", { C4: "#VALUE!", C5: "400", C6: "1,500" }, { C4: "=B4*B2", C5: "=B5*B3", C6: "=B6*B4" }]] },
      { s: "Wrong results! In C4, the formula has become B4*B2: the rate has slid down, just like the price.", a: [["sel", "C4"], ["box", "B4", 0], ["box", "B2", 1], ["note", "B1 has become <b>B2</b>", "B2", "t"]] },
      { s: "B1 must be locked. Go back into the formula in C3, place the cursor on B1 and press F4.", a: [["note", null], ["clr"], ["setbuf", "C3", "=B3*B1", [["B3", "B3", 0], ["B1", "B1", 1]]], ["wait", 400], ["key", "F4"], ["setbuf", "C3", "=B3*$B$1", [["B3", "B3", 0], ["$B$1", "B1", 1]]]] },
      { s: `B1 becomes $B$1. The dollar before the letter locks the ${B("column")}, before the number it locks the ${B("row")}.`, a: [["note", "<b>$</b>B<b>$</b>1: column and row locked", "B1", "r"], ["wait", 400], ["enter", "2"]] },
      { s: "Copy again: this time, every row uses the rate in B1.", a: [["note", null], ["filldown", "C3", "C6", { C4: "5", C5: "8", C6: "12" }, { C4: "=B4*$B$1", C5: "=B5*$B$1", C6: "=B6*$B$1" }], ["sel", "C5"], ["box", "B5", 0], ["box", "B1", 1]] },
      { s: "F4 cycles through the four types: $B$1, then B$1, then $B1, and back to B1.", a: [["clr"], ["setbuf", "C5", "=B5*$B$1", [["B5", "B5", 0], ["$B$1", "B1", 1]]], ["key", "F4"], ["setbuf", "C5", "=B5*B$1", [["B5", "B5", 0], ["B$1", "B1", 1]]], ["wait", 700], ["key", "F4"], ["setbuf", "C5", "=B5*$B1", [["B5", "B5", 0], ["$B1", "B1", 1]]], ["wait", 700], ["key", "F4"], ["setbuf", "C5", "=B5*B1", [["B5", "B5", 0], ["B1", "B1", 1]]], ["wait", 500], ["key", "Esc"], ["setbuf", "C5", "=B5*$B$1", []], ["enter", "8"]] }
    ] });
add({ id: "sumifs", t: "SUMIFS", sub: "Add up only the rows that meet several conditions", d: "Press Play: SUMIFS with two criteria.",
    sheet: { cols: { A: 74, B: 86, C: 74, D: 22, E: 110, F: 76 }, hdr: 1, rows: [["Region", "Product", "Amount"]].concat(DATA3), cells: { E2: "<b>Pens, South</b>" } },
    steps: [
      { s: `${B("SUMIFS")} adds up only the numbers whose row meets ${B("all")} the conditions. Here: sales of pens in the South.`, a: [["sel", "A1:C9"], ["wait", 400], ["sel", "F2"]] },
      { s: `Watch the order: the first argument is the ${B("range to add up")}, the amounts from C2 to C9.`, a: [["type", "F2", "=SUMIFS(C2:C9", [["C2:C9", "C2:C9", 0]]]] },
      { s: `Then the criteria come in pairs. The range of regions, A2 to A9, and the criterion "South", in quotation marks.`, a: [["type", "F2", ", A2:A9, \"South\"", [["A2:A9", "A2:A9", 1], ["\"South\"", null, 2]]], ["mark", ["A3", "A6", "A9"], "ok"], ["mark", ["A2", "A4", "A5", "A7", "A8"], "no"]] },
      { s: `Second pair: the range of products, B2 to B9, and the criterion "Pens".`, a: [["type", "F2", ", B2:B9, \"Pens\")", [["B2:B9", "B2:B9", 3], ["\"Pens\"", null, 4]]], ["mark", ["B6"], "ok"], ["mark", ["B2", "B3", "B4", "B5", "B7", "B8", "B9"], "no"]] },
      { s: "A single row meets both conditions: South and Pens. Result: 150.", a: [["mark", ["C6"], "hit"], ["mark", ["C2", "C3", "C4", "C5", "C7", "C8", "C9"], "no"], ["wait", 300], ["enter", "150"]] },
      { s: `A criterion can also be a comparison in quotation marks, such as ">150", or a cell. COUNTIFS and AVERAGEIFS work the same way.`, a: [["unmark"], ["note", "Possible criteria:<br><b>\"South\"</b> · <b>\">150\"</b> · <b>F1</b> · <b>\">\"&amp;F1</b>", "F2", "b"]] }
    ] });
add({ id: "sumproduct", t: "SUMPRODUCT", sub: "Total revenue without an extra column", d: "Press Play: SUMPRODUCT multiplies row by row, then adds up.",
    sheet: { cols: { A: 92, B: 70, C: 80, D: 22, E: 120 }, hdr: 1, rows: [["Product", "Price", "Quantity"], ["Pen", "2", "10"], ["Notebook", "5", "4"], ["Binder", "3", "6"]], cells: { A6: "<b>Total revenue</b>" } },
    steps: [
      { s: `${B("SUMPRODUCT")} multiplies two ranges row by row, then adds up the results.`, a: [["sel", "A1:C4"], ["wait", 400]] },
      { s: "Here, revenue: the sum of the prices times the quantities, in a single formula.", a: [["sel", "C6"]] },
      { s: "Give the prices, B2 to B4, then the quantities, C2 to C4: two ranges of the same size.", a: [["type", "C6", "=SUMPRODUCT(B2:B4, C2:C4)", [["B2:B4", "B2:B4", 0], ["C2:C4", "C2:C4", 1]]]] },
      { s: "Excel calculates row by row: 2 × 10, 5 × 4, 3 × 6…", a: [["cells", { E2: "<i class=\"g\">2 × 10 = 20</i>", E3: "<i class=\"g\">5 × 4 = 20</i>", E4: "<i class=\"g\">3 × 6 = 18</i>" }, 650]] },
      { s: "…then adds up: 20 + 20 + 18, i.e. 58.", a: [["enter", "58", 1], ["note", "20 + 20 + 18 = <b>58</b>", "C6", "r"]] },
      { s: "If the two ranges are not the same size, Excel returns #VALUE!.", a: [["note", "B2:B4 with C2:C5 → <b>#VALUE!</b>", "C6", "r"]] }
    ] });
add({ id: "frequency", t: "FREQUENCY", sub: "Count how many marks fall in each class", d: "Press Play: FREQUENCY, the bounds and the result that spills.",
    sheet: { cols: { A: 76, B: 62, C: 56, D: 20, E: 70, F: 90 }, hdr: 1, rows: [["Student", "Group", "Mark", "", "Bounds", "Count"]].concat(N.map((v, i) => ["E" + (i + 1), G[i], v])) },
    steps: [
      { s: `${B("FREQUENCY")} counts how many values fall in each class. Here, the marks of ten students.`, a: [["sel", "C2:C11"], ["wait", 400]] },
      { s: `In E2 to E4, write the ${B("upper bounds")} of the classes: 9, 12 and 15, in ascending order.`, a: [["sel", "E2"], ["cells", { E2: "9", E3: "12", E4: "15" }, 300], ["sel", "E2:E4"]] },
      { s: "In F2, type =FREQUENCY: first the data, C2 to C11, then the bounds, E2 to E4.", a: [["type", "F2", "=FREQUENCY(C2:C11, E2:E4)", [["C2:C11", "C2:C11", 0], ["E2:E4", "E2:E4", 1]]]] },
      { s: `Result: four numbers, ${B("one more")} than the number of bounds. In Excel 365, they spill down by themselves.`, a: [["enter", "3"], ["cells", { F3: "3", F4: "3", F5: "1" }, 160], ["box", "F2:F5", 0, "spill"]] },
      { s: "Up to 9: the marks 8, 9 and 6. That makes 3.", a: [["clr"], ["mark", ["C2", "C5", "C9"], "hit"], ["mark", ["E2", "F2"], "ok"]] },
      { s: "From 10 to 12: 3 again. Careful, 12 counts in the class “up to 12”, not in the next one.", a: [["unmark"], ["mark", ["C3", "C7", "C10"], "hit"], ["mark", ["E3", "F3"], "ok"], ["note", "12 ≤ 12 → class <b>“≤ 12”</b>", "C7", "r"]] },
      { s: "Then 3 marks from 13 to 15, and only one above 15: the 17. That is the extra cell.", a: [["note", null], ["unmark"], ["mark", ["C4", "C6", "C11"], "hit"], ["mark", ["E4", "F4"], "ok"], ["wait", 1400], ["unmark"], ["mark", ["C8"], "hit"], ["mark", ["F5"], "ok"], ["note", "&gt; 15", "F5", "r"]] },
      { s: "In older versions of Excel, select the four cells first, then confirm with Ctrl+Shift+Enter.", a: [["note", null], ["unmark"], ["sel", "F2:F5"], ["key", "Ctrl", "Shift", "Enter"]] }
    ] });
add({ id: "countif", t: "COUNTIF, SUMIF, AVERAGEIF", sub: "Count, add up and average with one condition", d: "Press Play: the three functions with a single condition.",
    sheet: { cols: { A: 74, B: 86, C: 74, D: 22, E: 120, F: 76 }, hdr: 1, rows: [["Region", "Product", "Amount"]].concat(DATA3), cells: { E2: "<b>Count North</b>", E3: "<b>Total North</b>", E4: "<b>Average North</b>" } },
    steps: [
      { s: `${B("COUNTIF")}, ${B("SUMIF")} and ${B("AVERAGEIF")} count, add up or average, but only for the rows that meet ${B("one")} condition.`, a: [["sel", "A1:C9"], ["wait", 400], ["sel", "F2"]] },
      { s: "COUNTIF: first the range to test, the regions from A2 to A9, then the criterion, \"North\" in quotation marks.", a: [["type", "F2", "=COUNTIF(A2:A9, \"North\")", [["A2:A9", "A2:A9", 0], ["\"North\"", null, 1]]], ["mark", ["A2", "A4", "A7"], "ok"]] },
      { s: "Excel counts the cells equal to North: 3 sales.", a: [["enter", "3"]] },
      { s: `SUMIF: the criterion range, the criterion, then the ${B("range to add up")}, the amounts, last.`, a: [["type", "F3", "=SUMIF(A2:A9, \"North\", C2:C9)", [["A2:A9", "A2:A9", 0], ["\"North\"", null, 1], ["C2:C9", "C2:C9", 2]]], ["mark", ["C2", "C4", "C7"], "hit"]] },
      { s: "It adds up the amounts in the North rows: 120 + 200 + 410, i.e. 730.", a: [["enter", "730"], ["note", "120 + 200 + 410 = <b>730</b>", "F3", "b"]] },
      { s: "AVERAGEIF takes the arguments in the same order, and averages: 730 divided by 3, about 243.33.", a: [["note", null], ["type", "F4", "=AVERAGEIF(A2:A9, \"North\", C2:C9)", [["A2:A9", "A2:A9", 0], ["\"North\"", null, 1], ["C2:C9", "C2:C9", 2]]], ["enter", "243.33"]] },
      { s: `Trap: in SUMIF, the range to add up comes ${B("at the end")}; in SUMIFS, it comes ${B("at the start")}. And a comparison criterion is written in quotation marks, such as ">150".`, a: [["unmark"], ["note", "SUMIF(<b>range</b>, criteria, <b>sum_range</b>)<br>SUMIFS(<b>sum_range</b>, criteria_range1, criteria1, …)", "F4", "b"]] }
    ] });
add({ id: "quartile", t: "QUARTILE and PERCENTILE", sub: "INC or EXC: split the marks into equal parts", d: "Press Play: quartiles, percentiles, and the difference between INC and EXC.",
    sheet: { cols: { A: 70, B: 58, C: 52, D: 18, E: 92, F: 70 }, hdr: 1, rows: [["Student", "Group", "Mark"]].concat(N.map((v, i) => ["E" + (i + 1), G[i], v])),
      cells: { E2: "<b>Q1 (INC)</b>", E3: "<b>Q3 (INC)</b>", E4: "<b>Q1 (EXC)</b>", E5: "<b>P90 (INC)</b>", E6: "<b>P90 (EXC)</b>" } },
    steps: [
      { s: `The ${B("quartiles")} split the sorted data into four equal parts. Here, the ten marks, which we imagine in order.`, a: [["sel", "C2:C11"], ["note", "Sorted: 6 · 8 · 9 · 11 · 12 · 12 · 13 · 14 · 15 · 17", "C2", "r"]] },
      { s: "QUARTILE.INC: the range of marks, then the number of the quartile. 1 for the first quartile, the limit of the lowest 25%.", a: [["note", null], ["type", "F2", "=QUARTILE.INC(C2:C11, 1)", [["C2:C11", "C2:C11", 0], ["1", null, 1]]]] },
      { s: "Result: 9.5. A quarter of the marks are below it. Excel interpolates between 9 and 11.", a: [["enter", "9.5"], ["note", "6 · 8 · <b>9 | 11</b> · 12 · …  →  9,5", "F2", "b"]] },
      { s: "With 3, the third quartile: 13.75. 2 gives the median, 0 the minimum and 4 the maximum.", a: [["note", null], ["type", "F3", "=QUARTILE.INC(C2:C11, 3)", [["C2:C11", "C2:C11", 0]]], ["enter", "13.75"], ["note", "0 = MIN · 1 = Q1 · 2 = median · 3 = Q3 · 4 = MAX", "F3", "b"]] },
      { s: `QUARTILE.EXC is the ${B("exclusive")} version: the first quartile is 8.75. It only accepts 1, 2 or 3; 0 or 4 give #NUM!.`, a: [["note", null], ["type", "F4", "=QUARTILE.EXC(C2:C11, 1)", [["C2:C11", "C2:C11", 0]]], ["enter", "8.75"]] },
      { s: "PERCENTILE.INC takes a percentage between 0 and 1: 0.9 for the 90th percentile. Result 15.2: 90% of the marks are less than or equal to it.", a: [["type", "F5", "=PERCENTILE.INC(C2:C11, 0.9)", [["C2:C11", "C2:C11", 0], ["0.9", null, 1]]], ["enter", "15.2"]] },
      { s: "PERCENTILE.EXC gives 16.8: 0 and 1 are excluded, and a value of k too close to the edges returns #NUM!.", a: [["type", "F6", "=PERCENTILE.EXC(C2:C11, 0.9)", [["C2:C11", "C2:C11", 0], ["0.9", null, 1]]], ["enter", "16.8"], ["mark", ["F2", "F4"], "hit"], ["note", "INC and EXC: same idea,<br>slightly different results", "F4", "r"]] }
    ] });
add({ id: "csv", t: "Import a .csv file", sub: "Data ▸ From Text/CSV, then save as .xlsx", d: "Press Play: import a text file and keep it as an Excel workbook.",
    sheet: { cols: { A: 80, B: 90, C: 80 } },
    steps: [
      { s: "A .csv or .txt file contains data as text, separated by commas, semicolons or tabs.", a: [["dlg", { t: "sales.csv - Notepad", w: 300, x: 210, y: 140, b: [], f: [{ t: "msg", l: "<div class=\"xv-mono\">Region;Product;Amount\nNorth;Pens;120\nSouth;Notebooks;340\nNorth;Notebooks;200\nEast;Pens;90</div>" }] }]] },
      { s: `To import it: the ${B("Data")} tab, From Text/CSV, then choose the file.`, a: [["dlg", null], ["cur", ".xv-tabs [data-t=\"Data\"]"], ["click"], ["tab", "Data"], ["press", ".xv-b[data-b=\"From Text/CSV\"]"],
        ["dlg", { t: "Import Data", w: 300, x: 210, y: 130, b: ["Import", "Cancel"], f: [{ t: "list", l: "Downloads", v: ["budget.xlsx", "sales.csv", "notes.txt"], h: 64 }] }], ["listsel", 0, 1], ["btn", "Import"]] },
      { s: `Excel shows a preview. ${B("File Origin")} is the encoding: if accented letters display incorrectly, choose 65001, Unicode UTF-8.`, a: [["dlg", { t: "sales.csv", w: 420, x: 150, y: 124, b: ["Load", "Transform Data", "Cancel"], f: [{ l: "File Origin", v: "1252: Western European", lw: 128 }, { l: "Delimiter", v: "Semicolon", lw: 128 }, { l: "Data Type Detection", v: "Based on first 200 rows", lw: 128 }, { t: "msg", l: CSVTXT(0) }] }], ["wait", 900], ["fill", 0, "65001: Unicode (UTF-8)"], ["dlgmsg", 3, CSVTXT(1)]] },
      { s: `${B("Delimiter")}: the column separator. Here, Semicolon. Excel also guesses the type of each column.`, a: [["fill", 1, "Semicolon"]] },
      { s: `${B("Load")} puts the data in a sheet. ${B("Transform Data")} opens Power Query first, to clean it.`, a: [["btn", "Load"], ["dlg", null], ["cells", { A1: "<b>Region</b>", B1: "<b>Product</b>", C1: "<b>Amount</b>", A2: "North", B2: "Pens", C2: "120", A3: "South", B3: "Notebooks", C3: "340", A4: "North", B4: "Notebooks", C4: "200", A5: "East", B5: "Pens", C5: "90" }, 45], ["sel", "A1:C5"]] },
      { s: `Last step: File, Save As, and choose ${B("Excel Workbook, .xlsx")}. If you stay in .csv, you lose the formulas, the formatting and the other sheets.`, a: [["dlg", { t: "Save As", w: 380, x: 300, y: 150, b: ["Save", "Cancel"], f: [{ l: "File name:", v: "sales", lw: 92 }, { l: "Save as type:", v: "CSV UTF-8 (Comma delimited) (*.csv)", lw: 92 }] }], ["wait", 500], ["fill", 1, "Excel Workbook (*.xlsx)"], ["btn", "Save"], ["dlg", null], ["file", "sales.xlsx"]] }
    ] });
add({ id: "today", t: "TODAY and NOW", sub: "Today’s date, the time, and a fixed date", d: "Press Play: dates that update, fixed dates, counting days.",
    sheet: { cols: { A: 140, B: 130 }, rows: [["Today"], ["Now"], ["Fixed date"], ["Order date", "01/12/2026"], ["Days elapsed"]] },
    steps: [
      { s: `=TODAY() returns ${B("today’s date")}. No argument, but the parentheses are required.`, a: [["type", "B1", "=TODAY()"], ["enter", "17/12/2026"]] },
      { s: `=NOW() returns the date ${B("and the time")}.`, a: [["type", "B2", "=NOW()"], ["enter", "17/12/2026 12:45"]] },
      { s: "Both functions update at every recalculation: tomorrow, the cell will show the 18th.", a: [["note", "Recalculation → the date changes", "B1", "r"]] },
      { s: `For a ${B("fixed")} date, which no longer moves: Ctrl+; . And Ctrl+Shift+; for a fixed time.`, a: [["note", null], ["sel", "B3"], ["key", "Ctrl", ";"], ["set", "B3", "17/12/2026", 1]] },
      { s: "A date is a number of days. =TODAY()-B4 gives the number of days since 1 December: 16.", a: [["type", "B5", "=TODAY()-B4", [["B4", "B4", 0]]], ["enter", "16"]] }
    ] });
add({ id: "paste", t: "Paste Special", sub: "Ctrl+Alt+V: paste values, transpose", d: "Press Play: the Paste Special options.",
    sheet: { cols: { A: 76, B: 66, C: 70, D: 18, E: 74, F: 18, G: 64, H: 52, I: 56, J: 64 }, hdr: 1, rows: [["Product", "Price excl. VAT", "Price incl. VAT", "", "Fixed value"], ["Pen", "10", "12"], ["Notebook", "25", "30"], ["Binder", "40", "48"]], f: { C2: "=B2*1.2", C3: "=B3*1.2", C4: "=B4*1.2" } },
    steps: [
      { s: "The prices including VAT are formulas. Copy them with Ctrl+C…", a: [["sel", "C2"], ["wait", 300], ["sel", "C2:C4"], ["key", "Ctrl", "C"], ["box", "C2:C4", 2, "copy"]] },
      { s: `…then, where you want them, ${B("Ctrl+Alt+V")} opens Paste Special.`, a: [["sel", "E2"], ["key", "Ctrl", "Alt", "V"], ["dlg", { t: "Paste Special", w: 250, x: 440, y: 120, f: [{ t: "list", l: "Paste", v: ["All", "Formulas", "Values", "Formats", "Column widths"], h: 88 }, { t: "chk", l: "Skip blanks" }, { t: "chk", l: "Transpose" }] }]] },
      { s: `${B("Values")} pastes only the results, without the formulas: the numbers are fixed.`, a: [["listsel", 0, 2], ["btn", "OK"], ["dlg", null], ["clr"], ["cells", { E2: "12", E3: "30", E4: "48" }, 100], ["sel", "E2"], ["note", "No formula any more: just 12", "E2", "b"]] },
      { s: `${B("Transpose")} turns rows into columns. Copy the products, then paste with the Transpose box ticked.`, a: [["note", null], ["sel", "A1:A4"], ["key", "Ctrl", "C"], ["box", "A1:A4", 0, "copy"], ["sel", "G1"], ["key", "Ctrl", "Alt", "V"],
        ["dlg", { t: "Paste Special", w: 250, x: 440, y: 120, f: [{ t: "list", l: "Paste", v: ["All", "Formulas", "Values", "Formats", "Column widths"], h: 88 }, { t: "chk", l: "Skip blanks" }, { t: "chk", l: "Transpose" }] }], ["listsel", 0, 0], ["chk", 2, true], ["btn", "OK"], ["dlg", null], ["clr"], ["cells", { G1: "<b>Product</b>", H1: "Pen", I1: "Notebook", J1: "Binder" }, 120], ["sel", "G1:J1"], ["hide"]] },
      { s: "Other options: Formats, Column widths, Paste Link to keep a link, and Operation: for example Multiply, to multiply a whole range by the copied value.", a: [["note", "Formats · Column widths · Paste Link · Multiply · Skip blanks", "G1", "b"]] }
    ] });
add({ id: "minmax", t: "MIN, MAX, LARGE, SMALL", sub: "The smallest, the largest, the k-th value", d: "Press Play: extremes and ranks in a list of marks.",
    sheet: Object.assign({}, NOTES4, { cells: { E2: "<b>MIN</b>", E3: "<b>MAX</b>", E4: "<b>LARGE (k = 2)</b>", E5: "<b>SMALL (k = 2)</b>" } }),
    steps: [
      { s: `${B("MIN")} returns the smallest value of a range: 6.`, a: [["type", "F2", "=MIN(C2:C11)", [["C2:C11", "C2:C11", 0]]], ["enter", "6"], ["mark", ["C9"], "hit"]] },
      { s: `${B("MAX")}, the largest: 17.`, a: [["unmark"], ["type", "F3", "=MAX(C2:C11)", [["C2:C11", "C2:C11", 0]]], ["enter", "17"], ["mark", ["C8"], "hit"]] },
      { s: `${B("LARGE")} returns the k-th largest value. With k = 2, the second best mark: 15. LARGE with k = 1 is MAX.`, a: [["unmark"], ["type", "F4", "=LARGE(C2:C11, 2)", [["C2:C11", "C2:C11", 0], ["2", null, 1]]], ["enter", "15"], ["mark", ["C8"], "no"], ["mark", ["C4"], "hit"]] },
      { s: `${B("SMALL")} does the opposite: the k-th smallest. With 2: 8, the second lowest mark.`, a: [["unmark"], ["unmark", "no"], ["type", "F5", "=SMALL(C2:C11, 2)", [["C2:C11", "C2:C11", 0], ["2", null, 1]]], ["enter", "8"], ["mark", ["C9"], "no"], ["mark", ["C2"], "hit"]] },
      { s: "For a top three: LARGE with k = 1, 2 and 3.", a: [["unmark"], ["unmark", "no"], ["note", "Top 3: LARGE(…,1) · LARGE(…,2) · LARGE(…,3) = 17 · 15 · 14", "F5", "b"]] }
    ] });
add({ id: "variance", t: "VAR and STDEV", sub: "Variance and standard deviation: sample (.S) or population (.P)", d: "Press Play: measure the spread of the marks.",
    sheet: Object.assign({}, NOTES4, { cells: { E2: "<b>VAR.S</b>", E3: "<b>VAR.P</b>", E4: "<b>STDEV.S</b>", E5: "<b>STDEV.P</b>" } }),
    steps: [
      { s: `The ${B("variance")} and the ${B("standard deviation")} measure whether the marks are close to the mean, or spread out.`, a: [["sel", "C2:C11"], ["note", "Mean 11.7 · marks from 6 to 17", "C2", "r"]] },
      { s: `${B("VAR.S")}, for a ${B("sample")}: divide by n − 1. Result 11.12.`, a: [["note", null], ["type", "F2", "=VAR.S(C2:C11)", [["C2:C11", "C2:C11", 0]]], ["enter", "11.12"]] },
      { s: `${B("VAR.P")}, for the ${B("entire population")}: divide by n. Result 10.01.`, a: [["type", "F3", "=VAR.P(C2:C11)", [["C2:C11", "C2:C11", 0]]], ["enter", "10.01"]] },
      { s: "The standard deviation is the square root of the variance. It is in the same unit as the data: about 3.33 points with STDEV.S…", a: [["type", "F4", "=STDEV.S(C2:C11)", [["C2:C11", "C2:C11", 0]]], ["enter", "3.33"]] },
      { s: "…and 3.16 with STDEV.P.", a: [["type", "F5", "=STDEV.P(C2:C11)", [["C2:C11", "C2:C11", 0]]], ["enter", "3.16"]] },
      { s: "How to choose: if the data are a sample of a larger group, .S. If you have the whole population, .P.", a: [["note", ".S = sample (n − 1)<br>.P = entire population (n)", "F4", "r"]] }
    ] });
add({ id: "correl", t: "CORREL", sub: "Do two series move together?", d: "Press Play: the correlation coefficient between revision hours and marks.",
    sheet: { cols: { A: 66, B: 60, C: 52, D: 18, E: 74, F: 56 }, hdr: 1, rows: [["Student", "Hours", "Mark"]].concat(N.map((v, i) => ["E" + (i + 1), HRS[i], v])), cells: { E2: "<b>CORREL</b>" } },
    steps: [
      { s: `${B("CORREL")} measures whether two series move together. Here: revision hours and marks.`, a: [["sel", "B2:C11"], ["wait", 500]] },
      { s: "Give the two ranges, of the same size: the hours, then the marks. Result: 0.97.", a: [["type", "F2", "=CORREL(B2:B11, C2:C11)", [["B2:B11", "B2:B11", 0], ["C2:C11", "C2:C11", 1]]], ["enter", "0.97"]] },
      { s: `The result is always between −1 and +1. Close to ${B("+1")}: both rise together. The points almost follow a rising straight line.`, a: [["chart", { type: "scatter", title: "Mark by hours", x: 384, w: 330, h: 255, ax: [0, 9, 0, 20], xs: 1, ys: 5, xl: "Revision hours", pts: N.map((v, i) => [+HRS[i], +v]), trend: 1 }]] },
      { s: `Close to ${B("−1")}: when one rises, the other falls. Close to ${B("0")}: no linear relationship.`, a: [["note", "+1: rise together · 0: no relationship · −1: opposite directions", "F2", "b"]] },
      { s: `Careful: ${B("correlation is not causation")}. A relationship between two series does not prove that one causes the other.`, a: [] }
    ] });
  }

  window.XLV.BY_FICHE_EN = {
    xl6: ["s2-ttc", "s2-protect", "s2-ranges", "csv", "xlookup", "dollar", "paste", "countif", "sumifs", "sumproduct", "variance", "correl", "frequency", "quartile"],
    xl7: ["s2-condfmt", "s2-vlookup", "s2-indexmatch", "s2-is", "s2-case", "s2-extract", "s2-join", "s2-text", "s2-validation", "s2-duplicates"],
    xl8: ["s2-rank", "minmax", "s2-round", "s2-aggregate", "s2-mod", "s2-unique", "s2-sort", "s2-filter", "s2-transpose", "s2-errorbars", "s2-scenario"],
    xl9: ["s2-dates", "today", "s2-workdays", "s2-transpose", "s2-offset", "s2-convert", "s2-random", "s2-macro", "s2-datatable", "s2-montecarlo"]
  };
  Object.keys(window.XLV.BY_FICHE_EN).forEach(k => { window.XLV.BY_FICHE_EN[k] = window.XLV.BY_FICHE_EN[k].map(id => "en-" + id); });
})();
XLE.ready(CH,ESS);
})();
