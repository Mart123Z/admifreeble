/* Carte mentale : Responsabilité juridique */
CARTE.add("respjur", F => ({
  sub: "Des biens que l’on possède, des dommages que l’on répare, des contrats que l’on respecte.",
  b: [
    { ch: "respjur-1", s: "Qualifier un bien", t: "Qualifier un bien", c: [
      ["Chose ou bien ?", "Tout bien est une chose, mais toute chose n’est pas un bien.", F.svg(292, 132, '<ellipse class="cm-ve" cx="146" cy="66" rx="138" ry="62"/><ellipse class="cm-ve v2" cx="186" cy="74" rx="84" ry="42"/><text x="62" y="44" text-anchor="middle" class="cm-b">Choses</text><text x="54" y="70" text-anchor="middle">air, lumière</text><text x="186" y="68" text-anchor="middle" class="cm-b">Biens</text><text x="186" y="87" text-anchor="middle">choses appropriables</text>', "Les biens sont une partie des choses")],
      ["Trois sortes d’immeubles", "", F.tree("Immeuble (art. 517)", [["Par nature", "fixé au sol : terrain, maison, arbre"], ["Par destination", "mobile, mais accessoire d’un immeuble : tracteur de la ferme"], ["Par l’objet", "droit sur un immeuble : usufruit, servitude"]])],
      ["Trois sortes de meubles", "", F.tree("Meuble", [["Par nature", "se déplace : voiture, armoire"], ["Par détermination de la loi", "biens incorporels : créance, marque, parts sociales"], ["Par anticipation", "va être détaché du sol : récolte vendue sur pied"]])],
      ["Une pomme, trois étiquettes", "", F.tab(null, [["Sur l’arbre", "immeuble par nature"], ["Récolte déjà vendue", "meuble par anticipation"], ["Dans mon panier", "meuble par nature"]])],
      ["Fongible, consomptible, corporel", "", F.tab(["Mot", "Sens"], [["Fongible", "remplaçable : argent, blé"], ["Consomptible", "détruit par le premier usage : aliments"], ["Corporel", "on peut le toucher : une table"]])],
      ["Droit réel ou personnel ?", "", F.vs(["Réel", ["porte sur une **chose**", "opposable à **tous**", "propriété, usufruit"]], ["Personnel", ["vise une **personne**", "opposable au **débiteur**", "créance de loyer"]])],
      ["Sans maître", "Perdu n’est pas abandonné : l’abandon suppose la volonté de renoncer.", F.tab(null, [["Choses communes", "à personne, pour tous : air, eau de mer"], ["Res nullius", "jamais eu de maître : coquillage"], ["Res derelictae", "abandonnées par leur maître"]])]
    ] },
    { ch: "respjur-2", s: "Droit de propriété", t: "Le droit de propriété", c: [
      ["Trois attributs", "Ce que le propriétaire **peut faire**.", F.tree("Propriété (art. 544)", [["Usus", "utiliser, ou ne pas utiliser"], ["Fructus", "percevoir les fruits : loyers, récolte"], ["Abusus", "disposer : vendre, donner, détruire"]])],
      ["Propriété démembrée", "", F.vs(["Usufruitier", ["usus", "fructus"]], ["Nu-propriétaire", ["abusus"]])],
      ["Trois caractères", "Ce que le droit **est**, avec ses limites.", F.tab(["Caractère", "Limites"], [["Absolu", "loi, expropriation, voisinage"], ["Exclusif", "mitoyenneté, copropriété, indivision"], ["Perpétuel", "possession prolongée d’un tiers"]])],
      ["Conflits de voisinage", "", F.vs(["Abus de droit", ["Clément-Bayard, 1915", "intention de nuire", "**et** aucun intérêt personnel", "avec faute"]], ["Trouble anormal", ["art. 1253", "gêne excessive", "intention inutile", "**sans** faute"]])],
      ["Empiètement", "Même minuscule et de bonne foi, il doit cesser. Le juge cherche d’abord si **raboter** suffit (2016)."],
      ["Dessus et dessous", "La propriété du sol emporte les deux (art. 552).", F.svg(292, 164, '<path class="cm-ax" d="M10 84H282"/><path class="cm-gd" d="M196 8V156"/><path class="cm-bx" d="M18 84V48L46 26L74 48V84z"/><path class="cm-ln" d="M236 84V44M236 60L172 48M236 84L176 116"/><circle class="cm-ve v2" cx="236" cy="34" r="22"/><text x="46" y="70" text-anchor="middle">chez toi</text><text x="138" y="16" text-anchor="middle" class="cm-b">branches</text><text x="138" y="33" text-anchor="middle">le voisin coupe</text><text x="126" y="112" text-anchor="middle" class="cm-b">racines</text><text x="126" y="129" text-anchor="middle">tu coupes toi-même</text>', "Branches : le voisin coupe. Racines : tu coupes toi-même")]
    ] },
    { ch: "respjur-3", s: "Devenir propriétaire", t: "Devenir propriétaire", c: [
      ["Par le contrat", "La propriété passe **dès l’accord**, même sans livraison ni paiement (art. 1196).", F.tab(["Transfert retardé", "Jusqu’à"], [["Réserve de propriété", "paiement complet"], ["Chose future", "achèvement"], ["Chose fongible", "individualisation"]])],
      ["Quelqu’un construit chez moi", "Article 555.", F.vs(["De bonne foi", ["je **garde**", "et j’indemnise"]], ["De mauvaise foi", ["je garde et j’indemnise", "**ou** je fais démolir à ses frais"]])],
      ["Posséder", "Le locataire a le corpus, pas l’animus : il n’est pas possesseur.", F.venn(["Corpus", "agir en maître"], ["Animus", "se croire maître"], "Il possède")],
      ["Possession utile", "Quatre qualités.", F.ul(["**Continue** : actes réguliers", "**Paisible** : sans violence", "**Publique** : visible", "**Non équivoque** : sans ambiguïté"])],
      ["Combien de temps ?", "Immeuble : 10 ans si bonne foi **et** juste titre, sinon 30 ans (art. 2272).", F.bar([["Meuble, bonne foi", 0, "immédiat"], ["Immeuble, abrégée", 10, "10 ans"], ["Immeuble, droit commun", 30, "30 ans"]])],
      ["Meuble perdu ou volé", "Le propriétaire peut le revendiquer pendant **3 ans** (art. 2276). Acheté dans un marché ou chez un marchand : il rembourse le prix."],
      ["Le trésor", "Caché, sans propriétaire connu, trouvé par **hasard** chez autrui :", F.share([["Inventeur", 1, "moitié"], ["Propriétaire du fonds", 1, "moitié"]])]
    ] },
    { ch: "respjur-4", s: "Fait personnel", t: "La responsabilité du fait personnel", c: [
      ["Pénale ou civile ?", "Un même fait peut entraîner les deux.", F.vs(["Pénale", ["**punir**", "ministère public", "amende, prison"]], ["Civile", ["**réparer**", "la victime", "dommages et intérêts"]])],
      ["Quelle responsabilité civile ?", "Pas de choix : c’est la règle du **non-cumul** (1922).", F.tree("Le dommage vient-il d’un contrat inexécuté ?", [["Oui", "contractuelle"], ["Non", "extracontractuelle : fait personnel, des choses ou d’autrui"]])],
      ["Trois conditions", "", F.flow(["Fait générateur", "Lien de causalité", "Dommage"])],
      ["La faute (art. 1240)", "S’écarter d’une personne **raisonnable et avisée**. La victime la prouve. Le discernement n’est pas exigé : un très jeune enfant peut être fautif.", F.tree("Trois formes", ["Intention de nuire", "Violation d’une règle", "Comportement déraisonnable"])],
      ["Faits justificatifs", "Ils effacent la faute.", F.tab(null, [["Ordre de la loi", "perquisition"], ["Nécessité", "danger imminent, acte proportionné"], ["Légitime défense", "immédiate, nécessaire, proportionnée"], ["Consentement", "dommage matériel seulement"]])],
      ["Pourquoi distinguer ?", "", F.tab(["", "Contrat", "Hors contrat"], [["Dommage", "prévisible", "même imprévisible"], ["Clause limitative", "possible", "sans effet"]])]
    ] },
    { ch: "respjur-5", s: "Fait des choses", t: "La responsabilité du fait des choses", c: [
      ["De plein droit", "Article 1242, alinéa 1 : **aucune faute à prouver**.", F.flow(["Une chose", "Rôle actif", "Un gardien", "Dommage"])],
      ["Le rôle actif", "Présumé dans **un seul cas**. Sinon, la victime prouve l’anormalité : état, position ou dangerosité.", F.tab(["", "Contact", "Sans contact"], [["En mouvement", "**présumé**", "à prouver"], ["Inerte", "à prouver", "à prouver"]])],
      ["Le gardien", "Arrêt Franck, 1941. Le propriétaire est présumé gardien.", F.tree("Maîtrise de la chose", [["Usage", "s’en servir"], ["Direction", "décider comment"], ["Contrôle", "la surveiller"]])],
      ["La garde change de main", "Un salarié n’est jamais gardien : il n’a pas la direction.", F.vs(["Transfert volontaire", ["prêt", "location"]], ["Involontaire", ["vol"]])],
      ["Structure ou comportement ?", "", F.vs(["Structure", ["défaut interne", "fabricant ou propriétaire"]], ["Comportement", ["mauvais usage", "celui qui l’utilise"]])],
      ["Deux régimes spéciaux", "Une simple tuile qui tombe n’est pas une ruine.", F.tab(["", "Animal", "Ruine"], [["Article", "1243", "1244"], ["Responsable", "gardien", "propriétaire"], ["Preuve en plus", "aucune", "mauvais entretien ou vice de construction"]])],
      ["Naissance de la règle", "", F.time([["1896 · Teffaine", "l’alinéa 1 devient une règle autonome"], ["1930 · Jand’heur", "plus de faute à prouver"], ["1941 · Franck", "définition de la garde"], ["1984 · Gabillet", "un enfant de 3 ans peut être gardien"]])]
    ] },
    { ch: "respjur-6", s: "Fait d’autrui", t: "La responsabilité du fait d’autrui", c: [
      ["Qui répond de qui ?", "", F.tree("Article 1242", [["Parents", "leur enfant mineur"], ["Commettant", "son préposé"], ["Artisan", "son apprenti : faute présumée"], ["Instituteur", "son élève : faute à prouver"], ["Centre, club", "principe général, Blieck (1991)"]])],
      ["Les parents", "Un **simple fait** de l’enfant suffit, même non fautif (Levert, 2001).", F.steps(["Autorité parentale", "Enfant mineur", "Fait de l’enfant", "Pas confié à un tiers par une décision"])],
      ["La cohabitation a disparu", "", F.time([["28 juin 2024", "les deux parents répondent, même sans vivre avec l’enfant"], ["23 juin 2025", "la loi supprime « habitant avec eux »"]])],
      ["Le commettant", "Article 1242, alinéa 5.", F.flow(["Lien de préposition", "Faute du préposé", "Dans ses fonctions"])],
      ["Abus de fonction", "Le commettant échappe si les trois sont réunis.", F.ul(["sans **autorisation**", "but **étranger** à ses attributions", "**hors** de ses fonctions"])],
      ["Et le préposé ?", "", F.vs(["Protégé", ["reste dans sa mission", "Costedoat, 2000"]], ["Responsable", ["infraction pénale intentionnelle", "Cousin, 2001"]])],
      ["Le club sportif", "Il répond de ses joueurs seulement si une **règle du jeu** a été violée (2007)."]
    ] },
    { ch: "respjur-7", s: "Préjudice & causalité", t: "Préjudice, causalité et exonération", c: [
      ["Dommage ou préjudice ?", "Réparer **tout** le préjudice, mais **rien que** le préjudice.", F.flow(["Dommage : l’atteinte", "Préjudice : la conséquence", "Réparation"])],
      ["Un préjudice réparable", "", F.tab(null, [["Certain", "pas hypothétique"], ["Licite", "pas la perte d’un gain illégal"], ["Personnel", "victime directe ou par ricochet"]])],
      ["Deux familles", "", F.vs(["Patrimonial", ["frais de santé", "perte de salaire", "bien abîmé"]], ["Extrapatrimonial", ["souffrances", "esthétique, agrément", "perte d’un proche"]])],
      ["Perte de chance", "L’indemnité suit la probabilité : elle reste **inférieure** au gain espéré. Exemple inventé, 60 chances sur 100 :", F.bar([["Gain espéré", 10000, "10 000 €"], ["Indemnité", 6000, "6 000 €"]])],
      ["Deux théories de la causalité", "Les juges utilisent l’une ou l’autre.", F.vs(["Équivalence", ["**toutes** les conditions nécessaires", "le cheval et le bagage, 1971"]], ["Adéquate", ["seulement la cause **normale**", "la petite voleuse, 1985"]])],
      ["Force majeure", "Trois caractères, tous nécessaires.", F.ul(["**extérieure**", "**imprévisible**", "**irrésistible**"])],
      ["Sans force majeure ?", "Avec elle, l’exonération est totale. Sans elle :", F.tab(["Cause", "Exonération"], [["Événement naturel", "aucune"], ["Fait d’un tiers", "aucune envers la victime, puis recours"], ["Faute de la victime", "**partielle**"]])]
    ] },
    { ch: "respjur-8", s: "Le contrat", t: "Le contrat : définition et classification", c: [
      ["Un accord de volontés", "Le même lien, vu des deux côtés (art. 1101).", F.svg(292, 104, '<rect class="cm-bx" x="6" y="34" width="86" height="36" rx="8"/><rect class="cm-bx" x="200" y="34" width="86" height="36" rx="8"/><text x="49" y="57" text-anchor="middle" class="cm-b">Débiteur</text><text x="243" y="57" text-anchor="middle" class="cm-b">Créancier</text><path class="cm-ln" d="M96 52H190"/><path class="cm-ah" d="M188 47L198 52L188 57z"/><text x="146" y="44" text-anchor="middle">prestation</text><text x="49" y="90" text-anchor="middle" class="cm-mu">sa dette</text><text x="243" y="90" text-anchor="middle" class="cm-mu">sa créance</text>', "Le débiteur doit une prestation au créancier")],
      ["Cinq principes", "", F.tab(null, [["Liberté", "contracter ou non, avec qui l’on veut"], ["Force obligatoire", "il tient lieu de loi"], ["Bonne foi", "du début à la fin"], ["Effet relatif", "seules les parties sont obligées"], ["Consensualisme", "l’accord suffit"]])],
      ["Valable à trois conditions", "Article 1128.", F.tree("Validité", [["Consentement", "réel, sérieux, sans vice"], ["Capacité", "sauf mineurs et majeurs protégés"], ["Contenu", "licite et certain"]])],
      ["Classer un contrat", "", F.tab(["Si oui…", "Sinon…"], [["Synallagmatique", "Unilatéral"], ["À titre onéreux", "À titre gratuit"], ["Commutatif", "Aléatoire"], ["De gré à gré", "D’adhésion"], ["Contrat-cadre", "D’application"], ["Instantané", "Successif"]])],
      ["Comment se forme-t-il ?", "", F.tab(null, [["Consensuel", "l’accord : vente, bail"], ["Solennel", "+ une forme : donation"], ["Réel", "+ la remise : dépôt"]])],
      ["Condition ou terme ?", "", F.vs(["Condition", ["événement **incertain**", "si le prêt est accordé"]], ["Terme", ["événement **certain**", "bail au 1er mai"]])],
      ["Clauses réputées non écrites", "", F.ul(["celle qui vide l’**obligation essentielle** (Chronopost, 1996)", "en adhésion, celle qui crée un **déséquilibre significatif**"])]
    ] },
    { ch: "respjur-9", s: "Formation", t: "La formation du contrat", c: [
      ["Vers le contrat", "", F.flow(["Pourparlers", "Avant-contrat", "Offre", "Acceptation", "Contrat"])],
      ["Rompre les pourparlers", "Libre, sauf rupture **abusive** : responsabilité extracontractuelle (Manoukian, 2003).", F.vs(["Réparé", ["frais engagés"]], ["Pas réparé", ["bénéfices attendus", "perte de chance de les obtenir"]])],
      ["Préférence ou promesse ?", "", F.vs(["Pacte de préférence", ["**si** je vends, tu es prioritaire", "art. 1123"]], ["Promesse unilatérale", ["j’ai **déjà** dit oui", "tu lèves l’option", "art. 1124"]])],
      ["Une offre", "**Précise et ferme**, sinon c’est une invitation à négocier.", F.tab(["Proposition", "Offre ?"], [["« Mon ordinateur t’intéresserait ? »", "non"], ["« 500 €, me faire une proposition »", "non"], ["« Je te vends mon MacBook Air de 2018 pour 500 € »", "**oui**"]])],
      ["Retirer son offre", "", F.time([["Avant réception", "retrait libre"], ["Pendant le délai", "retrait fautif : pas de contrat, mais responsabilité"], ["Après le délai", "offre caduque"]])],
      ["Accepter", "Pure et simple. « Oui, mais à 450 € » est une **contre-proposition**. Le silence ne vaut pas acceptation, sauf exceptions."],
      ["À distance", "Le contrat naît quand l’acceptation est **reçue** (art. 1121).", F.flow(["Envoi du oui", "Réception", "Contrat formé"])]
    ] },
    { ch: "respjur-10", s: "Vices du consentement", t: "Les vices du consentement", c: [
      ["Trois vices", "Chacun doit être **déterminant** (art. 1130).", F.tree("Consentement vicié", [["Erreur", "je me suis trompé tout seul"], ["Dol", "on m’a trompé volontairement"], ["Violence", "on m’a forcé"]])],
      ["Quelle erreur compte ?", "Elle doit aussi être excusable.", F.vs(["Nullité", ["qualité essentielle de la prestation", "personne, si elle est déterminante"]], ["Pas de nullité", ["valeur, prix", "simple motif", "aléa accepté"]])],
      ["Le dol", "", F.tree("Tromper pour obtenir un oui", [["Manœuvre", "compteur trafiqué"], ["Mensonge", "affirmation fausse"], ["Réticence dolosive", "silence volontaire"]])],
      ["Le dol rattrape l’erreur", "Une erreur provoquée par un dol est **toujours excusable**, même sur la valeur. Mais taire son estimation du prix n’est pas un dol (Baldus, 2000)."],
      ["La violence", "Physique, morale ou économique. Elle peut venir d’un tiers. Menacer d’un procès est en principe permis."],
      ["Abus de dépendance", "Il faut les trois (art. 1143).", F.flow(["Dépendance", "Abus", "Avantage manifestement excessif"])],
      ["La sanction", "**Nullité relative** : la victime agit pendant 5 ans.", F.tab(["Vice", "Le délai part de"], [["Erreur, dol", "la découverte"], ["Violence", "la fin de la violence"]])]
    ] },
    { ch: "respjur-11", s: "Nullité & inexécution", t: "Nullité et inexécution du contrat", c: [
      ["Première question", "", F.tree("Quand le problème naît-il ?", [["À la formation", "nullité : effacé depuis le début"], ["À l’exécution", "les sanctions de l’article 1217"]])],
      ["Quatre fins de contrat", "", F.tab(null, [["Nullité", "mal formé : rétroactif"], ["Résolution", "mal exécuté"], ["Résiliation", "contrat qui dure : avenir seulement"], ["Caducité", "un élément essentiel disparaît"]])],
      ["Absolue ou relative ?", "5 ans pour agir dans les deux cas.", F.vs(["Absolue", ["intérêt **général**", "tout intéressé", "contenu illicite"]], ["Relative", ["intérêt **privé**", "la personne protégée", "vice, incapacité"]])],
      ["Cinq sanctions", "Les dommages et intérêts se cumulent avec les autres.", F.tree("Article 1217", [["Exception d’inexécution", "j’arrête aussi"], ["Exécution forcée", "tu fais ce que tu as promis"], ["Réduction du prix", "je garde, je paie moins"], ["Résolution", "fin du contrat"], ["Dommages et intérêts", "réparer le préjudice"]])],
      ["Résultat ou moyens ?", "", F.vs(["De résultat", ["atteindre le but", "résultat absent : ça suffit", "livrer un colis"]], ["De moyens", ["faire de son mieux", "la victime prouve la faute", "soigner un patient"]])],
      ["Impossible ou trop cher ?", "", F.vs(["Force majeure", ["exécution **impossible**", "suspension ou fin", "art. 1218"]], ["Imprévision", ["exécution **ruineuse**", "renégocier", "art. 1195"]])],
      ["L’imprévision", "", F.steps(["Renégocier, en continuant d’exécuter", "D’accord : fin ou adaptation", "Pas d’accord : le juge révise ou met fin"])]
    ] }
  ]
}));
