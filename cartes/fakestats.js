/* Carte mentale : Robust and Fake Statistics in Business */
CARTE.add("fakestats", F => { const R = String.raw, bell = (m, s) => x => Math.exp(-((x - m) ** 2) / (2 * s * s)) / (s * Math.sqrt(2 * Math.PI));
/* boîte à moustaches du capital des 47 clients */
const X = v => (16 + v / 325000 * 256).toFixed(1);
const box = F.svg(292, 96, '<path class="cm-ax" d="M' + X(2120) + " 48H" + X(22376.5) + "M" + X(95441.5) + " 48H" + X(200562) + "M" + X(2120) + " 38v20M" + X(200562) + ' 38v20"/><rect class="cm-bx" x="' + X(22376.5) + '" y="28" width="' + (X(95441.5) - X(22376.5)) + '" height="40"/><path class="cm-ln" d="M' + X(54545) + ' 28v40"/>' + [212036, 256231, 259641, 265894].map(v => '<circle class="cm-pt" cx="' + X(v) + '" cy="48" r="4"/>').join("") + '<text class="cm-b" text-anchor="middle" x="' + X(325000) + '" y="53">★</text><text class="cm-mu" text-anchor="middle" x="' + X(22376.5) + '" y="20">Q1</text><text class="cm-mu" text-anchor="middle" x="' + X(95441.5) + '" y="20">Q3</text><text text-anchor="middle" x="' + X(54545) + '" y="86">54,545</text><text text-anchor="end" x="286" y="86">325,000</text>', "Boxplot of the capital: five outliers, one of them extreme");
/* trois façons de tirer au sort */
const row = (y, t, f) => '<text class="cm-b" x="4" y="' + (y + 4) + '">' + t + "</text>" + Array.from({ length: 15 }, (_, i) => '<circle r="5" cx="' + (92 + i * 13 + (t === "Stratified" ? Math.floor(i / 5) * 5 - 5 : 0)) + '" cy="' + y + '" style="fill:var(--p' + (f.includes(i) ? 2 : 1) + ")" + (f.includes(i) ? "" : ";opacity:.25") + '"/>').join("");
return {
  sub: "A number can be true and still mislead: check the graph, the calculation, the interpretation and the sample.",
  b: [
    { ch: "fakestats-1", s: "Graphs", t: "Misleading graphs", c: [
      ["Three families", "", F.tree("Misleading graph", [["Accurate but misleading", "cherry picking, missing information"], ["Distorted scale", "no zero, too large, no unit"], ["Not accurately drawn", "3-D, pictures, sum ≠ 100%"]])],
      ["Honest axis, from 0", "Strike rates: the real ratio is **1.13**.", F.cols([["Year 1", 19.84, "19.84%"], ["Year 2", 22.5, "22.5%"]], { h: 135, max: 25 })],
      ["Truncated axis, from 18", "The same numbers: the second bar looks **2.45** times taller.", F.cols([["Year 1", 1.84, "19.84%", 2], ["Year 2", 4.5, "22.5%", 2]], { h: 135, max: 5 }) + F.fx(R`¤\text{visual ratio}=\dfrac{22.5-18}{19.84-18}¤`)],
      ["Pictures cheat with the area", "Height and width × k: the area is multiplied by **k²**. Two logos, 3.6 times higher: 13 times larger.", F.svg(292, 108, '<rect x="64" y="50" width="30" height="30" style="fill:var(--p1)"/><rect x="164" y="20" width="60" height="60" style="fill:var(--p2)"/><text text-anchor="middle" x="79" y="98">1 → area 1</text><text text-anchor="middle" x="194" y="98">2 → area 4</text>', "A square twice as high has an area four times larger")],
      ["Which chart?", "", F.tab(["Data", "Chart"], [["Parts of a whole", "pie, few slices"], ["Over time", "line"], ["Groups", "bars"], ["Distribution", "histogram, boxplot"], ["Two quantities", "scatter plot"]])],
      ["Rate, not count", "500 cases for 5 million people is **1** per 10,000. 200 cases for 400,000 people is **5** per 10,000."],
      ["A good graph", "", F.flow(["Right chart", "Zero", "Title, units", "Source", "Simple"])]
    ] },
    { ch: "fakestats-2", s: "Calculations", t: "Averages, outliers and returns", c: [
      ["Which average?", "", F.tab(["Data", "Average"], [["Symmetric", "mean"], ["Skewed, outliers", "**median**"], ["Unequal groups", "weighted mean"], ["Growth rates", "**geometric mean**"]])],
      ["The median is robust", "Seven salaries, one of them 15,000. Six people out of seven earn less than the mean.", F.bar([["Median", 2100, "2,100"], ["Mean", 3900, "3,900"]])],
      ["Weighted mean", "Default rates of 2%, 14%, 30% and 54%: the simple mean, 25%, is right only if the four groups have the same size.", F.fx(R`¤\bar{x}=\sum \text{weight}\times\text{value}¤`)],
      ["Boxplot rule", "Capital of 47 bank clients: five outliers, one extreme value (★).", box + F.fx(R`¤Q_1-1.5\,IQR\quad;\quad Q_3+1.5\,IQR¤`)],
      ["A strange value", "", F.tab(null, [["Error, can be fixed", "correct it"], ["Error, cannot be fixed", "mean or median"], ["Real value", "keep it, use robust statistics"], ["Outside the population", "delete the person"]])],
      ["+1% a year on average?", "Returns of +5, +10, +20, −50 and +20%: $1,000 becomes **$831.60**.", F.plot({ x: [0, 5], y: [0, 1600], c: [{ pts: [[0, 1000], [1, 1050], [2, 1155], [3, 1386], [4, 693], [5, 831.6]], l: "real", at: 4.2, ly: 380 }, { f: t => 1000 * 1.01 ** t, dash: 1, l: "+1%", at: 4.2, dy: -8 }], tx: [1, 2, 3, 4, 5].map(v => [v, v]), ty: [[1000, "1k"]], xl: "years", h: 150 })],
      ["Geometric mean", "Here −3.62% a year. 11 prices give 10 returns.", F.fx(R`¤\left[(1+r_1)\cdots(1+r_n)\right]^{1/n}-1¤`, R`¤\left(\dfrac{\text{last}}{\text{first}}\right)^{1/n}-1¤`)]
    ] },
    { ch: "fakestats-3", s: "Interpretations", t: "Correlation and Simpson’s paradox", c: [
      ["Correlation is not causation", "Divorces in Maine and margarine: **r = 0.99**, and no link at all."],
      ["Why do A and B move together?", "", F.tree("Correlation", [["A → B", "rain, umbrellas"], ["B → A", "larger fire, more firefighters"], ["Third variable Z", "summer: ice cream and drownings"], ["Chance", "margarine and divorces"]])],
      ["To prove a cause", "", F.vs(["Best", ["randomised experiment", "chance decides who is treated"]], ["Otherwise", ["compare inside sub-groups", "look for hidden variables"]])],
      ["Kidney stones: A wins twice", "Success rate inside each group.", F.bar([["Small, A", 93.1, "93%"], ["Small, B", 86.7, "87%"], ["Large, A", 73, "73%"], ["Large, B", 68.8, "69%"]], { max: 100 })],
      ["…but B wins overall", "75% of A’s patients had large stones, against 23% for B.", F.bar([["All, A", 78, "78%"], ["All, B", 82.6, "83%"]], { max: 100 })],
      ["Simpson’s paradox", "A trend in every group disappears or **reverses** when the groups are combined.", F.steps(["A variable affects the result", "It is distributed unequally between the groups"])],
      ["The hidden variable", "", F.tab(null, [["Kidney stones", "size of the stone"], ["Smoking", "age"], ["Berkeley", "department"]])]
    ] },
    { ch: "fakestats-4", s: "Sample mean", t: "Sample mean, CLT and margin of error", c: [
      ["Parameter or statistic", "", F.vs(["Population", ["parameter, fixed", "μ, σ, N"]], ["Sample", ["statistic, varies", "x̄, s, n"]])],
      ["Standard error", "The means of all possible samples are centred on μ. n × 4: the error is divided by 2.", F.fx(R`¤E(\bar{X})=\mu\qquad SE=\dfrac{\sigma}{\sqrt{n}}¤`)],
      ["The population", "Defaults per client, in %. Very skewed: μ = 0.57, σ = 0.919.", F.cols([["0", 68, "68"], ["1", 12, "12"], ["2", 15, "15"], ["3", 5, "5"]], { h: 130 })],
      ["Means of samples of 80", "In %. Almost a bell around 0.57, SE = **0.103**.", F.cols([[".27", .36, ""], [".35", 2.68, "3"], [".43", 13.22, "13"], [".51", 25.55, "26"], [".59", 27.05, "27"], [".67", 21.18, "21"], [".75", 7.6, "8"], [".83", 2.04, "2"], [".91", .32, ""]], { h: 130, tight: 1 })],
      ["Central limit theorem", "Large random sample: x̄ is nearly normal, **whatever the population**. The data itself does not become normal.", F.plot({ x: [-4, 4], y: [0, .92], c: [{ f: bell(0, .5), l: "n = 100", at: .5, dy: -8 }, { f: bell(0, 1), l: "n = 25", at: 1.4, dy: -8 }], tx: [[0, "μ"]], h: 140, xl: "x̄" })],
      ["Margin of error", "1,000 people, 50% yes: **± 3.1 points** at 95%. It measures chance, never bias.", F.fx(R`¤1.96\times\sqrt{\dfrac{p(1-p)}{n}}¤`)]
    ] },
    { ch: "fakestats-5", s: "Samples", t: "Random samples and selection bias", c: [
      ["Three random methods", "", F.svg(292, 104, row(16, "Simple", [1, 2, 7, 11, 13]) + row(52, "Systematic", [1, 4, 7, 10, 13]) + row(88, "Stratified", [1, 3, 5, 8, 10, 14]), "Simple, systematic and stratified sampling")],
      ["How to draw", "", F.tab(null, [["Simple", "same chance for everyone"], ["Systematic", "random start, then one in k = N ÷ n"], ["Stratified", "a random draw in each group"]])],
      ["Where does the bias appear?", "", F.tab(["Step", "Bias"], [["Not on the list", "undercoverage"], ["Volunteers", "self-selection"], ["No answer", "nonresponse"], ["Not the truth", "response bias"], ["Left the study", "attrition"], ["Only survivors seen", "survivorship"]])],
      ["Never take the top of the list", "Mean revenue of 5,012 companies, in millions.", F.bar([["All", 31.2, "31.2"], ["80 largest", 482, "482"]])],
      ["Size does not repair a bias", "Share of women among employees.", F.bar([["All 88,082", 53.5, "53.5%"], ["Random sample", 53.2, "53.2%"], ["66,227 full time", 48, "48.0%"]], { max: 60 })],
      ["Criticise a sample", "", F.flow(["Population?", "Who is missing?", "Too high or too low?", "Name the bias"])]
    ] },
    { ch: "fakestats-6", s: "Excel", t: "The Excel case study", c: [
      ["Method", "", F.flow(["Look", "Type", "Clean", "Describe", "Compare", "Conclude"])],
      ["The type decides", "", F.tab(["Variable", "Table", "Graph"], [["Qualitative", "count", "bars, pie"], ["Discrete", "count of each value", "bars"], ["Continuous", "grouped classes", "histogram, boxplot"]])],
      ["Pivot table", "", F.ul(["Rows: the variable", "Values: **Count**, not Sum", "Show Values As: % of row or column", "**Average** for a conditional mean"])],
      ["Compare inside the groups", "Clients with at least one default. Each group must add up to 100%.", F.bar([["Savings", 23.5, "23.5%"], ["No savings", 61.5, "61.5%"]], { max: 100 })],
      ["Skewed capital", "Number of clients by class of 50,000: a long tail on the right.", F.cols([["0", 22], ["50", 15], ["100", 1], ["150", 2], ["200", 3], ["250", 3], ["300", 1]], { h: 130, tight: 1 })],
      ["Functions", "", F.tab(null, [["Quartiles", "QUARTILE.INC"], ["Mean with a condition", "AVERAGEIF"], ["Weighted mean", "SUMPRODUCT ÷ SUM"], ["Geometric mean", "GEOMEAN of 1 + r, then − 1"], ["Random sample", "RAND, paste as values, sort"]])],
      ["Conclusion", "", F.flow(["Number", "Meaning", "Limit"])]
    ] }
  ] } });
