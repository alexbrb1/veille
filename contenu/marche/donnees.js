// Séance 5 : bases de données et variables.
// Source : L5_FR_Databases_and_Variables (61 diapositives), L5_FR-Group_Work (Remise 4), L5_FR_Job_Satisfaction_Survey.
import { fr, nb, entier, tirer } from '../../outils.js';
const r = String.raw;

// Les cinq étapes de préparation de la base (diapositives 30, 46, 52, 53, 60) : on change seulement l'étape mise en avant.
const preparation = choisi => ({ type: 'schema', forme: 'etapes', titre: 'Préparation de la base de données', choisi, items: [
  { nom: 'Vérification du questionnaire', detail: r`Vérification de l'exhaustivité de la base de données : on repère et on compte les données manquantes.` },
  { nom: 'Nettoyage des données', detail: r`Suppression des données non satisfaisantes.` },
  { nom: 'Codage', detail: r`Transformer les questions ouvertes en variables catégorielles.` },
  { nom: 'Reformulation des variables et recodage', detail: r`Redéfinir les catégories de certaines variables ou en créer de nouvelles.` },
  { nom: r`Sélection de la stratégie d'analyse des données`, detail: r`Vous devez vous familiariser avec le questionnaire afin de définir les analyses appropriées à réaliser.` },
] });

export default {
  id: "donnees",
  nom: "Bases de données et variables",
  quoi: "Variables, échelles de mesure, codage et préparation de la base de données.",
  figure: "croisement",
  notions: [
    /* ------------------------------------------------------------------ */
    {
      id: 'variable', nom: 'Variable, modalité, observation',
      etapes: [
        { titre: r`Où on en est dans l'étude de marché`,
          texte: r`<p class="idee">Le questionnaire est parti, les réponses sont revenues. On entre dans l'étape 4 du processus : préparation et analyse des données.</p>
            <p>Clique sur chaque étape pour revoir ce qu'elle contient.</p>`,
          visuel: { type: 'schema', forme: 'etapes', titre: r`Le processus d'étude de marché`, choisi: 3, items: [
            { nom: 'Étape 1 : Définition du problème', detail: r`Le point de départ de toute l'étude.` },
            { nom: 'Étape 2 : Élaboration du plan de recherche', detail: r`Analyse de données secondaires, processus d'échantillonnage et taille de l'échantillon, étude qualitative, étude par sondage et observation, étude expérimentale, plan préliminaire d'analyse des données.` },
            { nom: 'Étape 3 : Travail de terrain / Collecte des données', detail: r`On administre le questionnaire et on recueille les réponses.` },
            { nom: 'Étape 4 : Préparation et analyse des données', detail: r`C'est la séance d'aujourd'hui : variables, base de données, préparation de la base.` },
            { nom: 'Étape 5 : Préparation et présentation du rapport', detail: r`On rédige et on présente les résultats.` },
          ] } },
        { titre: r`Les quatre étapes de l'analyse des données`,
          texte: r`<p>L'analyse elle-même suit quatre étapes. Cette séance traite la première.</p>
            <div class="piege"><b>Piège.</b> <b>Univariée</b> : on décrit la base. <b>Bivariée</b> : on cherche les liens entre <b>deux</b> variables. <b>Multivariée</b> : entre <b>plusieurs</b> variables.</div>`,
          visuel: { type: 'schema', forme: 'etapes', titre: r`Les étapes de l'analyse des données`, items: [
            { nom: 'Vérifier et préparer la base de données', detail: r`Vérifier l'exhaustivité. Traitement des réponses manquantes.` },
            { nom: 'Réaliser des analyses de données univariées', detail: r`Permet de décrire une base de données. Donne une première idée des résultats. Créer des tableaux et des graphiques.` },
            { nom: 'Réaliser des analyses bivariées (ou multivariées)', detail: r`Permet de comprendre les liens entre deux (bivariées) ou plusieurs (multivariées) variables.` },
            { nom: 'Rédiger le rapport', detail: r`La dernière étape de l'analyse.` },
          ] } },
        { titre: r`Une variable, c'est quoi ?`,
          texte: r`<div class="regle"><b>Variable</b> = concept d'intérêt qui est mesuré et quantifié dans un questionnaire.</div>
            <p>Une enquête mesure plusieurs variables, qui sont ensuite analysées statistiquement.</p>
            <p>Les exemples de variables du cours :</p>
            <ul><li><b>Données démographiques :</b> âge, sexe, niveau d'éducation…</li>
            <li><b>Traits de personnalité :</b> introversion vs extraversion, dogmatisme, recherche de variété.</li>
            <li><b>Attitudes :</b> envers une marque, un produit, une publicité, un sponsor.</li>
            <li><b>Intentions :</b> d'achat, de recommandation, etc.</li>
            <li><b>Satisfaction.</b></li>
            <li><b>Perceptions.</b></li></ul>` },
        { titre: 'Valeur et modalités',
          texte: r`<p>Par définition, une variable est une <b>caractéristique d'un événement ou d'un individu</b>.</p>
            <div class="regle">Dans les questionnaires, <b>une variable = une question</b> du questionnaire.</div>
            <p>Chaque variable associe une <b>valeur</b> (numérique ou non) à chaque <b>individu de l'échantillon</b>. Par exemple, à chaque individu interrogé correspond une valeur pour l'âge.</p>
            <p class="idee">Les différentes valeurs prises par la variable âge sont les <b>modalités</b>.</p>
            <p class="note">En clair : la variable est la question, les modalités sont les réponses possibles.</p>` },
        { titre: 'Exemple : le séjour à Lyon',
          texte: r`<p>Le tableau présente les résultats agrégés de deux questions d'un questionnaire.</p>
            <table><tr><th>Lieu de résidence</th><th>Nombre moyen de jours à Lyon</th></tr>
            <tr><td>Europe</td><td>4</td></tr><tr><td>Amériques</td><td>2</td></tr><tr><td>Asie, Océanie</td><td>2</td></tr><tr><td>Afrique</td><td>7</td></tr></table>
            <p>Le cours pose quatre questions : quelle est la population étudiée ? Quelles questions ont été posées aux répondants ? Quelles sont les variables ? Combien de modalités la variable comporte-t-elle ?</p>
            <p class="note">La correction a été faite en classe, elle n'est pas écrite sur la diapositive. Ce qui suit est une réponse proposée, obtenue en appliquant les définitions du cours, pas le corrigé du prof.</p>
            <ul><li><b>La population et les questions :</b> on a demandé à des personnes qui séjournent à Lyon où elles habitent et combien de jours elles restent.</li>
            <li><b>Les variables :</b> le lieu de résidence et le nombre de jours passés à Lyon. Une variable par question.</li>
            <li><b>Les modalités :</b> le lieu de résidence en compte 4 dans le tableau (Europe, Amériques, Asie-Océanie, Afrique).</li></ul>` },
        { titre: 'De la question à la base de données',
          texte: r`<p class="idee">Cinq mots s'enchaînent. Apprends-les dans l'ordre.</p>
            <p>Les variables d'une base de données peuvent être <b>analysées statistiquement</b> pour comprendre comment l'échantillon a répondu aux questions et trouver des tendances communes entre les variables.</p>
            <div class="piege"><b>Piège.</b> Ne confonds pas <b>modalité</b> (une réponse possible à une question) et <b>observation</b> (toutes les réponses d'une même personne).</div>`,
          visuel: { type: 'schema', forme: 'etapes', titre: 'Le vocabulaire, dans l\'ordre', items: [
            { nom: 'Question', detail: r`Chaque question d'un questionnaire correspond à une variable dans la base de données.` },
            { nom: 'Variable', detail: r`Concept d'intérêt mesuré et quantifié dans un questionnaire. Exemple : l'âge.` },
            { nom: 'Modalités', detail: r`Les différentes réponses obtenues pour chaque variable.` },
            { nom: 'Observation', detail: r`Après que chaque individu a répondu au questionnaire, une série de modalités est créée (oui, bleu, 27, femme, …). Cette série de réponses constitue une observation.` },
            { nom: 'Base de données', detail: r`L'ensemble des observations constitue la base de données.` },
          ] } },
        { titre: 'À toi',
          question: { enonce: r`Dans la base, la cellule située sur la ligne du répondant n° 12 et dans la colonne Q4 (âge) contient « 27 ». Ce 27 est :`,
            choix: [r`une modalité de la variable Q4, pour l'observation n° 12`, r`une observation : la réponse du répondant n° 12 à Q4`, r`une variable : la valeur de Q4 pour le répondant n° 12`], bonne: 0,
            pourquoi: [r`La colonne est la variable (Q4), la ligne est l'observation (le répondant n° 12) ; la valeur prise par la variable pour ce répondant est une modalité.`,
              r`Tentant, car c'est la réponse d'une personne. Mais l'observation, c'est toute la ligne : la série de réponses du répondant à toutes les questions.`,
              r`La variable, c'est la question Q4, donc toute la colonne. Une seule cellule n'est pas une variable.`] } },
      ],
      formules: [
        { titre: 'Variable', quand: r`Concept d'intérêt qui est mesuré et quantifié dans un questionnaire. Une variable = une question du questionnaire.`, mots: 'variable définition question concept' },
        { titre: 'Modalités', quand: r`Les différentes réponses obtenues pour chaque variable (les différentes valeurs prises par la variable).`, mots: 'modalité valeur réponse' },
        { titre: 'Observation', quand: r`La série de modalités donnée par un individu (oui, bleu, 27, femme, …).`, mots: 'observation individu ligne' },
        { titre: 'Base de données', quand: r`L'ensemble des observations.`, mots: 'base de données observations' },
        { titre: r`Les étapes de l'analyse des données`, quand: r`1. Vérifier et préparer la base de données. 2. Analyses univariées. 3. Analyses bivariées (ou multivariées). 4. Rédiger le rapport.`, mots: 'étapes analyse univariée bivariée multivariée rapport' },
        { titre: 'Univariée, bivariée, multivariée', quand: r`Univariée : décrire la base, première idée des résultats, tableaux et graphiques. Bivariée : liens entre deux variables. Multivariée : liens entre plusieurs variables.`, mots: 'univariée bivariée multivariée liens' },
      ],
      cartes: [
        { recto: r`Définition d'une variable ?`, verso: r`Un concept d'intérêt qui est mesuré et quantifié dans un questionnaire. Une variable = une question.` },
        { recto: r`Qu'est-ce qu'une modalité ?`, verso: r`Une des différentes réponses obtenues pour une variable.` },
        { recto: r`Qu'est-ce qu'une observation ?`, verso: r`La série de réponses (modalités) d'un individu. L'ensemble des observations constitue la base de données.` },
        { recto: r`Les quatre étapes de l'analyse des données ?`, verso: r`Vérifier et préparer la base, analyses univariées, analyses bivariées (ou multivariées), rédiger le rapport.` },
        { recto: r`À quoi servent les analyses bivariées ?`, verso: r`À comprendre les liens entre deux variables (plusieurs variables : multivariées).` },
        { recto: r`Cite les six familles d'exemples de variables du cours.`, verso: r`Données démographiques, traits de personnalité, attitudes, intentions, satisfaction, perceptions.` },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'mesure', nom: 'Mesure et mise à l\'échelle',
      etapes: [
        { titre: 'Le problème : des réponses en mots',
          texte: r`<p class="idee">Un client répond « Very Satisfied! ». C'est un mot, pas un chiffre. Or les statistiques travaillent sur des nombres.</p>
            <p>Le cours pose la question ainsi : <b>comment utiliser les statistiques pour analyser des données souvent exprimées en mots ?</b></p>
            <p>La réponse tient en deux notions : la <b>mesure</b> et la <b>mise à l'échelle</b>.</p>` },
        { titre: 'La mesure',
          texte: r`<div class="regle"><b>La mesure</b> consiste à attribuer des nombres aux caractéristiques d'objets, d'événements et de phénomènes selon certaines règles préétablies.</div>
            <p>Elle a deux intérêts :</p>
            <ul><li>elle <b>permet l'analyse statistique</b> ;</li><li>elle <b>facilite la communication</b>.</li></ul>
            <p class="note">La diapositive 12 montre seulement des instruments, sans texte : mètre ruban, pied à coulisse, balance, thermomètre, rapporteur, verre doseur. L'idée à en tirer : chaque instrument attribue un nombre à une caractéristique selon une règle fixée à l'avance. Un questionnaire fait la même chose avec une opinion.</p>` },
        { titre: 'La mise à l\'échelle (scaling)',
          texte: r`<div class="regle"><b>La mise à l'échelle (scaling)</b> est le processus qui consiste à créer un continuum sur lequel les objets mesurés sont positionnés : elle transforme des « mots » en nombres.</div>
            <p>Exemple de la diapositive : « I believe this product was a good value », avec les réponses Strongly Disagree, Disagree, Neutral, Agree, Strongly Agree. Les cinq réponses forment le continuum.</p>
            <p class="idee">La mise à l'échelle débouche sur la définition de l'<b>échelle de mesure</b> d'une variable.</p>`,
          visuel: { type: 'schema', forme: 'etapes', titre: 'Du mot au nombre', items: [
            { nom: 'Une caractéristique', detail: r`Ce qu'on veut mesurer. Ici : l'opinion du client sur le rapport qualité-prix du produit.` },
            { nom: 'Un continuum', detail: r`De Strongly Disagree à Strongly Agree : chaque répondant se place sur cette ligne.` },
            { nom: r`Une règle d'attribution`, detail: r`On fixe à l'avance quel nombre correspond à quelle réponse. Exemple de règle (les nombres ne sont pas écrits sur cette diapositive) : 1 pour Strongly Disagree, jusqu'à 5 pour Strongly Agree.` },
            { nom: 'Un nombre dans la base', detail: r`La réponse en mots est devenue un nombre qu'Excel peut analyser.` },
          ] } },
        { titre: r`Des règles d'attribution précises`,
          texte: r`<div class="regle">Vous devez préciser les règles d'attribution des nombres, de sorte qu'il existe une correspondance entre le nombre et la caractéristique mesurée.</div>
            <p>Autrement dit : quand tu lis un 4 dans la base de données, tu dois savoir exactement quelle réponse il représente.</p>
            <div class="piege"><b>Piège.</b> Mesure et mise à l'échelle ne sont pas synonymes. La <b>mesure</b> attribue des nombres selon des règles. La <b>mise à l'échelle</b> crée le continuum sur lequel on positionne les objets mesurés.</div>` },
        { titre: 'Deux grandes catégories de variables',
          texte: r`<p class="idee">Tout part d'une seule question : la réponse est-elle un nombre ?</p>
            <div class="piege"><b>Piège.</b> « Quel est votre niveau d'études le plus élevé ? » est rangé par le cours dans les variables <b>qualitatives</b> : la réponse est une catégorie (licence, master…), pas un nombre.</div>`,
          visuel: { type: 'schema', forme: 'colonnes', titre: 'Échelle de mesure des variables', items: [
            { nom: 'Variable catégorielle / qualitative', points: [r`Les réponses à la question (modalités) ne sont <b>pas</b> des nombres`, r`Quelle est la marque de votre voiture ?`, r`Quel est votre lieu de résidence ?`, r`Quel est votre niveau d'études le plus élevé ?`, r`Deux échelles : <b>nominale</b> et <b>ordinale</b>`] },
            { nom: 'Variable quantitative', points: [r`La réponse à la question (modalité) est un <b>nombre</b>`, r`Quel âge avez-vous ?`, r`Combien avez-vous payé votre voiture ?`, r`Combien d'enfants avez-vous ? Combien de pièces compte votre appartement ?`, r`Deux échelles : <b>d'intervalle</b> et <b>de rapport</b>`] },
          ] } },
        { titre: 'Quatre échelles de mesure',
          texte: r`<p>Les quatre échelles vont de la plus élémentaire (nominale) à la plus riche (rapport). Chacune ajoute une propriété à la précédente.</p>
            <p class="note">Moyen mnémotechnique (hors diapositives) : <b>N-O-I-R</b>, pour Nominale, Ordinale, Intervalle, Rapport.</p>`,
          visuel: { type: 'schema', forme: 'pyramide', titre: 'De la plus riche (sommet) à la plus élémentaire (base)', choisi: 3, items: [
            { nom: 'Rapport', detail: r`Quantitative. Toutes les caractéristiques de l'échelle d'intervalle et, de plus, un point zéro absolu (= absence de la caractéristique).` },
            { nom: 'Intervalle', detail: r`Quantitative. Des distances numériquement égales sur l'échelle représentent des distances égales dans les caractéristiques mesurées. Pas de véritable point zéro.` },
            { nom: 'Ordinale', detail: r`Qualitative. Les nombres indiquent le degré de possession d'une caractéristique : un ordre significatif, sans distance connue entre les rangs.` },
            { nom: 'Nominale', detail: r`Qualitative. Les nombres servent uniquement d'étiquettes pour les catégories. Forme de mesure la plus élémentaire.` },
          ] } },
        { titre: 'À toi',
          question: { enonce: r`« Créer un continuum sur lequel les objets mesurés sont positionnés » définit :`, choix: ['la mesure', r`l'analyse de contenu`, r`la mise à l'échelle (scaling)`], bonne: 2,
            pourquoi: [r`La mesure consiste à attribuer des nombres aux caractéristiques selon des règles préétablies. Le continuum, c'est la mise à l'échelle.`,
              r`L'analyse de contenu classe les réponses aux questions ouvertes en catégories. Elle relève du codage.`,
              r`C'est la définition du cours : la mise à l'échelle transforme des « mots » en nombres.`] } },
      ],
      formules: [
        { titre: 'La mesure', quand: r`Attribuer des nombres aux caractéristiques d'objets, d'événements et de phénomènes selon certaines règles préétablies. Elle permet l'analyse statistique et facilite la communication.`, mots: 'mesure nombres règles' },
        { titre: r`La mise à l'échelle (scaling)`, quand: r`Processus qui consiste à créer un continuum sur lequel les objets mesurés sont positionnés : elle transforme des « mots » en nombres.`, mots: 'scaling échelle continuum mots nombres' },
        { titre: r`Règles d'attribution`, quand: r`Il faut les préciser, de sorte qu'il existe une correspondance entre le nombre et la caractéristique mesurée.`, mots: 'règles correspondance nombre caractéristique' },
        { titre: 'Variable qualitative (catégorielle)', quand: r`Les réponses à la question (modalités) ne sont pas des nombres. Échelles : nominale, ordinale.`, mots: 'qualitative catégorielle nominale ordinale' },
        { titre: 'Variable quantitative', quand: r`La réponse à la question (modalité) est un nombre. Échelles : d'intervalle, de rapport.`, mots: 'quantitative intervalle rapport nombre' },
      ],
      cartes: [
        { recto: r`Définition de la mesure ?`, verso: r`Attribuer des nombres aux caractéristiques d'objets, d'événements et de phénomènes selon certaines règles préétablies.` },
        { recto: r`Les deux intérêts de la mesure ?`, verso: r`Elle permet l'analyse statistique et elle facilite la communication.` },
        { recto: r`Définition de la mise à l'échelle (scaling) ?`, verso: r`Le processus qui crée un continuum sur lequel les objets mesurés sont positionnés. Elle transforme des « mots » en nombres.` },
        { recto: r`Quand une variable est-elle qualitative ?`, verso: r`Quand les réponses (modalités) ne sont pas des nombres. Échelles nominale et ordinale.` },
        { recto: r`Quand une variable est-elle quantitative ?`, verso: r`Quand la réponse (modalité) est un nombre. Échelles d'intervalle et de rapport.` },
        { recto: r`Les quatre échelles de mesure, de la plus élémentaire à la plus riche ?`, verso: r`Nominale, ordinale, intervalle, rapport.` },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'qualitatives', nom: 'Échelles nominale et ordinale',
      etapes: [
        { titre: 'Nominale : le nombre est une étiquette',
          texte: r`<div class="regle"><b>Nominale :</b> les nombres servent uniquement d'étiquettes pour les catégories.</div>
            <ul><li>Forme de mesure la plus élémentaire.</li>
            <li>Classe les observations en catégories selon leurs différences (sexe, pays d'origine, origine ethnique).</li>
            <li>Les catégories doivent être mutuellement exclusives et exhaustives.</li>
            <li>Faible pouvoir explicatif.</li></ul>
            <p>Exemples des diapositives : « Where was Neslei founded? » (Ohio, Oregon, Illinois) et « Please indicate your gender » (Male, Female).</p>` },
        { titre: 'Mutuellement exclusives et exhaustives',
          texte: r`<p class="idee">Deux mots à savoir écrire, et à savoir expliquer.</p>
            <p class="note">Les diapositives donnent les deux termes sans les définir. L'explication ci-dessous est leur sens habituel.</p>`,
          visuel: { type: 'schema', forme: 'colonnes', items: [
            { nom: 'Mutuellement exclusives', points: [r`Une personne ne peut entrer que dans <b>une seule</b> catégorie`, r`Les catégories ne se chevauchent pas`] },
            { nom: 'Exhaustives', points: [r`<b>Chaque</b> personne trouve une catégorie qui lui correspond`, r`Aucune réponse possible n'est oubliée`] },
          ] } },
        { titre: 'Le codage automatique de Qualtrics',
          texte: r`<div class="regle">Qualtrics attribue automatiquement des nombres à chaque modalité des questions utilisant des échelles nominales. Les nombres sont définis par l'ordre des réponses dans le questionnaire.</div>
            <table><tr><th>Question</th><th>Codes dans la base</th></tr>
            <tr><td>Where was Neslei founded?</td><td>Ohio = 1, Oregon = 2, Illinois = 3</td></tr>
            <tr><td>Please indicate your gender</td><td>Male = 0, Female = 1</td></tr></table>
            <div class="piege"><b>Piège.</b> Oregon = 2 ne veut pas dire « deux fois Ohio ». Le nombre est une simple étiquette : calculer une moyenne de ces codes n'a aucun sens. La diapositive ne l'écrit pas en toutes lettres, mais sa liste de statistiques pour l'échelle nominale s'arrête à fréquences, pourcentages et chi-carré : la moyenne n'y figure pas.</div>` },
        { titre: 'Ordinale : un ordre, mais pas de distance',
          texte: r`<div class="regle"><b>Ordinale :</b> des nombres sont attribués aux objets pour indiquer le degré de possession d'une caractéristique.</div>
            <ul><li>Classe les observations selon un <b>ordre significatif</b>, par exemple du plus petit au plus grand, ou du premier au dernier.</li>
            <li>Rien n'est précisé quant à la distance entre deux rangs.</li>
            <li>Les catégories sont mutuellement exclusives, exhaustives et ordonnées.</li>
            <li>L'étendue des catégories peut être arbitraire.</li></ul>
            <p class="note">On sait qu'un master est « plus » qu'une licence. On ne sait pas de combien.</p>`,
          visuel: { type: 'schema', forme: 'etapes', titre: 'Your highest level of education is:', items: [
            { nom: 'High School', detail: r`Code 1 : le niveau d'études le plus bas de la liste.` },
            { nom: 'Bachelor Degree', detail: r`Code 2.` },
            { nom: 'Master Degree', detail: r`Code 3.` },
            { nom: 'PhD', detail: r`Code 4 : le niveau le plus élevé. Les nombres suivent un ordre significatif, du plus bas (= 1) au plus élevé (= 4).` },
          ] } },
        { titre: 'Nominale ou ordinale : comparer',
          texte: r`<p class="idee">Le test : peut-on ranger les réponses dans un ordre qui a du sens ? Si oui, ordinale. Sinon, nominale.</p>
            <p>Les deux échelles autorisent les mêmes statistiques : <b>fréquences, pourcentages, chi-carré</b>.</p>`,
          visuel: { type: 'schema', forme: 'colonnes', items: [
            { nom: 'Nominale', points: [r`Les nombres sont de simples <b>étiquettes</b>`, r`Catégories mutuellement exclusives et exhaustives`, r`Exemples : sexe, pays d'origine, origine ethnique`, r`Statistiques : fréquences, pourcentages, chi-carré`] },
            { nom: 'Ordinale', points: [r`Les nombres indiquent le <b>degré de possession</b> d'une caractéristique`, r`Catégories mutuellement exclusives, exhaustives et <b>ordonnées</b>`, r`Exemple : niveau d'études, de High School (1) à PhD (4)`, r`Statistiques : fréquences, pourcentages, chi-carré`] },
          ] } },
        { titre: 'À toi',
          question: { enonce: r`Dans une enquête, Q7 demande : « Combien de temps mettez-vous pour vous rendre au travail ? » avec les réponses « Moins de 15 minutes », « 15 à 30 minutes », « 31 à 45 minutes »… jusqu'à « Plus de 90 minutes ». L'échelle de mesure est :`, choix: ['ordinale', 'nominale', 'de rapport'], bonne: 0,
            pourquoi: [r`Les réponses sont des catégories rangées dans un ordre significatif, du trajet le plus court au plus long. On ne connaît pas la durée exacte : c'est une échelle ordinale.`,
              r`Nominale voudrait dire que les catégories n'ont aucun ordre. Ici « 15 à 30 minutes » vient clairement avant « 31 à 45 minutes ».`,
              r`Ce serait une échelle de rapport si le répondant écrivait sa durée exacte en minutes. En tranches, la réponse n'est plus un nombre mais une catégorie ordonnée.`] } },
      ],
      formules: [
        { titre: 'Échelle nominale', quand: r`Les nombres servent uniquement d'étiquettes pour les catégories. Forme de mesure la plus élémentaire, faible pouvoir explicatif. Exemples : sexe, pays d'origine, origine ethnique.`, mots: 'nominale étiquette catégories qualitative' },
        { titre: 'Échelle ordinale', quand: r`Des nombres sont attribués aux objets pour indiquer le degré de possession d'une caractéristique. Ordre significatif, mais rien n'est précisé quant à la distance entre deux rangs.`, mots: 'ordinale ordre rang degré qualitative' },
        { titre: 'Catégories', quand: r`Nominale : mutuellement exclusives et exhaustives. Ordinale : mutuellement exclusives, exhaustives et ordonnées.`, mots: 'exclusives exhaustives ordonnées catégories' },
        { titre: 'Statistiques des échelles qualitatives', quand: r`Nominale et ordinale : fréquences, pourcentages, chi-carré.`, mots: 'statistiques fréquences pourcentages chi-carré' },
      ],
      cartes: [
        { recto: r`À quoi servent les nombres sur une échelle nominale ?`, verso: r`Uniquement d'étiquettes pour les catégories.` },
        { recto: r`Définition de l'échelle ordinale ?`, verso: r`Des nombres sont attribués aux objets pour indiquer le degré de possession d'une caractéristique. Ordre significatif, distance inconnue.` },
        { recto: r`Quelles statistiques pour une variable nominale ou ordinale ?`, verso: r`Fréquences, pourcentages, chi-carré.` },
        { recto: r`Comment Qualtrics choisit-il les nombres des modalités ?`, verso: r`Automatiquement, selon l'ordre des réponses dans le questionnaire.` },
        { recto: r`Niveau d'études (High School, Bachelor, Master, PhD) : quelle échelle ?`, verso: r`Ordinale : codes 1 à 4, du niveau le plus bas au plus élevé.` },
        { recto: r`Quelles conditions pour les catégories d'une échelle nominale ?`, verso: r`Mutuellement exclusives et exhaustives.` },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'quantitatives', nom: 'Échelles d\'intervalle et de rapport',
      etapes: [
        { titre: 'Intervalle : des écarts égaux',
          texte: r`<div class="regle"><b>Intervalle :</b> les nombres sont utilisés pour évaluer les objets de telle sorte que des distances numériquement égales sur l'échelle représentent des distances égales dans les caractéristiques mesurées.</div>
            <ul><li>La distance entre les descripteurs est connue.</li>
            <li>Le type de mesure le plus flexible à utiliser.</li>
            <li>Mutuellement exclusives, exhaustives et ordonnées.</li>
            <li><b>Absence d'un véritable point zéro.</b></li></ul>
            <p class="note">En clair : l'écart entre 2 et 3 vaut l'écart entre 5 et 6. C'est ce qui manquait à l'échelle ordinale.</p>` },
        { titre: 'Pas de vrai zéro : le thermomètre',
          texte: r`<p>La diapositive illustre l'échelle d'intervalle par un <b>thermomètre</b>.</p>
            <p class="idee">Sur un thermomètre, les écarts sont égaux, mais le zéro ne veut pas dire « absence de température ».</p>
            <p class="note">Explication de cette image (elle n'est pas écrite sur la diapositive) : entre 10 °C et 20 °C il y a le même écart qu'entre 20 °C et 30 °C. Mais 0 °C est un point choisi par convention, pas une absence de chaleur. On ne peut donc pas dire que 20 °C est « deux fois plus chaud » que 10 °C.</p>` },
        { titre: 'Rapport : un zéro absolu',
          texte: r`<div class="regle"><b>Rapport :</b> elle possède toutes les caractéristiques de l'échelle précédente et, de plus, un <b>point zéro absolu</b> (= absence de la caractéristique).</div>
            <p>Les nombres attribués aux réponses sont des nombres réels, et non des symboles représentant une idée telle que « beaucoup ».</p>
            <p>Les images de la diapositive : la taille d'une personne, le poids en kg sur une balance, des parts de marché.</p>
            <p class="note">Zéro kilo, zéro enfant, zéro euro : la caractéristique est absente. On peut donc dire « deux fois plus ».</p>`,
          visuel: { type: 'schema', forme: 'colonnes', items: [
            { nom: 'Intervalle', points: [r`Distances égales sur l'échelle`, r`<b>Absence</b> d'un véritable point zéro`, r`Image du cours : le thermomètre`, r`Le type de mesure le plus flexible à utiliser`] },
            { nom: 'Rapport', points: [r`Tout ce qu'a l'échelle d'intervalle`, r`Plus un <b>point zéro absolu</b> (= absence de la caractéristique)`, r`Images du cours : taille, poids en kg, parts de marché`, r`Les nombres sont des nombres réels`] },
          ] } },
        { titre: 'Ce que chaque échelle autorise comme statistiques',
          texte: r`<p class="idee">Plus l'échelle est riche, plus la liste des statistiques possibles s'allonge. Clique sur chaque échelle.</p>
            <div class="piege"><b>Piège.</b> Les <b>moyennes et écarts-types</b> n'apparaissent qu'à partir de l'échelle d'intervalle. Pour une variable nominale ou ordinale, le cours liste seulement fréquences, pourcentages et chi-carré.</div>`,
          visuel: { type: 'schema', forme: 'etapes', titre: 'Statistiques listées par le cours', choisi: 2, items: [
            { nom: 'Nominale', detail: r`Fréquences, pourcentages, chi-carré.` },
            { nom: 'Ordinale', detail: r`Fréquences, pourcentages, chi-carré.` },
            { nom: 'Intervalle', detail: r`Fréquences et pourcentages, chi-carré, moyennes et écarts-types, corrélation et régression, analyse de variance.` },
            { nom: 'Rapport', detail: r`Fréquences et pourcentages, chi-carré, moyennes et écarts-types, corrélation et régression, analyse de variance, analyses plus sophistiquées.` },
          ] } },
        { titre: r`Reconnaître l'échelle en deux questions`,
          texte: r`<p class="note">Méthode de révision, construite à partir des définitions du cours.</p>
            <ol><li><b>La réponse est-elle un nombre ?</b> Non : variable qualitative. Oui : variable quantitative.</li>
            <li>Si elle est <b>qualitative</b> : les catégories ont-elles un ordre significatif ? Non : <b>nominale</b>. Oui : <b>ordinale</b>.</li>
            <li>Si elle est <b>quantitative</b> : y a-t-il un zéro absolu, qui veut dire « absence » ? Non : <b>intervalle</b>. Oui : <b>rapport</b>.</li></ol>
            <p>Exemple : « À combien de kilomètres habitez-vous de votre lieu de travail ? » La réponse est un nombre, et 0 km veut dire aucune distance : échelle de rapport.</p>`,
          visuel: { type: 'schema', forme: 'matrice', axes: ['À droite : une propriété en plus', 'En haut : qualitative. En bas : quantitative'], items: [
            { nom: 'Nominale', detail: r`Qualitative, sans ordre. Les nombres sont des étiquettes. Exemple : pays d'origine.` },
            { nom: 'Ordinale', detail: r`Qualitative, avec un ordre significatif. Exemple : niveau d'études.` },
            { nom: 'Intervalle', detail: r`Quantitative, sans véritable point zéro. Image du cours : le thermomètre.` },
            { nom: 'Rapport', detail: r`Quantitative, avec un point zéro absolu. Exemples : poids en kg, taille, âge.` },
          ] } },
        { titre: 'À toi',
          question: { enonce: r`Une température passe de 10 °C à 20 °C ; un trajet passe de 10 km à 20 km. Dans quel cas peut-on dire « deux fois plus » ?`,
            choix: [r`Seulement pour le trajet : l'échelle de rapport a un zéro absolu, l'échelle des °C n'en a pas`, r`Dans les deux cas : les distances entre les valeurs sont égales sur les deux échelles`, r`Seulement pour la température, car le thermomètre illustre l'échelle d'intervalle`], bonne: 0,
            pourquoi: [r`Un rapport (« deux fois plus ») n'a de sens qu'avec un vrai zéro : 0 km = absence de distance. 0 °C n'est pas une absence de température.`,
              r`Les distances égales, c'est la propriété de l'intervalle, que partagent les deux échelles. Elle permet de comparer des écarts, pas des rapports.`,
              r`C'est l'inverse : le thermomètre illustre l'intervalle justement parce qu'il n'a pas de zéro absolu.`] } },
      ],
      formules: [
        { titre: r`Échelle d'intervalle`, quand: r`Des distances numériquement égales sur l'échelle représentent des distances égales dans les caractéristiques mesurées. Absence d'un véritable point zéro. Le type de mesure le plus flexible.`, mots: 'intervalle distances égales zéro thermomètre quantitative' },
        { titre: 'Échelle de rapport', quand: r`Toutes les caractéristiques de l'échelle d'intervalle et, de plus, un point zéro absolu (= absence de la caractéristique). Les nombres sont des nombres réels.`, mots: 'rapport zéro absolu quantitative' },
        { titre: r`Statistiques à partir de l'intervalle`, quand: r`Fréquences et pourcentages, chi-carré, moyennes et écarts-types, corrélation et régression, analyse de variance. Rapport : en plus, analyses plus sophistiquées.`, mots: 'statistiques moyenne écart-type corrélation régression variance' },
        { titre: 'Les quatre échelles', quand: r`Qualitatives : nominale (étiquettes), ordinale (ordre). Quantitatives : intervalle (distances égales, pas de vrai zéro), rapport (zéro absolu).`, mots: 'nominale ordinale intervalle rapport résumé' },
      ],
      cartes: [
        { recto: r`Définition de l'échelle d'intervalle ?`, verso: r`Des distances numériquement égales sur l'échelle représentent des distances égales dans les caractéristiques mesurées. Pas de véritable point zéro.` },
        { recto: r`Qu'ajoute l'échelle de rapport ?`, verso: r`Un point zéro absolu, qui signifie l'absence de la caractéristique.` },
        { recto: r`Quelle image illustre l'échelle d'intervalle dans le cours ?`, verso: r`Le thermomètre.` },
        { recto: r`À partir de quelle échelle peut-on calculer moyennes et écarts-types ?`, verso: r`À partir de l'échelle d'intervalle (donc intervalle et rapport).` },
        { recto: r`Quelles statistiques figurent dans la liste de chacune des quatre échelles ?`, verso: r`Les fréquences, les pourcentages et le chi-carré.` },
        { recto: r`Poids en kg : quelle échelle ?`, verso: r`De rapport : zéro kilo veut dire absence de poids.` },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'likert', nom: 'Likert, types de question et transformation',
      etapes: [
        { titre: r`Le cas particulier de l'échelle de Likert`,
          texte: r`<p>Exemple de la diapositive : « Victory Edge is a company that most other people trust », à noter de 1 (= « I strongly disagree ») à 7 (= « I strongly agree »).</p>
            <p class="idee">De quel type de variable s'agit-il ? Qualitative ou quantitative ?</p>
            <p>La question est piégeuse. Les réponses sont des degrés d'accord rangés dans un ordre : cela ressemble à de l'ordinal. Mais on veut pouvoir calculer une moyenne.</p>` },
        { titre: 'La règle du cours',
          texte: r`<div class="regle">Bien qu'elles soient par nature des variables ordinales qualitatives, en sciences sociales les échelles de Likert sont traitées comme des <b>variables d'intervalle</b>.</div>
            <p class="idee">Dans ce cours, vous utiliserez les échelles de Likert et le <b>différentiel sémantique</b> comme variables d'intervalle.</p>
            <div class="piege"><b>Piège.</b> À l'examen, Likert = <b>intervalle</b> (donc quantitative), pas ordinale. Tu peux préciser « ordinale par nature, mais traitée comme d'intervalle ».</div>`,
          visuel: { type: 'schema', forme: 'colonnes', items: [
            { nom: 'Par nature', points: [r`Variable <b>ordinale qualitative</b>`, r`Des degrés d'accord rangés dans un ordre`] },
            { nom: 'Dans ce cours', points: [r`Variable <b>d'intervalle</b>`, r`Vaut pour l'échelle de Likert et pour le différentiel sémantique`, r`On peut donc calculer moyennes et écarts-types`] },
          ] } },
        { titre: 'À chaque type de question son échelle',
          texte: r`<p>Ce tableau du cours est à connaître par cœur.</p>
            <table><tr><th>Type de question</th><th>Échelle</th></tr>
            <tr><td>Question ouverte</td><td>Nominale ou de rapport</td></tr>
            <tr><td>Question dichotomique</td><td>Nominale</td></tr>
            <tr><td>Question à choix multiples</td><td>Nominale/ordinale</td></tr>
            <tr><td>Échelle de Likert</td><td>Échelle d'intervalle</td></tr>
            <tr><td>Échelle de différentiel sémantique</td><td>Échelle d'intervalle</td></tr>
            <tr><td>Question à évaluation continue</td><td>Échelle d'intervalle/de rapport</td></tr></table>
            <p class="note">Pour départager quand il y a deux possibilités, reviens aux définitions. Question ouverte : la réponse est un nombre (âge) ou des mots (une marque) ? Choix multiples : les réponses ont-elles un ordre ?</p>` },
        { titre: 'Appliquer le tableau à un vrai questionnaire',
          texte: r`<p>C'est exactement la partie A de la Remise 4 : pour chaque question de l'enquête de satisfaction professionnelle, donner le <b>type de question</b> et l'<b>échelle de mesure</b>.</p>
            <table><tr><th>Question</th><th>Type</th><th>Échelle</th></tr>
            <tr><td>Q1. Quel âge avez-vous ? ___ ans</td><td>Ouverte</td><td>De rapport</td></tr>
            <tr><td>Q2. Quel est votre genre ?</td><td>Choix multiples</td><td>Nominale</td></tr>
            <tr><td>Q3. Niveau d'études le plus élevé</td><td>Choix multiples</td><td>Ordinale</td></tr>
            <tr><td>Q6. Distance domicile-travail : ___ km</td><td>Ouverte</td><td>De rapport</td></tr>
            <tr><td>Q8. Utilisez-vous le stationnement ? Oui / Non</td><td>Dichotomique</td><td>Nominale</td></tr>
            <tr><td>Q11. Accord de 1 à 7 avec trois affirmations</td><td>Échelle de Likert</td><td>D'intervalle</td></tr></table>
            <div class="piege"><b>Piège.</b> La consigne du prof : « soyez précis ! Qualitatif et quantitatif ne suffisent pas ». Il faut écrire nominale, ordinale, d'intervalle ou de rapport.</div>
            <p class="note">Le corrigé de la Remise 4 n'est pas dans les documents. Ce classement applique le tableau et les définitions du cours.</p>` },
        { titre: 'Du quantitatif au qualitatif',
          texte: r`<div class="regle">Les variables quantitatives peuvent toujours être transformées en variables qualitatives en créant des sous-groupes de valeurs.</div>
            <p>Exemple : le nombre de jours à Lyon. Cette variable quantitative va de 0 à l'infini. On peut créer trois groupes de valeurs.</p>`,
          visuel: { type: 'schema', forme: 'etapes', titre: 'Nombre de jours à Lyon, transformé en catégories', items: [
            { nom: 'Peu de jours', detail: r`De 0 à 4 jours.` },
            { nom: 'Quelques jours', detail: r`De 5 à 7 jours.` },
            { nom: 'Plusieurs jours', detail: r`Plus de 7 jours.` },
          ] } },
        { titre: 'Un sens unique',
          texte: r`<p class="idee">On peut aller du quantitatif vers le qualitatif. Jamais dans l'autre sens.</p>
            <ul><li>Dans la mesure du possible, privilégiez les questions sous forme de variables quantitatives, et transformez-les si nécessaire en variables catégorielles.</li>
            <li>Les variables quantitatives permettent de réaliser <b>davantage d'analyses statistiques</b>.</li></ul>
            <div class="piege"><b>Piège.</b> MAIS il n'est pas possible de transformer une variable qualitative en variable quantitative. Si tu demandes l'âge en tranches, tu ne retrouveras jamais l'âge exact.</div>` },
        { titre: 'À toi',
          question: { enonce: r`Q11 : trois affirmations notées de 1 (fortement en désaccord) à 7 (fortement d'accord). Ton binôme refuse de calculer la moyenne « parce qu'une Likert est ordinale ». Que lui réponds-tu, d'après le cours ?`,
            choix: [r`Elle est ordinale par nature, mais le cours la traite comme d'intervalle : la moyenne est permise`, r`Il a raison : une Likert est ordinale, on se limite aux fréquences, aux pourcentages et au chi-carré`, r`La moyenne est permise parce qu'une Likert est une échelle de rapport : 1 à 7 sont de vrais nombres`], bonne: 0,
            pourquoi: [r`C'est exactement la position du cours : ordinale qualitative par nature, traitée comme d'intervalle, donc moyennes et écarts-types possibles.`,
              r`Ce serait vrai pour une vraie échelle ordinale (niveau d'études). La Likert est l'exception que fait le cours.`,
              r`La Likert n'a pas de zéro absolu : au mieux, elle est traitée comme d'intervalle, jamais comme de rapport.`] } },
      ],
      formules: [
        { titre: 'Likert et différentiel sémantique', quand: r`Par nature ordinales qualitatives, mais traitées comme des variables d'intervalle en sciences sociales et dans ce cours.`, mots: 'likert différentiel sémantique intervalle ordinale' },
        { titre: 'Question ouverte', quand: r`Échelle nominale ou de rapport.`, mots: 'question ouverte nominale rapport' },
        { titre: 'Question dichotomique et choix multiples', quand: r`Dichotomique : nominale. Choix multiples : nominale/ordinale.`, mots: 'dichotomique choix multiples nominale ordinale' },
        { titre: 'Question à évaluation continue', quand: r`Échelle d'intervalle/de rapport.`, mots: 'évaluation continue intervalle rapport' },
        { titre: 'Transformer une variable', quand: r`Quantitative vers qualitative : toujours possible, en créant des sous-groupes de valeurs. Qualitative vers quantitative : impossible.`, mots: 'transformer quantitative qualitative sous-groupes' },
        { titre: 'Conseil de rédaction', quand: r`Privilégier les questions sous forme de variables quantitatives : elles permettent davantage d'analyses statistiques.`, mots: 'privilégier quantitative analyses' },
      ],
      cartes: [
        { recto: r`Échelle de Likert : quelle échelle de mesure dans ce cours ?`, verso: r`D'intervalle (bien qu'ordinale qualitative par nature).` },
        { recto: r`Question dichotomique : quelle échelle ?`, verso: r`Nominale.` },
        { recto: r`Question ouverte : quelle échelle ?`, verso: r`Nominale ou de rapport.` },
        { recto: r`Question à choix multiples : quelle échelle ?`, verso: r`Nominale/ordinale.` },
        { recto: r`Peut-on transformer une variable qualitative en variable quantitative ?`, verso: r`Non. Seul le sens quantitative vers qualitative est possible, en créant des sous-groupes de valeurs.` },
        { recto: r`Les trois groupes de l'exemple « jours à Lyon » ?`, verso: r`Peu de jours : 0 à 4. Quelques jours : 5 à 7. Plusieurs jours : plus de 7.` },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'base', nom: 'La base de données',
      etapes: [
        { titre: 'La base de données est une matrice',
          texte: r`<div class="regle">L'ensemble des réponses recueillies auprès de toutes les personnes interrogées constitue la <b>base de données</b>. C'est une <b>matrice</b> où les lignes représentent les observations et les colonnes les variables.</div>
            <p class="note">Une matrice, c'est simplement un tableau à lignes et à colonnes, comme une feuille Excel.</p>`,
          visuel: { type: 'schema', forme: 'colonnes', items: [
            { nom: 'Une ligne', points: [r`= une <b>observation</b>`, r`Les réponses d'<b>une</b> personne`, r`Nombre de lignes = taille de l'échantillon`] },
            { nom: 'Une colonne', points: [r`= une <b>variable</b>`, r`Les réponses de <b>toutes</b> les personnes de l'échantillon pour une question donnée`, r`Nombre de colonnes = nombre de variables`] },
          ] } },
        { titre: 'Lire la matrice',
          texte: r`<p>Voici trois lignes de la base utilisée en cours (quatre de ses variables). La première ligne contient les noms des variables.</p>
            <table><tr><th>AGE</th><th>gender</th><th>nationality</th><th>Attention Check</th></tr>
            <tr><td>47</td><td>2</td><td>welsh</td><td>1</td></tr>
            <tr><td>35</td><td>1</td><td>Italian</td><td>1</td></tr>
            <tr><td>44</td><td>1</td><td>British</td><td>1</td></tr></table>
            <ul><li>La colonne « gender » en entier est <b>une variable</b>.</li>
            <li>La ligne « 47, 2, welsh, 1 » fait partie d'<b>une observation</b> : les réponses d'un même client.</li></ul>` },
        { titre: 'Combien de cellules : k * j',
          texte: r`<div class="regle">La matrice comporte <b>k * j cellules</b>, où k = nombre de colonnes, c'est-à-dire le <b>nombre de variables</b>, et j = nombre de lignes, c'est-à-dire la <b>taille de l'échantillon</b>.</div>
            <p>La base du cours (« L5 Database and Variables Database ») contient des données collectées via une enquête administrée à des clients après le dépôt d'une réclamation concernant un dysfonctionnement de produit. L'enquête comportait 14 questions (soit 14 variables) et a été complétée par 226 clients.</p>`,
          lignes: [
            [r`On repère k, le nombre de variables (colonnes).`, r`k = 14`],
            [r`On repère j, la taille de l'échantillon (lignes).`, r`j = 226`],
            [r`On multiplie. De tête : $226 \times 10 = 2\,260$ et $226 \times 4 = 904$.`, r`14 \times 226 = 2\,260 + 904 = 3\,164 \text{ cellules}`],
          ] },
        { titre: 'Télécharger la base depuis Qualtrics',
          horsEpreuve: "Qualtrics : hors épreuve, retiens seulement l'idée générale",
          texte: r`<p class="idee">Une fois la collecte de données terminée, tu exportes la base de données de Qualtrics pour l'analyser dans Excel.</p>
            <p class="note">Le chemin des menus ci-dessous ne tombera pas.</p>`,
          visuel: { type: 'schema', forme: 'etapes', titre: 'Exporter une base Excel depuis Qualtrics', items: [
            { nom: '« Analyse des données »', detail: r`Depuis la page d'accueil de votre enquête, cliquez sur « Analyse des données » (onglet Data & Analysis).` },
            { nom: '« Exporter et Importer »', detail: r`Dans les options, cliquez sur Exporter et Importer (Export & Import).` },
            { nom: '« Exporter les données »', detail: r`Sélectionnez « Exporter les données » (Export Data…).` },
            { nom: 'Excel', detail: r`Sélectionnez Excel et laissez les options par défaut.` },
            { nom: 'Télécharger', detail: r`Cliquez sur Télécharger (Download).` },
          ] } },
        { titre: 'Les cinq étapes de préparation',
          texte: r`<p class="idee">Une fois la collecte de données terminée, vous devez effectuer cinq étapes avant d'analyser les données.</p>
            <p>L'ordre est à connaître. Clique sur chaque étape pour lire ce qu'elle recouvre. Les trois notions suivantes les détaillent.</p>`,
          visuel: preparation(0) },
        { titre: 'Excel : les remarques du prof',
          horsEpreuve: "Excel : hors épreuve, retiens seulement l'idée générale",
          texte: r`<ul><li>Les captures d'écran du cours ont été réalisées avec <b>Excel sur Mac</b>. L'apparence des menus peut légèrement différer sur un ordinateur Windows.</li>
            <li>La terminologie affichée dépend de la langue de ton installation Excel et des paramètres linguistiques de ton ordinateur.</li>
            <li>Les commandes et les fonctions sont présentées en <b>anglais</b>. Il est donc recommandé de configurer Excel en anglais.</li>
            <li>Les fonctions, formules et procédures statistiques restent identiques d'une version à l'autre.</li>
            <li>Si tu ne trouves pas une commande, le prof encourage à utiliser des outils basés sur l'IA, avec une requête comme « Où trouver le complément Utilitaire d'analyse dans Excel pour Windows en français ? ».</li></ul>
            <table><tr><th>Anglais</th><th>Français</th><th>Sert à</th></tr>
            <tr><td>COUNTBLANK</td><td>NB.VIDE</td><td>compter les cellules vides</td></tr>
            <tr><td>ROWS</td><td>LIGNES</td><td>compter les lignes d'une plage</td></tr>
            <tr><td>COLUMNS</td><td>COLONNES</td><td>compter les colonnes d'une plage</td></tr>
            <tr><td>AVERAGE</td><td>MOYENNE</td><td>calculer une moyenne</td></tr>
            <tr><td>Find &amp; Select</td><td>Rechercher et Sélectionner</td><td>retrouver une valeur</td></tr>
            <tr><td>Find &amp; Replace</td><td>Rechercher &amp; Remplacer</td><td>recoder une valeur</td></tr></table>` },
        { titre: 'À toi',
          question: { enonce: r`Un questionnaire de 20 questions est rempli par 150 personnes. Que contient la base de données ?`,
            choix: [r`20 colonnes (variables) et 150 lignes (observations), soit 3 000 cellules`, r`150 colonnes (variables) et 20 lignes (observations), soit 3 000 cellules`, r`20 colonnes (variables) et 150 lignes (observations), soit 170 cellules`], bonne: 0,
            pourquoi: [r`Une question = une variable = une colonne ; un répondant = une observation = une ligne. k × j = 20 × 150 = 3 000 cellules.`,
              r`Tu as inversé : les colonnes sont les variables, les lignes sont les observations.`,
              r`Le nombre de cellules est k × j, un produit, pas une somme : 20 × 150 = 3 000.`] } },
      ],
      formules: [
        { titre: 'Base de données', quand: r`L'ensemble des réponses recueillies auprès de toutes les personnes interrogées. Une matrice où les lignes représentent les observations et les colonnes les variables.`, mots: 'base de données matrice lignes colonnes' },
        { tex: r`\text{nombre de cellules} = k \times j`, quand: r`k = nombre de colonnes = nombre de variables. j = nombre de lignes = taille de l'échantillon. Exemple du cours : 14 fois 226 = 3 164 cellules.`, mots: 'cellules k j matrice taille échantillon' },
        { titre: 'Préparation de la base : cinq étapes', quand: r`1. Vérification du questionnaire. 2. Nettoyage des données. 3. Codage. 4. Reformulation des variables et recodage. 5. Sélection de la stratégie d'analyse des données.`, mots: 'préparation étapes vérification nettoyage codage recodage stratégie' },
      ],
      cartes: [
        { recto: r`Dans la base de données, que représente une ligne ?`, verso: r`Une observation : les réponses d'une personne.` },
        { recto: r`Dans la base de données, que représente une colonne ?`, verso: r`Une variable : les réponses de toutes les personnes de l'échantillon pour une question donnée.` },
        { recto: r`Que désignent k et j dans « k * j cellules » ?`, verso: r`k = nombre de colonnes (variables). j = nombre de lignes (taille de l'échantillon).` },
        { recto: r`Les cinq étapes de préparation de la base, dans l'ordre ?`, verso: r`Vérification du questionnaire, nettoyage des données, codage, reformulation des variables et recodage, sélection de la stratégie d'analyse.` },
        { recto: r`La base du cours : combien de variables, combien de clients ?`, verso: r`14 questions (14 variables), 226 clients, soit 3 164 cellules.` },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'manquantes', nom: 'Les données manquantes',
      etapes: [
        { titre: 'Pourquoi une base a des trous',
          texte: r`<p class="idee">Première étape de la préparation : vérifier l'exhaustivité de la base de données, c'est-à-dire voir s'il manque des réponses.</p>
            <p>Les observations peuvent être incomplètes car les participants :</p>
            <ul><li>sautent des questions ;</li><li>ne sont pas en mesure de fournir une réponse ;</li><li>abandonnent le questionnaire avant la fin.</li></ul>
            <div class="regle">Les cellules vides représentent des <b>données manquantes</b>.</div>
            <p>Il est important de les identifier et de déterminer comment les traiter, car elles peuvent <b>biaiser</b> les analyses statistiques réalisées sur le jeu de données.</p>`,
          visuel: preparation(0) },
        { titre: 'Le seuil de 10 %',
          texte: r`<div class="regle">Les données manquantes deviennent particulièrement problématiques lorsqu'elles <b>dépassent 10 % du jeu de données</b>, car elles peuvent compromettre la validité et la fiabilité des résultats.</div>
            <p class="idee">Vous devez donc calculer le pourcentage de données manquantes.</p>
            <p><b>Comment le lire :</b></p>
            <ul><li>en dessous de 10 % : la quantité de données manquantes n'est pas considérée comme problématique ;</li>
            <li>au-dessus de 10 % : la validité et la fiabilité des résultats peuvent être compromises.</li></ul>` },
        { titre: 'Compter les cellules vides : COUNTBLANK',
          horsEpreuve: "Excel : hors épreuve, retiens seulement l'idée générale",
          texte: r`<p class="idee">L'idée : on compte les cellules vides de toute la base, car chaque cellule vide est une valeur manquante. Sur la base du cours, il y en a <b>97</b>.</p>
            <p class="note">Dans Excel, c'est la fonction COUNTBLANK (NB.VIDE en français). Les clics ci-dessous ne tomberont pas.</p>`,
          visuel: { type: 'schema', forme: 'etapes', titre: 'Insérer COUNTBLANK', items: [
            { nom: 'Une cellule vide', detail: r`Sélectionnez une cellule vide en dehors du jeu de données, par exemple Q2.` },
            { nom: 'Le bouton fx', detail: r`Cliquez sur le bouton Fonction (fx) situé à côté de la barre de formule. Un menu Fonction s'ouvre sur le côté droit de la fenêtre Excel.` },
            { nom: 'COUNTBLANK', detail: r`Utilisez la zone de recherche pour trouver COUNTBLANK (NB.VIDE en français), sélectionnez-la, puis cliquez sur Insérer une fonction.` },
            { nom: 'La plage', detail: r`Dans le champ Range (plage en français), saisissez A2:N227 : l'ensemble du jeu de données. Les deux-points (:) séparent la première et la dernière cellule de la plage.` },
            { nom: 'Terminé', detail: r`Excel renvoie le nombre de cellules vides. Dans l'exemple du cours : 97.` },
          ] } },
        { titre: 'Du nombre au pourcentage',
          texte: r`<p class="idee">Ce qui nous intéresse, c'est la <b>proportion</b> de données manquantes, et non simplement le nombre brut de cellules manquantes.</p>
            <div class="regle">Pourcentage de données manquantes = nombre de cellules vides / nombre total de cellules</div>
            <p>Le nombre total de cellules, c'est le nombre de lignes (répondants) multiplié par le nombre de colonnes (variables).</p>`,
          lignes: [
            [r`Nombre total de cellules : 226 répondants (lignes) fois 14 variables (colonnes).`, r`226 \times 14 = 3\,164`],
            [r`On divise le nombre de cellules vides par le nombre total de cellules.`, r`\dfrac{97}{3\,164} \approx 0{,}0307`],
            [r`On l'exprime en pourcentage, puis on le compare au seuil de 10 %.`, r`0{,}0307 = 3{,}07\ \%`],
          ] },
        { titre: 'La formule complète, et sa lecture',
          horsEpreuve: "Excel : hors épreuve, retiens seulement l'idée générale",
          texte: r`<p class="note">Dans Excel, le cours écrit tout en une formule : =COUNTBLANK(plage)/(ROWS(lignes)*COLUMNS(colonnes)). Elle ne tombera pas ; retiens seulement : cellules vides ÷ nombre total de cellules, soit environ 3,07 % sur la base du cours.</p>
            <p class="idee"><b>Interprétation à savoir rédiger :</b> la quantité de données manquantes n'est pas considérée comme problématique, car elle est bien inférieure au seuil couramment utilisé de 10 % de l'ensemble du jeu de données. La présence de ces valeurs manquantes ne devrait donc pas affecter substantiellement les résultats des analyses statistiques.</p>
            <div class="piege"><b>Piège.</b> Ne divise pas par le nombre de répondants. On divise par le nombre total de <b>cellules</b> (lignes multipliées par colonnes).</div>` },
        { titre: 'Trois façons de traiter les données manquantes',
          texte: r`<p>Une fois le pourcentage connu, il reste à décider quoi faire des cellules vides.</p>
            <div class="piege"><b>Piège.</b> <b>Pairwise</b> = par paire : le répondant sort seulement des analyses concernées. <b>Casewise</b> = par liste : le répondant sort entièrement. Excel utilise la suppression par <b>paire</b>. (En séance 6, la diapositive 26 appelle pourtant <i>casewise deletion</i> l'exclusion des manquantes dans les pourcentages d'une variable : les deux séances se contredisent.)</div>`,
          visuel: { type: 'schema', forme: 'colonnes', items: [
            { nom: 'Substitution par une valeur neutre', points: [r`Remplacer les valeurs manquantes par une réponse neutre (par exemple, le point médian d'une échelle de Likert)`, r`Permet de conserver toutes les observations`, r`Peut affecter la variabilité des données si elle est utilisée de manière extensive`] },
            { nom: 'Suppression par paire (pairwise)', points: [r`Les observations ne sont exclues que des analyses impliquant la ou les variables manquantes`, r`Conserve davantage de données que la suppression par liste`, r`Fait varier la taille de l'échantillon d'une analyse à l'autre`, r`<b>Excel utilise cette méthode</b>`] },
            { nom: 'Suppression par liste (casewise)', points: [r`Toute observation contenant une ou plusieurs valeurs manquantes est exclue de l'analyse ou supprimée entièrement`, r`Réduit la taille de l'échantillon`, r`Problème si l'échantillon est petit`] },
          ] } },
        { titre: 'À toi',
          question: { enonce: r`Une base compte 40 répondants et 15 variables, dont 66 cellules vides. Que conclus-tu ?`,
            choix: [r`11 % de données manquantes : au-dessus du seuil de 10 %, c'est particulièrement problématique`, r`11 % de données manquantes : tant qu'on reste sous 15 %, ce n'est pas problématique`, r`1,1 % de données manquantes : bien sous le seuil de 10 %, ce n'est pas problématique`], bonne: 0,
            pourquoi: [r`40 × 15 = 600 cellules ; 66 ÷ 600 = 0,11, soit 11 %. Le cours fixe le seuil à 10 % : on le dépasse.`,
              r`Le calcul est juste, mais le seuil du cours est 10 %, pas 15 %.`,
              r`Erreur de conversion : 0,11 = 11 %, pas 1,1 %.`] } },
      ],
      formules: [
        { titre: 'Données manquantes', quand: r`Les cellules vides de la base. Causes : le participant saute des questions, n'est pas en mesure de répondre, ou abandonne avant la fin. Elles peuvent biaiser les analyses.`, mots: 'données manquantes cellules vides exhaustivité' },
        { tex: r`\text{pourcentage de données manquantes} = \dfrac{\text{nombre de cellules vides}}{\text{nombre total de cellules}}`, quand: r`À comparer au seuil de 10 %. Exemple du cours : 97 cellules vides sur 3 164, soit environ 3,07 %.`, mots: 'pourcentage données manquantes formule seuil' },
        { titre: 'Seuil de 10 %', quand: r`Au-delà de 10 % du jeu de données, les données manquantes peuvent compromettre la validité et la fiabilité des résultats.`, mots: 'seuil 10 % validité fiabilité' },
        { titre: 'Substitution par une valeur neutre', quand: r`Remplacer les valeurs manquantes par une réponse neutre (point médian d'une échelle de Likert). Conserve toutes les observations, mais peut affecter la variabilité.`, mots: 'substitution valeur neutre point médian' },
        { titre: 'Pairwise et casewise', quand: r`Par paire (pairwise) : exclusion seulement des analyses concernées, taille d'échantillon variable, méthode d'Excel. Par liste (casewise) : l'observation entière est exclue, l'échantillon diminue.`, mots: 'pairwise casewise suppression paire liste' },
      ],
      cartes: [
        { recto: r`À partir de quel pourcentage les données manquantes deviennent-elles problématiques ?`, verso: r`Lorsqu'elles dépassent 10 % du jeu de données.` },
        { recto: r`Formule du pourcentage de données manquantes ?`, verso: r`Nombre de cellules vides / nombre total de cellules (lignes × colonnes), à comparer au seuil de 10 %.` },
        { recto: r`Suppression par paire (pairwise) : principe ?`, verso: r`L'observation n'est exclue que des analyses impliquant la variable manquante. C'est la méthode d'Excel.` },
        { recto: r`Suppression par liste (casewise) : principe et risque ?`, verso: r`Toute observation avec au moins une valeur manquante est exclue. Elle réduit la taille de l'échantillon.` },
        { recto: r`Les trois raisons d'une observation incomplète ?`, verso: r`Le participant saute des questions, n'est pas en mesure de fournir une réponse, ou abandonne le questionnaire avant la fin.` },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'nettoyage', nom: 'Nettoyage et contrôle d\'attention',
      etapes: [
        { titre: 'Nettoyer, c\'est supprimer les données non satisfaisantes',
          texte: r`<p class="idee">Deuxième étape de la préparation. La question à se poser : quand faut-il supprimer des observations d'un jeu de données ?</p>
            <p>Le cours donne deux cas.</p>`,
          visuel: { type: 'schema', forme: 'colonnes', titre: 'Quand supprimer des observations ?', items: [
            { nom: 'Suppression par liste', points: [r`Lorsqu'une suppression par liste est appliquée aux observations comportant des données manquantes`] },
            { nom: r`Échec à un contrôle d'attention`, points: [r`Les réponses des participants qui ne font pas preuve d'une attention suffisante peuvent compromettre la qualité des données`, r`Elles doivent être supprimées`] },
          ] } },
        { titre: r`Le contrôle d'attention`,
          texte: r`<p>Un contrôle d'attention est un item glissé dans le questionnaire pour vérifier que le répondant lit vraiment les questions. Celui du cours :</p>
            <div class="regle">« Si vous lisez attentivement cette question, veuillez sélectionner 1. »</div>
            <ul><li>Les participants ayant sélectionné une réponse autre que 1 sont considérés comme ayant <b>échoué</b> au contrôle d'attention.</li>
            <li>Toute observation présentant une valeur différente de 1 pour cet item indique un répondant qui n'a peut-être pas répondu au questionnaire avec attention.</li>
            <li>Ces observations doivent être envisagées pour suppression afin de garantir la <b>qualité</b> et la <b>fiabilité</b> des données.</li></ul>
            <p>Exemple de la diapositive : la première observation de la base a la valeur 7 dans la colonne « Attention Check ». Cette observation doit être supprimée de la base de données.</p>` },
        { titre: 'Repérer les échecs dans Excel',
          horsEpreuve: "Excel : hors épreuve, retiens seulement l'idée générale",
          texte: r`<p class="idee">On cherche, dans la colonne du contrôle d'attention, toutes les valeurs qui ne sont pas la bonne réponse (ici, tout sauf 1).</p>
            <p>Résultat sur la base du cours : <b>3 répondants</b> ont échoué.</p>`,
          visuel: { type: 'schema', forme: 'etapes', titre: 'Identifier les répondants ayant échoué', items: [
            { nom: 'Sélectionner la colonne', detail: r`Sélectionnez la colonne contenant la question de contrôle d'attention.` },
            { nom: 'Find & Select', detail: r`Cliquez sur Find & Select (« Rechercher et Sélectionner » en français).` },
            { nom: 'Find all', detail: r`Dans la fenêtre de recherche, saisissez l'une des réponses incorrectes (par exemple, 7) puis cliquez sur Find all (« Rechercher tout » en français).` },
            { nom: 'Répéter', detail: r`Répétez ce processus pour toutes les autres réponses incorrectes (2, 3, 4, 5 et 6).` },
          ] } },
        { titre: 'Toujours travailler sur une copie',
          texte: r`<div class="regle"><b>Bonne pratique :</b> ne modifiez ni ne supprimez jamais directement les données du jeu de données brut. Effectuez toujours le nettoyage et l'analyse des données sur une copie distincte.</div>
            <p>Avant de supprimer des observations, conservez toujours une copie du jeu de données original (brut). Cela garantit que les données originales restent disponibles si vous devez revenir sur vos décisions de nettoyage ou les vérifier.</p>`,
          lignes: [
            [r`On garde le jeu de données brut intact et on en fait une copie distincte.`, ''],
            [r`Travaillez sur le jeu de données copié et supprimez les 3 répondants ayant échoué au contrôle d'attention.`, r`226 - 3 = 223`],
            [r`Le jeu de données contient maintenant un échantillon final de 223 participants.`, r`n = 223`],
          ] },
        { titre: 'Ce qu\'il faut écrire dans le rapport',
          texte: r`<p>Dans votre rapport de recherche, vous devez <b>toujours</b> indiquer :</p>
            <ul><li>le <b>pourcentage de données manquantes</b> dans le jeu de données ;</li>
            <li>le <b>nombre d'observations supprimées</b> lors du processus de nettoyage des données et les <b>raisons</b> de leur suppression.</li></ul>
            <p>La phrase modèle du cours, pour le jeu de données analysé en classe :</p>
            <div class="regle">« Une évaluation de l'exhaustivité des données a révélé qu'environ 3 % des données étaient manquantes. Étant donné que la proportion de valeurs manquantes était inférieure au seuil communément admis de 10 %, ces observations ont été conservées dans le jeu de données. Le jeu de données original comprenait également trois participants ayant échoué au contrôle d'attention. Ces observations ont été supprimées du jeu de données et exclues de toutes les analyses ultérieures. »</div>
            <p class="note">La Remise 4 demande exactement cette mention : le pourcentage de données manquantes et le nombre d'observations supprimées, « comme montré en classe ».</p>`,
          visuel: preparation(1) },
        { titre: 'À toi',
          question: { enonce: r`L'item de contrôle demande « veuillez sélectionner 1 ». Dans la colonne « Attention Check », un répondant a la valeur 7. Que fais-tu ?`, choix: [r`Je remplace son 7 par un 1 dans la base brute`, r`Je garde l'observation : 7 est la note maximale`, r`Sur une copie de la base, je supprime son observation`], bonne: 2,
            pourquoi: [r`On ne corrige pas une réponse à la place du répondant, et on ne modifie jamais directement le jeu de données brut.`,
              r`Le 7 n'est pas une bonne note : toute valeur différente de 1 signifie que le répondant a échoué au contrôle d'attention.`,
              r`Il a échoué au contrôle d'attention : son observation doit être supprimée, en travaillant sur une copie distincte du jeu de données original.`] } },
      ],
      formules: [
        { titre: 'Nettoyage des données', quand: r`Suppression des données non satisfaisantes. On supprime des observations en cas de suppression par liste (données manquantes) ou d'échec à un contrôle d'attention.`, mots: 'nettoyage suppression observations' },
        { titre: r`Contrôle d'attention`, quand: r`Item du type « Si vous lisez attentivement cette question, veuillez sélectionner 1. ». Toute autre réponse = échec. L'observation doit être envisagée pour suppression, pour garantir la qualité et la fiabilité des données.`, mots: 'contrôle attention échec qualité fiabilité' },
        { titre: 'Bonne pratique', quand: r`Ne jamais modifier ni supprimer directement les données du jeu de données brut. Nettoyer et analyser sur une copie distincte (nouvelle feuille de calcul).`, mots: 'copie brut original bonne pratique' },
        { titre: 'À indiquer dans le rapport', quand: r`Le pourcentage de données manquantes, le nombre d'observations supprimées lors du nettoyage et les raisons de leur suppression.`, mots: 'rapport données manquantes observations supprimées raisons' },
      ],
      cartes: [
        { recto: r`Dans quels deux cas supprime-t-on des observations ?`, verso: r`Quand on applique une suppression par liste aux données manquantes, et quand le répondant échoue à un contrôle d'attention.` },
        { recto: r`Quel est l'item de contrôle d'attention du cours ?`, verso: r`« Si vous lisez attentivement cette question, veuillez sélectionner 1. » Toute autre réponse est un échec.` },
        { recto: r`Quelle bonne pratique avant de supprimer des observations ?`, verso: r`Conserver une copie du jeu de données original (brut) et travailler sur une copie distincte.` },
        { recto: r`Base du cours : combien d'échecs au contrôle d'attention, quel échantillon final ?`, verso: r`3 répondants supprimés : 226 moins 3 = 223 participants.` },
        { recto: r`Que doit toujours indiquer le rapport sur la préparation des données ?`, verso: r`Le pourcentage de données manquantes, le nombre d'observations supprimées et les raisons de leur suppression.` },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'recodage', nom: 'Codage, recodage et indice composite',
      etapes: [
        { titre: 'Codage : des réponses ouvertes aux catégories',
          texte: r`<p class="idee">Troisième étape de la préparation : transformer les questions ouvertes en variables catégorielles.</p>
            <div class="regle">Le <b>codage</b> consiste à transformer les réponses aux questions ouvertes (mots, phrases, symboles ou images) en <b>variables nominales</b> pouvant être analysées quantitativement.</div>
            <p>Ce processus est appelé <b>analyse de contenu</b>. Il consiste à classer systématiquement les réponses ouvertes en un nombre limité de catégories significatives. Une fois les réponses catégorisées, chaque catégorie se voit attribuer un code, ce qui permet d'analyser les données à l'aide de techniques statistiques.</p>
            <p class="note">L'analyse de contenu ne sera pas abordée dans ce cours : il faut savoir la définir, pas la pratiquer.</p>`,
          visuel: preparation(2) },
        { titre: 'Recoder : la variable muette (dummy)',
          texte: r`<p>Quatrième étape : redéfinir les catégories de certaines variables ou en créer de nouvelles.</p>
            <div class="regle"><b>Recoder</b> une variable, c'est attribuer de nouvelles valeurs numériques à ses catégories.</div>
            <p>Une question dichotomique Oui/Non peut être automatiquement codée Oui = 1, Non = 2. Pour de nombreuses analyses statistiques, il peut être préférable de créer une <b>variable muette (dummy)</b>, codée Oui = 1, Non = 0. Cela peut faciliter l'analyse et l'interprétation des données.</p>
            <p class="note">Dans Excel, on remplace tous les 2 par des 0 (Find &amp; Replace) : manipulation hors épreuve, retiens seulement l'idée.</p>`,
          visuel: { type: 'schema', forme: 'colonnes', items: [
            { nom: 'Codage automatique', points: ['Oui = 1', 'Non = 2'] },
            { nom: 'Variable muette (dummy)', points: ['Oui = 1', 'Non = 0', r`Les « Non » passent de 2 à 0`] },
          ] } },
        { titre: r`Créer une nouvelle variable : l'indice composite`,
          texte: r`<p>Il peut être nécessaire de créer une nouvelle variable combinant les informations de plusieurs questions de l'enquête.</p>
            <p>Les questions à échelle de Likert et à différentiel sémantique comportent souvent <b>plusieurs items conçus pour évaluer le même construit</b>, comme la satisfaction client, la réputation de marque ou la confiance.</p>
            <div class="regle">Un <b>indice composite</b> résume tous les items mesurant le même construit en une seule variable.</div>
            <p class="idee">Cette nouvelle variable offre une mesure <b>plus fiable et plus complète</b> du construit que n'importe quel item pris isolément.</p>
            <p class="note">Un construit, c'est l'idée abstraite qu'on cherche à mesurer (la confiance, la réputation). Un item, c'est une des affirmations notées par le répondant.</p>` },
        { titre: 'Exemple : la réputation de l\'entreprise',
          texte: r`<p>Le questionnaire du cours contient deux échelles de Likert de trois items chacune : la <b>réputation de l'entreprise</b> et la <b>confiance</b>. Pour la réputation, de 1 (« Pas du tout d'accord ») à 7 (« Tout à fait d'accord ») :</p>
            <ul><li>Cette entreprise m'inspire un sentiment positif.</li><li>C'est une entreprise que j'admire.</li><li>C'est une entreprise que je respecte.</li></ul>
            <div class="regle">Pour créer l'indice, calculez la <b>moyenne des scores des trois items pour chaque participant</b>.</div>
            <p>Deux participants de la base du cours :</p>`,
          lignes: [
            [r`Un participant a répondu 6, 5 et 4. On additionne, puis on divise par le nombre d'items.`, r`\dfrac{6 + 5 + 4}{3} = \dfrac{15}{3} = 5`],
            [r`Un autre a répondu 1, 2 et 2.`, r`\dfrac{1 + 2 + 2}{3} = \dfrac{5}{3} \approx 1{,}67`],
            [r`Lecture : sur une échelle de 1 à 7, le premier a une perception plutôt bonne de la réputation de l'entreprise, le second une perception très faible.`, ''],
          ] },
        { titre: 'Dans Excel : AVERAGE',
          horsEpreuve: "Excel : hors épreuve, retiens seulement l'idée générale",
          texte: r`<p class="idee">L'idée : une nouvelle colonne (par exemple REP_TOT) qui contient, pour chaque participant, la moyenne de ses trois items.</p>
            <p>La variable obtenue fournit une mesure unique de la perception qu'a le participant de la réputation de l'entreprise. On répète la même procédure pour les trois items de confiance.</p>
            <div class="piege"><b>À retenir.</b> Dans ce cours, il vous sera <b>toujours</b> demandé de créer des indices composites pour les échelles de Likert ou les différentiels sémantiques comportant plusieurs items.</div>`,
          visuel: { type: 'schema', forme: 'etapes', titre: 'Créer REP_TOT', items: [
            { nom: 'Insérer une colonne', detail: r`Pour insérer une nouvelle variable après la colonne C : sélectionnez la colonne D en cliquant sur son en-tête, faites un clic droit, choisissez Insert dans le menu.` },
            { nom: 'Nommer la variable', detail: r`Donnez un nom à la nouvelle variable, par exemple REP_TOT.` },
            { nom: 'AVERAGE', detail: r`Insérez la fonction AVERAGE (MOYENNE en français).` },
            { nom: 'La plage', detail: r`Spécifiez la plage de cellules A2:C2 (les trois items du premier participant), puis cliquez sur Done.` },
            { nom: 'Recopier vers le bas', detail: r`En double-cliquant sur la poignée de recopie ou en faisant glisser la formule vers le bas, Excel applique automatiquement le même calcul à chaque observation du jeu de données.` },
          ] } },
        { titre: 'Dernière étape : la stratégie d\'analyse',
          texte: r`<p class="idee">Cinquième et dernière étape : la sélection de la stratégie d'analyse des données.</p>
            <div class="regle">Vous devez vous familiariser avec le questionnaire afin de définir les analyses appropriées à réaliser.</div>
            <p>C'est là que les échelles de mesure servent : elles disent quelles statistiques sont permises pour chaque variable.</p>
            <p><b>La Remise 4 reprend toute la préparation</b>, sur l'enquête de satisfaction professionnelle :</p>
            <ol><li>calculer le nombre et le pourcentage de données manquantes ;</li>
            <li>compter les participants ayant échoué au test d'attention, puis supprimer leurs observations ;</li>
            <li>rédiger la mention pour le rapport ;</li>
            <li>recoder Q8 (stationnement, Oui/Non) en variable binaire, 1 = Oui, 0 = Non ;</li>
            <li>calculer l'indice composite des questions à échelle de Likert (Q11, Q12, Q13 : trois items chacune).</li></ol>`,
          visuel: preparation(4) },
        { titre: 'À toi',
          question: { enonce: r`Trois items de confiance, de 1 à 7. Un participant a répondu 3, 4 et 5. Quel est son indice composite de confiance ?`,
            choix: [r`4 : la moyenne de ses trois items`, r`12 : la somme de ses trois items`, r`5 : sa réponse la plus élevée`], bonne: 0,
            pourquoi: [r`L'indice composite est la moyenne des scores des items pour chaque participant : (3 + 4 + 5) ÷ 3 = 4.`,
              r`Le cours prend la moyenne, pas la somme : l'indice reste ainsi sur l'échelle de 1 à 7.`,
              r`L'indice résume tous les items, pas le plus favorable : on prend la moyenne des trois.`] } },
      ],
      formules: [
        { titre: 'Codage', quand: r`Transformer les réponses aux questions ouvertes (mots, phrases, symboles ou images) en variables nominales pouvant être analysées quantitativement.`, mots: 'codage questions ouvertes variables nominales' },
        { titre: 'Analyse de contenu', quand: r`Classer systématiquement les réponses ouvertes en un nombre limité de catégories significatives, puis attribuer un code à chaque catégorie. Non abordée dans ce cours.`, mots: 'analyse de contenu catégories code' },
        { titre: 'Variable muette (dummy)', quand: r`Variable Oui/Non recodée Oui = 1, Non = 0 (au lieu de 1 et 2).`, mots: 'dummy muette binaire recodage find replace' },
        { titre: 'Indice composite', quand: r`Nouvelle variable qui résume tous les items mesurant le même construit. Mesure plus fiable et plus complète que n'importe quel item pris isolément.`, mots: 'indice composite construit items likert' },
        { tex: r`\text{indice composite} = \dfrac{\text{item}_1 + \text{item}_2 + \text{item}_3}{3}`, quand: r`La moyenne des scores des items, pour chaque participant.`, mots: 'moyenne indice composite average formule' },
        { titre: r`Sélection de la stratégie d'analyse`, quand: r`Se familiariser avec le questionnaire afin de définir les analyses appropriées à réaliser.`, mots: 'stratégie analyse questionnaire' },
      ],
      cartes: [
        { recto: r`En quoi consiste le codage ?`, verso: r`Transformer les réponses aux questions ouvertes en variables nominales pouvant être analysées quantitativement (analyse de contenu).` },
        { recto: r`Qu'est-ce qu'une variable muette (dummy) ?`, verso: r`Une variable Oui/Non codée Oui = 1, Non = 0.` },
        { recto: r`Qu'est-ce qu'un indice composite ?`, verso: r`Une variable qui résume tous les items mesurant le même construit : la moyenne des scores des items pour chaque participant.` },
        { recto: r`Pour quelles questions crée-t-on toujours un indice composite dans ce cours ?`, verso: r`Les échelles de Likert ou les différentiels sémantiques comportant plusieurs items.` },
      ],
    },
  ],
  questions: [
    /* ---------------- Variable, modalité, observation ---------------- */
    { id: 'va1', notion: 'variable', enonce: r`Pendant l'élaboration du plan de recherche, l'équipe rédige un plan préliminaire d'analyse des données. Après le terrain, elle calcule le pourcentage de données manquantes. Ces deux tâches relèvent, dans l'ordre, de :`, choix: [r`l'étape 2, puis l'étape 4`, r`l'étape 4 toutes les deux, puisqu'elles concernent l'analyse`, r`l'étape 2, puis l'étape 3, puisque les manquantes apparaissent pendant la collecte`], bonne: 0,
      pourquoi: [r`Le plan préliminaire d'analyse fait partie de l'étape 2 (plan de recherche). Le calcul des manquantes, c'est la préparation de la base : étape 4.`, r`Le mot « analyse » piège : le plan préliminaire se prévoit avant le terrain, dans l'étape 2.`, r`Les réponses manquent pendant la collecte, mais on les repère et on les compte en préparant la base : étape 4.`] },
    { id: 'va2', notion: 'variable', enonce: r`« Quelle est votre marque de jean préférée ? » : 200 personnes répondent, en citant 9 marques différentes. Combien de variables, de modalités et d'observations ?`, choix: [r`1 variable, 9 modalités, 200 observations`, r`1 variable, 200 modalités, 200 observations`, r`9 variables (une par marque), 200 observations`], bonne: 0,
      pourquoi: [r`Une question = une variable. Les 9 marques citées sont les valeurs prises (modalités). Chaque répondant donne une observation.`, r`Les modalités sont les différentes valeurs prises, pas les réponses individuelles : 200 réponses, mais seulement 9 marques différentes.`, r`Les marques sont les réponses possibles à une seule question : ce sont des modalités, pas des variables.`] },
    { id: 'va3', notion: 'variable', enonce: r`Un étudiant décrit sa base : « La variable Q5 (genre) a 120 modalités, une par répondant. » Qu'est-ce qui cloche ?`, choix: [r`Les modalités sont les valeurs possibles (femme, homme…) ; 120, c'est le nombre d'observations`, r`Rien : chaque répondant donne une modalité, il y en a donc bien 120`, r`Q5 n'a pas de modalités, puisque ses réponses ne sont pas des nombres`], bonne: 0,
      pourquoi: [r`Les modalités sont les différentes valeurs prises par la variable. 120 répondants donnent 120 observations, réparties sur quelques modalités.`, r`Chaque répondant choisit une modalité, mais plusieurs répondants choisissent la même : on ne compte pas les modalités par répondant.`, r`Une valeur peut être numérique ou non : « femme » est une modalité au même titre que 27 pour l'âge.`] },
    { id: 'va4', notion: 'variable', enonce: r`Tu retires un répondant de la base. Qu'est-ce qui change ?`, choix: [r`Le nombre d'observations baisse d'une unité ; le nombre de variables ne change pas`, r`Le nombre de variables baisse d'une unité ; le nombre d'observations ne change pas`, r`Le nombre de modalités de chaque variable baisse d'une unité`], bonne: 0,
      pourquoi: [r`Un répondant = une observation = une ligne. Les questions (variables) restent les mêmes.`, r`Tu confonds lignes et colonnes : retirer une variable, ce serait retirer une question.`, r`Les modalités sont les valeurs possibles. Si d'autres répondants ont donné les mêmes réponses, aucune modalité ne disparaît.`] },
    { id: 'va5', notion: 'variable', enonce: r`Dès l'export de Qualtrics, ton groupe veut faire les graphiques de chaque question. Que lui réponds-tu, d'après les étapes de l'analyse des données ?`, choix: [r`Il faut d'abord vérifier et préparer la base : exhaustivité, traitement des réponses manquantes`, r`C'est le bon ordre : les analyses univariées sont la première étape de l'analyse des données`, r`Il faut d'abord réaliser les analyses bivariées, qui orientent les graphiques à faire`], bonne: 0,
      pourquoi: [r`Étape 1 : vérifier et préparer la base. Les analyses univariées (tableaux, graphiques) viennent en deuxième.`, r`Les univariées sont la deuxième étape, pas la première : on prépare d'abord la base.`, r`Les bivariées viennent après les univariées, pas avant.`] },
    { id: 'va6', notion: 'variable', enonce: r`Lequel de ces objectifs relève d'une analyse univariée ?`, choix: [r`Montrer la répartition des répondants par moyen de transport`, r`Vérifier si le moyen de transport utilisé diffère selon le genre`, r`Compter les cellules vides de chaque colonne avant l'analyse`], bonne: 0,
      pourquoi: [r`Une seule variable, décrite avec un tableau et un graphique : c'est le rôle de l'univariée.`, r`Deux variables (transport et genre) : c'est une analyse bivariée.`, r`Compter les vides relève de la première étape : vérifier et préparer la base.`] },
    { id: 'va7', notion: 'variable', enonce: r`Dans la série « oui, bleu, 27, femme », une camarade affirme : « Seul 27 est une valeur ; les trois autres réponses ne sont pas des variables mesurées. » Qu'en dis-tu ?`, choix: [r`Elle a tort : une variable associe à chaque individu une valeur, numérique ou non`, r`Elle a raison : une variable doit être mesurée et quantifiée, donc numérique`, r`Elle a tort : les quatre réponses forment ensemble une seule variable`], bonne: 0,
      pourquoi: [r`Le cours le dit : chaque variable associe une valeur, numérique ou non, à chaque individu. Les quatre réponses sont les valeurs de quatre variables.`, r`« Mesuré et quantifié » ne veut pas dire « répondu en chiffres » : une variable qualitative comme le genre est une vraie variable.`, r`Les quatre réponses d'un même individu forment une observation, pas une variable.`] },
    { id: 'va8', notion: 'variable', enonce: r`Un questionnaire de 12 questions est rempli par 80 personnes. Un camarade annonce une base « de 80 variables ». Son erreur ?`, choix: [r`Il confond variables et observations : 12 variables, 80 observations`, r`Aucune : chaque répondant constitue une variable de la base`, r`Il a oublié de multiplier : la base compte 960 variables`], bonne: 0,
      pourquoi: [r`Une question = une variable (12 colonnes) ; un répondant = une observation (80 lignes).`, r`Un répondant est une observation, pas une variable.`, r`12 × 80 = 960, c'est le nombre de cellules, pas de variables.`] },
    { id: 'va9', notion: 'variable', enonce: r`Tu étudies le lien entre l'âge des clients et leur satisfaction. C'est une analyse :`, choix: ['bivariée', 'univariée', 'multivariée'], bonne: 0,
      pourquoi: [r`Deux variables (âge et satisfaction) : l'analyse bivariée permet de comprendre les liens entre deux variables.`, r`Une analyse univariée décrit la base variable par variable, sans chercher de lien.`, r`Le cours réserve « multivariées » aux liens entre plusieurs variables. Ici il n'y en a que deux.`] },
    { id: 'va10', notion: 'variable', enonce: r`Une étude mesure « la tendance d'un consommateur à essayer de nouvelles marques plutôt qu'à racheter la même ». Parmi les exemples de variables du cours, à quoi correspond-elle ?`, choix: [r`Un trait de personnalité`, r`Une attitude envers les marques`, r`Une intention d'achat`], bonne: 0,
      pourquoi: [r`La recherche de variété figure parmi les traits de personnalité du cours, avec l'introversion et le dogmatisme.`, r`Une attitude porte sur un objet précis (une marque, une publicité). Ici, on décrit une tendance générale de la personne.`, r`Une intention porte sur un acte futur précis (acheter, recommander). Ici, c'est un trait stable.`] },
    { id: 'o-va1', notion: 'variable', ouverte: true, enonce: r`Définissez les termes variable, modalité et observation, en vous appuyant sur un exemple.`,
      modele: r`Une variable est un concept d'intérêt qui est mesuré et quantifié dans un questionnaire : chaque question correspond à une variable, par exemple l'âge. Les modalités sont les différentes réponses obtenues pour cette variable. Une observation est la série de modalités donnée par un individu (par exemple : oui, bleu, 27, femme). L'ensemble des observations constitue la base de données.`,
      attendu: [r`Variable : concept d'intérêt <b>mesuré et quantifié</b> dans un questionnaire ; une variable = une question.`, r`Modalités : les différentes <b>réponses (valeurs)</b> prises par une variable.`, r`Observation : la <b>série de réponses d'un individu</b>.`, r`L'ensemble des observations constitue la <b>base de données</b>.`] },
    { id: 'o-va2', notion: 'variable', ouverte: true, enonce: r`Citez dans l'ordre les quatre étapes de l'analyse des données et expliquez la différence entre analyses univariées et bivariées.`,
      modele: r`Les quatre étapes sont : vérifier et préparer la base de données (exhaustivité, réponses manquantes), réaliser des analyses univariées, réaliser des analyses bivariées (ou multivariées), puis rédiger le rapport. Les analyses univariées permettent de décrire la base de données et donnent une première idée des résultats, avec des tableaux et des graphiques. Les analyses bivariées permettent de comprendre les liens entre deux variables (multivariées : entre plusieurs variables).`,
      attendu: [r`Les quatre étapes <b>dans l'ordre</b> : préparer la base, univariées, bivariées (ou multivariées), rapport.`, r`Univariées : <b>décrire</b> la base, première idée des résultats, tableaux et graphiques.`, r`Bivariées : <b>liens entre deux variables</b>.`] },

    /* ---------------- Mesure et mise à l'échelle ---------------- */
    { id: 'me1', notion: 'mesure', enonce: r`Deux enquêteurs saisissent la même question de satisfaction : l'un code « très satisfait » = 5, l'autre « très satisfait » = 1. Quelle exigence de la mesure n'est pas respectée ?`, choix: [r`Des règles d'attribution préétablies, communes à tous les enquêteurs`, r`Un continuum de mise à l'échelle pour positionner les réponses`, r`Aucune : sur cette échelle, les nombres ne sont que des étiquettes`], bonne: 0,
      pourquoi: [r`La mesure attribue des nombres selon des règles préétablies : il doit exister une correspondance entre le nombre et la caractéristique. Ici, 5 veut dire deux choses opposées.`, r`Le continuum existe (de très insatisfait à très satisfait) ; c'est la règle d'attribution qui diffère d'un enquêteur à l'autre.`, r`Les réponses de satisfaction sont ordonnées : les nombres ne sont pas de simples étiquettes, et leur sens doit être fixé à l'avance.`] },
    { id: 'me2', notion: 'mesure', enonce: r`Laquelle de ces opérations est une mise à l'échelle (scaling) ?`, choix: [r`Faire noter la satisfaction de 1 (« très insatisfait ») à 5 (« très satisfait »)`, r`Remplacer le code 2 (« Non ») par 0 dans toute la colonne Q8`, r`Classer 200 réponses ouvertes en six catégories de motifs d'achat`], bonne: 0,
      pourquoi: [r`La mise à l'échelle crée un continuum sur lequel on positionne les réponses : elle transforme des « mots » en nombres.`, r`C'est un recodage : on donne une nouvelle valeur à une variable déjà codée.`, r`C'est l'analyse de contenu, utilisée pendant le codage.`] },
    { id: 'me3', notion: 'mesure', enonce: r`Une marque a recueilli 300 avis en texte libre (« j'aime bien », « bof », « génial »…). Pourquoi les transformer en nombres selon des règles précises ?`, choix: [r`Pour permettre l'analyse statistique et faciliter la communication des résultats`, r`Pour pouvoir calculer une moyenne, quelle que soit l'échelle obtenue`, r`Pour obtenir automatiquement une variable de rapport`], bonne: 0,
      pourquoi: [r`Ce sont les deux intérêts de la mesure cités par le cours.`, r`Mesurer ne rend pas toute moyenne légitime : si l'échelle obtenue est nominale ou ordinale, la moyenne n'a pas de sens.`, r`L'échelle obtenue dépend de la question. Un avis traduit en nombres n'a pas de zéro absolu.`] },
    { id: 'me4', notion: 'mesure', enonce: r`« Combien de fois par semaine allez-vous à la salle de sport ? » avec les réponses « 0 », « 1-2 », « 3-4 », « 5 ou plus ». Quelle est la nature de la variable ?`, choix: [r`Qualitative ordinale : les modalités sont des tranches ordonnées, pas des nombres exacts`, r`Quantitative de rapport : on compte des séances, et 0 est un vrai zéro`, r`Quantitative d'intervalle : les tranches ont la même largeur`], bonne: 0,
      pourquoi: [r`Le répondant coche une catégorie : « 1-2 » n'est pas un nombre. Les catégories sont ordonnées : ordinale.`, r`Ce serait vrai si l'on demandait le nombre exact. En tranches, la réponse est une catégorie, même si elle contient des chiffres.`, r`Des tranches de même largeur restent des catégories. L'échelle d'intervalle suppose une réponse numérique.`] },
    { id: 'me5', notion: 'mesure', enonce: r`« Combien d'enfants avez-vous ? » (réponse libre), puis « Avez-vous des enfants ? Oui / Non ». Ces deux questions donnent :`, choix: [r`une variable quantitative de rapport, puis une variable qualitative nominale`, r`deux variables quantitatives, puisque Oui et Non seront codés par des nombres`, r`une variable quantitative d'intervalle, puis une variable qualitative ordinale`], bonne: 0,
      pourquoi: [r`Un nombre d'enfants a un vrai zéro (aucun enfant) : rapport. Oui / Non est une question dichotomique : nominale.`, r`Le codage en nombres ne change pas la nature : les codes de Oui / Non restent des étiquettes.`, r`Le nombre d'enfants a un zéro absolu : c'est du rapport, pas de l'intervalle. Et Oui / Non n'a pas d'ordre : nominale.`] },
    { id: 'me6', notion: 'mesure', enonce: r`Laquelle de ces questions donne une variable quantitative ?`, choix: [r`« Combien avez-vous dépensé lors de votre dernier achat ? ___ € »`, r`« Votre revenu mensuel : moins de 1 000 € / 1 000 à 2 000 € / plus de 2 000 € »`, r`« Classez ces trois marques de 1 (préférée) à 3 »`], bonne: 0,
      pourquoi: [r`La réponse est un nombre (un montant), avec un vrai zéro : quantitative de rapport.`, r`Les montants sont dans les intitulés, mais le répondant coche une tranche : qualitative ordinale.`, r`Un classement donne des rangs : 1, 2, 3 indiquent un ordre, pas une quantité. Qualitative ordinale.`] },
    { id: 'me7', notion: 'mesure', enonce: r`Un sondage contient : (a) le pays de naissance, (b) un classement de trois marques par préférence, (c) la température idéale d'une pièce en °C. Dans l'ordre, les échelles sont :`, choix: [r`nominale, ordinale, d'intervalle`, r`nominale, ordinale, de rapport`, r`ordinale, ordinale, d'intervalle`], bonne: 0,
      pourquoi: [r`Pays : étiquettes sans ordre. Classement : rangs ordonnés. Température en °C : distances égales, pas de zéro absolu (l'exemple du thermomètre).`, r`0 °C ne signifie pas l'absence de température : pas de zéro absolu, donc intervalle et non rapport.`, r`Les pays n'ont pas d'ordre significatif : nominale.`] },
    { id: 'me8', notion: 'mesure', enonce: r`« Combien de fois êtes-vous allé au cinéma ce mois-ci ? » Pour les personnes qui n'y sont jamais allées, un enquêteur saisit 0, un autre laisse la case vide. Quel est le problème ?`, choix: [r`La même réponse reçoit deux codages : le vide sera lu comme une donnée manquante, pas comme « zéro séance »`, r`Aucun : 0 et une case vide signifient la même chose dans la base`, r`Le 0 est une erreur : sur une échelle de rapport, on ne saisit jamais de zéro`], bonne: 0,
      pourquoi: [r`Les règles d'attribution doivent être les mêmes pour tous. Une cellule vide est une donnée manquante, alors que 0 séance est une vraie réponse.`, r`Une cellule vide est une donnée manquante ; 0 est une réponse. Ils ne signifient pas la même chose.`, r`Au contraire : le zéro absolu est ce qui caractérise l'échelle de rapport. 0 séance est une vraie réponse.`] },
    { id: 'me9', notion: 'mesure', enonce: r`« Quel est votre niveau d'études le plus élevé ? » est codé de 1 (lycée) à 4 (doctorat). Quelle affirmation est légitime ?`, choix: [r`Un répondant codé 4 a un niveau d'études plus élevé qu'un répondant codé 2`, r`Un répondant codé 4 a fait deux fois plus d'études qu'un répondant codé 2`, r`La moyenne de 2,6 indique le niveau d'études moyen de l'échantillon`], bonne: 0,
      pourquoi: [r`Variable qualitative ordinale : les codes indiquent un ordre, et seulement un ordre.`, r`« Deux fois plus » suppose un zéro absolu : c'est une propriété de l'échelle de rapport.`, r`Pour une variable ordinale, le cours ne liste que fréquences, pourcentages et chi-carré : pas de moyenne.`] },
    { id: 'o-me1', notion: 'mesure', ouverte: true, enonce: r`Définissez la mesure et la mise à l'échelle (scaling). Pourquoi en a-t-on besoin dans une étude par questionnaire ?`,
      modele: r`La mesure consiste à attribuer des nombres aux caractéristiques d'objets, d'événements et de phénomènes selon certaines règles préétablies. La mise à l'échelle (scaling) est le processus qui crée un continuum sur lequel les objets mesurés sont positionnés : elle transforme des « mots » en nombres. On en a besoin parce que les réponses sont souvent exprimées en mots : les nombres permettent l'analyse statistique et facilitent la communication. Il faut préciser les règles d'attribution pour qu'il existe une correspondance entre le nombre et la caractéristique mesurée.`,
      attendu: [r`Mesure : <b>attribuer des nombres</b> à des caractéristiques selon des <b>règles préétablies</b>.`, r`Mise à l'échelle : créer un <b>continuum</b> ; transforme des « mots » en nombres.`, r`Intérêts : permet l'<b>analyse statistique</b>, facilite la <b>communication</b>.`, r`Correspondance entre le nombre et la caractéristique mesurée.`] },
    { id: 'o-me2', notion: 'mesure', ouverte: true, enonce: r`Quelle différence y a-t-il entre une variable qualitative et une variable quantitative ? Donnez un exemple de question pour chacune et les échelles de mesure associées.`,
      modele: r`Une variable est qualitative (catégorielle) si les réponses à la question ne sont pas des nombres, par exemple « Quelle est la marque de votre voiture ? ». Ses échelles de mesure sont l'échelle nominale et l'échelle ordinale. Une variable est quantitative lorsque la réponse est un nombre, par exemple « Quel âge avez-vous ? ». Ses échelles sont l'échelle d'intervalle et l'échelle de rapport.`,
      attendu: [r`Qualitative : les modalités <b>ne sont pas des nombres</b> ; quantitative : la modalité est <b>un nombre</b>.`, r`Un exemple correct pour chacune.`, r`Qualitative : <b>nominale, ordinale</b>. Quantitative : <b>intervalle, rapport</b>.`] },

    /* ---------------- Échelles nominale et ordinale ---------------- */
    { id: 'ql1', notion: 'qualitatives', enonce: r`La question « Genre » d'un questionnaire est codée 1 = Femme, 2 = Homme, 3 = Non binaire. Ton binôme inverse les codes (1 = Homme, 2 = Femme). Qu'est-ce que cela change aux résultats ?`, choix: [r`Rien : sur une échelle nominale, les nombres ne sont que des étiquettes`, r`Les conclusions s'inversent : les hommes ont maintenant le code le plus bas`, r`Il faut refaire le chi-carré, dont le résultat dépend des codes choisis`], bonne: 0,
      pourquoi: [r`Les effectifs et les pourcentages de chaque catégorie restent identiques : seules les étiquettes changent.`, r`Un code plus bas ne veut rien dire sur une échelle nominale : il n'y a pas d'ordre.`, r`Le chi-carré travaille sur les effectifs de chaque catégorie. Renommer les catégories ne change aucun effectif.`] },
    { id: 'ql2', notion: 'qualitatives', enonce: r`Un répondant classe cinq marques de 1 (préférée) à 5. Marque A = 1, marque B = 2, marque C = 3. Que peux-tu affirmer ?`, choix: [r`A est préférée à B, mais on ne sait pas si l'écart entre A et B vaut celui entre B et C`, r`A est préférée à B exactement autant que B l'est à C, puisque les rangs se suivent`, r`Rien : les rangs sont des étiquettes, on ne peut même pas dire que A est préférée à B`], bonne: 0,
      pourquoi: [r`Échelle ordinale : l'ordre est significatif, mais rien n'est précisé sur la distance entre deux rangs.`, r`Des distances égales, c'est la propriété de l'échelle d'intervalle, pas de l'ordinale.`, r`Ce serait vrai pour une échelle nominale. Ici les nombres indiquent le degré de préférence.`] },
    { id: 'ql3', notion: 'qualitatives', enonce: r`Dans ton tableau, les pays d'origine sont triés du plus cité au moins cité, et tu les numérotes 1, 2, 3… dans cet ordre. La variable devient-elle ordinale ?`, choix: [r`Non : l'ordre vient des fréquences, pas des modalités elles-mêmes ; elle reste nominale`, r`Oui : ses modalités sont désormais rangées dans un ordre significatif`, r`Oui, mais seulement si l'on garde cette numérotation dans la base`], bonne: 0,
      pourquoi: [r`Un pays n'est pas « plus » qu'un autre. Trier par fréquence est une présentation, pas une propriété de la variable.`, r`L'ordre d'une échelle ordinale doit venir de la caractéristique mesurée (niveau d'études, temps de trajet), pas du nombre de réponses.`, r`Changer les codes ne change pas la nature de la variable : ce sont toujours des étiquettes.`] },
    { id: 'ql4', notion: 'qualitatives', enonce: r`« Your highest level of education is: High School, Bachelor Degree, Master Degree, PhD », codée de 1 à 4. Quelles statistiques le cours autorise-t-il pour cette variable ?`, choix: [r`Fréquences, pourcentages et chi-carré`, r`Fréquences, pourcentages, chi-carré, et la moyenne puisque les codes sont ordonnés`, r`Moyennes et écarts-types, comme pour une échelle de Likert`], bonne: 0,
      pourquoi: [r`Variable ordinale : le cours lui associe les mêmes statistiques que la nominale.`, r`L'ordre ne suffit pas : moyennes et écarts-types n'apparaissent qu'à partir de l'échelle d'intervalle.`, r`La Likert est une exception (traitée comme d'intervalle). Le niveau d'études reste ordinal.`] },
    { id: 'ql5', notion: 'qualitatives', enonce: r`Q9 propose, dans cet ordre : voiture personnelle, covoiturage, moto/scooter, transports en commun, vélo, marche à pied. Dans la base exportée, une cellule de Q9 vaut 4. Que signifie-t-elle ?`, choix: [r`Le répondant utilise les transports en commun`, r`Le répondant a choisi la 4e réponse la plus fréquente`, r`Le répondant utilise 4 moyens de transport`], bonne: 0,
      pourquoi: [r`Qualtrics numérote les modalités selon l'ordre des réponses dans le questionnaire : la 4e est « transports en commun ».`, r`Le code ne dépend pas des fréquences, mais de l'ordre dans le questionnaire.`, r`Sur une échelle nominale, le nombre est une étiquette, pas une quantité.`] },
    { id: 'ql6', notion: 'qualitatives', enonce: r`Question ordinale : « Moins de 15 min / 15 à 30 min / 31 à 45 min / Plus de 45 min ». Quelle conclusion est permise ?`, choix: [r`40 % des répondants mettent plus de 30 minutes (en additionnant les deux dernières catégories)`, r`Le temps de trajet moyen est de 27 minutes`, r`Ceux de la 4e catégorie mettent deux fois plus de temps que ceux de la 2e`], bonne: 0,
      pourquoi: [r`Des pourcentages de catégories, c'est permis pour une variable ordinale ; additionner deux catégories contiguës reste une lecture de fréquences.`, r`On ne connaît pas les durées exactes : une moyenne n'a pas de sens sur des tranches.`, r`Rien n'est précisé sur la distance entre deux rangs, encore moins de rapport.`] },
    { id: 'ql7', notion: 'qualitatives', enonce: r`Tu croises la marque de voiture (5 marques) et le genre. Laquelle de ces analyses figure dans la liste du cours pour ces deux échelles ?`, choix: [r`Un chi-carré sur les effectifs croisés`, r`Une corrélation entre les codes de la marque et ceux du genre`, r`Une analyse de variance de la marque selon le genre`], bonne: 0,
      pourquoi: [r`Deux variables nominales : fréquences, pourcentages, chi-carré.`, r`La corrélation n'apparaît qu'à partir de l'échelle d'intervalle. Les codes ne sont que des étiquettes.`, r`L'analyse de variance n'apparaît qu'à partir de l'échelle d'intervalle.`] },
    { id: 'ql8', notion: 'qualitatives', enonce: r`La question « Where was Neslei founded? » est codée Ohio = 1, Oregon = 2, Illinois = 3. Un étudiant calcule la moyenne des codes, trouve 2,1 et écrit « la réponse moyenne est 2,1 ». Où est l'erreur ?`, choix: [r`Il aurait dû coder les réponses 0, 1 et 2 avant de calculer la moyenne`, r`La moyenne est juste, mais il doit l'accompagner de l'écart-type`, r`Les codes sont des étiquettes : on décrit cette variable par des fréquences`], bonne: 2,
      pourquoi: [r`Changer les codes ne change rien : ce sont toujours des étiquettes sans valeur numérique.`, r`Moyennes et écarts-types n'apparaissent dans les listes du cours qu'à partir de l'échelle d'intervalle. Sur de simples étiquettes, ils ne veulent rien dire.`, r`Sur une échelle nominale, les nombres servent uniquement d'étiquettes. Le cours liste fréquences, pourcentages et chi-carré.`] },
    { id: 'ql9', notion: 'qualitatives', enonce: r`Pourquoi l'échelle nominale est-elle « la forme de mesure la plus élémentaire » ?`, choix: [r`Ses nombres ne servent qu'à désigner des catégories`, r`Elle n'a que deux modalités possibles, comme Oui / Non`, r`Elle ne permet aucune statistique, pas même des pourcentages`], bonne: 0,
      pourquoi: [r`Chaque échelle suivante ajoute une propriété : l'ordre (ordinale), les distances égales (intervalle), le zéro absolu (rapport).`, r`Une nominale peut avoir beaucoup de modalités (pays, marques). Oui / Non n'en est qu'un cas.`, r`Fréquences, pourcentages et chi-carré restent possibles.`] },
    { id: 'ql10', notion: 'qualitatives', enonce: r`Question sur le revenu : « moins de 1 000 € », « 1 000 à 2 000 € », « 1 500 à 3 000 € », « plus de 3 000 € ». Quel est le défaut ?`, choix: [r`Les catégories ne sont pas mutuellement exclusives : un revenu de 1 800 € entre dans deux tranches`, r`Les catégories ne sont pas exhaustives : un revenu de 3 000 € exactement n'a pas de case`, r`Aucun : sur une échelle ordinale, l'étendue des catégories peut être arbitraire`], bonne: 0,
      pourquoi: [r`Les catégories doivent être mutuellement exclusives, exhaustives et ordonnées. Ici, 1 500-2 000 € appartient à deux tranches.`, r`3 000 € tombe dans « 1 500 à 3 000 € » : il a une case (et même une seule).`, r`L'étendue peut être arbitraire, c'est vrai, mais les catégories doivent rester exclusives.`] },
    { id: 'ql11', notion: 'qualitatives', enonce: r`Q9 d'une enquête : « Quel est votre principal moyen de transport pour vous rendre au travail ? » (voiture personnelle, covoiturage, moto/scooter, transports en commun, vélo, marche à pied). L'échelle de mesure est :`, choix: ['nominale', 'ordinale', r`d'intervalle`], bonne: 0,
      pourquoi: [r`Des catégories sans ordre significatif : les nombres attribués ne seraient que des étiquettes.`, r`Aucun moyen de transport n'est « plus » ou « moins » qu'un autre : il n'y a pas d'ordre.`, r`Les réponses ne sont pas des nombres.`] },
    { id: 'ql12', notion: 'qualitatives', enonce: r`Laquelle de ces variables est nominale ?`, choix: [r`Le code postal du répondant`, r`La taille de vêtement (S, M, L, XL)`, r`Le rang d'arrivée dans une course`], bonne: 0,
      pourquoi: [r`Un code postal est fait de chiffres, mais ce sont des étiquettes : 69 007 n'est pas « plus » que 13 001.`, r`S, M, L, XL sont des catégories ordonnées : ordinale.`, r`Un rang indique un ordre : ordinale.`] },
    { id: 'ql13', notion: 'qualitatives', enonce: r`Le cours attribue à l'échelle nominale un « faible pouvoir explicatif ». Quelle conséquence en tirer en rédigeant un questionnaire ?`, choix: [r`Demander si possible un nombre (dépense en €) plutôt que des catégories`, r`Éviter toute question nominale, comme le genre ou le pays d'origine`, r`Coder les modalités nominales de 1 à n pour en calculer la moyenne`], bonne: 0,
      pourquoi: [r`C'est le conseil du cours : privilégier les variables quantitatives, quitte à les transformer ensuite en catégories.`, r`Certaines caractéristiques sont nominales par nature et indispensables (genre, pays). On ne les supprime pas.`, r`Les codes restent des étiquettes : leur moyenne n'a aucun sens.`] },
    { id: 'ql14', notion: 'qualitatives', enonce: r`Tranches d'âge proposées : « 18-20 ans », « 21-30 ans », « 31-60 ans ». Un camarade juge l'échelle invalide car les tranches sont inégales. D'après le cours ?`, choix: [r`Elle reste une échelle ordinale valable : l'étendue des catégories peut être arbitraire`, r`Il a raison : une échelle ordinale exige des tranches de même largeur`, r`Elle devient nominale, puisque les distances entre tranches ne sont pas égales`], bonne: 0,
      pourquoi: [r`Le cours le précise pour l'échelle ordinale : l'étendue des catégories peut être arbitraire. Les tranches restent ordonnées et exclusives.`, r`Les distances égales sont exigées pour l'échelle d'intervalle, pas pour l'ordinale.`, r`L'ordre existe toujours (18-20 avant 21-30) : elle reste ordinale.`] },
    { id: 'o-ql1', notion: 'qualitatives', ouverte: true, enonce: r`Quelle différence y a-t-il entre une échelle nominale et une échelle ordinale ? Donnez un exemple de chacune et les statistiques qu'elles permettent.`,
      modele: r`Sur une échelle nominale, les nombres servent uniquement d'étiquettes pour les catégories, par exemple le pays d'origine ou le sexe. Sur une échelle ordinale, les nombres indiquent le degré de possession d'une caractéristique : les catégories suivent un ordre significatif, par exemple le niveau d'études, mais rien n'est précisé quant à la distance entre deux rangs. Les deux sont des échelles qualitatives et permettent les fréquences, les pourcentages et le chi-carré.`,
      attendu: [r`Nominale : les nombres sont de simples <b>étiquettes</b>, sans ordre.`, r`Ordinale : <b>ordre significatif</b> (degré de possession), <b>distance inconnue</b> entre les rangs.`, r`Un exemple correct pour chacune.`, r`Statistiques : <b>fréquences, pourcentages, chi-carré</b>.`] },
    { id: 'o-ql2', notion: 'qualitatives', ouverte: true, enonce: r`Dans votre base de données, la variable « moyen de transport » est codée de 1 à 6 par Qualtrics. Un camarade propose d'en calculer la moyenne. Que lui répondez-vous ?`,
      modele: r`La variable « moyen de transport » est mesurée sur une échelle nominale : les nombres de 1 à 6 servent uniquement d'étiquettes pour les catégories et sont définis par l'ordre des réponses dans le questionnaire. Une moyenne de ces codes n'a donc aucun sens : le cours ne liste les moyennes qu'à partir de l'échelle d'intervalle. Il faut décrire cette variable avec les statistiques de l'échelle nominale : fréquences, pourcentages, chi-carré.`,
      attendu: [r`Identifier l'échelle : <b>nominale</b>.`, r`Les nombres sont des <b>étiquettes</b> attribuées selon l'ordre des réponses.`, r`La moyenne n'a pas de sens ; utiliser <b>fréquences et pourcentages</b> (chi-carré).`] },

    /* ---------------- Échelles d'intervalle et de rapport ---------------- */
    { id: 'qt1', notion: 'quantitatives', enonce: r`Une échelle de satisfaction de 1 à 7 est traitée comme une échelle d'intervalle. Que suppose-t-on ?`, choix: [r`Que l'écart entre 2 et 3 représente la même différence de satisfaction que l'écart entre 6 et 7`, r`Qu'un score de 6 traduit deux fois plus de satisfaction qu'un score de 3`, r`Que les nombres indiquent un ordre, sans rien préciser des écarts`], bonne: 0,
      pourquoi: [r`Intervalle : des distances numériquement égales représentent des distances égales dans la caractéristique mesurée.`, r`« Deux fois plus » suppose un zéro absolu : c'est l'échelle de rapport.`, r`C'est la définition de l'échelle ordinale, qui n'autoriserait pas de moyenne.`] },
    { id: 'qt2', notion: 'quantitatives', enonce: r`Pour laquelle de ces variables la valeur 0 signifie-t-elle l'absence de la caractéristique ?`, choix: [r`Le nombre d'achats en ligne le mois dernier`, r`La température extérieure en °C le jour de l'enquête`, r`L'année de naissance du répondant`], bonne: 0,
      pourquoi: [r`0 achat = aucun achat : zéro absolu, échelle de rapport.`, r`0 °C est une température comme une autre : pas de zéro absolu (échelle d'intervalle).`, r`L'an 0 n'est pas une « absence d'âge » : le zéro est conventionnel.`] },
    { id: 'qt3', notion: 'quantitatives', enonce: r`La dépense mensuelle en euros est mesurée sur une échelle de rapport. D'après les listes du cours, quelles analyses peut-on lui appliquer ?`, choix: [r`Celles de toutes les autres échelles, du chi-carré à l'analyse de variance, plus des analyses plus sophistiquées`, r`Moyennes et écarts-types seulement : le chi-carré est réservé aux échelles qualitatives`, r`Exactement les mêmes qu'avec l'échelle d'intervalle, ni plus ni moins`], bonne: 0,
      pourquoi: [r`La liste du rapport reprend celle de l'intervalle (fréquences, chi-carré, moyennes, corrélation, analyse de variance) et ajoute les analyses plus sophistiquées.`, r`Le chi-carré figure dans la liste des quatre échelles.`, r`La liste du rapport a une ligne de plus : les analyses plus sophistiquées.`] },
    { id: 'qt4', notion: 'quantitatives', enonce: r`Pourquoi le thermomètre (°C) illustre-t-il l'échelle d'intervalle et non l'échelle de rapport ?`, choix: [r`Les écarts sont égaux (de 10 à 20 °C comme de 20 à 30 °C), mais 0 °C ne signifie pas l'absence de température`, r`Ses graduations sont des étiquettes : on ne peut pas comparer deux températures`, r`On ne peut pas calculer de moyenne de températures`], bonne: 0,
      pourquoi: [r`Distances égales sans vrai zéro : c'est exactement l'échelle d'intervalle.`, r`Les graduations sont ordonnées et régulières : ce ne sont pas des étiquettes.`, r`L'intervalle autorise moyennes et écarts-types : une température moyenne a du sens.`] },
    { id: 'qt5', notion: 'quantitatives', enonce: r`Q6 d'une enquête : « À combien de kilomètres environ habitez-vous de votre lieu de travail ? ___ km ». L'échelle de mesure est :`, choix: ['de rapport', r`d'intervalle`, 'ordinale'], bonne: 0,
      pourquoi: [r`La réponse est un nombre réel et 0 km signifie l'absence de distance : il y a un point zéro absolu.`, r`Une échelle d'intervalle n'a pas de véritable point zéro. Ici le zéro a un sens.`, r`Ce serait ordinal si la distance était demandée en tranches. Ici le répondant écrit le nombre exact.`] },
    { id: 'qt6', notion: 'quantitatives', enonce: r`Laquelle de ces moyennes a un sens d'après les listes du cours ?`, choix: [r`La moyenne de la température ressentie en °C`, r`La moyenne du rang de préférence (1er, 2e, 3e) d'une marque`, r`La moyenne des tranches de revenu codées de 1 à 4`], bonne: 0,
      pourquoi: [r`Échelle d'intervalle : moyennes et écarts-types sont permis, même sans zéro absolu.`, r`Un rang est ordinal : pas de moyenne dans la liste du cours.`, r`Des tranches codées restent ordinales : la moyenne des codes n'a pas de sens.`] },
    { id: 'qt7', notion: 'quantitatives', enonce: r`Tu as l'âge exact (en années) de 200 clients. Laquelle de ces analyses deviendrait impossible si tu ne disposais que de l'âge en tranches ?`, choix: [r`Une corrélation entre l'âge et la dépense`, r`Un chi-carré entre l'âge et le genre`, r`Un tableau de fréquences et de pourcentages de l'âge`], bonne: 0,
      pourquoi: [r`La corrélation n'apparaît qu'à partir de l'échelle d'intervalle. En tranches, l'âge devient ordinal.`, r`Le chi-carré est possible avec toutes les échelles, y compris des tranches.`, r`Fréquences et pourcentages sont possibles avec toutes les échelles.`] },
    { id: 'qt8', notion: 'quantitatives', enonce: r`Dépense mensuelle en streaming : un répondant indique 0 €, un autre 20 €, un troisième 40 €. Quelle affirmation est correcte ?`, choix: [r`Le troisième dépense deux fois plus que le deuxième : l'échelle de rapport le permet`, r`On peut seulement dire que le troisième dépense plus : c'est une échelle ordinale`, r`Le premier a une donnée manquante, qu'il faut exclure du calcul`], bonne: 0,
      pourquoi: [r`Les nombres sont des nombres réels, avec un zéro absolu (0 € = aucune dépense) : les rapports ont du sens.`, r`Un montant en euros n'est pas un simple ordre : les écarts et les rapports sont connus.`, r`0 € est une vraie réponse (aucune dépense). Une donnée manquante serait une cellule vide.`] },
    { id: 'qt9', notion: 'quantitatives', enonce: r`D'après les listes du cours, le chi-carré peut s'utiliser :`, choix: [r`avec les quatre échelles de mesure`, r`seulement avec les échelles qualitatives`, r`seulement avec les échelles quantitatives`], bonne: 0,
      pourquoi: [r`Le chi-carré figure dans la liste des statistiques de chacune des quatre échelles.`, r`Il figure aussi dans les listes des échelles d'intervalle et de rapport.`, r`Il figure aussi dans les listes des échelles nominale et ordinale.`] },
    { id: 'qt10', notion: 'quantitatives', enonce: r`Laquelle de ces variables est traitée dans ce cours comme une échelle d'intervalle, et non de rapport ?`, choix: [r`L'accord de 1 à 7 avec « Cette marque est innovante »`, r`Le nombre de visites en magasin le mois dernier`, r`Le temps passé sur le site, en secondes`], bonne: 0,
      pourquoi: [r`Échelle de Likert : traitée comme d'intervalle, sans zéro absolu.`, r`0 visite = aucune visite : zéro absolu, échelle de rapport.`, r`0 seconde = aucun temps passé : zéro absolu, échelle de rapport.`] },
    { id: 'qt11', notion: 'quantitatives', enonce: r`Tu veux calculer une corrélation entre deux variables. D'après les listes du cours, elles doivent être mesurées au minimum sur une échelle :`, choix: [r`d'intervalle`, 'ordinale', 'nominale'], bonne: 0,
      pourquoi: [r`« Corrélation et régression » apparaît à partir de l'échelle d'intervalle.`, r`Pour l'échelle ordinale, le cours liste seulement fréquences, pourcentages et chi-carré.`, r`Pour l'échelle nominale aussi : fréquences, pourcentages, chi-carré.`] },
    { id: 'o-qt1', notion: 'quantitatives', ouverte: true, enonce: r`Quelle différence y a-t-il entre une échelle d'intervalle et une échelle de rapport ? Illustrez par un exemple de chacune.`,
      modele: r`Sur une échelle d'intervalle, des distances numériquement égales sur l'échelle représentent des distances égales dans les caractéristiques mesurées, mais il n'y a pas de véritable point zéro : c'est le cas du thermomètre. L'échelle de rapport possède toutes les caractéristiques de l'échelle d'intervalle et, de plus, un point zéro absolu qui signifie l'absence de la caractéristique, par exemple le poids en kg ou une distance en km. Les deux sont des échelles quantitatives.`,
      attendu: [r`Intervalle : <b>distances égales</b>, mais <b>pas de véritable point zéro</b>.`, r`Rapport : mêmes caractéristiques, plus un <b>point zéro absolu</b> (= absence de la caractéristique).`, r`Un exemple correct pour chacune (thermomètre ; poids, taille, distance).`] },
    { id: 'o-qt2', notion: 'quantitatives', ouverte: true, enonce: r`Citez les quatre échelles de mesure, de la plus élémentaire à la plus riche, et indiquez les statistiques que le cours associe à chacune.`,
      modele: r`Les deux échelles qualitatives sont la nominale (les nombres sont des étiquettes) et l'ordinale (ordre significatif) : elles permettent les fréquences, les pourcentages et le chi-carré. Les deux échelles quantitatives sont l'intervalle (distances égales, pas de vrai zéro) et le rapport (zéro absolu). L'échelle d'intervalle ajoute les moyennes et écarts-types, la corrélation et la régression, et l'analyse de variance. L'échelle de rapport permet en plus des analyses plus sophistiquées.`,
      attendu: [r`L'ordre : <b>nominale, ordinale, intervalle, rapport</b>.`, r`Nominale et ordinale : <b>fréquences, pourcentages, chi-carré</b>.`, r`Intervalle : en plus, <b>moyennes et écarts-types, corrélation et régression, analyse de variance</b>.`, r`Rapport : en plus, analyses plus sophistiquées.`] },

    /* ---------------- Likert, types de question, transformation ---------------- */
    { id: 'lk1', notion: 'likert', enonce: r`Dans ton rapport, comment décrire le statut d'une échelle de Likert pour rester fidèle au cours ?`, choix: [r`Ordinale qualitative par nature, mais traitée comme une variable d'intervalle`, r`D'intervalle par nature, puisque ses points sont équidistants`, r`Ordinale, et donc décrite seulement avec des fréquences et des pourcentages`], bonne: 0,
      pourquoi: [r`C'est la formulation du cours : par nature ordinale, traitée comme d'intervalle en sciences sociales.`, r`Le cours ne dit pas qu'elle est d'intervalle par nature : il dit qu'on la traite ainsi.`, r`Ce serait le cas d'une vraie variable ordinale ; la Likert est traitée comme d'intervalle.`] },
    { id: 'lk2', notion: 'likert', enonce: r`Parce que les échelles de Likert sont traitées comme d'intervalle, que devient-il possible de faire avec deux indices de Likert ?`, choix: [r`Calculer une corrélation entre les deux indices`, r`Rien de plus qu'avec des variables ordinales : fréquences, pourcentages, chi-carré`, r`Affirmer qu'un score de 6 exprime deux fois plus d'accord qu'un score de 3`], bonne: 0,
      pourquoi: [r`Moyennes, écarts-types, corrélation et analyse de variance figurent dans la liste de l'échelle d'intervalle.`, r`C'est justement l'intérêt de les traiter comme d'intervalle : on dépasse la liste ordinale.`, r`Un rapport demande un zéro absolu : l'intervalle ne le permet pas.`] },
    { id: 'lk3', notion: 'likert', enonce: r`« Cette marque est : Démodée 1 2 3 4 5 6 7 Moderne ». Type de question et échelle de mesure dans ce cours ?`, choix: [r`Différentiel sémantique, échelle d'intervalle`, r`Échelle de Likert, échelle ordinale`, r`Différentiel sémantique, échelle ordinale`], bonne: 0,
      pourquoi: [r`Deux adjectifs opposés aux extrémités : différentiel sémantique, utilisé dans ce cours comme une variable d'intervalle.`, r`Une Likert mesure un degré d'accord avec une affirmation ; ici, on se place entre deux adjectifs.`, r`Comme la Likert, le différentiel sémantique est traité comme d'intervalle dans ce cours.`] },
    { id: 'lk4', notion: 'likert', enonce: r`« Possédez-vous une voiture ? Oui / Non ». Un camarade la classe en ordinale « parce que Oui indique plus de possession que Non ». D'après le tableau « Questions et échelles » ?`, choix: [r`Question dichotomique : échelle nominale`, r`Il a raison : Oui et Non sont ordonnés, l'échelle est ordinale`, r`Échelle d'intervalle, puisqu'il n'y a qu'un seul écart possible entre les deux réponses`], bonne: 0,
      pourquoi: [r`Le tableau du cours associe la question dichotomique à l'échelle nominale.`, r`Le cours ne range pas Oui / Non parmi les échelles ordinales : la dichotomique est nominale.`, r`Un seul écart ne fait pas une échelle d'intervalle : les réponses sont des catégories.`] },
    { id: 'lk5', notion: 'likert', enonce: r`Deux questions ouvertes : « Quel est votre restaurant préféré ? » et « Combien dépensez-vous par repas ? ___ € ». Échelles de mesure ?`, choix: [r`Nominale, puis de rapport`, r`Nominale dans les deux cas : une question ouverte donne toujours une échelle nominale`, r`De rapport dans les deux cas : toute réponse ouverte finit codée en nombres`], bonne: 0,
      pourquoi: [r`Le tableau du cours : question ouverte = nominale ou de rapport, selon que la réponse est un mot ou un nombre.`, r`C'est vrai seulement si la réponse est un mot. Un montant en euros donne une échelle de rapport.`, r`Coder des noms de restaurants donne des étiquettes : l'échelle reste nominale.`] },
    { id: 'lk6', notion: 'likert', enonce: r`« Placez le curseur entre 0 (pas du tout probable) et 100 (tout à fait probable). » Type de question et échelle d'après le tableau du cours ?`, choix: [r`Évaluation continue, échelle d'intervalle ou de rapport`, r`Échelle de Likert, échelle ordinale par nature`, r`Choix multiples, échelle ordinale de 0 à 100`], bonne: 0,
      pourquoi: [r`Le répondant se place librement sur un continuum : évaluation continue, intervalle ou rapport.`, r`Pas d'affirmation avec des degrés d'accord ; et même une Likert serait traitée comme d'intervalle dans ce cours.`, r`Il n'y a pas de réponses proposées à cocher : le répondant choisit n'importe quelle valeur.`] },
    { id: 'lk7', notion: 'likert', enonce: r`Tu as l'âge exact des répondants et tu veux comparer les « moins de 25 ans » et les « 25 ans et plus ». Que fais-tu ?`, choix: [r`Tu crées une nouvelle variable à deux groupes à partir de l'âge`, r`Rien : l'échelle d'une variable est fixée par la question posée`, r`Tu relances l'enquête avec une question en tranches d'âge`], bonne: 0,
      pourquoi: [r`Une variable quantitative peut toujours devenir qualitative en créant des sous-groupes de valeurs.`, r`L'interdit va dans l'autre sens : on ne peut pas passer de qualitatif à quantitatif.`, r`Inutile : les tranches se créent à partir de l'âge exact, sans nouvelle collecte.`] },
    { id: 'lk8', notion: 'likert', enonce: r`Pour le revenu, tu hésites entre une réponse libre en euros et cinq tranches. Laquelle suit le conseil du cours, et pourquoi ?`, choix: [r`La réponse libre : on pourra toujours créer des tranches ensuite, l'inverse est impossible`, r`Les tranches : une variable qualitative est plus simple à analyser`, r`Les deux se valent : on peut passer de l'une à l'autre dans Excel`], bonne: 0,
      pourquoi: [r`Le cours conseille de privilégier les variables quantitatives et de les transformer si nécessaire en catégories.`, r`C'est l'inverse du conseil du cours : la nominale et l'ordinale ont un faible pouvoir explicatif.`, r`On ne peut pas retrouver un revenu exact à partir d'une tranche.`] },
    { id: 'lk9', notion: 'likert', enonce: r`Tu as demandé l'âge en tranches (18-25 ans, 26-35 ans…). Plus tard, tu veux l'âge moyen exact. Est-ce possible ?`, choix: [r`Non : on ne peut pas transformer une variable qualitative en variable quantitative`, r`Oui, en faisant la moyenne des codes attribués par Qualtrics`, r`Oui, en prenant le milieu de la tranche la plus fréquente`], bonne: 0,
      pourquoi: [r`L'information exacte est perdue. C'est pourquoi le cours conseille de poser la question sous forme quantitative.`, r`Les codes 1, 2, 3… désignent des tranches, pas des âges.`, r`Le milieu d'une tranche n'est pas l'âge exact des répondants : l'information détaillée a été perdue au moment de poser la question.`] },
    { id: 'lk10', notion: 'likert', enonce: r`Laquelle de ces questions donne une échelle nominale ?`, choix: [r`« Quel est votre principal moyen de transport ? » (six réponses proposées)`, r`« Combien de temps mettez-vous pour aller au travail ? » (tranches de 15 minutes)`, r`« Mon supérieur me traite avec respect », de 1 à 7`], bonne: 0,
      pourquoi: [r`Choix multiples sans ordre entre les réponses : nominale.`, r`Les tranches sont ordonnées : ordinale.`, r`Échelle de Likert : traitée comme d'intervalle.`] },
    { id: 'lk11', notion: 'likert', enonce: r`« Quel âge avez-vous ? ___ ans ». Type de question et échelle de mesure ?`, choix: [r`Question ouverte, échelle de rapport`, r`Question ouverte, échelle nominale`, r`Question à évaluation continue, échelle d'intervalle`], bonne: 0,
      pourquoi: [r`Question ouverte dont la réponse est un nombre, avec un zéro absolu : rapport.`, r`Une question ouverte donne une nominale seulement si la réponse est un mot.`, r`Le répondant écrit un nombre ; il ne se place pas sur un curseur. Et l'âge a un vrai zéro.`] },
    { id: 'lk12', notion: 'likert', enonce: r`Avec les groupes du cours (peu de jours : 0 à 4 ; quelques jours : 5 à 7 ; plusieurs jours : plus de 7), un visiteur resté 7 jours à Lyon est classé dans :`, choix: ['Peu de jours', 'Plusieurs jours', 'Quelques jours'], bonne: 2,
      pourquoi: [r`« Peu de jours » s'arrête à 4 jours.`, r`« Plusieurs jours » commence au-delà de 7 jours, donc à partir de 8.`, r`7 jours est la borne haute du groupe « quelques jours » (de 5 à 7 jours).`] },
    { id: 'o-lk1', notion: 'likert', ouverte: true, enonce: r`Une échelle de Likert est-elle une variable qualitative ou quantitative ? Expliquez la position du cours.`,
      modele: r`Par nature, une échelle de Likert est une variable ordinale qualitative : ses réponses sont des degrés d'accord rangés dans un ordre. Mais en sciences sociales, les échelles de Likert sont traitées comme des variables d'intervalle, donc quantitatives. Dans ce cours, on utilise les échelles de Likert et le différentiel sémantique comme variables d'intervalle, ce qui autorise par exemple le calcul de moyennes et d'écarts-types.`,
      attendu: [r`Par nature : <b>ordinale qualitative</b>.`, r`En sciences sociales et dans ce cours : traitée comme <b>variable d'intervalle</b>.`, r`Même règle pour le <b>différentiel sémantique</b>.`, r`Conséquence : statistiques de l'échelle d'intervalle (moyennes, écarts-types…).`] },
    { id: 'o-lk2', notion: 'likert', ouverte: true, enonce: r`Vous préparez un questionnaire et hésitez entre « Quel âge avez-vous ? » en réponse libre chiffrée et une question avec des tranches d'âge. Que recommandez-vous, et pourquoi ?`,
      modele: r`Je recommande la question ouverte chiffrée, qui donne une variable quantitative. Les variables quantitatives permettent de réaliser davantage d'analyses statistiques, et elles peuvent toujours être transformées ensuite en variables qualitatives en créant des sous-groupes de valeurs (des tranches d'âge). L'inverse n'est pas possible : on ne peut pas transformer une variable qualitative en variable quantitative, donc l'âge exact serait perdu.`,
      attendu: [r`Recommander la forme <b>quantitative</b>.`, r`Elle permet <b>davantage d'analyses statistiques</b>.`, r`Quantitative vers qualitative : toujours possible (<b>sous-groupes de valeurs</b>).`, r`Qualitative vers quantitative : <b>impossible</b>.`] },
    { id: 'o-lk3', notion: 'likert', ouverte: true, enonce: r`Pour chacune de ces trois questions, donnez le type de question et l'échelle de mesure : (a) « Quel est le niveau d'études le plus élevé que vous avez atteint ? » avec quatre diplômes proposés ; (b) « À combien de kilomètres habitez-vous de votre lieu de travail ? » avec une réponse libre en km ; (c) « Mon supérieur hiérarchique direct me traite avec respect », accord de 1 à 7.`,
      modele: r`(a) C'est une question à choix multiples mesurée sur une échelle ordinale : les diplômes sont rangés dans un ordre significatif. (b) C'est une question ouverte mesurée sur une échelle de rapport : la réponse est un nombre réel et zéro kilomètre signifie l'absence de distance. (c) C'est une échelle de Likert, traitée dans ce cours comme une échelle d'intervalle. (Ces questions viennent de la Remise 4, dont le corrigé n'est pas fourni : le classement applique le tableau « Questions et échelles » et les définitions du cours.)`,
      attendu: [r`(a) Choix multiples, échelle <b>ordinale</b>.`, r`(b) Question ouverte, échelle <b>de rapport</b>.`, r`(c) Échelle de Likert, échelle <b>d'intervalle</b>.`, r`Être précis : « qualitatif » ou « quantitatif » ne suffit pas.`] },

    /* ---------------- La base de données ---------------- */
    { id: 'bd1', notion: 'base', enonce: r`Tu veux la proportion de femmes dans l'échantillon. Dans la base de données, sur quoi travailles-tu ?`, choix: [r`Sur une colonne : la variable genre, toutes lignes confondues`, r`Sur une ligne : celle qui regroupe les réponses des femmes`, r`Sur une cellule : celle où Qualtrics inscrit le total de femmes`], bonne: 0,
      pourquoi: [r`Une colonne = les réponses de toutes les personnes à une question. On y compte les femmes.`, r`Une ligne correspond aux réponses d'une seule personne, pas d'un groupe.`, r`La base ne contient que les réponses brutes : les totaux se calculent ensuite.`] },
    { id: 'bd2', notion: 'base', enonce: r`Base de 150 répondants. 12 d'entre eux n'ont pas répondu à Q5. Combien de cellules remplies compte la colonne Q5, sans la ligne de titre ?`, choix: [r`138`, r`150`, r`12`], bonne: 0,
      pourquoi: [r`La colonne a une cellule par répondant (150), dont 12 vides : 150 − 12 = 138.`, r`150, c'est le nombre total de cellules de la colonne, vides comprises.`, r`12, c'est le nombre de cellules vides.`] },
    { id: 'bd3', notion: 'base', enonce: r`« La matrice comporte k × j cellules. » Tu ajoutes 50 répondants à l'échantillon. Qu'est-ce qui change ?`, choix: [r`j augmente de 50, k ne change pas : la matrice gagne 50 × k cellules`, r`k augmente de 50, j ne change pas : la matrice gagne 50 × j cellules`, r`j augmente de 50 : la matrice gagne 50 cellules`], bonne: 0,
      pourquoi: [r`j = lignes = taille de l'échantillon ; k = colonnes = variables. Chaque nouveau répondant ajoute une ligne de k cellules.`, r`Tu as inversé k et j : k est le nombre de variables.`, r`Chaque nouvelle ligne contient k cellules, pas une seule.`] },
    { id: 'bd4', notion: 'base', enonce: r`La base du cours compte 14 variables et 226 clients ; 97 cellules sont vides. Combien de cellules contiennent une réponse ?`, choix: [r`3 067`, r`3 164`, r`3 261`], bonne: 0,
      pourquoi: [r`14 × 226 = 3 164 cellules, dont 97 vides : 3 164 − 97 = 3 067.`, r`3 164, c'est le total des cellules : tu as oublié de retirer les vides.`, r`Tu as ajouté les cellules vides au lieu de les retirer.`],
      correction: [[r`Nombre total de cellules : k × j.`, r`14 \times 226 = 3\,164`], [r`On retire les cellules vides.`, r`3\,164 - 97 = 3\,067`]] },
    { id: 'bd5', notion: 'base', gen: () => {
        const k = entier(8, 15), j = tirer([100, 120, 150, 200]), m = entier(2, 6);
        return { enonce: r`Un questionnaire de ${k} questions est rempli par ${j} personnes. Au nettoyage, ${m} répondants sont supprimés. Combien de cellules compte la base finale ?`,
          choix: [fr(k * (j - m)), fr(k * j - m), fr(k * j)].map(x => '$' + x + '$'), bonne: 0,
          pourquoi: [r`Il reste ${j - m} observations (lignes) de ${k} variables : ${k} × ${j - m} = ${nb(k * (j - m))}.`, r`Tu as retiré ${m} cellules, mais chaque répondant supprimé est une ligne entière de ${k} cellules.`, r`C'est la base avant nettoyage : les ${m} lignes supprimées n'y sont plus.`],
          correction: [[r`Observations restantes.`, r`j = ${j} - ${m} = ${j - m}`], [r`On multiplie par le nombre de variables.`, r`k \times j = ${k} \times ${j - m} = ${fr(k * (j - m))}`]] };
      } },
    { id: 'bd7', notion: 'base', enonce: r`Un groupe a d'abord créé ses indices composites, puis supprimé les répondants qui avaient échoué au contrôle d'attention. Par rapport à l'ordre du cours ?`, choix: [r`Il a inversé deux étapes : le nettoyage vient avant la reformulation et le recodage`, r`C'est l'ordre du cours : on recode avant de nettoyer`, r`Il a inversé deux étapes : le nettoyage vient après la sélection de la stratégie d'analyse`], bonne: 0,
      pourquoi: [r`Ordre : vérification, nettoyage, codage, reformulation et recodage, stratégie d'analyse. Le nettoyage arrive en deuxième.`, r`Le nettoyage est la 2e étape, la reformulation et le recodage la 4e.`, r`La sélection de la stratégie d'analyse est la dernière étape, pas le nettoyage.`] },
    { id: 'bd8', notion: 'base', enonce: r`Juste avant d'analyser, tu relis le questionnaire et notes : « Q8 et Q9 : chi-carré ; Q11 : moyenne ». À quelle étape de la préparation es-tu ?`, choix: [r`Sélection de la stratégie d'analyse des données`, r`Codage`, r`Reformulation des variables et recodage`], bonne: 0,
      pourquoi: [r`Dernière étape : se familiariser avec le questionnaire afin de définir les analyses appropriées.`, r`Le codage transforme les questions ouvertes en variables catégorielles ; il ne choisit pas les analyses.`, r`Cette étape redéfinit des catégories ou crée des variables ; elle ne choisit pas les analyses.`] },
    { id: 'bd9', notion: 'base', enonce: r`Tu calcules la part de cellules vides de la base. À quelle étape de la préparation es-tu ?`, choix: [r`Vérification du questionnaire`, r`Nettoyage des données`, r`Reformulation des variables et recodage`], bonne: 0,
      pourquoi: [r`On vérifie l'exhaustivité de la base : on repère et on compte les données manquantes.`, r`Le nettoyage supprime les données non satisfaisantes ; compter les vides vient avant.`, r`Le recodage modifie des variables ; il ne mesure pas l'exhaustivité.`] },
    { id: 'o-bd1', notion: 'base', ouverte: true, enonce: r`Décrivez la structure d'une base de données issue d'un questionnaire. Illustrez avec la base utilisée en cours.`,
      modele: r`La base de données est l'ensemble des réponses recueillies auprès de toutes les personnes interrogées. C'est une matrice où les lignes représentent les observations (les réponses d'une personne) et les colonnes les variables (les réponses de tout l'échantillon à une question). Elle comporte k * j cellules, k étant le nombre de variables et j la taille de l'échantillon. La base du cours compte 14 variables et 226 clients, soit 3 164 cellules.`,
      attendu: [r`Une <b>matrice</b>.`, r`Lignes = <b>observations</b> ; colonnes = <b>variables</b>.`, r`<b>k * j</b> cellules : k variables, j taille de l'échantillon.`, r`Exemple : 14 variables, 226 clients, 3 164 cellules.`] },
    { id: 'o-bd2', notion: 'base', ouverte: true, enonce: r`Citez dans l'ordre les cinq étapes de préparation de la base de données et dites en quelques mots ce que recouvre chacune.`,
      modele: r`La vérification du questionnaire consiste à vérifier l'exhaustivité de la base, c'est-à-dire les données manquantes. Le nettoyage des données supprime les données non satisfaisantes. Le codage transforme les questions ouvertes en variables catégorielles. La reformulation des variables et le recodage redéfinissent les catégories de certaines variables ou en créent de nouvelles. Enfin, la sélection de la stratégie d'analyse demande de se familiariser avec le questionnaire pour définir les analyses appropriées.`,
      attendu: [r`Les cinq étapes <b>dans l'ordre</b>.`, r`Vérification : <b>exhaustivité</b> de la base (données manquantes).`, r`Nettoyage : <b>suppression</b> des données non satisfaisantes.`, r`Codage : questions ouvertes en <b>variables catégorielles</b> ; recodage : redéfinir des catégories ou <b>créer de nouvelles variables</b>.`, r`Stratégie d'analyse : définir les analyses appropriées.`] },

    /* ---------------- Les données manquantes ---------------- */
    { id: 'mq1', notion: 'manquantes', enonce: r`Q3 « Nombre d'enfants » : un répondant a 0, un autre a une cellule vide. Que représentent-ils ?`, choix: [r`Le 0 est une vraie réponse ; la cellule vide est une donnée manquante`, r`Les deux sont des données manquantes, à signaler dans le rapport`, r`Les deux signifient « aucun enfant » et se comptent de la même façon`], bonne: 0,
      pourquoi: [r`0 enfant est une vraie réponse. Une cellule vide représente une donnée manquante.`, r`Seule la cellule vide est une donnée manquante : une cellule contenant 0 n'est pas vide.`, r`Une cellule vide ne dit pas que le répondant n'a pas d'enfant : elle dit qu'on ne connaît pas sa réponse.`] },
    { id: 'mq2', notion: 'manquantes', enonce: r`Trois bases : A = 3 % de données manquantes, B = 9 %, C = 14 %. D'après le cours, laquelle pose un problème particulier ?`, choix: [r`C seulement`, r`B et C, car le seuil est de 5 %`, r`Les trois : toute donnée manquante compromet les résultats`], bonne: 0,
      pourquoi: [r`Le seuil du cours est 10 % : seule C le dépasse.`, r`Le seuil est 10 %, pas 5 % (5 % est le seuil des valeurs p, une autre notion).`, r`En dessous de 10 %, les manquantes ne sont pas considérées comme problématiques : la base du cours (3,07 %) est conservée.`] },
    { id: 'mq3', notion: 'manquantes', enonce: r`La base du cours compte 97 cellules vides. Que représente ce nombre ?`, choix: [r`Le nombre de données manquantes dans toute la base`, r`Le nombre de répondants ayant au moins une donnée manquante`, r`Le pourcentage de données manquantes de la base`], bonne: 0,
      pourquoi: [r`On compte des cellules vides, pas des personnes : chaque cellule vide est une donnée manquante.`, r`Un même répondant peut avoir plusieurs cellules vides : 97 cellules ne font pas 97 personnes.`, r`Pour un pourcentage, il faut encore diviser par le nombre total de cellules.`] },
    { id: 'mq6', notion: 'manquantes', enonce: r`La base du cours compte 3,07 % de données manquantes. Comment interpréter ce résultat ?`, choix: [r`C'est problématique : toute donnée manquante invalide l'étude`, r`Ce n'est pas considéré comme problématique : c'est bien inférieur au seuil de 10 %`, r`Il faut supprimer toutes les observations incomplètes avant toute analyse`], bonne: 1,
      pourquoi: [r`Le cours fixe un seuil : c'est au-delà de 10 % que les données manquantes deviennent particulièrement problématiques.`, r`La présence de ces valeurs manquantes ne devrait pas affecter substantiellement les résultats des analyses statistiques.`, r`Dans la phrase modèle du cours, ces observations sont au contraire conservées dans le jeu de données.`] },
    { id: 'mq7', notion: 'manquantes', enonce: r`Échantillon de 120 : Q4 a 5 réponses manquantes, Q6 en a 8 (jamais chez les mêmes répondants). Avec la suppression par paire, tu calcules la moyenne de Q4, puis celle de Q6. Sur combien de répondants porte chaque moyenne ?`, choix: [r`115 pour Q4 et 112 pour Q6`, r`107 pour les deux`, r`120 pour les deux`], bonne: 0,
      pourquoi: [r`Par paire, un répondant n'est exclu que des analyses impliquant la variable qui lui manque : 120 − 5 = 115, puis 120 − 8 = 112. La taille de l'échantillon varie d'une analyse à l'autre.`, r`Ce serait une suppression par liste : retirer partout les 13 répondants incomplets.`, r`Les réponses manquantes ne sont pas remplacées : elles sont écartées du calcul.`] },
    { id: 'mq8', notion: 'manquantes', enonce: r`Avec une suppression par liste (casewise), que devient un répondant qui n'a sauté qu'une question sur 14 ?`, choix: [r`Il est exclu de toutes les analyses`, r`Il est exclu seulement des analyses qui utilisent cette question`, r`Il est conservé : sa réponse manquante est remplacée par le point médian`], bonne: 0,
      pourquoi: [r`Casewise : toute observation contenant une ou plusieurs valeurs manquantes est exclue de l'analyse.`, r`C'est la suppression par paire (pairwise).`, r`C'est la substitution par une valeur neutre.`] },
    { id: 'mq9', notion: 'manquantes', enonce: r`Tu remplaces les 20 réponses manquantes d'une Likert de 1 à 7 par 4, le point médian. Quel est le risque cité par le cours ?`, choix: [r`Réduire artificiellement la variabilité des données`, r`Faire varier la taille de l'échantillon d'une analyse à l'autre`, r`Exclure entièrement ces 20 répondants de toutes les analyses`], bonne: 0,
      pourquoi: [r`La substitution par une valeur neutre conserve toutes les observations, mais peut affecter la variabilité des données.`, r`C'est l'inconvénient de la suppression par paire.`, r`C'est ce que fait la suppression par liste ; la substitution, elle, garde tout le monde.`] },
    { id: 'mq10', notion: 'manquantes', enonce: r`Ton rapport annonce n = 223, mais la moyenne de Q6 est calculée sur 215 répondants et celle de Q9 sur 219. Quelle méthode explique ces écarts ?`, choix: [r`La suppression par paire`, r`La suppression par liste`, r`La substitution par une valeur neutre`], bonne: 0,
      pourquoi: [r`Chaque analyse garde ceux qui ont répondu à la variable concernée : la taille de l'échantillon varie d'une analyse à l'autre.`, r`Par liste, la même taille réduite s'appliquerait à toutes les analyses.`, r`Avec une substitution, aucune réponse ne manque : on aurait 223 partout.`] },
    { id: 'mq11', notion: 'manquantes', enonce: r`Ton échantillon est petit et beaucoup de répondants ont sauté au moins une question. Quelle méthode risque le plus de poser problème ?`, choix: ['La suppression par liste (casewise)', 'La suppression par paire (pairwise)', 'La substitution par une valeur neutre'], bonne: 0,
      pourquoi: [r`Elle réduit la taille de l'échantillon, ce qui peut poser problème si celui-ci est petit.`, r`La suppression par paire conserve davantage de données que la suppression par liste.`, r`La substitution conserve toutes les observations du jeu de données.`] },
    { id: 'mq12', notion: 'manquantes', gen: () => {
        const n = tirer([40, 80, 100, 200]), k = tirer([10, 20, 25]), p = tirer([4, 6, 8, 12, 15, 20]), b = p * n * k / 100, haut = p > 10;
        const concl = h => h ? r`au-dessus du seuil de 10 %, c'est particulièrement problématique` : r`sous le seuil de 10 %, ce n'est pas considéré comme problématique`;
        return { enonce: r`Une base compte ${n} répondants et ${k} variables. La base compte ${nb(b)} cellules vides. Quelle est la part de données manquantes, et que conclure ?`,
          choix: [r`${p} % : ${concl(haut)}`, r`${p} % : ${haut ? r`sous le seuil de 25 % fixé par le cours, ce n'est pas problématique` : r`il faut supprimer par liste toutes les observations incomplètes`}`, r`${nb(p / 100, 2)} % : ${concl(false)}`], bonne: 0,
          pourquoi: [r`${n} × ${k} = ${nb(n * k)} cellules ; ${nb(b)} ÷ ${nb(n * k)} = ${nb(p / 100, 2)}, soit ${p} %. Le seuil du cours est 10 %.`, haut ? r`Le seuil du cours est 10 %, pas 25 %.` : r`Sous 10 %, le cours ne considère pas les manquantes comme problématiques : la base est conservée.`, r`Erreur de conversion : ${nb(p / 100, 2)} est une proportion ; en pourcentage, cela fait ${p} %.`],
          correction: [[r`Nombre total de cellules.`, r`${n} \times ${k} = ${fr(n * k)}`], [r`Part de cellules vides.`, r`${fr(b)} \div ${fr(n * k)} = ${fr(p / 100)}`]] };
      } },
    { id: 'mq14', notion: 'manquantes', enonce: r`Un répondant coche « Neutre » (4) à toutes les affirmations de Q11. Un autre ferme le questionnaire après Q5. Lequel crée des données manquantes ?`, choix: [r`Seulement le second : ses cellules après Q5 restent vides`, r`Les deux : une réponse neutre équivaut à une absence de réponse`, r`Seulement le premier : ses réponses identiques ne sont pas exploitables`], bonne: 0,
      pourquoi: [r`Abandonner le questionnaire avant la fin laisse des cellules vides : ce sont des données manquantes.`, r`4 est une vraie réponse, enregistrée dans la base : la cellule n'est pas vide.`, r`Ses cellules sont remplies. Des réponses identiques ne sont pas des données manquantes.`] },
    { id: 'o-mq1', notion: 'manquantes', ouverte: true, enonce: r`Une base de 226 répondants et 14 variables contient 97 cellules vides, soit environ 3,07 % des cellules. Expliquez comment ce pourcentage est obtenu et interprétez-le.`,
      modele: r`On compte les cellules vides (les données manquantes), puis on divise par le nombre total de cellules, obtenu en multipliant le nombre de lignes (répondants) par le nombre de colonnes (variables) : 97 / (226 fois 14) = 97 / 3 164, soit environ 3,07 %. Ce pourcentage est bien inférieur au seuil couramment utilisé de 10 %. La quantité de données manquantes n'est donc pas considérée comme problématique et ne devrait pas affecter substantiellement les résultats des analyses statistiques.`,
      attendu: [r`On compte les <b>cellules vides</b>.`, r`Division par le <b>nombre total de cellules</b> : lignes multipliées par colonnes.`, r`Comparaison au <b>seuil de 10 %</b>.`, r`Conclusion : <b>pas problématique</b>, les résultats ne devraient pas être substantiellement affectés.`] },
    { id: 'o-mq2', notion: 'manquantes', ouverte: true, enonce: r`Présentez les trois méthodes de traitement des données manquantes, avec la limite de chacune.`,
      modele: r`La substitution par une valeur neutre remplace les valeurs manquantes par une réponse neutre, par exemple le point médian d'une échelle de Likert : elle conserve toutes les observations mais peut affecter la variabilité des données. La suppression par paire (pairwise) n'exclut l'observation que des analyses impliquant la variable manquante : elle conserve davantage de données, mais la taille de l'échantillon varie d'une analyse à l'autre ; c'est la méthode d'Excel. La suppression par liste (casewise) exclut toute observation contenant une valeur manquante : elle réduit la taille de l'échantillon, ce qui pose problème s'il est petit.`,
      attendu: [r`<b>Substitution par une valeur neutre</b> : conserve tout, mais peut affecter la variabilité.`, r`<b>Suppression par paire (pairwise)</b> : exclusion des seules analyses concernées ; taille d'échantillon variable ; méthode d'Excel.`, r`<b>Suppression par liste (casewise)</b> : observation entière exclue ; réduit l'échantillon.`] },
    { id: 'o-mq3', notion: 'manquantes', ouverte: true, enonce: r`Pourquoi faut-il vérifier l'exhaustivité de la base de données avant toute analyse ?`,
      modele: r`Les observations peuvent être incomplètes parce que les participants sautent des questions, ne sont pas en mesure de fournir une réponse ou abandonnent le questionnaire avant la fin. Ces cellules vides sont des données manquantes, qui peuvent biaiser les analyses statistiques. Elles deviennent particulièrement problématiques lorsqu'elles dépassent 10 % du jeu de données, car elles peuvent compromettre la validité et la fiabilité des résultats. Il faut donc calculer leur pourcentage et décider comment les traiter.`,
      attendu: [r`Les causes : questions sautées, incapacité à répondre, abandon.`, r`Les données manquantes peuvent <b>biaiser</b> les analyses.`, r`Seuil de <b>10 %</b> : validité et fiabilité compromises au-delà.`, r`Il faut <b>calculer le pourcentage</b> et choisir un traitement.`] },

    /* ---------------- Nettoyage et contrôle d'attention ---------------- */
    { id: 'nt1', notion: 'nettoyage', enonce: r`Laquelle de ces opérations relève de l'étape « nettoyage des données » ?`, choix: [r`Supprimer les 3 répondants qui ont échoué au contrôle d'attention`, r`Remplacer « Non » = 2 par 0 dans la colonne Q8`, r`Classer les réponses à « Pourquoi ce choix ? » en cinq catégories`], bonne: 0,
      pourquoi: [r`Le nettoyage consiste à supprimer les données non satisfaisantes.`, r`C'est un recodage (variable muette).`, r`C'est le codage d'une question ouverte (analyse de contenu).`] },
    { id: 'nt2', notion: 'nettoyage', enonce: r`Lequel de ces cas justifie, selon le cours, de supprimer une observation ?`, choix: [r`Le répondant a donné la note maximale à toutes les questions de Likert`, r`Le répondant a échoué au contrôle d'attention`, r`Le répondant a répondu « Non » à une question dichotomique`], bonne: 1,
      pourquoi: [r`Le cours ne cite pas ce cas. Il cite la suppression par liste et l'échec au contrôle d'attention.`, r`Les réponses des participants qui ne font pas preuve d'une attention suffisante peuvent compromettre la qualité des données.`, r`« Non » est une réponse valide.`] },
    { id: 'nt3', notion: 'nettoyage', enonce: r`Contrôle : « Si vous lisez attentivement, sélectionnez 1 ». Dans la colonne de ce contrôle, on relève deux 3, un 6 et quatre cellules vides ; toutes les autres valent 1. Combien d'échecs au contrôle d'attention ?`, choix: [r`3 : les cellules vides sont des données manquantes`, r`7 : toute réponse autre que 1 est un échec`, r`4 : seules les cellules vides prouvent l'inattention`], bonne: 0,
      pourquoi: [r`Échouer, c'est sélectionner une autre réponse que celle demandée : deux 3 et un 6. Les vides relèvent des données manquantes. Dans la base du cours, la colonne Attention Check a aussi deux cellules vides, et le cours ne compte que 3 échecs (un 3, un 4, un 7).`, r`Une cellule vide n'est pas une réponse : le répondant n'a rien sélectionné du tout.`, r`L'échec se lit sur les réponses incorrectes (2 à 7), pas sur les cellules vides.`] },
    { id: 'nt5', notion: 'nettoyage', enonce: r`Tu as supprimé trois lignes directement dans le fichier exporté, puis enregistré. On te demande de vérifier les réponses d'un des répondants supprimés. Quelle règle du cours as-tu enfreinte ?`, choix: [r`Conserver une copie du jeu de données brut et nettoyer sur une copie distincte`, r`Remplacer les réponses incorrectes au contrôle par la bonne réponse plutôt que supprimer`, r`Ne supprimer aucune observation tant que les manquantes dépassent 10 %`], bonne: 0,
      pourquoi: [r`Ne jamais modifier directement le jeu de données brut : le nettoyage se fait sur une copie.`, r`On ne corrige pas les réponses d'un répondant inattentif : on supprime son observation.`, r`Cette règle n'existe pas : le seuil de 10 % porte sur l'interprétation des manquantes, pas sur le nettoyage.`] },
    { id: 'nt6', notion: 'nettoyage', enonce: r`Base de 226 répondants et 14 variables. 3 répondants échouent au contrôle d'attention et sont supprimés. Combien d'observations et de cellules compte la base nettoyée ?`, choix: [r`223 observations, 3 122 cellules`, r`223 observations, 3 164 cellules`, r`226 observations, 3 122 cellules`], bonne: 0,
      pourquoi: [r`226 − 3 = 223 lignes ; 223 × 14 = 3 122 cellules.`, r`3 164 = 226 × 14 : c'est le nombre de cellules avant nettoyage.`, r`Les 3 répondants supprimés ne sont plus des observations de la base.`],
      correction: [[r`Observations restantes.`, r`226 - 3 = 223`], [r`Cellules.`, r`223 \times 14 = 3\,122`]] },
    { id: 'nt7', notion: 'nettoyage', enonce: r`Quelle mention de rapport respecte les exigences du cours ?`, choix: [r`« 3,07 % de données manquantes, conservées car sous le seuil de 10 % ; 3 répondants supprimés pour échec au contrôle d'attention ; n = 223. »`, r`« L'échantillon final compte 223 participants, tous attentifs ; les données manquantes ont été écartées et ne sont pas mentionnées. »`, r`« 3 répondants supprimés ; les données manquantes ont été remplacées par le point médian de chaque échelle ; n = 226. »`], bonne: 0,
      pourquoi: [r`Le rapport doit donner le pourcentage de manquantes, le nombre d'observations supprimées et la raison de leur suppression.`, r`Il manque le pourcentage de manquantes et la raison des suppressions.`, r`Après 3 suppressions, n ne peut pas valoir 226 ; et le cours conserve les manquantes, il ne les remplace pas.`] },
    { id: 'nt8', notion: 'nettoyage', enonce: r`Un répondant a échoué au contrôle d'attention mais a répondu à toutes les autres questions. Pourquoi le supprimer quand même ?`, choix: [r`Ses réponses peuvent avoir été données au hasard et compromettre la qualité des données`, r`Il augmente le pourcentage de données manquantes`, r`Il ne faut pas le supprimer : seules les observations incomplètes sont retirées`], bonne: 0,
      pourquoi: [r`Le contrôle d'attention sert à repérer les réponses peu fiables, qui peuvent compromettre la qualité des données.`, r`Il a tout rempli : il n'ajoute aucune donnée manquante.`, r`C'est l'inverse : le cours conserve les observations incomplètes (sous 10 %) et supprime les inattentifs.`] },
    { id: 'nt9', notion: 'nettoyage', enonce: r`Dans la phrase modèle du rapport, pourquoi les observations comportant des données manquantes sont-elles conservées ?`, choix: [r`Parce que la suppression par liste les retire déjà de toutes les analyses`, r`Parce que ces répondants avaient réussi le contrôle d'attention`, r`Parce que leur proportion (environ 3 %) restait sous le seuil de 10 %`], bonne: 2,
      pourquoi: [r`La phrase modèle ne parle pas de suppression par liste : elle conserve ces observations, et la raison donnée est le seuil de 10 %.`, r`La raison donnée dans la phrase modèle est le seuil de 10 %, pas le contrôle d'attention.`, r`« Étant donné que la proportion de valeurs manquantes était inférieure au seuil communément admis de 10 %, ces observations ont été conservées ».`] },
    { id: 'nt10', notion: 'nettoyage', enonce: r`Q10 d'une enquête : « Pour confirmer que vous lisez attentivement les questions, veuillez sélectionner "D'accord" pour cette affirmation. » Un répondant coche « Neutre ». Que conclure ?`, choix: [r`Il a échoué au test d'attention`, r`Il a une opinion neutre, on garde sa réponse telle quelle`, r`C'est une donnée manquante`], bonne: 0,
      pourquoi: [r`Il n'a pas sélectionné la réponse demandée : son observation doit être envisagée pour suppression.`, r`Cet item ne mesure pas une opinion : il vérifie que la consigne a été lue.`, r`La cellule n'est pas vide, il a bien répondu.`] },
    { id: 'o-nt1', notion: 'nettoyage', ouverte: true, enonce: r`Qu'est-ce qu'un contrôle d'attention, et que fait-on des répondants qui y échouent ?`,
      modele: r`Un contrôle d'attention est un item du questionnaire qui demande une réponse précise, par exemple « Si vous lisez attentivement cette question, veuillez sélectionner 1 ». Les participants qui sélectionnent une autre réponse sont considérés comme ayant échoué : ils n'ont peut-être pas répondu au questionnaire avec attention. Leurs observations doivent être supprimées pour garantir la qualité et la fiabilité des données. On le fait sur une copie du jeu de données, jamais sur le jeu brut, et on indique le nombre d'observations supprimées dans le rapport.`,
      attendu: [r`Un item qui demande une <b>réponse précise</b> (exemple du cours).`, r`Toute autre réponse = <b>échec</b>.`, r`Les observations sont <b>supprimées</b> pour garantir la qualité et la fiabilité des données.`, r`Travail sur une <b>copie</b> ; nombre de suppressions indiqué dans le <b>rapport</b>.`] },
    { id: 'o-nt2', notion: 'nettoyage', ouverte: true, enonce: r`Votre base contient environ 3 % de données manquantes et trois participants ont échoué au contrôle d'attention. Rédigez la mention à insérer dans votre rapport de recherche.`,
      modele: r`Une évaluation de l'exhaustivité des données a révélé qu'environ 3 % des données étaient manquantes. Étant donné que la proportion de valeurs manquantes était inférieure au seuil communément admis de 10 %, ces observations ont été conservées dans le jeu de données. Le jeu de données original comprenait également trois participants ayant échoué au contrôle d'attention. Ces observations ont été supprimées du jeu de données et exclues de toutes les analyses ultérieures.`,
      attendu: [r`Le <b>pourcentage de données manquantes</b> (environ 3 %).`, r`La comparaison au <b>seuil de 10 %</b> et la décision de conserver ces observations.`, r`Le <b>nombre d'observations supprimées</b> (trois).`, r`La <b>raison</b> de la suppression : échec au contrôle d'attention.`] },
    { id: 'o-nt3', notion: 'nettoyage', ouverte: true, enonce: r`Pourquoi ne faut-il jamais nettoyer directement le jeu de données brut ? Décrivez la marche à suivre.`,
      modele: r`Conserver une copie du jeu de données original (brut) garantit que les données originales restent disponibles si l'on doit revenir sur ses décisions de nettoyage ou les vérifier. La marche à suivre : sélectionner et copier l'ensemble du jeu de données, le coller dans une nouvelle feuille de calcul, puis effectuer le nettoyage et l'analyse sur cette copie. Sur la base du cours, on y supprime les 3 répondants ayant échoué au contrôle d'attention, ce qui laisse 223 participants.`,
      attendu: [r`Les données originales doivent rester <b>disponibles</b> pour revenir sur les décisions ou les vérifier.`, r`Copier la base dans une <b>nouvelle feuille de calcul</b>.`, r`Nettoyer et analyser <b>sur la copie</b>.`] },

    /* ---------------- Codage, recodage, indice composite ---------------- */
    { id: 'rc1', notion: 'recodage', enonce: r`Q15 : « Pourquoi avez-vous choisi cet hôtel ? » (réponse libre). Que fait l'étape de codage ?`, choix: [r`Elle classe les réponses en quelques catégories (prix, emplacement…), qui forment une variable nominale`, r`Elle attribue à chaque réponse une note de 1 à 7, qui forme une variable d'intervalle`, r`Elle supprime la question, car une réponse ouverte ne s'analyse pas quantitativement`], bonne: 0,
      pourquoi: [r`Le codage transforme les réponses aux questions ouvertes en variables nominales analysables quantitativement.`, r`Des motifs n'ont ni ordre ni distance : la variable obtenue est nominale.`, r`C'est justement le rôle du codage de rendre ces réponses analysables.`] },
    { id: 'rc2', notion: 'recodage', enonce: r`Classer systématiquement 300 réponses ouvertes en catégories significatives : comment s'appelle cette technique, et à quelle étape intervient-elle ?`, choix: [r`L'analyse de contenu, pendant le codage`, r`La mise à l'échelle, pendant le recodage`, r`L'analyse de contenu, pendant le nettoyage`], bonne: 0,
      pourquoi: [r`L'analyse de contenu sert à coder les questions ouvertes.`, r`La mise à l'échelle crée un continuum ; elle ne classe pas des réponses libres.`, r`Le nettoyage supprime des données non satisfaisantes ; il ne classe pas les réponses.`] },
    { id: 'rc3', notion: 'recodage', enonce: r`Après le recodage muet de Q8 (Oui / Non), une cellule vaut 0. Que signifie-t-elle ?`, choix: [r`Le répondant a répondu Non`, r`Le répondant n'a pas répondu à Q8`, r`Le répondant a répondu Oui, recodé de 1 en 0`], bonne: 0,
      pourquoi: [r`Variable muette du cours : Oui = 1, Non = 0.`, r`Une absence de réponse reste une cellule vide, pas un 0.`, r`Oui garde le code 1 ; seul Non (2) devient 0.`] },
    { id: 'rc5', notion: 'recodage', enonce: r`Lesquels de ces éléments peut-on regrouper dans un même indice composite ?`, choix: [r`Trois affirmations de 1 à 7 qui mesurent toutes la confiance envers l'entreprise`, r`L'âge, le revenu et le nombre d'enfants, tous trois quantitatifs`, r`Une Likert de satisfaction et la question Oui / Non « Recommanderiez-vous l'hôtel ? »`], bonne: 0,
      pourquoi: [r`Un indice composite résume en une seule variable les items qui mesurent le même construit.`, r`Ces variables sont quantitatives, mais elles mesurent trois choses différentes.`, r`Ce ne sont ni des items d'une même échelle ni le même construit.`] },
    { id: 'rc6', notion: 'recodage', enonce: r`Tu calcules la moyenne de l'item REP1 sur tous les participants. As-tu créé l'indice composite de réputation ?`, choix: [r`Non : c'est la moyenne d'un item sur tous les participants`, r`Oui : l'indice composite est la moyenne de l'item principal`, r`Non : l'indice composite est la somme des items, pas leur moyenne`], bonne: 0,
      pourquoi: [r`L'indice se calcule ligne par ligne : moyenne des réponses d'un participant à REP1, REP2, REP3.`, r`Il n'y a pas d'item principal : l'indice regroupe tous les items du construit.`, r`Le cours calcule l'indice comme une moyenne des items, pas comme une somme.`] },
    { id: 'rc8', notion: 'recodage', enonce: r`Un participant répond 7, 4 et 4 aux trois items de réputation. Un camarade retient 7 comme indice, « sa réponse la plus forte ». Quelle est la bonne valeur de REP_TOT ?`, choix: [r`$5$`, r`$4$`, r`$7$`], bonne: 0,
      pourquoi: [r`Moyenne des trois items : (7 + 4 + 4) ÷ 3 = 15 ÷ 3 = 5.`, r`4, c'est la réponse la plus fréquente (ou celle du milieu), pas la moyenne.`, r`C'est l'erreur du camarade : l'indice n'est pas le score le plus élevé.`],
      correction: [[r`Somme des trois items.`, r`7 + 4 + 4 = 15`], [r`On divise par le nombre d'items.`, r`15 \div 3 = 5`]] },
    { id: 'rc9', notion: 'recodage', gen: () => {
        let a, b, c, m, med, max;
        do { [a, b, c] = [entier(1, 7), entier(1, 7), entier(1, 7)]; const t = [a, b, c].sort((x, y) => x - y); m = (a + b + c) / 3; med = t[1]; max = t[2]; } while (!Number.isInteger(m) || m === med || m === max || med === max);
        return { enonce: r`Un participant a répondu ${a}, ${b} et ${c} aux trois items d'une échelle de Likert (de 1 à 7). Quel est son indice composite ?`,
          choix: [m, med, max].map(x => '$' + x + '$'), bonne: 0,
          pourquoi: [r`Moyenne : (${a} + ${b} + ${c}) ÷ 3 = ${a + b + c} ÷ 3 = ${m}.`, r`${med}, c'est la valeur du milieu, pas la moyenne.`, r`${max}, c'est sa réponse la plus élevée : l'indice composite est la moyenne des items.`],
          correction: [[r`Somme des trois items.`, r`${a} + ${b} + ${c} = ${a + b + c}`], [r`On divise par 3.`, r`${a + b + c} \div 3 = ${m}`]] };
      } },
    { id: 'rc10', notion: 'recodage', enonce: r`Un étudiant n'analyse que REP1 « pour simplifier », au lieu de l'indice REP_TOT. Que perd-il, d'après le cours ?`, choix: [r`Une mesure plus fiable et plus complète du construit que n'importe quel item pris isolément`, r`Rien : les trois items mesurent le même construit, un seul suffit`, r`La possibilité de calculer une moyenne, puisqu'un item seul est ordinal`], bonne: 0,
      pourquoi: [r`C'est la raison d'être de l'indice composite.`, r`Justement : chaque item ne capte qu'une partie du construit ; leur moyenne le mesure mieux.`, r`Un item de Likert est lui aussi traité comme d'intervalle : sa moyenne se calcule.`] },
    { id: 'rc11', notion: 'recodage', enonce: r`Questionnaire : Q2 (genre), Q5 (Oui / Non), Q7 (trois affirmations de 1 à 5 sur le petit-déjeuner), Q9 (satisfaction globale, une seule question de 1 à 5). Pour laquelle crées-tu un indice composite ?`, choix: [r`Q7 seulement`, r`Q7 et Q9, toutes deux notées de 1 à 5`, r`Q5 et Q7, pour les rendre quantitatives`], bonne: 0,
      pourquoi: [r`L'indice composite concerne les échelles comportant plusieurs items : seule Q7 en a plusieurs.`, r`Q9 n'a qu'un item : il n'y a rien à regrouper.`, r`Q5 se recode en variable muette ; elle n'entre pas dans un indice.`] },
    { id: 'rc13', notion: 'recodage', enonce: r`Tu regroupes les six moyens de transport en deux catégories, « motorisé » et « non motorisé ». À quelle étape de la préparation es-tu ?`, choix: [r`Reformulation des variables et recodage`, r`Codage`, r`Nettoyage des données`], bonne: 0,
      pourquoi: [r`Redéfinir les catégories d'une variable existante, c'est l'étape de reformulation et de recodage.`, r`Le codage transforme des réponses ouvertes en catégories ; ici, la variable est déjà catégorielle.`, r`On ne supprime aucune donnée.`] },
    { id: 'rc14', notion: 'recodage', enonce: r`Dans une enquête, Q11, Q12 et Q13 sont trois échelles de Likert de trois items chacune (équilibre de vie, relation avec le supérieur, autres facteurs). Q8 est une question Oui/Non. Que demande la préparation de la base ?`, choix: [r`Un indice composite par échelle, et Q8 recodée en 1 = Oui, 0 = Non`, r`Un seul indice composite regroupant Q8, Q11, Q12 et Q13`, r`Une analyse de contenu des réponses aux questions Q11 à Q13`], bonne: 0,
      pourquoi: [r`Un indice par construit (trois indices), et la question dichotomique recodée en variable muette : c'est la Remise 4.`, r`Un indice composite ne regroupe que les items mesurant le même construit. Q8 n'est pas un item de Likert.`, r`L'analyse de contenu concerne les questions ouvertes, pas les échelles de Likert.`] },
    { id: 'o-rc1', notion: 'recodage', ouverte: true, enonce: r`Qu'est-ce qu'un indice composite ? Dans quel cas et comment le crée-t-on ?`,
      modele: r`Un indice composite est une nouvelle variable qui résume en une seule variable tous les items mesurant le même construit, par exemple les trois items de réputation de l'entreprise. On le crée pour les échelles de Likert ou les différentiels sémantiques comportant plusieurs items. On calcule, pour chaque participant, la moyenne des scores des items. Il offre une mesure plus fiable et plus complète du construit que n'importe quel item pris isolément.`,
      attendu: [r`Une variable qui <b>résume tous les items</b> mesurant le <b>même construit</b>.`, r`Pour les <b>échelles de Likert / différentiels sémantiques à plusieurs items</b>.`, r`Calcul : <b>moyenne des items pour chaque participant</b>.`, r`Intérêt : mesure <b>plus fiable et plus complète</b>.`] },
    { id: 'o-rc2', notion: 'recodage', ouverte: true, enonce: r`Qu'est-ce qu'une variable muette (dummy) ? Expliquez comment on l'obtient à partir d'une question Oui/Non codée 1 et 2.`,
      modele: r`Une variable muette (dummy) est une variable dichotomique recodée Oui = 1 et Non = 0, au lieu du codage automatique Oui = 1 et Non = 2. Recoder la variable de cette manière peut faciliter l'analyse et l'interprétation des données. Pour l'obtenir, on recode les « Non » : le code 2 devient 0, le code 1 des « Oui » ne change pas.`,
      attendu: [r`Codage muet : <b>Oui = 1, Non = 0</b>.`, r`Intérêt : <b>faciliter l'analyse et l'interprétation</b>.`, r`Recodage : <b>2 devient 0</b>, 1 reste 1.`] },
    { id: 'o-rc3', notion: 'recodage', ouverte: true, enonce: r`Quelle différence y a-t-il entre l'étape de codage et l'étape de reformulation des variables et recodage ?`,
      modele: r`Le codage transforme les réponses aux questions ouvertes (mots, phrases, symboles ou images) en variables nominales pouvant être analysées quantitativement : c'est l'analyse de contenu, qui classe les réponses en catégories et attribue un code à chacune. La reformulation des variables et le recodage portent sur des variables déjà chiffrées : on redéfinit les catégories de certaines variables, par exemple une variable muette (1, 0), ou on crée de nouvelles variables, par exemple un indice composite.`,
      attendu: [r`Codage : <b>questions ouvertes</b> transformées en <b>variables nominales</b> (analyse de contenu).`, r`Recodage : <b>nouvelles valeurs numériques</b> pour les catégories d'une variable (variable muette).`, r`Reformulation : <b>création de nouvelles variables</b> (indice composite).`] },
    // Questions dans le style des quiz de la prof (ajout du 9 décembre)
    // Quiz 2 de la prof (2 novembre), mot pour mot, choix dans l'ordre du quiz
    { id: 'prof202', num: 202, source: 'prof', fixe: true, notion: 'mesure', enonce: r`Quel est l'objectif principal des mesures effectuées dans le cadre d'une étude de marché ?`,
      choix: [r`Augmenter la taille de l'échantillon`, r`Attribuer des nombres à des caractéristiques selon des règles prédéfinies`, r`Éliminer des variables`, r`Remplacer les questionnaires`], bonne: 1,
      pourquoi: [r`La taille de l'échantillon se décide dans le plan de recherche (échantillonnage), pas par la mesure.`,
        r`C'est la définition du cours : la mesure consiste à attribuer des nombres aux caractéristiques d'objets, d'événements et de phénomènes selon certaines règles préétablies. Elle permet l'analyse statistique et facilite la communication.`,
        r`La mesure ne supprime aucune variable : elle chiffre chaque variable pour qu'on puisse l'analyser.`,
        r`Le questionnaire reste l'outil de collecte ; la mesure dit comment traduire ses réponses en nombres.`] },
    { id: 'prof206', num: 206, source: 'prof', fixe: true, notion: 'quantitatives', enonce: r`Quelle est la caractéristique déterminante d'une variable de rapport ?`,
      choix: [r`Les catégories sont classées`, r`Elle ne possède pas de vrai zéro`, r`Elle possède un point zéro absolu`, r`Elle est qualitative`], bonne: 2,
      pourquoi: [r`Des catégories classées, c'est ce qui définit l'échelle ordinale. Le rapport est ordonné lui aussi, mais ce n'est pas ce qui le distingue.`,
        r`C'est l'inverse : l'absence de vrai zéro caractérise l'échelle d'intervalle (l'exemple du thermomètre).`,
        r`L'échelle de rapport a toutes les caractéristiques de l'échelle d'intervalle et, en plus, un point zéro absolu (= absence de la caractéristique), comme 0 € de dépense.`,
        r`L'échelle de rapport est quantitative, comme l'échelle d'intervalle. Les échelles qualitatives sont la nominale et l'ordinale.`] },
    { id: 'prof209', num: 209, source: 'prof', fixe: true, notion: 'qualitatives', enonce: r`Quelle est la principale caractéristique d'une variable nominale ?`,
      choix: [r`Les catégories sont classées (ordonnées)`, r`Les distances entre les catégories sont connues`, r`Les nombres ne servent que d'étiquettes`, r`Elle possède un vrai point zéro`], bonne: 2,
      pourquoi: [r`Un ordre significatif entre les catégories, c'est l'échelle ordinale.`,
        r`Des distances connues (et égales) entre les valeurs, c'est l'échelle d'intervalle.`,
        r`Sur une échelle nominale, les nombres servent uniquement d'étiquettes pour les catégories (1 = femme, 2 = homme…) : c'est la forme de mesure la plus élémentaire.`,
        r`Le vrai point zéro (zéro absolu) caractérise l'échelle de rapport.`] },
    { id: 'prof215', num: 215, source: 'prof', fixe: true, notion: 'variable', enonce: r`Chaque question d'un questionnaire correspond à une variable dans la base de données.`,
      choix: [r`Vrai`, r`Faux`], bonne: 0,
      pourquoi: [r`C'est la phrase du cours : chaque question d'un questionnaire correspond à une variable dans la base de données, c'est-à-dire une colonne de la matrice.`,
        r`C'est vrai : une question = une variable = une colonne. Ce sont les répondants qui forment les lignes (les observations).`] },
    { id: 'prof216', num: 216, source: 'prof', fixe: true, notion: 'qualitatives', enonce: r`Laquelle des variables suivantes est une variable ordinale ?`,
      choix: [r`Marque de smartphone`, r`Nationalité`, r`Niveau d'éducation`, r`Nombre de pièces dans une maison`], bonne: 2,
      pourquoi: [r`Les marques n'ont pas d'ordre entre elles : les nombres ne seraient que des étiquettes. Variable nominale.`,
        r`Aucun ordre entre les nationalités : variable nominale, comme le pays d'origine dans le cours.`,
        r`Les niveaux d'éducation suivent un ordre significatif, du plus bas (1) au plus élevé (4), sans distance précise entre deux niveaux : c'est l'exemple d'échelle ordinale du cours.`,
        r`La réponse est un nombre (« Combien de pièces compte votre appartement ? » dans le cours) : variable quantitative, de rapport.`] },
    { id: 'prof218', num: 218, source: 'prof', fixe: true, notion: 'manquantes', enonce: r`À partir de quel niveau les données manquantes deviennent-elles particulièrement problématiques selon le cours ?`,
      choix: [r`Au-dessus de 1 %`, r`Au-dessus de 5 %`, r`Au-dessus de 10 %`, r`Au-dessus de 25 %`], bonne: 2,
      pourquoi: [r`Trop bas : la base du cours compte environ 3 % de données manquantes, et le cours juge que ce n'est pas problématique.`,
        r`Le cours ne retient pas 5 % : le seuil couramment utilisé est 10 %.`,
        r`Les données manquantes deviennent particulièrement problématiques lorsqu'elles dépassent 10 % du jeu de données, car elles peuvent compromettre la validité et la fiabilité des résultats.`,
        r`Trop haut : dès 10 %, la validité et la fiabilité des résultats peuvent être compromises.`] },
    { id: 'prof220', num: 220, source: 'prof', fixe: true, notion: 'likert', enonce: r`Les variables quantitatives peuvent être transformées en variables qualitatives en créant des catégories.`,
      choix: [r`Vrai`, r`Faux`], bonne: 0,
      pourquoi: [r`Le cours le dit : les variables quantitatives peuvent toujours être transformées en variables qualitatives en créant des sous-groupes de valeurs (jours à Lyon : peu, quelques, plusieurs jours).`,
        r`C'est l'inverse qui est impossible : on ne peut pas transformer une variable qualitative en variable quantitative. Dans ce sens-ci, c'est toujours possible.`] },
    // Questions courtes, quatre choix
    { id: 'qz1', notion: 'variable', enonce: r`D'après le cours, qu'est-ce qu'une variable ?`,
      choix: [r`L'ensemble des réponses d'une même personne`, r`Une des réponses possibles à une question`, r`Un concept d'intérêt mesuré et quantifié dans un questionnaire`, r`Le nombre total de cellules de la base de données`], bonne: 2,
      pourquoi: [r`L'ensemble des réponses d'une personne, c'est une observation (une ligne).`,
        r`Les réponses possibles d'une variable sont ses modalités.`,
        r`C'est la définition du cours : une variable est un concept d'intérêt qui est mesuré et quantifié dans un questionnaire ; une question = une variable.`,
        r`Le nombre de cellules, c'est k × j : variables multipliées par taille de l'échantillon.`] },
    { id: 'qz2', notion: 'variable', enonce: r`Comment appelle-t-on les différentes réponses obtenues pour une variable ?`,
      choix: [r`Des observations`, r`Des modalités`, r`Des variables muettes`, r`Des indices composites`], bonne: 1,
      pourquoi: [r`Une observation est la série de réponses d'un individu à toutes les questions.`,
        r`Les différentes valeurs prises par une variable sont ses modalités (par exemple femme, homme, non binaire pour le genre).`,
        r`Une variable muette est une variable Oui/Non recodée 1 et 0, pas une réponse.`,
        r`Un indice composite est une nouvelle variable qui résume plusieurs items.`] },
    { id: 'qz3', notion: 'variable', enonce: r`Dans une base de données, comment appelle-t-on la série de réponses d'un même individu (oui, bleu, 27, femme…) ?`,
      choix: [r`Une variable`, r`Une modalité`, r`Un construit`, r`Une observation`], bonne: 3,
      pourquoi: [r`Une variable correspond à une question, donc aux réponses de tout l'échantillon à cette question.`,
        r`Une modalité est une seule valeur prise par une variable, pas toute la série d'un individu.`,
        r`Un construit est l'idée abstraite qu'on cherche à mesurer (la confiance, la réputation).`,
        r`Après que chaque individu a répondu, sa série de modalités constitue une observation ; l'ensemble des observations forme la base de données.`] },
    { id: 'qz4', notion: 'variable', enonce: r`Dans les étapes de l'analyse des données, à quoi servent les analyses univariées ?`,
      choix: [r`À décrire la base de données et donner une première idée des résultats`, r`À comprendre les liens entre deux variables`, r`À vérifier l'exhaustivité de la base de données`, r`À transformer les réponses ouvertes en catégories`], bonne: 0,
      pourquoi: [r`Les univariées décrivent la base, donnent une première idée des résultats et se présentent en tableaux et graphiques.`,
        r`Comprendre les liens entre deux variables, c'est le rôle des analyses bivariées.`,
        r`Vérifier l'exhaustivité relève de la première étape : vérifier et préparer la base.`,
        r`Transformer des réponses ouvertes en catégories, c'est le codage, pendant la préparation de la base.`] },
    { id: 'qz5', notion: 'mesure', enonce: r`Selon le cours, quels sont les deux intérêts de la mesure ?`,
      choix: [r`Réduire la taille de l'échantillon et le coût de l'étude`, r`Supprimer les données manquantes et les répondants inattentifs`, r`Remplacer les questions ouvertes par des questions fermées`, r`Permettre l'analyse statistique et faciliter la communication`], bonne: 3,
      pourquoi: [r`La mesure ne touche ni à l'échantillon ni au budget : elle attribue des nombres aux caractéristiques.`,
        r`Ce sont des opérations de nettoyage et de traitement des manquantes, pas des intérêts de la mesure.`,
        r`La mesure ne change pas le type de question : elle dit comment traduire les réponses en nombres.`,
        r`Le cours le dit : la mesure permet l'analyse statistique et elle facilite la communication.`] },
    { id: 'qz6', notion: 'mesure', enonce: r`Quand une variable est-elle qualitative ?`,
      choix: [r`Quand ses modalités sont des nombres`, r`Quand ses modalités ne sont pas des nombres`, r`Quand elle possède un point zéro absolu`, r`Quand elle est mesurée par une échelle de Likert`], bonne: 1,
      pourquoi: [r`Des modalités qui sont des nombres font une variable quantitative (âge, prix payé…).`,
        r`Le cours : une variable est qualitative si les réponses à la question (modalités) ne sont pas des nombres, comme la marque de la voiture ou le lieu de résidence.`,
        r`Le zéro absolu caractérise l'échelle de rapport, qui est quantitative.`,
        r`Dans ce cours, les échelles de Likert sont traitées comme des variables d'intervalle, donc quantitatives.`] },
    { id: 'qz7', notion: 'mesure', enonce: r`Combien d'échelles de mesure le cours distingue-t-il ?`,
      choix: [r`Deux : qualitative et quantitative`, r`Trois : nominale, ordinale et de rapport`, r`Quatre : nominale, ordinale, d'intervalle et de rapport`, r`Cinq : nominale, ordinale, d'intervalle, de rapport et de Likert`], bonne: 2,
      pourquoi: [r`Qualitative et quantitative sont les deux grandes catégories de variables, chacune divisée en deux échelles.`,
        r`Il manque l'échelle d'intervalle, celle du thermomètre (pas de vrai zéro).`,
        r`Deux échelles qualitatives (nominale, ordinale) et deux quantitatives (intervalle, rapport) : quatre échelles.`,
        r`Likert est un type de question, traité dans ce cours comme une échelle d'intervalle : ce n'est pas une cinquième échelle.`] },
    { id: 'qz8', notion: 'qualitatives', enonce: r`Les catégories d'une échelle nominale doivent être :`,
      choix: [r`Ordonnées du plus petit au plus grand`, r`Séparées par des distances égales`, r`Mutuellement exclusives et exhaustives`, r`Mesurées à partir d'un vrai zéro`], bonne: 2,
      pourquoi: [r`Un ordre significatif, c'est ce que l'échelle ordinale ajoute à la nominale.`,
        r`Des distances égales caractérisent l'échelle d'intervalle.`,
        r`Le cours : les catégories doivent être mutuellement exclusives (une seule catégorie par répondant) et exhaustives (chaque répondant trouve la sienne).`,
        r`Le vrai zéro caractérise l'échelle de rapport.`] },
    { id: 'qz9', notion: 'qualitatives', enonce: r`Sur une échelle ordinale, que sait-on de la distance entre deux rangs ?`,
      choix: [r`Rien : elle n'est pas précisée`, r`Elle est égale entre tous les rangs`, r`Elle vaut toujours exactement 1`, r`Elle se calcule à partir du zéro absolu`], bonne: 0,
      pourquoi: [r`Le cours : sur une échelle ordinale, rien n'est précisé quant à la distance entre deux rangs ; seul l'ordre compte.`,
        r`Des distances égales, c'est l'échelle d'intervalle.`,
        r`Les codes 1, 2, 3… ne sont qu'un ordre : l'écart réel entre deux rangs n'est pas connu.`,
        r`Le zéro absolu n'existe que sur l'échelle de rapport.`] },
    { id: 'qz10', notion: 'qualitatives', enonce: r`Qu'est-ce que l'échelle ordinale ajoute à l'échelle nominale ?`,
      choix: [r`Des catégories exhaustives`, r`Un point zéro absolu`, r`Des distances égales entre les valeurs`, r`Un ordre significatif entre les catégories`], bonne: 3,
      pourquoi: [r`Les catégories d'une échelle nominale sont déjà exhaustives (et mutuellement exclusives).`,
        r`Le zéro absolu n'apparaît qu'avec l'échelle de rapport.`,
        r`Des distances égales, c'est ce que l'échelle d'intervalle ajoute à l'ordinale.`,
        r`L'ordinale classe les observations selon un ordre significatif (du plus petit au plus grand), pour indiquer le degré de possession d'une caractéristique.`] },
    { id: 'qz11', notion: 'quantitatives', enonce: r`Quelle est la caractéristique de l'échelle d'intervalle ?`,
      choix: [r`Les nombres ne servent que d'étiquettes pour nommer les catégories`, r`Des distances égales sur l'échelle représentent des distances égales dans la caractéristique`, r`Les catégories sont ordonnées, mais sans distance connue entre elles`, r`Elle possède un point zéro absolu, qui marque l'absence de la caractéristique`], bonne: 1,
      pourquoi: [r`Des nombres qui ne sont que des étiquettes : échelle nominale.`,
        r`Le cours : des distances numériquement égales sur l'échelle représentent des distances égales dans les caractéristiques mesurées. En revanche, pas de vrai zéro.`,
        r`Un ordre sans distance connue : échelle ordinale.`,
        r`Le zéro absolu, c'est ce que l'échelle de rapport ajoute à l'intervalle.`] },
    { id: 'qz12', notion: 'quantitatives', enonce: r`Selon le cours, quel est le type de mesure le plus flexible à utiliser ?`,
      choix: [r`L'échelle nominale`, r`L'échelle ordinale`, r`L'échelle d'intervalle`, r`La variable muette (dummy)`], bonne: 2,
      pourquoi: [r`L'échelle nominale est la forme de mesure la plus élémentaire, avec un faible pouvoir explicatif.`,
        r`L'ordinale ne précise pas la distance entre les rangs : elle limite les statistiques possibles.`,
        r`La diapositive sur l'intervalle le dit : c'est le type de mesure le plus flexible à utiliser.`,
        r`Une variable muette est une variable Oui/Non recodée 1 et 0, pas une échelle de mesure.`] },
    { id: 'qz13', notion: 'quantitatives', enonce: r`Dans les listes du cours, quelles statistiques l'échelle de rapport autorise-t-elle en plus de celles de l'échelle d'intervalle ?`,
      choix: [r`Les fréquences et les pourcentages`, r`Le chi-carré`, r`Les moyennes et les écarts-types`, r`Des analyses plus sophistiquées`], bonne: 3,
      pourquoi: [r`Fréquences et pourcentages sont permis dès l'échelle nominale.`,
        r`Le chi-carré figure dans la liste des quatre échelles.`,
        r`Moyennes et écarts-types sont déjà dans la liste de l'échelle d'intervalle.`,
        r`La liste du rapport reprend celle de l'intervalle et ajoute « analyses plus sophistiquées ».`] },
    { id: 'qz14', notion: 'quantitatives', enonce: r`« Combien de pièces compte votre appartement ? » (réponse libre). Quelle échelle de mesure ?`,
      choix: [r`De rapport`, r`Nominale`, r`Ordinale`, r`D'intervalle`], bonne: 0,
      pourquoi: [r`La réponse est un nombre réel, avec un zéro absolu (aucune pièce = absence de la caractéristique) : échelle de rapport.`,
        r`La réponse est un nombre qui compte quelque chose, pas une étiquette.`,
        r`Ce n'est pas un simple rang : l'écart entre 2 et 3 pièces est connu.`,
        r`L'intervalle n'a pas de vrai zéro ; ici, 0 signifie l'absence de la caractéristique.`] },
    { id: 'qz15', notion: 'likert', enonce: r`D'après le tableau du cours, quelle échelle donne une question à choix multiples ?`,
      choix: [r`D'intervalle`, r`Nominale ou ordinale`, r`De rapport`, r`Nominale ou de rapport`], bonne: 1,
      pourquoi: [r`L'échelle d'intervalle correspond, dans le tableau, aux échelles de Likert et de différentiel sémantique.`,
        r`Tableau du cours : question à choix multiples = nominale ou ordinale (ordinale si les réponses suivent un ordre, comme le niveau d'études).`,
        r`Les réponses proposées sont des catégories, pas des nombres réels.`,
        r`« Nominale ou de rapport », c'est la ligne de la question ouverte.`] },
    { id: 'qz16', notion: 'likert', enonce: r`Laquelle de ces transformations est impossible selon le cours ?`,
      choix: [r`Créer des groupes de valeurs à partir d'une variable quantitative`, r`Recoder une variable Oui/Non de 1 et 2 en 1 et 0`, r`Transformer une variable qualitative en variable quantitative`, r`Résumer plusieurs items de Likert en un indice composite`], bonne: 2,
      pourquoi: [r`C'est possible, et même toujours possible : c'est passer du quantitatif au qualitatif (jours à Lyon : peu, quelques, plusieurs).`,
        r`C'est le recodage en variable muette, prévu par le cours.`,
        r`Le cours est clair : il n'est pas possible de transformer une variable qualitative en variable quantitative.`,
        r`C'est l'indice composite, que le cours demande toujours pour les Likert à plusieurs items.`] },
    { id: 'qz17', notion: 'base', enonce: r`Dans la matrice d'une base de données, que représentent les colonnes ?`,
      choix: [r`Les observations`, r`Les modalités`, r`Les répondants`, r`Les variables`], bonne: 3,
      pourquoi: [r`Les observations sont les lignes.`,
        r`Les modalités sont les valeurs qu'on trouve dans les cellules d'une colonne.`,
        r`Un répondant correspond à une ligne : ses réponses à toutes les questions.`,
        r`Le cours : les lignes représentent les observations et les colonnes les variables ; une colonne contient les réponses de tout l'échantillon à une question.`] },
    { id: 'qz18', notion: 'base', enonce: r`Quelle est la première des cinq étapes de préparation de la base de données ?`,
      choix: [r`Le nettoyage des données`, r`La vérification du questionnaire`, r`Le codage`, r`La sélection de la stratégie d'analyse`], bonne: 1,
      pourquoi: [r`Le nettoyage vient en deuxième, une fois les manquantes repérées.`,
        r`On commence par vérifier le questionnaire : l'exhaustivité de la base, c'est-à-dire les données manquantes.`,
        r`Le codage est la troisième étape.`,
        r`La sélection de la stratégie d'analyse est la cinquième et dernière étape.`] },
    { id: 'qz19', notion: 'base', enonce: r`Dans « la matrice comporte k * j cellules », que désigne j ?`,
      choix: [r`Le nombre de variables`, r`Le nombre de modalités`, r`La taille de l'échantillon`, r`Le nombre de cellules vides`], bonne: 2,
      pourquoi: [r`Le nombre de variables (colonnes), c'est k.`,
        r`Les modalités n'entrent pas dans le calcul du nombre de cellules.`,
        r`j = nombre de lignes, c'est-à-dire la taille de l'échantillon.`,
        r`Les cellules vides sont une partie des k × j cellules, pas l'un des deux facteurs.`] },
    { id: 'qz20', notion: 'manquantes', enonce: r`Pourquoi faut-il identifier les données manquantes avant d'analyser ?`,
      choix: [r`Parce qu'elles peuvent biaiser les analyses statistiques`, r`Parce qu'elles augmentent la taille de l'échantillon`, r`Parce qu'elles rendent les variables qualitatives`, r`Parce qu'elles signalent un échec au contrôle d'attention`], bonne: 0,
      pourquoi: [r`Le cours : il est important d'identifier les valeurs manquantes et de décider comment les traiter, car elles peuvent biaiser les analyses statistiques.`,
        r`Une cellule vide ne crée aucun répondant : elle réduit plutôt l'information disponible.`,
        r`L'échelle d'une variable dépend de la question posée, pas des réponses manquantes.`,
        r`Échouer au contrôle, c'est choisir une autre réponse que celle demandée ; une cellule vide est une donnée manquante.`] },
    { id: 'qz21', notion: 'manquantes', enonce: r`Quelle méthode de traitement des données manquantes conserve toutes les observations ?`,
      choix: [r`La suppression par liste (casewise)`, r`La suppression par paire (pairwise)`, r`La substitution par une valeur neutre`, r`Le contrôle d'attention`], bonne: 2,
      pourquoi: [r`La suppression par liste exclut toute observation qui a au moins une valeur manquante.`,
        r`Par paire, un répondant est exclu des analyses qui impliquent la variable qui lui manque : il ne compte pas partout.`,
        r`Remplacer les manquantes par une réponse neutre (le point médian d'une Likert) conserve toutes les observations, au risque d'affecter la variabilité des données.`,
        r`Le contrôle d'attention sert au nettoyage : il repère les inattentifs, il ne traite pas les manquantes.`] },
    { id: 'qz22', notion: 'manquantes', enonce: r`Quel est l'inconvénient de la suppression par paire (pairwise) ?`,
      choix: [r`Elle remplace les manquantes par le point médian de l'échelle`, r`La taille de l'échantillon varie d'une analyse à l'autre`, r`Elle exclut toute observation qui a une seule valeur manquante`, r`Elle supprime les répondants qui échouent au contrôle d'attention`], bonne: 1,
      pourquoi: [r`Le point médian, c'est la substitution par une valeur neutre.`,
        r`Un répondant est inclus dans certaines analyses et exclu d'autres : on garde plus de données que par liste, mais la taille de l'échantillon change d'une analyse à l'autre.`,
        r`Ça, c'est la suppression par liste (casewise).`,
        r`Supprimer les inattentifs relève du nettoyage, pas du traitement des manquantes.`] },
    { id: 'qz23', notion: 'nettoyage', enonce: r`Pourquoi garder une copie du jeu de données brut avant de le nettoyer ?`,
      choix: [r`Pour pouvoir calculer l'indice composite des échelles de Likert`, r`Pour doubler la taille de l'échantillon au moment de l'analyse`, r`Pour éviter d'avoir des données manquantes dans la base de travail`, r`Pour pouvoir revenir sur ses décisions de nettoyage ou les vérifier`], bonne: 3,
      pourquoi: [r`L'indice composite se calcule sur la base de travail ; la copie brute n'y sert pas.`,
        r`Une copie ne crée aucun répondant : l'échantillon reste le même.`,
        r`La copie contient les mêmes cellules vides que l'original.`,
        r`Le cours : conserver le jeu de données original garantit que les données restent disponibles si on doit revenir sur ses décisions de nettoyage ou les vérifier.`] },
    { id: 'qz24', notion: 'recodage', enonce: r`Recoder une variable, c'est :`,
      choix: [r`Attribuer de nouvelles valeurs numériques à ses catégories`, r`Supprimer les observations incomplètes`, r`Compter ses cellules vides`, r`Poser la question une seconde fois`], bonne: 0,
      pourquoi: [r`Le cours : il peut être nécessaire de recoder certaines variables en attribuant de nouvelles valeurs numériques à leurs catégories (Oui = 1, Non = 2 devient Oui = 1, Non = 0).`,
        r`Supprimer des observations, c'est le nettoyage (ou la suppression par liste).`,
        r`Compter les cellules vides, c'est vérifier l'exhaustivité de la base.`,
        r`Le recodage se fait dans la base, après la collecte : on ne réinterroge personne.`] },
    { id: 'qz25', notion: 'recodage', enonce: r`Comment est codée une variable muette (dummy) ?`,
      choix: [r`Oui = 1, Non = 2`, r`Oui = 2, Non = 1`, r`Oui = 1, Non = 0`, r`Oui = 0, Non = vide`], bonne: 2,
      pourquoi: [r`C'est le codage automatique d'une question dichotomique, avant recodage.`,
        r`Ce codage n'est ni le codage automatique ni la variable muette.`,
        r`Variable muette du cours : Oui = 1, Non = 0. Elle peut faciliter l'analyse et l'interprétation des données.`,
        r`Une cellule vide est une donnée manquante : on ne code jamais une réponse par un vide.`] },
    { id: 'qz26', notion: 'recodage', enonce: r`Le codage (analyse de contenu) transforme les réponses aux questions ouvertes en variables :`,
      choix: [r`D'intervalle`, r`Nominales`, r`De rapport`, r`Ordinales`], bonne: 1,
      pourquoi: [r`Des catégories de réponses n'ont pas de distances égales entre elles.`,
        r`Le cours : le codage transforme les mots, phrases, symboles ou images en variables nominales, en classant les réponses en catégories significatives et en attribuant un code à chacune.`,
        r`Les codes attribués aux catégories ne sont pas des nombres réels avec un zéro absolu.`,
        r`Les catégories obtenues ne suivent pas d'ordre : ce sont de simples étiquettes.`] },
  ],
};
