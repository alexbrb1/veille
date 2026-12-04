// Séance 7 : l'analyse bivariée (test d'hypothèse, Khi-deux, corrélation, ANOVA).
// Sources : L7_FR_Bivariate_Analysis (61 diapositives), L7_FR-Travail individuel,
// questionnaires L7_Bivariate_Analysis_Survey_FR (hôtel) et L7_FR_AdoptionExperience_Survey (refuge).
import { fr, tirer } from '../../outils.js';
const r = String.raw;

// Petit tableau HTML : première colonne à gauche, les autres à droite (ou tout à gauche si texte = true).
const CEL = 'padding:.45em .7em;border-top:1px solid rgba(255,255,255,.14)';
const tableau = (tete, lignes, texte = false) => `<table style="border-collapse:collapse;width:100%;margin:.7em 0;font-size:.94em">${[tete, ...lignes].map((l, k) => `<tr>${l.map((c, i) => `<t${k ? 'd' : 'h'} style="${CEL};text-align:${i && !texte ? 'right' : 'left'}">${c}</t${k ? 'd' : 'h'}>`).join('')}</tr>`).join('')}</table>`;

// Nuage de points d'illustration (points fictifs) : leur corrélation vaut exactement le r choisi au curseur.
const reduire = t => { const m = t.reduce((s, v) => s + v, 0) / t.length, c = t.map(v => v - m), e = Math.sqrt(c.reduce((s, v) => s + v * v, 0) / t.length); return c.map(v => v / e); };
const ZX = reduire([-1.6, -1.3, -1, -0.8, -0.5, -0.3, 0, 0.2, 0.5, 0.7, 1, 1.2, 1.5, 1.6]);
const ZB = reduire([0.9, -1.1, 0.3, 1.4, -0.7, -1.5, 1.1, 0.2, -1.2, 1.3, -0.4, 0.8, -0.9, 0.6]);
const PENTE = ZB.reduce((s, v, i) => s + v * ZX[i], 0) / ZX.length;
const ZE = reduire(ZB.map((v, i) => v - PENTE * ZX[i])); // partie de ZB sans aucun lien avec ZX
const force = v => (Math.abs(v) > 0.8 ? 'forte' : Math.abs(v) > 0.6 ? 'modérée' : 'faible');
const nuage = (depart, plus = {}) => ({
  type: 'courbe', x: [0, 6], y: [0, 6], axes: ['variable X', 'variable Y'], titre: 'Nuage de points',
  courbes: [{ f: (x, p) => 3 + p.r * (x - 3), nom: 'tendance' }],
  params: [{ id: 'r', nom: 'coefficient $r$', min: -0.95, max: 0.95, pas: 0.1, val: depart }],
  reperes: p => ZX.map((z, i) => ({ x: 3 + 0.9 * z, y: 3 + 0.9 * (p.r * z + Math.sqrt(1 - p.r * p.r) * ZE[i]) })),
  lecture: ({ p }) => r`$r = ${fr(p.r, 2)}$ : corrélation ${Math.abs(p.r) < 0.1 ? 'presque nulle' : (p.r > 0 ? 'positive' : 'négative') + ' ' + force(p.r)}<small>${Math.abs(p.r) < 0.1 ? `Les points ne dessinent aucune pente : les deux variables sont indépendantes.` : p.r > 0 ? `Quand X augmente, Y augmente aussi.` : `Quand X augmente, Y diminue.`} Points fictifs, pour l'illustration.</small>`,
  ...plus,
});

export default {
  id: 'bivariee',
  nom: 'Analyses bivariées',
  quoi: 'Relier deux variables : tableaux croisés, comparaisons de moyennes, corrélation.',
  figure: 'balance',
  notions: [
    /* ------------------------------------------------------------------ */
    {
      id: 'bivariee', nom: "L'analyse bivariée",
      etapes: [
        { titre: "Où on en est dans l'étude de marché",
          texte: r`<p class="idee">Les données sont collectées. Il reste à les faire parler : c'est l'étape 4, puis l'étape 5.</p>
            <p>Sur la diapositive, le prof encadre en rouge les deux dernières étapes du processus d'étude de marché. Clique sur chaque étape pour revoir ce qu'elle contient.</p>`,
          visuel: { type: 'schema', forme: 'etapes', titre: "Le processus d'étude de marché", choisi: 3, items: [
            { nom: 'Étape 1 : Définir le problème', detail: 'Le point de départ du processus.' },
            { nom: 'Étape 2 : Formuler un plan de recherche', detail: "Analyse de données secondaires, processus d'échantillonnage et taille de l'échantillon, recherche qualitative, enquête et recherche par observation, recherche expérimentale, plan préliminaire d'analyse des données." },
            { nom: 'Étape 3 : Réaliser le travail de terrain / Collecter les données', detail: 'On administre le questionnaire et on récupère les réponses.' },
            { nom: 'Étape 4 : Préparer et analyser les données', detail: "C'est ici que se place l'analyse bivariée (encadrée en rouge sur la diapositive)." },
            { nom: 'Étape 5 : Préparer et présenter le rapport', detail: 'Les résultats sont interprétés et présentés (encadrée en rouge aussi).' },
          ] } },
        { titre: "Les quatre étapes de l'analyse des données",
          texte: r`<p>À l'intérieur de l'étape 4, l'analyse suit toujours le même ordre. La séance 7 porte sur la troisième étape (et prépare la quatrième).</p>
            <div class="piege"><b>Piège.</b> On ne saute pas à l'analyse bivariée. On vérifie d'abord la base, puis on décrit chaque variable seule (univarié), et seulement ensuite on croise les variables.</div>`,
          visuel: { type: 'schema', forme: 'etapes', titre: "Les étapes de l'analyse des données", choisi: 2, items: [
            { nom: 'Vérifier et préparer la base de données', detail: "Vérifier l'exhaustivité. Traitement des réponses manquantes." },
            { nom: 'Réaliser des analyses de données univariées', detail: 'Permet de décrire une base de données. Donne une première idée des résultats. Créer des tableaux et des graphiques.' },
            { nom: 'Réaliser des analyses bivariées (ou multivariées)', detail: 'Permet de comprendre les liens entre deux (bivariées) ou plusieurs (multivariées) variables.' },
            { nom: 'Rédiger le rapport', detail: 'On présente et on interprète les résultats obtenus.' },
          ] } },
        { titre: 'Relier deux variables',
          texte: r`<p class="idee">Décrire une variable, c'est dire « 32 % des clients ont utilisé un service ». Relier deux variables, c'est dire « les clients fidèles en utilisent plus que les nouveaux ».</p>
            <div class="regle"><b>Analyse bivariée :</b> lors de l'analyse des données, l'analyse bivariée consiste à rechercher des <b>relations entre deux variables</b>.</div>
            <p>Le mot se décode tout seul : <b>uni</b> = une, <b>bi</b> = deux, <b>multi</b> = plusieurs.</p>
            <p>À retenir aussi (points clés du cours) : l'analyse bivariée indique <b>si</b>, et <b>avec quelle intensité</b>, deux variables sont liées.</p>`,
          visuel: { type: 'schema', forme: 'colonnes', items: [
            { nom: 'Univariée', points: ['Une variable à la fois', 'Décrit la base de données', 'Première idée des résultats', 'Tableaux et graphiques'] },
            { nom: 'Bivariée', points: ['Deux variables', 'Cherche une relation entre elles', "S'appuie sur un test d'hypothèse"] },
            { nom: 'Multivariée', points: ['Plusieurs variables (plus de deux)', 'Liens entre plusieurs variables'] },
          ] } },
        { titre: 'Variable dépendante, variable indépendante',
          texte: r`<p>Dans une analyse bivariée, les deux variables n'ont pas le même rôle.</p>
            <div class="regle">On cherche à <b>expliquer</b> les résultats observés pour une variable (<b>variable dépendante</b>) à travers les valeurs d'une autre variable (<b>variable indépendante</b>).</div>
            <p>Le cours note la variable indépendante <b>X</b> et la variable dépendante <b>Y</b>.</p>
            <p><b>Exemple du cours (hôtel) :</b> la satisfaction globale diffère-t-elle entre les nouveaux clients et les clients fidèles ? On explique la satisfaction (Y, dépendante) par l'expérience précédente (X, indépendante).</p>
            <p class="note">Moyen de s'en souvenir : la variable <b>dépendante dépend</b> de l'autre. C'est celle qu'on veut comprendre.</p>`,
          visuel: { type: 'schema', forme: 'colonnes', items: [
            { nom: 'Variable indépendante (X)', points: ['Celle qui sert à expliquer', 'Ses valeurs définissent les groupes ou les niveaux', 'Hôtel : expérience précédente (nouveau client ou client fidèle)'] },
            { nom: 'Variable dépendante (Y)', points: ["Celle dont on cherche à expliquer les résultats", "Elle « dépend » de l'autre", 'Hôtel : satisfaction globale'] },
          ] } },
        { titre: "L'exemple du cours : Coca ou Pepsi ?",
          texte: r`<p><b>« Qui a choisi le Coca et qui a choisi le Pepsi ? »</b> Nous voulons savoir qui achète ou boit du Coca-Cola et qui achète ou boit du Pepsi-Cola, <b>afin de mieux cibler ces segments</b>.</p>
            <ul><li>Les buveurs de Coca sont-ils plus jeunes ou plus âgés que ceux de Pepsi ?</li>
            <li>Les buveurs de Coca sont-ils plus urbains que ceux de Pepsi ?</li>
            <li>Les buveurs de Coca sont-ils plus masculins ?</li>
            <li>Etc.</li></ul>
            <p>Chaque question croise <b>deux</b> variables : la marque choisie et l'âge, la marque et le lieu de vie, la marque et le genre.</p>
            <div class="regle">Plus généralement, nous voulons savoir s'il existe une <b>relation entre deux variables</b>.</div>` },
        { titre: 'Pourquoi il faut un test',
          texte: r`<p class="idee">Dans un échantillon, on trouve presque toujours un petit écart entre deux groupes. La vraie question : est-il réel, ou est-ce un coup de chance ?</p>
            <div class="regle">C'est là que l'on utilise le <b>test d'hypothèse</b>, pour s'assurer que les liens observés ne sont pas dus au hasard, mais sont <b>statistiquement significatifs</b>.</div>
            <p>Toute la suite de la séance applique cette idée avec trois tests : le Khi-deux, la corrélation et l'ANOVA.</p>`,
          visuel: { type: 'schema', forme: 'etapes', titre: 'Le programme de la séance', items: [
            { nom: "Qu'est-ce que l'analyse bivariée", detail: "Relations entre deux variables, test d'hypothèse, valeur p." },
            { nom: 'Test du Khi-deux', detail: 'Deux variables qualitatives.' },
            { nom: 'Corrélation', detail: 'Deux variables quantitatives.' },
            { nom: 'ANOVA', detail: 'Une variable quantitative et une variable qualitative.' },
          ] } },
        { titre: 'À toi',
          question: { enonce: r`« La satisfaction globale diffère-t-elle entre les nouveaux clients et les clients fidèles ? » Quelle est la variable dépendante ?`,
            choix: [r`La satisfaction globale`, r`Le fait d'être nouveau client ou client fidèle`, r`Le nombre de clients interrogés`], bonne: 0,
            pourquoi: [r`C'est la variable dont on cherche à expliquer les résultats : elle « dépend » de l'expérience précédente.`,
              r`C'est la variable indépendante : ses valeurs servent à expliquer la satisfaction.`,
              r`C'est la taille de l'échantillon, pas une des deux variables que l'on relie.`] } },
      ],
      formules: [
        { titre: 'Analyse bivariée', quand: "Lors de l'analyse des données, elle consiste à rechercher des relations entre deux variables. Elle indique si, et avec quelle intensité, deux variables sont liées.", mots: 'bivariée définition relation deux variables' },
        { titre: 'Variable dépendante (Y)', quand: "La variable dont on cherche à expliquer les résultats observés.", mots: 'dépendante Y expliquer VD' },
        { titre: 'Variable indépendante (X)', quand: "La variable dont les valeurs servent à expliquer les résultats de la variable dépendante.", mots: 'indépendante X VI explicative' },
        { titre: "Les étapes de l'analyse des données", quand: "1. Vérifier et préparer la base de données. 2. Réaliser des analyses de données univariées. 3. Réaliser des analyses bivariées (ou multivariées). 4. Rédiger le rapport.", mots: 'étapes analyse données univariée bivariée rapport ordre' },
        { titre: 'Univariée, bivariée, multivariée', quand: "Univariée : une variable, pour décrire la base. Bivariée : liens entre deux variables. Multivariée : liens entre plusieurs variables.", mots: 'univariée bivariée multivariée' },
      ],
      cartes: [
        { recto: r`En quoi consiste l'analyse bivariée ?`, verso: r`À rechercher des relations entre deux variables.` },
        { recto: r`Qu'est-ce que la variable dépendante ?`, verso: r`Celle dont on cherche à expliquer les résultats, à travers les valeurs de la variable indépendante. Le cours la note Y.` },
        { recto: r`Quelles sont les quatre étapes de l'analyse des données ?`, verso: r`Vérifier et préparer la base, analyses univariées, analyses bivariées (ou multivariées), rédiger le rapport.` },
        { recto: r`À quoi sert le test d'hypothèse en analyse bivariée ?`, verso: r`À s'assurer que les liens observés ne sont pas dus au hasard, mais sont statistiquement significatifs.` },
        { recto: r`Bivariée ou multivariée : quelle différence ?`, verso: r`Bivariée : liens entre deux variables. Multivariée : liens entre plusieurs variables.` },
        { recto: r`Pourquoi veut-on savoir qui boit du Coca et qui boit du Pepsi ?`, verso: r`Pour mieux cibler ces segments. Chaque question (âge, urbain, masculin) relie deux variables.` },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'hypothese', nom: 'Hypothèse et valeur p',
      etapes: [
        { titre: 'Un lien observé peut venir du hasard',
          texte: r`<p class="idee">Tu interroges 180 clients. Les clients fidèles semblent un peu plus satisfaits. Si tu refaisais l'enquête demain, retrouverais-tu le même écart ?</p>
            <div class="regle">Le <b>test d'hypothèse</b> permet de vérifier que la relation observée dans les données n'est pas due au hasard.</div>
            <p>Deux choses à savoir tout de suite :</p>
            <ul><li>Le test varie selon la <b>nature de la variable</b> (qualitative ou quantitative).</li>
            <li>Quel que soit le test, on finit toujours par lire le même nombre : la <b>valeur p</b>.</li></ul>` },
        { titre: "Qu'est-ce qu'une hypothèse ?",
          texte: r`<div class="regle">Une <b>hypothèse (H)</b> est une affirmation ou proposition <b>non prouvée</b> à propos d'un facteur ou d'un phénomène qui intéresse le chercheur.</div>
            <p>Dans de nombreux projets de recherche, une hypothèse représente une <b>réponse possible à la question de recherche</b>.</p>
            <p>Plus précisément, elle <b>prédit une relation entre deux variables étudiées</b>.</p>
            <p><b>Exemple (hôtel) :</b> « Les clients fidèles utilisent plus les services supplémentaires que les nouveaux clients. » Tant que le test n'est pas fait, ce n'est qu'une proposition.</p>` },
        { titre: "Hypothèse de recherche contre hypothèse nulle",
          texte: r`<p>L'hypothèse de recherche s'oppose à l'<b>hypothèse nulle ($H_0$)</b>, qui affirme qu'il n'existe <b>aucune relation</b> entre les variables.</p>
            <p>Autrement dit, l'hypothèse nulle suppose que les variables sont <b>indépendantes</b> et que toute différence ou association observée est <b>due au hasard</b>.</p>
            <div class="regle">Des tests statistiques sont utilisés pour déterminer s'il existe suffisamment de preuves pour <b>rejeter l'hypothèse nulle</b> et <b>soutenir l'hypothèse de recherche</b>.</div>
            <p class="note">Image utile : $H_0$ est « l'accusé présumé innocent ». On part du principe qu'il n'y a rien, et il faut assez de preuves pour dire le contraire.</p>`,
          visuel: { type: 'schema', forme: 'colonnes', items: [
            { nom: 'Hypothèse de recherche (H)', points: ['Une relation existe entre les variables', 'Réponse possible à la question de recherche', 'On la soutient si on rejette H₀'] },
            { nom: 'Hypothèse nulle (H₀)', points: ["Aucune relation n'existe entre les variables", 'Les variables sont indépendantes', 'Toute différence observée est due au hasard'] },
          ] } },
        { titre: 'La valeur p et le seuil de 0,05',
          texte: r`<div class="regle">La procédure de validation du test consiste à comparer une valeur calculée avec une <b>valeur critique (valeur p)</b>.<br>Lorsque la <b>valeur p est inférieure à 0,05 (5 %)</b>, on peut dire qu'il existe une relation entre les deux variables.</div>
            <p>La valeur critique est fixée à <b>p = 0,05</b> comme règle générale en <b>sciences sociales</b>. Dans le domaine <b>médical</b>, ce seuil est beaucoup plus bas.</p>
            <p>Pour comparer sans te tromper, passe en pourcentages : 0,05 = 5 %, 0,10 = 10 %, 0,001 = 0,1 %.</p>
            <div class="piege"><b>Piège.</b> C'est une <b>petite</b> valeur p qui annonce un lien. Le réflexe « plus c'est grand, mieux c'est » est faux ici.</div>`,
          visuel: { type: 'schema', forme: 'etapes', titre: 'La démarche, résumée', items: [
            { nom: 'Poser les hypothèses', detail: "H : une relation existe entre les variables. H₀ : aucune relation, les variables sont indépendantes." },
            { nom: 'Choisir le test', detail: 'Le test varie selon la nature des variables : Khi-deux, corrélation, ANOVA ou test t.' },
            { nom: 'Obtenir la valeur p', detail: 'Excel la calcule. Si elle est illisible, on affiche 4 décimales.' },
            { nom: 'Comparer à 0,05', detail: 'En dessous de 0,05 : relation statistiquement significative. Au-dessus : aucune relation statistiquement significative.' },
            { nom: 'Conclure avec une phrase', detail: "On rejette ou on ne rejette pas l'hypothèse nulle, puis on décrit ce que montrent les moyennes, les fréquences ou le r." },
          ] } },
        { titre: 'Lire une valeur p',
          texte: r`<p>Le cours donne les deux cas, mot pour mot.</p>
            <p><b>Exemples de la séance :</b> $p < 0{,}001$ pour le lien entre séjours précédents et services supplémentaires (significatif). $p = 0{,}6963$ pour le lien entre séjours précédents et motif du séjour (non significatif).</p>`,
          visuel: { type: 'schema', forme: 'colonnes', items: [
            { nom: 'Valeur p inférieure à 0,05', points: ['Il existe une relation statistiquement significative entre les deux variables étudiées', "Les changements d'une variable sont associés aux changements de l'autre variable", "On rejette l'hypothèse nulle"] },
            { nom: 'Valeur p supérieure à 0,05 (par exemple p = 0,10)', points: ["Il n'existe aucune relation statistiquement significative entre les deux variables", "La variation observée d'une variable n'est pas significativement associée à la variation de l'autre", "On ne rejette pas l'hypothèse nulle"] },
          ] } },
        { titre: 'Rédiger la conclusion',
          texte: r`<p>Le jour du partiel, on te montrera une valeur p et on te demandera une phrase. Deux modèles suffisent.</p>
            <ul><li><b>Significatif :</b> « La valeur p est inférieure à 0,05 : il existe une relation statistiquement significative entre les deux variables. »</li>
            <li><b>Non significatif :</b> « La valeur p est supérieure au seuil de signification de 0,05 : il n'existe aucune relation statistiquement significative entre les deux variables. Nous ne rejetons donc pas l'hypothèse nulle. »</li></ul>
            <div class="piege"><b>Piège.</b> Le cours écrit « nous <b>ne rejetons pas</b> l'hypothèse nulle », pas « l'hypothèse nulle est prouvée ». Un test non significatif dit seulement qu'on n'a pas assez de preuves d'un lien (précision hors diapositives).</div>` },
        { titre: 'À toi',
          question: { enonce: r`Un test donne une valeur p de 0,10. Que conclus-tu ?`,
            choix: [r`Il n'existe aucune relation statistiquement significative entre les deux variables`, r`Il existe une relation statistiquement significative, car 0,10 est proche de 0`, r`Il existe une relation dans 10 % des cas`], bonne: 0,
            pourquoi: [r`0,10 (10 %) est supérieur à 0,05 (5 %) : on ne rejette pas l'hypothèse nulle.`,
              r`Proche de 0 ne suffit pas : la règle compare à 0,05, et 0,10 est au-dessus.`,
              r`La valeur p ne se lit pas comme une part des cas. On la compare seulement au seuil de 0,05.`] } },
      ],
      formules: [
        { titre: 'Hypothèse (H)', quand: "Affirmation ou proposition non prouvée à propos d'un facteur ou d'un phénomène qui intéresse le chercheur. Elle prédit une relation entre deux variables étudiées.", mots: 'hypothèse recherche définition' },
        { titre: 'Hypothèse nulle (H₀)', quand: "Aucune relation n'existe entre les variables : elles sont indépendantes, et toute différence ou association observée est due au hasard.", mots: 'hypothèse nulle H0 indépendantes hasard' },
        { titre: "Test d'hypothèse", quand: "Il permet de vérifier que la relation observée dans les données n'est pas due au hasard. Le test varie selon la nature de la variable.", mots: 'test hypothèse hasard nature variable' },
        { tex: r`p < 0{,}05 \;\Rightarrow\; \text{relation statistiquement significative}`, quand: "Seuil général en sciences sociales (5 %). Dans le domaine médical, le seuil est beaucoup plus bas. On rejette l'hypothèse nulle.", mots: 'valeur p seuil 0,05 significative' },
        { tex: r`p > 0{,}05 \;\Rightarrow\; \text{aucune relation statistiquement significative}`, quand: "Exemple du cours : p = 0,10. Nous ne rejetons pas l'hypothèse nulle.", mots: 'valeur p non significatif' },
      ],
      cartes: [
        { recto: r`Qu'est-ce qu'une hypothèse (H) ?`, verso: r`Une affirmation ou proposition non prouvée à propos d'un facteur ou d'un phénomène qui intéresse le chercheur. Elle prédit une relation entre deux variables.` },
        { recto: r`Que dit l'hypothèse nulle ($H_0$) ?`, verso: r`Aucune relation n'existe entre les variables : elles sont indépendantes, et toute différence observée est due au hasard.` },
        { recto: r`Valeur p inférieure à 0,05 : conclusion ?`, verso: r`Il existe une relation statistiquement significative entre les deux variables. On rejette l'hypothèse nulle.` },
        { recto: r`Valeur p supérieure à 0,05 : conclusion ?`, verso: r`Il n'existe aucune relation statistiquement significative. Nous ne rejetons pas l'hypothèse nulle.` },
        { recto: r`D'où vient le seuil de 0,05 ?`, verso: r`C'est la règle générale en sciences sociales. Dans le domaine médical, ce seuil est beaucoup plus bas.` },
        { recto: r`À quoi servent les tests statistiques ?`, verso: r`À déterminer s'il existe suffisamment de preuves pour rejeter l'hypothèse nulle et soutenir l'hypothèse de recherche.` },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'choix', nom: 'Quel test pour quelles variables',
      etapes: [
        { titre: "D'abord, le type des variables",
          texte: r`<div class="regle">Vous devez être capable d'<b>identifier le type des variables concernées (qualitatives vs quantitatives)</b> afin de choisir et d'effectuer le test statistique approprié.</div>
            <p>C'est la phrase que le prof met seule sur une diapositive. Tout le choix du test en découle.</p>
            <p><b>Rappel de la séance 5 :</b></p>
            <ul><li><b>Qualitative</b> : la réponse est une catégorie. Échelle nominale (genre, motif du séjour) ou ordinale (niveau d'études).</li>
            <li><b>Quantitative</b> : la réponse est un nombre. Échelle d'intervalle ou de rapport (âge en années, nombre de nuits).</li></ul>
            <div class="regle">N'oubliez pas de traiter les <b>échelles de Likert</b> comme des <b>variables d'intervalle</b> (= variables quantitatives).</div>` },
        { titre: 'Trois situations, trois tests',
          texte: r`<p class="idee">Tu regardes tes deux variables, tu comptes les qualitatives et les quantitatives, et le test tombe tout seul.</p>
            <p>Trois situations se présentent selon la nature des variables.</p>`,
          visuel: { type: 'schema', forme: 'colonnes', items: [
            { nom: 'Quali-quali', points: ['Test du Khi-deux', 'Exemple : genre et marque préférée'] },
            { nom: 'Quant-Quant', points: ['Coefficient de corrélation r', 'Exemple : satisfaction globale et intention de recommandation'] },
            { nom: 'Quali-Quant', points: ['ANOVA ou test t', 'Exemple : nouveau client ou client fidèle, et satisfaction globale'] },
          ] } },
        { titre: 'Test t ou ANOVA ?',
          texte: r`<p>Quand tu croises une variable qualitative et une variable quantitative, deux tests existent. La différence tient au nombre de <b>modalités</b> (les réponses possibles) de la variable qualitative.</p>
            <div class="regle"><b>Test t :</b> il ne peut être utilisé que lorsque la variable qualitative n'a que <b>deux modalités</b>.<br><b>ANOVA :</b> il peut aussi être utilisé lorsque la variable qualitative a <b>plus de 2 modalités</b>.</div>
            <p>L'ANOVA marche donc dans les deux cas. C'est elle que le cours utilise dans Excel, y compris avec deux groupes (nouveaux clients et clients fidèles).</p>`,
          visuel: { type: 'schema', forme: 'colonnes', items: [
            { nom: 'Test t', points: ['Seulement 2 modalités', 'Exemple : « Oui / Non », « premier séjour / déjà venu »'] },
            { nom: 'ANOVA', points: ['2 modalités ou plus', 'Exemple : motif du séjour (affaires, loisirs, visite familiale, événement spécial, autre)'] },
          ] } },
        { titre: "S'entraîner sur le questionnaire de l'hôtel",
          texte: r`<p>Toute la séance travaille sur le fichier Excel <b>L7_Bivariate analysis_database</b> et son enquête, un questionnaire de satisfaction des clients d'un hôtel (180 répondants). Voici ses variables et leur type.</p>
            ${tableau(['Question', 'Réponse', 'Type'], [
              ['Q1 Durée du séjour', 'nombre de nuits', 'quantitative'],
              ['Q2 Nombre de personnes', 'nombre de personnes', 'quantitative'],
              ['Q3 Expérience précédente', 'premier séjour / déjà séjourné', 'qualitative (2 modalités)'],
              ['Q4 Motif du séjour', 'affaires, loisirs, visite familiale, événement spécial, autre', 'qualitative (5 modalités)'],
              ['Q5 Services supplémentaires', 'oui / non', 'qualitative (2 modalités)'],
              ['Q6, Q7, Q8 Satisfaction chambre, petit-déjeuner, espaces communs', '3 affirmations chacune, de 1 à 5', 'Likert : quantitative'],
              ['Q9 Satisfaction globale', 'de 1 (très insatisfait) à 5 (très satisfait)', 'quantitative'],
              ['Q10 Intention de recommandation', 'de 1 (très improbable) à 5 (très probable)', 'quantitative'],
              ['Q11 Âge', 'en années', 'quantitative'],
              ['Q12 Genre', 'femme, homme, non-binaire, préfère ne pas répondre', 'qualitative'],
              ['Q13 Niveau d\'études', 'lycée, licence, master, MBA, doctorat', 'qualitative (ordinale)'],
            ], true)}`,
          visuel: { type: 'schema', forme: 'etapes', titre: 'Les six analyses faites en cours', items: [
            { nom: 'Q3 et Q5 : Khi-deux', detail: 'Expérience précédente et services supplémentaires : deux qualitatives.' },
            { nom: 'Q3 et Q4 : Khi-deux', detail: 'Expérience précédente et motif du séjour : deux qualitatives.' },
            { nom: 'Q9 et Q10 : corrélation', detail: 'Satisfaction globale et intention de recommandation : deux quantitatives.' },
            { nom: 'Q7 et Q9 : corrélation', detail: 'Satisfaction du petit-déjeuner (indice composite) et satisfaction globale : deux quantitatives.' },
            { nom: 'Q3 et Q9 : ANOVA', detail: 'Expérience précédente (qualitative, X) et satisfaction globale (quantitative, Y).' },
            { nom: 'Q3 et Q1 : ANOVA', detail: 'Expérience précédente (qualitative, X) et durée du séjour (quantitative, Y).' },
          ] } },
        { titre: 'Deux pièges sur le type',
          texte: r`<div class="piege"><b>Piège 1 : un nombre qui n'est qu'une étiquette.</b> Dans la base, Q3 vaut 0 (client pour la première fois) ou 1 (client fidèle). Ce sont des codes, pas des quantités : Q3 reste <b>qualitative</b>. Calculer « la moyenne de Q3 » n'aurait aucun sens.</div>
            <div class="piege"><b>Piège 2 : des mots qui cachent un nombre.</b> « Pas du tout d'accord … Tout à fait d'accord » ressemble à du qualitatif. Mais c'est une échelle de Likert : dans ce cours, on la traite comme une variable d'intervalle, donc <b>quantitative</b>.</div>
            <p>Question à te poser : « Est-ce que faire la moyenne de cette variable a un sens ? » Si oui, quantitative. Si non, qualitative.</p>` },
        { titre: 'À toi',
          question: { enonce: r`Tu veux savoir si la satisfaction globale (Q9, de 1 à 5) dépend du motif du séjour (Q4, cinq modalités). Quel test ?`,
            choix: [r`Une ANOVA`, r`Un test du Khi-deux`, r`Un test t`], bonne: 0,
            pourquoi: [r`Une variable qualitative (Q4) et une quantitative (Q9, échelle traitée comme variable d'intervalle) : ANOVA. Avec cinq modalités, c'est le seul choix possible.`,
              r`Le Khi-deux demande deux variables qualitatives. Ici Q9 est traitée comme quantitative.`,
              r`Le test t ne peut être utilisé que lorsque la variable qualitative n'a que deux modalités. Q4 en a cinq.`] } },
      ],
      formules: [
        { titre: 'Quali-quali', quand: 'Deux variables qualitatives : test du Khi-deux.', mots: 'khi-deux qualitative choix test' },
        { titre: 'Quant-Quant', quand: 'Deux variables quantitatives : coefficient de corrélation r.', mots: 'corrélation quantitative choix test' },
        { titre: 'Quali-Quant', quand: 'Une variable qualitative et une variable quantitative : ANOVA ou test t.', mots: 'anova test t choix test' },
        { titre: 'Test t ou ANOVA', quand: "Test t : seulement lorsque la variable qualitative n'a que deux modalités. ANOVA : peut aussi être utilisée lorsqu'elle a plus de 2 modalités.", mots: 'test t anova modalités' },
        { titre: 'Échelles de Likert', quand: "À traiter comme des variables d'intervalle (= variables quantitatives).", mots: 'likert intervalle quantitative' },
      ],
      cartes: [
        { recto: r`Deux variables qualitatives : quel test ?`, verso: r`Le test du Khi-deux.` },
        { recto: r`Deux variables quantitatives : quel outil ?`, verso: r`Le coefficient de corrélation r.` },
        { recto: r`Une variable qualitative et une quantitative : quel test ?`, verso: r`ANOVA ou test t.` },
        { recto: r`Quand peut-on utiliser un test t ?`, verso: r`Seulement lorsque la variable qualitative n'a que deux modalités.` },
        { recto: r`Une échelle de Likert est-elle qualitative ou quantitative ?`, verso: r`On la traite comme une variable d'intervalle, donc quantitative.` },
        { recto: r`Q3 est codée 0 ou 1. Est-elle quantitative ?`, verso: r`Non. Les nombres sont des étiquettes (premier séjour, client fidèle) : c'est une variable qualitative.` },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'khideux', nom: 'Le test du Khi-deux',
      etapes: [
        { titre: 'Deux variables qualitatives sont-elles liées ?',
          texte: r`<p class="idee">La préférence pour une marque dépend-elle du genre ? Les deux réponses sont des catégories : impossible de calculer une moyenne. On compte, puis on compare.</p>
            <div class="regle">Le <b>test du Khi-deux</b> teste s'il existe une <b>association significative entre deux variables qualitatives</b>.</div>
            <p>Sa statistique clé se note $\chi^2$ (la lettre grecque « khi », au carré). Dans Excel et dans le devoir, tu le verras aussi écrit « Chi carré » ou « CHISQ ».</p>` },
        { titre: 'Le tableau de contingence',
          texte: r`<p>Les données sont organisées dans un <b>tableau de contingence</b> (ou <b>tableau croisé</b>) : une variable en lignes, l'autre en colonnes, et dans chaque case le nombre de personnes concernées.</p>
            <p><b>Exemple du cours :</b> la préférence de produit est-elle associée au genre ?</p>
            ${tableau(['', 'Préfère la marque A', 'Préfère la marque B', 'Total'], [['Femmes', '45', '25', '70'], ['Hommes', '20', '40', '60'], ['Total', '65', '65', '130']])}
            <p><b>Comment le lire :</b> 45 femmes préfèrent la marque A. La dernière colonne donne le total de chaque ligne (70 femmes), la dernière ligne le total de chaque colonne (65 personnes pour A), et la case en bas à droite le total général (130 répondants).</p>` },
        { titre: 'Fréquences observées, fréquences attendues',
          texte: r`<div class="regle">Le Khi-deux compare les <b>fréquences observées</b> aux <b>fréquences attendues</b> si les variables étaient indépendantes.</div>
            <p>L'idée : si le genre n'avait aucun lien avec la marque, les femmes et les hommes se répartiraient entre A et B dans les mêmes proportions. Le test mesure à quel point la réalité s'éloigne de ce scénario.</p>`,
          visuel: { type: 'schema', forme: 'colonnes', items: [
            { nom: 'Fréquences observées', points: ['Ce que tu as réellement compté dans ta base', 'Viennent du tableau croisé dynamique', 'Exemple : 45 femmes préfèrent A'] },
            { nom: 'Fréquences attendues', points: ['Ce que tu aurais compté si les deux variables étaient indépendantes', 'Se calculent à partir des totaux', 'Exemple : 35 femmes préféreraient A'] },
          ] } },
        { titre: 'Calculer une fréquence attendue',
          texte: r`<p>La formule du cours est écrite en anglais sur la diapositive :</p>
            <div class="regle">$$\text{Expected} = \dfrac{\text{Row Total} \times \text{Column Total}}{\text{Grand Total}}$$</div>
            <p>En français : fréquence attendue = <b>total de la ligne</b> × <b>total de la colonne</b> ÷ <b>total général</b>.</p>
            <p>Application au tableau du cours, case « Femmes, marque A » (calcul fait ici pour t'entraîner, il n'est pas sur la diapositive) :</p>`,
          lignes: [
            [r`On repère le total de la ligne « Femmes ».`, r`70`],
            [r`On repère le total de la colonne « marque A ».`, r`65`],
            [r`On multiplie les deux, puis on divise par le total général. Astuce : 65 sur 130, c'est la moitié.`, r`\dfrac{70 \times 65}{130} = \dfrac{70}{2} = 35`],
            [r`On compare à ce qu'on a observé : 45 femmes au lieu de 35 attendues. Les femmes préfèrent A plus souvent que si le genre ne jouait pas.`, r`45 > 35`],
          ] },
        { titre: "L'exemple de l'hôtel : Q3 et Q5",
          texte: r`<p>Le cours teste s'il existe une relation entre <b>Q3_PreviousStay</b> (client pour la première fois ou client fidèle) et <b>Q5_ExtraServices</b> (a utilisé un service supplémentaire : non ou oui).</p>
            <p><b>Fréquence observée</b></p>
            ${tableau(['', '0 / Non', '1 / Oui', 'Total général'], [['0 / Client pour la première fois', '90', '20', '110'], ['1 / Client fidèle', '32', '38', '70'], ['Total général', '122', '58', '180']])}
            <p><b>Fréquence attendue</b></p>
            ${tableau(['', '0 / Non', '1 / Oui', 'Total général'], [['0 / Client pour la première fois', '74,56', '35,44', '110'], ['1 / Client fidèle', '47,44', '22,56', '70'], ['Total général', '122', '58', '180']])}
            <p>Première case : $\dfrac{110 \times 122}{180} \approx 74{,}56$. Les totaux, eux, ne changent pas.</p>
            <ul><li>Nouveaux clients sans service : <b>90 observés</b> contre 74,56 attendus. Il y en a <b>plus</b> que prévu.</li>
            <li>Clients fidèles avec service : <b>38 observés</b> contre 22,56 attendus. Il y en a <b>plus</b> que prévu.</li></ul>
            <div class="piege"><b>Piège.</b> Plus les fréquences observées s'éloignent des fréquences attendues, moins l'idée « les deux variables sont indépendantes » tient. Mais un écart à l'œil ne suffit pas : c'est la <b>valeur p</b> du test qui dit si l'association est statistiquement significative.</div>` },
        { titre: 'Et dans Excel ? Trois étapes',
          texte: r`<p class="idee">Excel propose une fonction pour effectuer le test du Khi-deux, mais plusieurs étapes doivent être réalisées au préalable.</p>
            <p>Pour effectuer un test du Khi-deux entre deux variables qualitatives, il faut enchaîner trois étapes, toujours dans cet ordre. Le détail de chacune est dans la notion suivante.</p>`,
          visuel: { type: 'schema', forme: 'etapes', titre: 'Le Khi-deux sur Excel', items: [
            { nom: 'Créer un tableau des fréquences observées', detail: "À l'aide d'un tableau croisé dynamique (la même fonction que celle utilisée lors du cours précédent)." },
            { nom: 'Calculer les fréquences attendues', detail: 'À partir des fréquences observées, et créer un tableau correspondant des effectifs attendus.' },
            { nom: 'Calculer la valeur p', detail: "À l'aide de la fonction Excel CHISQ.TEST." },
          ] } },
        { titre: 'À toi',
          question: { enonce: r`Dans le tableau du cours (60 hommes, 65 personnes préfèrent la marque B, 130 répondants), quelle est la fréquence attendue de la case « Hommes, marque B » ?`,
            choix: [r`30`, r`40`, r`62,5`], bonne: 0,
            pourquoi: [r`Total de ligne × total de colonne ÷ total général : $60 \times 65 \div 130 = 30$.`,
              r`40 est la fréquence observée, celle qu'on lit dans le tableau. La fréquence attendue se calcule avec les totaux.`,
              r`C'est la moyenne des deux totaux (60 et 65). La formule multiplie les deux totaux puis divise par le total général.`] } },
      ],
      formules: [
        { titre: 'Test du Khi-deux', quand: "Il teste s'il existe une association significative entre deux variables qualitatives. Il compare les fréquences observées aux fréquences attendues si les variables étaient indépendantes.", mots: 'khi-deux chi carré qualitatives association' },
        { titre: 'Tableau de contingence (tableau croisé)', quand: "Tableau qui organise les données du Khi-deux : une variable en lignes, l'autre en colonnes, les effectifs dans les cases.", mots: 'tableau contingence croisé' },
        { tex: r`\text{Fréquence attendue} = \dfrac{\text{Total de ligne} \times \text{Total de colonne}}{\text{Total général}}`, quand: 'À calculer pour chaque case du tableau. Sur la diapositive : Expected = Row Total × Column Total / Grand Total.', mots: 'fréquence attendue expected formule' },
        { titre: 'Fréquences observées et attendues', quand: "Observées : ce qu'on a compté. Attendues : ce qu'on aurait compté si les deux variables étaient indépendantes.", mots: 'observées attendues indépendantes' },
      ],
      cartes: [
        { recto: r`À quoi sert le test du Khi-deux ?`, verso: r`À tester s'il existe une association significative entre deux variables qualitatives.` },
        { recto: r`Que compare le Khi-deux ?`, verso: r`Les fréquences observées aux fréquences attendues si les variables étaient indépendantes.` },
        { recto: r`Comment s'appelle le tableau qui organise les données du Khi-deux ?`, verso: r`Le tableau de contingence, ou tableau croisé.` },
        { recto: r`Formule de la fréquence attendue ?`, verso: r`Total de ligne × total de colonne ÷ total général.` },
        { recto: r`70 femmes, 65 préférences pour A, 130 répondants : fréquence attendue « Femmes, A » ?`, verso: r`$70 \times 65 \div 130 = 35$.` },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'khiexcel', nom: 'Khi-deux : Excel et interprétation',
      etapes: [
        { titre: 'Étape 1 : le tableau croisé dynamique',
          texte: r`<p class="idee">Première des trois étapes : obtenir le tableau des fréquences observées. Excel le fabrique pour toi.</p>
            <p>On crée d'abord un <b>tableau croisé dynamique (Pivot table)</b> dans une nouvelle feuille de calcul.</p>
            <ol><li>Clique sur <b>Insert</b> dans le ruban, puis sur <b>PivotTable</b> (Tableau croisé dynamique).</li>
            <li>Dans la nouvelle fenêtre, indique l'ensemble des données dans <b>Tableau/Plage</b>.</li>
            <li>Indique « <b>Nouvelle feuille de calcul</b> » comme emplacement, puis OK.</li>
            <li>Fais glisser <b>Q3_PreviousStay</b> vers <b>Rows</b> et vers <b>Values</b>, et <b>Q5_ExtraServices</b> vers <b>Columns</b>.</li>
            <li>Clique sur le symbole <b>i</b> dans le champ de valeur et sélectionne <b>COUNT (Nombre)</b>.</li></ol>
            <div class="piege"><b>Piège.</b> Par défaut Excel propose « Sum » (la somme des codes 0 et 1), ce qui ne veut rien dire. Il faut <b>COUNT</b> : on compte des personnes.</div>
            <p>Ensuite : nomme le tableau <b>Fréquence observée</b>, ajoute des libellés aux valeurs des deux variables qualitatives, puis copie le tableau et <b>colle-le comme valeurs</b> juste en dessous. Ce second tableau s'appellera <b>Fréquence attendue</b>.</p>` },
        { titre: 'Étapes 2 et 3 : fréquences attendues, puis CHISQ.TEST',
          texte: r`<p><b>Étape 2.</b> Dans le tableau « Fréquence attendue », remplace chaque case par la formule total de ligne × total de colonne ÷ total général. Dans l'exemple du cours, la première case contient <b>=(D12*B14)/D14</b>, soit $110 \times 122 \div 180$.</p>
            <p class="note">Sur la capture de la diapositive, l'étiquette rouge « Row Total » est posée sur 122, qui est en réalité le total de la <b>colonne</b>. Le total de ligne est 110 et le total général 180 : la formule, elle, est juste.</p>
            <p><b>Étape 3.</b> Dans une cellule à côté des deux tableaux, insère la fonction <b>CHISQ.TEST</b> :</p>
            <ul><li>tape <b>=CHISQ.TEST(</b> directement dans la cellule et sélectionne les plages des fréquences observées et attendues ;</li>
            <li>ou clique sur le bouton <b>fx</b> dans la barre de formule et choisis CHISQ.TEST dans la liste des fonctions.</li></ul>
            <div class="regle">Dans <b>Plage réelle</b> : les cellules du tableau Fréquence observée. Dans <b>Plage attendue</b> : les cellules du tableau Fréquence attendue. Puis « Terminé ».</div>
            <p class="note">Sur la capture du cours, les plages sont B4:C5 et B12:C13 : seulement les quatre cases du milieu, sans les totaux.</p>`,
          visuel: { type: 'schema', forme: 'colonnes', items: [
            { nom: 'Plage réelle (Actual_range)', points: ['Fréquences du tableau Fréquence observée', 'Exemple : 90, 20, 32, 38'] },
            { nom: 'Plage attendue (Expected_range)', points: ['Fréquences du tableau Fréquence attendue', 'Exemple : 74,56 ; 35,44 ; 47,44 ; 22,56'] },
          ] } },
        { titre: 'Rendre la valeur p lisible',
          texte: r`<p>Excel calcule la <b>valeur p</b>, mais le nombre peut s'afficher en <b>notation scientifique</b> ou avec trop de décimales, ce qui le rend difficile à lire. Dans l'exemple, Excel affiche <b>4,35123E-07</b>.</p>
            <p>« E-07 » veut dire : décale la virgule de 7 rangs vers la gauche. Le nombre vaut 0,000000435 : minuscule.</p>
            <div class="regle">Pour améliorer la lisibilité : clic droit sur la cellule, <b>Format de cellule</b>, <b>Nombre</b>, <b>4</b> décimales.</div>
            <p>La cellule affiche alors <b>0,0000</b>. On écrit dans le rapport : <b>p &lt; 0,001</b>.</p>
            <div class="piege"><b>Piège.</b> « E-07 » n'est pas une erreur, et 0,0000 ne veut pas dire « pas de résultat ». C'est une valeur p très petite, donc un lien très significatif.</div>` },
        { titre: 'Interpréter le résultat',
          texte: r`<p class="idee">Une interprétation tient en deux temps : le verdict du test, puis ce que montrent les fréquences.</p>
            <p><b>Interprétation du cours :</b> le test du Khi-deux indique une <b>relation statistiquement significative</b> entre les séjours précédents à l'hôtel (Q3) et l'utilisation de services supplémentaires (Q5). La valeur p est inférieure à 0,001, bien en dessous du seuil de signification conventionnel de 0,05. Cela signifie que l'utilisation de services supplémentaires <b>diffère significativement</b> entre les nouveaux clients et les clients fidèles.</p>
            <p>Les fréquences observées apportent un éclairage supplémentaire : parmi les 110 nouveaux clients, 90 n'ont utilisé aucun service supplémentaire. En revanche, parmi les 70 clients fidèles, 38 ont utilisé au moins un service supplémentaire.</p>`,
          visuel: { type: 'schema', forme: 'etapes', titre: 'Interpréter un Khi-deux', items: [
            { nom: 'Le verdict', detail: 'La valeur p est inférieure à 0,001, bien en dessous de 0,05 : relation statistiquement significative entre Q3 et Q5.' },
            { nom: 'Ce que cela signifie', detail: "L'utilisation de services supplémentaires diffère significativement entre les nouveaux clients et les clients fidèles." },
            { nom: 'Ce que montrent les fréquences', detail: "Parmi les 110 nouveaux clients, 90 n'ont utilisé aucun service supplémentaire. Parmi les 70 clients fidèles, 38 en ont utilisé au moins un." },
          ] } },
        { titre: 'Présenter : des pourcentages',
          texte: r`<div class="regle">Il est généralement préférable de présenter des <b>pourcentages plutôt que des fréquences brutes</b>, car les pourcentages facilitent l'interprétation et la comparaison entre les groupes.</div>
            ${tableau(['', '0 / Non', '1 / Oui', 'Total général'], [['0 / Client pour la première fois', '81,82 %', '18,18 %', '100,00 %'], ['1 / Client fidèle', '45,71 %', '54,29 %', '100,00 %'], ['Total général', '67,78 %', '32,22 %', '100,00 %']])}
            <p><b>Phrase modèle du cours :</b> « Le test du Khi-deux a révélé une relation significative entre Q3_Previous Stay et Q5_Extra Service (p &lt; 0,001). Plus précisément, la plupart des clients (81,2 %) séjournant à l'hôtel pour la première fois n'ont utilisé aucun des services supplémentaires proposés. En revanche, environ la moitié des clients fidèles ont utilisé au moins un service supplémentaire (54,29 %). »</p>
            <p class="note">La diapositive écrit « 81,2 % » dans la phrase : c'est une coquille, le tableau donne bien 81,82 % (90 sur 110). Chaque ligne fait 100 % : on lit « parmi les nouveaux clients, 81,82 % … ». C'est à toi de décider quels résultats du tableau mettre en avant : cela dépend de tes objectifs de recherche et du message que tu veux faire passer.</p>` },
        { titre: "Quand ce n'est pas significatif : Q3 et Q4",
          texte: r`<p>Second exercice du cours : un Khi-deux entre <b>Q3 Previous Stay</b> et <b>Q4 Purpose of the trip</b> (motif du séjour, cinq modalités).</p>
            ${tableau(['Observé', 'Affaires', 'Loisirs', 'Visite familiale', 'Événement spécial', 'Autre', 'Total'], [['Première fois', '37', '41', '20', '3', '9', '110'], ['Client fidèle', '21', '25', '14', '5', '5', '70'], ['Total', '58', '66', '34', '8', '14', '180']])}
            <p>Excel renvoie <b>p = 0,6963</b>.</p>
            <div class="regle">La valeur p est supérieure au seuil de signification de 0,05, indiquant qu'il n'existe <b>aucune relation statistiquement significative</b> entre les deux variables. Nous <b>ne rejetons donc pas l'hypothèse nulle</b> et concluons que les nouveaux clients et les clients fidèles ne diffèrent pas significativement quant au motif de leur séjour.</div>
            <p>Le tableau a beau avoir cinq colonnes, la méthode ne change pas : mêmes trois étapes, même lecture de la valeur p.</p>`,
          visuel: { type: 'schema', forme: 'colonnes', items: [
            { nom: 'Q3 et Q5', points: ['p < 0,001', 'Inférieure à 0,05', 'Relation statistiquement significative', "L'usage des services diffère entre nouveaux clients et clients fidèles"] },
            { nom: 'Q3 et Q4', points: ['p = 0,6963', 'Supérieure à 0,05', 'Aucune relation statistiquement significative', 'Le motif du séjour ne diffère pas entre les deux groupes'] },
          ] } },
        { titre: 'À toi',
          question: { enonce: r`Dans le tableau en pourcentages du cours, la case « Client fidèle, Oui » affiche 54,29 %. Comment la lire ?`,
            choix: [r`54,29 % des clients fidèles ont utilisé au moins un service supplémentaire`, r`54,29 % des utilisateurs de services supplémentaires sont des clients fidèles`, r`54,29 % de l'ensemble des clients sont fidèles et ont utilisé un service`], bonne: 0,
            pourquoi: [r`Les pourcentages sont calculés en ligne : chaque ligne fait 100 %. On lit donc « parmi les clients fidèles ».`,
              r`Ce serait un pourcentage en colonne (38 sur 58). Ici chaque ligne fait 100 % : on lit parmi les clients fidèles.`,
              r`Ce serait un pourcentage du total général (38 sur 180). Ici la base est la ligne : les 70 clients fidèles.`] } },
      ],
      formules: [
        { titre: 'Le Khi-deux sur Excel : 3 étapes', quand: "1. Créer un tableau des fréquences observées à l'aide d'un tableau croisé dynamique. 2. Calculer les fréquences attendues. 3. Calculer la valeur p à l'aide de la fonction CHISQ.TEST.", mots: 'khi-deux excel étapes tableau croisé dynamique' },
        { titre: '=CHISQ.TEST(plage réelle ; plage attendue)', quand: 'Fonction Excel qui renvoie la valeur p du Khi-deux. Plage réelle : fréquences observées. Plage attendue : fréquences attendues.', mots: 'CHISQ.TEST fonction excel valeur p' },
        { titre: 'Tableau croisé dynamique (PivotTable)', quand: 'Insert, PivotTable, Nouvelle feuille de calcul. Une variable dans Rows et Values, l\'autre dans Columns. Champ de valeur : COUNT (Nombre).', mots: 'pivot table tableau croisé dynamique count' },
        { titre: 'Valeur p illisible (4,35123E-07)', quand: 'Clic droit, Format de cellule, Nombre, 4 décimales. Si la cellule affiche 0,0000, on écrit p < 0,001.', mots: 'notation scientifique format cellule décimales' },
        { titre: 'Présenter un Khi-deux', quand: 'Dire si la relation est significative avec la valeur p, puis décrire le tableau avec des pourcentages plutôt que des fréquences brutes.', mots: 'présenter khi-deux pourcentages' },
      ],
      cartes: [
        { recto: r`Quelles sont les trois étapes du Khi-deux sur Excel ?`, verso: r`Tableau des fréquences observées (tableau croisé dynamique), fréquences attendues, puis valeur p avec CHISQ.TEST.` },
        { recto: r`Quelle fonction Excel calcule la valeur p du Khi-deux ?`, verso: r`CHISQ.TEST, avec la plage réelle (observées) et la plage attendue (attendues).` },
        { recto: r`Dans le tableau croisé dynamique, quel calcul choisir pour le champ de valeur ?`, verso: r`COUNT (Nombre) : on compte les répondants.` },
        { recto: r`Excel affiche 4,35123E-07. Que fais-tu ?`, verso: r`Format de cellule, Nombre, 4 décimales. La cellule affiche 0,0000 et on écrit p < 0,001.` },
        { recto: r`Pourcentages ou fréquences brutes dans le rapport ?`, verso: r`Des pourcentages : ils facilitent l'interprétation et la comparaison entre les groupes.` },
        { recto: r`Qui décide quels résultats du tableau mettre en avant dans le rapport ?`, verso: r`C'est à vous de décider : cela dépend de vos objectifs de recherche et du message que vous souhaitez faire passer avec les données.` },
        { recto: r`Q3 et Q4 : p = 0,6963. Conclusion ?`, verso: r`Aucune relation statistiquement significative. Nous ne rejetons pas l'hypothèse nulle : nouveaux clients et clients fidèles ne diffèrent pas quant au motif du séjour.` },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'correlation', nom: 'La corrélation et le r de Pearson',
      etapes: [
        { titre: 'Deux nombres qui bougent ensemble ?',
          texte: r`<p class="idee">Plus un client est satisfait, plus il a l'intention de recommander l'hôtel ? Les deux réponses sont des nombres : on peut regarder si elles montent ensemble.</p>
            <div class="regle">La <b>corrélation</b> mesure la <b>force</b> et la <b>direction</b> de la relation linéaire entre deux <b>variables quantitatives</b>.</div>
            <p>Elle est exprimée par le coefficient de corrélation, le <b>r de Pearson</b>.</p>
            <p>$r$ varie de <b>–1</b> (négative parfaite) à <b>+1</b> (positive parfaite).</p>
            <div class="regle">Le <b>signe</b> (+ / –) indique la <b>direction</b> ; l'<b>ampleur</b> de la valeur indique la <b>force</b>.</div>` },
        { titre: 'Le signe donne la direction',
          texte: r`<ul><li><b>Coefficient positif :</b> la variable X varie dans le même sens que la variable Y. L'augmentation d'une variable correspond à l'augmentation de l'autre.</li>
            <li><b>Coefficient négatif :</b> la variable X varie dans le sens opposé à la variable Y. L'augmentation d'une variable correspond à la diminution de l'autre.</li>
            <li><b>$r = 0$ :</b> aucune relation linéaire, les deux variables sont indépendantes.</li></ul>
            <p>Si tu représentes les données avec un <b>nuage de points</b>, tu vois la direction. Les trois nuages du cours : « Strong positive » ($r \approx 0{,}87$), « Strong negative » ($r \approx -0{,}81$), « No relationship » ($r \approx -0{,}07$).</p>
            <p class="note">Bouge le curseur : le nuage monte, descend ou s'éparpille selon la valeur de $r$.</p>`,
          visuel: nuage(0.85) },
        { titre: 'La valeur donne la force',
          texte: r`<p>La force de la corrélation est déduite de la valeur du r de Pearson, qui varie entre 1 et –1.</p>
            <div class="regle">Plus elle est proche de <b>1 ou –1</b>, plus la corrélation est <b>forte</b>. Plus elle est proche de <b>0</b>, plus la corrélation est <b>faible</b>.</div>
            <p>L'échelle du cours découpe la droite en cinq zones. Clique sur chacune.</p>
            <div class="piege"><b>Piège.</b> $r = -0{,}85$ est une corrélation <b>forte</b>. Le signe moins ne dit pas « petit » : il dit seulement que les deux variables varient en sens opposé.</div>`,
          visuel: { type: 'schema', forme: 'etapes', titre: 'Interpréter r : force de la corrélation', choisi: 1, items: [
            { nom: 'De 0,8 à 1 : positive forte', detail: 'Les deux variables augmentent ensemble, et les points sont très proches d\'une droite.' },
            { nom: 'De 0,6 à 0,8 : positive modérée', detail: "Les deux variables augmentent ensemble, avec plus de dispersion. Exemple du cours : r = 0,77." },
            { nom: 'De –0,6 à 0,6 : corrélation faible', detail: 'Plus r est proche de 0, plus la corrélation est faible. À 0 : aucune relation linéaire.' },
            { nom: 'De –0,8 à –0,6 : négative modérée', detail: "Quand l'une augmente, l'autre diminue, avec de la dispersion." },
            { nom: 'De –1 à –0,8 : négative forte', detail: "Quand l'une augmente, l'autre diminue, de façon très nette." },
          ] } },
        { titre: 'La corrélation dans Excel',
          texte: r`<ol><li>Clique sur <b>Analyse de données</b> (« Data Analysis » sur les captures) depuis le ruban <b>Données</b>.</li>
            <li>Sélectionne <b>Corrélation</b> (« Correlation »), puis OK.</li>
            <li><b>Plage d'entrée :</b> sélectionne les données depuis la première observation jusqu'à la dernière pour Q9 (Satisfaction globale) et Q10 (Intention de recommandation).</li>
            <li>Coche l'option <b>Étiquettes en première ligne</b>.</li>
            <li>Sous « Output range », sélectionne <b>Nouvelle feuille</b> et donne-lui un nom pertinent (par exemple Correlation_Q9_Q10).</li></ol>
            <div class="piege"><b>Important.</b> Les deux variables doivent se trouver dans des <b>colonnes adjacentes</b>. Si ce n'est pas le cas, copie et colle l'une des variables pour que les deux colonnes soient côte à côte avant de lancer l'analyse.</div>` },
        { titre: 'Lire le tableau de corrélation',
          texte: r`<p>Excel renvoie un petit tableau qui croise les deux variables.</p>
            ${tableau(['', 'Q9_OverallSatisfaction', 'Q10_RecommendationIntention'], [['Q9_OverallSatisfaction', '1', ''], ['Q10_RecommendationIntention', '<b>0,76908081</b>', '1']])}
            <p>Les « 1 » sont sans intérêt : une variable est parfaitement corrélée à elle-même. Le r de Pearson est la valeur au croisement des deux variables : <b>0,769</b>, qu'on arrondit à <b>0,77</b>.</p>
            <div class="regle">La corrélation entre la satisfaction globale du client et son intention de recommander l'hôtel est <b>modérée</b> et <b>positive</b>. Cela signifie que plus le client est satisfait globalement, plus son intention de recommander l'hôtel est élevée.</div>
            <p>Pourquoi « modérée » ? Parce que 0,77 tombe entre 0,6 et 0,8. Il reste une question : <b>est-ce significatif ?</b> C'est la notion suivante.</p>`,
          visuel: nuage(0.75) },
        { titre: 'À toi',
          question: { enonce: r`Une étude trouve $r = -0{,}85$ entre le prix d'un produit et la quantité achetée. Comment qualifier cette corrélation ?`,
            choix: [r`Négative forte`, r`Négative faible`, r`Positive forte`], bonne: 0,
            pourquoi: [r`Le signe moins donne la direction (négative), et 0,85 est proche de 1 en ampleur (entre 0,8 et 1) : forte.`,
              r`Le signe moins n'indique pas une faible force. La force se lit sur l'ampleur : 0,85 est proche de 1.`,
              r`La force est bonne, mais le signe est négatif : quand le prix augmente, la quantité diminue.`] } },
      ],
      formules: [
        { titre: 'Corrélation', quand: 'Elle mesure la force et la direction de la relation linéaire entre deux variables quantitatives. Elle est exprimée par le coefficient de corrélation, le r de Pearson.', mots: 'corrélation r pearson quantitatives définition' },
        { tex: r`-1 \le r \le +1`, quand: '–1 : négative parfaite. +1 : positive parfaite. r = 0 : aucune relation linéaire, les deux variables sont indépendantes.', mots: 'r pearson bornes' },
        { titre: 'Signe et ampleur de r', quand: "Le signe (+ / –) indique la direction ; l'ampleur de la valeur indique la force. Proche de 1 ou –1 : forte. Proche de 0 : faible.", mots: 'signe direction force ampleur' },
        { titre: 'Échelle de force du cours', quand: 'De 0,8 à 1 : forte. De 0,6 à 0,8 : modérée. Entre –0,6 et 0,6 : faible. Même découpage du côté négatif.', mots: 'forte modérée faible échelle 0,6 0,8' },
        { titre: 'Corrélation dans Excel', quand: 'Ruban Données, Analyse de données, Corrélation. Colonnes adjacentes, « Étiquettes en première ligne », sortie dans une nouvelle feuille.', mots: 'excel analyse de données corrélation adjacentes' },
      ],
      cartes: [
        { recto: r`Que mesure la corrélation ?`, verso: r`La force et la direction de la relation linéaire entre deux variables quantitatives.` },
        { recto: r`Entre quelles valeurs varie le r de Pearson ?`, verso: r`De –1 (négative parfaite) à +1 (positive parfaite).` },
        { recto: r`Que signifie $r = 0$ ?`, verso: r`Aucune relation linéaire : les deux variables sont indépendantes.` },
        { recto: r`Dans r, qu'indique le signe ? Et l'ampleur ?`, verso: r`Le signe indique la direction, l'ampleur de la valeur indique la force.` },
        { recto: r`$r = 0{,}77$ : comment la qualifier avec l'échelle du cours ?`, verso: r`Positive et modérée (entre 0,6 et 0,8).` },
        { recto: r`Quelle condition sur les colonnes avant de lancer la corrélation dans Excel ?`, verso: r`Les deux variables doivent se trouver dans des colonnes adjacentes (côte à côte).` },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'corrsig', nom: 'Corrélation : significativité et présentation',
      etapes: [
        { titre: 'Un r ne suffit pas',
          texte: r`<p class="idee">$r = 0{,}77$, c'est une corrélation positive et modérée. « Mais est-ce significatif ? » demande la diapositive. Tant qu'on n'a pas la valeur p, on ne sait pas si ce lien peut venir du hasard.</p>
            <div class="regle">Excel <b>n'estime pas automatiquement la valeur p</b> de la corrélation. Vous devez la calculer avec une formule.</div>
            <p>C'est la différence avec les deux autres tests : CHISQ.TEST renvoie directement une valeur p, la sortie de l'ANOVA en contient une. Pour la corrélation, l'outil ne donne que $r$.</p>` },
        { titre: 'La formule de la valeur p',
          texte: r`<div class="regle"><b>=T.DIST.2T(ABS(r*SQRT((n-2)/(1-r^2)));n-2)</b></div>
            <ul><li><b>r</b> : la valeur r de Pearson calculée précédemment (dans ce cas 0,76908081).</li>
            <li><b>n</b> : la taille de l'échantillon (dans ce cas 180).</li></ul>
            <p>Comment faire, d'après le cours :</p>
            <ol><li>Ajoute une ligne indiquant la <b>taille de l'échantillon (N)</b> sous le tableau de corrélation.</li>
            <li>Saisis la formule dans une cellule proche, en <b>remplaçant r et n</b> par les valeurs ou par les références des cellules où elles se trouvent. Dans l'exemple : =T.DIST.2T(ABS(B3*SQRT((B5-2)/(1-B3^2)));B5-2).</li>
            <li>Excel renvoie alors la valeur p.</li></ol>
            <p class="note">Pas besoin de comprendre l'intérieur de la formule. Retiens son nom (T.DIST.2T), ses deux ingrédients (r et n), et le fait qu'elle renvoie la valeur p. ABS veut dire valeur absolue, SQRT racine carrée.</p>`,
          visuel: { type: 'schema', forme: 'etapes', titre: 'Tester la significativité de r', items: [
            { nom: 'Ajouter la taille de l\'échantillon (N)', detail: 'Une ligne sous le tableau de corrélation. Dans le cours : N = 180.' },
            { nom: 'Saisir la formule', detail: '=T.DIST.2T(ABS(r*SQRT((n-2)/(1-r^2)));n-2), avec r et n remplacés par les valeurs ou les références de cellules.' },
            { nom: 'Lire la valeur p', detail: 'Excel renvoie la valeur p. Dans le cours : 1,93189E-36.' },
            { nom: 'Ajuster le format', detail: 'Clic droit, Format de cellule, Nombre, 4 décimales. La cellule affiche 0,0000.' },
            { nom: 'Conclure', detail: 'La valeur p est < 0,001 : la corrélation entre les deux variables est significative.' },
          ] } },
        { titre: 'Si la formule ne fonctionne pas',
          texte: r`<div class="piege"><b>Important.</b> Cette formule peut ne pas fonctionner correctement selon la <b>version linguistique</b> de ton Excel et les <b>paramètres régionaux</b> de ton ordinateur. Même de petites différences, comme l'utilisation d'une <b>virgule (,)</b> au lieu d'un <b>point-virgule (;)</b> comme séparateur, peuvent provoquer des erreurs.</div>
            <p>Le problème est généralement lié à des différences de <b>noms de fonctions</b>, de <b>séparateurs</b> ou de <b>configuration locale</b>.</p>
            <p>Conseil de la diapositive : si la formule ne fonctionne pas ou si un message d'erreur apparaît, utilise un outil d'IA pour identifier la version de la formule compatible avec la langue de ton Excel et tes paramètres régionaux.</p>` },
        { titre: 'Rendre la valeur p lisible',
          texte: r`<p>Excel renvoie <b>1,93189E-36</b>. La valeur p contient de nombreux zéros non significatifs et peut ne pas s'afficher clairement.</p>
            <ol><li>Clic droit sur la valeur p.</li>
            <li><b>Format de cellule</b>.</li>
            <li><b>Nombre</b>, puis <b>4</b> comme nombre de décimales, puis OK.</li></ol>
            ${tableau(['', 'Q9_OverallSatisfaction', 'Q10_RecommendationIntention', 'valeur p'], [['Q9_OverallSatisfaction', '1', '', ''], ['Q10_RecommendationIntention', '0,76908081', '1', '<b>0,0000</b>'], ['N', '180', '', '']])}
            <div class="regle">La valeur p est &lt; 0,001. Cela signifie que la corrélation entre les deux variables est <b>significative</b>.</div>
            <div class="piege"><b>Piège.</b> 0,0000 ne veut pas dire « corrélation nulle ». C'est la valeur p qui est presque nulle. Le r, lui, vaut 0,77.</div>` },
        { titre: 'Présenter une corrélation',
          texte: r`<div class="regle"><b>Important !</b> Lors de la présentation des résultats d'une corrélation, veillez à indiquer le <b>r de Pearson</b>, la <b>valeur p</b> et à <b>expliquer le résultat par une courte phrase</b>.</div>
            <p><b>Phrase modèle du cours :</b> « La corrélation entre les variables est positive, modérée et significative (r de Pearson = 0,77, p &lt; 0,001). Une augmentation de la satisfaction globale est associée à une augmentation de l'intention de recommander l'hôtel. »</p>
            <p>La phrase suit toujours le même plan : direction, force, significativité, les deux chiffres entre parenthèses, puis le sens concret.</p>`,
          visuel: { type: 'schema', forme: 'colonnes', items: [
            { nom: 'Ce que dit r', points: ['La direction (signe)', "La force (ampleur)", 'Exemple : 0,77, positive et modérée'] },
            { nom: 'Ce que dit la valeur p', points: ['Si le lien est statistiquement significatif', 'Seuil : 0,05', 'Exemple : p < 0,001, significatif'] },
          ] } },
        { titre: 'Deuxième exemple : petit-déjeuner et satisfaction globale',
          texte: r`<p>Le cours demande ensuite une corrélation entre <b>Q7 Satisfaction petit-déjeuner</b> et <b>Q9 Satisfaction globale</b>, avec deux rappels :</p>
            <ul><li>Calcule un <b>indice composite</b> pour la satisfaction du petit-déjeuner. Q7 comporte trois affirmations notées de 1 à 5 : on en fait la moyenne pour chaque répondant (séance 5).</li>
            <li>Assure-toi que les deux variables sont <b>adjacentes</b>.</li></ul>
            ${tableau(['', 'Q7_Breakfast_Sat', 'Q9_OverallSatisfaction', 'valeur p'], [['Q7_Breakfast_Sat', '1', '', ''], ['Q9_OverallSatisfaction', '<b>0,396381841</b>', '1', '0,0000'], ['n', '180', '', '']])}
            <p><b>Phrase du cours :</b> « La corrélation entre les variables est positive, modérée et significative (r de Pearson = 0,40, p &lt; 0,001). Une augmentation de la satisfaction concernant le petit-déjeuner est associée à une augmentation de la satisfaction globale. »</p>
            <p class="note">Attention : la diapositive écrit « modérée » pour $r = 0{,}40$, alors que l'échelle du cours range 0,40 dans « corrélation faible » (entre –0,6 et 0,6). Les deux diapositives ne s'accordent pas. Au partiel, cite la valeur de r et justifie ton adjectif avec l'échelle.</p>` },
        { titre: 'À toi',
          question: { enonce: r`Sur 220 clients : $r = 0{,}15$ et $p = 0{,}03$ entre l'âge et la satisfaction globale. Quelle phrase est correcte ?`,
            choix: [r`La corrélation est positive, faible et significative (r de Pearson = 0,15, p = 0,03)`, r`La corrélation n'est pas significative, car r est proche de 0`, r`La corrélation est positive, forte et significative, car p est inférieure à 0,05`], bonne: 0,
            pourquoi: [r`La force se lit sur r (0,15 : faible), la significativité sur p (0,03 < 0,05). On donne r, p et une courte phrase.`, r`C'est p, pas r, qui dit si la relation est significative : 0,03 < 0,05.`, r`p dit si la relation est significative, pas si elle est forte : r = 0,15 reste une corrélation faible.`] } },
      ],
      formules: [
        { titre: '=T.DIST.2T(ABS(r*SQRT((n-2)/(1-r^2)));n-2)', quand: "Formule Excel de la valeur p d'une corrélation. r : le r de Pearson. n : la taille de l'échantillon. Excel n'estime pas automatiquement cette valeur p.", mots: 'T.DIST.2T valeur p corrélation formule' },
        { titre: 'Présenter une corrélation', quand: "Indiquer le r de Pearson, la valeur p, et expliquer le résultat par une courte phrase.", mots: 'présenter corrélation r valeur p phrase' },
        { titre: 'Phrase modèle', quand: "« La corrélation entre les variables est positive, modérée et significative (r de Pearson = 0,77, p < 0,001). Une augmentation de la satisfaction globale est associée à une augmentation de l'intention de recommander l'hôtel. »", mots: 'phrase modèle corrélation interprétation' },
        { titre: 'Si la formule plante', quand: "Version linguistique d'Excel et paramètres régionaux : noms de fonctions, séparateurs (virgule ou point-virgule), configuration locale.", mots: 'erreur formule séparateur point-virgule' },
        { titre: 'Indice composite', quand: "Pour une échelle de Likert à plusieurs items (Q7 petit-déjeuner) : moyenne des items pour chaque répondant, à calculer avant la corrélation.", mots: 'indice composite likert items moyenne' },
      ],
      cartes: [
        { recto: r`Excel donne-t-il la valeur p d'une corrélation ?`, verso: r`Non, pas automatiquement. Il faut la calculer avec la formule =T.DIST.2T(ABS(r*SQRT((n-2)/(1-r^2)));n-2).` },
        { recto: r`Dans la formule de la valeur p, que sont r et n ?`, verso: r`r : le r de Pearson calculé précédemment. n : la taille de l'échantillon.` },
        { recto: r`Quels éléments indiquer pour présenter une corrélation ?`, verso: r`Le r de Pearson, la valeur p et une courte phrase qui explique le résultat.` },
        { recto: r`La formule renvoie une erreur. Cause la plus probable ?`, verso: r`La version linguistique d'Excel ou les paramètres régionaux : noms de fonctions, virgule ou point-virgule comme séparateur.` },
        { recto: r`Que faire avant de corréler Q7 (trois items) et Q9 ?`, verso: r`Calculer un indice composite pour Q7 et placer les deux variables dans des colonnes adjacentes.` },
        { recto: r`La valeur p affichée est 0,0000. Qu'écris-tu ?`, verso: r`p < 0,001 : la corrélation est significative.` },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'anova', nom: "L'ANOVA",
      etapes: [
        { titre: 'Des groupes ont-ils la même moyenne ?',
          texte: r`<p class="idee">Les clients fidèles sont-ils plus satisfaits que les nouveaux ? D'un côté des groupes (une catégorie), de l'autre une note (un nombre). On compare la moyenne des notes de chaque groupe.</p>
            <div class="regle">L'<b>ANOVA (Analyse de variance)</b> mesure la relation entre une <b>variable quantitative</b> et une <b>variable qualitative</b>. Elle <b>compare les moyennes</b> d'une variable numérique selon différentes valeurs d'une variable qualitative.</div>
            <p>Sa statistique clé se note <b>F</b>. Les rôles des deux variables sont fixés d'avance :</p>
            <div class="regle">La variable <b>indépendante</b> est toujours une variable <b>catégorielle</b>. La variable <b>dépendante</b> est toujours une variable <b>numérique</b>.</div>
            <p>Le cours ajoute : ce test permet d'inférer des relations causales entre les variables indépendantes (X) et les variables dépendantes (Y). Et un <b>test t</b> peut être effectué à la place d'une ANOVA lorsque la variable catégorielle n'a que <b>2 modalités</b>.</p>`,
          visuel: { type: 'schema', forme: 'colonnes', items: [
            { nom: 'Variable indépendante (X)', points: ['Toujours catégorielle (qualitative)', 'Elle définit les groupes', 'Exemple : Q3, nouveau client ou client fidèle'] },
            { nom: 'Variable dépendante (Y)', points: ['Toujours numérique (quantitative)', 'On compare sa moyenne entre les groupes', 'Exemple : Q9, satisfaction globale'] },
          ] } },
        { titre: 'Préparer les données : une colonne par groupe',
          texte: r`<p>Le cours veut examiner si la satisfaction globale (Q9) diffère entre les clients fidèles et les nouveaux visiteurs (Q3).</p>
            <div class="regle">Avant de comparer les groupes définis par la variable qualitative, nous devons <b>réorganiser les données</b> : une nouvelle feuille de calcul contenant les valeurs de la variable quantitative <b>séparément pour chaque catégorie</b> de la variable qualitative.</div>
            <div class="piege"><b>Important.</b> Les deux colonnes doivent être <b>adjacentes (côte à côte)</b> pour pouvoir exécuter l'ANOVA avec l'outil Analyse de données d'Excel.</div>`,
          visuel: { type: 'schema', forme: 'etapes', titre: 'Réorganiser les données', items: [
            { nom: 'Trier la base selon Q3', detail: "Sélectionne la colonne Q3_Previous staying, clique sur la flèche grise, puis sur « Croissant ». Cela trie cette colonne, ainsi que le reste de la base de données, selon la modalité de Q3." },
            { nom: 'Créer une nouvelle feuille', detail: 'Donne-lui un nom pertinent. Crée deux colonnes adjacentes intitulées « Nouveaux clients » et « Clients fidèles » : une colonne pour chaque catégorie de Q3.' },
            { nom: 'Copier les scores de Q9', detail: 'Les scores de satisfaction globale des clients avec Q3 = 0 (nouveaux clients) dans la première colonne, ceux des clients avec Q3 = 1 (clients fidèles) dans la seconde.' },
            { nom: "Exécuter l'ANOVA", detail: 'Pour comprendre si les nouveaux clients sont significativement plus ou moins satisfaits que les clients fidèles.' },
          ] } },
        { titre: "Lancer l'ANOVA dans Excel",
          texte: r`<ol><li>Clique sur <b>Données</b> dans le ruban, puis sur <b>Analyse de données</b>.</li>
            <li>Dans la nouvelle fenêtre, sélectionne <b>ANOVA : Facteur unique</b> (« Anova: Single Factor »).</li>
            <li>Dans <b>Plage d'entrée</b>, sélectionne toutes les cellules des deux colonnes, en commençant par la première cellule en haut (y compris les étiquettes de colonnes) jusqu'à inclure toutes les observations.</li>
            <li>Coche <b>Étiquettes en première ligne</b>, afin qu'Excel reconnaisse les en-têtes de colonnes comme des noms de groupes plutôt que des valeurs de données.</li>
            <li>Sous <b>Options de sortie</b>, sélectionne <b>Plage de sortie</b> et indique une cellule en haut de la feuille.</li></ol>
            <div class="piege"><b>Piège.</b> La liste d'Excel propose trois ANOVA. Celle du cours est la première, « Facteur unique » : un seul facteur, la variable qualitative.</div>` },
        { titre: 'Lire la sortie',
          texte: r`<p>Excel renvoie deux tableaux. Le premier, <b>RÉSUMÉ</b>, décrit chaque groupe.</p>
            ${tableau(['Groupes', 'Nombre', 'Somme', 'Moyenne', 'Variance'], [['Nouveau client', '110', '322', '<b>2,927</b>', '1,096'], ['Client fidèle', '70', '250', '<b>3,571</b>', '0,712']])}
            <p>Le second, <b>ANOVA</b>, donne le test.</p>
            ${tableau(['Source des variations', 'SCE', 'ddl', 'CM', 'F', 'Probabilité', 'F critique'], [['Entre Groupes', '17,75', '1', '17,75', '<b>18,744</b>', '<b>2,4905E-05</b>', '3,894'], ["À l'intérieur des groupes", '168,56', '178', '0,947', '', '', ''], ['Total', '186,31', '179', '', '', '', '']])}
            <div class="regle">Trois endroits à regarder : la colonne <b>Moyenne</b> (une par groupe), la colonne <b>F</b>, et la colonne <b>Probabilité</b>, qui est la <b>valeur p</b>.</div>
            <p>Comme pour la corrélation, la valeur p s'affiche mal (2,4905E-05). Clic droit, Format de cellule, Nombre, 4 décimales : elle devient <b>0,0000</b>, donc p &lt; 0,001.</p>
            <p class="note">Pour aller plus loin, hors diapositives : SCE = somme des carrés des écarts, ddl = degrés de liberté, CM = carré moyen. Le cours ne demande pas de les interpréter.</p>` },
        { titre: 'Interpréter et présenter',
          texte: r`<p><b>Interprétation du cours :</b> la valeur p est très faible (p &lt; 0,001), bien en dessous du seuil de signification conventionnel de 0,05. Il existe donc une <b>relation statistiquement significative</b> entre Q3 (expérience préalable) et Q9 (satisfaction globale). Les scores moyens de satisfaction des nouveaux clients et des clients fidèles diffèrent significativement, les clients fidèles rapportant des niveaux de satisfaction plus élevés.</p>
            <div class="regle">Lors de la présentation d'une ANOVA, vous devez indiquer la <b>valeur F</b>, la <b>valeur p</b> et les <b>moyennes de chaque modalité</b> de la variable qualitative.</div>
            <p><b>Phrase modèle :</b> « Nous avons trouvé une différence significative entre les deux groupes de clients (F = 18,74, p &lt; 0,001). Plus précisément, les clients fidèles sont significativement plus satisfaits (M = 3,57) que les nouveaux clients (M = 2,93). »</p>
            <p>Le plan de la phrase : verdict, puis (F, p) entre parenthèses, puis qui a la moyenne la plus haute, avec les deux moyennes.</p>` },
        { titre: "Quand ce n'est pas significatif : Q3 et Q1",
          texte: r`<p>Second exercice du cours : une ANOVA entre <b>Q3_Previous experience</b> et <b>Q1_length of staying</b> (durée du séjour, en nuits).</p>
            ${tableau(['Groupes', 'Nombre', 'Somme', 'Moyenne', 'Variance'], [['Nouveau client', '110', '438', '<b>3,982</b>', '3,504'], ['Client fidèle', '70', '254', '<b>3,629</b>', '3,338']])}
            <p>Dans le tableau ANOVA : <b>F = 1,5518</b> et <b>Probabilité = 0,2145</b>.</p>
            <div class="regle">La valeur p est supérieure au seuil de signification conventionnel de 0,05. Il n'existe <b>PAS</b> de relation statistiquement significative entre Q3 (expérience préalable) et Q1 (durée du séjour). Cela signifie que la durée du séjour à l'hôtel ne diffère pas entre les nouveaux clients et les clients fidèles.</div>
            <p>Deux formulations proposées par le cours :</p>
            <ul><li>« La relation entre Q3 “Expérience préalable” et Q1 “Durée du séjour” n'est pas statistiquement significative (F = 1,55, p &gt; 0,05). »</li>
            <li>« Les moyennes entre les nouveaux clients et les clients fidèles ne diffèrent pas significativement (F = 1,55, p &gt; 0,05). »</li></ul>
            <div class="piege"><b>Piège.</b> 3,98 et 3,63 ne sont pas identiques, mais l'écart n'est pas significatif. On ne dit donc pas que les nouveaux clients restent plus longtemps.</div>`,
          visuel: { type: 'schema', forme: 'colonnes', items: [
            { nom: 'Q3 et Q9 : significatif', points: ['M = 2,93 (nouveaux) et M = 3,57 (fidèles)', 'F = 18,74', 'p < 0,001', 'Les clients fidèles sont significativement plus satisfaits'] },
            { nom: 'Q3 et Q1 : non significatif', points: ['M = 3,98 (nouveaux) et M = 3,63 (fidèles)', 'F = 1,55', 'p = 0,2145, donc p > 0,05', 'La durée du séjour ne diffère pas entre les deux groupes'] },
          ] } },
        { titre: 'À toi',
          question: { enonce: r`ANOVA entre le motif du séjour (Q4, cinq groupes) et la satisfaction globale (Q9) : moyennes de 3,0 à 3,4 selon les groupes ; F = 1,12 ; Probabilité = 0,35. Que conclus-tu ?`,
            choix: [r`La satisfaction globale ne diffère pas significativement selon le motif du séjour`, r`Les clients du groupe à 3,4 sont significativement plus satisfaits que les autres`, r`La différence est significative, car F est supérieur à 1`], bonne: 0,
            pourquoi: [r`On lit la Probabilité : 0,35 > 0,05. On ne rejette pas l'hypothèse nulle.`, r`Les moyennes diffèrent dans l'échantillon, mais p = 0,35 : l'écart peut être dû au hasard.`, r`On ne compare pas F à 1 : c'est la Probabilité qu'on compare à 0,05.`] } },
      ],
      formules: [
        { titre: 'ANOVA (Analyse de variance)', quand: "Mesure la relation entre une variable quantitative et une variable qualitative. Compare les moyennes d'une variable numérique selon différentes valeurs d'une variable qualitative.", mots: 'anova analyse variance moyennes définition' },
        { titre: 'X et Y dans une ANOVA', quand: 'La variable indépendante (X) est toujours catégorielle. La variable dépendante (Y) est toujours numérique.', mots: 'anova indépendante catégorielle dépendante numérique' },
        { titre: 'Test t à la place de l\'ANOVA', quand: "Possible lorsque la variable catégorielle n'a que 2 modalités.", mots: 'test t deux modalités anova' },
        { titre: 'ANOVA dans Excel', quand: 'Une colonne par catégorie, colonnes adjacentes. Données, Analyse de données, ANOVA : Facteur unique. Plage d\'entrée avec les étiquettes, « Étiquettes en première ligne », Plage de sortie.', mots: 'excel anova facteur unique analyse de données' },
        { titre: 'Présenter une ANOVA', quand: 'Indiquer la valeur F, la valeur p et les moyennes de chaque modalité de la variable qualitative. Exemple : (F = 18,74, p < 0,001), M = 3,57 et M = 2,93.', mots: 'présenter anova F p moyennes' },
        { titre: 'Lire la sortie Excel', quand: 'Tableau RÉSUMÉ : colonne Moyenne de chaque groupe. Tableau ANOVA : colonne F et colonne Probabilité (la valeur p).', mots: 'sortie anova probabilité moyenne résumé' },
      ],
      cartes: [
        { recto: r`Que compare une ANOVA ?`, verso: r`Les moyennes d'une variable numérique selon différentes valeurs d'une variable qualitative.` },
        { recto: r`Que veut dire ANOVA ?`, verso: r`Analyse de variance.` },
        { recto: r`Dans une ANOVA, quelle variable est catégorielle ? Laquelle est numérique ?`, verso: r`L'indépendante (X) est toujours catégorielle, la dépendante (Y) toujours numérique.` },
        { recto: r`Quel outil Excel pour l'ANOVA du cours ?`, verso: r`Données, Analyse de données, « ANOVA : Facteur unique ».` },
        { recto: r`Que faut-il indiquer pour présenter une ANOVA ?`, verso: r`La valeur F, la valeur p et les moyennes de chaque modalité de la variable qualitative.` },
        { recto: r`Dans la sortie Excel de l'ANOVA, où lit-on la valeur p ?`, verso: r`Dans la colonne « Probabilité » du tableau ANOVA.` },
        { recto: r`D'après la diapositive sur l'ANOVA, que permet d'inférer ce test ?`, verso: r`Des relations causales entre les variables indépendantes (X) et les variables dépendantes (Y).` },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'resume', nom: 'Résumé : quel test, quand ?',
      etapes: [
        { titre: 'Le tableau à connaître par cœur',
          texte: r`<p class="idee">L'avant-dernière diapositive de contenu résume toute la séance en un tableau. Si tu ne retiens qu'une chose, c'est lui.</p>
            ${tableau(['Technique', 'Variables', 'Statistique clé', 'Outil Excel'], [
              ['Khi-deux', '2 qualitatives', 'χ²', '=CHISQ.TEST()'],
              ['Corrélation', '2 quantitatives', 'r', 'Analyse de données → Corrélation'],
              ['ANOVA', 'Y quantitative, X qualitative', 'F', 'Analyse de données → ANOVA : Facteur unique'],
            ], true)}
            <p class="note">La diapositive annonce « quatre techniques », mais son tableau n'en contient que trois. La quatrième est sans doute le test t, cité avec l'ANOVA.</p>`,
          visuel: { type: 'schema', forme: 'colonnes', items: [
            { nom: 'Khi-deux', points: ['2 qualitatives', 'Statistique clé : χ²', '=CHISQ.TEST()'] },
            { nom: 'Corrélation', points: ['2 quantitatives', 'Statistique clé : r', 'Analyse de données, Corrélation'] },
            { nom: 'ANOVA', points: ['Y quantitative, X qualitative', 'Statistique clé : F', 'Analyse de données, ANOVA : Facteur unique'] },
          ] } },
        { titre: 'Les points clés du cours',
          texte: r`<ul><li>L'analyse bivariée indique <b>si</b>, et <b>avec quelle intensité</b>, deux variables sont liées.</li>
            <li><b>Adaptez la technique au type de vos variables :</b> la corrélation pour deux variables quantitatives, l'ANOVA pour une variable quantitative et une qualitative, le Khi-deux pour deux variables qualitatives.</li>
            <li>L'<b>utilitaire d'analyse de données</b> d'Excel (onglet <b>Données</b>) permet d'exécuter directement la corrélation et l'ANOVA.</li>
            <li>Interprétez la <b>significativité statistique (valeur p)</b> conjointement avec la <b>taille de l'effet</b> (r, moyennes de groupe).</li>
            <li>N'oubliez pas de traiter les <b>échelles de Likert</b> comme des variables d'intervalle (= variables quantitatives).</li></ul>
            <p class="note">« Conjointement » : la valeur p dit <b>s'il y a</b> un lien, le r ou l'écart entre les moyennes dit <b>s'il est grand</b>. Un bon commentaire donne les deux.</p>` },
        { titre: 'Ce qu\'on écrit pour chaque test',
          texte: r`<p>Trois tests, trois façons de présenter. À chaque fois : le verdict (significatif ou non), les chiffres entre parenthèses, puis une phrase concrète.</p>`,
          visuel: { type: 'schema', forme: 'etapes', titre: 'Présenter un résultat', items: [
            { nom: 'Khi-deux', detail: 'La valeur p, puis des pourcentages plutôt que des fréquences brutes. « … une relation significative entre Q3 et Q5 (p < 0,001). 54,29 % des clients fidèles ont utilisé au moins un service supplémentaire. »' },
            { nom: 'Corrélation', detail: 'Le r de Pearson, la valeur p et une courte phrase. « La corrélation est positive, modérée et significative (r de Pearson = 0,77, p < 0,001). »' },
            { nom: 'ANOVA', detail: 'La valeur F, la valeur p et les moyennes de chaque modalité. « … (F = 18,74, p < 0,001). Les clients fidèles sont significativement plus satisfaits (M = 3,57) que les nouveaux clients (M = 2,93). »' },
            { nom: 'Si ce n\'est pas significatif', detail: '« La relation n\'est pas statistiquement significative (F = 1,55, p > 0,05). » On ne commente pas l\'écart comme s\'il était réel.' },
          ] } },
        { titre: "L'exercice du quiz 3 : le refuge pour animaux",
          texte: r`<p>Le travail individuel (Devoir 6) porte sur un autre questionnaire : l'<b>expérience d'adoption dans un refuge pour animaux</b> (L7_AdoptionExperience_Survey). Le quiz 3 portait sur ces analyses.</p>
            <p><b>Partie A, analyse univariée :</b> calculer le nombre de données manquantes et leur pourcentage, puis une analyse univariée sur Q5, Q10, Q11, Q15 et Q16 (indice composite).</p>
            <p><b>Partie B, analyse bivariée :</b> réaliser l'analyse appropriée pour six paires de variables, déterminer si la relation est significative ou non, et examiner les statistiques descriptives (moyennes, fréquences).</p>
            ${tableau(['Question', 'Réponse', 'Type'], [
              ['Q2 Genre', 'femme, homme, non-binaire, préfère ne pas répondre', 'qualitative'],
              ['Q5 Type d\'animal adopté', 'chien, chat, lapin, oiseau, petit mammifère', 'qualitative'],
              ['Q6 Nombre d\'animaux adoptés', '1, 2, 3, 4 ou plus', 'un nombre, donné en catégories'],
              ['Q7 Première adoption en refuge', 'oui / non', 'qualitative (2 modalités)'],
              ['Q10 Taille du logement', 'en m²', 'quantitative'],
              ['Q11 Taille du jardin', 'en m²', 'quantitative'],
              ['Q14 Satisfaction envers le refuge', '3 affirmations, de 1 à 7', 'Likert : quantitative (indice composite)'],
              ['Q15 Probabilité de recommander', '7 échelons, de très improbable à très probable', 'quantitative'],
              ['Q16 Intégration de l\'animal', '3 affirmations, de 1 à 7', 'Likert : quantitative (indice composite)'],
              ['Q17 Soutien futur au refuge', '2 affirmations, de 1 à 7', 'Likert : quantitative (indice composite)'],
            ], true)}` },
        { titre: 'Choisir l\'analyse, paire par paire',
          texte: r`<p>La méthode est toujours la même : type de la première variable, type de la seconde, puis le tableau « quel test, quand ? ».</p>
            <p class="note">Le corrigé du devoir n'est pas dans tes documents. Le raisonnement ci-dessous applique les règles du cours. Pour les deux paires avec Q6, la réponse dépend de la façon de traiter Q6 : vérifie avec ta copie du quiz 3.</p>`,
          visuel: { type: 'schema', forme: 'etapes', titre: 'Les six paires du devoir', items: [
            { nom: 'Q14 et Q15 : corrélation', detail: 'Satisfaction envers le refuge (indice composite des 3 affirmations) et probabilité de recommander : deux quantitatives. Même logique que Q9 et Q10 dans le cours.' },
            { nom: 'Q14 et Q17 : corrélation', detail: 'Deux échelles de Likert, donc deux indices composites à calculer d\'abord, puis une corrélation.' },
            { nom: 'Q2 et Q5 : Khi-deux', detail: 'Genre et type d\'animal adopté : deux qualitatives. Tableau croisé dynamique, fréquences attendues, CHISQ.TEST.' },
            { nom: 'Q7 et Q6', detail: 'Q7 est qualitative (oui / non). Si Q6 est traitée comme un nombre d\'animaux : ANOVA (Q7 en X, Q6 en Y). Si Q6 est traitée comme des catégories : Khi-deux.' },
            { nom: 'Q6 et Q10', detail: 'Q10 est quantitative (m²). Si Q6 est traitée comme un nombre : corrélation. Si Q6 est traitée comme des catégories : ANOVA.' },
            { nom: 'Q5 et Q11, chien ou chat seulement : ANOVA', detail: 'Type d\'animal (qualitative, X) et taille du jardin en m² (quantitative, Y). En ne gardant que chien et chat, il reste 2 modalités : d\'après le cours, un test t serait aussi possible.' },
          ] } },
        { titre: 'À toi',
          question: { enonce: r`Refuge : tu dois étudier la relation entre le genre (Q2) et le type d'animal adopté (Q5). Quelle analyse ?`,
            choix: [r`Un test du Khi-deux`, r`Une corrélation`, r`Une ANOVA`], bonne: 0,
            pourquoi: [r`Deux variables qualitatives : test du Khi-deux, avec =CHISQ.TEST().`,
              r`La corrélation demande deux variables quantitatives. Ni le genre ni le type d'animal ne sont des nombres.`,
              r`L'ANOVA demande une variable quantitative (Y) dont on compare les moyennes. Ici aucune des deux n'est quantitative.`] } },
      ],
      formules: [
        { titre: 'Khi-deux', quand: 'Variables : 2 qualitatives. Statistique clé : χ². Outil Excel : =CHISQ.TEST().', mots: 'résumé khi-deux quel test' },
        { titre: 'Corrélation', quand: 'Variables : 2 quantitatives. Statistique clé : r. Outil Excel : Analyse de données → Corrélation.', mots: 'résumé corrélation quel test' },
        { titre: 'ANOVA', quand: 'Variables : Y quantitative, X qualitative. Statistique clé : F. Outil Excel : Analyse de données → ANOVA : Facteur unique.', mots: 'résumé anova quel test' },
        { titre: 'Valeur p et taille de l\'effet', quand: "Interpréter la significativité statistique (valeur p) conjointement avec la taille de l'effet (r, moyennes de groupe).", mots: 'taille effet significativité' },
        { titre: 'Utilitaire d\'analyse de données', quand: "Dans Excel, onglet Données. Il exécute directement la corrélation et l'ANOVA (le Khi-deux passe par la fonction CHISQ.TEST).", mots: 'utilitaire analyse de données onglet données' },
      ],
      cartes: [
        { recto: r`Khi-deux : variables, statistique clé, outil Excel ?`, verso: r`2 qualitatives, χ², =CHISQ.TEST().` },
        { recto: r`Corrélation : variables, statistique clé, outil Excel ?`, verso: r`2 quantitatives, r, Analyse de données → Corrélation.` },
        { recto: r`ANOVA : variables, statistique clé, outil Excel ?`, verso: r`Y quantitative et X qualitative, F, Analyse de données → ANOVA : Facteur unique.` },
        { recto: r`Avec quoi interprète-t-on la valeur p « conjointement » ?`, verso: r`Avec la taille de l'effet : le r, ou les moyennes de groupe.` },
        { recto: r`Quels tests l'utilitaire d'analyse de données exécute-t-il directement ?`, verso: r`La corrélation et l'ANOVA (onglet Données).` },
        { recto: r`Refuge : que faire avant d'analyser Q14, mesurée par trois affirmations ?`, verso: r`Créer un indice composite : la moyenne des trois items pour chaque répondant.` },
      ],
    },
  ],
  questions: [
    /* ---------- L'analyse bivariée ---------- */
    { id: 'b1', notion: 'bivariee', enonce: r`Laquelle de ces questions demande une analyse bivariée ?`, choix: [r`Les clients fidèles restent-ils plus de nuits que les nouveaux clients ?`, r`Combien de nuits les clients restent-ils en moyenne ?`, r`Quelle part des clients a utilisé un service supplémentaire ?`], bonne: 0,
      pourquoi: [r`Deux variables mises en relation : l'expérience précédente (Q3) et la durée du séjour (Q1).`, r`Une seule variable (Q1), décrite par sa moyenne : univariée.`, r`Une seule variable (Q5), décrite par une proportion : univariée.`] },
    { id: 'b2', notion: 'bivariee', enonce: r`« L'âge des clients influence-t-il leur intention de recommander l'hôtel ? » Quelle est la variable dépendante, et quelle est l'indépendante ?`, choix: [r`Dépendante : l'intention de recommander ; indépendante : l'âge`, r`Dépendante : l'âge ; indépendante : l'intention de recommander`, r`Dépendante : l'âge, car c'est la question posée en premier`], bonne: 0,
      pourquoi: [r`On cherche à expliquer l'intention de recommander (dépendante) par l'âge (indépendante).`, r`L'âge sert à expliquer l'autre variable : c'est l'indépendante.`, r`L'ordre du questionnaire ne décide pas : la dépendante est celle dont on cherche à expliquer les résultats.`] },
    { id: 'b3', notion: 'bivariee', enonce: r`Juste après avoir préparé la base, tu lances un Khi-deux, sans avoir fait ni tableau de fréquences ni calcul de moyenne. Quelle étape as-tu sautée ?`, choix: [r`Les analyses univariées, qui décrivent la base avant de chercher des liens`, r`Aucune : les analyses bivariées suivent directement la préparation de la base`, r`La rédaction du rapport, qui précède les tests`], bonne: 0,
      pourquoi: [r`Ordre : préparer la base, univariées, bivariées (ou multivariées), rapport.`, r`Les univariées s'intercalent entre la préparation et les bivariées.`, r`Le rapport est la dernière étape.`] },
    { id: 'b4', notion: 'bivariee', enonce: r`« Les buveurs de Coca sont-ils plus jeunes que ceux de Pepsi ? » Répondre à cette question demande :`,
      choix: [r`une analyse bivariée, qui relie la marque choisie et l'âge`, r`une analyse univariée de l'âge des répondants`, r`un focus group avec des buveurs de soda`], bonne: 0,
      pourquoi: [r`La question croise deux variables (la marque et l'âge) : on cherche une relation entre elles.`, r`L'analyse univariée décrirait l'âge seul, sans le comparer entre les buveurs de Coca et de Pepsi.`, r`Le focus group est une technique qualitative. Ici on analyse des données d'enquête déjà collectées.`] },
    { id: 'b5', notion: 'bivariee', enonce: r`« La satisfaction globale dépend-elle à la fois du motif du séjour, de l'âge et du genre ? » Quel type d'analyse cette question demande-t-elle ?`, choix: [r`Une analyse multivariée : plusieurs variables à la fois`, r`Une analyse bivariée, puisque chaque variable est reliée à la satisfaction`, r`Trois analyses univariées`], bonne: 0,
      pourquoi: [r`« À la fois » : les liens entre plus de deux variables, c'est le multivarié.`, r`Une bivariée relie deux variables ; ici, on veut l'effet de trois variables ensemble.`, r`Une univariée décrit une variable sans chercher de lien.`] },
    { id: 'b6', notion: 'bivariee', enonce: r`Dans l'échantillon, les clients fidèles semblent plus satisfaits (3,57 contre 2,93). Pourquoi faut-il quand même un test ?`, choix: [r`Pour vérifier que cet écart n'est pas dû au hasard`, r`Pour savoir lequel des deux groupes est le plus satisfait`, r`Pour calculer la satisfaction moyenne de chaque groupe`], bonne: 0,
      pourquoi: [r`Le test d'hypothèse dit si la relation observée est statistiquement significative ou peut venir du hasard.`, r`On le voit déjà dans les moyennes ; la question est de savoir si l'écart est significatif.`, r`Les moyennes sont déjà calculées : le test vient ensuite.`] },
    { id: 'b7', notion: 'bivariee', enonce: r`Tu fais un Khi-deux entre Q3 et Q5, puis une ANOVA entre Q3 et Q9. Combien d'analyses bivariées as-tu réalisées ?`, choix: [r`Deux : chacune relie deux variables`, r`Une seule, puisque Q3 est commune aux deux`, r`Aucune : trois variables sont en jeu, c'est une analyse multivariée`], bonne: 0,
      pourquoi: [r`Chaque analyse relie deux variables : ce sont deux analyses bivariées.`, r`Une variable commune ne fusionne pas deux analyses distinctes.`, r`Le multivarié étudie plusieurs variables à la fois ; ici, chaque analyse n'en relie que deux.`] },
    { id: 'b8', notion: 'bivariee', enonce: r`« Le motif du séjour influence-t-il le recours aux services supplémentaires ? » Quelle est la variable indépendante ?`,
      choix: [r`Le recours aux services supplémentaires`, r`Le motif du séjour`, r`La valeur p du test`], bonne: 1,
      pourquoi: [r`C'est la variable dépendante : celle qu'on cherche à expliquer.`, r`Ses valeurs (affaires, loisirs…) servent à expliquer le recours aux services : c'est la variable indépendante (X).`, r`La valeur p est le résultat du test, pas une variable du questionnaire.`] },
    { id: 'b9', notion: 'bivariee', enonce: r`« Q3 : 110 nouveaux clients et 70 clients fidèles. » D'où vient cette information ?`, choix: [r`D'une analyse univariée de Q3`, r`D'un Khi-deux entre Q3 et Q5`, r`D'une ANOVA entre Q3 et Q9`], bonne: 0,
      pourquoi: [r`Compter les modalités d'une seule variable, c'est décrire : univarié.`, r`Le Khi-deux croise deux variables ; il donne une valeur p, pas la répartition d'une variable.`, r`L'ANOVA compare des moyennes entre groupes.`] },
    { id: 'bt1', notion: 'bivariee', trou: true, enonce: r`On cherche à expliquer les résultats observés pour la variable ___ à travers les valeurs de la variable ___.`,
      reponses: [['dépendante', 'variable dépendante', 'Y'], ['indépendante', 'variable indépendante', 'X']],
      pourquoi: r`La variable dépendante (Y) est celle qu'on explique, la variable indépendante (X) celle qui sert à expliquer.` },
    { id: 'bt2', notion: 'bivariee', trou: true, enonce: r`Une analyse qui cherche à comprendre les liens entre plusieurs variables (plus de deux) est une analyse ___.`,
      reponses: [['multivariée', 'multivariee', 'multivariées']],
      pourquoi: r`Bivariée : deux variables. Multivariée : plusieurs variables.` },
    { id: 'bt3', notion: 'bivariee', trou: true, enonce: r`Étapes de l'analyse des données : vérifier et préparer la base, réaliser des analyses ___, réaliser des analyses bivariées (ou multivariées), rédiger le rapport.`,
      reponses: [['univariées', 'univariée', 'de données univariées']],
      pourquoi: r`L'analyse univariée décrit chaque variable seule, avant de croiser les variables.` },
    { id: 'bt4', notion: 'bivariee', trou: true, enonce: r`L'analyse bivariée s'appuie sur le test d'___, pour s'assurer que les liens observés ne sont pas dus au ___.`,
      reponses: [['hypothèse', 'hypothèses'], ['hasard']],
      pourquoi: r`Le test d'hypothèse vérifie que les liens observés ne sont pas dus au hasard, mais sont statistiquement significatifs.` },
    { id: 'bo1', notion: 'bivariee', ouverte: true, enonce: r`Définissez l'analyse bivariée et expliquez la différence entre variable dépendante et variable indépendante. Donnez un exemple.`,
      modele: r`L'analyse bivariée consiste à rechercher des relations entre deux variables. On cherche à expliquer les résultats observés pour une variable, la variable dépendante (Y), à travers les valeurs d'une autre variable, la variable indépendante (X). Par exemple, on explique la satisfaction globale des clients d'un hôtel (dépendante) par le fait d'être un nouveau client ou un client fidèle (indépendante). Un test d'hypothèse permet de s'assurer que le lien observé n'est pas dû au hasard.`,
      attendu: [r`La définition : rechercher des <b>relations entre deux variables</b>.`, r`Variable <b>dépendante</b> : celle dont on explique les résultats.`, r`Variable <b>indépendante</b> : celle dont les valeurs servent à expliquer.`, r`Un exemple correct, avec les deux rôles bien attribués.`] },
    { id: 'bo2', notion: 'bivariee', ouverte: true, enonce: r`Citez dans l'ordre les étapes de l'analyse des données et dites à quoi sert chacune des deux étapes d'analyse.`,
      modele: r`On commence par vérifier et préparer la base de données (vérifier l'exhaustivité, traiter les réponses manquantes). On réalise ensuite des analyses univariées, qui permettent de décrire la base, de donner une première idée des résultats et de créer des tableaux et des graphiques. Puis viennent les analyses bivariées (ou multivariées), qui permettent de comprendre les liens entre deux ou plusieurs variables. Enfin, on rédige le rapport.`,
      attendu: [r`Les <b>quatre étapes dans l'ordre</b> : vérifier et préparer la base, univarié, bivarié (ou multivarié), rapport.`, r`Univarié : <b>décrire</b> la base, première idée des résultats, tableaux et graphiques.`, r`Bivarié : comprendre les <b>liens entre deux variables</b> (plusieurs pour le multivarié).`] },
    { id: 'bo3', notion: 'bivariee', ouverte: true, enonce: r`Une marque de soda veut savoir si ses buveurs sont plus jeunes que ceux de son concurrent. Expliquez pourquoi il s'agit d'une analyse bivariée et pourquoi un test est nécessaire.`,
      modele: r`La question relie deux variables : la marque choisie et l'âge des consommateurs. C'est donc une analyse bivariée, dont le but est de mieux cibler les segments. Comparer les âges dans l'échantillon ne suffit pas : un écart peut être dû au hasard. On utilise un test d'hypothèse pour s'assurer que le lien observé est statistiquement significatif.`,
      attendu: [r`Les <b>deux variables</b> : la marque choisie et l'âge.`, r`L'objectif marketing : <b>mieux cibler</b> les segments.`, r`Le rôle du test d'hypothèse : écarter le <b>hasard</b>, vérifier que le lien est <b>statistiquement significatif</b>.`] },

    /* ---------- Hypothèse et valeur p ---------- */
    { id: 'h1', notion: 'hypothese', enonce: r`H : « Les clients fidèles utilisent davantage les services supplémentaires. » Le Khi-deux donne p < 0,001. Que devient H ?`, choix: [r`Elle est soutenue : on rejette l'hypothèse nulle`, r`Elle est prouvée avec certitude, puisque p est presque nulle`, r`Elle est rejetée, puisque p est inférieure à 0,05`], bonne: 0,
      pourquoi: [r`p < 0,05 : on rejette H0 et on soutient l'hypothèse de recherche.`, r`Une hypothèse est une proposition non prouvée ; le test la soutient, il ne la démontre pas.`, r`C'est l'hypothèse nulle qu'on rejette quand p < 0,05, pas l'hypothèse de recherche.`] },
    { id: 'h2', notion: 'hypothese', enonce: r`Pour le lien entre le genre et la marque préférée, quelle est l'hypothèse nulle ?`, choix: [r`Le genre et la marque préférée sont indépendants`, r`Les femmes préfèrent plus souvent la marque A que les hommes`, r`Le genre et la marque préférée sont liés`], bonne: 0,
      pourquoi: [r`H0 : aucune relation, les variables sont indépendantes.`, r`C'est une hypothèse de recherche précise, pas l'hypothèse nulle.`, r`C'est l'hypothèse de recherche, que le test soutient si l'on rejette H0.`] },
    { id: 'h3', notion: 'hypothese', enonce: r`Un test donne $p = 0{,}03$. Que conclure ?`,
      choix: [r`Il n'existe aucune relation statistiquement significative`, r`La relation est significative dans 3 % des cas seulement`, r`Il existe une relation statistiquement significative entre les deux variables`], bonne: 2,
      pourquoi: [r`Ce serait le cas avec une valeur p supérieure à 0,05. Ici 0,03 est en dessous.`, r`La valeur p ne se lit pas comme une part des cas. On la compare au seuil de 0,05.`, r`0,03 est inférieur à 0,05 : relation statistiquement significative.`],
      correction: [[r`On compare la valeur p au seuil de 0,05.`, r`0{,}03 < 0{,}05`], [r`En dessous du seuil : relation statistiquement significative, on rejette l'hypothèse nulle.`, r``]] },
    { id: 'h4', notion: 'hypothese', enonce: r`Une étude médicale obtient p = 0,03. Peut-on lui appliquer la règle du cours ?`, choix: [r`Non : en médecine, le seuil est beaucoup plus bas que 0,05 ; 0,03 peut ne pas suffire`, r`Oui : 0,03 < 0,05 est significatif dans tous les domaines`, r`Non : en médecine, le seuil est plus haut, donc c'est encore plus significatif`], bonne: 0,
      pourquoi: [r`0,05 est la règle générale en sciences sociales ; dans le domaine médical, ce seuil est beaucoup plus bas.`, r`Le seuil de 0,05 vaut pour les sciences sociales, pas pour la médecine.`, r`C'est l'inverse : le seuil médical est plus bas, donc plus exigeant.`] },
    { id: 'h5', notion: 'hypothese', enonce: r`Un test donne p = 0,0400 (seuil de 0,05). Quelle phrase est correcte ?`, choix: [r`On rejette l'hypothèse nulle et on soutient l'hypothèse de recherche`, r`On ne rejette pas l'hypothèse nulle, car 0,04 est trop proche de 0,05`, r`On rejette l'hypothèse de recherche, car p est faible`], bonne: 0,
      pourquoi: [r`0,04 < 0,05 : la relation est statistiquement significative.`, r`La règle compare à 0,05, sans marge : 0,04 est en dessous.`, r`Une p faible fait rejeter H0, pas l'hypothèse de recherche.`] },
    { id: 'h6', notion: 'hypothese', enonce: r`Deux études trouvent le même écart de satisfaction entre deux groupes : la première avec p = 0,02, la seconde avec p = 0,30. Au seuil de 0,05, comment les lire ?`, choix: [r`Seule la première montre une relation significative`, r`Les deux montrent la même relation, puisque l'écart est identique`, r`La seconde est plus convaincante, car sa valeur p est plus élevée`], bonne: 0,
      pourquoi: [r`p = 0,02 < 0,05 : significatif. p = 0,30 > 0,05 : on ne rejette pas H0.`, r`Un même écart peut être significatif ou non : c'est la valeur p qui tranche.`, r`Plus p est petite, plus le résultat est significatif.`] },
    { id: 'h7', notion: 'hypothese', enonce: r`D'après le cours, le test d'hypothèse à utiliser varie selon :`,
      choix: [r`la nature de la variable`, r`le nombre de questions du questionnaire`, r`la valeur p que l'on souhaite obtenir`], bonne: 0,
      pourquoi: [r`Le test varie selon la nature de la variable : qualitative ou quantitative.`, r`La longueur du questionnaire ne joue pas. Ce qui compte, c'est le type des deux variables croisées.`, r`On ne choisit pas un test en fonction du résultat espéré : la valeur p est ce que le test produit.`] },
    { id: 'h8', notion: 'hypothese', gen: () => {
      const p = tirer([0.001, 0.004, 0.01, 0.02, 0.03, 0.04, 0.06, 0.08, 0.1, 0.21, 0.35, 0.7]), sig = p < 0.05;
      return { enonce: r`Un test statistique donne une valeur p de $${fr(p, 3)}$. Au seuil habituel de 0,05, que conclus-tu ?`,
        choix: [r`Il existe une relation statistiquement significative entre les deux variables`, r`Il n'existe aucune relation statistiquement significative entre les deux variables`, r`On ne peut rien conclure sans connaître la moyenne des deux variables`], bonne: sig ? 0 : 1,
        pourquoi: [sig ? r`La valeur p est inférieure à 0,05 : la relation est statistiquement significative.` : r`Il faudrait une valeur p inférieure à 0,05. Ici elle est au-dessus du seuil.`,
          sig ? r`Ce serait le cas avec une valeur p supérieure à 0,05. Ici elle est en dessous du seuil.` : r`La valeur p est supérieure à 0,05 : on ne rejette pas l'hypothèse nulle.`,
          r`La valeur p suffit pour dire si la relation est significative : on la compare à 0,05.`],
        correction: [[r`On passe en pourcentages pour comparer : 0,05 = 5 %.`, r`${fr(p, 3)} = ${fr(p * 100, 1)}\,\%`], [sig ? r`C'est en dessous de 5 % : relation statistiquement significative.` : r`C'est au-dessus de 5 % : aucune relation statistiquement significative.`, r`${fr(p, 3)} ${sig ? '<' : '>'} 0{,}05`]] };
    } },
    { id: 'h9', notion: 'hypothese', enonce: r`Le Khi-deux entre l'expérience précédente et le motif du séjour donne $p = 0{,}6963$. Quelle phrase est correcte ?`,
      choix: [r`Nous rejetons l'hypothèse nulle : les deux variables sont liées`, r`Nous ne rejetons pas l'hypothèse nulle : aucune relation statistiquement significative`, r`La relation est forte, car la valeur p est proche de 1`], bonne: 1,
      pourquoi: [r`On rejette l'hypothèse nulle seulement si la valeur p est inférieure à 0,05.`, r`0,6963 est supérieur à 0,05. C'est la formulation du cours : nous ne rejetons pas l'hypothèse nulle.`, r`La valeur p ne mesure pas la force d'une relation. Une grande valeur p signale l'absence de relation significative.`] },
    { id: 'h10', notion: 'hypothese', enonce: r`Excel affiche une valeur p de 0,0000 (4 décimales), que l'on note $p < 0{,}001$. Le résultat est-il significatif ?`,
      choix: [r`Oui, car 0,001 est bien en dessous du seuil de 0,05`, r`Non, car une valeur aussi petite est négligeable`, r`Non, car la valeur p doit dépasser 0,05 pour être significative`], bonne: 0,
      pourquoi: [r`0,001 = 0,1 %, bien en dessous de 5 %. Plus la valeur p est petite, plus le lien est significatif.`, r`C'est le piège : une petite valeur p n'est pas « négligeable », elle signale au contraire un lien très significatif.`, r`C'est l'inverse : la relation est significative quand la valeur p est inférieure à 0,05.`] },
    { id: 'h11', notion: 'hypothese', enonce: r`Laquelle de ces propositions est une hypothèse de recherche (H) ?`,
      choix: [r`« Il n'existe aucune relation entre le genre et la marque préférée »`, r`« Les clients fidèles sont plus satisfaits que les nouveaux clients »`, r`« La valeur critique est fixée à 0,05 »`], bonne: 1,
      pourquoi: [r`C'est une hypothèse nulle : elle affirme qu'il n'existe aucune relation.`, r`Elle prédit une relation entre deux variables (l'expérience précédente et la satisfaction) : c'est une hypothèse de recherche.`, r`C'est une convention de seuil, pas une proposition sur une relation entre deux variables.`] },
    { id: 'ht1', notion: 'hypothese', trou: true, enonce: r`L'hypothèse ___ affirme qu'il n'existe aucune relation entre les variables.`,
      reponses: [['nulle', 'H0', 'hypothèse nulle']],
      pourquoi: r`L'hypothèse nulle (H₀) s'oppose à l'hypothèse de recherche (H), qui prédit une relation.` },
    { id: 'ht2', notion: 'hypothese', trou: true, enonce: r`En sciences sociales, la valeur critique est fixée par convention à p = ___.`,
      reponses: [['0,05', '0.05', '5 %', '5', '5 pour cent']],
      pourquoi: r`0,05, soit 5 %. Dans le domaine médical, ce seuil est beaucoup plus bas.` },
    { id: 'ht3', notion: 'hypothese', trou: true, enonce: r`L'hypothèse nulle suppose que les variables sont ___ et que toute différence ou association observée est due au ___.`,
      reponses: [['indépendantes', 'indépendante'], ['hasard']],
      pourquoi: r`Hypothèse nulle : aucune relation, variables indépendantes, écarts dus au hasard.` },
    { id: 'ht4', notion: 'hypothese', trou: true, enonce: r`Lorsque la valeur p est inférieure à 0,05, la relation entre les deux variables est statistiquement ___.`,
      reponses: [['significative', 'significatif']],
      pourquoi: r`Valeur p inférieure à 0,05 : relation statistiquement significative entre les deux variables étudiées.` },
    { id: 'ho1', notion: 'hypothese', ouverte: true, enonce: r`Quelle différence y a-t-il entre l'hypothèse de recherche (H) et l'hypothèse nulle (H₀) ? Quel est le rôle des tests statistiques ?`,
      modele: r`L'hypothèse de recherche (H) est une proposition non prouvée qui prédit qu'une relation existe entre deux variables. L'hypothèse nulle (H₀) affirme au contraire qu'aucune relation n'existe : les variables sont indépendantes et toute différence observée est due au hasard. Les tests statistiques servent à déterminer s'il existe suffisamment de preuves pour rejeter l'hypothèse nulle et soutenir l'hypothèse de recherche.`,
      attendu: [r`H : <b>une relation existe</b> entre les variables.`, r`H₀ : <b>aucune relation</b>, variables <b>indépendantes</b>, écarts dus au <b>hasard</b>.`, r`Rôle des tests : dire s'il y a assez de preuves pour <b>rejeter H₀</b> et soutenir H.`] },
    { id: 'ho2', notion: 'hypothese', ouverte: true, enonce: r`Un analyste obtient $p = 0{,}02$ pour une première paire de variables et $p = 0{,}10$ pour une seconde. Interprétez les deux résultats.`,
      modele: r`Pour la première paire, la valeur p (0,02) est inférieure au seuil de 0,05 : il existe une relation statistiquement significative entre les deux variables, et on rejette l'hypothèse nulle. Pour la seconde, la valeur p (0,10) est supérieure à 0,05 : il n'existe aucune relation statistiquement significative. On ne rejette pas l'hypothèse nulle : la variation d'une variable n'est pas significativement associée à la variation de l'autre.`,
      attendu: [r`La comparaison au <b>seuil de 0,05</b> dans les deux cas.`, r`$p = 0{,}02$ : relation <b>statistiquement significative</b>, on rejette H₀.`, r`$p = 0{,}10$ : <b>aucune relation statistiquement significative</b>, on ne rejette pas H₀.`] },
    { id: 'ho3', notion: 'hypothese', ouverte: true, enonce: r`Expliquez ce qu'est la valeur p et comment on l'utilise pour valider un test d'hypothèse.`,
      modele: r`La procédure de validation d'un test consiste à comparer une valeur calculée avec une valeur critique, la valeur p. En sciences sociales, la valeur critique est fixée à 0,05 (5 %) ; dans le domaine médical, le seuil est beaucoup plus bas. Lorsque la valeur p est inférieure à 0,05, on peut dire qu'il existe une relation entre les deux variables : elle n'est pas due au hasard. Lorsqu'elle est supérieure, il n'existe aucune relation statistiquement significative.`,
      attendu: [r`On <b>compare</b> la valeur p à une valeur critique.`, r`Le seuil : <b>0,05</b> en sciences sociales (plus bas en médecine).`, r`En dessous : relation <b>significative</b>. Au-dessus : <b>aucune</b> relation significative.`] },
    { id: 'dur-h1', notion: 'hypothese', enonce: r`Deux tests : A donne p = 0,049, B donne p = 0,051. Au seuil de 0,05, quelles conclusions ?`, choix: [r`A est significatif, B ne l'est pas`, r`Les deux sont significatifs : ils arrondissent tous deux à 0,05`, r`Aucun n'est significatif : il faut p < 0,001`], bonne: 0,
      pourquoi: [r`0,049 < 0,05 : significatif. 0,051 > 0,05 : on ne rejette pas H0.`, r`On compare la valeur exacte au seuil, sans arrondir.`, r`p < 0,001 est une façon d'écrire une très petite valeur p, pas le seuil : le seuil est 0,05.`] },
    { id: 'dur-h2', notion: 'hypothese', enonce: r`Un test donne p = 0,03. Un camarade écrit : « il y a 97 % de chances que la relation existe ». D'après le cours, que faut-il écrire ?`, choix: [r`« La valeur p est inférieure à 0,05 : la relation est statistiquement significative. »`, r`« La relation entre les deux variables se vérifie dans 97 % des cas. »`, r`« La relation entre les deux variables se vérifie dans 3 % des cas seulement. »`], bonne: 0,
      pourquoi: [r`C'est la phrase du cours : on compare p à 0,05, sans la traduire en pourcentage de chances.`, r`La valeur p ne se lit pas comme une part des cas.`, r`Même erreur, dans l'autre sens : p se compare seulement au seuil de 0,05.`] },

    /* ---------- Quel test pour quelles variables ---------- */
    { id: 'c1', notion: 'choix', enonce: r`Hôtel : niveau d'études (Q13 : lycée, licence, master, MBA, doctorat) et motif du séjour (Q4). Quel test ?`, choix: [r`Un Khi-deux : deux variables qualitatives, même si Q13 est ordonnée`, r`Une corrélation : Q13 se code de 1 à 5 dans l'ordre`, r`Une ANOVA : Q4 a cinq modalités`], bonne: 0,
      pourquoi: [r`Q13 est qualitative ordinale, Q4 qualitative nominale : deux qualitatives, Khi-deux.`, r`Des codes ordonnés ne rendent pas Q13 quantitative.`, r`L'ANOVA demande une variable quantitative (Y) ; il n'y en a pas ici.`] },
    { id: 'c2', notion: 'choix', enonce: r`Hôtel : nombre de personnes (Q2) et durée du séjour en nuits (Q1). Quelle analyse ?`, choix: [r`Une corrélation`, r`Un Khi-deux, car ce sont de petits nombres entiers`, r`Une ANOVA, car Q2 ne prend que quelques valeurs`], bonne: 0,
      pourquoi: [r`Deux variables quantitatives (des nombres de personnes et de nuits) : corrélation.`, r`Des petits nombres restent des quantités : le Khi-deux est réservé aux qualitatives.`, r`L'ANOVA demande une variable qualitative ; Q2 est un nombre de personnes.`] },
    { id: 'c3', notion: 'choix', enonce: r`Hôtel : services supplémentaires (Q5, oui / non) et âge (Q11, en années). Quels tests le cours permet-il ?`, choix: [r`Une ANOVA ou un test t, puisque Q5 n'a que deux modalités`, r`Un test t seulement : l'ANOVA exige plus de deux groupes`, r`Une corrélation, puisque Q5 est codée 0 ou 1`], bonne: 0,
      pourquoi: [r`Quali-quanti : ANOVA ou test t. Avec deux modalités, le test t est possible ; l'ANOVA aussi (le cours en fait une sur Q3, à deux groupes).`, r`L'ANOVA peut aussi être utilisée quand il y a plus de 2 modalités : « aussi », pas « seulement ».`, r`Les codes 0 / 1 sont des étiquettes : Q5 reste qualitative.`] },
    { id: 'c4', notion: 'choix', enonce: r`Hôtel : tu croises le motif du séjour (Q4 : affaires, loisirs, visite familiale, événement spécial, autre) et la durée du séjour en nuits (Q1). Quel test ?`,
      choix: [r`Une ANOVA`, r`Un test t`, r`Un test du Khi-deux`], bonne: 0,
      pourquoi: [r`Une qualitative (Q4) et une quantitative (Q1) : ANOVA, qui accepte plus de deux modalités.`, r`Le test t exige une variable qualitative à deux modalités seulement. Q4 en a cinq.`, r`Le Khi-deux demande deux variables qualitatives. Le nombre de nuits est quantitatif.`] },
    { id: 'c5', notion: 'choix', enonce: r`Dans ce cours, une échelle de Likert (de 1 « Pas du tout d'accord » à 5 « Tout à fait d'accord ») est traitée comme :`,
      choix: [r`une variable nominale, donc qualitative`, r`une variable d'intervalle, donc quantitative`, r`une variable qu'on ne peut pas utiliser dans un test`], bonne: 1,
      pourquoi: [r`Les réponses sont des mots, mais le cours demande de ne pas la traiter comme une variable qualitative.`, r`« N'oubliez pas de traiter les échelles de Likert comme des variables d'intervalle (= variables quantitatives). »`, r`Au contraire : les échelles de Likert servent dans les corrélations et les ANOVA du cours.`] },
    { id: 'c6', notion: 'choix', enonce: r`Dans la base de l'hôtel, Q3 vaut 0 (client pour la première fois) ou 1 (client fidèle). Q3 est :`,
      choix: [r`quantitative, car elle contient des nombres`, r`une échelle de Likert`, r`qualitative : les nombres ne sont que des étiquettes`], bonne: 2,
      pourquoi: [r`0 et 1 sont des codes pour deux catégories. Leur moyenne n'aurait pas de sens.`, r`Une échelle de Likert mesure un degré d'accord sur plusieurs échelons. Q3 est une question à deux réponses.`, r`Les nombres servent d'étiquettes aux deux modalités : c'est une variable qualitative.`] },
    { id: 'c7', notion: 'choix', enonce: r`Hôtel : genre (Q12) et utilisation de services supplémentaires (Q5, oui / non). Quel test ?`,
      choix: [r`Un test du Khi-deux`, r`Une ANOVA`, r`Une corrélation`], bonne: 0,
      pourquoi: [r`Deux variables qualitatives : Khi-deux.`, r`L'ANOVA a besoin d'une variable quantitative dont on compare les moyennes.`, r`La corrélation a besoin de deux variables quantitatives.`] },
    { id: 'c8', notion: 'choix', enonce: r`Hôtel : âge en années (Q11) et durée du séjour en nuits (Q1). Quelle analyse ?`,
      choix: [r`Une ANOVA`, r`Une corrélation`, r`Un test du Khi-deux`], bonne: 1,
      pourquoi: [r`L'ANOVA demande une variable qualitative pour former les groupes. Ici les deux sont des nombres.`, r`Deux variables quantitatives : coefficient de corrélation r.`, r`Le Khi-deux concerne deux variables qualitatives.`] },
    { id: 'c9', notion: 'choix', enonce: r`Hôtel : genre (Q12, quatre modalités) et satisfaction globale (Q9, de 1 à 5). Quel test ?`,
      choix: [r`Un test t`, r`Une corrélation`, r`Une ANOVA`], bonne: 2,
      pourquoi: [r`Le test t n'est possible qu'avec deux modalités. Q12 en a quatre.`, r`Le genre n'est pas une variable quantitative.`, r`Une qualitative à plus de deux modalités et une quantitative : ANOVA.`] },
    { id: 'c10', notion: 'choix', enonce: r`Avant de choisir un test statistique, que faut-il faire en premier ?`,
      choix: [r`Identifier le type des variables (qualitatives ou quantitatives)`, r`Calculer la valeur p de chaque paire de variables`, r`Rédiger la phrase d'interprétation du résultat`], bonne: 0,
      pourquoi: [r`C'est la consigne du cours : identifier le type des variables afin de choisir et d'effectuer le test approprié.`, r`La valeur p est le résultat du test : il faut d'abord avoir choisi le bon.`, r`L'interprétation vient tout à la fin, une fois la valeur p obtenue.`] },
    { id: 'c11', notion: 'choix', enonce: r`Hôtel : satisfaction globale (Q9, de 1 à 5) et intention de recommandation (Q10, de 1 à 5). Quelle analyse le cours réalise-t-il ?`,
      choix: [r`Un test du Khi-deux, car les réponses sont des catégories`, r`Une corrélation, car les deux échelles sont traitées comme quantitatives`, r`Une ANOVA, car il y a cinq modalités`], bonne: 1,
      pourquoi: [r`Ces échelles sont traitées comme des variables d'intervalle, pas comme des catégories.`, r`Le cours calcule le r de Pearson entre Q9 et Q10 (r = 0,77).`, r`L'ANOVA suppose une variable qualitative. Ici les deux sont traitées comme quantitatives.`] },
    { id: 'ct1', notion: 'choix', trou: true, enonce: r`Situation « quali-quali » (deux variables qualitatives) : test du ___.`,
      reponses: [['Khi-deux', 'khi deux', 'khi2', 'chi-deux', 'chi deux', 'chi carré', 'khi carré', 'chi2', 'khi 2', 'chi 2']],
      pourquoi: r`Deux variables qualitatives : test du Khi-deux.` },
    { id: 'ct2', notion: 'choix', trou: true, enonce: r`Le test t ne peut être utilisé que lorsque la variable qualitative n'a que ___ modalités.`,
      reponses: [['deux', '2']],
      pourquoi: r`Test t : deux modalités seulement. L'ANOVA peut aussi être utilisée avec plus de 2 modalités.` },
    { id: 'ct3', notion: 'choix', trou: true, enonce: r`Situation « quant-quant » (deux variables quantitatives) : coefficient de ___.`,
      reponses: [['corrélation', 'corrélation r', 'corrélation de Pearson']],
      pourquoi: r`Deux variables quantitatives : coefficient de corrélation r.` },
    { id: 'ct4', notion: 'choix', trou: true, enonce: r`Une variable qualitative à cinq modalités et une variable quantitative : on utilise une ___.`,
      reponses: [['ANOVA', 'analyse de variance']],
      pourquoi: r`Quali-quant : ANOVA ou test t. Avec plus de deux modalités, seule l'ANOVA convient.` },
    { id: 'co1', notion: 'choix', ouverte: true, enonce: r`Présentez les trois situations d'analyse bivariée selon la nature des variables, avec le test associé à chacune.`,
      modele: r`Si les deux variables sont qualitatives (quali-quali), on utilise le test du Khi-deux. Si les deux variables sont quantitatives (quant-quant), on calcule le coefficient de corrélation r. Si l'une est qualitative et l'autre quantitative (quali-quant), on utilise une ANOVA ou un test t. Le test t ne peut être utilisé que lorsque la variable qualitative n'a que deux modalités, alors que l'ANOVA peut aussi l'être lorsqu'elle en a plus de deux.`,
      attendu: [r`Quali-quali : <b>Khi-deux</b>.`, r`Quant-quant : <b>coefficient de corrélation r</b>.`, r`Quali-quant : <b>ANOVA ou test t</b>.`, r`La condition du test t : <b>deux modalités</b> seulement.`] },
    { id: 'co2', notion: 'choix', ouverte: true, enonce: r`Un hôtel veut savoir si la satisfaction globale de ses clients (échelle de 1 à 5) dépend du motif du séjour (affaires, loisirs, visite familiale, événement spécial, autre). Quelle analyse recommandez-vous, et pourquoi ?`,
      modele: r`Je recommande une ANOVA. Le motif du séjour est une variable qualitative à cinq modalités : c'est la variable indépendante. La satisfaction globale est mesurée sur une échelle traitée comme une variable d'intervalle, donc quantitative : c'est la variable dépendante. L'ANOVA compare les moyennes de satisfaction entre les cinq motifs. Un test t est exclu, car il exige une variable qualitative à deux modalités seulement.`,
      attendu: [r`Le choix : <b>ANOVA</b>.`, r`Le type des variables : motif <b>qualitatif</b>, satisfaction traitée comme <b>quantitative</b> (échelle d'intervalle).`, r`Le <b>test t est exclu</b> : plus de deux modalités.`, r`L'ANOVA <b>compare les moyennes</b> entre les groupes.`] },

    /* ---------- Le test du Khi-deux ---------- */
    { id: 'k1', notion: 'khideux', enonce: r`Pourquoi ne fait-on pas de Khi-deux entre l'âge en années (Q11) et la durée du séjour en nuits (Q1) ?`, choix: [r`Le Khi-deux porte sur deux variables qualitatives ; deux quantitatives demandent une corrélation`, r`On peut, à condition de mettre les âges en lignes et les nuits en colonnes`, r`Le Khi-deux exige exactement deux modalités par variable`], bonne: 0,
      pourquoi: [r`Le Khi-deux teste l'association entre deux variables qualitatives.`, r`Le tableau serait possible à construire, mais le test ne convient pas à deux variables quantitatives.`, r`Le cours fait un Khi-deux entre Q3 et Q4, qui a cinq modalités.`] },
    { id: 'k2', notion: 'khideux', enonce: r`Que compare le test du Khi-deux ?`,
      choix: [r`Les moyennes de chaque groupe entre elles`, r`Les fréquences observées aux fréquences attendues`, r`Le r de Pearson à la valeur p du test`], bonne: 1,
      pourquoi: [r`Comparer des moyennes, c'est l'ANOVA. Avec deux variables qualitatives, il n'y a pas de moyenne.`, r`Il compare ce qu'on a compté à ce qu'on aurait compté sans aucun lien entre les deux variables.`, r`Le r de Pearson appartient à la corrélation, pas au Khi-deux.`] },
    { id: 'k3', notion: 'khideux', enonce: r`Tableau croisé du cours (genre × marque préférée). Que représente la case qui contient 45 ?`, choix: [r`Le nombre de femmes qui préfèrent la marque A`, r`Le pourcentage de femmes qui préfèrent la marque A`, r`La fréquence attendue de la case « Femmes, marque A »`], bonne: 0,
      pourquoi: [r`Un tableau de contingence contient des effectifs : 45 personnes à la fois femmes et préférant A.`, r`Le tableau donne des effectifs ; 45 sur 70 femmes ferait 64,29 %.`, r`La fréquence attendue de cette case est 70 × 65 ÷ 130 = 35, pas 45.`] },
    { id: 'k4', notion: 'khideux', enonce: r`Hôtel : 70 clients fidèles, 58 clients ont utilisé un service, 180 clients au total. Quel calcul donne la fréquence attendue de la case « Client fidèle, Oui » ?`, choix: [r`70 × 58 ÷ 180`, r`(70 + 58) ÷ 2`, r`38 ÷ 180`], bonne: 0,
      pourquoi: [r`Total de ligne × total de colonne ÷ total général.`, r`On ne fait pas la moyenne des deux totaux : on les multiplie, puis on divise par le total général.`, r`38 est la fréquence observée de la case ; divisée par 180, elle donne une part du total, pas une fréquence attendue.`] },
    { id: 'k5', notion: 'khideux', enonce: r`Tableau du cours : 70 femmes, 65 personnes préfèrent la marque A, 130 répondants au total. Fréquence attendue de la case « Femmes, marque A » ?`,
      choix: [r`45`, r`35`, r`67,5`], bonne: 1,
      pourquoi: [r`45 est la fréquence observée (celle du tableau), pas la fréquence attendue.`, r`$70 \times 65 \div 130 = 35$.`, r`C'est la moyenne de 70 et 65. La formule multiplie les deux totaux, puis divise par le total général.`],
      correction: [[r`Total de la ligne « Femmes » × total de la colonne « marque A ».`, r`70 \times 65`], [r`On divise par le total général. 65 est la moitié de 130, donc on prend la moitié de 70.`, r`\dfrac{70 \times 65}{130} = \dfrac{70}{2} = 35`]] },
    { id: 'k6', notion: 'khideux', gen: () => {
      let L, C;
      do { L = tirer([20, 30, 40, 50, 60, 70]); C = tirer([20, 30, 40, 50, 60, 70]); } while (L === C);
      const att = L * C / 100, moy = (L + C) / 2;
      return { enonce: r`Dans un tableau croisé de 100 répondants, le total de la ligne vaut ${L} et le total de la colonne vaut ${C}. Quelle est la fréquence attendue de la case située à leur croisement ?`,
        choix: [`${att}`, `${moy}`, `${C}`], bonne: 0,
        pourquoi: [r`Total de ligne × total de colonne ÷ total général : $${L} \times ${C} \div 100 = ${att}$.`, r`C'est la moyenne des deux totaux. La formule les multiplie, puis divise par le total général.`, r`C'est le total de la colonne, recopié tel quel (ou le produit divisé par le total de ligne). On divise par le total général, 100.`],
        correction: [[r`On multiplie le total de la ligne par le total de la colonne.`, r`${L} \times ${C} = ${fr(L * C)}`], [r`On divise par le total général (diviser par 100 : on enlève deux zéros).`, r`\dfrac{${fr(L * C)}}{100} = ${att}`]] };
    } },
    { id: 'k7', notion: 'khideux', enonce: r`Hôtel : on observe 90 nouveaux clients sans service supplémentaire, alors que la fréquence attendue est 74,56. Que montre cet écart ?`,
      choix: [r`Plus de nouveaux clients sans service que sous l'hypothèse d'indépendance`, r`Une erreur de calcul dans le tableau croisé dynamique`, r`74,56 % des nouveaux clients n'ont utilisé aucun service`], bonne: 0,
      pourquoi: [r`La fréquence attendue est ce qu'on aurait compté sans lien entre les variables. On en observe davantage.`, r`Un écart entre observé et attendu n'est pas une erreur : c'est justement ce que le test mesure.`, r`74,56 est un nombre de personnes (une fréquence attendue), pas un pourcentage.`] },
    { id: 'k8', notion: 'khideux', enonce: r`Les fréquences attendues sont :`,
      choix: [r`les effectifs réellement comptés dans la base de données`, r`les pourcentages en ligne du tableau croisé`, r`les effectifs qu'on obtiendrait si les deux variables étaient indépendantes`], bonne: 2,
      pourquoi: [r`Ce sont les fréquences observées.`, r`Les pourcentages servent à présenter le résultat. Les fréquences attendues sont des effectifs calculés à partir des totaux.`, r`Elles se calculent avec les totaux : total de ligne × total de colonne ÷ total général.`] },
    { id: 'k9', notion: 'khideux', enonce: r`Tableau du cours : 130 répondants, dont 70 femmes ; 65 préfèrent la marque A, et 45 femmes préfèrent A. Combien d'hommes préfèrent la marque B ?`, choix: ['40', '25', '30'], bonne: 0,
      pourquoi: [r`Hommes : 130 − 70 = 60. Hommes préférant A : 65 − 45 = 20. Hommes préférant B : 60 − 20 = 40.`, r`25, ce sont les femmes qui préfèrent B (70 − 45).`, r`30 est la fréquence attendue de la case « Hommes, B » (60 × 65 ÷ 130), pas l'effectif observé.`],
      correction: [[r`Nombre d'hommes.`, r`130 - 70 = 60`], [r`Hommes qui préfèrent A.`, r`65 - 45 = 20`], [r`Hommes qui préfèrent B.`, r`60 - 20 = 40`]] },
    { id: 'k10', notion: 'khideux', enonce: r`Quelle question se traite avec un test du Khi-deux ?`,
      choix: [r`La préférence de produit est-elle associée au genre ?`, r`La satisfaction augmente-t-elle avec l'âge ?`, r`La durée moyenne du séjour diffère-t-elle selon le motif ?`], bonne: 0,
      pourquoi: [r`Préférence de produit et genre sont deux variables qualitatives : c'est l'exemple du cours.`, r`Satisfaction et âge sont deux variables quantitatives : corrélation.`, r`Une moyenne comparée entre des groupes : ANOVA.`] },
    { id: 'k11', notion: 'khideux', enonce: r`Si les fréquences observées étaient presque égales aux fréquences attendues dans toutes les cases, cela suggérerait que :`,
      choix: [r`les deux variables sont fortement liées`, r`les deux variables sont indépendantes`, r`le tableau croisé est mal construit`], bonne: 1,
      pourquoi: [r`Un lien fort se traduit au contraire par de gros écarts entre observé et attendu.`, r`Les fréquences attendues sont celles de l'indépendance : si on observe la même chose, rien n'indique un lien.`, r`Un tableau peut être tout à fait correct et montrer qu'il n'y a pas de lien.`] },
    { id: 'kt1', notion: 'khideux', trou: true, enonce: r`Le test du Khi-deux compare les fréquences ___ aux fréquences ___ si les variables étaient indépendantes.`,
      reponses: [['observées', 'observée', 'réelles'], ['attendues', 'attendue', 'théoriques']],
      pourquoi: r`Observées : ce qu'on a compté. Attendues : ce qu'on aurait compté si les variables étaient indépendantes.` },
    { id: 'kt2', notion: 'khideux', trou: true, enonce: r`Pour un Khi-deux, les données sont organisées dans un tableau de ___ (tableau croisé).`,
      reponses: [['contingence']],
      pourquoi: r`Tableau de contingence, ou tableau croisé : une variable en lignes, l'autre en colonnes.` },
    { id: 'kt3', notion: 'khideux', trou: true, enonce: r`Fréquence attendue = total de ligne × total de colonne ÷ total ___.`,
      reponses: [['général', 'general', 'grand total']],
      pourquoi: r`Expected = Row Total × Column Total / Grand Total.` },
    { id: 'kt4', notion: 'khideux', trou: true, enonce: r`Tableau du cours : 60 hommes, 65 personnes préfèrent la marque A, 130 répondants. Fréquence attendue de la case « Hommes, marque A » : ___.`,
      reponses: [['30', 'trente']],
      pourquoi: r`60 × 65 ÷ 130 = 30 (65 est la moitié de 130, donc la moitié de 60).` },
    { id: 'kt5', notion: 'khideux', trou: true, enonce: r`Le test du Khi-deux s'applique à deux variables ___.`,
      reponses: [['qualitatives', 'qualitative', 'catégorielles']],
      pourquoi: r`Khi-deux : association entre deux variables qualitatives.` },
    { id: 'ko1', notion: 'khideux', ouverte: true, enonce: r`Expliquez le principe du test du Khi-deux : dans quel cas l'utilise-t-on, que compare-t-il et comment les données sont-elles organisées ?`,
      modele: r`Le test du Khi-deux teste s'il existe une association significative entre deux variables qualitatives. Les données sont organisées dans un tableau de contingence (tableau croisé), avec une variable en lignes et l'autre en colonnes. Le test compare les fréquences observées aux fréquences attendues si les variables étaient indépendantes. La fréquence attendue d'une case vaut le total de sa ligne multiplié par le total de sa colonne, divisé par le total général.`,
      attendu: [r`Deux variables <b>qualitatives</b>.`, r`Le <b>tableau de contingence</b> (tableau croisé).`, r`La comparaison <b>fréquences observées / fréquences attendues</b> sous indépendance.`, r`La formule de la fréquence attendue.`] },
    { id: 'ko2', notion: 'khideux', ouverte: true, enonce: r`Tableau du cours : 70 femmes (45 préfèrent A, 25 préfèrent B) et 60 hommes (20 préfèrent A, 40 préfèrent B), soit 65 personnes pour A, 65 pour B et 130 répondants. Calculez la fréquence attendue de la case « Hommes, marque B » et commentez l'écart avec la fréquence observée.`,
      modele: r`La fréquence attendue vaut total de ligne × total de colonne ÷ total général, soit 60 × 65 ÷ 130 = 30. On observe 40 hommes préférant la marque B, contre 30 attendus si le genre et la préférence étaient indépendants. Les hommes préfèrent donc la marque B plus souvent que prévu, ce qui suggère une association entre le genre et la préférence. Seule la valeur p du test du Khi-deux permet de dire si cette association est statistiquement significative.`,
      attendu: [r`La <b>formule</b> et le calcul : $60 \times 65 \div 130 = 30$.`, r`La comparaison : <b>40 observés</b> contre <b>30 attendus</b>.`, r`Le sens de l'écart : les hommes préfèrent B plus souvent que sous indépendance.`, r`La prudence : il faut la <b>valeur p</b> pour conclure.`] },

    /* ---------- Khi-deux : Excel et interprétation ---------- */
    { id: 'e1', notion: 'khiexcel', enonce: r`Dans quel ordre réalise-t-on un test du Khi-deux sur Excel ?`,
      choix: [r`Tableau des fréquences observées, fréquences attendues, puis CHISQ.TEST`, r`CHISQ.TEST, fréquences attendues, puis tableau des fréquences observées`, r`Fréquences attendues, tableau des fréquences observées, puis CHISQ.TEST`], bonne: 0,
      pourquoi: [r`Les trois étapes du cours, dans cet ordre.`, r`CHISQ.TEST a besoin des deux tableaux : il ne peut venir qu'à la fin.`, r`Les fréquences attendues se calculent à partir des fréquences observées : il faut d'abord le tableau observé.`] },
    { id: 'e2', notion: 'khiexcel', enonce: r`Quelle fonction Excel calcule la valeur p du test du Khi-deux ?`,
      choix: [r`T.DIST.2T`, r`CHISQ.TEST`, r`ANOVA : Facteur unique`], bonne: 1,
      pourquoi: [r`T.DIST.2T sert à calculer la valeur p d'une corrélation.`, r`=CHISQ.TEST(plage réelle ; plage attendue) renvoie la valeur p.`, r`C'est l'outil de l'utilitaire d'analyse pour comparer des moyennes, pas pour le Khi-deux.`] },
    { id: 'e3', notion: 'khiexcel', enonce: r`Avec quel outil Excel crée-t-on le tableau des fréquences observées ?`,
      choix: [r`L'utilitaire Analyse de données`, r`La fonction CHISQ.TEST`, r`Un tableau croisé dynamique (PivotTable)`], bonne: 2,
      pourquoi: [r`L'utilitaire d'analyse sert à la corrélation et à l'ANOVA.`, r`CHISQ.TEST calcule la valeur p, une fois les deux tableaux prêts.`, r`Insert, puis PivotTable : la même fonction que celle utilisée lors du cours précédent.`] },
    { id: 'e4', notion: 'khiexcel', enonce: r`Dans le tableau croisé dynamique, quel calcul sélectionne-t-on pour le champ de valeur ?`,
      choix: [r`COUNT (Nombre)`, r`Sum (Somme)`, r`Average (Moyenne)`], bonne: 0,
      pourquoi: [r`On veut le nombre de répondants dans chaque case : COUNT.`, r`La somme additionnerait les codes 0 et 1, ce qui ne donne pas un nombre de personnes.`, r`La moyenne d'une variable qualitative codée n'a pas de sens.`] },
    { id: 'e5', notion: 'khiexcel', enonce: r`Dans CHISQ.TEST, que met-on dans « Plage réelle » ?`,
      choix: [r`Les fréquences du tableau Fréquence attendue`, r`Les fréquences du tableau Fréquence observée`, r`Les totaux de lignes et de colonnes`], bonne: 1,
      pourquoi: [r`Elles vont dans « Plage attendue ».`, r`Plage réelle : les fréquences observées. Plage attendue : les fréquences attendues.`, r`Dans l'exemple du cours, les plages ne contiennent que les cases du milieu, sans les totaux.`] },
    { id: 'e6', notion: 'khiexcel', enonce: r`Excel affiche la valeur p sous la forme 4,35123E-07. Que fais-tu ?`,
      choix: [r`Je recommence le calcul : c'est un message d'erreur`, r`Je conclus que la valeur p vaut 4,35, donc qu'il n'y a pas de relation`, r`Clic droit, Format de cellule, Nombre, 4 décimales, puis j'écris p < 0,001`], bonne: 2,
      pourquoi: [r`Ce n'est pas une erreur : c'est la notation scientifique d'un nombre très petit.`, r`« E-07 » décale la virgule de 7 rangs vers la gauche : le nombre vaut 0,000000435, pas 4,35.`, r`C'est la manipulation du cours. La cellule affiche 0,0000 et on note p < 0,001.`] },
    { id: 'e7', notion: 'khiexcel', enonce: r`Khi-deux entre Q3 (séjours précédents) et Q5 (services supplémentaires) : p < 0,001. Quelle interprétation est correcte ?`,
      choix: [r`L'utilisation de services supplémentaires diffère significativement entre les nouveaux clients et les clients fidèles`, r`Les nouveaux clients et les clients fidèles utilisent les services dans les mêmes proportions`, r`Moins de 0,1 % des clients ont utilisé un service supplémentaire`], bonne: 0,
      pourquoi: [r`La valeur p est bien en dessous de 0,05 : relation statistiquement significative entre Q3 et Q5.`, r`Ce serait la conclusion d'un test non significatif (valeur p supérieure à 0,05).`, r`La valeur p n'est pas un pourcentage de clients. D'après le tableau, 32,22 % des clients ont utilisé un service.`] },
    { id: 'e8', notion: 'khiexcel', enonce: r`Nouveaux clients : 20 utilisateurs de services sur 110. Clients fidèles : 38 sur 70. Pourquoi présenter des pourcentages dans le rapport ?`, choix: [r`Les groupes n'ont pas la même taille : les pourcentages se comparent`, r`CHISQ.TEST ne fonctionne qu'avec des pourcentages`, r`Pour ne pas révéler la taille des groupes, jugée confidentielle`], bonne: 0,
      pourquoi: [r`Les pourcentages facilitent l'interprétation et la comparaison entre les groupes.`, r`CHISQ.TEST s'applique aux fréquences observées et attendues, pas aux pourcentages.`, r`Rien de confidentiel : c'est une question de lisibilité.`] },
    { id: 'e9', notion: 'khiexcel', enonce: r`Khi-deux entre Q3 (séjours précédents) et Q4 (motif du séjour) : p = 0,6963. Que conclure ?`,
      choix: [r`Les nouveaux clients viennent significativement plus souvent pour affaires`, r`Il existe une relation significative, car 0,6963 est supérieur à 0,05`, r`Nouveaux et fidèles ne diffèrent pas significativement quant au motif du séjour`], bonne: 2,
      pourquoi: [r`Sans relation significative, on ne commente pas de différence entre les groupes.`, r`C'est l'inverse : la relation est significative quand la valeur p est inférieure à 0,05.`, r`Valeur p supérieure à 0,05 : nous ne rejetons pas l'hypothèse nulle.`] },
    { id: 'e10', notion: 'khiexcel', enonce: r`Tableau en pourcentages du cours : « Client pour la première fois, Non » = 81,82 %. Quelle phrase est correcte ?`,
      choix: [r`81,82 % des clients qui n'ont utilisé aucun service sont des nouveaux clients`, r`81,82 % des nouveaux clients n'ont utilisé aucun service supplémentaire`, r`81,82 % de tous les clients sont des nouveaux clients sans service`], bonne: 1,
      pourquoi: [r`Ce serait un pourcentage en colonne (90 sur 122, soit 73,77 %).`, r`Chaque ligne fait 100 % : 90 nouveaux clients sur 110, soit 81,82 %.`, r`Ce serait un pourcentage du total général (90 sur 180, soit 50 %).`] },
    { id: 'e11', notion: 'khiexcel', enonce: r`Après avoir créé le tableau croisé dynamique des fréquences observées, comment prépare-t-on le tableau « Fréquence attendue » ?`,
      choix: [r`On copie le tableau et on le colle comme valeurs, puis on applique la formule à chaque case`, r`On relance un second tableau croisé dynamique avec l'option « Average »`, r`On laisse CHISQ.TEST le créer automatiquement`], bonne: 0,
      pourquoi: [r`Copier, coller comme valeurs, nommer « Fréquence attendue », puis total de ligne × total de colonne ÷ total général dans chaque case.`, r`La moyenne ne donne pas les fréquences attendues : il faut la formule des totaux.`, r`CHISQ.TEST a besoin que la plage attendue existe déjà : il ne la calcule pas.`] },
    { id: 'e12', notion: 'khiexcel', enonce: r`Que renvoie la fonction CHISQ.TEST ?`,
      choix: [r`Le tableau des fréquences attendues`, r`Le coefficient de corrélation`, r`La valeur p du test du Khi-deux`], bonne: 2,
      pourquoi: [r`Les fréquences attendues se calculent avant, case par case.`, r`Le coefficient de corrélation vient de l'outil Corrélation, pour deux variables quantitatives.`, r`Troisième étape du cours : calculer la valeur p à l'aide de CHISQ.TEST.`] },
    { id: 'et1', notion: 'khiexcel', trou: true, enonce: r`Dans Excel, la valeur p du test du Khi-deux se calcule avec la fonction ___.`,
      reponses: [['CHISQ.TEST', 'CHISQTEST', 'CHISQ TEST', '=CHISQ.TEST()']],
      pourquoi: r`=CHISQ.TEST(plage réelle ; plage attendue).` },
    { id: 'et2', notion: 'khiexcel', trou: true, enonce: r`Le tableau des fréquences observées se construit à l'aide d'un tableau croisé ___.`,
      reponses: [['dynamique']],
      pourquoi: r`Tableau croisé dynamique (PivotTable), via Insert.` },
    { id: 'et3', notion: 'khiexcel', trou: true, enonce: r`Dans un rapport, il est généralement préférable de présenter des ___ plutôt que des fréquences brutes.`,
      reponses: [['pourcentages', 'pourcentage']],
      pourquoi: r`Les pourcentages facilitent l'interprétation et la comparaison entre les groupes.` },
    { id: 'et4', notion: 'khiexcel', trou: true, enonce: r`Dans CHISQ.TEST, la « Plage réelle » contient les fréquences ___.`,
      reponses: [['observées', 'observée']],
      pourquoi: r`Plage réelle : tableau Fréquence observée. Plage attendue : tableau Fréquence attendue.` },
    { id: 'et5', notion: 'khiexcel', trou: true, enonce: r`Une valeur p de 0,6963 est supérieure à 0,05 : nous ne ___ pas l'hypothèse nulle.`,
      reponses: [['rejetons', 'rejette', 'rejeter', 'rejetons donc']],
      pourquoi: r`Formulation du cours : « Nous ne rejetons donc pas l'hypothèse nulle. »` },
    { id: 'eo1', notion: 'khiexcel', ouverte: true, enonce: r`Décrivez les étapes à suivre pour réaliser un test du Khi-deux dans Excel.`,
      modele: r`On crée d'abord un tableau des fréquences observées à l'aide d'un tableau croisé dynamique (une variable en lignes et en valeurs, l'autre en colonnes, avec le calcul COUNT). On calcule ensuite les fréquences attendues à partir des fréquences observées, en appliquant à chaque case la formule total de ligne × total de colonne ÷ total général. Enfin, on calcule la valeur p avec la fonction CHISQ.TEST, en indiquant la plage des fréquences observées et celle des fréquences attendues. Si la valeur p s'affiche en notation scientifique, on règle le format de la cellule sur 4 décimales.`,
      attendu: [r`Étape 1 : <b>tableau des fréquences observées</b> avec un tableau croisé dynamique.`, r`Étape 2 : <b>fréquences attendues</b> (total de ligne × total de colonne ÷ total général).`, r`Étape 3 : valeur p avec <b>CHISQ.TEST</b> (plage réelle, plage attendue).`, r`Le bon <b>ordre</b> des trois étapes.`] },
    { id: 'eo2', notion: 'khiexcel', ouverte: true, enonce: r`Un test du Khi-deux entre « client pour la première fois / client fidèle » et « a utilisé un service supplémentaire : non / oui » donne p < 0,001. En ligne : 81,82 % des nouveaux clients ont répondu non ; 54,29 % des clients fidèles ont répondu oui. Rédigez l'interprétation.`,
      modele: r`Le test du Khi-deux révèle une relation statistiquement significative entre les séjours précédents et l'utilisation de services supplémentaires (p < 0,001), la valeur p étant bien inférieure au seuil de 0,05. L'utilisation de services supplémentaires diffère donc significativement entre les nouveaux clients et les clients fidèles. Plus précisément, la plupart des nouveaux clients (81,82 %) n'ont utilisé aucun service supplémentaire, alors qu'environ la moitié des clients fidèles (54,29 %) en ont utilisé au moins un.`,
      attendu: [r`Le verdict : relation <b>statistiquement significative</b>, avec <b>p &lt; 0,001</b> cité.`, r`La comparaison au <b>seuil de 0,05</b>.`, r`La description avec les <b>pourcentages</b> des deux groupes.`, r`Le sens : les clients fidèles utilisent davantage les services.`] },
    { id: 'eo3', notion: 'khiexcel', ouverte: true, enonce: r`Un test du Khi-deux entre l'expérience précédente (nouveau client ou client fidèle) et le motif du séjour donne p = 0,6963. Interprétez ce résultat.`,
      modele: r`La valeur p (0,6963) est supérieure au seuil de signification de 0,05. Il n'existe donc aucune relation statistiquement significative entre les deux variables. Nous ne rejetons pas l'hypothèse nulle et concluons que les nouveaux clients et les clients fidèles ne diffèrent pas significativement quant au motif de leur séjour.`,
      attendu: [r`La comparaison : valeur p <b>supérieure à 0,05</b>.`, r`<b>Aucune relation</b> statistiquement significative.`, r`« Nous <b>ne rejetons pas</b> l'hypothèse nulle. »`, r`La conclusion concrète : nouveaux clients et clients fidèles <b>ne diffèrent pas significativement</b> quant au motif du séjour.`] },
    { id: 'dur-e1', notion: 'khiexcel', enonce: r`Tableau en pourcentages en ligne du cours : la case « Total général, Oui » affiche 32,22 %. Que représente-t-elle ?`, choix: [r`La part de l'ensemble des 180 clients qui ont utilisé un service supplémentaire`, r`La part des clients fidèles qui ont utilisé un service supplémentaire`, r`La moyenne des deux pourcentages de la colonne « Oui » (18,18 % et 54,29 %)`], bonne: 0,
      pourquoi: [r`58 utilisateurs sur 180 clients : 32,22 %. La ligne « Total général » porte sur tout l'échantillon.`, r`Pour les clients fidèles, c'est 54,29 %.`, r`La moyenne simple ferait 36,24 % : les deux groupes n'ont pas la même taille, on ne fait pas la moyenne des pourcentages.`] },
    { id: 'dur-e2', notion: 'khiexcel', enonce: r`Hôtel : parmi les 70 clients fidèles, 32 n'ont utilisé aucun service ; la colonne « Non » compte 122 clients sur 180. Que doit afficher la case « Client fidèle, Non » dans le tableau en pourcentages en ligne ?`, choix: ['45,71 %', '26,23 %', '17,78 %'], bonne: 0,
      pourquoi: [r`En ligne, la base est la ligne : 32 ÷ 70 = 45,71 %.`, r`32 ÷ 122 = 26,23 % : c'est un pourcentage en colonne (parmi ceux qui n'ont pas utilisé de service).`, r`32 ÷ 180 = 17,78 % : c'est un pourcentage du total général.`] },

    /* ---------- La corrélation et le r de Pearson ---------- */
    { id: 'r1', notion: 'correlation', enonce: r`Q9 et Q10 : $r = 0{,}77$. Que mesure ce nombre ?`, choix: [r`La force et la direction de la relation linéaire entre les deux variables`, r`La part des clients satisfaits qui recommandent l'hôtel`, r`La probabilité que la relation soit due au hasard`], bonne: 0,
      pourquoi: [r`C'est la définition du r de Pearson.`, r`r n'est pas un pourcentage de clients.`, r`Dire si la relation peut être due au hasard, c'est le rôle de la valeur p (qu'Excel ne donne pas avec r), pas celui de r.`] },
    { id: 'r2', notion: 'correlation', enonce: r`Excel renvoie $r = 1{,}24$ pour une corrélation. Que conclure ?`, choix: [r`C'est impossible : r est toujours compris entre –1 et +1`, r`La corrélation est positive et très forte`, r`La corrélation est significative, car r dépasse 1`], bonne: 0,
      pourquoi: [r`Le r de Pearson est toujours compris entre –1 et +1.`, r`Au-delà de 1, ce n'est pas « très fort » : ce n'est pas un r.`, r`La significativité se lit sur la valeur p, et r ne peut pas dépasser 1.`] },
    { id: 'r3', notion: 'correlation', enonce: r`Que signifie $r = 0$ ?`,
      choix: [r`Une corrélation positive parfaite entre les deux variables`, r`Un résultat statistiquement significatif au seuil de 0,05`, r`Aucune relation linéaire entre les deux variables`], bonne: 2,
      pourquoi: [r`La corrélation positive parfaite correspond à $r = +1$.`, r`La significativité se lit sur la valeur p, pas sur r.`, r`C'est ce que dit le cours pour $r = 0$.`] },
    { id: 'r4', notion: 'correlation', enonce: r`Dans le coefficient r, qu'indique le signe (+ ou –) ?`,
      choix: [r`La direction de la relation`, r`La force de la relation`, r`La significativité de la relation`], bonne: 0,
      pourquoi: [r`Le signe indique la direction ; l'ampleur de la valeur indique la force.`, r`La force se lit sur l'ampleur de la valeur (proche de 1 ou de –1 : forte).`, r`La significativité se lit sur la valeur p.`] },
    { id: 'r5', notion: 'correlation', enonce: r`Avec l'échelle du cours, comment qualifier $r = 0{,}70$ ?`,
      choix: [r`Positive forte`, r`Positive modérée`, r`Corrélation faible`], bonne: 1,
      pourquoi: [r`« Forte » commence à 0,8.`, r`0,70 est entre 0,6 et 0,8 : positive modérée.`, r`« Faible » s'arrête à 0,6.`] },
    { id: 'r6', notion: 'correlation', enonce: r`Avec l'échelle du cours, comment qualifier $r = 0{,}20$ ?`,
      choix: [r`Positive modérée`, r`Négative faible`, r`Corrélation faible`], bonne: 2,
      pourquoi: [r`« Modérée » commence à 0,6.`, r`0,20 est positif : il n'y a rien de négatif ici.`, r`0,20 est proche de 0, dans la zone –0,6 à 0,6 : corrélation faible.`] },
    { id: 'r7', notion: 'correlation', enonce: r`Laquelle de ces trois corrélations est la plus forte ?`,
      choix: [r`$r = -0{,}90$`, r`$r = 0{,}70$`, r`$r = 0{,}30$`], bonne: 0,
      pourquoi: [r`La force se lit sur l'ampleur, sans le signe : 0,90 est la plus proche de 1.`, r`0,70 est modérée : moins proche de 1 que 0,90.`, r`0,30 est proche de 0 : c'est la plus faible des trois.`] },
    { id: 'r8', notion: 'correlation', enonce: r`Où trouve-t-on l'outil Corrélation dans Excel ?`,
      choix: [r`Insert, puis PivotTable (tableau croisé dynamique)`, r`Ruban Données, Analyse de données, Corrélation`, r`Bouton fx, puis fonction CHISQ.TEST`], bonne: 1,
      pourquoi: [r`C'est le chemin du tableau croisé dynamique, utilisé pour le Khi-deux.`, r`Analyse de données depuis le ruban Données, puis Corrélation.`, r`CHISQ.TEST calcule la valeur p du Khi-deux.`] },
    { id: 'r9', notion: 'correlation', enonce: r`Avant de lancer la corrélation dans Excel, les deux variables doivent :`,
      choix: [r`être triées par ordre croissant`, r`être transformées en pourcentages`, r`se trouver dans des colonnes adjacentes`], bonne: 2,
      pourquoi: [r`Le tri sert à préparer l'ANOVA, pas la corrélation.`, r`On garde les valeurs brutes : aucun passage en pourcentages.`, r`Si elles ne sont pas côte à côte, on copie et on colle l'une des variables à côté de l'autre.`] },
    { id: 'r10', notion: 'correlation', enonce: r`Nuage de points : quand le prix augmente, la quantité achetée baisse, et les points sont très proches d'une droite. Quel r est le plus plausible ?`, choix: [r`$r = -0{,}90$`, r`$r = 0{,}90$`, r`$r = -0{,}30$`], bonne: 0,
      pourquoi: [r`Sens opposé : signe moins. Points très proches d'une droite : forte (entre 0,8 et 1 en valeur absolue).`, r`Le signe + voudrait dire que les deux variables augmentent ensemble.`, r`–0,30 est une corrélation faible : les points seraient très dispersés.`] },
    { id: 'r11', notion: 'correlation', gen: () => {
      const signe = tirer([1, -1]), a = tirer([0.95, 0.9, 0.85, 0.75, 0.7, 0.65, 0.25, 0.2, 0.15, 0.1]), val = signe * a;
      const dir = signe > 0 ? 'positive' : 'négative', inv = signe > 0 ? 'négative' : 'positive';
      const cas = a > 0.8 ? 0 : a > 0.6 ? 1 : 2;
      const choix = [[`Corrélation ${dir} forte`, `Corrélation ${dir} modérée`, `Corrélation ${inv} forte`], [`Corrélation ${dir} modérée`, `Corrélation ${dir} forte`, `Corrélation faible`], [`Corrélation faible`, `Corrélation ${dir} modérée`, `Corrélation ${dir} forte`]][cas];
      const pourquoi = [
        [r`L'ampleur est entre 0,8 et 1 : forte. Le signe donne la direction : ${dir}.`, r`« Modérée » va de 0,6 à 0,8. Ici l'ampleur dépasse 0,8.`, r`La force est juste, mais le signe est mal lu : la corrélation est ${dir}.`],
        [r`L'ampleur est entre 0,6 et 0,8 : modérée. Le signe donne la direction : ${dir}.`, r`« Forte » commence à 0,8.`, r`« Faible » s'arrête à 0,6 en ampleur.`],
        [r`L'ampleur est proche de 0, dans la zone de –0,6 à 0,6 : corrélation faible.`, r`« Modérée » commence à 0,6 en ampleur.`, r`« Forte » commence à 0,8 en ampleur.`],
      ][cas];
      return { enonce: r`Avec l'échelle du cours, comment qualifier $r = ${fr(val, 2, true)}$ ?`, choix, bonne: 0, pourquoi,
        correction: [[r`Le signe donne la direction.`, r`r ${signe > 0 ? '>' : '<'} 0 \;\Rightarrow\; \text{${dir}}`], [r`L'ampleur (la valeur sans le signe) donne la force : de 0,8 à 1 forte, de 0,6 à 0,8 modérée, en dessous de 0,6 faible.`, r`${fr(a, 2, true)}`]] };
    } },
    { id: 'r12', notion: 'correlation', enonce: r`Excel renvoie 0,76908081 entre Q9 (satisfaction globale) et Q10 (intention de recommandation). Quelle lecture est correcte ?`,
      choix: [r`76,9 % des clients satisfaits recommandent l'hôtel`, r`Plus la satisfaction est élevée, plus l'intention de recommander l'est`, r`La relation est significative, car 0,77 est supérieur à 0,05`], bonne: 1,
      pourquoi: [r`r n'est pas un pourcentage de clients : c'est un coefficient entre –1 et +1.`, r`Corrélation positive et modérée : les deux variables varient dans le même sens.`, r`C'est la valeur p qu'on compare à 0,05, pas le r. La significativité reste à tester.`] },
    { id: 'rt1', notion: 'correlation', trou: true, enonce: r`Le coefficient de corrélation s'appelle le r de ___.`,
      reponses: [['Pearson']],
      pourquoi: r`La corrélation est exprimée par le coefficient de corrélation, le r de Pearson.` },
    { id: 'rt2', notion: 'correlation', trou: true, enonce: r`Le signe de r indique la ___ de la relation ; l'ampleur de la valeur indique sa ___.`,
      reponses: [['direction', 'sens'], ['force', 'intensité']],
      pourquoi: r`Le signe (+ / –) indique la direction ; l'ampleur de la valeur indique la force.` },
    { id: 'rt3', notion: 'correlation', trou: true, enonce: r`La corrélation mesure la relation linéaire entre deux variables ___.`,
      reponses: [['quantitatives', 'quantitative', 'numériques']],
      pourquoi: r`Corrélation : deux variables quantitatives.` },
    { id: 'rt4', notion: 'correlation', trou: true, enonce: r`r = ___ signifie qu'il n'y a aucune relation linéaire entre les deux variables.`,
      reponses: [['0', 'zéro']],
      pourquoi: r`r = 0 : aucune relation linéaire, les deux variables sont indépendantes.` },
    { id: 'rt5', notion: 'correlation', trou: true, enonce: r`Échelle du cours : r = 0,90 est une corrélation positive ___ ; r = 0,70 est une corrélation positive ___.`,
      reponses: [['forte'], ['modérée', 'moderee']],
      pourquoi: r`De 0,8 à 1 : forte. De 0,6 à 0,8 : modérée.` },
    { id: 'ro1', notion: 'correlation', ouverte: true, enonce: r`Définissez la corrélation et expliquez comment on interprète le coefficient r de Pearson.`,
      modele: r`La corrélation mesure la force et la direction de la relation linéaire entre deux variables quantitatives. Elle est exprimée par le r de Pearson, qui varie de –1 (négative parfaite) à +1 (positive parfaite). Le signe indique la direction : positif, les deux variables varient dans le même sens ; négatif, elles varient en sens opposé. L'ampleur indique la force : plus r est proche de 1 ou de –1, plus la corrélation est forte ; plus il est proche de 0, plus elle est faible, et r = 0 signifie aucune relation linéaire.`,
      attendu: [r`Force et direction de la relation <b>linéaire</b> entre deux variables <b>quantitatives</b>.`, r`Le <b>r de Pearson</b>, de –1 à +1.`, r`Le <b>signe</b> donne la direction.`, r`L'<b>ampleur</b> donne la force ; r = 0 : aucune relation linéaire.`] },
    { id: 'ro2', notion: 'correlation', ouverte: true, enonce: r`Excel renvoie un r de Pearson de 0,77 entre la satisfaction globale et l'intention de recommander l'hôtel. Interprétez la direction et la force de cette corrélation. Que reste-t-il à vérifier ?`,
      modele: r`Le coefficient est positif : les deux variables varient dans le même sens. Sa valeur, 0,77, se situe entre 0,6 et 0,8 : la corrélation est modérée. Plus le client est satisfait globalement, plus son intention de recommander l'hôtel est élevée. Il reste à tester la significativité, c'est-à-dire à calculer la valeur p, car Excel ne la donne pas automatiquement.`,
      attendu: [r`Direction : <b>positive</b>.`, r`Force : <b>modérée</b> (entre 0,6 et 0,8).`, r`La phrase concrète : plus de satisfaction, plus d'intention de recommander.`, r`Il reste à tester la <b>significativité</b> (valeur p).`] },

    /* ---------- Corrélation : significativité et présentation ---------- */
    { id: 's1', notion: 'corrsig', enonce: r`Excel donne-t-il automatiquement la valeur p d'une corrélation ?`,
      choix: [r`Non, il faut la calculer avec une formule`, r`Oui, elle apparaît dans le tableau de corrélation`, r`Oui, avec la fonction CHISQ.TEST`], bonne: 0,
      pourquoi: [r`Excel n'estime pas automatiquement la valeur p de la corrélation.`, r`Le tableau de corrélation ne contient que les coefficients r.`, r`CHISQ.TEST calcule la valeur p d'un Khi-deux, pas d'une corrélation.`] },
    { id: 's2', notion: 'corrsig', enonce: r`Quelle fonction Excel est au cœur de la formule qui donne la valeur p d'une corrélation ?`,
      choix: [r`CHISQ.TEST`, r`T.DIST.2T`, r`COUNT`], bonne: 1,
      pourquoi: [r`CHISQ.TEST sert au Khi-deux.`, r`=T.DIST.2T(ABS(r*SQRT((n-2)/(1-r^2)));n-2).`, r`COUNT sert à compter les répondants dans le tableau croisé dynamique.`] },
    { id: 's3', notion: 'corrsig', enonce: r`Dans la formule de la valeur p d'une corrélation, que représente n ?`,
      choix: [r`Le nombre de variables analysées`, r`Le nombre de décimales à afficher`, r`La taille de l'échantillon`], bonne: 2,
      pourquoi: [r`Une corrélation porte toujours sur deux variables. n compte les répondants.`, r`Le nombre de décimales (4) se règle dans le format de cellule.`, r`n est la taille de l'échantillon : 180 dans l'exemple de l'hôtel.`] },
    { id: 's4', notion: 'corrsig', enonce: r`$r = 0{,}77$ entre Q9 et Q10, mais tu n'as pas encore calculé la valeur p. Que peux-tu écrire ?`, choix: [r`Qu'elle est positive et modérée, sans dire si elle est significative`, r`Qu'elle est significative, puisque r dépasse le seuil de 0,05`, r`Qu'elle est forte, puisque r dépasse le seuil de 0,6`], bonne: 0,
      pourquoi: [r`r donne la direction et la force ; « Mais est-ce significatif ? » demande la valeur p.`, r`On compare p à 0,05, jamais r.`, r`Entre 0,6 et 0,8, la corrélation est modérée ; forte commence à 0,8.`] },
    { id: 's5', notion: 'corrsig', enonce: r`Après mise en forme à 4 décimales, la valeur p de la corrélation s'affiche 0,0000. Que conclure ?`,
      choix: [r`La corrélation est nulle, puisque p vaut 0`, r`La valeur p est inférieure à 0,001 : c'est significatif`, r`Le calcul a échoué : une valeur p ne vaut jamais 0`], bonne: 1,
      pourquoi: [r`C'est la valeur p qui est presque nulle, pas le r. Le r vaut 0,77.`, r`Une valeur p inférieure à 0,001 est bien en dessous de 0,05.`, r`0,0000 est l'affichage arrondi d'un nombre très petit (1,93189E-36), pas une erreur.`] },
    { id: 's6', notion: 'corrsig', enonce: r`r = 0,77 et p < 0,001 entre satisfaction globale et intention de recommander. Quelle phrase suit le modèle du cours ?`,
      choix: [r`« Il existe une différence significative entre les deux groupes (F = 0,77, p < 0,001). »`, r`« La satisfaction cause la recommandation dans 77 % des cas (p < 0,001). »`, r`« La corrélation est positive, modérée et significative (r de Pearson = 0,77, p < 0,001). »`], bonne: 2,
      pourquoi: [r`C'est le vocabulaire de l'ANOVA (groupes, F). Ici il n'y a pas de groupes.`, r`r n'est pas un pourcentage de cas : c'est un coefficient entre –1 et +1. La phrase du cours parle d'une augmentation « associée à » une autre.`, r`Direction, force, significativité, puis r et p entre parenthèses.`] },
    { id: 's7', notion: 'corrsig', enonce: r`La formule de la valeur p renvoie un message d'erreur. Quelle est la cause la plus probable d'après le cours ?`,
      choix: [r`La version linguistique d'Excel ou le séparateur (virgule ou point-virgule)`, r`L'échantillon est trop grand pour la fonction T.DIST.2T`, r`Le r de Pearson est positif, alors que la formule attend un r négatif`], bonne: 0,
      pourquoi: [r`Le problème est généralement lié à des différences de noms de fonctions, de séparateurs ou de configuration locale.`, r`La taille de l'échantillon entre dans la formule sans poser de problème.`, r`La formule prend la valeur absolue de r (ABS) : le signe ne gêne pas.`] },
    { id: 's8', notion: 'corrsig', enonce: r`Avant de corréler la satisfaction du petit-déjeuner (Q7, trois affirmations) et la satisfaction globale (Q9), que faut-il faire ?`,
      choix: [r`Trier la base selon Q7, puis créer une colonne par modalité de Q7`, r`Calculer l'indice composite de Q7, en colonne adjacente à Q9`, r`Construire un tableau croisé dynamique entre Q7 et Q9`], bonne: 1,
      pourquoi: [r`C'est la préparation d'une ANOVA.`, r`Ce sont les deux rappels de la diapositive.`, r`Le tableau croisé dynamique sert au Khi-deux, pour deux variables qualitatives.`] },
    { id: 's9', notion: 'corrsig', enonce: r`Entre la satisfaction du petit-déjeuner et la satisfaction globale : r = 0,40 et p < 0,001. Quelle phrase est correcte ?`,
      choix: [r`Une augmentation de la satisfaction du petit-déjeuner est associée à une diminution de la satisfaction globale`, r`Il n'existe aucune relation significative entre les deux variables`, r`Une augmentation de la satisfaction concernant le petit-déjeuner est associée à une augmentation de la satisfaction globale`], bonne: 2,
      pourquoi: [r`r est positif : les deux variables varient dans le même sens.`, r`p < 0,001 est inférieur à 0,05 : la corrélation est significative.`, r`Corrélation positive et significative : les deux satisfactions augmentent ensemble.`] },
    { id: 's10', notion: 'corrsig', enonce: r`Une corrélation donne r = 0,30 et p = 0,20. Que conclure ?`,
      choix: [r`La corrélation n'est pas statistiquement significative`, r`La corrélation est significative, car r est positif`, r`La corrélation est significative, car 0,20 est inférieur à 0,30`], bonne: 0,
      pourquoi: [r`La valeur p (0,20) est supérieure à 0,05 : aucune relation statistiquement significative.`, r`Le signe de r donne la direction, pas la significativité.`, r`On ne compare pas p à r. On compare p au seuil de 0,05.`] },
    { id: 's11', notion: 'corrsig', enonce: r`Dans la formule du cours, par quoi remplace-t-on r et n ?`,
      choix: [r`Par les noms des deux variables, entre guillemets`, r`Par leurs valeurs, ou par les références de leurs cellules`, r`Par la valeur p et le seuil de 0,05`], bonne: 1,
      pourquoi: [r`La formule attend des nombres, pas des noms de variables.`, r`Exemple du cours : B3 pour r et B5 pour N.`, r`La valeur p est ce que la formule renvoie, pas ce qu'on y met.`] },
    { id: 'st1', notion: 'corrsig', trou: true, enonce: r`Dans la formule de la valeur p d'une corrélation, n désigne la taille de l'___.`,
      reponses: [['échantillon', 'echantillon']],
      pourquoi: r`n : la taille de l'échantillon (180 dans l'exemple).` },
    { id: 'st2', notion: 'corrsig', trou: true, enonce: r`Pour présenter une corrélation, on indique le r de ___, la valeur ___ et une courte phrase d'explication.`,
      reponses: [['Pearson'], ['p', 'p-value']],
      pourquoi: r`r de Pearson, valeur p, courte phrase : la consigne « Important ! » du cours.` },
    { id: 'st3', notion: 'corrsig', trou: true, enonce: r`Q7 (satisfaction du petit-déjeuner) comporte trois affirmations : avant la corrélation, on calcule un indice ___.`,
      reponses: [['composite']],
      pourquoi: r`Indice composite : la moyenne des items d'une même échelle, pour chaque répondant.` },
    { id: 'st4', notion: 'corrsig', trou: true, enonce: r`La formule peut échouer si Excel attend une virgule au lieu d'un ___ comme séparateur.`,
      reponses: [['point-virgule', 'point virgule', 'points-virgules']],
      pourquoi: r`Version linguistique et paramètres régionaux : virgule ou point-virgule comme séparateur.` },
    { id: 'so1', notion: 'corrsig', ouverte: true, enonce: r`Sur 180 clients, la corrélation entre la satisfaction globale et l'intention de recommander l'hôtel donne r = 0,77 et p < 0,001. Rédigez la présentation de ce résultat.`,
      modele: r`La corrélation entre la satisfaction globale et l'intention de recommander l'hôtel est positive, modérée et significative (r de Pearson = 0,77, p < 0,001). Une augmentation de la satisfaction globale est associée à une augmentation de l'intention de recommander l'hôtel.`,
      attendu: [r`La <b>direction</b> (positive) et la <b>force</b> (modérée).`, r`La <b>significativité</b>, avec la valeur p citée.`, r`Les deux chiffres : <b>r de Pearson = 0,77</b> et <b>p &lt; 0,001</b>.`, r`Une <b>courte phrase</b> qui explique le résultat concrètement.`] },
    { id: 'so2', notion: 'corrsig', ouverte: true, enonce: r`Comment teste-t-on la significativité d'une corrélation dans Excel, et pourquoi est-ce nécessaire ?`,
      modele: r`Le r de Pearson donne la direction et la force de la relation, mais il ne dit pas si elle est significative. Excel n'estime pas automatiquement la valeur p de la corrélation : il faut la calculer avec la formule =T.DIST.2T(ABS(r*SQRT((n-2)/(1-r^2)));n-2), où r est le r de Pearson et n la taille de l'échantillon. On affiche ensuite la valeur p avec 4 décimales et on la compare à 0,05 : en dessous, la corrélation est significative.`,
      attendu: [r`r donne direction et force, <b>pas la significativité</b>.`, r`Excel <b>ne calcule pas automatiquement</b> la valeur p de la corrélation.`, r`La formule <b>T.DIST.2T</b>, avec <b>r</b> et <b>n</b> (taille de l'échantillon).`, r`La comparaison de la valeur p à <b>0,05</b>.`] },
    { id: 'dur-s1', notion: 'corrsig', enonce: r`Sur 8 répondants : $r = 0{,}65$ et $p = 0{,}08$. Au seuil de 0,05, quelle conclusion ?`, choix: [r`Positive modérée, mais non significative`, r`Positive modérée et significative`, r`Faible, et donc non significative`], bonne: 0,
      pourquoi: [r`0,65 tombe entre 0,6 et 0,8 : modérée. Mais 0,08 > 0,05 : pas significative.`, r`La valeur p (0,08) dépasse 0,05 : le lien peut être dû au hasard.`, r`0,65 n'est pas faible ; c'est la valeur p qui empêche de conclure.`] },

    /* ---------- L'ANOVA ---------- */
    { id: 'a1', notion: 'anova', enonce: r`Pourquoi le cours fait-il une ANOVA, et non un Khi-deux, entre Q3 (nouveau ou fidèle) et Q9 (satisfaction de 1 à 5) ?`, choix: [r`Q9 est traitée comme quantitative : on compare ses moyennes entre les deux groupes de Q3`, r`Q3 n'a que deux modalités, ce que le Khi-deux n'accepte pas`, r`Le Khi-deux ne fonctionne pas sous Excel avec des variables codées 0 ou 1`], bonne: 0,
      pourquoi: [r`Une qualitative (X) et une quantitative (Y) : ANOVA ou test t.`, r`Le cours fait un Khi-deux entre Q3 et Q5, toutes deux à deux modalités.`, r`Le codage n'a rien à voir : c'est la nature de Q9 qui décide.`] },
    { id: 'a2', notion: 'anova', enonce: r`Que compare une ANOVA ?`,
      choix: [r`Les fréquences observées et les fréquences attendues`, r`Les moyennes d'une variable quantitative entre les groupes`, r`Le r de Pearson de plusieurs paires de variables`], bonne: 1,
      pourquoi: [r`C'est ce que compare le Khi-deux.`, r`Elle compare les moyennes entre les groupes définis par la variable qualitative.`, r`Le r de Pearson relève de la corrélation.`] },
    { id: 'a3', notion: 'anova', enonce: r`Dans une ANOVA, la variable indépendante est toujours :`,
      choix: [r`numérique`, r`une échelle de Likert`, r`catégorielle`], bonne: 2,
      pourquoi: [r`C'est la variable dépendante qui est toujours numérique.`, r`Une échelle de Likert est traitée comme quantitative : elle peut être la variable dépendante, pas l'indépendante.`, r`La variable indépendante (X) est toujours catégorielle : elle définit les groupes.`] },
    { id: 'a4', notion: 'anova', enonce: r`Sortie Excel : F = 1,55 ; Probabilité = 0,2145 ; F critique = 3,89. Un camarade conclut « significatif, car F est supérieur à 1 ». Que corriges-tu ?`, choix: [r`On compare la Probabilité à 0,05 : 0,2145 > 0,05, la différence n'est pas significative`, r`Rien : F supérieur à 1 indique une différence significative`, r`On compare F à 0,05 : 1,55 > 0,05, la différence est donc significative`], bonne: 0,
      pourquoi: [r`La valeur p se lit dans la colonne Probabilité.`, r`F n'est pas comparé à 1 : la conclusion se lit sur la valeur p.`, r`C'est la valeur p qu'on compare à 0,05, pas F.`] },
    { id: 'a5', notion: 'anova', enonce: r`Comment réorganise-t-on les données avant une ANOVA dans Excel ?`,
      choix: [r`On construit un tableau croisé dynamique avec COUNT`, r`On crée une colonne par groupe, avec les valeurs de Y dessous`, r`On calcule les fréquences attendues de chaque case`], bonne: 1,
      pourquoi: [r`C'est la première étape du Khi-deux.`, r`Exemple : une colonne « Nouveaux clients » et une colonne « Clients fidèles », avec les scores de Q9, côte à côte.`, r`C'est la deuxième étape du Khi-deux.`] },
    { id: 'a6', notion: 'anova', enonce: r`Quel outil Excel le cours utilise-t-il pour l'ANOVA ?`,
      choix: [r`Insert, puis PivotTable (tableau croisé)`, r`La fonction T.DIST.2T, dans la barre fx`, r`Données, Analyse de données, ANOVA : Facteur unique`], bonne: 2,
      pourquoi: [r`C'est le tableau croisé dynamique du Khi-deux.`, r`C'est la fonction de la valeur p d'une corrélation.`, r`« Anova: Single Factor » dans la fenêtre Analyse de données.`] },
    { id: 'a7', notion: 'anova', enonce: r`À quoi sert de cocher « Étiquettes en première ligne » ?`,
      choix: [r`Que les en-têtes soient lus comme des noms de groupes`, r`Que la valeur p s'affiche avec 4 décimales`, r`Que la base soit triée par ordre croissant`], bonne: 0,
      pourquoi: [r`Sans cette case, Excel prendrait « Nouveaux clients » pour une donnée.`, r`Les décimales se règlent dans Format de cellule, Nombre.`, r`Le tri se fait avant, avec la flèche grise de la colonne.`] },
    { id: 'a8', notion: 'anova', enonce: r`Sortie Excel : Moyenne « Nouveau client » = 2,93 ; Moyenne « Client fidèle » = 3,57 ; F = 18,74 ; Probabilité = 2,4905E-05. Que conclure ?`,
      choix: [r`Les deux groupes ont la même satisfaction, car la probabilité est presque nulle`, r`Les clients fidèles sont significativement plus satisfaits que les nouveaux clients`, r`Les nouveaux clients sont significativement plus satisfaits que les clients fidèles`], bonne: 1,
      pourquoi: [r`Une probabilité (valeur p) presque nulle signale au contraire une différence significative.`, r`p < 0,001, donc significatif, et la moyenne des clients fidèles (3,57) est la plus élevée.`, r`La différence est bien significative, mais dans l'autre sens : 3,57 est supérieur à 2,93.`] },
    { id: 'a9', notion: 'anova', enonce: r`Que doit-on indiquer en présentant une ANOVA ?`,
      choix: [r`Le r de Pearson et la valeur p`, r`Les pourcentages en ligne du tableau croisé et la valeur p`, r`La valeur F, la valeur p et les moyennes de chaque groupe`], bonne: 2,
      pourquoi: [r`C'est la présentation d'une corrélation.`, r`C'est la présentation d'un Khi-deux.`, r`Consigne du cours. Exemple : (F = 18,74, p < 0,001), M = 3,57 et M = 2,93.`] },
    { id: 'a10', notion: 'anova', enonce: r`ANOVA entre l'expérience préalable (Q3) et la durée du séjour (Q1) : moyennes 3,98 et 3,63 nuits, F = 1,55, Probabilité = 0,2145. Que conclure ?`,
      choix: [r`La durée du séjour ne diffère pas significativement entre les deux groupes`, r`Les nouveaux clients restent significativement plus longtemps (3,98 nuits)`, r`La relation est significative, car F est supérieur à 0,05`], bonne: 0,
      pourquoi: [r`La valeur p (0,2145) est supérieure à 0,05 : pas de relation statistiquement significative (F = 1,55, p > 0,05).`, r`3,98 est un peu au-dessus de 3,63, mais l'écart n'est pas significatif : on ne peut pas l'affirmer.`, r`C'est la valeur p qu'on compare à 0,05, pas F.`] },
    { id: 'a11', notion: 'anova', enonce: r`Dans le tableau ANOVA d'Excel, dans quelle colonne lit-on la valeur p ?`,
      choix: [r`F critique`, r`Probabilité`, r`Variance`], bonne: 1,
      pourquoi: [r`« F critique » est une autre colonne. La valeur p est dans « Probabilité ».`, r`La colonne « Probabilité » contient la valeur p.`, r`« Variance » est dans le tableau RÉSUMÉ et décrit la dispersion de chaque groupe.`] },
    { id: 'a12', notion: 'anova', enonce: r`Comment trie-t-on la base selon Q3 avant de copier les scores de Q9 ?`,
      choix: [r`On supprime les lignes où Q3 vaut 0, puis on copie Q9`, r`On crée un tableau croisé dynamique entre Q3 et Q9`, r`On sélectionne Q3, flèche grise, puis « Croissant »`], bonne: 2,
      pourquoi: [r`On ne supprime rien : on a besoin des deux groupes.`, r`Le tableau croisé dynamique compte des répondants. Ici on veut regrouper les lignes.`, r`Le tri range d'abord les Q3 = 0, puis les Q3 = 1, avec le reste de la base.`] },
    { id: 'a13', notion: 'anova', enonce: r`D'après le cours, quand peut-on remplacer une ANOVA par un test t ?`,
      choix: [r`Lorsque la variable catégorielle n'a que 2 modalités`, r`Lorsque les deux variables sont quantitatives`, r`Lorsque la valeur p est supérieure à 0,05`], bonne: 0,
      pourquoi: [r`Un test t peut être effectué à la place d'une ANOVA lorsque la variable catégorielle n'a que 2 modalités.`, r`Deux variables quantitatives : on fait une corrélation.`, r`Le choix du test dépend du type des variables, pas du résultat obtenu.`] },
    { id: 'a14', notion: 'anova', enonce: r`Quelle question se traite avec une ANOVA ?`,
      choix: [r`Le genre est-il associé à la marque de soda préférée ?`, r`La satisfaction globale diffère-t-elle entre nouveaux et fidèles ?`, r`La satisfaction globale augmente-t-elle avec l'âge du client ?`], bonne: 1,
      pourquoi: [r`Deux variables qualitatives : Khi-deux.`, r`Une moyenne (satisfaction) comparée entre des groupes (type de client) : ANOVA.`, r`Deux variables quantitatives : corrélation.`] },
    { id: 'a15', notion: 'anova', enonce: r`Dans la phrase « les clients fidèles sont significativement plus satisfaits (M = 3,57) que les nouveaux clients (M = 2,93) », que désigne M ?`,
      choix: [r`Le nombre de modalités`, r`La médiane du groupe`, r`La moyenne du groupe`], bonne: 2,
      pourquoi: [r`Il y a deux modalités ici. 3,57 et 2,93 sont des scores de satisfaction.`, r`Ces valeurs viennent de la colonne « Moyenne » du tableau RÉSUMÉ, pas d'une médiane.`, r`M est la moyenne de chaque modalité, lue dans le tableau RÉSUMÉ.`] },
    { id: 'a16', notion: 'anova', enonce: r`D'après la diapositive du cours sur l'ANOVA, ce test permet :`,
      choix: [r`d'inférer des relations causales entre les variables indépendantes (X) et les variables dépendantes (Y)`, r`de mesurer la force et la direction d'une relation linéaire entre deux variables quantitatives`, r`de comparer les fréquences observées aux fréquences attendues`], bonne: 0,
      pourquoi: [r`C'est la phrase de la diapositive : « Ce test permet d'inférer des relations causales entre les variables indépendantes (X) et les variables dépendantes (Y). »`, r`C'est la définition de la corrélation.`, r`C'est ce que fait le test du Khi-deux.`] },
    { id: 'at6', notion: 'anova', trou: true, enonce: r`D'après le cours, l'ANOVA permet d'inférer des relations ___ entre les variables indépendantes (X) et les variables dépendantes (Y).`,
      reponses: [['causales', 'causale', 'de causalité', 'de cause à effet']],
      pourquoi: r`Diapositive ANOVA : « Ce test permet d'inférer des relations causales entre les variables indépendantes (X) et les variables dépendantes (Y). »` },
    { id: 'at1', notion: 'anova', trou: true, enonce: r`ANOVA signifie analyse de ___.`,
      reponses: [['variance', 'la variance']],
      pourquoi: r`ANOVA : Analyse de variance.` },
    { id: 'at2', notion: 'anova', trou: true, enonce: r`L'ANOVA compare les ___ d'une variable numérique selon différentes valeurs d'une variable qualitative.`,
      reponses: [['moyennes', 'moyenne']],
      pourquoi: r`L'ANOVA compare les moyennes entre les groupes.` },
    { id: 'at3', notion: 'anova', trou: true, enonce: r`Dans une ANOVA, la variable indépendante est toujours une variable ___ et la variable dépendante est toujours une variable ___.`,
      reponses: [['catégorielle', 'qualitative', 'categorielle'], ['numérique', 'quantitative', 'numerique']],
      pourquoi: r`X : toujours catégorielle. Y : toujours numérique.` },
    { id: 'at4', notion: 'anova', trou: true, enonce: r`Dans l'utilitaire Analyse de données d'Excel, on sélectionne « ANOVA : Facteur ___ ».`,
      reponses: [['unique', 'single']],
      pourquoi: r`ANOVA : Facteur unique (« Anova: Single Factor »).` },
    { id: 'at5', notion: 'anova', trou: true, enonce: r`Pour présenter une ANOVA, on indique la valeur ___, la valeur p et les moyennes de chaque modalité de la variable qualitative.`,
      reponses: [['F']],
      pourquoi: r`Valeur F, valeur p, moyennes de chaque modalité.` },
    { id: 'ao1', notion: 'anova', ouverte: true, enonce: r`Une ANOVA compare la satisfaction globale des nouveaux clients (110 clients, moyenne 2,93) et des clients fidèles (70 clients, moyenne 3,57). Excel indique F = 18,74 et une probabilité de 0,0000 (4 décimales). Interprétez et présentez ce résultat.`,
      modele: r`La valeur p est inférieure à 0,001, bien en dessous du seuil de signification de 0,05 : il existe une relation statistiquement significative entre l'expérience préalable et la satisfaction globale. Nous avons trouvé une différence significative entre les deux groupes de clients (F = 18,74, p < 0,001). Plus précisément, les clients fidèles sont significativement plus satisfaits (M = 3,57) que les nouveaux clients (M = 2,93).`,
      attendu: [r`La valeur p comparée à <b>0,05</b> : différence <b>significative</b>.`, r`Les chiffres : <b>F = 18,74</b> et <b>p &lt; 0,001</b>.`, r`Les <b>moyennes de chaque groupe</b> (3,57 et 2,93).`, r`Le sens : les <b>clients fidèles</b> sont plus satisfaits.`] },
    { id: 'ao2', notion: 'anova', ouverte: true, enonce: r`Une ANOVA compare la durée du séjour des nouveaux clients (moyenne 3,98 nuits) et des clients fidèles (moyenne 3,63 nuits). Excel indique F = 1,55 et une probabilité de 0,2145. Interprétez et présentez ce résultat.`,
      modele: r`La valeur p (0,2145) est supérieure au seuil de signification conventionnel de 0,05. Il n'existe donc pas de relation statistiquement significative entre l'expérience préalable et la durée du séjour (F = 1,55, p > 0,05). Les moyennes des nouveaux clients et des clients fidèles ne diffèrent pas significativement : la durée du séjour ne diffère pas entre les deux groupes.`,
      attendu: [r`La valeur p <b>supérieure à 0,05</b>.`, r`<b>Pas de relation</b> statistiquement significative.`, r`Les chiffres : <b>F = 1,55, p &gt; 0,05</b>.`, r`Ne pas conclure que les nouveaux clients restent plus longtemps.`] },
    { id: 'ao3', notion: 'anova', ouverte: true, enonce: r`Dans quel cas utilise-t-on une ANOVA ? Précisez le rôle et le type de chaque variable, et l'alternative possible.`,
      modele: r`L'ANOVA (analyse de variance) mesure la relation entre une variable quantitative et une variable qualitative : elle compare les moyennes d'une variable numérique selon les différentes valeurs d'une variable qualitative. La variable indépendante (X) est toujours catégorielle et la variable dépendante (Y) toujours numérique. Lorsque la variable catégorielle n'a que deux modalités, un test t peut être effectué à la place de l'ANOVA.`,
      attendu: [r`Une variable <b>quantitative</b> et une variable <b>qualitative</b>.`, r`Elle <b>compare les moyennes</b> entre les groupes.`, r`X <b>catégorielle</b>, Y <b>numérique</b>.`, r`Le <b>test t</b> si la variable catégorielle n'a que 2 modalités.`] },

    /* ---------- Résumé : quel test, quand ? ---------- */
    { id: 'z1', notion: 'resume', enonce: r`Une sortie indique « F = 18,74 ; Probabilité = 2,49E-05 ». De quel test s'agit-il, et que conclure ?`, choix: [r`Une ANOVA ; la différence de moyennes est significative`, r`Un Khi-deux ; l'association est significative`, r`Une ANOVA ; aucune différence, car la probabilité est négligeable`], bonne: 0,
      pourquoi: [r`F est la statistique clé de l'ANOVA ; 2,49E-05 = 0,0000249 < 0,05.`, r`La statistique clé du Khi-deux est χ², pas F.`, r`Une probabilité quasi nulle est une valeur p très petite : significatif.`] },
    { id: 'z2', notion: 'resume', enonce: r`Que présente-t-on, dans l'ordre, pour un Khi-deux, une corrélation et une ANOVA ?`, choix: [r`Valeur p et pourcentages ; r et valeur p ; F, valeur p et moyennes des groupes`, r`F et valeur p ; r et valeur p ; pourcentages et valeur p`, r`r et valeur p ; pourcentages et valeur p ; F, valeur p et moyennes des groupes`], bonne: 0,
      pourquoi: [r`Khi-deux : significativité puis tableau en pourcentages. Corrélation : r, p, une phrase. ANOVA : F, p et les moyennes de chaque modalité.`, r`F appartient à l'ANOVA, pas au Khi-deux.`, r`r appartient à la corrélation, pas au Khi-deux.`] },
    { id: 'z3', notion: 'resume', enonce: r`Quelles analyses l'utilitaire d'analyse de données d'Excel (onglet Données) exécute-t-il directement ?`,
      choix: [r`Le Khi-deux et la corrélation`, r`Le Khi-deux et l'ANOVA`, r`La corrélation et l'ANOVA`], bonne: 2,
      pourquoi: [r`Le Khi-deux passe par un tableau croisé dynamique et la fonction CHISQ.TEST.`, r`Le Khi-deux ne se lance pas depuis l'utilitaire : il utilise CHISQ.TEST.`, r`Point clé du cours : l'utilitaire permet d'exécuter directement la corrélation et l'ANOVA.`] },
    { id: 'z4', notion: 'resume', enonce: r`D'après les points clés, la significativité statistique (valeur p) s'interprète conjointement avec :`,
      choix: [r`la taille de l'effet (r, moyennes de groupe)`, r`le nombre de questions du questionnaire`, r`la version linguistique d'Excel`], bonne: 0,
      pourquoi: [r`La valeur p dit s'il y a un lien ; le r ou l'écart entre les moyennes dit s'il est grand.`, r`La longueur du questionnaire n'entre pas dans l'interprétation.`, r`La version d'Excel explique des erreurs de formule, pas le sens d'un résultat.`] },
    { id: 'z5', notion: 'resume', enonce: r`Refuge : relation entre le genre (Q2) et le type d'animal adopté (Q5 : chien, chat, lapin, oiseau, petit mammifère). Quelle analyse ?`,
      choix: [r`Une corrélation`, r`Un test du Khi-deux`, r`Une ANOVA`], bonne: 1,
      pourquoi: [r`La corrélation demande deux variables quantitatives.`, r`Deux variables qualitatives : Khi-deux.`, r`L'ANOVA demande une variable quantitative dont on compare les moyennes.`] },
    { id: 'z6', notion: 'resume', enonce: r`Refuge : relation entre la satisfaction envers le refuge (Q14, trois affirmations de 1 à 7) et la probabilité de le recommander (Q15, sept échelons de « très improbable » à « très probable »). Quelle analyse ?`,
      choix: [r`Un test du Khi-deux`, r`Une ANOVA`, r`Une corrélation`], bonne: 2,
      pourquoi: [r`Ces échelles sont traitées comme des variables d'intervalle, pas comme des catégories.`, r`Aucune des deux variables ne définit des groupes : les deux sont traitées comme quantitatives.`, r`Deux variables quantitatives : corrélation, comme pour Q9 et Q10 dans l'exemple de l'hôtel.`] },
    { id: 'z7', notion: 'resume', enonce: r`Refuge : relation entre le type d'animal (Q5, en ne gardant que chien et chat) et la taille du jardin en m² (Q11). Quelle analyse ?`,
      choix: [r`Une ANOVA`, r`Un test du Khi-deux`, r`Une corrélation`], bonne: 0,
      pourquoi: [r`X qualitative (chien ou chat), Y quantitative (m²) : on compare la taille moyenne du jardin entre les deux groupes.`, r`La taille du jardin en m² est quantitative : le Khi-deux ne convient pas.`, r`Le type d'animal n'est pas un nombre : la corrélation ne convient pas.`] },
    { id: 'z8', notion: 'resume', enonce: r`Refuge : Q14 (satisfaction envers le refuge) est mesurée par trois affirmations notées de 1 à 7. Que fait-on avant de l'analyser ?`,
      choix: [r`On ne garde que la première des trois affirmations`, r`On crée un indice composite : la moyenne des trois items`, r`On recode chaque réponse en « oui / non »`], bonne: 1,
      pourquoi: [r`On perdrait deux des trois mesures. L'indice composite les résume toutes.`, r`Dans ce cours, on crée toujours un indice composite pour une échelle de Likert à plusieurs items.`, r`On perdrait l'information de l'échelle, et la variable deviendrait qualitative.`] },
    { id: 'z9', notion: 'resume', enonce: r`Dans le tableau « quel test, quand ? », quelles variables correspondent à l'ANOVA ?`,
      choix: [r`Deux variables qualitatives`, r`Deux variables quantitatives`, r`Y quantitative, X qualitative`], bonne: 2,
      pourquoi: [r`2 qualitatives : Khi-deux.`, r`2 quantitatives : corrélation.`, r`ANOVA : Y quantitative, X qualitative.`] },
    { id: 'z10', notion: 'resume', enonce: r`Refuge : relation entre la satisfaction envers le refuge (Q14) et le soutien futur (Q17, deux affirmations de 1 à 7). Quelle démarche ?`,
      choix: [r`Calculer un indice composite pour chaque échelle, puis une corrélation`, r`Construire un tableau croisé dynamique, puis CHISQ.TEST`, r`Créer une colonne par modalité de Q14, puis une ANOVA`], bonne: 0,
      pourquoi: [r`Deux échelles de Likert, donc deux variables quantitatives après indice composite : corrélation.`, r`Le Khi-deux concerne deux variables qualitatives.`, r`Q14 n'est pas une variable qualitative qui définit des groupes.`] },
    { id: 'z11', notion: 'resume', enonce: r`Le questionnaire du refuge demande l'âge en tranches (18-24, 25-34, 35-44…). Cette variable est :`,
      choix: [r`quantitative, comme tout âge`, r`qualitative ordinale`, r`une échelle de Likert`], bonne: 1,
      pourquoi: [r`L'âge en années serait quantitatif. Ici la réponse est une tranche, pas un nombre.`, r`Des catégories classées dans un ordre : variable ordinale, donc qualitative (rappel de la séance 5).`, r`Une échelle de Likert mesure un degré d'accord avec une affirmation.`] },
    { id: 'z12', notion: 'resume', enonce: r`Quel outil Excel correspond au Khi-deux dans le tableau de résumé ?`,
      choix: [r`Analyse de données → Corrélation`, r`Analyse de données → ANOVA : Facteur unique`, r`=CHISQ.TEST()`], bonne: 2,
      pourquoi: [r`C'est l'outil de la corrélation.`, r`C'est l'outil de l'ANOVA.`, r`Le Khi-deux utilise la fonction =CHISQ.TEST().`] },
    { id: 'z13', notion: 'resume', enonce: r`Refuge, Q5 limité à « chien » et « chat », croisé avec la taille du jardin (Q11). D'après le cours, quel autre test que l'ANOVA devient possible ?`,
      choix: [r`Le test t, car la variable qualitative n'a plus que deux modalités`, r`Le Khi-deux, car il n'y a plus que deux catégories`, r`La corrélation, car le jardin se mesure en m²`], bonne: 0,
      pourquoi: [r`Un test t peut être effectué à la place d'une ANOVA lorsque la variable catégorielle n'a que 2 modalités.`, r`Le Khi-deux demande deux variables qualitatives, quel que soit le nombre de modalités.`, r`La corrélation demande que les deux variables soient quantitatives.`] },
    { id: 'z14', notion: 'resume', enonce: r`Dans le devoir sur le refuge, que demande la partie A avant les analyses bivariées ?`,
      choix: [r`De rédiger le questionnaire du refuge`, r`De mesurer les données manquantes, puis de faire les univariées`, r`De calculer directement les valeurs p des six paires`], bonne: 1,
      pourquoi: [r`Le questionnaire est fourni : le devoir porte sur l'analyse de la base de données.`, r`Même ordre que les étapes de l'analyse des données : préparer la base, univarié, puis bivarié.`, r`Les valeurs p relèvent de la partie B (analyse bivariée).`] },
    { id: 'zt1', notion: 'resume', trou: true, enonce: r`Tableau de résumé. ANOVA : statistique clé ___. Corrélation : statistique clé ___.`,
      reponses: [['F'], ['r', 'r de Pearson']],
      pourquoi: r`Khi-deux : χ². Corrélation : r. ANOVA : F.` },
    { id: 'zt2', notion: 'resume', trou: true, enonce: r`N'oubliez pas de traiter les échelles de Likert comme des variables d'___ (= variables quantitatives).`,
      reponses: [['intervalle', 'intervalles']],
      pourquoi: r`Les échelles de Likert se traitent comme des variables d'intervalle, donc quantitatives.` },
    { id: 'zt3', notion: 'resume', trou: true, enonce: r`L'utilitaire d'Excel qui exécute directement la corrélation et l'ANOVA se trouve dans l'onglet ___.`,
      reponses: [['Données', 'Data', 'donnees']],
      pourquoi: r`Onglet Données, puis Analyse de données.` },
    { id: 'zt4', notion: 'resume', trou: true, enonce: r`Genre et type d'animal adopté (deux variables qualitatives) : test du ___.`,
      reponses: [['Khi-deux', 'khi deux', 'khi2', 'chi-deux', 'chi deux', 'chi carré', 'khi carré', 'chi2', 'khi 2', 'chi 2']],
      pourquoi: r`2 qualitatives : Khi-deux.` },
    { id: 'zt5', notion: 'resume', trou: true, enonce: r`Interprétez la significativité statistique (valeur p) conjointement avec la taille de l'___ (r, moyennes de groupe).`,
      reponses: [['effet']],
      pourquoi: r`Valeur p : y a-t-il un lien ? Taille de l'effet : est-il grand ?` },
    { id: 'zo1', notion: 'resume', ouverte: true, enonce: r`Pour le Khi-deux, la corrélation et l'ANOVA, indiquez le type de variables concernées, la statistique clé et l'outil Excel.`,
      modele: r`Le Khi-deux s'applique à deux variables qualitatives ; sa statistique clé est χ² et on utilise la fonction =CHISQ.TEST(). La corrélation s'applique à deux variables quantitatives ; sa statistique clé est r et on passe par Analyse de données, Corrélation. L'ANOVA s'applique à une variable dépendante quantitative (Y) et une variable indépendante qualitative (X) ; sa statistique clé est F et on passe par Analyse de données, ANOVA : Facteur unique.`,
      attendu: [r`Khi-deux : <b>2 qualitatives</b>, χ², <b>=CHISQ.TEST()</b>.`, r`Corrélation : <b>2 quantitatives</b>, r, <b>Analyse de données → Corrélation</b>.`, r`ANOVA : <b>Y quantitative, X qualitative</b>, F, <b>ANOVA : Facteur unique</b>.`] },
    { id: 'zo2', notion: 'resume', ouverte: true, enonce: r`Un refuge pour animaux veut savoir si la satisfaction des adoptants envers le refuge (trois affirmations notées de 1 à 7) est liée à la probabilité qu'ils le recommandent (échelle à sept échelons). Quelle analyse recommandez-vous, quelles étapes suivez-vous et que présentez-vous ?`,
      modele: r`Les deux variables sont des échelles traitées comme des variables d'intervalle, donc quantitatives : je recommande une corrélation. Je calcule d'abord un indice composite de satisfaction (la moyenne des trois affirmations pour chaque répondant), je place les deux variables dans des colonnes adjacentes, puis je lance Analyse de données, Corrélation. Comme Excel ne donne pas la valeur p, je la calcule avec la formule T.DIST.2T. Je présente le r de Pearson, la valeur p et une courte phrase qui explique la direction et la force de la relation.`,
      attendu: [r`Le choix : <b>corrélation</b>, car deux variables <b>quantitatives</b> (échelles traitées comme d'intervalle).`, r`L'<b>indice composite</b> pour l'échelle à trois affirmations.`, r`La <b>valeur p</b> calculée par formule (T.DIST.2T).`, r`La présentation : <b>r de Pearson, valeur p, courte phrase</b>.`] },
    { id: 'zo3', notion: 'resume', ouverte: true, enonce: r`Le même refuge veut savoir si le type d'animal adopté (chien, chat, lapin, oiseau, petit mammifère) dépend du genre de l'adoptant. Quelle analyse recommandez-vous, et comment présentez-vous le résultat ?`,
      modele: r`Le genre et le type d'animal sont deux variables qualitatives : je recommande un test du Khi-deux. Je construis le tableau des fréquences observées avec un tableau croisé dynamique, je calcule les fréquences attendues, puis la valeur p avec CHISQ.TEST. Si la valeur p est inférieure à 0,05, la relation est statistiquement significative. Je présente la valeur p et je décris le tableau avec des pourcentages plutôt que des fréquences brutes, car ils facilitent la comparaison entre les groupes.`,
      attendu: [r`Le choix : <b>Khi-deux</b>, car deux variables <b>qualitatives</b>.`, r`Les <b>trois étapes</b> : fréquences observées, fréquences attendues, CHISQ.TEST.`, r`La lecture de la <b>valeur p</b> par rapport à 0,05.`, r`Une présentation en <b>pourcentages</b>.`] },
    { id: 'dur-z1', notion: 'resume', enonce: r`Sur 2 000 clients : $r = 0{,}08$ et $p = 0{,}0003$ entre l'âge et la satisfaction. Que retenir, d'après les points clés ?`, choix: [r`Significative, mais très faible`, r`Forte, puisque p est très petite`, r`Non significative, car r est inférieur à 0,05`], bonne: 0,
      pourquoi: [r`p < 0,05 : significatif. Mais r = 0,08 : corrélation faible. Les deux se lisent ensemble.`, r`p dit si le lien peut venir du hasard, pas s'il est fort.`, r`On compare p à 0,05, pas r.`] },
  ],
};
