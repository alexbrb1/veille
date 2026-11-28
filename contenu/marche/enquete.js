// Séance 3 : l'enquête (définition, modes d'administration, objectifs, types de questions).
// Source : L3_FR_Survey_ (24 diapositives) et L3_FR-Travail_de_groupe (Remise 3). Termes du cours conservés.
import { entier } from '../../outils.js';
const r = String.raw;

export default {
  id: 'enquete',
  nom: "L'enquête",
  quoi: "Ce qu'est une enquête, comment l'administrer, à quoi elle sert et quels types de questions poser.",
  figure: 'reseau',
  notions: [
    /* ------------------------------------------------------------------ */
    {
      id: 'definition', nom: "Qu'est-ce qu'une enquête",
      etapes: [
        { titre: 'Pourquoi une enquête',
          texte: r`<p class="idee">Tu as une idée de ce que pensent les clients. Tu veux maintenant des chiffres. L'outil pour ça, c'est l'enquête.</p>
            <p>Le cours la présente ainsi :</p>
            <ul><li>c'est la <b>technique la plus connue et la plus utilisée</b> dans les études marketing ;</li>
            <li>elle repose sur l'élaboration et l'utilisation de <b>questionnaires structurés et normalisés</b>.</li></ul>
            <p class="note">En anglais, enquête se dit <i>survey</i> : c'est le mot qui figure sur l'image de la diapositive.</p>` },
        { titre: "Ce que l'enquête permet de mesurer",
          texte: r`<p class="idee">Avec une enquête, le chercheur peut <b>mesurer et quantifier</b> presque tout ce qui se passe dans la tête et dans la vie des gens.</p>
            <div class="regle">Le chercheur peut mesurer et quantifier les <b>opinions</b>, les <b>croyances</b>, les <b>attitudes</b>, les <b>émotions</b>, les <b>perceptions</b>, les <b>données démographiques</b>, les <b>caractéristiques de style de vie</b>, etc.</div>
            <p class="note">Explication hors diapositives : <b>mesurer</b>, c'est donner une valeur ; <b>quantifier</b>, c'est compter combien de personnes.</p>` },
        { titre: 'Trois mots à ne pas confondre',
          texte: r`<p class="idee">Enquête, questionnaire, entretien : dans le langage courant on les mélange. Le cours leur donne trois sens précis.</p>
            <p>Moyen de s'en souvenir : l'enquête est la <b>méthode</b>, le questionnaire est l'<b>outil</b>, l'entretien est le <b>moment</b>.</p>`,
          visuel: { type: 'schema', forme: 'colonnes', titre: 'Terminologie', items: [
            { nom: 'Enquête', points: [r`La méthode, la technique`, r`Utilisée pour collecter des données primaires et quantitatives`] },
            { nom: 'Questionnaire', points: [r`L'outil`, r`Il permet de réaliser une enquête (mais aussi d'autres études quantitatives)`] },
            { nom: 'Entretien', points: [r`Le moment de la collecte des données`, r`Lorsque le participant remplit le questionnaire`] },
          ] } },
        { titre: 'Un questionnaire structuré',
          texte: r`<p class="idee">L'enquête utilise des <b>questionnaires structurés</b>. Le cours précise ce que cela veut dire en deux mots.</p>
            <div class="regle">Questionnaire structuré = <b>normalisé</b> + <b>ordre fixe</b>.</div>
            <p>En clair (explication hors diapositives) : tous les répondants reçoivent les mêmes questions, posées dans le même ordre. Personne n'improvise.</p>
            <p>C'est ce qui rend les réponses comparables d'une personne à l'autre, et donc comptables.</p>` },
        { titre: 'Les avantages et les limites',
          texte: r`<p>Le cours donne trois avantages et trois limites. Les avantages viennent du questionnaire structuré. Les limites viennent des répondants et de la difficulté à bien rédiger.</p>
            <p>« Incapables de répondre » a deux causes : les répondants <b>ne connaissent pas leurs préférences</b>, ou <b>aucune option disponible</b> ne leur correspond.</p>`,
          visuel: { type: 'schema', forme: 'colonnes', items: [
            { nom: 'Avantages', points: [r`Simple à administrer`, r`Données fiables`, r`Données hautement comparables : variabilité réduite`] },
            { nom: 'Limites', points: [r`Les répondants ne veulent pas répondre`, r`Les répondants sont incapables de répondre (ne connaissent pas leurs préférences, aucune option disponible)`, r`Difficile à élaborer (formulation, ordre, options, etc.)`] },
          ] } },
        { titre: 'Les confusions classiques',
          texte: r`<div class="piege"><b>Piège.</b> Dire « j'ai fait un questionnaire » pour dire « j'ai fait une enquête ». Le questionnaire n'est que l'outil. Il sert à l'enquête, mais aussi à d'autres études quantitatives.</div>
            <div class="piege"><b>Piège.</b> Dans cette séance, « entretien » ne veut pas dire « entretien approfondi ». C'est simplement le moment où le participant remplit le questionnaire. L'entretien approfondi est une technique qualitative, vue à la séance précédente.</div>
            <div class="piege"><b>Piège.</b> Croire que l'enquête est facile parce qu'elle est « simple à administrer ». Elle est simple à faire passer, mais <b>difficile à élaborer</b> : formulation, ordre, options.</div>` },
        { titre: 'À toi',
          question: { enonce: r`Dans la terminologie du cours, le questionnaire est :`, choix: [r`l'outil permettant de réaliser une enquête`, r`la méthode utilisée pour collecter des données primaires et quantitatives`, r`le moment de la collecte des données`], bonne: 0,
            pourquoi: [r`Le questionnaire est l'outil. Il sert à l'enquête, mais aussi à d'autres études quantitatives.`,
              r`Cette définition est celle de l'enquête : la méthode, la technique.`,
              r`Le moment de la collecte, lorsque le participant remplit le questionnaire, s'appelle l'entretien.`] } },
      ],
      formules: [
        { titre: 'Enquête', quand: 'La méthode, la technique utilisée pour collecter des données primaires et quantitatives. Technique la plus connue et la plus utilisée dans les études marketing.', mots: 'enquête survey définition méthode technique primaires quantitatives' },
        { titre: 'Questionnaire', quand: "L'outil permettant de réaliser une enquête (mais aussi d'autres études quantitatives).", mots: 'questionnaire outil définition' },
        { titre: 'Entretien (terminologie de l\'enquête)', quand: 'Le moment de la collecte des données, lorsque le participant remplit le questionnaire.', mots: 'entretien moment collecte définition' },
        { titre: 'Questionnaire structuré', quand: 'Normalisé et à ordre fixe.', mots: 'structuré normalisé ordre fixe' },
        { titre: "Avantages de l'enquête", quand: 'Simple à administrer. Données fiables. Données hautement comparables, variabilité réduite.', mots: 'avantages enquête fiables comparables variabilité' },
        { titre: "Limites de l'enquête", quand: 'Les répondants ne veulent pas répondre. Ils sont incapables de répondre (ne connaissent pas leurs préférences, aucune option disponible). Difficile à élaborer (formulation, ordre, options, etc.).', mots: 'limites inconvénients enquête répondants élaborer' },
      ],
      cartes: [
        { recto: r`Enquête : définition du cours ?`, verso: r`La méthode, la technique utilisée pour collecter des données primaires et quantitatives.` },
        { recto: r`Questionnaire : définition du cours ?`, verso: r`L'outil permettant de réaliser une enquête (mais aussi d'autres études quantitatives).` },
        { recto: r`Entretien, dans le vocabulaire de l'enquête ?`, verso: r`Le moment de la collecte des données, lorsque le participant remplit le questionnaire.` },
        { recto: r`Que veut dire « questionnaire structuré » ?`, verso: r`Normalisé, avec un ordre fixe.` },
        { recto: r`Les trois avantages de l'enquête ?`, verso: r`Simple à administrer, données fiables, données hautement comparables (variabilité réduite).` },
        { recto: r`Les trois limites de l'enquête ?`, verso: r`Les répondants ne veulent pas répondre, sont incapables de répondre, et le questionnaire est difficile à élaborer.` },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'administration', nom: 'Administrer une enquête',
      etapes: [
        { titre: 'Quatre façons de faire passer le questionnaire',
          texte: r`<p class="idee">Ton questionnaire est prêt. Reste à décider comment il arrive jusqu'au répondant. Le cours donne quatre modes.</p>
            <p>Clique sur chaque mode. Les numéros servent seulement à cliquer : il n'y a pas d'ordre entre eux.</p>
            <p class="note">Le cours les appelle tous « entretiens ». C'est logique : l'entretien est le moment où le participant remplit le questionnaire.</p>`,
          visuel: { type: 'schema', forme: 'etapes', titre: "Comment administrer une enquête", items: [
            { nom: 'Entretiens téléphoniques', detail: r`Un enquêteur pose les questions par téléphone. Deux formes : traditionnel ou assisté par ordinateur (CATI).` },
            { nom: 'Entretiens en face à face', detail: r`Un enquêteur rencontre le répondant. Deux types : entretiens à domicile ou interception en centre commercial.` },
            { nom: 'Entretien par courrier', detail: r`Questionnaires envoyés par courrier postal à des clients existants ou potentiels, souvent des panels de consommateurs.` },
            { nom: 'Entretiens électroniques', detail: r`Les répondants répondent de manière autonome à des questionnaires en ligne. Ils sont contactés par e-mail ou lorsqu'ils visitent un site web.` },
          ] } },
        { titre: 'Les entretiens téléphoniques',
          texte: r`<p class="idee">Au téléphone, l'enquêteur ne voit pas le répondant, mais c'est lui qui déroule le questionnaire.</p>
            <p>Il existe deux formes : <b>traditionnel</b> et <b>assisté par ordinateur (CATI)</b>. Le CATI apporte trois avantages :</p>
            <ul><li>plus rapide ;</li><li>personnalisation du questionnaire grâce à la <b>logique de saut</b> ;</li><li>les données sont immédiatement disponibles.</li></ul>
            <p class="note">Explication hors diapositives : la logique de saut fait passer automatiquement les questions qui ne concernent pas le répondant, selon ses réponses précédentes. CATI vient de l'anglais <i>Computer-Assisted Telephone Interviewing</i>.</p>`,
          visuel: { type: 'schema', forme: 'colonnes', titre: 'Entretiens téléphoniques', items: [
            { nom: 'Avantages', points: [r`L'enquêteur peut clarifier les ambiguïtés ou les questions difficiles`, r`Niveau de contrôle modéré : l'enquêteur ne voit pas l'environnement mais contrôle le questionnaire`] },
            { nom: 'Inconvénients', points: [r`Les questionnaires doivent être courts`, r`Scepticisme des consommateurs`, r`Biais de l'enquêteur : la présence de l'enquêteur influence les réponses`, r`Environ 50 % des participants sélectionnés refusent de répondre`] },
          ] } },
        { titre: 'Les entretiens en face à face',
          texte: r`<p class="idee">L'enquêteur est physiquement avec le répondant. C'est le mode où il contrôle le mieux la situation.</p>
            <p>Deux types : les <b>entretiens à domicile</b> et l'<b>interception en centre commercial</b>. Les deux peuvent se faire sur papier ou à l'aide d'un ordinateur portable ou d'une tablette.</p>
            <p>Ici, le biais de l'enquêteur passe par deux choses : la <b>formulation des questions</b> et la <b>sélection des répondants</b>.</p>`,
          visuel: { type: 'schema', forme: 'colonnes', titre: 'Entretien en face à face', items: [
            { nom: 'Avantages', points: [r`Contrôle élevé de l'environnement (pas de distractions)`, r`L'enquêteur peut aider à comprendre la question`] },
            { nom: 'Inconvénients', points: [r`Scepticisme des consommateurs`, r`Biais de l'enquêteur (formulation des questions, sélection des répondants)`, r`Nécessité de former les enquêteurs`, r`Pourcentage élevé de participants sélectionnés qui refusent de participer`] },
          ] } },
        { titre: "L'entretien par courrier",
          texte: r`<p class="idee">Le questionnaire part par la poste.</p>
            <div class="regle">Questionnaires envoyés par courrier postal à des <b>clients existants ou potentiels</b>.</div>
            <p>Cela implique souvent des <b>panels de consommateurs</b> ayant accepté de participer à des questionnaires postaux périodiques ou à des tests de produits.</p>
            <p>Conséquence chiffrée donnée par le cours : avec ces panels, le <b>taux de réponse est de 80 %</b>.</p>
            <p class="note">Compare : au téléphone, environ 50 % des participants sélectionnés refusent de répondre. Les membres d'un panel, eux, ont accepté d'avance.</p>` },
        { titre: 'Les entretiens électroniques',
          texte: r`<p class="idee">Les répondants répondent <b>de manière autonome</b> à des questionnaires en ligne. Il n'y a plus d'enquêteur.</p>
            <p>Ils peuvent être contactés <b>par e-mail</b> ou <b>lorsqu'ils visitent un site web</b>.</p>
            <p>C'est le mode qui a le plus d'avantages dans le cours, et deux inconvénients à connaître par leur nom : le <b>biais d'autosélection</b> et le fait d'être <b>auto-administré</b>.</p>`,
          visuel: { type: 'schema', forme: 'colonnes', titre: 'Entretiens électroniques', items: [
            { nom: 'Avantages', points: [r`Aucune donnée manquante : réponses obligatoires`, r`Grande flexibilité et logique de saut`, r`Rapide et peu coûteux`, r`Rapide à développer et à modifier`, r`Des images et des sons peuvent être ajoutés`, r`Pratique : les répondants peuvent répondre quand ils le souhaitent`] },
            { nom: 'Inconvénients', points: [r`Biais d'autosélection : seuls les participants intéressés par le sujet prennent part à l'étude`, r`Auto-administré : aucune clarification possible`] },
          ] } },
        { titre: 'Les confusions classiques',
          texte: r`<div class="piege"><b>Piège.</b> Confondre les deux biais. <b>Biais de l'enquêteur</b> : la présence de l'enquêteur influence les réponses (téléphone, face à face). <b>Biais d'autosélection</b> : seuls les participants intéressés par le sujet participent (électronique).</div>
            <div class="piege"><b>Piège.</b> Confondre les niveaux de contrôle. Face à face : contrôle <b>élevé</b> de l'environnement. Téléphone : contrôle <b>modéré</b>, car l'enquêteur ne voit pas l'environnement.</div>
            <p>Le tableau reprend ce que les diapositives disent de trois modes sur ces points. Pour le courrier, le cours ne donne que les panels et le taux de réponse de 80 %.</p>`,
          visuel: { type: 'schema', forme: 'colonnes', items: [
            { nom: 'Téléphone', points: [r`Contrôle modéré`, r`L'enquêteur peut clarifier`, r`Biais de l'enquêteur`, r`Environ 50 % de refus`] },
            { nom: 'Face à face', points: [r`Contrôle élevé de l'environnement`, r`L'enquêteur peut aider à comprendre`, r`Biais de l'enquêteur`, r`Pourcentage élevé de refus`] },
            { nom: 'Électronique', points: [r`Répondant autonome`, r`Aucune clarification possible`, r`Biais d'autosélection`, r`Rapide et peu coûteux`] },
          ] } },
        { titre: 'À toi',
          question: { enonce: r`Seuls les participants intéressés par le sujet prennent part à une enquête en ligne. Ce défaut s'appelle :`, choix: [r`le biais de l'enquêteur`, r`le biais d'autosélection`, r`le scepticisme des consommateurs`], bonne: 1,
            pourquoi: [r`Le biais de l'enquêteur, c'est la présence de l'enquêteur qui influence les réponses. En ligne, il n'y a pas d'enquêteur.`,
              r`C'est la définition du cours : seuls les participants intéressés par le sujet prennent part à l'étude.`,
              r`Le scepticisme des consommateurs est un inconvénient du téléphone et du face à face. Il ne décrit pas le fait que seuls les intéressés répondent.`] } },
      ],
      formules: [
        { titre: "Les quatre modes d'administration", quand: 'Entretiens téléphoniques, entretiens en face à face, entretien par courrier, entretiens électroniques.', mots: 'administrer modes téléphone face à face courrier électronique' },
        { titre: 'CATI', quand: 'Entretien téléphonique assisté par ordinateur. Plus rapide, personnalisation du questionnaire (logique de saut), données immédiatement disponibles.', mots: 'CATI téléphone assisté ordinateur logique de saut' },
        { titre: "Biais de l'enquêteur", quand: "La présence de l'enquêteur influence les réponses. En face à face : formulation des questions, sélection des répondants.", mots: 'biais enquêteur téléphone face à face' },
        { titre: "Biais d'autosélection", quand: "Seuls les participants intéressés par le sujet prennent part à l'étude. Inconvénient des entretiens électroniques.", mots: 'biais autosélection électronique en ligne' },
        { titre: 'Niveau de contrôle', quand: "Face à face : contrôle élevé de l'environnement (pas de distractions). Téléphone : contrôle modéré, l'enquêteur ne voit pas l'environnement mais contrôle le questionnaire.", mots: 'contrôle élevé modéré environnement' },
        { titre: 'Deux chiffres du cours', quand: 'Téléphone : environ 50 % des participants sélectionnés refusent de répondre. Courrier auprès de panels de consommateurs : taux de réponse de 80 %.', mots: 'taux de réponse refus panels 50 80' },
      ],
      cartes: [
        { recto: r`Les quatre modes d'administration d'une enquête ?`, verso: r`Entretiens téléphoniques, en face à face, par courrier, électroniques.` },
        { recto: r`Que veut dire CATI et qu'apporte-t-il ?`, verso: r`Entretien téléphonique assisté par ordinateur : plus rapide, logique de saut, données immédiatement disponibles.` },
        { recto: r`Les deux types d'entretiens en face à face ?`, verso: r`Entretiens à domicile et interception en centre commercial (sur papier, ordinateur portable ou tablette).` },
        { recto: r`Biais de l'enquêteur ou biais d'autosélection ?`, verso: r`Enquêteur : sa présence influence les réponses. Autosélection : seuls les intéressés par le sujet participent.` },
        { recto: r`Deux inconvénients des entretiens électroniques ?`, verso: r`Biais d'autosélection, et auto-administré : aucune clarification possible.` },
        { recto: r`Quel taux de réponse avec les panels par courrier ?`, verso: r`80 %. Les membres du panel ont accepté de participer à des questionnaires postaux périodiques ou à des tests de produits.` },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'objectifs', nom: "Les objectifs de l'enquête",
      etapes: [
        { titre: 'À quoi sert une enquête',
          texte: r`<p class="idee">Avant d'écrire la première question, tu dois savoir ce que tu cherches. Le cours donne quatre objectifs, chacun avec son exemple.</p>
            <p>Clique sur chaque objectif pour voir l'exemple associé. Les écrans suivants les reprennent un par un.</p>`,
          visuel: { type: 'schema', forme: 'etapes', titre: "Objectifs de l'enquête", items: [
            { nom: 'Comprendre la satisfaction des consommateurs', detail: r`Exemple du cours : l'évaluation de cours par les étudiants.` },
            { nom: 'Mesurer les comportements et les attitudes', detail: r`Exemple du cours : l'enquête McKinsey sur la durabilité dans la mode.` },
            { nom: 'Quantifier et généraliser les enseignements de la phase exploratoire', detail: r`Exemple du cours : 7-Eleven et son offre « food on the go ».` },
            { nom: 'Identifier des profils de consommateurs', detail: r`Par exemple pour la segmentation du marché. Exemple du cours : le cadre VALS.` },
          ] } },
        { titre: 'Comprendre la satisfaction',
          texte: r`<p class="idee">Premier objectif : <b>comprendre la satisfaction des consommateurs</b>. L'exemple du cours, tu le connais : l'évaluation de cours.</p>
            <p>Les étudiants évaluent chaque cours suivi selon six dimensions. Chaque dimension est une <b>affirmation</b> à évaluer :</p>
            <ul><li><b>Objectifs du cours</b> : « Les objectifs du cours sont clairement énoncés »</li>
            <li><b>Acquisition de connaissances et de compétences</b> : « J'ai développé de nouvelles connaissances et compétences »</li>
            <li><b>Clarté pédagogique</b> : « Le professeur enseigne de manière claire et structurée »</li>
            <li><b>Capacité à stimuler les étudiants</b> : « Le professeur a stimulé mon intérêt »</li>
            <li><b>Interactivité</b> : « Le professeur encourage l'interactivité pendant les séances »</li>
            <li><b>Ressources</b> : « Les ressources (exercices, études de cas, cours, etc.) sont adaptées pour faciliter l'apprentissage »</li></ul>
            <p class="note">Ici, le « consommateur », c'est l'étudiant. On ne demande pas « es-tu satisfait ? » d'un bloc : on découpe la satisfaction en dimensions.</p>` },
        { titre: 'Mesurer les comportements et les attitudes',
          texte: r`<p class="idee">Deuxième objectif. Exemple du cours : l'enquête McKinsey sur le sentiment des consommateurs sur la durabilité dans la mode.</p>
            <p>Les participants ont indiqué les changements de comportement survenus pendant la crise de la Covid-19. Résultats en % des répondants (n = 2 004) :</p>
            <table><tr><th></th><th>Mode de vie</th><th>Recycler</th><th>Emballages</th></tr>
            <tr><td>Strongly agree</td><td>7</td><td>17</td><td>9</td></tr>
            <tr><td>Agree</td><td>15</td><td>21</td><td>18</td></tr>
            <tr><td>Somewhat agree</td><td>35</td><td>29</td><td>34</td></tr>
            <tr><td>Somewhat disagree</td><td>25</td><td>17</td><td>22</td></tr>
            <tr><td>Disagree</td><td>12</td><td>9</td><td>10</td></tr>
            <tr><td>Strongly disagree</td><td>7</td><td>6</td><td>7</td></tr></table>
            <p><b>Mode de vie</b> : « J'ai apporté des changements importants à mon mode de vie pour réduire mon impact environnemental ». <b>Recycler</b> : « J'ai commencé à faire des efforts particuliers pour recycler ». <b>Emballages</b> : « J'ai fait des efforts particuliers pour acheter des produits avec des emballages respectueux de l'environnement ».</p>
            <p><b>Comment lire :</b> additionne les trois lignes « agree ». Recycler : $17 + 21 + 29 = 67$, donc 67 % des répondants sont d'accord, à des degrés divers. Mode de vie : 57 %. Emballages : 61 %.</p>
            <p class="note">Les pourcentages sont arrondis : une colonne peut donner 99 ou 101 au lieu de 100.</p>` },
        { titre: 'Quantifier et généraliser',
          texte: r`<p class="idee">Troisième objectif : <b>quantifier et généraliser les enseignements obtenus lors de la phase exploratoire</b> du projet de recherche.</p>
            <p>Exemple du cours : 7-Eleven a mis en place des mesures pour rendre son offre « food on the go » (FotG) plus attractive et accessible aux clients. L'étude, menée par Bergent pour 7-Eleven, compte quatre étapes. L'enquête est la troisième : elle chiffre ce que le qualitatif a fait apparaître.</p>`,
          visuel: { type: 'schema', forme: 'etapes', titre: "L'étude 7-Eleven : qualitatif puis quantitatif", choisi: 2, items: [
            { nom: 'Audit des connaissances', detail: r`S'assurer que les enseignements des études existantes sur le secteur FotG et sur le client sont partagés entre Bergent et 7-Eleven.` },
            { nom: 'Phase qualitative', detail: r`Expéditions de shopping et tâches d'association émotionnelle avec les participants.` },
            { nom: 'Enquête nationale en ligne', detail: r`Objectif : quantifier les résultats de la phase qualitative. 1 079 acheteurs FotG répondent à des questions sur les facteurs rationnels et émotionnels qui guident la considération et les perceptions des enseignes, des produits, des thèmes et de l'expérience en magasin.` },
            { nom: 'Atelier de mise en œuvre', detail: r`Bergent et 7-Eleven organisent un atelier pour assurer une mise en œuvre fluide et optimale des résultats.` },
          ] } },
        { titre: "De l'exploration au test",
          texte: r`<p class="idee">L'exemple 7-Eleven illustre un enchaînement général : on explore d'abord, on teste ensuite.</p>
            <p>La <b>phase quantitative</b>, celle de l'enquête, sert à trois choses :</p>
            <div class="regle"><ul><li><b>Mesurer</b> le phénomène</li><li><b>Tester sa présence</b> sur le marché</li><li><b>Comprendre ses relations</b> avec d'autres variables</li></ul></div>`,
          visuel: { type: 'schema', forme: 'etapes', titre: "De l'exploration au test", items: [
            { nom: 'Exploration qualitative', detail: r`On découvre le sujet, par exemple avec des entretiens approfondis ou des groupes de discussion.` },
            { nom: 'Compréhension du phénomène', detail: r`L'exploration qualitative permet de comprendre ce qui se passe.` },
            { nom: 'Phase quantitative', detail: r`Mesurer le phénomène, tester sa présence sur le marché, comprendre ses relations avec d'autres variables.` },
          ] } },
        { titre: 'Identifier des profils de consommateurs',
          texte: r`<p class="idee">Quatrième objectif : <b>identifier des profils de consommateurs</b>, par exemple pour la <b>segmentation du marché</b>.</p>
            <p>Exemple du cours : le cadre <b>US VALS</b>. À partir d'une enquête, il range les consommateurs en huit profils, des ressources élevées (en haut) aux ressources faibles (en bas).</p>
            <p>Les six profils du milieu se répartissent en trois colonnes : <i>Ideals</i> (Thinkers, Believers), <i>Achievement</i> (Achievers, Strivers) et <i>Self-Expression</i> (Experiencers, Makers).</p>
            <p class="note">Retiens surtout l'idée : une enquête permet de regrouper les répondants en profils, et ces profils servent à segmenter le marché.</p>`,
          visuel: { type: 'schema', forme: 'pyramide', titre: 'Le cadre US VALS (figure de la diapositive)', items: [
            { nom: 'Innovators', detail: r`Tout en haut : « High Resources », les ressources élevées.` },
            { nom: 'Thinkers, Achievers, Experiencers', detail: r`Un profil par colonne : Ideals, Achievement, Self-Expression.` },
            { nom: 'Believers, Strivers, Makers', detail: r`Les mêmes trois colonnes, avec moins de ressources.` },
            { nom: 'Survivors', detail: r`Tout en bas : « Low Resources », les ressources faibles.` },
          ] } },
        { titre: 'À toi',
          question: { enonce: r`Après des entretiens approfondis, une enseigne lance une enquête en ligne auprès de 1 000 clients pour chiffrer ce qu'elle a appris. Quel objectif poursuit-elle ?`, choix: [r`Identifier des profils de consommateurs`, r`Comprendre la satisfaction des consommateurs`, r`Quantifier et généraliser les enseignements de la phase exploratoire`], bonne: 2,
            pourquoi: [r`Identifier des profils sert par exemple à la segmentation (exemple VALS). Ici, l'enseigne veut chiffrer des résultats qualitatifs.`,
              r`La satisfaction est l'objectif de l'évaluation de cours. Rien dans l'énoncé ne parle de satisfaction.`,
              r`C'est le cas 7-Eleven : une phase qualitative, puis une enquête pour quantifier et généraliser ce qu'elle a révélé.`] } },
      ],
      formules: [
        { titre: "Les quatre objectifs de l'enquête", quand: "Comprendre la satisfaction des consommateurs. Mesurer les comportements et les attitudes. Quantifier et généraliser les enseignements obtenus lors de la phase exploratoire. Identifier des profils de consommateurs (segmentation).", mots: 'objectifs enquête satisfaction comportements attitudes quantifier généraliser profils' },
        { titre: "De l'exploration au test", quand: 'Exploration qualitative, puis compréhension du phénomène, puis phase quantitative.', mots: 'exploration test qualitative quantitative phénomène' },
        { titre: 'Rôle de la phase quantitative', quand: "Mesurer le phénomène. Tester sa présence sur le marché. Comprendre ses relations avec d'autres variables.", mots: 'phase quantitative mesurer tester relations variables' },
        { titre: 'Les exemples du cours', quand: 'Satisfaction : évaluation de cours. Comportements et attitudes : enquête McKinsey (durabilité dans la mode). Quantifier et généraliser : 7-Eleven (food on the go). Profils : cadre VALS.', mots: 'exemples McKinsey 7-Eleven VALS évaluation de cours' },
        { titre: "Les six dimensions de l'évaluation de cours", quand: 'Objectifs du cours. Acquisition de connaissances et de compétences. Clarté pédagogique. Capacité à stimuler les étudiants. Interactivité. Ressources.', mots: 'évaluation cours dimensions satisfaction' },
      ],
      cartes: [
        { recto: r`Les quatre objectifs d'une enquête ?`, verso: r`Comprendre la satisfaction, mesurer les comportements et les attitudes, quantifier et généraliser les enseignements de la phase exploratoire, identifier des profils de consommateurs.` },
        { recto: r`Les trois temps « de l'exploration au test » ?`, verso: r`Exploration qualitative, compréhension du phénomène, phase quantitative.` },
        { recto: r`À quoi sert la phase quantitative ?`, verso: r`Mesurer le phénomène, tester sa présence sur le marché, comprendre ses relations avec d'autres variables.` },
        { recto: r`Quel exemple illustre « quantifier et généraliser » ?`, verso: r`7-Eleven : après une phase qualitative, une enquête nationale en ligne auprès de 1 079 acheteurs « food on the go ».` },
        { recto: r`À quoi sert d'identifier des profils de consommateurs ?`, verso: r`Par exemple à la segmentation du marché. Exemple du cours : le cadre VALS.` },
        { recto: r`Quel objectif illustre l'enquête McKinsey ?`, verso: r`Mesurer les comportements et les attitudes (changements de comportement pendant la crise de la Covid-19).` },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'comparaison', nom: 'Enquête ou entretien approfondi',
      etapes: [
        { titre: 'Deux techniques, deux logiques',
          texte: r`<p class="idee">Tu connais l'entretien approfondi depuis la séance précédente. L'enquête fait presque tout à l'inverse.</p>
            <p>L'entretien approfondi <b>explore</b> : peu de personnes, beaucoup de détails. L'enquête <b>mesure</b> : beaucoup de personnes, les mêmes questions.</p>
            <p>Le cours les compare sur cinq lignes. Ce tableau se sait par cœur.</p>
            <p class="note">La séance 2 dit « entretien en profondeur », cette séance dit « entretien approfondi » : c'est la même technique.</p>` },
        { titre: 'Le tableau du cours',
          texte: r`<p>Lis-le ligne par ligne : chaque ligne de gauche a son contraire à droite.</p>`,
          visuel: { type: 'schema', forme: 'colonnes', titre: 'Enquête vs entretien approfondi', items: [
            { nom: 'Enquête', points: [r`Questionnaire standardisé`, r`Données hautement comparables`, r`Peut être auto-administré (ex. en ligne)`, r`Court`, r`Analyse statistique des données`] },
            { nom: 'Entretien approfondi', points: [r`Guide semi-structuré ou non structuré`, r`Données très variables`, r`Nécessite toujours la présence de l'enquêteur`, r`Long`, r`Analyse thématique des données`] },
          ] } },
        { titre: "L'outil explique tout le reste",
          texte: r`<p class="idee">La première ligne entraîne les quatre autres.</p>
            <p class="note">Ce raisonnement est un moyen de retenir le tableau. Les diapositives donnent seulement les cinq lignes, sans les relier.</p>
            <ul><li><b>Questionnaire standardisé</b> : mêmes questions pour tous. Donc des données <b>hautement comparables</b>, que l'on peut compter : <b>analyse statistique</b>.</li>
            <li><b>Guide semi-structuré ou non structuré</b> : la conversation s'adapte à chaque personne. Donc des données <b>très variables</b>, que l'on regroupe par thèmes : <b>analyse thématique</b>.</li></ul>
            <p>Même logique pour la passation. Un questionnaire standardisé peut se remplir seul, en ligne : il <b>peut être auto-administré</b> et il est <b>court</b>. Un guide souple demande quelqu'un pour relancer : il <b>nécessite toujours la présence de l'enquêteur</b> et il est <b>long</b>.</p>` },
        { titre: 'Le piège des questions ouvertes',
          texte: r`<div class="regle">Les questions ouvertes dans une enquête <b>ne remplacent pas</b> un entretien approfondi : objectifs différents, enseignements différents.</div>
            <p>Une case de texte libre dans un questionnaire en ligne ne permet ni de relancer, ni de creuser. Tu obtiens quelques mots, pas une conversation.</p>
            <div class="piege"><b>Piège.</b> Penser « je mets trois questions ouvertes dans mon questionnaire, donc je n'ai plus besoin d'entretiens ». Les deux techniques ne visent pas la même chose et n'apprennent pas la même chose.</div>` },
        { titre: 'Laquelle choisir',
          texte: r`<p class="idee">Tu ne choisis pas l'une contre l'autre : elles se suivent. C'est l'enchaînement « de l'exploration au test ».</p>
            <p>D'abord l'exploration qualitative, pour comprendre le phénomène. Ensuite la phase quantitative, pour le mesurer.</p>`,
          visuel: { type: 'schema', forme: 'colonnes', items: [
            { nom: "Plutôt l'entretien approfondi", points: [r`Tu explores un sujet`, r`Tu acceptes des données très variables`, r`Un enquêteur est présent, l'échange est long`, r`Tu feras une analyse thématique`] },
            { nom: "Plutôt l'enquête", points: [r`Tu veux mesurer et quantifier`, r`Tu veux des données hautement comparables`, r`Le questionnaire est court, parfois auto-administré`, r`Tu feras une analyse statistique`] },
          ] } },
        { titre: 'À toi',
          question: { enonce: r`Quelle analyse applique-t-on aux données d'un entretien approfondi ?`, choix: [r`Une analyse statistique`, r`Une analyse thématique`, r`Aucune : les données sont déjà comparables`], bonne: 1,
            pourquoi: [r`L'analyse statistique est celle de l'enquête, dont les données sont hautement comparables.`,
              r`Les données de l'entretien approfondi sont très variables : on les traite par une analyse thématique.`,
              r`C'est l'inverse : les données de l'entretien approfondi sont très variables. Les données hautement comparables sont celles de l'enquête.`] } },
      ],
      formules: [
        { titre: 'Enquête : les cinq caractéristiques', quand: 'Questionnaire standardisé. Données hautement comparables. Peut être auto-administré (ex. en ligne). Court. Analyse statistique des données.', mots: 'enquête standardisé comparables auto-administré court statistique' },
        { titre: 'Entretien approfondi : les cinq caractéristiques', quand: "Guide semi-structuré ou non structuré. Données très variables. Nécessite toujours la présence de l'enquêteur. Long. Analyse thématique des données.", mots: 'entretien approfondi guide semi-structuré variables long thématique' },
        { titre: 'Questions ouvertes et entretien approfondi', quand: 'Les questions ouvertes dans une enquête ne remplacent pas un entretien approfondi : objectifs différents, enseignements différents.', mots: 'questions ouvertes remplacent pas entretien approfondi' },
      ],
      cartes: [
        { recto: r`Outil de l'enquête, outil de l'entretien approfondi ?`, verso: r`Enquête : questionnaire standardisé. Entretien approfondi : guide semi-structuré ou non structuré.` },
        { recto: r`Quelle analyse pour chacune des deux techniques ?`, verso: r`Enquête : analyse statistique. Entretien approfondi : analyse thématique.` },
        { recto: r`Laquelle peut être auto-administrée ?`, verso: r`L'enquête (par exemple en ligne). L'entretien approfondi nécessite toujours la présence de l'enquêteur.` },
        { recto: r`Comment sont les données de chaque technique ?`, verso: r`Enquête : hautement comparables. Entretien approfondi : très variables.` },
        { recto: r`Des questions ouvertes dans une enquête remplacent-elles un entretien approfondi ?`, verso: r`Non : objectifs différents, enseignements différents.` },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'ouvfermees', nom: 'Questions ouvertes et fermées',
      etapes: [
        { titre: 'Choisir le bon format de question',
          texte: r`<p class="idee">Une même information peut se demander de plusieurs façons. Le format que tu choisis décide de ce que tu pourras faire des réponses.</p>
            <p>C'est exactement ce que demande le travail de groupe (Remise 3) : un questionnaire d'au moins 10 questions, avec <b>au moins 3 formats différents</b>, en choisissant le format le plus approprié selon la variable à mesurer.</p>
            <p>Premier grand partage : la question est-elle <b>ouverte</b> ou <b>fermée</b> ?</p>` },
        { titre: 'Ouvertes contre fermées',
          texte: r`<p class="idee">Question ouverte : le répondant écrit ce qu'il veut. Question fermée : il choisit parmi des réponses prévues.</p>
            <p>En clair (explication hors diapositives). <b>Spontanées</b> : la réponse vient du répondant, sans aide. <b>Suscitées</b> : on lui présente les réponses possibles. <b>Précodées</b> : les réponses sont fixées à l'avance.</p>`,
          visuel: { type: 'schema', forme: 'colonnes', titre: 'Types de questions', items: [
            { nom: 'Ouvertes', points: [r`Spontanées`, r`Question ouverte = case à remplir par le répondant`, r`Adaptées pour mesurer le rappel ou la notoriété spontanée`, r`MAIS leur usage dans les questionnaires doit rester limité`] },
            { nom: 'Fermées', points: [r`Suscitées`, r`Précodées`] },
          ] } },
        { titre: 'Quand utiliser une question ouverte',
          texte: r`<div class="regle">Les questions ouvertes sont adaptées pour mesurer le <b>rappel</b> ou la <b>notoriété spontanée</b>, MAIS leur usage dans les questionnaires doit <b>rester limité</b>.</div>
            <p>Exemple inventé pour illustrer : « Quelles marques de smartphone connaissez-vous ? » suivi d'une case vide. Si tu proposais une liste, tu soufflerais les réponses : la notoriété ne serait plus spontanée.</p>
            <div class="piege"><b>Piège.</b> Remplir ton questionnaire de questions ouvertes pour « laisser les gens s'exprimer ». L'enquête sert à mesurer et à quantifier. Les questions ouvertes y restent l'exception.</div>` },
        { titre: 'La question dichotomique',
          texte: r`<p class="idee">La question fermée la plus simple n'offre que deux réponses.</p>
            <p>Exemple du cours :</p>
            <div class="regle">« Avez-vous acheté un smartphone au cours des 6 derniers mois ? »<br>○ Oui<br>○ Non</div>
            <p class="note">Moyen de s'en souvenir : dichotomique commence comme « di », deux. Deux réponses possibles.</p>` },
        { titre: 'La question à choix multiples',
          texte: r`<p class="idee">Plus de deux options : c'est une question à choix multiples.</p>
            <div class="regle">« Quel smartphone avez-vous acheté ? »<br>○ iPhone X<br>○ Galaxy<br>○ Huawei<br>○ …</div>
            <p>Elle existe en deux versions. Il est important de <b>préciser clairement le nombre de réponses attendues</b> dans les instructions de la question.</p>`,
          visuel: { type: 'schema', forme: 'colonnes', titre: 'Questions à choix multiples', items: [
            { nom: 'À réponse unique', points: [r`Une seule option peut être sélectionnée`] },
            { nom: 'À réponses multiples', points: [r`Plusieurs options peuvent être sélectionnées`] },
          ] } },
        { titre: 'Les confusions classiques',
          texte: r`<div class="piege"><b>Piège.</b> « Choix multiples » ne veut pas dire « plusieurs réponses ». Le mot décrit les <b>options proposées</b>. Une question à choix multiples peut très bien être à <b>réponse unique</b>.</div>
            <div class="piege"><b>Piège.</b> Oublier l'instruction. Sans « une seule réponse » ou « plusieurs réponses possibles », chaque répondant fait à sa façon et les réponses ne sont plus comparables.</div>
            <div class="piege"><b>Piège.</b> Inverser spontanées et suscitées. Ouverte : réponses spontanées. Fermée : réponses suscitées et précodées.</div>` },
        { titre: 'À toi',
          question: { enonce: r`« Avez-vous acheté un smartphone au cours des 6 derniers mois ? ○ Oui ○ Non ». Cette question est :`, choix: [r`une question dichotomique`, r`une question ouverte`, r`une question à choix multiples à réponses multiples`], bonne: 0,
            pourquoi: [r`Deux réponses possibles, Oui ou Non : c'est l'exemple de question dichotomique du cours.`,
              r`Une question ouverte est une case à remplir par le répondant. Ici les réponses sont précodées.`,
              r`Une question à réponses multiples permet de sélectionner plusieurs options. On ne peut pas répondre à la fois Oui et Non.`] } },
      ],
      formules: [
        { titre: 'Question ouverte', quand: 'Case à remplir par le répondant. Réponses spontanées. Adaptée pour mesurer le rappel ou la notoriété spontanée, mais son usage dans les questionnaires doit rester limité.', mots: 'question ouverte spontanée case rappel notoriété' },
        { titre: 'Question fermée', quand: 'Réponses suscitées et précodées.', mots: 'question fermée suscitées précodées' },
        { titre: 'Question dichotomique', quand: 'Question fermée à deux réponses. Exemple : « Avez-vous acheté un smartphone au cours des 6 derniers mois ? » Oui / Non.', mots: 'dichotomique oui non deux réponses' },
        { titre: 'Question à choix multiples', quand: 'Plusieurs options proposées. À réponse unique (une seule option peut être sélectionnée) ou à réponses multiples. Préciser clairement le nombre de réponses attendues dans les instructions.', mots: 'choix multiples réponse unique réponses multiples instructions' },
      ],
      cartes: [
        { recto: r`Qu'est-ce qu'une question ouverte ?`, verso: r`Une case à remplir par le répondant. Les réponses sont spontanées.` },
        { recto: r`Comment sont les réponses d'une question fermée ?`, verso: r`Suscitées et précodées.` },
        { recto: r`Pour quoi les questions ouvertes sont-elles adaptées ?`, verso: r`Pour mesurer le rappel ou la notoriété spontanée. Leur usage doit rester limité.` },
        { recto: r`Qu'est-ce qu'une question dichotomique ?`, verso: r`Une question fermée à deux réponses, par exemple Oui / Non.` },
        { recto: r`Les deux versions d'une question à choix multiples ?`, verso: r`À réponse unique (une seule option) ou à réponses multiples.` },
        { recto: r`Que faut-il préciser dans les instructions d'une question à choix multiples ?`, verso: r`Le nombre de réponses attendues, clairement.` },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'echelles', nom: 'Questions sur un continuum',
      etapes: [
        { titre: 'Mesurer un degré, pas un oui ou un non',
          texte: r`<p class="idee">« Êtes-vous satisfait ? Oui / Non » écrase toutes les nuances. Pour mesurer une intensité, on fait placer le répondant sur un <b>continuum</b>.</p>
            <p>Un continuum, c'est une ligne qui va d'un extrême à l'autre. Le cours présente trois formats qui reposent sur cette idée :</p>
            <ul><li>la question à <b>évaluation continue</b> ;</li><li>la question à <b>échelle de Likert</b> ;</li><li>le <b>différentiel sémantique</b>.</li></ul>` },
        { titre: 'La question à évaluation continue',
          texte: r`<div class="regle">Les répondants doivent évaluer un objet en <b>plaçant une marque sur un continuum</b>.</div>
            <ul><li>Facile à construire.</li>
            <li>Souvent utilisée dans les questionnaires en ligne : elle <b>ne convient pas aux questionnaires papier</b>.</li>
            <li>Peut prendre la forme d'un <b>thermomètre</b>.</li></ul>
            <p>Exemple du cours : deux noms sont proposés pour des crackers japonais, « Lucoko » et « Joaoko ». Pour chaque nom, le répondant déplace un curseur sur une ligne graduée de 0 à 100. Sur la capture, le curseur de Lucoko est sur 35.</p>
            <p class="note">Explication hors diapositives : en ligne, le logiciel lit la position du curseur. Sur papier, il faudrait mesurer chaque marque à la règle.</p>` },
        { titre: "La question à échelle de Likert",
          texte: r`<p class="idee">C'est le <b>type de question le plus utilisé</b>, en raison de sa <b>flexibilité</b> et de sa <b>facilité d'utilisation</b>.</p>
            <div class="regle">Elle demande d'évaluer une <b>affirmation</b> sur un continuum allant d'un extrême à l'autre.</div>
            <p>Exemples de continuums donnés par le cours :</p>
            <ul><li>de « désaccord » à « accord » ;</li><li>de « extrêmement improbable » à « tout à fait probable » ;</li><li>de « pas du tout » à « énormément ».</li></ul>
            <p>Généralement, <b>plusieurs affirmations</b> sont présentées pour être évaluées sur le <b>même continuum</b>.</p>` },
        { titre: 'Likert en pratique',
          texte: r`<p>Premier exemple du cours : une compagnie aérienne demande la satisfaction vis-à-vis de l'équipage. Cinq éléments sont évalués sur le même continuum en 7 positions : l'accueil à l'embarquement, les annonces du pilote, l'information donnée par le pilote et l'équipage, l'amabilité de l'équipage, l'au revoir à la sortie.</p>
            <p>Second exemple : deux affirmations sur une école, à noter avec des <b>étoiles</b> (de 1 à 5). Le principe est le même.</p>
            <p class="note">Rapprochement hors diapositives : l'évaluation de cours (« Le professeur enseigne de manière claire et structurée ») et l'enquête McKinsey (de « Strongly agree » à « Strongly disagree ») font aussi évaluer des affirmations. Le cours ne les présente pas comme des exemples d'échelle de Likert.</p>`,
          visuel: { type: 'schema', forme: 'etapes', titre: 'Le continuum de la compagnie aérienne', choisi: 3, items: [
            { nom: 'Completely dissatisfied', detail: r`Complètement insatisfait : un extrême du continuum.` },
            { nom: 'Very dissatisfied', detail: r`Très insatisfait.` },
            { nom: 'Quite dissatisfied', detail: r`Assez insatisfait.` },
            { nom: 'Neither satisfied nor dissatisfied', detail: r`Ni satisfait ni insatisfait : le point du milieu.` },
            { nom: 'Quite satisfied', detail: r`Assez satisfait.` },
            { nom: 'Very satisfied', detail: r`Très satisfait.` },
            { nom: 'Completely satisfied', detail: r`Complètement satisfait : l'autre extrême du continuum.` },
          ] } },
        { titre: 'Le différentiel sémantique',
          texte: r`<p class="idee">Similaire à l'échelle de Likert, mais sans affirmation : on met un adjectif à chaque bout.</p>
            <div class="regle">Il demande d'évaluer un <b>sujet</b> sur un continuum entre deux <b>étiquettes bipolaires</b> = <b>adjectifs opposés</b>.</div>
            <p>Exemple du cours : « Please rate the airline XYZ on the following dimensions. » Le répondant coche une des 7 positions entre :</p>
            <ul><li>Unfavorable et Favorable ;</li><li>Bad et Good ;</li><li>Negative et Positive ;</li><li>Dislike et Like ;</li><li>Ineffective et Effective.</li></ul>
            <p class="note">Bipolaire = deux pôles. « Sémantique » = qui porte sur le sens des mots : ce sont les adjectifs qui font l'échelle.</p>` },
        { titre: 'Reconnaître les trois formats',
          texte: r`<p class="idee">Regarde ce qu'on évalue et ce qu'il y a aux deux bouts.</p>
            <div class="piege"><b>Piège.</b> Confondre Likert et différentiel sémantique. Likert : une <b>affirmation</b> complète (« Le professeur a stimulé mon intérêt »), évaluée par exemple de désaccord à accord. Différentiel sémantique : un <b>sujet</b> (la compagnie XYZ), placé entre deux <b>adjectifs opposés</b> (Bad et Good).</div>`,
          visuel: { type: 'schema', forme: 'colonnes', items: [
            { nom: 'Évaluation continue', points: [r`On évalue un objet`, r`On place une marque sur un continuum`, r`Curseur, thermomètre`, r`En ligne, pas sur papier`] },
            { nom: 'Likert', points: [r`On évalue une affirmation`, r`Continuum d'un extrême à l'autre (désaccord à accord)`, r`Plusieurs affirmations, même continuum`, r`Type le plus utilisé`] },
            { nom: 'Différentiel sémantique', points: [r`On évalue un sujet`, r`Continuum entre deux étiquettes bipolaires`, r`Adjectifs opposés (Bad et Good)`, r`Similaire à Likert`] },
          ] } },
        { titre: 'À toi',
          question: { enonce: r`« Évaluez la marque X : Démodée ○ ○ ○ ○ ○ ○ ○ Moderne ». Quel est ce format ?`, choix: [r`Une question à échelle de Likert`, r`Une question dichotomique`, r`Un différentiel sémantique`], bonne: 2,
            pourquoi: [r`Une échelle de Likert fait évaluer une affirmation, par exemple de désaccord à accord. Ici il n'y a pas d'affirmation, seulement deux adjectifs opposés.`,
              r`Une question dichotomique n'a que deux réponses. Ici le répondant a 7 positions entre les deux adjectifs.`,
              r`Un sujet (la marque X) évalué sur un continuum entre deux étiquettes bipolaires, des adjectifs opposés : c'est le différentiel sémantique.`] } },
      ],
      formules: [
        { titre: 'Question à évaluation continue', quand: 'Les répondants évaluent un objet en plaçant une marque sur un continuum. Facile à construire. Souvent utilisée en ligne, ne convient pas aux questionnaires papier. Peut prendre la forme d\'un thermomètre.', mots: 'évaluation continue continuum curseur thermomètre en ligne' },
        { titre: 'Question à échelle de Likert', quand: "Type de question le plus utilisé (flexibilité, facilité d'utilisation). Évaluer une affirmation sur un continuum allant d'un extrême à l'autre. Généralement, plusieurs affirmations sur le même continuum.", mots: 'Likert affirmation continuum accord désaccord' },
        { titre: 'Continuums de Likert cités', quand: 'De « désaccord » à « accord ». De « extrêmement improbable » à « tout à fait probable ». De « pas du tout » à « énormément ».', mots: 'Likert exemples continuum probable accord' },
        { titre: 'Différentiel sémantique', quand: "Similaire à l'échelle de Likert. Évaluer un sujet sur un continuum entre deux étiquettes bipolaires = adjectifs opposés (Bad et Good, Dislike et Like).", mots: 'différentiel sémantique bipolaires adjectifs opposés' },
      ],
      cartes: [
        { recto: r`Que fait le répondant dans une question à évaluation continue ?`, verso: r`Il évalue un objet en plaçant une marque sur un continuum (curseur, thermomètre).` },
        { recto: r`Pourquoi la question à échelle de Likert est-elle la plus utilisée ?`, verso: r`En raison de sa flexibilité et de sa facilité d'utilisation.` },
        { recto: r`Que demande une question à échelle de Likert ?`, verso: r`D'évaluer une affirmation sur un continuum allant d'un extrême à l'autre, par exemple de « désaccord » à « accord ».` },
        { recto: r`Que demande un différentiel sémantique ?`, verso: r`D'évaluer un sujet sur un continuum entre deux étiquettes bipolaires, c'est-à-dire des adjectifs opposés.` },
        { recto: r`Quel format ne convient pas aux questionnaires papier ?`, verso: r`La question à évaluation continue : elle est souvent utilisée dans les questionnaires en ligne.` },
        { recto: r`Likert ou différentiel sémantique : comment les distinguer ?`, verso: r`Likert : on évalue une affirmation. Différentiel sémantique : on place un sujet entre deux adjectifs opposés.` },
      ],
    },
  ],
  questions: [
    /* ---------- Qu'est-ce qu'une enquête ---------- */
    { id: 'df1', notion: 'definition', enonce: r`Selon le cours, l'enquête est :`, choix: [r`la méthode utilisée pour collecter des données primaires et quantitatives`, r`l'outil permettant de réaliser une étude quantitative`, r`le moment où le participant remplit le questionnaire`], bonne: 0,
      pourquoi: [r`Enquête = la méthode, la technique utilisée pour collecter des données primaires et quantitatives.`, r`L'outil, c'est le questionnaire. L'enquête est la méthode qui l'utilise.`, r`Le moment de la collecte des données s'appelle l'entretien.`] },
    { id: 'df2', notion: 'definition', enonce: r`Dans la terminologie de l'enquête, l'« entretien » désigne :`, choix: [r`un échange long mené avec un guide semi-structuré`, r`le moment de la collecte des données, lorsque le participant remplit le questionnaire`, r`la technique utilisée pour collecter des données primaires et quantitatives`], bonne: 1,
      pourquoi: [r`Ça, c'est l'entretien approfondi, une technique qualitative. Dans l'enquête, le mot a un autre sens.`, r`C'est la définition du cours : l'entretien est le moment de la collecte.`, r`La technique, c'est l'enquête elle-même.`] },
    { id: 'df3', notion: 'definition', enonce: r`Quel type de données une enquête collecte-t-elle ?`, choix: [r`Des données secondaires et quantitatives`, r`Des données primaires et qualitatives`, r`Des données primaires et quantitatives`], bonne: 2,
      pourquoi: [r`Les données secondaires existent déjà. L'enquête collecte de nouvelles données : elles sont primaires.`, r`Les données sont bien primaires, mais l'enquête mesure et quantifie : elles sont quantitatives.`, r`L'enquête est la méthode utilisée pour collecter des données primaires et quantitatives.`] },
    { id: 'df4', notion: 'definition', enonce: r`D'après le cours, un questionnaire structuré est :`, choix: [r`normalisé, avec un ordre fixe`, r`un guide de thèmes que l'enquêteur adapte à chaque répondant`, r`une liste de questions ouvertes posées dans un ordre libre`], bonne: 0,
      pourquoi: [r`L'enquête utilise des questionnaires structurés : normalisés, ordre fixe.`, r`Un guide adapté à chaque répondant décrit l'entretien approfondi (guide semi-structuré ou non structuré).`, r`Un questionnaire structuré a un ordre fixe, et les questions ouvertes y restent limitées.`] },
    { id: 'df5', notion: 'definition', enonce: r`Lequel de ces points est un avantage de l'enquête ?`, choix: [r`Elle est facile à élaborer`, r`Elle fournit des données hautement comparables, à la variabilité réduite`, r`Elle fournit des données très variables d'un répondant à l'autre`], bonne: 1,
      pourquoi: [r`C'est l'inverse : l'enquête est difficile à élaborer (formulation, ordre, options). Elle est simple à administrer, pas à élaborer.`, r`C'est l'un des trois avantages, avec « simple à administrer » et « données fiables ».`, r`Les données très variables sont celles de l'entretien approfondi.`] },
    { id: 'df6', notion: 'definition', enonce: r`« Les répondants sont incapables de répondre. » Quelles sont les deux causes données par le cours ?`, choix: [r`Ils ne connaissent pas leurs préférences ; aucune option disponible`, r`Ils sont sceptiques ; l'enquêteur influence leurs réponses`, r`Le questionnaire est trop court ; les données sont trop variables`], bonne: 0,
      pourquoi: [r`Ce sont les deux sous-points de la diapositive : ne connaissent pas leurs préférences, aucune option disponible.`, r`Le scepticisme et le biais de l'enquêteur sont des inconvénients du téléphone et du face à face, pas des causes d'incapacité à répondre.`, r`Aucune de ces deux idées n'est une limite de l'enquête : ses données ont au contraire une variabilité réduite.`] },
    { id: 'df7', notion: 'definition', enonce: r`Pourquoi le cours dit-il que l'enquête est « difficile à élaborer » ?`, choix: [r`Parce qu'il faut former les enquêteurs`, r`Parce que les questionnaires doivent être courts`, r`Parce qu'il faut soigner la formulation, l'ordre, les options, etc.`], bonne: 2,
      pourquoi: [r`La nécessité de former les enquêteurs est un inconvénient des entretiens en face à face.`, r`« Les questionnaires doivent être courts » est un inconvénient des entretiens téléphoniques.`, r`C'est la parenthèse de la diapositive : difficile à élaborer (formulation, ordre, options, etc.).`] },
    { id: 'df8', notion: 'definition', enonce: r`Laquelle de ces affirmations sur l'enquête est exacte ?`, choix: [r`Elle repose sur un guide d'entretien semi-structuré`, r`C'est la technique la plus connue et la plus utilisée dans les études marketing`, r`Elle sert à collecter des données qualitatives`], bonne: 1,
      pourquoi: [r`L'enquête repose sur des questionnaires structurés et normalisés. Le guide semi-structuré est l'outil de l'entretien approfondi.`, r`C'est la première phrase de la définition du cours.`, r`L'enquête collecte des données primaires et quantitatives.`] },
    { id: 'df9', notion: 'definition', enonce: r`Une étudiante dit : « Mon enquête, c'est le fichier Qualtrics avec mes 12 questions. » Que confond-elle ?`, choix: [r`L'enquête (la méthode) et le questionnaire (l'outil)`, r`L'enquête et l'entretien approfondi`, r`Le questionnaire et l'entretien (le moment de la collecte)`], bonne: 0,
      pourquoi: [r`Le fichier avec les questions est le questionnaire, l'outil. L'enquête est la méthode de collecte dans son ensemble.`, r`Rien ici ne renvoie à un entretien approfondi, qui utilise un guide et non un questionnaire.`, r`Elle ne parle pas du moment où les participants répondent, mais du document lui-même, qu'elle appelle « enquête ».`] },
    { id: 'df10', notion: 'definition', enonce: r`D'après le cours, que peut faire le chercheur grâce à l'enquête ?`, choix: [r`Analyser par thèmes des données très variables`, r`Mesurer et quantifier les opinions, les croyances, les attitudes, les émotions, les perceptions, les données démographiques, les caractéristiques de style de vie, etc.`, r`Explorer un sujet avec un guide semi-structuré ou non structuré`], bonne: 1,
      pourquoi: [r`Données très variables et analyse thématique décrivent l'entretien approfondi. L'enquête donne des données hautement comparables.`, r`C'est le troisième point de la diapositive « Qu'est-ce qu'une enquête ».`, r`Le guide semi-structuré ou non structuré est l'outil de l'entretien approfondi. L'enquête repose sur des questionnaires structurés et normalisés.`] },
    { id: 'df-t1', notion: 'definition', trou: true, enonce: r`L'enquête repose sur l'élaboration et l'utilisation de questionnaires ___ et normalisés.`, reponses: [['structurés', 'structuré']],
      pourquoi: r`L'enquête utilise des questionnaires structurés : normalisés, ordre fixe.` },
    { id: 'df-t2', notion: 'definition', trou: true, enonce: r`Enquête = la méthode utilisée pour collecter des données ___ et quantitatives.`, reponses: [['primaires', 'primaire']],
      pourquoi: r`L'enquête collecte des données primaires (nouvelles, collectées pour l'étude) et quantitatives.` },
    { id: 'df-t3', notion: 'definition', trou: true, enonce: r`L'outil permettant de réaliser une enquête s'appelle le ___. Le moment de la collecte, lorsque le participant le remplit, s'appelle l'___.`, reponses: [['questionnaire'], ['entretien']],
      pourquoi: r`Enquête = la méthode. Questionnaire = l'outil. Entretien = le moment de la collecte des données.` },
    { id: 'df-t4', notion: 'definition', trou: true, enonce: r`Un questionnaire structuré est normalisé et suit un ordre ___.`, reponses: [['fixe']],
      pourquoi: r`Questionnaires structurés : normalisés, ordre fixe.` },
    { id: 'df-t5', notion: 'definition', trou: true, enonce: r`Avantage de l'enquête : des données hautement comparables, donc une ___ réduite.`, reponses: [['variabilité']],
      pourquoi: r`Diapositive : « Données hautement comparables : variabilité réduite ».` },
    { id: 'df-o1', notion: 'definition', ouverte: true, enonce: r`Définissez les trois termes : enquête, questionnaire, entretien.`,
      modele: r`L'enquête est la méthode, la technique utilisée pour collecter des données primaires et quantitatives. Le questionnaire est l'outil permettant de réaliser une enquête, mais aussi d'autres études quantitatives. L'entretien est le moment de la collecte des données, lorsque le participant remplit le questionnaire.`,
      attendu: [r`Enquête = la <b>méthode</b> (ou technique) de collecte de données <b>primaires et quantitatives</b>.`, r`Questionnaire = l'<b>outil</b> de l'enquête (et d'autres études quantitatives).`, r`Entretien = le <b>moment</b> de la collecte, quand le participant remplit le questionnaire.`] },
    { id: 'df-o2', notion: 'definition', ouverte: true, enonce: r`Quels sont les avantages et les limites de l'enquête ?`,
      modele: r`L'enquête utilise des questionnaires structurés, normalisés et à ordre fixe. Elle est donc simple à administrer et fournit des données fiables et hautement comparables, à la variabilité réduite. En revanche, les répondants peuvent ne pas vouloir répondre ou en être incapables (ils ne connaissent pas leurs préférences, aucune option disponible), et le questionnaire est difficile à élaborer (formulation, ordre, options).`,
      attendu: [r`Le lien avec le questionnaire <b>structuré</b> (normalisé, ordre fixe).`, r`Les trois avantages : simple à administrer, données fiables, données hautement comparables (variabilité réduite).`, r`Les répondants <b>ne veulent pas</b> ou sont <b>incapables</b> de répondre (préférences inconnues, aucune option disponible).`, r`<b>Difficile à élaborer</b> : formulation, ordre, options.`] },

    /* ---------- Administrer une enquête ---------- */
    { id: 'ad1', notion: 'administration', enonce: r`Quels sont les quatre modes d'administration d'une enquête présentés dans le cours ?`, choix: [r`Téléphonique, en face à face, par courrier, électronique`, r`Téléphonique, en face à face, groupe de discussion, électronique`, r`À domicile, en centre commercial, CATI, traditionnel`], bonne: 0,
      pourquoi: [r`Ce sont les quatre « entretiens » de la diapositive.`, r`Le groupe de discussion est une technique qualitative, pas un mode d'administration d'une enquête. Il manque le courrier.`, r`Ce sont des sous-types : domicile et centre commercial pour le face à face, CATI et traditionnel pour le téléphone.`] },
    { id: 'ad2', notion: 'administration', enonce: r`CATI désigne :`, choix: [r`un questionnaire en ligne auto-administré`, r`un entretien téléphonique assisté par ordinateur`, r`un entretien en face à face réalisé sur tablette`], bonne: 1,
      pourquoi: [r`Le questionnaire en ligne correspond aux entretiens électroniques. Le CATI garde un enquêteur au téléphone.`, r`Le cours distingue l'entretien téléphonique traditionnel et l'entretien assisté par ordinateur (CATI).`, r`Le face à face peut se faire sur tablette, mais le CATI est une forme d'entretien téléphonique.`] },
    { id: 'ad3', notion: 'administration', enonce: r`Quel avantage le CATI apporte-t-il par rapport à l'entretien téléphonique traditionnel ?`, choix: [r`Un contrôle élevé de l'environnement`, r`La disparition du biais de l'enquêteur`, r`La personnalisation du questionnaire grâce à la logique de saut`], bonne: 2,
      pourquoi: [r`Le contrôle élevé de l'environnement est l'avantage du face à face. Au téléphone, le contrôle reste modéré.`, r`Il y a toujours un enquêteur au bout du fil : le biais de l'enquêteur reste un inconvénient du téléphone.`, r`CATI : plus rapide, personnalisation du questionnaire (logique de saut), données immédiatement disponibles.`] },
    { id: 'ad4', notion: 'administration', enonce: r`Comment le cours qualifie-t-il le niveau de contrôle d'un entretien téléphonique ?`, choix: [r`Modéré : l'enquêteur ne voit pas l'environnement mais contrôle le questionnaire`, r`Élevé : il n'y a pas de distractions`, r`Nul : le répondant est entièrement autonome`], bonne: 0,
      pourquoi: [r`C'est la formulation exacte de la diapositive.`, r`Le contrôle élevé de l'environnement (pas de distractions) est l'avantage du face à face.`, r`Le répondant autonome, c'est l'entretien électronique. Au téléphone, l'enquêteur déroule le questionnaire.`] },
    { id: 'ad5', notion: 'administration', enonce: r`Le biais de l'enquêteur, c'est :`, choix: [r`le fait que seuls les participants intéressés par le sujet répondent`, r`le fait que la présence de l'enquêteur influence les réponses`, r`le fait que les répondants ne connaissent pas leurs préférences`], bonne: 1,
      pourquoi: [r`C'est le biais d'autosélection, inconvénient des entretiens électroniques.`, r`Définition du cours. En face à face, il passe par la formulation des questions et la sélection des répondants.`, r`C'est une limite générale de l'enquête (répondants incapables de répondre), pas un biais lié à l'enquêteur.`] },
    { id: 'ad6', notion: 'administration', enonce: r`Dans quel mode d'administration le cours indique-t-il un taux de réponse de 80 % ?`, choix: [r`Les entretiens téléphoniques`, r`Les entretiens électroniques`, r`L'entretien par courrier auprès de panels de consommateurs`], bonne: 2,
      pourquoi: [r`Au téléphone, environ 50 % des participants sélectionnés refusent de répondre.`, r`Le cours ne donne pas de taux pour l'électronique. Il signale au contraire le biais d'autosélection.`, r`Les panels de consommateurs ont accepté de participer à des questionnaires postaux périodiques ou à des tests de produits : taux de réponse de 80 %.`] },
    { id: 'ad7', notion: 'administration', enonce: r`Quels sont les deux types d'entretiens en face à face ?`, choix: [r`Entretiens à domicile et interception en centre commercial`, r`Traditionnel et assisté par ordinateur (CATI)`, r`Par e-mail et lors de la visite d'un site web`], bonne: 0,
      pourquoi: [r`Les deux peuvent se faire sur papier ou à l'aide d'un ordinateur portable ou d'une tablette.`, r`Ce sont les deux formes de l'entretien téléphonique.`, r`Ce sont les deux façons de contacter les répondants d'un entretien électronique.`] },
    { id: 'ad8', notion: 'administration', enonce: r`Une marque veut tester un nouveau jingle et un visuel auprès de nombreux consommateurs, vite et avec un petit budget. Quel mode recommandes-tu ?`, choix: [r`Les entretiens téléphoniques`, r`Les entretiens électroniques`, r`L'entretien par courrier`], bonne: 1,
      pourquoi: [r`Au téléphone, impossible de montrer un visuel, et les questionnaires doivent être courts.`, r`En ligne, des images et des sons peuvent être ajoutés, et c'est rapide et peu coûteux.`, r`Le courrier postal ne permet pas de faire écouter un son, et le cours ne le présente pas comme rapide.`] },
    { id: 'ad9', notion: 'administration', enonce: r`Pourquoi le cours dit-il « aucune donnée manquante » pour les entretiens électroniques ?`, choix: [r`Parce que l'enquêteur relance le répondant`, r`Parce que les membres du panel ont accepté de répondre`, r`Parce que les réponses peuvent être rendues obligatoires`], bonne: 2,
      pourquoi: [r`Il n'y a pas d'enquêteur dans un entretien électronique : le répondant est autonome.`, r`Les panels concernent l'entretien par courrier.`, r`Diapositive : « Aucune donnée manquante : réponses obligatoires ».`] },
    { id: 'ad10', notion: 'administration', enonce: r`Quel inconvénient est commun aux entretiens téléphoniques et aux entretiens en face à face ?`, choix: [r`Le biais de l'enquêteur`, r`Le biais d'autosélection`, r`L'impossibilité de clarifier une question`], bonne: 0,
      pourquoi: [r`Dans les deux cas un enquêteur est présent, et sa présence influence les réponses. Le scepticisme des consommateurs est aussi commun aux deux.`, r`Le biais d'autosélection est l'inconvénient des entretiens électroniques.`, r`C'est l'inverse : au téléphone comme en face à face, l'enquêteur peut clarifier ou aider à comprendre. C'est en ligne qu'aucune clarification n'est possible.`] },
    { id: 'ad11', notion: 'administration', enonce: r`Quel inconvénient est propre aux entretiens en face à face ?`, choix: [r`Les questionnaires doivent être courts`, r`La nécessité de former les enquêteurs`, r`Aucune clarification possible`], bonne: 1,
      pourquoi: [r`C'est un inconvénient des entretiens téléphoniques.`, r`Le cours le cite uniquement pour le face à face.`, r`C'est un inconvénient des entretiens électroniques, qui sont auto-administrés.`] },
    { id: 'ad12', notion: 'administration', enonce: r`Un questionnaire comporte des questions difficiles. Tu veux un environnement sans distractions et quelqu'un pour aider le répondant à comprendre. Quel mode choisir ?`, choix: [r`L'entretien électronique`, r`L'entretien par courrier`, r`L'entretien en face à face`], bonne: 2,
      pourquoi: [r`L'entretien électronique est auto-administré : aucune clarification possible.`, r`Le cours ne mentionne aucun enquêteur pour le courrier : personne n'aide le répondant.`, r`Ses deux avantages : contrôle élevé de l'environnement (pas de distractions) et l'enquêteur peut aider à comprendre la question.`] },
    { id: 'ad13', notion: 'administration', enonce: r`D'après le cours, quelle part des participants sélectionnés refuse de répondre à un entretien téléphonique ?`, choix: [r`Environ 50 %`, r`Environ 20 %`, r`Environ 80 %`], bonne: 0,
      pourquoi: [r`Diapositive : « Environ 50 % des participants sélectionnés refusent de répondre ».`, r`Le cours ne donne pas ce chiffre. Pour le téléphone, il dit environ 50 %.`, r`80 % est le taux de réponse des panels de consommateurs interrogés par courrier, pas un taux de refus.`] },
    { id: 'ad14', notion: 'administration', enonce: r`D'après le cours, à qui sont envoyés les questionnaires d'un entretien par courrier ?`, choix: [r`Uniquement à des clients existants`, r`Aux visiteurs d'un site web`, r`À des clients existants ou potentiels, souvent membres de panels de consommateurs`], bonne: 2,
      pourquoi: [r`La diapositive dit « clients existants ou potentiels ».`, r`C'est une des façons de contacter les répondants d'un entretien électronique.`, r`Questionnaires envoyés par courrier postal à des clients existants ou potentiels. Cela implique souvent des panels de consommateurs.`] },
    { id: 'ad-t1', notion: 'administration', trou: true, enonce: r`L'entretien téléphonique assisté par ordinateur est désigné par le sigle ___.`, reponses: [['CATI']],
      pourquoi: r`Entretien téléphonique : traditionnel ou assisté par ordinateur (CATI).` },
    { id: 'ad-t2', notion: 'administration', trou: true, enonce: r`Quand la personne qui pose les questions influence les réponses par sa seule présence, on parle de biais de l'___.`, reponses: [['enquêteur', 'intervieweur']],
      pourquoi: r`Biais de l'enquêteur : la présence de l'enquêteur influence les réponses (téléphone, face à face).` },
    { id: 'ad-t3', notion: 'administration', trou: true, enonce: r`En ligne, seuls les participants intéressés par le sujet prennent part à l'étude : c'est le biais d'___.`, reponses: [['autosélection', 'auto-sélection', 'auto sélection']],
      pourquoi: r`Biais d'autosélection : inconvénient des entretiens électroniques.` },
    { id: 'ad-t4', notion: 'administration', trou: true, enonce: r`Les deux types d'entretiens en face à face sont les entretiens à ___ et l'interception en centre ___.`, reponses: [['domicile'], ['commercial']],
      pourquoi: r`Entretiens à domicile et interception en centre commercial, sur papier ou sur ordinateur portable ou tablette.` },
    { id: 'ad-t5', notion: 'administration', trou: true, enonce: r`L'entretien par courrier implique souvent des ___ de consommateurs ayant accepté de participer à des questionnaires postaux périodiques ou à des tests de produits.`, reponses: [['panels', 'panel']],
      pourquoi: r`Avec ces panels de consommateurs, le taux de réponse est de 80 %.` },
    { id: 'ad-t6', notion: 'administration', trou: true, enonce: r`Le CATI permet la personnalisation du questionnaire grâce à la logique de ___, que l'on retrouve aussi dans les questionnaires en ligne.`, reponses: [['saut', 'sauts']],
      pourquoi: r`CATI : « Personnalisation du questionnaire : logique de saut ». Électronique : « Grande flexibilité et logique de saut ».` },
    { id: 'ad-o1', notion: 'administration', ouverte: true, enonce: r`Une enseigne veut interroger rapidement un grand nombre de clients sur un nouvel emballage, en leur montrant des photos, avec un budget limité. Quel mode d'administration recommandez-vous, et quelles limites signalez-vous ?`,
      modele: r`Je recommande les entretiens électroniques : les répondants répondent de manière autonome à un questionnaire en ligne, après un contact par e-mail ou sur un site web. C'est rapide et peu coûteux, des images peuvent être ajoutées et les réponses obligatoires évitent les données manquantes. Deux limites : le biais d'autosélection (seuls les participants intéressés par le sujet prennent part à l'étude) et le fait que le questionnaire soit auto-administré, donc sans clarification possible.`,
      attendu: [r`Le choix des <b>entretiens électroniques</b> (questionnaire en ligne).`, r`Au moins deux avantages liés au cas : rapide et peu coûteux, images et sons, aucune donnée manquante, logique de saut.`, r`Le <b>biais d'autosélection</b>, avec sa définition.`, r`<b>Auto-administré</b> : aucune clarification possible.`] },
    { id: 'ad-o2', notion: 'administration', ouverte: true, enonce: r`Comparez les entretiens téléphoniques et les entretiens en face à face : avantages et inconvénients.`,
      modele: r`Dans les deux cas, l'enquêteur peut clarifier ou aider à comprendre les questions, mais sa présence crée un biais de l'enquêteur, et les consommateurs sont sceptiques et refusent souvent de participer (environ 50 % au téléphone). Le face à face offre un contrôle élevé de l'environnement, sans distractions, alors que le contrôle est modéré au téléphone car l'enquêteur ne voit pas l'environnement. Au téléphone les questionnaires doivent être courts ; en face à face il faut former les enquêteurs.`,
      attendu: [r`Point commun positif : l'enquêteur peut <b>clarifier</b> ou aider à comprendre.`, r`Niveau de contrôle : <b>élevé</b> en face à face, <b>modéré</b> au téléphone.`, r`Points communs négatifs : <b>biais de l'enquêteur</b>, scepticisme, refus de participer.`, r`Inconvénients propres : questionnaires courts (téléphone), formation des enquêteurs (face à face).`] },
    { id: 'ad-o3', notion: 'administration', ouverte: true, enonce: r`Quelle différence entre le biais de l'enquêteur et le biais d'autosélection ? Dans quels modes d'administration les rencontre-t-on ?`,
      modele: r`Le biais de l'enquêteur signifie que la présence de l'enquêteur influence les réponses, par exemple par la formulation des questions ou la sélection des répondants. On le rencontre dans les entretiens téléphoniques et en face à face. Le biais d'autosélection signifie que seuls les participants intéressés par le sujet prennent part à l'étude : c'est un inconvénient des entretiens électroniques.`,
      attendu: [r`Biais de l'enquêteur : la <b>présence de l'enquêteur</b> influence les réponses.`, r`Modes concernés : <b>téléphone</b> et <b>face à face</b>.`, r`Biais d'autosélection : seuls les participants <b>intéressés par le sujet</b> participent.`, r`Mode concerné : <b>entretiens électroniques</b>.`] },

    /* ---------- Les objectifs de l'enquête ---------- */
    { id: 'ob1', notion: 'objectifs', enonce: r`L'évaluation de cours remplie par les étudiants illustre quel objectif de l'enquête ?`, choix: [r`Comprendre la satisfaction des consommateurs`, r`Identifier des profils de consommateurs`, r`Quantifier et généraliser les enseignements de la phase exploratoire`], bonne: 0,
      pourquoi: [r`Les étudiants évaluent chaque cours selon six dimensions : c'est une mesure de satisfaction.`, r`Identifier des profils est illustré par le cadre VALS.`, r`Cet objectif est illustré par l'étude 7-Eleven.`] },
    { id: 'ob2', notion: 'objectifs', enonce: r`L'enquête McKinsey sur la durabilité dans la mode illustre quel objectif ?`, choix: [r`Identifier des profils de consommateurs`, r`Mesurer les comportements et les attitudes`, r`Comprendre la satisfaction des consommateurs`], bonne: 1,
      pourquoi: [r`L'enquête McKinsey ne classe pas les répondants en profils. C'est le cadre VALS qui illustre cet objectif.`, r`Les participants indiquent les changements de comportement survenus pendant la crise de la Covid-19.`, r`La satisfaction est illustrée par l'évaluation de cours.`] },
    { id: 'ob3', notion: 'objectifs', enonce: r`Dans l'étude 7-Eleven, quelle étape est une enquête ?`, choix: [r`La deuxième : expéditions de shopping et tâches d'association émotionnelle`, r`La première : l'audit des connaissances`, r`La troisième : un questionnaire national en ligne auprès de 1 079 acheteurs`], bonne: 2,
      pourquoi: [r`C'est la phase qualitative de l'étude.`, r`L'audit des connaissances met en commun les enseignements des études existantes. Ce n'est pas une collecte par questionnaire.`, r`Cette étape vise à quantifier les résultats de la phase qualitative : c'est l'enquête.`] },
    { id: 'ob4', notion: 'objectifs', enonce: r`Le cadre VALS illustre quel objectif de l'enquête ?`, choix: [r`Identifier des profils de consommateurs, par exemple pour la segmentation du marché`, r`Comprendre la satisfaction des consommateurs`, r`Mesurer les changements de comportement pendant une crise`], bonne: 0,
      pourquoi: [r`VALS range les consommateurs en profils (Innovators, Thinkers, Achievers…).`, r`La satisfaction est illustrée par l'évaluation de cours.`, r`C'est l'exemple McKinsey (comportements et attitudes).`] },
    { id: 'ob5', notion: 'objectifs', enonce: r`Dans quel ordre s'enchaînent les trois temps « de l'exploration au test » ?`, choix: [r`Phase quantitative, compréhension du phénomène, exploration qualitative`, r`Exploration qualitative, compréhension du phénomène, phase quantitative`, r`Compréhension du phénomène, phase quantitative, exploration qualitative`], bonne: 1,
      pourquoi: [r`L'ordre est inversé : on ne mesure pas un phénomène qu'on n'a pas encore exploré.`, r`On explore, on comprend, puis on mesure.`, r`La compréhension vient de l'exploration qualitative : elle ne peut pas la précéder.`] },
    { id: 'ob6', notion: 'objectifs', enonce: r`À quoi sert la phase quantitative, selon le cours ?`, choix: [r`À explorer un phénomène encore inconnu`, r`À recueillir des données très variables grâce à un guide semi-structuré`, r`À mesurer le phénomène, tester sa présence sur le marché et comprendre ses relations avec d'autres variables`], bonne: 2,
      pourquoi: [r`Explorer est le rôle de la phase qualitative, qui vient avant.`, r`Cela décrit l'entretien approfondi, une technique qualitative.`, r`Ce sont les trois points de la diapositive « De l'exploration au test ».`] },
    { id: 'ob7', notion: 'objectifs', enonce: r`Dans l'enquête McKinsey (n = 2 004), l'affirmation « J'ai commencé à faire des efforts particuliers pour recycler » obtient : Strongly agree 17 %, Agree 21 %, Somewhat agree 29 %, Somewhat disagree 17 %, Disagree 9 %, Strongly disagree 6 %. Quelle part des répondants est d'accord, à des degrés divers ?`, choix: [r`67 %`, r`38 %`, r`32 %`], bonne: 0,
      pourquoi: [r`$17 + 21 + 29 = 67$ : on additionne les trois niveaux d'accord.`, r`Tu as oublié « Somewhat agree » : $17 + 21 = 38$. Les trois niveaux d'accord comptent.`, r`C'est la part des répondants en désaccord : $17 + 9 + 6 = 32$.`],
      correction: [[r`On repère les trois niveaux d'accord : Strongly agree, Agree, Somewhat agree.`, r`17 \qquad 21 \qquad 29`], [r`On les additionne.`, r`17 + 21 + 29 = 67`], [r`On rédige : 67 % des répondants déclarent, à des degrés divers, avoir commencé à faire des efforts particuliers pour recycler.`, r``]] },
    { id: 'ob8', notion: 'objectifs', enonce: r`Dans l'évaluation de cours, l'affirmation « Le professeur a stimulé mon intérêt » mesure quelle dimension ?`, choix: [r`La clarté pédagogique`, r`La capacité à stimuler les étudiants`, r`L'interactivité`], bonne: 1,
      pourquoi: [r`La clarté pédagogique correspond à « Le professeur enseigne de manière claire et structurée ».`, r`C'est la dimension associée à cette affirmation.`, r`L'interactivité correspond à « Le professeur encourage l'interactivité pendant les séances ».`] },
    { id: 'ob9', notion: 'objectifs', enonce: r`Une marque de sport veut découper sa clientèle en groupes aux styles de vie différents pour adapter ses offres. Quel objectif de l'enquête est en jeu ?`, choix: [r`Comprendre la satisfaction des consommateurs`, r`Quantifier et généraliser les enseignements de la phase exploratoire`, r`Identifier des profils de consommateurs`], bonne: 2,
      pourquoi: [r`La marque ne demande pas si ses clients sont satisfaits, elle veut les regrouper.`, r`L'énoncé ne parle pas d'une phase exploratoire dont il faudrait chiffrer les résultats.`, r`Identifier des profils sert par exemple à la segmentation du marché.`] },
    { id: 'ob10', notion: 'objectifs', enonce: r`Dans l'étude 7-Eleven, quel était le but de l'enquête nationale en ligne ?`, choix: [r`Quantifier les résultats de la phase qualitative`, r`Explorer le sujet avant toute autre étude`, r`Remplacer la phase qualitative, jugée inutile`], bonne: 0,
      pourquoi: [r`L'enquête vient en troisième étape, pour chiffrer ce que le qualitatif a fait apparaître.`, r`L'exploration a été faite avant, par l'audit des connaissances et la phase qualitative.`, r`Elle ne la remplace pas : elle s'appuie dessus. C'est la logique « de l'exploration au test ».`] },
    { id: 'ob-gen', notion: 'objectifs', gen: () => {
      let a, b, c;
      do { a = entier(5, 20); b = entier(12, 25); c = entier(26, 38); } while (new Set([a + b + c, a + b, 100 - a - b - c]).size < 3);
      const tot = a + b + c;
      return { enonce: r`Dans une enquête, une affirmation obtient : « Tout à fait d'accord » ${a} %, « D'accord » ${b} %, « Plutôt d'accord » ${c} %. Les autres répondants sont en désaccord. Quelle part des répondants est d'accord, à des degrés divers ?`,
        choix: [`${tot} %`, `${a + b} %`, `${100 - tot} %`], bonne: 0,
        pourquoi: [r`On additionne les trois niveaux d'accord : $${a} + ${b} + ${c} = ${tot}$.`, r`Tu as oublié « Plutôt d'accord » : $${a} + ${b} = ${a + b}$. Les trois niveaux d'accord comptent.`, r`C'est la part en désaccord : $100 - ${tot} = ${100 - tot}$.`],
        correction: [[r`On repère les trois niveaux d'accord.`, `${a} \\qquad ${b} \\qquad ${c}`], [r`On les additionne.`, `${a} + ${b} + ${c} = ${tot}`], [r`On rédige : ${tot} % des répondants sont d'accord avec l'affirmation, à des degrés divers.`, r``]] };
    } },
    { id: 'ob-t1', notion: 'objectifs', trou: true, enonce: r`Identifier des profils de consommateurs sert par exemple à la ___ du marché.`, reponses: [['segmentation']],
      pourquoi: r`Diapositive : « Identifier des profils de consommateurs, par exemple pour la segmentation du marché ».` },
    { id: 'ob-t2', notion: 'objectifs', trou: true, enonce: r`Un objectif de l'enquête : quantifier et ___ les enseignements obtenus lors de la phase exploratoire du projet de recherche.`, reponses: [['généraliser']],
      pourquoi: r`Quantifier et généraliser : l'exemple est l'étude 7-Eleven.` },
    { id: 'ob-t3', notion: 'objectifs', trou: true, enonce: r`De l'exploration au test : exploration ___, compréhension du phénomène, puis phase ___.`, reponses: [['qualitative'], ['quantitative']],
      pourquoi: r`On explore avec le qualitatif, puis on mesure avec le quantitatif.` },
    { id: 'ob-t4', notion: 'objectifs', trou: true, enonce: r`L'enquête McKinsey illustre l'objectif : mesurer les comportements et les ___.`, reponses: [['attitudes', 'attitude']],
      pourquoi: r`Deuxième objectif du cours : mesurer les comportements et les attitudes.` },
    { id: 'ob-t5', notion: 'objectifs', trou: true, enonce: r`L'évaluation de cours illustre l'objectif : comprendre la ___ des consommateurs.`, reponses: [['satisfaction']],
      pourquoi: r`Premier objectif du cours : comprendre la satisfaction des consommateurs.` },
    { id: 'ob-o1', notion: 'objectifs', ouverte: true, enonce: r`Citez les objectifs d'une enquête et donnez un exemple pour chacun.`,
      modele: r`Une enquête peut servir à comprendre la satisfaction des consommateurs, comme l'évaluation de cours par les étudiants. Elle peut mesurer les comportements et les attitudes, comme l'enquête McKinsey sur la durabilité dans la mode. Elle permet de quantifier et généraliser les enseignements de la phase exploratoire, comme l'étude 7-Eleven. Enfin, elle sert à identifier des profils de consommateurs, par exemple pour la segmentation du marché, comme le cadre VALS.`,
      attendu: [r`Comprendre la <b>satisfaction</b> des consommateurs (évaluation de cours).`, r`Mesurer les <b>comportements et les attitudes</b> (McKinsey).`, r`<b>Quantifier et généraliser</b> les enseignements de la phase exploratoire (7-Eleven).`, r`Identifier des <b>profils de consommateurs</b>, segmentation (VALS).`] },
    { id: 'ob-o2', notion: 'objectifs', ouverte: true, enonce: r`Expliquez l'enchaînement « de l'exploration au test » et le rôle de la phase quantitative.`,
      modele: r`Un projet de recherche commence par une exploration qualitative, qui permet de comprendre le phénomène. Vient ensuite la phase quantitative, celle de l'enquête. Elle sert à mesurer le phénomène, à tester sa présence sur le marché et à comprendre ses relations avec d'autres variables. L'étude 7-Eleven suit cette logique : une phase qualitative, puis une enquête en ligne auprès de 1 079 acheteurs pour quantifier les résultats.`,
      attendu: [r`L'ordre : <b>exploration qualitative</b>, compréhension du phénomène, <b>phase quantitative</b>.`, r`<b>Mesurer</b> le phénomène.`, r`<b>Tester sa présence</b> sur le marché.`, r`Comprendre ses <b>relations avec d'autres variables</b>.`] },
    { id: 'ob-o3', notion: 'objectifs', ouverte: true, enonce: r`Interprétez ce résultat de l'enquête McKinsey (n = 2 004). Part des répondants d'accord (Strongly agree + Agree + Somewhat agree) : 57 % pour « changements importants à mon mode de vie », 67 % pour « efforts particuliers pour recycler », 61 % pour « emballages respectueux de l'environnement ». Dans les trois cas, « Somewhat agree » est le niveau le plus choisi (29 à 35 %) et « Strongly agree » reste entre 7 et 17 %.`,
      modele: r`Une majorité des 2 004 répondants déclare avoir changé de comportement pendant la crise de la Covid-19, pour chacune des trois affirmations. Le recyclage est le changement le plus déclaré (67 %), devant les emballages respectueux de l'environnement (61 %) et les changements importants du mode de vie (57 %). Cet accord reste toutefois modéré : le niveau le plus choisi est « Somewhat agree », alors que « Strongly agree » ne dépasse pas 17 %. (Interprétation proposée : la diapositive montre le graphique sans le commenter.)`,
      attendu: [r`Une <b>majorité</b> d'accord pour les trois affirmations.`, r`Le <b>classement</b> : recycler (67 %), emballages (61 %), mode de vie (57 %).`, r`La <b>nuance</b> : un accord surtout modéré (« Somewhat agree » domine, peu de « Strongly agree »).`, r`Une phrase rédigée qui cite les chiffres et la taille de l'échantillon.`] },

    /* ---------- Enquête ou entretien approfondi ---------- */
    { id: 'cp1', notion: 'comparaison', enonce: r`Quel outil utilise l'entretien approfondi ?`, choix: [r`Un guide semi-structuré ou non structuré`, r`Un questionnaire standardisé`, r`Un questionnaire structuré à ordre fixe`], bonne: 0,
      pourquoi: [r`C'est la première ligne du tableau, côté entretien approfondi.`, r`Le questionnaire standardisé est l'outil de l'enquête.`, r`Le questionnaire structuré, normalisé et à ordre fixe, est aussi l'outil de l'enquête.`] },
    { id: 'cp2', notion: 'comparaison', enonce: r`Quelle analyse applique-t-on aux données d'une enquête ?`, choix: [r`Une analyse thématique`, r`Une analyse statistique`, r`Une recherche de données secondaires`], bonne: 1,
      pourquoi: [r`L'analyse thématique est celle de l'entretien approfondi.`, r`Les données d'une enquête sont hautement comparables : on les traite par une analyse statistique.`, r`Les données secondaires existent déjà avant l'étude. Ce n'est pas une façon d'analyser les réponses d'une enquête.`] },
    { id: 'cp3', notion: 'comparaison', enonce: r`Laquelle de ces affirmations est exacte ?`, choix: [r`L'entretien approfondi peut être auto-administré`, r`L'enquête nécessite toujours la présence de l'enquêteur`, r`L'enquête peut être auto-administrée, par exemple en ligne`], bonne: 2,
      pourquoi: [r`L'entretien approfondi nécessite toujours la présence de l'enquêteur.`, r`C'est l'entretien approfondi qui nécessite toujours la présence de l'enquêteur. Une enquête en ligne se remplit seul.`, r`C'est la troisième ligne du tableau, côté enquête.`] },
    { id: 'cp4', notion: 'comparaison', enonce: r`Comment le cours compare-t-il la durée des deux techniques ?`, choix: [r`L'enquête est courte, l'entretien approfondi est long`, r`L'enquête est longue, l'entretien approfondi est court`, r`Les deux ont la même durée`], bonne: 0,
      pourquoi: [r`Quatrième ligne du tableau : court pour l'enquête, long pour l'entretien approfondi.`, r`C'est l'inverse : un questionnaire standardisé est court, une conversation guidée est longue.`, r`Le tableau les oppose justement sur ce point.`] },
    { id: 'cp5', notion: 'comparaison', enonce: r`Comment sont les données recueillies par un entretien approfondi ?`, choix: [r`Hautement comparables`, r`Très variables`, r`Précodées`], bonne: 1,
      pourquoi: [r`Les données hautement comparables sont celles de l'enquête, grâce au questionnaire standardisé.`, r`Le guide s'adapte à chaque personne : les données sont très variables.`, r`« Précodées » qualifie les réponses des questions fermées d'un questionnaire.`] },
    { id: 'cp6', notion: 'comparaison', enonce: r`Un groupe ajoute trois questions ouvertes à son questionnaire en ligne et renonce à ses entretiens approfondis. Que dit le cours ?`, choix: [r`C'est une bonne idée : une question ouverte donne des réponses spontanées`, r`C'est acceptable si le questionnaire est assez long`, r`Les questions ouvertes dans une enquête ne remplacent pas un entretien approfondi`], bonne: 2,
      pourquoi: [r`Les réponses sont bien spontanées, mais cela ne suffit pas : les objectifs et les enseignements sont différents.`, r`La longueur n'y change rien, et l'enquête est par nature courte.`, r`Objectifs différents, enseignements différents : c'est la phrase sous le tableau.`] },
    { id: 'cp7', notion: 'comparaison', enonce: r`Tu veux connaître le pourcentage de clients satisfaits et comparer les réponses de 500 personnes. Quelle technique choisir ?`, choix: [r`L'enquête`, r`L'entretien approfondi`, r`Le groupe de discussion`], bonne: 0,
      pourquoi: [r`Questionnaire standardisé, données hautement comparables, analyse statistique : c'est ce qu'il faut pour un pourcentage.`, r`Ses données sont très variables et s'analysent par thèmes : impossible d'en tirer un pourcentage fiable sur 500 personnes.`, r`Le groupe de discussion est une technique qualitative : il ne quantifie pas.`] },
    { id: 'cp8', notion: 'comparaison', enonce: r`Guide semi-structuré, données très variables, présence de l'enquêteur, long, analyse thématique. De quelle technique est-ce le portrait ?`, choix: [r`L'enquête en ligne`, r`L'entretien approfondi`, r`L'entretien téléphonique assisté par ordinateur (CATI)`], bonne: 1,
      pourquoi: [r`L'enquête en ligne est auto-administrée, courte, avec un questionnaire standardisé.`, r`Ce sont les cinq lignes de la colonne « Entretien approfondi ».`, r`Le CATI est un mode d'administration d'une enquête : il utilise un questionnaire, pas un guide.`] },
    { id: 'cp9', notion: 'comparaison', enonce: r`Tu découvres un sujet et tu veux comprendre en détail les motivations de quelques consommateurs. Par quoi commencer ?`, choix: [r`Par une enquête en ligne, pour mesurer tout de suite`, r`Par une enquête téléphonique courte`, r`Par des entretiens approfondis, pour explorer`], bonne: 2,
      pourquoi: [r`On ne mesure pas un phénomène qu'on ne comprend pas encore : l'exploration qualitative vient d'abord.`, r`C'est toujours une enquête : elle mesure, elle n'explore pas.`, r`De l'exploration au test : exploration qualitative, compréhension du phénomène, puis phase quantitative.`] },
    { id: 'cp-t1', notion: 'comparaison', trou: true, enonce: r`Les données d'une enquête font l'objet d'une analyse ___ ; celles d'un entretien approfondi, d'une analyse ___.`, reponses: [['statistique', 'statistiques'], ['thématique', 'thématiques']],
      pourquoi: r`Enquête : analyse statistique des données. Entretien approfondi : analyse thématique des données.` },
    { id: 'cp-t2', notion: 'comparaison', trou: true, enonce: r`L'entretien approfondi s'appuie sur un guide semi-structuré ou non structuré ; l'enquête, sur un questionnaire ___.`, reponses: [['standardisé', 'normalisé', 'structuré']],
      pourquoi: r`Tableau du cours : « Questionnaire standardisé » (le cours dit aussi structuré et normalisé).` },
    { id: 'cp-t3', notion: 'comparaison', trou: true, enonce: r`L'enquête fournit des données hautement ___ ; l'entretien approfondi, des données très ___.`, reponses: [['comparables', 'comparable'], ['variables', 'variable']],
      pourquoi: r`Deuxième ligne du tableau : données hautement comparables contre données très variables.` },
    { id: 'cp-t4', notion: 'comparaison', trou: true, enonce: r`L'entretien approfondi nécessite toujours la présence de l'___.`, reponses: [['enquêteur', 'intervieweur']],
      pourquoi: r`L'enquête, elle, peut être auto-administrée (par exemple en ligne).` },
    { id: 'cp-o1', notion: 'comparaison', ouverte: true, enonce: r`Quelle différence entre une enquête et un entretien approfondi ?`,
      modele: r`L'enquête utilise un questionnaire standardisé, court, qui peut être auto-administré (par exemple en ligne). Elle fournit des données hautement comparables, traitées par une analyse statistique. L'entretien approfondi s'appuie sur un guide semi-structuré ou non structuré, il est long et nécessite toujours la présence de l'enquêteur. Ses données sont très variables et font l'objet d'une analyse thématique.`,
      attendu: [r`L'outil : <b>questionnaire standardisé</b> contre <b>guide semi-structuré ou non structuré</b>.`, r`Les données : <b>hautement comparables</b> contre <b>très variables</b>.`, r`La passation : peut être <b>auto-administré</b> et court, contre présence de l'enquêteur et long.`, r`L'analyse : <b>statistique</b> contre <b>thématique</b>.`] },
    { id: 'cp-o2', notion: 'comparaison', ouverte: true, enonce: r`Un camarade propose de supprimer les entretiens approfondis et d'ajouter quelques questions ouvertes au questionnaire en ligne. Que lui répondez-vous ?`,
      modele: r`Les questions ouvertes dans une enquête ne remplacent pas un entretien approfondi : les objectifs sont différents et les enseignements aussi. L'entretien approfondi explore, avec un guide semi-structuré, la présence d'un enquêteur et un échange long. L'enquête mesure, avec un questionnaire standardisé et court, où l'usage des questions ouvertes doit rester limité. Il faut donc garder les entretiens pour explorer, puis utiliser l'enquête pour quantifier.`,
      attendu: [r`La règle : les questions ouvertes d'une enquête <b>ne remplacent pas</b> un entretien approfondi.`, r`La raison : <b>objectifs différents, enseignements différents</b>.`, r`Au moins une différence concrète (guide et enquêteur, durée, type de données ou d'analyse).`, r`L'usage des questions ouvertes dans un questionnaire doit <b>rester limité</b>.`] },

    /* ---------- Questions ouvertes et fermées ---------- */
    { id: 'of1', notion: 'ouvfermees', enonce: r`Selon le cours, une question ouverte est :`, choix: [r`une case à remplir par le répondant`, r`une question dont les réponses sont précodées`, r`une question à deux réponses possibles`], bonne: 0,
      pourquoi: [r`Question ouverte = case à remplir par le répondant.`, r`Les réponses précodées caractérisent les questions fermées.`, r`Deux réponses possibles : c'est une question dichotomique, donc fermée.`] },
    { id: 'of2', notion: 'ouvfermees', enonce: r`Comment le cours qualifie-t-il les réponses d'une question fermée ?`, choix: [r`Spontanées`, r`Suscitées et précodées`, r`Libres et très variables`], bonne: 1,
      pourquoi: [r`Spontanées qualifie les questions ouvertes.`, r`Fermées : suscitées, précodées.`, r`Des réponses libres sont celles d'une question ouverte. Dans une question fermée, les réponses sont prévues à l'avance.`] },
    { id: 'of3', notion: 'ouvfermees', enonce: r`Pour mesurer quoi les questions ouvertes sont-elles adaptées ?`, choix: [r`Le degré d'accord avec une affirmation`, r`L'évaluation d'un sujet entre deux adjectifs opposés`, r`Le rappel ou la notoriété spontanée`], bonne: 2,
      pourquoi: [r`Le degré d'accord avec une affirmation se mesure avec une échelle de Likert.`, r`C'est le différentiel sémantique.`, r`C'est l'usage que le cours leur reconnaît, tout en précisant que leur usage doit rester limité.`] },
    { id: 'of4', notion: 'ouvfermees', enonce: r`Que dit le cours sur l'usage des questions ouvertes dans un questionnaire ?`, choix: [r`Il doit rester limité`, r`Il doit être majoritaire, pour laisser les répondants s'exprimer`, r`Il est interdit`], bonne: 0,
      pourquoi: [r`« MAIS leur usage dans les questionnaires doit rester limité. »`, r`Laisser s'exprimer longuement est le rôle de l'entretien approfondi. L'enquête mesure et quantifie.`, r`Elles ne sont pas interdites : elles sont adaptées pour le rappel ou la notoriété spontanée.`] },
    { id: 'of5', notion: 'ouvfermees', enonce: r`« Quel smartphone avez-vous acheté ? ○ iPhone X ○ Galaxy ○ Huawei ○ … ». Cette question est :`, choix: [r`une question dichotomique`, r`une question à choix multiples`, r`une question ouverte`], bonne: 1,
      pourquoi: [r`Une question dichotomique n'a que deux réponses, comme Oui / Non.`, r`Plusieurs options précodées sont proposées : c'est l'exemple de question à choix multiples du cours.`, r`Une question ouverte serait une case à remplir, sans options.`] },
    { id: 'of6', notion: 'ouvfermees', enonce: r`Une question à choix multiples peut être :`, choix: [r`uniquement à réponses multiples`, r`uniquement à réponse unique`, r`à réponse unique ou à réponses multiples`], bonne: 2,
      pourquoi: [r`« Choix multiples » décrit les options proposées, pas le nombre de réponses à cocher.`, r`Elle peut aussi autoriser plusieurs réponses.`, r`À réponse unique (une seule option peut être sélectionnée) ou à réponses multiples.`] },
    { id: 'of7', notion: 'ouvfermees', enonce: r`« Quels réseaux sociaux utilisez-vous ? ○ Instagram ○ TikTok ○ Snapchat ○ Autre », sans aucune autre indication. Que manque-t-il, d'après le cours ?`, choix: [r`Préciser clairement le nombre de réponses attendues`, r`Deux adjectifs opposés aux extrémités`, r`Une affirmation à évaluer de désaccord à accord`], bonne: 0,
      pourquoi: [r`Il est important de préciser clairement le nombre de réponses attendues dans les instructions de la question.`, r`Les adjectifs opposés concernent le différentiel sémantique, un autre format.`, r`Ce serait une échelle de Likert, un autre format. Ici le problème est l'instruction manquante.`] },
    { id: 'of8', notion: 'ouvfermees', enonce: r`« Citez les marques de soda qui vous viennent à l'esprit : ________ ». Que mesure cette question, et avec quel format ?`, choix: [r`La satisfaction, avec une question fermée`, r`La notoriété spontanée, avec une question ouverte`, r`La notoriété spontanée, avec une question dichotomique`], bonne: 1,
      pourquoi: [r`Il n'y a aucune option proposée, donc la question n'est pas fermée, et elle ne porte pas sur la satisfaction.`, r`Une case à remplir, des réponses spontanées : c'est une question ouverte, adaptée à la notoriété spontanée.`, r`Une question dichotomique propose deux réponses précodées. Ici le répondant écrit librement.`] },
    { id: 'of9', notion: 'ouvfermees', enonce: r`Une question dichotomique propose :`, choix: [r`une case à remplir par le répondant`, r`plusieurs options, dont plusieurs peuvent être sélectionnées`, r`deux réponses, par exemple Oui et Non`], bonne: 2,
      pourquoi: [r`C'est la question ouverte.`, r`C'est la question à choix multiples à réponses multiples.`, r`Exemple du cours : « Avez-vous acheté un smartphone au cours des 6 derniers mois ? » Oui / Non.`] },
    { id: 'of10', notion: 'ouvfermees', enonce: r`Laquelle de ces associations est correcte ?`, choix: [r`Ouverte : spontanée. Fermée : suscitée et précodée.`, r`Ouverte : suscitée. Fermée : spontanée.`, r`Ouverte : précodée. Fermée : case à remplir.`], bonne: 0,
      pourquoi: [r`C'est le tableau de la diapositive « Ouvertes vs. Fermées ».`, r`C'est inversé : c'est la question fermée qui suscite les réponses en les proposant.`, r`C'est inversé : la case à remplir définit la question ouverte, les réponses précodées la question fermée.`] },
    { id: 'of-t1', notion: 'ouvfermees', trou: true, enonce: r`Question ouverte = ___ à remplir par le répondant.`, reponses: [['case', 'champ', 'zone', 'zone de texte', 'espace']],
      pourquoi: r`Définition de la diapositive : question ouverte = case à remplir par le répondant.` },
    { id: 'of-t2', notion: 'ouvfermees', trou: true, enonce: r`Les réponses aux questions ouvertes sont ___ ; celles des questions fermées sont suscitées et ___.`, reponses: [['spontanées', 'spontanée'], ['précodées', 'précodée', 'pré-codées']],
      pourquoi: r`Ouvertes : spontanées. Fermées : suscitées, précodées.` },
    { id: 'of-t3', notion: 'ouvfermees', trou: true, enonce: r`Une question fermée qui n'offre que deux réponses, comme Oui / Non, est une question ___.`, reponses: [['dichotomique']],
      pourquoi: r`Exemple du cours : « Avez-vous acheté un smartphone au cours des 6 derniers mois ? » Oui / Non.` },
    { id: 'of-t4', notion: 'ouvfermees', trou: true, enonce: r`Les questions ouvertes sont adaptées pour mesurer le rappel ou la ___ spontanée.`, reponses: [['notoriété']],
      pourquoi: r`Rappel ou notoriété spontanée, mais leur usage dans les questionnaires doit rester limité.` },
    { id: 'of-t5', notion: 'ouvfermees', trou: true, enonce: r`Une question à choix multiples peut être à réponse ___ (une seule option peut être sélectionnée) ou à réponses multiples.`, reponses: [['unique']],
      pourquoi: r`Il faut préciser clairement le nombre de réponses attendues dans les instructions.` },
    { id: 'of-o1', notion: 'ouvfermees', ouverte: true, enonce: r`Quelle différence entre une question ouverte et une question fermée ? Quand utiliser une question ouverte dans un questionnaire ?`,
      modele: r`Une question ouverte est une case à remplir par le répondant : les réponses sont spontanées. Une question fermée propose des réponses suscitées et précodées, comme la question dichotomique ou la question à choix multiples. Les questions ouvertes sont adaptées pour mesurer le rappel ou la notoriété spontanée, mais leur usage dans les questionnaires doit rester limité.`,
      attendu: [r`Ouverte : <b>case à remplir</b>, réponses <b>spontanées</b>.`, r`Fermée : réponses <b>suscitées</b> et <b>précodées</b>.`, r`Usage des ouvertes : <b>rappel ou notoriété spontanée</b>.`, r`Leur usage doit <b>rester limité</b>.`] },
    { id: 'of-o2', notion: 'ouvfermees', ouverte: true, enonce: r`Pour votre questionnaire, vous voulez savoir : (a) si le répondant a acheté un smartphone au cours des 6 derniers mois ; (b) quelle marque il a achetée ; (c) quelles marques de smartphone lui viennent à l'esprit. Quel format de question choisissez-vous pour chacune, et pourquoi ?`,
      modele: r`Pour (a), une question dichotomique : il n'y a que deux réponses possibles, Oui ou Non. Pour (b), une question à choix multiples à réponse unique, avec la liste des marques, en précisant dans les instructions qu'une seule réponse est attendue. Pour (c), une question ouverte, c'est-à-dire une case à remplir : elle est adaptée pour mesurer la notoriété spontanée, alors qu'une liste soufflerait les réponses.`,
      attendu: [r`(a) Question <b>dichotomique</b> (Oui / Non).`, r`(b) Question à <b>choix multiples</b>, à réponse unique.`, r`Préciser le <b>nombre de réponses attendues</b> dans les instructions.`, r`(c) Question <b>ouverte</b>, pour la <b>notoriété spontanée</b>.`] },

    /* ---------- Évaluation continue, Likert, différentiel sémantique ---------- */
    { id: 'ec1', notion: 'echelles', enonce: r`Dans une question à évaluation continue, le répondant doit :`, choix: [r`évaluer un objet en plaçant une marque sur un continuum`, r`choisir entre deux réponses, Oui ou Non`, r`écrire sa réponse dans une case`], bonne: 0,
      pourquoi: [r`C'est la définition du cours. Exemple : un curseur de 0 à 100.`, r`C'est une question dichotomique.`, r`C'est une question ouverte.`] },
    { id: 'ec2', notion: 'echelles', enonce: r`Que dit le cours du support de la question à évaluation continue ?`, choix: [r`Elle est réservée aux questionnaires papier`, r`Elle est souvent utilisée en ligne et ne convient pas aux questionnaires papier`, r`Elle convient aussi bien au papier qu'au téléphone`], bonne: 1,
      pourquoi: [r`C'est l'inverse : elle ne convient pas aux questionnaires papier.`, r`« Souvent utilisées dans les questionnaires en ligne : ne convient pas aux questionnaires papier. »`, r`Le cours écarte explicitement le papier.`] },
    { id: 'ec3', notion: 'echelles', enonce: r`Pourquoi la question à échelle de Likert est-elle le type de question le plus utilisé ?`, choix: [r`Parce qu'elle donne des réponses spontanées`, r`Parce qu'elle ne propose que deux réponses`, r`En raison de sa flexibilité et de sa facilité d'utilisation`], bonne: 2,
      pourquoi: [r`Les réponses spontanées sont celles des questions ouvertes.`, r`Deux réponses : c'est la question dichotomique. Une échelle de Likert offre tout un continuum.`, r`C'est la raison donnée par la diapositive.`] },
    { id: 'ec4', notion: 'echelles', enonce: r`Que demande une question à échelle de Likert ?`, choix: [r`D'évaluer une affirmation sur un continuum allant d'un extrême à l'autre`, r`D'évaluer un sujet entre deux adjectifs opposés`, r`De sélectionner plusieurs options dans une liste`], bonne: 0,
      pourquoi: [r`Par exemple de « désaccord » à « accord ».`, r`C'est le différentiel sémantique : pas d'affirmation, mais deux étiquettes bipolaires.`, r`C'est une question à choix multiples à réponses multiples.`] },
    { id: 'ec5', notion: 'echelles', enonce: r`Le différentiel sémantique demande d'évaluer un sujet :`, choix: [r`en plaçant un curseur sur un thermomètre`, r`sur un continuum entre deux étiquettes bipolaires, c'est-à-dire des adjectifs opposés`, r`en disant si l'on est d'accord avec une affirmation`], bonne: 1,
      pourquoi: [r`Le thermomètre est une forme de question à évaluation continue.`, r`C'est la définition du cours. Exemple : Bad et Good, Dislike et Like.`, r`L'accord avec une affirmation, c'est l'échelle de Likert.`] },
    { id: 'ec6', notion: 'echelles', enonce: r`« Le professeur enseigne de manière claire et structurée. » Réponse sur 5 positions, de « Pas du tout d'accord » à « Tout à fait d'accord ». Quel est ce format ?`, choix: [r`Un différentiel sémantique`, r`Une question à choix multiples à réponses multiples`, r`Une question à échelle de Likert`], bonne: 2,
      pourquoi: [r`Un différentiel sémantique n'a pas d'affirmation : il place un sujet entre deux adjectifs opposés.`, r`Le répondant ne coche qu'une position, sur un continuum ordonné, pas plusieurs options d'une liste.`, r`Une affirmation évaluée sur un continuum allant du désaccord à l'accord : c'est une échelle de Likert.`] },
    { id: 'ec7', notion: 'echelles', enonce: r`En ligne, on te demande de noter un nom de produit en déplaçant un curseur de 0 à 100. Quel est ce format ?`, choix: [r`Une question à évaluation continue`, r`Une question à échelle de Likert`, r`Une question dichotomique`], bonne: 0,
      pourquoi: [r`Le répondant place une marque sur un continuum : c'est l'exemple des crackers japonais.`, r`Une échelle de Likert fait évaluer une affirmation. Ici on note un objet en plaçant une marque sur un continuum.`, r`Un curseur de 0 à 100 offre bien plus que deux réponses.`] },
    { id: 'ec8', notion: 'echelles', enonce: r`Que fait-on généralement dans une question à échelle de Likert ?`, choix: [r`On donne un continuum différent à chaque affirmation`, r`On présente plusieurs affirmations à évaluer sur le même continuum`, r`On ne présente qu'une affirmation par questionnaire`], bonne: 1,
      pourquoi: [r`Le cours dit l'inverse : le même continuum pour toutes les affirmations.`, r`Exemple : cinq éléments du service en vol, tous évalués de « Completely dissatisfied » à « Completely satisfied ».`, r`Généralement, plusieurs affirmations sont présentées.`] },
    { id: 'ec9', notion: 'echelles', enonce: r`Lequel de ces continuums est un exemple d'échelle de Likert donné par le cours ?`, choix: [r`De « Unfavorable » à « Favorable »`, r`De 0 à 100 avec un curseur`, r`De « extrêmement improbable » à « tout à fait probable »`], bonne: 2,
      pourquoi: [r`Deux adjectifs opposés pour évaluer la compagnie XYZ : c'est l'exemple de différentiel sémantique.`, r`C'est l'exemple de question à évaluation continue.`, r`C'est l'un des trois continuums cités, avec « désaccord » à « accord » et « pas du tout » à « énormément ».`] },
    { id: 'ec10', notion: 'echelles', enonce: r`Ton groupe prépare un questionnaire sur papier. Quel format le cours déconseille-t-il sur ce support ?`, choix: [r`La question à évaluation continue`, r`La question à échelle de Likert`, r`La question dichotomique`], bonne: 0,
      pourquoi: [r`Elle est souvent utilisée en ligne et ne convient pas aux questionnaires papier.`, r`Le cours ne signale aucune limite de support pour l'échelle de Likert.`, r`Oui / Non se coche très bien sur papier, et le cours ne signale aucune limite de support.`] },
    { id: 'ec11', notion: 'echelles', enonce: r`Quel lien le cours fait-il entre le différentiel sémantique et l'échelle de Likert ?`, choix: [r`Ce sont deux noms du même format`, r`Le différentiel sémantique est similaire à l'échelle de Likert`, r`Ils n'ont rien en commun`], bonne: 1,
      pourquoi: [r`Ils se ressemblent mais diffèrent : affirmation à évaluer pour Likert, adjectifs opposés pour le différentiel sémantique.`, r`« Similaire à l'échelle de Likert » : dans les deux cas on se place sur un continuum.`, r`Ils partagent l'idée de continuum.`] },
    { id: 'ec-t1', notion: 'echelles', trou: true, enonce: r`Le type de question le plus utilisé, en raison de sa flexibilité et de sa facilité d'utilisation, est la question à échelle de ___.`, reponses: [['Likert']],
      pourquoi: r`Question à échelle de Likert : évaluer une affirmation sur un continuum allant d'un extrême à l'autre.` },
    { id: 'ec-t2', notion: 'echelles', trou: true, enonce: r`Le différentiel sémantique fait évaluer un sujet sur un continuum entre deux étiquettes ___, c'est-à-dire des adjectifs ___.`, reponses: [['bipolaires', 'bipolaire'], ['opposés', 'opposé', 'contraires', 'contraire']],
      pourquoi: r`Deux étiquettes bipolaires = adjectifs opposés (Bad et Good, Negative et Positive).` },
    { id: 'ec-t3', notion: 'echelles', trou: true, enonce: r`Dans une question à évaluation continue, les répondants évaluent un objet en plaçant une marque sur un ___.`, reponses: [['continuum']],
      pourquoi: r`Définition du cours. Le continuum peut être un curseur ou un thermomètre.` },
    { id: 'ec-t4', notion: 'echelles', trou: true, enonce: r`Une question à évaluation continue est facile à construire et peut prendre la forme d'un ___.`, reponses: [['thermomètre']],
      pourquoi: r`Troisième point de la diapositive : « Peut prendre la forme d'un thermomètre ».` },
    { id: 'ec-t5', notion: 'echelles', trou: true, enonce: r`« Évaluez la compagnie XYZ : Mauvaise ○ ○ ○ ○ ○ ○ ○ Bonne ». Format : différentiel ___.`, reponses: [['sémantique']],
      pourquoi: r`Un sujet évalué entre deux adjectifs opposés : différentiel sémantique.` },
    { id: 'ec-t6', notion: 'echelles', trou: true, enonce: r`La question à évaluation continue est souvent utilisée dans les questionnaires en ligne ; elle ne convient pas aux questionnaires ___.`, reponses: [['papier']],
      pourquoi: r`Diapositive : « Souvent utilisées dans les questionnaires en ligne : ne convient pas aux questionnaires papier ».` },
    { id: 'ec-o1', notion: 'echelles', ouverte: true, enonce: r`Quelle différence entre une question à échelle de Likert et un différentiel sémantique ?`,
      modele: r`La question à échelle de Likert demande d'évaluer une affirmation sur un continuum allant d'un extrême à l'autre, par exemple de « désaccord » à « accord ». Le différentiel sémantique, similaire, demande d'évaluer un sujet sur un continuum entre deux étiquettes bipolaires, c'est-à-dire des adjectifs opposés, comme Bad et Good. Dans le premier cas on réagit à une phrase, dans le second on situe un sujet entre deux adjectifs.`,
      attendu: [r`Likert : évaluer une <b>affirmation</b> sur un continuum d'un extrême à l'autre.`, r`Différentiel sémantique : évaluer un <b>sujet</b> entre deux <b>étiquettes bipolaires</b> (adjectifs opposés).`, r`Le point commun : les deux formats sont <b>similaires</b>, ils reposent sur un continuum.`, r`Un exemple pour chacun.`] },
    { id: 'ec-o2', notion: 'echelles', ouverte: true, enonce: r`Décrivez la question à évaluation continue : principe, avantage, limite.`,
      modele: r`Dans une question à évaluation continue, les répondants évaluent un objet en plaçant une marque sur un continuum, par exemple un curseur de 0 à 100. Elle est facile à construire et peut prendre la forme d'un thermomètre. Elle est souvent utilisée dans les questionnaires en ligne, mais elle ne convient pas aux questionnaires papier.`,
      attendu: [r`Le principe : <b>placer une marque sur un continuum</b>.`, r`<b>Facile à construire</b>, peut prendre la forme d'un <b>thermomètre</b>.`, r`Souvent utilisée <b>en ligne</b>.`, r`La limite : <b>ne convient pas aux questionnaires papier</b>.`] },
    { id: 'ec-o3', notion: 'echelles', ouverte: true, enonce: r`Dans votre questionnaire en ligne, vous voulez mesurer (a) l'accord des clients avec quatre affirmations sur le service et (b) l'image de la marque. Quels formats de question proposez-vous, et pourquoi ?`,
      modele: r`Pour (a), une question à échelle de Likert : elle demande d'évaluer une affirmation sur un continuum, par exemple de « désaccord » à « accord », et les quatre affirmations peuvent être présentées sur le même continuum. Pour (b), un différentiel sémantique : le répondant évalue la marque sur un continuum entre deux étiquettes bipolaires, des adjectifs opposés comme Bad et Good. Ces deux formats mesurent un degré, ce qu'une question dichotomique ne permet pas.`,
      attendu: [r`(a) <b>Échelle de Likert</b> : des affirmations à évaluer.`, r`Plusieurs affirmations sur le <b>même continuum</b> (désaccord à accord).`, r`(b) <b>Différentiel sémantique</b> : un sujet entre des <b>adjectifs opposés</b>.`, r`La justification : on mesure un degré sur un continuum.`] },
  ],
};
