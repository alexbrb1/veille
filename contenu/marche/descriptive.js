// Séance 6 : statistiques descriptives (analyse univariée).
// Source : L6_FR_Descriptive_Statistics (79 diapositives), L6_FR-Group_Work, questionnaire « Satisfaction des étudiants à l'égard du restaurant universitaire ».
import { nb, tirer, entier, melanger } from '../../outils.js';
const r = String.raw;

// Diagramme en bâtons : une modalité par rang, on glisse pour lire chaque bâton.
const batons = (noms, valeurs, lire, plus = {}) => ({
  type: 'suite', n: [1, valeurs.length], y: [0, Math.ceil(Math.max(...valeurs) * 1.18)],
  u: n => valeurs[n - 1], lecture: ({ n, u }) => lire(noms[n - 1], u, n), ...plus,
});
const Q1_NOMS = ['1 / Never', '2 / Less than once a month', '3 / 1-3 times a month', '4 / 1-2 time a week', '5 / 3-4 time a week', '6 / 5 or more time a week'];
const Q1_FREQ = [9, 9, 18, 29, 35, 20];
const Q3_NOMS = ['4 / Complete meal', '1 / Main course only', '5 / Vegetaria/vegan menu', '2 / Main course + drink', '3 / Main course + dessert', '6 / other'];
const Q3_PCT = [25.23, 23.42, 19.82, 13.51, 10.81, 7.21];
const JEANS = [["Levi's", 259], ['Diesel', 209], ['Guess', 145], ['Energie', 120], ['Gap', 94], ['Pepe Jeans', 76], ['Calvin Klein', 61], ['Dolce&Gabbana', 48], ['Armani', 43]];
// Répartition asymétrique (illustration, pas des données réelles) : médiane en 1, moyenne tirée vers la droite.
const asym = (x, s) => (x > 0 ? Math.exp(-(Math.log(x) ** 2) / (2 * s * s)) / (x * s * Math.sqrt(2 * Math.PI)) : NaN);
const moyAsym = s => Math.exp(s * s / 2);

export default {
  id: 'descriptive',
  nom: 'Statistiques descriptives',
  quoi: 'Décrire une variable à la fois : fréquences, tendance centrale, dispersion, graphiques.',
  figure: 'barres',
  notions: [
    /* ------------------------------------------------------------------ */
    {
      id: 'descriptive', nom: 'Statistique descriptive et analyse univariée',
      etapes: [
        { titre: "Où en est-on dans l'étude de marché ?",
          texte: r`<p class="idee">Les données sont collectées. Il reste à les faire parler : c'est l'étape 4 du processus d'étude de marché, puis l'étape 5, le rapport.</p>
            <p>Clique sur chaque étape. Cette séance couvre les deux dernières.</p>`,
          visuel: { type: 'schema', forme: 'etapes', titre: "Le processus d'étude de marché", choisi: 3, items: [
            { nom: r`Étape 1 : Définir le problème`, detail: r`Le point de départ de toute étude.` },
            { nom: r`Étape 2 : Formuler un plan de recherche`, detail: r`Analyse des données secondaires, échantillonnage et taille d'échantillon, étude qualitative, enquête et observation, recherche expérimentale, plan préliminaire d'analyse.` },
            { nom: r`Étape 3 : Réaliser le travail de terrain / Collecter les données`, detail: r`On administre le questionnaire, on récupère les réponses.` },
            { nom: r`Étape 4 : Préparer et analyser les données`, detail: r`C'est ici que se place cette séance : on décrit les données avec la statistique descriptive.` },
            { nom: r`Étape 5 : Préparer et présenter le rapport`, detail: r`Tableaux, graphiques et commentaires rejoignent le rapport.` },
          ] } },
        { titre: "Les étapes de l'analyse des données",
          texte: r`<p>L'analyse elle-même suit quatre étapes, toujours dans cet ordre.</p>
            <div class="regle">On commence par <b>une variable à la fois</b> (univarié), avant de chercher des <b>liens</b> entre variables (bivarié ou multivarié).</div>
            <p class="note">Cette séance traite la deuxième étape (analyses univariées) et la quatrième (rédiger le rapport). Les analyses bivariées arrivent à la séance suivante.</p>`,
          visuel: { type: 'schema', forme: 'etapes', titre: "Les étapes de l'analyse des données", choisi: 1, items: [
            { nom: r`Vérifier et préparer la base de données`, detail: r`Vérifier l'exhaustivité. Traitement des réponses manquantes.` },
            { nom: r`Réaliser des analyses de données univariées`, detail: r`Permet de décrire une base de données. Donne une première idée des résultats. Créer des tableaux et des graphiques.` },
            { nom: r`Réaliser des analyses bivariées (ou multivariées)`, detail: r`Permet de comprendre les liens entre deux (bivariées) ou plusieurs (multivariées) variables.` },
            { nom: r`Rédiger le rapport`, detail: r`On présente, on décrit et on commente les résultats.` },
          ] } },
        { titre: 'La statistique descriptive : la définition',
          texte: r`<p class="idee">Tu as 120 questionnaires remplis. Personne ne lira 120 lignes : il faut les condenser.</p>
            <div class="regle"><b>Définition.</b> La statistique descriptive regroupe les méthodes utilisées pour <b>organiser, résumer et présenter</b> les données de manière claire et pertinente, <b>sans tirer de conclusions au-delà des données elles-mêmes</b>.</div>
            <p>Le cours la résume en trois verbes : <b>R</b>ésumer, <b>S</b>implifier, <b>D</b>écrire.</p>`,
          visuel: { type: 'schema', forme: 'colonnes', items: [
            { nom: 'R : Résumer', points: [r`Condense de grands ensembles de données en quelques chiffres clés.`] },
            { nom: 'S : Simplifier', points: [r`Rend les tendances et les régularités faciles à repérer d'un coup d'œil.`] },
            { nom: 'D : Décrire', points: [r`Saisit la tendance centrale, la dispersion et la forme des données.`] },
          ] } },
        { titre: 'Descriptive ou inférentielle ?',
          texte: r`<p class="idee">La statistique descriptive répond à une seule question : <b>« À quoi ressemblent les données ? »</b></p>
            <p>Elle ne répond pas à « Pourquoi ? » ni à « Que va-t-il se passer ensuite ? ». Ce rôle revient à la <b>statistique inférentielle</b>.</p>
            <div class="piege"><b>Piège.</b> Dire « 56,67 % des répondants sont des femmes » est descriptif. Dire « donc 56,67 % de tous les étudiants sont des femmes » ou « parce que… » va au-delà des données : ce n'est plus de la statistique descriptive.</div>`,
          visuel: { type: 'schema', forme: 'colonnes', items: [
            { nom: 'Statistique descriptive', points: [r`« À quoi ressemblent les données ? »`, r`Organiser, résumer, présenter`, r`Aucune conclusion au-delà des données elles-mêmes`] },
            { nom: 'Statistique inférentielle', points: [r`« Pourquoi ? »`, r`« Que va-t-il se passer ensuite ? »`, r`Elle va au-delà des données observées`] },
          ] } },
        { titre: "L'analyse univariée : une colonne à la fois",
          texte: r`<div class="regle"><b>Définition.</b> « Uni » signifie un seul. L'analyse univariée <b>examine une seule variable à la fois</b> (sa distribution, sa valeur centrale et sa dispersion), sans s'intéresser aux relations avec les autres variables.</div>
            <p>Dans la base de données, une variable est une colonne. Exemple du cours :</p>
            <table><tr><th>ID</th><th>Âge</th><th>Ville</th><th>Score</th></tr>
            <tr><td>1</td><td><b>29</b></td><td>Lyon</td><td>88</td></tr><tr><td>2</td><td><b>34</b></td><td>Paris</td><td>92</td></tr><tr><td>3</td><td><b>41</b></td><td>Toulouse</td><td>76</td></tr><tr><td>4</td><td><b>25</b></td><td>Nancy</td><td>81</td></tr><tr><td>5</td><td><b>38</b></td><td>Lyon</td><td>95</td></tr></table>
            <p>L'analyse univariée de la variable « Âge » ne porte que sur cette colonne (sa moyenne, sa dispersion et sa distribution), de façon isolée.</p>`,
          visuel: { type: 'schema', forme: 'colonnes', items: [
            { nom: 'Univariée', points: [r`Une variable`, r`Exemple : « âge »`] },
            { nom: 'Bivariée', points: [r`Deux variables`, r`Exemple : « âge et revenu »`] },
            { nom: 'Multivariée', points: [r`Trois variables ou plus, ensemble`] },
          ] } },
        { titre: 'Les principales analyses univariées',
          texte: r`<p>Le cours en retient quatre :</p>
            <ul><li><b>Fréquences et proportions</b></li><li><b>Mode</b></li><li><b>Moyenne</b></li><li><b>Médiane</b></li></ul>
            <div class="regle">Mode, moyenne et médiane forment les <b>mesures de tendance centrale</b>.</div>
            <p class="note">Moyen de s'en souvenir : on <b>compte</b> d'abord (fréquences, proportions), puis on cherche la <b>valeur typique</b> (mode, moyenne, médiane).</p>` },
        { titre: 'À toi',
          question: { enonce: r`Pour décrire ton échantillon, tu présentes l'âge moyen des répondants, puis leur répartition par genre. Quel type d'analyse fais-tu ?`, choix: ['Deux analyses univariées', 'Une analyse bivariée, puisque deux variables sont en jeu', 'Une analyse multivariée'], bonne: 0,
            pourquoi: [r`Chaque variable est décrite seule, sans chercher de lien entre l'âge et le genre : ce sont deux analyses univariées.`, r`Bivariée voudrait dire étudier le lien entre les deux (l'âge moyen selon le genre, par exemple). Ici on les décrit l'une après l'autre.`, r`Multivariée : liens entre plusieurs variables. Aucun lien n'est étudié ici.`] } },
      ],
      formules: [
        { titre: 'Statistique descriptive', quand: "Méthodes utilisées pour organiser, résumer et présenter les données de manière claire et pertinente, sans tirer de conclusions au-delà des données elles-mêmes. Question : « À quoi ressemblent les données ? »", mots: 'statistique descriptive définition organiser résumer présenter' },
        { titre: 'Résumer, Simplifier, Décrire', quand: "Résumer : condenser en quelques chiffres clés. Simplifier : rendre tendances et régularités faciles à repérer. Décrire : saisir la tendance centrale, la dispersion et la forme des données.", mots: 'R S D résumer simplifier décrire' },
        { titre: 'Statistique inférentielle', quand: "Elle répond à « Pourquoi ? » et « Que va-t-il se passer ensuite ? ». Ce n'est pas le rôle de la statistique descriptive.", mots: 'inférentielle pourquoi conclusion' },
        { titre: 'Analyse univariée', quand: "Examine une seule variable à la fois (distribution, valeur centrale, dispersion), sans s'intéresser aux relations avec les autres variables. « Uni » = un seul.", mots: 'univariée une variable colonne' },
        { titre: 'Univariée, bivariée, multivariée', quand: "Une variable (« âge ») ; deux variables (« âge et revenu ») ; trois variables ou plus, ensemble.", mots: 'univariée bivariée multivariée' },
        { titre: "Les étapes de l'analyse des données", quand: "1. Vérifier et préparer la base de données. 2. Analyses univariées. 3. Analyses bivariées (ou multivariées). 4. Rédiger le rapport.", mots: 'étapes analyse données ordre' },
      ],
      cartes: [
        { recto: r`À quelle question répond la statistique descriptive ?`, verso: r`« À quoi ressemblent les données ? » Pas « Pourquoi ? » ni « Que va-t-il se passer ensuite ? » (statistique inférentielle).` },
        { recto: r`Que veulent dire R, S, D ?`, verso: r`Résumer (quelques chiffres clés), Simplifier (tendances faciles à repérer), Décrire (tendance centrale, dispersion, forme).` },
        { recto: r`Qu'est-ce que l'analyse univariée ?`, verso: r`Elle examine une seule variable à la fois, sans s'intéresser aux relations avec les autres variables.` },
        { recto: r`Univariée, bivariée, multivariée : combien de variables ?`, verso: r`Une ; deux ; trois ou plus, ensemble.` },
        { recto: r`Quelles sont les principales analyses univariées ?`, verso: r`Fréquences et proportions, mode, moyenne, médiane (ces trois dernières : mesures de tendance centrale).` },
        { recto: r`À quoi servent les analyses univariées dans l'analyse des données ?`, verso: r`Décrire la base de données, donner une première idée des résultats, créer des tableaux et des graphiques.` },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'frequences', nom: 'Fréquences et proportions',
      etapes: [
        { titre: 'Compter qui a répondu quoi',
          texte: r`<p class="idee">Première chose à faire avec une question fermée : compter combien de personnes ont choisi chaque réponse.</p>
            <div class="regle"><b>Fréquence :</b> nombre d'individus de l'échantillon ayant répondu la modalité $x_i$. La fréquence est la <b>somme</b> de tous les individus ayant répondu cette modalité.</div>
            <p>Une <b>modalité</b> est une réponse possible. Exemple du cours : la question 1 de l'enquête sur la cantine, « How often do you eat a meal at the university canteen? », a six modalités. Glisse sur le graphique pour lire la fréquence de chacune.</p>`,
          visuel: batons(Q1_NOMS, Q1_FREQ, (nom, u) => r`<b>${nom}</b> : fréquence ${u}<small>${u} étudiants sur 120 ont choisi cette modalité, soit ${nb(u / 120 * 100, 2)} %</small>`, { choisi: 5 }) },
        { titre: 'La proportion : le poids de chaque réponse',
          texte: r`<div class="regle"><b>Proportion</b> des individus de l'échantillon ayant répondu avec la modalité $x_i$ : il suffit de <b>diviser la fréquence par la taille de l'échantillon</b>.
            $$\text{proportion} = \dfrac{\text{fréquence}}{\text{taille de l'échantillon}}$$</div>
            <p>La proportion peut s'exprimer sous <b>forme décimale</b> ou en <b>pourcentage</b>. Pour passer au pourcentage, on multiplie par 100.</p>
            <p>Exemple : 35 étudiants sur 120 vont à la cantine 3 à 4 fois par semaine. $\dfrac{35}{120} \approx 0{,}2917$, soit $29{,}17\,\%$.</p>`,
          visuel: { type: 'schema', forme: 'colonnes', items: [
            { nom: 'Fréquence', points: [r`Un <b>nombre d'individus</b>`, r`Exemple : 35 répondants`, r`Reflète la distribution réelle des observations`] },
            { nom: 'Proportion', points: [r`Fréquence divisée par la taille de l'échantillon`, r`Exemple : 0,2917 ou 29,17 %`, r`Exprime le poids relatif de chaque catégorie`] },
          ] } },
        { titre: 'Pourquoi une fréquence seule ne suffit pas',
          texte: r`<p class="idee">« 9 personnes ont répondu oui. » C'est beaucoup ou c'est peu ? Impossible à dire sans la taille de l'échantillon.</p>
            <p>Les fréquences reflètent la distribution réelle des observations dans l'échantillon. Cependant, elles peuvent être <b>peu informatives</b> si la taille de l'échantillon n'est pas indiquée. Une même fréquence (par exemple 9) peut représenter une petite ou une grande proportion de répondants, selon que l'échantillon est petit ($n = 18$) ou grand ($n = 100$).</p>
            <div class="regle">Les proportions sont souvent plus faciles à communiquer et à interpréter car elles expriment le <b>poids relatif</b> de chaque catégorie. Elles restent compréhensibles même lorsque la taille de l'échantillon n'est pas explicitement indiquée.</div>
            <p class="note">Fais glisser le point : la fréquence reste 9, seule la taille de l'échantillon change.</p>`,
          visuel: { type: 'courbe', x: [10, 120], y: [0, 100], axes: ['taille n', '%'],
            courbes: [{ f: x => 900 / x }],
            point: { x: 18, min: 10, max: 120, pas: 1 },
            reperes: [{ x: 18, y: 50, nom: 'n = 18' }, { x: 100, y: 9, nom: 'n = 100', dessus: true }],
            lecture: ({ x, y }) => r`9 répondants sur ${Math.round(x)} = ${nb(y, 1)} %<small>même fréquence, proportion très différente</small>` } },
        { titre: 'Exemple résolu : le genre des répondants',
          texte: r`<p>Question 11 de l'enquête, 120 réponses : Female 68, Male 49, Not binary 3.</p>`,
          lignes: [
            [r`Female : 68 répondants sur 120.`, r`\dfrac{68}{120} \approx 0{,}5667 = 56{,}67\,\%`],
            [r`Male : 49 sur 120.`, r`\dfrac{49}{120} \approx 0{,}4083 = 40{,}83\,\%`],
            [r`Not binary : 3 sur 120. De tête : 3 sur 120, c'est 1 sur 40, donc 2,5 %.`, r`\dfrac{3}{120} = 0{,}025 = 2{,}5\,\%`],
            [r`Contrôle : les proportions font 100 % au total.`, r`56{,}67 + 40{,}83 + 2{,}5 = 100`],
          ] },
        { titre: 'Lire un tableau de fréquences',
          texte: r`<p>Devant un tableau de fréquences, le cours te fait poser quatre questions :</p>
            <ul><li>Quelles tendances dans la distribution des réponses ?</li><li>Quelle catégorie est la <b>plus</b> fréquente ? Laquelle est la <b>moins</b> fréquente ?</li><li>Que suggèrent ces fréquences sur le comportement étudié ?</li><li>Comment interpréter les différences entre catégories ?</li></ul>
            <p>Pour la question 1 : les valeurs 1 et 2 (« Never », « Less than once a month ») sont les moins présentes, 9 répondants chacune. De nombreux participants ont répondu la valeur 5 (« 3-4 time a week », 35 répondants).</p>
            <div class="regle"><b>Contrôle :</b> la somme des fréquences = la taille de l'échantillon. Ici $9 + 9 + 18 + 29 + 35 + 20 = 120$.</div>
            <p><b>Phrase d'interprétation type</b> (exemple rédigé pour t'entraîner, le cours n'écrit pas ce commentaire) <b>:</b> « La réponse la plus fréquente est “3-4 time a week” (29,17 % des répondants) ; seuls 7,5 % ne vont jamais à la cantine. »</p>` },
        { titre: 'Les pièges',
          texte: r`<div class="piege"><b>Piège 1.</b> Dans ce cours, la <b>fréquence</b> est un <b>nombre d'individus</b> (35), pas un pourcentage. Le pourcentage s'appelle la <b>proportion</b> (29,17 %).</div>
            <div class="piege"><b>Piège 2.</b> Ne confonds pas la <b>modalité</b> (la réponse : « 3-4 time a week ») et sa <b>fréquence</b> (le nombre de personnes : 35).</div>
            <div class="piege"><b>Piège 3.</b> La proportion est <b>influencée par les données manquantes</b> : pour une analyse fiable, il convient d'exclure les données manquantes. C'est l'objet d'une notion à part, plus loin.</div>` },
        { titre: 'À toi',
          question: { enonce: r`Dans un échantillon de 120 personnes sans donnée manquante, la modalité « Seul(e) » représente 15 %. Combien de personnes l'ont choisie ?`, choix: ['18', '15', '8'], bonne: 0,
            pourquoi: [r`Fréquence = proportion × taille de l'échantillon : 0,15 × 120 = 18.`, r`15 est la proportion en pourcentage, pas le nombre de personnes.`, r`Tu as divisé 120 par 15. Il faut multiplier 120 par 0,15.`] } },
      ],
      formules: [
        { titre: 'Fréquence', quand: "Nombre d'individus de l'échantillon ayant répondu la modalité xi. C'est la somme de tous les individus ayant répondu cette modalité.", mots: 'fréquence nombre individus modalité' },
        { tex: r`\text{proportion} = \dfrac{\text{fréquence}}{\text{taille de l'échantillon}}`, quand: "Proportion des individus ayant répondu une modalité. S'exprime sous forme décimale ou en pourcentage (multiplier par 100).", mots: 'proportion pourcentage fréquence taille échantillon' },
        { titre: 'Pourquoi les proportions', quand: "Elles expriment le poids relatif de chaque catégorie et restent compréhensibles même sans la taille de l'échantillon. Une fréquence seule (9) peut être une grande part (n = 18) ou une petite (n = 100).", mots: 'proportion poids relatif communiquer' },
        { titre: 'Contrôle du tableau', quand: "Sans données manquantes, la somme des fréquences est égale à la taille de l'échantillon, et les proportions font 100 %.", mots: 'somme fréquences taille échantillon contrôle' },
      ],
      cartes: [
        { recto: r`Qu'est-ce que la fréquence d'une modalité ?`, verso: r`Le nombre d'individus de l'échantillon ayant répondu cette modalité.` },
        { recto: r`Comment calcule-t-on une proportion ?`, verso: r`On divise la fréquence par la taille de l'échantillon. Elle s'exprime en décimal ou en pourcentage.` },
        { recto: r`Pourquoi préférer les proportions pour communiquer ?`, verso: r`Elles expriment le poids relatif de chaque catégorie et restent compréhensibles même sans la taille de l'échantillon.` },
        { recto: r`9 répondants sur $n = 18$, puis 9 sur $n = 100$ : quelles proportions ?`, verso: r`50 % puis 9 %. Même fréquence, proportion très différente.` },
        { recto: r`À quoi doit être égale la somme des fréquences ?`, verso: r`À la taille de l'échantillon, s'il n'y a pas de données manquantes.` },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'pivot', nom: 'Le tableau croisé (Excel hors épreuve)',
      etapes: [
        { titre: "L'outil qui compte à ta place",
          texte: r`<p class="idee">Compter 120 réponses à la main, variable par variable, serait long. Excel le fait automatiquement.</p>
            <div class="regle">Une <b>PivotTable</b> (« Tableau croisé dynamique » en français) est un outil Excel qui permet de <b>résumer, d'organiser et d'analyser rapidement de grandes quantités de données, sans avoir à écrire de formules</b>.</div>
            <p>La base de données du cours, « L6 - Descriptive Statistics Database », s'appuie sur l'enquête « Student Satisfaction with the University Canteen ». Elle comprend <b>14 variables</b> (certaines échelles de Likert devant être condensées en une seule variable, comme vu au cours précédent) et <b>120 observations</b>.</p>` },
        { titre: 'Créer la PivotTable',
          horsEpreuve: "Excel : hors épreuve, retiens seulement l'idée générale",
          texte: r`<p>Exemple : la colonne B, variable <b>Q1_ConsumptionFreq</b>. Clique sur chaque étape.</p>`,
          visuel: { type: 'schema', forme: 'etapes', titre: "Du clic au tableau", items: [
            { nom: r`Sélectionner la colonne de la variable`, detail: r`Ici la colonne B, qui contient les réponses à la question « How often do you eat a meal at the university canteen? ».` },
            { nom: r`Onglet « Insert » (Insertion)`, detail: r`C'est dans cet onglet que se trouve l'outil.` },
            { nom: r`« PivotTable » (Tableau croisé dynamique)`, detail: r`Une fenêtre s'ouvre. Elle affiche la plage de données à analyser (Excel a repris la colonne B) et l'emplacement où la PivotTable sera créée.` },
            { nom: r`Garder « New Worksheet », puis OK`, detail: r`Option par défaut recommandée : le tableau est créé dans une nouvelle feuille, ce qui facilite la lecture et la gestion de l'analyse. Tu peux renommer cette feuille (double-clic) pour organiser ton fichier.` },
            { nom: r`Glisser la variable dans « Rows » et « Values »`, detail: r`Dans le menu à droite, on fait glisser Q1_ConsumptionFreq dans les champs « Rows » (Lignes) et « Values » (Valeurs). Le tableau apparaît à gauche.` },
          ] } },
        { titre: 'Le piège : Excel additionne au lieu de compter',
          horsEpreuve: "Excel : hors épreuve, retiens seulement l'idée générale",
          texte: r`<p>Par défaut, le tableau obtenu <b>ne présente pas l'information recherchée</b>. Au lieu d'afficher la fréquence de chaque catégorie de réponse, il se contente de faire la <b>somme des valeurs</b> de la colonne.</p>
            <table><tr><th>Row Labels</th><th>Sum of Q1_ConsumptionFreq</th></tr>
            <tr><td>1</td><td>9</td></tr><tr><td>2</td><td>18</td></tr><tr><td>3</td><td>54</td></tr><tr><td>4</td><td>116</td></tr><tr><td>5</td><td>175</td></tr><tr><td>6</td><td>120</td></tr><tr><td><b>Grand Total</b></td><td><b>492</b></td></tr></table>
            <p>Exemple : 35 étudiants ont répondu le code 5. Excel affiche $35 \times 5 = 175$. Ce nombre n'a aucun sens.</p>
            <div class="piege"><b>Indice.</b> L'en-tête dit « <b>Sum of</b> » et le Grand Total (492) dépasse la taille de l'échantillon (120). Il faut « <b>Count of</b> ».</div>`,
          visuel: { type: 'schema', forme: 'colonnes', items: [
            { nom: '« Sum » (par défaut)', points: [r`Additionne les codes`, r`Ligne 5 : 175`, r`Grand Total : 492`, r`Inutilisable`] },
            { nom: '« Count » (à choisir)', points: [r`Compte les réponses`, r`Ligne 5 : 35`, r`Grand Total : 120`, r`Ce sont les fréquences`] },
          ] } },
        { titre: 'Obtenir les fréquences : « Count »',
          horsEpreuve: "Excel : hors épreuve, retiens seulement l'idée générale",
          texte: r`<p>Il faut préciser comment Excel doit résumer les données :</p>
            <ol><li>Sélectionne la variable dans le champ « Values ».</li><li>Clic droit : un menu apparaît.</li><li>Sélectionne « <b>Field settings</b> » (Paramètres des champs de valeurs).</li><li>Sous le menu « <b>Summarize by</b> » (Synthèse des valeurs), sélectionne « <b>Count</b> » (Nombre), puis OK.</li></ol>
            <table><tr><th>Row Labels</th><th>Count of Q1_ConsumptionFreq</th></tr>
            <tr><td>1</td><td>9</td></tr><tr><td>2</td><td>9</td></tr><tr><td>3</td><td>18</td></tr><tr><td>4</td><td>29</td></tr><tr><td>5</td><td>35</td></tr><tr><td>6</td><td>20</td></tr><tr><td>(blank)</td><td></td></tr><tr><td><b>Grand Total</b></td><td><b>120</b></td></tr></table>
            <p>Cette fois, le tableau indique bien la fréquence de chaque catégorie de réponse.</p>` },
        { titre: 'Rendre le tableau lisible : les libellés',
          texte: r`<p class="idee">« 1, 2, 3, 4, 5, 6 » : en l'état, ces valeurs sont peu informatives. Il faut personnaliser le tableau pour le rendre plus lisible.</p>
            <p>Pour chaque valeur, on ajoute l'option de réponse correspondante du questionnaire :</p>
            <table><tr><th>Row Labels</th><th>Count of Q1_ConsumptionFreq</th></tr>
            <tr><td>1 / Never</td><td>9</td></tr><tr><td>2 / Less than once a month</td><td>9</td></tr><tr><td>3 / 1-3 times a month</td><td>18</td></tr><tr><td>4 / 1-2 time a week</td><td>29</td></tr><tr><td>5 / 3-4 time a week</td><td>35</td></tr><tr><td>6 / 5 or more time a week</td><td>20</td></tr><tr><td><b>Grand Total</b></td><td><b>120</b></td></tr></table>
            <div class="regle">Pour connaître la signification de chaque valeur, on se réfère à la <b>feuille de codebook</b> ou au <b>questionnaire original</b> de l'enquête.</div>
            <p>Avec ces libellés, le tableau devient beaucoup plus informatif, plus facile à interpréter et plus accessible pour les lecteurs.</p>` },
        { titre: 'Passer des fréquences aux proportions',
          horsEpreuve: "Excel : hors épreuve, retiens seulement l'idée générale",
          texte: r`<p>Un simple ajustement de la PivotTable convertit les fréquences en proportions. Exemple avec <b>Q11_Gender</b>.</p>
            <table><tr><th>Row Labels</th><th>Fréquences</th><th>% of Grand Total</th></tr>
            <tr><td>1 / Female</td><td>68</td><td>56,67 %</td></tr><tr><td>2 / Male</td><td>49</td><td>40,83 %</td></tr><tr><td>3 / Not binary</td><td>3</td><td>2,50 %</td></tr><tr><td>(blank)</td><td></td><td>0,00 %</td></tr><tr><td><b>Grand Total</b></td><td><b>120</b></td><td><b>100,00 %</b></td></tr></table>`,
          visuel: { type: 'schema', forme: 'etapes', titre: 'Afficher des proportions', items: [
            { nom: r`Copier la PivotTable`, detail: r`On fait d'abord une copie du tableau, afin de conserver les deux versions des résultats : l'une affichant les fréquences, l'autre les proportions. On travaille sur le second tableau.` },
            { nom: r`Champ « Values », clic droit, « Field settings »`, detail: r`Même chemin que pour passer en « Count » : Paramètres des champs de valeurs.` },
            { nom: r`« Show data as » (Afficher les valeurs)`, detail: r`C'est le deuxième bouton de la fenêtre, à côté de « Summarize by ».` },
            { nom: r`« % of Grand Total » (% du total général), puis OK`, detail: r`Chaque fréquence est divisée par le Grand Total. On lit le pourcentage de répondants dans chaque catégorie.` },
          ] } },
        { titre: 'À toi',
          question: { enonce: r`Ton tableau de fréquences affiche les lignes 1, 2, 3, 4, 5, 6. Que fais-tu pour le rendre lisible ?`,
            choix: [r`Remplacer chaque code par l'option de réponse du questionnaire`, r`Calculer la moyenne des codes et l'ajouter en bas du tableau`, r`Supprimer les lignes des modalités les moins fréquentes`], bonne: 0,
            pourquoi: [r`En l'état, les codes sont peu informatifs. On ajoute, pour chaque valeur, l'option de réponse correspondante, trouvée dans la feuille de codebook ou dans le questionnaire original.`,
              r`Une moyenne de codes n'a pas de sens pour une variable qualitative, et elle ne dit toujours pas ce que signifie chaque code.`,
              r`On ne retire pas de modalités : le tableau doit montrer toute la distribution. Le problème, ce sont les codes sans libellé.`] } },
      ],
      formules: [
        { titre: 'Proportions : « % of Grand Total »', quand: "« Field settings », « Show data as » (Afficher les valeurs), « % of Grand Total » (% du total général). Faire d'abord une copie du tableau des fréquences.", mots: 'show data as grand total proportions pourcentage' },
        { titre: 'Libellés explicites', quand: "Remplacer les codes (1, 2, 3…) par les options de réponse, grâce à la feuille de codebook ou au questionnaire original. Le tableau devient plus informatif et plus accessible.", mots: 'codebook libellés questionnaire lisible' },
      ],
      cartes: [
        { recto: r`Qu'est-ce qu'une PivotTable ?`, verso: r`Un outil Excel (Tableau croisé dynamique) qui résume, organise et analyse rapidement de grandes quantités de données, sans écrire de formules.` },
        { recto: r`Où trouver la signification des codes 1, 2, 3… ?`, verso: r`Dans la feuille de codebook ou dans le questionnaire original de l'enquête.` },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'manquantes', nom: 'Données manquantes et valid percentages',
      etapes: [
        { titre: 'La ligne « (blank) »',
          texte: r`<p class="idee">Tout le monde ne répond pas à toutes les questions. Une cellule vide dans la base, c'est une <b>donnée manquante</b>.</p>
            <p>Dans une PivotTable, la dernière ligne « <b>(blank)</b> » (vide) correspond à ces cellules vides.</p>
            <p>Pour Q1_ConsumptionFreq : aucune cellule vide enregistrée pour cette variable. La preuve :</p>
            <div class="regle"><b>Somme des fréquences = taille de l'échantillon.</b> Grand Total = 120 et $n = 120$ : aucune donnée manquante.</div>` },
        { titre: 'Repérer des données manquantes',
          texte: r`<p>Question 4, Conviviality : « Dans quelles conditions consommez-vous habituellement votre repas ? »</p>
            <table><tr><th>Row Labels</th><th>Count of Q4_Conviviality</th></tr>
            <tr><td>1 / Alone</td><td>9</td></tr><tr><td>2 / With one friend</td><td>20</td></tr><tr><td>3 / With a small group of friends (2-4 people)</td><td>35</td></tr><tr><td>4 / with a large group of friends (5+)</td><td>16</td></tr><tr><td>5 / With classmates for academic purposes</td><td>31</td></tr><tr><td>(blank)</td><td></td></tr><tr><td><b>Grand Total</b></td><td><b>111</b></td></tr></table>
            <p>La somme des fréquences est <b>inférieure</b> à la taille de l'échantillon ($n = 120$).</p>
            <div class="regle">Cela signifie que nous avons des <b>données manquantes</b>, qu'il faut <b>mentionner dans le rapport</b>.</div>`,
          visuel: { type: 'schema', forme: 'colonnes', items: [
            { nom: 'Q1 et Q11', points: [r`Grand Total = 120`, r`Égal à la taille de l'échantillon`, r`Aucune donnée manquante`] },
            { nom: 'Q4_Conviviality', points: [r`Grand Total = 111`, r`Inférieur à la taille de l'échantillon`, r`9 données manquantes, à mentionner`] },
          ] } },
        { titre: 'Compter les données manquantes',
          texte: r`<p>Deux façons, d'après le cours :</p>
            <ul><li><b>Manuellement</b>, avec la formule : <div class="regle">taille de l'échantillon − Grand Total = données manquantes</div> Dans ce cas : $120 - 111 = 9$.</li>
            <li>Ou avec une fonction Excel qui compte les cellules vides (manipulation hors épreuve).</li></ul>` },
        { titre: 'La base du calcul change le pourcentage',
          texte: r`<p class="idee">20 personnes ont répondu « With one friend ». 20 sur combien ?</p>
            <p>Voici Q4_Conviviality en « % of Grand Total » : Alone 8,11 % ; With one friend 18,02 % ; With a small group of friends 31,53 % ; with a large group of friends 14,41 % ; With classmates for academic purposes 27,93 % ; (blank) 0,00 % ; Grand Total 100,00 %.</p>
            <p><b>Important :</b> les proportions sont calculées <b>uniquement sur les données disponibles</b>. Seuls 111 des 120 participants ont répondu à la question.</p>
            <p>Sur l'échantillon total, la formule du cours est $\dfrac{\text{Frequency} \times 100}{\text{Total sample size}}$ :</p>
            <table><tr><th>Base</th><th>Calcul</th><th>« With one friend »</th></tr>
            <tr><td>Répondants valides (111)</td><td>20 × 100 / 111</td><td>18,02 %</td></tr><tr><td>Échantillon total (120)</td><td>20 × 100 / 120</td><td>16,7 %</td></tr></table>
            <div class="regle">Les proportions sont <b>affectées par les données manquantes</b>. Calculées sur l'ensemble de l'échantillon ($n = 120$), elles seraient différentes.</div>
            <p class="note">Fais glisser le point de 111 à 120 : plus la base est grande, plus le pourcentage baisse.</p>`,
          visuel: { type: 'courbe', x: [110, 121], y: [16, 18.5], axes: ['base du calcul', '%'],
            courbes: [{ f: x => 2000 / x }],
            point: { x: 111, min: 111, max: 120, pas: 1 },
            lecture: ({ x, y }) => { const b = Math.round(x); return r`« With one friend » : 20 sur ${b} = ${nb(y, 2)} %<small>${b === 111 ? 'base = répondants valides : le « valid percentage » affiché par Excel' : b === 120 ? "base = échantillon total, données manquantes comprises" : 'entre les deux bases'}</small>`; } } },
        { titre: 'Casewise deletion et valid percentages',
          texte: r`<div class="regle">Par défaut, Excel <b>exclut les réponses manquantes</b> lors du calcul des pourcentages dans une PivotTable. Cette approche est appelée <b>casewise deletion</b>. Elle produit ce que l'on appelle couramment des <b>valid percentages</b>, c'est-à-dire des pourcentages calculés uniquement sur les répondants ayant fourni une réponse valide à la question.</div>
            <p>C'est cohérent avec la règle vue plus haut : pour une analyse fiable, il convient d'exclure les données manquantes.</p>
            <div class="piege"><b>Attention, deux séances se contredisent.</b> En séance 5, la suppression par liste (<i>casewise</i>) retire le répondant de toutes les analyses, et le cours dit qu'Excel utilise la suppression <b>par paire</b> (<i>pairwise</i>). Ici, la diapositive 26 appelle <b>casewise deletion</b> l'exclusion des manquantes dans les pourcentages d'une variable. Si on t'interroge sur les <i>valid percentages</i>, réponds avec le mot de cette diapositive : casewise deletion.</div>
            <p><b>Phrase type pour le rapport</b> (exemple rédigé pour t'entraîner, pas une phrase du cours) <b>:</b> « 31,53 % des répondants mangent avec un petit groupe d'amis (pourcentages calculés sur les 111 réponses valides ; 9 données manquantes). »</p>` },
        { titre: "Une option absente n'est pas une donnée manquante",
          texte: r`<p>Question 11, Gender : Female 68, Male 49, Not binary 3, Grand Total <b>120</b>.</p>
            <p>Seules 3 des 4 valeurs possibles de la variable apparaissent. L'option « Prefer not to say » n'apparaît pas : cela signifie qu'<b>aucun participant n'a choisi cette option</b>.</p>
            <div class="piege"><b>Piège.</b> Une modalité que personne n'a choisie n'est pas une donnée manquante. Le seul test, c'est le Grand Total : ici il est égal à la taille de l'échantillon, donc aucune donnée manquante.</div>` },
        { titre: 'À toi',
          question: { enonce: r`Une question a reçu 111 réponses valides pour un échantillon de 120. Une modalité compte 37 réponses. Quel valid percentage rapportes-tu ?`, choix: ['33,33 %', '30,83 %', '37 %'], bonne: 0,
            pourquoi: [r`Un valid percentage se calcule sur les seules réponses valides : 37 ÷ 111 = 1/3, soit 33,33 %.`, r`37 ÷ 120 = 30,83 % : c'est le pourcentage sur l'échantillon total, pas le valid percentage.`, r`37 est la fréquence : il faut encore la diviser par le nombre de réponses valides.`] } },
      ],
      formules: [
        { tex: r`\text{données manquantes} = \text{taille de l'échantillon} - \text{Grand Total}`, quand: "Calcul manuel. Exemple Q4_Conviviality : 120 − 111 = 9.", mots: 'données manquantes grand total countblank nb.vide' },
        { titre: 'Repérer les données manquantes', quand: "Somme des fréquences inférieure à la taille de l'échantillon : il y a des données manquantes, à mentionner dans le rapport. Somme égale : aucune.", mots: 'blank manquantes somme fréquences rapport' },
        { titre: 'Casewise deletion', quand: "Approche qui exclut les réponses manquantes lors du calcul des pourcentages.", mots: 'casewise deletion exclure manquantes' },
        { titre: 'Valid percentages', quand: "Pourcentages calculés uniquement sur les répondants ayant fourni une réponse valide à la question. Exemple : 20 sur 111 = 18,02 % (et non 20 sur 120 = 16,7 %).", mots: 'valid percentages pourcentages valides' },
        { titre: 'Option non choisie', quand: "Une modalité qui n'apparaît pas dans le tableau (« Prefer not to say ») n'a été choisie par aucun participant. Ce n'est pas une donnée manquante.", mots: 'modalité absente prefer not to say' },
      ],
      cartes: [
        { recto: r`Comment sait-on qu'une variable a des données manquantes ?`, verso: r`La somme des fréquences (Grand Total) est inférieure à la taille de l'échantillon.` },
        { recto: r`Comment calculer le nombre de données manquantes ?`, verso: r`Taille de l'échantillon − somme des fréquences (Grand Total) : 120 − 111 = 9.` },
        { recto: r`Qu'est-ce que la casewise deletion ?`, verso: r`L'exclusion des réponses manquantes lors du calcul des pourcentages. Excel le fait par défaut dans une PivotTable.` },
        { recto: r`Que sont les valid percentages ?`, verso: r`Des pourcentages calculés uniquement sur les répondants ayant fourni une réponse valide à la question.` },
        { recto: r`« With one friend » : 20 réponses. Pourquoi 18,02 % et pas 16,7 % ?`, verso: r`C'est un valid percentage : 20 sur les 111 réponses valides, pas sur les 120 de l'échantillon total.` },
        { recto: r`« Prefer not to say » n'apparaît pas dans le tableau. Pourquoi ?`, verso: r`Aucun participant n'a choisi cette option. Ce n'est pas une donnée manquante.` },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'graphiques', nom: 'Graphique en secteurs ou en barres',
      etapes: [
        { titre: 'Pourquoi un graphique ?',
          texte: r`<p class="idee">Un tableau se lit ligne par ligne. Un bon graphique se comprend en un coup d'œil.</p>
            <p>Les fréquences et les proportions peuvent être présentées non seulement sous forme de tableaux, mais aussi sous forme de <b>graphiques</b>, qui permettent de résumer et de visualiser les données de manière <b>claire, concise et facile à lire</b>.</p>
            <div class="regle">Excel propose un large éventail d'options graphiques. Il est important de choisir le type de graphique le plus adapté <b>selon la nature des données et l'objectif de l'analyse</b>.</div>
            <p>On combine les résultats d'une PivotTable avec la fonction graphique d'Excel.</p>` },
        { titre: 'Construire un graphique en secteurs (pie chart)',
          horsEpreuve: "Excel : hors épreuve, retiens seulement l'idée générale",
          texte: r`<p>Exemple du cours : la variable 11, Gender. Clique sur chaque étape.</p>`,
          visuel: { type: 'schema', forme: 'etapes', titre: 'Le pie chart, pas à pas', items: [
            { nom: r`Sélectionner le tableau contenant les pourcentages`, detail: r`On part de la PivotTable en « % of Grand Total ».` },
            { nom: r`Onglet « Insert », symbole « Pie chart »`, detail: r`On sélectionne le premier graphique proposé. Excel génère un graphique par défaut, intitulé « Total ».` },
            { nom: r`Changer le titre`, detail: r`« Total » ne dit rien. On écrit un titre qui illustre le contenu : « Gender ».` },
            { nom: r`Ajouter des étiquettes de données`, detail: r`On sélectionne le graphique, clic droit, « Add Data Labels ». Les pourcentages s'affichent sur les secteurs : 56,67 %, 40,83 %, 2,50 %.` },
            { nom: r`Modifier la mise en forme`, detail: r`Titre, étiquettes et légende : dans l'exemple, la taille de police est augmentée et le gras appliqué pour rendre l'information plus visible.` },
          ] } },
        { titre: 'Enlever « (blank) » et choisir les couleurs',
          texte: r`<p>Même après la mise en forme, le graphique affiche encore « 0,00 % » et « (blank) » dans la légende. Or il n'y a <b>pas de données manquantes</b> pour cette variable : il faut donc supprimer sa référence du graphique et de la légende.</p>
            <p class="note">Dans Excel, on filtre la ligne « (blank) » du tableau et on change la palette de couleurs : manipulation hors épreuve.</p>
            <div class="regle">Choisis les couleurs de manière à <b>maximiser la lisibilité</b>.</div>` },
        { titre: 'Passer au graphique en barres (bar chart)',
          horsEpreuve: "Excel : hors épreuve, retiens seulement l'idée générale",
          texte: r`<p>Même si le graphique en secteurs (pie chart) est adapté, tu peux aussi utiliser un autre type de graphique : le graphique en barres (bar chart).</p>
            <p>Dans Excel, on change simplement le type du graphique, puis on améliore sa lisibilité.</p>
            <p class="note">Le cours montre ensuite le même résultat en graphique en ligne 3D et demande : « Choisiriez-vous ce graphique plutôt que le graphique en secteurs ou en barres ? ». La réponse n'est pas écrite sur la diapositive. Le critère du cours reste le même : choisir les graphiques les plus <b>lisibles</b>, pas les plus jolis.</p>` },
        { titre: 'Trier les barres',
          texte: r`<p>Variable 3, Type of formula : six modalités. Le graphique en barres est fait, avec étiquettes de données, police agrandie et texte en gras. Une amélioration reste possible.</p>
            <div class="regle">Pour améliorer la visualisation des données, tu peux <b>trier les résultats de la modalité la plus fréquente à la moins fréquente</b>.</div>
            <p class="note">Le clic pour trier dans Excel est hors épreuve : retiens seulement qu'on trie une variable nominale de la modalité la plus fréquente à la moins fréquente.</p>
            <p>Voici le résultat trié :</p>`,
          visuel: batons(Q3_NOMS, Q3_PCT, (nom, u, n) => r`<b>${nom}</b> : ${nb(u, 2)} %<small>rang ${n} sur 6 après le tri du plus grand au plus petit</small>`) },
        { titre: 'À retenir : quel graphique pour quelle variable',
          texte: r`<div class="regle">Le graphique le plus facile à lire est le <b>graphique en barres</b>, que les barres soient verticales ou horizontales.</div>
            <div class="piege"><b>Piège.</b> Un graphique en secteurs a du sens pour une variable nominale, mais <b>ne représente pas bien les variables ordinales</b>. Et il ne convient que tant que le nombre de modalités reste raisonnable : 5-6 maximum.</div>
            <p class="note">Le cours conseille aussi de coller le graphique dans le rapport comme Image, pour qu'il ne soit plus modifié (manipulation Excel, hors épreuve).</p>`,
          visuel: { type: 'schema', forme: 'colonnes', items: [
            { nom: 'Graphique en secteurs (pie chart)', points: [r`Convient pour les variables <b>nominales</b>`, r`Tant que le nombre de modalités reste raisonnable : <b>5-6 maximum</b>`, r`Ne représente pas bien les variables ordinales`] },
            { nom: 'Graphique en barres (bar chart)', points: [r`Le <b>plus facile à lire</b>`, r`Barres verticales ou horizontales`, r`Le cours l'utilise aussi pour une variable ordinale (Q1, fréquence de visite) et pour les 6 modalités de « Type of formula »`] },
          ] } },
        { titre: 'À toi',
          question: { enonce: r`Tu dois représenter une variable nominale à 9 modalités (la marque de jean préférée). Quel graphique choisis-tu ?`,
            choix: ['Un graphique en barres', 'Un graphique en secteurs', 'Un graphique en ligne 3D'], bonne: 0,
            pourquoi: [r`Le cours l'écrit : le graphique le plus facile à lire est le graphique en barres. Et avec 9 modalités, le graphique en secteurs est exclu.`,
              r`Le graphique en secteurs convient pour une variable nominale, mais seulement tant que le nombre de modalités reste raisonnable : 5-6 maximum. Ici il y en a 9.`,
              r`Le cours montre ce graphique en demandant si tu le choisirais, sans écrire la réponse. Mais il écrit que le plus facile à lire est le graphique en barres, et qu'il faut choisir les graphiques les plus lisibles, pas les plus jolis.`] } },
      ],
      formules: [
        { titre: 'Graphique en secteurs (pie chart)', quand: "Convient pour les variables nominales, tant que le nombre de modalités reste raisonnable (5-6 maximum). Ne représente pas bien les variables ordinales.", mots: 'secteurs pie chart nominale modalités' },
        { titre: 'Graphique en barres (bar chart)', quand: "Le graphique le plus facile à lire, que les barres soient verticales ou horizontales.", mots: 'barres bar chart column lisible' },
        { titre: 'Enlever « (blank) »', quand: "Cliquer sur l'entonnoir à côté de « Row Labels » (Étiquettes de ligne), puis décocher « (blank) ».", mots: 'blank entonnoir row labels filtre' },
        { titre: 'Trier', quand: "Clic droit sur le graphique, « Sort » (Trier), « Sort Largest to Smallest » (du plus grand au plus petit). Le graphique et le tableau sont tous deux réordonnés.", mots: 'sort trier largest smallest' },
      ],
      cartes: [
        { recto: r`Pour quelles variables le graphique en secteurs convient-il ?`, verso: r`Les variables nominales, avec 5-6 modalités maximum. Il ne représente pas bien les variables ordinales.` },
        { recto: r`Quel est le graphique le plus facile à lire ?`, verso: r`Le graphique en barres, que les barres soient verticales ou horizontales.` },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'presentation', nom: 'Présenter tableaux, graphiques et échantillon',
      etapes: [
        { titre: 'Lisible, pas joli',
          texte: r`<p class="idee">Un graphique de rapport n'est pas une décoration. Son seul but : que le lecteur comprenne vite.</p>
            <p>Les règles du cours pour améliorer la lisibilité des graphiques :</p>
            <ul><li>Choisis les <b>couleurs</b> avec discernement : l'objectif n'est pas de produire une œuvre d'art, mais un graphique facile à lire et à interpréter.</li>
            <li>Pour une variable nominale, tu peux améliorer la présentation du tableau en <b>triant</b> les modalités selon les fréquences ou les pourcentages.</li>
            <li>L'ordre peut aller du plus petit au plus grand, ou du plus grand au plus petit, selon la nature de la question et ce que tu souhaites mettre en avant : la modalité la plus ou la moins fréquente.</li>
            <li><b>Exclus les données manquantes</b> du graphique en filtrant l'élément « (blank) » du tableau.</li></ul>` },
        { titre: 'Nominale ou ordinale : la règle change',
          texte: r`<p>La présentation des variables ordinales et des échelles de Likert diffère légèrement de celle des variables nominales.</p>
            <div class="regle">Variable <b>ordinale</b> ou échelle de <b>Likert</b> : il est recommandé de <b>ne pas trier les modalités</b>, que ce soit dans les tableaux ou dans les graphiques.</div>
            <p>Lorsque les questions se présentent sous forme de tableau d'échelles (plusieurs questions, une seule échelle), les résultats peuvent aussi être présentés sous une <b>forme agrégée, après avoir calculé l'indice global du construit</b> (procédure du cours précédent).</p>`,
          visuel: { type: 'schema', forme: 'colonnes', titre: 'Règles de présentation pour améliorer la lisibilité et la clarté', items: [
            { nom: 'Variables nominales', points: [r`Trier les lignes (modalités)`, r`Exclure les données manquantes`, r`Utiliser un graphique en secteurs si le nombre maximal de modalités est de 5 ou 6`, r`Choisir les graphiques les plus lisibles, pas les plus jolis`] },
            { nom: 'Variables ordinales et échelles de Likert', points: [r`<b>Ne pas changer l'ordre</b> des modalités`, r`Exclure les données manquantes`, r`Condenser les items de l'échelle de Likert en un seul indice en créant une nouvelle variable`] },
          ] } },
        { titre: "L'exemple : la fréquence de visite à la cantine",
          texte: r`<p>Q1, Consumption Frequency : les catégories de réponse vont de « Never » à « 5 or more times a week ». C'est une variable <b>ordinale</b> : les réponses ont un ordre.</p>
            <div class="regle">Dans ce cas, il ne serait pas pertinent de trier les catégories par pourcentage. Elles doivent au contraire être présentées dans leur <b>ordre naturel</b>, de la fréquence de visite la plus faible à la plus élevée.</div>
            <div class="piege"><b>Piège.</b> Trier ce graphique du plus grand au plus petit mettrait « 3-4 time a week » en premier et « Never » à côté de « Less than once a month » à la fin : on ne verrait plus la progression.</div>`,
          visuel: batons(Q1_NOMS, [7.5, 7.5, 15, 24.17, 29.17, 16.67], (nom, u) => r`<b>${nom}</b> : ${nb(u, 2)} %<small>ordre naturel conservé, de la visite la plus rare à la plus fréquente</small>`, { choisi: 5 }) },
        { titre: 'Un graphique bien conçu',
          texte: r`<p>Le cours prend le graphique en barres trié de « Type of formula » et donne trois exigences. Clique sur chacune.</p>
            <p class="note">Sur la diapositive, le commentaire écrit « 41,1 % » pour le repas complet alors que le graphique affiche 25,23 % : les deux chiffres ne concordent pas. Retiens la méthode (commenter les données les plus pertinentes), pas ce chiffre.</p>`,
          visuel: { type: 'schema', forme: 'etapes', titre: 'Les exigences du cours', items: [
            { nom: r`Un titre`, detail: r`Un graphique doit toujours comporter un titre illustrant son contenu. Exemple : « Type of formula ».` },
            { nom: r`Des modalités clairement indiquées`, detail: r`Les modalités de la question doivent toujours être clairement indiquées. Dans un graphique en secteurs, si l'espace est insuffisant à l'intérieur du graphique, mieux vaut placer une légende sur le côté.` },
            { nom: r`Une description et un commentaire`, detail: r`Un graphique doit toujours être décrit et commenté. Il n'est pas nécessaire de mentionner chaque donnée, seulement celles les plus pertinentes pour la recherche. Exemple de la diapositive : la majorité déclare prendre un repas complet ; environ 20 % préfèrent un repas végétalien/végétarien ; seuls 11 % prennent le plat principal et un dessert.` },
            { nom: r`En option : la question exacte`, detail: r`Tu peux également indiquer la question exacte du questionnaire. Exemple : « Which type of meal formula do you most frequently purchase? ».` },
          ] } },
        { titre: 'Tableau ou graphique ?',
          texte: r`<p class="idee">Montrer deux fois la même chose n'apporte rien.</p>
            <ul><li>Les graphiques ont pour but de <b>simplifier la lecture et la compréhension</b>.</li>
            <li>Utiliser à la fois un graphique et un tableau pour une même variable est <b>redondant</b> : il faut choisir celui qui illustre le mieux les données.</li></ul>
            <p class="note">Le cours montre côte à côte le tableau et le graphique en barres de « Type of formula » et demande : « Lequel préférez-vous ? ». La réponse n'est pas écrite sur la diapositive.</p>
            <p class="note">Attention : dans le travail de groupe de la séance, la consigne demande parfois explicitement « le tableau et le graphique ». Dans ce cas on suit la consigne. La règle ci-dessus vaut pour un rapport.</p>` },
        { titre: "Décrire l'échantillon",
          texte: r`<p>L'analyse univariée est particulièrement utile pour <b>décrire l'échantillon</b> d'une enquête.</p>
            <div class="regle">Un rapport doit <b>toujours</b> présenter la description de l'échantillon impliqué dans l'étude. En général, elle est placée <b>au début de la section d'analyse des données</b>.</div>
            <p>La description de l'échantillon doit présenter :</p>
            <ul><li>les principales <b>variables démographiques</b> (genre, âge, niveau d'études) ;</li>
            <li>(quelques) autres <b>variables de base</b> déterminant les caractéristiques de ton échantillon. Exemple du cours : dans une enquête « automobile », les données de la question « possession » peuvent faire partie de la description de l'échantillon, car être ou non propriétaire d'une voiture est une caractéristique clé de cette étude.</li></ul>` },
        { titre: 'À toi',
          question: { enonce: r`Un camarade présente la variable « fréquence de visite » (de « Never » à « 5 or more times a week ») avec des barres triées de la plus haute à la plus basse. Quelle est l'erreur ?`,
            choix: [r`Variable ordinale : il faut garder l'ordre naturel des modalités`, r`Variable nominale : il aurait dû utiliser un graphique en secteurs`, r`Il aurait dû garder la barre « (blank) » pour montrer les manquantes`], bonne: 0,
            pourquoi: [r`Pour une variable ordinale, il ne serait pas pertinent de trier les catégories par pourcentage : on les présente de la fréquence de visite la plus faible à la plus élevée.`,
              r`Le graphique en secteurs ne représente pas bien les variables ordinales. Les barres sont le bon choix, c'est le tri qui pose problème.`,
              r`Au contraire : on exclut les données manquantes du graphique en filtrant « (blank) », pour les nominales comme pour les ordinales.`] } },
      ],
      formules: [
        { titre: 'Présenter une variable nominale', quand: "Trier les lignes (modalités), exclure les données manquantes, graphique en secteurs si 5 ou 6 modalités au maximum, choisir les graphiques les plus lisibles, pas les plus jolis.", mots: 'nominale trier secteurs lisible' },
        { titre: 'Présenter une variable ordinale ou une échelle de Likert', quand: "Ne pas changer l'ordre des modalités (ordre naturel), exclure les données manquantes, condenser les items de l'échelle de Likert en un seul indice en créant une nouvelle variable.", mots: 'ordinale likert ordre naturel indice' },
        { titre: 'Un graphique bien conçu', quand: "Toujours un titre illustrant son contenu ; modalités clairement indiquées (légende sur le côté si besoin) ; toujours décrit et commenté, avec seulement les données les plus pertinentes ; éventuellement la question exacte.", mots: 'graphique titre modalités commentaire légende' },
        { titre: 'Tableau ou graphique', quand: "Les graphiques simplifient la lecture et la compréhension. Graphique et tableau pour une même variable : redondant, il faut choisir celui qui illustre le mieux les données.", mots: 'tableau graphique redondant' },
        { titre: "Description de l'échantillon", quand: "Toujours présente dans un rapport, au début de la section d'analyse des données. Variables démographiques (genre, âge, niveau d'études) et quelques variables de base (ex. « possession » dans une enquête automobile).", mots: 'échantillon description démographiques rapport' },
      ],
      cartes: [
        { recto: r`Faut-il trier les modalités d'une variable ordinale ?`, verso: r`Non. On les présente dans leur ordre naturel, dans les tableaux comme dans les graphiques.` },
        { recto: r`Faut-il trier les modalités d'une variable nominale ?`, verso: r`Oui, c'est conseillé : selon les fréquences ou les pourcentages, du plus grand au plus petit ou l'inverse.` },
        { recto: r`Que doit toujours comporter un graphique ?`, verso: r`Un titre illustrant son contenu, des modalités clairement indiquées, et une description avec un commentaire.` },
        { recto: r`Peut-on montrer un tableau et un graphique pour la même variable ?`, verso: r`C'est redondant : il faut choisir celui qui illustre le mieux les données.` },
        { recto: r`Où place-t-on la description de l'échantillon ?`, verso: r`Au début de la section d'analyse des données. Un rapport doit toujours la présenter.` },
        { recto: r`Que contient la description de l'échantillon ?`, verso: r`Les principales variables démographiques (genre, âge, niveau d'études) et quelques autres variables de base.` },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'mode', nom: 'Tendance centrale et mode',
      etapes: [
        { titre: 'Chercher la valeur typique',
          texte: r`<p class="idee">Si tu devais résumer une variable par une seule réponse, laquelle choisirais-tu ?</p>
            <div class="regle">La <b>tendance centrale</b> correspond au degré auquel les valeurs des données se regroupent autour d'une valeur typique ou centrale.</div>
            <p>Le cours annonce <b>quatre mesures principales</b> : 1. Mode, 2. Moyenne, 3. Médiane, 4. Écart-type.</p>
            <p class="note">Sur une autre diapositive, seuls le mode, la moyenne et la médiane sont regroupés sous l'accolade « mesures de tendance centrale ». L'écart-type sert, lui, à dire si les valeurs sont très dispersées par rapport à la moyenne : tu le retrouveras au moment de choisir entre moyenne et médiane.</p>` },
        { titre: 'Le mode : la réponse la plus donnée',
          texte: r`<div class="regle"><b>Mode :</b> par définition, il s'agit de la <b>modalité associée à la fréquence la plus élevée</b>.</div>
            <p>Exemple du cours : les ventes de jeans par marque (Unit sales). Glisse sur le graphique. La marque la plus vendue est le mode.</p>`,
          visuel: batons(JEANS.map(j => j[0]), JEANS.map(j => j[1]), (nom, u, n) => r`<b>${nom}</b> : ${u} ventes<small>${n === 1 ? "fréquence la plus élevée : Levi's est le mode" : "moins que Levi's (259) : ce n'est pas le mode"}</small>`) },
        { titre: 'Le mode est une modalité, pas un nombre de réponses',
          texte: r`<div class="piege"><b>Piège.</b> Dans l'exemple, le mode est « <b>Levi's</b> », pas « 259 ». 259 est la fréquence du mode. La question « quel est le mode ? » attend la <b>modalité</b>.</div>
            <p>Dans un tableau de fréquences ou un graphique en barres trié, le mode se lit tout de suite : c'est la première ligne, la barre la plus haute.</p>` },
        { titre: 'Pour quelles variables ?',
          texte: r`<p>Bien qu'il soit possible de déterminer le mode pour tout type de variable, <b>il n'est pertinent que pour les variables qualitatives</b>.</p>
            <div class="regle">Variable <b>nominale</b> : seul le mode est approprié.</div>
            <p>Pour une variable quantitative comme le prix payé (3 € ; 3,24 € ; 3,48 €…), presque chaque valeur n'apparaît qu'une ou deux fois : la valeur « la plus fréquente » ne résume rien.</p>`,
          visuel: { type: 'schema', forme: 'colonnes', items: [
            { nom: 'Variable qualitative', points: [r`Exemples : marque, genre, type de formule`, r`Le mode est <b>pertinent</b>`, r`Nominale : c'est la <b>seule</b> mesure appropriée`] },
            { nom: 'Variable quantitative', points: [r`Exemples : prix, âge, temps`, r`Le mode se calcule, mais n'est <b>pas approprié</b>`, r`On choisit la moyenne ou la médiane`] },
          ] } },
        { titre: 'Exemple : le type de formule (Q3_MealFormula)',
          texte: r`<p>Excel calcule tout, même ce qui n'a pas de sens. Pour Q3_MealFormula, il affiche : Mean 3,26 ; Median 4 ; Mode 4.</p>
            <p><b>Quelle mesure rapporter ? Le mode.</b> Q3_MealFormula est une question à choix multiple, il s'agit donc d'une variable <b>qualitative nominale</b>. Pour les variables qualitatives, seul le mode peut être estimé.</p>
            <div class="regle">Dans ce cas, le mode est 4. Cela signifie que la formule de repas la plus souvent consommée est « complete meal ».</div>
            <div class="piege"><b>Piège.</b> La moyenne 3,26 est une moyenne de <b>codes</b> (1 = plat seul, 2 = plat + boisson…). « La formule moyenne est 3,26 » ne veut rien dire.</div>
            <p><b>Phrase type</b> (exemple rédigé pour t'entraîner, pas une phrase du cours) <b>:</b> « La formule la plus souvent achetée est le repas complet (entrée + plat + dessert), choisi par 25,23 % des répondants. »</p>` },
        { titre: 'À toi',
          question: { enonce: r`Ventes de jeans : Levi's 259, Diesel 209, Guess 145. Quel est le mode ?`, choix: ["Levi's", '259', 'Diesel'], bonne: 0,
            pourquoi: [r`Le mode est la modalité associée à la fréquence la plus élevée : la marque la plus vendue.`,
              r`259 est la fréquence la plus élevée, pas le mode. Le mode est la modalité qui a cette fréquence.`,
              r`Diesel a la deuxième fréquence (209). Le mode est la modalité qui a la fréquence la plus élevée.`] } },
      ],
      formules: [
        { titre: 'Tendance centrale', quand: "Degré auquel les valeurs des données se regroupent autour d'une valeur typique ou centrale. Quatre mesures principales dans le cours : mode, moyenne, médiane, écart-type.", mots: 'tendance centrale mesures valeur typique' },
        { titre: 'Mode', quand: "La modalité associée à la fréquence la plus élevée. Exemple : Levi's (259 ventes) parmi les marques de jeans.", mots: 'mode modalité fréquence la plus élevée' },
        { titre: 'Quand utiliser le mode', quand: "On peut le déterminer pour tout type de variable, mais il n'est pertinent que pour les variables qualitatives. Variable nominale : seul le mode est approprié.", mots: 'mode qualitative nominale' },
        { titre: 'Interpréter un mode codé', quand: "Q3_MealFormula : mode = 4, donc la formule la plus souvent consommée est « complete meal ». On traduit toujours le code en libellé.", mots: 'mode code libellé complete meal' },
      ],
      cartes: [
        { recto: r`Qu'est-ce que la tendance centrale ?`, verso: r`Le degré auquel les valeurs des données se regroupent autour d'une valeur typique ou centrale.` },
        { recto: r`Quelles sont les quatre mesures principales citées par le cours ?`, verso: r`Mode, moyenne, médiane, écart-type.` },
        { recto: r`Qu'est-ce que le mode ?`, verso: r`La modalité associée à la fréquence la plus élevée.` },
        { recto: r`Pour quelles variables le mode est-il pertinent ?`, verso: r`Uniquement les variables qualitatives. Pour une variable nominale, c'est la seule mesure appropriée.` },
        { recto: r`Q3_MealFormula : Mean 3,26, Median 4, Mode 4. Que rapporter ?`, verso: r`Le mode : c'est une variable qualitative nominale. Mode = 4, soit « complete meal ».` },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'moyenne', nom: 'La moyenne',
      etapes: [
        { titre: 'Pourquoi une moyenne ?',
          texte: r`<p class="idee">« Combien dépensez-vous pour un repas ? » 111 réponses, presque toutes différentes. Un tableau de fréquences ne résume plus rien.</p>
            <p>Dans la plupart des cas, on ne construit pas un tableau de fréquences de la même manière que pour les variables qualitatives, car <b>le nombre de modalités est généralement trop important</b>. Cela conduit à un tableau où de nombreuses modalités ne comptent qu'un ou deux répondants.</p>
            <p>Exemple du cours, Q5_Price_EUR : 3 ; 3,24 ; 3,48 ; 3,88 ; 3,93 ; 3,98 ; 4,06… une ligne par prix.</p>
            <p>Il faut donc <b>un seul nombre</b> qui représente toutes les réponses : la moyenne.</p>` },
        { titre: 'La définition',
          texte: r`<div class="regle">Par définition, la <b>moyenne</b> est une valeur <b>calculée</b> qui est <b>représentative</b> de toutes les valeurs observées dans l'échantillon, mais <b>sans existence réelle</b>.</div>
            <p>Exemple du cours : la taille moyenne des ménages en France en 2015 était de 2,23 personnes.</p>
            <p>« Sans existence réelle » : aucun ménage ne compte 2,23 personnes. La moyenne résume tout le monde, mais ne correspond à personne en particulier.</p>` },
        { titre: 'La formule, en mots puis en chiffres',
          texte: r`<p>La moyenne arithmétique se calcule en <b>additionnant toutes les valeurs observées</b> et en <b>divisant par le nombre d'observations</b>.</p>
            <div class="regle">$$\bar{x} = \dfrac{\sum_{i=1}^{n} x_i}{n}$$</div>
            <p>Lecture : $\bar{x}$ se lit « x barre », c'est la moyenne. Le signe $\sum$ veut dire « somme de ». $x_i$ désigne chaque valeur, $n$ le nombre d'observations.</p>
            <p>Exemple simple (inventé) : cinq étudiants dépensent 6, 7, 7, 8 et 12 €.</p>`,
          lignes: [
            [r`On additionne toutes les valeurs.`, r`6 + 7 + 7 + 8 + 12 = 40`],
            [r`On divise par le nombre d'observations, ici 5.`, r`\bar{x} = \dfrac{40}{5} = 8`],
            [r`La dépense moyenne est de 8 €.`, ''],
          ] },
        { titre: 'Quand calculer la moyenne ?',
          texte: r`<div class="regle"><b>Uniquement pour les variables quantitatives.</b> Calculer une moyenne a du sens pour les variables quantitatives, mais <b>jamais pour les variables nominales</b>.</div>
            <p>Exemples de l'enquête sur la cantine : question 5, PRIX (« Quel est le montant moyen que vous dépensez pour un repas à la cantine ? », en €) ; question 6, TEMPS (« En moyenne, combien de temps passez-vous à manger à la cantine ? », en minutes) ; question 8, PERCEIVED HEALTHINESS, échelle de Likert de 1 (Strongly disagree) à 5 (Strongly agree).</p>`,
          visuel: { type: 'schema', forme: 'colonnes', items: [
            { nom: 'Moyenne pertinente', points: [r`Question <b>ouverte</b> dont la réponse est un <b>nombre</b> : « Quel âge avez-vous ? », « Quel est votre revenu mensuel ? », « Combien avez-vous payé votre voiture ? »`, r`Questions à <b>échelle de Likert</b> ou à <b>différentiel sémantique</b>`, r`Questions sur des échelles de notation continues`] },
            { nom: 'Jamais de moyenne', points: [r`Variables <b>nominales</b>`, r`Exemples : genre, type de formule, marque`, r`Les codes (1, 2, 3…) ne sont que des étiquettes`] },
          ] } },
        { titre: 'Avantages et inconvénient',
          texte: r`<ul><li><b>Avantage :</b> la moyenne est une statistique que <b>tout le monde comprend</b>. La plupart des gens savent comment la calculer.</li>
            <li><b>Inconvénient :</b> il vient de son <b>mode de calcul</b>. Pour calculer la moyenne, on prend en compte toutes les valeurs, <b>y compris les valeurs extrêmes</b>. Cette méthode de calcul a une incidence sur la valeur de la moyenne.</li></ul>
            <div class="regle">Le problème se pose lorsque les valeurs sont très dispersées par rapport à la moyenne, autrement dit lorsque l'<b>écart-type est important</b>.</div>
            <p class="note">Illustration (chiffres inventés) : quatre étudiants dépensent 5, 6, 7 et 8 €. Fais glisser le point pour changer la dépense du cinquième et regarde la moyenne suivre.</p>`,
          visuel: { type: 'courbe', x: [0, 60], y: [0, 20], axes: ['5e dépense (€)', 'moyenne (€)'],
            courbes: [{ f: x => (26 + x) / 5, nom: 'moyenne des 5' }],
            point: { x: 9, min: 9, max: 60, pas: 1 },
            lecture: ({ x, y }) => r`Dépenses : 5, 6, 7, 8 et ${Math.round(x)} € → moyenne ${nb(y, 1)} €<small>${x > 25 ? 'une seule valeur extrême suffit à tirer la moyenne vers le haut' : 'sans valeur extrême, la moyenne reste proche de toutes les dépenses'}</small>` } },
        { titre: 'À toi',
          question: { enonce: r`Pour laquelle de ces questions le cours juge-t-il la moyenne pertinente ?`, choix: [r`« Je trouve les repas de la cantine sains », de 1 (Strongly disagree) à 5 (Strongly agree)`, r`« À quelle fréquence allez-vous à la cantine ? », de « Never » (codé 1) à « 5 or more times a week » (codé 6)`, r`« Quel type de formule achetez-vous le plus souvent ? », six formules codées de 1 à 6`], bonne: 0,
            pourquoi: [r`Échelle de Likert : traitée comme quantitative d'intervalle, elle se résume par une moyenne.`, r`Variable ordinale à choix multiple : on ne connaît pas le nombre exact de visites, seul le mode est estimable.`, r`Variable nominale : les codes sont des étiquettes, seul le mode est approprié.`] } },
      ],
      formules: [
        { tex: r`\bar{x} = \dfrac{\sum_{i=1}^{n} x_i}{n}`, quand: "Moyenne arithmétique : on additionne toutes les valeurs observées et on divise par le nombre d'observations.", mots: 'moyenne arithmétique formule somme' },
        { titre: 'Moyenne (définition)', quand: "Valeur calculée, représentative de toutes les valeurs observées dans l'échantillon, mais sans existence réelle. Exemple : 2,23 personnes par ménage en France en 2015.", mots: 'moyenne définition calculée représentative' },
        { titre: 'Quand calculer la moyenne', quand: "Uniquement pour les variables quantitatives : question ouverte dont la réponse est un nombre, échelle de Likert ou différentiel sémantique, échelles de notation continues. Jamais pour les variables nominales.", mots: 'moyenne quantitative likert nominale' },
        { titre: 'Pourquoi la moyenne', quand: "Pour une variable quantitative, le nombre de modalités est trop important pour un tableau de fréquences : beaucoup de modalités ne comptent qu'un ou deux répondants.", mots: 'moyenne tableau fréquences modalités' },
        { titre: 'Avantage et inconvénient', quand: "Avantage : tout le monde la comprend. Inconvénient : son mode de calcul prend en compte toutes les valeurs, y compris les valeurs extrêmes. Problème quand l'écart-type est important.", mots: 'moyenne avantage inconvénient valeurs extrêmes écart-type' },
      ],
      cartes: [
        { recto: r`Comment le cours définit-il la moyenne ?`, verso: r`Une valeur calculée, représentative de toutes les valeurs observées dans l'échantillon, mais sans existence réelle.` },
        { recto: r`Comment calcule-t-on la moyenne arithmétique ?`, verso: r`On additionne toutes les valeurs observées et on divise par le nombre d'observations : $\bar{x} = \dfrac{\sum x_i}{n}$.` },
        { recto: r`Pour quelles variables la moyenne a-t-elle du sens ?`, verso: r`Les variables quantitatives (question ouverte numérique, Likert, différentiel sémantique, échelles de notation). Jamais les nominales.` },
        { recto: r`Quel est l'inconvénient de la moyenne ?`, verso: r`Son mode de calcul : elle prend en compte toutes les valeurs, y compris les valeurs extrêmes.` },
        { recto: r`Quand l'inconvénient de la moyenne devient-il un problème ?`, verso: r`Quand les valeurs sont très dispersées par rapport à la moyenne, autrement dit quand l'écart-type est important.` },
        { recto: r`Pourquoi ne fait-on pas un tableau de fréquences pour un prix ?`, verso: r`Le nombre de modalités est trop important : beaucoup ne comptent qu'un ou deux répondants.` },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'mediane', nom: 'Médiane et choix de la mesure',
      etapes: [
        { titre: 'La valeur du milieu',
          texte: r`<div class="regle">La <b>médiane</b>, c'est la valeur qui <b>divise les observations en deux parties égales</b>.</div>
            <p>Autant d'observations en dessous qu'au-dessus. Elle est <b>moins influencée par les valeurs extrêmes</b> et, dans certains cas, représente mieux l'échantillon.</p>
            <p>Exemple simple (inventé) : cinq dépenses, rangées dans l'ordre : 5, 6, <b>7</b>, 8, 30 €. La médiane est 7 € : deux valeurs avant, deux après. La moyenne, elle, vaut $\dfrac{56}{5} = 11{,}2$ € à cause du 30.</p>
            <p class="note">Le cours donne la définition, pas la méthode de calcul. Ranger les valeurs puis prendre celle du milieu, c'est l'application directe de la définition.</p>
            <p class="note">Fais glisser le point : la moyenne suit la cinquième dépense, la médiane ne bouge pas.</p>`,
          visuel: { type: 'courbe', x: [0, 60], y: [0, 20], axes: ['5e dépense (€)', '€'],
            courbes: [{ f: x => (26 + x) / 5, nom: 'moyenne' }, { f: () => 7, nom: 'médiane', pointille: true, nomDessous: true }],
            point: { x: 30, min: 9, max: 60, pas: 1 },
            lecture: ({ x, y }) => r`Dépenses : 5, 6, 7, 8 et ${Math.round(x)} € → moyenne ${nb(y, 1)} €, médiane 7 €<small>la médiane reste la valeur du milieu, quelle que soit la valeur extrême</small>` } },
        { titre: 'Revenu moyen, revenu médian',
          texte: r`<p>Le cours pose la question : <b>pourquoi le revenu moyen est-il systématiquement supérieur au revenu médian ?</b></p>
            <table><tr><th>Year</th><th>Average revenue</th><th>Median revenue</th></tr>
            <tr><td>2010</td><td>24 580 €</td><td>20 970 €</td></tr><tr><td>2011</td><td>24 660 €</td><td>20 840 €</td></tr><tr><td>2012</td><td>24 400 €</td><td>20 830 €</td></tr><tr><td>2013</td><td>23 970 €</td><td>20 780 €</td></tr><tr><td>2014</td><td>23 970 €</td><td>20 830 €</td></tr><tr><td>2015</td><td>24 170 €</td><td>20 930 €</td></tr><tr><td>2016</td><td>24 260 €</td><td>21 120 €</td></tr><tr><td>2017</td><td>24 350 €</td><td>21 190 €</td></tr><tr><td>2018</td><td>24 650 €</td><td>21 250 €</td></tr></table>
            <p class="note">Source citée par le cours : INSEE, Revenu, niveaux de vie, pauvreté en 2018.</p>
            <p>La diapositive pose la question sans écrire la réponse. Elle découle des deux définitions du cours : la moyenne prend en compte toutes les valeurs, y compris les valeurs extrêmes. Quelques revenus très élevés la tirent vers le haut. La médiane, moins influencée par les valeurs extrêmes, reste au milieu.</p>
            <p class="note">Le graphique est une illustration, pas des données réelles : augmente le poids des très hauts revenus et regarde la moyenne s'éloigner de la médiane.</p>`,
          visuel: { type: 'courbe', x: [0, 5], y: [0, 1.5], aire: true, axes: ['revenu (unité arbitraire)', ''],
            courbes: [{ f: (x, p) => asym(x, p.s) }],
            params: [{ id: 's', nom: 'poids des très hauts revenus', min: .3, max: .9, pas: .1, val: .6 }],
            reperes: p => [{ x: 1, y: asym(1, p.s), nom: 'médiane', dessus: true }, { x: moyAsym(p.s), y: asym(moyAsym(p.s), p.s), nom: 'moyenne' }],
            lecture: ({ p }) => r`Médiane : 1 · Moyenne : ${nb(moyAsym(p.s), 2)}<small>la moyenne dépasse la médiane de ${nb((moyAsym(p.s) - 1) * 100, 0)} % : les valeurs extrêmes la tirent vers la droite</small>` } },
        { titre: 'Moyenne ou médiane ? La règle',
          texte: r`<div class="regle"><b>La règle générale :</b> on choisit la <b>moyenne</b>.<br><b>Exception :</b> si les données sont trop éloignées de la moyenne, il vaut mieux utiliser la <b>médiane</b>.</div>
            <p>Quelques conseils du cours :</p>
            <ul><li>Les données suivent-elles une <b>distribution normale</b> ? Choisis la moyenne.</li>
            <li>Y a-t-il des <b>valeurs extrêmes</b> ? Choisis la médiane.</li>
            <li><b>Si l'écart-type > |Moyenne|, utilise la médiane.</b></li></ul>
            <p>$|\text{Moyenne}|$ se lit « valeur absolue de la moyenne » : la moyenne sans son signe. En pratique : compare l'écart-type à la moyenne. S'il est plus grand qu'elle, les valeurs sont trop dispersées pour que la moyenne soit fiable.</p>` },
        { titre: 'Exemple : le prix du repas',
          texte: r`<p>Q5_Price_EUR : Mean 7,28 ; Median 7,29 ; Mode 9,7 ; Standard Deviation 2,12.</p>
            <p><b>Quelle mesure rapporter ? La moyenne.</b></p>`,
          lignes: [
            [r`Nature de la variable : un prix en euros, question ouverte. Variable quantitative : moyenne ou médiane.`, ''],
            [r`Pourquoi pas le mode ? Il s'agit d'une variable quantitative, le mode n'est donc pas approprié.`, ''],
            [r`On compare l'écart-type à la moyenne.`, r`2{,}12 < 7{,}28`],
            [r`L'écart-type est inférieur à la moyenne, ce qui suggère l'absence de valeurs extrêmes : la médiane n'est donc pas la meilleure mesure de tendance centrale. On rapporte la moyenne.`, ''],
          ] },
        { titre: "D'abord, la nature de la variable",
          texte: r`<div class="regle">Pour choisir la mesure de tendance centrale appropriée, il faut <b>déterminer la nature de la variable</b>.</div>
            <p><b>Le cas curieux de la variable ÂGE :</b> la même information, deux questions, deux réponses différentes.</p>
            <ul><li>« In what age range do you find yourself? » avec des tranches (15-17, 18-20, 21-23, 24-25, 26-30 years) : la question est à choix multiple et mesure une <b>variable catégorielle ordinale</b>. Le <b>mode</b> est donc la seule mesure de tendance centrale que l'on puisse estimer.</li>
            <li>« What is your age? », question ouverte : elle mesure une <b>variable numérique</b>. La <b>moyenne et la médiane</b> sont donc les mesures les plus appropriées.</li></ul>
            <p>Lorsque tu rapportes des mesures de tendance centrale, tu dois toujours <b>les décrire et les commenter</b>.</p>`,
          visuel: { type: 'schema', forme: 'colonnes', titre: 'Quelle mesure pour quelle variable ?', items: [
            { nom: 'Nominale', points: [r`Exemple : type de formule, genre`, r`<b>Seul le mode</b> est approprié`] },
            { nom: 'Catégorielle ordinale', points: [r`Exemple : tranches d'âge à cocher`, r`<b>Le mode</b> est la seule mesure que l'on puisse estimer`] },
            { nom: 'Quantitative', points: [r`Exemple : âge en question ouverte, prix`, r`<b>Moyenne</b> (règle générale) ou <b>médiane</b> (valeurs extrêmes)`] },
          ] } },
        { titre: 'Le cas des échelles de Likert',
          texte: r`<p>Une échelle de Likert (de 1 = Strongly disagree à 5 = Strongly agree) a des réponses ordonnées. Pourtant on en calcule la moyenne. Pourquoi ?</p>
            <div class="regle">Par nature, les échelles de Likert sont des variables <b>catégorielles ordinales</b>, mais en sciences sociales elles sont traitées comme des <b>variables quantitatives d'intervalle</b>. Cela permet de calculer une moyenne représentant l'<b>évaluation moyenne</b> de l'échelle.</div>
            <div class="piege"><b>Piège.</b> Ne confonds pas : tranches d'âge à cocher, c'est le mode. Échelle de Likert, c'est la moyenne. Les deux sont ordinales « par nature », mais seule la Likert est traitée comme quantitative.</div>` },
        { titre: 'À toi',
          question: { enonce: r`Variable quantitative : moyenne = 40, écart-type = 55. Quelle mesure de tendance centrale rapportes-tu ?`, choix: ['La médiane', 'La moyenne', 'Le mode'], bonne: 0,
            pourquoi: [r`L'écart-type (55) est supérieur à la moyenne (40) : la règle du cours dit d'utiliser la médiane.`,
              r`La moyenne est la règle générale, mais ici l'écart-type dépasse la moyenne : les données sont trop éloignées de la moyenne.`,
              r`Le mode n'est pertinent que pour les variables qualitatives. Pour une variable quantitative, on choisit entre moyenne et médiane.`] } },
      ],
      formules: [
        { titre: 'Médiane', quand: "La valeur qui divise les observations en deux parties égales. Moins influencée par les valeurs extrêmes ; dans certains cas, elle représente mieux l'échantillon.", mots: 'médiane définition milieu valeurs extrêmes' },
        { titre: 'Moyenne ou médiane', quand: "Règle générale : la moyenne. Exception : la médiane si les données sont trop éloignées de la moyenne. Distribution normale : moyenne. Valeurs extrêmes : médiane.", mots: 'moyenne médiane choisir règle' },
        { tex: r`\text{écart-type} > |\text{Moyenne}| \;\Rightarrow\; \text{médiane}`, quand: "Si l'écart-type est supérieur à la valeur absolue de la moyenne, on utilise la médiane. Exemple inverse : prix du repas, 2,12 < 7,28, donc moyenne.", mots: 'écart-type moyenne médiane règle' },
        { titre: 'Nature de la variable', quand: "Variable nominale : seul le mode est approprié. Catégorielle ordinale (tranches d'âge) : le mode. Variable quantitative : moyenne ou médiane. Toujours décrire et commenter la mesure rapportée.", mots: 'nature variable mode moyenne médiane nominale quantitative' },
        { titre: 'Échelles de Likert', quand: "Par nature catégorielles ordinales, mais traitées en sciences sociales comme des variables quantitatives d'intervalle : on calcule une moyenne, l'évaluation moyenne de l'échelle.", mots: 'likert ordinale intervalle moyenne' },
        { titre: 'Revenu moyen et revenu médian', quand: "Le revenu moyen est systématiquement supérieur au revenu médian (2018 : 24 650 € contre 21 250 €, INSEE). Explication déduite des définitions, non écrite sur la diapositive : les valeurs extrêmes tirent la moyenne vers le haut.", mots: 'revenu moyen médian insee' },
      ],
      cartes: [
        { recto: r`Qu'est-ce que la médiane ?`, verso: r`La valeur qui divise les observations en deux parties égales.` },
        { recto: r`Quel est l'avantage de la médiane sur la moyenne ?`, verso: r`Elle est moins influencée par les valeurs extrêmes et, dans certains cas, représente mieux l'échantillon.` },
        { recto: r`Moyenne ou médiane : quelle est la règle générale ?`, verso: r`On choisit la moyenne. Exception : la médiane si les données sont trop éloignées de la moyenne (valeurs extrêmes).` },
        { recto: r`Quel test avec l'écart-type ?`, verso: r`Si l'écart-type > |Moyenne|, on utilise la médiane.` },
        { recto: r`Âge en tranches à cocher : quelle mesure ? Âge en question ouverte ?`, verso: r`Tranches : variable catégorielle ordinale, le mode. Question ouverte : variable numérique, moyenne et médiane.` },
        { recto: r`Comment traite-t-on les échelles de Likert ?`, verso: r`Comme des variables quantitatives d'intervalle, alors qu'elles sont ordinales par nature : on en calcule la moyenne.` },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'excel', nom: 'Calculer et rapporter (Excel hors épreuve)',
      etapes: [
        { titre: "L'outil Data Analysis",
          horsEpreuve: "Excel : hors épreuve, retiens seulement l'idée générale",
          texte: r`<p class="idee">La PivotTable compte. Pour la moyenne, la médiane, le mode et l'écart-type d'un seul coup, Excel a un autre outil.</p>
            <div class="regle">Excel propose un outil dédié, <b>Data Analysis</b>, pour calculer les mesures de tendance centrale (et, au cours suivant, pour réaliser des analyses bivariées). Avant de l'utiliser, il doit être <b>ajouté (activé)</b> dans Excel.</div>
            <p>Dans les deux cas, on coche la case <b>Analysis ToolPak</b>. L'outil apparaît ensuite dans l'onglet <b>Data</b>.</p>`,
          visuel: { type: 'schema', forme: 'colonnes', titre: 'Activer le complément Data Analysis', items: [
            { nom: 'Sur Mac', points: [r`Menu <b>Tools</b>`, r`« <b>Excel Add-ins</b> »`, r`Dans la fenêtre « Add-Ins available », cocher <b>Analysis ToolPak</b>, puis OK`, r`S'il n'apparaît pas dans la liste : « Browse » pour le localiser`] },
            { nom: 'Hors Mac', points: [r`Menu <b>File</b>, puis <b>Options</b>`, r`« <b>Add-ins</b> »`, r`Cliquer sur Analysis ToolPak, puis sur « <b>Go</b> »`, r`Dans la fenêtre « Add-Ins available », cocher <b>Analysis ToolPak</b>, puis OK`] },
          ] } },
        { titre: 'Lancer « Descriptive Statistics »',
          horsEpreuve: "Excel : hors épreuve, retiens seulement l'idée générale",
          texte: r`<p>Exemple du cours : la variable Q5_Price (colonne K). Clique sur chaque étape.</p>`,
          visuel: { type: 'schema', forme: 'etapes', titre: 'De Data Analysis au tableau de résultats', items: [
            { nom: r`Onglet Data, « Data Analysis »`, detail: r`Dans la nouvelle fenêtre, on sélectionne « Descriptive Statistics ».` },
            { nom: r`« Input Range » (Plage d'entrée)`, detail: r`On sélectionne la première cellule de la colonne, on tape « : », puis on sélectionne la dernière cellule contenant des données (par exemple K121).` },
            { nom: r`Cocher « Labels in First Row » (Intitulés en 1ère ligne)`, detail: r`Cette option permet à Excel de reconnaître le libellé de la variable et de lui attribuer un nom pertinent dans le tableau de résultats.` },
            { nom: r`« Output Options » : « New Worksheet Ply »`, detail: r`« Insérer une nouvelle feuille » : on attribue un nom à la feuille. Pour garder le fichier organisé et lisible, on utilise le nom de la variable analysée.` },
            { nom: r`Cocher « Summary Statistics » (Rapport détaillé), puis OK`, detail: r`C'est cette case qui produit le tableau : Mean, Median, Mode, Standard Deviation, Minimum, Maximum, Count…` },
          ] } },
        { titre: 'Lire le tableau de résultats',
          texte: r`<p>Le tableau obtenu pour Q5_Price_EUR :</p>
            <table><tr><td><b>Mean</b></td><td><b>7,281261261</b></td></tr><tr><td>Standard Error</td><td>0,201603202</td></tr><tr><td><b>Median</b></td><td><b>7,29</b></td></tr><tr><td><b>Mode</b></td><td><b>9,7</b></td></tr><tr><td><b>Standard Deviation</b></td><td><b>2,124021536</b></td></tr><tr><td>Sample Variance</td><td>4,511467486</td></tr><tr><td>Kurtosis</td><td>-0,767071874</td></tr><tr><td>Skewness</td><td>0,093073492</td></tr><tr><td>Range</td><td>9,21</td></tr><tr><td><b>Minimum</b></td><td><b>3</b></td></tr><tr><td><b>Maximum</b></td><td><b>12,21</b></td></tr><tr><td>Sum</td><td>808,22</td></tr><tr><td><b>Count</b></td><td><b>111</b></td></tr></table>
            <p>Les lignes à connaître sont en gras. Clique pour voir ce que chacune t'apprend.</p>`,
          visuel: { type: 'schema', forme: 'pyramide', titre: 'Les lignes utiles', items: [
            { nom: r`Mean`, detail: r`La moyenne : 7,28 €. C'est la mesure à rapporter ici (variable quantitative, écart-type inférieur à la moyenne).` },
            { nom: r`Median et Mode`, detail: r`La médiane (7,29) et le mode (9,7). Excel les calcule toujours ; à toi de savoir lesquels sont appropriés. Ici, ni l'un ni l'autre.` },
            { nom: r`Standard Deviation`, detail: r`L'écart-type (SD) : 2,12. On le compare à la moyenne pour choisir entre moyenne et médiane, et on le rapporte entre parenthèses.` },
            { nom: r`Minimum et Maximum`, detail: r`Les valeurs la plus basse et la plus élevée enregistrées pour la variable. Les étudiants dépensent un minimum de 3 € et un maximum de 12 € à la cantine.` },
            { nom: r`Count`, detail: r`Le nombre de réponses. 111 participants sur 120 étudiants de l'échantillon ont répondu : 9 réponses sont manquantes pour cette variable.` },
          ] } },
        { titre: 'Rapporter les résultats',
          texte: r`<p><b>Décris les résultats en quelques phrases.</b> Modèles du cours :</p>
            <div class="regle">« Students spend between €3.00 and €12.21 per meal at the canteen, with an average expenditure of €7.28 per meal (SD = 2.12). »</div>
            <p>Pour l'âge (Q10_Age : Mean 21,91 ; Standard Deviation 2,62 ; Minimum 18 ; Maximum 29 ; Count 120) : « Survey participants are between 18 and 29 years old (Mean = 21,91; SD = 2,62). »</p>
            <p>La recette : <b>minimum et maximum</b>, puis <b>moyenne</b>, puis <b>écart-type entre parenthèses</b> (SD = Standard Deviation).</p>
            <p><b>Améliore la lisibilité du tableau</b> en :</p>
            <ul><li>supprimant les statistiques inutiles, qui ne sont pas pertinentes pour ton analyse ;</li>
            <li>mettant en évidence les résultats les plus importants (par exemple moyenne, écart-type, minimum, maximum et nombre de réponses) à l'aide d'une mise en forme cohérente (gras, trame de fond, bordures).</li></ul>` },
        { titre: "Échelle de Likert : l'indice composite d'abord",
          texte: r`<p>Perceived healthiness est mesurée à l'aide de <b>deux items</b> (Q8_1_Healthy et Q8_2_HealthyOption) sur une échelle de Likert en 5 points.</p>
            <div class="regle">Avant de calculer les mesures de tendance centrale, il faut combiner ces deux items en un <b>indice composite</b> : la moyenne des items pour chaque participant, une nouvelle variable. La procédure est celle du cours précédent, « Variable Respecification and Recoding ».</div>
            <p class="note">Dans Excel, les participants sans réponse donnent des cellules en erreur qu'il faut supprimer avant le calcul : manipulation hors épreuve.</p>
            <p>Résultat : Mean 3,21 ; Median 3 ; Mode 3 ; Standard Deviation 0,91 ; Minimum 1 ; Maximum 5 ; Count 111.</p>
            <p>« Students reported a mean perceived healthiness score of 3.21 (SD = 0.91) on a 5-point Likert scale. »</p>
            <ul><li>Il n'est généralement <b>pas nécessaire de rapporter la médiane</b>, car il n'y a pas de valeurs extrêmes susceptibles de fausser sensiblement la moyenne.</li>
            <li>Il n'est généralement <b>pas nécessaire de rapporter les valeurs minimale et maximale</b> observées, puisque l'étendue possible est déjà définie par l'échelle elle-même. Il convient toutefois d'<b>indiquer l'étendue de l'échelle</b> (par exemple 1 = pas du tout sain, 5 = très sain).</li></ul>` },
        { titre: 'Trois variables, trois décisions',
          texte: r`<p class="idee">Excel sort le même tableau pour toutes les variables. C'est toi qui décides quelle ligne garder.</p>`,
          visuel: { type: 'schema', forme: 'colonnes', items: [
            { nom: 'Q5_Price (prix, question ouverte)', points: [r`Variable quantitative`, r`Écart-type 2,12 < moyenne 7,28`, r`On rapporte la <b>moyenne</b>, avec minimum, maximum et SD`] },
            { nom: 'Perceived healthiness (Likert)', points: [r`Traitée comme quantitative`, r`Indice composite des deux items`, r`On rapporte la <b>moyenne</b> et le SD, plus l'étendue de l'échelle`] },
            { nom: 'Q3_MealFormula (choix multiple)', points: [r`Variable qualitative nominale`, r`Mean 3,26 : sans signification`, r`On rapporte le <b>mode</b> : 4, « complete meal »`] },
          ] } },
        { titre: 'À toi',
          question: { enonce: r`Prix d'un repas : 111 réponses pour un échantillon de 120 étudiants, moyenne 7,28 €. Que peux-tu affirmer ?`, choix: [r`9 étudiants n'ont pas indiqué de prix, et la moyenne porte sur les 111 réponses`, r`La moyenne est fausse : il faut toujours diviser par les 120 étudiants`, r`Les 9 réponses manquantes ont été comptées comme 0 € dans la moyenne`], bonne: 0,
            pourquoi: [r`Le nombre de réponses (111 sur 120) indique 9 réponses manquantes, à mentionner ; la moyenne est calculée sur ceux qui ont répondu.`, r`Diviser par 120 reviendrait à traiter les manquants comme s'ils avaient payé 0 € : c'est ce calcul qui serait faux.`, r`Une donnée manquante n'est pas une réponse « 0 € » : elle est exclue du calcul, qui porte sur 111 réponses.`] } },
      ],
      formules: [
        { titre: 'Descriptive Statistics : les réglages', quand: "Input Range (première cellule : dernière cellule), cocher « Labels in First Row », « New Worksheet Ply » avec le nom de la variable, cocher « Summary Statistics » (Rapport détaillé), OK.", mots: 'descriptive statistics input range labels summary statistics' },
        { titre: 'Lire le tableau', quand: "Mean = moyenne, Median = médiane, Mode = mode, Standard Deviation = écart-type (SD), Minimum et Maximum = valeurs la plus basse et la plus élevée, Count = nombre de réponses (120 − Count = réponses manquantes).", mots: 'mean median mode standard deviation count minimum maximum' },
        { titre: 'Phrase de rapport', quand: "« Students spend between €3.00 and €12.21 per meal at the canteen, with an average expenditure of €7.28 per meal (SD = 2.12). » Minimum, maximum, moyenne, écart-type.", mots: 'rapporter phrase SD moyenne' },
      ],
      cartes: [
        { recto: r`Une variable a 111 réponses pour un échantillon de 120. Qu'en déduis-tu ?`, verso: r`9 réponses manquantes, à mentionner dans le rapport ; les statistiques portent sur les 111 réponses.` },
        { recto: r`Que veut dire « SD = 2.12 » ?`, verso: r`Standard Deviation : l'écart-type vaut 2,12.` },
        { recto: r`Que faut-il faire avant d'analyser une échelle de Likert à plusieurs items ?`, verso: r`Combiner les items en un indice composite : la moyenne des items pour chaque participant.` },
      ],
    },
  ],
  questions: [
    /* ---------- Statistique descriptive et analyse univariée ---------- */
    { id: 'sd1', notion: 'descriptive', enonce: r`Laquelle de ces questions relève de la statistique descriptive ?`, choix: [r`Quelle part des 120 étudiants interrogés mange à la cantine au moins trois fois par semaine ?`, r`Les étudiants de toutes les écoles françaises mangent-ils aussi souvent à la cantine que ceux de l'échantillon ?`, r`La fréquentation de la cantine va-t-elle baisser l'an prochain ?`], bonne: 0,
      pourquoi: [r`On organise et résume les données de l'échantillon, sans aller au-delà : descriptive.`, r`Généraliser à toutes les écoles, c'est tirer des conclusions au-delà des données : statistique inférentielle.`, r`Prévoir l'avenir dépasse aussi les données observées.`] },
    { id: 'sd2', notion: 'descriptive', enonce: r`« Dans notre échantillon de 120 étudiants, 56,67 % sont des femmes ; la majorité des étudiants de l'école sont donc des femmes. » Quelle partie relève de la statistique inférentielle ?`, choix: [r`La seconde : elle généralise à toute l'école`, r`La première : elle calcule un pourcentage`, r`Aucune : les deux décrivent l'échantillon`], bonne: 0,
      pourquoi: [r`Passer des 120 répondants à toute l'école, c'est conclure au-delà des données : inférentiel.`, r`Calculer un pourcentage sur l'échantillon, c'est résumer : descriptif.`, r`La seconde phrase parle de toute l'école, pas des 120 répondants.`] },
    { id: 'sd3', notion: 'descriptive', enonce: r`Tu compares la fréquence de visite à la cantine des femmes et des hommes. C'est une analyse :`, choix: ['bivariée', 'univariée, faite deux fois (une par genre)', 'multivariée'], bonne: 0,
      pourquoi: [r`Tu cherches le lien entre deux variables : le genre et la fréquence de visite.`, r`Découper par genre, c'est déjà mettre en relation la fréquence avec une deuxième variable.`, r`Deux variables seulement : bivariée.`] },
    { id: 'sd4', notion: 'descriptive', enonce: r`Remets dans l'ordre : (a) analyses bivariées, (b) rédiger le rapport, (c) vérifier et préparer la base, (d) analyses univariées.`, choix: ['c, d, a, b', 'd, c, a, b', 'c, a, d, b'], bonne: 0,
      pourquoi: [r`On prépare la base, on décrit une variable à la fois, puis on cherche les liens, puis on rédige.`, r`La base se prépare avant toute analyse, univariée comprise.`, r`On décrit chaque variable (univarié) avant de chercher des liens (bivarié).`] },
    { id: 'sd5', notion: 'descriptive', enonce: r`Un graphique en barres permet de voir d'un coup d'œil que la fréquentation culmine à « 3-4 fois par semaine ». Lequel des trois verbes du cours illustre-t-il le mieux ?`, choix: ['Simplifier', 'Résumer', 'Décrire'], bonne: 0,
      pourquoi: [r`Simplifier : rendre les tendances et les régularités faciles à repérer d'un coup d'œil.`, r`Résumer : condenser les données en quelques chiffres clés (une moyenne, un pourcentage).`, r`Décrire : saisir la tendance centrale, la dispersion et la forme des données. Le « coup d'œil » renvoie à simplifier.`] },
    { id: 'sd6', notion: 'descriptive', enonce: r`Le cours range l'écart-type parmi les « quatre mesures principales » de la tendance centrale, avec le mode, la moyenne et la médiane. Qu'a-t-il de différent des trois autres ?`, choix: [r`Il mesure la dispersion des valeurs, pas une valeur typique`, r`Il ne se calcule que pour les variables qualitatives`, r`Il remplace la moyenne quand il y a des valeurs extrêmes`], bonne: 0,
      pourquoi: [r`Mode, moyenne et médiane donnent une valeur typique ; l'écart-type mesure la dispersion autour de la moyenne, et sert à choisir entre moyenne et médiane.`, r`Il se calcule autour d'une moyenne : il concerne les variables quantitatives.`, r`C'est la médiane qui remplace la moyenne en cas de valeurs extrêmes ; l'écart-type sert seulement à repérer ce cas.`] },
    { id: 'sd7', notion: 'descriptive', enonce: r`Ton rapport présente : (1) la répartition par genre, (2) l'âge moyen, (3) la fréquence de visite selon le genre. Lesquels sont des analyses univariées ?`, choix: ['(1) et (2)', '(1), (2) et (3)', '(2) seulement, car c\'est le seul calcul de moyenne'], bonne: 0,
      pourquoi: [r`(1) et (2) décrivent chacun une variable. (3) met deux variables en relation : bivarié.`, r`« Selon le genre » introduit une deuxième variable : (3) est bivariée.`, r`Un tableau de fréquences du genre est aussi une analyse univariée.`] },
    { id: 'sd8', notion: 'descriptive', enonce: r`Tableaux, graphiques, puis commentaires dans le rapport : à quelles étapes du processus d'étude de marché correspond cette séance ?`, choix: [r`Étapes 4 et 5 : analyser les données, puis présenter le rapport`, r`Étape 4 seulement : le rapport n'est pas une étape du processus`, r`Étapes 3 et 4 : collecte puis analyse des données`], bonne: 0,
      pourquoi: [r`Le cours le dit : la séance couvre l'étape 4 (préparer et analyser) et l'étape 5 (préparer et présenter le rapport).`, r`« Préparer et présenter le rapport » est bien l'étape 5 du processus.`, r`La collecte (étape 3) est terminée : les 120 questionnaires sont remplis.`] },
    { id: 'sd9', notion: 'descriptive', enonce: r`Laquelle de ces phrases relève de la statistique descriptive ?`, choix: [r`« 56,67 % des 120 répondants sont des femmes. »`, r`« Les femmes vont plus à la cantine parce qu'elles y trouvent des repas sains. »`, r`« L'an prochain, la fréquentation de la cantine augmentera. »`], bonne: 0,
      pourquoi: [r`La phrase résume les données, sans conclusion au-delà.`, r`Elle répond à « Pourquoi ? » : ce rôle revient à la statistique inférentielle.`, r`Elle répond à « Que va-t-il se passer ensuite ? » : ce n'est pas de la statistique descriptive.`] },
    { id: 'sd-o1', notion: 'descriptive', ouverte: true, enonce: r`Définissez la statistique descriptive et expliquez ce qui la distingue de la statistique inférentielle.`,
      modele: r`La statistique descriptive regroupe les méthodes utilisées pour organiser, résumer et présenter les données de manière claire et pertinente, sans tirer de conclusions au-delà des données elles-mêmes. Elle répond à la question « À quoi ressemblent les données ? » : elle résume, simplifie et décrit (tendance centrale, dispersion, forme). Les questions « Pourquoi ? » et « Que va-t-il se passer ensuite ? » reviennent à la statistique inférentielle.`,
      attendu: [r`Les trois verbes de la définition : <b>organiser, résumer, présenter</b>.`, r`La limite : <b>sans tirer de conclusions au-delà des données</b>.`, r`La question « À quoi ressemblent les données ? ».`, r`L'inférentielle : « Pourquoi ? » et « Que va-t-il se passer ensuite ? ».`] },
    { id: 'sd-o2', notion: 'descriptive', ouverte: true, enonce: r`Qu'est-ce que l'analyse univariée ? Donnez un exemple et dites à quoi elle sert dans l'analyse des données.`,
      modele: r`L'analyse univariée examine une seule variable à la fois (sa distribution, sa valeur centrale et sa dispersion), sans s'intéresser aux relations avec les autres variables. Par exemple, on étudie la variable « âge » seule, alors que « âge et revenu » serait une analyse bivariée. Elle permet de décrire la base de données, de donner une première idée des résultats et de créer des tableaux et des graphiques. Les principales analyses univariées sont les fréquences et proportions, le mode, la moyenne et la médiane.`,
      attendu: [r`<b>Une seule variable à la fois</b>, sans relation avec les autres.`, r`Un exemple (l'âge) et le contraste avec le bivarié (âge et revenu).`, r`Son rôle : décrire la base, première idée des résultats, tableaux et graphiques.`, r`Les analyses : fréquences et proportions, mode, moyenne, médiane.`] },

    /* ---------- Fréquences et proportions ---------- */
    { id: 'fq1', notion: 'frequences', enonce: r`Ligne du tableau : « With one friend » — 20 — 18,02 %. Lequel de ces éléments est la fréquence ?`, choix: ['20', '18,02 %', '« With one friend »'], bonne: 0,
      pourquoi: [r`La fréquence est le nombre d'individus ayant répondu cette modalité.`, r`18,02 % est la proportion : la fréquence rapportée au nombre de répondants.`, r`C'est la modalité elle-même.`] },
    { id: 'fq2', notion: 'frequences', enonce: r`Sur 80 répondants sans donnée manquante, 14 vont à la cantine 3-4 fois par semaine et 10 y vont 5 fois ou plus. Quelle proportion y va au moins 3 fois par semaine ?`, choix: ['30 %', '17,5 %', '24 %'], bonne: 0,
      pourquoi: [r`On additionne les deux fréquences (14 + 10 = 24), puis on divise par 80 : 0,30.`, r`17,5 % = 14 ÷ 80 : tu as oublié la catégorie « 5 fois ou plus ».`, r`24 est la fréquence cumulée : il faut encore la diviser par 80.`],
      correction: [[r`Fréquence des deux catégories.`, r`14 + 10 = 24`], [r`Proportion.`, r`24 \div 80 = 0{,}30`]] },
    { id: 'fq3', notion: 'frequences', enonce: r`Une même fréquence de 9, dans un échantillon de $n = 18$ puis de $n = 100$, représente :`, choix: ['50 % puis 9 %', '9 % dans les deux cas', '18 % puis 100 %'], bonne: 0,
      pourquoi: [r`9 sur 18 font la moitié ; 9 sur 100 font 9 %. Même fréquence, proportion très différente.`, r`9 % n'est vrai que pour $n = 100$. Sur 18 personnes, 9 en représentent la moitié.`, r`18 et 100 sont les tailles d'échantillon, pas des proportions.`], correction: [[r`Échantillon de 18.`, r`\dfrac{9}{18} = 0{,}5 = 50\,\%`], [r`Échantillon de 100.`, r`\dfrac{9}{100} = 0{,}09 = 9\,\%`]] },
    { id: 'fq4', notion: 'frequences', enonce: r`Cantine A : 45 clients végétariens sur 300. Cantine B : 30 sur 120. Laquelle a la plus forte part de végétariens ?`, choix: [r`B : 25 % contre 15 % pour A`, r`A : 45 végétariens contre 30`, r`On ne peut pas comparer : les échantillons n'ont pas la même taille`], bonne: 0,
      pourquoi: [r`45 ÷ 300 = 15 % ; 30 ÷ 120 = 25 %. Les proportions expriment le poids relatif de chaque catégorie.`, r`Comparer des fréquences n'a pas de sens quand les échantillons diffèrent : 45 sur 300, c'est moins que 30 sur 120.`, r`C'est justement ce que permettent les proportions : comparer des groupes de tailles différentes.`] },
    { id: 'fq5', notion: 'frequences', enonce: r`Q4_Conviviality : les fréquences des cinq modalités sont 9, 20, 35, 16 et 31, pour un échantillon de 120. Que conclure ?`, choix: [r`Il y a 9 données manquantes : s'il n'y en avait aucune, les fréquences totaliseraient 120`, r`Le tableau est faux : la somme des fréquences doit faire 100`, r`Le tableau est faux : la somme des fréquences doit toujours faire 120`], bonne: 0,
      pourquoi: [r`9 + 20 + 35 + 16 + 31 = 111. Sans donnée manquante, la somme des fréquences égale la taille de l'échantillon ; l'écart (9) est le nombre de manquantes.`, r`C'est la somme des proportions (en %) qui fait 100. Les fréquences, elles, se somment en nombre de répondants.`, r`Elle fait 120 seulement s'il n'y a aucune donnée manquante.`] },
    { id: 'fq6', notion: 'frequences', enonce: r`Fréquence de visite (120 répondants) : Never 9 ; Less than once a month 9 ; 1-3 times a month 18 ; 1-2 times a week 29 ; 3-4 times a week 35 ; 5 or more 20. Quelle proportion va à la cantine au moins une fois par semaine ?`, choix: ['70 %', '45,83 %', '84 %'], bonne: 0,
      pourquoi: [r`Au moins une fois par semaine : 29 + 35 + 20 = 84 répondants ; 84 ÷ 120 = 0,70.`, r`45,83 % = 55 ÷ 120 : tu as oublié la catégorie « 1-2 times a week ».`, r`84 est la fréquence : il faut la diviser par 120.`],
      correction: [[r`On additionne les trois catégories hebdomadaires.`, r`29 + 35 + 20 = 84`], [r`On divise par la taille de l'échantillon.`, r`84 \div 120 = 0{,}70`]] },
    { id: 'fq7', notion: 'frequences', gen: () => {
      let n, a, b, p;
      do { n = tirer([40, 50, 80, 200]); a = entier(3, n / 4); b = entier(3, n / 4); p = (a + b) * 100 / n; } while (!Number.isInteger(p) || !Number.isInteger(a * 100 / n) || a === b || p === 50);
      return { enonce: r`Échantillon de ${n} personnes, sans donnée manquante : ${a} choisissent la modalité A, ${b} la modalité B. Quelle proportion a choisi A ou B ?`, choix: [`${p} %`, `${a * 100 / n} %`, `${100 - p} %`], bonne: 0,
        pourquoi: [r`On additionne les fréquences (${a} + ${b} = ${a + b}), puis on divise par ${n}.`, r`${a * 100 / n} %, c'est la seule modalité A : il fallait ajouter B.`, r`${100 - p} %, c'est la part de ceux qui n'ont choisi ni A ni B.`],
        correction: [[r`Fréquence des deux modalités.`, r`${a} + ${b} = ${a + b}`], [r`On divise par la taille de l'échantillon.`, r`\dfrac{${a + b}}{${n}} = ${String(p / 100).replace('.', '{,}')}`]] };
    } },
    { id: 'fq8', notion: 'frequences', enonce: r`Dans un rapport, tu lis : « Proportion de femmes : 0,57 ». Est-ce correct ?`, choix: [r`Oui : une proportion peut s'écrire 0,57 ou 57 %`, r`Non : une proportion s'écrit toujours en pourcentage`, r`Non : 0,57 est une fréquence ; la proportion serait 57`], bonne: 0,
      pourquoi: [r`Le cours admet les deux formes.`, r`La forme décimale est tout aussi valable.`, r`Une fréquence est un nombre d'individus (par exemple 68), pas une valeur entre 0 et 1.`] },
    { id: 'fq9', notion: 'frequences', enonce: r`Un rapport écrit seulement : « 9 étudiants ne vont jamais à la cantine ». Que manque-t-il pour juger si c'est beaucoup ?`, choix: [r`La taille de l'échantillon (ou la proportion)`, r`Le mode de la variable « fréquence de visite »`, r`L'écart-type de la variable`], bonne: 0,
      pourquoi: [r`Une fréquence peut être peu informative si la taille de l'échantillon n'est pas indiquée : 9 sur 18 ou 9 sur 120 ne disent pas la même chose.`, r`Le mode dirait quelle réponse est la plus fréquente, pas ce que pèsent ces 9 étudiants.`, r`L'écart-type concerne les variables quantitatives. Ici il s'agit de situer une fréquence.`] },
    { id: 'fq-o1', notion: 'frequences', ouverte: true, enonce: r`Quelle différence y a-t-il entre une fréquence et une proportion ? Pourquoi présenter plutôt des proportions ?`,
      modele: r`La fréquence est le nombre d'individus de l'échantillon ayant répondu une modalité. La proportion s'obtient en divisant la fréquence par la taille de l'échantillon ; elle s'exprime sous forme décimale ou en pourcentage. Une fréquence peut être peu informative si la taille de l'échantillon n'est pas indiquée : 9 réponses, c'est 50 % d'un échantillon de 18 mais 9 % d'un échantillon de 100. Les proportions expriment le poids relatif de chaque catégorie et sont donc plus faciles à communiquer et à interpréter.`,
      attendu: [r`Fréquence = <b>nombre d'individus</b> ayant répondu la modalité.`, r`Proportion = <b>fréquence / taille de l'échantillon</b>, en décimal ou en pourcentage.`, r`La fréquence seule est peu informative sans la taille de l'échantillon.`, r`La proportion exprime le <b>poids relatif</b> de chaque catégorie.`] },
    { id: 'fq-o2', notion: 'frequences', ouverte: true, enonce: r`Interprétez ce tableau de fréquences (fréquence de visite à la cantine) : Never 9 ; Less than once a month 9 ; 1-3 times a month 18 ; 1-2 time a week 29 ; 3-4 time a week 35 ; 5 or more time a week 20 ; Grand Total 120. L'échantillon compte 120 étudiants.`,
      modele: r`La catégorie la plus fréquente est « 3-4 time a week » (35 répondants, soit 29,17 %) ; les moins fréquentes sont « Never » et « Less than once a month » (9 répondants chacune, soit 7,5 %). La plupart des étudiants mangent donc régulièrement à la cantine : 84 sur 120, soit 70 %, y vont au moins une fois par semaine. La somme des fréquences est égale à la taille de l'échantillon (120) : il n'y a aucune donnée manquante. (Le cours pose ces questions d'interprétation sans corrigé complet : il écrit seulement que les valeurs 1 et 2 sont les moins présentes, que de nombreux participants ont répondu la valeur 5, et que la somme des fréquences est égale à la taille de l'échantillon.)`,
      attendu: [r`La modalité la <b>plus</b> fréquente et la <b>moins</b> fréquente, avec leurs chiffres.`, r`Au moins une <b>proportion</b> calculée de tête (9 sur 120 = 7,5 % ; 84 sur 120 = 70 % ; 35 sur 120, un peu moins de 30 %).`, r`Une conclusion sur les habitudes : la majorité y va au moins une fois par semaine.`, r`Somme des fréquences = taille de l'échantillon : pas de données manquantes.`] },

    /* ---------- La PivotTable dans Excel ---------- */
    { id: 'pv1', notion: 'pivot', enonce: r`Tu dois compter combien de répondants ont choisi chacune des six formules de Q3. Que construis-tu ?`, choix: [r`Le tableau de fréquences de Q3 (tableau croisé dynamique)`, r`Les mesures de tendance centrale de Q3 : moyenne et médiane`, r`Le compte des cellules vides de la colonne Q3`], bonne: 0,
      pourquoi: [r`Le tableau croisé dynamique résume les données : il donne la fréquence de chaque modalité.`, r`Moyenne et médiane ne disent pas combien de répondants ont choisi chaque formule ; et pour une variable nominale, elles n'ont pas de sens.`, r`Les cellules vides sont les données manquantes : elles ne disent rien des formules choisies.`] },
    { id: 'pv6', notion: 'pivot', enonce: r`Dans le tableau de fréquences d'une question, une ligne regroupe les cellules vides de la colonne. Que représente-t-elle ?`, choix: [r`Les répondants qui n'ont pas répondu à la question`, r`Une modalité « Autre » proposée dans le questionnaire`, r`Les répondants supprimés pendant le nettoyage`], bonne: 0,
      pourquoi: [r`Les cellules vides sont les données manquantes : les répondants qui n'ont pas répondu. On retire cette ligne des tableaux et des graphiques.`, r`Une modalité proposée apparaît sous son propre nom, pas comme une cellule vide.`, r`Les répondants supprimés ne sont plus dans la base : ils n'apparaissent nulle part.`] },
    { id: 'pv8', notion: 'pivot', enonce: r`Le tableau affiche les codes 1, 2, 3, 4, 5, 6. Où trouver ce que chaque valeur signifie ?`, choix: [r`Dans le codebook ou le questionnaire original`, r`Dans la ligne Grand Total du tableau`, r`Dans le tableau des mesures de tendance centrale`], bonne: 0,
      pourquoi: [r`On y lit l'option de réponse qui correspond à chaque valeur, pour ajouter des libellés explicites.`, r`Le Grand Total est la somme des fréquences : il ne dit rien de la signification des codes.`, r`Moyenne, médiane ou mode se calculent sur les codes : ils ne donnent pas les libellés.`] },
    /* ---------- Données manquantes ---------- */
    { id: 'dm1', notion: 'manquantes', enonce: r`Q4_Conviviality : la somme des fréquences (Grand Total) vaut 111 pour un échantillon de 120. Qu'est-ce que cela signifie ?`, choix: [r`Il y a des données manquantes, qu'il faut mentionner dans le rapport`, r`Il y a 111 données manquantes`, r`Une modalité n'a été choisie par aucun répondant`], bonne: 0,
      pourquoi: [r`Somme des fréquences inférieure à la taille de l'échantillon : 9 personnes n'ont pas répondu.`, r`111 est le nombre de réponses valides. Les données manquantes sont la différence : 9.`, r`Une modalité que personne n'a choisie ne réduit pas la somme des fréquences : ce n'est pas une donnée manquante.`] },
    { id: 'dm2', notion: 'manquantes', gen: () => {
      const v = tirer([90, 80, 75, 60]), pas = { 90: 9, 80: 4, 75: 3, 60: 3 }[v];
      let c; do { c = pas * entier(4, Math.floor(v / (2 * pas))); } while (c * 100 / v === c);
      return { enonce: r`Échantillon de 120. Une question a reçu ${v} réponses valides. La modalité A compte ${c} réponses. Quel valid percentage rapportes-tu pour A ?`, choix: [`${nb(c * 100 / v)} %`, `${nb(c * 100 / 120)} %`, `${c} %`], bonne: 0,
        pourquoi: [r`Un valid percentage se calcule sur les réponses valides : ${c} ÷ ${v}.`, r`${c} ÷ 120 est le pourcentage sur l'échantillon total, données manquantes comprises. Le valid percentage divise par les ${v} réponses valides.`, r`${c} est la fréquence : il faut la diviser par le nombre de réponses valides.`],
        correction: [[r`Base : les réponses valides.`, r`${v}`], [r`Valid percentage de A.`, r`${c} \div ${v} \times 100`]] };
    } },
    { id: 'dm4', notion: 'manquantes', enonce: r`Q4 a 9 données manquantes sur 120. Pourtant, les pourcentages du tableau totalisent 100 %. Pourquoi ?`, choix: [r`Ce sont des valid percentages, calculés sur les 111 réponses valides`, r`Les 9 manquantes sont réparties entre les modalités, au prorata`, r`Les 9 manquantes sont ajoutées à la modalité la plus fréquente`], bonne: 0,
      pourquoi: [r`Casewise deletion : les manquantes sont exclues du calcul, la base devient 111, et les pourcentages valides totalisent 100 %.`, r`Aucune réponse n'est inventée : les vides sont simplement exclus du calcul.`, r`Rien n'est ajouté à une modalité : les manquantes sont écartées.`] },
    { id: 'dm5', notion: 'manquantes', enonce: r`Q4 : 111 réponses valides, 9 manquantes ; 20 répondants mangent avec un ami. Quelle phrase de rapport est correcte ?`, choix: [r`« 18,02 % des répondants mangent avec un ami (sur 111 réponses valides ; 9 manquantes). »`, r`« 18,02 % des 120 étudiants interrogés mangent avec un ami (aucune donnée manquante). »`, r`« 16,7 % des répondants valides mangent avec un ami (9 données manquantes). »`], bonne: 0,
      pourquoi: [r`20 ÷ 111 = 18,02 % ; la base de calcul et les manquantes sont mentionnées.`, r`18,02 % est calculé sur 111, pas sur 120 : la phrase se trompe de base.`, r`16,7 % = 20 ÷ 120 : ce n'est pas un pourcentage des réponses valides.`] },
    { id: 'dm6', notion: 'manquantes', enonce: r`« With one friend » : 20 réponses. 111 réponses valides, échantillon de 120. Quel valid percentage rapportes-tu ?`, choix: ['18,02 %', '16,7 %', '20 %'], bonne: 0,
      pourquoi: [r`Le valid percentage se calcule sur les données disponibles : 20 sur 111.`, r`16,7 % serait le pourcentage calculé sur l'échantillon total (20 sur 120). Le valid percentage exclut les réponses manquantes.`, r`20 est la fréquence, pas un pourcentage.`], correction: [[r`Base : les 111 réponses valides.`, r`\dfrac{20 \times 100}{111} \approx 18{,}02\,\%`], [r`Sur l'échantillon total, on aurait obtenu moins.`, r`\dfrac{20 \times 100}{120} \approx 16{,}7\,\%`]] },
    { id: 'dm7', notion: 'manquantes', enonce: r`Q11_Gender : seules 3 des 4 options de réponse apparaissent dans le tableau, et le Grand Total vaut 120 pour 120 répondants. Conclusion ?`, choix: [r`Personne n'a choisi « Prefer not to say » ; aucune donnée manquante`, r`Il y a des données manquantes : une des options a disparu du tableau`, r`L'option a été supprimée du questionnaire avant la collecte`], bonne: 0,
      pourquoi: [r`Une option absente n'a simplement été choisie par personne. Et somme des fréquences = taille de l'échantillon.`, r`Les données manquantes se repèrent au Grand Total. Ici il est égal à la taille de l'échantillon.`, r`L'option existe dans le questionnaire : elle n'apparaît pas parce que sa fréquence est nulle.`] },
    { id: 'dm8', notion: 'manquantes', enonce: r`Une variable a des données manquantes. Si l'on calculait les pourcentages sur l'échantillon total plutôt que sur les réponses valides, ils seraient :`, choix: ['plus faibles', 'plus élevés', 'identiques'], bonne: 0,
      pourquoi: [r`On divise la même fréquence par un nombre plus grand : 20 sur 120 (16,7 %) contre 20 sur 111 (18,02 %).`, r`Diviser par un nombre plus grand donne un résultat plus petit, pas plus grand.`, r`Ils ne seraient identiques que sans aucune donnée manquante.`] },
    { id: 'dm9', notion: 'manquantes', enonce: r`Échantillon de 120 : la variable A a 30 données manquantes, la variable B n'en a aucune. Pour laquelle le valid percentage s'écarte-t-il le plus du pourcentage calculé sur les 120 ?`, choix: [r`A : plus il y a de manquantes, plus les deux bases de calcul s'écartent`, r`B : sans manquantes, la base de calcul est plus grande`, r`Aucune : les deux pourcentages sont toujours identiques`], bonne: 0,
      pourquoi: [r`Pour A, le valid percentage divise par 90 au lieu de 120 ; pour B, on divise par 120 dans les deux cas.`, r`Sans manquantes, les réponses valides sont 120 : les deux pourcentages coïncident.`, r`Ils ne coïncident que s'il n'y a aucune donnée manquante.`] },
    { id: 'dm-o1', notion: 'manquantes', ouverte: true, enonce: r`Le tableau de fréquences de Q4_Conviviality affiche un Grand Total de 111, alors que l'échantillon compte 120 étudiants. Que constatez-vous, comment le chiffrer, et que faites-vous dans le rapport ?`,
      modele: r`La somme des fréquences est inférieure à la taille de l'échantillon : il y a donc des données manquantes. On les calcule manuellement, taille de l'échantillon moins Grand Total, soit 120 − 111 = 9. Ces données manquantes doivent être mentionnées dans le rapport, et les pourcentages présentés sont des valid percentages, calculés sur les 111 réponses valides.`,
      attendu: [r`Somme des fréquences <b>inférieure</b> à la taille de l'échantillon = données manquantes.`, r`Le calcul : <b>120 − 111 = 9</b>.`, r`Il faut les <b>mentionner dans le rapport</b>.`, r`Les pourcentages portent sur les réponses valides.`] },
    { id: 'dm-o2', notion: 'manquantes', ouverte: true, enonce: r`Pour la modalité « With one friend » (20 réponses), le tableau affiche 18,02 %, alors que 20 sur 120 font 16,7 %. Expliquez cet écart.`,
      modele: r`Seuls 111 des 120 participants ont répondu à la question : il y a 9 données manquantes. Les réponses manquantes sont exclues du calcul des pourcentages : cette approche s'appelle casewise deletion. Elle produit des valid percentages, calculés uniquement sur les répondants ayant fourni une réponse valide, soit 20 sur 111 = 18,02 %. Calculé sur l'échantillon total, le pourcentage serait de 16,7 % : les proportions sont affectées par les données manquantes.`,
      attendu: [r`La base du calcul : <b>111 réponses valides</b>, pas 120.`, r`Le terme <b>casewise deletion</b>.`, r`Le terme <b>valid percentages</b> et sa définition.`, r`Les proportions sont affectées par les données manquantes.`] },

    /* ---------- Graphiques ---------- */
    { id: 'gr1', notion: 'graphiques', enonce: r`Laquelle de ces variables peut être représentée en secteurs, d'après le cours ?`, choix: [r`Le genre (3 modalités choisies)`, r`La fréquence de visite (6 modalités ordonnées)`, r`La marque de jean préférée (9 modalités)`], bonne: 0,
      pourquoi: [r`Variable nominale avec peu de modalités : le graphique en secteurs convient.`, r`Le graphique en secteurs ne représente pas bien les variables ordinales.`, r`Plus de 5-6 modalités : le graphique en secteurs devient illisible.`] },
    { id: 'gr2', notion: 'graphiques', enonce: r`Q3, type de formule (nominale, 6 modalités) : secteurs ou barres ?`, choix: [r`Les deux sont possibles ; le cours la présente en barres, le graphique le plus facile à lire`, r`Secteurs obligatoirement, puisque la variable est nominale`, r`Ni l'un ni l'autre : au-delà de 5 modalités, on se limite à un tableau`], bonne: 0,
      pourquoi: [r`6 modalités reste dans la limite des 5-6 du secteur ; mais les barres sont les plus lisibles, et le cours les utilise pour Q3.`, r`Le secteur convient au nominal, mais n'est jamais obligatoire.`, r`La limite de 5-6 modalités concerne les secteurs ; les barres conviennent à beaucoup de modalités.`] },
    { id: 'gr8', notion: 'graphiques', enonce: r`Un camarade présente tous ses résultats en graphiques en ligne 3D, « plus modernes ». Que lui objectes-tu, d'après le cours ?`, choix: [r`On choisit les graphiques les plus lisibles, pas les plus jolis`, r`La 3D n'est interdite que pour les variables nominales`, r`Rien : le choix du graphique est libre`], bonne: 0,
      pourquoi: [r`Le critère du cours est la lisibilité, pour les graphiques comme pour les couleurs.`, r`Le cours ne fait pas de règle sur la 3D par type de variable : il demande la lisibilité partout.`, r`Le type de graphique se choisit selon la nature des données et l'objectif, avec la lisibilité comme critère.`] },
    { id: 'gr9', notion: 'graphiques', enonce: r`Selon le cours, le type de graphique se choisit en fonction :`, choix: [r`de la nature des données et de l'objectif de l'analyse`, r`du nombre de répondants de l'enquête`, r`du type de graphique qu'Excel propose en premier`], bonne: 0,
      pourquoi: [r`Excel propose un large éventail d'options : il faut choisir le plus adapté.`, r`La taille de l'échantillon ne décide pas du graphique ; c'est la nature de la variable (nominale, ordinale) qui compte.`, r`Le premier graphique proposé n'est pas forcément adapté à la variable.`] },
    { id: 'gr-o1', notion: 'graphiques', ouverte: true, enonce: r`Vous devez représenter deux variables nominales de l'enquête : le genre (3 modalités observées) et le type de formule de repas (6 modalités). Quel graphique recommandez-vous pour chacune, et pourquoi ?`,
      modele: r`Pour le genre, un graphique en secteurs convient : c'est une variable nominale et le nombre de modalités est raisonnable (moins de 5-6). Pour le type de formule, avec 6 modalités, on est à la limite du graphique en secteurs : le graphique en barres est préférable, car c'est le plus facile à lire. Comme la variable est nominale, on trie les barres de la modalité la plus fréquente à la moins fréquente. Dans les deux cas, on exclut « (blank) » et on ajoute un titre et des étiquettes de données.`,
      attendu: [r`Secteurs : variables <b>nominales</b>, <b>5-6 modalités maximum</b>.`, r`Barres : le graphique <b>le plus facile à lire</b>.`, r`Le <b>tri</b> des modalités pour une variable nominale.`, r`Titre, étiquettes de données, exclusion de « (blank) ».`] },
    { id: 'gr-o2', notion: 'graphiques', ouverte: true, enonce: r`Vous préparez un graphique en secteurs pour le rapport. Quelles règles du cours appliquez-vous pour qu'il soit lisible et utile ?`,
      modele: r`Le graphique doit comporter un titre qui illustre son contenu et des modalités clairement indiquées, avec les pourcentages affichés ; si la place manque dans les secteurs, on met une légende sur le côté. On choisit les couleurs pour maximiser la lisibilité, pas pour faire joli. On exclut les données manquantes (« (blank) ») du graphique et de la légende. Enfin, le graphique est décrit et commenté, en citant seulement les données les plus pertinentes pour la recherche.`,
      attendu: [r`Un <b>titre</b> qui illustre le contenu.`, r`Des <b>modalités clairement indiquées</b> et les pourcentages (légende sur le côté si besoin).`, r`Des couleurs choisies pour la <b>lisibilité</b>.`, r`L'exclusion des <b>données manquantes</b>.`, r`Un graphique <b>décrit et commenté</b>.`] },

    /* ---------- Présenter tableaux, graphiques et échantillon ---------- */
    { id: 'pr1', notion: 'presentation', enonce: r`Q1 (fréquence de visite, ordinale) et Q3 (type de formule, nominale) : pour laquelle tries-tu les barres selon les pourcentages ?`, choix: ['Pour Q3 seulement', 'Pour les deux, pour faire ressortir le mode', 'Pour Q1 seulement, puisque ses modalités ont un ordre'], bonne: 0,
      pourquoi: [r`Nominale : on trie. Ordinale : on garde l'ordre naturel des modalités.`, r`Trier une ordinale casserait son ordre naturel, de « Never » à « 5 or more times a week ».`, r`C'est l'inverse : l'ordre naturel de Q1 se conserve, c'est Q3 qu'on trie.`] },
    { id: 'pr2', notion: 'presentation', enonce: r`Q11 (genre) : Female 68, Male 49, Not binary 3, et une ligne pour les cellules vides. Comment présentes-tu le tableau ?`, choix: [r`Modalités triées selon les fréquences, ligne des cellules vides retirée`, r`Modalités dans l'ordre du questionnaire, ligne des cellules vides retirée`, r`Modalités triées selon les fréquences, ligne des cellules vides gardée pour montrer les non-réponses`], bonne: 0,
      pourquoi: [r`Variable nominale : on trie les modalités et on exclut les données manquantes.`, r`L'ordre du questionnaire n'a pas de sens pour une nominale : le cours conseille de trier.`, r`On exclut les données manquantes du tableau ; on les mentionne dans le texte.`] },
    { id: 'pr3', notion: 'presentation', enonce: r`Plusieurs questions partagent une même échelle de Likert (tableau d'échelles). Comment le cours propose-t-il de présenter les résultats ?`, choix: [r`Sous une forme agrégée, après avoir calculé l'indice global du construit`, r`Avec un graphique en secteurs par item`, r`En triant les modalités de la plus fréquente à la moins fréquente`], bonne: 0,
      pourquoi: [r`On condense les items de l'échelle de Likert en un seul indice en créant une nouvelle variable.`, r`Le graphique en secteurs ne représente pas bien les variables ordinales, et multiplier les graphiques n'aide pas la lecture.`, r`Pour les échelles de Likert, on ne change pas l'ordre des modalités.`] },
    { id: 'pr4', notion: 'presentation', enonce: r`Quel élément un graphique doit-il toujours comporter ?`, choix: [r`Un titre illustrant son contenu`, r`Le tableau de fréquences correspondant, juste en dessous`, r`Des couleurs différentes pour chaque barre`], bonne: 0,
      pourquoi: [r`Et il doit toujours être décrit et commenté.`, r`Graphique et tableau pour une même variable, c'est redondant : il faut choisir.`, r`Les couleurs se choisissent pour la lisibilité ; le cours n'impose rien de tel.`] },
    { id: 'pr5', notion: 'presentation', enonce: r`Dans le commentaire d'un graphique, quelles données faut-il mentionner ?`, choix: [r`Seulement les plus pertinentes pour la recherche`, r`Chaque donnée du graphique, une par une`, r`Aucune : un graphique avec des étiquettes se passe de commentaire`], bonne: 0,
      pourquoi: [r`Il n'est pas nécessaire de mentionner chaque donnée.`, r`Le cours dit explicitement que ce n'est pas nécessaire.`, r`Un graphique doit toujours être décrit et commenté.`] },
    { id: 'pr6', notion: 'presentation', enonce: r`Présenter à la fois un tableau et un graphique pour une même variable, c'est :`, choix: [r`redondant : il faut choisir celui qui illustre le mieux les données`, r`obligatoire dans un rapport`, r`recommandé pour les variables ordinales seulement`], bonne: 0,
      pourquoi: [r`Les graphiques ont pour but de simplifier la lecture et la compréhension : inutile de doubler l'information.`, r`Le cours dit l'inverse : c'est redondant.`, r`La règle ne dépend pas du type de variable.`] },
    { id: 'pr7', notion: 'presentation', enonce: r`Où place-t-on, en général, la description de l'échantillon dans un rapport ?`, choix: [r`Au début de la section d'analyse des données`, r`En annexe, après la conclusion`, r`À la fin de la section d'analyse, après les analyses bivariées`], bonne: 0,
      pourquoi: [r`Le lecteur doit d'abord savoir qui a répondu.`, r`Un rapport doit toujours présenter l'échantillon, et le cours le place au début de l'analyse.`, r`Elle ouvre la section d'analyse, elle ne la ferme pas.`] },
    { id: 'pr8', notion: 'presentation', enonce: r`Que doit présenter la description de l'échantillon ?`, choix: [r`Les principales variables démographiques et quelques variables de base`, r`Toutes les variables du questionnaire, une par une`, r`Uniquement les liens entre deux variables démographiques`], bonne: 0,
      pourquoi: [r`Genre, âge, niveau d'études, plus quelques variables qui déterminent les caractéristiques de l'échantillon.`, r`Seules quelques variables décrivent l'échantillon ; les autres sont analysées ensuite.`, r`Les liens entre variables relèvent de l'analyse bivariée. La description de l'échantillon est univariée.`] },
    { id: 'pr9', notion: 'presentation', enonce: r`Dans une enquête « automobile », pourquoi la question « possession » peut-elle faire partie de la description de l'échantillon ?`, choix: [r`Être propriétaire d'une voiture est une caractéristique clé de l'étude`, r`C'est une variable démographique, au même titre que le genre et l'âge`, r`C'est la seule variable quantitative de cette enquête automobile`], bonne: 0,
      pourquoi: [r`C'est une « variable de base » qui détermine les caractéristiques de l'échantillon.`, r`Les variables démographiques citées sont le genre, l'âge et le niveau d'études. La possession est une variable de base propre à l'étude.`, r`Posséder ou non une voiture n'est pas une quantité : c'est une variable qualitative.`] },
    { id: 'pr10', notion: 'presentation', enonce: r`Dans un graphique en secteurs, l'espace manque à l'intérieur pour écrire le nom des modalités. Que faire ?`, choix: [r`Placer une légende sur le côté`, r`Supprimer le nom des modalités`, r`Retirer les modalités les moins fréquentes`], bonne: 0,
      pourquoi: [r`Les modalités de la question doivent toujours être clairement indiquées.`, r`Sans le nom des modalités, le graphique devient illisible.`, r`On ne supprime pas des réponses pour gagner de la place.`] },
    { id: 'pr11', notion: 'presentation', enonce: r`Quel type d'analyse est particulièrement utile pour décrire l'échantillon d'une enquête ?`, choix: [r`L'analyse univariée`, r`L'analyse bivariée`, r`La statistique inférentielle`], bonne: 0,
      pourquoi: [r`On décrit une variable à la fois : genre, âge, niveau d'études.`, r`L'analyse bivariée cherche un lien entre deux variables, ce qui n'est pas l'objet de la description de l'échantillon.`, r`Décrire qui a répondu ne demande aucune conclusion au-delà des données.`] },
    { id: 'pr-o1', notion: 'presentation', ouverte: true, enonce: r`Quelles règles de présentation appliquez-vous à une variable nominale, et lesquelles à une variable ordinale ou à une échelle de Likert ?`,
      modele: r`Pour une variable nominale, on trie les modalités selon les fréquences ou les pourcentages, on exclut les données manquantes, on utilise un graphique en secteurs seulement si le nombre de modalités ne dépasse pas 5 ou 6, et on choisit les graphiques les plus lisibles, pas les plus jolis. Pour une variable ordinale ou une échelle de Likert, on ne change pas l'ordre des modalités : elles restent dans leur ordre naturel. On exclut aussi les données manquantes, et on condense les items d'une échelle de Likert en un seul indice en créant une nouvelle variable.`,
      attendu: [r`Nominale : <b>trier</b> les modalités.`, r`Ordinale et Likert : <b>ne pas trier</b>, ordre naturel.`, r`Dans les deux cas : <b>exclure les données manquantes</b>.`, r`Secteurs seulement jusqu'à 5-6 modalités ; lisible plutôt que joli.`, r`Likert : condenser les items en un seul indice.`] },
    { id: 'pr-o2', notion: 'presentation', ouverte: true, enonce: r`On vous demande de décrire l'échantillon de l'enquête sur la cantine (questions sur la fréquence de visite, le type de formule, le prix, la satisfaction, l'âge, le genre, le niveau d'études). Quelles variables retenez-vous, et où placez-vous cette description dans le rapport ?`,
      modele: r`La description de l'échantillon présente les principales variables démographiques : le genre, l'âge et le niveau d'études. On y ajoute quelques variables de base qui déterminent les caractéristiques de l'échantillon, par exemple la fréquence de visite à la cantine, caractéristique clé de cette étude. Chaque variable fait l'objet d'une analyse univariée, avec un graphique ou un tableau et un court commentaire. Cette description se place au début de la section d'analyse des données. (Le cours ne dit pas quelles variables de base retenir pour cette enquête : son seul exemple est la question « possession » d'une enquête automobile. Le choix de la fréquence de visite est donc à justifier.)`,
      attendu: [r`Les variables <b>démographiques</b> : genre, âge, niveau d'études.`, r`Une ou quelques <b>variables de base</b> propres à l'étude, justifiées.`, r`Une analyse <b>univariée</b> pour chacune, avec commentaire.`, r`L'emplacement : <b>au début de la section d'analyse des données</b>.`] },
    { id: 'pr-o3', notion: 'presentation', ouverte: true, enonce: r`D'après le cours, qu'est-ce qu'un graphique bien conçu ?`,
      modele: r`Un graphique bien conçu comporte toujours un titre illustrant son contenu. Les modalités de la question sont clairement indiquées ; dans un graphique en secteurs, si l'espace manque à l'intérieur, on place une légende sur le côté. Il est toujours décrit et commenté, en mentionnant seulement les données les plus pertinentes pour la recherche, et l'on peut indiquer la question exacte du questionnaire.`,
      attendu: [r`Un <b>titre</b> illustrant le contenu.`, r`Des <b>modalités clairement indiquées</b> (légende sur le côté si besoin).`, r`Une <b>description et un commentaire</b>, limités aux données les plus pertinentes.`, r`En option, la question exacte du questionnaire.`] },

    /* ---------- Tendance centrale et mode ---------- */
    { id: 'mo1', notion: 'mode', enonce: r`Q1, fréquence de visite (ordinale, de « Never » à « 5 or more times a week »), question à choix. Quelle mesure de tendance centrale le cours permet-il ?`, choix: [r`Le mode, seule mesure estimable pour une catégorielle ordinale`, r`La médiane, puisque les modalités sont ordonnées`, r`La moyenne des codes de 1 à 6`], bonne: 0,
      pourquoi: [r`Pour une variable catégorielle ordinale à cocher (comme les tranches d'âge), le cours dit que le mode est la seule mesure que l'on puisse estimer.`, r`Tentant, mais le cours réserve moyenne et médiane aux variables quantitatives (et aux Likert).`, r`Les codes ne sont pas des nombres de visites : leur moyenne n'a pas de sens.`] },
    { id: 'mo2', notion: 'mode', enonce: r`Q5_Price (prix d'un repas, question ouverte) : le mode vaut 9,7 €. Pourquoi ne pas le rapporter ?`, choix: [r`Pour une variable quantitative, le mode n'est pas approprié`, r`Parce que 9,7 € n'est pas un prix proposé dans le questionnaire`, r`Parce que le mode ne se calcule que sur des nombres entiers`], bonne: 0,
      pourquoi: [r`Le mode n'est pertinent que pour les variables qualitatives.`, r`C'est une question ouverte : aucun prix n'est proposé, chacun écrit le sien.`, r`Un mode peut très bien être un nombre à virgule ; le problème n'est pas là.`] },
    { id: 'mo3', notion: 'mode', enonce: r`Q11 (genre) est codée de 1 à 4. Les statistiques descriptives donnent Mean 1,46 ; Median 1 ; Mode 1. Que rapportes-tu ?`, choix: [r`Le mode : la modalité codée 1`, r`La médiane, qui résiste aux valeurs extrêmes`, r`La moyenne, puisque c'est la règle générale`], bonne: 0,
      pourquoi: [r`Variable nominale : seul le mode est approprié. On rapporte la modalité (par exemple « Female »), pas le code.`, r`La médiane suppose des valeurs ordonnées ; des codes de genre n'en ont pas.`, r`La règle générale vaut pour les variables quantitatives.`] },
    { id: 'mo4', notion: 'mode', enonce: r`Q3_MealFormula (type de formule, question à choix multiple) : les statistiques descriptives donnent Mean 3,26 ; Median 4 ; Mode 4. Que rapportes-tu ?`, choix: ['Le mode', 'La moyenne, 3,26', 'La médiane'], bonne: 0,
      pourquoi: [r`C'est une variable qualitative nominale : seul le mode peut être estimé.`, r`3,26 est une moyenne de codes (1 = plat seul, 2 = plat + boisson…) : elle n'a aucun sens.`, r`La médiane vaut pour une variable quantitative. Ici les codes ne sont que des étiquettes.`] },
    { id: 'mo5', notion: 'mode', enonce: r`Pour Q3_MealFormula, le mode vaut 4, et le code 4 correspond à « complete meal ». Comment l'interpréter ?`, choix: [r`La formule la plus souvent choisie est « complete meal »`, r`Les étudiants achètent en moyenne 4 formules par semaine`, r`4 % des étudiants prennent un repas complet`], bonne: 0,
      pourquoi: [r`Le mode est la modalité la plus fréquente : on traduit le code en libellé.`, r`Le mode n'est pas une moyenne, et 4 est un code, pas une quantité.`, r`4 est le code de la modalité, pas un pourcentage (le repas complet représente 25,23 % des réponses).`] },
    { id: 'mo6', notion: 'mode', enonce: r`Laquelle de ces phrases décrit une tendance centrale ?`, choix: [r`« La plupart des étudiants paient autour de 7 € par repas. »`, r`« Les prix payés vont de 3 € à 12,21 €. »`, r`« Plus le repas est cher, plus l'étudiant se dit satisfait. »`], bonne: 0,
      pourquoi: [r`La tendance centrale : le degré auquel les valeurs se regroupent autour d'une valeur typique.`, r`Un minimum et un maximum décrivent l'étendue des valeurs, pas leur valeur typique.`, r`C'est un lien entre deux variables : analyse bivariée.`] },
    { id: 'mo7', notion: 'mode', enonce: r`Laquelle de ces mesures ne figure pas dans la liste des quatre mesures principales du cours ?`, choix: [r`L'étendue (Range)`, r`L'écart-type`, r`La médiane`], bonne: 0,
      pourquoi: [r`La liste du cours : mode, moyenne, médiane, écart-type. « Range » apparaît dans le tableau des statistiques descriptives, pas dans cette liste.`, r`L'écart-type est la quatrième mesure de la liste.`, r`La médiane est la troisième mesure de la liste.`] },
    { id: 'mo8', notion: 'mode', gen: () => {
      const N = tirer([120, 200, 240]), m = N * 30 / 100, noms = melanger(['la tarte', 'le yaourt', 'le fruit', 'la glace']);
      const c1 = { 120: entier(31, 35), 200: entier(50, 58), 240: entier(60, 70) }[N], c2 = Math.floor((N - m - c1) / 2) + 1, c3 = N - m - c1 - c2;
      const liste = melanger([`${noms[0]} 30 %`, `${noms[1]} ${c1} réponses`, `${noms[2]} ${c2} réponses`, `${noms[3]} ${c3} réponses`]).join(' ; ');
      return { enonce: r`Dessert préféré (${N} répondants) : ${liste}. Quel est le mode ?`, choix: [noms[0], noms[1], `${m}`], bonne: 0,
        pourquoi: [r`30 % de ${N}, c'est ${m} réponses : plus que ${c1}. ${noms[0]} est la modalité la plus fréquente.`, r`${c1} est le plus grand nombre écrit, mais ${noms[0]} représente 30 % de ${N}, soit ${m} réponses.`, r`${m} est la fréquence du mode ; le mode est la modalité, pas le nombre.`],
        correction: [[r`On convertit le pourcentage en fréquence.`, r`0{,}30 \times ${N} = ${m}`], [r`On compare les fréquences.`, r`${m} > ${c1}`]] };
    } },
    { id: 'mo9', notion: 'mode', enonce: r`Sur un graphique en barres trié de la plus haute à la plus basse, où se lit le mode ?`, choix: [r`C'est la modalité de la première barre, la plus haute`, r`C'est la hauteur de la première barre`, r`C'est la modalité de la barre du milieu`], bonne: 0,
      pourquoi: [r`La barre la plus haute est celle de la modalité la plus fréquente.`, r`La hauteur est la fréquence (ou la proportion) du mode, pas le mode lui-même.`, r`La barre du milieu ne désigne rien de particulier pour une variable nominale.`] },
    { id: 'mo-o1', notion: 'mode', ouverte: true, enonce: r`Définissez le mode. Pour quelles variables est-il pertinent ? Illustrez par un exemple.`,
      modele: r`Le mode est la modalité associée à la fréquence la plus élevée. Il est possible de le déterminer pour tout type de variable, mais il n'est pertinent que pour les variables qualitatives ; pour une variable nominale, c'est la seule mesure de tendance centrale appropriée. Par exemple, si Levi's est la marque de jeans la plus vendue (259 ventes), le mode est Levi's.`,
      attendu: [r`La définition : <b>modalité</b> associée à la <b>fréquence la plus élevée</b>.`, r`Pertinent seulement pour les variables <b>qualitatives</b>.`, r`Nominale : <b>seul</b> le mode est approprié.`, r`Un exemple où le mode est la modalité, pas le nombre.`] },
    { id: 'mo-o2', notion: 'mode', ouverte: true, enonce: r`Pour la variable Q3_MealFormula (« Quel type de formule de repas achetez-vous le plus fréquemment ? », six formules au choix), les statistiques descriptives donnent : Mean 3,26 ; Median 4 ; Mode 4 ; 111 réponses. Quelle mesure rapportez-vous, et comment l'interprétez-vous ?`,
      modele: r`Il faut rapporter le mode. Q3_MealFormula est une question à choix multiple : c'est une variable qualitative nominale, et pour les variables qualitatives seul le mode peut être estimé. Le mode est 4, ce qui signifie que la formule la plus souvent consommée est « complete meal » (repas complet). La moyenne de 3,26 n'a pas de sens, car les valeurs ne sont que des codes.`,
      attendu: [r`La mesure : <b>le mode</b>.`, r`La justification : choix multiple, variable <b>qualitative nominale</b>.`, r`L'interprétation : mode = 4 = <b>« complete meal »</b>, la formule la plus souvent consommée.`, r`La moyenne des codes n'a pas de sens.`] },

    /* ---------- La moyenne ---------- */
    { id: 'my1', notion: 'moyenne', enonce: r`Q1 est codée de 1 (Never) à 6 (5 or more times a week). Un camarade calcule la moyenne des codes et écrit : « en moyenne, 4,1 ». Que vaut ce résultat d'après le cours ?`, choix: [r`Rien : Q1 est ordinale, seul le mode peut être estimé`, r`Une valeur sans existence réelle mais valable, comme 2,23 personnes par ménage`, r`Une fréquence moyenne de 4,1 visites par semaine`], bonne: 0,
      pourquoi: [r`Les codes d'une variable catégorielle ordinale ne sont pas des quantités : leur moyenne n'a pas de sens.`, r`La taille des ménages est une vraie quantité (des personnes). Ici, 4,1 est une moyenne de codes.`, r`Le code 4 signifie « 1-2 times a week », pas 4 visites : la moyenne des codes ne se traduit pas en visites.`] },
    { id: 'my2', notion: 'moyenne', enonce: r`« La taille moyenne des ménages en France en 2015 était de 2,23 personnes. » Qu'illustre cet exemple ?`, choix: [r`Une moyenne peut n'avoir aucune existence réelle`, r`La moyenne correspond toujours à la valeur la plus fréquente`, r`La moyenne ne se calcule que sur des nombres entiers`], bonne: 0,
      pourquoi: [r`Elle représente tous les ménages sans correspondre à aucun.`, r`La valeur la plus fréquente est le mode. Aucun ménage n'a 2,23 personnes, donc ce n'est sûrement pas la plus fréquente.`, r`Les tailles de ménage sont entières, mais la moyenne obtenue (2,23) ne l'est pas : rien ne l'y oblige.`] },
    { id: 'my3', notion: 'moyenne', enonce: r`Laquelle de ces variables justifie le calcul d'une moyenne ?`, choix: [r`Le temps passé à table, en minutes (question ouverte)`, r`La formule de repas achetée, codée de 1 à 6`, r`La tranche d'âge, codée de 1 à 5`], bonne: 0,
      pourquoi: [r`Variable numérique : la moyenne a du sens.`, r`Variable nominale : les codes sont des étiquettes.`, r`Variable catégorielle ordinale : on ne connaît pas l'âge exact ; seul le mode est estimable.`] },
    { id: 'my4', notion: 'moyenne', enonce: r`Une question à échelle de Likert (1 = Strongly disagree, 5 = Strongly agree) : peut-on en calculer la moyenne ?`, choix: [r`Oui : le cours cite les échelles de Likert parmi les cas où la moyenne est pertinente`, r`Non : seul le mode peut être estimé`, r`Non : la moyenne est réservée aux questions ouvertes numériques`], bonne: 0,
      pourquoi: [r`Questions à échelle de Likert ou à différentiel sémantique : la moyenne est pertinente.`, r`« Seul le mode » vaut pour les variables nominales, pas pour les échelles de Likert.`, r`Les questions ouvertes numériques sont un cas, mais le cours y ajoute les échelles de Likert, le différentiel sémantique et les échelles de notation continues.`] },
    { id: 'my5', notion: 'moyenne', enonce: r`Pourquoi ne construit-on pas un tableau de fréquences pour le prix payé à la cantine (Q5_Price) ?`, choix: [r`Il y a trop de modalités, chacune avec très peu de répondants`, r`Un prix ne peut pas être présenté en pourcentages`, r`Le prix est une variable nominale : on rapporte seulement le mode`], bonne: 0,
      pourquoi: [r`3 ; 3,24 ; 3,48 ; 3,88… presque une ligne par répondant : le tableau ne résume rien.`, r`Rien n'empêche de calculer des pourcentages ; c'est le nombre de modalités qui rend le tableau illisible.`, r`Le prix est une variable quantitative (question ouverte dont la réponse est un nombre).`] },
    { id: 'my6', notion: 'moyenne', enonce: r`Cinq étudiants paient 6, 7, 7, 8 et 47 €. Quelle mesure représente le mieux le prix typique ?`, choix: [r`La médiane, 7 € : la moyenne (15 €) est tirée vers le haut par le 47 €`, r`La moyenne, 15 € : elle tient compte de toutes les valeurs`, r`Le mode, 7 € : c'est le prix le plus fréquent`], bonne: 0,
      pourquoi: [r`Somme 75, moyenne 15 € : quatre étudiants sur cinq paient nettement moins, et l'écart-type (environ 18) dépasse la moyenne. La médiane, moins influencée par les valeurs extrêmes, reste à 7 €.`, r`C'est justement l'inconvénient de la moyenne : elle prend en compte toutes les valeurs, y compris l'extrême.`, r`Le chiffre est le même, mais le mode n'est pas approprié pour une variable quantitative.`],
      correction: [[r`Moyenne.`, r`(6 + 7 + 7 + 8 + 32) \div 5 = 60 \div 5 = 12`], [r`Médiane : la 3e valeur rangée.`, r`7`]] },
    { id: 'my7', notion: 'moyenne', enonce: r`Quand l'inconvénient de la moyenne devient-il un vrai problème ?`, choix: [r`Quand l'écart-type est important`, r`Quand l'écart-type est faible`, r`Quand la variable est quantitative`], bonne: 0,
      pourquoi: [r`Autrement dit lorsque les valeurs sont très dispersées par rapport à la moyenne.`, r`Un écart-type faible signifie des valeurs regroupées autour de la moyenne : elle les représente bien.`, r`La moyenne est justement faite pour les variables quantitatives.`] },
    { id: 'my8', notion: 'moyenne', gen: () => {
      let v, s, moy, med;
      do { v = [entier(10, 22), entier(10, 22), entier(10, 22), entier(10, 22), entier(30, 45)]; s = v.reduce((a, b) => a + b, 0); moy = s / 5; med = [...v].sort((a, b) => a - b)[2]; } while (!Number.isInteger(moy) || moy === med || !Number.isInteger(s / 4) || s / 4 === med);
      const o = melanger(v);
      return { enonce: r`Cinq étudiants passent ${o.slice(0, 4).join(', ')} et ${o[4]} minutes à table. Quel est le temps moyen ?`, choix: [`${moy} minutes`, `${med} minutes`, `${s / 4} minutes`], bonne: 0,
        pourquoi: [r`Somme ${s}, divisée par 5 : ${moy} minutes.`, r`${med} minutes, c'est la médiane (la valeur du milieu une fois rangées).`, r`Tu as divisé par 4 : il y a cinq étudiants.`],
        correction: [[r`Somme des cinq temps.`, r`${o.join(' + ')} = ${s}`], [r`On divise par 5.`, r`${s} \div 5 = ${moy}`]] };
    } },
    { id: 'my9', notion: 'moyenne', enonce: r`Quel est l'avantage de la moyenne ?`, choix: [r`C'est une statistique que tout le monde comprend`, r`Elle est insensible aux valeurs extrêmes`, r`Elle convient à tous les types de variables`], bonne: 0,
      pourquoi: [r`La plupart des gens savent comment la calculer.`, r`C'est son inconvénient : elle prend en compte les valeurs extrêmes. La mesure moins influencée par elles est la médiane.`, r`Elle n'a de sens que pour les variables quantitatives, jamais pour les nominales.`] },
    { id: 'my10', notion: 'moyenne', enonce: r`D'après le cours, d'où provient une variable numérique ?`, choix: [r`D'une question ouverte dont la réponse est un nombre`, r`D'une question à choix multiple codée de 1 à 6`, r`D'une question fermée à deux réponses`], bonne: 0,
      pourquoi: [r`Exemples : « Quel âge avez-vous ? », « Quel est votre revenu mensuel ? », « Combien avez-vous payé votre voiture ? ».`, r`Une question à choix multiple donne une variable qualitative : les codes ne sont pas des quantités.`, r`Deux réponses possibles forment une variable qualitative, pas un nombre mesuré.`] },
    { id: 'my-o1', notion: 'moyenne', ouverte: true, enonce: r`Définissez la moyenne, expliquez son calcul et dites pour quelles variables elle a du sens.`,
      modele: r`La moyenne est une valeur calculée, représentative de toutes les valeurs observées dans l'échantillon, mais sans existence réelle. La moyenne arithmétique se calcule en additionnant toutes les valeurs observées et en divisant par le nombre d'observations. Elle n'a de sens que pour les variables quantitatives (question ouverte dont la réponse est un nombre, échelle de Likert ou différentiel sémantique, échelles de notation continues), et jamais pour les variables nominales.`,
      attendu: [r`<b>Calculée</b>, <b>représentative</b>, <b>sans existence réelle</b>.`, r`Somme des valeurs divisée par le <b>nombre d'observations</b>.`, r`Variables <b>quantitatives</b> seulement ; jamais les nominales.`, r`Au moins un cas : question ouverte numérique, Likert.`] },
    { id: 'my-o2', notion: 'moyenne', ouverte: true, enonce: r`Quels sont l'avantage et l'inconvénient de la moyenne ?`,
      modele: r`L'avantage de la moyenne est d'être une statistique que tout le monde comprend : la plupart des gens savent la calculer. Son inconvénient vient de son mode de calcul : on prend en compte toutes les valeurs, y compris les valeurs extrêmes, ce qui a une incidence sur la valeur de la moyenne. Le problème se pose lorsque les valeurs sont très dispersées par rapport à la moyenne, autrement dit lorsque l'écart-type est important.`,
      attendu: [r`Avantage : <b>tout le monde la comprend</b>.`, r`Inconvénient : son <b>mode de calcul</b>, qui inclut les <b>valeurs extrêmes</b>.`, r`Le problème apparaît quand l'<b>écart-type est important</b>.`] },

    /* ---------- Médiane et choix de la mesure ---------- */
    { id: 'me1', notion: 'mediane', enonce: r`Sept dépenses (en €) : 12, 4, 9, 30, 6, 8, 5. Quelle est la médiane ?`, choix: ['8 €', '30 €', '10,57 €'], bonne: 0,
      pourquoi: [r`Rangées : 4, 5, 6, 8, 9, 12, 30. La valeur du milieu (la 4e sur 7) est 8.`, r`30 est au milieu de la liste non rangée : il faut d'abord ordonner les valeurs.`, r`10,57 = 74 ÷ 7 : c'est la moyenne.`],
      correction: [[r`On range les valeurs.`, r`4 ;\ 5 ;\ 6 ;\ 8 ;\ 9 ;\ 12 ;\ 30`], [r`La 4e valeur sur 7.`, r`8`]] },
    { id: 'me2', notion: 'mediane', enonce: r`Dans une série de 101 prix, le plus élevé (12 €) est remplacé par 120 € à cause d'une erreur de saisie. Que se passe-t-il ?`, choix: [r`La moyenne augmente, la médiane ne bouge pas`, r`La moyenne et la médiane augmentent toutes les deux`, r`La médiane augmente, la moyenne ne bouge pas`], bonne: 0,
      pourquoi: [r`La moyenne prend en compte toutes les valeurs ; la médiane reste la 51e valeur, qui n'a pas changé.`, r`La valeur du milieu n'est pas touchée : seule la plus grande change.`, r`C'est l'inverse : la médiane est la mesure moins influencée par les valeurs extrêmes.`] },
    { id: 'me3', notion: 'mediane', enonce: r`Q10_Age (question ouverte) : Mean 21,91 ; Median 22 ; Standard Deviation 2,62. Que rapportes-tu ?`, choix: [r`La moyenne : règle générale, et l'écart-type est faible`, r`La médiane : 22 ans est un âge réel, pas 21,91`, r`Le mode : c'est l'âge le plus fréquent de l'échantillon`], bonne: 0,
      pourquoi: [r`2,62 < 21,91 : rien ne suggère de valeurs extrêmes, on garde la moyenne.`, r`Une moyenne n'a pas besoin d'exister réellement (2,23 personnes par ménage). La médiane est l'exception, pas la règle.`, r`Variable quantitative : le mode n'est pas approprié.`] },
    { id: 'me4', notion: 'mediane', enonce: r`Variation de la dépense mensuelle d'un mois à l'autre : moyenne = −15 €, écart-type = 22 €. Quelle mesure de tendance centrale rapportes-tu ?`, choix: [r`La médiane : 22 > |−15| = 15`, r`La moyenne : un écart-type est toujours supérieur à une moyenne négative, la règle ne s'applique pas`, r`La moyenne : 22 n'est pas supérieur à −15 en valeur absolue`], bonne: 0,
      pourquoi: [r`La règle compare l'écart-type à la valeur absolue de la moyenne : 22 > 15, on utilise la médiane.`, r`La valeur absolue sert justement à appliquer la règle aux moyennes négatives.`, r`|−15| = 15, et 22 > 15.`] },
    { id: 'me5', notion: 'mediane', enonce: r`Q5_Price (prix d'un repas, question ouverte) : Mean 7,28 ; Median 7,29 ; Mode 9,7 ; Standard Deviation 2,12. Quelle mesure rapporter ?`, choix: ['La moyenne', 'La médiane', 'Le mode'], bonne: 0,
      pourquoi: [r`L'écart-type (2,12) est inférieur à la moyenne (7,28), ce qui suggère l'absence de valeurs extrêmes.`, r`Sans valeurs extrêmes, la médiane n'est pas la meilleure mesure de tendance centrale.`, r`Il s'agit d'une variable quantitative : le mode n'est pas approprié.`] },
    { id: 'me6', notion: 'mediane', gen: () => {
      const m = entier(12, 50), haut = Math.random() < .5, s = haut ? m + entier(3, 25) : entier(2, m - 4);
      return { enonce: r`Dépense mensuelle en euros (question ouverte) : moyenne = ${m}, écart-type = ${s}. Quelle mesure de tendance centrale rapporter ?`, choix: ['La moyenne', 'La médiane', 'Le mode'], bonne: haut ? 1 : 0,
        pourquoi: [haut ? r`L'écart-type (${s}) dépasse la moyenne (${m}) : les données sont trop éloignées de la moyenne pour qu'elle les représente bien.` : r`L'écart-type (${s}) est inférieur à la moyenne (${m}) : rien ne suggère de valeurs extrêmes, la règle générale s'applique.`,
          haut ? r`Si l'écart-type > |Moyenne|, on utilise la médiane : ${s} > ${m}.` : r`La médiane est l'exception, réservée au cas où l'écart-type dépasse la moyenne. Ici ${s} < ${m}.`,
          r`C'est une variable quantitative : le mode n'est pas approprié.`],
        correction: [[r`Variable quantitative : on hésite entre moyenne et médiane.`, ''], [r`On compare l'écart-type à la moyenne.`, haut ? r`${s} > ${m}` : r`${s} < ${m}`], [haut ? r`Écart-type supérieur à la moyenne : on utilise la médiane.` : r`Écart-type inférieur à la moyenne : on garde la moyenne.`, '']] };
    } },
    { id: 'me7', notion: 'mediane', enonce: r`« In what age range do you find yourself? » avec des tranches à cocher (15-17, 18-20, 21-23, 24-25, 26-30 years). Quelle mesure de tendance centrale peut-on estimer ?`, choix: ['Le mode', 'La moyenne', 'La moyenne et la médiane'], bonne: 0,
      pourquoi: [r`La question est à choix multiple et mesure une variable catégorielle ordinale : le mode est la seule mesure que l'on puisse estimer.`, r`On ne connaît pas l'âge exact des répondants, seulement leur tranche : pas de moyenne.`, r`Ce serait la réponse pour l'âge demandé en question ouverte (« What is your age? »).`] },
    { id: 'me8', notion: 'mediane', enonce: r`« What is your age? », question ouverte. Quelles mesures de tendance centrale sont les plus appropriées ?`, choix: ['La moyenne et la médiane', 'Le mode seulement', 'Aucune'], bonne: 0,
      pourquoi: [r`La question est ouverte et numérique : elle mesure une variable numérique.`, r`Le mode seul vaut pour l'âge mesuré par tranches à cocher (variable catégorielle ordinale).`, r`Une variable numérique se prête très bien aux mesures de tendance centrale.`] },
    { id: 'me9', notion: 'mediane', enonce: r`Comment les échelles de Likert sont-elles traitées en sciences sociales ?`, choix: [r`Comme des variables quantitatives d'intervalle`, r`Comme des variables nominales`, r`Comme des questions ouvertes`], bonne: 0,
      pourquoi: [r`Par nature elles sont catégorielles ordinales, mais ce traitement permet de calculer une moyenne.`, r`Une échelle de Likert a un ordre (de 1 à 5) : elle n'est pas nominale.`, r`Une échelle de Likert est une question fermée, avec des réponses imposées.`] },
    { id: 'me10', notion: 'mediane', enonce: r`En 2018, le revenu moyen est de 24 650 € et le revenu médian de 21 250 € (INSEE). Comment l'expliquer ?`, choix: [r`Quelques revenus très élevés tirent la moyenne vers le haut`, r`La moitié des personnes gagne plus de 24 650 € par an`, r`La médiane est calculée sur moins de personnes que la moyenne`], bonne: 0,
      pourquoi: [r`Le cours pose la question sans écrire la réponse, mais elle découle de ses définitions : la moyenne prend en compte toutes les valeurs, y compris les valeurs extrêmes ; la médiane est moins influencée par elles.`, r`La valeur qui coupe la population en deux est la médiane : la moitié gagne plus de 21 250 €, pas plus de 24 650 €.`, r`Les deux mesures portent sur les mêmes personnes : seule la façon de calculer change.`] },
    { id: 'me11', notion: 'mediane', gen: () => {
      let s, o, moy;
      do { s = melanger([...Array(15).keys()].map(k => k + 3)).slice(0, 5).sort((a, b) => a - b); o = melanger(s); moy = s.reduce((a, b) => a + b, 0) / 5; } while (!Number.isInteger(moy) || moy === s[2] || o[2] === s[2] || o[2] === moy);
      return { enonce: r`Cinq étudiants dépensent ${o.slice(0, 4).join(', ')} et ${o[4]} € pour un repas. Quelle est la médiane ?`, choix: [`${s[2]} €`, `${moy} €`, `${o[2]} €`], bonne: 0,
        pourquoi: [r`Une fois les valeurs rangées dans l'ordre, c'est celle du milieu : deux valeurs en dessous, deux au-dessus. Le cours ne détaille pas ce calcul : c'est l'application de sa définition (la valeur qui divise les observations en deux parties égales).`, r`${moy} € est la moyenne (somme divisée par 5), pas la médiane.`, r`${o[2]} € est au milieu de la liste telle qu'elle est écrite. Il faut d'abord ranger les valeurs dans l'ordre croissant.`],
        correction: [[r`On range les valeurs dans l'ordre croissant.`, r`${s.join(' \\;;\\; ')}`], [r`La médiane divise les observations en deux parties égales : c'est la 3e valeur sur 5.`, r`${s[2]}`]] };
    } },
    { id: 'me12', notion: 'mediane', enonce: r`Les données suivent une distribution normale. Quel conseil le cours donne-t-il ?`, choix: [r`Choisir la moyenne`, r`Choisir la médiane`, r`Choisir le mode`], bonne: 0,
      pourquoi: [r`Distribution normale : la moyenne. Valeurs extrêmes : la médiane.`, r`La médiane est conseillée quand il y a des valeurs extrêmes.`, r`Le mode ne fait pas partie de ce choix, réservé aux variables quantitatives.`] },
    { id: 'me-o1', notion: 'mediane', ouverte: true, enonce: r`Pour une variable quantitative, comment choisissez-vous entre la moyenne et la médiane ?`,
      modele: r`La règle générale est de choisir la moyenne. L'exception : si les données sont trop éloignées de la moyenne, il vaut mieux utiliser la médiane, qui est moins influencée par les valeurs extrêmes. En pratique, si les données suivent une distribution normale on choisit la moyenne, s'il y a des valeurs extrêmes on choisit la médiane, et si l'écart-type est supérieur à la valeur absolue de la moyenne on utilise la médiane.`,
      attendu: [r`Règle générale : <b>la moyenne</b>.`, r`Exception : <b>la médiane</b> en cas de valeurs extrêmes.`, r`Le test : <b>écart-type > |Moyenne|</b>, donc médiane.`, r`Distribution normale : moyenne.`] },
    { id: 'me-o2', notion: 'mediane', ouverte: true, enonce: r`Expliquez « le cas curieux de la variable âge » : pourquoi la mesure de tendance centrale à estimer dépend-elle de la façon de poser la question ?`,
      modele: r`Si l'âge est demandé par une question à choix multiple avec des tranches (15-17 ans, 18-20 ans…), on mesure une variable catégorielle ordinale : le mode est la seule mesure de tendance centrale que l'on puisse estimer. Si l'âge est demandé par une question ouverte (« Quel âge avez-vous ? »), on mesure une variable numérique : la moyenne et la médiane sont les mesures les plus appropriées. Pour choisir la mesure, il faut donc d'abord déterminer la nature de la variable.`,
      attendu: [r`Tranches à cocher : variable <b>catégorielle ordinale</b>, donc <b>mode</b>.`, r`Question ouverte : variable <b>numérique</b>, donc <b>moyenne et médiane</b>.`, r`La mesure dépend de la <b>nature de la variable</b>.`] },
    { id: 'me-o3', notion: 'mediane', ouverte: true, enonce: r`Interprétez ce résultat : en 2018, le revenu moyen est de 24 650 € et le revenu médian de 21 250 € (INSEE).`,
      modele: r`La médiane divise les observations en deux parties égales : la moitié des personnes a un revenu inférieur à 21 250 €, l'autre moitié un revenu supérieur. La moyenne est plus élevée parce que son calcul prend en compte toutes les valeurs, y compris les valeurs extrêmes : quelques revenus très élevés la tirent vers le haut. La médiane est moins influencée par ces valeurs extrêmes et représente mieux, ici, le revenu typique. (Le cours pose la question « Pourquoi le revenu moyen est-il systématiquement supérieur au revenu médian ? » sans écrire de corrigé : cette réponse applique ses définitions de la moyenne et de la médiane.)`,
      attendu: [r`Le sens de la médiane : <b>deux parties égales</b>, la moitié en dessous de 21 250 €.`, r`La moyenne inclut les <b>valeurs extrêmes</b> (très hauts revenus).`, r`La médiane est <b>moins influencée</b> et représente mieux l'échantillon dans ce cas.`] },

    /* ---------- Data Analysis : calculer et rapporter ---------- */
    { id: 'ex7', notion: 'excel', enonce: r`Quelle phrase de rapport correspond au modèle du cours pour Q5_Price (Mean 7,28 ; Standard Deviation 2,12 ; Minimum 3 ; Maximum 12,21 ; Mode 9,7 ; Sum 808,22) ?`,
      choix: [r`« Les étudiants dépensent entre 3,00 € et 12,21 €, en moyenne 7,28 € (SD = 2,12). »`, r`« Les étudiants dépensent le plus souvent 9,70 € par repas (SD = 2,12). »`, r`« Au total, les 111 étudiants ont dépensé 808,22 € (SD = 2,12). »`], bonne: 0,
      pourquoi: [r`Minimum et maximum, moyenne, écart-type entre parenthèses : c'est la structure du modèle.`, r`9,7 est le mode : pour une variable quantitative, il n'est pas approprié.`, r`Le modèle du cours ne cite pas Sum : il donne le minimum, le maximum, la moyenne et l'écart-type.`] },
    { id: 'ex8', notion: 'excel', enonce: r`Perceived healthiness est mesurée par deux items sur une échelle de Likert. Que faut-il faire avant de calculer les mesures de tendance centrale ?`, choix: [r`Combiner les deux items en un indice composite`, r`Calculer le mode de chaque item séparément`, r`Trier les réponses de la plus fréquente à la moins fréquente`], bonne: 0,
      pourquoi: [r`On calcule la moyenne des deux items pour chaque participant, comme vu au cours précédent (Variable Respecification and Recoding).`, r`Le cours demande une seule variable, l'indice composite, et en rapporte la moyenne.`, r`On ne trie pas une échelle de Likert, et le tri ne prépare aucun calcul.`] },
    { id: 'ex10', notion: 'excel', enonce: r`Pour une échelle de Likert en 5 points, que rapporte-t-on en général ?`, choix: [r`La moyenne et l'écart-type, en indiquant l'étendue de l'échelle`, r`La médiane, avec le minimum et le maximum observés`, r`Le mode uniquement, puisque la Likert est ordinale`], bonne: 0,
      pourquoi: [r`« Students reported a mean perceived healthiness score of 3.21 (SD = 0.91) on a 5-point Likert scale. »`, r`Il n'est généralement pas nécessaire de rapporter la médiane (pas de valeurs extrêmes) ni le minimum et le maximum (l'étendue est définie par l'échelle).`, r`Le mode seul vaut pour les variables nominales. Les échelles de Likert sont traitées comme quantitatives.`] },
    { id: 'ex11', notion: 'excel', enonce: r`Dans « (SD = 2.12) », que désigne SD ?`, choix: [r`L'écart-type (Standard Deviation)`, r`L'erreur standard (Standard Error)`, r`La somme des données (Sum)`], bonne: 0,
      pourquoi: [r`2,12 est la valeur de la ligne Standard Deviation du tableau.`, r`La ligne Standard Error vaut 0,20 dans le tableau, pas 2,12.`, r`La ligne Sum vaut 808,22.`] },
    { id: 'ex12', notion: 'excel', enonce: r`Comment améliorer la lisibilité du tableau des statistiques descriptives avant de le mettre dans le rapport ?`, choix: [r`Retirer les statistiques inutiles et faire ressortir les plus importantes`, r`Garder toutes les lignes et toutes les décimales, par transparence`, r`Ne garder que la ligne Mean, la seule utile au lecteur`], bonne: 0,
      pourquoi: [r`Par exemple moyenne, écart-type, minimum, maximum et nombre de réponses, avec une mise en forme cohérente (gras, trame de fond, bordures).`, r`Le cours demande de supprimer les statistiques inutiles, qui ne sont pas pertinentes pour l'analyse, et de ne mettre en évidence que les résultats les plus importants.`, r`L'écart-type, le minimum, le maximum et le nombre de réponses font partie des résultats importants.`] },
    { id: 'ex13', notion: 'excel', enonce: r`Q10_Age : Mean 21,91 ; Standard Deviation 2,62 ; Minimum 18 ; Maximum 29 ; 120 réponses (échantillon de 120). Que peux-tu affirmer ?`, choix: [r`Tous ont répondu, et ils ont entre 18 et 29 ans`, r`Il manque 9 réponses à la question de l'âge`, r`L'âge le plus fréquent est 21,91 ans`], bonne: 0,
      pourquoi: [r`120 réponses = taille de l'échantillon : aucune réponse manquante. Minimum 18, Maximum 29.`, r`9 réponses manquent pour Q5_Price (Count 111), pas pour l'âge (120 réponses).`, r`21,91 est la moyenne (Mean), pas l'âge le plus fréquent (ce serait le mode).`] },
    { id: 'ex-o1', notion: 'excel', ouverte: true, enonce: r`Interprétez ces statistiques descriptives pour Q5_Price_EUR (prix d'un repas, question ouverte ; échantillon de 120 étudiants) : Mean 7,28 ; Median 7,29 ; Mode 9,7 ; Standard Deviation 2,12 ; Minimum 3 ; Maximum 12,21 ; 111 réponses. Quelle mesure rapportez-vous et pourquoi ? Rédigez la phrase du rapport.`,
      modele: r`Il s'agit d'une variable quantitative : le mode n'est pas approprié, et l'on choisit entre moyenne et médiane. L'écart-type (2,12) est inférieur à la moyenne (7,28), ce qui suggère l'absence de valeurs extrêmes : on rapporte donc la moyenne. Les étudiants dépensent entre 3,00 € et 12,21 € par repas à la cantine, avec une dépense moyenne de 7,28 € (SD = 2,12). Seuls 111 étudiants sur 120 ont répondu : 9 réponses sont manquantes.`,
      attendu: [r`Variable <b>quantitative</b> : pas le mode.`, r`<b>Écart-type < moyenne</b> : pas de valeurs extrêmes, donc <b>la moyenne</b>.`, r`Une phrase avec <b>minimum, maximum, moyenne et SD</b>.`, r`111 réponses sur 120 : <b>9 réponses manquantes</b>.`] },
    { id: 'ex-o2', notion: 'excel', ouverte: true, enonce: r`Pour chacune de ces trois variables de l'enquête, indiquez la mesure de tendance centrale appropriée et justifiez : (a) l'âge, demandé par une question ouverte ; (b) « Perceived healthiness », deux items sur une échelle de Likert en 5 points ; (c) le type de formule de repas, question à choix multiple.`,
      modele: r`(a) L'âge en question ouverte est une variable numérique : on rapporte la moyenne (ou la médiane en cas de valeurs extrêmes), avec le minimum, le maximum et l'écart-type. (b) L'échelle de Likert est traitée comme une variable quantitative d'intervalle : on combine d'abord les deux items en un indice composite, puis on rapporte la moyenne et l'écart-type en indiquant l'étendue de l'échelle. (c) Le type de formule est une variable qualitative nominale : seul le mode est approprié.`,
      attendu: [r`(a) Variable numérique : <b>moyenne</b> (ou médiane).`, r`(b) Likert traitée comme quantitative : <b>indice composite</b>, puis <b>moyenne</b> et écart-type.`, r`(c) Variable nominale : <b>mode</b>.`, r`Le principe : la mesure dépend de la <b>nature de la variable</b>.`] },
    // Questions dans le style des quiz de la prof (ajout du 9 décembre)
    { id: 'qz1', notion: 'descriptive', enonce: r`Qu'est-ce que la statistique descriptive ?`, choix: [r`Tester si la relation entre deux variables est due au hasard`, r`Attribuer des nombres aux caractéristiques selon des règles préétablies`, r`Organiser, résumer et présenter les données, sans conclure au-delà`, r`Généraliser les résultats de l'échantillon à toute la population`], bonne: 2,
      pourquoi: [r`C'est le rôle du test d'hypothèse, en analyse bivariée (séance 7).`, r`C'est la définition de la mesure (séance 5), pas de la statistique descriptive.`, r`C'est la définition du cours : organiser, résumer et présenter les données de manière claire, sans tirer de conclusions au-delà des données elles-mêmes.`, r`Aller au-delà des données, c'est justement ce que la statistique descriptive ne fait pas : ce rôle revient à la statistique inférentielle.`] },
    { id: 'qz2', notion: 'descriptive', enonce: r`Répondre à « Pourquoi ? » et à « Que va-t-il se passer ensuite ? » est le rôle :`, choix: [r`de la statistique descriptive`, r`de la statistique inférentielle`, r`de l'analyse univariée`, r`des mesures de tendance centrale`], bonne: 1,
      pourquoi: [r`La statistique descriptive répond à « À quoi ressemblent les données ? », pas à « Pourquoi ? ».`, r`Le cours le dit : ce rôle revient à la statistique inférentielle.`, r`L'analyse univariée décrit une seule variable : elle fait partie de la statistique descriptive.`, r`Mode, moyenne et médiane décrivent une valeur typique : c'est encore de la description.`] },
    { id: 'qz3', notion: 'descriptive', enonce: r`Une analyse qui examine trois variables ou plus, ensemble, est une analyse :`, choix: [r`univariée`, r`bivariée`, r`multivariée`, r`descriptive`], bonne: 2,
      pourquoi: [r`« Uni » signifie un seul : une variable à la fois.`, r`Bivariée : deux variables, par exemple « âge et revenu ».`, r`Le cours : multivariée = trois variables ou plus, ensemble.`, r`« Descriptive » ne dit pas combien de variables sont étudiées ; la réponse attendue est le nombre de variables.`] },
    { id: 'qz4', notion: 'descriptive', enonce: r`Laquelle de ces analyses fait partie des principales analyses univariées du cours ?`, choix: [r`Les fréquences et proportions`, r`Le test du Khi-deux`, r`Le coefficient de corrélation`, r`L'ANOVA`], bonne: 0,
      pourquoi: [r`Le cours cite : fréquences et proportions, mode, moyenne, médiane.`, r`Le Khi-deux relie deux variables qualitatives : c'est une analyse bivariée.`, r`La corrélation relie deux variables quantitatives : c'est une analyse bivariée.`, r`L'ANOVA relie une variable qualitative et une quantitative : c'est une analyse bivariée.`] },
    { id: 'qz5', notion: 'frequences', enonce: r`Qu'est-ce que la fréquence d'une modalité ?`, choix: [r`La part des répondants ayant choisi la modalité, en pourcentage`, r`La modalité qui a reçu le plus grand nombre de réponses`, r`Le nombre de cellules vides de la variable`, r`Le nombre d'individus de l'échantillon ayant répondu cette modalité`], bonne: 3,
      pourquoi: [r`Ça, c'est la proportion : la fréquence divisée par la taille de l'échantillon.`, r`Ça, c'est le mode.`, r`Les cellules vides sont les données manquantes, pas la fréquence d'une modalité.`, r`C'est la définition du cours : la somme de tous les individus ayant répondu cette modalité.`] },
    { id: 'qz6', notion: 'frequences', enonce: r`Comment obtient-on la proportion d'une modalité ?`, choix: [r`En additionnant les fréquences de toutes les modalités`, r`En divisant la fréquence par la taille de l'échantillon`, r`En multipliant la fréquence par le nombre de modalités`, r`En divisant la taille de l'échantillon par le nombre de modalités`], bonne: 1,
      pourquoi: [r`La somme des fréquences donne la taille de l'échantillon (sans données manquantes), pas une proportion.`, r`Le cours : il suffit de diviser la fréquence par la taille de l'échantillon ; le résultat s'exprime en décimal ou en pourcentage.`, r`Ce calcul ne donne le poids d'aucune modalité.`, r`Ce calcul ne dépend pas des réponses : il ne mesure rien.`] },
    { id: 'qz7', notion: 'frequences', enonce: r`Sans données manquantes, la somme des fréquences de toutes les modalités est égale :`, choix: [r`à 100 %`, r`au nombre de modalités`, r`à la taille de l'échantillon`, r`à la fréquence du mode`], bonne: 2,
      pourquoi: [r`C'est la somme des proportions (en pourcentage) qui fait 100 %, pas celle des fréquences.`, r`Les fréquences comptent des individus, pas des modalités.`, r`Chaque répondant est compté une fois : somme des fréquences = taille de l'échantillon.`, r`Le mode n'est qu'une des modalités : sa fréquence est une partie du total.`] },
    { id: 'qz8', notion: 'pivot', enonce: r`Dans ce cours, à quoi sert le tableau croisé dynamique (PivotTable) ?`, choix: [r`À calculer la valeur p d'un test`, r`À résumer et organiser rapidement les données, sans écrire de formules`, r`À créer un indice composite à partir de plusieurs items`, r`À supprimer les répondants qui échouent au contrôle d'attention`], bonne: 1,
      pourquoi: [r`La valeur p relève des tests de l'analyse bivariée (séance 7).`, r`C'est la définition du cours : il résume, organise et analyse rapidement de grandes quantités de données ; on s'en sert pour les fréquences et les proportions.`, r`L'indice composite est la moyenne des items de chaque participant (séance 5).`, r`Le nettoyage des données relève de la préparation de la base (séance 5).`] },
    { id: 'qz9', notion: 'pivot', enonce: r`Une variable nominale est codée de 1 à 6. Que vaut la somme des codes de tous les répondants ?`, choix: [r`Le nombre de répondants`, r`Le nombre de modalités choisies`, r`Le mode de la variable`, r`Un nombre sans signification`], bonne: 3,
      pourquoi: [r`Le nombre de répondants se compte : il ne s'obtient pas en additionnant les codes.`, r`Additionner des codes ne compte pas les modalités.`, r`Le mode est la modalité la plus fréquente : on la lit sur les fréquences.`, r`Les nombres d'une variable nominale ne servent que d'étiquettes : leur somme n'a aucun sens. C'est pour ça qu'on compte les réponses.`] },
    { id: 'qz10', notion: 'manquantes', enonce: r`Que sont les valid percentages ?`, choix: [r`Des pourcentages calculés sur l'échantillon total, données manquantes comprises`, r`Des pourcentages confirmés par un test statistique`, r`Des pourcentages calculés uniquement sur les réponses valides à la question`, r`Des pourcentages arrondis à deux décimales`], bonne: 2,
      pourquoi: [r`C'est l'inverse : les valid percentages excluent les données manquantes.`, r`Aucun test n'intervient : il s'agit seulement de la base du calcul.`, r`C'est la définition du cours : pourcentages calculés uniquement sur les répondants ayant fourni une réponse valide à la question.`, r`L'arrondi n'a rien à voir : c'est la base de calcul qui définit un valid percentage.`] },
    { id: 'qz11', notion: 'manquantes', enonce: r`Comment s'appelle l'approche qui exclut les réponses manquantes lors du calcul des pourcentages ?`, choix: [r`La substitution par une valeur neutre`, r`La casewise deletion`, r`Le recodage`, r`Le contrôle d'attention`], bonne: 1,
      pourquoi: [r`La substitution remplace les manquantes par une réponse neutre : elle les garde au lieu de les exclure.`, r`Le cours (diapositive 26) : exclure les réponses manquantes du calcul des pourcentages s'appelle casewise deletion, et produit des valid percentages. Attention : en séance 5, le cours disait qu'Excel utilise la suppression par paire ; ici, c'est bien le mot casewise qui est employé.`, r`Le recodage attribue de nouvelles valeurs aux catégories d'une variable (séance 5).`, r`Le contrôle d'attention repère les répondants inattentifs, pas les réponses manquantes.`] },
    { id: 'qz12', notion: 'graphiques', enonce: r`D'après le cours, le graphique en secteurs convient pour :`, choix: [r`une variable ordinale, quel que soit le nombre de modalités`, r`une variable quantitative comme le prix`, r`une variable nominale, avec 5-6 modalités maximum`, r`une échelle de Likert à plusieurs items`], bonne: 2,
      pourquoi: [r`Le graphique en secteurs ne représente pas bien les variables ordinales.`, r`Un prix a trop de valeurs différentes pour un tableau de fréquences, et a fortiori pour des secteurs.`, r`C'est la règle du cours : variable nominale, tant que le nombre de modalités reste raisonnable (5-6 maximum).`, r`Une échelle de Likert est ordinale par nature et se résume en un indice : les secteurs ne conviennent pas.`] },
    { id: 'qz13', notion: 'graphiques', enonce: r`Quel est, d'après le cours, le graphique le plus facile à lire ?`, choix: [r`Le graphique en secteurs`, r`Le graphique en ligne 3D`, r`Le nuage de points`, r`Le graphique en barres`], bonne: 3,
      pourquoi: [r`Le secteur convient aux nominales à peu de modalités, mais le cours ne le dit pas le plus lisible.`, r`Le cours demande les graphiques les plus lisibles, pas les plus jolis.`, r`Le nuage de points sert à voir la direction d'une corrélation entre deux variables quantitatives (séance 7).`, r`Le cours : le graphique le plus facile à lire est le graphique en barres, verticales ou horizontales.`] },
    { id: 'qz14', notion: 'graphiques', enonce: r`D'après le cours, le graphique en secteurs représente mal :`, choix: [r`les variables nominales à 3 modalités`, r`les variables ordinales`, r`les proportions`, r`les variables sans données manquantes`], bonne: 1,
      pourquoi: [r`C'est le cas idéal du secteur : nominale avec peu de modalités (exemple du genre).`, r`Le cours : un graphique en secteurs a du sens pour une variable nominale, mais ne représente pas bien les variables ordinales.`, r`Le cours construit justement ses secteurs à partir des proportions.`, r`L'absence de données manquantes ne change rien au choix du graphique.`] },
    { id: 'qz15', notion: 'graphiques', enonce: r`Selon le cours, les couleurs d'un graphique se choisissent pour :`, choix: [r`maximiser la lisibilité`, r`produire un graphique attrayant`, r`distinguer les variables nominales des ordinales`, r`signaler les résultats significatifs`], bonne: 0,
      pourquoi: [r`Le cours : choisis les couleurs de manière à maximiser la lisibilité ; l'objectif n'est pas de produire une œuvre d'art.`, r`Le cours écarte cet objectif : le graphique doit être facile à lire et à interpréter, pas joli.`, r`La différence nominale / ordinale se traduit par le tri des modalités, pas par les couleurs.`, r`La significativité relève des tests de l'analyse bivariée, pas des graphiques univariés.`] },
    { id: 'qz16', notion: 'presentation', enonce: r`D'après le cours, un graphique doit toujours être :`, choix: [r`accompagné du tableau de la même variable`, r`présenté en trois dimensions`, r`trié de la plus haute à la plus basse barre`, r`décrit et commenté`], bonne: 3,
      pourquoi: [r`Tableau et graphique pour une même variable, c'est redondant : on choisit l'un des deux.`, r`Le cours demande des graphiques lisibles, pas des effets visuels.`, r`On ne trie pas une variable ordinale ni une échelle de Likert : le tri n'est pas systématique.`, r`Le cours : un graphique doit toujours être décrit et commenté, en citant les données les plus pertinentes.`] },
    { id: 'qz17', notion: 'presentation', enonce: r`Pour une variable nominale, de quoi dépend le sens du tri des modalités ?`, choix: [r`De l'ordre des réponses dans le questionnaire`, r`De la nature de la question et de ce que tu veux mettre en avant`, r`De l'ordre alphabétique des modalités`, r`Du nombre de données manquantes`], bonne: 1,
      pourquoi: [r`Garder l'ordre du questionnaire, c'est ne pas trier ; le cours conseille de trier une nominale.`, r`Le cours : du plus petit au plus grand ou l'inverse, selon la nature de la question et la modalité, la plus ou la moins fréquente, que tu veux mettre en avant.`, r`Le cours trie selon les fréquences ou les pourcentages, pas selon l'alphabet.`, r`Les données manquantes sont exclues du tableau ; elles ne décident pas du tri.`] },
    { id: 'qz18', notion: 'presentation', enonce: r`Que peut-on également indiquer avec un graphique, d'après le cours ?`, choix: [r`La valeur p du test du Khi-deux`, r`Le nombre de cellules vides de toute la base`, r`Le nom des répondants de chaque modalité`, r`La question exacte du questionnaire`], bonne: 3,
      pourquoi: [r`Un graphique univarié ne comporte pas de test : la valeur p relève de l'analyse bivariée.`, r`Le pourcentage de données manquantes de la base se rapporte dans la préparation des données, pas sous chaque graphique.`, r`Ce serait contraire à l'anonymat des participants.`, r`Le cours : tu peux également indiquer la question exacte du questionnaire.`] },
    { id: 'qz19', notion: 'mode', enonce: r`Qu'est-ce que le mode ?`, choix: [r`La valeur qui divise les observations en deux parties égales`, r`La somme des valeurs divisée par le nombre d'observations`, r`La modalité associée à la fréquence la plus élevée`, r`La dispersion des valeurs autour de la moyenne`], bonne: 2,
      pourquoi: [r`C'est la médiane.`, r`C'est la moyenne arithmétique.`, r`C'est la définition du cours.`, r`C'est ce que mesure l'écart-type.`] },
    { id: 'qz20', notion: 'mode', enonce: r`D'après le cours, pour quelles variables le mode est-il pertinent ?`, choix: [r`Les variables quantitatives seulement`, r`Les échelles de Likert seulement`, r`Aucune : il ne sert qu'à vérifier la moyenne`, r`Les variables qualitatives`], bonne: 3,
      pourquoi: [r`Pour une variable quantitative, le cours choisit la moyenne ou la médiane : le mode n'est pas approprié.`, r`Les échelles de Likert sont traitées comme quantitatives : on en rapporte la moyenne.`, r`Le mode est une mesure à part entière : pour une variable nominale, c'est même la seule appropriée.`, r`Le cours : on peut déterminer le mode pour tout type de variable, mais il n'est pertinent que pour les variables qualitatives.`] },
    { id: 'qz21', notion: 'mode', enonce: r`La tendance centrale correspond :`, choix: [r`à la force et à la direction de la relation entre deux variables`, r`au degré auquel les valeurs se regroupent autour d'une valeur typique`, r`à la part de données manquantes dans la base`, r`à la comparaison des moyennes de plusieurs groupes`], bonne: 1,
      pourquoi: [r`C'est la corrélation (séance 7).`, r`C'est la définition du cours : le degré auquel les valeurs des données se regroupent autour d'une valeur typique ou centrale.`, r`Ça se vérifie à la préparation de la base, pas avec la tendance centrale.`, r`C'est l'ANOVA (séance 7).`] },
    { id: 'qz22', notion: 'moyenne', enonce: r`D'après le cours, calculer une moyenne a du sens :`, choix: [r`pour toute variable codée en nombres`, r`pour les variables quantitatives, jamais pour les nominales`, r`uniquement pour les variables nominales`, r`uniquement pour les questions à choix multiple`], bonne: 1,
      pourquoi: [r`Des codes de variable nominale sont des étiquettes : leur moyenne n'a pas de sens.`, r`C'est la règle du cours (avec les échelles de Likert, traitées comme quantitatives).`, r`C'est l'inverse : jamais pour les variables nominales.`, r`Une question à choix multiple donne une variable qualitative : on rapporte le mode.`] },
    { id: 'qz23', notion: 'moyenne', enonce: r`D'après le cours, d'où vient l'inconvénient de la moyenne ?`, choix: [r`Peu de gens savent la calculer`, r`Elle ne se calcule que sur des nombres entiers`, r`Elle prend en compte toutes les valeurs, y compris les extrêmes`, r`Elle ignore les valeurs extrêmes`], bonne: 2,
      pourquoi: [r`C'est l'inverse : son avantage est que tout le monde la comprend et sait la calculer.`, r`Une moyenne peut porter sur des prix à virgule (7,28 €).`, r`Le cours : l'inconvénient vient de son mode de calcul, qui prend en compte toutes les valeurs, y compris les valeurs extrêmes.`, r`C'est la médiane qui est moins influencée par les valeurs extrêmes.`] },
    { id: 'qz24', notion: 'moyenne', enonce: r`Comment se calcule la moyenne arithmétique ?`, choix: [r`On range les valeurs et on prend celle du milieu`, r`On cherche la valeur la plus souvent donnée`, r`On divise la fréquence par la taille de l'échantillon`, r`On additionne toutes les valeurs et on divise par le nombre d'observations`], bonne: 3,
      pourquoi: [r`C'est la médiane.`, r`C'est le mode.`, r`C'est le calcul d'une proportion.`, r`C'est la définition du cours.`] },
    { id: 'qz25', notion: 'mediane', enonce: r`Qu'est-ce que la médiane ?`, choix: [r`La valeur la plus fréquente de la variable`, r`La valeur qui divise les observations en deux parties égales`, r`La moyenne des valeurs extrêmes`, r`L'écart entre la plus grande et la plus petite valeur`], bonne: 1,
      pourquoi: [r`C'est le mode.`, r`C'est la définition du cours ; elle est moins influencée par les valeurs extrêmes.`, r`La médiane ne se calcule pas à partir des seules valeurs extrêmes : c'est même la mesure qui en dépend le moins.`, r`Ça, c'est l'étendue (Range), qui ne fait pas partie des quatre mesures principales du cours.`] },
    { id: 'qz26', notion: 'mediane', enonce: r`Moyenne ou médiane : quelle est la règle générale du cours ?`, choix: [r`La médiane, sauf si la distribution est normale`, r`Le mode pour les variables quantitatives`, r`La moyenne, sauf si les données sont trop éloignées de la moyenne`, r`Toujours les deux, sans en privilégier une`], bonne: 2,
      pourquoi: [r`C'est l'inverse : la règle générale est la moyenne ; la distribution normale confirme ce choix.`, r`Le mode n'est pas approprié pour une variable quantitative.`, r`Le cours : règle générale, la moyenne ; exception, la médiane quand les données sont trop éloignées de la moyenne (valeurs extrêmes, écart-type > |moyenne|).`, r`Le cours demande de choisir la mesure appropriée, avec une règle et une exception.`] },
    { id: 'qz27', notion: 'mediane', enonce: r`Pour choisir la mesure de tendance centrale appropriée, que faut-il déterminer d'abord ?`, choix: [r`La nature de la variable`, r`La taille de l'échantillon`, r`Le nombre de données manquantes`, r`Le type de graphique utilisé`], bonne: 0,
      pourquoi: [r`Le cours : variable nominale, seul le mode est approprié ; variable quantitative, moyenne ou médiane.`, r`La taille de l'échantillon ne change pas la mesure à choisir.`, r`Les manquantes se signalent dans le rapport, mais ne décident pas de la mesure.`, r`Le graphique se choisit lui aussi selon la nature de la variable : il ne décide pas de la mesure.`] },
    { id: 'qz28', notion: 'excel', enonce: r`Pour une échelle de Likert, pourquoi n'est-il généralement pas nécessaire de rapporter le minimum et le maximum observés ?`, choix: [r`Parce qu'une échelle de Likert n'a jamais de données manquantes`, r`Parce qu'ils sont toujours égaux à la moyenne`, r`Parce que l'étendue possible est déjà définie par l'échelle`, r`Parce qu'on ne rapporte que le mode d'une Likert`], bonne: 2,
      pourquoi: [r`L'exemple du cours (perceived healthiness) a justement des données manquantes : 111 réponses sur 120.`, r`Le minimum et le maximum encadrent la moyenne, ils ne lui sont pas égaux.`, r`Le cours : l'étendue possible est définie par l'échelle elle-même ; on indique seulement l'étendue de l'échelle (par exemple 1 = pas du tout sain, 5 = très sain).`, r`Une Likert est traitée comme quantitative : on rapporte la moyenne et l'écart-type.`] },
  ],
};
