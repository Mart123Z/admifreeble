/* Rubrique « Révision S1 » (#revision-s1) : l'essentiel de chaque matière du S1, plus sa carte mentale (cartes/<id>.js).
   Contenu écrit à partir des fiches du S1, qui ne sont pas modifiées. Ni notation, ni barème, ni calendrier (règle de Martin, 26 décembre 2026).
   DATA : [id du cours, phrase d'ouverture, [[id du chapitre, notion, ce qu'il faut savoir], …], [pièges]]. Texte : **gras**, ¤formule KaTeX¤. */
(function () {
  "use strict";
  const R = String.raw;
  const DATA = [
    ["droit", "Une règle s’applique à des faits devant un juge. Le reste du cours dit quelle règle, quel juge et quelle preuve.", [
      ["droit-1", "Règle de droit", "Générale et impersonnelle, externe et obligatoire, coercitive."],
      ["droit-1", "Droits subjectifs", "**Patrimoniaux** (évaluables en argent) ou **extrapatrimoniaux** (vote, image, vie privée)."],
      ["droit-2", "Quel tribunal ?", "Par défaut, celui du **domicile du défendeur** ; puis on regarde la nature et le montant du litige."],
      ["droit-2", "Appel et cassation", "L’appel rejuge les faits et le droit. La cassation ne juge que le **droit**."],
      ["droit-3", "Hiérarchie des normes", "Constitution, traités, lois, règlements. La source supérieure l’emporte."],
      ["droit-3", "Loi dans le temps", "Elle vaut pour l’avenir : pas de rétroactivité, sauf « EPIC P »."],
      ["droit-4", "Limiter une liberté", "Possible si c’est **nécessaire** et **proportionné**. Le juge met en balance."],
      ["droit-5", "Charge de la preuve", "À celui qui veut établir le fait, sauf présomption."],
      ["droit-5", "Écrit obligatoire", "Pour un acte **civil** de plus de **1 500 €**. Sinon la preuve est libre."],
      ["droit-methodo", "Cas pratique", "Faits qualifiés, question, règle, application (« en l’espèce »), conclusion."]
    ], ["Conseil de l’Europe (Cour EDH, Strasbourg) ≠ Union européenne (CJUE, Luxembourg).", "Preuve déloyale au civil : mise en balance depuis le 22 décembre 2023.", "Pas de nom du cas dans la règle de droit."]],
    ["eco", "On mesure l’économie, puis on suit une relance : court terme, moyen terme, économie ouverte.", [
      ["eco-1", "PIB", R`¤Y=C+I+G+(X-M)¤. Seul le PIB **réel** (prix de l’année de base) mesure la croissance.`],
      ["eco-1", "Déflateur", R`PIB nominal ÷ PIB réel × 100.`],
      ["eco-2", "Relance", "Budgétaire : G ↑ ou T ↓. Monétaire : taux ↓, monnaie ↑."],
      ["eco-3", "IS-LM", "Court terme, économie fermée, prix fixes. Relance budgétaire : Y ↑, i ↑. Relance monétaire : Y ↑, i ↓."],
      ["eco-3", "Éviction", "La hausse de i causée par la relance budgétaire réduit l’investissement privé."],
      ["eco-4", "AD-AS", "Une relance fait monter Y et P ; puis les salaires suivent, AS recule et il reste surtout l’inflation."],
      ["eco-5", "Mundell-Fleming", "Changes fixes : le **budget** est efficace. Changes flottants : la **monnaie**."],
      ["eco-6", "Okun et Phillips", "Y ↑ → chômage ↓. Moins de chômage contre plus d’inflation, à court terme seulement."],
      ["eco-7", "Taux de chômage", "Chômeurs ÷ population **active** × 100."],
      ["eco-monnaie", "Création monétaire", "Par les banques commerciales, avec le crédit. La BCE oriente avec ses taux ; objectif : 2 % d’inflation."]
    ], ["PIB nominal en hausse ≠ croissance.", "Désinflation (la hausse ralentit) ≠ déflation (les prix baissent).", "IS-LM ne dit rien de l’inflation : P est fixe."]],
    ["conso", "Le consommateur choisit entre ce qu’il peut acheter et ce qu’il veut. La somme de ces choix donne la demande.", [
      ["conso-2", "Équilibre", "Q demandée = Q offerte. Prix trop haut : excédent. Prix trop bas : pénurie."],
      ["conso-2", "Choc", "Le prix change : on glisse le long de la courbe. Autre chose change : la courbe se déplace."],
      ["conso-3", "Coût d’opportunité", "Ce que rapportait la **deuxième meilleure** option."],
      ["conso-4", "Droite de budget", R`¤P_VQ_V+P_NQ_N=R¤, de pente ¤-P_V/P_N¤.`],
      ["conso-5", "TMS", R`Pente de la courbe d’indifférence : ¤Um_V/Um_N¤.`],
      ["conso-6", "Optimum", "Tangence : TMS = rapport des prix, sur la droite de budget."],
      ["conso-7", "Hausse d’un prix", "Effet de substitution + effet revenu. Le sens du second dépend du bien."],
      ["conso-8", "Demande de marché", "On additionne les **quantités** à chaque prix."],
      ["conso-9", "Élasticité-prix", R`¤\%\Delta Q\div\%\Delta P¤. Demande inélastique : P ↑ → recette ↑.`],
      ["conso-10", "Gini", "A ÷ (A + B), de 0 (égalité) à 1. Se lit sur la courbe de Lorenz."]
    ], ["Une demande linéaire n’a pas une élasticité constante.", "Tout bien de Giffen est inférieur, pas l’inverse.", "Positif ne veut pas dire vrai."]],
    ["maths", "Le socle de calcul du S1 : fonctions, dérivées, moyenne et écart type, loi normale.", [
      ["maths-1", "Sommet d’une parabole", R`En ¤x=-\dfrac{b}{2a}¤ : maximum si a &lt; 0, minimum si a &gt; 0.`],
      ["maths-2", "Droite", R`¤y=ax+b¤ avec ¤a=\dfrac{y_B-y_A}{x_B-x_A}¤.`],
      ["maths-3", "Logarithme", R`¤\ln(ab)=\ln a+\ln b¤ et ¤\ln(a^n)=n\ln a¤.`],
      ["maths-3", "Intérêts composés", R`¤S=P(1+i)^n¤, donc ¤P=S(1+i)^{-n}¤.`],
      ["maths-4", "Système matriciel", R`¤AX=B¤ donne ¤X=A^{-1}B¤ si ¤\det A\neq 0¤.`],
      ["maths-5", "Extremum", "f′ = 0, puis f″ &gt; 0 : minimum ; f″ &lt; 0 : maximum."],
      ["maths-5", "Coût marginal", "La dérivée du coût total : à peu près le coût de l’unité suivante."],
      ["maths-6", "Sous contrainte", R`Lagrangien ¤L=f-\lambda g¤ : on annule ses trois dérivées partielles.`],
      ["maths-7", "Écart type", "Racine de la variance. On divise par N (population) ou **n − 1** (échantillon)."],
      ["maths-8", "Loi normale", R`¤Z=\dfrac{X-\mu}{\sigma}¤, puis la table. Repères : 68 %, 95 %, 99,7 %.`]
    ], ["ln(a + b) ≠ ln a + ln b.", "f′(a) = 0 ne suffit pas pour avoir un extremum.", "En général AB ≠ BA."]],
    ["business", "From the idea to the customer: opportunity, production, marketing mix, digital marketing.", [
      ["business-7", "Opportunity", "An idea with **commercial potential**: it satisfies a need."],
      ["business-7", "Industry, market, niche", "Industry = businesses. Market = buyers. A niche has one specific need."],
      ["business-7", "Breakeven", "Fixed costs ÷ (price − variable cost)."],
      ["business-8", "Production methods", "Make-to-order (Burger King), make-to-stock (McDonald’s), mass customization (Nike By You)."],
      ["business-8", "Critical path", "The **longest** sequence of activities: it sets the total time."],
      ["business-8", "Quality", "TQM: customers, employees, continuous improvement. ISO 9000: quality. ISO 14000: environment."],
      ["business-10", "Marketing strategy", "Choose a target market, then build the **4 Ps**: product, price, place, promotion."],
      ["business-10", "New product prices", "Skimming starts high. Penetration starts low."],
      ["business-10", "Life cycle", "Introduction, growth, maturity, decline."],
      ["business-11", "Content marketing", "“What you stand for”: cheaper and long-term. Product marketing: “what you sell”."]
    ], ["Retailers sell to consumers, wholesalers to businesses.", "Skimming invites competition.", "Collect secondary data before primary data."]],
    ["excel", "Les fonctions des Blocks 1 à 5, à savoir écrire sans aide.", [
      ["excel-1", "XLOOKUP", "=XLOOKUP(valeur, colonne où chercher, colonne à renvoyer)."],
      ["excel-1", "AVERAGE", "Ignore les cellules vides, mais compte les 0."],
      ["excel-2", "IF", "=IF(test, valeur si vrai, valeur si faux)."],
      ["excel-2", "Tableau croisé dynamique", "Résume une longue liste sans formule."],
      ["excel-3", "Le $", "$B$2 bloque tout, B$2 la ligne, $B2 la colonne. Touche F4."],
      ["excel-3", "SUMIFS", "La plage à additionner d’abord, puis les couples plage et critère."],
      ["excel-3", "AND, OR, IFS", "Toutes vraies, au moins une vraie, première condition vraie."],
      ["excel-4", "STDEV.S ou STDEV.P", ".S pour un échantillon (n − 1), .P pour toute la population."],
      ["excel-5", "Goal Seek ou Solver", "Une seule cellule à trouver, ou plusieurs avec des contraintes."],
      ["excel-5", "Import", "From Text/CSV, choisir le séparateur, Load, puis enregistrer en .xlsx."]
    ], ["SUMIF met la somme à la fin, SUMIFS au début.", "FREQUENCY renvoie une classe de plus que de bornes."]],
    ["global", "One question: who sits at the centre of the world economy, and why does it change?", [
      ["global-1", "Three thinkers", "Marx: surplus value. Polanyi: fictitious commodities. Schumpeter: creative destruction."],
      ["global-2", "Venice", "The middleman for Asian spices. Declines after 1453 and 1498."],
      ["global-3", "China", "Most advanced country under the Song. Turns its back on the sea after **1433**."],
      ["global-4", "Portugal and Spain", "1492 Columbus, 1494 Tordesillas, 1498 da Gama. American silver reaches China."],
      ["global-5", "Amsterdam", "VOC in **1602**, Bank of Amsterdam in **1609**."],
      ["global-6", "Triangular trade", "About **12.5 million** captives. Williams (1944): it helped finance the Industrial Revolution."],
      ["global-7", "Great Divergence", "Europe overtakes Asia around 1800 (Pomeranz), or more slowly (Maddison)."],
      ["global-7", "Opium War", "1839–1842. Real cause: unbalanced trade, silver flowing to China."],
      ["global-8", "Author, work, date", "Smith 1776 · Ricardo 1817 · Marx 1867 · Keynes 1936 · Polanyi 1944."]
    ], ["1492 and 1494 are in the 15th century.", "Capital is 1867, the Manifesto 1848.", "Bank of Amsterdam 1609, Bank of England 1694."]],
    ["lv1", "Español: describir, expresar gustos, hacer planes. Avec la traduction française.", [
      ["espagnol-4", "Ser, tener, llevar, estar", "Es alto, tiene los ojos azules, lleva gafas, está casado con… <i>(décrire quelqu’un)</i>"],
      ["espagnol-4", "Estar + gerundio", "Estoy cocinando. <i>(être en train de)</i>"],
      ["espagnol-4", "Este, ese, aquel", "Aquí, ahí, allí. <i>(du plus proche au plus loin)</i>"],
      ["espagnol-4", "Presente irregular", "Quiero, puedo, pido, tengo, hago, voy. Nosotros y vosotros no diptongan."],
      ["espagnol-6", "Gustar", "Me gusta + singular o infinitivo, me gustan + plural."],
      ["espagnol-6", "También, tampoco", "A mí también / a mí no. A mí tampoco / a mí sí."],
      ["espagnol-7", "Ir a + infinitivo", "Voy a comer. <i>(projet)</i>"],
      ["espagnol-7", "Tener que, hay que", "Obligación personal, obligación general."],
      ["espagnol-7", "Por, para", "Por: causa, medio, cambio. Para: finalidad, destino, plazo."]
    ], ["Nunca « yo hay que » : tengo que.", "Nunca « me encanta mucho ».", "Los padres = père et mère, los parientes = la famille."]],
    ["efb", "Present, describe a graph, write formally, and avoid the classic grammar mistakes.", [
      ["efb-1", "Opening a talk", "Welcome, hook, objective, structure. Then signposts: “Let’s move on to…”"],
      ["efb-2", "Describing a trend", "Sales rose sharply = a sharp rise in sales."],
      ["efb-2", "Rise and raise", "Prices rise (no object). We raise prices."],
      ["efb-3", "Ending a letter", "Dear Ms Smith: Yours sincerely. Dear Sir or Madam: Yours faithfully."],
      ["efb-3", "Formal words", "Regarding, require, provide, demonstrate."],
      ["efb-4", "Grit", "Passion + perseverance for a long-term goal (Duckworth)."],
      ["efb-g", "Past or perfect?", "Finished time: past simple. Up to now: present perfect."],
      ["efb-g", "For and since", "For three days. Since Monday."],
      ["efb-g", "Future", "Will: instant decision. Going to: plan. Present continuous: arrangement."],
      ["efb-g", "Prepositions", "Depend on, responsible for, interested in, good at, used to + -ing."]
    ], ["Advice, information, news: never plural.", "When I see her (not “will see”).", "I look forward to hearing from you."]],
    ["scratch", "The logic every program uses, whatever the language.", [
      ["scratch-2", "Order", "Blocks run from top to bottom. Some wait, others do not."],
      ["scratch-3", "Event", "A trigger. Scripts with the same event run in parallel."],
      ["scratch-4", "Value", "10 + 10 = 20, but join 10 and 50 gives 1050 (text)."],
      ["scratch-5", "Condition", "If … then … else: one branch or the other."],
      ["scratch-6", "Loop", "Repeat n times, forever, or until something is true."],
      ["scratch-7", "Variable", "**Set** gives a value, **change** adds to it."],
      ["scratch-8", "Abstraction", "Define a block once, call it anywhere, change it with parameters."],
      ["scratch-9", "Messages and clones", "Broadcast to communicate, clones to duplicate."]
    ], ["Variables do not reset by themselves.", "A defined block that is never called never runs."]],
    ["aptb", "Les méthodes à réutiliser partout : réunions, documents, révisions, oraux.", [
      ["aptb-1", "Réunion", "Objectif et ordre du jour avant, rôles et temps pendant, décisions et actions après."],
      ["aptb-2", "Word", "Styles de titre → table des matières automatique. Saut de **section** pour la numérotation."],
      ["aptb-3", "Se tester", "Plus efficace que relire ou surligner."],
      ["aptb-3", "Espacer", "J+3, J+7, J+15, J+30, J+60. Carte ratée : retour en boîte 1."],
      ["aptb-3", "Feynman", "Expliquer simplement pour repérer ce qu’on ne comprend pas."],
      ["aptb-4", "Méthode 1664", "1 idée, 6 points, 6 mots par point, 4 visuels."],
      ["aptb-5", "Feedback DESC", "Décrire, exprimer, suggérer, conséquences."]
    ], ["CC est visible, CCI est cachée.", "2 minutes par slide, c’est un maximum."]]
  ];

  const tx = s => s.replace(/¤([^¤]+)¤/g, (m, t) => window.katex ? katex.renderToString(t, { throwOnError: false, output: "html" }) : t)
    .replace(/\*\*([^*]+)\*\*/g, "<b>$1</b>");
  const course = id => M.courses.find(c => c.id === id);
  const map = id => window.CARTE && CARTE.has(id) ? '<a class="cm-link" href="#carte-' + id + '">' + CARTE.icon + "Carte mentale</a>" : "";
  const cc = c => "--cc:var(--c-" + c.accent + ")";

  function page() {
    if (SEM !== 1) { SEM = 1; S.set("hub-sem", 1) }
    CUR = null;
    document.documentElement.dataset.course = "home"; document.title = "Révision S1 · Admifreeble";
    const L = DATA.map(d => [course(d[0]), d]).filter(x => x[0]);
    main.innerHTML = '<div class="rv"><div class="crumbs"><a href="#accueil">Accueil</a><span>›</span><span>Révision S1</span></div>' +
      '<header class="rv-top"><h1>Révision S1</h1><p class="lede">L’essentiel de chaque matière du S1, avec sa carte mentale. Clique sur une notion pour ouvrir la fiche complète.</p>' +
      '<div class="rv-act"><button type="button" class="btn pri" id="rvTest" aria-pressed="false">Me tester</button><span class="rv-help" role="status"></span></div></header>' +
      '<nav class="cm-chips rv-chips" aria-label="Aller à une matière">' + L.map(([c]) => '<button type="button" data-to="' + c.id + '" style="--bc:var(--c-' + c.accent + ')"><i></i>' + esc(c.short) + "</button>").join("") + "</nav>" +
      L.map(([c, d]) => '<section class="rv-c" id="rv-' + c.id + '" style="' + cc(c) + '"><header><h2 tabindex="-1">' + esc(c.name) + "</h2>" + map(c.id) + "<p>" + tx(d[1]) + '</p></header><dl class="rv-k">' +
        d[2].map(k => '<div><dt><a href="#' + k[0] + '">' + tx(k[1]) + '</a></dt><dd><span class="rv-a">' + tx(k[2]) + "</span></dd></div>").join("") +
        '</dl><div class="rv-t"><h3>Pièges</h3><ul>' + d[3].map(t => "<li>" + tx(t) + "</li>").join("") + "</ul></div></section>").join("") + "</div>";
    const root = main.querySelector(".rv"), b = root.querySelector("#rvTest"), help = root.querySelector(".rv-help");
    const hide = (a, on) => { a.classList.toggle("off", on); if (on) { a.tabIndex = 0; a.setAttribute("role", "button"); a.setAttribute("aria-label", "Réponse cachée, afficher") } else ["tabindex", "role", "aria-label"].forEach(k => a.removeAttribute(k)) };
    b.onclick = () => { const on = b.getAttribute("aria-pressed") !== "true"; b.setAttribute("aria-pressed", on); b.textContent = on ? "Tout afficher" : "Me tester"; help.textContent = on ? "Les réponses sont cachées : réponds de tête, puis clique pour vérifier." : ""; root.querySelectorAll(".rv-a").forEach(a => hide(a, on)) };
    root.addEventListener("click", e => { const a = e.target.closest(".rv-a.off"); if (a) return hide(a, false); const t = e.target.closest("[data-to]"); if (t) { const s = root.querySelector("#rv-" + t.dataset.to); s.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" }); s.querySelector("h2").focus({ preventScroll: true }) } });
    root.addEventListener("keydown", e => { if ((e.key === "Enter" || e.key === " ") && e.target.matches(".rv-a.off")) { e.preventDefault(); hide(e.target, false) } });
    buildSide("revision-s1"); window.scrollTo(0, 0);
  }

  window.REV = {
    page,
    /* Accueil du S1, au-dessus des matières */
    home: () => '<section class="rv-home"><div><h2>Révision S1</h2><p>L’essentiel des ' + DATA.length + ' matières et leurs cartes mentales, pour repartir sur de bonnes bases.</p></div><a class="btn pri" href="#revision-s1">Réviser le S1</a></section>',
    side: cur => '<a class="homelink rv-side" href="#revision-s1"' + (cur === "revision-s1" ? ' aria-current="page"' : "") + '><span class="dot" style="background:var(--c-home)"></span>Révision S1</a>',
    opt: cur => '<option value="revision-s1"' + (cur === "revision-s1" ? " selected" : "") + ">Révision S1</option>"
  };
})();
