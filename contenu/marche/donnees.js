// Séance 5 : bases de données et variables.
// Source : L5_FR_Databases_and_Variables (61 diapositives), L5_FR-Group_Work (Remise 4), L5_FR_Job_Satisfaction_Survey.
import { fr, entier, tirer } from '../../outils.js';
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
          question: { enonce: r`Une répondante a donné les réponses « oui, bleu, 27, femme ». Cette série de réponses est :`, choix: ['une variable', 'une observation', 'une modalité'], bonne: 1,
            pourquoi: [r`Une variable correspond à une question (par exemple l'âge), pas à l'ensemble des réponses d'une personne.`,
              r`La série de modalités donnée par un individu constitue une observation. L'ensemble des observations constitue la base de données.`,
              r`Une modalité est une seule réponse possible (par exemple « bleu »). Ici on a toute la série de réponses d'une personne.`] } },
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
        { titre: 'Codage Qualtrics', quand: r`Qualtrics attribue automatiquement un nombre à chaque modalité, défini par l'ordre des réponses dans le questionnaire.`, mots: 'qualtrics codage automatique ordre réponses' },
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
          question: { enonce: r`Qu'est-ce que l'échelle de rapport possède en plus de l'échelle d'intervalle ?`, choix: ['Des catégories ordonnées', 'Un point zéro absolu', 'Des distances égales entre les valeurs'], bonne: 1,
            pourquoi: [r`L'ordre existe déjà sur les échelles ordinale et d'intervalle : ce n'est pas ce qui distingue le rapport.`,
              r`L'échelle de rapport a toutes les caractéristiques de l'échelle d'intervalle et, de plus, un point zéro absolu (= absence de la caractéristique).`,
              r`Les distances égales sont déjà la définition de l'échelle d'intervalle. Le rapport ajoute le zéro absolu.`] } },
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
          question: { enonce: r`Dans ce cours, une échelle de Likert en 7 points est traitée comme une variable :`, choix: ['ordinale', 'de rapport', r`d'intervalle`], bonne: 2,
            pourquoi: [r`C'est sa nature d'origine (ordinale qualitative), mais le cours demande de la traiter comme une variable d'intervalle.`,
              r`Une échelle de rapport exige un point zéro absolu. Une échelle d'accord de 1 à 7 n'en a pas.`,
              r`En sciences sociales, les échelles de Likert sont traitées comme des variables d'intervalle. Même règle pour le différentiel sémantique.`] } },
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
        { titre: 'Lire la matrice dans Excel',
          texte: r`<p>Voici trois lignes de la base utilisée en cours (colonnes K à N). La ligne 1 du fichier contient les noms des variables.</p>
            <table><tr><th>AGE</th><th>gender</th><th>nationality</th><th>Attention Check</th></tr>
            <tr><td>47</td><td>2</td><td>welsh</td><td>1</td></tr>
            <tr><td>35</td><td>1</td><td>Italian</td><td>1</td></tr>
            <tr><td>44</td><td>1</td><td>British</td><td>1</td></tr></table>
            <ul><li>La colonne « gender » en entier est <b>une variable</b>.</li>
            <li>La ligne « 47, 2, welsh, 1 » fait partie d'<b>une observation</b> : les réponses d'un même client.</li></ul>
            <p class="note">Dans le cours, nous utiliserons Excel pour nous entraîner à travailler avec des jeux de données et à réaliser des analyses statistiques.</p>` },
        { titre: 'Combien de cellules : k * j',
          texte: r`<div class="regle">La matrice comporte <b>k * j cellules</b>, où k = nombre de colonnes, c'est-à-dire le <b>nombre de variables</b>, et j = nombre de lignes, c'est-à-dire la <b>taille de l'échantillon</b>.</div>
            <p>La base du cours (« L5 Database and Variables Database ») contient des données collectées via une enquête administrée à des clients après le dépôt d'une réclamation concernant un dysfonctionnement de produit. L'enquête comportait 14 questions (soit 14 variables) et a été complétée par 226 clients.</p>`,
          lignes: [
            [r`On repère k, le nombre de variables (colonnes).`, r`k = 14`],
            [r`On repère j, la taille de l'échantillon (lignes).`, r`j = 226`],
            [r`On multiplie. De tête : $226 \times 10 = 2\,260$ et $226 \times 4 = 904$.`, r`14 \times 226 = 2\,260 + 904 = 3\,164 \text{ cellules}`],
          ] },
        { titre: 'Télécharger la base depuis Qualtrics',
          texte: r`<p>Une fois la collecte de données du questionnaire terminée, tu télécharges la base de données au format Excel. Clique sur chaque étape.</p>`,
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
          question: { enonce: r`Une base de données compte 20 variables et 150 répondants. Dans la matrice :`, choix: ['il y a 20 lignes et 150 colonnes', 'il y a 150 lignes et 20 colonnes', 'il y a 170 cellules'], bonne: 1,
            pourquoi: [r`C'est l'inverse : les lignes sont les observations (les répondants), les colonnes sont les variables.`,
              r`Une ligne par observation (150 répondants), une colonne par variable (20). La matrice a donc $20 \times 150 = 3\,000$ cellules.`,
              r`On multiplie, on n'additionne pas : k * j = $20 \times 150 = 3\,000$ cellules.`] } },
      ],
      formules: [
        { titre: 'Base de données', quand: r`L'ensemble des réponses recueillies auprès de toutes les personnes interrogées. Une matrice où les lignes représentent les observations et les colonnes les variables.`, mots: 'base de données matrice lignes colonnes' },
        { tex: r`\text{nombre de cellules} = k \times j`, quand: r`k = nombre de colonnes = nombre de variables. j = nombre de lignes = taille de l'échantillon. Exemple du cours : 14 fois 226 = 3 164 cellules.`, mots: 'cellules k j matrice taille échantillon' },
        { titre: 'Préparation de la base : cinq étapes', quand: r`1. Vérification du questionnaire. 2. Nettoyage des données. 3. Codage. 4. Reformulation des variables et recodage. 5. Sélection de la stratégie d'analyse des données.`, mots: 'préparation étapes vérification nettoyage codage recodage stratégie' },
        { titre: 'Export Qualtrics', quand: r`Analyse des données (Data & Analysis), Exporter et Importer, Exporter les données, Excel avec les options par défaut, Télécharger.`, mots: 'qualtrics exporter télécharger excel' },
        { titre: 'Fonctions Excel du cours', quand: r`COUNTBLANK = NB.VIDE. ROWS = LIGNES. COLUMNS = COLONNES. AVERAGE = MOYENNE. Le cours les présente en anglais.`, mots: 'excel fonctions countblank rows columns average' },
      ],
      cartes: [
        { recto: r`Dans la base de données, que représente une ligne ?`, verso: r`Une observation : les réponses d'une personne.` },
        { recto: r`Dans la base de données, que représente une colonne ?`, verso: r`Une variable : les réponses de toutes les personnes de l'échantillon pour une question donnée.` },
        { recto: r`Que désignent k et j dans « k * j cellules » ?`, verso: r`k = nombre de colonnes (variables). j = nombre de lignes (taille de l'échantillon).` },
        { recto: r`Les cinq étapes de préparation de la base, dans l'ordre ?`, verso: r`Vérification du questionnaire, nettoyage des données, codage, reformulation des variables et recodage, sélection de la stratégie d'analyse.` },
        { recto: r`La base du cours : combien de variables, combien de clients ?`, verso: r`14 questions (14 variables), 226 clients, soit 3 164 cellules.` },
        { recto: r`Par quel onglet Qualtrics commence l'export de la base ?`, verso: r`« Analyse des données » (Data & Analysis), puis Exporter et Importer.` },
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
          texte: r`<p>La fonction <b>COUNTBLANK</b> (NB.VIDE en français) compte le nombre de cellules vides dans une plage spécifiée. Elle renvoie donc le nombre de valeurs manquantes.</p>
            <p>Sur la base du cours, Excel renvoie <b>97 valeurs manquantes</b>.</p>`,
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
            <p>Dans Excel, on tape la division dans la cellule Q3. Le nombre total de cellules s'obtient avec <b>ROWS</b> (LIGNES) multiplié par <b>COLUMNS</b> (COLONNES).</p>`,
          lignes: [
            [r`Dans Q3, on tape le signe égal, la cellule du nombre de valeurs manquantes, une barre oblique, puis on ouvre une parenthèse.`, r`\texttt{=Q2/(}`],
            [r`ROWS compte les lignes. Dans le champ Array (Tableau), on saisit A2:A227 : cela fait 226 lignes.`, r`\texttt{ROWS(A2:A227)} = 226`],
            [r`On ajoute une étoile (*), puis COLUMNS, qui compte les colonnes de A2:N2. De A à N : 14 colonnes. On ferme la parenthèse.`, r`\texttt{COLUMNS(A2:N2)} = 14`],
            [r`Excel divise 97 par le nombre total de cellules.`, r`\dfrac{97}{226 \times 14} = \dfrac{97}{3\,164} \approx 0{,}0307`],
            [r`On clique sur le symbole %, puis deux fois sur le bouton qui ajoute des décimales.`, r`0{,}0307 = 3{,}07\ \%`],
          ] },
        { titre: 'La formule complète, et sa lecture',
          texte: r`<div class="regle"><b>=COUNTBLANK(plage de cellules)/(ROWS(tableau de lignes)*COLUMNS(tableau de colonnes))</b></div>
            <p>Sur la base du cours : =COUNTBLANK(A2:N227)/(ROWS(A2:A227)*COLUMNS(A2:N2)), soit environ 3,07 %.</p>
            <p class="idee"><b>Interprétation à savoir rédiger :</b> la quantité de données manquantes n'est pas considérée comme problématique, car elle est bien inférieure au seuil couramment utilisé de 10 % de l'ensemble du jeu de données. La présence de ces valeurs manquantes ne devrait donc pas affecter substantiellement les résultats des analyses statistiques.</p>
            <div class="piege"><b>Piège.</b> Ne divise pas par le nombre de répondants. On divise par le nombre total de <b>cellules</b> (lignes multipliées par colonnes).</div>` },
        { titre: 'Trois façons de traiter les données manquantes',
          texte: r`<p>Une fois le pourcentage connu, il reste à décider quoi faire des cellules vides.</p>
            <div class="piege"><b>Piège.</b> <b>Pairwise</b> = par paire : le répondant sort seulement des analyses concernées. <b>Casewise</b> = par liste : le répondant sort entièrement. Excel utilise la suppression par <b>paire</b>.</div>`,
          visuel: { type: 'schema', forme: 'colonnes', items: [
            { nom: 'Substitution par une valeur neutre', points: [r`Remplacer les valeurs manquantes par une réponse neutre (par exemple, le point médian d'une échelle de Likert)`, r`Permet de conserver toutes les observations`, r`Peut affecter la variabilité des données si elle est utilisée de manière extensive`] },
            { nom: 'Suppression par paire (pairwise)', points: [r`Les observations ne sont exclues que des analyses impliquant la ou les variables manquantes`, r`Conserve davantage de données que la suppression par liste`, r`Fait varier la taille de l'échantillon d'une analyse à l'autre`, r`<b>Excel utilise cette méthode</b>`] },
            { nom: 'Suppression par liste (casewise)', points: [r`Toute observation contenant une ou plusieurs valeurs manquantes est exclue de l'analyse ou supprimée entièrement`, r`Réduit la taille de l'échantillon`, r`Problème si l'échantillon est petit`] },
          ] } },
        { titre: 'À toi',
          question: { enonce: r`Une base de données contient 4 % de données manquantes. Que conclure ?`, choix: [r`Ce n'est pas considéré comme problématique : on est sous le seuil de 10 %`, r`C'est problématique : toute donnée manquante compromet les résultats`, r`Il faut supprimer la base et relancer la collecte`], bonne: 0,
            pourquoi: [r`Le seuil couramment utilisé est de 10 % du jeu de données. À 4 %, les valeurs manquantes ne devraient pas affecter substantiellement les résultats.`,
              r`Les données manquantes deviennent particulièrement problématiques seulement lorsqu'elles dépassent 10 % du jeu de données.`,
              r`Le cours ne demande jamais de jeter la base. Il demande de calculer le pourcentage, de le comparer à 10 %, puis de choisir un traitement.`] } },
      ],
      formules: [
        { titre: 'Données manquantes', quand: r`Les cellules vides de la base. Causes : le participant saute des questions, n'est pas en mesure de répondre, ou abandonne avant la fin. Elles peuvent biaiser les analyses.`, mots: 'données manquantes cellules vides exhaustivité' },
        { tex: r`\text{pourcentage de données manquantes} = \dfrac{\text{nombre de cellules vides}}{\text{nombre total de cellules}}`, quand: r`À comparer au seuil de 10 %. Exemple du cours : 97 cellules vides sur 3 164, soit environ 3,07 %.`, mots: 'pourcentage données manquantes formule seuil' },
        { titre: 'Seuil de 10 %', quand: r`Au-delà de 10 % du jeu de données, les données manquantes peuvent compromettre la validité et la fiabilité des résultats.`, mots: 'seuil 10 % validité fiabilité' },
        { titre: 'Formule Excel', quand: r`=COUNTBLANK(plage de cellules)/(ROWS(tableau de lignes)*COLUMNS(tableau de colonnes)). COUNTBLANK = NB.VIDE, ROWS = LIGNES, COLUMNS = COLONNES.`, mots: 'countblank rows columns nb.vide excel formule' },
        { titre: 'Substitution par une valeur neutre', quand: r`Remplacer les valeurs manquantes par une réponse neutre (point médian d'une échelle de Likert). Conserve toutes les observations, mais peut affecter la variabilité.`, mots: 'substitution valeur neutre point médian' },
        { titre: 'Pairwise et casewise', quand: r`Par paire (pairwise) : exclusion seulement des analyses concernées, taille d'échantillon variable, méthode d'Excel. Par liste (casewise) : l'observation entière est exclue, l'échantillon diminue.`, mots: 'pairwise casewise suppression paire liste' },
      ],
      cartes: [
        { recto: r`À partir de quel pourcentage les données manquantes deviennent-elles problématiques ?`, verso: r`Lorsqu'elles dépassent 10 % du jeu de données.` },
        { recto: r`Quelle fonction Excel compte les cellules vides ?`, verso: r`COUNTBLANK (NB.VIDE en français).` },
        { recto: r`Formule du pourcentage de données manquantes ?`, verso: r`Nombre de cellules vides / nombre total de cellules. Dans Excel : =COUNTBLANK(plage)/(ROWS(…)*COLUMNS(…)).` },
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
          texte: r`<p>On cherche, dans la colonne du contrôle d'attention, toutes les valeurs qui ne sont pas la bonne réponse.</p>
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
            [r`Sélectionnez et copiez l'ensemble du jeu de données, puis collez-le dans une nouvelle feuille de calcul.`, ''],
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
        { titre: 'Repérer les échecs dans Excel', quand: r`Sélectionner la colonne, Find & Select (Rechercher et Sélectionner), saisir une réponse incorrecte, Find all (Rechercher tout). Répéter pour chaque réponse incorrecte.`, mots: 'excel find select find all rechercher' },
        { titre: 'Bonne pratique', quand: r`Ne jamais modifier ni supprimer directement les données du jeu de données brut. Nettoyer et analyser sur une copie distincte (nouvelle feuille de calcul).`, mots: 'copie brut original bonne pratique' },
        { titre: 'À indiquer dans le rapport', quand: r`Le pourcentage de données manquantes, le nombre d'observations supprimées lors du nettoyage et les raisons de leur suppression.`, mots: 'rapport données manquantes observations supprimées raisons' },
      ],
      cartes: [
        { recto: r`Dans quels deux cas supprime-t-on des observations ?`, verso: r`Quand on applique une suppression par liste aux données manquantes, et quand le répondant échoue à un contrôle d'attention.` },
        { recto: r`Quel est l'item de contrôle d'attention du cours ?`, verso: r`« Si vous lisez attentivement cette question, veuillez sélectionner 1. » Toute autre réponse est un échec.` },
        { recto: r`Quelle commande Excel pour repérer les échecs au contrôle d'attention ?`, verso: r`Find & Select (Rechercher et Sélectionner), puis Find all (Rechercher tout) pour chaque réponse incorrecte.` },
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
            <p><b>Dans Excel :</b> fonction <b>Find &amp; Replace</b> (Rechercher &amp; Remplacer). Exemple : Find = 2 et Replace with = 0 pour passer du schéma de codage (1, 2) au schéma de codage muet (1, 0).</p>`,
          visuel: { type: 'schema', forme: 'colonnes', items: [
            { nom: 'Codage automatique', points: ['Oui = 1', 'Non = 2'] },
            { nom: 'Variable muette (dummy)', points: ['Oui = 1', 'Non = 0', r`Obtenue avec Find = 2, Replace with = 0`] },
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
          texte: r`<p>La variable obtenue fournit une mesure unique de la perception qu'a le participant de la réputation de l'entreprise. On répète la même procédure pour les trois items de confiance.</p>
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
          question: { enonce: r`Trois items de Likert mesurent la confiance envers l'entreprise. Comment obtenir l'indice composite « confiance » d'un participant ?`, choix: [r`En faisant la moyenne de ses trois réponses`, r`En gardant sa réponse la plus élevée`, r`En comptant ses cellules vides avec COUNTBLANK`], bonne: 0,
            pourquoi: [r`L'indice composite est la moyenne des scores des items pour chaque participant, calculée avec AVERAGE (MOYENNE).`,
              r`Garder un seul item perd l'information des deux autres. L'indice composite résume tous les items en une seule variable, par leur moyenne.`,
              r`COUNTBLANK sert à compter les données manquantes, pas à résumer des items.`] } },
      ],
      formules: [
        { titre: 'Codage', quand: r`Transformer les réponses aux questions ouvertes (mots, phrases, symboles ou images) en variables nominales pouvant être analysées quantitativement.`, mots: 'codage questions ouvertes variables nominales' },
        { titre: 'Analyse de contenu', quand: r`Classer systématiquement les réponses ouvertes en un nombre limité de catégories significatives, puis attribuer un code à chaque catégorie. Non abordée dans ce cours.`, mots: 'analyse de contenu catégories code' },
        { titre: 'Variable muette (dummy)', quand: r`Variable Oui/Non recodée Oui = 1, Non = 0 (au lieu de 1 et 2). Dans Excel : Find & Replace, Find = 2, Replace with = 0.`, mots: 'dummy muette binaire recodage find replace' },
        { titre: 'Indice composite', quand: r`Nouvelle variable qui résume tous les items mesurant le même construit. Mesure plus fiable et plus complète que n'importe quel item pris isolément.`, mots: 'indice composite construit items likert' },
        { tex: r`\text{indice composite} = \dfrac{\text{item}_1 + \text{item}_2 + \text{item}_3}{3}`, quand: r`La moyenne des scores des items, pour chaque participant. Dans Excel : AVERAGE (MOYENNE), par exemple =AVERAGE(A2:C2), puis poignée de recopie.`, mots: 'moyenne indice composite average formule' },
        { titre: r`Sélection de la stratégie d'analyse`, quand: r`Se familiariser avec le questionnaire afin de définir les analyses appropriées à réaliser.`, mots: 'stratégie analyse questionnaire' },
      ],
      cartes: [
        { recto: r`En quoi consiste le codage ?`, verso: r`Transformer les réponses aux questions ouvertes en variables nominales pouvant être analysées quantitativement (analyse de contenu).` },
        { recto: r`Qu'est-ce qu'une variable muette (dummy) ?`, verso: r`Une variable Oui/Non codée Oui = 1, Non = 0.` },
        { recto: r`Comment recoder 2 en 0 dans Excel ?`, verso: r`Find & Replace (Rechercher & Remplacer) : Find = 2, Replace with = 0.` },
        { recto: r`Qu'est-ce qu'un indice composite ?`, verso: r`Une variable qui résume tous les items mesurant le même construit : la moyenne des scores des items pour chaque participant.` },
        { recto: r`Quelle fonction Excel pour l'indice composite ?`, verso: r`AVERAGE (MOYENNE), puis poignée de recopie pour l'appliquer à chaque observation.` },
        { recto: r`Pour quelles questions crée-t-on toujours un indice composite dans ce cours ?`, verso: r`Les échelles de Likert ou les différentiels sémantiques comportant plusieurs items.` },
      ],
    },
  ],
  questions: [
    /* ---------------- Variable, modalité, observation ---------------- */
    { id: 'va1', notion: 'variable', enonce: r`Dans le processus d'étude de marché, la préparation de la base de données appartient à :`, choix: [r`l'étape 4 : Préparation et analyse des données`, r`l'étape 3 : Travail de terrain / Collecte des données`, r`l'étape 2 : Élaboration du plan de recherche`], bonne: 0,
      pourquoi: [r`Une fois les données collectées, on les prépare puis on les analyse : c'est l'étape 4.`, r`L'étape 3 est la collecte elle-même. La préparation de la base vient juste après.`, r`L'étape 2 se passe avant le terrain : on y choisit la méthode et on prévoit un plan préliminaire d'analyse.`] },
    { id: 'va2', notion: 'variable', enonce: r`Selon le cours, une variable est :`, choix: [r`la série de réponses d'un individu`, r`un concept d'intérêt qui est mesuré et quantifié dans un questionnaire`, r`une des réponses possibles à une question`], bonne: 1,
      pourquoi: [r`La série de réponses d'un individu est une observation.`, r`C'est la définition du cours. Dans les questionnaires, une variable = une question.`, r`Une réponse possible à une question est une modalité.`] },
    { id: 'va3', notion: 'variable', enonce: r`Les différentes valeurs prises par une variable s'appellent :`, choix: ['les modalités', 'les observations', 'les items'], bonne: 0,
      pourquoi: [r`Les différentes réponses obtenues pour chaque variable sont appelées modalités.`, r`Une observation est la série de réponses d'un même individu, toutes variables confondues.`, r`Un item est une affirmation d'une échelle (par exemple un des trois énoncés d'une échelle de Likert), pas une valeur prise par la variable.`] },
    { id: 'va4', notion: 'variable', enonce: r`L'ensemble des observations constitue :`, choix: ['une variable', 'une modalité', 'la base de données'], bonne: 2,
      pourquoi: [r`Une variable correspond à une question, donc à une colonne de la base.`, r`Une modalité est une réponse possible à une question.`, r`Chaque individu produit une observation, et l'ensemble des observations constitue la base de données.`] },
    { id: 'va5', notion: 'variable', enonce: r`Quelle est la première étape de l'analyse des données ?`, choix: ['Vérifier et préparer la base de données', 'Réaliser des analyses de données univariées', 'Rédiger le rapport'], bonne: 0,
      pourquoi: [r`On commence par vérifier l'exhaustivité et traiter les réponses manquantes.`, r`Les analyses univariées viennent en deuxième, une fois la base prête.`, r`Le rapport est la dernière des quatre étapes.`] },
    { id: 'va6', notion: 'variable', enonce: r`Les analyses de données univariées permettent de :`, choix: [r`comprendre les liens entre deux variables`, r`décrire une base de données et donner une première idée des résultats`, r`traiter les réponses manquantes`], bonne: 1,
      pourquoi: [r`Comprendre les liens entre deux variables, c'est le rôle des analyses bivariées.`, r`Elles décrivent la base, donnent une première idée des résultats et servent à créer des tableaux et des graphiques.`, r`Le traitement des réponses manquantes relève de la première étape : vérifier et préparer la base de données.`] },
    { id: 'va7', notion: 'variable', enonce: r`Selon le cours, chaque variable associe à chaque individu de l'échantillon :`, choix: [r`une valeur, numérique ou non`, r`une valeur obligatoirement numérique`, r`une observation`], bonne: 0,
      pourquoi: [r`« Chaque variable associe une valeur (numérique ou non) à chaque individu de l'échantillon » : par exemple, à chaque individu interrogé correspond une valeur pour l'âge.`, r`La valeur peut ne pas être un nombre : dans la série « oui, bleu, 27, femme », seul 27 est un nombre.`, r`C'est l'inverse : l'observation est la série de toutes les réponses d'un individu, une valeur par variable.`] },
    { id: 'va8', notion: 'variable', enonce: r`Dans une base de données, chaque question du questionnaire correspond à :`, choix: ['une observation', 'une modalité', 'une variable'], bonne: 2,
      pourquoi: [r`Une observation correspond à un répondant, pas à une question.`, r`Une modalité est une réponse possible à la question.`, r`Chaque question d'un questionnaire correspond à une variable dans la base de données.`] },
    { id: 'va9', notion: 'variable', enonce: r`Tu étudies le lien entre l'âge des clients et leur satisfaction. C'est une analyse :`, choix: ['bivariée', 'univariée', 'multivariée'], bonne: 0,
      pourquoi: [r`Deux variables (âge et satisfaction) : l'analyse bivariée permet de comprendre les liens entre deux variables.`, r`Une analyse univariée décrit la base variable par variable, sans chercher de lien.`, r`Le cours réserve « multivariées » aux liens entre plusieurs variables. Ici il n'y en a que deux.`] },
    { id: 'va10', notion: 'variable', enonce: r`« Introversion vs extraversion, dogmatisme, recherche de variété » sont, dans le cours, des exemples de :`, choix: ['données démographiques', 'traits de personnalité', 'attitudes'], bonne: 1,
      pourquoi: [r`Les données démographiques du cours sont l'âge, le sexe, le niveau d'éducation.`, r`Ce sont les trois exemples de traits de personnalité donnés par le cours.`, r`Les attitudes portent sur un objet : une marque, un produit, une publicité, un sponsor.`] },
    { id: 't-va1', notion: 'variable', trou: true, enonce: r`Les différentes réponses obtenues pour chaque variable sont appelées ___.`, reponses: [['modalités', 'modalité']], pourquoi: r`Les modalités sont les différentes valeurs prises par une variable.` },
    { id: 't-va2', notion: 'variable', trou: true, enonce: r`La série de réponses d'un individu constitue une ___ ; l'ensemble de ces séries constitue la ___.`, reponses: [['observation'], ['base de données', 'base', 'BDD']], pourquoi: r`Une observation par individu ; l'ensemble des observations constitue la base de données.` },
    { id: 't-va3', notion: 'variable', trou: true, enonce: r`Les analyses qui permettent de comprendre les liens entre deux variables sont les analyses ___.`, reponses: [['bivariées', 'bivariée']], pourquoi: r`Bivariées : deux variables. Multivariées : plusieurs variables. Univariées : description de la base.` },
    { id: 't-va4', notion: 'variable', trou: true, enonce: r`Les analyses qui permettent de décrire une base de données et donnent une première idée des résultats sont les analyses ___.`, reponses: [['univariées', 'univariée']], pourquoi: r`Les analyses univariées décrivent la base ; elles servent à créer des tableaux et des graphiques.` },
    { id: 'o-va1', notion: 'variable', ouverte: true, enonce: r`Définissez les termes variable, modalité et observation, en vous appuyant sur un exemple.`,
      modele: r`Une variable est un concept d'intérêt qui est mesuré et quantifié dans un questionnaire : chaque question correspond à une variable, par exemple l'âge. Les modalités sont les différentes réponses obtenues pour cette variable. Une observation est la série de modalités donnée par un individu (par exemple : oui, bleu, 27, femme). L'ensemble des observations constitue la base de données.`,
      attendu: [r`Variable : concept d'intérêt <b>mesuré et quantifié</b> dans un questionnaire ; une variable = une question.`, r`Modalités : les différentes <b>réponses (valeurs)</b> prises par une variable.`, r`Observation : la <b>série de réponses d'un individu</b>.`, r`L'ensemble des observations constitue la <b>base de données</b>.`] },
    { id: 'o-va2', notion: 'variable', ouverte: true, enonce: r`Citez dans l'ordre les quatre étapes de l'analyse des données et expliquez la différence entre analyses univariées et bivariées.`,
      modele: r`Les quatre étapes sont : vérifier et préparer la base de données (exhaustivité, réponses manquantes), réaliser des analyses univariées, réaliser des analyses bivariées (ou multivariées), puis rédiger le rapport. Les analyses univariées permettent de décrire la base de données et donnent une première idée des résultats, avec des tableaux et des graphiques. Les analyses bivariées permettent de comprendre les liens entre deux variables (multivariées : entre plusieurs variables).`,
      attendu: [r`Les quatre étapes <b>dans l'ordre</b> : préparer la base, univariées, bivariées (ou multivariées), rapport.`, r`Univariées : <b>décrire</b> la base, première idée des résultats, tableaux et graphiques.`, r`Bivariées : <b>liens entre deux variables</b>.`] },

    /* ---------------- Mesure et mise à l'échelle ---------------- */
    { id: 'me1', notion: 'mesure', enonce: r`La mesure consiste à :`, choix: [r`attribuer des nombres aux caractéristiques d'objets, d'événements et de phénomènes selon certaines règles préétablies`, r`créer un continuum sur lequel les objets mesurés sont positionnés`, r`classer les réponses ouvertes en un nombre limité de catégories`], bonne: 0,
      pourquoi: [r`C'est la définition du cours.`, r`Créer un continuum, c'est la mise à l'échelle (scaling).`, r`Classer les réponses ouvertes en catégories, c'est l'analyse de contenu (étape de codage).`] },
    { id: 'me2', notion: 'mesure', enonce: r`La mise à l'échelle (scaling) :`, choix: [r`supprime les observations incomplètes`, r`attribue de nouvelles valeurs numériques aux catégories d'une variable déjà codée`, r`transforme des « mots » en nombres en créant un continuum`], bonne: 2,
      pourquoi: [r`Supprimer des observations relève du nettoyage des données.`, r`Attribuer de nouvelles valeurs à des catégories déjà codées, c'est le recodage.`, r`La mise à l'échelle crée un continuum sur lequel les objets mesurés sont positionnés.`] },
    { id: 'me3', notion: 'mesure', enonce: r`Quels sont les deux intérêts de la mesure cités par le cours ?`, choix: [r`Elle permet l'analyse statistique et facilite la communication`, r`Elle réduit la taille de l'échantillon et le coût de l'étude`, r`Elle supprime les données manquantes et les répondants inattentifs`], bonne: 0,
      pourquoi: [r`Avec des nombres, on peut faire des statistiques et communiquer les résultats plus facilement.`, r`La mesure ne touche ni à la taille de l'échantillon ni au coût.`, r`Données manquantes et répondants inattentifs se traitent pendant la préparation de la base, pas par la mesure.`] },
    { id: 'me4', notion: 'mesure', enonce: r`Une variable est qualitative si :`, choix: [r`la réponse à la question est un nombre`, r`les réponses à la question (modalités) ne sont pas des nombres`, r`elle possède un point zéro absolu`], bonne: 1,
      pourquoi: [r`Quand la réponse est un nombre, la variable est quantitative.`, r`C'est la définition du cours de la variable catégorielle/qualitative.`, r`Le point zéro absolu caractérise l'échelle de rapport, qui est quantitative.`] },
    { id: 'me5', notion: 'mesure', enonce: r`« Combien d'enfants avez-vous ? » donne une variable :`, choix: ['quantitative', 'qualitative nominale', 'qualitative ordinale'], bonne: 0,
      pourquoi: [r`La réponse est un nombre : c'est un des exemples de variable quantitative du cours.`, r`Nominale voudrait dire que la réponse est une catégorie sans ordre, comme une marque.`, r`Ordinale voudrait dire des catégories ordonnées. Ici on a directement un nombre.`] },
    { id: 'me6', notion: 'mesure', enonce: r`« Quelle est la marque de votre voiture ? » donne une variable :`, choix: [r`quantitative d'intervalle`, 'quantitative de rapport', 'qualitative (catégorielle)'], bonne: 2,
      pourquoi: [r`Une échelle d'intervalle suppose des nombres avec des écarts égaux. Une marque n'est pas un nombre.`, r`Une échelle de rapport suppose des nombres réels avec un zéro absolu.`, r`La réponse n'est pas un nombre : c'est un exemple de variable qualitative du cours.`] },
    { id: 'me7', notion: 'mesure', enonce: r`Quelles sont les deux échelles de mesure des variables qualitatives ?`, choix: ['Nominale et ordinale', 'Intervalle et rapport', 'Ordinale et intervalle'], bonne: 0,
      pourquoi: [r`Qualitative : nominale et ordinale. Quantitative : intervalle et rapport.`, r`Intervalle et rapport sont les deux échelles des variables quantitatives.`, r`L'échelle d'intervalle est quantitative : elle n'appartient pas aux variables qualitatives.`] },
    { id: 'me8', notion: 'mesure', enonce: r`Pourquoi faut-il préciser les règles d'attribution des nombres ?`, choix: [r`Pour éviter les données manquantes`, r`Pour qu'il existe une correspondance entre le nombre et la caractéristique mesurée`, r`Pour que toutes les variables deviennent des variables de rapport`], bonne: 1,
      pourquoi: [r`Les données manquantes viennent des répondants (questions sautées, abandon), pas des règles d'attribution.`, r`C'est la raison donnée par le cours : chaque nombre de la base doit renvoyer à une réponse précise.`, r`Une règle d'attribution ne change pas la nature de la variable : une marque reste nominale.`] },
    { id: 'me9', notion: 'mesure', enonce: r`« Quel est votre niveau d'études le plus élevé ? » est classé par le cours parmi :`, choix: ['les variables qualitatives', 'les variables quantitatives', r`les variables de rapport`], bonne: 0,
      pourquoi: [r`La réponse est une catégorie (licence, master…), pas un nombre. C'est une variable qualitative, d'échelle ordinale.`, r`Une variable est quantitative lorsque la réponse est un nombre, ce qui n'est pas le cas ici.`, r`L'échelle de rapport est quantitative et suppose un zéro absolu.`] },
    { id: 't-me1', notion: 'mesure', trou: true, enonce: r`La ___ consiste à attribuer des nombres aux caractéristiques d'objets, d'événements et de phénomènes selon certaines règles préétablies.`, reponses: [['mesure']], pourquoi: r`C'est la définition de la mesure. Elle permet l'analyse statistique et facilite la communication.` },
    { id: 't-me2', notion: 'mesure', trou: true, enonce: r`La mise à l'échelle, ___ en anglais, crée un continuum : elle transforme des « mots » en ___.`, reponses: [['scaling'], ['nombres', 'nombre', 'chiffres']], pourquoi: r`La mise à l'échelle (scaling) est le processus qui consiste à créer un continuum sur lequel les objets mesurés sont positionnés.` },
    { id: 't-me3', notion: 'mesure', trou: true, enonce: r`Une variable dont les modalités ne sont pas des nombres est une variable ___.`, reponses: [['qualitative', 'catégorielle', 'qualitative/catégorielle', 'catégorielle/qualitative']], pourquoi: r`Variable catégorielle/qualitative : les réponses ne sont pas des nombres. Si la réponse est un nombre, la variable est quantitative.` },
    { id: 't-me4', notion: 'mesure', trou: true, enonce: r`Les deux échelles de mesure des variables quantitatives sont l'échelle d'___ et l'échelle de ___.`, reponses: [['intervalle', 'intervalles'], ['rapport', 'rapports', 'ratio']], pourquoi: r`Quantitative : intervalle et rapport. Qualitative : nominale et ordinale.` },
    { id: 'o-me1', notion: 'mesure', ouverte: true, enonce: r`Définissez la mesure et la mise à l'échelle (scaling). Pourquoi en a-t-on besoin dans une étude par questionnaire ?`,
      modele: r`La mesure consiste à attribuer des nombres aux caractéristiques d'objets, d'événements et de phénomènes selon certaines règles préétablies. La mise à l'échelle (scaling) est le processus qui crée un continuum sur lequel les objets mesurés sont positionnés : elle transforme des « mots » en nombres. On en a besoin parce que les réponses sont souvent exprimées en mots : les nombres permettent l'analyse statistique et facilitent la communication. Il faut préciser les règles d'attribution pour qu'il existe une correspondance entre le nombre et la caractéristique mesurée.`,
      attendu: [r`Mesure : <b>attribuer des nombres</b> à des caractéristiques selon des <b>règles préétablies</b>.`, r`Mise à l'échelle : créer un <b>continuum</b> ; transforme des « mots » en nombres.`, r`Intérêts : permet l'<b>analyse statistique</b>, facilite la <b>communication</b>.`, r`Correspondance entre le nombre et la caractéristique mesurée.`] },
    { id: 'o-me2', notion: 'mesure', ouverte: true, enonce: r`Quelle différence y a-t-il entre une variable qualitative et une variable quantitative ? Donnez un exemple de question pour chacune et les échelles de mesure associées.`,
      modele: r`Une variable est qualitative (catégorielle) si les réponses à la question ne sont pas des nombres, par exemple « Quelle est la marque de votre voiture ? ». Ses échelles de mesure sont l'échelle nominale et l'échelle ordinale. Une variable est quantitative lorsque la réponse est un nombre, par exemple « Quel âge avez-vous ? ». Ses échelles sont l'échelle d'intervalle et l'échelle de rapport.`,
      attendu: [r`Qualitative : les modalités <b>ne sont pas des nombres</b> ; quantitative : la modalité est <b>un nombre</b>.`, r`Un exemple correct pour chacune.`, r`Qualitative : <b>nominale, ordinale</b>. Quantitative : <b>intervalle, rapport</b>.`] },

    /* ---------------- Échelles nominale et ordinale ---------------- */
    { id: 'ql1', notion: 'qualitatives', enonce: r`Sur une échelle nominale, les nombres :`, choix: [r`servent uniquement d'étiquettes pour les catégories`, r`indiquent le degré de possession d'une caractéristique`, r`représentent des distances égales entre les réponses`], bonne: 0,
      pourquoi: [r`C'est la définition de l'échelle nominale, la forme de mesure la plus élémentaire.`, r`Indiquer un degré de possession, c'est l'échelle ordinale.`, r`Les distances égales définissent l'échelle d'intervalle.`] },
    { id: 'ql2', notion: 'qualitatives', enonce: r`« Des nombres sont attribués aux objets pour indiquer le degré de possession d'une caractéristique » définit l'échelle :`, choix: ['nominale', 'ordinale', 'de rapport'], bonne: 1,
      pourquoi: [r`Sur l'échelle nominale, les nombres ne sont que des étiquettes : ils n'indiquent aucun degré.`, r`L'échelle ordinale classe les observations selon un ordre significatif.`, r`L'échelle de rapport se définit par son point zéro absolu.`] },
    { id: 'ql3', notion: 'qualitatives', enonce: r`« Where was Neslei founded? » avec les réponses Ohio, Oregon, Illinois. L'échelle de mesure est :`, choix: ['nominale', 'ordinale', r`d'intervalle`], bonne: 0,
      pourquoi: [r`Trois catégories sans ordre : les codes 1, 2, 3 ne sont que des étiquettes.`, r`Il n'y a aucun ordre significatif entre Ohio, Oregon et Illinois.`, r`Une échelle d'intervalle suppose des nombres avec des écarts égaux. Un État n'est pas un nombre.`] },
    { id: 'ql4', notion: 'qualitatives', enonce: r`« Your highest level of education is: High School, Bachelor Degree, Master Degree, PhD ». L'échelle de mesure est :`, choix: ['nominale', 'de rapport', 'ordinale'], bonne: 2,
      pourquoi: [r`Les catégories ont un ordre significatif, du niveau le plus bas au plus élevé : ce n'est plus du nominal.`, r`Les réponses ne sont pas des nombres réels et il n'y a pas de zéro absolu.`, r`Les codes 1 à 4 suivent un ordre significatif, sans que la distance entre deux rangs soit précisée.`] },
    { id: 'ql5', notion: 'qualitatives', enonce: r`Dans Qualtrics, les nombres attribués aux modalités d'une question nominale sont définis par :`, choix: [r`l'ordre des réponses dans le questionnaire`, r`la fréquence de chaque réponse`, r`l'ordre alphabétique des réponses`], bonne: 0,
      pourquoi: [r`Qualtrics attribue automatiquement les nombres selon l'ordre des réponses dans le questionnaire.`, r`Le code est fixé avant la collecte : il ne dépend pas du nombre de personnes qui choisissent la réponse.`, r`Dans l'exemple du cours, Ohio = 1, Oregon = 2, Illinois = 3 : c'est l'ordre d'affichage, pas l'alphabet.`] },
    { id: 'ql6', notion: 'qualitatives', enonce: r`Sur une échelle ordinale, que sait-on de la distance entre deux rangs ?`, choix: [r`Elle est égale entre tous les rangs`, r`Rien n'est précisé`, r`Elle se calcule à partir du zéro absolu`], bonne: 1,
      pourquoi: [r`Des distances égales, c'est la propriété de l'échelle d'intervalle.`, r`L'échelle ordinale donne un ordre, mais rien n'est précisé quant à la distance entre deux rangs.`, r`Le zéro absolu n'existe que sur l'échelle de rapport.`] },
    { id: 'ql7', notion: 'qualitatives', enonce: r`Quelles statistiques le cours associe-t-il à une variable nominale ?`, choix: ['Fréquences, pourcentages, chi-carré', 'Moyennes et écarts-types', 'Corrélation et régression'], bonne: 0,
      pourquoi: [r`Ce sont les trois statistiques listées pour les échelles nominale et ordinale.`, r`Moyennes et écarts-types apparaissent à partir de l'échelle d'intervalle.`, r`Corrélation et régression apparaissent à partir de l'échelle d'intervalle.`] },
    { id: 'ql8', notion: 'qualitatives', enonce: r`La question « Where was Neslei founded? » est codée Ohio = 1, Oregon = 2, Illinois = 3. Un étudiant calcule la moyenne des codes, trouve 2,1 et écrit « la réponse moyenne est 2,1 ». Où est l'erreur ?`, choix: [r`Il aurait dû coder les réponses 0, 1 et 2`, r`La moyenne est correcte, mais il manque l'écart-type`, r`Les nombres ne sont que des étiquettes : cette variable se décrit avec des fréquences et des pourcentages`], bonne: 2,
      pourquoi: [r`Changer les codes ne change rien : ce sont toujours des étiquettes sans valeur numérique.`, r`Moyennes et écarts-types n'apparaissent dans les listes du cours qu'à partir de l'échelle d'intervalle. Sur de simples étiquettes, ils ne veulent rien dire.`, r`Sur une échelle nominale, les nombres servent uniquement d'étiquettes. Le cours liste fréquences, pourcentages et chi-carré.`] },
    { id: 'ql9', notion: 'qualitatives', enonce: r`Quelle échelle est « la forme de mesure la plus élémentaire » ?`, choix: ['Nominale', 'Ordinale', 'De rapport'], bonne: 0,
      pourquoi: [r`L'échelle nominale se contente de classer les observations en catégories.`, r`L'échelle ordinale ajoute déjà un ordre : elle est plus riche que la nominale.`, r`L'échelle de rapport est la plus riche des quatre.`] },
    { id: 'ql10', notion: 'qualitatives', enonce: r`Les catégories d'une échelle ordinale sont :`, choix: [r`mutuellement exclusives et exhaustives, sans ordre`, r`mutuellement exclusives, exhaustives et ordonnées`, r`séparées par des distances égales`], bonne: 1,
      pourquoi: [r`Sans ordre, on décrit l'échelle nominale.`, r`C'est la formulation du cours pour l'échelle ordinale.`, r`Les distances égales caractérisent l'échelle d'intervalle. Sur l'ordinale, rien n'est précisé quant à la distance.`] },
    { id: 'ql11', notion: 'qualitatives', enonce: r`Q9 d'une enquête : « Quel est votre principal moyen de transport pour vous rendre au travail ? » (voiture personnelle, covoiturage, moto/scooter, transports en commun, vélo, marche à pied). L'échelle de mesure est :`, choix: ['nominale', 'ordinale', r`d'intervalle`], bonne: 0,
      pourquoi: [r`Des catégories sans ordre significatif : les nombres attribués ne seraient que des étiquettes.`, r`Aucun moyen de transport n'est « plus » ou « moins » qu'un autre : il n'y a pas d'ordre.`, r`Les réponses ne sont pas des nombres.`] },
    { id: 'ql12', notion: 'qualitatives', enonce: r`Laquelle de ces variables est ordinale ?`, choix: [r`Le pays d'origine`, r`Le temps de trajet en tranches (moins de 15 minutes, 15 à 30 minutes, …)`, r`Le genre`], bonne: 1,
      pourquoi: [r`Le pays d'origine est un exemple d'échelle nominale donné par le cours.`, r`Les tranches se rangent du trajet le plus court au plus long : un ordre significatif, sans distance précise.`, r`Le genre (ou le sexe) est un exemple d'échelle nominale.`] },
    { id: 'ql13', notion: 'qualitatives', enonce: r`À quelle échelle le cours attribue-t-il un « faible pouvoir explicatif » ?`, choix: ['Nominale', r`D'intervalle`, 'De rapport'], bonne: 0,
      pourquoi: [r`C'est une des quatre caractéristiques listées pour l'échelle nominale, avec « forme de mesure la plus élémentaire ».`, r`L'échelle d'intervalle est au contraire présentée comme le type de mesure le plus flexible à utiliser.`, r`L'échelle de rapport a la liste de statistiques la plus longue, jusqu'aux analyses plus sophistiquées.`] },
    { id: 'ql14', notion: 'qualitatives', enonce: r`« L'étendue des catégories peut être arbitraire » est une caractéristique que le cours donne pour l'échelle :`, choix: ['de rapport', 'ordinale', r`d'intervalle`], bonne: 1,
      pourquoi: [r`Sur l'échelle de rapport, les nombres sont des nombres réels, avec un point zéro absolu.`, r`C'est une des caractéristiques de l'échelle ordinale : on connaît l'ordre des catégories, mais rien n'est précisé quant à la distance entre deux rangs.`, r`Sur l'échelle d'intervalle, la distance entre les descripteurs est connue.`] },
    { id: 't-ql1', notion: 'qualitatives', trou: true, enonce: r`Sur une échelle ___, les nombres servent uniquement d'étiquettes pour les catégories.`, reponses: [['nominale', 'nominal']], pourquoi: r`Échelle nominale : forme de mesure la plus élémentaire, les nombres sont de simples étiquettes.` },
    { id: 't-ql2', notion: 'qualitatives', trou: true, enonce: r`Les catégories d'une échelle nominale doivent être mutuellement ___ et ___.`, reponses: [['exclusives', 'exclusive'], ['exhaustives', 'exhaustive']], pourquoi: r`Mutuellement exclusives et exhaustives. Pour l'échelle ordinale, on ajoute « ordonnées ».` },
    { id: 't-ql3', notion: 'qualitatives', trou: true, enonce: r`Variable « niveau d'études le plus élevé (lycée, licence, master, doctorat) » : échelle ___.`, reponses: [['ordinale', 'ordinal']], pourquoi: r`Les catégories suivent un ordre significatif, du niveau le plus bas au plus élevé, sans distance connue entre les rangs.` },
    { id: 't-ql4', notion: 'qualitatives', trou: true, enonce: r`Variable « pays d'origine » : échelle ___.`, reponses: [['nominale', 'nominal']], pourquoi: r`Des catégories sans ordre : c'est un des exemples d'échelle nominale du cours (sexe, pays d'origine, origine ethnique).` },
    { id: 'o-ql1', notion: 'qualitatives', ouverte: true, enonce: r`Quelle différence y a-t-il entre une échelle nominale et une échelle ordinale ? Donnez un exemple de chacune et les statistiques qu'elles permettent.`,
      modele: r`Sur une échelle nominale, les nombres servent uniquement d'étiquettes pour les catégories, par exemple le pays d'origine ou le sexe. Sur une échelle ordinale, les nombres indiquent le degré de possession d'une caractéristique : les catégories suivent un ordre significatif, par exemple le niveau d'études, mais rien n'est précisé quant à la distance entre deux rangs. Les deux sont des échelles qualitatives et permettent les fréquences, les pourcentages et le chi-carré.`,
      attendu: [r`Nominale : les nombres sont de simples <b>étiquettes</b>, sans ordre.`, r`Ordinale : <b>ordre significatif</b> (degré de possession), <b>distance inconnue</b> entre les rangs.`, r`Un exemple correct pour chacune.`, r`Statistiques : <b>fréquences, pourcentages, chi-carré</b>.`] },
    { id: 'o-ql2', notion: 'qualitatives', ouverte: true, enonce: r`Dans votre base de données, la variable « moyen de transport » est codée de 1 à 6 par Qualtrics. Un camarade propose d'en calculer la moyenne. Que lui répondez-vous ?`,
      modele: r`La variable « moyen de transport » est mesurée sur une échelle nominale : les nombres de 1 à 6 servent uniquement d'étiquettes pour les catégories et sont définis par l'ordre des réponses dans le questionnaire. Une moyenne de ces codes n'a donc aucun sens : le cours ne liste les moyennes qu'à partir de l'échelle d'intervalle. Il faut décrire cette variable avec les statistiques de l'échelle nominale : fréquences, pourcentages, chi-carré.`,
      attendu: [r`Identifier l'échelle : <b>nominale</b>.`, r`Les nombres sont des <b>étiquettes</b> attribuées selon l'ordre des réponses.`, r`La moyenne n'a pas de sens ; utiliser <b>fréquences et pourcentages</b> (chi-carré).`] },

    /* ---------------- Échelles d'intervalle et de rapport ---------------- */
    { id: 'qt1', notion: 'quantitatives', enonce: r`L'échelle d'intervalle se définit ainsi :`, choix: [r`des distances numériquement égales sur l'échelle représentent des distances égales dans les caractéristiques mesurées`, r`les nombres servent uniquement d'étiquettes pour les catégories`, r`les nombres indiquent un ordre, sans rien préciser de la distance entre deux rangs`], bonne: 0,
      pourquoi: [r`C'est la définition du cours : la distance entre les descripteurs est connue.`, r`C'est la définition de l'échelle nominale.`, r`C'est l'échelle ordinale : un ordre, mais pas de distance connue.`] },
    { id: 'qt2', notion: 'quantitatives', enonce: r`Qu'est-ce qui distingue l'échelle de rapport de l'échelle d'intervalle ?`, choix: [r`Des catégories ordonnées`, r`Des distances égales entre les valeurs`, r`Un point zéro absolu, qui signifie l'absence de la caractéristique`], bonne: 2,
      pourquoi: [r`L'ordre existe déjà sur l'échelle d'intervalle (et sur l'ordinale).`, r`Les distances égales sont déjà la définition de l'échelle d'intervalle.`, r`L'échelle de rapport possède toutes les caractéristiques de l'échelle d'intervalle et, de plus, un point zéro absolu.`] },
    { id: 'qt3', notion: 'quantitatives', enonce: r`Quelle échelle le cours qualifie-t-il de « type de mesure le plus flexible à utiliser » ?`, choix: [r`L'échelle d'intervalle`, r`L'échelle ordinale`, r`L'échelle nominale`], bonne: 0,
      pourquoi: [r`C'est une des quatre caractéristiques listées pour l'échelle d'intervalle.`, r`L'échelle ordinale ne permet que fréquences, pourcentages et chi-carré.`, r`L'échelle nominale est la plus élémentaire, avec un faible pouvoir explicatif.`] },
    { id: 'qt4', notion: 'quantitatives', enonce: r`Quelle image le cours utilise-t-il pour illustrer l'échelle d'intervalle ?`, choix: ['Une balance graduée en kg', 'Un thermomètre', 'Une liste de niveaux de diplôme'], bonne: 1,
      pourquoi: [r`La balance en kg illustre l'échelle de rapport : zéro kilo veut dire absence de poids.`, r`Le thermomètre a des écarts égaux mais pas de véritable point zéro.`, r`Les niveaux de diplôme illustrent l'échelle ordinale.`] },
    { id: 'qt5', notion: 'quantitatives', enonce: r`Q6 d'une enquête : « À combien de kilomètres environ habitez-vous de votre lieu de travail ? ___ km ». L'échelle de mesure est :`, choix: ['de rapport', r`d'intervalle`, 'ordinale'], bonne: 0,
      pourquoi: [r`La réponse est un nombre réel et 0 km signifie l'absence de distance : il y a un point zéro absolu.`, r`Une échelle d'intervalle n'a pas de véritable point zéro. Ici le zéro a un sens.`, r`Ce serait ordinal si la distance était demandée en tranches. Ici le répondant écrit le nombre exact.`] },
    { id: 'qt6', notion: 'quantitatives', enonce: r`D'après les listes du cours, à partir de quelle échelle peut-on calculer des moyennes et des écarts-types ?`, choix: ['Nominale', 'Ordinale', 'Intervalle'], bonne: 2,
      pourquoi: [r`Pour l'échelle nominale, le cours liste seulement fréquences, pourcentages et chi-carré.`, r`Pour l'échelle ordinale aussi : fréquences, pourcentages, chi-carré.`, r`Moyennes et écarts-types apparaissent dans la liste de l'échelle d'intervalle, puis dans celle de l'échelle de rapport.`] },
    { id: 'qt7', notion: 'quantitatives', enonce: r`Quelle ligne figure seulement dans la liste des statistiques de l'échelle de rapport ?`, choix: ['Analyses plus sophistiquées', 'Analyse de variance', 'Chi-carré'], bonne: 0,
      pourquoi: [r`C'est la seule ligne ajoutée par rapport à l'échelle d'intervalle.`, r`L'analyse de variance figure déjà dans la liste de l'échelle d'intervalle.`, r`Le chi-carré figure dans la liste des quatre échelles.`] },
    { id: 'qt8', notion: 'quantitatives', enonce: r`Sur une échelle de rapport, les nombres attribués aux réponses sont :`, choix: [r`des symboles représentant une idée telle que « beaucoup »`, r`des nombres réels`, r`de simples étiquettes de catégories`], bonne: 1,
      pourquoi: [r`C'est justement ce que le cours exclut pour l'échelle de rapport.`, r`Les nombres attribués aux réponses sont des nombres réels, et non des symboles.`, r`Les étiquettes caractérisent l'échelle nominale.`] },
    { id: 'qt9', notion: 'quantitatives', enonce: r`D'après les listes du cours, le chi-carré peut s'utiliser :`, choix: [r`avec les quatre échelles de mesure`, r`seulement avec les échelles qualitatives`, r`seulement avec les échelles quantitatives`], bonne: 0,
      pourquoi: [r`Le chi-carré figure dans la liste des statistiques de chacune des quatre échelles.`, r`Il figure aussi dans les listes des échelles d'intervalle et de rapport.`, r`Il figure aussi dans les listes des échelles nominale et ordinale.`] },
    { id: 'qt10', notion: 'quantitatives', enonce: r`Laquelle de ces variables est mesurée sur une échelle de rapport ?`, choix: [r`Le niveau d'études`, r`Le genre`, r`Le poids en kg`], bonne: 2,
      pourquoi: [r`Le niveau d'études est ordinal : des catégories rangées dans un ordre.`, r`Le genre est nominal : des catégories sans ordre.`, r`Le poids est un nombre réel avec un zéro absolu : c'est une des images du cours pour l'échelle de rapport.`] },
    { id: 'qt11', notion: 'quantitatives', enonce: r`Tu veux calculer une corrélation entre deux variables. D'après les listes du cours, elles doivent être mesurées au minimum sur une échelle :`, choix: [r`d'intervalle`, 'ordinale', 'nominale'], bonne: 0,
      pourquoi: [r`« Corrélation et régression » apparaît à partir de l'échelle d'intervalle.`, r`Pour l'échelle ordinale, le cours liste seulement fréquences, pourcentages et chi-carré.`, r`Pour l'échelle nominale aussi : fréquences, pourcentages, chi-carré.`] },
    { id: 't-qt1', notion: 'quantitatives', trou: true, enonce: r`L'échelle de rapport possède toutes les caractéristiques de l'échelle d'intervalle et, de plus, un point ___ absolu.`, reponses: [['zéro', '0']], pourquoi: r`Le point zéro absolu signifie l'absence de la caractéristique.` },
    { id: 't-qt2', notion: 'quantitatives', trou: true, enonce: r`Variable « distance domicile-travail en kilomètres » : échelle de ___.`, reponses: [['rapport', 'ratio']], pourquoi: r`La réponse est un nombre réel et zéro kilomètre signifie l'absence de distance : point zéro absolu.` },
    { id: 't-qt3', notion: 'quantitatives', trou: true, enonce: r`Sur une échelle d'___, des distances numériquement égales représentent des distances égales dans les caractéristiques mesurées, mais il n'y a pas de véritable point zéro.`, reponses: [['intervalle', 'intervalles']], pourquoi: r`C'est la définition de l'échelle d'intervalle, illustrée par le thermomètre.` },
    { id: 't-qt4', notion: 'quantitatives', trou: true, enonce: r`À partir de l'échelle d'intervalle, on peut calculer des moyennes et des ___.`, reponses: [['écarts-types', 'écart-type', 'écarts types', 'écart type']], pourquoi: r`Intervalle et rapport : moyennes et écarts-types, corrélation et régression, analyse de variance.` },
    { id: 'o-qt1', notion: 'quantitatives', ouverte: true, enonce: r`Quelle différence y a-t-il entre une échelle d'intervalle et une échelle de rapport ? Illustrez par un exemple de chacune.`,
      modele: r`Sur une échelle d'intervalle, des distances numériquement égales sur l'échelle représentent des distances égales dans les caractéristiques mesurées, mais il n'y a pas de véritable point zéro : c'est le cas du thermomètre. L'échelle de rapport possède toutes les caractéristiques de l'échelle d'intervalle et, de plus, un point zéro absolu qui signifie l'absence de la caractéristique, par exemple le poids en kg ou une distance en km. Les deux sont des échelles quantitatives.`,
      attendu: [r`Intervalle : <b>distances égales</b>, mais <b>pas de véritable point zéro</b>.`, r`Rapport : mêmes caractéristiques, plus un <b>point zéro absolu</b> (= absence de la caractéristique).`, r`Un exemple correct pour chacune (thermomètre ; poids, taille, distance).`] },
    { id: 'o-qt2', notion: 'quantitatives', ouverte: true, enonce: r`Citez les quatre échelles de mesure, de la plus élémentaire à la plus riche, et indiquez les statistiques que le cours associe à chacune.`,
      modele: r`Les deux échelles qualitatives sont la nominale (les nombres sont des étiquettes) et l'ordinale (ordre significatif) : elles permettent les fréquences, les pourcentages et le chi-carré. Les deux échelles quantitatives sont l'intervalle (distances égales, pas de vrai zéro) et le rapport (zéro absolu). L'échelle d'intervalle ajoute les moyennes et écarts-types, la corrélation et la régression, et l'analyse de variance. L'échelle de rapport permet en plus des analyses plus sophistiquées.`,
      attendu: [r`L'ordre : <b>nominale, ordinale, intervalle, rapport</b>.`, r`Nominale et ordinale : <b>fréquences, pourcentages, chi-carré</b>.`, r`Intervalle : en plus, <b>moyennes et écarts-types, corrélation et régression, analyse de variance</b>.`, r`Rapport : en plus, analyses plus sophistiquées.`] },

    /* ---------------- Likert, types de question, transformation ---------------- */
    { id: 'lk1', notion: 'likert', enonce: r`Par nature, une échelle de Likert est une variable :`, choix: ['ordinale qualitative', 'de rapport', 'nominale'], bonne: 0,
      pourquoi: [r`Le cours le dit : « bien qu'elles soient par nature des variables ordinales qualitatives », on les traite comme d'intervalle.`, r`Une échelle d'accord n'a pas de point zéro absolu.`, r`Les degrés d'accord sont ordonnés : ce n'est pas du nominal.`] },
    { id: 'lk2', notion: 'likert', enonce: r`Dans ce cours, les échelles de Likert sont traitées comme des variables :`, choix: ['ordinales', r`d'intervalle`, 'de rapport'], bonne: 1,
      pourquoi: [r`C'est leur nature d'origine, mais pas la façon dont le cours les traite.`, r`En sciences sociales, les échelles de Likert sont traitées comme des variables d'intervalle.`, r`Il faudrait un point zéro absolu, ce qu'une échelle d'accord n'a pas.`] },
    { id: 'lk3', notion: 'likert', enonce: r`Dans ce cours, quelle échelle de mesure associe-t-on au différentiel sémantique ?`, choix: [r`Échelle d'intervalle`, 'Échelle nominale', 'Échelle ordinale'], bonne: 0,
      pourquoi: [r`Comme l'échelle de Likert, le différentiel sémantique s'utilise comme variable d'intervalle.`, r`Les positions d'un différentiel sémantique sont ordonnées et chiffrées : ce n'est pas du nominal.`, r`Le cours demande de le traiter comme une variable d'intervalle, pas ordinale.`] },
    { id: 'lk4', notion: 'likert', enonce: r`D'après le tableau « Questions et échelles », une question dichotomique donne une échelle :`, choix: ['ordinale', r`d'intervalle`, 'nominale'], bonne: 2,
      pourquoi: [r`Deux catégories comme Oui/Non n'ont pas d'ordre significatif.`, r`L'échelle d'intervalle correspond à Likert et au différentiel sémantique.`, r`Question dichotomique : échelle nominale.`] },
    { id: 'lk5', notion: 'likert', enonce: r`D'après le tableau « Questions et échelles », une question ouverte donne une échelle :`, choix: ['nominale ou de rapport', 'toujours ordinale', r`toujours d'intervalle`], bonne: 0,
      pourquoi: [r`Nominale si la réponse est en mots, de rapport si la réponse est un nombre comme l'âge.`, r`Le tableau n'associe pas la question ouverte à l'échelle ordinale.`, r`L'échelle d'intervalle correspond à Likert et au différentiel sémantique.`] },
    { id: 'lk6', notion: 'likert', enonce: r`D'après le tableau « Questions et échelles », une question à évaluation continue donne une échelle :`, choix: ['nominale', r`d'intervalle/de rapport`, 'nominale/ordinale'], bonne: 1,
      pourquoi: [r`Nominale correspond à la question dichotomique.`, r`Question à évaluation continue : échelle d'intervalle/de rapport.`, r`Nominale/ordinale correspond à la question à choix multiples.`] },
    { id: 'lk7', notion: 'likert', enonce: r`Peut-on transformer le « nombre de jours passés à Lyon » en « peu de jours / quelques jours / plusieurs jours » ?`, choix: [r`Oui : une variable quantitative peut toujours devenir qualitative en créant des sous-groupes de valeurs`, r`Non : on ne peut jamais changer l'échelle d'une variable`, r`Oui, mais seulement s'il s'agit d'une échelle de Likert`], bonne: 0,
      pourquoi: [r`C'est l'exemple du cours : 0 à 4 jours, 5 à 7 jours, plus de 7 jours.`, r`Le sens quantitative vers qualitative est toujours possible. C'est le sens inverse qui est impossible.`, r`La règle vaut pour toute variable quantitative, pas seulement pour les échelles de Likert.`] },
    { id: 'lk8', notion: 'likert', enonce: r`Quel conseil le cours donne-t-il pour rédiger les questions ?`, choix: [r`Privilégier les variables qualitatives, plus simples à analyser`, r`Poser uniquement des questions ouvertes`, r`Privilégier les variables quantitatives et les transformer si nécessaire en variables catégorielles`], bonne: 2,
      pourquoi: [r`C'est l'inverse : les variables quantitatives permettent davantage d'analyses statistiques.`, r`Le cours ne dit pas cela. Il compare variables quantitatives et qualitatives.`, r`Dans la mesure du possible, on privilégie le quantitatif : on pourra toujours le regrouper ensuite.`] },
    { id: 'lk9', notion: 'likert', enonce: r`Tu as demandé l'âge en tranches (18-25 ans, 26-35 ans…). Plus tard, tu veux l'âge moyen exact. Est-ce possible ?`, choix: [r`Non : on ne peut pas transformer une variable qualitative en variable quantitative`, r`Oui, en faisant la moyenne des codes attribués par Qualtrics`, r`Oui, avec Find & Replace dans Excel`], bonne: 0,
      pourquoi: [r`L'information exacte est perdue. C'est pourquoi le cours conseille de poser la question sous forme quantitative.`, r`Les codes 1, 2, 3… désignent des tranches, pas des âges.`, r`Find & Replace change un code en un autre : il ne recrée pas l'âge exact de chaque personne.`] },
    { id: 'lk10', notion: 'likert', enonce: r`Q8 d'une enquête : « Utilisez-vous les installations de stationnement de l'entreprise ? Oui / Non ». Type de question et échelle :`, choix: [r`question à choix multiples, échelle ordinale`, r`question dichotomique, échelle nominale`, r`échelle de Likert, échelle d'intervalle`], bonne: 1,
      pourquoi: [r`Il n'y a que deux réponses et aucun ordre entre elles.`, r`Deux réponses possibles : question dichotomique, donc échelle nominale d'après le tableau du cours.`, r`Une échelle de Likert mesure un degré d'accord avec une affirmation, sur plusieurs points.`] },
    { id: 'lk11', notion: 'likert', enonce: r`Q11 d'une enquête : « Indiquez votre niveau d'accord avec les affirmations suivantes, de 1 (= Fortement en désaccord) à 7 (= Fortement d'accord) ». Type de question et échelle dans ce cours :`, choix: [r`échelle de Likert, échelle d'intervalle`, r`question à choix multiples, échelle nominale`, r`question ouverte, échelle de rapport`], bonne: 0,
      pourquoi: [r`Un degré d'accord avec des affirmations : c'est une échelle de Likert, traitée comme variable d'intervalle.`, r`Les sept réponses sont des degrés d'accord ordonnés, pas des catégories sans ordre.`, r`Le répondant n'écrit rien librement : il choisit un point sur l'échelle.`] },
    { id: 'lk12', notion: 'likert', enonce: r`Avec les groupes du cours (peu de jours : 0 à 4 ; quelques jours : 5 à 7 ; plusieurs jours : plus de 7), un visiteur resté 7 jours à Lyon est classé dans :`, choix: ['Peu de jours', 'Plusieurs jours', 'Quelques jours'], bonne: 2,
      pourquoi: [r`« Peu de jours » s'arrête à 4 jours.`, r`« Plusieurs jours » commence au-delà de 7 jours, donc à partir de 8.`, r`7 jours est la borne haute du groupe « quelques jours » (de 5 à 7 jours).`] },
    { id: 't-lk1', notion: 'likert', trou: true, enonce: r`Dans ce cours, les échelles de Likert et le différentiel sémantique sont utilisés comme des variables d'___.`, reponses: [['intervalle', 'intervalles']], pourquoi: r`Par nature ordinales qualitatives, elles sont traitées comme des variables d'intervalle en sciences sociales.` },
    { id: 't-lk2', notion: 'likert', trou: true, enonce: r`Question dichotomique (Oui / Non) : échelle ___.`, reponses: [['nominale', 'nominal']], pourquoi: r`Tableau « Questions et échelles » : question dichotomique, échelle nominale.` },
    { id: 't-lk3', notion: 'likert', trou: true, enonce: r`Une variable ___ peut toujours être transformée en variable ___ en créant des sous-groupes de valeurs ; l'inverse n'est pas possible.`, reponses: [['quantitative'], ['qualitative', 'catégorielle']], pourquoi: r`Du quantitatif vers le qualitatif, jamais dans l'autre sens.` },
    { id: 't-lk4', notion: 'likert', trou: true, enonce: r`« Quel âge avez-vous ? » (réponse libre en années) est une question ouverte dont la réponse est un nombre. Échelle de mesure : échelle de ___.`, reponses: [['rapport', 'ratio']], pourquoi: r`Question ouverte : nominale ou de rapport. L'âge est un nombre avec un zéro absolu : échelle de rapport.` },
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
    { id: 'bd1', notion: 'base', enonce: r`Dans la base de données, une ligne correspond :`, choix: [r`aux réponses d'une personne`, r`aux réponses de toutes les personnes pour une question donnée`, r`à une des réponses possibles à une question`], bonne: 0,
      pourquoi: [r`Les lignes représentent les observations : une ligne par personne interrogée.`, r`C'est la définition d'une colonne, c'est-à-dire d'une variable.`, r`Une réponse possible à une question est une modalité.`] },
    { id: 'bd2', notion: 'base', enonce: r`Dans la base de données, une colonne correspond :`, choix: [r`aux réponses d'une seule personne à toutes les questions`, r`aux réponses de toutes les personnes de l'échantillon pour une question donnée`, r`au nombre de données manquantes`], bonne: 1,
      pourquoi: [r`C'est une ligne, c'est-à-dire une observation.`, r`Les colonnes représentent les variables : une colonne par question.`, r`Les données manquantes sont des cellules vides, dispersées dans la matrice.`] },
    { id: 'bd3', notion: 'base', enonce: r`Dans « la matrice comporte k * j cellules », k désigne :`, choix: [r`le nombre de lignes, c'est-à-dire la taille de l'échantillon`, r`le nombre de cellules vides`, r`le nombre de colonnes, c'est-à-dire le nombre de variables`], bonne: 2,
      pourquoi: [r`Le nombre de lignes est noté j.`, r`Les cellules vides se comptent à part, avec COUNTBLANK.`, r`k = nombre de colonnes = nombre de variables ; j = nombre de lignes = taille de l'échantillon.`] },
    { id: 'bd4', notion: 'base', enonce: r`La base du cours compte 14 variables et 226 clients. Combien de cellules comporte la matrice ?`, choix: [r`3 164`, r`240`, r`226`], bonne: 0,
      pourquoi: [r`k * j = $14 \times 226 = 3\,164$ cellules.`, r`240 est la somme $14 + 226$. Il faut multiplier.`, r`226 est seulement le nombre de lignes.`],
      correction: [[r`On multiplie le nombre de variables par la taille de l'échantillon.`, r`k \times j = 14 \times 226`], [r`De tête : 226 fois 10, plus 226 fois 4.`, r`2\,260 + 904 = 3\,164`]] },
    { id: 'bd5', notion: 'base', gen: () => {
        const k = entier(5, 12), j = tirer([20, 30, 40, 50, 100, 200]);
        return { enonce: r`Un questionnaire de ${k} questions a été complété par ${j} personnes. Combien de cellules comporte la base de données ?`,
          choix: [fr(k * j), fr(k + j), fr(j)].map(x => '$' + x + '$'), bonne: 0,
          pourquoi: [r`k * j : ${k} variables multipliées par ${j} observations.`, r`Tu as additionné. La matrice comporte k * j cellules : on multiplie les colonnes par les lignes.`, r`C'est seulement le nombre de lignes (la taille de l'échantillon). Il faut le multiplier par le nombre de variables.`],
          correction: [[r`Chaque question est une variable, donc une colonne.`, r`k = ${k}`], [r`Chaque personne est une observation, donc une ligne.`, r`j = ${j}`], [r`On multiplie.`, r`k \times j = ${k} \times ${j} = ${fr(k * j)}`]] };
      } },
    { id: 'bd6', notion: 'base', enonce: r`Pour télécharger ta base de données depuis Qualtrics, sur quel onglet cliques-tu en premier ?`, choix: [r`« Analyse des données » (Data & Analysis)`, r`« Résultats » (Results)`, r`« Distributions »`], bonne: 0,
      pourquoi: [r`Depuis la page d'accueil de l'enquête, on clique sur « Analyse des données », puis sur Exporter et Importer.`, r`Cet onglet existe bien dans Qualtrics, mais le cours fait partir l'export de « Analyse des données ».`, r`Cet onglet est voisin dans la barre de Qualtrics, mais ce n'est pas celui que le cours indique pour exporter la base.`] },
    { id: 'bd7', notion: 'base', enonce: r`Dans la préparation de la base de données, quelle étape vient juste après la vérification du questionnaire ?`, choix: ['Le codage', 'Le nettoyage des données', r`La sélection de la stratégie d'analyse`], bonne: 1,
      pourquoi: [r`Le codage est la troisième étape, après le nettoyage.`, r`Ordre : vérification du questionnaire, nettoyage des données, codage, reformulation et recodage, stratégie d'analyse.`, r`C'est la dernière des cinq étapes.`] },
    { id: 'bd8', notion: 'base', enonce: r`Quelle est la dernière étape de la préparation de la base de données ?`, choix: [r`Sélection de la stratégie d'analyse des données`, r`Reformulation des variables et recodage`, r`Nettoyage des données`], bonne: 0,
      pourquoi: [r`On termine en se familiarisant avec le questionnaire pour définir les analyses appropriées.`, r`C'est l'avant-dernière étape.`, r`Le nettoyage est la deuxième étape.`] },
    { id: 'bd9', notion: 'base', enonce: r`La vérification de l'exhaustivité de la base de données fait partie de quelle étape ?`, choix: ['Codage', 'Nettoyage des données', 'Vérification du questionnaire'], bonne: 2,
      pourquoi: [r`Le codage transforme les questions ouvertes en variables catégorielles.`, r`Le nettoyage supprime les données non satisfaisantes.`, r`La première étape, vérification du questionnaire, consiste à vérifier l'exhaustivité de la base.`] },
    { id: 'bd10', notion: 'base', enonce: r`Pourquoi le cours recommande-t-il de configurer Excel en anglais ?`, choix: [r`Parce que les commandes, les fonctions et les opérations sont présentées en anglais dans le cours`, r`Parce que les fonctions statistiques n'existent pas dans la version française`, r`Parce que Qualtrics n'exporte que vers un Excel en anglais`], bonne: 0,
      pourquoi: [r`C'est pour faciliter le suivi des exercices et des explications.`, r`Les fonctions existent en français sous un autre nom (NB.VIDE, LIGNES, COLONNES, MOYENNE) et restent identiques d'une version à l'autre.`, r`Le cours ne dit rien de tel : l'export Qualtrics se fait simplement au format Excel.`] },
    { id: 'bd11', notion: 'base', enonce: r`Dans la fenêtre d'export de Qualtrics, que demande le cours ?`, choix: [r`Sélectionner SPSS`, r`Sélectionner Excel et laisser les options par défaut`, r`Sélectionner CSV et modifier les options`], bonne: 1,
      pourquoi: [r`SPSS est un autre format proposé, mais le cours travaille sur Excel.`, r`« Sélectionnez Excel et laissez les options par défaut », puis « Cliquez sur Télécharger ».`, r`Le cours demande Excel, avec les options par défaut.`] },
    { id: 'bd12', notion: 'base', enonce: r`Où lit-on la taille de l'échantillon dans une base de données ?`, choix: [r`Dans le nombre de lignes (j)`, r`Dans le nombre de colonnes (k)`, r`Dans le nombre de cellules (k * j)`], bonne: 0,
      pourquoi: [r`j = nombre de lignes, c'est-à-dire la taille de l'échantillon.`, r`Le nombre de colonnes donne le nombre de variables.`, r`Le nombre de cellules est le produit des deux : il mélange variables et répondants.`] },
    { id: 't-bd1', notion: 'base', trou: true, enonce: r`La base de données est une ___ où les lignes représentent les observations et les colonnes les variables.`, reponses: [['matrice']], pourquoi: r`La base de données est une matrice : une ligne par personne, une colonne par question.` },
    { id: 't-bd2', notion: 'base', trou: true, enonce: r`Dans la base de données, les lignes représentent les ___ et les colonnes les ___.`, reponses: [['observations', 'observation'], ['variables', 'variable']], pourquoi: r`Une ligne = une observation (les réponses d'une personne). Une colonne = une variable (une question).` },
    { id: 't-bd3', notion: 'base', trou: true, enonce: r`Une base de 10 variables et 50 répondants comporte ___ cellules.`, reponses: [['500']], pourquoi: r`k * j = 10 colonnes multipliées par 50 lignes = 500 cellules.` },
    { id: 't-bd4', notion: 'base', trou: true, enonce: r`Préparation de la base, dans l'ordre : vérification du questionnaire, ___ des données, codage, reformulation des variables et recodage, sélection de la stratégie d'analyse.`, reponses: [['nettoyage']], pourquoi: r`Le nettoyage des données (suppression des données non satisfaisantes) est la deuxième étape.` },
    { id: 'o-bd1', notion: 'base', ouverte: true, enonce: r`Décrivez la structure d'une base de données issue d'un questionnaire. Illustrez avec la base utilisée en cours.`,
      modele: r`La base de données est l'ensemble des réponses recueillies auprès de toutes les personnes interrogées. C'est une matrice où les lignes représentent les observations (les réponses d'une personne) et les colonnes les variables (les réponses de tout l'échantillon à une question). Elle comporte k * j cellules, k étant le nombre de variables et j la taille de l'échantillon. La base du cours compte 14 variables et 226 clients, soit 3 164 cellules.`,
      attendu: [r`Une <b>matrice</b>.`, r`Lignes = <b>observations</b> ; colonnes = <b>variables</b>.`, r`<b>k * j</b> cellules : k variables, j taille de l'échantillon.`, r`Exemple : 14 variables, 226 clients, 3 164 cellules.`] },
    { id: 'o-bd2', notion: 'base', ouverte: true, enonce: r`Citez dans l'ordre les cinq étapes de préparation de la base de données et dites en quelques mots ce que recouvre chacune.`,
      modele: r`La vérification du questionnaire consiste à vérifier l'exhaustivité de la base, c'est-à-dire les données manquantes. Le nettoyage des données supprime les données non satisfaisantes. Le codage transforme les questions ouvertes en variables catégorielles. La reformulation des variables et le recodage redéfinissent les catégories de certaines variables ou en créent de nouvelles. Enfin, la sélection de la stratégie d'analyse demande de se familiariser avec le questionnaire pour définir les analyses appropriées.`,
      attendu: [r`Les cinq étapes <b>dans l'ordre</b>.`, r`Vérification : <b>exhaustivité</b> de la base (données manquantes).`, r`Nettoyage : <b>suppression</b> des données non satisfaisantes.`, r`Codage : questions ouvertes en <b>variables catégorielles</b> ; recodage : redéfinir des catégories ou <b>créer de nouvelles variables</b>.`, r`Stratégie d'analyse : définir les analyses appropriées.`] },

    /* ---------------- Les données manquantes ---------------- */
    { id: 'mq1', notion: 'manquantes', enonce: r`Dans une base de données, une cellule vide représente :`, choix: ['une donnée manquante', 'une réponse « 0 »', r`un échec au contrôle d'attention`], bonne: 0,
      pourquoi: [r`Les cellules vides représentent des données manquantes : le participant n'a pas répondu.`, r`Un zéro est une valeur saisie. Une cellule vide ne contient rien.`, r`Un échec au contrôle d'attention est une mauvaise réponse à l'item de contrôle, pas une cellule vide.`] },
    { id: 'mq2', notion: 'manquantes', enonce: r`À partir de quel seuil les données manquantes deviennent-elles particulièrement problématiques ?`, choix: [r`3 % du jeu de données`, r`10 % du jeu de données`, r`50 % du jeu de données`], bonne: 1,
      pourquoi: [r`3 % est à peu près le résultat obtenu sur la base du cours, et il est jugé non problématique.`, r`Au-delà de 10 %, elles peuvent compromettre la validité et la fiabilité des résultats.`, r`Le seuil couramment utilisé est bien plus bas : 10 %.`] },
    { id: 'mq3', notion: 'manquantes', enonce: r`Quelle fonction Excel compte le nombre de cellules vides dans une plage ?`, choix: ['COUNTBLANK (NB.VIDE)', 'ROWS (LIGNES)', 'AVERAGE (MOYENNE)'], bonne: 0,
      pourquoi: [r`COUNTBLANK renvoie le nombre de valeurs manquantes dans la plage sélectionnée.`, r`ROWS compte les lignes d'une plage : elle sert à calculer le nombre total de cellules.`, r`AVERAGE calcule une moyenne : elle sert pour l'indice composite.`] },
    { id: 'mq4', notion: 'manquantes', enonce: r`Dans la formule du cours, que renvoie ROWS(A2:A227) ?`, choix: [r`Le nombre de cellules vides`, r`Le nombre de colonnes, soit 14`, r`Le nombre de lignes, soit 226`], bonne: 2,
      pourquoi: [r`Le nombre de cellules vides est donné par COUNTBLANK.`, r`Le nombre de colonnes est donné par COLUMNS(A2:N2).`, r`De la ligne 2 à la ligne 227, il y a 226 lignes : une par client.`] },
    { id: 'mq5', notion: 'manquantes', enonce: r`Quelle formule donne la proportion de données manquantes de la base du cours ?`, choix: [r`=COUNTBLANK(A2:N227)/(ROWS(A2:A227)*COLUMNS(A2:N2))`, r`=COUNTBLANK(A2:N227)/ROWS(A2:A227)`, r`=COUNTBLANK(A2:N227)*ROWS(A2:A227)/COLUMNS(A2:N2)`], bonne: 0,
      pourquoi: [r`Nombre de cellules vides divisé par le nombre total de cellules (lignes multipliées par colonnes).`, r`Cette formule divise par le nombre de répondants, pas par le nombre total de cellules.`, r`Il faut diviser par le produit des lignes et des colonnes, pas multiplier par les lignes.`] },
    { id: 'mq6', notion: 'manquantes', enonce: r`Sur la base du cours, Excel affiche 3,07 % de données manquantes. Comment interpréter ce résultat ?`, choix: [r`C'est problématique : toute donnée manquante invalide l'étude`, r`Ce n'est pas considéré comme problématique : c'est bien inférieur au seuil de 10 %`, r`Il faut supprimer toutes les observations incomplètes avant toute analyse`], bonne: 1,
      pourquoi: [r`Le cours fixe un seuil : c'est au-delà de 10 % que les données manquantes deviennent particulièrement problématiques.`, r`La présence de ces valeurs manquantes ne devrait pas affecter substantiellement les résultats des analyses statistiques.`, r`Dans la phrase modèle du cours, ces observations sont au contraire conservées dans le jeu de données.`] },
    { id: 'mq7', notion: 'manquantes', enonce: r`Quelle méthode de traitement des données manquantes Excel utilise-t-il ?`, choix: ['La suppression par paire (pairwise)', 'La suppression par liste (casewise)', 'La substitution par une valeur neutre'], bonne: 0,
      pourquoi: [r`Le cours le précise : « Excel utilise cette méthode ».`, r`La suppression par liste exclut entièrement l'observation. Ce n'est pas ce que fait Excel.`, r`Excel ne remplace pas les cellules vides par une valeur neutre.`] },
    { id: 'mq8', notion: 'manquantes', enonce: r`Quelle méthode exclut de l'analyse toute observation contenant une ou plusieurs valeurs manquantes ?`, choix: ['La suppression par paire (pairwise)', 'La substitution par une valeur neutre', 'La suppression par liste (casewise)'], bonne: 2,
      pourquoi: [r`La suppression par paire n'exclut l'observation que des analyses impliquant la variable manquante.`, r`La substitution conserve toutes les observations.`, r`Par liste (casewise) : l'observation entière est exclue ou supprimée du jeu de données.`] },
    { id: 'mq9', notion: 'manquantes', enonce: r`Remplacer une réponse manquante par le point médian d'une échelle de Likert, c'est :`, choix: ['une suppression par paire', 'une substitution par une valeur neutre', 'une suppression par liste'], bonne: 1,
      pourquoi: [r`Une suppression ne remplace rien : elle écarte l'observation de certaines analyses.`, r`On remplace la valeur manquante par une réponse neutre, ce qui conserve toutes les observations.`, r`La suppression par liste exclut l'observation entière.`] },
    { id: 'mq10', notion: 'manquantes', enonce: r`Quel est l'inconvénient de la suppression par paire (pairwise) ?`, choix: [r`Elle fait varier la taille de l'échantillon d'une analyse à l'autre`, r`Elle peut affecter la variabilité des données`, r`Elle supprime entièrement les répondants concernés`], bonne: 0,
      pourquoi: [r`Un répondant peut être inclus dans certaines analyses et exclu d'autres.`, r`C'est la limite de la substitution par une valeur neutre, si elle est utilisée de manière extensive.`, r`C'est la suppression par liste qui supprime entièrement l'observation.`] },
    { id: 'mq11', notion: 'manquantes', enonce: r`Ton échantillon est petit et beaucoup de répondants ont sauté au moins une question. Quelle méthode risque le plus de poser problème ?`, choix: ['La suppression par liste (casewise)', 'La suppression par paire (pairwise)', 'La substitution par une valeur neutre'], bonne: 0,
      pourquoi: [r`Elle réduit la taille de l'échantillon, ce qui peut poser problème si celui-ci est petit.`, r`La suppression par paire conserve davantage de données que la suppression par liste.`, r`La substitution conserve toutes les observations du jeu de données.`] },
    { id: 'mq12', notion: 'manquantes', gen: () => {
        const j = tirer([20, 25, 40, 50]), k = tirer([10, 20]), p = tirer([2, 4, 6, 8, 12, 14, 20]), total = j * k, m = total * p / 100;
        const verdict = p < 10 ? r`C'est inférieur au seuil de 10 % : la quantité de données manquantes n'est pas considérée comme problématique.` : r`C'est supérieur au seuil de 10 % : la validité et la fiabilité des résultats peuvent être compromises.`;
        return { enonce: r`Une base compte ${j} répondants et ${k} variables. COUNTBLANK renvoie ${m} cellules vides. Quel est le pourcentage de données manquantes ?`,
          choix: [r`${p} %`, r`${p * k} %`, r`${m} %`], bonne: 0,
          pourquoi: [r`${m} cellules vides sur $${fr(total)}$ cellules au total. ${verdict}`, r`Tu as divisé par le nombre de répondants seulement. Il faut diviser par le nombre total de cellules (lignes multipliées par colonnes).`, r`${m} est le nombre brut de cellules vides, pas un pourcentage. Il faut le rapporter au nombre total de cellules.`],
          correction: [[r`Nombre total de cellules : lignes multipliées par colonnes.`, r`${j} \times ${k} = ${fr(total)}`], [r`Nombre de cellules vides divisé par le nombre total de cellules.`, r`\dfrac{${m}}{${fr(total)}} = ${fr(p / 100, 2)} = ${p}\ \%`], [verdict, '']] };
      } },
    { id: 'mq13', notion: 'manquantes', enonce: r`Où faut-il saisir la fonction COUNTBLANK ?`, choix: [r`Dans la ligne 1, à la place d'un nom de variable`, r`Dans une cellule vide en dehors du jeu de données, par exemple Q2`, r`Dans la première cellule vide rencontrée à l'intérieur du jeu de données`], bonne: 1,
      pourquoi: [r`La ligne 1 contient les noms des variables : il ne faut pas l'écraser.`, r`Le cours demande de sélectionner une cellule vide en dehors du jeu de données.`, r`Une cellule vide du jeu de données est une donnée manquante : y écrire une formule fausserait la base.`] },
    { id: 'mq14', notion: 'manquantes', enonce: r`Laquelle de ces situations crée des données manquantes, d'après le cours ?`, choix: [r`Le participant abandonne le questionnaire avant la fin`, r`Le participant répond « Non » à une question dichotomique`, r`Le participant choisit le point médian d'une échelle de Likert`], bonne: 0,
      pourquoi: [r`C'est une des trois causes citées, avec les questions sautées et l'incapacité à fournir une réponse.`, r`« Non » est une réponse : la cellule n'est pas vide.`, r`Le point médian est une réponse valide : la cellule n'est pas vide.`] },
    { id: 't-mq1', notion: 'manquantes', trou: true, enonce: r`La fonction Excel qui compte les cellules vides d'une plage s'appelle ___.`, reponses: [['COUNTBLANK', 'NB.VIDE', 'NB VIDE', 'NBVIDE']], pourquoi: r`COUNTBLANK (NB.VIDE en français) renvoie le nombre de valeurs manquantes dans la plage sélectionnée.` },
    { id: 't-mq2', notion: 'manquantes', trou: true, enonce: r`Les données manquantes deviennent particulièrement problématiques lorsqu'elles dépassent ___ % du jeu de données.`, reponses: [['10', 'dix']], pourquoi: r`Au-delà de 10 %, elles peuvent compromettre la validité et la fiabilité des résultats.` },
    { id: 't-mq3', notion: 'manquantes', trou: true, enonce: r`Pourcentage de données manquantes = nombre de cellules ___ / nombre ___ de cellules.`, reponses: [['vides', 'vide', 'manquantes'], ['total']], pourquoi: r`On rapporte les cellules vides au nombre total de cellules de la matrice (lignes multipliées par colonnes).` },
    { id: 't-mq4', notion: 'manquantes', trou: true, enonce: r`La suppression par ___ exclut toute observation contenant une valeur manquante ; la suppression par ___ ne l'exclut que des analyses concernées.`, reponses: [['liste', 'casewise'], ['paire', 'paires', 'pairwise']], pourquoi: r`Par liste (casewise) : l'observation entière sort. Par paire (pairwise) : elle sort seulement des analyses impliquant la variable manquante.` },
    { id: 'o-mq1', notion: 'manquantes', ouverte: true, enonce: r`Une base de 226 répondants et 14 variables contient 97 cellules vides, soit environ 3,07 % des cellules. Expliquez comment ce pourcentage est obtenu dans Excel et interprétez-le.`,
      modele: r`On compte les cellules vides avec COUNTBLANK (NB.VIDE), puis on divise par le nombre total de cellules, obtenu en multipliant ROWS (les lignes) par COLUMNS (les colonnes) : 97 / (226 fois 14) = 97 / 3 164, soit environ 3,07 %. Ce pourcentage est bien inférieur au seuil couramment utilisé de 10 %. La quantité de données manquantes n'est donc pas considérée comme problématique et ne devrait pas affecter substantiellement les résultats des analyses statistiques.`,
      attendu: [r`<b>COUNTBLANK</b> pour compter les cellules vides.`, r`Division par le <b>nombre total de cellules</b> : ROWS multiplié par COLUMNS.`, r`Comparaison au <b>seuil de 10 %</b>.`, r`Conclusion : <b>pas problématique</b>, les résultats ne devraient pas être substantiellement affectés.`] },
    { id: 'o-mq2', notion: 'manquantes', ouverte: true, enonce: r`Présentez les trois méthodes de traitement des données manquantes, avec la limite de chacune.`,
      modele: r`La substitution par une valeur neutre remplace les valeurs manquantes par une réponse neutre, par exemple le point médian d'une échelle de Likert : elle conserve toutes les observations mais peut affecter la variabilité des données. La suppression par paire (pairwise) n'exclut l'observation que des analyses impliquant la variable manquante : elle conserve davantage de données, mais la taille de l'échantillon varie d'une analyse à l'autre ; c'est la méthode d'Excel. La suppression par liste (casewise) exclut toute observation contenant une valeur manquante : elle réduit la taille de l'échantillon, ce qui pose problème s'il est petit.`,
      attendu: [r`<b>Substitution par une valeur neutre</b> : conserve tout, mais peut affecter la variabilité.`, r`<b>Suppression par paire (pairwise)</b> : exclusion des seules analyses concernées ; taille d'échantillon variable ; méthode d'Excel.`, r`<b>Suppression par liste (casewise)</b> : observation entière exclue ; réduit l'échantillon.`] },
    { id: 'o-mq3', notion: 'manquantes', ouverte: true, enonce: r`Pourquoi faut-il vérifier l'exhaustivité de la base de données avant toute analyse ?`,
      modele: r`Les observations peuvent être incomplètes parce que les participants sautent des questions, ne sont pas en mesure de fournir une réponse ou abandonnent le questionnaire avant la fin. Ces cellules vides sont des données manquantes, qui peuvent biaiser les analyses statistiques. Elles deviennent particulièrement problématiques lorsqu'elles dépassent 10 % du jeu de données, car elles peuvent compromettre la validité et la fiabilité des résultats. Il faut donc calculer leur pourcentage et décider comment les traiter.`,
      attendu: [r`Les causes : questions sautées, incapacité à répondre, abandon.`, r`Les données manquantes peuvent <b>biaiser</b> les analyses.`, r`Seuil de <b>10 %</b> : validité et fiabilité compromises au-delà.`, r`Il faut <b>calculer le pourcentage</b> et choisir un traitement.`] },

    /* ---------------- Nettoyage et contrôle d'attention ---------------- */
    { id: 'nt1', notion: 'nettoyage', enonce: r`L'étape « nettoyage des données » consiste à :`, choix: [r`supprimer les données non satisfaisantes`, r`transformer les questions ouvertes en variables catégorielles`, r`redéfinir les catégories de certaines variables`], bonne: 0,
      pourquoi: [r`C'est la description du cours pour le nettoyage des données.`, r`C'est l'étape de codage.`, r`C'est l'étape de reformulation des variables et recodage.`] },
    { id: 'nt2', notion: 'nettoyage', enonce: r`Lequel de ces cas justifie, selon le cours, de supprimer une observation ?`, choix: [r`Le répondant a donné la note maximale à toutes les questions de Likert`, r`Le répondant a échoué au contrôle d'attention`, r`Le répondant a répondu « Non » à une question dichotomique`], bonne: 1,
      pourquoi: [r`Le cours ne cite pas ce cas. Il cite la suppression par liste et l'échec au contrôle d'attention.`, r`Les réponses des participants qui ne font pas preuve d'une attention suffisante peuvent compromettre la qualité des données.`, r`« Non » est une réponse valide.`] },
    { id: 'nt3', notion: 'nettoyage', enonce: r`L'item de contrôle est : « Si vous lisez attentivement cette question, veuillez sélectionner 1. » Un participant a sélectionné 4. Il est considéré comme :`, choix: [r`ayant échoué au contrôle d'attention`, r`ayant une opinion neutre`, r`ayant une donnée manquante`], bonne: 0,
      pourquoi: [r`Toute réponse autre que 1 est un échec : le répondant n'a peut-être pas répondu avec attention.`, r`Cet item ne mesure aucune opinion : il vérifie seulement que la consigne a été lue.`, r`La cellule n'est pas vide : il a répondu, mais mal.`] },
    { id: 'nt4', notion: 'nettoyage', enonce: r`Comment repérer dans Excel les répondants ayant échoué au contrôle d'attention ?`, choix: [r`Avec COUNTBLANK sur la colonne du contrôle`, r`Avec AVERAGE sur la colonne du contrôle`, r`Avec Find & Select puis Find all, pour chaque réponse incorrecte`], bonne: 2,
      pourquoi: [r`COUNTBLANK compte les cellules vides, pas les mauvaises réponses.`, r`Une moyenne ne dit pas quelles lignes contiennent une mauvaise réponse.`, r`On sélectionne la colonne, on cherche une réponse incorrecte avec Find all, et on répète pour les autres.`] },
    { id: 'nt5', notion: 'nettoyage', enonce: r`Quelle bonne pratique le cours impose-t-il avant de supprimer des observations ?`, choix: [r`Conserver une copie du jeu de données original (brut) et travailler sur une copie distincte`, r`Supprimer directement dans le fichier brut pour éviter les doublons`, r`Remplacer les mauvaises réponses par la bonne réponse`], bonne: 0,
      pourquoi: [r`Les données originales restent ainsi disponibles pour revenir sur les décisions de nettoyage ou les vérifier.`, r`C'est exactement ce qu'il ne faut jamais faire : on ne modifie ni ne supprime les données du jeu brut.`, r`On ne corrige pas les réponses des participants : on supprime l'observation.`] },
    { id: 'nt6', notion: 'nettoyage', enonce: r`La base du cours compte 226 répondants. Trois ont échoué au contrôle d'attention et sont supprimés. Quel est l'échantillon final ?`, choix: ['223 participants', '229 participants', '226 participants'], bonne: 0,
      pourquoi: [r`$226 - 3 = 223$ participants.`, r`On retire les trois répondants, on ne les ajoute pas.`, r`226 est la taille du jeu de données original, avant le nettoyage.`],
      correction: [[r`On retire les observations supprimées de l'échantillon de départ.`, r`226 - 3 = 223`]] },
    { id: 'nt7', notion: 'nettoyage', enonce: r`Que faut-il toujours indiquer dans le rapport de recherche à propos de la préparation des données ?`, choix: [r`Seulement la taille finale de l'échantillon`, r`Le pourcentage de données manquantes, le nombre d'observations supprimées et les raisons de leur suppression`, r`Le nom des fonctions Excel utilisées`], bonne: 1,
      pourquoi: [r`La taille finale ne suffit pas : il faut dire combien d'observations ont été supprimées et pourquoi.`, r`Ce sont les deux éléments exigés par le cours.`, r`Le rapport décrit les décisions prises sur les données, pas les fonctions du tableur.`] },
    { id: 'nt8', notion: 'nettoyage', enonce: r`Pourquoi supprime-t-on les répondants qui échouent au contrôle d'attention ?`, choix: [r`Parce que leurs réponses peuvent compromettre la qualité des données`, r`Parce qu'ils augmentent le pourcentage de données manquantes`, r`Parce qu'ils font varier la taille de l'échantillon d'une analyse à l'autre`], bonne: 0,
      pourquoi: [r`Un répondant inattentif a peut-être répondu au hasard : on le supprime pour garantir la qualité et la fiabilité des données.`, r`Ils ont répondu : leurs cellules ne sont pas vides.`, r`C'est l'inconvénient de la suppression par paire, sans rapport avec le contrôle d'attention.`] },
    { id: 'nt9', notion: 'nettoyage', enonce: r`Dans la phrase modèle du rapport, pourquoi les observations comportant des données manquantes sont-elles conservées ?`, choix: [r`Parce qu'Excel les supprime automatiquement`, r`Parce qu'elles avaient réussi le contrôle d'attention`, r`Parce que la proportion de valeurs manquantes (environ 3 %) était inférieure au seuil de 10 %`], bonne: 2,
      pourquoi: [r`Excel ne supprime rien de la base : il utilise la suppression par paire au moment des analyses.`, r`La raison donnée dans la phrase modèle est le seuil de 10 %, pas le contrôle d'attention.`, r`« Étant donné que la proportion de valeurs manquantes était inférieure au seuil communément admis de 10 %, ces observations ont été conservées ».`] },
    { id: 'nt10', notion: 'nettoyage', enonce: r`Q10 d'une enquête : « Pour confirmer que vous lisez attentivement les questions, veuillez sélectionner "D'accord" pour cette affirmation. » Un répondant coche « Neutre ». Que conclure ?`, choix: [r`Il a échoué au test d'attention`, r`Il a une opinion neutre, on garde sa réponse telle quelle`, r`C'est une donnée manquante`], bonne: 0,
      pourquoi: [r`Il n'a pas sélectionné la réponse demandée : son observation doit être envisagée pour suppression.`, r`Cet item ne mesure pas une opinion : il vérifie que la consigne a été lue.`, r`La cellule n'est pas vide, il a bien répondu.`] },
    { id: 'nt11', notion: 'nettoyage', enonce: r`La bonne réponse au contrôle d'attention est 1, sur une échelle de 1 à 7. Quelles valeurs cherches-tu dans la colonne avec Find all ?`, choix: [r`Uniquement la valeur 1`, r`Les valeurs 2, 3, 4, 5, 6 et 7, l'une après l'autre`, r`Uniquement les cellules vides`], bonne: 1,
      pourquoi: [r`Chercher 1 montrerait ceux qui ont réussi. On veut repérer ceux qui ont échoué.`, r`On saisit une réponse incorrecte (par exemple 7), puis on répète pour toutes les autres.`, r`Les cellules vides sont des données manquantes, pas des échecs au contrôle.`] },
    { id: 't-nt1', notion: 'nettoyage', trou: true, enonce: r`Un participant qui ne sélectionne pas la réponse demandée par l'item de contrôle échoue au contrôle d'___.`, reponses: [['attention']], pourquoi: r`Le contrôle d'attention repère les répondants qui n'ont peut-être pas répondu au questionnaire avec attention.` },
    { id: 't-nt2', notion: 'nettoyage', trou: true, enonce: r`Bonne pratique : ne jamais modifier directement le jeu de données ___ ; effectuer le nettoyage et l'analyse sur une ___ distincte.`, reponses: [['brut', 'original', 'brutes', 'd\'origine'], ['copie']], pourquoi: r`On conserve toujours une copie du jeu de données original (brut) et on travaille sur une copie distincte.` },
    { id: 't-nt3', notion: 'nettoyage', trou: true, enonce: r`Base du cours : 226 répondants, 3 échecs au contrôle d'attention. Échantillon final : ___ participants.`, reponses: [['223']], pourquoi: r`226 moins 3 = 223 participants.` },
    { id: 't-nt4', notion: 'nettoyage', trou: true, enonce: r`Le nettoyage des données consiste en la ___ des données non satisfaisantes.`, reponses: [['suppression']], pourquoi: r`Nettoyage des données : suppression des données non satisfaisantes (suppression par liste, échec au contrôle d'attention).` },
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
    { id: 'rc1', notion: 'recodage', enonce: r`L'étape de codage consiste à :`, choix: [r`transformer les réponses aux questions ouvertes en variables nominales pouvant être analysées quantitativement`, r`supprimer les données non satisfaisantes`, r`calculer le pourcentage de données manquantes`], bonne: 0,
      pourquoi: [r`Mots, phrases, symboles ou images deviennent des catégories auxquelles on attribue un code.`, r`C'est le nettoyage des données.`, r`C'est la vérification de l'exhaustivité, première étape de la préparation.`] },
    { id: 'rc2', notion: 'recodage', enonce: r`Classer systématiquement les réponses ouvertes en un nombre limité de catégories significatives s'appelle :`, choix: [r`la mise à l'échelle`, r`l'analyse de contenu`, r`la suppression par liste`], bonne: 1,
      pourquoi: [r`La mise à l'échelle crée un continuum pour positionner les objets mesurés.`, r`C'est le nom donné par le cours à ce processus. Il n'est pas abordé plus en détail.`, r`La suppression par liste est une méthode de traitement des données manquantes.`] },
    { id: 'rc3', notion: 'recodage', enonce: r`Une variable muette (dummy) issue d'une question Oui/Non est codée :`, choix: ['Oui = 1, Non = 2', 'Oui = 2, Non = 1', 'Oui = 1, Non = 0'], bonne: 2,
      pourquoi: [r`C'est le codage automatique de départ, pas la variable muette.`, r`Ce schéma n'apparaît pas dans le cours.`, r`Le codage muet est (1, 0) : Oui = 1, Non = 0.`] },
    { id: 'rc4', notion: 'recodage', enonce: r`Comment passer du codage (1, 2) au codage muet (1, 0) dans Excel ?`, choix: [r`Find & Replace : Find = 2, Replace with = 0`, r`Find & Replace : Find = 1, Replace with = 0`, r`AVERAGE sur la colonne`], bonne: 0,
      pourquoi: [r`Seul le code du « Non » change : le 2 devient 0.`, r`Cela transformerait les « Oui » en 0. C'est le 2 (Non) qu'il faut remplacer.`, r`AVERAGE calcule une moyenne : elle ne recode rien.`] },
    { id: 'rc5', notion: 'recodage', enonce: r`Un indice composite :`, choix: [r`remplace les données manquantes par une valeur neutre`, r`résume en une seule variable tous les items mesurant le même construit`, r`transforme une variable quantitative en catégories`], bonne: 1,
      pourquoi: [r`C'est la substitution par une valeur neutre.`, r`C'est la définition du cours.`, r`C'est la transformation d'une variable quantitative en variable qualitative, par sous-groupes de valeurs.`] },
    { id: 'rc6', notion: 'recodage', enonce: r`Comment calcule-t-on l'indice composite de chaque participant ?`, choix: [r`On fait la moyenne de ses scores aux items`, r`On garde son score le plus élevé parmi les items`, r`On fait la moyenne d'un item sur tous les participants`], bonne: 0,
      pourquoi: [r`Moyenne des scores des items, pour chaque participant : une valeur par ligne.`, r`Garder le maximum ignore les autres items.`, r`Cela donnerait une moyenne par colonne. L'indice se calcule par ligne, pour chaque participant.`] },
    { id: 'rc7', notion: 'recodage', enonce: r`Quelle fonction Excel sert à créer l'indice composite ?`, choix: ['COUNTBLANK (NB.VIDE)', 'COLUMNS (COLONNES)', 'AVERAGE (MOYENNE)'], bonne: 2,
      pourquoi: [r`COUNTBLANK compte les cellules vides.`, r`COLUMNS compte les colonnes d'une plage.`, r`AVERAGE calcule la moyenne des items, par exemple =AVERAGE(A2:C2).`] },
    { id: 'rc8', notion: 'recodage', enonce: r`Un participant a répondu 6, 5 et 4 aux trois items de réputation. Quelle est la valeur de son indice composite REP_TOT ?`, choix: ['$5$', '$15$', '$6$'], bonne: 0,
      pourquoi: [r`Moyenne des trois items : $(6 + 5 + 4) / 3 = 5$.`, r`15 est la somme. L'indice composite est la moyenne.`, r`6 est sa réponse la plus élevée, pas la moyenne.`],
      correction: [[r`On additionne les trois scores.`, r`6 + 5 + 4 = 15`], [r`On divise par le nombre d'items.`, r`\dfrac{15}{3} = 5`]] },
    { id: 'rc9', notion: 'recodage', gen: () => {
        const m = entier(2, 6), d = entier(1, Math.min(m - 1, 7 - m)), items = tirer([[m - d, m, m + d], [m + d, m - d, m], [m, m + d, m - d]]);
        return { enonce: r`Un participant a répondu ${items[0]}, ${items[1]} et ${items[2]} aux trois items d'une échelle de Likert (de 1 à 7). Quel est son indice composite ?`,
          choix: ['$' + m + '$', '$' + 3 * m + '$', '$' + (m + d) + '$'], bonne: 0,
          pourquoi: [r`La moyenne des trois items : $(${items[0]} + ${items[1]} + ${items[2]}) / 3 = ${m}$.`, r`C'est la somme des trois items. L'indice composite est leur moyenne.`, r`C'est sa réponse la plus élevée. L'indice composite résume les trois items par leur moyenne.`],
          correction: [[r`On additionne les trois scores.`, r`${items[0]} + ${items[1]} + ${items[2]} = ${3 * m}`], [r`On divise par le nombre d'items.`, r`\dfrac{${3 * m}}{3} = ${m}`]] };
      } },
    { id: 'rc10', notion: 'recodage', enonce: r`Pourquoi créer un indice composite plutôt que d'analyser un seul item ?`, choix: [r`Il offre une mesure plus fiable et plus complète du construit que n'importe quel item pris isolément`, r`Il réduit le nombre de répondants à analyser`, r`Il supprime les données manquantes`], bonne: 0,
      pourquoi: [r`C'est l'argument du cours : plusieurs items résumés valent mieux qu'un seul.`, r`Le nombre de répondants ne change pas : on ajoute une colonne, on ne retire aucune ligne.`, r`L'indice composite ne traite pas les données manquantes.`] },
    { id: 'rc11', notion: 'recodage', enonce: r`Dans ce cours, pour quelles questions te demande-t-on toujours de créer un indice composite ?`, choix: [r`Les questions dichotomiques`, r`Les échelles de Likert ou les différentiels sémantiques comportant plusieurs items`, r`Les questions ouvertes`], bonne: 1,
      pourquoi: [r`Une question dichotomique se recode en variable muette, elle ne donne pas d'indice composite.`, r`C'est la remarque du cours, à appliquer systématiquement.`, r`Les questions ouvertes relèvent du codage (analyse de contenu).`] },
    { id: 'rc12', notion: 'recodage', enonce: r`Tu as saisi =AVERAGE(A2:C2) pour le premier participant. Comment appliquer le calcul à toutes les observations ?`, choix: [r`En double-cliquant sur la poignée de recopie ou en faisant glisser la formule vers le bas`, r`Avec Find & Replace`, r`Avec COUNTBLANK`], bonne: 0,
      pourquoi: [r`Excel applique alors automatiquement le même calcul à chaque observation du jeu de données.`, r`Find & Replace sert à recoder des valeurs, pas à recopier une formule.`, r`COUNTBLANK compte les cellules vides.`] },
    { id: 'rc13', notion: 'recodage', enonce: r`La dernière étape de la préparation, « sélection de la stratégie d'analyse des données », demande de :`, choix: [r`télécharger à nouveau la base depuis Qualtrics`, r`supprimer les répondants inattentifs`, r`se familiariser avec le questionnaire afin de définir les analyses appropriées à réaliser`], bonne: 2,
      pourquoi: [r`Le téléchargement se fait une seule fois, avant la préparation.`, r`C'est le nettoyage des données, deuxième étape.`, r`C'est la consigne du cours pour cette étape.`] },
    { id: 'rc14', notion: 'recodage', enonce: r`Dans une enquête, Q11, Q12 et Q13 sont trois échelles de Likert de trois items chacune (équilibre de vie, relation avec le supérieur, autres facteurs). Q8 est une question Oui/Non. Que demande la préparation de la base ?`, choix: [r`Un indice composite pour chacune des trois échelles, et Q8 recodée en variable binaire (1 = Oui, 0 = Non)`, r`Un seul indice composite regroupant Q8, Q11, Q12 et Q13`, r`Une analyse de contenu des questions Q11 à Q13`], bonne: 0,
      pourquoi: [r`Un indice par construit (trois indices), et la question dichotomique recodée en variable muette : c'est la Remise 4.`, r`Un indice composite ne regroupe que les items mesurant le même construit. Q8 n'est pas un item de Likert.`, r`L'analyse de contenu concerne les questions ouvertes, pas les échelles de Likert.`] },
    { id: 't-rc1', notion: 'recodage', trou: true, enonce: r`Une variable Oui/Non codée Oui = 1 et Non = 0 est une variable ___.`, reponses: [['muette', 'dummy', 'binaire', 'muette (dummy)']], pourquoi: r`Variable muette (dummy) : codage (1, 0) au lieu de (1, 2).` },
    { id: 't-rc2', notion: 'recodage', trou: true, enonce: r`Pour résumer en une seule variable plusieurs items qui mesurent le même construit, on crée un ___ composite.`, reponses: [['indice', 'index']], pourquoi: r`L'indice composite est la moyenne des scores des items pour chaque participant.` },
    { id: 't-rc3', notion: 'recodage', trou: true, enonce: r`L'indice composite se calcule avec la fonction Excel ___ (MOYENNE en français).`, reponses: [['AVERAGE']], pourquoi: r`AVERAGE (MOYENNE) : par exemple =AVERAGE(A2:C2), puis poignée de recopie.` },
    { id: 't-rc4', notion: 'recodage', trou: true, enonce: r`Classer systématiquement les réponses ouvertes en un nombre limité de catégories significatives s'appelle l'analyse de ___.`, reponses: [['contenu']], pourquoi: r`L'analyse de contenu est le processus utilisé à l'étape de codage. Elle n'est pas abordée dans ce cours.` },
    { id: 't-rc5', notion: 'recodage', trou: true, enonce: r`Un participant répond 4, 5 et 6 aux trois items d'une échelle de Likert. Son indice composite vaut ___.`, reponses: [['5', 'cinq', '5,0']], pourquoi: r`Moyenne des trois items : (4 + 5 + 6) / 3 = 15 / 3 = 5.` },
    { id: 'o-rc1', notion: 'recodage', ouverte: true, enonce: r`Qu'est-ce qu'un indice composite ? Dans quel cas et comment le crée-t-on ?`,
      modele: r`Un indice composite est une nouvelle variable qui résume en une seule variable tous les items mesurant le même construit, par exemple les trois items de réputation de l'entreprise. On le crée pour les échelles de Likert ou les différentiels sémantiques comportant plusieurs items. On calcule, pour chaque participant, la moyenne des scores des items, dans Excel avec la fonction AVERAGE (MOYENNE). Il offre une mesure plus fiable et plus complète du construit que n'importe quel item pris isolément.`,
      attendu: [r`Une variable qui <b>résume tous les items</b> mesurant le <b>même construit</b>.`, r`Pour les <b>échelles de Likert / différentiels sémantiques à plusieurs items</b>.`, r`Calcul : <b>moyenne des items pour chaque participant</b> (AVERAGE).`, r`Intérêt : mesure <b>plus fiable et plus complète</b>.`] },
    { id: 'o-rc2', notion: 'recodage', ouverte: true, enonce: r`Qu'est-ce qu'une variable muette (dummy) ? Expliquez comment l'obtenir dans Excel à partir d'une question Oui/Non codée 1 et 2.`,
      modele: r`Une variable muette (dummy) est une variable dichotomique recodée Oui = 1 et Non = 0, au lieu du codage automatique Oui = 1 et Non = 2. Recoder la variable de cette manière peut faciliter l'analyse et l'interprétation des données. Dans Excel, on utilise la fonction Find & Replace (Rechercher & Remplacer) sur la colonne : Find = 2 et Replace with = 0.`,
      attendu: [r`Codage muet : <b>Oui = 1, Non = 0</b>.`, r`Intérêt : <b>faciliter l'analyse et l'interprétation</b>.`, r`Excel : <b>Find & Replace</b>, Find = 2, Replace with = 0.`] },
    { id: 'o-rc3', notion: 'recodage', ouverte: true, enonce: r`Quelle différence y a-t-il entre l'étape de codage et l'étape de reformulation des variables et recodage ?`,
      modele: r`Le codage transforme les réponses aux questions ouvertes (mots, phrases, symboles ou images) en variables nominales pouvant être analysées quantitativement : c'est l'analyse de contenu, qui classe les réponses en catégories et attribue un code à chacune. La reformulation des variables et le recodage portent sur des variables déjà chiffrées : on redéfinit les catégories de certaines variables, par exemple une variable muette (1, 0), ou on crée de nouvelles variables, par exemple un indice composite.`,
      attendu: [r`Codage : <b>questions ouvertes</b> transformées en <b>variables nominales</b> (analyse de contenu).`, r`Recodage : <b>nouvelles valeurs numériques</b> pour les catégories d'une variable (variable muette).`, r`Reformulation : <b>création de nouvelles variables</b> (indice composite).`] },
  ],
};
