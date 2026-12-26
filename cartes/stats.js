/* Carte mentale : Inferential Statistics */
CARTE.add("stats", F => { const R = String.raw, bell = (m, s) => x => Math.exp(-((x - m) ** 2) / (2 * s * s)) / (s * Math.sqrt(2 * Math.PI)), z = bell(0, 1);
/* histogramme : barres collées, bornes des classes sur l'axe */
const hist = (e, v) => { const w = 252 / v.length, m = Math.max(...v), H = 104; return F.svg(292, 146, v.map((n, i) => { const h = n / m * H; return '<rect style="fill:var(--p1)" x="' + (21 + i * w) + '" y="' + (120 - h).toFixed(1) + '" width="' + (w - 1.5) + '" height="' + h.toFixed(1) + '"/><text class="cm-b" text-anchor="middle" x="' + (20 + (i + .5) * w) + '" y="' + (115 - h).toFixed(1) + '">' + n + "</text>" }).join("") + '<path class="cm-ax" d="M14 120H278"/>' + e.map((t, i) => '<text text-anchor="middle" x="' + (20 + i * w) + '" y="136">' + t + "</text>").join(""), "Histogram of the age of 20 students") };
/* intervalles sur un axe : [libellé, min, max, texte] et une valeur de référence */
const ints = (a, lo, hi, ref, rl) => { const X = v => 14 + (v - lo) / (hi - lo) * 264, h = 36, B = 20 + a.length * h; return F.svg(292, B + 22, '<path class="cm-gd" d="M' + X(ref).toFixed(1) + " 8V" + B + '"/><path class="cm-ax" d="M10 ' + B + 'H284"/><text class="cm-b" text-anchor="middle" x="' + X(ref).toFixed(1) + '" y="' + (B + 15) + '">' + rl + "</text>" + a.map((r, i) => { const y = 34 + i * h, x1 = X(r[1]), x2 = X(r[2]); return '<path class="cm-ln" d="M' + x1.toFixed(1) + " " + y + "H" + x2.toFixed(1) + "M" + x1.toFixed(1) + " " + (y - 5) + "v10M" + x2.toFixed(1) + " " + (y - 5) + 'v10"/><circle class="cm-pt" cx="' + ((x1 + x2) / 2).toFixed(1) + '" cy="' + y + '" r="4"/><text style="paint-order:stroke;stroke:var(--surface);stroke-width:5px" text-anchor="middle" x="' + ((x1 + x2) / 2).toFixed(1) + '" y="' + (y - 9) + '">' + r[0] + "</text>" }).join(""), "Confidence intervals") };
return {
  sub: "One random sample, two questions: how good is the estimate, and are two variables linked?",
  b: [
    { ch: "stats-0", s: "One variable", t: "Describing one variable", c: [
      ["Population or sample?", "The parameter is fixed and unknown. The statistic is known, but changes with the sample.", F.tab(["", "Parameter", "Statistic"], [["Size", "N", "n"], ["Mean", "μ", "x̄"], ["Std deviation", "σ", "s"], ["Proportion", "π", "p"]])],
      ["Types of variables", "", F.tree("Variable", [["Nominal", "words, no order: eye colour"], ["Ordinal", "ranked words: satisfaction"], ["Discrete", "counted: children"], ["Continuous", "measured: weight"]])],
      ["Which graph?", "", F.tab(null, [["Categorical", "bar or pie chart"], ["Discrete", "bar chart, values in order"], ["Continuous", "histogram, no gap"], ["Two categorical", "side-by-side bars"]])],
      ["Histogram", "Age of 20 students. Last class: 2 ÷ 20 = 10%.", hist(["10", "20", "30", "40", "50", "60"], [3, 6, 5, 4, 2])],
      ["Mean and dispersion", "For a sample, divide by **n − 1**.", F.fx(R`¤\bar x=\dfrac{\sum x_i}{n}\qquad s^2=\dfrac{\sum (x_i-\bar x)^2}{n-1}¤`)],
      ["Quartiles", "IQR = 57 − 30 = **27**. Extreme values do not change it.", F.svg(292, 74, (() => { const X = v => 14 + (v - 10) / 62 * 264; return '<path class="cm-ln" d="M' + X(12) + " 30H" + X(30) + "M" + X(57) + " 30H" + X(70) + "M" + X(12) + " 22v16M" + X(70) + ' 22v16"/><rect class="cm-bx" x="' + X(30) + '" y="14" width="' + (X(57) - X(30)) + '" height="32"/><path class="cm-ln" d="M' + X(45) + ' 14v32"/>' + [[12, "12"], [30, "Q₁ 30"], [45, "Q₂ 45"], [57, "Q₃ 57"], [70, "70"]].map(t => '<text text-anchor="middle" x="' + X(t[0]) + '" y="64">' + t[1] + "</text>").join("") })(), "Box plot: 12, 30, 45, 57, 70")],
      ["Trap: codes", "1 = car, 2 = bus, 3 = walk: the average means **nothing**. For a 0/1 variable, the average is a proportion."]
    ] },
    { ch: "stats-1", s: "Normal distribution", t: "The normal distribution", c: [
      ["Empirical rules", "Scores N(13, 2).", F.plot({ x: [5, 21], y: [0, .23], area: [{ f: bell(13, 2), d: [9, 17] }, { f: bell(13, 2), d: [11, 15] }], c: [{ f: bell(13, 2) }], tx: [[7, "7"], [9, "9"], [11, "11"], [13, "13"], [15, "15"], [17, "17"], [19, "19"]], lb: [[13, .08, "68%"]], h: 145 }) + F.tab(null, [["μ ± 1σ", "68%"], ["μ ± 2σ", "95%"], ["μ ± 3σ", "99.7%"]])],
      ["μ and σ", "μ moves the curve, σ flattens it.", F.plot({ x: [-5, 9], y: [0, .46], c: [{ f: bell(0, 1), l: "σ = 1", at: .7, dy: -4 }, { f: bell(2, 2.2), l: "larger σ", at: 4.2, dy: -8 }], tx: [[0, "μ₁"], [2, "μ₂"]], h: 135 })],
      ["Standardize", "Number of standard deviations from the mean. N(100, 50), X = 200: z = **2**.", F.fx(R`¤Z=\dfrac{X-\mu}{\sigma}\qquad X=\mu+z\sigma¤`)],
      ["The table of the course", "Area from the **mean to z**, here for z = 1.96.", F.plot({ x: [-3.2, 3.2], y: [0, .44], area: [{ f: z, d: [0, 1.96] }], c: [{ f: z }], tx: [[0, "0"], [1.96, "1.96"]], lb: [[.8, .13, "0.4750"]], h: 140 }) + F.tab(["You want (z &gt; 0)", "Use"], [["P(Z &lt; z)", "0.5 + table"], ["P(Z &gt; z)", "0.5 − table"], ["P(−z &lt; Z &lt; z)", "2 × table"]])],
      ["From a probability to X", "Grades N(70, 10), middle 95%: 50.4 to 89.6.", F.flow(["draw", "area from the mean", "read z", "μ + zσ"]) + F.tab(["Middle", "90%", "95%", "99%"], [["z", "1.645", "1.96", "2.576"]])],
      ["Combine normal variables", "Add the **variances**, never the standard deviations.", F.tab(["", "Mean", "Variance"], [["aX + b", "aμ + b", "a²σ²"], ["X + Y", "μ<sub>X</sub> + μ<sub>Y</sub>", "σ²<sub>X</sub> + σ²<sub>Y</sub>"], ["X − Y", "μ<sub>X</sub> − μ<sub>Y</sub>", "σ²<sub>X</sub> + σ²<sub>Y</sub>"], ["Sum of n", "nμ", "nσ²"]]) + '<p class="cm-note">X and Y independent.</p>'],
      ["2X is not X₁ + X₂", "Grades N(70, 10): standard deviation of", F.bar([["2X", 20, "20"], ["X₁ + X₂", 14.14, "14.14"]])]
    ] },
    { ch: "stats-2", s: "Sampling distributions", t: "Sampling distributions", c: [
      ["x̄ is random", "Another sample, another x̄. On average, it is right.", F.fx(R`¤E(\bar x)=\mu\qquad \sigma_{\bar x}=\dfrac{\sigma}{\sqrt n}¤`)],
      ["One man or the mean of 10?", "Helmets N(6, 1), in inches. Below 7: 84.13% of the men, 99.92% of the means.", F.plot({ x: [3, 9], y: [0, 1.42], c: [{ f: bell(6, 1), l: "one man", at: 7.1, dy: -6 }, { f: bell(6, .3162), l: "mean of 10", at: 6.25, dy: -6 }], tx: [[4, "4"], [5, "5"], [6, "6"], [7, "7"], [8, "8"]], h: 165 })],
      ["Which standard deviation?", "", F.tab(["Question about", "Centre", "Std dev."], [["one individual", "μ", "σ"], ["a total of n", "nμ", "σ√n"], ["a mean x̄", "μ", "σ ÷ √n"], ["a proportion p", "π", R`¤\sqrt{\frac{\pi(1-\pi)}{n}}¤`]])],
      ["Central Limit Theorem", "It is about **x̄**, not about the data.", F.tab(["Population", "Shape of x̄"], [["normal", "normal, any n"], ["other, n ≥ 30", "≈ normal"], ["other, n &lt; 30", "unknown"]])],
      ["Precision costs a lot", "To divide the standard error by 2, multiply n by **4**.", F.plot({ x: [0, 100], y: [0, 1.1], c: [{ f: n => 2 / Math.sqrt(n), d: [4, 100] }], p: [[16, .5, "n = 16: 0.5", 1], [64, .25, "n = 64: 0.25", 1, -18, -9]], tx: [[16, "16"], [64, "64"]], xl: "n", yl: "σ ÷ √n, σ = 2", h: 150 })],
      ["Interval that contains x̄", "Chocolate N(5.2, 2), n = 16, 90%: 4.38 to 6.02 kg.", F.fx(R`¤\mu\pm z\,\dfrac{\sigma}{\sqrt n}¤`)],
      ["Sample proportion", "Normal if nπ ≥ 5 and n(1 − π) ≥ 5. Write 0.24, not 24.", F.fx(R`¤Z=\dfrac{p-\pi}{\sqrt{\pi(1-\pi)/n}}¤`)]
    ] },
    { ch: "stats-3", s: "Confidence intervals", t: "Confidence intervals", c: [
      ["The logic is reversed", "", F.vs(["Chapter 2", ["μ is known", "where will x̄ fall?"]], ["Chapter 3", ["one x̄ is known", "where is μ?"]]) + F.flow(["estimate", "± critical value × standard error"])],
      ["What 95% means", "About 95% of the intervals built this way contain μ. Here, one misses it.", ints([["sample 1", 4, 10], ["sample 2", 5.5, 11.5], ["sample 3", 8.6, 14.6], ["sample 4", 3, 9]], 0, 16, 7.6, "μ") + '<p class="cm-note">Invented samples, to show the idea.</p>'],
      ["Mean, σ unknown", "Student’s t, df = n − 1. Normal population or n ≥ 30.", F.fx(R`¤\bar x\pm t_{\alpha/2,\,n-1}\,\dfrac{s}{\sqrt n}¤`)],
      ["Read the t table", "The table gives **one** tail: column α/2.", F.tab(["", "Column", "df = 7", "df = 35"], [["90%", "0.05", "1.8946", "1.6896"], ["95%", "0.025", "2.3646", "2.0301"], ["99%", "0.005", "3.4995", "2.7238"]])],
      ["Proportion: z, never t", "20 yes out of 50, 95%: 26.4% to 53.6%.", F.fx(R`¤p\pm z_{\alpha/2}\sqrt{\dfrac{p(1-p)}{n}}¤`)],
      ["What makes it wider?", "", F.tab(null, [["confidence ↑", "wider"], ["s ↑", "wider"], ["n ↑", "narrower"], ["x̄ changes", "same width"]])],
      ["Decide with the interval", "Tires graded 200: 200 is **inside**, so we cannot accuse the manufacturer.", ints([["187.16 to 208.44", 187.16, 208.44]], 182, 214, 200, "200")]
    ] },
    { ch: "stats-4", s: "Comparing means", t: "Independence and comparison of means", c: [
      ["Choose the method", "", F.tree("Types of X and Y", [["Group × number", "compare the means"], ["Group × group", "chi-square"], ["Number × number", "correlation, regression"]])],
      ["Always two levels", "Two sample means are almost never equal: is it chance?", F.flow(["link in the sample", "link in the population?"])],
      ["Which samples?", "", F.vs(["Independent", ["two different groups", "50 Big Macs, 50 Whoppers", "difference of the means"]], ["Paired", ["same individuals twice", "11 cars, tires A then B", "mean of the differences"]])],
      ["Interval of μ₁ − μ₂", "Equal variances: pooled variance, df = n₁ + n₂ − 2.", F.fx(R`¤(\bar x_1-\bar x_2)\pm t\times SE¤`, R`¤s_p^2=\dfrac{(n_1-1)s_1^2+(n_2-1)s_2^2}{n_1+n_2-2}¤`, R`¤SE=\sqrt{s_p^2\left(\tfrac1{n_1}+\tfrac1{n_2}\right)}¤`)],
      ["Different variances", "The df is given in the question.", F.fx(R`¤SE=\sqrt{\dfrac{s_1^2}{n_1}+\dfrac{s_2^2}{n_2}}¤`)],
      ["Look for zero", "", ints([["all negative: μ₁ &lt; μ₂", -8, -3], ["contains 0: no proof", -2.5, 3], ["all positive: μ₁ &gt; μ₂", 3, 8]], -10, 10, 0, "0")],
      ["Big Mac or Whopper?", "0.9 g more fat in the sample, but the interval goes from −0.24 to 2.04. **No proof** of a difference, which is not “equal”."]
    ] },
    { ch: "stats-5", s: "Chi-square", t: "Two categorical variables: chi-square", c: [
      ["First, percentages", "Satisfied customers by channel. Never compare raw frequencies.", F.bar([["Social media", 75, "75.0%"], ["Email", 63.3, "63.3%"], ["Search", 78.8, "78.8%"], ["All", 72.6, "72.6%"]], { max: 100 })],
      ["Expected frequencies", "What independence would give: 345 × 160 ÷ 475 = 116.21. Each at least 5.", F.fx(R`¤f_e=\dfrac{\text{row total}\times\text{column total}}{\text{grand total}}¤`)],
      ["Observed and expected", "Satisfied, then not satisfied.", F.tab(["", "Social", "Email", "Search"], [["f<sub>o</sub>", "120", "95", "130"], ["f<sub>e</sub>", "116.21", "108.95", "119.84"], ["f<sub>o</sub>", "40", "55", "35"], ["f<sub>e</sub>", "43.79", "41.05", "45.16"]])],
      ["The statistic", "Distance from independence, never negative.", F.fx(R`¤\chi^2=\sum\dfrac{(f_o-f_e)^2}{f_e}¤`, R`¤df=(r-1)(c-1)¤`)],
      ["Conclude", "df = 2, 95%: 10.12 &gt; 5.991, so the variables are **linked**.", F.plot({ x: [0, 12], y: [0, .56], area: [{ f: x => Math.exp(-x / 2) / 2, d: [5.991, 12], k: 2 }], c: [{ f: x => Math.exp(-x / 2) / 2 }], tx: [[5.991, "5.991"], [10.12, "10.12"]], lb: [[8, .09, "5%"]], xl: "χ²", h: 145 })],
      ["Critical values", "Here α is **not** divided by 2.", F.tab(["df", "90%", "95%", "99%"], [["1", "2.706", "3.841", "6.635"], ["2", "4.605", "5.991", "9.210"], ["4", "7.779", "9.488", "13.277"]])],
      ["What χ² does not say", "", F.ul(["the direction: read the percentages", "the strength: χ² grows with n"])]
    ] },
    { ch: "stats-6", s: "Regression", t: "Correlation and linear regression", c: [
      ["Start with the cloud", "Advertising X (€) and sales Y, 5 weeks.", F.plot({ x: [350, 860], y: [25, 85], c: [{ f: x => -1.4 + .094 * x, d: [400, 800], l: "Ŷ", at: 800, ly: 77, dy: -4 }], p: [[500, 45], [700, 65], [400, 38], [800, 75], [600, 52]], tx: [[400, "400"], [600, "600"], [800, "800"]], ty: [[40, "40"], [60, "60"], [80, "80"]], xl: "€", yl: "sales", h: 175 })],
      ["Covariance", "The sign gives the direction; the size depends on the units. Here 9,400 ÷ 4 = 2,350.", F.fx(R`¤Cov=\dfrac{\sum (x_i-\bar x)(y_i-\bar y)}{n-1}¤`)],
      ["Correlation r", "No unit, from −1 to 1. Here **0.992**. Near 0: no **linear** link.", F.fx(R`¤r=\dfrac{Cov(X,Y)}{s_X\,s_Y}¤`)],
      ["The line", "X explains, Y is explained. Least squares: smallest sum of squared residuals.", F.fx(R`¤\hat Y=b_0+b_1X¤`, R`¤b_1=\dfrac{Cov(X,Y)}{s_X^2}\qquad b_0=\bar y-b_1\bar x¤`)],
      ["Interpret Ŷ = −1.4 + 0.094X", "", F.tab(null, [["b₁", "€100 more brings 9.4 more sales on average"], ["b₀", "Y when X = 0, often meaningless"], ["residual", "Y − Ŷ = 45 − 45.6 = −0.6"]])],
      ["Quality: R²", "Share of the variation of sales explained by advertising.", F.fx(R`¤R^2=\dfrac{SSR}{SST}=1-\dfrac{V(e)}{V(Y)}=r^2¤`) + F.share([["explained", 98.4, "98.4%"], ["other factors", 1.6, "1.6%"]])],
      ["Traps", "", F.ul(["correlation is **not** causation", "no prediction outside the range of X", "a steep slope is not a strong link"])]
    ] },
    { ch: "stats-xl", s: "Excel", t: "Excel for statistics", c: [
      ["Build a pivot table", "", F.flow(["click in the data", "Insert", "PivotTable", "drag the fields"])],
      ["What goes in Values?", "", F.tab(["You want", "Values"], [["Distribution", "ID, Count"], ["Cross table", "ID, Count, then % of Row Total"], ["Means per group", "the variable, Average"]])],
      ["Trap: Sum by default", "Right-click &gt; Summarize Values By &gt; Count or Average."],
      ["Histogram", "", F.steps(["Right-click a value &gt; Group", "Start, end, interval", "PivotChart", "Gap Width 0%"])],
      ["Critical values", "NORM.S.DIST counts from −∞: subtract 0.5 to find the table of the course.", F.tab(null, [["z, 95%", "=NORM.S.INV(0.975)"], ["t, 95%", "=T.INV.2T(0.05, df)"], ["χ², 95%", "=CHISQ.INV.RT(0.05, df)"]])],
      ["Regression", "**Y first**, then X.", F.xl([["X", "Y"], [500, 45], [700, 65], [400, 38], [800, 75], [600, 52], ["=SLOPE(B2:B6, A2:A6)", 0.094], ["=RSQ(B2:B6, A2:A6)", 0.984]], ["B7", "B8"])]
    ] }
  ] } });
