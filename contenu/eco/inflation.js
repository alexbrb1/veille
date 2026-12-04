// Unité 15 du manuel CORE : inflation, chômage et politique monétaire (séances 14 et 15).
// Source : manuel CORE seul (aucune diapositive fournie pour ce chapitre). Ordre des sections 15.1 à 15.13.
import { fr, nb, tirer, entier, serie, annuelle } from '../../outils.js';
const r = String.raw;

// Nombre avec son signe, pour les lectures de graphiques : +2 / −0,5 / 0.
const signe = (v, d = 1) => (Math.abs(v) < .05 ? '0' : (v > 0 ? '+' : '−') + nb(Math.abs(v), d));
// Pourcentage en texte courant, avec un vrai signe moins : pc(-2) -> « −2 % ».
const pc = v => (v < 0 ? '−' : '') + nb(Math.abs(v)) + ' %';

// Marché du travail stylisé. Emploi N en % de la population active (chômage = 100 − N), salaire réel en indice.
// Courbe des salaires calée sur l'exemple du manuel (section 15.3) : équilibre à 6 % de chômage,
// écart de négociation de +1 % à 3 % de chômage et de −0,5 % quand le chômage est élevé (9 % ici).
const WS = N => 99 + 2 ** ((N - 94) / 3);
const AXE_EMPLOI = 'emploi (% de la population active)';
const marcheTravail = (plus = {}) => ({
  type: 'courbe', x: [89, 99], y: [97, 104], axes: [AXE_EMPLOI, 'salaire réel (indice)'],
  courbes: [
    { f: (N, p) => WS(N) + (p.s || 0), nom: 'courbe des salaires' },
    { f: (N, p) => 100 - (p.m || 0), nom: 'courbe des prix', nomEn: .3 },
  ],
  point: { x: 94, min: 89.5, max: 98.5, pas: .5 },
  ...plus,
});
const verdictEcart = e => (Math.abs(e) < .05 ? 'Les deux salaires coïncident : personne ne veut rien changer, les prix sont stables.'
  : e > 0 ? 'Le salaire demandé dépasse ce que les marges permettent : salaires et prix montent.'
    : 'Le salaire demandé est inférieur à ce que les marges permettent : salaires et prix baissent.');
// Courbe de Phillips de la section 15.3 (pas encore d'anticipations) : inflation = écart de négociation.
const phillipsSimple = (lecture, plus = {}) => ({
  type: 'courbe', x: [89, 99], y: [-2, 3], axes: [AXE_EMPLOI, 'inflation (%)'],
  courbes: [{ f: N => WS(N) - 100, nom: 'courbe de Phillips' }],
  point: { x: 94, min: 89.5, max: 98.5, pas: .5 },
  reperes: [{ x: 94, y: 0, nom: 'A' }, { x: 97, y: 1, nom: 'B', dessus: true }, { x: 91, y: -.5, nom: 'C' }],
  lecture, ...plus,
});
// Courbe de Phillips avec anticipations (sections 15.6 et suivantes), calée sur l'exemple du manuel :
// à 3 % de chômage l'écart de négociation vaut 2 %. inflation = anticipée + choc + écart.
const ECART = N => 2 * (N - 94) / 3;
const PC = (N, pe, choc = 0) => pe + choc + ECART(N);

// Désinflation : le taux baisse d'un point par an, le niveau des prix monte toujours.
const TAUX_DESINF = [0, 6, 5, 4, 3, 2, 1, 0];
const PRIX_DESINF = TAUX_DESINF.reduce((t, x, k) => (k ? [...t, t[k - 1] * (1 + x / 100)] : [100]), []);

const phillipsAnticipations = (plus = {}) => ({
  type: 'courbe', x: [89, 99], y: [-4, 16], axes: [AXE_EMPLOI, 'inflation (%)'],
  courbes: [{ f: (N, p) => PC(N, p.pe), nom: 'courbe de Phillips' }],
  params: [{ id: 'pe', nom: 'inflation anticipée', min: 0, max: 9, pas: 1, val: 3, unite: ' %' }],
  point: { x: 94, min: 89.5, max: 98.5, pas: .5 },
  reperes: p => [{ x: 94, y: p.pe, nom: 'équilibre' }],
  lecture: ({ x, y, p }) => {
    const e = ECART(x);
    return r`Chômage ${nb(100 - x, 1)} % : ${nb(p.pe)} % (anticipée) ${e < 0 ? '−' : '+'} ${nb(Math.abs(e), 1)} % (écart) = ${nb(y, 1)} % d'inflation<small>${Math.abs(e) < .05 ? "Équilibre du marché du travail : l'inflation reste égale à l'inflation anticipée." : e > 0 ? "L'inflation dépasse l'inflation anticipée : les anticipations monteront l'an prochain." : "L'inflation est sous l'inflation anticipée : les anticipations baisseront l'an prochain."}</small>`;
  },
  ...plus,
});
// Spirale : l'inflation anticipée est l'inflation de l'année précédente, l'écart de négociation reste constant.
const spirale = (depart, param) => ({
  type: 'suite', n: [0, 6], y: [-10, 18], choisi: 1, params: [param],
  u: (n, p) => depart + p.e * n,
  lecture: ({ n, u, p }) => (n === 0 ? r`Année 0 : inflation de ${nb(depart)} %, égale à l'inflation anticipée<small>Point de départ, avant l'apparition de l'écart de négociation.</small>`
    : r`Année ${n} : ${nb(u - p.e, 1)} % (anticipée) ${p.e < 0 ? '−' : '+'} ${nb(Math.abs(p.e), 1)} % (écart) = ${nb(u, 1)} % d'inflation<small>${p.e > 0 ? "Tant que l'écart reste positif, l'inflation monte chaque année." : p.e < 0 ? "Tant que l'écart reste négatif, l'inflation baisse chaque année." : "Sans écart de négociation, l'inflation reste là où elle est."}</small>`),
});

// Modèle du multiplicateur (unité 14) avec une propension marginale à consommer de 0,6 : multiplicateur 2,5.
// Chiffres fictifs pour l'illustration : investissement I(r) = 28 − 2r.
const INV = t => 28 - 2 * t;
const PROD = p => 2.5 * (p.c + INV(p.r));

/* ---------- Graphiques de données du manuel ----------
   Séries des figures interactives du manuel CORE (core-econ.org, publiées avec Our World in Data), arrondies au dixième.
   Quand une série n'est pas publiée, les valeurs sont relevées sur la figure et la légende le dit. */
// Une droite ou une courbe tracée seulement entre son premier et son dernier point.
const entre = pts => { const f = serie(pts); return x => (x < pts[0][0] - 1e-9 || x > pts.at(-1)[0] + 1e-9 ? NaN : f(x)); };
// [[x, y], ...] à partir d'une année de départ, avec l'année écrite à côté des points choisis.
const parAn = (debut, valeurs, etiquetees = []) => valeurs.map(([x, y], k) => (etiquetees.includes(debut + k) ? [x, y, String(debut + k)] : [x, y]));

// Figure 15.1 : inflation l'année de l'élection (%) et marge de victoire (+) ou de défaite (−) du parti au pouvoir (%), États-Unis.
// Données : Bordo et al. (2001), FRED, US National Archives. 1928 et 1932 (années de déflation) sont omises, comme dans le manuel.
const ELECTIONS = [[3.6, -10.4, '1912'], [7.6, 1.6], [15.8, -13.9, '1920'], [.2, 15.2, '1924'], [1, 12.5], [1, 5, '1940'], [1.7, 3.7], [7.8, 2.4, '1948'],
  [2.3, -5.4], [1.5, 7.8], [1.5, -.1], [1.3, 11.3], [4.3, -.4], [3.3, 11.8], [5.7, -1.1, '1976'], [13.5, -5.3, '1980'], [4.3, 9.2], [4.1, 3.9],
  [3, -3.5], [2.9, 4.7], [3.4, .3], [2.7, 1.4], [3.8, -3.8], [2.1, 1.9]];
const SOURCE_ELECTIONS = r`D'après CORE L'Économie, figure 15.1 ; données : Bordo et al. (2001), FRED, US National Archives`;
const elections = (plus = {}) => ({
  type: 'courbe', titre: "Inflation et victoire à l'élection présidentielle aux États-Unis (1912-2012)", x: [0, 17], y: [-16, 19], axes: ['inflation (%)', 'marge du parti au pouvoir (%)'],
  nuages: [{ pts: ELECTIONS, nom: 'une élection' }],
  courbes: [{ f: x => 6.7 - 1.14 * x, nom: 'droite de meilleur ajustement', nomEn: .72, nomDessous: true }],
  lecture: () => r`Chaque point est une élection : l'inflation de l'année (en abscisse), l'écart de voix du parti au pouvoir (en ordonnée)<small>${SOURCE_ELECTIONS}.</small>`,
  ...plus,
});

// Figure 15.3 : la courbe originale de Phillips, Royaume-Uni 1861-1913 : chômage (%), inflation des salaires (%).
// Données : Thomas et Dimsdale (2017), « A Millennium of UK Data », Banque d'Angleterre. La courbe ajustée est relevée sur la figure.
const PHILLIPS_1861 = parAn(1861, [[3.4, 0], [5.6, 1.5], [4.3, 1.4], [1.7, 4.3], [1.6, 2.7], [2.4, 2.7], [5.9, -1.3], [6.3, -1.3], [5.5, 0], [4.4, 2.7],
  [3.6, 3.9], [2.7, 6.3], [2.8, 4.7], [3.3, 1.1], [4, -2.2], [4.8, -1.1], [6.6, -1.1], [7.9, -2.3], [9.1, -2.4], [6.6, 0], [5.7, .4], [5, 1.1], [4.9, .7],
  [6.3, -.4], [8, -.9], [7.9, -.7], [7.1, .5], [5.8, 1.5], [4.3, 2.1], [4, 3.5], [4.9, 1.4], [6.1, .5], [7.3, -.2], [7, .7], [7.3, .1], [6.1, 1.3],
  [5.9, 1.7], [4.9, 2], [4.3, 1.7], [4.3, 3.2], [5.7, 1.1], [6, .1], [6.5, .4], [8, .1], [7.5, .6], [6, 1.3], [5.1, 2.2], [8.2, .7], [8.7, .1],
  [6.7, .9], [5.5, 1.6], [4.6, 2.2], [4.2, 3.2]], [1872, 1879]);
const AJUSTEE_1861 = entre([[1.6, 4.55], [2.1, 3.65], [2.6, 2.95], [3, 2.5], [3.65, 1.85], [4.2, 1.4], [5, .85], [6, .25], [7, -.25], [8, -.65], [9.1, -1.1]]);
const SOURCE_1861 = r`D'après CORE L'Économie, figure 15.3 ; données : Thomas et Dimsdale (2017), Banque d'Angleterre`;
const phillips1861 = (plus = {}) => ({
  type: 'courbe', titre: 'La courbe originale de Phillips (Royaume-Uni, 1861-1913)', x: [0, 10], y: [-3, 8], axes: ['chômage (%)', 'inflation des salaires (%)'],
  nuages: [{ pts: PHILLIPS_1861, nom: 'une année' }],
  courbes: [{ f: AJUSTEE_1861, nom: 'courbe ajustée', nomEn: .5 }],
  lecture: () => r`Un point par année, de 1861 à 1913 : le chômage en abscisse, la hausse des salaires nominaux en ordonnée<small>${SOURCE_1861}. Courbe ajustée relevée sur la figure.</small>`,
  ...plus,
});

// Figure 15.6 : courbes de Phillips aux États-Unis, 1960-2014 : chômage (%), inflation des prix à la consommation (%), moyennes annuelles.
// Données : FRED (Réserve fédérale de Saint-Louis). Les trois courbes sont relevées sur la figure du manuel.
const US_PHILLIPS = parAn(1960, [[5.5, 1.5], [6.7, 1.1], [5.6, 1.2], [5.6, 1.3], [5.2, 1.3], [4.5, 1.6], [3.8, 3], [3.8, 2.8], [3.6, 4.2], [3.5, 5.4],
  [5, 5.9], [6, 4.2], [5.6, 3.3], [4.9, 6.3], [5.6, 11], [8.5, 9.1], [7.7, 5.8], [7.1, 6.5], [6.1, 7.6], [5.9, 11.3], [7.2, 13.5], [7.6, 10.4],
  [9.7, 6.2], [9.6, 3.2], [7.5, 4.4], [7.2, 3.5], [7, 1.9], [6.2, 3.6], [5.5, 4.1], [5.3, 4.8], [5.6, 5.4], [6.9, 4.2], [7.5, 3], [6.9, 3],
  [6.1, 2.6], [5.6, 2.8], [5.4, 2.9], [4.9, 2.3], [4.5, 1.5], [4.2, 2.2], [4, 3.4], [4.7, 2.8], [5.8, 1.6], [6, 2.3], [5.5, 2.7], [5.1, 3.4],
  [4.6, 3.2], [4.6, 2.9], [5.8, 3.8], [9.3, -.3], [9.6, 1.6], [8.9, 3.1], [8.1, 2.1], [7.4, 1.5], [6.2, 1.6]], [1975, 1980, 1981, 1982, 1983, 2009]);
const SOURCE_US = r`D'après CORE L'Économie, figure 15.6 ; données : FRED (Réserve fédérale de Saint-Louis)`;
const phillipsUS = (plus = {}) => ({
  type: 'courbe', titre: 'Courbes de Phillips aux États-Unis (1960-2014)', x: [3, 10.5], y: [-1, 14], axes: ['chômage (%)', 'inflation (%)'],
  nuages: [{ pts: US_PHILLIPS.slice(0, 10), nom: 'années 1960' }, { pts: US_PHILLIPS.slice(10), nom: '1970 à 2014' }],
  courbes: [
    { f: entre([[3.45, 4.05], [4.2, 3], [5.2, 1.9], [6.75, .3]]), nom: 'CP années 1960', nomEn: .42, nomDessous: true },
    { f: entre([[5.6, 10.1], [7, 8.5], [8.6, 6.8]]), nom: 'CP fin des années 1970', nomEn: .74 },
    { f: entre([[4.3, 3.05], [7, 2.1], [9.7, 1.5]]), nom: 'CP fin 1990-2010', nomEn: .66 },
  ],
  lecture: () => r`Un point par année : le chômage en abscisse, l'inflation en ordonnée. Les traits sont les courbes de Phillips ajustées par le manuel<small>${SOURCE_US}. Courbes relevées sur la figure.</small>`,
  ...plus,
});

// Figure 15.13 : inflation et chômage au Royaume-Uni. 1950-1984 : une partie des points, relevés sur la figure (à un demi-point près) ;
// 1989-2014 : série publiée avec le manuel (Office for National Statistics).
const UK_AVANT = [[1.6, 4.9, '1950'], [1.3, 5.2], [1.3, 9.2], [2.2, 10.8], [1.5, 2.4], [1.7, 1], [2.3, .8], [1.8, 3.6], [2.1, 4.2], [2.5, 5.2], [2.6, 6.6], [3.7, 9.5, '1973'], [3.7, 15.8, '1974'], [4.5, 22.8, '1975'], [5.4, 15.8], [5.6, 15], [5.5, 7.6],
  [5.4, 11.6, '1979'], [6.8, 15.2, '1980'], [9.6, 11.9, '1981'], [10.7, 8.2], [11.4, 5], [11.8, 4.4]];
const UK_APRES = parAn(1989, [[7.2, 5.7], [7.1, 8], [8.9, 7.5], [9.9, 4.6], [10.4, 2.6], [9.5, 2.2], [8.6, 2.7], [8.1, 2.9], [6.9, 2.2], [6.2, 1.8],
  [6, 1.7], [5.4, 1.2], [5.1, 1.6], [5.2, 1.5], [5, 1.4], [4.8, 1.4], [4.8, 2.1], [5.4, 2.5], [5.3, 2.4], [5.7, 3.5], [7.6, 2], [7.9, 2.5],
  [8.1, 3.8], [8, 2.6], [7.6, 2.3], [6.2, 1.5]], [1991, 2008]);
const SOURCE_UK = r`D'après CORE L'Économie, figure 15.13 ; données : Office for National Statistics, Thomas et Dimsdale (2017)`;
const phillipsUK = (plus = {}) => ({
  type: 'courbe', titre: 'Inflation et chômage au Royaume-Uni (1950-2014)', x: [0, 13], y: [0, 25], axes: ['chômage (%)', 'inflation (%)'],
  nuages: [{ pts: UK_AVANT, nom: '1950-1984' }, { pts: UK_APRES, nom: '1989-2014' }],
  lecture: () => r`Un point par année représentée : le chômage en abscisse, l'inflation en ordonnée<small>${SOURCE_UK}. 1950-1984 : une partie des années, relevées sur la figure à un demi-point près.</small>`,
  ...plus,
});

// Questions 15.1 et 15.2 du manuel : inflation (déflateur du PIB) et taux d'intérêt nominal par période de cinq ans. Données : Banque mondiale.
const PERIODES = ['1996-2000', '2001-2005', '2006-2010', '2011-2015'];
const etiPeriode = x => (Math.abs(x - Math.round(x)) < 1e-6 && PERIODES[Math.round(x)]) || '';
const parPeriode = v => serie(v.map((y, k) => [k, y]));
const JAPON_I = [1.5, 1.4, 1.3, 1.2], JAPON_PI = [-1.9, -.9, -.5, 1.6], JAPON_R = JAPON_I.map((i, k) => +(i - JAPON_PI[k]).toFixed(1));
const INFL_PAYS = { Japon: JAPON_PI, 'Royaume-Uni': [2.1, 1.7, 1.8, 1.8], Chine: [8.1, 2.4, 2.1, .8] };
const SOURCE_BM = r`D'après CORE L'Économie, questions 15.1 et 15.2 ; données : Banque mondiale (déflateur du PIB)`;
const japonTaux = (plus = {}) => ({
  type: 'courbe', titre: 'Japon : taux nominal, inflation et taux réel (1996-2015)', x: [-.3, 3.3], y: [-3, 4], etiX: etiPeriode, axes: ['', 'en %'],
  courbes: [{ f: parPeriode(JAPON_R), nom: 'taux réel', nomEn: .5 }, { f: parPeriode(JAPON_I), nom: 'taux nominal', nomEn: .55, pointille: true }, { f: parPeriode(JAPON_PI), nom: 'inflation', nomEn: .55, nomDessous: true }],
  lecture: () => r`Moyennes par période de cinq ans<small>${SOURCE_BM}. Taux réel calculé par l'équation de Fisher.</small>`,
  ...plus,
});
const inflationPays = (plus = {}) => ({
  type: 'courbe', titre: "Taux d'inflation : Japon, Royaume-Uni, Chine (1996-2015)", x: [-.3, 3.3], y: [-3, 9], etiX: etiPeriode, axes: ['', 'inflation (%)'],
  courbes: [{ f: parPeriode(INFL_PAYS.Chine), nom: 'Chine', nomEn: .2 }, { f: parPeriode(INFL_PAYS['Royaume-Uni']), nom: 'Royaume-Uni', nomEn: .97, pointille: true }, { f: parPeriode(JAPON_PI), nom: 'Japon', nomEn: .7, nomDessous: true }],
  lecture: () => r`Taux d'inflation moyen par période de cinq ans<small>${SOURCE_BM}.</small>`,
  ...plus,
});

// Figure 15.17 : les États-Unis après l'éclatement de la bulle technologique (tableau du manuel, moyennes annuelles).
const US01 = { pib: [4.1, .9, 1.8, 2.8], fed: [6.24, 3.89, 1.67, 1.13], chomage: [4, 4.47, 5.8, 6], inflation: [3.4, 2.8, 1.6, 2.3] };
const SOURCE_US01 = r`D'après CORE L'Économie, figure 15.17 (tableau du manuel)`;
const policyMix = (plus = {}) => ({
  type: 'courbe', titre: "États-Unis, 2000-2003 : taux de la Fed, chômage et inflation", x: [1999.8, 2003.2], y: [0, 7], etiX: x => (Math.abs(x - Math.round(x)) < 1e-6 ? String(Math.round(x)) : ''), axes: ['', 'en %'],
  courbes: [{ f: annuelle(2000, US01.fed), nom: 'taux de la Fed', nomEn: .3 }, { f: annuelle(2000, US01.chomage), nom: 'chômage', nomEn: .97, nomDessous: true }, { f: annuelle(2000, US01.inflation), nom: 'inflation', nomEn: .97, pointille: true, nomDessous: true }],
  lecture: () => r`Moyennes annuelles<small>${SOURCE_US01}.</small>`,
  ...plus,
});

// Figure 15.20 : indice d'indépendance de la banque centrale (milieu des années 1980) et inflation moyenne 1962-1990 (%), pays de l'OCDE.
// Données : OCDE (inflation), Grilli et al. (1991) (indépendance). Droite des moindres carrés calculée sur ces 16 points.
const INDEPENDANCE = [[3, 13.9, 'Portugal'], [4, 12.4, 'Grèce'], [5, 10.6, 'Espagne'], [5, 9.5, 'Italie'], [3, 9.3, 'N.-Z.'], [6, 8.1, 'Royaume-Uni'],
  [9, 7.2, 'Australie'], [7, 6.8, 'France'], [11, 5.7, 'Can.'], [6, 5.6, 'Japon'], [12, 5.3, 'É.-U.'], [7, 5.1, 'Belgique'], [10, 4.7, 'P.-B.'],
  [9, 4.5, 'Aut.'], [12, 4, 'Suisse'], [13, 3.5, 'All.']];
const SOURCE_INDEP = r`D'après CORE L'Économie, figure 15.20 ; données : OCDE, Grilli et al. (1991)`;
const independance = (plus = {}) => ({
  type: 'courbe', titre: 'Inflation et indépendance des banques centrales (pays de l\'OCDE)', x: [0, 15], y: [0, 16], axes: ["indice d'indépendance (milieu des années 1980)", 'inflation moyenne 1962-1990 (%)'],
  nuages: [{ pts: INDEPENDANCE }],
  courbes: [{ f: entre([[2.5, 13.3 - .79 * 2.5], [13.5, 13.3 - .79 * 13.5]]), nom: 'droite de meilleur ajustement', nomEn: .88, nomDessous: true }],
  lecture: () => r`Un point par pays : l'indépendance de sa banque centrale en abscisse, son inflation moyenne en ordonnée<small>N.-Z. : Nouvelle-Zélande ; Aut. : Autriche ; Can. : Canada ; É.-U. : États-Unis ; P.-B. : Pays-Bas ; All. : Allemagne. ${SOURCE_INDEP}.</small>`,
  ...plus,
});

// Prix d'une obligation à 10 ans (coupon de 2 € par an, 100 € remboursés à l'échéance) selon le taux d'intérêt du marché.
// Exemple chiffré d'illustration (formule d'actualisation), pas une série de données.
const prixObligation = i => { const a = 1 + i / 100; let s = 100 / a ** 10; for (let t = 1; t <= 10; t++) s += 2 / a ** t; return s; };
const obligation = (plus = {}) => ({
  type: 'courbe', titre: "Le prix d'une obligation et le taux d'intérêt", x: [0, 6], y: [60, 125], axes: ["taux d'intérêt du marché (%)", 'prix (€)'],
  courbes: [{ f: prixObligation, nom: "prix de l'obligation", nomEn: .9 }],
  reperes: [{ x: 2, y: 100, nom: 'prix = 100 € quand le taux = le coupon (2 %)', dessus: true }],
  point: { x: 3, min: 0, max: 6, pas: .25 },
  lecture: ({ x, y }) => r`Taux du marché ${nb(x, 2)} % : l'obligation (2 € par an, 100 € dans 10 ans) vaut ${nb(y, 1)} €<small>${x > 2.01 ? "Le taux du marché dépasse le coupon : il faut baisser le prix pour que l'obligation rapporte autant que les autres placements." : x < 1.99 ? "Le taux du marché est sous le coupon : l'obligation rapporte plus que les autres placements, son prix monte." : 'Taux du marché égal au coupon : le prix vaut la valeur remboursée.'} Exemple chiffré d'illustration.</small>`,
  ...plus,
});

/* ---------- Graphiques des questions d'interprétation (versions figées : rien à régler, aucune valeur affichée) ---------- */
const PHILLIPS_FIGEE = phillipsSimple(() => r`Courbe de Phillips du modèle, sans inflation anticipée<small>L'emploi est en abscisse : à droite, le chômage est plus faible.</small>`, { point: undefined });
const ANTICIPATIONS_FIGEE = {
  type: 'courbe', titre: "Écart de négociation, anticipations d'inflation et courbe de Phillips", x: [89, 99], y: [-4, 16], axes: [AXE_EMPLOI, 'inflation (%)'],
  courbes: [{ f: N => PC(N, 5), nom: 'inflation anticipée 5 %', nomEn: .62 }, { f: N => PC(N, 3), nom: 'inflation anticipée 3 %', pointille: true, nomEn: .4, nomDessous: true }],
  reperes: [{ x: 94, y: 3, nom: 'A' }, { x: 97, y: 5, nom: 'B' }, { x: 97, y: 7, nom: 'C', dessus: true }],
  lecture: () => r`A : chômage de 6 %. B et C : chômage de 3 %<small>Modèle du manuel (figure 15.9) : écart de négociation de 2 % à 3 % de chômage.</small>`,
};
const PLANCHER_FIGE = {
  type: 'courbe', titre: 'Le plancher zéro et le taux réel', x: [0, 6], y: [-5, 6], axes: ['taux nominal i (%)', 'taux réel r (%)'],
  courbes: [{ f: i => i - 2, nom: 'inflation anticipée 2 %', nomEn: .9 }, { f: i => i + 1, nom: 'déflation anticipée de 1 %', pointille: true, nomEn: .75 }],
  lecture: () => r`Taux réel = taux nominal − inflation anticipée<small>Le taux nominal ne peut pas descendre sous zéro.</small>`,
};
const OBLIGATION_FIGEE = obligation({ point: undefined, lecture: () => r`Obligation à 10 ans : 2 € par an, 100 € remboursés à l'échéance<small>Exemple chiffré d'illustration.</small>` });

export default {
  id: 'inflation',
  nom: 'Inflation et politique monétaire',
  quoi: "D'où vient l'inflation, la courbe de Phillips, et le rôle de la banque centrale.",
  figure: 'cible',
  notions: [
    /* ------------------------------------------------------------------ */
    {
      id: 'probleme', nom: "L'inflation et ses coûts",
      etapes: [
        { titre: 'Peu de chômage et peu d\'inflation : peut-on avoir les deux ?',
          texte: r`<p class="note">Ce chapitre est rédigé d'après le manuel CORE seul (unité 15), faute de diapositives pour les séances 14 et 15. Le prof a pu mettre l'accent ailleurs : complète avec tes notes de cours.</p>
            <p class="idee">Les électeurs veulent un chômage faible et une inflation faible. En général, on ne peut pas obtenir les deux en même temps : il faut arbitrer.</p>
            <ul><li>En 1992, Bill Clinton fait campagne sur la récession de 1991 (slogan « The economy, stupid! ») et bat le président sortant George H. W. Bush.</li>
            <li>Aux élections présidentielles américaines (1912-2012), le parti au pouvoir gagne avec une marge plus grande quand l'inflation est plus faible.</li>
            <li>En 1972, le ministre allemand Helmut Schmidt promet en meeting un chômage bas avec une inflation faible et stable. Le lendemain, un haut fonctionnaire de son ministère lui dit que c'est faux. Schmidt le sait : il a parlé en homme politique, pas en économiste.</li></ul>
            <div class="regle"><b>L'arbitrage.</b> Quand le chômage baisse, l'inflation tend à monter. Quand l'inflation baisse, le chômage tend à monter. Le prix à payer pour moins de chômage, c'est plus d'inflation (son coût d'opportunité).</div>`,
          visuel: { type: 'schema', forme: 'etapes', titre: 'Le fil du chapitre', items: [
            { nom: r`Ce qu'est l'inflation`, detail: r`Inflation, déflation, désinflation, taux d'intérêt réel, et pourquoi tout cela inquiète.` },
            { nom: r`D'où elle vient`, detail: r`D'un conflit entre salariés et propriétaires d'entreprises sur le partage de la production.` },
            { nom: r`La courbe de Phillips`, detail: r`Moins de chômage va avec plus d'inflation : l'écart de négociation explique pourquoi.` },
            { nom: r`Les anticipations`, detail: r`La courbe de Phillips se déplace : l'arbitrage n'est que temporaire.` },
            { nom: r`Les chocs`, detail: r`Choc de demande ou choc d'offre (pétrole) : les effets sur l'inflation et le chômage diffèrent.` },
            { nom: r`La politique monétaire`, detail: r`Le taux directeur de la banque centrale, ses canaux de transmission, ses limites.` },
            { nom: r`Le ciblage de l'inflation`, detail: r`Des banques centrales indépendantes qui visent un taux d'inflation, souvent 2 %.` },
          ] } },
        { titre: "Lire un nuage de points : l'inflation coûte des voix",
          texte: r`<p class="idee">Premier graphique du manuel (figure 15.1) : chaque point est une élection présidentielle américaine, de 1912 à 2012.</p>
            <ul><li><b>Ce qu'il mesure</b> : en abscisse, l'inflation de l'année de l'élection ; en ordonnée, la marge de victoire (au-dessus de 0) ou de défaite (en dessous) du parti au pouvoir, en points de pourcentage des voix.</li>
            <li><b>La tendance</b> : le nuage descend de gauche à droite. La droite de meilleur ajustement a une pente d'environ −1,1 : en moyenne, un point d'inflation de plus va avec environ 1,1 point de marge en moins.</li>
            <li><b>Les points extrêmes</b> : 1920 (près de 16 % d'inflation, défaite de près de 14 points) et 1980 (13,5 % d'inflation, défaite de plus de 5 points). À l'inverse, 1924 : inflation quasi nulle, victoire de 15 points.</li></ul>
            <div class="piege"><b>Corrélation n'est pas causalité.</b> Le nuage montre une relation statistique assez lâche (R² = 0,36 : beaucoup de points sont loin de la droite). Il ne prouve pas à lui seul que l'inflation fait perdre l'élection : d'autres causes jouent (guerre, récession, candidats). Il montre en revanche que les électeurs sanctionnent souvent l'inflation.</div>
            <p class="note">Graphique : d'après CORE L'Économie, figure 15.1 ; données : Bordo et al. (2001), FRED, US National Archives. Les deux années de déflation (1928 et 1932) sont omises, comme dans le manuel.</p>`,
          visuel: elections() },
        { titre: 'Inflation, déflation, désinflation',
          texte: r`<p class="idee">Trois mots proches, trois situations. Demande-toi toujours ce qui bouge : le <b>niveau</b> des prix ou le <b>taux</b> d'inflation.</p>
            <div class="regle"><ul><li><b>Inflation</b> : hausse du niveau général des prix, mesurée en général sur un an.</li>
            <li><b>Déflation</b> : baisse du niveau général des prix.</li>
            <li><b>Désinflation</b> : baisse du taux d'inflation.</li></ul></div>
            <p>L'image du manuel : le niveau des prix est la <b>distance parcourue</b> par une voiture, le taux d'inflation est sa <b>vitesse</b>.</p>
            <ul><li>Inflation de 2 % par an : la voiture roule à vitesse constante, elle s'éloigne régulièrement.</li>
            <li>Inflation qui passe de 2 à 4 puis 6 % : la voiture accélère.</li>
            <li>Désinflation : la voiture ralentit (60, 40, 20 km/h), mais elle avance encore.</li>
            <li>Inflation nulle : la voiture est à l'arrêt, le niveau des prix ne bouge plus.</li>
            <li>Déflation : le niveau des prix recule.</li></ul>
            <p class="note">Change le taux avec le curseur et fais glisser le point pour lire l'indice des prix année après année.</p>`,
          visuel: { type: 'courbe', x: [0, 10], y: [70, 190], axes: ['années', 'indice des prix'],
            courbes: [{ f: (t, p) => 100 * (1 + p.t / 100) ** t, nom: 'niveau des prix' }],
            params: [{ id: 't', nom: "taux d'inflation annuel", min: -2, max: 6, pas: 1, val: 2, unite: ' %' }],
            point: { x: 5, min: 0, max: 10, pas: 1 },
            lecture: ({ x, y, p }) => r`Après ${nb(x, 0)} an${x > 1 ? 's' : ''} à ${nb(p.t)} % par an : indice des prix ≈ ${nb(y, 1)} (départ : 100)<small>${p.t > 0 ? 'Inflation : le niveau des prix monte chaque année.' : p.t < 0 ? 'Déflation : le niveau des prix baisse chaque année.' : 'Inflation nulle : le niveau des prix ne bouge pas.'}</small>` } },
        { titre: 'Le piège : désinflation ne veut pas dire baisse des prix',
          texte: r`<p class="idee">Pendant une désinflation, les prix continuent de monter. Ils montent seulement de moins en moins vite.</p>
            <p>Exemple fictif : le taux d'inflation perd un point par an, 6 %, 5 %, 4 %… jusqu'à 0 %. Fais glisser le point : l'indice des prix ne redescend jamais.</p>
            <div class="piege"><b>Piège.</b> Deux phrases fausses qui reviennent en QCM :
            <ul><li>« Le taux d'inflation est stable, donc les prix sont stables. » Faux : à 2 % stable, les prix montent de 2 % chaque année.</li>
            <li>« L'inflation baisse, donc les prix baissent. » Faux tant que le taux reste positif. Les prix ne baissent qu'en déflation (taux négatif).</li></ul></div>
            <p>Exemple du manuel : au Japon, l'inflation moyenne est passée de −1,9 % par an (1996-2000) à −0,5 % (2006-2010). Les prix baissent sur toute la période : c'est une déflation. Mais le taux remonte : ce n'est donc pas une désinflation.</p>`,
          visuel: { type: 'suite', n: [0, 7], y: [95, 130], choisi: 3,
            u: n => PRIX_DESINF[n],
            lecture: ({ n, u }) => (n === 0 ? r`Année 0 : indice des prix = 100<small>Point de départ.</small>`
              : r`Année ${n} : inflation de ${TAUX_DESINF[n]} %, indice des prix ≈ ${nb(u, 1)}<small>${TAUX_DESINF[n] > 0 ? 'Le taux baisse (désinflation), le niveau des prix monte encore.' : 'Inflation nulle : le niveau des prix cesse de monter, il ne baisse pas.'}</small>`) } },
        { titre: 'Lire des taux d\'inflation : désinflation ou déflation ?',
          texte: r`<p class="idee">Une courbe de taux d'inflation donne la <b>vitesse</b> des prix, pas leur <b>niveau</b>. Exercice du manuel (question 15.1) : l'inflation moyenne par période de cinq ans.</p>
            <ul><li><b>Chine</b> : 8,1 %, puis 2,4 %, 2,1 % et 0,8 %. La courbe descend mais reste au-dessus de zéro : c'est une <b>désinflation</b>. Les prix chinois montent sur toute la période, de moins en moins vite.</li>
            <li><b>Royaume-Uni</b> : entre 1,7 et 2,1 %. La courbe est presque plate : les prix montent à un rythme <b>stable</b>. Ils ne sont pas stables pour autant.</li>
            <li><b>Japon</b> : −1,9 %, −0,9 %, −0,5 %, puis +1,6 %. Sous zéro jusqu'en 2010 : <b>déflation</b>, les prix baissent. La courbe monte pourtant : la baisse des prix ralentit, ce n'est pas une désinflation. En 2011-2015, elle passe au-dessus de zéro : l'inflation revient.</li></ul>
            <div class="regle">Lire un taux d'inflation : <b>au-dessus de zéro</b>, les prix montent ; <b>sous zéro</b>, ils baissent. Une courbe qui <b>descend</b> en restant positive signale une désinflation, pas une baisse des prix.</div>
            <p class="note">Graphique : d'après CORE L'Économie, question 15.1 ; données : Banque mondiale (déflateur du PIB).</p>`,
          visuel: inflationPays() },
        { titre: 'Taux d\'intérêt nominal et taux d\'intérêt réel',
          texte: r`<p class="idee">L'inflation ronge ce que rapporte un prêt. Pour savoir ce qu'un prêt rapporte vraiment, on retire l'inflation.</p>
            <ul><li><b>Taux d'intérêt nominal</b> : le taux affiché par les banques, non corrigé de l'inflation.</li>
            <li><b>Taux d'intérêt réel</b> : le taux corrigé de l'inflation. Il mesure combien de <b>biens</b> en plus on obtient demain en renonçant à des biens aujourd'hui.</li></ul>
            <div class="regle"><b>Équation de Fisher.</b> $$\text{taux réel} = \text{taux nominal} - \text{inflation}$$ En lettres : $r = i - \pi^{e}$, où $\pi^{e}$ est l'inflation anticipée pour l'année qui vient.</div>`,
          lignes: [
            [r`Julia emprunte 50 dollars à Marco et lui rend 55 dollars un an plus tard.`, r`i = \dfrac{55 - 50}{50} = 10\,\%`],
            [r`Pendant l'année, les prix ont monté de 6 %.`, r`\pi = 6\,\%`],
            [r`Avec ses 55 dollars, Marco n'achète pas 10 % de biens en plus, seulement 4 %.`, r`r = 10 - 6 = 4\,\%`],
          ],
          visuel: { type: 'courbe', x: [-3, 10], y: [-8, 13], axes: ['inflation (%)', 'taux réel (%)'],
            courbes: [{ f: (x, p) => p.i - x, nom: 'taux réel = nominal − inflation', nomEn: .62 }],
            params: [{ id: 'i', nom: 'taux nominal $i$', min: 0, max: 10, pas: .5, val: 10, unite: ' %' }],
            point: { x: 6, pas: .5 },
            lecture: ({ x, y, p }) => r`$r = ${fr(p.i)} - ${x < 0 ? '(' + fr(x) + ')' : fr(x)} = ${fr(y)}\,\%$<small>${x < 0 ? 'Déflation : le taux réel dépasse le taux nominal.' : y < 0 ? "L'inflation dépasse le taux nominal : le prêteur perd du pouvoir d'achat." : 'Le prêteur gagne ' + nb(y) + " % de pouvoir d'achat."}</small>` } },
        { titre: 'Le Japon : un taux nominal stable, un taux réel qui chute',
          texte: r`<p class="idee">Le manuel applique l'équation de Fisher au Japon (question 15.2) : le taux d'intérêt nominal bouge à peine, le taux réel s'effondre.</p>
            <ul><li><b>Ce qu'on lit</b> : le taux nominal (pointillé) glisse de 1,5 % à 1,2 %. L'inflation passe de −1,9 % à +1,6 %.</li>
            <li><b>Ce qu'on calcule</b> : taux réel = taux nominal − inflation. En 1996-2000, $1{,}5 - (-1{,}9) = 3{,}4\,\%$. En 2011-2015, $1{,}2 - 1{,}6 = -0{,}4\,\%$.</li>
            <li><b>Ce que cela signifie</b> : pendant la déflation, un taux nominal bas cachait un taux réel élevé (3,4 %), qui freinait l'investissement et la consommation. Le taux réel ne devient négatif que lorsque l'inflation revient.</li></ul>
            <div class="piege"><b>Piège.</b> Un taux nominal proche de zéro ne veut pas dire un crédit bon marché. En déflation, le taux réel est <b>supérieur</b> au taux nominal. Ce raisonnement (taux nominal, inflation, taux réel) sert directement dans le dossier de l'annale sur la Banque du Japon.</div>
            <p class="note">Fais glisser le point de période en période. Graphique : d'après CORE L'Économie, question 15.2 ; données : Banque mondiale. La correction de cette question dans la version française du manuel écrit « 0,4 % » pour 2011-2015 : c'est une coquille, $1{,}2 - 1{,}6 = -0{,}4\,\%$ (la version anglaise donne bien −0,4 %).</p>`,
          visuel: japonTaux({ point: { x: 0, min: 0, max: 3, pas: 1 },
            lecture: ({ x }) => { const k = Math.round(x); return r`${PERIODES[k]} : taux nominal ${pc(JAPON_I[k])}, inflation ${pc(JAPON_PI[k])}, taux réel ${pc(JAPON_R[k])}<small>Taux réel = taux nominal − inflation. ${SOURCE_BM}.</small>`; } }) },
        { titre: 'Qui gagne, qui perd, et ce que coûte une inflation élevée',
          texte: r`<p>L'inflation redistribue le revenu : elle prend aux créanciers et à ceux dont le revenu est fixé en euros, elle donne aux débiteurs.</p>
            <p>Une inflation très élevée peut réduire à néant la valeur des actifs nominaux, comme au Zimbabwe en 2008-2009.</p>
            <p>Au-delà de cette redistribution, une inflation <b>élevée</b> abîme le fonctionnement de l'économie :</p>
            <ul><li>Elle est aussi <b>volatile</b>, donc difficile à prévoir : l'incertitude gêne les décisions.</li>
            <li>Elle brouille les <b>prix relatifs</b> (le prix d'un bien ou d'un service par rapport à un autre). On ne distingue plus le signal (ce bien est devenu plus rare) du bruit (tout augmente de façon erratique).</li>
            <li>Elle impose des <b>coûts d'étiquetage</b> : les ressources utilisées pour fixer et actualiser les prix.</li></ul>
            <p class="note">Le manuel précise qu'il n'y a aucune preuve qu'une inflation <b>modérée</b> soit mauvaise pour l'économie.</p>`,
          visuel: { type: 'schema', forme: 'colonnes', items: [
            { nom: 'Gagnants', points: [r`Les emprunteurs qui ont une dette nominale`, r`Exemple : un emprunt immobilier à taux nominal fixe`, r`La dette reste la même en euros, mais pèse moins en termes réels`] },
            { nom: 'Perdants', points: [r`Les prêteurs à taux nominal fixe (banques, épargnants)`, r`Ceux dont le revenu est fixé en termes nominaux (retraités)`, r`Ce qu'ils reçoivent achète moins de biens et services`] },
          ] } },
        { titre: 'La déflation est pire, un peu d\'inflation est utile',
          texte: r`<p class="idee">Des prix qui baissent, ce n'est pas une bonne nouvelle. Une déflation durable peut être plus grave que l'inflation.</p>
            <p>Clique sur les étapes du cercle vicieux. Le Japon l'a connu : 12 années de déflation sur les 21 années de 1995 à 2015, avec une croissance faible.</p>
            <div class="regle"><b>Pourquoi viser un peu d'inflation plutôt que zéro ?</b>
            <ul><li>Elle « graisse les rouages » du marché du travail : le salaire réel de ceux dont le secteur décline peut baisser sans qu'on baisse leur salaire nominal. Une petite baisse du salaire réel passe inaperçue, une baisse du salaire nominal jamais.</li>
            <li>Elle laisse plus de marge à la politique monétaire : avec une inflation positive, le taux d'intérêt réel peut descendre plus bas pendant une récession.</li></ul></div>`,
          visuel: { type: 'schema', forme: 'etapes', titre: 'Le cercle vicieux de la déflation', items: [
            { nom: r`Les prix baissent`, detail: r`Les ménages s'attendent à ce que les biens soient moins chers demain.` },
            { nom: r`On reporte ses achats`, detail: r`Surtout les biens chers : réfrigérateur, télévision, voiture.` },
            { nom: r`Les dettes pèsent plus lourd`, detail: r`La déflation augmente le poids réel de la dette, pour la raison même qui fait que l'inflation le réduit. Les ménages endettés consomment moins.` },
            { nom: r`La demande agrégée baisse`, detail: r`Moins de consommation, donc moins d'activité économique.` },
            { nom: r`Les prix baissent encore`, detail: r`Des dépenses plus faibles poussent les prix à la baisse : retour à la première étape, avec une économie qui stagne.` },
          ] } },
        { titre: 'À toi',
          question: { enonce: r`L'inflation d'un pays passe de 6 % à 4 %, puis à 2 %. Pendant ces années, le niveau général des prix :`,
            choix: ['augmente, de moins en moins vite', 'baisse', 'reste stable'], bonne: 0,
            pourquoi: [r`C'est une désinflation : le taux baisse mais reste positif, donc les prix montent encore, moins vite.`,
              r`Tu confonds désinflation et déflation. Les prix ne baissent que si le taux d'inflation devient négatif.`,
              r`Les prix seraient stables avec une inflation de 0 %. À 6, 4 puis 2 %, ils montent chaque année.`] } },
      ],
      formules: [
        { titre: 'Inflation', quand: "Hausse du niveau général des prix dans l'économie, mesurée en général sur un an.", mots: 'inflation prix niveau général définition' },
        { titre: 'Déflation', quand: 'Baisse du niveau général des prix (taux d\'inflation négatif).', mots: 'déflation baisse prix définition japon' },
        { titre: 'Désinflation', quand: "Baisse du taux d'inflation. Les prix montent encore, mais moins vite.", mots: 'désinflation taux baisse définition' },
        { tex: r`r = i - \pi^{e}`, quand: "Équation de Fisher : taux d'intérêt réel = taux nominal moins inflation (anticipée). Exemple : 10 % nominal et 6 % d'inflation donnent 4 % réel.", mots: 'fisher taux intérêt réel nominal inflation anticipée' },
        { titre: "Coûts d'étiquetage", quand: 'Les ressources utilisées pour fixer et actualiser les prix. Ils augmentent quand l\'inflation est élevée.', mots: 'coûts étiquetage menu prix' },
        { titre: "Gagnants et perdants de l'inflation", quand: 'Gagnants : les emprunteurs à dette nominale. Perdants : les prêteurs à taux nominal fixe et les revenus fixés en termes nominaux (retraités).', mots: 'emprunteur prêteur retraité redistribution dette' },
      ],
      cartes: [
        { recto: r`Différence entre déflation et désinflation ?`, verso: r`Déflation : le <b>niveau</b> des prix baisse. Désinflation : le <b>taux</b> d'inflation baisse, les prix montent encore.` },
        { recto: r`Que dit l'équation de Fisher ?`, verso: r`Taux d'intérêt réel = taux nominal − inflation (anticipée) : $r = i - \pi^{e}$.` },
        { recto: r`Qui gagne quand l'inflation est élevée ?`, verso: r`Les emprunteurs à dette nominale : leur dette pèse moins en termes réels.` },
        { recto: r`Qui perd quand l'inflation est élevée ?`, verso: r`Les prêteurs à taux nominal fixe et ceux dont le revenu est fixé en euros (retraités).` },
        { recto: r`Pourquoi la déflation fait-elle baisser la consommation ?`, verso: r`On reporte ses achats (moins chers demain) et le poids réel des dettes augmente.` },
        { recto: r`Deux raisons de préférer un peu d'inflation à zéro ?`, verso: r`Le salaire réel peut s'ajuster sans baisse du salaire nominal, et le taux d'intérêt réel peut descendre plus bas en récession.` },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'conflit', nom: "L'inflation, un conflit de partage",
      etapes: [
        { titre: 'Deux services dans chaque entreprise',
          texte: r`<p class="idee">L'inflation apparaît quand les salariés et les propriétaires d'entreprises réclament, à eux tous, plus que ce que l'économie produit.</p>
            <p>Pour suivre le mécanisme, le manuel imagine deux services dans chaque entreprise :</p>
            <ul><li>le <b>service marketing</b> fixe les <b>prix</b>. Il applique la marge (le taux de marque) qui maximise le profit, compte tenu de la concurrence ;</li>
            <li>le <b>service RH</b> fixe les <b>salaires</b>. Il choisit le salaire le plus bas pour lequel les salariés acceptent de bien travailler, compte tenu du chômage.</li></ul>
            <div class="regle"><b>Salaire réel</b> : ce que le salaire permet d'acheter. $$w = \dfrac{W}{P}$$ $W$ est le salaire nominal (en euros), $P$ le niveau des prix.</div>
            <p>Rappel de l'unité 9, deux courbes dans un graphique emploi / salaire réel :</p>
            <ul><li><b>Courbe des salaires</b> : le salaire réel nécessaire, à chaque niveau d'emploi, pour inciter les salariés à travailler dur. Elle <b>monte</b> avec l'emploi.</li>
            <li><b>Courbe des prix</b> : le salaire réel qui résulte des prix choisis par les entreprises pour maximiser leur profit. Plus la marge est forte, plus elle est <b>basse</b>.</li></ul>` },
        { titre: 'À l\'équilibre, les prix ne bougent pas',
          texte: r`<p class="idee">Au croisement des deux courbes, ce que réclament salariés et propriétaires correspond exactement à la taille du gâteau.</p>
            <p>Au point d'équilibre (ici 6 % de chômage), le salaire réel demandé par les salariés est celui que les marges des entreprises permettent. Salaire réel plus profit par travailleur font exactement la production par travailleur.</p>
            <ul><li>Les RH n'ont aucune raison d'augmenter les salaires.</li>
            <li>Sans hausse des coûts, le marketing garde les mêmes prix.</li></ul>
            <div class="regle">À l'équilibre du marché du travail, le niveau des prix est constant : l'inflation est nulle. C'est l'équilibre de Nash du marché du travail (unité 9) : chacun fait de son mieux étant donné ce que font les autres.</div>
            <p class="note">Fais glisser le point le long de la courbe des salaires. À droite, l'emploi est plus élevé, donc le chômage plus faible.</p>`,
          visuel: marcheTravail({ lecture: ({ x, y }) => r`Chômage ${nb(100 - x, 1)} % · salaire réel demandé ${nb(y, 1)} · salaire réel permis par les marges 100<small>${verdictEcart(y - 100)}</small>` }) },
        { titre: 'Exemple : la concurrence recule',
          texte: r`<p>Le gouvernement adopte une <b>politique protectionniste</b> : des mesures qui limitent les échanges commerciaux, surtout les importations (taxes sur les biens importés, quotas), pour protéger les industries locales de la concurrence extérieure. Les entreprises étrangères accèdent plus difficilement au marché national. Clique sur chaque étape.</p>
            <p>Personne ne cède : les entreprises veulent garder leur marge plus forte, les salariés veulent retrouver leur salaire réel de départ. Les deux revendications sont incompatibles, et c'est le niveau des prix qui monte.</p>`,
          visuel: { type: 'schema', forme: 'etapes', titre: 'Une spirale salaires-prix', items: [
            { nom: r`Moins de concurrence`, detail: r`Les marchés deviennent moins concurrentiels : les entreprises peuvent fixer une marge plus élevée sur leurs coûts.` },
            { nom: r`Les prix montent`, detail: r`Le marketing augmente les prix. Les propriétaires sont satisfaits.` },
            { nom: r`Le salaire réel baisse`, detail: r`Avec le même salaire nominal, on achète moins. Les salariés sont mécontents et perdent leur motivation.` },
            { nom: r`Les salaires nominaux montent`, detail: r`Les RH augmentent le salaire nominal pour rétablir la motivation. Toutes les entreprises font pareil.` },
            { nom: r`Les coûts montent, les prix aussi`, detail: r`La hausse des salaires augmente les coûts. Le marketing applique sa marge sur ces coûts plus élevés : nouvelle hausse des prix, et retour à l'étape 3.` },
          ] } },
        { titre: 'Trois causes d\'inflation',
          texte: r`<p class="idee">Toute hausse du pouvoir de négociation d'un camp peut lancer l'inflation.</p>
            <div class="regle"><ol><li><b>Les propriétaires gagnent du pouvoir face aux consommateurs</b> (moins de concurrence, marge plus élevée) : la courbe des prix se déplace <b>vers le bas</b>. Effet de moyen à long terme.</li>
            <li><b>Les salariés gagnent du pouvoir face aux propriétaires</b> (syndicats plus puissants, assurance chômage plus généreuse) : la courbe des salaires se déplace <b>vers le haut</b>. Effet de moyen à long terme.</li>
            <li><b>L'emploi augmente</b> (phase haute du cycle économique) : on se déplace <b>le long</b> de la courbe des salaires, qui ne bouge pas. Effet de court à moyen terme.</li></ol></div>
            <p class="note">Essaie les trois : les deux curseurs pour les causes 1 et 2, le point à glisser vers la droite pour la cause 3.</p>`,
          visuel: marcheTravail({
            params: [{ id: 'm', nom: 'marge des entreprises (courbe des prix vers le bas)', min: 0, max: 1.5, pas: .5, val: 0 },
              { id: 's', nom: 'pouvoir des salariés (courbe des salaires vers le haut)', min: 0, max: 1.5, pas: .5, val: 0 }],
            lecture: ({ x, y, p }) => r`Chômage ${nb(100 - x, 1)} % · salaire réel demandé ${nb(y, 1)} · salaire réel permis par les marges ${nb(100 - p.m, 1)}<small>${verdictEcart(y - (100 - p.m))}</small>` }) },
        { titre: 'La spirale salaires-prix',
          texte: r`<div class="regle"><b>Spirale salaires-prix</b> : une hausse initiale des salaires est suivie d'une hausse du niveau des prix, elle-même suivie d'une hausse des salaires, et ainsi de suite. Elle peut aussi démarrer par une hausse des prix.</div>
            <p>La spirale continue aussi longtemps que :</p>
            <ul><li>les entreprises sont assez puissantes pour maintenir leurs marges plus élevées ;</li>
            <li>les salariés, au taux de chômage donné, ont assez de pouvoir de négociation pour exiger leur salaire réel.</li></ul>
            <div class="piege"><b>Piège.</b> Une fois le pouvoir de négociation modifié, les courbes ne bougent plus. L'inflation ne vient pas d'un déplacement continu des courbes : elle vient du fait que l'économie <b>n'est plus au croisement</b> des deux courbes.</div>
            <p>Autre point à retenir : dans la spirale, salaires nominaux et prix montent du même pourcentage. Le salaire réel $W/P$ ne progresse donc pas.</p>` },
        { titre: 'Phillips trouve le lien dans les données',
          texte: r`<p class="idee">La troisième cause (plus d'emploi, plus d'inflation) se voit dans les statistiques.</p>
            <p>En 1958, l'économiste Bill Phillips place sur un graphique, pour chaque année de 1861 à 1913 au Royaume-Uni, le taux de chômage et l'inflation annuelle des salaires. Le nuage de points montre que les années de chômage faible sont celles où les salaires montent vite, et inversement.</p>
            <div class="regle"><b>Courbe de Phillips</b> : une relation inverse entre le taux d'inflation et le taux de chômage.</div>
            <p><b>Inflation des salaires</b> : hausse du salaire nominal, mesurée en général sur un an.</p>
            <p><b>Lire le graphique</b> (figure 15.3) : un point par année. Le nuage descend de gauche à droite. Quand le chômage est bas (2,7 % en 1872), les salaires montent vite (plus de 6 %). Quand il est très élevé (9,1 % en 1879), les salaires baissent (−2,4 %). La courbe ajustée résume cette relation inverse.</p>
            <div class="piege"><b>Attention.</b> Ici l'ordonnée est l'inflation des <b>salaires</b>, pas celle des prix. Et le manuel trace la figure avec l'axe du chômage inversé (de 12 % à gauche à 0 % à droite) : la courbe y monte. Ici l'axe va dans le sens habituel, la courbe descend. Même relation : moins de chômage, plus d'inflation.</div>
            <p class="note">Graphique : d'après CORE L'Économie, figure 15.3 ; données : Thomas et Dimsdale (2017), « A Millennium of UK Data », Banque d'Angleterre. La courbe ajustée est relevée sur la figure.</p>
            <p class="note">Portrait du manuel : Bill Phillips (1914-1975), néo-zélandais, professeur à la London School of Economics. En 1949, il construit le MONIAC, une machine hydraulique qui modélise l'économie britannique avec de l'eau colorée.</p>`,
          visuel: phillips1861() },
        { titre: 'À toi',
          question: { enonce: r`Le gouvernement limite l'accès des entreprises étrangères au marché national. Dans le modèle, quel est le premier effet ?`,
            choix: ['la courbe des prix se déplace vers le bas', 'la courbe des prix se déplace vers le haut', 'la courbe des salaires se déplace vers le haut'], bonne: 0,
            pourquoi: [r`Moins de concurrence, donc une marge plus élevée : le salaire réel compatible avec cette marge est plus bas. La courbe des prix descend.`,
              r`Une marge plus forte laisse moins aux salariés : le salaire réel de la courbe des prix baisse, la courbe descend.`,
              r`La courbe des salaires monte quand le pouvoir des salariés augmente (syndicats, assurance chômage). Ici, ce sont les entreprises qui gagnent du pouvoir.`] } },
      ],
      formules: [
        { tex: r`w = \dfrac{W}{P}`, quand: 'Salaire réel : salaire nominal divisé par le niveau des prix. Il mesure la quantité de biens et services que le salaire permet d\'acheter.', mots: 'salaire réel nominal prix' },
        { titre: 'Courbe des salaires', quand: "Salaire réel nécessaire, à chaque niveau d'emploi, pour inciter les salariés à travailler dur et bien. Elle monte avec l'emploi.", mots: 'courbe salaires détermination emploi rh' },
        { titre: 'Courbe des prix', quand: 'Salaire réel payé quand les entreprises choisissent le prix qui maximise leurs profits. Une marge plus forte la déplace vers le bas.', mots: 'courbe prix marge taux de marque concurrence' },
        { titre: "Trois causes d'inflation", quand: "Courbe des prix vers le bas (moins de concurrence), courbe des salaires vers le haut (syndicats), ou hausse de l'emploi le long de la courbe des salaires (boom).", mots: 'causes inflation pouvoir de négociation' },
        { titre: 'Spirale salaires-prix', quand: 'Hausse des salaires, puis des prix, puis des salaires, et ainsi de suite. Peut aussi commencer par les prix.', mots: 'spirale salaires prix' },
        { titre: 'Courbe de Phillips', quand: "Relation inverse entre le taux d'inflation et le taux de chômage (Phillips, 1958, Royaume-Uni 1861-1913).", mots: 'phillips courbe chômage inflation relation inverse' },
      ],
      cartes: [
        { recto: r`Selon le manuel, d'où vient l'inflation ?`, verso: r`De revendications incompatibles sur la production : salariés et propriétaires réclament ensemble plus que le gâteau.` },
        { recto: r`Qui fixe les prix, qui fixe les salaires dans le modèle ?`, verso: r`Le service marketing fixe les prix, le service RH fixe les salaires nominaux.` },
        { recto: r`Moins de concurrence : quelle courbe bouge ?`, verso: r`La courbe des prix, vers le bas (marge plus élevée).` },
        { recto: r`Syndicats plus puissants : quelle courbe bouge ?`, verso: r`La courbe des salaires, vers le haut.` },
        { recto: r`Boom : quelle courbe bouge ?`, verso: r`Aucune. On se déplace le long de la courbe des salaires, vers un emploi plus élevé.` },
        { recto: r`Qu'a montré Phillips en 1958 ?`, verso: r`Au Royaume-Uni (1861-1913), les années de chômage faible sont celles d'inflation des salaires élevée.` },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'phillips', nom: 'Écart de négociation et courbe de Phillips',
      etapes: [
        { titre: 'Du cycle économique à l\'inflation',
          texte: r`<p class="idee">Quand la demande agrégée est forte, le chômage baisse et l'inflation monte. Quand elle est faible, c'est l'inverse.</p>
            <p>C'est ainsi que raisonnent les banques centrales. Quand elles prévoient une inflation en hausse, elles montent le taux d'intérêt pour freiner la demande agrégée, faire monter le chômage conjoncturel (cyclique) et ramener l'inflation vers sa cible.</p>
            <p>Les hypothèses du modèle :</p>
            <ul><li>les RH fixent les salaires nominaux $W$ une fois par an ;</li>
            <li>le marketing fixe les prix $P$ juste après ;</li>
            <li>ce qui compte pour le salarié, c'est son salaire réel $w = W/P$.</li></ul>
            <p>On part d'une économie à l'équilibre du marché du travail, avec des prix constants.</p>` },
        { titre: 'Un boom, pas à pas',
          lignes: [
            [r`La demande agrégée augmente : le chômage passe sous son niveau d'équilibre.`, ''],
            [r`Avec peu de chômage, perdre son emploi coûte moins cher au salarié. Pour qu'il travaille efficacement, les RH doivent relever les salaires.`, r`W \nearrow`],
            [r`Les coûts des entreprises montent. La concurrence n'a pas changé, la marge non plus : le marketing augmente les prix pour couvrir les coûts.`, r`P \nearrow`],
            [r`Salaires et prix ont monté du même pourcentage : le salaire réel n'a pas bougé.`, r`\dfrac{W}{P} \text{ inchangé}`],
            [r`Les salariés sont déçus. Si le chômage reste bas, les RH doivent relever les salaires à la prochaine négociation, puis le marketing relève les prix : c'est la spirale salaires-prix.`, ''],
            [r`En récession, la spirale joue à l'envers : le niveau des prix baisse année après année.`, ''],
          ] },
        { titre: 'L\'écart de négociation',
          texte: r`<p class="idee">On mesure le désaccord entre les deux camps par la distance verticale entre la courbe des salaires et la courbe des prix.</p>
            <div class="regle"><b>Écart de négociation</b> : la différence entre le salaire réel que les entreprises doivent offrir pour motiver les salariés (courbe des salaires) et le salaire réel qui leur laisse la marge maximisant leur profit (courbe des prix). $$\text{écart} = \dfrac{w_{\text{salaires}} - w_{\text{prix}}}{w_{\text{prix}}}$$</div>
            <p>Exemple : 100 sur la courbe des prix, 101 sur la courbe des salaires. L'écart vaut $\dfrac{101 - 100}{100} = 1\,\%$.</p>
            <ul><li>Chômage <b>sous</b> l'équilibre : écart <b>positif</b>, inflation.</li>
            <li>Chômage <b>au-dessus</b> de l'équilibre : écart <b>négatif</b>, déflation.</li>
            <li>Marché du travail <b>à l'équilibre</b> : pas d'écart, niveau des prix constant.</li></ul>`,
          visuel: marcheTravail({ lecture: ({ x, y }) => r`Chômage ${nb(100 - x, 1)} % · écart de négociation = (${nb(y, 2)} − 100) / 100 = ${signe(y - 100, 2)} %<small>${verdictEcart(y - 100)}</small>` }) },
        { titre: 'De l\'écart à la courbe de Phillips',
          texte: r`<div class="regle">L'inflation, c'est la hausse des prix en pourcentage. Elle est égale à la hausse des coûts par unité produite, donc à la hausse des salaires (si les salaires sont les seuls coûts), donc à l'<b>écart de négociation</b>. $$\text{inflation} = \text{écart de négociation}$$</div>
            <p>On reporte, pour chaque niveau d'emploi, l'inflation obtenue. Trois points suffisent :</p>
            <ul><li><b>A</b> : équilibre du marché du travail (chômage 6 %), écart nul, inflation 0 %.</li>
            <li><b>B</b> : boom (chômage 3 %), écart +1 %, les salaires et les prix montent de 1 % par an.</li>
            <li><b>C</b> : récession (chômage élevé, placé à 9 % sur ce graphique), écart −0,5 %, les prix baissent de 0,5 % par an.</li></ul>
            <p>Tant que l'emploi reste au-dessus de l'équilibre, l'histoire se répète : les salariés, déçus, obtiennent 1 % de plus, les prix suivent de 1 %.</p>
            <div class="piege"><b>Attention aux axes.</b> Le manuel met l'<b>emploi</b> en abscisse : la courbe de Phillips y <b>monte</b> vers la droite. Avec le <b>chômage</b> en abscisse, la même courbe <b>descend</b>. Dans les deux cas : moins de chômage, plus d'inflation.</div>`,
          visuel: phillipsSimple(({ x, y }) => r`Chômage ${nb(100 - x, 1)} % · écart de négociation ${signe(y, 2)} % · inflation ${signe(y, 2)} %<small>${Math.abs(y) < .05 ? 'Équilibre du marché du travail : niveau des prix stable.' : y > 0 ? 'Boom : les prix montent chaque année.' : 'Récession : les prix baissent chaque année.'}</small>`) },
        { titre: 'Court terme et moyen terme ensemble',
          texte: r`<p class="idee">On relie maintenant trois modèles : le multiplicateur (demande agrégée), le marché du travail, la courbe de Phillips.</p>
            <p>Le modèle du multiplicateur (unité 14, court terme) donne la production, donc l'emploi. Le marché du travail (moyen terme) donne l'écart de négociation. La courbe de Phillips donne l'inflation.</p>
            <div class="regle">Demande agrégée $\rightarrow$ production et emploi $\rightarrow$ chômage $\rightarrow$ écart de négociation $\rightarrow$ inflation.</div>`,
          visuel: { type: 'schema', forme: 'colonnes', items: [
            { nom: 'Récession', points: [r`Demande agrégée faible`, r`Chômage au-dessus de l'équilibre`, r`Écart de négociation négatif`, r`Déflation`] },
            { nom: 'Niveau normal', points: [r`Demande agrégée normale`, r`Chômage d'équilibre (6 % dans l'exemple)`, r`Pas d'écart de négociation`, r`Niveau des prix stable`] },
            { nom: 'Boom', points: [r`Demande agrégée élevée`, r`Chômage sous l'équilibre`, r`Écart de négociation positif`, r`Inflation`] },
          ] } },
        { titre: 'Le décideur public croit pouvoir choisir',
          texte: r`<p class="idee">Lue telle quelle, la courbe de Phillips ressemble à un menu : chaque point est une combinaison de chômage et d'inflation qu'on peut choisir.</p>
            <ul><li><b>La contrainte</b> : la courbe de Phillips serait l'<b>ensemble des possibles</b>. Pour une inflation de 1 %, on soutient la demande agrégée et le chômage reste à 3 %. Pour des prix stables, il faut accepter 6 % de chômage.</li>
            <li><b>Les préférences</b> : le décideur aime une inflation faible (à sa cible, par exemple 2 %) et un emploi élevé. Son idéal (le point F du manuel) combine inflation à la cible et plein emploi. Le manuel représente ces préférences par des courbes d'indifférence autour de F. Avec l'emploi en abscisse et l'inflation en ordonnée, elles ont une pente positive au-dessus de la cible d'inflation (plus d'inflation est le prix d'un emploi plus proche du plein emploi), une pente négative en dessous, et sont verticales à la cible.</li>
            <li><b>Le choix</b> : il retient, sur la courbe de Phillips, le point situé sur la courbe d'indifférence la plus proche de F (le point C), puis règle la demande agrégée par la politique monétaire ou budgétaire pour l'atteindre.</li></ul>
            <div class="piege"><b>À suivre.</b> Ce menu est trompeur. La notion suivante montre que la courbe se déplace dès qu'on essaie de s'installer durablement à un chômage trop bas.</div>`,
          visuel: phillipsSimple(({ x, y }) => r`Un point du « menu » : chômage ${nb(100 - x, 1)} % avec ${Math.abs(y) < .05 ? 'des prix stables' : y > 0 ? 'une inflation de ' + nb(y, 2) + ' %' : 'une déflation de ' + nb(-y, 2) + ' %'}<small>Pour avoir moins de chômage, il faut accepter plus d'inflation.</small>`, { point: { x: 97, min: 89.5, max: 98.5, pas: .5 } }) },
        { titre: 'À toi',
          question: { enonce: r`Au niveau d'emploi actuel, le salaire réel vaut 50 sur la courbe des prix et 51 sur la courbe des salaires. Personne n'anticipe d'inflation et l'emploi ne change pas. L'indice des prix vaut 100 aujourd'hui. Dans deux ans, il vaudra environ :`,
            choix: [r`104`, r`102`, r`100`], bonne: 0,
            pourquoi: [r`L'écart de négociation vaut $1/50 = 2\,\%$. Sans inflation anticipée, l'inflation est égale à l'écart, et l'écart reste le même tant que l'emploi ne bouge pas : $100 \times 1{,}02 \times 1{,}02 \approx 104$.`,
              r`Tu as pris l'écart en points de salaire ($51 - 50 = 1$) au lieu d'un pourcentage. L'écart de négociation se mesure en % : 1 sur 50, c'est 2 %.`,
              r`« Personne n'anticipe d'inflation » ne veut pas dire « pas d'inflation ». Un écart de négociation positif suffit : les RH relèvent les salaires, le marketing suit sur les prix.`],
            correction: [[r`L'écart de négociation, en pourcentage du salaire de la courbe des prix.`, r`\dfrac{51 - 50}{50} = 2\,\%`], [r`Sans inflation anticipée, l'inflation est égale à l'écart, chaque année.`, r`\pi = 2\,\%`], [r`Deux années de suite.`, r`100 \times 1{,}02^2 \approx 104`]] } },
      ],
      formules: [
        { tex: r`\text{écart} = \dfrac{w_{\text{salaires}} - w_{\text{prix}}}{w_{\text{prix}}}`, quand: "Écart de négociation en % : distance verticale entre courbe des salaires et courbe des prix, rapportée au salaire de la courbe des prix. Exemple : 101 contre 100 donne 1 %.", mots: 'écart de négociation courbe salaires prix' },
        { titre: "Signe de l'écart de négociation", quand: "Chômage sous l'équilibre : écart positif, inflation. Chômage au-dessus : écart négatif, déflation. À l'équilibre : écart nul, prix stables.", mots: 'écart positif négatif inflation déflation équilibre' },
        { tex: r`\text{inflation} = \text{écart de négociation}`, quand: "Sans inflation anticipée et si les salaires sont les seuls coûts : hausse des prix = hausse des coûts = hausse des salaires = écart.", mots: 'inflation écart salaires coûts phillips' },
        { titre: 'De la demande agrégée à l\'inflation', quand: 'Demande agrégée plus forte, production et emploi plus élevés, chômage plus bas, écart de négociation positif, inflation.', mots: 'demande agrégée multiplicateur chômage inflation chaîne' },
        { titre: 'Ensemble des possibles', quand: "Toutes les combinaisons qu'on peut choisir compte tenu des contraintes. Le décideur public croit en lire un sur la courbe de Phillips.", mots: 'ensemble des possibles arbitrage décideur préférences' },
      ],
      cartes: [
        { recto: r`Qu'est-ce que l'écart de négociation ?`, verso: r`La différence entre le salaire réel de la courbe des salaires et celui de la courbe des prix, au niveau d'emploi considéré.` },
        { recto: r`Chômage sous l'équilibre : signe de l'écart ? Effet sur les prix ?`, verso: r`Écart positif : salaires et prix montent (inflation).` },
        { recto: r`Pourquoi les RH relèvent-ils les salaires quand le chômage est bas ?`, verso: r`Perdre son emploi coûte peu au salarié : il faut un salaire réel plus élevé pour qu'il travaille efficacement.` },
        { recto: r`Pendant un boom, le salaire réel augmente-t-il ?`, verso: r`Non. Les prix montent du même pourcentage que les salaires : $W/P$ est inchangé.` },
        { recto: r`Quelle chaîne relie la demande agrégée à l'inflation ?`, verso: r`Demande agrégée, emploi, chômage, écart de négociation, inflation.` },
        { recto: r`Dans le modèle du manuel (figure 15.4c), que porte l'axe horizontal de la courbe de Phillips ?`, verso: r`L'emploi. La courbe monte vers la droite : plus d'emploi (moins de chômage), plus d'inflation. Avec le chômage en abscisse, la même courbe descend.` },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'anticipations', nom: "Les anticipations d'inflation",
      etapes: [
        { titre: 'La courbe de Phillips ne tient pas en place',
          texte: r`<p class="idee">Dans les données, on ne trouve pas une courbe de Phillips stable, mais plusieurs courbes qui se succèdent.</p>
            <p>Le manuel place sur un graphique l'inflation et le chômage des États-Unis, année par année, de 1960 à 2014 (figure 15.6, redessinée à l'écran suivant). Clique sur chaque période.</p>
            <p>En décembre 1967, Milton Friedman explique pourquoi. Depuis 1966, le chômage américain est stable (3,7 % en moyenne), et pourtant l'inflation est passée de 3,0 % à 4,2 %.</p>
            <div class="regle"><b>La thèse de Friedman.</b> L'arbitrage entre inflation et chômage est toujours temporaire, jamais permanent. Si un gouvernement maintient le chômage « trop bas », il n'obtient pas seulement une inflation plus élevée : il obtient une inflation <b>croissante</b>.</div>
            <p>C'est ce que Helmut Schmidt savait en 1972, sans vouloir le dire aux électeurs.</p>`,
          visuel: { type: 'schema', forme: 'etapes', titre: 'La courbe de Phillips américaine', items: [
            { nom: r`Années 1960`, detail: r`Une courbe nette : les points s'alignent. Les États-Unis obtiennent des combinaisons d'inflation et de chômage relativement faibles.` },
            { nom: r`Début des années 1970`, detail: r`La courbe se déplace vers le haut : pour un même chômage, l'inflation est plus forte.` },
            { nom: r`Fin des années 1970`, detail: r`Nouveau déplacement de la courbe.` },
            { nom: r`Début des années 1980`, detail: r`Encore un déplacement vers le haut : l'arbitrage entre chômage et inflation se dégrade davantage.` },
            { nom: r`Depuis la fin des années 1990`, detail: r`La courbe est redescendue : elle est basse et plate. Plate : une forte variation du chômage va avec une faible variation de l'inflation.` },
          ] } },
        { titre: 'Lire la figure 15.6 : des courbes qui se déplacent',
          texte: r`<p class="idee">Chaque point est une année : le chômage en abscisse, l'inflation en ordonnée. Le manuel trace une courbe de Phillips (CP) par période.</p>
            <ul><li><b>Années 1960</b> (points pleins) : les points s'alignent sur une courbe basse et pentue. Le chômage passe de 6,7 % (1961) à 3,5 % (1969) et l'inflation monte de 1,1 % à 5,4 % : on se déplace <b>le long</b> de la courbe.</li>
            <li><b>Fin des années 1970</b> : la courbe est beaucoup plus haute. Vers 6 % de chômage, l'inflation n'est plus de 1 % mais de 7,6 % (1978) ou 11,3 % (1979). C'est la courbe <b>elle-même</b> qui s'est déplacée vers le haut : l'inflation anticipée a monté.</li>
            <li><b>1980 à 1983</b> : l'inflation tombe de 13,5 % à 3,2 % pendant que le chômage monte jusqu'à 9,7 % : c'est le coût de la désinflation.</li>
            <li><b>Fin des années 1990 à 2014</b> : la courbe est redescendue et elle est <b>plate</b>. En 2009-2010, le chômage dépasse 9 % mais l'inflation bouge peu (−0,3 % puis 1,6 %).</li></ul>
            <div class="piege"><b>Piège.</b> Les points de 1960 à 1980 ne dessinent pas une courbe de Phillips « qui monte ». On voit une succession de courbes, chacune plus haute que la précédente. Mouvement <b>le long</b> d'une courbe : le chômage varie (demande agrégée). Déplacement <b>de</b> la courbe : l'inflation anticipée varie (ou un choc d'offre survient).</div>
            <p class="note">Graphique : d'après CORE L'Économie, figure 15.6 ; données : FRED (Réserve fédérale de Saint-Louis), moyennes annuelles. Le manuel inverse l'axe du chômage ; ici il va dans le sens habituel. Les trois courbes CP sont relevées sur la figure.</p>`,
          visuel: phillipsUS() },
        { titre: 'Les anticipations comptent',
          texte: r`<p class="idee">Ceux qui fixent les salaires et les prix regardent vers l'avenir. S'ils s'attendent à de l'inflation, ils l'intègrent d'avance.</p>
            <div class="regle"><b>Anticipation d'inflation</b> : l'opinion que se font les agents qui fixent les salaires et les prix sur le niveau de l'inflation à la période suivante.</div>
            <p>Supposons que tout le monde s'attende à 3 % d'inflation, avec une demande agrégée « normale » et un chômage à 6 % (l'équilibre du marché du travail) :</p>
            <ul><li>les RH accordent 3 % de hausse, juste pour maintenir le salaire réel ;</li>
            <li>les coûts montent de 3 %, le marketing relève les prix de 3 % ;</li>
            <li>le salaire réel ne change pas, il reste au croisement des deux courbes.</li></ul>
            <div class="piege"><b>Piège.</b> L'équilibre du marché du travail ne garantit pas une inflation <b>nulle</b>. Il garantit une inflation <b>stable</b> : ici 3 % par an, année après année.</div>` },
        { titre: 'Inflation = inflation anticipée + écart de négociation',
          texte: r`<div class="regle">$$\text{inflation} = \text{inflation anticipée} + \text{écart de négociation}$$</div>
            <p>Exemple du manuel : un boom fait passer le chômage de 6 % à 3 %. À ce niveau, l'écart de négociation vaut 2 %.</p>
            <p class="note">Le curseur déplace toute la courbe. Le point glisse le long de la courbe : à droite, l'emploi est plus élevé et le chômage plus faible.</p>`,
          lignes: [
            [r`Les salariés s'attendent à 3 % de hausse des prix. Ils demandent 3 % pour ne rien perdre.`, r`\pi^{e} = 3\,\%`],
            [r`Avec un chômage à 3 %, il leur faut 2 % de plus pour atteindre le salaire réel de la courbe des salaires.`, r`\text{écart} = 2\,\%`],
            [r`Les salaires nominaux montent de 5 %. Les coûts aussi, donc les prix aussi.`, r`\pi = 3 + 2 = 5\,\%`],
          ],
          visuel: phillipsAnticipations() },
        { titre: 'Pourquoi l\'inflation ne reste pas à 5 %',
          texte: r`<p class="idee">Les deux camps ne peuvent pas être satisfaits en même temps : leurs revendications dépassent la taille du gâteau. La déception relance la hausse chaque année.</p>
            <div class="regle">Hypothèse du modèle : l'inflation anticipée pour l'année qui vient est l'inflation de l'année précédente. Donc l'inflation de l'année est égale à <b>l'inflation de l'année précédente plus l'écart de négociation</b>.</div>`,
          lignes: [
            [r`Année 1. Les salariés espéraient 2 % de salaire réel en plus. Les prix ont monté de 5 %, comme les salaires : ils n'ont rien gagné.`, r`3 + 2 = 5\,\%`],
            [r`Année 2. Ils s'attendent maintenant à 5 % d'inflation. Le chômage est toujours à 3 %, l'écart toujours de 2 %. Les RH accordent 7 %, les prix suivent.`, r`5 + 2 = 7\,\%`],
            [r`Année 3. Même raisonnement avec 7 % d'inflation anticipée.`, r`7 + 2 = 9\,\%`],
            [r`À 6 % de chômage, rien de tout cela : l'écart est nul et l'inflation reste à 3 %.`, r`3 + 0 = 3\,\%`],
          ],
          visuel: spirale(3, { id: 'e', nom: 'écart de négociation', min: -1, max: 2, pas: .5, val: 2, unite: ' %' }) },
        { titre: 'La courbe se déplace vers le haut',
          texte: r`<p class="idee">Chaque hausse de l'inflation anticipée soulève toute la courbe de Phillips.</p>
            <ul><li><b>De A à B</b> (chômage de 6 % à 3 %, inflation de 3 % à 5 %) : on se déplace <b>le long</b> de la courbe. Les anticipations n'ont pas encore bougé.</li>
            <li><b>De B à C</b> (chômage toujours à 3 %, inflation de 5 % à 7 %) : c'est <b>la courbe</b> qui monte, parce que l'inflation anticipée est passée de 3 % à 5 %.</li></ul>
            <div class="piege"><b>Piège.</b> La courbe ne se déplace pas au moment où le chômage baisse. Elle se déplace à la période suivante, quand l'inflation passée nourrit les anticipations.</div>
            <p>Vocabulaire : l'<b>inflation</b>, c'est la hausse des prix. Une <b>inflation croissante</b>, ce sont des prix qui montent de plus en plus vite.</p>
            <p class="note">Laisse le point à 3 % de chômage. Avec 3 % d'inflation anticipée, tu es en B (5 % d'inflation). Monte l'inflation anticipée à 5 : tu es en C (7 %).</p>`,
          visuel: phillipsAnticipations({ point: { x: 97, min: 89.5, max: 98.5, pas: .5 } }) },
        { titre: 'Le taux de chômage stabilisant l\'inflation',
          texte: r`<div class="regle"><b>Taux de chômage stabilisant l'inflation</b> : le taux de chômage, à l'équilibre du marché du travail, pour lequel l'inflation est constante. On l'appelait à l'origine le taux « naturel » de chômage. Le manuel dit aussi « taux de chômage n'accélérant pas l'inflation ».</div>
            <p>Il n'y a qu'un seul taux de chômage pour lequel l'inflation est stable : celui de l'équilibre de Nash du marché du travail. Il varie d'un pays à l'autre : dans les années 2000, il était estimé à 5,9 % au Royaume-Uni et à 7,7 % en Allemagne.</p>
            <p>Conséquence : la courbe de Phillips n'est pas un ensemble des possibles. Choisir un point à faible chômage déplace la courbe elle-même. Les décideurs avaient tort d'y voir un menu.</p>
            <p class="note">Pendant la spirale, le salaire réel ne change pas : il reste sur la courbe des prix. Les salariés courent après une hausse qu'ils n'obtiennent jamais.</p>`,
          visuel: { type: 'schema', forme: 'colonnes', items: [
            { nom: 'Chômage en dessous', points: [r`Écart de négociation positif`, r`L'inflation augmente chaque année`, r`La courbe de Phillips monte`] },
            { nom: 'Chômage égal', points: [r`Écart de négociation nul`, r`L'inflation est constante, quel que soit son niveau`, r`La courbe de Phillips ne bouge pas`] },
            { nom: 'Chômage au-dessus', points: [r`Écart de négociation négatif`, r`L'inflation diminue chaque année`, r`La courbe de Phillips descend`] },
          ] } },
        { titre: 'À toi',
          question: { enonce: r`L'inflation a été de 4 % l'an dernier, et salariés et entreprises s'attendent à la même chose cette année. Une récession porte le chômage au-dessus du taux stabilisant l'inflation : l'écart de négociation vaut −1 %. Cette année :`,
            choix: [r`l'inflation est de 3 % : les prix montent encore, moins vite`, r`les prix baissent de 1 %`, r`l'inflation reste à 4 %, puisque les anticipations n'ont pas changé`], bonne: 0,
            pourquoi: [r`Inflation = inflation anticipée + écart de négociation = $4 + (-1) = 3\,\%$. C'est une désinflation, pas une déflation.`,
              r`Tu as oublié l'inflation anticipée : les salariés demandent d'abord 4 % pour ne rien perdre. L'écart négatif ne retire qu'un point.`,
              r`Les anticipations comptent, mais l'écart de négociation aussi : avec un chômage au-dessus du taux stabilisant, il est négatif et retire un point.`],
            correction: [[r`On applique la relation du cours.`, r`\pi = \pi^{e} + \text{écart}`], [r`On remplace.`, r`\pi = 4 + (-1) = 3\,\%`]] } },
      ],
      formules: [
        { tex: r`\pi = \pi^{e} + \text{écart de négociation}`, quand: "L'inflation est la somme de l'inflation anticipée et de l'écart de négociation. Exemple : 3 % + 2 % = 5 %.", mots: 'inflation anticipée écart négociation phillips formule' },
        { titre: "Anticipation d'inflation", quand: "L'opinion que se font ceux qui fixent les salaires et les prix sur l'inflation de la période suivante. Dans le modèle : l'inflation de l'année précédente.", mots: 'anticipation inflation anticipée définition' },
        { titre: "Taux de chômage stabilisant l'inflation", quand: "Le taux de chômage (à l'équilibre du marché du travail) pour lequel l'inflation est constante. Ancien nom : taux « naturel ». Autre nom : taux de chômage n'accélérant pas l'inflation.", mots: 'taux de chômage stabilisant inflation naturel équilibre accélérant' },
        { titre: 'Courbe de Phillips instable', quand: "Une hausse de l'inflation anticipée déplace la courbe vers le haut. Chômage maintenu trop bas : inflation croissante (3, 5, 7, 9 %…).", mots: 'phillips instable déplacement friedman inflation croissante' },
        { titre: 'Friedman (1967)', quand: "L'arbitrage entre inflation et chômage est temporaire, jamais permanent.", mots: 'friedman arbitrage temporaire permanent' },
      ],
      cartes: [
        { recto: r`Quelle formule donne l'inflation avec des anticipations ?`, verso: r`Inflation = inflation anticipée + écart de négociation.` },
        { recto: r`À l'équilibre du marché du travail, l'inflation est-elle nulle ?`, verso: r`Pas forcément. Elle est <b>stable</b>, égale à l'inflation anticipée.` },
        { recto: r`Qu'est-ce qui déplace la courbe de Phillips vers le haut ?`, verso: r`Une hausse de l'inflation anticipée (ou un choc d'offre défavorable).` },
        { recto: r`Chômage maintenu à 3 %, écart de 2 %, inflation de départ 3 % : suite des inflations ?`, verso: r`5 %, 7 %, 9 %… L'inflation monte de 2 points par an.` },
        { recto: r`Que dit Friedman de l'arbitrage inflation-chômage ?`, verso: r`Il est temporaire, jamais permanent. Un chômage trop bas donne une inflation croissante.` },
        { recto: r`Comment les anticipations se forment-elles dans le modèle ?`, verso: r`L'inflation anticipée pour l'an prochain est l'inflation de l'année écoulée.` },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'chocs', nom: "Chocs d'offre et chocs de demande",
      etapes: [
        { titre: 'Deux familles de chocs',
          texte: r`<p class="idee">Un choc de demande fait bouger l'économie le long de la courbe de Phillips. Un choc d'offre déplace la courbe elle-même.</p>
            <ul><li><b>Choc de demande</b> : modification inattendue de la demande agrégée (consommation autonome, investissement, exportations).</li>
            <li><b>Choc d'offre</b> : variation inattendue du côté de l'offre de l'économie (hausse ou baisse du prix du pétrole, progrès technique). Il modifie l'équilibre du marché du travail. On parle d'« offre » parce que le marché du travail représente la production.</li></ul>
            <div class="regle">Un choc de demande négatif augmente le chômage et <b>diminue</b> l'inflation. Un choc d'offre négatif peut augmenter <b>à la fois</b> le chômage et l'inflation.</div>
            <p>La courbe de Phillips monte quand l'inflation anticipée augmente, mais aussi quand la courbe des prix descend ou quand la courbe des salaires monte.</p>`,
          visuel: { type: 'schema', forme: 'colonnes', items: [
            { nom: 'Choc de demande négatif', points: [r`Exemple : chute de l'investissement ou de la consommation`, r`Passe par la demande agrégée`, r`Chômage en hausse, inflation en baisse`, r`Mouvement le long de la courbe de Phillips`] },
            { nom: "Choc d'offre négatif", points: [r`Exemple : hausse du prix mondial du pétrole`, r`Passe par le marché du travail (courbe des prix ou des salaires)`, r`Chômage en hausse et inflation en hausse`, r`La courbe de Phillips se déplace vers le haut`] },
          ] } },
        { titre: 'Un choc pétrolier, pas à pas',
          texte: r`<p class="note">Monte le curseur : la courbe des prix descend. A est l'équilibre d'avant le choc, B le nouvel équilibre. La courbe des salaires est tracée ici comme une droite, pour simplifier. Le chômage affiché au nouvel équilibre est un chiffre d'illustration : le manuel dit seulement qu'il est plus élevé.</p>
            <p class="note">Pour aller plus loin (encadré Einstein du manuel) : à marge fixe, la hausse des prix en pourcentage est égale à la hausse d'un coût multipliée par sa part dans les coûts unitaires. Si les matières premières importées pèsent 20 % des coûts et renchérissent de 10 %, les prix montent de 2 %.</p>`,
          lignes: [
            [r`Le prix mondial du pétrole augmente. Les entreprises utilisent du pétrole importé : leurs coûts montent.`, ''],
            [r`Pour protéger leurs marges, elles augmentent leurs prix. Le niveau des prix monte, le salaire réel baisse.`, r`\dfrac{W}{P} \searrow`],
            [r`Sur le graphique, la <b>courbe des prix se déplace vers le bas</b>. Le gâteau national à partager entre salariés et propriétaires est plus petit, puisqu'il faut payer davantage pour les importations.`, ''],
            [r`Au niveau d'emploi de départ, le salaire réel de la courbe des salaires dépasse celui de la courbe des prix : un écart de négociation positif apparaît (2 % dans l'exemple du manuel).`, r`\text{écart} = 2\,\%`],
            [r`L'inflation passe de 3 % à 5 %. Puis les anticipations s'ajustent et elle monte chaque année : la courbe de Phillips se déplace vers le haut.`, r`3 + 2 = 5\,\%`],
          ],
          visuel: { type: 'courbe', x: [88, 99], y: [95.5, 104], axes: [AXE_EMPLOI, 'salaire réel (indice)'],
            courbes: [{ f: N => 100 + ECART(N), nom: 'courbe des salaires' }, { f: (N, p) => 100 - p.c, nom: 'courbe des prix', nomEn: .3 }],
            params: [{ id: 'c', nom: 'choc pétrolier (baisse de la courbe des prix)', min: 0, max: 3, pas: 1, val: 2 }],
            reperes: p => (p.c ? [{ x: 94, y: 100, nom: 'A', dessus: true }, { x: 94 - 1.5 * p.c, y: 100 - p.c, nom: 'B' }] : [{ x: 94, y: 100, nom: 'A', dessus: true }]),
            lecture: ({ p }) => (p.c ? r`À l'emploi d'avant le choc (chômage 6 %) : écart de négociation ≈ +${nb(p.c, 1)} %<small>Nouvel équilibre B : chômage de ${nb(6 + 1.5 * p.c, 1)} %. C'est le nouveau taux de chômage stabilisant l'inflation.</small>`
              : r`Pas de choc : équilibre en A, chômage de 6 %, écart de négociation nul<small>Monte le curseur pour simuler une hausse du prix du pétrole.</small>`) } },
        { titre: 'Plus de chômage, ou une inflation qui s\'emballe',
          texte: r`<p class="idee">Après le choc, l'économie ne peut plus avoir à la fois le chômage d'avant et une inflation stable.</p>
            <ul><li>Si la demande agrégée maintient l'emploi à son niveau d'avant le choc, l'écart de négociation reste positif : l'inflation augmente à chaque période.</li>
            <li>L'inflation ne redevient stable qu'au <b>nouvel équilibre</b> du marché du travail, là où la courbe des prix abaissée croise la courbe des salaires. Le chômage y est <b>plus élevé</b>.</li></ul>
            <p class="note">Le curseur du choc soulève la courbe de Phillips. Fais glisser le point vers la gauche jusqu'à retrouver une inflation égale à l'inflation anticipée : tu lis le nouveau taux de chômage stabilisant l'inflation.</p>`,
          visuel: { type: 'courbe', x: [86, 99], y: [-4, 16], axes: [AXE_EMPLOI, 'inflation (%)'],
            courbes: [{ f: (N, p) => PC(N, p.pe, p.c), nom: 'courbe de Phillips' }, { f: (N, p) => PC(N, p.pe), nom: 'avant le choc', pointille: true, nomEn: .55, nomDessous: true }],
            params: [{ id: 'c', nom: 'choc pétrolier', min: 0, max: 3, pas: 1, val: 2 },
              { id: 'pe', nom: 'inflation anticipée', min: 0, max: 9, pas: 1, val: 3, unite: ' %' }],
            point: { x: 94, min: 86.5, max: 98.5, pas: .5 },
            lecture: ({ x, y, p }) => {
              const e = p.c + ECART(x);
              return r`Chômage ${nb(100 - x, 1)} % : ${nb(p.pe)} % (anticipée) ${e < 0 ? '−' : '+'} ${nb(Math.abs(e), 1)} % (écart) = ${nb(y, 1)} % d'inflation<small>${Math.abs(e) < .05 ? "Écart nul : l'inflation est stable. C'est le taux de chômage stabilisant l'inflation après le choc." : e > 0 ? "Écart positif : l'inflation montera encore l'an prochain." : "Écart négatif : l'inflation reculera l'an prochain."}</small>`;
            } } },
        { titre: 'Les chocs pétroliers des années 1970',
          texte: r`<p class="idee">Les chocs pétroliers sont une source majeure de perturbations macroéconomiques. Ils font monter le chômage et l'inflation ensemble.</p>
            <p>Le Royaume-Uni connaît deux grandes récessions dans les années 1970, après les chocs pétroliers de 1973-1974 et de 1979-1980. Chômage et inflation y atteignent leurs sommets de l'après-guerre.</p>`,
          visuel: { type: 'schema', forme: 'colonnes', items: [
            { nom: 'États-Unis, 1973 à 1975', points: [r`Inflation : de 6,2 % à 9,1 %`, r`Chômage : de 4,9 % à 8,5 %`] },
            { nom: 'Espagne, 1973 à 1975', points: [r`Inflation : de 11,4 % à 17 %`, r`Chômage : de 2,7 % à 4,7 %`] },
            { nom: 'Royaume-Uni', points: [r`Deux récessions liées aux chocs de 1973-1974 et 1979-1980`, r`Chômage : un pic d'environ 12 % au milieu des années 1980`] },
          ] } },
        { titre: 'Lire la figure 15.13 : le Royaume-Uni de 1950 à 2014',
          texte: r`<p class="idee">Même type de graphique que pour les États-Unis (un point par année), sans courbe ajustée : on suit le parcours de l'économie britannique.</p>
            <ul><li><b>Années 1950-1960</b> : chômage très bas (1 à 3 %), inflation modérée. Les points restent en bas à gauche.</li>
            <li><b>Premier choc pétrolier</b> : l'inflation bondit d'environ 9,5 % (1973) à 16 % (1974) puis 23 % (1975), et le chômage monte. Chômage <b>et</b> inflation en hausse ensemble : c'est la signature d'un choc d'offre, pas d'un choc de demande.</li>
            <li><b>Second choc</b> (1979-1980) : l'inflation remonte à environ 15 % en 1980.</li>
            <li><b>Années 1980</b> : l'inflation retombe vers 4 à 5 %, mais le chômage grimpe vers 11 à 12 % : c'est le <b>coût de la désinflation</b>.</li>
            <li><b>Depuis le milieu des années 1990</b> : une inflation faible et stable (1 à 4 %) pour des chômages très différents (5 à 8 %). Comme aux États-Unis, la relation est devenue basse et plate.</li></ul>
            <p class="note">Graphique : d'après CORE L'Économie, figure 15.13 ; données : Office for National Statistics, Thomas et Dimsdale (2017). Points pleins (1950-1984, une partie des années seulement) relevés sur la figure, à un demi-point près ; points vides (1989-2014) tirés de la série publiée avec le manuel.</p>`,
          visuel: phillipsUK() },
        { titre: 'Faire reculer l\'inflation coûte du chômage',
          texte: r`<div class="regle">Dans le modèle, il n'y a que deux façons de faire reculer une forte inflation : <b>réduire l'écart de négociation</b> ou <b>faire baisser l'inflation anticipée</b>.</div>
            <p>Si le chômage est assez élevé, l'écart de négociation devient négatif et l'inflation baisse. Attention : il faut que le chômage dépasse le <b>nouveau</b> taux stabilisant l'inflation, lui-même plus élevé depuis le choc.</p>
            <p>Une fois lancée, la baisse continue : l'inflation anticipée recule, la courbe de Phillips redescend. C'est la spirale de la notion précédente, en sens inverse.</p>
            <p><b>Le coût de la désinflation</b> : au Royaume-Uni, dans les années 1980, la baisse de l'inflation s'accompagne d'une forte hausse du chômage.</p>
            <p class="note">Graphique à chiffres fictifs : on part d'une inflation de 9 % et on règle l'écart de négociation, négatif, avec le curseur.</p>`,
          visuel: spirale(9, { id: 'e', nom: 'écart de négociation', min: -3, max: 0, pas: .5, val: -2, unite: ' %' }) },
        { titre: 'Le choc pétrolier des années 2000 : une énigme',
          texte: r`<p class="idee">Le troisième choc pétrolier (2002-2008) n'a pas relancé l'inflation comme les deux premiers. Pourquoi ?</p>
            <p>Le modèle suggère trois pistes :</p>
            <ol><li>La production est devenue <b>moins gourmande en énergie</b> : la hausse des coûts unitaires est plus faible, la courbe des prix descend moins.</li>
            <li>La <b>courbe des salaires</b> s'est peut-être déplacée vers le bas au même moment : l'écart de négociation créé par le choc est réduit, voire annulé.</li>
            <li>L'<b>inflation anticipée n'a pas augmenté</b> : sans ajustement des anticipations, pas de spirale salaires-prix.</li></ol>
            <p>Reste à comprendre ce qui peut empêcher l'inflation anticipée de monter. Réponse dans la dernière notion : l'engagement de la banque centrale sur une cible d'inflation.</p>` },
        { titre: 'À toi',
          question: { enonce: r`Inflation et inflation anticipée sont stables à 2 %, le chômage est au taux stabilisant l'inflation. Le prix du pétrole importé bondit et durablement. La banque centrale ne réagit pas : l'emploi reste à son niveau. Dans le modèle :`,
            choix: [r`la courbe des prix descend, un écart de négociation positif apparaît : l'inflation dépasse 2 %, puis accélère quand les anticipations s'ajustent`, r`la courbe des prix monte : l'écart de négociation devient négatif et l'inflation baisse`, r`l'inflation passe au-dessus de 2 % une seule fois, puis revient à 2 %, puisque le chômage n'a pas bougé`], bonne: 0,
            pourquoi: [r`Le gâteau à partager est plus petit : à marge inchangée, la courbe des prix descend. Au niveau d'emploi de départ, la courbe des salaires est au-dessus : écart positif, inflation. L'année suivante, l'inflation anticipée a monté : la courbe de Phillips se déplace vers le haut.`,
              r`Piège classique : le niveau des prix monte, mais c'est le salaire réel compatible avec la marge qui baisse. La courbe des prix se déplace donc vers le <b>bas</b>.`,
              r`Le chômage n'a pas bougé, mais c'est le chômage d'équilibre qui a monté avec le choc. À l'ancien niveau d'emploi, l'écart reste positif chaque année, et les anticipations s'y ajoutent.`],
            correction: [[r`Effet du choc : la courbe des prix descend.`, ''], [r`Au même emploi, écart positif (2 % dans l'exemple du manuel).`, r`\pi = 2 + 2 = 4\,\%`], [r`L'année suivante, l'inflation anticipée a monté : l'inflation accélère.`, r`\pi = 4 + 2 = 6\,\%`]] } },
      ],
      formules: [
        { titre: "Choc d'offre", quand: "Variation inattendue du côté de l'offre (prix du pétrole, progrès technique). Il déplace la courbe de Phillips en modifiant l'équilibre du marché du travail.", mots: 'choc offre pétrole courbe des prix' },
        { titre: 'Choc de demande', quand: 'Modification inattendue de la demande agrégée (consommation autonome, investissement, exportations). Mouvement le long de la courbe de Phillips.', mots: 'choc demande agrégée investissement consommation' },
        { titre: 'Effets comparés', quand: "Choc de demande négatif : chômage en hausse, inflation en baisse. Choc d'offre négatif : chômage en hausse et inflation en hausse.", mots: 'choc offre demande chômage inflation comparaison' },
        { titre: 'Choc pétrolier dans le modèle', quand: "La courbe des prix descend, un écart de négociation positif apparaît, l'inflation monte, et le nouvel équilibre du marché du travail a plus de chômage.", mots: 'pétrole courbe des prix écart nouvel équilibre' },
        { titre: 'Coût de la désinflation', quand: "Pour faire baisser l'inflation, il faut un écart de négociation négatif, donc un chômage au-dessus du taux stabilisant l'inflation (Royaume-Uni, années 1980).", mots: 'désinflation coût chômage royaume-uni' },
        { tex: r`P = (1 + m)\,(\text{CUR} + \text{CUT})`, quand: "Encadré Einstein : le prix est une marge m appliquée aux coûts unitaires, matières premières importées (CUR) plus travail (CUT). À marge fixe, hausse des prix en % = hausse d'un coût en % × sa part dans les coûts. Exemples du manuel : salaires à 80 % des coûts, +10 %, donc prix +8 % ; pétrole à 20 % des coûts, +10 %, donc prix +2 %.", mots: 'einstein marge taux de marque coûts unitaires matières premières importées pétrole CUR CUT' },
        { tex: r`\dfrac{W}{P} = q\left(1 - \mu - \dfrac{\text{CUR}}{P}\right)`, quand: "Encadré Einstein : la courbe des prix avec des matières premières importées. Le salaire réel est la production par travailleur q, moins la part μ des profits, moins la part qui paie les ressources importées. Si le pétrole renchérit, cette dernière part augmente : la courbe des prix descend.", mots: 'einstein courbe des prix matières premières importées pétrole salaire réel' },
      ],
      cartes: [
        { recto: r`Choc de demande négatif : effet sur le chômage et l'inflation ?`, verso: r`Chômage en hausse, inflation en baisse.` },
        { recto: r`Choc d'offre négatif : effet sur le chômage et l'inflation ?`, verso: r`Les deux peuvent augmenter en même temps.` },
        { recto: r`Hausse du prix du pétrole : quelle courbe bouge sur le marché du travail ?`, verso: r`La courbe des prix, vers le bas.` },
        { recto: r`Après un choc pétrolier, où se situe le nouvel équilibre du marché du travail ?`, verso: r`À un niveau de chômage plus élevé.` },
        { recto: r`Les deux seules façons de faire reculer une forte inflation dans le modèle ?`, verso: r`Réduire l'écart de négociation, ou faire baisser l'inflation anticipée.` },
        { recto: r`Qu'appelle-t-on le coût de la désinflation ?`, verso: r`La forte hausse du chômage qui accompagne la baisse de l'inflation (Royaume-Uni, années 1980).` },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'monetaire', nom: 'La politique monétaire',
      etapes: [
        { titre: 'La banque centrale et son taux directeur',
          texte: r`<p class="idee">Beaucoup de banques centrales visent une inflation de 2 % par an. Leur instrument : le taux d'intérêt directeur.</p>
            <p>Du coup, à la question « pourquoi les prix montent-ils ? », la meilleure réponse devient : parce que la banque centrale fait en sorte que ce soit le cas.</p>
            <ul><li><b>Politique monétaire</b> : les actions de la banque centrale qui visent à influencer l'activité économique en modifiant les taux d'intérêt ou les prix des actifs financiers.</li>
            <li><b>Taux directeur</b> : le taux d'intérêt fixé par la banque centrale. Il s'applique aux banques qui s'empruntent de la monnaie centrale entre elles ou en empruntent à la banque centrale.</li></ul>
            <div class="regle">La politique monétaire repose sur deux maillons : la banque centrale <b>contrôle les taux d'intérêt</b>, et les taux d'intérêt <b>influencent la demande agrégée</b>.</div>`,
          visuel: { type: 'schema', forme: 'colonnes', items: [
            { nom: 'Inflation prévue au-dessus de la cible', points: [r`La banque centrale monte son taux directeur`, r`La demande agrégée ralentit`, r`L'emploi baisse, le chômage monte`, r`L'inflation revient vers la cible`] },
            { nom: 'Inflation prévue en dessous de la cible', points: [r`La banque centrale baisse son taux directeur`, r`La demande agrégée accélère`, r`L'emploi monte, le chômage baisse`, r`L'inflation remonte vers la cible`] },
          ] } },
        { titre: 'Elle fixe un taux nominal, elle vise un taux réel',
          texte: r`<p class="idee">Ce qui pèse sur les dépenses, c'est le taux d'intérêt <b>réel</b>. Or la banque centrale fixe son taux directeur en termes <b>nominaux</b>.</p>
            <div class="regle">$$r = i - \pi^{e}$$ $r$ : taux réel, $i$ : taux nominal, $\pi^{e}$ : inflation anticipée. Pour viser un certain $r$, la banque centrale tient compte de l'inflation anticipée.</div>
            <p>Elle raisonne à rebours, en partant du résultat voulu :</p>`,
          lignes: [
            [r`Elle fixe une cible de demande agrégée $Y$ qui stabilise l'économie (équilibre du marché du travail et courbe de Phillips).`, ''],
            [r`Elle estime le taux d'intérêt réel $r$ qui produit cette demande agrégée (modèle du multiplicateur).`, ''],
            [r`Elle en déduit le taux directeur nominal $i$. Exemple : elle veut un taux réel de 1 % et l'inflation anticipée est de 2 %.`, r`i = r + \pi^{e} = 1 + 2 = 3\,\%`],
          ] },
        { titre: 'Les quatre canaux de transmission',
          texte: r`<p>Comment une décision sur le taux directeur arrive-t-elle jusqu'à la demande agrégée, puis à l'inflation ? Le manuel reprend le schéma de la Banque d'Angleterre. Clique sur chaque canal (ici pour une <b>baisse</b> du taux).</p>
            <p><b>Taux des prêts bancaires</b> (ou taux d'intérêt du marché) : le taux moyen que les banques commerciales facturent aux entreprises et aux ménages. Il est en général supérieur au taux directeur.</p>
            <p class="note">Dans le modèle du multiplicateur, ces canaux déplacent la fonction d'investissement $I(r)$, la consommation autonome $c_0$ et les exportations nettes.</p>`,
          visuel: { type: 'schema', forme: 'etapes', titre: 'Du taux directeur à la demande agrégée', items: [
            { nom: r`Taux d'intérêt de marché`, detail: r`Les banques commerciales fixent le taux des prêts. Quand le taux directeur baisse, il baisse à peu près d'autant. Emprunter coûte moins cher : davantage de projets (construire un logement, par exemple) deviennent viables. L'investissement des entreprises et des ménages augmente.` },
            { nom: r`Prix des actifs`, detail: r`Le changement se répercute sur tous les taux de l'économie. Quand les taux baissent, le prix des actifs financiers (obligations, actions) monte. Les ménages qui en détiennent se sentent plus riches et dépensent davantage.` },
            { nom: r`Perspectives de profits et confiance`, detail: r`Une banque centrale qui baisse son taux et explique pourquoi peut conduire les entreprises à anticiper une demande plus forte, donc à investir. Des ménages rassurés sur leur emploi dépensent plus.` },
            { nom: r`Taux de change`, detail: r`La baisse du taux déprécie la monnaie. Les exportations nettes augmentent (voir la notion sur le canal du taux de change).` },
          ] } },
        { titre: 'Le prix des actifs : obligation et taux d\'intérêt',
          texte: r`<p class="idee">Une obligation verse des montants fixés d'avance. Si les taux d'intérêt du marché montent, ces montants fixes valent moins : le prix de l'obligation baisse.</p>
            <p>Exemple chiffré : une obligation d'État promet 2 € par an pendant 10 ans, puis le remboursement de 100 €. Son <b>rendement</b> est le taux d'intérêt qu'obtient celui qui l'achète au prix du marché.</p>
            <ul><li>Taux du marché à 2 % : elle vaut 100 €.</li>
            <li>Taux à 3 % : personne ne paie 100 € pour 2 € par an. Son prix tombe à environ 91,5 €, le prix auquel elle rapporte 3 % à son acheteur.</li>
            <li>Taux à 1 % : elle rapporte plus que le marché, son prix monte à environ 109,5 €.</li></ul>
            <div class="regle"><b>Prix et rendement d'une obligation varient en sens inverse.</b> Quand la banque centrale baisse les taux (ou achète des obligations, avec le QE), le prix des obligations monte et leur rendement baisse. Dire « le taux à 10 ans monte » ou « le prix des obligations à 10 ans baisse », c'est décrire le même fait.</div>
            <p class="note">Fais glisser le point. Exemple chiffré d'illustration, calculé en actualisant les montants promis : le manuel donne seulement le sens de la relation (canal du prix des actifs).</p>`,
          visuel: obligation() },
        { titre: 'Sortir d\'une récession',
          texte: r`<p class="idee">Face à une récession, la banque centrale baisse le taux d'intérêt réel pour relancer l'investissement.</p>
            <ul><li><b>A</b> : l'économie est à l'équilibre du marché des biens, au niveau normal.</li>
            <li><b>B</b> : la confiance des ménages chute, la consommation autonome baisse. La droite de demande agrégée descend : récession.</li>
            <li><b>Réponse</b> : la banque centrale baisse le taux réel de $r$ à $r'$. L'investissement augmente, la droite de demande agrégée remonte et l'économie revient vers son point de départ.</li></ul>
            <p class="note">Graphique à chiffres fictifs (multiplicateur de 2,5, niveau normal à 100). Baisse $c_0$ de 20 à 16 pour créer la récession, puis baisse $r$ de 4 à 2 % pour en sortir.</p>`,
          visuel: { type: 'courbe', x: [0, 160], y: [0, 160], axes: ['production Y', 'demande agrégée AD'],
            courbes: [{ f: (Y, p) => p.c + INV(p.r) + .6 * Y, nom: 'demande agrégée', nomDessous: true }, { f: Y => Y, nom: 'droite à 45°', nomEn: .8 }],
            params: [{ id: 'c', nom: 'consommation autonome $c_0$', min: 12, max: 24, pas: 2, val: 20 },
              { id: 'r', nom: "taux d'intérêt réel $r$", min: 0, max: 6, pas: 1, val: 4, unite: ' %' }],
            reperes: p => [{ x: PROD(p), y: PROD(p), nom: 'équilibre' }],
            lecture: ({ p }) => r`$c_0 = ${fr(p.c)}$, $I(r) = ${fr(INV(p.r))}$ : production d'équilibre $Y = 2{,}5 \times ${fr(p.c + INV(p.r))} = ${fr(PROD(p))}$<small>${PROD(p) < 99.9 ? 'Récession : la production est sous son niveau normal (100), le chômage monte.' : PROD(p) > 100.1 ? "Boom : la production dépasse son niveau normal (100), l'inflation menace." : 'Niveau normal : le marché du travail est à son équilibre.'}</small>` } },
        { titre: 'Et pendant un boom ?',
          texte: r`<p class="idee">La politique inverse : la banque centrale <b>monte</b> les taux pour freiner la demande.</p>
            <p>Une envolée de la consommation déplace la droite de demande agrégée vers le haut. En relevant le taux d'intérêt, la banque centrale la ramène à son niveau de départ.</p>
            <p>Pourquoi freiner la croissance ? À cause de la courbe de Phillips : une expansion donne une inflation plus élevée, et si les anticipations s'ajustent à l'inflation passée, une inflation qui accélère. Une inflation élevée et croissante coûte cher à l'économie.</p>
            <div class="piege"><b>Avertissement du manuel.</b> Ces graphiques donnent l'impression que la banque centrale diagnostique le choc et corrige au millimètre. C'est loin d'être le cas : il est difficile de savoir si un ralentissement est passager ou durable. Les modèles aident à organiser le raisonnement, ils ne donnent pas la recette.</div>` },
        { titre: 'Politique monétaire ou politique budgétaire ?',
          texte: r`<p>Le gouvernement pourrait lui aussi stabiliser l'économie, en baissant les impôts ou en augmentant ses dépenses (le stimulus fiscal de l'unité 14). Pourquoi passer par la banque centrale ?</p>
            <p>Parce que la politique budgétaire est difficile à ajuster : c'est un instrument peu souple. La banque centrale, elle, peut monter ou baisser son taux d'un petit montant, mois après mois, pour garder la demande agrégée près du niveau voulu.</p>
            <p>La politique monétaire a pourtant deux limites importantes : le taux nominal ne peut pas descendre sous zéro, et un pays sans monnaie propre ne peut pas la conduire lui-même. C'est la notion suivante.</p>`,
          visuel: { type: 'schema', forme: 'colonnes', items: [
            { nom: 'Politique monétaire', points: [r`Menée par la banque centrale`, r`Instrument : le taux d'intérêt directeur`, r`Souple : le taux peut monter ou baisser d'un petit montant, mois après mois`] },
            { nom: 'Politique budgétaire', points: [r`Menée par le gouvernement`, r`Instruments : impôts et dépenses publiques`, r`Difficile à ajuster, peu souple`] },
          ] } },
        { titre: 'À toi',
          question: { enonce: r`L'économie est en surchauffe et l'inflation prévue dépasse la cible. Quelle chaîne le modèle du cours décrit-il ?`,
            choix: [r`taux directeur en hausse, puis taux des prêts en hausse, investissement en baisse, demande agrégée en baisse, chômage en hausse, écart de négociation en baisse, inflation en baisse`, r`taux directeur en hausse, puis épargne en hausse, prêts bancaires en hausse, investissement et production en hausse : l'offre plus abondante fait baisser les prix`, r`taux directeur en hausse, puis investissement en baisse et demande agrégée en baisse : les prix baissent tout de suite, sans effet sur l'emploi`], bonne: 0,
            pourquoi: [r`C'est le raisonnement complet : la banque centrale agit sur la demande agrégée, donc sur l'emploi, et c'est par le marché du travail (écart de négociation) que l'inflation recule.`,
              r`Un taux plus élevé renchérit l'emprunt : l'investissement <b>baisse</b>. Dans le modèle, la politique monétaire passe par la demande agrégée, pas par l'offre.`,
              r`La politique monétaire n'agit pas directement sur les prix : il faut passer par un chômage plus élevé, qui rend l'écart de négociation plus faible. C'est ce qui rend la désinflation coûteuse.`] } },
      ],
      formules: [
        { titre: 'Politique monétaire', quand: "Actions de la banque centrale visant à influencer l'activité économique via les taux d'intérêt ou les prix des actifs financiers.", mots: 'politique monétaire banque centrale définition' },
        { titre: 'Taux directeur', quand: "Taux d'intérêt fixé par la banque centrale, qui s'applique aux banques qui s'empruntent de la monnaie centrale ou en empruntent à la banque centrale.", mots: 'taux directeur banque centrale officiel' },
        { titre: 'Taux des prêts bancaires', quand: 'Taux moyen facturé par les banques commerciales aux entreprises et aux ménages (taux de marché). Généralement supérieur au taux directeur.', mots: 'taux prêts bancaires marché banques commerciales' },
        { tex: r`i = r + \pi^{e}`, quand: "La banque centrale fixe le taux nominal i pour viser un taux réel r, compte tenu de l'inflation anticipée. Exemple : 1 % + 2 % = 3 %.", mots: 'taux nominal réel fisher banque centrale' },
        { titre: 'Quatre canaux de transmission', quand: "Taux d'intérêt de marché, prix des actifs, perspectives de profits et confiance, taux de change. Tous agissent sur la demande agrégée, puis sur l'inflation.", mots: 'canaux transmission politique monétaire actifs confiance change' },
        { titre: 'Récession ou boom', quand: "Récession : baisse du taux, hausse de l'investissement, la demande agrégée remonte. Boom : hausse du taux, la demande agrégée ralentit.", mots: 'récession boom taux stabilisation demande agrégée' },
      ],
      cartes: [
        { recto: r`Qu'est-ce que le taux directeur ?`, verso: r`Le taux d'intérêt fixé par la banque centrale, auquel les banques s'empruntent de la monnaie centrale.` },
        { recto: r`Qui fixe le taux des prêts aux ménages et aux entreprises ?`, verso: r`Les banques commerciales. Il suit le taux directeur, en restant en général au-dessus.` },
        { recto: r`Quel taux d'intérêt influence les dépenses : nominal ou réel ?`, verso: r`Le taux réel : $r = i - \pi^{e}$.` },
        { recto: r`Cite les quatre canaux de transmission de la politique monétaire.`, verso: r`Taux d'intérêt de marché, prix des actifs, perspectives de profits et confiance, taux de change.` },
        { recto: r`Les taux baissent : que deviennent les prix des actifs ?`, verso: r`Ils montent. Les ménages qui en détiennent se sentent plus riches et dépensent plus.` },
        { recto: r`Avantage de la politique monétaire sur la politique budgétaire ?`, verso: r`Sa souplesse : le taux peut être ajusté d'un petit montant, mois après mois.` },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'limites', nom: 'Les limites de la politique monétaire',
      etapes: [
        { titre: 'Deux limites à connaître',
          texte: r`<p class="idee">Le taux d'intérêt est un outil souple, mais il ne peut pas tout. Il bute sur un plancher, et certains pays n'ont pas la main dessus.</p>
            <p>Ces deux limites expliquent pourquoi, après la crise financière mondiale de 2008, les banques centrales ont inventé de nouveaux outils et pourquoi la politique budgétaire est revenue au premier plan.</p>`,
          visuel: { type: 'schema', forme: 'colonnes', items: [
            { nom: 'Le plancher zéro', points: [r`Le taux d'intérêt nominal à court terme ne peut pas descendre sous zéro`, r`Or c'est l'instrument de la banque centrale`, r`Réponse : le quantitative easing (QE)`] },
            { nom: 'Pas de monnaie propre', points: [r`Un pays sans monnaie propre ne peut pas conduire sa propre politique monétaire`, r`Exemple : les pays de la zone euro`, r`Un seul taux directeur pour tous, fixé par la BCE`] },
          ] } },
        { titre: 'Le plancher zéro',
          texte: r`<div class="regle"><b>Plancher zéro</b> : le taux d'intérêt nominal ne peut pas être négatif. Il existe donc un plancher, à zéro, pour le taux que fixe la banque centrale.</div>
            <p><b>Pourquoi ?</b> Un taux négatif voudrait dire payer la banque pour qu'elle garde ton argent. Les gens préféreraient détenir des liquidités (des billets).</p>
            <p><b>Conséquence.</b> Comme le taux réel vaut le taux nominal moins l'inflation, le taux réel le plus bas possible est égal à <b>moins le taux d'inflation</b>. En récession, cela peut ne pas suffire à relancer les dépenses sensibles au taux d'intérêt.</p>
            <ul><li>Après la crise financière mondiale, beaucoup d'économies ont ramené leur taux directeur presque à zéro. Cela n'a pas suffi à rétablir la demande agrégée.</li>
            <li>D'où l'idée de certains économistes : viser 4 % d'inflation au lieu de 2 %, pour que le taux réel puisse descendre plus bas en récession.</li></ul>
            <div class="piege"><b>Piège.</b> Le plancher porte sur le taux <b>nominal</b>. Le taux <b>réel</b>, lui, peut être négatif : il suffit que le taux nominal soit inférieur à l'inflation.</div>`,
          visuel: { type: 'courbe', x: [0, 6], y: [-5, 6], axes: ['taux nominal i (%)', 'taux réel r (%)'],
            courbes: [{ f: (i, p) => i - p.pi, nom: 'taux réel = i − inflation' }],
            params: [{ id: 'pi', nom: 'inflation anticipée', min: -1, max: 4, pas: 1, val: 2, unite: ' %' }],
            point: { x: 0, min: 0, max: 6, pas: .25 },
            reperes: p => [{ x: 0, y: -p.pi, nom: 'plancher' }],
            lecture: ({ x, y, p }) => r`$r = ${fr(x)} - ${p.pi < 0 ? '(' + fr(p.pi) + ')' : fr(p.pi)} = ${fr(y)}\,\%$<small>Avec ${p.pi < 0 ? 'une déflation anticipée de ' + nb(-p.pi) : 'une inflation de ' + nb(p.pi)} %, le taux réel ne peut pas descendre sous ${nb(0 - p.pi)} % (taux nominal à zéro).</small>` } },
        { titre: 'Le quantitative easing (QE)',
          texte: r`<div class="regle"><b>Quantitative easing (QE)</b> : l'achat d'actifs financiers par la banque centrale, pour réduire les taux d'intérêt quand la politique monétaire conventionnelle ne marche plus parce que le taux directeur a atteint le plancher zéro.</div>
            <p>Le but : stimuler la demande agrégée alors que le taux directeur est déjà à zéro. Clique sur les étapes.</p>
            <p>Les études empiriques suggèrent que l'effet du QE sur la demande agrégée est positif, mais faible.</p>
            <div class="piege"><b>Piège.</b> Le QE n'est pas une baisse du taux directeur : celui-ci est déjà bloqué à zéro. Le QE fait baisser les taux d'<b>autres</b> actifs financiers en les achetant.</div>`,
          visuel: { type: 'schema', forme: 'etapes', titre: 'Comment le QE est censé agir', items: [
            { nom: r`La banque centrale achète des actifs`, detail: r`Des obligations et d'autres actifs financiers. Elle crée pour cela de la base monétaire supplémentaire.` },
            { nom: r`Le prix des actifs monte`, detail: r`Ces achats augmentent la demande d'obligations : leur prix monte. Du coup leur rendement, c'est-à-dire leur taux d'intérêt, baisse.` },
            { nom: r`Les dépenses augmentent`, detail: r`Emprunter coûte moins et détenir des actifs financiers rapporte moins : les dépenses repartent, surtout en immobilier et en biens de consommation durables.` },
          ] } },
        { titre: 'Pas de monnaie propre : la zone euro',
          texte: r`<div class="regle"><b>Zone monétaire commune</b> (ou union monétaire) : un groupe de pays qui utilisent la même devise. Il n'y a donc qu'une seule politique monétaire pour tout le groupe.</div>
            <p>En rejoignant l'euro, les pays membres ont renoncé à leur propre politique monétaire. La Banque centrale européenne (BCE), à Francfort, fixe le taux directeur pour toute la zone.</p>
            <p>Ce taux unique peut convenir à certains pays mieux qu'à d'autres. Après la crise financière, beaucoup ont jugé la politique de la BCE trop restrictive, trop longtemps, pour les pays du Sud.</p>
            <p class="note">Bilan du manuel : quand les banques centrales se sont heurtées au plancher zéro après 2008, la politique budgétaire a retrouvé de l'intérêt comme instrument de stabilisation.</p>`,
          visuel: { type: 'schema', forme: 'colonnes', titre: 'Après la crise financière, un seul taux pour deux situations', items: [
            { nom: 'Allemagne', points: [r`Chômage faible et en baisse`] },
            { nom: 'Espagne, Grèce', points: [r`Chômage élevé et en forte hausse`, r`Il leur aurait fallu une politique monétaire plus souple`] },
          ] } },
        { titre: 'À toi',
          question: { enonce: r`Le taux directeur est déjà à 0 % et l'inflation anticipée est de 1 %. La récession s'aggrave et les agents se mettent à anticiper une déflation de 1 %. Sans autre mesure, le taux d'intérêt réel :`,
            choix: [r`passe de −1 % à +1 % : il monte, alors que l'économie aurait besoin qu'il baisse`, r`passe de +1 % à −1 % : il baisse, ce qui soutient la demande`, r`reste à 0 %, comme le taux directeur`], bonne: 0,
            pourquoi: [r`$r = i - \pi^{e}$ : d'abord $0 - 1 = -1\,\%$, puis $0 - (-1) = +1\,\%$. Le plancher zéro bloque $i$ : la déflation anticipée fait monter le taux réel et freine l'investissement.`,
              r`Tu as ajouté l'inflation au lieu de la retirer. Le taux réel est le taux nominal <b>moins</b> l'inflation anticipée.`,
              r`0 % est le taux <b>nominal</b>. Le plancher porte sur lui ; le taux réel, qui guide les dépenses, dépend de l'inflation anticipée.`],
            correction: [[r`Équation de Fisher, avec l'inflation anticipée.`, r`r = i - \pi^{e}`], [r`Avant.`, r`r = 0 - 1 = -1\,\%`], [r`Après.`, r`r = 0 - (-1) = +1\,\%`]] } },
      ],
      formules: [
        { titre: 'Plancher zéro', quand: "Le taux d'intérêt nominal ne peut pas être négatif : la banque centrale ne peut pas descendre son taux sous zéro.", mots: 'plancher zéro taux nominal borne inférieure' },
        { tex: r`r_{\min} = 0 - \pi = -\pi`, quand: "Taux réel le plus bas possible quand le taux nominal est à zéro : moins le taux d'inflation. Avec 2 % d'inflation : −2 %.", mots: 'taux réel minimum plancher inflation' },
        { titre: 'Quantitative easing (QE)', quand: "Achat d'actifs financiers par la banque centrale pour réduire les taux d'intérêt quand le taux directeur est au plancher zéro. Effet positif mais faible.", mots: 'quantitative easing qe achat actifs obligations' },
        { titre: 'Zone monétaire commune', quand: "Groupe de pays qui utilisent la même devise (union monétaire) : une seule politique monétaire pour tous. Exemple : la zone euro et la BCE.", mots: 'zone monétaire commune union euro bce' },
      ],
      cartes: [
        { recto: r`Qu'est-ce que le plancher zéro ?`, verso: r`Le taux d'intérêt nominal ne peut pas être négatif.` },
        { recto: r`Pourquoi le taux nominal ne peut-il pas être négatif ?`, verso: r`Les gens préféreraient détenir des liquidités plutôt que payer la banque pour garder leur argent.` },
        { recto: r`Taux nominal à zéro, inflation de 2 % : taux réel ?`, verso: r`−2 %. C'est le plus bas possible : moins le taux d'inflation.` },
        { recto: r`Qu'est-ce que le quantitative easing ?`, verso: r`L'achat d'actifs financiers par la banque centrale pour faire baisser les taux quand le taux directeur est à zéro.` },
        { recto: r`Qui fixe le taux directeur d'un pays de la zone euro ?`, verso: r`La BCE, pour toute la zone. Le pays n'a plus de politique monétaire propre.` },
        { recto: r`Pourquoi certains proposent-ils une cible d'inflation de 4 % ?`, verso: r`Pour que le taux d'intérêt réel puisse devenir plus négatif pendant une récession.` },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'change', nom: 'Le canal du taux de change',
      etapes: [
        { titre: 'Un canal décisif pour les petites économies',
          texte: r`<p class="idee">Quand la banque centrale baisse son taux, la monnaie du pays perd de la valeur. Ses produits deviennent moins chers pour l'étranger : les exportations nettes augmentent.</p>
            <ul><li>Aux États-Unis, la politique monétaire passe surtout par l'investissement (les logements neufs en particulier) et la consommation de biens durables.</li>
            <li>Dans beaucoup d'autres économies, notamment plus petites, un canal important est l'effet du taux d'intérêt sur le <b>taux de change</b>, donc sur la compétitivité et les exportations nettes.</li></ul>
            <div class="regle">Baisse du taux d'intérêt $\rightarrow$ dépréciation de la monnaie $\rightarrow$ exportations $X$ en hausse, importations $M$ en baisse $\rightarrow$ demande agrégée en hausse.</div>
            <p class="note">Rappel de l'unité 14 : la demande agrégée contient les exportations nettes, $AD = C + I + G + X - M$.</p>` },
        { titre: 'Lire un taux de change',
          texte: r`<div class="regle"><b>Taux de change</b> : le nombre d'unités de monnaie domestique qu'on obtient contre une unité de devise étrangère. Pour l'Australie : $$\text{taux de change} = \dfrac{\text{nombre de dollars australiens}}{1 \text{ dollar américain}}$$</div>
            <p>Si le taux passe de 1,07 à 1,25, il faut plus de dollars australiens (AUD) pour acheter un dollar américain (USD) : le dollar australien s'est <b>déprécié</b>.</p>
            <div class="piege"><b>Piège.</b> Avec cette définition, un taux de change qui <b>monte</b> signale une monnaie nationale qui <b>perd</b> de la valeur. Vérifie toujours dans quel sens le taux est exprimé : s'il est donné en dollars pour une livre, c'est l'inverse.</div>`,
          visuel: { type: 'schema', forme: 'colonnes', items: [
            { nom: 'Dépréciation du dollar australien', points: [r`Un dollar américain achète plus de dollars australiens`, r`Le taux de change (AUD pour 1 USD) augmente`, r`Exportations australiennes moins chères, importations plus chères`] },
            { nom: 'Appréciation du dollar australien', points: [r`Un dollar australien achète plus de dollars américains`, r`Le taux de change (AUD pour 1 USD) baisse`, r`Exportations australiennes plus chères, importations moins chères`] },
          ] } },
        { titre: 'Pourquoi une baisse du taux fait baisser la monnaie',
          texte: r`<p class="idee">Une grande partie de la demande d'une monnaie vient des investisseurs internationaux, qui en ont besoin pour acheter les actifs financiers du pays.</p>`,
          lignes: [
            [r`La banque centrale baisse son taux d'intérêt.`, r`i \searrow`],
            [r`Les actifs financiers du pays (une obligation d'État, par exemple) rapportent moins.`, ''],
            [r`Les investisseurs internationaux, qui cherchent le meilleur rendement, en demandent moins.`, ''],
            [r`Ils ont donc moins besoin de la monnaie du pays pour les acheter : la demande de cette monnaie baisse.`, ''],
            [r`Son prix par rapport aux autres monnaies diminue : c'est une <b>dépréciation</b>.`, ''],
          ] },
        { titre: 'Exemple : le t-shirt à 20 dollars australiens',
          texte: r`<p class="note">Fais glisser le point pour changer le taux de change. La courbe bleue donne le prix aux États-Unis du t-shirt australien, la courbe en pointillé le prix en Australie d'un t-shirt américain à 18,69 dollars.</p>`,
          lignes: [
            [r`Au taux de 1,07 AUD pour 1 dollar américain, un t-shirt australien à 20 AUD coûte aux États-Unis :`, r`\dfrac{20}{1{,}07} \approx 18{,}69 \text{ dollars}`],
            [r`Le dollar australien se déprécie : le taux passe à 1,25. Le même t-shirt coûte aux États-Unis :`, r`\dfrac{20}{1{,}25} = 16 \text{ dollars}`],
            [r`Les <b>exportations</b> australiennes sont devenues moins chères.`, ''],
            [r`Dans l'autre sens, un t-shirt américain à 18,69 dollars coûtait 20 AUD. Il coûte maintenant :`, r`18{,}69 \times 1{,}25 \approx 23{,}36 \text{ AUD}`],
            [r`Les <b>importations</b> sont devenues plus chères pour les Australiens.`, ''],
          ],
          visuel: { type: 'courbe', x: [.8, 1.6], y: [10, 30], axes: ['taux de change (AUD pour 1 USD)', 'prix'],
            courbes: [{ f: e => 20 / e, nom: 'prix aux États-Unis (USD)', nomDessous: true }, { f: e => 18.69 * e, nom: 'prix en Australie (AUD)', pointille: true }],
            point: { x: 1.07, min: .85, max: 1.55, pas: .01 },
            lecture: ({ x, y }) => r`À ${nb(x, 2)} AUD pour 1 dollar américain : le t-shirt australien (20 AUD) coûte ${nb(y, 2)} dollars aux États-Unis<small>Le t-shirt américain (18,69 dollars) coûte ${nb(18.69 * x, 2)} AUD en Australie. ${x > 1.075 ? 'Le dollar australien est plus faible : exportations moins chères, importations plus chères.' : x < 1.065 ? 'Le dollar australien est plus fort : exportations plus chères, importations moins chères.' : 'Situation de départ.'}</small>` } },
        { titre: 'La chaîne complète',
          texte: r`<p>Le manuel suit un ralentissement de l'économie australienne, causé par une baisse de l'investissement. Clique sur chaque maillon.</p>`,
          visuel: { type: 'schema', forme: 'etapes', titre: "Une baisse du taux d'intérêt en Australie", items: [
            { nom: r`La banque centrale baisse le taux d'intérêt`, detail: r`Elle réagit au ralentissement de l'économie.` },
            { nom: r`Les actifs australiens attirent moins`, detail: r`Leur rendement baisse : la demande d'obligations australiennes par les investisseurs internationaux diminue.` },
            { nom: r`La demande de dollars australiens baisse`, detail: r`On a moins besoin de dollars australiens pour acheter ces actifs.` },
            { nom: r`Le dollar australien se déprécie`, detail: r`Il achète moins de dollars américains, de yuans ou d'euros.` },
            { nom: r`Les exportations nettes augmentent`, detail: r`Les produits australiens sont plus compétitifs : l'étranger en achète plus ($X$ monte), les Australiens achètent moins de produits étrangers ($M$ baisse).` },
            { nom: r`La demande agrégée augmente`, detail: r`L'économie est stimulée et se stabilise.` },
          ] } },
        { titre: 'À toi',
          question: { enonce: r`La banque centrale d'un pays très ouvert au commerce baisse son taux directeur. Quel enchaînement du canal du taux de change est correct ?`,
            choix: [r`les investisseurs internationaux demandent moins d'actifs du pays, sa monnaie se déprécie, ses exportations deviennent moins chères à l'étranger et ses importations plus chères : la demande agrégée augmente`, r`les investisseurs internationaux demandent moins d'actifs du pays, sa monnaie s'apprécie, ses importations deviennent moins chères : la demande agrégée augmente`, r`le crédit moins cher fait monter les importations, la monnaie se déprécie et les exportations nettes baissent : la demande agrégée diminue`], bonne: 0,
            pourquoi: [r`C'est la chaîne du manuel : rendement plus faible, demande de monnaie plus faible, dépréciation, exportations nettes en hausse.`,
              r`Si on demande moins une monnaie, son prix baisse : elle se <b>déprécie</b>. Et ce sont alors les importations qui deviennent plus chères.`,
              r`La dépréciation rend les produits du pays moins chers à l'étranger et les importations plus chères : les exportations nettes <b>augmentent</b>.`] } },
      ],
      formules: [
        { titre: 'Taux de change', quand: "Nombre d'unités de monnaie domestique obtenues contre une unité de devise étrangère. Exemple : 1,25 dollar australien pour 1 dollar américain.", mots: 'taux de change définition monnaie domestique devise' },
        { titre: 'Dépréciation, appréciation', quand: "Dépréciation : la monnaie achète moins de devises étrangères (le taux de change, ainsi défini, monte). Appréciation : l'inverse.", mots: 'dépréciation appréciation monnaie' },
        { tex: r`\text{prix à l'étranger} = \dfrac{\text{prix en monnaie domestique}}{\text{taux de change}}`, quand: "Convertir un prix. Exemple : 20 AUD au taux de 1,25 AUD par dollar américain font 16 dollars.", mots: 'conversion prix exportation taux de change calcul' },
        { titre: 'Canal du taux de change', quand: "Baisse du taux d'intérêt, actifs moins demandés, monnaie moins demandée, dépréciation, hausse des exportations nettes, hausse de la demande agrégée.", mots: 'canal taux de change exportations nettes dépréciation' },
      ],
      cartes: [
        { recto: r`Comment le manuel définit-il le taux de change ?`, verso: r`Le nombre d'unités de monnaie domestique obtenues contre une unité de devise étrangère.` },
        { recto: r`Le taux passe de 1,07 à 1,25 AUD pour 1 USD : que s'est-il passé ?`, verso: r`Le dollar australien s'est déprécié.` },
        { recto: r`Effet d'une dépréciation sur les exportations et les importations ?`, verso: r`Les exportations deviennent moins chères pour l'étranger, les importations plus chères.` },
        { recto: r`Pourquoi une baisse du taux d'intérêt déprécie-t-elle la monnaie ?`, verso: r`Les actifs du pays rapportent moins : les investisseurs en demandent moins, donc demandent moins sa monnaie.` },
        { recto: r`Un t-shirt à 20 AUD, taux de 1,25 AUD par USD : prix aux États-Unis ?`, verso: r`$20 / 1{,}25 = 16$ dollars.` },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'ciblage', nom: "Policy mix et ciblage de l'inflation",
      etapes: [
        { titre: 'Un choc de demande réel : les États-Unis en 2001',
          texte: r`<p class="idee">Quand une bulle éclate, l'investissement s'effondre : c'est un choc de demande négatif, avec plus de chômage et moins d'inflation.</p>
            <p>Dans les années 1990, les entreprises américaines ont été trop optimistes sur les profits des nouvelles technologies. La bulle technologique éclate. L'investissement non résidentiel, qui ajoutait 1,15 point à la croissance en 2000, en retire 1,2 en 2001. La croissance du PIB réel tombe de 4,1 % à 0,9 %.</p>
            <p>Le chômage monte de 4 % (2000) à 6 % (2003). L'inflation recule de 3,4 % (2000) à 1,6 % (2002). C'est la signature d'un choc de demande négatif : l'économie glisse le long de la courbe de Phillips.</p>
            <p><b>Lire le graphique</b> : de 2000 à 2003, le taux de la Fed (trait bleu) est divisé par plus de cinq, de 6,24 % à 1,13 %. Pendant ce temps, le chômage monte de 4 % à 6 % et l'inflation baisse de 3,4 % à 1,6 % (2002) avant de remonter à 2,3 %. Fais glisser le point pour lire aussi la croissance du PIB réel.</p>
            <p class="note">Graphique : d'après CORE L'Économie, figure 15.17 (tableau du manuel, moyennes annuelles).</p>`,
          visuel: policyMix({ point: { x: 2000, min: 2000, max: 2003, pas: 1 },
            lecture: ({ x }) => { const k = Math.round(x) - 2000; return r`${2000 + k} : taux de la Fed ${nb(US01.fed[k])} %, chômage ${nb(US01.chomage[k])} %, inflation ${nb(US01.inflation[k])} %<small>Croissance du PIB réel : ${nb(US01.pib[k])} %. ${SOURCE_US01}.</small>`; } }) },
        { titre: 'La réponse : le policy mix',
          texte: r`<p class="idee">Le <b>policy mix</b> est la combinaison de la politique budgétaire et de la politique monétaire.</p>
            <ul><li><b>Politique monétaire</b> : la Réserve fédérale (Fed) baisse vite son taux nominal, de 6,2 % en moyenne en 2000 à 3,9 % en 2001, jusqu'à 1,1 % en 2003. L'investissement en logements repart dès 2001-2002. L'investissement des entreprises réagit plus lentement : sa contribution ne redevient positive qu'en 2003.</li>
            <li><b>Politique budgétaire</b> : le gouvernement baisse fortement les impôts et augmente ses dépenses en 2001 et 2002, pour compenser la panne de l'investissement privé.</li></ul>
            <p>Résultat : la croissance et l'inflation se redressent vite. Le chômage réagit plus lentement, il monte encore en 2003. Sans cette réponse, la récession aurait pu être bien pire.</p>
            <p>Le chômage américain n'a jamais retrouvé son niveau de 2000 : l'économie tournait peut-être au-dessus de ses capacités pendant la bulle.</p>`,
          visuel: { type: 'schema', forme: 'etapes', titre: 'Le même épisode dans le modèle', items: [
            { nom: r`Avant la crise`, detail: r`L'économie est au point C de la courbe de Phillips.` },
            { nom: r`L'investissement s'effondre`, detail: r`La droite de demande agrégée descend (modèle du multiplicateur). La production baisse.` },
            { nom: r`Plus de chômage, moins d'inflation`, detail: r`L'économie passe de C à D, le long de la courbe de Phillips.` },
            { nom: r`Banque centrale et gouvernement répondent`, detail: r`Baisse du taux d'intérêt, baisses d'impôts et hausse des dépenses publiques ramènent la droite de demande agrégée à son niveau de départ.` },
            { nom: r`Retour au point de départ`, detail: r`La production remonte, le chômage baisse, l'inflation remonte : l'économie revient en C le long de la courbe de Phillips.` },
          ] } },
        { titre: 'Le ciblage de l\'inflation',
          texte: r`<p class="idee">Dans les années 1990, beaucoup de gouvernements confient la stabilisation de l'économie à leur banque centrale, avec un objectif chiffré d'inflation.</p>
            <div class="regle"><b>Ciblage de l'inflation</b> : régime de politique monétaire dans lequel la banque centrale modifie les taux d'intérêt pour influencer la demande agrégée, afin de maintenir l'économie proche d'une cible d'inflation, souvent fixée par le gouvernement.</div>
            <p>La politique budgétaire joue alors un rôle moins important. Et pour atteindre un chômage plus faible qui reste compatible avec une inflation faible et stable, les gouvernements comptent sur des mesures du côté de l'<b>offre</b> : plus de concurrence, un marché du travail qui fonctionne mieux.</p>
            <p>Deux traits marquent les années 1990 et 2000 :</p>
            <ul><li>les banques centrales deviennent <b>indépendantes</b> du gouvernement ;</li>
            <li>elles <b>ciblent l'inflation</b>, le plus souvent avec une fourchette jugée acceptable. En 2012, 28 pays l'ont adopté.</li></ul>
            <p><b>Grande Modération</b> : la période de faible volatilité de la production dans les économies avancées, entre les années 1980 et la crise financière de 2008. Croissance régulière, inflation et chômage faibles, malgré un choc pétrolier majeur dans les années 2000.</p>`,
          visuel: { type: 'schema', forme: 'colonnes', titre: 'Quelques cibles (date d\'adoption)', items: [
            { nom: 'Pays développés : autour de 2 %', points: [r`Nouvelle-Zélande (1990) : 1 à 3 %`, r`Canada (1991) : 2 % ± 1`, r`Royaume-Uni (1992) : 2 %`] },
            { nom: 'Pays en développement : plus haut', points: [r`Brésil (1999) : 4,5 % ± 1`, r`Indonésie (2005) : 5 % ± 1`, r`Ghana (2007) : 8,5 % ± 2`] },
          ] } },
        { titre: 'Pourquoi une banque centrale indépendante ?',
          texte: r`<p class="idee">Pour que la promesse d'une inflation faible soit crédible, il faut la confier à quelqu'un qui n'a pas d'élection à gagner.</p>
            <ul><li><b>Les leçons du passé</b> : les courbes de Phillips sont instables, et faire reculer l'inflation dans les années 1980 a coûté très cher en chômage.</li>
            <li><b>La tentation des élus</b> : promettre moins de chômage maintenant, quitte à avoir de l'inflation plus tard, pour être réélu (Helmut Schmidt).</li>
            <li><b>La solution</b> : une banque centrale indépendante, avec une cible explicite, résiste plus facilement aux pressions politiques.</li></ul>
            <div class="regle">L'engagement de la banque centrale maintient l'<b>inflation anticipée</b> par les salariés et les entreprises près de la cible. Cela empêche la spirale salaires-prix.</div>
            <p><b>Ce que disent les données.</b> Dans les pays de l'OCDE, plus la banque centrale était indépendante au milieu des années 1980, plus l'inflation moyenne de 1962 à 1990 a été faible : une forte corrélation négative. La Nouvelle-Zélande, pionnière du ciblage après une inflation élevée en 1989, a vu son inflation chuter et rester faible. D'autres pays à forte inflation ont suivi, en particulier des pays méditerranéens : Portugal, Grèce, Espagne, Italie, France.</p>
            <div class="piege"><b>Piège.</b> Cette corrélation ne prouve pas, à elle seule, que l'indépendance cause la baisse de l'inflation. Le manuel dit seulement que beaucoup d'observateurs le pensent et que les faits le suggèrent.</div>
            <p><b>Lire le graphique</b> (figure 15.20) : un point par pays. Le nuage descend : le Portugal (indice 3) a eu 13,9 % d'inflation moyenne, l'Allemagne (indice 13) 3,5 %. La droite de meilleur ajustement perd environ 0,8 point d'inflation par point d'indépendance. La Nouvelle-Zélande (indice 3, 9,3 %) est sous la droite, l'Australie (indice 9, 7,2 %) au-dessus : la relation n'est pas parfaite.</p>
            <p class="note">Graphique : d'après CORE L'Économie, figure 15.20 ; données : OCDE (inflation), Grilli et al. (1991) (indice d'indépendance).</p>`,
          visuel: independance() },
        { titre: 'Comment réagit une banque centrale qui cible l\'inflation',
          texte: r`<p class="idee">Elle ramène l'économie vers un point précis : l'inflation à la cible et le chômage à son taux stabilisant l'inflation.</p>
            <p>Dans l'exemple du manuel, c'est le point <b>X</b> : inflation de 2 %, chômage de 6 %.</p>
            <ul><li>Chômage <b>sous</b> 6 % : l'inflation monte le long de la courbe de Phillips. La banque centrale <b>monte</b> son taux pour réduire la demande agrégée. Si elle tarde, une spirale salaires-prix peut démarrer et la courbe se déplace vers le haut.</li>
            <li>Inflation <b>sous</b> la cible (après une chute de la demande) : elle <b>baisse</b> son taux.</li></ul>
            <div class="piege"><b>Piège.</b> Le meilleur résultat visé n'est pas le plein emploi, ni un chômage nul. C'est le niveau d'emploi de l'équilibre du marché du travail, le seul compatible avec une inflation constante.</div>
            <p><b>Retour sur l'énigme des années 2000.</b> Avec une banque centrale engagée sur sa cible, personne ne s'attendait à ce que la hausse de l'inflation due au pétrole soit permanente. Les anticipations n'ont pas bougé : pas de spirale salaires-prix.</p>`,
          visuel: { type: 'courbe', x: [89, 99], y: [-2, 6], axes: [AXE_EMPLOI, 'inflation (%)'],
            courbes: [{ f: N => PC(N, 2), nom: 'courbe de Phillips' }],
            point: { x: 94, min: 89.5, max: 98.5, pas: .5 },
            reperes: [{ x: 94, y: 2, nom: 'X' }],
            lecture: ({ x, y }) => r`Chômage ${nb(100 - x, 1)} % · inflation ${nb(y, 1)} % (cible : 2 %)<small>${x > 94.1 ? "Chômage sous 6 %, inflation au-dessus de la cible : la banque centrale monte son taux d'intérêt pour freiner la demande agrégée." : x < 93.9 ? "Chômage au-dessus de 6 %, inflation sous la cible : la banque centrale baisse son taux d'intérêt pour soutenir la demande agrégée." : "Point X : inflation à la cible et chômage stabilisant l'inflation. La banque centrale ne touche à rien."}</small>` } },
        { titre: 'Deux compléments du manuel',
          texte: r`<p><b>1. Une autre raison pour laquelle un chômage faible fait monter les prix.</b> Jusqu'ici, tout passait par les salaires. Il y a aussi les capacités de production.</p>
            <div class="regle"><b>Contrainte de capacités</b> : la situation d'une entreprise qui a plus de commandes qu'elle ne peut en honorer.</div>
            <p>En pleine expansion, les machines tournent à plein et les restaurants sont complets. Construire de nouvelles capacités prend du temps. En attendant, les entreprises ne perdent rien à augmenter leurs prix, d'autant que leurs concurrents sont saturés eux aussi : la concurrence faiblit. Toutes relèvent leurs marges, ce qui lance une spirale salaires-prix.</p>
            <p><b>2. Les limites du ciblage.</b> Le ciblage de l'inflation a bien résisté au choc pétrolier des années 2000. Puis la crise financière mondiale a ébranlé ce consensus : beaucoup de banques centrales ont buté sur le plancher zéro, et la politique budgétaire est revenue comme instrument de stabilisation.</p>` },
        { titre: 'À toi',
          question: { enonce: r`Une banque centrale cible 2 % d'inflation. Un choc de demande négatif fait monter le chômage et tomber l'inflation sous la cible. Elle :`,
            choix: ["baisse son taux d'intérêt pour soutenir la demande agrégée", "monte son taux d'intérêt pour ramener l'inflation à la cible", "ne fait rien, puisque l'inflation est faible"], bonne: 0,
            pourquoi: [r`Un taux plus bas relance l'investissement et la demande agrégée : le chômage recule et l'inflation remonte vers 2 %.`,
              r`Monter le taux freine la demande et ferait encore baisser l'inflation. On monte le taux quand l'inflation est <b>au-dessus</b> de la cible.`,
              r`Une inflation sous la cible est aussi un écart à corriger : la cible vaut dans les deux sens, et le risque de déflation est réel.`] } },
      ],
      formules: [
        { titre: "Ciblage de l'inflation", quand: "Régime de politique monétaire où la banque centrale modifie les taux d'intérêt pour influencer la demande agrégée et garder l'économie proche d'une cible d'inflation, souvent fixée par le gouvernement.", mots: 'ciblage inflation cible banque centrale définition' },
        { titre: 'Policy mix', quand: 'Combinaison de la politique budgétaire et de la politique monétaire. Exemple : États-Unis en 2001, baisse du taux de la Fed, baisses d\'impôts et hausse des dépenses.', mots: 'policy mix budgétaire monétaire fed 2001' },
        { titre: 'Grande Modération', quand: 'Période de faible volatilité de la production dans les économies avancées, entre les années 1980 et la crise financière de 2008.', mots: 'grande modération volatilité 2008' },
        { titre: 'Indépendance de la banque centrale', quand: "Elle permet de résister aux pressions politiques et de garder l'inflation anticipée près de la cible, ce qui empêche une spirale salaires-prix.", mots: 'indépendance banque centrale crédibilité anticipations' },
        { titre: "Règle de réaction", quand: "Chômage sous le taux stabilisant l'inflation (inflation au-dessus de la cible) : hausse du taux. Inflation sous la cible : baisse du taux.", mots: 'réaction banque centrale hausse baisse taux cible' },
        { titre: 'Contrainte de capacités', quand: "Une entreprise a plus de commandes qu'elle ne peut en honorer. Elle augmente ses marges : autre source d'inflation quand le chômage est faible.", mots: 'contrainte capacités utilisation marges' },
      ],
      cartes: [
        { recto: r`Qu'est-ce que le ciblage de l'inflation ?`, verso: r`La banque centrale ajuste les taux d'intérêt pour garder l'inflation proche d'une cible (souvent 2 %).` },
        { recto: r`Qu'est-ce que le policy mix ?`, verso: r`La combinaison de la politique budgétaire et de la politique monétaire.` },
        { recto: r`Pourquoi rendre la banque centrale indépendante ?`, verso: r`Pour qu'elle résiste aux pressions politiques et que les anticipations d'inflation restent proches de la cible.` },
        { recto: r`Qu'est-ce que la Grande Modération ?`, verso: r`La période de faible volatilité de la production, des années 1980 à la crise de 2008.` },
        { recto: r`Quel est le meilleur résultat visé par une banque centrale qui cible l'inflation ?`, verso: r`L'inflation à la cible et le chômage au taux stabilisant l'inflation (pas le plein emploi).` },
        { recto: r`Pourquoi le choc pétrolier des années 2000 n'a-t-il pas relancé l'inflation ?`, verso: r`Les anticipations sont restées ancrées : personne ne croyait à une hausse permanente, la banque centrale s'étant engagée sur sa cible.` },
      ],
    },
  ],
  questions: [
    // L'inflation et ses coûts
    { id: 'pb1', notion: 'probleme', enonce: r`Dans un pays, le taux d'inflation passe de 3 % en 2022 à 1 % en 2023. Un journaliste écrit : « les prix ont baissé en 2023 ». Il :`,
      choix: [r`a tort : c'est une désinflation, les prix ont encore monté d'environ 1 % en 2023`, r`a raison : le niveau des prix a baissé d'environ 2 %, l'écart entre 3 % et 1 %`, r`a tort : c'est une désinflation, et les prix sont restés stables en 2023`], bonne: 0,
      pourquoi: [r`Le <b>taux</b> d'inflation baisse mais reste positif : le <b>niveau</b> des prix monte encore, de 1 %.`, r`Tu confonds la baisse du taux d'inflation (2 points) et une baisse des prix. Les prix ne baissent qu'avec un taux négatif.`, r`Le mot désinflation est juste, mais une inflation de 1 % veut dire que les prix montent de 1 %, pas qu'ils sont stables.`] },
    { id: 'pb2', notion: 'probleme', enonce: r`Pays A : inflation de 5 % puis de 2 %. Pays B : inflation de −2 % puis de −0,5 %. Comment décrire ces deux années ?`,
      choix: [r`A : désinflation ; B : déflation, même si son taux d'inflation remonte`, r`A : déflation ; B : désinflation`, r`A : désinflation ; B : sortie de la déflation, les prix remontent la deuxième année`], bonne: 0,
      pourquoi: [r`Dans A, les prix montent de moins en moins vite. Dans B, le taux est négatif les deux années : les prix baissent, de moins en moins vite, comme au Japon après 2000.`, r`A ne connaît pas de baisse des prix : son taux reste positif. Et B a des prix qui baissent, c'est une déflation.`, r`Un taux qui remonte de −2 % à −0,5 % reste négatif : les prix baissent encore, seulement moins vite.`] },
    { id: 'pbg1', notion: 'probleme', enonce: r`Un ménage emprunte sur un an à un taux nominal fixe de 4 %. Tout le monde anticipait 1 % d'inflation, mais l'inflation est finalement de 5 %. Quel taux réel le ménage a-t-il vraiment payé, et qui y gagne ?`,
      choix: [r`−1 % : l'emprunteur y gagne, la banque y perd`, r`3 % : la banque gagne ce qu'elle avait prévu`, r`9 % : l'emprunteur y perd`], bonne: 0,
      pourquoi: [r`Taux réel effectif = $4 - 5 = -1\,\%$. Le ménage rembourse des euros qui achètent moins : la dette nominale pèse moins, le prêteur perd.`, r`3 % est le taux réel <b>prévu</b> ($4 - 1$). C'est l'inflation effective qui compte pour savoir ce qu'on a vraiment payé.`, r`Tu as ajouté l'inflation au lieu de la retirer. L'inflation ronge la valeur de ce que rembourse l'emprunteur.`],
      correction: [[r`Taux réel prévu, avec l'inflation anticipée.`, r`4 - 1 = 3\,\%`], [r`Taux réel effectif, avec l'inflation réalisée.`, r`r = 4 - 5 = -1\,\%`], [r`Négatif : l'inflation surprise redistribue du prêteur vers l'emprunteur.`, '']] },
    { id: 'pb3', notion: 'probleme', enonce: r`L'inflation se révèle plus forte que prévu. Qui y gagne ?`, choix: ['un ménage qui rembourse un emprunt immobilier à taux nominal fixe', 'une banque qui a prêté à taux nominal fixe', 'un retraité dont la pension est fixée en euros'], bonne: 0,
      pourquoi: [r`Sa dette reste la même en euros, mais elle pèse moins en termes réels.`, r`Le prêteur y perd : les remboursements qu'il reçoit achètent moins de biens et services.`, r`Un revenu fixé en termes nominaux achète de moins en moins quand les prix montent.`] },
    { id: 'pb4', notion: 'probleme', enonce: r`Pendant trois ans, le taux d'inflation d'un pays reste stable à 2 %. Le niveau général des prix :`, choix: ['reste constant', "augmente d'environ 2 % chaque année", "baisse, puisque l'inflation n'augmente pas"], bonne: 1,
      pourquoi: [r`Tu confonds taux stable et prix stables. Les prix ne sont constants que si l'inflation est nulle.`, r`Un taux d'inflation de 2 % veut dire que les prix montent de 2 % par an, chaque année.`, r`Les prix ne baissent qu'avec un taux d'inflation négatif (déflation).`] },
    { id: 'pb5', notion: 'probleme', enonce: r`Un pays passe de 2 % à 40 % d'inflation par an, très variable d'un mois à l'autre. Lequel de ces effets est un coût d'étiquetage ?`,
      choix: [r`un supermarché mobilise des employés chaque semaine pour changer les prix affichés en rayon`, r`un retraité dont la pension est fixée en euros achète de moins en moins de biens`, r`une entreprise ne sait plus si la hausse du prix de l'acier signale une pénurie ou une hausse générale`], bonne: 0,
      pourquoi: [r`Les coûts d'étiquetage sont les ressources utilisées pour fixer et actualiser les prix. Plus l'inflation est forte, plus il faut les changer souvent.`, r`C'est un coût réel, mais c'est un effet de <b>redistribution</b> : l'inflation prend à ceux dont le revenu est fixé en termes nominaux.`, r`C'est le brouillage des <b>prix relatifs</b> : on ne distingue plus le signal du bruit. Un autre coût de l'inflation élevée.`] },
    { id: 'pb6', notion: 'probleme', enonce: r`Les prix baissent de 1 % par an depuis plusieurs années. Un ménage, endetté à taux nominal fixe, hésite à acheter un réfrigérateur. Que prédit le cours ?`,
      choix: [r`il reporte son achat et sa dette pèse plus lourd en termes réels : il consomme moins`, r`sa dette pèse moins lourd puisque les prix baissent : il consomme plus`, r`il achète tout de suite, car la baisse des prix augmente son pouvoir d'achat`], bonne: 0,
      pourquoi: [r`Deux effets du cercle vicieux de la déflation : on attend que les biens chers soient moins chers, et la dette nominale vaut plus en biens et services.`, r`C'est l'inverse : la déflation augmente le poids réel de la dette, pour la même raison que l'inflation le réduit.`, r`Si les prix doivent encore baisser, il a intérêt à <b>attendre</b> : c'est le report d'achats, surtout pour les biens chers.`] },
    { id: 'pb7', notion: 'probleme', enonce: r`Au Japon, de 1996 à 2000, le taux d'intérêt nominal moyen est de 1,5 % et l'inflation de −1,9 % par an. Le taux d'intérêt réel vaut :`, choix: ['3,4 %', '−0,4 %', '0,4 %'], bonne: 0,
      pourquoi: [r`$1{,}5 - (-1{,}9) = 3{,}4\,\%$. En déflation, le taux réel dépasse le taux nominal.`, r`Tu as calculé $1{,}5 - 1{,}9$. L'inflation est négative : retirer $-1{,}9$ revient à ajouter 1,9.`, r`Tu as calculé $1{,}9 - 1{,}5$. La formule est : taux nominal moins inflation, avec une inflation de $-1{,}9$.`],
      correction: [[r`Équation de Fisher.`, r`r = i - \pi`], [r`L'inflation est négative : attention au double signe moins.`, r`r = 1{,}5 - (-1{,}9) = 1{,}5 + 1{,}9 = 3{,}4\,\%`]] },
    { id: 'pb8', notion: 'probleme', enonce: r`Selon le manuel, pourquoi un peu d'inflation « graisse les rouages » du marché du travail ?`, choix: ['le salaire réel peut baisser sans baisse du salaire nominal', 'le salaire réel de tous les salariés augmente', "les entreprises n'ont plus à modifier leurs prix"], bonne: 0,
      pourquoi: [r`Une légère baisse du salaire réel passe inaperçue, alors que tout le monde remarque une baisse du salaire nominal. Les ajustements entre secteurs se font plus facilement.`, r`L'inflation ne fait pas monter les salaires réels : elle permet au contraire à certains de baisser discrètement.`, r`C'est l'inverse : avec de l'inflation, on change les prix plus souvent (coûts d'étiquetage).`] },
    { id: 'pbg2', notion: 'probleme', gen: () => {
      const [p, bon, d1, d2] = tirer([[10, 121, 120, 110], [20, 144, 140, 120], [50, 225, 200, 150]]);
      return { enonce: r`L'indice des prix vaut 100. L'inflation est de ${p} % par an pendant deux ans. À la fin de la deuxième année, l'indice vaut :`,
        choix: [`${bon}`, `${d1}`, `${d2}`], bonne: 0,
        pourquoi: [r`Année 1 : 100 devient ${d2}. Année 2 : ${p} % de ${d2} font ${bon - d2}, donc ${bon}.`, r`Tu as ajouté deux fois ${p} points. La deuxième année, les ${p} % s'appliquent à un niveau déjà monté à ${d2}.`, r`C'est l'indice au bout d'<b>un</b> an. Il faut appliquer encore ${p} % la deuxième année.`],
        correction: [[r`Première année : on ajoute ${p} % de 100.`, r`100 + ${p} = ${d2}`], [r`Deuxième année : on ajoute ${p} % de ${d2}, soit ${bon - d2}.`, r`${d2} + ${bon - d2} = ${bon}`]] };
    } },
    { id: 'pb9', notion: 'probleme', enonce: r`Une inflation élevée gêne les décisions économiques surtout parce que :`, choix: ['elle est aussi volatile, ce qui brouille le signal envoyé par les prix relatifs', 'elle fait baisser tous les salaires nominaux', 'elle augmente la valeur réelle des dettes'], bonne: 0,
      pourquoi: [r`On ne sait plus si un prix monte parce que le bien est devenu plus rare ou simplement parce que tout augmente.`, r`Avec de l'inflation, les salaires nominaux ont plutôt tendance à monter.`, r`C'est l'inverse : l'inflation <b>réduit</b> la valeur réelle des dettes. C'est la déflation qui l'augmente.`] },
    { id: 'pbo1', notion: 'probleme', ouverte: true, enonce: r`Distinguez l'inflation, la déflation et la désinflation.`,
      modele: r`L'inflation est une hausse du niveau général des prix, mesurée en général sur un an. La déflation est une baisse du niveau général des prix : le taux d'inflation est négatif. La désinflation est une baisse du taux d'inflation : les prix continuent de monter, mais moins vite. Par exemple, une inflation qui passe de 6 % à 2 % est une désinflation, pas une déflation.`,
      attendu: [r`Inflation : <b>hausse du niveau général</b> des prix.`, r`Déflation : <b>baisse du niveau</b> des prix (taux négatif).`, r`Désinflation : <b>baisse du taux</b> d'inflation, les prix montent encore.`, r`Un exemple ou la distinction explicite entre niveau et taux.`] },
    { id: 'pbo2', notion: 'probleme', ouverte: true, enonce: r`Qui gagne et qui perd quand l'inflation est élevée ? Appuyez-vous sur la notion de taux d'intérêt réel.`,
      modele: r`Le taux d'intérêt réel est le taux nominal moins l'inflation (équation de Fisher). Quand l'inflation monte alors que le taux nominal est fixe, le taux réel baisse. Les emprunteurs qui ont une dette nominale y gagnent : leur dette reste la même en euros mais pèse moins en termes réels. Les prêteurs à taux fixe y perdent, car ce qu'on leur rembourse achète moins de biens. Ceux dont le revenu est fixé en termes nominaux, comme les retraités, y perdent aussi.`,
      attendu: [r`Taux réel = taux nominal − inflation.`, r`Gagnants : les <b>emprunteurs</b> à dette nominale.`, r`Perdants : les <b>prêteurs</b> à taux fixe et les <b>revenus nominaux fixes</b> (retraités).`] },
    { id: 'pbo3', notion: 'probleme', ouverte: true, enonce: r`Expliquez pourquoi une déflation durable est dangereuse pour l'économie.`,
      modele: r`Quand les prix baissent, les ménages reportent leurs achats, surtout de biens chers, car ils s'attendent à payer moins plus tard. La déflation augmente aussi le poids réel des dettes, ce qui pousse les ménages endettés à moins consommer. La consommation baisse, donc la demande agrégée et l'activité baissent. Des dépenses plus faibles font encore baisser les prix : c'est un cercle vicieux de baisse des prix et de stagnation, comme au Japon entre 1995 et 2015.`,
      attendu: [r`Le <b>report de la consommation</b> (biens moins chers demain).`, r`La hausse du <b>poids réel de la dette</b>.`, r`La baisse de la demande agrégée et le <b>cercle vicieux</b>.`, r`Un exemple : le Japon.`] },

    // L'inflation, un conflit de partage
    { id: 'cf1', notion: 'conflit', enonce: r`Au niveau d'emploi actuel, les salariés réclament un salaire réel égal à 75 % de la production par travailleur. La marge que veulent les entreprises ne leur en laisse que 70 %. Selon le modèle :`,
      choix: [r`les revendications dépassent le gâteau : une spirale salaires-prix démarre`, r`les entreprises baissent leurs prix pour garder leurs clients, et l'écart se referme`, r`l'emploi baisse aussitôt jusqu'à rendre les revendications compatibles, sans inflation`], bonne: 0,
      pourquoi: [r`Salariés et propriétaires réclament à eux tous 105 % de la production : c'est un conflit de partage. Les RH relèvent les salaires, le marketing relève les prix pour garder la marge, et ainsi de suite.`, r`À marge voulue inchangée, le marketing relève au contraire les prix quand les salaires montent. Personne ne renonce à sa part.`, r`Le modèle part d'un emploi donné : à ce niveau, l'incompatibilité se traduit par de l'inflation. Le chômage ne change que si la demande agrégée change.`] },
    { id: 'cf2', notion: 'conflit', enonce: r`La courbe des salaires indique :`, choix: ['le salaire réel qui résulte des prix choisis par les entreprises pour maximiser leur profit', "le salaire réel nécessaire, à chaque niveau d'emploi, pour inciter les salariés à travailler dur", 'le salaire nominal minimum fixé par le gouvernement'], bonne: 1,
      pourquoi: [r`C'est la définition de la courbe des <b>prix</b>.`, r`Plus l'emploi est élevé, plus ce salaire réel est élevé : la courbe monte.`, r`La courbe porte sur le salaire <b>réel</b> et vient du comportement des entreprises (service RH), pas de la loi.`] },
    { id: 'cf3', notion: 'conflit', enonce: r`Les marchés des biens deviennent moins concurrentiels. Sur le graphique du marché du travail :`, choix: ['la courbe des prix se déplace vers le bas', 'la courbe des prix se déplace vers le haut', 'la courbe des salaires se déplace vers le bas'], bonne: 0,
      pourquoi: [r`Les entreprises fixent une marge plus élevée : le salaire réel compatible avec cette marge est plus bas.`, r`La courbe des prix monterait si la concurrence augmentait (marges plus faibles).`, r`La concurrence entre entreprises joue sur les marges, donc sur la courbe des prix, pas sur la courbe des salaires.`] },
    { id: 'cf4', notion: 'conflit', enonce: r`Les syndicats deviennent plus puissants. Sur le graphique du marché du travail :`, choix: ['on se déplace le long de la courbe des salaires', 'la courbe des prix se déplace vers le haut', 'la courbe des salaires se déplace vers le haut'], bonne: 2,
      pourquoi: [r`Un déplacement le long de la courbe vient d'une variation de l'emploi (cycle économique), pas d'un changement des institutions.`, r`La courbe des prix dépend des marges des entreprises, pas du pouvoir des syndicats.`, r`À chaque niveau d'emploi, les salariés obtiennent un salaire réel plus élevé : toute la courbe monte.`] },
    { id: 'cf5', notion: 'conflit', enonce: r`Pendant une phase haute du cycle économique, l'emploi augmente. Le pouvoir de négociation des salariés augmente :`, choix: ['par un déplacement le long de la courbe des salaires', 'par un déplacement vers le haut de la courbe des salaires', 'par un déplacement vers le bas de la courbe des prix'], bonne: 0,
      pourquoi: [r`La courbe ne bouge pas : c'est l'emploi qui augmente, donc on monte le long de la courbe.`, r`La courbe elle-même ne monte que si les institutions changent (syndicats, assurance chômage).`, r`La courbe des prix descend quand les entreprises gagnent du pouvoir face aux consommateurs.`] },
    { id: 'cf6', notion: 'conflit', enonce: r`Année 1 : les salaires nominaux montent de 5 % et les prix de 3 %. Année 2 : les salaires nominaux montent de 3 % et les prix de 5 %. Sur les deux ans, le salaire réel a :`,
      choix: [r`à peu près pas changé`, r`augmenté d'environ 2 %`, r`augmenté d'environ 8 %`], bonne: 0,
      pourquoi: [r`Le salaire réel gagne environ 2 % l'année 1 et les reperd l'année 2 : $\dfrac{1{,}05 \times 1{,}03}{1{,}03 \times 1{,}05} = 1$. C'est ce qui se passe dans une spirale : chaque camp rattrape l'autre.`, r`Tu n'as compté que l'année 1. L'année 2, les prix montent plus vite que les salaires : le gain est perdu.`, r`8 % est la hausse des salaires <b>nominaux</b> (5 + 3). Le salaire réel compare salaires et prix.`],
      correction: [[r`Salaire réel = salaire nominal / prix.`, r`\dfrac{W}{P}`], [r`Sur deux ans, les deux ont été multipliés par les mêmes facteurs.`, r`\dfrac{1{,}05 \times 1{,}03}{1{,}03 \times 1{,}05} = 1`]] },
    { id: 'cf7', notion: 'conflit', enonce: r`Phillips (1958) observe, au Royaume-Uni de 1861 à 1913, une relation entre chômage et inflation des salaires. Quelle explication est celle du modèle du cours ?`,
      choix: [r`quand le chômage est faible, perdre son emploi coûte moins cher : il faut des hausses de salaire plus fortes pour que les salariés travaillent efficacement`, r`quand les salaires montent vite, les entreprises embauchent davantage, ce qui fait baisser le chômage`, r`quand le chômage est faible, les salaires montent peu : les entreprises n'ont plus besoin d'attirer des candidats`], bonne: 0,
      pourquoi: [r`C'est le mouvement le long de la courbe des salaires : plus d'emploi, plus de pouvoir de négociation des salariés, salaires nominaux en hausse.`, r`Le sens de la causalité est inversé : dans le modèle, c'est l'emploi (via la demande agrégée) qui pousse les salaires, et des salaires plus élevés n'incitent pas à embaucher.`, r`C'est le contraire de ce que montre le nuage : les années de chômage faible sont celles où les salaires montent <b>vite</b>.`] },
    { id: 'cf8', notion: 'conflit', enonce: r`Le pouvoir de négociation des salariés a augmenté une fois, puis ne change plus. L'inflation continue pourtant. Pourquoi ?`, choix: ['la courbe des salaires continue de monter chaque année', "l'économie n'est plus au croisement des deux courbes, qui ne bougent plus", 'la courbe des prix continue de descendre chaque année'], bonne: 1,
      pourquoi: [r`Après le changement initial, la courbe des salaires ne bouge plus.`, r`Tant que le salaire réel demandé dépasse celui que les marges permettent, salaires et prix se poursuivent.`, r`La courbe des prix ne bouge pas : les marges n'ont pas changé.`] },
    { id: 'cf9', notion: 'conflit', enonce: r`Pendant un boom, les RH relèvent les salaires nominaux de 3 % pour atteindre la courbe des salaires. Le marketing relève ensuite les prix de 3 % pour revenir sur la courbe des prix. L'année suivante, si l'emploi ne change pas :`,
      choix: [r`les RH relèvent encore les salaires, car le salaire réel est retombé sous la courbe des salaires`, r`plus rien ne bouge : chaque camp a obtenu ce qu'il voulait`, r`les prix baissent, car le marketing a monté les prix plus que nécessaire`], bonne: 0,
      pourquoi: [r`La hausse des prix a annulé celle des salaires : le salaire réel n'a pas bougé et l'écart de négociation est toujours là. C'est la spirale salaires-prix.`, r`Les deux camps ne peuvent pas être satisfaits en même temps : le salaire réel ne peut pas être à la fois sur les deux courbes.`, r`Le marketing a seulement maintenu sa marge, comme le modèle le suppose : les prix ont monté du même pourcentage que les coûts.`] },
    { id: 'cf10', notion: 'conflit', enonce: r`Le marché du travail est à l'équilibre (croisement des deux courbes) et personne n'anticipe d'inflation. Le niveau des prix :`, choix: ['est constant', 'monte, car les entreprises font des profits', 'baisse, car il reste du chômage'], bonne: 0,
      pourquoi: [r`Salaire réel et profit par travailleur font exactement la production par travailleur : personne n'a de raison de changer ses salaires ou ses prix.`, r`Les profits existent à l'équilibre, mais ils sont compatibles avec les salaires : aucune pression sur les prix.`, r`Il y a toujours du chômage à l'équilibre. Les prix ne baissent que si le chômage <b>dépasse</b> ce niveau.`] },
    { id: 'cfo1', notion: 'conflit', ouverte: true, enonce: r`Expliquez comment une baisse de la concurrence sur les marchés des biens peut déclencher une spirale salaires-prix.`,
      modele: r`Avec moins de concurrence, les entreprises peuvent fixer une marge plus élevée : elles augmentent leurs prix, ce qui déplace la courbe des prix vers le bas. Le salaire réel des salariés baisse. Mécontents, ils perdent leur motivation, et le service RH augmente les salaires nominaux pour rétablir le salaire réel. Cette hausse augmente les coûts, donc les entreprises relèvent à nouveau leurs prix pour garder leur marge. Le processus continue tant que les entreprises peuvent maintenir leurs marges et que les salariés ont assez de pouvoir pour exiger leur salaire réel.`,
      attendu: [r`Moins de concurrence, donc <b>marge plus élevée</b> et hausse des prix (courbe des prix vers le bas).`, r`<b>Baisse du salaire réel</b>, puis hausse des salaires nominaux par les RH.`, r`Hausse des coûts, donc <b>nouvelle hausse des prix</b> : la boucle.`, r`La condition : chaque camp garde assez de pouvoir pour maintenir sa revendication.`] },
    { id: 'cfo2', notion: 'conflit', ouverte: true, enonce: r`Citez les trois causes d'inflation du modèle et précisez, pour chacune, ce qui se passe sur le graphique du marché du travail.`,
      modele: r`Première cause : le pouvoir des propriétaires augmente face aux consommateurs, par exemple avec moins de concurrence ; la courbe des prix se déplace vers le bas. Deuxième cause : le pouvoir des salariés augmente face aux propriétaires, par exemple avec des syndicats plus puissants ; la courbe des salaires se déplace vers le haut. Troisième cause : l'emploi augmente pendant une phase haute du cycle ; on se déplace le long de la courbe des salaires, sans qu'elle bouge. Dans les trois cas, les revendications des deux camps deviennent incompatibles.`,
      attendu: [r`Moins de concurrence : <b>courbe des prix vers le bas</b>.`, r`Syndicats plus puissants : <b>courbe des salaires vers le haut</b>.`, r`Emploi plus élevé : <b>déplacement le long</b> de la courbe des salaires.`] },

    // Écart de négociation et courbe de Phillips
    { id: 'ph1', notion: 'phillips', enonce: r`Au niveau d'emploi actuel, l'écart de négociation vaut 3 %. Le boom continue et l'emploi augmente encore. L'écart de négociation :`,
      choix: [r`augmente : on monte le long de la courbe des salaires, la courbe des prix ne bouge pas`, r`reste à 3 % : aucune des deux courbes ne se déplace`, r`diminue : avec plus d'emploi, les entreprises produisent plus et la courbe des prix monte`], bonne: 0,
      pourquoi: [r`L'écart est la distance verticale entre la courbe des salaires et la courbe des prix. Plus d'emploi, c'est un salaire réel plus élevé sur la courbe des salaires : l'écart grandit, l'inflation aussi.`, r`Les courbes ne bougent pas, mais le point change : l'écart dépend du niveau d'emploi auquel on le mesure.`, r`Une hausse de l'emploi ne déplace pas la courbe des prix : elle bouge avec la concurrence (la marge), pas avec le cycle.`] },
    { id: 'phg1', notion: 'phillips', gen: () => {
      const [ps, ws, bon, diff] = tirer([[50, 51, 2, 1], [50, 52, 4, 2], [200, 204, 2, 4], [200, 208, 4, 8], [200, 202, 1, 2]]);
      return { enonce: r`Au niveau d'emploi actuel, le salaire réel vaut ${ps} sur la courbe des prix et ${ws} sur la courbe des salaires. L'écart de négociation est de :`,
        choix: [`${bon} %`, `${diff} %`, `−${bon} %`], bonne: 0,
        pourquoi: [r`$(${ws} - ${ps}) / ${ps} = ${diff} / ${ps} = ${bon}\,\%$.`, r`Tu as pris la différence brute (${diff}). Il faut la rapporter au salaire de la courbe des prix : ${diff} sur ${ps}.`, r`Le signe est inversé : la courbe des salaires est <b>au-dessus</b> de la courbe des prix, l'écart est positif.`],
        correction: [[r`On calcule la différence entre les deux salaires réels.`, r`${ws} - ${ps} = ${diff}`], [r`On la rapporte au salaire de la courbe des prix.`, r`\dfrac{${diff}}{${ps}} = ${bon}\,\%`], [r`L'écart est positif : salaires et prix vont monter.`, '']] };
    } },
    { id: 'ph2', notion: 'phillips', enonce: r`Le chômage passe sous son niveau d'équilibre. L'écart de négociation devient :`, choix: ['négatif, et les prix baissent', 'positif, et les prix montent', 'nul, et les prix sont stables'], bonne: 1,
      pourquoi: [r`C'est le cas d'un chômage <b>au-dessus</b> de l'équilibre (récession).`, r`Avec peu de chômage, le salaire réel demandé dépasse celui que les marges permettent.`, r`L'écart n'est nul qu'à l'équilibre du marché du travail.`] },
    { id: 'ph3', notion: 'phillips', enonce: r`Au niveau d'emploi actuel, le salaire réel vaut 40 sur la courbe des prix et 41 sur la courbe des salaires. Personne n'anticipe d'inflation. Cette année :`,
      choix: [r`salaires nominaux et prix montent de 2,5 % ; le salaire réel reste à 40`, r`salaires nominaux et prix montent de 1 % ; le salaire réel reste à 40`, r`les salaires nominaux montent de 2,5 % et les prix ne bougent pas : le salaire réel passe à 41`], bonne: 0,
      pourquoi: [r`Écart de négociation : $1/40 = 2{,}5\,\%$. Les RH relèvent les salaires de 2,5 %, le marketing relève les prix d'autant pour garder sa marge : le salaire réel ne bouge pas.`, r`1 est l'écart en points de salaire. En pourcentage, c'est 1 sur 40, soit 2,5 %.`, r`Tu as oublié le marketing : à marge inchangée, les prix suivent les coûts. Le salaire réel retombe sur la courbe des prix.`],
      correction: [[r`L'écart de négociation en pourcentage.`, r`\dfrac{41 - 40}{40} = 2{,}5\,\%`], [r`Les salaires montent de l'écart, les prix suivent.`, r`\pi = 2{,}5\,\%`]] },
    { id: 'ph4', notion: 'phillips', enonce: r`Pourquoi les RH doivent-ils relever les salaires quand le chômage est faible ?`, choix: ['les entreprises font plus de profits et choisissent de les partager', "perdre son emploi coûte moins cher au salarié : il faut le payer plus pour qu'il travaille efficacement", 'le gouvernement relève le salaire minimum pendant les booms'], bonne: 1,
      pourquoi: [r`Le modèle ne repose pas sur la générosité : le salaire sert à motiver.`, r`Avec peu de chômage, un salarié licencié retrouve vite un emploi. La menace de perdre son poste pèse moins.`, r`Le salaire minimum n'intervient pas dans ce mécanisme.`] },
    { id: 'ph5', notion: 'phillips', enonce: r`Deux économies ont le même chômage d'équilibre, 6 %. La première a 4 % de chômage, la seconde 8 %. Personne n'anticipe d'inflation. Dans laquelle le niveau des prix baisse-t-il ?`,
      choix: [r`dans celle à 8 % : chômage au-dessus de l'équilibre, écart de négociation négatif`, r`dans celle à 4 % : avec plus d'emploi, on produit plus et les prix baissent`, r`dans aucune : les prix ne baissent que si les salaires nominaux baissent, ce que les salariés refusent`], bonne: 0,
      pourquoi: [r`Chômage élevé : la courbe des salaires est sous la courbe des prix. Les RH baissent les salaires nominaux, le marketing suit : déflation.`, r`C'est l'inverse : moins de chômage, plus de pouvoir de négociation, écart positif, inflation.`, r`Dans le modèle, avec un écart négatif, salaires et prix baissent (la spirale joue à l'envers). La résistance aux baisses de salaire nominal est un autre argument du manuel, pour viser un peu d'inflation.`] },
    { id: 'ph6', notion: 'phillips', enonce: r`Dans le modèle sans inflation anticipée (section 15.3 du manuel), l'inflation est nulle quand :`, choix: ['le chômage est nul', "le chômage est à son niveau d'équilibre du marché du travail", 'la demande agrégée est à son maximum'], bonne: 1,
      pourquoi: [r`Un chômage nul n'existe pas dans le modèle, et plus le chômage est bas, plus l'écart de négociation est grand.`, r`À l'équilibre (6 % dans l'exemple), l'écart de négociation est nul : les prix sont stables.`, r`Une demande agrégée très forte fait baisser le chômage : c'est là que l'inflation est la plus forte.`] },
    { id: 'ph7', notion: 'phillips', enonce: r`Un plan de relance augmente la demande agrégée. Quel enchaînement est celui du modèle ?`,
      choix: [r`production en hausse, chômage en baisse, montée le long de la courbe des salaires, écart de négociation positif, salaires puis prix en hausse`, r`production en hausse, chômage en baisse, déplacement de la courbe des salaires vers le haut, salaires puis prix en hausse`, r`production en hausse, prix en hausse car la demande dépasse l'offre, puis salaires en hausse, puis chômage en baisse`], bonne: 0,
      pourquoi: [r`On relie trois modèles : multiplicateur (production), marché du travail (écart de négociation), courbe de Phillips (inflation).`, r`Un boom ne déplace pas la courbe des salaires : on se déplace <b>le long</b> de cette courbe. Elle ne monte que si le pouvoir des salariés change (syndicats, assurance chômage).`, r`Dans le modèle, les prix suivent les coûts : ce sont d'abord les salaires qui montent, parce que le chômage a baissé. L'ordre est inversé.`] },
    { id: 'ph8', notion: 'phillips', enonce: r`Le décideur public lit la courbe de Phillips comme un menu. Son idéal F combine l'inflation à la cible et le plein emploi. Pourquoi retient-il un autre point de la courbe ?`,
      choix: [r`F n'est pas sur la courbe de Phillips : se rapprocher du plein emploi impose une inflation au-dessus de la cible`, r`F est sur la courbe, mais l'atteindre exigerait un taux d'intérêt négatif`, r`F n'est pas sur la courbe : le plein emploi exigerait une déflation`], bonne: 0,
      pourquoi: [r`La courbe de Phillips est l'ensemble des possibles. Il choisit le point de la courbe situé sur la courbe d'indifférence la plus proche de F : un compromis entre emploi et inflation.`, r`Le problème n'est pas l'instrument : F n'appartient pas à l'ensemble des possibles.`, r`Le long de la courbe, plus d'emploi va avec <b>plus</b> d'inflation, pas avec une déflation.`] },
    { id: 'ph9', notion: 'phillips', enonce: r`Récession : l'écart de négociation vaut −1 % et s'y maintient. Sans inflation anticipée, l'indice des prix part de 100. Au bout de deux ans, il vaut environ :`, choix: ['98', '100', '102'], bonne: 0,
      pourquoi: [r`Les prix baissent de 1 % par an : 100, puis 99, puis environ 98.`, r`Les prix ne sont stables que si l'écart est nul. Ici il est négatif.`, r`Tu as pris l'écart pour positif. Un écart négatif fait <b>baisser</b> les prix.`],
      correction: [[r`Sans inflation anticipée, l'inflation est égale à l'écart de négociation.`, r`\pi = -1\,\%`], [r`Première année.`, r`100 \rightarrow 99`], [r`Deuxième année : 1 % de 99, c'est 0,99.`, r`99 \rightarrow 98{,}01 \approx 98`]] },
    { id: 'ph10', notion: 'phillips', enonce: r`Pourquoi, dans le modèle sans inflation anticipée, l'inflation est-elle égale à l'écart de négociation ?`,
      choix: [r`les salaires montent de l'écart pour atteindre la courbe des salaires ; ce sont les seuls coûts et la marge ne change pas, donc les prix montent du même pourcentage`, r`les entreprises montent leurs prix de l'écart pour que le salaire réel rejoigne la courbe des salaires`, r`les prix montent du double de l'écart : une fois pour suivre les salaires, une fois pour reconstituer la marge`], bonne: 0,
      pourquoi: [r`Inflation = hausse des coûts unitaires = hausse des salaires = écart de négociation.`, r`Les prix montent, mais pour garder la marge, donc pour <b>éloigner</b> le salaire réel de la courbe des salaires, pas pour l'en rapprocher.`, r`À marge constante, les prix montent exactement comme les coûts : une seule fois le pourcentage de la hausse des salaires.`] },
    { id: 'pho1', notion: 'phillips', ouverte: true, enonce: r`Définissez l'écart de négociation et expliquez son lien avec l'inflation.`,
      modele: r`L'écart de négociation est la différence entre le salaire réel que les entreprises doivent offrir pour motiver les salariés (courbe des salaires) et le salaire réel qui leur laisse la marge maximisant leur profit (courbe des prix). Quand le chômage est sous son niveau d'équilibre, l'écart est positif : les revendications des salariés et des propriétaires dépassent la production par travailleur. Les RH augmentent les salaires, le marketing augmente les prix du même pourcentage : il y a inflation. Si l'écart est négatif (chômage élevé), les prix baissent. S'il est nul, le niveau des prix est constant.`,
      attendu: [r`La définition : écart entre le salaire réel de la <b>courbe des salaires</b> et celui de la <b>courbe des prix</b>.`, r`Écart <b>positif</b> quand le chômage est sous l'équilibre : inflation.`, r`Écart <b>négatif</b> : déflation ; écart nul : prix stables.`, r`Le mécanisme : hausse des salaires, puis des prix.`] },
    { id: 'pho2', notion: 'phillips', ouverte: true, enonce: r`Expliquez pourquoi une hausse de la demande agrégée fait monter l'inflation. Illustrez avec le modèle.`,
      modele: r`Dans le modèle du multiplicateur, une hausse de la demande agrégée augmente la production et l'emploi : le chômage passe sous son niveau d'équilibre. Sur le marché du travail, perdre son emploi coûte alors moins cher, donc les RH doivent relever les salaires pour motiver les salariés : un écart de négociation positif apparaît. Les coûts montent et, à marge inchangée, le marketing relève les prix. Sur la courbe de Phillips, l'économie se déplace vers un chômage plus faible et une inflation plus forte. Tant que le chômage reste bas, la spirale salaires-prix se poursuit.`,
      attendu: [r`Demande agrégée en hausse : <b>production et emploi en hausse</b>, chômage en baisse.`, r`<b>Écart de négociation positif</b> : les RH relèvent les salaires.`, r`Les entreprises <b>répercutent</b> la hausse des coûts dans les prix.`, r`Lecture sur la <b>courbe de Phillips</b> : moins de chômage, plus d'inflation.`] },
    { id: 'pho3', notion: 'phillips', ouverte: true, enonce: r`Pourquoi dit-on que la courbe de Phillips place le décideur public devant un arbitrage ?`,
      modele: r`Le décideur public préfère à la fois un chômage faible et une inflation faible. Or, le long de la courbe de Phillips, les deux varient en sens inverse : réduire le chômage suppose d'accepter plus d'inflation, et réduire l'inflation suppose d'accepter plus de chômage. La hausse de l'inflation est donc le coût d'opportunité d'une baisse du chômage. La courbe apparaît comme un ensemble des possibles, sur lequel il choisit le point qui correspond le mieux à ses préférences.`,
      attendu: [r`Les <b>préférences</b> : chômage faible et inflation faible.`, r`La <b>contrainte</b> : relation inverse entre les deux le long de la courbe.`, r`L'idée de <b>coût d'opportunité</b> ou d'ensemble des possibles.`] },

    // Les anticipations d'inflation
    { id: 'ang1', notion: 'anticipations', enonce: r`L'inflation est stable à 3 %, le chômage au taux stabilisant l'inflation. La banque centrale annonce une cible de 1 % et tout le monde la croit : l'inflation anticipée tombe à 1 %. Le chômage ne bouge pas. L'inflation devient :`,
      choix: [r`1 %, sans hausse du chômage`, r`3 % : tant que le chômage ne monte pas, l'inflation ne peut pas baisser`, r`1 %, mais seulement si le chômage monte de 2 points`], bonne: 0,
      pourquoi: [r`Inflation = inflation anticipée + écart = $1 + 0 = 1\,\%$. C'est la deuxième voie du modèle : faire baisser l'inflation anticipée. D'où l'importance d'une banque centrale crédible.`, r`Un chômage plus élevé n'est qu'une des deux voies. Ici, l'inflation anticipée baisse directement.`, r`La hausse du chômage n'est nécessaire que si les anticipations, elles, ne baissent pas.`],
      correction: [[r`On applique la relation du cours.`, r`\pi = \pi^{e} + \text{écart}`], [r`Chômage au taux stabilisant : écart nul.`, r`\pi = 1 + 0 = 1\,\%`]] },
    { id: 'ang2', notion: 'anticipations', gen: () => {
      const a = entier(2, 4), e = tirer([1, 2, 3]), n = tirer([2, 3]);
      return { enonce: r`L'inflation est stable à ${a} %. Le chômage passe alors sous le taux stabilisant l'inflation : un écart de négociation de ${e} % apparaît l'année 1 et se maintient. Chaque année, l'inflation anticipée est l'inflation de l'année précédente. Quelle est l'inflation de l'année ${n} ?`,
        choix: [`${a + n * e} %`, `${a + e} %`, `${a + (n + 1) * e} %`], bonne: 0,
        pourquoi: [r`L'inflation gagne ${e} point${e > 1 ? 's' : ''} par an : ${a} % au départ, puis ${Array.from({ length: n }, (_, k) => a + (k + 1) * e + ' %').join(', puis ')}.`, r`C'est l'inflation de l'année 1. Ensuite les anticipations montent, et l'écart s'ajoute de nouveau chaque année.`, r`Tu as compté une année de trop : c'est l'inflation de l'année ${n + 1}.`],
        correction: [[r`Chaque année : inflation = inflation de l'année précédente + écart.`, ''], ...Array.from({ length: n }, (_, k) => [r`Année ${k + 1}.`, r`${a + k * e} + ${e} = ${a + (k + 1) * e}\,\%`])] };
    } },
    { id: 'an1', notion: 'anticipations', enonce: r`Le taux de chômage stabilisant l'inflation est le taux de chômage pour lequel :`, choix: ["l'inflation est nulle", "l'inflation est constante", 'tous ceux qui veulent travailler ont un emploi'], bonne: 1,
      pourquoi: [r`Pas forcément : à ce taux, l'inflation peut rester à 3 % par an. Elle est stable, pas nulle.`, r`C'est le chômage de l'équilibre du marché du travail : l'écart de négociation y est nul, donc l'inflation ne bouge plus.`, r`Ce serait le plein emploi. Le taux stabilisant l'inflation comporte toujours du chômage (6 % dans l'exemple).`] },
    { id: 'an2', notion: 'anticipations', enonce: r`Depuis 1966, aux États-Unis, le chômage est stable vers 3,7 %, mais l'inflation est passée de 3,0 % à 4,2 %. Comment Friedman l'interprète-t-il en 1967 ?`,
      choix: [r`le chômage est maintenu sous le taux stabilisant l'inflation : l'inflation anticipée s'ajuste et l'inflation accélère`, r`un choc pétrolier a déplacé la courbe de Phillips vers le haut`, r`l'économie glisse le long d'une courbe de Phillips stable`], bonne: 0,
      pourquoi: [r`C'est sa thèse : l'arbitrage est temporaire. Un chômage « trop bas » donne une inflation <b>croissante</b>.`, r`Les chocs pétroliers arrivent en 1973 et 1979. En 1967, la courbe monte à cause des anticipations.`, r`Glisser le long d'une courbe stable suppose que le chômage change. Ici il est stable et l'inflation monte : c'est la courbe qui se déplace.`] },
    { id: 'an3', notion: 'anticipations', enonce: r`Un gouvernement maintient durablement le chômage sous le taux stabilisant l'inflation. Dans le modèle, l'inflation :`, choix: ['est plus élevée, mais stable', 'augmente année après année', 'revient peu à peu à zéro'], bonne: 1,
      pourquoi: [r`Ce serait vrai si les anticipations ne bougeaient pas. Mais elles suivent l'inflation passée.`, r`L'écart de négociation reste positif et s'ajoute chaque année à une inflation anticipée de plus en plus haute.`, r`L'inflation ne recule que si l'écart de négociation est négatif, donc avec un chômage élevé.`] },
    { id: 'an4', notion: 'anticipations', enonce: r`L'inflation anticipée passe de 2 % à 5 %. La banque centrale veut que l'inflation reste à 2 % cette année. Le chômage doit :`,
      choix: [r`passer au-dessus du taux stabilisant l'inflation, assez pour créer un écart de négociation de −3 %`, r`rester au taux stabilisant l'inflation, le seul niveau où l'inflation est stable`, r`passer sous le taux stabilisant l'inflation`], bonne: 0,
      pourquoi: [r`$2 = 5 + \text{écart}$, donc l'écart doit valoir −3 % : il faut un chômage au-dessus de l'équilibre. La courbe de Phillips est montée de 3 points.`, r`Au taux stabilisant, l'écart est nul : l'inflation serait de 5 %, stable mais au-dessus de 2 %.`, r`Un chômage plus bas donne un écart positif : l'inflation dépasserait 5 %.`],
      correction: [[r`On cherche l'écart qui donne 2 %.`, r`2 = 5 + \text{écart}`], [r`Écart nécessaire.`, r`\text{écart} = -3\,\%`]] },
    { id: 'an5', notion: 'anticipations', enonce: r`Le marché du travail est à l'équilibre et tout le monde anticipe 3 % d'inflation. L'inflation sera :`, choix: ['nulle', 'de 3 %, et stable', 'croissante, au-delà de 3 %'], bonne: 1,
      pourquoi: [r`L'équilibre annule l'écart de négociation, pas l'inflation anticipée : salaires et prix montent de 3 %.`, r`Inflation = 3 % + 0 % = 3 %, année après année.`, r`L'inflation n'accélère que si l'écart de négociation est positif. À l'équilibre il est nul.`] },
    { id: 'an6', notion: 'anticipations', enonce: r`Dans le modèle, l'inflation anticipée est l'inflation de l'année précédente. L'inflation a été de 2 % pendant des années, puis de 6 % l'an dernier, à cause d'un boom. Cette année, le chômage revient au taux stabilisant l'inflation. L'inflation sera de :`,
      choix: [r`6 %`, r`2 %`, r`4 %`], bonne: 0,
      pourquoi: [r`L'inflation anticipée vaut 6 % et l'écart est nul : $6 + 0 = 6\,\%$. Le chômage d'équilibre stabilise l'inflation à son niveau, il ne la fait pas redescendre.`, r`Revenir au taux stabilisant arrête l'accélération, mais l'inflation reste au niveau atteint. Pour revenir à 2 %, il faudrait un écart négatif.`, r`Les anticipations ne sont pas une moyenne : dans le modèle, elles reprennent l'inflation de l'année précédente.`],
      correction: [[r`Inflation anticipée : celle de l'an dernier.`, r`\pi^{e} = 6\,\%`], [r`Chômage au taux stabilisant : écart nul.`, r`\pi = 6 + 0 = 6\,\%`]] },
    { id: 'an7', notion: 'anticipations', enonce: r`Le chômage tombe de 6 % à 3 %. Quand la courbe de Phillips se déplace-t-elle vers le haut ?`, choix: ['immédiatement, au moment où le chômage baisse', "à la période suivante, quand l'inflation passée a fait monter l'inflation anticipée", 'jamais : seul le point se déplace le long de la courbe'], bonne: 1,
      pourquoi: [r`Dans un premier temps, on glisse le long de la courbe (de 3 % à 5 % d'inflation dans l'exemple).`, r`C'est la hausse de l'inflation anticipée (de 3 % à 5 %) qui déplace la courbe.`, r`Si le chômage reste bas, les anticipations montent et la courbe finit par se déplacer.`] },
    { id: 'an8', notion: 'anticipations', enonce: r`Le chômage reste durablement au-dessus du taux stabilisant l'inflation. Dans le modèle, l'inflation :`, choix: ['diminue année après année', 'reste stable', 'augmente année après année'], bonne: 0,
      pourquoi: [r`L'écart de négociation est négatif : chaque année l'inflation passe sous l'inflation anticipée, qui recule à son tour.`, r`L'inflation n'est stable qu'au taux de chômage stabilisant l'inflation.`, r`C'est le cas d'un chômage <b>inférieur</b> au taux stabilisant l'inflation.`] },
    { id: 'an9', notion: 'anticipations', enonce: r`Aux États-Unis, entre les années 1960 et le début des années 1980, la courbe de Phillips :`, choix: ['est restée stable', "s'est déplacée vers le haut à plusieurs reprises", "s'est déplacée vers le bas à plusieurs reprises"], bonne: 1,
      pourquoi: [r`Les données de 1960 à 2014 ne s'alignent pas sur une seule courbe.`, r`Début des années 1970, fin des années 1970, début des années 1980 : l'arbitrage se dégrade à chaque fois.`, r`La courbe ne redescend qu'ensuite : elle est basse et plate depuis la fin des années 1990.`] },
    { id: 'an10', notion: 'anticipations', enonce: r`Pendant une spirale où l'inflation passe de 5 % à 7 % puis à 9 %, le salaire réel des salariés :`, choix: ['ne change pas', 'augmente de 2 % par an', 'baisse de 2 % par an'], bonne: 0,
      pourquoi: [r`Les prix montent chaque année autant que les salaires nominaux : le salaire réel reste sur la courbe des prix.`, r`Les salariés <b>visent</b> 2 % de plus chaque année, mais ne l'obtiennent jamais : les prix suivent.`, r`Les salaires nominaux suivent les prix : il n'y a pas de perte, simplement pas de gain.`] },
    { id: 'ano1', notion: 'anticipations', ouverte: true, enonce: r`Expliquez pourquoi, selon Friedman, il n'existe pas d'arbitrage permanent entre inflation et chômage.`,
      modele: r`Si le gouvernement maintient le chômage sous le taux stabilisant l'inflation, un écart de négociation positif subsiste. L'inflation dépasse alors l'inflation anticipée. Comme ceux qui fixent les salaires et les prix anticipent l'inflation d'après celle de l'année précédente, l'inflation anticipée monte, ce qui déplace la courbe de Phillips vers le haut. Le même chômage bas s'accompagne donc d'une inflation toujours plus forte. L'arbitrage n'est que temporaire : seule une inflation croissante permet de garder le chômage sous ce taux.`,
      attendu: [r`Chômage trop bas : <b>écart de négociation positif</b> qui persiste.`, r`Les <b>anticipations d'inflation</b> s'ajustent à l'inflation passée.`, r`La <b>courbe de Phillips se déplace</b> vers le haut : inflation croissante.`, r`Conclusion : arbitrage <b>temporaire</b>, pas permanent.`] },
    { id: 'ano2', notion: 'anticipations', ouverte: true, enonce: r`L'inflation est stable à 3 % avec un chômage de 6 %. Un boom ramène le chômage à 3 %, où l'écart de négociation est de 2 %. Décrivez l'évolution de l'inflation sur trois ans et ce qui arrive à la courbe de Phillips.`,
      modele: r`L'inflation est la somme de l'inflation anticipée et de l'écart de négociation. La première année, elle vaut 3 + 2 = 5 % : l'économie se déplace le long de la courbe de Phillips. Les salariés, déçus de ne pas avoir gagné en salaire réel, anticipent ensuite 5 % : la deuxième année, l'inflation vaut 5 + 2 = 7 %, puis 7 + 2 = 9 % la troisième. À chaque hausse de l'inflation anticipée, la courbe de Phillips se déplace vers le haut. L'inflation augmente tant que le chômage reste sous 6 %.`,
      attendu: [r`La formule : inflation = <b>anticipée + écart</b>.`, r`La suite <b>5 %, 7 %, 9 %</b>.`, r`Année 1 : mouvement <b>le long</b> de la courbe ; ensuite la courbe <b>se déplace vers le haut</b>.`, r`La cause : les anticipations suivent l'inflation passée.`] },
    { id: 'ano3', notion: 'anticipations', ouverte: true, enonce: r`Définissez le taux de chômage stabilisant l'inflation et dites ce qui se passe quand le chômage s'en écarte.`,
      modele: r`C'est le taux de chômage, à l'équilibre du marché du travail, pour lequel l'inflation est constante. On l'appelait à l'origine le taux naturel de chômage. À ce taux, l'écart de négociation est nul : l'inflation reste égale à l'inflation anticipée. Si le chômage est plus bas, l'écart est positif et l'inflation augmente d'année en année. S'il est plus élevé, l'écart est négatif et l'inflation diminue d'année en année.`,
      attendu: [r`Le taux de chômage pour lequel l'inflation est <b>constante</b> (équilibre du marché du travail).`, r`Chômage <b>en dessous</b> : inflation croissante.`, r`Chômage <b>au-dessus</b> : inflation décroissante.`] },

    // Chocs d'offre et chocs de demande
    { id: 'ch1', notion: 'chocs', enonce: r`Trois événements : (1) le prix mondial du pétrole double ; (2) les ménages, inquiets, réduisent leur consommation ; (3) une assurance chômage plus généreuse renforce le pouvoir de négociation des salariés. Comment les classer ?`,
      choix: [r`(1) et (3) sont des chocs d'offre, (2) un choc de demande`, r`(1) est un choc d'offre, (2) et (3) des chocs de demande`, r`(2) et (3) sont des chocs d'offre, (1) un choc de demande`], bonne: 0,
      pourquoi: [r`Un choc d'offre passe par le marché du travail : (1) fait descendre la courbe des prix, (3) fait monter la courbe des salaires. (2) passe par la demande agrégée.`, r`(3) ne passe pas par la demande agrégée : il déplace la courbe des salaires, donc le chômage d'équilibre.`, r`Le pétrole passe par les coûts des entreprises et la courbe des prix : c'est un choc d'offre. La baisse de consommation est un choc de demande.`] },
    { id: 'ch2', notion: 'chocs', enonce: r`Une crise de confiance fait chuter l'investissement. L'inflation anticipée ne bouge pas. Dans le modèle :`,
      choix: [r`le chômage monte et l'inflation baisse : on glisse le long de la courbe de Phillips, qui ne bouge pas`, r`le chômage et l'inflation montent : la courbe de Phillips se déplace vers le haut`, r`le chômage monte et l'inflation baisse : la courbe de Phillips se déplace vers le bas`], bonne: 0,
      pourquoi: [r`Choc de demande négatif : la demande agrégée baisse, le chômage monte, l'écart de négociation baisse. La courbe ne bouge que si l'inflation anticipée change.`, r`Chômage et inflation qui montent ensemble, c'est la signature d'un choc d'<b>offre</b>.`, r`Le sens est juste, mais c'est un mouvement <b>le long</b> de la courbe. Elle ne se déplace pas tant que l'inflation anticipée est stable.`] },
    { id: 'ch3', notion: 'chocs', enonce: r`Dans deux économies, le chômage passe de 5 % à 8 %. Dans A, l'inflation passe de 2 % à 0,5 % ; dans B, de 2 % à 6 %. Quel diagnostic ?`,
      choix: [r`A : choc de demande négatif ; B : choc d'offre négatif`, r`A : choc d'offre négatif ; B : choc de demande négatif`, r`A et B : chocs de demande négatifs, plus fort dans B`], bonne: 0,
      pourquoi: [r`Dans A, chômage en hausse et inflation en baisse : mouvement le long de la courbe de Phillips. Dans B, les deux montent : la courbe s'est déplacée, comme après un choc pétrolier.`, r`Tu as inversé les signatures : un choc de demande négatif fait <b>baisser</b> l'inflation.`, r`Un choc de demande négatif, même fort, fait baisser l'inflation. Une inflation qui monte avec le chômage ne peut pas venir de là.`] },
    { id: 'ch4', notion: 'chocs', enonce: r`Pourquoi un choc d'offre négatif fait-il monter l'inflation en même temps que le chômage ?`,
      choix: [r`il déplace la courbe des prix vers le bas : le chômage d'équilibre augmente, et au niveau d'emploi de départ un écart de négociation positif apparaît`, r`il fait baisser la demande agrégée, ce qui fait monter les prix`, r`il déplace la courbe des prix vers le haut, ce qui crée un écart de négociation négatif`], bonne: 0,
      pourquoi: [r`Le nouvel équilibre du marché du travail est à un emploi plus faible. Tant que l'emploi reste au-dessus, l'écart est positif : inflation et chômage d'équilibre plus élevés à la fois.`, r`Une baisse de la demande agrégée fait <b>baisser</b> l'inflation. Le choc d'offre passe par le marché du travail.`, r`Moins de gâteau à partager, c'est un salaire réel compatible avec la marge plus bas : la courbe des prix descend, et l'écart devient positif.`] },
    { id: 'ch5', notion: 'chocs', enonce: r`Le prix du pétrole importé augmente. Sur le graphique du marché du travail :`, choix: ['la courbe des prix se déplace vers le bas', 'la courbe des salaires se déplace vers le haut', 'la courbe des prix se déplace vers le haut'], bonne: 0,
      pourquoi: [r`Les entreprises augmentent leurs prix pour protéger leurs marges : le salaire réel compatible avec ces marges baisse.`, r`Le pouvoir de négociation des salariés n'a pas changé : la courbe des salaires reste en place.`, r`Ce serait le cas d'une <b>baisse</b> du prix du pétrole.`] },
    { id: 'ch6', notion: 'chocs', enonce: r`Après un choc pétrolier durable, la banque centrale veut retrouver une inflation stable. Le chômage compatible avec une inflation stable est désormais :`,
      choix: [r`plus élevé qu'avant le choc, car le nouvel équilibre du marché du travail est à un emploi plus faible`, r`le même qu'avant, une fois l'inflation retombée`, r`plus faible, car les entreprises paient des salaires réels plus bas`], bonne: 0,
      pourquoi: [r`La courbe des prix est descendue : elle croise la courbe des salaires plus à gauche. Le taux de chômage stabilisant l'inflation a monté.`, r`Le choc a déplacé une courbe du marché du travail : l'équilibre ne revient pas à l'ancien niveau tant que la courbe des prix reste basse.`, r`Un salaire réel plus bas sur la courbe des prix n'est compatible avec la courbe des salaires qu'à un emploi plus faible (chômage plus élevé).`] },
    { id: 'ch7', notion: 'chocs', enonce: r`Inflation et inflation anticipée sont à 3 %. Un choc pétrolier crée un écart de négociation de 2 %, et l'emploi est maintenu à son niveau d'avant le choc. L'inflation de l'année du choc est de :`, choix: ['2 %', '3 %', '5 %'], bonne: 2,
      pourquoi: [r`Tu as oublié l'inflation anticipée : l'écart s'y ajoute.`, r`Ce serait vrai sans écart de négociation. Le choc en crée un de 2 %.`, r`Inflation = inflation anticipée + écart de négociation = 3 + 2 = 5 %.`],
      correction: [[r`La formule reste la même après un choc d'offre.`, r`\pi = \pi^{e} + \text{écart}`], [r`On remplace.`, r`\pi = 3 + 2 = 5\,\%`], [r`L'année suivante, l'inflation anticipée passe à 5 % : l'inflation monterait à 7 %.`, '']] },
    { id: 'ch8', notion: 'chocs', enonce: r`En 1980, l'inflation britannique dépasse 15 % et les anticipations suivent l'inflation passée. Dans le modèle, que faut-il accepter pour la faire baisser ?`,
      choix: [r`des années de chômage au-dessus du taux stabilisant l'inflation (écart négatif), à moins que l'inflation anticipée ne baisse d'elle-même`, r`une seule année de chômage élevé : dès que l'écart devient négatif, l'inflation revient à la cible et y reste`, r`une baisse des prix pendant plusieurs années, pour compenser les hausses passées`], bonne: 0,
      pourquoi: [r`Deux voies seulement : un écart négatif ou une baisse de l'inflation anticipée. Avec des anticipations adaptatives, chaque point de baisse se paie en chômage. C'est le coût de la désinflation, visible au début des années 1980.`, r`Un écart négatif retire seulement quelques points par an. Il faut le maintenir jusqu'à ce que l'inflation atteigne la cible.`, r`Faire baisser l'inflation (désinflation) ne demande pas que les prix baissent (déflation). Les prix montent encore, moins vite.`] },
    { id: 'ch9', notion: 'chocs', enonce: r`L'inflation est de 8 %, anticipée à 8 %. L'inflation anticipée est celle de l'année précédente. Chaque point de chômage au-dessus du taux stabilisant crée un écart de −1 %. Pour revenir à 2 % en deux ans, à rythme régulier, il faut :`,
      choix: [r`3 points de chômage en plus pendant deux ans`, r`3 points de chômage en plus la première année seulement : l'inflation continue ensuite de baisser seule`, r`6 points de chômage en plus pendant deux ans`], bonne: 0,
      pourquoi: [r`Année 1 : $8 - 3 = 5\,\%$. Année 2 : on anticipe 5 %, $5 - 3 = 2\,\%$. C'est le coût de la désinflation.`, r`Si le chômage revient au taux stabilisant, l'écart est nul : l'inflation reste au niveau anticipé, 5 %. Elle ne baisse pas seule.`, r`6 points chaque année font passer l'inflation à 2 % dès la première année, puis à −4 % : une déflation.`],
      correction: [[r`Année 1.`, r`\pi = 8 + (-3) = 5\,\%`], [r`Année 2, avec 5 % d'inflation anticipée.`, r`\pi = 5 + (-3) = 2\,\%`]] },
    { id: 'ch10', notion: 'chocs', enonce: r`Pourquoi une hausse du prix du pétrole fait-elle baisser la courbe des prix ?`, choix: ['à marge inchangée, il reste moins à partager entre salariés et propriétaires une fois les importations payées', 'les entreprises réduisent leurs marges pour garder leurs clients', 'les salariés acceptent des salaires nominaux plus faibles'], bonne: 0,
      pourquoi: [r`Le gâteau national rétrécit. Les profits ne peuvent rester inchangés que si les salaires réels diminuent.`, r`C'est l'inverse : les entreprises <b>protègent</b> leurs marges en augmentant leurs prix.`, r`Les salaires nominaux ne baissent pas : ce sont les prix qui montent, et le salaire réel qui recule.`] },
    { id: 'ch11', notion: 'chocs', enonce: r`Aux États-Unis, de 1973 à 1975, l'inflation passe de 6,2 % à 9,1 % et le chômage de 4,9 % à 8,5 %. Cette évolution correspond à :`, choix: ["un choc d'offre négatif", 'un choc de demande négatif', 'un choc de demande positif'], bonne: 0,
      pourquoi: [r`Inflation et chômage montent ensemble : c'est la marque du premier choc pétrolier.`, r`Un choc de demande négatif ferait monter le chômage mais <b>baisser</b> l'inflation.`, r`Un choc de demande positif ferait monter l'inflation mais <b>baisser</b> le chômage.`] },
    { id: 'ch12', notion: 'chocs', enonce: r`Les matières premières importées représentent 20 % des coûts unitaires des entreprises. Leur prix augmente de 10 %. Les salaires et la marge ne changent pas. Les prix augmentent de :`, choix: ['2 %', '10 %', '20 %'], bonne: 0,
      pourquoi: [r`Hausse des prix = hausse du coût × sa part dans les coûts = 10 % × 20 % = 2 %.`, r`Les prix monteraient de 10 % si <b>tous</b> les coûts montaient de 10 %. Ici seul un cinquième des coûts augmente.`, r`20 %, c'est la part des importations dans les coûts, pas la hausse des prix.`],
      correction: [[r`À marge fixe, les prix montent comme les coûts unitaires. On pondère la hausse par la part du coût concerné.`, r`\dfrac{\Delta P}{P} = 10\,\% \times 20\,\%`], [r`Un cinquième de 10 %.`, r`\dfrac{\Delta P}{P} = 2\,\%`]] },
    { id: 'cho1', notion: 'chocs', ouverte: true, enonce: r`Quelle différence entre un choc de demande négatif et un choc d'offre négatif, du point de vue de l'inflation et du chômage ?`,
      modele: r`Un choc de demande négatif est une baisse inattendue de la demande agrégée, par exemple une chute de l'investissement. L'emploi baisse, le chômage monte et l'écart de négociation devient négatif : l'inflation diminue. L'économie se déplace le long de la courbe de Phillips. Un choc d'offre négatif, comme une hausse du prix du pétrole, modifie l'équilibre du marché du travail : la courbe de Phillips se déplace vers le haut. Il peut faire monter en même temps le chômage et l'inflation.`,
      attendu: [r`Choc de demande négatif : <b>chômage en hausse, inflation en baisse</b>.`, r`Choc d'offre négatif : <b>chômage et inflation en hausse</b>.`, r`Mouvement <b>le long</b> de la courbe de Phillips contre <b>déplacement</b> de la courbe.`, r`Un exemple de chaque (investissement, pétrole).`] },
    { id: 'cho2', notion: 'chocs', ouverte: true, enonce: r`Expliquez comment une hausse du prix du pétrole peut faire monter à la fois l'inflation et le chômage. Illustrez avec le modèle.`,
      modele: r`Les entreprises utilisent du pétrole importé. Quand son prix monte, elles augmentent leurs prix pour protéger leurs marges : le salaire réel baisse et la courbe des prix se déplace vers le bas. Au niveau d'emploi initial, le salaire réel de la courbe des salaires dépasse celui de la courbe des prix : un écart de négociation positif apparaît, l'inflation monte, puis les anticipations s'ajustent et la courbe de Phillips se déplace vers le haut. Le nouvel équilibre du marché du travail, où l'inflation est stable, se situe à un chômage plus élevé.`,
      attendu: [r`La <b>courbe des prix</b> se déplace vers le bas (le gâteau à partager rétrécit).`, r`Un <b>écart de négociation positif</b> apparaît à l'emploi initial : inflation.`, r`Les anticipations s'ajustent : la <b>courbe de Phillips monte</b>.`, r`Le <b>nouvel équilibre</b> comporte plus de chômage.`] },
    { id: 'cho3', notion: 'chocs', ouverte: true, enonce: r`Comment peut-on faire reculer une inflation élevée dans le modèle ? Qu'appelle-t-on le coût de la désinflation ?`,
      modele: r`Dans le modèle, l'inflation est la somme de l'inflation anticipée et de l'écart de négociation. Pour la faire reculer, il faut donc réduire l'écart de négociation ou faire baisser l'inflation anticipée. Si le chômage dépasse le taux stabilisant l'inflation, l'écart devient négatif : l'inflation baisse, puis les anticipations reculent et la courbe de Phillips redescend. Le coût de la désinflation est la forte hausse du chômage nécessaire pour y parvenir, comme au Royaume-Uni dans les années 1980.`,
      attendu: [r`Deux leviers : <b>écart de négociation</b> et <b>inflation anticipée</b>.`, r`Un chômage <b>au-dessus</b> du taux stabilisant l'inflation donne un écart négatif.`, r`Coût de la désinflation : la <b>hausse du chômage</b> (Royaume-Uni, années 1980).`] },

    // La politique monétaire
    { id: 'mo1', notion: 'monetaire', enonce: r`Le taux directeur est :`, choix: ['le taux moyen facturé par les banques commerciales aux ménages et aux entreprises', "le taux d'intérêt fixé par la banque centrale, auquel les banques s'empruntent de la monnaie centrale", "le taux d'intérêt corrigé de l'inflation"], bonne: 1,
      pourquoi: [r`C'est le taux des prêts bancaires (taux de marché), en général supérieur au taux directeur.`, r`C'est l'instrument de la politique monétaire.`, r`C'est le taux d'intérêt réel.`] },
    { id: 'mo2', notion: 'monetaire', enonce: r`Qui fixe le taux d'intérêt des prêts accordés aux ménages et aux entreprises ?`, choix: ['les banques commerciales', 'la banque centrale', 'le gouvernement'], bonne: 0,
      pourquoi: [r`Elles suivent le taux directeur : quand il baisse, le taux des prêts baisse à peu près d'autant.`, r`La banque centrale fixe seulement le taux directeur, qui influence ensuite les taux de marché.`, r`Le gouvernement ne fixe pas les taux d'intérêt.`] },
    { id: 'mo3', notion: 'monetaire', enonce: r`La banque centrale baisse son taux directeur d'un point. Au même moment, l'inflation anticipée baisse elle aussi d'un point. Toutes choses égales par ailleurs, l'investissement :`,
      choix: [r`ne change pas : le taux réel, qui guide l'investissement, est inchangé`, r`augmente, car le taux directeur a baissé`, r`augmente fortement, car le taux réel baisse de deux points`], bonne: 0,
      pourquoi: [r`$r = i - \pi^{e}$ : $i$ et $\pi^{e}$ baissent d'un point, $r$ ne bouge pas.`, r`C'est le taux <b>réel</b> qui compte pour les dépenses. Une baisse du taux nominal égale à celle de l'inflation anticipée ne change rien.`, r`L'inflation anticipée se <b>retire</b> du taux nominal : si elle baisse, le taux réel remonte d'autant.`],
      correction: [[r`Équation de Fisher.`, r`r = i - \pi^{e}`], [r`Variation.`, r`\Delta r = -1 - (-1) = 0`]] },
    { id: 'mo4', notion: 'monetaire', enonce: r`Dans deux pays, le taux des prêts bancaires est de 5 %. L'inflation anticipée est de 1 % dans A et de 4 % dans B. Toutes choses égales par ailleurs, où l'investissement est-il le plus encouragé ?`,
      choix: [r`dans B, où le taux réel n'est que de 1 %`, r`autant dans les deux, puisque le taux des prêts est le même`, r`dans A, où l'inflation plus faible rend le crédit moins cher`], bonne: 0,
      pourquoi: [r`Taux réel : $5 - 1 = 4\,\%$ dans A, $5 - 4 = 1\,\%$ dans B. Emprunter coûte moins cher en termes réels dans B.`, r`Le taux nominal est le même, mais les décisions de dépense dépendent du taux <b>réel</b>.`, r`Une inflation faible rend le crédit plus cher en termes réels : la dette perd moins de valeur.`],
      correction: [[r`Taux réel dans A.`, r`5 - 1 = 4\,\%`], [r`Taux réel dans B.`, r`5 - 4 = 1\,\%`]] },
    { id: 'mog1', notion: 'monetaire', enonce: r`La banque centrale veut faire passer le taux réel de 2 % à 1 % pour soutenir la demande. Pendant ce temps, l'inflation anticipée monte de 2 % à 3 %. Son taux directeur nominal doit :`,
      choix: [r`rester à 4 %`, r`baisser d'un point, à 3 %`, r`monter d'un point, à 5 %`], bonne: 0,
      pourquoi: [r`Avant : $i = 2 + 2 = 4\,\%$. Après : $i = 1 + 3 = 4\,\%$. La hausse de l'inflation anticipée fait déjà baisser le taux réel.`, r`Tu as oublié que l'inflation anticipée a monté. À 3 %, le taux réel tomberait à 0 %.`, r`Tu n'as tenu compte que de la hausse de l'inflation. À 5 %, le taux réel resterait à 2 % : pas de soutien à la demande.`],
      correction: [[r`Le taux nominal nécessaire.`, r`i = r + \pi^{e}`], [r`Avant.`, r`i = 2 + 2 = 4\,\%`], [r`Après.`, r`i = 1 + 3 = 4\,\%`]] },
    { id: 'mo5', notion: 'monetaire', enonce: r`Quand les taux d'intérêt baissent, le prix des actifs financiers :`, choix: ['baisse, et les ménages qui en détiennent dépensent moins', 'monte, et les ménages qui en détiennent dépensent plus', 'ne change pas'], bonne: 1,
      pourquoi: [r`Le sens est inversé : taux et prix des actifs varient en sens contraire.`, r`Les ménages qui possèdent ces actifs se sentent plus riches : c'est le canal des prix des actifs.`, r`Un changement du taux directeur se répercute sur tous les taux, donc sur le prix des actifs.`] },
    { id: 'mo6', notion: 'monetaire', enonce: r`La consommation chute et l'économie entre en récession. L'inflation anticipée est stable à 2 %. Pour faire passer le taux réel de 2 % à 0,5 %, la banque centrale fixe son taux directeur à :`,
      choix: [r`2,5 %`, r`0,5 %`, r`−1,5 %`], bonne: 0,
      pourquoi: [r`$i = r + \pi^{e} = 0{,}5 + 2 = 2{,}5\,\%$ (contre 4 % avant).`, r`0,5 % est le taux <b>réel</b> visé. La banque centrale fixe un taux nominal : il faut y ajouter l'inflation anticipée.`, r`Tu as retiré l'inflation au lieu de l'ajouter. Et un taux nominal négatif est impossible (plancher zéro).`],
      correction: [[r`On raisonne à rebours : du taux réel visé au taux nominal.`, r`i = r + \pi^{e}`], [r`On remplace.`, r`i = 0{,}5 + 2 = 2{,}5\,\%`]] },
    { id: 'mo7', notion: 'monetaire', enonce: r`Une envolée de la consommation porte le chômage sous le taux stabilisant l'inflation. La banque centrale ne réagit pas, et les anticipations s'ajustent à l'inflation passée. Que se passe-t-il ?`,
      choix: [r`l'inflation monte, puis continue de monter chaque année : la courbe de Phillips se déplace vers le haut`, r`l'inflation monte une fois, puis se stabilise à un niveau plus élevé`, r`l'inflation monte, puis redescend d'elle-même quand les salariés ont obtenu leur hausse`], bonne: 0,
      pourquoi: [r`C'est pourquoi la banque centrale freine un boom : une inflation plus élevée, puis croissante, coûte cher.`, r`C'est la lecture « menu » de la courbe de Phillips. Avec des anticipations qui s'ajustent, l'inflation <b>accélère</b> tant que le chômage reste trop bas.`, r`Les salariés n'obtiennent jamais durablement leur hausse de salaire réel : les prix suivent. L'écart reste positif et la spirale continue.`] },
    { id: 'mo8', notion: 'monetaire', enonce: r`Selon le manuel, quel est l'avantage de la politique monétaire sur la politique budgétaire pour stabiliser l'économie ?`, choix: ["le taux d'intérêt peut être ajusté par petites touches, mois après mois", 'elle agit sans passer par la demande agrégée', "elle n'a aucune limite"], bonne: 0,
      pourquoi: [r`La politique budgétaire est difficile à ajuster : c'est un instrument peu souple.`, r`Elle agit justement <b>par</b> la demande agrégée (investissement, consommation, exportations nettes).`, r`Elle en a deux importantes : le plancher zéro et l'absence de monnaie propre.`] },
    { id: 'mo9', notion: 'monetaire', enonce: r`Une banque centrale baisse son taux et explique publiquement pourquoi. Avant même que le taux des prêts bancaires ait bougé, les entreprises investissent davantage. Par quel canal ?`,
      choix: [r`les perspectives de profits et la confiance : elles anticipent une demande plus forte`, r`le taux de change : la monnaie s'apprécie et leurs ventes à l'étranger progressent`, r`le prix des actifs : les obligations perdent de la valeur, ce qui pousse à investir dans des machines`], bonne: 0,
      pourquoi: [r`C'est le canal des anticipations du schéma de la Banque d'Angleterre : une décision expliquée peut changer les plans d'investissement à elle seule.`, r`Une baisse du taux <b>déprécie</b> la monnaie. Et ce canal passe par les exportations nettes, pas par l'annonce.`, r`Quand les taux baissent, le prix des obligations <b>monte</b> : c'est l'effet richesse des ménages.`] },
    { id: 'mo10', notion: 'monetaire', enonce: r`Le multiplicateur vaut 2. La banque centrale veut augmenter la production de 6 milliards. Chaque point de baisse du taux réel augmente l'investissement de 1,5 milliard. De combien doit-elle baisser le taux réel ?`,
      choix: [r`2 points`, r`4 points`, r`8 points`], bonne: 0,
      pourquoi: [r`Il faut $6 / 2 = 3$ milliards d'investissement en plus, soit $3 / 1{,}5 = 2$ points.`, r`Tu as oublié le multiplicateur : 3 milliards d'investissement suffisent pour 6 milliards de production.`, r`Tu as multiplié par le multiplicateur au lieu de diviser : il amplifie l'investissement, donc il en faut moins.`],
      correction: [[r`Investissement nécessaire.`, r`\Delta I = \dfrac{\Delta Y}{k} = \dfrac{6}{2} = 3`], [r`Baisse du taux réel.`, r`\dfrac{3}{1{,}5} = 2 \text{ points}`]] },
    { id: 'mo11', notion: 'monetaire', enonce: r`La banque centrale « raisonne à rebours » pour fixer son taux. Dans quel ordre ?`, choix: ['demande agrégée voulue, puis taux réel nécessaire, puis taux directeur nominal', 'taux directeur nominal, puis taux réel, puis demande agrégée voulue', 'taux de change voulu, puis exportations, puis taux réel'], bonne: 0,
      pourquoi: [r`Elle part du résultat visé et remonte jusqu'à son instrument.`, r`C'est l'ordre dans lequel les effets se produisent, pas celui du raisonnement de la banque centrale.`, r`Le taux de change est un canal de transmission, pas le point de départ du raisonnement.`] },
    { id: 'moo1', notion: 'monetaire', ouverte: true, enonce: r`Expliquez comment une baisse du taux directeur stimule la demande agrégée. Citez au moins trois canaux de transmission.`,
      modele: r`Quand la banque centrale baisse son taux directeur, les banques commerciales baissent le taux de leurs prêts : emprunter coûte moins cher et l'investissement des entreprises et des ménages (logements) augmente. La baisse des taux fait aussi monter le prix des actifs financiers : les ménages qui en détiennent se sentent plus riches et consomment davantage. Elle peut renforcer la confiance et les anticipations de profit, ce qui encourage l'investissement. Enfin, elle déprécie la monnaie, ce qui augmente les exportations nettes. Dans tous les cas, la demande agrégée augmente.`,
      attendu: [r`Le <b>taux de marché</b> baisse : l'investissement augmente.`, r`Le <b>prix des actifs</b> monte : effet de richesse sur les dépenses.`, r`<b>Confiance</b> et perspectives de profits.`, r`<b>Taux de change</b> : dépréciation, hausse des exportations nettes.`] },
    { id: 'moo2', notion: 'monetaire', ouverte: true, enonce: r`Pourquoi dit-on que la banque centrale fixe un taux nominal mais vise un taux réel ?`,
      modele: r`Le taux directeur que fixe la banque centrale est un taux nominal. Or les ménages et les entreprises décident de leurs dépenses d'après le taux d'intérêt réel, c'est-à-dire le taux nominal moins l'inflation anticipée (équation de Fisher). Pour obtenir le taux réel qui donne le niveau de demande agrégée souhaité, la banque centrale doit donc tenir compte de l'inflation anticipée. Par exemple, pour un taux réel de 1 % avec 2 % d'inflation anticipée, elle fixe un taux nominal de 3 %.`,
      attendu: [r`Le taux directeur est <b>nominal</b>.`, r`C'est le <b>taux réel</b> qui influence les dépenses.`, r`L'équation de Fisher : $r = i - \pi^{e}$.`, r`Un exemple chiffré ou la prise en compte de l'inflation anticipée.`] },
    { id: 'moo3', notion: 'monetaire', ouverte: true, enonce: r`Une chute de la confiance des ménages fait entrer l'économie en récession. Que fait la banque centrale ? Illustrez avec le modèle du multiplicateur.`,
      modele: r`La baisse de la confiance réduit la consommation autonome : la droite de demande agrégée se déplace vers le bas et la production d'équilibre diminue, amplifiée par le multiplicateur. La banque centrale baisse alors son taux directeur pour faire baisser le taux d'intérêt réel. L'investissement augmente, ce qui déplace la droite de demande agrégée vers le haut. La production revient vers son niveau de départ et le chômage recule.`,
      attendu: [r`La <b>consommation autonome</b> baisse : la droite de demande agrégée descend.`, r`La banque centrale <b>baisse le taux d'intérêt</b> (réel).`, r`L'<b>investissement</b> augmente : la droite remonte.`, r`Retour de la production vers son niveau de départ.`] },

    // Les limites de la politique monétaire
    { id: 'lig1', notion: 'limites', enonce: r`Deux pays ont leur taux directeur à 0 %. Dans A, l'inflation anticipée est de 3 % ; dans B, les agents anticipent une déflation de 1 %. Lequel peut obtenir le taux réel le plus bas, et de combien ?`,
      choix: [r`A, avec 4 points de moins (−3 % contre +1 %)`, r`A, avec 2 points de moins (−3 % contre −1 %)`, r`B, avec 4 points de moins, car la déflation fait baisser les taux`], bonne: 0,
      pourquoi: [r`$r = 0 - 3 = -3\,\%$ dans A ; $r = 0 - (-1) = +1\,\%$ dans B. La déflation anticipée rend le crédit cher, même à taux nominal nul.`, r`Erreur de signe pour B : retirer une inflation négative, c'est ajouter. Le taux réel de B est +1 %.`, r`C'est l'inverse : au plancher zéro, le taux réel le plus bas vaut moins l'inflation anticipée. La déflation le fait monter.`],
      correction: [[r`Au plancher zéro.`, r`r = 0 - \pi^{e}`], [r`Pays A.`, r`r = -3\,\%`], [r`Pays B.`, r`r = 0 - (-1) = +1\,\%`]] },
    { id: 'li1', notion: 'limites', enonce: r`Pourquoi le plancher zéro porte-t-il sur le taux nominal et pas sur le taux réel ?`,
      choix: [r`on peut toujours garder des billets, qui rapportent 0 % : personne n'accepte un taux nominal négatif ; le taux réel, lui, devient négatif dès que l'inflation dépasse le taux nominal`, r`le taux réel est fixé par la banque centrale, le taux nominal par les marchés`, r`l'inflation ne peut pas être négative, donc le taux réel est toujours au-dessus du taux nominal`], bonne: 0,
      pourquoi: [r`Un taux nominal négatif voudrait dire payer la banque pour garder son argent. Le taux réel est $i - \pi$ : avec $i = 0$ et une inflation positive, il est négatif.`, r`C'est l'inverse : la banque centrale fixe un taux <b>nominal</b> (le taux directeur) et vise un taux réel.`, r`L'inflation peut être négative (déflation, Japon). Et avec une inflation positive, le taux réel est <b>sous</b> le taux nominal.`] },
    { id: 'li2', notion: 'limites', enonce: r`Certains économistes proposent de viser 4 % d'inflation plutôt que 2 %. Leur argument :`, choix: ["le taux d'intérêt réel pourrait descendre plus bas pendant une récession", 'les salaires réels augmenteraient plus vite', 'les prix relatifs seraient plus faciles à lire'], bonne: 0,
      pourquoi: [r`Avec un taux nominal à zéro, le taux réel peut atteindre −4 % au lieu de −2 %.`, r`L'inflation ne fait pas monter les salaires réels.`, r`C'est plutôt l'inverse : plus l'inflation est forte, plus elle brouille les prix relatifs.`] },
    { id: 'li3', notion: 'limites', enonce: r`Le taux directeur est à 0 %. La banque centrale achète massivement des obligations (quantitative easing). Quel enchaînement est attendu ?`,
      choix: [r`prix des obligations en hausse, rendement en baisse, emprunter coûte moins : les dépenses en immobilier et en biens durables repartent`, r`prix des obligations en baisse, rendement en hausse : les épargnants, mieux payés, dépensent plus`, r`le taux directeur passe sous zéro, ce qui rend le taux réel négatif`], bonne: 0,
      pourquoi: [r`Les achats augmentent la demande d'obligations : leur prix monte, leur rendement (leur taux) baisse. C'est une façon de baisser les taux quand le taux directeur ne peut plus baisser.`, r`Acheter des obligations en fait monter le prix. Et un rendement plus élevé freinerait les dépenses.`, r`Le QE ne touche pas au taux directeur, bloqué à zéro : il agit sur les autres taux, par le prix des actifs.`] },
    { id: 'li4', notion: 'limites', enonce: r`Quand la banque centrale achète massivement des obligations, leur prix :`, choix: ['monte et leur rendement baisse', 'baisse et leur rendement monte', 'monte et leur rendement monte'], bonne: 0,
      pourquoi: [r`Plus de demande, donc un prix plus élevé. Et quand le prix d'une obligation monte, son rendement baisse.`, r`Des achats massifs augmentent la demande : le prix monte.`, r`Prix et rendement d'une obligation varient en sens contraire.`] },
    { id: 'li5', notion: 'limites', enonce: r`Après la crise financière, le chômage est faible en Allemagne et très élevé en Espagne. Que peut faire la Banque d'Espagne pour soutenir l'économie espagnole ?`,
      choix: [r`rien par le taux d'intérêt : la BCE fixe un taux unique pour toute la zone euro ; il reste surtout la politique budgétaire`, r`baisser son propre taux directeur sous celui de l'Allemagne`, r`déprécier sa monnaie pour rendre ses exportations moins chères en Allemagne`], bonne: 0,
      pourquoi: [r`En rejoignant l'euro, l'Espagne a renoncé à sa politique monétaire. Le taux de la BCE ne peut pas convenir à la fois à l'Allemagne et à l'Espagne.`, r`Dans une zone monétaire commune, il n'y a qu'une politique monétaire : le taux directeur est le même partout.`, r`L'Espagne et l'Allemagne utilisent la même monnaie : aucune dépréciation n'est possible entre elles.`] },
    { id: 'li6', notion: 'limites', enonce: r`Le taux directeur est à 0 % et les agents anticipent une déflation de 1 %. Le taux d'intérêt réel vaut :`, choix: ['+1 %', '−1 %', '0 %'], bonne: 0,
      pourquoi: [r`$r = 0 - (-1) = +1\,\%$. La déflation anticipée fait monter le taux réel au-dessus du taux nominal.`, r`Tu as traité la déflation comme une inflation de 1 %. Ici l'inflation anticipée est de $-1\,\%$.`, r`C'est le taux nominal. Le taux réel tient compte de l'inflation anticipée, ici négative.`],
      correction: [[r`Équation de Fisher, avec une inflation anticipée négative.`, r`r = i - \pi^{e}`], [r`On remplace.`, r`r = 0 - (-1) = +1\,\%`], [r`Conséquence : même à taux zéro, le crédit reste coûteux en termes réels.`, '']] },
    { id: 'li7', notion: 'limites', enonce: r`Après la crise financière, le chômage est faible en Allemagne et élevé en Espagne et en Grèce. Quel problème de la zone euro cela illustre-t-il ?`, choix: ['une politique monétaire unique ne convient pas forcément à tous les pays membres', 'chaque pays fixe son propre taux, ce qui crée des écarts', "l'euro ne peut pas se déprécier"], bonne: 0,
      pourquoi: [r`Le taux de la BCE peut être adapté à certains pays et trop restrictif pour d'autres.`, r`C'est l'inverse : il n'y a qu'un seul taux directeur pour toute la zone.`, r`L'euro peut se déprécier face aux autres monnaies. Le problème est l'unicité du taux d'intérêt.`] },
    { id: 'li8', notion: 'limites', enonce: r`Selon les études empiriques citées par le manuel, l'effet du QE sur la demande agrégée est :`, choix: ['très fort', 'positif mais faible', 'négatif'], bonne: 1,
      pourquoi: [r`Le manuel dit que l'effet existe, mais qu'il est faible.`, r`Le QE stimule la demande agrégée, mais modestement.`, r`Le QE soutient la demande, il ne la réduit pas.`] },
    { id: 'li9', notion: 'limites', enonce: r`Dans quel cas une banque centrale a-t-elle le plus de raisons de recourir au quantitative easing ?`,
      choix: [r`récession, taux directeur déjà à 0 % et inflation anticipée proche de zéro`, r`récession, taux directeur à 3 % et inflation de 2 %`, r`inflation au-dessus de la cible et taux directeur à 0 %`], bonne: 0,
      pourquoi: [r`Le taux directeur ne peut plus baisser et le taux réel reste trop élevé : il faut un autre outil pour faire baisser les taux.`, r`Avec un taux directeur à 3 %, elle peut encore le baisser : la politique conventionnelle suffit.`, r`Le QE sert à stimuler la demande. Avec une inflation trop forte, elle voudrait au contraire la freiner.`] },
    { id: 'lio1', notion: 'limites', ouverte: true, enonce: r`Qu'est-ce que le plancher zéro ? Pourquoi limite-t-il l'efficacité de la politique monétaire pendant une récession ?`,
      modele: r`Le plancher zéro désigne le fait que le taux d'intérêt nominal ne peut pas être négatif : sinon, les gens préféreraient détenir des liquidités plutôt que de payer la banque pour garder leur argent. Or ce sont les taux réels qui influencent les dépenses, et le taux réel vaut le taux nominal moins l'inflation. Avec un taux nominal bloqué à zéro, le taux réel ne peut pas descendre sous moins le taux d'inflation. En récession, ce niveau peut être trop élevé pour relancer l'investissement, comme après la crise financière mondiale.`,
      attendu: [r`Le taux <b>nominal</b> ne peut pas être négatif (on garderait des liquidités).`, r`Le taux <b>réel</b> minimal vaut moins le taux d'inflation.`, r`Il peut être insuffisant pour relancer la demande agrégée en récession.`] },
    { id: 'lio2', notion: 'limites', ouverte: true, enonce: r`Expliquez comment le quantitative easing est censé stimuler la demande agrégée.`,
      modele: r`Le quantitative easing est l'achat d'actifs financiers par la banque centrale, utilisé quand le taux directeur a atteint le plancher zéro. La banque centrale achète des obligations et d'autres actifs en créant de la base monétaire. Ces achats augmentent la demande de ces actifs : leur prix monte et leur rendement, c'est-à-dire leur taux d'intérêt, baisse. Le coût de l'emprunt diminue, ce qui stimule les dépenses, en particulier l'immobilier et les biens de consommation durables. Les études montrent un effet positif mais faible.`,
      attendu: [r`Contexte : taux directeur au <b>plancher zéro</b>.`, r`La banque centrale <b>achète des actifs</b> (obligations).`, r`Leur <b>prix monte</b>, leur <b>taux baisse</b>.`, r`Les <b>dépenses</b> augmentent (effet positif mais faible).`] },
    { id: 'lio3', notion: 'limites', ouverte: true, enonce: r`Pourquoi un pays de la zone euro ne peut-il pas mener sa propre politique monétaire ? Quel problème cela peut-il poser ?`,
      modele: r`La zone euro est une zone monétaire commune : tous les membres utilisent la même monnaie, donc il n'y a qu'une seule politique monétaire. C'est la Banque centrale européenne qui fixe le taux directeur pour l'ensemble de la zone. Ce taux unique peut convenir à certains pays et pas à d'autres. Après la crise financière, le chômage était faible en Allemagne mais élevé et en forte hausse en Espagne et en Grèce, pour qui la politique de la BCE a été jugée trop restrictive.`,
      attendu: [r`<b>Zone monétaire commune</b> : une monnaie, une seule politique monétaire.`, r`La <b>BCE</b> fixe le taux directeur pour tous.`, r`Le taux unique peut être <b>inadapté</b> à certains pays (Allemagne contre Espagne et Grèce).`] },

    // Le canal du taux de change
    { id: 'tc1', notion: 'change', enonce: r`Le manuel définit le taux de change comme :`, choix: ["le nombre d'unités de devise étrangère obtenues contre une unité de monnaie domestique", "le nombre d'unités de monnaie domestique obtenues contre une unité de devise étrangère", 'le rapport entre les exportations et les importations'], bonne: 1,
      pourquoi: [r`C'est la définition inverse. Avec celle du manuel, un taux qui monte signale une dépréciation de la monnaie domestique.`, r`Exemple : le nombre de dollars australiens pour un dollar américain.`, r`Le taux de change est le prix d'une monnaie dans une autre, pas un rapport de flux commerciaux.`] },
    { id: 'tc2', notion: 'change', enonce: r`Le taux de change du dollar australien passe de 1,07 à 1,25 AUD pour 1 dollar américain. Le dollar australien :`, choix: ["s'est déprécié", "s'est apprécié", "n'a pas changé de valeur"], bonne: 0,
      pourquoi: [r`Il faut plus de dollars australiens pour obtenir un dollar américain : chaque dollar australien vaut moins.`, r`Le chiffre monte, mais il mesure le nombre d'AUD nécessaires pour 1 USD : c'est le dollar <b>américain</b> qui s'apprécie.`, r`Le taux a changé, donc la valeur relative des deux monnaies aussi.`] },
    { id: 'tc3', notion: 'change', enonce: r`Un t-shirt coûte 20 AUD en Australie. Le taux de change est de 1,25 AUD pour 1 dollar américain. Aux États-Unis, il coûte :`, choix: ['25 dollars', '16 dollars', '18,75 dollars'], bonne: 1,
      pourquoi: [r`Tu as multiplié par le taux. Il faut 1,25 AUD pour faire 1 dollar : on <b>divise</b> les AUD par 1,25.`, r`$20 / 1{,}25 = 16$ dollars.`, r`Tu as soustrait 1,25. Un taux de change est un rapport : on divise.`],
      correction: [[r`1 dollar américain vaut 1,25 AUD. Pour convertir des AUD en dollars, on divise par le taux.`, r`\dfrac{20}{1{,}25}`], [r`Astuce : 1,25, c'est 5/4. Diviser par 5/4, c'est multiplier par 4/5.`, r`20 \times \dfrac{4}{5} = 16 \text{ dollars}`]] },
    { id: 'tcg1', notion: 'change', enonce: r`Une machine américaine coûte 50 000 dollars. Le taux de change passe de 1,2 à 1,5 dollar australien pour 1 dollar américain. Pour une entreprise australienne, cette machine :`,
      choix: [r`passe de 60 000 à 75 000 AUD : l'importation devient 25 % plus chère`, r`passe d'environ 41 700 à 33 300 AUD : l'importation devient moins chère`, r`passe de 60 000 à 75 000 AUD, car le dollar australien s'est apprécié`], bonne: 0,
      pourquoi: [r`Prix en AUD = prix en dollars × taux : $50\,000 \times 1{,}2 = 60\,000$, puis $50\,000 \times 1{,}5 = 75\,000$. Le dollar australien s'est déprécié.`, r`Tu as divisé : diviser par le taux sert à passer d'un prix en AUD à un prix en dollars, pas l'inverse.`, r`Le calcul est juste, mais il faut plus de dollars australiens pour un dollar américain : le dollar australien s'est <b>déprécié</b>.`],
      correction: [[r`Avant.`, r`50\,000 \times 1{,}2 = 60\,000 \text{ AUD}`], [r`Après.`, r`50\,000 \times 1{,}5 = 75\,000 \text{ AUD}`], [r`Hausse.`, r`\dfrac{75\,000}{60\,000} = 1{,}25`]] },
    { id: 'tc4', notion: 'change', enonce: r`La banque centrale australienne baisse son taux d'un point, le taux américain ne bouge pas. Le taux de change (dollars australiens pour 1 dollar américain) :`,
      choix: [r`augmente, par exemple de 1,25 à 1,35 : le dollar australien se déprécie`, r`baisse, par exemple de 1,25 à 1,15 : le dollar australien se déprécie`, r`augmente, par exemple de 1,25 à 1,35 : le dollar australien s'apprécie`], bonne: 0,
      pourquoi: [r`Moins de demande pour le dollar australien : un dollar américain en achète davantage. Le taux, en AUD pour 1 USD, monte.`, r`Le sens de la dépréciation est juste, mais avec cette cotation, une dépréciation fait <b>monter</b> le taux.`, r`Si un dollar américain achète plus de dollars australiens, c'est que le dollar australien vaut moins : il s'est déprécié.`] },
    { id: 'tc5', notion: 'change', enonce: r`Une dépréciation de la monnaie nationale rend :`, choix: ["les exportations plus chères pour l'étranger et les importations moins chères", "les exportations moins chères pour l'étranger et les importations plus chères", 'les exportations et les importations moins chères'], bonne: 1,
      pourquoi: [r`C'est l'effet d'une <b>appréciation</b>.`, r`Exemple du manuel : le t-shirt australien passe de 18,69 à 16 dollars aux États-Unis, le t-shirt américain de 20 à 23,36 AUD en Australie.`, r`Les deux effets vont en sens contraire : ce qui avantage les exportateurs renchérit les importations.`] },
    { id: 'tc6', notion: 'change', enonce: r`Pourquoi une baisse du taux d'intérêt fait-elle baisser la demande de la monnaie du pays ?`, choix: ["les exportateurs du pays vendent moins à l'étranger", "les investisseurs internationaux demandent moins d'actifs financiers du pays, donc moins de sa monnaie", 'les ménages du pays épargnent davantage'], bonne: 1,
      pourquoi: [r`C'est l'inverse : la dépréciation qui suit aide les exportateurs. Et ce n'est pas la cause de la baisse de la demande de monnaie.`, r`Les obligations du pays rapportent moins : on a moins besoin de sa monnaie pour en acheter.`, r`Le mécanisme passe par les investisseurs internationaux et les actifs financiers, pas par l'épargne des ménages.`] },
    { id: 'tc7', notion: 'change', enonce: r`Une livre sterling valait 1,5698 dollar en novembre 2014 et 1,5131 dollar en novembre 2015. Sur l'année :`, choix: ["la livre s'est dépréciée face au dollar", "la livre s'est appréciée face au dollar", "le dollar s'est déprécié face à la livre"], bonne: 0,
      pourquoi: [r`Une livre achète moins de dollars qu'un an plus tôt : elle a perdu de la valeur face au dollar.`, r`Ici le taux est exprimé en dollars pour une livre : quand il baisse, c'est la livre qui se déprécie.`, r`C'est le dollar qui s'est <b>apprécié</b> : il en faut moins pour acheter une livre.`] },
    { id: 'tc8', notion: 'change', enonce: r`Selon le manuel, le canal du taux de change est un canal important de la politique monétaire surtout :`, choix: ['aux États-Unis', 'dans de nombreuses autres économies, notamment plus petites', "dans les économies qui ne commercent pas avec l'étranger"], bonne: 1,
      pourquoi: [r`Aux États-Unis, la politique monétaire passe surtout par l'investissement (logements) et les biens durables.`, r`Leur compétitivité sur les marchés internationaux et leurs exportations nettes y jouent un grand rôle.`, r`Sans commerce extérieur, il n'y a ni exportations ni importations à stimuler.`] },
    { id: 'tc9', notion: 'change', enonce: r`La monnaie d'un pays se déprécie. Ce pays importe beaucoup de pétrole, payé en dollars. Que permet d'anticiper le cours ?`,
      choix: [r`les exportations nettes augmentent, ce qui soutient la demande agrégée, mais le pétrole importé coûte plus cher en monnaie nationale, ce qui pousse les prix vers le haut`, r`les exportations nettes baissent, car le pétrole coûte plus cher : la demande agrégée et l'inflation baissent`, r`les exportations nettes augmentent et les importations deviennent moins chères : l'inflation baisse`], bonne: 0,
      pourquoi: [r`La dépréciation rend les exportations moins chères et les importations plus chères : exportations nettes en hausse. Mais des importations plus chères agissent comme le choc pétrolier du cours : la courbe des prix descend.`, r`Dans le modèle, une dépréciation fait <b>augmenter</b> les exportations nettes. Et un pétrole plus cher pousse l'inflation vers le haut, pas vers le bas.`, r`Une dépréciation rend les importations plus <b>chères</b>.`] },
    { id: 'tc10', notion: 'change', enonce: r`Un t-shirt américain vaut 18,69 dollars. Le taux passe de 1,07 à 1,25 AUD pour 1 dollar. Pour un Australien, ce t-shirt :`, choix: ['devient plus cher (environ 23,36 AUD au lieu de 20)', 'devient moins cher (environ 16 AUD au lieu de 20)', 'garde le même prix en dollars australiens'], bonne: 0,
      pourquoi: [r`$18{,}69 \times 1{,}25 \approx 23{,}36$ AUD : les importations renchérissent quand la monnaie se déprécie.`, r`16 dollars, c'est le nouveau prix du t-shirt <b>australien</b> aux États-Unis. Pour l'Australien qui importe, le prix monte.`, r`Son prix en dollars américains n'a pas changé, mais il faut plus d'AUD pour chaque dollar.`] },
    { id: 'tco1', notion: 'change', ouverte: true, enonce: r`Expliquez pourquoi une baisse du taux d'intérêt directeur entraîne une dépréciation de la monnaie.`,
      modele: r`Une grande partie de la demande d'une monnaie vient des investisseurs internationaux qui veulent acheter les actifs financiers du pays, par exemple ses obligations d'État. Ces investisseurs cherchent le rendement le plus élevé. Quand la banque centrale baisse son taux, les actifs du pays rapportent moins et sont moins demandés. Les investisseurs ont donc moins besoin de la monnaie du pays pour les acheter. La demande de cette monnaie baisse et son prix par rapport aux autres monnaies diminue : elle se déprécie.`,
      attendu: [r`Le rôle des <b>investisseurs internationaux</b> et des actifs financiers (obligations).`, r`Taux plus bas : <b>rendement plus faible</b>, actifs moins demandés.`, r`<b>Demande de la monnaie</b> en baisse, donc dépréciation.`] },
    { id: 'tco2', notion: 'change', ouverte: true, enonce: r`Comment une dépréciation de la monnaie stimule-t-elle la demande agrégée ? Donnez un exemple.`,
      modele: r`Une dépréciation rend les produits du pays moins chers pour les acheteurs étrangers et les produits étrangers plus chers pour ses habitants. Par exemple, si le taux passe de 1,07 à 1,25 dollar australien pour un dollar américain, un t-shirt australien à 20 AUD ne coûte plus que 16 dollars aux États-Unis au lieu de 18,69. Les exportations augmentent et les importations diminuent : les exportations nettes augmentent. Comme elles font partie de la demande agrégée, celle-ci augmente.`,
      attendu: [r`<b>Exportations moins chères</b> à l'étranger, <b>importations plus chères</b>.`, r`Hausse des <b>exportations nettes</b> ($X - M$).`, r`Elles sont une composante de la <b>demande agrégée</b>.`, r`Un exemple cohérent.`] },

    // Policy mix et ciblage de l'inflation
    { id: 'ci1', notion: 'ciblage', enonce: r`Une banque centrale cible 2 % d'inflation. Le chômage est tombé à 4 % alors que le taux stabilisant l'inflation est de 6 %. L'inflation est encore à 2 %. Elle :`,
      choix: [r`monte déjà son taux : à ce chômage, l'inflation va monter, et tarder risque de lancer une spirale salaires-prix`, r`ne fait rien tant que l'inflation est à la cible`, r`laisse faire le gouvernement : avec le ciblage, c'est la politique budgétaire qui s'occupe du chômage`], bonne: 0,
      pourquoi: [r`Elle vise l'inflation <b>prévue</b>. Un chômage sous 6 % donne un écart de négociation positif : l'inflation va dépasser la cible. Elle monte son taux pour ramener l'économie vers X.`, r`Attendre que l'inflation dépasse la cible, c'est risquer que les anticipations montent et que la courbe de Phillips se déplace.`, r`C'est l'inverse : avec le ciblage, la politique budgétaire joue un rôle moins important, la banque centrale stabilise la demande.`] },
    { id: 'ci2', notion: 'ciblage', enonce: r`Laquelle de ces observations correspond à la Grande Modération ?`,
      choix: [r`de 1985 à 2007, la croissance des économies avancées varie peu d'une année à l'autre, malgré une forte hausse du pétrole dans les années 2000`, r`de 1973 à 1983, l'inflation et le chômage montent ensemble dans les économies avancées`, r`après 2008, les taux directeurs restent bloqués près de zéro et la croissance est faible`], bonne: 0,
      pourquoi: [r`Grande Modération : faible volatilité de la production, des années 1980 à la crise de 2008, avec inflation et chômage faibles, même pendant le choc pétrolier des années 2000.`, r`Ce sont les chocs pétroliers et la stagflation, avant la Grande Modération.`, r`C'est l'après-crise : la crise de 2008 met fin à la Grande Modération.`] },
    { id: 'ci3', notion: 'ciblage', enonce: r`Selon le manuel, par quel mécanisme une banque centrale indépendante, avec une cible explicite, aide-t-elle à garder l'inflation basse ?`,
      choix: [r`sa promesse est crédible : l'inflation anticipée reste près de la cible, ce qui empêche la spirale salaires-prix`, r`elle maintient un chômage durablement élevé, pour garder un écart de négociation négatif`, r`n'ayant pas d'élection à gagner, elle peut viser un chômage plus bas sans craindre l'inflation`], bonne: 0,
      pourquoi: [r`C'est la voie des anticipations : si salariés et entreprises croient la cible, ils l'intègrent dans leurs salaires et leurs prix.`, r`Un écart négatif permanent ferait baisser l'inflation chaque année, jusqu'à la déflation. Elle vise le chômage stabilisant l'inflation, pas un chômage élevé.`, r`C'est l'inverse : c'est l'élu qui est tenté de viser un chômage trop bas. L'indépendance protège de cette tentation.`] },
    { id: 'ci4', notion: 'ciblage', enonce: r`Un choc pétrolier fait monter l'inflation au-dessus de la cible, et le chômage avec elle. Pourquoi est-ce plus délicat pour la banque centrale qu'un choc de demande ?`,
      choix: [r`monter son taux freine l'inflation mais aggrave le chômage : ses deux objectifs tirent en sens opposés`, r`la politique monétaire n'a aucun effet sur l'inflation en cas de choc d'offre`, r`ce n'est pas plus délicat : baisser le taux réduit à la fois le chômage et l'inflation`], bonne: 0,
      pourquoi: [r`Face à un choc de demande, inflation et chômage demandent la même réponse. Face à un choc d'offre, réduire l'inflation passe par un chômage encore plus élevé.`, r`Elle agit toujours sur la demande agrégée, donc sur l'écart de négociation et l'inflation. Mais au prix du chômage.`, r`Baisser le taux stimule la demande : le chômage baisse, mais l'inflation <b>monte</b> encore.`] },
    { id: 'ci5', notion: 'ciblage', enonce: r`Dans les années 2000, le prix du pétrole a fortement monté sans retour à l'inflation des années 1970. L'explication avancée par le manuel :`, choix: ['le chômage était très élevé dans tous les pays', "l'engagement des banques centrales sur une cible a empêché l'inflation anticipée de monter", 'les banques centrales avaient perdu leur indépendance'], bonne: 1,
      pourquoi: [r`La période est au contraire marquée par un chômage faible (Grande Modération).`, r`Personne ne s'attendait à une hausse permanente de l'inflation : pas de spirale salaires-prix.`, r`Elles étaient devenues indépendantes dans les années 1990 : c'est ce qui rend leur engagement crédible.`] },
    { id: 'ci6', notion: 'ciblage', enonce: r`Dans les pays de l'OCDE, l'indépendance de la banque centrale et l'inflation moyenne (1962-1990) sont fortement et négativement corrélées. Que peut-on en conclure ?`, choix: ["l'indépendance va de pair avec une inflation plus faible, sans que cela prouve à soi seul une causalité", "l'indépendance de la banque centrale cause une inflation plus élevée", "il n'existe aucun lien entre indépendance et inflation"], bonne: 0,
      pourquoi: [r`Le manuel reste prudent : la corrélation suggère que l'indépendance aide, elle ne le démontre pas.`, r`La corrélation est négative : plus d'indépendance va avec <b>moins</b> d'inflation.`, r`La corrélation est forte : il y a bien un lien statistique.`] },
    { id: 'ci7', notion: 'ciblage', enonce: r`Après l'éclatement de la bulle technologique, la Fed fait passer son taux d'environ 6,2 % (2000) à 1,1 % (2003). C'est :`, choix: ['une politique monétaire restrictive face à une inflation trop forte', 'une politique monétaire expansionniste face à un choc de demande négatif', 'une politique budgétaire de relance'], bonne: 1,
      pourquoi: [r`Une politique restrictive consiste à <b>monter</b> les taux. Ici ils baissent fortement.`, r`La chute de l'investissement réduit la demande agrégée : la Fed baisse son taux pour la soutenir.`, r`Le taux d'intérêt est l'instrument de la banque centrale : c'est de la politique monétaire.`] },
    { id: 'ci8', notion: 'ciblage', enonce: r`États-Unis : le chômage monte de 4 % (2000) à 6 % (2003) et l'inflation recule de 3,4 % (2000) à 1,6 % (2002). C'est la signature :`, choix: ["d'un choc d'offre négatif", "d'un choc de demande négatif", "d'une hausse de l'inflation anticipée"], bonne: 1,
      pourquoi: [r`Un choc d'offre négatif ferait monter l'inflation en même temps que le chômage.`, r`Plus de chômage et moins d'inflation : l'économie glisse le long de la courbe de Phillips.`, r`Une hausse de l'inflation anticipée ferait monter l'inflation.`] },
    { id: 'ci9', notion: 'ciblage', enonce: r`Avec le ciblage de l'inflation, le meilleur résultat pour le décideur public (le point X du manuel) combine :`, choix: ["l'inflation à la cible et un chômage nul", "l'inflation à la cible et le chômage au taux stabilisant l'inflation", 'une inflation nulle et le plein emploi'], bonne: 1,
      pourquoi: [r`Un chômage nul n'est pas atteignable : en dessous du taux stabilisant l'inflation, l'inflation ne cesse de monter.`, r`Dans l'exemple : 2 % d'inflation et 6 % de chômage. C'est le seul point où l'inflation reste à la cible.`, r`La cible n'est pas zéro, et le plein emploi n'est pas compatible avec une inflation constante.`] },
    { id: 'ci10', notion: 'ciblage', enonce: r`En pleine expansion, les restaurants d'une ville sont complets tous les soirs. Selon le manuel, pourquoi cela peut-il lancer une spirale salaires-prix ?`,
      choix: [r`saturés comme leurs concurrents, ils ne perdent rien à monter leurs prix : la concurrence faiblit, les marges augmentent et la courbe des prix descend`, r`ils doivent investir dans de nouvelles salles, ce qui augmente l'offre et fait baisser les prix`, r`leurs marges augmentent, ce qui déplace la courbe des salaires vers le haut`], bonne: 0,
      pourquoi: [r`C'est la contrainte de capacités : une autre raison pour laquelle un chômage faible fait monter les prix.`, r`Construire de nouvelles capacités prend du temps : en attendant, ce sont les prix qui montent.`, r`Des marges plus élevées déplacent la courbe des <b>prix</b> vers le bas. La courbe des salaires dépend du pouvoir des salariés.`] },
    { id: 'ci11', notion: 'ciblage', enonce: r`En 2001, la Fed baisse fortement son taux, et le gouvernement baisse les impôts et augmente ses dépenses. Dans le modèle du manuel :`,
      choix: [r`les deux politiques font remonter la droite de demande agrégée : l'économie revient de D vers C le long de la courbe de Phillips`, r`les deux politiques déplacent la courbe de Phillips vers le bas`, r`la baisse des taux agit sur l'offre (les capacités), la relance budgétaire sur la demande`], bonne: 0,
      pourquoi: [r`C'est un policy mix face à un choc de demande négatif : les deux leviers agissent sur la demande agrégée, et l'économie remonte le long de la courbe.`, r`La courbe de Phillips ne bouge que si l'inflation anticipée (ou l'offre) change. Ici, on se déplace le long de la courbe.`, r`Les deux politiques passent par la demande agrégée : investissement et consommation pour l'une, impôts et dépenses publiques pour l'autre.`] },
    { id: 'ci12', notion: 'ciblage', enonce: r`Pourquoi les banques centrales des pays développés visent-elles environ 2 % d'inflation plutôt que 0 % ?`,
      choix: [r`un peu d'inflation « graisse les rouages » du marché du travail et laisse au taux réel la possibilité de descendre sous zéro en récession`, r`avec 0 % d'inflation, le taux réel serait toujours au-dessus du taux nominal`, r`avec 0 % d'inflation, le niveau des prix baisserait chaque année`], bonne: 0,
      pourquoi: [r`Les deux arguments du manuel : des salaires réels qui peuvent baisser sans baisse du salaire nominal, et une marge pour la politique monétaire au plancher zéro.`, r`Avec une inflation nulle, le taux réel est <b>égal</b> au taux nominal. Il ne le dépasse qu'en déflation.`, r`Une inflation de 0 % veut dire des prix stables, pas des prix qui baissent.`] },
    { id: 'cio1', notion: 'ciblage', ouverte: true, enonce: r`Définissez le ciblage de l'inflation et expliquez pourquoi on l'a confié à des banques centrales indépendantes.`,
      modele: r`Le ciblage de l'inflation est un régime de politique monétaire dans lequel la banque centrale modifie les taux d'intérêt pour influencer la demande agrégée, afin de maintenir l'économie proche d'une cible d'inflation, souvent fixée par le gouvernement. Les élus peuvent être tentés de réduire le chômage tout de suite, quitte à créer de l'inflation plus tard, pour être réélus. Une banque centrale indépendante, avec une cible explicite, résiste mieux à ces pressions. Son engagement garde l'inflation anticipée proche de la cible, ce qui empêche une spirale salaires-prix.`,
      attendu: [r`La définition : taux d'intérêt, demande agrégée, <b>cible d'inflation</b>.`, r`La <b>tentation politique</b> : moins de chômage maintenant, inflation plus tard.`, r`L'indépendance rend l'engagement <b>crédible</b> et ancre les <b>anticipations</b>.`] },
    { id: 'cio2', notion: 'ciblage', ouverte: true, enonce: r`Une économie cible 2 % d'inflation, avec un taux de chômage stabilisant l'inflation de 6 %. Un choc de demande positif fait baisser le chômage. Que se passe-t-il et que fait la banque centrale ? Illustrez avec la courbe de Phillips.`,
      modele: r`Au départ, l'économie est au point où l'inflation vaut 2 % et le chômage 6 %. Le choc de demande positif fait passer le chômage sous 6 % : un écart de négociation positif apparaît et l'inflation monte au-dessus de la cible, le long de la courbe de Phillips. Si rien n'est fait, l'inflation anticipée augmente et la courbe se déplace vers le haut. La banque centrale monte donc son taux d'intérêt pour réduire la demande agrégée, ramener le chômage à 6 % et l'inflation à 2 %.`,
      attendu: [r`Chômage sous le taux stabilisant l'inflation : <b>inflation au-dessus de la cible</b>, le long de la courbe.`, r`Le risque : hausse des <b>anticipations</b> et déplacement de la courbe (spirale).`, r`La réponse : <b>hausse du taux d'intérêt</b>, baisse de la demande agrégée.`] },
    { id: 'cio3', notion: 'ciblage', ouverte: true, enonce: r`Pourquoi le choc pétrolier des années 2000 n'a-t-il pas relancé l'inflation comme ceux des années 1970 ?`,
      modele: r`Dans les années 1970, la hausse du prix du pétrole a créé un écart de négociation positif, puis les anticipations d'inflation se sont ajustées à la hausse : une spirale salaires-prix s'est installée. Dans les années 2000, les banques centrales étaient indépendantes et engagées sur une cible d'inflation. Même si l'inflation montait temporairement, personne ne s'attendait à ce que la hausse soit permanente. L'inflation anticipée est restée proche de la cible et la spirale ne s'est pas enclenchée.`,
      attendu: [r`Le rôle des <b>anticipations d'inflation</b> dans la spirale salaires-prix.`, r`L'<b>engagement</b> des banques centrales sur une cible (ciblage, indépendance).`, r`Une hausse perçue comme <b>temporaire</b> : pas d'ajustement des anticipations.`] },
    { id: 'cio4', notion: 'ciblage', ouverte: true, enonce: r`Décrivez le policy mix américain après l'éclatement de la bulle technologique, au début des années 2000.`,
      modele: r`L'éclatement de la bulle technologique fait chuter l'investissement des entreprises : c'est un choc de demande négatif, la croissance ralentit et le chômage monte. La Réserve fédérale mène une politique monétaire expansionniste : elle baisse son taux d'environ 6,2 % en 2000 à 1,1 % en 2003, ce qui relance l'investissement en logements. Le gouvernement mène en même temps une politique budgétaire expansionniste, avec des baisses d'impôts et une hausse des dépenses. La combinaison des deux ramène la demande agrégée vers son niveau de départ.`,
      attendu: [r`Le choc : chute de l'<b>investissement</b> (choc de demande négatif).`, r`<b>Politique monétaire</b> : forte baisse du taux de la Fed.`, r`<b>Politique budgétaire</b> : baisses d'impôts et hausse des dépenses.`] },
    /* ---------- Lire les graphiques du cours ---------- */
    { id: 'gi1', notion: 'probleme', visuel: elections(), enonce: r`Graphique : inflation et victoire à l'élection présidentielle américaine (1912-2012). Que montre la droite de meilleur ajustement ?`,
      choix: [r`en moyenne, plus l'inflation est forte l'année de l'élection, plus la marge du parti au pouvoir est faible`, r`chaque fois que l'inflation dépasse 4 %, le parti au pouvoir perd l'élection`, r`plus l'inflation est forte, plus le parti au pouvoir gagne largement`], bonne: 0,
      pourquoi: [r`La droite descend : une relation négative en moyenne, d'environ 1,1 point de marge en moins par point d'inflation.`, r`C'est une tendance moyenne, pas une règle : en 1948 (7,8 % d'inflation) ou en 1916 (7,6 %), le parti au pouvoir a gagné.`, r`Tu lis la pente à l'envers : la droite descend de gauche à droite.`] },
    { id: 'gi2', notion: 'probleme', visuel: elections(), enonce: r`Un camarade conclut de ce graphique : « l'inflation fait perdre les élections ». Quelle réponse est la plus juste ?`,
      choix: [r`le graphique montre une corrélation assez lâche (R² = 0,36), qui ne prouve pas à elle seule une causalité`, r`il a raison : chaque point situé à droite est une défaite`, r`il a tort : le nuage montre une relation positive entre inflation et victoire`], bonne: 0,
      pourquoi: [r`Beaucoup de points sont loin de la droite et d'autres causes jouent (guerre, récession, candidats). Le graphique suggère que les électeurs sanctionnent l'inflation, sans le démontrer.`, r`Faux : 1916 et 1948 ont une forte inflation et une victoire du parti au pouvoir.`, r`La relation est négative : la droite descend.`] },
    { id: 'gi4', notion: 'probleme', visuel: inflationPays(), enonce: r`D'après ce graphique, que s'est-il passé en Chine entre 1996-2000 et 2011-2015 ?`,
      choix: [r`une désinflation : les prix ont continué de monter, de moins en moins vite`, r`une déflation : les prix ont baissé`, r`une stabilité des prix`], bonne: 0,
      pourquoi: [r`Le taux passe de 8,1 % à 0,8 % : il baisse mais reste positif, donc les prix montent encore.`, r`Il y a déflation quand le taux devient négatif. La courbe chinoise reste au-dessus de zéro.`, r`Les prix ne sont stables qu'avec un taux nul. Ici le taux reste positif sur toute la période.`] },
    { id: 'gi5', notion: 'probleme', visuel: inflationPays(), enonce: r`La courbe du Royaume-Uni est presque plate, autour de 2 %. Qu'est-ce que cela signifie ?`,
      choix: [r`les prix augmentent d'environ 2 % chaque année`, r`les prix sont stables`, r`le Royaume-Uni connaît une désinflation`], bonne: 0,
      pourquoi: [r`Un taux d'inflation stable veut dire que les prix montent au même rythme chaque année.`, r`Confusion classique entre le taux et le niveau : un taux stable de 2 % fait monter les prix de 2 % par an.`, r`Une désinflation est une baisse du taux. Ici le taux reste entre 1,7 et 2,1 %.`] },
    { id: 'gi6', notion: 'probleme', visuel: inflationPays(), enonce: r`Au Japon, le taux d'inflation passe de −1,9 % (1996-2000) à −0,5 % (2006-2010). Comment décrire ces années ?`,
      choix: [r`une déflation qui ralentit : les prix baissent, de moins en moins vite`, r`une désinflation`, r`une inflation croissante : les prix montent de plus en plus vite`], bonne: 0,
      pourquoi: [r`Le taux est négatif (les prix baissent) mais il se rapproche de zéro : la baisse ralentit.`, r`Une désinflation est une baisse du taux d'inflation. Ici le taux monte (de −1,9 à −0,5).`, r`Tant que le taux est négatif, les prix baissent : ils ne montent pas.`] },
    { id: 'gi7', notion: 'probleme', visuel: inflationPays(), enonce: r`Sur ce graphique, dans quel cas le niveau général des prix a-t-il baissé ?`,
      choix: [r`au Japon, de 1996 à 2010`, r`en Chine, en 2011-2015`, r`au Royaume-Uni, en 2001-2005`], bonne: 0,
      pourquoi: [r`C'est le seul cas où la courbe est sous zéro : un taux d'inflation négatif, donc une déflation.`, r`En Chine, le taux tombe à 0,8 %, mais il reste positif : les prix montent encore.`, r`Le taux britannique est de 1,7 % : les prix montent.`] },
    { id: 'gi8', notion: 'probleme', visuel: japonTaux(), enonce: r`D'après ce graphique, quel était le taux d'intérêt réel au Japon en 1996-2000 ?`,
      choix: [r`3,4 %`, r`−0,4 %`, r`1,5 %`], bonne: 0,
      pourquoi: [r`Taux réel = taux nominal − inflation $= 1{,}5 - (-1{,}9) = 3{,}4\,\%$. C'est le premier point de la courbe du taux réel.`, r`−0,4 %, c'est le taux réel de 2011-2015, quand l'inflation est redevenue positive.`, r`1,5 %, c'est le taux nominal. En déflation, le taux réel est plus élevé que le taux nominal.`] },
    { id: 'gi9', notion: 'probleme', visuel: japonTaux(), enonce: r`De 1996-2000 à 2011-2015, le taux nominal japonais ne baisse que de 0,3 point. Que devient le taux réel ?`,
      choix: [r`il baisse de 3,8 points, parce que l'inflation remonte de −1,9 % à +1,6 %`, r`il baisse lui aussi de 0,3 point`, r`il monte, parce que l'inflation remonte`], bonne: 0,
      pourquoi: [r`De 3,4 % à −0,4 % : l'essentiel de la baisse vient de l'inflation, pas du taux nominal.`, r`Ce serait vrai si l'inflation ne bougeait pas. Elle augmente de 3,5 points, ce qui fait chuter le taux réel.`, r`Une inflation plus forte fait <b>baisser</b> le taux réel : $r = i - \pi$.`] },
    { id: 'gi10', notion: 'probleme', visuel: japonTaux(), enonce: r`Jusqu'en 2006-2010, la courbe du taux réel est au-dessus de celle du taux nominal. Pourquoi ?`,
      choix: [r`parce que l'inflation est négative : en déflation, le taux réel dépasse le taux nominal`, r`parce que la Banque du Japon fixe directement un taux réel plus élevé`, r`parce que le taux nominal est négatif`], bonne: 0,
      pourquoi: [r`$r = i - \pi$ : si $\pi < 0$, on ajoute sa valeur absolue au taux nominal.`, r`La banque centrale fixe un taux nominal. Le taux réel en découle, une fois l'inflation connue.`, r`Le taux nominal reste positif (1,2 à 1,5 %). C'est l'inflation qui est négative.`] },
    { id: 'gi11', notion: 'conflit', visuel: phillips1861(), enonce: r`Graphique de Phillips (Royaume-Uni, 1861-1913). Que montre ce nuage de points ?`,
      choix: [r`une relation inverse : les années de chômage faible sont celles où les salaires montent vite`, r`une relation positive : plus le chômage est élevé, plus les salaires montent`, r`aucune relation entre chômage et salaires`], bonne: 0,
      pourquoi: [r`Le nuage descend de gauche à droite : c'est la courbe de Phillips.`, r`Tu lis la pente à l'envers : les points à fort chômage (à droite) sont en bas.`, r`Les points ne sont pas alignés parfaitement, mais la tendance est nette, et la courbe ajustée la résume.`] },
    { id: 'gi12', notion: 'conflit', visuel: phillips1861(), enonce: r`En 1879, le chômage atteint 9,1 %. D'après le graphique, cette année-là, les salaires nominaux :`,
      choix: [r`ont baissé`, r`ont fortement augmenté`, r`n'ont pas bougé`], bonne: 0,
      pourquoi: [r`Le point de 1879 est sous zéro (environ −2,4 %) : avec un chômage très élevé, les salaires baissent.`, r`Les fortes hausses de salaires vont avec un chômage faible, comme en 1872 (2,7 % de chômage, plus de 6 % de hausse).`, r`Le point est nettement sous l'axe horizontal : la variation n'est pas nulle.`] },
    { id: 'gi14', notion: 'phillips', visuel: PHILLIPS_FIGEE, enonce: r`Sur cette courbe de Phillips du modèle (emploi en abscisse), à quoi correspond le point B ?`,
      choix: [r`à un boom : chômage sous l'équilibre, écart de négociation positif, inflation de 1 %`, r`à une récession : chômage élevé, les prix baissent`, r`à l'équilibre du marché du travail, avec des prix stables`], bonne: 0,
      pourquoi: [r`B est à droite de A (emploi plus élevé, chômage de 3 %) et au-dessus de zéro : salaires et prix montent de 1 % par an.`, r`C'est le point C : emploi plus faible, inflation négative.`, r`C'est le point A : écart nul, inflation nulle.`] },
    { id: 'gi15', notion: 'phillips', visuel: PHILLIPS_FIGEE, enonce: r`La demande agrégée augmente et l'économie passe de A à B. Comment décrire ce mouvement ?`,
      choix: [r`un déplacement le long de la courbe de Phillips : moins de chômage, plus d'inflation`, r`un déplacement de la courbe de Phillips vers le haut`, r`un choc d'offre négatif`], bonne: 0,
      pourquoi: [r`La courbe ne bouge pas : c'est l'emploi qui change. Un choc de demande fait glisser l'économie sur la courbe.`, r`La courbe se déplace quand l'inflation anticipée change (ou après un choc d'offre), pas quand l'emploi change.`, r`Un choc d'offre passe par le marché du travail et déplace la courbe. Ici c'est la demande agrégée qui bouge.`] },
    { id: 'gi16', notion: 'anticipations', visuel: phillipsUS(), enonce: r`Graphique : courbes de Phillips aux États-Unis (1960-2014). Vers 6 % de chômage, comment l'inflation de la fin des années 1970 se compare-t-elle à celle des années 1960 ?`,
      choix: [r`elle est bien plus élevée : la courbe de Phillips s'est déplacée vers le haut`, r`elle est la même : l'économie s'est déplacée le long de la même courbe`, r`elle est plus faible : la courbe s'est déplacée vers le bas`], bonne: 0,
      pourquoi: [r`Vers 6 % de chômage, l'inflation est d'environ 1 % dans les années 1960, mais de 7,6 % en 1978 et 11,3 % en 1979.`, r`Pour un même chômage, l'inflation n'est plus la même : ce n'est pas un mouvement le long d'une courbe.`, r`La courbe de la fin des années 1970 est nettement au-dessus de celle des années 1960.`] },
    { id: 'gi17', notion: 'anticipations', visuel: phillipsUS(), enonce: r`Quel mécanisme du cours explique le déplacement de la courbe de Phillips entre les années 1960 et la fin des années 1970 ?`,
      choix: [r`la hausse de l'inflation anticipée, nourrie par l'inflation passée, avec des chocs pétroliers qui la renforcent`, r`une hausse de la demande agrégée, qui fait baisser le chômage`, r`une baisse du prix du pétrole`], bonne: 0,
      pourquoi: [r`Inflation = inflation anticipée + écart de négociation : quand les anticipations montent, toute la courbe monte. Les chocs d'offre défavorables la déplacent aussi vers le haut.`, r`Une hausse de la demande agrégée fait glisser l'économie le long de la courbe : elle ne déplace pas la courbe.`, r`Une baisse du prix du pétrole est un choc d'offre favorable : elle ferait plutôt descendre la courbe.`] },
    { id: 'gi18', notion: 'anticipations', visuel: phillipsUS(), enonce: r`Dans les années 1960 (points pleins), le chômage passe de 6,7 % (1961) à 3,5 % (1969). Que fait l'inflation ?`,
      choix: [r`elle monte d'environ 1 % à 5,4 % : l'économie glisse le long de la courbe des années 1960`, r`elle baisse, car moins de chômage veut dire moins d'inflation`, r`elle ne bouge pas : la courbe est plate`], bonne: 0,
      pourquoi: [r`C'est la relation inverse de Phillips : moins de chômage, plus d'inflation, sur une même courbe.`, r`C'est l'inverse : un chômage plus bas va avec une inflation plus forte.`, r`La courbe des années 1960 est pentue, c'est celle de la fin des années 1990-2010 qui est plate.`] },
    { id: 'gi19', notion: 'anticipations', visuel: phillipsUS(), enonce: r`Que montre la courbe ajustée pour la fin des années 1990 à 2014 ?`,
      choix: [r`elle est basse et plate : de fortes variations du chômage vont avec de faibles variations de l'inflation`, r`elle est haute et pentue : l'inflation réagit très fortement au chômage`, r`le chômage n'a plus aucun lien avec l'inflation, la courbe de Phillips a disparu`], bonne: 0,
      pourquoi: [r`En 2009-2010, le chômage dépasse 9 % et l'inflation reste autour de 0 à 2 % : la courbe est plate.`, r`C'était plutôt le cas des années 1960. La courbe récente est la plus basse et la plus plate.`, r`Plate ne veut pas dire inexistante : la courbe a encore une pente, faible.`] },
    { id: 'gi20', notion: 'anticipations', visuel: phillipsUS(), enonce: r`De 1980 à 1983, l'inflation américaine tombe de 13,5 % à 3,2 % pendant que le chômage monte jusqu'à 9,7 %. Comment l'interpréter ?`,
      choix: [r`une désinflation coûteuse : un chômage au-dessus du taux stabilisant l'inflation rend l'écart de négociation négatif`, r`une déflation : le niveau des prix a baissé de 13,5 % à 3,2 %`, r`un choc d'offre favorable, qui a fait baisser à la fois le chômage et l'inflation`], bonne: 0,
      pourquoi: [r`Pour faire reculer l'inflation, il faut un écart de négociation négatif : c'est le coût en chômage de la désinflation.`, r`Le taux d'inflation baisse mais reste positif : les prix montent encore, moins vite. Ce n'est pas une déflation.`, r`Le chômage a monté, il n'a pas baissé.`] },
    { id: 'gi21', notion: 'anticipations', visuel: ANTICIPATIONS_FIGEE, enonce: r`Sur ce graphique du modèle, on passe de B à C sans que le chômage change. Comment l'expliquer ?`,
      choix: [r`l'inflation anticipée est passée de 3 % à 5 % : toute la courbe de Phillips s'est déplacée vers le haut`, r`la demande agrégée a augmenté : l'économie a glissé le long de la courbe`, r`le chômage a monté, ce qui a relancé l'inflation`], bonne: 0,
      pourquoi: [r`B et C ont le même chômage (3 %) : seule l'inflation anticipée a changé, nourrie par l'inflation de l'année précédente.`, r`Glisser le long de la courbe, c'est le passage de A à B, quand le chômage baisse.`, r`B et C sont à la même abscisse : le chômage n'a pas bougé.`] },
    { id: 'gi22', notion: 'anticipations', visuel: ANTICIPATIONS_FIGEE, enonce: r`En C, l'inflation est de 7 %. Si le chômage reste à 3 % (écart de négociation de 2 %), quelle sera l'inflation l'année suivante ?`,
      choix: [r`9 %`, r`7 %`, r`5 %`], bonne: 0,
      pourquoi: [r`L'inflation anticipée devient 7 % (celle de l'année passée) ; on ajoute l'écart de 2 % : $7 + 2 = 9\,\%$.`, r`L'inflation resterait à 7 % seulement si l'écart de négociation était nul, donc avec 6 % de chômage.`, r`5 %, c'est le point B, une période plus tôt. Tant que le chômage reste bas, l'inflation monte.`] },
    { id: 'gi23', notion: 'chocs', visuel: phillipsUK(), enonce: r`Graphique : inflation et chômage au Royaume-Uni. De 1973 à 1975, l'inflation passe d'environ 9,5 % à près de 23 % et le chômage monte. Quel type de choc ce mouvement suggère-t-il ?`,
      choix: [r`un choc d'offre négatif (le premier choc pétrolier)`, r`un choc de demande négatif`, r`un choc de demande positif`], bonne: 0,
      pourquoi: [r`Chômage et inflation montent ensemble : la signature d'un choc d'offre défavorable, qui déplace la courbe de Phillips vers le haut.`, r`Un choc de demande négatif fait monter le chômage mais baisser l'inflation.`, r`Un choc de demande positif ferait baisser le chômage. Ici il monte.`] },
    { id: 'gi24', notion: 'chocs', visuel: phillipsUK(), enonce: r`Au début des années 1980, l'inflation britannique retombe de 15 % (1980) vers 4 à 5 %, tandis que le chômage grimpe vers 11 à 12 %. Que montre ce mouvement ?`,
      choix: [r`le coût de la désinflation : faire baisser l'inflation a exigé un chômage élevé`, r`une déflation : les prix ont baissé de 15 %`, r`un nouveau choc pétrolier`], bonne: 0,
      pourquoi: [r`Avec un chômage au-dessus du taux stabilisant l'inflation, l'écart de négociation est négatif et l'inflation recule, au prix de nombreux chômeurs.`, r`L'inflation reste positive : les prix montent moins vite, ils ne baissent pas.`, r`Un choc pétrolier ferait monter l'inflation. Ici elle baisse.`] },
    { id: 'gi25', notion: 'chocs', visuel: phillipsUK(), enonce: r`D'après le graphique, quelle était environ l'inflation britannique en 2008 ?`,
      choix: [r`3,5 %`, r`5,7 %`, r`7,5 %`], bonne: 0,
      pourquoi: [r`Le point marqué 2008 est à environ 3,5 % en ordonnée.`, r`5,7 %, c'est l'abscisse du point : le taux de chômage, pas l'inflation.`, r`7,5 %, c'est l'inflation de 1991.`] },
    { id: 'gi26', notion: 'chocs', visuel: phillipsUK(), enonce: r`Depuis le milieu des années 1990, l'inflation britannique reste entre 1 et 4 % alors que le chômage varie de 5 à 8 %. Quelle lecture le cours en propose-t-il ?`,
      choix: [r`les anticipations d'inflation restent ancrées près de la cible de la banque centrale : la relation est basse et plate`, r`le chômage n'a plus aucun effet sur les salaires`, r`l'inflation a disparu parce qu'il n'y a plus de chocs pétroliers`], bonne: 0,
      pourquoi: [r`Avec le ciblage de l'inflation (le Royaume-Uni l'adopte en 1992), l'inflation anticipée ne s'emballe plus : pas de spirale salaires-prix.`, r`Une relation plate n'est pas une absence de relation : le chômage pèse encore, mais l'inflation bouge peu.`, r`Il y a eu un troisième choc pétrolier (2002-2008). Il n'a pas relancé l'inflation, justement parce que les anticipations n'ont pas bougé.`] },
    { id: 'gi27', notion: 'monetaire', visuel: OBLIGATION_FIGEE, enonce: r`Le taux d'intérêt du marché passe de 2 % à 3 %. D'après la courbe, le prix de cette obligation :`,
      choix: [r`baisse, vers 91 ou 92 €`, r`monte, vers 109 ou 110 €`, r`reste à 100 €, puisque le coupon ne change pas`], bonne: 0,
      pourquoi: [r`La courbe descend : un taux plus élevé fait baisser le prix, jusqu'à ce que l'obligation rapporte 3 % à son acheteur.`, r`C'est ce qui arrive quand le taux baisse à 1 %. Prix et taux varient en sens inverse.`, r`C'est justement parce que le coupon est fixe que le prix doit s'ajuster quand le taux du marché change.`] },
    { id: 'gi28', notion: 'monetaire', visuel: OBLIGATION_FIGEE, enonce: r`La banque centrale achète massivement des obligations (quantitative easing). Sur ce graphique, que se passe-t-il ?`,
      choix: [r`le prix des obligations monte et leur rendement baisse : on se déplace vers la gauche de la courbe`, r`le prix et le rendement des obligations montent ensemble`, r`le prix des obligations baisse et leur rendement monte`], bonne: 0,
      pourquoi: [r`La demande d'obligations augmente, leur prix monte ; avec des versements fixes, le rendement (le taux) baisse. C'est le but du QE.`, r`Impossible sur cette courbe : quand le prix monte, le taux baisse.`, r`C'est l'effet d'une vente d'obligations, ou d'une hausse des taux.`] },
    { id: 'gi29', notion: 'monetaire', visuel: OBLIGATION_FIGEE, enonce: r`Un journal titre : « le taux à 10 ans bondit ». Pour ceux qui détiennent déjà des obligations à 10 ans, cela signifie :`,
      choix: [r`que le prix de leurs obligations baisse`, r`que leurs obligations prennent de la valeur`, r`rien, puisque leurs coupons ne changent pas`], bonne: 0,
      pourquoi: [r`Le taux à 10 ans est le rendement de ces obligations : s'il monte, leur prix baisse.`, r`Confusion entre prix et rendement : un rendement plus élevé veut dire un prix plus bas.`, r`Les coupons ne changent pas, mais la valeur de marché de l'obligation baisse : celui qui la revend perd.`] },
    { id: 'gi30', notion: 'limites', visuel: PLANCHER_FIGE, enonce: r`L'inflation anticipée est de 2 % (droite pleine). Quel est le taux d'intérêt réel le plus bas que la banque centrale peut obtenir ?`,
      choix: [r`−2 %`, r`0 %`, r`2 %`], bonne: 0,
      pourquoi: [r`Le taux nominal ne descend pas sous zéro : à $i = 0$, la droite donne $r = 0 - 2 = -2\,\%$.`, r`Zéro est le plancher du taux <b>nominal</b>. Le taux réel peut être négatif.`, r`2 %, c'est l'inflation anticipée. Le taux réel minimal est son opposé.`] },
    { id: 'gi31', notion: 'limites', visuel: PLANCHER_FIGE, enonce: r`L'économie passe à une déflation anticipée de 1 % (droite en pointillé). Que devient le taux réel le plus bas possible ?`,
      choix: [r`il monte à +1 % : même à taux nominal nul, le crédit reste cher en termes réels`, r`il descend à −1 %, ce qui facilite la relance`, r`il reste à −2 %`], bonne: 0,
      pourquoi: [r`À $i = 0$, $r = 0 - (-1) = +1\,\%$. La déflation rend le plancher zéro plus contraignant.`, r`Tu as oublié le signe : avec une inflation négative, le taux réel est supérieur au taux nominal.`, r`−2 %, c'était le plancher avec 2 % d'inflation anticipée. Il dépend de l'inflation anticipée.`] },
    { id: 'gi32', notion: 'ciblage', visuel: independance(), enonce: r`Graphique : indépendance des banques centrales et inflation moyenne (pays de l'OCDE). Que montre la droite de meilleur ajustement ?`,
      choix: [r`une corrélation négative : les pays à banque centrale plus indépendante ont eu en moyenne moins d'inflation`, r`une corrélation positive : plus d'indépendance, plus d'inflation`, r`aucune relation entre les deux`], bonne: 0,
      pourquoi: [r`La droite descend : environ 0,8 point d'inflation de moins par point d'indépendance (Portugal 13,9 % pour un indice de 3, Allemagne 3,5 % pour 13).`, r`Tu lis la pente à l'envers : les pays les plus à droite sont les plus bas.`, r`Les points sont assez serrés autour d'une droite qui descend nettement.`] },
    { id: 'gi33', notion: 'ciblage', visuel: independance(), enonce: r`Peut-on conclure de ce graphique que l'indépendance de la banque centrale fait baisser l'inflation ?`,
      choix: [r`pas à lui seul : il montre une corrélation, qui suggère ce lien sans le prouver`, r`oui : la pente de la droite prouve la causalité`, r`non, car la relation est positive`], bonne: 0,
      pourquoi: [r`C'est la prudence du manuel : beaucoup d'observateurs pensent que l'indépendance réduit l'inflation, et les faits le suggèrent, mais une corrélation ne démontre pas une causalité.`, r`Une pente mesure une association statistique. D'autres facteurs propres à chaque pays peuvent jouer.`, r`La relation est négative : la droite descend.`] },
    { id: 'gi35', notion: 'ciblage', visuel: policyMix(), enonce: r`Graphique : les États-Unis après l'éclatement de la bulle technologique. Que fait la Réserve fédérale entre 2000 et 2003 ?`,
      choix: [r`elle baisse fortement son taux, de 6,24 % à 1,13 %, pour soutenir la demande agrégée`, r`elle relève son taux pour freiner l'inflation`, r`elle laisse son taux inchangé et laisse agir la politique budgétaire`], bonne: 0,
      pourquoi: [r`Face à la chute de l'investissement (choc de demande négatif), elle rend le crédit moins cher.`, r`L'inflation baisse sur la période (de 3,4 % à 1,6 % en 2002) : relever le taux aggraverait la récession.`, r`La courbe du taux de la Fed descend nettement. Politique monétaire et politique budgétaire ont agi ensemble : c'est le policy mix.`] },
    { id: 'gi36', notion: 'ciblage', visuel: policyMix(), enonce: r`La Fed baisse son taux dès 2001, mais le chômage monte encore jusqu'en 2003. Pourquoi ?`,
      choix: [r`la politique monétaire agit avec retard : l'investissement des entreprises réagit lentement à la baisse des taux`, r`la baisse des taux fait monter le chômage`, r`la Fed cherchait à augmenter le chômage pour faire baisser l'inflation`], bonne: 0,
      pourquoi: [r`Le manuel le note : l'investissement en logements repart vite, celui des entreprises seulement en 2003, et le chômage réagit plus lentement que la croissance.`, r`Une baisse des taux stimule la demande agrégée et l'emploi. Ici elle n'a pas encore fait tout son effet.`, r`L'inflation était déjà en baisse : la Fed voulait soutenir l'activité, pas la freiner.`] },

    /* ---------- Analyse de graphique, questions ouvertes ---------- */
    { id: 'gio1', notion: 'anticipations', ouverte: true, visuel: phillipsUS(), enonce: r`Décrivez l'évolution de l'inflation et du chômage aux États-Unis de 1960 à 2014. Expliquez pourquoi la courbe de Phillips s'est déplacée. Quel enseignement en tirer pour les décideurs publics ?`,
      modele: r`Constat : dans les années 1960, les points s'alignent sur une courbe basse et pentue : le chômage baisse de 6,7 % à 3,5 % et l'inflation monte de 1 % à 5,4 %. À la fin des années 1970, la courbe est beaucoup plus haute (7,6 % à 11,3 % d'inflation vers 6 % de chômage). Elle redescend ensuite et devient basse et plate. Mécanisme : inflation = inflation anticipée + écart de négociation ; quand le chômage reste sous son taux stabilisant, l'inflation passée nourrit les anticipations et toute la courbe monte ; les chocs pétroliers l'ont encore relevée. Enseignement : l'arbitrage inflation-chômage n'est que temporaire (Friedman) ; la courbe n'est pas un menu, et viser durablement un chômage trop bas donne une inflation croissante.`,
      attendu: [r`Lecture : courbe basse des années 1960, <b>déplacement vers le haut</b> dans les années 1970, courbe basse et plate ensuite.`, r`Le long de la courbe (chômage) / déplacement de la courbe (<b>anticipations</b>, chocs d'offre).`, r`$\pi = \pi^{e} + $ écart de négociation ; inflation <b>croissante</b> si le chômage reste trop bas.`, r`Enseignement : arbitrage <b>temporaire</b> (Friedman), la courbe n'est pas un ensemble des possibles.`] },
    { id: 'gio2', notion: 'probleme', ouverte: true, visuel: japonTaux(), enonce: r`Décrivez l'évolution du taux d'intérêt nominal et de l'inflation au Japon de 1996 à 2015. Expliquez pourquoi le taux réel a chuté. Quel dilemme la déflation pose-t-elle à une banque centrale ?`,
      modele: r`Constat : le taux nominal reste presque stable (de 1,5 % à 1,2 %), tandis que l'inflation passe de −1,9 % à +1,6 %. Le taux réel tombe de 3,4 % à −0,4 %. Mécanisme : d'après l'équation de Fisher, $r = i - \pi$ ; en déflation, le taux réel dépasse le taux nominal, et c'est le retour de l'inflation qui le fait chuter. Conséquence et dilemme : en déflation, la banque centrale voudrait baisser le taux réel pour relancer l'investissement et la consommation, mais son taux nominal bute sur le plancher zéro ; le taux réel reste alors trop élevé. Elle doit recourir à des outils non conventionnels (QE) ou chercher à faire remonter l'inflation anticipée, au risque de la laisser ensuite s'emballer.`,
      attendu: [r`Lecture : taux nominal <b>presque stable</b>, inflation de −1,9 % à +1,6 %, taux réel de <b>3,4 %</b> à <b>−0,4 %</b>.`, r`Équation de Fisher : $r = i - \pi$ ; en déflation, <b>r &gt; i</b>.`, r`Le <b>plancher zéro</b> empêche de baisser assez le taux réel en déflation.`, r`Réponses : <b>QE</b>, faire remonter l'inflation anticipée ; le risque inverse si l'inflation repart.`] },
    { id: 'gio3', notion: 'chocs', ouverte: true, visuel: phillipsUK(), enonce: r`Décrivez le parcours de l'économie britannique de 1973 à la fin des années 1980 sur ce graphique. Expliquez-le à l'aide des chocs d'offre et du coût de la désinflation.`,
      modele: r`Constat : entre 1973 et 1975, l'inflation passe d'environ 9,5 % à près de 23 % pendant que le chômage monte ; elle remonte à environ 15 % en 1980 ; puis, au début des années 1980, elle retombe vers 4 à 5 % tandis que le chômage grimpe vers 11 à 12 %. Mécanisme : les chocs pétroliers de 1973-1974 et 1979-1980 sont des chocs d'offre négatifs : la courbe des prix descend, un écart de négociation positif apparaît, l'inflation monte, et le nouvel équilibre du marché du travail a plus de chômage. Pour faire reculer l'inflation, il faut ensuite un écart de négociation négatif, donc un chômage au-dessus du taux stabilisant l'inflation. Conséquence : la désinflation des années 1980 a coûté une très forte hausse du chômage.`,
      attendu: [r`Lecture : <b>chômage et inflation en hausse ensemble</b> (1973-1975, 1979-1980), puis inflation en baisse avec un chômage très élevé.`, r`Les <b>chocs pétroliers</b> = chocs d'offre négatifs : courbe des prix vers le bas, écart positif.`, r`Le nouvel équilibre a un <b>chômage plus élevé</b>.`, r`Le <b>coût de la désinflation</b> : un écart de négociation négatif exige beaucoup de chômage.`] },
    { id: 'gio4', notion: 'ciblage', ouverte: true, visuel: independance(), enonce: r`Décrivez la relation entre l'indépendance des banques centrales et l'inflation dans les pays de l'OCDE. Expliquez pourquoi une banque centrale indépendante pourrait réduire l'inflation. Peut-on parler de causalité ?`,
      modele: r`Constat : la relation est négative. Le Portugal (indice 3) a eu 13,9 % d'inflation moyenne de 1962 à 1990, l'Allemagne (indice 13) 3,5 % ; la droite de meilleur ajustement perd environ 0,8 point d'inflation par point d'indépendance. Mécanisme : un gouvernement est tenté de promettre moins de chômage avant une élection, quitte à avoir plus d'inflation ensuite. Une banque centrale indépendante, avec une cible explicite, résiste mieux à ces pressions ; son engagement est crédible, il maintient l'inflation anticipée près de la cible et empêche la spirale salaires-prix. Limite : le graphique montre une corrélation, qui suggère ce lien sans le prouver ; d'autres caractéristiques des pays peuvent jouer.`,
      attendu: [r`Lecture : <b>corrélation négative</b>, avec deux exemples chiffrés (Portugal, Allemagne).`, r`La tentation des élus (<b>cycle électoral</b>) et la <b>crédibilité</b> d'une banque centrale indépendante.`, r`Mécanisme : <b>inflation anticipée</b> ancrée, pas de spirale salaires-prix.`, r`Prudence : <b>corrélation n'est pas causalité</b>.`] },
    { id: 'gio5', notion: 'monetaire', ouverte: true, visuel: OBLIGATION_FIGEE, enonce: r`Le taux des obligations d'État à 10 ans d'un pays passe de 1 % à 2 % en un an. À l'aide du graphique, expliquez ce que cela signifie pour le prix des obligations, puis quelles peuvent être les conséquences pour l'économie.`,
      modele: r`Constat : sur le graphique, le prix d'une obligation diminue quand le taux du marché augmente ; passer de 1 % à 2 % fait tomber le prix de l'obligation de l'exemple d'environ 109,5 € à 100 €. Mécanisme : une obligation verse des montants fixes ; si les nouveaux placements rapportent plus, les anciennes obligations ne trouvent preneur qu'à un prix plus bas. Rendement et prix varient en sens inverse. Conséquences : les détenteurs d'obligations (banques, épargnants) subissent des pertes ; l'État emprunte plus cher ; les taux des prêts aux ménages et aux entreprises tendent à suivre ; le prix des actifs baisse. Par les canaux de transmission (taux de marché, prix des actifs, confiance), l'investissement et la consommation ralentissent : la demande agrégée baisse.`,
      attendu: [r`Lecture : <b>prix en baisse</b> quand le taux monte (environ 109,5 € à 100 € dans l'exemple).`, r`Mécanisme : versements fixes, donc <b>prix et rendement en sens inverse</b>.`, r`Conséquences financières : pertes des détenteurs, <b>État qui emprunte plus cher</b>.`, r`Conséquences réelles : crédit plus cher, <b>demande agrégée</b> en baisse (canaux de transmission).`] },
    { id: 'durpb1', notion: 'probleme', enonce: r`Un étudiant emprunte 10 000 € sur un an à un taux nominal de 2 %. Pendant l'année, les prix baissent de 2 %. Que rembourse-t-il, en euros et en pouvoir d'achat ?`,
      choix: [r`10 200 €, soit environ 4 % de pouvoir d'achat de plus que ce qu'il a emprunté`, r`10 200 €, soit à peu près le même pouvoir d'achat : la baisse des prix compense les intérêts`, r`10 000 €, car la baisse des prix annule les intérêts`], bonne: 0,
      pourquoi: [r`Taux réel : $2 - (-2) = 4\,\%$. Les 10 200 € remboursés achètent environ 4 % de biens de plus que les 10 000 € empruntés : la déflation alourdit la dette.`, r`Erreur de signe : en déflation, l'inflation négative s'ajoute au taux nominal. Le taux réel est de 4 %, pas de 0 %.`, r`La dette est fixée en euros : il rembourse 10 200 € quoi qu'il arrive aux prix. C'est sa valeur réelle qui change.`],
      correction: [[r`Remboursement nominal.`, r`10\,000 \times 1{,}02 = 10\,200`], [r`Taux réel.`, r`r = 2 - (-2) = 4\,\%`]] },
    { id: 'durcf1', notion: 'conflit', enonce: r`La concurrence s'intensifie sur les marchés des biens (marges plus faibles) et, en même temps, une récession fait monter le chômage. Pour l'écart de négociation :`,
      choix: [r`les deux effets vont dans le même sens : l'écart devient négatif, ce qui pousse les prix à la baisse`, r`les deux effets se compensent : la courbe des prix monte, mais le chômage plus élevé la fait redescendre`, r`l'écart devient positif, car la courbe des prix passe au-dessus de la courbe des salaires`], bonne: 0,
      pourquoi: [r`Moins de marge : la courbe des prix monte. Plus de chômage : on descend le long de la courbe des salaires. La courbe des salaires passe sous la courbe des prix : écart négatif.`, r`Le chômage ne déplace pas la courbe des prix : il fait bouger le point le long de la courbe des salaires. Les deux effets s'ajoutent.`, r`L'écart est le salaire de la courbe des salaires <b>moins</b> celui de la courbe des prix : si la courbe des prix est au-dessus, il est négatif.`] },
    { id: 'durch1', notion: 'chocs', enonce: r`Un choc pétrolier porte l'inflation de 3 % à 5 %. La banque centrale veut éviter que l'inflation anticipée suive. Dans le modèle, que doit-elle accepter ?`,
      choix: [r`une hausse du chômage : réduire la demande jusqu'au nouvel équilibre du marché du travail, où l'écart de négociation est nul`, r`rien : en baissant son taux, elle peut réduire à la fois le chômage et l'inflation`, r`une baisse du chômage, car les salariés acceptent des salaires réels plus faibles`], bonne: 0,
      pourquoi: [r`Après le choc, le chômage stabilisant l'inflation est plus élevé. Pour supprimer l'écart positif, il faut atteindre ce nouvel équilibre, avec plus de chômage.`, r`Une baisse du taux augmente la demande : le chômage baisse mais l'écart de négociation grandit, l'inflation monte.`, r`À l'ancien niveau d'emploi, les salariés n'acceptent justement pas la baisse du salaire réel : c'est ce qui crée l'écart positif.`] },
    { id: 'durli1', notion: 'limites', enonce: r`La BCE fixe un taux de 1 % pour toute la zone. L'inflation anticipée est de 3 % en Allemagne (chômage faible) et de 0 % en Espagne (récession). Quels sont les taux réels ?`,
      choix: [r`−2 % en Allemagne, +1 % en Espagne : la politique est plus restrictive là où l'économie va le plus mal`, r`1 % dans les deux pays, puisque le taux est unique`, r`+4 % en Allemagne, +1 % en Espagne : la politique est plus restrictive en Allemagne`], bonne: 0,
      pourquoi: [r`$r = 1 - 3 = -2\,\%$ en Allemagne, $1 - 0 = 1\,\%$ en Espagne. Un taux nominal unique donne des taux réels différents : c'est le problème d'une zone monétaire commune.`, r`Le taux nominal est unique, pas le taux réel, qui dépend de l'inflation anticipée de chaque pays.`, r`Tu as ajouté l'inflation au lieu de la retirer.`],
      correction: [[r`Allemagne.`, r`r = 1 - 3 = -2\,\%`], [r`Espagne.`, r`r = 1 - 0 = 1\,\%`]] },
    { id: 'durtc1', notion: 'change', enonce: r`Une livre sterling valait 1,5698 dollar en novembre 2014 et 1,5131 dollar en novembre 2015. Une machine britannique vaut 10 000 livres. Pour un acheteur américain :`,
      choix: [r`elle passe d'environ 15 700 à 15 130 dollars : les exportations britanniques sont stimulées`, r`elle passe d'environ 6 370 à 6 610 dollars : elle devient plus chère`, r`elle passe d'environ 15 700 à 15 130 dollars, car la livre s'est appréciée`], bonne: 0,
      pourquoi: [r`Prix en dollars = prix en livres × dollars par livre. La livre vaut moins de dollars : elle s'est dépréciée, les produits britanniques sont moins chers aux États-Unis.`, r`Tu as divisé par le taux. Ici la cotation est en dollars pour une livre : il faut multiplier.`, r`Le calcul est juste, mais une livre qui achète moins de dollars s'est <b>dépréciée</b>.`],
      correction: [[r`2014.`, r`10\,000 \times 1{,}5698 \approx 15\,700 \text{ dollars}`], [r`2015.`, r`10\,000 \times 1{,}5131 \approx 15\,130 \text{ dollars}`]] },
    { id: 'durmo1', notion: 'monetaire', enonce: r`L'inflation anticipée est de 2 %. Pour ramener l'économie à l'équilibre, la banque centrale estime qu'il faut un taux réel de 3 %, contre 1 % aujourd'hui. Quelle est sa décision, et son effet attendu sur l'emploi ?`,
      choix: [r`taux directeur de 3 % à 5 % : l'investissement ralentit, la demande agrégée baisse et le chômage remonte vers son taux stabilisant`, r`taux directeur de 3 % à 5 % : l'épargne augmente, l'investissement aussi, et l'emploi progresse`, r`taux directeur de 1 % à 3 % : l'investissement ralentit et le chômage remonte`], bonne: 0,
      pourquoi: [r`Avant : $i = 1 + 2 = 3\,\%$. Après : $i = 3 + 2 = 5\,\%$. Elle freine une économie trop chaude : le chômage remonte, l'écart de négociation se réduit.`, r`Un taux plus élevé renchérit l'emprunt : l'investissement <b>baisse</b>, l'emploi aussi.`, r`Tu as confondu taux réel et taux nominal : la banque centrale fixe un taux nominal égal au taux réel visé plus l'inflation anticipée.`],
      correction: [[r`Taux nominal actuel.`, r`i = 1 + 2 = 3\,\%`], [r`Taux nominal nécessaire.`, r`i = 3 + 2 = 5\,\%`]] },
  ],
};
