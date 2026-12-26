/* Carte mentale : Environnement juridique de l'entreprise (révision S1) */
CARTE.add("droit", F => ({
  sub: "Une règle, un juge, une hiérarchie, des libertés, des preuves : puis le cas pratique.",
  b: [
    { ch: "droit-1", s: "La règle de droit", t: "Introduction au droit", c: [
      ["Trois caractères", "", F.tree("Règle de droit", [["Générale et impersonnelle", "une situation, toute personne"], ["Externe et obligatoire", "impérative ou supplétive"], ["Coercitive", "sanction préventive, répressive ou compensatoire"]])],
      ["Objectif ou subjectif ?", "", F.vs(["Droit objectif", ["l’ensemble des règles"]], ["Droits subjectifs", ["les prérogatives d’un sujet : propriété, image…"]])],
      ["Droit ou morale ?", "", F.tab(["", "Droit", "Morale, religion"], [["Source", "l’État", "conscience, non humaine"], ["Sanction", "étatique", "remords, excommunication"]])],
      ["Droits patrimoniaux", "Évaluables en argent.", F.tree("Patrimoniaux", [["Personnels", "les créances"], ["Réels", "la propriété = usus + fructus + abusus ; hypothèque, gage"]])],
      ["Droits extrapatrimoniaux", "Vote, image, vie privée : **incessibles, intransmissibles, insaisissables, imprescriptibles**."],
      ["Sujets de droit", "Personnes **physiques** et **morales**. Les animaux n’en sont pas : ils sont « doués de sensibilité », sous le régime des biens."]
    ] },
    { ch: "droit-2", s: "Le procès", t: "Le procès : principes, recours, juridictions", c: [
      ["Procès équitable (art. 6 CESDH)", "", F.ul(["juge indépendant et impartial", "débats publics et contradictoires", "délai raisonnable"])],
      ["Agir en justice", "", F.flow(["Qualité (intérêt légitime)", "+ Capacité", "Action recevable"])],
      ["Quel juge ?", "Par défaut : le tribunal du **domicile du défendeur**.", F.tab(["Litige", "Juridiction"], [["Civil", "tribunal judiciaire"], ["Défendeur commerçant", "tribunal de commerce"], ["Contrat de travail", "prud’hommes"], ["Contravention, délit", "police, correctionnel"], ["Crime", "cour criminelle, assises"], ["Administration", "TA → CAA → Conseil d’État"]])],
      ["Appel ou cassation ?", "", F.tab(["", "Appel", "Cassation"], [["Juge", "fait + droit", "droit seulement"], ["Délai civil", "1 mois", "2 mois"], ["Dévolutif", "oui", "non"], ["Suspensif", "non (2020)", "non"]])],
      ["Régler sans procès", "", F.tab(null, [["Conciliation", "gratuite, fait dialoguer"], ["Médiation", "payante, propose une solution"], ["Arbitrage", "remplace le procès, s’impose"]])],
      ["Siège et parquet", "", F.vs(["Siège", ["les juges", "inamovibles"]], ["Parquet", ["représente l’État", "les procureurs"]])]
    ] },
    { ch: "droit-3", s: "Hiérarchie des normes", t: "La hiérarchie des normes", c: [
      ["Pyramide de Kelsen", "En cas de conflit, la source **supérieure** l’emporte, puis la plus récente.", F.pyr(["Constitution", "Traités", "Lois", "Règlements"])],
      ["Bloc de constitutionnalité", "", F.ul(["Constitution de 1958", "Préambule de 1946", "DDHC de 1789", "Charte de l’environnement de 2004"])],
      ["Deux Europes", "", F.vs(["Conseil de l’Europe", ["droits de l’homme", "CESDH, 1950", "Cour EDH, Strasbourg"]], ["Union européenne", ["marché intérieur", "règlements, directives", "CJUE, Luxembourg"]])],
      ["Règlement ou directive ?", "", F.vs(["Règlement", ["règles complètes", "application directe"]], ["Directive", ["des objectifs", "à transposer"]])],
      ["La loi dans le temps", "Elle ne vaut que pour l’**avenir**. Exceptions, « EPIC P » :", F.ul(["**E**xpresse", "**P**énale plus douce", "**I**nterprétative", "**C**onfirmative", "**P**rocédure"])],
      ["Projet ou proposition ?", "", F.vs(["Projet de loi", ["Gouvernement"]], ["Proposition de loi", ["Parlement"]])]
    ] },
    { ch: "droit-4", s: "Libertés publiques", t: "Les libertés publiques dans l’entreprise", c: [
      ["Définition", "Des droits subjectifs qui appartiennent naturellement à tout homme ou groupe, **reconnus par le droit positif**."],
      ["Deux sortes de droits (CESDH)", "", F.vs(["Intangibles", ["aucune restriction", "vie, torture, esclavage"]], ["Conditionnels", ["restriction prévue par la loi, nécessaire, proportionnée"]])],
      ["Libertés en conflit", "Le juge met en balance, comme entre vie privée et liberté d’expression.", F.svg(292, 124, '<path class="cm-ln" d="M146 14V92M66 26H226M116 92H176"/><path class="cm-ln" d="M66 26L42 60M66 26L90 60M226 26L202 60M226 26L250 60"/><path class="cm-bx" d="M36 60H96A30 18 0 0 1 36 60zM196 60H256A30 18 0 0 1 196 60z"/><text x="66" y="98" text-anchor="middle" class="cm-b">vie privée</text><text x="226" y="98" text-anchor="middle" class="cm-b">expression</text><text x="146" y="118" text-anchor="middle">nécessaire ? proportionné ?</text>', "Balance entre deux libertés")],
      ["Qui protège ?", "", F.tab(null, [["En France", "Conseil constitutionnel, Conseil d’État, Cour de cassation"], ["En Europe", "Cour EDH, CJUE"]])],
      ["Dans l’entreprise", "", F.tab(null, [["Salariés", "vie personnelle, religion, expression"], ["Clients", "données personnelles"], ["Entreprise", "liberté d’entreprendre"]])],
      ["Compliance ou autorégulation ?", "", F.vs(["Compliance", ["les règles à respecter"]], ["Autorégulation", ["une charte choisie par l’entreprise"]])]
    ] },
    { ch: "droit-5", s: "La preuve", t: "L’administration de la preuve", c: [
      ["Que prouve-t-on ?", "Les **faits** et les **actes**. Pas la règle de droit, sauf droit étranger, usages et coutumes."],
      ["Qui prouve ?", "**Celui qui veut établir le fait** (pas toujours « le demandeur »). Article 1353 :", F.vs(["Le créancier", ["prouve l’obligation"]], ["Le débiteur", ["prouve le paiement"]])],
      ["Présomptions", "", F.tab(null, [["Simple", "preuve contraire possible"], ["Irréfragable", "preuve contraire impossible"]])],
      ["Parfaite ou imparfaite ?", "", F.vs(["Lie le juge", ["écrit préconstitué", "aveu judiciaire", "serment décisoire"]], ["Libre appréciation", ["SMS, e-mail", "témoignage", "aveu extrajudiciaire"]])],
      ["Faut-il un écrit ?", "La preuve est libre, sauf pour un **acte civil** de plus de **1 500 €**.", F.flow(["Acte civil ?", "Plus de 1 500 € ?", "Écrit"])],
      ["Preuve déloyale au civil", "", F.time([["2011", "irrecevable"], ["2016, 2020", "illicite admise si indispensable et proportionnée"], ["22 déc. 2023", "illicite ou déloyale : **mise en balance**"]])]
    ] },
    { ch: "droit-methodo", s: "Le cas pratique", t: "Méthode du cas pratique", c: [
      ["Les cinq étapes", "", F.steps(["Qualifier les faits", "Poser la question de droit", "Énoncer la règle", "Appliquer aux faits : « En l’espèce… »", "Conclure : « Par conséquent… »"])],
      ["Du général au particulier", "La règle est **générale** : aucun nom du cas dedans.", F.flow(["Règle", "Faits", "Solution"])],
      ["Exemple", "Paul doit 15 000 € à François. Marié sans contrat : communauté réduite aux acquêts. La voiture achetée après le mariage est un bien commun, **donc** saisissable."],
      ["Écrire ou bannir ?", "", F.vs(["À utiliser", ["donc, ainsi", "or, en l’espèce", "il en résulte que"]], ["À bannir", ["je pense que", "selon moi", "une réponse sans justification"]])]
    ] }
  ] }));
