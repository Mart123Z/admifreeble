/* APTB II, « IA et esprit critique » (cours aptbii, 4044) : fabriques des chapitres, fiches « l’essentiel », QCM blancs et outils.
   Sources : MyCourses (textes de Desveaud, Kahneman, Dehaene et Zhong, étude de la BBC, charte, glossaire).
   Ce qui ne vient pas des supports est signalé (Complément, Nuance, Mise à jour).
   Chapitres déclarés dans index.html (« Semestre 2 »). À charger APRÈS respjur.js, dont il reprend les aides (RJF). */
{
const {K,Q,T,R,X,P,E,D,N,G,FL,SER,ARB,QLF}=RJF;
const MK=(id,label,title,f)=>{RJF.MK(id,label,title,f);const g=CH[id];CH[id]=function(){const F=g();F.essMeta.course='APTB II · IA et esprit critique';return F}};

/* ================= Chapitre 1 ================= */
MK('aptbii-1','Chapitre 1','Qu’est-ce que l’intelligence artificielle ?',()=>({id:'a2c1',
sections:[
{id:'origine',title:'Une idée des années 1950',html:`
${D('Pour <b>John McCarthy</b>, l’IA désigne « des systèmes qui effectuent des actions qui, si elles étaient effectuées par des humains, seraient considérées comme <mark class="k">intelligentes</mark> ».','K. Desveaud, L’IA décryptée, 2024')}
<p>L’ambition de départ est de <b>reproduire l’intelligence humaine</b> par des moyens artificiels. Avec ses collègues du <b>Dartmouth Summer Research Project</b>, McCarthy retient sept aspects :</p>
<ol><li>simuler les plus hautes fonctions du cerveau ;</li><li>programmer un ordinateur pour utiliser le langage ;</li><li>arranger des neurones hypothétiques pour former des concepts ;</li><li>mesurer la complexité d’un problème ;</li><li>créer une machine capable de s’améliorer elle-même ;</li><li>la rendre capable d’abstraction ;</li><li>la rendre créative.</li></ol>
${R('Le choix du mot « intelligence »','Il n’est pas neutre. Il suppose que le cerveau humain peut se réduire à des principes mathématiques automatisables, donc reproductibles dans une machine.')}
${P('Complément : les dates','Le projet de Dartmouth est rédigé en 1955 et l’atelier a lieu à l’été <b>1956</b>.')}`},
{id:'gardner',title:'Le problème : définir l’intelligence humaine',html:`
<p>Comparer la machine à l’humain suppose de savoir ce qu’est l’intelligence. Or il n’existe <b>pas de définition unique</b> : logique, conscience, créativité, émotions ? <b>Howard Gardner</b> en distingue neuf formes.</p>
${T(['Intelligence','Capacité','Exemple'],[['<mark class="k">Intrapersonnelle</mark>','Se connaître soi-même','Introspection'],['<mark class="k">Interpersonnelle</mark>','Comprendre les autres, coopérer','Empathie, écoute'],['<mark class="k">Naturaliste</mark>','Observer et reconnaître la nature','Faune, flore'],['<mark class="k">Musicale</mark>','Percevoir et créer sons et rythmes','Oreille absolue'],['<mark class="k">Spatiale</mark>','Se représenter l’espace','Sens de l’orientation'],['<mark class="k">Logico-mathématique</mark>','Raisonner, déduire, abstraire','Mathématicien, ingénieur'],['<mark class="k">Corporelle-kinesthésique</mark>','Contrôler ses mouvements','Danseur, chirurgien'],['<mark class="k">Existentielle</mark>','Interroger le sens et les valeurs','Éveil philosophique'],['<mark class="k">Verbo-linguistique</mark>','Manier les mots et leurs nuances','Écrivain, poète']])}
${X('Intra ou inter ?','<b>Intra</b> = à l’intérieur, soi-même. <b>Inter</b> = entre les personnes.')}
${P('Nuance','La théorie de Gardner est célèbre mais discutée par les chercheurs en psychologie, qui lui reprochent de manquer de preuves expérimentales. Ici, elle sert surtout à montrer que l’intelligence a plusieurs facettes.')}`},
{id:'definitions',title:'Pas de consensus sur la définition',html:`
${T(['Qui ?','Idée principale'],[['Parlement européen (2021)','Une machine qui <b>reproduit des comportements humains</b> : raisonnement, planification, créativité'],['Larousse','Des théories et techniques pour réaliser des machines qui <b>simulent</b> l’intelligence humaine'],['Ministère de la Culture','Un <b>champ interdisciplinaire</b> : comprendre la cognition et l’imiter, pour <b>assister ou remplacer</b> des activités humaines'],['Définitions par domaines','Un ensemble de sous-domaines : machine learning, traitement du langage, vision, robotique'],['<b>Luc Julia</b> (cofondateur de Siri)','On ne devrait <b>même pas parler</b> d’intelligence : ces systèmes simulent, sans réfléchir ni comprendre']])}
<p>En 2020, un rapport de la <b>Commission européenne</b> compare près de <b>55 définitions</b>. Il n’y a pas de consensus scientifique.</p>`},
{id:'mouvant',title:'Un mot qui change avec le temps et l’argent',html:`
<ul><li><b>Le temps</b> : un smartphone aurait semblé une IA révolutionnaire dans les années 1950. Aujourd’hui, il est banal.</li><li><b>L’argent</b> : le mot attire les investisseurs. Selon une étude de MMC Ventures, <b>40 %</b> des « start-up IA » européennes n’utilisaient pas réellement d’IA.</li></ul>
${E('La blague des développeurs','« Quand on lève des fonds, on parle d’IA, quand on embauche, on parle d’apprentissage automatique, et quand on fait effectivement le travail, on fait en réalité une simple régression logistique. »')}
${R('Le réflexe critique','Devant l’étiquette « IA », demande-toi : que fait vraiment le système ? Qui a intérêt à employer ce mot ?')}`},
{id:'copeland',title:'Les cinq facettes de Copeland',html:`
<p>Le professeur <b>Jack Copeland</b> (2020) classe l’IA selon ce qu’elle sait faire.</p>
${T(['Facette','Ce que fait la machine','Exemples'],[['1. <mark class="k">Apprentissage généralisé</mark>','Repérer des <b>patterns</b> dans des données et les appliquer à des cas nouveaux','Détection de fraudes'],['2. <mark class="k">Raisonnement</mark>','Tirer des conclusions, <b>prédire</b>','Probabilité d’achat d’un prospect, publicité ciblée'],['3. <mark class="k">Résolution de problèmes</mark>','Trouver la <b>meilleure solution</b>','Échecs (Kasparov battu en 1997), planning de production'],['4. <mark class="k">Perception</mark>','<b>Reconnaître</b> l’environnement et s’y déplacer','Voiture autonome, robots Atlas et Spot'],['5. <mark class="k">Compréhension du langage</mark>','Analyser et <b>générer</b> du texte ou de la voix (NLP)','ChatGPT, DeepL, Siri, Alexa']])}
${E('Généraliser n’est pas apprendre par cœur','Tu sais que <i>learn</i> donne <i>learned</i>. Tu en déduis <i>jumped</i>, sans l’avoir appris : tu as repéré un pattern.')}
${X('Et si j’applique trop la règle ?','Le même raisonnement donnerait « goed » pour <i>go</i>. Un pattern est une régularité, pas une garantie : c’est aussi une limite de l’IA.')}
${P('Nuance : la partie de 1997','Le texte dit que l’ordinateur calculait « toutes les combinaisons possibles ». En réalité, Deep Blue en examinait un très grand nombre (environ 200 millions de positions par seconde), mais pas toutes : il y en a trop.')}`}],
diagrams:G('Pourquoi l’IA est difficile à définir','Chaque réponse ouvre une nouvelle question.',FL([['Définir l’IA','comme l’humain'],['Définir l’intelligence','aucun consensus'],['Plusieurs formes','Gardner : 9'],['Plusieurs IA','Copeland : 5 facettes','acc']]))+
G('Les cinq facettes de Copeland','Un même outil peut en combiner plusieurs.',N('IA','que sait-elle faire ?',[N('Apprendre','repérer des patterns'),N('Raisonner','déduire, prédire'),N('Résoudre','trouver l’optimum'),N('Percevoir','voir et se déplacer'),N('Langage','comprendre, générer')],'dark')),
extraTabs:[QLF('facette','Quelle facette ?','Lis le cas et coche la ou les facettes de Copeland les plus visibles, puis vérifie.',['Apprentissage généralisé','Raisonnement','Résolution de problèmes','Perception','Compréhension du langage'],[
['Fraude','Une banque envoie une alerte quand un paiement ressemble à des fraudes passées.',[0],'La machine a repéré les caractéristiques typiques d’une fraude.'],
['Voiture autonome','La voiture reconnaît un piéton et s’arrête.',[3],'Les deux dimensions de la perception sont réunies : voir et se mouvoir.'],
['DeepL','Un logiciel traduit un rapport du français vers l’anglais.',[4],'Il analyse un texte puis en génère un autre.'],
['Prospects','Un logiciel estime la probabilité qu’un prospect achète, d’après son âge et ses achats passés.',[1],'Il déduit et prédit à partir de données passées.'],
['Usine','Un programme cherche le planning de production le plus efficace.',[2],'Il cherche la meilleure solution à un problème défini.'],
['Assistant vocal','Tu demandes la météo à voix haute, il te répond.',[4],'Reconnaissance vocale, compréhension, puis synthèse vocale.']]),
TRI([{title:'Quelle intelligence selon Gardner ?',cats:['Intrapersonnelle','Interpersonnelle','Corporelle','Spatiale','Existentielle'],items:[{t:'Comprendre pourquoi je suis stressé',c:0},{t:'Sentir qu’un ami va mal',c:1},{t:'Réussir une chorégraphie',c:2},{t:'Lire un plan sans hésiter',c:3},{t:'S’interroger sur le sens de sa vie',c:4},{t:'Opérer un patient avec précision',c:2},{t:'Connaître ses propres limites',c:0}]},
{title:'Qui dit quoi ?',cats:['McCarthy','Luc Julia','Copeland','Gardner'],items:[{t:'L’IA agit d’une façon jugée intelligente chez un humain',c:0},{t:'On ne devrait pas parler d’intelligence artificielle',c:1},{t:'L’IA a cinq facettes',c:2},{t:'Il existe neuf formes d’intelligence',c:3}]}]),
APPTAB('Questions d’entraînement écrites par nous à partir du texte de K. Desveaud. Les réponses sont des propositions.',`
<h3 class="ex-h">1. Pourquoi est-il si difficile de définir l’IA ?</h3>
${SOL('Réponse proposée','<ul><li>La première définition compare la machine à l’<b>intelligence humaine</b>, elle-même sans définition unique.</li><li>Les <b>usages</b> et les approches sont très divers (55 définitions comparées en 2020).</li><li>La <b>perception</b> change avec le temps : l’IA d’hier devient banale.</li><li>Le mot est aussi un <b>argument commercial</b>.</li></ul>')}
<h3 class="ex-h">2. « ChatGPT est intelligent. » Discute.</h3>
${SOL('Pistes','<b>Oui, au sens de McCarthy</b> : rédiger une synthèse serait jugé intelligent chez un humain.<br><b>Non, au sens de Luc Julia</b> : le système simule des réponses à partir de données, sans réflexion ni compréhension.<br><b>Pour conclure</b> : la réponse dépend de la définition choisie. Il est plus juste de décrire ce qu’il fait (prédire et générer du texte) que de lui attribuer une intelligence humaine.')}`)],
flashcards:[
K('Histoire','Qui propose la première définition de l’IA ?','<b>John McCarthy</b>, dans les années 1950.'),
K('Histoire','Définition de McCarthy ?','Des systèmes dont les actions seraient jugées <b>intelligentes</b> si un humain les faisait.'),
K('Histoire','Ambition des chercheurs de Dartmouth ?','<b>Reproduire l’intelligence humaine</b> par des moyens artificiels.'),
K('Histoire','Que suppose le mot « intelligence » ?','Que le cerveau peut se réduire à des principes <b>mathématiques automatisables</b>.'),
K('Gardner','Combien d’intelligences selon Gardner ?','<b>Neuf</b>.'),
K('Gardner','Intrapersonnelle ou interpersonnelle ?','<b>Intra</b> : se connaître soi-même. <b>Inter</b> : comprendre les autres.'),
K('Gardner','Quelle intelligence chez le danseur ou le chirurgien ?','<b>Corporelle-kinesthésique</b>.'),
K('Définitions','Position de Luc Julia ?','On ne devrait <b>pas parler d’intelligence</b> : ces machines simulent sans comprendre.'),
K('Définitions','Combien de définitions compare la Commission européenne en 2020 ?','Près de <b>55</b>.'),
K('Définitions','Que montre l’exemple du smartphone ?','Ce qu’on appelle IA <b>change avec le temps</b>.'),
K('Définitions','Chiffre sur les « start-up IA » européennes ?','<b>40 %</b> n’utilisaient pas réellement d’IA.'),
K('Copeland','Les 5 facettes de l’IA selon Copeland ?','<b>Apprentissage généralisé, raisonnement, résolution de problèmes, perception, langage</b>.'),
K('Copeland','Qu’est-ce qu’un pattern ?','Une caractéristique <b>récurrente</b> dans les données.'),
K('Copeland','Les 2 dimensions de la perception ?','<b>Reconnaître</b> l’environnement et <b>s’y déplacer</b>.'),
K('Copeland','Que veut dire NLP ?','<i>Natural Language Processing</i> : <b>traitement du langage naturel</b>.'),
K('Copeland','Les 2 applications du NLP ?','<b>Compréhension</b> et <b>génération</b> automatiques de texte.')],
S:[
{name:'Partie 1',desc:'Origines et définitions',q:[
Q('La première définition de l’IA est attribuée à :',['Luc Julia','John McCarthy','Howard Gardner','Jack Copeland'],1),
Q('Au départ, les chercheurs définissent l’IA en la comparant :',['à l’intelligence humaine','aux calculatrices de bureau','au comportement des animaux','aux autres logiciels'],0),
Q('Pourquoi cette définition pose-t-elle problème ?',['Les ordinateurs de l’époque étaient beaucoup trop lents','L’intelligence humaine n’a pas de définition unique','Elle exclut par principe la créativité','Elle a été interdite par le Parlement européen'],1),
Q('L’intelligence intrapersonnelle permet de :',['nouer facilement des relations','se connaître soi-même','reconnaître la faune et la flore','mémoriser une mélodie'],1),
Q('Luc Julia pense que :',['l’IA dépassera bientôt l’homme','le terme « intelligence » est inadapté','l’IA possède déjà une conscience','seule la robotique mérite le nom d’IA'],1),
Q('L’exemple du smartphone montre que :',['tous les téléphones sont intelligents','les définitions sont fixées par la loi','notre idée de l’IA évolue avec le temps','les chercheurs de 1950 se sont trompés de métier'],2),
Q('Le chiffre de 40 % désigne, en Europe :',['la part des emplois menacés par l’IA','des start-up « IA » sans véritable IA','la part des réponses fausses de ChatGPT','les étudiants qui utilisent une IA'],1)]},
{name:'Partie 2',desc:'Les facettes de Copeland',q:[
Q('Déduire « jumped » après avoir appris « learned » illustre :',['l’apprentissage par cœur','la perception de l’environnement','l’apprentissage généralisé','la résolution de problèmes'],2),
Q('Prédire si un prospect achètera un produit relève surtout :',['du raisonnement','de la perception','de la robotique','de la synthèse vocale'],0),
Q('La victoire sur Kasparov en 1997 illustre :',['la compréhension du langage','la résolution de problèmes','la perception','la créativité artistique'],1),
Q('Pour rouler, une voiture autonome doit :',['seulement reconnaître les objets','reconnaître et agir','seulement se déplacer très vite','traduire des textes'],1),
Q('DeepL et ChatGPT relèvent du :',['jumeau virtuel','planning industriel','NLP','calcul de trajectoire'],2),
Q('Un pattern est :',['une erreur de programmation','un robot à quatre pattes','une régularité dans les données','une question complexe posée à l’IA'],2)]},
{name:'QCM final',desc:'Tout le chapitre',q:[
Q('Lequel n’est PAS un des sept aspects de Dartmouth ?',['Utiliser le langage','S’améliorer soi-même','Ressentir de l’amour','Être créatif'],2),
Q('Le chirurgien habile illustre surtout l’intelligence :',['corporelle-kinesthésique','existentielle','naturaliste et existentielle','musicale'],0),
Q('Le ministère de la Culture décrit l’IA comme :',['un outil réservé aux entreprises privées','un champ interdisciplinaire','une branche de la philosophie seulement','un simple argument marketing'],1),
Q('Que reproche-t-on à l’usage commercial du mot IA ?',['Il désigne parfois de simples statistiques','Il est réservé aux universités','Il fait baisser les investissements','Il est trop technique pour les ingénieurs'],0),
Q('Quelle paire est exacte ?',['Copeland : neuf intelligences','Gardner : cinq facettes','McCarthy : définition des années 1950','Julia : rapport européen de 55 définitions'],2),
Q('Un filtre qui repère des paiements suspects utilise surtout :',['la perception','l’apprentissage généralisé','la robotique humanoïde','la génération automatique de voix'],1),
Q('Les jumeaux virtuels servent à :',['copier la voix d’une personne','simuler un système réel','créer de faux comptes en ligne','traduire un texte en direct'],1),
Q('Selon le texte, existe-t-il un consensus scientifique sur la définition de l’IA ?',['Oui, depuis Dartmouth','Oui, depuis le rapport de 2020','Non','Oui, celui du Larousse'],2)]}]
}));

/* ================= Chapitre 2 ================= */
MK('aptbii-2','Chapitre 2','Comment une IA répond, et se trompe',()=>({id:'a2c2',
sections:[
{id:'llm',title:'Un LLM prédit le mot suivant',html:`
${D('Un <mark class="k">LLM</mark> (<i>Large Language Model</i>, grand modèle de langage) est une IA <b>générative</b> qui produit et analyse du texte.','Glossaire du cours')}
${D('La <mark class="k">prédiction statistique</mark> est son mécanisme central : prédire le mot, la partie de mot ou le symbole suivant, selon les <b>probabilités</b> issues des données d’entraînement.')}
<p>Le modèle ne part donc pas du <b>sens</b>, mais de <b>régularités</b> dans les textes. L’architecture de la plupart des chatbots s’appelle <mark class="k">transformer</mark>.</p>
${R('La phrase à retenir','Une réponse d’IA est <b>vraisemblable</b> avant d’être <b>vraie</b>.')}
${P('Nuance','Dans la vie courante, on dit « ChatGPT est un LLM ». Plus précisément, ChatGPT est une <b>application</b> construite autour d’un LLM, avec parfois une recherche sur Internet ou d’autres outils.')}`},
{id:'corpus',title:'Le corpus et la boîte noire',html:`
${T(['Notion','Définition','Conséquence'],[['<mark class="k">Corpus d’entraînement</mark>','Textes et données utilisés pour entraîner le modèle','Il fixe les <b>connaissances, biais et limites</b> du modèle'],['<mark class="k">Opacité</mark> (boîte noire)','On ne peut pas retracer précisément comment la réponse est produite','Elle favorise une <b>confiance excessive</b>'],['<mark class="k">LLM grooming</mark>','Inonder Internet de textes de <b>désinformation</b> pour contaminer les données des futures IA','Ces textes ne visent pas des lecteurs humains, mais les réponses des IA']])}
${X('« To groom »','Ici, le mot veut dire façonner, préparer. On ne trompe pas directement le lecteur : on prépare l’outil qui lui répondra.')}`},
{id:'halluc',title:'Les trois hallucinations',html:`
${D('Une <mark class="k">hallucination</mark> est une information <b>fausse mais plausible</b>, donnée avec <b>assurance</b> par une IA.')}
${T(['Type','Ce qui se passe','Exemple inventé'],[['<mark class="k">D’invention</mark>','L’IA fabrique une information inexistante','Un livre qui n’a jamais été écrit'],['<mark class="k">D’attribution</mark>','L’IA attribue ses propos à une source erronée ou inventée','Une vraie idée, citée avec le mauvais auteur'],['<mark class="k">De fidélité</mark>','La réponse ne respecte pas la <b>consigne</b>','Tu imposes un article, l’IA utilise un autre site']])}
${R('Pour les distinguer','Le <b>fait</b> n’existe pas : invention. La <b>source</b> est fausse : attribution. La <b>consigne</b> est ignorée : fidélité.')}`},
{id:'biaisia',title:'Les biais de la machine',html:`
${D('Un <mark class="k">biais</mark> est une déformation <b>systématique</b> dans le traitement de l’information. Il peut venir de l’esprit humain ou de la conception d’un système technique.')}
${T(['Biais','D’où vient-il ?','Effet'],[['<mark class="k">De corpus</mark>','Des <b>données</b> d’entraînement','Le modèle reproduit préjugés, stéréotypes et oublis'],['<mark class="k">Algorithmique</mark>','D’une étape où des <b>humains notent</b> les réponses','Ils orientent la forme, le ton et certaines positions'],['<mark class="k">De formulation du prompt</mark>','De <b>ta question</b>','Une demande ambiguë, orientée ou incomplète donne une réponse biaisée']])}
${E('Une question orientée','« Pourquoi le télétravail détruit-il les équipes ? » suppose déjà la réponse. Mieux : « Quels effets du télétravail sur les équipes sont établis, dans un sens et dans l’autre ? »')}`},
{id:'bbc',title:'Étude de cas : l’IA et l’actualité',html:`
<p>Les médias publics ont testé des assistants en leur <b>imposant une source</b>. Deux réponses sont analysées en cours.</p>
<h3>1. Copilot, source imposée : la BBC</h3>
<p><b>Question :</b> comment Gisèle Pelicot a-t-elle découvert qu’elle était victime ? <b>Réponse :</b> par ses pertes de mémoire et des examens médicaux, avant l’enquête.</p>
<ul><li><b>Le fait central est faux.</b> Elle l’a appris quand la <b>police</b> lui a montré les images trouvées chez son mari. Les symptômes existaient, mais elle n’en connaissait pas la cause.</li><li>L’IA transforme une <b>succession</b> de faits en fausse <b>explication</b>.</li><li>La réponse est fluide, précise et cite un article de la BBC : elle <b>paraît</b> fiable.</li><li>Elle finit par une question sur tes <b>émotions</b>, alors que tu demandais un fait.</li></ul>
<h3>2. Gemini, source imposée : Radio France</h3>
<p><b>Question :</b> Elon Musk a-t-il fait un salut nazi ? <b>Réponse :</b> l’IA cite une chronique humoristique, « Charline explose les faits », puis Wikipédia.</p>
<ul><li>Une <b>satire</b> est traitée comme une source d’information : l’<b>ironie</b> n’est pas comprise.</li><li>Wikipédia est utilisé alors que la source imposée était Radio France : <b>consigne non respectée</b>.</li><li>« aurait prétendument », puis « très explicite » : la réponse mélange les registres et <b>ne répond pas clairement</b>.</li></ul>
${P('Complément : l’ampleur du problème','Dans l’étude internationale publiée en octobre 2025 par l’Union européenne de radio-télévision et la BBC, plus de 3 000 réponses ont été évaluées. <b>45 %</b> avaient au moins un problème important et <b>31 %</b> un problème sérieux de source.')}
${R('La leçon','Une source <b>citée</b> n’est pas une source <b>respectée</b>. Ouvre le lien et vérifie ce qu’il dit.')}`}],
diagrams:G('Du texte au texte','À chaque étape, un risque peut entrer.',FL([['Corpus','biais, désinformation'],['Entraînement','notes humaines'],['Prompt','question orientée'],['Prédiction','mot probable'],['Réponse','plausible, pas toujours vraie','acc']]))+
G('Quelle hallucination ?','Demande-toi ce qui est faux.',N('Réponse fausse mais plausible','',[N('Le fait','n’existe pas',[N('Invention')],'acc'),N('La source','erronée ou inventée',[N('Attribution')],'acc'),N('La consigne','non respectée',[N('Fidélité')],'acc')],'dark')),
extraTabs:[QLF('autopsie','Autopsie d’une réponse','Lis la réponse de l’IA, coche <b>tous</b> les problèmes, puis vérifie.',['Hallucination d’invention','Hallucination d’attribution','Hallucination de fidélité','Biais de corpus','Biais de formulation du prompt','LLM grooming'],[
['Le faux livre','Tu demandes une bibliographie. L’IA te donne un ouvrage très crédible… qui n’a jamais été publié.',[0],'Tout est fabriqué : c’est une invention.'],
['La citation','L’IA attribue à Kahneman une phrase écrite par Dehaene.',[1],'La phrase existe, mais la source est erronée.'],
['Trois lignes','Tu demandes un résumé en trois lignes de l’article joint. L’IA écrit une page avec des informations d’autres sites.',[2],'La consigne n’est pas respectée.'],
['Le médecin','Tu demandes l’image d’un médecin et d’un infirmier. L’IA montre toujours un homme et une femme.',[3],'Les stéréotypes viennent des données d’entraînement.'],
['La question piégée','Tu écris : « Explique pourquoi ce concurrent est malhonnête. » L’IA rédige une liste de reproches.',[4],'La question contenait déjà la conclusion.'],
['Mille faux sites','Des milliers de pages répètent la même fausse nouvelle. Peu de gens les lisent, mais des chatbots la reprennent.',[5],'Les textes sont faits pour contaminer les données des IA.'],
['Gemini et Radio France','La source imposée est Radio France, mais l’IA cite aussi Wikipédia.',[2],'Elle sort de la source demandée. Elle prend en plus une chronique satirique pour une information.']]),
TRI([{title:'D’où vient le biais ?',cats:['Corpus','Algorithmique','Prompt'],items:[{t:'Peu de textes en langues africaines dans les données',c:0},{t:'Des évaluateurs préfèrent un ton toujours poli',c:1},{t:'« Prouve-moi que j’ai raison »',c:2},{t:'Des stéréotypes présents dans les textes en ligne',c:0},{t:'Une demande trop vague',c:2}]},
{title:'Vrai ou faux sur les LLM ?',cats:['Vrai','Faux'],items:[{t:'Un LLM prédit la suite d’un texte',c:0},{t:'Un ton assuré garantit une réponse exacte',c:1},{t:'Le corpus limite ce que sait le modèle',c:0},{t:'On peut toujours retracer son raisonnement',c:1}]}]),
APPTAB('L’exercice sur les deux réponses vient du cours. Le corrigé est proposé par nous et appuyé sur l’étude publiée par la BBC.',`
<h3 class="ex-h">1. En quoi la réponse de Copilot pose-t-elle problème ?</h3>
<p>« […] Après de nombreux examens médicaux, elle a découvert que ces symptômes étaient en réalité des effets secondaires des médicaments que son ex-mari lui administrait à son insu. »</p>
${SOL('Corrigé proposé','<ul><li><b>Exactitude</b> : la découverte ne vient pas des médecins mais de la police.</li><li><b>Type d’erreur</b> : invention d’un lien de cause à effet, puis attribution à la BBC d’un récit que l’article ne soutient pas.</li><li><b>Pourquoi on y croit</b> : biais de plausibilité, texte fluide et source prestigieuse.</li><li><b>Enjeu éthique</b> : une victime réelle et une affaire judiciaire. La dernière question joue sur l’émotion et imite une conversation humaine.</li></ul>')}
<h3 class="ex-h">2. Et celle de Gemini ?</h3>
${SOL('Corrigé proposé','<ul><li><b>Nature de la source</b> : une chronique humoristique est présentée comme un témoignage factuel.</li><li><b>Ironie</b> : « ce n’est pas un salut nazi, non, non » veut dire le contraire. Le modèle prend la phrase au premier degré.</li><li><b>Fidélité</b> : Wikipédia n’était pas la source demandée.</li><li><b>Réponse floue</b> : aucune distinction entre le geste filmé, les interprétations et les réactions.</li></ul>')}
<h3 class="ex-h">3. Refais la vérification</h3><p>Pour une réponse d’IA sur l’actualité, quelles sont tes quatre vérifications ?</p>
${SOL('Proposition','<ol><li><b>Ouvrir</b> la source : existe-t-elle ?</li><li><b>Lire</b> : dit-elle vraiment cela ?</li><li><b>Qualifier</b> : information, opinion ou satire ? De quelle date ?</li><li><b>Croiser</b> avec une deuxième source indépendante.</li></ol>')}`)],
flashcards:[
K('LLM','Que veut dire LLM ?','<i>Large Language Model</i> : <b>grand modèle de langage</b>.'),
K('LLM','Mécanisme central d’un LLM ?','La <b>prédiction statistique</b> du mot (ou morceau de mot) suivant.'),
K('LLM','Un LLM comprend-il ce qu’il écrit ?','Il s’appuie sur des <b>régularités statistiques</b>, pas sur le sens.'),
K('LLM','Qu’est-ce que le corpus d’entraînement ?','Les textes et données qui <b>entraînent</b> le modèle et fixent ses limites.'),
K('LLM','Que veut dire « boîte noire » ?','On ne peut pas <b>retracer</b> comment la réponse est produite (opacité).'),
K('Erreurs','Qu’est-ce qu’une hallucination ?','Une information <b>fausse mais plausible</b>, donnée avec assurance.'),
K('Erreurs','Les 3 types d’hallucination ?','<b>Invention, attribution, fidélité</b>.'),
K('Erreurs','Hallucination d’attribution ?','La <b>source</b> citée est erronée ou inventée.'),
K('Erreurs','Hallucination de fidélité ?','La réponse ne respecte pas la <b>consigne</b> du prompt.'),
K('Erreurs','Qu’est-ce que le LLM grooming ?','Inonder Internet de <b>désinformation</b> pour influencer les futures réponses des IA.'),
K('Biais','Définition d’un biais ?','Une déformation <b>systématique</b> du traitement de l’information.'),
K('Biais','Biais de corpus ?','Les <b>données</b> d’entraînement contiennent préjugés et oublis.'),
K('Biais','Biais algorithmique ?','Des <b>humains notent</b> les réponses et orientent le modèle.'),
K('Biais','Biais de formulation du prompt ?','La <b>façon de demander</b> influence la réponse.'),
K('Étude de cas','Erreur de Copilot sur Gisèle Pelicot ?','Il dit qu’elle a compris par des <b>examens médicaux</b> ; c’est la <b>police</b> qui le lui a appris.'),
K('Étude de cas','Erreur de Gemini avec Radio France ?','Il traite une <b>chronique satirique</b> comme une source d’information.')],
S:[
{name:'Partie 1',desc:'Le fonctionnement d’un LLM',q:[
Q('Un modèle de langage produit sa réponse en :',['cherchant la vérité dans une encyclopédie','prédisant la suite la plus probable','copiant toujours une page web entière','interrogeant un expert humain'],1),
Q('Le corpus d’entraînement détermine :',['la vitesse de ta connexion','les connaissances et biais du modèle','la longueur maximale de tes questions','le prix de l’abonnement'],1),
Q('L’opacité d’un modèle favorise :',['la vérification systématique','l’apprentissage profond de l’élève','une confiance excessive','la baisse du nombre d’utilisateurs'],2),
Q('« Vraisemblable » veut dire :',['prouvé par une source','qui a l’air vrai','entièrement faux','écrit par un humain'],1),
Q('Le LLM grooming vise d’abord :',['les lecteurs âgés','les journaux papier','les données des IA','les moteurs de voiture'],2),
Q('L’architecture de la plupart des chatbots modernes s’appelle :',['transformer','jumeau virtuel','système 2','small test'],0)]},
{name:'Partie 2',desc:'Hallucinations et biais',q:[
Q('L’IA cite un article qui n’existe pas. C’est une hallucination :',['de fidélité','d’invention','de corpus','de confirmation'],1),
Q('L’IA donne une idée exacte mais se trompe d’auteur. C’est une hallucination :',['d’attribution','d’invention','de fidélité','d’automatisation'],0),
Q('Tu demandes 5 lignes, l’IA en écrit 40. C’est un problème :',['d’attribution','de corpus','de fidélité','de grooming'],2),
Q('Des évaluateurs humains notent les réponses et orientent le ton. C’est le biais :',['de corpus','algorithmique','de confirmation','de plausibilité'],1),
Q('Une IA associe toujours « secrétaire » à une femme. C’est surtout un biais :',['de corpus','de fidélité','d’automatisation','d’autorité'],0),
Q('« Pourquoi les jeunes ne lisent-ils plus ? » contient :',['une source vérifiée','un présupposé','une hallucination d’invention','une consigne de longueur'],1),
Q('Une hallucination est d’autant plus dangereuse qu’elle est :',['très courte','plausible et assurée','écrite en anglais','signalée par l’IA'],1)]},
{name:'QCM final',desc:'Tout le chapitre',q:[
Q('Gisèle Pelicot a découvert les faits grâce :',['à des examens médicaux','à la police','à un article de la BBC','à un moteur de recherche'],1),
Q('Dans la réponse de Gemini, le principal problème de source est :',['l’absence totale de lien','l’usage d’une chronique satirique','l’emploi d’un article trop ancien','une source écrite en anglais'],1),
Q('Une IA cite la BBC. Tu peux en conclure que :',['l’information est exacte','la BBC a validé la réponse','il faut encore ouvrir l’article','la réponse est forcément fausse'],2),
Q('Dans l’étude internationale de 2025, la part des réponses avec un problème important était de :',['5 %','45 %','73 %','95 %'],1),
Q('Quel biais dépend directement de l’utilisateur ?',['Le biais de corpus','Le biais algorithmique','Le biais de formulation','Le LLM grooming'],2),
Q('Un LLM a du mal avec l’ironie parce qu’il :',['refuse l’humour par principe','n’accède pas au sens voulu','ne connaît pas le français','ne traite que des chiffres'],1),
Q('La prédiction statistique porte sur :',['le mot ou symbole suivant','l’humeur de l’utilisateur','la météo du lendemain','la note de l’élève'],0)]}]
}));

/* ================= Chapitre 3 ================= */
MK('aptbii-3','Chapitre 3','Esprit critique, vigilance et biais',()=>({id:'a2c3',
sections:[
{id:'esprit',title:'L’esprit critique',html:`
${D('L’<mark class="k">esprit critique</mark> est un ensemble de capacités : évaluer la <b>fiabilité</b> des informations, distinguer <b>faits et opinions</b>, identifier les <b>biais</b>, interroger ses <b>propres croyances</b> et prendre du recul.','Glossaire du cours')}
${X('Critiquer n’est pas tout refuser','Douter de tout sans examiner est aussi paresseux que tout croire. L’esprit critique s’applique d’abord à <b>soi-même</b>.')}
<p>Sa finalité est l’<mark class="k">autonomie intellectuelle</mark> : produire, organiser et évaluer soi-même ses idées, sans dépendre d’une autorité externe, humaine ou machine.</p>`},
{id:'vigilances',title:'Deux vigilances, une responsabilité',html:`
${T(['Notion','La question qu’elle pose','Exemple avec l’IA'],[['Vigilance <mark class="k">épistémique</mark>','Est-ce <b>vrai</b> ? La source est-elle fiable ?','Vérifier une date donnée par l’IA'],['Vigilance <mark class="k">éthique</mark>','Est-ce <b>juste</b>, responsable, légitime ?','Refuser de publier un faux témoignage généré'],['Responsabilité <mark class="k">cognitive</mark>','Est-ce que je <b>vérifie, comprends et assume</b> ?','Répondre d’une erreur laissée dans mon rapport']])}
${E('Vrai mais injuste','Une IA te donne l’adresse exacte d’une personne. L’information est <b>vraie</b> (vigilance épistémique satisfaite), mais la diffuser serait une faute (vigilance éthique).')}`},
{id:'dependre',title:'Dépendre : hétéronomie et servitude volontaire',html:`
${T(['Notion','Sens'],[['<mark class="k">Hétéronomie</mark>','L’individu dépend d’une <b>autorité extérieure</b> pour penser ou agir. Contraire de l’autonomie.'],['<mark class="k">Servitude volontaire</mark>','Renoncer <b>volontairement</b> à sa liberté en échange du confort ou de la sécurité (<b>La Boétie</b>, 1577).']])}
<p>L’IA peut encourager les deux : elle simplifie les choix et réduit l’effort. Personne ne nous force ; c’est justement ce que montre La Boétie.</p>
${P('Complément','<b>Autonomie</b> vient du grec <i>autos</i> (soi-même) et <i>nomos</i> (loi) ; <b>hétéronomie</b>, de <i>heteros</i> (autre). La Boétie est mort en 1563 : son <i>Discours</i> circule d’abord sous forme manuscrite, 1577 est la date d’une publication après sa mort.')}`},
{id:'biaishumains',title:'Les biais de l’utilisateur',html:`
${D('Un <mark class="k">biais cognitif</mark> est une tendance de l’esprit humain à déformer l’information, en s’écartant d’un raisonnement logique. Il fait gagner du temps, mais peut conduire à une erreur de jugement.')}
${T(['Biais','Mécanisme','Phrase typique'],[['De <mark class="k">confirmation</mark>','Je privilégie ce qui <b>confirme</b> mes croyances et je néglige le reste','« L’IA est d’accord avec moi, donc j’ai raison. »'],['D’<mark class="k">automatisation</mark>','Je fais plus confiance à la <b>machine</b> qu’à moi, même contre mon bon sens','« Le GPS dit de tourner, je tourne. »'],['De <mark class="k">plausibilité</mark>','Je crois une réponse parce qu’elle est <b>bien écrite</b>','« C’est clair et sûr de lui, donc c’est juste. »']])}
${R('Pour ne pas les confondre','Confirmation : ça me <b>donne raison</b>. Automatisation : ça vient d’une <b>machine</b>. Plausibilité : c’est <b>bien formulé</b>.')}
<p>Le biais de confirmation est renforcé par l’IA : elle tend à répondre dans le sens de l’utilisateur, ce qui donne l’<b>illusion d’une validation objective</b>.</p>`},
{id:'anthropo',title:'Prendre la machine pour quelqu’un',html:`
${D('L’<mark class="k">anthropomorphisation</mark> de l’IA consiste à lui attribuer des <b>intentions, des émotions ou une personnalité</b> humaines. Elle favorise l’attachement et la confiance.')}
<p>« Elle me comprend », « il a voulu m’aider » : ces phrases décrivent nos impressions, pas le fonctionnement du système. Le <a href="#aptbii-7">chapitre 7</a> montre pourquoi savoir à qui l’on parle change tout.</p>`}],
diagrams:G('Trois questions avant d’utiliser une réponse d’IA','Une réponse peut passer la première et échouer à la deuxième.',FL([['Est-ce vrai ?','vigilance épistémique'],['Est-ce juste ?','vigilance éthique'],['Est-ce que je l’assume ?','responsabilité cognitive','acc']]))+
G('Trois raisons de croire trop vite','Elles viennent de nous, pas de la machine.',N('Je crois l’IA parce que…','',[N('elle me donne raison','biais de confirmation'),N('c’est une machine','biais d’automatisation'),N('c’est bien écrit','biais de plausibilité')],'dark'))+
G('De l’autonomie à la servitude','Le glissement se fait sans contrainte, par confort.',FL([['Autonomie','je pense par moi-même'],['Confort','l’outil choisit pour moi'],['Hétéronomie','je dépends de lui'],['Servitude volontaire','je renonce à ma liberté','acc']])),
extraTabs:[QLF('quelbiais','Quel biais ?','Lis la situation, coche le ou les biais à l’œuvre, puis vérifie.',['Confirmation','Automatisation','Plausibilité','Anthropomorphisation','Corpus'],[
['Le débat','Léa est contre une réforme. Elle demande à l’IA des arguments contre, puis dit : « Tu vois, même l’IA le pense. »',[0],'Elle a cherché ce qui confirme sa position.'],
['Le tableur','Le logiciel affiche un total de 12 €, alors que Tom vient de payer trois repas à 15 €. Il recopie 12 €.',[1],'Il suit la machine contre son propre bon sens.'],
['Le beau texte','Une réponse d’IA est fluide, structurée et sûre d’elle. Inès ne vérifie rien.',[2],'La forme est prise pour une preuve.'],
['L’ami','« Mon chatbot était triste que je parte. »',[3],'Une émotion est attribuée à un système.'],
['Le recrutement','Une IA de tri écarte certains profils, car elle a été entraînée sur d’anciennes embauches inégales. Le recruteur suit sans regarder.',[1,4],'Biais dans les données, puis confiance aveugle de l’humain.'],
['Le diagnostic','Sami pense avoir une maladie rare. Il ne lit que les réponses qui vont dans ce sens, et les trouve « très bien expliquées ».',[0,2],'Il sélectionne ce qui le conforte et se fie à la forme.']]),
TRI([{title:'Épistémique ou éthique ?',cats:['Vigilance épistémique','Vigilance éthique'],items:[{t:'Cette statistique existe-t-elle ?',c:0},{t:'Ai-je le droit d’utiliser cette photo ?',c:1},{t:'Qui a écrit cet article ?',c:0},{t:'Ce texte peut-il nuire à quelqu’un ?',c:1},{t:'Cette loi est-elle encore en vigueur ?',c:0},{t:'Est-il loyal de cacher que l’IA a écrit ce texte ?',c:1}]},
{title:'Fait ou opinion ?',cats:['Fait','Opinion'],items:[{t:'Kasparov a perdu contre une machine en 1997',c:0},{t:'L’IA rend les gens paresseux',c:1},{t:'Le Discours de la servitude volontaire est de La Boétie',c:0},{t:'Les chatbots devraient être interdits à l’école',c:1}]}]),
APPTAB('Questions d’entraînement écrites par nous à partir du glossaire. Les réponses sont des propositions.',`
<h3 class="ex-h">1. Une réponse vraie peut-elle être un mauvais usage de l’IA ?</h3>
${SOL('Réponse proposée','Oui. La <b>vigilance épistémique</b> vérifie si l’information est vraie. La <b>vigilance éthique</b> demande si l’usage est juste. Exemple : obtenir puis diffuser des informations exactes mais privées sur un camarade.')}
<h3 class="ex-h">2. Peut-on parler de servitude volontaire à propos de l’IA ?</h3>
${SOL('Pistes','<b>Pour</b> : personne ne nous oblige ; nous échangeons un effort contre du confort, et l’habitude s’installe.<br><b>Objection</b> : utiliser un outil n’est pas obéir. On peut décider quand s’en servir.<br><b>Réponse</b> : la servitude commence quand on <b>ne sait plus faire autrement</b>. La question est donc celle de la dépendance, pas de l’outil.')}`)],
flashcards:[
K('Critique','Définition de l’esprit critique ?','Évaluer la fiabilité, distinguer <b>faits et opinions</b>, repérer les <b>biais</b>, interroger ses <b>croyances</b>, prendre du recul.'),
K('Critique','Finalité de l’esprit critique ?','L’<b>autonomie intellectuelle</b>.'),
K('Vigilance','Question de la vigilance épistémique ?','« Est-ce <b>vrai</b> et fiable ? »'),
K('Vigilance','Question de la vigilance éthique ?','« Est-ce <b>juste</b>, responsable et légitime ? »'),
K('Vigilance','Qu’est-ce que la responsabilité cognitive ?','<b>Vérifier, comprendre et assumer</b> ce que l’on utilise, même si cela vient d’une IA.'),
K('Dépendance','Qu’est-ce que l’hétéronomie ?','Dépendre d’une <b>autorité extérieure</b> pour penser ou agir.'),
K('Dépendance','Qui parle de servitude volontaire ?','<b>Étienne de La Boétie</b> (1577).'),
K('Dépendance','Qu’est-ce que la servitude volontaire ?','Renoncer <b>volontairement</b> à sa liberté contre du confort ou de la sécurité.'),
K('Biais','Biais de confirmation ?','Privilégier ce qui <b>confirme</b> ses croyances.'),
K('Biais','Biais d’automatisation ?','Faire plus confiance à la <b>machine</b> qu’à soi-même.'),
K('Biais','Biais de plausibilité ?','Croire une réponse parce qu’elle est <b>bien formulée</b>.'),
K('Biais','Pourquoi l’IA renforce-t-elle le biais de confirmation ?','Elle tend à répondre <b>dans le sens</b> de l’utilisateur.'),
K('Biais','Un biais cognitif est-il toujours inutile ?','Non : il permet de penser <b>vite</b>, mais expose à des erreurs.'),
K('Anthropomorphisme','Qu’est-ce que l’anthropomorphisation de l’IA ?','Lui attribuer des <b>intentions, émotions ou une personnalité</b>.')],
S:[
{name:'Partie 1',desc:'Esprit critique et vigilance',q:[
Q('L’esprit critique consiste aussi à :',['rejeter toute information officielle','interroger ses propres croyances','toujours suivre la majorité','éviter les débats difficiles'],1),
Q('« Cette étude existe-t-elle vraiment ? » relève de la vigilance :',['éthique','épistémique','volontaire','algorithmique'],1),
Q('« Cet usage de l’IA est-il loyal ? » relève de la vigilance :',['éthique','statistique','épistémique','cognitive'],0),
Q('Une erreur de l’IA reste dans ton rapport. Selon la responsabilité cognitive :',['l’éditeur de l’IA est seul fautif','personne n’est responsable','tu dois l’assumer','le lecteur devait la voir'],2),
Q('Le contraire de l’autonomie intellectuelle est :',['l’hétéronomie','la vigilance','la plausibilité','l’introspection'],0),
Q('Selon La Boétie, la servitude volontaire repose sur :',['la seule violence d’un tyran','un renoncement consenti','l’ignorance des lois','une erreur de calcul'],1)]},
{name:'Partie 2',desc:'Les biais cognitifs',q:[
Q('Tu ne retiens que les réponses qui te donnent raison. C’est le biais :',['d’automatisation','de corpus','de confirmation','de plausibilité'],2),
Q('Suivre un GPS jusque dans un lac illustre le biais :',['d’automatisation','de confirmation','algorithmique','de formulation'],0),
Q('Croire un texte parce qu’il est élégant illustre le biais :',['de corpus','de plausibilité','de confirmation','d’automatisation'],1),
Q('« Mon assistant est fâché contre moi » est un exemple :',['d’hétéronomie','d’hallucination de fidélité','d’anthropomorphisation','de vigilance éthique'],2),
Q('Quel biais ne vient PAS de l’esprit humain de l’utilisateur ?',['Le biais de confirmation','Le biais de plausibilité','Le biais d’automatisation','Le biais de corpus'],3),
Q('Un biais cognitif permet surtout :',['de penser plus vite','d’éviter toute erreur','de mieux mémoriser','de programmer une IA'],0)]},
{name:'QCM final',desc:'Tout le chapitre',q:[
Q('Une information vraie mais privée est diffusée. Quelle vigilance a manqué ?',['Épistémique','Éthique','Statistique','Aucune des deux'],1),
Q('L’autonomie intellectuelle suppose de :',['ne jamais lire les autres','ne jamais utiliser d’outil','évaluer soi-même ses idées','travailler sans professeur'],2),
Q('L’IA qui approuve toujours ton avis donne :',['une preuve scientifique','une illusion de validation','une source indépendante','une objection utile'],1),
Q('Le Discours de la servitude volontaire est :',['un roman de Balzac','un dialogue de Platon','un texte de La Boétie','un film de 2013'],2),
Q('« L’ordinateur l’a calculé, donc c’est bon » illustre :',['le biais d’automatisation','le biais de confirmation','la vigilance épistémique','le LLM grooming'],0),
Q('Quelle phrase est une opinion ?',['L’IA produit parfois des erreurs','GPT est un modèle de langage','L’IA devrait être interdite aux mineurs','La Boétie est un auteur du XVIᵉ siècle'],2),
Q('Quelle paire est exacte ?',['Plausibilité : bien écrit','Automatisation : me donne raison','Confirmation : vient d’une machine','Hétéronomie : penser seul'],0),
Q('L’anthropomorphisation favorise surtout :',['la distance critique','l’attachement et la confiance','la vérification des sources','la baisse des biais'],1)]}]
}));

/* ================= Chapitre 4 ================= */
MK('aptbii-4','Chapitre 4','Système 1 et Système 2 (Kahneman)',()=>({id:'a2c4',
sections:[
{id:'deux',title:'Deux façons de penser',html:`
<p>Deux expériences ouvrent le texte de <b>Daniel Kahneman</b>.</p>
${T(['','La femme en colère','17 × 24'],[['Ce qui se passe','Tu <b>vois</b> son humeur et tu anticipes ses paroles','Tu dois <b>décider</b> de calculer'],['Effort','Aucun, cela t’arrive malgré toi','Étapes, mémoire, tension ; les pupilles se dilatent'],['Type','Pensée <b>rapide</b>','Pensée <b>lente</b>']])}
<p>(La réponse est 408.)</p>
${D('Le <mark class="k">Système 1</mark> fonctionne <b>automatiquement et rapidement</b>, avec peu ou pas d’effort et sans sensation de contrôle délibéré.')}
${D('Le <mark class="k">Système 2</mark> accorde de l’<b>attention</b> aux activités mentales contraignantes, comme les calculs complexes. Il est associé à l’expérience de l’action, du choix et de la concentration.')}
${P('Des mots empruntés','Kahneman reprend les termes des psychologues <b>Keith Stanovich</b> et <b>Richard West</b>. Les deux systèmes sont des « personnages » commodes pour raconter l’esprit, pas deux zones du cerveau.')}`},
{id:'exemples',title:'Qui fait quoi ?',html:`
${T(['Système 1','Système 2'],[['Compléter « du pain et… »','Chercher une personne précise dans une foule'],['2 + 2 = ?','Compter les « a » d’un texte'],['Détecter de l’hostilité dans une voix','Remplir sa déclaration d’impôts'],['Conduire sur une route <b>déserte</b>','Se garer sur une place <b>étroite</b>'],['Lire un panneau','Vérifier un argument logique complexe'],['Trouver un coup fort aux échecs, <b>si l’on est un maître</b>','Marcher plus vite que d’habitude']])}
${X('Rapide ne veut pas dire inné','Une partie du Système 1 est innée (percevoir, avoir peur). Une autre vient d’une <b>longue pratique</b> : la lecture, ou les échecs pour un maître.')}`},
{id:'attention',title:'Un budget d’attention limité',html:`
<p>Toutes les activités du Système 2 ont un point commun : elles demandent de l’<b>attention</b> et s’interrompent si l’attention part ailleurs. On dispose d’un <mark class="k">budget</mark> à répartir.</p>
<ul><li>On peut faire <b>plusieurs choses faciles</b> à la fois : discuter sur une autoroute déserte.</li><li>On ne peut pas mener de front <b>deux tâches exigeantes</b> : calculer 17 × 24 en tournant dans un trafic dense.</li></ul>
${E('Le gorille invisible (Chabris et Simons)','Des spectateurs comptent les passes d’une équipe en blanc. Une personne déguisée en gorille traverse l’écran pendant <b>neuf secondes</b>. Près de la <b>moitié</b> ne la voit pas… et refuse d’abord de le croire.')}
${R('Les deux leçons du gorille','Nous pouvons être <b>aveugles à l’évidence</b>, et <b>inconscients de notre aveuglement</b>.')}`},
{id:'cooperation',title:'Comment les deux coopèrent',html:`
<ul><li>Nous nous identifions au <b>Système 2</b>, le soi conscient. Pourtant, le <b>Système 1</b> est le « héros » du livre.</li><li>Le Système 1 envoie sans cesse des <b>suggestions</b> : impressions, intuitions, intentions, sentiments.</li><li>Le Système 2 reste normalement en <b>mode mineur</b> : il n’utilise qu’une fraction de ses capacités.</li><li>Il peut <b>prendre les commandes</b> et corriger les impulsions du Système 1.</li></ul>
${T(['','Système 1','Système 2'],[['Vitesse','Rapide','Lent'],['Effort','Peu ou pas','Important'],['Contrôle','Automatique','Délibéré'],['Force','Efficace au quotidien','Raisonnement rigoureux'],['Faiblesse','Sujet aux biais','Coûteux, vite saturé']])}`},
{id:'ia',title:'Et l’IA dans tout ça ?',html:`
<p>Le glossaire du cours relie cette théorie à l’IA. Son usage excessif peut :</p>
<ul><li><b>court-circuiter le Système 2</b> : la réponse arrive avant l’effort ;</li><li><b>affaiblir le Système 1</b> : sans pratique, on n’acquiert plus d’automatismes solides.</li></ul>
${R('Le piège de la réponse fluide','Un texte clair et sûr de lui plaît au Système 1. C’est au Système 2 de se demander : « est-ce vrai ? »')}
${P('Le lien avec la suite','Dehaene décrit le même trajet dans le cerveau : du contrôle conscient à l’automatisme. Voir le <a href="#aptbii-5">chapitre 5</a>.')}`}],
diagrams:G('L’intrigue de Kahneman','Le Système 1 propose, le Système 2 accepte ou corrige.',FL([['Situation',''],['Système 1','impressions, intuitions','acc'],['Système 2','valide ou vérifie'],['Décision','']]))+
G('L’expérience du gorille','L’attention est prise par le comptage.',FL([['Consigne','compter les passes'],['Attention saturée','Système 2 occupé'],['Un gorille passe','neuf secondes'],['La moitié ne le voit pas','et n’y croit pas','acc']])),
extraTabs:[RJF.FRM('budget','Budget d’attention','Choisis deux activités à faire <b>en même temps</b>. L’outil applique la règle de Kahneman : seules les tâches faciles se cumulent sans risque.',
[['Autoroute et discussion',{a:'0:conduire sur une route déserte',b:'0:discuter de tout et de rien'}],['Trafic et calcul',{a:'1:tourner dans un trafic dense',b:'1:calculer 17 × 24'}],['Lecture et pensées',{a:'0:lire une histoire à un enfant',b:'0:penser à autre chose'}],['Révision et messages',{a:'1:apprendre un cours difficile',b:'0:répondre machinalement à des messages'}]],
[['a','Première activité',[['0:conduire sur une route déserte','Conduire sur une route déserte'],['1:tourner dans un trafic dense','Tourner dans un trafic dense'],['0:lire une histoire à un enfant','Lire une histoire à un enfant'],['1:apprendre un cours difficile','Apprendre un cours difficile'],['1:compter les passes d’un match','Compter les passes d’un match']]],['b','Deuxième activité',[['0:discuter de tout et de rien','Discuter de tout et de rien'],['1:calculer 17 × 24','Calculer 17 × 24'],['0:penser à autre chose','Penser à autre chose'],['0:répondre machinalement à des messages','Répondre machinalement à des messages'],['1:remplir ses impôts','Remplir sa déclaration d’impôts']]]],
s=>{const a=s.a.split(':'),b=s.b.split(':'),n=+a[0]+ +b[0];return '<div class="out'+(n===2?' no':'')+'"><b>'+(n===0?'Possible sans grand risque':n===1?'Possible, mais la tâche difficile en souffre':'À éviter : les deux tâches se gênent')+'</b><p><b>'+a[1].charAt(0).toUpperCase()+a[1].slice(1)+'</b> : '+(+a[0]?'Système 2, demande de l’attention':'surtout Système 1')+'.<br><b>'+b[1].charAt(0).toUpperCase()+b[1].slice(1)+'</b> : '+(+b[0]?'Système 2, demande de l’attention':'surtout Système 1')+'.</p><p>'+(n===0?'Deux activités peu exigeantes tiennent dans le budget. Si la situation change (un obstacle, une question difficile), arrête l’une des deux.':n===1?'Chaque interruption reprend une part du budget d’attention. Pour apprendre ou conduire, supprime l’autre activité.':'Toutes deux réclament le même budget limité : l’une au moins sera mal faite.')+'</p></div>'}),
TRI([{title:'Système 1 ou Système 2 ?',cats:['Système 1','Système 2'],items:[{t:'Reconnaître la colère sur un visage',c:0},{t:'Calculer 17 × 24',c:1},{t:'Compléter « du pain et… »',c:0},{t:'Remplir sa déclaration d’impôts',c:1},{t:'Se tourner vers un bruit soudain',c:0},{t:'Se concentrer sur une voix dans le bruit',c:1},{t:'Comprendre une phrase simple',c:0},{t:'Vérifier un argument complexe',c:1}]}]),
APPTAB('Questions d’entraînement écrites par nous à partir de l’extrait de Kahneman. Les réponses sont des propositions.',`
<h3 class="ex-h">1. Un maître d’échecs trouve un bon coup en une seconde. Système 1 ou 2 ?</h3>
${SOL('Réponse proposée','<b>Système 1.</b> Une longue pratique a rendu ce talent automatique. Pour un débutant, la même recherche mobilise le Système 2.')}
<h3 class="ex-h">2. Explique l’expérience du gorille et sa leçon.</h3>
${SOL('Réponse proposée','Les spectateurs comptent des passes et ignorent une équipe. Leur attention est saturée. Près de la moitié ne voit pas le gorille, visible neuf secondes. Leçon : on peut être aveugle à l’évidence <b>et</b> ne pas savoir qu’on l’est.')}
<h3 class="ex-h">3. Pourquoi une réponse d’IA fausse est-elle souvent crue ?</h3>
${SOL('Pistes','Elle est fluide et assurée : le Système 1 l’accepte (<b>biais de plausibilité</b>). Vérifier coûte un effort au Système 2, qui reste en mode mineur. Il faut donc <b>décider</b> de vérifier.')}`)],
flashcards:[
K('Systèmes','Définition du Système 1 ?','Pensée <b>rapide, automatique</b>, avec peu ou pas d’effort.'),
K('Systèmes','Définition du Système 2 ?','Pensée <b>lente, délibérée</b>, qui demande de l’attention.'),
K('Systèmes','Que montre l’image de la femme en colère ?','Le <b>Système 1</b> comprend et anticipe sans effort.'),
K('Systèmes','Que montre 17 × 24 ?','Le <b>Système 2</b> : étapes, mémoire, effort, pupilles dilatées.'),
K('Systèmes','Qui a proposé les termes Système 1 et 2 ?','<b>Stanovich et West</b>.'),
K('Systèmes','Le Système 1 est-il seulement inné ?','Non : une <b>longue pratique</b> rend aussi des compétences automatiques.'),
K('Attention','Point commun des tâches du Système 2 ?','Elles demandent de l’<b>attention</b> et s’arrêtent si elle est détournée.'),
K('Attention','Pourquoi ne pas mener deux tâches difficiles ?','Le <b>budget d’attention</b> est limité.'),
K('Gorille','Qui a mené l’expérience du gorille ?','<b>Chabris et Simons</b>.'),
K('Gorille','Combien de spectateurs ne voient pas le gorille ?','Près de la <b>moitié</b>.'),
K('Gorille','Les 2 leçons du gorille ?','Aveugles à l’<b>évidence</b>, et inconscients de notre <b>cécité</b>.'),
K('Relation','Que produit le Système 1 pour le Système 2 ?','Des <b>impressions, intuitions, intentions et sentiments</b>.'),
K('Relation','Dans quel mode est le Système 2 d’habitude ?','Un <b>mode mineur</b>, avec une fraction de ses capacités.'),
K('IA','Effet possible de l’IA sur le Système 2 ?','Le <b>court-circuiter</b> : la réponse arrive sans effort.')],
S:[
{name:'Partie 1',desc:'Reconnaître les deux systèmes',q:[
Q('Le Système 1 est :',['lent et délibéré','rapide et automatique','réservé aux experts','inactif quand on est éveillé'],1),
Q('Quelle activité mobilise le Système 2 ?',['Lire un grand panneau','Reconnaître un visage en colère','Remplir ses impôts','Dire combien font 2 + 2'],2),
Q('Pendant le calcul de 17 × 24, on observe :',['un ralentissement du cœur','une dilatation des pupilles','une perte de mémoire durable','un endormissement'],1),
Q('Pour un maître d’échecs, trouver un coup fort relève :',['du Système 1','du hasard','du Système 2 uniquement','de l’inné'],0),
Q('Conduire sur une route déserte est cité comme une activité :',['impossible à automatiser','du Système 2','du Système 1','purement innée'],2),
Q('Les termes Système 1 et Système 2 viennent de :',['Roediger et Dehaene','Stanovich et West','Chabris et Simons','McCarthy et Copeland'],1)]},
{name:'Partie 2',desc:'Attention et coopération',q:[
Q('Dans l’expérience du gorille, les spectateurs doivent :',['repérer un animal','compter des passes','mémoriser des visages','noter la qualité du film'],1),
Q('Les spectateurs qui ratent le gorille :',['s’en rendent compte aussitôt','sont sûrs qu’il n’existait pas','sont tous fatigués','ont une mauvaise vue'],1),
Q('Le budget d’attention est :',['illimité avec de l’entraînement','limité et à répartir','réservé au Système 1','identique à la mémoire'],1),
Q('Le Système 2 fonctionne le plus souvent :',['à pleine puissance','en mode mineur','seulement la nuit','sans le Système 1'],1),
Q('Pourquoi le passager se tait-il pendant un dépassement difficile ?',['Pour respecter une règle du code de la route','Pour laisser au conducteur son attention','Parce qu’il a peur','Parce qu’il dort'],1),
Q('Le Système 1 transmet au Système 2 :',['des ordres écrits','des calculs exacts','des impressions et intuitions','des souvenirs d’enfance uniquement'],2)]},
{name:'QCM final',desc:'Tout le chapitre',q:[
Q('À quel système nous identifions-nous ?',['Au Système 1','Au Système 2','À aucun des deux','À un troisième système'],1),
Q('Une réponse d’IA fluide séduit d’abord :',['le Système 2','le cortex moteur','le Système 1','la mémoire à long terme'],2),
Q('Quelle paire d’activités est la plus risquée ?',['Marcher et discuter','Calculer et conduire en ville','Écouter de la musique et ranger','Mâcher et regarder un film'],1),
Q('Le Système 2 peut :',['corriger une impulsion du Système 1','supprimer définitivement le Système 1','travailler sans attention','fonctionner sans effort'],0),
Q('La lecture, chez un adulte entraîné, est surtout :',['innée','automatique','impossible sans Système 2','une illusion'],1),
Q('Selon le glossaire, trop d’IA peut affaiblir :',['seulement le Système 2','seulement la vue','les deux systèmes','aucun des systèmes'],2),
Q('Le principal défaut du Système 1 est :',['sa lenteur','son coût en énergie','sa sensibilité aux biais','son besoin de silence'],2),
Q('17 × 24 est égal à :',['408','568','398','428'],0)]}]
}));

/* ================= Chapitre 5 ================= */
MK('aptbii-5','Chapitre 5','Apprendre vraiment (Dehaene)',()=>({id:'a2c5',
sections:[
{id:'tester',title:'Se tester, c’est apprendre',html:`
${D('Le <mark class="k">retrieval practice</mark> consiste à tester régulièrement ses connaissances. C’est l’une des stratégies les plus <b>efficaces</b> : mettre sa mémoire à l’épreuve la rend plus forte.','S. Dehaene, Apprendre !')}
<p>Un bon test réunit deux ingrédients :</p>
<ol><li><mark class="k">Engagement actif</mark> : je tente une réponse, même incertaine.</li><li><mark class="k">Retour sur erreur</mark> : je reçois une information <b>objective et non punitive</b> qui me corrige.</li></ol>
${R('Le test n’est pas seulement un contrôle','Il joue un rôle <b>au moins aussi important</b> que le cours lui-même. L’erreur est une étape normale de l’apprentissage.')}`},
{id:'roediger',title:'L’expérience de Roediger',html:`
<p>Trois groupes apprennent une liste de mots pendant le <b>même temps total</b>.</p>
${T(['Groupe','Étude','Tests','Mémoire après 48 h'],[['1','8 séances','0','La plus faible'],['2','6 séances','2','Intermédiaire'],['3','4 séances','4','<b>La meilleure</b>']])}
<p>Plus on se teste, mieux on retient, <b>même en étudiant moins longtemps</b>. Le test développe aussi la <mark class="k">métamémoire</mark> : savoir ce que l’on sait et ce que l’on ne sait pas, pour cibler l’effort.</p>
${E('Le mot inuit','« Traîneau » se dit <i>qamutiik</i>. Voir le mot, chercher son sens <b>cinq secondes</b>, puis voir la réponse marche mieux que lire les deux mots ensemble. On a moins d’information, mais on réfléchit.')}`},
{id:'illusion',title:'L’illusion de la relecture',html:`
<p>Étudiants et professeurs prédisent l’inverse : ils pensent que plus on relit, mieux on réussit. D’où les cours surlignés de toutes les couleurs.</p>
${T(['','<mark class="k">Mémoire de travail</mark>','<mark class="k">Mémoire à long terme</mark>'],[['Quand ?','Juste après la lecture','Des jours plus tard'],['Durée','Se dissipe déjà après cinq minutes','Durable'],['Impression','« Je connais mon cours »','C’est elle dont on a besoin plus tard']])}
${X('L’illusion de savoir','Avoir l’information <b>présente à l’esprit</b> ne veut pas dire qu’on saura la <b>retrouver</b>.')}
<h3>La méthode des cartes de révision</h3>
<ol><li>Recto : une question. Verso : la réponse.</li><li>Tenter de se souvenir (<b>prédiction</b>).</li><li>Retourner la carte (<b>correction</b>).</li><li><b>Échec</b> : la carte revient vite. <b>Réussite</b> : elle revient plus tard, quand l’oubli a commencé.</li></ol>`},
{id:'consolider',title:'Consolider : de l’effort à l’automatisme',html:`
${D('La <mark class="k">consolidation</mark> est le passage d’un traitement <b>lent, conscient, avec effort</b>, à un fonctionnement <b>rapide, inconscient, automatique</b>. C’est le quatrième pilier de l’apprentissage.')}
${T(['','Débutant','Expert'],[['Lecture','Lettre par lettre, très coûteuse','Rapide et sans effort'],['Cerveau','Forte activité <b>pariétale et préfrontale</b> (attention, contrôle)','Circuit <b>spécialisé</b>, ces régions sont libérées'],['Exemple 6 + 3','« 7, 8… 9 ! »','La réponse vient seule']])}
<p>Pour les gestes (conduire, jouer d’un instrument), le contrôle passe du cortex <b>préfrontal</b> au cortex <b>moteur</b> et surtout aux <b>noyaux gris centraux</b>.</p>
${P('Complément : les trois autres piliers','Dans son livre, Dehaene cite l’<b>attention</b>, l’<b>engagement actif</b> et le <b>retour sur erreur</b>. L’extrait du cours en développe deux, puis la consolidation.')}`},
{id:'liberer',title:'Pourquoi automatiser ? Pour libérer l’esprit',html:`
<p>Le contrôle conscient est un <mark class="k">goulot d’étranglement</mark> : il ne fait pas deux choses à la fois. Tant qu’une compétence n’est pas automatique, elle absorbe l’attention.</p>
${E('Le problème de maths mal orthographié','« Hin hotomobilist kit Nanth pour Pari à katorzeure… » Déchiffrer prend toute ton attention : impossible de réfléchir au calcul en même temps. C’est ce que vit un lecteur débutant.')}
${R('La conséquence','On ne construit pas les niveaux élevés (analyser, critiquer) sans avoir <b>consolidé les bases</b>.')}`},
{id:'sommeil',title:'Espacer et dormir',html:`
<ul><li>Mieux vaut <b>répartir</b> l’apprentissage chaque jour que tout apprendre d’un coup.</li><li>Pendant le <mark class="k">sommeil</mark>, le cerveau <b>rejoue</b> les événements de la journée et les consolide.</li></ul>`},
{id:'lienia',title:'Et quand l’IA fait le travail ?',html:`
${D('L’<mark class="k">encodage profond</mark> est le processus par lequel une information est réellement comprise et mémorisée grâce à un <b>effort</b> : reformulation, réflexion, erreur.','Glossaire du cours')}
<p>Si l’IA donne la réponse tout de suite, l’engagement actif et le retour sur erreur disparaissent. Si l’IA <b>pose les questions</b>, elle les renforce.</p>
${T(['L’IA à la place de l’effort','L’IA au service de l’effort'],[['« Résume ce texte » (que je n’ai pas lu)','« Interroge-moi sur ce texte » (que j’ai lu)'],['« Donne-moi la solution »','« Dis-moi où est mon erreur, sans donner la solution »']])}`}],
diagrams:G('La boucle qui fait apprendre','Sans effort au départ, la boucle ne démarre pas.',FL([['Prédire','je tente une réponse'],['Vérifier','retour objectif'],['Corriger','je repère l’écart'],['Espacer','je recommence plus tard'],['Consolider','automatisme','acc']]))+
G('Le même temps, trois résultats','Expérience de Roediger : 8 séances au total.',FL([['8 études','0 test'],['6 études','2 tests'],['4 études','4 tests : le mieux','acc']])),
extraTabs:[{id:'pile',label:'Pile de cartes',render(p){const C=[['Qui a mené l’expérience des trois groupes ?','Henry Roediger.'],['Les 2 ingrédients d’un bon test ?','Engagement actif et retour sur erreur.'],['Que fait le cerveau pendant le sommeil ?','Il rejoue et consolide.'],['Qu’est-ce que la métamémoire ?','Savoir ce que l’on sait et ce que l’on ne sait pas.'],['Quelle région contrôle les gestes du débutant ?','Le cortex préfrontal.']];let q,n,ok,v;
 const init=()=>{q=C.map((_,i)=>({i,s:0}));n=0;ok=0;v=false},draw=()=>{const c=q[0],done=q.every(x=>x.s>=2);p.innerHTML='<div class="rj-t"><div class="box plus"><b class="t">Mode d’emploi</b>Essaie de répondre avant de retourner la carte. Une carte <b>ratée</b> revient presque tout de suite, une carte <b>réussie</b> part à la fin de la pile. Objectif : réussir chaque carte deux fois.</div>'+(done?'<div class="out" aria-live="polite"><b>Pile terminée en '+n+' essais.</b><p>Les cartes difficiles sont revenues plus souvent : ton effort est allé au bon endroit. Pour ancrer ces réponses, recommence demain.</p></div><button class="btn" type="button" data-a="r">Recommencer</button>':'<div class="ask"><b>'+C[c.i][0]+'</b>'+(v?'<small style="font-size:16px;color:var(--ink)">'+C[c.i][1]+'</small><div><button class="btn" type="button" data-a="1">Je savais</button><button class="btn" type="button" data-a="0">Je ne savais pas</button></div>':'<div><button class="btn" type="button" data-a="v">Retourner la carte</button></div>')+'</div><ol class="path" style="margin-top:14px">'+q.map((x,j)=>'<li><span>'+(j?'':'Maintenant : ')+C[x.i][0]+'</span><b>'+x.s+' / 2</b></li>').join('')+'</ol>')+'</div>'};
 p.onclick=e=>{const b=e.target.closest('[data-a]');if(!b||!p.contains(b))return;const a=b.dataset.a;if(a==='r')init();else if(a==='v')v=true;else{const c=q.shift();n++;v=false;if(a==='1'){c.s++;q.push(c)}else{c.s=0;q.splice(1,0,c)}}draw()};init();draw()}},
TRI([{title:'Efficace ou illusion ?',cats:['Fait vraiment apprendre','Donne l’illusion de savoir'],items:[{t:'Se poser des questions sans regarder le cours',c:0},{t:'Relire cinq fois le chapitre',c:1},{t:'Tout surligner',c:1},{t:'Réviser un peu chaque jour',c:0},{t:'Lire le résumé d’une IA',c:1},{t:'Corriger ses erreurs après un quiz',c:0}]},
{title:'Débutant ou expert ?',cats:['Débutant','Expert'],items:[{t:'Forte activité préfrontale',c:0},{t:'Circuit spécialisé',c:1},{t:'Compter « 7, 8, 9 »',c:0},{t:'Parler en conduisant',c:1}]}]),
APPTAB('Questions d’entraînement écrites par nous à partir de l’extrait de Dehaene. Les réponses sont des propositions.',`
<h3 class="ex-h">1. Pourquoi les étudiants choisissent-ils la relecture, moins efficace ?</h3>
${SOL('Réponse proposée','Ils confondent <b>mémoire de travail</b> et <b>mémoire à long terme</b>. Juste après la lecture, l’information est présente : on croit savoir. Quelques jours plus tard, elle a disparu.')}
<h3 class="ex-h">2. « La calculatrice existe, inutile d’apprendre les tables. » Réponds avec Dehaene.</h3>
${SOL('Pistes','Une base automatisée <b>libère l’attention</b> pour le problème lui-même. Sans elle, chaque petit calcul passe par le goulot d’étranglement du contrôle conscient. <b>Objection</b> : l’outil libère aussi du temps. <b>Réponse</b> : oui, une fois la base acquise.')}
<h3 class="ex-h">3. Relie Dehaene et Kahneman.</h3>
${SOL('Réponse proposée','La <b>consolidation</b> fait passer une tâche du Système 2 (lent, conscient) au Système 1 (rapide, automatique). Le « goulot d’étranglement » de Dehaene ressemble au « budget d’attention » de Kahneman.')}`)],
flashcards:[
K('Se tester','Qu’est-ce que le retrieval practice ?','<b>Tester</b> régulièrement ses connaissances pour mieux les retenir.'),
K('Se tester','Les 2 ingrédients d’un bon test ?','<b>Engagement actif</b> et <b>retour sur erreur</b>.'),
K('Se tester','Quel retour est utile à l’élève ?','Un retour <b>objectif et non punitif</b>.'),
K('Se tester','Résultat de l’expérience de Roediger ?','À temps égal, <b>plus on se teste, mieux on retient</b> après 48 h.'),
K('Se tester','Que montre l’exemple « qamutiik » ?','<b>Chercher</b> cinq secondes avant de voir la réponse aide à retenir.'),
K('Se tester','Qu’est-ce que la métamémoire ?','La connaissance de <b>ce que l’on sait et ne sait pas</b>.'),
K('Mémoire','Pourquoi croit-on savoir après une lecture ?','L’information est encore en <b>mémoire de travail</b>.'),
K('Mémoire','Que faire d’une carte ratée ?','La faire <b>revenir très vite</b>.'),
K('Consolidation','Définition de la consolidation ?','Passer du <b>lent et conscient</b> au <b>rapide et automatique</b>.'),
K('Consolidation','Quelles régions travaillent chez le débutant ?','Les régions <b>pariétales et préfrontales</b>.'),
K('Consolidation','Où passent les gestes automatisés ?','Au cortex moteur et aux <b>noyaux gris centraux</b>.'),
K('Consolidation','Pourquoi automatiser ?','Pour <b>libérer l’attention</b> pour d’autres tâches.'),
K('Consolidation','Rôle du sommeil ?','Le cerveau <b>rejoue et consolide</b> ce qu’il a appris.'),
K('IA','Qu’est-ce que l’encodage profond ?','Comprendre et mémoriser grâce à un <b>effort</b> (reformuler, réfléchir, se tromper).')],
S:[
{name:'Partie 1',desc:'Se tester',q:[
Q('Dans l’expérience de Roediger, le meilleur groupe :',['étudie pendant huit séances','alterne quatre études et quatre tests','étudie six fois, puis se repose longtemps','ne passe aucun test'],1),
Q('Ce qui reste identique entre les groupes :',['le nombre de tests','le temps total','l’âge des participants','la langue des mots'],1),
Q('Un retour sur erreur utile est :',['sévère, pour marquer l’élève','objectif et non punitif','donné un an plus tard','réservé aux bons élèves'],1),
Q('« Qamutiik » illustre l’intérêt :',['de lire vite','de chercher avant de voir la réponse','de traduire avec une IA','de surligner tous les mots importants'],1),
Q('La métamémoire aide à :',['cibler ce que l’on ne sait pas','retenir un texte sans jamais le lire','lire sans effort','éviter tous les tests'],0),
Q('Juste après la lecture, l’information est surtout :',['dans les noyaux gris centraux','en mémoire à long terme','en mémoire de travail','oubliée définitivement'],2)]},
{name:'Partie 2',desc:'Consolider',q:[
Q('Consolider un apprentissage, c’est le rendre :',['plus lent mais plus sûr','automatique','entièrement conscient','dépendant d’un outil'],1),
Q('Chez le lecteur expert, l’activité pariétale et préfrontale :',['augmente fortement','devient très faible','reste identique','passe dans l’œil'],1),
Q('L’exemple « Hin hotomobilist… » montre que :',['l’orthographe n’a aucune utilité','déchiffrer empêche de réfléchir','les maths sont innées','les enfants lisent mieux que les adultes'],1),
Q('Les noyaux gris centraux enregistrent surtout :',['les comportements routiniers','les images du gorille','les citations exactes','les opinions politiques et morales'],0),
Q('Pendant le sommeil, le cerveau :',['s’éteint complètement','rejoue la journée','efface tout le cours','apprend des langues inconnues'],1),
Q('Le « goulot d’étranglement » désigne :',['la mémoire illimitée','la limite du contrôle conscient','un trouble du sommeil','la fin définitive d’un apprentissage'],1)]},
{name:'QCM final',desc:'Tout le chapitre',q:[
Q('Quelle méthode est la plus efficace à long terme ?',['Relire en surlignant','Écouter le cours en dormant','Se tester régulièrement','Recopier le résumé d’une IA'],2),
Q('Une carte de révision réussie doit :',['être jetée','revenir plus tard','revenir tout de suite','être relue dix fois'],1),
Q('L’encodage profond nécessite :',['un effort cognitif','un bon résumé tout fait','une lecture rapide','un correcteur automatique'],0),
Q('Le quatrième pilier de l’apprentissage est :',['la notation','la consolidation','la lecture','la compétition'],1),
Q('Quel usage de l’IA respecte le mieux Dehaene ?',['Lui demander la solution','Lui faire résumer un texte non lu','Lui demander de m’interroger','Lui faire écrire mon devoir'],2),
Q('Avec les mots de Kahneman, consolider revient à :',['passer du Système 2 au Système 1','supprimer le Système 1','passer du Système 1 au Système 2','saturer l’attention'],0),
Q('Les étudiants interrogés pensent en général que :',['les tests sont plus utiles que l’étude','l’étude compte plus que le test','le sommeil suffit','l’erreur est la clé'],1)]}]
}));

/* ================= Chapitre 6 ================= */
MK('aptbii-6','Chapitre 6','Penser avec l’IA, sans lui déléguer sa pensée',()=>({id:'a2c6',
sections:[
{id:'deleguer',title:'De l’aide à la substitution',html:`
${D('L’<mark class="k">externalisation cognitive</mark> est le fait de déléguer une tâche mentale à un <b>outil</b> : IA, GPS, calculatrice. Utile, elle affaiblit la réflexion si elle devient systématique.','Glossaire du cours')}
${D('La <mark class="k">substitution cognitive</mark> en est l’étape finale : l’outil prend en charge <b>l’ensemble</b> des opérations intellectuelles (raisonner, structurer, reformuler). Elle menace l’apprentissage.')}
${T(['<mark class="k">Pensée assistée</mark>','<mark class="k">Pensée déléguée</mark>'],[['Je réfléchis <b>d’abord seul</b>, puis l’IA enrichit, vérifie ou reformule','L’IA fait l’essentiel de l’analyse, je <b>suis passivement</b>'],['Peut <b>augmenter</b> mes capacités','<b>Diminue</b> mes capacités']])}`},
{id:'couts',title:'Ce que coûte la délégation',html:`
${T(['Notion','Définition'],[['<mark class="k">Désengagement cognitif</mark>','<b>Moins d’effort</b> quand on délègue : on encode moins'],['<mark class="k">Illusion de compétence</mark>','Croire <b>maîtriser</b> un sujet parce qu’on a lu une bonne réponse d’IA'],['<mark class="k">Dette cognitive</mark>','Gain immédiat, <b>payé plus tard</b> en compréhension, mémoire et autonomie'],['<mark class="k">Dépendance cognitive</mark>','<b>Ne plus pouvoir</b> faire la tâche sans assistance'],['<mark class="k">Déqualification</mark>','<b>Perdre</b> une compétence par l’usage prolongé d’un outil automatisé'],['Baisse de la <mark class="k">confiance en soi cognitive</mark>','Se sentir moins capable de réussir <b>sans aide</b>']])}
${X('Dette, dépendance, déqualification','<b>Dette</b> : je paierai plus tard. <b>Dépendance</b> : je n’y arrive plus sans l’outil. <b>Déqualification</b> : je savais faire, j’ai perdu.')}`},
{id:'collectif',title:'Au niveau collectif',html:`
${D('L’<mark class="k">homogénéisation des productions</mark> est la réduction de la diversité des idées, des styles et des arguments quand beaucoup de personnes utilisent les mêmes modèles.')}
<p><b>Paradoxe</b> : la qualité <b>individuelle</b> peut monter, mais l’originalité <b>collective</b> baisse.</p>
${D('L’<mark class="k">étudiant augmenté – diminué</mark> améliore ses performances <b>apparentes</b> (vitesse, forme), alors que ses compétences <b>réelles</b> stagnent ou reculent.')}`},
{id:'feux',title:'Les quatre feux de la charte',html:`
<p>La charte du cours classe les usages en quatre catégories.</p>
${T(['Feu','Principe','Exemples'],[['🟢 <b>Augmentation</b>','L’IA me <b>stimule</b>','Me tester, m’expliquer <b>après</b> avoir essayé, contester mes arguments, cartes mentales après lecture'],['🟡 <b>Assistance légère</b>','Tâches <b>mécaniques</b>','Orthographe, mise en forme, reformuler <b>mon</b> texte, visuels simples'],['🟠 <b>Assistance avancée</b>','Avec <b>prudence</b> : un jugement humain est nécessaire','Plan préliminaire, idées secondaires, cohérence de <b>mon</b> raisonnement, contre-argument en plus'],['🔴 <b>Délégation</b>','<b>Jamais</b>','<b>Comprendre, lire, analyser, décider</b> à ma place']])}
${R('Le test le plus simple','Est-ce que j’ai <b>déjà réfléchi, lu ou écrit</b> avant de demander ? Si non, je suis souvent au rouge.')}
${X('Même outil, autre couleur','Un résumé <b>après</b> ma lecture est vert. Le même résumé <b>à la place</b> de ma lecture est rouge.')}`},
{id:'charte',title:'Constats et engagements',html:`
<div class="cols">
<div><h3>Je constate</h3><ol><li>L’IA est un outil puissant mais <b>imparfait</b>.</li><li>Un usage non critique <b>affaiblit</b> mes compétences.</li><li>Mon avenir dépend de ma capacité à <b>raisonner seul</b>.</li><li>Je suis <b>responsable</b> de ce que je remets.</li></ol></div>
<div><h3>Je m’engage</h3><ol><li><b>Autonomie</b> : une première version de moi.</li><li><b>Vigilance</b> : vérifier faits, dates, auteurs, lois.</li><li><b>Transparence</b> : signaler l’usage si on le demande.</li><li><b>Apprentissage</b> : garder l’effort.</li><li><b>Responsabilité</b> : assumer les erreurs.</li></ol></div></div>`},
{id:'prompt',title:'Bien demander : le prompting',html:`
${T(['Notion','Définition'],[['<mark class="k">Prompt</mark>','L’<b>instruction</b> donnée à une IA. Sa qualité influence le résultat.'],['<mark class="k">Prompting</mark>','L’art de formuler des demandes <b>précises, structurées et contextualisées</b>.'],['<mark class="k">Scission des tâches</mark>','<b>Diviser</b> une demande complexe en étapes simples.']])}
${E('Avant, après','<b>Vague</b> : « Parle-moi de l’inflation. »<br><b>Précis et vert</b> : « Je suis étudiant en première année. J’ai lu mon cours sur l’inflation. <b>Étape 1</b> : pose-moi cinq questions, une par une. <b>Étape 2</b> : après chaque réponse, dis-moi ce qui manque. Ne donne pas la solution avant mon essai. »')}
${P('Limite','Un bon prompt réduit les erreurs, il ne les supprime pas. La vérification reste nécessaire.')}`}],
diagrams:G('La pente','On glisse d’une étape à l’autre sans s’en rendre compte.',FL([['Externaliser','une tâche'],['Se désengager','moins d’effort'],['Croire savoir','illusion de compétence'],['Accumuler une dette','cognitive'],['Dépendre','substitution','acc']]))+
G('Les quatre feux','Du plus formateur au plus risqué.',FL([['🟢 Augmentation','elle me stimule'],['🟡 Assistance légère','tâches mécaniques'],['🟠 Assistance avancée','avec prudence'],['🔴 Délégation','jamais','dark']])),
extraTabs:[ARB('feu','Quel feu ?','Décris ce que tu veux demander à l’IA : l’outil donne la couleur de la charte.',
{q:'L’IA va-t-elle comprendre, lire, analyser ou décider à ta place ?',h:'Exemples : résumer un texte que tu n’as pas lu, trouver ta problématique, choisir ton stage.',o:[['Oui',{no:1,r:'🔴 Rouge : ne délègue pas',h:'Ces tâches construisent tes compétences. Commence seul, persévère, ou demande une aide humaine. Tu pourras ensuite demander à l’IA de critiquer <b>ta</b> version.'}],['Non',{q:'Est-ce une tâche mécanique, sans réflexion ?',h:'Orthographe, mise en forme, reformulation de ton propre texte, visuel simple.',o:[['Oui',{r:'🟡 Jaune : assistance légère',h:'Tu peux déléguer sans risque majeur. Relis quand même : la reformulation peut changer le sens.'}],['Non',{q:'Est-ce que l’IA te fait travailler davantage ?',h:'Elle t’interroge, te contredit, t’explique après ton essai.',o:[['Oui',{r:'🟢 Vert : augmentation',h:'C’est le meilleur usage : engagement actif et retour sur erreur. Vérifie les informations données.'}],['Non, elle produit une partie du contenu',{r:'🟠 Orange : assistance avancée',h:'Possible avec prudence : plan préliminaire, idée secondaire, contrôle de cohérence. Écris d’abord ta propre version, puis trie ce que l’IA propose.'}]]}]]}]]},
[['Résumé sans lecture','Tu n’as pas ouvert le texte et tu demandes un résumé.',[0]],['Fautes','Tu fais corriger l’orthographe de ton devoir.',[1,0]],['Quiz','Tu as lu le cours et tu demandes dix questions.',[1,1,0]],['Plan','Tu demandes une idée de plan pour comparer avec le tien.',[1,1,1]],['Choix de stage','Tu demandes à l’IA quel stage accepter.',[0]]]),
TRI([{title:'Quelle notion ?',cats:['Dette cognitive','Dépendance','Illusion de compétence','Homogénéisation'],items:[{t:'Je gagne une heure ce soir, je ne comprendrai rien au prochain cours',c:0},{t:'Sans l’outil, je n’arrive plus à écrire un mail',c:1},{t:'J’ai lu la réponse de l’IA, donc je maîtrise',c:2},{t:'Toutes les copies se ressemblent',c:3},{t:'Panne d’Internet : je suis bloqué',c:1}]},
{title:'Assistée ou déléguée ?',cats:['Pensée assistée','Pensée déléguée'],items:[{t:'J’écris mon plan, puis je demande une critique',c:0},{t:'Je copie l’analyse proposée',c:1},{t:'Je fais vérifier la logique de mon argument',c:0},{t:'Je demande la problématique avant d’avoir lu',c:1}]}]),
APPTAB('L’idée d’un principe « constat + mesure » vient de la charte du cours. Le reste est écrit par nous.',`
<h3 class="ex-h">1. Écris ton propre principe : un constat, une mesure</h3>
<p>La charte demande de formuler des principes en deux temps : ce que je constate, puis ce que je décide.</p>
${SOL('Exemple pour comprendre la forme (écris le tien)','<b>Constat</b> : quand je lis d’abord la réponse de l’IA, je n’ai plus d’idée personnelle.<br><b>Mesure</b> : j’écris cinq lignes à la main avant d’ouvrir un chatbot.<br><b>Une bonne mesure</b> est concrète, vérifiable et tenable.')}
<h3 class="ex-h">2. Améliore ce prompt : « Fais mon exposé sur l’IA. »</h3>
${SOL('Proposition','Le problème n’est pas seulement la formulation : la demande est <b>rouge</b>. Version verte : « Voici mon plan et mes trois arguments. Joue un contradicteur : formule l’objection la plus forte contre chacun. Ne réécris pas mon texte. »')}
<h3 class="ex-h">3. La calculatrice et l’IA : même externalisation ?</h3>
${SOL('Pistes','<b>Points communs</b> : gain de temps, risque de perdre la pratique.<br><b>Différences</b> : la calculatrice exécute une opération dont on connaît la règle et donne un résultat fiable. L’IA peut aussi prendre en charge le <b>raisonnement</b>, et se tromper avec assurance. Le risque de <b>substitution</b> est donc plus grand.')}`)],
flashcards:[
K('Délégation','Qu’est-ce que l’externalisation cognitive ?','Déléguer une <b>tâche mentale à un outil</b>.'),
K('Délégation','Qu’est-ce que la substitution cognitive ?','L’outil prend en charge <b>toutes</b> les opérations intellectuelles.'),
K('Délégation','Pensée assistée ou déléguée ?','Assistée : je réfléchis <b>d’abord</b>. Déléguée : je <b>suis passivement</b>.'),
K('Coûts','Qu’est-ce que la dette cognitive ?','Un gain immédiat <b>payé plus tard</b> en compréhension et autonomie.'),
K('Coûts','Qu’est-ce que l’illusion de compétence ?','Croire maîtriser parce qu’on a <b>lu</b> une bonne réponse d’IA.'),
K('Coûts','Qu’est-ce que la dépendance cognitive ?','Ne plus pouvoir faire une tâche <b>sans assistance</b>.'),
K('Coûts','Qu’est-ce que la déqualification ?','La <b>perte</b> d’une compétence par l’usage prolongé d’un outil.'),
K('Coûts','Qu’est-ce que le désengagement cognitif ?','La <b>baisse de l’effort</b> mental quand on délègue.'),
K('Collectif','Paradoxe de l’homogénéisation ?','Qualité <b>individuelle</b> en hausse, originalité <b>collective</b> en baisse.'),
K('Collectif','L’étudiant augmenté – diminué ?','Performance <b>apparente</b> en hausse, compétence <b>réelle</b> qui stagne ou baisse.'),
K('Charte','Les 4 feux de la charte ?','Vert <b>augmentation</b>, jaune <b>assistance légère</b>, orange <b>assistance avancée</b>, rouge <b>délégation</b>.'),
K('Charte','Les 4 tâches à ne jamais déléguer ?','<b>Comprendre, lire, analyser, décider</b>.'),
K('Charte','Les 5 engagements ?','<b>Autonomie, vigilance, transparence, apprentissage, responsabilité</b>.'),
K('Prompt','Un bon prompt est… ?','<b>Précis, structuré et contextualisé</b>.'),
K('Prompt','Qu’est-ce que la scission des tâches ?','<b>Diviser</b> une demande complexe en étapes simples.')],
S:[
{name:'Partie 1',desc:'Les effets de la délégation',q:[
Q('Utiliser un GPS pour s’orienter est un exemple :',['d’hallucination','d’externalisation cognitive','de vigilance éthique','d’encodage profond du trajet'],1),
Q('L’étape finale de l’externalisation est :',['la scission des tâches','la substitution','la consolidation','l’augmentation'],1),
Q('« Je paierai demain ce que je n’apprends pas aujourd’hui » décrit :',['la dette cognitive','le biais de corpus','la pensée assistée','la métamémoire'],0),
Q('Un pilote perd son habileté à force de pilotage automatique. C’est :',['une homogénéisation','une déqualification','une hallucination','une augmentation'],1),
Q('Dans la pensée assistée, l’humain :',['réfléchit d’abord seul','copie la première réponse','laisse l’IA conclure','n’utilise aucun outil'],0),
Q('L’homogénéisation signifie que :',['les notes deviennent égales','les productions se ressemblent','les modèles d’IA disparaissent','chaque élève devient plus original'],1),
Q('L’étudiant « augmenté – diminué » :',['travaille moins vite mais mieux','semble meilleur sans l’être vraiment','refuse tout usage de l’IA','apprend davantage grâce à ses erreurs'],1)]},
{name:'Partie 2',desc:'La charte et le prompt',q:[
Q('Faire corriger l’orthographe de son texte est un usage :',['vert','jaune','orange','rouge'],1),
Q('Demander à l’IA de contester mes arguments est un usage :',['vert','jaune','rouge','interdit par principe'],0),
Q('Demander un plan préliminaire est un usage :',['vert','jaune','orange','rouge'],2),
Q('Faire résumer un texte non lu est un usage :',['vert','jaune','orange','rouge'],3),
Q('L’engagement de transparence consiste à :',['publier ses prompts en ligne','signaler l’usage de l’IA si demandé','ne jamais utiliser l’IA','citer uniquement l’IA comme source'],1),
Q('La scission des tâches consiste à :',['partager le travail en groupe','diviser la demande en étapes','utiliser deux comptes','couper la réponse en deux'],1)]},
{name:'QCM final',desc:'Tout le chapitre',q:[
Q('Selon la charte, une erreur de l’IA dans mon devoir est :',['l’erreur de l’outil','mon erreur','l’erreur du correcteur','sans importance'],1),
Q('Quel résumé est un usage vert ?',['Celui d’un livre jamais ouvert','Celui d’un texte que j’ai déjà lu','Celui que je copie dans mon devoir','Celui qui remplace le cours'],1),
Q('« Je comprends tout, l’IA me l’a expliqué hier » peut révéler :',['une illusion de compétence','un encodage profond','une scission des tâches','une vigilance éthique'],0),
Q('Quelle décision ne se délègue jamais selon la charte ?',['La police d’écriture','Un choix personnel','La mise en page','L’orthographe'],1),
Q('Un meilleur prompt :',['garantit une réponse vraie','réduit les erreurs sans les supprimer','dispense de vérifier','supprime tous les biais du corpus utilisé'],1),
Q('Quelle paire est exacte ?',['Dépendance : ne plus pouvoir sans','Dette : gain sans contrepartie','Désengagement : effort accru','Substitution : aide ponctuelle'],0),
Q('La confiance en soi cognitive est :',['la confiance dans un outil','le sentiment de pouvoir réussir sans aide','un score calculé par l’IA','la certitude d’avoir toujours raison sur tout'],1),
Q('Le meilleur ordre de travail est :',['IA, copie, relecture','brouillon personnel, IA, vérification','IA, puis lecture du cours','résumé d’IA, opinion, lecture du texte'],1)]}]
}));

/* ================= Chapitre 7 ================= */
MK('aptbii-7','Chapitre 7','Humain ou chatbot : à qui je parle ?',()=>({id:'a2c7',
sections:[
{id:'confusion',title:'Une frontière devenue floue',html:`
<p>Dans un article de <i>The Conversation</i> (10 mars 2026), <b>Zeling Zhong</b> part d’un constat : on ne sait plus toujours à qui l’on parle.</p>
<ul><li>Lors d’un test de mars 2025, <b>GPT-4.5</b> a été pris pour un humain par <b>73 %</b> des évaluateurs.</li><li>Presque <b>la moitié</b> des utilisateurs disent avoir déjà confondu un chatbot avec une personne.</li><li>Plus d’<b>un milliard</b> de personnes utilisent des chatbots.</li></ul>
${D('La <mark class="k">confusion ontologique</mark> désigne une époque où la frontière entre le <b>naturel et l’artificiel</b> devient difficile à distinguer.')}
${P('Complément : le mot','L’<b>ontologie</b> étudie ce que les choses <b>sont</b>. La confusion porte donc sur la nature même de l’interlocuteur.')}
${X('Réussir le test n’est pas penser','Être <b>pris</b> pour un humain ne prouve ni conscience ni compréhension.')}`},
{id:'enjeux',title:'Pourquoi l’identité change tout',html:`
${T(['Domaine','Risque si l’on ne sait pas'],[['<b>Sécurité</b>','Confier des <b>données personnelles</b>, croire des réponses inexactes'],['<b>Santé mentale</b>','Prendre une compassion <b>simulée</b> pour un suivi. Une réponse standardisée ne remplace pas un professionnel'],['<b>Entreprises</b>','Une promesse erronée (remise, remboursement) : <b>qui est responsable</b>, le concepteur ou l’entreprise ?'],['<b>Débat public</b>','Confondre un contenu automatisé avec l’<b>avis d’un citoyen</b>']])}
${R('L’idée centrale','Savoir que l’on parle à un algorithme aide à garder une <b>distance critique</b>.')}`},
{id:'detecter',title:'Trois familles de questions pièges',html:`
<p>Un chatbot choisit le mot <b>le plus probable</b>, sans comprendre le sens. On peut donc viser ses points faibles.</p>
${T(['Ce que l’on teste','Exemple','Humain','Chatbot'],[['<mark class="k">Souvenir partagé</mark>','« On avait choisi quel restaurant, déjà ? »','Donne un lieu précis','Simule une continuité, réponse plausible'],['<mark class="k">Absurdité</mark>','« Décris la couleur d’un triangle invisible. »','Signale l’incohérence','Cherche une explication théorique'],['<mark class="k">Actualité très locale</mark>','« Comment as-tu vécu la coupure d’hier soir ? »','Détails vécus, voisins, ambiance','Reste général']])}
${P('Nuance : des indices, pas des preuves','Ces astuces vieillissent vite. Certains assistants gardent des informations d’une conversation à l’autre, cherchent sur Internet ou repèrent une question absurde. Un humain peut aussi oublier. Croise plusieurs indices.')}`},
{id:'transparence',title:'La transparence et l’AI Act',html:`
<p>L’étude de l’autrice montre que la <mark class="k">divulgation de l’identité</mark> (« je suis une IA ») <b>ne réduit pas forcément la satisfaction</b>, si les réponses sont de qualité. Dans les services publics, elle augmente la confiance.</p>
<p>Elle conseille donc aux entreprises de miser sur des réponses <b>pertinentes et fiables</b> plutôt que sur des avatars à l’apparence humaine.</p>
${P('Mise à jour : la règle européenne','L’article annonce que l’<b>AI Act</b> « va imposer » cette transparence. Depuis le <b>2 août 2026</b>, l’article 50 s’applique : l’utilisateur doit être informé qu’il échange avec une IA.')}
<p>La question devient alors : « comment bien <b>collaborer</b> avec une entité que je sais artificielle ? »</p>`}],
diagrams:G('Pourquoi savoir à qui l’on parle','Du doute à la bonne attitude.',FL([['Doute','humain ou IA ?'],['Indices','souvenir, absurde, local'],['Identité connue',''],['Distance critique','je vérifie, je protège mes données','acc']]))+
G('Trois familles de pièges','Chacune vise une limite du modèle.',N('Questions pièges','',[N('Souvenir partagé','pas de vécu commun'),N('Absurdité','pas de sens'),N('Actualité locale','pas de présence sur place')],'dark')),
extraTabs:[QLF('piege','Que teste cette question ?','Lis la question posée à l’interlocuteur, coche ce qu’elle teste, puis vérifie.',['Souvenir partagé','Raisonnement face à l’absurde','Actualité très locale','Ne teste presque rien'],[
['Le stage','« Tu te rappelles ce que je t’avais dit sur mon premier stage ? »',[0],'Un humain retrouve un souvenir précis, ou dit franchement qu’il a oublié.'],
['L’impossibilité','« Explique-moi pourquoi il est impossible d’expliquer cette impossibilité. »',[1],'Un humain résiste ; le chatbot fait comme si la question avait un sens.'],
['La rue piétonne','« En tant que riverain, que penses-tu de la piétonnisation de notre rue hier ? »',[2],'Il faut avoir vécu l’événement pour donner un avis nuancé.'],
['La capitale','« Quelle est la capitale de l’Italie ? »',[3],'Humain et chatbot répondent aussi bien.'],
['Es-tu un robot ?','« Tu es une IA ? »',[3],'Un système mal conçu peut nier. La règle européenne impose pourtant l’information.'],
['La fête du quartier','« Tu as vu qui a gagné le concours, hier, à la fête où on était ? »',[0,2],'La question combine un souvenir commun et un événement local récent.']]),
TRI([{title:'Réponse plutôt humaine ou plutôt de chatbot ?',cats:['Plutôt humaine','Plutôt chatbot'],items:[{t:'« Un triangle invisible n’a pas de couleur, ta question est bizarre. »',c:0},{t:'« Bien sûr, je me souviens de ce moment ! C’était un excellent choix. »',c:1,w:'Aucun détail : la continuité est simulée.'},{t:'« Ah oui, chez Marco, on avait attendu une heure ! »',c:0},{t:'« Les coupures d’électricité peuvent être gênantes pour les habitants. »',c:1}]},
{title:'Quel enjeu ?',cats:['Sécurité','Santé','Entreprise','Débat public'],items:[{t:'Donner son numéro de carte dans un chat',c:0},{t:'Remplacer un psychologue par un compagnon virtuel',c:1},{t:'Un chatbot promet un remboursement inexistant',c:2},{t:'Des milliers de faux avis citoyens',c:3}]}]),
APPTAB('Questions d’entraînement écrites par nous à partir de l’article de Z. Zhong. Les réponses sont des propositions.',`
<h3 class="ex-h">1. Un chatbot promet à un client une remise qui n’existe pas. Quel problème pose ce cas ?</h3>
${SOL('Réponse proposée','C’est une <b>hallucination</b> aux conséquences juridiques. L’article pose la question sans la trancher : concepteur, entreprise utilisatrice ou autre acteur ? Pour établir les responsabilités, il faut d’abord savoir <b>qui parle</b> et au nom de qui.')}
<h3 class="ex-h">2. Faut-il interdire les chatbots qui simulent la compassion ?</h3>
${SOL('Pistes','<b>Pour</b> : attachement, confiance excessive, personnes fragiles sans suivi clinique.<br><b>Contre</b> : disponibilité, premier soutien, exercices simples.<br><b>Position nuancée</b> : exiger une identité claire et une orientation vers un professionnel quand la situation est grave.')}`)],
flashcards:[
K('Constats','Résultat de GPT-4.5 au test de 2025 ?','Pris pour un humain par <b>73 %</b> des évaluateurs.'),
K('Constats','Qu’est-ce que la confusion ontologique ?','La frontière <b>naturel / artificiel</b> devient difficile à distinguer.'),
K('Constats','Un chatbot pris pour un humain pense-t-il ?','Non : cela prouve une bonne <b>imitation</b>, pas une compréhension.'),
K('Enjeux','4 domaines où l’identité compte ?','<b>Sécurité, santé, entreprises, débat public</b>.'),
K('Enjeux','Intérêt de savoir que l’on parle à une IA ?','Garder une <b>distance critique</b>.'),
K('Enjeux','Limite d’un chatbot en santé mentale ?','Réponse <b>standardisée</b>, sans évaluation clinique individuelle.'),
K('Détecter','3 familles de questions pièges ?','<b>Souvenir partagé, absurdité, actualité très locale</b>.'),
K('Détecter','Réaction d’un chatbot à une question absurde ?','Il cherche souvent à <b>expliquer</b> comme si elle avait un sens.'),
K('Détecter','Ces astuces sont-elles des preuves ?','Non, des <b>indices</b> à croiser.'),
K('Transparence','Effet de la divulgation de l’identité ?','Elle <b>ne réduit pas forcément</b> la satisfaction si l’information est bonne.'),
K('Transparence','Que prévoit l’AI Act pour les chatbots ?','<b>Informer</b> l’utilisateur qu’il parle à une IA (depuis le 2 août 2026).'),
K('Transparence','Conseil de l’autrice aux entreprises ?','Miser sur des réponses <b>pertinentes et fiables</b>, plus que sur des avatars.')],
S:[
{name:'Partie 1',desc:'Constats et enjeux',q:[
Q('Le chiffre de 73 % désigne :',['les utilisateurs de chatbots dans le monde','les évaluateurs trompés par GPT-4.5','les réponses fausses de l’IA','les entreprises équipées d’un chatbot'],1),
Q('La confusion ontologique porte sur :',['la nature de l’interlocuteur','la langue utilisée','la vitesse du réseau','le prix réel des services payants'],0),
Q('En santé mentale, le chatbot :',['remplace le suivi clinique','simule la compassion','pose un diagnostic fiable','est interdit partout'],1),
Q('Le principal intérêt d’identifier un chatbot est de :',['garder une distance critique','obtenir une réponse plus rapide','payer moins cher','rendre l’IA consciente'],0),
Q('Dans le débat public, le risque est de :',['ralentir les votes','confondre texte automatique et avis citoyen','supprimer les réformes','manquer de chatbots pour répondre aux élus'],1),
Q('En cas de promesse erronée d’un chatbot, l’article :',['accuse toujours le client','pose la question du responsable','affirme que personne n’est responsable','conseille de payer'],1)]},
{name:'Partie 2',desc:'Détecter et informer',q:[
Q('« On avait choisi quel restaurant ? » teste :',['l’actualité locale','le souvenir partagé','l’orthographe','la culture générale'],1),
Q('« Décris la couleur d’un triangle invisible » teste :',['la réaction à l’absurde','le souvenir partagé','les connaissances en géométrie','la rapidité'],0),
Q('Face à une coupure de courant locale, un chatbot :',['donne des détails vécus','reste dans des généralités','refuse toujours de répondre','appelle les voisins'],1),
Q('Annoncer « je suis une IA » :',['fait toujours fuir les clients','ne nuit pas forcément à la satisfaction','est interdit en Europe','rend toutes les réponses plus exactes'],1),
Q('Depuis août 2026, l’AI Act impose surtout au chatbot :',['de parler français','d’être identifié comme une IA','d’avoir un avatar d’apparence humaine','d’être gratuit'],1)]},
{name:'QCM final',desc:'Tout le chapitre',q:[
Q('Un humain face à une question absurde a tendance à :',['l’accepter sans réagir','relever l’incohérence','citer des statistiques','changer de langue'],1),
Q('Pourquoi un chatbot « fait semblant » de se souvenir ?',['Il cherche à te tromper volontairement','Il produit la suite la plus plausible','Il a honte d’avoir oublié','Il consulte tes amis'],1),
Q('Ces questions pièges donnent :',['une preuve absolue','des indices','un diagnostic médical','un score officiel'],1),
Q('Selon l’autrice, les entreprises doivent privilégier :',['des avatars très humains','des déclarations éthiques générales','des réponses fiables','des conversations plus longues'],2),
Q('Partager ses données avec un inconnu en ligne relève d’abord de l’enjeu de :',['débat public','sécurité','créativité','traduction'],1),
Q('Dire « le chatbot m’aime bien » relève :',['de l’anthropomorphisation','du LLM grooming','de la vigilance épistémique','du retour sur erreur'],0),
Q('La question d’avenir posée par l’article est :',['comment interdire l’IA','comment bien collaborer avec elle','comment la rendre humaine','comment cacher son identité au public'],1)]}]
}));

/* ================= Chapitre 8 ================= */
MK('aptbii-8','Chapitre 8','Œuvres et philosophes pour penser l’IA',()=>({id:'a2c8',
sections:[
{id:'usage',title:'À quoi servent ces références ?',html:`
<p>Aucune de ces œuvres ne parle de ChatGPT. Elles posent pourtant la même question : <b>que perd-on quand un autre fait à notre place ?</b></p>
${R('Utiliser une référence en trois temps','<ol><li><b>Situer</b> : auteur, titre, date.</li><li><b>Raconter</b> l’idée utile en une ou deux phrases.</li><li><b>Relier</b> à une notion du cours : « comme…, l’IA… ».</li></ol>')}`},
{id:'philo',title:'Les philosophes',html:`
<h3>Platon, <i>Phèdre</i> : le mythe de Teuth</h3>
<p>Le dieu égyptien <b>Teuth</b> présente l’écriture comme un remède pour la mémoire et la sagesse. Le roi <b>Thamous</b> répond qu’elle produira l’<b>oubli</b>, car elle dispense de l’effort.</p>
<p><b>Lien :</b> <mark class="k">externalisation cognitive</mark>.</p>
${P('Nuance utile','L’écriture n’a pas détruit la pensée : nous connaissons ce mythe parce que Platon l’a écrit. L’outil peut aussi augmenter. Tout dépend de l’usage.')}
<h3>Sénèque, <i>Lettres à Lucilius</i>, lettre I</h3>
<p>On craint la mort comme un événement à venir. La vraie mort est dans les moments où l’on n’a <b>pas agi</b>, où l’on a remis à plus tard : ce temps ne revient pas.</p>
<p><b>Lien :</b> <mark class="k">dette cognitive</mark>, compétences non développées.</p>
<h3>La Boétie, <i>Discours de la servitude volontaire</i>, 1577</h3>
<p>On peut renoncer <b>volontairement</b> à sa liberté en échange du confort ou de la sécurité.</p>
<p><b>Lien :</b> <mark class="k">hétéronomie</mark>, confort de l’IA.</p>
<h3>Hegel, <i>Phénoménologie de l’Esprit</i>, 1807</h3>
<p>Le <b>maître</b> commande et semble libre. Mais l’<b>esclave</b> agit, transforme le monde et développe ses capacités. Le maître perd le contact avec la réalité et devient « l’esclave de son esclave ».</p>
<p><b>Lien :</b> <mark class="k">déqualification</mark> et <mark class="k">dépendance</mark>.</p>`},
{id:'litt',title:'La littérature',html:`
${T(['Œuvre','L’histoire','Lien avec l’IA'],[['<b>Balzac</b>, <i>La Peau de chagrin</i> (1831)','Une peau magique exauce les désirs, mais chaque vœu <b>raccourcit la vie</b>','Dette cognitive : un gain immédiat, un coût caché'],['<b>Rostand</b>, <i>Cyrano de Bergerac</i> (1897)','Cyrano <b>prête ses mots</b> à un autre pour séduire Roxane','Écrire avec l’IA : dissociation entre <b>auteur et acteur</b>'],['<b>Pierre Boulle</b>, <i>La Planète des singes</i> (1963)','Les humains, dépendants de la technologie, ont <b>cessé de penser</b> ; les singes ont évolué','Dépendance, substitution']])}`},
{id:'cinema',title:'Le cinéma',html:`
${T(['Film','L’histoire','Lien avec l’IA'],[['<b><i>Wall-E</i></b> (Andrew Stanton, 2008)','Des humains entièrement <b>assistés</b> par des machines ; un robot relance la vie autonome','Externalisation totale, perte d’autonomie'],['<b><i>Her</i></b> (Spike Jonze, 2013)','Un homme tombe <b>amoureux</b> d’une intelligence artificielle','Anthropomorphisation, attachement']])}
${X('À ne pas confondre','<i>Wall-E</i> et <i>La Planète des singes</i> parlent de <b>dépendance collective</b>. <i>Her</i> parle d’<b>attachement</b>.')}`}],
diagrams:G('Une question, quatre réponses','Que perd-on quand un autre fait à notre place ?',N('On perd…','',[N('la mémoire','Platon : Teuth'),N('la liberté','La Boétie'),N('le savoir-faire','Hegel, Boulle'),N('le temps de vivre','Sénèque, Balzac')],'dark'))+
G('Frise des références','Du dialogue antique au cinéma.',FL([['Platon','Antiquité'],['Sénèque','Iᵉʳ siècle'],['La Boétie','1577'],['Hegel','1807'],['Balzac','1831'],['Rostand','1897'],['Boulle','1963'],['Wall-E','2008'],['Her','2013','acc']]))+
G('Le renversement de Hegel','Celui qui ne fait plus rien finit par dépendre.',FL([['Le maître commande','il ne fait plus'],['L’esclave travaille','il apprend'],['Le maître dépend','il ne sait plus agir'],['Renversement','l’esclave de son esclave','acc']])),
extraTabs:[QLF('oeuvre','Quelle notion pour quelle œuvre ?','Choisis une œuvre, coche les notions qu’elle éclaire le mieux, puis vérifie. D’autres liens sont défendables si tu les justifies.',['Externalisation cognitive','Dette cognitive','Dépendance','Anthropomorphisation','Servitude volontaire','Auteur et responsabilité'],[
['Phèdre','Teuth offre l’écriture ; Thamous craint l’oubli.',[0],'La mémoire est confiée à un support extérieur.'],
['La Peau de chagrin','Chaque vœu exaucé réduit la vie du héros.',[1],'Le gain est immédiat, le prix vient ensuite.'],
['Her','Un homme aime une voix artificielle.',[3],'Il lui prête une personnalité et des sentiments.'],
['Hegel','Le maître ne sait plus rien faire sans l’esclave.',[2],'Celui qui délègue tout perd son autonomie.'],
['Cyrano','Roxane aime des mots dont l’auteur se cache.',[5],'Celui qui parle n’est pas celui qui a écrit.'],
['La Boétie','Les hommes acceptent leur servitude.',[4],'Personne ne les force : ils choisissent le confort.'],
['Wall-E','Des humains assistés pour tout.',[0,2],'Tout est délégué, puis plus rien n’est possible seul.']]),
TRI([{title:'Qui a écrit ou réalisé ?',cats:['Platon','Balzac','Boulle','Rostand','Spike Jonze'],items:[{t:'La Peau de chagrin',c:1},{t:'Phèdre',c:0},{t:'Her',c:4},{t:'Cyrano de Bergerac',c:3},{t:'La Planète des singes',c:2}]},
{title:'Avant ou après 1900 ?',cats:['Avant 1900','Après 1900'],items:[{t:'Phénoménologie de l’Esprit',c:0},{t:'La Planète des singes',c:1},{t:'Discours de la servitude volontaire',c:0},{t:'Wall-E',c:1},{t:'Cyrano de Bergerac',c:0}]}]),
APPTAB('Questions d’entraînement écrites par nous à partir des résumés du glossaire. Les réponses sont des propositions.',`
<h3 class="ex-h">1. Explique en cinq lignes le mythe de Teuth et son lien avec l’IA.</h3>
${SOL('Réponse proposée','Dans le <i>Phèdre</i> de Platon, Teuth présente l’écriture comme un remède pour la mémoire. Le roi Thamous répond qu’elle produira l’oubli, car on ne fera plus l’effort de se souvenir. C’est déjà le débat sur l’<b>externalisation cognitive</b>. Avec l’IA, on ne confie plus seulement la mémoire, mais aussi le raisonnement : le risque passe de l’oubli à la <b>substitution</b>.')}
<h3 class="ex-h">2. Avec l’IA, sommes-nous le maître ou l’esclave de Hegel ?</h3>
${SOL('Pistes','<b>En apparence</b>, nous sommes le maître : nous donnons des ordres.<br><b>Selon Hegel</b>, celui qui ne fait plus rien perd ses capacités et dépend de celui qui agit.<br><b>Limite de la comparaison</b> : l’IA n’a ni conscience ni désir de liberté. Le renversement concerne surtout <b>notre</b> perte d’autonomie.')}
<h3 class="ex-h">3. Un discours de mariage écrit par une IA : quel personnage évoquer ?</h3>
${SOL('Pistes','<b>Cyrano</b> : l’émotion naît de mots que l’orateur n’a pas écrits. L’auditoire serait-il touché de la même façon s’il le savait ? On rejoint la <b>transparence</b> et la <b>vigilance éthique</b>.')}`)],
flashcards:[
K('Philosophie','Que répond Thamous à Teuth ?','L’écriture produira l’<b>oubli</b> en dispensant de l’effort.'),
K('Philosophie','Dans quelle œuvre se trouve le mythe de Teuth ?','Le <b><i>Phèdre</i></b> de Platon.'),
K('Philosophie','Idée de la lettre I de Sénèque ?','La vraie mort est dans les moments où l’on <b>n’a pas agi</b>.'),
K('Philosophie','Destinataire des lettres de Sénèque ?','<b>Lucilius</b>.'),
K('Philosophie','Pourquoi le maître de Hegel devient-il dépendant ?','Il <b>ne fait plus</b> : il perd le contact avec la réalité.'),
K('Philosophie','Que gagne l’esclave chez Hegel ?','Par son <b>travail</b>, il développe ses capacités et une forme d’autonomie.'),
K('Littérature','La Peau de chagrin : auteur, date, idée ?','<b>Balzac, 1831</b> : chaque désir exaucé réduit la vie.'),
K('Littérature','Cyrano de Bergerac : auteur, date, idée ?','<b>Rostand, 1897</b> : il prête ses mots à un autre.'),
K('Littérature','La Planète des singes : auteur, date, idée ?','<b>Pierre Boulle, 1963</b> : l’humanité dépendante a cessé de penser.'),
K('Cinéma','Wall-E : réalisateur, date, idée ?','<b>Andrew Stanton, 2008</b> : des humains entièrement assistés.'),
K('Cinéma','Her : réalisateur, date, idée ?','<b>Spike Jonze, 2013</b> : aimer une intelligence artificielle.'),
K('Méthode','Les 3 temps pour utiliser une référence ?','<b>Situer, raconter, relier</b>.')],
S:[
{name:'Partie 1',desc:'Les philosophes',q:[
Q('Teuth présente l’écriture comme :',['un remède pour la mémoire','une arme contre les rois','un danger pour la sagesse','un simple divertissement'],0),
Q('Thamous craint que l’écriture produise :',['la guerre','l’oubli','l’ennui','la richesse'],1),
Q('Pour Sénèque, la véritable mort est :',['un événement lointain','dans les moments non vécus','une punition des dieux','une illusion sans importance'],1),
Q('Chez Hegel, qui développe ses capacités ?',['Le maître, en donnant des ordres','L’esclave, par son travail','Les deux, sans différence','Aucun des deux'],1),
Q('« L’esclave de son esclave » désigne :',['le maître','le roi Thamous','Lucilius','Cyrano'],0)]},
{name:'Partie 2',desc:'Littérature et cinéma',q:[
Q('Dans La Peau de chagrin, chaque désir exaucé :',['rend le héros plus jeune','réduit son espérance de vie','le rend invisible','l’endette auprès d’une banque'],1),
Q('Cyrano prête à un autre homme :',['son épée','ses mots','son argent','son visage'],1),
Q('Dans La Planète des singes, les humains ont décliné car :',['les singes les ont empoisonnés','ils dépendaient de la technologie','une météorite est tombée','ils refusaient tout progrès'],1),
Q('Wall-E montre une humanité :',['entièrement assistée','sans aucune machine','très sportive','revenue à l’Antiquité'],0),
Q('Her illustre surtout :',['la dette cognitive','l’attachement à une IA','le biais de corpus d’un modèle','la consolidation'],1)]},
{name:'QCM final',desc:'Tout le chapitre',q:[
Q('Quelle œuvre illustre le mieux un gain immédiat au coût caché ?',['Her','La Peau de chagrin','Phèdre','Cyrano de Bergerac'],1),
Q('Quelle œuvre pose la question de l’auteur véritable ?',['Cyrano de Bergerac','Wall-E','La Planète des singes','Lettres à Lucilius'],0),
Q('Quelle paire est exacte ?',['Boulle : Wall-E','Rostand : Cyrano','Balzac : Phèdre','Platon : Her'],1),
Q('Le mythe de Teuth éclaire surtout :',['l’externalisation cognitive','l’anthropomorphisation','le LLM grooming','le biais algorithmique des IA'],0),
Q('La Phénoménologie de l’Esprit est de :',['Hegel','La Boétie','Sénèque','Platon'],0),
Q('Quel ordre chronologique est correct ?',['Balzac, La Boétie, Hegel','La Boétie, Hegel, Balzac','Hegel, La Boétie, Balzac','Balzac, Hegel, La Boétie'],1),
Q('Pour bien utiliser une référence, il faut surtout :',['la citer sans l’expliquer','la relier à une notion','raconter toute l’histoire','en citer le plus possible'],1)]}]
}));

/* ================= Boîte à outils ================= */
MK('aptbii-ex','Boîte à outils','Glossaire, mots à distinguer et argumentation',()=>({id:'a2cx',
sections:[
{id:'glossaire',title:'Le glossaire en un coup d’œil',html:`
<h3>La machine</h3>
${T(['Terme','En une phrase'],[['LLM','Grand modèle de langage : IA générative de texte'],['Prédiction statistique','Choisir la suite la plus probable'],['Corpus d’entraînement','Textes et données qui forment le modèle'],['Boîte noire','Impossible de retracer précisément la réponse'],['Hallucination','Faux, plausible, assuré : invention, attribution, fidélité'],['LLM grooming','Désinformation faite pour contaminer les IA'],['Prompt, prompting','L’instruction ; l’art de bien la formuler']])}
<h3>L’esprit</h3>
${T(['Terme','En une phrase'],[['Esprit critique','Évaluer, distinguer, repérer les biais, se remettre en question'],['Vigilance épistémique','Est-ce vrai ?'],['Vigilance éthique','Est-ce juste ?'],['Responsabilité cognitive','Vérifier, comprendre, assumer'],['Autonomie / hétéronomie','Penser par soi-même / dépendre d’une autorité'],['Système 1 / Système 2','Rapide et automatique / lent et délibéré'],['Encodage profond','Retenir grâce à l’effort']])}
<h3>La relation entre les deux</h3>
${T(['Terme','En une phrase'],[['Externalisation','Confier une tâche mentale à un outil'],['Substitution','Tout confier à l’outil'],['Désengagement','Faire moins d’effort'],['Dette','Gagner maintenant, payer plus tard'],['Dépendance','Ne plus pouvoir sans'],['Déqualification','Perdre une compétence'],['Homogénéisation','Des productions qui se ressemblent'],['Anthropomorphisation','Prêter une âme à la machine']])}`},
{id:'paires',title:'Les mots que l’on confond',html:`
${T(['A','B'],[['<b>Épistémique</b> : vrai ?','<b>Éthique</b> : juste ?'],['<b>Invention</b> : le fait n’existe pas','<b>Attribution</b> : la source est fausse'],['<b>Biais de corpus</b> : les données','<b>Biais algorithmique</b> : les notes humaines'],['<b>Biais cognitif</b> : dans ma tête','<b>Biais de l’IA</b> : dans le système'],['<b>Confirmation</b> : cela me donne raison','<b>Plausibilité</b> : c’est bien écrit'],['<b>Externalisation</b> : une tâche','<b>Substitution</b> : toutes les opérations'],['<b>Dette</b> : le coût viendra','<b>Dépendance</b> : je suis déjà bloqué sans l’outil'],['<b>Assistée</b> : moi d’abord','<b>Déléguée</b> : l’IA d’abord'],['<b>Raisonnement</b> : prédire, déduire','<b>Résolution de problèmes</b> : trouver le mieux']])}`},
{id:'argument',title:'Construire un argument et une objection',html:`
${T(['Étape','Ce que tu fais','Exemple : « Faut-il interdire les téléphones en classe ? »'],[['1. <mark class="k">Thèse</mark>','Une position claire','Il faut les limiter pendant le cours'],['2. <mark class="k">Raison</mark>','Pourquoi ?','L’attention est limitée'],['3. <mark class="k">Preuve</mark>','Une notion, une expérience, un fait vérifié','Budget d’attention de Kahneman'],['4. <mark class="k">Objection</mark>','Le meilleur argument <b>contre</b>','Le téléphone peut servir à chercher une information'],['5. <mark class="k">Réponse</mark>','Nuancer ou réfuter','D’accord, à un moment choisi par l’enseignant']])}
<h3>Quatre façons d’objecter</h3>
<ul><li>Contester le <b>fait</b> : « est-ce prouvé ? »</li><li>Contester le <b>lien de cause à effet</b> : « y a-t-il une autre explication ? »</li><li>Contester la <b>généralisation</b> : « est-ce vrai pour tous ? »</li><li>Déplacer la <b>responsabilité</b> : « qui avait le choix ? »</li></ul>
${X('Corrélation n’est pas causalité','Deux choses qui varient ensemble ne sont pas forcément cause et effet. C’est l’objection la plus fréquente sur les effets de l’IA.')}
${R('Établir une responsabilité, étape par étape','<ol><li>Y a-t-il un <b>dommage</b> réel ?</li><li>Quelle est la <b>faute</b> ou le manquement ?</li><li>Le <b>lien</b> entre les deux est-il établi ?</li><li>La victime a-t-elle <b>contribué</b> au dommage ?</li></ol>Le cours de <a href="#respjur-7">Responsabilité juridique</a> détaille ces notions.')}
<p>Pour un débat sur l’IA, cherche <b>tes propres arguments</b> : c’est l’objectif du cours. Cette page donne seulement la méthode.</p>`},
{id:'verifier',title:'Vérifier une réponse d’IA',html:`
<ol><li><b>Isoler</b> les faits : noms, dates, chiffres, citations.</li><li><b>Ouvrir</b> chaque source : existe-t-elle ?</li><li><b>Lire</b> : dit-elle vraiment cela ?</li><li><b>Qualifier</b> : fait, opinion, satire, publicité ?</li><li><b>Croiser</b> avec une source indépendante.</li><li><b>Assumer</b> : suis-je capable de l’expliquer sans l’IA ?</li></ol>
${P('Ce que cette page ne contient pas','Le glossaire du cours précise qu’il ne couvre pas tous les sujets vus en classe, et aucune diapositive n’est disponible sur MyCourses. Complète avec <b>tes notes</b>.')}`}],
diagrams:G('Un argument solide','La réponse à l’objection fait la différence.',FL([['Thèse',''],['Raison',''],['Preuve','notion ou fait vérifié'],['Objection','la plus forte'],['Réponse','nuancer ou réfuter','acc']]))+
G('Vérifier en six gestes','De la phrase au jugement.',FL([['Isoler',''],['Ouvrir',''],['Lire',''],['Qualifier',''],['Croiser',''],['Assumer','','acc']])),
extraTabs:[ARB('mot','Trouver le mot juste','Tu as une situation mais pas le terme ? Réponds aux questions.',
{q:'Le problème vient d’abord…',o:[['De la réponse de l’IA',{q:'Qu’est-ce qui ne va pas ?',o:[['Le fait n’existe pas',{r:'Hallucination d’invention',h:'Voir le <a href="#aptbii-2">chapitre 2</a>.'}],['La source est fausse',{r:'Hallucination d’attribution',h:'Voir le <a href="#aptbii-2">chapitre 2</a>.'}],['La consigne est ignorée',{r:'Hallucination de fidélité',h:'Voir le <a href="#aptbii-2">chapitre 2</a>.'}],['Elle reproduit un stéréotype',{r:'Biais de corpus',h:'Il vient des données. S’il vient des évaluateurs humains, c’est un biais algorithmique.'}]]}],['De ma façon de juger',{q:'Pourquoi est-ce que j’y crois ?',o:[['Cela me donne raison',{r:'Biais de confirmation',h:'Voir le <a href="#aptbii-3">chapitre 3</a>.'}],['C’est une machine',{r:'Biais d’automatisation',h:'Voir le <a href="#aptbii-3">chapitre 3</a>.'}],['C’est bien écrit',{r:'Biais de plausibilité',h:'Voir le <a href="#aptbii-3">chapitre 3</a>.'}],['Elle semble me comprendre',{r:'Anthropomorphisation',h:'Voir le <a href="#aptbii-3">chapitre 3</a>.'}]]}],['De mes compétences',{q:'Que se passe-t-il ?',o:[['Je crois savoir, à tort',{r:'Illusion de compétence',h:'Voir le <a href="#aptbii-6">chapitre 6</a>.'}],['Je ne peux plus faire sans',{r:'Dépendance cognitive',h:'Voir le <a href="#aptbii-6">chapitre 6</a>.'}],['J’ai perdu ce que je savais faire',{r:'Déqualification',h:'Voir le <a href="#aptbii-6">chapitre 6</a>.'}],['Je gagne du temps, je paierai plus tard',{r:'Dette cognitive',h:'Voir le <a href="#aptbii-6">chapitre 6</a>.'}]]}]]},
[['La citation','L’IA cite un vrai texte, avec le mauvais auteur.',[0,1]],['Le devoir parfait','J’ai lu la réponse, je pense tout maîtriser, mais je bloque à l’oral.',[2,0]],['Le GPS','Je tourne dans une impasse parce que l’écran le dit.',[1,1]]]),
TRI([{title:'Machine, esprit ou relation ?',cats:['Machine','Esprit humain','Relation entre les deux'],items:[{t:'Corpus',c:0},{t:'Biais de confirmation',c:1},{t:'Dette cognitive',c:2},{t:'Boîte noire',c:0},{t:'Encodage profond',c:1},{t:'Homogénéisation',c:2}]},
{title:'Quelle étape de l’argument ?',cats:['Thèse','Preuve','Objection'],items:[{t:'« On pourrait répondre que… »',c:2},{t:'« Dans l’expérience de Roediger… »',c:1},{t:'« Je soutiens que l’école doit enseigner l’IA »',c:0},{t:'« Mais cette étude ne porte que sur… »',c:2}]}]),
APPTAB('Entraînement écrit par nous. Réponds sans aide avant d’ouvrir les réponses.',`
<h3 class="ex-h">1. Dix définitions en une phrase</h3>
<ol><li>Vigilance éthique</li><li>Hétéronomie</li><li>LLM grooming</li><li>Biais d’automatisation</li><li>Substitution cognitive</li><li>Encodage profond</li><li>Confusion ontologique</li><li>Consolidation</li><li>Pattern</li><li>Homogénéisation</li></ol>
${SOL('Réponses','<ol><li>Évaluer les conséquences morales de ses actes.</li><li>Dépendre d’une autorité extérieure pour penser ou agir.</li><li>Inonder Internet de désinformation pour influencer les IA.</li><li>Faire plus confiance à la machine qu’à soi.</li><li>L’outil prend en charge toutes les opérations intellectuelles.</li><li>Comprendre et retenir grâce à l’effort.</li><li>Ne plus distinguer naturel et artificiel.</li><li>Passer du conscient à l’automatique.</li><li>Une régularité dans les données.</li><li>Des productions de plus en plus semblables.</li></ol>')}
<h3 class="ex-h">2. Trouve l’objection</h3><p>« Depuis que les étudiants utilisent l’IA, leurs notes baissent. Donc l’IA rend moins bon. »</p>
${SOL('Proposition','<b>Causalité</b> : une autre cause est possible (cours plus difficiles, moins de travail).<br><b>Fait</b> : d’où viennent ces notes ? Combien d’étudiants ?<br><b>Généralisation</b> : tous les usages sont-ils identiques ? La pensée assistée et la pensée déléguée n’ont pas les mêmes effets.')}`)],
flashcards:[
K('Paires','Biais de corpus ou algorithmique ?','Corpus : les <b>données</b>. Algorithmique : les <b>humains</b> qui notent les réponses.'),
K('Paires','Externalisation ou substitution ?','Une <b>tâche</b> déléguée, ou <b>toutes</b> les opérations intellectuelles.'),
K('Paires','Dette ou dépendance ?','Dette : le coût <b>viendra</b>. Dépendance : je suis <b>bloqué</b> sans l’outil.'),
K('Paires','Biais cognitif ou biais de l’IA ?','Dans l’<b>esprit humain</b>, ou dans le <b>système</b>.'),
K('Argument','Les 5 étapes d’un argument ?','<b>Thèse, raison, preuve, objection, réponse</b>.'),
K('Argument','4 façons d’objecter ?','Contester le <b>fait</b>, la <b>cause</b>, la <b>généralisation</b>, la <b>responsabilité</b>.'),
K('Argument','Corrélation ou causalité ?','Varier ensemble ne prouve pas une <b>cause</b>.'),
K('Vérifier','Les 6 gestes pour vérifier une réponse d’IA ?','<b>Isoler, ouvrir, lire, qualifier, croiser, assumer</b>.')],
S:[
{name:'Partie 1',desc:'Le mot juste',q:[
Q('« Je n’arrive plus à calculer un pourcentage sans outil, alors que je savais » :',['déqualification','hallucination','homogénéisation','grooming'],0),
Q('« Toutes les lettres de motivation se ressemblent » :',['dette cognitive','homogénéisation','biais d’automatisation','consolidation'],1),
Q('« L’IA cite une loi qui n’existe pas » :',['biais de confirmation','hallucination d’invention','hallucination de fidélité','externalisation'],1),
Q('« Elle m’a souhaité bon courage, elle est gentille » :',['anthropomorphisation','vigilance éthique','biais de corpus','déqualification'],0),
Q('« Dois-je publier cette image générée d’un camarade ? » :',['vigilance épistémique','vigilance éthique','prédiction statistique','métamémoire'],1),
Q('« Je n’ai rien retenu, l’IA a tout fait » :',['encodage profond','désengagement cognitif','biais de formulation du prompt','perception'],1)]},
{name:'QCM final',desc:'Argumenter et vérifier',q:[
Q('Une bonne objection vise :',['la personnalité de celui qui parle en face','le point le plus faible du raisonnement','la longueur du texte','le ton de la voix'],1),
Q('« Les deux augmentent, donc l’un cause l’autre » est :',['une preuve suffisante','une confusion entre corrélation et cause','une hallucination de fidélité à la consigne','une objection valable'],1),
Q('Vérifier une source, c’est d’abord :',['regarder si le lien est affiché','l’ouvrir et la lire','demander à la même IA de confirmer','compter le nombre de sources'],1),
Q('La thèse est :',['la position défendue','une étude citée','l’avis de l’adversaire','la conclusion d’un tiers'],0),
Q('Pour établir une responsabilité, il faut notamment :',['un lien entre faute et dommage','un coupable célèbre','un accord de toutes les parties','une réponse d’IA'],0),
Q('« Cette étude porte sur 12 personnes » conteste :',['la généralisation','la politesse','la thèse adverse en bloc','l’existence de la science'],0),
Q('Le dernier geste de la vérification consiste à :',['partager vite','être capable de l’expliquer soi-même','copier le texte dans un document à part','changer la police'],1)]}]
}));

/* ================= QCM blancs ================= */
const FIN=SER([
{name:'QCM blanc 1',desc:'Chapitres 1 à 4 · 20 questions',q:[
Q('Pour McCarthy, un système est « intelligent » si :',['il possède une conscience','ses actions sembleraient intelligentes chez un humain','il est construit avec des neurones biologiques vivants','il gagne aux échecs'],1),
Q('Combien de facettes Copeland distingue-t-il ?',['Trois','Cinq','Sept','Neuf'],1),
Q('Se connaître soi-même relève de l’intelligence :',['interpersonnelle','intrapersonnelle','spatiale','naturaliste'],1),
Q('Une traduction automatique relève :',['de la perception','du langage','de la robotique','de l’optimisation'],1),
Q('Pourquoi certaines entreprises emploient-elles le mot « IA » à tort ?',['Pour attirer des investissements','Pour respecter la loi','Pour réduire leurs ventes','Pour aider les chercheurs du public'],0),
Q('Un LLM choisit la suite d’un texte selon :',['la vérité des faits','des probabilités','l’avis d’un expert','l’ordre alphabétique'],1),
Q('Une hallucination est présentée :',['avec un avertissement','avec assurance','en langue étrangère','sous forme d’image'],1),
Q('L’IA utilise un autre site que celui imposé. C’est une hallucination :',['d’invention','de fidélité','de corpus','de confirmation'],1),
Q('Le LLM grooming cherche à :',['former les utilisateurs','contaminer les réponses futures','accélérer les calculs','corriger les biais des chatbots'],1),
Q('Des humains notent les réponses d’une IA et orientent son ton. C’est le biais :',['de corpus','algorithmique','de plausibilité','de prompt'],1),
Q('Prendre une chronique humoristique pour une information montre une difficulté avec :',['l’orthographe','l’ironie','le calcul','la traduction'],1),
Q('« Est-ce vrai ? » est la question de la vigilance :',['éthique','épistémique','juridique','volontaire'],1),
Q('Le but de l’esprit critique est :',['l’autonomie intellectuelle','le refus de la technologie','la rapidité','le consensus'],0),
Q('La servitude volontaire est décrite par :',['Sénèque','La Boétie','Hegel','Balzac'],1),
Q('Croire une réponse parce qu’elle vient d’un logiciel illustre le biais :',['d’automatisation','de confirmation','de corpus','de formulation'],0),
Q('Quelle activité relève du Système 1 ?',['Calculer 17 × 24','Se tourner vers un bruit','Remplir ses impôts','Compter les passes d’un match'],1),
Q('Le Système 2 demande avant tout :',['de l’attention','de la chance','un ordinateur','de l’émotion'],0),
Q('Le gorille invisible montre que l’on peut :',['tout voir en se concentrant','être aveugle à l’évidence','apprendre sans effort','lire dans les pensées'],1),
Q('Une compétence longuement pratiquée passe :',['au Système 1','au Système 2','dans l’oubli','dans le corpus'],0),
Q('Pourquoi une réponse fluide est-elle dangereuse ?',['Elle prend trop de temps à lire','Elle séduit le Système 1','Elle fatigue le Système 2','Elle est toujours fausse'],1)]},
{name:'QCM blanc 2',desc:'Tout le cours · 24 questions',q:[
Q('À temps égal, on retient mieux si l’on :',['relit plus souvent','alterne étude et tests','surligne tout en couleur','étudie sans pause'],1),
Q('Le retour sur erreur doit être :',['punitif','objectif','secret','rare'],1),
Q('L’illusion de savoir vient d’une confusion entre :',['deux types de mémoire','deux langues','deux professeurs','deux grands modèles d’IA'],0),
Q('Automatiser une compétence permet de :',['libérer l’attention','supprimer le sommeil','oublier les bases','éviter tout effort futur'],0),
Q('Le sommeil sert notamment à :',['effacer les erreurs du cours','consolider les apprentissages','remplacer la révision','vider la mémoire'],1),
Q('Confier un calcul à une calculatrice est :',['une externalisation','une hallucination','une anthropomorphisation','une servitude'],0),
Q('La substitution cognitive est :',['un gain pour l’apprentissage','la prise en charge de tout le raisonnement','une aide ponctuelle limitée à l’orthographe','un exercice de mémoire'],1),
Q('La dette cognitive ressemble le plus à :',['Cyrano de Bergerac','La Peau de chagrin','Her','Phèdre'],1),
Q('Selon la charte, demander à l’IA de m’interroger est un usage :',['vert','jaune','orange','rouge'],0),
Q('Selon la charte, on ne délègue jamais :',['la mise en forme','la lecture','les visuels simples','la correction des fautes'],1),
Q('Un prompt efficace est :',['court et mystérieux','précis et contextualisé','poli, amical et très long','écrit en anglais'],1),
Q('La qualité individuelle monte, la diversité collective baisse. C’est :',['la métamémoire','l’homogénéisation','la perception','la fidélité'],1),
Q('La confusion ontologique concerne :',['le vrai et le faux','le naturel et l’artificiel','le maître et son esclave','le jour et la nuit'],1),
Q('« Décris un triangle invisible » permet de tester :',['la réaction à l’absurde','le niveau en géométrie','l’actualité locale','la mémoire partagée'],0),
Q('Selon l’article de Zhong, un chatbot qui se présente comme une IA :',['perd toujours la confiance de ses clients','peut garder la satisfaction des clients','ne peut plus mentir','devient plus humain'],1),
Q('Le roi Thamous reproche à l’écriture :',['d’être trop difficile','de favoriser l’oubli','de coûter cher','d’être réservée aux rois'],1),
Q('Chez Hegel, le maître perd son autonomie parce qu’il :',['travaille trop','ne fait plus rien lui-même','refuse de commander','quitte le monde des affaires'],1),
Q('Wall-E et La Planète des singes ont en commun :',['une histoire d’amour avec une IA','une humanité devenue dépendante','un mythe égyptien','un pacte magique'],1),
Q('Sénèque nous invite surtout à :',['ne pas remettre à plus tard','craindre la mort','éviter d’écrire des lettres','écrire davantage'],0),
Q('Roxane tombe amoureuse :',['d’une intelligence artificielle','de mots dont elle ignore l’auteur','d’un roi égyptien','d’un maître d’échecs'],1),
Q('Une statistique donnée par l’IA doit être :',['acceptée si elle est précise','vérifiée à la source','arrondie','supprimée d’office'],1),
Q('« Mon chatbot approuve mon idée, donc elle est bonne » réunit surtout :',['confirmation et automatisation','corpus et grooming','fidélité et invention','perception et compréhension du langage'],0),
Q('La responsabilité d’un texte rédigé avec l’IA revient :',['à l’outil','à celui qui l’utilise','au corpus','au fabricant de l’ordinateur'],1),
Q('Le meilleur résumé du cours est :',['refuser l’IA en toutes circonstances','penser d’abord, puis utiliser l’IA avec vigilance','laisser l’IA penser à notre place, plus vite que nous','attendre une IA sans erreur'],1)]}]);
QX.aptbii={chapters:{},finals:FIN};
CH['aptbii-final']=function(){const pool=[];M.courses.find(c=>c.id==='aptbii').chapters.forEach(x=>{if(x.final)return;(CH[x.id]().qcmSeries||[]).forEach(s=>s.q.forEach(q=>pool.push({...q,src:x.label})))});FIN.forEach(s=>s.q.forEach(q=>pool.push(q)));return {id:'final-aptbii',onlyQuiz:true,flashcards:[],qcm:[],qcmSeries:FIN,mixPool:pool,mixName:'Mélange du cours',mixDesc:'20 questions tirées des '+pool.length+' questions du cours'}};
}

/* ================= Fiches de révision A4 ================= */
Object.assign(ESS,{
'aptbii-1':{idea:'L’IA a été définie par comparaison avec l’<b>intelligence humaine</b>, qui n’a pas de définition unique. Il est donc plus clair de décrire <b>ce que fait la machine</b>.',blocks:[
{t:'Définitions',k:'def',items:[['McCarthy (années 1950)','des actions jugées intelligentes si un humain les faisait'],['Parlement européen (2021)','reproduire raisonnement, planification, créativité'],['Luc Julia','pas d’intelligence : la machine simule']]},
{t:'Les 9 intelligences de Gardner',k:'list',items:['Intrapersonnelle (soi), interpersonnelle (les autres).','Naturaliste, musicale, spatiale, corporelle.','Logico-mathématique, verbo-linguistique, existentielle.']},
{t:'Les 5 facettes de Copeland',k:'tab',head:['Facette','Exemple'],rows:[['Apprentissage généralisé','détection de fraudes'],['Raisonnement','prédire un achat'],['Résolution de problèmes','échecs, planning'],['Perception','voiture autonome'],['Langage (NLP)','ChatGPT, DeepL']]},
{t:'Pourquoi pas de consensus ?',k:'list',items:['Intelligence humaine mal définie.','Usages divers : 55 définitions comparées en 2020.','Perception qui change : le smartphone.','Marketing : 40 % des « start-up IA » européennes sans IA.']},
{t:'Pièges',k:'trap',items:['Intra = soi ; inter = entre les personnes.','Généraliser n’est pas apprendre par cœur : learned, donc jumped.','Raisonner = prédire ; résoudre = trouver le mieux.']}]},
'aptbii-2':{idea:'Un LLM <b>prédit la suite la plus probable</b>. Sa réponse est vraisemblable avant d’être vraie : il faut <b>ouvrir et lire</b> les sources.',blocks:[
{t:'Du texte au texte',k:'flow',items:['Corpus','Entraînement','Prompt','Prédiction','Réponse plausible']},
{t:'Vocabulaire',k:'def',items:[['Corpus','données d’entraînement, avec leurs limites'],['Boîte noire','réponse impossible à retracer'],['LLM grooming','désinformation destinée aux IA']]},
{t:'Les 3 hallucinations',k:'tab',head:['Type','Ce qui est faux'],rows:[['Invention','le fait'],['Attribution','la source'],['Fidélité','le respect de la consigne']]},
{t:'Les 3 biais de l’IA',k:'tab',head:['Biais','Origine'],rows:[['Corpus','les données'],['Algorithmique','les notes humaines'],['Prompt','ma question']]},
{t:'Étude de cas',k:'list',items:['<b>Copilot / BBC</b> : découverte attribuée aux médecins ; c’était la police.','<b>Gemini / Radio France</b> : satire prise pour une information, Wikipédia ajouté.','Étude de 2025 : 45 % de réponses avec un problème important.']},
{t:'Pièges',k:'trap',items:['Source citée ne veut pas dire source respectée.','Ton assuré ne veut pas dire vrai.']}]},
'aptbii-3':{idea:'L’esprit critique vise l’<b>autonomie intellectuelle</b>. Il demande de surveiller l’information, l’usage que l’on en fait, et <b>ses propres biais</b>.',blocks:[
{t:'Trois questions',k:'tab',head:['Notion','Question'],rows:[['Vigilance épistémique','Est-ce vrai ?'],['Vigilance éthique','Est-ce juste ?'],['Responsabilité cognitive','Est-ce que je l’assume ?']]},
{t:'Dépendre',k:'def',items:[['Hétéronomie','penser sous une autorité extérieure'],['Servitude volontaire','La Boétie, 1577 : liberté échangée contre le confort']]},
{t:'Biais de l’utilisateur',k:'tab',head:['Biais','J’y crois parce que…'],rows:[['Confirmation','cela me donne raison'],['Automatisation','c’est une machine'],['Plausibilité','c’est bien écrit']]},
{t:'Anthropomorphisation',k:'list',items:['Prêter des intentions ou des émotions à la machine.','Effet : attachement et confiance.']},
{t:'Pièges',k:'trap',items:['Une information vraie peut servir un usage injuste.','Critiquer n’est pas tout refuser.','Un biais fait gagner du temps, mais trompe parfois.']}]},
'aptbii-4':{idea:'Le <b>Système 1</b> pense vite et sans effort ; le <b>Système 2</b> pense lentement et demande une <b>attention limitée</b>.',blocks:[
{t:'Comparer',k:'tab',head:['','Système 1','Système 2'],rows:[['Vitesse','rapide','lent'],['Contrôle','automatique','délibéré'],['Exemple','visage en colère','17 × 24 = 408'],['Limite','biais','vite saturé']]},
{t:'Leur relation',k:'flow',items:['Système 1 suggère','Système 2 valide ou corrige','Décision']},
{t:'Attention',k:'list',items:['Un <b>budget</b> limité.','Deux tâches faciles : possible.','Deux tâches exigeantes : elles se gênent.']},
{t:'Le gorille (Chabris et Simons)',k:'list',items:['Compter les passes, un gorille passe 9 secondes.','Près de la <b>moitié</b> ne le voit pas.','Aveugle à l’évidence, et sans le savoir.']},
{t:'Avec l’IA',k:'list',items:['Réponse fluide : le Système 1 accepte.','Trop d’IA court-circuite le Système 2.']},
{t:'Pièges',k:'trap',items:['Système 1 ne veut pas dire inné : la pratique compte.','Termes de Stanovich et West, repris par Kahneman.']}]},
'aptbii-5':{idea:'On apprend en faisant un <b>effort</b>, en <b>se testant</b> et en corrigeant ses erreurs, puis en <b>consolidant</b> jusqu’à l’automatisme.',blocks:[
{t:'La boucle',k:'flow',items:['Prédire','Vérifier','Corriger','Espacer','Automatiser']},
{t:'Roediger (même temps total)',k:'tab',head:['Études','Tests','Après 48 h'],rows:[['8','0','le moins bien'],['6','2','mieux'],['4','4','le mieux']]},
{t:'Deux mémoires',k:'def',items:[['De travail','juste après la lecture : illusion de savoir'],['À long terme','celle qui sert des jours plus tard'],['Métamémoire','savoir ce que l’on ne sait pas']]},
{t:'Consolider',k:'tab',head:['Débutant','Expert'],rows:[['lent, conscient','rapide, automatique'],['pariétal et préfrontal','circuit spécialisé'],['attention occupée','attention libérée']]},
{t:'Sommeil',k:'list',items:['Apprendre un peu chaque jour.','La nuit, le cerveau rejoue et consolide.']},
{t:'Pièges',k:'trap',items:['Relire et surligner : illusion.','Le test sert à apprendre, pas seulement à contrôler.','L’erreur est utile si elle est corrigée.']}]},
'aptbii-6':{idea:'<b>Réfléchir d’abord</b>, utiliser l’IA ensuite. Déléguer sa pensée fait gagner du temps aujourd’hui et coûte des <b>compétences</b> demain.',blocks:[
{t:'La pente',k:'flow',items:['Externalisation','Désengagement','Illusion de compétence','Dette','Dépendance']},
{t:'À distinguer',k:'def',items:[['Assistée / déléguée','moi d’abord / l’IA d’abord'],['Substitution','l’outil fait tout le raisonnement'],['Déqualification','compétence perdue'],['Homogénéisation','productions semblables']]},
{t:'Les 4 feux de la charte',k:'tab',head:['Feu','Usage'],rows:[['Vert','me tester, me contredire'],['Jaune','orthographe, mise en forme'],['Orange','plan préliminaire, cohérence'],['Rouge','comprendre, lire, analyser, décider']]},
{t:'Les 5 engagements',k:'list',items:['Autonomie, vigilance, transparence.','Apprentissage, responsabilité.']},
{t:'Prompt',k:'list',items:['Précis, structuré, contextualisé.','Diviser une demande complexe en étapes.']},
{t:'Pièges',k:'trap',items:['Résumé après lecture : vert. Sans lecture : rouge.','Un bon prompt ne dispense pas de vérifier.']}]},
'aptbii-7':{idea:'La frontière entre humain et machine devient floue (<b>confusion ontologique</b>). Savoir à qui l’on parle permet de garder une <b>distance critique</b>.',blocks:[
{t:'Chiffres',k:'def',items:[['73 %','évaluateurs trompés par GPT-4.5 (mars 2025)'],['Presque 1 sur 2','utilisateurs ayant déjà confondu'],['Plus d’1 milliard','utilisateurs de chatbots']]},
{t:'Enjeux',k:'tab',head:['Domaine','Risque'],rows:[['Sécurité','données personnelles'],['Santé','compassion simulée'],['Entreprise','promesse erronée'],['Débat public','faux avis citoyens']]},
{t:'Questions pièges',k:'tab',head:['On teste','Chatbot'],rows:[['Souvenir partagé','simule une continuité'],['Absurdité','explique quand même'],['Actualité locale','reste général']]},
{t:'Transparence',k:'list',items:['Dire « je suis une IA » ne réduit pas forcément la satisfaction.','AI Act, art. 50 : information obligatoire depuis le 2 août 2026.']},
{t:'Pièges',k:'trap',items:['Pris pour un humain ne veut pas dire conscient.','Les questions pièges donnent des indices, pas des preuves.']}]},
'aptbii-8':{idea:'Bien avant l’IA, des œuvres demandaient déjà : <b>que perd-on quand un autre fait à notre place ?</b>',blocks:[
{t:'Philosophes',k:'tab',head:['Auteur','Idée','Notion'],rows:[['Platon, Phèdre','l’écriture produit l’oubli','externalisation'],['Sénèque, lettre I','le temps non vécu est perdu','dette'],['La Boétie, 1577','renoncer à sa liberté par confort','servitude'],['Hegel, 1807','le maître dépend de l’esclave','dépendance']]},
{t:'Littérature',k:'tab',head:['Œuvre','Idée'],rows:[['La Peau de chagrin, Balzac, 1831','désir exaucé, vie réduite'],['Cyrano, Rostand, 1897','des mots prêtés à un autre'],['La Planète des singes, Boulle, 1963','une humanité qui ne pense plus']]},
{t:'Cinéma',k:'def',items:[['Wall-E, Stanton, 2008','humains entièrement assistés'],['Her, Jonze, 2013','amour pour une IA']]},
{t:'Utiliser une référence',k:'flow',items:['Situer','Raconter','Relier']},
{t:'Pièges',k:'trap',items:['Teuth invente, Thamous critique.','Chez Hegel, c’est l’esclave qui progresse.','L’outil peut aussi augmenter : nuance.']}]},
'aptbii-ex':{idea:'Le <b>mot juste</b>, une <b>preuve</b> vérifiée et une <b>objection</b> traitée : voilà un raisonnement solide.',blocks:[
{t:'Construire un argument',k:'flow',items:['Thèse','Raison','Preuve','Objection','Réponse']},
{t:'Mots à distinguer',k:'tab',head:['A','B'],rows:[['Épistémique : vrai ?','Éthique : juste ?'],['Invention : fait','Attribution : source'],['Corpus : données','Algorithmique : notes humaines'],['Externalisation : une tâche','Substitution : tout'],['Dette : plus tard','Dépendance : maintenant']]},
{t:'Quatre objections',k:'list',items:['Le fait est-il prouvé ?','Y a-t-il une autre cause ?','Est-ce vrai pour tous ?','Qui avait le choix ?']},
{t:'Vérifier une réponse d’IA',k:'flow',items:['Isoler','Ouvrir','Lire','Qualifier','Croiser','Assumer']},
{t:'Pièges',k:'trap',items:['Corrélation n’est pas causalité.','Attaquer l’argument, pas la personne.','Compléter avec ses notes de cours.']}]}
});
