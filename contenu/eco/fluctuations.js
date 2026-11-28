// Séances 7 et 8 : fluctuations économiques (unité 13 du manuel CORE, hors figure 13.12).
// Sources : diapositives « Unité 13 » et manuel CORE, L'Économie, unité 13. Notations du cours conservées.
import { fr, nb, tirer } from '../../outils.js';
const r = String.raw;

// Schéma (pas des données réelles) : une production qui ondule autour de son niveau normal.
const normal = x => 100 + 2.5 * x;
// Figure 13.10 du manuel, avec une échelle arbitraire et sans intérêts : la consommation vaut la moyenne des revenus à partir du premier emploi.
const revenuVie = x => (x < 6 ? 20 : x < 10 ? 90 : 30);
const consoVie = x => (x < 2 ? 20 : 50);
const signe = (v, d = 2) => (v > 0 ? '+' : '') + fr(v, d);
const arr = v => Math.round(v * 100) / 100;
const pts = (v, d = 2) => `$${signe(v, d)}$ point${Math.abs(v) >= 2 ? 's' : ''}`;

export default {
  id: 'fluctuations',
  nom: 'Fluctuations économiques',
  quoi: "Croissance, récessions, composantes du PIB : pourquoi l'économie monte et descend.",
  figure: 'vague',
  notions: [
    /* ------------------------------------------------------------------ */
    {
      id: 'cycle', nom: 'Cycle économique et récession',
      etapes: [
        { titre: 'La croissance ne monte pas en ligne droite',
          texte: r`<p class="idee">Sur le long terme, les économies croissent. Mais d'une année à l'autre, la production accélère, ralentit, parfois recule.</p>
            <p>Exemple du manuel, le Royaume-Uni : entre 1921 et 2014, le PIB par habitant a crû en moyenne de 2,0 % par an. Autour de cette tendance, il y a des bosses et des creux. Ce chapitre étudie ces écarts : les <b>fluctuations</b>.</p>
            <p>Clique sur chaque phase pour voir ce qui s'y passe.</p>`,
          visuel: { type: 'schema', forme: 'etapes', titre: "Le va-et-vient de l'économie", items: [
            { nom: 'Expansion', detail: 'La production augmente, le chômage baisse.' },
            { nom: 'Pic', detail: "Le point haut du cycle : la croissance est à son maximum avant de ralentir." },
            { nom: 'Récession', detail: 'La production décroît (ou reste sous son niveau normal), le chômage augmente.' },
            { nom: 'Creux', detail: "Le point bas du cycle. L'économie repart ensuite en expansion, et le cycle recommence." },
          ] } },
        { titre: 'Le cycle économique',
          texte: r`<div class="regle"><b>Cycle économique :</b> alternance de périodes avec des taux de croissance rapides et lents (voire négatifs). L'économie va d'une expansion à une récession puis connaît de nouveau une expansion.</div>
            <p>Le prof le résume ainsi : alternance de périodes de taux de croissance <b>positifs</b> et <b>négatifs</b>. Il parle aussi de « conjoncture » et de « cycles conjoncturels » : c'est la même chose.</p>
            <p>Ce que montre le graphique du cours (croissance du PIB britannique, 1875-2014) :</p>
            <ul><li>environ deux récessions (croissance négative) par décennie ;</li>
            <li>de rares épisodes beaucoup plus violents : la fin des deux guerres mondiales et la Grande Dépression ;</li>
            <li>la crise financière mondiale de 2008, qui met fin à une période de faibles fluctuations.</li></ul>
            <p class="note">On regarde ici le PIB <b>total</b>, pas le PIB par habitant : ce qui nous intéresse est la taille de l'économie et son évolution d'une année sur l'autre.</p>` },
        { titre: 'Récession : deux définitions',
          texte: r`<p>Il n'existe pas de définition unique. Le prof réunit les deux en une phrase : période où la production <b>décroît</b> ou est <b>en dessous de son niveau potentiel</b>.</p>
            <ul><li><b>Définition du NBER</b> (Bureau national pour la recherche économique, États-Unis) : la production baisse. La récession se termine quand l'économie recommence à croître.</li>
            <li><b>Définition alternative :</b> le niveau de production est inférieur à son niveau normal, même si l'économie est en croissance. La récession ne s'achève que lorsque la production retrouve son niveau normal.</li></ul>
            <p>Problème de la seconde : le niveau « normal » de production est une affaire de jugement, parfois controversée.</p>
            <p class="note">Fais glisser le point sur ce schéma (ce ne sont pas des données réelles). Cherche un endroit où les deux définitions ne sont pas d'accord.</p>`,
          visuel: { type: 'courbe', titre: 'Production et niveau normal', x: [0, 16], y: [90, 150], axes: ['années', 'production'],
            courbes: [{ f: (x, p) => normal(x) + p.a * Math.sin(Math.PI * x / 4), nom: 'production', nomEn: .9 },
              { f: normal, nom: 'niveau normal', pointille: true, nomEn: .6, nomDessous: true }],
            params: [{ id: 'a', nom: 'ampleur des fluctuations', min: 0, max: 15, pas: 1, val: 8 }],
            point: { x: 3 },
            lecture: ({ x, y, pente }) => r`${pente < 0 ? 'La production <b>baisse</b> : récession au sens du NBER' : 'La production <b>augmente</b> : pas de récession au sens du NBER'}<small>${y < normal(x) ? 'Elle est sous son niveau normal : récession selon la définition alternative' : 'Elle est au-dessus de son niveau normal : pas de récession selon la définition alternative'}</small>` } },
        { titre: 'Le cycle touche le marché du travail',
          texte: r`<p class="idee">Le chômage baisse pendant les expansions et augmente pendant les récessions.</p>
            <p>Au Royaume-Uni, le taux de chômage a atteint son record pendant la Grande Dépression. Il est resté très faible pendant les deux guerres mondiales.</p>
            <p>Et le chômage coûte bien plus que le salaire perdu. Les économistes Clark et Oswald ont calculé en 2002 qu'un Britannique aurait besoin en moyenne de 15 000 £ par mois pour être aussi heureux après avoir perdu son travail, alors que la perte de salaire moyenne était de 2 000 £ par mois. Le chômage attaque l'estime de soi.</p>`,
          visuel: { type: 'schema', forme: 'etapes', titre: 'La chaîne à retenir', items: [
            { nom: 'La production décroît', detail: 'Les entreprises vendent moins, donc elles produisent moins.' },
            { nom: 'Le chômage augmente', detail: 'Moins de production, donc moins de travail demandé.' },
            { nom: 'Le bien-être baisse', detail: "Perdre son emploi est l'un des événements les plus stressants d'une vie, au même titre qu'une maladie grave ou un divorce." },
          ] } },
        { titre: 'Deux confusions à éviter',
          texte: r`<div class="piege"><b>Piège.</b> Ne confonds pas le <b>niveau</b> de la production et son <b>taux de croissance</b>. Si la croissance passe de 3 % à 1 %, la production continue d'augmenter, seulement moins vite. La production ne baisse que si le taux de croissance devient <b>négatif</b>.</div>
            <div class="piege"><b>Piège.</b> Avec la définition alternative, une économie peut être en récession <b>alors qu'elle croît</b> : il suffit que sa production soit encore sous son niveau normal.</div>
            <p class="note">Dans le cycle du début des années 1990 au Royaume-Uni, le chômage a continué de monter un moment alors que la croissance repartait déjà.</p>` },
        { titre: 'À toi',
          question: { enonce: r`Selon la définition du NBER, une récession se termine quand :`, choix: [`l'économie recommence à croître`, 'la production retrouve son niveau normal', `le taux de chômage revient à son niveau d'avant la crise`], bonne: 0,
            pourquoi: [r`Pour le NBER, la récession est la période où la production baisse. Dès que la production remonte, elle est finie.`,
              r`C'est la définition alternative : la récession dure tant que la production est sous son niveau normal, même si elle remonte.`,
              r`Aucune des deux définitions ne repose sur le chômage : elles portent sur la production.`] } },
      ],
      formules: [
        { titre: 'Cycle économique', quand: "Alternance de périodes avec des taux de croissance rapides et lents (voire négatifs). L'économie va d'une expansion à une récession puis connaît de nouveau une expansion. Sur la diapositive du prof : alternance de périodes de taux de croissance positifs et négatifs.", mots: 'cycle conjoncture conjoncturel expansion récession' },
        { titre: 'Récession (diapositive du prof)', quand: "Période où la production décroît ou est en dessous de son niveau potentiel. Cette phrase réunit les deux définitions du manuel.", mots: 'récession prof potentiel décroît' },
        { titre: 'Récession (définition du NBER)', quand: "Période de déclin de la production. Elle prend fin quand l'économie recommence à croître.", mots: 'récession NBER production baisse' },
        { titre: 'Récession (définition alternative)', quand: "Période où le niveau de production est inférieur à son niveau normal (potentiel), même si l'économie est en croissance. Limite : le niveau « normal » est subjectif.", mots: 'récession niveau normal potentiel' },
        { titre: 'Cycle et marché du travail', quand: 'La production décroît → le chômage augmente → le bien-être baisse.', mots: 'chômage bien-être cycle travail' },
      ],
      cartes: [
        { recto: r`Qu'est-ce que le cycle économique ?`, verso: r`L'alternance de périodes de croissance rapide et de croissance lente, voire négative : expansion, récession, puis de nouveau expansion.` },
        { recto: r`Récession selon le NBER ?`, verso: r`Une période où la production baisse. Elle se termine quand l'économie recommence à croître.` },
        { recto: r`Récession selon la définition alternative ?`, verso: r`Une période où la production est sous son niveau normal (potentiel), même si elle augmente.` },
        { recto: r`Quel est le défaut de la définition alternative ?`, verso: r`Le niveau « normal » de production est une affaire de jugement.` },
        { recto: r`Que devient le chômage au fil du cycle ?`, verso: r`Il baisse pendant les expansions et augmente pendant les récessions.` },
        { recto: r`La croissance passe de 3 % à 1 %. La production baisse-t-elle ?`, verso: r`Non. Elle augmente encore, mais moins vite. Elle ne baisse que si la croissance est négative.` },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'okun', nom: "La loi d'Okun",
      etapes: [
        { titre: 'Combien de chômage pour un point de croissance en moins ?',
          texte: r`<p class="idee">Quand la production croît vite, le chômage a tendance à baisser. Quand elle recule, il monte. La loi d'Okun mesure ce lien.</p>
            <div class="regle"><b>Loi d'Okun :</b> la régularité empirique selon laquelle le taux de croissance du PIB est négativement corrélé avec les changements du taux de chômage.</div>
            <p>Arthur Okun était conseiller du président américain Kennedy. Sa « loi » est une relation observée dans les données, forte et stable dans la plupart des économies depuis la Seconde Guerre mondiale.</p>
            <div class="regle"><b>Sur la diapositive du prof :</b> loi d'Okun = une relation stable et prononcée entre chômage et croissance du PIB. « Les changements du taux de croissance du PIB sont négativement corrélés avec le taux de chômage. »</div>
            <p>Les deux phrases disent la même chose : croissance et chômage vont en sens inverse. Le prof a seulement déplacé le mot « changements ». Le graphique tranche : il met la croissance du PIB en face de la <b>variation</b> du taux de chômage, comme dans la définition du manuel. Apprends les deux formulations, celle du prof peut tomber telle quelle au partiel.</p>
            <p class="note">« Négativement corrélé » : quand l'une des deux grandeurs est élevée, l'autre est en général faible.</p>` },
        { titre: 'Lire le graphique',
          texte: r`<p>Sur le graphique du cours, chaque point est une année dans un pays.</p>
            <ul><li><b>Axe horizontal :</b> le taux de croissance du PIB réel, en %.</li>
            <li><b>Axe vertical :</b> la variation du taux de chômage, en points de pourcentage.</li></ul>
            <p>La droite qui passe au plus près des points (droite de régression) <b>descend</b> : plus la croissance est forte, plus le chômage baisse.</p>
            <p class="note">La droite ci-dessous part des valeurs des États-Unis. Bouge le coefficient : à $0$ la droite est plate (le chômage ignore la croissance), à $-0{,}6$ elle plonge.</p>`,
          visuel: { type: 'courbe', titre: "Droite d'Okun", x: [-6, 10], y: [-4, 6], axes: ['croissance du PIB réel (%)', 'variation du chômage (points)'],
            courbes: [{ f: (x, p) => p.a + p.b * x, nom: "droite d'Okun", nomEn: .3 }],
            params: [{ id: 'b', nom: "coefficient d'Okun $\\beta$", min: -.6, max: 0, pas: .01, val: -.3671 },
              { id: 'a', nom: "ordonnée à l'origine $\\alpha$", min: 0, max: 1.5, pas: .01, val: 1.0827 }],
            point: { x: -2.8 },
            reperes: p => [{ x: 0, y: p.a, nom: 'croissance nulle', dessus: true }],
            lecture: ({ x, y, p }) => r`Croissance de ${nb(x, 1)} % : variation prédite du taux de chômage ${pts(y)}<small>$\Delta u = ${fr(p.a)} + (${fr(p.b)}) \times (${fr(x, 1)})$</small>` } },
        { titre: "La formule et le coefficient d'Okun",
          texte: r`<div class="regle">$$\Delta u_t = \alpha + \beta \times (\text{croissance du PIB}_t)$$</div>
            <ul><li>$\Delta u_t$ : la variation du taux de chômage pendant l'année $t$, en points de pourcentage.</li>
            <li>$\beta$ : le <b>coefficient d'Okun</b>, la pente de la droite. Il est en général négatif.</li>
            <li>$\alpha$ : l'ordonnée à l'origine, c'est-à-dire la variation du chômage quand la croissance est nulle.</li></ul>
            <div class="regle"><b>Coefficient d'Okun :</b> la variation du taux de chômage en points de pourcentage que l'on prévoit être associée à une variation de 1 % du PIB.</div>
            <p>Exemple du manuel : un coefficient de $-0{,}4$ signifie qu'une baisse de la production de 1 % est associée à une hausse du taux de chômage de 0,4 point de pourcentage.</p>
            <p class="note">Sur sa diapositive, le prof écrit « coefficient d'Okun = degré de corrélation ». Retiens cette formule, elle peut tomber telle quelle. Retiens aussi la version précise du manuel : c'est la <b>pente</b> de la droite, c'est-à-dire de combien de points le chômage varie pour 1 % de PIB.</p>` },
        { titre: 'Exemple résolu : les États-Unis en 2009',
          lignes: [
            [r`La droite estimée pour les États-Unis (1961-2019) a pour coefficient $-0{,}3671$ et pour ordonnée à l'origine $1{,}0827$.`, r`\Delta u = 1{,}0827 - 0{,}3671 \times \text{croissance du PIB}`],
            [r`En 2009, le PIB réel américain baisse de 2,8 %. On remplace la croissance par $-2{,}8$.`, r`\Delta u = 1{,}0827 + (-0{,}3671) \times (-2{,}8)`],
            [r`Moins par moins donne plus : une baisse du PIB pousse le chômage vers le haut.`, r`(-0{,}3671) \times (-2{,}8) \approx 1{,}03`],
            [r`On additionne.`, r`\Delta u \approx 1{,}08 + 1{,}03 = 2{,}11`],
            [r`La loi prédisait une hausse du taux de chômage de 2,11 points. En réalité la hausse a été encore plus forte : le point 2009 est au-dessus de la droite.`, ''],
          ] },
        { titre: 'Six pays, six coefficients',
          texte: r`<p>Le coefficient n'est pas le même partout. Clique sur chaque pays de la figure du cours.</p>
            <p>Le $R^2$ (entre 0 et 1) dit si les points sont proches de la droite : 1 pour un ajustement parfait, 0 s'il n'y a aucune relation visible.</p>
            <p>L'Allemagne en 2009 est le contre-exemple célèbre : le PIB chute de 5,7 %, la loi prédit $0{,}42 + (-0{,}19) \times (-5{,}7) \approx 1{,}50$ point de chômage en plus, et pourtant le chômage n'a presque pas bougé. Les heures de travail ont été réduites au lieu de licencier.</p>`,
          visuel: { type: 'schema', forme: 'etapes', titre: "La loi d'Okun dans six économies (figure 13.5)", items: [
            { nom: 'États-Unis (1961-2019)', detail: 'Droite : y = −0,3671x + 1,0827. R² = 0,60. Le coefficient le plus fort des six, et le meilleur ajustement.' },
            { nom: 'Espagne (1961-2019)', detail: 'Droite : y = −0,3147x + 1,2821. R² = 0,27. En 2009, le chômage a monté bien plus que prévu.' },
            { nom: 'Allemagne (1971-2019)', detail: 'Droite : y = −0,1869x + 0,4188. R² = 0,20. En 2009, le chômage ne monte presque pas malgré la chute du PIB.' },
            { nom: 'Japon (1961-2019)', detail: 'Droite : y = −0,02x + 0,0845. R² = 0,07. Droite presque plate : le chômage réagit très peu à la croissance.' },
            { nom: 'Brésil (1990-2013)', detail: 'Droite : y = −0,1192x + 0,4225. R² = 0,23.' },
            { nom: 'Malaisie (1990-2013)', detail: 'Droite : y = −0,0511x + 0,3176. R² = 0,47. Moins touchée en 2009 que les économies avancées.' },
          ] } },
        { titre: 'Les pièges de la loi',
          texte: r`<div class="piege"><b>Piège.</b> <b>Point de pourcentage</b> n'est pas <b>pourcentage</b>. Un taux de chômage qui passe de 5 % à 7 % augmente de 2 points de pourcentage (et non de 2 %).</div>
            <div class="piege"><b>Piège.</b> Croissance nulle ne veut pas dire chômage stable. Aux États-Unis l'ordonnée à l'origine vaut 1,08 : avec une croissance de 0 %, la droite prédit un chômage qui <b>monte</b> d'environ 1,08 point.</div>
            <div class="piege"><b>Piège.</b> Le coefficient est une <b>moyenne</b> tirée du passé, pas une certitude. On ne peut pas être sûr que 1 % de PIB en plus l'an prochain fera baisser le chômage de 0,37 point.</div>
            <p class="note">Corrélation ne veut pas dire causalité : deux séries peuvent bouger ensemble parce qu'un troisième facteur agit sur les deux.</p>` },
        { titre: 'À toi',
          question: { enonce: r`Dans un pays, le coefficient d'Okun vaut $-0{,}5$. La production baisse de 2 %. Quelle variation du taux de chômage est associée à cette baisse ?`, choix: ['Une hausse de 1 point de pourcentage', 'Une baisse de 1 point de pourcentage', 'Une hausse de 2,5 points de pourcentage'], bonne: 0,
            pourquoi: [r`$(-0{,}5) \times (-2) = +1$ : la production recule, le chômage monte de 1 point.`,
              r`Le signe est inversé. Le coefficient est négatif : quand la production <b>baisse</b>, le chômage <b>monte</b>.`,
              r`Tu as additionné 2 et 0,5. Le coefficient se <b>multiplie</b> par la variation du PIB : $0{,}5 \times 2 = 1$.`] } },
      ],
      formules: [
        { titre: "Loi d'Okun", quand: 'La régularité empirique selon laquelle le taux de croissance du PIB est négativement corrélé avec les changements du taux de chômage.', mots: 'okun chômage croissance corrélation' },
        { titre: "Loi d'Okun (diapositive du prof)", quand: "Une relation stable et prononcée entre chômage et croissance du PIB. Les changements du taux de croissance du PIB sont négativement corrélés avec le taux de chômage. Coefficient d'Okun = degré de corrélation. La production décroît → le chômage augmente → baisse du bien-être.", mots: 'okun prof diapositive stable prononcée degré corrélation' },
        { tex: r`\Delta u_t = \alpha + \beta \times (\text{croissance du PIB}_t)`, quand: "Prédire la variation du taux de chômage (en points) à partir de la croissance du PIB réel (en %). β est le coefficient d'Okun, en général négatif.", mots: 'okun formule droite régression chômage' },
        { titre: "Coefficient d'Okun", quand: "La variation du taux de chômage en points de pourcentage que l'on prévoit être associée à une variation de 1 % du PIB. Exemple : −0,4 signifie +0,4 point de chômage pour −1 % de production.", mots: 'coefficient okun pente bêta' },
        { titre: 'Point de pourcentage', quand: 'Écart entre deux taux. De 5 % à 7 % de chômage : +2 points de pourcentage.', mots: 'point pourcentage taux écart' },
      ],
      cartes: [
        { recto: r`Que dit la loi d'Okun ?`, verso: r`Le taux de croissance du PIB est négativement corrélé avec les changements du taux de chômage : forte croissance, chômage en baisse.` },
        { recto: r`Comment le prof formule-t-il la loi d'Okun sur sa diapositive ?`, verso: r`Une relation stable et prononcée entre chômage et croissance du PIB : les changements du taux de croissance du PIB sont négativement corrélés avec le taux de chômage. Coefficient d'Okun = degré de corrélation.` },
        { recto: r`Qu'est-ce que le coefficient d'Okun ?`, verso: r`La variation du taux de chômage (en points de pourcentage) associée à une variation de 1 % du PIB. C'est la pente de la droite. Sur la diapositive du prof : le degré de corrélation.` },
        { recto: r`Coefficient d'Okun des États-Unis ?`, verso: r`Environ $-0{,}37$ : 1 % de croissance en moins, 0,37 point de chômage en plus, en moyenne.` },
        { recto: r`Formule de la loi d'Okun ?`, verso: r`$\Delta u_t = \alpha + \beta \times (\text{croissance du PIB}_t)$` },
        { recto: r`Que s'est-il passé en Allemagne en 2009 ?`, verso: r`Le PIB a chuté de 5,7 %. La loi prédisait +1,50 point de chômage, mais le chômage n'a presque pas changé.` },
        { recto: r`À quoi sert le $R^2$ ?`, verso: r`À dire si les données sont proches de la droite : 1 = ajustement parfait, 0 = aucune relation. États-Unis 0,60, Allemagne 0,20.` },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'mesure', nom: 'Mesurer le PIB',
      etapes: [
        { titre: "Mesurer toute une économie d'un coup",
          texte: r`<p class="idee">Pour parler de récession ou de croissance, il faut un chiffre qui résume toute la production d'un pays. Ce chiffre est le PIB.</p>
            <div class="regle"><b>Produit intérieur brut (PIB) :</b> une mesure de la valeur marchande de la production de biens et services finaux dans l'économie au cours d'une période donnée.</div>
            <p>« Agrégé » veut simplement dire : la somme de tout, tous secteurs et toutes régions confondus.</p>
            <div class="regle"><b>Comptabilité nationale :</b> le système utilisé pour mesurer la production et la dépense agrégées au sein d'un pays.</div>` },
        { titre: 'Trois façons, un seul résultat',
          texte: r`<p>Il existe trois manières équivalentes de mesurer le PIB. Si on pouvait tout mesurer parfaitement, elles donneraient le même nombre.</p>
            <p><b>Pourquoi ?</b> Toute dépense pour un bien ou un service, qui a forcément été produit, est un revenu pour celui qui l'a vendu. Tu achètes un taco 20 pesos à un vendeur ambulant : ta dépense est de 20 pesos, la valeur ajoutée du taco est de 20 pesos, le revenu du vendeur est de 20 pesos.</p>`,
          visuel: { type: 'schema', forme: 'colonnes', items: [
            { nom: '1. Dépense', points: ["Dépense totale pour acquérir les produits de l'économie domestique", "Par les ménages, les entreprises, l'État et les résidents des autres pays"] },
            { nom: '2. Production', points: ["Production totale des industries de l'économie domestique", 'Mesurée par la valeur ajoutée de chaque industrie'] },
            { nom: '3. Revenu', points: ['Somme de tous les revenus reçus', "Salaires, profits, revenus des indépendants, impôts reçus par l'État"] },
          ] } },
        { titre: 'Le circuit économique',
          texte: r`<p class="idee">L'argent tourne en rond entre les ménages et les entreprises. Le modèle du circuit économique (ou flux circulaire) illustre l'équivalence des trois mesures.</p>
            <p>On peut mesurer le PIB à n'importe quel endroit de la boucle : c'est le même flux. Clique sur chaque étape.</p>
            <p class="note">L'idée vient des Physiocrates, des économistes français du 18e siècle qui comparaient l'économie à la circulation du sang.</p>`,
          visuel: { type: 'schema', forme: 'etapes', titre: 'Le flux circulaire entre ménages et entreprises', items: [
            { nom: 'Les ménages dépensent', detail: "Dépenses : l'argent dépensé pour acquérir des biens et services. Première mesure du PIB." },
            { nom: 'Les entreprises produisent', detail: 'Elles fournissent les biens et services aux ménages. Leur production se mesure par la valeur ajoutée. Deuxième mesure du PIB.' },
            { nom: 'Les entreprises versent des revenus', detail: 'Valeur ajoutée des entreprises = revenus : le revenu reçu en salaires et en profits grâce à la production. Troisième mesure du PIB.' },
            { nom: 'Les ménages travaillent, puis dépensent à nouveau', detail: 'Les ménages fournissent la population active aux entreprises, reçoivent leurs revenus et les dépensent : la boucle recommence.' },
          ] } },
        { titre: "La valeur ajoutée : l'exemple de la chemise",
          texte: r`<div class="regle"><b>Valeur ajoutée :</b> pour un processus de production, c'est la valeur de la production moins la valeur de tous les biens intermédiaires. Elle est égale aux profits avant impôt et aux salaires.</div>
            <p>Une économie ne produit que des chemises en coton, en trois étapes.</p>`,
          lignes: [
            [r`L'industrie du coton brut vend son coton 50 dollars. Elle n'achète aucun intrant.`, r`\text{VA}_{\text{coton}} = 50`],
            [r`L'industrie du tissu achète ce coton 50 et vend son tissu 80.`, r`\text{VA}_{\text{tissu}} = 80 - 50 = 30`],
            [r`L'industrie de la chemise achète le tissu 80 et vend les chemises 100 aux consommateurs.`, r`\text{VA}_{\text{chemise}} = 100 - 80 = 20`],
            [r`On additionne les valeurs ajoutées : on retombe sur la dépense finale des consommateurs.`, r`50 + 30 + 20 = 100`],
            [r`<b>Piège :</b> additionner les trois ventes ($50 + 80 + 100 = 230$) compte le coton trois fois et le tissu deux fois. C'est le double comptage, et c'est pour l'éviter qu'on exclut les biens intermédiaires.`, ''],
          ] },
        { titre: 'Exportations et importations',
          texte: r`<p>Une dépense faite par quelqu'un est toujours un revenu pour quelqu'un d'autre, mais ces deux personnes sont souvent dans des pays différents. Un acheteur en Chine achète du riz à un producteur au Japon : la dépense est chinoise, le revenu est japonais.</p>
            <div class="regle">Le PIB mesure la production <b>domestique</b>. On <b>inclut les exportations</b> (produites ici, achetées ailleurs) et on <b>exclut les importations</b> (produites ailleurs, achetées ici).</div>
            <p>Ainsi le PIB reflète bien la valeur ajoutée, le revenu et la dépense liés à la production du pays. Le riz compte dans le PIB japonais.</p>`,
          visuel: { type: 'schema', forme: 'colonnes', items: [
            { nom: 'Exportations (X)', points: ['Biens et services produits dans le pays', "Vendus aux ménages, entreprises et États du reste du monde", 'Incluses dans le PIB'] },
            { nom: 'Importations (M)', points: ['Biens et services produits dans le reste du monde', "Achetés par les ménages, les entreprises et l'État du pays", 'Exclues du PIB'] },
          ] } },
        { titre: "Et l'État ?",
          texte: r`<p class="idee">On traite l'État comme un autre producteur : les ménages « achètent » les services publics avec leurs impôts.</p>
            <ul><li>Des ménages vers l'État : les ménages paient des impôts.</li>
            <li>De l'État vers les ménages : ces impôts financent des services publics, comme l'enseignement primaire.</li></ul>
            <p>Mais les services publics ne sont pas vendus sur un marché : ils n'ont pas de prix. On fait donc une hypothèse.</p>
            <div class="regle">La valeur ajoutée de la production de l'État est supposée égale à son <b>coût de production</b>.</div>
            <p>Exemple du manuel : des citoyens paient en moyenne 15 000 dollars d'impôts par an (la dépense). L'État reçoit 15 000 dollars (le revenu) et produit pour 15 000 dollars de services publics (la valeur ajoutée).</p>` },
        { titre: 'À toi',
          question: { enonce: r`Un boulanger achète pour 40 euros de farine et vend pour 100 euros de pain. Quelle est sa valeur ajoutée ?`, choix: ['60 euros', '100 euros', '140 euros'], bonne: 0,
            pourquoi: [r`Valeur de la production moins biens intermédiaires : $100 - 40 = 60$.`,
              r`100 euros est la valeur de sa production. Il faut en retirer la farine, déjà comptée dans la valeur ajoutée du meunier.`,
              r`Tu as additionné. La valeur ajoutée se calcule en <b>retirant</b> les biens intermédiaires : $100 - 40$.`] } },
      ],
      formules: [
        { titre: 'Produit intérieur brut (PIB)', quand: "Une mesure de la valeur marchande de la production de biens et services finaux dans l'économie au cours d'une période donnée. Les biens intermédiaires sont exclus pour éviter un double comptage.", mots: 'PIB production finale définition' },
        { titre: 'Comptabilité nationale', quand: "Le système utilisé pour mesurer la production et la dépense agrégées au sein d'un pays.", mots: 'comptabilité nationale agrégée comptes' },
        { titre: 'Trois mesures du PIB', quand: 'Dépense totale sur les produits domestiques = production domestique totale (valeur ajoutée) = revenu domestique total. Le circuit économique illustre cette équivalence.', mots: 'dépense production revenu circuit flux circulaire' },
        { titre: 'Valeur ajoutée', quand: 'Valeur de la production moins valeur des biens intermédiaires. Égale aux profits avant impôt et aux salaires.', mots: 'valeur ajoutée intermédiaires double comptage' },
        { titre: 'Transactions internationales', quand: 'Le PIB inclut les exportations (production domestique) et exclut les importations (production étrangère).', mots: 'exportations importations domestique' },
        { titre: "L'État dans le PIB", quand: "Traité comme un producteur : services publics « achetés » avec les impôts. Sa valeur ajoutée est supposée égale à son coût de production.", mots: 'État gouvernement services publics coût' },
      ],
      cartes: [
        { recto: r`Quelles sont les trois façons de mesurer le PIB ?`, verso: r`La dépense, la production (valeur ajoutée) et le revenu.` },
        { recto: r`Pourquoi les trois mesures sont-elles égales ?`, verso: r`Toute dépense pour un bien produit est un revenu pour celui qui le vend : c'est le même flux, mesuré à trois endroits du circuit.` },
        { recto: r`Qu'est-ce que la valeur ajoutée ?`, verso: r`La valeur de la production moins la valeur des biens intermédiaires.` },
        { recto: r`Coton 50, tissu 80, chemise 100. PIB ?`, verso: r`100 : la valeur de la vente finale, ou $50 + 30 + 20$ en valeurs ajoutées.` },
        { recto: r`Exportations et importations : lesquelles entrent dans le PIB ?`, verso: r`Les exportations sont incluses, les importations sont exclues : le PIB mesure la production domestique.` },
        { recto: r`Comment mesure-t-on la valeur ajoutée de l'État ?`, verso: r`Par son coût de production, car les services publics ne sont pas vendus sur un marché.` },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'composantes', nom: 'Les composantes du PIB',
      etapes: [
        { titre: 'Qui achète la production du pays ?',
          texte: r`<p class="idee">Dans l'approche par la dépense, on range tous les acheteurs en quatre groupes. Leur somme donne le PIB.</p>
            <div class="regle">$$\text{PIB} = Y = C + I + G + X - M$$</div>
            <p>Le PIB est aussi noté $Y$, ou <b>demande agrégée</b> : le total de la demande de biens et services produits dans l'économie.</p>
            <p>Clique sur chaque composante pour lire sa définition.</p>`,
          visuel: { type: 'schema', forme: 'etapes', titre: 'Y = C + I + G + X − M', items: [
            { nom: 'C : consommation', detail: "Dépenses sur les biens et services de consommation, achetés par les ménages. Y compris les biens durables comme les voitures et l'électroménager." },
            { nom: 'I : investissement', detail: "Dépenses sur les biens d'équipement nouvellement produits : équipements, bâtiments (logements neufs compris) et stocks, c'est-à-dire la production invendue." },
            { nom: 'G : dépenses du gouvernement', detail: "Dépenses de l'État sur les biens et services. Les transferts (retraites, allocations chômage) en sont exclus pour ne pas les compter en double." },
            { nom: 'X − M : exportations nettes', detail: 'Exportations moins importations. Aussi appelées balance commerciale.' },
          ] } },
        { titre: 'Consommation et investissement',
          texte: r`<p><b>Consommation ($C$).</b> Les biens et services achetés par les ménages : nourriture, loyer, transports, abonnement à la salle de sport, mais aussi voitures et meubles.</p>
            <p><b>Investissement ($I$).</b> Dépense dans des biens d'équipement nouvellement produits (machines et équipements) et dans des bâtiments, y compris de nouveaux logements.</p>
            <p>L'investissement contient aussi la <b>variation des stocks</b> : la production que les entreprises n'ont pas encore vendue. Sans elle, le PIB mesuré par la production (ce qui est produit) ne serait pas égal au PIB mesuré par la dépense (ce qui est acheté).</p>
            <div class="piege"><b>Piège.</b> En économie, « investir » veut dire acheter des machines, des bâtiments ou accumuler des stocks. Un ménage qui fait construire un logement neuf investit. Un ménage qui achète une voiture consomme.</div>` },
        { titre: 'Dépenses publiques : attention aux transferts',
          texte: r`<p><b>Dépense publique ($G$).</b> Ce que l'État achète : du matériel, les salaires des enseignants, des policiers, la construction de routes et d'écoles. La santé et l'éducation en sont les principaux postes.</p>
            <div class="regle"><b>Transferts de l'État :</b> dépense de l'État sous la forme de paiements aux ménages ou individus (allocations chômage, pensions de retraite). Ils ne sont <b>pas</b> inclus dans $G$.</div>
            <p><b>Pourquoi ?</b> Un transfert est un revenu pour le ménage qui le reçoit. Quand ce ménage le dépense, la dépense est enregistrée dans $C$ ou $I$. La compter aussi dans $G$ ferait un double comptage.</p>
            <p class="note">C'est là que l'Europe et les États-Unis diffèrent le plus. En 2012, le total des dépenses publiques, transferts compris, valait 57 % du PIB en France contre 40 % aux États-Unis.</p>` },
        { titre: 'Exportations nettes',
          texte: r`<div class="regle"><b>Balance commerciale</b> (ou exportations nettes) : valeur des exportations moins la valeur des importations, $X - M$.</div>
            <ul><li>$X - M > 0$ : <b>excédent commercial</b>, le pays exporte plus qu'il n'importe.</li>
            <li>$X - M < 0$ : <b>déficit commercial</b>, le pays importe plus qu'il n'exporte.</li></ul>
            <p>En 2010, les États-Unis avaient un déficit commercial de 3,4 % du PIB et la Chine un excédent de 3,6 % du PIB.</p>
            <p><b>Pourquoi soustraire $M$ ?</b> Les importations sont déjà comptées dans $C$, $I$ et $G$ (un téléphone importé acheté par un ménage est dans $C$). On les retire pour ne garder que la demande adressée à la production du pays.</p>` },
        { titre: 'Les chiffres de 2013',
          texte: r`<p>Parts dans le PIB en 2013 (figure 13.7). Deux choses à voir :</p>
            <ul><li>dans la plupart des pays, la <b>consommation privée</b> est la plus grande part du PIB ;</li>
            <li>la Chine fait exception : l'investissement y pèse près de la moitié du PIB.</li></ul>
            <p class="note">Vérifie avec les États-Unis : $68{,}4 + 15{,}1 + 19{,}1 + 0{,}4 + 13{,}6 - 16{,}6 = 100$.</p>`,
          visuel: { type: 'schema', forme: 'colonnes', items: [
            { nom: 'États-Unis', points: ['C : 68,4 %', 'G : 15,1 %', 'I : 19,1 %', 'Variation de stocks : 0,4 %', 'X : 13,6 %', 'M : 16,6 %'] },
            { nom: 'Zone euro (19 pays)', points: ['C : 55,9 %', 'G : 21,1 %', 'I : 19,5 %', 'Variation de stocks : 0,0 %', 'X : 43,9 %', 'M : 40,5 %'] },
            { nom: 'Chine', points: ['C : 37,3 %', 'G : 14,1 %', 'I : 47,3 %', 'Variation de stocks : 2,0 %', 'X : 26,2 %', 'M : 23,8 %'] },
          ] } },
        { titre: 'Qui fait bouger le PIB ?',
          texte: r`<p class="idee">Peser lourd dans le PIB ne veut pas dire le faire bouger. La contribution d'une composante dépend de sa <b>part</b> et de sa <b>variation</b>.</p>
            <div class="regle">variation en % du PIB = somme, pour chaque composante, de (variation en % de la composante × part de la composante dans le PIB)</div>
            <p>Avec des chiffres ronds : l'investissement pèse 20 % du PIB et chute de 10 %. Sa contribution est $-10 \times 0{,}20 = -2$ points de croissance.</p>`,
          lignes: [
            [r`États-Unis, 2009, en pleine récession : le PIB réel recule de 2,8 %. On décompose ce recul (figure 13.8).`, r`-2{,}8 = \underbrace{-1{,}06}_{C} \; \underbrace{-\,3{,}52}_{I} \; \underbrace{+\,0{,}64}_{G} \; \underbrace{+\,1{,}14}_{X-M}`],
            [r`L'investissement pèse moins d'un cinquième du PIB, la consommation environ 70 %. Pourtant l'effet de l'investissement est plus de trois fois plus fort.`, r`\dfrac{3{,}52}{1{,}06} \approx 3{,}3`],
            [r`Les dépenses publiques ont contribué <b>positivement</b> : l'État américain a soutenu l'économie quand la demande privée s'effondrait.`, ''],
            [r`Les exportations nettes aussi : les importations se sont effondrées avec la récession.`, ''],
            [r`Sur la diapositive, comme dans le tableau du manuel, $0{,}64$ et $1{,}14$ portent un signe moins : c'est une coquille. Avec des signes moins, la somme ferait $-6{,}36$ et non $-2{,}8$, et le texte du manuel dit bien que ces deux contributions sont positives. Si le tableau tombe tel quel au partiel, tu le reconnaîtras : la conclusion du prof ne change pas.`, r`-1{,}06 - 3{,}52 + 0{,}64 + 1{,}14 = -2{,}8`],
          ] },
        { titre: 'À toi',
          question: { enonce: r`Les pensions de retraite versées par l'État sont-elles comptées dans $G$ ?`, choix: [`Non : ce sont des transferts, comptés dans $C$ ou $I$ quand les ménages les dépensent`, `Oui : c'est de l'argent dépensé par l'État`, `Oui, mais seulement la partie financée par l'impôt`], bonne: 0,
            pourquoi: [r`$G$ ne contient que les achats de biens et services par l'État. Les transferts sont des revenus pour les ménages.`,
              r`$G$ n'est pas tout ce que l'État dépense : seulement ses achats de biens et services. Compter les retraites dans $G$ puis dans $C$ ferait un double comptage.`,
              r`Le mode de financement ne change rien : un transfert n'est jamais dans $G$.`] } },
      ],
      formules: [
        { tex: r`Y = C + I + G + X - M`, quand: 'Le PIB par la dépense, aussi appelé demande agrégée : consommation, investissement, dépenses du gouvernement, exportations moins importations.', mots: 'PIB composantes demande agrégée C I G X M' },
        { titre: 'Investissement (I)', quand: "Dépense dans des biens d'équipement nouvellement produits (machines et équipements) et dans des bâtiments, y compris de nouveaux logements. Inclut la variation des stocks (production invendue).", mots: 'investissement équipement stocks logements' },
        { titre: 'Dépense publique (G) et transferts', quand: "G : dépenses de l'État pour acquérir des biens et services. Les transferts (retraites, allocations chômage) n'y sont pas inclus : ils seraient comptés en double avec C ou I.", mots: 'gouvernement dépense publique transferts double comptage' },
        { titre: 'Balance commerciale', quand: 'Exportations moins importations (X − M), ou exportations nettes. Positive : excédent commercial. Négative : déficit commercial.', mots: 'balance commerciale exportations nettes excédent déficit' },
        { tex: r`\text{contribution} = \text{variation en \% de la composante} \times \text{part dans le PIB}`, quand: 'Mesurer ce que chaque composante apporte à la croissance du PIB. La somme des contributions donne la variation en % du PIB.', mots: 'contribution croissance part variation' },
      ],
      cartes: [
        { recto: r`Décomposition du PIB par la dépense ?`, verso: r`$Y = C + I + G + X - M$` },
        { recto: r`Les transferts (retraites, allocations) sont-ils dans $G$ ?`, verso: r`Non. Ce sont des revenus des ménages : une fois dépensés, ils sont comptés dans $C$ ou $I$.` },
        { recto: r`Où range-t-on la production invendue ?`, verso: r`Dans l'investissement, sous le nom de variation des stocks.` },
        { recto: r`Qu'est-ce que la balance commerciale ?`, verso: r`Les exportations moins les importations, $X - M$. Excédent si positive, déficit si négative.` },
        { recto: r`Quelle est la plus grande composante du PIB dans la plupart des pays ?`, verso: r`La consommation privée : 68,4 % aux États-Unis, 55,9 % dans la zone euro en 2013. Exception : la Chine, où l'investissement domine (47,3 %).` },
        { recto: r`États-Unis 2009 : qui a le plus fait baisser le PIB ?`, verso: r`L'investissement ($-3{,}52$ points), plus de trois fois l'effet de la consommation ($-1{,}06$), alors qu'il pèse moins d'un cinquième du PIB.` },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'chocs', nom: 'Chocs, auto-assurance et co-assurance',
      etapes: [
        { titre: 'Bonnes et mauvaises années',
          texte: r`<p class="idee">Les économies alternent entre de bonnes et de mauvaises périodes. C'est vrai des sociétés industrialisées comme des sociétés agraires.</p>
            <p>Le graphique du cours montre l'Inde de 1961 à 2014 : la croissance de l'agriculture fait des bonds bien plus grands que celle du PIB. L'agriculture indienne est environ deux fois plus volatile que le PIB dans son ensemble. Sa part dans l'économie est passée de 43 % en 1960 à 17 % en 2014.</p>
            <p>Plus loin dans le passé, en Grande-Bretagne entre 1550 et 1700, l'agriculture menait le PIB : entre 1552 et 1553 elle bondit de 41 % et le PIB de 17 %. L'année suivante elle recule de 16 % et l'économie de 8 %.</p>
            <p class="note">« Volatile » : qui varie beaucoup d'une année à l'autre.</p>` },
        { titre: "Qu'est-ce qu'un choc ?",
          texte: r`<div class="regle"><b>Choc :</b> un évènement inattendu (comme un climat extrême) qui engendre une fluctuation du PIB.</div>
            <p>Dans une économie agricole, la météo, les guerres et les maladies font les bonnes et les mauvaises années. Les ménages savent que ces aléas existent et s'y préparent.</p>
            <p>Le cours distingue deux grands types de chocs.</p>`,
          visuel: { type: 'schema', forme: 'colonnes', items: [
            { nom: 'Un aléa frappe le ménage', points: ["Bon ou mauvais, il ne touche qu'une famille", "Une maladie touche le bétail d'une famille", "Un membre de la famille essentiel à l'exploitation est blessé"] },
            { nom: "Un aléa frappe l'économie", points: ['Bon ou mauvais, il touche tout le monde en même temps', 'Sécheresse, épidémie, inondation', 'Guerre, tremblement de terre'] },
          ] } },
        { titre: 'Deux stratégies face à un choc du ménage',
          texte: r`<p>Quand le choc ne touche que leur ménage, les personnes ont deux parades.</p>
            <p>La co-assurance peut être informelle (famille, amis, voisins). Depuis le milieu du 20e siècle, surtout dans les pays riches, elle passe aussi par l'État : les impôts de tous financent les allocations chômage de ceux qui perdent leur emploi.</p>`,
          visuel: { type: 'schema', forme: 'colonnes', items: [
            { nom: 'Auto-assurance', points: ['Épargner et emprunter', 'On épargne les bonnes années pour tenir les mauvaises', 'Les autres ménages ne sont pas concernés', 'Limite : il faut pouvoir épargner ou emprunter'] },
            { nom: 'Co-assurance', points: ["Soutien d'un réseau social ou du gouvernement", 'Les ménages épargnés par le choc aident ceux qui sont touchés', 'Exemples : entraide familiale, allocations chômage', 'Repose sur la confiance et la réciprocité'] },
          ] } },
        { titre: 'Ce que ces stratégies révèlent',
          texte: r`<p>Ces deux parades disent deux choses sur les préférences des ménages.</p>
            <ul><li><b>Ils préfèrent lisser leur consommation.</b> Ils n'aiment pas que leur consommation fasse le yoyo au gré des chocs. D'où l'auto-assurance.</li>
            <li><b>Ils sont, dans une certaine mesure, altruistes.</b> Ils acceptent d'aider les autres, et font confiance aux autres pour faire de même. D'où la co-assurance.</li></ul>
            <div class="regle"><b>Altruisme :</b> la volonté de supporter un coût afin de faire bénéficier quelqu'un d'autre.</div>
            <p>La co-assurance informelle repose sur la <b>réciprocité</b> (tu aides ceux qui t'ont aidé) et la <b>confiance</b> (tu comptes sur ceux que tu as aidés pour te rendre la pareille).</p>` },
        { titre: 'Quand le choc frappe tout le monde',
          texte: r`<p class="idee">Si tout le village subit la même sécheresse, qui peut aider qui ?</p>
            <div class="regle">La co-assurance est <b>moins efficace</b> si un choc défavorable touche tous les ménages en même temps. Mais à ces moments, elle est <b>encore plus nécessaire</b>.</div>
            <p>Moins efficace : il y a peu de ménages épargnés pour aider les autres, et on ne peut pas stocker une bonne récolte pendant des années. Plus nécessaire : la survie de la communauté exige que les moins touchés aident les plus touchés.</p>
            <p>Dans les économies agraires du passé, soumises à des climats aléatoires, les personnes pratiquaient une co-assurance fondée sur <b>la confiance, la réciprocité et l'altruisme</b>.</p>
            <p class="note">Ces normes ont laissé une trace : les régions où le climat a été très variable depuis 500 ans ont aujourd'hui plus de confiance et plus d'institutions de co-assurance, comme l'assurance chômage.</p>` },
        { titre: 'À toi',
          question: { enonce: r`Une famille d'agriculteurs met de côté une partie d'une très bonne récolte pour tenir en cas de mauvaise année. C'est un exemple :`, choix: [`d'auto-assurance`, 'de co-assurance', `d'altruisme`], bonne: 0,
            pourquoi: [r`Elle épargne pour elle-même : les autres ménages ne sont pas concernés.`,
              r`La co-assurance met en jeu d'autres ménages ou l'État. Ici la famille se débrouille seule.`,
              r`L'altruisme consiste à supporter un coût pour aider quelqu'un d'autre. La famille se protège elle-même.`] } },
      ],
      formules: [
        { titre: 'Choc', quand: 'Un évènement inattendu (comme un climat extrême) qui engendre une fluctuation du PIB. Deux types : un aléa frappe le ménage, ou un aléa frappe toute l\'économie.', mots: 'choc aléa inattendu fluctuation' },
        { titre: 'Auto-assurance', quand: "L'épargne que fait un ménage pour pouvoir maintenir sa consommation en cas de baisse temporaire du revenu ou d'un besoin d'une dépense très importante. Épargner et emprunter : les autres ménages ne sont pas concernés.", mots: 'auto-assurance épargne emprunt' },
        { titre: 'Co-assurance', quand: "Une manière de regrouper l'épargne de différents ménages pour que chaque ménage puisse maintenir son niveau de consommation en cas de baisse temporaire du revenu. Soutien d'un réseau social ou du gouvernement.", mots: 'co-assurance entraide allocations chômage' },
        { titre: 'Altruisme', quand: "La volonté de supporter un coût afin de faire bénéficier quelqu'un d'autre.", mots: 'altruisme réciprocité confiance' },
        { titre: "Choc sur toute l'économie", quand: 'La co-assurance est moins efficace quand le choc touche tous les ménages en même temps, mais elle est encore plus nécessaire.', mots: 'choc agrégé co-assurance efficace nécessaire' },
      ],
      cartes: [
        { recto: r`Qu'est-ce qu'un choc ?`, verso: r`Un évènement inattendu (comme un climat extrême) qui engendre une fluctuation du PIB.` },
        { recto: r`Quels sont les deux grands types de chocs ?`, verso: r`Un aléa (bon ou mauvais) qui frappe le ménage, et un aléa qui frappe l'économie dans son ensemble.` },
        { recto: r`Auto-assurance ?`, verso: r`Épargner et emprunter pour maintenir sa consommation. Les autres ménages ne sont pas concernés.` },
        { recto: r`Co-assurance ?`, verso: r`Le soutien d'un réseau social (famille, amis, voisins) ou du gouvernement (allocations chômage).` },
        { recto: r`Que devient la co-assurance si le choc touche tout le monde ?`, verso: r`Elle est moins efficace, mais encore plus nécessaire.` },
        { recto: r`Sur quoi repose la co-assurance informelle ?`, verso: r`Sur la confiance, la réciprocité et l'altruisme.` },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'lissage', nom: 'Le lissage de la consommation',
      etapes: [
        { titre: 'Ton revenu bouge, ta consommation beaucoup moins',
          texte: r`<p class="idee">Les ménages n'aiment pas que leur niveau de vie fasse des bonds. Ils cherchent à garder une consommation stable même quand leur revenu fluctue.</p>
            <p>Pour y arriver, ils font des projets : ils anticipent leur revenu futur, puis épargnent et empruntent pour combler les écarts. C'est l'auto-assurance.</p>
            <p><b>Pourquoi cette préférence ?</b> Parce que la consommation a des rendements marginaux décroissants : le dixième repas de la journée apporte moins que le premier. Avoir beaucoup à consommer plus tard et peu aujourd'hui est pire qu'avoir un montant intermédiaire aux deux périodes.</p>` },
        { titre: "Le lissage sur toute une vie",
          texte: r`<p>Le graphique du cours suit une personne tout au long de sa vie. Son <b>revenu</b> (en bleu) est bas au début, monte avec une promotion, puis chute à la retraite. Sa <b>consommation</b> (en rouge dans le cours, en blanc ici) est plate dès qu'elle commence à travailler.</p>
            <p>Fais glisser le point : selon la période, elle emprunte, elle épargne, ou elle vit sur son épargne.</p>
            <p class="note">Chose frappante : la consommation change <b>avant</b> le revenu. La personne sait qu'elle sera promue, alors elle ajuste son niveau de vie à l'avance, en empruntant. L'échelle est arbitraire.</p>`,
          visuel: { type: 'courbe', titre: 'Revenu et consommation au cours de la vie', x: [0, 12], y: [0, 100], axes: ['temps', 'revenu, consommation'],
            courbes: [{ f: revenuVie, nom: 'revenu', nomEn: .8 }, { f: consoVie, nom: 'consommation', pointille: true, nomEn: .45 }],
            point: { x: 4 },
            reperes: [{ x: 2, y: 20, nom: 'commence à travailler' }, { x: 6, y: 90, nom: 'promotion', dessus: true }, { x: 10, y: 30, nom: 'retraite' }],
            lecture: ({ x }) => {
              const rv = revenuVie(x), c = consoVie(x);
              const phase = x < 2 ? 'Avant le premier emploi : la consommation suit le revenu' : x < 6 ? 'Début de carrière : la personne <b>emprunte</b>' : x < 10 ? 'Après la promotion : elle <b>accumule de l’épargne et rembourse sa dette</b>' : 'Retraite : elle <b>vit sur son épargne</b>';
              return r`${phase}<small>revenu ${rv}, consommation ${c}</small>`;
            } } },
        { titre: 'Choc permanent ou choc transitoire ?',
          texte: r`<p>Les ménages font des projets en s'appuyant sur leurs anticipations du futur, et ils réagissent aux chocs. Face à un choc de revenu imprévu, le ménage doit d'abord juger : est-ce temporaire ou durable ?</p>
            <div class="regle"><ul><li>Choc <b>permanent</b> : il réajuste sa consommation de long terme (la ligne rouge du cours), vers le haut ou vers le bas.</li>
            <li>Choc <b>transitoire</b> : il ne change pas sa consommation de long terme.</li></ul></div>
            <p>Un choc temporaire ne change presque rien au revenu de toute une vie, donc presque rien au plan de consommation.</p>
            <p class="note">Ici le revenu vaut 100 par an pendant 40 ans, puis perd 20 pendant une durée que tu règles. Allonge le choc et regarde la consommation (en blanc) descendre. Exemple simplifié, sans intérêts.</p>`,
          visuel: { type: 'courbe', titre: 'Durée du choc et consommation de long terme', x: [0, 40], y: [70, 105], axes: ['années', 'revenu, consommation'],
            courbes: [{ f: (x, p) => (x < p.d ? 80 : 100), nom: 'revenu', nomEn: .98 }, { f: (x, p) => 100 - p.d / 2, nom: 'consommation', pointille: true, nomEn: .6, nomDessous: true }],
            params: [{ id: 'd', nom: 'durée du choc', min: 1, max: 40, pas: 1, val: 1, unite: ' an(s)' }],
            lecture: ({ p }) => r`Revenu amputé de 20 pendant ${p.d} an${p.d > 1 ? 's' : ''} sur 40 : la consommation de long terme passe de 100 à ${nb(100 - p.d / 2, 1)}<small>${p.d >= 40 ? 'Choc permanent : la consommation baisse autant que le revenu' : p.d <= 3 ? 'Choc transitoire : la consommation bouge à peine' : 'Plus le choc dure, plus la consommation de long terme doit baisser'}</small>` } },
        { titre: 'Exemple chiffré',
          texte: r`<p>Un ménage gagne 100 par an et compte vivre 40 ans avec ce revenu. On suppose qu'il peut emprunter et épargner sans intérêts, et qu'il répartit sa consommation également sur les 40 ans.</p>
            <p class="note">Cet exemple n'est pas dans le cours : les chiffres sont inventés pour montrer l'ordre de grandeur.</p>`,
          lignes: [
            [r`<b>Choc transitoire :</b> il perd 20 de revenu, une seule année. Sur toute sa vie, il perd 20.`, r`\text{perte totale} = 20`],
            [r`Il étale cette perte sur 40 ans.`, r`\dfrac{20}{40} = 0{,}5 \text{ par an}`],
            [r`Sa consommation passe de 100 à 99,5. L'année du choc, il emprunte pour combler l'écart.`, r`100 - 0{,}5 = 99{,}5`],
            [r`<b>Choc permanent :</b> il perd 20 chaque année, pour toujours. Il ne peut rien étaler.`, r`100 - 20 = 80`],
            [r`Même choc de départ, réactions opposées : 0,5 de consommation en moins dans un cas, 20 dans l'autre.`, ''],
          ] },
        { titre: "Pourquoi cela stabilise l'économie",
          texte: r`<div class="regle">Le lissage est une source fondamentale de <b>stabilisation</b> dans l'économie.</div>
            <p>Quand les ménages décident de leurs dépenses sur des considérations de long terme, un choc temporaire sur leur revenu ne fait presque pas bouger leurs achats. Les entreprises continuent donc de vendre, et le choc est amorti au lieu de se propager.</p>
            <p>Les données le confirment pour les pays riches : au Royaume-Uni et aux États-Unis, la consommation est <b>moins volatile</b> que le PIB.</p>
            <div class="piege"><b>Piège.</b> Lisser ne veut pas dire « consommer son revenu ». C'est l'inverse : un ménage qui lisse consomme tantôt plus que son revenu (il emprunte ou puise dans son épargne), tantôt moins (il épargne).</div>` },
        { titre: 'À toi',
          question: { enonce: r`Tu reçois une prime exceptionnelle, versée une seule fois. Si tu lisses ta consommation, tu :`, choix: [`en dépenses un peu chaque année : ta consommation de long terme change peu`, `dépenses toute la prime cette année, puis reviens à ton niveau d'avant`, `augmentes fortement et durablement ta consommation, comme si la prime revenait chaque année`], bonne: 0,
            pourquoi: [r`C'est un choc positif transitoire : il change peu ton revenu sur toute une vie, donc peu ta consommation de long terme. Tu épargnes l'essentiel de la prime.`,
              r`Ce serait une consommation en dents de scie, exactement ce que le lissage cherche à éviter.`,
              r`Ce serait la bonne réaction à un choc <b>permanent</b>. La prime ne reviendra pas.`] } },
      ],
      formules: [
        { titre: 'Lissage de la consommation', quand: "Les ménages cherchent à maintenir une consommation stable alors que leur revenu fluctue : ils anticipent leur revenu futur, épargnent et empruntent pour combler les écarts.", mots: 'lissage consommation épargne emprunt anticipations' },
        { titre: 'Choc permanent', quand: 'Le ménage réajuste sa consommation de long terme, pour qu\'elle soit compatible avec sa nouvelle anticipation de revenu.', mots: 'choc permanent consommation long terme' },
        { titre: 'Choc transitoire', quand: "Le ménage ne change pas sa consommation de long terme : le choc ne modifie presque pas son revenu sur toute une vie.", mots: 'choc transitoire temporaire lissage' },
        { titre: 'Lissage et stabilisation', quand: "Le lissage est une source fondamentale de stabilisation de l'économie : les dépenses reposent sur le long terme, donc les chocs temporaires sont amortis.", mots: 'stabilisation lissage économie agrégée' },
      ],
      cartes: [
        { recto: r`Que veut dire « lisser sa consommation » ?`, verso: r`Garder une consommation stable alors que le revenu fluctue, en épargnant et en empruntant.` },
        { recto: r`Pourquoi les ménages préfèrent-ils lisser ?`, verso: r`Rendements marginaux décroissants de la consommation : un montant intermédiaire à chaque période vaut mieux que beaucoup un jour et peu un autre.` },
        { recto: r`Réaction à un choc de revenu permanent ?`, verso: r`Le ménage réajuste sa consommation de long terme.` },
        { recto: r`Réaction à un choc de revenu transitoire ?`, verso: r`Le ménage ne change pas sa consommation de long terme.` },
        { recto: r`Cycle de vie : que fait la personne jeune, promue, retraitée ?`, verso: r`Jeune, elle emprunte. Après la promotion, elle épargne et rembourse sa dette. À la retraite, elle vit sur son épargne.` },
        { recto: r`Quel rôle joue le lissage dans l'économie agrégée ?`, verso: r`C'est une source fondamentale de stabilisation : il amortit les chocs.` },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'limites', nom: 'Les limites du lissage',
      etapes: [
        { titre: 'Le lissage a ses limites',
          texte: r`<p class="idee">Tout le monde voudrait lisser sa consommation. Tout le monde n'y arrive pas.</p>
            <p>Le lissage ne peut pas toujours stabiliser l'économie. Quand il échoue, il peut même <b>amplifier</b> le choc initial. Le cours cite trois obstacles.</p>
            <p class="note">Les deux premiers limitent l'auto-assurance, le troisième la co-assurance.</p>`,
          visuel: { type: 'schema', forme: 'etapes', titre: 'Les trois limites du lissage', items: [
            { nom: 'Contraintes de crédit', detail: "Le ménage voudrait emprunter pour maintenir sa consommation, mais il ne le peut pas, ou seulement à un taux très élevé." },
            { nom: 'Volonté défaillante', detail: "Le ménage pourrait épargner en prévision d'un coup dur, mais il ne tient pas son plan, et le regrette ensuite." },
            { nom: 'Co-assurance limitée', detail: "Le ménage ne peut pas compter sur un soutien suffisant de ses proches ou de l'État quand son revenu baisse." },
          ] } },
        { titre: 'Les contraintes de crédit',
          texte: r`<div class="regle"><b>Contraintes de crédit :</b> limites de la quantité empruntée, de la capacité d'emprunt. Les ménages qui ne peuvent pas s'ajuster au choc sont lésés.</div>
            <p>Les ménages qui ont peu d'argent ne peuvent pas emprunter du tout, ou seulement à des taux très élevés. Ceux qui auraient le plus besoin de crédit pour lisser y ont le moins accès.</p>
            <p>Exemple du cours : un ménage apprend que son revenu va augmenter (promotion, héritage). Le ménage qui peut emprunter augmente sa consommation <b>dès l'annonce</b>. Le ménage contraint doit <b>attendre que le revenu arrive</b>.</p>
            <p class="note">Passe le curseur de 1 à 0 pour couper l'accès au crédit. Le revenu est en bleu, la consommation en blanc. Échelle arbitraire, sans intérêts.</p>`,
          visuel: { type: 'courbe', titre: "Annonce d'une hausse future du revenu", x: [0, 12], y: [80, 170], axes: ['temps', 'revenu, consommation'],
            courbes: [{ f: x => (x < 4 ? 100 : 150), nom: 'revenu', nomEn: .95 }, { f: (x, p) => (p.c ? (x < 2 ? 100 : 140) : x < 4 ? 100 : 150), nom: 'consommation', pointille: true, nomEn: .7, nomDessous: true }],
            params: [{ id: 'c', nom: 'accès au crédit (0 = non, 1 = oui)', min: 0, max: 1, pas: 1, val: 1 }],
            reperes: [{ x: 2, y: 100, nom: 'annonce de la hausse' }, { x: 4, y: 150, nom: 'hausse du revenu', dessus: true }],
            lecture: ({ p }) => (p.c ? r`Le ménage <b>lisse</b> : sa consommation monte dès l'annonce<small>Il emprunte en attendant la hausse, puis rembourse : sa consommation reste un peu sous son nouveau revenu</small>` : r`Le ménage est <b>contraint par le crédit</b> : sa consommation suit son revenu<small>Il doit attendre que le revenu arrive pour ajuster son niveau de vie</small>`) } },
        { titre: 'La volonté défaillante',
          texte: r`<div class="regle"><b>Volonté défaillante :</b> incapacité à s'engager à des plans futurs bénéfiques.</div>
            <p>Un ménage <b>pourrait</b> lisser sa consommation mais ne le fait pas, et pourrait le regretter ensuite. Rien à voir avec le crédit : épargner n'engage que soi.</p>
            <p>Exemple du cours : un ménage apprend que son revenu va <b>baisser</b> (retraite, perte d'emploi). Le ménage qui lisse se met à épargner dès l'annonce. Le ménage qui manque de volonté ne réagit pas et garde sa consommation élevée jusqu'à la chute du revenu.</p>
            <p>Une expérience à Amsterdam l'illustre : la moitié des 200 salariés interrogés disaient qu'ils choisiraient des fruits plutôt que du chocolat la semaine suivante. Le jour venu, seuls 17 % ont pris des fruits.</p>
            <p class="note">Sur la diapositive, l'axe du temps indique « hausse du revenu » : c'est une étiquette recopiée de la figure précédente. Il s'agit bien d'une baisse.</p>`,
          visuel: { type: 'courbe', titre: "Annonce d'une baisse future du revenu", x: [0, 12], y: [80, 170], axes: ['temps', 'revenu, consommation'],
            courbes: [{ f: x => (x < 4 ? 150 : 100), nom: 'revenu', nomEn: .95, nomDessous: true }, { f: (x, p) => (p.v ? (x < 2 ? 150 : 110) : x < 4 ? 150 : 100), nom: 'consommation', pointille: true, nomEn: .7 }],
            params: [{ id: 'v', nom: 'volonté (0 = défaillante, 1 = tient son plan)', min: 0, max: 1, pas: 1, val: 1 }],
            reperes: [{ x: 2, y: 150, nom: 'annonce de la baisse', dessus: true }, { x: 4, y: 100, nom: 'baisse du revenu' }],
            lecture: ({ p }) => (p.v ? r`Le ménage <b>lisse</b> : il épargne dès l'annonce<small>Après la baisse, il vit sur son épargne : sa consommation reste au-dessus de son revenu</small>` : r`Le ménage <b>manque de volonté</b> : il ne réagit pas à l'annonce<small>Sa consommation reste élevée, puis chute d'un coup avec son revenu</small>`) } },
        { titre: 'La co-assurance limitée',
          texte: r`<p>La plupart des ménages n'ont pas de famille ou d'amis capables de les aider beaucoup et longtemps. Les allocations chômage jouent ce rôle, mais dans beaucoup de sociétés leur portée est très limitée.</p>
            <p><b>Quand la co-assurance fonctionne : l'Allemagne en 2009.</b> La demande s'effondre. Au lieu de licencier, on réduit les heures de travail, après une décision du gouvernement et des accords entre entreprises et salariés. Très peu d'Allemands perdent leur emploi et beaucoup gardent le même salaire. Résultat : la consommation se maintient et le chômage n'augmente pas.</p>
            <p class="note">C'est l'explication du point allemand de 2009 dans la loi d'Okun : le PIB chute, le chômage ne bouge presque pas.</p>` },
        { titre: "Du ménage à l'économie : le choc s'amplifie",
          texte: r`<p class="idee">Quand beaucoup de ménages ne peuvent pas lisser, un choc ne s'arrête pas à celui qui le subit.</p>
            <p>La plupart des données montrent qu'à cause de ces trois limites, une baisse de revenu provoque chez de nombreux ménages une baisse de consommation de même ampleur.</p>
            <p>C'est le point de départ du chapitre suivant : le processus du <b>multiplicateur</b>, puis la politique fiscale (les dépenses du gouvernement), qui peut aider à stabiliser l'économie.</p>`,
          visuel: { type: 'schema', forme: 'etapes', titre: 'Comment un choc se diffuse', items: [
            { nom: 'Un ménage perd son revenu', detail: "Par exemple, une personne perd son emploi." },
            { nom: 'Il ne peut pas lisser', detail: 'Contrainte de crédit, manque de volonté ou co-assurance limitée : sa consommation baisse autant que son revenu.' },
            { nom: 'Des entreprises vendent moins', detail: "Les biens de consommation qu'il achetait ne sont plus demandés." },
            { nom: "D'autres familles perdent du revenu", detail: 'Celles qui produisaient et vendaient ces biens. Le choc initial se diffuse et peut être amplifié.' },
          ] } },
        { titre: 'À toi',
          question: { enonce: r`Un ménage qui n'a aucun accès au crédit apprend qu'il touchera un héritage dans un an. Que fait sa consommation ?`, choix: [`Elle n'augmente que lorsque l'héritage est effectivement reçu`, `Elle augmente dès l'annonce`, `Elle baisse dès l'annonce, pour épargner`], bonne: 0,
            pourquoi: [r`Sans crédit, il ne peut pas dépenser à l'avance un revenu qu'il n'a pas encore : il doit attendre.`,
              r`C'est la réaction du ménage qui <b>peut emprunter</b> : il avance sa consommation grâce au crédit.`,
              r`On épargne avant une <b>baisse</b> annoncée du revenu, pas avant une hausse.`] } },
      ],
      formules: [
        { titre: 'Contraintes de crédit', quand: "Limites de la quantité empruntée, de la capacité d'emprunt. Le ménage contraint ne peut pas avancer sa consommation : elle suit son revenu.", mots: 'contrainte crédit emprunt limite lissage' },
        { titre: 'Volonté défaillante (manque de volonté)', quand: "Incapacité à s'engager à des plans futurs bénéfiques, entraînant des regrets par la suite. Le ménage pourrait épargner mais ne le fait pas. À distinguer de l'impatience, qui n'entraîne pas de regret.", mots: 'volonté défaillante manque regret épargne' },
        { titre: 'Co-assurance limitée', quand: "Ceux qui subissent une baisse de revenu ne peuvent pas compter sur un soutien adéquat d'autres plus favorisés.", mots: 'co-assurance limitée allocations' },
        { titre: 'Amplification du choc', quand: "Quand les ménages ne peuvent pas lisser, leur consommation baisse autant que leur revenu : le choc se diffuse aux familles qui produisaient ces biens. Le lissage a ses limites et peut amplifier le choc initial.", mots: 'amplifier choc multiplicateur diffusion' },
      ],
      cartes: [
        { recto: r`Quelles sont les trois limites du lissage ?`, verso: r`Les contraintes de crédit, la volonté défaillante et la co-assurance limitée.` },
        { recto: r`Qu'est-ce qu'une contrainte de crédit ?`, verso: r`Une limite à la quantité qu'un ménage peut emprunter.` },
        { recto: r`Annonce d'une hausse future du revenu : que fait le ménage contraint par le crédit ?`, verso: r`Rien avant que le revenu arrive. Le ménage non contraint, lui, augmente sa consommation dès l'annonce.` },
        { recto: r`Qu'est-ce que la volonté défaillante ?`, verso: r`L'incapacité à s'engager à des plans futurs bénéfiques : on pourrait lisser, on ne le fait pas, on le regrette.` },
        { recto: r`Annonce d'une baisse future du revenu : que fait le ménage qui manque de volonté ?`, verso: r`Il ne réagit pas : il garde une consommation élevée jusqu'à ce que son revenu baisse.` },
        { recto: r`Pourquoi les limites du lissage comptent-elles pour toute l'économie ?`, verso: r`La consommation baisse alors autant que le revenu, d'autres familles vendent moins : le choc initial se diffuse et s'amplifie.` },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'investissement', nom: "L'investissement, un jeu de coordination",
      etapes: [
        { titre: 'Les entreprises ne lissent pas',
          texte: r`<p class="idee">Les ménages lissent leur consommation. Les entreprises, elles, ne cherchent pas à lisser leur investissement.</p>
            <p>Elles ajustent leurs projets d'investissement aux chocs, temporaires comme permanents, pour <b>maximiser leurs profits</b>. Elles investissent quand elles voient des occasions de profit.</p>
            <p>Autre différence : on ne peut pas reporter ses repas, mais on peut reporter l'achat d'une machine. Résultat : par moments beaucoup de projets d'investissement, par moments très peu.</p>
            <div class="regle">Les décisions d'investissement dépendent des <b>anticipations de demande future</b>.</div>` },
        { titre: 'Cercle vertueux, cercle vicieux',
          texte: r`<p>Une entreprise dont les machines tournent à plein investit pour produire plus. On parle de forte <b>utilisation des capacités</b> de production.</p>
            <div class="regle">Demande forte → forte utilisation de capacité → investissement → demande accrue</div>
            <p>Clique sur les étapes du cercle vertueux du cours. Lu à l'envers, c'est le cercle vicieux : si les entreprises anticipent une demande faible, elles n'investissent pas et n'embauchent pas, la dépense baisse, et la demande est effectivement faible.</p>`,
          visuel: { type: 'schema', forme: 'etapes', titre: 'Le cercle vertueux (il se referme sur lui-même)', items: [
            { nom: 'Les entreprises investissent et embauchent', detail: "Elles anticipent une demande forte, donc elles augmentent leurs capacités." },
            { nom: 'Dépense plus élevée des entreprises et des travailleurs', detail: 'Les entreprises achètent des machines, les nouveaux salariés dépensent leur salaire.' },
            { nom: 'Forte demande pour les produits des entreprises', detail: 'La dépense des uns fait les ventes des autres.' },
            { nom: 'Forte utilisation des capacités de production et profits élevés', detail: "Les machines tournent à plein, les profits sont élevés : cela incite à investir encore. Retour à la première étape." },
          ] } },
        { titre: 'Le jeu de coordination',
          texte: r`<p>Le cours modélise la décision d'investir comme un jeu.</p>
            <ul><li><b>Acteurs :</b> deux entreprises, A et B.</li>
            <li><b>Actions :</b> Investir ou Ne pas investir.</li>
            <li><b>Information :</b> les décisions sont simultanées, aucune ne connaît le choix de l'autre.</li>
            <li><b>Objectif :</b> les profits de l'investissement.</li></ul>
            <p>Clique sur les quatre cases. Si A investit seule, elle paie de nouveaux équipements mais personne n'achète sa production en plus : elle perd de l'argent.</p>`,
          visuel: { type: 'schema', forme: 'matrice', titre: 'Profits de A et de B (figure 13.17)', axes: ['Choix de B : investit (à gauche), n’investit pas (à droite)', 'Choix de A : investit (en haut), n’investit pas (en bas)'], items: [
            { nom: 'A investit, B investit', detail: 'Profit de A : 100. Profit de B : 100. Le cercle vertueux. Équilibre de Nash.' },
            { nom: "A investit, B n'investit pas", detail: "Profit de A : −40 (une perte). Profit de B : 80. A a payé ses équipements, mais la demande n'a pas suivi." },
            { nom: "A n'investit pas, B investit", detail: 'Profit de A : 80. Profit de B : −40 (une perte). La situation inverse.' },
            { nom: "Aucune n'investit", detail: 'Profit de A : 10. Profit de B : 10. Le cercle vicieux. Équilibre de Nash aussi, mais pas Pareto-efficace.' },
          ] } },
        { titre: 'Trouver les équilibres',
          texte: r`<div class="regle"><b>Équilibre de Nash :</b> un ensemble de stratégies, une par joueur, tel que la stratégie de chaque joueur est la meilleure réponse aux stratégies choisies par tous les autres.</div>`,
          lignes: [
            [r`Si B investit : A gagne 100 en investissant, 80 sinon. Meilleure réponse de A : <b>investir</b>.`, r`100 > 80`],
            [r`Si B n'investit pas : A gagne $-40$ en investissant, 10 sinon. Meilleure réponse de A : <b>ne pas investir</b>.`, r`10 > -40`],
            [r`La meilleure réponse de A dépend de ce que fait B : A n'a pas de stratégie dominante. Le jeu est symétrique, donc B non plus.`, ''],
            [r`Deux équilibres de Nash : (Investir, Investir) et (Ne pas investir, Ne pas investir). Chacune fait de son mieux en imitant l'autre.`, ''],
            [r`L'équilibre où personne n'investit n'est pas Pareto-efficace : les deux gagneraient plus en investissant toutes les deux.`, r`100 > 10`],
          ] },
        { titre: 'La confiance des entreprises',
          texte: r`<div class="regle"><b>Jeu de coordination :</b> un jeu dans lequel il y a deux équilibres de Nash, dont l'un peut être Pareto-supérieur à l'autre.</div>
            <p>L'investissement choisi est une meilleure réponse au choix de l'autre. Pour passer du mauvais équilibre au bon, il faut que chaque entreprise croie que l'autre va investir.</p>
            <div class="regle">La <b>confiance des entreprises</b> coordonne les entreprises afin d'investir simultanément.</div>
            <p>Le pessimisme se confirme tout seul : si chacun pense que les autres n'investiront pas, personne n'investit. L'optimisme aussi.</p>
            <p>Le graphique du cours (zone euro, 1996-2012) le montre : l'indice de confiance des industries suit de près la croissance de la demande hors investissement ($C + G + X - M$) et celle de l'investissement. En 2009, la confiance et l'investissement plongent ensemble.</p>` },
        { titre: 'Qui est volatil, qui ne l\'est pas ?',
          texte: r`<p>L'avantage à coordonner l'investissement rend les cycles <b>auto-entretenus</b>. Les firmes répondent positivement à l'augmentation de la demande dans l'économie.</p>
            <div class="regle">L'investissement est donc <b>plus volatil que le PIB</b>.</div>
            <p>Les graphiques du cours (Royaume-Uni et États-Unis, 1956-2012) le confirment : les pics et les creux de l'investissement sont bien plus grands que ceux du PIB et de la consommation.</p>
            <p>Et les autres composantes du PIB ?</p>
            <ul><li>Les <b>dépenses gouvernementales</b> sont moins volatiles que l'investissement : elles ne dépendent pas de la confiance des entreprises.</li>
            <li>Les <b>exportations</b> dépendent de la demande des pays étrangers : elles fluctuent au rythme du cycle des marchés à l'export.</li></ul>`,
          visuel: { type: 'schema', forme: 'pyramide', titre: 'Du plus volatil au plus stable (pays riches)', items: [
            { nom: 'Investissement', detail: 'Plus volatil que le PIB : il dépend des anticipations de demande et de la confiance des entreprises.' },
            { nom: 'PIB', detail: "Il fluctue moins que l'investissement, et plus que la consommation." },
            { nom: 'Consommation', detail: "Moins volatile que le PIB dans les pays riches, grâce au lissage. C'est moins net dans les pays à revenu intermédiaire (Mexique, Afrique du Sud), peut-être parce que les contraintes de crédit y sont plus fortes." },
          ] } },
        { titre: 'À toi',
          question: { enonce: r`Dans le jeu du cours, A est persuadée que B n'investira pas. Que fait A ?`, choix: [`Elle n'investit pas : 10 vaut mieux que $-40$`, `Elle investit : 100 vaut mieux que 10`, `Elle investit : 80 vaut mieux que $-40$`], bonne: 0,
            pourquoi: [r`Si B n'investit pas, A gagne 10 en n'investissant pas et perd 40 en investissant. Le pessimisme de A se réalise.`,
              r`A ne gagne 100 que si B investit <b>aussi</b>. Or A pense que B n'investira pas.`,
              r`Tu as inversé les cases : face à une B qui n'investit pas, c'est A qui perd 40 si elle investit. Le 80 est le gain de celle qui n'investit pas quand l'autre investit.`] } },
      ],
      formules: [
        { titre: 'Investissement volatil', quand: "Les entreprises ne lissent pas : elles ajustent leurs projets d'investissement aux chocs pour maximiser leurs profits. Leurs décisions dépendent des anticipations de demande future. L'investissement est plus volatil que le PIB.", mots: 'investissement volatil anticipations demande' },
        { titre: 'Cercle vertueux', quand: 'Demande forte → forte utilisation de capacité → investissement → demande accrue. Le cercle vicieux est le même enchaînement en sens inverse.', mots: 'cercle vertueux vicieux utilisation capacités' },
        { titre: 'Jeu de coordination', quand: "Un jeu dans lequel il y a deux équilibres de Nash, dont l'un peut être Pareto-supérieur à l'autre. Ici : (Investir, Investir) à 100 chacune, et (Ne pas investir, Ne pas investir) à 10 chacune.", mots: 'jeu coordination Nash Pareto investir' },
        { titre: 'Confiance des entreprises', quand: "L'optimisme des entreprises sur les actions des autres. Elle les coordonne afin d'investir simultanément et rend les cycles auto-entretenus.", mots: 'confiance entreprises coordination optimisme' },
        { titre: 'Autres composantes', quand: "Dépenses gouvernementales : moins volatiles que l'investissement (elles ne dépendent pas de la confiance des entreprises). Exportations : elles suivent la demande des pays étrangers.", mots: 'dépenses publiques exportations volatilité' },
      ],
      cartes: [
        { recto: r`Les entreprises lissent-elles leur investissement ?`, verso: r`Non. Elles l'ajustent aux chocs pour maximiser leurs profits, selon leurs anticipations de demande future.` },
        { recto: r`Quel est le cercle vertueux de l'investissement ?`, verso: r`Demande forte → forte utilisation de capacité → investissement → demande accrue.` },
        { recto: r`Combien d'équilibres de Nash dans le jeu de l'investissement ?`, verso: r`Deux : les deux entreprises investissent (100, 100), ou aucune n'investit (10, 10).` },
        { recto: r`Y a-t-il une stratégie dominante dans ce jeu ?`, verso: r`Non. La meilleure réponse est de faire comme l'autre.` },
        { recto: r`À quoi sert la confiance des entreprises ?`, verso: r`À coordonner les entreprises pour qu'elles investissent simultanément.` },
        { recto: r`Classe par volatilité : consommation, PIB, investissement.`, verso: r`L'investissement est le plus volatil, puis le PIB, puis la consommation (dans les pays riches).` },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'inflation', nom: "L'inflation et sa mesure",
      etapes: [
        { titre: 'Un prix qui monte, est-ce de l\'inflation ?',
          texte: r`<p class="idee">Ta barre chocolatée passe de 0,50 € à 0,55 €. Est-ce de l'inflation ? Pas forcément : c'est peut-être seulement le chocolat qui devient plus cher par rapport au reste.</p>
            <div class="regle"><b>Inflation :</b> une augmentation du niveau général des prix dans l'économie. Mesurée habituellement sur un an.</div>
            <p>Pour savoir si <b>tous</b> les prix montent, on remplit un énorme panier avec tout ce que les ménages achètent, et on regarde combien coûte ce même panier un an plus tard.</p>
            <p><b>Déflation :</b> une baisse du niveau général des prix.</p>` },
        { titre: "L'inflation varie avec le cycle",
          texte: r`<p>Le prof résume : l'inflation est généralement <b>plus basse pendant les récessions</b>, quand le chômage est élevé.</p>
            <p>Ce que montrent les graphiques britanniques (1875-2014) :</p>
            <ul><li>années 1930 : chômage record et inflation très faible. Les prix ont même baissé pendant une grande partie de l'entre-deux-guerres ;</li>
            <li>années 1970 : inflation remarquablement élevée, avec un pic de près de 25 % par an en 1975, après le premier des deux chocs pétroliers (1973 et 1979).</li></ul>
            <p>Les tendances mondiales depuis 1960 :</p>
            <ul><li>des augmentations prononcées pendant les crises économiques ;</li>
            <li>une tendance générale à la baisse après les années 1970 ;</li>
            <li>une inflation généralement plus élevée dans les pays pauvres que dans les pays riches. Depuis 2000 : 6,0 % en moyenne en Afrique subsaharienne, 6,6 % en Asie du Sud, 2,2 % dans les pays riches de l'OCDE.</li></ul>
            <p class="note">La règle générale (récession, donc inflation basse) a des exceptions : après un choc pétrolier, crise et forte inflation vont ensemble.</p>` },
        { titre: "L'indice des prix à la consommation",
          texte: r`<div class="regle"><b>Indice des prix à la consommation (IPC) :</b> une mesure du niveau général des prix payés par les consommateurs pour acquérir des biens et services, incluant les taxes sur la consommation.</div>
            <ul><li>Il repose sur un <b>panier représentatif</b> de ce qu'achète un ménage ordinaire : nourriture, logement, habillement, transports, loisirs, santé.</li>
            <li>Chaque bien pèse selon sa part dans les dépenses du ménage.</li>
            <li>Ses variations reflètent le <b>« coût de la vie »</b>.</li>
            <li>La mesure la plus répandue de l'inflation est le <b>changement de l'IPC</b> sur un an.</li></ul>
            <p>Exemple : le panier coûtait 100 € l'an dernier, l'inflation est de 2,5 %. Il coûte maintenant $100 \times 1{,}025 = 102{,}50$ €.</p>
            <p class="note">Règle le taux d'inflation et fais glisser le point : tu lis le prix du panier année après année. Sous 0 %, c'est une déflation.</p>`,
          visuel: { type: 'suite', titre: 'Prix du panier', n: [0, 10], y: [0, 280], axes: ['années', 'prix du panier (€)'], choisi: 1,
            u: (n, p) => 100 * (1 + p.i / 100) ** n,
            params: [{ id: 'i', nom: "taux d'inflation", min: -3, max: 10, pas: .5, val: 2.5, unite: ' %' }],
            lecture: ({ n, u, p }) => r`Année ${n} : le panier coûte ${nb(u, 2)} €<small>${p.i < 0 ? 'Les prix baissent : déflation' : p.i === 0 ? 'Les prix sont stables' : 'Les prix montent chaque année de ' + nb(p.i, 1) + ' %'}</small>` } },
        { titre: 'Le déflateur du PIB',
          texte: r`<div class="regle"><b>Déflateur du PIB :</b> une mesure du niveau des prix de la production réalisée sur le territoire national. Il correspond au ratio du PIB nominal (ou en prix courants) sur le PIB réel (ou en prix constants).</div>
            <div class="regle">$$\text{déflateur du PIB} = \dfrac{\text{PIB nominal}}{\text{PIB réel}}$$</div>
            <ul><li><b>PIB nominal :</b> la production évaluée aux prix de l'année en cours. Il monte quand on produit plus, mais aussi quand les prix montent.</li>
            <li><b>PIB réel :</b> la même production évaluée à prix constants. Il ne monte que si on produit plus.</li></ul>
            <p>Le déflateur suit les prix de toutes les composantes du PIB ($C$, $I$, $G$, $X - M$). Il sert à transformer un PIB nominal en PIB réel, donc à comparer le PIB de différentes années et de différents pays.</p>`,
          lignes: [
            [r`Exemple avec des chiffres inventés (il n'est pas dans le cours) : le PIB nominal vaut 220 et le PIB réel 200.`, r`\dfrac{220}{200} = 1{,}1`],
            [r`Lecture : les prix de la production sont 10 % plus élevés que ceux de l'année de référence.`, ''],
            [r`Dans l'autre sens : on retrouve le PIB réel en divisant le PIB nominal par le déflateur.`, r`\dfrac{220}{1{,}1} = 200`],
          ] },
        { titre: 'IPC ou déflateur du PIB ?',
          texte: r`<p>Les deux sont des indices de prix, mais ils ne regardent pas les mêmes biens. L'IPC regarde ce que les ménages <b>consomment</b>. Le déflateur regarde ce que le pays <b>produit</b>.</p>
            <p>Conséquence : si le prix du pétrole importé flambe, l'IPC le ressent directement (le carburant est dans le panier), alors que le déflateur du PIB exclut les importations.</p>`,
          visuel: { type: 'schema', forme: 'colonnes', items: [
            { nom: 'IPC', points: ['Prix payés par les consommateurs', 'Panier représentatif de biens de consommation', 'Inclut les produits importés consommés par les ménages', 'Exclut les produits exportés', 'Inclut les taxes sur la consommation'] },
            { nom: 'Déflateur du PIB', points: ['Prix de toute la production domestique', 'Suit les composantes du PIB : C, I, G, X − M', 'Inclut les exportations', 'Exclut les importations', 'Égal à PIB nominal / PIB réel'] },
          ] } },
        { titre: 'Les confusions classiques',
          texte: r`<div class="piege"><b>Piège.</b> Une inflation qui <b>baisse</b> n'est pas une baisse des prix. Si l'inflation passe de 5 % à 2 %, les prix continuent de monter, seulement moins vite. Les prix ne baissent que si l'inflation est <b>négative</b> : c'est la déflation.</div>
            <div class="piege"><b>Piège.</b> Niveau des prix et inflation sont deux choses. L'IPC et le déflateur mesurent un <b>niveau</b> de prix. L'inflation est le <b>taux de variation</b> de ce niveau.</div>
            <div class="piege"><b>Piège.</b> <b>Nominal</b> et <b>réel</b>. Un PIB nominal qui augmente de 5 % avec des prix qui augmentent de 5 % : la production n'a pas bougé.</div>` },
        { titre: 'À toi',
          question: { enonce: r`Le PIB nominal d'un pays vaut 330 et son PIB réel 300. Que vaut le déflateur du PIB ?`, choix: ['$1{,}1$', '$0{,}91$', '$30$'], bonne: 0,
            pourquoi: [r`Déflateur = PIB nominal / PIB réel = $330 / 300 = 1{,}1$.`,
              r`Tu as divisé dans le mauvais sens : $300 / 330 \approx 0{,}91$. Le nominal va au numérateur.`,
              r`Tu as fait une soustraction. Le déflateur est un <b>ratio</b>, pas une différence.`] } },
      ],
      formules: [
        { titre: 'Inflation', quand: 'Une augmentation du niveau général des prix dans l\'économie, mesurée habituellement sur un an. Généralement plus basse pendant les récessions (chômage élevé). Déflation : une baisse du niveau général des prix.', mots: 'inflation déflation prix niveau général' },
        { titre: 'Indice des prix à la consommation (IPC)', quand: 'Une mesure du niveau général des prix payés par les consommateurs pour acquérir des biens et services, incluant les taxes sur la consommation. Panier représentatif, « coût de la vie ». Inflation = changement de l\'IPC.', mots: 'IPC indice prix consommation panier coût vie' },
        { titre: "Tendances de l'inflation", quand: "Des augmentations prononcées pendant les crises économiques. Une tendance générale à la baisse après les années 1970. Une inflation généralement plus élevée dans les pays pauvres que dans les pays riches.", mots: 'inflation tendances crises 1970 pays pauvres riches' },
        { tex: r`\text{déflateur du PIB} = \dfrac{\text{PIB nominal}}{\text{PIB réel}}`, quand: 'Mesure du niveau des prix de la production domestique (C, I, G, X − M). Sert à passer du PIB nominal au PIB réel, donc à comparer le PIB de différentes années et de différents pays.', mots: 'déflateur PIB nominal réel prix comparer' },
        { tex: r`\text{prix}_{\text{après}} = \text{prix}_{\text{avant}} \times \left(1 + \dfrac{\text{taux d'inflation en \%}}{100}\right)`, quand: "Calculer le nouveau prix du panier. Exemple : 100 € et 2,5 % d'inflation donnent 102,50 €.", mots: 'inflation calcul prix panier taux' },
        { titre: 'IPC et déflateur : la différence', quand: "L'IPC suit les biens consommés par les ménages (importations incluses, exportations exclues). Le déflateur suit les biens produits dans le pays (exportations incluses, importations exclues).", mots: 'IPC déflateur différence importations exportations' },
      ],
      cartes: [
        { recto: r`Qu'est-ce que l'inflation ?`, verso: r`Une augmentation du niveau général des prix dans l'économie.` },
        { recto: r`Qu'est-ce que la déflation ?`, verso: r`Une baisse du niveau général des prix.` },
        { recto: r`Que mesure l'IPC ?`, verso: r`Le niveau général des prix payés par les consommateurs, taxes sur la consommation comprises, à partir d'un panier représentatif.` },
        { recto: r`Formule du déflateur du PIB ?`, verso: r`$\dfrac{\text{PIB nominal}}{\text{PIB réel}}$` },
        { recto: r`Les importations : dans l'IPC ou dans le déflateur du PIB ?`, verso: r`Dans l'IPC (si les ménages les consomment). Le déflateur du PIB les exclut et inclut les exportations.` },
        { recto: r`Trois tendances de l'inflation mondiale ?`, verso: r`Des pics pendant les crises économiques, une baisse générale après les années 1970, un niveau plus élevé dans les pays pauvres que dans les pays riches.` },
      ],
    },
  ],
  questions: [
    /* ---------- Cycle économique et récession ---------- */
    { id: 'cy1', notion: 'cycle', enonce: r`Le cycle économique désigne :`, choix: ['l\'alternance de périodes de croissance rapide et de croissance lente, voire négative', 'la croissance régulière du PIB sur le long terme', 'la hausse continue du niveau général des prix'], bonne: 0,
      pourquoi: [r`L'économie va d'une expansion à une récession, puis connaît de nouveau une expansion.`, r`C'est la tendance de long terme. Le cycle, ce sont justement les écarts autour de cette tendance.`, r`C'est l'inflation. Le cycle concerne la croissance de la production.`] },
    { id: 'cy2', notion: 'cycle', enonce: r`Selon la définition du NBER, une récession est :`, choix: ['une période de déclin de la production, qui prend fin quand l\'économie recommence à croître', 'une période où le taux de chômage dépasse son niveau moyen', 'une période où la croissance ralentit tout en restant positive'], bonne: 0,
      pourquoi: [r`Pour le NBER, c'est la baisse de la production qui fait la récession.`, r`La définition porte sur la production, pas sur le chômage, même si les deux bougent ensemble.`, r`Une croissance plus lente mais positive n'est pas un déclin : la production augmente encore.`] },
    { id: 'cy3', notion: 'cycle', enonce: r`La production d'un pays augmente de nouveau, mais reste inférieure à son niveau normal. Ce pays est-il en récession ?`, choix: ['Oui selon la définition alternative, non selon celle du NBER', 'Oui selon les deux définitions', 'Non selon les deux définitions'], bonne: 0,
      pourquoi: [r`Pour le NBER la récession finit dès que la production remonte. Pour la définition alternative elle dure tant que la production est sous son niveau normal.`, r`Pour le NBER, une production qui augmente n'est plus en récession.`, r`La définition alternative regarde le niveau : sous le niveau normal, c'est encore une récession, même en croissance.`] },
    { id: 'cy4', notion: 'cycle', enonce: r`Quel est le problème pratique de la définition « la production est sous son niveau normal » ?`, choix: ['Le niveau « normal » de production est une affaire de jugement', 'Elle déclare la récession terminée dès que la production remonte', 'Elle ne s\'applique qu\'aux économies agraires'], bonne: 0,
      pourquoi: [r`La production normale (ou potentielle) n'est pas observée : il faut l'estimer, et les avis divergent.`, r`C'est la définition du NBER qui fait cela. Avec la définition alternative, la récession dure jusqu'à ce que la production retrouve son niveau normal.`, r`Elle s'applique à toute économie. Sa difficulté est ailleurs : définir ce qui est « normal ».`] },
    { id: 'cy5', notion: 'cycle', enonce: r`Le taux de croissance du PIB passe de 3 % à 1 %. Que fait la production ?`, choix: ['Elle continue d\'augmenter, mais moins vite', 'Elle baisse de 2 %', 'Elle baisse de 1 %'], bonne: 0,
      pourquoi: [r`Un taux de croissance positif signifie que la production augmente. Elle augmente de 1 % au lieu de 3 %.`, r`Tu as confondu la baisse du <b>taux de croissance</b> (2 points) avec une baisse de la <b>production</b>.`, r`1 % est le taux de croissance, et il est positif : la production monte de 1 %.`] },
    { id: 'cy6', notion: 'cycle', enonce: r`D'après le cours, que fait en général le chômage pendant une récession ?`, choix: ['Il augmente', 'Il baisse', 'Il reste stable, car il ne dépend pas de la production'], bonne: 0,
      pourquoi: [r`La production décroît, les entreprises ont besoin de moins de travail : le chômage augmente.`, r`C'est pendant les expansions que le chômage baisse.`, r`Le cycle économique a des effets sur le marché du travail : production et chômage sont liés.`] },
    { id: 'cy7', notion: 'cycle', enonce: r`Au Royaume-Uni, depuis 1875, le taux de chômage a atteint son niveau le plus élevé :`, choix: ['pendant la Grande Dépression', 'pendant la Seconde Guerre mondiale', 'juste après la crise financière de 2008'], bonne: 0,
      pourquoi: [r`C'est le pic historique du chômage britannique.`, r`Au contraire : le chômage est resté particulièrement faible pendant les deux guerres mondiales.`, r`Le chômage a monté après 2008, mais bien moins que pendant la Grande Dépression.`] },
    { id: 'cy8', notion: 'cycle', enonce: r`Que montre l'étude de Clark et Oswald sur le chômage et le bonheur ?`, choix: ['Perdre son emploi réduit le bien-être bien plus que la seule perte de salaire', 'Perdre son emploi réduit le bien-être exactement à hauteur du salaire perdu', 'Le chômage réduit le revenu, mais pas le bien-être déclaré'], bonne: 0,
      pourquoi: [r`Il faudrait 15 000 £ par mois pour compenser, alors que le salaire perdu était de 2 000 £ par mois en moyenne.`, r`La compensation nécessaire est bien supérieure au salaire perdu : le chômage touche aussi l'estime de soi.`, r`Le chômage est l'un des événements les plus stressants d'une vie.`] },
    { id: 'cy9', notion: 'cycle', ouverte: true, enonce: r`Définissez le cycle économique, puis donnez les deux définitions d'une récession.`,
      modele: r`Le cycle économique est l'alternance de périodes de croissance rapide et de croissance lente, voire négative : l'économie passe d'une expansion à une récession, puis de nouveau à une expansion. Selon le NBER, une récession est une période où la production baisse ; elle se termine quand l'économie recommence à croître. Selon la définition alternative, c'est une période où la production est inférieure à son niveau normal (potentiel), même si elle augmente ; elle ne se termine que lorsque la production retrouve ce niveau. Cette seconde définition pose un problème : le niveau « normal » est subjectif.`,
      attendu: [r`Le cycle : <b>alternance</b> de phases de croissance positive (expansion) et négative ou faible (récession).`, r`Définition du NBER : la production <b>décroît</b>.`, r`Définition alternative : la production est <b>sous son niveau normal</b> (potentiel), même en croissance.`, r`La limite de la seconde : le niveau normal est une affaire de jugement.`] },
    { id: 'cy10', notion: 'cycle', ouverte: true, enonce: r`Expliquez pourquoi une récession réduit le bien-être de la population.`,
      modele: r`Le cycle économique a des effets sur le marché du travail. Quand la production décroît, les entreprises ont besoin de moins de travailleurs et le chômage augmente. Or le chômage est une source majeure de mal-être : c'est l'un des événements les plus stressants d'une vie. La perte de bien-être dépasse largement la perte de salaire, car le chômage réduit l'estime de soi. On résume : la production décroît, le chômage augmente, le bien-être baisse.`,
      attendu: [r`La chaîne : baisse de la production → hausse du chômage → baisse du bien-être.`, r`Le lien entre production et emploi : moins de production, moins de travail demandé.`, r`Le coût du chômage dépasse la perte de revenu (stress, estime de soi).`] },

    /* ---------- Loi d'Okun ---------- */
    { id: 'ok1', notion: 'okun', enonce: r`La loi d'Okun met en relation :`, choix: ['le taux de croissance du PIB et la variation du taux de chômage', 'le taux d\'inflation et le taux de chômage', 'le niveau du PIB et le niveau général des prix'], bonne: 0,
      pourquoi: [r`Croissance du PIB réel sur l'axe horizontal, variation du taux de chômage sur l'axe vertical.`, r`La loi d'Okun ne parle pas d'inflation : elle relie production et chômage.`, r`Elle ne porte ni sur le niveau du PIB ni sur les prix, mais sur la croissance du PIB et le chômage.`] },
    { id: 'ok2', notion: 'okun', enonce: r`Dans la loi d'Okun, la relation entre la croissance du PIB et la variation du taux de chômage est :`, choix: ['négative : plus la croissance est forte, plus le chômage tend à baisser', 'positive : plus la croissance est forte, plus le chômage tend à monter', 'nulle : le chômage ne dépend pas de la croissance'], bonne: 0,
      pourquoi: [r`La droite de régression descend dans chacun des six pays du cours.`, r`Sens inversé : une économie qui produit plus a besoin de plus de travailleurs.`, r`La relation est stable et prononcée dans la plupart des économies depuis la Seconde Guerre mondiale.`] },
    { id: 'ok3', notion: 'okun', enonce: r`Un coefficient d'Okun de $-0{,}4$ signifie qu'une baisse de la production de 1 % est associée à :`, choix: ['une hausse du taux de chômage de 0,4 point de pourcentage', 'une baisse du taux de chômage de 0,4 point de pourcentage', 'une hausse du taux de chômage de 4 points de pourcentage'], bonne: 0,
      pourquoi: [r`$(-0{,}4) \times (-1) = +0{,}4$ : la production recule, le chômage monte de 0,4 point.`, r`Le signe est inversé : quand la production baisse, le chômage monte.`, r`Erreur de virgule : $0{,}4 \times 1 = 0{,}4$, pas 4.`] },
    { id: 'ok4', notion: 'okun', gen: () => {
      const a = tirer([0.5, 1]), b = tirer([-0.2, -0.3, -0.4, -0.5]), g = tirer([-4, -3, -2, 2, 3, 4, 5]);
      const bon = arr(a + b * g), e1 = arr(a - b * g), e2 = arr(b * g);
      return { enonce: r`Dans un pays, la droite d'Okun estimée est $\Delta u = ${fr(a)} - ${fr(-b)} \times g$, où $g$ est la croissance du PIB en % et $\Delta u$ la variation du taux de chômage en points. Le PIB ${g > 0 ? 'augmente' : 'baisse'} de ${Math.abs(g)} %. Quelle variation du taux de chômage la droite prédit-elle ?`,
        choix: [pts(bon), pts(e1), pts(e2)], bonne: 0,
        pourquoi: [r`$${fr(a)} + (${fr(b)}) \times (${g}) = ${fr(bon)}$.`,
          r`Erreur de signe sur le coefficient : il est négatif, donc une croissance positive fait baisser le chômage et une croissance négative le fait monter.`,
          r`Tu as oublié l'ordonnée à l'origine $${fr(a)}$ : il faut l'ajouter au produit.`],
        correction: [[r`On remplace $g$ par $${g}$ dans la formule.`, r`\Delta u = ${fr(a)} + (${fr(b)}) \times (${g})`],
          [r`On calcule le produit${g < 0 ? ' : moins par moins donne plus' : ''}.`, r`(${fr(b)}) \times (${g}) = ${fr(arr(b * g))}`],
          [r`On ajoute l'ordonnée à l'origine.`, r`\Delta u = ${fr(a)} ${b * g < 0 ? '-' : '+'} ${fr(Math.abs(arr(b * g)))} = ${fr(bon)}`]] };
    } },
    { id: 'ok5', notion: 'okun', enonce: r`Pour les États-Unis, la droite d'Okun est environ $\Delta u = 1{,}08 - 0{,}37 \times g$. Que prédit-elle si la croissance $g$ est nulle ?`, choix: ['Le taux de chômage augmente d\'environ 1,08 point', 'Le taux de chômage reste stable', 'Le taux de chômage baisse de 0,37 point'], bonne: 0,
      pourquoi: [r`Avec $g = 0$, il reste l'ordonnée à l'origine : $\Delta u = 1{,}08$.`, r`Croissance nulle ne veut pas dire chômage stable : la droite ne passe pas par l'origine.`, r`$-0{,}37$ est la pente. Elle est multipliée par $g = 0$ et disparaît.`],
      correction: [[r`On remplace $g$ par 0.`, r`\Delta u = 1{,}08 - 0{,}37 \times 0 = 1{,}08`]] },
    { id: 'ok6', notion: 'okun', enonce: r`Le $R^2$ de la droite d'Okun vaut 0,60 pour les États-Unis et 0,20 pour l'Allemagne. Cela signifie que :`, choix: ['la droite décrit mieux les données américaines que les données allemandes', 'le chômage réagit trois fois plus à la croissance aux États-Unis', 'la croissance est trois fois plus forte aux États-Unis'], bonne: 0,
      pourquoi: [r`Le $R^2$ mesure la proximité des points avec la droite : 1 pour un ajustement parfait, 0 pour aucune relation.`, r`La force de la réaction est le <b>coefficient</b> (la pente), pas le $R^2$.`, r`Le $R^2$ ne dit rien du niveau de la croissance.`] },
    { id: 'ok7', notion: 'okun', enonce: r`En 2009, le PIB allemand chute de 5,7 %. La loi d'Okun prédit une hausse du chômage de 1,50 point, mais le chômage ne bouge presque pas. Pourquoi ?`, choix: ['Les heures de travail ont été réduites au lieu de licencier', 'Le coefficient d\'Okun de l\'Allemagne est positif', 'La production allemande n\'a en réalité pas baissé'], bonne: 0,
      pourquoi: [r`Décision du gouvernement et accords entre entreprises et salariés : les emplois ont été protégés. La loi d'Okun est une régularité moyenne, pas une certitude.`, r`Il est négatif ($-0{,}19$), comme dans les autres pays.`, r`Elle a connu sa pire contraction depuis 50 ans.`] },
    { id: 'ok8', notion: 'okun', enonce: r`Le taux de chômage d'un pays passe de 5 % à 7 %. Il a augmenté de :`, choix: ['2 points de pourcentage', '2 %', '7 points de pourcentage'], bonne: 0,
      pourquoi: [r`L'écart entre deux taux se compte en points de pourcentage : $7 - 5 = 2$.`, r`En pourcentage, passer de 5 à 7 est une hausse de 40 %. L'écart de 2 se dit « 2 points de pourcentage ».`, r`7 % est le niveau d'arrivée, pas la variation.`] },
    { id: 'ok9', notion: 'okun', enonce: r`Le coefficient d'Okun des États-Unis est $-0{,}37$. Un décideur peut-il être sûr qu'une hausse de 1 % du PIB l'an prochain fera baisser le chômage de 0,37 point ?`, choix: ['Non : c\'est une moyenne observée dans le passé', 'Oui : c\'est une loi, elle se vérifie chaque année', 'Oui, dès que le $R^2$ dépasse 0,5'], bonne: 0,
      pourquoi: [r`La droite est le meilleur ajustement des années passées. Les points réels s'en écartent, comme en 2009.`, r`C'est une régularité empirique, pas une loi physique.`, r`Même avec un $R^2$ de 0,60, les points ne sont pas tous sur la droite.`] },
    { id: 'ok12', notion: 'okun', enonce: r`Sur sa diapositive, le prof écrit que les changements du taux de croissance du PIB et le taux de chômage sont :`, choix: ['négativement corrélés', 'positivement corrélés', 'sans lien l\'un avec l\'autre'], bonne: 0,
      pourquoi: [r`C'est la phrase en gras de la diapositive. Le manuel dit la même chose avec d'autres mots : le taux de croissance du PIB est négativement corrélé avec les changements du taux de chômage.`, r`Sens inversé : quand la production décroît, le chômage augmente.`, r`Le prof parle au contraire d'une relation « stable et prononcée » entre chômage et croissance du PIB.`] },
    { id: 'ok13', notion: 'okun', enonce: r`Sur la diapositive du prof, le coefficient d'Okun est présenté comme :`, choix: ['le degré de corrélation entre chômage et croissance du PIB', 'le taux de chômage d\'un pays quand sa croissance est nulle', 'le taux de croissance moyen du PIB sur la période étudiée'], bonne: 0,
      pourquoi: [r`« Coefficient d'Okun = degré de corrélation ». Le manuel précise : c'est la variation du taux de chômage, en points de pourcentage, associée à une variation de 1 % du PIB (la pente de la droite).`, r`Le coefficient ne donne pas un niveau de chômage. Et quand la croissance est nulle, la droite donne l'ordonnée à l'origine, qui est une <b>variation</b> du chômage.`, r`Le coefficient relie deux grandeurs, la croissance et le chômage. Ce n'est pas une moyenne de la croissance.`] },
    { id: 'ok10', notion: 'okun', ouverte: true, enonce: r`Énoncez la loi d'Okun et définissez le coefficient d'Okun.`,
      modele: r`La loi d'Okun est une relation stable et prononcée entre chômage et croissance du PIB. C'est la régularité empirique selon laquelle le taux de croissance du PIB est négativement corrélé avec les changements du taux de chômage : quand la croissance est forte, le chômage tend à baisser, et quand la production recule, il augmente. Le coefficient d'Okun mesure le degré de cette relation : c'est la variation du taux de chômage, en points de pourcentage, associée à une variation de 1 % du PIB. Par exemple, un coefficient de −0,4 signifie qu'une baisse de 1 % de la production est associée à une hausse de 0,4 point du taux de chômage. C'est une relation moyenne tirée des données, pas une certitude.`,
      attendu: [r`Les deux variables : <b>croissance du PIB</b> et <b>chômage</b> (plus précisément la variation du taux de chômage). Relation <b>stable et prononcée</b>.`, r`Le sens : corrélation <b>négative</b>.`, r`Le coefficient : le « degré de corrélation » du prof, c'est-à-dire la variation du chômage en points de pourcentage pour 1 % de PIB (la pente de la droite).`, r`Un exemple chiffré ou la mention du caractère empirique (moyenne, pas certitude).`] },
    { id: 'ok11', notion: 'okun', ouverte: true, enonce: r`Dans un pays, la droite d'Okun estimée est $\Delta u = 1 - 0{,}4 \times g$, où $g$ est la croissance du PIB en %. Que prédit-elle pour une baisse du PIB de 3 % ? Peut-on être certain de cette prédiction ?`,
      modele: r`On remplace $g$ par $-3$ : $\Delta u = 1 - 0{,}4 \times (-3) = 1 + 1{,}2 = 2{,}2$. La droite prédit une hausse du taux de chômage de 2,2 points de pourcentage. Cette prédiction n'est pas certaine : la loi d'Okun est une relation moyenne estimée sur le passé, et les années réelles s'écartent de la droite. En 2009, le chômage allemand n'a presque pas bougé malgré une chute du PIB de 5,7 %, parce que les heures de travail ont été réduites au lieu de licencier.`,
      attendu: [r`Le calcul : $1 - 0{,}4 \times (-3) = 2{,}2$.`, r`L'unité : une <b>hausse</b> de 2,2 <b>points de pourcentage</b>.`, r`La réserve : relation empirique moyenne, pas une certitude (exemple de l'Allemagne en 2009 bienvenu).`] },

    /* ---------- Mesurer le PIB ---------- */
    { id: 'me1', notion: 'mesure', enonce: r`Quelles sont les trois façons équivalentes de mesurer le PIB ?`, choix: ['La dépense, la production et le revenu', 'La consommation, l\'épargne et l\'investissement', 'Les salaires, les profits et les impôts'], bonne: 0,
      pourquoi: [r`Dépense totale sur les produits domestiques, production domestique totale (valeur ajoutée), revenu domestique total.`, r`Consommation et investissement sont des composantes de la dépense. L'épargne n'est pas une mesure du PIB.`, r`Ce sont trois morceaux de la seule approche par le revenu.`] },
    { id: 'me2', notion: 'mesure', enonce: r`Pourquoi la dépense, la production et le revenu donnent-ils le même PIB ?`, choix: ['Toute dépense pour un bien produit est un revenu pour celui qui le vend', 'Parce que l\'État corrige les comptes pour les faire coïncider', 'Parce que les ménages dépensent toujours tout leur revenu'], bonne: 0,
      pourquoi: [r`C'est le même flux, mesuré à trois endroits du circuit économique.`, r`L'équivalence vient de la logique du circuit, pas d'une correction.`, r`L'équivalence ne suppose rien sur l'épargne des ménages : elle tient au fait qu'un achat est toujours une vente.`] },
    { id: 'me3', notion: 'mesure', enonce: r`Une économie produit des chemises. Le coton brut est vendu 50, le tissu 80, les chemises 100 aux consommateurs. Quel est le PIB ?`, choix: ['100', '230', '180'], bonne: 0,
      pourquoi: [r`Le PIB est la valeur de la production finale : 100. On le retrouve en valeurs ajoutées : $50 + 30 + 20$.`, r`Tu as additionné toutes les ventes : le coton est compté trois fois et le tissu deux fois.`, r`Tu as additionné le tissu et les chemises : le tissu est compté deux fois.`],
      correction: [[r`Valeur ajoutée du coton : il n'achète aucun intrant.`, r`50`], [r`Valeur ajoutée du tissu.`, r`80 - 50 = 30`], [r`Valeur ajoutée de la chemise.`, r`100 - 80 = 20`], [r`PIB = somme des valeurs ajoutées = dépense finale.`, r`50 + 30 + 20 = 100`]] },
    { id: 'me4', notion: 'mesure', enonce: r`Dans cette même économie (coton 50, tissu 80, chemises 100), quelle est la valeur ajoutée de l'industrie du tissu ?`, choix: ['30', '80', '50'], bonne: 0,
      pourquoi: [r`Production moins biens intermédiaires : $80 - 50 = 30$.`, r`80 est la valeur de sa production. Il faut retirer le coton acheté.`, r`50 est le coton qu'elle achète : c'est la valeur ajoutée de l'industrie du coton.`] },
    { id: 'me5', notion: 'mesure', gen: () => {
      const a = tirer([20, 30, 40, 50]), b = a + tirer([20, 30]), c = b + tirer([10, 20, 40]);
      return { enonce: r`Un agriculteur vend son blé ${a} euros à un meunier. Le meunier vend sa farine ${b} euros à un boulanger. Le boulanger vend son pain ${c} euros aux consommateurs. Il n'y a aucun autre intrant. Quelle est la contribution de cette filière au PIB ?`,
        choix: [`${c} euros`, `${a + b + c} euros`, `${c - b} euros`], bonne: 0,
        pourquoi: [r`Le PIB compte la production finale : le pain, ${c} euros. C'est aussi la somme des valeurs ajoutées.`,
          r`Additionner les trois ventes compte le blé trois fois et la farine deux fois : c'est le double comptage.`,
          r`C'est la valeur ajoutée du seul boulanger. Il faut y ajouter celles de l'agriculteur et du meunier.`],
        correction: [[r`Valeur ajoutée de l'agriculteur (aucun intrant).`, `${a}`], [r`Valeur ajoutée du meunier.`, `${b} - ${a} = ${b - a}`], [r`Valeur ajoutée du boulanger.`, `${c} - ${b} = ${c - b}`], [r`Somme des valeurs ajoutées = valeur du pain.`, `${a} + ${b - a} + ${c - b} = ${c}`]] };
    } },
    { id: 'me6', notion: 'mesure', enonce: r`Pourquoi exclut-on les biens intermédiaires du calcul du PIB ?`, choix: ['Pour éviter un double comptage', 'Parce qu\'ils ne sont pas vendus', 'Parce qu\'ils sont toujours importés'], bonne: 0,
      pourquoi: [r`Leur valeur est déjà contenue dans le prix du bien final.`, r`Ils sont bien vendus, d'une entreprise à une autre.`, r`Ils peuvent être produits dans le pays, comme le coton de l'exemple.`] },
    { id: 'me7', notion: 'mesure', enonce: r`Un ménage français achète un téléviseur entièrement produit en Corée du Sud. Pour la France, cet achat :`, choix: ['est une importation : il n\'entre pas dans le PIB français', 'augmente le PIB français, car la dépense a lieu en France', 'est une exportation française'], bonne: 0,
      pourquoi: [r`Le PIB mesure la production domestique. Le téléviseur a été produit ailleurs : il compte dans le PIB coréen.`, r`Ce n'est pas le lieu de la dépense qui compte, mais le lieu de la production.`, r`Une exportation est un bien produit en France et vendu à l'étranger. Ici c'est l'inverse.`] },
    { id: 'me8', notion: 'mesure', enonce: r`Les services publics ne sont pas vendus sur un marché. Comment mesure-t-on la valeur ajoutée de l'État ?`, choix: ['Par son coût de production', 'Par le prix de services privés équivalents', 'Par le montant des transferts versés aux ménages'], bonne: 0,
      pourquoi: [r`On suppose que le coût de production reflète la valeur ajoutée.`, r`Ce n'est pas la convention retenue : on prend ce que la production coûte à l'État.`, r`Les transferts ne sont pas une production : ce sont des paiements aux ménages.`] },
    { id: 'me9', notion: 'mesure', enonce: r`Dans le modèle du circuit économique, la valeur ajoutée des entreprises est égale :`, choix: ['aux revenus reçus en salaires et en profits', 'aux seuls profits des entreprises', 'aux impôts payés par les ménages'], bonne: 0,
      pourquoi: [r`Valeur ajoutée des entreprises = revenus : ce que la production rapporte en salaires et en profits.`, r`Il manque les salaires, qui sont aussi un revenu tiré de la production.`, r`Dans le circuit simple du cours, il n'y a que des ménages et des entreprises.`] },
    { id: 'me12', notion: 'mesure', enonce: r`La comptabilité nationale est :`, choix: ['le système utilisé pour mesurer la production totale et les dépenses dans un pays', 'le budget annuel voté par l\'État', 'l\'indice qui mesure le niveau général des prix à la consommation'], bonne: 0,
      pourquoi: [r`C'est la définition du cours. Elle permet de mesurer le PIB de trois façons équivalentes : dépense, production, revenu.`, r`Le budget ne concerne que les recettes et les dépenses de l'État. La comptabilité nationale mesure toute l'économie.`, r`C'est l'IPC, qui mesure des prix et non la production.`] },
    { id: 'me10', notion: 'mesure', ouverte: true, enonce: r`Citez les trois façons de mesurer le PIB et expliquez pourquoi elles sont équivalentes.`,
      modele: r`On peut mesurer le PIB par la dépense (dépense totale pour acquérir les produits de l'économie domestique), par la production (production domestique totale, mesurée par la valeur ajoutée) ou par le revenu (somme des revenus tirés de cette production : salaires, profits). Elles sont équivalentes parce que toute dépense pour un bien ou un service, qui a forcément été produit, est un revenu pour celui qui l'a vendu. Le modèle du circuit économique illustre cette équivalence : c'est un même flux qui circule entre ménages et entreprises, mesuré à trois endroits.`,
      attendu: [r`Les trois approches : <b>dépense</b>, <b>production</b> (valeur ajoutée), <b>revenu</b>.`, r`L'argument : une dépense est toujours le revenu de quelqu'un, pour un bien qui a été produit.`, r`La référence au <b>circuit économique</b> (flux circulaire).`] },
    { id: 'me11', notion: 'mesure', ouverte: true, enonce: r`Comment la comptabilité nationale traite-t-elle les exportations, les importations et l'État dans le calcul du PIB ?`,
      modele: r`Le PIB mesure la production domestique. On inclut donc les exportations, produites dans le pays et achetées à l'étranger, et on exclut les importations, produites à l'étranger. Ainsi le PIB reflète la valeur ajoutée, le revenu et la dépense liés à la production du pays. L'État est traité comme un autre producteur : les ménages « achètent » les services publics avec leurs impôts. Comme ces services ne sont pas vendus sur un marché, on suppose que leur valeur ajoutée est égale à leur coût de production.`,
      attendu: [r`Exportations <b>incluses</b>, importations <b>exclues</b>.`, r`La raison : le PIB mesure la production <b>domestique</b>.`, r`L'État vu comme un producteur, payé par les impôts.`, r`L'hypothèse : valeur ajoutée de l'État = <b>coût de production</b>.`] },

    /* ---------- Composantes du PIB ---------- */
    { id: 'co1', notion: 'composantes', enonce: r`Quelle est la décomposition du PIB par la dépense ?`, choix: ['$Y = C + I + G + X - M$', '$Y = C + I + G + X + M$', '$Y = C + I + G - X + M$'], bonne: 0,
      pourquoi: [r`On ajoute les exportations (demande étrangère pour notre production) et on retire les importations.`, r`Les importations sont produites à l'étranger : il faut les retirer, pas les ajouter.`, r`Les signes sont inversés : on ajoute ce qu'on exporte, on retire ce qu'on importe.`] },
    { id: 'co2', notion: 'composantes', enonce: r`Les allocations chômage versées par l'État sont comptées :`, choix: ['hors de $G$ : ce sont des transferts', 'dans $G$, comme toute dépense de l\'État', 'dans $I$, car elles préparent l\'avenir'], bonne: 0,
      pourquoi: [r`$G$ ne contient que les achats de biens et services. Les transferts sont des revenus pour les ménages.`, r`$G$ n'est pas l'ensemble des dépenses de l'État : les transferts en sont exclus.`, r`$I$ regroupe les biens d'équipement, les bâtiments et les stocks.`] },
    { id: 'co3', notion: 'composantes', enonce: r`Pourquoi les transferts de l'État sont-ils exclus de $G$ ?`, choix: ['Une fois dépensés par les ménages, ils sont comptés dans $C$ ou $I$ : on les compterait deux fois', 'Parce qu\'ils ne sont pas financés par l\'impôt', 'Parce que leur montant est négligeable'], bonne: 0,
      pourquoi: [r`C'est l'argument du double comptage.`, r`Ils sont financés par les prélèvements publics. Le problème est ailleurs.`, r`Ils sont très importants : en France en 2012, les dépenses publiques totales, transferts compris, valaient 57 % du PIB.`] },
    { id: 'co4', notion: 'composantes', enonce: r`Un constructeur produit des voitures qu'il n'a pas encore vendues à la fin de l'année. Elles sont comptées dans :`, choix: ['l\'investissement, comme variation des stocks', 'la consommation', 'aucune composante, puisqu\'elles ne sont pas vendues'], bonne: 0,
      pourquoi: [r`La production invendue est un investissement en stocks. Sans cela, production et dépense ne coïncideraient pas.`, r`Personne ne les a encore achetées pour les consommer.`, r`Elles ont été produites : elles doivent apparaître dans le PIB.`] },
    { id: 'co5', notion: 'composantes', enonce: r`Un ménage fait construire un logement neuf. En comptabilité nationale, c'est :`, choix: ['de l\'investissement ($I$)', 'de la consommation ($C$)', 'de la dépense publique ($G$)'], bonne: 0,
      pourquoi: [r`L'investissement comprend les bâtiments, y compris les nouveaux logements.`, r`Les biens durables comme les voitures sont dans $C$, mais pas la construction de logements.`, r`$G$ ne concerne que les achats de l'État.`] },
    { id: 'co6', notion: 'composantes', gen: () => {
      const C = tirer([50, 60, 70]), I = tirer([10, 20, 30]), G = tirer([10, 20, 30]), X = tirer([20, 30, 40]), M = tirer([10, 15, 25, 35, 45]);
      return { enonce: r`Dans une économie, $C = ${C}$, $I = ${I}$, $G = ${G}$, $X = ${X}$ et $M = ${M}$. Que vaut le PIB ?`,
        choix: [`$${C + I + G + X - M}$`, `$${C + I + G + X + M}$`, `$${C + I + G}$`], bonne: 0,
        pourquoi: [r`$Y = C + I + G + X - M = ${C} + ${I} + ${G} + ${X} - ${M} = ${C + I + G + X - M}$.`,
          r`Tu as ajouté les importations. Elles sont produites à l'étranger : il faut les retirer.`,
          r`Tu as oublié les exportations nettes $X - M = ${X - M}$.`],
        correction: [[r`On écrit la formule.`, r`Y = C + I + G + X - M`], [r`On additionne la demande intérieure.`, `${C} + ${I} + ${G} = ${C + I + G}`], [r`On calcule les exportations nettes.`, `${X} - ${M} = ${X - M}`], [r`On additionne.`, `${C + I + G} ${X - M < 0 ? '-' : '+'} ${Math.abs(X - M)} = ${C + I + G + X - M}`]] };
    } },
    { id: 'co7', notion: 'composantes', enonce: r`En 2013, les exportations de la Chine valent 26,2 % de son PIB et ses importations 23,8 %. Sa balance commerciale est :`, choix: ['un excédent de 2,4 % du PIB', 'un déficit de 2,4 % du PIB', 'un excédent de 50 % du PIB'], bonne: 0,
      pourquoi: [r`$X - M = 26{,}2 - 23{,}8 = 2{,}4$, positif : excédent commercial.`, r`Le pays exporte plus qu'il n'importe : c'est un excédent.`, r`Tu as additionné exportations et importations. La balance est leur différence.`],
      correction: [[r`Balance commerciale = exportations moins importations.`, r`26{,}2 - 23{,}8 = 2{,}4`]] },
    { id: 'co8', notion: 'composantes', enonce: r`Dans la plupart des pays, quelle composante constitue la plus grande part du PIB ?`, choix: ['La consommation privée', 'L\'investissement', 'Les dépenses du gouvernement'], bonne: 0,
      pourquoi: [r`68,4 % aux États-Unis et 55,9 % dans la zone euro en 2013.`, r`Environ 20 % du PIB aux États-Unis et dans la zone euro. La Chine (47,3 %) est une exception.`, r`15,1 % aux États-Unis, 21,1 % dans la zone euro.`] },
    { id: 'co9', notion: 'composantes', enonce: r`En 2013, quelle composante pèse le plus dans le PIB de la Chine ?`, choix: ['L\'investissement', 'La consommation', 'Les exportations'], bonne: 0,
      pourquoi: [r`47,3 % du PIB : près de la moitié. C'est l'exception chinoise.`, r`37,3 % seulement, contre 68,4 % aux États-Unis.`, r`26,2 % du PIB, moins que l'investissement.`] },
    { id: 'co10', notion: 'composantes', gen: () => {
      const [nom, part] = tirer([['la consommation', 70], ['la consommation', 60], ["l'investissement", 20], ['la dépense publique', 20], ["l'investissement", 25]]), v = tirer([-10, -4, -2, 2, 4, 10]);
      const bon = arr(part * v / 100);
      return { enonce: r`Dans un pays, ${nom} représente ${part} % du PIB et ${v > 0 ? 'augmente' : 'baisse'} de ${Math.abs(v)} % en un an. Quelle est sa contribution à la croissance du PIB ?`,
        choix: [pts(bon), pts(v), pts(bon / 10, 3)], bonne: 0,
        pourquoi: [r`Contribution = variation × part = $${v} \times ${fr(part / 100)} = ${fr(bon)}$.`,
          r`Tu as pris la variation de la composante sans la pondérer par sa part dans le PIB.`,
          r`Erreur de virgule : ${part} % s'écrit $${fr(part / 100)}$, pas $${fr(part / 1000, 3)}$.`],
        correction: [[r`On convertit la part en nombre décimal.`, r`${part}\ \% = ${fr(part / 100)}`], [r`On multiplie la variation par la part.`, r`${v} \times ${fr(part / 100)} = ${fr(bon)}`]] };
    } },
    { id: 'co11', notion: 'composantes', enonce: r`Aux États-Unis en 2009, le PIB réel recule de 2,8 %. Quelle composante a le plus contribué à ce recul ?`, choix: ['L\'investissement, alors qu\'il pèse moins d\'un cinquième du PIB', 'La consommation, parce qu\'elle pèse environ 70 % du PIB', 'Les dépenses du gouvernement'], bonne: 0,
      pourquoi: [r`Contribution de $-3{,}52$ points, plus de trois fois celle de la consommation.`, r`Sa contribution n'est que de $-1{,}06$ point : elle pèse lourd, mais elle a peu varié.`, r`Elles ont contribué positivement : l'État a soutenu l'économie.`] },
    { id: 'co14', notion: 'composantes', enonce: r`Le total $C + I + G + X - M$ est noté $Y$. Le cours l'appelle aussi :`, choix: ['la demande agrégée', 'la balance commerciale', 'le déflateur du PIB'], bonne: 0,
      pourquoi: [r`PIB $= C + I + G + X - M$, « aussi noté $Y$, ou demande agrégée » : le total de la demande de biens et services produits dans l'économie.`, r`La balance commerciale n'est que le dernier morceau : $X - M$, les exportations nettes.`, r`Le déflateur est un indice de prix : le ratio du PIB nominal au PIB réel.`] },
    { id: 'co12', notion: 'composantes', ouverte: true, enonce: r`Écrivez la décomposition du PIB par la dépense et définissez chacune de ses composantes.`,
      modele: r`$Y = C + I + G + X - M$. $C$ est la consommation : les dépenses sur les biens et services de consommation. $I$ est l'investissement : les dépenses sur les biens d'équipement nouvellement produits (équipements, bâtiments, et stocks, c'est-à-dire la production invendue). $G$ regroupe les dépenses du gouvernement sur les biens et services, sans les transferts, qui seraient sinon comptés en double. $X - M$ sont les exportations nettes, ou balance commerciale : les exportations moins les importations. Le total est aussi appelé demande agrégée.`,
      attendu: [r`La formule $Y = C + I + G + X - M$.`, r`$C$ : consommation ; $I$ : biens d'équipement, bâtiments, <b>stocks</b>.`, r`$G$ : achats de biens et services de l'État, <b>hors transferts</b> (double comptage).`, r`$X - M$ : exportations nettes ou <b>balance commerciale</b>.`] },
    { id: 'co13', notion: 'composantes', ouverte: true, enonce: r`Aux États-Unis, la consommation représente environ 70 % du PIB et l'investissement moins de 20 %. Expliquez pourquoi l'investissement a pourtant davantage contribué à la récession de 2009.`,
      modele: r`La contribution d'une composante à la croissance du PIB est égale à sa variation en pourcentage multipliée par sa part dans le PIB. Une composante qui pèse peu peut donc compter beaucoup si elle varie fortement. En 2009, le PIB américain recule de 2,8 % : la contribution de l'investissement est de −3,52 points, celle de la consommation de −1,06 point seulement, soit un effet plus de trois fois plus grand. L'investissement est beaucoup plus volatil que la consommation, que les ménages cherchent à lisser.`,
      attendu: [r`La formule : contribution = <b>variation</b> de la composante × sa <b>part</b> dans le PIB.`, r`Les chiffres de 2009 : investissement $-3{,}52$, consommation $-1{,}06$ (effet trois fois plus large).`, r`L'idée : l'investissement varie beaucoup plus que la consommation.`] },

    /* ---------- Chocs, auto-assurance, co-assurance ---------- */
    { id: 'ch1', notion: 'chocs', enonce: r`En économie, un choc est :`, choix: ['un évènement inattendu qui engendre une fluctuation du PIB', 'une baisse du revenu annoncée longtemps à l\'avance', 'une hausse régulière du niveau général des prix'], bonne: 0,
      pourquoi: [r`Par exemple un climat extrême ou une guerre.`, r`Un choc est par définition inattendu.`, r`C'est l'inflation.`] },
    { id: 'ch2', notion: 'chocs', enonce: r`Une sécheresse détruit les récoltes de toute une région. C'est :`, choix: ['un choc qui frappe l\'économie dans son ensemble', 'un choc spécifique à un ménage', 'un exemple de co-assurance'], bonne: 0,
      pourquoi: [r`Tous les ménages sont touchés en même temps.`, r`Un choc spécifique ne toucherait qu'une famille, comme une maladie de son bétail.`, r`La co-assurance est une réponse à un choc, pas un choc.`] },
    { id: 'ch3', notion: 'chocs', enonce: r`L'auto-assurance consiste à :`, choix: ['épargner et emprunter, sans mettre les autres ménages à contribution', 'compter sur l\'aide de sa famille et de ses voisins', 'recevoir une allocation financée par l\'impôt'], bonne: 0,
      pourquoi: [r`Le ménage se protège seul, avec son épargne ou le crédit.`, r`C'est de la co-assurance informelle.`, r`C'est de la co-assurance organisée par le gouvernement.`] },
    { id: 'ch4', notion: 'chocs', enonce: r`Les allocations chômage financées par l'impôt sont un exemple :`, choix: ['de co-assurance', 'd\'auto-assurance', 'de contrainte de crédit'], bonne: 0,
      pourquoi: [r`Les citoyens épargnés par le choc financent ceux qui ont perdu leur emploi.`, r`L'auto-assurance n'engage que le ménage lui-même, par son épargne ou ses emprunts.`, r`Une contrainte de crédit est une limite à l'emprunt, pas un mécanisme d'assurance.`] },
    { id: 'ch5', notion: 'chocs', enonce: r`Quand un choc défavorable touche tous les ménages en même temps, la co-assurance est :`, choix: ['moins efficace, mais encore plus nécessaire', 'plus efficace, car tout le monde est concerné', 'inutile, car chacun peut s\'auto-assurer'], bonne: 0,
      pourquoi: [r`Peu de ménages sont épargnés pour aider les autres, alors que le besoin d'aide est maximal.`, r`Si tout le monde est touché, il reste peu de ménages en mesure d'aider.`, r`L'auto-assurance a ses propres limites, et la survie de la communauté exige l'entraide.`] },
    { id: 'ch6', notion: 'chocs', enonce: r`Selon le cours, l'usage de l'auto-assurance révèle que les ménages :`, choix: ['préfèrent lisser leur consommation', 'sont altruistes', 'cherchent à maximiser leur revenu'], bonne: 0,
      pourquoi: [r`Ils n'aiment pas les fluctuations de leur consommation, donc ils épargnent et empruntent pour les éviter.`, r`L'altruisme explique la <b>co</b>-assurance. L'auto-assurance ne concerne que le ménage.`, r`L'auto-assurance ne change pas le revenu : elle répartit la consommation dans le temps.`] },
    { id: 'ch7', notion: 'chocs', enonce: r`Dans les économies agraires du passé, la co-assurance reposait sur :`, choix: ['la confiance, la réciprocité et l\'altruisme', 'des contrats d\'assurance vendus par des entreprises', 'les allocations versées par l\'État'], bonne: 0,
      pourquoi: [r`Ce sont des normes sociales : on aide ceux qui nous ont aidés, et on compte sur eux en retour.`, r`C'est le mécanisme des économies modernes, pas des sociétés agraires du passé.`, r`La co-assurance par l'impôt date du milieu du 20e siècle, surtout dans les pays riches.`] },
    { id: 'ch8', notion: 'chocs', enonce: r`En Inde entre 1961 et 2014, la croissance de l'agriculture comparée à celle du PIB est :`, choix: ['environ deux fois plus volatile', 'aussi volatile', 'moins volatile'], bonne: 0,
      pourquoi: [r`Sur le graphique du cours, les pics et les creux de l'agriculture sont bien plus marqués.`, r`Les deux courbes n'ont pas la même amplitude : celle de l'agriculture bouge beaucoup plus.`, r`C'est l'inverse : l'agriculture dépend de la météo et fluctue davantage.`] },
    { id: 'ch9', notion: 'chocs', ouverte: true, enonce: r`Distinguez l'auto-assurance et la co-assurance. Donnez un exemple de chacune.`,
      modele: r`Ce sont les deux stratégies des ménages face à un choc qui touche leur ménage. L'auto-assurance consiste à épargner et emprunter pour maintenir sa consommation : les autres ménages ne sont pas concernés. Exemple : une famille épargne après une bonne récolte pour tenir une mauvaise année. La co-assurance repose sur le soutien d'un réseau social ou du gouvernement : les ménages épargnés aident ceux qui sont touchés. Exemple : l'entraide entre voisins, ou les allocations chômage financées par l'impôt. Ces stratégies montrent que les ménages préfèrent lisser leur consommation et qu'ils sont, dans une certaine mesure, altruistes.`,
      attendu: [r`Auto-assurance : <b>épargner et emprunter</b>, seul.`, r`Co-assurance : soutien d'un <b>réseau social</b> ou du <b>gouvernement</b>.`, r`Un exemple correct pour chacune.`, r`Ce qu'elles révèlent : préférence pour le lissage, altruisme.`] },
    { id: 'ch10', notion: 'chocs', ouverte: true, enonce: r`Expliquez pourquoi la co-assurance est moins efficace, mais plus nécessaire, quand un choc frappe toute l'économie.`,
      modele: r`La co-assurance fonctionne quand les ménages épargnés par un choc aident ceux qui sont touchés. Si une sécheresse ou une inondation frappe tout le monde en même temps, il reste peu de ménages en mesure d'aider : la co-assurance est moins efficace. Mais c'est à ce moment qu'elle est la plus nécessaire, car la survie de la communauté exige que les moins touchés aident les plus touchés. C'est pourquoi les économies agraires du passé, soumises à des climats aléatoires, pratiquaient une co-assurance fondée sur la confiance, la réciprocité et l'altruisme.`,
      attendu: [r`Moins efficace : tous les ménages sont touchés <b>en même temps</b>, peu peuvent aider.`, r`Plus nécessaire : le besoin d'aide est maximal (survie de la communauté).`, r`Les normes qui la soutiennent : <b>confiance, réciprocité, altruisme</b>.`] },

    /* ---------- Lissage de la consommation ---------- */
    { id: 'li1', notion: 'lissage', enonce: r`Lisser sa consommation, c'est :`, choix: ['garder une consommation stable alors que le revenu fluctue', 'consommer chaque période exactement son revenu', 'réduire sa consommation un peu plus chaque année'], bonne: 0,
      pourquoi: [r`Le ménage épargne quand son revenu est haut et emprunte ou puise dans son épargne quand il est bas.`, r`C'est le contraire : la consommation suivrait alors toutes les fluctuations du revenu.`, r`Lisser ne veut pas dire réduire, mais stabiliser.`] },
    { id: 'li2', notion: 'lissage', enonce: r`Un ménage qui lisse sa consommation subit une baisse de revenu qu'il juge transitoire. Sa consommation de long terme :`, choix: ['ne change pas, ou presque', 'baisse autant que son revenu', 'augmente pour compenser'], bonne: 0,
      pourquoi: [r`Un choc temporaire change très peu le revenu de toute une vie, donc très peu le plan de consommation.`, r`C'est la réaction d'un ménage qui ne peut pas lisser, ou face à un choc permanent.`, r`Rien ne pousse la consommation à monter quand le revenu baisse.`] },
    { id: 'li3', notion: 'lissage', enonce: r`Le même ménage subit une baisse de revenu qu'il juge permanente. Il :`, choix: ['réajuste à la baisse sa consommation de long terme', 'ne change rien à sa consommation', 'emprunte chaque année pour maintenir sa consommation'], bonne: 0,
      pourquoi: [r`Son revenu de toute une vie a baissé : le nouveau niveau de consommation doit être compatible avec cette anticipation.`, r`C'est la réaction à un choc <b>transitoire</b>.`, r`On ne peut pas emprunter indéfiniment contre un revenu qui a baissé pour toujours.`] },
    { id: 'li4', notion: 'lissage', enonce: r`Dans le graphique du cycle de vie, que fait la personne en début de carrière, quand son revenu est faible et qu'elle anticipe une promotion ?`, choix: ['Elle emprunte', 'Elle épargne', 'Elle consomme exactement son revenu'], bonne: 0,
      pourquoi: [r`Elle avance sa consommation future grâce au crédit : sa consommation dépasse son revenu.`, r`Elle épargnera plus tard, après la promotion, pour rembourser et préparer sa retraite.`, r`Ce serait le cas sans lissage. Ici sa consommation est au-dessus de son revenu.`] },
    { id: 'li5', notion: 'lissage', enonce: r`Dans ce même graphique, la consommation de la personne change :`, choix: ['avant son revenu : elle anticipe la promotion', 'en même temps que son revenu', 'après son revenu, une fois la promotion acquise'], bonne: 0,
      pourquoi: [r`C'est l'élément frappant de la figure : elle ajuste son niveau de vie à l'avance, en empruntant.`, r`Ce serait le comportement d'un ménage contraint par le crédit.`, r`Un ménage qui lisse n'attend pas : il fonde ses dépenses sur ses anticipations.`] },
    { id: 'li6', notion: 'lissage', gen: () => {
      const N = tirer([40, 50]), L = tirer([10, 20]);
      return { enonce: r`Un ménage gagne 100 par an et raisonne sur ${N} ans. Il perd ${L} de revenu, une seule année. Il peut emprunter et épargner sans intérêts et répartit la perte également sur les ${N} ans. De combien baisse sa consommation annuelle ?`,
        choix: [r`De $${fr(L / N)}$`, r`De $${L}$`, r`De $${fr(N / L)}$`], bonne: 0,
        pourquoi: [r`La perte totale (${L}) est étalée sur ${N} ans : $${L} / ${N} = ${fr(L / N)}$ par an.`,
          r`Ce serait la baisse pour un choc permanent, ou pour un ménage qui ne peut pas lisser.`,
          r`Division à l'envers : on divise la perte par le nombre d'années, pas l'inverse.`],
        correction: [[r`Le choc est transitoire : la perte totale sur la vie est de ${L}.`, `${L}`], [r`Le ménage l'étale sur ${N} ans.`, r`\dfrac{${L}}{${N}} = ${fr(L / N)}`], [r`Sa consommation passe de 100 à ${nb(100 - L / N)} : elle bouge à peine.`, '']] };
    } },
    { id: 'li7', notion: 'lissage', enonce: r`Pourquoi le lissage de la consommation stabilise-t-il l'économie ?`, choix: ['Les dépenses des ménages reposent sur le long terme : un choc temporaire de revenu fait peu bouger la demande', 'Les ménages épargnent la totalité de leur revenu', 'Les entreprises lissent aussi leur investissement'], bonne: 0,
      pourquoi: [r`Les ménages continuent d'acheter, les entreprises continuent de vendre : le choc est amorti.`, r`Lisser n'est pas tout épargner : c'est maintenir sa consommation.`, r`Les entreprises ne lissent pas leur investissement : il est plus volatil que le PIB.`] },
    { id: 'li8', notion: 'lissage', enonce: r`Dans le graphique du cycle de vie, après son départ à la retraite, la personne :`, choix: ['vit sur son épargne', 'emprunte', 'rembourse sa dette'], bonne: 0,
      pourquoi: [r`Son revenu est retombé sous sa consommation : elle puise dans l'épargne accumulée.`, r`Elle a emprunté en début de carrière, quand elle attendait une hausse de revenu.`, r`Elle a remboursé pendant ses années de revenu élevé, après la promotion.`] },
    { id: 'li9', notion: 'lissage', ouverte: true, enonce: r`Comment un ménage qui lisse sa consommation réagit-il à un choc de revenu, selon que ce choc est permanent ou transitoire ?`,
      modele: r`Les ménages font des projets de consommation en s'appuyant sur leurs anticipations du futur. Face à un choc, le ménage juge d'abord s'il est temporaire ou durable. Si le choc est permanent, il réajuste sa consommation de long terme, vers le haut ou vers le bas, pour qu'elle soit compatible avec son nouveau revenu anticipé. Si le choc est transitoire, il ne change pas sa consommation de long terme, car le choc modifie très peu son revenu sur toute une vie : il épargne ou emprunte pour absorber l'écart. C'est pour cela que le lissage stabilise l'économie.`,
      attendu: [r`Choc <b>permanent</b> : la consommation de long terme est <b>réajustée</b>.`, r`Choc <b>transitoire</b> : la consommation de long terme <b>ne change pas</b>.`, r`La raison : un choc temporaire pèse peu sur le revenu de toute une vie ; on épargne ou on emprunte.`] },
    { id: 'li10', notion: 'lissage', ouverte: true, enonce: r`Décrivez le lissage de la consommation au cours de la vie d'une personne qui débute avec un faible revenu, obtient une promotion puis part à la retraite.`,
      modele: r`Le revenu de cette personne est faible en début de carrière, élevé après la promotion, puis baisse à la retraite. Sa consommation, elle, est stable dès qu'elle commence à travailler. En début de carrière, elle emprunte pour consommer plus que son revenu, car elle anticipe la promotion. Après la promotion, elle consomme moins que son revenu : elle accumule de l'épargne et rembourse sa dette. À la retraite, elle vit sur son épargne. La consommation change donc avant le revenu.`,
      attendu: [r`Revenu variable, consommation <b>plate</b> à partir du premier emploi.`, r`Jeune : elle <b>emprunte</b>. Après la promotion : elle <b>épargne et rembourse</b>. Retraite : elle <b>vit sur son épargne</b>.`, r`La consommation change <b>avant</b> le revenu (anticipations).`] },

    /* ---------- Limites du lissage ---------- */
    { id: 'lm1', notion: 'limites', enonce: r`Laquelle de ces propositions n'est <b>pas</b> une limite au lissage de la consommation citée par le cours ?`, choix: ['La confiance des entreprises', 'Les contraintes de crédit', 'La volonté défaillante'], bonne: 0,
      pourquoi: [r`La confiance des entreprises concerne l'investissement, pas le lissage de la consommation des ménages.`, r`C'est bien une limite : sans crédit, impossible d'avancer sa consommation.`, r`C'est bien une limite : le ménage pourrait épargner mais ne le fait pas.`] },
    { id: 'lm2', notion: 'limites', enonce: r`Une contrainte de crédit est :`, choix: ['une limite à la quantité qu\'un ménage peut emprunter', 'l\'incapacité à tenir un plan d\'épargne', 'un soutien insuffisant de la famille et de l\'État'], bonne: 0,
      pourquoi: [r`Les ménages qui ont peu d'argent ne peuvent pas emprunter, ou seulement à des taux très élevés.`, r`C'est la volonté défaillante.`, r`C'est la co-assurance limitée.`] },
    { id: 'lm3', notion: 'limites', enonce: r`Un ménage contraint par le crédit apprend que son revenu augmentera dans un an. Sa consommation :`, choix: ['n\'augmente que lorsque le revenu augmente effectivement', 'augmente dès l\'annonce', 'baisse jusqu\'à la hausse du revenu'], bonne: 0,
      pourquoi: [r`Il ne peut pas emprunter : il doit attendre que le revenu arrive pour ajuster son niveau de vie.`, r`Il faudrait pouvoir emprunter. C'est ce que fait le ménage non contraint.`, r`Rien ne l'oblige à réduire sa consommation : son revenu actuel est inchangé.`] },
    { id: 'lm4', notion: 'limites', enonce: r`Un ménage qui peut emprunter librement apprend que son revenu augmentera dans un an. S'il lisse, sa consommation :`, choix: ['augmente dès l\'annonce, grâce à l\'emprunt', 'augmente seulement quand le revenu arrive', 'reste inchangée pour toujours'], bonne: 0,
      pourquoi: [r`Il emprunte en attendant la hausse, puis rembourse.`, r`C'est le comportement du ménage contraint par le crédit.`, r`Une hausse durable du revenu justifie une consommation de long terme plus élevée.`] },
    { id: 'lm5', notion: 'limites', enonce: r`Un ménage qui manque de volonté apprend que son revenu va baisser. Que fait-il ?`, choix: ['Il ne réagit pas et garde une consommation élevée jusqu\'à la baisse du revenu', 'Il se met à épargner dès l\'annonce', 'Il emprunte dès l\'annonce pour consommer davantage'], bonne: 0,
      pourquoi: [r`Il consomme tout son revenu présent, puis sa consommation chute avec son revenu. Il pourrait le regretter.`, r`C'est ce que fait le ménage qui lisse : il épargne pour maintenir sa consommation plus tard.`, r`Le manque de volonté décrit ici une absence de réaction, pas un endettement supplémentaire.`] },
    { id: 'lm6', notion: 'limites', enonce: r`Qu'est-ce qui distingue le manque de volonté de l'impatience ?`, choix: ['Le manque de volonté entraîne des regrets par la suite, pas l\'impatience', 'L\'impatience entraîne des regrets par la suite, pas le manque de volonté', 'Rien : ce sont deux mots pour la même chose'], bonne: 0,
      pourquoi: [r`Celui qui manque de volonté ne tient pas un plan qu'il sait bénéfique, et le regrette.`, r`C'est l'inverse : l'impatient préfère le présent sans le regretter ensuite.`, r`Le manuel les distingue justement par le regret.`] },
    { id: 'lm7', notion: 'limites', enonce: r`À Amsterdam, la moitié des salariés interrogés disent qu'ils mangeront des fruits la semaine suivante. Le jour venu, 17 % le font. Cette expérience illustre :`, choix: ['la volonté défaillante', 'les contraintes de crédit', 'la co-assurance limitée'], bonne: 0,
      pourquoi: [r`On planifie quelque chose de bénéfique, puis on ne le fait pas le moment venu. Il en va de même pour l'épargne.`, r`Personne n'a besoin d'emprunter pour manger un fruit.`, r`L'expérience porte sur un choix individuel, pas sur l'entraide.`] },
    { id: 'lm8', notion: 'limites', enonce: r`En Allemagne en 2009, la consommation s'est maintenue et le chômage n'a pas augmenté malgré la chute du PIB, parce que :`, choix: ['les heures de travail ont été réduites et beaucoup de salaires maintenus : une forme de co-assurance', 'les ménages allemands ont tous puisé dans leur épargne : de l\'auto-assurance', 'la production allemande n\'a pas vraiment baissé'], bonne: 0,
      pourquoi: [r`Décision du gouvernement et accords entre entreprises et salariés : très peu d'Allemands ont perdu leur emploi.`, r`Le cours présente cet épisode comme un exemple de la valeur de la co-assurance.`, r`Le PIB a chuté de 5,7 %.`] },
    { id: 'lm9', notion: 'limites', enonce: r`Quand de nombreux ménages ne peuvent pas lisser leur consommation, un choc négatif de revenu :`, choix: ['se diffuse et peut être amplifié : leur consommation baisse, donc d\'autres familles vendent moins', 'est absorbé sans effet sur le reste de l\'économie', 'ne touche que les ménages qui l\'ont subi en premier'], bonne: 0,
      pourquoi: [r`Le lissage a ses limites : il ne peut pas toujours stabiliser l'économie et peut amplifier le choc initial.`, r`C'est ce qui se passerait si tous les ménages lissaient parfaitement.`, r`Les biens qu'ils n'achètent plus étaient le revenu d'autres familles.`] },
    { id: 'lm10', notion: 'limites', enonce: r`Un ménage est à la fois contraint par le crédit et sujet au manque de volonté. Sa consommation :`, choix: ['suit exactement son revenu', 'est parfaitement lisse', 'dépasse toujours son revenu'], bonne: 0,
      pourquoi: [r`Contraint, il ne peut pas emprunter. Sans volonté, il n'épargne pas. Il consomme donc son revenu à chaque période.`, r`Il lui manque les deux outils du lissage : l'emprunt et l'épargne.`, r`Pour consommer plus que son revenu, il faudrait emprunter ou avoir épargné.`] },
    { id: 'lm11', notion: 'limites', ouverte: true, enonce: r`Un ménage apprend que son revenu augmentera dans un an. Comparez la réaction d'un ménage qui peut emprunter et celle d'un ménage contraint par le crédit.`,
      modele: r`Les deux ménages ont la même trajectoire de revenu. Le ménage qui peut emprunter lisse sa consommation : elle augmente dès l'annonce. Il emprunte en attendant la hausse, puis rembourse sa dette une fois le revenu arrivé. Le ménage contraint par le crédit ne peut pas emprunter : sa consommation reste égale à son revenu et n'augmente que lorsque le revenu augmente effectivement. Une contrainte de crédit est une limite à la capacité d'emprunt ; le ménage qui ne peut pas s'ajuster est lésé.`,
      attendu: [r`Ménage non contraint : la consommation monte <b>dès l'annonce</b>, par l'emprunt, puis il rembourse.`, r`Ménage contraint : la consommation ne monte qu'<b>à l'arrivée du revenu</b>.`, r`La définition : contrainte de crédit = limite à la capacité d'emprunt.`] },
    { id: 'lm12', notion: 'limites', ouverte: true, enonce: r`Citez les trois limites au lissage de la consommation et expliquez pourquoi elles peuvent amplifier un choc.`,
      modele: r`Les trois limites sont les contraintes de crédit (le ménage ne peut pas emprunter assez), la volonté défaillante (il pourrait épargner mais ne tient pas son plan) et la co-assurance limitée (il ne reçoit pas assez de soutien de ses proches ou de l'État). À cause d'elles, une baisse de revenu entraîne chez de nombreux ménages une baisse de consommation de même ampleur. Les biens qu'ils n'achètent plus étaient produits et vendus par d'autres familles, dont le revenu baisse à son tour. Le choc initial se diffuse et peut être amplifié, au lieu d'être amorti par le lissage.`,
      attendu: [r`Les trois limites : <b>contraintes de crédit</b>, <b>volonté défaillante</b>, <b>co-assurance limitée</b>.`, r`La consommation baisse alors <b>autant que le revenu</b>.`, r`La diffusion : moins d'achats, donc moins de revenu pour d'autres familles ; le choc est amplifié.`] },

    /* ---------- Investissement et jeu de coordination ---------- */
    { id: 'iv1', notion: 'investissement', enonce: r`Par rapport aux ménages avec leur consommation, les entreprises avec leur investissement :`, choix: ['ne cherchent pas à lisser : elles l\'ajustent aux chocs pour maximiser leurs profits', 'lissent de la même façon', 'n\'investissent que pendant les récessions'], bonne: 0,
      pourquoi: [r`Elles investissent quand elles voient des occasions de profit, et reportent sinon.`, r`Il n'existe pas de motivation de lissage comparable pour l'investissement.`, r`Au contraire : elles investissent quand la demande est forte.`] },
    { id: 'iv2', notion: 'investissement', enonce: r`Les décisions d'investissement des entreprises dépendent avant tout :`, choix: ['de leurs anticipations de la demande future', 'de leur envie de garder un investissement stable', 'du niveau des transferts de l\'État aux ménages'], bonne: 0,
      pourquoi: [r`Une entreprise investit si elle pense pouvoir vendre ce que ses nouvelles capacités produiront.`, r`Ce sont les ménages qui cherchent la stabilité, pour leur consommation.`, r`Ce n'est pas le déterminant mis en avant par le cours.`] },
    { id: 'iv3', notion: 'investissement', enonce: r`Dans le cercle vertueux du cours, qu'est-ce qui suit directement une forte demande pour les produits des entreprises ?`, choix: ['Une forte utilisation des capacités de production et des profits élevés', 'Une baisse de l\'investissement', 'Une hausse du chômage'], bonne: 0,
      pourquoi: [r`Les machines tournent à plein et les profits montent, ce qui incite à investir et à embaucher.`, r`Une forte demande pousse au contraire à investir.`, r`Les entreprises embauchent quand la demande est forte.`] },
    { id: 'iv4', notion: 'investissement', enonce: r`Jeu du cours : si les deux investissent, chacune gagne 100 ; si aucune n'investit, chacune gagne 10 ; celle qui investit seule gagne $-40$ et l'autre 80. Si B investit, quelle est la meilleure réponse de A ?`, choix: ['Investir : 100 au lieu de 80', 'Ne pas investir : 80 au lieu de $-40$', 'Peu importe : A gagne autant dans les deux cas'], bonne: 0,
      pourquoi: [r`Face à une B qui investit, A gagne 100 en investissant et 80 sinon.`, r`$-40$ est le gain de celle qui investit <b>seule</b>. Ici B investit aussi.`, r`100 et 80 sont différents : A a une meilleure réponse.`] },
    { id: 'iv5', notion: 'investissement', enonce: r`Dans ce jeu (100/100 si les deux investissent, 10/10 si aucune, $-40$ pour celle qui investit seule et 80 pour l'autre), combien y a-t-il d'équilibres de Nash ?`, choix: ['Deux : les deux investissent, ou aucune n\'investit', 'Un seul : les deux investissent', 'Aucun'], bonne: 0,
      pourquoi: [r`Dans les deux cas, aucune entreprise ne gagne à changer seule de décision.`, r`(Ne pas investir, Ne pas investir) est aussi un équilibre : en investissant seule, une entreprise passerait de 10 à $-40$.`, r`Il y en a deux, sur la diagonale du tableau.`] },
    { id: 'iv6', notion: 'investissement', enonce: r`Dans ce même jeu, une entreprise a-t-elle une stratégie dominante ?`, choix: ['Non : sa meilleure réponse dépend du choix de l\'autre', 'Oui : investir', 'Oui : ne pas investir'], bonne: 0,
      pourquoi: [r`Si l'autre investit, il vaut mieux investir. Si l'autre n'investit pas, il vaut mieux ne pas investir.`, r`Investir seule fait perdre 40 : ce n'est pas toujours le meilleur choix.`, r`Si l'autre investit, on gagne 100 en investissant contre 80 sinon.`] },
    { id: 'iv7', notion: 'investissement', enonce: r`La situation où aucune des deux entreprises n'investit (10 chacune) est :`, choix: ['un équilibre de Nash, mais pas Pareto-efficace', 'Pareto-efficace, mais pas un équilibre de Nash', 'ni un équilibre de Nash, ni Pareto-efficace'], bonne: 0,
      pourquoi: [r`Personne n'a intérêt à dévier seul, et pourtant les deux gagneraient plus (100) en investissant ensemble.`, r`C'est l'inverse : c'est un équilibre, et il existe une situation meilleure pour les deux.`, r`C'est bien un équilibre de Nash : investir seule ferait passer de 10 à $-40$.`] },
    { id: 'iv8', notion: 'investissement', enonce: r`Selon le cours, quel est le rôle de la confiance des entreprises ?`, choix: ['Elle coordonne les entreprises pour qu\'elles investissent simultanément', 'Elle garantit que les banques prêtent aux ménages', 'Elle rend les dépenses du gouvernement plus stables'], bonne: 0,
      pourquoi: [r`Si chacune croit que les autres vont investir, toutes investissent : on atteint le bon équilibre.`, r`La confiance des entreprises porte sur les décisions d'investissement des autres entreprises.`, r`Les dépenses gouvernementales ne dépendent pas de la confiance des entreprises.`] },
    { id: 'iv9', notion: 'investissement', enonce: r`Dans les pays riches comme le Royaume-Uni et les États-Unis, quel classement du plus volatil au moins volatil est correct ?`, choix: ['Investissement, PIB, consommation', 'Consommation, PIB, investissement', 'PIB, investissement, consommation'], bonne: 0,
      pourquoi: [r`L'investissement fluctue plus que le PIB, et la consommation, lissée, fluctue moins.`, r`Ordre inversé : la consommation est la plus stable.`, r`L'investissement est plus volatil que le PIB.`] },
    { id: 'iv10', notion: 'investissement', enonce: r`Pourquoi les dépenses gouvernementales sont-elles moins volatiles que l'investissement ?`, choix: ['Elles ne dépendent pas de la confiance des entreprises', 'Elles dépendent de la demande des pays étrangers', 'Elles sont lissées par les ménages'], bonne: 0,
      pourquoi: [r`Elles ne réagissent ni à l'innovation ni à la confiance des entreprises.`, r`Ce sont les exportations qui dépendent de la demande étrangère.`, r`Les ménages lissent leur propre consommation, pas les dépenses de l'État.`] },
    { id: 'iv11', notion: 'investissement', enonce: r`Les exportations d'un pays fluctuent surtout au rythme :`, choix: ['du cycle économique de ses marchés à l\'export', 'de la confiance de ses propres ménages', 'de ses propres dépenses gouvernementales'], bonne: 0,
      pourquoi: [r`Elles dépendent de la demande des pays étrangers : leurs booms et leurs récessions.`, r`La demande d'exportations vient de l'étranger, pas des ménages du pays.`, r`Les dépenses publiques du pays ne déterminent pas ce que les étrangers achètent.`] },
    { id: 'iv14', notion: 'investissement', enonce: r`D'après le cours, qu'est-ce qui rend les cycles économiques auto-entretenus ?`, choix: ['L\'avantage à coordonner l\'investissement entre entreprises', 'Le lissage de la consommation par les ménages', 'La stabilité des dépenses gouvernementales'], bonne: 0,
      pourquoi: [r`Chaque entreprise a intérêt à investir quand les autres investissent, et à s'abstenir quand elles s'abstiennent : l'optimisme comme le pessimisme se confirment tout seuls.`, r`Le lissage est au contraire une source de stabilisation : il amortit les chocs.`, r`Des dépenses stables n'entretiennent pas les fluctuations. Elles ne dépendent pas de la confiance des entreprises.`] },
    { id: 'iv12', notion: 'investissement', ouverte: true, enonce: r`Expliquez pourquoi la décision d'investir peut être vue comme un jeu de coordination. Appuyez-vous sur le jeu à deux entreprises du cours.`,
      modele: r`Deux entreprises choisissent en même temps d'investir ou non. Si les deux investissent, elles embauchent, la demande augmente et chacune gagne 100. Si aucune n'investit, chacune gagne 10. Si une seule investit, elle perd 40, car la demande ne suit pas, et l'autre gagne 80. La meilleure réponse de chacune est de faire comme l'autre : il n'y a pas de stratégie dominante, et il y a deux équilibres de Nash. Celui où aucune n'investit n'est pas Pareto-efficace. C'est un jeu de coordination : pour atteindre le bon équilibre, les entreprises doivent croire que les autres investiront. C'est le rôle de la confiance des entreprises.`,
      attendu: [r`Les gains : (100, 100) si les deux investissent, (10, 10) si aucune, perte pour celle qui investit seule.`, r`La meilleure réponse est d'<b>imiter l'autre</b> : pas de stratégie dominante.`, r`<b>Deux équilibres de Nash</b>, dont l'un est Pareto-supérieur à l'autre.`, r`Le rôle de la <b>confiance des entreprises</b> pour se coordonner.`] },
    { id: 'iv13', notion: 'investissement', ouverte: true, enonce: r`Pourquoi l'investissement est-il plus volatil que la consommation et que le PIB ?`,
      modele: r`Les ménages préfèrent lisser leur consommation, ce qui la rend stable. Les entreprises n'ont pas cette préférence : elles ajustent leurs investissements aux chocs pour maximiser leurs profits, et ces dépenses peuvent être reportées. Leurs décisions dépendent des anticipations de demande future : une demande forte entraîne une forte utilisation des capacités, donc de l'investissement, donc une demande accrue. Comme chaque entreprise a intérêt à investir quand les autres investissent, la confiance des entreprises les fait bouger ensemble et rend les cycles auto-entretenus. L'investissement est donc plus volatil que le PIB, lui-même plus volatil que la consommation dans les pays riches.`,
      attendu: [r`Les ménages <b>lissent</b>, les entreprises <b>non</b> (maximisation du profit).`, r`Le rôle des <b>anticipations de demande</b> et de l'utilisation des capacités (cercle vertueux ou vicieux).`, r`La <b>coordination</b> par la confiance des entreprises : cycles auto-entretenus.`] },

    /* ---------- Inflation ---------- */
    { id: 'inf1', notion: 'inflation', enonce: r`L'inflation est :`, choix: ['une augmentation du niveau général des prix dans l\'économie', 'la hausse du prix d\'un bien par rapport aux autres', 'une augmentation du PIB réel'], bonne: 0,
      pourquoi: [r`C'est l'ensemble des prix qui monte, pas un seul.`, r`Un seul prix qui monte peut refléter l'offre et la demande de ce bien, sans inflation.`, r`Le PIB réel mesure les quantités produites, pas les prix.`] },
    { id: 'inf2', notion: 'inflation', enonce: r`La déflation est :`, choix: ['une baisse du niveau général des prix', 'une baisse du taux d\'inflation, les prix continuant de monter', 'une baisse du PIB réel'], bonne: 0,
      pourquoi: [r`Les prix baissent : le taux d'inflation est négatif.`, r`Une inflation qui passe de 5 % à 2 % n'est pas une déflation : les prix montent encore.`, r`Une baisse de la production est une récession (au sens du NBER).`] },
    { id: 'inf3', notion: 'inflation', gen: () => {
      const P = tirer([200, 400]), t = tirer([2, 2.5, 5, 10]);
      const bon = arr(P * (1 + t / 100));
      return { enonce: r`Un panier représentatif coûtait ${P} € l'an dernier. L'inflation est de ${nb(t, 1)} % sur un an. Combien coûte ce panier aujourd'hui ?`,
        choix: [`${nb(bon)} €`, `${nb(P + t)} €`, `${nb(arr(P * t / 100))} €`], bonne: 0,
        pourquoi: [r`$${P} \times ${fr(1 + t / 100, 3)} = ${fr(bon)}$.`,
          r`Tu as ajouté ${nb(t, 1)} euros au lieu de ${nb(t, 1)} % du prix.`,
          r`C'est seulement la hausse. Il faut l'ajouter au prix de départ.`],
        correction: [[r`On calcule la hausse : ${nb(t, 1)} % de ${P}.`, r`${P} \times ${fr(t / 100, 3)} = ${fr(arr(P * t / 100))}`], [r`On l'ajoute au prix de départ.`, r`${P} + ${fr(arr(P * t / 100))} = ${fr(bon)}`]] };
    } },
    { id: 'inf4', notion: 'inflation', enonce: r`L'indice des prix à la consommation (IPC) mesure :`, choix: ['le niveau général des prix payés par les consommateurs, taxes sur la consommation comprises', 'le niveau des prix de toute la production réalisée dans le pays', 'le prix des seuls biens exportés'], bonne: 0,
      pourquoi: [r`Il repose sur un panier représentatif de biens et services achetés par les ménages.`, r`C'est le déflateur du PIB.`, r`L'IPC exclut au contraire les produits exportés, qui sont consommés à l'étranger.`] },
    { id: 'inf5', notion: 'inflation', enonce: r`Le déflateur du PIB est égal à :`, choix: ['PIB nominal / PIB réel', 'PIB réel / PIB nominal', 'PIB nominal − PIB réel'], bonne: 0,
      pourquoi: [r`Le ratio du PIB nominal (prix courants) sur le PIB réel (prix constants).`, r`Le ratio est à l'envers : le nominal va au numérateur.`, r`C'est un ratio, pas une différence.`] },
    { id: 'inf6', notion: 'inflation', gen: () => {
      const R = tirer([100, 200, 400, 500]), d = tirer([1.1, 1.2, 1.25, 1.5]), N = arr(R * d);
      return { enonce: r`Le PIB nominal d'un pays vaut ${N} et son PIB réel ${R}. Que vaut le déflateur du PIB ?`,
        choix: [`$${fr(d)}$`, `$${fr(1 / d)}$`, `$${N - R}$`], bonne: 0,
        pourquoi: [r`Déflateur = PIB nominal / PIB réel = $${N} / ${R} = ${fr(d)}$.`,
          r`Tu as divisé le PIB réel par le PIB nominal : le ratio est à l'envers.`,
          r`Tu as soustrait. Le déflateur est un ratio.`],
        correction: [[r`On divise le PIB nominal par le PIB réel.`, r`\dfrac{${N}}{${R}} = ${fr(d)}`], [r`Lecture : les prix de la production sont ${nb((d - 1) * 100, 0)} % plus élevés que l'année de référence.`, '']] };
    } },
    { id: 'inf7', notion: 'inflation', enonce: r`Concernant le commerce extérieur, le déflateur du PIB :`, choix: ['inclut les exportations et exclut les importations', 'inclut les importations et exclut les exportations', 'exclut les exportations et les importations'], bonne: 0,
      pourquoi: [r`Il suit les prix de ce qui est produit dans le pays : $C + I + G + X - M$.`, r`C'est l'IPC qui fonctionne ainsi : il suit ce que les ménages consomment.`, r`Les exportations sont produites dans le pays : elles sont dans le PIB, donc dans le déflateur.`] },
    { id: 'inf8', notion: 'inflation', enonce: r`Un pays importe tout son pétrole. Le prix du pétrole flambe. Quel indice de prix le reflète le plus directement ?`, choix: ['L\'IPC, car il inclut les biens importés consommés par les ménages', 'Le déflateur du PIB, car il inclut les importations', 'Aucun des deux : les importations ne sont dans aucun indice'], bonne: 0,
      pourquoi: [r`Le carburant fait partie du panier des ménages, qu'il soit importé ou non.`, r`Le déflateur du PIB exclut les importations : il suit les prix de la production domestique.`, r`L'IPC inclut les produits importés consommés par les ménages.`] },
    { id: 'inf9', notion: 'inflation', enonce: r`Le taux d'inflation passe de 5 % à 2 %. Que font les prix ?`, choix: ['Ils continuent d\'augmenter, mais moins vite', 'Ils baissent de 3 %', 'Ils baissent de 2 %'], bonne: 0,
      pourquoi: [r`Une inflation de 2 % reste une hausse des prix de 2 %.`, r`Tu as confondu la baisse du <b>taux</b> d'inflation avec une baisse des <b>prix</b>.`, r`2 % est une hausse. Les prix ne baissent que si l'inflation est négative.`] },
    { id: 'inf10', notion: 'inflation', enonce: r`D'après le cours, l'inflation est généralement plus élevée :`, choix: ['dans les pays pauvres que dans les pays riches', 'dans les pays riches que dans les pays pauvres', 'aujourd\'hui que dans les années 1970'], bonne: 0,
      pourquoi: [r`Depuis 2000 : 6,0 % en Afrique subsaharienne et 6,6 % en Asie du Sud, contre 2,2 % dans les pays riches de l'OCDE.`, r`C'est l'inverse.`, r`La tendance générale est à la baisse après les années 1970.`] },
    { id: 'inf11', notion: 'inflation', enonce: r`Au Royaume-Uni, l'inflation a atteint un pic de près de 25 % par an :`, choix: ['en 1975, après le premier choc pétrolier', 'pendant la Grande Dépression des années 1930', 'en 2008, au début de la crise financière mondiale'], bonne: 0,
      pourquoi: [r`Les années 1970 sont la décennie de l'inflation élevée, avec les chocs pétroliers de 1973 et 1979.`, r`Dans les années 1930, l'inflation était très faible et les prix ont même baissé.`, r`L'inflation était alors faible, loin des niveaux des années 1970.`] },
    { id: 'inf14', notion: 'inflation', enonce: r`Sur la diapositive « Inflation, PIB, et chômage », le prof écrit que pendant les récessions (chômage élevé), l'inflation est :`, choix: ['généralement plus basse', 'généralement plus élevée', 'sans lien avec le cycle économique'], bonne: 0,
      pourquoi: [r`Exemple : les années 1930 au Royaume-Uni, avec un chômage record et des prix en baisse.`, r`C'est l'inverse en règle générale. La diapositive suivante note bien des augmentations prononcées pendant les crises économiques, mais ce sont des pics, comme après les chocs pétroliers des années 1970 : ce n'est pas la règle.`, r`L'inflation varie avec le cycle : c'est un des points du résumé du cours.`] },
    { id: 'inf15', notion: 'inflation', enonce: r`Parmi ces tendances de l'inflation dans le monde depuis 1960, laquelle figure sur la diapositive « Tendances de l'inflation » ?`, choix: ['Une tendance générale à la baisse après les années 1970', 'Une tendance générale à la hausse après les années 1970', 'Une inflation généralement plus élevée dans les pays riches que dans les pays pauvres'], bonne: 0,
      pourquoi: [r`Les trois tendances du cours : des augmentations prononcées pendant les crises économiques, une tendance générale à la baisse après les années 1970, une inflation généralement plus élevée dans les pays pauvres.`, r`C'est l'inverse : les années 1970 sont le point haut, l'inflation recule ensuite.`, r`C'est l'inverse : depuis 2000, 2,2 % dans les pays riches de l'OCDE contre 6,0 % en Afrique subsaharienne.`] },
    { id: 'inf12', notion: 'inflation', ouverte: true, enonce: r`Définissez l'IPC et le déflateur du PIB, puis expliquez ce qui les distingue.`,
      modele: r`L'indice des prix à la consommation (IPC) mesure le niveau général des prix que les consommateurs paient pour les biens et services, taxes sur la consommation comprises. Il repose sur un panier représentatif et reflète le coût de la vie ; sa variation est la mesure la plus répandue de l'inflation. Le déflateur du PIB mesure le niveau des prix des biens produits dans le pays : c'est le ratio du PIB nominal au PIB réel, et il suit les prix de toutes les composantes du PIB. La différence : l'IPC suit ce qui est consommé par les ménages, donc il inclut les importations et exclut les exportations, alors que le déflateur suit ce qui est produit dans le pays, donc il inclut les exportations et exclut les importations.`,
      attendu: [r`IPC : prix payés par les <b>consommateurs</b>, <b>panier représentatif</b>, coût de la vie.`, r`Déflateur : prix de la <b>production domestique</b>, ratio <b>PIB nominal / PIB réel</b>.`, r`La différence : biens <b>consommés</b> (avec importations) contre biens <b>produits</b> (avec exportations).`] },
    { id: 'inf13', notion: 'inflation', ouverte: true, enonce: r`Le prix de ta barre chocolatée préférée passe de 0,50 € à 0,55 € en un an. Peut-on en conclure qu'il y a de l'inflation ? Comment le vérifier ?`,
      modele: r`Non, pas à partir d'un seul prix. L'inflation est une augmentation du niveau général des prix. La barre chocolatée a peut-être simplement renchéri par rapport aux autres biens, à cause d'un changement de l'offre ou de la demande sur ce marché. Pour le vérifier, il faut regarder un panier représentatif de tous les biens et services achetés par les ménages et comparer son prix à un an d'intervalle : c'est ce que fait l'indice des prix à la consommation. L'inflation se mesure par la variation de l'IPC.`,
      attendu: [r`Non : l'inflation concerne le <b>niveau général</b> des prix, pas un seul prix.`, r`Un prix isolé peut monter pour des raisons propres à son marché (prix relatif).`, r`La vérification : un <b>panier représentatif</b>, l'<b>IPC</b>, dont la variation mesure l'inflation.`] },
  ],
};
