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
          question: { enonce: r`Le rôle de l'étude de marché auprès de la direction est de :`, choix: ['la conseiller, en lui apportant des informations', 'prendre la décision commerciale à sa place', 'confirmer les opinions qu\'elle a déjà'], bonne: 0,
            pourquoi: [r`Le cours écrit « Conseiller la direction ≠ prise de décision commerciale » : l'étude soutient la décision, elle ne la prend pas.`,
              r`C'est justement le piège de la diapositive : conseiller n'est pas décider. La décision reste celle du manager.`,
              r`Une stratégie basée sur des opinions non fondées de la direction est un des risques que l'étude sert à éviter.`] } },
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
          question: { enonce: r`Une mairie envoie son questionnaire à tous les habitants de la commune, sans exception. Il s'agit :`, choix: ["d'un recensement", "d'un échantillon probabiliste", "d'un échantillon non probabiliste"], bonne: 0,
            pourquoi: [r`L'étude porte sur l'ensemble de la population : on parle alors de recensement.`,
              r`Un échantillon probabiliste est une partie de la population tirée selon une procédure aléatoire. Ici personne n'est tiré : tout le monde est interrogé.`,
              r`Un échantillon non probabiliste est une partie de la population choisie selon l'accessibilité ou le jugement du chercheur. Ici il n'y a pas d'échantillon du tout.`] } },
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
          question: { enonce: r`Une chercheuse étudie les collectionneurs de vinyles rares. Elle en interroge trois, puis demande à chacun de lui présenter d'autres collectionneurs. Quelle technique ?`, choix: ['Échantillon boule de neige', 'Échantillon de convenance', 'Échantillon stratifié'], bonne: 0,
            pourquoi: [r`Les personnes interrogées désignent d'autres personnes à interroger : c'est le recrutement par recommandation en chaîne.`,
              r`La convenance prend les individus facilement accessibles ou présents au bon endroit au bon moment. Ici, ce sont les répondants eux-mêmes qui amènent les suivants.`,
              r`Le stratifié découpe la population en strates puis sélectionne dans chacune. Il n'y a ni strates ni tirage ici.`] } },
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
    { id: 'd1', notion: 'definition', enonce: r`L'étude de marché est :`, choix: ["un processus systématique de collecte et d'analyse d'informations pour soutenir la prise de décision commerciale", 'un document qui présente les objectifs de recherche et les informations à recueillir', 'le problème auquel est confronté le décideur'], bonne: 0,
      pourquoi: [r`C'est la définition du cours, mot pour mot.`, r`C'est la définition du Research Brief, le document écrit au début de l'étude.`, r`C'est la définition de la problématique commerciale, le point de départ de l'étude.`] },
    { id: 'd2', notion: 'definition', enonce: r`Quand faut-il mener une étude de marché ?`, choix: ["Chaque fois qu'un manager a besoin d'informations avant de prendre une décision", "Uniquement avant le lancement d'un nouveau produit", 'Seulement quand les ventes baissent'], bonne: 0,
      pourquoi: [r`C'est la règle du cours : le besoin d'informations avant une décision déclenche l'étude.`, r`Trop étroit. On en mène aussi pour évaluer les actions de l'entreprise ou suivre la performance du marché.`, r`Trop étroit. L'étude sert aussi à identifier des opportunités, pas seulement à réagir à un problème.`] },
    { id: 'd3', notion: 'definition', enonce: r`Lequel de ces éléments est un risque à ne pas mener d'étude de marché, d'après le cours ?`, choix: ['Des difficultés à attirer des financements', 'Des données pas entièrement pertinentes', 'Des données chronophages et coûteuses à collecter'], bonne: 0,
      pourquoi: [r`C'est le cinquième risque de la liste du cours.`, r`C'est un inconvénient des données secondaires, pas un risque lié à l'absence d'étude.`, r`C'est une caractéristique des données primaires, pas un risque lié à l'absence d'étude.`] },
    { id: 'd4', notion: 'definition', enonce: r`Un dirigeant fixe sa stratégie d'après son intuition, sans aucune donnée. Quel risque du cours illustre-t-il ?`, choix: ['Une stratégie commerciale basée sur des opinions non fondées de la direction', 'Des données secondaires obsolètes', 'Un échantillon de convenance'], bonne: 0,
      pourquoi: [r`C'est exactement le troisième risque de la liste : sans étude, la direction décide sur des opinions non fondées.`, r`L'obsolescence est un inconvénient des données secondaires. Ici, il n'y a aucune donnée.`, r`L'échantillon de convenance est une technique d'échantillonnage. Ici, personne n'est interrogé.`] },
    { id: 'd5', notion: 'definition', enonce: r`Lequel de ces éléments ne fait PAS partie de ce que l'étude de marché permet aux organisations ?`, choix: ["Garantir le succès commercial d'un produit", 'Suivre la performance marketing', 'Développer et évaluer des actions stratégiques'], bonne: 0,
      pourquoi: [r`L'étude soutient la décision, elle ne garantit rien. Ce point n'est pas dans la liste du cours.`, r`C'est le troisième point de la liste du cours.`, r`C'est le deuxième point de la liste du cours.`] },
    { id: 'd6', notion: 'definition', enonce: r`D'après la présentation du cours, l'étude de marché permet une meilleure compréhension de l'environnement, peut servir à établir des prévisions, et :`, choix: ['aide à la prise de décision', 'remplace le jugement du manager', 'supprime tout risque commercial'], bonne: 0,
      pourquoi: [r`Les trois apports sont : prise de décision, compréhension, prévision.`, r`L'étude conseille la direction, elle ne décide pas à sa place.`, r`Aucune étude ne supprime le risque. Elle le réduit en apportant de l'information.`] },
    { id: 'd7', notion: 'definition', enonce: r`Sur la diapositive « Quand mener une étude de marché ? », le signe ≠ sépare :`, choix: ['« conseiller la direction » et « prise de décision commerciale »', '« données secondaires » et « données primaires »', '« échantillon » et « recensement »'], bonne: 0,
      pourquoi: [r`Le message : l'étude conseille la direction, ce qui n'est pas la même chose que prendre la décision commerciale.`, r`Cette distinction existe dans le cours, mais elle concerne les types de données, plus loin dans la séance.`, r`Cette distinction concerne l'échantillonnage, à la fin de la séance.`] },
    { id: 'd8', notion: 'definition', enonce: r`Quels sont les deux verbes au cœur de la définition de l'étude de marché ?`, choix: ['Collecter et analyser des informations', 'Vendre et fidéliser des clients', 'Décider et contrôler les résultats'], bonne: 0,
      pourquoi: [r`« Un processus systématique de collecte et d'analyse d'informations ».`, r`Vendre et fidéliser sont des objectifs commerciaux, que l'étude peut éclairer mais qui ne la définissent pas.`, r`Décider revient au manager. L'étude soutient la décision, elle ne la prend pas.`] },
    { id: 'dt1', notion: 'definition', trou: true, enonce: r`L'étude de marché est un processus systématique de ___ et d'___ d'informations pour soutenir la prise de décision commerciale.`, reponses: [['collecte', 'recueil'], ['analyse']],
      pourquoi: r`Définition du cours : un processus systématique de collecte et d'analyse d'informations pour soutenir la prise de décision commerciale.` },
    { id: 'dt2', notion: 'definition', trou: true, enonce: r`L'étude de marché sert à conseiller la ___ : elle ne prend pas la décision commerciale à sa place.`, reponses: [['direction', 'manager', 'managers', 'décideur', 'décideurs']],
      pourquoi: r`Diapositive « Quand mener une étude de marché ? » : conseiller la direction ≠ prise de décision commerciale.` },
    { id: 'dt3', notion: 'definition', trou: true, enonce: r`On mène une étude de marché chaque fois qu'un manager a besoin d'___ avant de prendre une décision.`, reponses: [['informations', 'information', 'infos']],
      pourquoi: r`Règle du cours : chaque fois qu'un manager a besoin d'informations avant de prendre une décision.` },
    { id: 'dt4', notion: 'definition', trou: true, enonce: r`Sans étude de marché, la stratégie commerciale risque d'être basée sur des ___ non fondées de la direction.`, reponses: [['opinions', 'opinion', 'avis']],
      pourquoi: r`Un des cinq risques : définition de la stratégie commerciale basée sur des opinions non fondées de la direction.` },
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
    { id: 'p1', notion: 'processus', enonce: r`Quelle est la première étape du processus d'étude de marché ?`, choix: ['La définition de la problématique', "L'élaboration d'un plan de recherche", 'Le travail de terrain'], bonne: 0,
      pourquoi: [r`Étape 1 : on commence par savoir quelle décision l'étude doit éclairer.`, r`C'est l'étape 2. On ne peut pas planifier la recherche sans connaître la problématique.`, r`C'est l'étape 3. On ne collecte rien avant d'avoir une problématique et un plan.`] },
    { id: 'p2', notion: 'processus', enonce: r`Quelle étape vient juste après l'élaboration d'un plan de recherche ?`, choix: ['Le travail de terrain / la collecte des données', 'La préparation et l\'analyse des données', 'La préparation et la présentation du rapport'], bonne: 0,
      pourquoi: [r`Étape 3 : une fois le plan écrit, on va collecter les données.`, r`C'est l'étape 4. On ne peut analyser que des données déjà collectées.`, r`C'est l'étape 5, la dernière.`] },
    { id: 'p3', notion: 'processus', enonce: r`Quelle est la dernière étape du processus ?`, choix: ['La préparation et la présentation du rapport', 'La préparation et l\'analyse des données', 'Le travail de terrain / la collecte des données'], bonne: 0,
      pourquoi: [r`Étape 5 : les résultats sont rédigés et présentés au décideur.`, r`C'est l'étape 4. L'analyse précède le rapport.`, r`C'est l'étape 3, au milieu du processus.`] },
    { id: 'p4', notion: 'processus', enonce: r`Le « processus d'échantillonnage et taille de l'échantillon » appartient à :`, choix: ["l'étape 2, l'élaboration d'un plan de recherche", "l'étape 3, le travail de terrain", "l'étape 1, la définition de la problématique"], bonne: 0,
      pourquoi: [r`C'est un des six blocs de l'étape 2 : on décide qui interroger avant d'aller sur le terrain.`, r`À l'étape 3 on interroge l'échantillon, mais il a été défini avant, dans le plan.`, r`L'étape 1 fixe la problématique et l'objectif de recherche, pas l'échantillon.`] },
    { id: 'p5', notion: 'processus', enonce: r`Dans l'approche scientifique, « comprendre les relations et les causes » correspond à :`, choix: ["l'explication", 'la description', 'la prédiction'], bonne: 0,
      pourquoi: [r`Explication : comprendre les relations et les causes.`, r`La description identifie et décrit le phénomène, sans encore chercher ses causes.`, r`La prédiction anticipe les résultats futurs.`] },
    { id: 'p6', notion: 'processus', enonce: r`Dans l'approche scientifique, « influencer ou gérer le phénomène » correspond :`, choix: ['au contrôle', 'à la prédiction', "à l'explication"], bonne: 0,
      pourquoi: [r`Contrôle : influencer ou gérer le phénomène. C'est la dernière étape clé.`, r`La prédiction anticipe les résultats futurs, elle n'agit pas encore sur le phénomène.`, r`L'explication cherche les relations et les causes.`] },
    { id: 'p7', notion: 'processus', enonce: r`Dans quel ordre le cours présente-t-il les étapes clés de l'approche scientifique ?`, choix: ['Description, explication, prédiction, contrôle', 'Explication, description, contrôle, prédiction', 'Description, prédiction, explication, contrôle'], bonne: 0,
      pourquoi: [r`On décrit le phénomène, on l'explique, on prédit, puis on contrôle.`, r`On ne peut pas expliquer un phénomène avant de l'avoir décrit, et le contrôle vient en dernier.`, r`L'explication vient avant la prédiction : on anticipe mieux ce dont on comprend les causes.`] },
    { id: 'p8', notion: 'processus', enonce: r`Le processus d'étude de marché est défini comme :`, choix: ["le processus de planification, de collecte et d'analyse de données pertinentes pour la prise de décision", 'des informations précédemment collectées à des fins différentes de celles de la recherche actuelle', "la définition de l'information nécessaire et de la manière de l'obtenir"], bonne: 0,
      pourquoi: [r`C'est la définition encadrée sur la diapositive.`, r`C'est la définition des données secondaires.`, r`C'est la définition de l'objectif de recherche.`] },
    { id: 'p9', notion: 'processus', enonce: r`Un groupe d'étudiants diffuse son questionnaire et récupère 100 réponses. À quelle étape du processus est-il ?`, choix: ['Étape 3 : travail de terrain / collecte des données', "Étape 2 : élaboration d'un plan de recherche", 'Étape 4 : préparation et analyse des données'], bonne: 0,
      pourquoi: [r`Récupérer les réponses, c'est collecter les données sur le terrain.`, r`À l'étape 2, on prépare : type de recherche, échantillon, plan d'analyse. Le questionnaire n'est pas encore diffusé.`, r`L'étape 4 commence une fois les réponses récupérées : on prépare la base puis on analyse.`] },
    { id: 'p10', notion: 'processus', enonce: r`Le cours décrit le processus d'étude de marché comme :`, choix: ['une approche de recherche appliquée fondée sur des méthodes scientifiques', "une démarche intuitive fondée sur l'expérience du manager", 'une recherche théorique sans lien avec la décision'], bonne: 0,
      pourquoi: [r`Recherche appliquée, parce qu'elle sert une décision. Méthodes scientifiques, parce qu'elle étudie un phénomène de façon systématique.`, r`C'est l'inverse : l'étude existe pour éviter les opinions non fondées.`, r`Le processus est conçu pour soutenir la prise de décision managériale.`] },
    { id: 'pt1', notion: 'processus', trou: true, enonce: r`Étape 1 du processus d'étude de marché : définition de la ___.`, reponses: [['problématique']],
      pourquoi: r`Les cinq étapes : définition de la problématique, plan de recherche, travail de terrain / collecte, préparation et analyse, rapport.` },
    { id: 'pt2', notion: 'processus', trou: true, enonce: r`Étape 3 du processus : travail de ___ / collecte des données.`, reponses: [['terrain']],
      pourquoi: r`Étape 3 : travail de terrain / collecte des données. Elle suit le plan de recherche et précède l'analyse.` },
    { id: 'pt3', notion: 'processus', trou: true, enonce: r`Les quatre étapes clés de l'approche scientifique : description, explication, ___ et contrôle.`, reponses: [['prédiction']],
      pourquoi: r`Description, explication, prédiction (anticiper les résultats futurs), contrôle.` },
    { id: 'pt4', notion: 'processus', trou: true, enonce: r`Étape 2 : élaboration d'un ___ de recherche. Étape 5 : préparation et présentation du ___.`, reponses: [['plan'], ['rapport']],
      pourquoi: r`Étape 2 : élaboration d'un plan de recherche. Étape 5 : préparation et présentation du rapport.` },
    { id: 'po1', notion: 'processus', ouverte: true, enonce: r`Citez, dans l'ordre, les cinq étapes du processus d'étude de marché.`,
      modele: r`Le processus commence par la définition de la problématique (étape 1), puis l'élaboration d'un plan de recherche (étape 2). Viennent ensuite le travail de terrain, c'est-à-dire la collecte des données (étape 3), puis la préparation et l'analyse des données (étape 4). Il se termine par la préparation et la présentation du rapport (étape 5).`,
      attendu: [r`1. <b>Définition de la problématique</b>.`, r`2. <b>Élaboration d'un plan de recherche</b>.`, r`3. <b>Travail de terrain / collecte des données</b>.`, r`4. <b>Préparation et analyse des données</b>.`, r`5. <b>Préparation et présentation du rapport</b>.`] },
    { id: 'po2', notion: 'processus', ouverte: true, enonce: r`Expliquez pourquoi on dit que le processus d'étude de marché suit une approche scientifique.`,
      modele: r`Le processus d'étude de marché est une approche de recherche appliquée fondée sur des méthodes scientifiques : il implique l'étude systématique d'un phénomène conformément aux principes scientifiques. L'approche scientifique suit des lignes directrices qui garantissent la qualité et la rigueur de la recherche. Elle comprend quatre étapes clés : la description (identifier et décrire le phénomène), l'explication (comprendre les relations et les causes), la prédiction (anticiper les résultats futurs) et le contrôle (influencer ou gérer le phénomène).`,
      attendu: [r`Une <b>recherche appliquée</b> fondée sur des <b>méthodes scientifiques</b> : étude systématique d'un phénomène.`, r`Des lignes directrices qui garantissent la <b>qualité et la rigueur</b>.`, r`Les quatre étapes clés : <b>description, explication, prédiction, contrôle</b>.`] },

    /* ---------------- problematique ---------------- */
    { id: 'pb1', notion: 'problematique', enonce: r`La problématique commerciale est :`, choix: ['le problème auquel est confronté le décideur, la décision que le manager doit prendre', "la définition de l'information nécessaire et de la manière de l'obtenir", 'un document qui présente les objectifs de recherche'], bonne: 0,
      pourquoi: [r`C'est la définition du cours : elle correspond à la décision que le manager doit prendre.`, r`C'est la définition de l'objectif de recherche, qui en découle.`, r`C'est le Research Brief.`] },
    { id: 'pb2', notion: 'problematique', enonce: r`L'objectif de recherche est :`, choix: ["la définition de l'information nécessaire (et la manière de l'obtenir)", 'la décision que le manager doit prendre', 'le rapport présenté à la fin de l\'étude'], bonne: 0,
      pourquoi: [r`C'est la définition du cours. Il peut prendre la forme d'une question de recherche.`, r`La décision à prendre, c'est la problématique commerciale.`, r`Le rapport est l'étape 5. L'objectif de recherche se fixe à l'étape 1.`] },
    { id: 'pb3', notion: 'problematique', enonce: r`Le Research Brief est :`, choix: ["un document qui présente les objectifs de recherche et les informations à recueillir dans le cadre de l'étude", "le rapport final qui présente les résultats de l'étude", 'la liste des questions posées dans le questionnaire'], bonne: 0,
      pourquoi: [r`C'est la définition du cours. Les objectifs y sont énoncés de manière explicite et claire.`, r`Le rapport final est l'étape 5. Le Research Brief s'écrit au début, quand on définit la problématique.`, r`Le questionnaire est un outil de collecte, construit plus tard à partir des objectifs.`] },
    { id: 'pb4', notion: 'problematique', enonce: r`« Notre page Facebook n'est pas visitée par nos clients. » Dans l'exemple du cours, cette phrase est :`, choix: ['le problème commercial', "le problème d'étude de marché", 'la question de recherche'], bonne: 0,
      pourquoi: [r`C'est le problème de l'entreprise, celui auquel le décideur est confronté.`, r`Le problème d'étude de marché associé est « Comprendre la raison pour laquelle les consommateurs ne visitent pas la page ».`, r`La question de recherche est la forme que peut prendre l'objectif de recherche. Ici, l'entreprise constate un problème, elle ne dit pas ce qu'il faut chercher.`] },
    { id: 'pb5', notion: 'problematique', enonce: r`« Comprendre la raison pour laquelle les consommateurs ne visitent pas la page » est :`, choix: ["un problème d'étude de marché, c'est-à-dire un objectif de recherche", 'une problématique commerciale', 'une donnée secondaire'], bonne: 0,
      pourquoi: [r`La phrase définit l'information à obtenir : c'est le côté « étude ».`, r`La problématique commerciale correspondante est « Notre page Facebook n'est pas visitée par nos clients ».`, r`Une donnée secondaire est une information déjà collectée. Ici, on énonce ce qu'on veut apprendre.`] },
    { id: 'pb6', notion: 'problematique', enonce: r`Quel lien le cours établit-il entre l'objectif de recherche et la problématique commerciale ?`, choix: ["L'objectif de recherche dépend de la problématique commerciale", "La problématique commerciale dépend de l'objectif de recherche", "Ils se définissent indépendamment l'un de l'autre"], bonne: 0,
      pourquoi: [r`On part de la décision à prendre, puis on en déduit l'information nécessaire.`, r`Sens inversé : la décision à prendre vient en premier, l'information à chercher en découle.`, r`La diapositive dit le contraire : l'un dépend de l'autre.`] },
    { id: 'pb7', notion: 'problematique', enonce: r`Lequel de ces moyens ne figure PAS parmi ceux que le cours propose pour mieux définir un objectif de recherche ?`, choix: ["Lancer tout de suite un questionnaire auprès d'un grand échantillon", 'Interroger des experts du secteur', 'Analyser la littérature existante sur le sujet et les sujets connexes'], bonne: 0,
      pourquoi: [r`Le questionnaire vient après : on ne collecte pas de données primaires avant d'avoir un objectif clair.`, r`C'est le deuxième moyen cité par le cours.`, r`C'est le quatrième moyen cité par le cours.`] },
    { id: 'pb8', notion: 'problematique', enonce: r`Problématique business : « Comment les plateformes de livraison de repas peuvent-elles augmenter la fréquence d'utilisation et la fidélité des étudiants ? » Lequel de ces énoncés est un objectif de recherche ?`, choix: ['Savoir quand, comment et pourquoi les étudiants utilisent les services de livraison de repas', 'Baisser les frais de livraison pour les étudiants', 'Augmenter la fidélité des étudiants'], bonne: 0,
      pourquoi: [r`Il définit l'information nécessaire. C'est d'ailleurs le sujet d'étude donné dans le travail de groupe.`, r`C'est une action possible de l'entreprise, donc une décision, pas une information à obtenir.`, r`C'est le but commercial lui-même, déjà contenu dans la problématique.`] },
    { id: 'pb9', notion: 'problematique', enonce: r`L'objectif de recherche peut prendre la forme :`, choix: ["d'une question, appelée question de recherche", "d'une décision commerciale", "d'un échantillon"], bonne: 0,
      pourquoi: [r`« Elle peut prendre la forme d'une question, c'est-à-dire une question de recherche. »`, r`La décision est du côté de la problématique commerciale.`, r`L'échantillon se définit à l'étape 2, une fois l'objectif fixé.`] },
    { id: 'pbt1', notion: 'problematique', trou: true, enonce: r`La problématique commerciale correspond à la ___ que le manager doit prendre.`, reponses: [['décision']],
      pourquoi: r`Problématique commerciale : le problème auquel est confronté le décideur. Il correspond à la décision que le manager doit prendre.` },
    { id: 'pbt2', notion: 'problematique', trou: true, enonce: r`Les objectifs de recherche doivent être énoncés de manière explicite et claire dans un document appelé le ___.`, reponses: [['Research Brief', 'brief', 'brief de recherche']],
      pourquoi: r`Research Brief : un document qui présente les objectifs de recherche et les informations à recueillir dans le cadre de l'étude de marché.` },
    { id: 'pbt3', notion: 'problematique', trou: true, enonce: r`L'objectif de recherche est la définition de l'___ nécessaire et de la manière de l'obtenir.`, reponses: [['information', 'informations']],
      pourquoi: r`Objectif de recherche : la définition de l'information nécessaire (et la manière de l'obtenir).` },
    { id: 'pbt4', notion: 'problematique', trou: true, enonce: r`L'objectif de recherche dépend de la ___ commerciale.`, reponses: [['problématique']],
      pourquoi: r`Diapositive de l'étape 1 : l'objectif de recherche dépend de la problématique commerciale.` },
    { id: 'pbo1', notion: 'problematique', ouverte: true, enonce: r`Quelle différence y a-t-il entre la problématique commerciale et l'objectif de recherche ? Illustrez avec un exemple.`,
      modele: r`La problématique commerciale est le problème auquel est confronté le décideur : elle correspond à la décision que le manager doit prendre. L'objectif de recherche est la définition de l'information nécessaire et de la manière de l'obtenir ; il peut prendre la forme d'une question de recherche, et il dépend de la problématique commerciale. Exemple du cours : le problème commercial « Notre page Facebook n'est pas visitée par nos clients » conduit à l'objectif « Comprendre la raison pour laquelle les consommateurs ne visitent pas la page ».`,
      attendu: [r`Problématique commerciale : le problème du décideur, la <b>décision</b> à prendre.`, r`Objectif de recherche : l'<b>information nécessaire</b> et la manière de l'obtenir (question de recherche).`, r`L'objectif <b>dépend de</b> la problématique.`, r`Un exemple où les deux sont bien distingués.`] },
    { id: 'pbo2', notion: 'problematique', ouverte: true, enonce: r`Qu'est-ce qu'un Research Brief, et comment peut-on mieux définir les objectifs de recherche qu'il contient ?`,
      modele: r`Le Research Brief est un document qui présente les objectifs de recherche et les informations à recueillir dans le cadre de l'étude de marché. Les objectifs doivent y être énoncés de manière explicite et claire. Pour mieux les définir, on peut échanger avec les décideurs, interroger des experts du secteur, utiliser des données secondaires et analyser la littérature existante sur le sujet et les sujets connexes.`,
      attendu: [r`Un <b>document</b> qui présente les objectifs de recherche et les informations à recueillir.`, r`Des objectifs énoncés de manière <b>explicite et claire</b>.`, r`Les moyens : décideurs, experts du secteur, données secondaires, littérature existante.`] },

    /* ---------------- donnees ---------------- */
    { id: 'dn1', notion: 'donnees', enonce: r`Les données secondaires sont :`, choix: ['des informations précédemment collectées à des fins différentes de celles de la recherche actuelle', 'des données collectées pour la première fois, spécifiquement pour la problématique étudiée', 'des données de moindre qualité que les données primaires'], bonne: 0,
      pourquoi: [r`C'est la définition du cours : elles existent déjà et ont été collectées pour autre chose.`, r`C'est la définition des données primaires.`, r`« Secondaire » ne parle pas de qualité. Le mot dit seulement que les données ont été collectées avant, dans un autre but.`] },
    { id: 'dn2', notion: 'donnees', enonce: r`Les données primaires sont :`, choix: ['des données collectées pour la première fois, spécifiquement destinées à traiter la problématique de recherche étudiée', 'des informations précédemment collectées à des fins différentes', "les données les plus anciennes dont dispose l'entreprise"], bonne: 0,
      pourquoi: [r`C'est la définition du cours.`, r`C'est la définition des données secondaires.`, r`C'est l'inverse : les données primaires sont nouvelles, collectées pour l'étude en cours.`] },
    { id: 'dn3', notion: 'donnees', enonce: r`Une entreprise consulte une étude XERFI sur son secteur. Elle utilise :`, choix: ['des données secondaires, de source externe', 'des données secondaires, de source interne', 'des données primaires'], bonne: 0,
      pourquoi: [r`L'étude existe déjà (secondaire) et vient de l'extérieur de l'entreprise (externe).`, r`Une source interne vient de l'entreprise elle-même : données clients, chiffres de vente.`, r`Des données primaires seraient collectées par l'entreprise, pour la première fois, pour sa propre problématique.`] },
    { id: 'dn4', notion: 'donnees', enonce: r`Les chiffres de vente de l'entreprise, organisés par zone, produit et année, sont :`, choix: ['une source interne de données secondaires', 'des données primaires', 'une source externe de données secondaires'], bonne: 0,
      pourquoi: [r`Ils viennent de l'entreprise (interne) et ont été enregistrés avant l'étude, pour autre chose (secondaires).`, r`Piège classique : « interne » ne veut pas dire « primaire ». Ces chiffres n'ont pas été collectés pour l'étude en cours.`, r`Une source externe vient de l'extérieur : INSEE, Statista, médias, concurrents.`] },
    { id: 'dn5', notion: 'donnees', enonce: r`Pour son projet, un groupe d'étudiants rédige un questionnaire et recueille 100 réponses. Ces réponses sont :`, choix: ['des données primaires', 'des données secondaires, de source interne', 'des données secondaires, de source externe'], bonne: 0,
      pourquoi: [r`Elles sont collectées pour la première fois, spécifiquement pour la problématique du projet.`, r`Des données secondaires existeraient déjà avant le projet. Ici, le groupe les crée.`, r`Une source externe serait par exemple un rapport Statista ou un article de presse.`] },
    { id: 'dn6', notion: 'donnees', enonce: r`Lequel de ces éléments est un inconvénient des données secondaires ?`, choix: ['Elles peuvent être obsolètes', 'Elles sont chronophages', 'Elles sont généralement coûteuses'], bonne: 0,
      pourquoi: [r`Collectées avant l'étude, elles peuvent être dépassées. L'autre inconvénient : pas entièrement pertinentes.`, r`« Chronophages » décrit les données primaires. Les données secondaires sont rapidement obtenues.`, r`Ce sont les données primaires qui coûtent cher. Les données secondaires sont relativement peu coûteuses.`] },
    { id: 'dn7', notion: 'donnees', enonce: r`Lequel de ces éléments est un avantage des données secondaires ?`, choix: ['Elles sont rapidement obtenues', 'Elles sont parfaitement adaptées à la problématique étudiée', 'Elles sont toujours à jour'], bonne: 0,
      pourquoi: [r`Avec « facilement accessibles » et « relativement peu coûteuses », c'est un des avantages du cours.`, r`C'est l'inverse : elles ne sont pas entièrement pertinentes, puisqu'elles ont été collectées pour autre chose.`, r`C'est l'inverse : elles peuvent être obsolètes.`] },
    { id: 'dn8', notion: 'donnees', enonce: r`Quand faut-il utiliser des données primaires ?`, choix: ["Lorsque les données secondaires n'apportent pas de réponses à la problématique commerciale", 'Toujours en premier, avant toute autre recherche', 'Quand on manque de temps et de budget'], bonne: 0,
      pourquoi: [r`C'est la règle du cours : on regarde d'abord ce qui existe, puis on collecte si ça ne suffit pas.`, r`On commence par les données secondaires : elles aident à affiner le problème et influencent le plan de recherche.`, r`C'est l'inverse : les données primaires sont chronophages et généralement coûteuses.`] },
    { id: 'dn9', notion: 'donnees', enonce: r`Que dit le cours sur l'IA et les données secondaires ?`, choix: ['Elle peut en fournir rapidement, mais leurs sources et leur fiabilité doivent être soigneusement évaluées', 'Elle fournit des données primaires fiables', 'Elle ne peut fournir aucune donnée secondaire'], bonne: 0,
      pourquoi: [r`C'est l'avertissement écrit en rouge sur la diapositive des sources.`, r`L'IA restitue des informations existantes : ce ne sont pas des données primaires, et leur fiabilité n'est pas garantie.`, r`Le cours dit le contraire : elle peut en fournir rapidement. Le problème est la vérification.`] },
    { id: 'dn10', notion: 'donnees', enonce: r`Les avis laissés par des utilisateurs sur les réseaux sociaux, que l'entreprise consulte pour son étude, sont rangés par le cours dans :`, choix: ['les sources externes de données secondaires', 'les sources internes de données secondaires', 'les données primaires'], bonne: 0,
      pourquoi: [r`Les contenus générés par les utilisateurs (réseaux sociaux, avis…) figurent dans la liste des sources externes.`, r`Les sources internes du cours sont les données clients (sociodémographiques, fidélité, réclamations…) et les chiffres de vente de l'entreprise.`, r`Ces avis existent déjà et n'ont pas été collectés pour l'étude.`] },
    { id: 'dn11', notion: 'donnees', enonce: r`Comment le cours qualifie-t-il les données primaires ?`, choix: ['Chronophages et généralement coûteuses', 'Facilement accessibles et peu coûteuses', 'Pas entièrement pertinentes'], bonne: 0,
      pourquoi: [r`Il faut les collecter soi-même : cela prend du temps et de l'argent.`, r`Ce sont des avantages des données secondaires.`, r`C'est un inconvénient des données secondaires. Les données primaires sont collectées exprès pour la problématique.`] },
    { id: 'dn12', notion: 'donnees', enonce: r`Laquelle de ces affirmations ne figure PAS sur la diapositive « L'importance des données secondaires » ?`, choix: ['Elles remplacent toujours les données primaires', 'Elles aident à affiner le problème de recherche', 'Elles influencent votre plan de recherche'], bonne: 0,
      pourquoi: [r`Le cours dit l'inverse : on utilise des données primaires lorsque les données secondaires n'apportent pas de réponses à la problématique commerciale.`, r`C'est le premier point de la diapositive.`, r`C'est le deuxième point de la diapositive.`] },
    { id: 'dn13', notion: 'donnees', enonce: r`Le cours écrit que l'utilisation des données secondaires « détermine votre approche ». Quel exemple d'approche donne-t-il ?`, choix: ['La théorie ancrée', 'Le recensement', "L'échantillon boule de neige"], bonne: 0,
      pourquoi: [r`« L'utilisation des données secondaires détermine votre approche (par exemple, la théorie ancrée). »`, r`Le recensement est une étude qui porte sur l'ensemble de la population. Il n'est pas cité sur cette diapositive.`, r`La boule de neige est une technique d'échantillonnage non probabiliste. Elle n'est pas citée sur cette diapositive.`] },
    { id: 'dn14', notion: 'donnees', enonce: r`D'après la diapositive sur les données primaires, certaines entreprises disposent de leur propre service de recherche. Les autres font appel :`, choix: ["à des services syndiqués proposés par des instituts d'études de marché", "à l'INSEE et aux autres institutions publiques", 'aux associations professionnelles'], bonne: 0,
      pourquoi: [r`C'est la phrase du cours : d'autres font appel à des services syndiqués proposés par des instituts d'études de marché.`, r`L'INSEE est une source externe de données secondaires, pas un prestataire qui collecte des données primaires pour l'entreprise.`, r`Les associations professionnelles sont une source externe de données secondaires.`] },
    { id: 'dnt1', notion: 'donnees', trou: true, enonce: r`Des informations précédemment collectées à des fins différentes de celles de la recherche actuelle sont des données ___.`, reponses: [['secondaires', 'secondaire']],
      pourquoi: r`Données secondaires : elles existent déjà. Les données primaires sont collectées pour la première fois, spécifiquement pour l'étude.` },
    { id: 'dnt2', notion: 'donnees', trou: true, enonce: r`Des données collectées pour la première fois, spécifiquement pour traiter la problématique de recherche étudiée, sont des données ___.`, reponses: [['primaires', 'primaire']],
      pourquoi: r`Données primaires : collectées pour la première fois, spécifiquement destinées à traiter la problématique de recherche étudiée.` },
    { id: 'dnt3', notion: 'donnees', trou: true, enonce: r`Case à remplir. Chiffres de vente et données clients de l'entreprise : sources ___ de données secondaires.`, reponses: [['internes', 'interne']],
      pourquoi: r`Sources internes : données clients et chiffres de vente. Sources externes : INSEE, Statista, XERFI, médias, concurrents…` },
    { id: 'dnt4', notion: 'donnees', trou: true, enonce: r`Deux inconvénients des données secondaires : elles ne sont pas entièrement pertinentes et elles peuvent être ___.`, reponses: [['obsolètes', 'obsolète', 'dépassées', 'périmées', 'anciennes']],
      pourquoi: r`Inconvénients des données secondaires : pas entièrement pertinentes, peuvent être obsolètes.` },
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
    { id: 'r2', notion: 'recherche', enonce: r`La recherche descriptive met l'accent sur :`, choix: ["la fréquence à laquelle un phénomène se produit et l'existence d'une relation entre deux variables", "l'obtention d'idées et de perspectives", 'la détermination des relations de cause à effet'], bonne: 0,
      pourquoi: [r`Deux choses : combien de fois, et y a-t-il un lien entre deux variables.`, r`C'est le plan de recherche qualitative.`, r`C'est la recherche causale. La descriptive constate une relation, elle ne prouve pas une cause.`] },
    { id: 'r3', notion: 'recherche', enonce: r`Quel type de recherche a pour objectif de comprendre le « POURQUOI » ?`, choix: ['La recherche causale', 'La recherche qualitative', 'La recherche descriptive'], bonne: 0,
      pourquoi: [r`Causale : identifier une relation de cause à effet, donc le « POURQUOI ».`, r`Piège : dans ce cours, la recherche qualitative vise le « QUOI ».`, r`La recherche descriptive vise le « COMMENT ».`] },
    { id: 'r4', notion: 'recherche', enonce: r`Quel type de recherche a pour objectif de comprendre le « QUOI » ?`, choix: ['La recherche qualitative', 'La recherche descriptive', 'La recherche causale'], bonne: 0,
      pourquoi: [r`Qualitative : comprendre un phénomène (nouveau), donc d'abord de quoi il s'agit.`, r`La recherche descriptive vise le « COMMENT ».`, r`La recherche causale vise le « POURQUOI ».`] },
    { id: 'r5', notion: 'recherche', enonce: r`La recherche descriptive est :`, choix: ['une recherche quantitative', 'une recherche qualitative', 'une analyse de données secondaires'], bonne: 0,
      pourquoi: [r`Approche quantitative visant à quantifier et décrire un phénomène. Avec la causale, elle forme la recherche quantitative.`, r`Piège : « décrire » fait penser à des mots, mais ici on décrit avec des chiffres.`, r`Dans l'arbre du cours, les données descriptives sont une branche des données primaires quantitatives.`] },
    { id: 'r6', notion: 'recherche', enonce: r`On connaît peu, voire pas du tout, un sujet et on veut collecter de nouvelles idées. Quel type de recherche ?`, choix: ['Qualitative', 'Descriptive', 'Causale'], bonne: 0,
      pourquoi: [r`« Connaissance faible ou inexistante du sujet // collecte de nouvelles idées » : c'est la ligne du qualitatif.`, r`La descriptive suppose une connaissance approfondie du sujet, qui permet de poser une hypothèse.`, r`La causale suppose aussi une connaissance approfondie et une hypothèse à tester.`] },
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
    { id: 'r13', notion: 'recherche', enonce: r`Une étude montre que les clients les plus jeunes achètent plus souvent en ligne. Elle a été menée par questionnaire, sans expérience. Que peut-on dire ?`, choix: ["C'est une recherche descriptive : elle montre l'existence d'une relation entre deux variables", "C'est une recherche causale : elle prouve que l'âge cause l'achat en ligne", "C'est une recherche qualitative : elle apporte de nouvelles idées"], bonne: 0,
      pourquoi: [r`La descriptive détermine une fréquence et l'existence d'une relation entre deux variables (ici l'âge et l'achat en ligne).`, r`Sans plan expérimental ni conditions contrôlées, on ne peut pas conclure à une relation de cause à effet.`, r`L'étude mesure avec des chiffres : c'est du quantitatif.`] },
    { id: 'rt1', notion: 'recherche', trou: true, enonce: r`La recherche qualitative est la première phase, dite ___ : elle offre des pistes qui seront approfondies par des études quantitatives.`, reponses: [['exploratoire']],
      pourquoi: r`Qualitative : première phase, exploratoire. Descriptive : 2e phase. Causale : phase conclusive.` },
    { id: 'rt2', notion: 'recherche', trou: true, enonce: r`Qualitative : comprendre le « QUOI ». Descriptive : comprendre le « ___ ». Causale : comprendre le « ___ ».`, reponses: [['comment'], ['pourquoi']],
      pourquoi: r`Quoi (qualitative), comment (descriptive), pourquoi (causale).` },
    { id: 'rt3', notion: 'recherche', trou: true, enonce: r`La recherche ___ met l'accent sur la détermination des relations de cause à effet.`, reponses: [['causale']],
      pourquoi: r`Recherche causale : relations de cause à effet, avec un plan expérimental.` },
    { id: 'rt4', notion: 'recherche', trou: true, enonce: r`La recherche descriptive et la recherche causale forment ensemble la recherche ___.`, reponses: [['quantitative']],
      pourquoi: r`Le plan de recherche quantitative se divise en recherche descriptive et recherche causale.` },
    { id: 'rt5', notion: 'recherche', trou: true, enonce: r`La recherche causale est la phase ___ : elle teste des hypothèses dans des conditions contrôlées.`, reponses: [['conclusive']],
      pourquoi: r`Causale : phase conclusive, test d'hypothèses dans des conditions contrôlées.` },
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
    { id: 'e1', notion: 'echantillon', enonce: r`Une étude de recherche est généralement menée :`, choix: ["sur un échantillon, plutôt que sur l'ensemble de la population d'intérêt", "sur l'ensemble de la population d'intérêt", "uniquement sur les clients les plus fidèles de l'entreprise"], bonne: 0,
      pourquoi: [r`C'est la première phrase du cours sur l'échantillonnage.`, r`Étudier toute la population est un cas particulier, le recensement.`, r`Ne prendre que les clients fidèles ne représenterait pas la population d'intérêt.`] },
    { id: 'e2', notion: 'echantillon', enonce: r`Quand l'étude porte sur l'ensemble de la population, on parle :`, choix: ['de recensement', "d'échantillon stratifié", "d'échantillonnage probabiliste"], bonne: 0,
      pourquoi: [r`Recensement : toute la population est étudiée.`, r`Un échantillon stratifié reste un échantillon : une partie seulement de la population.`, r`L'échantillonnage probabiliste tire au hasard une partie de la population.`] },
    { id: 'e3', notion: 'echantillon', enonce: r`Quelle est l'idée sous-jacente de l'échantillonnage ?`, choix: ["Les données collectées auprès d'un groupe restreint peuvent être généralisées à l'ensemble de la population", 'Il faut interroger toute la population pour obtenir des données fiables', "Plus l'échantillon est accessible, plus les résultats sont précis"], bonne: 0,
      pourquoi: [r`C'est la phrase mise en avant sur la diapositive.`, r`C'est le contraire de l'échantillonnage : un échantillon correctement sélectionné suffit.`, r`L'accessibilité caractérise l'échantillon de convenance, elle ne garantit pas la précision.`] },
    { id: 'e4', notion: 'echantillon', enonce: r`Pourquoi peut-on généraliser les résultats d'un échantillon à la population ?`, choix: ['Parce que les individus partageant des caractéristiques clés sont susceptibles d\'adopter des attitudes, opinions et comportements similaires', 'Parce que tous les individus d\'une population pensent la même chose', "Parce qu'un échantillon contient toujours la majorité de la population"], bonne: 0,
      pourquoi: [r`Niveau d'éducation, lieu de résidence, âge, revenu : des profils proches se comportent de façon proche.`, r`Faux : les individus diffèrent. C'est le partage de caractéristiques clés qui rapproche leurs comportements.`, r`Un échantillon est un groupe relativement restreint, souvent bien plus petit que la population.`] },
    { id: 'e5', notion: 'echantillon', enonce: r`Dans un échantillonnage probabiliste :`, choix: ["chaque individu de la population a une probabilité égale d'être sélectionné", 'les individus sont choisis selon le jugement personnel du chercheur', 'les individus sont choisis parce qu\'ils sont accessibles'], bonne: 0,
      pourquoi: [r`Probabilité égale, sélection indépendante, procédure aléatoire.`, r`Le jugement du chercheur caractérise le non probabiliste.`, r`L'accessibilité caractérise le non probabiliste.`] },
    { id: 'e6', notion: 'echantillon', enonce: r`Dans un échantillonnage non probabiliste, les membres de l'échantillon sont choisis :`, choix: ['en fonction de leur accessibilité ou du jugement personnel du chercheur', 'selon une procédure aléatoire', 'indépendamment les uns des autres, avec une probabilité égale'], bonne: 0,
      pourquoi: [r`C'est la définition du cours : la sélection ne repose pas sur une procédure aléatoire.`, r`La procédure aléatoire définit le probabiliste.`, r`Probabilité égale et indépendance définissent le probabiliste.`] },
    { id: 'e7', notion: 'echantillon', enonce: r`Une banque veut connaître la satisfaction de ses clients. Elle en interroge 300. L'ensemble de tous les clients de la banque est :`, choix: ["la population d'intérêt", "l'échantillon", 'le recensement'], bonne: 0,
      pourquoi: [r`« Tous les clients d'une entreprise » est l'exemple de population d'intérêt donné par le cours.`, r`L'échantillon, ce sont les 300 clients interrogés.`, r`Il y aurait recensement si la banque interrogeait tous ses clients. Ce mot désigne un type d'étude, pas un groupe.`] },
    { id: 'e8', notion: 'echantillon', enonce: r`Un chercheur choisit lui-même les personnes à interroger, parce qu'il estime qu'elles connaissent bien le sujet. Son échantillonnage est :`, choix: ['non probabiliste', 'probabiliste', 'un recensement'], bonne: 0,
      pourquoi: [r`La sélection repose sur le jugement personnel du chercheur, pas sur une procédure aléatoire.`, r`Il faudrait un tirage au sort où chaque individu a une probabilité égale d'être sélectionné.`, r`Un recensement interroge toute la population. Ici le chercheur ne retient que quelques personnes.`] },
    { id: 'e9', notion: 'echantillon', enonce: r`À quelle étape du processus d'étude de marché décide-t-on de l'échantillonnage ?`, choix: ["À l'étape 2, l'élaboration d'un plan de recherche", "À l'étape 3, le travail de terrain", "À l'étape 4, la préparation et l'analyse des données"], bonne: 0,
      pourquoi: [r`« Processus d'échantillonnage et taille de l'échantillon » est un bloc de l'étape 2.`, r`À l'étape 3, on interroge l'échantillon déjà défini.`, r`À l'étape 4, les données sont déjà collectées.`] },
    { id: 'e10', notion: 'echantillon', enonce: r`Laquelle de ces caractéristiques le cours cite-t-il comme « caractéristique clé » partagée par des individus ?`, choix: ["Le niveau d'éducation", "L'accessibilité pour le chercheur", 'Le jugement personnel du chercheur'], bonne: 0,
      pourquoi: [r`Le cours cite le niveau d'éducation, le lieu de résidence, l'âge et le revenu.`, r`L'accessibilité est un critère de sélection de l'échantillonnage non probabiliste, pas une caractéristique des individus qui explique leurs comportements.`, r`Le jugement du chercheur est un critère de sélection de l'échantillonnage non probabiliste. Les caractéristiques clés décrivent les individus : éducation, résidence, âge, revenu.`] },
    { id: 'et1', notion: 'echantillon', trou: true, enonce: r`Quand l'étude porte sur l'ensemble de la population, on parle de ___.`, reponses: [['recensement']],
      pourquoi: r`Recensement : l'étude porte sur l'ensemble de la population, et non sur un échantillon.` },
    { id: 'et2', notion: 'echantillon', trou: true, enonce: r`Une étude de recherche est généralement menée sur un ___, plutôt que sur l'ensemble de la population d'intérêt.`, reponses: [['échantillon']],
      pourquoi: r`On étudie un groupe relativement restreint d'individus, l'échantillon, puis on généralise à la population.` },
    { id: 'et3', notion: 'echantillon', trou: true, enonce: r`Dans un échantillonnage ___, chaque individu de la population a une probabilité égale d'être sélectionné.`, reponses: [['probabiliste']],
      pourquoi: r`Probabiliste : probabilité égale, sélection indépendante, procédure aléatoire.` },
    { id: 'et4', notion: 'echantillon', trou: true, enonce: r`Dans un échantillonnage non probabiliste, les membres sont choisis en fonction de leur accessibilité ou du ___ personnel du chercheur.`, reponses: [['jugement']],
      pourquoi: r`Non probabiliste : sélection selon l'accessibilité ou le jugement personnel du chercheur, sans procédure aléatoire.` },
    { id: 'eo1', notion: 'echantillon', ouverte: true, enonce: r`Qu'est-ce qu'un échantillon, qu'est-ce qu'un recensement, et pourquoi peut-on se contenter d'un échantillon ?`,
      modele: r`Une étude de recherche est généralement menée sur un échantillon, c'est-à-dire un groupe relativement restreint d'individus, plutôt que sur l'ensemble de la population d'intérêt. Quand l'étude porte sur toute la population, on parle de recensement. On peut se contenter d'un échantillon parce que les données collectées auprès de ce groupe peuvent être généralisées à l'ensemble de la population : les individus partageant des caractéristiques clés (niveau d'éducation, lieu de résidence, âge, revenu) sont susceptibles d'adopter des attitudes, opinions et comportements similaires. Il faut pour cela que l'échantillon soit correctement sélectionné.`,
      attendu: [r`Échantillon : un <b>groupe restreint</b>, une partie de la <b>population d'intérêt</b>.`, r`Recensement : l'étude porte sur <b>l'ensemble de la population</b>.`, r`Les résultats peuvent être <b>généralisés</b> à la population.`, r`Raison : des <b>caractéristiques clés</b> partagées entraînent des attitudes, opinions et comportements similaires.`] },
    { id: 'eo2', notion: 'echantillon', ouverte: true, enonce: r`Quelle différence y a-t-il entre une technique d'échantillonnage probabiliste et une technique non probabiliste ?`,
      modele: r`Dans une technique probabiliste, chaque individu de la population a une probabilité égale d'être sélectionné : chacun est sélectionné indépendamment des autres et l'échantillon est constitué selon une procédure aléatoire. Dans une technique non probabiliste, la sélection ne repose pas sur une procédure aléatoire : les membres de l'échantillon sont choisis en fonction de leur accessibilité ou du jugement personnel du chercheur. L'aléatoire simple et l'échantillon stratifié sont probabilistes ; l'échantillon de convenance et l'échantillon boule de neige sont non probabilistes.`,
      attendu: [r`Probabiliste : <b>probabilité égale</b> d'être sélectionné, <b>procédure aléatoire</b>, sélection indépendante.`, r`Non probabiliste : <b>pas de procédure aléatoire</b>.`, r`Non probabiliste : choix selon l'<b>accessibilité</b> ou le <b>jugement personnel du chercheur</b>.`] },

    /* ---------------- techniques ---------------- */
    { id: 't1', notion: 'techniques', enonce: r`Un institut tire au sort 500 noms dans la liste complète des clients d'une enseigne, comme on tire les boules du loto. Quelle technique ?`, choix: ['Aléatoire simple', 'Échantillon stratifié', 'Échantillon de convenance'], bonne: 0,
      pourquoi: [r`Un tirage au sort direct dans toute la population : c'est l'image du loto du cours.`, r`Il faudrait d'abord découper les clients en strates, puis sélectionner dans chacune.`, r`La convenance prend les personnes facilement accessibles, sans tirage au sort.`] },
    { id: 't2', notion: 'techniques', enonce: r`On range les clients en trois groupes d'âge, puis on sélectionne des clients dans chacun des trois groupes. Quelle technique ?`, choix: ['Échantillon stratifié', 'Aléatoire simple', 'Échantillon boule de neige'], bonne: 0,
      pourquoi: [r`Les groupes sont des strates, et on prend des éléments dans chaque strate.`, r`L'aléatoire simple tire directement dans toute la population, sans former de groupes.`, r`La boule de neige recrute par recommandation en chaîne.`] },
    { id: 't3', notion: 'techniques', enonce: r`Une étudiante interroge les passants à la sortie d'un centre commercial. Quelle technique ?`, choix: ['Échantillon de convenance', 'Aléatoire simple', 'Échantillon stratifié'], bonne: 0,
      pourquoi: [r`Les passants se trouvent au bon endroit au bon moment. Les entretiens en centre commercial sont un exemple du cours.`, r`Les passants ne sont pas tirés au sort dans toute la population : seuls ceux qui passent là ont une chance d'être interrogés.`, r`Aucune strate n'est formée.`] },
    { id: 't4', notion: 'techniques', enonce: r`« Des sujets supplémentaires sont recrutés par recommandation en chaîne. » Cette phrase décrit :`, choix: ["l'échantillon boule de neige", "l'échantillon de convenance", "l'échantillon stratifié"], bonne: 0,
      pourquoi: [r`Les sources de données primaires désignent d'autres sources potentielles.`, r`La convenance repose sur l'accessibilité, pas sur les recommandations des répondants.`, r`Le stratifié repose sur des strates.`] },
    { id: 't5', notion: 'techniques', enonce: r`Laquelle de ces techniques est probabiliste ?`, choix: ["L'échantillon stratifié", "L'échantillon de convenance", "L'échantillon boule de neige"], bonne: 0,
      pourquoi: [r`Le cours présente deux techniques probabilistes : l'aléatoire simple et le stratifié.`, r`Non probabiliste : on prend les individus facilement accessibles.`, r`Non probabiliste : on recrute par recommandation.`] },
    { id: 't6', notion: 'techniques', enonce: r`Laquelle de ces techniques est non probabiliste ?`, choix: ["L'échantillon boule de neige", "L'aléatoire simple", "L'échantillon stratifié"], bonne: 0,
      pourquoi: [r`Avec l'échantillon de convenance, c'est une des deux techniques non probabilistes du cours.`, r`Probabiliste : tirage au sort dans toute la population.`, r`Probabiliste : la diapositive s'intitule « Probabiliste : Échantillon stratifié ».`] },
    { id: 't7', notion: 'techniques', enonce: r`Un étudiant publie son questionnaire sous forme de sondage sur sa page Facebook. Quelle technique ?`, choix: ['Échantillon de convenance', 'Aléatoire simple', 'Recensement'], bonne: 0,
      pourquoi: [r`Les sondages Facebook sont un des quatre exemples de convenance du cours.`, r`Seuls ses contacts voient le sondage : tous les individus de la population n'ont pas une probabilité égale d'être sélectionnés.`, r`Un recensement interrogerait toute la population d'intérêt.`] },
    { id: 't8', notion: 'techniques', enonce: r`Dans un échantillon de convenance, les individus sont sélectionnés :`, choix: ["parce qu'ils sont facilement accessibles pour le chercheur ou qu'ils se trouvent au bon endroit au bon moment", "parce qu'ils ont été tirés au sort", "parce qu'un autre répondant les a désignés"], bonne: 0,
      pourquoi: [r`C'est la définition du cours.`, r`Le tirage au sort définit les techniques probabilistes.`, r`La désignation par un répondant définit la boule de neige.`] },
    { id: 't9', notion: 'techniques', enonce: r`Parmi ces exemples, lequel le cours range-t-il dans l'échantillon de convenance ?`, choix: ['Les enquêtes par courrier', 'Le tirage façon loto', 'Le recrutement par recommandation en chaîne'], bonne: 0,
      pourquoi: [r`Avec les échantillons d'étudiants, les entretiens en centre commercial et les sondages Facebook.`, r`Le loto illustre l'aléatoire simple.`, r`C'est l'échantillon boule de neige.`] },
    { id: 't10', notion: 'techniques', enonce: r`Dans l'exemple du cours, une population de 19 éléments est rangée en 3 strates, et l'échantillon compte 6 éléments. Ces 6 éléments :`, choix: ['proviennent des trois strates', "proviennent tous d'une seule strate", 'ont été désignés par les autres éléments'], bonne: 0,
      pourquoi: [r`Sur le schéma, des flèches partent de chaque strate vers l'échantillon : les trois sont présentes.`, r`Ce serait contraire au principe : on sélectionne dans chaque strate.`, r`La désignation par d'autres est le principe de la boule de neige.`] },
    { id: 't11', notion: 'techniques', enonce: r`Un professeur fait remplir un questionnaire aux étudiants de sa propre classe pour une étude sur « les jeunes ». Quelle technique ?`, choix: ['Échantillon de convenance', 'Échantillon stratifié', 'Aléatoire simple'], bonne: 0,
      pourquoi: [r`Les échantillons d'étudiants sont un exemple du cours : ils sont facilement accessibles pour le chercheur.`, r`Aucune strate n'a été définie dans la population des jeunes.`, r`Les autres jeunes n'avaient aucune chance d'être sélectionnés : ce n'est pas un tirage au sort dans la population.`] },
    { id: 'tt1', notion: 'techniques', trou: true, enonce: r`Recruter des sujets supplémentaires par recommandation en chaîne : c'est l'échantillon ___.`, reponses: [['boule de neige', 'en boule de neige', 'snowball']],
      pourquoi: r`Boule de neige : les sources de données primaires désignent d'autres sources potentielles.` },
    { id: 'tt2', notion: 'techniques', trou: true, enonce: r`Des individus sélectionnés parce qu'ils sont facilement accessibles pour le chercheur forment un échantillon de ___.`, reponses: [['convenance', 'commodité']],
      pourquoi: r`Échantillon de convenance : individus facilement accessibles ou présents au bon endroit au bon moment.` },
    { id: 'tt3', notion: 'techniques', trou: true, enonce: r`Les deux techniques probabilistes du cours sont l'aléatoire simple et l'échantillon ___.`, reponses: [['stratifié']],
      pourquoi: r`Probabilistes : aléatoire simple et stratifié. Non probabilistes : convenance et boule de neige.` },
    { id: 'tt4', notion: 'techniques', trou: true, enonce: r`L'échantillon stratifié commence par ranger la population en ___.`, reponses: [['strates', 'strate']],
      pourquoi: r`Stratifié : on forme des strates, puis on sélectionne des éléments dans chaque strate.` },
    { id: 'to1', notion: 'techniques', ouverte: true, enonce: r`Présentez les quatre techniques d'échantillonnage vues en cours, en les classant en deux familles.`,
      modele: r`Deux techniques sont probabilistes : l'aléatoire simple, où les individus sont tirés au sort dans la population, et l'échantillon stratifié, où la population est rangée en strates avant de sélectionner des éléments dans chaque strate. Deux techniques sont non probabilistes : l'échantillon de convenance, où les individus sont sélectionnés parce qu'ils sont facilement accessibles pour le chercheur ou se trouvent au bon endroit au bon moment, et l'échantillon boule de neige, où des sujets supplémentaires sont recrutés par recommandation en chaîne.`,
      attendu: [r`Probabilistes : <b>aléatoire simple</b> (tirage au sort) et <b>stratifié</b> (strates).`, r`Non probabilistes : <b>convenance</b> et <b>boule de neige</b>.`, r`Convenance : individus <b>facilement accessibles</b>, au bon endroit au bon moment.`, r`Boule de neige : <b>recommandation en chaîne</b>.`] },
    { id: 'to2', notion: 'techniques', ouverte: true, enonce: r`Pour collecter 100 réponses, un groupe envoie son questionnaire à ses camarades de promotion et demande à chacun de le transmettre à des amis. Quelles techniques d'échantillonnage utilise-t-il, et à quelle famille appartiennent-elles ?`,
      modele: r`Le groupe utilise d'abord un échantillon de convenance : les camarades de promotion sont sélectionnés parce qu'ils sont facilement accessibles (c'est un échantillon d'étudiants). Il utilise ensuite un échantillon boule de neige : les premiers répondants désignent d'autres répondants, recrutés par recommandation en chaîne. Ces deux techniques sont non probabilistes : la sélection ne repose pas sur une procédure aléatoire, et tous les individus de la population n'ont pas une probabilité égale d'être sélectionnés.`,
      attendu: [r`<b>Convenance</b> : des camarades facilement accessibles.`, r`<b>Boule de neige</b> : transmission par recommandation en chaîne.`, r`Famille <b>non probabiliste</b> : pas de procédure aléatoire.`] },
  ],
};
