// Séance 1 : introduction à l'étude de marché.
// Source : L1_FR-Introduction_to_Market_Research (31 diapositives), présentation du cours, travail de groupe L1, feuille de route du projet.
const r = String.raw;

export default {
  id: "etude",
  nom: "L'étude de marché",
  quoi: "Ce qu'est une étude de marché, ses cinq étapes, les données secondaires et primaires, les types de recherche et l'échantillonnage.",
  figure: "cible",
  notions: [
    /* ------------------------------------------------------------------ */
    {
      id: 'definition', nom: "À quoi sert une étude de marché",
      etapes: [
        { titre: 'Décider sans savoir, c\'est parier',
          texte: r`<p class="idee">Lancer un produit, changer un prix, ouvrir un magasin : avant de décider, un manager a besoin d'informations. L'étude de marché sert à les lui apporter.</p>
            <p>La présentation du cours part de ce constat : les entreprises évoluent dans des marchés <b>très concurrentiels et complexes</b>, caractérisés par des <b>changements rapides</b>. Pour prendre des décisions éclairées, elles doivent comprendre en profondeur les caractéristiques et les évolutions possibles de leurs marchés.</p>
            <p>La présentation du cours retient trois apports de l'étude de marché :</p>`,
          visuel: { type: 'schema', forme: 'colonnes', titre: "Trois apports (présentation du cours)", items: [
            { nom: 'Prise de décision', points: ["L'étude de marché aide à la prise de décision."] },
            { nom: 'Compréhension', points: ["Elle permet une meilleure compréhension de l'environnement."] },
            { nom: 'Prévision', points: ['Elle peut être utilisée pour établir des prévisions.'] },
          ] } },
        { titre: 'La définition à savoir par cœur',
          texte: r`<div class="regle"><b>Étude de marché :</b> un processus systématique de <b>collecte et d'analyse d'informations</b> pour soutenir la prise de décision commerciale.</div>
            <p>Lis-la en trois morceaux :</p>
            <ul><li><b>Processus systématique</b> : on suit une méthode et des étapes, on ne ramasse pas des chiffres au hasard.</li>
            <li><b>Collecte et analyse</b> : il faut les deux. Des données qu'on n'analyse pas ne servent à rien.</li>
            <li><b>Pour soutenir la prise de décision commerciale</b> : c'est le but. Une étude qui n'aide aucune décision est inutile.</li></ul>
            <p class="note">La présentation du cours en donne une autre formulation : « un ensemble d'outils qui permettent aux entreprises de collecter et d'analyser des données afin de mieux comprendre leurs marchés ».</p>` },
        { titre: 'Ce qu\'elle permet aux organisations',
          texte: r`<p>Le cours liste quatre choses. L'étude de marché permet aux organisations de :</p>
            <ul><li>identifier et définir <b>les opportunités et problématiques marketing</b> ;</li>
            <li><b>développer et évaluer des actions stratégiques</b> ;</li>
            <li><b>suivre la performance marketing</b> ;</li>
            <li>améliorer la compréhension <b>des marchés et du comportement des consommateurs</b>.</li></ul>
            <p class="note">Moyen de s'en souvenir : repérer (opportunités et problèmes), agir (actions), mesurer (performance), comprendre (marchés et consommateurs).</p>` },
        { titre: 'Quand mener une étude de marché',
          texte: r`<div class="regle"><b>Chaque fois qu'un manager a besoin d'informations avant de prendre une décision.</b></div>
            <p>Le cours précise trois cas :</p>
            <ul><li>identifier et définir les opportunités et problématiques commerciales ;</li>
            <li>générer, affiner et évaluer les actions de l'entreprise ;</li>
            <li>suivre la performance du marché.</li></ul>
            <div class="piege"><b>Piège.</b> Sur la diapositive : « Conseiller la direction ≠ prise de décision commerciale ». L'étude de marché <b>conseille</b>. Elle ne décide pas à la place du manager.</div>`,
          visuel: { type: 'schema', forme: 'colonnes', items: [
            { nom: "L'étude de marché", points: ['Apporte les informations', 'Conseille la direction', 'Soutient la décision'] },
            { nom: 'Le manager', points: ["A besoin d'informations avant de décider", 'Prend la décision commerciale'] },
          ] } },
        { titre: 'Les risques à ne pas en mener',
          texte: r`<p>Le cours cite cinq risques. Clique sur chacun pour le lire en entier.</p>
            <p class="note">Ces cinq risques sont une liste à savoir restituer : elle peut tomber en question ouverte.</p>`,
          visuel: { type: 'schema', forme: 'etapes', titre: 'Cinq risques sans étude de marché', items: [
            { nom: 'Connaissance limitée', detail: 'Connaissance limitée du marché et des concurrents.' },
            { nom: 'Opportunités négligées', detail: 'Négliger des opportunités.' },
            { nom: 'Opinions non fondées', detail: 'Définition de la stratégie commerciale basée sur des opinions non fondées de la direction.' },
            { nom: 'Consommateurs mal compris', detail: 'Mauvaise compréhension des besoins, envies, désirs et attitudes des consommateurs.' },
            { nom: 'Financements difficiles', detail: 'Difficultés à attirer des financements.' },
          ] } },
        { titre: 'À toi',
          question: { enonce: r`Une étude montre qu'une salle de sport perd 70 % de ses abonnés avant six mois, surtout à cause des horaires. Le directeur décide pourtant de ne pas élargir les horaires, pour des raisons de coûts. D'après le cours :`, choix: [r`c'est cohérent : l'étude conseille la direction, la décision commerciale reste celle du manager`, r`l'étude a manqué son rôle : elle devait fixer la décision que la direction applique ensuite`, r`le directeur tombe dans le risque d'une stratégie fondée sur des opinions non fondées`], bonne: 0,
            pourquoi: [r`« Conseiller la direction ≠ prise de décision commerciale ». Le manager arbitre entre l'information apportée et d'autres contraintes, ici les coûts.`,
              r`C'est le piège de la diapositive : l'étude soutient la décision, elle ne la prend pas.`,
              r`Tentant, mais ce risque vise une stratégie définie sans étude. Ici, le directeur a l'information et la pèse face aux coûts : sa décision est informée, même si on peut la discuter.`] } },
      ],
      formules: [
        { titre: 'Étude de marché', quand: "Un processus systématique de collecte et d'analyse d'informations pour soutenir la prise de décision commerciale.", mots: 'définition étude de marché processus systématique collecte analyse décision' },
        { titre: "Ce que l'étude de marché permet", quand: "Identifier et définir les opportunités et problématiques marketing ; développer et évaluer des actions stratégiques ; suivre la performance marketing ; améliorer la compréhension des marchés et du comportement des consommateurs.", mots: 'utilité rôle opportunités actions performance compréhension consommateurs' },
        { titre: 'Quand mener une étude de marché', quand: "Chaque fois qu'un manager a besoin d'informations avant de prendre une décision : identifier et définir les opportunités et problématiques commerciales ; générer, affiner et évaluer les actions de l'entreprise ; suivre la performance du marché. Elle conseille la direction, elle ne prend pas la décision commerciale.", mots: 'quand manager informations décision conseiller direction' },
        { titre: 'Risques à ne pas mener une étude de marché', quand: "Connaissance limitée du marché et des concurrents ; négliger des opportunités ; stratégie basée sur des opinions non fondées de la direction ; mauvaise compréhension des besoins, envies, désirs et attitudes des consommateurs ; difficultés à attirer des financements.", mots: 'risques sans étude opinions non fondées financements opportunités' },
        { titre: 'Trois apports (présentation du cours)', quand: "Prise de décision, compréhension de l'environnement, prévision.", mots: 'prise de décision compréhension prévision pourquoi' },
      ],
      cartes: [
        { recto: r`Définis l'étude de marché.`, verso: r`Un processus systématique de collecte et d'analyse d'informations pour soutenir la prise de décision commerciale.` },
        { recto: r`Quand mener une étude de marché ?`, verso: r`Chaque fois qu'un manager a besoin d'informations avant de prendre une décision.` },
        { recto: r`Quatre choses que l'étude de marché permet aux organisations ?`, verso: r`Identifier et définir les opportunités et problématiques marketing, développer et évaluer des actions stratégiques, suivre la performance marketing, améliorer la compréhension des marchés et du comportement des consommateurs.` },
        { recto: r`Cinq risques à ne pas mener d'étude de marché ?`, verso: r`Connaissance limitée du marché et des concurrents, opportunités négligées, stratégie commerciale basée sur des opinions non fondées de la direction, mauvaise compréhension des besoins, envies, désirs et attitudes des consommateurs, difficultés à attirer des financements.` },
        { recto: r`« Conseiller la direction ≠ prise de décision commerciale » : que veut dire ce signe ?`, verso: r`L'étude de marché conseille la direction. Elle ne prend pas la décision à sa place.` },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'processus', nom: 'Le processus en 5 étapes',
      etapes: [
        { titre: 'Cinq étapes, toujours dans le même ordre',
          texte: r`<p class="idee">Une étude de marché se mène comme une recette : cinq étapes, dans un ordre fixe. Le cours entier les parcourt une par une.</p>
            <p>Clique sur chaque étape. Les intitulés sont ceux de la diapositive : apprends-les tels quels.</p>`,
          visuel: { type: 'schema', forme: 'etapes', titre: "Le processus général d'étude de marché", items: [
            { nom: 'Définition de la problématique', detail: 'Étape 1. Quelle décision le manager doit-il prendre, et de quelle information a-t-on besoin ?' },
            { nom: "Élaboration d'un plan de recherche", detail: "Étape 2. On choisit les données, le type de recherche, l'échantillon et on prévoit déjà l'analyse." },
            { nom: 'Travail de terrain / Collecte des données', detail: 'Étape 3. On va chercher les données : entretiens, questionnaires, observations.' },
            { nom: 'Préparation et analyse des données', detail: 'Étape 4. On prépare la base de données puis on analyse.' },
            { nom: 'Préparation et présentation du rapport', detail: 'Étape 5. On rédige et on présente les résultats au décideur.' },
          ] } },
        { titre: "L'étape 2 contient six blocs",
          texte: r`<p>Sous « Élaboration d'un plan de recherche », la diapositive range six éléments :</p>
            <ol><li>Analyse des données secondaires</li>
            <li>Processus d'échantillonnage et taille de l'échantillon</li>
            <li>Recherche qualitative</li>
            <li>Enquête et recherche par observation</li>
            <li>Recherche expérimentale</li>
            <li>Plan préliminaire d'analyse des données</li></ol>
            <div class="piege"><b>Piège.</b> « Analyse des données secondaires » et « Plan préliminaire d'analyse des données » contiennent le mot « analyse », mais ils appartiennent à l'<b>étape 2</b> (le plan), pas à l'étape 4 (préparation et analyse des données collectées).</div>` },
        { titre: 'La définition du processus',
          texte: r`<div class="regle"><b>Processus d'étude de marché :</b> le processus de <b>planification, de collecte et d'analyse</b> de données pertinentes pour la prise de décision.</div>
            <p>Deux caractéristiques à retenir :</p>
            <ul><li>il est conçu pour <b>soutenir la prise de décision managériale</b> ;</li>
            <li>c'est une <b>approche de recherche appliquée</b> fondée sur des <b>méthodes scientifiques</b>.</li></ul>
            <p>Conséquence écrite sur la diapositive : il implique <b>l'étude systématique d'un phénomène conformément aux principes scientifiques</b>.</p>
            <p class="note">Planification, collecte, analyse : tu retrouves les étapes 2, 3 et 4 dans la définition.</p>` },
        { titre: 'Une approche scientifique : quatre étapes clés',
          texte: r`<p>L'approche scientifique <b>suit des lignes directrices qui garantissent la qualité et la rigueur de la recherche</b>. Elle implique un processus structuré, avec quatre étapes clés.</p>
            <p class="note">Pour l'ordre : on décrit, on explique, on prédit, on contrôle. Chaque étape a besoin de la précédente.</p>`,
          visuel: { type: 'schema', forme: 'etapes', titre: "Les étapes clés de l'approche scientifique", items: [
            { nom: 'Description', detail: 'Identifier et décrire le phénomène.' },
            { nom: 'Explication', detail: 'Comprendre les relations et les causes.' },
            { nom: 'Prédiction', detail: 'Anticiper les résultats futurs.' },
            { nom: 'Contrôle', detail: 'Influencer ou gérer le phénomène.' },
          ] } },
        { titre: 'Un exemple pour fixer les quatre étapes',
          texte: r`<p class="note">Exemple inventé pour t'aider, il n'est pas dans les diapositives.</p>
            <p>Un café près du campus voit moins de clients l'après-midi.</p>
            <ul><li><b>Description</b> : on compte les clients heure par heure. La baisse commence à 14 h.</li>
            <li><b>Explication</b> : on cherche la cause. Les étudiants disent partir travailler à la bibliothèque.</li>
            <li><b>Prédiction</b> : on anticipe. Pendant les partiels, la baisse sera plus forte.</li>
            <li><b>Contrôle</b> : on agit sur le phénomène. Le café installe des tables de travail et des prises.</li></ul>
            <div class="piege"><b>Piège.</b> Expliquer n'est pas prédire. L'explication regarde les causes de ce qui se passe, la prédiction regarde ce qui va se passer.</div>` },
        { titre: 'À toi',
          question: { enonce: r`Dans le processus d'étude de marché, l'analyse des données secondaires fait partie de :`, choix: ["l'étape 2, l'élaboration d'un plan de recherche", "l'étape 4, la préparation et l'analyse des données", "l'étape 3, le travail de terrain"], bonne: 0,
            pourquoi: [r`Sur la diapositive, « Analyse des données secondaires » est le premier des six blocs rangés sous l'étape 2.`,
              r`Le mot « analyse » trompe. L'étape 4 analyse les données collectées à l'étape 3. Les données secondaires, elles, s'étudient pendant le plan de recherche.`,
              r`L'étape 3 est la collecte sur le terrain. Les données secondaires existent déjà : on les analyse avant, à l'étape 2.`] } },
      ],
      formules: [
        { titre: 'Les 5 étapes du processus', quand: "1. Définition de la problématique. 2. Élaboration d'un plan de recherche. 3. Travail de terrain / Collecte des données. 4. Préparation et analyse des données. 5. Préparation et présentation du rapport.", mots: 'étapes processus ordre problématique plan terrain analyse rapport' },
        { titre: "Les six blocs de l'étape 2", quand: "Analyse des données secondaires ; processus d'échantillonnage et taille de l'échantillon ; recherche qualitative ; enquête et recherche par observation ; recherche expérimentale ; plan préliminaire d'analyse des données.", mots: 'plan de recherche étape 2 échantillonnage qualitative enquête observation expérimentale' },
        { titre: "Processus d'étude de marché", quand: "Le processus de planification, de collecte et d'analyse de données pertinentes pour la prise de décision. Conçu pour soutenir la prise de décision managériale ; approche de recherche appliquée fondée sur des méthodes scientifiques.", mots: 'définition processus planification collecte analyse recherche appliquée' },
        { titre: 'Approche scientifique', quand: "Suit des lignes directrices qui garantissent la qualité et la rigueur de la recherche. Étapes clés : description, explication, prédiction, contrôle.", mots: 'scientifique description explication prédiction contrôle rigueur qualité' },
      ],
      cartes: [
        { recto: r`Les cinq étapes du processus d'étude de marché, dans l'ordre ?`, verso: r`1. Définition de la problématique. 2. Élaboration d'un plan de recherche. 3. Travail de terrain / Collecte des données. 4. Préparation et analyse des données. 5. Préparation et présentation du rapport.` },
        { recto: r`Définis le processus d'étude de marché.`, verso: r`Le processus de planification, de collecte et d'analyse de données pertinentes pour la prise de décision.` },
        { recto: r`Les quatre étapes clés de l'approche scientifique ?`, verso: r`Description (identifier et décrire le phénomène), explication (comprendre les relations et les causes), prédiction (anticiper les résultats futurs), contrôle (influencer ou gérer le phénomène).` },
        { recto: r`Que garantit l'approche scientifique ?`, verso: r`Elle suit des lignes directrices qui garantissent la qualité et la rigueur de la recherche.` },
        { recto: r`Quels éléments contient l'étape 2 ?`, verso: r`Analyse des données secondaires, processus d'échantillonnage et taille de l'échantillon, recherche qualitative, enquête et recherche par observation, recherche expérimentale, plan préliminaire d'analyse des données.` },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'problematique', nom: 'Définir la problématique',
      etapes: [
        { titre: 'Tout part de la décision à prendre',
          texte: r`<p class="idee">Étape 1 du processus. Avant de chercher des données, il faut savoir <b>quelle décision</b> elles doivent éclairer, puis <b>quelle information</b> il faut pour ça.</p>
            <p>Le cours sépare donc deux choses : le problème du manager, et ce que l'étude doit trouver.</p>
            <div class="regle">L'objectif de recherche <b>dépend de</b> la problématique commerciale.</div>` },
        { titre: 'Deux définitions à ne pas mélanger',
          texte: r`<p><b>Problématique commerciale :</b> le problème auquel est confronté le décideur. Il correspond à la décision que le manager doit prendre.</p>
            <p><b>Objectif de recherche :</b> la définition de l'information nécessaire (et la manière de l'obtenir). Elle peut prendre la forme d'une question, c'est-à-dire une <b>question de recherche</b>.</p>
            <p class="note">Test rapide : si la phrase parle de ce que l'entreprise veut <b>faire</b>, c'est la problématique commerciale. Si elle parle de ce qu'on veut <b>savoir</b>, c'est l'objectif de recherche.</p>`,
          visuel: { type: 'schema', forme: 'colonnes', items: [
            { nom: 'Problématique commerciale', points: ['Le problème du décideur', 'La décision que le manager doit prendre', 'Côté entreprise : « que faire ? »'] },
            { nom: 'Objectif de recherche', points: ["L'information nécessaire et la manière de l'obtenir", 'Peut prendre la forme d\'une question de recherche', 'Côté étude : « que faut-il savoir ? »'] },
          ] } },
        { titre: 'Les trois exemples du cours',
          texte: r`<p>La diapositive les appelle « problème commercial » et « problème d'étude de marché ». On y retrouve le couple problématique commerciale / objectif de recherche (le rapprochement n'est pas écrit sur la diapositive, il se lit dans les exemples).</p>
            <table><tr><th>Problème commercial</th><th>Problème d'étude de marché</th></tr>
            <tr><td>Notre page Facebook n'est pas visitée par nos clients.</td><td>Comprendre la raison pour laquelle les consommateurs ne visitent pas la page.</td></tr>
            <tr><td>Nous voulons utiliser davantage de canaux de réseaux sociaux pour promouvoir nos nouveaux produits.</td><td>Identification du profil de l'utilisateur.</td></tr>
            <tr><td>Nous voulons changer le ton de nos communications sur Facebook.</td><td>Tester la préférence des consommateurs pour différents tons de communication (par exemple, l'humour).</td></tr></table>
            <p>À gauche, l'entreprise parle (« notre page », « nous voulons »). À droite, on dit ce que l'étude doit découvrir (« comprendre », « identifier », « tester »).</p>` },
        { titre: 'Les sujets du travail de groupe',
          texte: r`<p>Chaque sujet du travail de groupe de la séance 1 est donné avec sa « problématique business ». Deux exemples :</p>
            <ul><li><b>Plateformes de vêtements de seconde main.</b> Problématique business : comment les plateformes de seconde main (par exemple Vinted) peuvent-elles accroître l'engagement des utilisateurs et les transactions chez les jeunes consommateurs ? Ce que l'étude regarde : le comportement d'achat et de vente de vêtements de seconde main chez les jeunes consommateurs.</li>
            <li><b>Usage de la livraison de repas.</b> Problématique business : comment les plateformes de livraison de repas peuvent-elles augmenter la fréquence d'utilisation et la fidélité des étudiants ? Ce que l'étude regarde : quand, comment et pourquoi les étudiants utilisent les services de livraison de repas.</li></ul>
            <p>Même logique que sur la diapositive : la problématique est celle de l'entreprise, l'étude cherche l'information qui aidera à y répondre.</p>` },
        { titre: "Mieux définir l'objectif, puis l'écrire",
          texte: r`<p>Pour mieux définir un objectif de recherche, tu peux :</p>
            <ul><li>échanger avec les décideurs ;</li>
            <li>interroger des experts du secteur ;</li>
            <li>utiliser des données secondaires ;</li>
            <li>analyser la littérature existante sur le sujet et les sujets connexes.</li></ul>
            <div class="regle">Les objectifs de recherche doivent être énoncés de manière <b>explicite et claire</b> dans le <b>Research Brief</b> : un document qui présente les objectifs de recherche et les informations que vous devez recueillir dans le cadre de l'étude de marché.</div>`,
          visuel: { type: 'schema', forme: 'colonnes', titre: 'Quatre moyens, rangés en deux familles (rangement pour mémoriser)', items: [
            { nom: 'Parler à des personnes', points: ['Échanger avec les décideurs', 'Interroger des experts du secteur'] },
            { nom: 'Lire ce qui existe', points: ['Utiliser des données secondaires', 'Analyser la littérature existante sur le sujet et les sujets connexes'] },
          ] } },
        { titre: 'Les confusions classiques',
          texte: r`<div class="piege"><b>Piège 1.</b> Donner la problématique commerciale quand on demande l'objectif de recherche. « Augmenter la fidélité des étudiants » est un but d'entreprise, pas une information à trouver.</div>
            <div class="piege"><b>Piège 2.</b> Confondre le Research Brief avec le rapport. Le Research Brief s'écrit <b>au début</b> (objectifs et informations à recueillir). Le rapport se présente <b>à la fin</b>, à l'étape 5.</div>
            <div class="piege"><b>Piège 3.</b> Inverser le sens de la dépendance. C'est l'objectif de recherche qui dépend de la problématique commerciale, pas l'inverse.</div>` },
        { titre: 'À toi',
          question: { enonce: r`« Nous voulons changer le ton de nos communications sur Facebook. » Cette phrase est :`, choix: ['un problème commercial', "un problème d'étude de marché", 'un Research Brief'], bonne: 0,
            pourquoi: [r`C'est l'entreprise qui parle de la décision qu'elle doit prendre : c'est le problème commercial de l'exemple du cours.`,
              r`Le problème d'étude de marché correspondant est « Tester la préférence des consommateurs pour différents tons de communication ». Il dit ce qu'on veut savoir, pas ce qu'on veut faire.`,
              r`Le Research Brief est un document qui présente les objectifs de recherche et les informations à recueillir, pas une phrase de décision.`] } },
      ],
      formules: [
        { titre: 'Problématique commerciale', quand: "Le problème auquel est confronté le décideur. Il correspond à la décision que le manager doit prendre.", mots: 'problématique commerciale problème commercial business décideur décision' },
        { titre: 'Objectif de recherche', quand: "La définition de l'information nécessaire (et la manière de l'obtenir). Elle peut prendre la forme d'une question : la question de recherche. Il dépend de la problématique commerciale.", mots: "objectif de recherche question information problème d'étude de marché" },
        { titre: 'Research Brief', quand: "Un document qui présente les objectifs de recherche et les informations que vous devez recueillir dans le cadre de l'étude de marché. Les objectifs y sont énoncés de manière explicite et claire.", mots: 'research brief document objectifs explicite claire' },
        { titre: "Mieux définir un objectif de recherche", quand: "Échanger avec les décideurs ; interroger des experts du secteur ; utiliser des données secondaires ; analyser la littérature existante sur le sujet et les sujets connexes.", mots: 'définir objectif décideurs experts données secondaires littérature' },
      ],
      cartes: [
        { recto: r`Qu'est-ce que la problématique commerciale ?`, verso: r`Le problème auquel est confronté le décideur. Il correspond à la décision que le manager doit prendre.` },
        { recto: r`Qu'est-ce que l'objectif de recherche ?`, verso: r`La définition de l'information nécessaire (et la manière de l'obtenir). Il peut prendre la forme d'une question de recherche.` },
        { recto: r`Qu'est-ce que le Research Brief ?`, verso: r`Un document qui présente les objectifs de recherche et les informations à recueillir dans le cadre de l'étude de marché.` },
        { recto: r`Quatre moyens de mieux définir un objectif de recherche ?`, verso: r`Échanger avec les décideurs, interroger des experts du secteur, utiliser des données secondaires, analyser la littérature existante sur le sujet et les sujets connexes.` },
        { recto: r`Problème commercial : « Notre page Facebook n'est pas visitée par nos clients. » Quel problème d'étude de marché ?`, verso: r`Comprendre la raison pour laquelle les consommateurs ne visitent pas la page.` },
        { recto: r`Qui dépend de qui : objectif de recherche ou problématique commerciale ?`, verso: r`L'objectif de recherche dépend de la problématique commerciale.` },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'donnees', nom: 'Données secondaires et primaires',
      etapes: [
        { titre: 'Des données, il y en a partout',
          texte: r`<p class="idee">On entre dans l'étape 2, le plan de recherche. Première question : avec quelles données travailler ?</p>
            <div class="regle">Les données sont des <b>informations</b> qui peuvent être collectées de différentes manières et à partir de différentes sources.</div>
            <p>En cours, une courte vidéo montre comment les données collectées à Roland-Garros sont analysées et utilisées (par IBM). Trois questions accompagnaient le visionnage :</p>
            <ul><li>Quelles sont les données analysées ? Quelles en sont les sources ?</li>
            <li>Qui peut bénéficier des données collectées et analysées ?</li>
            <li>Comment appliquer ce que fait IBM à Roland-Garros au sein d'une entreprise ? Y a-t-il d'autres applications de cette technologie ?</li></ul>
            <p class="note">Le contenu de la vidéo n'est pas dans les diapositives. Retiens l'idée : mêmes données, plusieurs sources, plusieurs bénéficiaires.</p>` },
        { titre: 'Secondaires ou primaires : la question à se poser',
          texte: r`<p class="idee">Demande-toi : ces données existaient-elles déjà avant mon étude ?</p>
            <p><b>Données secondaires :</b> informations précédemment collectées à des fins différentes de celles de la recherche actuelle.</p>
            <p><b>Données primaires :</b> données collectées pour la première fois, spécifiquement destinées à traiter la problématique de recherche étudiée.</p>
            <div class="piege"><b>Piège.</b> « Secondaire » ne veut pas dire « moins important ». On commence au contraire par les données secondaires. Le mot dit seulement qu'elles ont été collectées avant, pour autre chose.</div>`,
          visuel: { type: 'schema', forme: 'colonnes', items: [
            { nom: 'Données secondaires', points: ['Précédemment collectées', 'À des fins différentes de la recherche actuelle', 'Exemple : une étude XERFI, les chiffres de vente'] },
            { nom: 'Données primaires', points: ['Collectées pour la première fois', 'Spécifiquement pour la problématique étudiée', 'Exemple : ton questionnaire, ton entretien'] },
          ] } },
        { titre: 'Avantages et inconvénients des données secondaires',
          texte: r`<p>Quatre avantages, deux inconvénients. La liste est courte : apprends-la telle quelle.</p>
            <p class="note">Les deux inconvénients viennent de la définition. Collectées <b>pour autre chose</b> : pas entièrement pertinentes. Collectées <b>avant</b> : peut-être obsolètes.</p>`,
          visuel: { type: 'schema', forme: 'colonnes', items: [
            { nom: 'Avantages', points: ['Facilement accessibles', 'Relativement peu coûteuses', 'Rapidement obtenues', 'Peuvent aider à affiner les questions de recherche et à élaborer le plan de recherche'] },
            { nom: 'Inconvénients', points: ['Pas entièrement pertinentes', 'Peuvent être obsolètes'] },
          ] } },
        { titre: "L'importance des données secondaires",
          texte: r`<p>Le cours donne trois raisons de commencer par elles :</p>
            <ul><li>les données secondaires <b>aident à affiner le problème de recherche</b> ;</li>
            <li>les données secondaires <b>influencent votre plan de recherche</b> ;</li>
            <li>l'utilisation des données secondaires <b>détermine votre approche</b> (par exemple, la théorie ancrée).</li></ul>
            <p class="note">Pour aller plus loin, hors diapositives : la théorie ancrée est une démarche où l'on construit la théorie à partir des données recueillies, au lieu de partir d'hypothèses fixées à l'avance. Le cours la cite seulement comme exemple.</p>` },
        { titre: 'Où trouver des données secondaires',
          texte: r`<p>Deux familles de sources. « Interne » veut dire : à l'intérieur de l'entreprise.</p>
            <div class="regle">L'IA peut fournir rapidement des données secondaires, mais leurs <b>sources</b> et leur <b>fiabilité</b> doivent être soigneusement évaluées !</div>
            <p class="note">Le travail de groupe de la séance 1 applique cette règle : au moins 6 sources différentes, citées au format APA, toutes les informations vérifiées avec des sources fiables, et « l'IA n'est PAS une source ». Il cite aussi IBISWorld, Deloitte, McKinsey et Eurostat comme sources possibles.</p>`,
          visuel: { type: 'schema', forme: 'colonnes', items: [
            { nom: 'Sources externes', points: ['Revues académiques (EBSCO, JSTOR, SAGE, Google Scholar…)', 'Statista', 'Études XERFI et similaires (GfK, Ipsos, ACNielsen, TNS Sofres…)', "L'INSEE et d'autres institutions publiques qui collectent des données", 'Sites web des concurrents', 'Médias (FT, The Economist, Les Échos…)', 'Associations professionnelles', 'Contenus générés par les utilisateurs (réseaux sociaux, avis…)'] },
            { nom: 'Sources internes', points: ['Données clients (données sociodémographiques, fidélité, réclamations…)', 'Chiffres de vente (organisés par zone, produit, année…)'] },
          ] } },
        { titre: 'Les données primaires : quand, et à quel prix',
          texte: r`<ul><li><b>Quand ?</b> À utiliser lorsque les données secondaires n'apportent pas de réponses à la problématique commerciale.</li>
            <li><b>À quel prix ?</b> Elles sont <b>chronophages</b> (elles prennent du temps) et <b>généralement coûteuses</b>.</li>
            <li><b>Qui les collecte ?</b> Certaines entreprises disposent de leur propre service de recherche, d'autres font appel à des <b>services syndiqués</b> proposés par des instituts d'études de marché.</li></ul>
            <p class="note">Pour aller plus loin, hors diapositives : un service syndiqué est une étude menée par un institut puis vendue à plusieurs entreprises clientes.</p>
            <div class="piege"><b>Piège.</b> Les chiffres de vente de l'entreprise sont des données <b>secondaires internes</b>, pas des données primaires. Ils viennent de l'entreprise, mais ils n'ont pas été collectés pour l'étude en cours.</div>` },
        { titre: 'À toi',
          question: { enonce: r`Pour une étude sur la fidélité, une enseigne ressort le fichier des réclamations enregistrées par son service client depuis trois ans. Ce sont :`, choix: ['des données secondaires, de source interne', 'des données primaires', 'des données secondaires, de source externe'], bonne: 0,
            pourquoi: [r`Les réclamations font partie des données clients, une source interne. Elles ont été collectées avant, pour autre chose que l'étude : elles sont secondaires.`,
              r`Des données primaires seraient collectées pour la première fois, spécifiquement pour cette étude. Ici le fichier existait déjà.`,
              r`Une source externe vient de l'extérieur de l'entreprise (INSEE, Statista, XERFI…). Le fichier des réclamations appartient à l'enseigne.`] } },
      ],
      formules: [
        { titre: 'Données', quand: "Des informations qui peuvent être collectées de différentes manières et à partir de différentes sources.", mots: 'données définition informations sources' },
        { titre: 'Données secondaires', quand: "Informations précédemment collectées à des fins différentes de celles de la recherche actuelle.", mots: 'données secondaires définition déjà collectées' },
        { titre: 'Données primaires', quand: "Données collectées pour la première fois, spécifiquement destinées à traiter la problématique de recherche étudiée. À utiliser lorsque les données secondaires n'apportent pas de réponses à la problématique commerciale. Chronophages et généralement coûteuses. Certaines entreprises disposent de leur propre service de recherche, d'autres font appel à des services syndiqués proposés par des instituts d'études de marché.", mots: 'données primaires définition première fois chronophages coûteuses services syndiqués instituts' },
        { titre: 'Avantages des données secondaires', quand: "Facilement accessibles ; relativement peu coûteuses ; rapidement obtenues ; peuvent aider à affiner les questions de recherche et à élaborer le plan de recherche.", mots: 'avantages secondaires accessibles peu coûteuses rapides' },
        { titre: 'Inconvénients des données secondaires', quand: "Pas entièrement pertinentes ; peuvent être obsolètes.", mots: 'inconvénients limites secondaires pertinentes obsolètes' },
        { titre: "L'importance des données secondaires", quand: "Elles aident à affiner le problème de recherche ; elles influencent votre plan de recherche ; leur utilisation détermine votre approche (par exemple, la théorie ancrée).", mots: 'importance secondaires affiner problème plan approche théorie ancrée' },
        { titre: 'Sources de données secondaires', quand: "Externes : revues académiques, Statista, études XERFI et similaires, INSEE et institutions publiques, sites web des concurrents, médias, associations professionnelles, contenus générés par les utilisateurs. Internes : données clients, chiffres de vente.", mots: 'sources externes internes INSEE Statista XERFI chiffres de vente données clients' },
        { titre: "L'IA et les données secondaires", quand: "L'IA peut fournir rapidement des données secondaires, mais leurs sources et leur fiabilité doivent être soigneusement évaluées.", mots: 'IA intelligence artificielle fiabilité sources' },
      ],
      cartes: [
        { recto: r`Définis les données secondaires.`, verso: r`Informations précédemment collectées à des fins différentes de celles de la recherche actuelle.` },
        { recto: r`Définis les données primaires.`, verso: r`Données collectées pour la première fois, spécifiquement destinées à traiter la problématique de recherche étudiée.` },
        { recto: r`Quatre avantages des données secondaires ?`, verso: r`Facilement accessibles, relativement peu coûteuses, rapidement obtenues, et elles peuvent aider à affiner les questions de recherche et à élaborer le plan de recherche.` },
        { recto: r`Deux inconvénients des données secondaires ?`, verso: r`Pas entièrement pertinentes. Peuvent être obsolètes.` },
        { recto: r`Deux sources internes de données secondaires ?`, verso: r`Les données clients (sociodémographiques, fidélité, réclamations…) et les chiffres de vente (par zone, produit, année…).` },
        { recto: r`Quand utiliser des données primaires ?`, verso: r`Lorsque les données secondaires n'apportent pas de réponses à la problématique commerciale. Elles sont chronophages et généralement coûteuses.` },
        { recto: r`Trois raisons qui font l'importance des données secondaires ?`, verso: r`Elles aident à affiner le problème de recherche, elles influencent votre plan de recherche, et leur utilisation détermine votre approche (par exemple, la théorie ancrée).` },
        { recto: r`Qui collecte les données primaires, d'après le cours ?`, verso: r`Certaines entreprises disposent de leur propre service de recherche, d'autres font appel à des services syndiqués proposés par des instituts d'études de marché.` },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'recherche', nom: 'Les types de recherche',
      etapes: [
        { titre: "L'arbre des données",
          texte: r`<p class="idee">Toujours à l'étape 2 : une fois qu'on sait qu'il faut des données primaires, lesquelles ? Le cours les range dans un arbre.</p>
            <p>Lis-le de haut en bas. Chaque niveau se divise en deux.</p>`,
          visuel: { type: 'schema', forme: 'pyramide', titre: "De l'étude de marché aux types de données", items: [
            { nom: 'Étude de marché', detail: 'Elle utilise des données secondaires ou des données primaires.' },
            { nom: 'Données secondaires | Données primaires', detail: 'Seules les données primaires se divisent ensuite.' },
            { nom: 'Primaires : qualitatives | quantitatives', detail: 'Les données primaires sont qualitatives ou quantitatives.' },
            { nom: 'Quantitatives : descriptives | relations de causalité', detail: 'Les données quantitatives sont des données descriptives ou des relations de causalité.' },
          ] } },
        { titre: 'Deux plans, trois types de recherche',
          texte: r`<p>Au même arbre correspond celui des plans de recherche : un plan <b>qualitatif</b>, ou un plan <b>quantitatif</b> qui se divise en recherche <b>descriptive</b> et recherche <b>causale</b>.</p>
            <ul><li><b>Plan de recherche qualitative</b> : met surtout l'accent sur l'obtention d'idées et de perspectives.</li>
            <li><b>Recherche descriptive</b> : met l'accent sur la détermination de la fréquence à laquelle un phénomène se produit, ainsi que sur l'existence d'une relation entre deux variables.</li>
            <li><b>Recherche causale</b> : met l'accent sur la détermination des relations de cause à effet.</li></ul>
            <div class="piege"><b>Piège.</b> La recherche descriptive est <b>quantitative</b>, pas qualitative. « Décrire » veut dire ici compter et mesurer.</div>` },
        { titre: 'Quoi, comment, pourquoi',
          texte: r`<p>Une diapositive à connaître case par case. Trois lignes par type : l'approche, ce qu'on sait déjà du sujet, l'objectif.</p>
            <p class="note">Descriptive et causale forment ensemble la <b>recherche quantitative</b>. Toutes deux partent d'une connaissance approfondie du sujet, donc d'une <b>hypothèse</b>.</p>
            <div class="piege"><b>Piège.</b> Dans ce cours, le « POURQUOI » est l'objectif de la recherche <b>causale</b>. La recherche qualitative vise le « QUOI ».</div>`,
          visuel: { type: 'schema', forme: 'colonnes', items: [
            { nom: 'Qualitative', points: ['Approche qualitative visant à comprendre un phénomène (nouveau)', 'Connaissance faible ou inexistante du sujet // collecte de nouvelles idées', 'Objectif : comprendre le « QUOI »'] },
            { nom: 'Descriptive', points: ['Approche quantitative visant à quantifier et décrire un phénomène', 'Connaissance approfondie du sujet → hypothèse', 'Objectif : comprendre le « COMMENT »'] },
            { nom: 'Causale', points: ['Plan expérimental visant à identifier une relation de cause à effet', 'Connaissance approfondie du sujet → hypothèse', 'Objectif : comprendre le « POURQUOI »'] },
          ] } },
        { titre: 'Trois phases qui se suivent',
          texte: r`<p>Les trois types ne sont pas concurrents : ils s'enchaînent. Clique sur chaque phase.</p>
            <p class="note">Ton projet de groupe suit le début de ce chemin : des données secondaires, puis un entretien approfondi (qualitatif), puis une enquête de 100 observations (quantitatif).</p>`,
          visuel: { type: 'schema', forme: 'etapes', titre: "L'ordre des trois types de recherche", items: [
            { nom: 'Qualitative', detail: 'Première phase, exploratoire. Elle offre des pistes qui seront approfondies par des études quantitatives.' },
            { nom: 'Descriptive', detail: '2e phase. Mesure des phénomènes.' },
            { nom: 'Causale', detail: "Phase conclusive. Test d'hypothèses dans des conditions contrôlées." },
          ] } },
        { titre: 'Les exemples Facebook du cours',
          texte: r`<p>Un même terrain (les réseaux sociaux d'une marque), trois problèmes, trois types de recherche.</p>
            <table><tr><th>Type</th><th>Problème commercial</th><th>Problème d'étude de marché</th></tr>
            <tr><td><b>Qualitative</b></td><td>Notre page Facebook n'est pas visitée par nos clients.</td><td>Comprendre la raison pour laquelle les consommateurs ne visitent pas la page.</td></tr>
            <tr><td><b>Descriptive</b></td><td>Nous voulons utiliser davantage de canaux de réseaux sociaux pour promouvoir nos nouveaux produits.</td><td>Identification du profil de l'utilisateur.</td></tr>
            <tr><td><b>Causale</b></td><td>Nous voulons changer le ton de nos communications sur Facebook.</td><td>Tester la préférence des consommateurs pour différents tons de communication (par exemple, l'humour).</td></tr></table>
            <p>Les verbes aident : <b>comprendre</b> une raison qu'on ignore (qualitative), <b>identifier</b> un profil qu'on mesure (descriptive), <b>tester</b> l'effet d'un changement (causale).</p>` },
        { titre: 'Comment choisir le bon type',
          texte: r`<p>Deux questions suffisent.</p>
            <ol><li><b>Que sait-on déjà du sujet ?</b> Peu ou rien : recherche qualitative. Beaucoup, au point de formuler une hypothèse : recherche quantitative.</li>
            <li><b>Si c'est quantitatif, que veut-on ?</b> Mesurer une fréquence ou voir s'il existe une relation entre deux variables : descriptive. Prouver qu'une chose en cause une autre, avec un plan expérimental : causale.</li></ol>
            <div class="piege"><b>Piège.</b> La recherche descriptive peut montrer qu'il <b>existe une relation</b> entre deux variables. Seule la recherche causale établit une relation <b>de cause à effet</b>.</div>` },
        { titre: 'À toi',
          question: { enonce: r`Une marque connaît bien son marché. Elle veut savoir quelle part de ses clients achète en ligne au moins une fois par mois. Quel type de recherche ?`, choix: ['Une recherche descriptive', 'Une recherche qualitative', 'Une recherche causale'], bonne: 0,
            pourquoi: [r`Elle veut quantifier : la recherche descriptive détermine la fréquence à laquelle un phénomène se produit.`,
              r`La recherche qualitative sert quand la connaissance du sujet est faible ou inexistante, pour collecter de nouvelles idées. Ici on veut un chiffre.`,
              r`La recherche causale cherche une relation de cause à effet avec un plan expérimental. Ici on ne teste l'effet de rien, on mesure une fréquence.`] } },
      ],
      formules: [
        { titre: 'Recherche qualitative', quand: "Met surtout l'accent sur l'obtention d'idées et de perspectives. Approche visant à comprendre un phénomène (nouveau) ; connaissance faible ou inexistante du sujet ; objectif : comprendre le « QUOI ». Première phase, exploratoire.", mots: 'qualitative quoi exploratoire idées perspectives' },
        { titre: 'Recherche descriptive', quand: "Met l'accent sur la détermination de la fréquence à laquelle un phénomène se produit, ainsi que sur l'existence d'une relation entre deux variables. Approche quantitative visant à quantifier et décrire un phénomène ; connaissance approfondie → hypothèse ; objectif : comprendre le « COMMENT ». 2e phase, mesure des phénomènes.", mots: 'descriptive comment fréquence relation deux variables quantitative' },
        { titre: 'Recherche causale', quand: "Met l'accent sur la détermination des relations de cause à effet. Plan expérimental ; connaissance approfondie → hypothèse ; objectif : comprendre le « POURQUOI ». Phase conclusive : test d'hypothèses dans des conditions contrôlées.", mots: 'causale pourquoi cause à effet plan expérimental conclusive' },
        { titre: "L'arbre des données", quand: "Étude de marché : données secondaires ou données primaires. Données primaires : qualitatives ou quantitatives. Données quantitatives : données descriptives ou relations de causalité.", mots: 'arbre types de données qualitatives quantitatives descriptives causalité' },
        { titre: 'Recherche quantitative', quand: "Elle regroupe la recherche descriptive et la recherche causale.", mots: 'quantitative descriptive causale' },
      ],
      cartes: [
        { recto: r`Quoi, comment, pourquoi : quel type de recherche pour chacun ?`, verso: r`QUOI : qualitative. COMMENT : descriptive. POURQUOI : causale.` },
        { recto: r`Sur quoi la recherche descriptive met-elle l'accent ?`, verso: r`Sur la détermination de la fréquence à laquelle un phénomène se produit, ainsi que sur l'existence d'une relation entre deux variables.` },
        { recto: r`Dans quel ordre s'enchaînent les trois types de recherche ?`, verso: r`Qualitative (première phase, exploratoire), descriptive (2e phase, mesure des phénomènes), causale (phase conclusive, test d'hypothèses dans des conditions contrôlées).` },
        { recto: r`Quels types de recherche forment la recherche quantitative ?`, verso: r`La recherche descriptive et la recherche causale.` },
        { recto: r`Quand choisir une recherche qualitative ?`, verso: r`Quand la connaissance du sujet est faible ou inexistante : on cherche à comprendre un phénomène (nouveau) et à collecter de nouvelles idées.` },
        { recto: r`Quel type de recherche utilise un plan expérimental ?`, verso: r`La recherche causale, pour identifier une relation de cause à effet.` },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'echantillon', nom: "L'échantillonnage",
      etapes: [
        { titre: 'On ne peut pas interroger tout le monde',
          texte: r`<p class="idee">Pour connaître l'avis de tous les clients d'une entreprise, on n'interroge pas tous les clients. On en interroge une partie : un échantillon.</p>
            <p>L'échantillonnage fait partie de l'étape 2 du processus (« Processus d'échantillonnage et taille de l'échantillon »).</p>
            <div class="regle">Une étude de recherche est généralement menée sur un <b>échantillon</b>, plutôt que sur l'ensemble de la <b>population d'intérêt</b> (par exemple, tous les clients d'une entreprise ou tous les habitants d'un pays).</div>` },
        { titre: 'Population, échantillon, recensement',
          texte: r`<p>Trois mots à ne pas confondre.</p>
            <p class="note">Dans certains cas, l'étude porte sur l'ensemble de la population. On parle alors de <b>recensement</b>.</p>`,
          visuel: { type: 'schema', forme: 'colonnes', items: [
            { nom: "Population d'intérêt", points: ["L'ensemble des individus que l'étude veut connaître", "Exemples du cours : tous les clients d'une entreprise, tous les habitants d'un pays"] },
            { nom: 'Échantillon', points: ["Un groupe relativement restreint d'individus", 'Une partie seulement de la population', "C'est le cas général"] },
            { nom: 'Recensement', points: ["L'étude porte sur l'ensemble de la population", "Pas d'échantillon", "C'est le cas particulier"] },
          ] } },
        { titre: "L'idée derrière l'échantillonnage",
          texte: r`<div class="regle">Les données collectées auprès d'un groupe relativement restreint d'individus peuvent être <b>généralisées</b> à l'ensemble de la population.</div>
            <p><b>Pourquoi est-ce possible ?</b> Parce que les individus partageant des <b>caractéristiques clés</b> (par exemple, le niveau d'éducation, le lieu de résidence, l'âge ou le revenu) sont susceptibles d'adopter des attitudes, opinions et comportements similaires.</p>
            <p>Conclusion du cours : un échantillon <b>correctement sélectionné</b> peut fournir des informations précieuses sur l'ensemble de la population.</p>
            <div class="piege"><b>Piège.</b> Tout repose sur « correctement sélectionné ». La question suivante est donc : comment choisit-on les individus ?</div>` },
        { titre: 'Deux familles de techniques',
          texte: r`<p>On choisit les individus soit par le hasard, soit sans le hasard.</p>
            <p class="note">« Aléatoire » veut dire « par tirage au sort ». Aucun calcul de probabilité n'est demandé : il faut seulement savoir classer une technique dans la bonne famille.</p>`,
          visuel: { type: 'schema', forme: 'colonnes', titre: "Technique d'échantillonnage", items: [
            { nom: 'Probabiliste', points: ["Chaque individu de la population a une probabilité égale d'être sélectionné", 'Chaque individu est sélectionné indépendamment des autres', "L'échantillon est constitué selon une procédure aléatoire"] },
            { nom: 'Non probabiliste', points: ['La sélection ne repose pas sur une procédure de sélection aléatoire', 'Les membres sont choisis en fonction de leur accessibilité', '… ou du jugement personnel du chercheur'] },
          ] } },
        { titre: 'Les confusions classiques',
          texte: r`<div class="piege"><b>Piège 1.</b> Recensement et échantillon sont des contraires. Recensement : toute la population. Échantillon : une partie.</div>
            <div class="piege"><b>Piège 2.</b> « Probabiliste » ne veut pas dire « probablement bon ». Le mot dit seulement que le hasard choisit, avec une probabilité égale pour chaque individu.</div>
            <div class="piege"><b>Piège 3.</b> Un échantillon choisi par le chercheur « parce qu'il connaît bien le terrain » reste non probabiliste : c'est son jugement personnel qui sélectionne, pas une procédure aléatoire.</div>` },
        { titre: 'À toi',
          question: { enonce: r`Laquelle de ces études est un recensement ?`, choix: [r`Une entreprise de 35 salariés interroge chacun de ses 35 salariés sur le télétravail`, r`Une enseigne interroge tous les clients présents dans ses magasins un samedi`, r`Un institut tire au sort 1 000 Français pour connaître l'avis de tous les Français`], bonne: 0,
            pourquoi: [r`La population d'intérêt (les 35 salariés) est interrogée en entier : c'est la définition du recensement.`,
              r`Piège du mot « tous » : la population d'intérêt, ce sont tous les clients de l'enseigne, pas ceux venus ce samedi. C'est une partie de la population, donc un échantillon (ici de convenance).`,
              r`Tirer 1 000 personnes, c'est constituer un échantillon probabiliste. Le recensement interroge l'ensemble de la population.`] } },
      ],
      formules: [
        { titre: 'Échantillon', quand: "Une étude de recherche est généralement menée sur un échantillon, plutôt que sur l'ensemble de la population d'intérêt (par exemple, tous les clients d'une entreprise ou tous les habitants d'un pays).", mots: "échantillon population d'intérêt" },
        { titre: 'Recensement', quand: "L'étude porte sur l'ensemble de la population.", mots: 'recensement ensemble population' },
        { titre: "L'idée sous-jacente de l'échantillonnage", quand: "Les données collectées auprès d'un groupe relativement restreint d'individus peuvent être généralisées à l'ensemble de la population, car les individus partageant des caractéristiques clés (niveau d'éducation, lieu de résidence, âge, revenu) sont susceptibles d'adopter des attitudes, opinions et comportements similaires.", mots: 'généraliser généralisation caractéristiques clés' },
        { titre: 'Échantillonnage probabiliste', quand: "Chaque individu de la population a une probabilité égale d'être sélectionné. Chaque individu est sélectionné indépendamment des autres et l'échantillon est constitué selon une procédure aléatoire.", mots: 'probabiliste aléatoire probabilité égale' },
        { titre: 'Échantillonnage non probabiliste', quand: "La sélection ne repose pas sur une procédure de sélection aléatoire. Les membres de l'échantillon sont choisis en fonction de leur accessibilité ou du jugement personnel du chercheur.", mots: 'non probabiliste accessibilité jugement chercheur' },
      ],
      cartes: [
        { recto: r`Qu'est-ce qu'un recensement ?`, verso: r`Une étude qui porte sur l'ensemble de la population, et non sur un échantillon.` },
        { recto: r`Quelle est l'idée sous-jacente de l'échantillonnage ?`, verso: r`Les données collectées auprès d'un groupe relativement restreint d'individus peuvent être généralisées à l'ensemble de la population.` },
        { recto: r`Pourquoi peut-on généraliser à partir d'un échantillon ?`, verso: r`Parce que les individus partageant des caractéristiques clés (niveau d'éducation, lieu de résidence, âge, revenu) sont susceptibles d'adopter des attitudes, opinions et comportements similaires.` },
        { recto: r`Définis l'échantillonnage probabiliste.`, verso: r`Chaque individu de la population a une probabilité égale d'être sélectionné, indépendamment des autres, selon une procédure aléatoire.` },
        { recto: r`Définis l'échantillonnage non probabiliste.`, verso: r`La sélection ne repose pas sur une procédure aléatoire : les membres sont choisis en fonction de leur accessibilité ou du jugement personnel du chercheur.` },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'techniques', nom: "Quatre techniques d'échantillonnage",
      etapes: [
        { titre: 'Quatre techniques, deux par famille',
          texte: r`<p class="idee">Le cours montre quatre façons de constituer un échantillon. Deux sont probabilistes, deux ne le sont pas.</p>
            <p>Clique sur chaque case. Entraîne-toi à partir d'une situation : il faut savoir nommer la technique et sa famille.</p>`,
          visuel: { type: 'schema', forme: 'matrice', axes: ['Deux techniques par famille', 'Probabiliste en haut, non probabiliste en bas'], items: [
            { nom: 'Aléatoire simple', detail: 'Probabiliste. Les individus sont tirés au sort dans la population, comme les boules du loto.' },
            { nom: 'Échantillon stratifié', detail: 'Probabiliste. La population est découpée en strates, et on sélectionne des éléments dans chaque strate.' },
            { nom: 'Échantillon de convenance', detail: "Non probabiliste. Les individus sont sélectionnés parce qu'ils sont facilement accessibles pour le chercheur ou parce qu'ils se trouvent au bon endroit au bon moment." },
            { nom: 'Échantillon boule de neige', detail: 'Non probabiliste. Des sujets supplémentaires sont recrutés par recommandation en chaîne.' },
          ] } },
        { titre: "Probabiliste : l'aléatoire simple",
          texte: r`<p class="idee">On tire les individus au sort, directement dans toute la population.</p>
            <p>La diapositive ne donne pas de définition écrite, seulement deux images :</p>
            <ul><li>une population de 15 individus numérotés, dont 4 se retrouvent dans l'échantillon (« Sample Group ») : les numéros 2, 3, 10 et 14 ;</li>
            <li>une machine de tirage du loto, pleine de boules numérotées.</li></ul>
            <p>L'image du loto résume la définition du probabiliste : chaque boule a la même chance de sortir, et le tirage d'une boule ne dépend pas des autres.</p>` },
        { titre: "Probabiliste : l'échantillon stratifié",
          texte: r`<p class="idee">On range d'abord la population en groupes, les <b>strates</b>, puis on sélectionne des éléments dans chaque strate.</p>
            <p>L'exemple de la diapositive (un schéma, sans définition écrite) : une population de <b>19 éléments</b> de trois couleurs. On les range en trois strates, une par couleur. On prend ensuite des éléments dans chacune pour former un échantillon de <b>6 éléments</b>.</p>
            <p>Résultat : les trois strates sont toutes présentes dans l'échantillon.</p>
            <p class="note">Précision hors diapositives : une strate regroupe des individus qui se ressemblent sur une caractéristique. Sur le schéma, c'est la couleur. Dans une vraie étude, ce serait par exemple l'âge ou le revenu.</p>`,
          visuel: { type: 'schema', forme: 'etapes', titre: "L'exemple du cours : 19 éléments, 6 dans l'échantillon", items: [
            { nom: 'La population', detail: '19 éléments de trois couleurs, mélangés.' },
            { nom: 'Les strates', detail: 'On range les éléments en trois strates : strate 1, strate 2, strate 3.' },
            { nom: "L'échantillon", detail: 'On sélectionne des éléments dans chaque strate : 6 éléments au total, avec les trois strates présentes.' },
          ] } },
        { titre: "Non probabiliste : l'échantillon de convenance",
          texte: r`<div class="regle"><b>Échantillon de convenance :</b> les individus sont sélectionnés parce qu'ils sont <b>facilement accessibles</b> pour le chercheur ou parce qu'ils se trouvent <b>au bon endroit au bon moment</b>.</div>
            <p>Les quatre exemples du cours :</p>
            <ul><li>échantillons d'étudiants ;</li>
            <li>entretiens en centre commercial ;</li>
            <li>enquêtes par courrier ;</li>
            <li>sondages Facebook.</li></ul>
            <p class="note">L'image de la diapositive (« Convenience Sampling ») montre un bloc entier de la population (les deux dernières rangées) pris tel quel, sans tirage au sort.</p>` },
        { titre: "Non probabiliste : l'échantillon boule de neige",
          texte: r`<div class="regle"><b>Échantillon boule de neige :</b> cette méthode consiste à demander aux sources de données primaires de désigner d'autres sources de données primaires potentielles à utiliser dans la recherche. En d'autres termes, des sujets supplémentaires sont recrutés par <b>recommandation en chaîne</b>.</div>
            <p>En clair : chaque personne interrogée te donne le nom d'autres personnes à interroger. L'échantillon grossit comme une boule de neige qui roule.</p>
            <p class="note">« Sources de données primaires » désigne ici les personnes interrogées : ce sont elles qui fournissent les données primaires.</p>` },
        { titre: 'Reconnaître la technique dans une situation',
          texte: r`<ul><li>Un <b>tirage au sort</b> dans toute la population : aléatoire simple.</li>
            <li>Des <b>groupes</b> formés d'abord, puis une sélection dans chaque groupe : stratifié.</li>
            <li>Les personnes <b>sous la main</b> (camarades, passants, abonnés) : convenance.</li>
            <li>Des répondants qui <b>en désignent d'autres</b> : boule de neige.</li></ul>
            <div class="piege"><b>Piège.</b> Un sondage Facebook ou un échantillon d'étudiants ne devient pas probabiliste parce qu'il compte beaucoup de réponses. C'est la manière de sélectionner qui classe la technique, pas la taille.</div>
            <p class="note">Pour aller plus loin, hors diapositives : dans ton projet de groupe, diffuser le questionnaire à tes proches et leur demander de le transmettre mélange convenance et boule de neige. Comme la sélection n'est pas aléatoire, on reste prudent avant de généraliser les résultats.</p>` },
        { titre: 'À toi',
          question: { enonce: r`Une chercheuse étudie les collectionneurs de vinyles rares. Elle interroge trois collectionneurs qu'elle connaît déjà, puis chacun lui présente d'autres collectionneurs, et ainsi de suite. Son échantillon est :`, choix: [r`un échantillon boule de neige, donc non probabiliste`, r`un échantillon de convenance, car elle part de personnes qu'elle connaît`, r`un échantillon stratifié, car les collectionneurs forment une strate`], bonne: 0,
            pourquoi: [r`Le recrutement par recommandation en chaîne définit la boule de neige. Aucun tirage au sort : non probabiliste.`,
              r`Tentant : les trois premiers sont bien choisis par commodité. Mais ce qui construit l'échantillon, ce sont les recommandations en chaîne : c'est la boule de neige.`,
              r`Le stratifié découpe la population en strates puis sélectionne dans chacune. Ici, il n'y a ni découpage ni sélection dans des groupes.`] } },
      ],
      formules: [
        { titre: 'Aléatoire simple (probabiliste)', quand: "Les individus sont tirés au sort dans la population (image du cours : le tirage du loto ; 4 individus tirés parmi 15).", mots: 'aléatoire simple tirage au sort loto probabiliste' },
        { titre: 'Échantillon stratifié (probabiliste)', quand: "La population est rangée en strates, puis on sélectionne des éléments dans chaque strate (exemple du cours : population de 19 éléments, 3 strates, échantillon de 6 éléments).", mots: 'stratifié strates probabiliste' },
        { titre: 'Échantillon de convenance (non probabiliste)', quand: "Les individus sont sélectionnés parce qu'ils sont facilement accessibles pour le chercheur ou parce qu'ils se trouvent au bon endroit au bon moment. Exemples : échantillons d'étudiants, entretiens en centre commercial, enquêtes par courrier, sondages Facebook.", mots: 'convenance accessibles étudiants centre commercial courrier Facebook non probabiliste' },
        { titre: 'Échantillon boule de neige (non probabiliste)', quand: "Demander aux sources de données primaires de désigner d'autres sources de données primaires potentielles. Des sujets supplémentaires sont recrutés par recommandation en chaîne.", mots: 'boule de neige recommandation en chaîne non probabiliste' },
      ],
      cartes: [
        { recto: r`Quelles sont les deux techniques probabilistes du cours ?`, verso: r`L'aléatoire simple et l'échantillon stratifié.` },
        { recto: r`Quelles sont les deux techniques non probabilistes du cours ?`, verso: r`L'échantillon de convenance et l'échantillon boule de neige.` },
        { recto: r`Définis l'échantillon de convenance.`, verso: r`Les individus sont sélectionnés parce qu'ils sont facilement accessibles pour le chercheur ou parce qu'ils se trouvent au bon endroit au bon moment.` },
        { recto: r`Quatre exemples d'échantillon de convenance ?`, verso: r`Échantillons d'étudiants, entretiens en centre commercial, enquêtes par courrier, sondages Facebook.` },
        { recto: r`Définis l'échantillon boule de neige.`, verso: r`On demande aux sources de données primaires de désigner d'autres sources potentielles : des sujets supplémentaires sont recrutés par recommandation en chaîne.` },
        { recto: r`Comment fonctionne l'échantillon stratifié ?`, verso: r`On range la population en strates, puis on sélectionne des éléments dans chaque strate (exemple du cours : 19 éléments, 3 strates, 6 éléments dans l'échantillon).` },
      ],
    },
  ],
  questions: [
    /* ---------------- definition ---------------- */
    { id: 'd1', notion: 'definition', enonce: r`Une start-up enregistre chaque jour des milliers de données de navigation sur son site. Personne ne les exploite et aucune décision n'en dépend. D'après la définition du cours, que manque-t-il pour parler d'étude de marché ?`, choix: [r`L'analyse de ces informations, au service d'une décision commerciale`, r`Un échantillon, car garder toutes les visites revient à un recensement`, r`Un Research Brief rédigé par un institut d'études extérieur`], bonne: 0,
      pourquoi: [r`Définition : un processus systématique de collecte ET d'analyse d'informations pour soutenir la prise de décision commerciale. Ici, il n'y a que la collecte.`, r`Le recensement est un cas prévu par le cours : étudier toute la population n'empêche pas de faire une étude de marché.`, r`Le Research Brief est utile, mais il ne figure pas dans la définition, et rien n'oblige à passer par un institut extérieur.`] },
    { id: 'd2', notion: 'definition', enonce: r`Le cours dit de mener une étude chaque fois qu'un manager a besoin d'informations avant de prendre une décision. Lequel de ces cas en sort ?`, choix: [r`Un directeur a déjà annoncé sa décision et veut une étude pour la justifier`, r`Une marque veut mesurer, six mois après, l'effet de sa campagne sur ses ventes`, r`Une enseigne se demande s'il existe une demande pour un rayon vrac`], bonne: 0,
      pourquoi: [r`La décision est prise : l'étude ne conseillerait plus rien, elle servirait à confirmer une opinion. Ce n'est aucun des trois cas du cours.`, r`Tentant parce que c'est « après », mais évaluer les actions de l'entreprise et suivre la performance du marché sont deux cas cités par le cours.`, r`C'est le premier cas du cours : identifier et définir les opportunités commerciales.`] },
    { id: 'd3', notion: 'definition', enonce: r`Lequel de ces éléments est un risque à ne pas mener d'étude de marché, d'après le cours ?`, choix: ['Des difficultés à attirer des financements', 'Des données pas entièrement pertinentes', 'Des données chronophages et coûteuses à collecter'], bonne: 0,
      pourquoi: [r`C'est le cinquième risque de la liste du cours.`, r`C'est un inconvénient des données secondaires, pas un risque lié à l'absence d'étude.`, r`C'est une caractéristique des données primaires, pas un risque lié à l'absence d'étude.`] },
    { id: 'd4', notion: 'definition', enonce: r`Un fondateur cherche des investisseurs. Son pitch repose sur « tout mon entourage adore l'idée », sans aucune donnée sur le marché. Les investisseurs refusent. Quels risques du cours se combinent ici ?`, choix: [r`Stratégie fondée sur des opinions non fondées et difficultés à attirer des financements`, r`Connaissance limitée des concurrents et opportunités négligées`, r`Mauvaise compréhension des consommateurs et données secondaires obsolètes`], bonne: 0,
      pourquoi: [r`L'avis de l'entourage n'est pas une donnée : opinion non fondée. Et le refus des investisseurs illustre la difficulté à attirer des financements.`, r`Ce sont deux risques du cours, mais rien dans le cas ne parle de concurrents ou d'une opportunité ratée.`, r`L'obsolescence est un inconvénient des données secondaires, pas un risque lié à l'absence d'étude. Ici, il n'y a aucune donnée.`] },
    { id: 'd5', notion: 'definition', enonce: r`Une marque de jus découvre, grâce à une étude, qu'aucun concurrent ne propose de format adapté aux cantines scolaires. Lequel des usages de l'étude de marché cités par le cours cela illustre-t-il ?`, choix: [r`Identifier et définir des opportunités marketing`, r`Suivre la performance marketing`, r`Développer et évaluer des actions stratégiques`], bonne: 0,
      pourquoi: [r`Un besoin non couvert par la concurrence est une opportunité : l'étude la repère et la précise.`, r`Suivre la performance, c'est mesurer les résultats des actions déjà menées. Ici, aucune action n'a encore été lancée.`, r`Cela viendra ensuite, si la marque conçoit puis teste un format cantine. Pour l'instant, elle a seulement repéré l'opportunité.`] },
    { id: 'd6', notion: 'definition', enonce: r`La présentation du cours retient trois apports de l'étude de marché. Une enseigne s'appuie sur ses études des années passées pour estimer le chiffre d'affaires qu'elle fera à Noël prochain. Quel apport ?`, choix: [r`La prévision`, r`La compréhension de l'environnement`, r`La prise de décision`], bonne: 0,
      pourquoi: [r`Estimer un résultat futur, c'est établir une prévision.`, r`Comprendre l'environnement, c'est savoir ce qui se passe et pourquoi. Ici, on chiffre ce qui va se passer.`, r`La prévision aidera sans doute à décider (stocks, personnel), mais l'action décrite est l'estimation elle-même.`] },
    { id: 'd7', notion: 'definition', enonce: r`Un consultant conclut son rapport par : « L'étude a décidé : l'entreprise fermera ses deux magasins de centre-ville. » Quelle idée du cours cette phrase contredit-elle ?`, choix: [r`Conseiller la direction ≠ prise de décision commerciale`, r`L'objectif de recherche dépend de la problématique commerciale`, r`Le rapport se présente à l'étape 5, après l'analyse des données`], bonne: 0,
      pourquoi: [r`L'étude apporte l'information et conseille. Fermer des magasins est une décision du manager, pas de l'étude.`, r`Rien dans la phrase ne remet en cause ce lien : le problème posé (garder ou fermer) a bien orienté l'étude.`, r`La phrase est bien dans un rapport de fin d'étude, à l'étape 5. Ce n'est pas l'étape qui pose problème, c'est le mot « décidé ».`] },
    { id: 'd8', notion: 'definition', enonce: r`Une PME lance une gamme de boissons sans étude de marché. Un mois avant elle, un concurrent sort un produit presque identique, ce qu'elle ignorait. Quel risque du cours s'est réalisé ?`, choix: [r`Une connaissance limitée du marché et des concurrents`, r`Négliger des opportunités`, r`Une mauvaise compréhension des besoins des consommateurs`], bonne: 0,
      pourquoi: [r`Elle ne savait pas ce que préparait son concurrent : c'est une connaissance limitée du marché et des concurrents.`, r`Négliger une opportunité, c'est passer à côté d'un marché. Ici, elle s'est lancée, mais sans connaître la concurrence.`, r`Rien n'indique qu'elle s'est trompée sur les besoins : le concurrent a visé le même besoin qu'elle.`] },
    { id: 'do1', notion: 'definition', ouverte: true, enonce: r`Définissez l'étude de marché et indiquez ce qu'elle permet aux organisations.`,
      modele: r`L'étude de marché est un processus systématique de collecte et d'analyse d'informations pour soutenir la prise de décision commerciale. Elle permet aux organisations d'identifier et de définir les opportunités et problématiques marketing, de développer et d'évaluer des actions stratégiques, de suivre la performance marketing et d'améliorer la compréhension des marchés et du comportement des consommateurs.`,
      attendu: [r`Un <b>processus systématique</b> de <b>collecte et d'analyse</b> d'informations.`, r`Le but : <b>soutenir la prise de décision commerciale</b>.`, r`Au moins deux usages : opportunités et problématiques marketing, actions stratégiques, performance marketing, compréhension des marchés et des consommateurs.`] },
    { id: 'do2', notion: 'definition', ouverte: true, enonce: r`Le fondateur d'une jeune entreprise veut lancer son produit sans étude de marché « pour gagner du temps ». Quels risques prend-il ?`,
      modele: r`Sans étude de marché, il aura une connaissance limitée du marché et des concurrents et risque de négliger des opportunités. Sa stratégie commerciale sera basée sur des opinions non fondées, et il comprendra mal les besoins, envies, désirs et attitudes des consommateurs. Il aura aussi des difficultés à attirer des financements.`,
      attendu: [r`Connaissance limitée du <b>marché et des concurrents</b> ; opportunités négligées.`, r`Stratégie basée sur des <b>opinions non fondées</b> de la direction.`, r`Mauvaise compréhension des <b>besoins, envies, désirs et attitudes</b> des consommateurs.`, r`Difficultés à <b>attirer des financements</b>.`] },
    { id: 'do3', notion: 'definition', ouverte: true, enonce: r`Quand faut-il mener une étude de marché, et quel est son rôle par rapport à la décision ?`,
      modele: r`On mène une étude de marché chaque fois qu'un manager a besoin d'informations avant de prendre une décision : pour identifier et définir les opportunités et problématiques commerciales, pour générer, affiner et évaluer les actions de l'entreprise, ou pour suivre la performance du marché. Son rôle est de conseiller la direction. Elle ne se confond pas avec la prise de décision commerciale, qui reste celle du manager.`,
      attendu: [r`Le déclencheur : un manager a <b>besoin d'informations avant de prendre une décision</b>.`, r`Les cas : opportunités et problématiques commerciales, actions de l'entreprise, performance du marché.`, r`<b>Conseiller la direction</b> n'est pas prendre la décision commerciale.`] },

    /* ---------------- processus ---------------- */
    { id: 'p1', notion: 'processus', enonce: r`Une marque demande à un institut de « lancer tout de suite un questionnaire » sur sa nouvelle boisson. L'institut refuse de commencer ainsi. Par où aurait-il fallu commencer ?`, choix: [r`Par la définition de la problématique : savoir quelle décision l'étude doit éclairer`, r`Par l'élaboration du plan de recherche, qui ouvre le processus d'étude de marché`, r`Par l'analyse des données secondaires, qui constitue l'étape 1 du processus`], bonne: 0,
      pourquoi: [r`Étape 1 : la définition de la problématique. Sans décision à éclairer, on ne sait pas quoi demander.`, r`Le plan de recherche manque aussi, mais c'est l'étape 2 : il dépend de la problématique.`, r`Piège : l'analyse des données secondaires est le premier bloc de l'étape 2, pas l'étape 1.`] },
    { id: 'p2', notion: 'processus', enonce: r`Quelle étape vient juste après l'élaboration d'un plan de recherche ?`, choix: ['Le travail de terrain / la collecte des données', 'La préparation et l\'analyse des données', 'La préparation et la présentation du rapport'], bonne: 0,
      pourquoi: [r`Étape 3 : une fois le plan écrit, on va collecter les données.`, r`C'est l'étape 4. On ne peut analyser que des données déjà collectées.`, r`C'est l'étape 5, la dernière.`] },
    { id: 'p3', notion: 'processus', enonce: r`Un groupe vient de finir ses tableaux croisés et de dégager ses résultats clés. Il lui reste à les mettre en forme pour le décideur. Où en est-il ?`, choix: [r`Il termine l'étape 4 et passe à l'étape 5, préparation et présentation du rapport`, r`Il termine l'étape 3 et passe à l'étape 4, préparation et analyse des données`, r`Il termine l'étape 2, puisque son plan préliminaire d'analyse est appliqué`], bonne: 0,
      pourquoi: [r`Les tableaux et les résultats relèvent de l'analyse (étape 4). La mise en forme pour le décideur est l'étape 5.`, r`L'étape 3 est la collecte. Faire des tableaux croisés, c'est déjà analyser : l'étape 4 est derrière lui.`, r`Le plan préliminaire d'analyse se prévoit à l'étape 2, avant le terrain. L'appliquer aux données collectées, c'est l'étape 4.`] },
    { id: 'p4', notion: 'processus', enonce: r`Le « processus d'échantillonnage et taille de l'échantillon » appartient à :`, choix: ["l'étape 2, l'élaboration d'un plan de recherche", "l'étape 3, le travail de terrain", "l'étape 1, la définition de la problématique"], bonne: 0,
      pourquoi: [r`C'est un des six blocs de l'étape 2 : on décide qui interroger avant d'aller sur le terrain.`, r`À l'étape 3 on interroge l'échantillon, mais il a été défini avant, dans le plan.`, r`L'étape 1 fixe la problématique et l'objectif de recherche, pas l'échantillon.`] },
    { id: 'p5', notion: 'processus', enonce: r`Une application de livraison constate que les commandes chutent le dimanche soir. En interrogeant ses utilisateurs, elle découvre que c'est parce que les frais sont plus élevés ce soir-là. Cette découverte relève de :`, choix: [r`l'explication`, r`la description`, r`la prédiction`], bonne: 0,
      pourquoi: [r`Trouver pourquoi les commandes chutent, c'est comprendre les relations et les causes : l'explication.`, r`La description, c'est le constat de départ (les commandes chutent le dimanche soir). La découverte de la raison va plus loin.`, r`Prédire, c'est anticiper les résultats futurs. Ici, on comprend une cause, on ne projette rien.`] },
    { id: 'p6', notion: 'processus', enonce: r`Un glacier sait que ses ventes baissent les jours de pluie et a compris pourquoi. Il estime maintenant combien il vendra la semaine prochaine d'après la météo annoncée. Quelle étape de l'approche scientifique ?`, choix: [r`La prédiction`, r`L'explication`, r`Le contrôle`], bonne: 0,
      pourquoi: [r`Anticiper les résultats futurs à partir de la relation comprise : c'est la prédiction.`, r`L'explication est déjà faite (il a compris pourquoi). L'estimation de la semaine prochaine est l'étape suivante.`, r`Le contrôle consiste à influencer le phénomène, par exemple en lançant une offre les jours de pluie. Ici, il se contente d'anticiper.`] },
    { id: 'p7', notion: 'processus', enonce: r`Dans quel ordre le cours présente-t-il les étapes clés de l'approche scientifique ?`, choix: ['Description, explication, prédiction, contrôle', 'Explication, description, contrôle, prédiction', 'Description, prédiction, explication, contrôle'], bonne: 0,
      pourquoi: [r`On décrit le phénomène, on l'explique, on prédit, puis on contrôle.`, r`On ne peut pas expliquer un phénomène avant de l'avoir décrit, et le contrôle vient en dernier.`, r`L'explication vient avant la prédiction : on anticipe mieux ce dont on comprend les causes.`] },
    { id: 'p8', notion: 'processus', enonce: r`Lequel de ces éléments n'appartient PAS à l'étape 2, l'élaboration d'un plan de recherche ?`, choix: [r`La préparation de la base de données à partir des réponses collectées`, r`Le plan préliminaire d'analyse des données qui seront collectées`, r`L'analyse des données secondaires déjà disponibles sur le sujet`], bonne: 0,
      pourquoi: [r`Préparer la base à partir des réponses suppose que la collecte est faite : c'est l'étape 4.`, r`Piège du mot « analyse » : le plan préliminaire d'analyse est le dernier des six blocs de l'étape 2.`, r`Piège du mot « analyse » : l'analyse des données secondaires est le premier des six blocs de l'étape 2.`] },
    { id: 'p9', notion: 'processus', enonce: r`Un groupe d'étudiants diffuse son questionnaire et récupère 100 réponses. À quelle étape du processus est-il ?`, choix: ['Étape 3 : travail de terrain / collecte des données', "Étape 2 : élaboration d'un plan de recherche", 'Étape 4 : préparation et analyse des données'], bonne: 0,
      pourquoi: [r`Récupérer les réponses, c'est collecter les données sur le terrain.`, r`À l'étape 2, on prépare : type de recherche, échantillon, plan d'analyse. Le questionnaire n'est pas encore diffusé.`, r`L'étape 4 commence une fois les réponses récupérées : on prépare la base puis on analyse.`] },
    { id: 'p10', notion: 'processus', enonce: r`Pourquoi le cours dit-il que le processus d'étude de marché suit une approche scientifique ?`, choix: [r`Il suit des lignes directrices qui garantissent la qualité et la rigueur de la recherche`, r`Il vise à produire des théories générales, indépendamment de toute décision`, r`Il repose sur des expériences menées dans des conditions contrôlées`], bonne: 0,
      pourquoi: [r`C'est la formulation du cours : un processus structuré, qui garantit qualité et rigueur.`, r`C'est l'inverse : c'est une recherche appliquée, conçue pour soutenir la prise de décision managériale.`, r`C'est la recherche causale, un seul des types de recherche. L'approche scientifique concerne tout le processus.`] },
    { id: 'po1', notion: 'processus', ouverte: true, enonce: r`Citez, dans l'ordre, les cinq étapes du processus d'étude de marché.`,
      modele: r`Le processus commence par la définition de la problématique (étape 1), puis l'élaboration d'un plan de recherche (étape 2). Viennent ensuite le travail de terrain, c'est-à-dire la collecte des données (étape 3), puis la préparation et l'analyse des données (étape 4). Il se termine par la préparation et la présentation du rapport (étape 5).`,
      attendu: [r`1. <b>Définition de la problématique</b>.`, r`2. <b>Élaboration d'un plan de recherche</b>.`, r`3. <b>Travail de terrain / collecte des données</b>.`, r`4. <b>Préparation et analyse des données</b>.`, r`5. <b>Préparation et présentation du rapport</b>.`] },
    { id: 'po2', notion: 'processus', ouverte: true, enonce: r`Expliquez pourquoi on dit que le processus d'étude de marché suit une approche scientifique.`,
      modele: r`Le processus d'étude de marché est une approche de recherche appliquée fondée sur des méthodes scientifiques : il implique l'étude systématique d'un phénomène conformément aux principes scientifiques. L'approche scientifique suit des lignes directrices qui garantissent la qualité et la rigueur de la recherche. Elle comprend quatre étapes clés : la description (identifier et décrire le phénomène), l'explication (comprendre les relations et les causes), la prédiction (anticiper les résultats futurs) et le contrôle (influencer ou gérer le phénomène).`,
      attendu: [r`Une <b>recherche appliquée</b> fondée sur des <b>méthodes scientifiques</b> : étude systématique d'un phénomène.`, r`Des lignes directrices qui garantissent la <b>qualité et la rigueur</b>.`, r`Les quatre étapes clés : <b>description, explication, prédiction, contrôle</b>.`] },

    /* ---------------- problematique ---------------- */
    { id: 'pb1', notion: 'problematique', enonce: r`La fréquentation du restaurant universitaire baisse le soir. Laquelle de ces phrases est la problématique commerciale ?`, choix: [r`Faut-il modifier l'offre du soir pour faire revenir les étudiants ?`, r`Identifier les raisons pour lesquelles les étudiants ne viennent plus le soir`, r`Mesurer la part d'étudiants qui dînent hors du campus en semaine`], bonne: 0,
      pourquoi: [r`C'est la décision que le manager doit prendre : la problématique commerciale.`, r`C'est ce que l'étude doit découvrir : un objectif de recherche (qualitatif).`, r`C'est aussi une information à trouver : un objectif de recherche (descriptif), pas la décision.`] },
    { id: 'pb2', notion: 'problematique', enonce: r`Une banque se demande si elle doit fermer ses agences le samedi. Lequel de ces énoncés est un objectif de recherche adapté ?`, choix: [r`Savoir quels clients viennent en agence le samedi et pour quelles opérations`, r`Connaître la satisfaction globale des clients à l'égard de la banque`, r`Fermer les agences le samedi si leur fréquentation est trop faible`], bonne: 0,
      pourquoi: [r`C'est une information à obtenir, et elle découle directement de la décision à prendre.`, r`C'est bien une information, mais elle ne dépend pas de la problématique (le samedi). Or l'objectif de recherche dépend de la problématique commerciale.`, r`C'est une décision, donc du côté de la problématique commerciale, pas une information à recueillir.`] },
    { id: 'pb3', notion: 'problematique', enonce: r`À quel moment, et dans quel but, un groupe rédige-t-il son Research Brief ?`, choix: [r`Au début, pour énoncer clairement les objectifs de recherche et les informations à recueillir`, r`À la fin, pour présenter au décideur les résultats obtenus et les recommandations`, r`Pendant le terrain, pour consigner les réponses obtenues auprès des répondants`], bonne: 0,
      pourquoi: [r`Le Research Brief présente les objectifs de recherche et les informations à recueillir : il cadre l'étude dès le départ.`, r`C'est le rapport, à l'étape 5. Confondre les deux est un piège classique.`, r`Les réponses des répondants alimentent la base de données, pas le Research Brief.`] },
    { id: 'pb4', notion: 'problematique', enonce: r`« Notre page Facebook n'est pas visitée par nos clients. » Dans l'exemple du cours, cette phrase est :`, choix: ['le problème commercial', "le problème d'étude de marché", 'la question de recherche'], bonne: 0,
      pourquoi: [r`C'est le problème de l'entreprise, celui auquel le décideur est confronté.`, r`Le problème d'étude de marché associé est « Comprendre la raison pour laquelle les consommateurs ne visitent pas la page ».`, r`La question de recherche est la forme que peut prendre l'objectif de recherche. Ici, l'entreprise constate un problème, elle ne dit pas ce qu'il faut chercher.`] },
    { id: 'pb5', notion: 'problematique', enonce: r`Une marque de jeux vidéo écrit : « Nous voulons savoir pourquoi les joueuses abandonnent notre jeu après une semaine. » Cette phrase est :`, choix: [r`un objectif de recherche : elle dit ce qu'il faut savoir`, r`une problématique commerciale : c'est l'entreprise qui parle`, r`un Research Brief : elle énonce un objectif explicite et clair`], bonne: 0,
      pourquoi: [r`Le critère est le contenu : « savoir pourquoi » désigne une information à obtenir, donc un objectif de recherche.`, r`Piège : le « nous » ne suffit pas. La problématique commerciale porte sur ce que l'entreprise veut faire (une décision), pas sur ce qu'elle veut savoir.`, r`Le Research Brief est un document qui rassemble les objectifs et les informations à recueillir. Une phrase seule n'en est pas un.`] },
    { id: 'pb6', notion: 'problematique', enonce: r`Quel lien le cours établit-il entre l'objectif de recherche et la problématique commerciale ?`, choix: ["L'objectif de recherche dépend de la problématique commerciale", "La problématique commerciale dépend de l'objectif de recherche", "Ils se définissent indépendamment l'un de l'autre"], bonne: 0,
      pourquoi: [r`On part de la décision à prendre, puis on en déduit l'information nécessaire.`, r`Sens inversé : la décision à prendre vient en premier, l'information à chercher en découle.`, r`La diapositive dit le contraire : l'un dépend de l'autre.`] },
    { id: 'pb7', notion: 'problematique', enonce: r`Une équipe hésite sur son objectif de recherche. Laquelle de ces démarches le cours NE cite PAS pour mieux le définir ?`, choix: [r`Diffuser un premier questionnaire pour voir quelles questions émergent`, r`Échanger avec les décideurs qui commandent l'étude`, r`Utiliser des données secondaires déjà disponibles`], bonne: 0,
      pourquoi: [r`Le cours cite quatre moyens : échanger avec les décideurs, interroger des experts, utiliser des données secondaires, analyser la littérature. Un questionnaire suppose au contraire un objectif déjà défini.`, r`C'est le premier moyen cité par le cours.`, r`C'est un moyen cité, et l'une des raisons de commencer par les données secondaires : elles aident à affiner le problème de recherche.`] },
    { id: 'pb8', notion: 'problematique', enonce: r`Problématique business : « Comment les plateformes de livraison de repas peuvent-elles augmenter la fréquence d'utilisation et la fidélité des étudiants ? » Lequel de ces énoncés est un objectif de recherche ?`, choix: ['Savoir quand, comment et pourquoi les étudiants utilisent les services de livraison de repas', r`Baisser les frais de livraison pour inciter les étudiants à commander plus souvent`, r`Augmenter la fidélité des étudiants et leur fréquence d'utilisation des plateformes`], bonne: 0,
      pourquoi: [r`Il définit l'information nécessaire. C'est d'ailleurs le sujet d'étude donné dans le travail de groupe.`, r`C'est une action possible de l'entreprise, donc une décision, pas une information à obtenir.`, r`C'est le but commercial lui-même, déjà contenu dans la problématique.`] },
    { id: 'pb9', notion: 'problematique', enonce: r`Quel enchaînement est conforme au cours ?`, choix: [r`La problématique commerciale oriente l'objectif de recherche, qui est écrit dans le Research Brief`, r`L'objectif de recherche oriente la problématique commerciale, qui est écrite dans le Research Brief`, r`La problématique commerciale est écrite dans le rapport, qui fixe ensuite l'objectif de recherche`], bonne: 0,
      pourquoi: [r`L'objectif de recherche dépend de la problématique commerciale, et il est énoncé de manière explicite et claire dans le Research Brief.`, r`Le sens de la dépendance est inversé : c'est l'objectif de recherche qui dépend de la problématique.`, r`Le rapport arrive à la fin (étape 5). L'objectif de recherche se fixe au début.`] },
    { id: 'pbo1', notion: 'problematique', ouverte: true, enonce: r`Quelle différence y a-t-il entre la problématique commerciale et l'objectif de recherche ? Illustrez avec un exemple.`,
      modele: r`La problématique commerciale est le problème auquel est confronté le décideur : elle correspond à la décision que le manager doit prendre. L'objectif de recherche est la définition de l'information nécessaire et de la manière de l'obtenir ; il peut prendre la forme d'une question de recherche, et il dépend de la problématique commerciale. Exemple du cours : le problème commercial « Notre page Facebook n'est pas visitée par nos clients » conduit à l'objectif « Comprendre la raison pour laquelle les consommateurs ne visitent pas la page ».`,
      attendu: [r`Problématique commerciale : le problème du décideur, la <b>décision</b> à prendre.`, r`Objectif de recherche : l'<b>information nécessaire</b> et la manière de l'obtenir (question de recherche).`, r`L'objectif <b>dépend de</b> la problématique.`, r`Un exemple où les deux sont bien distingués.`] },
    { id: 'pbo2', notion: 'problematique', ouverte: true, enonce: r`Qu'est-ce qu'un Research Brief, et comment peut-on mieux définir les objectifs de recherche qu'il contient ?`,
      modele: r`Le Research Brief est un document qui présente les objectifs de recherche et les informations à recueillir dans le cadre de l'étude de marché. Les objectifs doivent y être énoncés de manière explicite et claire. Pour mieux les définir, on peut échanger avec les décideurs, interroger des experts du secteur, utiliser des données secondaires et analyser la littérature existante sur le sujet et les sujets connexes.`,
      attendu: [r`Un <b>document</b> qui présente les objectifs de recherche et les informations à recueillir.`, r`Des objectifs énoncés de manière <b>explicite et claire</b>.`, r`Les moyens : décideurs, experts du secteur, données secondaires, littérature existante.`] },

    /* ---------------- donnees ---------------- */
    { id: 'dn1', notion: 'donnees', enonce: r`Une enseigne prépare une étude sur son rayon vrac. Laquelle de ces sources fournit des données primaires ?`, choix: [r`Un questionnaire sur le vrac administré à 200 clients pour cette étude`, r`Les réclamations reçues par le service client au sujet du vrac`, r`Les avis Google laissés par les clients sur le rayon vrac`], bonne: 0,
      pourquoi: [r`Collectées pour la première fois, spécifiquement pour cette problématique : données primaires.`, r`Elles parlent bien du vrac, mais elles ont été collectées avant, pour autre chose : données secondaires internes.`, r`Les clients les ont écrits spontanément, pas pour l'étude : contenus générés par les utilisateurs, donc données secondaires externes.`] },
    { id: 'dn2', notion: 'donnees', enonce: r`Un groupe trouve sur Statista une étude de 2017 sur l'usage des trottinettes à Paris. Quels inconvénients doit-il garder en tête ?`, choix: [r`Elles peuvent être obsolètes et pas entièrement pertinentes pour sa question`, r`Elles sont chronophages et généralement coûteuses à obtenir`, r`Elles servent à affiner la question, jamais à y répondre`], bonne: 0,
      pourquoi: [r`Ce sont les deux inconvénients des données secondaires : collectées avant (obsolètes) et pour autre chose (pas entièrement pertinentes).`, r`Ce sont les caractéristiques des données primaires. Les secondaires sont au contraire rapides et peu coûteuses.`, r`Le cours dit qu'elles peuvent aider à affiner les questions de recherche, pas qu'elles ne peuvent jamais y répondre. On passe aux primaires seulement si elles ne répondent pas.`] },
    { id: 'dn3', notion: 'donnees', enonce: r`Une entreprise consulte une étude XERFI sur son secteur. Elle utilise :`, choix: ['des données secondaires, de source externe', 'des données secondaires, de source interne', 'des données primaires'], bonne: 0,
      pourquoi: [r`L'étude existe déjà (secondaire) et vient de l'extérieur de l'entreprise (externe).`, r`Une source interne vient de l'entreprise elle-même : données clients, chiffres de vente.`, r`Des données primaires seraient collectées par l'entreprise, pour la première fois, pour sa propre problématique.`] },
    { id: 'dn4', notion: 'donnees', enonce: r`Les chiffres de vente de l'entreprise, organisés par zone, produit et année, sont :`, choix: ['une source interne de données secondaires', 'des données primaires', 'une source externe de données secondaires'], bonne: 0,
      pourquoi: [r`Ils viennent de l'entreprise (interne) et ont été enregistrés avant l'étude, pour autre chose (secondaires).`, r`Piège classique : « interne » ne veut pas dire « primaire ». Ces chiffres n'ont pas été collectés pour l'étude en cours.`, r`Une source externe vient de l'extérieur : INSEE, Statista, médias, concurrents.`] },
    { id: 'dn5', notion: 'donnees', enonce: r`Un groupe crée un questionnaire et recueille 100 réponses. Un an plus tard, un autre groupe réutilise ces réponses pour un autre sujet. Pour chaque groupe, ces données sont :`, choix: [r`primaires pour le premier, secondaires pour le second`, r`primaires pour les deux, puisqu'elles viennent d'un questionnaire`, r`secondaires pour les deux, puisqu'elles existent avant l'analyse`], bonne: 0,
      pourquoi: [r`Tout dépend de l'étude qui les utilise : collectées spécifiquement pour le premier, déjà existantes et collectées pour autre chose pour le second.`, r`Ce n'est pas la méthode (le questionnaire) qui classe la donnée, mais le fait qu'elle ait été collectée ou non pour l'étude en cours.`, r`Pour le premier groupe, elles ont été collectées pour la première fois et pour sa problématique : primaires.`] },
    { id: 'dn6', notion: 'donnees', enonce: r`Lequel de ces éléments est un inconvénient des données secondaires ?`, choix: ['Elles peuvent être obsolètes', 'Elles sont chronophages', 'Elles sont généralement coûteuses'], bonne: 0,
      pourquoi: [r`Collectées avant l'étude, elles peuvent être dépassées. L'autre inconvénient : pas entièrement pertinentes.`, r`« Chronophages » décrit les données primaires. Les données secondaires sont rapidement obtenues.`, r`Ce sont les données primaires qui coûtent cher. Les données secondaires sont relativement peu coûteuses.`] },
    { id: 'dn7', notion: 'donnees', enonce: r`Un groupe a deux semaines et presque aucun budget pour un premier état des lieux du marché. Pourquoi commencer par les données secondaires ?`, choix: [r`Elles sont rapidement obtenues, peu coûteuses et aident à affiner les questions`, r`Elles sont collectées pour sa problématique, donc entièrement pertinentes`, r`Elles sont plus fiables que les données primaires, puisque déjà publiées`], bonne: 0,
      pourquoi: [r`Trois des quatre avantages du cours : rapidement obtenues, relativement peu coûteuses, aident à affiner les questions de recherche.`, r`C'est la définition des données primaires. Les secondaires ne sont justement pas entièrement pertinentes.`, r`Le cours ne dit pas cela. Il demande même d'évaluer soigneusement leurs sources et leur fiabilité.`] },
    { id: 'dn8', notion: 'donnees', enonce: r`Un groupe étudie pourquoi les étudiants de son école abandonnent la salle de sport du campus. Il ne trouve que des chiffres nationaux sur la pratique sportive. Que recommande le cours ?`, choix: [r`Collecter des données primaires, car les secondaires ne répondent pas à la problématique`, r`S'en tenir aux chiffres nationaux, car les données primaires sont chronophages et coûteuses`, r`Demander à une IA d'estimer les chiffres propres à l'école à partir des chiffres nationaux`], bonne: 0,
      pourquoi: [r`Règle du cours : les données primaires s'utilisent lorsque les données secondaires n'apportent pas de réponses à la problématique.`, r`Le coût des données primaires est réel, mais il ne justifie pas de répondre avec des données qui ne portent pas sur la question.`, r`Une estimation produite par une IA n'est pas une source : sources et fiabilité doivent être évaluées, et cela ne remplace pas une collecte.`] },
    { id: 'dn9', notion: 'donnees', enonce: r`Pour son dossier, un étudiant obtient d'une IA le chiffre « 38 % des étudiants achètent des vêtements d'occasion ». Que doit-il faire ?`, choix: [r`Retrouver ce chiffre dans une source fiable et citer cette source`, r`Le citer en indiquant l'IA comme source, au format APA`, r`Le traiter comme une donnée primaire, produite pour sa question`], bonne: 0,
      pourquoi: [r`Le cours demande d'évaluer soigneusement sources et fiabilité, et le travail de groupe précise : « l'IA n'est PAS une source ».`, r`Le format APA ne change rien : l'IA n'est pas une source recevable dans le travail de groupe.`, r`Une donnée primaire est collectée auprès des répondants pour l'étude. Un chiffre fourni par une IA ne l'est pas.`] },
    { id: 'dn10', notion: 'donnees', enonce: r`Les avis laissés par des utilisateurs sur les réseaux sociaux, que l'entreprise consulte pour son étude, sont rangés par le cours dans :`, choix: ['les sources externes de données secondaires', 'les sources internes de données secondaires', 'les données primaires'], bonne: 0,
      pourquoi: [r`Les contenus générés par les utilisateurs (réseaux sociaux, avis…) figurent dans la liste des sources externes.`, r`Les sources internes du cours sont les données clients (sociodémographiques, fidélité, réclamations…) et les chiffres de vente de l'entreprise.`, r`Ces avis existent déjà et n'ont pas été collectés pour l'étude.`] },
    { id: 'dn11', notion: 'donnees', enonce: r`Quel couple de caractéristiques est conforme au cours ?`, choix: [r`Primaires : coûteuses mais ciblées ; secondaires : peu coûteuses mais pas entièrement pertinentes`, r`Primaires : rapides mais pas entièrement pertinentes ; secondaires : coûteuses mais ciblées`, r`Primaires : toujours qualitatives ; secondaires : toujours quantitatives et chiffrées`], bonne: 0,
      pourquoi: [r`Primaires : chronophages, généralement coûteuses, collectées spécifiquement pour la problématique. Secondaires : peu coûteuses, rapides, mais pas entièrement pertinentes.`, r`Les caractéristiques sont inversées.`, r`Dans l'arbre du cours, les données primaires peuvent être qualitatives ou quantitatives. Une étude XERFI (secondaire) peut contenir les deux.`] },
    { id: 'dn12', notion: 'donnees', enonce: r`Un groupe prévoit de toute façon une enquête. Pourquoi le cours lui conseille-t-il quand même de commencer par les données secondaires ?`, choix: [r`Elles aident à affiner le problème de recherche et influencent le plan de recherche`, r`Elles permettent le plus souvent de se passer de l'enquête prévue`, r`Elles sont plus récentes que les données qui seront collectées sur le terrain`], bonne: 0,
      pourquoi: [r`Ce sont deux des trois raisons de la diapositive « L'importance des données secondaires ».`, r`Le cours ne dit pas cela : on passe aux primaires quand les secondaires ne répondent pas, ce qui arrive souvent.`, r`C'est l'inverse : les données secondaires peuvent être obsolètes.`] },
    { id: 'dn13', notion: 'donnees', enonce: r`Le cours écrit que l'utilisation des données secondaires « détermine votre approche ». Quel exemple d'approche donne-t-il ?`, choix: ['La théorie ancrée', 'Le recensement', "L'échantillon boule de neige"], bonne: 0,
      pourquoi: [r`« L'utilisation des données secondaires détermine votre approche (par exemple, la théorie ancrée). »`, r`Le recensement est une étude qui porte sur l'ensemble de la population. Il n'est pas cité sur cette diapositive.`, r`La boule de neige est une technique d'échantillonnage non probabiliste. Elle n'est pas citée sur cette diapositive.`] },
    { id: 'dn14', notion: 'donnees', enonce: r`D'après la diapositive sur les données primaires, certaines entreprises disposent de leur propre service de recherche. Les autres font appel :`, choix: ["à des services syndiqués proposés par des instituts d'études de marché", "à l'INSEE et aux autres institutions publiques", 'aux associations professionnelles'], bonne: 0,
      pourquoi: [r`C'est la phrase du cours : d'autres font appel à des services syndiqués proposés par des instituts d'études de marché.`, r`L'INSEE est une source externe de données secondaires, pas un prestataire qui collecte des données primaires pour l'entreprise.`, r`Les associations professionnelles sont une source externe de données secondaires.`] },
    { id: 'dno1', notion: 'donnees', ouverte: true, enonce: r`Quelle différence y a-t-il entre données secondaires et données primaires ? Donnez les avantages et les inconvénients des données secondaires.`,
      modele: r`Les données secondaires sont des informations précédemment collectées à des fins différentes de celles de la recherche actuelle. Les données primaires sont collectées pour la première fois, spécifiquement pour traiter la problématique de recherche étudiée. Les données secondaires sont facilement accessibles, relativement peu coûteuses, rapidement obtenues, et elles aident à affiner les questions de recherche et à élaborer le plan de recherche. En revanche, elles ne sont pas entièrement pertinentes et peuvent être obsolètes.`,
      attendu: [r`Secondaires : <b>précédemment collectées</b>, à des <b>fins différentes</b>.`, r`Primaires : collectées <b>pour la première fois</b>, <b>spécifiquement</b> pour la problématique.`, r`Avantages : accessibles, peu coûteuses, rapides, aident à affiner les questions et le plan.`, r`Inconvénients : pas entièrement <b>pertinentes</b>, peuvent être <b>obsolètes</b>.`] },
    { id: 'dno2', notion: 'donnees', ouverte: true, enonce: r`Votre groupe étudie les motivations et les freins à l'adoption de régimes végétaux chez les étudiants. Par quel type de données commencez-vous, où les cherchez-vous, et quand passerez-vous à l'autre type ?`,
      modele: r`Nous commençons par les données secondaires, car elles sont facilement accessibles, peu coûteuses et rapidement obtenues, et elles aident à affiner le problème de recherche et le plan de recherche. Nous les cherchons dans des sources externes : revues académiques, Statista, études de type XERFI ou Ipsos, INSEE, médias, sites web des marques. Nous passerons aux données primaires (entretien, questionnaire) lorsque les données secondaires n'apporteront pas de réponses à notre problématique, en sachant qu'elles sont chronophages et généralement coûteuses.`,
      attendu: [r`Commencer par les <b>données secondaires</b>, avec une raison (accessibles, peu coûteuses, rapides, affinent le problème).`, r`Des <b>sources</b> nommées : revues académiques, Statista, XERFI, INSEE, médias…`, r`Passer aux <b>données primaires</b> quand les secondaires <b>ne répondent pas</b> à la problématique.`, r`Les données primaires sont <b>chronophages et coûteuses</b>.`] },
    { id: 'dno3', notion: 'donnees', ouverte: true, enonce: r`Un camarade propose de demander toutes les données secondaires du projet à une IA. Que lui répondez-vous, d'après le cours ?`,
      modele: r`L'IA peut fournir rapidement des données secondaires, mais leurs sources et leur fiabilité doivent être soigneusement évaluées. Il faut donc retrouver et vérifier chaque information dans une source fiable (revue académique, INSEE, Statista, presse) et citer cette source. Comme toute donnée secondaire, ces informations peuvent aussi ne pas être entièrement pertinentes ou être obsolètes.`,
      attendu: [r`L'IA peut fournir <b>rapidement</b> des données secondaires.`, r`Leurs <b>sources</b> et leur <b>fiabilité</b> doivent être soigneusement évaluées.`, r`Vérifier dans des sources fiables et les citer.`] },

    /* ---------------- recherche ---------------- */
    { id: 'r1', notion: 'recherche', enonce: r`Le plan de recherche qualitative met surtout l'accent sur :`, choix: ["l'obtention d'idées et de perspectives", 'la fréquence à laquelle un phénomène se produit', 'la détermination des relations de cause à effet'], bonne: 0,
      pourquoi: [r`C'est la formulation du cours pour le qualitatif.`, r`La fréquence est l'affaire de la recherche descriptive.`, r`La cause à effet est l'affaire de la recherche causale.`] },
    { id: 'r2', notion: 'recherche', enonce: r`La recherche descriptive met l'accent sur :`, choix: [r`la fréquence d'un phénomène et l'existence d'une relation entre deux variables`, r`l'obtention d'idées et de perspectives sur un phénomène encore nouveau`, r`la détermination des relations de cause à effet entre deux variables`], bonne: 0,
      pourquoi: [r`Deux choses : combien de fois, et y a-t-il un lien entre deux variables.`, r`C'est le plan de recherche qualitative.`, r`C'est la recherche causale. La descriptive constate une relation, elle ne prouve pas une cause.`] },
    { id: 'r3', notion: 'recherche', enonce: r`Quel type de recherche a pour objectif de comprendre le « POURQUOI » ?`, choix: ['La recherche causale', 'La recherche qualitative', 'La recherche descriptive'], bonne: 0,
      pourquoi: [r`Causale : identifier une relation de cause à effet, donc le « POURQUOI ».`, r`Piège : dans ce cours, la recherche qualitative vise le « QUOI ».`, r`La recherche descriptive vise le « COMMENT ».`] },
    { id: 'r4', notion: 'recherche', enonce: r`Quel type de recherche a pour objectif de comprendre le « QUOI » ?`, choix: ['La recherche qualitative', 'La recherche descriptive', 'La recherche causale'], bonne: 0,
      pourquoi: [r`Qualitative : comprendre un phénomène (nouveau), donc d'abord de quoi il s'agit.`, r`La recherche descriptive vise le « COMMENT ».`, r`La recherche causale vise le « POURQUOI ».`] },
    { id: 'r5', notion: 'recherche', enonce: r`La recherche descriptive est :`, choix: ['une recherche quantitative', 'une recherche qualitative', 'une analyse de données secondaires'], bonne: 0,
      pourquoi: [r`Approche quantitative visant à quantifier et décrire un phénomène. Avec la causale, elle forme la recherche quantitative.`, r`Piège : « décrire » fait penser à des mots, mais ici on décrit avec des chiffres.`, r`Dans l'arbre du cours, les données descriptives sont une branche des données primaires quantitatives.`] },
    { id: 'r6', notion: 'recherche', enonce: r`Une marque de luxe envisage de vendre des sacs reconditionnés. Elle ignore totalement ce que ses clientes pensent de l'idée et quels mots elles emploient pour en parler. Par quel type de recherche commencer ?`, choix: [r`Qualitative, pour comprendre le phénomène et collecter de nouvelles idées`, r`Descriptive, pour mesurer la part de clientes favorables au reconditionné`, r`Causale, pour tester l'effet du reconditionné sur l'image de la marque`], bonne: 0,
      pourquoi: [r`Connaissance faible ou inexistante du sujet : c'est le cas de la première phase, exploratoire.`, r`Mesurer suppose une connaissance approfondie du sujet et une hypothèse. Ici, elle ne sait même pas comment les clientes en parlent.`, r`Tester un effet suppose aussi une hypothèse précise et un plan expérimental : c'est la phase conclusive, pas la première.`] },
    { id: 'r7', notion: 'recherche', enonce: r`Dans quel ordre les trois types de recherche se succèdent-ils ?`, choix: ['Qualitative, puis descriptive, puis causale', 'Descriptive, puis qualitative, puis causale', 'Causale, puis descriptive, puis qualitative'], bonne: 0,
      pourquoi: [r`Première phase exploratoire, 2e phase de mesure, phase conclusive.`, r`La qualitative vient en premier : elle offre les pistes que les études quantitatives approfondissent.`, r`La causale est la phase conclusive, donc la dernière.`] },
    { id: 'r8', notion: 'recherche', enonce: r`« Tester la préférence des consommateurs pour différents tons de communication (par exemple, l'humour). » Le cours classe ce problème dans la recherche :`, choix: ['causale', 'descriptive', 'qualitative'], bonne: 0,
      pourquoi: [r`On teste l'effet d'un changement (le ton) sur la préférence : relation de cause à effet.`, r`L'exemple descriptif du cours est « Identification du profil de l'utilisateur ».`, r`L'exemple qualitatif du cours est « Comprendre la raison pour laquelle les consommateurs ne visitent pas la page ».`] },
    { id: 'r9', notion: 'recherche', enonce: r`« Identification du profil de l'utilisateur » des réseaux sociaux. Le cours classe ce problème dans la recherche :`, choix: ['descriptive', 'causale', 'qualitative'], bonne: 0,
      pourquoi: [r`On quantifie et on décrit qui sont les utilisateurs.`, r`Aucun effet n'est testé : on ne cherche pas de cause.`, r`On ne cherche pas de nouvelles idées sur un sujet inconnu : on mesure un profil.`] },
    { id: 'r10', notion: 'recherche', enonce: r`Quel type de recherche repose sur un plan expérimental ?`, choix: ['La recherche causale', 'La recherche descriptive', 'La recherche qualitative'], bonne: 0,
      pourquoi: [r`« Plan expérimental visant à identifier une relation de cause à effet ».`, r`La descriptive quantifie et décrit, sans expérience.`, r`La qualitative explore pour comprendre un phénomène nouveau.`] },
    { id: 'r11', notion: 'recherche', enonce: r`« Test d'hypothèses dans des conditions contrôlées » décrit :`, choix: ['la recherche causale, phase conclusive', 'la recherche descriptive, 2e phase', 'la recherche qualitative, première phase'], bonne: 0,
      pourquoi: [r`C'est la description de la phase conclusive.`, r`La 2e phase est la « mesure des phénomènes ».`, r`La première phase est exploratoire : elle offre des pistes.`] },
    { id: 'r12', notion: 'recherche', enonce: r`Dans l'arbre du cours, les données qualitatives et quantitatives sont les deux branches :`, choix: ['des données primaires', 'des données secondaires', 'des données descriptives'], bonne: 0,
      pourquoi: [r`Étude de marché, puis données primaires, puis qualitatives ou quantitatives.`, r`Dans l'arbre, la branche des données secondaires ne se divise pas.`, r`C'est l'inverse : les données descriptives sont une branche des données quantitatives.`] },
    { id: 'r13', notion: 'recherche', enonce: r`Un questionnaire auprès de 400 clients montre que ceux qui utilisent l'application d'une enseigne achètent plus souvent. Le directeur en conclut que l'application fait acheter plus. Que lui répondre ?`, choix: [r`Le questionnaire montre une relation ; prouver une cause demanderait un plan expérimental`, r`C'est juste : avec 400 répondants, la relation constatée devient une cause`, r`C'est juste, à condition que l'échantillon ait été tiré au sort`], bonne: 0,
      pourquoi: [r`La descriptive établit l'existence d'une relation entre deux variables. Seule la causale, avec un plan expérimental et des conditions contrôlées, établit une cause à effet.`, r`La taille de l'échantillon ne change pas le type de recherche.`, r`Tentant : un tirage au sort permet de mieux généraliser la relation, mais il n'en fait pas une relation de cause à effet.`] },
    { id: 'durR1', notion: 'recherche', enonce: r`Une enseigne vend un même produit à 4,99 € dans 10 magasins et à 5,49 € dans 10 magasins comparables, tout le reste étant identique, puis compare les ventes. Quel type de recherche ?`, choix: [r`Causale`, r`Descriptive`, r`Qualitative`], bonne: 0,
      pourquoi: [r`On fait varier une seule chose (le prix) en contrôlant le reste pour voir son effet sur les ventes : plan expérimental, relation de cause à effet.`, r`Tentant parce qu'on compare des chiffres de vente. Mais la descriptive observe sans rien modifier ; ici, l'enseigne manipule le prix.`, r`Rien n'est exploratoire : l'enseigne teste une hypothèse précise sur l'effet du prix.`] },
    { id: 'ro1', notion: 'recherche', ouverte: true, enonce: r`Présentez les trois types de recherche en précisant pour chacun l'approche, le niveau de connaissance du sujet et l'objectif.`,
      modele: r`La recherche qualitative est une approche visant à comprendre un phénomène nouveau : la connaissance du sujet est faible ou inexistante, on collecte de nouvelles idées, et l'objectif est de comprendre le « quoi ». La recherche descriptive est une approche quantitative visant à quantifier et décrire un phénomène : la connaissance du sujet est approfondie, on part d'une hypothèse, et l'objectif est de comprendre le « comment ». La recherche causale repose sur un plan expérimental visant à identifier une relation de cause à effet : elle part aussi d'une hypothèse, et son objectif est de comprendre le « pourquoi ». Descriptive et causale forment la recherche quantitative.`,
      attendu: [r`<b>Qualitative</b> : comprendre un phénomène (nouveau), connaissance faible ou inexistante, le « QUOI ».`, r`<b>Descriptive</b> : quantifier et décrire, connaissance approfondie → hypothèse, le « COMMENT ».`, r`<b>Causale</b> : plan expérimental, relation de cause à effet, le « POURQUOI ».`, r`Descriptive et causale sont <b>quantitatives</b>.`] },
    { id: 'ro2', notion: 'recherche', ouverte: true, enonce: r`Une enseigne veut savoir si diffuser de la musique dans ses magasins augmente le temps que les clients y passent. Quel type de recherche recommandez-vous, et pourquoi ?`,
      modele: r`Je recommande une recherche causale. L'enseigne part d'une hypothèse (la musique augmente le temps passé) et veut identifier une relation de cause à effet. Il faut donc un plan expérimental qui teste cette hypothèse dans des conditions contrôlées, par exemple en comparant des périodes avec et sans musique. Une recherche descriptive montrerait au mieux l'existence d'une relation entre deux variables, sans établir la cause.`,
      attendu: [r`Recherche <b>causale</b>.`, r`Raison : on cherche une <b>relation de cause à effet</b>, à partir d'une <b>hypothèse</b>.`, r`Moyen : un <b>plan expérimental</b>, test dans des <b>conditions contrôlées</b>.`, r`La descriptive ne suffit pas : elle constate une relation, pas une cause.`] },
    { id: 'ro3', notion: 'recherche', ouverte: true, enonce: r`Dans quel ordre les recherches qualitative, descriptive et causale s'enchaînent-elles, et quel est le rôle de chaque phase ?`,
      modele: r`La recherche qualitative est la première phase, exploratoire : elle offre des pistes qui seront approfondies par des études quantitatives. La recherche descriptive est la deuxième phase : elle mesure les phénomènes. La recherche causale est la phase conclusive : elle teste des hypothèses dans des conditions contrôlées.`,
      attendu: [r`Qualitative : <b>première phase, exploratoire</b>, donne des pistes.`, r`Descriptive : <b>2e phase</b>, mesure des phénomènes.`, r`Causale : <b>phase conclusive</b>, test d'hypothèses dans des conditions contrôlées.`] },

    /* ---------------- echantillon ---------------- */
    { id: 'e1', notion: 'echantillon', enonce: r`Qu'est-ce qui permet, d'après le cours, de généraliser à toute la population les réponses d'un échantillon ?`, choix: [r`Un échantillon correctement sélectionné, dont les membres partagent des caractéristiques clés avec la population`, r`Un échantillon très grand, qui finit par contenir la majorité de la population d'intérêt`, r`Un échantillon facile à joindre, ce qui garantit des réponses nombreuses et rapides`], bonne: 0,
      pourquoi: [r`Les individus partageant des caractéristiques clés adoptent des comportements similaires : un échantillon correctement sélectionné peut renseigner sur l'ensemble de la population.`, r`La taille n'est pas le critère du cours : c'est la manière de sélectionner. Et un échantillon reste une partie restreinte de la population.`, r`L'accessibilité définit l'échantillon de convenance, qui est non probabiliste : elle ne garantit pas qu'on puisse généraliser.`] },
    { id: 'e2', notion: 'echantillon', enonce: r`Une école de 120 étudiants fait remplir son questionnaire par ses 120 étudiants. Une autre école tire au sort 120 étudiants parmi ses 3 000. Qui fait un recensement ?`, choix: [r`La première seulement : toute sa population d'intérêt est interrogée`, r`La seconde seulement : elle utilise une procédure aléatoire`, r`Les deux, puisqu'elles interrogent le même nombre d'étudiants`], bonne: 0,
      pourquoi: [r`Recensement : l'étude porte sur l'ensemble de la population.`, r`Le tirage au sort caractérise un échantillon probabiliste. Interroger 120 étudiants sur 3 000, c'est un échantillon.`, r`Ce n'est pas le nombre qui compte, mais la part de la population interrogée : toute la population pour la première, une partie pour la seconde.`] },
    { id: 'e3', notion: 'echantillon', enonce: r`Une enquête diffusée sur Instagram récolte 5 000 réponses de jeunes. Un étudiant affirme : « Avec autant de réponses, on peut généraliser à tous les jeunes Français. » Qu'en penser ?`, choix: [r`Non : c'est la manière de sélectionner qui compte, et ici l'échantillon est de convenance`, r`Oui : au-delà de quelques milliers de réponses, l'échantillon devient probabiliste`, r`Non : il faudrait interroger tous les jeunes Français, car seul le recensement généralise`], bonne: 0,
      pourquoi: [r`Les répondants se sont sélectionnés parce qu'ils étaient accessibles : c'est la manière de sélectionner, pas la taille, qui classe la technique.`, r`Le nombre de réponses ne crée pas de tirage au sort : l'échantillon reste non probabiliste.`, r`C'est le contraire de l'idée de l'échantillonnage : un échantillon correctement sélectionné suffit à renseigner sur la population.`] },
    { id: 'e4', notion: 'echantillon', enonce: r`Selon le cours, pourquoi des personnes qui partagent l'âge, le revenu ou le lieu de résidence d'autres personnes peuvent-elles les « représenter » dans un échantillon ?`, choix: [r`Elles sont susceptibles d'adopter des attitudes, opinions et comportements similaires`, r`Elles ont toutes la même probabilité d'être tirées au sort dans l'échantillon`, r`Elles sont plus faciles à joindre, donc leurs réponses sont plus fiables`], bonne: 0,
      pourquoi: [r`C'est l'idée sous-jacente de l'échantillonnage : des caractéristiques clés partagées rapprochent les comportements.`, r`La probabilité égale définit l'échantillonnage probabiliste. Elle ne dit pas pourquoi les réponses d'un groupe valent pour un autre.`, r`L'accessibilité caractérise l'échantillon de convenance et ne rend pas les réponses plus fiables.`] },
    { id: 'e5', notion: 'echantillon', enonce: r`Dans un échantillonnage probabiliste :`, choix: ["chaque individu de la population a une probabilité égale d'être sélectionné", 'les individus sont choisis selon le jugement personnel du chercheur', 'les individus sont choisis parce qu\'ils sont accessibles'], bonne: 0,
      pourquoi: [r`Probabilité égale, sélection indépendante, procédure aléatoire.`, r`Le jugement du chercheur caractérise le non probabiliste.`, r`L'accessibilité caractérise le non probabiliste.`] },
    { id: 'e6', notion: 'echantillon', enonce: r`Une marque veut interroger 200 des 10 000 abonnés de sa newsletter. Quelle procédure respecte les conditions de l'échantillonnage probabiliste ?`, choix: [r`Tirer au sort 200 numéros dans la liste complète des abonnés`, r`Retenir les 200 premiers abonnés qui répondent à l'e-mail d'invitation`, r`Laisser le service client choisir 200 abonnés jugés représentatifs`], bonne: 0,
      pourquoi: [r`Procédure aléatoire, probabilité égale pour chaque abonné, sélection indépendante : probabiliste.`, r`Les plus rapides à répondre sont retenus parce qu'ils sont accessibles : non probabiliste.`, r`La sélection repose sur un jugement personnel, même avec l'intention d'être représentatif : non probabiliste.`] },
    { id: 'e7', notion: 'echantillon', enonce: r`Une banque veut connaître la satisfaction de ses clients. Elle en interroge 300. L'ensemble de tous les clients de la banque est :`, choix: ["la population d'intérêt", "l'échantillon", 'le recensement'], bonne: 0,
      pourquoi: [r`« Tous les clients d'une entreprise » est l'exemple de population d'intérêt donné par le cours.`, r`L'échantillon, ce sont les 300 clients interrogés.`, r`Il y aurait recensement si la banque interrogeait tous ses clients. Ce mot désigne un type d'étude, pas un groupe.`] },
    { id: 'e8', notion: 'echantillon', enonce: r`Un chercheur choisit lui-même les personnes à interroger, parce qu'il estime qu'elles connaissent bien le sujet. Son échantillonnage est :`, choix: ['non probabiliste', 'probabiliste', 'un recensement'], bonne: 0,
      pourquoi: [r`La sélection repose sur le jugement personnel du chercheur, pas sur une procédure aléatoire.`, r`Il faudrait un tirage au sort où chaque individu a une probabilité égale d'être sélectionné.`, r`Un recensement interroge toute la population. Ici le chercheur ne retient que quelques personnes.`] },
    { id: 'e9', notion: 'echantillon', enonce: r`À quelle étape du processus d'étude de marché décide-t-on de l'échantillonnage ?`, choix: ["À l'étape 2, l'élaboration d'un plan de recherche", "À l'étape 3, le travail de terrain", "À l'étape 4, la préparation et l'analyse des données"], bonne: 0,
      pourquoi: [r`« Processus d'échantillonnage et taille de l'échantillon » est un bloc de l'étape 2.`, r`À l'étape 3, on interroge l'échantillon déjà défini.`, r`À l'étape 4, les données sont déjà collectées.`] },
    { id: 'e10', notion: 'echantillon', enonce: r`Laquelle de ces caractéristiques le cours cite-t-il comme « caractéristique clé » partagée par des individus ?`, choix: ["Le niveau d'éducation", "L'accessibilité pour le chercheur", 'Le jugement personnel du chercheur'], bonne: 0,
      pourquoi: [r`Le cours cite le niveau d'éducation, le lieu de résidence, l'âge et le revenu.`, r`L'accessibilité est un critère de sélection de l'échantillonnage non probabiliste, pas une caractéristique des individus qui explique leurs comportements.`, r`Le jugement du chercheur est un critère de sélection de l'échantillonnage non probabiliste. Les caractéristiques clés décrivent les individus : éducation, résidence, âge, revenu.`] },
    { id: 'eo1', notion: 'echantillon', ouverte: true, enonce: r`Qu'est-ce qu'un échantillon, qu'est-ce qu'un recensement, et pourquoi peut-on se contenter d'un échantillon ?`,
      modele: r`Une étude de recherche est généralement menée sur un échantillon, c'est-à-dire un groupe relativement restreint d'individus, plutôt que sur l'ensemble de la population d'intérêt. Quand l'étude porte sur toute la population, on parle de recensement. On peut se contenter d'un échantillon parce que les données collectées auprès de ce groupe peuvent être généralisées à l'ensemble de la population : les individus partageant des caractéristiques clés (niveau d'éducation, lieu de résidence, âge, revenu) sont susceptibles d'adopter des attitudes, opinions et comportements similaires. Il faut pour cela que l'échantillon soit correctement sélectionné.`,
      attendu: [r`Échantillon : un <b>groupe restreint</b>, une partie de la <b>population d'intérêt</b>.`, r`Recensement : l'étude porte sur <b>l'ensemble de la population</b>.`, r`Les résultats peuvent être <b>généralisés</b> à la population.`, r`Raison : des <b>caractéristiques clés</b> partagées entraînent des attitudes, opinions et comportements similaires.`] },
    { id: 'eo2', notion: 'echantillon', ouverte: true, enonce: r`Quelle différence y a-t-il entre une technique d'échantillonnage probabiliste et une technique non probabiliste ?`,
      modele: r`Dans une technique probabiliste, chaque individu de la population a une probabilité égale d'être sélectionné : chacun est sélectionné indépendamment des autres et l'échantillon est constitué selon une procédure aléatoire. Dans une technique non probabiliste, la sélection ne repose pas sur une procédure aléatoire : les membres de l'échantillon sont choisis en fonction de leur accessibilité ou du jugement personnel du chercheur. L'aléatoire simple et l'échantillon stratifié sont probabilistes ; l'échantillon de convenance et l'échantillon boule de neige sont non probabilistes.`,
      attendu: [r`Probabiliste : <b>probabilité égale</b> d'être sélectionné, <b>procédure aléatoire</b>, sélection indépendante.`, r`Non probabiliste : <b>pas de procédure aléatoire</b>.`, r`Non probabiliste : choix selon l'<b>accessibilité</b> ou le <b>jugement personnel du chercheur</b>.`] },

    /* ---------------- techniques ---------------- */
    { id: 't1', notion: 'techniques', enonce: r`Deux enquêtes portent sur les 8 000 clients d'une enseigne. A : 400 numéros sont tirés au sort dans la liste complète. B : les clients sont classés par magasin, puis 50 sont tirés au sort dans chacun des 8 magasins. Quelles techniques ?`, choix: [r`A aléatoire simple, B stratifié : toutes deux probabilistes`, r`A aléatoire simple, B stratifié : seule A est probabiliste`, r`A stratifié, B aléatoire simple : toutes deux probabilistes`], bonne: 0,
      pourquoi: [r`A tire au sort dans toute la population ; B découpe en strates (les magasins) puis sélectionne dans chacune. Les deux techniques sont probabilistes dans le cours.`, r`Piège : former des groupes avant de tirer ne retire pas le caractère probabiliste. Le stratifié est l'une des deux techniques probabilistes du cours.`, r`Les noms sont inversés : c'est B qui passe par des strates.`] },
    { id: 't2', notion: 'techniques', enonce: r`On range les clients en trois groupes d'âge, puis on sélectionne des clients dans chacun des trois groupes. Quelle technique ?`, choix: ['Échantillon stratifié', 'Aléatoire simple', 'Échantillon boule de neige'], bonne: 0,
      pourquoi: [r`Les groupes sont des strates, et on prend des éléments dans chaque strate.`, r`L'aléatoire simple tire directement dans toute la population, sans former de groupes.`, r`La boule de neige recrute par recommandation en chaîne.`] },
    { id: 't3', notion: 'techniques', enonce: r`Une étudiante interroge les passants à la sortie d'un centre commercial. Quelle technique ?`, choix: ['Échantillon de convenance', 'Aléatoire simple', 'Échantillon stratifié'], bonne: 0,
      pourquoi: [r`Les passants se trouvent au bon endroit au bon moment. Les entretiens en centre commercial sont un exemple du cours.`, r`Les passants ne sont pas tirés au sort dans toute la population : seuls ceux qui passent là ont une chance d'être interrogés.`, r`Aucune strate n'est formée.`] },
    { id: 't4', notion: 'techniques', enonce: r`Pour étudier une maladie rare, un chercheur interroge deux patients d'une association, qui le mettent en contact avec d'autres malades, et ainsi de suite. Que dire de cette technique ?`, choix: [r`Boule de neige : elle permet d'atteindre ces malades, mais reste non probabiliste`, r`Boule de neige : elle devient probabiliste, car chaque malade peut en recommander d'autres`, r`Convenance : elle reste non probabiliste, car le chercheur choisit les malades qu'il préfère`], bonne: 0,
      pourquoi: [r`Recrutement par recommandation en chaîne : boule de neige. Utile quand la population est difficile à joindre (remarque hors diapositives), mais sans tirage au sort : prudence avant de généraliser.`, r`Être recommandé n'est pas être tiré au sort : il n'y a ni probabilité égale ni procédure aléatoire.`, r`Le chercheur ne choisit pas : ce sont les répondants qui désignent les suivants. C'est ce qui distingue la boule de neige de la convenance.`] },
    { id: 't5', notion: 'techniques', enonce: r`Laquelle de ces techniques est probabiliste ?`, choix: ["L'échantillon stratifié", "L'échantillon de convenance", "L'échantillon boule de neige"], bonne: 0,
      pourquoi: [r`Le cours présente deux techniques probabilistes : l'aléatoire simple et le stratifié.`, r`Non probabiliste : on prend les individus facilement accessibles.`, r`Non probabiliste : on recrute par recommandation.`] },
    { id: 't6', notion: 'techniques', enonce: r`Laquelle de ces techniques est non probabiliste ?`, choix: ["L'échantillon boule de neige", "L'aléatoire simple", "L'échantillon stratifié"], bonne: 0,
      pourquoi: [r`Avec l'échantillon de convenance, c'est une des deux techniques non probabilistes du cours.`, r`Probabiliste : tirage au sort dans toute la population.`, r`Probabiliste : la diapositive s'intitule « Probabiliste : Échantillon stratifié ».`] },
    { id: 't7', notion: 'techniques', enonce: r`Un étudiant publie son questionnaire sur sa page Facebook et demande à ses amis de le transmettre à leurs propres contacts. Quelles techniques combine-t-il ?`, choix: [r`Convenance et boule de neige, toutes deux non probabilistes`, r`Convenance et aléatoire simple, car les partages se font au hasard`, r`Boule de neige et stratifié, car chaque cercle d'amis forme une strate`], bonne: 0,
      pourquoi: [r`Le sondage Facebook est un exemple de convenance ; la transmission de contact en contact est une recommandation en chaîne.`, r`Des partages imprévisibles ne sont pas un tirage au sort : aucun individu n'a une probabilité égale et connue d'être sélectionné.`, r`Un cercle d'amis n'est pas une strate définie par le chercheur, et personne ne sélectionne dans chaque groupe.`] },
    { id: 't8', notion: 'techniques', enonce: r`Une étudiante interroge 150 personnes à la sortie d'une bibliothèque universitaire pour étudier les habitudes de lecture « des Français ». Quel est le principal problème ?`, choix: [r`C'est un échantillon de convenance : ces lecteurs ne représentent pas tous les Français`, r`C'est un stratifié mal construit : il manque une strate de personnes non étudiantes`, r`C'est un échantillon trop petit : il faudrait au moins 1 000 personnes pour généraliser`], bonne: 0,
      pourquoi: [r`Les personnes sont choisies parce qu'elles sont au bon endroit au bon moment, et le lieu sélectionne des profils particuliers. On ne peut pas généraliser.`, r`Il n'y a eu ni découpage en strates ni sélection dans chaque strate : ce n'est pas un stratifié.`, r`Le cours ne fixe pas de seuil, et un échantillon de convenance ne deviendrait pas généralisable en grossissant.`] },
    { id: 't9', notion: 'techniques', enonce: r`Parmi ces exemples, lequel le cours range-t-il dans l'échantillon de convenance ?`, choix: ['Les enquêtes par courrier', 'Le tirage façon loto', 'Le recrutement par recommandation en chaîne'], bonne: 0,
      pourquoi: [r`Avec les échantillons d'étudiants, les entretiens en centre commercial et les sondages Facebook.`, r`Le loto illustre l'aléatoire simple.`, r`C'est l'échantillon boule de neige.`] },
    { id: 't10', notion: 'techniques', enonce: r`Une école compte 60 % d'étudiants en bachelor, 30 % en master et 10 % en doctorat. Elle veut être sûre que les doctorants figurent dans son échantillon, tout en restant probabiliste. Quelle technique ?`, choix: [r`Stratifié : on tire des étudiants au sort dans chaque programme`, r`Aléatoire simple : le tirage au sort assure la présence de chaque programme`, r`Boule de neige : chaque doctorant recommande d'autres doctorants`], bonne: 0,
      pourquoi: [r`Les programmes forment les strates ; sélectionner dans chacune garantit que les trois sont présentes, comme dans l'exemple du cours.`, r`Tentant, mais le hasard seul ne garantit rien : un petit groupe (10 %) peut être peu ou pas tiré.`, r`La boule de neige est non probabiliste, ce qui contredit la contrainte.`] },
    { id: 't11', notion: 'techniques', enonce: r`Un professeur fait remplir un questionnaire aux étudiants de sa propre classe pour une étude sur « les jeunes ». Quelle technique ?`, choix: ['Échantillon de convenance', 'Échantillon stratifié', 'Aléatoire simple'], bonne: 0,
      pourquoi: [r`Les échantillons d'étudiants sont un exemple du cours : ils sont facilement accessibles pour le chercheur.`, r`Aucune strate n'a été définie dans la population des jeunes.`, r`Les autres jeunes n'avaient aucune chance d'être sélectionnés : ce n'est pas un tirage au sort dans la population.`] },
    { id: 'to1', notion: 'techniques', ouverte: true, enonce: r`Présentez les quatre techniques d'échantillonnage vues en cours, en les classant en deux familles.`,
      modele: r`Deux techniques sont probabilistes : l'aléatoire simple, où les individus sont tirés au sort dans la population, et l'échantillon stratifié, où la population est rangée en strates avant de sélectionner des éléments dans chaque strate. Deux techniques sont non probabilistes : l'échantillon de convenance, où les individus sont sélectionnés parce qu'ils sont facilement accessibles pour le chercheur ou se trouvent au bon endroit au bon moment, et l'échantillon boule de neige, où des sujets supplémentaires sont recrutés par recommandation en chaîne.`,
      attendu: [r`Probabilistes : <b>aléatoire simple</b> (tirage au sort) et <b>stratifié</b> (strates).`, r`Non probabilistes : <b>convenance</b> et <b>boule de neige</b>.`, r`Convenance : individus <b>facilement accessibles</b>, au bon endroit au bon moment.`, r`Boule de neige : <b>recommandation en chaîne</b>.`] },
    { id: 'to2', notion: 'techniques', ouverte: true, enonce: r`Pour collecter 100 réponses, un groupe envoie son questionnaire à ses camarades de promotion et demande à chacun de le transmettre à des amis. Quelles techniques d'échantillonnage utilise-t-il, et à quelle famille appartiennent-elles ?`,
      modele: r`Le groupe utilise d'abord un échantillon de convenance : les camarades de promotion sont sélectionnés parce qu'ils sont facilement accessibles (c'est un échantillon d'étudiants). Il utilise ensuite un échantillon boule de neige : les premiers répondants désignent d'autres répondants, recrutés par recommandation en chaîne. Ces deux techniques sont non probabilistes : la sélection ne repose pas sur une procédure aléatoire, et tous les individus de la population n'ont pas une probabilité égale d'être sélectionnés.`,
      attendu: [r`<b>Convenance</b> : des camarades facilement accessibles.`, r`<b>Boule de neige</b> : transmission par recommandation en chaîne.`, r`Famille <b>non probabiliste</b> : pas de procédure aléatoire.`] },
    // Questions dans le style des quiz de la prof (ajout du 9 décembre)
    // QCM de la prof, quiz 1 (5 octobre), mot pour mot
    { id: 'prof104', num: 104, source: 'prof', fixe: true, notion: 'recherche', enonce: r`Quel type de recherche est généralement mené en premier lorsqu'on étudie un nouveau phénomène ?`,
      choix: [r`Recherche causale`, r`Recherche descriptive`, r`Recherche qualitative`, r`Recherche expérimentale`], bonne: 2,
      pourquoi: [r`Faux : la recherche causale est la phase conclusive. Elle teste des hypothèses dans des conditions contrôlées, ce qui suppose une connaissance approfondie du sujet.`,
        r`Faux : c'est la 2e phase. Elle mesure le phénomène et suppose déjà une connaissance approfondie du sujet (une hypothèse).`,
        r`Juste : c'est la première phase, exploratoire. Elle vise à comprendre un phénomène (nouveau) quand on connaît peu ou pas le sujet, et offre des pistes que les études quantitatives approfondiront.`,
        r`Faux : la recherche expérimentale repose sur un plan expérimental, celui de la recherche causale, qui vient en dernier.`] },
    { id: 'prof106', num: 106, source: 'prof', fixe: true, notion: 'definition', enonce: r`Quand une entreprise doit-elle mener une étude de marché ?`,
      choix: [r`Uniquement lors du lancement d'un nouveau produit`, r`Uniquement en cas de baisse des ventes`, r`Chaque fois que les responsables ont besoin d'informations pour prendre des décisions`, r`Une seule fois par an`], bonne: 2,
      pourquoi: [r`Faux : un lancement est un cas parmi d'autres. Le cours cite aussi l'évaluation des actions de l'entreprise et le suivi de la performance du marché.`,
        r`Faux : une baisse des ventes peut justifier une étude, mais le cours ne s'y limite pas : on étudie aussi pour identifier des opportunités.`,
        r`Juste : le cours dit « chaque fois qu'un manager a besoin d'informations avant de prendre une décision ».`,
        r`Faux : le cours ne fixe aucune fréquence. C'est le besoin d'information avant une décision qui déclenche l'étude.`] },
    { id: 'prof107', num: 107, source: 'prof', fixe: true, notion: 'donnees', enonce: r`Lequel des éléments suivants est un avantage des données secondaires ?`,
      choix: [r`Elles sont toujours parfaitement pertinentes`, r`Elles sont obtenues rapidement`, r`Elles sont toujours à jour`, r`Elles éliminent le besoin de recherche primaire`], bonne: 1,
      pourquoi: [r`Faux : c'est l'inverse. Le cours range « pas entièrement pertinentes » dans les inconvénients, car elles ont été collectées à d'autres fins.`,
        r`Juste : « rapidement obtenues » figure dans les avantages, avec « facilement accessibles » et « relativement peu coûteuses ».`,
        r`Faux : elles « peuvent être obsolètes », c'est l'autre inconvénient du cours.`,
        r`Faux : quand elles n'apportent pas de réponse à la problématique, on collecte des données primaires. Elles servent surtout à affiner la question et le plan de recherche.`] },
    { id: 'prof112', num: 112, source: 'prof', fixe: true, notion: 'processus', enonce: r`Quelle est la première étape du processus d'étude de marché ?`,
      choix: [r`Collecter les données`, r`Préparer le rapport`, r`Définir le problème`, r`Analyser les données`], bonne: 2,
      pourquoi: [r`Faux : c'est l'étape 3, le travail de terrain / la collecte des données.`,
        r`Faux : c'est la dernière étape, l'étape 5 (préparation et présentation du rapport).`,
        r`Juste : étape 1, la définition de la problématique. On sait d'abord quelle décision le manager doit prendre.`,
        r`Faux : c'est l'étape 4, la préparation et l'analyse des données.`] },
    { id: 'prof117', num: 117, source: 'prof', fixe: true, notion: 'donnees', enonce: r`Quel type de données correspond à des informations déjà collectées pour un autre objectif ?`,
      choix: [r`Données primaires`, r`Données expérimentales`, r`Données secondaires`, r`Données qualitatives`], bonne: 2,
      pourquoi: [r`Faux : les données primaires sont collectées pour la première fois, spécifiquement pour la problématique étudiée.`,
        r`Faux : la recherche expérimentale (plan de la recherche causale) produit des données collectées pour l'étude elle-même, donc primaires.`,
        r`Juste : ce sont des « informations précédemment collectées à des fins différentes de celles de la recherche actuelle ».`,
        r`Faux : dans l'arbre du cours, qualitatives et quantitatives sont les deux branches des données primaires.`] },
    { id: 'prof119', num: 119, source: 'prof', fixe: true, notion: 'problematique', enonce: r`Qu'est-ce qu'un problème managérial ?`,
      choix: [r`L'analyse statistique à réaliser`, r`Les informations collectées auprès des répondants`, r`La décision qu'un responsable doit prendre`, r`Le questionnaire administré aux participants`], bonne: 2,
      pourquoi: [r`Faux : l'analyse se prévoit à l'étape 2 (plan préliminaire d'analyse des données) et se fait à l'étape 4.`,
        r`Faux : ce sont les données. L'information à obtenir est définie par l'objectif de recherche, pas par le problème managérial.`,
        r`Juste : la problématique commerciale est « le problème auquel est confronté le décideur » ; elle « correspond à la décision que le manager doit prendre ».`,
        r`Faux : le questionnaire est l'outil de l'enquête, choisi plus tard, dans le plan de recherche.`] },
    // Questions courtes à 4 choix
    { id: 'qz1', notion: 'definition', enonce: r`Qu'est-ce qu'une étude de marché, selon le cours ?`,
      choix: [r`Un processus systématique de collecte et d'analyse d'informations pour soutenir la décision commerciale`, r`Un recensement de tous les clients d'une entreprise pour connaître leurs caractéristiques`, r`Un plan expérimental qui vise à identifier des relations de cause à effet sur un marché`, r`Un ensemble d'informations déjà collectées par des instituts à d'autres fins`], bonne: 0,
      pourquoi: [r`C'est la définition du cours : processus systématique, collecte et analyse, au service de la décision.`, r`Le recensement est une étude qui porte sur toute la population ; c'est un cas particulier de collecte, pas la définition de l'étude de marché.`, r`C'est la recherche causale, un des types de recherche possibles, pas la définition de l'étude de marché.`, r`Ce sont les données secondaires, une source d'information parmi d'autres.`] },
    { id: 'qz2', notion: 'definition', enonce: r`Lequel de ces éléments fait partie de ce que l'étude de marché permet aux organisations ?`,
      choix: [r`Suivre la performance marketing`, r`Prendre la décision à la place du manager`, r`Garantir le succès d'un nouveau produit`, r`Se passer de toute donnée secondaire`], bonne: 0,
      pourquoi: [r`C'est un des quatre apports cités, avec identifier opportunités et problématiques, développer et évaluer des actions, mieux comprendre marchés et consommateurs.`, r`L'étude conseille la direction ; elle ne prend pas la décision commerciale (« Conseiller la direction ≠ prise de décision »).`, r`Le cours parle de réduire des risques (opportunités négligées, stratégie fondée sur des opinions…), jamais de garantie.`, r`Les données secondaires font partie de l'étude de marché : on commence souvent par elles.`] },
    { id: 'qz3', notion: 'definition', enonce: r`« Négliger des opportunités » est, d'après le cours :`,
      choix: [r`un risque à ne pas mener d'étude de marché`, r`un inconvénient des données secondaires`, r`un inconvénient des données primaires`, r`une étape de l'approche scientifique`], bonne: 0,
      pourquoi: [r`Il figure dans la liste des risques, avec la connaissance limitée du marché, la stratégie fondée sur des opinions, la mauvaise compréhension des consommateurs et les difficultés de financement.`, r`Les inconvénients des données secondaires : pas entièrement pertinentes, peuvent être obsolètes.`, r`L'inconvénient des données primaires : chronophages et généralement coûteuses.`, r`Les étapes de l'approche scientifique : description, explication, prédiction, contrôle.`] },
    { id: 'qz4', notion: 'processus', enonce: r`Combien d'étapes compte le processus d'étude de marché présenté en cours ?`,
      choix: [r`3`, r`4`, r`5`, r`6`], bonne: 2,
      pourquoi: [r`Trois, c'est le nombre d'étapes de la construction d'un questionnaire (séance 4).`, r`Quatre, ce sont les étapes de l'approche scientifique (description, explication, prédiction, contrôle).`, r`Problématique, plan de recherche, terrain, analyse, rapport : cinq étapes.`, r`Six, c'est le nombre d'étapes de l'analyse des données qualitatives (séance 2).`] },
    { id: 'qz5', notion: 'processus', enonce: r`Quelle est la dernière étape du processus d'étude de marché ?`,
      choix: [r`La préparation et la présentation du rapport`, r`La préparation et l'analyse des données`, r`Le travail de terrain / la collecte des données`, r`L'élaboration d'un plan de recherche`], bonne: 0,
      pourquoi: [r`C'est l'étape 5 : on présente les résultats au décideur.`, r`C'est l'étape 4, juste avant le rapport.`, r`C'est l'étape 3.`, r`C'est l'étape 2, juste après la définition de la problématique.`] },
    { id: 'qz6', notion: 'processus', enonce: r`Dans l'approche scientifique, en quoi consiste l'étape « Explication » ?`,
      choix: [r`Comprendre les relations et les causes`, r`Identifier et décrire le phénomène`, r`Anticiper les résultats futurs`, r`Influencer ou gérer le phénomène`], bonne: 0,
      pourquoi: [r`C'est la définition du cours pour l'explication, 2e étape.`, r`C'est la description, 1re étape.`, r`C'est la prédiction, 3e étape.`, r`C'est le contrôle, 4e et dernière étape.`] },
    { id: 'qz7', notion: 'processus', enonce: r`Quelle étape de l'approche scientifique consiste à « influencer ou gérer le phénomène » ?`,
      choix: [r`Le contrôle`, r`La prédiction`, r`L'explication`, r`La description`], bonne: 0,
      pourquoi: [r`Le contrôle est la dernière étape : on agit sur le phénomène.`, r`La prédiction anticipe les résultats futurs.`, r`L'explication cherche à comprendre les relations et les causes.`, r`La description identifie et décrit le phénomène.`] },
    { id: 'qz8', notion: 'processus', enonce: r`Comment le cours qualifie-t-il le processus d'étude de marché ?`,
      choix: [r`Une approche de recherche appliquée fondée sur des méthodes scientifiques`, r`Une recherche fondamentale qui vise des théories générales sur les marchés`, r`Une collecte de données menée sans plan établi à l'avance`, r`Une démarche fondée sur les opinions et l'intuition de la direction`], bonne: 0,
      pourquoi: [r`Mot pour mot : « une approche de recherche appliquée fondée sur des méthodes scientifiques », conçue pour soutenir la décision managériale.`, r`Le processus est appliqué : il sert une décision précise, pas une théorie générale.`, r`L'étape 2 est justement l'élaboration d'un plan de recherche.`, r`Une stratégie fondée sur des opinions non fondées de la direction est un risque à ne pas mener d'étude.`] },
    { id: 'qz9', notion: 'problematique', enonce: r`Qu'est-ce que l'objectif de recherche, selon le cours ?`,
      choix: [r`La définition de l'information nécessaire et de la manière de l'obtenir`, r`La décision que le manager doit prendre face à son problème`, r`Le document qui présente le plan d'échantillonnage de l'étude`, r`Le rapport présenté au décideur à la fin de l'étude`], bonne: 0,
      pourquoi: [r`C'est la définition du cours ; il peut prendre la forme d'une question de recherche.`, r`C'est la problématique commerciale, dont dépend l'objectif de recherche.`, r`Le document de départ est le Research Brief, qui présente les objectifs de recherche et les informations à recueillir.`, r`Le rapport arrive à l'étape 5.`] },
    { id: 'qz10', notion: 'problematique', enonce: r`Sous quelle forme l'objectif de recherche peut-il être formulé ?`,
      choix: [r`Une question de recherche`, r`Un questionnaire structuré`, r`Un plan d'échantillonnage`, r`Un livre de codes`], bonne: 0,
      pourquoi: [r`Le cours dit qu'il « peut prendre la forme d'une question – c'est-à-dire une question de recherche ».`, r`Le questionnaire est l'outil d'une enquête, choisi bien plus tard.`, r`L'échantillonnage se décide à l'étape 2, dans le plan de recherche.`, r`Le livre de codes sert à l'analyse des données qualitatives (séance 2).`] },
    { id: 'qz11', notion: 'problematique', enonce: r`Dans quel document les objectifs de recherche doivent-ils être énoncés de manière explicite et claire ?`,
      choix: [r`Le Research Brief`, r`Le rapport final`, r`Le livre de codes`, r`Le guide d'entretien`], bonne: 0,
      pourquoi: [r`Le Research Brief présente les objectifs de recherche et les informations à recueillir.`, r`Le rapport présente les résultats, à l'étape 5 : les objectifs doivent être fixés bien avant.`, r`Le livre de codes regroupe les codes de l'analyse qualitative.`, r`Le guide décrit comment mener un entretien qualitatif.`] },
    { id: 'qz12', notion: 'problematique', enonce: r`Lequel de ces moyens le cours cite-t-il pour mieux définir un objectif de recherche ?`,
      choix: [r`Interroger des experts du secteur`, r`Mener un recensement de la population`, r`Faire un test pilote du questionnaire`, r`Tirer un échantillon aléatoire simple`], bonne: 0,
      pourquoi: [r`Avec échanger avec les décideurs, utiliser des données secondaires et analyser la littérature existante.`, r`Le recensement est une façon de collecter les données, pas de définir l'objectif.`, r`Le test pilote vérifie un questionnaire déjà rédigé (séance 4).`, r`C'est une technique d'échantillonnage probabiliste, décidée dans le plan de recherche.`] },
    { id: 'qz13', notion: 'donnees', enonce: r`Que sont les données primaires ?`,
      choix: [r`Des données collectées pour la première fois, spécifiquement pour la problématique étudiée`, r`Des informations déjà collectées à des fins différentes de la recherche actuelle`, r`Des données internes, comme les chiffres de vente organisés par zone et par produit`, r`Des données publiées par l'INSEE et les autres institutions publiques`], bonne: 0,
      pourquoi: [r`C'est la définition du cours.`, r`Ce sont les données secondaires.`, r`Les chiffres de vente sont une source interne de données secondaires.`, r`L'INSEE est une source externe de données secondaires.`] },
    { id: 'qz14', notion: 'donnees', enonce: r`Quand faut-il utiliser des données primaires, d'après le cours ?`,
      choix: [r`Lorsque les données secondaires n'apportent pas de réponses à la problématique`, r`Toujours avant de consulter les données secondaires disponibles`, r`Uniquement lorsque le budget de l'étude est très faible`, r`Uniquement lorsqu'on mène une recherche causale`], bonne: 0,
      pourquoi: [r`C'est la phrase du cours.`, r`C'est l'inverse : les données secondaires aident d'abord à affiner le problème de recherche.`, r`Les données primaires sont chronophages et généralement coûteuses.`, r`Les recherches qualitative et descriptive collectent aussi des données primaires.`] },
    { id: 'qz15', notion: 'donnees', enonce: r`Lequel de ces éléments est un inconvénient des données primaires ?`,
      choix: [r`Elles sont chronophages et généralement coûteuses`, r`Elles peuvent être obsolètes`, r`Elles ne sont pas entièrement pertinentes`, r`Elles sont collectées à d'autres fins`], bonne: 0,
      pourquoi: [r`C'est ce que dit la diapositive sur les données primaires.`, r`C'est un inconvénient des données secondaires.`, r`C'est l'autre inconvénient des données secondaires.`, r`C'est la définition des données secondaires ; les primaires sont collectées pour la problématique étudiée.`] },
    { id: 'qz16', notion: 'donnees', enonce: r`Statista est, d'après le cours :`,
      choix: [r`une source externe de données secondaires`, r`une source interne de données secondaires`, r`une source de données primaires`, r`un logiciel d'analyse des données qualitatives`], bonne: 0,
      pourquoi: [r`Il figure dans les sources externes, avec les revues académiques, XERFI, l'INSEE, les médias…`, r`Les sources internes sont les données clients et les chiffres de vente de l'entreprise.`, r`Ses chiffres ont été collectés à d'autres fins : ce sont des données secondaires.`, r`Le logiciel cité en séance 2 est Nvivo.`] },
    { id: 'qz17', notion: 'donnees', enonce: r`Que rappelle le cours à propos des données secondaires fournies par une IA ?`,
      choix: [r`Leurs sources et leur fiabilité doivent être soigneusement évaluées`, r`Ce sont des données primaires, puisqu'elles sont générées pour vous`, r`Elles sont toujours à jour, contrairement aux études publiées`, r`Elles éliminent le besoin de chercher d'autres sources`], bonne: 0,
      pourquoi: [r`Le cours : « L'IA peut fournir rapidement des données secondaires, mais leurs sources et leur fiabilité doivent être soigneusement évaluées ! »`, r`Le cours les appelle bien des données secondaires.`, r`Rien ne le garantit : les données secondaires peuvent être obsolètes.`, r`Il faut justement vérifier leurs sources.`] },
    { id: 'qz18', notion: 'recherche', enonce: r`Quel est le rôle de la recherche descriptive dans l'enchaînement des phases ?`,
      choix: [r`2e phase : mesurer des phénomènes`, r`Première phase : offrir des pistes exploratoires`, r`Phase conclusive : tester des hypothèses`, r`Dernière étape : présenter le rapport`], bonne: 0,
      pourquoi: [r`Le cours : « Descriptive, 2e phase, mesure des phénomènes ».`, r`C'est la recherche qualitative.`, r`C'est la recherche causale, en conditions contrôlées.`, r`Le rapport est l'étape 5 du processus d'étude, pas un type de recherche.`] },
    { id: 'qz19', notion: 'recherche', enonce: r`Avec quel niveau de connaissance du sujet mène-t-on une recherche qualitative ?`,
      choix: [r`Une connaissance faible ou inexistante`, r`Une connaissance approfondie, menant à une hypothèse`, r`Une connaissance complète, issue d'un recensement`, r`Une connaissance fondée sur un plan expérimental`], bonne: 0,
      pourquoi: [r`Le cours : « connaissance faible ou inexistante du sujet // collecte de nouvelles idées ».`, r`C'est le cas des recherches descriptive et causale.`, r`Le recensement est une façon de collecter des données, pas un niveau de connaissance.`, r`Le plan expérimental est celui de la recherche causale.`] },
    { id: 'qz20', notion: 'recherche', enonce: r`Qu'ont en commun la recherche descriptive et la recherche causale ?`,
      choix: [r`Elles partent d'une connaissance approfondie du sujet, qui mène à une hypothèse`, r`Elles reposent toutes deux sur un plan expérimental`, r`Elles cherchent toutes deux à comprendre le « POURQUOI »`, r`Elles forment la première phase, exploratoire`], bonne: 0,
      pourquoi: [r`Le tableau du cours donne cette même ligne pour les deux : ce sont des recherches quantitatives.`, r`Seule la recherche causale repose sur un plan expérimental.`, r`Le « POURQUOI » est l'objectif de la causale ; la descriptive vise le « COMMENT ».`, r`La première phase, exploratoire, est la recherche qualitative.`] },
    { id: 'qz21', notion: 'recherche', enonce: r`« Comprendre la raison pour laquelle les consommateurs ne visitent pas la page Facebook. » Le cours classe ce problème dans la recherche :`,
      choix: [r`qualitative`, r`descriptive`, r`causale`, r`expérimentale`], bonne: 0,
      pourquoi: [r`C'est le premier exemple du tableau : on ne sait pas encore pourquoi, on explore.`, r`L'exemple descriptif du cours est l'identification du profil de l'utilisateur.`, r`L'exemple causal du cours est le test de la préférence pour différents tons de communication.`, r`La recherche expérimentale correspond au plan de la recherche causale.`] },
    { id: 'qz22', notion: 'echantillon', enonce: r`Comment appelle-t-on une étude qui porte sur l'ensemble de la population d'intérêt ?`,
      choix: [r`Un recensement`, r`Un échantillon stratifié`, r`Un échantillon de convenance`, r`Une saturation des données`], bonne: 0,
      pourquoi: [r`Le cours : quand l'étude porte sur l'ensemble de la population, « on parle alors de recensement ».`, r`Le stratifié ne sélectionne qu'une partie de chaque strate.`, r`L'échantillon de convenance ne retient que des individus facilement accessibles.`, r`La saturation (séance 2) désigne le moment où plus aucune information nouvelle n'émerge des entretiens.`] },
    { id: 'qz23', notion: 'echantillon', enonce: r`Dans un échantillonnage non probabiliste, comment les membres de l'échantillon sont-ils choisis ?`,
      choix: [r`Selon leur accessibilité ou le jugement personnel du chercheur`, r`Selon une procédure aléatoire, indépendamment les uns des autres`, r`Avec une probabilité égale pour chaque individu de la population`, r`Par tirage au sort à l'intérieur de chaque strate`], bonne: 0,
      pourquoi: [r`C'est la définition du cours : la sélection ne repose pas sur une procédure aléatoire.`, r`C'est l'échantillonnage probabiliste.`, r`C'est aussi la définition de l'échantillonnage probabiliste.`, r`C'est l'échantillon stratifié, une technique probabiliste.`] },
    { id: 'qz24', notion: 'techniques', enonce: r`En quoi consiste l'échantillon boule de neige ?`,
      choix: [r`Les premiers répondants désignent d'autres répondants potentiels`, r`On tire les individus au sort dans toute la population`, r`On interroge les personnes facilement accessibles`, r`On sélectionne des individus dans chaque strate`], bonne: 0,
      pourquoi: [r`Les sujets supplémentaires sont recrutés « par recommandation en chaîne ».`, r`C'est l'aléatoire simple.`, r`C'est l'échantillon de convenance.`, r`C'est l'échantillon stratifié.`] },
    { id: 'qz25', notion: 'techniques', enonce: r`Dans l'exemple du cours sur l'échantillon stratifié, la population compte 19 éléments. Combien d'éléments compte l'échantillon ?`,
      choix: [r`6`, r`3`, r`9`, r`19`], bonne: 0,
      pourquoi: [r`La diapositive indique : population = 19 éléments, échantillon = 6 éléments, répartis entre 3 strates.`, r`3, c'est le nombre de strates, pas la taille de l'échantillon.`, r`Ce chiffre n'apparaît pas dans l'exemple.`, r`Prendre les 19 éléments serait un recensement.`] },
    { id: 'qz26', notion: 'techniques', enonce: r`Les « sondages Facebook » sont, d'après le cours, un exemple :`,
      choix: [r`d'échantillon de convenance`, r`d'échantillon boule de neige`, r`d'échantillon stratifié`, r`d'aléatoire simple`], bonne: 0,
      pourquoi: [r`Ils figurent dans la liste de la convenance, avec les échantillons d'étudiants, les entretiens en centre commercial et les enquêtes par courrier.`, r`La boule de neige recrute par recommandation en chaîne.`, r`Le stratifié découpe la population en strates : technique probabiliste.`, r`L'aléatoire simple est un tirage au sort : technique probabiliste.`] },
  ],
};
