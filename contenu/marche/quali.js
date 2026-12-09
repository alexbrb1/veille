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
          question: { enonce: r`Une marque de bière demande à des répondants de décrire « Marc, qui ne boit que de la bière sans alcool en soirée ». Les répondants ignorent que l'étude porte sur l'image de la bière sans alcool. Comment classer cette démarche ?`, choix: [r`Approche indirecte (déguisée) : c'est une technique projective`, r`Approche directe (non déguisée) : le thème de la bière est évident`, r`Approche indirecte (déguisée) : c'est un focus group mené en secret`], bonne: 0,
            pourquoi: [r`Personnage fictif (technique de la troisième personne) et objectif dissimulé : c'est l'approche indirecte, celle des techniques projectives.`,
              r`Le mot « bière » est visible, mais l'objectif réel (l'image de la bière sans alcool à travers Marc) est caché aux répondants.`,
              r`Rien n'indique un groupe ni un modérateur, et le cours range les focus groups dans l'approche directe.`] } },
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
          question: { enonce: r`Une participante raconte avec difficulté un échec professionnel, puis se tait. L'intervieweur enchaîne : « Vous voulez dire que c'était la faute de votre manager ? » Qu'a-t-il fait de travers ?`, choix: [r`Il a suggéré une réponse au lieu de la laisser s'exprimer librement`, r`Il a utilisé une relance, à éviter sur un sujet sensible`, r`Il a posé une question d'opinion avant les questions factuelles`], bonne: 0,
            pourquoi: [r`Le cours demande de ne pas suggérer de réponses et de ne pas se précipiter : il fallait lui laisser le temps de répondre.`,
              r`Les relances sont au contraire recommandées. Le problème est le contenu de la question : elle souffle la réponse.`,
              r`Ce n'est pas le problème ici : la question porte sur un fait raconté, et surtout elle impose une interprétation.`] } },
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
          question: { enonce: r`Deux étudiants codent la même transcription : l'un voit dans un passage « peur du gaspillage », l'autre « contrainte réglementaire ». Que prévoit le cours ?`, choix: [r`Partager notes, codes et thèmes dans l'équipe, puis affiner le livre de codes`, r`Garder le code le plus fréquent, puisque le codage doit rester objectif`, r`Refaire l'entretien avec un guide plus fermé, pour limiter l'interprétation`], bonne: 0,
            pourquoi: [r`Étapes 4 et 5 : le partage garantit la fiabilité de l'interprétation, puis le livre de codes est affiné.`,
              r`Tentant (« objectifs » est une qualité des codes), mais le codage est un acte interprétatif : on en discute, on ne vote pas.`,
              r`Le guide d'entretien doit rester ouvert. Le désaccord se règle à l'analyse, pas en fermant les questions.`] } },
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
    { id: 'ap1', num: 120, source: 'prof', fixe: true, notion: 'approche', enonce: r`Quel est l'objectif principal de la recherche qualitative ?`,
      choix: [r`Mesurer la fréquence des comportements`, r`Identifier des relations de cause à effet`, r`Comprendre un nouveau phénomène et générer des enseignements`, r`Tester des hypothèses statistiques`], bonne: 2,
      pourquoi: [r`Faux : mesurer la fréquence d'un phénomène, c'est la recherche descriptive.`,
        r`Faux : c'est la recherche causale, avec un plan expérimental.`,
        r`Juste : l'approche qualitative vise à « comprendre un phénomène (nouveau) » quand on connaît peu ou pas le sujet, en collectant de nouvelles idées.`,
        r`Faux : tester des hypothèses suppose une connaissance approfondie du sujet : recherches descriptive et causale.`] },
    { id: 'ap2', notion: 'approche', enonce: r`D'après le cours, quel objectif correspond à la recherche qualitative ?`, choix: ['Comprendre le « POURQUOI »', 'Comprendre le « COMMENT »', 'Comprendre le « QUOI »'], bonne: 2,
      pourquoi: [r`Dans ce cours, le « POURQUOI » est l'objectif de la recherche causale (relation de cause à effet).`, r`Le « COMMENT » est l'objectif de la recherche descriptive (quantitative).`, r`Qualitative : comprendre le « QUOI » d'un phénomène nouveau.`] },
    { id: 'ap3', notion: 'approche', enonce: r`Une marque veut savoir si un nouvel emballage vert augmente ses ventes par rapport à l'emballage actuel. Son chef de produit propose un focus group. Qu'en penser ?`, choix: [r`Inadapté : prouver un effet relève de la recherche causale et d'un plan expérimental`, r`Adapté : le focus group montre comment les clients réagissent à l'emballage`, r`Adapté, à condition de mener au moins deux sessions aux profils homogènes`], bonne: 0,
      pourquoi: [r`« Augmente les ventes » est une relation de cause à effet : objectif « POURQUOI », plan expérimental.`, r`Le focus group explore des perceptions (le « QUOI ») ; il ne mesure pas un effet sur les ventes.`, r`Multiplier les sessions améliore l'exploration, mais ne transforme pas une technique qualitative en test de cause à effet.`] },
    { id: 'ap4', notion: 'approche', enonce: r`Dans lequel de ces cas une approche qualitative est-elle la plus justifiée ?`, choix: [r`Une banque veut comprendre un usage inattendu de son appli : le partage de dépenses entre colocataires`, r`Une banque veut connaître la part de ses moins de 25 ans qui ouvrent l'appli chaque semaine`, r`Une banque veut vérifier si une notification hebdomadaire fait augmenter l'usage de son appli`], bonne: 0,
      pourquoi: [r`Phénomène nouveau, connaissance faible : on commence par comprendre le « QUOI ».`, r`Chiffrer une part, c'est quantifier et décrire : recherche descriptive.`, r`Vérifier un effet, c'est une relation de cause à effet : recherche causale.`] },
    { id: 'ap5', notion: 'approche', enonce: r`Laquelle de ces techniques est une approche indirecte (déguisée) ?`, choix: ['Les focus groups', "L'ethnographie", 'Les techniques projectives'], bonne: 2,
      pourquoi: [r`Les focus groups sont classés dans l'approche directe (non déguisée).`, r`L'ethnographie est classée dans l'approche directe (non déguisée).`, r`Dans le schéma du cours, les techniques projectives sont la seule famille indirecte.`] },
    { id: 'ap6', notion: 'approche', enonce: r`Quelle est la seule famille de techniques que le cours range dans l'approche indirecte (déguisée), et pourquoi ?`, choix: [r`Les techniques projectives : le répondant croit parler d'autre chose que de lui-même`, r`Les focus groups : le modérateur ne donne jamais son avis au groupe`, r`L'ethnographie : les personnes observées ne répondent à aucune question`], bonne: 0,
      pourquoi: [r`Les objectifs sont dissimulés : en parlant d'un mot, d'un animal ou d'un personnage, le répondant parle de lui sans le savoir.`, r`Le modérateur reste neutre, mais les objectifs sont communiqués ou évidents : approche directe.`, r`Le cours classe l'ethnographie dans l'approche directe : observer n'implique pas de cacher l'objectif.`] },
    { id: 'ap7', notion: 'approche', enonce: r`Une étudiante accompagne, avec leur accord, des familles pendant leurs courses au supermarché pour comprendre comment elles choisissent leurs produits. Comment classer sa démarche ?`, choix: [r`Observation / ethnographie, approche directe`, r`Technique projective, approche indirecte`, r`Introspection et rétrospection, approche directe`], bonne: 0,
      pourquoi: [r`Elle observe les comportements sur le terrain, et les familles connaissent l'objet de l'étude : ethnographie, approche directe.`, r`Aucun stimulus ambigu ni objectif caché : ce n'est pas une technique projective.`, r`L'introspection (journal personnel…) fait réfléchir la personne sur elle-même. Ici, c'est la chercheuse qui observe.`] },
    { id: 'ap8', notion: 'approche', enonce: r`Une enseigne connaît bien son sujet et veut chiffrer la part de ses clients qui utilisent son application. Quel type de recherche ?`, choix: ['Qualitative', 'Causale', 'Descriptive'], bonne: 2,
      pourquoi: [r`La qualitative sert quand on connaît peu le sujet. Ici on veut quantifier.`, r`La causale cherche une relation de cause à effet. Ici on mesure seulement une proportion.`, r`Quantifier et décrire un phénomène, avec une connaissance approfondie du sujet : recherche descriptive (approche quantitative).`] },
    { id: 'ap9', notion: 'approche', enonce: r`Un consommateur tient un journal personnel de ses achats pendant un mois. Dans la liste du cours, cela relève de :`, choix: [r`l'introspection et la rétrospection`, 'les techniques projectives', 'le focus group'], bonne: 0,
      pourquoi: [r`Le journal personnel est l'exemple donné pour l'introspection et la rétrospection.`, r`Une technique projective utilise un stimulus ambigu pour susciter des projections. Ce n'est pas le cas d'un journal.`, r`Un focus group est un entretien collectif. Le journal est tenu seul.`] },
    { id: 'ap10', notion: 'approche', enonce: r`Pour comprendre l'usage des trottinettes partagées, une équipe accompagne des usagers dans leurs trajets, puis leur fait tenir un journal pendant deux semaines. Que dire ?`, choix: [r`Elle combine observation et introspection, ce que le cours autorise`, r`Elle doit s'en tenir à une seule technique pour que les résultats soient fiables`, r`Elle fait une recherche descriptive, puisqu'elle suit les usagers dans le temps`], bonne: 0,
      pourquoi: [r`Le cours précise que toutes les techniques qualitatives peuvent être combinées (exemples : ethnographie, étude de cas).`, r`C'est l'inverse : le cours encourage la combinaison des formes qualitatives.`, r`Suivre des usagers ne veut pas dire quantifier : on cherche à comprendre un phénomène, c'est qualitatif.`] },
    { id: 'ap-o1', notion: 'approche', ouverte: true, enonce: r`Présentez les trois types de recherche du cours et l'objectif de chacun.`,
      modele: r`La recherche qualitative vise à comprendre un phénomène nouveau quand la connaissance du sujet est faible ou inexistante : son objectif est de comprendre le « quoi ». La recherche descriptive utilise l'approche quantitative pour quantifier et décrire un phénomène : elle suppose une connaissance approfondie du sujet, donc une hypothèse, et répond au « comment ». La recherche causale utilise le plan expérimental pour identifier une relation de cause à effet : elle répond au « pourquoi ».`,
      attendu: [r`Qualitative : <b>comprendre un phénomène (nouveau)</b>, connaissance faible ou inexistante, objectif « QUOI ».`, r`Descriptive : approche <b>quantitative</b>, quantifier et décrire, objectif « COMMENT ».`, r`Causale : <b>plan expérimental</b>, relation de cause à effet, objectif « POURQUOI ».`, r`Descriptive et causale supposent une connaissance approfondie du sujet, donc une <b>hypothèse</b>.`] },
    { id: 'ap-o2', notion: 'approche', ouverte: true, enonce: r`Quelle différence entre une approche directe et une approche indirecte en recherche qualitative ? Donnez une technique pour chacune.`,
      modele: r`Dans l'approche directe (non déguisée), les objectifs du projet sont communiqués aux répondants ou sont évidents : c'est le cas des focus groups, des entretiens en profondeur et semi-structurés et de l'ethnographie. Dans l'approche indirecte (déguisée), les objectifs sont dissimulés aux répondants jusqu'à la fin de l'étude : c'est le cas des techniques projectives.`,
      attendu: [r`Directe = <b>non déguisée</b> : objectifs communiqués aux répondants ou évidents.`, r`Indirecte = <b>déguisée</b> : objectifs dissimulés (jusqu'à la fin de l'étude).`, r`Exemples directs : focus groups, entretiens en profondeur et semi-structurés, ethnographie.`, r`Exemple indirect : <b>techniques projectives</b>.`] },

    /* ---------------------------- entretien ---------------------------- */
    { id: 'en1', notion: 'entretien', enonce: r`Un animateur et 7 clients discutent d'une marque pendant 1h45, chacun réagissant aux propos des autres. Un étudiant appelle cela « un entretien en profondeur collectif ». Pourquoi est-ce faux ?`, choix: [r`L'entretien en profondeur est individuel : ici, c'est un focus group, centré sur l'interaction`, r`L'entretien en profondeur dure au moins 2 heures : ici, la session est trop courte`, r`L'entretien en profondeur se fait sans guide : ici, l'animateur suit un guide`], bonne: 0,
      pourquoi: [r`Un intervieweur, un participant : c'est l'entretien. Un groupe de 6 à 8 avec un modérateur, dont on analyse l'interaction : c'est le focus group.`, r`L'entretien dure au moins 30 minutes, jusqu'à 1h30. La durée de 1h30/2h est celle du focus group.`, r`L'entretien en profondeur repose aussi sur un guide : flexible ne veut pas dire sans guide.`] },
    { id: 'en2', notion: 'entretien', enonce: r`Deux intervieweurs ont le même guide. Le premier change souvent l'ordre des thèmes et improvise selon ce que dit le participant ; le second suit davantage le guide, en reformulant parfois. Que dire ?`, choix: [r`Le premier est plus proche de l'entretien en profondeur, le second du semi-structuré : les deux sont conformes`, r`Seul le second est conforme : le guide garantit la cohérence, il doit être suivi à la lettre`, r`Seul le premier est un entretien qualitatif : le second se rapproche d'un questionnaire`], bonne: 0,
      pourquoi: [r`La différence est de degré : en profondeur, plus flexible et ouvert ; semi-structuré, plus structuré. Les deux adaptent ordre et formulation.`, r`Le protocole donne une trame commune, mais il est flexible : adapter l'ordre et la formulation est prévu par le cours.`, r`Le semi-structuré reste un entretien qualitatif, avec un protocole flexible.`] },
    { id: 'en3', notion: 'entretien', enonce: r`Après trois entretiens, une équipe remarque qu'une question n'est jamais comprise. Elle la reformule dans son guide. Est-ce acceptable ?`, choix: [r`Oui : le guide peut être affiné après plusieurs entretiens pour mieux servir les objectifs`, r`Non : modifier le guide rend les entretiens incomparables, donc moins fiables`, r`Non : le guide ne peut être modifié qu'une fois la saturation atteinte`], bonne: 0,
      pourquoi: [r`C'est dans la définition du protocole, et c'est le cycle du cours : entretien, analyse, modification du guide.`, r`Tentant, car le protocole sert la cohérence. Mais le cours prévoit explicitement qu'on l'affine en cours de route.`, r`À la saturation, on arrête la collecte : modifier le guide n'aurait plus d'intérêt.`] },
    { id: 'en4', notion: 'entretien', enonce: r`Une étudiante interroge un camarade sur ses difficultés financières à la cafétéria bondée de l'école, entre deux cours. Quel point du cours néglige-t-elle ?`, choix: [r`Le cadre : un endroit calme, sans autres personnes, adapté au sujet`, r`La durée : un entretien doit durer environ 1h30 à 2 heures`, r`Le protocole : un sujet sensible ne se traite pas avec un guide`], bonne: 0,
      pourquoi: [r`Le cadre doit être exempt de distractions, sans autres personnes, et le sujet (ici sensible) doit être pris en compte pour le lieu.`, r`1h30/2h est la durée du focus group. L'entretien dure au moins 30 minutes, jusqu'à 1h30.`, r`Les sujets sensibles se traitent en entretien, avec un guide : les questions sensibles viennent simplement en dernier.`] },
    { id: 'en5', notion: 'entretien', enonce: r`Quelle est la durée d'un entretien en profondeur ?`, choix: ['Environ 1h30/2h', "Au moins 30 minutes, jusqu'à 1h30", '5 à 10 minutes'], bonne: 1,
      pourquoi: [r`C'est la durée d'une session de focus group.`, r`La durée est longue : au moins 30 minutes, jusqu'à 1h30.`, r`C'est beaucoup trop court pour une compréhension approfondie.`] },
    { id: 'en6', notion: 'entretien', enonce: r`Une participante dit : « Je n'achète jamais bio, c'est pour les bobos. » Quelle réaction de l'intervieweur respecte le cours ?`, choix: [r`« Pouvez-vous m'en dire plus sur ce que vous entendez par là ? »`, r`« Pourtant, le bio est meilleur pour la santé, vous ne trouvez pas ? »`, r`« Donc, si je comprends bien, vous le trouvez trop cher ? »`], bonne: 0,
      pourquoi: [r`C'est une relance : elle fait approfondir sans juger ni orienter.`, r`L'intervieweur juge et défend une opinion : la relation positive exige de ne pas juger.`, r`Il suggère une réponse (le prix) que la participante n'a pas donnée.`] },
    { id: 'en7', notion: 'entretien', enonce: r`Une banque veut explorer le rapport de ses clients à l'endettement, un sujet sensible. D'après le cours, quelle technique est la plus adaptée ?`, choix: ['Un focus group', 'Des entretiens en profondeur', 'Un plan expérimental'], bonne: 1,
      pourquoi: [r`En groupe, les participants sont inhibés devant des inconnus : mauvais choix pour un sujet sensible.`, r`Le cours dit que les entretiens sont adaptés pour étudier des sujets sensibles.`, r`Le plan expérimental sert à tester une relation de cause à effet, pas à explorer un vécu.`] },
    { id: 'en8', notion: 'entretien', enonce: r`Pour une étude sur le management hybride, une équipe interroge cinq DRH. Comment le cours appelle-t-il ces DRH, et quelle technique leur convient ?`, choix: [r`Des participants (ou informateurs) ; l'entretien individuel convient aux experts`, r`Des participants (ou informateurs) ; le focus group convient mieux aux experts`, r`Des modérateurs ; leur expertise leur permet de guider la discussion`], bonne: 0,
      pourquoi: [r`Participant = répondant ou informateur (consommateur, employé, manager…). Le cours recommande l'entretien quand il faut impliquer des experts.`, r`Le nom est juste, mais c'est l'entretien que le cours associe aux participants experts.`, r`Le modérateur anime un focus group ; les personnes interrogées sont les participants.`] },
    { id: 'en9', notion: 'entretien', enonce: r`Un intervieweur saute une question du guide parce que le participant y a déjà répondu, puis en reformule une autre plus simplement. Que dit le cours ?`, choix: [r`C'est le principe du protocole flexible : ordre et formulation s'adaptent aux réponses`, r`C'est une faute : pour rester cohérent, chaque question doit être posée telle quelle`, r`C'est permis dans l'entretien en profondeur, mais pas dans le semi-structuré`], bonne: 0,
      pourquoi: [r`Les deux types d'entretien utilisent un protocole flexible : l'intervieweur adapte l'ordre des questions et leur formulation.`, r`La cohérence vient de la trame commune (mêmes thèmes, même déroulé), pas d'une lecture mot pour mot.`, r`Piège : le semi-structuré est plus structuré, mais son protocole reste flexible lui aussi.`] },
    { id: 'en10', notion: 'entretien', enonce: r`Une étudiante veut interroger un serveur dans le café où il travaille. Avec lui, elle peut aborder soit ses habitudes de consommation de café, soit ses dettes. D'après le cours :`, choix: [r`Le lieu public peut convenir pour le café, pas pour un sujet sensible comme les dettes`, r`Le lieu public est exclu dans les deux cas : l'entretien exige un endroit privé`, r`Le lieu public convient dans les deux cas : il met le participant à l'aise`], bonne: 0,
      pourquoi: [r`Un entretien peut être mené dans un lieu public, mais le sujet de l'entretien doit être pris en compte.`, r`Le cours n'exclut pas le lieu public : il le permet sous condition.`, r`Le cours demande au contraire de tenir compte du sujet : sans autres personnes pour un sujet sensible.`] },
    { id: 'en11', notion: 'entretien', enonce: r`Une start-up veut interroger des directeurs achats de grands groupes, très peu disponibles et qui ne se connaissent pas. Quelle technique et pourquoi ?`, choix: [r`Des entretiens individuels : adaptés aux experts et plus faciles à caler qu'une réunion`, r`Un focus group : relativement peu coûteux en temps et en argent`, r`Des techniques projectives : elles contournent les défenses des managers`], bonne: 0,
      pourquoi: [r`Le cours recommande l'entretien pour les participants experts, et réunir tout le monde en même temps est un inconvénient du focus group.`, r`Vrai avantage du focus group, mais avec des agendas impossibles à accorder et des experts, il est mal adapté.`, r`Une technique projective peut compléter, mais le besoin principal est d'impliquer des experts : c'est l'entretien.`] },
    { id: 'en12', notion: 'entretien', enonce: r`Pourquoi une équipe préférerait-elle des entretiens à un questionnaire pour explorer comment des jeunes choisissent leur première voiture ?`, choix: [r`Pour obtenir des données riches et nuancées, avec un guide ajustable à chaque participant`, r`Pour obtenir des résultats représentatifs de tous les jeunes acheteurs de voitures`, r`Pour observer comment les jeunes acheteurs s'influencent pendant la discussion`], bonne: 0,
      pourquoi: [r`Les deux avantages du cours : données riches, et flexibilité (ajustement au participant). Ils servent à comprendre les processus de décision.`, r`La représentativité n'est pas l'objectif du qualitatif, qui privilégie les cas riches en informations.`, r`L'influence mutuelle relève du focus group, dont l'objet est l'interaction. L'entretien est individuel.`] },
    { id: 'en-o1', notion: 'entretien', ouverte: true, enonce: r`Définissez l'entretien en profondeur ou semi-structuré et indiquez dans quels cas il faut l'utiliser.`,
      modele: r`C'est une méthode de recherche qualitative, adaptée aux objectifs exploratoires : un entretien individuel au cours duquel un intervieweur pose des questions à un participant, sous la forme d'une conversation qui repose sur un guide semi-structuré. Il sert à obtenir une compréhension approfondie des attitudes, perceptions et expériences des consommateurs. On l'utilise pour mettre au jour les motivations, croyances, attitudes et émotions, pour explorer les sentiments et associations inconscientes, pour aborder des sujets sensibles et pour interroger des participants experts comme des managers.`,
      attendu: [r`Entretien <b>individuel</b> : un intervieweur, un participant, une conversation.`, r`Repose sur un <b>guide semi-structuré</b> (protocole flexible).`, r`Technique qualitative adaptée aux <b>objectifs exploratoires</b>.`, r`Cas d'usage : motivations, croyances, attitudes, émotions ; associations inconscientes ; <b>sujets sensibles</b> ; <b>experts</b>.`] },
    { id: 'en-o2', notion: 'entretien', ouverte: true, enonce: r`Vous devez mener un entretien en profondeur. Décrivez le cadre à mettre en place : durée, attitude de l'intervieweur, lieu.`,
      modele: r`L'entretien est long : au moins 30 minutes, jusqu'à 1h30. L'intervieweur instaure une relation positive avec le participant pour faciliter sa libre expression : il ne juge pas, ne suggère pas de réponses et ne se précipite pas, il laisse au répondant le temps de répondre. Le cadre doit être exempt de distractions, de préférence un endroit calme sans la présence d'autres personnes. Un lieu public reste possible, mais il faut tenir compte du sujet de l'entretien.`,
      attendu: [r`Durée : <b>au moins 30 minutes, jusqu'à 1h30</b>.`, r`<b>Relation positive</b> pour faciliter la libre expression.`, r`Ne pas juger, ne pas suggérer de réponses, ne pas se précipiter.`, r`Cadre <b>exempt de distractions</b> : endroit calme, sans autres personnes ; lieu public possible selon le sujet.`] },

    /* ---------------------------- protocole ---------------------------- */
    { id: 'pr1', notion: 'protocole', enonce: r`Quatre étudiants mènent 12 entretiens, chacun avec ses propres questions. Quel problème un protocole commun aurait-il évité ?`, choix: [r`Des entretiens menés de façon incohérente, donc des résultats moins fiables`, r`Un échantillon non représentatif, donc des résultats impossibles à généraliser`, r`Une saturation atteinte trop tôt, donc des entretiens en partie inutiles`], bonne: 0,
      pourquoi: [r`Le protocole garantit que tous les entretiens sont menés de manière cohérente, ce qui augmente la fiabilité des résultats.`, r`La représentativité dépend de l'échantillonnage, pas du protocole (et le qualitatif ne la recherche pas).`, r`Rien ne lie ici le protocole à la saturation : sans trame commune, on aurait plutôt du mal à la repérer.`] },
    { id: 'pr2', notion: 'protocole', enonce: r`Par quelles questions commence un protocole d'entretien ?`, choix: ['Les questions sensibles', 'Les questions centrales (core questions)', 'Les questions brise-glace'], bonne: 2,
      pourquoi: [r`Les sensitive questions viennent en dernier dans le schéma du cours.`, r`Les core questions viennent en deuxième, après les brise-glace.`, r`On commence par des questions faciles à répondre, par exemple ce que fait le répondant.`] },
    { id: 'pr3', notion: 'protocole', enonce: r`« Pouvez-vous m'en dire plus sur cet aspect ? » est un exemple de :`, choix: ['relance (probing)', 'question brise-glace', 'question factuelle'], bonne: 0,
      pourquoi: [r`C'est l'une des trois phrases de relance citées par le cours.`, r`Une question brise-glace ouvre l'entretien avec un sujet facile. Ici on approfondit une réponse déjà donnée.`, r`Une question factuelle demande un fait (« Quels plats préparent-ils ? »). Ici on fait développer.`] },
    { id: 'pr4', notion: 'protocole', enonce: r`Quel est le bon ordre des questions dans un protocole ?`, choix: ['Sensitive questions, core questions, ice-breaking questions', 'Ice-breaking questions, core questions, sensitive questions', 'Core questions, ice-breaking questions, sensitive questions'], bonne: 1,
      pourquoi: [r`C'est l'ordre inverse de celui du schéma : les questions sensibles viennent en dernier.`, r`C'est l'ordre du schéma : brise-glace, questions centrales, questions sensibles.`, r`Les brise-glace servent à ouvrir l'entretien : elles ne peuvent pas venir en deuxième.`] },
    { id: 'pr5', notion: 'protocole', enonce: r`« Qu'est-ce qui vous plaît dans cette gourde ? » – « Elle garde l'eau fraîche. » – « Pourquoi est-ce important pour vous ? » – « Je fais du sport. » – « Et pourquoi cela compte-t-il ? » – « Je veux rester en forme. » Quelle technique ?`, choix: [r`Le laddering : on remonte d'une caractéristique du produit vers l'individu`, r`La relance : on fait préciser la réponse précédente par un exemple`, r`La troisième personne : on fait parler le participant d'un utilisateur`], bonne: 0,
      pourquoi: [r`Série de questions qui vont des caractéristiques du phénomène (la gourde) vers les caractéristiques de l'individu (sa santé).`, r`Une relance fait approfondir ou illustrer une réponse. Ici, chaque question monte d'un cran, du produit vers les valeurs de la personne.`, r`Aucun personnage fictif : le participant parle de lui à la première personne.`] },
    { id: 'pr6', notion: 'protocole', enonce: r`L'intervieweur se présente, remercie, explique les objectifs et la durée, puis lance ses questions. Qu'a-t-il oublié parmi les points prévus par le cours ?`, choix: [r`La confidentialité, l'enregistrement, la raison de la sélection et le consentement`, r`La lecture complète du guide au participant et sa validation des questions`, r`La présentation des hypothèses de l'étude et des premiers résultats obtenus`], bonne: 0,
      pourquoi: [r`Sept points : présentation et remerciements, objectifs, pourquoi ce participant, durée, confidentialité, enregistrement, consentement (le point en rouge).`, r`Le guide sert à l'intervieweur ; le cours ne prévoit pas de le faire valider par le participant.`, r`Annoncer des hypothèses ou des résultats risquerait d'orienter les réponses, et ce n'est pas dans la liste.`] },
    { id: 'pr7', notion: 'protocole', enonce: r`« Quels plats préparent-ils ? » puis « Que pensez-vous de la variété de l'offre ? ». Que montre cet enchaînement ?`, choix: [r`Une question d'opinion suivie d'une question factuelle`, r`Deux questions de relance`, r`Une question factuelle suivie d'une question basée sur l'opinion`], bonne: 2,
      pourquoi: [r`C'est l'inverse : les plats sont un fait, la variété de l'offre un avis.`, r`Une relance fait préciser une réponse (« Pouvez-vous donner un exemple ? »). Ici ce sont deux nouvelles questions.`, r`C'est la règle du cours : questions factuelles, suivies de questions basées sur l'opinion.`] },
    { id: 'pr8', notion: 'protocole', enonce: r`Un guide d'entretien contient la question « Trouvez-vous notre application pratique ? ». Quel est le problème ?`, choix: [r`Elle appelle une réponse par oui ou non`, r`C'est une question trop factuelle`, r`C'est une question de relance mal placée`], bonne: 0,
      pourquoi: [r`Le cours demande d'éviter les questions qui appellent un oui ou un non : il faut une question ouverte.`, r`Elle porte sur un avis, pas sur un fait. Le défaut est son format fermé.`, r`Ce n'est pas une relance : elle ne rebondit sur aucune réponse.`] },
    { id: 'pr9', notion: 'protocole', enonce: r`Le protocole d'une équipe indique : « prendre des notes à la main et enregistrer la conversation ». Dans quelle partie du protocole cette consigne entre-t-elle ?`, choix: [r`Ce que l'intervieweur doit faire pendant l'entretien`, r`Ce que l'intervieweur doit dire en clôturant l'entretien`, r`Les questions centrales (core questions) du guide`], bonne: 0,
      pourquoi: [r`Le protocole indique ce qu'il faut dire (préparation, début, clôture) et ce qu'il faut faire pendant l'entretien : notes, enregistrement, ou les deux.`, r`Ce qu'on dit en clôture (remerciements…) est autre chose. Prendre des notes est une action qui accompagne tout l'entretien.`, r`Les questions centrales sont posées au participant ; la consigne s'adresse à l'intervieweur.`] },
    { id: 'pr10', notion: 'protocole', enonce: r`Un mini-guide sur la gestion du budget commence par : « Que ressentez-vous quand votre compte est à découvert ? ». Quelle règle n'est pas respectée ?`, choix: [r`Les questions doivent rester ouvertes, pour laisser le répondant s'exprimer librement`, r`On commence par des questions brise-glace et factuelles ; les sensibles viennent à la fin`, r`Chaque question doit être suivie d'une relance, comme « Pouvez-vous donner un exemple ? »`], bonne: 1,
      pourquoi: [r`La question est bien ouverte. Le problème est sa place.`, r`C'est une question sensible, et de sentiment, placée en ouverture. Ordre du cours : ice-breaking, core, sensitive ; factuel avant opinions/sentiments.`, r`La relance s'utilise quand une réponse mérite d'être creusée, pas systématiquement.`] },
    { id: 'pr11', notion: 'protocole', enonce: r`Mini-guide d'un groupe : 1) « Que pensez-vous des applis de rencontre ? » 2) « Combien de fois les avez-vous ouvertes ce mois-ci ? » 3) « Utilisez-vous Tinder ? » 4) « Pouvez-vous décrire votre dernière utilisation ? » Quels défauts ?`, choix: [r`L'opinion vient avant les faits, et la question 3 appelle un oui ou un non`, r`Il manque une question d'opinion, et la question 4 est une relance mal placée`, r`Le guide est trop long : le travail de groupe limite le mini-guide à deux questions`], bonne: 0,
      pourquoi: [r`Ordre attendu : factuelles d'abord, puis opinions/sentiments. Et il faut éviter les questions qui appellent oui ou non.`, r`La question 1 est déjà une question d'opinion, et la question 4 est une bonne question ouverte et factuelle.`, r`Le mini-guide prévoit 4 à 5 questions ouvertes : quatre, c'est conforme.`] },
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
    { id: 'ec4', notion: 'echantillon', enonce: r`Une équipe impose que ses 15 participants comptent autant d'hommes que de femmes, et des 18-25 ans, des 26-40 ans et des plus de 40 ans. Quel échantillonnage, et dans quel but ?`, choix: [r`Par quotas, pour garantir la diversité selon des caractéristiques clés`, r`Stratifié, pour que l'échantillon soit représentatif de la population`, r`Raisonné, pour ne garder que les cas les plus riches en informations`], bonne: 0,
      pourquoi: [r`Le quota fixe la présence de profils différents : c'est l'objectif de diversité du cours.`, r`Le stratifié (séance 1) est probabiliste, avec tirage dans chaque strate. Ici, rien n'est tiré au sort, et le qualitatif ne vise pas la représentativité.`, r`Le raisonné sélectionne selon des critères spécifiques liés au sujet ; ici, on répartit des profils pour la diversité.`] },
    { id: 'ec5', notion: 'echantillon', enonce: r`À quoi sert l'échantillonnage par quotas dans une étude qualitative ?`, choix: [r`À atteindre la saturation plus vite`, r`À garantir la diversité selon des caractéristiques clés`, r`À laisser les participants recruter leurs proches`], bonne: 1,
      pourquoi: [r`La saturation dépend de ce que disent les participants, pas de la méthode de sélection.`, r`C'est la définition du cours.`, r`C'est la boule de neige.`] },
    { id: 'ec6', notion: 'echantillon', enonce: r`Quelle est la taille habituelle d'un échantillon d'entretiens qualitatifs ?`, choix: ['6 à 8 participants', '5 à 30 entretiens', 'Plusieurs centaines de répondants'], bonne: 1,
      pourquoi: [r`6 à 8, c'est le nombre de participants d'un focus group.`, r`Taille généralement petite : 5 à 30 entretiens.`, r`Ce sont des tailles d'enquête quantitative.`] },
    { id: 'ec7', notion: 'echantillon', enonce: r`Une équipe s'était fixé 20 entretiens. Au 20e, chaque entretien apporte encore des idées nouvelles. Que faire ?`, choix: [r`Continuer : la taille se décide par la saturation, pas a priori`, r`S'arrêter : l'objectif fixé au départ est atteint`, r`S'arrêter : au-delà de 20, ce n'est plus du qualitatif`], bonne: 0,
      pourquoi: [r`Tant que de nouvelles informations émergent, la saturation n'est pas atteinte. Le nombre ne peut pas être fixé a priori.`, r`Fixer d'avance le nombre d'entretiens est justement l'erreur que le cours signale.`, r`La fourchette habituelle va jusqu'à 30 entretiens, et c'est un ordre de grandeur, pas une limite.`] },
    { id: 'ec8', notion: 'echantillon', enonce: r`Une étude porte sur les jeunes de 18 à 30 ans, étudiants et actifs. Après 6 entretiens, tous menés avec des étudiantes d'une même école, les 2 derniers n'ont rien apporté de nouveau. Que conclure ?`, choix: [r`La saturation n'est pas établie : il faut d'abord assurer une variété de points de vue`, r`La saturation est atteinte : l'équipe peut arrêter et passer à l'analyse`, r`L'équipe doit passer à un échantillon probabiliste pour corriger ce biais`], bonne: 0,
      pourquoi: [r`Les répétitions viennent peut-être de profils trop semblables. Le cours demande d'assurer une variété de points de vue dans la sélection.`, r`Tentant, mais on ne peut conclure à la saturation que si les profils pertinents (ici les actifs) ont été entendus.`, r`Le qualitatif reste non probabiliste : on corrige en élargissant les critères de sélection, pas en tirant au sort.`] },
    { id: 'ec9', notion: 'echantillon', enonce: r`Dans son Research Brief, un groupe écrit : « Nous réaliserons exactement 25 entretiens auprès d'un échantillon représentatif des étudiants. » Combien d'erreurs au regard du cours ?`, choix: [r`Deux : le nombre ne se fixe pas a priori, et on vise des cas riches plutôt que la représentativité`, r`Une : 25 entretiens dépassent la fourchette habituelle d'un échantillon qualitatif`, r`Aucune : 25 est dans la fourchette, et la représentativité renforce les résultats`], bonne: 0,
      pourquoi: [r`Ce sont les deux erreurs fréquentes signalées par le cours.`, r`25 est dans la fourchette de 5 à 30 entretiens : le problème est de le fixer d'avance.`, r`Le chiffre est dans la fourchette, mais il est fixé a priori, et la représentativité n'est pas la priorité du qualitatif.`] },
    { id: 'ec10', notion: 'echantillon', enonce: r`Une chercheuse décide d'interroger uniquement des clients qui ont résilié leur abonnement dans les trois derniers mois. Quel échantillonnage ?`, choix: ['Boule de neige', 'Raisonné', 'Probabiliste'], bonne: 1,
      pourquoi: [r`Personne ne recrute personne ici : c'est la chercheuse qui choisit.`, r`Elle sélectionne les participants selon un critère spécifique : échantillonnage raisonné.`, r`Il n'y a aucun tirage au sort. C'est un choix délibéré, donc non probabiliste.`] },
    { id: 'ec11', notion: 'echantillon', enonce: r`Pour une étude sur les difficultés d'argent des étudiants, une équipe ne recrute que ses propres amis. Quels points clés de la sélection du cours pose-t-elle problème ?`, choix: [r`La variété des points de vue et les questions éthiques liées à l'accès`, r`La représentativité statistique et le tirage au sort des participants`, r`La saturation et le minimum de 30 entretiens par étude`], bonne: 0,
      pourquoi: [r`Trois points clés : critères clairs, variété des points de vue, accès/disponibilité/éthique. Des amis sur un sujet sensible posent les deux derniers problèmes.`, r`Le qualitatif ne vise ni la représentativité ni le tirage au sort.`, r`La saturation n'est pas un critère de sélection, et 30 est le haut de la fourchette, pas un minimum.`] },
    { id: 'ec-o1', notion: 'echantillon', ouverte: true, enonce: r`Comment décide-t-on du nombre d'entretiens à mener dans une étude qualitative ?`,
      modele: r`La taille de l'échantillon est généralement petite, de 5 à 30 entretiens. Elle est déterminée par la saturation des données, c'est-à-dire le moment où aucune nouvelle information n'émerge des entretiens. Le nombre d'entretiens ne peut donc pas être déterminé a priori : on arrête quand les nouveaux entretiens n'apprennent plus rien.`,
      attendu: [r`Taille <b>petite</b> : 5 à 30 entretiens.`, r`Critère d'arrêt : la <b>saturation des données</b>.`, r`Définition : <b>aucune nouvelle information n'émerge</b>.`, r`Le nombre <b>ne peut pas être déterminé a priori</b>.`] },
    { id: 'ec-o2', notion: 'echantillon', ouverte: true, enonce: r`Une marque de vélos électriques veut interroger des utilisateurs. Quel type d'échantillonnage recommandez-vous, et quelles techniques peut-elle utiliser pour choisir les participants ?`,
      modele: r`Je recommande un échantillonnage non probabiliste : en qualitatif, on donne la priorité aux cas riches en informations plutôt qu'à la représentativité. La marque peut utiliser un échantillonnage raisonné (sélectionner selon des critères spécifiques, par exemple l'usage quotidien du vélo), un échantillonnage boule de neige (les participants recrutent d'autres utilisateurs pertinents) ou un échantillonnage par quotas pour garantir la diversité selon des caractéristiques clés. Elle doit définir des critères de sélection clairs, assurer une variété de points de vue et tenir compte de l'accès, de la disponibilité et des questions éthiques.`,
      attendu: [r`Échantillonnage <b>non probabiliste</b>.`, r`Justification : <b>cas riches en informations</b> plutôt que représentativité.`, r`Les trois techniques : <b>raisonné</b>, <b>boule de neige</b>, <b>par quotas</b>, avec leur principe.`, r`Points clés : critères clairs, variété de points de vue, accès / disponibilité / éthique.`] },

    /* ---------------------------- analyse ---------------------------- */
    { id: 'an1', notion: 'analyse', enonce: r`Une équipe compte combien de participants ont cité chaque marque et présente ces pourcentages comme son « analyse thématique ». Qu'en dire ?`, choix: [r`Ce n'en est pas une : l'analyse thématique dégage des thèmes récurrents et pertinents, pas des fréquences`, r`C'en est une : un thème, c'est ce qui revient le plus souvent dans les entretiens`, r`C'en est une, à condition d'avoir fait le comptage avec un logiciel comme Nvivo`], bonne: 0,
      pourquoi: [r`Un thème traduit des perceptions ou expériences, récurrentes et jugées pertinentes pour la question de recherche. Compter des marques n'en dégage aucune.`, r`La récurrence est une condition, mais pas la seule : il faut des perceptions/expériences pertinentes pour la question.`, r`Le logiciel n'est qu'un outil : l'analyse peut aussi être manuelle, et ce qui compte, c'est ce qu'on cherche.`] },
    { id: 'an2', notion: 'analyse', enonce: r`Sur 10 entretiens consacrés au covoiturage, un seul participant revient quatre fois sur sa peur de monter avec un inconnu. Le chercheur juge l'idée pertinente pour sa question. Peut-on parler de thème ?`, choix: [r`Oui : un thème peut être récurrent au sein d'un seul entretien`, r`Non : un thème doit revenir chez plusieurs participants`, r`Non : un thème doit apparaître dans la majorité des entretiens`], bonne: 0,
      pourquoi: [r`Analyse thématique : thèmes récurrents entre ET au sein des entretiens. Le cours précise qu'un thème peut apparaître au sein d'un seul document.`, r`C'est le cas « entre » les entretiens, mais le cas « au sein » d'un seul existe aussi.`, r`Aucune majorité n'est exigée : récurrence et pertinence suffisent.`] },
    { id: 'an3', notion: 'analyse', enonce: r`Quelle est la première étape de l'analyse des données qualitatives ?`, choix: [r`La transcription de l'entretien`, r`Le codage de l'ensemble des données`, r`L'élaboration du livre de codes`], bonne: 0,
      pourquoi: [r`On commence par mettre l'entretien par écrit.`, r`Le codage de l'ensemble des données est la sixième et dernière étape.`, r`Le livre de codes s'élabore à l'étape 3, après la transcription et la lecture.`] },
    { id: 'an4', notion: 'analyse', enonce: r`Quelle est la dernière étape (étape 6) de l'analyse ?`, choix: [r`L'affinement du livre de codes`, r`L'analyse de l'ensemble des données, le codage`, r`Le partage des notes, codes et thèmes`], bonne: 1,
      pourquoi: [r`L'affinement du livre de codes est l'étape 5.`, r`Une fois le livre de codes affiné, on code toutes les données.`, r`Le partage dans l'équipe est l'étape 4.`] },
    { id: 'an5', notion: 'analyse', enonce: r`Quelle étape vient juste après « Les chercheurs lisent les textes » ?`, choix: [r`L'identification des codes et des thèmes (élaboration du livre de codes)`, r`L'affinement du livre de codes, corrigé et précisé en équipe`, r`La transcription de l'entretien, mot pour mot, à partir de l'enregistrement`], bonne: 0,
      pourquoi: [r`Étape 3 : après avoir lu, on identifie les codes et les thèmes.`, r`On ne peut pas affiner un livre de codes avant de l'avoir élaboré (étape 3) et partagé (étape 4).`, r`La transcription est l'étape 1 : elle précède la lecture.`] },
    { id: 'an6', notion: 'analyse', enonce: r`À quel moment l'analyse des données qualitatives commence-t-elle ?`, choix: [r`Une fois tous les entretiens terminés`, r`Pendant la collecte des données`, r`Avant le premier entretien`], bonne: 1,
      pourquoi: [r`C'est l'erreur classique : attendre la fin empêche d'améliorer le guide en cours de route.`, r`C'est le message de la diapositive : après chaque entretien, on lit les notes, on transcrit, on analyse.`, r`Avant le premier entretien, il n'y a encore aucune donnée à analyser.`] },
    { id: 'an7', notion: 'analyse', enonce: r`Après son 3e entretien, une équipe s'aperçoit que les participants parlent spontanément du prix, un sujet absent de son guide. Que prévoit le cours ?`, choix: [r`Ajouter des questions sur le prix au guide avant l'entretien suivant`, r`Ne rien changer, pour que tous les entretiens restent identiques`, r`Écarter ces passages, puisqu'ils ne répondent à aucune question du guide`], bonne: 0,
      pourquoi: [r`L'analyse commence pendant la collecte : ce qu'on apprend sert à modifier le guide avant l'entretien suivant.`, r`Le protocole donne une trame cohérente, mais le cycle du cours prévoit justement de le modifier.`, r`Ce qui est inattendu attire l'attention et mérite un code. L'écarter ferait perdre une piste.`] },
    { id: 'an8', notion: 'analyse', enonce: r`Un passage n'apparaît qu'une fois, dans un seul entretien, mais il est très inattendu et touche à la question de recherche. Que peut en faire le chercheur ?`, choix: [r`Lui attribuer un code, sans en faire un thème tant qu'il ne revient pas`, r`En faire directement un thème, puisqu'il est pertinent pour la question`, r`L'ignorer, puisque seul ce qui est récurrent peut recevoir un code`], bonne: 0,
      pourquoi: [r`Le cours invite à coder ce qui est inattendu. Un thème suppose en plus la récurrence.`, r`La pertinence ne suffit pas : un thème est une caractéristique récurrente du discours.`, r`Pour les codes, la récurrence n'est qu'un critère parmi d'autres : ce qui est inattendu aussi attire l'attention.`] },
    { id: 'an9', notion: 'analyse', enonce: r`D'après le cours, l'analyse des données qualitatives peut être réalisée manuellement ou à l'aide d'un logiciel comme :`, choix: ['Nvivo', 'Qualtrics', 'Excel'], bonne: 0,
      pourquoi: [r`C'est le logiciel cité sur la diapositive des étapes.`, r`Dans ce cours, Qualtrics sert à construire des questionnaires.`, r`Dans ce cours, Excel sert aux analyses statistiques.`] },
    { id: 'an10', notion: 'analyse', enonce: r`Une équipe arrête ses entretiens dès que son livre de codes lui paraît complet, alors que le dernier entretien vient de faire apparaître deux idées nouvelles. Qu'en dire ?`, choix: [r`C'est trop tôt : on arrête quand plus aucune information nouvelle n'émerge`, r`C'est correct : un livre de codes complet signifie que la saturation est atteinte`, r`C'est correct, si l'équipe a mené au moins 5 entretiens, le minimum du cours`], bonne: 0,
      pourquoi: [r`Le critère d'arrêt est la saturation des données. Deux idées nouvelles montrent qu'elle n'est pas atteinte.`, r`Le livre de codes reflète ce qu'on a déjà vu : il ne dit pas que plus rien de nouveau n'arrivera.`, r`5 à 30 est une fourchette habituelle, pas une règle d'arrêt : seule la saturation décide.`] },
    { id: 'an11', notion: 'analyse', enonce: r`Une équipe réalise ses 15 entretiens en deux semaines, puis commence seulement à transcrire et analyser. Quelle critique peut-on faire ?`, choix: [r`L'analyse doit commencer pendant la collecte, pour pouvoir modifier le guide et repérer la saturation`, r`Il fallait d'abord élaborer le livre de codes complet avant de mener le premier entretien`, r`15 entretiens ne suffisent jamais : il en faut au moins 30 pour atteindre la saturation`], bonne: 0,
      pourquoi: [r`En analysant au fil de l'eau, l'équipe aurait ajusté son guide et su quand s'arrêter.`, r`Le livre de codes se construit à partir des textes, à l'étape 3, pas avant les entretiens.`, r`La taille habituelle va de 5 à 30 entretiens et ne se fixe pas a priori : 15 peut suffire si la saturation est atteinte.`] },
    { id: 'an-o1', notion: 'analyse', ouverte: true, enonce: r`Citez dans l'ordre les étapes de l'analyse des données qualitatives.`,
      modele: r`On commence par la transcription de l'entretien, puis les chercheurs lisent les textes. Ils identifient ensuite les codes et les thèmes et élaborent le livre de codes. Ils partagent leurs notes, codes et thèmes entre membres de l'équipe pour garantir la fiabilité de l'interprétation, affinent le livre de codes, puis analysent l'ensemble des données : c'est le codage. Ce travail peut se faire avec un logiciel comme Nvivo ou manuellement.`,
      attendu: [r`1. <b>Transcription</b> de l'entretien.`, r`2. <b>Lecture</b> des textes.`, r`3. Identification des codes et des thèmes : <b>élaboration du livre de codes</b>.`, r`4. <b>Partage</b> dans l'équipe (fiabilité de l'interprétation), puis 5. <b>affinement</b> du livre de codes.`, r`6. Analyse de l'ensemble des données : <b>codage</b>.`] },
    { id: 'an-o2', notion: 'analyse', ouverte: true, enonce: r`« L'analyse commence pendant la collecte des données. » Expliquez cette phrase.`,
      modele: r`En recherche qualitative, on n'attend pas la fin des entretiens pour analyser. Après chaque entretien, on lit les notes, on transcrit et on analyse, puis on modifie le guide avant l'entretien suivant. Ce cycle se répète jusqu'à la saturation, c'est-à-dire le moment où aucune nouvelle information n'émerge.`,
      attendu: [r`Collecte et analyse sont <b>menées en même temps</b>.`, r`Après chaque entretien : <b>lire les notes, transcrire, analyser</b>.`, r`On <b>modifie le guide</b> entre deux entretiens.`, r`On s'arrête à la <b>saturation</b>.`] },

    /* ---------------------------- codes ---------------------------- */
    { id: 'co1', notion: 'codes', enonce: r`Face à la phrase « J'achète toujours mes légumes au marché le samedi, avec ma mère », lequel de ces éléments est un code au sens du cours ?`, choix: [r`« achat au marché en famille »`, r`« J'achète toujours mes légumes au marché »`, r`« La transmission des valeurs familiales »`], bonne: 0,
      pourquoi: [r`Une courte expression, descriptive et proche des données (quoi, qui, où, quand).`, r`C'est un extrait mot pour mot : un verbatim, pas un code.`, r`C'est conceptuel et éloigné du texte : cela ressemble à un thème, obtenu en regroupant des codes.`] },
    { id: 'co2', notion: 'codes', enonce: r`Au moment où on les identifie, les codes sont :`, choix: [r`conceptuels et éloignés du texte`, r`descriptifs et proches des données`, r`chiffrés`], bonne: 1,
      pourquoi: [r`Ce sont les thèmes qui sont conceptuels.`, r`Ils décrivent le quoi, qui, où et quand d'un phénomène.`, r`Un code est une courte expression, pas un nombre.`] },
    { id: 'co3', notion: 'codes', enonce: r`Une équipe a obtenu les codes « peur du gaspillage », « date limite stricte » et « dons aux associations ». Comment passe-t-elle aux thèmes ?`, choix: [r`En comparant et organisant ces codes pour dégager une idée conceptuelle qui les relie`, r`En retenant comme thème le code qui revient le plus souvent dans les entretiens`, r`En reprenant les thèmes qu'elle avait définis dans son guide avant les entretiens`], bonne: 0,
      pourquoi: [r`C'est la méthode du cours : regrouper les codes en thèmes conceptuels en les comparant et en les organisant.`, r`Un thème regroupe plusieurs codes ; ce n'est pas le code vainqueur d'un comptage.`, r`Les thèmes émergent des données ; le cours prévoit même de revoir les catégories à mesure que de nouvelles apparaissent.`] },
    { id: 'co4', notion: 'codes', enonce: r`Laquelle de ces qualités ne figure PAS dans la liste des qualités des codes ?`, choix: ['Mutuellement exclusifs', 'Représentatifs', 'Exhaustifs'], bonne: 1,
      pourquoi: [r`Elle figure dans la liste.`, r`La liste : exhaustifs, mutuellement exclusifs, pertinents, homogènes, objectifs. « Représentatif » est un mot d'échantillonnage.`, r`Elle figure dans la liste.`] },
    { id: 'co5', notion: 'codes', enonce: r`Lequel de ces gestes est du codage au sens du cours ?`, choix: [r`Attribuer l'étiquette « méfiance envers l'inconnu » à chaque passage qui l'exprime`, r`Retranscrire mot pour mot les 50 minutes d'un entretien enregistré`, r`Choisir les passages les plus parlants pour les citer dans le rapport`], bonne: 0,
      pourquoi: [r`Codage : identifier des thèmes dans les discours et leur attribuer des étiquettes afin de les indexer.`, r`C'est la transcription, étape 1 de l'analyse.`, r`C'est le choix des verbatim pour le rapport, qui vient après l'analyse.`] },
    { id: 'co6', notion: 'codes', enonce: r`Deux chercheurs codent différemment le même passage. Un camarade en conclut que l'un des deux s'est forcément trompé. Que répond le cours ?`, choix: [r`Le codage est un acte interprétatif : l'équipe compare ses codes pour fiabiliser l'interprétation`, r`Le codage est une science exacte : il faut refaire le passage avec un logiciel`, r`Le codage est facultatif : il suffit de présenter les verbatim dans le rapport`], bonne: 0,
      pourquoi: [r`« Pas une science exacte, avant tout un acte interprétatif » : d'où le partage des codes (étape 4).`, r`Le cours dit l'inverse, et un logiciel comme Nvivo aide à organiser, il n'interprète pas à la place du chercheur.`, r`Le rapport demande description et interprétation appuyées par des verbatim : pas de citations seules.`] },
    { id: 'co7', notion: 'codes', enonce: r`Un verbatim est :`, choix: [r`une citation tirée d'un entretien`, r`le résumé de l'entretien rédigé par le chercheur`, r`une étiquette attribuée à un passage`], bonne: 0,
      pourquoi: [r`Les citations sont également appelées verbatim.`, r`Un résumé reformule. Le verbatim reprend les mots du participant.`, r`Une étiquette attribuée à un passage est un code.`] },
    { id: 'co8', notion: 'codes', enonce: r`Le rapport d'un groupe aligne vingt citations de participants, classées par entretien, sans commentaire. Que manque-t-il ?`, choix: [r`Une description et une interprétation des données, que les citations viennent appuyer`, r`Rien : les verbatim sont, à eux seuls, les résultats de l'étude`, r`Un tableau de fréquence de chaque citation pour prouver leur poids`], bonne: 0,
      pourquoi: [r`Il faut les trois : description, interprétation, verbatim.`, r`Les résultats sont les enseignements tirés de l'interprétation ; les verbatim les étayent.`, r`Compter les citations ne remplace pas l'interprétation, qui est le cœur du qualitatif.`] },
    { id: 'co9', notion: 'codes', enonce: r`Dans une étude qualitative, les « résultats » correspondent :`, choix: [r`aux extraits des entretiens, présentés comme témoignages illustratifs`, r`au livre de codes affiné, qui rassemble les codes et les thèmes`, r`aux enseignements tirés de l'interprétation des entretiens`], bonne: 2,
      pourquoi: [r`Les extraits sont les données, présentées pour étayer les résultats.`, r`Le livre de codes est un outil d'analyse.`, r`C'est la définition du cours.`] },
    { id: 'co10', notion: 'codes', enonce: r`Lequel de ces critères le cours NE donne-t-il PAS pour repérer un code ?`, choix: [r`Ce qui est confirmé par la majorité des participants`, r`Ce qui est inattendu`, r`Ce qui illustre différents points de vue`], bonne: 0,
      pourquoi: [r`Le cours cite : ce qui attire l'attention, explique ce qui se passe et est pertinent, illustre différents points de vue, est inattendu, est récurrent. Pas de majorité.`, r`C'est un critère du cours.`, r`C'est un critère du cours.`] },
    { id: 'co11', notion: 'codes', enonce: r`Dans l'entretien codé du cours, le passage « I don't feel obligate to reciprocate » reçoit le code :`, choix: ['gratitude', 'no obligation', 'special occasion'], bonne: 1,
      pourquoi: [r`« gratitude » code le passage « Thankfulness, gratitude ».`, r`Le code résume le sens du passage : la personne ne se sent pas obligée de rendre.`, r`« special occasion » code les passages sur l'occasion du cadeau (après un diplôme, par exemple).`] },
    { id: 'co12', notion: 'codes', enonce: r`Quelle est la première sous-étape (3.1) de l'étape 3, « Identification des codes et des thèmes » ?`, choix: [r`La décomposition du texte`, r`La révision des catégories`, r`Le partage des codes dans l'équipe`], bonne: 0,
      pourquoi: [r`3.1 Décomposition du texte, avant l'identification systématique des codes (3.2).`, r`Revoir les catégories est la sous-étape 3.4.`, r`Le partage dans l'équipe est l'étape 4 de l'analyse.`] },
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
    { id: 'fg1', notion: 'focus', enonce: r`Une marque réunit 7 clientes avec une modératrice pendant 1h45, mais chacune répond à tour de rôle sans pouvoir réagir aux autres. Qu'est-ce qui pose problème ?`, choix: [r`Elle perd l'objet même du focus group : l'interaction entre les membres`, r`Rien : c'est ainsi qu'on empêche une participante bavarde de dominer`, r`Le format : un focus group réunit plutôt 2 ou 3 participants`], bonne: 0,
      pourquoi: [r`Le focus group sert à reproduire les interactions sociales du marché et à laisser les participants rebondir sur les réponses des autres.`, r`Gérer les bavards est le rôle du modérateur, pas une raison de supprimer les échanges.`, r`Le focus group implique 6 à 8 participants : 7 est conforme.`] },
    { id: 'fg2', num: 102, source: 'prof', fixe: true, notion: 'focus', enonce: r`Combien de participants sont généralement impliqués dans une séance de focus group ?`,
      choix: [r`4 à 5 participants`, r`6 à 8 participants`, r`10 à 15 participants`, r`Plus de 20 participants`], bonne: 1,
      pourquoi: [r`Faux : trop peu ; le cours dit 6 à 8.`,
        r`Juste : « il implique 6 à 8 participants ».`,
        r`Faux : trop pour que chacun s'exprime et que le modérateur gère la discussion ; le cours dit 6 à 8.`,
        r`Faux : ce serait une enquête, pas une discussion de groupe. Ne confonds pas avec les 5 à 30 entretiens d'une étude par entretiens individuels.`] },
    { id: 'fg3', num: 115, source: 'prof', fixe: true, notion: 'focus', enonce: r`Combien de temps une séance de focus group doit-elle généralement durer ?`,
      choix: [r`10 à 20 minutes`, r`30 minutes`, r`Environ 1h30 à 2 heures`, r`Plus de 4 heures`], bonne: 2,
      pourquoi: [r`Faux : bien trop court pour une discussion de groupe.`,
        r`Faux : 30 minutes, c'est le minimum d'un entretien en profondeur (au moins 30 minutes, jusqu'à 1h30).`,
        r`Juste : « une session de focus group doit durer environ 1h30/2h ».`,
        r`Faux : le cours ne donne pas une telle durée.`] },
    { id: 'fg4', notion: 'focus', enonce: r`Après un focus group, un analyste résume l'avis de chaque participant un par un, comme s'il avait mené 8 entretiens. Quelle est son erreur ?`, choix: [r`L'unité d'analyse d'un focus group est le groupe, pas chaque participant`, r`Il devait faire la moyenne des avis pour obtenir un résultat global`, r`Il devait analyser surtout les interventions du modérateur`], bonne: 0,
      pourquoi: [r`Focus group : unité d'analyse = le groupe ; objet = l'interaction. Ce n'est pas une série d'entretiens.`, r`Une moyenne traite toujours les participants comme des individus séparés, et ce n'est pas une démarche qualitative.`, r`Le modérateur guide la session ; ce sont les participants et leurs échanges qu'on analyse.`] },
    { id: 'fg5', notion: 'focus', enonce: r`Pendant un focus group sur les applis de sport, une participante change d'avis après l'histoire racontée par une autre. Pour l'analyse, ce moment est :`, choix: [r`central, car l'objet de l'analyse est l'interaction entre les membres`, r`à écarter, car l'avis influencé de la participante n'est plus fiable`, r`un échec du modérateur, qui aurait dû empêcher cette influence`], bonne: 0,
      pourquoi: [r`C'est précisément ce que le focus group cherche à capter : les dynamiques sociales.`, r`Raisonnement d'entretien individuel. En focus group, l'influence fait partie des données.`, r`Le modérateur facilite les échanges ; il n'a pas à empêcher les participants de rebondir.`] },
    { id: 'fg6', num: 111, source: 'prof', fixe: true, notion: 'focus', enonce: r`Comment les participants doivent-ils être sélectionnés au sein d'une même séance de focus group ?`,
      choix: [r`Totalement aléatoire et diversifié`, r`Basé uniquement sur des professions différentes`, r`Homogènes en termes de caractéristiques pertinentes`, r`Sélectionnés dans différents pays`], bonne: 2,
      pourquoi: [r`Faux : le cours ne parle pas de tirage au sort, et la diversité se joue d'une session à l'autre, pas dans une même session.`,
        r`Faux : mélanger les professions rendrait la session hétérogène ; l'hétérogénéité n'est admise qu'entre sessions.`,
        r`Juste : les participants doivent être homogènes, c'est-à-dire partager des caractéristiques communes, au sein d'une même session.`,
        r`Faux : rien de tel dans le cours, et cela rendrait la session hétérogène.`] },
    { id: 'fg7', notion: 'focus', enonce: r`Une marque organise un focus group sur l'incontinence avec 8 personnes qui ne se connaissent pas. Quel inconvénient du focus group risque le plus de jouer ?`, choix: [r`L'inhibition des participants à s'exprimer devant des inconnus`, r`Le coût élevé de la session en temps et en argent`, r`L'impossibilité d'explorer plusieurs sujets à la fois`], bonne: 0,
      pourquoi: [r`Sujet intime et inconnus : c'est l'inhibition, inconvénient cité par le cours (d'où l'entretien pour les sujets sensibles).`, r`Le cours dit l'inverse : le focus group est relativement peu coûteux.`, r`Le cours dit l'inverse : il est flexible et permet d'explorer plusieurs sujets.`] },
    { id: 'fg8', notion: 'focus', enonce: r`Une jeune start-up au budget serré, au tout début de son projet, hésite sur sa première étude. Quel argument du cours plaide pour un focus group ?`, choix: [r`Il est relativement peu coûteux et adapté à la phase préliminaire d'une recherche`, r`Il fournit des résultats chiffrés et représentatifs pour décider rapidement`, r`Il convient mieux qu'un entretien pour aborder des sujets sensibles`], bonne: 0,
      pourquoi: [r`Deux avantages du cours : relativement peu coûteux en temps et en argent, adapté à la phase préliminaire.`, r`Le focus group est qualitatif : données riches, pas de chiffres représentatifs.`, r`C'est l'inverse : les sujets sensibles se traitent en entretien individuel.`] },
    { id: 'fg9', notion: 'focus', enonce: r`Lors d'un focus group, un participant monopolise la parole et deux autres ne disent rien. Que doit faire le modérateur ?`, choix: [r`Limiter l'expression du bavard et faciliter celle des timides`, r`Laisser faire, car intervenir fausserait l'interaction du groupe`, r`Interroger les deux timides plus tard, en entretien individuel`], bonne: 0,
      pourquoi: [r`C'est le rôle crucial du modérateur selon le cours.`, r`Sans régulation, l'interaction se réduit à un monologue : guider la session est la mission du modérateur.`, r`Cela ne règle pas la session en cours, et ce ne serait plus une donnée de groupe.`] },
    { id: 'fg10', notion: 'focus', enonce: r`Une marque de snacks hésite entre entretiens individuels et focus group pour imaginer de nouveaux parfums. Quel argument du cours fait pencher vers le focus group ?`, choix: [r`Il permet de générer des idées par brainstorming, chacun rebondissant sur les autres`, r`Il facilite l'introspection personnelle sur les goûts de chaque participant`, r`Il convient mieux pour faire parler des experts du goût, au planning chargé`], bonne: 0,
      pourquoi: [r`Le cours cite le brainstorming parmi les cas d'usage du focus group, et le « rebond » parmi ses avantages.`, r`L'introspection personnelle est facilitée par l'entretien en profondeur.`, r`Les experts relèvent de l'entretien, et réunir des personnes occupées est un inconvénient du focus group.`] },
    { id: 'fg11', notion: 'focus', enonce: r`Une équipe veut enregistrer son focus group en audio seulement, « puisque la transcription suffit ». Pourquoi le cours demande-t-il aussi la vidéo ?`, choix: [r`Pour analyser attentivement les interactions entre participants : qui réagit à qui`, r`Pour garder une preuve que chaque participant a donné son consentement`, r`Pour vérifier après coup que les participants de la session étaient homogènes`], bonne: 0,
      pourquoi: [r`L'objet de l'analyse est l'interaction : la vidéo permet de la revoir en détail.`, r`Le consentement se demande en début de séance ; ce n'est pas la raison donnée par le cours pour la vidéo.`, r`L'homogénéité se décide au recrutement, avant la session.`] },
    { id: 'fg12', notion: 'focus', enonce: r`« Le focus group est une manière plus pratique de mener des entretiens en profondeur. » Cette phrase est :`, choix: [r`fausse : on y analyse le groupe et les interactions entre ses membres`, r`vraie : on interroge plusieurs personnes en une seule fois`, r`vraie, à condition d'avoir 6 à 8 participants`], bonne: 0,
      pourquoi: [r`Le cours l'écrit avec trois points d'exclamation : le focus group n'est pas cela.`, r`C'est exactement la confusion que le cours dénonce.`, r`Le nombre de participants ne change rien : l'objet de l'analyse reste l'interaction.`] },
    { id: 'fg13', notion: 'focus', enonce: r`Une marque a mené un focus group avec de jeunes urbains. Les enseignements laissent penser, de façon inattendue, que les jeunes ruraux verraient le sujet tout autrement. Que prévoit le cours ?`, choix: [r`Organiser une autre session, avec des participants ruraux homogènes entre eux`, r`Ajouter des ruraux à la prochaine session d'urbains, pour mélanger les profils`, r`S'arrêter : une session suffit dès qu'elle réunit 6 à 8 participants`], bonne: 0,
      pourquoi: [r`Le nombre de sessions dépend de la problématique et des enseignements recueillis ; homogènes dans une session, hétérogènes d'une session à l'autre.`, r`Mélanger les profils dans une même session va contre la règle d'homogénéité.`, r`Le cours précise que plus d'une session peut être nécessaire.`] },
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
    { id: 'tp1', notion: 'projectives', enonce: r`Qu'est-ce qui fait d'un stimulus une technique projective, d'après le cours ?`, choix: [r`Son ambiguïté, qui pousse le répondant à projeter sa personnalité et ses opinions`, r`Sa précision, qui évite au répondant toute interprétation personnelle`, r`Son caractère indirect, qui permet de chiffrer les réponses sans biais`], bonne: 0,
      pourquoi: [r`Stimulus verbal, graphique ou figuratif, caractérisé par un certain degré d'ambiguïté, qui suscite des projections personnelles.`, r`C'est l'inverse : c'est l'ambiguïté qui laisse place à la projection.`, r`L'approche est bien indirecte, mais il s'agit de faire émerger des significations, pas de chiffrer.`] },
    { id: 'tp2', notion: 'projectives', enonce: r`Les techniques projectives relèvent d'une approche :`, choix: ['indirecte (déguisée)', 'directe (non déguisée)', 'causale'], bonne: 0,
      pourquoi: [r`Les objectifs sont dissimulés aux répondants : c'est la seule famille indirecte du schéma.`, r`Les approches directes sont les focus groups, les entretiens et l'ethnographie.`, r`« Causale » est un type de recherche (plan expérimental), pas une approche qualitative.`] },
    { id: 'tp3', notion: 'projectives', enonce: r`Un chercheur dit « vacances » et note la première réponse de chaque participant : « plage », « stress », « famille »… Quelle technique, et à quoi sert-elle ?`, choix: [r`Les associations de mots, pour surmonter les difficultés de verbalisation`, r`La technique expressive, pour comparer les vacances à un animal ou à une ville`, r`Le laddering, pour remonter des vacances vers les valeurs de l'individu`], bonne: 0,
      pourquoi: [r`Un mot-stimulus, la première association qui vient à l'esprit : c'est l'association de mots.`, r`La technique expressive passe par « Si c'était… ». Ici, on ne demande aucune comparaison.`, r`Le laddering est une série de questions en échelle, pas une réponse spontanée à un mot.`] },
    { id: 'tp4', notion: 'projectives', enonce: r`« Imaginez Léa, qui vient de résilier son abonnement à la salle de sport. Décrivez sa journée, ses amis, ses loisirs. » Pourquoi passer par Léa plutôt que demander « Pourquoi avez-vous résilié ? » ?`, choix: [r`En décrivant Léa, le participant livre son avis sans parler à la première personne`, r`Léa est une vraie cliente : son portrait donne un témoignage plus fiable`, r`Cela transforme l'entretien en association de mots, plus rapide à coder`], bonne: 0,
      pourquoi: [r`Technique de la troisième personne : le personnage fictif permet de surmonter les mécanismes de défense.`, r`Léa est un personnage fictif : c'est tout l'intérêt de la technique.`, r`L'association de mots part d'un mot isolé ; ici, on décrit un personnage.`] },
    { id: 'tp5', notion: 'projectives', enonce: r`« Si cette marque était une ville, ce serait… » Quelle technique ?`, choix: ['La technique expressive', 'La technique de la troisième personne', 'Le laddering'], bonne: 0,
      pourquoi: [r`C'est une des amorces du cours : « Si c'était une ville, ce serait… ».`, r`La troisième personne fait décrire un personnage fictif, pas une comparaison.`, r`Le laddering est une technique de questionnement en entretien, pas une technique projective.`] },
    { id: 'tp6', notion: 'projectives', enonce: r`Des clients répètent que leur eau minérale leur donne « une sensation de pureté », mais n'arrivent pas à l'expliquer, même quand on leur demande des exemples. Quelle technique essayer ?`, choix: [r`Les associations de mots, pour surmonter les difficultés de verbalisation`, r`Une relance supplémentaire, pour qu'ils précisent leur réponse`, r`Un questionnaire fermé, qui leur propose plusieurs définitions`], bonne: 0,
      pourquoi: [r`C'est le cas des savons du cours (« propre et frais ») : la technique contourne la difficulté à mettre des mots.`, r`La relance a déjà échoué : quand le participant ne sait pas verbaliser, insister ne suffit pas.`, r`Proposer des définitions orienterait les réponses et on perdrait ce qui est inconscient.`] },
    { id: 'tp7', notion: 'projectives', enonce: r`Dans l'exemple des détergents, la participante 1 répond « Pas mon truc » à « Frotter » et « sale » à « Serviette de bain ». Comment le cours l'interprète-t-il ?`, choix: [r`Elle renonce face à la saleté, perçue comme inévitable`, r`Elle lutte activement contre la saleté`, r`Elle est dynamique, pragmatique et peu émotive`], bonne: 0,
      pourquoi: [r`Pour elle, la saleté est inévitable : elle ne peut pas y faire grand-chose.`, r`C'est le portrait de la participante 2 (« laver », « Eau et savon »).`, r`C'est aussi le portrait de la participante 2.`] },
    { id: 'tp8', notion: 'projectives', enonce: r`Dans l'exemple des détergents, deux participantes associent des mots très différents à la saleté. Quelle conclusion marketing le cours en tire-t-il ?`, choix: [r`Segmenter le marché selon les attitudes et positionner plusieurs marques en conséquence`, r`Mesurer d'abord la part de chaque attitude par questionnaire, sans rien décider`, r`Lancer une seule marque, au message assez large pour convenir aux deux profils`], bonne: 0,
      pourquoi: [r`C'est la décision du cours : segmenter selon les attitudes, comme P&G qui positionne ses marques pour plusieurs groupes.`, r`Une mesure pourrait suivre, mais ce n'est pas la conclusion que le cours tire de l'exemple.`, r`C'est l'inverse de la segmentation proposée par le cours.`] },
    { id: 'tp9', notion: 'projectives', enonce: r`Pourquoi demander « Si le manager typique était un animal, lequel serait-ce ? » plutôt que « Que pensez-vous des managers ? » ?`, choix: [r`Pour surmonter les inhibitions et réduire la distance psychologique avec l'objet étudié`, r`Pour obtenir des réponses courtes, plus faciles à chiffrer et à comparer`, r`Pour tester une hypothèse précise sur l'image que les étudiants ont des managers`], bonne: 0,
      pourquoi: [r`Les images d'animaux font émerger perceptions et opinions, surmontent les inhibitions et réduisent la distance psychologique.`, r`Le but n'est pas de chiffrer : on fait ensuite expliquer le choix de l'animal.`, r`Tester une hypothèse relève du quantitatif ; ici on explore.`] },
    { id: 'tp10', notion: 'projectives', enonce: r`Dans une étude exploratoire, à quel moment pose-t-on souvent les questions indirectes ?`, choix: [r`Après des questions directes`, r`Avant toute question directe`, r`À la place de toutes les questions directes`], bonne: 0,
      pourquoi: [r`L'approche exploratoire recourt souvent à des questions indirectes après des questions directes.`, r`L'ordre du cours est inverse : direct, puis indirect.`, r`Les questions indirectes complètent les questions directes, elles ne les remplacent pas.`] },
    { id: 'tp11', notion: 'projectives', enonce: r`Un participant affirme n'acheter que des vêtements éthiques, puis décrit très positivement un ami qui achète de la fast fashion. Quel rôle des questions indirectes ce cas illustre-t-il ?`, choix: [r`Mettre en évidence les ambivalences`, r`Surmonter les difficultés de verbalisation`, r`Remplacer les questions directes, devenues inutiles`], bonne: 0,
      pourquoi: [r`Deux attitudes contraires coexistent chez la même personne : c'est une ambivalence.`, r`Le participant s'exprime sans difficulté ; ce qui apparaît, c'est une contradiction.`, r`Le cours dit que les questions indirectes viennent après des questions directes, pas à leur place.`] },
    { id: 'tp12', notion: 'projectives', enonce: r`Une équipe voudrait utiliser une technique projective, mais elle a choisi le focus group plutôt que l'entretien. Que dit le cours ?`, choix: [r`Toute technique projective peut être utilisée en focus group, comme dans l'exemple du manager`, r`Seules les associations de mots s'utilisent en groupe, parce qu'elles sont rapides`, r`C'est impossible : une projection personnelle exige un entretien individuel`], bonne: 0,
      pourquoi: [r`Le cours le dit explicitement, et l'illustre avec l'exemple des animaux et des post-it.`, r`L'exemple du cours en focus group utilise justement la technique expressive (l'animal).`, r`Le cours dit l'inverse.`] },
    { id: 'tp13', notion: 'projectives', enonce: r`Dans l'exemple du focus group sur le métier de manager, quel enchaînement est conforme au cours ?`, choix: [r`Choisir un animal, afficher, expliquer son choix, regrouper les motivations, faire réagir`, r`Expliquer son choix, choisir un animal, regrouper, afficher, faire réagir`, r`Choisir un animal, faire réagir, regrouper les motivations, afficher, expliquer`], bonne: 0,
      pourquoi: [r`Post-it de l'animal, affichage, post-it des motivations, regroupement par le modérateur, puis réactions et comparaison avec d'autres professions.`, r`On ne peut pas expliquer un choix avant de l'avoir fait.`, r`Les réactions viennent à la fin, une fois les motivations écrites et regroupées.`] },
    { id: 'tp-o1', notion: 'projectives', ouverte: true, enonce: r`Définissez les techniques projectives et expliquez à quoi elles servent.`,
      modele: r`Une technique projective utilise un stimulus verbal, graphique ou figuratif, caractérisé par un certain degré d'ambiguïté, pour susciter des projections personnelles chez le répondant : projections de sa personnalité, de ses opinions, de ses jugements. Elle sert à faciliter la verbalisation et à faire émerger des significations et des croyances inconscientes. C'est une approche indirecte (déguisée), qui permet aussi de surmonter les mécanismes de défense psychologiques.`,
      attendu: [r`Un <b>stimulus</b> verbal, graphique ou figuratif.`, r`Un certain degré d'<b>ambiguïté</b>.`, r`Des <b>projections personnelles</b> du répondant (personnalité, opinions, jugements).`, r`But : <b>faciliter la verbalisation</b>, faire émerger significations et croyances <b>inconscientes</b>.`, r`Approche <b>indirecte (déguisée)</b>.`] },
    { id: 'tp-o2', notion: 'projectives', ouverte: true, enonce: r`Présentez les trois techniques projectives vues en cours, avec un exemple pour chacune.`,
      modele: r`Les associations de mots : on propose un mot et le participant répond par la première association qui lui vient à l'esprit, comme « Frotter » dans l'étude sur les détergents. La technique expressive « Si c'était… » : on présente un stimulus verbal ou figuratif et le participant dit ce qu'il en pense, par exemple « Si le manager typique était un animal, lequel serait-ce ? ». La technique de la troisième personne : le participant décrit un personnage fictif qui prend une décision, joue un rôle ou possède quelque chose, par exemple Sarah qui envisage d'acheter une voiture électrique.`,
      attendu: [r`<b>Associations de mots</b> : un mot, la première association.`, r`<b>Expressive « Si c'était… »</b> : un animal, une émission, une ville.`, r`<b>Troisième personne</b> : un personnage fictif (décision, rôle, possession).`, r`Un exemple correct pour chacune (détergents ou savons, manager animal, Sarah).`] },
    { id: 'tp-o3', notion: 'projectives', ouverte: true, enonce: r`Étude sur les détergents. Au stimulus « Frotter », la participante 1 répond « Pas mon truc » et la participante 2 « propre ». À « Serviette de bain », la 1 répond « sale » et la 2 « laver ». À « Bulle », la 1 répond « Baignoire » et la 2 « Eau et savon ». Interprétez ces résultats et dites ce qu'une entreprise peut en tirer.`,
      modele: r`Les associations de la participante 1 suggèrent qu'elle renonce face à la saleté : elle la perçoit comme inévitable et pense ne pas pouvoir y faire grand-chose. La participante 2 est dynamique, pragmatique et peu émotive : elle lutte activement contre la saleté, avec l'eau et le savon comme armes. Le marché des détergents devrait donc être segmenté en fonction des attitudes des consommateurs. Une entreprise qui possède plusieurs marques, comme P&G, peut positionner chacune selon une attitude pour satisfaire plusieurs groupes de consommateurs.`,
      attendu: [r`Participante 1 : <b>renonce</b> face à la saleté, vue comme <b>inévitable</b>.`, r`Participante 2 : <b>dynamique, pragmatique, peu émotive</b>, lutte activement.`, r`Conclusion : <b>segmenter</b> le marché selon les <b>attitudes</b> des consommateurs.`, r`Application : <b>positionnement</b> de plusieurs marques (exemple P&G).`] },
    // Questions dans le style des quiz de la prof (ajout du 9 décembre)
    // QCM de la prof, quiz 1 (5 octobre), mot pour mot. Les questions 102, 111, 115 et 120 remplacent fg2, fg6, fg3 et ap1 plus haut.
    { id: 'prof101', num: 101, source: 'prof', fixe: true, notion: 'protocole', enonce: r`Quel est l'objectif d'une question brise-glace ?`,
      choix: [r`Tester des hypothèses`, r`Mettre les répondants à l'aise et encourager la discussion`, r`Collecter uniquement des informations démographiques`, r`Identifier des thèmes`], bonne: 1,
      pourquoi: [r`Faux : tester des hypothèses relève des recherches quantitatives (descriptive, causale), pas d'un guide d'entretien qualitatif.`,
        r`Juste : le guide commence par des questions brise-glace, « faciles à répondre pour le répondant », pour instaurer une relation positive et faciliter la libre expression.`,
        r`Faux : une question brise-glace peut porter sur ce que fait le participant, mais elle ne sert pas à collecter des données démographiques.`,
        r`Faux : identifier des thèmes, c'est l'analyse thématique, menée sur les transcriptions.`] },
    { id: 'prof103', num: 103, source: 'prof', fixe: true, notion: 'projectives', enonce: r`Que vise la technique projective « Si c'était… » ?`,
      choix: [r`Mesurer la satisfaction de manière quantitative`, r`Estimer les intentions d'achat`, r`Tester des relations causales`, r`Faire émerger des perceptions et des opinions à travers des associations symboliques`], bonne: 3,
      pourquoi: [r`Faux : mesurer de manière quantitative, c'est le rôle d'une enquête.`,
        r`Faux : estimer des intentions d'achat relève aussi de la mesure, pas d'une technique projective.`,
        r`Faux : tester des relations causales, c'est la recherche causale, avec un plan expérimental.`,
        r`Juste : la technique expressive (« Si c'était un animal, une émission, une ville… ») fait émerger des perceptions et des opinions, comme les images d'animaux dans l'exemple du manager.`] },
    { id: 'prof105', num: 105, source: 'prof', fixe: true, notion: 'analyse', enonce: r`Qu'est-ce que l'analyse thématique ?`,
      choix: [r`Calculer des statistiques descriptives`, r`Identifier des thèmes récurrents dans les données qualitatives`, r`Mesurer des effets causaux`, r`Estimer des paramètres de population`], bonne: 1,
      pourquoi: [r`Faux : les statistiques s'appliquent aux données d'enquête ; les entretiens donnent lieu à une analyse thématique.`,
        r`Juste : « identification de thèmes récurrents entre et au sein des entretiens (ou des focus groups / sources de données qualitatives) ».`,
        r`Faux : mesurer des effets causaux est l'objet de la recherche causale.`,
        r`Faux : en qualitatif, on privilégie les cas riches en informations plutôt que la représentativité ; on n'estime rien sur la population.`] },
    { id: 'prof108', num: 108, source: 'prof', fixe: true, notion: 'projectives', enonce: r`Pourquoi les questions indirectes sont-elles utilisées dans la recherche qualitative ?`,
      choix: [r`Réduire la durée de l'entretien`, r`Obtenir des informations démographiques`, r`Révéler des perceptions et des émotions inconscientes`, r`Augmenter la taille de l'échantillon`], bonne: 2,
      pourquoi: [r`Faux : le cours ne leur donne pas ce rôle ; elles viennent souvent en plus, après des questions directes.`,
        r`Faux : une information démographique se demande directement.`,
        r`Juste : elles « révèlent et clarifient les perceptions inconscientes » et « renseignent sur les émotions et les sentiments ».`,
        r`Faux : la taille de l'échantillon dépend de la saturation des données, pas du type de questions.`] },
    { id: 'prof109', num: 109, source: 'prof', fixe: true, notion: 'focus', enonce: r`Qu'est-ce qu'un focus group ?`,
      choix: [r`Un entretien de groupe qualitatif guidé par un modérateur`, r`Une enquête administrée en ligne`, r`Une expérience menée en laboratoire`, r`Un entretien individuel avec un seul participant`], bonne: 0,
      pourquoi: [r`Juste : « un entretien de groupe mené en présence d'un modérateur chargé de guider la session » ; c'est une technique qualitative.`,
        r`Faux : l'enquête repose sur un questionnaire structuré et produit des données quantitatives.`,
        r`Faux : une expérience en conditions contrôlées relève de la recherche causale.`,
        r`Faux : c'est l'entretien en profondeur ou semi-structuré.`] },
    { id: 'prof110', num: 110, source: 'prof', fixe: true, notion: 'projectives', enonce: r`Les techniques projectives sont particulièrement utiles car elles aident les chercheurs à :`,
      choix: [r`Mesurer précisément la fréquence d'achat`, r`Estimer les caractéristiques de la population`, r`Vérifier des hypothèses statistiquement`, r`Accéder aux croyances, émotions et significations que les participants peuvent avoir du mal à exprimer directement`], bonne: 3,
      pourquoi: [r`Faux : mesurer la fréquence d'un phénomène est le rôle de la recherche descriptive.`,
        r`Faux : estimer des caractéristiques de la population suppose un échantillon bien sélectionné et une enquête.`,
        r`Faux : vérifier des hypothèses relève des recherches quantitatives.`,
        r`Juste : elles servent à « faciliter la verbalisation et l'émergence de significations et de croyances inconscientes ».`] },
    { id: 'prof113', num: 113, source: 'prof', fixe: true, notion: 'focus', enonce: r`Pourquoi les focus groups sont-ils précieux dans les études de marché ?`,
      choix: [r`Ils éliminent le biais des participants`, r`Ils fournissent des résultats statistiquement représentatifs`, r`Ils sont toujours moins chers que les enquêtes`, r`Ils permettent aux participants de construire leurs réponses à partir de celles des autres`], bonne: 3,
      pourquoi: [r`Faux : le cours signale au contraire l'inhibition des participants devant des inconnus et le rôle crucial du modérateur.`,
        r`Faux : c'est une technique qualitative avec 6 à 8 participants ; elle ne vise pas la représentativité.`,
        r`Faux : le cours dit « relativement peu coûteux en temps et en argent », pas « toujours moins cher que les enquêtes ».`,
        r`Juste : « il permet aux participants de rebondir sur les réponses des autres » ; c'est cette interaction qu'on analyse.`] },
    { id: 'prof114', num: 114, source: 'prof', fixe: true, notion: 'projectives', enonce: r`Dans une tâche d'association de mots, les participants doivent :`,
      choix: [r`Classer les produits du meilleur au pire`, r`Répondre à une série de questions fermées`, r`Répondre avec la première association qui leur vient à l'esprit`, r`Décrire en détail leur comportement d'achat`], bonne: 2,
      pourquoi: [r`Faux : classer n'est pas associer ; aucune technique projective du cours ne fait classer des produits.`,
        r`Faux : les questions fermées appartiennent au questionnaire d'enquête ; ici, la réponse est libre et spontanée.`,
        r`Juste : « un stimulus (= un mot) est proposé au participant, qui est invité à répondre par la première association qui lui vient à l'esprit ».`,
        r`Faux : décrire en détail, c'est une question directe ; l'association de mots sert justement quand on a du mal à verbaliser.`] },
    { id: 'prof116', num: 116, source: 'prof', fixe: true, notion: 'focus', enonce: r`Qu'est-ce qui distingue un focus group d'un entretien approfondi ?`,
      choix: [r`Le même participant est interrogé plusieurs fois`, r`Les focus groups utilisent uniquement des questionnaires`, r`L'analyse se concentre sur les interactions de groupe`, r`Les focus groups sont des méthodes quantitatives`], bonne: 2,
      pourquoi: [r`Faux : rien de tel dans le cours ; un focus group réunit 6 à 8 participants dans une même session.`,
        r`Faux : le focus group repose sur un guide d'entretien semi-structuré, pas sur un questionnaire.`,
        r`Juste : « l'unité d'analyse est le groupe » et « l'objet de l'analyse est l'interaction entre les membres du groupe ».`,
        r`Faux : les deux sont des techniques qualitatives.`] },
    { id: 'prof118', num: 118, source: 'prof', fixe: true, notion: 'echantillon', enonce: r`Qu'est-ce que la saturation des données ?`,
      choix: [r`Lorsque l'échantillon atteint 100 participants`, r`Lorsqu'aucun nouvel enseignement n'émerge d'entretiens supplémentaires`, r`Lorsque tous les entretiens sont enregistrés`, r`Lorsque le questionnaire est finalisé`], bonne: 1,
      pourquoi: [r`Faux : aucun chiffre ne définit la saturation ; en qualitatif, l'échantillon est petit (5 à 30 entretiens).`,
        r`Juste : la taille de l'échantillon est « déterminée par la saturation des données (lorsqu'aucune nouvelle information n'émerge) ».`,
        r`Faux : l'enregistrement concerne le déroulement de l'entretien, prévu dans le protocole.`,
        r`Faux : le questionnaire relève de l'enquête ; la saturation concerne les entretiens qualitatifs.`] },
    // Questions courtes à 4 choix
    { id: 'qz1', notion: 'approche', enonce: r`Dans une approche directe (non déguisée), les objectifs du projet :`,
      choix: [r`sont communiqués aux répondants ou sont évidents`, r`sont dissimulés aux répondants jusqu'à la fin de l'étude`, r`sont définis par les répondants pendant l'entretien`, r`sont testés dans des conditions contrôlées`], bonne: 0,
      pourquoi: [r`C'est la définition du cours ; focus groups, entretiens et ethnographie sont des approches directes.`, r`C'est l'approche indirecte (déguisée), celle des techniques projectives.`, r`Les objectifs sont fixés par le chercheur, à partir de la problématique.`, r`Tester en conditions contrôlées, c'est la recherche causale.`] },
    { id: 'qz2', notion: 'approche', enonce: r`Que dit le cours des différentes techniques qualitatives ?`,
      choix: [r`Elles peuvent toutes être combinées`, r`Elles doivent être utilisées séparément`, r`Elles relèvent toutes d'une approche indirecte`, r`Elles remplacent les enquêtes quantitatives`], bonne: 0,
      pourquoi: [r`Le cours : « Toutes ces formes peuvent être combinées », par exemple en ethnographie ou en étude de cas.`, r`C'est l'inverse de ce que dit le cours.`, r`Seules les techniques projectives sont indirectes ; focus groups, entretiens et ethnographie sont directs.`, r`Le qualitatif est la première phase ; il ouvre des pistes que les études quantitatives approfondiront.`] },
    { id: 'qz3', notion: 'entretien', enonce: r`Quelle différence le cours fait-il entre l'entretien en profondeur et l'entretien semi-structuré ?`,
      choix: [r`L'entretien en profondeur est plus flexible et ouvert, le semi-structuré plus structuré`, r`L'entretien semi-structuré est plus flexible et ouvert, l'entretien en profondeur plus structuré`, r`L'entretien en profondeur est individuel, le semi-structuré se mène en groupe`, r`Seul l'entretien semi-structuré utilise un protocole pour guider l'entretien`], bonne: 0,
      pourquoi: [r`C'est ce qu'indique le cours ; les deux utilisent un protocole flexible.`, r`C'est l'inverse.`, r`Les deux sont des entretiens individuels ; l'entretien de groupe est le focus group.`, r`« Les deux méthodes utilisent un protocole flexible pour guider l'entretien. »`] },
    { id: 'qz4', notion: 'entretien', enonce: r`Qu'est-ce qu'un entretien en profondeur ou semi-structuré ?`,
      choix: [r`Un entretien individuel où un intervieweur pose des questions à un participant`, r`Un entretien de groupe guidé par un modérateur chargé de la session`, r`Un questionnaire structuré que le répondant remplit seul en ligne`, r`Une observation des consommateurs dans leur environnement habituel`], bonne: 0,
      pourquoi: [r`C'est la définition du cours : une conversation, un dialogue initié par l'intervieweur, avec un guide semi-structuré.`, r`C'est le focus group.`, r`C'est une enquête auto-administrée (séance 3).`, r`C'est l'observation / ethnographie.`] },
    { id: 'qz5', notion: 'entretien', enonce: r`Dans lequel de ces cas le cours recommande-t-il de mener des entretiens ?`,
      choix: [r`Lorsqu'on doit impliquer des participants experts, comme des managers`, r`Lorsqu'on veut mesurer la fréquence d'un comportement`, r`Lorsqu'on veut tester une relation de cause à effet`, r`Lorsqu'on veut des résultats représentatifs de la population`], bonne: 0,
      pourquoi: [r`C'est un des cas cités, avec les motivations, les associations inconscientes et les sujets sensibles.`, r`C'est la recherche descriptive.`, r`C'est la recherche causale.`, r`En qualitatif, on privilégie les cas riches en informations plutôt que la représentativité.`] },
    { id: 'qz6', notion: 'entretien', enonce: r`Lequel de ces éléments est un avantage des entretiens, d'après le cours ?`,
      choix: [r`Ils sont extrêmement flexibles et s'ajustent au participant`, r`Ils fournissent des résultats statistiquement représentatifs`, r`Ils permettent de rebondir sur les réponses des autres`, r`Ils sont rapides et peu coûteux à administrer`], bonne: 0,
      pourquoi: [r`Avec la collecte de données riches, c'est l'avantage cité par le cours.`, r`Les entretiens portent sur de petits échantillons non probabilistes.`, r`C'est un avantage du focus group, où les participants interagissent.`, r`C'est un avantage des entretiens électroniques d'une enquête (séance 3) ; un entretien dure au moins 30 minutes.`] },
    { id: 'qz7', notion: 'entretien', enonce: r`Comment le cours appelle-t-il le lieu ou l'environnement dans lequel se déroule l'entretien ?`,
      choix: [r`Le cadre`, r`Le protocole`, r`Le stimulus`, r`Le livre de codes`], bonne: 0,
      pourquoi: [r`C'est un des termes clés du cours.`, r`Le protocole est l'écrit qui décrit comment mener l'entretien.`, r`Le stimulus est ce qu'on présente au participant dans une technique projective.`, r`Le livre de codes sert à l'analyse des entretiens.`] },
    { id: 'qz8', notion: 'entretien', enonce: r`Laquelle de ces attitudes l'intervieweur doit-il adopter pendant l'entretien ?`,
      choix: [r`Ne pas suggérer de réponses`, r`Corriger les réponses inexactes`, r`Enchaîner vite les questions`, r`Donner son avis pour relancer`], bonne: 0,
      pourquoi: [r`Avec ne pas juger et ne pas se précipiter, c'est une des consignes du cours.`, r`Corriger reviendrait à juger le participant, ce que le cours interdit.`, r`Le cours dit de ne pas se précipiter et de laisser au répondant le temps de répondre.`, r`Donner son avis suggère une réponse ; on relance avec des questions comme « Pouvez-vous donner un exemple ? ».`] },
    { id: 'qz9', notion: 'protocole', enonce: r`À quoi sert le protocole d'entretien, d'après le cours ?`,
      choix: [r`À mener tous les entretiens de manière cohérente, ce qui augmente la fiabilité`, r`À fixer à l'avance le nombre exact d'entretiens à réaliser`, r`À tirer au sort les participants dans la population étudiée`, r`À attribuer des codes aux passages des entretiens transcrits`], bonne: 0,
      pourquoi: [r`Le cours : il « contient des instructions pour mener chaque entretien, garantissant que tous les entretiens sont menés de manière cohérente ».`, r`Le nombre d'entretiens ne peut pas être fixé a priori : il dépend de la saturation.`, r`En qualitatif, l'échantillonnage est non probabiliste.`, r`C'est le codage, une étape de l'analyse.`] },
    { id: 'qz10', notion: 'protocole', enonce: r`En quoi consiste la technique du laddering ?`,
      choix: [r`Une série de questions qui vont des caractéristiques d'un phénomène vers celles de l'individu`, r`Une demande de répondre avec la première association qui vient à l'esprit`, r`Une demande de décrire un personnage fictif qui prend une décision`, r`Une demande de donner un exemple ou de préciser la réponse précédente`], bonne: 0,
      pourquoi: [r`C'est la définition du cours : elle cartographie le réseau de significations lié à un phénomène.`, r`C'est l'association de mots, une technique projective.`, r`C'est la technique de la troisième personne.`, r`C'est la relance (probing).`] },
    { id: 'qz11', notion: 'protocole', enonce: r`Pourquoi éviter, dans un guide d'entretien, les questions qui appellent une réponse par oui ou non ?`,
      choix: [r`Pour faciliter l'élaboration personnelle du participant`, r`Pour réduire la durée totale de l'entretien`, r`Pour rendre les réponses précodées et comparables`, r`Pour pouvoir faire une analyse statistique`], bonne: 0,
      pourquoi: [r`Le cours : les questions doivent faciliter l'élaboration personnelle, d'où des questions ouvertes.`, r`L'entretien est long par nature (au moins 30 minutes, jusqu'à 1h30).`, r`Des réponses précodées caractérisent les questions fermées d'une enquête.`, r`Les entretiens donnent lieu à une analyse thématique.`] },
    { id: 'qz12', notion: 'protocole', enonce: r`D'après le protocole, que doit faire l'intervieweur au début de l'entretien ?`,
      choix: [r`Expliquer pourquoi le participant a été sélectionné`, r`Présenter les hypothèses que l'étude veut tester`, r`Annoncer les résultats attendus de l'étude`, r`Faire remplir un questionnaire de contrôle`], bonne: 0,
      pourquoi: [r`Fait partie de la liste, avec se présenter, remercier, expliquer les objectifs, la durée, la confidentialité, l'enregistrement et le consentement.`, r`Le qualitatif explore un sujet peu connu ; on ne teste pas d'hypothèses.`, r`Annoncer des résultats suggérerait des réponses.`, r`Le protocole ne prévoit pas de questionnaire.`] },
    { id: 'qz13', notion: 'echantillon', enonce: r`Quel échantillonnage consiste à sélectionner les participants selon des critères spécifiques ?`,
      choix: [r`L'échantillonnage raisonné`, r`L'échantillonnage boule de neige`, r`L'échantillonnage par quotas`, r`L'aléatoire simple`], bonne: 0,
      pourquoi: [r`C'est la définition du cours.`, r`Les participants recrutent d'autres individus pertinents.`, r`Il garantit la diversité selon des caractéristiques clés.`, r`C'est un tirage au sort, probabiliste ; en qualitatif, on utilise généralement du non probabiliste.`] },
    { id: 'qz14', notion: 'echantillon', enonce: r`Peut-on fixer à l'avance le nombre d'entretiens d'une étude qualitative ?`,
      choix: [r`Non, il dépend de la saturation des données`, r`Oui, il faut toujours mener 30 entretiens`, r`Oui, il faut toujours mener 6 à 8 entretiens`, r`Oui, il dépend de la taille de la population`], bonne: 0,
      pourquoi: [r`Le cours : « le nombre d'entretiens ne peut pas être déterminé a priori ».`, r`30 est le haut de la fourchette habituelle (5 à 30), pas une règle.`, r`6 à 8, c'est le nombre de participants d'un focus group.`, r`En qualitatif, on ne cherche pas la représentativité.`] },
    { id: 'qz15', notion: 'echantillon', enonce: r`Lequel de ces points clés le cours cite-t-il pour sélectionner l'échantillon qualitatif ?`,
      choix: [r`Assurer une variété de points de vue`, r`Garantir la représentativité statistique`, r`Tirer les participants au sort`, r`Atteindre au moins 100 participants`], bonne: 0,
      pourquoi: [r`Avec définir des critères clairs et prendre en compte l'accès, la disponibilité et l'éthique.`, r`On privilégie les cas riches en informations plutôt que la représentativité.`, r`L'échantillonnage qualitatif est non probabiliste.`, r`L'échantillon est petit : 5 à 30 entretiens.`] },
    { id: 'qz16', notion: 'analyse', enonce: r`Qu'est-ce qu'un thème, d'après le cours ?`,
      choix: [r`Une caractéristique récurrente du discours, jugée pertinente pour la question de recherche`, r`Une courte expression qui résume le sens d'un extrait de données`, r`Une citation d'un participant qui appuie un résultat dans le rapport`, r`Un écrit qui décrit comment mener l'entretien avec chaque participant`], bonne: 0,
      pourquoi: [r`C'est la définition du cours ; un thème peut apparaître dans plusieurs cas ou au sein d'un seul.`, r`C'est un code.`, r`C'est un verbatim.`, r`C'est le protocole ou guide.`] },
    { id: 'qz17', notion: 'analyse', enonce: r`Pourquoi partager notes, codes et thèmes entre les membres de l'équipe (étape 4) ?`,
      choix: [r`Pour garantir la fiabilité de l'interprétation`, r`Pour accélérer la transcription des entretiens`, r`Pour fixer le nombre d'entretiens à mener`, r`Pour pouvoir se passer du codage`], bonne: 0,
      pourquoi: [r`C'est la raison donnée par le cours.`, r`La transcription est l'étape 1, faite avant.`, r`Le nombre d'entretiens dépend de la saturation.`, r`Le codage reste l'étape 6, l'analyse de l'ensemble des données.`] },
    { id: 'qz18', notion: 'analyse', enonce: r`Combien d'étapes compte l'analyse des données qualitatives présentée en cours ?`,
      choix: [r`6`, r`3`, r`4`, r`5`], bonne: 0,
      pourquoi: [r`Transcription, lecture, codes et thèmes, partage, affinement du livre de codes, codage de l'ensemble.`, r`Trois, c'est le nombre d'étapes de la construction d'un questionnaire (séance 4).`, r`Quatre, ce sont les sous-étapes de l'étape 3 (3.1 à 3.4).`, r`Cinq, ce sont les étapes du processus d'étude de marché (séance 1).`] },
    { id: 'qz19', notion: 'codes', enonce: r`Qu'est-ce qu'un code, d'après le cours ?`,
      choix: [r`Une courte expression qui résume le sens d'un extrait de données`, r`Une caractéristique récurrente du discours des participants`, r`Une citation tirée d'un entretien et placée dans le rapport`, r`Un document qui présente les objectifs de la recherche`], bonne: 0,
      pourquoi: [r`C'est la définition ; à ce stade, les codes sont descriptifs et proches des données.`, r`C'est un thème, obtenu en regroupant des codes.`, r`C'est un verbatim.`, r`C'est le Research Brief (séance 1).`] },
    { id: 'qz20', notion: 'codes', enonce: r`Qu'est-ce que le codage, d'après le cours ?`,
      choix: [r`Identifier des thèmes dans les discours et leur attribuer des étiquettes pour les indexer`, r`Retranscrire mot pour mot l'enregistrement audio de chaque entretien réalisé`, r`Compter le nombre de participants qui ont cité chaque idée dans les entretiens`, r`Sélectionner les participants selon des critères spécifiques avant les entretiens`], bonne: 0,
      pourquoi: [r`C'est la définition ; le cours précise que ce n'est pas une science exacte mais un acte interprétatif.`, r`C'est la transcription, étape 1.`, r`Compter relève du quantitatif ; un thème peut d'ailleurs apparaître au sein d'un seul entretien.`, r`C'est l'échantillonnage raisonné.`] },
    { id: 'qz21', notion: 'codes', enonce: r`Laquelle de ces qualités les codes doivent-ils avoir, d'après le cours ?`,
      choix: [r`Objectifs`, r`Représentatifs`, r`Chiffrés`, r`Probabilistes`], bonne: 0,
      pourquoi: [r`La liste : exhaustifs, mutuellement exclusifs, pertinents, homogènes, objectifs.`, r`La représentativité concerne l'échantillon, et le qualitatif ne la recherche pas.`, r`Un code est une courte expression, pas un nombre.`, r`« Probabiliste » qualifie une technique d'échantillonnage.`] },
    { id: 'qz22', notion: 'focus', enonce: r`Lequel de ces éléments est un inconvénient du focus group ?`,
      choix: [r`Il peut être difficile à organiser`, r`Il est coûteux en temps et en argent`, r`Il ne permet d'explorer qu'un sujet`, r`Il ne convient pas en phase préliminaire`], bonne: 0,
      pourquoi: [r`Il faut réunir tout le monde en même temps ; s'y ajoutent le rôle crucial du modérateur et l'inhibition devant des inconnus.`, r`C'est l'inverse : « relativement peu coûteux en temps et en argent ».`, r`C'est l'inverse : il est flexible et permet d'explorer plusieurs sujets.`, r`C'est l'inverse : il est adapté à la phase préliminaire d'un projet de recherche.`] },
    { id: 'qz23', notion: 'focus', enonce: r`Quand utiliser un focus group, d'après le cours ?`,
      choix: [r`Lorsqu'on veut étudier les dynamiques sociales`, r`Lorsqu'on veut aborder un sujet sensible`, r`Lorsqu'on veut interroger des experts`, r`Lorsqu'on veut mesurer une fréquence`], bonne: 0,
      pourquoi: [r`Il reproduit les interactions sociales du marché ; il sert aussi à explorer des croyances et à générer des idées par brainstorming.`, r`Le cours recommande alors l'entretien en profondeur ; en groupe, l'inhibition joue.`, r`Les participants experts relèvent aussi de l'entretien individuel.`, r`Mesurer une fréquence relève de la recherche descriptive.`] },
    { id: 'qz24', notion: 'focus', enonce: r`D'une session de focus group à l'autre, les participants :`,
      choix: [r`peuvent être hétérogènes`, r`doivent être les mêmes`, r`doivent être tirés au sort`, r`doivent rester homogènes`], bonne: 0,
      pourquoi: [r`Le cours : homogènes au sein d'une session, mais « hétérogènes d'une session à l'autre ».`, r`Le cours n'impose rien de tel : il dit seulement qu'ils peuvent être hétérogènes d'une session à l'autre.`, r`Le cours ne parle pas de tirage au sort pour les focus groups.`, r`L'homogénéité est exigée au sein d'une même session seulement.`] },
    { id: 'qz25', notion: 'focus', enonce: r`De quoi dépend le nombre de focus groups à organiser ?`,
      choix: [r`De la problématique de recherche et des enseignements recueillis`, r`Du nombre de participants que le modérateur peut gérer`, r`De la taille de la population que l'on veut représenter`, r`Du nombre de questions prévues dans le guide`], bonne: 0,
      pourquoi: [r`Ce sont les deux facteurs cités par le cours.`, r`Cela fixe la taille d'une session (6 à 8), pas le nombre de sessions.`, r`Le focus group ne vise pas la représentativité.`, r`Le cours ne lie pas le nombre de sessions à la longueur du guide.`] },
    { id: 'qz26', notion: 'projectives', enonce: r`En quoi consiste la technique de la troisième personne ?`,
      choix: [r`Décrire un personnage fictif qui prend une décision ou possède quelque chose`, r`Répondre à un mot par la première association qui vient à l'esprit`, r`Dire ce que serait un objet s'il était un animal, une émission ou une ville`, r`Répondre à des questions qui vont du produit vers ses propres valeurs`], bonne: 0,
      pourquoi: [r`Exemple du cours : « Sarah envisage d'acheter une voiture électrique. Que pensez-vous d'elle ? »`, r`C'est l'association de mots.`, r`C'est la technique expressive « Si c'était… ».`, r`C'est le laddering, une technique d'entretien, pas une technique projective.`] },
    { id: 'qz27', notion: 'projectives', enonce: r`Lequel de ces rôles le cours attribue-t-il aux questions indirectes ?`,
      choix: [r`Surmonter les mécanismes de défense psychologiques`, r`Mesurer la fréquence d'un comportement`, r`Tester des hypothèses en conditions contrôlées`, r`Obtenir des réponses précodées et comparables`], bonne: 0,
      pourquoi: [r`Il figure dans la liste, avec la verbalisation, les perceptions inconscientes, les ambivalences et les émotions.`, r`C'est le rôle de la recherche descriptive.`, r`C'est la recherche causale.`, r`Ce sont les questions fermées d'une enquête.`] },
  ],
};
