/* Carte mentale : APTB II, IA et esprit critique */
CARTE.add("aptbii", F => ({
  sub: "Comprendre l’IA, repérer ses erreurs et les nôtres, garder l’effort de penser.",
  b: [
    { ch: "aptbii-1", s: "Qu’est-ce que l’IA ?", t: "Qu’est-ce que l’intelligence artificielle ?", c: [
      ["L’idée de départ", "**McCarthy**, années 1950 : des actions qui seraient jugées **intelligentes** si un humain les faisait."],
      ["Une définition impossible ?", "", F.flow(["Définir l’IA", "comme l’humain", "Définir l’intelligence", "aucun consensus"])],
      ["Neuf intelligences (Gardner)", "", F.ul(["**Soi** : intrapersonnelle", "**Les autres** : interpersonnelle", "**Le corps et l’espace** : corporelle, spatiale", "**Les signes** : logique, verbale, musicale", "**Le monde** : naturaliste, existentielle"])],
      ["Cinq facettes (Copeland)", "", F.tab(["Facette", "Exemple"], [["Apprentissage", "détecter une fraude"], ["Raisonnement", "prédire un achat"], ["Problèmes", "gagner aux échecs"], ["Perception", "voiture autonome"], ["Langage", "ChatGPT, DeepL"]])],
      ["Un mot qui fait vendre", "Start-up « IA » en Europe :", F.share([["sans véritable IA", 40], ["avec IA", 60]])],
      ["Deux avis opposés", "", F.vs(["McCarthy", ["agir **comme** un humain intelligent"]], ["Luc Julia", ["simuler n’est **pas** comprendre"]])]
    ] },
    { ch: "aptbii-2", s: "Réponses et erreurs", t: "Comment une IA répond, et se trompe", c: [
      ["Prédire la suite", "Le mot le plus **probable**, pas le plus **vrai**. (Exemple imaginé.)", F.bar([["Le chat boit du… lait", 70, "probable"], ["… café", 15, "rare"], ["… béton", 2, "très rare"]])],
      ["Le trajet d’une réponse", "", F.flow(["Corpus", "Entraînement", "Prompt", "Prédiction", "Réponse"])],
      ["Trois hallucinations", "Fausses, plausibles, assurées.", F.tree("Qu’est-ce qui est faux ?", [["Le fait", "invention"], ["La source", "attribution"], ["La consigne", "fidélité"]])],
      ["Trois biais de l’IA", "", F.tab(null, [["Corpus", "les données"], ["Algorithmique", "les notes humaines"], ["Prompt", "ma question"]])],
      ["LLM grooming", "Inonder Internet de désinformation pour **contaminer** les futures réponses."],
      ["Étude de cas", "Une source citée n’est pas une source respectée.", F.vs(["Copilot / BBC", ["fausse cause : les médecins", "en réalité : **la police**"]], ["Gemini / Radio France", ["**satire** prise au sérieux", "Wikipédia ajouté"]])]
    ] },
    { ch: "aptbii-3", s: "Esprit critique", t: "Esprit critique, vigilance et biais", c: [
      ["Trois questions", "", F.steps(["**Est-ce vrai ?** vigilance épistémique", "**Est-ce juste ?** vigilance éthique", "**Est-ce que je l’assume ?** responsabilité cognitive"])],
      ["Autonomie ou hétéronomie", "", F.vs(["Autonomie", ["je produis et j’évalue mes idées"]], ["Hétéronomie", ["une autorité pense pour moi"]])],
      ["Servitude volontaire", "**La Boétie** : renoncer à sa liberté en échange du confort."],
      ["J’y crois parce que…", "", F.tree("Biais de l’utilisateur", [["Cela me donne raison", "confirmation"], ["C’est une machine", "automatisation"], ["C’est bien écrit", "plausibilité"]])],
      ["Anthropomorphisation", "Prêter des **intentions** ou des **émotions** à l’IA : attachement et confiance."]
    ] },
    { ch: "aptbii-4", s: "Système 1 et 2", t: "Système 1 et Système 2 (Kahneman)", c: [
      ["Deux vitesses", "", F.vs(["Système 1", ["rapide", "automatique", "visage en colère"]], ["Système 2", ["lent", "délibéré", "17 × 24"]])],
      ["Qui décide ?", "Le Système 2 reste souvent en **mode mineur**.", F.flow(["Système 1 suggère", "Système 2 valide ou corrige"])],
      ["Budget d’attention", "Deux tâches exigeantes se gênent.", F.q4(["2ᵉ tâche facile → difficile"], ["1ʳᵉ tâche"], ["la 1ʳᵉ souffre", "à éviter", "possible", "la 2ᵉ souffre"])],
      ["Le gorille invisible", "Qui le voit en comptant les passes ?", F.share([["le voient", 50, "environ la moitié"], ["ne voient rien", 50, "près de la moitié"]])],
      ["Rapide ≠ inné", "Lire, jouer aux échecs : la **pratique** rend automatique."]
    ] },
    { ch: "aptbii-5", s: "Apprendre", t: "Apprendre vraiment (Dehaene)", c: [
      ["La boucle", "", F.cyc(["Prédire", "Vérifier", "Corriger", "Espacer"], "Se tester")],
      ["Roediger : même temps", "Mémoire après 48 h.", F.cols([["8 études", 1, "+"], ["6 + 2 tests", 2, "++"], ["4 + 4 tests", 3, "+++"]], { h: 130, note: "Classement seulement, sans chiffres réels." })],
      ["L’illusion de savoir", "", F.vs(["Mémoire de travail", ["juste après la lecture", "se dissipe vite"]], ["Long terme", ["des jours plus tard", "se construit par le test"]])],
      ["Consolider", "", F.flow(["Lent, conscient", "pratique", "Rapide, automatique"])],
      ["Pourquoi automatiser ?", "Pour **libérer l’attention** : on réfléchit mieux quand on ne déchiffre plus."],
      ["Le sommeil", "Le cerveau **rejoue** la journée et consolide."]
    ] },
    { ch: "aptbii-6", s: "Déléguer ou penser", t: "Penser avec l’IA, sans lui déléguer sa pensée", c: [
      ["Qui commence ?", "", F.vs(["Pensée assistée", ["moi d’abord", "l’IA enrichit"]], ["Pensée déléguée", ["l’IA d’abord", "je suis passif"]])],
      ["La pente", "", F.steps(["Externalisation", "Désengagement", "Illusion de compétence", "Dette", "Dépendance"])],
      ["Quatre feux", "", F.tab(null, [["🟢 Vert", "me tester, me contredire"], ["🟡 Jaune", "orthographe, mise en forme"], ["🟠 Orange", "plan préliminaire"], ["🔴 Rouge", "comprendre, lire, analyser, décider"]])],
      ["Homogénéisation", "Qualité **individuelle** en hausse, diversité **collective** en baisse."],
      ["Cinq engagements", "", F.ul(["Autonomie", "Vigilance", "Transparence", "Apprentissage", "Responsabilité"])],
      ["Un bon prompt", "Il réduit les erreurs, il ne dispense pas de vérifier.", F.flow(["Précis", "Structuré", "Contextualisé", "Divisé en étapes"])]
    ] },
    { ch: "aptbii-7", s: "Humain ou chatbot ?", t: "Humain ou chatbot : à qui je parle ?", c: [
      ["Trompés par GPT-4.5", "Évaluateurs, mars 2025.", F.share([["l’ont cru humain", 73], ["non", 27]])],
      ["Confusion ontologique", "La frontière entre **naturel** et **artificiel** devient floue."],
      ["Ce qui est en jeu", "", F.tab(null, [["Sécurité", "données personnelles"], ["Santé", "compassion simulée"], ["Entreprise", "promesse erronée"], ["Débat public", "faux avis citoyens"]])],
      ["Questions pièges", "Des indices, pas des preuves.", F.tree("Tester", [["Souvenir partagé", "« quel restaurant, déjà ? »"], ["Absurdité", "« un triangle invisible »"], ["Actualité locale", "« la coupure d’hier »"]])],
      ["AI Act", "Depuis août 2026, un chatbot doit être **identifié** comme une IA."]
    ] },
    { ch: "aptbii-8", s: "Œuvres", t: "Œuvres et philosophes pour penser l’IA", c: [
      ["La question commune", "Que **perd-on** quand un autre fait à notre place ?"],
      ["Frise", "", F.time([["Platon", "l’écriture produit l’oubli"], ["Sénèque", "le temps non vécu est perdu"], ["1577", "La Boétie, la servitude volontaire"], ["1807", "Hegel, le maître dépend de l’esclave"], ["1831", "Balzac, le prix des désirs"], ["1897", "Rostand, les mots d’un autre"], ["1963", "Boulle, une humanité qui ne pense plus"], ["2008", "Wall-E, tout déléguer"], ["2013", "Her, aimer une IA"]])],
      ["Le renversement de Hegel", "", F.vs(["Le maître", ["commande", "perd ses capacités"]], ["L’esclave", ["travaille", "devient autonome"]])],
      ["Teuth et Thamous", "", F.say([["Teuth", "L’écriture est un remède pour la mémoire."], ["Thamous", "Non : elle produira l’oubli."]])],
      ["Citer une œuvre", "", F.flow(["Situer", "Raconter", "Relier"])]
    ] }
  ] }));
