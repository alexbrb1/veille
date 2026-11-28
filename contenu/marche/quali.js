// Séance 2 : la recherche qualitative (entretiens, protocole, échantillonnage, analyse), focus groups et techniques projectives.
// Sources : L2_FR-Qualitative_Research (25 diapositives), FR_Focus Group & Projective Techniques (17 diapositives), L2_FR-Group_Work (Rendu 2).
const r = String.raw;

// Illustration de la saturation : de moins en moins d'idées nouvelles à chaque entretien (courbe inventée pour l'image, pas des données).
const saturation = {
  type: 'courbe', x: [1, 20], y: [0, 10], aire: true,
  courbes: [{ f: x => 9 * Math.exp(-(x - 1) / 3.5), nom: 'idées nouvelles par entretien', nomEn: .75 }],
  point: { x: 2, min: 1, max: 20, pas: 1 },
  lecture: ({ x, y }) => {
    const n = Math.round(y), k = Math.round(x);
    return n >= 1
      ? r`Entretien n° ${k} : environ ${n} idée${n > 1 ? 's' : ''} nouvelle${n > 1 ? 's' : ''}<small>Illustration du principe, pas des données réelles. Continue vers la droite.</small>`
      : r`Entretien n° ${k} : plus rien de nouveau<small>C'est la saturation des données : on peut arrêter les entretiens.</small>`;
  },
};

export default {
  id: 'quali',
  nom: 'Recherche qualitative',
  quoi: 'Entretiens en profondeur, analyse thématique, focus groups et techniques projectives : explorer un phénomène nouveau.',
  figure: 'dialogue',
  notions: [
    /* ------------------------------------------------------------------ */
    {
      id: 'approche', nom: "L'approche qualitative",
      etapes: [
        { titre: 'Quand on ne sait presque rien du sujet',
          texte: r`<p class="idee">Avant de compter, il faut comprendre de quoi on parle. C'est le rôle de la recherche qualitative.</p>
            <div class="regle"><b>L'approche qualitative</b> vise à <b>comprendre un phénomène (nouveau)</b>, car :
              <ul><li>la connaissance du sujet est <b>faible ou inexistante</b> ;</li><li>on cherche à <b>collecter de nouvelles idées</b>.</li></ul>
              Objectif : comprendre le <b>« QUOI »</b>.</div>
            <p class="note">Exemple pour fixer l'idée (hors diapositives) : une marque découvre un usage inattendu de son produit. Elle n'a aucune hypothèse. Elle commence par écouter quelques clients, pas par un sondage.</p>` },
        { titre: 'Trois types de recherche, trois objectifs',
          texte: r`<p>Le cours distingue trois types de recherche. Ce qui les sépare : ce qu'on sait déjà du sujet, et la question à laquelle on répond.</p>
            <div class="piege"><b>Piège.</b> Dans ce cours, le « POURQUOI » appartient à la recherche <b>causale</b> (cause à effet), pas à la recherche qualitative. Qualitative : « QUOI ». Descriptive : « COMMENT ». Causale : « POURQUOI ».</div>`,
          visuel: { type: 'schema', forme: 'colonnes', titre: 'Types de recherche', items: [
            { nom: 'Qualitative', points: ['Approche qualitative', 'Comprendre un phénomène (nouveau)', 'Connaissance faible ou inexistante du sujet', 'Collecte de nouvelles idées', 'Objectif : le « QUOI »'] },
            { nom: 'Descriptive', points: ['Approche quantitative', 'Quantifier et décrire un phénomène', 'Connaissance approfondie du sujet, donc hypothèse', 'Objectif : le « COMMENT »'] },
            { nom: 'Causale', points: ['Plan expérimental', 'Identifier une relation de cause à effet', 'Connaissance approfondie du sujet, donc hypothèse', 'Objectif : le « POURQUOI »'] },
          ] } },
        { titre: 'Les cinq techniques qualitatives',
          texte: r`<p>Le cours liste cinq familles de techniques :</p>
            <ul><li><b>Entretiens en profondeur et semi-structurés</b> (entretien individuel, guide d'entretien)</li>
            <li><b>Focus group</b> (interviews collectifs)</li>
            <li><b>Techniques projectives</b></li>
            <li><b>Introspection et rétrospection</b> (par exemple, journal personnel, introspection…)</li>
            <li><b>Observation / Ethnographie</b></li></ul>
            <div class="regle"><b>Toutes ces formes peuvent être combinées.</b> Exemples donnés : l'ethnographie, l'étude de cas.</div>` },
        { titre: 'Approche directe ou indirecte',
          texte: r`<p class="idee">La question à se poser : le répondant sait-il ce qu'on cherche ?</p>
            <div class="regle"><b>Approche directe</b> (non déguisée) : les objectifs du projet sont <b>communiqués aux répondants</b> ou sont évidents.<br>
            <b>Approche indirecte</b> (déguisée) : les objectifs sont <b>dissimulés</b> aux répondants (jusqu'à la fin de l'étude).</div>
            <p>Moyen de s'en souvenir : « déguisé » = l'objectif porte un masque. Une seule famille est déguisée : les techniques projectives.</p>`,
          visuel: { type: 'schema', forme: 'colonnes', titre: 'Procédures de recherche qualitative', items: [
            { nom: 'Direct (non déguisé)', points: ['Focus groups', 'Entretien en profondeur et semi-structuré', 'Ethnographie'] },
            { nom: 'Indirect (déguisé)', points: ['Techniques projectives'] },
          ] } },
        { titre: 'À toi',
          question: { enonce: r`Une étude dissimule son objectif aux répondants jusqu'à la fin. C'est une approche :`, choix: ['directe (non déguisée)', 'indirecte (déguisée)', 'descriptive'], bonne: 1,
            pourquoi: [r`Dans l'approche directe, les objectifs sont communiqués aux répondants ou sont évidents. Ici ils sont cachés.`,
              r`Objectifs dissimulés aux répondants jusqu'à la fin de l'étude : c'est la définition de l'approche indirecte, dite déguisée.`,
              r`« Descriptive » est un type de recherche (quantifier et décrire), pas une manière de présenter l'objectif aux répondants.`] } },
      ],
      formules: [
        { titre: 'Approche qualitative', quand: 'Vise à comprendre un phénomène (nouveau) : connaissance faible ou inexistante du sujet, collecte de nouvelles idées. Objectif : comprendre le « QUOI ».', mots: 'qualitative quoi phénomène nouveau exploratoire' },
        { titre: 'Recherche descriptive', quand: 'Approche quantitative : quantifier et décrire un phénomène. Connaissance approfondie du sujet, donc hypothèse. Objectif : le « COMMENT ».', mots: 'descriptive quantitative comment hypothèse' },
        { titre: 'Recherche causale', quand: 'Plan expérimental : identifier une relation de cause à effet. Connaissance approfondie du sujet, donc hypothèse. Objectif : le « POURQUOI ».', mots: 'causale plan expérimental pourquoi cause effet' },
        { titre: 'Les cinq techniques qualitatives', quand: 'Entretiens en profondeur et semi-structurés ; focus group ; techniques projectives ; introspection et rétrospection ; observation / ethnographie. Elles peuvent être combinées.', mots: 'techniques qualitatives liste entretien focus group projectives ethnographie' },
        { titre: 'Approche directe (non déguisée)', quand: 'Les objectifs du projet sont communiqués aux répondants ou sont évidents. Focus groups, entretiens, ethnographie.', mots: 'directe non déguisé objectifs' },
        { titre: 'Approche indirecte (déguisée)', quand: "Les objectifs sont dissimulés aux répondants (jusqu'à la fin de l'étude). Techniques projectives.", mots: 'indirecte déguisé dissimulés projectives' },
      ],
      cartes: [
        { recto: r`Quel est l'objectif de l'approche qualitative ?`, verso: r`Comprendre un phénomène (nouveau) : comprendre le « QUOI ».` },
        { recto: r`QUOI, COMMENT, POURQUOI : à quel type de recherche correspond chacun ?`, verso: r`QUOI : qualitative. COMMENT : descriptive (quantitative). POURQUOI : causale (plan expérimental).` },
        { recto: r`Cite les cinq techniques qualitatives du cours.`, verso: r`Entretiens en profondeur et semi-structurés, focus group, techniques projectives, introspection et rétrospection, observation / ethnographie.` },
        { recto: r`Approche directe ou indirecte : quelle différence ?`, verso: r`Directe : objectifs communiqués aux répondants ou évidents. Indirecte : objectifs dissimulés jusqu'à la fin de l'étude.` },
        { recto: r`Quelle technique qualitative est indirecte (déguisée) ?`, verso: r`Les techniques projectives. Focus groups, entretiens et ethnographie sont directs.` },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'entretien', nom: 'Entretiens en profondeur',
      etapes: [
        { titre: 'Une longue conversation avec une seule personne',
          texte: r`<p class="idee">Pour comprendre ce que quelqu'un pense vraiment, on s'assoit avec lui et on le laisse parler.</p>
            <div class="regle">Les <b>entretiens en profondeur et semi-structurés</b> sont des méthodes de recherche qualitative utilisées pour obtenir <b>une compréhension approfondie des attitudes, perceptions et expériences des consommateurs</b>.</div>
            <ul><li>Technique de recherche adaptée <b>aux objectifs exploratoires</b>.</li>
            <li>Entretien <b>individuel</b> au cours duquel <b>un intervieweur pose des questions à un participant</b>.</li>
            <li>C'est une <b>conversation</b>, un dialogue initié par l'intervieweur.</li>
            <li>Il repose sur <b>un guide semi-structuré</b>.</li></ul>` },
        { titre: 'En profondeur ou semi-structuré : un curseur',
          texte: r`<p>Les deux méthodes utilisent un <b>protocole flexible</b> pour guider l'entretien : l'intervieweur a la liberté d'<b>adapter l'ordre des questions et leur formulation</b> en fonction des réponses du participant.</p>
            <p>La différence est une question de degré.</p>
            <div class="piege"><b>Piège.</b> « Flexible » ne veut pas dire « sans guide ». Les deux types d'entretien s'appuient sur un guide.</div>`,
          visuel: { type: 'schema', forme: 'colonnes', items: [
            { nom: 'En profondeur', points: ['Plus flexible et ouvert', 'Protocole flexible', 'Ordre et formulation adaptés aux réponses'] },
            { nom: 'Semi-structuré', points: ['Plus structuré', 'Protocole flexible aussi', 'Ordre et formulation adaptés aux réponses'] },
          ] } },
        { titre: 'Trois termes clés',
          texte: r`<p>Trois mots reviennent partout dans le chapitre. Leur définition exacte :</p>`,
          visuel: { type: 'schema', forme: 'colonnes', titre: 'Quelques termes clés', items: [
            { nom: 'Protocole ou guide', points: ["Écrit qui décrit comment mener l'entretien", 'Peut être adapté à chaque participant', 'Peut être affiné après plusieurs entretiens pour mieux correspondre aux objectifs de la recherche'] },
            { nom: 'Participant', points: ['Également appelé répondant ou informateur', "Personne qui prend part à l'étude en répondant à des questions", 'Un consommateur, un employé, un manager, etc.'] },
            { nom: 'Cadre', points: ["Lieu ou environnement dans lequel se déroule l'entretien"] },
          ] } },
        { titre: 'Pourquoi les utiliser en étude de marché',
          texte: r`<ul><li>Explorer <b>les besoins et préférences des consommateurs</b></li>
            <li><b>Comprendre les processus de prise de décision</b></li>
            <li><b>Générer des données riches et nuancées</b> au-delà des enquêtes</li>
            <li>Adapté pour étudier des <b>sujets sensibles</b></li></ul>
            <div class="regle"><b>Avantages des entretiens.</b> Ils permettent de collecter <b>des données riches</b> (c'est-à-dire des données qualitatives) et de dresser un portrait riche et détaillé du sujet étudié. Ils sont extrêmement <b>flexibles</b> : adaptés à une grande variété de sujets, ils peuvent être ajustés en fonction du participant.</div>` },
        { titre: 'Quand faut-il mener des entretiens ?',
          texte: r`<ul><li>Pour mettre au jour <b>les motivations, croyances, attitudes, émotions</b>, etc.</li>
            <li>Pour explorer <b>les sentiments</b> et <b>associations inconscientes</b>. Les entretiens en profondeur facilitent l'introspection personnelle.</li>
            <li>Lorsque vous souhaitez poser des questions sur des <b>sujets sensibles</b>.</li>
            <li>Lorsque vous devez impliquer des <b>participants experts</b> (par exemple, des managers).</li></ul>
            <p class="note">Réflexe pour le partiel : sujet sensible ou expert à interroger, pense « entretien individuel ». En groupe, les gens se retiennent devant des inconnus.</p>` },
        { titre: "Le cadre de l'entretien",
          texte: r`<ul><li><b>Durée</b> = longue, au moins 30 minutes, jusqu'à 1h30.</li>
            <li><b>L'intervieweur</b> doit instaurer <b>une relation positive</b> avec le participant, afin de <b>faciliter sa libre expression</b> : ne pas <b>juger</b>, ne pas <b>suggérer de réponses</b>, ne <b>pas se précipiter</b> et laisser au répondant le temps de répondre.</li>
            <li><b>Le cadre</b> doit être <b>exempt de distractions</b> : de préférence un <b>endroit calme, sans la présence d'autres personnes</b>. Il peut être mené <b>dans un lieu public</b>, mais le sujet de l'entretien doit être pris en compte !</li></ul>
            <div class="piege"><b>Piège.</b> Ne mélange pas les durées : entretien = au moins 30 minutes, jusqu'à 1h30. Focus group = environ 1h30/2h.</div>` },
        { titre: 'À toi',
          question: { enonce: r`Pendant un entretien, le participant hésite longuement avant de répondre. Que doit faire l'intervieweur ?`, choix: [r`Proposer deux ou trois réponses possibles pour l'aider`, r`Lui laisser le temps de répondre, sans se précipiter`, r`Passer tout de suite à la question suivante`], bonne: 1,
            pourquoi: [r`C'est suggérer des réponses, ce que le cours interdit : le participant doit s'exprimer librement.`,
              r`Le cours demande de ne pas se précipiter et de laisser au répondant le temps de répondre.`,
              r`C'est se précipiter. On perd justement la réponse réfléchie qu'on venait chercher.`] } },
      ],
      formules: [
        { titre: 'Entretien en profondeur ou semi-structuré', quand: "Entretien individuel au cours duquel un intervieweur pose des questions à un participant. Conversation initiée par l'intervieweur, adaptée aux objectifs exploratoires, qui repose sur un guide semi-structuré.", mots: 'entretien profondeur semi-structuré individuel définition' },
        { titre: 'En profondeur / semi-structuré', quand: "En profondeur : plus flexible et ouvert. Semi-structuré : plus structuré. Les deux utilisent un protocole flexible (ordre et formulation adaptés aux réponses).", mots: 'profondeur semi-structuré flexible différence' },
        { titre: 'Protocole ou guide', quand: "Écrit qui décrit comment mener l'entretien. Il peut être adapté à chaque participant ou affiné après plusieurs entretiens.", mots: 'protocole guide entretien' },
        { titre: 'Participant', quand: "Également appelé répondant ou informateur : personne qui prend part à l'étude en répondant à des questions (consommateur, employé, manager…).", mots: 'participant répondant informateur' },
        { titre: 'Cadre', quand: "Lieu ou environnement dans lequel se déroule l'entretien. Il doit être exempt de distractions : endroit calme, sans autres personnes.", mots: 'cadre lieu environnement distractions' },
        { titre: "Durée et attitude de l'intervieweur", quand: "Au moins 30 minutes, jusqu'à 1h30. Relation positive : ne pas juger, ne pas suggérer de réponses, ne pas se précipiter.", mots: 'durée 30 minutes 1h30 juger suggérer' },
      ],
      cartes: [
        { recto: r`Combien de temps dure un entretien en profondeur ?`, verso: r`Longtemps : au moins 30 minutes, jusqu'à 1h30.` },
        { recto: r`Les trois « ne pas » de l'intervieweur ?`, verso: r`Ne pas juger, ne pas suggérer de réponses, ne pas se précipiter (laisser le temps de répondre).` },
        { recto: r`Quels sont les deux autres noms du participant ?`, verso: r`Répondant ou informateur.` },
        { recto: r`Quand choisir l'entretien ? (4 cas)`, verso: r`Motivations, croyances, attitudes, émotions ; sentiments et associations inconscientes ; sujets sensibles ; participants experts (managers).` },
        { recto: r`Qu'appelle-t-on « données riches » ?`, verso: r`Des données qualitatives, qui dressent un portrait riche et détaillé du sujet étudié.` },
        { recto: r`Quel entretien est le plus flexible et ouvert ?`, verso: r`L'entretien en profondeur. Le semi-structuré est plus structuré.` },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'protocole', nom: "Le protocole d'entretien",
      etapes: [
        { titre: 'À quoi sert le protocole',
          texte: r`<p class="idee">Dix entretiens menés chacun à sa façon ne se comparent pas. Le protocole donne à tous la même trame.</p>
            <div class="regle">Le <b>protocole / guide d'entretien</b> contient des <b>instructions pour mener chaque entretien</b>, garantissant que <b>tous les entretiens sont menés de manière cohérente</b>. Cela <b>augmente la fiabilité des résultats</b>.</div>
            <p>Élaborer un protocole, c'est élaborer des <b>lignes directrices</b> pour administrer et mener un entretien en profondeur. Le protocole indique :</p>
            <ul><li><b>Ce que l'intervieweur doit dire</b> : en <b>préparant le cadre de l'entretien</b>, <b>juste avant de commencer</b> l'entretien, en <b>clôturant l'entretien</b>.</li>
            <li><b>Ce que l'intervieweur doit faire pendant l'entretien</b> (par exemple : prendre des notes ? l'enregistrer ? les deux ?).</li></ul>` },
        { titre: "Le début de l'entretien : sept choses à faire",
          texte: r`<p>Le protocole doit contenir ce que l'intervieweur fait <b>au début de l'entretien</b>. Clique sur chaque point. Le dernier est celui que la diapositive met en rouge.</p>`,
          visuel: { type: 'schema', forme: 'etapes', titre: "Au début de l'entretien, l'intervieweur doit :", items: [
            { nom: 'Se présenter et remercier', detail: 'Se présenter et remercier le participant.' },
            { nom: 'Expliquer les objectifs', detail: "Expliquer les objectifs de l'entretien." },
            { nom: 'Expliquer la sélection', detail: 'Expliquer pourquoi le participant a été sélectionné.' },
            { nom: 'Indiquer la durée', detail: "Indiquer la durée de l'entretien." },
            { nom: 'Confidentialité', detail: 'Préciser si et comment les informations seront tenues confidentielles.' },
            { nom: 'Enregistrement', detail: "Préciser si l'entretien sera enregistré." },
            { nom: 'Consentement', detail: "Demander le consentement du participant pour prendre part à l'entretien et être enregistré en audio/vidéo." },
          ] } },
        { titre: 'Des questions ouvertes, du factuel vers l’opinion',
          texte: r`<ul><li>Commencez par des <b>questions brise-glace</b> : faciles à répondre pour le répondant, par exemple ce qu'il fait.</li>
            <li>Attention au <b>format de la question</b> : <b>elle doit être une question ouverte !</b></li>
            <li>Questions <b>factuelles, suivies de questions basées sur l'opinion</b>. Exemple : « Quels plats préparent-ils ? » puis « Que pensez-vous de la variété de l'offre ? »</li></ul>
            <div class="piege"><b>Piège.</b> Une question qui appelle un oui ou un non ferme la conversation. Compare les deux formulations de la diapositive.</div>
            <p class="note">La diapositive affiche ces deux formulations l'une sous l'autre, sans dire laquelle est la bonne. C'est la règle écrite juste après qui tranche : « éviter les questions qui appellent des réponses par oui ou non ».</p>`,
          visuel: { type: 'schema', forme: 'colonnes', titre: "L'exemple de la cafétéria", items: [
            { nom: 'À éviter', points: ["« Aimez-vous manger à la cafétéria de l'école ? »", 'Réponse possible : oui ou non', 'Le participant ne développe pas'] },
            { nom: 'Question ouverte', points: ["« Pourriez-vous décrire les aspects positifs et négatifs de la cafétéria de l'école ? »", 'Le participant doit décrire', 'Il élabore sa propre réponse'] },
          ] } },
        { titre: 'Deux techniques pour creuser : relance et laddering',
          texte: r`<div class="regle"><b>Technique de la relance (probing)</b> :
            <ul><li>« Pouvez-vous donner un exemple ? »</li><li>« Pouvez-vous m'en dire plus sur cet aspect ? »</li><li>« Je ne suis pas sûr(e) de bien comprendre ce que vous dites, pourriez-vous expliquer plus clairement ? »</li></ul></div>
            <div class="regle"><b>Technique du laddering (échelonnage)</b> : elle permet de cartographier le réseau <b>de significations lié à un événement ou un phénomène</b>. Elle consiste en une série de questions qui vont <b>des caractéristiques d'un événement ou d'un phénomène vers les caractéristiques de l'individu</b>.</div>
            <p class="note">Pour aller plus loin, hors diapositives : en pratique on enchaîne des « Pourquoi est-ce important pour vous ? », comme les barreaux d'une échelle (ladder), pour remonter d'une caractéristique du produit vers ce qui compte pour la personne.</p>` },
        { titre: "L'ordre des questions",
          texte: r`<ul><li>Les sujets doivent être <b>divisés en sections/thèmes organisées selon un ordre logique</b>.</li>
            <li>Les questions doivent <b>faciliter l'élaboration personnelle</b> par le(s) participant(s) : <b>éviter les questions qui appellent des réponses par oui ou non</b>, et <b>préparer plusieurs questions pour chaque élément de votre étude</b>.</li></ul>
            <p>La diapositive donne l'ordre en trois temps (termes anglais du cours) :</p>`,
          visuel: { type: 'schema', forme: 'etapes', titre: "L'ordre des questions dans le protocole", items: [
            { nom: 'Ice-breaking questions', detail: 'Les questions brise-glace : faciles à répondre, par exemple ce que fait le répondant.' },
            { nom: 'Core questions', detail: "Les questions centrales de l'étude : d'abord factuelles, puis basées sur l'opinion, avec des relances." },
            { nom: 'Sensitive questions', detail: 'Les questions sensibles viennent en dernier. La diapositive donne cet ordre sans dire pourquoi.' },
          ] } },
        { titre: 'En pratique : le mini-guide du travail de groupe',
          texte: r`<p>Le Rendu 2 (travail de groupe) te fait appliquer tout cela. Il montre ce que la prof attend d'un guide.</p>
            <div class="regle"><b>Le mini-guide d'entretien</b> :
            <ul><li><b>4 à 5 questions ouvertes</b></li>
            <li>Utilisation de <b>questions de relance</b> (par exemple, « Pouvez-vous donner un exemple ? »)</li>
            <li><b>Ordre logique</b> : commencer par des questions <b>factuelles</b>, passer ensuite aux <b>opinions/sentiments</b></li></ul></div>
            <p>Pendant l'entretien test, un membre est répondant, un autre intervieweur, les autres observateurs. <b>L'observateur prend des notes sur</b> : la clarté des questions, l'utilisation de la relance, la qualité d'écoute, la gestion du temps. Si nécessaire, on <b>révise le protocole</b> après ce premier essai.</p>
            <p>Le <b>rapport</b> du rendu doit contenir : le protocole d'entretien complet, une description des modifications apportées après le premier tour, une description de l'expérience d'entretien, et une description des principaux enseignements recueillis, <b>avec des citations</b>.</p>
            <p class="note">Compétences visées par le rendu : poser des questions ouvertes, utiliser des techniques de relance, gérer la structure de l'entretien.</p>` },
        { titre: 'À toi',
          question: { enonce: r`Laquelle de ces questions respecte le format demandé dans un protocole d'entretien ?`, choix: [r`« Aimez-vous manger à la cafétéria de l'école ? »`, r`« Pourriez-vous décrire les aspects positifs et négatifs de la cafétéria de l'école ? »`, r`« La cafétéria est-elle trop chère selon vous ? »`], bonne: 1,
            pourquoi: [r`On peut y répondre par oui ou par non : ce n'est pas une question ouverte.`,
              r`C'est la question ouverte donnée par le cours : le participant doit décrire, donc développer.`,
              r`Encore une question à réponse oui ou non, et elle suggère en plus une réponse (« trop chère »).`] } },
      ],
      formules: [
        { titre: "Rôle du protocole d'entretien", quand: "Instructions pour mener chaque entretien, garantissant que tous les entretiens sont menés de manière cohérente : cela augmente la fiabilité des résultats.", mots: 'protocole guide fiabilité cohérente' },
        { titre: 'Ce que le protocole indique', quand: "Ce que l'intervieweur doit dire (en préparant le cadre, juste avant de commencer, en clôturant) et ce qu'il doit faire pendant l'entretien (notes, enregistrement).", mots: 'protocole dire faire notes enregistrer' },
        { titre: "Début de l'entretien", quand: "Se présenter et remercier ; objectifs ; pourquoi ce participant ; durée ; confidentialité ; enregistrement ; demander le consentement pour participer et être enregistré.", mots: 'début consentement confidentialité enregistrement durée' },
        { titre: 'Relance (probing)', quand: "« Pouvez-vous donner un exemple ? », « Pouvez-vous m'en dire plus sur cet aspect ? » : faire préciser et approfondir une réponse.", mots: 'relance probing exemple' },
        { titre: 'Laddering (échelonnage)', quand: "Cartographie le réseau de significations lié à un événement ou un phénomène : série de questions qui vont des caractéristiques de l'événement ou du phénomène vers les caractéristiques de l'individu.", mots: 'laddering échelonnage significations' },
        { titre: 'Ordre des questions', quand: "Ice-breaking questions (brise-glace), puis core questions, puis sensitive questions. Factuelles avant opinions. Toujours des questions ouvertes.", mots: 'ordre brise-glace core sensitive factuelles opinion ouverte' },
      ],
      cartes: [
        { recto: r`Pourquoi un protocole augmente-t-il la fiabilité des résultats ?`, verso: r`Parce qu'il garantit que tous les entretiens sont menés de manière cohérente.` },
        { recto: r`Dans quel ordre poser les questions ?`, verso: r`Ice-breaking questions, puis core questions, puis sensitive questions. Les factuelles avant celles d'opinion.` },
        { recto: r`Donne deux phrases de relance (probing).`, verso: r`« Pouvez-vous donner un exemple ? » et « Pouvez-vous m'en dire plus sur cet aspect ? »` },
        { recto: r`Qu'est-ce que le laddering ?`, verso: r`L'échelonnage : une série de questions qui vont des caractéristiques d'un événement ou d'un phénomène vers les caractéristiques de l'individu, pour cartographier le réseau de significations.` },
        { recto: r`Quel format de question exige le protocole ?`, verso: r`Une question ouverte. On évite les questions qui appellent un oui ou un non.` },
        { recto: r`Que demande l'intervieweur avant de commencer ?`, verso: r`Le consentement du participant pour prendre part à l'entretien et être enregistré en audio/vidéo.` },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'echantillon', nom: "L'échantillonnage qualitatif",
      etapes: [
        { titre: 'Qui interroger ?',
          texte: r`<p class="idee">En qualitatif, on ne cherche pas un échantillon qui ressemble à la population. On cherche les personnes qui ont le plus à dire.</p>
            <div class="regle">Nous utilisons généralement un <b>échantillonnage non probabiliste</b> : <b>priorité aux cas riches en informations plutôt qu'à la représentativité</b>.</div>
            <p class="note">En clair : « non probabiliste » veut dire que les participants sont choisis, pas tirés au sort.</p>` },
        { titre: 'Trois façons de choisir les participants',
          texte: r`<p>Le cours cite trois échantillonnages non probabilistes. Retiens le mot-clé de chacun : <b>critères</b>, <b>recrutent</b>, <b>diversité</b>.</p>`,
          visuel: { type: 'schema', forme: 'colonnes', items: [
            { nom: 'Raisonné', points: ['Sélection des participants selon des critères spécifiques'] },
            { nom: 'Boule de neige', points: ["Les participants recrutent d'autres individus pertinents"] },
            { nom: 'Par quotas', points: ['Garantir la diversité selon des caractéristiques clés'] },
          ] } },
        { titre: 'Combien d’entretiens : la saturation',
          texte: r`<div class="regle"><b>Taille de l'échantillon</b> : généralement petite (<b>5 à 30 entretiens</b>). Elle est déterminée par la <b>saturation des données</b> (lorsqu'aucune nouvelle information n'émerge) : <b>le nombre d'entretiens ne peut pas être déterminé a priori</b>.</div>
            <p>Les premiers entretiens apportent beaucoup d'idées nouvelles. Puis les participants répètent ce que d'autres ont déjà dit. Quand un entretien n'apprend plus rien, on s'arrête. Déplace le point pour le voir.</p>`,
          visuel: saturation },
        { titre: "Trois points clés pour sélectionner l'échantillon",
          texte: r`<ul><li><b>Définir des critères de sélection clairs</b></li>
            <li><b>Assurer une variété de points de vue</b></li>
            <li><b>Prendre en compte l'accès, la disponibilité et les questions éthiques</b></li></ul>
            <div class="piege"><b>Piège.</b> Deux erreurs fréquentes : dire qu'un échantillon qualitatif doit être « représentatif », et fixer d'avance « on fera 20 entretiens ». Le cours dit l'inverse : cas riches en informations, et nombre décidé par la saturation.</div>` },
        { titre: 'À toi',
          question: { enonce: r`Une chercheuse interroge un collectionneur de sneakers rares, puis lui demande de la mettre en contact avec d'autres collectionneurs. Quel échantillonnage utilise-t-elle ?`, choix: ['Par quotas', 'Raisonné', 'Boule de neige'], bonne: 2,
            pourquoi: [r`Les quotas servent à garantir la diversité selon des caractéristiques clés. Ici, ce sont les participants qui amènent les suivants.`,
              r`Le raisonné sélectionne selon des critères spécifiques fixés par le chercheur. Ici le recrutement passe par les participants eux-mêmes.`,
              r`Les participants recrutent d'autres individus pertinents : c'est l'échantillonnage boule de neige.`] } },
      ],
      formules: [
        { titre: 'Échantillonnage non probabiliste', quand: "Celui qu'on utilise généralement en qualitatif : priorité aux cas riches en informations plutôt qu'à la représentativité.", mots: 'échantillonnage non probabiliste représentativité' },
        { titre: 'Échantillonnage raisonné', quand: 'Sélection des participants selon des critères spécifiques.', mots: 'raisonné critères' },
        { titre: 'Échantillonnage boule de neige', quand: "Les participants recrutent d'autres individus pertinents.", mots: 'boule de neige recrutent' },
        { titre: 'Échantillonnage par quotas', quand: 'Garantir la diversité selon des caractéristiques clés.', mots: 'quotas diversité' },
        { titre: 'Taille et saturation des données', quand: "Taille généralement petite (5 à 30 entretiens), déterminée par la saturation des données : lorsqu'aucune nouvelle information n'émerge. Le nombre d'entretiens ne peut pas être déterminé a priori.", mots: 'saturation taille 5 à 30 a priori' },
      ],
      cartes: [
        { recto: r`Quel type d'échantillonnage utilise-t-on généralement en qualitatif ?`, verso: r`Un échantillonnage non probabiliste : priorité aux cas riches en informations plutôt qu'à la représentativité.` },
        { recto: r`Qu'est-ce que la saturation des données ?`, verso: r`Le moment où aucune nouvelle information n'émerge. Elle détermine la taille de l'échantillon.` },
        { recto: r`Quelle taille pour un échantillon d'entretiens ?`, verso: r`Généralement petite : 5 à 30 entretiens. Le nombre ne peut pas être déterminé a priori.` },
        { recto: r`Raisonné, boule de neige, quotas : un mot-clé chacun.`, verso: r`Raisonné : critères spécifiques. Boule de neige : les participants recrutent. Quotas : diversité selon des caractéristiques clés.` },
        { recto: r`Les trois points clés de la sélection de l'échantillon ?`, verso: r`Critères de sélection clairs ; variété de points de vue ; accès, disponibilité et questions éthiques.` },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'analyse', nom: "L'analyse thématique",
      etapes: [
        { titre: 'Que faire de dizaines de pages d’entretiens ?',
          texte: r`<p class="idee">Dix entretiens d'une heure, ce sont des dizaines de pages de texte. Pour en tirer quelque chose, on cherche ce qui revient.</p>
            <div class="regle"><b>Analyse thématique</b> = identification de <b>thèmes récurrents entre et au sein des entretiens</b> (ou des focus groups / sources de données qualitatives).</div>
            <p>« Entre » : la même idée revient chez plusieurs participants. « Au sein » : elle revient plusieurs fois chez un même participant.</p>` },
        { titre: 'Qu’est-ce qu’un thème ?',
          texte: r`<div class="regle">« <b>Thèmes</b> » désigne des <b>caractéristiques récurrentes dans le discours</b> des participants qui traduisent des perceptions et/ou expériences particulières que <b>le chercheur juge pertinentes pour la question de recherche</b>.</div>
            <p>N.B. : ils peuvent apparaître <b>dans plusieurs cas/documents ou au sein d'un seul</b>.</p>
            <p>Deux conditions donc : c'est <b>récurrent</b>, et c'est <b>pertinent</b> pour la question de recherche. C'est le chercheur qui en juge.</p>` },
        { titre: 'Les six étapes de l’analyse',
          texte: r`<p>L'ordre est à connaître. Cela peut être réalisé <b>à l'aide d'un logiciel (par exemple Nvivo) ou manuellement</b>.</p>`,
          visuel: { type: 'schema', forme: 'etapes', titre: "Analyse des données qualitatives : les étapes", items: [
            { nom: "Transcription de l'entretien", detail: "On met par écrit tout ce qui a été dit pendant l'entretien." },
            { nom: 'Les chercheurs lisent les textes', detail: 'Lecture des transcriptions avant de coder.' },
            { nom: 'Identification des codes et des thèmes', detail: 'Élaboration du livre de codes.' },
            { nom: 'Partage entre les membres de l’équipe', detail: "Partage des notes, codes et thèmes entre les membres de l'équipe afin de garantir la fiabilité de l'interprétation." },
            { nom: 'Affinement du livre de codes', detail: 'Le livre de codes est corrigé et précisé après le partage.' },
            { nom: "Analyse de l'ensemble des données", detail: 'Codage de toutes les données avec le livre de codes affiné.' },
          ] } },
        { titre: 'L’analyse commence pendant la collecte',
          texte: r`<div class="regle"><b>L'analyse commence pendant la collecte des données.</b></div>
            <p>On n'attend pas d'avoir fini tous les entretiens. Après chaque entretien, on <b>lit les notes</b>, on <b>transcrit</b>, on <b>analyse</b>. Ce qu'on apprend sert à <b>modifier le guide</b> avant l'entretien suivant. On boucle ainsi jusqu'à la <b>saturation</b>.</p>`,
          visuel: { type: 'schema', forme: 'etapes', titre: 'Le cycle collecte et analyse', items: [
            { nom: 'Entretien', detail: 'Premier entretien. Juste après : lire les notes, transcrire, analyser.' },
            { nom: 'Modifier le guide', detail: "Ce que l'analyse a appris sert à ajuster le guide d'entretien." },
            { nom: 'Entretien', detail: 'Nouvel entretien avec le guide modifié. Puis à nouveau : lire les notes, transcrire, analyser.' },
            { nom: 'Modifier le guide', detail: 'Nouvel ajustement du guide.' },
            { nom: 'Entretien', detail: 'Encore un entretien, suivi de la lecture des notes, de la transcription et de l’analyse.' },
            { nom: 'Saturation', detail: "Aucune nouvelle information n'émerge : on arrête la collecte." },
          ] } },
        { titre: 'À toi',
          question: { enonce: r`Pourquoi les membres de l'équipe partagent-ils leurs notes, codes et thèmes (étape 4) ?`, choix: [r`Pour garantir la fiabilité de l'interprétation`, r`Pour rendre l'échantillon représentatif`, r`Pour atteindre plus vite la saturation`], bonne: 0,
            pourquoi: [r`C'est le but indiqué par le cours : plusieurs regards sur les mêmes textes rendent l'interprétation plus fiable.`,
              r`La représentativité concerne l'échantillon, et ce n'est pas la priorité en qualitatif. Le partage porte sur l'interprétation.`,
              r`La saturation dépend de ce que disent les participants (plus aucune information nouvelle), pas du partage entre chercheurs.`] } },
      ],
      formules: [
        { titre: 'Analyse thématique', quand: 'Identification de thèmes récurrents entre et au sein des entretiens (ou des focus groups / sources de données qualitatives).', mots: 'analyse thématique thèmes récurrents' },
        { titre: 'Thème', quand: "Caractéristiques récurrentes dans le discours des participants qui traduisent des perceptions et/ou expériences particulières que le chercheur juge pertinentes pour la question de recherche. Peut apparaître dans plusieurs cas/documents ou au sein d'un seul.", mots: 'thème récurrent discours pertinent' },
        { titre: "Les six étapes de l'analyse", quand: "1. Transcription. 2. Lecture des textes. 3. Identification des codes et des thèmes, élaboration du livre de codes. 4. Partage des notes, codes et thèmes (fiabilité de l'interprétation). 5. Affinement du livre de codes. 6. Analyse de l'ensemble des données, codage.", mots: 'étapes transcription livre de codes codage ordre' },
        { titre: 'Analyse et collecte en même temps', quand: "L'analyse commence pendant la collecte des données : entretien, lire les notes, transcrire, analyser, modifier le guide, nouvel entretien… jusqu'à la saturation.", mots: 'collecte modifier guide saturation cycle' },
      ],
      cartes: [
        { recto: r`Définis l'analyse thématique.`, verso: r`L'identification de thèmes récurrents entre et au sein des entretiens (ou des focus groups / sources de données qualitatives).` },
        { recto: r`Qu'est-ce qu'un thème ?`, verso: r`Une caractéristique récurrente dans le discours des participants, qui traduit des perceptions ou expériences que le chercheur juge pertinentes pour la question de recherche.` },
        { recto: r`Quelle est la première étape de l'analyse ?`, verso: r`La transcription de l'entretien.` },
        { recto: r`Quand commence l'analyse ?`, verso: r`Pendant la collecte des données, pas après.` },
        { recto: r`À quoi sert le partage des notes, codes et thèmes dans l'équipe ?`, verso: r`À garantir la fiabilité de l'interprétation.` },
        { recto: r`Avec quel outil peut-on réaliser l'analyse ?`, verso: r`À l'aide d'un logiciel (par exemple Nvivo) ou manuellement.` },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'codes', nom: 'Codes, codage et verbatim',
      etapes: [
        { titre: 'Un code : une étiquette courte',
          texte: r`<p class="idee">Coder, c'est écrire dans la marge, en deux ou trois mots, de quoi parle un passage.</p>
            <div class="regle"><b>Un code est une courte expression</b> qui résume le sens d'un extrait de données (phrase, élément d'une image…).</div>
            <p>À ce stade, <b>les codes sont descriptifs</b> et restent <b>proches des données</b> (le <i>quoi, qui, où et quand</i> d'un phénomène).</p>
            <p>Pour identifier les codes, pensez à ce qui :</p>
            <ul><li>attire votre attention</li><li>explique ce qui se passe et qui est pertinent pour l'objectif de l'étude</li><li>illustre différents points de vue</li><li>est inattendu</li><li><b>est récurrent</b></li></ul>` },
        { titre: 'Élaborer le livre de codes (étape 3)',
          texte: r`<p>L'étape 3 se déroule en quatre sous-étapes. La diapositive ne définit pas le <b>livre de codes</b> : on comprend qu'il rassemble les codes de l'étude (explication hors diapositives).</p>
            <div class="regle">Les codes doivent être : <b>exhaustifs, mutuellement exclusifs, pertinents, homogènes, objectifs</b>.</div>
            <p class="note">En clair (explication hors diapositives) : exhaustifs = rien d'important ne reste sans code ; mutuellement exclusifs = deux codes ne se recouvrent pas ; pertinents = liés à l'objectif ; homogènes = une seule idée par code ; objectifs = un autre chercheur coderait pareil.</p>`,
          visuel: { type: 'schema', forme: 'etapes', titre: 'Étape 3 : identification des codes et des thèmes', items: [
            { nom: '3.1 Décomposition du texte', detail: 'On découpe le texte en extraits.' },
            { nom: '3.2 Identification systématique des codes', detail: "Les codes doivent être exhaustifs, mutuellement exclusifs, pertinents, homogènes et objectifs. La diapositive encadre les sous-étapes 3.2 à 3.4 sous l'étiquette « Élaboration du livre de codes »." },
            { nom: '3.3 Analyse et catégories/thèmes', detail: "Procéder à l'analyse et à l'identification des catégories/thèmes pour l'ensemble des textes." },
            { nom: '3.4 Revoir les catégories', detail: 'Revoir les catégories (et les textes) à mesure que de nouvelles catégories/thèmes émergent.' },
          ] } },
        { titre: 'Exemple : un entretien codé',
          texte: r`<p>La diapositive montre un entretien (en anglais) sur le « cadeau spécial » (<i>special gift</i>). Chaque passage surligné reçoit un code dans la marge.</p>
            <table><tr><th>Extrait de l'entretien</th><th>Code attribué</th></tr>
            <tr><td>« I need at the moment »</td><td>helpful/functional gift</td></tr>
            <tr><td>« you receive only once »</td><td>once in the life</td></tr>
            <tr><td>« a special occasion, like after graduation »</td><td>special occasion</td></tr>
            <tr><td>« Thankfulness, gratitude »</td><td>gratitude</td></tr>
            <tr><td>« I don't feel obligate to reciprocate »</td><td>no obligation</td></tr>
            <tr><td>« something that comes by chance »</td><td>found by chance</td></tr></table>
            <p>Regarde la forme : chaque code est <b>court</b> et <b>descriptif</b>, collé à ce que dit la personne. Le code « no obligation » revient plusieurs fois dans la marge : c'est une idée <b>récurrente</b>.</p>
            <p class="note">Sur la diapositive, chaque code porte aussi un repère (2.P, 3.D.1…), qui correspond visiblement à son rangement dans le livre de codes. La capture ne relie pas les extraits aux codes par des traits et le haut de la marge est coupé : l'appariement ci-dessus se lit dans l'ordre du texte et par la couleur du surlignage.</p>` },
        { titre: 'Des codes aux thèmes',
          texte: r`<div class="regle"><b>Regroupement des codes en thèmes.</b> En comparant et en organisant les codes, vous identifiez des <b>thèmes conceptuels</b> qui semblent importants pour comprendre ce qui se passe.</div>
            <div class="piege"><b>Piège.</b> Code et thème ne sont pas synonymes. Le code est descriptif et proche des données. Le thème est conceptuel : il regroupe plusieurs codes.</div>`,
          visuel: { type: 'schema', forme: 'pyramide', titre: 'Du texte au thème', items: [
            { nom: 'Thèmes', detail: 'Conceptuels. On les identifie en comparant et en organisant les codes. Ils aident à comprendre ce qui se passe.' },
            { nom: 'Codes', detail: "Courtes expressions descriptives, proches des données : le quoi, qui, où et quand d'un phénomène." },
            { nom: 'Extraits de données', detail: "Les phrases de l'entretien (ou les éléments d'une image) que l'on code." },
          ] } },
        { titre: 'Le codage (étape 6)',
          texte: r`<div class="regle"><b>Le codage</b> est le processus qui consiste à <b>identifier des thèmes dans les discours et à leur attribuer des étiquettes (codes/catégories) afin de les indexer</b>.</div>
            <p>Le codage <b>n'est pas une science exacte</b>, il s'agit avant tout d'un <b>acte interprétatif</b>.</p>
            <p>C'est pour cela que l'équipe partage ses codes (étape 4) : deux chercheurs peuvent lire le même passage différemment.</p>` },
        { titre: 'Présenter les résultats : les verbatim',
          texte: r`<ul><li><b>Les extraits de vos entretiens</b> constituent les <b>données</b> qui doivent être présentées dans le rapport pour étayer vos résultats : ce sont des <b>témoignages illustratifs</b>.</li>
            <li><b>Les résultats</b> correspondent aux <b>enseignements</b> que vous tirez de votre interprétation des entretiens.</li></ul>
            <div class="regle">Dans le rapport, vous devez présenter à la fois <b>une description et une interprétation de vos données, appuyées par des citations (également appelées <i>verbatim</i>)</b>.</div>
            <p><b>Exemple de verbatim</b> (début et fin de celui de la diapositive, quelqu'un qui travaille dans le secteur de l'épicerie) : « Chaque produit que nous jetons alors qu'il est encore consommable, ça fait mal. […] il y a une date limite de consommation claire et nous devons nous y tenir. »</p>
            <div class="piege"><b>Piège.</b> Une citation seule ne suffit pas, une interprétation sans citation non plus. Il faut les trois : description, interprétation, verbatim.</div>` },
        { titre: 'À toi',
          question: { enonce: r`Dans la marge d'une transcription, un chercheur écrit « pas d'obligation » à côté de la phrase « je ne me sens pas obligé de rendre le cadeau ». « Pas d'obligation » est :`, choix: ['un verbatim', 'un code', 'un thème'], bonne: 1,
            pourquoi: [r`Le verbatim, c'est la citation elle-même : « je ne me sens pas obligé de rendre le cadeau ».`,
              r`Une courte expression qui résume le sens d'un extrait de données : c'est la définition du code.`,
              r`Un thème est conceptuel et regroupe plusieurs codes. Ici l'étiquette reste descriptive, collée à une seule phrase.`] } },
      ],
      formules: [
        { titre: 'Code', quand: "Courte expression qui résume le sens d'un extrait de données (phrase, élément d'une image…). Descriptif, proche des données (quoi, qui, où, quand).", mots: 'code expression extrait descriptif' },
        { titre: 'Qualités des codes', quand: 'Exhaustifs, mutuellement exclusifs, pertinents, homogènes, objectifs.', mots: 'codes exhaustifs exclusifs pertinents homogènes objectifs livre' },
        { titre: 'Étape 3 : codes, thèmes et livre de codes', quand: "3.1 Décomposition du texte. 3.2 Identification systématique des codes. 3.3 Analyse et identification des catégories/thèmes pour l'ensemble des textes. 3.4 Revoir les catégories à mesure que de nouvelles émergent.", mots: 'livre de codes décomposition catégories' },
        { titre: 'Regroupement des codes en thèmes', quand: 'En comparant et en organisant les codes, on identifie des thèmes conceptuels qui semblent importants pour comprendre ce qui se passe.', mots: 'thèmes conceptuels regroupement codes' },
        { titre: 'Codage', quand: "Processus qui consiste à identifier des thèmes dans les discours et à leur attribuer des étiquettes (codes/catégories) afin de les indexer. Pas une science exacte : un acte interprétatif.", mots: 'codage étiquettes indexer interprétatif' },
        { titre: 'Verbatim', quand: "Citation extraite d'un entretien. Le rapport présente une description et une interprétation des données, appuyées par des citations (verbatim).", mots: 'verbatim citation rapport témoignages illustratifs' },
      ],
      cartes: [
        { recto: r`Qu'est-ce qu'un code ?`, verso: r`Une courte expression qui résume le sens d'un extrait de données (phrase, élément d'une image…).` },
        { recto: r`Les cinq qualités des codes ?`, verso: r`Exhaustifs, mutuellement exclusifs, pertinents, homogènes, objectifs.` },
        { recto: r`Comment passe-t-on des codes aux thèmes ?`, verso: r`En comparant et en organisant les codes : on identifie des thèmes conceptuels.` },
        { recto: r`Qu'est-ce que le codage ?`, verso: r`Identifier des thèmes dans les discours et leur attribuer des étiquettes (codes/catégories) afin de les indexer. C'est un acte interprétatif, pas une science exacte.` },
        { recto: r`Qu'est-ce qu'un verbatim ?`, verso: r`Une citation tirée d'un entretien, qui appuie la description et l'interprétation dans le rapport.` },
        { recto: r`Données ou résultats : où ranger les extraits d'entretiens ?`, verso: r`Les extraits sont les données (témoignages illustratifs). Les résultats sont les enseignements tirés de l'interprétation.` },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'focus', nom: 'Le focus group',
      etapes: [
        { titre: 'Faire discuter un groupe',
          texte: r`<p class="idee">Sur un marché, les gens s'influencent. Le focus group recrée cette discussion dans une salle.</p>
            <div class="regle">Un <b>focus group</b> est un <b>entretien de groupe mené en présence d'un modérateur</b> chargé de guider la session.</div>
            <ul><li>Technique <b>qualitative</b></li>
            <li>Technique de recherche adaptée aux <b>objectifs exploratoires</b></li>
            <li>Il repose sur un <b>guide d'entretien semi-structuré</b></li>
            <li>Il implique <b>6 à 8 participants</b> invités à répondre librement à des questions portant sur leurs expériences, croyances, perceptions, etc. concernant un sujet spécifique</li></ul>` },
        { titre: 'Quand utiliser les focus groups ?',
          texte: r`<ul><li>Pour explorer les <b>croyances, perceptions, comportements</b>, etc.</li>
            <li>Lorsque vous souhaitez étudier les <b>dynamiques sociales</b>. L'idée : un focus group permet de <b>reproduire les interactions sociales qui ont lieu sur le marché</b>.</li>
            <li>Lorsque vous souhaitez <b>générer de nouvelles idées par brainstorming</b>.</li></ul>` },
        { titre: 'Avantages et inconvénients',
          texte: r`<p>Ces deux listes tombent facilement en QCM et en question ouverte.</p>`,
          visuel: { type: 'schema', forme: 'colonnes', items: [
            { nom: 'Avantages', points: ['Relativement peu coûteux en temps et en argent', "Flexible : permet d'explorer plusieurs sujets", "Adapté à la phase préliminaire d'un projet de recherche", 'Offre des données riches (données qualitatives) sur le sujet étudié', 'Permet aux participants de « rebondir » sur les réponses des autres'] },
            { nom: 'Inconvénients', points: ["Rôle crucial du modérateur : faciliter l'expression des participants timides et limiter celle des plus bavards", "Inhibition des participants à s'exprimer devant des inconnus", 'Peut être difficile à organiser (réunir tout le monde en même temps)'] },
          ] } },
        { titre: 'Focus group ou entretiens en profondeur ?',
          texte: r`<div class="regle">Focus group = <b>l'unité d'analyse est le groupe</b>.<br>Focus group = <b>l'objet de l'analyse est l'interaction entre les membres du groupe</b>.</div>
            <div class="piege"><b>Piège.</b> Le focus group <b>n'est pas</b> une manière plus pratique de mener des entretiens en profondeur. On n'y interroge pas huit personnes d'un coup : on étudie ce qui se passe <b>entre</b> elles.</div>`,
          visuel: { type: 'schema', forme: 'colonnes', items: [
            { nom: 'Entretien en profondeur', points: ['Individuel : un intervieweur, un participant', "Au moins 30 minutes, jusqu'à 1h30", 'Adapté aux sujets sensibles et aux experts', "Facilite l'introspection personnelle"] },
            { nom: 'Focus group', points: ['Groupe de 6 à 8 participants, avec un modérateur', 'Environ 1h30/2h', "Unité d'analyse : le groupe", "Objet de l'analyse : l'interaction entre les membres"] },
          ] } },
        { titre: 'Quand ? Comment ? Où ?',
          texte: r`<ul><li><b>Durée</b> = une session de focus group doit durer environ <b>1h30/2h</b>.</li>
            <li><b>Lieu</b> = installer un cadre <b>exempt de distractions</b>, propice à une atmosphère détendue et aux interactions entre participants.</li>
            <li><b>Enregistrement</b> = enregistrer les sessions en <b>audio et vidéo</b> afin de faciliter l'analyse a posteriori et d'analyser attentivement les interactions entre participants.</li></ul>
            <p class="note">La vidéo a une raison précise : puisque l'objet de l'analyse est l'interaction, il faut pouvoir revoir qui réagit à qui.</p>` },
        { titre: 'L’échantillonnage des focus groups',
          texte: r`<ul><li><b>Plus d'une session</b> de focus group peut être nécessaire pour atteindre un objectif de recherche.</li>
            <li>Le <b>nombre</b> de focus groups varie en fonction i) de la <b>problématique de recherche</b> ; ii) des <b>enseignements recueillis</b>.</li>
            <li>Les participants doivent être <b>homogènes</b> (c'est-à-dire partager des caractéristiques communes) <b>au sein d'une même session</b>.</li>
            <li>Les participants peuvent être <b>hétérogènes d'une session à l'autre</b>.</li></ul>
            <p class="note">La diapositive affiche « Au moins 22 focus groups sont nécessaires ». C'est très probablement une coquille pour « au moins 2 » : à vérifier auprès de la prof. Retiens l'idée sûre : plus d'une session peut être nécessaire.</p>` },
        { titre: 'À toi',
          question: { enonce: r`Une marque de cosmétiques organise un focus group avec des lycéennes, puis un autre avec des femmes de plus de 60 ans. Est-ce conforme au cours ?`, choix: [r`Oui : participants homogènes au sein d'une session, hétérogènes d'une session à l'autre`, r`Non : il fallait mélanger les deux profils dans chaque session`, r`Non : toutes les sessions doivent réunir le même profil`], bonne: 0,
            pourquoi: [r`C'est exactement la règle : des caractéristiques communes dans une même session, et des profils qui peuvent changer d'une session à l'autre.`,
              r`Dans une même session, les participants doivent être homogènes, c'est-à-dire partager des caractéristiques communes.`,
              r`Le cours dit que les participants peuvent être hétérogènes d'une session à l'autre.`] } },
      ],
      formules: [
        { titre: 'Focus group', quand: "Entretien de groupe mené en présence d'un modérateur chargé de guider la session. Technique qualitative, exploratoire, avec un guide d'entretien semi-structuré et 6 à 8 participants.", mots: 'focus group modérateur groupe 6 à 8' },
        { titre: 'Quand utiliser un focus group', quand: 'Explorer croyances, perceptions, comportements ; étudier les dynamiques sociales (reproduire les interactions sociales du marché) ; générer de nouvelles idées par brainstorming.', mots: 'focus group quand dynamiques sociales brainstorming' },
        { titre: 'Unité et objet de l’analyse', quand: "L'unité d'analyse est le groupe. L'objet de l'analyse est l'interaction entre les membres du groupe. Ce n'est pas une manière plus pratique de mener des entretiens en profondeur.", mots: 'unité analyse groupe interaction' },
        { titre: 'Avantages du focus group', quand: "Relativement peu coûteux en temps et en argent ; flexible (plusieurs sujets) ; adapté à la phase préliminaire ; données riches ; les participants « rebondissent » sur les réponses des autres.", mots: 'avantages focus group rebondir coûteux' },
        { titre: 'Inconvénients du focus group', quand: "Rôle crucial du modérateur (timides, bavards) ; inhibition devant des inconnus ; difficile à organiser (réunir tout le monde en même temps).", mots: 'inconvénients modérateur inhibition organiser' },
        { titre: 'Organisation et échantillonnage', quand: "Environ 1h30/2h, cadre exempt de distractions, enregistrement audio et vidéo. Plus d'une session ; participants homogènes au sein d'une session, hétérogènes d'une session à l'autre.", mots: 'durée 1h30 2h homogènes hétérogènes session enregistrement' },
      ],
      cartes: [
        { recto: r`Combien de participants dans un focus group ?`, verso: r`6 à 8 participants, guidés par un modérateur.` },
        { recto: r`Combien de temps dure une session de focus group ?`, verso: r`Environ 1h30/2h.` },
        { recto: r`Quelle est l'unité d'analyse d'un focus group ? Et l'objet de l'analyse ?`, verso: r`L'unité d'analyse est le groupe. L'objet de l'analyse est l'interaction entre les membres du groupe.` },
        { recto: r`Homogènes ou hétérogènes ?`, verso: r`Homogènes au sein d'une même session, hétérogènes possibles d'une session à l'autre.` },
        { recto: r`Que doit faire le modérateur ?`, verso: r`Guider la session : faciliter l'expression des participants timides et limiter celle des plus bavards.` },
        { recto: r`Pourquoi enregistrer en audio et vidéo ?`, verso: r`Pour faciliter l'analyse a posteriori et analyser attentivement les interactions entre participants.` },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'projectives', nom: 'Techniques projectives',
      etapes: [
        { titre: 'Quand les gens n’arrivent pas à dire',
          texte: r`<p class="idee">Certaines choses ne sortent pas quand on les demande en face : on ne sait pas les formuler, ou on n'ose pas.</p>
            <p>L'approche exploratoire et qualitative recourt souvent à des <b>questions indirectes après des questions directes</b>. Les questions indirectes :</p>
            <ul><li>permettent de surmonter les <b>difficultés de verbalisation</b></li>
            <li>révèlent et clarifient les <b>perceptions inconscientes</b></li>
            <li>mettent en évidence les <b>ambivalences</b></li>
            <li>renseignent sur les <b>émotions et les sentiments</b></li>
            <li>permettent de surmonter les <b>mécanismes de défense psychologiques</b></li></ul>` },
        { titre: 'La définition des techniques projectives',
          texte: r`<div class="regle"><b>Techniques projectives</b> : utilisation d'un <b>stimulus verbal, graphique ou figuratif</b>, caractérisé par un certain degré d'<b>ambiguïté</b>, visant à susciter des <b>projections personnelles</b> chez le répondant : projections de sa propre personnalité, de ses opinions, de ses jugements.</div>
            <p>Elles sont utilisées pour <b>faciliter la verbalisation</b> et l'émergence de <b>significations et de croyances inconscientes</b>.</p>
            <p>Rappel : c'est l'approche <b>indirecte (déguisée)</b>. Le répondant croit parler d'un mot, d'un animal ou de « Sarah » : il parle de lui.</p>`,
          visuel: { type: 'schema', forme: 'colonnes', titre: 'Les trois techniques projectives du cours', items: [
            { nom: 'Associations de mots', points: ['Stimulus = un mot', 'Réponse : la première association qui vient à l’esprit'] },
            { nom: 'Expressive : « Si c’était… »', points: ['Stimulus verbal ou figuratif', '« Si c’était un animal, ce serait… »'] },
            { nom: 'Troisième personne', points: ['Un personnage fictif', '« Sarah envisage d’acheter une voiture électrique. Que pensez-vous d’elle ? »'] },
          ] } },
        { titre: 'Les associations de mots',
          texte: r`<div class="regle"><b>Associations de mots</b> : un stimulus (= un mot) est proposé au participant, qui est invité à répondre par <b>la première association qui lui vient à l'esprit</b>.</div>
            <p><b>Exemple des savons.</b> Les participants disent toujours qu'utiliser du savon leur donne une sensation de « propreté et de fraîcheur », mais ils ont du mal à expliquer ce que signifie être « propre et frais ». Or il est essentiel pour les entreprises de trouver de nouvelles façons de communiquer ces idées. Les associations de mots permettent de <b>surmonter les difficultés de verbalisation</b>.</p>
            <p><b>Exemple des détergents.</b> L'association de mots sert ici à comprendre les attitudes des femmes à l'égard des détergents.</p>
            <table><tr><th>Stimulus</th><th>Participante 1</th><th>Participante 2</th></tr>
            <tr><td>Jour de lessive</td><td>Tous les jours</td><td>repassage</td></tr>
            <tr><td>Frais</td><td>Doux</td><td>propre</td></tr>
            <tr><td>Frotter</td><td>Pas mon truc</td><td>propre</td></tr>
            <tr><td>Serviette de bain</td><td>sale</td><td>laver</td></tr>
            <tr><td>Bulle</td><td>Baignoire</td><td>Eau et savon</td></tr></table>
            <p><b>Interprétation du cours.</b> La participante 1 <b>renonce face à la saleté</b> : elle la perçoit comme inévitable. La participante 2 est <b>dynamique, pragmatique et peu émotive</b> : elle lutte activement contre la saleté, le savon et l'eau sont ses armes.</p>
            <p><b>Décision.</b> Le marché des détergents devrait être <b>segmenté en fonction des attitudes des consommateurs</b>. Une entreprise comme P&amp;G, qui produit plusieurs marques de détergents, peut positionner ses marques selon ces attitudes pour satisfaire plusieurs groupes de consommateurs.</p>` },
        { titre: 'La technique expressive : « Si c’était… »',
          texte: r`<div class="regle"><b>Expressive : « Si c'était… »</b> Un stimulus <b>verbal ou figuratif</b> est présenté au participant, qui est ensuite invité à indiquer ce qu'il/elle en pense.</div>
            <p>Les amorces du cours (la diapositive montre une voiture) : « Si c'était un animal, ce serait… », « Si c'était une émission, ce serait… », « Si c'était une ville, ce serait… ».</p>
            <p><b>Exemple.</b> « Pensez à la personne que vous imaginez être le manager typique. Si c'était un animal, lequel parmi les suivants serait-ce ? » Les images proposées : une tortue, un chat, une souris, un cygne, un tigre, un chien.</p>
            <p>L'utilisation d'images d'animaux permet de <b>faire émerger des perceptions et des opinions</b>, de <b>surmonter les inhibitions</b> et de <b>réduire la distance psychologique entre le participant et l'objet de l'étude</b>.</p>` },
        { titre: 'La technique de la troisième personne',
          texte: r`<div class="regle"><b>Technique de la troisième personne</b> : le participant est invité à décrire les caractéristiques, l'opinion, les attitudes et les comportements d'un <b>personnage fictif</b> qui : <b>prend une décision</b>, <b>joue un rôle particulier</b> ou <b>possède quelque chose</b>.</div>
            <p><b>Exemple.</b> « Sarah envisage d'acheter une voiture électrique. Que pensez-vous d'elle ? Quelle est sa personnalité ? Quelles sont ses habitudes ? Que mange-t-elle habituellement ? Où part-elle en vacances ? »</p>
            <p>En décrivant Sarah, le participant livre ce qu'il pense lui-même des acheteurs de voitures électriques, sans avoir à le dire à la première personne.</p>` },
        { titre: 'En focus group : l’exemple du manager',
          texte: r`<div class="regle"><b>Toute technique projective peut également être utilisée lors de sessions de focus group.</b></div>
            <p>Exemple : une recherche sur la perception qu'ont les étudiants universitaires du métier de manager.</p>`,
          visuel: { type: 'schema', forme: 'etapes', titre: 'Déroulé de la session', items: [
            { nom: 'Choisir un animal', detail: '« Pensez à ce que vous pensez du métier de manager. Si le manager était un animal, lequel serait-il ? Écrivez votre réponse sur un post-it. »' },
            { nom: 'Afficher les réponses', detail: 'Instruction pour le modérateur : collectez les post-it et affichez-les sur le paperboard.' },
            { nom: 'Expliquer son choix', detail: '« Expliquez maintenant pourquoi cet animal représente pour vous le métier de manager. Écrivez votre motivation sur le post-it. Un post-it par motivation. »' },
            { nom: 'Regrouper les motivations', detail: 'Instruction pour le modérateur : collectez les post-it, passez en revue les motivations et créez des groupes.' },
            { nom: 'Faire réagir', detail: "Stimulez les réactions et commentaires des participants. Facilitez la comparaison avec d'autres professions (médecin, avocat, professeur…)." },
          ] } },
        { titre: 'À toi',
          question: { enonce: r`« Paul achète tous ses vêtements d'occasion. Décrivez-le : son caractère, ses loisirs, son métier. » Quelle technique projective est utilisée ?`, choix: ['La technique de la troisième personne', 'Les associations de mots', 'La technique expressive « Si c’était… »'], bonne: 0,
            pourquoi: [r`On demande de décrire un personnage fictif qui prend une décision (acheter d'occasion) : c'est la troisième personne, comme l'exemple de Sarah.`,
              r`Dans une association de mots, on donne un mot et le participant répond par la première association qui lui vient. Ici on décrit une personne.`,
              r`La technique expressive demande une comparaison : « Si c'était un animal, ce serait… ». Ici il n'y a pas de comparaison.`] } },
      ],
      formules: [
        { titre: 'Questions indirectes', quand: "Posées souvent après des questions directes. Elles surmontent les difficultés de verbalisation, révèlent les perceptions inconscientes, mettent en évidence les ambivalences, renseignent sur les émotions et les sentiments, surmontent les mécanismes de défense psychologiques.", mots: 'questions indirectes verbalisation inconscientes ambivalences défense' },
        { titre: 'Techniques projectives', quand: "Utilisation d'un stimulus verbal, graphique ou figuratif, caractérisé par un certain degré d'ambiguïté, visant à susciter des projections personnelles chez le répondant (personnalité, opinions, jugements).", mots: 'projectives stimulus ambiguïté projections' },
        { titre: 'Associations de mots', quand: "Un stimulus (= un mot) est proposé au participant, qui répond par la première association qui lui vient à l'esprit. Exemples : savons, détergents.", mots: 'associations de mots stimulus première' },
        { titre: 'Expressive : « Si c’était… »', quand: "Un stimulus verbal ou figuratif est présenté au participant, qui indique ce qu'il en pense : « Si c'était un animal, une émission, une ville, ce serait… ».", mots: 'expressive si c était animal portrait' },
        { titre: 'Technique de la troisième personne', quand: "Le participant décrit les caractéristiques, l'opinion, les attitudes et les comportements d'un personnage fictif qui prend une décision, joue un rôle particulier ou possède quelque chose. Exemple : Sarah et la voiture électrique.", mots: 'troisième personne personnage fictif Sarah' },
      ],
      cartes: [
        { recto: r`Définis une technique projective.`, verso: r`L'utilisation d'un stimulus verbal, graphique ou figuratif, avec un certain degré d'ambiguïté, pour susciter des projections personnelles chez le répondant.` },
        { recto: r`Cite les trois techniques projectives du cours.`, verso: r`Les associations de mots, la technique expressive « Si c'était… », la technique de la troisième personne.` },
        { recto: r`À quoi servent les techniques projectives ?`, verso: r`À faciliter la verbalisation et l'émergence de significations et de croyances inconscientes.` },
        { recto: r`Exemple des détergents : que conclut le cours ?`, verso: r`Le marché des détergents devrait être segmenté en fonction des attitudes des consommateurs (P&G peut positionner ses marques selon ces attitudes).` },
        { recto: r`Pourquoi utiliser des images d'animaux ?`, verso: r`Pour faire émerger des perceptions et des opinions, surmonter les inhibitions et réduire la distance psychologique entre le participant et l'objet de l'étude.` },
        { recto: r`Le personnage fictif de la troisième personne fait quoi ? (3 cas)`, verso: r`Il prend une décision, joue un rôle particulier ou possède quelque chose.` },
      ],
    },
  ],

  questions: [
    /* ---------------------------- approche ---------------------------- */
    { id: 'ap1', notion: 'approche', enonce: r`L'approche qualitative vise à :`, choix: ['quantifier et décrire un phénomène', 'comprendre un phénomène (nouveau)', 'identifier une relation de cause à effet'], bonne: 1,
      pourquoi: [r`C'est l'approche quantitative, celle de la recherche descriptive.`, r`C'est la définition du cours : on connaît peu ou pas le sujet et on collecte de nouvelles idées.`, r`C'est le plan expérimental, celui de la recherche causale.`] },
    { id: 'ap2', notion: 'approche', enonce: r`D'après le cours, quel objectif correspond à la recherche qualitative ?`, choix: ['Comprendre le « POURQUOI »', 'Comprendre le « COMMENT »', 'Comprendre le « QUOI »'], bonne: 2,
      pourquoi: [r`Dans ce cours, le « POURQUOI » est l'objectif de la recherche causale (relation de cause à effet).`, r`Le « COMMENT » est l'objectif de la recherche descriptive (quantitative).`, r`Qualitative : comprendre le « QUOI » d'un phénomène nouveau.`] },
    { id: 'ap3', notion: 'approche', enonce: r`Pour identifier une relation de cause à effet, la recherche causale s'appuie sur :`, choix: ['le plan expérimental', 'le focus group', "l'ethnographie"], bonne: 0,
      pourquoi: [r`Le plan expérimental vise à identifier une relation de cause à effet.`, r`Le focus group est une technique qualitative : il aide à comprendre, pas à prouver une cause.`, r`L'ethnographie est une technique qualitative d'observation.`] },
    { id: 'ap4', notion: 'approche', enonce: r`Dans quelle situation choisit-on une approche qualitative ?`, choix: [r`On connaît bien le sujet et on a une hypothèse à chiffrer`, r`La connaissance du sujet est faible ou inexistante`, r`On veut prouver qu'une cause produit un effet`], bonne: 1,
      pourquoi: [r`Connaissance approfondie et hypothèse : c'est la recherche descriptive (quantitative).`, r`C'est la raison donnée par le cours, avec la collecte de nouvelles idées.`, r`C'est la recherche causale, avec un plan expérimental.`] },
    { id: 'ap5', notion: 'approche', enonce: r`Laquelle de ces techniques est une approche indirecte (déguisée) ?`, choix: ['Les focus groups', "L'ethnographie", 'Les techniques projectives'], bonne: 2,
      pourquoi: [r`Les focus groups sont classés dans l'approche directe (non déguisée).`, r`L'ethnographie est classée dans l'approche directe (non déguisée).`, r`Dans le schéma du cours, les techniques projectives sont la seule famille indirecte.`] },
    { id: 'ap6', notion: 'approche', enonce: r`Dans une approche directe (non déguisée) :`, choix: [r`les objectifs du projet sont communiqués aux répondants ou sont évidents`, r`les objectifs sont dissimulés aux répondants jusqu'à la fin de l'étude`, r`le chercheur n'a pas d'objectif défini`], bonne: 0,
      pourquoi: [r`C'est la définition du cours.`, r`C'est la définition de l'approche indirecte (déguisée).`, r`Toute étude a un objectif. La question est seulement de savoir si le répondant le connaît.`] },
    { id: 'ap7', notion: 'approche', enonce: r`Lequel de ces éléments n'est PAS une technique qualitative listée par le cours ?`, choix: ['Introspection et rétrospection', 'Le plan expérimental', 'Observation / ethnographie'], bonne: 1,
      pourquoi: [r`Elle fait partie de la liste (par exemple, le journal personnel).`, r`Le plan expérimental appartient à la recherche causale, pas aux techniques qualitatives.`, r`Elle fait partie de la liste des cinq techniques.`] },
    { id: 'ap8', notion: 'approche', enonce: r`Une enseigne connaît bien son sujet et veut chiffrer la part de ses clients qui utilisent son application. Quel type de recherche ?`, choix: ['Qualitative', 'Causale', 'Descriptive'], bonne: 2,
      pourquoi: [r`La qualitative sert quand on connaît peu le sujet. Ici on veut quantifier.`, r`La causale cherche une relation de cause à effet. Ici on mesure seulement une proportion.`, r`Quantifier et décrire un phénomène, avec une connaissance approfondie du sujet : recherche descriptive (approche quantitative).`] },
    { id: 'ap9', notion: 'approche', enonce: r`Un consommateur tient un journal personnel de ses achats pendant un mois. Dans la liste du cours, cela relève de :`, choix: [r`l'introspection et la rétrospection`, 'les techniques projectives', 'le focus group'], bonne: 0,
      pourquoi: [r`Le journal personnel est l'exemple donné pour l'introspection et la rétrospection.`, r`Une technique projective utilise un stimulus ambigu pour susciter des projections. Ce n'est pas le cas d'un journal.`, r`Un focus group est un entretien collectif. Le journal est tenu seul.`] },
    { id: 'ap10', notion: 'approche', enonce: r`Le cours dit que les techniques qualitatives peuvent être combinées. Quels exemples donne-t-il ?`, choix: [r`Le plan expérimental et l'enquête`, r`L'ethnographie et l'étude de cas`, r`Le questionnaire et le sondage`], bonne: 1,
      pourquoi: [r`Ce ne sont pas des techniques qualitatives : le plan expérimental est causal, l'enquête est quantitative.`, r`Ce sont les deux exemples de la diapositive.`, r`Ce sont des outils quantitatifs, absents de la liste des techniques qualitatives.`] },
    { id: 'ap-t1', notion: 'approche', trou: true, enonce: r`L'approche qualitative vise à comprendre un phénomène nouveau. Son objectif : comprendre le « ___ ».`, reponses: [['quoi']],
      pourquoi: r`Qualitative : « QUOI ». Descriptive : « COMMENT ». Causale : « POURQUOI ».` },
    { id: 'ap-t2', notion: 'approche', trou: true, enonce: r`Quand les objectifs sont dissimulés aux répondants jusqu'à la fin de l'étude, l'approche est dite ___.`, reponses: [['indirecte', 'indirect', 'déguisée', 'déguisé', 'indirecte (déguisée)', 'indirecte déguisée']],
      pourquoi: r`Approche indirecte (déguisée) : objectifs dissimulés. Approche directe (non déguisée) : objectifs communiqués ou évidents.` },
    { id: 'ap-t3', notion: 'approche', trou: true, enonce: r`Pour identifier une relation de cause à effet, la recherche causale utilise le plan ___.`, reponses: [['expérimental']],
      pourquoi: r`Le plan expérimental vise à identifier une relation de cause à effet (objectif : le « POURQUOI »).` },
    { id: 'ap-t4', notion: 'approche', trou: true, enonce: r`Tableau à compléter. Objectif « COMMENT », quantifier et décrire un phénomène : recherche ___.`, reponses: [['descriptive', 'quantitative', 'descriptive (quantitative)']],
      pourquoi: r`La recherche descriptive utilise l'approche quantitative : elle quantifie et décrit un phénomène.` },
    { id: 'ap-o1', notion: 'approche', ouverte: true, enonce: r`Présentez les trois types de recherche du cours et l'objectif de chacun.`,
      modele: r`La recherche qualitative vise à comprendre un phénomène nouveau quand la connaissance du sujet est faible ou inexistante : son objectif est de comprendre le « quoi ». La recherche descriptive utilise l'approche quantitative pour quantifier et décrire un phénomène : elle suppose une connaissance approfondie du sujet, donc une hypothèse, et répond au « comment ». La recherche causale utilise le plan expérimental pour identifier une relation de cause à effet : elle répond au « pourquoi ».`,
      attendu: [r`Qualitative : <b>comprendre un phénomène (nouveau)</b>, connaissance faible ou inexistante, objectif « QUOI ».`, r`Descriptive : approche <b>quantitative</b>, quantifier et décrire, objectif « COMMENT ».`, r`Causale : <b>plan expérimental</b>, relation de cause à effet, objectif « POURQUOI ».`, r`Descriptive et causale supposent une connaissance approfondie du sujet, donc une <b>hypothèse</b>.`] },
    { id: 'ap-o2', notion: 'approche', ouverte: true, enonce: r`Quelle différence entre une approche directe et une approche indirecte en recherche qualitative ? Donnez une technique pour chacune.`,
      modele: r`Dans l'approche directe (non déguisée), les objectifs du projet sont communiqués aux répondants ou sont évidents : c'est le cas des focus groups, des entretiens en profondeur et semi-structurés et de l'ethnographie. Dans l'approche indirecte (déguisée), les objectifs sont dissimulés aux répondants jusqu'à la fin de l'étude : c'est le cas des techniques projectives.`,
      attendu: [r`Directe = <b>non déguisée</b> : objectifs communiqués aux répondants ou évidents.`, r`Indirecte = <b>déguisée</b> : objectifs dissimulés (jusqu'à la fin de l'étude).`, r`Exemples directs : focus groups, entretiens en profondeur et semi-structurés, ethnographie.`, r`Exemple indirect : <b>techniques projectives</b>.`] },

    /* ---------------------------- entretien ---------------------------- */
    { id: 'en1', notion: 'entretien', enonce: r`Un entretien en profondeur est :`, choix: [r`un entretien de groupe mené par un modérateur`, r`un entretien individuel au cours duquel un intervieweur pose des questions à un participant`, r`un questionnaire à réponses fermées rempli seul`], bonne: 1,
      pourquoi: [r`C'est la définition du focus group.`, r`C'est la définition du cours : une conversation initiée par l'intervieweur, avec un guide semi-structuré.`, r`Un questionnaire fermé relève de l'enquête quantitative. L'entretien est une conversation.`] },
    { id: 'en2', notion: 'entretien', enonce: r`Quelle différence entre l'entretien en profondeur et l'entretien semi-structuré ?`, choix: [r`L'entretien en profondeur est plus flexible et ouvert, le semi-structuré plus structuré`, r`Seul le semi-structuré utilise un guide`, r`L'entretien en profondeur se fait en groupe`], bonne: 0,
      pourquoi: [r`C'est le curseur de la diapositive : les deux sont flexibles, l'un plus que l'autre.`, r`Les deux méthodes utilisent un protocole flexible pour guider l'entretien.`, r`Les deux sont des entretiens individuels. L'entretien de groupe est le focus group.`] },
    { id: 'en3', notion: 'entretien', enonce: r`Le « protocole ou guide » désigne :`, choix: [r`le lieu où se déroule l'entretien`, r`la personne qui répond aux questions`, r`l'écrit qui décrit comment mener l'entretien`], bonne: 2,
      pourquoi: [r`Le lieu ou environnement, c'est le cadre.`, r`La personne qui répond, c'est le participant (répondant ou informateur).`, r`C'est la définition du cours. Il peut être adapté à chaque participant ou affiné après plusieurs entretiens.`] },
    { id: 'en4', notion: 'entretien', enonce: r`Dans le vocabulaire du cours, le « cadre » est :`, choix: [r`le lieu ou environnement dans lequel se déroule l'entretien`, r`la liste des questions à poser`, r`le nombre de participants à interroger`], bonne: 0,
      pourquoi: [r`C'est la définition exacte.`, r`La liste des questions fait partie du protocole (ou guide).`, r`Le nombre de participants relève de l'échantillonnage.`] },
    { id: 'en5', notion: 'entretien', enonce: r`Quelle est la durée d'un entretien en profondeur ?`, choix: ['Environ 1h30/2h', "Au moins 30 minutes, jusqu'à 1h30", '5 à 10 minutes'], bonne: 1,
      pourquoi: [r`C'est la durée d'une session de focus group.`, r`La durée est longue : au moins 30 minutes, jusqu'à 1h30.`, r`C'est beaucoup trop court pour une compréhension approfondie.`] },
    { id: 'en6', notion: 'entretien', enonce: r`Lequel de ces comportements l'intervieweur doit-il éviter ?`, choix: [r`Laisser au répondant le temps de répondre`, r`Instaurer une relation positive avec le participant`, r`Suggérer des réponses`], bonne: 2,
      pourquoi: [r`C'est au contraire demandé : ne pas se précipiter.`, r`C'est demandé, afin de faciliter la libre expression du participant.`, r`Le cours l'interdit, comme le fait de juger ou de se précipiter.`] },
    { id: 'en7', notion: 'entretien', enonce: r`Une banque veut explorer le rapport de ses clients à l'endettement, un sujet sensible. D'après le cours, quelle technique est la plus adaptée ?`, choix: ['Un focus group', 'Des entretiens en profondeur', 'Un plan expérimental'], bonne: 1,
      pourquoi: [r`En groupe, les participants sont inhibés devant des inconnus : mauvais choix pour un sujet sensible.`, r`Le cours dit que les entretiens sont adaptés pour étudier des sujets sensibles.`, r`Le plan expérimental sert à tester une relation de cause à effet, pas à explorer un vécu.`] },
    { id: 'en8', notion: 'entretien', enonce: r`Quel autre nom le cours donne-t-il au participant ?`, choix: ['Le modérateur', 'Le répondant ou informateur', "L'intervieweur"], bonne: 1,
      pourquoi: [r`Le modérateur guide un focus group.`, r`Le participant est également appelé répondant ou informateur.`, r`L'intervieweur est celui qui pose les questions.`] },
    { id: 'en9', notion: 'entretien', enonce: r`Les deux types d'entretien utilisent un protocole flexible. Cela veut dire que :`, choix: [r`l'intervieweur peut adapter l'ordre des questions et leur formulation en fonction des réponses`, r`l'intervieweur peut se passer de guide`, r`le participant choisit lui-même les questions`], bonne: 0,
      pourquoi: [r`C'est la liberté que le cours laisse à l'intervieweur.`, r`Flexible ne veut pas dire absent : l'entretien repose sur un guide semi-structuré.`, r`C'est l'intervieweur qui initie et guide le dialogue.`] },
    { id: 'en10', notion: 'entretien', enonce: r`Un entretien peut-il être mené dans un lieu public ?`, choix: [r`Non, jamais`, r`Oui, mais le sujet de l'entretien doit être pris en compte`, r`Oui, c'est le cadre recommandé`], bonne: 1,
      pourquoi: [r`Le cours l'autorise, sous condition.`, r`C'est ce que dit la diapositive : possible, mais pas pour n'importe quel sujet.`, r`Le cadre recommandé est un endroit calme, sans la présence d'autres personnes.`] },
    { id: 'en11', notion: 'entretien', enonce: r`Un cabinet doit recueillir l'avis de directeurs commerciaux, des experts au planning chargé. Quelle technique le cours recommande-t-il ?`, choix: ['Des entretiens', 'Les associations de mots', 'Un journal personnel'], bonne: 0,
      pourquoi: [r`Le cours conseille les entretiens lorsqu'il faut impliquer des participants experts (par exemple, des managers).`, r`C'est une technique projective, utile quand la verbalisation est difficile. Rien ne l'indique ici.`, r`Le journal personnel relève de l'introspection. Le cours cite l'entretien pour les experts.`] },
    { id: 'en12', notion: 'entretien', enonce: r`Quels sont les deux avantages des entretiens cités par le cours ?`, choix: [r`Ils donnent des données riches et sont extrêmement flexibles`, r`Ils donnent des résultats chiffrés et représentatifs`, r`Ils permettent d'observer les interactions entre participants`], bonne: 0,
      pourquoi: [r`Données riches (c'est-à-dire qualitatives), portrait riche et détaillé du sujet ; extrêmement flexibles : adaptés à une grande variété de sujets, ajustables au participant.`, r`Les données d'entretien sont qualitatives, et la représentativité n'est pas la priorité en qualitatif.`, r`L'entretien est individuel. L'interaction entre participants est l'objet du focus group.`] },
    { id: 'en-t1', notion: 'entretien', trou: true, enonce: r`L'écrit qui décrit comment mener l'entretien s'appelle le protocole ou ___.`, reponses: [['guide', "guide d'entretien"]],
      pourquoi: r`Protocole ou guide : écrit qui décrit comment mener l'entretien.` },
    { id: 'en-t2', notion: 'entretien', trou: true, enonce: r`Un entretien en profondeur est long : au moins ___ minutes, jusqu'à 1h30.`, reponses: [['30', 'trente']],
      pourquoi: r`Durée = longue, au moins 30 minutes, jusqu'à 1h30.` },
    { id: 'en-t3', notion: 'entretien', trou: true, enonce: r`Le lieu ou environnement dans lequel se déroule l'entretien s'appelle le ___.`, reponses: [['cadre']],
      pourquoi: r`Cadre : lieu ou environnement dans lequel se déroule l'entretien. Il doit être exempt de distractions.` },
    { id: 'en-t4', notion: 'entretien', trou: true, enonce: r`L'entretien en profondeur est une technique de recherche adaptée aux objectifs ___.`, reponses: [['exploratoires', 'exploratoire']],
      pourquoi: r`Comme le focus group, l'entretien est adapté aux objectifs exploratoires.` },
    { id: 'en-o1', notion: 'entretien', ouverte: true, enonce: r`Définissez l'entretien en profondeur ou semi-structuré et indiquez dans quels cas il faut l'utiliser.`,
      modele: r`C'est une méthode de recherche qualitative, adaptée aux objectifs exploratoires : un entretien individuel au cours duquel un intervieweur pose des questions à un participant, sous la forme d'une conversation qui repose sur un guide semi-structuré. Il sert à obtenir une compréhension approfondie des attitudes, perceptions et expériences des consommateurs. On l'utilise pour mettre au jour les motivations, croyances, attitudes et émotions, pour explorer les sentiments et associations inconscientes, pour aborder des sujets sensibles et pour interroger des participants experts comme des managers.`,
      attendu: [r`Entretien <b>individuel</b> : un intervieweur, un participant, une conversation.`, r`Repose sur un <b>guide semi-structuré</b> (protocole flexible).`, r`Technique qualitative adaptée aux <b>objectifs exploratoires</b>.`, r`Cas d'usage : motivations, croyances, attitudes, émotions ; associations inconscientes ; <b>sujets sensibles</b> ; <b>experts</b>.`] },
    { id: 'en-o2', notion: 'entretien', ouverte: true, enonce: r`Vous devez mener un entretien en profondeur. Décrivez le cadre à mettre en place : durée, attitude de l'intervieweur, lieu.`,
      modele: r`L'entretien est long : au moins 30 minutes, jusqu'à 1h30. L'intervieweur instaure une relation positive avec le participant pour faciliter sa libre expression : il ne juge pas, ne suggère pas de réponses et ne se précipite pas, il laisse au répondant le temps de répondre. Le cadre doit être exempt de distractions, de préférence un endroit calme sans la présence d'autres personnes. Un lieu public reste possible, mais il faut tenir compte du sujet de l'entretien.`,
      attendu: [r`Durée : <b>au moins 30 minutes, jusqu'à 1h30</b>.`, r`<b>Relation positive</b> pour faciliter la libre expression.`, r`Ne pas juger, ne pas suggérer de réponses, ne pas se précipiter.`, r`Cadre <b>exempt de distractions</b> : endroit calme, sans autres personnes ; lieu public possible selon le sujet.`] },

    /* ---------------------------- protocole ---------------------------- */
    { id: 'pr1', notion: 'protocole', enonce: r`Pourquoi le protocole d'entretien augmente-t-il la fiabilité des résultats ?`, choix: [r`Parce qu'il rend l'échantillon représentatif`, r`Parce qu'il garantit que tous les entretiens sont menés de manière cohérente`, r`Parce qu'il transforme les réponses en chiffres`], bonne: 1,
      pourquoi: [r`La représentativité dépend de l'échantillonnage, et ce n'est pas la priorité en qualitatif.`, r`C'est le rappel du cours : mêmes instructions pour chaque entretien, donc cohérence.`, r`Les données restent qualitatives. Le protocole organise la conduite de l'entretien.`] },
    { id: 'pr2', notion: 'protocole', enonce: r`Par quelles questions commence un protocole d'entretien ?`, choix: ['Les questions sensibles', 'Les questions centrales (core questions)', 'Les questions brise-glace'], bonne: 2,
      pourquoi: [r`Les sensitive questions viennent en dernier dans le schéma du cours.`, r`Les core questions viennent en deuxième, après les brise-glace.`, r`On commence par des questions faciles à répondre, par exemple ce que fait le répondant.`] },
    { id: 'pr3', notion: 'protocole', enonce: r`« Pouvez-vous m'en dire plus sur cet aspect ? » est un exemple de :`, choix: ['relance (probing)', 'question brise-glace', 'question factuelle'], bonne: 0,
      pourquoi: [r`C'est l'une des trois phrases de relance citées par le cours.`, r`Une question brise-glace ouvre l'entretien avec un sujet facile. Ici on approfondit une réponse déjà donnée.`, r`Une question factuelle demande un fait (« Quels plats préparent-ils ? »). Ici on fait développer.`] },
    { id: 'pr4', notion: 'protocole', enonce: r`Quel est le bon ordre des questions dans un protocole ?`, choix: ['Sensitive questions, core questions, ice-breaking questions', 'Ice-breaking questions, core questions, sensitive questions', 'Core questions, ice-breaking questions, sensitive questions'], bonne: 1,
      pourquoi: [r`C'est l'ordre inverse de celui du schéma : les questions sensibles viennent en dernier.`, r`C'est l'ordre du schéma : brise-glace, questions centrales, questions sensibles.`, r`Les brise-glace servent à ouvrir l'entretien : elles ne peuvent pas venir en deuxième.`] },
    { id: 'pr5', notion: 'protocole', enonce: r`La technique du laddering (échelonnage) consiste en :`, choix: [r`une série de questions qui vont des caractéristiques d'un événement ou d'un phénomène vers les caractéristiques de l'individu`, r`des phrases comme « Pouvez-vous donner un exemple ? »`, r`des questions faciles posées en début d'entretien`], bonne: 0,
      pourquoi: [r`C'est la définition du cours. Elle permet de cartographier le réseau de significations.`, r`C'est la technique de la relance (probing).`, r`Ce sont les questions brise-glace.`] },
    { id: 'pr6', notion: 'protocole', enonce: r`Au début de l'entretien, l'intervieweur doit notamment :`, choix: [r`donner son opinion sur le sujet`, r`demander le consentement du participant pour prendre part à l'entretien et être enregistré`, r`proposer une liste de réponses possibles`], bonne: 1,
      pourquoi: [r`Donner son avis influencerait le participant. L'intervieweur ne juge pas et ne suggère rien.`, r`C'est le point que la diapositive met en rouge.`, r`Ce serait suggérer des réponses, ce que le cours interdit.`] },
    { id: 'pr7', notion: 'protocole', enonce: r`« Quels plats préparent-ils ? » puis « Que pensez-vous de la variété de l'offre ? ». Que montre cet enchaînement ?`, choix: [r`Une question d'opinion suivie d'une question factuelle`, r`Deux questions de relance`, r`Une question factuelle suivie d'une question basée sur l'opinion`], bonne: 2,
      pourquoi: [r`C'est l'inverse : les plats sont un fait, la variété de l'offre un avis.`, r`Une relance fait préciser une réponse (« Pouvez-vous donner un exemple ? »). Ici ce sont deux nouvelles questions.`, r`C'est la règle du cours : questions factuelles, suivies de questions basées sur l'opinion.`] },
    { id: 'pr8', notion: 'protocole', enonce: r`Un guide d'entretien contient la question « Trouvez-vous notre application pratique ? ». Quel est le problème ?`, choix: [r`Elle appelle une réponse par oui ou non`, r`C'est une question trop factuelle`, r`C'est une question de relance mal placée`], bonne: 0,
      pourquoi: [r`Le cours demande d'éviter les questions qui appellent un oui ou un non : il faut une question ouverte.`, r`Elle porte sur un avis, pas sur un fait. Le défaut est son format fermé.`, r`Ce n'est pas une relance : elle ne rebondit sur aucune réponse.`] },
    { id: 'pr9', notion: 'protocole', enonce: r`Le protocole indique ce que l'intervieweur doit dire à trois moments. Lequel n'en fait PAS partie ?`, choix: [r`En clôturant l'entretien`, r`Pendant le codage des données`, r`Juste avant de commencer l'entretien`], bonne: 1,
      pourquoi: [r`C'est l'un des trois moments cités.`, r`Le codage appartient à l'analyse. Les trois moments : en préparant le cadre, juste avant de commencer, en clôturant.`, r`C'est l'un des trois moments cités.`] },
    { id: 'pr10', notion: 'protocole', enonce: r`Un mini-guide sur la gestion du budget commence par : « Que ressentez-vous quand votre compte est à découvert ? ». Quelle règle n'est pas respectée ?`, choix: [r`Les questions doivent être ouvertes`, r`On commence par des questions brise-glace et factuelles, les questions sensibles viennent à la fin`, r`Il faut une relance après chaque question`], bonne: 1,
      pourquoi: [r`La question est bien ouverte. Le problème est sa place.`, r`C'est une question sensible, et de sentiment, placée en ouverture. Ordre du cours : ice-breaking, core, sensitive ; factuel avant opinions/sentiments.`, r`La relance s'utilise quand une réponse mérite d'être creusée, pas systématiquement.`] },
    { id: 'pr11', notion: 'protocole', enonce: r`Dans le mini-guide du travail de groupe, combien de questions ouvertes faut-il préparer, et dans quel ordre ?`, choix: [r`4 à 5 questions : les factuelles d'abord, puis les opinions/sentiments`, r`4 à 5 questions : les opinions d'abord, puis les faits`, r`Une vingtaine de questions fermées classées par thème`], bonne: 0,
      pourquoi: [r`C'est la consigne du Rendu 2 : 4 à 5 questions ouvertes, relances, ordre logique du factuel vers les opinions/sentiments.`, r`L'ordre est inversé : on commence par le factuel.`, r`Le guide demande des questions ouvertes, et seulement 4 à 5.`] },
    { id: 'pr-t1', notion: 'protocole', trou: true, enonce: r`Demander « Pouvez-vous donner un exemple ? » pour faire préciser une réponse, c'est la technique de la relance, en anglais ___.`, reponses: [['probing']],
      pourquoi: r`Technique de la relance (probing) : « Pouvez-vous donner un exemple ? », « Pouvez-vous m'en dire plus sur cet aspect ? ».` },
    { id: 'pr-t2', notion: 'protocole', trou: true, enonce: r`Dans un protocole d'entretien, on évite les questions qui appellent un oui ou un non : la question doit être une question ___.`, reponses: [['ouverte', 'ouvertes']],
      pourquoi: r`« Faites attention au format de la question : elle doit être une question ouverte ! »` },
    { id: 'pr-t3', notion: 'protocole', trou: true, enonce: r`On pose d'abord des questions factuelles, suivies de questions basées sur l'___.`, reponses: [['opinion', 'opinions']],
      pourquoi: r`Exemple du cours : « Quels plats préparent-ils ? » (fait) puis « Que pensez-vous de la variété de l'offre ? » (opinion).` },
    { id: 'pr-t4', notion: 'protocole', trou: true, enonce: r`La technique qui cartographie le réseau de significations lié à un événement ou un phénomène s'appelle le ___.`, reponses: [['laddering', 'échelonnage', 'laddering (échelonnage)']],
      pourquoi: r`Laddering (échelonnage) : des caractéristiques de l'événement ou du phénomène vers les caractéristiques de l'individu.` },
    { id: 'pr-t5', notion: 'protocole', trou: true, enonce: r`Au début de l'entretien, l'intervieweur demande le ___ du participant pour prendre part à l'entretien et être enregistré en audio/vidéo.`, reponses: [['consentement', 'accord']],
      pourquoi: r`Demander le consentement du participant est le dernier point de la liste, mis en rouge sur la diapositive.` },
    { id: 'pr-o1', notion: 'protocole', ouverte: true, enonce: r`Vous préparez un guide d'entretien sur la cafétéria de votre école. Expliquez comment vous construisez et ordonnez vos questions.`,
      modele: r`Je divise les sujets en sections organisées selon un ordre logique : des questions brise-glace faciles pour commencer, puis les questions centrales, et les questions sensibles à la fin. Toutes mes questions sont ouvertes : je remplace « Aimez-vous manger à la cafétéria ? » par « Pourriez-vous décrire les aspects positifs et négatifs de la cafétéria ? ». Je pose d'abord des questions factuelles (« Quels plats préparent-ils ? ») puis des questions d'opinion (« Que pensez-vous de la variété de l'offre ? »). Je prévois des relances comme « Pouvez-vous donner un exemple ? » et plusieurs questions pour chaque élément de l'étude.`,
      attendu: [r`Ordre : <b>ice-breaking, core, sensitive</b> ; sections/thèmes en ordre logique.`, r`Uniquement des <b>questions ouvertes</b> (pas de oui/non), avec un exemple reformulé.`, r`<b>Factuelles</b> d'abord, puis <b>opinion</b>.`, r`Des <b>relances (probing)</b> prévues.`, r`Plusieurs questions pour chaque élément de l'étude.`] },
    { id: 'pr-o2', notion: 'protocole', ouverte: true, enonce: r`Que doit faire l'intervieweur au tout début d'un entretien, d'après le protocole ?`,
      modele: r`Il se présente et remercie le participant, explique les objectifs de l'entretien et pourquoi le participant a été sélectionné, et indique la durée. Il précise si et comment les informations seront tenues confidentielles et si l'entretien sera enregistré. Enfin, il demande le consentement du participant pour prendre part à l'entretien et être enregistré en audio/vidéo.`,
      attendu: [r`Se présenter et <b>remercier</b>.`, r`Expliquer les <b>objectifs</b> et la raison de la <b>sélection</b> du participant.`, r`Indiquer la <b>durée</b>.`, r`<b>Confidentialité</b> et <b>enregistrement</b>.`, r`Demander le <b>consentement</b> (participer et être enregistré).`] },
    { id: 'pr-o3', notion: 'protocole', ouverte: true, enonce: r`La question « Aimez-vous manger à la cafétéria de l'école ? » figure dans un guide d'entretien. Expliquez pourquoi elle pose problème, reformulez-la et proposez une relance.`,
      modele: r`Cette question appelle une réponse par oui ou non : elle ne facilite pas l'élaboration personnelle du participant, alors qu'une question de protocole doit être ouverte. Je la reformule : « Pourriez-vous décrire les aspects positifs et négatifs de la cafétéria de l'école ? ». Si la réponse reste courte, je relance (probing) : « Pouvez-vous donner un exemple ? » ou « Pouvez-vous m'en dire plus sur cet aspect ? ».`,
      attendu: [r`Le défaut : question <b>fermée</b>, réponse par oui ou non.`, r`La règle : une <b>question ouverte</b>, qui facilite l'élaboration personnelle.`, r`Une reformulation ouverte (décrire les aspects positifs et négatifs).`, r`Une phrase de <b>relance (probing)</b>.`] },

    /* ---------------------------- echantillon ---------------------------- */
    { id: 'ec1', notion: 'echantillon', enonce: r`Pour des entretiens qualitatifs, on utilise généralement un échantillonnage :`, choix: ['probabiliste', 'non probabiliste', 'exhaustif (toute la population)'], bonne: 1,
      pourquoi: [r`Le cours dit l'inverse : la représentativité n'est pas la priorité en qualitatif.`, r`Non probabiliste : priorité aux cas riches en informations plutôt qu'à la représentativité.`, r`L'échantillon qualitatif est au contraire généralement petit : 5 à 30 entretiens.`] },
    { id: 'ec2', notion: 'echantillon', enonce: r`En échantillonnage qualitatif, la priorité va :`, choix: [r`aux cas riches en informations`, r`à la représentativité de la population`, r`au plus grand nombre de participants possible`], bonne: 0,
      pourquoi: [r`C'est la règle du cours : des cas riches en informations plutôt que la représentativité.`, r`La représentativité est justement ce qu'on ne met pas en priorité.`, r`L'échantillon reste généralement petit. On s'arrête à la saturation.`] },
    { id: 'ec3', notion: 'echantillon', enonce: r`« Les participants recrutent d'autres individus pertinents. » De quel échantillonnage s'agit-il ?`, choix: ['Raisonné', 'Par quotas', 'Boule de neige'], bonne: 2,
      pourquoi: [r`Raisonné : le chercheur sélectionne selon des critères spécifiques.`, r`Quotas : on garantit la diversité selon des caractéristiques clés.`, r`C'est la définition de la boule de neige : l'échantillon grossit de proche en proche.`] },
    { id: 'ec4', notion: 'echantillon', enonce: r`L'échantillonnage raisonné, c'est :`, choix: [r`la sélection des participants selon des critères spécifiques`, r`un tirage au sort dans la population`, r`le recrutement de participants par d'autres participants`], bonne: 0,
      pourquoi: [r`C'est la définition du cours.`, r`Un tirage au sort serait probabiliste. Le raisonné est non probabiliste.`, r`C'est l'échantillonnage boule de neige.`] },
    { id: 'ec5', notion: 'echantillon', enonce: r`À quoi sert l'échantillonnage par quotas dans une étude qualitative ?`, choix: [r`À atteindre la saturation plus vite`, r`À garantir la diversité selon des caractéristiques clés`, r`À laisser les participants recruter leurs proches`], bonne: 1,
      pourquoi: [r`La saturation dépend de ce que disent les participants, pas de la méthode de sélection.`, r`C'est la définition du cours.`, r`C'est la boule de neige.`] },
    { id: 'ec6', notion: 'echantillon', enonce: r`Quelle est la taille habituelle d'un échantillon d'entretiens qualitatifs ?`, choix: ['6 à 8 participants', '5 à 30 entretiens', 'Plusieurs centaines de répondants'], bonne: 1,
      pourquoi: [r`6 à 8, c'est le nombre de participants d'un focus group.`, r`Taille généralement petite : 5 à 30 entretiens.`, r`Ce sont des tailles d'enquête quantitative.`] },
    { id: 'ec7', notion: 'echantillon', enonce: r`La saturation des données est atteinte :`, choix: [r`quand tous les quotas sont remplis`, r`quand on a mené 30 entretiens`, r`lorsqu'aucune nouvelle information n'émerge`], bonne: 2,
      pourquoi: [r`Les quotas garantissent la diversité. Ils ne disent pas quand s'arrêter.`, r`30 est le haut de la fourchette habituelle, pas un seuil : le nombre ne peut pas être déterminé a priori.`, r`C'est la définition du cours.`] },
    { id: 'ec8', notion: 'echantillon', enonce: r`Après 12 entretiens, une équipe constate que les 3 derniers n'ont apporté aucune idée nouvelle. Que conclure ?`, choix: [r`La saturation des données est atteinte : on peut arrêter`, r`Il faut continuer jusqu'à 30 entretiens`, r`L'échantillon est maintenant représentatif`], bonne: 0,
      pourquoi: [r`Aucune nouvelle information n'émerge : c'est la saturation, qui détermine la taille de l'échantillon.`, r`Il n'y a pas de nombre obligatoire. 5 à 30 est une fourchette habituelle.`, r`La saturation ne dit rien de la représentativité, qui n'est pas l'objectif ici.`] },
    { id: 'ec9', notion: 'echantillon', enonce: r`Le nombre d'entretiens à mener :`, choix: [r`est fixé avant l'étude par une formule`, r`ne peut pas être déterminé a priori`, r`est toujours égal à 30`], bonne: 1,
      pourquoi: [r`Aucune formule ici : c'est la saturation des données qui décide.`, r`On ne sait pas d'avance quand plus rien de nouveau n'émergera.`, r`30 est seulement le haut de la fourchette habituelle.`] },
    { id: 'ec10', notion: 'echantillon', enonce: r`Une chercheuse décide d'interroger uniquement des clients qui ont résilié leur abonnement dans les trois derniers mois. Quel échantillonnage ?`, choix: ['Boule de neige', 'Raisonné', 'Probabiliste'], bonne: 1,
      pourquoi: [r`Personne ne recrute personne ici : c'est la chercheuse qui choisit.`, r`Elle sélectionne les participants selon un critère spécifique : échantillonnage raisonné.`, r`Il n'y a aucun tirage au sort. C'est un choix délibéré, donc non probabiliste.`] },
    { id: 'ec11', notion: 'echantillon', enonce: r`Lequel de ces points n'est PAS un point clé de la sélection de l'échantillon selon le cours ?`, choix: [r`Définir des critères de sélection clairs`, r`Assurer une variété de points de vue`, r`Viser la représentativité statistique`], bonne: 2,
      pourquoi: [r`C'est le premier des trois points clés.`, r`C'est le deuxième des trois points clés.`, r`Le cours donne la priorité aux cas riches en informations plutôt qu'à la représentativité. Le troisième point clé est l'accès, la disponibilité et les questions éthiques.`] },
    { id: 'ec-t1', notion: 'echantillon', trou: true, enonce: r`En recherche qualitative, on utilise généralement un échantillonnage non ___.`, reponses: [['probabiliste']],
      pourquoi: r`Échantillonnage non probabiliste : priorité aux cas riches en informations plutôt qu'à la représentativité.` },
    { id: 'ec-t2', notion: 'echantillon', trou: true, enonce: r`La taille de l'échantillon est déterminée par la ___ des données : on s'arrête lorsqu'aucune nouvelle information n'émerge.`, reponses: [['saturation']],
      pourquoi: r`Saturation des données : aucune nouvelle information n'émerge. Le nombre d'entretiens ne peut pas être déterminé a priori.` },
    { id: 'ec-t3', notion: 'echantillon', trou: true, enonce: r`Tableau à compléter. « Les participants recrutent d'autres individus pertinents » : échantillonnage ___.`, reponses: [['boule de neige', 'en boule de neige', 'par boule de neige']],
      pourquoi: r`Boule de neige : les participants recrutent d'autres individus pertinents.` },
    { id: 'ec-t4', notion: 'echantillon', trou: true, enonce: r`Tableau à compléter. « Sélection des participants selon des critères spécifiques » : échantillonnage ___.`, reponses: [['raisonné']],
      pourquoi: r`Raisonné : sélection selon des critères spécifiques. Quotas : diversité selon des caractéristiques clés.` },
    { id: 'ec-o1', notion: 'echantillon', ouverte: true, enonce: r`Comment décide-t-on du nombre d'entretiens à mener dans une étude qualitative ?`,
      modele: r`La taille de l'échantillon est généralement petite, de 5 à 30 entretiens. Elle est déterminée par la saturation des données, c'est-à-dire le moment où aucune nouvelle information n'émerge des entretiens. Le nombre d'entretiens ne peut donc pas être déterminé a priori : on arrête quand les nouveaux entretiens n'apprennent plus rien.`,
      attendu: [r`Taille <b>petite</b> : 5 à 30 entretiens.`, r`Critère d'arrêt : la <b>saturation des données</b>.`, r`Définition : <b>aucune nouvelle information n'émerge</b>.`, r`Le nombre <b>ne peut pas être déterminé a priori</b>.`] },
    { id: 'ec-o2', notion: 'echantillon', ouverte: true, enonce: r`Une marque de vélos électriques veut interroger des utilisateurs. Quel type d'échantillonnage recommandez-vous, et quelles techniques peut-elle utiliser pour choisir les participants ?`,
      modele: r`Je recommande un échantillonnage non probabiliste : en qualitatif, on donne la priorité aux cas riches en informations plutôt qu'à la représentativité. La marque peut utiliser un échantillonnage raisonné (sélectionner selon des critères spécifiques, par exemple l'usage quotidien du vélo), un échantillonnage boule de neige (les participants recrutent d'autres utilisateurs pertinents) ou un échantillonnage par quotas pour garantir la diversité selon des caractéristiques clés. Elle doit définir des critères de sélection clairs, assurer une variété de points de vue et tenir compte de l'accès, de la disponibilité et des questions éthiques.`,
      attendu: [r`Échantillonnage <b>non probabiliste</b>.`, r`Justification : <b>cas riches en informations</b> plutôt que représentativité.`, r`Les trois techniques : <b>raisonné</b>, <b>boule de neige</b>, <b>par quotas</b>, avec leur principe.`, r`Points clés : critères clairs, variété de points de vue, accès / disponibilité / éthique.`] },

    /* ---------------------------- analyse ---------------------------- */
    { id: 'an1', notion: 'analyse', enonce: r`L'analyse thématique est :`, choix: [r`le calcul de la fréquence de chaque réponse à un questionnaire`, r`l'identification de thèmes récurrents entre et au sein des entretiens`, r`le test d'une relation de cause à effet`], bonne: 1,
      pourquoi: [r`C'est une analyse quantitative de questionnaire, pas une analyse de discours.`, r`C'est la définition du cours. Elle vaut aussi pour les focus groups et les autres sources de données qualitatives.`, r`C'est l'objet du plan expérimental (recherche causale).`] },
    { id: 'an2', notion: 'analyse', enonce: r`Un thème, c'est :`, choix: [r`une citation mot pour mot d'un participant`, r`une courte expression qui résume un extrait de données`, r`une caractéristique récurrente dans le discours des participants, que le chercheur juge pertinente pour la question de recherche`], bonne: 2,
      pourquoi: [r`Une citation mot pour mot est un verbatim.`, r`Une courte expression qui résume un extrait est un code.`, r`C'est la définition du cours : récurrent dans le discours et pertinent pour la question de recherche.`] },
    { id: 'an3', notion: 'analyse', enonce: r`Quelle est la première étape de l'analyse des données qualitatives ?`, choix: [r`La transcription de l'entretien`, r`Le codage de l'ensemble des données`, r`L'élaboration du livre de codes`], bonne: 0,
      pourquoi: [r`On commence par mettre l'entretien par écrit.`, r`Le codage de l'ensemble des données est la sixième et dernière étape.`, r`Le livre de codes s'élabore à l'étape 3, après la transcription et la lecture.`] },
    { id: 'an4', notion: 'analyse', enonce: r`Quelle est la dernière étape (étape 6) de l'analyse ?`, choix: [r`L'affinement du livre de codes`, r`L'analyse de l'ensemble des données, le codage`, r`Le partage des notes, codes et thèmes`], bonne: 1,
      pourquoi: [r`L'affinement du livre de codes est l'étape 5.`, r`Une fois le livre de codes affiné, on code toutes les données.`, r`Le partage dans l'équipe est l'étape 4.`] },
    { id: 'an5', notion: 'analyse', enonce: r`Quelle étape vient juste après « Les chercheurs lisent les textes » ?`, choix: [r`L'identification des codes et des thèmes (élaboration du livre de codes)`, r`L'affinement du livre de codes`, r`La transcription de l'entretien`], bonne: 0,
      pourquoi: [r`Étape 3 : après avoir lu, on identifie les codes et les thèmes.`, r`On ne peut pas affiner un livre de codes avant de l'avoir élaboré (étape 3) et partagé (étape 4).`, r`La transcription est l'étape 1 : elle précède la lecture.`] },
    { id: 'an6', notion: 'analyse', enonce: r`À quel moment l'analyse des données qualitatives commence-t-elle ?`, choix: [r`Une fois tous les entretiens terminés`, r`Pendant la collecte des données`, r`Avant le premier entretien`], bonne: 1,
      pourquoi: [r`C'est l'erreur classique : attendre la fin empêche d'améliorer le guide en cours de route.`, r`C'est le message de la diapositive : après chaque entretien, on lit les notes, on transcrit, on analyse.`, r`Avant le premier entretien, il n'y a encore aucune donnée à analyser.`] },
    { id: 'an7', notion: 'analyse', enonce: r`Dans le cycle du cours, que fait-on entre deux entretiens, après avoir lu les notes, transcrit et analysé ?`, choix: [r`On modifie le guide`, r`On rédige le rapport final`, r`On tire au sort le participant suivant`], bonne: 0,
      pourquoi: [r`Ce qu'on vient d'apprendre sert à ajuster le guide avant l'entretien suivant.`, r`Le rapport vient à la fin, après la saturation et le codage de l'ensemble des données.`, r`L'échantillonnage qualitatif est non probabiliste : on ne tire pas au sort.`] },
    { id: 'an8', notion: 'analyse', enonce: r`Un thème peut apparaître :`, choix: [r`seulement s'il est présent dans tous les entretiens`, r`dans plusieurs cas/documents ou au sein d'un seul`, r`seulement dans un entretien à la fois`], bonne: 1,
      pourquoi: [r`Le cours n'exige pas qu'il soit partout.`, r`C'est le N.B. de la diapositive : entre les entretiens ou au sein d'un seul.`, r`Un thème peut justement revenir entre plusieurs entretiens.`] },
    { id: 'an9', notion: 'analyse', enonce: r`D'après le cours, l'analyse des données qualitatives peut être réalisée manuellement ou à l'aide d'un logiciel comme :`, choix: ['Nvivo', 'Qualtrics', 'Excel'], bonne: 0,
      pourquoi: [r`C'est le logiciel cité sur la diapositive des étapes.`, r`Dans ce cours, Qualtrics sert à construire des questionnaires.`, r`Dans ce cours, Excel sert aux analyses statistiques.`] },
    { id: 'an10', notion: 'analyse', enonce: r`Dans le cycle entretien, analyse, modification du guide, quand arrête-t-on la collecte ?`, choix: [r`Quand le guide n'a plus été modifié deux fois de suite`, r`À la saturation`, r`Quand le livre de codes contient 30 codes`], bonne: 1,
      pourquoi: [r`Le cours ne donne pas cette règle. Le critère est la saturation.`, r`Le cycle se termine quand aucune nouvelle information n'émerge.`, r`Aucun nombre de codes n'est fixé par le cours.`] },
    { id: 'an11', notion: 'analyse', enonce: r`Une équipe réalise ses 15 entretiens en deux semaines, puis commence seulement à transcrire et analyser. Quelle critique peut-on faire ?`, choix: [r`L'analyse doit commencer pendant la collecte, pour pouvoir modifier le guide et repérer la saturation`, r`Il fallait d'abord élaborer le livre de codes avant le premier entretien`, r`15 entretiens ne suffisent jamais`], bonne: 0,
      pourquoi: [r`En analysant au fil de l'eau, l'équipe aurait ajusté son guide et su quand s'arrêter.`, r`Le livre de codes se construit à partir des textes, à l'étape 3, pas avant les entretiens.`, r`La taille habituelle va de 5 à 30 entretiens : 15 peut suffire si la saturation est atteinte.`] },
    { id: 'an-t1', notion: 'analyse', trou: true, enonce: r`L'identification de thèmes récurrents entre et au sein des entretiens s'appelle l'analyse ___.`, reponses: [['thématique']],
      pourquoi: r`Analyse thématique = identification de thèmes récurrents entre et au sein des entretiens.` },
    { id: 'an-t2', notion: 'analyse', trou: true, enonce: r`Étape 1 de l'analyse des données qualitatives : la ___ de l'entretien.`, reponses: [['transcription', 'retranscription']],
      pourquoi: r`Étapes : transcription, lecture, livre de codes, partage, affinement, codage.` },
    { id: 'an-t3', notion: 'analyse', trou: true, enonce: r`L'analyse commence pendant la ___ des données.`, reponses: [['collecte']],
      pourquoi: r`On analyse après chaque entretien, on modifie le guide, et on continue jusqu'à la saturation.` },
    { id: 'an-t4', notion: 'analyse', trou: true, enonce: r`Le partage des notes, codes et thèmes entre les membres de l'équipe sert à garantir la ___ de l'interprétation.`, reponses: [['fiabilité']],
      pourquoi: r`Étape 4 : partage entre les membres de l'équipe afin de garantir la fiabilité de l'interprétation.` },
    { id: 'an-o1', notion: 'analyse', ouverte: true, enonce: r`Citez dans l'ordre les étapes de l'analyse des données qualitatives.`,
      modele: r`On commence par la transcription de l'entretien, puis les chercheurs lisent les textes. Ils identifient ensuite les codes et les thèmes et élaborent le livre de codes. Ils partagent leurs notes, codes et thèmes entre membres de l'équipe pour garantir la fiabilité de l'interprétation, affinent le livre de codes, puis analysent l'ensemble des données : c'est le codage. Ce travail peut se faire avec un logiciel comme Nvivo ou manuellement.`,
      attendu: [r`1. <b>Transcription</b> de l'entretien.`, r`2. <b>Lecture</b> des textes.`, r`3. Identification des codes et des thèmes : <b>élaboration du livre de codes</b>.`, r`4. <b>Partage</b> dans l'équipe (fiabilité de l'interprétation), puis 5. <b>affinement</b> du livre de codes.`, r`6. Analyse de l'ensemble des données : <b>codage</b>.`] },
    { id: 'an-o2', notion: 'analyse', ouverte: true, enonce: r`« L'analyse commence pendant la collecte des données. » Expliquez cette phrase.`,
      modele: r`En recherche qualitative, on n'attend pas la fin des entretiens pour analyser. Après chaque entretien, on lit les notes, on transcrit et on analyse, puis on modifie le guide avant l'entretien suivant. Ce cycle se répète jusqu'à la saturation, c'est-à-dire le moment où aucune nouvelle information n'émerge.`,
      attendu: [r`Collecte et analyse sont <b>menées en même temps</b>.`, r`Après chaque entretien : <b>lire les notes, transcrire, analyser</b>.`, r`On <b>modifie le guide</b> entre deux entretiens.`, r`On s'arrête à la <b>saturation</b>.`] },

    /* ---------------------------- codes ---------------------------- */
    { id: 'co1', notion: 'codes', enonce: r`Un code est :`, choix: [r`une courte expression qui résume le sens d'un extrait de données`, r`une citation mot pour mot d'un participant`, r`un thème conceptuel qui regroupe plusieurs idées`], bonne: 0,
      pourquoi: [r`C'est la définition du cours (l'extrait peut être une phrase, un élément d'une image…).`, r`La citation mot pour mot est un verbatim.`, r`Le thème regroupe des codes : il vient après, et il est conceptuel.`] },
    { id: 'co2', notion: 'codes', enonce: r`Au moment où on les identifie, les codes sont :`, choix: [r`conceptuels et éloignés du texte`, r`descriptifs et proches des données`, r`chiffrés`], bonne: 1,
      pourquoi: [r`Ce sont les thèmes qui sont conceptuels.`, r`Ils décrivent le quoi, qui, où et quand d'un phénomène.`, r`Un code est une courte expression, pas un nombre.`] },
    { id: 'co3', notion: 'codes', enonce: r`Comment obtient-on les thèmes à partir des codes ?`, choix: [r`En les fixant avant les entretiens`, r`En choisissant le code le plus long`, r`En comparant et en organisant les codes`], bonne: 2,
      pourquoi: [r`Les thèmes émergent des données : on ne les fixe pas à l'avance.`, r`La longueur d'un code n'a aucun rôle.`, r`C'est le regroupement des codes en thèmes conceptuels.`] },
    { id: 'co4', notion: 'codes', enonce: r`Laquelle de ces qualités ne figure PAS dans la liste des qualités des codes ?`, choix: ['Mutuellement exclusifs', 'Représentatifs', 'Exhaustifs'], bonne: 1,
      pourquoi: [r`Elle figure dans la liste.`, r`La liste : exhaustifs, mutuellement exclusifs, pertinents, homogènes, objectifs. « Représentatif » est un mot d'échantillonnage.`, r`Elle figure dans la liste.`] },
    { id: 'co5', notion: 'codes', enonce: r`Le codage est le processus qui consiste à :`, choix: [r`mettre par écrit ce qui a été dit pendant l'entretien`, r`identifier des thèmes dans les discours et leur attribuer des étiquettes (codes/catégories) afin de les indexer`, r`choisir les participants selon des critères spécifiques`], bonne: 1,
      pourquoi: [r`C'est la transcription, la première étape.`, r`C'est la définition du cours (étape 6).`, r`C'est l'échantillonnage raisonné.`] },
    { id: 'co6', notion: 'codes', enonce: r`D'après le cours, le codage est avant tout :`, choix: ['une science exacte', 'un calcul statistique', 'un acte interprétatif'], bonne: 2,
      pourquoi: [r`Le cours dit expressément que le codage n'est pas une science exacte.`, r`Aucun calcul : on attribue des étiquettes à des passages de discours.`, r`Le chercheur interprète le discours. C'est pourquoi l'équipe partage ses codes.`] },
    { id: 'co7', notion: 'codes', enonce: r`Un verbatim est :`, choix: [r`une citation tirée d'un entretien`, r`le résumé de l'entretien rédigé par le chercheur`, r`une étiquette attribuée à un passage`], bonne: 0,
      pourquoi: [r`Les citations sont également appelées verbatim.`, r`Un résumé reformule. Le verbatim reprend les mots du participant.`, r`Une étiquette attribuée à un passage est un code.`] },
    { id: 'co8', notion: 'codes', enonce: r`Que doit contenir le rapport d'une étude qualitative ?`, choix: [r`Uniquement des citations, sans commentaire`, r`Une description et une interprétation des données, appuyées par des citations`, r`Uniquement l'interprétation du chercheur`], bonne: 1,
      pourquoi: [r`Les citations seules ne disent pas ce qu'il faut en retenir.`, r`C'est la consigne du cours : description, interprétation, et verbatim à l'appui.`, r`Sans citations, rien n'étaye les résultats.`] },
    { id: 'co9', notion: 'codes', enonce: r`Dans une étude qualitative, les « résultats » correspondent :`, choix: [r`aux extraits des entretiens`, r`au livre de codes`, r`aux enseignements tirés de l'interprétation des entretiens`], bonne: 2,
      pourquoi: [r`Les extraits sont les données, présentées pour étayer les résultats.`, r`Le livre de codes est un outil d'analyse.`, r`C'est la définition du cours.`] },
    { id: 'co10', notion: 'codes', enonce: r`Pour identifier les codes, le cours conseille de penser à ce qui est inattendu, à ce qui illustre différents points de vue, et à ce qui :`, choix: [r`est récurrent`, r`est confirmé par une statistique`, r`est facile à chiffrer`], bonne: 0,
      pourquoi: [r`« Est récurrent » est le dernier indice de la liste, mis en rouge.`, r`Il n'y a pas de statistique dans l'analyse thématique.`, r`On ne chiffre rien à ce stade : un code est une courte expression descriptive.`] },
    { id: 'co11', notion: 'codes', enonce: r`Dans l'entretien codé du cours, le passage « I don't feel obligate to reciprocate » reçoit le code :`, choix: ['gratitude', 'no obligation', 'special occasion'], bonne: 1,
      pourquoi: [r`« gratitude » code le passage « Thankfulness, gratitude ».`, r`Le code résume le sens du passage : la personne ne se sent pas obligée de rendre.`, r`« special occasion » code les passages sur l'occasion du cadeau (après un diplôme, par exemple).`] },
    { id: 'co12', notion: 'codes', enonce: r`Quelle est la première sous-étape (3.1) de l'étape 3, « Identification des codes et des thèmes » ?`, choix: [r`La décomposition du texte`, r`La révision des catégories`, r`Le partage des codes dans l'équipe`], bonne: 0,
      pourquoi: [r`3.1 Décomposition du texte, avant l'identification systématique des codes (3.2).`, r`Revoir les catégories est la sous-étape 3.4.`, r`Le partage dans l'équipe est l'étape 4 de l'analyse.`] },
    { id: 'co-t1', notion: 'codes', trou: true, enonce: r`Une courte expression qui résume le sens d'un extrait de données s'appelle un ___.`, reponses: [['code']],
      pourquoi: r`Un code est une courte expression qui résume le sens d'un extrait de données (phrase, élément d'une image…).` },
    { id: 'co-t2', notion: 'codes', trou: true, enonce: r`Dans le rapport, les citations d'entretiens sont également appelées ___.`, reponses: [['verbatim', 'verbatims']],
      pourquoi: r`Description et interprétation des données sont appuyées par des citations, également appelées verbatim.` },
    { id: 'co-t3', notion: 'codes', trou: true, enonce: r`Le codage n'est pas une science exacte : il s'agit avant tout d'un acte ___.`, reponses: [['interprétatif', "d'interprétation", 'interprétation']],
      pourquoi: r`Le codage est avant tout un acte interprétatif.` },
    { id: 'co-t4', notion: 'codes', trou: true, enonce: r`Les codes doivent être exhaustifs, mutuellement ___, pertinents, homogènes et objectifs.`, reponses: [['exclusifs', 'exclusif']],
      pourquoi: r`Les cinq qualités : exhaustifs, mutuellement exclusifs, pertinents, homogènes, objectifs.` },
    { id: 'co-t5', notion: 'codes', trou: true, enonce: r`En comparant et en organisant les codes, on identifie des ___ conceptuels.`, reponses: [['thèmes', 'thème']],
      pourquoi: r`Regroupement des codes en thèmes : les thèmes sont conceptuels, les codes descriptifs.` },
    { id: 'co-o1', notion: 'codes', ouverte: true, enonce: r`Quelle différence entre un code et un thème ?`,
      modele: r`Un code est une courte expression qui résume le sens d'un extrait de données ; il est descriptif et reste proche des données (le quoi, qui, où et quand d'un phénomène). Un thème est conceptuel : on l'identifie en comparant et en organisant les codes. Les thèmes sont des caractéristiques récurrentes dans le discours, que le chercheur juge pertinentes pour la question de recherche.`,
      attendu: [r`Code : <b>courte expression</b> qui résume un extrait de données.`, r`Code : <b>descriptif</b>, proche des données.`, r`Thème : <b>conceptuel</b>, obtenu en <b>comparant et organisant les codes</b>.`, r`Thème : récurrent et pertinent pour la question de recherche.`] },
    { id: 'co-o2', notion: 'codes', ouverte: true, enonce: r`Comment présente-t-on les données qualitatives dans un rapport ? Précisez le rôle des verbatim.`,
      modele: r`Le rapport présente à la fois une description et une interprétation des données. Les résultats sont les enseignements tirés de l'interprétation des entretiens. Ils sont appuyés par des citations, appelées verbatim : ces extraits d'entretiens sont les données, des témoignages illustratifs qui étayent les résultats.`,
      attendu: [r`Une <b>description</b> et une <b>interprétation</b> des données.`, r`Résultats = <b>enseignements</b> tirés de l'interprétation.`, r`<b>Verbatim</b> = citations extraites des entretiens.`, r`Rôle : <b>étayer</b> les résultats (témoignages illustratifs).`] },
    { id: 'co-o3', notion: 'codes', ouverte: true, enonce: r`Voici un verbatim du cours (quelqu'un qui travaille dans le secteur de l'épicerie) : « Chaque produit que nous jetons alors qu'il est encore consommable, ça fait mal. […] il y a une date limite de consommation claire et nous devons nous y tenir. » Expliquez ce qu'est un code, puis proposez deux codes pour cet extrait (exercice d'application : le cours ne donne pas de corrigé, plusieurs réponses sont possibles).`,
      modele: r`Un code est une courte expression qui résume le sens d'un extrait de données ; il est descriptif et proche du texte. Il n'y a pas de corrigé unique : le cours ne code pas ce verbatim. On peut proposer par exemple « jeter fait mal » pour la première phrase et « obligation de respecter la date limite » pour la seconde. D'autres formulations sont acceptables, car le codage n'est pas une science exacte mais un acte interprétatif. En comparant ces codes avec ceux d'autres entretiens, on pourrait ensuite dégager un thème.`,
      attendu: [r`La définition du code : <b>courte expression</b> qui résume un extrait.`, r`Deux codes <b>courts et descriptifs</b>, proches des mots du répondant (par exemple : gaspillage douloureux ; contrainte de la date limite).`, r`Le codage est un <b>acte interprétatif</b> : plusieurs réponses possibles.`, r`Les codes se regroupent ensuite en <b>thèmes</b>.`] },

    /* ---------------------------- focus ---------------------------- */
    { id: 'fg1', notion: 'focus', enonce: r`Un focus group est :`, choix: [r`un entretien individuel long`, r`un entretien de groupe mené en présence d'un modérateur chargé de guider la session`, r`un questionnaire rempli en même temps par plusieurs personnes`], bonne: 1,
      pourquoi: [r`C'est l'entretien en profondeur.`, r`C'est la définition du cours.`, r`Un questionnaire n'a pas de discussion. Le focus group repose sur les échanges entre participants.`] },
    { id: 'fg2', notion: 'focus', enonce: r`Combien de participants un focus group implique-t-il ?`, choix: ['6 à 8', '5 à 30', '2 à 3'], bonne: 0,
      pourquoi: [r`C'est le nombre donné par le cours.`, r`5 à 30, c'est le nombre habituel d'entretiens individuels dans une étude.`, r`Trop peu pour créer une dynamique de groupe. Le cours dit 6 à 8.`] },
    { id: 'fg3', notion: 'focus', enonce: r`Combien de temps doit durer une session de focus group ?`, choix: ["Au moins 30 minutes, jusqu'à 1h30", 'Une demi-journée', 'Environ 1h30/2h'], bonne: 2,
      pourquoi: [r`C'est la durée d'un entretien en profondeur.`, r`Le cours ne donne pas cette durée.`, r`Durée = environ 1h30/2h.`] },
    { id: 'fg4', notion: 'focus', enonce: r`Dans un focus group, l'unité d'analyse est :`, choix: ['le groupe', 'chaque participant pris séparément', 'le modérateur'], bonne: 0,
      pourquoi: [r`Focus group = l'unité d'analyse est le groupe.`, r`C'est la logique de l'entretien individuel. Le focus group n'est pas une série d'entretiens menés en même temps.`, r`Le modérateur guide la session, il n'est pas ce qu'on analyse.`] },
    { id: 'fg5', notion: 'focus', enonce: r`Dans un focus group, l'objet de l'analyse est :`, choix: [r`la moyenne des opinions individuelles`, r`l'interaction entre les membres du groupe`, r`le temps de parole de chacun`], bonne: 1,
      pourquoi: [r`On ne calcule pas de moyenne : c'est une technique qualitative.`, r`C'est ce qui distingue le focus group des entretiens en profondeur.`, r`Le modérateur surveille l'équilibre de la parole, mais ce n'est pas l'objet de l'analyse.`] },
    { id: 'fg6', notion: 'focus', enonce: r`Au sein d'une même session de focus group, les participants doivent être :`, choix: ['hétérogènes', 'tirés au sort', 'homogènes'], bonne: 2,
      pourquoi: [r`L'hétérogénéité est possible d'une session à l'autre, pas dans une même session.`, r`Le cours ne parle pas de tirage au sort.`, r`Homogènes, c'est-à-dire partager des caractéristiques communes.`] },
    { id: 'fg7', notion: 'focus', enonce: r`Lequel de ces éléments est un inconvénient du focus group ?`, choix: [r`L'inhibition des participants à s'exprimer devant des inconnus`, r`Il est très coûteux en temps et en argent`, r`Il ne permet d'explorer qu'un seul sujet`], bonne: 0,
      pourquoi: [r`C'est l'un des trois inconvénients cités.`, r`Au contraire : il est relativement peu coûteux en temps et en argent.`, r`Au contraire : il est flexible et permet d'explorer plusieurs sujets.`] },
    { id: 'fg8', notion: 'focus', enonce: r`Lequel de ces éléments est un avantage du focus group ?`, choix: [r`Il donne des résultats chiffrés`, r`Il permet aux participants de « rebondir » sur les réponses des autres`, r`Il fonctionne sans modérateur`], bonne: 1,
      pourquoi: [r`Il offre des données riches, c'est-à-dire qualitatives, pas des chiffres.`, r`C'est un avantage propre au groupe.`, r`Le rôle du modérateur est au contraire crucial.`] },
    { id: 'fg9', notion: 'focus', enonce: r`Quel est le rôle du modérateur dans la gestion de la discussion ?`, choix: [r`Donner son avis pour lancer le débat`, r`Répondre aux questions à la place des participants timides`, r`Faciliter l'expression des participants timides et limiter celle des plus bavards`], bonne: 2,
      pourquoi: [r`Le modérateur guide la session, il ne donne pas son opinion.`, r`Il doit faire parler les timides, pas parler pour eux.`, r`C'est son rôle crucial selon le cours.`] },
    { id: 'fg10', notion: 'focus', enonce: r`Une marque de snacks veut générer de nouvelles idées de parfums par brainstorming et observer comment les consommateurs s'influencent. Quelle technique ?`, choix: ['Un focus group', 'Des entretiens en profondeur', 'Un plan expérimental'], bonne: 0,
      pourquoi: [r`Brainstorming et dynamiques sociales sont deux cas d'usage du focus group.`, r`L'entretien est individuel : pas d'interaction entre consommateurs.`, r`Le plan expérimental teste une relation de cause à effet.`] },
    { id: 'fg11', notion: 'focus', enonce: r`Pourquoi enregistre-t-on les sessions de focus group en audio et en vidéo ?`, choix: [r`Pour prouver que l'échantillon est représentatif`, r`Pour faciliter l'analyse a posteriori et analyser attentivement les interactions entre participants`, r`Pour remplacer le modérateur`], bonne: 1,
      pourquoi: [r`Un enregistrement ne rend pas un échantillon représentatif.`, r`C'est la raison donnée par le cours.`, r`Le modérateur reste indispensable pour guider la session.`] },
    { id: 'fg12', notion: 'focus', enonce: r`« Le focus group est une manière plus pratique de mener des entretiens en profondeur. » Cette phrase est :`, choix: [r`fausse : on y analyse le groupe et les interactions entre ses membres`, r`vraie : on interroge plusieurs personnes en une seule fois`, r`vraie, à condition d'avoir 6 à 8 participants`], bonne: 0,
      pourquoi: [r`Le cours l'écrit avec trois points d'exclamation : le focus group n'est pas cela.`, r`C'est exactement la confusion que le cours dénonce.`, r`Le nombre de participants ne change rien : l'objet de l'analyse reste l'interaction.`] },
    { id: 'fg13', notion: 'focus', enonce: r`De quoi dépend le nombre de focus groups à organiser ?`, choix: [r`Du nombre de modérateurs disponibles`, r`De la problématique de recherche et des enseignements recueillis`, r`De la taille de la population étudiée`], bonne: 1,
      pourquoi: [r`Le cours ne cite pas ce critère.`, r`Ce sont les deux critères du cours. Plus d'une session peut être nécessaire.`, r`On ne cherche pas la représentativité : la taille de la population n'entre pas en compte.`] },
    { id: 'fg-t1', notion: 'focus', trou: true, enonce: r`Un focus group est un entretien de groupe mené en présence d'un ___ chargé de guider la session.`, reponses: [['modérateur', 'animateur']],
      pourquoi: r`Le modérateur guide la session : il fait parler les timides et limite les plus bavards.` },
    { id: 'fg-t2', notion: 'focus', trou: true, enonce: r`Dans un focus group, l'unité d'analyse est le ___.`, reponses: [['groupe']],
      pourquoi: r`Focus group = l'unité d'analyse est le groupe.` },
    { id: 'fg-t3', notion: 'focus', trou: true, enonce: r`L'objet de l'analyse d'un focus group est l'___ entre les membres du groupe.`, reponses: [['interaction', 'interactions']],
      pourquoi: r`Focus group = l'objet de l'analyse est l'interaction entre les membres du groupe.` },
    { id: 'fg-t4', notion: 'focus', trou: true, enonce: r`Au sein d'une même session, les participants doivent être ___, c'est-à-dire partager des caractéristiques communes.`, reponses: [['homogènes', 'homogène']],
      pourquoi: r`Homogènes au sein d'une même session, hétérogènes possibles d'une session à l'autre.` },
    { id: 'fg-t5', notion: 'focus', trou: true, enonce: r`Un focus group implique ___ à 8 participants.`, reponses: [['6', 'six']],
      pourquoi: r`6 à 8 participants invités à répondre librement.` },
    { id: 'fg-o1', notion: 'focus', ouverte: true, enonce: r`Quelle différence entre un focus group et des entretiens en profondeur ?`,
      modele: r`L'entretien en profondeur est individuel : un intervieweur pose des questions à un participant. Le focus group est un entretien de groupe de 6 à 8 participants, mené par un modérateur. Dans un focus group, l'unité d'analyse est le groupe et l'objet de l'analyse est l'interaction entre ses membres : ce n'est donc pas une manière plus pratique de mener des entretiens en profondeur. L'entretien convient aux sujets sensibles et aux experts, le focus group à l'étude des dynamiques sociales et au brainstorming.`,
      attendu: [r`Entretien = <b>individuel</b> ; focus group = <b>groupe de 6 à 8</b> avec un <b>modérateur</b>.`, r`Unité d'analyse du focus group : <b>le groupe</b>.`, r`Objet de l'analyse : <b>l'interaction</b> entre les membres.`, r`Le focus group <b>n'est pas</b> une manière plus pratique de faire des entretiens.`, r`Usages différents : sujets sensibles / experts d'un côté, dynamiques sociales / brainstorming de l'autre.`] },
    { id: 'fg-o2', notion: 'focus', ouverte: true, enonce: r`Présentez les avantages et les inconvénients du focus group.`,
      modele: r`Le focus group est relativement peu coûteux en temps et en argent, flexible (il permet d'explorer plusieurs sujets) et adapté à la phase préliminaire d'un projet de recherche. Il offre des données riches et permet aux participants de rebondir sur les réponses des autres. En revanche, tout repose sur le modérateur, qui doit faire parler les timides et limiter les bavards ; les participants peuvent être inhibés devant des inconnus ; et il peut être difficile à organiser, car il faut réunir tout le monde en même temps.`,
      attendu: [r`Avantages : <b>peu coûteux</b> en temps et en argent, <b>flexible</b>, adapté à la <b>phase préliminaire</b>.`, r`Avantages : <b>données riches</b>, les participants <b>rebondissent</b> sur les réponses des autres.`, r`Inconvénient : <b>rôle crucial du modérateur</b> (timides, bavards).`, r`Inconvénients : <b>inhibition</b> devant des inconnus, <b>difficile à organiser</b>.`] },
    { id: 'fg-o3', notion: 'focus', ouverte: true, enonce: r`Une mutuelle veut comprendre le vécu de personnes en situation de surendettement. Recommandez-vous un focus group ou des entretiens en profondeur ? Justifiez.`,
      modele: r`Je recommande des entretiens en profondeur. Le surendettement est un sujet sensible, et le cours indique que les entretiens sont adaptés aux sujets sensibles et facilitent l'introspection personnelle. Dans un focus group, les participants risquent d'être inhibés à l'idée de s'exprimer devant des inconnus. Le focus group serait plus adapté pour étudier des dynamiques sociales ou générer des idées par brainstorming.`,
      attendu: [r`Choix : <b>entretiens en profondeur</b>.`, r`Raison : <b>sujet sensible</b>, cas d'usage des entretiens.`, r`Limite du focus group : <b>inhibition devant des inconnus</b>.`, r`Ce à quoi sert plutôt le focus group : dynamiques sociales, brainstorming.`] },

    /* ---------------------------- projectives ---------------------------- */
    { id: 'tp1', notion: 'projectives', enonce: r`Une technique projective repose sur :`, choix: [r`une question directe sur les motivations d'achat`, r`un stimulus verbal, graphique ou figuratif, avec un certain degré d'ambiguïté, qui suscite des projections personnelles`, r`l'observation des clients en magasin`], bonne: 1,
      pourquoi: [r`Une question directe est justement ce que la technique projective contourne.`, r`C'est la définition du cours.`, r`L'observation relève de l'ethnographie, une approche directe.`] },
    { id: 'tp2', notion: 'projectives', enonce: r`Les techniques projectives relèvent d'une approche :`, choix: ['indirecte (déguisée)', 'directe (non déguisée)', 'causale'], bonne: 0,
      pourquoi: [r`Les objectifs sont dissimulés aux répondants : c'est la seule famille indirecte du schéma.`, r`Les approches directes sont les focus groups, les entretiens et l'ethnographie.`, r`« Causale » est un type de recherche (plan expérimental), pas une approche qualitative.`] },
    { id: 'tp3', notion: 'projectives', enonce: r`Dans une association de mots :`, choix: [r`le participant décrit un personnage fictif`, r`le participant compare l'objet étudié à un animal`, r`un mot est proposé et le participant répond par la première association qui lui vient à l'esprit`], bonne: 2,
      pourquoi: [r`C'est la technique de la troisième personne.`, r`C'est la technique expressive « Si c'était… ».`, r`Le stimulus est un mot, la réponse est la première association.`] },
    { id: 'tp4', notion: 'projectives', enonce: r`« Sarah envisage d'acheter une voiture électrique. Que pensez-vous d'elle ? Quelle est sa personnalité ? » Quelle technique ?`, choix: ['Les associations de mots', 'La technique de la troisième personne', 'La technique expressive « Si c’était… »'], bonne: 1,
      pourquoi: [r`Une association de mots part d'un seul mot, pas d'un personnage.`, r`On décrit un personnage fictif qui prend une décision : c'est l'exemple du cours.`, r`La technique expressive demande une comparaison (animal, émission, ville).`] },
    { id: 'tp5', notion: 'projectives', enonce: r`« Si cette marque était une ville, ce serait… » Quelle technique ?`, choix: ['La technique expressive', 'La technique de la troisième personne', 'Le laddering'], bonne: 0,
      pourquoi: [r`C'est une des amorces du cours : « Si c'était une ville, ce serait… ».`, r`La troisième personne fait décrire un personnage fictif, pas une comparaison.`, r`Le laddering est une technique de questionnement en entretien, pas une technique projective.`] },
    { id: 'tp6', notion: 'projectives', enonce: r`Dans l'exemple des savons, les participants disent se sentir « propres et frais » sans savoir l'expliquer. Les associations de mots permettent alors de :`, choix: [r`mesurer la part de marché du savon`, r`surmonter les difficultés de verbalisation`, r`vérifier que les participants disent la vérité`], bonne: 1,
      pourquoi: [r`C'est une mesure quantitative, sans rapport avec la technique.`, r`C'est la conclusion du cours pour cet exemple.`, r`Le but n'est pas de contrôler, mais d'aider à exprimer ce qui se dit mal.`] },
    { id: 'tp7', notion: 'projectives', enonce: r`Dans l'exemple des détergents, la participante 1 répond « Pas mon truc » à « Frotter » et « sale » à « Serviette de bain ». Comment le cours l'interprète-t-il ?`, choix: [r`Elle renonce face à la saleté, perçue comme inévitable`, r`Elle lutte activement contre la saleté`, r`Elle est dynamique, pragmatique et peu émotive`], bonne: 0,
      pourquoi: [r`Pour elle, la saleté est inévitable : elle ne peut pas y faire grand-chose.`, r`C'est le portrait de la participante 2 (« laver », « Eau et savon »).`, r`C'est aussi le portrait de la participante 2.`] },
    { id: 'tp8', notion: 'projectives', enonce: r`Quelle décision marketing le cours tire-t-il de l'exemple des détergents ?`, choix: [r`Baisser le prix de tous les détergents`, r`Segmenter le marché en fonction des attitudes des consommateurs`, r`Ne vendre qu'une seule marque`], bonne: 1,
      pourquoi: [r`Le prix n'est pas évoqué dans l'exemple.`, r`Les deux participantes ont des attitudes opposées : P&G peut positionner ses marques selon ces attitudes.`, r`Au contraire : plusieurs marques permettent de satisfaire plusieurs groupes de consommateurs.`] },
    { id: 'tp9', notion: 'projectives', enonce: r`Pourquoi utiliser des images d'animaux (« Si le manager typique était un animal… ») ?`, choix: [r`Pour obtenir des réponses faciles à chiffrer`, r`Pour détendre l'atmosphère avant les vraies questions`, r`Pour faire émerger des perceptions et des opinions, surmonter les inhibitions et réduire la distance psychologique`], bonne: 2,
      pourquoi: [r`Ce n'est pas l'objectif : on reste dans le qualitatif.`, r`Ce serait le rôle d'une question brise-glace. Ici l'animal est le cœur de la technique.`, r`Ce sont les trois effets cités par le cours.`] },
    { id: 'tp10', notion: 'projectives', enonce: r`Dans une étude exploratoire, à quel moment pose-t-on souvent les questions indirectes ?`, choix: [r`Après des questions directes`, r`Avant toute question directe`, r`À la place de toutes les questions directes`], bonne: 0,
      pourquoi: [r`L'approche exploratoire recourt souvent à des questions indirectes après des questions directes.`, r`L'ordre du cours est inverse : direct, puis indirect.`, r`Les questions indirectes complètent les questions directes, elles ne les remplacent pas.`] },
    { id: 'tp11', notion: 'projectives', enonce: r`Lequel de ces rôles n'est PAS attribué aux questions indirectes ?`, choix: [r`Mettre en évidence les ambivalences`, r`Garantir la représentativité de l'échantillon`, r`Surmonter les mécanismes de défense psychologiques`], bonne: 1,
      pourquoi: [r`C'est l'un des cinq rôles cités.`, r`La représentativité est une affaire d'échantillonnage, sans rapport avec la formulation des questions.`, r`C'est l'un des cinq rôles cités.`] },
    { id: 'tp12', notion: 'projectives', enonce: r`Peut-on utiliser une technique projective pendant un focus group ?`, choix: [r`Non, seulement en entretien individuel`, r`Oui, mais seulement les associations de mots`, r`Oui, toute technique projective peut être utilisée en focus group`], bonne: 2,
      pourquoi: [r`Le cours donne un exemple en focus group (le manager et les post-it).`, r`L'exemple du cours en focus group utilise la technique « Si c'était un animal ».`, r`C'est écrit sur la dernière diapositive.`] },
    { id: 'tp13', notion: 'projectives', enonce: r`Dans l'exemple du focus group sur le métier de manager, que fait le modérateur après avoir collecté les post-it de motivations ?`, choix: [r`Il passe en revue les motivations et crée des groupes`, r`Il compte les animaux et calcule un pourcentage`, r`Il désigne la meilleure réponse`], bonne: 0,
      pourquoi: [r`Puis il stimule les réactions et facilite la comparaison avec d'autres professions.`, r`Aucun calcul n'est demandé : l'exercice sert à faire discuter le groupe.`, r`Le modérateur ne juge pas les réponses.`] },
    { id: 'tp-t1', notion: 'projectives', trou: true, enonce: r`Dans une association de mots, le participant répond par la ___ association qui lui vient à l'esprit.`, reponses: [['première', '1re', '1ère']],
      pourquoi: r`Un mot est proposé, le participant donne la première association qui lui vient à l'esprit.` },
    { id: 'tp-t2', notion: 'projectives', trou: true, enonce: r`Faire décrire un personnage fictif (« Sarah envisage d'acheter une voiture électrique… »), c'est la technique de la ___ personne.`, reponses: [['troisième', '3e', '3ème']],
      pourquoi: r`Technique de la troisième personne : un personnage fictif qui prend une décision, joue un rôle particulier ou possède quelque chose.` },
    { id: 'tp-t3', notion: 'projectives', trou: true, enonce: r`Une technique projective utilise un ___ verbal, graphique ou figuratif, caractérisé par un certain degré d'ambiguïté.`, reponses: [['stimulus', 'stimuli']],
      pourquoi: r`Le stimulus ambigu suscite des projections personnelles chez le répondant.` },
    { id: 'tp-t4', notion: 'projectives', trou: true, enonce: r`Tableau à compléter. « Si c'était un animal, ce serait… » : technique projective dite ___.`, reponses: [['expressive']],
      pourquoi: r`Expressive : « Si c'était… ». Un stimulus verbal ou figuratif est présenté, le participant dit ce qu'il en pense.` },
    { id: 'tp-t5', notion: 'projectives', trou: true, enonce: r`Tableau à compléter. Un mot est proposé, le participant donne le premier mot qui lui vient : ___ de mots.`, reponses: [['association', 'associations']],
      pourquoi: r`Associations de mots : stimulus = un mot, réponse = première association.` },
    { id: 'tp-o1', notion: 'projectives', ouverte: true, enonce: r`Définissez les techniques projectives et expliquez à quoi elles servent.`,
      modele: r`Une technique projective utilise un stimulus verbal, graphique ou figuratif, caractérisé par un certain degré d'ambiguïté, pour susciter des projections personnelles chez le répondant : projections de sa personnalité, de ses opinions, de ses jugements. Elle sert à faciliter la verbalisation et à faire émerger des significations et des croyances inconscientes. C'est une approche indirecte (déguisée), qui permet aussi de surmonter les mécanismes de défense psychologiques.`,
      attendu: [r`Un <b>stimulus</b> verbal, graphique ou figuratif.`, r`Un certain degré d'<b>ambiguïté</b>.`, r`Des <b>projections personnelles</b> du répondant (personnalité, opinions, jugements).`, r`But : <b>faciliter la verbalisation</b>, faire émerger significations et croyances <b>inconscientes</b>.`, r`Approche <b>indirecte (déguisée)</b>.`] },
    { id: 'tp-o2', notion: 'projectives', ouverte: true, enonce: r`Présentez les trois techniques projectives vues en cours, avec un exemple pour chacune.`,
      modele: r`Les associations de mots : on propose un mot et le participant répond par la première association qui lui vient à l'esprit, comme « Frotter » dans l'étude sur les détergents. La technique expressive « Si c'était… » : on présente un stimulus verbal ou figuratif et le participant dit ce qu'il en pense, par exemple « Si le manager typique était un animal, lequel serait-ce ? ». La technique de la troisième personne : le participant décrit un personnage fictif qui prend une décision, joue un rôle ou possède quelque chose, par exemple Sarah qui envisage d'acheter une voiture électrique.`,
      attendu: [r`<b>Associations de mots</b> : un mot, la première association.`, r`<b>Expressive « Si c'était… »</b> : un animal, une émission, une ville.`, r`<b>Troisième personne</b> : un personnage fictif (décision, rôle, possession).`, r`Un exemple correct pour chacune (détergents ou savons, manager animal, Sarah).`] },
    { id: 'tp-o3', notion: 'projectives', ouverte: true, enonce: r`Étude sur les détergents. Au stimulus « Frotter », la participante 1 répond « Pas mon truc » et la participante 2 « propre ». À « Serviette de bain », la 1 répond « sale » et la 2 « laver ». À « Bulle », la 1 répond « Baignoire » et la 2 « Eau et savon ». Interprétez ces résultats et dites ce qu'une entreprise peut en tirer.`,
      modele: r`Les associations de la participante 1 suggèrent qu'elle renonce face à la saleté : elle la perçoit comme inévitable et pense ne pas pouvoir y faire grand-chose. La participante 2 est dynamique, pragmatique et peu émotive : elle lutte activement contre la saleté, avec l'eau et le savon comme armes. Le marché des détergents devrait donc être segmenté en fonction des attitudes des consommateurs. Une entreprise qui possède plusieurs marques, comme P&G, peut positionner chacune selon une attitude pour satisfaire plusieurs groupes de consommateurs.`,
      attendu: [r`Participante 1 : <b>renonce</b> face à la saleté, vue comme <b>inévitable</b>.`, r`Participante 2 : <b>dynamique, pragmatique, peu émotive</b>, lutte activement.`, r`Conclusion : <b>segmenter</b> le marché selon les <b>attitudes</b> des consommateurs.`, r`Application : <b>positionnement</b> de plusieurs marques (exemple P&G).`] },
  ],
};
