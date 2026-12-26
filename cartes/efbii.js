/* Carte mentale : English for Business S2 (modules 2 et 3 ; à compléter quand les modules 1, 4 et la grammaire arrivent) */
CARTE.add("efbii", F => ({
  sub: "Find an idea, pitch it, turn it into a brand, launch it.",
  b: [
    { ch: "efbii-2", n: "Module 2 · Ideas", s: "Where ideas come from", t: "Where good ideas come from", c: [
      ["An idea is a network", "Steven Johnson: a **new combination** of existing elements, not a single “eureka” moment.", F.svg(292, 150, '<path class="cm-ln" d="M146 74L58 32M146 74L236 28M146 74L48 116M146 74L244 118M146 74L146 134M58 32L48 116M236 28L244 118"/>' + [[58, 32, "people"], [236, 28, "places"], [48, 116, "old parts"], [244, 118, "data"], [146, 134, "mistakes"]].map(n => '<rect class="cm-bx" x="' + (n[0] - 36) + '" y="' + (n[1] - 13) + '" width="72" height="26" rx="13"/><text text-anchor="middle" x="' + n[0] + '" y="' + (n[1] + 4) + '">' + n[2] + "</text>").join("") + '<circle style="fill:var(--ink)" cx="146" cy="74" r="25"/><text text-anchor="middle" x="146" y="78" class="cm-b" style="fill:var(--paper)">idea</text>', "An idea connects people, places, parts, data and mistakes")],
      ["Two key concepts", "", F.vs(["Liquid network", ["a place where people and ideas mix"]], ["Slow hunch", ["an idea that takes a long time to develop"]])],
      ["Five stories", "", F.tab(["Story", "Lesson"], [["Coffeehouse, Oxford 1650", "mix people, stay sharp"], ["NeoNurture incubator", "recombine: car parts"], ["Dunbar’s labs", "ideas appear in meetings"], ["Darwin, 1838", "a slow hunch"], ["GPS, 1957", "an open platform"]])],
      ["NeoNurture", "An incubator that villages can repair.", F.tree("Car parts", [["Headlights", "warmth"], ["Fan", "air"], ["Door chimes", "alarm"], ["Car battery", "power"]])],
      ["From Sputnik to GPS", "", F.flow(["Listen to Sputnik", "Find the satellite", "Reverse the question", "Find a place on Earth"])],
      ["Conclusion", "“Chance favours the **connected** mind.”"]
    ] },
    { ch: "efbii-2", n: "Module 2 · Pitch", s: "Pitching an idea", t: "Pitching an idea", c: [
      ["FOMO", "The fear of missing out: a good pitch makes the audience feel they would lose something by saying no (Mar Hershenson)."],
      ["Three steps", "", F.steps(["Know your audience", "Tell a hero’s journey", "Face your weaknesses"])],
      ["Who is listening?", "", F.tab(["Audience", "Show them"], [["Venture capitalist", "market size, return"], ["Philanthropist", "social impact"], ["Your company", "loyalty, revenue"]])],
      ["The hero’s journey", "", F.plot({ x: [0, 10], y: [0, 10], c: [{ pts: [[0, 5], [2, 5], [3, 4.2], [4.2, 1.6], [5, 1.3], [6, 2.6], [7.6, 7.2], [8.6, 8.3], [10, 8.6]] }], p: [[1.1, 5, "status quo", 0, -14, -9], [4.6, 1.35, "conflict", 0, -22, 17], [6.6, 4.3, "the hero steps in", 0, 9, 5], [9, 8.4, "new world", 0, -52, -9]], xl: "story", h: 170, note: "Tension drops, then your product changes things." })],
      ["FAB", "Complement, with a filter bottle.", F.flow(["Feature: a built-in filter", "Advantage: clean water in seconds", "Benefit: you save money"])],
      ["FAB or Problem–Solution?", "", F.vs(["Problem–Solution", ["people already feel the pain"]], ["FAB", ["the product is new and needs explaining"]])],
      ["Phrases for a pitch", "", F.tab(null, [["Hook", "Imagine… · What if you could…?"], ["Problem", "Until now, the only option…"], ["Solution", "That’s why I created…"], ["Benefit", "…which means that…"], ["Ask", "We are looking for… in return for…"]])]
    ] },
    { ch: "efbii-2", n: "Module 2 · Words", s: "Innovation vocabulary", t: "Innovation and investment vocabulary", c: [
      ["Ideas", "", F.tab(null, [["a hunch", "you feel it is true, without proof"], ["a breakthrough", "a big discovery"], ["a pattern", "something that repeats"], ["expertise", "special knowledge"]])],
      ["Who finances?", "", F.vs(["Business angel", ["own money", "young company"]], ["Venture capitalist", ["a fund", "later, larger amounts", "for equity"]])],
      ["Money", "Revenue is **not** profit.", F.svg(292, 86, '<rect x="8" y="8" width="276" height="30" rx="5" style="fill:var(--p1)"/><text x="146" y="28" text-anchor="middle" class="cm-b" style="fill:var(--surface)">revenue (turnover)</text><rect x="8" y="42" width="180" height="26" rx="5" class="cm-bx"/><text x="98" y="59" text-anchor="middle">costs</text><rect x="192" y="42" width="92" height="26" rx="5" style="fill:var(--p2)"/><text x="238" y="59" text-anchor="middle" class="cm-b" style="fill:var(--surface)">profit</text>', "Revenue = costs + profit")],
      ["False friends", "", F.tab(null, [["experiment", "une expérience scientifique"], ["experience", "l’expérience acquise"], ["research", "no plural: some research"]])],
      ["Also useful", "", F.ul(["**equity**: a share of the ownership", "**return**: the profit on an investment", "**pitch deck**: the slides", "**weakness** ≠ strength"])]
    ] },
    { ch: "efbii-3", n: "Module 3 · Brands", s: "Branding", t: "10,000 years of branding", c: [
      ["Who creates the brands?", "Debbie Millman’s three periods.", F.time([["10,000 years ago", "people, for each other: **bottom-up**"], ["last 250 years", "corporations: **top-down**"], ["last 10 years", "communities: **bottom-up** again"]])],
      ["Two directions", "", F.svg(292, 122, [[78, "top-down", 0], [214, "bottom-up", 1]].map(g => { const x = g[0], y = g[2] ? 88 : 20; return '<rect class="cm-bx" x="' + (x - 48) + '" y="6" width="96" height="26" rx="6"/><text text-anchor="middle" x="' + x + '" y="23">' + (g[2] ? "brand" : "corporation") + '</text><rect class="cm-bx" x="' + (x - 48) + '" y="72" width="96" height="26" rx="6"/><text text-anchor="middle" x="' + x + '" y="89">people</text><path class="cm-ln" d="M' + x + (g[2] ? " 70V38" : " 34V66") + '"/><path class="cm-ah" d="M' + (x - 5) + (g[2] ? " 43h10l-5 -9z" : " 61h10l-5 9z") + '"/><text text-anchor="middle" class="cm-b" x="' + x + '" y="117">' + g[1] + "</text>" }).join(""), "Top-down and bottom-up branding")],
      ["What is branding?", "A **non-verbal** way of saying who we are and what we believe in. Consumers look at what a company **stands for**."],
      ["Two questions first", "", F.flow(["Why do we need it?", "What is the benefit?"])],
      ["Movements and brands", "", F.tab(null, [["Nike / Kaepernick", "anger, then long-term support"], ["Black Lives Matter", "tools of a brand, aims of a movement"], ["#MeToo, pink hat", "ordinary people change society"]])],
      ["Success", "How many people **believe** in it. Being recognised is not enough."]
    ] },
    { ch: "efbii-3", n: "Module 3 · Launch", s: "Marketing mix", t: "Launching a product in France", c: [
      ["The 4 Ps", "Questions for a launch.", F.svg(292, 186, '<circle style="fill:var(--ink)" cx="146" cy="93" r="30"/><text text-anchor="middle" x="146" y="97" class="cm-b" style="fill:var(--paper)">target</text>' + [[4, 4, "Product", "adapt the taste,", "the name?"], [160, 4, "Price", "compared with", "competitors?"], [4, 124, "Place", "shops, online,", "which cities?"], [160, 124, "Promotion", "tools, media,", "message?"]].map(p => '<rect class="cm-bx" x="' + p[0] + '" y="' + p[1] + '" width="128" height="58" rx="8"/><text text-anchor="middle" x="' + (p[0] + 64) + '" y="' + (p[1] + 18) + '" class="cm-b">' + p[2] + '</text><text text-anchor="middle" x="' + (p[0] + 64) + '" y="' + (p[1] + 34) + '">' + p[3] + '</text><text text-anchor="middle" x="' + (p[0] + 64) + '" y="' + (p[1] + 48) + '">' + p[4] + "</text>").join(""), "The four Ps around the target")],
      ["From market to message", "", F.flow(["Market", "Target", "Mix", "Tools", "Media", "Slogan"])],
      ["Promotional tools", "", F.ul(["advertising", "sales promotion: discounts, free samples", "public relations, sponsorship", "influencer partnerships", "tastings in shops"])],
      ["Two French rules", "Complement.", F.tab(null, [["Toubon law, 1994", "an English slogan needs a French translation, as easy to read"], ["Évin law, 1991", "alcohol advertising is strictly limited"]])],
      ["Recommending", "**suggest / recommend + -ing**", F.vs(["✓", ["We suggest **launching** in Paris."]], ["✗", ["We suggest you to launch…"]])]
    ] },
    { ch: "efbii-3", n: "Module 3 · Words", s: "Marketing vocabulary", t: "Marketing vocabulary", c: [
      ["Brand words", "", F.tab(null, [["a brand", "une marque"], ["a mark", "une note, une trace"], ["to stand for", "représenter, défendre"], ["a belief", "une conviction"]])],
      ["Advertising family", "", F.tab(null, [["an advertisement, an ad", "une publicité (countable)"], ["advertising", "la publicité (uncountable)"], ["publicity", "media attention"]])],
      ["On the street", "", F.svg(292, 122, '<rect class="cm-bx" x="50" y="6" width="192" height="68" rx="5"/><path class="cm-ln" d="M96 74V112M196 74V112M30 112H262"/><text text-anchor="middle" x="146" y="34" class="cm-b">a slogan</text><text text-anchor="middle" x="146" y="54">+ a logo</text><text text-anchor="middle" x="146" y="98">a billboard</text>', "A billboard with a slogan and a logo")],
      ["UK or US?", "", F.vs(["UK", ["behaviour"]], ["US", ["behavior"]])]
    ] }
  ]
}));
