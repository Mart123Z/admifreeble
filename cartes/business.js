/* Carte mentale : Business exploration (révision S1) */
CARTE.add("business", F => ({
  sub: "Find an opportunity, make it well, bring its value to customers, then go digital.",
  b: [
    { ch: "business-7", s: "Product design", t: "From product design and development…", c: [
      ["Idea or opportunity?", "A product gives a **benefit** and satisfies a **need**. An idea becomes an opportunity when it has commercial potential."],
      ["From industry to niche", "Industry = the **businesses**. Market = the **buyers**.", F.pyr(["Niche", "Segment", "Market", "Industry"])],
      ["Four utilities", "", F.tab(null, [["Time", "water at a concert"], ["Place", "hot dogs outside offices"], ["Ownership", "a real estate agent"], ["Form", "fabric → apparel"]])],
      ["Seven development steps", "", F.steps(["Select the idea", "Refine the concept", "Performance and appeal", "Design for manufacturing", "Prototypes", "Ramp-up and tests", "Launch"])],
      ["Forecasting demand", "Market share: 600,000 × 2% = **12,000 pairs**.", F.ul(["talk with similar businesses", "talk with potential customers", "read published industry data"])],
      ["Breakeven", "300,000 ÷ (80 − 45) = 8,571 pairs.", F.fx("fixed costs ÷ (price − variable cost)")],
      ["Patent", "New, not obvious, useful. **20 years**, one country only: a U.S. patent does not protect abroad."]
    ] },
    { ch: "business-8", s: "Operations", t: "… to operations management", c: [
      ["Transformation", "", F.flow(["Inputs", "Value added", "Outputs"])],
      ["Production methods", "", F.tab(null, [["Make-to-order", "to the customer’s specs: Burger King"], ["Make-to-stock", "high volume, inventory: McDonald’s"], ["Mass customization", "volume + choice: Nike By You"]])],
      ["Capacity", "Maximum output under normal conditions.", F.vs(["Too low", ["lost sales"]], ["Too high", ["waste"]])],
      ["Materials", "", F.tab(null, [["JIT", "delivered just as needed"], ["MRP", "software: quantities and dates"], ["MRP II", "the whole company"]])],
      ["Gantt or PERT?", "", F.vs(["Gantt", ["status of a project"]], ["PERT", ["sequence and times", "critical path = the **longest**"]])],
      ["Hiking bear", "Critical path: **65 minutes**.", F.share([["10", 10, " "], ["30", 30, " "], ["15", 15, " "], ["5", 5, " "], ["5", 5, " "]])],
      ["Quality", "", F.tab(null, [["TQM", "customers, employees, continuous improvement"], ["SPC", "samples and control charts"], ["ISO 9000 / 14000", "quality / environment"]])],
      ["Outsourcing", "Outside vendors make the product: expertise, labor costs, focus on the core business."]
    ] },
    { ch: "business-10", s: "Marketing mix", t: "Marketing 1: providing value", c: [
      ["Marketing concept", "Satisfy customer **needs** while meeting the organization’s **goals**."],
      ["Marketing strategy", "", F.flow(["Market", "Segments", "Target market", "4 Ps"])],
      ["Segmentation", "", F.tab(null, [["Demographic", "age, income, education"], ["Geographic", "region, climate"], ["Behavioral", "user status, usage rate"], ["Psychographic", "lifestyle, values"]])],
      ["The 4 Ps", "", F.q4(["", ""], ["", ""], ["**Product**<br>research, brand", "**Price**<br>7 strategies", "**Place**<br>channels", "**Promotion**<br>4 tools"])],
      ["Pricing", "", F.tab(null, [["Skimming", "new product, highest price first"], ["Penetration", "new product, low price"], ["Cost-based", "40 + 10 = 50"], ["Target costing", "70 − 15 = 55 to spend"], ["Prestige", "high = quality"], ["Odd-even", "$9.99 vs $10"]])],
      ["Who sells to whom?", "", F.vs(["Retailers", ["to consumers"]], ["Wholesalers", ["to businesses"]])],
      ["Product life cycle", "", F.plot({ x: [0, 10], y: [0, 10], h: 160, c: [{ f: x => 8.4 * Math.exp(-(((x - 6) / (x < 6 ? 2.7 : 3.3)) ** 2)) }], tx: [[1.1, "intro"], [3.4, "growth"], [6, "maturity"], [8.7, "decline"]], yl: "sales", note: "Shape only, no real figures." })],
      ["Buying process", "", F.flow(["Need", "Information", "Evaluation", "Purchase", "Post-purchase"])]
    ] },
    { ch: "business-11", s: "Digital marketing", t: "Marketing 2: digital, Big Data, privacy", c: [
      ["Prices online", "", F.tab(null, [["Dynamic pricing", "changes often, with algorithms"], ["Revenue optimization", "better forecasts, automatic updates"]])],
      ["Selling online", "", F.vs(["Pros", ["reaches everyone", "cheaper than a shop", "customer data"]], ["Cons", ["product not seen", "some discomfort", "heavy competition"]])],
      ["Product or content marketing?", "", F.vs(["Product", ["what you sell", "guaranteed visibility", "fast"]], ["Content", ["what you stand for", "budget-friendly", "long-term"]])],
      ["Content meets social media", "", F.flow(["Content grabs attention", "Social media spread it", "Customers"])],
      ["Big Data", "Huge data collections, analyzed to reveal consumer information.", F.ul(["offers to existing customers", "new customers", "more profitable ads"])],
      ["Privacy", "The right to decide **who accesses your data**."]
    ] }
  ] }));
