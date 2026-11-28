// Séance 4 : développement du questionnaire.
// Sources : L4_FR_Questionnaire_development (38 diapositives) et L4_FR-Group_Work (livrable 3).
// Les termes, définitions et listes sont ceux des diapositives. Ce qui est ajouté est signalé « hors diapositives ».
const r = String.raw;

export default {
  id: "questionnaire",
  nom: "Construire un questionnaire",
  quoi: "Les étapes, la structure, les erreurs à éviter, le test pilote et la mise en ligne sur Qualtrics.",
  figure: "marches",
  notions: [
    /* ------------------------------------------------------------------ */
    {
      id: 'processus', nom: 'Processus et structure',
      etapes: [
        { titre: 'Un questionnaire ne commence pas par les questions',
          texte: r`<p class="idee">Avant d'écrire la moindre question, il faut savoir ce qu'on cherche. Le cours découpe la construction d'un questionnaire en trois étapes.</p>
            <p>Clique sur chaque étape pour voir ce qu'elle contient. L'ordre compte : il tombe facilement en QCM.</p>`,
          visuel: { type: 'schema', forme: 'etapes', titre: "Le processus de construction d'un questionnaire", items: [
            { nom: "Étape 1 : définition de l'objectif et conceptualisation", detail: "Définir les thèmes à explorer. Lister les variables. Réfléchir à l'analyse statistique à mener." },
            { nom: 'Étape 2 : rédaction du questionnaire', detail: "Définir l'ordre des thèmes et la structure des questions. Préparer les questions filtres. Formuler les questions." },
            { nom: 'Étape 3 : tester le questionnaire', detail: "S'assurer que le questionnaire fonctionne correctement. Test pilote." },
          ] } },
        { titre: "Étape 1 : penser avant d'écrire",
          texte: r`<p>L'étape 1 s'appelle <b>définition de l'objectif et conceptualisation</b>. Elle contient trois tâches :</p>
            <ul><li><b>Définir les thèmes à explorer</b> ;</li><li><b>Lister les variables</b> ;</li><li><b>Réfléchir à l'analyse statistique à mener</b>.</li></ul>
            <p>La troisième surprend : on pense à l'analyse <b>avant</b> d'avoir la moindre réponse. Explication possible (hors diapositives) : la façon dont tu poses une question décide de ce que tu pourras calculer ensuite.</p>
            <div class="piege"><b>Piège.</b> « Formuler les questions » n'est pas dans l'étape 1. C'est la dernière tâche de l'étape 2. Et « réfléchir à l'analyse statistique » n'arrive pas après la collecte : c'est dès l'étape 1.</div>` },
        { titre: "Étape 2 : l'ordre, les filtres, puis les mots",
          texte: r`<p>L'étape 2, la <b>rédaction du questionnaire</b>, se fait elle aussi dans un ordre précis :</p>
            <ol><li>définir l'ordre des thèmes et la structure des questions ;</li><li>préparer les questions filtres ;</li><li>formuler les questions.</li></ol>
            <p>Le cours montre ensuite un organigramme : le parcours d'une enquête sur <b>l'utilisation des plateformes de réservation en ligne</b>. La première question (« oui » ou « non ») envoie chaque répondant vers les questions qui le concernent.</p>
            <p class="note">L'organigramme du cours n'a ni titre ni légende. Les cases ci-contre reprennent ses intitulés. Tous les parcours se terminent par la case « Classer et clôturer ».</p>`,
          visuel: { type: 'schema', forme: 'colonnes', titre: 'Utilisation des plateformes de réservation en ligne', items: [
            { nom: 'Réponse « Oui »', points: ["Type d'hôtel réservé", "Fréquence d'utilisation des plateformes de réservation en ligne", 'Utilisation ou non pour réserver un appartement', 'Si oui : pourquoi préférer un appartement pour certaines réservations'] },
            { nom: 'Réponse « Non »', points: ['Pourquoi ne pas les avoir utilisées ?', 'Autres modes de réservation utilisés', "Embranchement « Toutes » / « Aucune » : « Toutes » mène à la question sur l'appartement, « Aucune » à « Classer et clôturer » directement"] },
            { nom: 'Fin commune', points: ['Évaluation comparative des modes de réservation en ligne : commodité, facilité, etc.', 'Classer et clôturer'] },
          ] } },
        { titre: 'La structure : quatre blocs',
          texte: r`<p class="idee">Une fois rédigé, tout questionnaire a la même charpente.</p>
            <div class="regle"><b>Questions filtres :</b> elles excluent les participants qui ne répondent pas aux critères d'éligibilité de l'enquête.</div>
            <p class="note">Remarque hors diapositives : le cours ne dit pas si la première question de l'organigramme précédent est une question filtre. Elle oriente chaque répondant vers les questions qui le concernent, sans l'exclure d'emblée.</p>
            <div class="piege"><b>Piège.</b> Ne confonds pas le <b>processus</b> (trois étapes pour fabriquer le questionnaire) et la <b>structure</b> (quatre blocs que voit le répondant).</div>`,
          visuel: { type: 'schema', forme: 'etapes', titre: 'Structure du questionnaire', items: [
            { nom: 'Introduction', detail: "Salutation, remerciements, durée, consentement éclairé, informations sur l'utilisation des données." },
            { nom: 'Questions filtres', detail: "Elles excluent les participants qui ne répondent pas aux critères d'éligibilité de l'enquête." },
            { nom: 'Questions', detail: 'Organisées en sections selon le thème, avec des phrases de transition reliant les sections entre elles.' },
            { nom: 'Conclusion', detail: "Remerciements aux participants et explication de l'objectif de l'étude." },
          ] } },
        { titre: "L'introduction : cinq éléments à toujours inclure",
          texte: r`<div class="regle">Toujours inclure dans l'introduction : <b>salutation</b>, <b>remercier les participants</b>, <b>durée du questionnaire</b>, <b>consentement éclairé</b>, <b>informations sur l'utilisation des données (confidentialité)</b>.</div>
            <p>Le cours montre une introduction réelle, en anglais. On y retrouve chaque élément :</p>
            <ul><li><b>Salutation :</b> elle commence par « Dear participant ».</li>
            <li><b>Confidentialité :</b> les informations sont anonymes et serviront uniquement au projet de recherche.</li>
            <li><b>Durée :</b> environ 5 minutes.</li>
            <li><b>Remerciements :</b> une phrase remercie le participant.</li>
            <li><b>Consentement éclairé :</b> en cliquant sur « continue », le participant accepte de prendre part à l'étude.</li></ul>
            <p class="note">Moyen de s'en souvenir : « Bonjour, merci, 5 minutes, c'est anonyme, d'accord ? »</p>` },
        { titre: 'Le corps du questionnaire et la conclusion',
          texte: r`<p><b>Les questions</b> sont :</p>
            <ul><li>organisées en <b>sections selon le thème</b> ;</li><li>reliées par des <b>phrases de transition</b> entre les sections.</li></ul>
            <p>Une phrase de transition prévient le répondant qu'on change de sujet. Par exemple : « Passons maintenant à vos habitudes d'achat. » (exemple inventé pour illustrer).</p>
            <p><b>La conclusion</b> contient deux choses : les <b>remerciements aux participants</b> et l'<b>explication de l'objectif de l'étude</b>.</p>
            <div class="piege"><b>Piège.</b> On remercie deux fois : dans l'introduction et dans la conclusion. En revanche, le consentement éclairé et la durée ne figurent que dans l'introduction.</div>`,
          visuel: { type: 'schema', forme: 'colonnes', items: [
            { nom: 'Introduction', points: ['Salutation', 'Remercier les participants', 'Durée du questionnaire', 'Consentement éclairé', "Utilisation des données, confidentialité"] },
            { nom: 'Conclusion', points: ['Remerciements aux participants', "Explication de l'objectif de l'étude"] },
          ] } },
        { titre: 'À toi',
          question: { enonce: r`Tu prépares une enquête. D'après le processus du cours, que fais-tu en premier ?`, choix: [r`Formuler les questions`, r`Définir les thèmes à explorer et lister les variables`, r`Lancer un test pilote`], bonne: 1,
            pourquoi: [r`Formuler les questions est la dernière tâche de l'étape 2 (rédaction). On ne commence pas par là.`,
              r`C'est l'étape 1 : définition de l'objectif et conceptualisation. On y ajoute la réflexion sur l'analyse statistique à mener.`,
              r`Le test pilote appartient à l'étape 3 : on ne peut tester que ce qui est déjà rédigé.`] } },
      ],
      formules: [
        { titre: 'Processus de construction (3 étapes)', quand: "1. Définition de l'objectif et conceptualisation. 2. Rédaction du questionnaire. 3. Tester le questionnaire.", mots: 'processus étapes construction questionnaire' },
        { titre: "Étape 1 : définition de l'objectif et conceptualisation", quand: "Définir les thèmes à explorer, lister les variables, réfléchir à l'analyse statistique à mener.", mots: 'conceptualisation thèmes variables analyse statistique' },
        { titre: 'Étape 2 : rédaction du questionnaire', quand: "Définir l'ordre des thèmes et la structure des questions, préparer les questions filtres, formuler les questions.", mots: 'rédaction ordre filtres formuler' },
        { titre: 'Structure du questionnaire', quand: 'Introduction, questions filtres, questions (sections par thème et phrases de transition), conclusion.', mots: 'structure introduction filtres conclusion sections transition' },
        { titre: 'Questions filtres', quand: "Elles excluent les participants qui ne répondent pas aux critères d'éligibilité de l'enquête.", mots: 'filtre éligibilité exclure' },
        { titre: "Introduction : 5 éléments", quand: "Salutation, remercier les participants, durée du questionnaire, consentement éclairé, informations sur l'utilisation des données (confidentialité).", mots: 'introduction consentement éclairé durée confidentialité salutation' },
      ],
      cartes: [
        { recto: r`Quelles sont les trois étapes du processus de construction d'un questionnaire ?`, verso: r`1. Définition de l'objectif et conceptualisation. 2. Rédaction du questionnaire. 3. Tester le questionnaire.` },
        { recto: r`Que fait-on à l'étape 1 ?`, verso: r`Définir les thèmes à explorer, lister les variables, réfléchir à l'analyse statistique à mener.` },
        { recto: r`À quoi servent les questions filtres ?`, verso: r`À exclure les participants qui ne répondent pas aux critères d'éligibilité de l'enquête.` },
        { recto: r`Quels sont les quatre blocs de la structure d'un questionnaire ?`, verso: r`Introduction, questions filtres, questions, conclusion.` },
        { recto: r`Que faut-il toujours inclure dans l'introduction ?`, verso: r`Salutation, remerciements, durée du questionnaire, consentement éclairé, informations sur l'utilisation des données (confidentialité).` },
        { recto: r`Que contient la conclusion d'un questionnaire ?`, verso: r`Les remerciements aux participants et l'explication de l'objectif de l'étude.` },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'conseils', nom: 'Conseils de conception',
      etapes: [
        { titre: 'Le répondant ne te doit rien',
          texte: r`<p class="idee">Personne n'est obligé de finir ton questionnaire. Un questionnaire bien conçu est court, facile et dans un ordre logique.</p>
            <p>Le cours donne une liste de conseils. On peut les ranger en trois familles (ce rangement sert à mémoriser, les conseils eux-mêmes sont ceux du cours).</p>`,
          visuel: { type: 'schema', forme: 'colonnes', titre: 'Conseils pour un questionnaire bien conçu', items: [
            { nom: "L'ordre", points: ['Questions générales et simples au début', "Stratégie de l'entonnoir", 'Questions sensibles : pas au début'] },
            { nom: "L'effort", points: ['Être concis', "Minimiser l'effort et la fatigue des participants", "Prendre en compte le contexte dans lequel se déroule l'entretien"] },
            { nom: 'La clarté', points: ['Des questions clairement définies', 'Justifier pourquoi certaines informations sont nécessaires', 'Vérifier le style et la lisibilité'] },
          ] } },
        { titre: "La stratégie de l'entonnoir",
          texte: r`<div class="regle"><b>Stratégie de l'entonnoir :</b> placer les questions générales et simples au début.</div>
            <p>L'image : un entonnoir est large en haut et étroit en bas. On démarre large et facile, on resserre ensuite.</p>
            <p>Le cours attache deux règles à cette stratégie :</p>
            <ul><li>la <b>première question</b> doit viser à renforcer la motivation et la confiance du répondant ;</li>
            <li>les <b>questions sensibles</b> ne doivent pas être placées au début.</li></ul>`,
          visuel: { type: 'schema', forme: 'etapes', titre: 'Du début vers la suite', items: [
            { nom: 'La première question', detail: "Elle doit viser à renforcer la motivation et la confiance du répondant. Elle peut aussi être sans rapport avec le sujet étudié." },
            { nom: 'Questions générales et simples', detail: "Elles ouvrent le questionnaire : c'est la stratégie de l'entonnoir." },
            { nom: 'Questions sensibles', detail: 'Elles ne doivent pas être placées au début. Il faut justifier pourquoi ces informations sont nécessaires.' },
          ] } },
        { titre: 'La première question et les questions sensibles',
          texte: r`<p><b>La première question</b> sert à mettre en route : elle renforce la <b>motivation</b> et la <b>confiance</b> du répondant. Le cours précise qu'elle <b>peut aussi être sans rapport avec le sujet étudié</b>.</p>
            <p><b>Les questions sensibles</b> ne se placent pas au début. Et le cours ajoute un conseil : <b>justifier pourquoi certaines informations sont nécessaires</b>, en particulier pour les questions sensibles.</p>
            <p class="note">Exemple inventé pour illustrer : avant de demander le revenu, écrire « Cette information nous sert uniquement à comparer les réponses entre groupes. »</p>
            <div class="piege"><b>Piège.</b> « La première question doit porter sur le cœur du sujet » : faux d'après le cours. Elle peut être sans rapport, tant qu'elle met le répondant en confiance.</div>` },
        { titre: "Minimiser l'effort et la fatigue",
          texte: r`<p class="idee">Un répondant fatigué répond n'importe quoi ou abandonne.</p>
            <div class="regle">Pour <b>minimiser l'effort et la fatigue des participants</b> : des <b>instructions claires</b>, le <b>format des questions</b>, des <b>questionnaires courts</b>.</div>
            <p>Deux conseils voisins dans le cours :</p>
            <ul><li><b>Être concis.</b></li><li><b>Prendre en compte le contexte dans lequel se déroule l'entretien.</b> Illustration hors diapositives : on ne répond pas de la même façon chez soi, dans la rue ou sur son téléphone.</li></ul>` },
        { titre: 'Des questions clairement définies',
          texte: r`<div class="regle">Des questions clairement définies précisent : <b>qui, quoi, quand, pourquoi et comment</b>.</div>
            <p>Exemple inventé pour illustrer. « Quel shampoing utilisez-vous ? » est mal définie : toi ou ton foyer (qui) ? cette semaine ou d'habitude (quand) ? Version précise : « Quelle marque de shampoing avez-vous personnellement utilisée chez vous au cours du dernier mois ? »</p>
            <p>Dernier conseil de la liste : <b>vérifier le style et la lisibilité</b>.</p>` },
        { titre: 'À toi',
          question: { enonce: r`Quelle question places-tu tout au début du questionnaire ?`, choix: [r`La question sur le revenu, pour s'en débarrasser`, r`La question la plus précise et la plus technique`, r`Une question générale et simple, qui met le répondant en confiance`], bonne: 2,
            pourquoi: [r`Le revenu est une question sensible : le cours dit que les questions sensibles ne doivent pas être placées au début.`,
              r`C'est l'inverse de la stratégie de l'entonnoir, qui met les questions générales et simples au début.`,
              r`Stratégie de l'entonnoir : général et simple d'abord. La première question doit renforcer la motivation et la confiance du répondant.`] } },
      ],
      formules: [
        { titre: "Stratégie de l'entonnoir", quand: 'Questions générales et simples au début du questionnaire.', mots: 'entonnoir ordre général simple début' },
        { titre: 'La première question', quand: "Elle doit viser à renforcer la motivation et la confiance du répondant. Elle peut être sans rapport avec le sujet étudié.", mots: 'première question motivation confiance' },
        { titre: 'Questions sensibles', quand: 'Pas au début. Justifier pourquoi ces informations sont nécessaires.', mots: 'sensible justifier ordre' },
        { titre: "Minimiser l'effort et la fatigue", quand: 'Des instructions claires, le format des questions, des questionnaires courts.', mots: 'effort fatigue instructions format court' },
        { titre: 'Questions clairement définies', quand: 'Qui, quoi, quand, pourquoi et comment.', mots: 'qui quoi quand pourquoi comment clarté' },
      ],
      cartes: [
        { recto: r`Qu'est-ce que la stratégie de l'entonnoir ?`, verso: r`Placer les questions générales et simples au début du questionnaire.` },
        { recto: r`Quel est le but de la première question ?`, verso: r`Renforcer la motivation et la confiance du répondant. Elle peut être sans rapport avec le sujet étudié.` },
        { recto: r`Où placer les questions sensibles ?`, verso: r`Pas au début. Et il faut justifier pourquoi l'information est nécessaire.` },
        { recto: r`Trois moyens de minimiser l'effort et la fatigue des participants ?`, verso: r`Des instructions claires, le format des questions, des questionnaires courts.` },
        { recto: r`Que précise une question « clairement définie » ?`, verso: r`Qui, quoi, quand, pourquoi et comment.` },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'eviter', nom: "Ce qu'il faut éviter",
      etapes: [
        { titre: 'Une mauvaise question donne une mauvaise donnée',
          texte: r`<p class="idee">Si deux répondants ne comprennent pas la question de la même façon, leurs réponses ne sont pas comparables. Toute l'analyse qui suit est faussée.</p>
            <p>Le cours liste cinq choses à éviter. Clique pour voir chacune.</p>`,
          visuel: { type: 'schema', forme: 'etapes', titre: "Ce qu'il faut éviter", items: [
            { nom: 'Questions à double détente', detail: 'Une question qui en pose en réalité deux à la fois.' },
            { nom: 'Questions orientées', detail: "Le cours ne donne que le nom. Sens habituel (hors diapositives) : la formulation pousse le répondant vers une réponse." },
            { nom: 'Alternatives implicites', detail: "Le cours ne donne que le nom. Sens habituel (hors diapositives) : une option existe mais n'est pas écrite dans la question." },
            { nom: 'Questions ambiguës', detail: 'Elles peuvent être interprétées différemment par les répondants, ce qui rend les données peu fiables.' },
            { nom: 'Mots ambigus', detail: '« Jamais », « occasionnellement », « parfois », « souvent », « régulièrement ».' },
          ] } },
        { titre: 'La question à double détente',
          texte: r`<div class="regle"><b>Question à double détente :</b> une question qui en pose en réalité deux à la fois.</div>
            <p>Exemple inventé pour illustrer : « Êtes-vous satisfait du prix et de la qualité de nos produits ? » Si tu trouves la qualité bonne mais le prix trop élevé, tu ne peux pas répondre.</p>
            <p><b>Correction</b> (déduite de la définition, la diapositive ne la donne pas) : puisqu'elle pose deux questions à la fois, on la coupe en deux questions, une sur le prix, une sur la qualité.</p>
            <p class="note">Astuce hors diapositives : cherche le mot « et » dans la question. S'il relie deux sujets, c'est une double détente.</p>` },
        { titre: 'La question ambiguë',
          texte: r`<div class="regle"><b>Questions ambiguës :</b> elles peuvent être interprétées différemment par les répondants, ce qui rend les données peu fiables.</div>
            <p>Le cours en montre un cas réel plus loin : un questionnaire de satisfaction où l'on doit noter de 1 à 5 « Delay in getting in touch with me » (le délai de prise de contact). Le cours juge ces items « peu clairs et très ambigus, sujets à interprétation personnelle ».</p>
            <div class="piege"><b>Piège.</b> Double détente et ambiguïté sont deux défauts différents. Double détente : <b>deux</b> questions en une. Ambiguë : <b>une</b> question, mais plusieurs lectures possibles.</div>`,
          visuel: { type: 'schema', forme: 'colonnes', items: [
            { nom: 'Double détente', points: ['Une question qui en pose en réalité deux à la fois', 'On ne sait pas à laquelle le répondant a répondu'] },
            { nom: 'Ambiguë', points: ['Peut être interprétée différemment par les répondants', 'Rend les données peu fiables'] },
          ] } },
        { titre: 'Les mots ambigus',
          texte: r`<p class="idee">« Souvent », pour toi, c'est deux fois par semaine. Pour ton voisin, c'est tous les jours. Vous cochez la même case sans dire la même chose.</p>
            <p>Le cours oppose deux listes de modalités pour une fréquence. Celle de gauche est à éviter, celle de droite est précise.</p>
            <div class="regle">Remplace les mots ambigus par des <b>fréquences chiffrées</b>.</div>`,
          visuel: { type: 'schema', forme: 'colonnes', items: [
            { nom: 'Mots ambigus (à éviter)', points: ['« jamais »', '« occasionnellement »', '« parfois »', '« souvent »', '« régulièrement »'] },
            { nom: 'Modalités précises', points: ["« moins d'une fois »", '« 1 à 2 fois par semaine »', '« 3 à 4 fois par semaine »', '« 5 à 6 fois par semaine »', '« tous les jours »'] },
          ] } },
        { titre: 'Questions orientées et alternatives implicites',
          texte: r`<p>Ces deux défauts figurent dans la liste du cours, <b>sans définition</b> sur la diapositive. Retiens leur nom : il peut être demandé dans la liste des choses à éviter.</p>
            <p class="note">Pour aller plus loin, hors diapositives.<br><b>Question orientée :</b> sa formulation pousse vers une réponse. Exemple : « Ne trouvez-vous pas que ce service est trop cher ? »<br><b>Alternative implicite :</b> une option possible n'est pas dite. « Aimez-vous prendre l'avion pour de courts trajets ? » ne dit pas la même chose que « Pour de courts trajets, préférez-vous l'avion ou le train ? »</p>` },
        { titre: 'À toi',
          question: { enonce: r`« Trouvez-vous notre application rapide et facile à utiliser ? » Quel est le défaut de cette question ?`, choix: [r`C'est une question à double détente`, r`Elle contient un mot ambigu de fréquence`, r`Aucun : elle est clairement définie`], bonne: 0,
            pourquoi: [r`Elle pose deux questions à la fois : la rapidité et la facilité d'utilisation. Il faut la couper en deux.`,
              r`Les mots ambigus du cours sont des mots de fréquence (« souvent », « parfois »…). Il n'y en a pas ici.`,
              r`Une application peut être rapide mais difficile à utiliser : le répondant ne peut pas donner une seule réponse.`] } },
      ],
      formules: [
        { titre: 'Question à double détente', quand: 'Une question qui en pose en réalité deux à la fois.', mots: 'double détente deux questions' },
        { titre: 'Questions ambiguës', quand: 'Elles peuvent être interprétées différemment par les répondants, ce qui rend les données peu fiables.', mots: 'ambiguë interprétation fiabilité' },
        { titre: 'Mots ambigus', quand: "« Jamais », « occasionnellement », « parfois », « souvent », « régulièrement ». À remplacer par : « moins d'une fois », « 1 à 2 fois par semaine », « 3 à 4 fois par semaine », « 5 à 6 fois par semaine », « tous les jours ».", mots: 'mots ambigus fréquence souvent parfois' },
        { titre: "Les cinq choses à éviter", quand: 'Questions à double détente, questions orientées, alternatives implicites, questions ambiguës, mots ambigus.', mots: 'éviter liste orientées implicites' },
      ],
      cartes: [
        { recto: r`Qu'est-ce qu'une question à double détente ?`, verso: r`Une question qui en pose en réalité deux à la fois.` },
        { recto: r`Pourquoi une question ambiguë est-elle un problème ?`, verso: r`Elle peut être interprétée différemment par les répondants, ce qui rend les données peu fiables.` },
        { recto: r`Cite les cinq mots ambigus donnés par le cours.`, verso: r`« Jamais », « occasionnellement », « parfois », « souvent », « régulièrement ».` },
        { recto: r`Par quoi remplacer « souvent » ou « parfois » ?`, verso: r`Par une fréquence chiffrée : « 1 à 2 fois par semaine », « 3 à 4 fois par semaine », « tous les jours »…` },
        { recto: r`Quelles sont les cinq choses à éviter selon le cours ?`, verso: r`Questions à double détente, questions orientées, alternatives implicites, questions ambiguës, mots ambigus.` },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'inclure', nom: "Démographie et contrôle d'attention",
      etapes: [
        { titre: 'Deux ingrédients que tout questionnaire devrait inclure',
          texte: r`<p class="idee">Quel que soit le sujet, le cours demande deux choses dans tout questionnaire : des <b>questions démographiques</b> et une <b>question de contrôle d'attention</b>.</p>
            <p>La première sert à savoir <b>qui</b> a répondu. La seconde sert à savoir si la personne a répondu <b>sérieusement</b>.</p>` },
        { titre: 'Les questions démographiques',
          texte: r`<p>Le cours en cite quatre :</p>
            <ul><li><b>âge</b> ;</li><li><b>genre</b> ;</li><li><b>niveau d'études</b> ;</li><li><b>pays de résidence / nationalité</b>.</li></ul>
            <div class="regle">Il est toujours recommandé d'inclure <b>au moins quelques</b> questions démographiques, car elles fournissent des informations essentielles pour <b>décrire l'échantillon</b> et <b>évaluer sa représentativité</b>.</div>
            <p>Le travail de groupe de la séance le demande aussi : « Inclure des questions démographiques pour décrire votre échantillon ».</p>` },
        { titre: 'À quoi servent-elles ?',
          texte: r`<p>Le cours donne deux usages.</p>
            <p class="note">Exemple inventé pour illustrer : si 90 % de tes répondants ont entre 18 et 22 ans, ton échantillon ne représente pas toute la population française. Sans la question sur l'âge, tu ne le saurais pas.</p>`,
          visuel: { type: 'schema', forme: 'colonnes', titre: 'Les questions démographiques servent à', items: [
            { nom: "Décrire l'échantillon", points: ["Savoir qui a répondu", 'Évaluer sa représentativité'] },
            { nom: 'Comparer', points: ["Analyser d'éventuelles différences entre les groupes de répondants"] },
          ] } },
        { titre: "La question de contrôle d'attention",
          texte: r`<p class="idee">De nombreux participants ne prennent pas au sérieux le remplissage du questionnaire. Leurs réponses, données sans réelle attention, peuvent compromettre la qualité et la fiabilité des données.</p>
            <div class="regle">Inclure <b>au moins une</b> question de contrôle d'attention pour vérifier si les participants remplissent le questionnaire avec attention. Les réponses des participants qui <b>échouent</b> à ce contrôle doivent être <b>exclues de l'analyse</b>.</div>
            <p>Le principe : la question dit elle-même quelle réponse cocher. Celui qui lit réussit. Celui qui clique au hasard se trahit.</p>` },
        { titre: 'Les deux exemples du cours',
          texte: r`<p>Dans les deux cas, toute autre réponse que celle demandée signale un participant inattentif.</p>
            <div class="piege"><b>Piège.</b> Cocher « D'accord » au lieu de « Tout à fait d'accord » n'est pas « presque bon ». Le participant est considéré comme inattentif.</div>`,
          visuel: { type: 'schema', forme: 'colonnes', items: [
            { nom: 'Exemple 1', points: ["Consigne : pour aider à garantir la qualité des données, sélectionner « Tout à fait d'accord » pour cette affirmation", "Échelle : de « Pas du tout d'accord » à « Tout à fait d'accord »", 'Ceux qui ne sélectionnent pas la réponse demandée sont considérés comme inattentifs'] },
            { nom: 'Exemple 2', points: ['Consigne : indiquer que vous avez lu attentivement cette question en sélectionnant « Rarement »', 'Échelle : Jamais, Rarement, Parfois, Souvent, Toujours', "Toute autre réponse suggère que le participant n'a peut-être pas prêté suffisamment attention"] },
          ] } },
        { titre: "Filtre ou contrôle d'attention : ne confonds pas",
          texte: r`<p>Les deux questions servent à écarter des réponses, mais pas pour la même raison.</p>`,
          visuel: { type: 'schema', forme: 'colonnes', items: [
            { nom: 'Question filtre', points: ["Exclut les participants qui ne répondent pas aux critères d'éligibilité de l'enquête", 'Le problème : la personne ne fait pas partie de la cible'] },
            { nom: "Question de contrôle d'attention", points: ['Vérifie si les participants remplissent le questionnaire avec attention', "Le problème : la personne ne lit pas. Ses réponses sont exclues de l'analyse"] },
          ] } },
        { titre: 'À toi',
          question: { enonce: r`Au milieu d'une série d'affirmations, tu lis : « Veuillez sélectionner "Tout à fait d'accord" pour cette affirmation. » À quoi sert cette ligne ?`, choix: [r`C'est une question filtre`, r`C'est une question de contrôle d'attention`, r`C'est une question démographique`], bonne: 1,
            pourquoi: [r`Une question filtre vérifie l'éligibilité (fais-tu partie de la cible ?). Ici on vérifie seulement que tu lis.`,
              r`Elle vérifie si le participant remplit le questionnaire avec attention. Celui qui ne coche pas la réponse demandée est considéré comme inattentif.`,
              r`Les questions démographiques portent sur l'âge, le genre, le niveau d'études, le pays de résidence ou la nationalité.`] } },
      ],
      formules: [
        { titre: 'Questions démographiques', quand: "Âge, genre, niveau d'études, pays de résidence / nationalité.", mots: 'démographique âge genre études pays nationalité' },
        { titre: 'Pourquoi des questions démographiques', quand: "Elles fournissent des informations essentielles pour décrire l'échantillon et évaluer sa représentativité. Elles permettent aussi d'analyser d'éventuelles différences entre les groupes de répondants.", mots: 'échantillon représentativité groupes différences' },
        { titre: "Question de contrôle d'attention", quand: "Vérifie si les participants remplissent le questionnaire avec attention. En inclure au moins une.", mots: 'attention contrôle inattentif qualité fiabilité' },
        { titre: "Échec au contrôle d'attention", quand: "Les réponses des participants qui échouent doivent être exclues de l'analyse, afin de garantir la qualité des données.", mots: 'exclure analyse qualité données' },
      ],
      cartes: [
        { recto: r`Cite les quatre questions démographiques du cours.`, verso: r`Âge, genre, niveau d'études, pays de résidence / nationalité.` },
        { recto: r`À quoi servent les questions démographiques ?`, verso: r`À décrire l'échantillon et évaluer sa représentativité, et à analyser d'éventuelles différences entre les groupes de répondants.` },
        { recto: r`Qu'est-ce qu'une question de contrôle d'attention ?`, verso: r`Une question qui vérifie si les participants remplissent le questionnaire avec attention, en leur demandant de cocher une réponse précise.` },
        { recto: r`Que fait-on des participants qui échouent au contrôle d'attention ?`, verso: r`Leurs réponses sont exclues de l'analyse, pour garantir la qualité des données.` },
        { recto: r`Combien de questions de contrôle d'attention faut-il inclure ?`, verso: r`Au moins une.` },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'repondant', nom: 'Répondant mal informé et mémoire',
      etapes: [
        { titre: 'Les gens répondent même quand ils ne savent pas',
          texte: r`<p class="idee">Les répondants ont tendance à répondre même s'ils sont mal informés, voire pas informés du tout.</p>
            <p>Résultat : des réponses qui ont l'air valables, mais qui ne reposent sur rien. Le cours donne deux parades :</p>
            <div class="regle"><b>Inclure des questions filtres :</b> cela permet d'exclure les participants qui ne seraient pas en mesure de fournir des données utiles.<br><b>Inclure l'option « ne sait pas ».</b></div>` },
        { titre: 'Filtre ou « ne sait pas » ?',
          texte: r`<p>Les deux parades ne font pas le même travail. L'exercice de critique du cours le montre :</p>
            <ul><li>pour un questionnaire sur la carte d'embarquement, le cours écrit qu'il est <b>préférable d'utiliser une question filtre pour écarter les participants non éligibles, plutôt que d'utiliser l'option « Ne sait pas »</b> ;</li>
            <li>pour un questionnaire Disney+, l'option « Je ne sais pas » est comptée parmi les <b>points positifs</b>.</li></ul>
            <p class="note">Lecture proposée pour concilier les deux remarques (hors diapositives) : le filtre écarte dès le départ celui qui n'est pas concerné du tout. « Ne sait pas » sert au répondant concerné qui n'a pas d'avis sur un point précis.</p>`,
          visuel: { type: 'schema', forme: 'colonnes', items: [
            { nom: 'Question filtre', points: ['Exclut les participants qui ne seraient pas en mesure de fournir des données utiles', 'Préférable pour écarter les participants non éligibles'] },
            { nom: 'Option « ne sait pas »', points: ["À inclure, car les répondants ont tendance à répondre même mal informés", 'Comptée parmi les points positifs du cas Disney+'] },
          ] } },
        { titre: 'La mémoire du répondant',
          texte: r`<p class="idee">Deuxième règle : tenir compte de la mémoire du répondant. Les répondants ont tendance à <b>surestimer leur fréquence d'utilisation</b>.</p>
            <p>Le cours nomme trois erreurs de mémoire.</p>`,
          visuel: { type: 'schema', forme: 'colonnes', titre: 'Trois erreurs de mémoire', items: [
            { nom: 'Omission', points: ["Incapacité à se souvenir d'un événement"] },
            { nom: 'Télescopage', points: ['Compression temporelle'] },
            { nom: 'Création', points: ["Se souvenir d'un événement qui ne s'est en réalité pas produit"] },
          ] } },
        { titre: 'Les trois erreurs en exemples',
          texte: r`<p>Exemples inventés pour illustrer, autour de la question « Combien de fois avez-vous commandé un repas en ligne ce mois-ci ? ».</p>
            <ul><li><b>Omission :</b> tu as oublié la commande d'il y a deux semaines. Tu en déclares moins.</li>
            <li><b>Télescopage :</b> tu comptes une commande qui date en fait du mois précédent. Le temps est « comprimé » : l'événement te paraît plus récent qu'il ne l'est.</li>
            <li><b>Création :</b> tu es persuadé d'avoir commandé le soir du match, alors que tu avais cuisiné.</li></ul>
            <div class="piege"><b>Piège.</b> Omission = l'événement a eu lieu mais on l'<b>oublie</b>. Création = l'événement n'a <b>pas</b> eu lieu mais on s'en « souvient ». Ce sont deux erreurs opposées.</div>` },
        { titre: 'La parade : le rappel assisté',
          texte: r`<div class="regle">Pour tenir compte de la mémoire du répondant : le <b>rappel assisté</b>.</div>
            <p>La diapositive donne seulement le terme.</p>
            <p class="note">Pour aller plus loin, hors diapositives : le rappel assisté consiste à aider la mémoire avec des indices. Par exemple, montrer une liste de marques et demander lesquelles la personne connaît, plutôt que lui demander de les citer de tête.</p>` },
        { titre: 'À toi',
          question: { enonce: r`Un répondant situe « le mois dernier » un achat qui date en réalité de six mois. Cette erreur de mémoire s'appelle :`, choix: [r`l'omission`, r`la création`, r`le télescopage`], bonne: 2,
            pourquoi: [r`L'omission, c'est l'incapacité à se souvenir d'un événement. Ici il s'en souvient, mais le date mal.`,
              r`La création, c'est se souvenir d'un événement qui ne s'est pas produit. Ici l'achat a bien eu lieu.`,
              r`Télescopage : compression temporelle. L'événement est rapproché dans le temps.`] } },
      ],
      formules: [
        { titre: 'Répondants mal informés', quand: "Ils ont tendance à répondre même s'ils sont mal informés, voire pas informés du tout. Parades : questions filtres et option « ne sait pas ».", mots: 'mal informé filtre ne sait pas' },
        { titre: 'Omission', quand: "Incapacité à se souvenir d'un événement.", mots: 'omission mémoire oubli' },
        { titre: 'Télescopage', quand: 'Compression temporelle.', mots: 'télescopage mémoire temps compression' },
        { titre: 'Création', quand: "Se souvenir d'un événement qui ne s'est en réalité pas produit.", mots: 'création mémoire faux souvenir' },
        { titre: 'Mémoire du répondant', quand: "Les répondants ont tendance à surestimer leur fréquence d'utilisation. Parade : le rappel assisté.", mots: 'mémoire surestimer fréquence rappel assisté' },
      ],
      cartes: [
        { recto: r`Que font les répondants mal informés ?`, verso: r`Ils ont tendance à répondre quand même. Parades : questions filtres et option « ne sait pas ».` },
        { recto: r`Omission ?`, verso: r`Incapacité à se souvenir d'un événement.` },
        { recto: r`Télescopage ?`, verso: r`Compression temporelle.` },
        { recto: r`Création ?`, verso: r`Se souvenir d'un événement qui ne s'est en réalité pas produit.` },
        { recto: r`Sur leur fréquence d'utilisation, les répondants ont tendance à… ?`, verso: r`La surestimer.` },
        { recto: r`Quelle parade le cours cite-t-il pour les erreurs de mémoire ?`, verso: r`Le rappel assisté.` },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'pilote', nom: 'Le test pilote',
      etapes: [
        { titre: 'Tester avant de lancer',
          texte: r`<p class="idee">Une fois la collecte lancée, il est trop tard pour corriger. Le test pilote sert à trouver les problèmes avant.</p>
            <p>C'est l'<b>étape 3</b> du processus : tester le questionnaire, pour <b>s'assurer que le questionnaire fonctionne correctement</b>.</p>
            <p class="note">Le travail de groupe va dans le même sens : le questionnaire doit être validé par l'enseignant avant la collecte, sinon il faudra peut-être supprimer les données et recommencer.</p>`,
          visuel: { type: 'schema', forme: 'etapes', choisi: 2, titre: 'Où se place le test pilote', items: [
            { nom: "Étape 1 : définition de l'objectif et conceptualisation", detail: "Thèmes, variables, analyse statistique à mener." },
            { nom: 'Étape 2 : rédaction du questionnaire', detail: 'Ordre des thèmes, questions filtres, formulation.' },
            { nom: 'Étape 3 : tester le questionnaire', detail: "S'assurer que le questionnaire fonctionne correctement. Test pilote." },
          ] } },
        { titre: 'Les sept questions du test pilote',
          texte: r`<p>Le cours liste ce qu'un test pilote doit vérifier :</p>
            <ol><li>Les questions sonnent-elles juste ?</li>
            <li>Les répondants comprennent-ils les questions ? Peuvent-ils y répondre ?</li>
            <li>Les répondants comprennent-ils les instructions ?</li>
            <li>Le questionnaire s'enchaîne-t-il correctement ?</li>
            <li>Combien de temps prend le questionnaire ?</li>
            <li>Des erreurs ont-elles été commises ?</li>
            <li>La technologie fonctionne-t-elle ?</li></ol>
            <p class="note">Pour mémoriser (regroupement personnel) : les <b>questions</b> (1, 2), le <b>déroulé</b> (3, 4, 5), la <b>technique</b> (6, 7).</p>` },
        { titre: 'Trois types de pilote',
          texte: r`<p>Le cours distingue trois façons de faire un test pilote. Elles diffèrent par la taille de l'échantillon et par ta présence.</p>`,
          visuel: { type: 'schema', forme: 'colonnes', titre: 'Test pilote', items: [
            { nom: 'Pilote informel', points: ['Demander à un petit échantillon de convenance de répondre', 'Puis recueillir ses réactions au questionnaire'] },
            { nom: 'Pilote accompagné', points: ['Vous êtes présent lors du test pilote', 'Le participant vous fait part de son ressenti'] },
            { nom: 'Pilote à grande échelle', points: ["Large échantillon (pour les études d'ampleur)", "Permet de vérifier la fiabilité de l'échelle"] },
          ] } },
        { titre: 'Comment les distinguer',
          texte: r`<ul><li><b>Informel :</b> le mot-clé est <b>petit échantillon de convenance</b>. Les réactions sont recueillies <b>après</b>.</li>
            <li><b>Accompagné :</b> le mot-clé est <b>présent</b>. Tu es à côté du participant pendant qu'il répond.</li>
            <li><b>À grande échelle :</b> les mots-clés sont <b>large échantillon</b> et <b>fiabilité de l'échelle</b>. Réservé aux études d'ampleur.</li></ul>
            <p class="note">Rappel hors diapositives de cette séance : un échantillon de convenance, ce sont des personnes faciles à joindre (amis, camarades de promo, famille).</p>
            <div class="piege"><b>Piège.</b> Le pilote à grande échelle n'est pas la vraie collecte. C'est encore un test, fait avant, pour vérifier la fiabilité de l'échelle.</div>` },
        { titre: 'À toi',
          question: { enonce: r`Tu envoies ton questionnaire à cinq amis, puis tu leur demandes ce qu'ils en ont pensé. C'est un pilote :`, choix: [r`informel`, r`accompagné`, r`à grande échelle`], bonne: 0,
            pourquoi: [r`Petit échantillon de convenance (tes amis), puis recueil de leurs réactions : c'est la définition du pilote informel.`,
              r`Dans le pilote accompagné, tu es présent pendant que le participant répond. Ici tu recueilles les réactions après.`,
              r`Le pilote à grande échelle utilise un large échantillon, pour les études d'ampleur. Cinq amis, ce n'est pas un large échantillon.`] } },
      ],
      formules: [
        { titre: 'Test pilote', quand: "Étape 3 du processus : s'assurer que le questionnaire fonctionne correctement avant la collecte.", mots: 'test pilote étape 3 tester' },
        { titre: 'Pilote informel', quand: 'Demander à un petit échantillon de convenance de répondre, puis recueillir ses réactions au questionnaire.', mots: 'pilote informel convenance réactions' },
        { titre: 'Pilote accompagné', quand: 'Vous êtes présent lors du test pilote, et le participant vous fait part de son ressenti.', mots: 'pilote accompagné présent ressenti' },
        { titre: 'Pilote à grande échelle', quand: "Large échantillon (pour les études d'ampleur) permettant de vérifier la fiabilité de l'échelle.", mots: 'pilote grande échelle fiabilité large échantillon' },
        { titre: 'Ce que vérifie le test pilote', quand: "Les questions sonnent juste, sont comprises et on peut y répondre ; les instructions sont comprises ; le questionnaire s'enchaîne correctement ; sa durée ; les erreurs ; la technologie.", mots: 'pilote vérifier durée erreurs technologie instructions' },
      ],
      cartes: [
        { recto: r`À quelle étape du processus se place le test pilote ?`, verso: r`À l'étape 3 : tester le questionnaire, pour s'assurer qu'il fonctionne correctement.` },
        { recto: r`Pilote informel ?`, verso: r`Demander à un petit échantillon de convenance de répondre, puis recueillir ses réactions au questionnaire.` },
        { recto: r`Pilote accompagné ?`, verso: r`Vous êtes présent lors du test pilote, et le participant vous fait part de son ressenti.` },
        { recto: r`Pilote à grande échelle ?`, verso: r`Large échantillon (pour les études d'ampleur), permettant de vérifier la fiabilité de l'échelle.` },
        { recto: r`Cite quatre choses que vérifie un test pilote.`, verso: r`Par exemple : les répondants comprennent-ils les questions et les instructions ? Le questionnaire s'enchaîne-t-il correctement ? Combien de temps prend-il ? La technologie fonctionne-t-elle ?` },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'critique', nom: 'Critiquer un questionnaire',
      etapes: [
        { titre: "L'exercice du cours : juger de vraies questions",
          texte: r`<p class="idee">Le cours montre quatre extraits de véritables enquêtes et demande : qu'est-ce qui est bien fait, qu'est-ce qui ne l'est pas, et comment l'améliorer ?</p>
            <p>La consigne : se mettre à la place d'un répondant et imaginer ce qu'il ressentirait. C'est un format de question ouverte très probable à l'examen.</p>
            <p>Des corrigés du cours, on peut tirer une grille de lecture. Clique sur chaque point.</p>`,
          visuel: { type: 'schema', forme: 'etapes', titre: 'Les points que le cours regarde', items: [
            { nom: 'La convivialité', detail: 'Émoticônes, couleurs, sections avec un titre explicite.' },
            { nom: 'Les instructions', detail: 'Sont-elles claires sur ce qu\'il faut répondre ?' },
            { nom: 'Les items', detail: 'Sont-ils clairs, ou ambigus et sujets à interprétation personnelle ?' },
            { nom: "L'échelle", detail: "Est-elle équilibrée ? Les catégories ont-elles des libellés ? Est-elle affichée dans un sens habituel ? Est-ce une échelle validée ?" },
            { nom: 'Le répondant non concerné', detail: 'Question filtre ou option « ne sait pas » ?' },
          ] } },
        { titre: 'Cas 1 : presque tout est bien',
          texte: r`<p>Un questionnaire de satisfaction après une réservation. Il demande « How likely are you to recommend us? » sur une échelle de 0 à 10, puis, dans une section titrée « Reservation Experience », la satisfaction de 1 à 10. Les ronds sont colorés du rouge au vert, avec un visage triste à gauche et un visage souriant à droite.</p>
            <p>Le cours n'y relève que des <b>éléments positifs</b>.</p>
            <p class="note">Le Net Promoter Score et les échelles validées sont définis dans la séance 3 : la diapositive y renvoie.</p>`,
          visuel: { type: 'schema', forme: 'colonnes', titre: 'Éléments positifs du cas 1', items: [
            { nom: 'Forme', points: ['Extrêmement convivial grâce aux émoticônes et aux couleurs', 'Divisé en sections portant un titre explicite, qui permet de comprendre le thème de chaque section'] },
            { nom: 'Fond', points: ["Les instructions sur ce qu'il faut répondre sont claires", 'Les questions sont claires', "Utilisation d'une échelle validée (par exemple le Net Promoter Score)"] },
          ] } },
        { titre: "Cas 2 : la carte d'embarquement",
          texte: r`<p>Une compagnie demande : « When receiving your boarding pass how would you rate? » pour trois items (Overall experience, User Friendliness, Information given). Les colonnes : <b>Excellent, Very good, Good, Fair, Poor</b>, puis « Don't know/no opinion ».</p>
            <p>Le cours relève trois <b>éléments négatifs</b> :</p>
            <ul><li><b>Échelle de Likert déséquilibrée :</b> 4 catégories positives (excellent, très bien, bien, correct) contre une seule catégorie négative (médiocre).</li>
            <li><b>Visualisation inhabituelle des catégories :</b> catégories positives à gauche et négatives à droite.</li>
            <li>Il est préférable d'utiliser une <b>question filtre</b> pour écarter les participants non éligibles, plutôt que l'option « Ne sait pas ».</li></ul>` },
        { titre: "L'échelle de Likert déséquilibrée",
          texte: r`<div class="regle"><b>Échelle déséquilibrée</b> (définition déduite des deux exemples du cours) <b>:</b> il n'y a pas autant de catégories positives que de catégories négatives. Intentionnel ou non, cela conduit à des <b>données biaisées, orientées vers des résultats positifs</b>.</div>
            <p>Pourquoi ? Avec quatre cases positives sur cinq, même un client moyennement content tombe dans une case « positive ». L'entreprise affichera de bons scores sans que les clients soient vraiment satisfaits.</p>
            <p class="note">L'échelle équilibrée ci-contre est un exemple de correction, hors diapositives.</p>`,
          visuel: { type: 'schema', forme: 'colonnes', items: [
            { nom: 'Déséquilibrée (cas du cours)', points: ['Excellent', 'Très bien', 'Bien', 'Correct', 'Médiocre', '4 positives contre 1 négative'] },
            { nom: 'Équilibrée (exemple de correction)', points: ['Très mauvais', 'Mauvais', 'Ni bon ni mauvais', 'Bon', 'Très bon', '2 négatives, 1 neutre, 2 positives'] },
          ] } },
        { titre: 'Cas 3 : Disney+',
          texte: r`<p>La question porte sur ce qui est disponible sur Disney+, avec la consigne « Please select one answer for each item ». L'item : « Selection of content in my preferred language ». Les colonnes : <b>Poor, Fair, Good, Very good, Excellent</b>, puis « Don't know/not applicable ».</p>
            <ul><li><b>Positif :</b> instructions et item clairs.</li>
            <li><b>Positif :</b> option « Je ne sais pas ».</li>
            <li><b>Négatif :</b> échelle de Likert déséquilibrée, 3 options positives + 2 négatives.</li></ul>
            <p>Remarque : ici le négatif est à gauche et le positif à droite. Le reproche de « visualisation inhabituelle » du cas 2 ne s'applique pas.</p>
            <div class="piege"><b>Attention.</b> Les cas 2 et 3 utilisent les mêmes cinq mots, mais le cours ne les compte pas pareil : 4 positives contre 1 dans le cas 2, 3 positives + 2 négatives dans le cas 3. L'idée à retenir est la même : plus de positif que de négatif, donc échelle déséquilibrée.</div>` },
        { titre: "Cas 4 : des chiffres sans mode d'emploi",
          texte: r`<p>Un « Assignee Satisfaction Questionnaire ». Dans la section « First contact », deux items à noter de <b>1 à 5</b>, sans aucun mot sous les chiffres : « Delay in getting in touch with me » et « Clarity of explanations ».</p>
            <p>Le cours relève deux <b>éléments négatifs</b>.</p>
            <p>Mets-toi à la place du répondant : 5, est-ce très bien ou très mauvais ? Et « délai de prise de contact : 4 », est-ce un délai long ou un délai satisfaisant ?</p>`,
          visuel: { type: 'schema', forme: 'colonnes', titre: 'Éléments négatifs du cas 4', items: [
            { nom: 'Les items', points: ['Peu clairs et très ambigus', 'Sujets à interprétation personnelle'] },
            { nom: "L'échelle", points: ['Échelles de Likert peu claires', 'Absence de libellés sur les catégories', "Le répondant ne connaît pas le sens de l'échelle"] },
          ] } },
        { titre: 'À toi',
          question: { enonce: r`Une échelle propose : Excellent, Très bien, Bien, Correct, Médiocre. Que lui reproche le cours ?`, choix: [r`Elle n'a pas de libellés`, r`C'est une échelle de Likert déséquilibrée`, r`C'est une question à double détente`], bonne: 1,
            pourquoi: [r`Elle a des libellés : chaque catégorie porte un mot. L'absence de libellés, c'est le cas de l'échelle « 1 2 3 4 5 » sans texte.`,
              r`4 catégories positives contre une seule négative : les données sont biaisées, orientées vers des résultats positifs.`,
              r`La double détente concerne la question (deux questions en une), pas les catégories de réponse.`] } },
      ],
      formules: [
        { titre: 'Échelle de Likert déséquilibrée', quand: "Plus de catégories positives que négatives (par exemple 4 contre 1). Intentionnel ou non, cela conduit à des données biaisées, orientées vers des résultats positifs.", mots: 'likert déséquilibrée biais positif' },
        { titre: 'Échelle sans libellés', quand: "Absence de libellés sur les catégories : le répondant ne connaît pas le sens de l'échelle.", mots: 'libellés échelle sens likert peu claire' },
        { titre: 'Éléments positifs à repérer', quand: "Convivialité (émoticônes, couleurs), instructions claires, questions claires, échelle validée (par exemple le Net Promoter Score), sections portant un titre explicite.", mots: 'positif convivial NPS sections instructions' },
        { titre: 'Filtre plutôt que « Ne sait pas »', quand: "Pour écarter les participants non éligibles, il est préférable d'utiliser une question filtre plutôt que l'option « Ne sait pas ».", mots: 'filtre ne sait pas éligible' },
        { titre: 'Visualisation inhabituelle', quand: 'Catégories positives à gauche et négatives à droite.', mots: 'visualisation sens échelle gauche droite' },
      ],
      cartes: [
        { recto: r`Qu'est-ce qu'une échelle de Likert déséquilibrée ?`, verso: r`Une échelle qui n'a pas autant de catégories positives que négatives. Exemples du cours : 4 positives contre 1 négative (carte d'embarquement), 3 positives + 2 négatives (Disney+).` },
        { recto: r`Quel est l'effet d'une échelle déséquilibrée vers le positif ?`, verso: r`Des données biaisées, orientées vers des résultats positifs.` },
        { recto: r`Quel est le problème d'une échelle « 1 2 3 4 5 » sans libellés ?`, verso: r`Le répondant ne connaît pas le sens de l'échelle.` },
        { recto: r`Cite trois éléments positifs relevés dans le cas 1.`, verso: r`Par exemple : convivial (émoticônes, couleurs), instructions claires, échelle validée (Net Promoter Score), questions claires, sections avec un titre explicite.` },
        { recto: r`Pour écarter les participants non éligibles : filtre ou « Ne sait pas » ?`, verso: r`Il est préférable d'utiliser une question filtre.` },
        { recto: r`Que reproche le cours aux items du cas 4 (« Delay in getting in touch with me ») ?`, verso: r`Ils sont peu clairs et très ambigus, sujets à interprétation personnelle.` },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'qualtrics', nom: 'Créer le questionnaire sur Qualtrics',
      etapes: [
        { titre: "Qualtrics : l'outil du cours",
          texte: r`<p class="idee">Pour créer des questionnaires en ligne, le cours utilise la plateforme <b>Qualtrics</b>.</p>
            <p>Ton compte, associé à ton adresse e-mail emlyon, doit rester actif jusqu'à la fin de l'année universitaire. Tu t'en resserviras au prochain semestre pour le projet « enquêtes terrain ».</p>
            <p>Clique sur les étapes pour voir comment démarrer un questionnaire.</p>`,
          visuel: { type: 'schema', forme: 'etapes', titre: 'Démarrer un nouveau questionnaire', items: [
            { nom: '« Create a new project »', detail: "Depuis la page d'accueil de Qualtrics, c'est le premier bouton à cliquer." },
            { nom: '« Survey »', detail: 'On crée un nouveau questionnaire à partir de zéro en choisissant « Survey ».' },
            { nom: '« Get started »', detail: 'On valide le choix « Survey ».' },
            { nom: 'Donner un titre', detail: "On donne un titre au questionnaire (dans le cours : « ACM exercise in class »)." },
            { nom: '« Create project »', detail: "Le questionnaire vide s'ouvre, avec un premier bloc par défaut." },
          ] } },
        { titre: "Le premier bloc : l'introduction",
          texte: r`<p>Qualtrics ouvre un bloc par défaut (« Default Question Block »). Le cours demande de l'utiliser pour l'<b>introduction du questionnaire</b> : qui tu es, la durée, etc.</p>
            <div class="regle">Pour rédiger l'introduction, change le type de question en <b>« Text/Graphic »</b> dans le menu de gauche.</div>
            <ul><li>Un <b>double clic</b> permet de saisir ou de copier-coller le texte.</li>
            <li><b>« Rich Content Editor »</b> permet de modifier la police, la taille, etc.</li>
            <li>Le même type de question sert à ajouter des <b>images</b> : on sélectionne « Graphics » plutôt que « Text ».</li></ul>
            <div class="piege"><b>Piège.</b> « Text/Graphic » affiche un texte (l'introduction). « Text Entry » est une question où le <b>répondant</b> écrit. Les deux noms se ressemblent.</div>` },
        { titre: 'Ajouter et supprimer des questions',
          texte: r`<p>Pour <b>ajouter</b> une question, deux moyens :</p>
            <ul><li>cliquer sur le petit <b>« + »</b> qui apparaît à côté de la question ;</li><li>cliquer sur <b>« Add new question »</b>.</li></ul>
            <p>Puis on sélectionne le <b>type de question</b> dans le menu de gauche.</p>
            <p>Pour <b>supprimer</b> une question : le symbole « moins » entouré, à gauche de la question.</p>` },
        { titre: 'Trois types de question utiles',
          texte: r`<p class="idee">À chaque format de question vu en cours correspond un type de question Qualtrics.</p>
            <p>Le cours recommande une échelle à <b>5 ou 7 points</b> pour les échelles de Likert.</p>`,
          visuel: { type: 'schema', forme: 'colonnes', titre: 'Type de question utile', items: [
            { nom: 'Multiple choice (choix multiple)', points: ['A. Type de réponse (« Answer type ») : unique (« Allow one answer ») ou multiple (« Allow multiple answers »)', 'B. Nombre de choix (« Choices ») : avec seulement 2 options, la question devient dichotomique', 'C. Format (« Format ») : liste (« List ») ou menu déroulant'] },
            { nom: 'Matrix table (tableau matriciel)', points: ['Pour les échelles de Likert et les questions à différentiel sémantique', 'A. Type de matrice (« Matrix type ») : Likert ou bipolaire (pour le différentiel sémantique)', "B. Nombre d'énoncés (« Statements »)", "C. Points de l'échelle (« Scale points ») : 5 ou 7 recommandés pour Likert"] },
            { nom: 'Text entry (saisie de texte)', points: ['Pour les questions ouvertes', "« Text type » modifie l'espace disponible pour écrire", 'Choix visibles sur la capture : Single line, Multiple lines, Essay text box, Password'] },
          ] } },
        { titre: 'Peu de questions par page',
          texte: r`<p class="idee">Idéalement, on affiche peu de questions par page, afin de rendre le questionnaire plus convivial.</p>
            <p>Deux façons de changer de page :</p>
            <ul><li>si les questions sont créées dans des <b>blocs différents</b>, chaque bloc entraîne une <b>nouvelle page</b> lors du remplissage ;</li>
            <li>si les questions figurent dans le <b>même bloc</b>, on insère un <b>« Add page break »</b> entre les questions.</li></ul>` },
        { titre: 'Quand le questionnaire est prêt',
          texte: r`<p>Deux boutons en haut à droite, à ne pas confondre.</p>
            <p>Depuis la page d'accueil, les 3 points à côté de l'enquête donnent deux autres fonctions :</p>
            <ul><li><b>Collaborate :</b> partager l'enquête avec d'autres personnes disposant d'un compte Qualtrics, en saisissant leur adresse e-mail. Elles pourront la consulter, la <b>modifier</b> et <b>télécharger les données</b>.</li>
            <li><b>Copy project :</b> copier le projet pour en créer différentes versions.</li></ul>
            <p class="note">Pour le livrable 3 du travail de groupe : partager le questionnaire avec l'enseignant par « collaborate » et joindre le lien de prévisualisation. Pour une action non vue en cours : la fonction d'aide (le point d'interrogation en haut de la page) ou la chaîne YouTube de Qualtrics.</p>`,
          visuel: { type: 'schema', forme: 'colonnes', items: [
            { nom: 'Preview', points: ["Visualiser et partager l'aperçu du questionnaire", 'Tu peux le remplir pour vérifier que tout fonctionne', 'Les réponses ne sont pas enregistrées', 'Le lien peut être partagé'] },
            { nom: 'Publish', points: ['Génère le lien à partager pour la collecte des données', 'Aucune modification du questionnaire ne doit être effectuée après la publication'] },
          ] } },
        { titre: 'À toi',
          question: { enonce: r`Tu veux une grille de cinq affirmations, chacune notée de « Pas du tout d'accord » à « Tout à fait d'accord ». Quel type de question Qualtrics choisis-tu ?`, choix: [r`Text Entry`, r`Text/Graphic`, r`Matrix Table`], bonne: 2,
            pourquoi: [r`« Text Entry » sert aux questions ouvertes : le répondant écrit sa réponse.`,
              r`« Text/Graphic » affiche un texte ou une image, par exemple l'introduction. Le répondant n'y répond pas.`,
              r`« Matrix Table » est le type de question à utiliser pour les échelles de Likert (type de matrice : Likert).`] } },
      ],
      formules: [
        { titre: 'Text/Graphic', quand: "Type de question pour rédiger l'introduction (ou ajouter une image avec « Graphics »).", mots: 'qualtrics text graphic introduction image' },
        { titre: 'Multiple choice', quand: 'Choix multiple. Réglages : type de réponse (unique ou multiple), nombre de choix (2 options = question dichotomique), format (liste ou menu déroulant).', mots: 'qualtrics multiple choice dichotomique liste déroulant' },
        { titre: 'Matrix table', quand: 'Pour les échelles de Likert et les questions à différentiel sémantique. Type de matrice : Likert ou bipolaire. Échelle à 5 ou 7 points recommandée pour Likert.', mots: 'qualtrics matrix likert bipolaire différentiel sémantique' },
        { titre: 'Text entry', quand: "Pour les questions ouvertes. « Text type » règle l'espace disponible pour écrire.", mots: 'qualtrics text entry ouverte saisie' },
        { titre: 'Pages et blocs', quand: "Idéalement, peu de questions par page, pour un questionnaire plus convivial. Blocs différents : chaque bloc entraîne une nouvelle page. Même bloc : insérer un « Add page break » entre les questions.", mots: 'qualtrics page bloc page break convivial' },
        { titre: 'Preview et Publish', quand: "Preview : aperçu, réponses non enregistrées. Publish : génère le lien de collecte ; aucune modification après la publication.", mots: 'qualtrics preview publish lien collecte' },
        { titre: 'Collaborate et Copy project', quand: "Collaborate : partager l'enquête avec d'autres comptes Qualtrics (consulter, modifier, télécharger les données). Copy project : copier le projet pour en créer différentes versions.", mots: 'qualtrics collaborate copy project partager' },
      ],
      cartes: [
        { recto: r`Quel type de question Qualtrics pour l'introduction ?`, verso: r`« Text/Graphic ».` },
        { recto: r`Quel type de question Qualtrics pour une échelle de Likert ou un différentiel sémantique ?`, verso: r`« Matrix Table » (type de matrice : Likert, ou bipolaire pour le différentiel sémantique).` },
        { recto: r`Quel type de question Qualtrics pour une question ouverte ?`, verso: r`« Text Entry ».` },
        { recto: r`Différence entre Preview et Publish ?`, verso: r`Preview : aperçu, les réponses ne sont pas enregistrées. Publish : génère le lien pour la collecte ; plus de modification ensuite.` },
        { recto: r`À quoi sert « Collaborate » ?`, verso: r`À partager l'enquête avec d'autres comptes Qualtrics, qui pourront la consulter, la modifier et télécharger les données.` },
        { recto: r`Comment afficher sur deux pages deux questions d'un même bloc ?`, verso: r`En insérant un « Add page break » entre les deux.` },
      ],
    },
  ],
  questions: [
    /* ---------------- processus ---------------- */
    { id: 'p1', notion: 'processus', enonce: r`Quelle est la première étape du processus de construction d'un questionnaire ?`, choix: [r`La rédaction du questionnaire`, r`La définition de l'objectif et la conceptualisation`, r`Le test du questionnaire`], bonne: 1,
      pourquoi: [r`La rédaction est l'étape 2 : elle vient une fois qu'on sait ce qu'on cherche.`, r`Étape 1 : définir les thèmes à explorer, lister les variables, réfléchir à l'analyse statistique à mener.`, r`Tester est l'étape 3, la dernière.`] },
    { id: 'p2', notion: 'processus', enonce: r`« Lister les variables » appartient à :`, choix: [r`l'étape 1, définition de l'objectif et conceptualisation`, r`l'étape 2, rédaction du questionnaire`, r`l'étape 3, tester le questionnaire`], bonne: 0,
      pourquoi: [r`Avec « définir les thèmes à explorer » et « réfléchir à l'analyse statistique à mener ».`, r`L'étape 2 contient l'ordre des thèmes, les questions filtres et la formulation des questions.`, r`L'étape 3 sert à s'assurer que le questionnaire fonctionne (test pilote).`] },
    { id: 'p3', notion: 'processus', enonce: r`« Préparer les questions filtres » appartient à :`, choix: [r`l'étape 1, définition de l'objectif et conceptualisation`, r`l'étape 3, tester le questionnaire`, r`l'étape 2, rédaction du questionnaire`], bonne: 2,
      pourquoi: [r`L'étape 1 s'arrête aux thèmes, aux variables et à l'analyse statistique envisagée.`, r`L'étape 3 teste un questionnaire déjà rédigé.`, r`Étape 2 : définir l'ordre des thèmes et la structure des questions, préparer les questions filtres, formuler les questions.`] },
    { id: 'p4', notion: 'processus', enonce: r`À quel moment le cours demande-t-il de réfléchir à l'analyse statistique à mener ?`, choix: [r`Après la collecte des données`, r`Dès l'étape 1, avant de rédiger`, r`Pendant le test pilote`], bonne: 1,
      pourquoi: [r`Trop tard : si la question n'a pas le bon format, l'analyse voulue devient impossible.`, r`C'est la troisième tâche de l'étape 1 (définition de l'objectif et conceptualisation).`, r`Le test pilote vérifie que le questionnaire fonctionne, il ne sert pas à choisir l'analyse.`] },
    { id: 'p5', notion: 'processus', enonce: r`Le rôle d'une question filtre est :`, choix: [r`d'exclure les participants qui ne répondent pas aux critères d'éligibilité de l'enquête`, r`de vérifier que le participant lit attentivement`, r`de décrire l'échantillon`], bonne: 0,
      pourquoi: [r`C'est la définition du cours.`, r`C'est le rôle de la question de contrôle d'attention.`, r`C'est le rôle des questions démographiques.`] },
    { id: 'p6', notion: 'processus', enonce: r`Dans quel ordre le cours présente-t-il la structure d'un questionnaire ?`, choix: [r`Introduction, questions, questions filtres, conclusion`, r`Questions filtres, introduction, questions, conclusion`, r`Introduction, questions filtres, questions, conclusion`], bonne: 2,
      pourquoi: [r`Les questions filtres viennent avant les questions : elles servent à écarter les non éligibles dès le départ.`, r`On commence toujours par l'introduction (salutation, durée, consentement…).`, r`Introduction, puis filtres, puis questions organisées en sections, puis conclusion.`] },
    { id: 'p7', notion: 'processus', enonce: r`Lequel de ces éléments ne fait PAS partie de ce qu'il faut toujours inclure dans l'introduction ?`, choix: [r`La durée du questionnaire`, r`Les questions démographiques`, r`Le consentement éclairé`], bonne: 1,
      pourquoi: [r`La durée fait partie des cinq éléments de l'introduction.`, r`Les questions démographiques sont des questions, pas un élément de l'introduction. L'introduction contient : salutation, remerciements, durée, consentement éclairé, utilisation des données.`, r`Le consentement éclairé fait partie des cinq éléments de l'introduction.`] },
    { id: 'p8', notion: 'processus', enonce: r`« En cliquant sur Continuer, j'accepte de participer à cette étude. » Quel élément de l'introduction cette phrase apporte-t-elle ?`, choix: [r`Le consentement éclairé`, r`La confidentialité`, r`La salutation`], bonne: 0,
      pourquoi: [r`Le participant donne son accord en connaissance de cause.`, r`La confidentialité concerne l'utilisation des données (anonymat, usage pour la recherche).`, r`La salutation est la formule d'ouverture (« Cher participant »).`] },
    { id: 'p9', notion: 'processus', enonce: r`« Les informations recueillies sont anonymes et serviront uniquement à ce projet de recherche. » Cette phrase correspond à :`, choix: [r`la durée du questionnaire`, r`le consentement éclairé`, r`les informations sur l'utilisation des données (confidentialité)`], bonne: 2,
      pourquoi: [r`La durée, c'est « environ 5 minutes ».`, r`Le consentement, c'est l'accord du participant pour prendre part à l'étude.`, r`Elle dit ce qu'on fera des données et garantit l'anonymat.`] },
    { id: 'p10', notion: 'processus', enonce: r`Que contient la conclusion d'un questionnaire ?`, choix: [r`Le consentement éclairé et la durée`, r`Les remerciements aux participants et l'explication de l'objectif de l'étude`, r`Les questions filtres`], bonne: 1,
      pourquoi: [r`Ces deux éléments sont dans l'introduction.`, r`Ce sont les deux éléments que le cours place dans la conclusion.`, r`Les questions filtres sont placées juste après l'introduction.`] },
    { id: 'p11', notion: 'processus', enonce: r`D'après la structure du cours, qu'est-ce qui relie les sections thématiques entre elles ?`, choix: [r`Des phrases de transition`, r`Des questions filtres`, r`Des questions de contrôle d'attention`], bonne: 0,
      pourquoi: [r`Les questions sont organisées en sections selon le thème, avec des phrases de transition reliant les sections.`, r`Les questions filtres excluent les non éligibles, elles ne servent pas de liaison.`, r`Elles vérifient l'attention, pas le passage d'un thème à l'autre.`] },
    { id: 'p12', notion: 'processus', enonce: r`Dans l'organigramme du cours sur les plateformes de réservation en ligne, un répondant qui déclare ne PAS utiliser ces plateformes reçoit d'abord la question :`, choix: [r`« Type d'hôtel réservé »`, r`« Fréquence d'utilisation des plateformes de réservation en ligne »`, r`« Pourquoi ne pas les avoir utilisées ? »`], bonne: 2,
      pourquoi: [r`Cette question est sur la branche « Oui » : elle n'a de sens que pour un utilisateur.`, r`Même chose : on ne demande pas une fréquence d'utilisation à un non-utilisateur.`, r`C'est la première case de la branche « Non », suivie de « Autres modes de réservation utilisés ».`] },
    { id: 'p13', notion: 'processus', enonce: r`Une enquête vise les abonnés d'une salle de sport. Elle commence par « Êtes-vous abonné(e) à une salle de sport ? » et s'arrête pour ceux qui répondent non. Cette question est :`, choix: [r`une question démographique`, r`une question filtre`, r`une question de contrôle d'attention`], bonne: 1,
      pourquoi: [r`Les questions démographiques décrivent l'échantillon (âge, genre…), elles n'arrêtent pas le questionnaire.`, r`Elle exclut les participants qui ne répondent pas aux critères d'éligibilité de l'enquête.`, r`Un contrôle d'attention demande de cocher une réponse précise pour vérifier que le participant lit.`] },
    { id: 'pt1', notion: 'processus', trou: true, enonce: r`Première étape du processus de construction d'un questionnaire : définition de l'objectif et ___.`, reponses: [['conceptualisation']],
      pourquoi: r`Étape 1 : définition de l'objectif et conceptualisation (thèmes, variables, analyse statistique à mener).` },
    { id: 'pt2', notion: 'processus', trou: true, enonce: r`Les questions ___ excluent les participants qui ne répondent pas aux critères d'éligibilité de l'enquête.`, reponses: [['filtres', 'filtre']],
      pourquoi: r`Les questions filtres se placent après l'introduction et écartent les participants non éligibles.` },
    { id: 'pt3', notion: 'processus', trou: true, enonce: r`Dans l'introduction, il faut toujours recueillir le consentement ___ du participant.`, reponses: [['éclairé', 'eclaire']],
      pourquoi: r`Les cinq éléments de l'introduction : salutation, remerciements, durée, consentement éclairé, informations sur l'utilisation des données.` },
    { id: 'pt4', notion: 'processus', trou: true, enonce: r`Étape 3 du processus : tester le questionnaire, pour s'assurer qu'il fonctionne correctement, avec un test ___.`, reponses: [['pilote']],
      pourquoi: r`Étape 3 : tester le questionnaire. S'assurer qu'il fonctionne correctement, test pilote.` },
    { id: 'pt5', notion: 'processus', trou: true, enonce: r`Les questions sont organisées en sections selon le thème, reliées entre elles par des phrases de ___.`, reponses: [['transition', 'transitions']],
      pourquoi: r`Structure du questionnaire : sections par thème et phrases de transition reliant les sections entre elles.` },
    { id: 'po1', notion: 'processus', ouverte: true, enonce: r`Décrivez les trois étapes du processus de construction d'un questionnaire.`,
      modele: r`La première étape est la définition de l'objectif et la conceptualisation : on définit les thèmes à explorer, on liste les variables et on réfléchit à l'analyse statistique à mener. La deuxième est la rédaction du questionnaire : on définit l'ordre des thèmes et la structure des questions, on prépare les questions filtres, puis on formule les questions. La troisième consiste à tester le questionnaire, avec un test pilote, pour s'assurer qu'il fonctionne correctement.`,
      attendu: [r`Étape 1 : <b>définition de l'objectif et conceptualisation</b> (thèmes, variables, analyse statistique).`, r`Étape 2 : <b>rédaction</b> (ordre des thèmes, questions filtres, formulation).`, r`Étape 3 : <b>tester</b> le questionnaire, test pilote.`, r`Les étapes dans le bon ordre.`] },
    { id: 'po2', notion: 'processus', ouverte: true, enonce: r`Présentez la structure d'un questionnaire et expliquez le rôle des questions filtres.`,
      modele: r`Un questionnaire comprend une introduction, des questions filtres, les questions et une conclusion. Les questions filtres excluent les participants qui ne répondent pas aux critères d'éligibilité de l'enquête. Les questions sont organisées en sections selon le thème, reliées par des phrases de transition. La conclusion remercie les participants et explique l'objectif de l'étude.`,
      attendu: [r`Les quatre blocs : <b>introduction, questions filtres, questions, conclusion</b>.`, r`Filtres : <b>exclure</b> les participants qui ne répondent pas aux <b>critères d'éligibilité</b>.`, r`Questions en <b>sections par thème</b> avec <b>phrases de transition</b>.`, r`Conclusion : remerciements et explication de l'objectif de l'étude.`] },
    { id: 'po3', notion: 'processus', ouverte: true, enonce: r`Vous rédigez l'introduction d'un questionnaire en ligne. Quels éléments doit-elle toujours contenir ?`,
      modele: r`L'introduction doit toujours inclure une salutation, des remerciements aux participants et la durée du questionnaire. Elle recueille le consentement éclairé du participant. Elle donne enfin des informations sur l'utilisation des données, c'est-à-dire la confidentialité.`,
      attendu: [r`<b>Salutation</b> et <b>remerciements</b>.`, r`<b>Durée</b> du questionnaire.`, r`<b>Consentement éclairé</b>.`, r`<b>Informations sur l'utilisation des données</b> (confidentialité).`] },

    /* ---------------- conseils ---------------- */
    { id: 'c1', notion: 'conseils', enonce: r`La stratégie de l'entonnoir consiste à :`, choix: [r`placer les questions sensibles au début`, r`placer les questions générales et simples au début`, r`placer les questions les plus difficiles au début, tant que le répondant est frais`], bonne: 1,
      pourquoi: [r`Le cours dit l'inverse : les questions sensibles ne doivent pas être placées au début.`, r`Questions générales et simples au début : c'est la stratégie de l'entonnoir.`, r`Le début doit être simple, pour renforcer la motivation et la confiance du répondant.`] },
    { id: 'c2', notion: 'conseils', enonce: r`La première question d'un questionnaire doit viser à :`, choix: [r`renforcer la motivation et la confiance du répondant`, r`obtenir tout de suite l'information la plus sensible`, r`mesurer la variable la plus importante de l'étude`], bonne: 0,
      pourquoi: [r`C'est ce que dit le cours, dans le cadre de la stratégie de l'entonnoir.`, r`Les questions sensibles ne doivent pas être placées au début.`, r`Le cours précise que la première question peut même être sans rapport avec le sujet étudié.`] },
    { id: 'c3', notion: 'conseils', enonce: r`D'après le cours, la première question d'un questionnaire :`, choix: [r`doit obligatoirement être une question ouverte`, r`doit porter sur le cœur du sujet`, r`peut être sans rapport avec le sujet étudié`], bonne: 2,
      pourquoi: [r`Le cours ne dit rien de tel. Il demande une question qui met en confiance.`, r`Non : son but est la motivation et la confiance, pas l'information principale.`, r`Elle doit renforcer la motivation et la confiance du répondant, et peut être sans rapport avec le sujet.`] },
    { id: 'c4', notion: 'conseils', enonce: r`Où placer une question sur le revenu du foyer, jugée sensible ?`, choix: [r`En toute première question`, r`Pas au début du questionnaire`, r`Dans l'introduction, avant le consentement`], bonne: 1,
      pourquoi: [r`La première question doit mettre en confiance. Une question sensible fait l'effet inverse.`, r`Les questions sensibles ne doivent pas être placées au début.`, r`L'introduction ne contient pas de question : salutation, remerciements, durée, consentement, utilisation des données.`] },
    { id: 'c5', notion: 'conseils', enonce: r`Pour une question sensible, le cours recommande de :`, choix: [r`justifier pourquoi l'information est nécessaire`, r`la poser en premier pour s'en débarrasser`, r`la formuler de façon vague pour ne pas gêner`], bonne: 0,
      pourquoi: [r`Justifier pourquoi certaines informations sont nécessaires, en particulier pour les questions sensibles.`, r`Les questions sensibles ne doivent pas être placées au début.`, r`Une formulation vague donne une question ambiguë, donc des données peu fiables.`] },
    { id: 'c6', notion: 'conseils', enonce: r`Quels sont les trois moyens cités par le cours pour minimiser l'effort et la fatigue des participants ?`, choix: [r`Des questions filtres, l'option « ne sait pas », le rappel assisté`, r`Une salutation, des remerciements, un consentement éclairé`, r`Des instructions claires, le format des questions, des questionnaires courts`], bonne: 2,
      pourquoi: [r`Ce sont les parades contre les répondants mal informés et les erreurs de mémoire.`, r`Ce sont des éléments de l'introduction.`, r`Ce sont les trois points listés sous « minimiser l'effort et la fatigue des participants ».`] },
    { id: 'c7', notion: 'conseils', enonce: r`Des questions « clairement définies » précisent :`, choix: [r`l'âge, le genre et le niveau d'études`, r`qui, quoi, quand, pourquoi et comment`, r`l'omission, le télescopage et la création`], bonne: 1,
      pourquoi: [r`Ce sont des questions démographiques.`, r`C'est la formule du cours.`, r`Ce sont les trois erreurs de mémoire du répondant.`] },
    { id: 'c8', notion: 'conseils', enonce: r`Un questionnaire de 80 questions, toutes sur de longues grilles. Quel conseil du cours ignore-t-il le plus directement ?`, choix: [r`Être concis et minimiser l'effort et la fatigue des participants`, r`Justifier les questions sensibles`, r`Inclure des questions démographiques`], bonne: 0,
      pourquoi: [r`Le cours demande d'être concis et de faire des questionnaires courts pour limiter la fatigue.`, r`Ce conseil concerne la justification des informations demandées, pas la longueur.`, r`Ce conseil sert à décrire l'échantillon, il ne dit rien de la longueur.`] },
    { id: 'c9', notion: 'conseils', enonce: r`Quel conseil du cours porte sur le lieu et les conditions dans lesquels la personne répond ?`, choix: [r`Vérifier le style et la lisibilité`, r`La stratégie de l'entonnoir`, r`Prendre en compte le contexte dans lequel se déroule l'entretien`], bonne: 2,
      pourquoi: [r`Ce conseil porte sur la rédaction du texte.`, r`Ce conseil porte sur l'ordre des questions.`, r`C'est exactement ce conseil : le contexte dans lequel se déroule l'entretien.`] },
    { id: 'ct1', notion: 'conseils', trou: true, enonce: r`Placer les questions générales et simples au début : c'est la stratégie de l'___.`, reponses: [['entonnoir']],
      pourquoi: r`Stratégie de l'entonnoir : questions générales et simples au début.` },
    { id: 'ct2', notion: 'conseils', trou: true, enonce: r`Les questions ___ ne doivent pas être placées au début, et il faut justifier pourquoi ces informations sont nécessaires.`, reponses: [['sensibles', 'sensible']],
      pourquoi: r`Les questions sensibles ne se placent pas au début, et on justifie pourquoi on en a besoin.` },
    { id: 'ct3', notion: 'conseils', trou: true, enonce: r`La première question doit viser à renforcer la motivation et la ___ du répondant.`, reponses: [['confiance']],
      pourquoi: r`La première question renforce la motivation et la confiance. Elle peut être sans rapport avec le sujet étudié.` },
    { id: 'ct4', notion: 'conseils', trou: true, enonce: r`Des instructions claires, un bon format de questions et des questionnaires courts servent à minimiser l'effort et la ___ des participants.`, reponses: [['fatigue']],
      pourquoi: r`Minimiser l'effort et la fatigue des participants : instructions claires, format des questions, questionnaires courts.` },
    { id: 'co1', notion: 'conseils', ouverte: true, enonce: r`Expliquez la stratégie de l'entonnoir. Que dit le cours de la première question et des questions sensibles ?`,
      modele: r`La stratégie de l'entonnoir consiste à placer les questions générales et simples au début du questionnaire. La première question doit viser à renforcer la motivation et la confiance du répondant ; elle peut même être sans rapport avec le sujet étudié. Les questions sensibles ne doivent pas être placées au début, et il faut justifier pourquoi ces informations sont nécessaires.`,
      attendu: [r`<b>Questions générales et simples au début</b>.`, r`Première question : <b>motivation et confiance</b> du répondant, éventuellement sans rapport avec le sujet.`, r`Questions <b>sensibles</b> : pas au début.`, r`<b>Justifier</b> pourquoi l'information est nécessaire.`] },
    { id: 'co2', notion: 'conseils', ouverte: true, enonce: r`Un ami vous montre son questionnaire : très long, sans consignes, avec des questions vagues. Quels conseils du cours lui donnez-vous ?`,
      modele: r`Il doit être concis et minimiser l'effort et la fatigue des participants, grâce à des instructions claires, un format de questions adapté et un questionnaire court. Ses questions doivent être clairement définies : qui, quoi, quand, pourquoi et comment. Il doit enfin vérifier le style et la lisibilité, et tenir compte du contexte dans lequel les personnes répondront.`,
      attendu: [r`<b>Être concis</b>, questionnaire court.`, r`<b>Minimiser l'effort et la fatigue</b> : instructions claires, format des questions.`, r`Questions <b>clairement définies</b> : qui, quoi, quand, pourquoi et comment.`, r`Style et lisibilité, contexte de l'entretien.`] },

    /* ---------------- eviter ---------------- */
    { id: 'e1', notion: 'eviter', enonce: r`Une question à double détente est :`, choix: [r`une question qui en pose en réalité deux à la fois`, r`une question qui peut être interprétée différemment par les répondants`, r`une question posée deux fois pour vérifier l'attention`], bonne: 0,
      pourquoi: [r`C'est la définition du cours.`, r`C'est la définition de la question ambiguë.`, r`Vérifier l'attention est le rôle de la question de contrôle d'attention, qui demande de cocher une réponse précise.`] },
    { id: 'e2', notion: 'eviter', enonce: r`« Êtes-vous satisfait de l'accueil et des horaires du magasin ? » Quel défaut reconnais-tu ?`, choix: [r`Un mot ambigu de fréquence`, r`Une question à double détente`, r`Une question de contrôle d'attention mal placée`], bonne: 1,
      pourquoi: [r`Il n'y a ni « souvent », ni « parfois », ni « régulièrement » dans cette question.`, r`Elle pose deux questions à la fois : l'accueil et les horaires.`, r`Elle ne demande pas de cocher une réponse imposée : ce n'est pas un contrôle d'attention.`] },
    { id: 'e3', notion: 'eviter', enonce: r`Pourquoi une question ambiguë pose-t-elle problème ?`, choix: [r`Elle exclut les participants non éligibles`, r`Elle allonge la durée du questionnaire`, r`Elle peut être interprétée différemment par les répondants, ce qui rend les données peu fiables`], bonne: 2,
      pourquoi: [r`Exclure les non éligibles est le rôle (voulu) de la question filtre.`, r`Le problème n'est pas la longueur mais le sens.`, r`Si chacun comprend autre chose, les réponses ne mesurent pas la même chose.`] },
    { id: 'e4', notion: 'eviter', enonce: r`Pour mesurer une fréquence, quelle liste de modalités le cours recommande-t-il ?`, choix: [r`« Jamais, occasionnellement, parfois, souvent, régulièrement »`, r`« Moins d'une fois, 1 à 2 fois par semaine, 3 à 4 fois par semaine, 5 à 6 fois par semaine, tous les jours »`, r`« Rarement, de temps en temps, fréquemment »`], bonne: 1,
      pourquoi: [r`C'est la liste des mots ambigus, à éviter.`, r`Des fréquences chiffrées : tout le monde comprend la même chose.`, r`Encore des mots vagues, du même genre que « parfois » et « souvent ».`] },
    { id: 'e5', notion: 'eviter', enonce: r`Lequel de ces termes est un « mot ambigu » selon le cours ?`, choix: [r`« Régulièrement »`, r`« Tous les jours »`, r`« 3 à 4 fois par semaine »`], bonne: 0,
      pourquoi: [r`Il figure dans la liste : jamais, occasionnellement, parfois, souvent, régulièrement.`, r`C'est une des modalités précises que le cours oppose aux mots ambigus.`, r`C'est une fréquence chiffrée, donc précise.`] },
    { id: 'e6', notion: 'eviter', enonce: r`Une question à double détente en pose en réalité deux à la fois. Quelle correction en découle logiquement ?`, choix: [r`Ajouter l'option « ne sait pas »`, r`Passer à une échelle à 7 points`, r`La couper en deux questions distinctes`], bonne: 2,
      pourquoi: [r`« Ne sait pas » aide le répondant mal informé, mais la question pose toujours deux choses à la fois.`, r`Changer l'échelle ne change rien : la question pose toujours deux choses à la fois.`, r`Puisqu'elle pose deux questions à la fois, on en fait deux questions séparées. La diapositive ne donne que la définition : la correction s'en déduit.`] },
    { id: 'e7', notion: 'eviter', enonce: r`Lequel de ces éléments figure dans la liste « ce qu'il faut éviter » du cours ?`, choix: [r`Les questions filtres`, r`Les alternatives implicites`, r`Les questions démographiques`], bonne: 1,
      pourquoi: [r`Les questions filtres sont au contraire recommandées (« ce qu'il faut faire »).`, r`La liste : questions à double détente, questions orientées, alternatives implicites, questions ambiguës, mots ambigus.`, r`Les questions démographiques font partie de ce que tout questionnaire devrait inclure.`] },
    { id: 'e8', notion: 'eviter', enonce: r`« Allez-vous souvent au cinéma ? Oui / Non. » Quel est le problème principal ?`, choix: [r`Le mot ambigu « souvent »`, r`C'est une question à double détente`, r`C'est une question démographique`], bonne: 0,
      pourquoi: [r`« Souvent » ne veut pas dire la même chose pour chacun. Mieux : proposer des fréquences chiffrées.`, r`Elle ne pose qu'une seule question.`, r`Les questions démographiques portent sur l'âge, le genre, le niveau d'études, le pays.`] },
    { id: 'e9', notion: 'eviter', enonce: r`Remplacer « parfois » par « 1 à 2 fois par semaine » sert à :`, choix: [r`raccourcir le questionnaire`, r`éviter une question à double détente`, r`faire en sorte que tous les répondants comprennent la même chose`], bonne: 2,
      pourquoi: [r`La modalité n'est pas plus courte. Le but est la précision.`, r`La double détente concerne une question qui en contient deux, pas le vocabulaire de fréquence.`, r`Un mot ambigu est interprété différemment selon les personnes. Une fréquence chiffrée ne l'est pas.`] },
    { id: 'et1', notion: 'eviter', trou: true, enonce: r`Une question qui en pose en réalité deux à la fois est une question à double ___.`, reponses: [['détente', 'detente']],
      pourquoi: r`Question à double détente : une question qui en pose en réalité deux à la fois.` },
    { id: 'et2', notion: 'eviter', trou: true, enonce: r`Une question ___ peut être interprétée différemment par les répondants, ce qui rend les données peu fiables.`, reponses: [['ambiguë', 'ambigue', 'ambigüe']],
      pourquoi: r`Questions ambiguës : plusieurs interprétations possibles, donc données peu fiables.` },
    { id: 'et3', notion: 'eviter', trou: true, enonce: r`Le cours appelle « jamais », « parfois », « souvent » et « régulièrement » des mots ___, à remplacer par des fréquences chiffrées.`, reponses: [['ambigus', 'ambigu']],
      pourquoi: r`Mots ambigus : jamais, occasionnellement, parfois, souvent, régulièrement.` },
    { id: 'et4', notion: 'eviter', trou: true, enonce: r`Les cinq choses à éviter : questions à double détente, questions orientées, alternatives ___, questions ambiguës et mots ambigus.`, reponses: [['implicites', 'implicite']],
      pourquoi: r`Les alternatives implicites figurent dans la liste « ce qu'il faut éviter ».` },
    { id: 'eo1', notion: 'eviter', ouverte: true, enonce: r`Qu'est-ce qu'une question à double détente ? Donnez un exemple et corrigez-le.`,
      modele: r`Une question à double détente est une question qui en pose en réalité deux à la fois. Par exemple : « Êtes-vous satisfait du prix et de la qualité de nos produits ? ». Le répondant satisfait de la qualité mais pas du prix ne peut pas répondre. On la corrige en posant deux questions distinctes, une sur le prix et une sur la qualité. (La diapositive ne donne que la définition : l'exemple est à inventer, et la correction se déduit de la définition.)`,
      attendu: [r`La définition du cours : une question qui en pose <b>deux à la fois</b>.`, r`Un <b>exemple</b> de ton choix, avec deux sujets dans la même question.`, r`La <b>correction</b>, déduite de la définition : deux questions séparées.`] },
    { id: 'eo2', notion: 'eviter', ouverte: true, enonce: r`Un questionnaire propose les réponses « jamais, parfois, souvent, régulièrement » à la question « À quelle fréquence faites-vous du sport ? ». Critiquez et proposez une amélioration.`,
      modele: r`Ces modalités sont des mots ambigus : « souvent » ou « régulièrement » peuvent être interprétés différemment par les répondants, ce qui rend les données peu fiables. Il faut les remplacer par des fréquences précises : moins d'une fois, 1 à 2 fois par semaine, 3 à 4 fois par semaine, 5 à 6 fois par semaine, tous les jours.`,
      attendu: [r`Le diagnostic : des <b>mots ambigus</b>.`, r`La conséquence : interprétations différentes, <b>données peu fiables</b>.`, r`La correction : des <b>fréquences chiffrées</b> (« 1 à 2 fois par semaine »…).`] },

    /* ---------------- inclure ---------------- */
    { id: 'i1', notion: 'inclure', enonce: r`Quelles questions démographiques le cours cite-t-il ?`, choix: [r`Omission, télescopage, création`, r`Âge, genre, niveau d'études, pays de résidence / nationalité`, r`Salutation, durée, consentement, confidentialité`], bonne: 1,
      pourquoi: [r`Ce sont les trois erreurs de mémoire du répondant.`, r`Ce sont les quatre exemples de la diapositive « questions démographiques ».`, r`Ce sont des éléments de l'introduction.`] },
    { id: 'i2', notion: 'inclure', enonce: r`À quoi servent d'abord les questions démographiques ?`, choix: [r`À décrire l'échantillon et à évaluer sa représentativité`, r`À exclure les participants inattentifs`, r`À exclure les participants non éligibles`], bonne: 0,
      pourquoi: [r`Elles fournissent des informations essentielles pour décrire l'échantillon et évaluer sa représentativité.`, r`C'est le rôle de la question de contrôle d'attention.`, r`C'est le rôle des questions filtres.`] },
    { id: 'i3', notion: 'inclure', enonce: r`Quel autre usage des variables démographiques le cours mentionne-t-il ?`, choix: [r`Obtenir le consentement éclairé`, r`Mesurer la durée du questionnaire`, r`Analyser d'éventuelles différences entre les groupes de répondants`], bonne: 2,
      pourquoi: [r`Le consentement se recueille dans l'introduction.`, r`La durée se mesure pendant le test pilote.`, r`Par exemple comparer les réponses selon l'âge ou le genre.`] },
    { id: 'i4', notion: 'inclure', enonce: r`Le but d'une question de contrôle d'attention est de :`, choix: [r`vérifier l'éligibilité du participant`, r`vérifier si les participants remplissent le questionnaire avec attention`, r`aider la mémoire du participant`], bonne: 1,
      pourquoi: [r`L'éligibilité se vérifie avec une question filtre.`, r`C'est sa définition : repérer ceux qui répondent sans lire.`, r`La mémoire du répondant est un autre point du cours, pour lequel la diapositive cite le rappel assisté.`] },
    { id: 'i5', notion: 'inclure', enonce: r`Que fait-on des réponses des participants qui échouent au contrôle d'attention ?`, choix: [r`On les exclut de l'analyse`, r`On les garde, en leur donnant moins de poids`, r`On renvoie le questionnaire à ces participants`], bonne: 0,
      pourquoi: [r`Elles doivent être exclues de l'analyse afin de garantir la qualité des données.`, r`Le cours ne parle pas de pondération : il demande l'exclusion.`, r`Le cours ne prévoit pas de seconde chance : les réponses sont exclues.`] },
    { id: 'i6', notion: 'inclure', enonce: r`« Veuillez indiquer que vous avez lu attentivement cette question en sélectionnant "Rarement" ci-dessous. » Il s'agit :`, choix: [r`d'une question filtre`, r`d'une question démographique`, r`d'une question de contrôle d'attention`], bonne: 2,
      pourquoi: [r`Une question filtre porte sur l'éligibilité (es-tu concerné par l'enquête ?).`, r`Elle ne demande ni l'âge, ni le genre, ni le niveau d'études, ni le pays.`, r`C'est l'un des deux exemples du cours. Toute réponse autre que « Rarement » signale un manque d'attention.`] },
    { id: 'i7', notion: 'inclure', enonce: r`Combien de questions de contrôle d'attention le cours demande-t-il d'inclure ?`, choix: [r`Au moins une`, r`Exactement une par page`, r`Aucune si le questionnaire est court`], bonne: 0,
      pourquoi: [r`« Inclure au moins une question de contrôle d'attention. »`, r`Le cours ne fixe pas de nombre par page.`, r`Le cours la range dans « ce que tout questionnaire devrait inclure », sans exception pour les questionnaires courts.`] },
    { id: 'i8', notion: 'inclure', enonce: r`La consigne demande de sélectionner « Tout à fait d'accord ». Un participant coche « D'accord ». Il est :`, choix: [r`considéré comme attentif, car sa réponse est proche`, r`considéré comme inattentif`, r`considéré comme non éligible`], bonne: 1,
      pourquoi: [r`Il n'y a pas de « presque » : seule la réponse demandée compte.`, r`Les participants qui ne sélectionnent pas la réponse demandée sont considérés comme inattentifs.`, r`L'éligibilité relève des questions filtres, pas du contrôle d'attention.`] },
    { id: 'i9', notion: 'inclure', enonce: r`Pourquoi les réponses données sans réelle attention posent-elles problème ?`, choix: [r`Elles faussent la durée annoncée dans l'introduction`, r`Elles empêchent de publier le questionnaire`, r`Elles peuvent compromettre la qualité et la fiabilité des données`], bonne: 2,
      pourquoi: [r`La durée annoncée n'a rien à voir : le problème est dans les réponses elles-mêmes.`, r`La publication a déjà eu lieu quand les gens répondent.`, r`C'est la raison donnée par le cours pour inclure un contrôle d'attention.`] },
    { id: 'it1', notion: 'inclure', trou: true, enonce: r`Les questions démographiques fournissent des informations essentielles pour décrire l'___ et évaluer sa ___.`, reponses: [['échantillon', 'echantillon'], ['représentativité', 'representativite']],
      pourquoi: r`Elles servent à décrire l'échantillon et à évaluer sa représentativité.` },
    { id: 'it2', notion: 'inclure', trou: true, enonce: r`Une question de contrôle d'___ vérifie si les participants remplissent le questionnaire sérieusement, en leur demandant de cocher une réponse précise.`, reponses: [['attention']],
      pourquoi: r`Question de contrôle d'attention : au moins une par questionnaire.` },
    { id: 'it3', notion: 'inclure', trou: true, enonce: r`Les réponses des participants qui échouent au contrôle d'attention doivent être ___ de l'analyse.`, reponses: [['exclues', 'exclue', 'exclus', 'écartées', 'retirées', 'supprimées']],
      pourquoi: r`Elles doivent être exclues de l'analyse afin de garantir la qualité des données.` },
    { id: 'it4', notion: 'inclure', trou: true, enonce: r`Âge, genre, niveau d'études, pays de résidence : ce sont des questions ___.`, reponses: [['démographiques', 'demographiques', 'démographique', 'sociodémographiques']],
      pourquoi: r`Questions démographiques : âge, genre, niveau d'études, pays de résidence / nationalité.` },
    { id: 'io1', notion: 'inclure', ouverte: true, enonce: r`Pourquoi faut-il inclure des questions démographiques dans un questionnaire ? Citez-en quatre.`,
      modele: r`Les questions démographiques (âge, genre, niveau d'études, pays de résidence ou nationalité) fournissent des informations essentielles pour décrire l'échantillon et évaluer sa représentativité. Elles permettent aussi d'analyser d'éventuelles différences entre les groupes de répondants.`,
      attendu: [r`Quatre exemples : <b>âge, genre, niveau d'études, pays de résidence / nationalité</b>.`, r`<b>Décrire l'échantillon</b>.`, r`<b>Évaluer sa représentativité</b>.`, r`Analyser les <b>différences entre groupes</b> de répondants.`] },
    { id: 'io2', notion: 'inclure', ouverte: true, enonce: r`Qu'est-ce qu'une question de contrôle d'attention ? Donnez un exemple et dites ce que l'on fait des participants qui y échouent.`,
      modele: r`C'est une question qui vérifie si les participants remplissent le questionnaire avec attention, car des réponses données sans attention peuvent compromettre la qualité et la fiabilité des données. Exemple : « Veuillez sélectionner "Tout à fait d'accord" pour cette affirmation. » Les participants qui ne sélectionnent pas la réponse demandée sont considérés comme inattentifs, et leurs réponses sont exclues de l'analyse.`,
      attendu: [r`Le but : vérifier que le participant répond <b>avec attention</b>.`, r`L'enjeu : <b>qualité et fiabilité</b> des données.`, r`Un <b>exemple</b> où la réponse à cocher est imposée.`, r`Échec : réponses <b>exclues de l'analyse</b>.`] },

    /* ---------------- repondant ---------------- */
    { id: 'r1', notion: 'repondant', enonce: r`Que font en général les répondants mal informés sur le sujet d'une question ?`, choix: [r`Ils abandonnent le questionnaire`, r`Ils répondent quand même`, r`Ils signalent d'eux-mêmes qu'ils ne savent pas`], bonne: 1,
      pourquoi: [r`Le cours dit l'inverse : ils ont tendance à répondre.`, r`Les répondants ont tendance à répondre même s'ils sont mal informés, voire pas informés du tout.`, r`Justement non : c'est pourquoi il faut leur proposer l'option « ne sait pas ».`] },
    { id: 'r2', notion: 'repondant', enonce: r`Quelles sont les deux parades du cours contre les réponses de personnes mal informées ?`, choix: [r`Les questions filtres et l'option « ne sait pas »`, r`Le rappel assisté et le test pilote`, r`Les questions démographiques et le contrôle d'attention`], bonne: 0,
      pourquoi: [r`Le filtre exclut ceux qui ne pourraient pas fournir de données utiles ; « ne sait pas » offre une sortie.`, r`Le rappel assisté répond aux erreurs de mémoire, le test pilote aux défauts du questionnaire.`, r`Ce sont les deux éléments que tout questionnaire devrait inclure, pour d'autres raisons.`] },
    { id: 'r3', notion: 'repondant', enonce: r`L'omission est :`, choix: [r`une compression temporelle`, r`le fait de se souvenir d'un événement qui ne s'est pas produit`, r`l'incapacité à se souvenir d'un événement`], bonne: 2,
      pourquoi: [r`C'est la définition du télescopage.`, r`C'est la définition de la création.`, r`Omission : l'événement a eu lieu mais le répondant ne s'en souvient pas.`] },
    { id: 'r4', notion: 'repondant', enonce: r`Le télescopage est :`, choix: [r`une compression temporelle`, r`l'incapacité à se souvenir d'un événement`, r`le fait de répondre sans lire la question`], bonne: 0,
      pourquoi: [r`C'est la définition du cours : le temps est « comprimé ».`, r`C'est l'omission.`, r`C'est de l'inattention, repérée par la question de contrôle d'attention.`] },
    { id: 'r5', notion: 'repondant', enonce: r`Dans les erreurs de mémoire, la « création » désigne :`, choix: [r`la rédaction d'une nouvelle question`, r`le fait de se souvenir d'un événement qui ne s'est en réalité pas produit`, r`l'oubli d'un événement`], bonne: 1,
      pourquoi: [r`Ici « création » est une erreur de mémoire du répondant, pas une tâche du rédacteur.`, r`C'est la définition du cours.`, r`L'oubli d'un événement, c'est l'omission.`] },
    { id: 'r6', notion: 'repondant', enonce: r`À la question « Combien de fois avez-vous commandé un repas en ligne ce mois-ci ? », Inès compte aussi deux commandes qui datent du mois précédent. Quelle erreur commet-elle ?`, choix: [r`Une omission`, r`Une création`, r`Un télescopage`], bonne: 2,
      pourquoi: [r`Elle n'oublie rien : elle en compte trop.`, r`Ces commandes ont bien eu lieu. Elles sont seulement mal datées.`, r`Compression temporelle : des événements plus anciens sont ramenés dans la période demandée.`] },
    { id: 'r7', notion: 'repondant', enonce: r`Paul affirme avoir vu la semaine dernière une publicité qui n'a en réalité jamais été diffusée. C'est :`, choix: [r`une création`, r`un télescopage`, r`une omission`], bonne: 0,
      pourquoi: [r`Il se souvient d'un événement qui ne s'est pas produit.`, r`Le télescopage déplace dans le temps un événement réel. Ici l'événement n'existe pas.`, r`L'omission est un oubli. Ici c'est un souvenir en trop.`] },
    { id: 'r8', notion: 'repondant', enonce: r`Quelle parade le cours cite-t-il pour tenir compte de la mémoire du répondant ?`, choix: [r`La stratégie de l'entonnoir`, r`Le rappel assisté`, r`La question de contrôle d'attention`], bonne: 1,
      pourquoi: [r`L'entonnoir règle l'ordre des questions, pas la mémoire.`, r`C'est le terme donné par le cours sous « tenir compte de la mémoire du répondant ».`, r`Elle repère l'inattention, pas les erreurs de mémoire.`] },
    { id: 'r9', notion: 'repondant', enonce: r`D'après le cours, quand on interroge les répondants sur leur fréquence d'utilisation, ils ont tendance à :`, choix: [r`la sous-estimer`, r`la donner exactement`, r`la surestimer`], bonne: 2,
      pourquoi: [r`Le cours dit l'inverse.`, r`La mémoire n'est pas fiable : omission, télescopage, création.`, r`« Les répondants ont tendance à surestimer leur fréquence d'utilisation. »`] },
    { id: 'r10', notion: 'repondant', enonce: r`Tom a commandé sur une application il y a deux semaines, mais il ne s'en souvient plus et répond « aucune commande ce mois-ci ». C'est :`, choix: [r`une omission`, r`un télescopage`, r`une création`], bonne: 0,
      pourquoi: [r`Incapacité à se souvenir d'un événement qui a bien eu lieu.`, r`Le télescopage est une erreur de date, pas un oubli.`, r`La création ajoute un événement qui n'a pas eu lieu. Ici il en manque un.`] },
    { id: 'rt1', notion: 'repondant', trou: true, enonce: r`Parmi les trois erreurs de mémoire du cours (avec le télescopage et la création), l'incapacité à se souvenir d'un événement s'appelle l'___.`, reponses: [['omission']],
      pourquoi: r`Omission : incapacité à se souvenir d'un événement.` },
    { id: 'rt2', notion: 'repondant', trou: true, enonce: r`Erreur de mémoire qui correspond à une compression temporelle : le ___.`, reponses: [['télescopage', 'telescopage']],
      pourquoi: r`Télescopage : compression temporelle.` },
    { id: 'rt3', notion: 'repondant', trou: true, enonce: r`Troisième erreur de mémoire du cours, avec l'omission et le télescopage : se souvenir d'un événement qui ne s'est en réalité pas produit, c'est la ___.`, reponses: [['création', 'creation']],
      pourquoi: r`Création : se souvenir d'un événement qui ne s'est en réalité pas produit.` },
    { id: 'rt4', notion: 'repondant', trou: true, enonce: r`Les répondants ont tendance à ___ leur fréquence d'utilisation.`, reponses: [['surestimer', 'surévaluer']],
      pourquoi: r`Le cours : les répondants ont tendance à surestimer leur fréquence d'utilisation.` },
    { id: 'rt5', notion: 'repondant', trou: true, enonce: r`Pour tenir compte de la mémoire du répondant, on utilise le rappel ___.`, reponses: [['assisté', 'assiste']],
      pourquoi: r`Le rappel assisté est la parade citée par le cours.` },
    { id: 'ro1', notion: 'repondant', ouverte: true, enonce: r`Citez et définissez les trois erreurs de mémoire du répondant. Quelle tendance des répondants et quelle parade le cours indique-t-il ?`,
      modele: r`L'omission est l'incapacité à se souvenir d'un événement. Le télescopage est une compression temporelle. La création consiste à se souvenir d'un événement qui ne s'est en réalité pas produit. Le cours note que les répondants ont tendance à surestimer leur fréquence d'utilisation ; pour tenir compte de leur mémoire, on utilise le rappel assisté.`,
      attendu: [r`<b>Omission</b> : incapacité à se souvenir d'un événement.`, r`<b>Télescopage</b> : compression temporelle.`, r`<b>Création</b> : souvenir d'un événement qui ne s'est pas produit.`, r`Tendance à <b>surestimer</b> la fréquence d'utilisation.`, r`Parade : le <b>rappel assisté</b>.`] },
    { id: 'ro2', notion: 'repondant', ouverte: true, enonce: r`Vous craignez que certains participants répondent à des questions sur un service qu'ils ne connaissent pas. Que recommande le cours ?`,
      modele: r`Les répondants ont tendance à répondre même s'ils sont mal informés, voire pas informés du tout. Il faut donc inclure des questions filtres, qui permettent d'exclure les participants qui ne seraient pas en mesure de fournir des données utiles. On peut aussi inclure l'option « ne sait pas ». Pour écarter les participants non éligibles, la question filtre est préférable à l'option « ne sait pas ».`,
      attendu: [r`Le constat : on répond <b>même mal informé</b>.`, r`<b>Questions filtres</b> : exclure ceux qui ne peuvent pas fournir de données utiles.`, r`Option <b>« ne sait pas »</b>.`, r`Le filtre est préférable pour les participants <b>non éligibles</b>.`] },

    /* ---------------- pilote ---------------- */
    { id: 'pi1', notion: 'pilote', enonce: r`Le test pilote appartient à quelle étape du processus ?`, choix: [r`Étape 1 : définition de l'objectif et conceptualisation`, r`Étape 2 : rédaction du questionnaire`, r`Étape 3 : tester le questionnaire`], bonne: 2,
      pourquoi: [r`L'étape 1 fixe les thèmes, les variables et l'analyse statistique.`, r`L'étape 2 écrit le questionnaire. On ne teste qu'ensuite.`, r`Étape 3 : s'assurer que le questionnaire fonctionne correctement, test pilote.`] },
    { id: 'pi2', notion: 'pilote', enonce: r`Le pilote informel consiste à :`, choix: [r`demander à un petit échantillon de convenance de répondre, puis recueillir ses réactions`, r`être présent pendant que le participant répond`, r`interroger un large échantillon pour vérifier la fiabilité de l'échelle`], bonne: 0,
      pourquoi: [r`C'est la définition du cours.`, r`C'est le pilote accompagné.`, r`C'est le pilote à grande échelle.`] },
    { id: 'pi3', notion: 'pilote', enonce: r`Le pilote accompagné se reconnaît au fait que :`, choix: [r`l'échantillon est large`, r`vous êtes présent lors du test, et le participant vous fait part de son ressenti`, r`les réponses ne sont pas enregistrées`], bonne: 1,
      pourquoi: [r`Le large échantillon caractérise le pilote à grande échelle.`, r`C'est la définition du cours.`, r`C'est une propriété du bouton Preview de Qualtrics, pas un type de pilote.`] },
    { id: 'pi4', notion: 'pilote', enonce: r`À quoi sert un pilote à grande échelle ?`, choix: [r`À recueillir le ressenti d'un participant en direct`, r`À remplacer la collecte de données`, r`À vérifier la fiabilité de l'échelle`], bonne: 2,
      pourquoi: [r`C'est le pilote accompagné.`, r`Un pilote reste un test : il précède la collecte, il ne la remplace pas.`, r`Large échantillon, pour les études d'ampleur, permettant de vérifier la fiabilité de l'échelle.`] },
    { id: 'pi5', notion: 'pilote', enonce: r`Tu t'assois à côté d'un camarade pendant qu'il remplit ton questionnaire, et il te dit à voix haute ce qu'il comprend mal. C'est un pilote :`, choix: [r`accompagné`, r`informel`, r`à grande échelle`], bonne: 0,
      pourquoi: [r`Tu es présent lors du test, et le participant te fait part de son ressenti.`, r`Le pilote informel se définit par un petit échantillon de convenance dont on recueille les réactions ensuite. Ici, ce qui compte est ta présence pendant le test.`, r`Un seul camarade n'est pas un large échantillon.`] },
    { id: 'pi6', notion: 'pilote', enonce: r`Un institut prépare une enquête nationale et veut vérifier la fiabilité de son échelle avant le lancement. Quel pilote lui faut-il ?`, choix: [r`Un pilote informel`, r`Un pilote à grande échelle`, r`Un pilote accompagné`], bonne: 1,
      pourquoi: [r`Un petit échantillon de convenance ne suffit pas pour vérifier la fiabilité d'une échelle.`, r`Large échantillon, pour les études d'ampleur, permettant de vérifier la fiabilité de l'échelle.`, r`Le pilote accompagné recueille un ressenti, pas une mesure de fiabilité.`] },
    { id: 'pi7', notion: 'pilote', enonce: r`Laquelle de ces questions fait partie de la liste du test pilote ?`, choix: [r`« L'échantillon est-il représentatif ? »`, r`« Les hypothèses sont-elles confirmées ? »`, r`« Combien de temps prend le questionnaire ? »`], bonne: 2,
      pourquoi: [r`La représentativité s'évalue avec les questions démographiques, après la collecte.`, r`Cela relève de l'analyse des données, pas du test du questionnaire.`, r`Elle figure dans la liste, avec la compréhension des questions et des instructions, l'enchaînement, les erreurs et la technologie.`] },
    { id: 'pi8', notion: 'pilote', enonce: r`Le pilote à grande échelle est prévu pour :`, choix: [r`les études d'ampleur`, r`toutes les études, même les plus petites`, r`les entretiens individuels`], bonne: 0,
      pourquoi: [r`« Large échantillon (pour les études d'ampleur). »`, r`Le cours le réserve aux études d'ampleur, pas à toutes les études.`, r`Le test pilote porte ici sur un questionnaire, pas sur un entretien.`] },
    { id: 'pi9', notion: 'pilote', enonce: r`Le pilote informel s'appuie sur :`, choix: [r`un large échantillon`, r`un petit échantillon de convenance`, r`toute la population étudiée`], bonne: 1,
      pourquoi: [r`Le large échantillon, c'est le pilote à grande échelle.`, r`On demande à un petit échantillon de convenance de répondre, puis on recueille ses réactions.`, r`Aucun pilote n'interroge toute la population.`] },
    { id: 'pit1', notion: 'pilote', trou: true, enonce: r`Pilote ___ : demander à un petit échantillon de convenance de répondre, puis recueillir ses réactions au questionnaire.`, reponses: [['informel']],
      pourquoi: r`Pilote informel : petit échantillon de convenance, réactions recueillies ensuite.` },
    { id: 'pit2', notion: 'pilote', trou: true, enonce: r`Pilote ___ : vous êtes présent lors du test pilote, et le participant vous fait part de son ressenti.`, reponses: [['accompagné', 'accompagne']],
      pourquoi: r`Pilote accompagné : le mot-clé est la présence du chercheur.` },
    { id: 'pit3', notion: 'pilote', trou: true, enonce: r`Le pilote à grande échelle utilise un large échantillon et permet de vérifier la ___ de l'échelle.`, reponses: [['fiabilité', 'fiabilite']],
      pourquoi: r`Pilote à grande échelle : large échantillon (études d'ampleur), fiabilité de l'échelle.` },
    { id: 'pit4', notion: 'pilote', trou: true, enonce: r`Le pilote informel interroge un petit échantillon de ___.`, reponses: [['convenance']],
      pourquoi: r`Un échantillon de convenance : des personnes faciles à joindre.` },
    { id: 'pio1', notion: 'pilote', ouverte: true, enonce: r`À quoi sert un test pilote ? Citez au moins quatre points qu'il permet de vérifier.`,
      modele: r`Le test pilote est la troisième étape de la construction d'un questionnaire : il sert à s'assurer que le questionnaire fonctionne correctement avant la collecte. Il vérifie notamment que les répondants comprennent les questions et les instructions, que le questionnaire s'enchaîne correctement, combien de temps il prend, si des erreurs ont été commises et si la technologie fonctionne.`,
      attendu: [r`Le but : s'assurer que le questionnaire <b>fonctionne correctement</b> (étape 3).`, r`<b>Compréhension</b> des questions et des instructions.`, r`<b>Enchaînement</b> et <b>durée</b> du questionnaire.`, r`<b>Erreurs</b> et fonctionnement de la <b>technologie</b>.`] },
    { id: 'pio2', notion: 'pilote', ouverte: true, enonce: r`Comparez les trois types de test pilote présentés dans le cours.`,
      modele: r`Dans le pilote informel, on demande à un petit échantillon de convenance de répondre, puis on recueille ses réactions au questionnaire. Dans le pilote accompagné, on est présent lors du test et le participant fait part de son ressenti. Le pilote à grande échelle s'appuie sur un large échantillon, pour les études d'ampleur, et permet de vérifier la fiabilité de l'échelle.`,
      attendu: [r`<b>Informel</b> : petit échantillon de convenance, réactions recueillies ensuite.`, r`<b>Accompagné</b> : présence lors du test, ressenti du participant.`, r`<b>À grande échelle</b> : large échantillon, études d'ampleur.`, r`Grande échelle : vérifier la <b>fiabilité de l'échelle</b>.`] },
    { id: 'pio3', notion: 'pilote', ouverte: true, enonce: r`Votre groupe a terminé son questionnaire pour un projet de cours. Quel type de test pilote recommandez-vous avant de lancer la collecte, et pourquoi ?`,
      modele: r`Le cours ne tranche pas ce cas : la réponse se déduit des définitions. Pour un projet de cours, un pilote informel ou accompagné convient. On fait répondre un petit échantillon de convenance et on recueille ses réactions, ou bien on reste présent pendant qu'un participant répond pour qu'il nous fasse part de son ressenti. Le pilote à grande échelle demande un large échantillon et concerne les études d'ampleur. Le pilote permet de vérifier que les questions et les instructions sont comprises, la durée et le bon fonctionnement de la technologie.`,
      attendu: [r`Le choix : pilote <b>informel</b> ou <b>accompagné</b>, avec sa définition.`, r`La justification : le pilote à grande échelle vise les <b>études d'ampleur</b>.`, r`Ce qu'on vérifie : compréhension, durée, enchaînement, technologie.`] },

    /* ---------------- critique ---------------- */
    { id: 'cr1', notion: 'critique', enonce: r`Dans le cas Disney+ (Poor, Fair, Good, Very good, Excellent, puis « Don't know/not applicable »), quel défaut le cours relève-t-il ?`, choix: [r`L'absence d'option « Je ne sais pas »`, r`Des instructions peu claires`, r`Une échelle de Likert déséquilibrée`], bonne: 2,
      pourquoi: [r`L'option existe, et le cours la compte parmi les points positifs.`, r`Le cours juge au contraire les instructions et l'item clairs.`, r`3 options positives + 2 négatives : l'échelle n'est pas équilibrée.`] },
    { id: 'cr2', notion: 'critique', enonce: r`Quelle est la conséquence d'une échelle de Likert avec 4 catégories positives contre une seule négative ?`, choix: [r`Des données biaisées, orientées vers des résultats positifs`, r`Des données plus fiables`, r`Davantage de participants non éligibles`], bonne: 0,
      pourquoi: [r`Intentionnel ou non, le déséquilibre pousse les réponses vers le positif.`, r`Au contraire : le biais rend les résultats trompeurs.`, r`L'éligibilité dépend des questions filtres, pas de l'échelle.`] },
    { id: 'cr3', notion: 'critique', enonce: r`Dans le cas de la carte d'embarquement (Excellent, Very good, Good, Fair, Poor), le cours compte :`, choix: [r`2 catégories positives contre 3 négatives`, r`4 catégories positives contre 1 négative`, r`autant de catégories positives que négatives`], bonne: 1,
      pourquoi: [r`C'est l'inverse : le positif domine.`, r`Excellent, très bien, bien, correct contre médiocre.`, r`Si c'était le cas, l'échelle serait équilibrée et le cours ne la critiquerait pas.`] },
    { id: 'cr4', notion: 'critique', enonce: r`Une question propose une échelle « 1 2 3 4 5 » sans aucun mot sous les chiffres. Quel est le problème ?`, choix: [r`L'échelle est déséquilibrée`, r`C'est une question à double détente`, r`Le répondant ne connaît pas le sens de l'échelle`], bonne: 2,
      pourquoi: [r`On ne peut même pas le dire : sans libellés, on ne sait pas ce qui est positif ou négatif.`, r`La double détente concerne l'énoncé de la question, pas l'échelle.`, r`Absence de libellés sur les catégories : 5 est-il le meilleur ou le pire ?`] },
    { id: 'cr5', notion: 'critique', enonce: r`Lequel de ces éléments le cours cite-t-il comme point positif du cas 1 (questionnaire de réservation) ?`, choix: [r`Il est divisé en sections portant un titre explicite`, r`Son échelle n'a pas de libellés`, r`Ses catégories positives sont à gauche`], bonne: 0,
      pourquoi: [r`Le titre de section permet aux participants de comprendre le thème de chaque section.`, r`L'absence de libellés est un défaut, relevé dans le cas 4.`, r`Les catégories positives à gauche sont un défaut, relevé dans le cas 2.`] },
    { id: 'cr6', notion: 'critique', enonce: r`Dans le cas 1, le cours cite le Net Promoter Score comme exemple :`, choix: [r`de question filtre`, r`d'échelle validée`, r`de question de contrôle d'attention`], bonne: 1,
      pourquoi: [r`Une question filtre écarte les non éligibles. Le Net Promoter Score mesure une intention de recommandation.`, r`« Utilisation d'une échelle validée (par exemple le Net Promoter Score). »`, r`Un contrôle d'attention impose la réponse à cocher. Ce n'est pas le cas ici.`] },
    { id: 'cr7', notion: 'critique', enonce: r`Dans le cas de la carte d'embarquement, que préconise le cours pour les participants non éligibles ?`, choix: [r`Ajouter davantage d'options de réponse`, r`Supprimer la question`, r`Utiliser une question filtre plutôt que l'option « Ne sait pas »`], bonne: 2,
      pourquoi: [r`Plus d'options ne règle pas le problème : la personne n'est pas concernée.`, r`Le cours ne demande pas de supprimer la question, mais de trier les participants avant.`, r`Il est préférable d'utiliser une question filtre pour écarter les participants non éligibles.`] },
    { id: 'cr8', notion: 'critique', enonce: r`Quelle « visualisation inhabituelle » le cours reproche-t-il au cas de la carte d'embarquement ?`, choix: [r`Les catégories positives sont à gauche et les négatives à droite`, r`Il y a trop de couleurs`, r`Les émoticônes remplacent les mots`], bonne: 0,
      pourquoi: [r`C'est la remarque du cours, mot pour mot. On en déduit que le sens habituel est l'inverse : négatif à gauche, positif à droite.`, r`Les couleurs sont un point positif, relevé dans le cas 1.`, r`Les émoticônes sont un point positif du cas 1.`] },
    { id: 'cr9', notion: 'critique', enonce: r`Qu'est-ce qui rend le cas 1 « extrêmement convivial » selon le cours ?`, choix: [r`Sa longueur`, r`L'utilisation d'émoticônes et de couleurs`, r`Ses questions ouvertes`], bonne: 1,
      pourquoi: [r`Le cours ne cite pas la longueur.`, r`« Extrêmement convivial grâce à l'utilisation de : émoticônes, couleurs. »`, r`L'extrait ne contient que des échelles de notation.`] },
    { id: 'cr10', notion: 'critique', enonce: r`Item « Delay in getting in touch with me », noté de 1 à 5 sans libellés. Quelles critiques le cours formule-t-il ?`, choix: [r`Échelle de Likert déséquilibrée et visualisation inhabituelle`, r`Question à double détente et mot ambigu de fréquence`, r`Item peu clair et ambigu, et échelle dont le répondant ne connaît pas le sens`], bonne: 2,
      pourquoi: [r`Ce sont les critiques du cas de la carte d'embarquement.`, r`Le cours ne relève ni double détente ni mot de fréquence dans ce cas.`, r`Items peu clairs et très ambigus, sujets à interprétation personnelle ; absence de libellés sur les catégories.`] },
    { id: 'crt1', notion: 'critique', trou: true, enonce: r`Quatre catégories positives contre une seule négative : c'est une échelle de Likert ___.`, reponses: [['déséquilibrée', 'desequilibree', 'déséquilibré', 'non équilibrée']],
      pourquoi: r`Échelle de Likert déséquilibrée : les données sont biaisées, orientées vers des résultats positifs.` },
    { id: 'crt2', notion: 'critique', trou: true, enonce: r`Une échelle de 1 à 5 sans ___ sur les catégories : le répondant ne connaît pas le sens de l'échelle.`, reponses: [['libellés', 'libelles', 'libellé', 'étiquettes', 'labels']],
      pourquoi: r`Absence de libellés sur les catégories : on ne sait pas si 5 est le meilleur ou le pire.` },
    { id: 'crt3', notion: 'critique', trou: true, enonce: r`Le Net Promoter Score est un exemple d'échelle ___.`, reponses: [['validée', 'validee', 'validé']],
      pourquoi: r`Point positif du cas 1 : utilisation d'une échelle validée (par exemple le Net Promoter Score).` },
    { id: 'crt4', notion: 'critique', trou: true, enonce: r`Intentionnel ou non, une échelle déséquilibrée conduit à des données ___, orientées vers des résultats positifs.`, reponses: [['biaisées', 'biaisees', 'biaisé', 'biaisée']],
      pourquoi: r`Une échelle déséquilibrée produit des données biaisées.` },
    { id: 'cro1', notion: 'critique', ouverte: true, enonce: r`Une compagnie aérienne demande d'évaluer la remise de la carte d'embarquement sur l'échelle : Excellent, Très bien, Bien, Correct, Médiocre, Ne sait pas. Critiquez cette question et proposez des améliorations.`,
      modele: r`L'échelle de Likert est déséquilibrée : quatre catégories positives contre une seule négative, ce qui conduit à des données biaisées, orientées vers des résultats positifs. La visualisation est inhabituelle, avec les catégories positives à gauche et les négatives à droite. Enfin, il est préférable d'utiliser une question filtre pour écarter les participants non éligibles plutôt que l'option « Ne sait pas ». Le cours ne donne pas de version corrigée de l'échelle : logiquement, il faudrait autant de catégories négatives que positives, présentées du négatif au positif.`,
      attendu: [r`<b>Échelle de Likert déséquilibrée</b> : 4 positives contre 1 négative.`, r`Conséquence : <b>données biaisées</b> vers le positif.`, r`<b>Visualisation inhabituelle</b> : positif à gauche, négatif à droite.`, r`<b>Question filtre</b> préférable à « Ne sait pas » pour les non éligibles.`, r`Une proposition déduite de ces critiques (le cours n'en donne pas) : rééquilibrer l'échelle.`] },
    { id: 'cro2', notion: 'critique', ouverte: true, enonce: r`Un questionnaire de satisfaction présente l'item « Clarté des explications » suivi des chiffres 1, 2, 3, 4, 5, sans autre indication. Qu'est-ce qui ne va pas, et comment l'améliorer ?`,
      modele: r`L'échelle de Likert est peu claire : en l'absence de libellés sur les catégories, le répondant ne connaît pas le sens de l'échelle. L'item lui-même est peu clair et ambigu, sujet à interprétation personnelle. Le cours ne donne pas de version corrigée : logiquement, il faut ajouter des libellés aux catégories (par exemple de « Pas du tout satisfait » à « Tout à fait satisfait ») et reformuler l'item en une question claire.`,
      attendu: [r`<b>Absence de libellés</b> sur les catégories.`, r`Le répondant <b>ne connaît pas le sens</b> de l'échelle.`, r`Item <b>ambigu</b>, sujet à interprétation personnelle.`, r`Une correction déduite de ces critiques (le cours n'en donne pas) : libellés et item reformulé.`] },
    { id: 'cro3', notion: 'critique', ouverte: true, enonce: r`Dans l'exercice du cours, un questionnaire de réservation ne reçoit que des remarques positives. Citez au moins trois de ces points positifs.`,
      modele: r`Ce questionnaire est extrêmement convivial grâce à l'utilisation d'émoticônes et de couleurs. Les instructions sur ce qu'il faut répondre sont claires, et les questions aussi. Il utilise une échelle validée, par exemple le Net Promoter Score. Il est divisé en sections portant un titre explicite, ce qui permet aux participants de comprendre le thème de chaque section.`,
      attendu: [r`<b>Convivial</b> : émoticônes, couleurs.`, r`<b>Instructions</b> et <b>questions claires</b>.`, r`<b>Échelle validée</b> (Net Promoter Score).`, r`<b>Sections</b> avec un titre explicite.`] },

    /* ---------------- qualtrics ---------------- */
    { id: 'q1', notion: 'qualtrics', enonce: r`Sur Qualtrics, quel type de question utilise-t-on pour rédiger l'introduction ?`, choix: [r`Text/Graphic`, r`Text Entry`, r`Multiple choice`], bonne: 0,
      pourquoi: [r`On change le type de question en « Text/Graphic » dans le menu de gauche.`, r`« Text Entry » est une question ouverte : c'est le répondant qui écrit.`, r`« Multiple choice » propose des options à cocher.`] },
    { id: 'q2', notion: 'qualtrics', enonce: r`« Matrix Table » est le type de question à utiliser pour :`, choix: [r`les questions ouvertes`, r`les échelles de Likert et les questions à différentiel sémantique`, r`l'introduction du questionnaire`], bonne: 1,
      pourquoi: [r`Les questions ouvertes se font avec « Text Entry ».`, r`C'est ce que dit le cours pour le tableau matriciel.`, r`L'introduction se fait avec « Text/Graphic ».`] },
    { id: 'q3', notion: 'qualtrics', enonce: r`Quel type de question Qualtrics utilise-t-on pour une question ouverte ?`, choix: [r`Text/Graphic`, r`Matrix Table`, r`Text Entry`], bonne: 2,
      pourquoi: [r`« Text/Graphic » affiche un texte ou une image. Le répondant n'y écrit rien.`, r`« Matrix Table » sert aux échelles de Likert et au différentiel sémantique.`, r`« Text Entry » (saisie de texte). « Text type » règle l'espace pour écrire.`] },
    { id: 'q4', notion: 'qualtrics', enonce: r`Pour une question à différentiel sémantique dans une « Matrix Table », quel type de matrice choisit-on ?`, choix: [r`Bipolaire`, r`Likert`, r`Menu déroulant`], bonne: 0,
      pourquoi: [r`Type de matrice : Likert ou bipolaire (pour le différentiel sémantique).`, r`Le type Likert sert aux échelles de Likert.`, r`Le menu déroulant est un format de la question à choix multiple, pas un type de matrice.`] },
    { id: 'q5', notion: 'qualtrics', enonce: r`Une question à choix multiple réglée sur seulement 2 options devient une question :`, choix: [r`à différentiel sémantique`, r`dichotomique`, r`ouverte`], bonne: 1,
      pourquoi: [r`Le différentiel sémantique oppose deux adjectifs sur une échelle, dans une « Matrix Table » bipolaire.`, r`Avec seulement 2 options, la question devient dichotomique (oui / non, par exemple).`, r`Une question ouverte ne propose aucune option.`] },
    { id: 'q6', notion: 'qualtrics', enonce: r`Combien de points le cours recommande-t-il pour une échelle de Likert ?`, choix: [r`3 ou 4`, r`10`, r`5 ou 7`], bonne: 2,
      pourquoi: [r`Ce n'est pas la recommandation du cours.`, r`Ce n'est pas la recommandation du cours pour une échelle de Likert.`, r`« Nous recommandons d'utiliser une échelle à 5 ou 7 points pour les échelles de Likert. »`] },
    { id: 'q7', notion: 'qualtrics', enonce: r`Quand tu remplis ton questionnaire avec « Preview », tes réponses :`, choix: [r`ne sont pas enregistrées`, r`sont enregistrées avec celles des vrais participants`, r`sont envoyées à ton enseignant`], bonne: 0,
      pourquoi: [r`Preview sert à vérifier que tout fonctionne : les réponses ne sont pas enregistrées.`, r`C'est justement ce que Preview évite.`, r`Pour partager avec l'enseignant, on utilise « Collaborate » ou on lui envoie le lien.`] },
    { id: 'q8', notion: 'qualtrics', enonce: r`Que dit le cours sur le questionnaire une fois « Publish » cliqué ?`, choix: [r`On peut encore le modifier librement`, r`Aucune modification ne doit être effectuée après la publication`, r`Il faut le copier avec « Copy project » avant chaque réponse`], bonne: 1,
      pourquoi: [r`Non : modifier en cours de collecte rendrait les réponses non comparables.`, r`Publish génère le lien de collecte. Ensuite, on ne touche plus au questionnaire.`, r`« Copy project » sert à créer différentes versions, pas à gérer la collecte.`] },
    { id: 'q9', notion: 'qualtrics', enonce: r`Quelle fonction permet à un autre utilisateur Qualtrics de consulter ton enquête, de la modifier et de télécharger les données ?`, choix: [r`Copy project`, r`Preview`, r`Collaborate`], bonne: 2,
      pourquoi: [r`« Copy project » crée une copie du projet, pour en faire différentes versions.`, r`« Preview » partage un simple aperçu, sans accès aux données.`, r`On saisit l'adresse e-mail de la personne, qui doit avoir un compte Qualtrics.`] },
    { id: 'q10', notion: 'qualtrics', enonce: r`Deux questions sont dans le même bloc. Comment les afficher sur deux pages différentes ?`, choix: [r`Insérer un « Add page break » entre les deux`, r`Cliquer sur « Copy project »`, r`Ouvrir le « Rich Content Editor »`], bonne: 0,
      pourquoi: [r`Dans un même bloc, c'est le saut de page qui crée une nouvelle page.`, r`« Copy project » duplique tout le projet.`, r`Le « Rich Content Editor » modifie la police et la taille du texte.`] },
    { id: 'q11', notion: 'qualtrics', enonce: r`Tu veux créer plusieurs versions du même questionnaire. Quelle fonction utilises-tu ?`, choix: [r`Collaborate`, r`Copy project`, r`Publish`], bonne: 1,
      pourquoi: [r`« Collaborate » partage l'enquête avec d'autres personnes.`, r`Copier le projet pour en créer différentes versions.`, r`« Publish » génère le lien de collecte.`] },
    { id: 'q12', notion: 'qualtrics', enonce: r`Dans quel ordre démarre-t-on un nouveau questionnaire sur Qualtrics ?`, choix: [r`« Survey », « Publish », « Create a new project »`, r`« Get started », « Create project », « Create a new project »`, r`« Create a new project », « Survey », « Get started », titre, « Create project »`], bonne: 2,
      pourquoi: [r`« Publish » n'arrive qu'à la toute fin, quand le questionnaire est prêt.`, r`« Create a new project » est le premier bouton, sur la page d'accueil.`, r`C'est la séquence montrée dans le cours.`] },
    { id: 'q13', notion: 'qualtrics', enonce: r`Dans une question à choix multiple, tu veux que le répondant puisse cocher plusieurs marques. Quel réglage modifies-tu ?`, choix: [r`Le type de réponse : unique ou multiple`, r`Le format : liste ou menu déroulant`, r`Le type de matrice : Likert ou bipolaire`], bonne: 0,
      pourquoi: [r`Réglage A de la question à choix multiple : réponse unique ou multiple.`, r`Le format change seulement l'affichage des options.`, r`Ce réglage appartient à la « Matrix Table », pas au choix multiple.`] },
    { id: 'q14', notion: 'qualtrics', enonce: r`Tes questions sont créées dans des blocs différents. Que se passe-t-il lors du remplissage du questionnaire ?`, choix: [r`Chaque bloc entraîne une nouvelle page`, r`Toutes les questions s'affichent sur une seule page`, r`Les réponses ne sont pas enregistrées`], bonne: 0,
      pourquoi: [r`« Si les questions sont créées dans des blocs différents, chaque bloc entraîne une nouvelle page lors du remplissage du questionnaire. »`, r`C'est l'inverse : chaque bloc ouvre une nouvelle page.`, r`Les réponses non enregistrées, c'est le bouton « Preview ». Les blocs ne changent rien à l'enregistrement.`] },
    { id: 'q15', notion: 'qualtrics', enonce: r`Pourquoi le cours conseille-t-il d'afficher peu de questions par page ?`, choix: [r`Pour pouvoir modifier le questionnaire après la publication`, r`Pour rendre le questionnaire plus convivial`, r`Pour vérifier la fiabilité de l'échelle`], bonne: 1,
      pourquoi: [r`Aucune modification ne doit être effectuée après la publication, quel que soit le nombre de pages.`, r`« Idéalement, vous devriez afficher peu de questions par page, afin de rendre votre questionnaire plus convivial. »`, r`La fiabilité de l'échelle se vérifie avec un pilote à grande échelle.`] },
    { id: 'qt1', notion: 'qualtrics', trou: true, enonce: r`Sur Qualtrics, les échelles de Likert se créent avec le type de question « ___ Table ».`, reponses: [['Matrix']],
      pourquoi: r`« Matrix Table » (tableau matriciel) : échelles de Likert et différentiel sémantique.` },
    { id: 'qt2', notion: 'qualtrics', trou: true, enonce: r`Sur Qualtrics, « Text ___ » est le type de question à utiliser pour les questions ouvertes.`, reponses: [['Entry']],
      pourquoi: r`« Text Entry » (saisie de texte) pour les questions ouvertes. À ne pas confondre avec « Text/Graphic ».` },
    { id: 'qt3', notion: 'qualtrics', trou: true, enonce: r`Le bouton ___ permet de remplir le questionnaire pour vérifier que tout fonctionne, sans que les réponses soient enregistrées.`, reponses: [['Preview', 'aperçu', 'prévisualisation']],
      pourquoi: r`Preview : aperçu du questionnaire, réponses non enregistrées.` },
    { id: 'qt4', notion: 'qualtrics', trou: true, enonce: r`Pour partager l'enquête avec une personne qui pourra la modifier et télécharger les données, on utilise la fonction ___.`, reponses: [['Collaborate', 'collaborer']],
      pourquoi: r`Collaborate : partage avec d'autres comptes Qualtrics, en saisissant leur adresse e-mail.` },
    { id: 'qt5', notion: 'qualtrics', trou: true, enonce: r`Avec seulement 2 options, une question à choix multiple devient une question ___.`, reponses: [['dichotomique']],
      pourquoi: r`Nombre de choix : avec seulement 2 options, la question devient dichotomique.` },
    { id: 'qo1', notion: 'qualtrics', ouverte: true, enonce: r`Sur Qualtrics, quelle différence y a-t-il entre « Preview » et « Publish » ?`,
      modele: r`Preview permet de visualiser et de partager l'aperçu du questionnaire : on peut le remplir pour vérifier que tout fonctionne correctement, mais les réponses ne sont pas enregistrées. Publish s'utilise une fois le questionnaire prêt : il génère un lien qui peut être partagé pour la collecte des données. Aucune modification du questionnaire ne doit être effectuée après la publication.`,
      attendu: [r`<b>Preview</b> : aperçu, pour vérifier que tout fonctionne.`, r`Preview : réponses <b>non enregistrées</b>.`, r`<b>Publish</b> : génère le <b>lien de collecte</b> des données.`, r`<b>Aucune modification</b> après la publication.`] },
    { id: 'qo2', notion: 'qualtrics', ouverte: true, enonce: r`Votre questionnaire comprend une introduction, une question « oui / non », une échelle de Likert et une question ouverte. Quel type de question Qualtrics utilisez-vous pour chacun ?`,
      modele: r`L'introduction se rédige avec le type « Text/Graphic ». La question « oui / non » est une question à choix multiple (« Multiple choice ») avec seulement deux options : elle devient dichotomique. L'échelle de Likert se crée avec « Matrix Table », type de matrice Likert, de préférence à 5 ou 7 points. La question ouverte utilise « Text Entry ».`,
      attendu: [r`Introduction : <b>Text/Graphic</b>.`, r`Oui / non : <b>Multiple choice</b> à 2 options, question <b>dichotomique</b>.`, r`Likert : <b>Matrix Table</b>, 5 ou 7 points.`, r`Question ouverte : <b>Text Entry</b>.`] },
  ],
};
