/* Carte mentale : Financial Accounting Fundamentals */
CARTE.add("compta", F => { const R = String.raw;
/* deux colonnes de même hauteur : actif = dettes + capitaux propres */
const eq = F.svg(292, 150, '<rect x="30" y="14" width="96" height="112" rx="6" style="fill:var(--p1);opacity:.85"/><rect x="166" y="14" width="96" height="48" rx="6" style="fill:var(--p2);opacity:.85"/><rect x="166" y="66" width="96" height="60" rx="6" style="fill:var(--p3);opacity:.85"/><text class="cm-b" text-anchor="middle" x="146" y="76">=</text><text text-anchor="middle" x="78" y="144">what we own</text><text text-anchor="middle" x="214" y="144">who paid for it</text><text class="cm-b" text-anchor="middle" x="78" y="74" style="fill:var(--surface)">Assets</text><text class="cm-b" text-anchor="middle" x="214" y="42" style="fill:var(--surface)">Liabilities</text><text class="cm-b" text-anchor="middle" x="214" y="100" style="fill:var(--surface)">Equity</text>', "Assets have the same height as liabilities plus equity");
return {
  sub: "One table of transactions, three financial statements.",
  b: [
    { ch: "compta-1", s: "The equation", t: "The accounting equation", c: [
      ["Assets = Liabilities + Equity", "Each transaction changes **at least two** items.", eq],
      ["Three definitions", "", F.tab(null, [["Asset", "owned or controlled, past event, future benefits"], ["Liability", "obligation to a creditor"], ["Equity", "what is left for the owners"]])],
      ["What moves equity", "A dividend is **not** an expense.", F.vs(["+", ["share capital", "revenues"]], ["−", ["expenses", "dividends"]])],
      ["Four statements", "Only the balance sheet is **at one date**.", F.tree("Financial statements", [["Income statement", "revenues − expenses"], ["Balance sheet", "a photograph"], ["Cash flow statement", "cash in and out"], ["Changes in equity", "capital, profit, dividends"]])],
      ["Two types of accounting", "", F.vs(["Financial", ["mandatory", "strict rules", "for outsiders too"]], ["Managerial", ["optional", "custom reports", "internal"]])]
    ] },
    { ch: "compta-2", s: "Accruals", t: "Classified balance sheet and accruals", c: [
      ["The one-year limit", "", F.tab(["", "Current", "Non-current"], [["Assets", "cash, receivables, inventory, supplies", "PPE, intangibles, investments"], ["Debts", "suppliers, salaries, tax", "long-term loans"]])],
      ["Accrual accounting", "Record the event, not the payment.", F.vs(["Revenue", ["when the good is **delivered**"]], ["Expense", ["when the resource is **consumed**"]])],
      ["Paid later?", "", F.tab(null, [["I sell", "accounts **receivable** (asset)"], ["I buy or consume", "accounts **payable** (liability)"]])],
      ["Fresh Colors", "Work done in December for €80,000, paid in January. Costs of €50,000 in December.", F.bar([["Accrual, Dec.", 30, "+30,000"], ["Cash, Dec.", 50, "−50,000"]])],
      ["Cost of goods sold", "", F.flow(["Opening inventory", "+ Purchases", "− Ending inventory", "= COGS"])],
      ["Useful information", "", F.tree("Two fundamental qualities", [["Relevance", "can change a decision"], ["Faithful representation", "complete, neutral, no error"]])]
    ] },
    { ch: "compta-3", s: "Depreciation & tax", t: "Depreciation, tax and COGS", c: [
      ["Straight line", "The cost is spread over the useful life.", F.fx(R`¤\text{per year}=\dfrac{\text{cost}-\text{residual value}}{\text{useful life}}¤`)],
      ["Book value of an oven", "Cost 16,000, residual value 1,000, 5 years: **3,000 a year**.", F.cols([["0", 16, "16,000"], ["1", 13, "13,000"], ["2", 10, "10,000"], ["3", 7, "7,000"], ["4", 4, "4,000"], ["5", 1, "1,000"]], { h: 140, max: 18 })],
      ["Bought on October 1", "Three months in the first year, nine in the last.", F.tab(["Year", "Expense"], [["2020", "750"], ["2021 to 2024", "3,000 each"], ["2025", "2,250"]])],
      ["Two effects, no cash", "", F.vs(["Income statement", ["depreciation expense ↑"]], ["Balance sheet", ["accumulated depreciation ↑", "assets ↓"]])],
      ["Cost of the asset", "Everything needed to make it ready for use.", F.vs(["In", ["price", "transport", "installation"]], ["Out", ["maintenance", "insurance"]])],
      ["Income tax", "Always **last**. In case of a loss: 0.", F.fx("Income before tax × rate", "3,250 × 40% = 1,300")],
      ["Retained earnings", "", F.flow(["RE of last year", "+ Net income of last year", "− Its dividend"])]
    ] },
    { ch: "compta-4", s: "Cash flows", t: "The cash flow statement", c: [
      ["Profit is not cash", "A profitable company can fail if its customers pay late.", F.flow(["Not enough cash", "Bills unpaid", "Bankruptcy"])],
      ["Three activities", "", F.tree("Cash flows", [["Operating", "customers, suppliers, wages, tax, interest"], ["Investing", "long-term assets"], ["Financing", "shares, loans, dividends paid"]])],
      ["A loan instalment", "It is split in two.", F.vs(["Principal", ["financing", "debt ↓"]], ["Interest", ["operating", "expense"]])],
      ["P&E, January 2025", "Net income is +4,331, but cash falls by **11,125**.", F.bar([["Operating", 17375, "+17,375"], ["Investing", 25000, "−25,000"], ["Financing", 3500, "−3,500"]])],
      ["Direct method", "", F.steps(["Keep the cash column", "Classify each line", "Add A + B + C", "Add the opening cash", "Compare with the balance sheet"])],
      ["Negative cash?", "Cash is 0 and a **bank overdraft** appears in the current liabilities."]
    ] }
  ] } });
