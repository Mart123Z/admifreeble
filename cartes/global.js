/* Carte mentale : Global History (révision S1) */
CARTE.add("global", F => ({
  sub: "Who sits at the centre of the world economy, and why does it change? China, Venice, Lisbon, Amsterdam, London.",
  b: [
    { ch: "global-1", s: "Capitalism", t: "Defining capitalism", c: [
      ["Three thinkers", "", F.tab(null, [["Marx", "where profit comes from"], ["Polanyi", "what the market does to society"], ["Schumpeter", "how the system renews itself"]])],
      ["Marx, Capital, 1867", "The worker produces more than the wage pays for: **surplus value**. Figures from class, hours a year:", F.bar([["Subsistence", 1095, "1,095 h"], ["Wage labour", 3130, "3,130 h"], ["Difference", 2035, "2,035 h"]])],
      ["Polanyi, 1944", "Labour, land and money are **fictitious commodities**: not made to be sold.", F.flow(["Everything for sale", "Society suffers", "Counter-movement"])],
      ["Schumpeter, 1942", "", F.cyc(["Entrepreneur", "Innovation", "Old world destroyed", "New growth"], "Creative destruction")],
      ["Invention or innovation?", "", F.vs(["Invention", ["a new idea"]], ["Innovation", ["adopted by the market"]])]
    ] },
    { ch: "global-2", s: "Venice", t: "Venice, the middleman", c: [
      ["Its secret", "Spices bought in Egypt, sold at a high price all over Europe.", F.flow(["Banda", "Malacca", "Calicut", "Aden", "Alexandria", "Venice"])],
      ["Its tools", "", F.ul(["the compass: two round trips a year instead of one", "the Arsenal, a state shipyard", "convoys (muda) and galleys", "banking, contracts, accounting"])],
      ["Key dates", "", F.time([["1204", "Fourth Crusade"], ["1453", "the Ottomans take Constantinople"], ["1498", "da Gama reaches India by sea"], ["1517", "Ottoman Egypt"]])],
      ["Braudel", "", F.vs(["Market", ["regulated", "transparent", "competitive"]], ["Counter-market", ["far away", "opaque", "large profits for a few"]])]
    ] },
    { ch: "global-3", s: "China", t: "China and the silk roads", c: [
      ["Song China (960–1279)", "The most advanced country in the world.", F.ul(["cities of a million people", "paper money, printing", "gunpowder, compass"])],
      ["Dynasties", "", F.flow(["Han", "Tang", "Song", "Yuan", "Ming", "Qing"])],
      ["Silk roads need peace", "", F.time([["3rd c. BC", "Han China and Rome"], ["13th c.", "Pax Mongolica, Marco Polo"], ["2013", "Belt and Road Initiative"]])],
      ["Zheng He, 1405–1433", "Seven expeditions, over 250 junks, as far as East Africa. After **1433**, China turns its back on the sea."]
    ] },
    { ch: "global-4", s: "Portugal, Spain", t: "Iberian globalisation", c: [
      ["Voyages", "", F.time([["1488", "Dias, Good Hope"], ["1492", "Columbus, America"], ["1498", "da Gama, Calicut"], ["1500", "Cabral, Brazil"], ["1519–22", "Magellan and Elcano"]])],
      ["Tordesillas, 1494", "The world cut in two, 370 leagues west of Cape Verde.", F.svg(292, 116, '<rect class="cm-bx" x="8" y="8" width="128" height="78" rx="9"/><rect x="140" y="8" width="144" height="78" rx="9" style="fill:var(--p2);fill-opacity:.16;stroke:var(--p2);stroke-width:1.3"/><path class="cm-gd" d="M138 2V94"/><text class="cm-b" x="72" y="42" text-anchor="middle">Castile</text><text x="72" y="60" text-anchor="middle">most of America</text><text class="cm-b" x="212" y="42" text-anchor="middle">Portugal</text><text x="212" y="60" text-anchor="middle">Brazil, Africa, Asia</text><text class="cm-mu" x="138" y="109" text-anchor="middle">west ← 1494 → east</text>', "The Treaty of Tordesillas")],
      ["Silver goes round the world", "The first monetary globalisation.", F.flow(["Potosí 1545", "Manila 1571", "China"])],
      ["A human disaster", "80 to 90% of Native Americans die, mostly of disease. Enslaved Africans are brought instead."],
      ["Why did they fail?", "", F.ul(["costly wars", "persecutions", "religion before trade"])],
      ["Religion and capitalism", "", F.vs(["Le Goff", ["Catholicism holds it back"]], ["Weber", ["Protestant ethic: an affinity, **not** a cause"]])]
    ] },
    { ch: "global-5", s: "Amsterdam", t: "Amsterdam and modern capitalism", c: [
      ["Warehouse of the world", "A small, wet country with no resources, in the 17th century."],
      ["Where the wealth comes from", "", F.tree("United Provinces", [["Fishing", "herring buss, a factory ship"], ["Farming", "windmills, polders"], ["Industry", "refugees from Antwerp, 1585"]])],
      ["Two inventions", "", F.vs(["VOC, 1602", ["a giant company", "monopoly in Asia"]], ["Bank, 1609", ["Bank of Amsterdam", "(England: 1694)"]])],
      ["Key dates", "", F.time([["1579", "Union of Utrecht"], ["1581", "abjuration"], ["1648", "Münster"], ["1672", "Rampjaar, the disaster year"]])],
      ["Petty, 1690: vs France", "France has 10 times more people, but the Dutch have:", F.bar([["Fleet", 9, "× 9"], ["Trade", 4, "× 4"]])]
    ] },
    { ch: "global-6", s: "Triangular trade", t: "The triangular trade", c: [
      ["The triangle", "", F.cyc(["Europe: cloth, weapons", "Africa: captives", "Americas: sugar, cotton"], "")],
      ["The figures", "", F.bar([["Embarked", 12.5, "12.5 M"], ["Arrived", 10.7, "≈ 10.7 M"]])],
      ["How it was justified", "", F.tab(null, [["Church", "bulls of 1452 and 1455"], ["Law", "Code Noir, 1685"], ["Polanyi’s word", "commodification"]])],
      ["Did it pay for the IR?", "", F.vs(["Williams, 1944: yes", ["capital of slave ports", "cotton, sugar"]], ["Critics: not alone", ["small share of investment", "Portugal did not industrialise"]])],
      ["Abolitions", "", F.time([["1794, 1848", "France (restored in 1802)"], ["1807", "UK: the slave trade"], ["1833", "UK: slavery"], ["1888", "Brazil"]])]
    ] },
    { ch: "global-7", s: "Great Divergence", t: "How the West overtook Asia", c: [
      ["The problem", "Europe wants tea, silk and cotton. Asia wants only **silver**: the cash drain."],
      ["Britain’s two answers", "", F.vs(["Copy", ["Indian cotton cloth", "made by machines"]], ["Force", ["opium", "wars from 1839"]])],
      ["Two revolutions", "", F.tab(null, [["1750–1850", "steam, spinning jenny, rail"], ["1850–1914", "steel, electricity, oil, Ford"]])],
      ["When did Europe win?", "", F.vs(["Maddison", ["slowly", "from the 14th century"]], ["Pomeranz", ["level in 1750", "gap after **1800**", "coal + Americas"]])],
      ["West compared with the rest", "", F.cols([["1820", 2, "2 : 1"], ["1998", 7, "7 : 1", 2]], { h: 130 })],
      ["Opium War", "", F.time([["1839", "Lin Zexu destroys the opium"], ["1842", "Nanking: Hong Kong, five ports"], ["1858", "opium made legal"]])],
      ["The cost", "Warming detectable from 1830, colonial famines from 1876 to 1902."]
    ] },
    { ch: "global-8", s: "Economists", t: "Schools of economic thought", c: [
      ["Where does wealth come from?", "", F.tab(null, [["Mercantilists", "gold and silver"], ["Physiocrats", "land"], ["Smith", "work and exchange"], ["Marx", "exploited labour"]])],
      ["Works and dates", "", F.time([["1576", "Bodin, Six Books"], ["1690", "Petty, Political Arithmetick"], ["1758", "Quesnay, Tableau économique"], ["1776", "Smith, Wealth of Nations"], ["1798", "Malthus, Population"], ["1817", "Ricardo, Principles"], ["1867", "Marx, Das Kapital"], ["1904–05", "Weber, Protestant Ethic"], ["1936", "Keynes, General Theory"], ["1942", "Schumpeter, Capitalism, Socialism and Democracy"], ["1962", "Friedman, Capitalism and Freedom"]])],
      ["Three mercantilisms", "", F.tab(null, [["Spanish", "precious metals"], ["French", "industry, Colbert"], ["Anglo-Dutch", "trade"]])],
      ["Keynes or Friedman?", "", F.vs(["Keynes", ["the state spends", "against unemployment"]], ["Friedman", ["leave the market alone", "watch the money"]])],
      ["Ricardo", "**Comparative advantage**: each country specialises in what it does relatively best."]
    ] }
  ] }));
