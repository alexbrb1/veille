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
          question: { enonce: r`Dans la baignoire, le robinet apporte 30 litres par minute, l'évaporation en retire 5 et le siphon 20. Que fait le niveau d'eau, et que représente cette variation ?`, choix: [r`il monte de 5 litres par minute : c'est l'épargne, qui accroît la richesse`, r`il monte de 10 litres par minute : le revenu dépasse la consommation de 10`, r`il monte de 25 litres par minute : c'est le revenu net`], bonne: 0,
            pourquoi: [r`Entrées moins sorties : $30 - 5 - 20 = 5$. Le revenu net ($30 - 5 = 25$) moins la consommation (20) donne l'épargne, qui s'ajoute au stock de richesse.`,
              r`Tu as oublié l'évaporation, c'est-à-dire la dépréciation. Elle fait aussi baisser le niveau : $30 - 5 - 20 = 5$.`,
              r`25 est bien le revenu net ($30 - 5$), mais une partie part par le siphon (la consommation). Seul ce qui n'est pas consommé fait monter le niveau.`],
            correction: [[r`Le revenu net est le revenu brut moins la dépréciation.`, r`30 - 5 = 25`], [r`L'épargne est le revenu net non consommé : c'est la hausse du niveau.`, r`25 - 20 = 5`]] } },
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
          question: { enonce: r`Julia n'a rien maintenant et recevra 100 dollars plus tard. Au taux de 10 %, elle emprunte 50 dollars maintenant. Combien pourra-t-elle consommer plus tard ?`, choix: [r`45 dollars`, r`50 dollars`, r`55 dollars`], bonne: 0,
            pourquoi: [r`Elle rembourse $50 \times 1{,}10 = 55$ dollars sur ses 100 dollars : il lui reste $100 - 55 = 45$ dollars.`,
              r`Tu as oublié les intérêts : elle ne rend pas 50, mais $50 \times 1{,}10 = 55$ dollars.`,
              r`55 dollars, c'est ce qu'elle <b>rembourse</b>. Il faut le retirer de ses 100 dollars de revenu futur.`],
            correction: [[r`Le remboursement est le principal fois $(1 + r)$.`, r`50 \times 1{,}10 = 55`], [r`Ce qui reste de sa dotation future se consomme plus tard.`, r`100 - 55 = 45`]] } },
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
        { recto: r`Julia aura 100 dollars plus tard. Combien peut-elle emprunter au maximum à 10 % ?`, verso: r`Environ 91 dollars, car $91 \times 1{,}10 \approx 100$.` },
        { recto: r`Que fait une hausse du taux d'intérêt à la frontière des possibles de l'emprunteur ?`, verso: r`Elle pivote vers l'intérieur : l'ensemble des possibles se réduit.` },
        { recto: r`Emprunter 70 dollars à 10 % : combien rembourser ?`, verso: r`$70 \times 1{,}10 = 77$ dollars.` },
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
          question: { enonce: r`Julia a emprunté 58 dollars, puis elle les a entièrement consommés. Juste après, sa valeur nette vaut :`, choix: [r`−58 dollars`, r`0 dollar`, r`58 dollars`], bonne: 0,
            pourquoi: [r`Son actif est retombé à 0 et elle doit toujours 58 dollars : $0 - 58 = -58$.`,
              r`Zéro, c'était avant la consommation, quand elle détenait encore les 58 dollars. Une fois dépensés, il ne reste que la dette.`,
              r`58 dollars, c'est le montant de sa dette, donc un passif. La valeur nette est l'actif moins le passif : $0 - 58$.`] } },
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
        { recto: r`Tu empruntes 1 000 euros. Que devient ta valeur nette ?`, verso: r`Elle ne change pas : 1 000 euros de plus à l'actif, 1 000 euros de plus au passif.` },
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
        { recto: r`Bonus prête 100 dollars à Gino. Que devient la base monétaire ?`, verso: r`Elle ne change pas. C'est l'offre de monnaie (les dépôts) qui augmente de 100.` },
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
            <p>À retenir : les dépôts sont le premier poste du passif, les réserves à la banque centrale pèsent moins de 1 % de l'actif, et les capitaux propres environ 3 %.</p>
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
          question: { enonce: r`Une banque a 200 d'actif et 190 de dettes. Des emprunteurs font défaut : la valeur de ses prêts baisse de 4, ses dettes ne changent pas. Que devient son ratio de levier ?`, choix: [r`il passe de 20 à environ 33`, r`il reste à 20 : l'actif et les capitaux propres baissent ensemble`, r`il baisse à environ 19,6, car l'actif diminue`], bonne: 0,
            pourquoi: [r`Avant : $200 / 10 = 20$. Les dettes ne bougent pas, donc toute la perte tombe sur les capitaux propres : $10 - 4 = 6$. Après : $196 / 6 \approx 33$. Une perte rend la banque encore plus dépendante de la dette.`,
              r`L'actif baisse de 2 % (de 200 à 196), mais les capitaux propres de 40 % (de 10 à 6) : le rapport ne peut pas rester constant.`,
              r`Tu as gardé 10 de capitaux propres ($196 / 10$). Or ce sont eux qui absorbent la perte : ils tombent à 6.`],
            correction: [[r`Capitaux propres et levier avant la perte.`, r`200 - 190 = 10, \quad \dfrac{200}{10} = 20`], [r`La perte réduit l'actif et, les dettes étant fixes, les capitaux propres.`, r`196 - 190 = 6`], [r`Nouveau levier.`, r`\dfrac{196}{6} \approx 33`]] } },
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
    { id: 'mo1', notion: 'monnaie', enonce: r`Lequel de ces éléments n'est <b>pas</b> de la monnaie au sens du cours ?`, choix: [r`une action d'entreprise détenue en portefeuille`, r`le solde d'un compte courant à la banque`, r`un chèque non encaissable accepté par un commerçant irlandais en 1970`], bonne: 0,
      pourquoi: [r`Une action fait partie de la richesse, mais on ne paie pas ses achats avec : ce n'est pas un moyen d'échange.`, r`Les dépôts bancaires sont de la monnaie, et même la plus grande partie de la monnaie.`, r`Même non encaissable, ce chèque servait à payer et passait de main en main : il était accepté comme moyen d'échange, donc il fonctionnait comme de la monnaie.`] },
    { id: 'mo2', notion: 'monnaie', enonce: r`Un commerçant accepte un billet de 20 euros, mais refuse le chèque d'un client de passage qu'il ne connaît pas. D'après le cours, que révèle ce comportement ?`, choix: [r`un moyen de paiement ne fonctionne comme monnaie que si celui qui le reçoit a confiance qu'il pourra s'en servir à son tour`, r`un chèque n'est pas de la monnaie : seuls les billets et les pièces émis par l'État en sont`, r`le billet a une valeur en lui-même, alors que le chèque n'est qu'une promesse écrite sur un papier`], bonne: 0,
      pourquoi: [r`La monnaie repose sur la confiance. En Irlande en 1970, les commerçants acceptaient les chèques de clients qu'ils connaissaient : c'est la confiance, pas la forme, qui compte.`, r`Les chèques et les dépôts sont de la monnaie selon le cours. Le commerçant refuse ce chèque-là parce qu'il n'a pas confiance dans ce client.`, r`Le papier du billet ne vaut presque rien. Il est accepté parce que chacun sait que les autres l'accepteront.`] },
    { id: 'mo3', notion: 'monnaie', enonce: r`Pendant la fermeture des banques irlandaises en 1970, l'économie a continué de croître au même rythme. Quelle conclusion le cours en tire-t-il ?`, choix: [r`est monnaie tout ce qui est accepté comme moyen de paiement : la confiance entre commerçants et clients a suffi à faire circuler les chèques`, r`les billets et les pièces suffisent à faire tourner une économie, puisqu'ils ont remplacé les dépôts bloqués`, r`la monnaie bancaire est inutile, puisque l'économie a fonctionné sans banques`], bonne: 0,
      pourquoi: [r`Les chèques n'étaient plus encaissables, mais les patrons de pubs et les commerçants les acceptaient et les réutilisaient : ils ont fonctionné comme de la monnaie.`, r`Billets et pièces ne représentaient qu'environ un tiers de la monnaie : ils ne pouvaient pas remplacer les deux tiers bloqués. Ce sont les chèques qui ont pris le relais.`, r`Les chèques qui circulaient étaient justement des promesses sur des dépôts bancaires. L'épisode montre le rôle de la confiance, pas l'inutilité de la monnaie bancaire.`] },
    { id: 'mo4', notion: 'monnaie', enonce: r`Pourquoi la monnaie permet-elle beaucoup plus d'échanges que le troc ?`, choix: [r`on l'accepte parce qu'on pourra la réutiliser, sans devoir trouver quelqu'un qui veut exactement ce qu'on offre`, r`elle a une valeur propre plus stable que celle des biens, ce qui rassure chacun au moment d'échanger`, r`la banque centrale garantit chaque échange réglé en monnaie, alors qu'au troc rien n'est garanti`], bonne: 0,
      pourquoi: [r`Au troc, il faut trouver quelqu'un qui veut ce qu'on a et qui a ce qu'on veut. La monnaie est acceptée parce que d'autres peuvent l'utiliser aux mêmes fins : elle transfère du pouvoir d'achat entre individus.`, r`Un billet ou un dépôt n'a pas de valeur propre. Sa valeur vient de ce qu'on peut l'utiliser pour payer quelqu'un d'autre.`, r`La banque centrale ne garantit pas les échanges, et la plus grande partie de la monnaie est créée par les banques commerciales. Ce qui fait fonctionner la monnaie, c'est la confiance de chacun.`] },
    { id: 'mo5', notion: 'monnaie', enonce: r`Une agricultrice possède des terres valant 300 000 euros et 500 euros sur son compte courant. Selon le cours :`, choix: [r`elle est riche mais a peu de monnaie : seuls les 500 euros du compte sont un moyen d'échange`, r`elle détient 300 500 euros de monnaie, puisque ses terres ont une valeur en euros`, r`elle n'a pas de monnaie du tout : seuls les billets et les pièces en sont`], bonne: 0,
      pourquoi: [r`Les terres font partie de sa richesse (un stock), mais on ne paie pas ses courses avec. Le solde du compte courant, lui, sert à payer : c'est de la monnaie.`, r`Avoir une valeur en euros ne fait pas d'un bien un moyen d'échange. C'est le piège du cours : riche ne veut pas dire « avec beaucoup de monnaie ».`, r`Le dépôt bancaire est de la monnaie, et même sa forme principale.`] },
    { id: 'mo6', notion: 'monnaie', enonce: r`En Irlande en 1970, billets et pièces ne représentaient qu'environ un tiers de la monnaie en circulation. Pourquoi ce chiffre rend-il l'épisode de la fermeture des banques instructif ?`, choix: [r`les deux tiers de la monnaie, des dépôts, étaient bloqués : sans les chèques acceptés de confiance, les moyens de paiement auraient manqué`, r`il montre que la banque centrale irlandaise avait émis trop peu de billets, ce qui a provoqué la fermeture`, r`il montre que les dépôts bancaires ne sont pas vraiment de la monnaie, puisqu'on a pu s'en passer`], bonne: 0,
      pourquoi: [r`Les dépôts étant inaccessibles, il aurait manqué deux tiers des moyens de paiement. Les chèques non encaissables, acceptés grâce à la confiance, ont comblé le vide.`, r`La fermeture vient d'une grève des employés de banque, pas d'un manque de billets.`, r`On ne s'en est pas passé : les chèques, qui portaient sur ces dépôts, ont continué de circuler comme monnaie.`] },
    { id: 'mo7', notion: 'monnaie', enonce: r`Selon le cours, qui apporte généralement la confiance dont la monnaie a besoin, et que montre l'Irlande de 1970 à ce sujet ?`, choix: [r`les États et les banques ; en 1970, la confiance entre commerçants et clients a pris le relais`, r`la banque centrale seule ; en 1970, sans elle, l'économie a cessé de fonctionner`, r`les États et les banques ; en 1970, seuls les billets émis par l'État ont donc circulé`], bonne: 0,
      pourquoi: [r`En temps normal, la confiance vient des États et des banques. Quand les banques ont fermé, la confiance personnelle (patrons de pubs, commerçants, clients) a permis aux chèques de circuler.`, r`La banque centrale n'est pas seule à porter cette confiance, et l'économie irlandaise a continué de croître.`, r`Les billets ne pesaient qu'un tiers de la monnaie. Ce sont surtout des chèques non encaissables qui ont circulé.`] },
    { id: 'mo8', notion: 'monnaie', ouverte: true, enonce: r`Définissez la monnaie et expliquez pourquoi la confiance est indispensable à son fonctionnement.`,
      modele: r`La monnaie est un moyen d'échange utilisé pour acheter des biens et des services : billets, dépôts bancaires, chèques. Elle est acceptée parce que d'autres peuvent l'utiliser aux mêmes fins, ce qui la distingue du troc. Elle permet de transférer du pouvoir d'achat entre individus. Pour qu'elle fonctionne, chacun doit avoir confiance que les autres l'accepteront à leur tour comme paiement. Sans cette confiance, personne n'accepterait un billet ou un chèque en échange d'un bien.`,
      attendu: [r`La définition : un <b>moyen d'échange</b> pour acheter des biens et des services.`, r`Des exemples : billets, dépôts bancaires, chèques (pas seulement les billets).`, r`Le rôle : transférer du <b>pouvoir d'achat</b> entre individus.`, r`La condition : la <b>confiance</b> que les autres accepteront la monnaie comme paiement.`] },
    { id: 'mo9', notion: 'monnaie', ouverte: true, enonce: r`Que montre l'épisode de la fermeture des banques irlandaises en 1970 sur la nature de la monnaie ?`,
      modele: r`En 1970, les banques irlandaises ont fermé pendant environ six mois et demi à cause d'une grève. Les dépôts bancaires, qui formaient les deux tiers de la monnaie, étaient inaccessibles. Pourtant, l'économie a continué de croître. Les patrons de pubs et les commerçants, qui connaissaient leurs clients, ont accepté leurs chèques alors qu'ils ne pouvaient pas être encaissés, et ces chèques ont circulé de main en main. Cela montre que la monnaie est tout ce qui est accepté comme moyen de paiement, et qu'elle repose sur la confiance.`,
      attendu: [r`Le fait : les banques ont fermé plusieurs mois et l'économie ne s'est <b>pas effondrée</b>.`, r`Le mécanisme : des <b>chèques</b> ont circulé comme de la monnaie, acceptés par les pubs et les commerces.`, r`La leçon : est monnaie ce qui est <b>accepté comme moyen de paiement</b>.`, r`Le rôle de la <b>confiance</b> entre ceux qui se connaissent.`] },

    /* ---------- Richesse, revenu, épargne ---------- */
    { id: 'ri1', notion: 'richesse', enonce: r`Lequel de ces montants n'est <b>pas</b> un flux ?`, choix: [r`les 150 000 euros que Léa doit encore à sa banque`, r`les 5 000 livres de dépréciation annuelle du matériel de M. Bond`, r`les 3 000 euros que Camille a épargnés cette année`], bonne: 0,
      pourquoi: [r`Une dette se mesure à un instant donné : c'est un stock, qui entre dans le calcul de la richesse (en négatif).`, r`La dépréciation réduit un stock, mais elle se mesure par période (« par an ») : c'est un flux.`, r`L'épargne de l'année est un flux. C'est son accumulation qui forme le stock de richesse.`] },
    { id: 'ri2', notion: 'richesse', enonce: r`« Camille épargne 300 euros par mois depuis deux ans et possède 7 200 euros sur son livret. » Que décrivent ces deux montants ?`, choix: [r`300 euros par mois est un flux (son épargne), 7 200 euros un stock (une partie de sa richesse)`, r`les deux sont des flux, car le livret se remplit chaque mois`, r`300 euros par mois est un stock, et 7 200 euros un flux cumulé sur deux ans`], bonne: 0,
      pourquoi: [r`L'épargne se mesure par période : flux. Le solde du livret se mesure à un instant : stock. La richesse est l'accumulation de l'épargne ($300 \times 24 = 7\,200$).`, r`Le livret se remplit grâce à un flux, mais son solde, mesuré à une date, est un stock : c'est l'eau dans la baignoire, pas celle du robinet.`, r`C'est l'inverse. Un montant « par mois » est toujours un flux ; un solde à une date est un stock.`] },
    { id: 'ri3', notion: 'richesse', enonce: r`Paul a 2 000 euros sur son compte et une voiture qui vaut 6 000 euros. Il prête 1 000 euros, pris sur son compte, à sa sœur, et doit encore 3 000 euros sur son crédit auto. Sa richesse vaut :`, choix: [r`5 000 euros`, r`4 000 euros`, r`6 000 euros`], bonne: 0,
      pourquoi: [r`Compte : $2\,000 - 1\,000 = 1\,000$. Richesse $= 1\,000 + 6\,000 + 1\,000$ (créance) $- 3\,000 = 5\,000$. Prêter ne change pas la richesse.`, r`Tu as oublié la créance : ce que sa sœur lui doit compte dans sa richesse.`, r`Tu as compté deux fois les 1 000 euros : ils ont quitté le compte pour devenir une créance.`],
      correction: [[r`Ce qu'il possède : le compte après le prêt, la voiture et la créance.`, r`1\,000 + 6\,000 + 1\,000 = 8\,000`], [r`On retire ce qu'il doit.`, r`8\,000 - 3\,000 = 5\,000`]] },
    { id: 'ri4', notion: 'richesse', enonce: r`Une artisane gagne 50 000 euros par an, imposés à 20 %. Son matériel se déprécie de 4 000 euros par an et elle consomme 30 000 euros. Sur l'année, sa richesse :`, choix: [r`augmente de 6 000 euros`, r`augmente de 10 000 euros`, r`augmente de 16 000 euros`], bonne: 0,
      pourquoi: [r`Revenu après impôt : $40\,000$. Revenu net : $40\,000 - 4\,000 = 36\,000$. Épargne : $36\,000 - 30\,000 = 6\,000$.`, r`Tu as oublié la dépréciation : $40\,000 - 30\,000$. L'usure du matériel réduit aussi la richesse.`, r`Tu as oublié l'impôt : $50\,000 - 4\,000 - 30\,000$. Comme pour M. Bond, on part du revenu après impôt.`],
      correction: [[r`On retire l'impôt de 20 %.`, r`50\,000 \times 0{,}8 = 40\,000`], [r`On retire la dépréciation : c'est le revenu net.`, r`40\,000 - 4\,000 = 36\,000`], [r`Le revenu net non consommé est l'épargne, qui s'ajoute à la richesse.`, r`36\,000 - 30\,000 = 6\,000`]] },
    { id: 'ri5', notion: 'richesse', enonce: r`En économie, lequel de ces achats est un investissement ?`, choix: [r`une entreprise achète une machine neuve`, r`un ménage achète des actions d'une entreprise`, r`un ménage achète des obligations d'État`], bonne: 0,
      pourquoi: [r`L'investissement désigne les dépenses en biens d'équipement nouvellement produits.`, r`Dans le langage courant, oui. En économie, acheter des actions est une forme d'épargne.`, r`Acheter des obligations est aussi une façon de placer son épargne, pas un investissement au sens économique.`] },
    { id: 'ri6', notion: 'richesse', enonce: r`Un agriculteur a 40 000 euros de revenu brut par an ; son tracteur perd 8 000 euros de valeur chaque année. Il consomme 40 000 euros. Selon le cours :`, choix: [r`sa richesse baisse de 8 000 euros : il consomme plus que son revenu net`, r`sa richesse est stable : il consomme exactement son revenu`, r`sa richesse baisse de 40 000 euros : il a tout consommé`], bonne: 0,
      pourquoi: [r`Le revenu net, maximum consommable sans épuiser son patrimoine, vaut $40\,000 - 8\,000 = 32\,000$. Il consomme 8 000 de plus : sa richesse baisse d'autant.`, r`Il consomme son revenu <b>brut</b>. Pour garder sa richesse intacte, il faudrait consommer le revenu <b>net</b>, plus faible du montant de la dépréciation.`, r`Consommer son revenu ne détruit pas le patrimoine déjà accumulé. Seul l'écart entre consommation et revenu net le fait varier.`],
      correction: [[r`Le revenu net est le revenu brut moins la dépréciation.`, r`40\,000 - 8\,000 = 32\,000`], [r`La richesse varie du revenu net moins la consommation.`, r`32\,000 - 40\,000 = -8\,000`]] },
    { id: 'ri7', notion: 'richesse', enonce: r`Nora possède un appartement qui vaut 200 000 euros. Elle doit 150 000 euros à sa banque et un ami lui doit 5 000 euros. Sa richesse vaut :`, choix: [r`55 000 euros`, r`50 000 euros`, r`355 000 euros`], bonne: 0,
      pourquoi: [r`$200\,000 - 150\,000 + 5\,000 = 55\,000$ : les biens, moins les dettes, plus les créances.`, r`Tu as oublié la créance : les 5 000 euros que son ami lui doit s'ajoutent à sa richesse.`, r`Tu as tout additionné. La dette envers la banque se soustrait.`],
      correction: [[r`Richesse = biens possédés − dettes envers les autres + créances.`, ''], [r`On retire la dette.`, r`200\,000 - 150\,000 = 50\,000`], [r`On ajoute la créance.`, r`50\,000 + 5\,000 = 55\,000`]] },
    { id: 'ri8', notion: 'richesse', enonce: r`Un ménage consomme moins que son revenu brut, mais plus que son revenu net. Toutes choses égales par ailleurs, sa richesse :`, choix: [r`diminue`, r`augmente, car il consomme moins que son revenu`, r`reste constante, car l'écart est absorbé par la dépréciation`], bonne: 0,
      pourquoi: [r`La richesse ne reste intacte que si l'on consomme au plus son revenu net. Au-delà, consommation et dépréciation dépassent le revenu brut : le niveau de la baignoire baisse.`, r`C'est vrai par rapport au revenu brut, mais l'usure du capital (dépréciation) fait aussi baisser la richesse. Le bon repère est le revenu net.`, r`La dépréciation ne compense rien : elle s'ajoute à la consommation dans ce qui sort de la baignoire.`] },
    { id: 'ri9', notion: 'richesse', enonce: r`Lequel de ces événements est une dépréciation au sens du cours ?`, choix: [r`un ordinateur de bureau perd de la valeur parce qu'un modèle plus performant est sorti`, r`le revenu d'un commerçant baisse d'une année sur l'autre, faute de clients`, r`un ménage puise dans son épargne pour partir en vacances, et sa richesse baisse`], bonne: 0,
      pourquoi: [r`La dépréciation est la réduction de la valeur d'un stock de richesse au fil du temps, par l'usure ou par l'obsolescence. Ici, c'est l'obsolescence.`, r`Le revenu est un flux. Sa baisse n'est pas une perte de valeur d'un bien possédé.`, r`Sa richesse baisse, mais parce qu'il consomme plus que son revenu : c'est le siphon de la baignoire, pas l'évaporation.`] },
    { id: 'ri12', notion: 'richesse', enonce: r`Sur la diapositive « Autres concepts clé », le mot « revenus » (les revenus d'activité) désigne :`, choix: [r`les salaires, traitements et autres revenus du travail`, r`le revenu brut moins la dépréciation`, r`le revenu qui n'est pas consommé`], bonne: 0,
      pourquoi: [r`C'est la définition de la diapositive : ce que rapporte le travail. Le revenu au sens large compte aussi les revenus d'investissements et ceux versés par l'État.`, r`Ça, c'est le revenu net.`, r`Ça, c'est l'épargne.`] },
    { id: 'ri10', notion: 'richesse', ouverte: true, enonce: r`Quelle différence y a-t-il entre la richesse et le revenu ? Appuyez-vous sur l'analogie de la baignoire.`,
      modele: r`La richesse est un stock : c'est l'ensemble des biens possédés (ou leur valeur), moins les dettes, plus les créances, mesuré à un instant donné. Le revenu est un flux : c'est la monnaie reçue au cours d'une période. Dans l'analogie de la baignoire, la richesse est la quantité d'eau dans la baignoire et le revenu est l'eau qui coule du robinet. La dépréciation (l'évaporation) et la consommation (le siphon) sont des flux qui font baisser le niveau.`,
      attendu: [r`Richesse = <b>stock</b>, mesuré à un instant.`, r`Revenu = <b>flux</b>, mesuré sur une période.`, r`La baignoire : l'eau contenue est la richesse, le robinet est le revenu.`, r`Les flux sortants : dépréciation et consommation.`] },
    { id: 'ri11', notion: 'richesse', ouverte: true, enonce: r`Définissez le revenu net et l'épargne. Pourquoi l'achat d'actions n'est-il pas un investissement au sens économique ?`,
      modele: r`Le revenu net est le revenu brut moins la dépréciation : c'est le montant maximum que l'on peut consommer sans épuiser son patrimoine. L'épargne est le revenu qui n'est pas consommé. Quand la consommation est inférieure au revenu net, la richesse augmente. En économie, l'investissement désigne les dépenses en biens d'équipement nouvellement produits, comme des machines ou des bâtiments. Une action est un actif financier, pas un bien d'équipement : en acheter est donc une façon de placer son épargne, pas un investissement.`,
      attendu: [r`Revenu net = revenu brut − <b>dépréciation</b> ; maximum consommable sans réduire sa richesse.`, r`Épargne = revenu <b>non consommé</b> ; elle augmente la richesse.`, r`Investissement = dépenses en <b>biens d'équipement nouvellement produits</b>.`, r`Les actions : un actif financier, donc de l'épargne.`] },

    /* ---------- Emprunter et le taux d'intérêt ---------- */
    { id: 'em1', notion: 'emprunt', enonce: r`Au taux d'intérêt $r$, une personne qui renonce à 1 euro de consommation maintenant pour le prêter pourra consommer plus tard :`, choix: [r`$1 + r$ euros`, r`$r$ euros`, r`$\dfrac{1}{1 + r}$ euro`], bonne: 0,
      pourquoi: [r`Elle récupère le principal plus les intérêts : $1 \times (1 + r)$. C'est le compromis entre consommation actuelle et future (MRT) vu du côté du prêteur.`, r`$r$ n'est que l'intérêt. Le prêteur récupère aussi son euro de principal.`, r`$\dfrac{1}{1+r}$ est ce qu'il faut prêter aujourd'hui pour avoir 1 euro plus tard : tu as inversé le sens du temps.`] },
    { id: 'em2', notion: 'emprunt', enonce: r`Tu veux disposer de 120 euros de plus dans un an grâce à un placement au taux de 20 %. Combien dois-tu épargner aujourd'hui ?`, choix: [r`100 euros`, r`96 euros`, r`144 euros`], bonne: 0,
      pourquoi: [r`Il faut $x \times 1{,}2 = 120$, donc $x = 100$. Vérification : 100 euros plus 20 euros d'intérêts font 120.`, r`Tu as retiré 20 % de 120 ($120 - 24$). Or les intérêts se calculent sur la somme placée, pas sur la somme finale : $96 \times 1{,}2 = 115{,}2$.`, r`144, c'est ce que rapporteraient 120 euros placés ($120 \times 1{,}2$). Il faut faire le chemin inverse : diviser par $1{,}2$.`],
      correction: [[r`La somme placée, multipliée par $(1 + r)$, doit donner 120.`, r`x \times 1{,}2 = 120`], [r`On divise par 1,2.`, r`x = \dfrac{120}{1{,}2} = 100`]] },
    { id: 'em3', notion: 'emprunt', enonce: r`Julia n'a rien aujourd'hui et recevra 100 dollars plus tard. Au taux de 10 %, elle emprunte 70 dollars maintenant. Combien pourra-t-elle consommer plus tard ?`, choix: [r`23 dollars`, r`30 dollars`, r`77 dollars`], bonne: 0,
      pourquoi: [r`Elle rembourse $70 \times 1{,}10 = 77$ dollars, il lui reste $100 - 77 = 23$ dollars.`, r`Tu as oublié les intérêts : elle ne rend pas 70 dollars mais 77.`, r`77 dollars, c'est ce qu'elle rembourse. Ce qui lui reste, c'est $100 - 77$.`],
      correction: [[r`Le remboursement : principal $\times (1+r)$.`, r`70 \times 1{,}10 = 77`], [r`Ce qui reste de son revenu futur.`, r`100 - 77 = 23`]] },
    { id: 'em4', notion: 'emprunt', enonce: r`Dans le modèle de Julia, le terme $(1+r)$ représente :`, choix: [r`ce à quoi il faut renoncer en consommation future pour une unité de consommation de plus maintenant`, r`le montant maximum que Julia peut emprunter maintenant, compte tenu de son revenu futur`, r`le revenu futur de Julia, augmenté des intérêts qu'elle devra verser à son prêteur`], bonne: 0,
      pourquoi: [r`C'est le taux marginal de transformation (MRT) : un dollar dépensé maintenant coûte $1+r$ dollars plus tard.`, r`Le maximum empruntable est $\dfrac{100}{1+r}$ : le revenu futur divisé par $(1+r)$.`, r`Son revenu futur est sa dotation, 100 dollars. Il ne dépend pas du taux.`] },
    { id: 'em5', notion: 'emprunt', enonce: r`Julia recevra 100 dollars plus tard. Le taux d'intérêt passe de 10 % à 78 %. Sa frontière des possibles :`, choix: [r`pivote vers l'intérieur : son ensemble des possibles se réduit`, r`se déplace parallèlement vers l'extérieur`, r`ne change pas, puisque son revenu futur est le même`], bonne: 0,
      pourquoi: [r`Elle garde le point (0 ; 100) mais ne peut plus emprunter que 56 dollars au lieu de 91 : la droite devient plus raide.`, r`Un déplacement vers l'extérieur voudrait dire qu'elle peut consommer plus. Un crédit plus cher fait l'inverse.`, r`Le revenu futur est le même, mais chaque dollar ramené au présent coûte plus cher : elle peut en ramener moins.`] },
    { id: 'em6', notion: 'emprunt', enonce: r`Julia recevra 100 dollars plus tard et le taux d'intérêt est de 10 %. Le maximum qu'elle peut emprunter aujourd'hui est d'environ :`, choix: [r`91 dollars`, r`100 dollars`, r`110 dollars`], bonne: 0,
      pourquoi: [r`Il faut que le remboursement tienne dans 100 dollars : $91 \times 1{,}10 \approx 100$.`, r`Si elle empruntait 100 dollars, elle devrait rendre 110 dollars, plus que son revenu futur.`, r`110 dollars, c'est ce qu'il faudrait rembourser pour un emprunt de 100. Elle ne peut pas emprunter plus que ce qu'elle pourra rendre.`],
      correction: [[r`Le remboursement ne peut pas dépasser le revenu futur.`, r`\text{emprunt} \times 1{,}10 = 100`], [r`On divise.`, r`\text{emprunt} = \dfrac{100}{1{,}10} \approx 91`]] },
    { id: 'em7', notion: 'emprunt', enonce: r`Selon le cours, quel est le coût d'opportunité d'un emprunt de 50 dollars au taux de 10 %, remboursé en une fois plus tard ?`, choix: [r`55 dollars de consommation en moins plus tard`, r`5 dollars, le montant des intérêts`, r`50 dollars de consommation en moins plus tard`], bonne: 0,
      pourquoi: [r`Le coût d'opportunité d'avoir plus maintenant, c'est d'avoir moins plus tard : il faudra rendre $50 \times 1{,}10 = 55$ dollars sur le revenu futur.`, r`Les intérêts sont le surcoût, mais ce à quoi l'on renonce plus tard, c'est tout le remboursement, principal compris.`, r`Tu oublies les intérêts : chaque dollar avancé coûte $1{,}10$ dollar plus tard.`] },
    { id: 'em8', notion: 'emprunt', enonce: r`Un prêteur sur salaire avance 200 euros et récupère 230 euros un mois plus tard. Le taux d'intérêt mensuel est de :`, choix: [r`15 %`, r`30 %`, r`13 %`], bonne: 0,
      pourquoi: [r`$r = \dfrac{230}{200} - 1 = 0{,}15$ : les 30 euros d'intérêts rapportés aux 200 euros prêtés.`, r`30 est le montant des intérêts en euros, pas un pourcentage. Il faut le rapporter au principal.`, r`Tu as divisé les intérêts par le remboursement ($30 / 230$). Le taux se calcule sur la somme prêtée, 200.`],
      correction: [[r`Le taux est le remboursement rapporté au principal, moins 1.`, r`r = \dfrac{230}{200} - 1`], [r`On calcule.`, r`r = 1{,}15 - 1 = 0{,}15 = 15\,\%`]] },
    { id: 'em9', notion: 'emprunt', enonce: r`Tant que le prêt est remboursé, une hausse du taux d'intérêt profite :`, choix: [r`au prêteur, ce qui crée un conflit d'intérêts avec l'emprunteur`, r`à l'emprunteur, dont l'ensemble des possibles s'agrandit`, r`aux deux, de façon égale`], bonne: 0,
      pourquoi: [r`Le prêteur reçoit plus, l'emprunteur paie plus : leurs intérêts s'opposent sur le taux.`, r`C'est l'inverse : l'ensemble des possibles de l'emprunteur se réduit quand le taux monte.`, r`Ce que l'un gagne sur le taux, l'autre le paie.`] },
    { id: 'em10', notion: 'emprunt', ouverte: true, enonce: r`Définissez le taux d'intérêt et expliquez ce que représente $(1+r)$ dans le choix entre consommer maintenant et consommer plus tard.`,
      modele: r`Le taux d'intérêt $r$ est le prix à payer pour faire avancer un certain pouvoir d'achat dans le temps. Emprunter permet d'acheter plus maintenant, au prix d'acheter moins plus tard : celui qui emprunte un principal rembourse ce principal multiplié par $(1+r)$. Le terme $(1+r)$ est donc le compromis entre consommation actuelle et future, ou taux marginal de transformation : pour une unité de consommation en plus aujourd'hui, il faut renoncer à $1+r$ unités dans le futur. Avec $r = 10\,\%$, un dollar dépensé maintenant coûte $1{,}10$ dollar plus tard.`,
      attendu: [r`La définition : le <b>prix</b> pour avancer du pouvoir d'achat dans le temps.`, r`Le remboursement : principal $\times (1+r)$.`, r`$(1+r)$ = compromis (taux marginal de transformation) entre présent et futur.`, r`Un exemple chiffré ou l'idée de <b>coût d'opportunité</b>.`] },
    { id: 'em11', notion: 'emprunt', ouverte: true, enonce: r`Julia n'a rien aujourd'hui et recevra 100 dollars plus tard. Que se passe-t-il pour elle si le taux d'intérêt passe de 10 % à 78 % ? Illustrez avec la frontière des possibles.`,
      modele: r`À 10 %, Julia peut emprunter au maximum environ 91 dollars, car $91 \times 1{,}10 \approx 100$. À 78 %, elle ne peut plus emprunter que 56 dollars environ, car les intérêts absorbent 44 dollars de son revenu futur. Sa frontière des possibles part toujours du point (0 ; 100), mais elle devient plus raide : elle pivote vers l'intérieur. Son ensemble des possibles se réduit. Le prix pour ramener du pouvoir d'achat vers le présent a augmenté, donc sa capacité à consommer maintenant diminue.`,
      attendu: [r`L'emprunt maximal baisse : environ <b>91</b> dollars à 10 %, <b>56</b> dollars à 78 %.`, r`La frontière <b>pivote vers l'intérieur</b> autour de la dotation (0 ; 100).`, r`L'<b>ensemble des possibles se réduit</b>.`, r`L'explication : le prix du transfert vers le présent a augmenté.`] },

    /* ---------- Le bilan ---------- */
    { id: 'bi1', notion: 'bilan', enonce: r`L'identité du bilan s'écrit $\text{actif} \equiv \text{passif} + \text{valeur nette}$. Pourquoi est-elle toujours vraie ?`, choix: [r`parce que la valeur nette est définie comme la différence entre l'actif et le passif`, r`parce que les ménages et les entreprises s'arrangent pour équilibrer leurs comptes`, r`parce que l'actif et le passif varient toujours du même montant`], bonne: 0,
      pourquoi: [r`C'est une identité comptable, vraie par construction : la valeur nette est ce qui reste quand on retire le passif de l'actif.`, r`Personne n'a besoin de s'arranger : l'égalité est vraie par définition, même pour un ménage surendetté (sa valeur nette est alors négative).`, r`C'est vrai pour un emprunt, pas pour une consommation : dépenser 100 baisse l'actif de 100 sans toucher au passif. C'est la valeur nette qui fait l'ajustement.`] },
    { id: 'bi2', notion: 'bilan', enonce: r`Un ménage a 20 000 euros sur son compte, un logement de 180 000 euros et doit 150 000 euros. Il rembourse 10 000 euros de sa dette en puisant sur son compte. Sa valeur nette :`, choix: [r`reste à 50 000 euros`, r`passe de 50 000 à 60 000 euros, car sa dette baisse`, r`passe de 50 000 à 40 000 euros, car son compte baisse`], bonne: 0,
      pourquoi: [r`Avant : $200\,000 - 150\,000 = 50\,000$. Après : $190\,000 - 140\,000 = 50\,000$. Rembourser, comme emprunter, réduit l'actif et le passif du même montant.`, r`La dette baisse de 10 000, mais l'actif aussi : les deux effets s'annulent.`, r`Le compte baisse de 10 000, mais la dette aussi : la valeur nette ne bouge pas.`],
      correction: [[r`Valeur nette avant.`, r`20\,000 + 180\,000 - 150\,000 = 50\,000`], [r`Valeur nette après le remboursement.`, r`10\,000 + 180\,000 - 140\,000 = 50\,000`]] },
    { id: 'bi3', notion: 'bilan', enonce: r`Tu empruntes 500 euros et tu les laisses sur ton compte. Ta valeur nette :`, choix: [r`ne change pas`, r`augmente de 500 euros`, r`baisse de 500 euros`], bonne: 0,
      pourquoi: [r`Ton actif augmente de 500 euros (l'argent reçu) et ton passif de 500 euros (la dette) : la différence est la même.`, r`Tu n'as regardé que l'actif. La dette de 500 euros apparaît en face, au passif.`, r`Tu n'as regardé que le passif. Tant que tu n'as pas dépensé l'argent, il est à ton actif.`] },
    { id: 'bi4', notion: 'bilan', enonce: r`Julia a emprunté 58 dollars à 10 % et les a consommés. Plus tard, elle reçoit 100 dollars, rembourse sa dette puis consomme tout le reste. Combien consomme-t-elle plus tard, et quelle est alors sa valeur nette ?`, choix: [r`environ 36 dollars ; valeur nette nulle`, r`42 dollars ; valeur nette nulle`, r`environ 36 dollars ; valeur nette de 36 dollars`], bonne: 0,
      pourquoi: [r`La dette vaut $58 \times 1{,}10 \approx 64$. Il reste $100 - 64 = 36$ dollars à consommer. Une fois tout remboursé et tout consommé, il ne lui reste rien et elle ne doit rien.`, r`Tu as oublié les intérêts : elle ne rend pas 58 mais environ 64 dollars.`, r`36 dollars est sa valeur nette <b>avant</b> consommation. Une fois les 36 dollars consommés, sa valeur nette retombe à zéro.`],
      correction: [[r`La dette avec les intérêts.`, r`58 \times 1{,}10 \approx 64`], [r`Ce qui reste à consommer.`, r`100 - 64 = 36`], [r`Après consommation : plus d'actif, plus de dette.`, r`0 - 0 = 0`]] },
    { id: 'bi5', notion: 'bilan', enonce: r`Un ménage a un passif de 120 000 euros et une valeur nette de 30 000 euros. Il emprunte 10 000 euros de plus, puis en dépense 4 000 en vacances. Son actif vaut alors :`, choix: [r`156 000 euros`, r`160 000 euros`, r`146 000 euros`], bonne: 0,
      pourquoi: [r`Actif de départ : $120\,000 + 30\,000 = 150\,000$. L'emprunt l'augmente de 10 000, les vacances le réduisent de 4 000 : $156\,000$. Sa valeur nette tombe à 26 000.`, r`Tu as oublié les vacances : dépenser 4 000 euros réduit l'actif.`, r`Tu as oublié que l'argent emprunté s'ajoute à l'actif (la dette, elle, va au passif).`],
      correction: [[r`Actif de départ, par l'identité du bilan.`, r`120\,000 + 30\,000 = 150\,000`], [r`L'emprunt ajoute des liquidités, les vacances en retirent.`, r`150\,000 + 10\,000 - 4\,000 = 156\,000`]] },
    { id: 'bi6', notion: 'bilan', enonce: r`Laquelle de ces opérations modifie la valeur nette d'un ménage ?`, choix: [r`dépenser 100 euros de son compte pour un repas au restaurant`, r`emprunter 100 euros à sa banque`, r`prêter 100 euros de son compte à un ami`], bonne: 0,
      pourquoi: [r`La consommation réduit l'actif sans réduire le passif : la valeur nette baisse de 100 euros.`, r`Emprunter ajoute 100 euros à l'actif et 100 euros au passif : la valeur nette ne bouge pas.`, r`Prêter remplace 100 euros de liquidités par une créance de 100 euros : l'actif total est le même.`] },
    { id: 'bi7', notion: 'bilan', enonce: r`Tu prêtes 200 euros, pris sur ton compte, à un ami. Dans ton bilan :`, choix: [r`l'actif total ne change pas : 200 euros de liquidités deviennent une créance de 200 euros`, r`l'actif baisse de 200 euros, et ta valeur nette aussi, tant que l'ami n'a pas remboursé`, r`le passif augmente de 200 euros, puisque cet argent est désormais engagé auprès d'un tiers`], bonne: 0,
      pourquoi: [r`Ce qu'on te doit fait partie de ton actif. Tu échanges des liquidités contre une créance de même valeur : actif, passif et valeur nette restent les mêmes.`, r`Tu oublies la créance : ton ami te doit 200 euros, c'est un actif pour toi.`, r`Le passif, c'est ce que <b>tu</b> dois. Ici, c'est ton ami qui te doit de l'argent.`] },
    { id: 'bi8', notion: 'bilan', enonce: r`Julia n'a rien maintenant et recevra 100 dollars plus tard. Si elle avait emprunté 70 dollars à 10 % (au lieu de 58), quelle serait sa valeur nette plus tard, après avoir reçu ses 100 dollars mais avant de consommer ?`, choix: [r`23 dollars`, r`30 dollars`, r`36 dollars`], bonne: 0,
      pourquoi: [r`Sa dette vaut alors $70 \times 1{,}10 = 77$ dollars : $100 - 77 = 23$.`, r`Tu as oublié les intérêts : la dette n'est plus de 70 mais de 77 dollars.`, r`36 dollars, c'est le cas du cours, avec un emprunt de 58 dollars. Avec 70 dollars, la dette est plus lourde.`],
      correction: [[r`La dette a grossi des intérêts.`, r`70 \times 1{,}10 = 77`], [r`Valeur nette = actif − passif.`, r`100 - 77 = 23`]] },
    { id: 'bi9', notion: 'bilan', ouverte: true, enonce: r`Définissez le bilan, l'actif, le passif et la valeur nette, puis écrivez l'identité qui les relie.`,
      modele: r`Un bilan résume ce qu'un ménage ou une entreprise possède, et ce qu'il ou elle doit aux autres. L'actif est toute valeur qui est possédée, y compris ce que les autres nous doivent. Le passif est toute valeur due à d'autres. La valeur nette est la différence entre l'actif et le passif : elle correspond à la richesse. L'identité du bilan s'écrit : actif = passif + valeur nette. Elle est vraie par définition.`,
      attendu: [r`Bilan : ce que l'on <b>possède</b> et ce que l'on <b>doit</b>.`, r`Actif = valeur possédée ; passif = valeur due.`, r`Valeur nette = actif − passif (la richesse).`, r`L'identité : <b>actif = passif + valeur nette</b>.`] },
    { id: 'bi10', notion: 'bilan', ouverte: true, enonce: r`Expliquez pourquoi emprunter ne modifie pas la valeur nette. Illustrez avec le bilan de Julia, qui emprunte 58 dollars.`,
      modele: r`Un prêt ajoute en même temps un élément à l'actif et un élément au passif : l'argent emprunté est un actif, et la dette est un passif de valeur égale. La différence entre les deux, la valeur nette, ne change donc pas. Julia part d'une valeur nette nulle. Après avoir emprunté 58 dollars, elle a 58 dollars de liquidité à l'actif et un prêt de 58 dollars au passif : sa valeur nette vaut toujours 0. C'est seulement quand elle consomme les 58 dollars que sa valeur nette tombe à −58 dollars.`,
      attendu: [r`L'emprunt crée un <b>actif</b> (l'argent reçu) et un <b>passif</b> égal (la dette).`, r`Donc actif − passif est <b>inchangé</b>.`, r`Julia : 58 à l'actif, 58 au passif, valeur nette de 0.`, r`Ce qui change la valeur nette : la <b>consommation</b> (puis le revenu).`] },

    /* ---------- Banques et création monétaire ---------- */
    { id: 'cr1', notion: 'creation', enonce: r`Une banque rémunère les dépôts à 1 % et prête à 4 %. Elle a 500 de dépôts et 500 de prêts, tous remboursés, et 10 de coûts opérationnels. Son bénéfice annuel vaut :`, choix: [r`5`, r`15`, r`10`], bonne: 0,
      pourquoi: [r`Intérêts reçus : $500 \times 4\,\% = 20$. Intérêts versés : $500 \times 1\,\% = 5$. Bénéfice : $20 - 5 - 10 = 5$.`, r`Tu as oublié les coûts opérationnels (salaires, loyers des agences) : $20 - 5 = 15$.`, r`Tu as oublié les intérêts versés aux déposants : $20 - 10 = 10$.`],
      correction: [[r`Ce que rapportent les prêts.`, r`500 \times 0{,}04 = 20`], [r`Ce que coûtent les dépôts.`, r`500 \times 0{,}01 = 5`], [r`On retire les deux coûts.`, r`20 - 5 - 10 = 5`]] },
    { id: 'cr2', notion: 'creation', enonce: r`La banque centrale crédite de 50 le compte qu'une banque commerciale détient chez elle. Que se passe-t-il ?`, choix: [r`la base monétaire augmente de 50 : c'est ainsi que la banque centrale crée de la monnaie légale`, r`la monnaie bancaire augmente de 50, mais la base monétaire, elle, ne change pas`, r`rien n'est créé : la banque centrale ne fait que déplacer de la monnaie existante`], bonne: 0,
      pourquoi: [r`Les réserves des banques à la banque centrale font partie de la base monétaire. En créditant ces comptes, la banque centrale crée de la monnaie légale.`, r`La monnaie bancaire naît des prêts des banques commerciales à leurs clients. Ici, c'est la banque centrale qui crédite : c'est de la base monétaire.`, r`Déplacer de la base monétaire, c'est ce que font les banques commerciales quand leurs clients se paient entre eux. La banque centrale, elle, peut en créer.`] },
    { id: 'cr3', notion: 'creation', enonce: r`Les banques commerciales créent de la monnaie :`, choix: [r`en accordant des prêts`, r`en recevant des dépôts en espèces`, r`en empruntant à la banque centrale`], bonne: 0,
      pourquoi: [r`Quand la banque crédite le compte de l'emprunteur, un dépôt apparaît qui n'existait pas : c'est de la monnaie bancaire.`, r`Un dépôt en espèces ne fait que changer la forme de la monnaie : des billets deviennent un solde de compte. Rien n'est créé.`, r`Dans ce cas, c'est la banque centrale qui crée de la base monétaire en créditant le compte de la banque.`] },
    { id: 'cr4', notion: 'creation', enonce: r`Pour la banque qui la crée, la monnaie bancaire est :`, choix: [r`un passif`, r`un actif`, r`une partie de ses capitaux propres`], bonne: 0,
      pourquoi: [r`La banque doit cette somme au client, à sa demande. L'actif, c'est le prêt.`, r`C'est un actif pour le <b>client</b>, qui possède le dépôt. Pour la banque, c'est une dette.`, r`Les capitaux propres sont l'actif moins le passif. La monnaie bancaire est une dette envers les clients.`] },
    { id: 'cr5', notion: 'creation', enonce: r`La banque Bonus détient 20 dollars de base monétaire. Elle prête 100 dollars à Gino en créditant son compte. Juste après, la base monétaire détenue par Bonus est de :`, choix: [r`20 dollars`, r`120 dollars`, r`0 dollar`], bonne: 0,
      pourquoi: [r`Le prêt crée de la monnaie bancaire, pas de la base monétaire. Celle-ci ne bouge pas.`, r`120 dollars, c'est le dépôt de Gino (le passif de la banque), pas la base monétaire.`, r`La banque n'a rien sorti de ses caisses : elle a seulement inscrit 100 dollars sur le compte de Gino.`] },
    { id: 'cr6', notion: 'creation', enonce: r`Dans un pays, la base monétaire vaut 100 et la monnaie au sens large 1 000. Les banques commerciales accordent 200 de nouveaux prêts en créditant les comptes de leurs clients. Juste après :`, choix: [r`base monétaire 100, monnaie au sens large 1 200`, r`base monétaire 300, monnaie au sens large 1 200`, r`base monétaire 100, monnaie au sens large 1 000`], bonne: 0,
      pourquoi: [r`Les prêts créent 200 de monnaie bancaire. La monnaie au sens large (base monétaire + monnaie bancaire) passe à 1 200 ; la base monétaire, que seule la banque centrale crée, ne bouge pas.`, r`Les banques commerciales ne créent pas de monnaie légale : la base monétaire reste à 100.`, r`Les sommes créditées sur les comptes sont de la monnaie bancaire, donc de la monnaie au sens large.`] },
    { id: 'cr7', notion: 'creation', enonce: r`Marco dépose 100 dollars en liquide à la banque Abacus. Dans le bilan d'Abacus :`, choix: [r`l'actif augmente de 100 (base monétaire) et le passif de 100 (dû à Marco)`, r`seul l'actif augmente de 100 : les billets de Marco appartiennent désormais à la banque`, r`seul le passif augmente de 100 : la banque doit la somme à Marco, sans rien recevoir en échange`], bonne: 0,
      pourquoi: [r`La banque détient les billets (actif) et doit la somme à Marco, remboursable à vue (passif).`, r`La banque doit rendre cet argent à Marco quand il le demande : c'est une dette, donc un passif en face.`, r`Les billets déposés sont maintenant détenus par la banque : ils figurent à son actif.`] },
    { id: 'cr8', notion: 'creation', enonce: r`Marco a déposé 100 dollars en liquide, puis une banque a accordé un prêt de 100 dollars en créditant le compte d'un client. Le total des dépôts à vue dans le système bancaire est de :`, choix: [r`200 dollars`, r`100 dollars`, r`0 dollar`], bonne: 0,
      pourquoi: [r`100 dollars de dépôt initial plus 100 dollars créés par le prêt, pour seulement 100 dollars de base monétaire.`, r`Tu n'as compté que le dépôt de Marco. Le prêt a créé 100 dollars de dépôts supplémentaires.`, r`Les dépôts ne disparaissent pas quand une banque prête : au contraire, le prêt en crée de nouveaux.`],
      correction: [[r`Le dépôt de Marco.`, r`100`], [r`Le dépôt créé par le prêt.`, r`100`], [r`Le total des dépôts à vue.`, r`100 + 100 = 200`]] },
    { id: 'cr9', notion: 'creation', enonce: r`Marco dépose 100 dollars en liquide chez Abacus, puis paie 20 dollars à Gino, client de Bonus. Combien de monnaie ces deux opérations ont-elles créé ?`, choix: [r`aucune`, r`100 dollars, avec le dépôt de Marco`, r`20 dollars, avec le paiement à Gino`], bonne: 0,
      pourquoi: [r`Le dépôt transforme des billets en dépôt à vue ; le paiement déplace 20 de base monétaire d'Abacus à Bonus. Au total, il y a toujours 100 dollars ($80 + 20$). Seul un prêt crée de la monnaie bancaire.`, r`Marco échange 100 dollars de billets contre 100 dollars de dépôt : la quantité de monnaie qu'il détient ne change pas.`, r`Le paiement ne fait que transférer de la monnaie existante d'une banque à l'autre : c'est le service de paiement des banques.`] },
    { id: 'cr10', notion: 'creation', enonce: r`La banque Bonus prête 100 dollars à Gino au taux de 10 %. Un an plus tard, Gino paie les intérêts. La valeur nette de la banque :`, choix: [r`augmente de 10 dollars`, r`augmente de 100 dollars`, r`ne change pas`], bonne: 0,
      pourquoi: [r`Les intérêts ($100 \times 10\,\% = 10$ dollars) sont un revenu pour la banque : ils augmentent ses profits accumulés.`, r`Les 100 dollars sont le prêt, compensé par le dépôt créé au passif. Seuls les intérêts enrichissent la banque.`, r`Créer le prêt ne change pas la valeur nette, mais percevoir des intérêts, si : c'est ainsi que la banque gagne de l'argent.`],
      correction: [[r`Les intérêts d'un an.`, r`100 \times 0{,}10 = 10`], [r`Ce revenu s'ajoute aux profits accumulés, donc à la valeur nette.`, '']] },
    { id: 'cr11', notion: 'creation', ouverte: true, enonce: r`Expliquez comment une banque commerciale crée de la monnaie en accordant un prêt. Appuyez-vous sur son bilan.`,
      modele: r`Quand une banque accorde un prêt, elle crédite le compte bancaire de l'emprunteur. Dans son bilan, l'actif augmente du montant du prêt, que l'emprunteur lui doit, et le passif augmente du même montant, le dépôt qu'elle doit à son client. L'emprunteur peut utiliser ce dépôt pour payer : l'offre de monnaie a augmenté, alors que la base monétaire n'a pas changé. Exemple : la banque Bonus prête 100 dollars à Gino, dont le compte passe de 20 à 120 dollars. Cette monnaie s'appelle la monnaie bancaire.`,
      attendu: [r`La banque <b>crédite le compte</b> de l'emprunteur.`, r`Bilan : le <b>prêt à l'actif</b>, le <b>dépôt au passif</b>, pour le même montant.`, r`L'offre de monnaie augmente, la <b>base monétaire ne change pas</b>.`, r`Le nom : <b>monnaie bancaire</b> (différente de la monnaie légale).`] },
    { id: 'cr12', notion: 'creation', ouverte: true, enonce: r`Quelle différence y a-t-il entre la base monétaire et la monnaie bancaire ? Qu'appelle-t-on monnaie au sens large ?`,
      modele: r`La base monétaire est la monnaie légale : les billets et les pièces, ainsi que les réserves des banques commerciales à la banque centrale. Elle doit être acceptée comme moyen de paiement par la loi et seule la banque centrale peut la créer. La monnaie bancaire est créée par les banques commerciales quand elles accordent des prêts. Elle n'est pas de la monnaie légale et c'est un passif pour la banque. La monnaie au sens large est la somme de la base monétaire et de la monnaie bancaire.`,
      attendu: [r`Base monétaire = <b>monnaie légale</b> (billets, pièces, réserves), créée par la <b>banque centrale</b>.`, r`Monnaie bancaire = créée par les <b>banques commerciales</b> en accordant des prêts.`, r`La monnaie bancaire est un <b>passif</b> de la banque.`, r`Monnaie au sens large = base monétaire <b>+</b> monnaie bancaire.`] },

    /* ---------- Les risques des banques ---------- */
    { id: 'rq1', notion: 'risques', enonce: r`Pourquoi la transformation des échéances expose-t-elle une banque au risque de liquidité ?`, choix: [r`elle doit ses dépôts à vue, mais ne peut pas exiger le remboursement de ses prêts avant leur terme`, r`ses emprunteurs risquent de ne pas rembourser leurs prêts`, r`elle emprunte à long terme à la banque centrale et prête à court terme aux ménages`], bonne: 0,
      pourquoi: [r`Elle emprunte à court terme (dépôts retirables à tout moment) et prête à long terme. Si les déposants réclament leur argent, ses prêts ne peuvent pas être récupérés à temps.`, r`Ça, c'est le risque de défaut : il concerne la qualité des prêts, pas le décalage des échéances.`, r`C'est le sens inverse : la banque emprunte à court terme et prête à long terme.`] },
    { id: 'rq2', notion: 'risques', enonce: r`Pourquoi dit-on que la banque réalise une transformation de liquidité ?`, choix: [r`ses dépôts, à son passif, sont liquides ; ses prêts, à son actif, sont illiquides`, r`elle revend ses prêts illiquides pour les transformer en dépôts liquides`, r`elle convertit la monnaie bancaire de ses clients en monnaie légale`], bonne: 0,
      pourquoi: [r`Les déposants peuvent récupérer leur argent tout de suite, alors que les prêts sont « gelés » jusqu'à leur échéance : la banque transforme des dépôts liquides en prêts illiquides.`, r`Les prêts ne peuvent justement pas être échangés facilement contre du liquide : c'est ce qui les rend illiquides.`, r`La conversion en billets n'est pas la transformation de liquidité : il s'agit du décalage entre la liquidité de ce que la banque doit et celle de ce qu'elle possède.`] },
    { id: 'rq3', notion: 'risques', enonce: r`Une banque a beaucoup prêté aux ménages d'une ville où la principale usine ferme. Beaucoup cessent de rembourser. Sans aucune ruée, la banque peut-elle faire faillite ?`, choix: [r`oui : le risque de défaut fait baisser la valeur de son actif, qui peut tomber sous son passif`, r`non : seule une ruée bancaire peut provoquer la faillite d'une banque`, r`non : c'est un risque de liquidité, qu'elle règle en empruntant sur le marché monétaire`], bonne: 0,
      pourquoi: [r`Une banque peut faire faillite comme toute entreprise, par de mauvais investissements : des prêts non remboursés font baisser son actif, et si sa valeur nette devient négative, elle est insolvable.`, r`Le cours cite deux causes de faillite : la ruée bancaire et les mauvais investissements, comme des prêts non remboursés.`, r`Des prêts non remboursés relèvent du risque de défaut. Emprunter de la base monétaire règle un manque de liquide, pas une perte de valeur de l'actif.`] },
    { id: 'rq4', notion: 'risques', enonce: r`Pourquoi une simple rumeur peut-elle provoquer la faillite d'une banque dont les prêts sont sains ?`, choix: [r`chacun a intérêt à retirer avant les autres, et la banque, qui a prêté à long terme, ne peut pas payer tout le monde`, r`la rumeur fait perdre de la valeur aux prêts, qui deviennent irrécouvrables : la banque est insolvable`, r`la banque centrale cesse de créditer les comptes des banques visées par une rumeur, privées de base monétaire`], bonne: 0,
      pourquoi: [r`C'est la ruée bancaire : la banque a parié que les déposants ne retireraient pas tous en même temps. Si tous se présentent, le risque de liquidité se réalise, même avec de bons prêts.`, r`Les prêts restent sains : les emprunteurs continueront à rembourser. Le problème est le délai, pas la qualité des prêts.`, r`Rien de tel dans le cours : la ruée vient du comportement des déposants, pas d'une décision de la banque centrale.`] },
    { id: 'rq5', notion: 'risques', enonce: r`Pourquoi une banque commerciale garde-t-elle beaucoup moins de monnaie légale que le total de ses dépôts ?`, choix: [r`elle gagne de l'argent en prêtant bien plus que ce qu'elle détient en monnaie légale, en pariant que les déposants ne retireront pas tous en même temps`, r`la banque centrale lui interdit de détenir plus de base monétaire qu'il n'en faut pour ses transactions nettes`, r`les dépôts sont à son actif : ce sont des fonds qu'elle a déjà placés ailleurs`], bonne: 0,
      pourquoi: [r`Ses profits viennent des intérêts sur les prêts. Garder toute la monnaie légale ne rapporterait rien ; elle accepte donc le risque de liquidité.`, r`Le cours ne mentionne aucune interdiction de ce genre : les besoins de transactions nettes expliquent combien de base monétaire elle emprunte, pas un plafond.`, r`Les dépôts sont au <b>passif</b> : la banque les doit à ses clients. Ce sont les prêts qui sont à l'actif.`] },
    { id: 'rq6', notion: 'risques', enonce: r`Selon le cours, pourquoi un État peut-il sauver une grande banque en difficulté, alors qu'il laisse une grande entreprise industrielle faire faillite ?`, choix: [r`une crise bancaire peut faire s'effondrer tout le système financier`, r`les banques appartiennent à l'État, qui doit couvrir leurs pertes`, r`la faillite d'une banque ne touche que ses actionnaires, qu'il faut protéger`], bonne: 0,
      pourquoi: [r`Contrairement à la faillite d'une entreprise, une crise bancaire peut faire s'effondrer le système financier : certaines banques sont trop importantes pour qu'on les laisse tomber (crise de 2008).`, r`C'est la banque <b>centrale</b> qui appartient généralement à l'État, pas les banques commerciales.`, r`C'est l'inverse : la faillite d'une banque touche bien au-delà de ses actionnaires (déposants, autres banques, tout le système de paiement).`] },
    { id: 'rq7', notion: 'risques', enonce: r`Dans un système bancaire, les dépôts à vue s'élèvent à 1 000 et les banques détiennent 80 de base monétaire. Inquiets, les déposants retirent 10 % de leurs dépôts. Sans emprunter, il manque aux banques :`, choix: [r`20`, r`100`, r`920`], bonne: 0,
      pourquoi: [r`Les retraits atteignent $10\,\% \times 1\,000 = 100$, pour 80 de monnaie légale disponible : il manque $100 - 80 = 20$. Un retrait de seulement 10 % suffit à créer un problème de liquidité.`, r`100 est le total des retraits. Les banques en couvrent déjà 80 avec leur base monétaire.`, r`920, c'est ce qui manquerait si <b>tous</b> les déposants retiraient leur argent, pas seulement 10 %.`],
      correction: [[r`Montant des retraits.`, r`0{,}1 \times 1\,000 = 100`], [r`On retire la base monétaire disponible.`, r`100 - 80 = 20`]] },
    { id: 'rq8', notion: 'risques', enonce: r`Une banque a une valeur nette positive, mais un jour de ruée elle ne peut pas payer tous ses déposants. Elle est :`, choix: [r`solvable, mais confrontée au risque de liquidité`, r`insolvable, puisqu'elle ne peut pas rembourser ses dettes`, r`confrontée au risque de défaut de ses déposants`], bonne: 0,
      pourquoi: [r`Son actif dépasse son passif : elle est solvable. Mais ses actifs (des prêts) ne peuvent pas être transformés assez vite en liquide : c'est le risque de liquidité.`, r`Insolvable veut dire valeur nette négative. Manquer de liquide un jour donné n'est pas la même chose (c'est le piège du cours).`, r`Le risque de défaut concerne les <b>emprunteurs</b> qui ne remboursent pas. Les déposants, eux, sont des créanciers de la banque.`] },
    { id: 'rq9', notion: 'risques', ouverte: true, enonce: r`Expliquez ce qu'est la transformation des échéances et présentez les deux risques auxquels une banque fait face.`,
      modele: r`La transformation des échéances est le service par lequel les banques empruntent à court terme et prêtent à long terme : les dépôts peuvent être retirés à tout moment, alors que les prêts ne sont remboursés qu'après un délai déterminé. C'est aussi une transformation de liquidité, car les dépôts sont liquides et les prêts sont illiquides. La banque fait face au risque de défaut, c'est-à-dire le risque que les prêts ne soient pas remboursés. Elle fait aussi face au risque de liquidité : elle peut ne pas pouvoir transformer ses actifs en liquide assez vite pour répondre aux retraits des déposants.`,
      attendu: [r`Transformation des échéances : dépôts <b>à vue</b>, prêts <b>à long terme</b>.`, r`Transformation de liquidité : dépôts <b>liquides</b>, prêts <b>illiquides</b>.`, r`<b>Risque de défaut</b> : prêts non remboursés.`, r`<b>Risque de liquidité</b> : impossibilité de trouver du liquide assez vite.`] },
    { id: 'rq10', notion: 'risques', ouverte: true, enonce: r`Qu'est-ce qu'une ruée bancaire ? Expliquez pourquoi elle peut mener à la faillite et pourquoi le gouvernement peut choisir d'intervenir.`,
      modele: r`Une ruée bancaire est une situation dans laquelle tous les déposants réclament leur argent en même temps, parce qu'ils craignent que la banque fasse faillite. Or les banques prêtent beaucoup plus que ce qu'elles détiennent en monnaie légale, et leurs prêts sont à long terme : elles ne peuvent pas en exiger le remboursement immédiat. La banque ne peut donc pas payer tout le monde et peut faire faillite. Le gouvernement peut intervenir car, contrairement à la faillite d'une entreprise ordinaire, une crise bancaire peut faire s'effondrer l'ensemble du système financier.`,
      attendu: [r`La définition : <b>tous les déposants</b> réclament leur argent en même temps.`, r`La cause de l'impasse : la banque détient <b>peu de monnaie légale</b> par rapport aux dépôts.`, r`Les prêts à <b>long terme</b> ne peuvent pas être récupérés tout de suite.`, r`L'intervention : une crise bancaire peut <b>faire s'effondrer le système financier</b>.`] },

    /* ---------- Marché monétaire et taux d'intérêt ---------- */
    { id: 'tx1', notion: 'taux', enonce: r`Selon le cours, pourquoi n'y a-t-il pas de lien direct entre la base monétaire dont une banque a besoin et le montant des prêts qu'elle accorde ?`, choix: [r`elle n'a besoin de base monétaire que pour régler le solde net de ses paiements avec les autres banques`, r`la banque centrale lui fournit gratuitement toute la base monétaire nécessaire, quel que soit le volume de ses prêts`, r`ses prêts sont versés en monnaie légale, que la banque centrale crée pour elle au moment où elle prête`], bonne: 0,
      pourquoi: [r`Dans la journée, les paiements entre banques vont dans les deux sens et s'annulent en grande partie. Seul le solde net doit être réglé en base monétaire.`, r`La banque centrale prête la base monétaire, mais au taux directeur : ce n'est pas gratuit.`, r`C'est l'inverse : un prêt crédite le compte du client en monnaie <b>bancaire</b>, sans monnaie légale.`] },
    { id: 'tx2', notion: 'taux', enonce: r`Dans la journée, les clients de Bonus paient 300 dollars aux clients d'Abacus, et ceux d'Abacus paient 260 dollars aux clients de Bonus. Bonus détient 15 dollars de base monétaire. Combien doit-elle emprunter sur le marché monétaire ?`, choix: [r`25 dollars`, r`40 dollars`, r`285 dollars`], bonne: 0,
      pourquoi: [r`Seul le solde net se règle : $300 - 260 = 40$ dollars à transférer. Bonus en a 15 : il lui manque $40 - 15 = 25$.`, r`40 est le solde net à transférer. Bonus en couvre déjà 15 avec sa propre base monétaire.`, r`Tu n'as pas compensé les paiements dans les deux sens. Les 260 dollars reçus d'Abacus réduisent ce que Bonus doit transférer.`],
      correction: [[r`On compense les paiements : seul le solde net se règle.`, r`300 - 260 = 40`], [r`On retire la base monétaire déjà détenue.`, r`40 - 15 = 25`]] },
    { id: 'tx3', notion: 'taux', enonce: r`D'après le cours, sur le marché monétaire, la demande de monnaie de base dépend :`, choix: [r`du nombre de transactions que les banques commerciales doivent effectuer`, r`d'une décision de la banque centrale`, r`du nombre de billets que les ménages gardent chez eux`], bonne: 0,
      pourquoi: [r`Plus les banques ont de paiements nets à régler, plus elles ont besoin de monnaie de base.`, r`C'est l'<b>offre</b> de monnaie de base qui est une décision de la banque centrale.`, r`Le cours relie la demande aux transactions que les banques ont à régler, pas aux billets des ménages.`] },
    { id: 'tx4', notion: 'taux', enonce: r`La banque centrale relève son taux directeur. Lequel de ces taux change directement du fait de sa décision ?`, choix: [r`le taux auquel les banques empruntent de la base monétaire sur le marché monétaire`, r`le taux des prêts immobiliers, que la banque centrale fixe au même niveau`, r`la marge des banques, qui augmente d'autant`], bonne: 0,
      pourquoi: [r`Le taux directeur est le taux sur la base monétaire. La banque centrale prête toute quantité demandée à ce taux : le taux à court terme du marché monétaire s'aligne aussitôt.`, r`Les taux des prêts aux ménages sont fixés par les banques commerciales. Ils suivent généralement le taux directeur, mais avec une marge.`, r`La banque centrale ne contrôle pas la marge, qui dépend du risque et des coûts des banques.`] },
    { id: 'tx5', notion: 'taux', enonce: r`Royaume-Uni, 2014 : taux directeur de 0,5 %, peu de prêts à moins de 3 %. Brésil, 2014 : taux directeur de 11 %, prêts à 32 %. Qu'en conclure ?`, choix: [r`la marge est bien plus forte au Brésil (21 points contre au moins 2,5) : la banque centrale ne contrôle pas la marge`, r`dans les deux pays, le taux des prêts vaut environ trois fois le taux directeur`, r`la marge est la même dans les deux pays, puisque le taux des prêts suit le taux directeur`], bonne: 0,
      pourquoi: [r`$32 - 11 = 21$ points au Brésil, $3 - 0{,}5 = 2{,}5$ points au moins au Royaume-Uni. La marge dépend des banques (risque, coûts), pas de la banque centrale.`, r`Au Royaume-Uni, le rapport est d'environ 6 ($3 / 0{,}5$), au Brésil d'environ 3. Et la marge est un écart, pas un multiple.`, r`Les deux taux évoluent dans le même sens, mais l'écart entre eux diffère beaucoup d'un pays à l'autre.`] },
    { id: 'tx6', notion: 'taux', enonce: r`Le taux directeur est de 2 % et la marge des banques de 3 points. La banque centrale relève son taux à 4 % ; jugeant les emprunteurs plus risqués, les banques portent leur marge à 4 points. Le taux des prêts bancaires passe :`, choix: [r`de 5 % à 8 %`, r`de 5 % à 7 %`, r`de 3 % à 4 %`], bonne: 0,
      pourquoi: [r`Taux de prêt = taux directeur + marge : $2 + 3 = 5\,\%$, puis $4 + 4 = 8\,\%$.`, r`Tu as gardé la marge de 3 points. Or les banques l'ont relevée à 4.`, r`Ce sont les marges, pas les taux des prêts. Il faut leur ajouter le taux directeur.`],
      correction: [[r`Avant.`, r`2 + 3 = 5\,\%`], [r`Après : nouveau taux directeur et nouvelle marge.`, r`4 + 4 = 8\,\%`]] },
    { id: 'tx7', notion: 'taux', enonce: r`La banque centrale relève son taux directeur. Quel enchaînement est conforme au cours ?`, choix: [r`emprunter de la base monétaire coûte plus cher → les banques relèvent généralement leurs taux de prêt → la demande de prêts baisse`, r`la banque centrale impose un taux de prêt plus élevé → les banques prêtent moins → la base monétaire baisse`, r`les banques empruntent plus cher → elles réduisent leur marge pour garder leurs clients → le taux des prêts ne change pas`], bonne: 0,
      pourquoi: [r`Comme une entreprise qui répercute ses coûts sur ses prix, les banques ajustent leurs taux dans le même sens que le taux directeur. Or la demande de prêts dépend du taux des prêts bancaires.`, r`La banque centrale ne fixe pas le taux des prêts aux ménages et aux entreprises : elle fixe le taux directeur.`, r`Le cours dit que le taux des prêts évolue généralement dans la même direction que le taux directeur.`] },
    { id: 'tx8', notion: 'taux', enonce: r`Une banque commerciale propose de prêter de la base monétaire à une autre banque à un taux supérieur au taux directeur. Selon le cours :`, choix: [r`aucune banque n'acceptera : on peut toujours emprunter à la banque centrale au taux directeur`, r`elle trouvera preneur, car le taux du marché monétaire résulte de l'offre et de la demande entre banques`, r`elle trouvera preneur si les banques ont beaucoup de transactions à régler ce jour-là`], bonne: 0,
      pourquoi: [r`La banque centrale prête toute quantité de base monétaire demandée au taux qu'elle a choisi : personne n'emprunte plus cher ailleurs. C'est ainsi qu'elle fixe le taux à court terme.`, r`C'est le piège du cours : sur ce marché, le prix est une décision de la banque centrale, pas le résultat d'une rencontre libre.`, r`Plus de transactions augmente la quantité empruntée, pas le taux : l'offre de la banque centrale est horizontale.`] },
    { id: 'tx9', notion: 'taux', enonce: r`Dans le schéma du système financier, qui fixe le taux des prêts bancaires ?`, choix: [r`les banques commerciales, pour maximiser leurs profits, compte tenu du taux directeur et du risque perçu`, r`la banque centrale, pour atteindre la dépense désirée, en fixant directement le taux de chaque prêt`, r`les épargnants, qui exigent un rendement quand ils achètent des obligations d'État ou déposent leur argent`], bonne: 0,
      pourquoi: [r`Elles partent du taux directeur et tiennent compte du niveau de risque du prêt.`, r`La banque centrale fixe le taux <b>directeur</b>. Il influence le taux des prêts, mais ne le détermine pas seul.`, r`Les épargnants prêtent sur le marché monétaire ou déposent dans les banques. Ils ne fixent pas le taux des prêts.`] },
    { id: 'tx10', notion: 'taux', ouverte: true, enonce: r`Expliquez comment se détermine le taux d'intérêt sur le marché monétaire, en raisonnant en termes d'offre et de demande de monnaie de base.`,
      modele: r`Les banques commerciales ont besoin de monnaie de base pour couvrir leurs transactions nettes. Elles l'empruntent sur le marché monétaire au taux d'intérêt à court terme. La demande de monnaie de base dépend du nombre de transactions que les banques doivent effectuer. L'offre est une décision de la banque centrale, seule à pouvoir créer cette monnaie. Comme elle contrôle l'offre, la banque centrale peut choisir le taux : elle prête toute quantité demandée au taux qu'elle a fixé, le taux directeur.`,
      attendu: [r`Le besoin : couvrir les <b>transactions nettes</b>.`, r`La <b>demande</b> dépend du nombre de transactions des banques commerciales.`, r`L'<b>offre</b> est une décision de la banque centrale.`, r`Conséquence : la banque centrale <b>fixe le taux</b> (taux directeur).`] },
    { id: 'tx11', notion: 'taux', ouverte: true, enonce: r`Quelle différence y a-t-il entre le taux directeur et le taux de prêt bancaire ? Comment sont-ils liés ?`,
      modele: r`Le taux directeur est le taux d'intérêt sur la base monétaire, fixé par la banque centrale. Le taux de prêt bancaire est le taux d'intérêt moyen appliqué par les banques commerciales aux entreprises et aux ménages. Il est généralement supérieur au taux directeur : la différence est la marge, qui permet aux banques de réaliser des bénéfices et de couvrir le risque. Par exemple, au Brésil en 2014, le taux directeur était de 11 % et le taux des prêts de 32 %. La banque centrale ne contrôle pas la marge, mais le taux des prêts évolue généralement dans la même direction que le taux directeur.`,
      attendu: [r`Taux directeur : sur la <b>base monétaire</b>, fixé par la <b>banque centrale</b>.`, r`Taux de prêt bancaire : taux moyen des <b>banques commerciales</b> pour les ménages et les entreprises.`, r`Le second est <b>supérieur</b> : la différence est la marge.`, r`Ils évoluent généralement <b>dans la même direction</b>.`] },

    /* ---------- Le bilan d'une banque et le levier ---------- */
    { id: 'gb1', notion: 'gestion', enonce: r`Une banque accorde un prêt de 50 à une entreprise en créditant son compte. Dans le bilan de la banque :`, choix: [r`l'actif (le prêt) et le passif (le dépôt) augmentent de 50 ; les capitaux propres ne changent pas`, r`l'actif augmente de 50, et les capitaux propres aussi, puisque la banque gagne une créance`, r`le passif baisse de 50, car la banque se défait de cet argent en le versant à l'entreprise`], bonne: 0,
      pourquoi: [r`Le prêt est ce que l'entreprise doit à la banque : un actif. Le compte crédité est ce que la banque doit à l'entreprise : un passif. Les deux s'équilibrent.`, r`La banque ne s'enrichit pas en prêtant : elle doit autant (le dépôt) qu'on lui doit (le prêt). Ses capitaux propres ne bougent que par ses gains ou ses pertes.`, r`La banque ne puise dans rien : elle crée un dépôt, qui s'ajoute à son passif.`] },
    { id: 'gb2', notion: 'gestion', enonce: r`Un client retire 30 en billets de son compte. Dans le bilan de sa banque :`, choix: [r`l'actif (les liquidités) et le passif (les dépôts) baissent de 30 ; la valeur nette ne change pas`, r`seul l'actif baisse de 30 : la valeur nette baisse de 30, puisque la banque perd ces billets`, r`le passif augmente de 30, car la banque a payé son client avec des billets qu'elle doit remplacer`], bonne: 0,
      pourquoi: [r`La banque rend des billets (actif en moins) et ne doit plus ces 30 au client (dépôt en moins, au passif). Ses capitaux propres sont intacts.`, r`Tu as oublié que le dépôt était une dette de la banque : en le rendant, elle réduit aussi son passif.`, r`Payer une dette la réduit. Le dépôt est un passif qui diminue.`] },
    { id: 'gb3', notion: 'gestion', enonce: r`Une banque a 500 millions d'euros d'actif et un ratio de levier de 25. Son passif vaut :`, choix: [r`480 millions d'euros`, r`475 millions d'euros`, r`20 millions d'euros`], bonne: 0,
      pourquoi: [r`Capitaux propres $= 500 / 25 = 20$. Passif $= 500 - 20 = 480$ millions.`, r`Tu as retiré le ratio (25) de l'actif. Le ratio n'est pas un montant : il faut d'abord trouver les capitaux propres.`, r`20 millions, ce sont les capitaux propres. Le passif est le reste de l'actif.`],
      correction: [[r`Le levier est l'actif divisé par les capitaux propres.`, r`\text{capitaux propres} = \dfrac{500}{25} = 20`], [r`Identité du bilan.`, r`\text{passif} = 500 - 20 = 480`]] },
    { id: 'gb4', notion: 'gestion', enonce: r`Deux banques ont chacune 1 000 d'actif. La banque A a un ratio de levier de 20, la banque B de 40. Toutes deux perdent 3 % de la valeur de leur actif. Que se passe-t-il ?`, choix: [r`A reste solvable (valeur nette de 20) ; B devient insolvable (−5)`, r`les deux restent solvables : une perte de 30 est faible face à 1 000 d'actif`, r`les deux deviennent insolvables : elles ont perdu la même somme`], bonne: 0,
      pourquoi: [r`Capitaux propres : $1\,000 / 20 = 50$ pour A, $1\,000 / 40 = 25$ pour B. La perte de 30 tombe sur eux : $50 - 30 = 20$, $25 - 30 = -5$.`, r`La perte se compare aux capitaux propres, pas à l'actif : les dettes ne baissent pas.`, r`La même perte n'a pas le même effet : A a deux fois plus de capitaux propres pour l'absorber.`],
      correction: [[r`Capitaux propres de chaque banque.`, r`\dfrac{1\,000}{20} = 50, \quad \dfrac{1\,000}{40} = 25`], [r`Perte de 3 % de l'actif.`, r`0{,}03 \times 1\,000 = 30`], [r`Valeur nette après la perte.`, r`50 - 30 = 20, \quad 25 - 30 = -5`]] },
    { id: 'gb5', notion: 'gestion', enonce: r`Une banque est insolvable quand :`, choix: [r`sa valeur nette est négative`, r`elle détient peu de monnaie légale`, r`son ratio de levier est supérieur à 10`], bonne: 0,
      pourquoi: [r`La valeur de son actif est alors inférieure à celle de son passif : elle ne peut pas rembourser tout ce qu'elle doit.`, r`Les banques détiennent toujours peu de monnaie légale (2 % du bilan dans l'exemple du manuel). Cela crée un risque de liquidité, pas l'insolvabilité.`, r`Un levier élevé rend la banque fragile, mais ne la rend pas insolvable en soi. Barclays avait un levier de 36 en 2006.`] },
    { id: 'gb6', notion: 'gestion', enonce: r`Une banque a 100 d'actif et 5 de capitaux propres (levier de 20). Sa dette ne change pas. Quelle baisse de la valeur de son actif suffit à effacer entièrement sa valeur nette ?`, choix: [r`5 %`, r`20 %`, r`95 %`], bonne: 0,
      pourquoi: [r`Une perte de 5 sur 100 d'actif absorbe les 5 de capitaux propres : $1/20 = 5\,\%$.`, r`20, c'est le ratio de levier. La perte qui efface la valeur nette est son inverse : $1/20$.`, r`95, c'est le passif. La valeur nette disparaît bien avant que l'actif ait perdu 95 % de sa valeur.`],
      correction: [[r`Les capitaux propres absorbent toute la perte.`, r`\text{perte} = 5`], [r`En pourcentage de l'actif.`, r`\dfrac{5}{100} = 5\,\%`], [r`C'est l'inverse du levier.`, r`\dfrac{1}{20} = 5\,\%`]] },
    { id: 'gb7', notion: 'gestion', enonce: r`En 2006, le ratio de levier de Barclays était de 36,4. Celui de Honda en 2013, calculé de la même façon, était de 2,62. Cela signifie que :`, choix: [r`Barclays finançait son actif presque entièrement par de la dette, Honda beaucoup moins`, r`Barclays était 36 fois plus rentable que son capital`, r`Honda était plus endettée que Barclays par rapport à son actif`], bonne: 0,
      pourquoi: [r`Barclays : environ 97 % de dettes et 3 % de capitaux propres. Honda : 62 % de dettes et 38 % de capitaux propres.`, r`Le levier ne mesure pas la rentabilité. Il compare la taille de l'actif à celle des capitaux propres.`, r`C'est l'inverse : un levier plus faible signifie plus de capitaux propres par rapport à l'actif.`] },
    { id: 'gb8', notion: 'gestion', enonce: r`Le rendement attendu d'une banque est :`, choix: [r`le rendement de ses prêts, en tenant compte du risque de défaut`, r`le taux d'intérêt affiché sur ses prêts`, r`le taux d'intérêt qu'elle verse sur les dépôts`], bonne: 0,
      pourquoi: [r`Tous les clients ne remboursent pas : la banque en tient compte pour évaluer ce que ses prêts rapporteront vraiment.`, r`Le taux affiché ne serait le rendement que si tous les prêts étaient remboursés. Le rendement attendu retire l'effet des défauts.`, r`Ça, c'est un coût d'intérêts pour la banque, pas un rendement.`] },
    { id: 'gb9', notion: 'gestion', enonce: r`Une banque ferme 50 agences et remplace des prêts sûrs à 4 % par des prêts risqués à 9 %. Selon le cours :`, choix: [r`ses coûts opérationnels baissent ; son rendement attendu ne monte pas forcément, car il tient compte du risque de défaut`, r`ses coûts d'intérêts baissent ; son rendement attendu monte, comme le taux affiché`, r`ses coûts opérationnels baissent ; son rendement attendu monte forcément, puisque le taux passe de 4 à 9 %`], bonne: 0,
      pourquoi: [r`Les loyers des agences sont des coûts opérationnels. Le rendement attendu est le rendement des prêts <b>en tenant compte du risque de défaut</b> : si beaucoup d'emprunteurs ne remboursent pas, 9 % affichés peuvent rapporter moins que 4 % sûrs.`, r`Les coûts d'intérêts sont les intérêts payés sur les dépôts et les emprunts : fermer des agences n'y change rien.`, r`Le taux affiché n'est pas le rendement attendu : il faut retirer les pertes dues aux défauts.`] },
    { id: 'gb10', notion: 'gestion', enonce: r`Dans le bilan type du manuel, en % du total, l'actif vaut 100 et les dettes (dépôts, emprunts garantis et non garantis) 96. Quels sont les capitaux propres et le ratio de levier ?`, choix: [r`4 % ; levier de 25`, r`4 % ; levier de 24`, r`50 %, les dépôts ; levier de 2`], bonne: 0,
      pourquoi: [r`Capitaux propres $= 100 - 96 = 4$. Levier $=$ actif / capitaux propres $= 100 / 4 = 25$.`, r`Tu as divisé les dettes par les capitaux propres ($96 / 4$). Le levier met l'actif au numérateur.`, r`Les dépôts sont une dette, pas des capitaux propres. Les capitaux propres sont ce qui reste une fois toutes les dettes retirées.`],
      correction: [[r`Capitaux propres : actif moins dettes.`, r`100 - 96 = 4`], [r`Ratio de levier : actif sur capitaux propres.`, r`\dfrac{100}{4} = 25`]] },
    { id: 'gb11', notion: 'gestion', enonce: r`Une banque perd 10 sur ses prêts (des emprunteurs ne remboursent pas). Ses dettes ne changent pas. Qui supporte la perte en premier ?`, choix: [r`les actionnaires : les capitaux propres baissent de 10`, r`les déposants : leurs dépôts baissent de 10`, r`la banque centrale, qui compense les prêts impayés`], bonne: 0,
      pourquoi: [r`La valeur nette est ce qui est dû aux actionnaires. Les dettes restant les mêmes, toute baisse de l'actif réduit d'autant les capitaux propres.`, r`Les dépôts sont une dette de la banque : ils ne baissent pas quand les prêts perdent de la valeur. C'est pourquoi un levier élevé est dangereux.`, r`Le cours ne prévoit rien de tel. L'État peut parfois sauver une banque, mais la perte touche d'abord les capitaux propres.`] },
    { id: 'gb14', notion: 'gestion', enonce: r`Selon le cours, l'effet de levier décrit :`, choix: [r`la dépendance d'une entreprise à l'égard de la dette`, r`le rendement des prêts, en tenant compte du risque de défaut`, r`l'écart entre le taux de prêt bancaire et le taux directeur`], bonne: 0,
      pourquoi: [r`C'est la phrase de la diapositive. On le mesure par le ratio de levier : actifs / capitaux propres.`, r`Ça, c'est le rendement attendu.`, r`Ça, c'est la marge (ou spread) sur les prêts.`] },
    { id: 'gb15', notion: 'gestion', enonce: r`Selon le cours, les revenus d'une banque sont :`, choix: [r`les intérêts et le remboursement des prêts`, r`les salaires des agents de banque et les loyers des agences`, r`les intérêts payés sur les dépôts et les autres emprunts`], bonne: 0,
      pourquoi: [r`C'est ce que la banque reçoit de ses clients emprunteurs.`, r`Ce sont ses coûts opérationnels.`, r`Ce sont ses coûts d'intérêts : ce qu'elle paie sur ses passifs.`] },
    { id: 'gb12', notion: 'gestion', ouverte: true, enonce: r`Décrivez le bilan d'une banque (actif, passif, valeur nette) et dites quand une banque est insolvable.`,
      modele: r`À l'actif d'une banque figurent surtout les prêts qu'elle a accordés aux ménages et aux entreprises, ainsi que ses réserves à la banque centrale, ses actifs financiers et ses bâtiments. Au passif figurent ses emprunts : principalement les dépôts de ses clients, et ses autres emprunts, par exemple auprès d'autres banques. La valeur nette est la différence entre les actifs et les passifs. Elle correspond à ce qui est dû aux actionnaires, et on l'appelle aussi capitaux propres. Si la valeur nette est négative, c'est-à-dire si l'actif vaut moins que le passif, la banque est insolvable.`,
      attendu: [r`Actif : surtout les <b>prêts</b> accordés.`, r`Passif : les <b>emprunts</b> de la banque, dont les <b>dépôts</b>.`, r`Valeur nette = actifs − passifs = <b>capitaux propres</b>, dus aux actionnaires.`, r`Insolvable : valeur nette <b>négative</b>.`] },
    { id: 'gb13', notion: 'gestion', ouverte: true, enonce: r`Définissez le ratio de levier d'une banque. Calculez-le pour une banque qui a 100 d'actif et 4 de capitaux propres, et expliquez pourquoi un levier élevé est risqué.`,
      modele: r`L'effet de levier décrit la dépendance d'une entreprise à l'égard de la dette. Le ratio de levier d'une banque est le rapport entre ses actifs et ses capitaux propres. Ici, il vaut 100 divisé par 4, soit 25. Un levier élevé signifie que les capitaux propres sont très faibles par rapport à l'actif. Comme la dette ne diminue pas quand les actifs perdent de la valeur, une baisse de seulement 4 % de la valeur de l'actif (un vingt-cinquième) suffit à effacer la valeur nette et à rendre la banque insolvable.`,
      attendu: [r`La formule : <b>actifs / capitaux propres</b>.`, r`Le calcul : $100 / 4 = 25$.`, r`Levier élevé = forte <b>dépendance à la dette</b>, peu de capitaux propres.`, r`Le risque : une <b>petite baisse</b> de la valeur de l'actif (ici 4 %) rend la banque <b>insolvable</b>.`] },

    /* ---------- Le rationnement du crédit ---------- */
    { id: 'ra1', notion: 'rationnement', enonce: r`Le cours compare le marché du crédit au marché du travail. Pour le prêteur, quel est l'équivalent de l'effort du salarié, que l'employeur ne peut pas inscrire au contrat ?`, choix: [r`la prudence et l'effort de l'emprunteur dans la conduite du projet`, r`le taux d'intérêt du prêt, que l'emprunteur s'engage à payer chaque période`, r`le collatéral apporté par l'emprunteur pour garantir le remboursement`], bonne: 0,
      pourquoi: [r`Dans les deux cas, ce qui compte pour le principal (prêteur, employeur) dépend d'actions de l'agent qu'aucun contrat ne peut garantir.`, r`Le taux est l'équivalent du salaire : il <b>figure</b> dans le contrat.`, r`Le collatéral est une réponse du prêteur au problème, et il peut figurer dans le contrat. Ce n'est pas l'action invérifiable de l'emprunteur.`] },
    { id: 'ra2', notion: 'rationnement', enonce: r`Un collatéral est :`, choix: [r`un bien que l'emprunteur donne en garantie et que le prêteur récupère en cas de non-remboursement`, r`la part de sa propre richesse que l'emprunteur place dans le projet pour rassurer le prêteur`, r`le taux d'intérêt supplémentaire demandé aux emprunteurs risqués pour couvrir le risque de défaut`], bonne: 0,
      pourquoi: [r`Dans un prêt hypothécaire, par exemple, le collatéral est le logement.`, r`Ça, ce sont les capitaux propres : l'argent que l'emprunteur met lui-même dans le projet.`, r`Un taux plus élevé est une autre réponse au risque, mais ce n'est pas un bien mis en garantie.`] },
    { id: 'ra3', notion: 'rationnement', enonce: r`Deux entrepreneurs ont des projets identiques. L'un finance 40 % du projet avec sa propre richesse, l'autre rien. Pourquoi la banque préfère-t-elle prêter au premier ?`, choix: [r`il a plus à perdre, donc plus intérêt à être prudent, et sa mise montre qu'il croit en son projet`, r`son apport supprime tout risque de défaut pour la banque, qui est sûre d'être remboursée`, r`ses capitaux propres serviront de collatéral : la banque les saisira si le projet échoue`], bonne: 0,
      pourquoi: [r`Les capitaux propres réduisent le conflit d'intérêts pour deux raisons : incitation (il perd sa mise si le projet échoue) et signal (il croit en la qualité du projet).`, r`Le risque de défaut diminue, mais ne disparaît pas : des événements imprévus peuvent toujours faire échouer le projet.`, r`Les capitaux propres sont placés <b>dans</b> le projet ; le collatéral est un bien distinct, que le prêteur récupère en cas de non-remboursement. Le cours distingue les deux.`] },
    { id: 'ra4', notion: 'rationnement', enonce: r`Une famille modeste, avec un projet rentable, se voit refuser tout prêt, quel que soit le taux qu'elle propose. Selon le cours :`, choix: [r`elle est exclue du crédit : c'est une forme de rationnement du crédit`, r`elle est contrainte par le crédit, puisqu'elle accepterait de payer plus cher`, r`elle subit un rationnement décidé par la banque centrale, qui limite la base monétaire`], bonne: 0,
      pourquoi: [r`Le rationnement du crédit, c'est emprunter à des conditions défavorables ou se voir refuser tout prêt. Ne rien obtenir, quel que soit le taux : c'est être exclu du crédit.`, r`Contraint par le crédit veut dire obtenir un prêt, mais à des conditions défavorables. Ici, elle n'obtient rien.`, r`Le rationnement vient du prêteur, face au conflit d'intérêts et au manque de capitaux propres et de collatéral de l'emprunteur, pas de la banque centrale.`] },
    { id: 'ra5', notion: 'rationnement', enonce: r`Un ménage peu fortuné obtient un prêt, mais à un taux d'intérêt bien plus élevé que celui proposé aux ménages riches. Ce ménage est :`, choix: [r`contraint par le crédit`, r`exclu du crédit`, r`insolvable`], bonne: 0,
      pourquoi: [r`Il peut emprunter, mais seulement à des conditions défavorables.`, r`Exclu voudrait dire qu'il n'obtient aucun prêt, quelles que soient les conditions. Ici, il en obtient un.`, r`Insolvable signifie que l'actif vaut moins que le passif. Rien ne le dit ici.`] },
    { id: 'ra6', notion: 'rationnement', enonce: r`Sur le marché du crédit, quel élément peut être fixé par le contrat entre prêteur et emprunteur ?`, choix: [r`le taux d'intérêt`, r`l'effort fourni par l'emprunteur`, r`la prudence de l'emprunteur dans la conduite du projet`], bonne: 0,
      pourquoi: [r`Le taux est écrit dans le contrat et vérifiable.`, r`L'effort n'est pas vérifiable par le prêteur : il reste hors contrat.`, r`La prudence ne peut pas être imposée par un contrat exécutoire : c'est le cœur du problème principal-agent.`] },
    { id: 'ra7', notion: 'rationnement', enonce: r`À Chambar (Pakistan), le taux moyen est de 78 % par an et plus de la moitié des demandes de prêt sont refusées. Comment le cours interprète-t-il ces deux faits ?`, choix: [r`ce sont les deux visages du rationnement du crédit : des conditions défavorables pour les uns, un refus pour les autres`, r`le taux est élevé parce que la banque centrale pakistanaise fixe un taux directeur proche de 78 %`, r`les refus montrent que les prêteurs n'ont plus assez de monnaie légale à prêter`], bonne: 0,
      pourquoi: [r`Des emprunteurs peu fortunés, sans capitaux propres ni collatéral, sont soit contraints par le crédit (taux de 78 %), soit exclus du crédit (refus).`, r`Le taux des prêts n'est pas le taux directeur : c'est le prêteur qui le fixe, avec une marge qui reflète le risque perçu.`, r`Un prêteur refuse parce que le risque est trop grand, pas faute de monnaie. D'ailleurs, les banques créent de la monnaie en prêtant.`] },
    { id: 'ra8', notion: 'rationnement', enonce: r`Aux États-Unis, une famille sur huit a vu sa demande de crédit rejetée ; leurs actifs étaient 63 % plus faibles que ceux des autres familles. Quel enchaînement du cours relie ces deux chiffres ?`, choix: [r`peu de richesse → peu de capitaux propres et de collatéral → conflit d'intérêts entier → refus`, r`peu de richesse → peu de dépôts dans la banque → la banque n'a rien à leur prêter → refus`, r`peu de richesse → valeur nette négative → famille insolvable → refus`], bonne: 0,
      pourquoi: [r`C'est le mécanisme du rationnement : sans richesse à mettre en jeu, rien n'aligne les intérêts de l'emprunteur sur ceux du prêteur, qui refuse ou durcit ses conditions.`, r`Les banques ne prêtent pas les dépôts de leurs clients : elles créent de la monnaie en accordant des prêts.`, r`Avoir moins d'actifs ne veut pas dire avoir une valeur nette négative. Le problème est le manque de garanties à offrir, pas l'insolvabilité.`] },
    { id: 'ra9', notion: 'rationnement', ouverte: true, enonce: r`Expliquez pourquoi la relation entre un prêteur et un emprunteur est un problème de type principal-agent.`,
      modele: r`Le prêteur est le principal et l'emprunteur est l'agent. Le prêteur ne peut pas être certain que l'emprunteur fera assez d'efforts pour que le projet réussisse, et l'emprunteur en sait plus que lui sur la qualité du projet : il y a une asymétrie d'information. Ces informations sont indisponibles ou invérifiables. Le prêteur ne peut donc pas écrire un contrat qui garantisse que les fonds seront utilisés avec prudence et que le prêt sera remboursé : le contrat est incomplet. Il en résulte un conflit d'intérêts : si le projet échoue, c'est le prêteur qui perd de l'argent.`,
      attendu: [r`Les rôles : prêteur = <b>principal</b>, emprunteur = <b>agent</b>.`, r`L'<b>asymétrie d'information</b> : effort de l'emprunteur, qualité du projet.`, r`Le contrat ne peut pas garantir effort, prudence et remboursement (<b>contrat incomplet</b>).`, r`Le <b>conflit d'intérêts</b> qui en résulte.`] },
    { id: 'ra10', notion: 'rationnement', ouverte: true, enonce: r`Qu'est-ce que le rationnement du crédit ? Expliquez pourquoi il touche surtout ceux qui ont peu de richesse.`,
      modele: r`Le rationnement du crédit est le processus par lequel ceux qui ont moins de richesses empruntent à des conditions défavorables par rapport à ceux qui en possèdent plus, ou se voient refuser tout prêt. Pour réduire le conflit d'intérêts, le prêteur demande à l'emprunteur des capitaux propres ou un collatéral. Or celui qui a peu de richesse ne peut pas en fournir assez. Le prêteur lui demande donc un taux plus élevé, ou refuse de prêter. On dit que l'emprunteur est contraint par le crédit s'il emprunte à des conditions défavorables, et exclu du crédit s'il n'obtient aucun prêt.`,
      attendu: [r`La définition : moins de richesse, donc des <b>conditions défavorables</b> ou un <b>refus</b>.`, r`Le prêteur exige <b>capitaux propres</b> ou <b>collatéral</b> pour réduire le conflit d'intérêts.`, r`Les moins riches <b>ne peuvent pas en fournir</b> assez.`, r`La distinction <b>contraint</b> par le crédit et <b>exclu</b> du crédit.`] },
    /* ---------- Lire les graphiques du cours ---------- */
    { id: 'lg1', notion: 'emprunt', visuel: frontiereFixe([10]), enonce: r`Julia recevra 100 dollars plus tard et n'a rien maintenant. D'après sa frontière des possibles au taux de 10 %, combien peut-elle consommer au maximum maintenant ?`,
      choix: [r`environ 91 dollars, là où la droite coupe l'axe horizontal`, r`100 dollars, sa dotation future`, r`110 dollars, sa dotation augmentée des intérêts`], bonne: 0,
      pourquoi: [r`La droite coupe l'axe horizontal vers 91 : en empruntant 91 dollars, elle doit rendre $91 \times 1{,}10 \approx 100$ dollars, tout son revenu futur.`, r`100 dollars, c'est l'ordonnée à l'origine : ce qu'elle consomme plus tard si elle n'emprunte rien. Emprunter 100 l'obligerait à rendre 110.`, r`Tu as ajouté les intérêts au lieu de les retirer. Ramener du pouvoir d'achat vers le présent coûte : elle obtient moins de 100 maintenant.`] },
    { id: 'lg2', notion: 'emprunt', visuel: frontiereFixe([10, 78]), enonce: r`On passe de la frontière pleine (taux de 10 %) à la frontière en pointillé (taux de 78 %). Comment décrire ce changement ?`,
      choix: [r`la frontière pivote vers l'intérieur autour de la dotation : l'ensemble des possibles de Julia se réduit`, r`la frontière se déplace parallèlement vers le bas : le revenu futur de Julia baisse`, r`la frontière pivote vers l'extérieur : Julia peut consommer plus maintenant`], bonne: 0,
      pourquoi: [r`Le point (0 ; 100) ne bouge pas, mais la droite devient plus raide : l'emprunt maximal tombe de 91 à 56 dollars.`, r`Le revenu futur reste 100 : les deux droites partent du même point de l'axe vertical. Seule la pente change.`, r`C'est l'inverse : un crédit plus cher réduit ce qu'elle peut consommer maintenant.`] },
    { id: 'lg3', notion: 'emprunt', visuel: frontiereFixe([10, 78]), enonce: r`Sur la frontière en pointillé (taux de 78 %), quel est environ l'emprunt maximal de Julia ?`,
      choix: [r`56 dollars`, r`78 dollars`, r`22 dollars`], bonne: 0,
      pourquoi: [r`La droite coupe l'axe horizontal vers 56 : $56 \times 1{,}78 \approx 100$, tout son revenu futur.`, r`78, c'est le taux d'intérêt en pourcentage, pas une quantité de dollars. Lis l'abscisse du point où la droite touche l'axe.`, r`Tu as calculé $100 - 78$ : on ne retire pas le taux du revenu. On divise le revenu par $(1 + r)$ : $100 / 1{,}78 \approx 56$.`] },
    { id: 'lg4', notion: 'emprunt', visuel: frontiereFixe([10]), enonce: r`Sur la frontière à 10 %, Julia consomme 10 dollars de plus maintenant. De combien baisse sa consommation future ?`,
      choix: [r`de 11 dollars`, r`de 10 dollars`, r`de 1 dollar`], bonne: 0,
      pourquoi: [r`La pente de la frontière vaut $-(1 + r) = -1{,}1$ : chaque dollar avancé coûte 1,10 dollar plus tard, donc $10 \times 1{,}1 = 11$.`, r`Ce serait vrai avec un taux nul. Avec 10 % d'intérêt, chaque dollar avancé se rembourse 1,10 dollar.`, r`Un dollar, ce sont seulement les intérêts sur 10 dollars. Elle doit aussi rembourser les 10 dollars empruntés.`] },
    { id: 'lg5', notion: 'emprunt', visuel: frontiereFixe([10, 78]), enonce: r`Pourquoi les deux frontières partent-elles du même point de l'axe vertical ?`,
      choix: [r`parce que si Julia n'emprunte rien, elle consomme sa dotation de 100 dollars plus tard, quel que soit le taux`, r`parce que le taux d'intérêt n'a aucun effet sur ce que Julia peut consommer maintenant`, r`parce que le prêteur demande le même remboursement aux deux taux, soit 100 dollars plus tard`], bonne: 0,
      pourquoi: [r`Sans emprunt, pas d'intérêts : le point (0 ; 100) est toujours possible. Le taux ne change que le prix pour avancer de la consommation.`, r`Le taux change la pente, donc tout le reste de la frontière : à 78 %, Julia peut beaucoup moins consommer maintenant.`, r`Pour un même emprunt, le remboursement est bien plus élevé à 78 % qu'à 10 %. Au point de départ, il n'y a simplement pas d'emprunt.`] },
    { id: 'lg6', notion: 'bilan', visuel: JULIA_BILANS, enonce: r`D'après ces bilans, à quel moment la valeur nette de Julia est-elle négative ?`,
      choix: [r`maintenant, après avoir consommé les 58 dollars empruntés`, r`maintenant, juste après avoir emprunté`, r`plus tard, après avoir reçu ses 100 dollars`], bonne: 0,
      pourquoi: [r`Son actif est retombé à 0, sa dette est toujours de 58 : $0 - 58 = -58$.`, r`Juste après l'emprunt, elle détient 58 dollars et en doit 58 : valeur nette nulle. Emprunter ne change pas la richesse.`, r`Plus tard, elle a 100 dollars d'actif pour 64 de dette : valeur nette de 36 dollars.`] },
    { id: 'lg7', notion: 'bilan', visuel: JULIA_BILANS, enonce: r`Entre les deux premiers bilans, la valeur nette de Julia passe de 0 à −58 dollars. Qu'est-ce qui l'a fait baisser ?`,
      choix: [r`la consommation des 58 dollars`, r`l'emprunt de 58 dollars`, r`les intérêts de 10 %`], bonne: 0,
      pourquoi: [r`La consommation vide l'actif sans toucher à la dette : c'est elle qui fait baisser la valeur nette.`, r`L'emprunt avait été fait avant le premier bilan, qui affiche une valeur nette nulle : un emprunt ajoute autant à l'actif qu'au passif.`, r`Les intérêts n'apparaissent que plus tard : la dette passe de 58 à 64 dollars dans le troisième bilan.`] },
    { id: 'lg8', notion: 'bilan', visuel: JULIA_BILANS, enonce: r`Dans le troisième bilan, Julia doit 64 dollars pour 58 empruntés à 10 %. Avec le même emprunt de 58 dollars, mais au taux de 78 % (celui de Chambar), quelle serait sa valeur nette plus tard, avant consommation ?`,
      choix: [r`environ −3 dollars : sa dette, environ 103 dollars, dépasse son revenu`, r`36 dollars : le taux ne change pas la valeur nette, seul l'emprunt compte`, r`environ 55 dollars : ses 100 dollars moins environ 45 dollars d'intérêts`], bonne: 0,
      pourquoi: [r`La dette devient $58 \times 1{,}78 \approx 103$ dollars, pour 100 dollars d'actif : $100 - 103 \approx -3$. À 78 %, Julia ne peut d'ailleurs emprunter que 56 dollars au maximum.`, r`Emprunter ne change pas la valeur nette au moment de l'emprunt, mais les intérêts s'ajoutent ensuite au passif : plus le taux est élevé, plus la dette grossit.`, r`Tu as retiré les intérêts mais oublié le principal : elle doit rendre les 58 dollars <b>plus</b> les intérêts.`],
      correction: [[r`La dette plus tard, principal et intérêts.`, r`58 \times 1{,}78 = 58 + 45{,}24 \approx 103`], [r`Valeur nette = actif − passif.`, r`100 - 103 \approx -3`]] },
    { id: 'lg9', notion: 'creation', visuel: BONUS_PRET, enonce: r`Dans ce bilan de la banque Bonus, où se trouve la monnaie que la banque a créée en prêtant 100 dollars à Gino ?`,
      choix: [r`au passif : les 100 dollars ajoutés au compte de Gino, remboursables à vue`, r`à l'actif : le prêt de 100 dollars, puisque c'est lui qui donne à Gino de quoi payer`, r`à l'actif : la base monétaire de 20 dollars, que la banque a augmentée en prêtant`], bonne: 0,
      pourquoi: [r`La banque crédite le compte de Gino : ce dépôt nouveau est de la monnaie bancaire, et c'est un passif pour elle.`, r`Le prêt est la créance de la banque sur Gino. Ce n'est pas un moyen de paiement : Gino paie avec son dépôt, pas avec le prêt.`, r`La base monétaire n'a pas bougé : elle valait déjà 20 dollars avant le prêt. Une banque commerciale ne crée pas de base monétaire.`] },
    { id: 'lg10', notion: 'creation', visuel: BONUS_PRET, enonce: r`D'après ce bilan, qu'est-ce que le prêt de 100 dollars a changé ?`,
      choix: [r`l'actif et le passif ont augmenté de 100 dollars, la base monétaire est restée à 20 dollars`, r`la base monétaire est passée de 20 à 120 dollars, puisque le prêt a créé 100 dollars de monnaie`, r`la valeur nette de la banque a augmenté de 100 dollars, du montant de sa nouvelle créance`], bonne: 0,
      pourquoi: [r`Le prêt entre à l'actif, le dépôt créé entre au passif. La base monétaire, que seule la banque centrale crée, ne change pas.`, r`120 dollars, c'est le total de l'actif ou du passif, pas la base monétaire, qui reste à 20.`, r`Actif et passif augmentent du même montant : la valeur nette ne change pas. La banque ne s'enrichit qu'avec les intérêts.`] },
    { id: 'lg11', notion: 'creation', visuel: PART_BASE_FIGEE, enonce: r`Que montre ce graphique sur la composition de la monnaie au sens large avant la crise financière ?`,
      choix: [r`l'essentiel de la monnaie est de la monnaie bancaire, créée par les prêts des banques commerciales`, r`l'essentiel de la monnaie est fait de billets et de pièces émis par la banque centrale`, r`la base monétaire pèse environ la moitié de la monnaie au sens large`], bonne: 0,
      pourquoi: [r`La base monétaire ne pèse que 3 à 10 % selon le pays : 90 % ou plus de la monnaie est de la monnaie bancaire.`, r`C'est l'inverse : les barres montrent que billets, pièces et réserves ne sont qu'une petite part.`, r`Aucune barre ne dépasse 10 % : on est loin de la moitié.`] },
    { id: 'lg12', notion: 'gestion', visuel: perte([4]), enonce: r`Le graphique donne la valeur nette d'une banque qui a 100 d'actif, selon la perte subie sur cet actif. À partir de quelle perte devient-elle insolvable ?`,
      choix: [r`au-delà de 4 % de perte`, r`au-delà de 25 % de perte`, r`au-delà de 96 % de perte`], bonne: 0,
      pourquoi: [r`La droite coupe l'axe horizontal à 4 : au-delà, la valeur nette est négative, l'actif vaut moins que le passif.`, r`25 est le ratio de levier ($100 / 4$), pas la perte qui efface les capitaux propres.`, r`96 est le passif. La banque n'a pas besoin de perdre presque tout : 4 % suffisent à effacer ses capitaux propres.`] },
    { id: 'lg13', notion: 'gestion', visuel: perte([4]), enonce: r`Sur ce graphique, la valeur nette vaut 4 quand la perte est nulle. Quel est le ratio de levier de cette banque ?`,
      choix: [r`25`, r`4`, r`0,04`], bonne: 0,
      pourquoi: [r`Ratio de levier = actifs / capitaux propres = $100 / 4 = 25$.`, r`4, ce sont les capitaux propres. Le levier les compare à l'actif.`, r`Tu as inversé la fraction : $4 / 100 = 0{,}04$. Le levier met l'actif au numérateur.`] },
    { id: 'lg14', notion: 'gestion', visuel: perte([4, 8]), enonce: r`Deux banques ont 100 d'actif. La banque A a 4 de capitaux propres, la banque B en a 8. Que se passe-t-il après une perte de 6 % sur l'actif ?`,
      choix: [r`A devient insolvable, B reste solvable`, r`les deux restent solvables, puisque 6 % est une petite perte`, r`les deux deviennent insolvables`], bonne: 0,
      pourquoi: [r`Pour une perte de 6, la droite de A est sous zéro ($4 - 6 = -2$), celle de B au-dessus ($8 - 6 = 2$). Moins de levier, plus de résistance.`, r`Pour A, la droite est déjà sous l'axe à 6 % : sa valeur nette est négative.`, r`B a 8 de capitaux propres : une perte de 6 ne les efface pas.`] },
    { id: 'lg15', notion: 'gestion', visuel: BARCLAYS, enonce: r`D'après le bilan de Barclays en 2006, les capitaux propres représentent environ quelle part de l'actif ?`,
      choix: [r`3 %`, r`36 %`, r`97 %`], bonne: 0,
      pourquoi: [r`$27\,390 / 996\,787 \approx 0{,}027$, soit environ 3 %.`, r`36,4 est le ratio de levier, l'inverse de cette part. Ce n'est pas un pourcentage de l'actif.`, r`97 %, c'est la part financée par des dettes ($969\,397 / 996\,787$).`] },
    { id: 'lg16', notion: 'gestion', visuel: BARCLAYS, enonce: r`Que se serait-il passé si la valeur de l'actif de Barclays avait baissé de 5 % en 2006 ?`,
      choix: [r`la banque serait devenue insolvable`, r`ses capitaux propres auraient baissé de 5 % seulement`, r`rien, car ses dettes auraient baissé aussi`], bonne: 0,
      pourquoi: [r`5 % de 996 787, c'est environ 49 800 millions, plus que les 27 390 de capitaux propres : la valeur nette devient négative.`, r`Toute la perte tombe sur les capitaux propres, qui ne pèsent que 3 % de l'actif : ils sont entièrement effacés.`, r`Les dettes ne baissent pas quand l'actif perd de la valeur : la banque doit toujours ce qu'elle a emprunté.`] },
    { id: 'lg17', notion: 'gestion', visuel: BANQUE_SIMPLE, enonce: r`Dans ce bilan simplifié, quel est le premier poste de l'actif ?`,
      choix: [r`les prêts aux ménages et aux entreprises`, r`les dépôts`, r`les liquidités et réserves à la banque centrale`], bonne: 0,
      pourquoi: [r`55 % de l'actif : prêter est le cœur du métier de la banque.`, r`Les dépôts sont au passif (50 %) : la banque les doit à ses clients.`, r`Elles ne pèsent que 2 % : la banque garde très peu de liquide.`] },
    { id: 'lg18', notion: 'risques', visuel: BANQUE_SIMPLE, enonce: r`Les liquidités et réserves ne pèsent que 2 % de l'actif, alors que les dépôts en pèsent 50 %. À quel risque cela expose-t-il la banque ?`,
      choix: [r`au risque de liquidité, en cas de ruée bancaire`, r`au risque de défaut de ses emprunteurs`, r`à aucun risque, puisque l'actif dépasse le passif`], bonne: 0,
      pourquoi: [r`Les dépôts sont retirables à tout moment, mais la banque n'a que 2 de liquide pour 50 de dépôts : si les déposants viennent tous ensemble, elle ne peut pas payer.`, r`Le risque de défaut dépend de la qualité des prêts, pas de la part de liquide détenue.`, r`Une banque solvable peut quand même manquer de liquide : être solvable et être liquide, ce n'est pas pareil.`] },
    { id: 'lg19', notion: 'taux', visuel: margeFixe(2.5), enonce: r`D'après les repères, quelle était la marge des banques brésiliennes en 2014 ?`,
      choix: [r`21 points`, r`32 points`, r`11 points`], bonne: 0,
      pourquoi: [r`Marge = taux de prêt − taux directeur = $32 - 11 = 21$ points.`, r`32 %, c'est le taux des prêts bancaires, pas l'écart avec le taux directeur.`, r`11 %, c'est le taux directeur de la banque centrale du Brésil.`] },
    { id: 'lg20', notion: 'taux', visuel: margeFixe(2.5), enonce: r`Sur ce graphique, la droite pleine est au-dessus de la droite en pointillé. Qu'est-ce que cela signifie ?`,
      choix: [r`les banques commerciales prêtent aux ménages et aux entreprises plus cher que le taux directeur`, r`la banque centrale prête aux banques plus cher qu'elles ne prêtent aux ménages`, r`le taux directeur est fixé par les banques commerciales`], bonne: 0,
      pourquoi: [r`Le taux de prêt bancaire est le taux directeur plus une marge : c'est ainsi que les banques font des bénéfices.`, r`C'est l'inverse : la banque centrale prête au taux directeur, plus bas que le taux des prêts bancaires.`, r`Le taux directeur est fixé par la banque centrale. Les banques commerciales fixent seulement leur propre taux de prêt.`] },
    { id: 'lg21', notion: 'taux', visuel: margeFixe(2.5), enonce: r`La banque centrale relève son taux directeur de 0,5 % à 3 % et la marge reste de 2,5 points. D'après le graphique, le taux des prêts bancaires passe à :`,
      choix: [r`5,5 %`, r`3 %`, r`3,5 %`], bonne: 0,
      pourquoi: [r`Sur la droite pleine, à 3 % de taux directeur : $3 + 2{,}5 = 5{,}5\,\%$. Le taux des prêts suit le taux directeur.`, r`3 %, c'est le nouveau taux directeur. Les banques y ajoutent leur marge.`, r`Tu as ajouté 0,5 au lieu de la marge de 2,5 points.`] },
    { id: 'lg22', notion: 'taux', visuel: marcheFixe(), enonce: r`Sur ce graphique du marché de la monnaie de base, les banques ont soudain plus de transactions à régler. Que se passe-t-il ?`,
      choix: [r`la demande se déplace vers la droite : les banques empruntent plus de base monétaire, au même taux`, r`le taux d'intérêt monte, car la demande dépasse l'offre, comme sur tout marché`, r`la droite d'offre se déplace vers le haut : la base monétaire devient plus chère pour toutes les banques`], bonne: 0,
      pourquoi: [r`La banque centrale prête toute quantité au taux qu'elle a choisi : la quantité s'ajuste, pas le prix.`, r`Sur ce marché, le taux est une décision de la banque centrale : l'offre horizontale absorbe toute hausse de la demande.`, r`L'offre ne bouge que si la banque centrale change son taux directeur. Les transactions des banques déplacent la demande.`] },
    { id: 'lg23', notion: 'taux', visuel: marcheFixe(), enonce: r`Pourquoi l'offre de base monétaire est-elle une droite horizontale sur ce graphique ?`,
      choix: [r`parce que la banque centrale prête toute quantité demandée au taux qu'elle a choisi`, r`parce que la quantité de base monétaire est fixée une fois pour toutes par la loi`, r`parce que les banques commerciales se prêtent toujours au même taux, quelle que soit la politique monétaire`], bonne: 0,
      pourquoi: [r`Elle fixe le prix (le taux directeur), pas la quantité : à ce prix, l'offre est illimitée.`, r`Une quantité fixe donnerait une offre verticale. Ici, c'est le taux qui est fixé.`, r`Le taux du marché monétaire suit le taux directeur, qui change quand la banque centrale le décide.`] },
    { id: 'lg24', notion: 'taux', visuel: marcheFixe(), enonce: r`La banque centrale veut rendre le crédit plus cher. Sur ce graphique, que fait-elle ?`,
      choix: [r`elle relève son taux directeur : la droite d'offre monte, les banques empruntent moins de base monétaire`, r`elle déplace la demande des banques vers la droite, ce qui fait monter le prix de la base monétaire`, r`elle rend la droite d'offre verticale, en limitant la quantité de base monétaire qu'elle prête`], bonne: 0,
      pourquoi: [r`Emprunter de la base monétaire coûte plus cher ; les banques répercutent la hausse sur leurs taux de prêt.`, r`La demande vient des banques commerciales et de leurs transactions : la banque centrale ne la contrôle pas.`, r`La banque centrale fixe un prix, pas une quantité : son offre reste horizontale, à un niveau plus élevé.`] },
    { id: 'lg25', notion: 'richesse', visuel: BAIGNOIRE, enonce: r`Au départ, le niveau d'eau est stable : revenu brut de 100, dépréciation de 10, consommation de 90. Le revenu brut passe à 120 ; le ménage consomme alors 105, la dépréciation restant de 10. Par période, le niveau d'eau :`,
      choix: [r`monte de 5 : c'est l'épargne`, r`monte de 15 : le revenu dépasse la consommation de 15`, r`monte de 20 : c'est la hausse du revenu`], bonne: 0,
      pourquoi: [r`Revenu net : $120 - 10 = 110$. Épargne : $110 - 105 = 5$. Le stock de richesse augmente de 5 par période.`, r`Tu as oublié l'évaporation : la dépréciation (10) sort aussi de la baignoire.`, r`Une partie de la hausse du revenu est consommée (15 de plus) : seul le revenu net non consommé fait monter le niveau.`],
      correction: [[r`Revenu net : revenu brut moins dépréciation.`, r`120 - 10 = 110`], [r`Épargne : revenu net moins consommation.`, r`110 - 105 = 5`]] },
    { id: 'lg26', notion: 'richesse', visuel: BAIGNOIRE, enonce: r`Dans la baignoire, la consommation plus la dépréciation égalent exactement le revenu brut. La richesse :`,
      choix: [r`reste constante : on consomme exactement le revenu net`, r`augmente du montant de la dépréciation`, r`diminue du montant de la consommation`], bonne: 0,
      pourquoi: [r`Revenu net = revenu brut − dépréciation. Consommer le revenu net laisse le niveau d'eau inchangé.`, r`La dépréciation est une sortie : elle ne peut pas faire monter le niveau.`, r`La consommation sort, mais le robinet compense exactement les sorties : le niveau ne bouge pas.`] },
    { id: 'lg27', notion: 'rationnement', visuel: { type: 'schema', forme: 'etapes', titre: 'De la richesse au crédit', items: [
        { nom: 'Peu de richesse', detail: `L'emprunteur a besoin d'un prêt justement parce qu'il n'est pas riche.` },
        { nom: 'Pas assez de capitaux propres ni de collatéral', detail: `Il ne peut pas mettre assez de son propre argent dans le projet, ni offrir un bien en garantie.` },
        { nom: 'Le conflit d\'intérêts reste entier', detail: `Rien n'aligne ses intérêts sur ceux du prêteur.` },
        { nom: 'Conditions défavorables ou refus', detail: `Le prêteur demande un taux plus élevé, ou refuse le prêt.` },
      ] }, enonce: r`Dans un prêt hypothécaire, le logement acheté sert de collatéral. D'après cet enchaînement, à quelle étape ce collatéral agit-il, et avec quel effet ?`,
      choix: [r`à la deuxième : il apporte la garantie qui manquait, ce qui réduit le risque pour le prêteur et le conflit d'intérêts`, r`à la première : le logement rend l'emprunteur plus riche avant même le prêt, ce qui l'éloigne du refus`, r`à la dernière : il oblige le prêteur à accorder le prêt au taux le plus bas, puisque le risque disparaît`], bonne: 0,
      pourquoi: [r`Le collatéral est un bien que le prêteur récupère en cas de non-remboursement : l'emprunteur a quelque chose à perdre, le prêteur est protégé. C'est la réponse du cours au manque de garanties.`, r`Le logement est acheté <b>avec</b> le prêt : il ne rend pas l'emprunteur plus riche avant. Il sert de garantie.`, r`Le collatéral réduit le risque, donc il peut améliorer les conditions, mais rien n'oblige le prêteur : il reste libre de fixer son taux ou de refuser.`] },

    /* ---------- Analyse de graphique, questions ouvertes ---------- */
    { id: 'lo1', notion: 'emprunt', ouverte: true, visuel: frontiereFixe([10, 78]), enonce: r`Décrivez ce qui arrive à la frontière des possibles de Julia quand le taux d'intérêt passe de 10 % à 78 %. Expliquez le mécanisme, puis les conséquences pour Julia et pour son prêteur.`,
      modele: r`Constat : la frontière pivote vers l'intérieur autour de la dotation (0 ; 100). L'emprunt maximal passe d'environ 91 à 56 dollars. Mécanisme : le taux d'intérêt est le prix à payer pour avancer du pouvoir d'achat ; la pente de la frontière vaut $-(1 + r)$, elle passe de −1,1 à −1,78. Chaque dollar consommé maintenant coûte 1,78 dollar plus tard au lieu de 1,10. Conséquences : l'ensemble des possibles de Julia se réduit, elle peut consommer beaucoup moins maintenant. Le prêteur, lui, gagne davantage tant que le prêt est remboursé : conflit d'intérêts entre prêteur et emprunteur.`,
      attendu: [r`Constat : <b>pivot vers l'intérieur</b> autour de la dotation, emprunt maximal de 91 à 56 dollars.`, r`Mécanisme : le taux est un <b>prix</b> ; pente $-(1 + r)$ plus forte.`, r`Conséquence pour Julia : <b>ensemble des possibles réduit</b>.`, r`Conséquence pour le prêteur : gain plus élevé, <b>conflit d'intérêts</b>.`] },
    { id: 'lo2', notion: 'taux', ouverte: true, visuel: margeFixe(2.5), enonce: r`À l'aide du graphique, expliquez pourquoi le taux des prêts bancaires est supérieur au taux directeur. Quelles sont les conséquences d'une hausse du taux directeur pour les ménages et les entreprises ?`,
      modele: r`Constat : la droite du taux de prêt bancaire est au-dessus de celle du taux directeur ; l'écart (la marge) était d'au moins 2,5 points au Royaume-Uni et de 21 points au Brésil en 2014. Mécanisme : la banque centrale fixe le taux directeur, auquel les banques empruntent la base monétaire ; les banques commerciales fixent leur taux de prêt pour maximiser leur profit, en ajoutant une marge qui couvre leurs coûts et le risque de défaut. La banque centrale ne contrôle pas cette marge. Conséquence : quand le taux directeur monte, le coût de financement des banques augmente et le taux des prêts monte dans la même direction ; emprunter coûte plus cher aux ménages et aux entreprises.`,
      attendu: [r`Lecture : la <b>marge</b> (au moins 2,5 points au Royaume-Uni, 21 au Brésil en 2014).`, r`Qui fixe quoi : la banque centrale le <b>taux directeur</b>, les banques le <b>taux de prêt</b>.`, r`La marge couvre les <b>coûts</b> et le <b>risque de défaut</b>, elle fait le bénéfice des banques.`, r`Hausse du taux directeur : le taux des prêts <b>monte aussi</b>, le crédit est plus cher.`] },
    { id: 'lo3', notion: 'gestion', ouverte: true, visuel: perte([4, 8]), enonce: r`Comparez les deux banques du graphique (100 d'actif chacune). Expliquez pourquoi un ratio de levier élevé rend une banque fragile et quelles peuvent en être les conséquences.`,
      modele: r`Constat : la banque A a 4 de capitaux propres (levier de 25), la banque B en a 8 (levier de 12,5). La valeur nette de A s'annule dès 4 % de perte sur l'actif, celle de B à 8 %. Mécanisme : les dettes ne baissent pas quand l'actif perd de la valeur, toute la perte tombe sur les capitaux propres ; plus le levier est élevé, plus la perte qui les efface est petite (1/25 = 4 %). Conséquences : une banque très endettée devient insolvable pour une baisse modeste de ses actifs, comme Barclays en 2006 avec un levier de 36. Une faillite bancaire peut se propager et faire s'effondrer le système financier, d'où l'intervention possible de l'État.`,
      attendu: [r`Lecture : seuils d'insolvabilité de <b>4 %</b> et <b>8 %</b> de perte.`, r`Ratio de levier = actifs / capitaux propres (<b>25</b> contre <b>12,5</b>).`, r`Mécanisme : les dettes ne baissent pas, la perte tombe sur les <b>capitaux propres</b>.`, r`Conséquences : <b>insolvabilité</b>, crise bancaire, intervention de l'État.`] },
    { id: 'lo4', notion: 'taux', ouverte: true, visuel: marcheFixe(), enonce: r`Décrivez ce graphique du marché de la monnaie de base et expliquez comment la banque centrale y fixe le taux d'intérêt à court terme. Que se passe-t-il si les banques ont plus de transactions à régler ?`,
      modele: r`Constat : l'offre de base monétaire est horizontale au niveau du taux directeur ; la demande des banques coupe cette droite au point d'équilibre. Mécanisme : les banques ont besoin de base monétaire pour régler leurs transactions nettes ; elles l'empruntent sur le marché monétaire. La banque centrale annonce qu'elle prêtera toute quantité à son taux : aucune banque n'empruntera plus cher ailleurs, ni ne prêtera moins cher. Elle fixe donc le prix, et la quantité s'ajuste. Conséquence : si les transactions augmentent, la demande se déplace vers la droite, les banques empruntent davantage, mais le taux ne bouge pas tant que la banque centrale ne le change pas.`,
      attendu: [r`Lecture : <b>offre horizontale</b> au taux directeur, demande des banques.`, r`La demande dépend des <b>transactions nettes</b> des banques.`, r`La banque centrale prête <b>toute quantité</b> à son taux : elle fixe le <b>prix</b>.`, r`Plus de transactions : <b>plus de quantité</b>, même taux.`] },
    { id: 'lo5', notion: 'creation', ouverte: true, visuel: PART_BASE_FIGEE, enonce: r`Que montre ce graphique sur la composition de la monnaie ? Expliquez qui crée l'essentiel de la monnaie et comment.`,
      modele: r`Constat : avant la crise financière, la base monétaire (billets, pièces, réserves des banques) ne représentait que 3 à 4 % de la monnaie au sens large au Royaume-Uni, 6 à 8 % en Afrique du Sud et 8 à 10 % en Chine. Mécanisme : monnaie au sens large = base monétaire + monnaie bancaire. Les banques commerciales créent la monnaie bancaire en accordant des prêts : elles créditent le compte de l'emprunteur, ce qui crée un dépôt (un passif pour elles) en face du prêt (un actif). Conséquence : l'essentiel de la monnaie, 90 % ou plus, est créé par les banques commerciales ; la banque centrale, seule à créer la monnaie légale, n'en fournit directement qu'une petite part.`,
      attendu: [r`Lecture : base monétaire = <b>3 à 10 %</b> de la monnaie au sens large selon le pays.`, r`Monnaie au sens large = base monétaire + <b>monnaie bancaire</b>.`, r`Création : un <b>prêt</b> crédite le compte de l'emprunteur (dépôt = passif de la banque).`, r`Conclusion : <b>90 % ou plus</b> de la monnaie est créée par les banques commerciales.`] },
  ],
};
