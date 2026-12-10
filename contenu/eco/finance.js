// Séance 13 : le système financier. Banques, monnaie et marchés du crédit.
// Sources : diapositives « Unité 10 » (25 diapositives) et manuel CORE, unité 10,
// sections 10.1, 10.2, 10.7, 10.8, 10.9, 10.10 et 10.12 (notations du cours conservées).
import { fr, nb, tirer } from '../../outils.js';
const r = String.raw;

// Un bilan en colonnes : l'actif d'un côté, le passif de l'autre, la valeur nette à part.
const bilan = (titre, actif, passif, nette) => ({
  type: 'schema', forme: 'colonnes', titre,
  items: [{ nom: 'Actif', points: actif }, { nom: 'Passif', points: passif }, ...(nette ? [{ nom: 'Valeur nette', points: nette }] : [])],
});

// La frontière des possibles de Julia : 100 dollars plus tard, rien maintenant.
const frontiere = (plus = {}) => ({
  type: 'courbe', titre: 'La frontière des possibles de Julia', x: [0, 120], y: [0, 120], axes: ['maintenant', 'plus tard'],
  courbes: [{ f: (x, p) => 100 - (1 + p.r / 100) * x, nom: 'frontière des possibles', nomEn: .4, nomDessous: true }],
  params: [{ id: 'r', nom: r`taux d'intérêt $r$`, min: 0, max: 100, pas: 1, val: 10, unite: ' %' }],
  point: { x: 30, pas: 1, max: 100 },
  reperes: p => [{ x: 0, y: 100, nom: 'dotation de Julia', dessus: true }, { x: 100 / (1 + p.r / 100), y: 0 }],
  lecture: ({ x, y, p }) => {
    const un = 1 + p.r / 100, max = r`Emprunt maximal à ce taux : $\dfrac{100}{${fr(un)}} \approx ${fr(100 / un, 0)}$ dollars.`;
    return x <= Math.round(100 / un)
      ? r`Julia emprunte $${fr(x, 0)}$ dollars et rembourse $${fr(x, 0)} \times ${fr(un)} \approx ${fr(x * un, 0)}$ dollars.<small>Il lui reste environ $${fr(Math.max(0, y), 0)}$ dollars à consommer plus tard. ${max}</small>`
      : r`Impossible : il faudrait rembourser $${fr(x * un, 0)}$ dollars, plus que les $100$ dollars de revenu futur.<small>${max}</small>`;
  },
  ...plus,
});

// Taux de prêt bancaire = taux directeur + marge. Repères : chiffres de 2014 cités par le manuel (Royaume-Uni, Brésil).
const marge = (plus = {}) => ({
  type: 'courbe', titre: 'Taux directeur et taux de prêt bancaire', x: [0, 14], y: [0, 36], axes: ['taux directeur (%)', 'taux (%)'],
  courbes: [{ f: (x, p) => x + p.m, nom: 'taux de prêt bancaire', nomEn: .45 }, { f: x => x, nom: 'taux directeur', pointille: true, nomEn: .97, nomDessous: true }],
  params: [{ id: 'm', nom: 'marge des banques', min: 0, max: 25, pas: .5, val: 2.5, unite: ' pts' }],
  reperes: [{ x: .5, y: 3, nom: 'Royaume-Uni 2014', dessus: true }, { x: 11, y: 32, nom: 'Brésil 2014' }],
  point: { x: 6, min: 0, max: 14, pas: .25 },
  lecture: ({ x, y, p }) => r`Taux directeur ${nb(x, 2)} % + marge ${nb(p.m, 1)} points = taux de prêt bancaire ${nb(y, 2)} %<small>La banque centrale fixe le taux directeur ; la marge dépend des banques commerciales. Repères : chiffres de 2014 cités par CORE L'Économie, unité 10.</small>`,
  ...plus,
});

// Le marché de la monnaie de base. Le manuel le décrit sans le tracer : offre horizontale au taux choisi par la banque centrale,
// demande des banques qui augmente avec les transactions à régler. Pente de la demande et unités : illustration.
const marcheMonetaire = (plus = {}) => ({
  type: 'courbe', titre: 'Le marché de la monnaie de base', x: [0, 100], y: [0, 8], axes: ['base monétaire empruntée', "taux d'intérêt (%)"],
  courbes: [{ f: (q, p) => p.i, nom: 'offre de la banque centrale', nomEn: .97 }, { f: (q, p) => (p.t - q) / 10, nom: 'demande des banques', nomEn: .35 }],
  params: [{ id: 'i', nom: 'taux directeur', min: .5, max: 6, pas: .5, val: 2, unite: ' %' }, { id: 't', nom: 'transactions à régler', min: 70, max: 100, pas: 5, val: 70 }],
  reperes: p => [{ x: p.t - 10 * p.i, y: p.i, nom: 'équilibre' }],
  lecture: ({ p }) => r`Au taux directeur de ${nb(p.i)} %, les banques empruntent ${nb(p.t - 10 * p.i)} unités de base monétaire<small>La banque centrale fixe le prix (le taux) ; la quantité s'ajuste à la demande des banques. Forme d'illustration, unités arbitraires.</small>`,
  ...plus,
});

// Part de la base monétaire dans la monnaie au sens large avant la crise financière (fourchettes données par le manuel, unité 10).
const PART_BASE = [{ pays: 'Royaume-Uni', bas: 3, haut: 4 }, { pays: 'Afrique du Sud', bas: 6, haut: 8 }, { pays: 'Chine', bas: 8, haut: 10 }];
const partBase = (plus = {}) => ({
  type: 'suite', titre: 'Part de la base monétaire dans la monnaie au sens large', n: [1, 3], y: [0, 12], choisi: 1, axes: ['', '% de la monnaie au sens large'],
  etiX: x => (Number.isInteger(x) && PART_BASE[x - 1]?.pays) || '',
  u: n => (PART_BASE[n - 1].bas + PART_BASE[n - 1].haut) / 2,
  lecture: ({ n }) => r`${PART_BASE[n - 1].pays} : la base monétaire pèse ${PART_BASE[n - 1].bas} à ${PART_BASE[n - 1].haut} % de la monnaie au sens large<small>Avant la crise financière. Barre au milieu de la fourchette donnée par CORE L'Économie, unité 10. Le reste, au moins 90 %, est de la monnaie bancaire.</small>`,
  ...plus,
});

/* ---------- Graphiques des questions d'interprétation (versions figées : rien à régler, aucune valeur affichée) ---------- */
const PART_BASE_FIGEE = partBase({ choisi: 2, lecture: () => r`Base monétaire en % de la monnaie au sens large, avant la crise financière<small>Barre au milieu de la fourchette donnée par CORE L'Économie, unité 10.</small>` });
const frontiereFixe = (taux, plus = {}) => ({
  type: 'courbe', titre: 'La frontière des possibles de Julia', x: [0, 120], y: [0, 120], axes: ['consommation maintenant ($)', 'consommation plus tard ($)'],
  courbes: taux.map((t, k) => ({ f: x => 100 - (1 + t / 100) * x, nom: `taux de ${t} %`, nomEn: k ? .3 : .62, pointille: k > 0, nomDessous: !k })),
  reperes: [{ x: 0, y: 100, nom: 'dotation de Julia', dessus: true }],
  lecture: () => r`Julia n'a rien maintenant et recevra 100 dollars plus tard<small>D'après CORE L'Économie, figure 10.2 (diapositive « Emprunt »).</small>`,
  ...plus,
});
const perte = (capitaux, plus = {}) => ({
  type: 'courbe', titre: "Valeur nette d'une banque après une perte sur l'actif", x: [0, 14], y: [-8, 12], axes: ["perte sur l'actif (%)", 'valeur nette'],
  courbes: capitaux.map((k, i) => ({ f: x => k - x, nom: capitaux.length > 1 ? `banque ${'AB'[i]}` : 'valeur nette', nomEn: i ? .25 : .15, pointille: i > 0 })),
  lecture: () => r`Banque${capitaux.length > 1 ? 's' : ''} de 100 d'actif<small>Graphique d'illustration du ratio de levier (CORE L'Économie, unité 10).</small>`,
  ...plus,
});
const margeFixe = (m, plus = {}) => marge({
  courbes: [{ f: x => x + m, nom: 'taux de prêt bancaire', nomEn: .45 }, { f: x => x, nom: 'taux directeur', pointille: true, nomEn: .97, nomDessous: true }],
  params: undefined, point: undefined,
  lecture: () => r`Droite pleine : taux de prêt bancaire ; pointillé : taux directeur<small>Repères : chiffres de 2014 cités par CORE L'Économie, unité 10.</small>`,
  ...plus,
});
const marcheFixe = (plus = {}) => marcheMonetaire({
  courbes: [{ f: () => 2, nom: 'offre de la banque centrale', nomEn: .97 }, { f: q => (70 - q) / 10, nom: 'demande des banques', nomEn: .35 }],
  params: undefined, reperes: [{ x: 50, y: 2, nom: 'équilibre' }],
  lecture: () => r`Le marché de la monnaie de base<small>Forme d'illustration, unités arbitraires.</small>`,
  ...plus,
});
const JULIA_BILANS = { type: 'schema', forme: 'colonnes', titre: 'Les bilans de Julia (emprunt de 58 dollars à 10 %)', items: [
  { nom: 'Maintenant, avant consommation', points: [`Actif : liquidité 58 dollars`, `Passif : prêt 58 dollars`, `Valeur nette : 0 dollar`] },
  { nom: 'Maintenant, après consommation', points: [`Actif : liquidité 0 dollar`, `Passif : prêt 58 dollars`, `Valeur nette : −58 dollars`] },
  { nom: 'Plus tard, avant consommation', points: [`Actif : liquidité 100 dollars`, `Passif : prêt 64 dollars`, `Valeur nette : 36 dollars`] },
] };
const BONUS_PRET = bilan('La banque Bonus après le prêt à Gino', [`Base monétaire : 20 dollars`, `Prêt de la banque : 100 dollars`, `<b>Total : 120 dollars</b>`], [`Remboursable à vue à Gino : 120 dollars (dont 20 dollars déposés avant le prêt)`]);
const BANQUE_SIMPLE = bilan('Bilan simplifié d\'une banque (en % du bilan)',
  [`Liquidités et réserves à la banque centrale : 2`, `Actifs financiers : 30`, `Prêts aux autres banques : 11`, `Prêts aux ménages et aux entreprises : 55`, `Actifs fixes : 2`, `<b>Total : 100</b>`],
  [`Dépôts : 50`, `Emprunts garantis : 30`, `Emprunts non garantis : 16`, `<b>Total : 96</b>`], [`100 − 96 = 4`]);
const BARCLAYS = bilan('Barclays, 2006 (millions de livres)',
  [`Réserves à la banque centrale : 7 345`, `Prêts (par exemple hypothèques) : 313 226`, `Autres actifs : 676 216`, `<b>Total : 996 787</b>`],
  [`Dépôts : 336 316`, `Autres dettes : 633 081`, `<b>Total : 969 397</b>`], [`Capitaux propres : 27 390`]);
const BAIGNOIRE = { type: 'schema', forme: 'colonnes', titre: 'L\'analogie de la baignoire (figure 10.1)', items: [
  { nom: 'Ce qui entre', points: [`Le robinet : le revenu brut`] },
  { nom: 'Le niveau d\'eau', points: [`La richesse`] },
  { nom: 'Ce qui sort', points: [`L'évaporation : la dépréciation`, `Le siphon : la consommation`] },
] };

export default {
  id: 'finance',
  nom: 'Banques, monnaie et crédit',
  quoi: "Emprunter, épargner, la création monétaire par les banques, et leurs risques.",
  figure: 'reseau',
  notions: [
    /* ------------------------------------------------------------------ */
    {
      id: 'monnaie', nom: 'La monnaie',
      etapes: [
        { titre: 'Les questions du chapitre',
          texte: r`<p class="idee">La monnaie sert de moyen d'échange dans la plupart des marchés. Ce chapitre explique d'où elle vient et qui la fabrique.</p>
            <p>Le cours pose trois questions :</p>
            <ul><li>Comment les banques créent-elles la monnaie ?</li>
            <li>Comment le système bancaire influe-t-il sur les choix de consommation ?</li>
            <li>Quelles sont les limitations du système bancaire ?</li></ul>
            <p>Et il annonce trois objectifs :</p>
            <ul><li>modéliser les décisions individuelles d'emprunter, d'épargner et d'investir ;</li>
            <li>comprendre le rôle des banques commerciales et de la banque centrale dans l'économie ;</li>
            <li>expliquer comment les banques produisent la monnaie, et les risques auxquels elles font face et qu'elles engendrent.</li></ul>
            <p>Clique sur chaque étape pour voir le chemin de la séance.</p>`,
          visuel: { type: 'schema', forme: 'etapes', titre: 'Le fil de la séance', items: [
            { nom: 'Monnaie, richesse, revenu', detail: `Les mots de base : un moyen d'échange, un stock, un flux.` },
            { nom: 'Emprunter', detail: `Emprunter et prêter déplacent le pouvoir d'achat dans le temps. Le taux d'intérêt en est le prix.` },
            { nom: 'Le bilan', detail: `Actif, passif, valeur nette : l'outil pour suivre qui possède quoi et qui doit quoi.` },
            { nom: 'Banques et création monétaire', detail: `Les banques commerciales créent de la monnaie en accordant des prêts. La banque centrale crée la monnaie légale.` },
            { nom: 'Les risques', detail: `Risque de défaut, risque de liquidité, ruée bancaire, crise bancaire.` },
            { nom: 'Les taux d\'intérêt', detail: `Le marché monétaire, le taux directeur de la banque centrale, le taux des prêts bancaires.` },
            { nom: 'Le bilan d\'une banque', detail: `Capitaux propres, insolvabilité, ratio de levier.` },
            { nom: 'Le rationnement du crédit', detail: `Pourquoi ceux qui ont peu de richesse empruntent plus cher, ou pas du tout.` },
          ] } },
        { titre: 'La monnaie, c\'est quoi ?',
          texte: r`<div class="regle"><b>Monnaie :</b> moyen d'échange utilisé pour acheter des biens et des services.</div>
            <p>Exemples du cours : les billets, les dépôts bancaires, les chèques.</p>
            <p>Le manuel précise : la monnaie est acceptée <b>parce que d'autres peuvent l'utiliser aux mêmes fins</b>. Ce « parce que » fait toute la différence avec le troc.</p>
            <div class="piege"><b>Piège.</b> La monnaie ne se réduit pas aux billets et aux pièces. L'argent sur ton compte courant est de la monnaie, et c'est même la plus grande partie.</div>`,
          visuel: { type: 'schema', forme: 'colonnes', items: [
            { nom: 'Troc', points: [`J'échange mes pommes contre tes oranges parce que je veux des oranges`, `Il faut trouver quelqu'un qui veut exactement ce que j'ai`, `Rôle limité dans les économies modernes`] },
            { nom: 'Monnaie', points: [`J'accepte ton billet parce que je pourrai payer quelqu'un d'autre avec`, `Presque tout le monde l'accepte`, `Beaucoup plus d'échanges deviennent possibles`] },
          ] } },
        { titre: 'Elle transfère du pouvoir d\'achat',
          texte: r`<p class="idee">La monnaie permet de transférer du <b>pouvoir d'achat</b> entre individus.</p>
            <p>Quand tu paies un commerçant, tu lui donnes la capacité d'acheter autre chose plus tard. Cela marche même quand le paiement arrive à une date ultérieure : un chèque encaissé plus tard, un débit de carte de crédit en fin de mois.</p>
            <div class="regle">Pour que la monnaie fonctionne, tous doivent avoir <b>confiance</b> que les autres accepteront la monnaie comme paiement.</div>
            <p>En général, cette confiance vient des États et des banques.</p>` },
        { titre: 'La preuve par l\'Irlande de 1970',
          texte: r`<p class="idee">Que se passe-t-il quand les banques ferment pendant six mois ? L'Irlande a fait l'expérience en 1970.</p>
            <p>Clique sur chaque étape.</p>
            <p class="note">Morale : est monnaie tout ce qui est accepté comme moyen de paiement. Sans confiance, rien ne circule.</p>`,
          visuel: { type: 'schema', forme: 'etapes', titre: 'La fermeture des banques irlandaises', items: [
            { nom: 'Les banques ferment', detail: `À la suite d'une grève, toutes les agences ferment le 1er mai 1970. Elles ne rouvrent que le 18 novembre, six mois et demi plus tard.` },
            { nom: 'Le problème', detail: `Billets et pièces ne représentent qu'environ un tiers de la monnaie en circulation. Les deux tiers restants sont des dépôts bancaires, devenus inaccessibles.` },
            { nom: 'Les chèques circulent quand même', detail: `Les patrons de pubs et les commerçants connaissent leurs clients. Ils acceptent leurs chèques, alors qu'aucune banque ne peut les encaisser, puis les réutilisent pour payer à leur tour.` },
            { nom: 'Le résultat', detail: `Environ cinq milliards de livres de chèques sont émis sans être encaissés. L'économie continue de croître au même rythme qu'avant.` },
          ] } },
        { titre: 'Trois mots à ne pas mélanger',
          texte: r`<p>Dans la vie courante, « avoir de l'argent » veut tout dire. En économie, il y a trois notions distinctes.</p>
            <ul><li><b>Monnaie :</b> un moyen d'échange (ce avec quoi on paie).</li>
            <li><b>Richesse :</b> un stock (tout ce qu'on possède, moins ce qu'on doit).</li>
            <li><b>Revenu :</b> un flux (ce qu'on reçoit pendant une période).</li></ul>
            <div class="piege"><b>Piège.</b> Quelqu'un peut être riche (une maison, des terres) et avoir très peu de monnaie sur son compte. Les deux notions suivantes sont détaillées dans la leçon d'après.</div>` },
        { titre: 'À toi',
          question: { enonce: r`Dans un camp de prisonniers, les cigarettes servent à payer la nourriture et les services, y compris entre non-fumeurs. Selon le cours, qu'est-ce qui en fait une monnaie ?`, choix: [r`chacun les accepte parce qu'il compte sur le fait que les autres les accepteront à leur tour`, r`elles ont une valeur d'usage pour les fumeurs : c'est cette valeur qui garantit l'échange`, r`rien : seule la monnaie légale, que la loi oblige à accepter, est une vraie monnaie`], bonne: 0,
            pourquoi: [r`C'est la condition du cours : la monnaie fonctionne quand tous ont confiance que les autres l'accepteront comme paiement. Un non-fumeur accepte des cigarettes pour payer quelqu'un d'autre ensuite.`,
              r`C'est la logique du troc (j'accepte des oranges parce que je veux des oranges). Ici, même les non-fumeurs les acceptent : ce n'est pas leur usage qui compte, c'est qu'on pourra les réutiliser.`,
              r`La monnaie légale n'est qu'une partie de la monnaie. Les dépôts et les chèques en sont aussi ; en Irlande en 1970, des chèques non encaissables ont servi de monnaie. Est monnaie ce qui est accepté comme moyen de paiement.`] } },
      ],
      formules: [
        { titre: 'Monnaie', quand: `Moyen d'échange utilisé pour acheter des biens et des services (billets, dépôts bancaires, chèques…), accepté parce que d'autres peuvent l'utiliser aux mêmes fins.`, mots: 'monnaie définition moyen échange paiement' },
        { titre: 'Rôle de la monnaie', quand: `Elle permet de transférer du pouvoir d'achat entre individus, même quand le paiement a lieu à une date ultérieure.`, mots: 'pouvoir achat transfert monnaie' },
        { titre: 'Condition : la confiance', quand: `Tous doivent avoir confiance que les autres accepteront la monnaie comme paiement. Les États et les banques offrent généralement cette confiance.`, mots: 'confiance monnaie condition' },
        { titre: 'Irlande, 1970', quand: `Banques fermées du 1er mai au 18 novembre. Les chèques ont circulé comme de la monnaie grâce à la confiance entre patrons de pubs, commerçants et clients. L'économie a continué de croître.`, mots: 'irlande pubs chèques grève banques exemple' },
      ],
      cartes: [
        { recto: r`Définition de la monnaie ?`, verso: r`Un moyen d'échange utilisé pour acheter des biens et des services, accepté parce que d'autres peuvent l'utiliser aux mêmes fins.` },
        { recto: r`Trois formes de monnaie citées dans le cours ?`, verso: r`Les billets, les dépôts bancaires, les chèques.` },
        { recto: r`Que permet de transférer la monnaie ?`, verso: r`Du pouvoir d'achat entre individus.` },
        { recto: r`Quelle condition pour que la monnaie fonctionne ?`, verso: r`La confiance : chacun doit compter sur le fait que les autres l'accepteront comme paiement.` },
        { recto: r`Que montre la fermeture des banques irlandaises en 1970 ?`, verso: r`Que tout ce qui est accepté comme moyen de paiement est de la monnaie : des chèques non encaissables ont circulé grâce à la confiance.` },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'richesse', nom: 'Richesse, revenu, épargne',
      etapes: [
        { titre: 'Stock ou flux ?',
          texte: r`<p class="idee">Un stock se mesure à un instant. Un flux se mesure sur une période.</p>
            <div class="regle"><b>Richesse :</b> stock de biens possédés, ou valeur de ce stock.<br><b>Revenu :</b> monnaie reçue au cours d'une période de temps (flux).</div>
            <p>« J'ai 20 000 euros de patrimoine » est un stock. « Je gagne 2 000 euros par mois » est un flux : sans le « par mois », la phrase ne veut rien dire.</p>`,
          visuel: { type: 'schema', forme: 'colonnes', items: [
            { nom: 'Stock', points: [`Mesuré à un instant donné`, `Ses unités ne dépendent pas du temps`, `Exemple : la richesse`] },
            { nom: 'Flux', points: [`Mesuré par unité de temps`, `Par an, par mois, par heure`, `Exemples : le revenu, la consommation, la dépréciation`] },
          ] } },
        { titre: 'Ce que contient la richesse',
          texte: r`<p>Le cours détaille le calcul :</p>
            <div class="regle"><b>Richesse</b> = bâtiments, terrains, machines, biens d'équipement <b>− dettes envers les autres + créances</b></div>
            <p>Une créance, c'est ce que les autres te doivent. Une façon simple de voir la richesse : c'est le maximum que tu pourrais consommer sans emprunter, après avoir payé toutes tes dettes et récupéré tout ce qu'on te doit.</p>
            <p>Le revenu, lui, vient de trois sources : les revenus perçus sur les marchés, ceux des investissements, et ceux versés par l'État.</p>
            <p class="note">Le manuel ajoute que la santé ou les compétences (le capital humain) sont parfois comptées comme une richesse au sens large. Dans cette unité, on garde le sens étroit : la richesse matérielle.</p>` },
        { titre: 'La baignoire',
          texte: r`<p class="idee">Imagine une baignoire. L'eau qu'elle contient est la richesse. Ce qui coule dedans et ce qui en sort sont des flux.</p>
            <p>Le robinet apporte le revenu brut. Une partie de l'eau s'évapore : c'est la dépréciation. Le siphon évacue la consommation.</p>
            <p>Le niveau monte quand il entre plus d'eau qu'il n'en sort.</p>`,
          visuel: { type: 'schema', forme: 'colonnes', titre: 'L\'analogie de la baignoire', items: [
            { nom: 'Ce qui entre (flux)', points: [`Le robinet : le <b>revenu brut</b>`, `Mesuré en litres par minute`] },
            { nom: 'Le niveau d\'eau (stock)', points: [`La <b>richesse</b>`, `Mesurée en litres, à un instant donné`] },
            { nom: 'Ce qui sort (flux)', points: [`L'évaporation : la <b>dépréciation</b>`, `Le siphon : la <b>consommation</b>`] },
          ] } },
        { titre: 'Dépréciation et revenu net',
          texte: r`<div class="regle"><b>Dépréciation :</b> réduction de la valeur d'un stock de richesse au fil du temps.</div>
            <p>Une voiture ou une machine perd de la valeur parce qu'on s'en sert (usure) ou simplement parce que le temps passe (obsolescence).</p>
            <div class="regle">$$\text{revenu net} = \text{revenu brut} - \text{dépréciation}$$</div>
            <p>Le <b>revenu net</b> est le montant maximum que l'on pourrait consommer sans épuiser son patrimoine. Si tu consommes exactement ton revenu net, ta richesse ne bouge pas.</p>
            <p class="note">Dans la formule de la diapositive, le prof écrit « amortissement » à la place de « dépréciation » : c'est la même chose.</p>` },
        { titre: 'Exemple résolu : M. Bond',
          texte: r`<p>M. Bond a un revenu marchand de 40 000 livres par an, taxé à 30 %. Son matériel se déprécie de 5 000 livres par an. Quel est son revenu net ?</p>`,
          lignes: [
            [r`On retire l'impôt de 30 % : il garde 70 % de son revenu. C'est son revenu disponible, que le manuel prend comme revenu brut.`, r`40\,000 \times 0{,}7 = 28\,000`],
            [r`On retire la dépréciation.`, r`28\,000 - 5\,000 = 23\,000`],
            [r`Son revenu net est de 23 000 livres : s'il consomme cette somme, sa richesse reste inchangée.`, ''],
            [r`S'il consomme moins, la différence est de l'épargne et sa richesse augmente.`, ''],
          ] },
        { titre: 'Épargne et investissement',
          texte: r`<div class="regle"><b>Épargne :</b> revenu qui n'est pas consommé.<br><b>Investissement :</b> dépenses en biens d'équipement nouvellement produits.</div>
            <p>Quand la consommation est inférieure au revenu net, il y a épargne et la richesse augmente. La richesse est l'accumulation de l'épargne passée et présente.</p>
            <p>Le cours donne aussi le mot <b>revenus</b> au sens de revenus d'activité : salaires, traitements et autres revenus du travail.</p>
            <div class="piege"><b>Piège.</b> Dans le langage courant, acheter des actions, c'est « investir ». En économie, non : c'est une forme d'<b>épargne</b>. L'investissement, c'est l'achat de machines, d'équipements ou de bâtiments neufs.</div>`,
          visuel: { type: 'schema', forme: 'colonnes', items: [
            { nom: 'Épargne', points: [`Laisser son revenu sur un compte bancaire`, `Acheter des actions`, `Acheter des obligations d'État`] },
            { nom: 'Investissement', points: [`Acheter une machine neuve`, `Acheter du matériel pour développer son entreprise`, `Construire un bâtiment ou un logement neuf`] },
          ] } },
        { titre: 'À toi',
          question: { enonce: r`Dans la baignoire, le robinet coule plus fort que le siphon n'évacue. Le niveau d'eau, c'est-à-dire la richesse, monte-t-il forcément ?`, choix: [r`non : il ne monte que si le robinet dépasse l'évaporation et le siphon réunis`, r`oui : le revenu dépasse la consommation, donc le ménage épargne`, r`non : le niveau ne dépend que de l'évaporation, pas du robinet`, r`oui, sauf si le ménage a emprunté pour remplir la baignoire`], bonne: 0,
            pourquoi: [r`L'évaporation (la dépréciation) sort aussi. Le niveau monte seulement si le revenu brut dépasse consommation et dépréciation, c'est-à-dire si l'on consomme moins que le revenu net.`,
              r`C'est le piège : consommer moins que le revenu <b>brut</b> ne suffit pas. Il faut consommer moins que le revenu <b>net</b>.`,
              r`Le robinet (le revenu brut) fait monter le niveau ; l'évaporation et le siphon le font baisser. Les trois comptent.`,
              r`Emprunter ne change pas la richesse : actif et passif augmentent du même montant. Ce n'est pas un flux de la baignoire.`] } },
      ],
      formules: [
        { titre: 'Richesse (stock)', quand: `Stock de biens possédés ou valeur de ce stock : bâtiments, terrains, machines, biens d'équipement, moins les dettes envers les autres, plus les créances.`, mots: 'richesse stock patrimoine dettes créances' },
        { titre: 'Revenu (flux)', quand: `Monnaie reçue au cours d'une période de temps : revenus perçus sur les marchés, revenus d'investissements, revenus versés par l'État.`, mots: 'revenu flux période' },
        { tex: r`\text{revenu net} = \text{revenu brut} - \text{dépréciation}`, quand: `Le revenu net est le maximum que l'on peut consommer sans épuiser son patrimoine. Dépréciation = amortissement sur la diapositive.`, mots: 'revenu net brut dépréciation amortissement' },
        { titre: 'Dépréciation', quand: `Réduction de la valeur d'un stock de richesse au fil du temps, par l'usure ou par l'obsolescence. C'est un flux négatif.`, mots: 'dépréciation amortissement usure' },
        { titre: 'Revenus (d\'activité)', quand: `Salaires, traitements et autres revenus du travail. À ne pas confondre avec le revenu au sens large, qui compte aussi les revenus d'investissements et ceux versés par l'État.`, mots: 'revenus activité salaires traitements travail' },
        { titre: 'Épargne', quand: `Revenu qui n'est pas consommé. Quand la consommation est inférieure au revenu net, la richesse augmente.`, mots: 'épargne consommation richesse' },
        { titre: 'Investissement', quand: `Dépenses en biens d'équipement nouvellement produits (machines, équipements, bâtiments). Acheter des actions n'est pas un investissement au sens économique.`, mots: 'investissement équipement machines actions' },
      ],
      cartes: [
        { recto: r`Richesse : stock ou flux ?`, verso: r`Un stock : elle se mesure à un instant donné.` },
        { recto: r`Revenu : stock ou flux ?`, verso: r`Un flux : il se mesure sur une période (par mois, par an).` },
        { recto: r`Revenu net = ?`, verso: r`Revenu brut moins la dépréciation. C'est le maximum consommable sans entamer sa richesse.` },
        { recto: r`Dans la baignoire, que sont le robinet, l'évaporation et le siphon ?`, verso: r`Le revenu brut, la dépréciation et la consommation. L'eau contenue est la richesse.` },
        { recto: r`Que désigne « revenus » (revenus d'activité) dans le cours ?`, verso: r`Les salaires, traitements et autres revenus du travail.` },
        { recto: r`Définition économique de l'investissement ?`, verso: r`Les dépenses en biens d'équipement nouvellement produits.` },
        { recto: r`Acheter des actions : épargne ou investissement ?`, verso: r`De l'épargne. L'investissement désigne l'achat de biens d'équipement neufs.` },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'emprunt', nom: 'Emprunter et le taux d\'intérêt',
      etapes: [
        { titre: 'Maintenant ou plus tard ?',
          texte: r`<p class="idee">Il y a un compromis entre la consommation de biens maintenant et plus tard.</p>
            <div class="regle">Le <b>coût d'opportunité</b> d'avoir plus de marchandises maintenant, c'est d'avoir moins de marchandises plus tard.</div>
            <p>L'emprunt et le prêt permettent de réorganiser notre capacité d'achat de biens et de services au fil du temps.</p>
            <p>Emprunter permet d'acheter plus maintenant, au prix d'acheter moins plus tard.</p>` },
        { titre: 'Julia n\'a rien aujourd\'hui',
          texte: r`<p>Julia n'a pas d'argent maintenant. Elle sait qu'elle recevra 100 dollars plus tard (son salaire, ou sa récolte). C'est sa <b>dotation initiale</b>.</p>
            <p>Pour consommer dès maintenant, elle emprunte.</p>`,
          lignes: [
            [r`Elle emprunte 91 dollars et promet de rendre les 100 dollars qu'elle aura plus tard.`, ''],
            [r`Ce qu'elle rembourse, c'est la somme empruntée (le principal) plus les intérêts au taux $r$.`, r`\text{remboursement} = 91 + 91\,r = 91\,(1+r)`],
            [r`Ce remboursement vaut 100 dollars. On en tire le taux.`, r`r = \dfrac{100}{91} - 1 \approx 0{,}10 = 10\,\%`],
            [r`Avec le même taux, elle peut emprunter moins : 70 dollars, à rembourser 77.`, r`70 \times 1{,}10 = 77`],
            [r`Il lui reste alors 23 dollars à dépenser plus tard.`, r`100 - 77 = 23`],
          ] },
        { titre: 'Le taux d\'intérêt est un prix',
          texte: r`<div class="regle"><b>Taux d'intérêt ($r$) :</b> le prix à payer pour faire avancer un certain pouvoir d'achat dans le temps.</div>
            <div class="regle">$$\text{remboursement} = \text{principal} \times (1+r)$$</div>
            <p>Avec $r = 10\,\%$, chaque dollar dépensé maintenant coûte $1{,}10$ dollar de consommation future.</p>
            <p>Le cours note que $(1+r)$ est le compromis entre la consommation actuelle et future. Le manuel l'appelle le <b>taux marginal de transformation</b> (MRT sur la diapositive) : pour avoir une unité de bien maintenant, il faut renoncer à $1+r$ unités plus tard.</p>` },
        { titre: 'La frontière des possibles',
          texte: r`<p class="idee">Chaque point de la droite est une combinaison que Julia peut s'offrir : tant maintenant, tant plus tard.</p>
            <p>Fais glisser le point pour choisir combien elle emprunte. À 10 %, tu retrouves les points du cours : 30 maintenant et 67 plus tard, 70 maintenant et 23 plus tard, 91 maintenant et rien plus tard.</p>
            <p>La pente de la droite vaut $-(1+r)$. Tout ce qui est sous la droite est possible : c'est l'ensemble des possibles.</p>
            <p class="note">Bouge ensuite le curseur du taux : la droite pivote autour de la dotation de Julia.</p>`,
          visuel: frontiere() },
        { titre: 'Quand le taux monte',
          texte: r`<p>À Chambar, au Pakistan, les fermiers empruntent à 78 % par an en moyenne. Que devient Julia à ce taux ?</p>
            <ul><li>Elle ne peut plus emprunter que <b>56 dollars</b> au maximum : les intérêts sur 56 dollars font 44 dollars, et $56 + 44 = 100$, soit tout son revenu futur.</li>
            <li>Sa frontière des possibles <b>pivote vers l'intérieur</b>.</li>
            <li>Son ensemble des possibles <b>se réduit</b>.</li></ul>
            <p>Le prix pour ramener du pouvoir d'achat vers le présent a augmenté, donc sa capacité à consommer maintenant a diminué.</p>
            <p class="note">Le prêteur, lui, gagne à un taux plus élevé, tant que le prêt est remboursé. Il y a donc un conflit d'intérêts entre prêteur et emprunteur.</p>`,
          visuel: frontiere({
            courbes: [{ f: (x, p) => 100 - (1 + p.r / 100) * x, nom: 'frontière des possibles', nomEn: .3, nomDessous: true }, { f: x => 100 - 1.1 * x, nom: 'à 10 %', pointille: true, nomEn: .66 }],
            params: [{ id: 'r', nom: r`taux d'intérêt $r$`, min: 0, max: 100, pas: 1, val: 78, unite: ' %' }],
          }) },
        { titre: 'À toi',
          question: { enonce: r`Julia n'a rien maintenant et recevra un revenu plus tard. Si elle emprunte un peu plus maintenant, que devient sa consommation plus tard ?`, choix: [r`elle baisse de plus que la somme empruntée en plus, à cause des intérêts`, r`elle baisse exactement de la somme empruntée en plus`, r`elle ne change pas, puisque son revenu futur est le même`, r`elle baisse seulement du montant des intérêts en plus`], bonne: 0,
            pourquoi: [r`Chaque dollar emprunté en plus doit être rendu avec les intérêts : il coûte $1 + r$ dollars de consommation future. C'est la pente de la frontière des possibles.`,
              r`Ce serait vrai avec un taux nul. Avec un taux positif, elle rend le dollar <b>et</b> les intérêts.`,
              r`Son revenu futur est le même, mais une plus grande part sert à rembourser : il lui reste moins à consommer.`,
              r`Elle doit aussi rendre le principal, pas seulement les intérêts.`] } },
      ],
      formules: [
        { titre: 'Taux d\'intérêt (r)', quand: `Le prix à payer pour faire avancer un certain pouvoir d'achat dans le temps, du futur vers le présent.`, mots: 'taux intérêt prix définition' },
        { tex: r`\text{remboursement} = \text{principal} \times (1+r)`, quand: `Ce que l'emprunteur rend : la somme empruntée plus les intérêts. Exemple : 70 dollars à 10 % donnent 77 dollars.`, mots: 'remboursement principal intérêts' },
        { tex: r`r = \dfrac{\text{remboursement}}{\text{principal}} - 1`, quand: `Retrouver le taux à partir de ce qui est emprunté et rendu. Exemple : 100 sur 91, moins 1, donne environ 10 %.`, mots: 'taux calcul remboursement principal' },
        { titre: '(1 + r) : le compromis présent-futur', quand: `Taux marginal de transformation (MRT) : pour une unité de bien en plus maintenant, il faut renoncer à 1 + r unités plus tard. C'est la pente de la frontière des possibles, en valeur absolue.`, mots: 'taux marginal transformation MRT compromis pente' },
        { titre: 'Hausse du taux d\'intérêt', quand: `La frontière des possibles de l'emprunteur pivote vers l'intérieur et l'ensemble des possibles se réduit. Julia : 91 dollars au maximum à 10 %, 56 dollars à 78 %.`, mots: 'hausse taux frontière possibles pivote' },
      ],
      cartes: [
        { recto: r`Définition du taux d'intérêt ?`, verso: r`Le prix à payer pour faire avancer un certain pouvoir d'achat dans le temps.` },
        { recto: r`Quel est le coût d'opportunité de consommer plus maintenant ?`, verso: r`Consommer moins plus tard.` },
        { recto: r`Que représente $(1+r)$ ?`, verso: r`Le compromis entre consommation actuelle et future (taux marginal de transformation) : une unité maintenant coûte $1+r$ unités plus tard.` },
        { recto: r`Pourquoi peut-on emprunter moins que son revenu futur ?`, verso: r`Il faut rendre le principal plus les intérêts : principal $\times (1+r)$ ne peut pas dépasser le revenu futur. Plus le taux est élevé, moins on peut emprunter.` },
        { recto: r`Que fait une hausse du taux d'intérêt à la frontière des possibles de l'emprunteur ?`, verso: r`Elle pivote vers l'intérieur : l'ensemble des possibles se réduit.` },
        { recto: r`Que rembourse un emprunteur ?`, verso: r`Le principal plus les intérêts : principal $\times (1+r)$.` },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'bilan', nom: 'Le bilan',
      etapes: [
        { titre: 'À quoi sert un bilan',
          texte: r`<p class="idee">Un bilan résume ce qu'un ménage ou une entreprise possède, et ce qu'il ou elle doit aux autres.</p>
            <div class="regle"><b>Actif :</b> toute valeur qui est possédée.<br><b>Passif :</b> toute valeur due à d'autres.<br><b>Valeur nette</b> = actif − passif</div>
            <p>L'actif comprend aussi ce que les autres te doivent (tes créances). La valeur nette, c'est ta richesse.</p>`,
          visuel: bilan('Lire un bilan',
            [`Ce que tu possèdes`, `Ce que les autres te doivent`, `Exemples : liquidités, dépôt bancaire, maison`],
            [`Ce que tu dois aux autres`, `Exemple : un prêt à rembourser`],
            [`Actif − passif`, `C'est la richesse`]) },
        { titre: 'L\'identité du bilan',
          texte: r`<p>Par définition, les deux côtés d'un bilan sont toujours égaux :</p>
            <div class="regle">$$\text{actif} \equiv \text{passif} + \text{valeur nette}$$</div>
            <p>Le signe $\equiv$ signale une <b>identité comptable</b> : l'égalité est vraie par construction, pas par hasard.</p>
            <p>Exemple inventé pour s'entraîner : Léa possède un appartement qui vaut 200 000 euros et a 10 000 euros sur son compte. Elle doit encore 150 000 euros à sa banque.</p>`,
          lignes: [
            [r`Son actif : tout ce qu'elle possède.`, r`200\,000 + 10\,000 = 210\,000`],
            [r`Son passif : ce qu'elle doit.`, r`150\,000`],
            [r`Sa valeur nette : la différence.`, r`210\,000 - 150\,000 = 60\,000`],
            [r`On vérifie l'identité.`, r`210\,000 = 150\,000 + 60\,000 \;\checkmark`],
          ] },
        { titre: 'Emprunter ne change pas la richesse',
          texte: r`<div class="regle">La richesse, ou valeur nette, <b>ne change pas</b> quand on emprunte ou qu'on prête.</div>
            <p>Un prêt ajoute des éléments à l'actif <b>et</b> au passif du bilan :</p>
            <ul><li>l'argent emprunté (du cash) est un actif ;</li><li>la dette est un passif de valeur égale.</li></ul>
            <p>Reprends Julia. Elle n'a rien, puis elle emprunte 58 dollars à 10 %. Avant de dépenser quoi que ce soit, voici son bilan.</p>`,
          visuel: bilan('Julia, maintenant, avant consommation', [`Liquidité : 58 dollars`], [`Prêt : 58 dollars`], [`58 − 58 = 0 dollar`, `La même qu'avant l'emprunt`]) },
        { titre: 'Les quatre bilans de Julia',
          texte: r`<p>Ce qui fait bouger la valeur nette, ce n'est pas l'emprunt. C'est ce qu'elle consomme et ce qu'elle gagne.</p>`,
          lignes: [
            [r`<b>Maintenant, avant consommation.</b> Elle détient 58 dollars et en doit 58.`, r`58 - 58 = 0`],
            [r`<b>Maintenant, après consommation.</b> Elle a dépensé les 58 dollars, la dette reste.`, r`0 - 58 = -58`],
            [r`<b>Plus tard, avant consommation.</b> Elle reçoit 100 dollars de revenu. Avec les intérêts, la dette vaut 64 dollars ($58 \times 1{,}10 \approx 64$).`, r`100 - 64 = 36`],
            [r`<b>Plus tard, après consommation.</b> Elle consomme 36 dollars et garde 64 dollars pour rembourser.`, r`64 - 64 = 0`],
          ],
          visuel: { type: 'schema', forme: 'colonnes', titre: 'Les trois moments suivants', items: [
            { nom: 'Maintenant, après consommation', points: [`Actif : 0`, `Passif : prêt de 58 dollars`, `Valeur nette : −58 dollars`] },
            { nom: 'Plus tard, avant consommation', points: [`Actif : 100 dollars`, `Passif : prêt de 64 dollars`, `Valeur nette : 36 dollars`] },
            { nom: 'Plus tard, après consommation', points: [`Actif : 64 dollars`, `Passif : prêt de 64 dollars`, `Valeur nette : 0 dollar`] },
          ] } },
        { titre: 'Ce qui change la valeur nette, et ce qui ne la change pas',
          texte: r`<p>Retour à la baignoire : la valeur nette est le niveau d'eau.</p>
            <ul><li>Le <b>revenu</b> la fait monter.</li><li>La <b>consommation</b> et la <b>dépréciation</b> la font baisser.</li>
            <li><b>Emprunter</b> ne la change pas : actif et passif augmentent du même montant.</li>
            <li><b>Prêter</b> ne la change pas non plus : tu remplaces des liquidités par une créance de même valeur, ton actif total reste le même.</li></ul>
            <div class="piege"><b>Piège.</b> « J'ai emprunté 10 000 euros, donc je suis plus riche de 10 000 euros. » Faux : tu as 10 000 euros de plus à l'actif, et 10 000 euros de plus au passif.</div>` },
        { titre: 'À toi',
          question: { enonce: r`Julia a emprunté, puis elle a entièrement consommé la somme empruntée. Juste après, sa valeur nette est :`, choix: [r`négative, égale à moins sa dette`, r`nulle, comme juste après l'emprunt`, r`positive, égale à la somme consommée`, r`nulle, car consommer ne touche pas au bilan`], bonne: 0,
            pourquoi: [r`Son actif est retombé à zéro et elle doit toujours la somme empruntée : actif − passif est négatif.`,
              r`Nulle, c'était avant la consommation, quand elle détenait encore la somme. Une fois dépensée, il ne reste que la dette.`,
              r`La somme consommée a quitté son actif : elle ne compte plus dans sa richesse.`,
              r`Consommer réduit l'actif sans réduire le passif : c'est ce qui fait baisser la valeur nette.`] } },
      ],
      formules: [
        { titre: 'Bilan', quand: `Résumé de ce qu'un ménage ou une entreprise possède (actif) et de ce qu'il ou elle doit aux autres (passif), avec sa valeur nette.`, mots: 'bilan définition actif passif' },
        { titre: 'Actif et passif', quand: `Actif : toute valeur qui est possédée, y compris ce que les autres nous doivent. Passif : toute valeur due à d'autres.`, mots: 'actif passif définition créance dette' },
        { tex: r`\text{valeur nette} = \text{actif} - \text{passif}`, quand: `La valeur nette est la richesse. Exemple : 100 d'actif et 64 de passif donnent 36.`, mots: 'valeur nette richesse actif passif' },
        { tex: r`\text{actif} \equiv \text{passif} + \text{valeur nette}`, quand: `L'identité du bilan : vraie par définition. Elle sert à retrouver le terme manquant.`, mots: 'identité bilan comptable' },
        { titre: 'Emprunter ou prêter', quand: `La valeur nette ne change pas. Un emprunt ajoute un actif (l'argent reçu) et un passif de valeur égale (la dette).`, mots: 'emprunt prêt valeur nette inchangée' },
      ],
      cartes: [
        { recto: r`Qu'est-ce qu'un actif ?`, verso: r`Toute valeur qui est possédée (y compris ce que les autres nous doivent).` },
        { recto: r`Qu'est-ce qu'un passif ?`, verso: r`Toute valeur due à d'autres.` },
        { recto: r`Valeur nette = ?`, verso: r`Actif − passif.` },
        { recto: r`Tu empruntes. Que devient ta valeur nette ?`, verso: r`Elle ne change pas : la somme reçue s'ajoute à l'actif, la dette du même montant s'ajoute au passif.` },
        { recto: r`Qu'est-ce qui fait varier la valeur nette d'un ménage ?`, verso: r`Le revenu l'augmente, la consommation et la dépréciation la diminuent.` },
        { recto: r`L'identité du bilan ?`, verso: r`Actif $\equiv$ passif + valeur nette.` },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'creation', nom: 'Banques et création monétaire',
      etapes: [
        { titre: 'Qu\'est-ce qu\'une banque ?',
          texte: r`<div class="regle">Une <b>banque</b> est une entreprise qui réalise des bénéfices en prêtant et en empruntant.</div>
            <p>Les banques empruntent aux ménages (ce sont les <b>dépôts</b>), aux autres banques et à la banque centrale.</p>
            <p>Les intérêts qu'elles versent sur les dépôts sont <b>inférieurs</b> aux intérêts qu'elles facturent sur les prêts. C'est cet écart qui leur permet de réaliser des bénéfices.</p>`,
          visuel: { type: 'schema', forme: 'colonnes', items: [
            { nom: 'La banque emprunte', points: [`Aux ménages : les dépôts`, `Aux autres banques`, `À la banque centrale`, `Elle verse des intérêts faibles`] },
            { nom: 'La banque prête', points: [`Aux ménages`, `Aux entreprises`, `Elle facture des intérêts plus élevés`] },
          ] } },
        { titre: 'La monnaie légale et la banque centrale',
          texte: r`<div class="regle"><b>Base monétaire :</b> les billets et les pièces. C'est la monnaie légale.</div>
            <p>La monnaie légale doit être acceptée comme moyen de paiement <b>par la loi</b>. Le manuel précise que la base monétaire comprend aussi les <b>réserves</b> : les soldes des comptes que les banques commerciales détiennent à la banque centrale.</p>
            <p>La <b>banque centrale</b> est la seule banque qui peut créer de la monnaie légale.</p>
            <ul><li>Elle appartient généralement au gouvernement.</li>
            <li>Elle agit comme le banquier des banques commerciales, qui ont chez elle des comptes en monnaie légale.</li>
            <li>En créditant ces comptes, elle crée de la monnaie.</li></ul>` },
        { titre: 'Un dépôt, un paiement : aucune création',
          texte: r`<p>Suivons l'exemple du manuel. Marco a 100 dollars en liquide.</p>`,
          lignes: [
            [r`Marco dépose ses 100 dollars à la banque Abacus. Abacus gagne 100 de base monétaire à l'actif et doit 100 à Marco, remboursables à vue.`, r`\text{Abacus : actif } 100 = \text{passif } 100`],
            [r`Marco paie 20 dollars à son épicier Gino, client de la banque Bonus. Abacus transfère 20 de base monétaire à Bonus.`, r`\text{Abacus : } 80 = 80 \qquad \text{Bonus : } 20 = 20`],
            [r`Rien n'a été créé : les 100 dollars de base monétaire ont seulement changé de banque. C'est le <b>service de paiement</b> des banques.`, r`80 + 20 = 100`],
          ],
          visuel: { type: 'schema', forme: 'colonnes', titre: 'Après le paiement de Marco à Gino', items: [
            { nom: 'Banque Abacus', points: [`Actif : base monétaire 80 dollars`, `Passif : 80 dollars remboursables à vue à Marco`] },
            { nom: 'Banque Bonus', points: [`Actif : base monétaire 20 dollars`, `Passif : 20 dollars remboursables à vue à Gino`] },
          ] } },
        { titre: 'Un prêt crée de la monnaie',
          texte: r`<p class="idee">Les banques commerciales créent de la monnaie en accordant des prêts.</p>
            <p>Gino emprunte 100 dollars à la banque Bonus. La banque ne va chercher ces 100 dollars nulle part : elle <b>crédite</b> simplement le compte de Gino.</p>`,
          lignes: [
            [r`Le compte de Gino passe de 20 à 120 dollars. C'est ce que la banque lui doit : son passif augmente de 100.`, r`20 + 100 = 120`],
            [r`En échange, Gino doit 100 dollars à la banque. Ce prêt est un actif pour elle.`, r`\text{actif} = 20 + 100 = 120`],
            [r`Gino peut maintenant payer jusqu'à 120 dollars. L'offre de monnaie a augmenté de 100.`, ''],
            [r`La base monétaire, elle, n'a pas bougé : toujours 20 chez Bonus.`, ''],
          ],
          visuel: bilan('La banque Bonus après le prêt à Gino', [`Base monétaire : 20 dollars`, `Prêt de la banque : 100 dollars`, `<b>Total : 120 dollars</b>`], [`Remboursable à vue à Gino : 120 dollars`]) },
        { titre: 'La monnaie bancaire',
          texte: r`<p>La monnaie ainsi créée s'appelle la <b>monnaie bancaire</b>. Elle est différente de la monnaie légale.</p>
            <div class="regle">$$\text{monnaie au sens large} = \text{base monétaire} + \text{monnaie bancaire}$$</div>
            <p>L'essentiel de la monnaie est de la monnaie bancaire. Avant la crise financière, la base monétaire ne pesait qu'environ 3 à 4 % de la monnaie au sens large au Royaume-Uni, 6 à 8 % en Afrique du Sud et 8 à 10 % en Chine.</p>
            <p class="note">Le manuel précise : la monnaie au sens large est la monnaie entre les mains des agents non bancaires. On ne compte donc pas la base monétaire que les banques gardent pour elles.</p>`,
          visuel: { type: 'schema', forme: 'colonnes', items: [
            { nom: 'Base monétaire', points: [`Billets, pièces, réserves des banques à la banque centrale`, `Monnaie légale : acceptée par la loi`, `Créée par la banque centrale`, `Passif de la banque centrale`] },
            { nom: 'Monnaie bancaire', points: [`Dépôts créés quand une banque accorde un prêt`, `N'a pas cours légal`, `Créée par les banques commerciales`, `Passif des banques commerciales`] },
          ] } },
        { titre: 'Lire la part de la base monétaire',
          texte: r`<p class="idee">Le graphique compare, pour trois pays, la part de la base monétaire dans la monnaie au sens large avant la crise financière.</p>
            <ul><li><b>Ce qu'il mesure</b> : billets, pièces et réserves, en pourcentage de toute la monnaie détenue par les agents non bancaires.</li>
            <li><b>Ce qu'on lit</b> : 3 à 4 % au Royaume-Uni, 6 à 8 % en Afrique du Sud, 8 à 10 % en Chine. Partout, un dixième au plus.</li>
            <li><b>Ce que cela signifie</b> : au moins 90 % de la monnaie est de la <b>monnaie bancaire</b>, créée par les banques commerciales quand elles accordent des prêts. La banque centrale ne fabrique directement qu'une petite partie de la monnaie.</li></ul>
            <p class="note">Fais glisser le point d'un pays à l'autre. Chaque barre est au milieu de la fourchette donnée par le manuel. Graphique : d'après CORE L'Économie, unité 10.</p>`,
          visuel: partBase() },
        { titre: 'Un passif, pas un trésor',
          texte: r`<div class="piege"><b>Piège.</b> Créer de la monnaie ne veut pas dire s'enrichir d'un clic. La monnaie bancaire est un <b>passif</b> pour la banque, pas un actif : elle doit la payer à la demande du client. L'actif, c'est le prêt.</div>
            <p>Les banques réalisent des bénéfices en facturant des <b>intérêts</b> sur la monnaie bancaire. Si Bonus prête 100 dollars à 10 %, Gino lui verse 10 dollars d'intérêts : la valeur nette de la banque augmente de 10 dollars.</p>
            <p>Et la base monétaire reste indispensable. Quand Gino paie 10 dollars à Marco, Bonus doit transférer 10 dollars de base monétaire à Abacus.</p>`,
          visuel: bilan('Les deux banques réunies, après le prêt', [`Base monétaire : 100 dollars`, `Prêt de la banque : 100 dollars`, `<b>Total : 200 dollars</b>`], [`Remboursable à vue : 200 dollars`, `Dont 100 dollars créés par le prêt`]) },
        { titre: 'À toi',
          question: { enonce: r`Une banque commerciale accorde un prêt de 100 dollars en créditant le compte de son client. Dans le bilan de la banque, la somme créditée sur le compte est :`, choix: [r`un passif : la banque la doit au client, à la demande`, r`un actif : c'est de l'argent que la banque possède`, r`de la base monétaire créée par la banque`], bonne: 0,
            pourquoi: [r`La monnaie bancaire est un passif pour la banque, pas un actif. L'actif correspondant est le prêt, que le client devra rembourser.`,
              r`C'est le client qui possède ce dépôt, pas la banque. Ce que la banque possède, c'est la créance : le prêt.`,
              r`Seule la banque centrale crée de la base monétaire (monnaie légale). Une banque commerciale crée de la monnaie bancaire.`] } },
      ],
      formules: [
        { titre: 'Banque', quand: `Entreprise qui réalise des bénéfices en prêtant et en empruntant. Elle verse sur les dépôts des intérêts inférieurs à ceux qu'elle facture sur les prêts. Elle crée de la monnaie sous forme de dépôts en accordant des crédits.`, mots: 'banque commerciale définition dépôts prêts bénéfices' },
        { titre: 'Base monétaire (monnaie légale)', quand: `Billets et pièces, plus les réserves des banques commerciales à la banque centrale. Doit être acceptée comme moyen de paiement par la loi.`, mots: 'base monétaire monnaie légale billets pièces réserves' },
        { titre: 'Banque centrale', quand: `La seule banque qui peut créer de la monnaie légale. Appartient généralement au gouvernement. Banquier des banques commerciales : elle crée de la monnaie en créditant leurs comptes.`, mots: 'banque centrale monnaie légale' },
        { titre: 'Monnaie bancaire', quand: `Monnaie créée par les banques commerciales quand elles accordent des prêts. Différente de la monnaie légale. C'est un passif pour la banque, pas un actif.`, mots: 'monnaie bancaire création prêt passif' },
        { tex: r`\text{monnaie au sens large} = \text{base monétaire} + \text{monnaie bancaire}`, quand: `La monnaie détenue par les agents non bancaires. La base monétaire n'en est qu'une petite part.`, mots: 'monnaie sens large base bancaire' },
      ],
      cartes: [
        { recto: r`Comment une banque réalise-t-elle des bénéfices ?`, verso: r`Elle verse sur les dépôts des intérêts inférieurs à ceux qu'elle facture sur les prêts.` },
        { recto: r`Qui peut créer de la monnaie légale ?`, verso: r`Seulement la banque centrale.` },
        { recto: r`Comment les banques commerciales créent-elles de la monnaie ?`, verso: r`En accordant des prêts : elles créditent le compte de l'emprunteur.` },
        { recto: r`La monnaie bancaire est-elle un actif ou un passif pour la banque ?`, verso: r`Un passif. L'actif correspondant est le prêt.` },
        { recto: r`Monnaie au sens large = ?`, verso: r`Base monétaire + monnaie bancaire.` },
        { recto: r`Une banque accorde un prêt. Que deviennent la base monétaire et l'offre de monnaie ?`, verso: r`La base monétaire ne change pas. L'offre de monnaie (les dépôts) augmente du montant du prêt.` },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'risques', nom: 'Les risques des banques',
      etapes: [
        { titre: 'Des dépôts à vue, des prêts à long terme',
          texte: r`<p class="idee">Tu peux retirer ton argent quand tu veux. Ta banque, elle, ne peut pas réclamer un prêt immobilier avant son terme.</p>
            <div class="regle"><b>Transformation des échéances :</b> les dépôts peuvent être retirés à tout moment, mais les prêts ne doivent être remboursés qu'après un délai déterminé.</div>
            <p>La banque emprunte donc à court terme et prête à long terme. L'échéance d'un prêt, c'est sa durée : jusqu'à 30 ans pour un prêt hypothécaire.</p>
            <p>C'est un service utile : les emprunteurs peuvent planifier à long terme, et les déposants gardent leur argent disponible.</p>` },
        { titre: 'Une transformation de liquidité',
          texte: r`<p>C'est aussi une <b>transformation de liquidité</b> : les dépôts sont liquides, les prêts aux emprunteurs sont gelés (illiquides).</p>
            <p>Un actif est liquide quand on peut l'échanger facilement et rapidement contre du liquide, à un prix prévisible.</p>
            <div class="piege"><b>Piège.</b> Ne renverse pas le sens. La banque transforme des dépôts <b>liquides</b> en prêts <b>illiquides</b>, pas l'inverse.</div>`,
          visuel: { type: 'schema', forme: 'colonnes', items: [
            { nom: 'Les dépôts (passif de la banque)', points: [`Retirables à tout moment`, `Court terme`, `Liquides`] },
            { nom: 'Les prêts (actif de la banque)', points: [`Remboursés après un délai déterminé`, `Long terme`, `Gelés, illiquides`] },
          ] } },
        { titre: 'Deux risques',
          texte: r`<p>Ce service expose la banque à deux risques.</p>
            <div class="regle"><b>Risque de défaut :</b> le risque que le crédit accordé sous forme de prêts ne soit pas remboursé.<br><b>Risque de liquidité :</b> le risque qu'un actif ne puisse pas être échangé assez rapidement contre du liquide pour éviter une perte financière.</div>
            <p>Le premier concerne la <b>qualité</b> des prêts. Le second concerne le <b>délai</b> : même avec de bons prêts, la banque peut manquer de liquide au mauvais moment.</p>`,
          visuel: { type: 'schema', forme: 'colonnes', items: [
            { nom: 'Risque de défaut', points: [`L'emprunteur ne rembourse pas`, `Vient de mauvais prêts`, `La banque perd une partie de son actif`] },
            { nom: 'Risque de liquidité', points: [`Les déposants veulent leur argent tout de suite`, `Vient de la transformation des échéances`, `Les prêts ne peuvent pas être récupérés à temps`] },
          ] } },
        { titre: 'La ruée bancaire',
          texte: r`<p class="idee">Les banques gagnent de l'argent en prêtant beaucoup plus que ce qu'elles détiennent en monnaie légale.</p>
            <div class="regle"><b>Ruée bancaire :</b> situation dans laquelle tous les déposants réclament leur argent en même temps. Elle peut entraîner la faillite bancaire.</div>
            <p>Dans l'exemple d'Abacus et Bonus, les clients ont 200 dollars sur leurs comptes, mais les banques ne détiennent que 100 dollars de base monétaire. Clique sur chaque étape.</p>`,
          visuel: { type: 'schema', forme: 'etapes', titre: 'Comment une ruée se déclenche', items: [
            { nom: 'Le pari de la banque', detail: `Elle mise sur le fait que les déposants n'auront pas tous besoin de leurs fonds en même temps. Elle garde donc peu de monnaie légale.` },
            { nom: 'L\'inquiétude', detail: `Des déposants craignent que la banque manque de liquidités ou fasse faillite.` },
            { nom: 'La ruée', detail: `Chacun veut être le premier à retirer son dépôt. Tout le monde se présente en même temps.` },
            { nom: 'L\'impasse', detail: `La banque a fait des prêts de long terme dont elle ne peut pas exiger le remboursement à court terme. Elle ne peut pas payer tout le monde.` },
            { nom: 'La faillite', detail: `Le risque de liquidité s'est réalisé : c'est une cause possible de faillite bancaire.` },
          ] } },
        { titre: 'Pourquoi le gouvernement intervient',
          texte: r`<p>Une banque peut aussi faire faillite sans ruée, comme n'importe quelle entreprise : en faisant de <b>mauvais investissements</b>, par exemple en accordant des prêts qui ne sont pas remboursés.</p>
            <div class="regle">Le gouvernement peut intervenir car, contrairement à la faillite d'une entreprise, une <b>crise bancaire</b> peut faire s'effondrer le système financier.</div>
            <p>Certaines banques sont si grosses ou si importantes dans le système financier que les États décident de les sauver quand elles risquent la banqueroute. Le manuel renvoie à la crise financière mondiale de 2008, où des faillites bancaires ont joué un rôle.</p>` },
        { titre: 'À toi',
          question: { enonce: r`Une banque a accordé de bons prêts immobiliers sur 20 ans. Un matin, la moitié de ses déposants veut retirer son argent. La banque est confrontée :`, choix: [r`au risque de liquidité`, r`au risque de défaut`, r`à l'insolvabilité, puisqu'elle ne peut pas rembourser tous ses déposants`], bonne: 0,
            pourquoi: [r`Ses prêts sont sains mais gelés : elle ne peut pas les transformer assez vite en liquide. C'est le risque de liquidité.`,
              r`Le risque de défaut, c'est quand les emprunteurs ne remboursent pas. Ici, les prêts sont bons : le problème vient du délai.`,
              r`Ses prêts étant bons, son actif dépasse toujours son passif : elle reste solvable. Manquer de liquide un jour donné n'est pas être insolvable.`] } },
      ],
      formules: [
        { titre: 'Transformation des échéances', quand: `La banque emprunte à court terme (dépôts retirables à tout moment) et prête à long terme (prêts remboursés après un délai déterminé).`, mots: 'transformation échéances court long terme' },
        { titre: 'Transformation de liquidité', quand: `Les dépôts sont liquides, les prêts aux emprunteurs sont gelés (illiquides). Autre nom de la transformation des échéances.`, mots: 'liquidité liquide illiquide transformation' },
        { titre: 'Risque de défaut', quand: `Le risque que le crédit accordé sous forme de prêts ne soit pas remboursé.`, mots: 'risque défaut remboursement' },
        { titre: 'Risque de liquidité', quand: `Le risque qu'un actif ne puisse pas être échangé assez rapidement contre du liquide pour éviter une perte financière.`, mots: 'risque liquidité' },
        { titre: 'Ruée bancaire', quand: `Situation dans laquelle tous les déposants réclament leur argent en même temps, par peur que la banque fasse faillite. Peut entraîner la faillite bancaire.`, mots: 'ruée bancaire panique faillite déposants' },
        { titre: 'Crise bancaire', quand: `Contrairement à la faillite d'une entreprise, elle peut faire s'effondrer le système financier. C'est pourquoi le gouvernement peut intervenir.`, mots: 'crise bancaire gouvernement système financier' },
      ],
      cartes: [
        { recto: r`Qu'est-ce que la transformation des échéances ?`, verso: r`Emprunter à court terme (dépôts retirables à tout moment) pour prêter à long terme.` },
        { recto: r`Dépôts et prêts : lesquels sont liquides ?`, verso: r`Les dépôts sont liquides. Les prêts sont gelés (illiquides).` },
        { recto: r`Risque de défaut ?`, verso: r`Le risque que les prêts accordés ne soient pas remboursés.` },
        { recto: r`Risque de liquidité ?`, verso: r`Le risque qu'un actif ne puisse pas être échangé assez vite contre du liquide pour éviter une perte.` },
        { recto: r`Qu'est-ce qu'une ruée bancaire ?`, verso: r`Tous les déposants réclament leur argent en même temps. La banque peut faire faillite.` },
        { recto: r`Pourquoi l'État sauve-t-il parfois des banques ?`, verso: r`Parce qu'une crise bancaire peut faire s'effondrer tout le système financier, contrairement à la faillite d'une entreprise ordinaire.` },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'taux', nom: 'Marché monétaire et taux d\'intérêt',
      etapes: [
        { titre: 'Pourquoi les banques ont besoin de base monétaire',
          texte: r`<p class="idee">Pour payer une autre banque, il faut de la monnaie légale. La monnaie bancaire ne suffit pas.</p>
            <div class="regle">Les banques ont besoin de suffisamment de monnaie de base pour couvrir leurs <b>transactions nettes</b>.</div>
            <p>Dans une journée, les banques se doivent beaucoup de paiements dans les deux sens. La plupart s'annulent. En fin de journée, chaque banque ne transfère ou ne reçoit que le montant <b>net</b>.</p>
            <p class="note">Il n'y a donc pas de lien direct entre la quantité de base monétaire dont une banque a besoin et la quantité de prêts qu'elle accorde.</p>` },
        { titre: 'Exemple : Bonus doit payer 50 dollars',
          texte: r`<p>Reprends la banque Bonus après son prêt à Gino : 20 dollars de base monétaire, 100 dollars de prêt, et 120 dollars dus à Gino.</p>`,
          lignes: [
            [r`Gino veut payer 50 dollars à Marco, client d'Abacus. Bonus doit transférer 50 dollars de base monétaire.`, ''],
            [r`Elle n'en a que 20. Il lui en manque.`, r`50 - 20 = 30`],
            [r`Elle emprunte ces 30 dollars de base monétaire sur le <b>marché monétaire</b>, où les banques se prêtent entre elles.`, ''],
            [r`Le prix de cet emprunt est le <b>taux d'intérêt à court terme</b>.`, ''],
          ] },
        { titre: 'Le marché monétaire : une offre et une demande',
          texte: r`<p>Les banques empruntent de la monnaie de base sur le marché monétaire au taux d'intérêt à court terme. Ce taux est le prix d'emprunter de la base monétaire.</p>
            <p>La banque centrale contrôle l'offre. Elle annonce qu'elle prêtera <b>toute quantité</b> de base monétaire demandée au taux qu'elle a choisi. Elle fixe donc le prix.</p>
            <p class="note">Aucune banque n'empruntera plus cher ailleurs, ni ne prêtera moins cher, puisqu'elle peut toujours s'adresser à la banque centrale à ce taux.</p>`,
          visuel: { type: 'schema', forme: 'colonnes', titre: 'Le marché de la monnaie de base', items: [
            { nom: 'La demande', points: [`Vient des banques commerciales`, `Dépend du nombre de transactions qu'elles doivent effectuer`] },
            { nom: 'L\'offre', points: [`Vient de la banque centrale`, `C'est une décision de la banque centrale`] },
          ] } },
        { titre: 'Le marché monétaire en graphique',
          texte: r`<p class="idee">La banque centrale fixe le <b>prix</b> de la base monétaire. La <b>quantité</b> empruntée, elle, dépend des besoins des banques.</p>
            <ul><li><b>L'offre</b> est une droite horizontale au niveau du taux directeur : à ce taux, la banque centrale prête toute quantité demandée.</li>
            <li><b>La demande</b> vient des banques commerciales. Monte le curseur des transactions : la demande se déplace vers la droite, les banques empruntent davantage, <b>au même taux</b>.</li>
            <li><b>Une hausse du taux directeur</b> déplace l'offre vers le haut : emprunter de la base monétaire coûte plus cher sur tout le marché monétaire.</li></ul>
            <div class="piege"><b>Piège.</b> Sur ce marché, le taux ne résulte pas d'une rencontre « libre » entre l'offre et la demande : c'est une décision de la banque centrale. C'est pourquoi on dit qu'elle <b>fixe</b> le taux d'intérêt à court terme.</div>
            <p class="note">Le manuel décrit ce marché sans le tracer : la pente de la demande et les unités sont une illustration.</p>`,
          visuel: marcheMonetaire() },
        { titre: 'Taux directeur et taux de prêt bancaire',
          texte: r`<div class="regle"><b>Taux d'intérêt directeur :</b> taux d'intérêt sur la base monétaire fixé par la banque centrale.<br><b>Taux de prêt bancaire :</b> taux d'intérêt moyen appliqué par les banques commerciales aux entreprises et aux ménages.</div>
            <p>Le taux de prêt bancaire est généralement <b>supérieur</b> au taux directeur. La différence s'appelle la <b>marge</b> (ou spread).</p>
            <ul><li>Royaume-Uni, 2014 : taux directeur de 0,5 %, mais peu de banques prêtaient à moins de 3 %.</li>
            <li>Brésil, 2014 : taux directeur de 11 %, taux des prêts bancaires de 32 %.</li></ul>
            <p>La banque centrale ne contrôle pas la marge. Mais le taux des prêts bancaires évolue généralement <b>dans la même direction</b> que le taux directeur, comme une entreprise qui ajuste ses prix à ses coûts.</p>`,
          visuel: { type: 'schema', forme: 'colonnes', items: [
            { nom: 'Taux directeur', points: [`Fixé par la banque centrale`, `S'applique à la base monétaire`, `Concerne les banques entre elles et avec la banque centrale`] },
            { nom: 'Taux de prêt bancaire', points: [`Fixé par les banques commerciales`, `Taux moyen payé par les entreprises et les ménages`, `Généralement plus élevé : taux directeur + marge`] },
          ] } },
        { titre: 'Lire l\'écart entre les deux taux',
          texte: r`<p class="idee">Sur le graphique, la droite en pointillé est le taux directeur lui-même. La droite pleine est le taux de prêt bancaire : le taux directeur plus la marge.</p>
            <ul><li><b>L'écart vertical</b> entre les deux droites est la marge. Au Royaume-Uni en 2014 : peu de banques prêtaient à moins de 3 %, soit une marge d'au moins $3 - 0{,}5 = 2{,}5$ points.</li>
            <li><b>Le Brésil 2014</b> est loin au-dessus : $32 - 11 = 21$ points de marge. Monte le curseur jusqu'à 21 : la droite passe par le point du Brésil.</li>
            <li><b>Quand le taux directeur monte</b> (fais glisser le point vers la droite), le taux de prêt monte d'autant si la marge ne change pas. C'est pourquoi le taux des prêts bancaires évolue dans la même direction que le taux directeur.</li></ul>
            <div class="piege"><b>Piège.</b> La banque centrale ne fixe pas le taux que paient les ménages et les entreprises. Elle fixe le taux directeur ; les banques commerciales fixent leur taux en ajoutant une marge qui dépend du risque du prêt et de leurs coûts.</div>
            <p class="note">Graphique d'illustration ; les deux repères sont les chiffres de 2014 cités par CORE L'Économie, unité 10.</p>`,
          visuel: marge() },
        { titre: 'Le système financier en un schéma',
          texte: r`<p>La diapositive « Le système financier » relie tous les acteurs. Clique sur chacun pour lire son rôle.</p>
            <p class="note">Pourquoi la banque centrale veut-elle agir sur la dépense ? Le manuel y répond dans ses unités 13 à 15, sur les fluctuations de l'emploi et de l'inflation.</p>`,
          visuel: { type: 'schema', forme: 'etapes', titre: 'Qui fait quoi', items: [
            { nom: 'La banque centrale', detail: `Elle fixe le taux d'intérêt directeur pour atteindre la dépense désirée du secteur privé. Elle fixe ainsi le taux d'intérêt sur le marché monétaire.` },
            { nom: 'Le marché monétaire', detail: `Les banques y empruntent de la monnaie. Les épargnants y prêtent de l'argent en achetant des obligations d'État.` },
            { nom: 'Les banques commerciales', detail: `Elles fixent le taux des prêts bancaires de façon à maximiser leurs profits, étant donné le taux directeur et la perception du niveau de risque du prêt. Elles mettent de l'argent en réserve à la banque centrale.` },
            { nom: 'Les emprunteurs', detail: `Les banques répondent à leurs demandes de prêts risqués. La demande de prêts dépend du taux des prêts bancaires.` },
            { nom: 'Les épargnants', detail: `Ils font des dépôts dans les banques, ou prêtent sur le marché monétaire en achetant des obligations d'État.` },
          ] } },
        { titre: 'À toi',
          question: { enonce: r`Sur le marché monétaire, l'offre de monnaie de base :`, choix: [r`est une décision de la banque centrale`, r`dépend du nombre de transactions que les banques commerciales doivent effectuer`, r`est fixée par les banques commerciales pour maximiser leurs profits`], bonne: 0,
            pourquoi: [r`Seule la banque centrale crée la base monétaire : elle décide de l'offre, et donc du taux.`,
              r`Ça, c'est ce qui détermine la <b>demande</b> de monnaie de base, pas l'offre.`,
              r`Les banques commerciales fixent le taux de leurs prêts, pas l'offre de base monétaire, qu'elles ne peuvent pas créer.`] } },
      ],
      formules: [
        { titre: 'Marché monétaire', quand: `Marché où les banques empruntent de la monnaie de base au taux d'intérêt à court terme, pour couvrir leurs transactions nettes.`, mots: 'marché monétaire base court terme transactions nettes' },
        { titre: 'Offre et demande de monnaie de base', quand: `La demande dépend du nombre de transactions que les banques commerciales doivent effectuer. L'offre est une décision de la banque centrale.`, mots: 'offre demande base monétaire banque centrale' },
        { titre: 'Taux d\'intérêt directeur', quand: `Taux d'intérêt sur la base monétaire fixé par la banque centrale. Il s'applique aux banques qui s'empruntent de la monnaie centrale ou en empruntent à la banque centrale.`, mots: 'taux directeur banque centrale' },
        { titre: 'Taux de prêt bancaire', quand: `Taux d'intérêt moyen appliqué par les banques commerciales aux entreprises et aux ménages. Généralement supérieur au taux directeur.`, mots: 'taux prêt bancaire ménages entreprises' },
        { tex: r`\text{marge} = \text{taux de prêt bancaire} - \text{taux directeur}`, quand: `L'écart (spread) qui permet aux banques de réaliser des bénéfices. Brésil 2014 : 32 % − 11 % = 21 points.`, mots: 'marge spread écart taux' },
      ],
      cartes: [
        { recto: r`Pourquoi les banques ont-elles besoin de monnaie de base ?`, verso: r`Pour couvrir leurs transactions nettes avec les autres banques.` },
        { recto: r`De quoi dépend la demande de monnaie de base ?`, verso: r`Du nombre de transactions que les banques commerciales doivent effectuer.` },
        { recto: r`Qui décide de l'offre de monnaie de base ?`, verso: r`La banque centrale.` },
        { recto: r`Taux d'intérêt directeur ?`, verso: r`Le taux d'intérêt sur la base monétaire, fixé par la banque centrale.` },
        { recto: r`Taux de prêt bancaire ?`, verso: r`Le taux d'intérêt moyen appliqué par les banques commerciales aux entreprises et aux ménages.` },
        { recto: r`Quand le taux directeur monte, que fait en général le taux des prêts bancaires ?`, verso: r`Il évolue dans la même direction : il monte aussi.` },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'gestion', nom: 'Le bilan d\'une banque et le levier',
      etapes: [
        { titre: 'Ce que gagne et ce que coûte une banque',
          texte: r`<p class="idee">Une banque est rentable si ce que rapportent ses prêts dépasse ce que coûtent ses emprunts et son fonctionnement.</p>
            <div class="regle"><b>Rendement attendu :</b> le rendement des prêts, en tenant compte du risque de défaut.</div>
            <p>Tous les clients ne remboursent pas. Plus le risque de défaut est élevé, plus la banque demande un écart important entre le taux de ses prêts et le coût de ses propres emprunts.</p>`,
          visuel: { type: 'schema', forme: 'colonnes', titre: 'La gestion bancaire', items: [
            { nom: 'Les coûts', points: [`<b>Opérationnels :</b> les salaires des agents de banque, les loyers des agences`, `<b>Coûts d'intérêts :</b> les intérêts payés sur les passifs (dépôts et autres emprunts)`] },
            { nom: 'Les revenus', points: [`Les intérêts des prêts`, `Le remboursement des prêts`] },
          ] } },
        { titre: 'Le bilan simplifié d\'une banque',
          texte: r`<div class="regle"><b>Actifs :</b> les prêts.<br><b>Passif :</b> les emprunts (par exemple les dépôts).</div>
            <p>Voici le bilan type du manuel, en pourcentage du total. Deux choses sautent aux yeux : les liquidités et réserves ne pèsent que 2 %, et les capitaux propres seulement 4 %.</p>
            <p class="note">Garanti veut dire : avec un collatéral, un bien mis en gage.</p>`,
          visuel: bilan('Bilan simplifié d\'une banque (en % du bilan)',
            [`Liquidités et réserves à la banque centrale : 2`, `Actifs financiers : 30`, `Prêts aux autres banques : 11`, `Prêts aux ménages et aux entreprises : 55`, `Actifs fixes (bâtiments, équipements) : 2`, `<b>Total : 100</b>`],
            [`Dépôts : 50`, `Emprunts garantis : 30`, `Emprunts non garantis : 16`, `<b>Total : 96</b>`],
            [`100 − 96 = 4`, `Ce sont les capitaux propres`]) },
        { titre: 'Valeur nette, capitaux propres, insolvabilité',
          texte: r`<div class="regle">$$\text{valeur nette} = \text{actifs} - \text{passifs}$$</div>
            <p>La valeur nette d'une banque correspond à ce qui est dû aux actionnaires, ses propriétaires. On l'appelle aussi <b>capitaux propres</b>.</p>
            <div class="regle">Une valeur nette négative signifie que la banque est <b>insolvable</b>.</div>
            <p>Insolvable : la valeur de l'actif est inférieure à celle du passif. Même en vendant tout, la banque ne peut pas rembourser tout ce qu'elle doit.</p>
            <div class="piege"><b>Piège.</b> Insolvable et à court de liquidités, ce n'est pas pareil. Une banque peut avoir une valeur nette positive et manquer de liquide un jour de ruée (risque de liquidité).</div>` },
        { titre: 'Un vrai bilan : Barclays en 2006',
          texte: r`<p>La diapositive « Bilan d'une banque » montre le bilan simplifié de la banque Barclays, juste avant la crise financière. Les montants sont en millions de livres.</p>
            <p>À retenir : le passif est fait presque entièrement de dettes (dépôts et autres dettes), les réserves à la banque centrale ne sont qu'une infime partie de l'actif, et les capitaux propres une très petite part du total : le levier est élevé.</p>
            <p class="note">Tu n'as pas à connaître ces montants par cœur. Retiens la structure et l'ordre de grandeur du levier, calculé à l'écran suivant.</p>`,
          visuel: bilan('Barclays, 2006 (millions de livres)',
            [`Avoirs et réserves à la banque centrale : 7 345`, `Prêts en gros (prises en pension) : 174 090`, `Prêts (par exemple hypothèques) : 313 226`, `Actifs fixes (immeubles, équipement) : 2 492`, `Actifs du portefeuille commercial : 177 867`, `Produits financiers dérivés : 138 353`, `Autres actifs : 183 414`, `<b>Total : 996 787</b>`],
            [`Dépôts : 336 316`, `Emprunts en gros garantis (mises en pension) : 136 956`, `Emprunts non garantis : 111 137`, `Passif du portefeuille commercial : 71 874`, `Produits financiers dérivés : 140 697`, `Autres passifs : 172 417`, `<b>Total : 969 397</b>`],
            [`996 787 − 969 397 = 27 390`, `Ce sont les capitaux propres`]) },
        { titre: 'Le ratio de levier',
          texte: r`<p>L'<b>effet de levier</b> décrit la dépendance d'une entreprise à l'égard de la dette.</p>
            <div class="regle">$$\text{ratio de levier} = \dfrac{\text{actifs}}{\text{capitaux propres}}$$</div>`,
          lignes: [
            [r`Banque simplifiée : 100 d'actif, 4 de capitaux propres.`, r`\dfrac{100}{4} = 25`],
            [r`Barclays en 2006, en millions de livres : 996 787 d'actif, 27 390 de capitaux propres.`, r`\dfrac{996\,787}{27\,390} \approx 36{,}4`],
            [r`Honda en 2013, avec la même définition : une entreprise non financière est bien moins endettée.`, r`\approx 2{,}62`],
            [r`Lecture : Barclays finançait son actif avec environ 97 % de dettes et 3 % de capitaux propres. Honda : 62 % de dettes et 38 % de capitaux propres.`, ''],
          ],
          visuel: { type: 'schema', forme: 'colonnes', items: [
            { nom: 'Barclays (banque, 2006)', points: [`Ratio de levier : 36,4`, `Dettes : environ 97 % de l'actif`, `Capitaux propres : environ 3 %`] },
            { nom: 'Honda (industrie, 2013)', points: [`Ratio de levier : 2,62`, `Dettes : environ 62 % de l'actif`, `Capitaux propres : environ 38 %`] },
          ] } },
        { titre: 'Pourquoi un levier élevé est dangereux',
          texte: r`<p class="idee">Les dettes ne baissent pas quand les actifs perdent de la valeur. Toute la perte tombe sur les capitaux propres.</p>
            <p>Avec un levier de 36, une baisse d'environ 3 % de la valeur de l'actif ($1/36 \approx 3\,\%$) suffit à effacer la valeur nette et à rendre la banque insolvable.</p>
            <p>Sur le graphique, la banque a 100 d'actif. Choisis ses capitaux propres avec le curseur, puis fais glisser le point pour simuler une perte sur l'actif.</p>`,
          visuel: { type: 'courbe', titre: 'Valeur nette après une perte sur l\'actif', x: [0, 14], y: [-8, 12], axes: ['perte (%)', ''],
            courbes: [{ f: (x, p) => p.k - x, nom: 'valeur nette', nomEn: .62 }],
            params: [{ id: 'k', nom: 'capitaux propres (pour 100 d\'actif)', min: 2, max: 8, pas: .5, val: 4 }],
            point: { x: 2, pas: .5 },
            reperes: p => [{ x: p.k, y: 0, nom: 'valeur nette nulle', dessus: true }],
            lecture: ({ x, y, p }) => r`Capitaux propres de $${fr(p.k)}$ pour $100$ d'actif : levier $= \dfrac{100}{${fr(p.k)}} \approx ${fr(100 / p.k, 1)}$.<small>Perte de $${fr(x)}\,\%$ sur l'actif : valeur nette $= ${fr(p.k)} - ${fr(x)} = ${fr(y)}$. ${y > 0 ? 'La banque reste solvable.' : y < 0 ? 'La banque est insolvable.' : 'Tout est effacé : une perte de plus et elle est insolvable.'}</small>` } },
        { titre: 'À toi',
          question: { enonce: r`Des emprunteurs font défaut : la valeur des prêts d'une banque baisse, ses dettes ne changent pas. Que devient son ratio de levier ?`, choix: [r`il augmente, car les capitaux propres baissent bien plus, en proportion, que l'actif`, r`il ne change pas, car l'actif et les capitaux propres baissent du même montant`, r`il baisse, car l'actif, qui est au numérateur du ratio, diminue`, r`il baisse, car la banque a moins de dettes par rapport à son actif`], bonne: 0,
            pourquoi: [r`Les dettes ne bougent pas, donc toute la perte tombe sur les capitaux propres. Ils sont bien plus petits que l'actif : la même perte les réduit beaucoup plus en proportion, et le rapport actifs / capitaux propres augmente. Une perte rend la banque encore plus dépendante de la dette.`,
              r`Ils baissent du même <b>montant</b>, mais pas dans la même <b>proportion</b> : le rapport ne reste pas constant.`,
              r`Le dénominateur (les capitaux propres) baisse bien plus fortement, en proportion, que le numérateur.`,
              r`Les dettes sont les mêmes et l'actif a baissé : la part des dettes dans l'actif augmente.`] } },
      ],
      formules: [
        { titre: 'Coûts et revenus d\'une banque', quand: `Coûts opérationnels (salaires, loyers des agences) et coûts d'intérêts (intérêts payés sur les dépôts et autres emprunts). Revenus : intérêts et remboursement des prêts.`, mots: 'coûts revenus banque opérationnels intérêts' },
        { titre: 'Rendement attendu', quand: `Le rendement des prêts, en tenant compte du risque de défaut (tous les clients ne remboursent pas).`, mots: 'rendement attendu défaut prêts' },
        { titre: 'Bilan d\'une banque', quand: `Actifs : les prêts qu'elle a accordés (plus réserves, actifs financiers, bâtiments). Passif : ses emprunts, par exemple les dépôts.`, mots: 'bilan banque actif prêts passif dépôts' },
        { tex: r`\text{valeur nette} = \text{actifs} - \text{passifs} = \text{capitaux propres}`, quand: `Ce qui est dû aux actionnaires. Si elle est négative, la banque est insolvable.`, mots: 'valeur nette capitaux propres insolvable actionnaires' },
        { tex: r`\text{ratio de levier} = \dfrac{\text{actifs}}{\text{capitaux propres}}`, quand: `Mesure la dépendance à la dette. Barclays 2006 : environ 36. Avec un levier L, une baisse de 1/L de la valeur de l'actif efface la valeur nette.`, mots: 'ratio levier actifs capitaux propres dette' },
      ],
      cartes: [
        { recto: r`Où figurent les prêts accordés dans le bilan d'une banque ?`, verso: r`À l'actif.` },
        { recto: r`Où figurent les dépôts des clients dans le bilan d'une banque ?`, verso: r`Au passif : la banque les doit à ses clients.` },
        { recto: r`Autre nom de la valeur nette d'une banque ?`, verso: r`Les capitaux propres : ce qui est dû aux actionnaires.` },
        { recto: r`Quand une banque est-elle insolvable ?`, verso: r`Quand sa valeur nette est négative : l'actif vaut moins que le passif.` },
        { recto: r`Ratio de levier = ?`, verso: r`Actifs / capitaux propres.` },
        { recto: r`Qu'est-ce que le rendement attendu ?`, verso: r`Le rendement des prêts, en tenant compte du risque de défaut.` },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'rationnement', nom: 'Le rationnement du crédit',
      etapes: [
        { titre: 'Prêter est risqué',
          texte: r`<p class="note">Le plan du prof annonce une partie « E. Rationnement du crédit », mais elle n'a aucune diapositive. Toute cette leçon vient de la section 10.12 du manuel, qui est au programme.</p>
            <p class="idee">Un prêt est accordé aujourd'hui et remboursé plus tard. Entre les deux, beaucoup de choses peuvent mal tourner.</p>
            <p>Des événements imprévus échappent à l'emprunteur : une mauvaise météo détruit la récolte. Plus ce risque de défaut est grand, plus le taux d'intérêt demandé est élevé.</p>
            <p>Mais le prêteur a deux autres soucis :</p>
            <ul><li>il ne peut pas être certain que l'emprunteur fera assez d'<b>efforts</b> pour que le projet réussisse ;</li>
            <li>l'emprunteur en sait plus que lui sur la <b>qualité</b> du projet et ses chances d'aboutir.</li></ul>
            <p>Les deux viennent d'une différence d'information entre l'emprunteur et le prêteur.</p>` },
        { titre: 'Un problème principal-agent',
          texte: r`<div class="regle">Dans la relation de crédit, le prêteur est le <b>principal</b> et l'emprunteur est l'<b>agent</b>.</div>
            <p>Le prêteur ne peut pas écrire un contrat qui garantisse que l'emprunteur utilisera les fonds avec prudence et remboursera. L'information nécessaire est indisponible ou invérifiable. Il y a donc un <b>conflit d'intérêts</b>.</p>
            <p>C'est le même type de problème que sur le marché du travail, où l'employeur ne peut pas mettre l'effort du salarié dans le contrat.</p>`,
          visuel: { type: 'schema', forme: 'colonnes', titre: 'Deux problèmes principal-agent', items: [
            { nom: 'Marché du travail', points: [`Principal : l'employeur. Agent : l'employé`, `Dans le contrat : salaires, temps, conditions`, `Hors contrat : le travail fourni (qualité et quantité), la durée d'emploi`, `Résultat : effort insuffisant, chômage`] },
            { nom: 'Marché du crédit', points: [`Principal : le prêteur. Agent : l'emprunteur`, `Dans le contrat : le taux d'intérêt`, `Hors contrat : l'effort, la prudence, le remboursement`, `Résultat : trop de risques, contraintes de crédit`] },
          ] } },
        { titre: 'Deux réponses du prêteur',
          texte: r`<div class="regle"><b>Capitaux propres :</b> la part de sa propre richesse que l'emprunteur place dans le projet.<br><b>Collatéral (garantie) :</b> un bien que l'emprunteur donne en garantie. S'il ne rembourse pas, le créancier en devient propriétaire.</div>
            <p>Quand une partie de l'argent de l'emprunteur est en jeu, le conflit d'intérêts se réduit, pour deux raisons :</p>
            <ul><li>il a plus intérêt à <b>travailler dur</b> et à prendre des décisions prudentes ;</li>
            <li>c'est un <b>signal</b> : il montre qu'il croit lui-même à la qualité de son projet.</li></ul>
            <p class="note">Exemple du manuel : dans un prêt hypothécaire, le collatéral est le logement lui-même.</p>` },
        { titre: 'Qui est rationné ?',
          texte: r`<p class="idee">Le hic : celui qui a besoin d'emprunter est souvent celui qui n'est pas riche.</p>
            <div class="regle"><b>Rationnement du crédit :</b> le processus par lequel ceux qui ont moins de richesses empruntent à des conditions défavorables par rapport à ceux qui en possèdent plus, ou se voient refuser tout prêt.</div>
            <p>Clique sur chaque étape de l'enchaînement.</p>`,
          visuel: { type: 'schema', forme: 'etapes', titre: 'De la richesse au crédit', items: [
            { nom: 'Peu de richesse', detail: `L'emprunteur a besoin d'un prêt justement parce qu'il n'est pas riche.` },
            { nom: 'Pas assez de capitaux propres ni de collatéral', detail: `Il ne peut pas mettre assez de son propre argent dans le projet, ni offrir un bien en garantie.` },
            { nom: 'Le conflit d\'intérêts reste entier', detail: `Rien n'aligne ses intérêts sur ceux du prêteur. Le risque pour le prêteur reste élevé.` },
            { nom: 'Conditions défavorables ou refus', detail: `Le prêteur demande un taux plus élevé, ou refuse le prêt. Des projets viables ne sont pas financés.` },
          ] } },
        { titre: 'Exclu ou contraint ?',
          texte: r`<p>Le manuel distingue deux situations. On dit parfois de ces deux types de personnes qu'elles sont contraintes par leur richesse.</p>
            <p>Quelques faits cités par le manuel :</p>
            <ul><li>À Chambar, le taux moyen est de 78 % par an et plus de la moitié des demandes de prêt est refusée.</li>
            <li>Une famille américaine sur huit a vu sa demande de crédit rejetée. Les actifs de ces familles étaient 63 % moins élevés que ceux des autres.</li>
            <li>Dans l'Illinois, les prêts sur salaire à court terme coûtent en moyenne 486 % par an.</li></ul>
            <p class="note">Adam Smith le disait déjà en 1776 : « L'argent, dit le proverbe, fait l'argent. »</p>`,
          visuel: { type: 'schema', forme: 'colonnes', items: [
            { nom: 'Exclu du crédit', points: [`Ne peut obtenir aucun prêt`, `Quelles que soient les conditions, quel que soit le taux`] },
            { nom: 'Contraint par le crédit', points: [`Obtient un prêt`, `Mais seulement à des conditions défavorables`] },
          ] } },
        { titre: 'À toi',
          question: { enonce: r`Selon le cours, pourquoi le prêteur ne peut-il pas régler son problème principal-agent avec l'emprunteur en fixant simplement le bon taux d'intérêt ?`, choix: [r`le taux peut être écrit dans le contrat, mais pas l'effort ni la prudence de l'emprunteur, qui restent invérifiables`, r`le taux des prêts est fixé par la banque centrale, pas par le prêteur`, r`un taux plus élevé suffit à couvrir le risque : le problème vient seulement du manque de monnaie à prêter`], bonne: 0,
            pourquoi: [r`Le contrat de crédit ne fixe que le taux. Ce que le prêteur voudrait garantir (que l'emprunteur utilise les fonds prudemment et rembourse) repose sur une information indisponible ou invérifiable : le conflit d'intérêts demeure.`,
              r`La banque centrale fixe le taux <b>directeur</b>. Le taux des prêts est fixé par les banques commerciales, avec une marge qui dépend du risque.`,
              r`Le cours dit l'inverse : le taux ne règle pas le problème, d'où les demandes de capitaux propres et de collatéral, et le rationnement de ceux qui n'en ont pas. Les banques ne « manquent » pas de monnaie : elles la créent en prêtant.`] } },
      ],
      formules: [
        { titre: 'Problème principal-agent (crédit)', quand: `Le prêteur (principal) ne peut pas garantir par un contrat l'effort, la prudence et le remboursement de l'emprunteur (agent), faute d'informations disponibles ou vérifiables.`, mots: 'principal agent prêteur emprunteur contrat information' },
        { titre: 'Capitaux propres (dans un projet)', quand: `Le propre investissement d'un individu dans un projet. Plus l'emprunteur y met de sa richesse, plus ses intérêts sont alignés avec ceux du prêteur.`, mots: 'capitaux propres apport projet' },
        { titre: 'Collatéral (garantie)', quand: `Un bien que l'emprunteur donne en garantie au prêteur. S'il ne rembourse pas, le créancier devient propriétaire du bien.`, mots: 'collatéral garantie hypothèque' },
        { titre: 'Rationnement du crédit', quand: `Processus par lequel ceux qui ont moins de richesses empruntent à des conditions défavorables par rapport à ceux qui en possèdent plus, ou se voient refuser tout prêt.`, mots: 'rationnement crédit richesse' },
        { titre: 'Exclu du crédit, contraint par le crédit', quand: `Exclu : ne peut obtenir de prêt quelles que soient les conditions. Contraint : peut emprunter, mais uniquement à des conditions défavorables.`, mots: 'exclu contraint crédit' },
      ],
      cartes: [
        { recto: r`Dans un prêt, qui est le principal et qui est l'agent ?`, verso: r`Le prêteur est le principal, l'emprunteur est l'agent.` },
        { recto: r`Qu'est-ce qu'un collatéral ?`, verso: r`Un bien donné en garantie d'un prêt. Si l'emprunteur ne rembourse pas, le créancier en devient propriétaire.` },
        { recto: r`Pourquoi les capitaux propres réduisent-ils le conflit d'intérêts ?`, verso: r`L'emprunteur a plus à perdre, donc il fait plus d'efforts, et c'est un signal qu'il croit à la qualité de son projet.` },
        { recto: r`Qu'est-ce que le rationnement du crédit ?`, verso: r`Ceux qui ont moins de richesses empruntent à des conditions défavorables, ou se voient refuser tout prêt.` },
        { recto: r`Différence entre exclu du crédit et contraint par le crédit ?`, verso: r`Exclu : aucun prêt, quelles que soient les conditions. Contraint : un prêt, mais à des conditions défavorables.` },
      ],
    },
  ],

  questions: [
    /* ---------- La monnaie ---------- */
    { id: 'mo1', notion: 'monnaie', enonce: r`Lequel de ces éléments n'est <b>pas</b> de la monnaie au sens du cours ?`, choix: [r`une action d'entreprise détenue en portefeuille`, r`le solde d'un compte courant à la banque`, r`un chèque qu'un commerçant accepte en paiement`, r`un billet de banque dans un porte-monnaie`], bonne: 0,
      pourquoi: [r`Une action fait partie de la richesse, mais on ne paie pas ses achats avec : ce n'est pas un moyen d'échange.`, r`Les dépôts bancaires sont de la monnaie, et même la plus grande partie de la monnaie.`, r`Le chèque est cité par le cours parmi les formes de monnaie : il est accepté comme moyen de paiement.`, r`Les billets sont de la monnaie légale, mais ils ne sont qu'une petite partie de la monnaie.`] },
    { id: 'mo2', notion: 'monnaie', enonce: r`Vrai ou faux : selon le cours, la monnaie se limite aux billets et aux pièces, c'est-à-dire à la monnaie légale.`, choix: [r`Faux`, r`Vrai`, r`Faux, mais seulement depuis l'apparition des cartes bancaires`], bonne: 0,
      pourquoi: [r`Le cours cite les billets, les dépôts bancaires et les chèques. La plus grande partie de la monnaie est faite de dépôts, c'est-à-dire de monnaie bancaire.`, r`La monnaie légale n'est qu'une partie de la monnaie. Est monnaie ce qui est accepté comme moyen de paiement.`, r`Le cours ne lie pas la monnaie bancaire aux cartes : les dépôts et les chèques servaient déjà de monnaie, par exemple en Irlande en 1970.`] },
    { id: 'mo3', notion: 'monnaie', enonce: r`Selon le cours, que montre la fermeture des banques irlandaises en 1970 ?`, choix: [r`est monnaie tout ce qui est accepté comme moyen de paiement, grâce à la confiance`, r`une économie s'arrête dès que la monnaie légale vient à manquer`, r`la monnaie bancaire est inutile, puisque l'économie a fonctionné sans banques`, r`les échanges reviennent au troc quand les dépôts ne sont plus accessibles`], bonne: 0,
      pourquoi: [r`Les chèques n'étaient plus encaissables, mais les patrons de pubs et les commerçants, qui connaissaient leurs clients, les acceptaient et les réutilisaient : ils ont fonctionné comme de la monnaie.`, r`L'économie irlandaise a continué de croître au même rythme : elle ne s'est pas arrêtée.`, r`Les chèques qui circulaient étaient des promesses sur des dépôts bancaires. L'épisode montre le rôle de la confiance, pas l'inutilité de la monnaie bancaire.`, r`Il n'y a pas eu de retour au troc : des chèques non encaissables ont servi de moyen de paiement.`] },
    { id: 'mo4', notion: 'monnaie', enonce: r`Qu'est-ce qui distingue la monnaie du troc, selon le cours ?`, choix: [r`on accepte la monnaie pour payer quelqu'un d'autre avec, pas pour son usage`, r`la monnaie a une valeur propre, alors que la valeur d'un bien troqué varie`, r`la monnaie est toujours émise par l'État, le troc se fait entre particuliers`, r`la monnaie sert à acheter des services, le troc à échanger des biens`], bonne: 0,
      pourquoi: [r`Au troc, j'accepte des oranges parce que je veux des oranges. La monnaie est acceptée parce que d'autres peuvent l'utiliser aux mêmes fins : plus besoin de trouver quelqu'un qui veut exactement ce qu'on offre.`, r`Un billet ou un dépôt n'a pas de valeur propre. Sa valeur vient de ce qu'on peut l'utiliser pour payer quelqu'un d'autre.`, r`L'essentiel de la monnaie est de la monnaie bancaire, créée par les banques commerciales, pas par l'État.`, r`La monnaie sert à acheter des biens et des services ; le troc peut aussi porter sur des services.`] },
    { id: 'mo5', notion: 'monnaie', enonce: r`Laquelle de ces affirmations est <b>fausse</b> ?`, choix: [r`une personne riche détient forcément beaucoup de monnaie`, r`la richesse est un stock, le revenu est un flux`, r`un dépôt bancaire est de la monnaie et fait partie de la richesse`, r`la monnaie est ce avec quoi on paie, quelle que soit sa forme`], bonne: 0,
      pourquoi: [r`C'est le piège du cours : on peut être riche (des terres, une maison) et avoir très peu de monnaie sur son compte. Richesse et monnaie sont deux notions distinctes.`, r`C'est vrai : la richesse se mesure à un instant, le revenu sur une période.`, r`C'est vrai : le dépôt sert à payer (monnaie) et c'est un actif de son détenteur (richesse).`, r`C'est vrai : billets, dépôts ou chèques, est monnaie ce qui est accepté comme moyen de paiement.`] },
    { id: 'mo6', notion: 'monnaie', enonce: r`Selon le cours, quel est le rôle de la monnaie ?`, choix: [r`transférer du pouvoir d'achat entre individus, même avec un paiement différé`, r`garantir que chaque échange est équitable pour les deux parties`, r`permettre à l'État de contrôler les échanges entre particuliers`, r`remplacer la confiance entre les individus qui échangent`], bonne: 0,
      pourquoi: [r`C'est la phrase du cours. Cela marche même quand le paiement arrive plus tard : un chèque encaissé plus tard, une carte de crédit débitée en fin de mois.`, r`La monnaie ne dit rien de l'équité d'un échange : elle sert à payer.`, r`Le cours ne donne pas ce rôle à la monnaie. La plupart de la monnaie est d'ailleurs créée par des banques privées.`, r`C'est l'inverse : la monnaie ne fonctionne que si chacun a confiance que les autres l'accepteront.`] },
    { id: 'mo7', notion: 'monnaie', enonce: r`Selon le cours, d'où vient <b>en général</b> la confiance dont la monnaie a besoin ?`, choix: [r`des États et des banques`, r`des commerçants qui connaissent leurs clients`, r`de la valeur du métal ou du papier des billets`, r`de la seule banque centrale, qui garantit chaque paiement`], bonne: 0,
      pourquoi: [r`En temps normal, ce sont les États et les banques qui apportent cette confiance.`, r`C'est ce qui s'est passé en Irlande en 1970, quand les banques étaient fermées : un cas particulier, pas la règle générale.`, r`Le papier d'un billet ne vaut presque rien : il est accepté parce que chacun sait que les autres l'accepteront.`, r`La banque centrale ne garantit pas chaque paiement, et le cours associe la confiance aux États et aux banques en général.`] },
    { id: 'mo8', notion: 'monnaie', ouverte: true, enonce: r`Définissez la monnaie et expliquez pourquoi la confiance est indispensable à son fonctionnement.`,
      modele: r`La monnaie est un moyen d'échange utilisé pour acheter des biens et des services : billets, dépôts bancaires, chèques. Elle est acceptée parce que d'autres peuvent l'utiliser aux mêmes fins, ce qui la distingue du troc. Elle permet de transférer du pouvoir d'achat entre individus. Pour qu'elle fonctionne, chacun doit avoir confiance que les autres l'accepteront à leur tour comme paiement. Sans cette confiance, personne n'accepterait un billet ou un chèque en échange d'un bien.`,
      attendu: [r`La définition : un <b>moyen d'échange</b> pour acheter des biens et des services.`, r`Des exemples : billets, dépôts bancaires, chèques (pas seulement les billets).`, r`Le rôle : transférer du <b>pouvoir d'achat</b> entre individus.`, r`La condition : la <b>confiance</b> que les autres accepteront la monnaie comme paiement.`] },
    { id: 'mo9', notion: 'monnaie', ouverte: true, enonce: r`Que montre l'épisode de la fermeture des banques irlandaises en 1970 sur la nature de la monnaie ?`,
      modele: r`En 1970, à la suite d'une grève, les banques irlandaises ont fermé pendant plusieurs mois. Les dépôts bancaires, qui formaient la plus grande partie de la monnaie, étaient inaccessibles. Pourtant, l'économie a continué de croître. Les patrons de pubs et les commerçants, qui connaissaient leurs clients, ont accepté leurs chèques alors qu'ils ne pouvaient pas être encaissés, et ces chèques ont circulé de main en main. Cela montre que la monnaie est tout ce qui est accepté comme moyen de paiement, et qu'elle repose sur la confiance.`,
      attendu: [r`Le fait : les banques ont fermé plusieurs mois et l'économie ne s'est <b>pas effondrée</b>.`, r`Le mécanisme : des <b>chèques</b> ont circulé comme de la monnaie, acceptés par les pubs et les commerces.`, r`La leçon : est monnaie ce qui est <b>accepté comme moyen de paiement</b>.`, r`Le rôle de la <b>confiance</b> entre ceux qui se connaissent.`] },

    /* ---------- Richesse, revenu, épargne ---------- */
    { id: 'ri1', notion: 'richesse', enonce: r`Lequel de ces éléments est un <b>stock</b> ?`, choix: [r`la richesse d'un ménage`, r`la consommation d'un ménage`, r`la dépréciation de ses biens`, r`l'épargne d'un ménage`], bonne: 0,
      pourquoi: [r`La richesse se mesure à un instant donné : c'est l'eau dans la baignoire.`, r`La consommation se mesure par période : c'est un flux, le siphon de la baignoire.`, r`La dépréciation réduit un stock, mais elle se mesure par période : c'est un flux, l'évaporation.`, r`L'épargne est un flux (par mois, par an). C'est son accumulation qui forme le stock de richesse.`] },
    { id: 'ri2', notion: 'richesse', enonce: r`Vrai ou faux : l'épargne est un stock, puisqu'elle s'accumule sur les comptes.`, choix: [r`Faux : c'est un flux, son accumulation forme la richesse`, r`Vrai : c'est le montant accumulé sur les comptes`, r`Vrai, dès qu'elle est placée sur un livret ou en actions`], bonne: 0,
      pourquoi: [r`L'épargne est le revenu non consommé au cours d'une période. La richesse est l'accumulation de l'épargne passée et présente.`, r`Le montant accumulé, mesuré à une date, est la richesse, pas l'épargne. Confondre les deux, c'est confondre le niveau de l'eau et ce qui coule du robinet.`, r`Placer son épargne ne change pas sa nature : c'est toujours un flux. Le placement fait partie du stock de richesse.`] },
    { id: 'ri3', notion: 'richesse', enonce: r`Selon le cours, la richesse se calcule ainsi :`, choix: [r`biens possédés − dettes envers les autres + créances`, r`biens possédés + dettes envers les autres − créances`, r`biens possédés − dettes, sans compter les créances`, r`revenu brut − dépréciation − consommation`], bonne: 0,
      pourquoi: [r`C'est la formule du cours : bâtiments, terrains, machines, biens d'équipement, moins les dettes, plus ce que les autres nous doivent.`, r`Les signes sont inversés : ce qu'on doit diminue la richesse, ce qu'on nous doit l'augmente.`, r`Ce que les autres nous doivent fait partie de notre actif : les créances s'ajoutent à la richesse.`, r`Cette différence est l'épargne d'une période, c'est-à-dire la variation de la richesse, pas la richesse elle-même.`] },
    { id: 'ri4', notion: 'richesse', enonce: r`Qu'est-ce que le revenu net, selon le cours ?`, choix: [r`le revenu brut moins la dépréciation`, r`le revenu brut moins les impôts`, r`le revenu brut moins la consommation`, r`les salaires, sans les autres revenus`], bonne: 0,
      pourquoi: [r`C'est le montant maximum que l'on peut consommer sans épuiser son patrimoine. Sur la diapositive, la dépréciation s'appelle « amortissement ».`, r`Retirer l'impôt donne le revenu disponible, que le manuel prend comme revenu <b>brut</b>. Le revenu net retire ensuite la dépréciation.`, r`Le revenu (net) moins la consommation, c'est l'épargne.`, r`Les salaires et traitements, ce sont les revenus d'activité, pas le revenu net.`] },
    { id: 'ri5', notion: 'richesse', enonce: r`En économie, lequel de ces achats est un investissement ?`, choix: [r`une entreprise achète une machine neuve`, r`un ménage achète des actions d'une entreprise`, r`un ménage achète des obligations d'État`, r`un ménage verse une somme sur son livret`], bonne: 0,
      pourquoi: [r`L'investissement désigne les dépenses en biens d'équipement nouvellement produits.`, r`Dans le langage courant, oui. En économie, acheter des actions est une forme d'épargne.`, r`Acheter des obligations est aussi une façon de placer son épargne, pas un investissement au sens économique.`, r`Laisser son revenu sur un compte, c'est épargner.`] },
    { id: 'ri6', notion: 'richesse', enonce: r`Un ménage consomme exactement son revenu brut, ni plus ni moins. Toutes choses égales par ailleurs, sa richesse :`, choix: [r`baisse du montant de la dépréciation`, r`reste constante, car il ne dépense pas plus qu'il ne reçoit`, r`baisse du montant de sa consommation`, r`augmente, car il ne s'endette pas`], bonne: 0,
      pourquoi: [r`Pour garder sa richesse intacte, il faudrait consommer le revenu <b>net</b>, plus faible du montant de la dépréciation. L'usure de ses biens fait baisser le niveau de la baignoire.`, r`C'est le piège : consommer le revenu brut, c'est consommer plus que le revenu net. La dépréciation continue de réduire la richesse.`, r`La consommation est compensée par le revenu brut. Ce qui n'est pas compensé, c'est la dépréciation.`, r`Ne pas s'endetter ne suffit pas : sans épargne, la richesse ne peut pas augmenter.`] },
    { id: 'ri7', notion: 'richesse', enonce: r`Dans le calcul de la richesse, une créance est :`, choix: [r`ce que les autres nous doivent ; elle s'ajoute à la richesse`, r`ce que l'on doit aux autres ; elle se retire de la richesse`, r`un bien d'équipement, compté après sa dépréciation`, r`le revenu que l'on recevra à la prochaine période`], bonne: 0,
      pourquoi: [r`Une créance fait partie de l'actif : c'est une valeur que l'on possède, même si elle est entre les mains d'un autre.`, r`Ça, c'est une dette, qui figure au passif.`, r`Un bien d'équipement est un bien possédé, pas une créance.`, r`Un revenu futur est un flux à venir, pas une créance déjà acquise.`] },
    { id: 'ri8', notion: 'richesse', enonce: r`Selon le cours, dans quel cas la richesse d'un ménage augmente-t-elle ?`, choix: [r`quand sa consommation est inférieure à son revenu net`, r`quand sa consommation est inférieure à son revenu brut`, r`quand son revenu brut dépasse sa dépréciation`, r`quand il emprunte pour acheter un bien`], bonne: 0,
      pourquoi: [r`Le revenu net non consommé est l'épargne, qui s'ajoute au stock de richesse.`, r`Ce n'est pas suffisant : si la consommation est entre le revenu net et le revenu brut, la richesse baisse quand même, à cause de la dépréciation.`, r`Il faut aussi tenir compte de la consommation, qui sort de la baignoire.`, r`Emprunter ajoute autant à l'actif qu'au passif : la richesse ne change pas.`] },
    { id: 'ri9', notion: 'richesse', enonce: r`Une machine perd de la valeur parce qu'un modèle plus performant est sorti, sans avoir été davantage utilisée. Selon le cours, est-ce une dépréciation ?`, choix: [r`oui : c'est de l'obsolescence, une forme de dépréciation`, r`non : seule l'usure due à l'utilisation en est une`, r`non : c'est une baisse de revenu, pas de richesse`, r`oui, mais seulement si l'entreprise revend la machine`], bonne: 0,
      pourquoi: [r`La dépréciation est la réduction de la valeur d'un stock de richesse au fil du temps, par l'usure <b>ou</b> par l'obsolescence.`, r`Le cours cite deux causes : l'usure et l'obsolescence (le simple passage du temps).`, r`La machine est un stock de richesse dont la valeur baisse : c'est la richesse qui est touchée.`, r`La perte de valeur existe que la machine soit revendue ou non.`] },
    { id: 'ri12', notion: 'richesse', enonce: r`Sur la diapositive « Autres concepts clé », le mot « revenus » (les revenus d'activité) désigne :`, choix: [r`les salaires, traitements et autres revenus du travail`, r`le revenu brut moins la dépréciation`, r`le revenu qui n'est pas consommé`, r`tout ce que l'on reçoit, y compris de l'État`], bonne: 0,
      pourquoi: [r`C'est la définition de la diapositive : ce que rapporte le travail.`, r`Ça, c'est le revenu net.`, r`Ça, c'est l'épargne.`, r`Ça, c'est le revenu au sens large, qui compte aussi les revenus d'investissements et ceux versés par l'État.`] },
    { id: 'ri10', notion: 'richesse', ouverte: true, enonce: r`Quelle différence y a-t-il entre la richesse et le revenu ? Appuyez-vous sur l'analogie de la baignoire.`,
      modele: r`La richesse est un stock : c'est l'ensemble des biens possédés (ou leur valeur), moins les dettes, plus les créances, mesuré à un instant donné. Le revenu est un flux : c'est la monnaie reçue au cours d'une période. Dans l'analogie de la baignoire, la richesse est la quantité d'eau dans la baignoire et le revenu est l'eau qui coule du robinet. La dépréciation (l'évaporation) et la consommation (le siphon) sont des flux qui font baisser le niveau.`,
      attendu: [r`Richesse = <b>stock</b>, mesuré à un instant.`, r`Revenu = <b>flux</b>, mesuré sur une période.`, r`La baignoire : l'eau contenue est la richesse, le robinet est le revenu.`, r`Les flux sortants : dépréciation et consommation.`] },
    { id: 'ri11', notion: 'richesse', ouverte: true, enonce: r`Définissez le revenu net et l'épargne. Pourquoi l'achat d'actions n'est-il pas un investissement au sens économique ?`,
      modele: r`Le revenu net est le revenu brut moins la dépréciation : c'est le montant maximum que l'on peut consommer sans épuiser son patrimoine. L'épargne est le revenu qui n'est pas consommé. Quand la consommation est inférieure au revenu net, la richesse augmente. En économie, l'investissement désigne les dépenses en biens d'équipement nouvellement produits, comme des machines ou des bâtiments. Une action est un actif financier, pas un bien d'équipement : en acheter est donc une façon de placer son épargne, pas un investissement.`,
      attendu: [r`Revenu net = revenu brut − <b>dépréciation</b> ; maximum consommable sans réduire sa richesse.`, r`Épargne = revenu <b>non consommé</b> ; elle augmente la richesse.`, r`Investissement = dépenses en <b>biens d'équipement nouvellement produits</b>.`, r`Les actions : un actif financier, donc de l'épargne.`] },

    /* ---------- Emprunter et le taux d'intérêt ---------- */
    { id: 'em1', notion: 'emprunt', enonce: r`Au taux d'intérêt $r$, une personne qui renonce à 1 euro de consommation maintenant pour le prêter pourra consommer plus tard :`, choix: [r`$1 + r$ euros`, r`$r$ euros`, r`$\dfrac{1}{1 + r}$ euro`, r`$1 - r$ euro`], bonne: 0,
      pourquoi: [r`Elle récupère le principal plus les intérêts : $1 \times (1 + r)$. C'est le compromis entre consommation actuelle et future, vu du côté du prêteur.`, r`$r$ n'est que l'intérêt. Le prêteur récupère aussi son euro de principal.`, r`$\dfrac{1}{1+r}$ est ce qu'il faut prêter aujourd'hui pour avoir 1 euro plus tard : le sens du temps est inversé.`, r`Le prêteur ne perd rien : il récupère son euro <b>plus</b> les intérêts.`] },
    { id: 'em2', notion: 'emprunt', enonce: r`Selon le cours, le taux d'intérêt est :`, choix: [r`le prix à payer pour faire avancer du pouvoir d'achat dans le temps`, r`le montant des intérêts versés à la fin du prêt`, r`la part du revenu futur consacrée au remboursement`, r`le rendement des prêts, compte tenu du risque de défaut`], bonne: 0,
      pourquoi: [r`C'est la définition du cours : emprunter ramène du pouvoir d'achat du futur vers le présent, et le taux en est le prix.`, r`Piège niveau / taux : les intérêts sont un montant, le taux est un prix rapporté au principal.`, r`Cette part dépend du montant emprunté et du revenu ; ce n'est pas la définition du taux.`, r`Ça, c'est le rendement attendu d'une banque.`] },
    { id: 'em3', notion: 'emprunt', enonce: r`Selon le cours, quel est le coût d'opportunité de consommer plus maintenant grâce à un emprunt ?`, choix: [r`consommer moins plus tard`, r`réduire sa richesse du montant emprunté`, r`payer des intérêts à la banque centrale`, r`renoncer à épargner maintenant`], bonne: 0,
      pourquoi: [r`C'est le compromis du cours : avoir plus de marchandises maintenant, c'est en avoir moins plus tard.`, r`Emprunter ne change pas la richesse : l'argent reçu (actif) et la dette (passif) se compensent.`, r`L'emprunteur paie les intérêts à son prêteur, pas à la banque centrale.`, r`Quelqu'un qui n'a rien maintenant, comme Julia, n'a rien à épargner : ce à quoi il renonce, c'est de la consommation future.`] },
    { id: 'em4', notion: 'emprunt', enonce: r`Selon le cours, le terme $(1+r)$ représente :`, choix: [r`ce à quoi l'on renonce plus tard pour une unité de consommation de plus maintenant`, r`le montant maximum que l'on peut emprunter, compte tenu de son revenu futur`, r`le revenu futur de l'emprunteur, augmenté des intérêts versés au prêteur`, r`l'écart entre le taux des prêts bancaires et le taux fixé par la banque centrale`], bonne: 0,
      pourquoi: [r`C'est le taux marginal de transformation (MRT) : une unité dépensée maintenant coûte $1+r$ unités plus tard. C'est aussi la pente de la frontière des possibles, en valeur absolue.`, r`Le maximum empruntable est le revenu futur divisé par $(1+r)$, pas $(1+r)$ lui-même.`, r`Le revenu futur est la dotation : il ne dépend pas du taux.`, r`Ça, c'est la marge des banques.`] },
    { id: 'em5', notion: 'emprunt', enonce: r`Quand le taux d'intérêt augmente, la frontière des possibles d'un emprunteur :`, choix: [r`pivote vers l'intérieur autour de sa dotation`, r`se déplace parallèlement vers l'intérieur`, r`pivote vers l'extérieur autour de sa dotation`, r`ne bouge pas : seul son choix sur la frontière change`], bonne: 0,
      pourquoi: [r`Le point « rien maintenant, toute la dotation plus tard » reste possible, mais la droite devient plus raide : son ensemble des possibles se réduit.`, r`Un déplacement parallèle supposerait un changement de dotation, la pente restant la même. Ici, c'est la pente $-(1+r)$ qui change.`, r`Un crédit plus cher réduit ce qu'il peut consommer maintenant : la frontière pivote vers l'intérieur.`, r`La pente de la frontière vaut $-(1+r)$ : quand $r$ change, la frontière elle-même change.`] },
    { id: 'em6', notion: 'emprunt', enonce: r`Pourquoi quelqu'un qui n'a rien maintenant ne peut-il pas emprunter autant que son revenu futur ?`, choix: [r`il doit rendre le principal plus les intérêts, et ce total ne peut pas dépasser son revenu futur`, r`la banque centrale plafonne chaque prêt à une partie du revenu futur de l'emprunteur`, r`l'emprunt réduit sa richesse du montant des intérêts dès le jour où il est accordé`, r`le prêteur exige toujours un collatéral d'une valeur égale à la somme qu'il prête`], bonne: 0,
      pourquoi: [r`Le remboursement vaut principal $\times (1+r)$. Pour qu'il tienne dans son revenu futur, le principal doit être plus petit que ce revenu, d'autant plus que le taux est élevé.`, r`Le cours ne parle d'aucun plafond fixé par la banque centrale.`, r`Le jour de l'emprunt, l'actif et le passif augmentent du même montant : la richesse ne change pas.`, r`Le collatéral est une réponse possible du prêteur au risque, pas une règle générale, et il n'explique pas la limite liée aux intérêts.`] },
    { id: 'em7', notion: 'emprunt', enonce: r`Laquelle de ces affirmations est <b>fausse</b> ?`, choix: [r`une hausse du taux agrandit l'ensemble des possibles de l'emprunteur`, r`un taux plus élevé profite au prêteur, tant que le prêt est remboursé`, r`la pente de la frontière des possibles vaut $-(1+r)$`, r`le remboursement vaut le principal multiplié par $(1+r)$`], bonne: 0,
      pourquoi: [r`C'est l'inverse : la frontière pivote vers l'intérieur et l'ensemble des possibles de l'emprunteur se réduit.`, r`C'est vrai : c'est le conflit d'intérêts entre prêteur et emprunteur sur le taux.`, r`C'est vrai : une unité de plus maintenant coûte $1+r$ unités plus tard.`, r`C'est vrai : principal plus intérêts.`] },
    { id: 'em8', notion: 'emprunt', enonce: r`D'après la formule du cours, on retrouve le taux d'intérêt d'un prêt en :`, choix: [r`divisant le remboursement par le principal, puis en retirant 1`, r`divisant les intérêts par le remboursement total`, r`retirant le principal du remboursement total`, r`divisant le principal par le remboursement, puis en retirant 1`], bonne: 0,
      pourquoi: [r`$r = \dfrac{\text{remboursement}}{\text{principal}} - 1$ : cela revient à rapporter les intérêts à la somme prêtée.`, r`Le taux se calcule sur la somme prêtée (le principal), pas sur la somme rendue.`, r`On obtient le montant des intérêts, pas le taux : piège niveau / taux.`, r`La fraction est inversée : le résultat serait négatif.`] },
    { id: 'em9', notion: 'emprunt', enonce: r`Tant que le prêt est remboursé, une hausse du taux d'intérêt profite :`, choix: [r`au prêteur, d'où un conflit d'intérêts avec l'emprunteur`, r`à l'emprunteur, dont l'ensemble des possibles s'agrandit`, r`aux deux, puisque le prêt rapporte plus à chacun`, r`à la banque centrale, qui encaisse les intérêts`], bonne: 0,
      pourquoi: [r`Le prêteur reçoit plus, l'emprunteur paie plus : leurs intérêts s'opposent sur le taux.`, r`C'est l'inverse : l'ensemble des possibles de l'emprunteur se réduit quand le taux monte.`, r`Ce que l'un gagne sur le taux, l'autre le paie.`, r`Les intérêts d'un prêt sont versés au prêteur.`] },
    { id: 'em10', notion: 'emprunt', ouverte: true, enonce: r`Définissez le taux d'intérêt et expliquez ce que représente $(1+r)$ dans le choix entre consommer maintenant et consommer plus tard.`,
      modele: r`Le taux d'intérêt $r$ est le prix à payer pour faire avancer un certain pouvoir d'achat dans le temps. Emprunter permet d'acheter plus maintenant, au prix d'acheter moins plus tard : celui qui emprunte un principal rembourse ce principal multiplié par $(1+r)$. Le terme $(1+r)$ est donc le compromis entre consommation actuelle et future, ou taux marginal de transformation : pour une unité de consommation en plus aujourd'hui, il faut renoncer à $1+r$ unités dans le futur. C'est la pente de la frontière des possibles, en valeur absolue.`,
      attendu: [r`La définition : le <b>prix</b> pour avancer du pouvoir d'achat dans le temps.`, r`Le remboursement : principal $\times (1+r)$.`, r`$(1+r)$ = compromis (taux marginal de transformation) entre présent et futur.`, r`L'idée de <b>coût d'opportunité</b> : consommer plus maintenant, c'est consommer moins plus tard.`] },
    { id: 'em11', notion: 'emprunt', ouverte: true, enonce: r`Quelqu'un n'a rien maintenant et recevra un revenu plus tard. Que se passe-t-il pour lui si le taux d'intérêt augmente fortement ? Illustrez avec la frontière des possibles et dites qui gagne à cette hausse.`,
      modele: r`Pour consommer maintenant, il doit emprunter, et il rembourse le principal multiplié par $(1+r)$. Quand le taux augmente, chaque unité ramenée vers le présent coûte plus cher : avec le même revenu futur, il peut emprunter moins. Sa frontière des possibles part toujours du même point (rien maintenant, tout son revenu plus tard), mais elle devient plus raide : elle pivote vers l'intérieur autour de sa dotation. Son ensemble des possibles se réduit. Le prêteur, lui, gagne davantage tant que le prêt est remboursé : il y a un conflit d'intérêts entre prêteur et emprunteur. C'est ce qu'illustre le cas de Julia face au taux de Chambar.`,
      attendu: [r`L'emprunt maximal <b>baisse</b> : le remboursement principal $\times (1+r)$ doit tenir dans le revenu futur.`, r`La frontière <b>pivote vers l'intérieur</b> autour de la dotation.`, r`L'<b>ensemble des possibles se réduit</b>.`, r`Le prêteur y gagne : <b>conflit d'intérêts</b>.`] },

    /* ---------- Le bilan ---------- */
    { id: 'bi1', notion: 'bilan', enonce: r`L'identité du bilan s'écrit $\text{actif} \equiv \text{passif} + \text{valeur nette}$. Pourquoi est-elle toujours vraie ?`, choix: [r`parce que la valeur nette est définie comme l'actif moins le passif`, r`parce que les ménages s'arrangent pour équilibrer leurs comptes`, r`parce que l'actif et le passif varient toujours du même montant`, r`parce que la loi interdit d'avoir plus de dettes que de biens`], bonne: 0,
      pourquoi: [r`C'est une identité comptable, vraie par construction : la valeur nette est ce qui reste quand on retire le passif de l'actif.`, r`Personne n'a besoin de s'arranger : l'égalité est vraie par définition, même pour un ménage surendetté (sa valeur nette est alors négative).`, r`C'est vrai pour un emprunt, pas pour une consommation : dépenser réduit l'actif sans toucher au passif. C'est la valeur nette qui fait l'ajustement.`, r`Une valeur nette négative est possible : une banque insolvable en est un exemple. L'identité reste vraie.`] },
    { id: 'bi2', notion: 'bilan', enonce: r`Un ménage rembourse une partie de sa dette avec l'argent de son compte. Sa valeur nette :`, choix: [r`ne change pas`, r`augmente, car sa dette baisse`, r`baisse, car son compte baisse`, r`augmente des intérêts qu'il n'aura plus à payer`], bonne: 0,
      pourquoi: [r`Rembourser, comme emprunter, réduit l'actif et le passif du même montant : la différence reste la même.`, r`La dette baisse, mais l'actif aussi : les deux effets s'annulent.`, r`Le compte baisse, mais la dette aussi : la valeur nette ne bouge pas.`, r`Les intérêts futurs ne sont pas encore au bilan ; le remboursement, lui, ne change pas la valeur nette.`] },
    { id: 'bi3', notion: 'bilan', enonce: r`Vrai ou faux : emprunter rend plus riche, puisque l'actif augmente.`, choix: [r`Faux`, r`Vrai`, r`Vrai, tant que l'argent emprunté n'est pas dépensé`], bonne: 0,
      pourquoi: [r`L'actif augmente du montant emprunté, mais le passif aussi (la dette) : la valeur nette, c'est-à-dire la richesse, ne change pas.`, r`C'est le piège du cours : « j'ai emprunté 10 000 euros, donc je suis plus riche de 10 000 euros » est faux.`, r`Même avant toute dépense, la dette est au passif : la valeur nette est inchangée. Dépenser l'argent la ferait ensuite baisser.`] },
    { id: 'bi4', notion: 'bilan', enonce: r`Selon le cours, qu'est-ce qui fait varier la valeur nette d'un ménage ?`, choix: [r`le revenu la fait monter ; la consommation et la dépréciation la font baisser`, r`les emprunts la font monter ; les remboursements de dettes la font baisser`, r`les remboursements reçus la font monter ; les prêts accordés la font baisser`, r`seuls ses revenus d'activité la font monter ; ses impôts la font baisser`], bonne: 0,
      pourquoi: [r`C'est la baignoire : la valeur nette est le niveau d'eau. Emprunter ou prêter ne la change pas.`, r`Emprunter et rembourser modifient l'actif et le passif du même montant : la valeur nette ne bouge pas.`, r`Prêter remplace des liquidités par une créance de même valeur ; être remboursé fait l'inverse : rien ne change.`, r`Tous les revenus comptent, pas seulement ceux du travail, et la consommation et la dépréciation la font aussi baisser.`] },
    { id: 'bi5', notion: 'bilan', enonce: r`D'après l'identité du bilan, si l'on connaît le passif et la valeur nette d'un ménage, on obtient son actif en :`, choix: [r`additionnant le passif et la valeur nette`, r`retirant la valeur nette du passif`, r`retirant le passif de la valeur nette`, r`divisant le passif par la valeur nette`], bonne: 0,
      pourquoi: [r`$\text{actif} \equiv \text{passif} + \text{valeur nette}$.`, r`On obtiendrait un nombre sans signification : l'actif est la somme des deux, pas une différence.`, r`C'est la valeur nette qui se calcule par une différence, mais entre l'actif et le passif.`, r`Un rapport de ce genre ressemble au ratio de levier (actif sur capitaux propres), pas à l'identité du bilan.`] },
    { id: 'bi6', notion: 'bilan', enonce: r`Laquelle de ces opérations modifie la valeur nette d'un ménage ?`, choix: [r`payer un repas au restaurant avec son compte`, r`emprunter de l'argent à sa banque`, r`prêter de l'argent de son compte à un ami`, r`rembourser une dette avec l'argent de son compte`], bonne: 0,
      pourquoi: [r`La consommation réduit l'actif sans réduire le passif : la valeur nette baisse.`, r`Emprunter ajoute autant à l'actif qu'au passif : la valeur nette ne bouge pas.`, r`Prêter remplace des liquidités par une créance de même valeur : l'actif total est le même.`, r`Rembourser réduit l'actif et le passif du même montant : la valeur nette ne bouge pas.`] },
    { id: 'bi7', notion: 'bilan', enonce: r`Quand on prête à un ami de l'argent pris sur son compte, dans son propre bilan :`, choix: [r`l'actif total ne change pas : des liquidités deviennent une créance`, r`l'actif baisse, et la valeur nette aussi, jusqu'au remboursement`, r`le passif augmente, puisque l'argent est engagé auprès d'un tiers`, r`la valeur nette augmente du montant des intérêts à venir`], bonne: 0,
      pourquoi: [r`Ce qu'on nous doit fait partie de l'actif. On échange des liquidités contre une créance de même valeur : actif, passif et valeur nette restent les mêmes.`, r`C'est oublier la créance : l'ami nous doit la somme, c'est un actif.`, r`Le passif, c'est ce que l'on doit. Ici, c'est l'ami qui doit de l'argent.`, r`Au moment du prêt, rien ne change. Les intérêts ne s'ajouteront qu'une fois perçus.`] },
    { id: 'bi8', notion: 'bilan', enonce: r`Après un emprunt, tant que rien n'est remboursé, qu'est-ce qui fait grossir le passif de l'emprunteur au fil du temps ?`, choix: [r`les intérêts, qui s'ajoutent à la dette`, r`la consommation de la somme empruntée`, r`la dépréciation de ses biens`, r`la baisse de son revenu futur`], bonne: 0,
      pourquoi: [r`Le remboursement vaut principal $\times (1+r)$ : avec le temps, la dette inclut les intérêts. C'est pourquoi la dette de Julia est plus élevée plus tard qu'au moment de l'emprunt.`, r`Consommer réduit l'<b>actif</b> (les liquidités) : la dette, elle, ne bouge pas.`, r`La dépréciation réduit la valeur de ce que l'on possède, donc l'actif, pas le passif.`, r`Le revenu est un flux qui arrive à l'actif ; il ne change pas ce que l'on doit.`] },
    { id: 'bi9', notion: 'bilan', ouverte: true, enonce: r`Définissez le bilan, l'actif, le passif et la valeur nette, puis écrivez l'identité qui les relie.`,
      modele: r`Un bilan résume ce qu'un ménage ou une entreprise possède, et ce qu'il ou elle doit aux autres. L'actif est toute valeur qui est possédée, y compris ce que les autres nous doivent. Le passif est toute valeur due à d'autres. La valeur nette est la différence entre l'actif et le passif : elle correspond à la richesse. L'identité du bilan s'écrit : actif = passif + valeur nette. Elle est vraie par définition.`,
      attendu: [r`Bilan : ce que l'on <b>possède</b> et ce que l'on <b>doit</b>.`, r`Actif = valeur possédée ; passif = valeur due.`, r`Valeur nette = actif − passif (la richesse).`, r`L'identité : <b>actif = passif + valeur nette</b>.`] },
    { id: 'bi10', notion: 'bilan', ouverte: true, enonce: r`Expliquez pourquoi emprunter ne modifie pas la valeur nette, puis ce qui la modifie. Illustrez avec l'exemple de Julia, qui emprunte puis consomme.`,
      modele: r`Un prêt ajoute en même temps un élément à l'actif et un élément au passif : l'argent emprunté est un actif, et la dette est un passif de valeur égale. La différence entre les deux, la valeur nette, ne change donc pas. Julia part d'une valeur nette nulle. Juste après l'emprunt, elle détient la somme empruntée à l'actif et doit la même somme au passif : sa valeur nette est toujours nulle. C'est quand elle consomme cette somme que sa valeur nette devient négative, car l'actif baisse et la dette reste. Plus tard, son revenu la fait remonter. La valeur nette monte avec le revenu et baisse avec la consommation et la dépréciation.`,
      attendu: [r`L'emprunt crée un <b>actif</b> (l'argent reçu) et un <b>passif</b> égal (la dette).`, r`Donc actif − passif est <b>inchangé</b>.`, r`Julia : juste après l'emprunt, valeur nette inchangée ; après consommation, valeur nette <b>négative</b>.`, r`Ce qui change la valeur nette : le <b>revenu</b>, la <b>consommation</b>, la <b>dépréciation</b>.`] },

    /* ---------- Banques et création monétaire ---------- */
    { id: 'cr1', notion: 'creation', enonce: r`Selon le cours, comment une banque réalise-t-elle des bénéfices ?`, choix: [r`elle verse sur les dépôts des intérêts inférieurs à ceux qu'elle facture sur ses prêts`, r`elle crée de la monnaie légale, qu'elle prête ensuite à ses clients avec intérêts`, r`elle place les dépôts de ses clients à la banque centrale, qui les rémunère`, r`elle facture chaque paiement que ses clients font aux clients d'autres banques`], bonne: 0,
      pourquoi: [r`C'est la définition du cours : une banque est une entreprise qui réalise des bénéfices en prêtant et en empruntant, grâce à l'écart entre les deux taux.`, r`Seule la banque centrale crée de la monnaie légale. Une banque commerciale crée de la monnaie bancaire.`, r`Les banques ne gardent qu'une petite part de réserves à la banque centrale ; leurs bénéfices viennent des prêts.`, r`Le paiement est un service des banques, mais le cours explique leurs bénéfices par l'écart entre taux des prêts et taux des dépôts.`] },
    { id: 'cr2', notion: 'creation', enonce: r`La banque centrale crédite le compte qu'une banque commerciale détient chez elle. Selon le cours :`, choix: [r`elle crée de la base monétaire, c'est-à-dire de la monnaie légale`, r`elle crée de la monnaie bancaire, mais pas de base monétaire`, r`elle ne crée rien : elle déplace de la monnaie existante`, r`elle ne crée de base monétaire que si la banque la retire en billets`], bonne: 0,
      pourquoi: [r`Les réserves des banques à la banque centrale font partie de la base monétaire. En créditant ces comptes, la banque centrale crée de la monnaie légale.`, r`La monnaie bancaire naît des prêts des banques commerciales à leurs clients.`, r`Déplacer de la base monétaire, c'est ce que font les banques commerciales quand leurs clients se paient entre eux. La banque centrale, elle, peut en créer.`, r`Piège : les comptes des banques à la banque centrale détiennent déjà de la monnaie légale. Les créditer suffit à créer de la base monétaire, sans aucun billet.`] },
    { id: 'cr3', notion: 'creation', enonce: r`Selon le cours, les banques commerciales créent de la monnaie :`, choix: [r`en accordant des prêts`, r`en recevant des dépôts en espèces`, r`en empruntant à la banque centrale`, r`en émettant des billets`], bonne: 0,
      pourquoi: [r`Quand la banque crédite le compte de l'emprunteur, un dépôt apparaît qui n'existait pas : c'est de la monnaie bancaire.`, r`Un dépôt en espèces change la forme de la monnaie (des billets deviennent un solde de compte), sans rien créer.`, r`Dans ce cas, c'est la banque centrale qui crée de la base monétaire en créditant le compte de la banque.`, r`Les billets sont de la monnaie légale : seule la banque centrale peut en créer.`] },
    { id: 'cr4', notion: 'creation', enonce: r`Pour la banque commerciale qui la crée, la monnaie bancaire est :`, choix: [r`un passif`, r`un actif`, r`une partie de ses capitaux propres`, r`de la base monétaire`], bonne: 0,
      pourquoi: [r`La banque doit cette somme au client, à sa demande. L'actif correspondant, c'est le prêt.`, r`C'est un actif pour le <b>client</b>, qui possède le dépôt. Pour la banque, c'est une dette.`, r`Les capitaux propres sont l'actif moins le passif. La monnaie bancaire est une dette envers les clients.`, r`La base monétaire est la monnaie légale, que seule la banque centrale crée.`] },
    { id: 'cr5', notion: 'creation', enonce: r`Quand une banque commerciale accorde un prêt en créditant le compte de son client, la base monétaire :`, choix: [r`ne change pas`, r`augmente du montant du prêt`, r`baisse du montant du prêt`, r`augmente si le client retire ensuite des billets`], bonne: 0,
      pourquoi: [r`Le prêt crée de la monnaie bancaire, pas de la base monétaire, que seule la banque centrale peut créer.`, r`Ce qui augmente du montant du prêt, c'est l'offre de monnaie (les dépôts), pas la base monétaire.`, r`La banque ne sort rien de ses réserves : elle inscrit simplement la somme sur le compte du client.`, r`Retirer des billets déplace de la base monétaire de la banque vers le client : la quantité totale ne change pas.`] },
    { id: 'cr6', notion: 'creation', enonce: r`Qu'appelle-t-on monnaie au sens large ?`, choix: [r`la base monétaire plus la monnaie bancaire`, r`les billets plus les réserves à la banque centrale`, r`la monnaie bancaire seule, qui en forme l'essentiel`, r`toute la richesse des ménages et des entreprises`], bonne: 0,
      pourquoi: [r`C'est la formule du cours. Le manuel précise qu'il s'agit de la monnaie entre les mains des agents non bancaires.`, r`Billets, pièces et réserves forment la base monétaire, une partie seulement de la monnaie au sens large.`, r`La monnaie bancaire en est bien l'essentiel, mais la monnaie au sens large compte aussi la base monétaire.`, r`La richesse comprend des biens (logements, terres) qui ne sont pas de la monnaie.`] },
    { id: 'cr7', notion: 'creation', enonce: r`Un client dépose des billets sur son compte. Dans le bilan de sa banque :`, choix: [r`l'actif (base monétaire) et le passif (dû au client) augmentent du même montant`, r`seul l'actif augmente : les billets appartiennent désormais à la banque`, r`seul le passif augmente : la banque doit cette somme au client`, r`la banque crée de la monnaie bancaire du montant du dépôt`], bonne: 0,
      pourquoi: [r`La banque détient les billets (actif) et doit la somme au client, remboursable à vue (passif).`, r`La banque doit rendre cet argent au client quand il le demande : c'est une dette, donc un passif en face.`, r`Les billets déposés sont maintenant détenus par la banque : ils figurent à son actif.`, r`Un dépôt en espèces ne crée pas de monnaie : il en change la forme. Seul un prêt crée de la monnaie bancaire.`] },
    { id: 'cr8', notion: 'creation', enonce: r`Laquelle de ces opérations crée de la monnaie ?`, choix: [r`une banque accorde un prêt en créditant le compte d'un client`, r`un client dépose ses billets sur son compte courant`, r`un client paie un commerçant client d'une autre banque`, r`un client retire des billets au distributeur`], bonne: 0,
      pourquoi: [r`Le dépôt créé par le prêt n'existait pas avant : l'offre de monnaie augmente.`, r`Des billets deviennent un dépôt : la monnaie change de forme, sa quantité ne change pas.`, r`Le paiement déplace de la monnaie existante d'une banque à l'autre : c'est le service de paiement des banques.`, r`Un dépôt redevient des billets : rien n'est créé.`] },
    { id: 'cr9', notion: 'creation', enonce: r`Selon le cours, que fait une banque quand son client paie un client d'une autre banque ?`, choix: [r`elle transfère de la base monétaire à l'autre banque`, r`elle crée de la monnaie bancaire dans l'autre banque`, r`elle accorde un prêt du même montant à l'autre banque`, r`rien : la monnaie bancaire suffit entre banques`], bonne: 0,
      pourquoi: [r`Pour payer une autre banque, il faut de la monnaie légale : la banque du payeur transfère de la base monétaire à celle du bénéficiaire.`, r`Une banque ne crée de la monnaie bancaire que chez elle, en prêtant à ses clients.`, r`Aucun prêt n'est nécessaire si la banque a assez de base monétaire ; sinon elle emprunte sur le marché monétaire.`, r`C'est l'inverse : la monnaie bancaire ne suffit pas pour régler une autre banque.`] },
    { id: 'cr10', notion: 'creation', enonce: r`Selon le cours, qu'est-ce qui augmente la valeur nette d'une banque qui prête ?`, choix: [r`les intérêts versés par l'emprunteur`, r`le prêt lui-même, dès qu'il est accordé`, r`le dépôt créé sur le compte de l'emprunteur`, r`le remboursement du principal par l'emprunteur`], bonne: 0,
      pourquoi: [r`Les intérêts sont un revenu pour la banque : ils augmentent ses profits accumulés, donc sa valeur nette.`, r`Le prêt (actif) est compensé par le dépôt créé (passif) : la valeur nette ne change pas.`, r`Le dépôt est un passif : il ne peut pas enrichir la banque.`, r`Piège : quand le principal est remboursé, la créance (actif) disparaît en même temps que la somme reçue la remplace. Seuls les intérêts enrichissent.`] },
    { id: 'cr11', notion: 'creation', ouverte: true, enonce: r`Expliquez comment une banque commerciale crée de la monnaie en accordant un prêt. Appuyez-vous sur son bilan.`,
      modele: r`Quand une banque accorde un prêt, elle crédite le compte bancaire de l'emprunteur. Dans son bilan, l'actif augmente du montant du prêt, que l'emprunteur lui doit, et le passif augmente du même montant, le dépôt qu'elle doit à son client. L'emprunteur peut utiliser ce dépôt pour payer : l'offre de monnaie a augmenté, alors que la base monétaire n'a pas changé. Dans l'exemple du cours, la banque Bonus ne va chercher l'argent prêté à Gino nulle part : elle inscrit la somme sur son compte. Cette monnaie s'appelle la monnaie bancaire ; c'est un passif pour la banque.`,
      attendu: [r`La banque <b>crédite le compte</b> de l'emprunteur.`, r`Bilan : le <b>prêt à l'actif</b>, le <b>dépôt au passif</b>, pour le même montant.`, r`L'offre de monnaie augmente, la <b>base monétaire ne change pas</b>.`, r`Le nom : <b>monnaie bancaire</b> (différente de la monnaie légale).`] },
    { id: 'cr12', notion: 'creation', ouverte: true, enonce: r`Quelle différence y a-t-il entre la base monétaire et la monnaie bancaire ? Qu'appelle-t-on monnaie au sens large ?`,
      modele: r`La base monétaire est la monnaie légale : les billets et les pièces, ainsi que les réserves des banques commerciales à la banque centrale. Elle doit être acceptée comme moyen de paiement par la loi et seule la banque centrale peut la créer. La monnaie bancaire est créée par les banques commerciales quand elles accordent des prêts. Elle n'est pas de la monnaie légale et c'est un passif pour la banque. La monnaie au sens large est la somme de la base monétaire et de la monnaie bancaire.`,
      attendu: [r`Base monétaire = <b>monnaie légale</b> (billets, pièces, réserves), créée par la <b>banque centrale</b>.`, r`Monnaie bancaire = créée par les <b>banques commerciales</b> en accordant des prêts.`, r`La monnaie bancaire est un <b>passif</b> de la banque.`, r`Monnaie au sens large = base monétaire <b>+</b> monnaie bancaire.`] },

    /* ---------- Les risques des banques ---------- */
    { id: 'rq1', notion: 'risques', enonce: r`Pourquoi la transformation des échéances expose-t-elle une banque au risque de liquidité ?`, choix: [r`elle doit ses dépôts à vue, mais ne peut pas exiger ses prêts avant leur terme`, r`ses emprunteurs risquent de ne pas rembourser leurs prêts à l'échéance`, r`elle emprunte à long terme et prête à court terme aux ménages`, r`elle doit garder en monnaie légale l'équivalent de tous ses dépôts`], bonne: 0,
      pourquoi: [r`Elle emprunte à court terme (dépôts retirables à tout moment) et prête à long terme. Si les déposants réclament leur argent, ses prêts ne peuvent pas être récupérés à temps.`, r`Ça, c'est le risque de défaut : il concerne la qualité des prêts, pas le décalage des échéances.`, r`C'est le sens inverse : la banque emprunte à court terme et prête à long terme.`, r`C'est justement parce qu'elle garde beaucoup moins de monnaie légale que de dépôts qu'elle court ce risque.`] },
    { id: 'rq2', notion: 'risques', enonce: r`Pourquoi dit-on que la banque réalise une transformation de liquidité ?`, choix: [r`ses dépôts, au passif, sont liquides ; ses prêts, à l'actif, sont illiquides`, r`ses prêts, à l'actif, sont liquides ; ses dépôts, au passif, sont gelés`, r`elle revend ses prêts pour les transformer en dépôts liquides`, r`elle convertit la monnaie bancaire de ses clients en monnaie légale`], bonne: 0,
      pourquoi: [r`Les déposants peuvent récupérer leur argent tout de suite, alors que les prêts sont « gelés » jusqu'à leur échéance : la banque transforme des dépôts liquides en prêts illiquides.`, r`C'est le piège du cours : le sens est renversé.`, r`Les prêts ne peuvent justement pas être échangés facilement contre du liquide : c'est ce qui les rend illiquides.`, r`Il s'agit du décalage entre la liquidité de ce que la banque doit et celle de ce qu'elle possède, pas d'une conversion en billets.`] },
    { id: 'rq3', notion: 'risques', enonce: r`Selon le cours, une banque peut-elle faire faillite sans ruée bancaire ?`, choix: [r`oui : par de mauvais investissements, comme des prêts non remboursés`, r`non : seule une ruée bancaire peut provoquer sa faillite`, r`non : l'État sauve toujours une banque en difficulté`, r`oui, mais seulement si la banque centrale lui refuse un prêt`], bonne: 0,
      pourquoi: [r`Comme toute entreprise : des prêts non remboursés font baisser son actif, et si sa valeur nette devient négative, elle est insolvable.`, r`Le cours cite deux causes de faillite : la ruée bancaire et les mauvais investissements.`, r`L'État sauve <b>certaines</b> banques, trop importantes pour le système financier : ce n'est pas automatique.`, r`Le cours ne parle pas de cela : la faillite sans ruée vient de prêts qui ne sont pas remboursés.`] },
    { id: 'rq4', notion: 'risques', enonce: r`Pourquoi une simple rumeur peut-elle provoquer la faillite d'une banque dont les prêts sont sains ?`, choix: [r`chacun veut retirer avant les autres, et la banque, qui a prêté à long terme, ne peut pas payer tout le monde`, r`la rumeur fait perdre de la valeur aux prêts, qui deviennent irrécouvrables, et la banque est insolvable`, r`la rumeur pousse les emprunteurs à cesser de rembourser, ce qui fait baisser l'actif de la banque`, r`la banque centrale cesse de prêter aux banques visées par une rumeur, qui manquent de base monétaire`], bonne: 0,
      pourquoi: [r`C'est la ruée bancaire : la banque a parié que les déposants ne retireraient pas tous en même temps. Si tous se présentent, le risque de liquidité se réalise, même avec de bons prêts.`, r`Les prêts restent sains : les emprunteurs continueront à rembourser. Le problème est le délai, pas la qualité des prêts.`, r`La ruée vient des <b>déposants</b>, pas des emprunteurs. Le risque de défaut est un autre risque.`, r`Rien de tel dans le cours : la ruée vient du comportement des déposants.`] },
    { id: 'rq5', notion: 'risques', enonce: r`Pourquoi une banque commerciale garde-t-elle beaucoup moins de monnaie légale que le total de ses dépôts ?`, choix: [r`elle gagne de l'argent en prêtant, et parie que les déposants ne retireront pas tous en même temps`, r`la banque centrale lui interdit de détenir plus de base monétaire que ses transactions nettes`, r`les dépôts sont à son actif : ce sont des fonds qu'elle a déjà placés ailleurs`, r`la monnaie légale perd de la valeur avec le temps, contrairement aux dépôts`], bonne: 0,
      pourquoi: [r`Ses profits viennent des intérêts sur les prêts. Garder toute la monnaie légale ne rapporterait rien ; elle accepte donc le risque de liquidité.`, r`Le cours ne mentionne aucune interdiction de ce genre.`, r`Les dépôts sont au <b>passif</b> : la banque les doit à ses clients. Ce sont les prêts qui sont à l'actif.`, r`Rien de tel dans le cours : la raison est la recherche de profit, au prix d'un risque de liquidité.`] },
    { id: 'rq6', notion: 'risques', enonce: r`Selon le cours, pourquoi un État peut-il sauver une grande banque en difficulté, alors qu'il laisse une grande entreprise industrielle faire faillite ?`, choix: [r`une crise bancaire peut faire s'effondrer tout le système financier`, r`les banques commerciales appartiennent en général à l'État`, r`la faillite d'une banque ne touche que ses actionnaires`, r`les banques créent la monnaie légale, qui disparaîtrait avec elles`], bonne: 0,
      pourquoi: [r`Contrairement à la faillite d'une entreprise, une crise bancaire peut faire s'effondrer le système financier : certaines banques sont trop importantes pour qu'on les laisse tomber.`, r`C'est la banque <b>centrale</b> qui appartient généralement à l'État, pas les banques commerciales.`, r`C'est l'inverse : la faillite d'une banque touche bien au-delà de ses actionnaires (déposants, autres banques, paiements).`, r`Seule la banque centrale crée la monnaie légale. Les banques commerciales créent la monnaie bancaire.`] },
    { id: 'rq7', notion: 'risques', enonce: r`Quel enchaînement décrit une ruée bancaire, selon le cours ?`, choix: [r`inquiétude des déposants → chacun veut retirer le premier → prêts impossibles à récupérer à temps → faillite`, r`mauvais prêts → emprunteurs qui ne remboursent pas → valeur nette négative → faillite`, r`hausse du taux directeur → crédit plus cher → moins de prêts → faillite`, r`manque de base monétaire → emprunt sur le marché monétaire → taux plus élevé → faillite`], bonne: 0,
      pourquoi: [r`C'est l'enchaînement du cours : le pari de la banque échoue quand tous les déposants se présentent en même temps ; le risque de liquidité se réalise.`, r`C'est une faillite <b>sans</b> ruée, par de mauvais investissements : le risque de défaut, pas la ruée.`, r`Le cours ne décrit pas une ruée par la politique de la banque centrale.`, r`Emprunter de la base monétaire sur le marché monétaire est une opération normale pour régler les transactions nettes.`] },
    { id: 'rq8', notion: 'risques', enonce: r`Une banque a une valeur nette positive, mais un jour de ruée elle ne peut pas payer tous ses déposants. Elle est :`, choix: [r`solvable, mais confrontée au risque de liquidité`, r`insolvable, puisqu'elle ne rembourse pas ses dettes`, r`confrontée au risque de défaut de ses déposants`, r`exclue du crédit par les autres banques`], bonne: 0,
      pourquoi: [r`Son actif dépasse son passif : elle est solvable. Mais ses actifs (des prêts) ne peuvent pas être transformés assez vite en liquide : c'est le risque de liquidité.`, r`Insolvable veut dire valeur nette négative. Manquer de liquide un jour donné n'est pas la même chose.`, r`Le risque de défaut concerne les <b>emprunteurs</b> qui ne remboursent pas. Les déposants sont des créanciers de la banque.`, r`« Exclu du crédit » décrit un emprunteur peu fortuné à qui l'on refuse tout prêt, pas une banque un jour de ruée.`] },
    { id: 'rq9', notion: 'risques', ouverte: true, enonce: r`Expliquez ce qu'est la transformation des échéances et présentez les deux risques auxquels une banque fait face.`,
      modele: r`La transformation des échéances est le service par lequel les banques empruntent à court terme et prêtent à long terme : les dépôts peuvent être retirés à tout moment, alors que les prêts ne sont remboursés qu'après un délai déterminé. C'est aussi une transformation de liquidité, car les dépôts sont liquides et les prêts sont illiquides. La banque fait face au risque de défaut, c'est-à-dire le risque que les prêts ne soient pas remboursés. Elle fait aussi face au risque de liquidité : elle peut ne pas pouvoir transformer ses actifs en liquide assez vite pour répondre aux retraits des déposants.`,
      attendu: [r`Transformation des échéances : dépôts <b>à vue</b>, prêts <b>à long terme</b>.`, r`Transformation de liquidité : dépôts <b>liquides</b>, prêts <b>illiquides</b>.`, r`<b>Risque de défaut</b> : prêts non remboursés.`, r`<b>Risque de liquidité</b> : impossibilité de trouver du liquide assez vite.`] },
    { id: 'rq10', notion: 'risques', ouverte: true, enonce: r`Qu'est-ce qu'une ruée bancaire ? Expliquez pourquoi elle peut mener à la faillite et pourquoi le gouvernement peut choisir d'intervenir.`,
      modele: r`Une ruée bancaire est une situation dans laquelle tous les déposants réclament leur argent en même temps, parce qu'ils craignent que la banque fasse faillite. Or les banques prêtent beaucoup plus que ce qu'elles détiennent en monnaie légale, et leurs prêts sont à long terme : elles ne peuvent pas en exiger le remboursement immédiat. La banque ne peut donc pas payer tout le monde et peut faire faillite. Le gouvernement peut intervenir car, contrairement à la faillite d'une entreprise ordinaire, une crise bancaire peut faire s'effondrer l'ensemble du système financier.`,
      attendu: [r`La définition : <b>tous les déposants</b> réclament leur argent en même temps.`, r`La cause de l'impasse : la banque détient <b>peu de monnaie légale</b> par rapport aux dépôts.`, r`Les prêts à <b>long terme</b> ne peuvent pas être récupérés tout de suite.`, r`L'intervention : une crise bancaire peut <b>faire s'effondrer le système financier</b>.`] },

    /* ---------- Marché monétaire et taux d'intérêt ---------- */
    { id: 'tx1', notion: 'taux', enonce: r`Selon le cours, pourquoi n'y a-t-il pas de lien direct entre la base monétaire dont une banque a besoin et le montant des prêts qu'elle accorde ?`, choix: [r`elle n'en a besoin que pour régler le solde net de ses paiements avec les autres banques`, r`la banque centrale lui fournit gratuitement toute la base monétaire dont elle a besoin`, r`ses prêts sont versés en monnaie légale, créée pour elle au moment où elle prête`, r`elle n'en a besoin que pour constituer ses capitaux propres, pas pour ses prêts`], bonne: 0,
      pourquoi: [r`Dans la journée, les paiements entre banques vont dans les deux sens et s'annulent en grande partie. Seul le solde net doit être réglé en base monétaire.`, r`La banque centrale prête la base monétaire, mais au taux directeur : ce n'est pas gratuit.`, r`C'est l'inverse : un prêt crédite le compte du client en monnaie <b>bancaire</b>.`, r`Les capitaux propres sont la différence entre l'actif et le passif, pas un stock de base monétaire.`] },
    { id: 'tx2', notion: 'taux', enonce: r`Vrai ou faux : pour régler ce qu'elle doit à une autre banque, une banque commerciale peut payer avec de la monnaie bancaire.`, choix: [r`Faux`, r`Vrai`, r`Vrai, si les deux banques sont sur le même marché monétaire`], bonne: 0,
      pourquoi: [r`Entre banques, il faut de la monnaie légale : la banque transfère de la base monétaire, et l'emprunte sur le marché monétaire si elle n'en a pas assez.`, r`La monnaie bancaire est une dette de la banque envers ses clients : elle ne sert pas à régler une autre banque.`, r`Le marché monétaire sert justement à emprunter la base monétaire qui manque. Il ne permet pas de payer en monnaie bancaire.`] },
    { id: 'tx3', notion: 'taux', enonce: r`D'après le cours, sur le marché monétaire, la <b>demande</b> de monnaie de base dépend :`, choix: [r`du nombre de transactions que les banques commerciales doivent effectuer`, r`d'une décision de la banque centrale`, r`du nombre de billets que les ménages gardent chez eux`, r`du taux de prêt bancaire fixé par les banques`], bonne: 0,
      pourquoi: [r`Plus les banques ont de paiements nets à régler, plus elles ont besoin de monnaie de base.`, r`C'est l'<b>offre</b> de monnaie de base qui est une décision de la banque centrale.`, r`Le cours relie la demande aux transactions que les banques ont à régler, pas aux billets des ménages.`, r`Le taux des prêts bancaires agit sur la demande de prêts des ménages et des entreprises, pas sur la demande de base monétaire décrite par le cours.`] },
    { id: 'tx4', notion: 'taux', enonce: r`Laquelle de ces affirmations sur le taux directeur est <b>fausse</b> ?`, choix: [r`c'est le taux que paient les ménages sur leurs prêts immobiliers`, r`il est fixé par la banque centrale`, r`c'est le taux d'intérêt sur la base monétaire`, r`le taux des prêts bancaires évolue en général dans le même sens`], bonne: 0,
      pourquoi: [r`Les ménages paient le taux de prêt bancaire, fixé par les banques commerciales : le taux directeur plus une marge.`, r`C'est vrai : c'est sa définition.`, r`C'est vrai : il s'applique aux banques qui empruntent de la base monétaire.`, r`C'est vrai : les banques répercutent leur coût de financement, comme une entreprise ajuste ses prix à ses coûts.`] },
    { id: 'tx5', notion: 'taux', enonce: r`Selon le cours, la marge (ou spread) des banques est :`, choix: [r`l'écart entre le taux de prêt bancaire et le taux directeur`, r`l'écart entre le taux directeur et le taux du marché monétaire`, r`le rapport entre le taux de prêt bancaire et le taux directeur`, r`la part des dépôts que la banque garde en réserve`], bonne: 0,
      pourquoi: [r`C'est une différence, que la banque centrale ne contrôle pas : elle dépend du risque du prêt et des coûts des banques.`, r`Le taux du marché monétaire s'aligne sur le taux directeur : il n'y a pas de marge entre eux.`, r`Piège : la marge est un écart (en points), pas un multiple.`, r`Ce sont les réserves ; la marge porte sur les taux.`] },
    { id: 'tx6', notion: 'taux', enonce: r`La banque centrale relève son taux directeur, mais les banques réduisent leur marge exactement du même nombre de points. Le taux des prêts bancaires :`, choix: [r`ne change pas`, r`monte autant que le taux directeur`, r`baisse, puisque la marge baisse`, r`monte, car il suit toujours le taux directeur`], bonne: 0,
      pourquoi: [r`Taux de prêt = taux directeur + marge : la hausse de l'un est exactement compensée par la baisse de l'autre.`, r`Ce serait le cas si la marge restait la même.`, r`La marge baisse, mais le taux directeur monte d'autant.`, r`Le cours dit « généralement » : la banque centrale ne contrôle pas la marge, qui peut compenser.`] },
    { id: 'tx7', notion: 'taux', enonce: r`La banque centrale relève son taux directeur. Quel enchaînement est conforme au cours ?`, choix: [r`la base monétaire coûte plus cher → les banques relèvent en général leurs taux de prêt → la demande de prêts baisse`, r`la banque centrale impose un taux de prêt plus élevé → les banques prêtent moins → la base monétaire baisse`, r`les banques empruntent plus cher → elles réduisent toujours leur marge → le taux des prêts ne change pas`], bonne: 0,
      pourquoi: [r`Comme une entreprise qui répercute ses coûts sur ses prix, les banques ajustent leurs taux dans le même sens que le taux directeur. Or la demande de prêts dépend du taux des prêts bancaires.`, r`La banque centrale ne fixe pas le taux des prêts aux ménages et aux entreprises : elle fixe le taux directeur.`, r`Le cours dit que le taux des prêts évolue généralement dans la même direction que le taux directeur.`] },
    { id: 'tx8', notion: 'taux', enonce: r`Une banque commerciale propose de prêter de la base monétaire à une autre banque à un taux supérieur au taux directeur. Selon le cours :`, choix: [r`aucune banque n'acceptera : on peut toujours emprunter à la banque centrale au taux directeur`, r`elle trouvera preneur, car le taux du marché monétaire résulte de l'offre et de la demande entre banques`, r`elle trouvera preneur si les banques ont beaucoup de transactions à régler ce jour-là`], bonne: 0,
      pourquoi: [r`La banque centrale prête toute quantité de base monétaire demandée au taux qu'elle a choisi : personne n'emprunte plus cher ailleurs. C'est ainsi qu'elle fixe le taux à court terme.`, r`C'est le piège du cours : sur ce marché, le prix est une décision de la banque centrale, pas le résultat d'une rencontre libre.`, r`Plus de transactions augmente la quantité empruntée, pas le taux : l'offre de la banque centrale est horizontale.`] },
    { id: 'tx9', notion: 'taux', enonce: r`Dans le schéma du système financier, qui fixe le taux des prêts bancaires ?`, choix: [r`les banques commerciales, pour maximiser leurs profits, compte tenu du taux directeur et du risque perçu`, r`la banque centrale, pour atteindre la dépense désirée, en fixant directement le taux de chaque prêt`, r`les épargnants, qui exigent un rendement quand ils achètent des obligations d'État ou déposent leur argent`], bonne: 0,
      pourquoi: [r`Elles partent du taux directeur et tiennent compte du niveau de risque du prêt.`, r`La banque centrale fixe le taux <b>directeur</b>. Il influence le taux des prêts, mais ne le détermine pas seul.`, r`Les épargnants prêtent sur le marché monétaire ou déposent dans les banques. Ils ne fixent pas le taux des prêts.`] },
    { id: 'tx10', notion: 'taux', ouverte: true, enonce: r`Expliquez comment se détermine le taux d'intérêt sur le marché monétaire, en raisonnant en termes d'offre et de demande de monnaie de base.`,
      modele: r`Les banques commerciales ont besoin de monnaie de base pour couvrir leurs transactions nettes. Elles l'empruntent sur le marché monétaire au taux d'intérêt à court terme. La demande de monnaie de base dépend du nombre de transactions que les banques doivent effectuer. L'offre est une décision de la banque centrale, seule à pouvoir créer cette monnaie. Comme elle contrôle l'offre, la banque centrale peut choisir le taux : elle prête toute quantité demandée au taux qu'elle a fixé, le taux directeur.`,
      attendu: [r`Le besoin : couvrir les <b>transactions nettes</b>.`, r`La <b>demande</b> dépend du nombre de transactions des banques commerciales.`, r`L'<b>offre</b> est une décision de la banque centrale.`, r`Conséquence : la banque centrale <b>fixe le taux</b> (taux directeur).`] },
    { id: 'tx11', notion: 'taux', ouverte: true, enonce: r`Quelle différence y a-t-il entre le taux directeur et le taux de prêt bancaire ? Comment sont-ils liés ?`,
      modele: r`Le taux directeur est le taux d'intérêt sur la base monétaire, fixé par la banque centrale. Le taux de prêt bancaire est le taux d'intérêt moyen appliqué par les banques commerciales aux entreprises et aux ménages. Il est généralement supérieur au taux directeur : la différence est la marge, qui permet aux banques de réaliser des bénéfices et de couvrir le risque. La banque centrale ne contrôle pas cette marge, qui varie d'un pays à l'autre, mais le taux des prêts évolue généralement dans la même direction que le taux directeur, comme une entreprise ajuste ses prix à ses coûts.`,
      attendu: [r`Taux directeur : sur la <b>base monétaire</b>, fixé par la <b>banque centrale</b>.`, r`Taux de prêt bancaire : taux moyen des <b>banques commerciales</b> pour les ménages et les entreprises.`, r`Le second est <b>supérieur</b> : la différence est la marge, non contrôlée par la banque centrale.`, r`Ils évoluent généralement <b>dans la même direction</b>.`] },

    /* ---------- Le bilan d'une banque et le levier ---------- */
    { id: 'gb1', notion: 'gestion', enonce: r`Une banque accorde un prêt à une entreprise en créditant son compte. Dans le bilan de la banque :`, choix: [r`l'actif (le prêt) et le passif (le dépôt) augmentent d'autant ; les capitaux propres ne changent pas`, r`l'actif augmente, et les capitaux propres aussi, puisque la banque gagne une créance`, r`le passif baisse, car la banque se défait de cet argent en le versant à l'entreprise`, r`l'actif ne change pas : la banque échange de la base monétaire contre une créance`], bonne: 0,
      pourquoi: [r`Le prêt est ce que l'entreprise doit à la banque : un actif. Le compte crédité est ce que la banque doit à l'entreprise : un passif. Les deux s'équilibrent.`, r`La banque ne s'enrichit pas en prêtant : elle doit autant (le dépôt) qu'on lui doit (le prêt).`, r`La banque ne puise dans rien : elle crée un dépôt, qui s'ajoute à son passif.`, r`La banque ne donne pas de base monétaire : elle inscrit la somme sur le compte. C'est ce qui crée de la monnaie.`] },
    { id: 'gb2', notion: 'gestion', enonce: r`Un client retire des billets de son compte. Dans le bilan de sa banque :`, choix: [r`l'actif (les liquidités) et le passif (le dépôt) baissent d'autant ; la valeur nette ne change pas`, r`seul l'actif baisse : la valeur nette baisse, puisque la banque perd ces billets`, r`le passif augmente, car la banque doit remplacer les billets qu'elle a donnés`, r`rien ne change : les billets appartenaient déjà au client`], bonne: 0,
      pourquoi: [r`La banque rend des billets (actif en moins) et ne doit plus cette somme au client (dépôt en moins, au passif). Ses capitaux propres sont intacts.`, r`C'est oublier que le dépôt était une dette de la banque : en le rendant, elle réduit aussi son passif.`, r`Payer une dette la réduit : le dépôt est un passif qui diminue.`, r`Les billets déposés figuraient à l'actif de la banque : leur sortie modifie son bilan.`] },
    { id: 'gb3', notion: 'gestion', enonce: r`Selon le cours, le ratio de levier d'une banque est :`, choix: [r`actifs / capitaux propres`, r`capitaux propres / actifs`, r`dettes / actifs`, r`dettes / capitaux propres`], bonne: 0,
      pourquoi: [r`C'est la définition du cours. Plus il est élevé, plus la banque dépend de la dette.`, r`La fraction est inversée : on obtiendrait la part des capitaux propres dans l'actif.`, r`C'est la part de l'actif financée par la dette, pas le ratio de levier du cours.`, r`Le ratio du cours met l'actif, pas les dettes, au numérateur.`] },
    { id: 'gb4', notion: 'gestion', enonce: r`Deux banques ont le même actif, mais l'une a un ratio de levier bien plus élevé que l'autre. Elles subissent la même perte sur leur actif. Selon le cours :`, choix: [r`la plus endettée a moins de capitaux propres pour absorber la perte : elle devient insolvable la première`, r`les deux deviennent insolvables en même temps, puisque leur perte et leur actif sont identiques`, r`la plus endettée résiste mieux, car ses dettes absorbent une partie de la perte subie`, r`aucune ne devient insolvable tant que les déposants ne retirent pas leur argent`], bonne: 0,
      pourquoi: [r`Les dettes ne baissent pas : toute la perte tombe sur les capitaux propres. Avec un levier plus élevé, ils sont plus petits et s'effacent plus vite.`, r`La même perte n'a pas le même effet : elle se compare aux capitaux propres, pas à l'actif.`, r`C'est l'inverse : les dettes restent dues en entier, elles n'absorbent rien.`, r`L'insolvabilité vient de la valeur nette négative, pas des retraits : c'est le risque de liquidité qui dépend des déposants.`] },
    { id: 'gb5', notion: 'gestion', enonce: r`Une banque est insolvable quand :`, choix: [r`sa valeur nette est négative`, r`elle détient peu de monnaie légale`, r`son ratio de levier est élevé`, r`elle ne peut pas payer tous ses déposants un jour de ruée`], bonne: 0,
      pourquoi: [r`La valeur de son actif est alors inférieure à celle de son passif : même en vendant tout, elle ne peut pas rembourser tout ce qu'elle doit.`, r`Les banques détiennent toujours peu de monnaie légale. Cela crée un risque de liquidité, pas l'insolvabilité.`, r`Un levier élevé rend la banque fragile, mais ne la rend pas insolvable en soi.`, r`C'est un manque de liquide : une banque peut être solvable et ne pas pouvoir payer tout le monde le même jour.`] },
    { id: 'gb6', notion: 'gestion', enonce: r`Pourquoi, selon le cours, un ratio de levier élevé rend-il une banque fragile ?`, choix: [r`les dettes ne baissent pas quand l'actif perd de la valeur : une petite perte efface les capitaux propres`, r`un levier élevé oblige la banque à verser des intérêts plus élevés à tous ses déposants`, r`un levier élevé signifie que la banque garde trop de réserves, qui ne lui rapportent rien`, r`une banque très endettée ne peut plus emprunter de base monétaire à la banque centrale`], bonne: 0,
      pourquoi: [r`Toute la perte tombe sur les capitaux propres, qui sont minces quand le levier est élevé : la banque devient vite insolvable.`, r`Le cours n'établit pas ce lien : le danger du levier tient à la minceur des capitaux propres.`, r`Le levier compare l'actif aux capitaux propres ; il ne mesure pas les réserves.`, r`Rien de tel dans le cours : la banque centrale prête toute quantité au taux directeur.`] },
    { id: 'gb7', notion: 'gestion', enonce: r`Selon le cours, comment le ratio de levier d'une grande banque se compare-t-il à celui d'une entreprise industrielle ?`, choix: [r`il est bien plus élevé : la banque finance son actif presque entièrement par de la dette`, r`il est plus faible : la banque garde plus de capitaux propres pour rassurer ses déposants`, r`il est comparable : les grandes entreprises, banques ou non, s'endettent autant`, r`il est plus élevé, car la banque est bien plus rentable que l'entreprise industrielle`], bonne: 0,
      pourquoi: [r`C'est la comparaison du cours entre Barclays avant la crise et Honda : la banque n'a qu'une très petite part de capitaux propres.`, r`C'est l'inverse : les capitaux propres d'une banque sont très faibles par rapport à son actif.`, r`L'entreprise industrielle du cours est bien moins endettée que la banque.`, r`Le levier mesure la dépendance à la dette, pas la rentabilité.`] },
    { id: 'gb8', notion: 'gestion', enonce: r`Le rendement attendu d'une banque est :`, choix: [r`le rendement de ses prêts, en tenant compte du risque de défaut`, r`le taux d'intérêt affiché sur ses prêts`, r`le taux d'intérêt qu'elle verse sur les dépôts`, r`le taux directeur augmenté de sa marge`], bonne: 0,
      pourquoi: [r`Tous les clients ne remboursent pas : la banque en tient compte pour évaluer ce que ses prêts rapporteront vraiment.`, r`Le taux affiché ne serait le rendement que si tous les prêts étaient remboursés.`, r`Ça, c'est un coût d'intérêts pour la banque, pas un rendement.`, r`Ça, c'est le taux de prêt bancaire, affiché, sans tenir compte des défauts.`] },
    { id: 'gb9', notion: 'gestion', enonce: r`Une banque ferme des agences et remplace des prêts sûrs par des prêts risqués à un taux plus élevé. Selon le cours :`, choix: [r`ses coûts opérationnels baissent ; son rendement attendu ne monte pas forcément`, r`ses coûts d'intérêts baissent ; son rendement attendu monte avec le taux`, r`ses coûts opérationnels baissent ; son rendement attendu monte forcément`, r`ses revenus baissent ; son rendement attendu baisse forcément`], bonne: 0,
      pourquoi: [r`Les loyers des agences sont des coûts opérationnels. Le rendement attendu tient compte du risque de défaut : si beaucoup d'emprunteurs ne remboursent pas, un taux affiché plus élevé peut rapporter moins.`, r`Les coûts d'intérêts sont les intérêts payés sur les dépôts et les emprunts : fermer des agences n'y change rien.`, r`Le taux affiché n'est pas le rendement attendu : il faut tenir compte des défauts.`, r`Rien n'oblige le rendement attendu à baisser : tout dépend de la part des emprunteurs qui ne remboursent pas.`] },
    { id: 'gb10', notion: 'gestion', enonce: r`Selon le cours, à qui la valeur nette d'une banque est-elle due ?`, choix: [r`aux actionnaires`, r`aux déposants`, r`à la banque centrale`, r`aux emprunteurs`], bonne: 0,
      pourquoi: [r`La valeur nette d'une banque correspond à ce qui est dû à ses propriétaires, les actionnaires : on l'appelle aussi capitaux propres.`, r`Ce qui est dû aux déposants, ce sont les dépôts, au passif.`, r`Ce que la banque doit à la banque centrale fait partie de ses emprunts, au passif.`, r`Ce sont les emprunteurs qui doivent de l'argent à la banque : leurs prêts sont à son actif.`] },
    { id: 'gb11', notion: 'gestion', enonce: r`Une banque subit des pertes sur ses prêts (des emprunteurs ne remboursent pas). Ses dettes ne changent pas. Qui supporte la perte en premier ?`, choix: [r`les actionnaires : les capitaux propres baissent d'autant`, r`les déposants : leurs dépôts baissent d'autant`, r`la banque centrale, qui compense les prêts impayés`, r`les autres emprunteurs, dont le taux augmente aussitôt`], bonne: 0,
      pourquoi: [r`La valeur nette est ce qui est dû aux actionnaires. Les dettes restant les mêmes, toute baisse de l'actif réduit d'autant les capitaux propres.`, r`Les dépôts sont une dette de la banque : ils ne baissent pas quand les prêts perdent de la valeur.`, r`Le cours ne prévoit rien de tel : la perte touche d'abord les capitaux propres.`, r`La banque peut relever ses taux plus tard, mais la perte, elle, réduit tout de suite ses capitaux propres.`] },
    { id: 'gb14', notion: 'gestion', enonce: r`Selon le cours, l'effet de levier décrit :`, choix: [r`la dépendance d'une entreprise à l'égard de la dette`, r`le rendement des prêts, compte tenu du risque de défaut`, r`l'écart entre le taux de prêt bancaire et le taux directeur`, r`la transformation de dépôts liquides en prêts illiquides`], bonne: 0,
      pourquoi: [r`C'est la phrase de la diapositive. On le mesure par le ratio de levier : actifs / capitaux propres.`, r`Ça, c'est le rendement attendu.`, r`Ça, c'est la marge (ou spread).`, r`Ça, c'est la transformation de liquidité.`] },
    { id: 'gb15', notion: 'gestion', enonce: r`Selon le cours, les revenus d'une banque sont :`, choix: [r`les intérêts et le remboursement des prêts`, r`les salaires des agents et les loyers des agences`, r`les intérêts payés sur les dépôts et les emprunts`, r`les dépôts des clients et les emprunts aux banques`], bonne: 0,
      pourquoi: [r`C'est ce que la banque reçoit de ses clients emprunteurs.`, r`Ce sont ses coûts opérationnels.`, r`Ce sont ses coûts d'intérêts : ce qu'elle paie sur ses passifs.`, r`Ce sont ses passifs, ce qu'elle doit : pas des revenus.`] },
    { id: 'gb12', notion: 'gestion', ouverte: true, enonce: r`Décrivez le bilan d'une banque (actif, passif, valeur nette) et dites quand une banque est insolvable.`,
      modele: r`À l'actif d'une banque figurent surtout les prêts qu'elle a accordés aux ménages et aux entreprises, ainsi que ses réserves à la banque centrale, ses actifs financiers et ses bâtiments. Au passif figurent ses emprunts : principalement les dépôts de ses clients, et ses autres emprunts, par exemple auprès d'autres banques. La valeur nette est la différence entre les actifs et les passifs. Elle correspond à ce qui est dû aux actionnaires, et on l'appelle aussi capitaux propres. Si la valeur nette est négative, c'est-à-dire si l'actif vaut moins que le passif, la banque est insolvable.`,
      attendu: [r`Actif : surtout les <b>prêts</b> accordés.`, r`Passif : les <b>emprunts</b> de la banque, dont les <b>dépôts</b>.`, r`Valeur nette = actifs − passifs = <b>capitaux propres</b>, dus aux actionnaires.`, r`Insolvable : valeur nette <b>négative</b>.`] },
    { id: 'gb13', notion: 'gestion', ouverte: true, enonce: r`Définissez l'effet de levier et le ratio de levier d'une banque. Expliquez pourquoi un levier élevé rend une banque vulnérable à une baisse de la valeur de ses actifs.`,
      modele: r`L'effet de levier décrit la dépendance d'une entreprise à l'égard de la dette. Le ratio de levier d'une banque est le rapport entre ses actifs et ses capitaux propres. Un levier élevé signifie que les capitaux propres sont très faibles par rapport à l'actif : la banque finance son actif presque entièrement par de la dette, bien plus qu'une entreprise industrielle. Comme la dette ne diminue pas quand les actifs perdent de la valeur, toute la perte tombe sur les capitaux propres. Plus le levier est élevé, plus la baisse de valeur qui suffit à effacer la valeur nette est petite : la banque devient alors insolvable.`,
      attendu: [r`Effet de levier : la <b>dépendance à la dette</b>.`, r`Ratio de levier = <b>actifs / capitaux propres</b>.`, r`Mécanisme : les dettes ne baissent pas, la perte tombe sur les <b>capitaux propres</b>.`, r`Conséquence : une <b>petite baisse</b> de la valeur de l'actif rend la banque <b>insolvable</b>.`] },

    /* ---------- Le rationnement du crédit ---------- */
    { id: 'ra1', notion: 'rationnement', enonce: r`Le cours compare le marché du crédit au marché du travail. Pour le prêteur, quel est l'équivalent de l'effort du salarié, que l'employeur ne peut pas inscrire au contrat ?`, choix: [r`la prudence et l'effort de l'emprunteur dans la conduite du projet`, r`le taux d'intérêt du prêt, que l'emprunteur s'engage à payer`, r`le collatéral apporté par l'emprunteur pour garantir le prêt`, r`le montant du prêt accordé par le prêteur à l'emprunteur`], bonne: 0,
      pourquoi: [r`Dans les deux cas, ce qui compte pour le principal (prêteur, employeur) dépend d'actions de l'agent qu'aucun contrat ne peut garantir.`, r`Le taux est l'équivalent du salaire : il <b>figure</b> dans le contrat.`, r`Le collatéral est une réponse du prêteur au problème, et il peut figurer dans le contrat.`, r`Le montant prêté est écrit dans le contrat : il est vérifiable.`] },
    { id: 'ra2', notion: 'rationnement', enonce: r`Un collatéral est :`, choix: [r`un bien donné en garantie, que le prêteur récupère si le prêt n'est pas remboursé`, r`la part de sa propre richesse que l'emprunteur place dans le projet financé`, r`le supplément de taux demandé aux emprunteurs risqués pour couvrir le défaut`, r`une somme que la banque centrale verse pour garantir les dépôts des clients`], bonne: 0,
      pourquoi: [r`Dans un prêt hypothécaire, par exemple, le collatéral est le logement.`, r`Ça, ce sont les capitaux propres de l'emprunteur.`, r`Un taux plus élevé est une autre réponse au risque, mais ce n'est pas un bien mis en garantie.`, r`Rien de tel dans le cours : le collatéral est apporté par l'emprunteur.`] },
    { id: 'ra3', notion: 'rationnement', enonce: r`Selon le cours, pourquoi les capitaux propres que l'emprunteur place dans son projet réduisent-ils le conflit d'intérêts ?`, choix: [r`il a plus à perdre, donc intérêt à être prudent, et sa mise signale qu'il croit à son projet`, r`ils servent de garantie : le prêteur les saisit et en devient propriétaire si le projet échoue`, r`ils suppriment le risque de défaut, puisque le projet est déjà payé en partie par l'emprunteur`, r`ils permettent au prêteur d'inscrire l'effort de l'emprunteur dans le contrat de crédit`], bonne: 0,
      pourquoi: [r`Le cours donne deux raisons : l'incitation (il perd sa mise si le projet échoue) et le signal (il croit en la qualité du projet).`, r`Ça, c'est le collatéral, un bien distinct que le prêteur récupère. Les capitaux propres sont placés <b>dans</b> le projet.`, r`Le risque de défaut diminue, mais ne disparaît pas : des événements imprévus peuvent toujours faire échouer le projet.`, r`L'effort reste invérifiable : aucun contrat ne peut le garantir. Les capitaux propres changent les incitations, pas le contrat.`] },
    { id: 'ra4', notion: 'rationnement', enonce: r`Qu'est-ce qui distingue un emprunteur <b>exclu</b> du crédit d'un emprunteur <b>contraint</b> par le crédit ?`, choix: [r`l'exclu n'obtient aucun prêt ; le contraint en obtient un, à des conditions défavorables`, r`le contraint n'obtient aucun prêt ; l'exclu en obtient un, à des conditions défavorables`, r`l'exclu est insolvable ; le contraint est solvable, mais n'a pas de collatéral`, r`l'exclu est refusé par la banque centrale ; le contraint, par les banques`], bonne: 0,
      pourquoi: [r`Ce sont les deux formes du rationnement : le refus de tout prêt quelles que soient les conditions, ou un prêt plus cher.`, r`Les définitions sont inversées.`, r`L'insolvabilité (valeur nette négative) n'est pas le critère : il s'agit d'obtenir ou non un prêt.`, r`La banque centrale ne prête pas aux ménages : le rationnement vient des prêteurs.`] },
    { id: 'ra5', notion: 'rationnement', enonce: r`Un ménage peu fortuné obtient un prêt, mais à un taux bien plus élevé que celui proposé aux ménages riches. Ce ménage est :`, choix: [r`contraint par le crédit`, r`exclu du crédit`, r`insolvable`, r`rationné par la banque centrale`], bonne: 0,
      pourquoi: [r`Il peut emprunter, mais seulement à des conditions défavorables.`, r`Exclu voudrait dire qu'il n'obtient aucun prêt, quelles que soient les conditions.`, r`Insolvable signifie que l'actif vaut moins que le passif. Rien ne le dit ici.`, r`Le rationnement du crédit vient des prêteurs, face au conflit d'intérêts, pas de la banque centrale.`] },
    { id: 'ra6', notion: 'rationnement', enonce: r`Sur le marché du crédit, quel élément peut être fixé par le contrat entre prêteur et emprunteur ?`, choix: [r`le taux d'intérêt`, r`l'effort fourni par l'emprunteur`, r`la prudence de l'emprunteur`, r`la qualité réelle du projet`], bonne: 0,
      pourquoi: [r`Le taux est écrit dans le contrat et vérifiable.`, r`L'effort n'est pas vérifiable par le prêteur : il reste hors contrat.`, r`La prudence ne peut pas être imposée par un contrat : c'est le cœur du problème principal-agent.`, r`L'emprunteur en sait plus que le prêteur sur la qualité du projet : c'est l'asymétrie d'information.`] },
    { id: 'ra7', notion: 'rationnement', enonce: r`Selon le cours, le rationnement du crédit prend deux formes. Lesquelles ?`, choix: [r`des conditions défavorables pour les uns, un refus de tout prêt pour les autres`, r`une hausse du taux directeur et une baisse de la base monétaire`, r`un plafond de prêt fixé par l'État et un taux maximal autorisé`, r`des prêts plus courts aux ménages, plus longs aux entreprises`], bonne: 0,
      pourquoi: [r`Ceux qui ont moins de richesse empruntent à des conditions défavorables (contraints) ou se voient refuser tout prêt (exclus). Le cas de Chambar montre les deux.`, r`Ce sont des décisions de politique monétaire, pas du rationnement du crédit.`, r`Le cours explique le rationnement par le comportement des prêteurs, pas par une règle de l'État.`, r`Rien de tel dans le cours : le rationnement porte sur les conditions et l'accès au crédit.`] },
    { id: 'ra8', notion: 'rationnement', enonce: r`Le cours cite le proverbe rapporté par Adam Smith : « L'argent fait l'argent. » Quel mécanisme du rationnement du crédit illustre-t-il ?`, choix: [r`les plus riches apportent capitaux propres et collatéral, donc empruntent à de meilleures conditions`, r`les banques créent de la monnaie quand elles prêtent, sans avoir besoin de dépôts au préalable`, r`la richesse est l'accumulation de l'épargne, donc ceux qui épargnent deviennent plus riches`, r`les intérêts reçus par les prêteurs augmentent leur richesse à chaque période de prêt`], bonne: 0,
      pourquoi: [r`Ceux qui ont de la richesse à mettre en jeu réduisent le conflit d'intérêts avec le prêteur ; les autres sont contraints ou exclus. La richesse donne accès au crédit, qui permet de s'enrichir.`, r`C'est vrai, mais c'est la création monétaire, pas le rationnement du crédit.`, r`C'est vrai, mais cela ne concerne pas l'accès au crédit.`, r`Les intérêts enrichissent le prêteur, mais le rationnement porte sur l'accès des emprunteurs au crédit.`] },
    { id: 'ra9', notion: 'rationnement', ouverte: true, enonce: r`Expliquez pourquoi la relation entre un prêteur et un emprunteur est un problème de type principal-agent.`,
      modele: r`Le prêteur est le principal et l'emprunteur est l'agent. Le prêteur ne peut pas être certain que l'emprunteur fera assez d'efforts pour que le projet réussisse, et l'emprunteur en sait plus que lui sur la qualité du projet : il y a une asymétrie d'information. Ces informations sont indisponibles ou invérifiables. Le prêteur ne peut donc pas écrire un contrat qui garantisse que les fonds seront utilisés avec prudence et que le prêt sera remboursé : le contrat est incomplet. Il en résulte un conflit d'intérêts : si le projet échoue, c'est le prêteur qui perd de l'argent.`,
      attendu: [r`Les rôles : prêteur = <b>principal</b>, emprunteur = <b>agent</b>.`, r`L'<b>asymétrie d'information</b> : effort de l'emprunteur, qualité du projet.`, r`Le contrat ne peut pas garantir effort, prudence et remboursement (<b>contrat incomplet</b>).`, r`Le <b>conflit d'intérêts</b> qui en résulte.`] },
    { id: 'ra10', notion: 'rationnement', ouverte: true, enonce: r`Qu'est-ce que le rationnement du crédit ? Expliquez pourquoi il touche surtout ceux qui ont peu de richesse.`,
      modele: r`Le rationnement du crédit est le processus par lequel ceux qui ont moins de richesses empruntent à des conditions défavorables par rapport à ceux qui en possèdent plus, ou se voient refuser tout prêt. Pour réduire le conflit d'intérêts, le prêteur demande à l'emprunteur des capitaux propres ou un collatéral. Or celui qui a peu de richesse ne peut pas en fournir assez. Le prêteur lui demande donc un taux plus élevé, ou refuse de prêter. On dit que l'emprunteur est contraint par le crédit s'il emprunte à des conditions défavorables, et exclu du crédit s'il n'obtient aucun prêt.`,
      attendu: [r`La définition : moins de richesse, donc des <b>conditions défavorables</b> ou un <b>refus</b>.`, r`Le prêteur exige <b>capitaux propres</b> ou <b>collatéral</b> pour réduire le conflit d'intérêts.`, r`Les moins riches <b>ne peuvent pas en fournir</b> assez.`, r`La distinction <b>contraint</b> par le crédit et <b>exclu</b> du crédit.`] },
    /* ---------- Lire les graphiques du cours ---------- */
    { id: 'lg1', notion: 'emprunt', visuel: frontiereFixe([10]), enonce: r`Sur cette frontière des possibles, que représente le point où la droite coupe l'axe horizontal ?`,
      choix: [r`l'emprunt maximal : tout le revenu futur sert à rembourser`, r`la dotation de Julia, le revenu qu'elle recevra plus tard`, r`ce que Julia consomme maintenant si elle n'emprunte rien`, r`le montant total des intérêts qu'elle devra payer`], bonne: 0,
      pourquoi: [r`À ce point, Julia ne consomme rien plus tard : tout son revenu futur rembourse le principal et les intérêts. C'est le maximum qu'elle peut consommer maintenant.`, r`La dotation est sur l'axe vertical : c'est ce qu'elle consomme plus tard si elle n'emprunte rien.`, r`Sans emprunt, elle ne consomme rien maintenant : c'est le point sur l'axe vertical.`, r`Les intérêts ne se lisent pas sur un axe : ils sont l'écart entre le remboursement et la somme empruntée.`] },
    { id: 'lg2', notion: 'emprunt', visuel: frontiereFixe([10, 78]), enonce: r`On passe de la frontière pleine (taux de 10 %) à la frontière en pointillé (taux de 78 %). Comment décrire ce changement ?`,
      choix: [r`la frontière pivote vers l'intérieur autour de la dotation : l'ensemble des possibles se réduit`, r`la frontière se déplace parallèlement vers le bas : le revenu futur de Julia baisse`, r`la frontière pivote vers l'extérieur : Julia peut consommer davantage maintenant`], bonne: 0,
      pourquoi: [r`Le point sur l'axe vertical ne bouge pas, mais la droite devient plus raide : Julia peut emprunter beaucoup moins.`, r`Le revenu futur reste le même : les deux droites partent du même point de l'axe vertical. Seule la pente change.`, r`C'est l'inverse : un crédit plus cher réduit ce qu'elle peut consommer maintenant.`] },
    { id: 'lg3', notion: 'emprunt', visuel: frontiereFixe([10, 78]), enonce: r`Pourquoi la frontière en pointillé, au taux le plus élevé, coupe-t-elle l'axe horizontal plus près de l'origine ?`,
      choix: [r`chaque dollar avancé coûte plus cher à rendre : avec le même revenu futur, Julia emprunte moins`, r`le revenu futur de Julia a baissé, puisqu'une partie part en intérêts plus élevés`, r`le prêteur réduit le montant qu'il accepte de prêter quand son taux augmente`, r`Julia préfère consommer davantage plus tard quand le taux d'intérêt augmente`], bonne: 0,
      pourquoi: [r`Le remboursement vaut principal $\times (1+r)$ : plus $r$ est élevé, plus le principal qui tient dans son revenu futur est petit.`, r`Son revenu futur ne change pas : c'est le point de l'axe vertical, commun aux deux droites.`, r`La frontière décrit ce que Julia peut rembourser, pas une décision du prêteur.`, r`La frontière décrit ce qui est possible, pas ce que Julia préfère.`] },
    { id: 'lg4', notion: 'emprunt', visuel: frontiereFixe([10]), enonce: r`Que mesure la pente de cette frontière des possibles ?`,
      choix: [r`ce qu'il faut renoncer à consommer plus tard pour un dollar de plus maintenant, soit $1+r$`, r`le taux d'intérêt $r$, c'est-à-dire les intérêts payés sur chaque dollar emprunté`, r`la part du revenu futur de Julia qu'elle consacre au remboursement du prêt`, r`le montant maximum que Julia peut emprunter maintenant à ce taux d'intérêt`], bonne: 0,
      pourquoi: [r`La pente vaut $-(1+r)$ : c'est le taux marginal de transformation entre le présent et le futur.`, r`Piège : chaque dollar avancé coûte les intérêts <b>et</b> le dollar lui-même, soit $1+r$, pas seulement $r$.`, r`Cette part dépend du point choisi sur la droite ; la pente, elle, est la même partout.`, r`L'emprunt maximal se lit à l'intersection avec l'axe horizontal, pas dans la pente.`] },
    { id: 'lg5', notion: 'emprunt', visuel: frontiereFixe([10, 78]), enonce: r`Pourquoi les deux frontières partent-elles du même point de l'axe vertical ?`,
      choix: [r`si Julia n'emprunte rien, elle consomme sa dotation plus tard, quel que soit le taux`, r`le taux d'intérêt n'a aucun effet sur ce que Julia peut consommer maintenant`, r`le prêteur demande le même remboursement aux deux taux d'intérêt`], bonne: 0,
      pourquoi: [r`Sans emprunt, pas d'intérêts : ce point est toujours possible. Le taux ne change que le prix pour avancer de la consommation.`, r`Le taux change la pente, donc tout le reste de la frontière : au taux élevé, Julia peut beaucoup moins consommer maintenant.`, r`Pour un même emprunt, le remboursement est bien plus élevé au taux le plus fort. Au point de départ, il n'y a simplement pas d'emprunt.`] },
    { id: 'lg6', notion: 'bilan', visuel: JULIA_BILANS, enonce: r`D'après ces bilans, à quel moment la valeur nette de Julia est-elle négative ?`,
      choix: [r`maintenant, après avoir consommé la somme empruntée`, r`maintenant, juste après avoir emprunté`, r`plus tard, après avoir reçu son revenu`], bonne: 0,
      pourquoi: [r`Son actif est retombé à zéro, sa dette est toujours là : la valeur nette est négative.`, r`Juste après l'emprunt, elle détient autant qu'elle doit : valeur nette nulle. Emprunter ne change pas la richesse.`, r`Plus tard, son revenu dépasse sa dette : sa valeur nette est positive.`] },
    { id: 'lg7', notion: 'bilan', visuel: JULIA_BILANS, enonce: r`Entre les deux premiers bilans, la valeur nette de Julia baisse. Qu'est-ce qui l'a fait baisser ?`,
      choix: [r`la consommation de la somme empruntée`, r`l'emprunt lui-même`, r`les intérêts à payer sur le prêt`, r`la dépréciation de son revenu futur`], bonne: 0,
      pourquoi: [r`La consommation vide l'actif sans toucher à la dette : c'est elle qui fait baisser la valeur nette.`, r`L'emprunt avait été fait avant le premier bilan, qui affiche une valeur nette nulle : un emprunt ajoute autant à l'actif qu'au passif.`, r`Les intérêts n'apparaissent que plus tard, dans le troisième bilan.`, r`Le revenu futur n'est pas encore au bilan, et la dépréciation porte sur des biens possédés.`] },
    { id: 'lg8', notion: 'bilan', visuel: JULIA_BILANS, enonce: r`Entre le deuxième et le troisième bilan, la dette de Julia augmente. Pourquoi, et qu'en serait-il avec un taux d'intérêt plus élevé ?`,
      choix: [r`les intérêts s'ajoutent au prêt ; avec un taux plus élevé, la dette grossirait davantage`, r`elle a emprunté de nouveau pour consommer ; un taux plus élevé l'en aurait dissuadée`, r`sa consommation s'ajoute à sa dette ; le taux d'intérêt n'y changerait rien du tout`, r`les intérêts s'ajoutent au prêt ; le taux ne change que sa valeur nette, pas sa dette`], bonne: 0,
      pourquoi: [r`La dette devient principal $\times (1+r)$. Plus le taux est élevé, plus elle grossit, et plus la valeur nette de Julia, plus tard, est faible.`, r`Aucun nouvel emprunt n'apparaît dans les bilans : seule la dette initiale a grossi.`, r`La consommation réduit l'actif, pas la dette. La hausse de la dette vient des intérêts, qui dépendent du taux.`, r`Le taux agit justement sur la dette (le passif), et par elle sur la valeur nette.`] },
    { id: 'lg9', notion: 'creation', visuel: BONUS_PRET, enonce: r`Dans ce bilan de la banque Bonus, où se trouve la monnaie que la banque a créée en prêtant à Gino ?`,
      choix: [r`au passif : la somme ajoutée au compte de Gino, remboursable à vue`, r`à l'actif : le prêt, puisque c'est lui qui donne à Gino de quoi payer`, r`à l'actif : la base monétaire, que la banque a augmentée en prêtant`], bonne: 0,
      pourquoi: [r`La banque crédite le compte de Gino : ce dépôt nouveau est de la monnaie bancaire, et c'est un passif pour elle.`, r`Le prêt est la créance de la banque sur Gino. Gino paie avec son dépôt, pas avec le prêt.`, r`La base monétaire n'a pas bougé. Une banque commerciale ne crée pas de base monétaire.`] },
    { id: 'lg10', notion: 'creation', visuel: BONUS_PRET, enonce: r`D'après ce bilan, qu'est-ce que le prêt à Gino a changé ?`,
      choix: [r`l'actif et le passif ont augmenté du montant du prêt ; la base monétaire n'a pas bougé`, r`la base monétaire a augmenté du montant du prêt, puisque le prêt a créé de la monnaie`, r`la valeur nette de la banque a augmenté du montant de sa nouvelle créance sur Gino`], bonne: 0,
      pourquoi: [r`Le prêt entre à l'actif, le dépôt créé entre au passif. La base monétaire, que seule la banque centrale crée, ne change pas.`, r`Le total de l'actif augmente, mais pas la base monétaire : le prêt crée de la monnaie bancaire.`, r`Actif et passif augmentent du même montant : la valeur nette ne change pas. La banque ne s'enrichit qu'avec les intérêts.`] },
    { id: 'lg11', notion: 'creation', visuel: PART_BASE_FIGEE, enonce: r`Que montre ce graphique sur la composition de la monnaie au sens large avant la crise financière ?`,
      choix: [r`l'essentiel de la monnaie est de la monnaie bancaire, créée par les prêts des banques`, r`l'essentiel de la monnaie est fait de billets et de pièces émis par la banque centrale`, r`la base monétaire et la monnaie bancaire pèsent à peu près autant l'une que l'autre`], bonne: 0,
      pourquoi: [r`Dans les trois pays, la base monétaire ne pèse qu'une petite part, un dixième au plus : le reste est de la monnaie bancaire.`, r`C'est l'inverse : billets, pièces et réserves ne sont qu'une petite part.`, r`Aucune barre n'approche la moitié : on en est très loin.`] },
    { id: 'lg12', notion: 'gestion', visuel: perte([4]), enonce: r`Le graphique donne la valeur nette d'une banque selon la perte subie sur son actif. Que signifie le point où la droite coupe l'axe horizontal ?`,
      choix: [r`la perte qui efface exactement les capitaux propres : au-delà, la banque est insolvable`, r`la perte au-delà de laquelle les déposants déclenchent une ruée bancaire`, r`le ratio de levier de la banque, c'est-à-dire ses actifs sur ses capitaux propres`, r`la perte à partir de laquelle la banque centrale doit secourir la banque`], bonne: 0,
      pourquoi: [r`À ce point, la valeur nette est nulle ; au-delà, l'actif vaut moins que le passif.`, r`La ruée relève du risque de liquidité : elle ne dépend pas d'un seuil de perte sur ce graphique.`, r`Le ratio de levier est l'inverse de ce seuil (en part de l'actif), pas le seuil lui-même.`, r`Le cours ne fixe aucun seuil d'intervention : l'État décide de sauver certaines banques.`] },
    { id: 'lg13', notion: 'gestion', visuel: perte([4]), enonce: r`Pourquoi, sur ce graphique, la valeur nette baisse-t-elle exactement autant que la perte subie sur l'actif ?`,
      choix: [r`les dettes ne baissent pas : toute la perte tombe sur la valeur nette`, r`la perte se partage entre les actionnaires et les déposants`, r`la banque doit revendre ses prêts à perte pour payer ses dettes`, r`les intérêts dus aux déposants augmentent avec la perte`], bonne: 0,
      pourquoi: [r`Valeur nette = actif − passif. Le passif restant le même, chaque unité perdue à l'actif est une unité de valeur nette en moins.`, r`Les dépôts sont une dette : ils restent dus en entier. Les déposants ne supportent rien tant que la banque est solvable.`, r`Le graphique ne suppose aucune vente : il compare simplement l'actif, réduit par la perte, au passif inchangé.`, r`Rien de tel : le passif ne change pas avec la perte.`] },
    { id: 'lg14', notion: 'gestion', visuel: perte([4, 8]), enonce: r`Le graphique compare deux banques de même actif. Laquelle résiste à la plus forte perte, et pourquoi ?`,
      choix: [r`celle qui a le plus de capitaux propres, donc le ratio de levier le plus faible`, r`celle qui a le levier le plus élevé, car ses dettes amortissent une partie de la perte`, r`aucune des deux : elles ont le même actif, donc elles résistent à la même perte`, r`celle qui a le plus de dépôts, car les dépôts absorbent les pertes de la banque`], bonne: 0,
      pourquoi: [r`Sa droite coupe l'axe plus loin : il faut une perte plus grande pour effacer ses capitaux propres. Moins de levier, plus de résistance.`, r`Les dettes n'amortissent rien : elles restent dues en entier.`, r`Le seuil dépend des capitaux propres, pas de l'actif : les deux droites ne coupent pas l'axe au même endroit.`, r`Les dépôts sont une dette : ils ne baissent pas quand la banque subit une perte.`] },
    { id: 'lg15', notion: 'gestion', visuel: BARCLAYS, enonce: r`Quelle caractéristique du bilan d'une banque retrouve-t-on dans ce bilan de Barclays avant la crise ?`,
      choix: [r`des capitaux propres minimes par rapport à l'actif, donc un levier très élevé`, r`des réserves à la banque centrale qui forment l'essentiel de l'actif`, r`des capitaux propres plus importants que les dépôts des clients`, r`des dépôts inscrits à l'actif, à côté des prêts accordés`], bonne: 0,
      pourquoi: [r`Les capitaux propres ne sont qu'une très petite part de l'actif : la banque finance presque tout par de la dette.`, r`Les réserves à la banque centrale sont minimes face au reste de l'actif.`, r`C'est l'inverse : les dépôts pèsent plus de dix fois les capitaux propres.`, r`Les dépôts sont au passif : la banque les doit à ses clients.`] },
    { id: 'lg16', notion: 'gestion', visuel: BARCLAYS, enonce: r`Pourquoi un bilan comme celui-ci rend-il la banque vulnérable à une baisse, même faible, de la valeur de ses actifs ?`,
      choix: [r`ses capitaux propres, qui absorbent la perte, sont minimes face à l'actif`, r`ses dépôts peuvent être retirés à tout moment par les clients`, r`ses réserves à la banque centrale ne lui rapportent presque rien`, r`ses dettes baissent plus vite que ses actifs en cas de crise`], bonne: 0,
      pourquoi: [r`Les dettes ne baissent pas : toute la perte tombe sur des capitaux propres très minces. Une baisse de quelques pour cent de l'actif suffit à rendre la banque insolvable.`, r`C'est vrai, mais c'est le risque de liquidité. La question porte sur une baisse de la valeur des actifs.`, r`C'est un manque à gagner, pas ce qui rend la banque vulnérable à une perte de valeur.`, r`Les dettes ne baissent pas quand l'actif perd de la valeur : la banque doit toujours ce qu'elle a emprunté.`] },
    { id: 'lg17', notion: 'gestion', visuel: BANQUE_SIMPLE, enonce: r`Que montre ce bilan simplifié sur la façon dont une banque emploie ce qu'elle emprunte ?`,
      choix: [r`elle prête surtout aux ménages et aux entreprises, et garde très peu de liquide`, r`elle garde l'essentiel en réserves à la banque centrale, par prudence`, r`elle place surtout ses fonds en bâtiments et en équipements`, r`elle reverse l'essentiel à ses actionnaires sous forme de capitaux propres`], bonne: 0,
      pourquoi: [r`Les prêts aux ménages et aux entreprises sont le premier poste de l'actif ; liquidités et réserves n'en sont qu'une infime partie. Prêter est le cœur du métier.`, r`Les liquidités et réserves sont le plus petit poste, avec les actifs fixes.`, r`Les actifs fixes ne pèsent presque rien dans l'actif.`, r`Les capitaux propres ne sont qu'une petite part du bilan : c'est ce qui reste une fois les dettes retirées.`] },
    { id: 'lg18', notion: 'risques', visuel: BANQUE_SIMPLE, enonce: r`Dans ce bilan, les liquidités et réserves sont minimes face aux dépôts. À quel risque cela expose-t-il surtout la banque ?`,
      choix: [r`au risque de liquidité, en cas de ruée bancaire`, r`au risque de défaut de ses emprunteurs`, r`à l'insolvabilité, puisqu'elle a peu de liquide`, r`à aucun, puisque l'actif dépasse le passif`], bonne: 0,
      pourquoi: [r`Les dépôts sont retirables à tout moment, mais la banque n'a que très peu de liquide : si les déposants viennent tous ensemble, elle ne peut pas payer.`, r`Le risque de défaut dépend de la qualité des prêts, pas de la part de liquide détenue.`, r`Avoir peu de liquide n'est pas être insolvable : l'insolvabilité, c'est une valeur nette négative.`, r`Une banque solvable peut quand même manquer de liquide : être solvable et être liquide, ce n'est pas pareil.`] },
    { id: 'lg19', notion: 'taux', visuel: margeFixe(2.5), enonce: r`Sur ce graphique, que représente l'écart vertical entre la droite pleine et la droite en pointillé ?`,
      choix: [r`la marge des banques`, r`le taux directeur`, r`le taux du marché monétaire`, r`le rendement attendu`], bonne: 0,
      pourquoi: [r`Taux de prêt bancaire − taux directeur : c'est la marge (ou spread), que la banque centrale ne contrôle pas.`, r`Le taux directeur est la droite en pointillé elle-même, pas l'écart.`, r`Le taux du marché monétaire s'aligne sur le taux directeur : c'est encore la droite en pointillé.`, r`Le rendement attendu tient compte des défauts ; il ne figure pas sur ce graphique.`] },
    { id: 'lg20', notion: 'taux', visuel: margeFixe(2.5), enonce: r`Sur ce graphique, la droite pleine est au-dessus de la droite en pointillé. Qu'est-ce que cela signifie ?`,
      choix: [r`les banques commerciales prêtent aux ménages et aux entreprises plus cher que le taux directeur`, r`la banque centrale prête aux banques plus cher qu'elles ne prêtent aux ménages`, r`le taux directeur est fixé par les banques commerciales, au-dessous de leurs taux`], bonne: 0,
      pourquoi: [r`Le taux de prêt bancaire est le taux directeur plus une marge : c'est ainsi que les banques font des bénéfices.`, r`C'est l'inverse : la banque centrale prête au taux directeur, plus bas que le taux des prêts bancaires.`, r`Le taux directeur est fixé par la banque centrale. Les banques commerciales fixent seulement leur propre taux de prêt.`] },
    { id: 'lg21', notion: 'taux', visuel: margeFixe(2.5), enonce: r`La banque centrale relève son taux directeur, la marge des banques restant la même. Comment cela se lit-il sur ce graphique ?`,
      choix: [r`on glisse vers la droite le long de la droite pleine : le taux des prêts monte d'autant`, r`la droite pleine se déplace vers le haut, le taux directeur restant le même`, r`la droite pleine devient plus raide : la marge des banques augmente`, r`on reste au même point : le taux des prêts ne dépend que de la marge`], bonne: 0,
      pourquoi: [r`Le taux directeur est sur l'axe horizontal : sa hausse fait glisser le point le long de la droite, qui reste en place tant que la marge ne change pas.`, r`Piège : un déplacement <b>de</b> la droite pleine correspond à un changement de marge, pas du taux directeur.`, r`La marge est un écart constant entre les deux droites ; elle ne change pas ici.`, r`Le taux des prêts = taux directeur + marge : il dépend des deux.`] },
    { id: 'lg22', notion: 'taux', visuel: marcheFixe(), enonce: r`Sur ce graphique du marché de la monnaie de base, les banques ont soudain plus de transactions à régler. Que se passe-t-il ?`,
      choix: [r`la demande se déplace vers la droite : les banques empruntent plus, au même taux`, r`le taux d'intérêt monte, car la demande dépasse l'offre, comme sur tout marché`, r`l'offre se déplace vers le haut : la base monétaire devient plus chère pour tous`], bonne: 0,
      pourquoi: [r`La banque centrale prête toute quantité au taux qu'elle a choisi : la quantité s'ajuste, pas le prix.`, r`Sur ce marché, le taux est une décision de la banque centrale : l'offre horizontale absorbe toute hausse de la demande.`, r`L'offre ne bouge que si la banque centrale change son taux directeur. Les transactions des banques déplacent la demande.`] },
    { id: 'lg23', notion: 'taux', visuel: marcheFixe(), enonce: r`Pourquoi l'offre de base monétaire est-elle une droite horizontale sur ce graphique ?`,
      choix: [r`la banque centrale prête toute quantité demandée au taux qu'elle a choisi`, r`la quantité de base monétaire est fixée une fois pour toutes par la loi`, r`les banques se prêtent toujours au même taux, quelle que soit la politique monétaire`], bonne: 0,
      pourquoi: [r`Elle fixe le prix (le taux directeur), pas la quantité : à ce prix, l'offre est illimitée.`, r`Une quantité fixe donnerait une offre verticale. Ici, c'est le taux qui est fixé.`, r`Le taux du marché monétaire suit le taux directeur, qui change quand la banque centrale le décide.`] },
    { id: 'lg24', notion: 'taux', visuel: marcheFixe(), enonce: r`La banque centrale veut rendre le crédit plus cher. Sur ce graphique, que fait-elle ?`,
      choix: [r`elle relève son taux directeur : l'offre monte, les banques empruntent moins de base monétaire`, r`elle déplace la demande des banques vers la droite, ce qui fait monter le prix de la base monétaire`, r`elle rend l'offre verticale, en limitant la quantité de base monétaire qu'elle accepte de prêter`], bonne: 0,
      pourquoi: [r`Emprunter de la base monétaire coûte plus cher ; les banques répercutent la hausse sur leurs taux de prêt.`, r`La demande vient des banques commerciales et de leurs transactions : la banque centrale ne la contrôle pas.`, r`La banque centrale fixe un prix, pas une quantité : son offre reste horizontale, à un niveau plus élevé.`] },
    { id: 'lg25', notion: 'richesse', visuel: BAIGNOIRE, enonce: r`Dans cette analogie, le revenu brut augmente, mais la consommation augmente exactement du même montant, la dépréciation ne changeant pas. La variation du niveau d'eau :`,
      choix: [r`reste la même qu'avant : l'épargne ne change pas`, r`augmente du montant de la hausse du revenu`, r`devient négative, car la consommation est plus forte`, r`augmente, car l'évaporation pèse moins lourd`], bonne: 0,
      pourquoi: [r`Ce qui entre augmente autant que ce qui sort par le siphon : la différence, l'épargne, est inchangée.`, r`La hausse du revenu est entièrement consommée : elle ressort par le siphon.`, r`La consommation augmente, mais le revenu aussi, du même montant : rien ne bascule.`, r`L'évaporation (la dépréciation) est la même en quantité ; seule la variation nette compte.`] },
    { id: 'lg26', notion: 'richesse', visuel: BAIGNOIRE, enonce: r`Dans la baignoire, la consommation plus la dépréciation égalent exactement le revenu brut. La richesse :`,
      choix: [r`reste constante : on consomme exactement le revenu net`, r`augmente du montant de la dépréciation`, r`diminue du montant de la consommation`, r`diminue du montant de la dépréciation`], bonne: 0,
      pourquoi: [r`Revenu net = revenu brut − dépréciation. Consommer le revenu net laisse le niveau d'eau inchangé.`, r`La dépréciation est une sortie : elle ne peut pas faire monter le niveau.`, r`La consommation sort, mais le robinet compense exactement les sorties : le niveau ne bouge pas.`, r`Ici, la dépréciation est déjà compensée par le robinet : ce serait le cas si l'on consommait tout le revenu brut.`] },
    { id: 'lg27', notion: 'rationnement', visuel: { type: 'schema', forme: 'etapes', titre: 'De la richesse au crédit', items: [
        { nom: 'Peu de richesse', detail: `L'emprunteur a besoin d'un prêt justement parce qu'il n'est pas riche.` },
        { nom: 'Pas assez de capitaux propres ni de collatéral', detail: `Il ne peut pas mettre assez de son propre argent dans le projet, ni offrir un bien en garantie.` },
        { nom: 'Le conflit d\'intérêts reste entier', detail: `Rien n'aligne ses intérêts sur ceux du prêteur.` },
        { nom: 'Conditions défavorables ou refus', detail: `Le prêteur demande un taux plus élevé, ou refuse le prêt.` },
      ] }, enonce: r`Dans un prêt hypothécaire, le logement acheté sert de collatéral. D'après cet enchaînement, à quelle étape ce collatéral agit-il, et avec quel effet ?`,
      choix: [r`à la deuxième : il apporte la garantie qui manquait, ce qui réduit le conflit d'intérêts`, r`à la première : le logement rend l'emprunteur plus riche avant même le prêt`, r`à la dernière : il oblige le prêteur à prêter au taux le plus bas possible`], bonne: 0,
      pourquoi: [r`Le collatéral est un bien que le prêteur récupère en cas de non-remboursement : l'emprunteur a quelque chose à perdre, le prêteur est protégé.`, r`Le logement est acheté <b>avec</b> le prêt : il ne rend pas l'emprunteur plus riche avant. Il sert de garantie.`, r`Le collatéral réduit le risque, donc il peut améliorer les conditions, mais rien n'oblige le prêteur : il reste libre de fixer son taux ou de refuser.`] },

    /* ---------- Analyse de graphique, questions ouvertes ---------- */
    { id: 'lo1', notion: 'emprunt', ouverte: true, visuel: frontiereFixe([10, 78]), enonce: r`Décrivez ce qui arrive à la frontière des possibles de Julia quand le taux d'intérêt passe de celui de la droite pleine à celui, plus élevé, de la droite en pointillé. Expliquez le mécanisme, puis les conséquences pour Julia et pour son prêteur.`,
      modele: r`Constat : la frontière pivote vers l'intérieur autour de la dotation, le point de l'axe vertical, qui ne bouge pas. Elle coupe l'axe horizontal plus près de l'origine : l'emprunt maximal de Julia baisse. Mécanisme : le taux d'intérêt est le prix à payer pour avancer du pouvoir d'achat ; la pente de la frontière vaut $-(1 + r)$ et devient plus forte. Chaque dollar consommé maintenant coûte plus cher en consommation future. Conséquences : l'ensemble des possibles de Julia se réduit, elle peut consommer beaucoup moins maintenant. Le prêteur, lui, gagne davantage tant que le prêt est remboursé : il y a un conflit d'intérêts entre prêteur et emprunteur.`,
      attendu: [r`Constat : <b>pivot vers l'intérieur</b> autour de la dotation, emprunt maximal plus faible.`, r`Mécanisme : le taux est un <b>prix</b> ; pente $-(1 + r)$ plus forte.`, r`Conséquence pour Julia : <b>ensemble des possibles réduit</b>.`, r`Conséquence pour le prêteur : gain plus élevé, <b>conflit d'intérêts</b>.`] },
    { id: 'lo2', notion: 'taux', ouverte: true, visuel: margeFixe(2.5), enonce: r`À l'aide du graphique, expliquez pourquoi le taux des prêts bancaires est supérieur au taux directeur. Quelles sont les conséquences d'une hausse du taux directeur pour les ménages et les entreprises ?`,
      modele: r`Constat : la droite du taux de prêt bancaire est au-dessus de celle du taux directeur ; l'écart vertical entre les deux est la marge, et les repères montrent qu'elle varie beaucoup d'un pays à l'autre. Mécanisme : la banque centrale fixe le taux directeur, auquel les banques empruntent la base monétaire ; les banques commerciales fixent leur taux de prêt pour maximiser leur profit, en ajoutant une marge qui couvre leurs coûts et le risque de défaut. La banque centrale ne contrôle pas cette marge. Conséquence : quand le taux directeur monte, le coût de financement des banques augmente et le taux des prêts monte en général dans la même direction ; emprunter coûte plus cher aux ménages et aux entreprises, et la demande de prêts baisse.`,
      attendu: [r`Lecture : l'écart entre les deux droites est la <b>marge</b>, variable selon les pays.`, r`Qui fixe quoi : la banque centrale le <b>taux directeur</b>, les banques le <b>taux de prêt</b>.`, r`La marge couvre les <b>coûts</b> et le <b>risque de défaut</b>, elle fait le bénéfice des banques.`, r`Hausse du taux directeur : le taux des prêts <b>monte aussi</b>, le crédit est plus cher.`] },
    { id: 'lo3', notion: 'gestion', ouverte: true, visuel: perte([4, 8]), enonce: r`Comparez les deux banques du graphique, qui ont le même actif. Expliquez pourquoi un ratio de levier élevé rend une banque fragile et quelles peuvent en être les conséquences.`,
      modele: r`Constat : la banque qui a le moins de capitaux propres voit sa valeur nette s'annuler pour une perte plus faible ; l'autre résiste à une perte plus forte. Mécanisme : les dettes ne baissent pas quand l'actif perd de la valeur, donc toute la perte tombe sur les capitaux propres. Le ratio de levier est le rapport entre l'actif et les capitaux propres : plus il est élevé, plus les capitaux propres sont minces, et plus la perte qui les efface est petite. Conséquences : une banque très endettée devient insolvable pour une baisse modeste de ses actifs, comme les grandes banques avant la crise financière. Une faillite bancaire peut se propager et faire s'effondrer le système financier, d'où l'intervention possible de l'État.`,
      attendu: [r`Lecture : la banque la moins dotée en capitaux propres devient <b>insolvable la première</b>.`, r`Ratio de levier = <b>actifs / capitaux propres</b> : plus élevé pour cette banque.`, r`Mécanisme : les dettes ne baissent pas, la perte tombe sur les <b>capitaux propres</b>.`, r`Conséquences : <b>insolvabilité</b>, crise bancaire, intervention de l'État.`] },
    { id: 'lo4', notion: 'taux', ouverte: true, visuel: marcheFixe(), enonce: r`Décrivez ce graphique du marché de la monnaie de base et expliquez comment la banque centrale y fixe le taux d'intérêt à court terme. Que se passe-t-il si les banques ont plus de transactions à régler ?`,
      modele: r`Constat : l'offre de base monétaire est horizontale au niveau du taux directeur ; la demande des banques coupe cette droite au point d'équilibre. Mécanisme : les banques ont besoin de base monétaire pour régler leurs transactions nettes ; elles l'empruntent sur le marché monétaire. La banque centrale annonce qu'elle prêtera toute quantité à son taux : aucune banque n'empruntera plus cher ailleurs, ni ne prêtera moins cher. Elle fixe donc le prix, et la quantité s'ajuste. Conséquence : si les transactions augmentent, la demande se déplace vers la droite, les banques empruntent davantage, mais le taux ne bouge pas tant que la banque centrale ne le change pas.`,
      attendu: [r`Lecture : <b>offre horizontale</b> au taux directeur, demande des banques.`, r`La demande dépend des <b>transactions nettes</b> des banques.`, r`La banque centrale prête <b>toute quantité</b> à son taux : elle fixe le <b>prix</b>.`, r`Plus de transactions : <b>plus de quantité</b>, même taux.`] },
    { id: 'lo5', notion: 'creation', ouverte: true, visuel: PART_BASE_FIGEE, enonce: r`Que montre ce graphique sur la composition de la monnaie ? Expliquez qui crée l'essentiel de la monnaie et comment.`,
      modele: r`Constat : avant la crise financière, dans les trois pays, la base monétaire (billets, pièces, réserves des banques) ne représentait qu'une petite part de la monnaie au sens large. Mécanisme : monnaie au sens large = base monétaire + monnaie bancaire. Les banques commerciales créent la monnaie bancaire en accordant des prêts : elles créditent le compte de l'emprunteur, ce qui crée un dépôt (un passif pour elles) en face du prêt (un actif). Conséquence : l'essentiel de la monnaie est créé par les banques commerciales ; la banque centrale, seule à créer la monnaie légale, n'en fournit directement qu'une petite part.`,
      attendu: [r`Lecture : la base monétaire n'est qu'une <b>petite part</b> de la monnaie au sens large.`, r`Monnaie au sens large = base monétaire + <b>monnaie bancaire</b>.`, r`Création : un <b>prêt</b> crédite le compte de l'emprunteur (dépôt = passif de la banque).`, r`Conclusion : l'<b>essentiel</b> de la monnaie est créé par les banques commerciales.`] },
  ],
};
