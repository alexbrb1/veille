// Unité 14 : chômage et politique fiscale (séances 10 et 11).
// Sources : diapositives « Unité 14 » du cours (vocabulaire et notations du prof), manuel CORE L'Économie, unité 14.
import { fr, nb, tirer, serie } from '../../outils.js';
const r = String.raw;

/* ---------- Graphiques de données du cours ----------
   Valeurs arrondies relevées à l'œil sur les figures des diapositives (CORE L'Économie, unité 14). */
const an = x => String(Math.floor(x + 1e-9));
const val = (v, u = ' %') => (v < -.004 ? '−' : '') + nb(Math.abs(v), 1) + u;
const legende = v => `<small>${v.titre}. ${v.source}.</small>`;
const muetSpec = v => ({ ...v, lecture: () => legende(v) });
// La même figure sans point, sans réglage et sans valeur affichée : pour une question où l'on doit lire soi-même.
const muet = (v, plus = {}) => ({ ...v, point: undefined, params: undefined, lecture: () => legende(v), ...plus });
const creneau = (vals, k, n) => x => { const i = Math.round(x) - 1, g = x - i - .65, l = .7 / n; return i >= 0 && i < vals.length && g >= k * l + .02 && g <= (k + 1) * l - .02 ? vals[i] : 0; };
const categories = noms => x => (Math.abs(x - Math.round(x)) < 1e-6 && noms[Math.round(x) - 1]) || '';

// Figure 14.1 (diapositive 5) : croissance du PIB des États-Unis et recettes publiques en % du PIB, 1870-2015.
// Avant 1951, presque chaque année est relevée ; après, seulement les pics et les creux (droites entre eux).
const CROISS_US = serie([[1871, 4.8], [1872, 4.3], [1873, 5.2], [1874, -.6], [1875, 5.4], [1876, 1.3], [1877, 3.5], [1878, 4.5], [1879, 12.8], [1880, 12.3],
  [1881, 3.8], [1882, 6.7], [1883, 2.8], [1884, 2], [1885, .9], [1886, 3.2], [1887, 4.6], [1888, -.4], [1889, 6.4], [1890, 1.6], [1891, 4.3], [1892, 10.1],
  [1893, -4.9], [1894, -3], [1895, 12.6], [1896, -2], [1897, 10], [1898, 2.2], [1899, 9.5], [1900, 2.9], [1901, 11.7], [1902, 1.2], [1903, 5.1], [1904, -1.2],
  [1905, 8.4], [1906, 12], [1907, 2], [1908, -8.6], [1909, 12.8], [1910, 1.2], [1911, 4.1], [1912, 4.9], [1913, 4.1], [1914, -8], [1916, 14.3], [1917, -2.6],
  [1918, 9.4], [1919, 1.2], [1920, -.6], [1921, -2.3], [1923, 13.7], [1924, 3], [1925, 2.5], [1926, 6.8], [1927, 1], [1928, 1.2], [1929, 6.3], [1930, -8.8],
  [1931, -6.7], [1932, -13.5], [1933, -7.8], [1934, 11.2], [1935, 9.4], [1936, 13.5], [1937, 4.9], [1938, -3.5], [1939, 8.3], [1940, 9.3], [1942, 19.7],
  [1945, 0], [1946, -12], [1947, -1.3], [1948, 4.3], [1949, -.4], [1950, 9], [1955, 7.5], [1958, -.7], [1959, 7.2], [1964, 6.3], [1965, 6.9], [1970, .1],
  [1973, 5.9], [1974, -.4], [1975, -.3], [1978, 5.8], [1980, -.2], [1982, -2], [1984, 7.5], [1991, -.1], [1999, 5], [2001, 1], [2008, .5], [2009, -3],
  [2010, 2.6], [2015, 2.7]]);
const SECTEUR_PUBLIC_US = serie([[1870, 8.3], [1880, 5.9], [1890, 6.4], [1900, 7.2], [1902, 8], [1915, 7.5], [1918, 10.6], [1922, 12.8], [1928, 12.8],
  [1929, 10], [1931, 11.8], [1933, 16], [1934, 17.3], [1936, 14.5], [1938, 17.2], [1940, 16.2], [1941, 19.1], [1942, 24], [1944, 22.5], [1945, 23],
  [1947, 21], [1949, 20.4], [1950, 23], [1955, 23.3], [1960, 25.3], [1964, 26.3], [1965, 25.1], [1969, 29.2], [1972, 27.8], [1975, 29.5], [1980, 29.5],
  [1985, 29.2], [1990, 30], [1995, 31.2], [2000, 32.7], [2003, 28.9], [2006, 31.2], [2008, 29.5], [2010, 28.4], [2012, 28.8], [2015, 32]]);
// Figure 14.15 (diapositive 35) : dette publique du Royaume-Uni en % du PIB, 1700-2014 (pics et creux principaux).
const DETTE_RU = serie([[1700, 16], [1710, 28], [1712, 45], [1720, 44], [1723, 59.5], [1730, 60], [1740, 49], [1750, 76], [1760, 62.6], [1764, 103.5],
  [1770, 97.6], [1778, 83], [1784, 141], [1790, 111], [1800, 154.6], [1802, 131], [1805, 170], [1812, 133], [1815, 166], [1819, 193], [1822, 220],
  [1826, 165.5], [1828, 190.6], [1835, 185.6], [1842, 156.5], [1845, 182], [1852, 140], [1854, 155], [1860, 120], [1870, 86], [1875, 63.5], [1880, 70],
  [1890, 51], [1900, 38], [1903, 44.6], [1913, 31], [1917, 123], [1919, 154], [1920, 134], [1922, 188], [1925, 182.5], [1928, 169.5], [1932, 194],
  [1937, 157.7], [1940, 172.6], [1946, 268], [1948, 219], [1950, 197], [1955, 152.5], [1960, 118], [1965, 101], [1970, 73.4], [1975, 50], [1977, 59.5],
  [1980, 47], [1985, 45.5], [1990, 24], [1992, 25.4], [1995, 41.5], [2000, 30.7], [2003, 31.6], [2007, 37.8], [2010, 72], [2014, 83.4]]);
// Figure 14.16 (diapositive 36) : France et Allemagne, 1980, 1982, 1983. Solde budgétaire T − G en % du PIB, croissance du PIB,
// croissance des exportations et des importations par rapport à 1979. France 1982 : croissance du PIB prise dans le texte du manuel (2,4 %).
const RELANCE = { noms: ['solde T − G', 'PIB', 'exportations', 'importations'], annees: [1980, 1982, 1983],
  fr: [[0, 1.7, 1.6, 12.2], [-3.1, 2.4, 4, 19.9], [-3.6, 1.3, 9.4, 13.4]], de: [[0, 1.6, 5, 9.5], [0, -.5, 19, 11], [.2, 1.7, 15.4, 9.8]] };

const V = {
  us141: { type: 'courbe', titre: 'États-Unis, 1870-2015 : croissance du PIB et taille du secteur public (en %)', source: "D'après CORE L'Économie, figure 14.1 (diapositive 5) ; données : Maddison Project, BEA, Banque mondiale, Wallis (2000). Avant 1951, presque chaque année est relevée ; après, seulement les pics et les creux",
    x: [1870, 2015], y: [-20, 40], etiX: an, axes: ['', 'en %'],
    courbes: [{ f: CROISS_US, nom: 'croissance du PIB', nomEn: .3, nomDessous: true }, { f: SECTEUR_PUBLIC_US, nom: 'recettes publiques (% du PIB)', nomEn: .97 }],
    point: { x: 1932, pas: 1, min: 1871 },
    lecture: ({ x }) => `${an(x)} : croissance du PIB ${val(CROISS_US(x))}, recettes publiques ${val(SECTEUR_PUBLIC_US(x), ' % du PIB')}${legende(V.us141)}` },
  dette: { type: 'courbe', titre: 'Dette publique du Royaume-Uni, 1700-2014 (en % du PIB)', source: "D'après CORE L'Économie, figure 14.15 (diapositive 35) ; données : Thomas et Dimsdale (2017), Banque d'Angleterre. Principaux pics et creux relevés",
    x: [1700, 2014], y: [0, 300], etiX: an, axes: ['', '% du PIB'], aire: true,
    courbes: [{ f: DETTE_RU, nom: 'dette publique', nomEn: .6 }], point: { x: 1946, pas: 1 },
    lecture: ({ x }) => `${an(x)} : dette publique d'environ ${val(DETTE_RU(x), ' % du PIB')}${legende(V.dette)}` },
  relance: { type: 'courbe', titre: 'Succès et échecs de la relance budgétaire française (1980-1983)', source: "D'après CORE L'Économie, figure 14.16 (diapositive 36) ; données : OCDE. Barre bleue : France ; barre blanche : Allemagne. Exportations et importations : croissance par rapport à 1979. France 1982 : la barre du PIB, illisible sur la diapositive, reprend le texte du manuel (2,4 %)",
    x: [.5, 4.5], y: [-5, 21], axes: ['', '% (solde : % du PIB)'], etiX: categories(['solde T − G', 'PIB', 'exportations', 'importations']), aire: true,
    courbes: [{ f: (x, p) => creneau(RELANCE.fr[p.a], 0, 2)(x) }, { f: (x, p) => creneau(RELANCE.de[p.a], 1, 2)(x) }],
    params: [{ id: 'a', nom: 'année : 0 = 1980 (pas de relance), 1 = 1982 (relance), 2 = 1983 (après)', min: 0, max: 2, pas: 1, val: 1 }],
    lecture: ({ p }) => `${RELANCE.annees[p.a]} · France : ${RELANCE.noms.map((n, i) => `${n} ${val(RELANCE.fr[p.a][i], '')}`).join(', ')}<small>Allemagne : ${RELANCE.noms.map((n, i) => `${n} ${val(RELANCE.de[p.a][i], '')}`).join(', ')}. ${V.relance.titre}. ${V.relance.source}.</small>` },
};
// Une année de la figure 14.16, sans réglage ni valeur affichée (questions).
const relanceAnnee = a => muetSpec({ ...V.relance, params: undefined, titre: `${V.relance.titre} : l'année ${RELANCE.annees[a]}`,
  courbes: [{ f: creneau(RELANCE.fr[a], 0, 2) }, { f: creneau(RELANCE.de[a], 1, 2) }] });

/* ---------- Graphiques du modèle du multiplicateur ---------- */
const D45 = { f: x => x, nom: '45° : Y = AD' };
const AXES = ['Production (revenu) Y', 'Demande agrégée AD'];

// Fonction de consommation : c0 déplace la droite, c1 change sa pente.
const visConso = {
  type: 'courbe', x: [0, 100], y: [0, 130], axes: ['Revenu Y', 'Consommation C'],
  courbes: [{ f: (x, p) => p.c0 + p.c1 * x, nom: 'C = c₀ + c₁Y', nomDessous: true }],
  params: [
    { id: 'c0', nom: 'consommation autonome $c_0$', min: 0, max: 40, pas: 5, val: 20 },
    { id: 'c1', nom: 'PMC $c_1$', min: .1, max: .9, pas: .1, val: .6 }],
  point: { x: 50, pas: 10 },
  lecture: ({ x, y, p }) => r`Revenu $Y = ${fr(x, 0)}$ : $C = ${fr(p.c0)} + ${fr(p.c1)} \times ${fr(x, 0)} = ${fr(y, 1)}$<small>10 de revenu en plus font monter la consommation de $${fr(10 * p.c1, 1)}$</small>`,
};

// AD = C + I : ajouter l'investissement déplace la droite de consommation vers le haut.
const visComposantes = {
  type: 'courbe', x: [0, 24], y: [0, 24], axes: AXES,
  courbes: [
    { f: (x, p) => 2 + p.I + .6 * x, nom: 'AD = C + I' },
    { f: x => 2 + .6 * x, nom: 'C = c₀ + c₁Y', nomDessous: true, pointille: true },
    D45],
  params: [{ id: 'I', nom: 'investissement $I$', min: 0, max: 5, pas: .5, val: 2 }],
  lecture: ({ p }) => r`La droite AD part de $c_0 + I = 2 + ${fr(p.I)} = ${fr(2 + p.I)}$<small>Sa pente reste $c_1 = 0{,}6$ : elle est parallèle à la droite de consommation (en pointillé)</small>`,
};

// Équilibre du marché des produits, avec c0 = 2.
const visEquilibre = {
  type: 'courbe', x: [0, 32], y: [0, 32], axes: AXES,
  courbes: [{ f: (x, p) => 2 + p.I + p.c1 * x, nom: 'AD = c₀ + c₁Y + I', nomDessous: true }, D45],
  params: [
    { id: 'c1', nom: 'PMC $c_1$', min: .5, max: .8, pas: .05, val: .6 },
    { id: 'I', nom: 'investissement $I$', min: 1, max: 4, pas: .5, val: 2 }],
  reperes: p => { const y = (2 + p.I) / (1 - p.c1); return [{ x: y, y, nom: 'A', dessus: true }]; },
  lecture: ({ p }) => r`Équilibre A : $Y = \dfrac{c_0 + I}{1 - c_1} = \dfrac{${fr(2 + p.I)}}{${fr(1 - p.c1)}} = ${fr((2 + p.I) / (1 - p.c1), 1)}$<small>AD part de $c_0 + I = ${fr(2 + p.I)}$ et monte avec une pente de $${fr(p.c1)}$</small>`,
};

// Les tours successifs après une baisse de l'investissement de 1,5 milliard.
const visTours = {
  type: 'suite', n: [1, 12], y: [0, 8], choisi: 1, axes: ['Tours', 'Baisse cumulée de Y'],
  u: (n, p) => 1.5 * (1 - p.c1 ** n) / (1 - p.c1),
  limite: p => 1.5 / (1 - p.c1),
  params: [{ id: 'c1', nom: 'PMC $c_1$', min: .5, max: .8, pas: .05, val: .6 }],
  lecture: ({ n, u, p }) => r`Après ${n} tour${n > 1 ? 's' : ''} : baisse cumulée de la production $= ${fr(u, 2)}$ (milliards d'euros)<small>Limite (trait pointillé) : $1{,}5 \times \dfrac{1}{1 - ${fr(p.c1)}} = ${fr(1.5 / (1 - p.c1), 2)}$</small>`,
};

// Un choc d'investissement : ancien équilibre A, nouvel équilibre Z.
const visChoc = {
  type: 'courbe', x: [0, 32], y: [0, 32], axes: AXES,
  courbes: [
    { f: (x, p) => 6 - p.d + p.c1 * x, nom: 'AD après le choc', nomDessous: true },
    { f: (x, p) => 6 + p.c1 * x, pointille: true },
    D45],
  params: [
    { id: 'c1', nom: 'PMC $c_1$', min: .5, max: .8, pas: .05, val: .6 },
    { id: 'd', nom: 'baisse de $I$', min: 0, max: 3, pas: .5, val: 1.5 }],
  reperes: p => { const a = 6 / (1 - p.c1), z = (6 - p.d) / (1 - p.c1); return [{ x: a, y: a, nom: 'A', dessus: true }, ...(p.d ? [{ x: z, y: z, nom: 'Z' }] : [])]; },
  lecture: ({ p }) => r`Multiplicateur : $k = \dfrac{1}{1 - ${fr(p.c1)}} = ${fr(1 / (1 - p.c1), 2)}$<small>Baisse de $I$ : $${fr(p.d)}$. Baisse de $Y$ : $k \times ${fr(p.d)} = ${fr(p.d / (1 - p.c1), 2)}$</small>`,
};

// La Grande Dépression, version schématique (multiplicateur de 2, valeurs illustratives).
const visDepression = {
  type: 'courbe', x: [0, 20], y: [0, 20], axes: AXES,
  courbes: [
    { f: (x, p) => 8 - p.i - p.c + .5 * x, nom: 'AD', nomDessous: true },
    { f: x => 8 + .5 * x, pointille: true },
    D45],
  params: [
    { id: 'i', nom: "chute de l'investissement", min: 0, max: 2, pas: .5, val: 1 },
    { id: 'c', nom: 'chute de la consommation autonome', min: 0, max: 2, pas: .5, val: 0 }],
  reperes: p => { const b = 2 * (8 - p.i), c = 2 * (8 - p.i - p.c); return [{ x: 16, y: 16, nom: 'A', dessus: true }, ...(p.i ? [{ x: b, y: b, nom: 'B', dessus: true }] : []), ...(p.c ? [{ x: c, y: c, nom: 'C' }] : [])]; },
  lecture: ({ p }) => r`Production d'équilibre : $2 \times ${fr(8 - p.i - p.c)} = ${fr(2 * (8 - p.i - p.c))}$ (au départ, en A : 16)<small>${p.i && p.c ? r`La consommation autonome a baissé aussi : la droite AD descend une deuxième fois, de B vers C.` : p.i ? r`Pour l'instant, seule la chute de l'investissement joue : récession ordinaire, de A vers B. Fais maintenant baisser la consommation autonome.` : p.c ? r`Seule la consommation autonome a baissé : la droite AD descend, de A vers C. Fais aussi chuter l'investissement pour retrouver les deux étapes du cours.` : r`Aucun choc : l'économie est en A, comme en 1929. Fais chuter l'investissement.`}</small>`,
};

// Fonction d'investissement agrégée : taux d'intérêt en vertical, investissement en horizontal (échelle illustrative).
const visInvest = {
  type: 'courbe', x: [0, 30], y: [0, 6], axes: ['Investissement', "Taux d'intérêt (%)"],
  courbes: [
    { f: (x, p) => 4 - (x - 10 - p.d) / 2 },
    { f: x => 4 - (x - 10) / 2, pointille: true }],
  params: [
    { id: 'r', nom: "taux d'intérêt $r$", min: 1, max: 5, pas: .5, val: 4, unite: ' %' },
    { id: 'd', nom: 'hausse des profits attendus', min: 0, max: 10, pas: 2, val: 0 }],
  reperes: p => [{ x: 10 + p.d + 2 * (4 - p.r), y: p.r, nom: 'I = ' + (10 + p.d + 2 * (4 - p.r)) }],
  lecture: ({ p }) => r`Taux d'intérêt de $${fr(p.r)}\,\%$ : investissement $= ${fr(10 + p.d + 2 * (4 - p.r))}$<small>${p.d ? r`Les profits attendus ont augmenté : toute la droite s'est déplacée vers la droite. À taux d'intérêt égal, l'investissement gagne $${fr(p.d)}$.` : r`Baisse le taux de 4 % à 3 % : l'investissement passe seulement de 10 à 12. La droite est très pentue, l'investissement réagit peu au taux d'intérêt.`}</small>`,
};

// Les fuites : impôts et importations aplatissent la droite AD (c1 = 0,8, demande autonome = 4).
const visFuites = {
  type: 'courbe', x: [0, 24], y: [0, 24], axes: AXES,
  courbes: [
    { f: (x, p) => 4 + (.8 * (1 - p.t) - p.m) * x, nom: 'AD', nomDessous: true },
    { f: x => 4 + .8 * x, pointille: true },
    D45],
  params: [
    { id: 't', nom: "taux d'imposition $t$", min: 0, max: .5, pas: .05, val: .25 },
    { id: 'm', nom: 'propension marginale à importer $m$', min: 0, max: .4, pas: .05, val: .1 }],
  reperes: p => { const y = 4 / (1 - .8 * (1 - p.t) + p.m); return [{ x: y, y, nom: 'équilibre' }]; },
  lecture: ({ p }) => { const s = .8 * (1 - p.t) - p.m; return r`Pente de AD : $0{,}8 \times (1 - ${fr(p.t)}) - ${fr(p.m)} = ${fr(s)}$. Multiplicateur : $k = \dfrac{1}{1 - ${fr(s)}} = ${fr(1 / (1 - s), 2)}$<small>Sans impôts ni importations (pointillé) : pente $0{,}8$, multiplicateur $5$, production d'équilibre $20$. Ici : $${fr(4 / (1 - s), 1)}$</small>`; },
};

// Stimulus fiscal ou austérité : multiplicateur de 2, départ en A (Y = 16) avec c0 = 3, I + X = 2, G = 3.
const visBudget = (c0, G) => ({
  type: 'courbe', x: [0, 24], y: [0, 24], axes: AXES,
  courbes: [
    { f: (x, p) => p.c0 + 2 + p.G + .5 * x, nom: 'AD', nomDessous: true },
    { f: x => 8 + .5 * x, pointille: true },
    D45],
  params: [
    { id: 'c0', nom: 'consommation autonome $c_0$', min: 1, max: 3, pas: .5, val: c0 },
    { id: 'G', nom: 'dépenses du gouvernement $G$', min: 1, max: 5, pas: .5, val: G }],
  reperes: p => { const y = 2 * (p.c0 + 2 + p.G); return [{ x: 16, y: 16, nom: 'A', dessus: true }, ...(y !== 16 ? [{ x: y, y, nom: y < 16 ? 'récession' : 'expansion' }] : [])]; },
  lecture: ({ p }) => { const a = p.c0 + 2 + p.G, y = 2 * a; return r`Demande autonome $c_0 + (I + X) + G$ : $${fr(p.c0)} + 2 + ${fr(p.G)} = ${fr(a)}$. Production : $2 \times ${fr(a)} = ${fr(y)}$<small>${y < 16 ? r`Il manque $${fr(16 - y)}$ de production par rapport au point de départ A ($Y = 16$).` : y > 16 ? r`La production dépasse de $${fr(y - 16)}$ le point de départ A ($Y = 16$).` : r`L'économie est revenue au niveau de production de départ, $Y = 16$.`}</small>`; },
});

// Le déficit (flux) s'accumule dans la dette (stock).
const visDette = {
  type: 'suite', n: [0, 10], y: [0, 180], choisi: 5, axes: ['Années', 'Dette (stock)'],
  u: (n, p) => 100 + n * p.d,
  params: [{ id: 'd', nom: 'chaque année : déficit (positif) ou surplus (négatif)', min: -4, max: 6, pas: 1, val: 3 }],
  lecture: ({ n, u, p }) => r`Année ${n} : dette $= 100 ${p.d < 0 ? '-' : '+'} ${n} \times ${fr(Math.abs(p.d))} = ${fr(u)}$<small>${p.d > 0 ? r`Un déficit chaque année : le stock de dette monte, même si le déficit, lui, ne change pas.` : p.d < 0 ? r`Un surplus chaque année : le gouvernement rembourse, le stock de dette baisse.` : r`Budget à l'équilibre : la dette ne bouge pas.`}</small>`,
};

// Le ratio dette-PIB dépend de la course entre la dette et le PIB.
const visRatio = {
  type: 'suite', n: [0, 10], y: [0, 200], choisi: 5, axes: ['Années', 'Dette en % du PIB'],
  u: (n, p) => 100 * ((1 + p.gd / 100) / (1 + p.gy / 100)) ** n,
  params: [
    { id: 'gd', nom: 'croissance de la dette par an', min: 0, max: 6, pas: 1, val: 2, unite: ' %' },
    { id: 'gy', nom: 'croissance du PIB par an (inflation comprise)', min: 0, max: 6, pas: 1, val: 5, unite: ' %' }],
  lecture: ({ n, u, p }) => r`Après ${n} an${n > 1 ? 's' : ''} : dette $${fr(100 * (1 + p.gd / 100) ** n, 0)}$, PIB $${fr(100 * (1 + p.gy / 100) ** n, 0)}$, ratio $${fr(u, 0)}\,\%$<small>${p.gy > p.gd ? r`Le PIB augmente plus vite que la dette : le ratio baisse, sans que la dette ait besoin de diminuer.` : p.gy < p.gd ? r`La dette augmente plus vite que le PIB : le ratio monte.` : r`Dette et PIB avancent au même rythme : le ratio reste à 100 %.`}</small>`,
};

// Figure 14.17 (diapositive 38, côté offre) : courbe des salaires et courbe des prix. Forme qualitative, échelle du salaire arbitraire.
const visOffre = {
  type: 'courbe', titre: 'Le marché du travail, côté offre (forme qualitative)', source: "D'après CORE L'Économie, figure 14.17 (diapositive 38). L'échelle du salaire réel est arbitraire",
  x: [8.5, 10.2], y: [.6, 1.8], axes: ['Emploi N', 'Salaire réel'],
  courbes: [{ f: x => (x < 10 ? .85 + .075 / (10 - x) : NaN), nom: 'courbe des salaires', nomEn: .78 }, { f: () => 1, nom: 'courbe des prix', pointille: true, nomEn: .3, nomDessous: true }],
  reperes: [{ x: 9.5, y: 1, nom: 'A', dessus: true }, { x: 10, y: .75, nom: 'N = 10', dessus: true }],
  lecture: () => `Équilibre A : emploi de 9,5 pour une population active de 10, soit un chômage d'équilibre de 5 %<small>À droite de A, le chômage est plus faible : les salariés obtiennent des salaires plus élevés, au-dessus de ce que permet la courbe des prix. Le marché du travail, côté offre. D'après CORE L'Économie, figure 14.17 (diapositive 38). Échelle du salaire réel arbitraire.</small>`,
};
// Chômage cyclique : Y = N, offre de travail 10, équilibre du marché du travail à 9,5 (multiplicateur de 2).
const visChomage = {
  type: 'courbe', x: [8.5, 10.2], y: [8.5, 10.2], axes: ['Production Y = emploi N', 'Demande agrégée AD'],
  courbes: [
    { f: (x, p) => p.a + .5 * x, nom: 'AD', nomDessous: true },
    { f: x => 4.75 + .5 * x, pointille: true },
    D45],
  params: [{ id: 'a', nom: 'demande autonome', min: 4.5, max: 4.95, pas: .05, val: 4.6 }],
  reperes: p => { const y = 2 * p.a; return [{ x: 9.5, y: 9.5, nom: 'A (normale)', dessus: true }, ...(Math.abs(y - 9.5) > 1e-9 ? [{ x: y, y, nom: y < 9.5 ? 'C (récession)' : 'B (expansion)' }] : [])]; },
  lecture: ({ p }) => { const n = 2 * p.a, e = Math.round((9.5 - n) * 100) / 10; return r`Production $Y = ${fr(n, 1)}$, donc emploi $N = ${fr(n, 1)}$. Chômage : $10 - ${fr(n, 1)} = ${fr(10 - n, 1)}$, soit $${fr((10 - n) * 10, 0)}\,\%$<small>${e > 0 ? r`Récession : le chômage dépasse son niveau d'équilibre (5 %) de $${fr(e, 0)}$ point${e > 1 ? 's' : ''}. C'est le chômage cyclique.` : e < 0 ? r`Expansion : le chômage passe sous son niveau d'équilibre (5 %).` : r`Demande normale : l'économie est à l'équilibre du marché du travail, chômage de 5 %, aucun chômage cyclique.`}</small>`; },
};

/* ---------- Diagrammes figés pour les questions de lecture (aucune valeur affichée) ---------- */
const SRC_MODELE = "Modèle du multiplicateur, d'après CORE L'Économie, unité 14 (diapositives 9 à 13 et 28 à 30). Valeurs illustratives";
const diag = (titre, courbes, plus = {}) => muetSpec({ type: 'courbe', titre, source: SRC_MODELE, x: [0, 20], y: [0, 20], axes: AXES, courbes: [...courbes, D45], ...plus });
const conso = (titre, courbes) => muetSpec({ type: 'courbe', titre, source: "Fonction de consommation $C = c_0 + c_1 Y$, d'après CORE L'Économie, unité 14 (diapositive 7). Valeurs illustratives", x: [0, 100], y: [0, 130], axes: ['Revenu Y', 'Consommation C'], courbes });
const ad = (a, c, nom, plus = {}) => ({ f: x => a + c * x, nom, nomDessous: true, ...plus });
const eq = (a, c, nom, dessus) => { const y = a / (1 - c); return { x: y, y, nom, dessus }; };
const investFig = (titre, courbes, reperes = []) => muetSpec({ type: 'courbe', titre, source: "Fonction d'investissement agrégée, d'après CORE L'Économie, unité 14 (diapositive 21). Échelle illustrative", x: [0, 30], y: [0, 6], axes: ['Investissement', "Taux d'intérêt (%)"], courbes, reperes });

export default {
  id: 'budget',
  nom: 'Chômage et politique budgétaire',
  quoi: "Le multiplicateur, la demande agrégée, et ce que l'État peut faire face à une récession.",
  figure: 'balance',
  notions: [
    /* ------------------------------------------------------------------ */
    {
      id: 'conso', nom: 'La fonction de consommation',
      etapes: [
        { titre: "Ce que l'unité cherche à expliquer",
          texte: r`<p class="idee">Les décisions de consommation et d'investissement font fluctuer la demande agrégée, donc le PIB (Unité 13). Parfois, les décisions des ménages et des entreprises dans leur ensemble déstabilisent l'économie.</p>
            <p>Le prof pose trois questions :</p>
            <ul><li>Comment le gouvernement peut-il stabiliser l'économie ?</li><li>Qu'est-ce qui peut rendre les politiques inefficaces ?</li><li>Comment modéliser le lien entre production et chômage ?</li></ul>
            <p>Point de départ : un graphique sur les États-Unis de 1870 à 2015 (figure 14.1 du manuel). Après 1945, la croissance du PIB fluctue beaucoup moins qu'avant. Sur la même période, la taille du secteur public (les recettes publiques en pourcentage du PIB) a fortement augmenté.</p>
            <p class="note">Une corrélation ne prouve pas une cause. Mais l'objectif de l'unité est justement d'utiliser un modèle de la demande agrégée pour expliquer comment les dépenses publiques peuvent stabiliser l'économie.</p>`,
          visuel: { type: 'schema', forme: 'etapes', titre: 'Le plan du prof', items: [
            { nom: 'La fonction de demande agrégée et le modèle du multiplicateur', detail: "Comment une variation de dépense se propage dans toute l'économie et s'amplifie." },
            { nom: 'Richesse des ménages', detail: 'Pourquoi la consommation peut chuter même quand le revenu du moment ne baisse pas.' },
            { nom: 'Investissement', detail: "Comment les entreprises décident d'investir, et le rôle du taux d'intérêt." },
            { nom: 'Le rôle du gouvernement', detail: 'Dépenses publiques, impôts, stimulus fiscal, austérité, dette.' },
            { nom: 'Demande agrégée et chômage', detail: "Le lien entre la production et l'emploi : le chômage cyclique." },
          ] } },
        { titre: 'Lire la figure 14.1',
          texte: r`<p>Le graphique d'ouverture du prof met deux séries sur la même échelle, en % :</p>
            <ul><li>la <b>croissance du PIB</b> américain, un taux de variation d'une année sur l'autre ;</li>
            <li>la <b>taille du secteur public</b>, mesurée par les recettes publiques en % du PIB (un niveau, qui ne fluctue presque pas).</li></ul>
            <p><b>Ce qu'on voit.</b> Avant 1945, la croissance fait des bonds énormes : −8,6 % en 1908, −13,5 % en 1932, +20 % en 1942, −12 % en 1946. Après 1950, elle reste à peu près entre −3 % et +9 %. Dans le même temps, les recettes publiques passent d'environ 7 % du PIB vers 1900 à plus de 20 % après la Seconde Guerre mondiale, puis à environ 30 %.</p>
            <p><b>Ce que ça signifie.</b> L'économie est devenue plus stable au moment où l'État est devenu plus gros. Le reste de l'unité explique un mécanisme possible : des dépenses publiques importantes et stables, et des stabilisateurs automatiques (impôts proportionnels, allocations chômage).</p>
            <div class="piege"><b>Piège.</b> Deux évolutions simultanées ne prouvent pas que l'une cause l'autre. Le graphique montre une corrélation ; le modèle propose le mécanisme.</div>`,
          visuel: V.us141 },
        { titre: 'La consommation a deux composantes',
          texte: r`<p class="idee">Une partie de ce que les ménages dépensent ne dépend pas de leur revenu du moment. L'autre partie le suit.</p>
            <div class="regle">$$C = c_0 + c_1 Y$$</div>
            <ul><li>$c_0$ : la <b>consommation autonome</b>, le montant fixe dépensé, quel que soit le revenu.</li>
            <li>$c_1 Y$ : la consommation <b>liée au revenu</b> $Y$.</li></ul>
            <p>Sur le graphique, $c_0$ est le point de départ de la droite sur l'axe vertical. Bouge les deux curseurs : $c_0$ fait monter ou descendre toute la droite, $c_1$ change son inclinaison.</p>`,
          visuel: visConso },
        { titre: 'La propension marginale à consommer',
          texte: r`<div class="regle"><b>Propension marginale à consommer (PMC)</b> : la variation de la consommation quand le revenu disponible varie d'une unité. C'est $c_1$, la <b>pente</b> de la fonction de consommation.</div>
            <p>Dans le cours, $c_1 = 0{,}6$ : un euro de revenu en plus fait monter la consommation de 60 centimes. Les 40 centimes restants sont épargnés.</p>
            <p>On suppose toujours $0 < c_1 < 1$ : seule une partie d'une hausse de revenu est consommée.</p>
            <div class="piege"><b>Piège.</b> La PMC n'est pas la part du revenu total qui est consommée ($C/Y$). Avec $c_0 = 20$, $c_1 = 0{,}6$ et $Y = 100$, on a $C = 80$, donc $C/Y = 0{,}8$. La PMC, elle, vaut $0{,}6$ : elle ne parle que du revenu <b>supplémentaire</b>.</div>`,
          lignes: [
            [r`Le revenu augmente de 100. Le symbole $\Delta$ (delta) veut dire « variation de ».`, r`\Delta Y = 100`],
            [r`La consommation augmente de la PMC fois cette hausse.`, r`\Delta C = c_1 \times \Delta Y = 0{,}6 \times 100 = 60`],
            [r`Le reste est épargné.`, r`100 - 60 = 40`],
          ] },
        { titre: "La PMC varie d'un ménage à l'autre",
          texte: r`<p class="idee">Tout dépend de la capacité du ménage à maintenir sa consommation quand son revenu bouge.</p>
            <p>La valeur 0,6 est une moyenne pour toute l'économie. D'après le manuel, même dans les pays riches, près d'un quart des ménages font face à des contraintes de crédit.</p>`,
          visuel: { type: 'schema', forme: 'colonnes', items: [
            { nom: 'Ménages pauvres avec des contraintes de crédit', points: ['Ils ne peuvent pas emprunter pour maintenir leur niveau de vie', 'Ils réagissent fortement aux variations de revenu courant', 'Leur PMC est élevée (plus proche de 0,8 selon le manuel)'] },
            { nom: 'Ménages aisés', points: ['Ils ont de quoi lisser leur consommation', 'Le revenu actuel influe peu sur leur consommation', 'Leur PMC est faible (plus proche de 0)'] },
          ] } },
        { titre: 'Ce que contient la consommation autonome',
          texte: r`<p class="idee">$c_0$ rassemble tout ce qui fait consommer, sauf le revenu du moment.</p>
            <div class="regle">Les <b>anticipations de revenus futurs</b> sont reflétées dans la consommation autonome.</div>
            <p>Si les ménages deviennent pessimistes sur leur emploi ou leur salaire à venir, $c_0$ baisse : toute la droite de consommation descend, sans changer de pente.</p>
            <p>Exemple du manuel, la crise de 2008 aux États-Unis : la confiance des consommateurs s'effondre, et la consommation de biens durables (voitures, électroménager) chute de 10 % la première année. Ce sont des achats faciles à reporter.</p>
            <div class="piege"><b>Piège.</b> Ne lis pas $c_0$ comme « ce que consomme quelqu'un qui n'a aucun revenu ». C'est simplement la part de la consommation qui est indépendante du revenu courant.</div>` },
        { titre: 'À toi',
          question: { enonce: r`Un ménage suit la fonction $C = c_0 + c_1Y$. Il consomme 70 quand son revenu vaut 100, et 82 quand son revenu vaut 120. Que valent $c_1$ et $c_0$ ?`, choix: [r`$c_1 = 0{,}6$ et $c_0 = 10$`, r`$c_1 = 0{,}7$ et $c_0 = 0$`, r`$c_1 = 0{,}6$ et $c_0 = 22$`], bonne: 0,
            pourquoi: [r`La PMC est la pente : $\Delta C / \Delta Y = 12 / 20 = 0{,}6$. Puis $c_0 = 70 - 0{,}6 \times 100 = 10$. Vérification : $10 + 0{,}6 \times 120 = 82$.`,
              r`0,7 est la part <b>moyenne</b> du revenu consommée ($70/100$), pas la PMC. Avec $c_1 = 0{,}7$ et $c_0 = 0$, le ménage consommerait 84 pour un revenu de 120, pas 82.`,
              r`La pente est juste, mais tu as mélangé les deux points : $82 - 0{,}6 \times 100 = 22$. Il faut retrancher $c_1 Y$ calculé au <b>même</b> revenu que la consommation : $82 - 0{,}6 \times 120 = 10$.`],
            correction: [[r`La PMC est la variation de consommation divisée par la variation de revenu.`, r`c_1 = \dfrac{82 - 70}{120 - 100} = \dfrac{12}{20} = 0{,}6`], [r`On retire la consommation liée au revenu, au même point.`, r`c_0 = 70 - 0{,}6 \times 100 = 10`]] } },
      ],
      formules: [
        { tex: r`C = c_0 + c_1 Y`, quand: 'Fonction de consommation agrégée : consommation autonome plus consommation liée au revenu.', mots: 'consommation fonction autonome revenu' },
        { titre: 'Consommation autonome', quand: 'Le montant fixe dépensé, quel que soit le revenu ($c_0$). Elle reflète les anticipations de revenus futurs.', mots: 'c0 autonome anticipations' },
        { titre: 'Propension marginale à consommer (PMC)', quand: "La variation de la consommation quand le revenu disponible varie d'une unité. C'est la pente $c_1$ de la fonction de consommation, entre 0 et 1.", mots: 'pmc c1 pente propension' },
        { tex: r`\Delta C = c_1 \times \Delta Y`, quand: 'Hausse de consommation provoquée par une hausse de revenu. Avec $c_1 = 0{,}6$ : 100 de revenu en plus donnent 60 de consommation en plus.', mots: 'variation consommation revenu pmc' },
      ],
      cartes: [
        { recto: r`Écris la fonction de consommation agrégée.`, verso: r`$C = c_0 + c_1Y$ : consommation autonome plus consommation liée au revenu.` },
        { recto: r`Qu'est-ce que la consommation autonome ?`, verso: r`Le montant fixe dépensé, quel que soit le revenu. C'est $c_0$, l'ordonnée à l'origine.` },
        { recto: r`Qu'est-ce que la propension marginale à consommer ?`, verso: r`La variation de la consommation quand le revenu disponible varie d'une unité. C'est la pente $c_1$.` },
        { recto: r`Qui a une PMC élevée ? Qui a une PMC faible ?`, verso: r`Élevée : les ménages pauvres avec des contraintes de crédit. Faible : les ménages aisés.` },
        { recto: r`Où apparaissent les anticipations de revenus futurs dans $C = c_0 + c_1Y$ ?`, verso: r`Dans la consommation autonome $c_0$.` },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'equilibre', nom: 'Demande agrégée et équilibre',
      etapes: [
        { titre: 'Qui décide du niveau de production ?',
          texte: r`<p class="idee">Dans ce modèle, c'est la demande. Les entreprises produisent ce qu'on leur achète.</p>
            <div class="regle"><b>Demande agrégée</b> : le total des différentes composantes de la dépense dans l'économie, additionnées pour donner le PIB. C'est la somme totale de la demande en biens et services produits dans l'économie.</div>
            <p>Le prof la note <b>AD</b>. Sur ses graphiques, repris du manuel, tu liras aussi DG (demande globale), et le manuel écrit DA. C'est la même chose.</p>
            <p>Hypothèse du modèle : les entreprises ont des capacités de production inutilisées et ne changent pas leurs prix. Elles fournissent donc toute quantité demandée.</p>
            <p class="note">On commence par une économie simplifiée, sans gouvernement ni commerce extérieur. Il n'y a que deux dépenses : la consommation et l'investissement.</p>` },
        { titre: "La droite AD : la consommation plus l'investissement",
          texte: r`<div class="regle">$$AD = C + I = c_0 + c_1 Y + I$$</div>
            <ul><li>L'investissement $I$ est supposé <b>indépendant de la production</b> $Y$ : c'est un montant fixe.</li>
            <li>L'ajouter à la droite de consommation la déplace donc vers le haut, parallèlement.</li>
            <li>La droite AD part de $c_0 + I$ et sa pente est $c_1$, la PMC.</li></ul>
            <p>Bouge l'investissement : la droite AD monte ou descend, toujours parallèle à la droite de consommation.</p>`,
          visuel: visComposantes },
        { titre: 'La droite des 45°',
          texte: r`<p class="idee">Sur la droite des 45°, ce qu'on lit à l'horizontale est égal à ce qu'on lit à la verticale : $Y = AD$.</p>
            <p>Elle traduit le flux circulaire de l'unité 13 : ce qui est dépensé en biens et services est égal à ce qui est produit, et à ce qui est gagné. C'est pour cela que $Y$ désigne à la fois la production et le revenu.</p>
            <p>Sa pente vaut 1. La droite AD a une pente $c_1$ plus petite que 1 : elle est moins pentue que la droite des 45°. Les deux droites finissent donc par se croiser, une seule fois.</p>
            <div class="regle">La pente de la droite AD est inférieure à 45° parce que $PMC < 1$.</div>` },
        { titre: "L'équilibre du marché des produits",
          texte: r`<div class="regle"><b>Équilibre du marché des produits</b> : $Y = AD$. C'est le point où la production égale la demande agrégée, à l'intersection de la droite AD et de la droite des 45° (point A).</div>
            <p>Le manuel dit « équilibre sur le marché des biens ». L'économie continue de produire ce niveau tant que rien ne modifie les comportements de dépense.</p>
            <p>Bouge les curseurs. Le point A glisse le long de la droite des 45° : c'est la production d'équilibre qui change.</p>`,
          visuel: visEquilibre },
        { titre: "Trouver l'équilibre par le calcul",
          texte: r`<p>Exemple : $c_0 = 2$, $I = 2$ et $c_1 = 0{,}6$ (en milliards d'euros).</p>`,
          lignes: [
            [r`À l'équilibre, la production égale la demande agrégée.`, r`Y = c_0 + c_1 Y + I`],
            [r`On remplace par les valeurs.`, r`Y = 2 + 0{,}6\,Y + 2`],
            [r`On regroupe les $Y$ à gauche : $Y - 0{,}6\,Y$ fait $0{,}4\,Y$.`, r`0{,}4\,Y = 4`],
            [r`On divise par 0,4. Diviser par 0,4 revient à multiplier par 2,5.`, r`Y = \dfrac{4}{0{,}4} = 10`],
            [r`Vérification : à $Y = 10$, la consommation vaut $2 + 0{,}6 \times 10 = 8$. On ajoute l'investissement.`, r`AD = 8 + 2 = 10 \;\checkmark`],
            [r`En général : la production d'équilibre est la <b>demande autonome</b> (les composantes de la demande indépendantes du revenu courant) divisée par $1 - c_1$.`, r`Y = \dfrac{c_0 + I}{1 - c_1}`],
          ] },
        { titre: 'Déplacer la droite ou changer sa pente',
          texte: r`<p class="idee">Deux façons de modifier la droite AD, à ne pas mélanger.</p>
            <div class="piege"><b>Piège.</b> Être à l'équilibre du marché des produits ne veut pas dire que tout va bien. L'économie peut être à l'équilibre avec une production faible, donc un chômage élevé.</div>`,
          visuel: { type: 'schema', forme: 'colonnes', items: [
            { nom: 'Ce qui déplace AD, parallèlement', points: ['Une variation de la consommation autonome $c_0$', "Une variation de l'investissement $I$", 'La pente ne change pas'] },
            { nom: 'Ce qui change la pente de AD', points: ['Une variation de la PMC $c_1$', 'PMC plus élevée : droite plus pentue', 'Le point de départ $c_0 + I$ ne bouge pas'] },
          ] } },
        { titre: 'À toi',
          question: { enonce: r`Sans gouvernement ni commerce extérieur, la PMC vaut $0{,}75$. À l'équilibre, la production vaut 40 et l'investissement 6. Que vaut la consommation autonome $c_0$ ?`, choix: ['$4$', '$10$', '$34$'], bonne: 0,
            pourquoi: [r`$Y = \dfrac{c_0 + I}{1 - c_1}$ donne $c_0 + I = 40 \times 0{,}25 = 10$, donc $c_0 = 10 - 6 = 4$. Vérification : $C = 4 + 0{,}75 \times 40 = 34$, et $34 + 6 = 40$.`,
              r`10 est la demande autonome totale $c_0 + I$, l'ordonnée à l'origine de AD. Il reste à retirer l'investissement.`,
              r`34 est la <b>consommation totale</b> $C = Y - I$, pas la consommation autonome : elle contient aussi $c_1 Y = 30$.`],
            correction: [[r`On part de la formule de l'équilibre.`, r`c_0 + I = (1 - c_1)\,Y = 0{,}25 \times 40 = 10`], [r`On retire l'investissement.`, r`c_0 = 10 - 6 = 4`]] } },
      ],
      formules: [
        { titre: 'Demande agrégée (AD)', quand: 'Le total des différentes composantes de la dépense dans l\'économie, additionnées pour donner le PIB. Notée AD par le prof, DG ou DA dans le manuel.', mots: 'demande agrégée globale AD DG DA' },
        { tex: r`AD = c_0 + c_1 Y + I`, quand: "Demande agrégée sans gouvernement ni commerce extérieur. Elle part de $c_0 + I$, sa pente est la PMC.", mots: 'AD droite consommation investissement' },
        { titre: 'Équilibre du marché des produits', quand: 'Le point où la production égale la demande agrégée : $Y = AD$, à l\'intersection de la droite AD et de la droite des 45°.', mots: 'équilibre marché biens produits 45' },
        { tex: r`Y = \dfrac{c_0 + I}{1 - c_1}`, quand: "Production d'équilibre : la demande autonome divisée par un moins la PMC. Exemple : $(2 + 2)/0{,}4 = 10$.", mots: 'équilibre production calcul demande autonome' },
      ],
      cartes: [
        { recto: r`De quoi est faite la demande agrégée sans gouvernement ni commerce extérieur ?`, verso: r`$AD = C + I = c_0 + c_1Y + I$.` },
        { recto: r`Que représente la droite des 45° ?`, verso: r`Tous les points où la production est égale à la demande agrégée : $Y = AD$.` },
        { recto: r`Pourquoi la droite AD est-elle moins pentue que la droite des 45° ?`, verso: r`Parce que sa pente est la PMC, qui est inférieure à 1.` },
        { recto: r`Où se trouve l'équilibre du marché des produits ?`, verso: r`À l'intersection de la droite AD et de la droite des 45°, là où $Y = AD$.` },
        { recto: r`Quelle hypothèse fait-on sur l'investissement dans la droite AD ?`, verso: r`Il est indépendant de la production $Y$ : il déplace la droite vers le haut sans changer sa pente.` },
        { recto: r`Formule de la production d'équilibre ?`, verso: r`$Y = \dfrac{c_0 + I}{1 - c_1}$` },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'multiplicateur', nom: 'Le multiplicateur',
      etapes: [
        { titre: 'Une baisse de 1,5 qui en coûte 3,75',
          texte: r`<p class="idee">Dans l'exemple du cours, l'investissement baisse de 1,5 milliard d'euros. À l'arrivée, la production a baissé de 3,75 milliards.</p>
            <p>Le changement total de production peut être plus grand que le changement initial de demande agrégée. C'est l'<b>effet multiplicateur</b>.</p>
            <p>Il vient du <b>flux circulaire</b> de dépense, de revenu et de production : ce que l'un dépense est le revenu d'un autre. Si l'un dépense moins, l'autre gagne moins, et dépense moins à son tour.</p>
            <p class="note">Sur la diapositive, la légende du graphique écrit par erreur « 3,5 mds ». Le graphique et le manuel donnent bien 3,75, et $3{,}75 / 1{,}5 = 2{,}5$.</p>` },
        { titre: 'Le processus, tour par tour',
          texte: r`<p>La chaîne du prof : baisse d'investissement, puis baisse de la demande agrégée, puis production et revenu plus bas, puis baisse supplémentaire de la demande et du revenu, jusqu'au nouvel équilibre Z.</p>
            <p>Clique sur chaque étape pour suivre le trajet sur le graphique du cours (PMC de 0,6).</p>`,
          visuel: { type: 'schema', forme: 'etapes', titre: "Du point A au point Z", items: [
            { nom: 'Point A : équilibre de départ', detail: "L'économie est à l'équilibre du marché des produits : la production égale la demande agrégée." },
            { nom: "De A à B : l'investissement baisse", detail: "L'investissement recule de 1,5 milliard d'euros. La demande agrégée baisse d'autant : la droite AD descend de 1,5." },
            { nom: 'De B à C : la production suit', detail: "Avec moins de demande, les entreprises réduisent la production et l'emploi. Les revenus baissent de 1,5 milliard." },
            { nom: 'De C à D : la consommation baisse', detail: 'Les ménages qui gagnent moins consomment moins : la consommation recule de 0,6 fois la perte de revenu, soit 0,9 milliard.' },
            { nom: 'De D à E : nouvelle baisse de production', detail: 'Les entreprises réduisent encore la production, de 0,9 milliard. Les revenus rebaissent, la consommation aussi (0,54), et ainsi de suite.' },
            { nom: 'Point Z : nouvel équilibre', detail: 'Les baisses successives sont de plus en plus petites. Au total, la production a baissé de 3,75 milliards.' },
          ] } },
        { titre: 'Additionner tous les tours',
          texte: r`<p class="idee">Chaque tour vaut 0,6 fois le précédent. La somme ne grandit pas sans fin : elle se rapproche d'une limite.</p>
            <p>Fais glisser le point pour voir la baisse cumulée tour après tour. Change la PMC : plus elle est élevée, plus la limite est haute.</p>`,
          lignes: [
            [r`Premier tour : l'effet direct de la baisse d'investissement.`, r`1{,}5`],
            [r`Deuxième tour : la consommation baisse de 0,6 fois la perte de revenu.`, r`0{,}6 \times 1{,}5 = 0{,}9`],
            [r`Troisième tour : même mécanisme sur la nouvelle perte.`, r`0{,}6 \times 0{,}9 = 0{,}54`],
            [r`On additionne tous les tours.`, r`1{,}5 + 0{,}9 + 0{,}54 + \dots = 3{,}75`],
          ],
          visuel: visTours },
        { titre: 'La formule du multiplicateur',
          texte: r`<div class="regle">$$k = \dfrac{1}{1 - c_1} \qquad\qquad \Delta Y = k \times \Delta I$$</div>
            <p>En mots : $1 - c_1$ est la part de chaque euro de revenu qui <b>n'est pas</b> redépensée (elle est épargnée). Plus cette part est petite, plus la dépense circule longtemps, plus le multiplicateur $k$ est grand.</p>
            <ul><li>$c_1 = 0{,}5$ : $k = 1/0{,}5 = 2$</li><li>$c_1 = 0{,}6$ : $k = 1/0{,}4 = 2{,}5$</li><li>$c_1 = 0{,}75$ : $k = 1/0{,}25 = 4$</li><li>$c_1 = 0{,}8$ : $k = 1/0{,}2 = 5$</li></ul>
            <p class="note">Sans calculatrice : diviser par 0,5 revient à multiplier par 2, diviser par 0,25 à multiplier par 4, diviser par 0,2 à multiplier par 5. Pour 0,4 : $1/0{,}4 = 10/4 = 2{,}5$.</p>
            <p>Dans l'exemple : $\Delta Y = 2{,}5 \times 1{,}5 = 3{,}75$. La même formule vaut pour une variation de la consommation autonome.</p>` },
        { titre: 'Lire la valeur du multiplicateur',
          texte: r`<p>Le multiplicateur compare le changement total de production au changement initial de dépense.</p>
            <ul><li>Multiplicateur $= 1$ : l'augmentation totale du PIB est égale à l'augmentation de dépense initiale.</li>
            <li>Multiplicateur $> 1$ : l'augmentation totale du PIB est plus grande que l'augmentation initiale.</li>
            <li>Multiplicateur $< 1$ : elle est plus petite.</li></ul>
            <p>Sur le graphique : plus la PMC est grande, plus la droite AD est pentue, et plus un même choc éloigne Z de A.</p>`,
          visuel: visChoc },
        { titre: 'Les hypothèses derrière le modèle',
          texte: r`<p class="idee">Le multiplicateur de 2,5 repose sur des hypothèses fortes.</p>
            <ul><li>La production s'ajuste à la demande : les entreprises produisent la quantité demandée, sans changer leurs prix.</li>
            <li>Il existe des ressources inutilisées : capacités de production en réserve, travailleurs sous-employés.</li>
            <li>Les salaires ne bougent pas quand la production change.</li></ul>
            <p>Sans capacités en réserve ni salaires constants, une partie de la hausse de dépense partirait en hausse de prix : le multiplicateur serait plus petit.</p>
            <p>Le manuel juge d'ailleurs 2,5 « trop important pour être réaliste ». Avec les impôts et les importations, le multiplicateur diminue (on le verra plus loin).</p>
            <div class="piege"><b>Piège.</b> Le multiplicateur joue dans les deux sens. Il amplifie une hausse de dépense comme une baisse.</div>` },
        { titre: 'À toi',
          question: { enonce: r`Dans le modèle du multiplicateur (sans gouvernement ni commerce extérieur), la PMC vaut $0{,}8$ et l'investissement augmente de 3 milliards. La production augmente de :`, choix: ['$15$ milliards', '$3{,}75$ milliards', '$2{,}4$ milliards'], bonne: 0,
            pourquoi: [r`$k = \dfrac{1}{1 - 0{,}8} = \dfrac{1}{0{,}2} = 5$, donc $\Delta Y = 5 \times 3 = 15$.`,
              r`Tu as divisé par la PMC ($3/0{,}8$). Il faut diviser par $1 - \text{PMC} = 0{,}2$, ce qui donne 15.`,
              r`$0{,}8 \times 3 = 2{,}4$ est seulement la hausse de consommation du deuxième tour. Le multiplicateur additionne tous les tours.`] } },
      ],
      formules: [
        { tex: r`k = \dfrac{1}{1 - c_1}`, quand: 'Multiplicateur sans gouvernement ni commerce extérieur. PMC de 0,5 : 2. De 0,6 : 2,5. De 0,75 : 4. De 0,8 : 5.', mots: 'multiplicateur k pmc formule' },
        { tex: r`\Delta Y = k \times \Delta I`, quand: "Variation totale de la production après une variation de l'investissement (ou d'une autre dépense autonome). Exemple du cours : $2{,}5 \\times 1{,}5 = 3{,}75$.", mots: 'variation production investissement choc' },
        { titre: 'Effet multiplicateur', quand: 'Le changement total de production peut être plus grand que le changement initial de demande agrégée, à cause du flux circulaire de dépense, revenu et production.', mots: 'multiplicateur flux circulaire amplification' },
        { titre: 'Lire le multiplicateur', quand: 'Égal à 1 : hausse totale du PIB = hausse de dépense initiale. Supérieur (inférieur) à 1 : hausse totale du PIB plus grande (plus petite) que la hausse initiale.', mots: 'multiplicateur 1 supérieur inférieur' },
        { titre: 'Hypothèses du modèle du multiplicateur', quand: 'La production s\'ajuste à la demande, les prix et les salaires sont fixes, il existe des capacités de production inutilisées.', mots: 'hypothèses court terme prix fixes capacités' },
      ],
      cartes: [
        { recto: r`Formule du multiplicateur (sans gouvernement ni commerce extérieur) ?`, verso: r`$k = \dfrac{1}{1 - c_1}$, où $c_1$ est la PMC.` },
        { recto: r`PMC de 0,6 : combien vaut le multiplicateur ?`, verso: r`$1/0{,}4 = 2{,}5$.` },
        { recto: r`PMC de 0,75, puis de 0,8 : multiplicateurs ?`, verso: r`$1/0{,}25 = 4$ et $1/0{,}2 = 5$.` },
        { recto: r`Pourquoi le changement total de production dépasse-t-il le changement initial de demande ?`, verso: r`À cause du flux circulaire : la dépense des uns est le revenu des autres, qui en redépensent une partie.` },
        { recto: r`Que signifie un multiplicateur égal à 1 ?`, verso: r`L'augmentation totale du PIB est égale à l'augmentation de dépense initiale.` },
        { recto: r`Exemple du cours : l'investissement baisse de 1,5 milliard, PMC de 0,6. Baisse de la production ?`, verso: r`$2{,}5 \times 1{,}5 = 3{,}75$ milliards.` },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'richesse', nom: 'Richesse des ménages',
      etapes: [
        { titre: 'La pente de AD ou sa position',
          texte: r`<p class="idee">Les ménages agissent sur la droite AD de deux manières différentes.</p>
            <p>Exemple du prof : une baisse des prix de l'immobilier est nuisible pour un ménage qui a un emprunt. Il peut choisir d'épargner plus (<b>épargne de précaution</b>), et sa consommation autonome diminue.</p>`,
          visuel: { type: 'schema', forme: 'colonnes', items: [
            { nom: 'La pente de AD', points: ['Les contraintes de crédit et le lissage de la consommation', 'Ils fixent la PMC, donc la taille du multiplicateur', 'Plus de ménages contraints par le crédit : PMC et multiplicateur plus élevés'] },
            { nom: 'La position de AD', points: ['Les décisions de consommation déplacent aussi la courbe', 'Elles passent par la consommation autonome $c_0$', "Épargner plus par précaution fait baisser $c_0$ : AD descend"] },
          ] } },
        { titre: "De quoi est faite la richesse d'un ménage",
          texte: r`<div class="regle">$$\text{Richesse} = \text{actifs} - \text{dettes}$$</div>
            <p class="idee">La richesse des ménages détermine la consommation autonome.</p>
            <p>Le graphique du cours empile les blocs d'un ménage propriétaire qui rembourse un emprunt. Clique sur chaque bloc.</p>`,
          visuel: { type: 'schema', forme: 'etapes', titre: 'Les blocs du graphique', items: [
            { nom: 'Salaires futurs attendus', detail: "Les revenus du travail que le ménage s'attend à toucher. C'est le plus gros bloc du graphique." },
            { nom: 'Richesse financière', detail: "L'épargne placée : comptes, actions, obligations." },
            { nom: 'Patrimoine immobilier', detail: "La valeur de la maison moins la dette. C'est la part de la maison que le ménage possède vraiment." },
            { nom: 'Dette', detail: 'Ce que le ménage doit encore à la banque. Valeur de la maison = patrimoine immobilier + dette.' },
            { nom: 'Valeur nette', detail: "Richesse financière + patrimoine immobilier. C'est la richesse matérielle du ménage, sans les salaires futurs." },
            { nom: 'Richesse totale au sens large', detail: "Valeur nette + salaires futurs attendus. C'est elle que le ménage compare à sa cible de richesse." },
          ] } },
        { titre: 'Richesse cible et épargne de précaution',
          texte: r`<div class="regle"><b>Richesse cible</b> : le niveau de richesse qu'un ménage cherche à détenir, en fonction de ses objectifs économiques (ou préférences) et de ses attentes.</div>
            <div class="regle"><b>Épargne de précaution</b> : une augmentation de l'épargne pour ramener la richesse à son niveau cible.</div>
            <ul><li>Richesse cible <b>supérieure</b> à la richesse attendue : le ménage épargne plus et consomme moins.</li>
            <li>Richesse cible <b>inférieure</b> à la richesse attendue : il épargne moins et consomme plus.</li></ul>
            <p>Une baisse du <b>revenu anticipé</b> entraîne donc une baisse de la consommation, pour restaurer la richesse cible. Dans le modèle, c'est une baisse de $c_0$.</p>`,
          visuel: { type: 'schema', forme: 'colonnes', items: [
            { nom: 'Colonne A : début 1929', points: ['Richesse totale au sens large = cible de richesse', 'Le ménage consomme comme prévu', "Pas d'épargne supplémentaire"] },
            { nom: 'Colonne B : fin 1929 à 1931', points: ['Salaires futurs attendus revus à la baisse', 'Actions et maisons valent moins, la dette reste', "Richesse sous la cible : l'épargne augmente, la consommation baisse"] },
          ] } },
        { titre: "L'immobilier agit par deux canaux",
          texte: r`<p>Les variations des prix immobiliers agissent sur la consommation de deux manières.</p>
            <p>Le manuel appelle le second canal l'<b>accélérateur financier</b> : la capacité d'emprunt augmente quand la valeur du bien mis en garantie (le collatéral) augmente.</p>
            <p>Les deux canaux vont dans le même sens. Si les prix montent : la consommation augmente. Si les prix baissent : elle recule.</p>`,
          visuel: { type: 'schema', forme: 'colonnes', items: [
            { nom: 'Canal 1 : la richesse des ménages', points: ['Les avoirs immobiliers changent de valeur', 'Prix en baisse : la richesse passe sous la cible', 'Épargne de précaution, moins de consommation'] },
            { nom: 'Canal 2 : les contraintes de crédit', points: ['La maison sert de garantie aux emprunts', "Valeur de l'immobilier plus basse : difficulté à emprunter", 'Plus grande contrainte de crédit, moins de consommation'] },
          ] } },
        { titre: 'La Grande Dépression lue avec le modèle',
          texte: r`<p class="idee">Deux baisses de AD se sont ajoutées, et le multiplicateur a amplifié les deux.</p>
            <ul><li><b>A</b> : équilibre du marché des biens en 1929. La production est à son plus haut (324 milliards de dollars constants de 1972, au troisième trimestre 1929).</li>
            <li><b>B</b> : baisse d'investissement, donc baisse de AD. Seule, elle aurait donné une récession ordinaire.</li>
            <li><b>C</b> : baisse de la consommation autonome, donc baisse supplémentaire de AD. La production tombe à 206 milliards au premier trimestre 1933.</li></ul>
            <p>Pourquoi $c_0$ a chuté : incertitude liée au krach boursier, pessimisme, crise bancaire et perturbation du crédit. Même les ménages qui avaient gardé leur emploi ont réduit leurs dépenses.</p>
            <p class="note">Le graphique ci-dessous est schématique (valeurs illustratives, multiplicateur de 2). Fais d'abord chuter l'investissement, puis la consommation autonome.</p>`,
          visuel: visDepression },
        { titre: 'À toi',
          question: { enonce: r`Les prix de l'immobilier baissent. Un ménage propriétaire, qui n'a pas de contrainte de crédit, voit sa richesse passer sous sa richesse cible. Selon le cours, il va :`, choix: ['épargner plus et consommer moins', 'épargner moins et consommer plus', 'ne rien changer, car son revenu courant est le même'], bonne: 0,
            pourquoi: [r`C'est l'épargne de précaution : une hausse de l'épargne pour ramener la richesse à son niveau cible. La consommation autonome baisse.`,
              r`C'est la réaction inverse, celle d'un ménage dont la richesse <b>dépasse</b> la cible (par exemple quand les prix immobiliers montent).`,
              r`Le revenu courant n'est pas tout : la consommation autonome dépend de la richesse. C'est justement ce qui déplace la droite AD.`] } },
      ],
      formules: [
        { tex: r`\text{Richesse} = \text{actifs} - \text{dettes}`, quand: 'Richesse d\'un ménage. Elle détermine la consommation autonome.', mots: 'richesse actifs dettes ménage valeur nette' },
        { titre: 'Richesse cible', quand: "Le niveau de richesse qu'un ménage cherche à détenir, en fonction de ses objectifs économiques (ou préférences) et de ses attentes.", mots: 'cible richesse' },
        { titre: 'Épargne de précaution', quand: "Une augmentation de l'épargne pour ramener la richesse à son niveau cible. Dans le modèle : une baisse de la consommation autonome $c_0$.", mots: 'épargne précaution c0' },
        { titre: 'Prix immobiliers et consommation', quand: 'Deux canaux : la richesse des ménages (avoirs immobiliers) et les contraintes de crédit (immobilier moins cher, emprunt plus difficile).', mots: 'immobilier collatéral crédit accélérateur financier' },
        { titre: 'Grande Dépression dans le modèle', quand: "A : équilibre de 1929. B : baisse d'investissement. C : baisse de la consommation autonome (incertitude, pessimisme, crise bancaire et perturbation du crédit).", mots: 'grande dépression 1929 A B C' },
      ],
      cartes: [
        { recto: r`Comment calcule-t-on la richesse d'un ménage ?`, verso: r`Richesse = actifs − dettes.` },
        { recto: r`Qu'est-ce que la richesse cible ?`, verso: r`Le niveau de richesse qu'un ménage cherche à détenir, en fonction de ses objectifs économiques (ou préférences) et de ses attentes.` },
        { recto: r`Qu'est-ce que l'épargne de précaution ?`, verso: r`Une augmentation de l'épargne pour ramener la richesse à son niveau cible.` },
        { recto: r`Par quels deux canaux les prix immobiliers agissent-ils sur la consommation ?`, verso: r`La richesse des ménages (avoirs immobiliers) et les contraintes de crédit (difficulté à emprunter quand l'immobilier vaut moins).` },
        { recto: r`Grande Dépression : que représentent les passages de A à B, puis de B à C ?`, verso: r`A à B : baisse d'investissement. B à C : baisse de la consommation autonome, donc baisse supplémentaire de AD.` },
        { recto: r`Contraintes de crédit et lissage de la consommation : où se lisent-ils sur la courbe AD ?`, verso: r`Dans sa pente, donc dans la taille du multiplicateur.` },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'investissement', nom: "L'investissement",
      etapes: [
        { titre: 'Que faire des profits ?',
          texte: r`<p class="idee">Une entreprise qui a gagné de l'argent peut le distribuer, le placer ou l'investir. Elle compare trois taux.</p>
            <ul><li>$\rho$ (rho) : le <b>taux d'escompte des propriétaires</b>. Il mesure leur impatience, c'est-à-dire leur préférence pour consommer maintenant plutôt que plus tard. Le manuel dit « taux d'actualisation ».</li>
            <li>$r$ : le <b>taux d'intérêt</b> des actifs, ce que rapporte un placement financier.</li>
            <li>$\Pi$ (pi majuscule) : le <b>taux de profit net</b> sur l'investissement, ce que rapporte un projet.</li></ul>
            <p>Pour retenir : le plus grand des trois taux l'emporte.</p>`,
          visuel: { type: 'schema', forme: 'colonnes', items: [
            { nom: 'Consommer', points: ['Verser le revenu supplémentaire en dividendes', r`Si $\rho > r \ge \Pi$`, "L'impatience est la plus forte"] },
            { nom: 'Épargner', points: ['Acheter un actif financier ou rembourser des dettes', r`Si $r > \rho \ge \Pi$`, 'Le placement rapporte le plus'] },
            { nom: 'Investir', points: ["Dans le pays ou à l'étranger", r`Si $\Pi > \rho \ge r$`, 'Le projet rapporte le plus'] },
          ] } },
        { titre: "Un taux d'intérêt plus bas favorise l'investissement",
          texte: r`<p class="idee">Le taux d'intérêt est le coût d'opportunité d'un investissement.</p>
            <ul><li>Si l'entreprise a l'argent, elle pourrait le placer au taux $r$ au lieu d'acheter des machines.</li>
            <li>Si elle ne l'a pas, emprunter lui coûte $r$.</li></ul>
            <p>Un projet n'est lancé que si son taux de profit attendu dépasse le taux d'intérêt. Quand $r$ baisse, davantage de projets passent la barre.</p>
            <p>Exemple du manuel, avec deux entreprises qui ont chacune trois projets : à un taux d'intérêt de 5 %, un seul projet est lancé. À 2 %, cinq projets le sont.</p>
            <div class="regle">Un taux d'intérêt plus élevé réduit l'investissement. Un taux d'intérêt plus bas le fait augmenter.</div>` },
        { titre: "Les effets sur l'offre",
          texte: r`<p class="idee">Le taux d'intérêt n'est pas le seul levier. Ce que les entreprises espèrent gagner compte aussi.</p>
            <ul><li>Un <b>taux de profit espéré plus élevé</b> augmente l'investissement, pour un niveau de $r$ constant.</li>
            <li>Une <b>amélioration des conditions des entreprises</b> augmente aussi l'investissement. Exemple du prof : une baisse du <b>risque d'expropriation</b> par l'État, c'est-à-dire la probabilité qu'un bien soit retiré à son propriétaire par l'État ou un autre acteur.</li></ul>
            <p>Autres exemples du manuel : une baisse attendue des prix de l'énergie, des salaires ou des impôts sur la durée du projet.</p>
            <p>Le prof oppose ces effets sur l'offre au changement du taux d'intérêt. Sa diapositive se termine par :</p>
            <div class="regle">Changement du taux d'intérêt = effet <b>côté demande</b>.</div>
            <p class="note">Le manuel emploie « effet de demande » dans un autre sens : les entreprises prévoient une hausse durable de leurs ventes, veulent plus de capacités de production et investissent plus, à taux d'intérêt égal.</p>` },
        { titre: "La fonction d'investissement agrégée",
          texte: r`<div class="regle"><b>Fonction d'investissement agrégée</b> : une équation qui montre comment les dépenses d'investissement de l'économie entière dépendent d'autres variables (taux d'intérêt et anticipations de profit).</div>
            <p>Sur le graphique du cours, le taux d'intérêt est en vertical et l'investissement en horizontal. La droite descend : plus le taux est bas, plus on investit.</p>
            <ul><li>De C à E : le taux d'intérêt baisse de 4 % à 3 %. On <b>glisse le long</b> de la droite.</li>
            <li>De C à D : les profits attendus augmentent. Toute la droite <b>se déplace</b> vers la droite, à taux d'intérêt inchangé (4 %).</li></ul>
            <div class="regle">En pratique, l'investissement n'est pas très sensible au taux d'intérêt, et ce sont les autres facteurs qui sont plus importants.</div>
            <p class="note">L'échelle de l'investissement est illustrative : la diapositive ne chiffre pas cet axe.</p>`,
          visuel: visInvest },
        { titre: "De l'investissement à la production",
          texte: r`<p class="idee">L'investissement est une composante de AD : tout ce qui le fait varier déplace la droite AD, puis passe par le multiplicateur.</p>`,
          visuel: { type: 'schema', forme: 'etapes', titre: 'Exemple : le taux de profit attendu augmente', items: [
            { nom: 'Les entreprises attendent plus de profit', detail: "Un taux de profit espéré plus élevé rend davantage de projets rentables, à taux d'intérêt inchangé." },
            { nom: "L'investissement augmente", detail: "La fonction d'investissement agrégée se déplace vers la droite." },
            { nom: 'La droite AD se déplace vers le haut', detail: "L'investissement ne dépend pas de Y : sa hausse est un déplacement parallèle de AD." },
            { nom: 'La production augmente plus que I', detail: "Le multiplicateur amplifie le choc : la hausse de Y dépasse la hausse de l'investissement." },
          ] } },
        { titre: 'À toi',
          question: { enonce: r`Les propriétaires d'une entreprise ont un taux d'escompte de 5 %. Le taux d'intérêt des actifs est de 3 % et le meilleur projet rapporte un taux de profit net de 2 %. Selon le cours, que font-ils du revenu supplémentaire ?`, choix: ['Ils le consomment (dividendes)', "Ils l'épargnent ou remboursent des dettes", "Ils l'investissent"], bonne: 0,
            pourquoi: [r`$\rho = 5\,\% > r = 3\,\% \ge \Pi = 2\,\%$ : le taux d'escompte est le plus élevé, les propriétaires préfèrent consommer maintenant.`,
              r`Il faudrait que le taux d'intérêt soit le plus élevé des trois ($r > \rho \ge \Pi$). Ici le placement ne rapporte que 3 %, moins que le taux d'escompte.`,
              r`Il faudrait que le taux de profit net soit le plus élevé ($\Pi > \rho \ge r$). Ici le projet ne rapporte que 2 %.`] } },
      ],
      formules: [
        { titre: 'Allocation des profits', quand: r`Consommer (dividendes) si $\rho > r \ge \Pi$. Épargner ou rembourser des dettes si $r > \rho \ge \Pi$. Investir si $\Pi > \rho \ge r$.`, mots: 'profits dividendes épargner investir rho taux escompte' },
        { titre: 'Les trois taux', quand: r`$\rho$ : taux d'escompte des propriétaires. $r$ : taux d'intérêt des actifs. $\Pi$ : taux de profit net sur l'investissement.`, mots: 'rho r pi taux intérêt profit escompte' },
        { titre: "Fonction d'investissement agrégée", quand: "Une équation qui montre comment les dépenses d'investissement de l'économie entière dépendent d'autres variables (taux d'intérêt et anticipations de profit).", mots: 'fonction investissement agrégée taux intérêt' },
        { titre: "Taux d'intérêt et investissement", quand: "Un taux d'intérêt plus bas favorise l'investissement. Mais en pratique l'investissement n'est pas très sensible au taux d'intérêt : les autres facteurs sont plus importants.", mots: 'taux intérêt sensible investissement' },
        { titre: "Risque d'expropriation", quand: "La probabilité qu'un bien soit retiré à son propriétaire par l'État ou un autre acteur. S'il baisse, l'investissement augmente.", mots: 'expropriation risque conditions entreprises offre' },
        { titre: "Effets sur l'offre, effet côté demande", quand: "Effets sur l'offre : un taux de profit espéré plus élevé (à taux d'intérêt constant) et une amélioration des conditions des entreprises augmentent l'investissement. Selon le prof, un changement du taux d'intérêt est un effet côté demande.", mots: 'offre demande taux intérêt profit espéré investissement' },
      ],
      cartes: [
        { recto: r`Quels sont les trois taux qui guident l'allocation des profits ?`, verso: r`$\rho$ : taux d'escompte des propriétaires. $r$ : taux d'intérêt des actifs. $\Pi$ : taux de profit net sur l'investissement.` },
        { recto: r`À quelle condition l'entreprise investit-elle ?`, verso: r`Si $\Pi > \rho \ge r$ : le taux de profit net est le plus élevé.` },
        { recto: r`Effet d'une baisse du taux d'intérêt sur l'investissement ?`, verso: r`L'investissement augmente : on glisse le long de la fonction d'investissement (de C à E).` },
        { recto: r`Effet d'une hausse du taux de profit espéré, à taux d'intérêt constant ?`, verso: r`L'investissement augmente : la fonction d'investissement se déplace vers la droite (de C à D).` },
        { recto: r`L'investissement est-il très sensible au taux d'intérêt en pratique ?`, verso: r`Non. Ce sont les autres facteurs (profits attendus, conditions des entreprises) qui sont plus importants.` },
        { recto: r`Qu'est-ce que le risque d'expropriation ?`, verso: r`La probabilité qu'un bien soit retiré à son propriétaire par l'État ou un autre acteur.` },
        { recto: r`Investissement : qu'est-ce que le prof range dans les effets sur l'offre, et du côté de la demande ?`, verso: r`Effets sur l'offre : un taux de profit espéré plus élevé, une amélioration des conditions des entreprises (baisse du risque d'expropriation). Côté demande : un changement du taux d'intérêt.` },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'etat', nom: 'AD avec gouvernement et étranger',
      etapes: [
        { titre: 'Quatre dépenses au lieu de deux',
          texte: r`<div class="regle">$$AD = C + I + G + NX$$</div>
            <p>On ajoute au modèle les dépenses du gouvernement $G$ et les exportations nettes $NX$. Le gouvernement s'intègre à AD par trois portes : ses dépenses, la consommation et l'investissement.</p>
            <p><b>Exogène</b> veut dire : qui vient de l'extérieur du modèle. Les dépenses du gouvernement (santé, éducation…) ne varient pas systématiquement avec le revenu.</p>`,
          visuel: { type: 'schema', forme: 'etapes', titre: 'Les composantes de AD', items: [
            { nom: 'C : la consommation', detail: 'La PMC des ménages porte maintenant sur le revenu disponible, après impôt : $(1 - t)Y$.' },
            { nom: "I : l'investissement", detail: "Il dépend du taux d'intérêt et du taux de profit après impôt." },
            { nom: 'G : les dépenses du gouvernement', detail: 'Exogènes. Une hausse de G déplace la courbe AD vers le haut.' },
            { nom: 'NX : les exportations nettes', detail: 'Exportations moins importations. Les exportations sont exogènes, les importations dépendent du revenu domestique.' },
          ] } },
        { titre: 'Les impôts réduisent le revenu disponible',
          texte: r`<p class="idee">Les ménages ne consomment pas à partir de tout leur revenu, mais de ce qu'il en reste après impôt.</p>
            <div class="regle">$$C = c_0 + c_1 (1 - t)\,Y$$</div>
            <p>$t$ est le taux d'imposition, supposé proportionnel au revenu. $(1 - t)Y$ est le <b>revenu disponible</b>.</p>`,
          lignes: [
            [r`Exemple : $c_1 = 0{,}6$ et $t = 0{,}2$. Le revenu augmente de 1 €.`, r`\Delta Y = 1`],
            [r`Le gouvernement prélève 20 %. Il reste 80 centimes de revenu disponible.`, r`(1 - 0{,}2) \times 1 = 0{,}8`],
            [r`Le ménage consomme 60 % de ce revenu disponible.`, r`0{,}6 \times 0{,}8 = 0{,}48`],
            [r`Sans impôt, il aurait consommé 60 centimes. Avec l'impôt, 48 centimes : moins de dépense revient dans le circuit.`, ''],
          ] },
        { titre: 'Les exportations nettes',
          texte: r`<div class="regle">$$NX = \text{exportations} - \text{importations} = X - mY$$</div>
            <ul><li>Le montant des <b>exportations</b> $X$ est exogène : il dépend de ce que veut acheter le reste du monde, pas du revenu domestique.</li>
            <li>Les <b>importations</b> dépendent du revenu domestique : plus on gagne, plus on achète, y compris des biens étrangers.</li></ul>
            <div class="regle"><b>Propension marginale à importer</b> ($m$) : la fraction de chaque unité supplémentaire de revenu dépensée sur les importations. Elle est comprise entre 0 et 1.</div>
            <p>Exemple : avec $m = 0{,}1$, quand le revenu augmente de 100, les importations augmentent de 10.</p>` },
        { titre: 'Les fuites du flux circulaire',
          texte: r`<div class="regle">$$AD = c_0 + c_1(1 - t)\,Y + I + G + X - mY$$</div>
            <p class="idee">Épargne, taxes et importations sont des <b>fuites</b> du flux circulaire du revenu. Elles réduisent la taille du multiplicateur.</p>
            <ul><li>Une part du revenu des ménages va directement au gouvernement sous forme d'impôts.</li>
            <li>Une partie sert à acheter des biens à l'étranger.</li></ul>
            <p>Cet argent ne revient pas en dépense sur les produits du pays : à chaque tour, il se redépense moins.</p>
            <p>La pente de AD devient $c_1(1 - t) - m$. Monte $t$ ou $m$ : la droite s'aplatit.</p>
            <div class="regle">Multiplicateur plus faible = courbe AD moins pentue.</div>`,
          visuel: visFuites },
        { titre: 'Le multiplicateur à nouveau',
          texte: r`<p>On refait le calcul de l'équilibre $Y = AD$ avec la nouvelle équation. Le manuel obtient :</p>
            <div class="regle">$$k = \dfrac{1}{1 - c_1(1 - t) + m}$$</div>
            <p>En mots : au dénominateur, on retrouve la part de chaque euro de revenu qui ne revient <b>pas</b> en dépense sur les produits du pays. Elle grossit avec l'impôt et avec les importations, donc $k$ diminue.</p>
            <p>Exemple du manuel : $c_1 = 0{,}6$, $t = 0{,}2$, $m = 0{,}1$. Le dénominateur vaut $1 - 0{,}48 + 0{,}1 = 0{,}62$ et le multiplicateur vaut environ <b>1,6</b>, contre 2,5 sans gouvernement ni commerce extérieur.</p>
            <p>Un exemple à faire de tête :</p>`,
          lignes: [
            [r`Données : $c_1 = 0{,}8$, $t = 0{,}25$, $m = 0{,}1$.`, ''],
            [r`Part d'un euro de revenu qui revient en consommation : la PMC appliquée au revenu disponible.`, r`0{,}8 \times (1 - 0{,}25) = 0{,}8 \times 0{,}75 = 0{,}6`],
            [r`Dénominateur : 1, moins cette part, plus la propension à importer.`, r`1 - 0{,}6 + 0{,}1 = 0{,}5`],
            [r`Multiplicateur.`, r`k = \dfrac{1}{0{,}5} = 2`],
            [r`Sans impôts ni importations, on aurait eu $1/(1 - 0{,}8) = 5$. Les fuites ont fait tomber le multiplicateur de 5 à 2.`, ''],
          ] },
        { titre: 'Déplacer la courbe ou changer sa pente',
          texte: r`<p class="idee">Même tri qu'avant, avec plus de variables.</p>
            <div class="piege"><b>Piège.</b> Une hausse de $G$ ne change pas le multiplicateur : elle déplace la courbe. Une hausse du taux d'imposition $t$ ne déplace pas la courbe : elle l'aplatit et réduit le multiplicateur.</div>`,
          visuel: { type: 'schema', forme: 'colonnes', items: [
            { nom: 'Déplacent AD (demande autonome)', points: ['La consommation autonome $c_0$', "L'investissement $I$", 'Les dépenses du gouvernement $G$', 'Les exportations $X$'] },
            { nom: 'Changent la pente et le multiplicateur', points: ['La PMC $c_1$ : plus elle est élevée, plus AD est pentue', "Le taux d'imposition $t$ : plus il est élevé, plus AD est plate", 'La propension marginale à importer $m$ : plus elle est élevée, plus AD est plate'] },
          ] } },
        { titre: 'À toi',
          question: { enonce: r`Avec $c_1 = 0{,}75$, $t = 0{,}2$ et $m = 0{,}1$, le multiplicateur $k = \dfrac{1}{1 - c_1(1 - t) + m}$ vaut :`, choix: ['$2$', '$4$', '$2{,}5$'], bonne: 0,
            pourquoi: [r`$0{,}75 \times 0{,}8 = 0{,}6$, puis $1 - 0{,}6 + 0{,}1 = 0{,}5$, et $1/0{,}5 = 2$.`,
              r`4 est le multiplicateur sans aucune fuite fiscale ni importation : $1/(1 - 0{,}75)$. Il faut tenir compte de $t$ et de $m$.`,
              r`Tu as oublié les importations : $1/(1 - 0{,}6) = 2{,}5$. Il faut ajouter $m = 0{,}1$ au dénominateur.`] } },
      ],
      formules: [
        { tex: r`AD = C + I + G + NX`, quand: 'Demande agrégée avec gouvernement et commerce extérieur. $NX$ = exportations − importations.', mots: 'AD composantes G NX exportations nettes' },
        { tex: r`AD = c_0 + c_1(1 - t)\,Y + I + G + X - mY`, quand: 'La même, détaillée : consommation sur le revenu disponible, importations proportionnelles au revenu.', mots: 'AD équation complète t m' },
        { titre: 'Propension marginale à importer', quand: 'La fraction de chaque unité supplémentaire de revenu dépensée sur les importations ($m$).', mots: 'importer propension m importations' },
        { titre: 'Fuites du flux circulaire', quand: 'Épargne, taxes et importations. Elles réduisent la taille du multiplicateur : courbe AD moins pentue.', mots: 'fuites épargne taxes importations flux circulaire' },
        { tex: r`k = \dfrac{1}{1 - c_1(1 - t) + m}`, quand: 'Multiplicateur avec impôts et importations (formule du manuel). Avec 0,6 ; 0,2 ; 0,1 : environ 1,6. Avec 0,8 ; 0,25 ; 0,1 : 2.', mots: 'multiplicateur impôts importations formule' },
        { titre: 'Exogène', quand: "Qui vient de l'extérieur du modèle. Dans le cours : les dépenses du gouvernement et le montant des exportations.", mots: 'exogène G exportations' },
      ],
      cartes: [
        { recto: r`Les quatre composantes de la demande agrégée ?`, verso: r`$AD = C + I + G + NX$ : consommation, investissement, dépenses du gouvernement, exportations nettes.` },
        { recto: r`Qu'est-ce que le revenu disponible ?`, verso: r`Le revenu après impôt : $(1 - t)Y$.` },
        { recto: r`Qu'est-ce que la propension marginale à importer ?`, verso: r`La fraction de chaque unité supplémentaire de revenu dépensée sur les importations.` },
        { recto: r`Quelles sont les trois fuites du flux circulaire du revenu ?`, verso: r`L'épargne, les taxes et les importations. Elles réduisent la taille du multiplicateur.` },
        { recto: r`Comment se voit un multiplicateur plus faible sur le graphique ?`, verso: r`La courbe AD est moins pentue.` },
        { recto: r`Écris AD avec gouvernement et commerce extérieur.`, verso: r`$AD = c_0 + c_1(1 - t)Y + I + G + X - mY$` },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'stabilisation', nom: "Stabiliser l'économie",
      etapes: [
        { titre: 'Quatre manières de stabiliser',
          texte: r`<p class="idee">Le gouvernement stabilise les fluctuations économiques de plusieurs manières. Certaines agissent toutes seules, une seule demande une décision.</p>`,
          visuel: { type: 'schema', forme: 'etapes', titre: 'Les quatre leviers du cours', items: [
            { nom: 'Les dépenses du gouvernement', detail: "Elles sont significatives et exogènes. Santé et éducation ne fluctuent pas avec la conjoncture, contrairement à l'investissement privé : une grosse part de la demande reste stable." },
            { nom: "Le taux d'imposition", detail: "Augmenter le taux d'imposition réduit le multiplicateur : les chocs de demande sont moins amplifiés." },
            { nom: "L'assurance chômage", detail: 'Elle aide les ménages à lisser leur consommation quand ils perdent leur emploi.' },
            { nom: 'La politique fiscale délibérée', detail: 'Le gouvernement change volontairement ses dépenses ou ses impôts pour agir sur la demande agrégée. Le manuel parle de politique budgétaire.' },
          ] } },
        { titre: 'Les stabilisateurs automatiques',
          texte: r`<div class="regle">Les allocations chômage et la taxation proportionnelle sont des <b>stabilisateurs automatiques</b> : ils agissent automatiquement à l'encontre de l'expansion ou de la contraction de l'économie.</div>
            <p>En récession, sans aucun vote : les impôts prélevés baissent avec les revenus, et les allocations versées augmentent. Le revenu disponible des ménages chute moins que la production, la consommation résiste mieux.</p>
            <p>Pourquoi l'assurance chômage est-elle publique ? Parce que le secteur privé échoue à la fournir, pour trois raisons.</p>`,
          visuel: { type: 'schema', forme: 'colonnes', items: [
            { nom: 'Risques corrélés', points: ['En récession, les pertes d\'emploi arrivent toutes en même temps', "Un assureur privé ne pourrait pas indemniser tout le monde"] },
            { nom: 'Actions cachées', points: ["L'assureur ne peut pas connaître le motif d'une perte d'emploi", 'Une personne bien assurée risque de faire moins d\'efforts (aléa moral)'] },
            { nom: 'Attributs cachés', points: ['Le salarié sait si son entreprise va mal, l\'assureur non', "Seuls ceux qui risquent le plus de perdre leur emploi s'assurent"] },
          ] } },
        { titre: "Le paradoxe de l'épargne",
          texte: r`<p class="idee">Mes dépenses sont ton revenu. Tes dépenses sont mon revenu.</p>
            <p>Dans une récession, une famille préoccupée par la baisse de sa richesse réduit ses dépenses et épargne plus. Pour elle seule, c'est sage.</p>
            <p>Mais pour l'économie dans son ensemble, les dépenses et les revenus vont de pair. Si tous les ménages épargnent plus en même temps, $c_0$ baisse, la droite AD descend, et le multiplicateur fait chuter la production et les revenus.</p>
            <div class="regle"><b>Paradoxe de l'épargne</b> : la tentative agrégée d'augmenter l'épargne entraîne une baisse du revenu agrégé.</div>
            <div class="regle"><b>Erreur de composition</b> : ce qui est vrai pour une partie de l'économie (un seul ménage) ne l'est pas pour l'économie dans son ensemble.</div>
            <p class="note">Le manuel dit « sophisme de composition ». Conclusion de Keynes : en récession, le gouvernement ne doit pas se comporter comme un ménage inquiet.</p>` },
        { titre: 'Le stimulus fiscal',
          texte: r`<p class="idee">Le gouvernement peut contrebalancer une baisse de AD du secteur privé avec un <b>stimulus fiscal</b>.</p>
            <ul><li><b>Réduire les impôts</b>, pour encourager le secteur privé à dépenser plus.</li>
            <li><b>Augmenter les dépenses</b> $G$, ce qui augmente AD directement.</li></ul>
            <p>L'augmentation de $G$ agit via le multiplicateur : l'augmentation de $Y$ sera typiquement plus grande que l'augmentation de $G$.</p>
            <p>Sur le graphique du cours : l'économie part de A, la consommation autonome baisse (de A vers B), puis $G$ augmente et l'économie remonte en C.</p>
            <p class="note">Ici le multiplicateur vaut 2. La consommation autonome a déjà baissé de 2 : la production est tombée de 16 à 12. Monte $G$ pour ramener l'économie vers A.</p>`,
          visuel: visBudget(1, 3) },
        { titre: "La politique d'austérité",
          texte: r`<div class="regle">Une <b>politique d'austérité</b> renforce la récession en provoquant une réduction supplémentaire de la demande agrégée.</div>
            <p>L'austérité, c'est réduire les dépenses du gouvernement ou augmenter les impôts pour améliorer le budget de l'État.</p>
            <p>Pourquoi un gouvernement fait-il cela en récession ? Parce que la récession dégrade son budget : les recettes d'impôts baissent, les allocations augmentent. Il veut corriger le tir. Mais en baissant $G$, il fait descendre AD une deuxième fois : de A vers B (choc privé), puis de B vers C (austérité).</p>
            <p>Le manuel précise : cela ne veut pas dire qu'il ne faut jamais d'austérité, seulement qu'une récession n'est pas le meilleur moment.</p>
            <p class="note">Même point de départ que tout à l'heure (récession, $Y = 12$). Cette fois, baisse $G$ et regarde la production s'éloigner encore de A.</p>`,
          visuel: visBudget(1, 3) },
        { titre: 'Feedback positif ou négatif',
          texte: r`<p class="idee">Le tableau du cours classe les mécanismes en deux familles. Le manuel dit « rétroaction » pour feedback.</p>
            <ul><li><b>Feedback négatif</b> : mécanisme d'atténuation. Un changement initial enclenche un processus qui atténue ce changement. Il stabilise.</li>
            <li><b>Feedback positif</b> : mécanisme d'amplification. Un changement initial déclenche un processus qui l'amplifie. Il peut déstabiliser.</li></ul>
            <div class="piege"><b>Piège.</b> « Positif » ne veut pas dire « bon ». Un feedback positif renforce le choc, qu'il soit favorable ou non.</div>`,
          visuel: { type: 'schema', forme: 'matrice', axes: ['Atténuation à gauche, amplification à droite', 'Secteur privé en haut, gouvernements et banques centrales en bas'], items: [
            { nom: 'Privé : atténuation', detail: 'Le lissage de la consommation.' },
            { nom: 'Privé : amplification', detail: "Les contraintes de crédit limitent le lissage de la consommation. La hausse de la valeur du collatéral (prix de l'immobilier) peut augmenter la richesse au-dessus du niveau cible et augmenter la consommation. La hausse de l'utilisation des capacités de production lors d'une phase d'expansion encourage les dépenses d'investissement, renforçant l'expansion." },
            { nom: 'Gouvernement : atténuation', detail: 'Les stabilisateurs automatiques (allocations chômage, par exemple). La politique de stabilisation (budgétaire ou monétaire).' },
            { nom: 'Gouvernement : amplification', detail: "Les erreurs de politiques publiques, comme limiter la portée des stabilisateurs automatiques en récession, ou faire du déficit public en cas de faible demande sans pour autant générer d'excédents en cas d'expansion." },
          ] } },
        { titre: 'À toi',
          question: { enonce: r`Dans une économie où le multiplicateur vaut 2, la consommation autonome baisse de 4 milliards. Dans le modèle, de combien le gouvernement doit-il augmenter $G$ pour ramener la production à son niveau de départ ?`, choix: ['$4$ milliards', '$8$ milliards', '$2$ milliards'], bonne: 0,
            pourquoi: [r`$G$ et $c_0$ sont deux composantes de la demande autonome, soumises au même multiplicateur. Il suffit de compenser la baisse : 4 milliards de $G$ en plus.`,
              r`8 milliards est la baisse de <b>production</b> ($2 \times 4$). Mais $G$ est lui aussi multiplié par 2 : 4 milliards de $G$ suffisent à regagner 8 de production.`,
              r`2 milliards de $G$ ne feraient regagner que $2 \times 2 = 4$ de production, alors qu'elle a baissé de 8.`] } },
      ],
      formules: [
        { titre: 'Stabilisateurs automatiques', quand: "Ils agissent automatiquement à l'encontre de l'expansion ou de la contraction de l'économie. Exemples : les allocations chômage et la taxation proportionnelle.", mots: 'stabilisateurs automatiques allocations chômage taxation' },
        { titre: "Paradoxe de l'épargne", quand: "La tentative agrégée d'augmenter l'épargne entraîne une baisse du revenu agrégé.", mots: 'paradoxe épargne revenu agrégé' },
        { titre: 'Erreur de composition', quand: "Ce qui est vrai pour une partie de l'économie (un seul ménage) ne l'est pas pour l'économie dans son ensemble. Le manuel dit sophisme de composition.", mots: 'erreur sophisme composition' },
        { titre: 'Stimulus fiscal', quand: 'Le gouvernement contrebalance une baisse de AD du secteur privé : il réduit les impôts ou augmente ses dépenses G. Le manuel dit relance budgétaire.', mots: 'stimulus fiscal relance budgétaire G impôts' },
        { titre: "Politique d'austérité", quand: "Réduire les dépenses du gouvernement ou augmenter les impôts pour améliorer le budget. En récession, elle renforce la récession en provoquant une réduction supplémentaire de la demande agrégée.", mots: 'austérité récession dépenses' },
        { titre: "Échec de l'assurance chômage privée", quand: 'Trois raisons : risques corrélés, actions cachées, attributs cachés.', mots: 'assurance chômage risques corrélés actions attributs cachés' },
      ],
      cartes: [
        { recto: r`Les quatre manières dont le gouvernement stabilise l'économie ?`, verso: r`Des dépenses significatives et exogènes, un taux d'imposition qui réduit le multiplicateur, l'assurance chômage, et la politique fiscale délibérée.` },
        { recto: r`Qu'est-ce qu'un stabilisateur automatique ? Deux exemples.`, verso: r`Un mécanisme qui agit automatiquement à l'encontre de l'expansion ou de la contraction de l'économie : les allocations chômage et la taxation proportionnelle.` },
        { recto: r`Énonce le paradoxe de l'épargne.`, verso: r`La tentative agrégée d'augmenter l'épargne entraîne une baisse du revenu agrégé.` },
        { recto: r`Qu'est-ce que l'erreur de composition ?`, verso: r`Croire que ce qui est vrai pour une partie de l'économie (un seul ménage) l'est pour l'économie dans son ensemble.` },
        { recto: r`Les deux outils du stimulus fiscal ?`, verso: r`Réduire les impôts (le secteur privé dépense plus) ou augmenter les dépenses $G$ (AD augmente directement).` },
        { recto: r`Que fait une politique d'austérité en récession ?`, verso: r`Elle renforce la récession en provoquant une réduction supplémentaire de la demande agrégée.` },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'dette', nom: 'Déficit et dette du gouvernement',
      etapes: [
        { titre: 'Qui paie le stimulus fiscal ?',
          texte: r`<p class="idee">Dépenser plus ou taxer moins creuse le budget de l'État. Le stimulus fiscal a un coût : un déficit.</p>
            <div class="regle">$$\text{Équilibre budgétaire} = T - G$$</div>
            <p>$T$ : le revenu des impôts. $G$ : les dépenses du gouvernement. Le manuel appelle cette différence le <b>solde budgétaire</b>, et réserve « équilibre budgétaire » au cas $G = T$.</p>
            <ul><li>$T - G < 0$ : <b>déficit du budget de l'État</b>.</li>
            <li>$T - G > 0$ : <b>surplus du budget de l'État</b>, quand le revenu des impôts dépasse les dépenses du gouvernement.</li></ul>
            <p>Exemple : $T = 48$ et $G = 50$ donnent $T - G = -2$, soit un déficit de 2.</p>
            <p>Le stimulus fiscal entraîne un déficit du budget de l'État. S'il n'est pas inversé après la récession, la dette de l'État augmente.</p>` },
        { titre: 'Le déficit primaire',
          texte: r`<div class="regle">$$\text{Déficit primaire} = G - T$$</div>
            <p>C'est la même différence, lue dans l'autre sens : un déficit primaire positif veut dire que $G$ dépasse $T$. « Primaire » précise qu'on ne compte pas les intérêts que l'État verse sur sa dette.</p>
            <ul><li>Le prof le dit <b>procyclique</b> : il varie avec le cycle. En récession, les recettes d'impôts baissent et les allocations versées augmentent : le déficit se creuse tout seul. Quand l'économie repart, il se réduit.</li>
            <li>Le gouvernement doit <b>emprunter</b> pour couvrir l'écart entre dépense et revenu. Il le fait en émettant des titres : il vend des obligations à des ménages, des entreprises, des fonds de pension, des investisseurs étrangers.</li></ul>
            <p>Exemple : $G = 50$ et $T = 48$. Déficit primaire de 2 : le gouvernement vend pour 2 d'obligations.</p>` },
        { titre: 'Le déficit est un flux, la dette est un stock',
          texte: r`<div class="regle"><b>Dette du gouvernement</b> : la somme de toutes les obligations vendues au fil du temps pour financer les déficits, moins les obligations à maturité (la dette remboursée).</div>
            <p>Le déficit se mesure <b>par an</b> : c'est un flux. La dette est ce qui s'est <b>accumulé</b> : c'est un stock. Pense à une baignoire : le déficit est l'eau qui coule du robinet, la dette est le niveau de l'eau.</p>
            <p>Change le solde annuel et fais glisser le point pour voir la dette évoluer.</p>
            <div class="piege"><b>Piège.</b> Réduire le déficit ne réduit pas la dette. Tant qu'il reste un déficit, la dette monte encore, seulement moins vite. Pour qu'elle baisse en euros, il faut un surplus.</div>`,
          visuel: visDette },
        { titre: 'La crise de la dette',
          texte: r`<div class="regle"><b>Crise de la dette</b> : une situation où les obligations de l'État peuvent être considérées comme risquées (risque de défaut).</div>
            <p>D'habitude, les obligations d'État sont vues comme un placement sûr. Si les prêteurs doutent d'être remboursés, ils exigent des taux d'intérêt plus élevés, ou refusent de prêter.</p>
            <p>Exemple du manuel : en 2010, les taux d'intérêt des obligations de l'Irlande, de la Grèce, de l'Espagne et du Portugal ont fortement augmenté. C'est le début de la crise de l'euro.</p>
            <p>Un gouvernement qui ne peut plus emprunter ne peut pas dépenser plus que ses recettes : il est contraint à l'austérité, même en récession.</p>
            <div class="regle">Le stimulus fiscal en récession doit être inversé dans un boom, pour empêcher la dette du gouvernement d'augmenter (crise de la dette souveraine).</div>` },
        { titre: 'Une dette élevée, est-ce un problème ?',
          texte: r`<p class="idee">Oui et non : le cours donne trois idées à retenir ensemble.</p>
            <ol><li>Un grand stock de dette relativement au PIB <b>peut poser un problème</b>, car l'État doit verser des intérêts sur sa dette.</li>
            <li>Cependant, il n'y a <b>pas d'échéance</b> où le gouvernement doit payer tout son stock de dette. Il peut <b>refinancer</b> en émettant de nouvelles obligations quand les anciennes arrivent à maturité.</li>
            <li>Un taux d'endettement <b>perpétuellement croissant</b> n'est pas soutenable, mais <b>aucune règle</b> ne détermine à quel seuil exactement cela devient problématique.</li></ol>
            <p>Illustration du cours, le Royaume-Uni de 1700 à 2014 : la dette a dépassé 250 % du PIB après la Seconde Guerre mondiale, puis est redescendue autour de 50 % dans les années 1980. Les deux grandes guerres l'ont fait bondir, la crise financière de 2008 aussi (plus de 80 % du PIB).</p>
            <p><b>Lire le graphique.</b> Il mesure un <b>ratio</b> : la dette divisée par le PIB. Trois phases à repérer :</p>
            <ul><li><b>Les guerres font monter la dette</b> : guerres du 18e siècle, guerres napoléoniennes (environ 220 % vers 1820), Première Guerre mondiale (de 30 % à près de 190 %), Seconde (près de 270 % en 1946).</li>
            <li><b>Les longues baisses</b> : de 1820 à 1913, puis de 1946 à 1990 (jusqu'à environ 25 %). Pour qu'un ratio baisse, il n'est pas nécessaire de rembourser : il suffit que le PIB grandisse plus vite que la dette (croissance, inflation) ou que l'équilibre budgétaire primaire soit positif.</li>
            <li><b>La remontée après 2008</b> : la récession fait baisser le PIB et creuse le déficit (stabilisateurs automatiques, plan de relance).</li></ul>
            <p class="note">Un ratio de 268 % n'a pas empêché l'État britannique de refinancer sa dette : c'est l'idée 2 du cours.</p>`,
          visuel: V.dette },
        { titre: 'Le ratio dette-PIB',
          texte: r`<div class="regle">Le niveau d'endettement d'un gouvernement se mesure relativement à la taille de l'économie : c'est le ratio <b>dette-à-PIB</b>.</div>
            <p>L'endettement peut diminuer de trois façons :</p>
            <ul><li>si l'équilibre budgétaire primaire est <b>positif</b> (un surplus : le gouvernement rembourse) ;</li>
            <li>si le <b>PIB augmente plus vite</b> que la dette du gouvernement ;</li>
            <li>si l'<b>inflation est élevée</b> : la dette est fixée en euros, les prix et le PIB en euros montent, donc la valeur réelle de la dette diminue.</li></ul>`,
          lignes: [
            [r`Départ : dette de 100, PIB de 100.`, r`\dfrac{100}{100} = 100\,\%`],
            [r`En un an, la dette augmente de 2 % et le PIB de 5 %.`, r`\dfrac{102}{105} \approx 97\,\%`],
            [r`La dette a augmenté, et pourtant le ratio a baissé : c'est un ratio, tout dépend de la course entre le haut et le bas.`, ''],
          ],
          visuel: visRatio },
        { titre: 'À toi',
          question: { enonce: r`Un gouvernement a une dette de 600 pour un PIB de 1 000. Cette année, ses dépenses (intérêts compris) dépassent ses recettes de 60, et le PIB nominal augmente de 10 %. En fin d'année, le ratio dette-PIB :`, choix: [r`reste à 60 %`, r`monte à 66 %`, r`baisse à environ 55 %`], bonne: 0,
            pourquoi: [r`La dette passe à $600 + 60 = 660$, le PIB à $1\,100$ : $660 / 1\,100 = 60\,\%$. La dette a augmenté de 10 %, exactement comme le PIB.`,
              r`$660 / 1\,000$ : tu as oublié que le PIB a lui aussi augmenté. C'est un ratio, il faut actualiser le haut <b>et</b> le bas.`,
              r`$600 / 1\,100$ : tu as oublié que le déficit (un flux) s'ajoute au stock de dette.`],
            correction: [[r`Le déficit s'ajoute à la dette.`, r`600 + 60 = 660`], [r`Le PIB augmente de 10 %.`, r`1\,000 \times 1{,}1 = 1\,100`], [r`On divise.`, r`\dfrac{660}{1\,100} = 60\,\%`]] } },
      ],
      formules: [
        { tex: r`\text{Équilibre budgétaire} = T - G`, quand: 'Négatif : déficit du budget de l\'État. Positif : surplus (le revenu des impôts dépasse les dépenses du gouvernement).', mots: 'équilibre solde budgétaire déficit surplus T G' },
        { tex: r`\text{Déficit primaire} = G - T`, quand: "Déficit hors intérêts de la dette. Le prof le dit procyclique : il se creuse tout seul en récession et se réduit quand l'économie repart. Il oblige le gouvernement à emprunter en émettant des titres.", mots: 'déficit primaire procyclique obligations' },
        { titre: 'Dette du gouvernement', quand: 'Somme de toutes les obligations vendues au fil du temps pour financer les déficits, moins les obligations à maturité (dette remboursée). C\'est un stock.', mots: 'dette publique stock obligations' },
        { titre: 'Crise de la dette', quand: "Une situation où les obligations de l'État peuvent être considérées comme risquées (risque de défaut).", mots: 'crise dette souveraine défaut' },
        { titre: 'Ratio dette-PIB', quand: "Il peut diminuer si l'équilibre budgétaire primaire est positif, si le PIB augmente plus vite que la dette, ou si l'inflation est élevée (la valeur réelle de la dette diminue).", mots: 'ratio dette PIB inflation croissance' },
        { titre: 'Soutenabilité de la dette', quand: "L'État doit verser des intérêts, mais il peut refinancer sa dette. Un taux d'endettement perpétuellement croissant n'est pas soutenable, mais aucune règle ne fixe de seuil.", mots: 'soutenable refinancer intérêts seuil' },
      ],
      cartes: [
        { recto: r`Comment calcule-t-on l'équilibre budgétaire ?`, verso: r`$T - G$ : revenu des impôts moins dépenses du gouvernement. Négatif : déficit. Positif : surplus.` },
        { recto: r`Qu'est-ce que le déficit primaire ?`, verso: r`$G - T$, sans compter les intérêts de la dette. Le prof le dit procyclique (il se creuse en récession). Le gouvernement le couvre en émettant des titres.` },
        { recto: r`Définis la dette du gouvernement.`, verso: r`La somme de toutes les obligations vendues au fil du temps pour financer les déficits, moins les obligations à maturité.` },
        { recto: r`Déficit et dette : lequel est un flux, lequel est un stock ?`, verso: r`Le déficit est un flux (par an). La dette est un stock (ce qui s'est accumulé).` },
        { recto: r`Qu'est-ce qu'une crise de la dette ?`, verso: r`Une situation où les obligations de l'État peuvent être considérées comme risquées (risque de défaut).` },
        { recto: r`Trois façons de faire baisser le ratio dette-PIB ?`, verso: r`Un équilibre budgétaire primaire positif, un PIB qui augmente plus vite que la dette, une inflation élevée.` },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'limites', nom: 'Limites du stimulus et chômage',
      etapes: [
        { titre: 'Le multiplicateur en pratique',
          texte: r`<p class="idee">Dans notre modèle, le multiplicateur dépend seulement de trois nombres : la propension marginale à consommer, la propension marginale à importer et le taux d'imposition. En réalité, il dépend aussi de deux autres choses.</p>
            <p>Ordres de grandeur du manuel pour les États-Unis : 1 dollar de dépense publique en plus augmente la production de 1,50 à 2 dollars pendant une récession, mais seulement de 0,50 dollar en période d'expansion.</p>
            <div class="regle"><b>Évincer</b> : quand les ressources sont entièrement utilisées, la dépense du gouvernement prend la place de la dépense privée au lieu de s'y ajouter.</div>`,
          visuel: { type: 'schema', forme: 'colonnes', items: [
            { nom: "Le taux d'utilisation de la capacité", points: ['Il dépend de la phase conjoncturelle', 'En récession : des travailleurs et des machines sont disponibles, le multiplicateur est élevé', 'Avec des ressources entièrement utilisées : une hausse de dépense du gouvernement vient évincer la dépense privée'] },
            { nom: 'Les anticipations du secteur privé', points: ['Ménages et entreprises anticipent les politiques, ils ne font pas que réagir', 'Le multiplicateur peut être négatif si un déficit fiscal qui augmente nuit à la confiance des consommateurs', "S'ils s'attendent à des impôts plus élevés demain, ils épargnent plus aujourd'hui"] },
          ] } },
        { titre: 'Marchés étrangers et demande agrégée',
          texte: r`<p class="idee">Une économie ouverte reçoit des chocs de l'étranger, et laisse fuir une partie de sa demande vers l'étranger.</p>
            <ol><li>Les fluctuations du taux de croissance dans des marchés extérieurs importants influencent l'économie domestique via la <b>demande d'exportations</b>. Exemple du manuel : quand la croissance chinoise ralentit (de 10,6 % en 2010 à 7,8 % en 2013), l'Australie, qui envoie près d'un tiers de ses exportations en Chine, ralentit aussi.</li>
            <li>La <b>demande d'importations atténue</b> les fluctuations domestiques : la propension marginale à importer réduit le multiplicateur.</li>
            <li>Le commerce extérieur <b>limite l'utilisation du stimulus fiscal</b> si la propension marginale à importer est élevée : une partie de la demande créée profite aux producteurs étrangers.</li></ol>` },
        { titre: 'La relance française de 1982',
          texte: r`<p class="idee">Le graphique du cours compare la France et l'Allemagne en 1980, 1982 et 1983. Il montre un stimulus qui fuit par les importations.</p>
            <p>D'après le manuel, le multiplicateur a été très faible. Si les grandes économies européennes avaient relancé en même temps, le résultat aurait été différent : chacune aurait profité des importations des autres.</p>
            <p><b>Lire le graphique.</b> Change d'année avec le curseur. Barre bleue : France ; barre blanche : Allemagne. Attention, les exportations et les importations sont mesurées <b>par rapport à 1979</b>.</p>
            <ul><li><b>1980, pas de relance</b> : les deux soldes budgétaires sont à l'équilibre.</li>
            <li><b>1982, la France relance seule</b> : son solde $T - G$ plonge à environ −3 % du PIB (hausse des dépenses, baisse des impôts). Sa croissance passe de 1,6 % à 2,4 % (manuel). Mais ses importations bondissent (+18 à +20 % depuis 1979), et ce sont les exportations allemandes qui décollent (+17 à +19 %), pas les françaises (+4 %).</li>
            <li><b>1983, l'effet retombe</b> : croissance française de 1,2 %, sous l'allemande ; le déficit dépasse 3 %. Le gouvernement passe ensuite à l'austérité.</li></ul>
            <p class="note">Le manuel cite dans son texte des chiffres un peu différents de la figure (importations françaises +17,9 %, exportations allemandes +17,1 % en 1982) : l'ordre de grandeur est le même.</p>`,
          visuel: V.relance },
        { titre: 'Deux modèles, deux horizons',
          texte: r`<p class="idee">Pour relier production et chômage, on met côte à côte deux modèles.</p>
            <p>La <b>fonction de production</b> relie l'emploi $N$ et la production $Y$. Le manuel prend la plus simple : $Y = N$ (chaque travailleur produit une unité). Lire la production, c'est donc lire l'emploi.</p>
            <p class="note">« Court terme » et « moyen terme » ne désignent pas des durées, mais ce qu'on suppose fixe. Le prof écrit qu'à court terme « toutes les variables sont fixes » : comprends que les prix, les salaires, le stock de capital, la technologie et les institutions sont donnés. Seuls la demande, la production et l'emploi bougent.</p>`,
          visuel: { type: 'schema', forme: 'colonnes', items: [
            { nom: 'Côté offre', points: ['Modèle du marché du travail (courbe des salaires et courbe des prix)', 'Moyen terme', 'Les salaires et les prix peuvent changer', 'Le stock de capital, la technologie et les institutions sont donnés'] },
            { nom: 'Côté demande', points: ['Modèle du multiplicateur', 'Court terme', 'Les prix et les salaires sont fixes', 'La demande agrégée fixe la production et l\'emploi'] },
          ] } },
        { titre: "Le côté offre : l'équilibre du marché du travail",
          texte: r`<p>Le graphique du haut de la diapositive 38 est le modèle du marché du travail. On le lit ainsi :</p>
            <ul><li><b>Axe horizontal</b> : l'emploi $N$. La population active vaut 10 : au-delà, plus personne à embaucher.</li>
            <li><b>Courbe des salaires</b> (montante) : plus l'emploi est élevé, donc plus le chômage est faible, plus le salaire réel que les entreprises doivent verser pour que leurs salariés travaillent bien est haut. Elle s'envole près de 10.</li>
            <li><b>Courbe des prix</b> (horizontale) : le salaire réel que permet la fixation des prix par les entreprises.</li></ul>
            <p>Leur intersection A donne l'équilibre du marché du travail : un emploi de 9,5, donc un <b>chômage d'équilibre</b> de 0,5 sur 10, soit 5 %. C'est le niveau autour duquel la demande agrégée fait fluctuer l'économie, sur l'écran suivant.</p>
            <p class="note">La forme est qualitative : seules les valeurs 9,5 et 10 viennent de la figure. Sur la diapositive, une ligne pointillée « productivité du travail » passe au-dessus de la courbe des prix.</p>`,
          visuel: visOffre },
        { titre: 'Le chômage cyclique',
          texte: r`<div class="regle">Les fluctuations de la demande agrégée autour de l'équilibre du marché du travail provoquent un <b>chômage cyclique</b>.</div>
            <p>Définition du manuel : c'est l'augmentation du chômage au-dessus du chômage d'équilibre, causée par une baisse de la demande agrégée associée au cycle économique.</p>
            <p>Sur le graphique du cours, l'offre de travail vaut 10 et l'équilibre du marché du travail (point A) est à un emploi de 9,5 : le chômage d'équilibre est de 5 %.</p>
            <ul><li>AD normale : l'économie est en A.</li>
            <li>AD élevée : expansion, point B. Le chômage passe sous 5 %.</li>
            <li>AD faible : récession, point C. Le chômage dépasse 5 %. Le supplément est le chômage cyclique.</li></ul>
            <p>Bouge la demande autonome pour passer de la récession à l'expansion.</p>`,
          visuel: visChomage },
        { titre: 'Le résumé du prof',
          texte: r`<p>La dernière diapositive ramène toute l'unité à quatre idées. Vérifie que tu sais développer chacune.</p>`,
          visuel: { type: 'schema', forme: 'etapes', titre: "L'unité en quatre points", items: [
            { nom: 'La fonction de demande agrégée et ses composantes', detail: '$AD = C + I + G + NX$ (le prof écrit aussi DA).' },
            { nom: 'Les chocs sont amplifiés par le multiplicateur', detail: 'Un choc sur la demande agrégée change la production de plus que le choc initial, à cause du flux circulaire.' },
            { nom: 'Le gouvernement peut stabiliser les fluctuations', detail: "Stabilisateurs automatiques. Stimulus fiscal, pour compenser la baisse de demande agrégée du secteur privé. À l'inverse, les politiques d'austérité amplifient le choc de demande négatif." },
            { nom: 'Le stimulus doit être inversé', detail: 'Le stimulus fiscal en récession doit être inversé dans un boom pour empêcher la dette du gouvernement d\'augmenter (crise de la dette souveraine).' },
          ] } },
        { titre: 'À toi',
          question: { enonce: r`Dans le modèle du cours, $Y = N$, l'offre de travail vaut 10 et l'équilibre du marché du travail correspond à un emploi de 9,5. Une baisse de la demande agrégée fait tomber la production à 9. Le taux de chômage vaut alors :`, choix: ['10 %, dont 5 points de chômage cyclique', '5 %, entièrement cyclique', '5 %, comme à l\'équilibre du marché du travail'], bonne: 0,
            pourquoi: [r`L'emploi vaut 9, il y a donc $10 - 9 = 1$ chômeur sur 10 : 10 %. Le chômage d'équilibre est de 5 %, le reste (5 points) est cyclique.`,
              r`5 points, c'est seulement la <b>hausse</b> du chômage. Il faut ajouter le chômage d'équilibre, qui était déjà de 5 %.`,
              r`5 % est le chômage à l'équilibre du marché du travail (emploi de 9,5). Ici l'emploi est tombé à 9 : le chômage a augmenté.`] } },
      ],
      formules: [
        { titre: 'Le multiplicateur en pratique', quand: "Il dépend aussi du taux d'utilisation de la capacité (éviction de la dépense privée quand les ressources sont entièrement utilisées) et des anticipations du secteur privé (il peut être négatif si le déficit nuit à la confiance).", mots: 'multiplicateur pratique éviction anticipations confiance' },
        { titre: 'Évincer (effet d\'éviction)', quand: 'Avec des ressources entièrement utilisées, une augmentation de dépense du gouvernement prend la place de la dépense privée.', mots: 'éviction évincer capacité plein emploi' },
        { titre: 'Marchés étrangers et AD', quand: "Les marchés extérieurs influencent l'économie via la demande d'exportations. La demande d'importations atténue les fluctuations. Une propension marginale à importer élevée limite le stimulus fiscal.", mots: 'exportations importations commerce extérieur stimulus France 1982' },
        { titre: 'Côté offre et côté demande', quand: 'Côté offre : modèle du marché du travail, moyen terme (salaires et prix peuvent changer). Côté demande : modèle du multiplicateur, court terme.', mots: 'offre demande court terme moyen terme marché du travail' },
        { titre: 'Chômage cyclique', quand: "Chômage provoqué par les fluctuations de la demande agrégée autour de l'équilibre du marché du travail.", mots: 'chômage cyclique récession demande' },
        { tex: r`Y = N`, quand: "Fonction de production la plus simple (manuel) : elle relie l'emploi N et la production Y. Une baisse de production est une baisse d'emploi.", mots: 'fonction de production emploi N Y' },
      ],
      cartes: [
        { recto: r`En réalité, de quoi dépend le multiplicateur en plus de la PMC, de la propension à importer et du taux d'imposition ?`, verso: r`Du taux d'utilisation de la capacité (la phase conjoncturelle) et des anticipations du secteur privé.` },
        { recto: r`Que veut dire « évincer » la dépense privée ?`, verso: r`Avec des ressources entièrement utilisées, la dépense du gouvernement remplace de la dépense privée au lieu de s'y ajouter.` },
        { recto: r`Quand le multiplicateur peut-il être négatif ?`, verso: r`Si un déficit fiscal qui augmente nuit à la confiance des consommateurs.` },
        { recto: r`Pourquoi le commerce extérieur limite-t-il le stimulus fiscal ?`, verso: r`Si la propension marginale à importer est élevée, une grande partie de la demande créée part en importations.` },
        { recto: r`Qu'est-ce que le chômage cyclique ?`, verso: r`Le chômage provoqué par les fluctuations de la demande agrégée autour de l'équilibre du marché du travail.` },
        { recto: r`Quel modèle pour le côté offre, quel modèle pour le côté demande ?`, verso: r`Offre : le modèle du marché du travail (moyen terme). Demande : le modèle du multiplicateur (court terme).` },
      ],
    },
  ],
  questions: [
    /* ---------- La fonction de consommation ---------- */
    { id: 'co1', notion: 'conso', enonce: r`Un ménage suit la fonction $C = 50 + 0{,}6Y$. Son revenu passe de 100 à 200. Que devient la part de son revenu qu'il consomme ($C/Y$) ?`, choix: [r`Elle baisse, de 110 % à 85 %, alors que la PMC reste 0,6`, r`Elle reste égale à 0,6 : c'est la PMC`, r`Elle augmente, car la consommation augmente de 60`], bonne: 0,
      pourquoi: [r`$C = 110$ pour $Y = 100$, puis $C = 170$ pour $Y = 200$. La consommation autonome pèse de moins en moins : la part moyenne baisse, la pente reste 0,6.`,
        r`La PMC concerne le revenu <b>supplémentaire</b>. La part moyenne $C/Y$ inclut aussi $c_0$ : elle n'est égale à $c_1$ que si $c_0 = 0$.`,
        r`La consommation augmente bien de 60, mais le revenu augmente de 100 : la consommation monte moins vite que le revenu, donc sa part baisse.`],
      correction: [[r`Pour $Y = 100$.`, r`C = 50 + 60 = 110 \Rightarrow C/Y = 110\,\%`], [r`Pour $Y = 200$.`, r`C = 50 + 120 = 170 \Rightarrow C/Y = 85\,\%`]] },
    { id: 'co2', notion: 'conso', enonce: r`La consommation autonome vaut $c_0 = 20$. Pour un revenu de 100, la consommation vaut 80. Si le revenu passe à 150, la consommation vaut :`, choix: ['$110$', '$120$', '$90$'], bonne: 0,
      pourquoi: [r`$c_1 = (80 - 20) / 100 = 0{,}6$, puis $C = 20 + 0{,}6 \times 150 = 110$.`,
        r`Tu as pris $80/100 = 0{,}8$ comme PMC (ou supposé la consommation proportionnelle au revenu). Mais 80 contient la consommation autonome : la pente n'est que de 0,6.`,
        r`$0{,}6 \times 150 = 90$ : la PMC est juste, mais tu as oublié d'ajouter $c_0 = 20$.`],
      correction: [[r`On isole la pente.`, r`c_1 = \dfrac{80 - 20}{100} = 0{,}6`], [r`On calcule la consommation au nouveau revenu.`, r`C = 20 + 0{,}6 \times 150 = 110`]] },
    { id: 'co3', notion: 'conso', enonce: r`La PMC vaut $0{,}75$. Le revenu des ménages baisse de 40 et, devenus pessimistes, ils réduisent en plus leur consommation autonome de 10. Leur consommation baisse de :`, choix: ['$40$', '$30$', '$50$'], bonne: 0,
      pourquoi: [r`Deux effets s'additionnent : on glisse le long de la droite ($0{,}75 \times 40 = 30$) et la droite descend ($c_0$ baisse de 10). Total : 40.`,
        r`30 est seulement le glissement le long de la droite. Tu as oublié le déplacement de la droite dû au pessimisme.`,
        r`$40 + 10$ : tu as appliqué toute la baisse de revenu à la consommation. Seuls les trois quarts se répercutent ($c_1 = 0{,}75$).`],
      correction: [[r`Effet du revenu : glissement le long de la droite.`, r`0{,}75 \times 40 = 30`], [r`Effet du pessimisme : déplacement de la droite.`, r`\Delta c_0 = -10`], [r`On additionne.`, r`\Delta C = -30 - 10 = -40`]] },
    { id: 'co4', notion: 'conso', enonce: r`Selon le cours, un ménage pauvre qui fait face à des contraintes de crédit a une PMC :`, choix: ['élevée, car sa consommation suit de près son revenu courant', 'faible, car il ne peut pas emprunter pour consommer', 'faible, car le revenu actuel influe peu sur sa consommation'], bonne: 0,
      pourquoi: [r`Il ne peut pas lisser sa consommation : il réagit fortement aux variations de revenu courant.`, r`Ne pas pouvoir emprunter rend au contraire la consommation dépendante du revenu du moment : la PMC est élevée.`, r`C'est la description des ménages <b>aisés</b>, dont la PMC est faible.`] },
    { id: 'co5', notion: 'conso', enonce: r`Les ménages deviennent pessimistes sur leurs revenus futurs, alors que leur revenu courant n'a pas changé. Dans la fonction de consommation du cours :`, choix: ['$c_0$ baisse : la droite se déplace vers le bas', '$c_1$ baisse : la droite devient moins pentue', 'rien ne change, car seul le revenu courant compte'], bonne: 0,
      pourquoi: [r`Les anticipations de revenus futurs sont reflétées dans la consommation autonome.`, r`$c_1$ décrit la réaction au revenu <b>courant</b>. Les anticipations passent par $c_0$.`, r`La consommation autonome capte justement tout ce qui ne dépend pas du revenu courant, dont les anticipations.`] },
    { id: 'co6', notion: 'conso', enonce: r`Avec $C = 20 + 0{,}8Y$, à partir de quel revenu l'épargne des ménages ($Y - C$) devient-elle positive ?`, choix: ['$100$', '$25$', '$16$'], bonne: 0,
      pourquoi: [r`$Y - C = 0{,}2Y - 20$ : elle est nulle pour $Y = 100$, positive au-delà. En dessous, les ménages consomment plus que leur revenu (ils désépargnent).`,
        r`$20 / 0{,}8 = 25$ : tu as divisé par la PMC. Mais c'est la part épargnée de chaque euro, $1 - 0{,}8 = 0{,}2$, qui doit couvrir la consommation autonome.`,
        r`$20 \times 0{,}8 = 16$ ne correspond à rien : pour $Y = 16$, $C = 32{,}8$, bien au-dessus du revenu.`],
      correction: [[r`On écrit l'épargne.`, r`Y - C = Y - 20 - 0{,}8Y = 0{,}2Y - 20`], [r`Elle s'annule quand…`, r`0{,}2Y = 20 \Rightarrow Y = 100`]] },
    { id: 'co7', notion: 'conso', enonce: r`Les droites de consommation de deux groupes de ménages, A et B, se croisent pour un revenu de 100. Celle de A part plus haut sur l'axe vertical. Pour un revenu supérieur à 100 :`, choix: [r`B consomme plus que A, car sa PMC est plus élevée`, r`A consomme plus que B, car sa consommation autonome est plus élevée`, r`A et B consomment autant, puisque leurs droites se croisent`], bonne: 0,
      pourquoi: [r`Pour que la droite de B rattrape celle de A, qui part plus haut, elle doit être plus pentue. Après le croisement, B est donc au-dessus.`,
        r`C'est vrai <b>avant</b> le croisement. Après, la pente l'emporte sur l'ordonnée à l'origine.`,
        r`Deux droites distinctes ne se croisent qu'en un point : à $Y = 100$ seulement.`] },
    { id: 'co8', notion: 'conso', gen: () => {
      const c = tirer([.6, .75, .8]), c0 = tirer([10, 20, 30]), y1 = tirer([200, 400]), d = tirer([40, 100]);
      const C1 = c0 + c * y1, C2 = C1 + c * d;
      return { enonce: r`Quand le revenu d'un ménage passe de $${fr(y1)}$ à $${fr(y1 + d)}$, sa consommation passe de $${fr(C1)}$ à $${fr(C2)}$. Avec $C = c_0 + c_1Y$, que vaut sa consommation autonome $c_0$ ?`,
        choix: [`$${fr(c0)}$`, `$${fr(C1)}$`, `$${fr(c0 + c * d)}$`], bonne: 0,
        pourquoi: [r`$c_1 = ${fr(c * d)} / ${fr(d)} = ${fr(c)}$, puis $c_0 = ${fr(C1)} - ${fr(c)} \times ${fr(y1)} = ${fr(c0)}$.`,
          r`$${fr(C1)}$ est le <b>niveau</b> de la consommation, qui contient aussi la partie liée au revenu, $c_1 Y$.`,
          r`Tu as mélangé les deux points : $${fr(C2)} - ${fr(c)} \times ${fr(y1)}$. Il faut retrancher $c_1 Y$ au même revenu que la consommation.`],
        correction: [[r`La pente, c'est la PMC.`, r`c_1 = \dfrac{${fr(C2)} - ${fr(C1)}}{${fr(d)}} = ${fr(c)}`], [r`On retire la consommation liée au revenu.`, r`c_0 = ${fr(C1)} - ${fr(c)} \times ${fr(y1)} = ${fr(c0)}`]] };
    } },
    { id: 'co9', notion: 'conso', ouverte: true, enonce: r`Définissez la propension marginale à consommer et expliquez pourquoi elle diffère d'un ménage à l'autre.`,
      modele: r`La propension marginale à consommer (PMC) est la variation de la consommation quand le revenu disponible varie d'une unité. C'est la pente $c_1$ de la fonction de consommation $C = c_0 + c_1Y$, comprise entre 0 et 1 : seule une partie d'une hausse de revenu est consommée, le reste est épargné. Les ménages pauvres avec des contraintes de crédit ne peuvent pas lisser leur consommation : ils réagissent fortement aux variations de leur revenu courant, leur PMC est élevée. Pour les ménages aisés, le revenu actuel influe peu sur la consommation, leur PMC est faible.`,
      attendu: [r`La définition : variation de la consommation pour une unité de revenu en plus (pente $c_1$).`, r`Elle est comprise entre 0 et 1 : le reste est épargné.`, r`Ménages pauvres, contraints par le crédit : PMC <b>élevée</b>.`, r`Ménages aisés : PMC <b>faible</b>.`] },
    { id: 'co10', notion: 'conso', ouverte: true, enonce: r`Qu'est-ce que la consommation autonome ? Donnez un exemple d'événement qui la fait varier et dites ce qui se passe sur le graphique.`,
      modele: r`La consommation autonome $c_0$ est le montant fixe dépensé, quel que soit le revenu : c'est l'ordonnée à l'origine de la fonction de consommation. Elle reflète notamment les anticipations de revenus futurs. Si les ménages deviennent pessimistes sur leur emploi ou leurs salaires à venir, comme pendant la crise de 2008, $c_0$ baisse. La droite de consommation se déplace alors vers le bas, parallèlement à elle-même, sans changer de pente.`,
      attendu: [r`La définition : montant fixe dépensé, <b>indépendant du revenu courant</b>.`, r`Elle reflète les anticipations de revenus futurs (ou la richesse).`, r`Un exemple cohérent : perte de confiance, pessimisme, baisse de la richesse.`, r`L'effet graphique : <b>déplacement</b> parallèle de la droite, pas un changement de pente.`] },

    /* ---------- Demande agrégée et équilibre ---------- */
    { id: 'eq1', notion: 'equilibre', enonce: r`Sur le diagramme du multiplicateur, on se place à une production <b>supérieure</b> à celle de l'équilibre. Où est la droite AD et que se passe-t-il ?`, choix: [r`Sous la droite à 45° : la demande est inférieure à la production, les entreprises réduisent leur production`, r`Au-dessus de la droite à 45°, car AD continue de monter : les entreprises produisent plus`, r`Sous la droite à 45° : les entreprises baissent leurs prix pour écouler leur production`], bonne: 0,
      pourquoi: [r`À droite de l'équilibre, AD (pente $c_1 < 1$) monte moins vite que la droite à 45° : elle est en dessous. Les invendus poussent les entreprises à produire moins, jusqu'à l'équilibre.`,
        r`AD monte, mais moins vite que la droite à 45° : passé l'équilibre, elle est en dessous.`,
        r`Le diagnostic est juste, mais dans le modèle du multiplicateur les prix sont fixes : c'est la production qui s'ajuste, pas les prix.`] },
    { id: 'eq2', notion: 'equilibre', enonce: r`Pourquoi la droite AD est-elle moins pentue que la droite des 45° ?`, choix: ['Parce que la PMC est inférieure à 1', "Parce que l'investissement ne dépend pas de la production", 'Parce que la consommation autonome est positive'], bonne: 0,
      pourquoi: [r`La pente de AD est la PMC ($c_1 < 1$), alors que la droite des 45° a une pente de 1.`, r`Cette hypothèse explique que l'investissement <b>déplace</b> la droite sans changer sa pente. Elle n'explique pas la valeur de la pente.`, r`$c_0$ fixe le point de départ de la droite, pas son inclinaison.`] },
    { id: 'eq3', notion: 'equilibre', enonce: r`Sans gouvernement ni commerce extérieur : $c_0 = 10$, $I = 10$, $c_1 = 0{,}5$. À l'équilibre, que vaut la consommation des ménages ?`, choix: ['$30$', '$40$', '$20$'], bonne: 0,
      pourquoi: [r`$Y = 20 / 0{,}5 = 40$, puis $C = 10 + 0{,}5 \times 40 = 30$. Vérification : $C + I = 40 = Y$.`,
        r`40 est la production d'équilibre $Y$. La consommation n'en est qu'une partie : il faut retirer l'investissement.`,
        r`$0{,}5 \times 40 = 20$ est seulement la consommation liée au revenu : il manque la consommation autonome.`],
      correction: [[r`Production d'équilibre.`, r`Y = \dfrac{c_0 + I}{1 - c_1} = \dfrac{20}{0{,}5} = 40`], [r`Consommation à ce revenu.`, r`C = 10 + 0{,}5 \times 40 = 30`]] },
    { id: 'eq4', notion: 'equilibre', enonce: r`Sans gouvernement ni commerce extérieur : $c_0 = 2$, $I = 2$, $c_1 = 0{,}75$. Les entreprises produisent $Y = 20$. Que se passe-t-il ?`, choix: [r`AD vaut 19 : la production dépasse la demande, les entreprises la réduisent jusqu'à 16`, r`AD vaut 19 : les entreprises réduisent leur production à 19, le nouvel équilibre`, r`AD vaut 15 : les entreprises réduisent leur production à 15`], bonne: 0,
      pourquoi: [r`$AD = 2 + 0{,}75 \times 20 + 2 = 19 < 20$. L'équilibre est $Y = 4 / 0{,}25 = 16$ : la production baisse jusque-là.`,
        r`À $Y = 19$, AD vaut $4 + 0{,}75 \times 19 = 18{,}25$ : toujours moins que la production. Baisser la production réduit aussi les revenus, donc la demande : l'ajustement continue jusqu'à 16.`,
        r`15 est seulement $c_1 Y$ : tu as oublié la consommation autonome et l'investissement.`],
      correction: [[r`Demande agrégée pour $Y = 20$.`, r`AD = 2 + 0{,}75 \times 20 + 2 = 19`], [r`Production d'équilibre.`, r`Y = \dfrac{4}{1 - 0{,}75} = 16`]] },
    { id: 'eq5', notion: 'equilibre', enonce: r`Sans gouvernement ni commerce extérieur : $c_0 = 4$, $I = 6$ et $c_1 = 0{,}5$. L'investissement augmente de 2 et, en même temps, la PMC passe à $0{,}6$. La nouvelle production d'équilibre vaut :`, choix: ['$30$', '$24$', '$25$'], bonne: 0,
      pourquoi: [r`Avant : $10 / 0{,}5 = 20$. Après : AD se déplace vers le haut <b>et</b> devient plus pentue, $Y = (4 + 8) / 0{,}4 = 30$.`,
        r`$12 / 0{,}5$ : tu as gardé l'ancienne PMC. La hausse de $c_1$ rend AD plus pentue et augmente le multiplicateur.`,
        r`$10 / 0{,}4$ : tu as oublié la hausse de l'investissement, qui déplace AD vers le haut.`],
      correction: [[r`Nouvelle demande autonome.`, r`c_0 + I = 4 + 8 = 12`], [r`Nouveau multiplicateur.`, r`\dfrac{1}{1 - 0{,}6} = 2{,}5`], [r`Production d'équilibre.`, r`Y = 2{,}5 \times 12 = 30`]] },
    { id: 'eq6', notion: 'equilibre', enonce: r`Sans gouvernement ni commerce extérieur, la droite AD coupe l'axe vertical en 12, et la production d'équilibre vaut 48. Si l'investissement augmente de 3, la nouvelle production d'équilibre vaut :`, choix: ['$60$', '$51$', '$52$'], bonne: 0,
      pourquoi: [r`L'ordonnée à l'origine est la demande autonome : $48 / 12 = 4$, c'est le multiplicateur. La production augmente de $4 \times 3 = 12$.`,
        r`Tu as ajouté la hausse de l'investissement sans le multiplicateur.`,
        r`Tu as bien trouvé $c_1 = 0{,}75$, mais pris $1/c_1$ comme multiplicateur. Le multiplicateur est $1/(1 - c_1) = 4$.`],
      correction: [[r`Le multiplicateur est le rapport entre la production d'équilibre et la demande autonome.`, r`k = \dfrac{48}{12} = 4`], [r`On applique à la hausse de l'investissement.`, r`48 + 4 \times 3 = 60`]] },
    { id: 'eq7', notion: 'equilibre', enonce: r`Sans gouvernement ni commerce extérieur, l'économie est à l'équilibre : $Y = 50$ et $I = 10$. Que vaut l'épargne des ménages, $S = Y - C$ ?`, choix: ['$10$', '$40$', '$0$'], bonne: 0,
      pourquoi: [r`À l'équilibre, $Y = C + I$, donc $C = 40$ et $S = 50 - 40 = 10$ : l'épargne est égale à l'investissement.`,
        r`40 est la consommation $C$, pas l'épargne.`,
        r`L'équilibre ne veut pas dire que tout est consommé : la production sert aussi à l'investissement, et le revenu correspondant est épargné.`],
      correction: [[r`Équilibre du marché des produits.`, r`Y = C + I \Rightarrow C = 50 - 10 = 40`], [r`Épargne.`, r`S = Y - C = 10`]] },
    { id: 'eq8', notion: 'equilibre', enonce: r`Pour un niveau de production donné, la demande agrégée dépasse la production (la droite AD est au-dessus de la droite des 45°). Dans le modèle du multiplicateur, les entreprises :`, choix: ["augmentent leur production jusqu'à l'équilibre", 'augmentent leurs prix sans produire plus', 'réduisent leur production'], bonne: 0,
      pourquoi: [r`Le modèle suppose que la production s'ajuste à la demande : les entreprises fournissent la quantité demandée.`, r`Le modèle suppose des prix fixes et des capacités inutilisées : l'ajustement se fait par les quantités.`, r`Elles réduiraient la production si la demande était <b>inférieure</b> à la production.`] },
    { id: 'eq9', notion: 'equilibre', gen: () => {
      const c = tirer([.5, .75, .8]), c0 = tirer([4, 6]), I = tirer([4, 6]), d = tirer([1, 2]), k = 1 / (1 - c);
      const y = k * (c0 + I), y2 = k * (c0 + I - d);
      return { enonce: r`Sans gouvernement ni commerce extérieur : $c_0 = ${fr(c0)}$, $I = ${fr(I)}$ et $c_1 = ${fr(c)}$. L'investissement baisse de $${fr(d)}$. Quelle est la nouvelle production d'équilibre ?`,
        choix: [`$${fr(y2)}$`, `$${fr(y - d)}$`, `$${fr(y - d - c * d)}$`], bonne: 0,
        pourquoi: [r`Avant : $Y = ${fr(k)} \times ${fr(c0 + I)} = ${fr(y)}$. Après : $Y = ${fr(k)} \times ${fr(c0 + I - d)} = ${fr(y2)}$.`,
          r`Tu as retiré la baisse de l'investissement sans le multiplicateur : la baisse de revenu réduit aussi la consommation.`,
          r`Tu t'es arrêté aux deux premiers tours ($${fr(d)}$, puis $${fr(c)} \times ${fr(d)}$). Chaque baisse de revenu réduit encore la consommation : au total, la production baisse de $${fr(k)} \times ${fr(d)} = ${fr(k * d)}$.`],
        correction: [[r`Multiplicateur.`, r`k = \dfrac{1}{1 - ${fr(c)}} = ${fr(k)}`], [r`Production avant.`, r`${fr(k)} \times ${fr(c0 + I)} = ${fr(y)}`], [r`Production après.`, r`${fr(y)} - ${fr(k)} \times ${fr(d)} = ${fr(y2)}`]] };
    } },
    { id: 'eq10', notion: 'equilibre', ouverte: true, enonce: r`Expliquez comment se détermine le niveau de production dans le modèle du multiplicateur (sans gouvernement ni commerce extérieur). Appuyez-vous sur le graphique.`,
      modele: r`Le graphique porte la production $Y$ en abscisse et la demande agrégée en ordonnée. La droite AD représente $AD = c_0 + c_1Y + I$ : elle part de $c_0 + I$ et sa pente est la PMC, inférieure à 1. La droite des 45° regroupe tous les points où la production égale la demande agrégée ($Y = AD$). L'équilibre du marché des produits est à l'intersection des deux droites : la production s'ajuste à la demande. Par le calcul, $Y = (c_0 + I)/(1 - c_1)$.`,
      attendu: [r`La droite AD : $c_0 + c_1Y + I$, ordonnée à l'origine $c_0 + I$, pente $c_1 < 1$.`, r`La droite des 45° : $Y = AD$.`, r`L'équilibre à l'<b>intersection</b> des deux droites.`, r`L'idée que la production s'ajuste à la demande (ou la formule de $Y$).`] },
    { id: 'eq11', notion: 'equilibre', ouverte: true, enonce: r`Quelle différence y a-t-il entre un déplacement de la droite AD et un changement de sa pente ? Donnez une cause de chacun.`,
      modele: r`La droite AD se déplace parallèlement quand une dépense indépendante du revenu change : la consommation autonome $c_0$ ou l'investissement $I$. Son ordonnée à l'origine change, pas sa pente. La pente de AD change quand la propension marginale à consommer $c_1$ change : une PMC plus élevée rend la droite plus pentue. Dans les deux cas, le point d'équilibre avec la droite des 45° se déplace, mais un changement de pente modifie aussi la taille du multiplicateur.`,
      attendu: [r`Déplacement : variation de $c_0$ ou de $I$ (demande autonome).`, r`Pente : variation de la PMC $c_1$.`, r`Dans les deux cas, la production d'équilibre change.`] },

    /* ---------- Le multiplicateur ---------- */
    { id: 'mu1', notion: 'multiplicateur', enonce: r`Sans gouvernement ni commerce extérieur, l'investissement augmente de 2 et la production d'équilibre augmente de 8. Au total, de combien la consommation des ménages a-t-elle augmenté ?`, choix: ['$6$', '$8$', '$1{,}5$'], bonne: 0,
      pourquoi: [r`$\Delta Y = \Delta C + \Delta I$, donc $\Delta C = 8 - 2 = 6$. (La PMC vaut 0,75 : $0{,}75 \times 8 = 6$.)`,
        r`8 est la hausse de la production, qui comprend aussi les 2 d'investissement.`,
        r`1,5 est seulement le <b>deuxième tour</b> ($0{,}75 \times 2$). Les tours suivants s'ajoutent.`],
      correction: [[r`La production est la somme de la consommation et de l'investissement.`, r`\Delta C = \Delta Y - \Delta I = 8 - 2 = 6`]] },
    { id: 'mu2', notion: 'multiplicateur', enonce: r`Sans gouvernement ni commerce extérieur, la PMC vaut 0,5 dans le pays A et 0,8 dans le pays B. Les deux subissent la même baisse de l'investissement, de 2. Que se passe-t-il ?`, choix: [r`A perd 4 de production, B perd 10`, r`A perd 4 de production, B perd 2,5`, r`Les deux perdent 2 de production`], bonne: 0,
      pourquoi: [r`Multiplicateurs : $1/(1 - 0{,}5) = 2$ et $1/(1 - 0{,}8) = 5$. Plus la PMC est forte, plus chaque tour de dépense est grand.`,
        r`Tu as pris $1/c_1$ comme multiplicateur (ce qui donne 2 pour A par coïncidence). Le multiplicateur est $1/(1 - c_1)$ : il augmente avec la PMC.`,
        r`La production baisse plus que l'investissement : la baisse de revenu réduit la consommation, tour après tour.`],
      correction: [[r`Pays A.`, r`2 \times \dfrac{1}{1 - 0{,}5} = 4`], [r`Pays B.`, r`2 \times \dfrac{1}{1 - 0{,}8} = 10`]] },
    { id: 'mu3', notion: 'multiplicateur', enonce: r`Sans gouvernement ni commerce extérieur, la PMC vaut $0{,}75$ et l'investissement augmente de 2 milliards. Après les deux premiers tours (la dépense initiale, puis la consommation qu'elle provoque), de combien la production a-t-elle augmenté, et combien reste-t-il à venir ?`, choix: [r`3,5 milliards ; il en reste 4,5 à venir`, r`3,5 milliards ; il ne reste rien, le processus s'arrête`, r`2,5 milliards ; il en reste 5,5 à venir`], bonne: 0,
      pourquoi: [r`Tour 1 : 2. Tour 2 : $0{,}75 \times 2 = 1{,}5$. Total à terme : $2 / 0{,}25 = 8$. Il reste $8 - 3{,}5 = 4{,}5$.`,
        r`Chaque revenu nouveau est à son tour dépensé aux trois quarts : $1{,}125$ au troisième tour, et ainsi de suite.`,
        r`Tu as appliqué la part épargnée ($0{,}25$) au lieu de la PMC au deuxième tour.`],
      correction: [[r`Deux premiers tours.`, r`2 + 0{,}75 \times 2 = 3{,}5`], [r`Total.`, r`\dfrac{2}{1 - 0{,}75} = 8`], [r`Reste.`, r`8 - 3{,}5 = 4{,}5`]] },
    { id: 'mu4', notion: 'multiplicateur', enonce: r`Dans l'exemple du cours, l'investissement baisse de 1,5 milliard et la production baisse de 3,75 milliards. Le multiplicateur vaut :`, choix: ['$2{,}5$', '$2{,}25$', '$5{,}625$'], bonne: 0,
      pourquoi: [r`Le multiplicateur est le rapport entre le changement total et le changement initial : $3{,}75 / 1{,}5 = 2{,}5$.`, r`Tu as fait une soustraction ($3{,}75 - 1{,}5$). Le multiplicateur est un rapport.`, r`Tu as multiplié les deux nombres. Il faut diviser la baisse de production par la baisse d'investissement.`],
      correction: [[r`Le multiplicateur est le rapport des deux variations.`, r`k = \dfrac{\Delta Y}{\Delta I} = \dfrac{3{,}75}{1{,}5}`], [r`$1{,}5 \times 2 = 3$ et $1{,}5 \times 0{,}5 = 0{,}75$.`, r`k = 2{,}5`]] },
    { id: 'mu5', notion: 'multiplicateur', enonce: r`Dans le modèle sans gouvernement ni commerce extérieur, la PMC passe de $0{,}5$ à $0{,}8$. Alors :`, choix: ['le multiplicateur passe de 2 à 5 et la droite AD devient plus pentue', 'le multiplicateur passe de 2 à 1,25', 'le multiplicateur ne change pas, seule la droite AD se déplace'], bonne: 0,
      pourquoi: [r`$1/0{,}5 = 2$ et $1/0{,}2 = 5$. Une PMC plus élevée, c'est plus de dépense à chaque tour et une droite AD plus pentue.`, r`$1{,}25 = 1/0{,}8$ : erreur de dénominateur. Et le sens est faux : une PMC plus forte <b>augmente</b> le multiplicateur.`, r`La PMC est la pente de AD : la changer fait pivoter la droite et modifie le multiplicateur.`] },
    { id: 'mu6', notion: 'multiplicateur', enonce: r`Avec $c_1 = 0{,}8$ et $t = 0{,}25$, quelle propension marginale à importer $m$ ferait tomber le multiplicateur $k = \dfrac{1}{1 - c_1(1 - t) + m}$ à 1 ?`, choix: [r`$m = 0{,}6$ : chaque euro de revenu en plus qui serait consommé part entièrement en importations`, r`$m = 0{,}2$ : les importations doivent égaler la part épargnée de chaque euro`, r`Aucune : tant que la PMC est positive, le multiplicateur dépasse 1`], bonne: 0,
      pourquoi: [r`$k = 1$ quand $1 - 0{,}6 + m = 1$, donc $m = 0{,}6 = c_1(1 - t)$ : ce que les ménages dépensent en plus fuit à l'étranger, il n'y a pas de deuxième tour dans le pays.`,
        r`$1 - 0{,}6 + 0{,}2 = 0{,}6$ : le multiplicateur vaudrait encore environ 1,7. Et $1 - c_1 = 0{,}2$ ignore l'impôt.`,
        r`Une PMC positive ne suffit pas : ce qui compte, c'est la part de chaque euro dépensée en produits <b>du pays</b>. Les importations peuvent l'annuler.`],
      correction: [[r`Part de chaque euro qui revient en consommation.`, r`0{,}8 \times 0{,}75 = 0{,}6`], [r`Le multiplicateur vaut 1 quand le dénominateur vaut 1.`, r`1 - 0{,}6 + m = 1 \Rightarrow m = 0{,}6`]] },
    { id: 'mu7', notion: 'multiplicateur', enonce: r`Sans gouvernement ni commerce extérieur, une hausse de l'investissement de 10 fait augmenter la production de 10 seulement. Qu'en déduis-tu ?`, choix: [r`La PMC est nulle : tout revenu supplémentaire est épargné, pas de deuxième tour`, r`La PMC vaut 1 : tout revenu supplémentaire est dépensé dès le premier tour`, r`La consommation autonome est nulle : la hausse de I ne relance pas la consommation`], bonne: 0,
      pourquoi: [r`Multiplicateur de 1 : $1/(1 - c_1) = 1$, donc $c_1 = 0$. Ceux qui reçoivent les 10 n'en dépensent rien.`,
        r`C'est l'inverse : avec une PMC proche de 1, chaque tour serait presque aussi grand que le précédent et le multiplicateur serait énorme.`,
        r`$c_0$ fixe la position de AD, pas sa pente : il ne joue pas sur le multiplicateur.`] },
    { id: 'mu8', notion: 'multiplicateur', enonce: r`L'investissement baisse de 10 et la PMC vaut $0{,}6$. Les revenus baissent d'abord de 10. De combien la consommation baisse-t-elle au tour suivant ?`, choix: ['$6$', '$10$', '$4$'], bonne: 0,
      pourquoi: [r`La consommation baisse de la PMC fois la perte de revenu : $0{,}6 \times 10 = 6$.`, r`Les ménages ne répercutent pas toute la perte de revenu : seulement la fraction $c_1$.`, r`4 est la baisse de l'épargne ($0{,}4 \times 10$), pas celle de la consommation.`] },
    { id: 'mu9', notion: 'multiplicateur', gen: () => {
      const c = tirer([.5, .75, .8]), a = tirer([4, 6]), b = tirer([1, 2]), k = 1 / (1 - c);
      return { enonce: r`Sans gouvernement ni commerce extérieur, la PMC vaut $${fr(c)}$. La même année, l'investissement augmente de $${fr(a)}$ milliards et les ménages, inquiets, réduisent leur consommation autonome de $${fr(b)}$ milliards. De combien la production varie-t-elle au total ?`,
        choix: [`Elle augmente de $${fr(k * (a - b))}$ milliards`, `Elle augmente de $${fr(k * a)}$ milliards`, `Elle augmente de $${fr(k * (a + b))}$ milliards`], bonne: 0,
        pourquoi: [r`La demande autonome varie de $${fr(a)} - ${fr(b)} = ${fr(a - b)}$, multipliée par $${fr(k)}$.`,
          r`Tu as oublié la baisse de la consommation autonome : elle passe par le même multiplicateur que l'investissement.`,
          r`La baisse de $c_0$ réduit la demande : il faut la retrancher, pas l'ajouter.`],
        correction: [[r`Variation de la demande autonome.`, r`${fr(a)} - ${fr(b)} = ${fr(a - b)}`], [r`Multiplicateur.`, r`\dfrac{1}{1 - ${fr(c)}} = ${fr(k)}`], [r`Variation de la production.`, r`${fr(k)} \times ${fr(a - b)} = ${fr(k * (a - b))}`]] };
    } },
    { id: 'mu10', notion: 'multiplicateur', enonce: r`Dans le modèle sans gouvernement ni commerce extérieur, la PMC vaut $0{,}5$. Quelle hausse de l'investissement faut-il pour que la production augmente de 10 ?`, choix: ['$5$', '$20$', '$10$'], bonne: 0,
      pourquoi: [r`$k = 2$, donc il faut $\Delta I = 10 / 2 = 5$.`, r`Tu as multiplié par le multiplicateur. On cherche le choc initial : il faut <b>diviser</b> la hausse voulue par $k$.`, r`Avec un multiplicateur de 2, une hausse de 10 de l'investissement ferait monter la production de 20.`],
      correction: [[r`Multiplicateur.`, r`k = \dfrac{1}{1 - 0{,}5} = 2`], [r`On veut $\Delta Y = 10$.`, r`2 \times \Delta I = 10`], [r`On divise par 2.`, r`\Delta I = 5`]] },
    { id: 'mu11', notion: 'multiplicateur', ouverte: true, enonce: r`Expliquez le processus du multiplicateur à la suite d'une baisse de l'investissement. Illustrez avec l'exemple du cours (baisse de 1,5 milliard, PMC de 0,6).`,
      modele: r`La baisse de l'investissement réduit la demande agrégée de 1,5 milliard : la droite AD se déplace vers le bas. Les entreprises réduisent la production et l'emploi, donc les revenus baissent de 1,5 milliard. Les ménages réduisent alors leur consommation de $0{,}6 \times 1{,}5 = 0{,}9$ milliard, ce qui provoque une nouvelle baisse de la production et des revenus, puis une nouvelle baisse de la consommation, et ainsi de suite. Ces baisses de plus en plus petites s'additionnent jusqu'au nouvel équilibre Z. Au total, la production baisse de $2{,}5 \times 1{,}5 = 3{,}75$ milliards, car le multiplicateur vaut $1/(1 - 0{,}6) = 2{,}5$.`,
      attendu: [r`La chaîne : baisse de $I$, baisse de AD, baisse de la production et du revenu, baisse supplémentaire de la consommation.`, r`Le rôle de la PMC : chaque tour vaut 0,6 fois le précédent.`, r`Le multiplicateur : $k = 1/(1 - 0{,}6) = 2{,}5$.`, r`Le résultat : baisse totale de <b>3,75</b> milliards, supérieure au choc initial.`] },
    { id: 'mu12', notion: 'multiplicateur', ouverte: true, enonce: r`Que mesure le multiplicateur, et sur quelles hypothèses repose le modèle du multiplicateur ?`,
      modele: r`Le multiplicateur mesure le rapport entre le changement total de production et le changement initial de demande agrégée : s'il est supérieur à 1, l'augmentation totale du PIB dépasse l'augmentation de dépense initiale. Cette amplification vient du flux circulaire de dépense, de revenu et de production. Le modèle suppose que la production s'ajuste à la demande : les entreprises produisent la quantité demandée sans changer leurs prix. Il suppose aussi des capacités de production inutilisées et des salaires fixes. Sans ces hypothèses, une partie de la hausse de dépense se traduirait par des hausses de prix, et le multiplicateur serait plus petit.`,
      attendu: [r`Le multiplicateur compare le changement <b>total</b> de production au changement <b>initial</b> de dépense.`, r`L'origine : le flux circulaire de dépense, revenu et production.`, r`Hypothèses : production qui s'ajuste à la demande, prix et salaires fixes.`, r`Hypothèse de capacités de production inutilisées.`] },

    /* ---------- Richesse des ménages ---------- */
    { id: 'ri1', notion: 'richesse', enonce: r`Un ménage possède une maison de 250, doit encore 150 sur son prêt immobilier et a 30 d'épargne. Le prix de sa maison baisse de 20 %. Sa richesse nette passe :`, choix: [r`de 130 à 80`, r`de 130 à 104`, r`de 430 à 380`], bonne: 0,
      pourquoi: [r`Avant : $250 - 150 + 30 = 130$. Après : $200 - 150 + 30 = 80$. La dette ne baisse pas avec le prix : la richesse nette perd près de 40 %.`,
        r`Tu as appliqué la baisse de 20 % à la richesse nette. Mais elle porte sur la maison (50), alors que la dette reste fixe.`,
        r`La richesse est actifs <b>moins</b> dettes : le prêt se retranche.`],
      correction: [[r`Richesse avant.`, r`250 - 150 + 30 = 130`], [r`La maison perd 20 %.`, r`250 \times 0{,}8 = 200`], [r`Richesse après.`, r`200 - 150 + 30 = 80`]] },
    { id: 'ri2', notion: 'richesse', enonce: r`Un ménage possède une maison qui vaut 300, doit encore 200 à sa banque et détient 50 de richesse financière. Sa valeur nette (sans compter ses salaires futurs) est de :`, choix: ['$150$', '$350$', '$550$'], bonne: 0,
      pourquoi: [r`Patrimoine immobilier : $300 - 200 = 100$. Plus la richesse financière : $100 + 50 = 150$.`, r`Tu as oublié de retrancher la dette : $300 + 50$.`, r`Tu as tout additionné. La dette se soustrait.`],
      correction: [[r`Patrimoine immobilier = valeur de la maison − dette.`, r`300 - 200 = 100`], [r`On ajoute la richesse financière.`, r`100 + 50 = 150`]] },
    { id: 'ri3', notion: 'richesse', enonce: r`Dans le modèle du multiplicateur, une hausse de l'épargne de précaution des ménages se représente par :`, choix: ['une baisse de $c_0$ : la courbe AD se déplace vers le bas', "une hausse de $I$ : la courbe AD se déplace vers le haut", 'un déplacement de la droite des 45°'], bonne: 0,
      pourquoi: [r`Épargner plus à revenu donné, c'est consommer moins : la consommation autonome diminue.`, r`Dans le modèle, l'investissement ne dépend pas de l'épargne des ménages. L'épargne supplémentaire est d'abord une dépense en moins.`, r`La droite des 45° est une simple condition ($Y = AD$) : elle ne bouge jamais.`] },
    { id: 'ri4', notion: 'richesse', enonce: r`Sans gouvernement ni commerce extérieur (PMC de 0,6), les ménages apprennent que leurs retraites futures seront plus faibles : leur richesse attendue passe sous leur richesse cible et ils réduisent leur consommation autonome de 2. L'investissement ne change pas. Au total, leur consommation baisse de :`, choix: ['$5$', '$2$', '$3$'], bonne: 0,
      pourquoi: [r`La production baisse de $2{,}5 \times 2 = 5$. Avec $I$ inchangé, $\Delta C = \Delta Y = -5$ : 2 de baisse autonome, plus 3 liés à la baisse du revenu.`,
        r`2 est la baisse initiale. Elle fait baisser les revenus, qui font baisser la consommation à leur tour.`,
        r`3 est seulement la baisse induite par la chute du revenu ($0{,}6 \times 5$). Il faut y ajouter la baisse autonome.`],
      correction: [[r`Baisse de la production.`, r`\Delta Y = \dfrac{-2}{1 - 0{,}6} = -5`], [r`$I$ ne bouge pas, donc toute la baisse est de la consommation.`, r`\Delta C = -2 + 0{,}6 \times (-5) = -5`]] },
    { id: 'ri5', notion: 'richesse', enonce: r`Selon le cours, quand les prix de l'immobilier baissent :`, choix: ["la richesse des ménages baisse et il devient plus difficile d'emprunter", "la richesse des ménages baisse mais il devient plus facile d'emprunter", 'la consommation augmente, car les logements coûtent moins cher'], bonne: 0,
      pourquoi: [r`Ce sont les deux canaux : la richesse (avoirs immobiliers) et les contraintes de crédit (la maison sert de garantie).`, r`Une maison qui vaut moins est une garantie plus faible : la contrainte de crédit se durcit.`, r`Le cours décrit l'effet inverse : les deux canaux poussent la consommation à la baisse.`] },
    { id: 'ri6', notion: 'richesse', enonce: r`Sur le graphique de la Grande Dépression, le passage de B à C correspond à :`, choix: ['une baisse de la consommation autonome, donc une baisse supplémentaire de AD', "la baisse initiale de l'investissement, qui fait descendre AD une première fois", 'un retour vers l\'équilibre de 1929, la demande repartant à la hausse'], bonne: 0,
      pourquoi: [r`Incertitude, pessimisme, crise bancaire et perturbation du crédit ont fait chuter la consommation autonome.`, r`La baisse de l'investissement est le passage de A à B.`, r`C est le point le plus bas (1933) : l'économie s'éloigne encore de A.`] },
    { id: 'ri7', notion: 'richesse', enonce: r`Les contraintes de crédit et le lissage de la consommation sont reflétés :`, choix: ['dans la pente de la courbe AD et la taille du multiplicateur', "dans l'ordonnée à l'origine de la courbe AD", 'dans la position de la droite des 45°'], bonne: 0,
      pourquoi: [r`Ils fixent la PMC : plus de ménages contraints, PMC plus forte, courbe plus pentue, multiplicateur plus grand.`, r`L'ordonnée à l'origine dépend de la consommation autonome et de l'investissement.`, r`La droite des 45° est fixe : elle ne dépend d'aucun comportement.`] },
    { id: 'ri8', notion: 'richesse', enonce: r`Sur le graphique du cours, le prix de la maison d'un ménage tombe sous le montant de son prêt restant. Que devient son patrimoine immobilier, et quelle conséquence le cours en tire-t-il ?`, choix: [r`Il devient négatif, et le ménage a plus de mal à emprunter : sa maison ne garantit plus son prêt`, r`Il devient nul : un patrimoine ne peut pas être négatif tant que le ménage rembourse`, r`Il reste égal à la valeur de la maison, car la dette n'en fait pas partie`], bonne: 0,
      pourquoi: [r`Patrimoine immobilier = valeur de la maison − dette. Si la dette dépasse la valeur, il est négatif. La valeur du collatéral baisse : le crédit devient plus difficile, la consommation recule.`,
        r`Rien n'empêche la différence d'être négative : c'est exactement le cas d'un ménage qui doit plus que ce que vaut sa maison.`,
        r`Le patrimoine immobilier est la valeur de la maison <b>moins</b> la dette contractée pour l'acheter.`] },
    { id: 'ri9', notion: 'richesse', ouverte: true, enonce: r`Définissez la richesse cible et l'épargne de précaution. Que se passe-t-il quand le revenu anticipé d'un ménage baisse ?`,
      modele: r`La richesse cible est le niveau de richesse qu'un ménage cherche à détenir, en fonction de ses objectifs économiques (ou préférences) et de ses attentes. L'épargne de précaution est une augmentation de l'épargne pour ramener la richesse à son niveau cible. Quand le revenu anticipé baisse, la richesse au sens large du ménage, qui inclut ses salaires futurs attendus, passe sous la cible. Le ménage épargne davantage et réduit sa consommation. Dans le modèle, la consommation autonome $c_0$ baisse et la courbe AD se déplace vers le bas.`,
      attendu: [r`La définition de la richesse cible.`, r`La définition de l'épargne de précaution : hausse de l'épargne pour <b>revenir à la cible</b>.`, r`Baisse du revenu anticipé : richesse sous la cible, donc baisse de la consommation.`, r`La traduction dans le modèle : baisse de $c_0$, AD vers le bas.`] },
    { id: 'ri10', notion: 'richesse', ouverte: true, enonce: r`Expliquez la Grande Dépression à l'aide du modèle du multiplicateur (points A, B et C du cours).`,
      modele: r`En A, en 1929, l'économie est à l'équilibre du marché des biens. L'investissement baisse : la courbe AD se déplace vers le bas et l'économie va en B, ce qui aurait donné une récession ordinaire. Mais la consommation autonome baisse à son tour : l'incertitude liée au krach boursier, le pessimisme, la crise bancaire et la perturbation du crédit poussent les ménages à épargner plus. La courbe AD descend une seconde fois et l'économie arrive en C, en 1933. Chaque baisse est amplifiée par le multiplicateur.`,
      attendu: [r`A : équilibre de 1929.`, r`B : baisse de l'<b>investissement</b>, donc de AD.`, r`C : baisse de la <b>consommation autonome</b>, baisse supplémentaire de AD.`, r`Les causes : incertitude (krach), pessimisme, crise bancaire et perturbation du crédit.`, r`L'amplification par le multiplicateur.`] },

    /* ---------- L'investissement ---------- */
    { id: 'in1', notion: 'investissement', enonce: r`Selon le cours, une entreprise choisit d'investir si :`, choix: [r`$\Pi > \rho \ge r$`, r`$\rho > r \ge \Pi$`, r`$r > \rho \ge \Pi$`], bonne: 0,
      pourquoi: [r`Le taux de profit net sur l'investissement est le plus élevé des trois.`, r`Quand le taux d'escompte des propriétaires domine, ils consomment le revenu supplémentaire (dividendes).`, r`Quand le taux d'intérêt domine, l'entreprise épargne ou rembourse des dettes.`] },
    { id: 'in2', notion: 'investissement', enonce: r`Si $r > \rho \ge \Pi$, l'entreprise utilise son revenu supplémentaire pour :`, choix: ["épargner ou rembourser des dettes", 'investir dans le pays ou à l\'étranger', 'verser des dividendes que les propriétaires consomment'], bonne: 0,
      pourquoi: [r`Le taux d'intérêt est le plus élevé : placer l'argent (ou éteindre une dette) rapporte le plus.`, r`Elle investirait si le taux de profit net $\Pi$ était le plus élevé.`, r`Les propriétaires consommeraient si leur taux d'escompte $\rho$ était le plus élevé.`] },
    { id: 'in3', notion: 'investissement', enonce: r`Toutes choses égales par ailleurs, quand le taux d'intérêt baisse de 4 % à 3 % :`, choix: ["l'investissement augmente : on se déplace le long de la fonction d'investissement", "toute la fonction d'investissement se déplace vers la droite", "l'investissement baisse, car les placements rapportent moins"], bonne: 0,
      pourquoi: [r`C'est le passage de C à E : davantage de projets ont un taux de profit supérieur au taux d'intérêt.`, r`Un déplacement de la courbe vient d'un changement des profits attendus (de C à D), pas du taux d'intérêt.`, r`Des placements moins rémunérateurs rendent au contraire l'investissement plus attirant.`] },
    { id: 'in4', notion: 'investissement', enonce: r`Le taux de profit espéré augmente, pour un taux d'intérêt constant. Sur le graphique de la fonction d'investissement agrégée :`, choix: ['la courbe se déplace vers la droite (de C à D)', 'on glisse le long de la courbe (de C à E)', 'rien ne change, seul le taux d\'intérêt compte'], bonne: 0,
      pourquoi: [r`À taux d'intérêt égal, les entreprises investissent davantage.`, r`Le passage de C à E décrit une baisse du taux d'intérêt.`, r`Le cours dit le contraire : en pratique, les autres facteurs sont plus importants que le taux d'intérêt.`] },
    { id: 'in5', notion: 'investissement', enonce: r`Selon le cours, en pratique, l'investissement :`, choix: ["n'est pas très sensible au taux d'intérêt, les autres facteurs sont plus importants", "est très sensible au taux d'intérêt, qui est son principal déterminant", "ne dépend que du taux d'escompte des propriétaires"], bonne: 0,
      pourquoi: [r`C'est la phrase de la diapositive : la fonction d'investissement est très pentue.`, r`Un taux plus bas favorise l'investissement, mais l'effet observé est limité.`, r`Le taux d'escompte est un des trois taux comparés ; les profits attendus et les conditions des entreprises comptent davantage.`] },
    { id: 'in6', notion: 'investissement', enonce: r`Dans un pays, le risque d'expropriation par l'État diminue au moment même où le taux d'intérêt monte. Sur le graphique de la fonction d'investissement agrégée (taux d'intérêt en vertical) :`, choix: [r`La droite se déplace vers la droite, et on remonte le long de la nouvelle droite : l'effet total sur l'investissement est ambigu`, r`On glisse seulement le long de la droite vers moins d'investissement, car seul le taux d'intérêt figure sur les axes`, r`La droite se déplace vers la gauche, car les deux changements réduisent l'investissement`], bonne: 0,
      pourquoi: [r`Le risque d'expropriation plus faible améliore les conditions des entreprises : la droite se déplace vers la droite. La hausse de $r$ fait glisser le long de la droite vers moins d'investissement. Les deux effets s'opposent.`,
        r`Ce qui n'est pas sur les axes (profits attendus, conditions des entreprises) <b>déplace</b> la droite au lieu d'être ignoré.`,
        r`Moins de risque d'expropriation <b>augmente</b> l'investissement : les deux changements ne vont pas dans le même sens.`] },
    { id: 'in7', notion: 'investissement', enonce: r`Sans gouvernement ni commerce extérieur (PMC de $0{,}75$), la hausse du taux d'intérêt fait baisser l'investissement de 2. Que se passe-t-il dans le diagramme du multiplicateur ?`, choix: [r`AD descend parallèlement et la production baisse de 8`, r`AD devient moins pentue et la production baisse de 8`, r`AD descend parallèlement et la production baisse de 2`], bonne: 0,
      pourquoi: [r`$I$ ne dépend pas de $Y$ : sa baisse est un déplacement parallèle de AD. Le multiplicateur $1/(1 - 0{,}75) = 4$ amplifie la baisse : $4 \times 2 = 8$.`,
        r`Le chiffre est juste, mais la pente de AD dépend de la PMC, pas du taux d'intérêt. Le taux agit sur $I$, une composante autonome.`,
        r`Le déplacement est juste, mais tu as oublié le multiplicateur : la baisse de l'investissement réduit des revenus, donc de la consommation.`],
      correction: [[r`Multiplicateur.`, r`k = \dfrac{1}{1 - 0{,}75} = 4`], [r`Baisse de la production.`, r`4 \times 2 = 8`]] },
    { id: 'in8', notion: 'investissement', enonce: r`Les propriétaires d'une entreprise ont un taux d'escompte de 4 %. Le taux d'intérêt est de 2 % et un projet offre un taux de profit net de 7 %. Selon le cours, ils :`, choix: ['investissent', 'consomment le revenu supplémentaire', 'épargnent ou remboursent des dettes'], bonne: 0,
      pourquoi: [r`$\Pi = 7\,\% > \rho = 4\,\% \ge r = 2\,\%$ : le projet rapporte plus que tout le reste.`, r`Ils consommeraient si leur taux d'escompte était le plus élevé des trois.`, r`Ils épargneraient si le taux d'intérêt était le plus élevé des trois.`] },
    { id: 'in11', notion: 'investissement', enonce: r`Sur la diapositive « Investissement : effets sur l'offre », lequel de ces changements le prof range-t-il du côté de la demande ?`, choix: ["Un changement du taux d'intérêt", "Une baisse du risque d'expropriation par l'État", "Un taux de profit espéré plus élevé, à taux d'intérêt constant"], bonne: 0,
      pourquoi: [r`La diapositive se termine par : changement du taux d'intérêt = effet côté demande.`, r`C'est une amélioration des conditions des entreprises : le prof la classe dans les effets sur l'offre.`, r`C'est le premier effet sur l'offre cité par le prof.`] },
    { id: 'in9', notion: 'investissement', ouverte: true, enonce: r`Définissez la fonction d'investissement agrégée. Distinguez l'effet d'une baisse du taux d'intérêt et celui d'une hausse des profits attendus.`,
      modele: r`La fonction d'investissement agrégée est une équation qui montre comment les dépenses d'investissement de l'économie entière dépendent d'autres variables : le taux d'intérêt et les anticipations de profit. Une baisse du taux d'intérêt augmente l'investissement : on se déplace le long de la courbe (de C à E). Une hausse des profits attendus déplace toute la courbe vers la droite : l'investissement augmente à taux d'intérêt inchangé (de C à D). En pratique, l'investissement n'est pas très sensible au taux d'intérêt, et ce sont les autres facteurs qui sont plus importants.`,
      attendu: [r`La définition : l'investissement de l'économie entière en fonction du taux d'intérêt et des anticipations de profit.`, r`Taux d'intérêt : mouvement <b>le long</b> de la courbe.`, r`Profits attendus : <b>déplacement</b> de la courbe.`, r`L'investissement est peu sensible au taux d'intérêt en pratique.`] },
    { id: 'in10', notion: 'investissement', ouverte: true, enonce: r`Comment une entreprise décide-t-elle de l'allocation de ses profits ? Précisez les trois taux comparés et les trois décisions possibles.`,
      modele: r`La décision dépend de trois taux : le taux d'escompte des propriétaires ($\rho$), le taux d'intérêt des actifs ($r$) et le taux de profit net sur l'investissement ($\Pi$). Si $\rho > r \ge \Pi$, les propriétaires consomment le revenu supplémentaire, versé en dividendes. Si $r > \rho \ge \Pi$, l'entreprise épargne ou rembourse des dettes. Si $\Pi > \rho \ge r$, elle investit, dans le pays ou à l'étranger. Un taux d'intérêt plus bas favorise donc l'investissement.`,
      attendu: [r`Les trois taux : $\rho$, $r$, $\Pi$, correctement nommés.`, r`Consommer (dividendes) si $\rho$ est le plus élevé.`, r`Épargner ou rembourser des dettes si $r$ est le plus élevé.`, r`Investir si $\Pi$ est le plus élevé.`] },

    /* ---------- AD avec gouvernement et étranger ---------- */
    { id: 'et1', notion: 'etat', enonce: r`Un pays exporte 300 et importe $0{,}2\,Y$. Que valent ses exportations nettes $NX$ pour $Y = 1\,000$, puis pour $Y = 1\,100$ ?`, choix: [r`100, puis 80`, r`100, puis 100`, r`500, puis 520`], bonne: 0,
      pourquoi: [r`$NX = 300 - 0{,}2 \times 1\,000 = 100$, puis $300 - 220 = 80$. Les importations montent avec le revenu, les exportations non.`,
        r`Les exportations sont exogènes, mais pas les importations : elles augmentent de $0{,}2 \times 100 = 20$.`,
        r`Tu as additionné exportations et importations. $NX$ est la différence.`],
      correction: [[r`Pour $Y = 1\,000$.`, r`NX = 300 - 200 = 100`], [r`Pour $Y = 1\,100$.`, r`NX = 300 - 220 = 80`]] },
    { id: 'et2', notion: 'etat', enonce: r`Avec $t = 0{,}2$ et $m = 0{,}1$, la récession fait baisser la production de 100. Sans aucune décision du gouvernement, que deviennent ses recettes fiscales et les importations ?`, choix: [r`Les recettes baissent de 20 et les importations de 10`, r`Les recettes baissent de 20, les importations ne bougent pas car elles dépendent du reste du monde`, r`Rien ne bouge : $G$ et $X$ sont exogènes`], bonne: 0,
      pourquoi: [r`$T = tY$ et les importations valent $mY$ : les deux suivent le revenu, $0{,}2 \times 100$ et $0{,}1 \times 100$.`,
        r`Ce sont les <b>exportations</b> qui dépendent du reste du monde. Les importations dépendent du revenu domestique.`,
        r`$G$ et $X$ sont exogènes, mais les recettes ($tY$) et les importations ($mY$) dépendent de $Y$.`] },
    { id: 'et3', notion: 'etat', enonce: r`Avec $c_1 = 0{,}6$ et $t = 0{,}2$ (sans importations), le revenu avant impôt d'un ménage augmente de 100. Comment se répartissent ces 100 ?`, choix: [r`20 d'impôts, 48 de consommation, 32 d'épargne`, r`20 d'impôts, 60 de consommation, 20 d'épargne`, r`20 d'impôts, 40 de consommation, 40 d'épargne`], bonne: 0,
      pourquoi: [r`Revenu disponible : 80. La PMC s'applique à ces 80 : $0{,}6 \times 80 = 48$ consommés, 32 épargnés.`,
        r`Tu as appliqué la PMC au revenu avant impôt. Le ménage ne consomme qu'à partir de son revenu disponible.`,
        r`Tu as retranché l'impôt de la consommation ($60 - 20$). L'impôt réduit le revenu disponible, dont 60 % seulement est consommé.`],
      correction: [[r`Revenu disponible.`, r`(1 - 0{,}2) \times 100 = 80`], [r`Consommation.`, r`0{,}6 \times 80 = 48`], [r`Épargne.`, r`80 - 48 = 32`]] },
    { id: 'et4', notion: 'etat', enonce: r`Avec $c_1 = 0{,}8$ et $t = 0{,}25$, le revenu (avant impôt) augmente de 100. La consommation augmente de :`, choix: ['$60$', '$80$', '$75$'], bonne: 0,
      pourquoi: [r`Revenu disponible en plus : $0{,}75 \times 100 = 75$. Consommation : $0{,}8 \times 75 = 60$.`, r`Tu as appliqué la PMC au revenu avant impôt. Elle porte sur le revenu <b>disponible</b>.`, r`75 est la hausse du revenu disponible. Il faut encore appliquer la PMC de 0,8.`],
      correction: [[r`Hausse du revenu disponible.`, r`(1 - 0{,}25) \times 100 = 75`], [r`Hausse de la consommation.`, r`0{,}8 \times 75 = 60`]] },
    { id: 'et5', notion: 'etat', enonce: r`La propension marginale à importer est :`, choix: ['la fraction de chaque unité supplémentaire de revenu dépensée sur les importations', 'la part des importations dans le PIB', 'la fraction des exportations qui revient sous forme d\'importations'], bonne: 0,
      pourquoi: [r`C'est la définition du cours. Avec $m = 0{,}1$, 100 de revenu en plus donnent 10 d'importations en plus.`, r`C'est une proportion moyenne. « Marginale » renvoie au revenu <b>supplémentaire</b>.`, r`Les exportations sont exogènes dans le modèle ; les importations dépendent du revenu domestique.`] },
    { id: 'et6', notion: 'etat', enonce: r`Avec $m = 0{,}1$, la PMC passe de $0{,}8$ à $0{,}75$ et, la même année, le taux d'imposition passe de $0{,}25$ à $0{,}2$. Le multiplicateur $k = \dfrac{1}{1 - c_1(1 - t) + m}$ :`, choix: [r`reste égal à 2 : les deux changements se compensent`, r`baisse, car les ménages épargnent une plus grande part de leur revenu`, r`augmente, car la baisse d'impôt l'emporte`], bonne: 0,
      pourquoi: [r`Avant : $0{,}8 \times 0{,}75 = 0{,}6$. Après : $0{,}75 \times 0{,}8 = 0{,}6$. La part de chaque euro qui revient en consommation ne change pas : $k = 1/(1 - 0{,}6 + 0{,}1) = 2$.`,
        r`La fuite par l'épargne augmente, mais la fuite par l'impôt diminue d'autant.`,
        r`La baisse d'impôt augmente bien le revenu disponible, mais la baisse de la PMC l'annule exactement.`],
      correction: [[r`Avant.`, r`0{,}8 \times (1 - 0{,}25) = 0{,}6`], [r`Après.`, r`0{,}75 \times (1 - 0{,}2) = 0{,}6`], [r`Multiplicateur, dans les deux cas.`, r`k = \dfrac{1}{1 - 0{,}6 + 0{,}1} = 2`]] },
    { id: 'et7', notion: 'etat', enonce: r`Avec $c_1 = 0{,}8$, $t = 0{,}25$ et $m = 0{,}1$, le multiplicateur $k = \dfrac{1}{1 - c_1(1 - t) + m}$ vaut :`, choix: ['$2$', '$5$', '$2{,}5$'], bonne: 0,
      pourquoi: [r`$0{,}8 \times 0{,}75 = 0{,}6$, puis $1 - 0{,}6 + 0{,}1 = 0{,}5$ et $1/0{,}5 = 2$.`, r`5 est le multiplicateur sans impôts ni importations, $1/(1 - 0{,}8)$.`, r`Tu as oublié les importations : $1/(1 - 0{,}6) = 2{,}5$.`],
      correction: [[r`PMC appliquée au revenu disponible.`, r`0{,}8 \times 0{,}75 = 0{,}6`], [r`Dénominateur.`, r`1 - 0{,}6 + 0{,}1 = 0{,}5`], [r`Multiplicateur.`, r`k = \dfrac{1}{0{,}5} = 2`]] },
    { id: 'et8', notion: 'etat', enonce: r`Toutes choses égales par ailleurs, quand le taux d'imposition $t$ augmente :`, choix: ['le multiplicateur diminue et la courbe AD devient moins pentue', 'le multiplicateur augmente, car le gouvernement a plus de recettes', 'la courbe AD se déplace parallèlement vers le bas, sans changer de pente'], bonne: 0,
      pourquoi: [r`Une plus grande part de chaque euro de revenu part en impôts : moins de dépense à chaque tour.`, r`Dans le modèle, $G$ est exogène : plus de recettes n'entraîne pas plus de dépenses. L'impôt est une fuite.`, r`Avec un impôt proportionnel au revenu, c'est la <b>pente</b> $c_1(1 - t) - m$ qui change.`] },
    { id: 'et9', notion: 'etat', enonce: r`Avec $c_1 = 0{,}8$, $t = 0{,}25$ et $m = 0{,}1$, les exportations augmentent de 5. Sans aucune décision du gouvernement, son solde budgétaire $T - G$ :`, choix: [r`s'améliore de 2,5`, r`ne change pas, car ni $G$ ni $t$ ne bougent`, r`s'améliore de 1,25`], bonne: 0,
      pourquoi: [r`$k = 1/(1 - 0{,}6 + 0{,}1) = 2$ : la production augmente de 10, les recettes de $0{,}25 \times 10 = 2{,}5$.`,
        r`Le taux ne bouge pas, mais la base taxée, $Y$, augmente : les recettes $tY$ montent.`,
        r`$0{,}25 \times 5$ : tu as appliqué l'impôt au seul choc initial, pas à toute la hausse de la production.`],
      correction: [[r`Multiplicateur.`, r`k = \dfrac{1}{1 - 0{,}8 \times 0{,}75 + 0{,}1} = 2`], [r`Hausse de la production.`, r`2 \times 5 = 10`], [r`Hausse des recettes.`, r`0{,}25 \times 10 = 2{,}5`]] },
    { id: 'et10', notion: 'etat', enonce: r`Avec $c_1 = 0{,}75$, $t = 0{,}2$ et $m = 0{,}1$, les dépenses du gouvernement augmentent de 3 milliards. Dans le modèle, la production augmente de :`, choix: ['$6$ milliards', '$12$ milliards', '$3$ milliards'], bonne: 0,
      pourquoi: [r`$k = \dfrac{1}{1 - 0{,}6 + 0{,}1} = 2$, donc $\Delta Y = 2 \times 3 = 6$.`, r`12 correspond au multiplicateur sans fuites ($1/(1 - 0{,}75) = 4$). Les impôts et les importations le réduisent à 2.`, r`3 est seulement l'effet direct de la hausse de $G$. Le multiplicateur ajoute les tours suivants.`],
      correction: [[r`PMC appliquée au revenu disponible.`, r`0{,}75 \times 0{,}8 = 0{,}6`], [r`Multiplicateur.`, r`k = \dfrac{1}{1 - 0{,}6 + 0{,}1} = \dfrac{1}{0{,}5} = 2`], [r`Variation de la production.`, r`\Delta Y = 2 \times 3 = 6`]] },
    { id: 'et11', notion: 'etat', gen: () => {
      const [c, t] = tirer([[.75, .2], [.8, .25]]), g = tirer([10, 20, 30]), k = 2, dy = k * g;
      return { enonce: r`Avec $c_1 = ${fr(c)}$, $t = ${fr(t)}$ et $m = 0{,}1$ (multiplicateur de 2), le gouvernement augmente ses dépenses de $${fr(g)}$ milliards. Une fois le multiplicateur passé, de combien son déficit a-t-il augmenté ?`,
        choix: [`$${fr(g - t * dy)}$ milliards`, `$${fr(g)}$ milliards`, `$${fr(g * (1 - t))}$ milliards`], bonne: 0,
        pourquoi: [r`La production augmente de $${fr(dy)}$, donc les recettes de $${fr(t)} \times ${fr(dy)} = ${fr(t * dy)}$. Le déficit augmente de $${fr(g)} - ${fr(t * dy)} = ${fr(g - t * dy)}$.`,
          r`Tu as oublié que la hausse de la production fait rentrer des impôts : une partie de la dépense se finance toute seule.`,
          r`Tu as appliqué l'impôt à la dépense initiale seulement. Les recettes montent avec toute la hausse de la production, $${fr(dy)}$.`],
        correction: [[r`Hausse de la production.`, r`\Delta Y = 2 \times ${fr(g)} = ${fr(dy)}`], [r`Hausse des recettes.`, r`\Delta T = ${fr(t)} \times ${fr(dy)} = ${fr(t * dy)}`], [r`Hausse du déficit.`, r`${fr(g)} - ${fr(t * dy)} = ${fr(g - t * dy)}`]] };
    } },
    { id: 'et12', notion: 'etat', ouverte: true, enonce: r`Pourquoi les impôts et les importations réduisent-ils la taille du multiplicateur ?`,
      modele: r`Le multiplicateur repose sur le flux circulaire : une dépense crée un revenu, dont une partie est redépensée. Les impôts et les importations sont, comme l'épargne, des fuites de ce flux circulaire du revenu. Une part du revenu des ménages va directement au gouvernement sous forme d'impôts, et une autre sert à acheter des biens à l'étranger. À chaque tour, moins de revenu revient en dépense sur les produits du pays. Le multiplicateur est donc plus faible, et la courbe AD est moins pentue : sa pente est $c_1(1 - t) - m$.`,
      attendu: [r`Le mot <b>fuites</b> du flux circulaire du revenu (épargne, taxes, importations).`, r`Les impôts : une part du revenu va au gouvernement.`, r`Les importations : une part de la dépense va à l'étranger.`, r`Conséquence : moins de dépense à chaque tour, multiplicateur plus faible, courbe AD moins pentue.`] },
    { id: 'et13', notion: 'etat', ouverte: true, enonce: r`Écrivez la demande agrégée d'une économie avec gouvernement et commerce extérieur, et précisez comment le gouvernement s'y intègre.`,
      modele: r`La demande agrégée s'écrit $AD = C + I + G + NX$, soit $AD = c_0 + c_1(1 - t)Y + I + G + X - mY$. Le gouvernement s'y intègre de trois façons. Ses dépenses $G$ sont exogènes et déplacent la courbe vers le haut. La consommation dépend du revenu disponible $(1 - t)Y$, après impôt. L'investissement dépend du taux d'intérêt et du taux de profit après impôt. Les exportations nettes sont les exportations, exogènes, moins les importations, qui dépendent du revenu domestique.`,
      attendu: [r`$AD = C + I + G + NX$ (ou l'équation détaillée).`, r`$G$ : exogène, déplace la courbe vers le haut.`, r`Consommation : revenu disponible $(1 - t)Y$.`, r`Investissement : taux d'intérêt et taux de profit après impôt.`, r`$NX$ : exportations exogènes moins importations liées au revenu.`] },

    /* ---------- Stabiliser l'économie ---------- */
    { id: 'st1', notion: 'stabilisation', enonce: r`La PMC vaut $0{,}8$ et le taux d'imposition $0{,}25$. La récession fait baisser le revenu avant impôt de 100. De combien la consommation baisse-t-elle, et de combien aurait-elle baissé sans impôt proportionnel ?`, choix: [r`60, au lieu de 80 sans impôt`, r`80 dans les deux cas : l'impôt ne change pas la PMC`, r`75, au lieu de 100 sans impôt`], bonne: 0,
      pourquoi: [r`Le revenu disponible ne baisse que de 75 (l'impôt prélevé baisse de 25) : $0{,}8 \times 75 = 60$. Sans impôt : $0{,}8 \times 100 = 80$. C'est un stabilisateur automatique.`,
        r`La PMC est la même, mais elle s'applique au revenu <b>disponible</b>, qui baisse moins que le revenu avant impôt.`,
        r`75 est la baisse du revenu disponible. Les ménages n'en réduisent leur consommation que de 80 %.`],
      correction: [[r`Baisse du revenu disponible.`, r`(1 - 0{,}25) \times 100 = 75`], [r`Baisse de la consommation.`, r`0{,}8 \times 75 = 60`]] },
    { id: 'st2', notion: 'stabilisation', enonce: r`Sans gouvernement ni commerce extérieur ($c_1 = 0{,}8$, $I$ fixe), tous les ménages décident d'épargner 10 de plus : $c_0$ baisse de 10. À l'arrivée, l'épargne totale des ménages :`, choix: [r`n'a pas augmenté : le revenu a baissé de 50, et l'épargne reste égale à l'investissement`, r`a augmenté de 10, comme les ménages le voulaient : chacun a mis 10 de côté`, r`a augmenté de 10, mais le revenu a baissé de 50 : les deux effets s'ajoutent`], bonne: 0,
      pourquoi: [r`$Y$ baisse de $10 / 0{,}2 = 50$. À l'équilibre, $S = Y - C = I$, et $I$ n'a pas changé. La baisse du revenu a fait baisser l'épargne d'autant : c'est le paradoxe de l'épargne.`,
        r`C'est vrai pour un ménage seul (erreur de composition). Pour tous à la fois, la baisse des dépenses réduit les revenus.`,
        r`La baisse du revenu de 50 est juste, mais elle réduit l'épargne de $0{,}2 \times 50 = 10$ : la hausse voulue est annulée.`],
      correction: [[r`Baisse de la production.`, r`\Delta Y = \dfrac{-10}{1 - 0{,}8} = -50`], [r`Épargne voulue en plus, moins l'épargne perdue avec le revenu.`, r`10 - 0{,}2 \times 50 = 0`]] },
    { id: 'st3', notion: 'stabilisation', enonce: r`Lequel de ces raisonnements est une erreur de composition ?`, choix: [r`« Un ménage qui épargne plus en récession s'en sort mieux ; si tous les ménages épargnent plus, le pays s'en sortira mieux. »`, r`« Le secteur public a grossi au moment où les fluctuations diminuaient : c'est donc lui qui les a réduites. »`, r`« Le déficit a baissé cette année : la dette a donc baissé. »`], bonne: 0,
      pourquoi: [r`On étend à toute l'économie ce qui est vrai pour un ménage. Or les dépenses des uns sont les revenus des autres : c'est le paradoxe de l'épargne.`,
        r`C'est une confusion entre corrélation et causalité, pas une erreur de composition.`,
        r`C'est une confusion entre un flux (le déficit) et un stock (la dette).`] },
    { id: 'st4', notion: 'stabilisation', enonce: r`Après une chute de la confiance, la production baisse. Laquelle de ces réactions est un stimulus fiscal au sens du cours ?`, choix: [r`Le gouvernement vote une baisse du taux d'imposition`, r`Les allocations chômage versées augmentent avec le nombre de chômeurs`, r`La banque centrale baisse son taux d'intérêt`], bonne: 0,
      pourquoi: [r`Un stimulus fiscal est une décision du gouvernement : baisser les impôts ou augmenter $G$ pour contrebalancer la baisse de AD du secteur privé.`,
        r`C'est un stabilisateur <b>automatique</b> : il agit sans nouvelle décision du gouvernement (il creuse aussi le déficit en récession, mais de lui-même).`,
        r`C'est de la politique monétaire, pas de la politique fiscale (budgétaire).`] },
    { id: 'st5', notion: 'stabilisation', enonce: r`Le multiplicateur vaut 2. La consommation autonome baisse de 3 milliards et le gouvernement réagit en augmentant ses dépenses de 2 milliards. Au total, la production :`, choix: [r`baisse de 2 milliards`, r`baisse de 1 milliard`, r`augmente de 1 milliard`], bonne: 0,
      pourquoi: [r`La demande autonome varie de $-3 + 2 = -1$, multipliée par 2 : $-2$. Le stimulus est trop petit pour tout compenser.`,
        r`Tu as oublié le multiplicateur : il amplifie la baisse nette de la demande autonome.`,
        r`Tu as appliqué le multiplicateur à $G$ seulement. La baisse de $c_0$ passe par le même multiplicateur.`],
      correction: [[r`Variation de la demande autonome.`, r`-3 + 2 = -1`], [r`Variation de la production.`, r`2 \times (-1) = -2`]] },
    { id: 'st6', notion: 'stabilisation', enonce: r`Dans le modèle du multiplicateur, une politique d'austérité (baisse de $G$) menée pendant une récession :`, choix: ['renforce la récession en réduisant encore la demande agrégée', "n'a pas d'effet sur la production, car $G$ est exogène", 'relance la production en réduisant le déficit'], bonne: 0,
      pourquoi: [r`La courbe AD descend une deuxième fois (de B vers C) et le multiplicateur amplifie la baisse.`, r`Exogène veut dire que $G$ ne dépend pas de $Y$. Mais $Y$ dépend bien de $G$.`, r`Dans le modèle, moins de dépense publique, c'est moins de demande : la production recule.`] },
    { id: 'st7', notion: 'stabilisation', enonce: r`Selon le cours, pourquoi le secteur privé échoue-t-il à fournir une assurance chômage ?`, choix: ['À cause des risques corrélés, des actions cachées et des attributs cachés', 'Parce que les chômeurs sont trop peu nombreux pour former un marché', "Parce que les allocations réduisent le multiplicateur"], bonne: 0,
      pourquoi: [r`Tout le monde perd son emploi en même temps, l'assureur ne connaît ni l'effort des assurés ni leur risque réel.`, r`Le problème est inverse : en récession, les demandes d'indemnisation explosent toutes ensemble.`, r`Cela explique leur rôle stabilisateur, pas l'échec des assureurs privés.`] },
    { id: 'st8', notion: 'stabilisation', enonce: r`Dans le tableau du cours, lequel de ces mécanismes est un mécanisme d'amplification (feedback positif) ?`, choix: ['Les contraintes de crédit, qui limitent le lissage de la consommation', 'Les stabilisateurs automatiques, qui font varier impôts et allocations avec le revenu', 'Le lissage de la consommation, qui répartit un choc de revenu dans le temps'], bonne: 0,
      pourquoi: [r`Un ménage contraint réduit sa consommation quand son revenu baisse : le choc se propage et grossit.`, r`Ils atténuent les chocs : c'est un feedback négatif, du côté du gouvernement.`, r`Lisser sa consommation, c'est ne pas répercuter le choc : mécanisme d'atténuation.`] },
    { id: 'st9', notion: 'stabilisation', enonce: r`Pourquoi une taxation proportionnelle au revenu stabilise-t-elle l'économie ?`, choix: ['Elle réduit le multiplicateur : les chocs de demande sont moins amplifiés', 'Elle augmente le multiplicateur : les dépenses publiques sont plus efficaces', 'Elle rend les dépenses du gouvernement dépendantes du revenu'], bonne: 0,
      pourquoi: [r`Quand les revenus baissent, les impôts baissent aussi : le revenu disponible chute moins. C'est un stabilisateur automatique.`, r`L'impôt est une fuite du flux circulaire : il réduit le multiplicateur.`, r`Dans le modèle, $G$ reste exogène. Ce sont les recettes qui suivent le revenu.`] },
    { id: 'st10', notion: 'stabilisation', enonce: r`Sur le graphique du stimulus fiscal, l'économie passe de A à B, puis de B à C. Le passage de B à C représente :`, choix: ['une hausse de $G$ qui fait remonter la courbe AD', 'une baisse de la consommation autonome', 'une hausse du taux d\'imposition'], bonne: 0,
      pourquoi: [r`Le gouvernement augmente ses dépenses de $G$ à $G'$ pour contrebalancer la baisse de demande privée.`, r`La baisse de la consommation autonome est le passage de A à B.`, r`Une hausse d'impôts est une mesure d'austérité : elle ferait baisser la demande.`] },
    { id: 'st11', notion: 'stabilisation', ouverte: true, enonce: r`Expliquez le paradoxe de l'épargne et l'erreur de composition.`,
      modele: r`Dans une récession, un ménage inquiet pour sa richesse réduit ses dépenses et épargne plus : pour lui seul, c'est raisonnable. Mais pour l'économie dans son ensemble, dépenses et revenus vont de pair : la dépense des uns est le revenu des autres. Si tous les ménages épargnent plus en même temps, la consommation autonome baisse, la demande agrégée recule et, par le multiplicateur, le revenu agrégé baisse. C'est le paradoxe de l'épargne : la tentative agrégée d'augmenter l'épargne entraîne une baisse du revenu agrégé. Il illustre l'erreur de composition : ce qui est vrai pour une partie de l'économie ne l'est pas pour l'économie dans son ensemble.`,
      attendu: [r`Le comportement individuel : épargner plus en récession.`, r`À l'échelle agrégée : dépenses et revenus vont de pair.`, r`Le paradoxe : la tentative agrégée d'épargner plus fait <b>baisser le revenu agrégé</b>.`, r`L'erreur de composition : vrai pour une partie, faux pour l'ensemble.`] },
    { id: 'st12', notion: 'stabilisation', ouverte: true, enonce: r`Une chute de la confiance des consommateurs plonge l'économie en récession. Comparez, avec le modèle du multiplicateur, l'effet d'un stimulus fiscal et celui d'une politique d'austérité.`,
      modele: r`La chute de confiance réduit la consommation autonome : la courbe AD se déplace vers le bas et l'économie passe de A à B, avec une production plus faible. Avec un stimulus fiscal, le gouvernement réduit les impôts ou augmente ses dépenses $G$ : la courbe AD remonte et, via le multiplicateur, la production augmente de plus que $G$. Avec une politique d'austérité, le gouvernement réduit $G$ pour améliorer son budget : la courbe AD descend encore et la récession est renforcée. Le stimulus crée cependant un déficit, qu'il faudra inverser après la récession pour éviter que la dette augmente.`,
      attendu: [r`Le choc : baisse de $c_0$, AD vers le bas (de A à B).`, r`Stimulus : baisse d'impôts ou hausse de $G$, AD remonte, effet amplifié par le multiplicateur.`, r`Austérité : baisse de $G$ (ou hausse d'impôts), <b>réduction supplémentaire</b> de AD, récession renforcée.`, r`Le coût du stimulus : déficit, à inverser ensuite.`] },
    { id: 'st13', notion: 'stabilisation', ouverte: true, enonce: r`Qu'est-ce qu'un stabilisateur automatique ? Donnez deux exemples et expliquez comment ils agissent en récession.`,
      modele: r`Un stabilisateur automatique agit automatiquement à l'encontre de l'expansion ou de la contraction de l'économie, sans décision nouvelle du gouvernement. Les deux exemples du cours sont les allocations chômage et la taxation proportionnelle. En récession, les allocations versées augmentent et aident les ménages à lisser leur consommation. Les impôts prélevés baissent avec les revenus : le revenu disponible chute moins que la production. La taxation proportionnelle réduit aussi le multiplicateur, donc l'amplification des chocs.`,
      attendu: [r`La définition : action <b>automatique</b> contre l'expansion ou la contraction.`, r`Deux exemples : allocations chômage, taxation proportionnelle.`, r`Allocations : lissage de la consommation des ménages.`, r`Impôt proportionnel : multiplicateur plus faible, chocs moins amplifiés.`] },

    /* ---------- Déficit et dette ---------- */
    { id: 'de1', notion: 'dette', enonce: r`Un gouvernement a une dette de 200. Cette année : recettes $T = 90$, dépenses $G = 100$, et 5 d'intérêts versés sur la dette. Quel est son déficit primaire, et que vaut sa dette en fin d'année ?`, choix: [r`Déficit primaire de 10 ; dette de 215`, r`Déficit primaire de 15 ; dette de 215`, r`Déficit primaire de 10 ; dette de 210`], bonne: 0,
      pourquoi: [r`Déficit primaire : $G - T = 10$, sans les intérêts. Mais l'État doit emprunter aussi pour payer les intérêts : la dette augmente de 15.`,
        r`« Primaire » veut dire sans les intérêts de la dette : 10, pas 15.`,
        r`Le déficit primaire est juste, mais les intérêts aussi doivent être financés par de nouvelles obligations.`],
      correction: [[r`Déficit primaire.`, r`G - T = 100 - 90 = 10`], [r`Besoin d'emprunt total.`, r`10 + 5 = 15`], [r`Dette en fin d'année.`, r`200 + 15 = 215`]] },
    { id: 'de2', notion: 'dette', enonce: r`Le déficit primaire est :`, choix: ['$G - T$, sans compter les intérêts de la dette', '$T - G$, intérêts de la dette compris', 'le stock total de dette du gouvernement'], bonne: 0,
      pourquoi: [r`C'est l'écart entre dépenses et recettes, hors paiement des intérêts.`, r`$T - G$ est l'équilibre budgétaire (positif en cas de surplus). Et « primaire » exclut les intérêts.`, r`Le déficit est un flux annuel. La dette est un stock.`] },
    { id: 'de3', notion: 'dette', enonce: r`Un gouvernement avait un déficit de 60 l'an dernier. Cette année, grâce à la reprise, son déficit tombe à 20. Au cours de cette année, sa dette :`, choix: [r`augmente encore, de 20`, r`baisse de 40, grâce à l'amélioration du solde`, r`augmente de 80`], bonne: 0,
      pourquoi: [r`La dette est un stock : chaque année de déficit l'augmente. Elle monte seulement moins vite (20 au lieu de 60).`,
        r`Réduire le déficit ne réduit pas la dette. Il faudrait un <b>surplus</b> pour qu'elle baisse.`,
        r`80 est la hausse cumulée sur les deux années. Cette année, seul le déficit de 20 s'ajoute.`] },
    { id: 'de4', notion: 'dette', enonce: r`La dette d'un pays vaut 80 % de son PIB, et son PIB nominal augmente de 5 % par an. Quel déficit annuel (en % du PIB de départ) maintient le ratio dette-PIB constant ?`, choix: [r`4 % du PIB`, r`5 % du PIB`, r`0 : seul un budget à l'équilibre maintient le ratio`], bonne: 0,
      pourquoi: [r`Pour que le ratio reste à 80 %, la dette doit croître de 5 %, comme le PIB : $0{,}05 \times 80 = 4$ points de PIB. Vérification : $84 / 105 = 80\,\%$.`,
        r`Tu as confondu le taux de croissance de la dette (5 %) et le déficit en points de PIB. Avec 5 : $85 / 105 \approx 81\,\%$, le ratio monte.`,
        r`Sans déficit, la dette resterait à 80 pendant que le PIB passe à 105 : le ratio <b>baisserait</b> à environ 76 %.`],
      correction: [[r`Avec un PIB de 100, la dette vaut 80. Le PIB passe à 105.`, r`100 \times 1{,}05 = 105`], [r`Dette qui garde un ratio de 80 %.`, r`0{,}8 \times 105 = 84`], [r`Déficit permis.`, r`84 - 80 = 4`]] },
    { id: 'de5', notion: 'dette', enonce: r`Trois pays partent d'une dette de 50 % du PIB. Dans lequel le ratio dette-PIB baisse-t-il cette année, alors même que la dette augmente ?`, choix: [r`Déficit de 2 % du PIB, PIB nominal en hausse de 6 %`, r`Déficit de 4 % du PIB, PIB nominal en hausse de 6 %`, r`Déficit de 1 % du PIB, PIB nominal en hausse de 1 %`], bonne: 0,
      pourquoi: [r`$52 / 106 \approx 49\,\%$ : la dette augmente de 4 %, moins vite que le PIB (6 %).`,
        r`$54 / 106 \approx 51\,\%$ : la dette augmente de 8 %, plus vite que le PIB. Une forte croissance ne suffit pas toujours.`,
        r`$51 / 101 \approx 50{,}5\,\%$ : la dette augmente de 2 %, le PIB de 1 % seulement.`],
      correction: [[r`Avec un PIB de départ de 100 et une dette de 50, cas 1.`, r`\dfrac{52}{106} \approx 49\,\%`], [r`Cas 2.`, r`\dfrac{54}{106} \approx 51\,\%`], [r`Cas 3.`, r`\dfrac{51}{101} \approx 50{,}5\,\%`]] },
    { id: 'de6', notion: 'dette', enonce: r`Un État a une dette de 100 (fixée en euros) et un PIB nominal de 100. Cette année, le budget est à l'équilibre, la production réelle ne change pas et les prix augmentent de 10 %. Le ratio dette-PIB :`, choix: [r`baisse à environ 91 %`, r`reste à 100 %, car la production réelle n'a pas changé`, r`monte à 110 %, car la dette suit les prix`], bonne: 0,
      pourquoi: [r`Le PIB nominal passe à 110, la dette reste à 100 euros : $100/110 \approx 91\,\%$. L'inflation réduit la valeur réelle de la dette.`,
        r`Le ratio rapporte la dette au PIB <b>nominal</b>, qui augmente avec les prix même si la production réelle ne bouge pas.`,
        r`La dette est fixée en euros : elle ne monte pas avec les prix. C'est justement pour cela que l'inflation allège l'endettement.`],
      correction: [[r`PIB nominal.`, r`100 \times 1{,}1 = 110`], [r`Ratio.`, r`\dfrac{100}{110} \approx 91\,\%`]] },
    { id: 'de7', notion: 'dette', enonce: r`Une crise de la dette est :`, choix: ["une situation où les obligations de l'État peuvent être considérées comme risquées (risque de défaut)", 'le fait que la dette dépasse 100 % du PIB, seuil où elle devient insoutenable', 'une année où le gouvernement est en déficit primaire et doit emprunter pour payer'], bonne: 0,
      pourquoi: [r`Les prêteurs doutent d'être remboursés : ils exigent des taux plus élevés ou cessent de prêter.`, r`Le cours précise qu'aucune règle ne fixe de seuil à partir duquel la dette devient problématique.`, r`Un déficit est courant, surtout en récession. Il ne suffit pas à déclencher une crise.`] },
    { id: 'de8', notion: 'dette', enonce: r`Selon le cours, un grand stock de dette relativement au PIB peut poser un problème parce que :`, choix: ["l'État doit verser des intérêts sur sa dette", "l'État doit rembourser tout son stock de dette à une échéance fixée", 'une règle interdit de dépasser un seuil précis'], bonne: 0,
      pourquoi: [r`Plus le stock est grand, plus la charge d'intérêts pèse sur le budget.`, r`Il n'y a pas d'échéance où tout doit être payé : le gouvernement peut refinancer en émettant de nouvelles obligations.`, r`Aucune règle ne détermine à quel seuil exactement l'endettement devient problématique.`] },
    { id: 'de9', notion: 'dette', enonce: r`Un gouvernement relance l'économie à chaque récession (déficit de 3 % du PIB), mais se contente d'un budget à l'équilibre en expansion. Selon le cours :`, choix: [r`Sa dette augmente à chaque cycle : c'est une erreur de politique publique, qui peut mener à une crise de la dette`, r`Sa dette reste stable sur le cycle, puisque son budget est à l'équilibre la plupart du temps`, r`Sa dette baisse sur le cycle, car la relance augmente le PIB et donc les recettes fiscales`], bonne: 0,
      pourquoi: [r`Le stimulus doit être inversé dans un boom (surplus) pour que la dette ne monte pas. Le tableau du cours range « faire du déficit en cas de faible demande sans générer d'excédents en expansion » parmi les erreurs qui amplifient.`,
        r`Un budget à l'équilibre ne fait que stopper la hausse : les déficits des récessions restent dans le stock de dette.`,
        r`La relance fait rentrer des recettes, mais moins qu'elle ne coûte : le déficit demeure, la dette monte.`] },
    { id: 'de10', notion: 'dette', enonce: r`Le prof qualifie le déficit primaire de « procyclique ». En récession, sans aucune décision du gouvernement, ce déficit :`, choix: ['se creuse, car les recettes baissent et les allocations augmentent', 'se réduit, car le gouvernement dépense moins', 'ne change pas, car $G$ est exogène'], bonne: 0,
      pourquoi: [r`Il varie avec le cycle et se réduit quand l'économie repart : c'est l'effet des stabilisateurs automatiques sur le budget.`, r`Les dépenses ne baissent pas d'elles-mêmes en récession ; les transferts augmentent même.`, r`$G$ ne dépend pas du revenu, mais les recettes d'impôts, elles, en dépendent.`] },
    { id: 'de11', notion: 'dette', ouverte: true, enonce: r`Quelle différence y a-t-il entre le déficit et la dette du gouvernement ?`,
      modele: r`Le déficit est un flux : c'est l'écart, sur une année, entre les dépenses du gouvernement et ses recettes ($G - T$ pour le déficit primaire, hors intérêts). Pour le couvrir, le gouvernement emprunte en émettant des obligations. La dette est un stock : c'est la somme de toutes les obligations vendues au fil du temps pour financer les déficits, moins celles arrivées à maturité. Chaque déficit s'ajoute donc à la dette. Réduire le déficit ne fait pas baisser la dette : il faut un surplus pour cela.`,
      attendu: [r`Déficit : <b>flux</b> annuel, dépenses moins recettes.`, r`Dette : <b>stock</b>, somme des obligations vendues moins celles arrivées à maturité.`, r`Le lien : le déficit est financé par l'emprunt et s'ajoute à la dette.`] },
    { id: 'de12', notion: 'dette', ouverte: true, enonce: r`Comment mesure-t-on le niveau d'endettement d'un gouvernement, et de quelles façons peut-il diminuer ?`,
      modele: r`Le niveau d'endettement se mesure relativement à la taille de l'économie, par le ratio dette-à-PIB. Il peut diminuer de trois façons. D'abord si l'équilibre budgétaire primaire est positif : le gouvernement dégage un surplus et rembourse. Ensuite si le PIB augmente plus vite que la dette. Enfin si l'inflation est élevée, car la valeur réelle de la dette diminue. Un endettement perpétuellement croissant n'est pas soutenable, mais aucune règle ne fixe de seuil précis.`,
      attendu: [r`La mesure : le ratio <b>dette-à-PIB</b>.`, r`Un équilibre budgétaire primaire positif (surplus).`, r`Un PIB qui augmente plus vite que la dette.`, r`Une inflation élevée, qui réduit la valeur réelle de la dette.`] },

    /* ---------- Limites du stimulus et chômage ---------- */
    { id: 'li1', notion: 'limites', enonce: r`L'effet d'éviction se produit quand :`, choix: ['les ressources sont entièrement utilisées : la dépense du gouvernement prend la place de la dépense privée', 'les ménages importent une partie de ce qu\'ils consomment : la dépense publique profite à l\'étranger', 'le gouvernement réduit ses dépenses en récession, et la dépense privée recule avec elles'], bonne: 0,
      pourquoi: [r`Sans travailleurs ni machines disponibles, produire plus pour l'État oblige à produire moins pour le privé.`, r`C'est une fuite par les importations, un autre mécanisme qui réduit le multiplicateur.`, r`C'est une politique d'austérité : elle réduit la demande, mais l'éviction suppose des ressources entièrement utilisées.`] },
    { id: 'li2', notion: 'limites', enonce: r`Selon le cours, le multiplicateur peut être négatif :`, choix: ['si un déficit fiscal qui augmente nuit à la confiance des consommateurs', 'dès que la propension marginale à importer est positive', "dès que le taux d'imposition est positif"], bonne: 0,
      pourquoi: [r`Si le déficit inquiète, les ménages réduisent leur consommation au point d'annuler, et au-delà, l'effet du stimulus.`, r`Les importations réduisent le multiplicateur, sans le rendre négatif.`, r`L'impôt réduit le multiplicateur, sans le rendre négatif.`] },
    { id: 'li3', notion: 'limites', enonce: r`Deux pays ont $c_1 = 0{,}8$ et $t = 0{,}25$, mais $m = 0{,}1$ dans le pays A et $m = 0{,}3$ dans le pays B. Le même stimulus de 10 en $G$ fait augmenter la production de :`, choix: [r`20 en A, environ 14 en B`, r`20 dans les deux pays : les importations ne changent pas le multiplicateur`, r`environ 14 en A, 20 en B`], bonne: 0,
      pourquoi: [r`A : $1/(1 - 0{,}6 + 0{,}1) = 2$. B : $1/(1 - 0{,}6 + 0{,}3) = 1/0{,}7 \approx 1{,}4$. Plus $m$ est élevé, plus la demande créée fuit vers l'étranger.`,
        r`Les importations sont une fuite du flux circulaire : $m$ est au dénominateur du multiplicateur.`,
        r`C'est l'inverse : un $m$ plus élevé <b>augmente</b> le dénominateur et réduit le multiplicateur.`],
      correction: [[r`Part de chaque euro de revenu qui revient en consommation.`, r`0{,}8 \times 0{,}75 = 0{,}6`], [r`Pays A.`, r`10 \times \dfrac{1}{0{,}5} = 20`], [r`Pays B.`, r`10 \times \dfrac{1}{0{,}7} \approx 14`]] },
    { id: 'li4', notion: 'limites', enonce: r`Que montre la relance française de 1982, d'après le graphique du cours ?`, choix: ["La hausse de la demande a surtout fait bondir les importations, au profit des partenaires commerciaux", 'La croissance française est restée durablement au-dessus de celle de l\'Allemagne', 'Le solde budgétaire français s\'est amélioré grâce à la croissance'], bonne: 0,
      pourquoi: [r`Les exportations allemandes ont fortement augmenté : le stimulus a fui hors de France.`, r`L'effet a été bref : en 1983, la croissance française est repassée sous la croissance allemande.`, r`Le solde budgétaire $(T - G)$ est devenu négatif : le déficit s'est creusé.`] },
    { id: 'li5', notion: 'limites', enonce: r`Le modèle du multiplicateur décrit :`, choix: ["le côté demande de l'économie, à court terme", "le côté offre de l'économie, à moyen terme", 'le marché du travail, quand les salaires et les prix peuvent changer'], bonne: 0,
      pourquoi: [r`Il explique comment la demande agrégée fixe la production et l'emploi, à prix et salaires donnés.`, r`Le côté offre, à moyen terme, c'est le modèle du marché du travail.`, r`C'est encore le modèle du marché du travail (courbe des salaires et courbe des prix).`] },
    { id: 'li6', notion: 'limites', enonce: r`Un pays a un chômage de 8 %, pour un chômage d'équilibre du marché du travail de 6 %. Quelle part du chômage est cyclique, et quelle politique la vise ?`, choix: [r`2 points ; un stimulus de la demande agrégée`, r`8 points ; un stimulus de la demande agrégée`, r`2 points ; une réforme des institutions du marché du travail`], bonne: 0,
      pourquoi: [r`Le chômage cyclique est l'écart au-dessus du chômage d'équilibre : $8 - 6 = 2$ points. Il vient d'une demande agrégée trop faible : c'est elle qu'il faut soutenir.`,
        r`Les 6 % du chômage d'équilibre ne sont pas cycliques : la demande agrégée fait fluctuer l'économie <b>autour</b> de cet équilibre.`,
        r`Les institutions agissent sur le côté offre, donc sur le chômage d'équilibre lui-même (les 6 %), pas sur l'écart cyclique.`] },
    { id: 'li7', notion: 'limites', enonce: r`D'après les estimations citées par le manuel pour les États-Unis, le multiplicateur des dépenses publiques est :`, choix: ["plus élevé en récession qu'en expansion", "plus élevé en expansion qu'en récession", 'le même à toutes les phases du cycle'], bonne: 0,
      pourquoi: [r`Entre 1,5 et 2 en récession, environ 0,5 en expansion : en récession, des ressources inutilisées peuvent être mobilisées.`, r`En expansion, les ressources sont déjà utilisées : la dépense publique évince la dépense privée.`, r`Le multiplicateur dépend du taux d'utilisation de la capacité, donc de la phase conjoncturelle.`] },
    { id: 'li8', notion: 'limites', enonce: r`Comme l'Australie quand la Chine ralentit, un pays voit ses exportations baisser de 6. Avec $c_1 = 0{,}8$, $t = 0{,}25$ et $m = 0{,}1$, de combien baissent sa production et ses importations ?`, choix: [r`Production : 12 ; importations : 1,2`, r`Production : 12 ; importations : 0, car le commerce extérieur est exogène`, r`Production : 6 ; importations : 0,6`], bonne: 0,
      pourquoi: [r`$k = 1/(1 - 0{,}6 + 0{,}1) = 2$ : $Y$ baisse de 12. Les importations suivent le revenu : $0{,}1 \times 12 = 1{,}2$. Elles amortissent un peu le choc sur $NX$.`,
        r`Seules les exportations sont exogènes. Les importations dépendent du revenu domestique, qui baisse.`,
        r`Tu as oublié le multiplicateur : la baisse des exportations réduit les revenus, puis la consommation.`],
      correction: [[r`Multiplicateur.`, r`k = \dfrac{1}{1 - 0{,}8 \times 0{,}75 + 0{,}1} = 2`], [r`Baisse de la production.`, r`2 \times 6 = 12`], [r`Baisse des importations.`, r`0{,}1 \times 12 = 1{,}2`]] },
    { id: 'li9', notion: 'limites', enonce: r`Dans le modèle du cours ($Y = N$, offre de travail de 10, équilibre du marché du travail à 9,5), une expansion porte la production à 9,8. Que vaut le chômage ?`, choix: [r`2 %, soit 3 points sous le chômage d'équilibre`, r`2 %, dont 2 points de chômage cyclique`, r`5 % : le chômage reste à l'équilibre du marché du travail`], bonne: 0,
      pourquoi: [r`$Y = N = 9{,}8$ : il reste 0,2 chômeur sur 10, soit 2 %. C'est le point B du cours : AD élevée, chômage sous les 5 %.`,
        r`Le chômage cyclique est l'écart <b>au-dessus</b> du chômage d'équilibre (5 %). Ici, le chômage est en dessous.`,
        r`Dans le modèle du multiplicateur, la demande agrégée fixe la production, donc l'emploi : le chômage s'écarte de l'équilibre.`],
      correction: [[r`Emploi.`, r`N = Y = 9{,}8`], [r`Taux de chômage.`, r`\dfrac{10 - 9{,}8}{10} = 2\,\%`]] },
    { id: 'li10', notion: 'limites', enonce: r`Une grande économie cliente du pays entre en récession. Dans le modèle, pour le pays :`, choix: ['les exportations baissent, la courbe AD se déplace vers le bas et la production recule', 'les importations baissent, la courbe AD se déplace vers le haut', 'rien ne change, car les exportations sont exogènes'], bonne: 0,
      pourquoi: [r`Les marchés extérieurs influencent l'économie domestique via la demande d'exportations.`, r`Les importations du pays dépendent de <b>son</b> revenu, pas de celui de ses clients.`, r`Exogène veut dire que le modèle n'explique pas les exportations. Leur baisse reste un choc sur la demande agrégée.`] },
    { id: 'li11', notion: 'limites', ouverte: true, enonce: r`Dans le modèle, le multiplicateur ne dépend que de trois paramètres. Lesquels ? De quoi dépend-il aussi en réalité ?`,
      modele: r`Dans le modèle de la demande agrégée, le multiplicateur dépend seulement de la propension marginale à consommer, de la propension marginale à importer et du taux d'imposition. En réalité, il dépend aussi du taux d'utilisation de la capacité, c'est-à-dire de la phase conjoncturelle : avec des ressources entièrement utilisées, une augmentation de dépense du gouvernement vient évincer la dépense privée. Il dépend enfin des anticipations du secteur privé : il peut même être négatif si un déficit fiscal qui augmente nuit à la confiance des consommateurs.`,
      attendu: [r`Les trois paramètres du modèle : PMC, propension marginale à importer, taux d'imposition.`, r`Le taux d'utilisation de la capacité et l'effet d'<b>éviction</b>.`, r`Les <b>anticipations</b> du secteur privé (confiance).`, r`Le multiplicateur peut être négatif.`] },
    { id: 'li12', notion: 'limites', ouverte: true, enonce: r`Définissez le chômage cyclique et expliquez comment le modèle du multiplicateur et le modèle du marché du travail se complètent.`,
      modele: r`Le chômage cyclique est le chômage provoqué par les fluctuations de la demande agrégée autour de l'équilibre du marché du travail. Le modèle du marché du travail décrit le côté offre, à moyen terme : les salaires et les prix peuvent changer, et il fixe le niveau d'emploi d'équilibre. Le modèle du multiplicateur décrit le côté demande, à court terme, quand les prix et les salaires sont fixes. La fonction de production relie l'emploi $N$ et la production $Y$. Quand la demande agrégée est faible, la production et l'emploi passent sous leur niveau d'équilibre : le chômage supplémentaire est cyclique.`,
      attendu: [r`La définition : chômage dû aux fluctuations de AD autour de l'équilibre du marché du travail.`, r`Côté offre : marché du travail, moyen terme.`, r`Côté demande : multiplicateur, court terme.`, r`La fonction de production relie $N$ et $Y$.`] },
    { id: 'li13', notion: 'limites', ouverte: true, enonce: r`Pourquoi le commerce extérieur limite-t-il l'utilisation du stimulus fiscal ? Illustrez avec un exemple du cours.`,
      modele: r`Quand la propension marginale à importer est élevée, une grande partie de la demande créée par le stimulus se porte sur des biens étrangers. Les importations sont une fuite du flux circulaire : le multiplicateur est faible et le stimulus profite aux partenaires commerciaux. C'est ce que montre la relance française de 1982 : les importations françaises ont bondi, les exportations allemandes ont fortement augmenté, la croissance française n'a progressé que brièvement, et le déficit budgétaire s'est creusé. Une relance menée en même temps par plusieurs pays aurait eu plus d'effet.`,
      attendu: [r`Le mécanisme : propension marginale à importer élevée, donc <b>fuite</b> de la demande vers l'étranger.`, r`Conséquence : multiplicateur faible, stimulus peu efficace.`, r`L'exemple : France 1982, hausse des importations, gain de croissance bref, déficit creusé.`] },
    /* ---------- Lire un graphique (questions posées sur une figure ou un diagramme du cours) ---------- */
    { id: 'gco1', notion: 'conso', visuel: conso('Deux fonctions de consommation', [{ f: x => 20 + .6 * x, nom: 'C₁', nomEn: .95, nomDessous: true }, { f: x => 20 + .8 * x, nom: 'C₂', nomEn: .95, pointille: true }]),
      enonce: r`Les deux droites partent du même point, mais $C_2$ est plus pentue que $C_1$. Qu'est-ce qui distingue les ménages représentés par $C_2$ ?`,
      choix: ['Une propension marginale à consommer plus élevée', 'Une consommation autonome plus élevée', 'Un revenu plus élevé'], bonne: 0,
      pourquoi: [r`La pente de la fonction de consommation est la PMC $c_1$. Plus pentue : chaque euro de revenu en plus est davantage consommé (ménages contraints par le crédit, par exemple).`,
        r`La consommation autonome $c_0$ est le point de départ sur l'axe vertical : il est le même pour les deux droites.`,
        r`Le revenu se lit à l'horizontale : chaque droite couvre tous les revenus. Ce qui change, c'est la pente.`] },
    { id: 'gco2', notion: 'conso', visuel: conso('Deux fonctions de consommation', [{ f: x => 10 + .6 * x, nom: 'C₁', nomEn: .95, nomDessous: true }, { f: x => 30 + .6 * x, nom: 'C₂', nomEn: .95, pointille: true }]),
      enonce: r`Quel événement peut faire passer les ménages de la droite $C_1$ à la droite $C_2$ ?`,
      choix: ['Les ménages deviennent plus optimistes sur leurs revenus futurs', 'Le revenu courant des ménages augmente', 'La propension marginale à consommer augmente'], bonne: 0,
      pourquoi: [r`Les anticipations de revenus futurs sont dans la consommation autonome $c_0$ : la droite monte parallèlement, sans changer de pente.`,
        r`Une hausse du revenu courant fait glisser <b>le long</b> de la droite (vers la droite), elle ne déplace pas la droite.`,
        r`Une PMC plus forte rendrait la droite plus pentue. Ici les deux droites sont parallèles.`] },
    { id: 'gco3', notion: 'conso', visuel: conso('Une fonction de consommation', [{ f: x => 20 + .6 * x, nom: 'C', nomEn: .95, nomDessous: true }]),
      enonce: r`D'après ce graphique, que vaut la consommation autonome $c_0$ ?`,
      choix: ['$20$', '$0{,}6$', '$80$'], bonne: 0,
      pourquoi: [r`C'est l'ordonnée à l'origine : la consommation quand le revenu vaut 0, lue sur l'axe vertical.`,
        r`$0{,}6$ est la pente, la PMC. Elle ne se lit pas sur l'axe mais dans l'inclinaison de la droite.`,
        r`80 est la consommation quand le revenu vaut 100 : $20 + 0{,}6 \times 100$. Ce n'est pas la partie autonome.`] },
    { id: 'gco4', notion: 'conso', visuel: conso('Une fonction de consommation', [{ f: x => 20 + .6 * x, nom: 'C', nomEn: .95, nomDessous: true }]),
      enonce: r`Le revenu passe de 50 à 100. Que se passe-t-il sur ce graphique ?`,
      choix: [`On se déplace le long de la droite : la consommation passe de 50 à 80`, `La droite se déplace vers le haut`, `On se déplace le long de la droite : la consommation passe de 50 à 100`], bonne: 0,
      pourquoi: [r`$20 + 0{,}6 \times 50 = 50$ et $20 + 0{,}6 \times 100 = 80$ : la consommation monte de $0{,}6 \times 50 = 30$.`,
        r`Une variation du revenu courant est un mouvement le long de la courbe. Seule la consommation autonome déplace la droite.`,
        r`La consommation ne monte pas autant que le revenu : la PMC vaut 0,6, une partie de la hausse est épargnée.`] },

    { id: 'geq1', notion: 'equilibre', visuel: diag('Demande agrégée et droite à 45°', [ad(4, .6, 'AD', { nomEn: .9 })]),
      enonce: r`D'après ce diagramme, quelle est la production d'équilibre ?`,
      choix: ['$10$', '$4$', '$2{,}5$'], bonne: 0,
      pourquoi: [r`L'équilibre est à l'intersection de AD et de la droite à 45° : $Y = 4 / (1 - 0{,}6) = 10$.`,
        r`4 est la demande autonome, là où AD coupe l'axe vertical. L'équilibre est plus loin, à l'intersection.`,
        r`2,5 est le multiplicateur $1/(1 - 0{,}6)$, pas une production.`] },
    { id: 'geq2', notion: 'equilibre', visuel: diag("Un déplacement de la demande agrégée", [ad(6, .6, 'AD', { nomEn: .95, pointille: true, nomDessous: false }), ad(4.5, .6, "AD'", { nomEn: .95 })], { x: [0, 20], reperes: [eq(6, .6, 'A', true), eq(4.5, .6, 'Z')] }),
      enonce: r`La droite passe de AD (pointillé) à AD', parallèle et plus basse. Quel changement peut l'expliquer ?`,
      choix: [`Une baisse de l'investissement ou de la consommation autonome`, 'Une baisse de la propension marginale à consommer', 'Une hausse des dépenses publiques'], bonne: 0,
      pourquoi: [r`Ce sont des composantes autonomes : elles déplacent AD parallèlement. L'équilibre glisse de A à Z.`,
        r`Une PMC plus faible changerait la pente : la droite pivoterait autour de son point de départ, elle ne descendrait pas parallèlement.`,
        r`Une hausse de G ferait monter AD, pas descendre.`] },
    { id: 'geq3', notion: 'equilibre', visuel: diag('Deux droites de demande agrégée', [ad(4, .5, 'AD₁', { nomEn: .95 }), ad(4, .75, 'AD₂', { nomEn: .7, pointille: true, nomDessous: false })]),
      enonce: r`$AD_1$ et $AD_2$ partent du même point, mais $AD_2$ est plus pentue. Qu'est-ce qui a changé ?`,
      choix: ['La propension marginale à consommer est plus élevée avec $AD_2$', `L'investissement est plus élevé avec $AD_2$`, 'Le taux d\'imposition est plus élevé avec $AD_2$'], bonne: 0,
      pourquoi: [r`La pente de AD est la PMC (sans État ni étranger) : plus elle est forte, plus la droite est pentue et plus le multiplicateur est grand.`,
        r`Plus d'investissement déplacerait la droite vers le haut, parallèlement : le point de départ changerait.`,
        r`Un impôt plus élevé est une fuite : il rendrait la droite <b>moins</b> pentue.`] },
    { id: 'geq4', notion: 'equilibre', visuel: diag('Demande agrégée et droite à 45°', [ad(4, .6, 'AD', { nomEn: .9 })], { reperes: [{ x: 5, y: 5, nom: 'Y = 5' }, eq(4, .6, 'A', true)] }),
      enonce: r`Si les entreprises produisaient seulement $Y = 5$, la droite AD serait au-dessus de la droite à 45°. Que se passe-t-il ?`,
      choix: [`La demande dépasse la production : les entreprises, qui fournissent ce qu'on leur demande, produisent plus, jusqu'au point A`, `La production dépasse la demande : les entreprises, qui accumulent des invendus, produisent moins`, `Rien : $Y = 5$ est aussi un équilibre, puisque les entreprises vendent toute leur production`], bonne: 0,
      pourquoi: [r`À $Y = 5$, la demande vaut $4 + 0{,}6 \times 5 = 7$ : plus que ce qui est produit. La production augmente jusqu'à $Y = AD$, en A.`,
        r`C'est l'inverse : AD au-dessus de la droite à 45° veut dire demande supérieure à la production.`,
        r`Elles vendent tout, mais la demande n'est pas satisfaite. L'équilibre est le seul point où $Y = AD$ : l'intersection des deux droites.`] },

    { id: 'gmu1', notion: 'multiplicateur', visuel: diag("Une baisse de l'investissement de 1,5", [ad(6, .6, 'avant', { nomEn: .95, pointille: true, nomDessous: false }), ad(4.5, .6, 'après', { nomEn: .95 })], { reperes: [eq(6, .6, 'A', true), eq(4.5, .6, 'Z')] }),
      enonce: r`L'investissement baisse de 1,5 et l'équilibre passe de A à Z. Lis la production en A et en Z : que vaut le multiplicateur ?`,
      choix: ['Environ $2{,}5$', '$1{,}5$', '$0{,}6$'], bonne: 0,
      pourquoi: [r`A est vers 15, Z vers 11,25 : la production baisse de 3,75, soit $3{,}75 / 1{,}5 = 2{,}5$ fois la baisse initiale. C'est $1/(1 - 0{,}6)$.`,
        r`1,5 est la baisse initiale de la demande. Le multiplicateur est le rapport entre la baisse totale de Y et cette baisse initiale.`,
        r`0,6 est la PMC, la pente de AD. Le multiplicateur vaut $1/(1 - 0{,}6)$.`] },
    { id: 'gmu2', notion: 'multiplicateur', visuel: diag('Deux économies au même équilibre', [ad(3, .8, 'AD₁', { nomEn: .95, nomDessous: false }), ad(7.5, .5, 'AD₂', { nomEn: .95, pointille: true })], { reperes: [eq(3, .8, 'A', true)] }),
      enonce: r`Les deux économies sont au même équilibre A. Dans laquelle une même baisse de l'investissement ferait-elle le plus baisser la production ?`,
      choix: ['Celle de $AD_1$, la droite la plus pentue', 'Celle de $AD_2$, la droite la moins pentue', 'La baisse serait la même, puisque l\'équilibre est le même'], bonne: 0,
      pourquoi: [r`Pente 0,8 : multiplicateur $1/(1 - 0{,}8) = 5$. Pente 0,5 : multiplicateur 2. Plus AD est pentue, plus le multiplicateur est grand.`,
        r`Une droite peu pentue veut dire une PMC faible : chaque tour de dépense s'éteint vite, le multiplicateur est petit.`,
        r`L'effet d'un choc dépend de la pente, pas du point de départ.`] },
    { id: 'gmu3', notion: 'multiplicateur', visuel: diag('Demande agrégée et droite à 45°', [ad(6, .6, 'AD', { nomEn: .9 })], { reperes: [eq(6, .6, 'A', true)] }),
      enonce: r`L'économie est en A, avec une PMC de 0,6. L'investissement augmente de 1. Où sera le nouvel équilibre ?`,
      choix: [r`Vers $Y = 17{,}5$`, r`Vers $Y = 16$`, r`Vers $Y = 21$`], bonne: 0,
      pourquoi: [r`A est à $Y = 15$. Le multiplicateur vaut $1/(1 - 0{,}6) = 2{,}5$ : $15 + 2{,}5 \times 1 = 17{,}5$. La droite AD monte de 1, l'équilibre glisse le long de la droite à 45°.`,
        r`Tu as oublié le multiplicateur : la hausse de I déclenche des tours de dépense qui s'ajoutent.`,
        r`Tu as multiplié par 6 : le multiplicateur vaut 2,5, pas 6.`] },

    { id: 'gri1', notion: 'richesse', visuel: diag('La Grande Dépression dans le modèle du multiplicateur', [ad(8, .5, '1929', { pointille: true, nomEn: .95, nomDessous: false }), ad(7, .5, 'baisse de I', { nomEn: .5, nomDessous: false }), ad(6, .5, 'baisse de c₀', { nomEn: .25 })], { reperes: [eq(8, .5, 'A', true), eq(7, .5, 'B'), eq(6, .5, 'C')] }),
      enonce: r`Dans le schéma du cours, l'économie passe de A à B, puis de B à C. Qu'est-ce qui provoque le passage de B à C ?`,
      choix: [`Une baisse de la consommation autonome : incertitude après le krach, pessimisme, crise bancaire`, `Une baisse de la propension marginale à consommer : les ménages dépensent moins de chaque euro gagné`, `Une hausse des impôts, qui réduit le revenu disponible et donc la consommation`], bonne: 0,
      pourquoi: [r`De A à B, l'investissement baisse. De B à C, les ménages réduisent leur consommation autonome pour reconstituer leur richesse cible (épargne de précaution) : AD descend encore, parallèlement.`,
        r`Les droites restent parallèles : la pente (la PMC) ne change pas.`,
        r`Le cours n'invoque pas les impôts : la deuxième baisse vient de la consommation des ménages.`] },

    { id: 'gin1', notion: 'investissement', visuel: investFig("Deux fonctions d'investissement", [{ f: x => 4 - (x - 16) / 2, nom: 'après', nomEn: .62 }, { f: x => 4 - (x - 10) / 2, pointille: true, nom: 'avant', nomEn: .3 }]),
      enonce: r`La fonction d'investissement passe de la droite pointillée à la droite pleine. Qu'est-ce qui peut l'expliquer ?`,
      choix: ['Une hausse des profits attendus', `Une baisse du taux d'intérêt`, `Une hausse du taux d'intérêt`], bonne: 0,
      pourquoi: [r`À taux d'intérêt égal, les entreprises investissent davantage : toute la droite se déplace vers la droite (effet sur l'offre, comme une baisse du risque d'expropriation).`,
        r`Un changement du taux d'intérêt fait glisser <b>le long</b> de la droite ; il ne la déplace pas.`,
        r`Même remarque : on se déplacerait le long de la droite, et vers moins d'investissement.`] },
    { id: 'gin2', notion: 'investissement', visuel: investFig("La fonction d'investissement agrégée", [{ f: x => 4 - (x - 10) / 2, nom: 'investissement', nomEn: .5 }]),
      enonce: r`Le taux d'intérêt baisse de 4 % à 3 %. D'après la droite, que devient l'investissement ?`,
      choix: [`Il augmente un peu, d'environ 10 à 12`, 'Il double, de 10 à 20', 'Il baisse'], bonne: 0,
      pourquoi: [r`La droite est très pentue : une forte baisse du taux ne déplace l'investissement que de 2. En pratique, l'investissement est peu sensible au taux d'intérêt.`,
        r`D'après la droite, même un taux de 1 % ne porterait l'investissement qu'à 16 ; pour atteindre 20, il faudrait un taux négatif.`,
        r`Un taux plus bas rend l'emprunt moins cher : l'investissement augmente.`] },

    { id: 'get1', notion: 'etat', visuel: diag('Les fuites aplatissent la demande agrégée', [ad(4, .8, 'sans impôts ni importations', { pointille: true, nomEn: .6, nomDessous: false }), ad(4, .5, 'avec impôts et importations', { nomEn: .98 })]),
      enonce: r`Pourquoi la droite pleine est-elle moins pentue que la droite pointillée ?`,
      choix: [`Impôts et importations sont des fuites : chaque euro de revenu en plus est moins dépensé en production nationale`, `L'État dépense davantage, et la dépense publique remplace une partie de la consommation`, `Les exportations ont baissé : une moindre part de la production nationale trouve preneur`], bonne: 0,
      pourquoi: [r`La pente devient $c_1(1 - t) - m$ : une part du revenu part en impôts, une autre à l'étranger. Le multiplicateur est plus faible.`,
        r`Des dépenses publiques plus fortes déplaceraient AD vers le haut ; elles ne changent pas sa pente.`,
        r`Les exportations sont exogènes : elles déplacent AD, sans changer sa pente.`] },
    { id: 'get2', notion: 'etat', visuel: muet(V.us141), enonce: r`Que deviennent les fluctuations de la croissance américaine après 1950 ?`,
      choix: ['Elles sont beaucoup plus faibles qu\'avant 1945', 'Elles sont plus fortes', 'Elles disparaissent : la croissance est constante'], bonne: 0,
      pourquoi: [r`Avant 1945, la courbe va de −13 % à +20 % ; après 1950, elle reste à peu près entre −3 % et +9 %.`,
        r`C'est l'inverse : les plus grands bonds sont avant 1945 (Grande Dépression, guerres).`,
        r`Il reste des récessions (1958, 1982, 1991, 2009), simplement moins violentes.`] },
    { id: 'get3', notion: 'etat', visuel: muet(V.us141), enonce: r`Comment évolue la taille du secteur public (recettes publiques en % du PIB) ?`,
      choix: [`D'environ 7 % vers 1900 à environ 30 % à partir des années 1970`, `D'environ 30 % vers 1900 à environ 7 % aujourd'hui`, 'Elle reste stable autour de 20 %'], bonne: 0,
      pourquoi: [r`La courbe des recettes publiques monte par paliers : vers 10 % après 1918, plus de 20 % après la Seconde Guerre mondiale, environ 30 % ensuite.`,
        r`Tu as lu le temps à l'envers : la courbe monte de gauche à droite.`,
        r`20 % n'est atteint qu'après la Seconde Guerre mondiale ; la courbe ne cesse ensuite de monter.`] },
    { id: 'get4', notion: 'etat', visuel: muet(V.us141), enonce: r`Ce graphique prouve-t-il que la hausse du secteur public a stabilisé l'économie américaine ?`,
      choix: [`Non : il montre une corrélation ; le modèle de la demande agrégée propose un mécanisme qui la rend plausible`, `Oui : les fluctuations reculent au moment où l'État grossit, ce qui suffit à établir la cause`, `Non : il montre au contraire que l'économie fluctue davantage à mesure que l'État grossit`], bonne: 0,
      pourquoi: [r`Le cours le dit : une corrélation ne prouve pas une cause. D'autres changements ont eu lieu en même temps. Le modèle explique comment un gros État stabilise (G stable et exogène, stabilisateurs automatiques).`,
        r`Corrélation n'est pas causalité.`,
        r`Le graphique va plutôt dans l'autre sens : moins de fluctuations quand l'État grossit.`] },

    { id: 'gst1', notion: 'stabilisation', visuel: diag('Une récession venue du secteur privé', [ad(8, .5, 'AD de départ', { pointille: true, nomEn: .6, nomDessous: false }), ad(6, .5, 'AD après la baisse de c₀', { nomEn: .98 })], { x: [0, 24], y: [0, 24], reperes: [eq(8, .5, 'A', true), eq(6, .5, 'récession')] }),
      enonce: r`La consommation autonome baisse : l'économie passe de A ($Y = 16$) à $Y = 12$. Le multiplicateur vaut 2. De combien le gouvernement doit-il augmenter $G$ pour revenir en A ?`,
      choix: ['$2$', '$4$', '$1$'], bonne: 0,
      pourquoi: [r`Il manque 4 de production ; avec un multiplicateur de 2, une hausse de G de $4 / 2 = 2$ suffit : c'est un stimulus fiscal.`,
        r`4 est l'écart de production. Grâce au multiplicateur, il faut moins de dépense publique que cela.`,
        r`Avec 1, la production ne remonterait que de 2, jusqu'à 14.`] },
    { id: 'gst2', notion: 'stabilisation', visuel: diag("Récession et politique d'austérité", [ad(8, .5, 'AD', { pointille: true, nomEn: .55, nomDessous: false }), ad(6, .5, "AD (c₀ plus faible)", { nomEn: .98 }), ad(5, .5, "AD (c₀ et G plus faibles)", { nomEn: .42 })], { x: [0, 24], y: [0, 24], reperes: [eq(8, .5, 'A', true), eq(6, .5, 'B', true), eq(5, .5, 'C')] }),
      enonce: r`Que représente le passage de B à C ?`,
      choix: [`Une politique d'austérité : en réduisant G pendant la récession, l'État fait encore baisser la production`, `Un stimulus fiscal qui ramène l'économie vers A en relevant la demande agrégée`, `Le jeu des stabilisateurs automatiques, qui s'enclenchent dès que le revenu baisse`], bonne: 0,
      pourquoi: [r`De A à B, la consommation autonome baisse. De B à C, la dépense publique baisse aussi : la demande agrégée descend encore. L'austérité renforce la récession.`,
        r`Un stimulus ferait <b>monter</b> AD ; ici elle descend.`,
        r`Les stabilisateurs automatiques amortissent une récession ; ils ne la creusent pas.`] },
    { id: 'gst3', notion: 'stabilisation', visuel: diag('Tous les ménages épargnent davantage', [ad(8, .5, 'avant', { pointille: true, nomEn: .55, nomDessous: false }), ad(6, .5, 'après', { nomEn: .98 })], { x: [0, 24], y: [0, 24], reperes: [eq(8, .5, 'A', true), eq(6, .5, 'B')] }),
      enonce: r`Inquiets, tous les ménages réduisent leur consommation pour épargner davantage. Que montre le diagramme ?`,
      choix: [`AD descend, la production et le revenu baissent : c'est le paradoxe de l'épargne`, `Le revenu augmente, car l'épargne finance l'investissement`, `Rien ne change : épargner est un choix individuel`], bonne: 0,
      pourquoi: [r`La dépense des uns est le revenu des autres : la tentative agrégée d'épargner plus fait baisser le revenu agrégé (de A à B).`,
        r`Dans le modèle, l'investissement est fixé indépendamment : moins de consommation, c'est moins de demande.`,
        r`Ce qui est vrai pour un ménage ne l'est pas pour l'économie entière : c'est l'erreur de composition.`] },

    { id: 'gde1', notion: 'dette', visuel: muet(V.dette), enonce: r`Quand la dette britannique atteint-elle ses deux plus hauts niveaux ?`,
      choix: ['Vers 1820 et vers 1946', 'Vers 1913 et vers 2014', 'Vers 1750 et vers 1990'], bonne: 0,
      pourquoi: [r`Environ 220 % du PIB vers 1820 (guerres napoléoniennes) et près de 270 % en 1946 (Seconde Guerre mondiale).`,
        r`1913 est au contraire un creux (environ 30 %), et 2014 est à environ 80 %.`,
        r`Vers 1990, la dette est à son plus bas depuis le 18e siècle (environ 25 %).`] },
    { id: 'gde2', notion: 'dette', visuel: muet(V.dette), enonce: r`De 1946 à 1990, le ratio passe d'environ 270 % à environ 25 % du PIB. Quelle lecture est correcte ?`,
      choix: [`Le ratio a baissé, ce qui ne veut pas dire que la dette a été remboursée : le PIB a pu grandir plus vite qu'elle`, `La dette en livres a été divisée par dix : l'État a remboursé l'essentiel de ce qu'il devait`, `L'État a cessé d'emprunter dès 1946 : sans nouveau déficit, le ratio ne pouvait que baisser`], bonne: 0,
      pourquoi: [r`C'est un ratio : il baisse si le PIB augmente plus vite que la dette (croissance, inflation) ou si le budget primaire est en surplus.`,
        r`Tu confonds le ratio et le montant : le graphique ne donne pas la dette en livres.`,
        r`Rien ne le montre : un ratio peut baisser même si l'État continue d'emprunter.`] },
    { id: 'gde3', notion: 'dette', visuel: muet(V.dette), enonce: r`Après 2008, le ratio remonte d'environ 40 % à plus de 80 % du PIB. Quel mécanisme du cours l'explique ?`,
      choix: [`La récession creuse le déficit (moins d'impôts, plus d'allocations, relance) et fait baisser le PIB`, `Une politique d'austérité, qui a fait baisser les dépenses publiques dès le début de la crise`, `Une forte inflation, qui a gonflé la valeur de la dette à rembourser chaque année`], bonne: 0,
      pourquoi: [r`Le déficit primaire est procyclique : il se creuse en récession, et le PIB, au dénominateur, recule. Les deux font monter le ratio.`,
        r`Une baisse des dépenses réduirait le déficit ; elle n'explique pas la hausse de la dette.`,
        r`Une inflation élevée ferait <b>baisser</b> le ratio, en réduisant la valeur réelle de la dette.`] },
    { id: 'gde4', notion: 'dette', visuel: muet(V.dette), enonce: r`Quelle guerre mondiale fait le plus monter le ratio dette-PIB britannique, en points de PIB ?`,
      choix: [r`La Première : d'environ 30 % à près de 190 %, contre environ +100 points pour la Seconde`, r`La Seconde, car elle mène au plus haut niveau de la série, environ 270 % du PIB en 1946`, r`La Seconde : de 30 % à 270 % du PIB, soit environ +240 points contre +160 pour la Première`], bonne: 0,
      pourquoi: [r`De 1913 à 1922, le ratio gagne environ 160 points. Pendant la Seconde, il part d'environ 170 % (1940) et monte à environ 270 % : environ +100 points.`,
        r`C'est confondre un <b>niveau</b> (le pic de 270 %) et une <b>variation</b>. La Seconde part d'un niveau déjà élevé.`,
        r`30 % est le niveau de 1913, avant la Première. En 1940, le ratio est déjà vers 170 %.`] },

    { id: 'gli1', notion: 'limites', visuel: relanceAnnee(1), enonce: r`En 1982, de combien les importations françaises ont-elles augmenté par rapport à 1979 ?`,
      choix: ['Environ 20 %', 'Environ 4 %', 'Environ 11 %'], bonne: 0,
      pourquoi: [r`La barre bleue des importations touche presque 20. Le texte du manuel donne 17,9 %.`,
        r`4 % est la croissance des exportations françaises.`,
        r`11 % est la barre blanche : les importations allemandes.`] },
    { id: 'gli2', notion: 'limites', visuel: relanceAnnee(1), enonce: r`En 1982, la France relance seule. Qui en profite le plus, d'après le graphique ?`,
      choix: [`Les producteurs allemands : leurs exportations bondissent`, 'Les producteurs français : leurs exportations bondissent', 'Personne : les échanges ne bougent pas'], bonne: 0,
      pourquoi: [r`La barre blanche des exportations approche 19 % : une partie de la demande créée par la relance française part à l'étranger.`,
        r`Les exportations françaises n'augmentent que d'environ 4 %.`,
        r`Les importations françaises augmentent d'environ 20 % : les échanges bougent beaucoup.`] },
    { id: 'gli3', notion: 'limites', visuel: relanceAnnee(1), enonce: r`En 1980, le solde budgétaire français était à l'équilibre et la croissance à 1,6 %. Suppose que sans relance, la croissance serait restée à 1,6 %. D'après le graphique de 1982, combien la relance a-t-elle rapporté de production pour 1 € de déficit, à peu près ?`, choix: [r`Environ 0,3 € : 0,8 point de croissance pour 3 points de PIB de déficit`, r`Environ 0,8 € : la croissance a gagné 0,8 point`, r`Environ 2,4 € : la croissance atteint 2,4 %`], bonne: 0,
      pourquoi: [r`Le déficit passe de 0 à environ 3 % du PIB, la croissance de 1,6 % à 2,4 % : $0{,}8 / 3 \approx 0{,}3$. Le multiplicateur effectif est très faible, comme le dit le manuel : la demande a fui en importations.`,
        r`Il faut rapporter ce gain au stimulus, qui vaut environ 3 % du PIB, pas 1 %.`,
        r`2,4 % est le <b>niveau</b> de la croissance, pas le gain dû à la relance.`],
      correction: [[r`Gain de croissance.`, r`2{,}4 - 1{,}6 = 0{,}8 \text{ point}`], [r`Stimulus.`, r`0 - (-3) = 3 \text{ points de PIB}`], [r`Rapport.`, r`\dfrac{0{,}8}{3} \approx 0{,}3`]] },
    { id: 'gli4', notion: 'limites', visuel: muetSpec({ ...visChomage, params: undefined, titre: 'Demande agrégée faible et chômage', source: "D'après CORE L'Économie, figure 14.18 (diapositive 39). Offre de travail : 10 ; équilibre du marché du travail : 9,5",
        courbes: [{ f: x => 4.6 + .5 * x, nom: 'AD (faible)', nomDessous: true }, { f: x => 4.75 + .5 * x, pointille: true }, D45], reperes: [{ x: 9.5, y: 9.5, nom: 'A (normale)', dessus: true }, { x: 9.2, y: 9.2, nom: 'C' }] }),
      enonce: r`En C, la production (donc l'emploi) vaut environ 9,2 pour une population active de 10. Le chômage d'équilibre est de 5 %. Quelle part du chômage est cyclique ?`,
      choix: ['3 points', '8 points', '5 points'], bonne: 0,
      pourquoi: [r`Chômage en C : $(10 - 9{,}2) / 10 = 8\,\%$. Il dépasse le chômage d'équilibre de $8 - 5 = 3$ points : c'est le chômage cyclique.`,
        r`8 % est le chômage total. Une partie (5 %) existerait même avec une demande normale.`,
        r`5 % est le chômage d'équilibre, celui du point A.`] },
    { id: 'gli5', notion: 'limites', visuel: muetSpec(visOffre), enonce: r`Sur ce graphique, que représente l'écart entre l'emploi en A (9,5) et la population active (10) ?`,
      choix: [`Le chômage d'équilibre, soit 5 %`, 'Le chômage cyclique', 'Les personnes qui ne veulent pas travailler'], bonne: 0,
      pourquoi: [r`C'est le chômage qui subsiste à l'équilibre du marché du travail : $0{,}5 / 10 = 5\,\%$.`,
        r`Le chômage cyclique vient d'une demande agrégée trop faible : c'est l'écart supplémentaire, quand l'économie est sous A.`,
        r`La population active ne compte que des personnes qui travaillent ou cherchent un emploi.`] },

    { id: 'get5', notion: 'etat', ouverte: true, visuel: muet(V.us141),
      enonce: r`Décrivez l'évolution de la croissance du PIB et de la taille du secteur public aux États-Unis depuis 1870. Expliquez par quels mécanismes un secteur public plus important peut stabiliser l'économie. Peut-on parler de causalité ?`,
      modele: r`Constat : avant 1945, la croissance américaine est très instable (−8,6 % en 1908, −13,5 % en 1932, +20 % en 1942, −12 % en 1946) ; après 1950, elle reste à peu près entre −3 % et +9 %. Dans le même temps, les recettes publiques passent d'environ 7 % du PIB à plus de 20 % après 1945, puis à environ 30 %.
Mécanisme : dans le modèle du multiplicateur, les dépenses publiques sont importantes et exogènes, elles ne chutent pas avec la confiance du secteur privé. Les impôts proportionnels réduisent le multiplicateur (pente de AD plus faible), et les allocations chômage aident les ménages à lisser leur consommation : ce sont des stabilisateurs automatiques.
Conséquence et limite : un gros État amortit les chocs de demande. Mais le graphique ne montre qu'une corrélation ; c'est le modèle qui fournit le mécanisme.`,
      attendu: [r`Constat chiffré : forte volatilité avant 1945, plus faible après ; hausse des recettes publiques de 7 % à 30 % du PIB.`, r`Dépenses publiques importantes et exogènes.`, r`Impôts proportionnels : multiplicateur plus faible, AD moins pentue.`, r`Allocations chômage, stabilisateurs automatiques, lissage.`, r`Corrélation n'est pas causalité.`] },
    { id: 'gmu4', notion: 'multiplicateur', ouverte: true, visuel: diag("Une baisse de l'investissement de 1,5 (PMC de 0,6)", [ad(6, .6, 'avant', { nomEn: .95, pointille: true, nomDessous: false }), ad(4.5, .6, 'après', { nomEn: .95 })], { reperes: [eq(6, .6, 'A', true), eq(4.5, .6, 'Z')] }),
      enonce: r`Décrivez ce que montre le diagramme. Expliquez le processus du multiplicateur et ses conséquences sur l'emploi.`,
      modele: r`Constat : l'investissement baisse de 1,5, la droite AD descend parallèlement et l'équilibre passe de A ($Y = 15$) à Z ($Y = 11{,}25$) : la production baisse de 3,75, soit 2,5 fois la baisse initiale.
Mécanisme : c'est l'effet multiplicateur, dû au flux circulaire de dépense, de revenu et de production. Moins d'investissement, c'est moins de revenu pour ceux qui produisaient les équipements ; ils consomment moins (60 % de leur perte de revenu), ce qui réduit le revenu d'autres ménages, et ainsi de suite. Multiplicateur : $1/(1 - 0{,}6) = 2{,}5$.
Conséquence : la production baisse plus que le choc initial ; les entreprises ont besoin de moins de travail, le chômage augmente (chômage cyclique). Plus la PMC est forte, plus la récession est amplifiée.`,
      attendu: [r`Lecture : déplacement parallèle de AD, de A à Z, baisse de Y de 3,75 pour 1,5.`, r`Flux circulaire, tours successifs de dépense.`, r`Formule du multiplicateur : $1/(1 - c_1) = 2{,}5$.`, r`Conséquence sur l'emploi : chômage cyclique.`, r`Rôle de la PMC dans l'ampleur de l'effet.`] },
    { id: 'gde5', notion: 'dette', ouverte: true, visuel: muet(V.dette),
      enonce: r`Décrivez l'évolution de la dette publique britannique depuis 1700. Expliquez pourquoi elle monte fortement à certaines périodes et comment elle a pu baisser après 1946. Une dette élevée est-elle forcément un problème ?`,
      modele: r`Constat : la dette publique britannique monte par bonds pendant les guerres : environ 220 % du PIB vers 1820, près de 190 % après 1918, près de 270 % en 1946. Elle baisse ensuite lentement (environ 25 % vers 1990) puis remonte après 2008, à plus de 80 %.
Mécanisme : un déficit (flux) s'ajoute à la dette (stock). En guerre ou en récession, les dépenses dépassent les recettes. Le ratio dette-PIB peut baisser sans remboursement : si le budget primaire est en surplus, si le PIB croît plus vite que la dette, ou si l'inflation réduit la valeur réelle de la dette.
Conséquence : une dette élevée oblige à payer des intérêts, mais l'État peut la refinancer ; un ratio qui monte sans fin n'est pas soutenable, sans seuil précis. Le risque est la crise de la dette, quand les prêteurs jugent ses obligations risquées.`,
      attendu: [r`Constat chiffré et daté (1820, 1946, 1990, après 2008).`, r`Déficit = flux, dette = stock ; guerres et récessions creusent le déficit.`, r`Trois façons de faire baisser le ratio dette-PIB.`, r`Intérêts, refinancement, pas de seuil précis de soutenabilité.`, r`Risque de crise de la dette.`] },
    { id: 'gli6', notion: 'limites', ouverte: true, visuel: relanceAnnee(1),
      enonce: r`Le graphique montre l'année 1982 de la relance française. En 1980, les soldes budgétaires étaient à l'équilibre ; en 1983, la croissance française retombe à 1,2 %. Expliquez pourquoi cette relance a peu soutenu la croissance française, et concluez sur le dilemme d'un pays qui relance seul.`,
      modele: r`Constat : en 1982, le solde budgétaire français passe à environ −3 % du PIB (stimulus fiscal), la croissance passe de 1,6 % à 2,4 % puis retombe à 1,2 % en 1983. Les importations françaises bondissent (environ +20 % depuis 1979) alors que les exportations françaises n'augmentent que de 4 % ; les exportations allemandes, elles, progressent d'environ 19 %.
Mécanisme : la demande créée par la relance fuit vers l'étranger. Avec une propension marginale à importer élevée, la pente de AD est faible et le multiplicateur aussi : une grande partie de la hausse de dépense profite aux producteurs étrangers.
Conclusion : relancer seul coûte un déficit (et de la dette) pour un faible gain de croissance, mais ne rien faire laisse la récession durer. Une relance coordonnée entre partenaires aurait été plus efficace, chacun profitant des importations des autres.`,
      attendu: [r`Constat chiffré : déficit de 3 %, importations françaises en forte hausse, exportations allemandes aussi.`, r`Propension marginale à importer : fuite de la demande.`, r`Multiplicateur faible, AD moins pentue.`, r`Coût : déficit et dette pour peu de croissance.`, r`Dilemme et coordination entre pays.`] },
    { id: 'gst4', notion: 'stabilisation', ouverte: true, visuel: diag("Récession et politique d'austérité", [ad(8, .5, 'AD', { pointille: true, nomEn: .55, nomDessous: false }), ad(6, .5, "AD (c₀ plus faible)", { nomEn: .98 }), ad(5, .5, "AD (c₀ et G plus faibles)", { nomEn: .42 })], { x: [0, 24], y: [0, 24], reperes: [eq(8, .5, 'A', true), eq(6, .5, 'B', true), eq(5, .5, 'C')] }),
      enonce: r`Expliquez le passage de A à B puis de B à C sur ce diagramme. Quelles sont les conséquences pour la production et le chômage ? Concluez sur le dilemme du gouvernement entre stimulus et austérité.`,
      modele: r`Constat : de A à B, la consommation autonome baisse (ménages pessimistes) : AD descend et la production passe de 16 à 12. De B à C, le gouvernement réduit aussi ses dépenses : AD descend encore et la production tombe à 10.
Mécanisme : chaque baisse de demande autonome est amplifiée par le multiplicateur (ici 2). L'austérité, qui réduit G ou augmente les impôts pour améliorer le budget, provoque une réduction supplémentaire de la demande agrégée : elle renforce la récession et le chômage cyclique.
Conclusion : un stimulus fiscal (hausse de G, baisse d'impôts) ramènerait l'économie vers A, mais il creuse le déficit et la dette. Le cours conclut : relancer en récession, puis inverser le stimulus pendant le boom pour éviter une crise de la dette.`,
      attendu: [r`A → B : baisse de la consommation autonome ; B → C : baisse de G.`, r`Multiplicateur qui amplifie chaque baisse.`, r`Austérité : réduction supplémentaire de AD, plus de chômage.`, r`Stimulus fiscal comme alternative, et son coût (déficit, dette).`, r`Inverser le stimulus dans le boom.`] },
    { id: 'durin1', notion: 'investissement', enonce: r`Les propriétaires d'une entreprise ont un taux d'escompte de 3 %, et leur meilleur projet rapporte un taux de profit net de 4 %. Le taux d'intérêt des actifs baisse de 5 % à 2 %. Que devient leur décision sur le revenu supplémentaire ?`, choix: [r`Ils passent d'épargner à investir`, r`Ils passent de consommer à investir`, r`Ils passent d'épargner à consommer, car placer rapporte moins`], bonne: 0,
      pourquoi: [r`Le plus grand des trois taux l'emporte. Avant : $r = 5 > \Pi = 4 > \rho = 3$, le placement rapporte le plus, ils épargnent (le cours écrit $r > \rho \ge \Pi$, mais ici le placement bat de toute façon le projet et l'impatience). Après : $\Pi = 4 > \rho = 3 > r = 2$, ils investissent.`,
        r`Avant la baisse, ils ne consommaient pas : le taux d'intérêt (5 %) dépassait leur taux d'escompte (3 %).`,
        r`Placer rapporte moins, mais le projet (4 %) rapporte alors plus que l'impatience des propriétaires (3 %) : c'est l'investissement qui l'emporte.`] },
    { id: 'durst1', notion: 'stabilisation', enonce: r`En récession, avec $c_1 = 0{,}75$, $t = 0{,}2$ et $m = 0{,}1$ (multiplicateur de 2), le gouvernement baisse ses dépenses de 10 pour réduire son déficit. Une fois le multiplicateur passé :`, choix: [r`Le déficit ne baisse que de 6, et la production baisse de 20`, r`Le déficit baisse de 10, et la production baisse de 20`, r`Le déficit baisse de 10, et la production baisse de 10`], bonne: 0,
      pourquoi: [r`La production baisse de $2 \times 10 = 20$, les recettes de $0{,}2 \times 20 = 4$. Le déficit ne baisse que de $10 - 4 = 6$ : l'austérité creuse la récession et rapporte moins que prévu.`,
        r`La baisse de la production fait aussi baisser les recettes fiscales : une partie de l'économie réalisée est perdue.`,
        r`Tu as oublié le multiplicateur, et l'effet de la baisse de production sur les recettes.`],
      correction: [[r`Baisse de la production.`, r`2 \times 10 = 20`], [r`Baisse des recettes.`, r`0{,}2 \times 20 = 4`], [r`Baisse du déficit.`, r`10 - 4 = 6`]] },
    { id: 'durli1', notion: 'limites', enonce: r`Dans une économie où les ressources sont presque entièrement utilisées (expansion), le gouvernement augmente ses dépenses de 10 milliards. D'après les ordres de grandeur du manuel pour les États-Unis, la production augmente d'environ :`, choix: [r`5 milliards : une partie de la dépense publique évince la dépense privée`, r`15 à 20 milliards, comme le prévoit le multiplicateur`, r`10 milliards : sans tours suivants, le multiplicateur vaut exactement 1`], bonne: 0,
      pourquoi: [r`En expansion, 1 dollar de dépense publique n'augmente la production que d'environ 0,50 dollar : sans travailleurs ni machines disponibles, la dépense publique prend la place de dépense privée.`,
        r`1,50 à 2 dollars par dollar, c'est l'ordre de grandeur en <b>récession</b>, quand des ressources sont inutilisées.`,
        r`Le multiplicateur peut tomber sous 1 : la dépense publique ne s'ajoute pas seulement, elle remplace une partie de la dépense privée.`] },
    { id: 'durmu1', notion: 'multiplicateur', enonce: r`Sans gouvernement ni commerce extérieur : $c_0 = 4$, $I = 6$, PMC de $0{,}8$. L'investissement augmente de 2, mais la PMC tombe à $0{,}75$. La nouvelle production d'équilibre vaut :`, choix: ['$48$', '$60$', '$58$'], bonne: 0,
      pourquoi: [r`Avant : $10 / 0{,}2 = 50$. Après : $12 / 0{,}25 = 48$. La baisse du multiplicateur (de 5 à 4) touche <b>toute</b> la demande autonome, et l'emporte sur la hausse de l'investissement.`,
        r`$12 / 0{,}2$ : tu as gardé l'ancienne PMC.`,
        r`$50 + 4 \times 2$ : tu as appliqué le nouveau multiplicateur à la seule hausse de l'investissement. Mais la baisse de la PMC réduit aussi l'effet des 10 de départ.`],
      correction: [[r`Avant.`, r`\dfrac{4 + 6}{1 - 0{,}8} = 50`], [r`Après.`, r`\dfrac{4 + 8}{1 - 0{,}75} = 48`]] },
  ],
};
