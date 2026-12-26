/* Carte mentale : Quantitative Methods for Economics and Finance */
CARTE.add("quantfin", F => { const R = String.raw, bell = (m, s) => x => Math.exp(-((x - m) ** 2) / (2 * s * s)) / (s * Math.sqrt(2 * Math.PI));
const line = (n, a, o) => { o = o || {}; const X = i => 20 + i * 252 / n; return F.svg(292, 78, '<path class="cm-ax" d="M10 48H284"/>' + Array.from({ length: n + 1 }, (_, i) => '<path class="cm-ax" d="M' + X(i) + ' 43v10"/><text class="cm-mu" text-anchor="middle" x="' + X(i) + '" y="68">' + (o.l ? o.l[i] : i) + "</text>" + (a[i] ? '<text class="cm-b" text-anchor="middle" x="' + X(i) + '" y="16">' + a[i] + '</text><path class="cm-ln" d="M' + X(i) + ' 22V38"/><path class="cm-ah" d="M' + (X(i) - 4) + " 34h8l-4 8z" + '"/>' : "")).join(""), "Timeline") };
return {
  sub: "First describe uncertainty, then turn rates into totals, then give money a date.",
  b: [
    { ch: "quantfin-1", s: "Experiments, E(X)", t: "Random experiments and expected value", c: [
      ["Words", "", F.tab(null, [["Sample space S", "all the outcomes"], ["Event", "a subset of S"], ["Exclusive", "A ∩ B = ∅"], ["Exhaustive", "the union is S"]])],
      ["Sets", "∪ = or · ∩ = and · A′ = not A", F.venn(["A", "A only"], ["B", "B only"], "A ∩ B")],
      ["De Morgan", "The prime turns “or” into “and”.", F.fx(R`¤(A\cup B)'=A'\cap B'¤`, R`¤(A\cap B)'=A'\cup B'¤`)],
      ["Three axioms", "", F.steps(["P(A) ≥ 0", "P(S) = 1", "Exclusive events: P(A ∪ B) = P(A) + P(B)"])],
      ["Three approaches", "", F.tree("Probability", [["Subjective", "personal judgement"], ["Frequentist", "many trials"], ["Classical", "equally likely outcomes"]])],
      ["Expected value", "The weighted average. Sales of 10,000, 5,000 or 1,000, each with probability ⅓: **$5,333.33**.", F.cols([["1,000", 1000, "$1,000"], ["5,000", 5000, "$5,000"], ["E(X)", 5333.33, "$5,333", 2], ["10,000", 10000, "$10,000"]], { h: 140 })],
      ["Linearity", "", F.fx(R`¤E(aX+cY+b)=a\,E(X)+c\,E(Y)+b¤`)]
    ] },
    { ch: "quantfin-2", s: "Distributions, risk", t: "Probability distributions and risk", c: [
      ["Three levels of uncertainty", "", F.tab(["", "Outcomes", "Probab."], [["Risk", "known", "known"], ["Knightian", "known", "unknown"], ["Radical", "unknown", "unknown"]])],
      ["pmf: f(x) = P(X = x)", "VR-cade, customers a day. μ = 3.2.", F.cols([["0", .05, ".05"], ["1", .05, ".05"], ["2", .15, ".15"], ["3", .3, ".30"], ["4", .3, ".30"], ["5", .15, ".15"]], { h: 140 })],
      ["CDF: F(x) = P(X ≤ x)", "A staircase from 0 to 1.", F.plot({ x: [0, 6], y: [0, 1.08], c: [{ pts: [[0, .05], [1, .05], [1, .1], [2, .1], [2, .25], [3, .25], [3, .55], [4, .55], [4, .85], [5, .85], [5, 1], [6, 1]] }], tx: [1, 2, 3, 4, 5].map(v => [v, v]), ty: [[.55, ".55"], [1, "1"]], h: 150, xl: "x", yl: "F(x)" })],
      ["Which value of F?", "", F.tab(["You want", "Use"], [["P(X ≤ a)", "F(a)"], ["P(X &gt; a)", "1 − F(a)"], ["P(a &lt; X ≤ b)", "F(b) − F(a)"], ["P(X &lt; 3)", "F(2), whole numbers"]])],
      ["Variance = risk", "σ has the unit of X; the variance has the squared unit.", F.fx(R`¤Var(X)=E(X^2)-\mu^2¤`, R`¤\sigma=\sqrt{Var(X)}¤`)],
      ["Method", "VR-cade: 11.9 − 3.2² = 1.66, so σ ≈ 1.29.", F.flow(["Σ x f(x)", "Σ x² f(x)", "− μ²", "√"])]
    ] },
    { ch: "quantfin-3", s: "Bayes", t: "Conditional probability and Bayes", c: [
      ["Addition law", "The overlap was counted twice.", F.fx(R`¤P(A\cup B)=P(A)+P(B)-P(A\cap B)¤`)],
      ["Conditional probability", "Knowing B shrinks the world to B.", F.fx(R`¤P(A\mid B)=\dfrac{P(A\cap B)}{P(B)}¤`)],
      ["Tree: the Covid test", "Multiply **along** a branch, add **between** branches.", F.svg(292, 168, '<path class="cm-ln" d="M26 84L92 42M26 84L92 126M126 42L192 20M126 42L192 62M126 126L192 106M126 126L192 148"/><circle class="cm-bx" cx="20" cy="84" r="7"/>' + [[109, 42, "D"], [109, 126, "D′"], [205, 20, "T"], [205, 62, "T′"], [205, 106, "T"], [205, 148, "T′"]].map(n => '<circle class="cm-bx" cx="' + n[0] + '" cy="' + n[1] + '" r="13"/><text x="' + n[0] + '" y="' + (n[1] + 4) + '" text-anchor="middle" class="cm-b">' + n[2] + "</text>").join("") + '<text x="44" y="54">0.08</text><text x="44" y="122">0.92</text><text x="146" y="20">0.95</text><text x="146" y="66">0.05</text><text x="146" y="104">0.03</text><text x="146" y="151">0.97</text><text class="cm-b" x="224" y="24">0.0760</text><text x="224" y="66">0.0040</text><text class="cm-b" x="224" y="110">0.0276</text><text x="224" y="152">0.8924</text>', "Probability tree of the test")],
      ["Total probability", "Add the branches that end in T: 0.076 + 0.0276 = **0.1036**.", F.fx(R`¤P(T)=P(T|D)P(D)+P(T|D')P(D')¤`)],
      ["Bayes reverses the condition", "0.076 ÷ 0.1036: **73%** ill after a positive test, not 95%.", F.fx(R`¤P(D\mid T)=\dfrac{P(T\mid D)\,P(D)}{P(T)}¤`) + F.share([["ill", 73], ["healthy", 27]])],
      ["Exclusive ≠ independent", "", F.vs(["Exclusive", ["never together", "P(A ∩ B) = 0", "hit / failure"]], ["Independent", ["no information", "P(A ∩ B) = P(A) P(B)", "two coin tosses"]])],
      ["Updating", "", F.flow(["Prior P(D)", "observe T", "Posterior P(D | T)"])]
    ] },
    { ch: "quantfin-4", s: "Binomial", t: "Counting and the binomial distribution", c: [
      ["Which count?", "", F.tab(["Situation", "Tool"], [["several stages", "n₁ × n₂ × …"], ["choose r among n", "nCr"], ["all the subsets", "2ⁿ"]])],
      ["Combination", "Order does not matter. 2 defective among 5: 5C2 = **10**.", F.fx(R`¤{}_nC_r=\dfrac{n!}{r!\,(n-r)!}¤`)],
      ["Pascal’s triangle", "Each number is the sum of the two above: it gives every nCr.", F.svg(292, 132, [0, 1, 2, 3, 4, 5].map(n => { let c = 1; return Array.from({ length: n + 1 }, (_, r) => { if (r) c = c * (n - r + 1) / r; const x = 146 + (r - n / 2) * 44; return (n === 5 && r === 2 ? '<circle class="cm-bx" cx="' + x + '" cy="' + (n * 23 + 11) + '" r="12"/>' : "") + '<text class="cm-b" text-anchor="middle" x="' + x + '" y="' + (n * 23 + 15) + '">' + Math.round(c) + "</text>" }).join("") }).join(""), "Pascal's triangle, 5C2 = 10 circled")],
      ["Is it binomial?", "", F.ul(["fixed number of trials n", "two outcomes", "same p each time", "independent trials"])],
      ["Binomial formula", "", F.fx(R`¤P(X=x)={}_nC_x\,p^x q^{n-x}¤`, R`¤E(X)=np\qquad\sigma=\sqrt{npq}¤`)],
      ["Ten printers, 5% defective", "E(X) = 0.5 printer, σ ≈ 0.69.", F.cols([["0", .5987, ".599"], ["1", .3151, ".315"], ["2", .0746, ".075"], ["3 +", .0115, ".012", 2]], { h: 145 })],
      ["Use the complement", "", F.tab(null, [["At least one", "1 − qⁿ"], ["More than 2", "1 − f(0) − f(1) − f(2)"]])]
    ] },
    { ch: "quantfin-5", s: "Two variables", t: "Covariance and correlation", c: [
      ["Joint table", "E!Coffee!: purchases X, satisfaction Y. Cells = joint, totals = **marginal**.", F.tab(["Y \\ X", "0", "1", "2", "3", "f(y)"], [["1", ".08", ".05", ".04", "0", "**.17**"], ["2", ".03", ".10", ".12", ".05", "**.30**"], ["3", ".02", ".14", ".22", ".15", "**.53**"], ["f(x)", "**.13**", "**.29**", "**.38**", "**.20**", "1"]])],
      ["Conditional", "Cell ÷ total of its line: 0.15 ÷ 0.53 = 0.283."],
      ["Buy more when satisfied?", "E(X | Y = y). The average of these averages is E(X) = 1.65.", F.cols([["Y = 1", .7647, "0.76"], ["Y = 2", 1.6333, "1.63"], ["Y = 3", 1.9434, "1.94"]], { h: 135 })],
      ["Covariance, correlation", "Here 4.2 − 1.65 × 2.36 = 0.306 and **ρ = 0.43**.", F.fx(R`¤Cov=E(XY)-\mu_X\mu_Y¤`, R`¤\rho=\dfrac{Cov(X,Y)}{\sigma_X\,\sigma_Y}¤`)],
      ["Reading ρ", "", F.svg(292, 96, [["ρ ≈ −1", i => 62 - i * 5.4 + 0], ["ρ ≈ 0", i => [40, 16, 58, 30, 62, 20, 50, 34, 14, 44][i]], ["ρ ≈ +1", i => 12 + i * 5.4]].map((g, k) => '<path class="cm-ax" d="M' + (8 + k * 98) + ' 6V74H' + (92 + k * 98) + '"/>' + Array.from({ length: 10 }, (_, i) => '<circle style="fill:var(--p1)" r="3.2" cx="' + (16 + k * 98 + i * 7.6) + '" cy="' + (74 - g[1](i) + (k === 1 ? 0 : [3, -4, 2, -2, 4, -3, 1, -4, 3, -1][i]) - 2) + '"/>').join("") + '<text text-anchor="middle" class="cm-b" x="' + (50 + k * 98) + '" y="91">' + g[0] + "</text>").join(""), "Three scatter plots, illustrative points") + '<p class="cm-note">Invented points, to show the shapes.</p>'],
      ["Independence", "Every cell = product of its margins. **One** wrong cell is enough to say no."],
      ["Two traps", "", F.ul(["Correlation is **not** causation", "ρ = 0 does **not** mean independent"])]
    ] },
    { ch: "quantfin-6", s: "Integrals", t: "From rates to totals: integrals", c: [
      ["Rate → total", "", F.flow(["€ per day", "∫", "total €"]) + '<p style="margin-top:6px">A derivative undoes an integral.</p>'],
      ["An area under the curve", "Revenue f(t) = 1 + t/2, in € thousand per day. After 5 days: **11.25**.", F.plot({ x: [0, 6], y: [0, 4.4], area: [{ f: t => 1 + t / 2, d: [0, 5] }], c: [{ f: t => 1 + t / 2, l: "1 + t/2" }], tx: [[5, "5"]], ty: [[1, "1"]], lb: [[2.9, .9, "11.25"]], xl: "days", h: 160 })],
      ["Rules (+ C)", "", F.tab(["f(x)", "∫ f(x) dx"], [["k", "kx"], [R`¤x^a¤`, R`¤\frac{x^{a+1}}{a+1}¤`], [R`¤1/x¤`, R`¤\ln x¤`], [R`¤e^{ax}¤`, R`¤e^{ax}/a¤`]])],
      ["Definite integral", "A number. Negative when the curve is below the axis.", F.fx(R`¤\int_a^b f(x)\,dx=F(b)-F(a)¤`)],
      ["Finding C", "Use one known point. Marginal cost 2q, fixed cost €1,000: F(q) = q² + 1,000. Careful: e⁰ = 1."],
      ["Average rate", "", F.fx(R`¤\dfrac{1}{b-a}\int_a^b f(x)\,dx¤`)],
      ["Improper integral", "Infinite bound: take the limit.", F.plot({ x: [0, 3], y: [0, 5.4], area: [{ f: x => 5 * Math.exp(-2 * x), d: [0, 3] }], c: [{ f: x => 5 * Math.exp(-2 * x) }], ty: [[5, "5"]], lb: [[1.4, 1.5, "area = 2.5"]], h: 135, xl: "x → ∞" })]
    ] },
    { ch: "quantfin-7", s: "Continuous variables", t: "Continuous variables and moments", c: [
      ["Density, not probability", "P(X = x) = 0. The probability is an **area**, and f(x) = F′(x).", F.fx(R`¤P(a<X\le b)=\int_a^b f(x)\,dx¤`)],
      ["Uniform U(a, b)", "Delivery between 1 and 2 PM: E = 1.5, σ ≈ 17 min.", F.plot({ x: [.6, 2.4], y: [0, 1.5], area: [{ f: () => 1, d: [1, 1.5] }], c: [{ pts: [[.6, 0], [1, 0], [1, 1], [2, 1], [2, 0], [2.4, 0]] }], tx: [[1, "1"], [1.5, "1.5"], [2, "2"]], ty: [[1, "1"]], lb: [[1.25, .45, "0.5"]], h: 130 }) + F.fx(R`¤E=\frac{a+b}{2}\quad Var=\frac{(b-a)^2}{12}¤`)],
      ["Normal N(μ, σ²)", "Profit: μ = $10,000, σ = $2,000. About 68% within one σ, 95% within two.", F.plot({ x: [3, 17], y: [0, .23], area: [{ f: bell(10, 2), d: [6, 14] }, { f: bell(10, 2), d: [8, 12] }], c: [{ f: bell(10, 2) }], tx: [[6, "6k"], [8, "8k"], [10, "10k"], [12, "12k"], [14, "14k"]], lb: [[10, .08, "68%"]], h: 150 })],
      ["Four moments", "", F.tab(["", "It describes"], [["1 Mean", "location"], ["2 Variance", "width, risk"], ["3 Skewness", "asymmetry"], ["4 Kurtosis", "tails"]])],
      ["Skewness", "Positive: long right tail. Symmetric: 0.", F.plot({ x: [0, 10], y: [0, .34], c: [{ f: x => x * Math.exp(-x / 1.5) / 2.25 * 1.1, l: "skewed right", at: 2.4, dy: -10 }, { f: bell(6.4, 1.5), l: "symmetric", at: 7.2, dy: -8 }], h: 140 })],
      ["The normal’s family", "", F.tab(null, [["Student’s t", "fatter tails; skewness 0"], ["χ²", "sum of v squared N(0,1); E = v, Var = 2v"], ["F", "ratio of two χ² ÷ v; skewed right"]])]
    ] },
    { ch: "quantfin-8", s: "Time value", t: "Time value of money", c: [
      ["Money has a date", "Compound to go forward, discount to come back.", F.svg(292, 104, '<path class="cm-ax" d="M20 58H272"/><circle class="cm-pt" cx="30" cy="58" r="5"/><circle class="cm-pt" cx="262" cy="58" r="5"/><path class="cm-ln" d="M36 48C90 14 200 14 252 46"/><path class="cm-ah" d="M247 39l10 10-13 1z"/><path class="cm-ln" d="M256 68C200 100 90 100 40 70"/><path class="cm-ah" d="M45 77L35 67l13-1z"/><text class="cm-b" text-anchor="middle" x="146" y="17">× (1 + r/m)ᴺ</text><text class="cm-b" text-anchor="middle" x="146" y="86">÷ (1 + r/m)ᴺ</text><text class="cm-b" x="8" y="49">PV</text><text class="cm-b" x="266" y="49">FV</text>', "From present value to future value and back")],
      ["Symbols", "", F.tab(null, [["r", "nominal annual rate"], ["m", "periods per year"], ["r/m", "rate per period"], ["N = mT", "number of periods"]])],
      ["Simple or compound", "$100 at 5%: interest on interest makes the curve bend.", F.plot({ x: [0, 40], y: [100, 740], c: [{ f: t => 100 + 5 * t, l: "simple", at: 31, dy: -8, k: 2 }, { f: t => 100 * 1.05 ** t, l: "compound", at: 17, dy: -30, k: 1 }], tx: [[10, "10"], [20, "20"], [30, "30"]], ty: [[100, "100"], [700, "700"]], xl: "years", h: 165 })],
      ["Compound more often", "$1 at 5% after one year. The gain has a limit.", F.tab(["m", "FV"], [["1", "$1.050000"], ["4", "$1.050945"], ["12", "$1.051162"], ["∞", "$1.051271 = e⁰·⁰⁵"]])],
      ["Continuous compounding", "", F.fx(R`¤FV=PV\,e^{rT}¤`)],
      ["Finding the rate", "€1,000 to €1,080 in two years: 3.92%.", F.fx(R`¤r=\left(\dfrac{FV}{PV}\right)^{1/T}-1¤`)],
      ["Rule", "Never add amounts of different dates. Bring them to the same date first."]
    ] },
    { ch: "quantfin-9", s: "Cash flows", t: "Streams of cash flows", c: [
      ["Ordinary annuity", "Equal and regular, from **t = 1**. 10 × $100 at 3%: $853.02.", line(4, [0, "CF", "CF", "CF", "CF"]) + F.fx(R`¤PV=\dfrac{CF}{r_p}\left[1-(1+r_p)^{-N}\right]¤`)],
      ["Annuity due", "From **today**. Same stream: $878.61.", line(4, ["CF", "CF", "CF", "CF", 0]) + '<p>PV = CF + annuity of N − 1 payments</p>'],
      ["Perpetuity", "Never ends. $2 a quarter at 10%: $80.", line(4, [0, "CF", "CF", "CF", "CF"], { l: [0, 1, 2, 3, "→ ∞"] }) + F.fx(R`¤PV=\dfrac{CF}{r_p}¤`)],
      ["Growing perpetuity", "Growth g below r.", F.fx(R`¤PV=\dfrac{CF_1}{r-g}¤`)],
      ["Future value of an annuity", "€100 a month, 5 years, 3%: €6,464.67.", F.fx(R`¤FV=\dfrac{CF}{r_p}\left[(1+r_p)^N-1\right]¤`) + F.share([["paid in: €6,000", 6000, " "], ["interest: €464.67", 464.67, " "]])],
      ["Which stream is it?", "", F.tree("Draw the timeline", [["Irregular", "discount one by one"], ["Equal, from t = 1", "annuity"], ["Equal, from t = 0", "annuity due"], ["Forever", "perpetuity"]])],
      ["Traps", "", F.ul(["t = 1 is the **end** of period 1", "first payment in year 5: CF/r is at year 4", "monthly: r/12 and 12T"])]
    ] },
    { ch: "quantfin-10", s: "Loans", t: "Loans, savings and amortization", c: [
      ["Compare with the EAR", "Loan: lowest. Savings: highest. In France: TAEG.", F.fx(R`¤EAR=\left(1+\tfrac{r}{m}\right)^m-1¤`) + F.tab(["5% nominal", "EAR"], [["Monthly", "5.12%"], ["Quarterly ✓ loan", "5.09%"]])],
      ["Each payment has two parts", "", F.steps(["Interest = balance × r/m", "Principal = payment − interest", "New balance = balance − principal"])],
      ["Interest falls, principal rises", "$10,000 at 5%, 16 quarterly payments of $693.47.", (() => { let b = 10000, s = ""; for (let i = 0; i < 16; i++) { const n = b * .0125, H = 120, h1 = n / 693.47 * H, x = 10 + i * 17; s += '<rect x="' + x + '" y="' + (6) + '" width="15" height="' + (h1 - 1).toFixed(1) + '" style="fill:var(--p2)"/><rect x="' + x + '" y="' + (6 + h1 + 1).toFixed(1) + '" width="15" height="' + (H - h1 - 1).toFixed(1) + '" style="fill:var(--p1)"/>'; b -= 693.47 - n } return F.svg(292, 160, s + '<text class="cm-mu" x="10" y="140">payment 1</text><text class="cm-mu" x="280" y="140" text-anchor="end">16</text><rect x="62" y="147" width="10" height="10" rx="2" style="fill:var(--p2)"/><text x="77" y="156">interest</text><rect x="150" y="147" width="10" height="10" rx="2" style="fill:var(--p1)"/><text x="165" y="156">principal</text>', "Interest and principal in each payment") })()],
      ["The balance falls faster", "", F.plot({ x: [0, 16], y: [0, 10.8], c: [{ f: n => 10 * 1.0125 ** n - .69347 * (1.0125 ** n - 1) / .0125, l: "balance", at: 7, dy: -8 }], tx: [[4, "4"], [8, "8"], [12, "12"], [16, "16"]], ty: [[10, "10k"], [5, "5k"]], xl: "quarters", h: 145 })],
      ["Find the missing element", "", F.tab(null, [["PV", "annuity formula"], ["CF", R`¤\dfrac{PV\,r_p}{1-(1+r_p)^{-N}}¤`], ["N", "logarithm, always **round up**"], ["r", "computer"]])],
      ["Two wrong comparisons", "", F.ul(["adding up the interest", "3 monthly payments ≠ 1 quarterly payment"])]
    ] }
  ] } });
