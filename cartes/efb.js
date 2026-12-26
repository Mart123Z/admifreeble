/* Carte mentale : English for business (révision S1) */
CARTE.add("efb", F => ({
  sub: "Speak, describe a graph, write, lead, and get the grammar right.",
  b: [
    { ch: "efb-1", s: "Presentations", t: "Presentations", c: [
      ["The shape of a talk", "", F.steps(["Welcome", "Hook: question, quotation, statistic", "Objective: “The aim of this short talk is to…”", "Structure: “I’ve divided my talk into…”", "Body, with signposts", "Conclusion, then questions"])],
      ["Signposts", "", F.tab(null, [["Move on", "Let’s move on to…"], ["Stress", "I would like to stress that…"], ["Show", "I’d like to **draw your attention to**…"], ["End", "That brings me to the end of…"]])],
      ["Mehrabian", "For feelings and attitudes only.", F.share([["visual", 55], ["vocal", 38], ["words", 7]])],
      ["Read the audience", "", F.vs(["Interest", ["nodding", "leaning towards you"]], ["Boredom", ["nodding off", "slouching"]])],
      ["Slides", "The **6 × 6** rule: 6 bullets, 6 words each."]
    ] },
    { ch: "efb-2", s: "Graphs, numbers", t: "Graphs and numbers", c: [
      ["The words on the curve", "", F.plot({ x: [0, 10], y: [0, 10], h: 180, c: [{ pts: [[0, 3], [1.6, 4], [3.2, 8.4], [4.6, 8.5], [5.8, 2], [6.8, 1.6], [7.6, 3.2], [8.2, 2.6], [8.8, 3.4], [10, 3.4]] }], p: [[3.9, 8.6, "peak", 0, -12, -9], [6.8, 1.6, "bottom out", 0, -26, 17]], lb: [[1.2, 7, "soar"], [6.5, 6, "plummet"], [9, 4.6, "level off"]], xl: "time" })],
      ["Four moves", "", F.flow(["Description", "Analysis", "Evaluation", "Prediction"])],
      ["Two ways to say it", "", F.vs(["Verb + adverb", ["sales rose sharply"]], ["Adjective + noun", ["a sharp rise in sales"]])],
      ["Prepositions", "", F.tab(null, [["a rise **in**", "sales"], ["a rise **of**", "3%"], ["it fell **by**", "2,000"], ["it fell **to**", "4,000"]])],
      ["Rise or raise?", "", F.vs(["rise, rose, risen", ["prices rise", "no object"]], ["raise, raised", ["we raise prices", "with an object"]])],
      ["Numbers", "", F.ul(["10 million (no -s)", "6.238 = six point two three eight", "a fifty-minute lesson", "2% to 5% = 3 percentage **points**"])]
    ] },
    { ch: "efb-3", s: "Writing", t: "Business writing", c: [
      ["The greeting decides the end", "", F.tab(null, [["Dear Ms Smith", "Yours **sincerely**"], ["Dear Sir or Madam", "Yours **faithfully**"], ["Dear John", "Kind regards"]])],
      ["Email", "", F.flow(["Subject", "Salutation", "Purpose", "Body", "Call to action", "Sign-off"])],
      ["Cover letter", "", F.steps(["YOU: why this company", "ME: who I am", "ME: my skills, with **evidence**", "US: an interview, thanks"])],
      ["Formal words", "", F.tab(["Everyday", "Formal"], [["about", "regarding"], ["need", "require"], ["give", "provide"], ["show", "demonstrate"], ["boss", "employer"]])],
      ["CV", "One page, tailored, truthful. No photo, no age in the UK and US.", F.vs(["UK", ["CV", "DD/MM/YYYY"]], ["US", ["résumé", "MM/DD/YYYY"]])],
      ["Never forget", "I look forward to **hearing** from you."]
    ] },
    { ch: "efb-4", s: "Leadership", t: "Success and leadership", c: [
      ["Grit (Duckworth)", "Passion + perseverance for a long-term goal. It counts more than talent.", F.flow(["Interest", "Practice", "Purpose", "Hope"])],
      ["Leadership styles", "", F.tab(null, [["Coach", "develops individuals"], ["Visionary", "drives change"], ["Autocratic", "decides alone"], ["Laissez-faire", "delegates"], ["Democratic", "asks for input"], ["Transformational", "goals, motivation"], ["Transactional", "rewards, discipline"]])],
      ["Adjective → noun", "", F.tab(null, [["ambitious", "ambition"], ["driven", "drive"], ["persistent", "persistence"], ["enthusiastic", "enthusiasm"], ["ruthless (negative)", "ruthlessness"]])],
      ["Word stress", "amBItious · chaRISma · charisMAtic · DELegate"]
    ] },
    { ch: "efb-g", n: "Grammar · Tenses", s: "Tenses, future", t: "Tenses and future forms", c: [
      ["Finished or up to now?", "", F.vs(["Past simple", ["yesterday, ago", "in 2010"]], ["Present perfect", ["ever, yet, already", "for, since"]])],
      ["For or since?", "", F.svg(292, 92, '<path class="cm-ax" d="M14 52H274"/><path class="cm-ah" d="M272 48l9 4l-9 4z"/><path class="cm-ln cr" d="M84 52H220"/><circle class="cm-pt" cx="84" cy="52" r="5"/><circle class="cm-pt" cx="220" cy="52" r="5"/><text x="84" y="76" text-anchor="middle" class="cm-b">since Monday</text><text x="220" y="76" text-anchor="middle">now</text><text x="152" y="36" text-anchor="middle" class="cm-b">for three days</text>', "Since is a starting point, for is a duration")],
      ["Two past events", "The **earlier** one takes the past perfect.", F.flow(["had left (first)", "arrived (second)"])],
      ["Which future?", "", F.tab(null, [["will", "instant decision, prediction"], ["going to", "plan, evidence"], ["present continuous", "fixed arrangement"], ["present simple", "timetable"]])],
      ["After when, as soon as", "Present, never will: **When I see her**, I’ll tell her."]
    ] },
    { ch: "efb-g", n: "Grammar · Words", s: "Nouns, prepositions", t: "Nouns, comparing, prepositions", c: [
      ["Never plural", "advice · information · equipment · furniture · news · luggage · research"],
      ["Many or much?", "", F.vs(["Countable", ["many, few", "fewer people"]], ["Uncountable", ["much, little", "less money"]])],
      ["Preposition pairs", "", F.tab(null, [["on", "depend, focus, keen"], ["for", "apply, pay, responsible"], ["to", "belong, used to + -ing"], ["with", "comply"], ["from", "benefit"], ["in, at", "interested **in**, good **at**"]])],
      ["Questions", "", F.ul(["**Who called?** (no do)", "Could you tell me where it **is**?", "You had a meeting, **didn’t you**?"])],
      ["Articles", "", F.vs(["No article", ["general ideas", "Time is money"]], ["The", ["the UK", "superlatives"]])]
    ] }
  ] }));
