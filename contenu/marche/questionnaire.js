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
          question: { enonce: r`Un groupe a déjà rédigé 15 questions quand la prof lui demande : « Quelles analyses comptez-vous faire ? » Le groupe n'y a pas pensé. Quelle étape du processus a-t-il bâclée ?`, choix: [r`L'étape 1 : réfléchir à l'analyse statistique fait partie de la conceptualisation`, r`L'étape 3 : c'est le test pilote qui détermine les analyses à mener`, r`Aucune : l'analyse se décide après la collecte, d'après les données`], bonne: 0,
            pourquoi: [r`Étape 1 : définir les thèmes, lister les variables, réfléchir à l'analyse statistique à mener, avant toute rédaction.`,
              r`Le test pilote vérifie que le questionnaire fonctionne (compréhension, enchaînement, durée…), pas les analyses prévues.`,
              r`C'est le piège signalé par le cours : on pense à l'analyse dès l'étape 1, car la forme des questions décide de ce qu'on pourra calculer.`] } },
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
          question: { enonce: r`Un questionnaire sur l'épargne des étudiants commence par : « Quel est le montant de vos dettes ? » Que conseille le cours ?`, choix: [r`Commencer par une question générale et simple, même sans rapport avec le sujet`, r`Commencer par le cœur du sujet, l'épargne, pour montrer l'intérêt de l'étude`, r`Garder cette question en premier, en justifiant pourquoi on la pose`], bonne: 0,
            pourquoi: [r`Entonnoir : questions générales et simples au début ; la première question renforce motivation et confiance, et peut être sans rapport avec le sujet.`,
              r`Le cours dit précisément que la première question peut être sans rapport : ce qui compte, c'est de mettre en confiance.`,
              r`Justifier une question sensible est conseillé, mais elle ne doit pas être placée au début.`] } },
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
          question: { enonce: r`« À quelle fréquence utilisez-vous régulièrement notre application et ses notifications ? » Quels défauts de la liste du cours contient-elle ?`, choix: [r`Double détente (application et notifications) et mot ambigu (« régulièrement »)`, r`Uniquement une double détente, car la question porte sur deux objets`, r`Uniquement une question orientée, car elle suppose un usage régulier`], bonne: 0,
            pourquoi: [r`Deux sujets reliés par « et », et « régulièrement » figure dans la liste des mots ambigus.`,
              r`La double détente est bien là, mais « régulièrement » est aussi un mot ambigu du cours.`,
              r`« Uniquement » est faux : même si l'on y voit une orientation, la double détente et le mot ambigu sont bien là.`] } },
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
    { id: 'p4', notion: 'processus', enonce: r`Un groupe demande l'âge en case libre, puis découvre à l'analyse qu'il voulait comparer trois tranches d'âge. Quelle tâche du processus aurait évité ce problème ?`, choix: [r`Réfléchir à l'analyse statistique à mener, dès l'étape 1`, r`Formuler les questions avec soin, dès l'étape 1`, r`Vérifier l'enchaînement des questions, au test pilote`], bonne: 0,
      pourquoi: [r`Penser à l'analyse avant d'écrire aurait conduit à prévoir les tranches d'âge dans la question.`, r`Formuler les questions est la dernière tâche de l'étape 2, pas de l'étape 1.`, r`Le pilote vérifie compréhension, enchaînement et durée ; il ne dit pas quelles analyses on veut faire.`] },
    { id: 'p5', notion: 'processus', enonce: r`Une enquête vise les personnes ayant voyagé en train au cours de l'année. Laquelle de ces questions doit jouer le rôle de question filtre ?`, choix: [r`« Avez-vous voyagé en train au cours des 12 derniers mois ? »`, r`« Quel est votre âge ? »`, r`« Êtes-vous satisfait de la ponctualité de vos trajets en train ? »`], bonne: 0,
      pourquoi: [r`Elle exclut les participants qui ne répondent pas au critère d'éligibilité de l'enquête.`, r`C'est une question démographique : elle décrit l'échantillon, elle n'exclut personne de la cible.`, r`Elle suppose déjà que la personne a voyagé : c'est une question du corps du questionnaire.`] },
    { id: 'p6', notion: 'processus', enonce: r`Dans quel ordre le cours présente-t-il la structure d'un questionnaire ?`, choix: [r`Introduction, questions, questions filtres, conclusion`, r`Questions filtres, introduction, questions, conclusion`, r`Introduction, questions filtres, questions, conclusion`], bonne: 2,
      pourquoi: [r`Les questions filtres viennent avant les questions : elles servent à écarter les non éligibles dès le départ.`, r`On commence toujours par l'introduction (salutation, durée, consentement…).`, r`Introduction, puis filtres, puis questions organisées en sections, puis conclusion.`] },
    { id: 'p7', notion: 'processus', enonce: r`Une introduction dit : « Bonjour ! Merci de participer. Ce questionnaire dure 5 minutes. » Que manque-t-il, d'après le cours ?`, choix: [r`Le consentement éclairé et les informations sur l'utilisation des données`, r`L'explication de l'objectif de l'étude et des remerciements finaux`, r`Les questions démographiques et la question de contrôle d'attention`], bonne: 0,
      pourquoi: [r`Cinq éléments : salutation, remerciements, durée, consentement éclairé, utilisation des données (confidentialité). Les deux derniers manquent.`, r`Ces éléments appartiennent à la conclusion, pas à l'introduction.`, r`Ces questions sont à inclure dans le questionnaire, mais pas dans l'introduction.`] },
    { id: 'p8', notion: 'processus', enonce: r`« En cliquant sur Continuer, j'accepte de participer à cette étude. » Quel élément de l'introduction cette phrase apporte-t-elle ?`, choix: [r`Le consentement éclairé`, r`La confidentialité`, r`La salutation`], bonne: 0,
      pourquoi: [r`Le participant donne son accord en connaissance de cause.`, r`La confidentialité concerne l'utilisation des données (anonymat, usage pour la recherche).`, r`La salutation est la formule d'ouverture (« Cher participant »).`] },
    { id: 'p9', notion: 'processus', enonce: r`Dans quelle partie du questionnaire le cours place-t-il l'explication de l'objectif de l'étude ?`, choix: [r`Dans la conclusion, avec les remerciements`, r`Dans l'introduction, avec le consentement éclairé`, r`Dans les phrases de transition entre les sections`], bonne: 0,
      pourquoi: [r`Conclusion : remerciements aux participants et explication de l'objectif de l'étude.`, r`Tentant, mais l'introduction du cours compte cinq éléments, et l'objectif de l'étude n'en fait pas partie.`, r`Les phrases de transition annoncent le thème de la section suivante, pas l'objectif de l'étude.`] },
    { id: 'p10', notion: 'processus', enonce: r`Quel élément le cours place-t-il à la fois dans l'introduction et dans la conclusion ?`, choix: [r`Les remerciements aux participants`, r`Le consentement éclairé`, r`La durée du questionnaire`], bonne: 0,
      pourquoi: [r`On remercie deux fois : au début et à la fin.`, r`Le consentement éclairé ne figure que dans l'introduction.`, r`La durée ne figure que dans l'introduction.`] },
    { id: 'p11', notion: 'processus', enonce: r`D'après la structure du cours, qu'est-ce qui relie les sections thématiques entre elles ?`, choix: [r`Des phrases de transition`, r`Des questions filtres`, r`Des questions de contrôle d'attention`], bonne: 0,
      pourquoi: [r`Les questions sont organisées en sections selon le thème, avec des phrases de transition reliant les sections.`, r`Les questions filtres excluent les non éligibles, elles ne servent pas de liaison.`, r`Elles vérifient l'attention, pas le passage d'un thème à l'autre.`] },
    { id: 'p12', notion: 'processus', enonce: r`Dans l'organigramme du cours sur les plateformes de réservation en ligne, un répondant qui déclare ne PAS utiliser ces plateformes reçoit d'abord la question :`, choix: [r`« Type d'hôtel réservé »`, r`« Fréquence d'utilisation des plateformes de réservation en ligne »`, r`« Pourquoi ne pas les avoir utilisées ? »`], bonne: 2,
      pourquoi: [r`Cette question est sur la branche « Oui » : elle n'a de sens que pour un utilisateur.`, r`Même chose : on ne demande pas une fréquence d'utilisation à un non-utilisateur.`, r`C'est la première case de la branche « Non », suivie de « Autres modes de réservation utilisés ».`] },
    { id: 'p13', notion: 'processus', enonce: r`Une enquête vise les abonnés de salles de sport. Où placer « Êtes-vous abonné(e) à une salle de sport ? », et que faire de ceux qui répondent non ?`, choix: [r`Juste après l'introduction, en question filtre : ils sont exclus de l'enquête`, r`À la fin, en question démographique : on les garde pour comparer les groupes`, r`Au milieu, en contrôle d'attention : leurs réponses sont exclues de l'analyse`], bonne: 0,
      pourquoi: [r`Structure : introduction, questions filtres, questions, conclusion. Le filtre exclut ceux qui ne répondent pas aux critères d'éligibilité.`, r`Les non-abonnés ne font pas partie de la cible : on ne les garde pas pour l'analyse.`, r`Le contrôle d'attention vérifie qu'on lit les consignes, pas qu'on fait partie de la cible.`] },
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
    { id: 'c1', notion: 'conseils', enonce: r`Un questionnaire sur l'alimentation commence par le poids et le nombre de régimes suivis, puis demande les plats préférés. Que conseille le cours ?`, choix: [r`Inverser : questions générales et simples d'abord, questions sensibles plus loin`, r`Garder l'ordre : les questions précises d'abord, tant que le répondant est attentif`, r`Garder l'ordre, mais ajouter une question de contrôle d'attention au début`], bonne: 0,
      pourquoi: [r`Stratégie de l'entonnoir, et questions sensibles jamais au début.`, r`Le cours dit l'inverse : on démarre large et facile pour mettre en confiance.`, r`Le contrôle d'attention ne règle pas le problème : une question sensible en ouverture reste à éviter.`] },
    { id: 'c2', notion: 'conseils', enonce: r`Pour une enquête sur l'assurance auto, lequel de ces débuts respecte le mieux le conseil du cours sur la première question ?`, choix: [r`« Quelle est votre saison préférée pour voyager ? »`, r`« Avez-vous eu un accident responsable ces trois dernières années ? »`, r`« Combien payez-vous par an pour votre assurance auto ? »`], bonne: 0,
      pourquoi: [r`Facile, sans enjeu : elle renforce motivation et confiance. Le cours précise qu'elle peut être sans rapport avec le sujet.`, r`Question sensible : elle ne doit pas être placée au début.`, r`Question précise et assez personnelle : elle ne met pas en confiance et va contre l'entonnoir.`] },
    { id: 'c3', notion: 'conseils', enonce: r`D'après le cours, la première question d'un questionnaire :`, choix: [r`doit obligatoirement être une question ouverte`, r`doit porter sur le cœur du sujet`, r`peut être sans rapport avec le sujet étudié`], bonne: 2,
      pourquoi: [r`Le cours ne dit rien de tel. Il demande une question qui met en confiance.`, r`Non : son but est la motivation et la confiance, pas l'information principale.`, r`Elle doit renforcer la motivation et la confiance du répondant, et peut être sans rapport avec le sujet.`] },
    { id: 'c4', notion: 'conseils', enonce: r`Un questionnaire doit demander le revenu du foyer. Quelle façon de faire est conforme au cours ?`, choix: [r`Plus loin dans le questionnaire, avec une phrase qui justifie pourquoi on le demande`, r`En première question, pour savoir tout de suite si le répondant est éligible`, r`Dans l'introduction, juste après le consentement éclairé`], bonne: 0,
      pourquoi: [r`Questions sensibles : pas au début, et justifier pourquoi l'information est nécessaire.`, r`Le revenu n'est pas un critère d'éligibilité ici, et une question sensible ne se place pas en ouverture.`, r`L'introduction contient cinq éléments (salutation, remerciements, durée, consentement, confidentialité), pas de questions.`] },
    { id: 'c5', notion: 'conseils', enonce: r`« Cette information nous sert uniquement à comparer les réponses entre groupes. » Avant laquelle de ces questions cette phrase est-elle la plus utile ?`, choix: [r`« Quel est le revenu mensuel de votre foyer ? »`, r`« Quelle est votre saison préférée ? »`, r`« Avez-vous acheté un smartphone au cours des 6 derniers mois ? »`], bonne: 0,
      pourquoi: [r`Le cours conseille de justifier pourquoi certaines informations sont nécessaires, en particulier pour les questions sensibles comme le revenu.`, r`Une question anodine n'a pas besoin de justification.`, r`Une question factuelle simple ne demande pas de justification particulière.`] },
    { id: 'c6', notion: 'conseils', enonce: r`Quels sont les trois moyens cités par le cours pour minimiser l'effort et la fatigue des participants ?`, choix: [r`Des questions filtres, l'option « ne sait pas », le rappel assisté`, r`Une salutation, des remerciements, un consentement éclairé`, r`Des instructions claires, le format des questions, des questionnaires courts`], bonne: 2,
      pourquoi: [r`Ce sont les parades contre les répondants mal informés et les erreurs de mémoire.`, r`Ce sont des éléments de l'introduction.`, r`Ce sont les trois points listés sous « minimiser l'effort et la fatigue des participants ».`] },
    { id: 'c7', notion: 'conseils', enonce: r`« Quel shampoing utilisez-vous ? » Quelle version suit le mieux le conseil « des questions clairement définies » ?`, choix: [r`« Quelle marque de shampoing avez-vous personnellement utilisée chez vous au cours du dernier mois ? »`, r`« Quel shampoing votre foyer utilise-t-il souvent, en général, à la maison ? »`, r`« Quel shampoing utilisez-vous, et pour quelles raisons l'avez-vous choisi ? »`], bonne: 0,
      pourquoi: [r`Elle précise qui (vous, personnellement), quoi (la marque) et quand (le dernier mois).`, r`« Le foyer » brouille le qui, et « souvent » est un mot ambigu.`, r`Elle devient une question à double détente : la marque et les raisons du choix.`] },
    { id: 'c8', notion: 'conseils', enonce: r`Un questionnaire en ligne compte 80 questions sur de longues grilles, sans aucune instruction. Lequel de ces remèdes ne fait PAS partie des trois moyens du cours pour minimiser l'effort et la fatigue ?`, choix: [r`Ajouter une question de contrôle d'attention`, r`Raccourcir nettement le questionnaire`, r`Écrire des instructions claires`], bonne: 0,
      pourquoi: [r`Utile pour repérer les inattentifs, mais ce n'est pas un moyen de réduire l'effort : les trois moyens sont instructions claires, format des questions, questionnaires courts.`, r`Des questionnaires courts : c'est l'un des trois moyens.`, r`Des instructions claires : c'est l'un des trois moyens.`] },
    { id: 'c9', notion: 'conseils', enonce: r`Quel conseil du cours porte sur le lieu et les conditions dans lesquels la personne répond ?`, choix: [r`Vérifier le style et la lisibilité des questions posées au répondant`, r`La stratégie de l'entonnoir : questions générales et simples au début`, r`Prendre en compte le contexte dans lequel se déroule l'entretien`], bonne: 2,
      pourquoi: [r`Ce conseil porte sur la rédaction du texte.`, r`Ce conseil porte sur l'ordre des questions.`, r`C'est exactement ce conseil : le contexte dans lequel se déroule l'entretien.`] },
    { id: 'co1', notion: 'conseils', ouverte: true, enonce: r`Expliquez la stratégie de l'entonnoir. Que dit le cours de la première question et des questions sensibles ?`,
      modele: r`La stratégie de l'entonnoir consiste à placer les questions générales et simples au début du questionnaire. La première question doit viser à renforcer la motivation et la confiance du répondant ; elle peut même être sans rapport avec le sujet étudié. Les questions sensibles ne doivent pas être placées au début, et il faut justifier pourquoi ces informations sont nécessaires.`,
      attendu: [r`<b>Questions générales et simples au début</b>.`, r`Première question : <b>motivation et confiance</b> du répondant, éventuellement sans rapport avec le sujet.`, r`Questions <b>sensibles</b> : pas au début.`, r`<b>Justifier</b> pourquoi l'information est nécessaire.`] },
    { id: 'co2', notion: 'conseils', ouverte: true, enonce: r`Un ami vous montre son questionnaire : très long, sans consignes, avec des questions vagues. Quels conseils du cours lui donnez-vous ?`,
      modele: r`Il doit être concis et minimiser l'effort et la fatigue des participants, grâce à des instructions claires, un format de questions adapté et un questionnaire court. Ses questions doivent être clairement définies : qui, quoi, quand, pourquoi et comment. Il doit enfin vérifier le style et la lisibilité, et tenir compte du contexte dans lequel les personnes répondront.`,
      attendu: [r`<b>Être concis</b>, questionnaire court.`, r`<b>Minimiser l'effort et la fatigue</b> : instructions claires, format des questions.`, r`Questions <b>clairement définies</b> : qui, quoi, quand, pourquoi et comment.`, r`Style et lisibilité, contexte de l'entretien.`] },

    /* ---------------- eviter ---------------- */
    { id: 'e1', notion: 'eviter', enonce: r`Une question à double détente est :`, choix: [r`une question qui en pose en réalité deux à la fois`, r`une question qui peut être interprétée différemment par les répondants`, r`une question posée deux fois pour vérifier l'attention`], bonne: 0,
      pourquoi: [r`C'est la définition du cours.`, r`C'est la définition de la question ambiguë.`, r`Vérifier l'attention est le rôle de la question de contrôle d'attention, qui demande de cocher une réponse précise.`] },
    { id: 'e2', notion: 'eviter', enonce: r`« Êtes-vous satisfait de l'accueil et des horaires du magasin ? » Un client trouve l'accueil parfait mais les horaires trop courts. Que se passe-t-il, et comment corriger ?`, choix: [r`Il ne peut pas répondre juste : couper en deux questions, l'accueil puis les horaires`, r`Il répondra au milieu de l'échelle : ajouter « ne sait pas » suffit`, r`La question est ambiguë : remplacer « satisfait » par une fréquence chiffrée`], bonne: 0,
      pourquoi: [r`Question à double détente : elle en pose deux à la fois, on ne sait pas à laquelle il répond.`, r`« Ne sait pas » sert à qui n'a pas d'avis. Lui en a deux, différents.`, r`Le problème n'est pas une fréquence : c'est le « et » qui relie deux sujets.`] },
    { id: 'e3', notion: 'eviter', enonce: r`Laquelle de ces questions est ambiguë, sans être à double détente ?`, choix: [r`« Notez de 1 à 5 : délai de prise de contact »`, r`« Notez de 1 à 5 : rapidité et politesse du conseiller »`, r`« Avez-vous contacté notre service client ce mois-ci ? »`], bonne: 0,
      pourquoi: [r`Un seul sujet, mais deux lectures : 5 veut-il dire un délai long ou un délai satisfaisant ? C'est le cas 4 du cours.`, r`Deux sujets à la fois : c'est une double détente.`, r`Question claire : qui, quoi et quand sont précisés.`] },
    { id: 'e4', notion: 'eviter', enonce: r`Pour la fréquence de sport, un groupe propose : jamais / parfois / souvent / tous les jours. Quelle critique le cours permet-il ?`, choix: [r`« Jamais », « parfois » et « souvent » sont des mots ambigus : il faut des fréquences chiffrées`, r`Il faut ajouter « régulièrement » et « occasionnellement » pour plus de nuances`, r`La liste est déséquilibrée : il faut autant de catégories positives que négatives`], bonne: 0,
      pourquoi: [r`Le cours oppose ces mots ambigus à des modalités précises : moins d'une fois, 1 à 2 fois par semaine, etc.`, r`Ces deux mots figurent aussi dans la liste des mots ambigus : on aggraverait le problème.`, r`L'équilibre positif/négatif concerne les échelles d'évaluation (Likert), pas une fréquence.`] },
    { id: 'e5', num: 207, source: 'prof', fixe: true, notion: 'eviter', enonce: r`Lequel des mots suivants est considéré comme ambigu ?`,
      choix: [r`Tous les jours`, r`Une fois par mois`, r`Trois fois par semaine`, r`Souvent`], bonne: 3,
      pourquoi: [r`Faux : « tous les jours » fait partie des formulations précises que le cours oppose aux mots ambigus.`,
        r`Faux : une fréquence chiffrée se comprend de la même façon pour tous.`,
        r`Faux : c'est une fréquence chiffrée, comme « 3 à 4 fois par semaine » dans le cours.`,
        r`Juste : « souvent » figure dans la liste des mots ambigus, avec jamais, occasionnellement, parfois et régulièrement.`] },
    { id: 'e6', notion: 'eviter', enonce: r`« Le personnel était-il aimable et compétent ? » Quelle correction découle de la définition de ce défaut ?`, choix: [r`Deux questions : l'amabilité du personnel, puis sa compétence`, r`Une seule question, en ajoutant l'option « ne sait pas »`, r`Une seule question, notée sur 7 points au lieu de Oui/Non`], bonne: 0,
      pourquoi: [r`Une question à double détente en pose deux à la fois : on la coupe en deux.`, r`« Ne sait pas » ne règle pas le cas d'un personnel aimable mais incompétent.`, r`Une échelle plus fine ne dit toujours pas si l'on note l'amabilité ou la compétence.`] },
    { id: 'e7', notion: 'eviter', enonce: r`Lequel de ces éléments figure dans la liste « ce qu'il faut éviter » du cours ?`, choix: [r`Les questions filtres`, r`Les alternatives implicites`, r`Les questions démographiques`], bonne: 1,
      pourquoi: [r`Les questions filtres sont au contraire recommandées (« ce qu'il faut faire »).`, r`La liste : questions à double détente, questions orientées, alternatives implicites, questions ambiguës, mots ambigus.`, r`Les questions démographiques font partie de ce que tout questionnaire devrait inclure.`] },
    { id: 'e8', notion: 'eviter', enonce: r`« Allez-vous souvent au cinéma ? Oui / Non. » Quel est le problème principal ?`, choix: [r`Le mot ambigu « souvent »`, r`C'est une question à double détente`, r`C'est une question démographique`], bonne: 0,
      pourquoi: [r`« Souvent » ne veut pas dire la même chose pour chacun. Mieux : proposer des fréquences chiffrées.`, r`Elle ne pose qu'une seule question.`, r`Les questions démographiques portent sur l'âge, le genre, le niveau d'études, le pays.`] },
    { id: 'e9', notion: 'eviter', enonce: r`Pourquoi « 1 à 2 fois par semaine » vaut-il mieux que « parfois » dans une enquête ?`, choix: [r`Tous les répondants comprennent la même chose, donc les réponses sont comparables`, r`La modalité est plus courte à lire, ce qui réduit la fatigue des répondants`, r`Le répondant n'a plus à fouiller sa mémoire, ce qui supprime le télescopage`], bonne: 0,
      pourquoi: [r`« Parfois » veut dire des choses différentes selon les personnes ; une fréquence chiffrée, non.`, r`Elle est même plus longue : le gain est la précision.`, r`Les erreurs de mémoire restent possibles : la parade du cours contre elles est le rappel assisté.`] },
    { id: 'durE1', notion: 'eviter', enonce: r`« Ne pensez-vous pas, comme la plupart de nos clients, que nos prix sont trop élevés ? » Quel défaut de la liste du cours cette question illustre-t-elle ?`, choix: [r`Une question orientée`, r`Une question à double détente`, r`Une alternative implicite`], bonne: 0,
      pourquoi: [r`La formulation pousse vers « oui » (sens habituel, hors diapositives : la question oriente la réponse).`, r`Elle ne pose qu'une question, sur un seul sujet : les prix.`, r`Une alternative implicite tait une option possible ; ici, le défaut est de souffler la réponse.`] },
    { id: 'durE2', notion: 'eviter', enonce: r`Une association veut savoir si les gens préfèrent le train ou l'avion pour les trajets courts. Elle demande : « Aimez-vous prendre l'avion pour vos trajets de moins de 500 km ? » Quel défaut ?`, choix: [r`Une alternative implicite : l'option du train n'est pas dite`, r`Une question à double détente : elle porte sur l'avion et la distance`, r`Un mot ambigu : « aimez-vous » est interprété différemment par chacun`], bonne: 0,
      pourquoi: [r`L'option qui intéresse l'association (le train) existe mais n'est pas écrite dans la question (sens habituel, hors diapositives).`, r`La distance précise le contexte de la question, elle ne crée pas une deuxième question.`, r`Les mots ambigus du cours sont des fréquences (jamais, parfois, souvent…).`] },
    { id: 'eo1', notion: 'eviter', ouverte: true, enonce: r`Qu'est-ce qu'une question à double détente ? Donnez un exemple et corrigez-le.`,
      modele: r`Une question à double détente est une question qui en pose en réalité deux à la fois. Par exemple : « Êtes-vous satisfait du prix et de la qualité de nos produits ? ». Le répondant satisfait de la qualité mais pas du prix ne peut pas répondre. On la corrige en posant deux questions distinctes, une sur le prix et une sur la qualité. (La diapositive ne donne que la définition : l'exemple est à inventer, et la correction se déduit de la définition.)`,
      attendu: [r`La définition du cours : une question qui en pose <b>deux à la fois</b>.`, r`Un <b>exemple</b> de ton choix, avec deux sujets dans la même question.`, r`La <b>correction</b>, déduite de la définition : deux questions séparées.`] },
    { id: 'eo2', notion: 'eviter', ouverte: true, enonce: r`Un questionnaire propose les réponses « jamais, parfois, souvent, régulièrement » à la question « À quelle fréquence faites-vous du sport ? ». Critiquez et proposez une amélioration.`,
      modele: r`Ces modalités sont des mots ambigus : « souvent » ou « régulièrement » peuvent être interprétés différemment par les répondants, ce qui rend les données peu fiables. Il faut les remplacer par des fréquences précises : moins d'une fois, 1 à 2 fois par semaine, 3 à 4 fois par semaine, 5 à 6 fois par semaine, tous les jours.`,
      attendu: [r`Le diagnostic : des <b>mots ambigus</b>.`, r`La conséquence : interprétations différentes, <b>données peu fiables</b>.`, r`La correction : des <b>fréquences chiffrées</b> (« 1 à 2 fois par semaine »…).`] },

    /* ---------------- inclure ---------------- */
    { id: 'i1', notion: 'inclure', enonce: r`Après la collecte, un groupe constate que 85 % de ses répondants ont 19 ou 20 ans, alors que l'étude porte sur les 18-35 ans. Grâce à quoi le sait-il, et qu'en conclut-il ?`, choix: [r`Grâce aux questions démographiques : son échantillon ne représente pas la population visée`, r`Grâce à la question filtre : les plus de 20 ans ont été exclus à tort de l'enquête`, r`Grâce au contrôle d'attention : les répondants plus âgés ont répondu sans attention`], bonne: 0,
      pourquoi: [r`Elles servent à décrire l'échantillon et à évaluer sa représentativité.`, r`Rien n'indique un filtre mal réglé ; il ne fait qu'exclure les non-éligibles.`, r`Le contrôle d'attention ne renseigne pas sur l'âge des répondants.`] },
    { id: 'i2', notion: 'inclure', enonce: r`À quoi servent d'abord les questions démographiques ?`, choix: [r`À décrire l'échantillon et à évaluer sa représentativité`, r`À exclure les participants inattentifs`, r`À exclure les participants non éligibles`], bonne: 0,
      pourquoi: [r`Elles fournissent des informations essentielles pour décrire l'échantillon et évaluer sa représentativité.`, r`C'est le rôle de la question de contrôle d'attention.`, r`C'est le rôle des questions filtres.`] },
    { id: 'i3', notion: 'inclure', enonce: r`Un groupe a demandé le genre et le niveau d'études. Laquelle de ces analyses ces questions rendent-elles possible ?`, choix: [r`Comparer les réponses selon le genre ou le niveau d'études`, r`Exclure les répondants qui ne lisent pas les consignes`, r`Exclure dès le départ ceux qui ne font pas partie de la cible`], bonne: 0,
      pourquoi: [r`Deuxième usage du cours : analyser d'éventuelles différences entre les groupes de répondants.`, r`C'est le rôle de la question de contrôle d'attention.`, r`C'est le rôle de la question filtre.`] },
    { id: 'i4', notion: 'inclure', enonce: r`Question filtre et question de contrôle d'attention écartent toutes deux des répondants. Quelle est la différence ?`, choix: [r`Le filtre écarte ceux qui sont hors cible ; le contrôle, ceux qui ne lisent pas`, r`Le filtre écarte ceux qui ne lisent pas ; le contrôle, ceux qui sont hors cible`, r`Aucune : ce sont deux noms pour la même vérification`], bonne: 0,
      pourquoi: [r`Filtre : critères d'éligibilité. Contrôle d'attention : vérifier qu'on remplit le questionnaire avec attention.`, r`Les rôles sont inversés.`, r`Le cours les distingue justement : la raison de l'exclusion n'est pas la même.`] },
    { id: 'i5', notion: 'inclure', enonce: r`Sur 200 répondants, 30 échouent à la question de contrôle d'attention, mais leurs autres réponses paraissent normales. Que faire ?`, choix: [r`Exclure leurs 30 questionnaires de l'analyse`, r`Les garder, puisque le reste de leurs réponses semble cohérent`, r`Les garder, en signalant simplement le problème dans le rapport`], bonne: 0,
      pourquoi: [r`Règle du cours : les réponses des participants qui échouent à ce contrôle doivent être exclues de l'analyse.`, r`Des réponses données sans attention peuvent sembler normales : c'est justement pour cela qu'on contrôle.`, r`Les signaler ne suffit pas : elles compromettraient la qualité et la fiabilité des données.`] },
    { id: 'i6', notion: 'inclure', enonce: r`« Veuillez indiquer que vous avez lu attentivement cette question en sélectionnant "Rarement" ci-dessous. » Il s'agit :`, choix: [r`d'une question filtre`, r`d'une question démographique`, r`d'une question de contrôle d'attention`], bonne: 2,
      pourquoi: [r`Une question filtre porte sur l'éligibilité (es-tu concerné par l'enquête ?).`, r`Elle ne demande ni l'âge, ni le genre, ni le niveau d'études, ni le pays.`, r`C'est l'un des deux exemples du cours. Toute réponse autre que « Rarement » signale un manque d'attention.`] },
    { id: 'i7', notion: 'inclure', enonce: r`Un groupe trouve qu'une question de contrôle d'attention « fait peu sérieux » et décide de s'en passer dans un questionnaire de 8 questions. Qu'en dit le cours ?`, choix: [r`Il faut en inclure au moins une, car de nombreux participants répondent sans attention`, r`C'est acceptable : ce contrôle ne sert que dans les questionnaires longs`, r`C'est acceptable si le questionnaire commence par une question filtre`], bonne: 0,
      pourquoi: [r`« Inclure au moins une question de contrôle d'attention » : le cours ne fait pas d'exception.`, r`Le cours ne lie pas ce contrôle à la longueur du questionnaire.`, r`Le filtre vérifie l'éligibilité, pas l'attention : il ne remplace pas le contrôle.`] },
    { id: 'i8', notion: 'inclure', enonce: r`La consigne demande de sélectionner « Tout à fait d'accord ». Un participant coche « D'accord ». Il est :`, choix: [r`considéré comme attentif, car sa réponse est proche`, r`considéré comme inattentif`, r`considéré comme non éligible`], bonne: 1,
      pourquoi: [r`Il n'y a pas de « presque » : seule la réponse demandée compte.`, r`Les participants qui ne sélectionnent pas la réponse demandée sont considérés comme inattentifs.`, r`L'éligibilité relève des questions filtres, pas du contrôle d'attention.`] },
    { id: 'i9', notion: 'inclure', enonce: r`Un participant inattentif a coché « Tout à fait d'accord » partout. Que risquent ses réponses si on les garde ?`, choix: [r`Fausser les résultats : des réponses sans réelle attention compromettent la fiabilité des données`, r`Rien : elles s'annulent avec celles des autres répondants inattentifs`, r`Rendre l'échantillon non représentatif, puisque ce répondant est hors cible`], bonne: 0,
      pourquoi: [r`C'est la raison donnée par le cours pour inclure un contrôle et exclure ceux qui y échouent.`, r`Rien ne garantit qu'elles s'annulent : ici, elles tirent toutes les moyennes vers l'accord.`, r`Il peut faire partie de la cible : le problème est son attention, pas son éligibilité.`] },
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
    { id: 'r4', num: 217, source: 'prof', fixe: true, notion: 'repondant', enonce: r`À quoi le télescopage temporel fait-il référence ?`,
      choix: [r`Oublier complètement un événement`, r`Se souvenir d'un événement comme étant plus récent qu'il ne l'était réellement`, r`Refuser de répondre à une question`, r`Choisir la mauvaise option de réponse`], bonne: 1,
      pourquoi: [r`Faux : c'est l'omission, « incapacité à se souvenir d'un événement ».`,
        r`Juste : le cours le définit comme une « compression temporelle » : l'événement est placé plus près dans le temps qu'il ne l'est.`,
        r`Faux : refuser de répondre est un inconvénient de l'enquête (« les répondants ne veulent pas répondre »), pas une erreur de mémoire.`,
        r`Faux : cocher la mauvaise option relève plutôt de l'inattention, repérée par la question de contrôle d'attention.`] },
    { id: 'r5', notion: 'repondant', enonce: r`Laquelle de ces situations est une « création » au sens du cours ?`, choix: [r`Léa se souvient d'un SMS promotionnel que la marque n'a jamais envoyé`, r`Léa a oublié le SMS promotionnel reçu il y a trois semaines`, r`Léa situe la semaine dernière un SMS reçu il y a deux mois`], bonne: 0,
      pourquoi: [r`Se souvenir d'un événement qui ne s'est pas produit : création.`, r`L'événement a eu lieu mais il est oublié : omission.`, r`L'événement est rapproché dans le temps : télescopage (compression temporelle).`] },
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
    { id: 'durR1', notion: 'repondant', enonce: r`Une enquête sur la livraison de repas demande à tous : « Êtes-vous satisfait des délais de livraison d'Uber Eats ? ». Beaucoup de répondants n'y ont jamais commandé. Quelle combinaison de parades est la plus juste ?`, choix: [r`Une question filtre pour ceux qui n'y ont jamais commandé, et « ne sait pas » pour les clients sans avis`, r`L'option « ne sait pas » seule, qui suffit pour tous ceux qui n'y ont jamais commandé`, r`Une question de contrôle d'attention pour repérer ceux qui n'y ont jamais commandé`], bonne: 0,
      pourquoi: [r`Le cours donne les deux parades contre les répondants qui répondent même mal informés. Pour les non-éligibles, il juge la question filtre préférable à « ne sait pas » (cas de la carte d'embarquement) ; « ne sait pas » reste utile pour un client qui n'a pas d'avis.`, r`Pour des non-éligibles, le cours juge préférable une question filtre plutôt que l'option « ne sait pas » (cas de la carte d'embarquement).`, r`Le contrôle d'attention vérifie la lecture des consignes, pas l'éligibilité.`] },
    { id: 'ro1', notion: 'repondant', ouverte: true, enonce: r`Citez et définissez les trois erreurs de mémoire du répondant. Quelle tendance des répondants et quelle parade le cours indique-t-il ?`,
      modele: r`L'omission est l'incapacité à se souvenir d'un événement. Le télescopage est une compression temporelle. La création consiste à se souvenir d'un événement qui ne s'est en réalité pas produit. Le cours note que les répondants ont tendance à surestimer leur fréquence d'utilisation ; pour tenir compte de leur mémoire, on utilise le rappel assisté.`,
      attendu: [r`<b>Omission</b> : incapacité à se souvenir d'un événement.`, r`<b>Télescopage</b> : compression temporelle.`, r`<b>Création</b> : souvenir d'un événement qui ne s'est pas produit.`, r`Tendance à <b>surestimer</b> la fréquence d'utilisation.`, r`Parade : le <b>rappel assisté</b>.`] },
    { id: 'ro2', notion: 'repondant', ouverte: true, enonce: r`Vous craignez que certains participants répondent à des questions sur un service qu'ils ne connaissent pas. Que recommande le cours ?`,
      modele: r`Les répondants ont tendance à répondre même s'ils sont mal informés, voire pas informés du tout. Il faut donc inclure des questions filtres, qui permettent d'exclure les participants qui ne seraient pas en mesure de fournir des données utiles. On peut aussi inclure l'option « ne sait pas ». Pour écarter les participants non éligibles, la question filtre est préférable à l'option « ne sait pas ».`,
      attendu: [r`Le constat : on répond <b>même mal informé</b>.`, r`<b>Questions filtres</b> : exclure ceux qui ne peuvent pas fournir de données utiles.`, r`Option <b>« ne sait pas »</b>.`, r`Le filtre est préférable pour les participants <b>non éligibles</b>.`] },

    /* ---------------- pilote ---------------- */
    { id: 'pi1', notion: 'pilote', enonce: r`Un groupe publie son questionnaire dès la dernière question rédigée, sans l'essayer, puis s'aperçoit qu'une question est sautée par erreur pour la moitié des répondants. Quelle étape du processus a-t-il négligée ?`, choix: [r`L'étape 3 : tester le questionnaire, pour vérifier qu'il s'enchaîne correctement`, r`L'étape 1 : lister les variables avant de rédiger les questions`, r`L'étape 2 : préparer les questions filtres avant de formuler les questions`], bonne: 0,
      pourquoi: [r`« Le questionnaire s'enchaîne-t-il correctement ? » et « La technologie fonctionne-t-elle ? » sont dans la liste du test pilote.`, r`La variable était prévue, puisque la question existe : c'est son enchaînement qui a échoué.`, r`Les filtres ont pu être prévus ; seul un test aurait révélé l'erreur d'enchaînement.`] },
    { id: 'pi2', notion: 'pilote', enonce: r`Une étudiante envoie son questionnaire à six camarades de promo, puis leur demande ce qui les a gênés. Pourquoi est-ce un pilote informel et non accompagné ?`, choix: [r`Elle n'est pas présente pendant qu'ils répondent : elle recueille leurs réactions après`, r`L'échantillon est trop petit : un pilote accompagné exige un large échantillon`, r`Ses camarades n'ont pas été tirés au sort, ce qu'exige un pilote accompagné`], bonne: 0,
      pourquoi: [r`Informel : petit échantillon de convenance, réactions recueillies après. Accompagné : vous êtes présent pendant le test.`, r`C'est le pilote à grande échelle qui suppose un large échantillon.`, r`Aucun pilote du cours n'exige de tirage au sort ; l'informel repose même sur la convenance.`] },
    { id: 'pi3', notion: 'pilote', enonce: r`Qu'apporte un pilote accompagné qu'un pilote informel n'apporte pas ?`, choix: [r`Le ressenti du participant recueilli pendant qu'il répond, en votre présence`, r`La vérification de la fiabilité de l'échelle sur un large échantillon`, r`Un échantillon tiré au sort, donc représentatif de la population`], bonne: 0,
      pourquoi: [r`Accompagné : vous êtes présent lors du test et le participant vous fait part de son ressenti.`, r`C'est l'apport du pilote à grande échelle.`, r`Le cours ne parle de tirage au sort pour aucun type de pilote.`] },
    { id: 'pi4', notion: 'pilote', enonce: r`À quoi sert un pilote à grande échelle ?`, choix: [r`À recueillir le ressenti d'un participant en direct`, r`À remplacer la collecte de données`, r`À vérifier la fiabilité de l'échelle`], bonne: 2,
      pourquoi: [r`C'est le pilote accompagné.`, r`Un pilote reste un test : il précède la collecte, il ne la remplace pas.`, r`Large échantillon, pour les études d'ampleur, permettant de vérifier la fiabilité de l'échelle.`] },
    { id: 'pi5', notion: 'pilote', enonce: r`Tu t'assois à côté d'un camarade pendant qu'il remplit ton questionnaire, et il te dit à voix haute ce qu'il comprend mal. C'est un pilote :`, choix: [r`accompagné`, r`informel`, r`à grande échelle`], bonne: 0,
      pourquoi: [r`Tu es présent lors du test, et le participant te fait part de son ressenti.`, r`Le pilote informel se définit par un petit échantillon de convenance dont on recueille les réactions ensuite. Ici, ce qui compte est ta présence pendant le test.`, r`Un seul camarade n'est pas un large échantillon.`] },
    { id: 'pi6', notion: 'pilote', enonce: r`Un institut a fait un pilote accompagné avec 5 personnes. Il prépare une enquête nationale avec une échelle nouvelle. Que peut-il encore lui manquer ?`, choix: [r`Un pilote à grande échelle, pour vérifier la fiabilité de l'échelle`, r`Un second pilote accompagné, pour vérifier la fiabilité de l'échelle`, r`Rien : un pilote accompagné vérifie aussi la fiabilité de l'échelle`], bonne: 0,
      pourquoi: [r`Le pilote à grande échelle, sur un large échantillon, est prévu pour les études d'ampleur et vérifie la fiabilité de l'échelle.`, r`Un pilote accompagné reste un test sur quelques personnes : il ne vérifie pas la fiabilité de l'échelle.`, r`Le pilote accompagné recueille un ressenti ; la fiabilité de l'échelle relève du grand pilote.`] },
    { id: 'pi7', notion: 'pilote', enonce: r`Laquelle de ces questions fait partie de la liste du test pilote ?`, choix: [r`« L'échantillon est-il représentatif ? »`, r`« Les hypothèses sont-elles confirmées ? »`, r`« Combien de temps prend le questionnaire ? »`], bonne: 2,
      pourquoi: [r`La représentativité s'évalue avec les questions démographiques, après la collecte.`, r`Cela relève de l'analyse des données, pas du test du questionnaire.`, r`Elle figure dans la liste, avec la compréhension des questions et des instructions, l'enchaînement, les erreurs et la technologie.`] },
    { id: 'pi8', notion: 'pilote', enonce: r`Trois étudiants préparent un questionnaire pour 100 répondants. Ils prévoient un pilote à grande échelle « pour être sûrs ». Qu'en dire ?`, choix: [r`Disproportionné : ce pilote est prévu pour les études d'ampleur ; un pilote informel ou accompagné suffit`, r`Indispensable : toute étude doit vérifier la fiabilité de son échelle sur un large échantillon`, r`Inutile : un test pilote est facultatif quand le questionnaire est court`], bonne: 0,
      pourquoi: [r`Le cours réserve le pilote à grande échelle aux études d'ampleur.`, r`Le cours ne l'impose pas à toutes les études : il le réserve aux études d'ampleur.`, r`Le test est l'étape 3 du processus, quelle que soit la longueur du questionnaire.`] },
    { id: 'pi9', notion: 'pilote', enonce: r`Un camarade dit : « Notre pilote à grande échelle, c'est notre collecte : on gardera ces réponses. » Que lui répondre ?`, choix: [r`Le pilote reste un test, fait avant la collecte, pour vérifier la fiabilité de l'échelle`, r`C'est juste : dans les études d'ampleur, le grand pilote remplace la collecte`, r`C'est juste, à condition d'exclure ceux qui échouent au contrôle d'attention`], bonne: 0,
      pourquoi: [r`Le pilote appartient à l'étape 3, « tester le questionnaire » : c'est encore un test, avant la collecte, ici pour vérifier la fiabilité de l'échelle.`, r`Rien dans le cours ne fait du pilote la collecte : il sert à tester le questionnaire avant de le publier.`, r`Exclure les inattentifs ne transforme pas un test en collecte : le questionnaire peut encore changer après le pilote.`] },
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
    { id: 'cr2', notion: 'critique', enonce: r`Une enseigne mesure la satisfaction avec : Excellent, Très bien, Bien, Correct, Médiocre, et annonce « 85 % de clients positifs ». Pourquoi se méfier ?`, choix: [r`L'échelle est déséquilibrée : 4 cases positives sur 5 orientent les résultats vers le positif`, r`L'échelle n'a pas de libellés : les clients ne savaient pas dans quel sens répondre`, r`L'échelle a 5 points, alors que le cours en exige 7 pour une échelle de Likert`], bonne: 0,
      pourquoi: [r`Intentionnel ou non, une échelle déséquilibrée conduit à des données biaisées, orientées vers des résultats positifs.`, r`Chaque catégorie a ici un libellé : le défaut est le déséquilibre.`, r`Le cours recommande 5 ou 7 points : 5 est conforme.`] },
    { id: 'cr3', notion: 'critique', enonce: r`Dans le cas de la carte d'embarquement (Excellent, Very good, Good, Fair, Poor), le cours compte :`, choix: [r`2 catégories positives contre 3 négatives`, r`4 catégories positives contre 1 négative`, r`autant de catégories positives que négatives`], bonne: 1,
      pourquoi: [r`C'est l'inverse : le positif domine.`, r`Excellent, très bien, bien, correct contre médiocre.`, r`Si c'était le cas, l'échelle serait équilibrée et le cours ne la critiquerait pas.`] },
    { id: 'cr4', notion: 'critique', enonce: r`Une question propose une échelle « 1 2 3 4 5 » sans aucun mot sous les chiffres. Quel est le problème ?`, choix: [r`L'échelle est déséquilibrée`, r`C'est une question à double détente`, r`Le répondant ne connaît pas le sens de l'échelle`], bonne: 2,
      pourquoi: [r`On ne peut même pas le dire : sans libellés, on ne sait pas ce qui est positif ou négatif.`, r`La double détente concerne l'énoncé de la question, pas l'échelle.`, r`Absence de libellés sur les catégories : 5 est-il le meilleur ou le pire ?`] },
    { id: 'cr5', notion: 'critique', enonce: r`Lequel de ces éléments le cours range-t-il parmi les points positifs d'un questionnaire ?`, choix: [r`Des sections portant un titre explicite, qui annoncent le thème`, r`Des catégories positives placées à gauche, pour mettre en confiance`, r`Des notes de 1 à 5 sans libellés, pour ne pas influencer le répondant`], bonne: 0,
      pourquoi: [r`C'est un point positif du cas 1 : on comprend le thème de chaque section.`, r`C'est la « visualisation inhabituelle » reprochée au cas de la carte d'embarquement.`, r`C'est un défaut du cas 4 : le répondant ne connaît pas le sens de l'échelle.`] },
    { id: 'cr6', notion: 'critique', enonce: r`Dans le cas 1, le cours cite le Net Promoter Score comme exemple :`, choix: [r`de question filtre`, r`d'échelle validée`, r`de question de contrôle d'attention`], bonne: 1,
      pourquoi: [r`Une question filtre écarte les non éligibles. Le Net Promoter Score mesure une intention de recommandation.`, r`« Utilisation d'une échelle validée (par exemple le Net Promoter Score). »`, r`Un contrôle d'attention impose la réponse à cocher. Ce n'est pas le cas ici.`] },
    { id: 'cr7', notion: 'critique', enonce: r`Cas de la carte d'embarquement : une colonne « Don't know/no opinion » permet à ceux qui n'ont pas reçu de carte de répondre. Que préconise le cours pour ces non-éligibles ?`, choix: [r`Une question filtre en amont, pour les écarter`, r`Garder l'option, comptée comme point positif dans le cas Disney+`, r`Ajouter une catégorie négative pour équilibrer l'échelle`], bonne: 0,
      pourquoi: [r`Le cours écrit qu'il est préférable d'utiliser une question filtre pour écarter les non-éligibles, plutôt que l'option « Ne sait pas ».`, r`Tentant : le cours compte bien « Je ne sais pas » en point positif dans le cas Disney+, mais pour la carte d'embarquement il écrit qu'une question filtre est préférable pour écarter les non-éligibles.`, r`L'échelle est bien déséquilibrée, mais c'est un autre défaut : il ne règle pas le cas des non-éligibles.`] },
    { id: 'cr8', notion: 'critique', enonce: r`Quelle « visualisation inhabituelle » le cours reproche-t-il au cas de la carte d'embarquement ?`, choix: [r`Les catégories positives sont à gauche et les négatives à droite`, r`Il y a trop de couleurs différentes sur l'échelle de réponse`, r`Les émoticônes remplacent les libellés écrits des catégories`], bonne: 0,
      pourquoi: [r`C'est la remarque du cours, mot pour mot. On en déduit que le sens habituel est l'inverse : négatif à gauche, positif à droite.`, r`Les couleurs sont un point positif, relevé dans le cas 1.`, r`Les émoticônes sont un point positif du cas 1.`] },
    { id: 'cr9', notion: 'critique', enonce: r`Un étudiant critique le cas 1 : « La question de recommandation va de 0 à 10 au lieu de 5 ou 7 points : c'est une erreur. » Que répond le cours ?`, choix: [r`Le cours n'y voit que du positif : c'est une échelle validée, le Net Promoter Score`, r`Il a raison : toute échelle doit avoir 5 ou 7 points, comme le recommande le cours`, r`Il a raison : 11 points rendent l'échelle déséquilibrée et biaisent les données`], bonne: 0,
      pourquoi: [r`Le cas 1 ne reçoit que des éléments positifs, dont l'utilisation d'une échelle validée (NPS).`, r`Les 5 ou 7 points sont une recommandation pour les échelles de Likert sur Qualtrics, pas une règle pour toute échelle.`, r`Déséquilibre = plus de catégories positives que négatives. Une échelle numérique de 0 à 10 n'est pas dans ce cas.`] },
    { id: 'cr10', notion: 'critique', enonce: r`Item « Delay in getting in touch with me », noté de 1 à 5 sans libellés. Quelles critiques le cours formule-t-il ?`, choix: [r`Échelle de Likert déséquilibrée et visualisation inhabituelle`, r`Question à double détente et mot ambigu de fréquence`, r`Item peu clair et ambigu, et échelle dont le répondant ne connaît pas le sens`], bonne: 2,
      pourquoi: [r`Ce sont les critiques du cas de la carte d'embarquement.`, r`Le cours ne relève ni double détente ni mot de fréquence dans ce cas.`, r`Items peu clairs et très ambigus, sujets à interprétation personnelle ; absence de libellés sur les catégories.`] },
    { id: 'durCr1', notion: 'critique', enonce: r`Une échelle propose : Très bon, Bon, Ni bon ni mauvais, Mauvais, Très mauvais, du positif à gauche au négatif à droite. Que lui reprocher, d'après la grille du cours ?`, choix: [r`Seulement une visualisation inhabituelle : le positif est à gauche`, r`Une échelle déséquilibrée, orientée vers des résultats positifs`, r`Rien : l'échelle est équilibrée et libellée, donc conforme`], bonne: 0,
      pourquoi: [r`2 positives, 1 neutre, 2 négatives : l'échelle est équilibrée. Mais l'ordre positif à gauche est la visualisation inhabituelle reprochée au cas 2.`, r`Il y a autant de catégories positives que négatives : pas de déséquilibre.`, r`Équilibre et libellés sont bons, mais le sens d'affichage est inhabituel.`] },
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
    { id: 'q2', notion: 'qualtrics', enonce: r`Un groupe crée sa batterie Likert en répétant six questions « Multiple choice », une par affirmation. Que lui conseiller sur Qualtrics ?`, choix: [r`Une « Matrix table » : les affirmations partagent le même continuum dans une grille`, r`Rien : « Multiple choice » est le type prévu pour les échelles de Likert`, r`Un « Text entry » par affirmation, pour recueillir plus de nuances`], bonne: 0,
      pourquoi: [r`Matrix table : pour les échelles de Likert et les différentiels sémantiques, avec le nombre d'énoncés et de points à régler.`, r`Multiple choice sert aux choix multiples et dichotomiques ; le cours associe Likert à la Matrix table.`, r`Text entry sert aux questions ouvertes : on perdrait le continuum.`] },
    { id: 'q3', notion: 'qualtrics', enonce: r`Quel type de question Qualtrics utilise-t-on pour une question ouverte ?`, choix: [r`Text/Graphic`, r`Matrix Table`, r`Text Entry`], bonne: 2,
      pourquoi: [r`« Text/Graphic » affiche un texte ou une image. Le répondant n'y écrit rien.`, r`« Matrix Table » sert aux échelles de Likert et au différentiel sémantique.`, r`« Text Entry » (saisie de texte). « Text type » règle l'espace pour écrire.`] },
    { id: 'q4', notion: 'qualtrics', enonce: r`Pour une question à différentiel sémantique dans une « Matrix Table », quel type de matrice choisit-on ?`, choix: [r`Bipolaire`, r`Likert`, r`Menu déroulant`], bonne: 0,
      pourquoi: [r`Type de matrice : Likert ou bipolaire (pour le différentiel sémantique).`, r`Le type Likert sert aux échelles de Likert.`, r`Le menu déroulant est un format de la question à choix multiple, pas un type de matrice.`] },
    { id: 'q5', notion: 'qualtrics', enonce: r`Pour « Avez-vous un abonnement Netflix ? », quel réglage Qualtrics correspond au cours ?`, choix: [r`« Multiple choice » avec 2 choix : la question devient dichotomique`, r`« Matrix table » de type bipolaire, puisqu'il y a deux pôles`, r`« Text entry » sur une ligne, pour une réponse libre et courte`], bonne: 0,
      pourquoi: [r`Le cours le précise : avec seulement 2 options, la question à choix multiple devient dichotomique.`, r`Bipolaire sert au différentiel sémantique (deux adjectifs opposés), pas à un Oui/Non.`, r`Une case libre pour un oui/non complique l'analyse sans rien apporter.`] },
    { id: 'q6', notion: 'qualtrics', enonce: r`Combien de points le cours recommande-t-il pour une échelle de Likert ?`, choix: [r`3 ou 4`, r`10`, r`5 ou 7`], bonne: 2,
      pourquoi: [r`Ce n'est pas la recommandation du cours.`, r`Ce n'est pas la recommandation du cours pour une échelle de Likert.`, r`« Nous recommandons d'utiliser une échelle à 5 ou 7 points pour les échelles de Likert. »`] },
    { id: 'q7', notion: 'qualtrics', enonce: r`Quand tu remplis ton questionnaire avec « Preview », tes réponses :`, choix: [r`ne sont pas enregistrées`, r`sont enregistrées avec celles des vrais participants`, r`sont envoyées à ton enseignant`], bonne: 0,
      pourquoi: [r`Preview sert à vérifier que tout fonctionne : les réponses ne sont pas enregistrées.`, r`C'est justement ce que Preview évite.`, r`Pour partager avec l'enseignant, on utilise « Collaborate » ou on lui envoie le lien.`] },
    { id: 'q8', notion: 'qualtrics', enonce: r`Ton questionnaire est publié et 40 personnes ont déjà répondu. Tu repères une option mal formulée. Que dit le cours ?`, choix: [r`Aucune modification après publication : la vérification se fait avant (Preview, pilote)`, r`La corriger directement : une reformulation ne change pas les données`, r`La corriger dans Preview : les réponses déjà reçues seront mises à jour`], bonne: 0,
      pourquoi: [r`« Aucune modification du questionnaire ne doit être effectuée après la publication. » D'où l'intérêt de Preview et du test pilote.`, r`Les 40 premiers auraient répondu à une question différente des suivants : les réponses ne seraient plus comparables.`, r`En Preview, les réponses ne sont pas enregistrées, et rien ne met à jour les réponses déjà reçues.`] },
    { id: 'q9', notion: 'qualtrics', enonce: r`Quelle fonction permet à un autre utilisateur Qualtrics de consulter ton enquête, de la modifier et de télécharger les données ?`, choix: [r`Copy project`, r`Preview`, r`Collaborate`], bonne: 2,
      pourquoi: [r`« Copy project » crée une copie du projet, pour en faire différentes versions.`, r`« Preview » partage un simple aperçu, sans accès aux données.`, r`On saisit l'adresse e-mail de la personne, qui doit avoir un compte Qualtrics.`] },
    { id: 'q10', notion: 'qualtrics', enonce: r`Tes 20 questions s'affichent sur une seule page interminable. Quels moyens le cours donne-t-il pour changer de page ?`, choix: [r`Répartir les questions dans plusieurs blocs, ou insérer des « Add page break »`, r`Utiliser « Copy project » pour découper le questionnaire en plusieurs versions`, r`Passer les questions en « Text/Graphic » pour aérer l'affichage`], bonne: 0,
      pourquoi: [r`Blocs différents : chaque bloc entraîne une nouvelle page. Même bloc : « Add page break » entre les questions.`, r`Copy project crée des versions différentes du projet, pas des pages.`, r`Text/Graphic affiche un texte (l'introduction), ce n'est pas un type de question pour répondre.`] },
    { id: 'q11', notion: 'qualtrics', enonce: r`Tu veux créer plusieurs versions du même questionnaire. Quelle fonction utilises-tu ?`, choix: [r`Collaborate`, r`Copy project`, r`Publish`], bonne: 1,
      pourquoi: [r`« Collaborate » partage l'enquête avec d'autres personnes.`, r`Copier le projet pour en créer différentes versions.`, r`« Publish » génère le lien de collecte.`] },
    { id: 'q12', notion: 'qualtrics', enonce: r`Dans quel ordre démarre-t-on un nouveau questionnaire sur Qualtrics ?`, choix: [r`« Survey », « Publish », « Create a new project »`, r`« Get started », « Create project », « Create a new project »`, r`« Create a new project », « Survey », « Get started », titre, « Create project »`], bonne: 2,
      pourquoi: [r`« Publish » n'arrive qu'à la toute fin, quand le questionnaire est prêt.`, r`« Create a new project » est le premier bouton, sur la page d'accueil.`, r`C'est la séquence montrée dans le cours.`] },
    { id: 'q13', notion: 'qualtrics', enonce: r`Dans une question à choix multiple, tu veux que le répondant puisse cocher plusieurs marques. Quel réglage modifies-tu ?`, choix: [r`Le type de réponse : unique ou multiple`, r`Le format : liste ou menu déroulant`, r`Le type de matrice : Likert ou bipolaire`], bonne: 0,
      pourquoi: [r`Réglage A de la question à choix multiple : réponse unique ou multiple.`, r`Le format change seulement l'affichage des options.`, r`Ce réglage appartient à la « Matrix Table », pas au choix multiple.`] },
    { id: 'q14', notion: 'qualtrics', enonce: r`Tes questions sont créées dans des blocs différents. Que se passe-t-il lors du remplissage du questionnaire ?`, choix: [r`Chaque bloc entraîne une nouvelle page`, r`Toutes les questions s'affichent sur une seule page`, r`Les réponses ne sont pas enregistrées`], bonne: 0,
      pourquoi: [r`« Si les questions sont créées dans des blocs différents, chaque bloc entraîne une nouvelle page lors du remplissage du questionnaire. »`, r`C'est l'inverse : chaque bloc ouvre une nouvelle page.`, r`Les réponses non enregistrées, c'est le bouton « Preview ». Les blocs ne changent rien à l'enregistrement.`] },
    { id: 'q15', notion: 'qualtrics', enonce: r`Lequel de ces choix rend le questionnaire plus convivial, d'après le cours ?`, choix: [r`Afficher peu de questions par page`, r`Regrouper toutes les questions sur une page pour éviter les clics`, r`Passer toutes les échelles de Likert à 10 points pour plus de nuances`], bonne: 0,
      pourquoi: [r`« Idéalement, on affiche peu de questions par page, afin de rendre le questionnaire plus convivial. »`, r`C'est l'inverse de la recommandation du cours.`, r`Le cours recommande 5 ou 7 points pour les échelles de Likert.`] },
    { id: 'qo1', notion: 'qualtrics', ouverte: true, enonce: r`Sur Qualtrics, quelle différence y a-t-il entre « Preview » et « Publish » ?`,
      modele: r`Preview permet de visualiser et de partager l'aperçu du questionnaire : on peut le remplir pour vérifier que tout fonctionne correctement, mais les réponses ne sont pas enregistrées. Publish s'utilise une fois le questionnaire prêt : il génère un lien qui peut être partagé pour la collecte des données. Aucune modification du questionnaire ne doit être effectuée après la publication.`,
      attendu: [r`<b>Preview</b> : aperçu, pour vérifier que tout fonctionne.`, r`Preview : réponses <b>non enregistrées</b>.`, r`<b>Publish</b> : génère le <b>lien de collecte</b> des données.`, r`<b>Aucune modification</b> après la publication.`] },
    { id: 'qo2', notion: 'qualtrics', ouverte: true, enonce: r`Votre questionnaire comprend une introduction, une question « oui / non », une échelle de Likert et une question ouverte. Quel type de question Qualtrics utilisez-vous pour chacun ?`,
      modele: r`L'introduction se rédige avec le type « Text/Graphic ». La question « oui / non » est une question à choix multiple (« Multiple choice ») avec seulement deux options : elle devient dichotomique. L'échelle de Likert se crée avec « Matrix Table », type de matrice Likert, de préférence à 5 ou 7 points. La question ouverte utilise « Text Entry ».`,
      attendu: [r`Introduction : <b>Text/Graphic</b>.`, r`Oui / non : <b>Multiple choice</b> à 2 options, question <b>dichotomique</b>.`, r`Likert : <b>Matrix Table</b>, 5 ou 7 points.`, r`Question ouverte : <b>Text Entry</b>.`] },
    // Questions dans le style des quiz de la prof (ajout du 9 décembre)
    // QCM de la prof, quiz 2 (2 novembre), mot pour mot (questions sur le questionnaire). Les questions 207 et 217 remplacent e5 et r4 plus haut.
    { id: 'prof203', num: 203, source: 'prof', fixe: true, notion: 'pilote', enonce: r`Quel est l'objectif principal d'un test pilote ?`,
      choix: [r`Collecter les données finales`, r`Augmenter la taille de l'échantillon`, r`Vérifier que le questionnaire fonctionne correctement`, r`Recruter des participants`], bonne: 2,
      pourquoi: [r`Faux : le pilote se fait avant la collecte ; c'est l'étape 3 de la construction du questionnaire.`,
        r`Faux : la taille de l'échantillon se décide dans le plan de recherche ; le pilote ne sert pas à l'augmenter.`,
        r`Juste : étape 3, « s'assurer que le questionnaire fonctionne correctement » : questions comprises, instructions claires, enchaînement, durée, erreurs, technologie.`,
        r`Faux : le pilote teste le questionnaire ; il ne sert pas à recruter.`] },
    { id: 'prof205', num: 205, source: 'prof', fixe: true, notion: 'processus', enonce: r`Quel est le but des questions filtres ?`,
      choix: [r`Augmenter la longueur du questionnaire`, r`Exclure les participants qui ne remplissent pas les critères d'éligibilité`, r`Mesurer la satisfaction`, r`Collecter des données démographiques`], bonne: 1,
      pourquoi: [r`Faux : le cours conseille au contraire d'être concis et de faire des questionnaires courts.`,
        r`Juste : les questions filtres « excluent les participants qui ne répondent pas aux critères d'éligibilité de l'enquête ».`,
        r`Faux : la satisfaction se mesure dans le corps du questionnaire, par exemple avec une échelle de Likert.`,
        r`Faux : c'est le rôle des questions démographiques (âge, genre, niveau d'études, pays), qui décrivent l'échantillon.`] },
    { id: 'prof210', num: 210, source: 'prof', fixe: true, notion: 'inclure', enonce: r`Quel est le but d'une question de contrôle d'attention ?`,
      choix: [r`Mesurer la satisfaction`, r`Identifier des caractéristiques démographiques`, r`Évaluer si les participants sont attentifs`, r`Augmenter les taux de réponse`], bonne: 2,
      pourquoi: [r`Faux : la réponse attendue est imposée (« sélectionnez Tout à fait d'accord ») ; elle ne mesure rien sur le sujet.`,
        r`Faux : c'est le rôle des questions démographiques.`,
        r`Juste : elle vérifie « si les participants remplissent le questionnaire avec attention » ; ceux qui échouent sont exclus de l'analyse.`,
        r`Faux : elle sert à écarter des réponses, pas à en obtenir davantage.`] },
    { id: 'prof212', num: 212, source: 'prof', fixe: true, notion: 'eviter', enonce: r`Pourquoi les questions ambiguës posent-elles problème ?`,
      choix: [r`Elles sont trop courtes`, r`Elles peuvent être interprétées différemment par les répondants`, r`Elles augmentent le coût de l'enquête`, r`Elles améliorent la fiabilité`], bonne: 1,
      pourquoi: [r`Faux : la longueur n'est pas en cause ; le cours conseille même d'être concis.`,
        r`Juste : c'est la définition du cours, et cela « rend les données peu fiables ».`,
        r`Faux : le cours ne parle pas de coût à leur sujet.`,
        r`Faux : c'est l'inverse : elles rendent les données peu fiables.`] },
    // Questions courtes à 4 choix
    { id: 'qz1', notion: 'processus', enonce: r`Combien d'étapes compte le processus de construction d'un questionnaire ?`,
      choix: [r`3`, r`4`, r`5`, r`6`], bonne: 0,
      pourquoi: [r`Définition de l'objectif et conceptualisation, rédaction, test.`, r`Quatre, ce sont les étapes de l'approche scientifique (séance 1).`, r`Cinq, ce sont les étapes du processus d'étude de marché (séance 1).`, r`Six, ce sont les étapes de l'analyse des données qualitatives (séance 2).`] },
    { id: 'qz2', notion: 'processus', enonce: r`Lequel de ces éléments faut-il toujours inclure dans l'introduction du questionnaire ?`,
      choix: [r`La durée du questionnaire`, r`L'explication de l'objectif de l'étude`, r`Les questions démographiques`, r`La question de contrôle d'attention`], bonne: 0,
      pourquoi: [r`Avec la salutation, les remerciements, le consentement éclairé et la confidentialité.`, r`Le cours la place dans la conclusion, avec les remerciements.`, r`Elles font partie des questions, pas de l'introduction.`, r`Elle se glisse parmi les questions.`] },
    { id: 'qz3', notion: 'processus', enonce: r`Comment les questions sont-elles organisées dans le corps du questionnaire ?`,
      choix: [r`En sections selon le thème`, r`Par ordre de longueur`, r`Au hasard, sans ordre`, r`Par type de réponse`], bonne: 0,
      pourquoi: [r`Le cours : « organisées en sections selon le thème », reliées par des phrases de transition.`, r`Le cours ne parle pas de la longueur des questions pour les ordonner.`, r`L'ordre des thèmes se définit à l'étape 2.`, r`Le cours organise par thème, pas par format de réponse.`] },
    { id: 'qz4', notion: 'conseils', enonce: r`En quoi consiste la stratégie de l'entonnoir ?`,
      choix: [r`Commencer par des questions générales et simples`, r`Commencer par les questions les plus sensibles`, r`Commencer par les questions démographiques`, r`Terminer par les questions filtres`], bonne: 0,
      pourquoi: [r`Le cours : « questions générales et simples au début → stratégie de l'entonnoir ».`, r`Les questions sensibles ne doivent pas être placées au début.`, r`Le cours n'impose pas de commencer par elles ; la première question sert à motiver le répondant.`, r`Les filtres viennent juste après l'introduction, pour exclure dès le départ.`] },
    { id: 'qz5', notion: 'conseils', enonce: r`Où le cours dit-il de ne pas placer les questions sensibles ?`,
      choix: [r`Au début du questionnaire`, r`Au milieu du questionnaire`, r`Dans une section thématique`, r`Après une phrase de transition`], bonne: 0,
      pourquoi: [r`Le cours : « les questions sensibles ne doivent pas être placées au début ».`, r`Le cours ne l'interdit pas.`, r`Toutes les questions sont organisées en sections thématiques.`, r`Les phrases de transition relient les sections ; le cours ne l'interdit pas.`] },
    { id: 'qz6', notion: 'conseils', enonce: r`À quoi doit viser la première question d'un questionnaire ?`,
      choix: [r`Renforcer la motivation et la confiance du répondant`, r`Vérifier que le répondant lit attentivement`, r`Exclure les répondants qui ne sont pas éligibles`, r`Mesurer directement le cœur du sujet étudié`], bonne: 0,
      pourquoi: [r`C'est le conseil du cours ; elle peut même être sans rapport avec le sujet.`, r`C'est le rôle de la question de contrôle d'attention.`, r`C'est le rôle des questions filtres.`, r`On commence par des questions générales et simples (entonnoir).`] },
    { id: 'qz7', notion: 'conseils', enonce: r`Pour quelles questions le cours insiste-t-il surtout sur la nécessité de justifier l'information demandée ?`,
      choix: [r`Les questions sensibles`, r`Les questions filtres`, r`Les questions de contrôle d'attention`, r`Les questions dichotomiques`], bonne: 0,
      pourquoi: [r`Le cours : « justifier pourquoi certaines informations sont nécessaires (en particulier pour les questions sensibles) ».`, r`Les filtres vérifient l'éligibilité ; le cours ne demande pas de les justifier.`, r`Le cours ne demande pas de justifier ce contrôle.`, r`Ce format de question n'a rien de sensible en soi.`] },
    { id: 'qz8', notion: 'conseils', enonce: r`Une question « clairement définie » précise :`,
      choix: [r`qui, quoi, quand, pourquoi et comment`, r`l'âge, le genre et le niveau d'études`, r`la durée et la confidentialité`, r`le nombre de points de l'échelle`], bonne: 0,
      pourquoi: [r`C'est la formule du cours.`, r`Ce sont des questions démographiques.`, r`Ce sont des éléments de l'introduction.`, r`C'est un réglage de l'échelle (5 ou 7 points recommandés pour une Likert).`] },
    { id: 'qz9', notion: 'conseils', enonce: r`Quel est le premier conseil du cours pour un questionnaire bien conçu ?`,
      choix: [r`Être concis`, r`Multiplier les questions ouvertes`, r`Placer les questions sensibles au début`, r`Commencer par le cœur du sujet`], bonne: 0,
      pourquoi: [r`C'est le premier point de la liste ; il rejoint « des questionnaires courts » pour limiter la fatigue.`, r`L'usage des questions ouvertes doit rester limité (séance 3).`, r`C'est l'inverse de ce que dit le cours.`, r`On commence par des questions générales et simples.`] },
    { id: 'qz10', notion: 'eviter', enonce: r`Quelle conséquence le cours attribue-t-il aux questions ambiguës ?`,
      choix: [r`Des données peu fiables`, r`Un questionnaire trop long`, r`Un taux de refus de 50 %`, r`Un biais d'autosélection`], bonne: 0,
      pourquoi: [r`Interprétées différemment par les répondants, elles « rendent les données peu fiables ».`, r`L'ambiguïté porte sur le sens, pas sur la longueur.`, r`Environ 50 % de refus concerne les entretiens téléphoniques (séance 3).`, r`Le biais d'autosélection concerne les entretiens électroniques (séance 3).`] },
    { id: 'qz11', notion: 'eviter', enonce: r`Laquelle de ces formulations le cours oppose-t-il aux mots ambigus ?`,
      choix: [r`« 1 à 2 fois par semaine »`, r`« Occasionnellement »`, r`« Régulièrement »`, r`« Parfois »`], bonne: 0,
      pourquoi: [r`C'est une des fréquences précises proposées à la place des mots ambigus.`, r`Il figure dans la liste des mots ambigus.`, r`Il figure dans la liste des mots ambigus.`, r`Il figure dans la liste des mots ambigus.`] },
    { id: 'qz12', notion: 'inclure', enonce: r`Laquelle de ces questions fait partie des questions démographiques listées par le cours ?`,
      choix: [r`Le niveau d'études`, r`La fréquence d'achat`, r`La satisfaction globale`, r`L'intention d'achat`], bonne: 0,
      pourquoi: [r`La liste : âge, genre, niveau d'études, pays de résidence / nationalité.`, r`C'est une question de comportement, pas démographique.`, r`C'est une mesure d'attitude.`, r`C'est aussi une mesure d'attitude.`] },
    { id: 'qz13', notion: 'inclure', enonce: r`Combien de questions de contrôle d'attention le cours recommande-t-il d'inclure ?`,
      choix: [r`Au moins une`, r`Au moins cinq`, r`Une par section`, r`Aucune`], bonne: 0,
      pourquoi: [r`Le cours : « inclure au moins une question de contrôle d'attention ».`, r`Le cours ne fixe pas ce minimum.`, r`Le cours ne lie pas leur nombre aux sections.`, r`Le cours la range dans « ce que tout questionnaire devrait inclure ».`] },
    { id: 'qz14', notion: 'inclure', enonce: r`Pourquoi le cours juge-t-il nécessaire une question de contrôle d'attention ?`,
      choix: [r`De nombreux participants ne prennent pas le questionnaire au sérieux`, r`Les répondants ont tendance à surestimer leurs fréquences`, r`Seuls les participants intéressés par le sujet répondent en ligne`, r`Les répondants mal informés répondent quand même aux questions`], bonne: 0,
      pourquoi: [r`Des réponses données sans réelle attention « peuvent compromettre la qualité et la fiabilité des données ».`, r`C'est un problème de mémoire, traité par le rappel assisté.`, r`C'est le biais d'autosélection (séance 3).`, r`Ce problème se traite par les questions filtres et l'option « ne sait pas ».`] },
    { id: 'qz15', notion: 'repondant', enonce: r`Quelles sont les trois erreurs de mémoire présentées dans le cours ?`,
      choix: [r`Omission, télescopage, création`, r`Omission, inattention, création`, r`Télescopage, autosélection, omission`, r`Création, biais de l'enquêteur, omission`], bonne: 0,
      pourquoi: [r`Ce sont les trois erreurs liées à la mémoire du répondant.`, r`L'inattention n'est pas une erreur de mémoire ; elle se repère avec un contrôle d'attention.`, r`L'autosélection est un biais des entretiens électroniques.`, r`Le biais de l'enquêteur vient de l'enquêteur, pas de la mémoire du répondant.`] },
    { id: 'qz16', notion: 'repondant', enonce: r`Qu'est-ce que la création, au sens du cours ?`,
      choix: [r`Se souvenir d'un événement qui ne s'est pas produit`, r`Ne pas se souvenir d'un événement qui a eu lieu`, r`Situer un événement plus près qu'il ne l'est`, r`Surestimer sa fréquence d'utilisation`], bonne: 0,
      pourquoi: [r`C'est la définition du cours.`, r`C'est l'omission.`, r`C'est le télescopage, une compression temporelle.`, r`Le cours le signale à part : les répondants ont tendance à surestimer leur fréquence d'utilisation.`] },
    { id: 'qz17', notion: 'repondant', enonce: r`Quelle parade le cours propose-t-il pour les répondants mal informés ?`,
      choix: [r`Inclure l'option « ne sait pas »`, r`Utiliser le rappel assisté`, r`Ajouter un pilote accompagné`, r`Raccourcir le questionnaire`], bonne: 0,
      pourquoi: [r`Avec les questions filtres, c'est la parade du cours.`, r`Le rappel assisté répond aux problèmes de mémoire.`, r`Le pilote teste le questionnaire, il ne règle pas le manque d'information des répondants.`, r`Cela limite la fatigue, pas le manque d'information.`] },
    { id: 'qz18', notion: 'pilote', enonce: r`Qu'est-ce qu'un pilote informel ?`,
      choix: [r`Faire répondre un petit échantillon de convenance, puis recueillir ses réactions`, r`Être présent pendant le test pendant que le participant donne son ressenti`, r`Tester un large échantillon pour vérifier la fiabilité de l'échelle`, r`Remplir soi-même le questionnaire en mode Preview sur Qualtrics`], bonne: 0,
      pourquoi: [r`C'est la définition du cours.`, r`C'est le pilote accompagné.`, r`C'est le pilote à grande échelle.`, r`Preview permet de vérifier le questionnaire, mais ce n'est pas un des trois pilotes du cours.`] },
    { id: 'qz19', notion: 'pilote', enonce: r`Combien de types de test pilote le cours présente-t-il ?`,
      choix: [r`3`, r`2`, r`4`, r`5`], bonne: 0,
      pourquoi: [r`Informel, accompagné, à grande échelle.`, r`Il en manque un.`, r`Il y en a trois.`, r`Il y en a trois.`] },
    { id: 'qz20', notion: 'pilote', enonce: r`Pour quel type d'étude le pilote à grande échelle est-il prévu ?`,
      choix: [r`Les études d'ampleur`, r`Les études qualitatives`, r`Les projets étudiants`, r`Les entretiens en profondeur`], bonne: 0,
      pourquoi: [r`Le cours : « large échantillon (pour les études d'ampleur) permettant de vérifier la fiabilité de l'échelle ».`, r`Le pilote porte sur un questionnaire, outil quantitatif.`, r`Pour un petit projet, un pilote informel ou accompagné suffit.`, r`Un entretien se mène avec un guide, pas avec un questionnaire.`] },
    { id: 'qz21', notion: 'critique', enonce: r`Pourquoi une échelle de Likert déséquilibrée pose-t-elle problème ?`,
      choix: [r`Elle donne des données biaisées, orientées vers le positif`, r`Elle rend le questionnaire beaucoup trop long`, r`Elle oblige à ajouter une question filtre`, r`Elle empêche l'auto-administration en ligne`], bonne: 0,
      pourquoi: [r`Le cours : « intentionnel ou non, cela conduit à des données biaisées, orientées vers des résultats positifs ».`, r`Le déséquilibre porte sur les catégories, pas sur la longueur.`, r`La question filtre sert à écarter les non éligibles, autre point du cas.`, r`Le format de l'échelle ne change rien au mode d'administration.`] },
    { id: 'qz22', notion: 'critique', enonce: r`Dans le cas 1, qu'est-ce qui rend le questionnaire « extrêmement convivial » ?`,
      choix: [r`Les émoticônes et les couleurs`, r`Les longues grilles de questions`, r`Les échelles sans libellés`, r`Les catégories positives à gauche`], bonne: 0,
      pourquoi: [r`Ce sont les deux éléments cités par le cours.`, r`Rien de tel dans le cas 1 ; le cours conseille au contraire de limiter la fatigue.`, r`L'absence de libellés est un défaut, relevé dans le cas 4.`, r`C'est la « visualisation inhabituelle » reprochée au cas 2.`] },
    { id: 'qz23', notion: 'qualtrics', enonce: r`Quel type de question Qualtrics utilise-t-on pour les échelles de Likert ?`,
      choix: [r`Matrix Table`, r`Text Entry`, r`Text/Graphic`, r`Multiple choice`], bonne: 0,
      pourquoi: [r`« Matrix Table » sert aux échelles de Likert et aux différentiels sémantiques.`, r`« Text Entry » sert aux questions ouvertes.`, r`« Text/Graphic » sert à l'introduction et aux images.`, r`« Multiple choice » sert aux questions à choix multiple et dichotomiques.`] },
    { id: 'qz24', notion: 'qualtrics', enonce: r`Sur Qualtrics, que devient une question à choix multiple avec seulement 2 options ?`,
      choix: [r`Une question dichotomique`, r`Une question ouverte`, r`Une échelle de Likert`, r`Un différentiel sémantique`], bonne: 0,
      pourquoi: [r`Le cours : « avec seulement 2 options, la question devient dichotomique ».`, r`Une question ouverte se crée avec « Text Entry ».`, r`Une échelle de Likert se crée avec « Matrix Table ».`, r`Un différentiel sémantique se crée avec une « Matrix Table » bipolaire.`] },
    { id: 'qz25', notion: 'qualtrics', enonce: r`Que se passe-t-il quand on clique sur « Publish » ?`,
      choix: [r`Un lien est généré pour la collecte des données`, r`Les réponses saisies ne sont pas enregistrées`, r`Le projet est copié en plusieurs versions`, r`L'enquête est partagée avec un collègue`], bonne: 0,
      pourquoi: [r`Ensuite, aucune modification ne doit être faite.`, r`C'est le mode « Preview ».`, r`C'est « Copy project ».`, r`C'est « Collaborate ».`] },
    { id: 'qz26', notion: 'qualtrics', enonce: r`Dans une question « Text Entry », où règle-t-on l'espace dont disposent les participants pour écrire ?`,
      choix: [r`Dans « Text type »`, r`Dans « Rich Content Editor »`, r`Dans « Add page break »`, r`Dans le type de matrice`], bonne: 0,
      pourquoi: [r`C'est ce qu'indique le cours.`, r`Il sert à modifier la police et la taille d'un texte « Text/Graphic ».`, r`Il crée un saut de page entre deux questions d'un même bloc.`, r`Le type de matrice (Likert ou bipolaire) concerne la « Matrix Table ».`] },
  ],
};
