// Unité 1 : la révolution capitaliste (séances 1 et 2).
// Sources : diapositives « Unité 1 » (33 diapositives) et manuel CORE, L'Économie 1.0, unité 1.
// Vocabulaire du prof conservé (PIB par tête, biens capitaux, charnière, planification centralisée).
import { fr, nb, tirer, serie } from '../../outils.js';
const r = String.raw;

// Un pays imaginaire qui part de 1 000 dollars par tête et croît à g % par an (illustration, pas des données).
const niveau = (x, p) => 1000 * Math.pow(1 + p.g / 100, x);
const doublements = (x, p) => x * Math.log2(1 + p.g / 100);
const reglageTaux = [{ id: 'g', nom: 'taux de croissance par an', min: 0, max: 3, pas: .5, val: 2, unite: ' %' }];

/* ---------- Figures du cours, redessinées ----------
   Valeurs arrondies relevées à l'œil sur les diapositives (figures de CORE L'Économie 1.0, unité 1) : l'ordre de grandeur
   et les dates des ruptures sont sûrs, pas le chiffre exact. Les points relèvent les tournants ; entre deux, la ligne est droite.
   Le site n'a pas d'axe logarithmique : une échelle de rapport est tracée en « nombre de doublements » ou en « puissance de 10 ». */
const an = x => String(Math.round(x));
const pied = (titre, source) => `<small>${titre}. ${source}.</small>`;
const depuis = (debut, f) => x => (x < debut - 1e-9 ? NaN : f(x)); // pas de données avant cette date
const jusque = (fin, f) => x => (x > fin + 1e-9 ? NaN : f(x));
const rond = v => { const p = 10 ** Math.max(0, Math.floor(Math.log10(v)) - 1); return Math.round(v / p) * p; }; // deux chiffres significatifs
const dollars = v => `${nb(rond(v), 0)} dollars`;
const signe = v => (v < -.004 ? '−' : v > .004 ? '+' : '') + nb(Math.abs(v), 2);

// Figure 1.1 : PIB par tête en dollars de 1990 (PPA), relevé sur la figure en échelle de rapport (diapositive « Taux de croissance du PIB »)
// et recoupé avec la figure en échelle ordinaire (diapositive « Contexte pour cette unité ») pour les valeurs de 2015.
const PIB = {
  gb: serie([[1000, 760], [1270, 680], [1300, 750], [1350, 790], [1400, 1100], [1450, 1070], [1550, 1110], [1650, 1070], [1700, 1600], [1770, 1750], [1800, 1950], [1836, 2450], [1850, 2500],
    [1870, 3300], [1890, 4400], [1913, 5400], [1930, 5400], [1943, 7800], [1950, 6800], [1960, 8100], [1973, 11800], [1990, 16500], [2006, 24800], [2015, 26000]]),
  japon: serie([[1000, 500], [1500, 520], [1560, 560], [1650, 570], [1700, 630], [1750, 600], [1800, 640], [1850, 700], [1870, 790], [1890, 1200], [1913, 1500], [1933, 2000], [1941, 2900],
    [1945, 1300], [1950, 1920], [1955, 2770], [1960, 3990], [1965, 5930], [1970, 9710], [1973, 11430], [1990, 19700], [2000, 21300], [2015, 23000]]),
  italie: serie([[1000, 1400], [1300, 1600], [1350, 1500], [1400, 1750], [1500, 1550], [1600, 1400], [1700, 1500], [1750, 1550], [1800, 1400], [1836, 1600], [1850, 1450], [1870, 1500],
    [1890, 1650], [1917, 2400], [1937, 2850], [1945, 1550], [1953, 3150], [1965, 6200], [1973, 9400], [1990, 14200], [2006, 20200], [2015, 17800]]),
  chine: serie([[1000, 1400], [1020, 1500], [1120, 1100], [1400, 980], [1490, 1150], [1550, 1000], [1600, 1000], [1650, 900], [1700, 850], [1750, 700], [1800, 620], [1850, 600], [1870, 530],
    [1890, 540], [1933, 570], [1950, 450], [1958, 690], [1962, 550], [1966, 750], [1968, 680], [1973, 840], [1978, 980], [1985, 1520], [1990, 1870], [1998, 3100],
    [2006, 6050], [2010, 8030], [2015, 11400]]),
  inde: depuis(1600, serie([[1600, 690], [1700, 640], [1750, 580], [1800, 570], [1850, 540], [1870, 540], [1890, 630], [1913, 720], [1933, 700], [1949, 630], [1965, 820], [1973, 930],
    [1982, 1050], [1990, 1300], [1998, 1650], [2006, 2450], [2015, 4300]])),
};
const PAYS = [['gb', 'Grande-Bretagne'], ['japon', 'Japon'], ['italie', 'Italie'], ['chine', 'Chine'], ['inde', 'Inde']];
const SRC_PIB = "D'après CORE L'Économie, figures 1.1a et 1.1b ; données : Maddison Project (Bolt et van Zanden, 2013), valeurs arrondies relevées sur la figure";
const valeursPIB = t => PAYS.filter(([k]) => Number.isFinite(PIB[k](t))).map(([k, nom]) => `${nom} ${dollars(PIB[k](t))}`).join(', ');
const pibOrdinaire = (plus = {}) => ({
  type: 'courbe', titre: 'PIB par tête dans cinq pays, 1000-2015', x: [1000, 2015], y: [0, 30], etiX: an, axes: ['', 'PIB par tête (milliers de dollars de 1990)'],
  courbes: PAYS.map(([k, nom]) => ({ f: t => PIB[k](t) / 1000, nom, nomEn: 1 })),
  lecture: () => pied('Figure 1.1a. PIB par tête dans cinq pays, 1000-2015, échelle ordinaire, en milliers de dollars de 1990', SRC_PIB),
  ...plus,
});
// Échelle de rapport : on trace log2(PIB / 250). 0 = 250 dollars, 1 = 500, 2 = 1 000, 3 = 2 000… 7 = 32 000 (les graduations de la diapositive).
const pibRapport = (plus = {}) => ({
  type: 'courbe', titre: 'PIB par tête dans cinq pays, échelle de rapport', x: [1000, 2015], y: [0, 7], etiX: an, axes: ['', 'doublements depuis 250 dollars'],
  courbes: PAYS.map(([k, nom], i) => ({ f: t => Math.log2(PIB[k](t) / 250), nom, nomEn: [1, .88, .9, 1, 1][i] })),
  lecture: () => pied('Figure 1.1b. PIB par tête dans cinq pays, 1000-2015, échelle de rapport : 0 = 250 dollars, 1 = 500, 2 = 1 000, 3 = 2 000, 4 = 4 000, 5 = 8 000, 6 = 16 000, 7 = 32 000', SRC_PIB),
  ...plus,
});

// Figure 1.3 : lumens-heures obtenus par heure de travail (Nordhaus) ; on trace la puissance de 10.
// x = années écoulées depuis il y a 100 000 ans (l'axe des ordonnées reste ainsi à gauche) ; la graduation affiche « il y a … ans ».
const LUMIERE = [[0, 17, 'feu de camp'], [60000, 20, 'lampe à huile'], [96250, 24], [99800, 160], [99992, 8500000]];
const LUMIERE_ZOOM = [[1800, 160], [1846, 180], [1855, 290], [1876, 2900], [1896, 11000], [1920, 78000], [1941, 172000], [1990, 1740000], [1992, 8500000]];
const SRC_LUM = "D'après CORE L'Économie, figure 1.3 ; données : Nordhaus (1998), valeurs arrondies relevées sur la figure";
const lumiere = (plus = {}) => ({
  type: 'courbe', titre: 'Lumière produite par heure de travail', x: [0, 100000], y: [0, 7.5], etiX: x => nb(100000 - x, 0), axes: ['il y a … ans', 'lm-h par heure (puissance de 10)'],
  courbes: [{ f: serie(LUMIERE.map(([x, v]) => [x, Math.log10(v)])) }],
  nuages: [{ pts: LUMIERE.map(([x, v, e]) => (e ? [x, Math.log10(v), e] : [x, Math.log10(v)])) }],
  lecture: () => pied('Figure 1.3. Lumens-heures de lumière par heure de travail, il y a 100 000 ans à aujourd\'hui. Échelle de rapport : 1 = 10 lm-h, 2 = 100, 3 = 1 000… 7 = 10 millions', SRC_LUM),
  ...plus,
});
const lumiereZoom = (plus = {}) => ({
  type: 'courbe', titre: 'Lumière par heure de travail, 1800-1992', x: [1800, 2000], y: [2, 7.5], etiX: an, axes: ['', 'lm-h par heure (puissance de 10)'],
  courbes: [{ f: jusque(1992, serie(LUMIERE_ZOOM.map(([x, v]) => [x, Math.log10(v)]))) }],
  nuages: [{ pts: LUMIERE_ZOOM.map(([x, v]) => [x, Math.log10(v)]) }],
  lecture: () => pied('Figure 1.3, médaillon. Lumens-heures par heure de travail, 1800-1992. Échelle de rapport : 2 = 100 lm-h, 3 = 1 000, 4 = 10 000… 7 = 10 millions', SRC_LUM),
  ...plus,
});

// Figure 1.4 : vitesse de l'actualité en miles par heure (Gregory Clark). Les valeurs sont écrites sur la diapositive.
const VITESSE = jusque(1867, serie( // 1867 : le dernier échantillon tracé doit tomber après la marche de 1865
  [[1000, 1], [1805, 2.7], [1857, 3.7], [1860, 7], [1865, 12]], true));
const SRC_NEWS = "D'après CORE L'Économie, figure 1.4 ; données : Gregory Clark (2007), A Farewell to Alms";
const nouvelles = (plus = {}) => ({
  type: 'courbe', titre: "Vitesse de l'actualité, 1000-1865", x: [1000, 1900], y: [0, 13], etiX: an, axes: ['', "miles par heure"],
  courbes: [{ f: VITESSE }],
  nuages: [{ pts: [[1500, 1, '1500'], [1805, 2.7], [1857, 3.7], [1860, 7], [1865, 12]] }],
  lecture: () => pied("Figure 1.4. Vitesse de transmission de l'information, en miles par heure (mph), 1000-1865", SRC_NEWS),
  ...plus,
});

// Figure 1.6b : écart de température de l'hémisphère Nord à la moyenne 1961-1990, en °C, courbe lissée relevée sur la diapositive.
const TEMP = serie([[1000, 0], [1025, -.07], [1037, -.12], [1050, .03], [1069, -.12], [1077, -.06], [1093, -.1], [1110, -.4], [1130, -.18], [1150, -.38], [1174, -.15], [1189, -.34],
  [1202, -.17], [1210, -.23], [1226, -.1], [1246, -.2], [1262, -.15], [1275, -.32], [1285, -.26], [1294, -.33], [1303, -.22], [1311, -.3], [1318, -.22], [1327, 0], [1345, -.5],
  [1360, -.48], [1375, -.07], [1390, -.1], [1397, -.05], [1411, -.25], [1425, -.05], [1440, -.15], [1456, -.6], [1470, -.45], [1480, -.55], [1495, -.4], [1504, -.27], [1521, -.5],
  [1535, -.42], [1550, -.38], [1570, -.5], [1590, -.42], [1610, -.5], [1645, -.3], [1652, -.48], [1660, -.23], [1675, -.42], [1690, -.55], [1698, -.64], [1720, -.48], [1748, -.35],
  [1765, -.45], [1790, -.3], [1813, -.6], [1828, -.31], [1842, -.61], [1853, -.2], [1862, -.42], [1878, -.18], [1892, -.4], [1900, -.2], [1907, -.48], [1920, -.38], [1930, -.15],
  [1940, .1], [1949, -.1], [1959, 0], [1972, -.16], [1982, .03], [1992, .2], [2006, .6]]);
const SRC_TEMP = "D'après CORE L'Économie, figure 1.6b ; données : Mann et al. (2008), courbe lissée, valeurs arrondies relevées sur la figure";
const temperatures = (plus = {}) => ({
  type: 'courbe', titre: "Températures de l'hémisphère Nord, 1000-2006", x: [1000, 2006], y: [-.8, .7], etiX: an, axes: ['', 'écart en °C'],
  courbes: [{ f: TEMP }],
  lecture: () => pied("Figure 1.6b. Écart de la température de l'hémisphère Nord à sa moyenne de 1961-1990, en °C, 1000-2006", SRC_TEMP),
  ...plus,
});

// Figure 1.10 : PIB par tête en dollars de 1990, 1950-1989, relevé sur la figure (échelle de rapport). On trace log2(PIB / 1 500).
const ALL = {
  ouest: serie([[1950, 4300], [1955, 6500], [1960, 8600], [1965, 10100], [1970, 12100], [1975, 13300], [1980, 15500], [1985, 17000], [1989, 18300]]),
  japon: serie([[1950, 1900], [1955, 2800], [1960, 4000], [1965, 5800], [1970, 9900], [1975, 11500], [1980, 13800], [1985, 15700], [1989, 18300]]),
  espagne: serie([[1950, 2200], [1955, 2750], [1960, 3100], [1965, 4900], [1970, 6500], [1975, 8500], [1980, 9200], [1985, 9900], [1989, 11600]]),
  est: serie([[1950, 2800], [1955, 3400], [1960, 3900], [1965, 4500], [1970, 5300], [1975, 6300], [1980, 7200], [1985, 7900], [1989, 8500]]),
};
const NOMS_ALL = [['ouest', "Allemagne de l'Ouest"], ['japon', 'Japon'], ['espagne', 'Espagne'], ['est', "Allemagne de l'Est"]];
const SRC_ALL = "D'après CORE L'Économie, figure 1.10 ; données : Maddison (2001), Conference Board (2015), valeurs arrondies relevées sur la figure";
const allemagnes = (plus = {}) => ({
  type: 'courbe', titre: 'Les deux Allemagnes, 1950-1989', x: [1950, 1989], y: [0, 4.6], etiX: an, axes: ['', 'doublements depuis 1 500 dollars'],
  courbes: NOMS_ALL.map(([k, nom], i) => ({ f: t => Math.log2(ALL[k](t) / 1500), nom, nomEn: [.3, .62, .85, .85][i], nomDessous: i === 1 || i === 3 })),
  lecture: () => pied('Figure 1.10. PIB par tête, 1950-1989, échelle de rapport : 0 = 1 500 dollars, 1 = 3 000, 2 = 6 000, 3 = 12 000, 4 = 24 000', SRC_ALL),
  ...plus,
});

// Figure 1.11 : PIB par tête en dollars de 1990, 1928-2015, relevé sur la figure (échelle ordinaire). Brésil et Russie non tracés.
const DIV = {
  coree: serie([[1928, 700], [1940, 950], [1950, 850], [1953, 1100], [1960, 1200], [1970, 2200], [1975, 3100], [1980, 4200], [1985, 5300], [1990, 7600], [1995, 11200], [1997, 13400],
    [1998, 12700], [2000, 14900], [2005, 17800], [2008, 20300], [2010, 21700], [2015, 24900]]),
  argentine: serie([[1928, 4400], [1933, 3500], [1940, 4200], [1950, 5100], [1960, 5800], [1965, 6300], [1970, 7100], [1974, 8300], [1980, 8200], [1985, 7400], [1990, 6500], [1995, 8200],
    [1998, 8900], [2002, 7100], [2008, 10000], [2011, 10900], [2015, 10700]]),
  urss: jusque(2010, serie([[1928, 1350], [1940, 2200], [1946, 1900], [1950, 2800], [1960, 3900], [1970, 5600], [1975, 6100], [1980, 6400], [1985, 6700], [1989, 7100], [1991, 6500], [1995, 4300],
    [1998, 3900], [2000, 4200], [2005, 5800], [2008, 7800], [2010, 7700]])),
  botswana: depuis(1950, serie([[1950, 350], [1960, 400], [1970, 700], [1975, 1300], [1980, 1800], [1985, 2300], [1990, 3100], [1995, 3300], [2000, 3700], [2005, 4200], [2010, 4500], [2015, 5300]])),
  nigeria: depuis(1950, serie([[1950, 750], [1960, 900], [1970, 1000], [1975, 1300], [1980, 1400], [1985, 900], [1990, 1100], [2000, 1150], [2005, 1600], [2010, 1800], [2015, 2100]])),
};
const NOMS_DIV = [['coree', 'Corée du Sud'], ['argentine', 'Argentine'], ['urss', 'ex-URSS'], ['botswana', 'Botswana'], ['nigeria', 'Nigéria']];
const SRC_DIV = "D'après CORE L'Économie, figure 1.11 ; données : Maddison Project (Bolt et van Zanden, 2013), valeurs arrondies relevées sur la figure";
const divergence = (plus = {}) => ({
  type: 'courbe', titre: 'Croissances divergentes, 1928-2015', x: [1928, 2015], y: [0, 26], etiX: an, axes: ['', 'PIB par tête (milliers de dollars de 1990)'],
  courbes: NOMS_DIV.map(([k, nom], i) => ({ f: t => DIV[k](t) / 1000, nom, nomEn: [1, .5, .5, 1, 1][i], nomDessous: i === 2 })),
  lecture: () => pied('Figure 1.11. PIB par tête de pays à révolution capitaliste tardive, 1928-2015, échelle ordinaire, en milliers de dollars de 1990 (la série de l\'ex-URSS exclut la Russie après 1992)', SRC_DIV),
  ...plus,
});

// Les mêmes figures, posées telles quelles dans les questions (pas de point à faire glisser : la lecture ne donne pas les valeurs).
const Q = {
  pibOrd: pibOrdinaire(), pibRap: pibRapport(), lumiere: lumiere(), lumZoom: lumiereZoom(), nouvelles: nouvelles(), temp: temperatures(),
  allemagnes: allemagnes(), divergence: divergence(),
  constant: { type: 'courbe', x: [0, 100], y: [0, 8000], axes: ['années', 'PIB par tête (dollars)'], courbes: [{ f: x => 1000 * 1.02 ** x, nom: '2 % par an' }],
    lecture: () => '<small>Un pays imaginaire qui part de 1 000 dollars par tête et croît de 2 % par an, échelle ordinaire. Illustration, pas des données.</small>' },
  parTete: { type: 'courbe', x: [5, 100], y: [0, 100], axes: ['population (millions)', 'PIB par tête (milliers)'], courbes: [{ f: x => 1000 / x, nom: 'PIB par tête', nomEn: .5 }],
    lecture: () => '<small>PIB total fixé à 1 000 milliards. Illustration, pas des données.</small>' },
  greta: prix => ({ type: 'courbe', x: [20, 50], y: [0, 1700], axes: ['blé gardé par Greta (tonnes)', 'pommes'],
    courbes: [{ f: x => prix * (50 - x), nom: 'avec échange', nomEn: .3 }, { f: x => 1250 - 25 * x, nom: 'seule', pointille: true, nomEn: .3, nomDessous: true }],
    lecture: () => `<small>Greta produit 50 tonnes de blé et vend ce qu'elle ne garde pas à ${prix} pommes la tonne (droite pleine), ou produit tout elle-même (pointillé). Exemple du manuel.</small>` }),
};

export default {
  id: 'capitalisme',
  nom: 'La révolution capitaliste',
  quoi: "Comment le capitalisme a transformé les niveaux de vie, et comment on mesure la richesse d'un pays.",
  figure: 'marches',
  notions: [
    /* ------------------------------------------------------------------ */
    {
      id: 'inegalites', nom: 'Un monde inégal',
      etapes: [
        { titre: 'La question de toute l\'unité',
          texte: r`<p class="idee">Pendant des siècles, le niveau de vie moyen n'a presque pas bougé. Puis, depuis 1700 environ, il grimpe vite et sans s'arrêter. Comment est-ce arrivé ?</p>
            <p>Le graphique d'ouverture du prof montre le PIB par tête (le revenu moyen par habitant) de cinq pays, de l'an 1000 à 2015 : Grande-Bretagne, Japon, Italie, Chine, Inde. Les cinq courbes rampent tout en bas pendant des siècles, puis montent presque à la verticale.</p>
            <p class="note">L'unité répond en quatre temps. Clique sur chacun.</p>`,
          visuel: { type: 'schema', forme: 'etapes', titre: `Le plan de l'unité`, items: [
            { nom: 'Inégalité économique et divergence', detail: r`Le monde est devenu très inégal, surtout entre pays. Les pays ont « divergé » : certains se sont enrichis, d'autres non.` },
            { nom: 'La révolution technologique et la croissance', detail: r`Le progrès technique permet de produire plus avec la même heure de travail.` },
            { nom: 'Le rôle du capitalisme dans la croissance économique', detail: r`Un nouveau système économique (propriété privée, marchés, entreprises) a encouragé l'innovation et la spécialisation.` },
            { nom: `L'importance du gouvernement dans les économies capitalistes`, detail: r`Le capitalisme ne réussit pas partout : tout dépend aussi des lois et des services que fournit le gouvernement.` },
          ] } },
        { titre: 'Il y a 1 000 ans, le monde était « plat »',
          texte: r`<p class="idee">« Plat » veut dire : peu de différences de revenu moyen entre les régions du monde.</p>
            <p>Au 14e siècle, un voyageur aurait vu partout des riches et des pauvres (seigneurs et serfs, maîtres et esclaves). Mais d'une région à l'autre, le niveau de vie moyen se ressemblait. L'endroit où tu naissais comptait beaucoup moins qu'aujourd'hui.</p>
            <div class="regle">De nos jours, il existe d'importantes différences <b>dans</b> les pays et <b>entre</b> les pays. Les deux formes d'inégalité semblent avoir augmenté, mais les différences de revenu moyen <b>entre pays</b> sont bien plus importantes aujourd'hui que par le passé.</div>`,
          visuel: { type: 'schema', forme: 'colonnes', items: [
            { nom: 'Inégalité intra-pays', points: [`À l'intérieur d'un même pays`, 'Écart entre les riches et les pauvres du pays', 'Existait déjà il y a 1 000 ans', 'Se mesure par le ratio riches/pauvres'] },
            { nom: 'Inégalité inter-pays', points: ['Entre les pays', 'Écart entre les revenus moyens des pays', 'Faible il y a 1 000 ans (monde « plat »)', `Bien plus forte aujourd'hui`] },
          ] } },
        { titre: 'Lire le graphique des « gratte-ciel »',
          texte: r`<p>Le prof montre la distribution du revenu mondial à trois dates : 1980, 1990 et 2014. Le graphique est en relief. Voici comment le lire.</p>`,
          visuel: { type: 'schema', forme: 'etapes', titre: 'Combien le monde est-il inégal ?', items: [
            { nom: 'De gauche à droite : les pays', detail: r`Les pays sont rangés par PIB par tête, du plus pauvre à gauche (le Libéria en 2014) au plus riche à droite (Singapour en 2014).` },
            { nom: 'La largeur : la population', detail: r`Plus un pays est peuplé, plus sa bande est large. La Chine et l'Inde occupent donc beaucoup de place.` },
            { nom: 'Dix barres par pays : les déciles', detail: r`On coupe la population en dix groupes de 10 %. La hauteur de chaque barre est le revenu moyen du groupe : les 10 % les plus pauvres au premier plan, les 10 % les plus riches à l'arrière-plan. Unité : dollars de 2005, en PPA.` },
            { nom: 'Les « gratte-ciel »', detail: r`Ce sont les barres les plus hautes, au fond à droite : les 10 % les plus riches des pays les plus riches.` },
            { nom: 'De 1980 à 2014', detail: r`Les gratte-ciel sont de plus en plus hauts : dans de nombreux pays, les inégalités internes ont augmenté. La Chine a remonté le classement. Mais les pays les plus riches en 1980 sont toujours en tête en 2014.` },
          ] } },
        { titre: 'Mesurer l\'inégalité dans un pays',
          texte: r`<p class="idee">On compare les deux extrémités : combien de fois les plus riches gagnent-ils plus que les plus pauvres ?</p>
            <div class="regle">$$\text{ratio riches/pauvres} = \dfrac{\text{revenu moyen des 10\,\% les plus riches}}{\text{revenu moyen des 10\,\% les plus pauvres}}$$</div>
            <p>Avec les chiffres de la diapositive (2014) :</p>`,
          lignes: [
            [r`Singapour, le pays le plus à droite : 67 436 dollars pour les 10 % les plus riches, 3 652 pour les 10 % les plus pauvres.`, r`\dfrac{67\,436}{3\,652} \approx 18`],
            [r`Libéria, le pays le plus à gauche : 994 dollars et 17 dollars.`, r`\dfrac{994}{17} \approx 58`],
            [r`Le pays le plus pauvre n'est donc pas le plus égalitaire : l'écart interne est plus fort au Libéria qu'à Singapour.`, ''],
            [r`Autres valeurs du manuel : Norvège 5,4 ; Inde 20 ; Nigéria 22 ; États-Unis 16 ; Botswana 145.`, ''],
          ] },
        { titre: 'L\'écart entre pays est énorme',
          texte: r`<p class="idee">Aujourd'hui, le pays où l'on naît pèse très lourd.</p>
            <ul><li>Les 10 % les plus <b>pauvres</b> de Singapour (3 652 dollars) gagnent plus de trois fois ce que gagnent les 10 % les plus <b>riches</b> du Libéria (994 dollars).</li>
            <li>Le revenu moyen en Norvège vaut 19 fois celui du Nigéria.</li>
            <li>Les 10 % les plus pauvres de Norvège reçoivent près du double des 10 % les plus riches du Nigéria.</li></ul>
            <div class="piege"><b>Piège.</b> Ne confonds pas les deux mesures. Le ratio riches/pauvres compare des gens d'un <b>même</b> pays (intra-pays). Comparer les revenus moyens de deux pays, c'est l'inégalité <b>inter-pays</b>.</div>` },
        { titre: 'D\'où vient l\'écart entre pays : le décollage',
          texte: r`<p class="idee">Les pays riches d'aujourd'hui sont ceux dont la croissance a démarré tôt.</p>
            <p>Longtemps, les standards de vie n'ont pas augmenté de manière soutenue. Quand la croissance soutenue a démarré, cela a été à différents moments dans différents endroits.</p>
            <div class="regle">On peut lier l'inégalité croissante entre pays au schéma de « crosse de hockey » (notion suivante).</div>`,
          visuel: { type: 'schema', forme: 'etapes', titre: 'La chaîne des causes', items: [
            { nom: 'Des siècles sans croissance soutenue', detail: r`Partout, le niveau de vie moyen stagne. Le monde est « plat ».` },
            { nom: 'Le décollage, à des dates différentes', detail: r`La croissance soutenue démarre d'abord dans quelques pays, bien plus tard dans d'autres, et parfois pas du tout.` },
            { nom: 'Les premiers partis sont riches', detail: r`Les pays qui ont décollé économiquement il y a un siècle ou plus (le Royaume-Uni, le Japon, l'Italie) sont maintenant riches : ils sont dans la partie « gratte-ciel ».` },
            { nom: 'Les autres restent dans la zone « plate »', detail: r`Les pays qui n'ont décollé que récemment, ou pas du tout, sont dans la zone « plate » du graphique, avec des barres très basses.` },
          ] } },
        { titre: 'À toi',
          question: { enonce: r`Selon le cours, par rapport à il y a 1 000 ans, les différences de revenu moyen entre pays sont aujourd'hui :`, choix: ['bien plus importantes', 'à peu près les mêmes', 'plus faibles'], bonne: 0,
            pourquoi: [r`Il y a 1 000 ans le monde était « plat ». Aujourd'hui les écarts de revenu moyen entre pays sont énormes.`,
              r`Non : le monde « plat » d'il y a 1 000 ans a laissé place à de très grands écarts entre pays.`,
              r`C'est l'inverse : les pays ont divergé, car la croissance soutenue n'a pas démarré partout au même moment.`] } },
      ],
      formules: [
        { titre: 'Monde « plat »', quand: `Il y a 1 000 ans : peu de différences de revenu moyen entre les régions du monde. Les écarts entre riches et pauvres existaient déjà dans chaque région.`, mots: 'plat inégalité histoire 1000 ans' },
        { titre: 'Inégalité intra-pays et inter-pays', quand: `Intra-pays : écart entre riches et pauvres dans un même pays. Inter-pays : écart entre les revenus moyens des pays. La seconde est bien plus importante aujourd'hui que par le passé.`, mots: 'inégalité intra inter pays dans entre' },
        { tex: r`\text{ratio riches/pauvres} = \dfrac{\text{revenu moyen des 10\,\% les plus riches}}{\text{revenu moyen des 10\,\% les plus pauvres}}`, quand: `Mesurer l'inégalité dans un pays. Singapour : environ 18. Libéria : environ 58. Norvège : 5,4.`, mots: 'ratio riches pauvres décile inégalité mesure' },
        { titre: 'Graphique des « gratte-ciel »', quand: `Pays rangés par PIB par tête (pauvres à gauche, riches à droite). Largeur = population. Dix barres par pays = revenu moyen de chaque décile. Gratte-ciel = les 10 % les plus riches des pays riches.`, mots: 'gratte-ciel distribution revenu mondial décile graphique' },
        { titre: 'Décollage et inégalité entre pays', quand: `Les pays qui ont décollé il y a un siècle ou plus (Royaume-Uni, Japon, Italie) sont riches. Ceux qui ont décollé récemment, ou pas du tout, sont dans la zone « plate ».`, mots: 'décollage divergence crosse hockey riches' },
      ],
      cartes: [
        { recto: r`Que veut dire « il y a 1 000 ans, le monde était plat » ?`, verso: r`Les différences de revenu moyen entre régions du monde étaient faibles par rapport à aujourd'hui.` },
        { recto: r`Inégalité intra-pays ou inter-pays : laquelle a le plus augmenté ?`, verso: r`Les deux semblent avoir augmenté, mais les différences de revenu moyen <b>entre pays</b> sont bien plus importantes qu'autrefois.` },
        { recto: r`Comment calcule-t-on le ratio riches/pauvres ?`, verso: r`Revenu moyen des 10 % les plus riches divisé par revenu moyen des 10 % les plus pauvres.` },
        { recto: r`Sur le graphique des gratte-ciel, que représentent la largeur et la hauteur des barres ?`, verso: r`Largeur : la population du pays. Hauteur : le revenu moyen d'un décile (10 % de la population).` },
        { recto: r`Pourquoi le Royaume-Uni, le Japon et l'Italie sont-ils riches aujourd'hui ?`, verso: r`Ils ont décollé économiquement il y a un siècle ou plus.` },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'pib', nom: 'PIB et revenu disponible',
      etapes: [
        { titre: 'Comment mesurer la richesse d\'un pays ?',
          texte: r`<p class="idee">On additionne la valeur de tout ce que le pays produit pendant une période, en général un an.</p>
            <div class="regle"><b>Produit intérieur brut (PIB) :</b> une mesure de la valeur marchande de la production de biens et services finaux dans l'économie au cours d'une période. La production de biens intermédiaires qui servent à la production finale est exclue afin d'éviter de compter en double.</div>
            <p>Comment additionner des brosses à dents, des tracteurs et des cours de yoga ? Avec leur <b>prix</b> : c'est le sens de « valeur marchande ». On multiplie chaque quantité par son prix, et on additionne.</p>
            <p>Les gens tirent leurs revenus de ce qu'ils produisent et vendent. Le PIB correspond donc aussi au revenu total des habitants du pays.</p>` },
        { titre: 'Pourquoi exclure les biens intermédiaires',
          texte: r`<p class="idee">Un bien intermédiaire est déjà « dans » le prix du bien final. Le compter à part, ce serait le compter deux fois.</p>
            <p>Exemple : un boulanger achète pour 1 € de farine et vend son pain 3 €.</p>`,
          lignes: [
            [r`Mauvais calcul : on additionne la farine et le pain.`, r`1 + 3 = 4 \text{ euros}`],
            [r`Or le prix du pain contient déjà la farine. Elle est comptée deux fois.`, ''],
            [r`Bon calcul : on ne compte que le bien final, le pain.`, r`\text{PIB} = 3 \text{ euros}`],
          ],
          visuel: { type: 'schema', forme: 'colonnes', items: [
            { nom: 'Bien final : compté', points: ['Acheté par son utilisateur final', 'Exemple : le pain vendu au client', 'Sa valeur entre dans le PIB'] },
            { nom: 'Bien intermédiaire : exclu', points: ['Sert à produire un autre bien', 'Exemple : la farine achetée par le boulanger', 'Sa valeur est déjà dans le prix du bien final'] },
          ] } },
        { titre: 'Le PIB par tête',
          texte: r`<p class="idee">Pour comparer des pays de tailles différentes, on divise le PIB par le nombre d'habitants. On obtient un revenu moyen.</p>
            <div class="regle">$$\text{PIB par tête} = \dfrac{\text{PIB}}{\text{population}}$$</div>
            <p>Exemple : un PIB de 1 000 milliards pour 50 millions d'habitants donne $1\,000 \div 50 = 20$ milliers, soit 20 000 par tête. Selon cette mesure, les habitants du Royaume-Uni sont en moyenne six fois plus riches que les Indiens.</p>
            <p class="note">Bouge le curseur et le point : à PIB égal, plus la population est grande, plus le PIB par tête est faible.</p>`,
          visuel: { type: 'courbe', x: [5, 100], y: [0, 100], axes: ['population (millions)', 'PIB par tête (milliers)'],
            courbes: [{ f: (x, p) => p.pib / x, nom: 'PIB par tête', nomEn: .5 }],
            params: [{ id: 'pib', nom: 'PIB total (milliards)', min: 500, max: 2000, pas: 100, val: 1000 }],
            point: { x: 50, min: 5, pas: 5 },
            lecture: ({ x, y, p }) => r`PIB de $${fr(p.pib, 0)}$ milliards, $${fr(x, 0)}$ millions d'habitants : $${fr(y * 1000, 0)}$ par tête.<small>Un grand PIB total ne veut pas dire des habitants riches : tout dépend du nombre de têtes.</small>` } },
        { titre: 'Le revenu disponible, différent du PIB par tête',
          texte: r`<p class="idee">Le revenu disponible, c'est ce qu'il te reste vraiment pour dépenser, une fois les impôts payés et les aides reçues.</p>
            <div class="regle">$$\text{Revenu disponible} = \text{Revenu total} - \text{taxes} + \text{transferts gouvernementaux}$$</div>
            <p>Le revenu total regroupe salaires, profits, rentes et intérêts. Les transferts sont les sommes versées par l'État : allocations chômage, pensions d'invalidité. Le revenu disponible est le maximum qu'une personne peut dépenser sans emprunter ni vendre ses biens.</p>
            <div class="piege"><b>Piège.</b> PIB par tête $\neq$ revenu disponible. Le PIB compte aussi les biens et services fournis par l'État (éducation, armée, justice), évalués à leur coût de production. Ils ne passent pas par ton porte-monnaie.</div>`,
          lignes: [
            [r`Exemple : tu gagnes 3 000 € par mois.`, r`\text{Revenu total} = 3\,000`],
            [r`Tu paies 600 € de taxes : on les retire.`, r`3\,000 - 600 = 2\,400`],
            [r`Tu reçois 200 € de transferts : on les ajoute.`, r`2\,400 + 200 = 2\,600 \text{ euros}`],
          ],
          visuel: { type: 'schema', forme: 'colonnes', items: [
            { nom: 'PIB par tête', points: ['Production totale du pays divisée par la population', 'Un revenu moyen', `Inclut les biens et services fournis par l'État`, 'Sert à comparer les pays et les époques'] },
            { nom: 'Revenu disponible', points: ['Revenu total, moins les taxes, plus les transferts', `Ce qu'une personne peut dépenser sans emprunter`, `N'inclut pas l'éducation ou la santé fournies par l'État`, 'Mesure le niveau de vie de la personne'] },
          ] } },
        { titre: 'Deux mesures imparfaites du bien-être',
          texte: r`<p class="idee">Le revenu compte pour le bien-être, mais il ne dit pas tout.</p>
            <p>Le revenu disponible oublie :</p>
            <ul><li>la qualité de l'environnement social et physique (les amitiés, un air sain) ;</li>
            <li>le temps libre ;</li>
            <li>les biens et services qu'on n'achète pas, comme la santé et l'éducation fournies par l'État ;</li>
            <li>ce qui est produit à la maison : les repas, la garde des enfants.</li></ul>
            <p>Et une <b>moyenne</b> cache la répartition. Compare deux groupes :</p>`,
          lignes: [
            [r`Groupe A : tout le monde a 5 000 par mois.`, r`\text{moyenne} = 5\,000`],
            [r`Groupe B : une moitié a 10 000, l'autre moitié 500.`, r`\dfrac{10\,000 + 500}{2} = 5\,250`],
            [r`La moyenne de B est plus élevée. Pourtant la moitié du groupe B vit dans la pauvreté : on ne dirait pas que son bien-être est plus élevé.`, ''],
          ] },
        { titre: 'Comparer dans le temps et entre pays',
          texte: r`<p>Sur les graphiques du prof, l'axe indique « dollars de 1990 en PPA ». Deux corrections se cachent derrière.</p>
            <ul><li><b>Prix constants (PIB réel).</b> On veut mesurer les quantités produites, pas la hausse des prix. Si toutes les quantités restent identiques et que les prix montent de 2 %, le PIB nominal (aux prix du moment) augmente de 2 %, mais le PIB réel ne change pas : l'économie n'a pas crû.</li>
            <li><b>Parité de pouvoir d'achat (PPA).</b> Une correction statistique qui permet de comparer la quantité de biens et de services que des individus peuvent acheter dans des pays différents avec des devises différentes. Les prix sont en général plus élevés dans les pays riches.</li></ul>
            <p>Exemple du manuel : au taux de change courant, le PIB par tête de l'Indonésie vaut 6 % de celui de la Suède. À PPA, il en vaut 21 %.</p>
            <p class="note">Ce point vient du manuel (rubrique « Einstein »). Les diapositives ne le développent pas, mais leurs graphiques l'utilisent.</p>` },
        { titre: 'À toi',
          question: { enonce: r`Une personne a un revenu total de 2 000 €, paie 400 € de taxes et reçoit 100 € de transferts. Son revenu disponible est de :`, choix: ['1 700 €', '1 500 €', '2 300 €'], bonne: 0,
            pourquoi: [r`$2\,000 - 400 + 100 = 1\,700$ : on retire les taxes, on ajoute les transferts.`,
              r`Tu as soustrait les transferts. Ce sont des sommes <b>reçues</b> de l'État : on les ajoute.`,
              r`Tu as inversé les signes : les taxes se retirent, les transferts s'ajoutent.`] } },
      ],
      formules: [
        { titre: 'Produit intérieur brut (PIB)', quand: `Une mesure de la valeur marchande de la production de biens et services finaux dans l'économie au cours d'une période. Les biens intermédiaires sont exclus pour éviter de compter en double.`, mots: 'PIB produit intérieur brut définition biens finaux intermédiaires' },
        { tex: r`\text{PIB par tête} = \dfrac{\text{PIB}}{\text{population}}`, quand: `Le revenu moyen des habitants. Sert à comparer le niveau de vie entre pays et entre époques.`, mots: 'PIB par tête habitant revenu moyen population' },
        { tex: r`\text{Revenu disponible} = \text{Revenu total} - \text{taxes} + \text{transferts}`, quand: `Ce qu'une personne peut dépenser sans emprunter. Différent du PIB par tête, qui inclut les services fournis par l'État.`, mots: 'revenu disponible taxes impôts transferts' },
        { titre: 'Mesures imparfaites du bien-être', quand: `PIB par tête et revenu disponible oublient le temps libre, la qualité de l'environnement, la production domestique. Une moyenne cache la répartition des revenus.`, mots: 'bien-être limites PIB moyenne répartition' },
        { titre: 'PIB réel et PPA', quand: `PIB réel : à prix constants, pour mesurer les quantités et pas la hausse des prix. PPA : correction pour comparer ce qu'on peut acheter dans des pays aux prix et devises différents.`, mots: 'nominal réel prix constants PPA parité pouvoir achat' },
      ],
      cartes: [
        { recto: r`Que mesure le PIB ?`, verso: r`La valeur marchande de la production de biens et services <b>finaux</b> dans l'économie au cours d'une période.` },
        { recto: r`Pourquoi exclut-on les biens intermédiaires du PIB ?`, verso: r`Pour éviter de compter en double : leur valeur est déjà dans le prix du bien final.` },
        { recto: r`Comment obtient-on le PIB par tête ?`, verso: r`PIB divisé par la population. C'est un revenu moyen.` },
        { recto: r`Revenu disponible = ?`, verso: r`Revenu total $-$ taxes $+$ transferts gouvernementaux.` },
        { recto: r`Qu'est-ce que le PIB contient et que le revenu disponible ne contient pas ?`, verso: r`Les biens et services fournis par l'État : éducation, armée, justice.` },
        { recto: r`Cite deux choses que le revenu ne mesure pas.`, verso: r`Le temps libre, la qualité de l'environnement, les amitiés, la production faite à la maison.` },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'crosse', nom: 'La crosse de hockey',
      etapes: [
        { titre: 'Pourquoi « crosse de hockey » ?',
          texte: r`<p class="idee">Une crosse de hockey, c'est un long manche droit qui se termine par un coude vers le haut. La courbe du PIB par tête a cette forme.</p>
            <div class="regle">Les courbes en « crosse de hockey » représentent la croissance rapide et soutenue du PIB par tête vécue par différents pays à travers le monde.</div>
            <p>Elles enseignent deux choses. Pendant très longtemps, les niveaux de vie n'ont pas augmenté de façon durable. Et quand la croissance durable s'est installée, ce fut à des moments différents selon les pays.</p>`,
          visuel: { type: 'schema', forme: 'etapes', titre: 'Les trois parties de la courbe', items: [
            { nom: 'Le manche : des siècles à plat', detail: r`De l'an 1000 jusqu'au décollage, le PIB par tête ne progresse pas de manière soutenue.` },
            { nom: 'La charnière : le décollage', detail: r`Le prof dit « charnière », le manuel dit « coude ». C'est le moment où la croissance soutenue démarre.` },
            { nom: 'La montée : croissance rapide et soutenue', detail: r`Chaque génération devient nettement plus riche que la précédente.` },
          ] } },
        { titre: 'La figure 1.1a : cinq crosses de hockey',
          texte: r`<p>C'est le graphique d'ouverture du prof. <b>Ce qu'il mesure :</b> le PIB par tête (le revenu moyen par habitant), en dollars de 1990, pour cinq pays, de l'an 1000 à 2015. L'axe vertical est une <b>échelle ordinaire</b> : l'axe est gradué en milliers de dollars et chaque graduation ajoute 5 000 dollars.</p>
            <p><b>La tendance :</b> pendant sept siècles, les cinq courbes rampent sous 2 000 dollars. <b>La rupture :</b> la courbe britannique se redresse au 19e siècle, celles du Japon et de l'Italie au 20e siècle, celles de la Chine et de l'Inde à la toute fin. En 2015, la Grande-Bretagne dépasse 25 000 dollars ; l'Inde reste vers 4 000.</p>
            <div class="regle">Lire une crosse : un long manche plat (pas de croissance soutenue), un coude (le décollage), puis une montée presque verticale. Des coudes à des dates différentes : c'est l'origine des écarts de revenu entre pays aujourd'hui.</div>
            <p class="note">Fais glisser le point le long de la courbe britannique : la lecture donne les cinq pays à la même date. Valeurs arrondies relevées sur la figure.</p>`,
          visuel: pibOrdinaire({ point: { x: 1900, min: 1000, max: 2015, pas: 5 },
            lecture: ({ x }) => `${an(x)} : ${valeursPIB(x)}.` + pied('Figure 1.1a, échelle ordinaire', SRC_PIB) }) },
        { titre: 'Le taux de croissance',
          texte: r`<p class="idee">Le taux de croissance dit de combien une grandeur a changé, en proportion de sa valeur de départ.</p>
            <div class="regle">$$\text{taux de croissance} = \dfrac{\text{variation}}{\text{valeur initiale}} = \dfrac{\text{valeur finale} - \text{valeur initiale}}{\text{valeur initiale}}$$</div>
            <p>Exemple du manuel : le PIB par tête de la Grande-Bretagne vaut 21 046 dollars en 2000 et 21 567 dollars en 2001.</p>`,
          lignes: [
            [r`On calcule la variation.`, r`21\,567 - 21\,046 = 521`],
            [r`On la divise par la valeur de départ, celle de 2000.`, r`\dfrac{521}{21\,046} \approx 0{,}025`],
            [r`On l'écrit en pourcentage.`, r`0{,}025 = 2{,}5\,\%`],
            [r`Version de tête : de 20 000 à 21 000, la variation est 1 000, et 1 000 sur 20 000 font 5 %.`, r`\dfrac{1\,000}{20\,000} = 5\,\%`],
          ] },
        { titre: 'Deux pièges sur le taux de croissance',
          texte: r`<div class="piege"><b>Piège 1.</b> On divise par la valeur <b>initiale</b>, jamais par la valeur finale.</div>
            <div class="piege"><b>Piège 2.</b> Si la valeur baisse, le taux est <b>négatif</b>. Le PIB par tête de la Grèce passe de 22 494 dollars en 2012 à 21 966 dollars en 2013 : la variation est $-528$, et $-528 \div 22\,494 \approx -2{,}35\,\%$.</div>
            <p>Ne confonds pas non plus <b>niveau</b> et <b>taux de croissance</b> : ce sont deux questions différentes.</p>`,
          visuel: { type: 'schema', forme: 'colonnes', items: [
            { nom: 'Niveau', points: ['Combien ? Exemple : 21 046 dollars par tête', 'Dit qui est le plus riche', 'Se lit sur une échelle ordinaire'] },
            { nom: 'Taux de croissance', points: ['À quelle vitesse ça change ? Exemple : 2,5 % par an', `Dit qui s'enrichit le plus vite`, 'Se compare sur une échelle de rapport'] },
          ] } },
        { titre: 'Un taux constant sur une échelle ordinaire',
          texte: r`<p class="idee">Avec un taux constant, on ajoute chaque année le même <b>pourcentage</b>, pas le même montant. Le montant ajouté grossit donc d'année en année.</p>
            <p>Voici un pays imaginaire qui part de 1 000 dollars par tête. Sur une échelle ordinaire, sa courbe se redresse de plus en plus : difficile de dire à l'œil si le taux change.</p>
            <p class="note">Fais varier le taux, puis déplace le point.</p>`,
          visuel: { type: 'courbe', x: [0, 100], y: [0, 20000], axes: ['années', 'PIB par tête'],
            courbes: [{ f: niveau, nom: 'échelle ordinaire' }], params: reglageTaux, point: { x: 50, pas: 5 },
            lecture: ({ x, y, p }) => r`Après $${fr(x, 0)}$ ans à $${fr(p.g, 1)}\,\%$ par an, $1\,000$ dollars sont devenus $${fr(y, 0)}$ dollars.<small>Le taux ne change pas, pourtant la courbe se cabre : le même pourcentage s'applique à un montant de plus en plus gros.</small>` } },
        { titre: 'Le même pays sur une échelle de rapport',
          texte: r`<p class="idee">Sur une échelle de rapport, chaque graduation vers le haut <b>double</b> la valeur : 250, 500, 1 000, 2 000… C'est l'échelle du graphique « Taux de croissance du PIB » du prof.</p>
            <div class="regle">Sur une échelle de rapport, une série qui croît à taux constant est une <b>droite</b>. Plus la droite est pentue, plus le taux de croissance est élevé.</div>
            <p>Doubler de 500 à 1 000 en un siècle donne la même pente que doubler de 2 000 à 4 000. Si le revenu quadruple au lieu de doubler, la droite est deux fois plus pentue.</p>
            <p>Le facteur peut changer d'un graphique à l'autre : sur celui de la lumière, chaque graduation multiplie par 10 (10, 100, 1 000…). Le principe reste le même : un même écart vertical représente toujours une même multiplication.</p>
            <p class="note">Ici l'axe vertical compte les doublements : 0 pour 1 000 dollars, 1 pour 2 000, 2 pour 4 000, 3 pour 8 000.</p>`,
          visuel: { type: 'courbe', x: [0, 100], y: [0, 4.5], axes: ['années', 'nombre de doublements'],
            courbes: [{ f: doublements, nom: 'échelle de rapport' }], params: reglageTaux, point: { x: 50, pas: 5 },
            lecture: ({ x, y, p }) => r`Après $${fr(x, 0)}$ ans à $${fr(p.g, 1)}\,\%$ par an : $${fr(y, 1)}$ doublement(s), le revenu a été multiplié par $${fr(Math.pow(2, y), 1)}$.<small>Taux constant : une droite. Taux plus élevé : une droite plus pentue.</small>` } },
        { titre: 'La figure 1.1b : les mêmes données en échelle de rapport',
          texte: r`<p>La diapositive « Taux de croissance du PIB » reprend les cinq pays avec une <b>échelle de rapport</b> : chaque graduation double la valeur (250, 500, 1 000… 32 000 dollars).</p>
            <p class="note">Ici l'axe compte les doublements depuis 250 dollars : 0 = 250, 1 = 500, 2 = 1 000, 3 = 2 000, 4 = 4 000, 5 = 8 000, 6 = 16 000, 7 = 32 000 dollars. Ce sont les mêmes courbes que sur la diapositive.</p>
            <p class="note">Attention : sur la diapositive, les dates de l'axe horizontal sont mal placées. Les courbes s'y arrêtent face à « 1980 » environ, alors que les données vont jusqu'en 2015. Ici, chaque point est à sa vraie date. Au partiel, pour les dates de décollage, cite celles du cours : Grande-Bretagne vers 1650, Japon vers 1870, Chine et Inde dans la deuxième moitié du XXe siècle.</p>
            <p><b>Ce qui devient lisible :</b> les bas niveaux. En l'an 1000, la Chine et l'Italie (vers 1 400 dollars) sont plus riches par tête que la Grande-Bretagne (vers 750 dollars). La Grande-Bretagne monte dès la fin du 17e siècle (le cours dit « vers 1650 »), bien avant les autres.</p>
            <p><b>Ce qu'on lit maintenant : la pente, c'est le taux de croissance.</b> La pente britannique après 1800 est régulière et modérée. Celle du Japon de 1950 à 1973 est bien plus raide : un taux bien plus élevé. Celle de la Chine après 1980 aussi.</p>
            <div class="piege"><b>Piège.</b> Sur l'échelle ordinaire, la courbe chinoise récente semble « exploser » plus que les autres. Sur l'échelle de rapport, on voit un taux élevé appliqué à un niveau encore bien plus bas que celui de la Grande-Bretagne. Le niveau se lit à la hauteur, le taux à la pente.</div>`,
          visuel: pibRapport({ point: { x: 1900, min: 1000, max: 2015, pas: 5 },
            lecture: ({ x }) => `${an(x)} : ${valeursPIB(x)}.` + pied('Figure 1.1b, échelle de rapport : 0 = 250 dollars, chaque graduation double', SRC_PIB) }) },
        { titre: 'Le décollage n\'a pas eu lieu partout en même temps',
          texte: r`<p>Sur l'échelle de rapport du prof, on voit la charnière de chaque pays.</p>
            <p>Dans certaines économies, les améliorations significatives des niveaux de vie n'ont pas eu lieu avant d'avoir obtenu l'indépendance de pays européens. Le PIB par tête de l'Inde a même chuté sous l'Empire colonial britannique. Dans les dernières années de cette domination, qui a pris fin en 1947, un enfant né en Inde avait une espérance de vie de 27 ans ; un demi-siècle plus tard, elle atteignait 65 ans.</p>
            <div class="piege"><b>Piège : trois dates à ne pas mélanger.</b> La diapositive d'ouverture parle d'une croissance rapide et soutenue des standards de vie moyens depuis <b>1700</b>. La croissance soutenue de la Grande-Bretagne a démarré <b>vers 1650</b> (diapositive « Dynamique de la croissance »). Et la charnière de sa « crosse » est placée <b>au milieu du 18e siècle</b>, en même temps que les progrès scientifiques (diapositive « La révolution technologique »). Au partiel, reprends la date de la phrase qu'on te cite.</div>`,
          visuel: { type: 'schema', forme: 'etapes', titre: 'Dynamique de la croissance', items: [
            { nom: 'Grande-Bretagne : vers 1650', detail: r`Premier pays à connaître une croissance soutenue. Sa charnière est moins abrupte que celle des autres pays.` },
            { nom: 'Japon : vers 1870', detail: r`Un coude plus marqué. Les taux de croissance récents du Japon et de la Chine ont été plus élevés qu'ailleurs.` },
            { nom: 'Chine et Inde : deuxième moitié du XXe siècle', detail: r`La Chine avait été plus riche que la Grande-Bretagne par le passé. Au milieu du 20e siècle, son PIB par tête valait moins de 7 % de celui de la Grande-Bretagne.` },
          ] } },
        { titre: 'À toi',
          question: { enonce: r`Le PIB par tête d'un pays passe de 10 000 à 10 500 dollars en un an. Son taux de croissance est de :`, choix: ['5 %', '0,5 %', '105 %'], bonne: 0,
            pourquoi: [r`Variation : 500. Valeur initiale : 10 000. $500 \div 10\,000 = 0{,}05 = 5\,\%$.`,
              r`Erreur de virgule : $500 \div 10\,000 = 0{,}05$, et $0{,}05$ s'écrit 5 %, pas 0,5 %.`,
              r`105 % est le rapport entre la valeur finale et la valeur initiale. Le taux de croissance ne garde que la <b>variation</b> : 5 %.`] } },
      ],
      formules: [
        { tex: r`\text{taux de croissance} = \dfrac{\text{valeur finale} - \text{valeur initiale}}{\text{valeur initiale}}`, quand: `Mesurer une évolution en pourcentage. On divise toujours par la valeur initiale. Négatif si la valeur baisse.`, mots: 'taux croissance variation pourcentage' },
        { titre: 'Croissance en « crosse de hockey »', quand: `Des siècles sans croissance soutenue, puis une croissance rapide et soutenue du PIB par tête, à partir d'une charnière (coude).`, mots: 'crosse hockey charnière coude décollage' },
        { titre: 'Échelle de rapport', quand: `Chaque graduation multiplie la valeur par un même nombre : elle la double sur le graphique du PIB par tête (250, 500, 1 000…), elle la multiplie par 10 sur celui de la lumière. Un taux de croissance constant y dessine une droite ; une droite plus pentue signifie un taux plus élevé. Sert à comparer des taux de croissance.`, mots: 'échelle rapport logarithmique droite pente taux' },
        { titre: 'Niveau ou taux de croissance', quand: `Niveau : combien (qui est le plus riche), échelle ordinaire. Taux : à quelle vitesse (qui s'enrichit le plus vite), échelle de rapport.`, mots: 'niveau taux confusion échelle linéaire' },
        { titre: 'Dates du décollage', quand: `Grande-Bretagne vers 1650 (la première). Japon vers 1870. Chine et Inde : deuxième moitié du XXe siècle.`, mots: 'décollage dates Grande-Bretagne Japon Chine Inde 1650 1870' },
      ],
      cartes: [
        { recto: r`Formule du taux de croissance ?`, verso: r`$\dfrac{\text{valeur finale} - \text{valeur initiale}}{\text{valeur initiale}}$` },
        { recto: r`Sur une échelle de rapport, que donne une croissance à taux constant ?`, verso: r`Une droite. Plus elle est pentue, plus le taux est élevé.` },
        { recto: r`Quel pays a connu le premier une croissance soutenue, et quand ?`, verso: r`La Grande-Bretagne, vers 1650.` },
        { recto: r`Quand la croissance soutenue a-t-elle démarré au Japon ?`, verso: r`Vers 1870.` },
        { recto: r`Quand la charnière a-t-elle eu lieu pour la Chine et l'Inde ?`, verso: r`Dans la deuxième moitié du XXe siècle.` },
        { recto: r`De 20 000 à 21 000 : quel taux de croissance ?`, verso: r`$1\,000 \div 20\,000 = 5\,\%$.` },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'technologie', nom: 'La révolution technologique',
      etapes: [
        { titre: 'Qu\'est-ce qui a fait décoller les niveaux de vie ?',
          texte: r`<p class="idee">On a appris à produire beaucoup plus avec la même heure de travail.</p>
            <p>Des progrès scientifiques remarquables ont eu lieu plus ou moins en même temps que la charnière de la « crosse » de la Grande-Bretagne, au milieu du 18e siècle.</p>
            <div class="regle">En réduisant la quantité d'effort-travail nécessaire pour produire ce dont nous avons besoin, les changements technologiques ont permis d'augmenter notre niveau de vie significativement.</div>`,
          visuel: { type: 'schema', forme: 'etapes', titre: 'Du progrès technique au niveau de vie', items: [
            { nom: 'Changement technologique', detail: r`Une nouvelle façon de produire apparaît : nouvelle méthode, nouvelle machine, nouvelle idée.` },
            { nom: `Moins d'effort-travail par unité produite`, detail: r`Il faut moins de temps de travail pour produire la même chose. Exemple du manuel : le temps nécessaire pour fabriquer une paire de chaussures a été divisé par deux en quelques décennies.` },
            { nom: 'La productivité du travail augmente', detail: r`Chaque heure de travail produit davantage.` },
            { nom: 'Le niveau de vie augmente', detail: r`Avec le même travail, on dispose de plus de biens et de services.` },
          ] } },
        { titre: 'Une technologie est une recette',
          texte: r`<div class="regle"><b>Technologie :</b> description d'un processus utilisant un ensemble de matières premières et autres inputs, dont le travail de personnes ou de machines, à des fins de production.</div>
            <p>Pense à une recette de gâteau : elle dit comment combiner les inputs (farine, travail du pâtissier, four) pour obtenir l'output (le gâteau). Une autre technologie pour le même gâteau : une usine avec des machines.</p>
            <p><b>Progrès technologique</b> (manuel) : un changement de technologie qui réduit la quantité de ressources (travail, machines, terres, énergie, temps) requises pour produire une quantité donnée.</p>
            <div class="piege"><b>Piège.</b> En économie, la technologie n'est pas la machine. C'est le procédé, la manière de produire.</div>`,
          visuel: { type: 'schema', forme: 'colonnes', items: [
            { nom: 'Langage courant', points: ['Les machines, les outils, les équipements', 'Un objet : un ordinateur, un robot'] },
            { nom: 'En économie', points: ['Un processus de production', 'Des inputs (matières, travail, machines) transformés en output', 'Une recette'] },
          ] } },
        { titre: 'La révolution industrielle',
          texte: r`<div class="regle"><b>Révolution industrielle :</b> une vague de progrès technologiques débutant en Grande-Bretagne au 18e siècle, qui ont transformé une économie agraire et artisanale en une économie commerciale et industrielle.</div>
            <p>Avant, les techniques artisanales se transmettaient de génération en génération et changeaient très lentement. Puis des technologies nouvelles sont arrivées dans le textile, l'énergie et les transports.</p>
            <p>Le mouvement ne s'est jamais arrêté : machine à vapeur, électricité, canaux, chemins de fer, automobile, puis information et communication. Le manuel parle de <b>révolution technologique permanente</b> : le temps nécessaire pour produire la plupart des biens diminue de génération en génération.</p>` },
        { titre: 'L\'exemple de la lumière',
          texte: r`<p class="idee">Combien de lumière obtient-on avec une heure de travail ? C'est la productivité du travail dans la production de lumière, mesurée en lumens-heures (lm-h) par heure de travail.</p>
            <div class="regle">De nos jours, la productivité du travail dans la production de lumière est un demi-million de fois plus grande que pour nos ancêtres autour de leurs feux de camp.</div>
            <p>Sur le graphique du prof (échelle de rapport), la courbe est presque plate pendant 100 000 ans, puis verticale après 1800 : encore une crosse de hockey.</p>`,
          visuel: { type: 'schema', forme: 'etapes', titre: 'Lumière produite par heure de travail', items: [
            { nom: 'Feu de camp', detail: r`Environ 17 lm-h pour une heure de travail (ramasser le bois, entretenir le feu).` },
            { nom: 'Lampe à huile, il y a 40 000 ans', detail: r`La lampe à huile animale donne 20 lm-h pour la même heure de travail.` },
            { nom: 'Babylone, 1750 av. J.-C.', detail: r`Une lampe améliorée à l'huile de sésame : 24 lm-h. Le progrès est très lent.` },
            { nom: 'Chandelles de suif, début des années 1800', detail: r`Environ 9 fois plus de lumière par heure de travail que les lampes à huile animale.` },
            { nom: 'Ampoule fluocompacte, 1992', detail: r`Environ 45 000 fois plus efficace que les éclairages d'il y a deux siècles.` },
            { nom: `Aujourd'hui`, detail: r`500 000 fois plus de lumière par heure de travail qu'autour du feu de camp.` },
          ] } },
        { titre: 'Lire le graphique de la lumière',
          texte: r`<p><b>Ce qu'il mesure :</b> les lumens-heures (lm-h) de lumière obtenus pour une heure de travail. En abscisse, le temps compté en années avant aujourd'hui, de 100 000 ans à 0. L'axe vertical est une <b>échelle de rapport</b> où chaque graduation multiplie par 10 : on trace la puissance de 10, donc 1 = 10 lm-h, 2 = 100, 3 = 1 000… 7 = 10 millions.</p>
            <p><b>La tendance :</b> presque plate pendant près de 100 000 ans : 17 lm-h au feu de camp, 20 avec la lampe à huile il y a 40 000 ans, 24 à Babylone en 1750 av. J.-C. <b>La rupture :</b> après 1800, la courbe devient verticale, jusqu'à environ 8,5 millions de lm-h en 1992.</p>
            <div class="regle">Une heure de travail donne aujourd'hui un demi-million de fois plus de lumière qu'autour du feu de camp ($17 \times 500\,000 = 8{,}5$ millions). C'est la productivité du travail qui décolle, grâce au progrès technologique : encore une crosse de hockey.</div>
            <p class="note">Les points de 1800 et de 1992 sont si proches dans le temps qu'ils se confondent avec la verticale. L'écran suivant agrandit ces deux siècles.</p>`,
          visuel: lumiere() },
        { titre: 'Zoom sur 1800-1992',
          texte: r`<p>La diapositive agrandit ces deux siècles dans un médaillon. Même échelle de rapport : chaque graduation multiplie par 10.</p>
            <p><b>Lecture :</b> environ 160 lm-h en 1800, à peine plus en 1846. Puis la courbe grimpe : environ 3 000 en 1876, 78 000 en 1920, 1,7 million en 1990, 8,5 millions en 1992. Entre 1855 et 1920, elle gagne une graduation tous les 25 à 30 ans : la productivité est multipliée par 10 en une génération.</p>
            <p>Le dernier bond, de 1990 à 1992, est celui de l'ampoule fluocompacte : environ 45 000 fois plus efficace que les éclairages d'il y a deux siècles.</p>
            <div class="piege"><b>Piège.</b> Une droite qui monte sur une échelle de rapport ne veut pas dire une hausse « de même montant » chaque année : elle veut dire une hausse au même <b>taux</b>, donc des montants de plus en plus gros.</div>
            <p class="note">Fais glisser le point pour lire une date.</p>`,
          visuel: lumiereZoom({ point: { x: 1920, min: 1800, max: 1992, pas: 1 },
            lecture: ({ x, y }) => `${an(x)} : environ ${nb(rond(10 ** y), 0)} lm-h par heure de travail.` + pied('Figure 1.3, médaillon, échelle de rapport', SRC_LUM) }) },
        { titre: 'Un monde connecté',
          texte: r`<p class="idee">Le progrès technique a aussi grandement amélioré la vitesse à laquelle circule l'information, rendant le monde plus connecté.</p>
            <p>Le graphique mesure la vitesse de l'actualité en miles par heure (mph) : on compare la date d'un événement et la date où il est connu ailleurs. Pendant des siècles, les nouvelles avancent à 1 mph. Tout s'accélère au 19e siècle.</p>`,
          visuel: { type: 'schema', forme: 'etapes', titre: `Vitesse de l'actualité`, items: [
            { nom: 'Années 50 à 222 : 1 mph', detail: r`Entre l'Égypte et l'Italie.` },
            { nom: '1500 : 1 mph', detail: r`Entre Venise et Damas, Alexandrie, Lisbonne et Palerme. Aucun progrès en plus de mille ans.` },
            { nom: '1805 : 2,7 mph', detail: r`La nouvelle de la bataille de Trafalgar, au large de l'Espagne, arrive à Londres.` },
            { nom: '1857 : 3,7 mph', detail: r`La nouvelle d'une mutinerie indienne arrive à Londres depuis Delhi.` },
            { nom: '1860 : 7 mph', detail: r`La nouvelle de l'élection de Lincoln atteint la côte ouest des États-Unis depuis Washington.` },
            { nom: '1865 : 12 mph', detail: r`La nouvelle de l'assassinat de Lincoln traverse les États-Unis. Un an plus tard, un câble transatlantique relie New York et Londres en quelques minutes.` },
          ] } },
        { titre: "Lire le graphique de la vitesse de l'actualité",
          texte: r`<p><b>Ce qu'il mesure :</b> la vitesse à laquelle une nouvelle voyage, en miles par heure (mph), de l'an 1000 à 1865. Échelle ordinaire : chaque graduation ajoute 2 mph.</p>
            <p><b>La tendance :</b> une ligne plate à 1 mph pendant huit siècles. En 1500, une nouvelle ne va pas plus vite qu'entre l'Égypte et l'Italie dans l'Antiquité. <b>La rupture :</b> des marches au 19e siècle : 2,7 mph en 1805, 3,7 en 1857, 7 en 1860, 12 en 1865.</p>
            <div class="regle">La forme en marches dit que le progrès arrive par sauts, tous concentrés au 19e siècle. De 1805 à 1865, la vitesse est multipliée par plus de 4 ($12 \div 2{,}7 \approx 4{,}4$) ; en 1866, le câble transatlantique fait passer l'information en quelques minutes : la courbe sortirait du graphique.</div>
            <p class="note">Fais glisser le point pour lire la vitesse à une date.</p>`,
          visuel: nouvelles({ point: { x: 1805, min: 1000, max: 1865, pas: 1 },
            lecture: ({ x, y }) => `${an(x)} : ${nb(y, 1)} mph.` + pied('Figure 1.4', SRC_NEWS) }) },
        { titre: 'À toi',
          question: { enonce: r`Au sens du cours, laquelle de ces situations est un progrès technologique ?`, choix: [r`produire autant de chaussures avec deux fois moins d'heures de travail`, r`embaucher deux fois plus d'ouvriers pour produire deux fois plus de chaussures`, r`vendre les mêmes chaussures deux fois plus cher`], bonne: 0,
            pourquoi: [r`Le progrès technologique réduit la quantité de ressources (ici le travail) nécessaire pour une production donnée.`,
              r`On produit plus, mais avec autant de travail par chaussure : le procédé n'a pas changé.`,
              r`Un prix plus élevé ne change rien à la manière de produire : aucune ressource n'est économisée.`] } },
      ],
      formules: [
        { titre: 'Technologie', quand: `Description d'un processus utilisant un ensemble de matières premières et autres inputs, dont le travail de personnes ou de machines, à des fins de production.`, mots: 'technologie définition processus inputs' },
        { titre: 'Progrès technologique', quand: `Un changement de technologie qui réduit la quantité de ressources (travail, machines, terres, énergie, temps) requises pour produire une quantité donnée.`, mots: 'progrès technologique changement ressources' },
        { titre: 'Révolution industrielle', quand: `Une vague de progrès technologiques débutant en Grande-Bretagne au 18e siècle, qui ont transformé une économie agraire et artisanale en une économie commerciale et industrielle.`, mots: 'révolution industrielle Grande-Bretagne 18e définition' },
        { titre: 'Productivité du travail', quand: `Ce que produit une heure de travail. Pour la lumière : un demi-million de fois plus grande aujourd'hui qu'autour d'un feu de camp.`, mots: 'productivité travail lumière lumens' },
        { titre: 'Un monde connecté', quand: `Le progrès technique a accéléré la circulation de l'information : 1 mph pendant des siècles, 12 mph en 1865, puis quelques minutes par câble.`, mots: 'information vitesse connecté actualité' },
      ],
      cartes: [
        { recto: r`Qu'est-ce qu'une technologie, en économie ?`, verso: r`La description d'un processus qui utilise des matières premières et d'autres inputs (dont le travail de personnes ou de machines) à des fins de production.` },
        { recto: r`Où et quand la révolution industrielle a-t-elle commencé ?`, verso: r`En Grande-Bretagne, au 18e siècle.` },
        { recto: r`Qu'a transformé la révolution industrielle ?`, verso: r`Une économie agraire et artisanale en une économie commerciale et industrielle.` },
        { recto: r`Comment le changement technologique augmente-t-il le niveau de vie ?`, verso: r`Il réduit la quantité d'effort-travail nécessaire pour produire ce dont nous avons besoin.` },
        { recto: r`Productivité du travail pour la lumière : aujourd'hui par rapport au feu de camp ?`, verso: r`Un demi-million de fois plus grande.` },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'environnement', nom: 'Les conséquences environnementales',
      etapes: [
        { titre: 'L\'autre face de la croissance',
          texte: r`<p class="idee">La production accrue et la croissance de la population agissent sur l'environnement.</p>
            <p>Longtemps, on a traité les ressources naturelles comme gratuites et illimitées. Mais plus la production augmente, plus on puise dans ces ressources et plus on dégrade l'air, l'eau, les sols et le climat.</p>`,
          visuel: { type: 'schema', forme: 'colonnes', items: [
            { nom: 'Impacts globaux', points: ['Changements climatiques', 'Touchent toute la planète', `Liés au CO2 émis en brûlant charbon, pétrole et gaz`] },
            { nom: 'Impacts locaux', points: ['Pollution dans les villes (maladies respiratoires)', 'Déforestation', `Épuisement des nappes d'eau potable et des stocks de poissons`] },
          ] } },
        { titre: 'Ce que montre la courbe des températures',
          texte: r`<p><b>Ce qu'il mesure :</b> l'écart de température de l'hémisphère Nord par rapport à la moyenne de 1961 à 1990, en °C, de l'an 1000 à 2006. Un 0 veut dire « comme la moyenne 1961-1990 », pas 0 °C ; $-0{,}4$ veut dire 0,4 °C de moins que cette moyenne.</p>
            <p><b>La tendance :</b> pendant neuf siècles, la courbe oscille entre 0 et $-0{,}6$ °C environ, avec des creux vers 1460, vers 1700, vers 1815 et vers 1840. <b>La rupture :</b> au 20e siècle, elle remonte brutalement, jusqu'à environ $+0{,}6$ °C en 2006. Sa forme rappelle la crosse de hockey.</p>
            <p class="note">Les petites variations d'une décennie à l'autre ont d'autres causes, comme les éruptions volcaniques : 1816 fut « l'année sans été ». Fais glisser le point ; valeurs arrondies relevées sur la courbe lissée de la diapositive.</p>`,
          visuel: temperatures({ point: { x: 1900, min: 1000, max: 2006, pas: 1 },
            lecture: ({ x, y }) => `${an(x)} : ${signe(y)} °C par rapport à la moyenne 1961-1990.` + pied('Figure 1.6b', SRC_TEMP) }) },
        { titre: 'De la production au climat',
          texte: r`<p>Ce qui fait remonter la courbe au 20e siècle : une chaîne de quatre maillons. Clique sur chacun.</p>`,
          visuel: { type: 'schema', forme: 'etapes', titre: 'De la production au climat', items: [
            { nom: 'On brûle des énergies fossiles', detail: r`Charbon, pétrole, gaz naturel : les technologies de la révolution industrielle en dépendent.` },
            { nom: 'Les émissions de CO2 explosent', detail: r`Elles augmentent de manière considérable depuis 1800.` },
            { nom: `Le CO2 s'accumule dans l'atmosphère`, detail: r`Après plusieurs siècles de stabilité, la concentration de ce gaz à effet de serre augmente nettement au 20e siècle.` },
            { nom: 'Les températures montent', detail: r`Depuis 1900, les températures moyennes augmentent. Conséquences probables : fonte des glaces, montée du niveau de la mer, dérèglement des saisons des pluies.` },
          ] } },
        { titre: 'Deux causes, pas une seule',
          texte: r`<div class="regle">Ces effets résultent à la fois de <b>l'expansion de l'économie</b> et de <b>la manière dont l'économie est organisée</b>.</div>
            <div class="piege"><b>Piège.</b> Ne réponds pas seulement « parce qu'on produit plus ». Le cours donne deux causes : la taille de l'économie, et son organisation.</div>
            <p>La relation va dans les deux sens : on utilise la nature pour produire, et la production abîme la nature, donc sa capacité à soutenir la production future.</p>`,
          visuel: { type: 'schema', forme: 'colonnes', items: [
            { nom: `L'expansion de l'économie`, points: ['Illustrée par la croissance de la production totale', 'Plus de production : plus de ressources utilisées, plus de rejets'] },
            { nom: `La manière dont l'économie est organisée`, points: [`Qu'est-ce qui est valorisé et conservé ?`, 'Deux économies de même taille peuvent polluer très différemment'] },
          ] } },
        { titre: 'La technologie fait aussi partie de la solution',
          texte: r`<p class="idee">La révolution technologique permanente pourrait aussi faire partie de la solution, en rendant possible une utilisation plus économe des ressources.</p>
            <p>Retour à la lumière : le progrès a permis de produire davantage de lumière avec moins de chaleur. On économise donc le bois ou les combustibles fossiles qui servaient à produire cette chaleur.</p>
            <p>Les progrès actuels peuvent aussi permettre de recourir davantage au vent, au soleil et aux autres énergies renouvelables.</p>
            <p class="note">Nuance du manuel : c'est cette même révolution technologique qui a débouché sur la dépendance aux énergies fossiles.</p>` },
        { titre: 'Quatre crosses de hockey',
          texte: r`<p>La même forme (longue stagnation, puis accélération brutale) revient pour quatre grandeurs.</p>`,
          visuel: { type: 'schema', forme: 'etapes', titre: 'Ce qui a décollé', items: [
            { nom: 'Le PIB par tête', detail: r`Les niveaux de vie moyens.` },
            { nom: 'La productivité du travail', detail: r`Exemple : la lumière produite par heure de travail.` },
            { nom: 'La connectivité du monde', detail: r`La vitesse à laquelle circule l'information.` },
            { nom: `L'impact sur l'environnement`, detail: r`Les émissions de carbone et le changement climatique : la conséquence négative de la croissance.` },
          ] } },
        { titre: 'À toi',
          question: { enonce: r`Selon le cours, les conséquences environnementales résultent :`, choix: [r`à la fois de l'expansion de l'économie et de la manière dont elle est organisée`, r`uniquement de la croissance de la production totale`, r`uniquement des éruptions volcaniques`], bonne: 0,
            pourquoi: [r`Deux causes : la taille de l'économie, et son organisation (ce qui est valorisé et conservé).`,
              r`Il manque la moitié de la réponse : la manière dont l'économie est organisée compte aussi.`,
              r`Les volcans expliquent des variations passagères, pas la hausse du 20e siècle, due aux émissions de gaz à effet de serre.`] } },
      ],
      formules: [
        { titre: 'Impacts globaux et locaux', quand: `Globaux : changements climatiques. Locaux : pollution dans les villes, déforestation.`, mots: 'environnement impacts global local climat pollution déforestation' },
        { titre: 'Les deux causes', quand: `Les effets sur l'environnement résultent de l'expansion de l'économie (croissance de la production totale) et de la manière dont l'économie est organisée (ce qui est valorisé et conservé).`, mots: 'causes environnement expansion organisation' },
        { titre: 'La technologie comme solution', quand: `La révolution technologique permanente pourrait faire partie de la solution, en rendant possible une utilisation plus économe des ressources.`, mots: 'solution technologie ressources renouvelables' },
        { titre: 'Du CO2 au climat', quand: `Énergies fossiles brûlées, émissions de CO2 en forte hausse depuis 1800, davantage de CO2 dans l'atmosphère, températures moyennes en hausse depuis 1900.`, mots: 'CO2 fossiles température climat chaîne' },
      ],
      cartes: [
        { recto: r`Qu'est-ce qui agit sur l'environnement, selon le cours ?`, verso: r`La production accrue et la croissance de la population.` },
        { recto: r`Donne un impact global et deux impacts locaux.`, verso: r`Global : les changements climatiques. Locaux : la pollution dans les villes, la déforestation.` },
        { recto: r`De quelles deux causes résultent les effets sur l'environnement ?`, verso: r`L'expansion de l'économie, et la manière dont l'économie est organisée.` },
        { recto: r`Pourquoi la technologie peut-elle faire partie de la solution ?`, verso: r`Elle rend possible une utilisation plus économe des ressources.` },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'capitalisme', nom: 'Le capitalisme et ses institutions',
      etapes: [
        { titre: 'Les règles du jeu',
          texte: r`<p class="idee">Pour expliquer le décollage, le cours regarde la façon dont l'économie est organisée.</p>
            <div class="regle"><b>Institutions :</b> les lois et règles informelles qui régulent les interactions sociales entre les personnes, et entre nous et la biosphère, qu'on décrit parfois comme les règles du jeu.</div>
            <div class="regle"><b>Système économique :</b> une façon d'organiser l'économie caractérisée par ses institutions fondamentales.</div>
            <p>Le prof cite quatre systèmes, passés et présents.</p>`,
          visuel: { type: 'schema', forme: 'etapes', titre: 'Quatre systèmes économiques', items: [
            { nom: 'La planification centralisée', detail: r`Exemple : l'Union soviétique au XXe siècle. L'État contrôle la production et décide comment les biens sont distribués.` },
            { nom: 'Le système féodal', detail: r`Exemple : la plupart de l'Europe au Moyen Âge.` },
            { nom: `L'esclavagisme`, detail: r`Exemple : le Sud des États-Unis et les plantations aux Caraïbes avant l'abolition de l'esclavage au 19e siècle. Le travail est fait par des personnes qui sont la propriété d'une autre.` },
            { nom: 'Le capitalisme', detail: r`La majeure partie de l'économie mondiale de nos jours.` },
          ] } },
        { titre: 'Le capitalisme : la définition',
          texte: r`<div class="regle"><b>Capitalisme :</b> un système économique dans lequel la forme principale d'organisation économique est l'entreprise, où les propriétaires privés de biens capitaux embauchent du travail afin de produire des biens et services afin de générer un profit.</div>
            <p>Les institutions principales dans un système capitaliste sont la <b>propriété privée</b>, les <b>marchés</b> et les <b>entreprises</b>.</p>
            <div class="piege"><b>Piège.</b> Propriété privée et marchés existaient bien avant le capitalisme. Ce qui le définit, c'est l'ajout de la troisième institution, la plus récente : l'entreprise.</div>`,
          visuel: { type: 'schema', forme: 'etapes', titre: 'Trois cercles emboîtés', items: [
            { nom: 'La propriété privée seule', detail: r`Production familiale en auto-suffisance : des familles possèdent leurs outils et ce qu'elles produisent, mais échangent peu ou pas du tout.` },
            { nom: 'Plus des marchés', detail: r`Économie de marché où la production est assurée par les familles ou des individus (fermes, cordonniers, forgerons). Ce n'est pas encore le capitalisme.` },
            { nom: 'Plus des entreprises', detail: r`Système économique capitaliste : propriété privée + marchés + entreprises.` },
          ] } },
        { titre: 'La propriété privée et les biens capitaux',
          texte: r`<div class="regle"><b>Propriété privée :</b> le propriétaire a le droit d'exclure l'usage par un tiers, de bénéficier lui-même de l'usage, et d'échanger son droit avec les autres.</div>
            <div class="regle"><b>Biens capitaux :</b> les ressources durables et coûteuses utilisées dans la production (machines, bâtiments), sans compter les ressources essentielles (air, eau, connaissances) utilisées sans coût pour produire.</div>
            <p>Exemples du manuel. Les parts d'une entreprise sont de la propriété privée : on peut les vendre ou les donner. La terre d'un fermier en Russie soviétique n'en était pas : l'État pouvait la transférer à quelqu'un d'autre.</p>
            <p class="note">Le manuel dit « biens d'équipement » là où le prof dit « biens capitaux ».</p>`,
          visuel: { type: 'schema', forme: 'etapes', titre: 'Les trois droits du propriétaire', items: [
            { nom: 'Exclure', detail: r`Empêcher un tiers d'utiliser le bien.` },
            { nom: `Bénéficier de l'usage`, detail: r`Utiliser soi-même le bien comme on le souhaite.` },
            { nom: 'Échanger', detail: r`Céder son droit à quelqu'un d'autre, qui devient propriétaire : vendre ou donner.` },
          ] } },
        { titre: 'Les marchés',
          texte: r`<div class="regle"><b>Marchés :</b> une façon pour les personnes d'échanger des biens et services au moyen de transferts directs réciproques (contrairement à des dons), volontairement et pour leur bénéfice commun (contrairement au vol), et souvent impersonnellement (contrairement à des transferts entre famille et amis).</div>
            <p>Sont des marchés : un site d'enchères en ligne, la revente de billets devant une salle de concert, et même la vente d'armes illégales. N'en est pas un : le rationnement alimentaire en temps de guerre, décidé par l'État.</p>`,
          visuel: { type: 'schema', forme: 'colonnes', items: [
            { nom: 'Réciproque', points: ['Chaque transfert a une contrepartie directe : un bien, de la monnaie', 'Contrairement à un don'] },
            { nom: 'Volontaire', points: ['Acheteur et vendeur y trouvent chacun leur intérêt', 'Contrairement au vol'] },
            { nom: 'Souvent impersonnel', points: [`On échange avec des inconnus`, 'Contrairement aux transferts entre famille et amis'] },
          ] } },
        { titre: 'L\'entreprise',
          texte: r`<div class="regle"><b>Entreprise :</b> organisation économique où des propriétaires privés de biens capitaux embauchent et dirigent du travail afin de produire des biens et services afin de les vendre pour générer un profit.</div>
            <p>Le prof met quatre expressions en rouge. Il faut les quatre pour avoir une entreprise.</p>
            <p>Une entreprise peut grandir très vite (elle embauche sur le marché du travail) et disparaître très vite (la faillite). Une ferme familiale, elle, grandit difficilement, et rien ne l'oblige à fermer si elle est peu efficace.</p>`,
          visuel: { type: 'schema', forme: 'etapes', titre: 'Les quatre critères', items: [
            { nom: 'Des propriétaires privés', detail: r`Les biens capitaux (machines, bâtiments) appartiennent à des personnes privées, pas à l'État.` },
            { nom: 'Qui embauchent et dirigent du travail', detail: r`Ils paient des salariés et leur disent quoi faire.` },
            { nom: 'Pour vendre', detail: r`La production est vendue sur des marchés.` },
            { nom: 'Et générer un profit', detail: r`Le but est de vendre plus cher que ce que la production a coûté.` },
          ] } },
        { titre: 'Ce qui n\'est pas une entreprise',
          texte: r`<p>D'autres formes d'organisation coexistent avec les entreprises dans une économie capitaliste, mais ne sont <b>pas</b> des entreprises. À chaque fois, il manque un critère.</p>`,
          visuel: { type: 'schema', forme: 'etapes', titre: 'Quel critère manque ?', items: [
            { nom: 'Production individuelle ou familiale', detail: r`Elles n'emploient pas d'autres personnes : pas de travail embauché.` },
            { nom: 'Organismes à but non lucratif', detail: r`Ils ne recherchent pas de profits, ou ne vendent pas leur production sur un marché.` },
            { nom: 'Coopératives', detail: r`Le travail n'est pas salarié : il est fait par des membres.` },
            { nom: `Organismes d'État`, detail: r`Ils ne recherchent pas de profits, et les biens capitaux sont propriété publique.` },
          ] } },
        { titre: 'À toi',
          question: { enonce: r`Des familles possèdent leurs outils, produisent elles-mêmes et vendent sur des marchés, sans employer personne. Cette économie est :`, choix: [r`une économie de marché, mais pas une économie capitaliste`, r`une économie capitaliste`, r`une économie à planification centralisée`], bonne: 0,
            pourquoi: [r`Il y a la propriété privée et les marchés, mais pas d'entreprises : il manque la troisième institution du capitalisme.`,
              r`Le capitalisme exige des entreprises, où des propriétaires embauchent du travail. Ici personne n'est employé.`,
              r`Dans la planification centralisée, c'est l'État qui décide de la production et de la distribution. Ici ce sont des familles et des marchés.`] } },
      ],
      formules: [
        { titre: 'Institutions et système économique', quand: `Institutions : les lois et règles informelles qui régulent les interactions sociales entre les personnes, et entre nous et la biosphère (les règles du jeu). Système économique : une façon d'organiser l'économie caractérisée par ses institutions fondamentales.`, mots: 'institutions règles du jeu système économique planification féodal esclavagisme' },
        { titre: 'Capitalisme', quand: `Système économique dans lequel la forme principale d'organisation économique est l'entreprise, où les propriétaires privés de biens capitaux embauchent du travail afin de produire des biens et services afin de générer un profit. Capitalisme = propriété privée + marchés + entreprises.`, mots: 'capitalisme définition propriété privée marchés entreprises' },
        { titre: 'Propriété privée', quand: `Le propriétaire a le droit d'exclure l'usage par un tiers, de bénéficier lui-même de l'usage, et d'échanger son droit avec les autres.`, mots: 'propriété privée droits exclure échanger' },
        { titre: 'Biens capitaux', quand: `Les ressources durables et coûteuses utilisées dans la production (machines, bâtiments), sans compter les ressources essentielles (air, eau, connaissances) utilisées sans coût.`, mots: `biens capitaux équipement machines bâtiments` },
        { titre: 'Marchés', quand: `Une façon d'échanger des biens et services par des transferts directs réciproques (pas des dons), volontaires et pour le bénéfice commun (pas le vol), et souvent impersonnels (pas entre famille et amis).`, mots: 'marché échange réciproque volontaire impersonnel' },
        { titre: 'Entreprise', quand: `Organisation économique où des propriétaires privés de biens capitaux embauchent et dirigent du travail afin de produire des biens et services afin de les vendre pour générer un profit. Ne sont pas des entreprises : production familiale, organismes à but non lucratif, coopératives, organismes d'État.`, mots: 'entreprise définition profit salariés coopérative' },
      ],
      cartes: [
        { recto: r`Capitalisme = ?`, verso: r`Propriété privée + marchés + entreprises.` },
        { recto: r`Qu'appelle-t-on « institutions » ?`, verso: r`Les lois et règles informelles qui régulent les interactions sociales entre les personnes, et entre nous et la biosphère : les règles du jeu.` },
        { recto: r`Quels sont les trois droits de la propriété privée ?`, verso: r`Exclure l'usage par un tiers, bénéficier soi-même de l'usage, échanger son droit avec les autres.` },
        { recto: r`Qu'est-ce qu'un bien capital ?`, verso: r`Une ressource durable et coûteuse utilisée dans la production : machine, bâtiment.` },
        { recto: r`Les quatre critères de l'entreprise ?`, verso: r`Des propriétaires privés, qui embauchent et dirigent du travail, pour vendre, afin de générer un profit.` },
        { recto: r`Cite quatre organisations qui ne sont pas des entreprises.`, verso: r`Production individuelle ou familiale, organismes à but non lucratif, coopératives, organismes d'État.` },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'specialisation', nom: 'Spécialisation et avantage comparatif',
      etapes: [
        { titre: 'Comment le capitalisme augmente le niveau de vie',
          texte: r`<p class="idee">Le capitalisme a entraîné une croissance du niveau de vie par deux canaux. Les deux augmentent la productivité des travailleurs.</p>
            <p class="note">Le manuel reste prudent : cela ne prouve pas que les entreprises ont causé le progrès technique. Mais elles avaient de fortes raisons de l'adopter.</p>`,
          visuel: { type: 'schema', forme: 'colonnes', items: [
            { nom: `L'impact sur la technologie`, points: ['Les entreprises se concurrencent sur des marchés', 'Elles ont des incitations fortes à adopter et développer de nouvelles technologies', 'Elles peuvent financer des biens capitaux hors de portée des familles'] },
            { nom: 'La spécialisation', points: ['Les entreprises grandissent', 'Les marchés s\'élargissent et relient le monde entier', 'Résultat : une spécialisation des tâches de production sans précédent'] },
          ] } },
        { titre: 'Pourquoi se spécialiser rend plus productif',
          texte: r`<div class="regle">La spécialisation augmente la productivité du travail parce que nos compétences augmentent quand nous nous concentrons sur des activités plus restreintes.</div>
            <p>Adam Smith l'illustre en 1776 avec une fabrique d'épingles : dix ouvriers, chacun spécialisé dans une ou deux des 18 tâches, produisent jusqu'à 50 000 épingles par jour. Séparément, chacun n'en ferait pas vingt, peut-être pas une seule.</p>`,
          visuel: { type: 'schema', forme: 'etapes', titre: 'Les trois sources des gains', items: [
            { nom: '« Learning-by-doing »', detail: r`L'apprentissage par la pratique : on acquiert des compétences en produisant. Plus on répète une tâche, mieux on la fait.` },
            { nom: 'Les différences naturelles', detail: r`On tire parti des différences naturelles de compétences et de talents. Certains sont meilleurs que d'autres pour certaines productions, par leurs aptitudes ou par leur environnement (la qualité des sols, par exemple).` },
            { nom: `Les économies d'échelle`, detail: r`Produire un grand nombre d'unités coûte souvent moins cher, par unité, que d'en produire peu. Il y a économies d'échelle quand doubler tous les facteurs de production fait plus que doubler la production.` },
          ] } },
        { titre: 'Pas de spécialisation sans marchés',
          texte: r`<p class="idee">Si tu ne fais que du blé, il faut bien que quelqu'un te fournisse le reste.</p>
            <div class="regle">Les personnes ne peuvent se spécialiser que si elles peuvent acquérir les autres biens dont elles ont besoin. Dans une économie capitaliste, ceci se fait au moyen de marchés.</div>
            <p>Adam Smith : la division du travail est limitée par l'étendue du marché. Plus le marché est grand, plus on peut se spécialiser.</p>
            <p>Les marchés ne sont donc pas seulement de la concurrence. Ils organisent une coopération mondiale entre des gens qui ne se connaissent pas : ceux qui ont fabriqué ton téléphone ne savent rien de toi.</p>` },
        { titre: 'Greta et Carlos : deux sortes d\'avantage',
          texte: r`<p>Greta et Carlos ont besoin de pommes et de blé. Le tableau donne ce que chacun produit en un an s'il consacre 100 % de son temps à un seul bien.</p>`,
          lignes: [
            [r`Greta produit plus que Carlos dans les deux biens : elle a un <b>avantage absolu</b> dans les deux.`, r`1\,250 > 1\,000 \qquad 50 > 20`],
            [r`Son avance dans le blé : elle en produit 2,5 fois plus.`, r`\dfrac{50}{20} = 2{,}5`],
            [r`Son avance dans les pommes : seulement 1,25 fois plus, soit 25 % de plus.`, r`\dfrac{1\,250}{1\,000} = 1{,}25`],
            [r`L'avance de Greta est la plus forte dans le blé : Greta a un <b>avantage comparatif</b> en blé.`, ''],
            [r`Carlos est moins désavantagé dans les pommes : Carlos a un <b>avantage comparatif</b> en pommes.`, ''],
          ],
          visuel: { type: 'schema', forme: 'colonnes', titre: 'Production en allouant 100 % du temps à un bien', items: [
            { nom: 'Greta', points: ['1 250 pommes', 'ou 50 tonnes de blé', 'Avantage absolu dans les deux biens', 'Avantage comparatif : le blé'] },
            { nom: 'Carlos', points: ['1 000 pommes', 'ou 20 tonnes de blé', 'Désavantage absolu dans les deux biens', 'Avantage comparatif : les pommes'] },
          ] } },
        { titre: 'Ce que rapportent la spécialisation et l\'échange',
          texte: r`<p>Sans marché, chacun produit un peu des deux. Avec un marché où 1 tonne de blé s'échange contre 40 pommes, chacun peut se spécialiser.</p>`,
          lignes: [
            [r`Autosuffisance. Greta : 500 pommes et 30 tonnes de blé. Carlos : 300 pommes et 14 tonnes.`, r`\text{total} : 800 \text{ pommes},\ 44 \text{ tonnes}`],
            [r`Spécialisation complète. Greta ne fait que du blé (50 tonnes), Carlos que des pommes (1 000).`, r`\text{total} : 1\,000 \text{ pommes},\ 50 \text{ tonnes}`],
            [r`Échange. Greta vend 15 tonnes de blé à Carlos contre $15 \times 40 = 600$ pommes.`, r`15 \times 40 = 600`],
            [r`Greta consomme 600 pommes et $50 - 15 = 35$ tonnes : plus qu'avant dans les deux biens.`, r`600 > 500 \qquad 35 > 30`],
            [r`Carlos consomme $1\,000 - 600 = 400$ pommes et 15 tonnes : plus qu'avant lui aussi.`, r`400 > 300 \qquad 15 > 14`],
          ] },
        { titre: 'La leçon, et le rôle du prix',
          texte: r`<div class="regle">Tous les producteurs bénéficient de la spécialisation et de l'échange, même si cela signifie qu'un producteur se spécialise dans un bien qu'un autre pourrait produire à un coût plus faible.</div>
            <p>Greta achète des pommes à Carlos alors qu'elle les produirait en moins de temps que lui. Son temps est simplement mieux employé dans le blé. Les marchés participent ainsi à l'augmentation de la productivité, en permettant aux personnes de se spécialiser.</p>
            <p>Pourquoi 40 pommes par tonne convient aux deux ? Seule, Greta renonce à $1\,250 \div 50 = 25$ pommes pour chaque tonne de blé produite. Carlos, lui, renonce à $1\,000 \div 20 = 50$ pommes. Tout prix entre 25 et 50 pommes par tonne arrange les deux.</p>
            <p class="note">Ce calcul prolonge l'exercice 1.10 du manuel ; il n'est pas sur les diapositives. Change le prix : la droite bleue donne les pommes que Greta obtient par l'échange, la droite en pointillé celles qu'elle aurait en produisant tout elle-même.</p>`,
          visuel: { type: 'courbe', x: [20, 50], y: [0, 1700], axes: ['blé gardé par Greta (tonnes)', 'pommes'],
            courbes: [{ f: (x, p) => p.prix * (50 - x), nom: 'avec échange', nomEn: .3 }, { f: x => 1250 - 25 * x, nom: 'seule', pointille: true, nomEn: .3, nomDessous: true }],
            params: [{ id: 'prix', nom: 'prix du blé (pommes par tonne)', min: 15, max: 55, pas: 5, val: 40 }],
            point: { x: 35, min: 20, max: 50, pas: 1 },
            lecture: ({ x, y, p }) => {
              const verdict = p.prix < 25 ? `À ce prix, Greta y perd : seule, une tonne de blé lui coûte 25 pommes, plus que ce qu'on lui en donne.`
                : p.prix === 25 ? `À ce prix, Greta ne gagne rien : seule, une tonne de blé lui coûte déjà 25 pommes.`
                : p.prix > 50 ? `À ce prix, Carlos y perd : seul, une tonne de blé ne lui coûte que 50 pommes.`
                : p.prix === 50 ? `À ce prix, Carlos ne gagne rien : seul, une tonne de blé lui coûte 50 pommes.`
                  : `Entre 25 et 50 pommes par tonne, Greta et Carlos gagnent tous les deux.`;
              return r`Greta garde $${fr(x, 0)}$ tonnes de blé et vend le reste : elle obtient $${fr(y, 0)}$ pommes. Seule, elle n'en aurait que $${fr(1250 - 25 * x, 0)}$.<small>${verdict}</small>`;
            } } },
        { titre: 'À toi',
          question: { enonce: r`Carlos a un avantage comparatif dans les pommes parce que :`, choix: [r`il est moins désavantagé dans les pommes que dans le blé`, r`il produit plus de pommes que Greta`, r`il produit plus de pommes (1 000) que de tonnes de blé (20)`], bonne: 0,
            pourquoi: [r`Greta produit 2,5 fois plus de blé que lui, mais seulement 1,25 fois plus de pommes : c'est dans les pommes que son retard est le plus faible.`,
              r`Faux : Greta produit 1 250 pommes, Carlos 1 000. Produire plus qu'un autre, c'est l'avantage <b>absolu</b>, et c'est Greta qui l'a.`,
              r`Comparer des pommes à des tonnes ne dit rien. Greta aussi produit plus de pommes que de tonnes de blé. Il faut comparer Carlos à Greta, bien par bien.`] } },
      ],
      formules: [
        { titre: 'Révolution capitaliste', quand: `De rapides avancées technologiques combinées à l'émergence d'un nouveau système économique. Le capitalisme a augmenté le niveau de vie par son impact sur la technologie et par la spécialisation.`, mots: 'révolution capitaliste technologie spécialisation canaux' },
        { titre: 'Les gains de la spécialisation', quand: `Trois sources : le learning-by-doing (apprentissage par la pratique), les différences naturelles de compétences et talents, les économies d'échelle.`, mots: 'spécialisation gains learning-by-doing économies échelle division du travail' },
        { titre: 'Avantage absolu', quand: `Une personne ou un pays a un avantage absolu dans la production d'un bien lorsqu'il a besoin de moins de facteurs de production que les autres pour le produire. Greta l'a dans les deux biens.`, mots: 'avantage absolu Greta' },
        { titre: 'Avantage comparatif', quand: `Avoir, pour un bien, un coût de production par rapport à l'autre bien plus faible que celui de l'autre producteur. En clair : le bien où l'on est le plus avantagé, ou le moins désavantagé. Greta : le blé. Carlos : les pommes.`, mots: 'avantage comparatif moins désavantagé Carlos Greta pommes blé' },
        { titre: 'Spécialisation et marchés', quand: `On ne peut se spécialiser que si l'on peut acquérir les autres biens dont on a besoin. Dans une économie capitaliste, cela passe par les marchés.`, mots: 'marchés spécialisation échange Smith étendue du marché' },
        { titre: 'Greta et Carlos en chiffres', quand: `Autosuffisance : 800 pommes et 44 tonnes de blé au total. Spécialisation complète : 1 000 pommes et 50 tonnes. Après échange (40 pommes par tonne), chacun consomme plus des deux biens.`, mots: 'Greta Carlos pommes blé exemple chiffres' },
      ],
      cartes: [
        { recto: r`Par quels deux canaux le capitalisme a-t-il augmenté le niveau de vie ?`, verso: r`Son impact sur la technologie, et la spécialisation. Les deux augmentent la productivité des travailleurs.` },
        { recto: r`Les trois sources des gains de la spécialisation ?`, verso: r`Le learning-by-doing, les différences naturelles de compétences et de talents, les économies d'échelle.` },
        { recto: r`Avantage absolu : définition courte ?`, verso: r`Produire un bien avec moins de facteurs de production que les autres (donc en produire plus avec les mêmes moyens).` },
        { recto: r`Avantage comparatif : l'idée en une phrase ?`, verso: r`Le bien pour lequel on est le plus avantagé, ou le moins désavantagé, par rapport à l'autre producteur.` },
        { recto: r`Greta : 1 250 pommes ou 50 t de blé. Carlos : 1 000 pommes ou 20 t. Qui a quel avantage comparatif ?`, verso: r`Greta en blé, Carlos en pommes. Greta a l'avantage absolu dans les deux.` },
        { recto: r`Pourquoi la spécialisation a-t-elle besoin des marchés ?`, verso: r`On ne peut se spécialiser que si l'on peut acquérir les autres biens dont on a besoin.` },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'causalite', nom: 'Le capitalisme a-t-il causé la croissance ?',
      etapes: [
        { titre: 'Coïncider n\'est pas causer',
          texte: r`<p class="idee">Le capitalisme est apparu à peu près en même temps que la charnière de la crosse de hockey. Est-ce pour autant lui qui l'a causée ?</p>
            <p>Pas si vite. À la même époque émergeait aussi un climat de libre réflexion, les Lumières. Institutions, culture, les deux, autre chose ? Deux choses qui évoluent ensemble ne prouvent rien à elles seules.</p>`,
          visuel: { type: 'schema', forme: 'colonnes', items: [
            { nom: 'Corrélation', points: ['Deux choses évoluent ensemble', 'On constate, sans expliquer', 'Exemple : capitalisme et croissance apparaissent à la même époque'] },
            { nom: 'Causalité', points: [`Un changement de l'une produit un changement de l'autre`, `Suppose un mécanisme qui explique le lien`, 'Demande des preuves : une expérience'] },
          ] } },
        { titre: 'L\'expérience naturelle',
          texte: r`<p class="idee">En économie, impossible de mettre un pays entier dans un laboratoire. Alors on cherche des situations où l'Histoire a fait l'expérience à notre place.</p>
            <div class="regle"><b>Expérience naturelle :</b> une étude empirique qui exploite des groupes de comparaison advenus naturellement, où les chercheurs n'ont pas la capacité d'assigner des participants à des groupes de traitement et de contrôle.</div>
            <p>L'idéal : deux groupes semblables en tout, sauf pour le facteur qu'on veut étudier. Si leurs résultats divergent, ce facteur y est pour quelque chose.</p>` },
        { titre: 'Les deux Allemagnes',
          texte: r`<div class="regle">Expérience naturelle : la division de l'Allemagne à l'issue de la Deuxième Guerre mondiale en deux systèmes économiques distincts, le capitalisme à l'ouest et la planification centrale à l'est.</div>
            <p>Le graphique du prof (échelle de rapport, de 1950 à 1989) compare quatre pays. L'Allemagne de l'Ouest reste en tête. Le Japon, parti plus bas que l'Allemagne de l'Est, rattrape l'Ouest en 1989. L'Espagne réduit une partie de son retard. L'Allemagne de l'Est, elle, ne rattrape pas.</p>`,
          visuel: { type: 'schema', forme: 'etapes', titre: 'Le déroulé', items: [
            { nom: '1936 : même point de départ', detail: r`Avant la guerre, les niveaux de vie des futures Allemagne de l'Est et Allemagne de l'Ouest sont identiques. Même langue, même culture, même économie capitaliste.` },
            { nom: 'Après 1945 : deux systèmes', detail: r`À l'ouest, le capitalisme. À l'est, la planification centrale : propriété privée, marchés et entreprises disparaissent presque, et l'État décide de la production.` },
            { nom: `1950 : l'Ouest part plus haut`, detail: r`Cet écart ne vient pas des machines ni des compétences, mais du fait que la scission a davantage désorganisé l'industrie de l'Est.` },
            { nom: '1961 : le Mur de Berlin', detail: r`En 1958, le Parti communiste de l'Est prévoyait de dépasser l'Ouest en 1961. L'échec de cette prédiction est l'une des raisons de la construction du Mur.` },
            { nom: '1989 : la chute du Mur', detail: r`Le PIB par tête de l'Allemagne de l'Est est moitié moindre que celui de l'Allemagne de l'Ouest.` },
          ] } },
        { titre: 'Lire le graphique des deux Allemagnes',
          texte: r`<p><b>Ce qu'il mesure :</b> le PIB par tête de 1950 à 1989, en dollars de 1990, pour quatre pays. Échelle de rapport : ici 0 = 1 500 dollars, 1 = 3 000, 2 = 6 000, 3 = 12 000, 4 = 24 000. La <b>pente</b> se lit donc comme un taux de croissance.</p>
            <p><b>Lecture :</b> en 1950, l'Ouest (environ 4 300 dollars) est devant l'Est (environ 2 800). Les deux croissent, l'Ouest plus vite. En 1989, l'Ouest atteint environ 18 000 dollars, l'Est environ 8 500 : moitié moins, soit une graduation d'écart.</p>
            <p><b>Les deux pays témoins :</b> le Japon part plus bas que l'Est (environ 1 900 dollars), mais sa pente très forte lui fait rattraper l'Ouest en 1989. L'Espagne, partie vers 2 200 dollars, dépasse l'Est au milieu des années 1960.</p>
            <div class="piege"><b>Piège.</b> L'Est n'a pas reculé : son PIB par tête a triplé. Le graphique montre un écart qui se creuse avec l'Ouest, pas une baisse. C'est l'écart, entre deux groupes semblables au départ, qui fait l'expérience naturelle.</div>
            <p class="note">Fais glisser le point le long de la courbe de l'Ouest : la lecture donne les quatre pays.</p>`,
          visuel: allemagnes({ point: { x: 1970, min: 1950, max: 1989, pas: 1 },
            lecture: ({ x }) => `${an(x)} : ${NOMS_ALL.map(([k, nom]) => `${nom} ${dollars(ALL[k](x))}`).join(', ')}.` + pied('Figure 1.10, échelle de rapport', SRC_ALL) }) },
        { titre: 'Ce qu\'on peut conclure, et pas plus',
          texte: r`<div class="piege"><b>Piège.</b> Une seule expérience ne prouve pas une loi générale. Ne conclus pas « le capitalisme marche toujours ».</div>`,
          visuel: { type: 'schema', forme: 'colonnes', items: [
            { nom: 'On peut conclure', points: [`Pendant la seconde moitié du 20e siècle, la divergence des institutions économiques a eu un impact sur le niveau de vie des Allemands`, 'Les institutions comptent pour la croissance du revenu'] },
            { nom: 'On ne peut pas conclure', points: ['Que le capitalisme génère toujours une croissance rapide', 'Que la planification centralisée garantit toujours la stagnation', `Qu'il existe un seul système optimal`] },
          ] } },
        { titre: 'Croissances divergentes',
          texte: r`<p class="idee">Les économies capitalistes ne connaissent pas toutes le même succès.</p>
            <p>Le graphique du prof (PIB par tête, de 1928 à 2015) montre la Corée du Sud très loin devant l'Argentine, la Russie, l'ex-URSS, le Brésil, le Botswana et le Nigéria. En 1950, la Corée du Sud avait le même PIB par tête que le Nigéria ; en 2013, elle était 10 fois plus riche. Le Botswana et le Nigéria sont tous deux riches en ressources naturelles, mais diffèrent par la qualité de leurs institutions (corruption, détournement de fonds publics).</p>
            <p>Le gouvernement fournit aussi certains services essentiels : infrastructure, éducation.</p>`,
          visuel: { type: 'schema', forme: 'colonnes', items: [
            { nom: 'Les conditions économiques', points: ['Entreprises, propriété privée et marchés peuvent ne pas être remplies', 'Propriété privée mal garantie : lois peu appliquées, expropriations', 'Marchés non concurrentiels', `Entreprises tenues par des proches du pouvoir plutôt que par les plus compétents`] },
            { nom: 'Les conditions politiques', points: ['Les institutions capitalistes sont régies par le gouvernement', 'Il établit et fait respecter les lois', 'Il fournit des services essentiels : infrastructure, éducation'] },
          ] } },
        { titre: 'Lire le graphique des croissances divergentes',
          texte: r`<p><b>Ce qu'il mesure :</b> le PIB par tête (le niveau de vie) de 1928 à 2015, en dollars de 1990, sur une échelle <b>ordinaire</b> : l'axe est gradué en milliers de dollars et chaque graduation ajoute 5 000 dollars.</p>
            <p><b>Lecture :</b> en 1950, la Corée du Sud (environ 850 dollars) est au niveau du Nigéria (environ 750), loin derrière l'Argentine (environ 5 000). La Corée décolle dans les années 1970, dépasse l'Argentine à la fin des années 1980 et approche 25 000 dollars en 2015 : plus de dix fois le Nigéria (environ 2 000).</p>
            <p>Le Botswana part encore plus bas que le Nigéria, mais monte régulièrement à partir de 1970 ; le Nigéria reste presque plat. L'ex-URSS croît jusqu'en 1989, chute dans les années 1990, puis remonte.</p>
            <div class="regle">Toutes ces économies ont adopté le capitalisme, avec des résultats très différents : les conditions économiques et politiques comptent. Botswana (diamants) et Nigéria (pétrole) sont tous deux riches en ressources naturelles ; c'est la qualité de leurs institutions qui diffère (corruption, détournement de fonds publics).</div>
            <p class="note">Le Brésil et la Russie, présents sur la diapositive, ne sont pas tracés ici pour garder le graphique lisible. La série de l'ex-URSS exclut la Russie après 1992. Fais glisser le point le long de la courbe de la Corée.</p>`,
          visuel: divergence({ point: { x: 1990, min: 1928, max: 2015, pas: 1 },
            lecture: ({ x }) => `${an(x)} : ${NOMS_DIV.filter(([k]) => Number.isFinite(DIV[k](x))).map(([k, nom]) => `${nom} ${dollars(DIV[k](x))}`).join(', ')}.` + pied('Figure 1.11, échelle ordinaire', SRC_DIV) }) },
        { titre: 'Capitalisme et système politique',
          texte: r`<div class="regle"><b>Système politique :</b> il détermine comment le gouvernement est sélectionné, et comment ces gouvernements prendront et mettront en œuvre des décisions.</div>
            <p>Le capitalisme coexiste avec de nombreux systèmes politiques. Les systèmes politiques et le rôle du gouvernement déterminent le type de société capitaliste.</p>
            <div class="piege"><b>Piège.</b> Capitalisme (système <b>économique</b>) et démocratie (système <b>politique</b>) sont deux choses distinctes. L'un peut exister sans l'autre.</div>`,
          visuel: { type: 'schema', forme: 'colonnes', items: [
            { nom: 'Avec la démocratie', points: [`La plupart des pays aujourd'hui`, 'Droits individuels des citoyens (exemple : liberté de la parole)', 'Élections justes'] },
            { nom: 'Avec des systèmes non démocratiques', points: ['Chili de 1973 à 1990', 'Brésil de 1964 à 1985', `Japon jusqu'en 1945`, 'En Grande-Bretagne, le capitalisme est apparu bien avant la démocratie'] },
          ] } },
        { titre: 'À toi',
          question: { enonce: r`Que permet de conclure l'expérience naturelle des deux Allemagnes ?`, choix: [r`que la divergence des institutions économiques a eu un impact sur le niveau de vie des Allemands dans la seconde moitié du 20e siècle`, r`que le capitalisme génère toujours une croissance économique rapide`, r`que la planification centralisée mène toujours à la stagnation`], bonne: 0,
            pourquoi: [r`C'est la conclusion, limitée, du cours : dans ce cas précis, les institutions ont compté.`,
              r`Trop général : toutes les économies capitalistes ne réussissent pas (voir les « croissances divergentes »).`,
              r`Trop général : l'Union soviétique a connu une croissance régulière pendant près de cinquante ans. Un seul cas ne fait pas une loi.`] } },
      ],
      formules: [
        { titre: 'Causalité et corrélation', quand: `Corrélation : deux choses évoluent ensemble. Causalité : un changement de l'une produit un changement de l'autre, avec un mécanisme qui explique le lien. La causalité est plus exigeante.`, mots: 'causalité corrélation cause effet' },
        { titre: 'Expérience naturelle', quand: `Étude empirique qui exploite des groupes de comparaison advenus naturellement, sans que les chercheurs aient réparti les participants. Exemple : la division de l'Allemagne après la Deuxième Guerre mondiale.`, mots: 'expérience naturelle Allemagne groupes comparaison' },
        { titre: 'Les deux Allemagnes', quand: `Niveaux de vie identiques en 1936. Capitalisme à l'ouest, planification centrale à l'est. En 1989, le PIB par tête de l'Est est moitié moindre. Conclusion limitée : les institutions ont eu un impact sur le niveau de vie des Allemands.`, mots: 'Allemagne Est Ouest RFA RDA 1989 planification' },
        { titre: 'Croissances divergentes', quand: `Les économies capitalistes ne réussissent pas toutes. Conditions économiques : entreprises, propriété privée et marchés peuvent ne pas être remplies. Conditions politiques : ces institutions sont régies par le gouvernement, qui fournit aussi infrastructure et éducation.`, mots: 'divergence conditions économiques politiques gouvernement Corée Botswana Nigéria' },
        { titre: 'Système politique', quand: `Détermine comment le gouvernement est sélectionné, et comment ces gouvernements prendront et mettront en œuvre des décisions.`, mots: 'système politique gouvernement définition' },
        { titre: 'Capitalisme et démocratie', quand: `Dans la plupart des pays aujourd'hui, le capitalisme coexiste avec la démocratie (droits individuels, élections justes). Mais il a aussi coexisté avec des systèmes non démocratiques.`, mots: 'démocratie capitalisme droits élections' },
      ],
      cartes: [
        { recto: r`Qu'est-ce qu'une expérience naturelle ?`, verso: r`Une étude qui exploite des groupes de comparaison apparus naturellement, sans que le chercheur les ait constitués.` },
        { recto: r`Quelle expérience naturelle le cours utilise-t-il ?`, verso: r`La division de l'Allemagne après la Deuxième Guerre mondiale : capitalisme à l'ouest, planification centrale à l'est.` },
        { recto: r`En 1989, que vaut le PIB par tête de l'Allemagne de l'Est par rapport à l'Ouest ?`, verso: r`Il est moitié moindre.` },
        { recto: r`Pourquoi toutes les économies capitalistes ne réussissent-elles pas ?`, verso: r`Les conditions économiques (entreprises, propriété privée, marchés) ou politiques (rôle du gouvernement) peuvent ne pas être remplies.` },
        { recto: r`Que détermine un système politique ?`, verso: r`Comment le gouvernement est sélectionné, et comment il prend et met en œuvre ses décisions.` },
        { recto: r`Le capitalisme va-t-il toujours avec la démocratie ?`, verso: r`Non. Ils coexistent dans la plupart des pays aujourd'hui, mais le capitalisme a aussi coexisté avec des systèmes non démocratiques.` },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'economie', nom: 'Qu\'est-ce que l\'économie ?',
      etapes: [
        { titre: 'La définition',
          texte: r`<div class="regle">L'économie étudie les interactions entre les personnes et leur milieu naturel et son évolution au fil du temps.</div>
            <p>Version complète du manuel : l'étude de la manière dont les individus interagissent entre eux et avec leur environnement naturel afin d'assurer leur subsistance, et comment celle-ci peut varier au cours du temps.</p>`,
          visuel: { type: 'schema', forme: 'colonnes', items: [
            { nom: 'Entre les personnes', points: ['Acheteurs et vendeurs', 'Employés et employeurs', 'Citoyens et agents publics', 'Parents et enfants'] },
            { nom: 'Avec le milieu naturel', points: [`De l'air qu'on respire…`, `…à l'extraction de matières premières`] },
            { nom: 'Au fil du temps', points: ['Comment ces comportements évoluent', 'Exemple : la crosse de hockey'] },
          ] } },
        { titre: 'Le modèle : ménages, entreprises, biosphère',
          texte: r`<p>Le schéma du prof place deux acteurs, les entreprises et les ménages, à l'intérieur d'un grand cadre : la biosphère et l'environnement physique. Des flèches indiquent ce qui circule.</p>`,
          visuel: { type: 'schema', forme: 'etapes', titre: 'Les flux du modèle', items: [
            { nom: 'Ménages vers entreprises : la force de travail', detail: r`Les ménages fournissent le travail dont les entreprises ont besoin.` },
            { nom: 'Entreprises vers ménages : les biens et services', detail: r`Les entreprises combinent travail et équipements pour produire ce que les ménages utilisent.` },
            { nom: 'Entreprises vers elles-mêmes : machines, équipement', detail: r`Une partie de la production des entreprises sert à d'autres entreprises.` },
            { nom: 'Ménages vers eux-mêmes : parents, travail de garde', detail: r`Les ménages produisent aussi, sans vendre sur un marché. Ils élèvent notamment la future force de travail.` },
            { nom: `De la biosphère vers l'économie`, detail: r`Terre, matières premières, énergie, eau : entreprises et ménages les prélèvent dans la nature.` },
            { nom: `De l'économie vers la biosphère`, detail: r`Pollution et déchets : entreprises et ménages les rejettent dans la nature.` },
          ] } },
        { titre: 'L\'économie fait partie de la biosphère',
          texte: r`<p class="idee">L'économie n'est pas posée à côté de la nature. Elle est dedans.</p>
            <p>L'économie des ménages et des entreprises dépend donc d'une biosphère saine et d'un environnement physique stable. C'est le lien avec les conséquences environnementales vues plus haut.</p>`,
          visuel: { type: 'schema', forme: 'pyramide', titre: 'Du plus petit au plus grand', items: [
            { nom: `L'économie`, detail: r`Les ménages et les entreprises, et ce qu'ils échangent.` },
            { nom: 'La société', detail: r`L'économie fait partie d'un système social plus large.` },
            { nom: 'La biosphère', detail: r`L'ensemble des formes de vie sur Terre. Elle contient la société, donc l'économie.` },
          ] } },
        { titre: 'Le résumé de l\'unité',
          texte: r`<p>La dernière diapositive du prof tient en deux blocs. C'est le plan idéal d'une réponse de synthèse.</p>`,
          visuel: { type: 'schema', forme: 'etapes', titre: 'À retenir', items: [
            { nom: `1. L'inégalité entre régions a augmenté`, detail: r`L'inégalité des revenus entre les régions a augmenté significativement au fil du temps.` },
            { nom: '1. La crosse de hockey', detail: r`La croissance en « crosse de hockey » du PIB, et ses conséquences négatives (environnement).` },
            { nom: '1. Le progrès technologique', detail: r`Ces tendances sont liées au progrès technologique.` },
            { nom: '2. Le capitalisme, autre facteur clé', detail: r`Capitalisme = propriété privée + marchés + entreprises.` },
            { nom: '2. Quand les institutions échouent', detail: r`L'échec de ces institutions peut expliquer la divergence de la croissance économique entre pays.` },
            { nom: '2. Le politique compte aussi', detail: r`Les systèmes politiques et le rôle du gouvernement déterminent aussi le type de société capitaliste.` },
          ] } },
        { titre: 'À toi',
          question: { enonce: r`Dans le modèle du cours, que fournissent les ménages aux entreprises ?`, choix: ['la force de travail', 'les biens et services', 'les matières premières et l\'énergie'], bonne: 0,
            pourquoi: [r`La flèche qui va des ménages aux entreprises porte la force de travail.`,
              r`C'est le flux inverse : les biens et services vont des entreprises vers les ménages.`,
              r`Terre, matières premières, énergie et eau viennent de la biosphère, pas des ménages.`] } },
      ],
      formules: [
        { titre: 'Économie (la discipline)', quand: `L'économie étudie les interactions entre les personnes et leur milieu naturel et son évolution au fil du temps.`, mots: 'économie définition sciences économiques interactions' },
        { titre: 'Modèle ménages et entreprises', quand: `Les ménages fournissent la force de travail aux entreprises ; les entreprises fournissent biens et services aux ménages. Tous prélèvent terre, matières premières, énergie et eau dans la biosphère, et y rejettent pollution et déchets.`, mots: 'modèle ménages entreprises biosphère flux' },
        { titre: `L'économie dans la biosphère`, quand: `L'économie fait partie de la société, qui fait partie de la biosphère. Elle dépend d'une biosphère saine et d'un environnement physique stable.`, mots: 'biosphère société économie environnement' },
        { titre: `Résumé de l'unité`, quand: `Inégalité entre régions en hausse, croissance en crosse de hockey et ses conséquences négatives, liées au progrès technologique. Autre facteur clé : le capitalisme (propriété privée + marchés + entreprises). L'échec de ces institutions peut expliquer la divergence entre pays.`, mots: 'résumé synthèse unité 1' },
      ],
      cartes: [
        { recto: r`Qu'étudie l'économie ?`, verso: r`Les interactions entre les personnes et leur milieu naturel, et son évolution au fil du temps.` },
        { recto: r`Que s'échangent ménages et entreprises dans le modèle ?`, verso: r`Les ménages fournissent la force de travail ; les entreprises fournissent les biens et services.` },
        { recto: r`Que prend l'économie à la biosphère, et que lui rend-elle ?`, verso: r`Elle prend terre, matières premières, énergie, eau. Elle rejette pollution et déchets.` },
        { recto: r`Qu'est-ce qui peut expliquer la divergence de croissance entre pays, selon le résumé ?`, verso: r`L'échec des institutions du capitalisme : propriété privée, marchés, entreprises.` },
      ],
    },
  ],

  questions: [
    /* ---------- Un monde inégal ---------- */
    { id: 'in1', notion: 'inegalites', enonce: r`Dire qu'il y a 1 000 ans le monde était « plat » signifie que :`, choix: [r`les différences de revenu moyen entre régions du monde étaient faibles`, r`tous les habitants d'une même région avaient le même revenu`, r`le revenu moyen était élevé partout`], bonne: 0,
      pourquoi: [r`« Plat » décrit les écarts entre régions : ils étaient petits par rapport à ceux d'aujourd'hui.`, r`Non : dans chaque région, il y avait déjà des riches et des pauvres. « Plat » parle des écarts <b>entre</b> régions.`, r`Au contraire : les niveaux de vie étaient bas partout. « Plat » veut dire semblable, pas élevé.`] },
    { id: 'in2', notion: 'inegalites', enonce: r`L'inégalité inter-pays désigne :`, choix: [r`les écarts entre riches et pauvres à l'intérieur d'un pays`, r`les écarts de revenu moyen entre les pays`, r`l'écart entre le PIB par tête et le revenu disponible`], bonne: 1,
      pourquoi: [r`C'est l'inégalité <b>intra</b>-pays. « Inter » veut dire « entre ».`, r`« Inter-pays » : entre les pays. On compare leurs revenus moyens.`, r`Ce sont deux mesures du revenu, pas une forme d'inégalité.`] },
    { id: 'in3', notion: 'inegalites', enonce: r`Dans un pays, les 10 % les plus riches ont un revenu moyen de 60 000 dollars et les 10 % les plus pauvres de 3 000 dollars. Le ratio riches/pauvres vaut :`, choix: ['20', '57 000', '0,05'], bonne: 0,
      pourquoi: [r`$60\,000 \div 3\,000 = 20$ : les plus riches gagnent 20 fois plus que les plus pauvres.`, r`Tu as fait une soustraction. Un ratio est une <b>division</b>.`, r`Tu as divisé dans le mauvais sens : c'est le revenu des riches qui va au numérateur.`],
      correction: [[r`On divise le revenu moyen des 10 % les plus riches par celui des 10 % les plus pauvres.`, r`\dfrac{60\,000}{3\,000}`], [r`On simplifie par 1 000.`, r`\dfrac{60}{3} = 20`]] },
    { id: 'in4', notion: 'inegalites', enonce: r`Sur le graphique des « gratte-ciel », la largeur de la bande d'un pays représente :`, choix: [r`sa population`, r`son PIB par tête`, r`son niveau d'inégalité`], bonne: 0,
      pourquoi: [r`Plus le pays est peuplé, plus sa bande est large.`, r`Le PIB par tête donne l'<b>ordre</b> des pays, de gauche à droite, pas leur largeur.`, r`L'inégalité se lit en comparant les hauteurs des barres d'un même pays, de l'avant vers l'arrière.`] },
    { id: 'in5', notion: 'inegalites', enonce: r`Sur ce même graphique, les pays sont rangés de gauche à droite :`, choix: [r`du moins peuplé au plus peuplé`, r`du plus égalitaire au plus inégalitaire`, r`du PIB par tête le plus faible au plus élevé`], bonne: 2,
      pourquoi: [r`La population donne la largeur des bandes, pas leur ordre.`, r`Non : le Libéria, tout à gauche, a un ratio riches/pauvres plus élevé que Singapour, tout à droite.`, r`Les plus pauvres à gauche (Libéria), les plus riches à droite (Singapour).`] },
    { id: 'in6', notion: 'inegalites', enonce: r`Selon le cours, pourquoi le Royaume-Uni, le Japon et l'Italie sont-ils riches aujourd'hui ?`, choix: [r`ils ont décollé économiquement il y a un siècle ou plus`, r`ils étaient déjà beaucoup plus riches que les autres il y a 1 000 ans`, r`ils sont plus peuplés que les autres pays`], bonne: 0,
      pourquoi: [r`Les pays qui ont décollé tôt ont accumulé de l'avance : ils sont dans la partie « gratte-ciel ».`, r`Il y a 1 000 ans le monde était « plat » : les écarts entre régions étaient faibles.`, r`La population ne dit rien du revenu par tête : la Chine et l'Inde sont très peuplées et bien moins riches par habitant.`] },
    { id: 'in7', notion: 'inegalites', enonce: r`Le ratio riches/pauvres vaut environ 18 à Singapour et environ 58 au Libéria. On peut en déduire que :`, choix: [r`l'inégalité à l'intérieur du pays est plus forte au Libéria`, r`le Libéria est plus riche que Singapour`, r`les riches du Libéria gagnent plus que ceux de Singapour`], bonne: 0,
      pourquoi: [r`Le ratio mesure l'écart entre les deux extrémités d'un même pays : il est plus grand au Libéria.`, r`Le ratio ne dit rien du niveau de richesse. Le Libéria est le pays le plus pauvre du graphique.`, r`Non : 994 dollars au Libéria contre 67 436 à Singapour. Un ratio compare à l'intérieur d'un pays, pas entre pays.`] },
    { id: 'in8', notion: 'inegalites', enonce: r`Les « gratte-ciel » du graphique correspondent :`, choix: [r`aux pays les plus peuplés`, r`aux 10 % les plus riches des pays les plus riches`, r`aux 10 % les plus pauvres des pays riches`], bonne: 1,
      pourquoi: [r`Un pays très peuplé a une bande large, pas forcément haute.`, r`Ce sont les barres les plus hautes, à l'arrière-plan à droite.`, r`Les 10 % les plus pauvres sont au premier plan, avec les barres les plus basses de leur pays.`] },
    { id: 'in9', notion: 'inegalites', enonce: r`En comparant les graphiques de 1980, 1990 et 2014, on observe que :`, choix: [r`les gratte-ciel sont devenus plus hauts : les inégalités internes ont augmenté dans de nombreux pays`, r`les inégalités ont disparu dans les pays riches`, r`les pays les plus riches en 1980 sont devenus les plus pauvres en 2014`], bonne: 0,
      pourquoi: [r`En 1980 les gratte-ciel étaient moins élevés. Ils ont grandi ensuite.`, r`C'est l'inverse : les écarts entre les 10 % les plus riches et le reste se sont creusés.`, r`Non : les pays les plus riches en 1980 sont toujours en tête en 2014.`] },
    { id: 'ino1', notion: 'inegalites', ouverte: true, enonce: r`Quelle différence y a-t-il entre l'inégalité intra-pays et l'inégalité inter-pays ? Comment ont-elles évolué depuis 1 000 ans ?`,
      modele: r`L'inégalité intra-pays est l'écart de revenu entre les riches et les pauvres à l'intérieur d'un même pays ; on peut la mesurer par le ratio entre le revenu moyen des 10 % les plus riches et celui des 10 % les plus pauvres. L'inégalité inter-pays est l'écart entre les revenus moyens des différents pays. Il y a 1 000 ans, le monde était « plat » : les différences entre régions étaient faibles, même s'il y avait partout des riches et des pauvres. Aujourd'hui, les deux formes d'inégalité semblent avoir augmenté, mais ce sont surtout les différences de revenu moyen entre pays qui sont bien plus importantes que par le passé.`,
      attendu: [r`Intra-pays : entre riches et pauvres <b>dans</b> un pays.`, r`Inter-pays : entre les revenus moyens <b>des</b> pays.`, r`Il y a 1 000 ans, le monde était « plat ».`, r`Aujourd'hui les écarts <b>entre pays</b> sont bien plus importants que par le passé.`] },
    { id: 'ino2', notion: 'inegalites', ouverte: true, enonce: r`Expliquez pourquoi on peut lier l'inégalité croissante entre pays à la croissance en « crosse de hockey ».`,
      modele: r`Pendant très longtemps, les standards de vie n'ont pas augmenté de manière soutenue, et les écarts entre pays étaient faibles. Quand la croissance soutenue a démarré, elle l'a fait à des moments différents selon les endroits. Les pays qui ont décollé il y a un siècle ou plus, comme le Royaume-Uni, le Japon ou l'Italie, sont maintenant riches. Les pays qui n'ont décollé que récemment, ou pas du tout, sont restés dans la zone « plate ». C'est ce décalage dans les dates de décollage qui a creusé l'écart de revenu moyen entre pays.`,
      attendu: [r`Longue période sans croissance soutenue, où les écarts entre pays sont faibles.`, r`Le décollage a lieu à des <b>moments différents</b> selon les pays.`, r`Les pays partis tôt (Royaume-Uni, Japon, Italie) sont riches.`, r`Les pays partis tard ou pas du tout sont dans la zone « plate ».`] },

    /* ---------- PIB et revenu disponible ---------- */
    { id: 'pb1', notion: 'pib', enonce: r`Le PIB mesure :`, choix: [r`la valeur marchande de la production de biens et services finaux dans l'économie au cours d'une période`, r`la valeur de tout ce que possèdent les habitants du pays à une date donnée`, r`le revenu qui reste aux ménages après impôts et transferts`], bonne: 0,
      pourquoi: [r`C'est la définition du cours : une production, finale, sur une période.`, r`Confusion entre un stock (ce qu'on possède à une date) et un flux (ce qu'on produit pendant une période). Le PIB est un flux.`, r`Cela décrit le revenu disponible, pas le PIB.`] },
    { id: 'pb2', notion: 'pib', enonce: r`Pourquoi la production de biens intermédiaires est-elle exclue du PIB ?`, choix: [r`parce qu'ils n'ont aucune valeur marchande`, r`pour éviter de compter leur valeur en double`, r`parce qu'ils sont produits par l'État`], bonne: 1,
      pourquoi: [r`Ils ont un prix : la farine se vend. Le problème est ailleurs.`, r`Leur valeur est déjà comprise dans le prix du bien final.`, r`Les biens intermédiaires sont le plus souvent produits par des entreprises.`] },
    { id: 'pb3', notion: 'pib', gen: () => {
      const pib = tirer([300, 600, 1200]), pop = tirer([20, 30, 40, 60]), v = pib * 1000 / pop;
      return { enonce: r`Un pays a un PIB de ${nb(pib)} milliards d'euros et ${pop} millions d'habitants. Son PIB par tête est de :`,
        choix: [`${nb(v)} euros`, `${nb(v / 10)} euros`, `${nb(v * 10)} euros`], bonne: 0,
        pourquoi: [r`PIB divisé par la population : $${fr(pib)} \div ${pop} = ${fr(pib / pop, 2)}$ milliers d'euros.`,
          r`Dix fois trop peu. Un milliard vaut 1 000 millions : des milliards divisés par des millions donnent des <b>milliers</b>.`,
          r`Dix fois trop. Un milliard vaut 1 000 millions : des milliards divisés par des millions donnent des <b>milliers</b>, soit ici $${fr(pib / pop, 2)}$ milliers d'euros.`],
        correction: [[r`On divise le PIB par la population.`, r`\text{PIB par tête} = \dfrac{${fr(pib)} \text{ milliards}}{${pop} \text{ millions}}`],
          [r`Un milliard, c'est 1 000 millions : le résultat est en milliers.`, r`\dfrac{${fr(pib)}}{${pop}} = ${fr(pib / pop, 2)} \text{ milliers}`],
          [r`On écrit le résultat en euros.`, r`${fr(v)} \text{ euros}`]] };
    } },
    { id: 'pb4', notion: 'pib', gen: () => {
      const R = tirer([2000, 2500, 3000, 4000]), T = tirer([300, 400, 500, 600]), Tr = tirer([100, 150, 200]);
      return { enonce: r`Une personne a un revenu total de ${nb(R)} €. Elle paie ${T} € de taxes et reçoit ${Tr} € de transferts du gouvernement. Son revenu disponible est de :`,
        choix: [`${nb(R - T + Tr)} €`, `${nb(R - T - Tr)} €`, `${nb(R - T)} €`], bonne: 0,
        pourquoi: [r`Revenu total, moins les taxes, plus les transferts.`,
          r`Tu as soustrait les transferts. Ce sont des sommes <b>reçues</b> : on les ajoute.`,
          r`Tu as oublié les transferts : il faut les ajouter après avoir retiré les taxes.`],
        correction: [[r`On part de la formule.`, r`\text{Revenu disponible} = \text{Revenu total} - \text{taxes} + \text{transferts}`],
          [r`On retire les taxes.`, r`${fr(R)} - ${T} = ${fr(R - T)}`],
          [r`On ajoute les transferts.`, r`${fr(R - T)} + ${Tr} = ${fr(R - T + Tr)}`]] };
    } },
    { id: 'pb5', notion: 'pib', enonce: r`Lequel de ces éléments est compté dans le PIB mais pas dans le revenu disponible des ménages ?`, choix: [r`l'éducation fournie par l'État`, r`les repas préparés à la maison`, r`le temps libre`], bonne: 0,
      pourquoi: [r`Le PIB inclut les biens et services fournis par l'État ; ils n'entrent pas dans le revenu disponible.`, r`La production domestique n'est pas vendue : elle n'est ni dans le PIB ni dans le revenu disponible.`, r`Le temps libre n'est mesuré par aucun des deux : c'est une de leurs limites.`] },
    { id: 'pb6', notion: 'pib', enonce: r`Deux pays ont exactement le même PIB par tête. On peut en conclure que :`, choix: [r`leurs habitants ont le même bien-être`, r`ils ont le même PIB total`, r`leur revenu moyen est le même, mais pas forcément sa répartition`], bonne: 2,
      pourquoi: [r`Le PIB par tête est une mesure imparfaite du bien-être : il ignore le temps libre, l'environnement, la répartition.`, r`Le PIB total dépend aussi de la population : même PIB par tête, mais populations différentes, donc PIB différents.`, r`Une moyenne identique peut cacher des répartitions très différentes entre riches et pauvres.`] },
    { id: 'pb7', notion: 'pib', enonce: r`La garde des enfants assurée gratuitement par les parents à la maison :`, choix: [r`contribue au bien-être mais échappe aux mesures du revenu, car elle n'est pas vendue`, r`est comptée dans le PIB à son prix de marché`, r`est comptée dans le revenu disponible comme un transfert`], bonne: 0,
      pourquoi: [r`Les biens et services produits au sein du ménage ne sont pas achetés : c'est une des limites de ces mesures.`, r`Le PIB mesure une valeur <b>marchande</b>. Ce qui n'est pas vendu n'a pas de prix à additionner.`, r`Un transfert est une somme versée par l'État, comme une allocation chômage.`] },
    { id: 'pb8', notion: 'pib', enonce: r`D'une année à l'autre, toutes les quantités produites restent identiques, mais tous les prix augmentent de 2 %. Alors :`, choix: [r`le PIB nominal augmente de 2 % et le PIB réel ne change pas`, r`le PIB nominal et le PIB réel augmentent tous deux de 2 %`, r`le PIB réel augmente de 2 % et le PIB nominal ne change pas`], bonne: 0,
      pourquoi: [r`Le PIB nominal suit les prix du moment. Le PIB réel, à prix constants, ne mesure que les quantités : elles n'ont pas bougé.`, r`Le PIB réel est calculé à prix constants : une simple hausse des prix ne le fait pas bouger.`, r`Tu as inversé les deux : c'est le nominal qui réagit aux prix, pas le réel.`] },
    { id: 'pb9', notion: 'pib', enonce: r`Le revenu disponible se calcule ainsi :`, choix: [r`revenu total + taxes − transferts gouvernementaux`, r`revenu total − taxes + transferts gouvernementaux`, r`PIB ÷ population`], bonne: 1,
      pourquoi: [r`Signes inversés : les taxes sont payées (on les retire), les transferts sont reçus (on les ajoute).`, r`On retire ce qu'on verse à l'État, on ajoute ce qu'il nous verse.`, r`C'est le PIB par tête. Et PIB par tête $\neq$ revenu disponible.`] },
    { id: 'pb10', notion: 'pib', enonce: r`Dans un groupe, la moitié des membres a un revenu de 10 000 et l'autre moitié un revenu de 500. Le revenu moyen du groupe est de :`, choix: ['5 250', '5 000', '10 500'], bonne: 0,
      pourquoi: [r`$(10\,000 + 500) \div 2 = 5\,250$. Une moyenne correcte, qui cache pourtant une moitié du groupe dans la pauvreté.`, r`5 000 serait la moyenne si l'autre moitié n'avait rien du tout. Elle a 500.`, r`Tu as additionné les deux revenus sans diviser par 2.`],
      correction: [[r`Les deux moitiés ont le même poids : on fait la moyenne des deux revenus.`, r`\dfrac{10\,000 + 500}{2}`], [r`On calcule.`, r`\dfrac{10\,500}{2} = 5\,250`]] },
    { id: 'pbo1', notion: 'pib', ouverte: true, enonce: r`Définissez le PIB et expliquez pourquoi les biens intermédiaires en sont exclus.`,
      modele: r`Le produit intérieur brut (PIB) est une mesure de la valeur marchande de la production de biens et services finaux dans l'économie au cours d'une période, en général une année. La production de biens intermédiaires, c'est-à-dire ceux qui servent à produire d'autres biens, est exclue afin d'éviter de compter en double : leur valeur est déjà comprise dans le prix du bien final. Par exemple, la farine achetée par le boulanger est déjà dans le prix du pain. Divisé par la population, le PIB donne le PIB par tête, qui s'interprète comme un revenu moyen.`,
      attendu: [r`Valeur <b>marchande</b> de la production.`, r`Biens et services <b>finaux</b>.`, r`Au cours d'une <b>période</b>.`, r`Biens intermédiaires exclus pour éviter le <b>double comptage</b>.`] },
    { id: 'pbo2', notion: 'pib', ouverte: true, enonce: r`Quelle différence y a-t-il entre le PIB par tête et le revenu disponible ? Pourquoi sont-ils tous deux des mesures imparfaites du bien-être ?`,
      modele: r`Le PIB par tête est le PIB divisé par la population : c'est un revenu moyen. Le revenu disponible est le revenu total moins les taxes plus les transferts gouvernementaux : c'est ce qu'une personne peut effectivement dépenser. Les deux diffèrent, notamment parce que le PIB inclut les biens et services fournis par l'État, comme l'éducation, qui ne sont pas dans le revenu disponible. Tous deux sont des mesures imparfaites du bien-être : ils ignorent le temps libre, la qualité de l'environnement, la production réalisée à la maison, et une moyenne ne dit rien de la répartition des revenus.`,
      attendu: [r`PIB par tête = PIB / population (revenu moyen).`, r`Revenu disponible = revenu total − taxes + transferts.`, r`Le PIB inclut les services fournis par l'État, pas le revenu disponible.`, r`Limites : temps libre, environnement, production domestique, répartition cachée par la moyenne.`] },

    /* ---------- La crosse de hockey ---------- */
    { id: 'cr1', notion: 'crosse', gen: () => {
      const y0 = tirer([1000, 2000, 4000, 5000, 10000, 20000]), t = tirer([2, 4, 5, 10, 20]), d = y0 * t / 100, y1 = y0 + d;
      return { enonce: r`Le PIB par tête d'un pays passe de ${nb(y0)} à ${nb(y1)} dollars. Son taux de croissance est de :`,
        choix: [`${t} %`, `${nb(t / 10)} %`, `${100 + t} %`], bonne: 0,
        pourquoi: [r`Variation divisée par valeur initiale : $${fr(d)} \div ${fr(y0)} = ${fr(t / 100)}$, soit ${t} %.`,
          r`Erreur de virgule : $${fr(t / 100)}$ s'écrit ${t} %, car on multiplie par 100 pour passer en pourcentage.`,
          r`C'est le rapport entre la valeur finale et la valeur initiale. Le taux de croissance ne garde que la <b>variation</b>.`],
        correction: [[r`On calcule la variation.`, r`${fr(y1)} - ${fr(y0)} = ${fr(d)}`],
          [r`On divise par la valeur initiale.`, r`\dfrac{${fr(d)}}{${fr(y0)}} = ${fr(t / 100)}`],
          [r`On passe en pourcentage.`, r`${fr(t / 100)} = ${t}\,\%`]] };
    } },
    { id: 'cr2', notion: 'crosse', enonce: r`Le PIB par tête de la Grèce était de 22 494 dollars en 2012 et de 21 966 dollars en 2013. Son taux de croissance entre 2012 et 2013 est d'environ :`, choix: ['−2,35 %', '2,35 %', '−0,24 %'], bonne: 0,
      pourquoi: [r`La variation est $-528$. Divisée par la valeur de 2012 : $-528 \div 22\,494 \approx -0{,}0235$.`, r`Le PIB par tête a <b>baissé</b> : le taux de croissance est négatif.`, r`Erreur de virgule : 1 % de 22 494 fait environ 225. Une baisse de 528 fait donc un peu plus de 2 %, pas 0,2 %.`],
      correction: [[r`Variation : valeur finale moins valeur initiale.`, r`21\,966 - 22\,494 = -528`], [r`Repère de tête : 1 % de 22 494 vaut environ 225.`, r`528 \approx 2{,}35 \times 225`], [r`Le taux est négatif, car le PIB par tête a baissé.`, r`\dfrac{-528}{22\,494} \approx -2{,}35\,\%`]] },
    { id: 'cr3', notion: 'crosse', enonce: r`Sur une échelle de rapport, une série qui croît à un taux constant est représentée par :`, choix: [r`une droite`, r`une courbe de plus en plus pentue`, r`une droite horizontale`], bonne: 0,
      pourquoi: [r`À taux constant, la valeur est multipliée par le même facteur à chaque période : sur une échelle de rapport, cela donne une droite.`, r`C'est ce qu'on verrait sur une échelle ordinaire. Sur une échelle de rapport, la courbe devient une droite.`, r`Une droite horizontale voudrait dire que la valeur ne change pas : taux de croissance nul.`] },
    { id: 'cr4', notion: 'crosse', enonce: r`Le PIB par tête d'un pays double tous les 100 ans. Sur une échelle ordinaire (linéaire), sa courbe est :`, choix: [r`une droite croissante`, r`une courbe de plus en plus pentue`, r`une courbe de moins en moins pentue`], bonne: 1,
      pourquoi: [r`Une droite voudrait dire qu'on ajoute le même <b>montant</b> à chaque période. Ici on ajoute le même pourcentage.`, r`Doubler, c'est ajouter de plus en plus : 500, puis 1 000, puis 2 000… La courbe se redresse.`, r`C'est l'inverse : les montants ajoutés grossissent à chaque siècle.`] },
    { id: 'cr5', notion: 'crosse', enonce: r`Sur une échelle de rapport, un pays passe de 500 à 1 000 dollars en un siècle ; un autre passe de 2 000 à 4 000 dollars en un siècle. Les deux segments ont :`, choix: [r`la même pente`, r`une pente quatre fois plus forte pour le second`, r`une pente deux fois plus forte pour le second`], bonne: 0,
      pourquoi: [r`Dans les deux cas le revenu double en un siècle : même taux de croissance, donc même pente.`, r`Le gain en dollars est quatre fois plus grand (2 000 contre 500), mais l'échelle de rapport montre les proportions, pas les montants.`, r`Aucune raison : les deux pays doublent sur la même durée.`] },
    { id: 'cr6', notion: 'crosse', enonce: r`Quel pays a été le premier à connaître une croissance soutenue ?`, choix: [r`la Grande-Bretagne, vers 1650`, r`le Japon, vers 1870`, r`la Chine, au milieu du 18e siècle`], bonne: 0,
      pourquoi: [r`La Grande-Bretagne a été la première ; sa croissance a démarré vers 1650.`, r`Le Japon a décollé vers 1870, plus de deux siècles après la Grande-Bretagne.`, r`Pour la Chine, la charnière date de la deuxième moitié du XXe siècle.`] },
    { id: 'cr7', notion: 'crosse', enonce: r`Au Japon, la croissance soutenue a démarré vers :`, choix: ['1650', '1870', '1950'], bonne: 1,
      pourquoi: [r`1650, c'est la Grande-Bretagne.`, r`Le coude du Japon apparaît vers 1870.`, r`La deuxième moitié du XXe siècle concerne la Chine et l'Inde.`] },
    { id: 'cr8', notion: 'crosse', enonce: r`Pour la Chine et l'Inde, la charnière de la crosse de hockey a eu lieu :`, choix: [r`au milieu du 18e siècle`, r`vers 1870`, r`dans la deuxième moitié du XXe siècle`], bonne: 2,
      pourquoi: [r`Le milieu du 18e siècle correspond à la charnière de la Grande-Bretagne.`, r`1870, c'est le Japon.`, r`Ces deux pays ont décollé tard, dans la deuxième moitié du XXe siècle.`] },
    { id: 'cr9', notion: 'crosse', enonce: r`Sur une échelle de rapport, la courbe du pays A est plus pentue que celle du pays B sur la même période. Cela signifie que :`, choix: [r`A a un taux de croissance plus élevé que B`, r`A a un PIB par tête plus élevé que B`, r`A a une population plus grande que B`], bonne: 0,
      pourquoi: [r`Sur une échelle de rapport, la pente indique le taux de croissance.`, r`Confusion entre niveau et taux. Le niveau se lit à la <b>hauteur</b> de la courbe, pas à sa pente.`, r`Le graphique porte sur le PIB par tête : la population n'y apparaît pas.`] },
    { id: 'cr10', notion: 'crosse', enonce: r`D'après le cours, dans certaines économies, les améliorations significatives des niveaux de vie n'ont eu lieu :`, choix: [r`qu'après avoir obtenu l'indépendance de pays européens`, r`que pendant la période coloniale`, r`qu'au Moyen Âge`], bonne: 0,
      pourquoi: [r`Exemple de l'Inde : son PIB par tête a même chuté sous l'Empire colonial britannique.`, r`C'est l'inverse : sous la domination coloniale, le niveau de vie de l'Inde a reculé.`, r`Au Moyen Âge, aucun pays ne connaît de croissance soutenue : c'est le manche de la crosse.`] },
    { id: 'cr11', notion: 'crosse', enonce: r`Sur une échelle de rapport, si le PIB par tête quadruple en 100 ans au lieu de doubler, la droite est :`, choix: [r`quatre fois plus pentue`, r`deux fois plus pentue`, r`aussi pentue`], bonne: 1,
      pourquoi: [r`Quadrupler, c'est doubler deux fois, pas quatre fois.`, r`Quadrupler, c'est doubler deux fois : on monte de deux graduations au lieu d'une.`, r`Une croissance plus rapide donne forcément une droite plus pentue.`] },
    { id: 'cr12', notion: 'crosse', enonce: r`La diapositive d'ouverture de l'unité parle d'une croissance rapide et soutenue des standards de vie moyens depuis :`, choix: ['1700', `l'an 1000`, '1950'], bonne: 0,
      pourquoi: [r`« Une croissance rapide et soutenue des standards de vie moyens depuis 1700. Comment est-ce arrivé ? » C'est la question de toute l'unité.`, r`L'an 1000 est le début du graphique. Pendant des siècles, les courbes restent presque plates : c'est le manche de la crosse.`, r`La deuxième moitié du XXe siècle est la charnière de la Chine et de l'Inde, pas le début de la croissance des standards de vie moyens.`] },
    { id: 'cro1', notion: 'crosse', ouverte: true, enonce: r`Qu'appelle-t-on la croissance en « crosse de hockey » ? Que nous apprend-elle ?`,
      modele: r`La croissance en « crosse de hockey » désigne la forme de la courbe du PIB par tête sur très longue période : elle reste plate pendant des siècles, puis se redresse brusquement à partir d'une charnière et monte de façon rapide et soutenue. Elle nous apprend deux choses. D'abord, pendant très longtemps, les niveaux de vie n'ont pas augmenté de manière durable. Ensuite, le décollage a eu lieu à des moments différents selon les pays : vers 1650 en Grande-Bretagne, vers 1870 au Japon, dans la deuxième moitié du XXe siècle en Chine et en Inde. Ce décalage explique les écarts de niveau de vie actuels entre pays.`,
      attendu: [r`La forme : longue période plate, puis croissance <b>rapide et soutenue</b> du PIB par tête.`, r`Pendant longtemps, pas de hausse durable des niveaux de vie.`, r`Décollage à des dates différentes : Grande-Bretagne vers 1650, Japon vers 1870, Chine et Inde deuxième moitié du XXe siècle.`, r`Conséquence : des écarts importants entre pays.`] },
    { id: 'cro2', notion: 'crosse', ouverte: true, enonce: r`Quelle différence y a-t-il entre comparer des niveaux et comparer des taux de croissance ? À quoi sert l'échelle de rapport ?`,
      modele: r`Comparer des niveaux, c'est comparer les valeurs elles-mêmes : quel pays a le PIB par tête le plus élevé. Comparer des taux de croissance, c'est comparer la vitesse à laquelle ces valeurs changent, en pourcentage. Un pays peut avoir un niveau faible et un taux élevé. L'échelle de rapport, où chaque graduation double la valeur, sert à comparer les taux de croissance : une série qui croît à taux constant y est représentée par une droite, et plus la droite est pentue, plus le taux de croissance est élevé.`,
      attendu: [r`Niveau : la valeur (qui est le plus riche).`, r`Taux de croissance : la variation rapportée à la valeur initiale (qui s'enrichit le plus vite).`, r`Échelle de rapport : chaque graduation double la valeur.`, r`Taux constant = droite ; pente plus forte = taux plus élevé.`] },
    { id: 'cro3', notion: 'crosse', ouverte: true, enonce: r`Le PIB par tête d'un pays passe de 20 000 à 21 000 dollars en un an. Calculez son taux de croissance en expliquant la méthode.`,
      modele: r`Le taux de croissance est la variation divisée par la valeur initiale. La variation vaut $21\,000 - 20\,000 = 1\,000$ dollars. On la divise par la valeur initiale : $1\,000 \div 20\,000 = 0{,}05$. Le taux de croissance est donc de 5 %. Il est positif, car le PIB par tête a augmenté.`,
      attendu: [r`La formule : variation / valeur <b>initiale</b>.`, r`La variation : 1 000 dollars.`, r`Le résultat : $0{,}05$, soit 5 %.`] },

    /* ---------- La révolution technologique ---------- */
    { id: 'te1', notion: 'technologie', enonce: r`En économie, une technologie est :`, choix: [r`la description d'un processus qui utilise des matières premières et d'autres inputs à des fins de production`, r`une machine récente et perfectionnée`, r`l'ensemble des connaissances scientifiques d'un pays`], bonne: 0,
      pourquoi: [r`C'est un procédé : une façon de combiner des inputs (matières, travail, machines) pour produire.`, r`C'est le sens courant. En économie, la machine n'est qu'un des inputs du processus.`, r`Les connaissances nourrissent le progrès, mais la technologie désigne un processus de production précis.`] },
    { id: 'te2', notion: 'technologie', enonce: r`La révolution industrielle a débuté :`, choix: [r`aux États-Unis au 19e siècle`, r`en Grande-Bretagne au 18e siècle`, r`au Japon vers 1870`], bonne: 1,
      pourquoi: [r`Elle s'est diffusée ensuite, mais elle a commencé en Grande-Bretagne, un siècle plus tôt.`, r`Une vague de progrès technologiques débutant en Grande-Bretagne au 18e siècle.`, r`1870 est la date du décollage japonais, bien après le début de la révolution industrielle.`] },
    { id: 'te3', notion: 'technologie', enonce: r`La révolution industrielle a transformé :`, choix: [r`une économie agraire et artisanale en une économie commerciale et industrielle`, r`une économie planifiée en une économie de marché`, r`une économie industrielle en une économie de services`], bonne: 0,
      pourquoi: [r`C'est la définition du cours.`, r`Cela décrirait la fin de la planification centralisée, pas la révolution industrielle.`, r`Avant la révolution industrielle, l'économie n'était pas industrielle mais agraire et artisanale.`] },
    { id: 'te4', notion: 'technologie', enonce: r`Les changements technologiques ont augmenté le niveau de vie parce qu'ils :`, choix: [r`réduisent la quantité d'effort-travail nécessaire pour produire ce dont nous avons besoin`, r`obligent à travailler davantage d'heures`, r`font monter les prix des biens`], bonne: 0,
      pourquoi: [r`Avec le même travail, on produit plus : le niveau de vie monte.`, r`Le gain ne vient pas de la durée du travail, mais de ce que produit chaque heure.`, r`Une hausse des prix n'ajoute aucun bien : le niveau de vie dépend des quantités produites.`] },
    { id: 'te5', notion: 'technologie', enonce: r`De nos jours, la productivité du travail dans la production de lumière est, par rapport à celle de nos ancêtres autour de leurs feux de camp :`, choix: [r`5 000 fois plus grande`, r`45 000 fois plus grande`, r`500 000 fois plus grande`], bonne: 2,
      pourquoi: [r`Il manque deux zéros : un demi-million, c'est 500 000.`, r`45 000 est le gain des ampoules fluocompactes de 1992 par rapport aux éclairages d'il y a deux siècles, pas par rapport au feu de camp.`, r`Un demi-million de fois, soit 500 000.`] },
    { id: 'te6', notion: 'technologie', enonce: r`Avec une technologie A, une heure de travail produit 20 lumens-heures. Avec une technologie B, elle en produit 180. De A à B, la productivité du travail a été multipliée par :`, choix: ['9', '160', '3 600'], bonne: 0,
      pourquoi: [r`$180 \div 20 = 9$.`, r`Tu as fait une soustraction. « Multipliée par » demande une division.`, r`Tu as multiplié les deux valeurs. On divise la nouvelle par l'ancienne.`],
      correction: [[r`On divise la nouvelle productivité par l'ancienne.`, r`\dfrac{180}{20} = 9`]] },
    { id: 'te7', notion: 'technologie', enonce: r`Le graphique de la vitesse de l'actualité montre que l'information :`, choix: [r`a circulé à environ 1 mile par heure pendant des siècles, puis a fortement accéléré au 19e siècle`, r`a accéléré régulièrement depuis l'an 1000`, r`circulait plus vite en 1500 qu'en 1865`], bonne: 0,
      pourquoi: [r`1 mph dans l'Antiquité comme en 1500, puis 2,7 mph en 1805 et 12 mph en 1865.`, r`Non : la courbe est plate jusque vers 1800. L'accélération est brutale, pas régulière.`, r`C'est l'inverse : 1 mph en 1500, 12 mph en 1865.`] },
    { id: 'te8', notion: 'technologie', enonce: r`Les progrès scientifiques remarquables associés à la charnière de la « crosse » de la Grande-Bretagne ont eu lieu :`, choix: [r`au 14e siècle`, r`au milieu du 18e siècle`, r`à la fin du 20e siècle`], bonne: 1,
      pourquoi: [r`Au 14e siècle, le monde est encore « plat » et sans croissance soutenue.`, r`Ils ont eu lieu plus ou moins en même temps que cette charnière, au milieu du 18e siècle.`, r`À la fin du 20e siècle, la Grande-Bretagne a décollé depuis longtemps.`] },
    { id: 'te9', notion: 'technologie', enonce: r`Deux boulangeries font le même pain. La première avec un four à bois et trois boulangers, la seconde avec un four électrique et un boulanger. Au sens économique, elles utilisent :`, choix: [r`deux technologies différentes`, r`la même technologie, puisque le produit est le même`, r`aucune technologie pour la première, car son four est ancien`], bonne: 0,
      pourquoi: [r`La technologie est le processus : ici les inputs et leur combinaison diffèrent.`, r`La technologie décrit la manière de produire, pas le produit obtenu.`, r`Toute façon de produire est une technologie, même ancienne : un feu de camp en est une pour produire de la lumière.`] },
    { id: 'teo1', notion: 'technologie', ouverte: true, enonce: r`Définissez la technologie au sens économique et expliquez comment les changements technologiques augmentent le niveau de vie.`,
      modele: r`En économie, une technologie est la description d'un processus utilisant un ensemble de matières premières et d'autres inputs, dont le travail de personnes ou de machines, à des fins de production. Ce n'est donc pas une machine mais une manière de produire, comme une recette. Un changement technologique réduit la quantité d'effort-travail nécessaire pour produire ce dont nous avons besoin. Chaque heure de travail produit alors davantage, ce qui a permis d'augmenter significativement notre niveau de vie.`,
      attendu: [r`Technologie = <b>processus</b> qui utilise des inputs (matières premières, travail, machines) pour produire.`, r`Le changement technologique réduit l'<b>effort-travail</b> nécessaire.`, r`Donc la productivité du travail et le niveau de vie augmentent.`] },
    { id: 'teo2', notion: 'technologie', ouverte: true, enonce: r`Qu'est-ce que la révolution industrielle ? Illustrez l'ampleur du progrès technologique par un exemple du cours.`,
      modele: r`La révolution industrielle est une vague de progrès technologiques débutant en Grande-Bretagne au 18e siècle, qui ont transformé une économie agraire et artisanale en une économie commerciale et industrielle. L'exemple de l'éclairage montre l'ampleur du changement : de nos jours, la productivité du travail dans la production de lumière est un demi-million de fois plus grande que pour nos ancêtres autour de leurs feux de camp. On peut citer aussi la vitesse de l'information, restée à environ 1 mile par heure pendant des siècles avant d'accélérer fortement au 19e siècle.`,
      attendu: [r`Vague de progrès technologiques, en <b>Grande-Bretagne</b>, au <b>18e siècle</b>.`, r`Passage d'une économie agraire et artisanale à une économie commerciale et industrielle.`, r`Un exemple chiffré : lumière (un demi-million de fois) ou vitesse de l'information.`] },

    /* ---------- Les conséquences environnementales ---------- */
    { id: 'en1', notion: 'environnement', enonce: r`Dans le classement du cours, lequel de ces impacts est un impact global ?`, choix: [r`les changements climatiques`, r`la pollution dans les villes`, r`la déforestation`], bonne: 0,
      pourquoi: [r`Le changement climatique touche toute la planète.`, r`La diapositive la range parmi les impacts locaux.`, r`La diapositive la range parmi les impacts locaux.`] },
    { id: 'en2', notion: 'environnement', enonce: r`Selon le cours, les effets de l'économie sur l'environnement résultent :`, choix: [r`uniquement de la croissance de la population`, r`à la fois de l'expansion de l'économie et de la manière dont elle est organisée`, r`uniquement du progrès technologique`], bonne: 1,
      pourquoi: [r`La population joue, mais le cours retient deux causes : la taille de l'économie et son organisation.`, r`Deux causes : combien on produit, et comment l'économie est organisée.`, r`La technologie peut aussi faire partie de la solution, en économisant les ressources.`] },
    { id: 'en3', notion: 'environnement', enonce: r`Quand le cours parle de « la manière dont l'économie est organisée », il donne comme exemple :`, choix: [r`ce qui est valorisé et conservé`, r`la croissance de la production totale`, r`le nombre d'habitants`], bonne: 0,
      pourquoi: [r`Qu'est-ce qu'on valorise, qu'est-ce qu'on préserve : c'est une question d'organisation.`, r`La production totale illustre l'autre cause : l'expansion de l'économie.`, r`La population relève de la taille, pas de l'organisation.`] },
    { id: 'en4', notion: 'environnement', enonce: r`Selon le cours, la révolution technologique permanente :`, choix: [r`pourrait faire partie de la solution, en permettant une utilisation plus économe des ressources`, r`ne peut qu'aggraver les problèmes environnementaux`, r`n'a aucun lien avec l'environnement`], bonne: 0,
      pourquoi: [r`Exemple : produire plus de lumière avec moins de chaleur, donc moins de combustible.`, r`Elle a mené à la dépendance aux énergies fossiles, mais elle peut aussi économiser les ressources.`, r`Le lien existe dans les deux sens : elle fait partie du problème et de la solution.`] },
    { id: 'en5', notion: 'environnement', enonce: r`La courbe des températures de l'hémisphère Nord (de l'an 1000 à 2006) montre :`, choix: [r`une hausse régulière depuis l'an 1000`, r`une baisse continue depuis 1900`, r`des fluctuations pendant des siècles, puis une hausse nette au 20e siècle`], bonne: 2,
      pourquoi: [r`Non : pendant neuf siècles, la courbe oscille sans tendance à la hausse.`, r`C'est l'inverse : depuis 1900, les températures moyennes augmentent.`, r`La courbe oscille entre 0 et $-0{,}6$ °C environ, puis monte brutalement.`] },
    { id: 'en6', notion: 'environnement', enonce: r`D'après la diapositive, qu'est-ce qui agit sur l'environnement ?`, choix: [r`la production accrue et la croissance de la population`, r`la baisse de la production`, r`la seule hausse des prix`], bonne: 0,
      pourquoi: [r`Plus de production et plus d'habitants : plus de ressources prélevées et plus de rejets.`, r`La production a augmenté, pas baissé : c'est la crosse de hockey.`, r`Les prix ne prélèvent pas de ressources : ce sont les quantités produites qui comptent.`] },
    { id: 'en7', notion: 'environnement', enonce: r`Quel maillon relie la combustion d'énergies fossiles à la hausse des températures ?`, choix: [r`l'accumulation dans l'atmosphère du CO2 émis, un gaz à effet de serre`, r`la baisse de la population mondiale`, r`la hausse de la productivité de l'éclairage`], bonne: 0,
      pourquoi: [r`Brûler charbon, pétrole et gaz émet du CO2, qui s'accumule et réchauffe.`, r`La population a augmenté, et ce n'est pas le maillon entre combustion et température.`, r`L'éclairage plus efficace économise au contraire du combustible.`] },
    { id: 'en8', notion: 'environnement', enonce: r`L'exemple de l'éclairage montre que le progrès technique peut économiser des ressources, car :`, choix: [r`on produit davantage de lumière avec moins de chaleur, donc moins de combustible`, r`on s'éclaire beaucoup moins qu'autrefois`, r`produire de la lumière ne demande plus aucune ressource`], bonne: 0,
      pourquoi: [r`Moins de chaleur à produire, c'est moins de bois ou de combustibles fossiles brûlés.`, r`On s'éclaire au contraire beaucoup plus : le gain vient de l'efficacité.`, r`Il faut toujours de l'énergie, mais beaucoup moins par unité de lumière.`] },
    { id: 'eno1', notion: 'environnement', ouverte: true, enonce: r`Quelles sont les conséquences environnementales de la croissance économique, et de quoi résultent-elles ?`,
      modele: r`La production accrue et la croissance de la population agissent sur l'environnement. On distingue des impacts globaux, comme les changements climatiques, et des impacts locaux, comme la pollution dans les villes et la déforestation. Ces effets résultent à la fois de l'expansion de l'économie, illustrée par la croissance de la production totale, et de la manière dont l'économie est organisée, par exemple ce qui est valorisé et conservé.`,
      attendu: [r`Impacts <b>globaux</b> : changements climatiques.`, r`Impacts <b>locaux</b> : pollution dans les villes, déforestation.`, r`Cause 1 : l'expansion de l'économie (production totale).`, r`Cause 2 : la manière dont l'économie est organisée.`] },
    { id: 'eno2', notion: 'environnement', ouverte: true, enonce: r`Expliquez pourquoi la révolution technologique est à la fois liée au problème environnemental et une partie possible de sa solution.`,
      modele: r`La révolution technologique a permis la croissance en crosse de hockey de la production, qui s'appuie sur les énergies fossiles : leur combustion émet du CO2 et provoque le changement climatique. Elle est donc liée au problème. Mais la révolution technologique permanente pourrait aussi faire partie de la solution, en rendant possible une utilisation plus économe des ressources. Par exemple, on produit aujourd'hui beaucoup plus de lumière avec moins de chaleur, donc avec moins de combustible, et les progrès actuels permettent de recourir davantage aux énergies renouvelables.`,
      attendu: [r`La croissance de la production pèse sur l'environnement (énergies fossiles, CO2, climat).`, r`La technologie peut rendre possible une utilisation <b>plus économe des ressources</b>.`, r`Un exemple : l'éclairage, ou les énergies renouvelables.`] },

    /* ---------- Le capitalisme et ses institutions ---------- */
    { id: 'ca1', notion: 'capitalisme', enonce: r`Les institutions sont :`, choix: [r`les lois et règles informelles qui régulent les interactions sociales, parfois appelées les règles du jeu`, r`uniquement les administrations publiques d'un pays`, r`les entreprises les plus importantes d'un pays`], bonne: 0,
      pourquoi: [r`Lois écrites et règles informelles : tout ce qui encadre les interactions entre les personnes, et avec la biosphère.`, r`C'est le sens courant du mot, et il est trop étroit. Au sens du cours, les institutions sont des lois et des règles informelles : la propriété privée et les marchés en sont aussi.`, r`L'entreprise est une institution du capitalisme, mais le mot est bien plus large.`] },
    { id: 'ca2', notion: 'capitalisme', enonce: r`Les trois institutions principales d'un système capitaliste sont :`, choix: [r`la propriété privée, les marchés et la démocratie`, r`la propriété privée, les marchés et les entreprises`, r`les entreprises, l'État et la planification`], bonne: 1,
      pourquoi: [r`La démocratie est un système politique. Le capitalisme a existé sans elle.`, r`Capitalisme = propriété privée + marchés + entreprises.`, r`La planification par l'État caractérise un autre système économique : la planification centralisée.`] },
    { id: 'ca3', notion: 'capitalisme', enonce: r`Des trois institutions du capitalisme, laquelle est la plus récente ?`, choix: [r`l'entreprise`, r`la propriété privée`, r`le marché`], bonne: 0,
      pourquoi: [r`Propriété privée et marchés existaient bien avant. C'est l'entreprise qui fait basculer dans le capitalisme.`, r`La propriété privée existait déjà dans les économies de production familiale.`, r`Les marchés existaient déjà dans les économies où les familles produisaient et vendaient.`] },
    { id: 'ca4', notion: 'capitalisme', enonce: r`Laquelle de ces organisations est une entreprise au sens du cours ?`, choix: [r`une coopérative où le travail est fait par ses membres`, r`une compagnie d'eau détenue par l'État`, r`un supermarché détenu par des propriétaires privés, qui emploie des salariés et vend pour faire un profit`], bonne: 2,
      pourquoi: [r`Dans une coopérative, le travail n'est pas salarié : il manque le critère « embauchent du travail ».`, r`Un organisme d'État ne recherche pas le profit et ses biens capitaux sont propriété publique.`, r`Les quatre critères sont réunis : propriétaires privés, travail embauché et dirigé, vente, profit.`] },
    { id: 'ca5', notion: 'capitalisme', enonce: r`Selon le cours, une coopérative n'est pas une entreprise parce que :`, choix: [r`le travail n'y est pas salarié mais fait par des membres`, r`elle ne vend rien sur un marché`, r`ses biens capitaux appartiennent à l'État`], bonne: 0,
      pourquoi: [r`C'est la raison donnée sur la diapositive.`, r`Ce critère est celui des organismes à but non lucratif, pas des coopératives.`, r`Ce critère est celui des organismes d'État.`] },
    { id: 'ca6', notion: 'capitalisme', enonce: r`D'après la définition du cours, qu'est-ce qui distingue un échange sur un marché d'un don ?`, choix: [r`il est réciproque : chaque transfert a une contrepartie directe`, r`il est volontaire`, r`il porte sur des biens ou des services`], bonne: 0,
      pourquoi: [r`Sur un marché, on donne quelque chose contre autre chose. Dans un don, rien ne revient en échange.`, r`Un don est volontaire lui aussi. Le caractère volontaire distingue le marché du vol.`, r`Un don peut aussi porter sur un bien ou un service : cela ne les distingue pas.`] },
    { id: 'ca7', notion: 'capitalisme', enonce: r`Le rationnement alimentaire décidé par l'État en temps de guerre est-il un marché ?`, choix: [r`Non : les biens sont attribués par décision de l'État, pas par un échange volontaire`, r`Oui, puisque des biens passent d'une personne à une autre`, r`Oui, puisque l'État y joue le rôle du vendeur`], bonne: 0,
      pourquoi: [r`Un marché suppose des transferts réciproques et volontaires. Ici c'est un arrêté de l'État qui répartit.`, r`Tout transfert de biens n'est pas un marché : le don, le vol ou une décision de l'État en sont d'autres formes.`, r`L'État ne vend pas : il distribue selon une règle, sans que chacun choisisse.`] },
    { id: 'ca8', notion: 'capitalisme', enonce: r`Les biens capitaux sont :`, choix: [r`l'argent placé sur un compte en banque`, r`les ressources durables et coûteuses utilisées dans la production, comme les machines et les bâtiments`, r`toutes les ressources utilisées pour produire, y compris l'air et l'eau`], bonne: 1,
      pourquoi: [r`Confusion avec le sens financier du mot « capital ». Ici il s'agit d'équipements utilisés pour produire.`, r`Machines, bâtiments : durables, coûteux, utilisés dans la production.`, r`La définition exclut les ressources essentielles utilisées sans coût : air, eau, connaissances.`] },
    { id: 'ca9', notion: 'capitalisme', enonce: r`La propriété privée donne au propriétaire le droit :`, choix: [r`d'exclure l'usage par un tiers, de bénéficier lui-même de l'usage et d'échanger son droit`, r`d'utiliser le bien, mais sans pouvoir le vendre`, r`d'utiliser le bien tant que l'État ne l'attribue pas à quelqu'un d'autre`], bonne: 0,
      pourquoi: [r`Trois droits : exclure, bénéficier, échanger.`, r`Sans le droit d'échanger, ce n'est pas la propriété privée au sens du cours.`, r`C'était la situation du fermier soviétique : sa terre ne relevait justement pas de la propriété privée.`] },
    { id: 'ca10', notion: 'capitalisme', enonce: r`Quel système économique le cours associe-t-il à l'Union soviétique du XXe siècle ?`, choix: [r`le système féodal`, r`l'esclavagisme`, r`la planification centralisée`], bonne: 2,
      pourquoi: [r`Le système féodal est illustré par la plupart de l'Europe au Moyen Âge.`, r`L'esclavagisme est illustré par le Sud des États-Unis et les plantations des Caraïbes avant l'abolition.`, r`L'État y contrôlait la production et la distribution.`] },
    { id: 'ca11', notion: 'capitalisme', enonce: r`Un cordonnier travaille seul dans son atelier, avec ses propres outils, et vend ses chaussures. Pourquoi n'est-ce pas une entreprise au sens du cours ?`, choix: [r`il n'emploie pas d'autres personnes`, r`il ne cherche pas à faire de profit`, r`ses outils appartiennent à l'État`], bonne: 0,
      pourquoi: [r`Production individuelle : il manque le critère « embauchent et dirigent du travail ».`, r`Il vend pour gagner sa vie : ce n'est pas le critère qui manque ici.`, r`Ses outils sont à lui : c'est bien de la propriété privée.`] },
    { id: 'cao1', notion: 'capitalisme', ouverte: true, enonce: r`Définissez le capitalisme et présentez ses trois institutions principales.`,
      modele: r`Le capitalisme est un système économique dans lequel la forme principale d'organisation économique est l'entreprise, où les propriétaires privés de biens capitaux embauchent du travail afin de produire des biens et services afin de générer un profit. Ses trois institutions principales sont la propriété privée, les marchés et les entreprises. La propriété privée donne au propriétaire le droit d'exclure l'usage par un tiers, de bénéficier lui-même de l'usage et d'échanger son droit. Les marchés permettent d'échanger des biens et services par des transferts réciproques et volontaires. Les entreprises sont des organisations où des propriétaires privés embauchent et dirigent du travail pour vendre et générer un profit.`,
      attendu: [r`Un <b>système économique</b> dont la forme principale d'organisation est l'entreprise.`, r`Des propriétaires privés de biens capitaux embauchent du travail pour générer un <b>profit</b>.`, r`Les trois institutions : <b>propriété privée, marchés, entreprises</b>.`, r`Une phrase sur chacune.`] },
    { id: 'cao2', notion: 'capitalisme', ouverte: true, enonce: r`Qu'est-ce qu'une entreprise ? Citez deux formes d'organisation qui coexistent avec elle sans être des entreprises, en expliquant pourquoi.`,
      modele: r`Une entreprise est une organisation économique où des propriétaires privés de biens capitaux embauchent et dirigent du travail afin de produire des biens et services, afin de les vendre pour générer un profit. D'autres formes d'organisation coexistent avec elle dans une économie capitaliste. La production individuelle ou familiale n'est pas une entreprise, car elle n'emploie pas d'autres personnes. Une coopérative n'en est pas une non plus, car le travail n'y est pas salarié mais fait par des membres. On peut citer aussi les organismes à but non lucratif, qui ne recherchent pas de profits, et les organismes d'État, dont les biens capitaux sont propriété publique.`,
      attendu: [r`Propriétaires <b>privés</b> de biens capitaux.`, r`Qui <b>embauchent et dirigent</b> du travail.`, r`Pour <b>vendre</b> et générer un <b>profit</b>.`, r`Deux contre-exemples avec le critère manquant (famille : pas d'employés ; coopérative : travail non salarié ; non lucratif : pas de profit ; État : propriété publique).`] },
    { id: 'cao3', notion: 'capitalisme', ouverte: true, enonce: r`Définissez un marché en le distinguant du don, du vol et des transferts entre proches.`,
      modele: r`Un marché est une façon pour les personnes d'échanger des biens et services. Les transferts y sont directs et réciproques, contrairement à un don où rien n'est donné en retour. Ils sont volontaires et se font pour le bénéfice commun des deux parties, contrairement au vol. Enfin ils sont souvent impersonnels : on échange avec des inconnus, contrairement aux transferts entre famille et amis.`,
      attendu: [r`<b>Réciproque</b>, contrairement au don.`, r`<b>Volontaire</b> et pour le bénéfice commun, contrairement au vol.`, r`Souvent <b>impersonnel</b>, contrairement aux transferts entre famille et amis.`] },

    /* ---------- Spécialisation et avantage comparatif ---------- */
    { id: 'sp1', notion: 'specialisation', enonce: r`Selon le cours, le capitalisme a entraîné une croissance du niveau de vie grâce à :`, choix: [r`son impact sur la technologie et la spécialisation`, r`la hausse des prix et la baisse des salaires`, r`la suppression des marchés et la planification`], bonne: 0,
      pourquoi: [r`Deux canaux, qui augmentent tous deux la productivité des travailleurs.`, r`Ni l'un ni l'autre n'augmente la quantité de biens produits par heure de travail.`, r`C'est l'inverse : le capitalisme repose sur les marchés, pas sur leur suppression.`] },
    { id: 'sp2', notion: 'specialisation', enonce: r`Pourquoi les entreprises capitalistes adoptent-elles et développent-elles de nouvelles technologies ?`, choix: [r`parce que l'État les y oblige`, r`parce que la concurrence sur les marchés leur donne de fortes incitations à le faire`, r`parce qu'elles ne recherchent pas le profit`], bonne: 1,
      pourquoi: [r`Le cours ne parle pas d'obligation mais d'incitations.`, r`Une entreprise qui produit à moindre coût que ses concurrentes gagne des clients et des profits.`, r`C'est justement la recherche du profit, sous la pression des concurrents, qui pousse à innover.`] },
    { id: 'sp3', notion: 'specialisation', enonce: r`Le « learning-by-doing » désigne le fait que :`, choix: [r`on acquiert des compétences en produisant`, r`produire en grande quantité coûte moins cher par unité`, r`certaines personnes sont naturellement plus douées que d'autres`], bonne: 0,
      pourquoi: [r`L'apprentissage par la pratique : plus on fait une tâche, mieux on la fait.`, r`Ce sont les économies d'échelle, une autre source de gains.`, r`Ce sont les différences naturelles de compétences et de talents, une autre source de gains.`] },
    { id: 'sp4', notion: 'specialisation', enonce: r`On parle d'économies d'échelle quand :`, choix: [r`on devient plus habile à force de répéter une tâche`, r`l'échange permet à chacun de consommer davantage`, r`produire un grand nombre d'unités coûte moins cher, par unité, qu'en produire peu`], bonne: 2,
      pourquoi: [r`C'est le learning-by-doing.`, r`C'est le résultat de la spécialisation et de l'échange, pas la définition des économies d'échelle.`, r`Doubler tous les facteurs de production fait alors plus que doubler la production.`] },
    { id: 'sp5', notion: 'specialisation', enonce: r`Greta peut produire 1 250 pommes ou 50 tonnes de blé. Carlos peut produire 1 000 pommes ou 20 tonnes de blé. Qui a un avantage absolu ?`, choix: [r`Greta, dans les deux biens`, r`Greta dans le blé et Carlos dans les pommes`, r`Carlos, dans les deux biens`], bonne: 0,
      pourquoi: [r`Greta produit plus que Carlos de chaque bien : $1\,250 > 1\,000$ et $50 > 20$.`, r`C'est la répartition des avantages <b>comparatifs</b>. Pour l'avantage absolu, on regarde simplement qui produit le plus.`, r`Carlos produit moins dans les deux cas : il a un désavantage absolu.`] },
    { id: 'sp6', notion: 'specialisation', enonce: r`Avec les mêmes chiffres (Greta : 1 250 pommes ou 50 tonnes de blé ; Carlos : 1 000 pommes ou 20 tonnes), qui a l'avantage comparatif dans les pommes ?`, choix: [r`Greta, car elle produit plus de pommes que Carlos`, r`Carlos, car c'est dans les pommes qu'il est le moins désavantagé`, r`personne, car Greta est meilleure partout`], bonne: 1,
      pourquoi: [r`Produire plus, c'est l'avantage absolu. L'avantage comparatif de Greta est dans le blé, où son avance est la plus forte.`, r`Greta produit 2,5 fois plus de blé que lui, mais seulement 1,25 fois plus de pommes.`, r`Même celui qui est moins bon partout a un avantage comparatif : le bien où son retard est le plus faible.`] },
    { id: 'sp7', notion: 'specialisation', enonce: r`Greta produit 50 tonnes de blé, Carlos 20 tonnes. Greta produit combien de fois plus de blé que Carlos ?`, choix: ['2,5 fois', '1,25 fois', '30 fois'], bonne: 0,
      pourquoi: [r`$50 \div 20 = 2{,}5$.`, r`1,25 est le rapport pour les pommes : $1\,250 \div 1\,000$.`, r`30 est la différence ($50 - 20$), pas le rapport.`],
      correction: [[r`« Combien de fois plus » : on divise.`, r`\dfrac{50}{20} = \dfrac{5}{2} = 2{,}5`]] },
    { id: 'sp8', notion: 'specialisation', enonce: r`En autosuffisance, Greta et Carlos produisent au total 800 pommes et 44 tonnes de blé. Si Greta ne produit que du blé et Carlos que des pommes, la production totale devient :`, choix: [r`1 000 pommes et 50 tonnes de blé`, r`2 250 pommes et 70 tonnes de blé`, r`800 pommes et 44 tonnes de blé`], bonne: 0,
      pourquoi: [r`Greta : 50 tonnes de blé. Carlos : 1 000 pommes. Les deux totaux augmentent.`, r`Tu as additionné toutes les productions maximales. Mais chacun n'a qu'un seul temps de travail : il fait l'un <b>ou</b> l'autre.`, r`La spécialisation change la production totale : c'est tout son intérêt.`],
      correction: [[r`Greta consacre 100 % de son temps au blé.`, r`50 \text{ tonnes de blé},\ 0 \text{ pomme}`], [r`Carlos consacre 100 % de son temps aux pommes.`, r`1\,000 \text{ pommes},\ 0 \text{ tonne}`], [r`On compare à l'autosuffisance.`, r`1\,000 > 800 \qquad 50 > 44`]] },
    { id: 'sp9', notion: 'specialisation', enonce: r`Pourquoi la spécialisation a-t-elle besoin des marchés, dans une économie capitaliste ?`, choix: [r`parce qu'on ne peut se spécialiser que si l'on peut acquérir les autres biens dont on a besoin`, r`parce que ce sont les marchés qui forment les travailleurs`, r`parce que sans marché, il est impossible de produire quoi que ce soit`], bonne: 0,
      pourquoi: [r`Si Greta ne fait que du blé, il lui faut un moyen d'obtenir des pommes.`, r`La formation vient de la pratique (learning-by-doing), pas du marché.`, r`On peut produire sans marché : c'est l'autosuffisance. Mais on ne peut alors pas se spécialiser.`] },
    { id: 'sp10', notion: 'specialisation', enonce: r`Carlos peut produire 1 000 pommes ou 20 tonnes de blé en y consacrant tout son temps. Pour lui, produire une tonne de blé de plus revient à renoncer à :`, choix: ['50 pommes', '25 pommes', '20 pommes'], bonne: 0,
      pourquoi: [r`$1\,000 \div 20 = 50$ pommes par tonne de blé. C'est ce coût d'un bien mesuré dans l'autre bien que compare la définition de l'avantage comparatif du manuel. Ce calcul n'est pas sur les diapositives.`, r`25 pommes par tonne, c'est le coût pour Greta : $1\,250 \div 50$.`, r`20 est le nombre de tonnes que Carlos peut produire, pas un nombre de pommes.`],
      correction: [[r`Tout son temps donne 1 000 pommes ou 20 tonnes de blé : 20 tonnes « coûtent » 1 000 pommes.`, r`20 \text{ tonnes} \leftrightarrow 1\,000 \text{ pommes}`], [r`On ramène à une tonne.`, r`\dfrac{1\,000}{20} = 50 \text{ pommes par tonne}`]] },
    { id: 'sp11', notion: 'specialisation', enonce: r`Quel est le résultat « surprenant » de l'exemple de Greta et Carlos ?`, choix: [r`Greta achète des pommes à Carlos alors qu'elle pourrait les produire à un coût plus faible que lui`, r`Carlos devient plus productif que Greta dans les deux biens`, r`seul Carlos gagne à l'échange`], bonne: 0,
      pourquoi: [r`Tous les producteurs bénéficient de la spécialisation, même quand l'un se spécialise dans un bien que l'autre produirait à moindre coût.`, r`Les productivités ne changent pas : Greta garde son avantage absolu.`, r`Les deux gagnent : chacun consomme plus de pommes et plus de blé qu'en autosuffisance.`] },
    { id: 'sp12', notion: 'specialisation', enonce: r`Greta s'est spécialisée : elle a produit 50 tonnes de blé. Sur le marché, 1 tonne de blé s'échange contre 40 pommes. Elle vend 15 tonnes. Elle consomme alors :`, choix: [r`600 pommes et 35 tonnes de blé`, r`600 pommes et 50 tonnes de blé`, r`40 pommes et 35 tonnes de blé`], bonne: 0,
      pourquoi: [r`$15 \times 40 = 600$ pommes reçues, et $50 - 15 = 35$ tonnes gardées.`, r`Elle ne peut pas garder ses 50 tonnes : elle en a vendu 15.`, r`40 pommes, c'est le prix d'<b>une</b> tonne. Elle en vend 15.`],
      correction: [[r`Pommes reçues : 15 tonnes à 40 pommes la tonne.`, r`15 \times 40 = 600`], [r`Blé restant.`, r`50 - 15 = 35`]] },
    { id: 'spo1', notion: 'specialisation', ouverte: true, enonce: r`Quelle différence y a-t-il entre avantage absolu et avantage comparatif ? Illustrez avec l'exemple de Greta et Carlos.`,
      modele: r`Un producteur a un avantage absolu dans un bien quand il le produit avec moins de facteurs de production qu'un autre, donc quand il en produit davantage avec les mêmes moyens. Greta produit 1 250 pommes ou 50 tonnes de blé, Carlos 1 000 pommes ou 20 tonnes : Greta a un avantage absolu dans les deux biens. L'avantage comparatif compare les avances relatives. Greta produit 2,5 fois plus de blé que Carlos mais seulement 1,25 fois plus de pommes : elle a un avantage comparatif en blé. Carlos est moins désavantagé dans les pommes : il a un avantage comparatif en pommes. Chacun gagne à se spécialiser dans le bien où il a un avantage comparatif, puis à échanger.`,
      attendu: [r`Avantage absolu : produire plus (ou avec moins de facteurs) qu'un autre.`, r`Greta a l'avantage absolu dans les <b>deux</b> biens.`, r`Avantage comparatif : le bien où l'on est le plus avantagé ou le <b>moins désavantagé</b>.`, r`Greta : le blé. Carlos : les pommes.`] },
    { id: 'spo2', notion: 'specialisation', ouverte: true, enonce: r`Expliquez pourquoi la spécialisation augmente la productivité du travail, et pourquoi elle a besoin des marchés.`,
      modele: r`La spécialisation augmente la productivité du travail parce que nos compétences augmentent quand nous nous concentrons sur des activités plus restreintes. Trois raisons l'expliquent : le learning-by-doing, c'est-à-dire l'apprentissage par la pratique ; la possibilité de tirer parti des différences naturelles de compétences et de talents ; et les économies d'échelle. Mais les personnes ne peuvent se spécialiser que si elles peuvent acquérir les autres biens dont elles ont besoin. Dans une économie capitaliste, cela se fait au moyen des marchés, qui participent ainsi à l'augmentation de la productivité.`,
      attendu: [r`<b>Learning-by-doing</b>.`, r`<b>Différences naturelles</b> de compétences et de talents.`, r`<b>Économies d'échelle</b>.`, r`Il faut pouvoir acquérir les autres biens : c'est le rôle des <b>marchés</b>.`] },
    { id: 'spo3', notion: 'specialisation', ouverte: true, enonce: r`Par quels canaux le capitalisme a-t-il entraîné une croissance du niveau de vie ?`,
      modele: r`Le capitalisme a entraîné une croissance du niveau de vie par deux canaux. Le premier est son impact sur la technologie : les entreprises qui se concurrencent sur des marchés ont des incitations fortes à adopter et à développer de nouvelles technologies. Le second est la spécialisation : la croissance des entreprises et l'élargissement des marchés reliant le monde entier ont permis une spécialisation des tâches de production sans précédent. Avec la révolution technologique, ces deux canaux ont augmenté la productivité des travailleurs.`,
      attendu: [r`L'impact sur la <b>technologie</b> : concurrence, donc incitations à innover.`, r`La <b>spécialisation</b> : entreprises plus grandes et marchés plus larges.`, r`Les deux augmentent la <b>productivité</b> des travailleurs.`] },

    /* ---------- Le capitalisme a-t-il causé la croissance ? ---------- */
    { id: 'cs1', notion: 'causalite', enonce: r`Une expérience naturelle est :`, choix: [r`une étude qui exploite des groupes de comparaison apparus naturellement, sans que le chercheur les ait constitués`, r`une expérience menée en laboratoire sur des volontaires`, r`un sondage auprès d'un échantillon de la population`], bonne: 0,
      pourquoi: [r`L'Histoire, une loi ou un événement crée les groupes ; le chercheur se contente de les comparer.`, r`C'est une expérience conventionnelle, où le chercheur répartit lui-même les participants.`, r`Un sondage décrit une population, il ne compare pas deux groupes soumis à des conditions différentes.`] },
    { id: 'cs2', notion: 'causalite', enonce: r`Pourquoi la division de l'Allemagne fournit-elle une bonne expérience naturelle ?`, choix: [r`deux populations qui partageaient langue, culture et niveau de vie ont été soumises à deux systèmes économiques différents`, r`les deux Allemagnes avaient des cultures et des niveaux de vie très différents avant la guerre`, r`chaque Allemand a pu choisir librement son système économique`], bonne: 0,
      pourquoi: [r`Tout était semblable au départ, sauf le système économique : c'est ce qui permet d'isoler son effet.`, r`C'est l'inverse : en 1936, les niveaux de vie étaient identiques. Sinon la comparaison ne vaudrait rien.`, r`Si chacun avait choisi, les deux groupes ne seraient plus comparables. La division a été imposée.`] },
    { id: 'cs3', notion: 'causalite', enonce: r`Après la Deuxième Guerre mondiale, le système économique de l'Allemagne de l'Est était :`, choix: [r`le capitalisme`, r`la planification centrale`, r`le système féodal`], bonne: 1,
      pourquoi: [r`Le capitalisme est resté le système de l'Allemagne de l'Ouest.`, r`À l'est, l'État décidait de la production ; propriété privée, marchés et entreprises avaient presque disparu.`, r`Le système féodal renvoie à l'Europe du Moyen Âge.`] },
    { id: 'cs4', notion: 'causalite', enonce: r`En 1989, à la chute du Mur de Berlin, le PIB par tête de l'Allemagne de l'Est était :`, choix: [r`égal à celui de l'Allemagne de l'Ouest`, r`le double de celui de l'Allemagne de l'Ouest`, r`environ la moitié de celui de l'Allemagne de l'Ouest`], bonne: 2,
      pourquoi: [r`Ils étaient identiques en 1936, plus du tout en 1989.`, r`C'est l'inverse : c'est l'Ouest qui était deux fois plus riche.`, r`Il était moitié moindre.`] },
    { id: 'cs5', notion: 'causalite', enonce: r`Que peut-on conclure de l'expérience naturelle allemande ?`, choix: [r`que le capitalisme génère toujours une croissance rapide`, r`que la divergence des institutions économiques a eu un impact sur le niveau de vie des Allemands`, r`que la planification centralisée garantit toujours la stagnation`], bonne: 1,
      pourquoi: [r`Trop général : certaines économies capitalistes n'ont pas réussi.`, r`C'est la conclusion limitée du cours, valable pour la seconde moitié du 20e siècle en Allemagne.`, r`Trop général : un seul cas ne suffit pas à établir une loi.`] },
    { id: 'cs6', notion: 'causalite', enonce: r`Le Botswana et le Nigéria sont tous deux riches en ressources naturelles. Selon le manuel, leurs trajectoires contrastées s'expliquent par :`, choix: [r`la qualité de leurs institutions`, r`la quantité de leurs ressources naturelles`, r`leur nombre d'habitants`], bonne: 0,
      pourquoi: [r`Ils diffèrent notamment par la corruption et le détournement de fonds publics.`, r`Les deux en ont beaucoup (diamants, pétrole) : ce n'est pas ce qui les distingue.`, r`Le cours n'invoque pas la population, mais les institutions.`] },
    { id: 'cs7', notion: 'causalite', enonce: r`Quand le cours dit que « les conditions économiques peuvent ne pas être remplies », il vise :`, choix: [r`le mauvais fonctionnement des entreprises, de la propriété privée et des marchés`, r`l'absence de démocratie`, r`une population trop peu nombreuse`], bonne: 0,
      pourquoi: [r`Propriété mal garantie, marchés non concurrentiels, entreprises tenues par des proches du pouvoir.`, r`La démocratie relève du système politique, pas des conditions économiques.`, r`Le cours ne cite pas la taille de la population.`] },
    { id: 'cs8', notion: 'causalite', enonce: r`Un système politique détermine :`, choix: [r`comment les entreprises fixent leurs prix`, r`qui possède les biens capitaux`, r`comment le gouvernement est sélectionné, et comment il prend et met en œuvre ses décisions`], bonne: 2,
      pourquoi: [r`Les prix relèvent des marchés, donc du système économique.`, r`La propriété des biens capitaux caractérise le système économique.`, r`C'est la définition du cours.`] },
    { id: 'cs9', notion: 'causalite', enonce: r`Quel est le lien entre capitalisme et démocratie, selon le cours ?`, choix: [r`ils coexistent dans la plupart des pays aujourd'hui, mais le capitalisme a aussi coexisté avec des systèmes non démocratiques`, r`le capitalisme n'existe que dans les démocraties`, r`ils sont incompatibles`], bonne: 0,
      pourquoi: [r`Exemples non démocratiques : le Chili de 1973 à 1990, le Brésil de 1964 à 1985, le Japon jusqu'en 1945.`, r`Faux : en Grande-Bretagne, le capitalisme est apparu bien avant la démocratie.`, r`Ils coexistent dans la plupart des pays aujourd'hui.`] },
    { id: 'cs10', notion: 'causalite', enonce: r`Le capitalisme et la croissance soutenue apparaissent à peu près à la même époque. Cette seule observation établit :`, choix: [r`une corrélation, pas encore une causalité`, r`que le capitalisme a causé la croissance`, r`que la croissance a causé le capitalisme`], bonne: 0,
      pourquoi: [r`Deux choses qui évoluent ensemble : c'est une corrélation. La causalité demande un mécanisme et des preuves.`, r`Trop rapide : les Lumières apparaissent aussi à cette époque. Coïncider n'est pas causer.`, r`Même erreur dans l'autre sens : la simultanéité ne dit pas dans quel sens va la cause.`] },
    { id: 'cs11', notion: 'causalite', enonce: r`Selon le cours, en plus de régir les institutions capitalistes, le gouvernement :`, choix: [r`fournit certains services essentiels, comme l'infrastructure et l'éducation`, r`fixe tous les prix de l'économie`, r`possède toutes les entreprises`], bonne: 0,
      pourquoi: [r`C'est le troisième point de la diapositive « Croissances divergentes ».`, r`Fixer tous les prix relèverait de la planification, pas d'une économie capitaliste.`, r`Dans le capitalisme, les biens capitaux appartiennent à des propriétaires privés.`] },
    { id: 'cs12', notion: 'causalite', enonce: r`En 1950, le PIB par tête de la Corée du Sud était égal à celui du Nigéria. En 2013, la Corée du Sud était :`, choix: [r`toujours au même niveau que le Nigéria`, r`10 fois plus riche que le Nigéria`, r`2 fois plus pauvre que le Nigéria`], bonne: 1,
      pourquoi: [r`Non : leurs trajectoires ont divergé, c'est le sens du titre « Croissances divergentes ».`, r`C'est le pays le plus performant du graphique.`, r`C'est la Corée du Sud qui a décollé, pas le Nigéria.`] },
    { id: 'cso1', notion: 'causalite', ouverte: true, enonce: r`Qu'est-ce qu'une expérience naturelle ? En quoi la division de l'Allemagne en est-elle une, et que permet-elle de conclure ?`,
      modele: r`Une expérience naturelle est une étude qui exploite des groupes de comparaison apparus naturellement, sans que les chercheurs aient pu répartir eux-mêmes les participants. La division de l'Allemagne après la Deuxième Guerre mondiale en est une : deux populations qui partageaient la même langue, la même culture et, en 1936, le même niveau de vie, ont été soumises à deux systèmes économiques distincts, le capitalisme à l'ouest et la planification centrale à l'est. En 1989, le PIB par tête de l'Est était moitié moindre que celui de l'Ouest. On peut en conclure que la divergence des institutions économiques a eu un impact sur le niveau de vie des Allemands, mais pas que le capitalisme génère toujours une croissance rapide.`,
      attendu: [r`Définition : groupes de comparaison apparus naturellement.`, r`Même point de départ (langue, culture, niveau de vie en 1936).`, r`Capitalisme à l'ouest, planification centrale à l'est.`, r`1989 : PIB par tête de l'Est moitié moindre.`, r`Conclusion <b>limitée</b> : les institutions ont compté, sans loi générale.`] },
    { id: 'cso2', notion: 'causalite', ouverte: true, enonce: r`Pourquoi toutes les économies capitalistes ne connaissent-elles pas le même succès ?`,
      modele: r`Les économies capitalistes ne connaissent pas toutes le même succès, car deux séries de conditions doivent être réunies. Les conditions économiques d'abord : les entreprises, la propriété privée et les marchés peuvent ne pas fonctionner correctement, par exemple si la propriété n'est pas garantie ou si les marchés ne sont pas concurrentiels. Les conditions politiques ensuite : les institutions capitalistes sont régies par le gouvernement, qui établit et fait respecter les règles. Le gouvernement fournit aussi certains services essentiels, comme l'infrastructure et l'éducation. L'échec de ces institutions peut expliquer la divergence de la croissance entre pays.`,
      attendu: [r`Conditions <b>économiques</b> : entreprises, propriété privée, marchés peuvent ne pas être remplies.`, r`Conditions <b>politiques</b> : les institutions capitalistes sont régies par le gouvernement.`, r`Le gouvernement fournit des services essentiels (infrastructure, éducation).`] },
    { id: 'cso3', notion: 'causalite', ouverte: true, enonce: r`Qu'est-ce qu'un système politique ? Le capitalisme va-t-il nécessairement de pair avec la démocratie ?`,
      modele: r`Un système politique détermine comment le gouvernement est sélectionné, et comment ces gouvernements prendront et mettront en œuvre des décisions. Le capitalisme, qui est un système économique, coexiste avec de nombreux systèmes politiques. Dans la plupart des pays aujourd'hui, il coexiste avec la démocratie, caractérisée par des droits individuels des citoyens, comme la liberté de la parole, et par des élections justes. Mais le capitalisme a aussi coexisté avec des systèmes non démocratiques : il n'y a donc pas de lien nécessaire entre les deux.`,
      attendu: [r`Définition : comment le gouvernement est <b>sélectionné</b> et comment il <b>décide</b>.`, r`Démocratie : droits individuels, élections justes.`, r`Coexistence dans la plupart des pays aujourd'hui.`, r`Mais le capitalisme a aussi coexisté avec des systèmes <b>non démocratiques</b>.`] },

    /* ---------- Qu'est-ce que l'économie ? ---------- */
    { id: 'ec1', notion: 'economie', enonce: r`Selon le cours, l'économie étudie :`, choix: [r`les interactions entre les personnes et leur milieu naturel, et leur évolution au fil du temps`, r`uniquement la monnaie et les marchés financiers`, r`uniquement la gestion des entreprises`], bonne: 0,
      pourquoi: [r`Trois dimensions : les personnes entre elles, le milieu naturel, le temps.`, r`C'est une petite partie du sujet. La définition du cours est bien plus large.`, r`La gestion est une autre discipline ; l'économie regarde l'ensemble des interactions.`] },
    { id: 'ec2', notion: 'economie', enonce: r`Dans le modèle du cours, les entreprises fournissent aux ménages :`, choix: [r`la force de travail`, r`les biens et services`, r`la terre et l'énergie`], bonne: 1,
      pourquoi: [r`C'est le flux inverse : la force de travail va des ménages vers les entreprises.`, r`La flèche des entreprises vers les ménages porte les biens et services.`, r`Terre et énergie viennent de la biosphère.`] },
    { id: 'ec3', notion: 'economie', enonce: r`Dans ce modèle, que fournit la biosphère aux entreprises et aux ménages ?`, choix: [r`la terre, les matières premières, l'énergie et l'eau`, r`la pollution et les déchets`, r`la force de travail`], bonne: 0,
      pourquoi: [r`Ce sont les ressources que l'économie prélève dans la nature.`, r`C'est le flux inverse : l'économie rejette pollution et déchets dans la biosphère.`, r`La force de travail vient des ménages.`] },
    { id: 'ec4', notion: 'economie', enonce: r`Dans ce modèle, que rejettent les entreprises et les ménages vers la biosphère ?`, choix: [r`des biens et services`, r`des machines et de l'équipement`, r`de la pollution et des déchets`], bonne: 2,
      pourquoi: [r`Les biens et services circulent des entreprises vers les ménages.`, r`Machines et équipement restent dans le circuit des entreprises.`, r`Deux flèches sortent du circuit, à gauche et à droite : pollution, déchets.`] },
    { id: 'ec5', notion: 'economie', enonce: r`Sur le schéma, la flèche « parents, travail de garde » part des ménages et y revient. Elle signifie que :`, choix: [r`les ménages produisent aussi, notamment en élevant la future force de travail, sans passer par un marché`, r`les ménages achètent des machines aux entreprises`, r`les entreprises paient les parents pour garder les enfants`], bonne: 0,
      pourquoi: [r`La production a lieu aussi dans les ménages, mais elle n'est pas forcément vendue.`, r`Les machines et l'équipement forment la boucle des <b>entreprises</b>, pas celle des ménages.`, r`La flèche ne passe pas par les entreprises : elle reste à l'intérieur des ménages.`] },
    { id: 'ec6', notion: 'economie', enonce: r`Le cours représente l'économie comme :`, choix: [r`indépendante de la nature`, r`une partie de la société, elle-même partie de la biosphère`, r`un ensemble qui contient la biosphère`], bonne: 1,
      pourquoi: [r`Non : elle prélève des ressources dans la nature et y rejette des déchets.`, r`L'économie est dans la société, qui est dans la biosphère.`, r`C'est l'inverse : c'est la biosphère qui contient l'économie.`] },
    { id: 'ec7', notion: 'economie', enonce: r`D'après le résumé de l'unité, qu'est-ce qui peut expliquer la divergence de la croissance économique entre pays ?`, choix: [r`l'échec des institutions du capitalisme (propriété privée, marchés, entreprises)`, r`la différence de superficie entre les pays`, r`le hasard`], bonne: 0,
      pourquoi: [r`Quand ces institutions fonctionnent mal, le capitalisme n'apporte pas la croissance attendue.`, r`Le résumé ne cite pas la taille des pays.`, r`Le cours cherche des causes : les institutions et le rôle du gouvernement.`] },
    { id: 'ec8', notion: 'economie', enonce: r`D'après le résumé, à quoi les grandes tendances (inégalité entre régions, crosse de hockey du PIB) sont-elles liées ?`, choix: [r`au progrès technologique`, r`à la baisse de la population mondiale`, r`à la disparition des marchés`], bonne: 0,
      pourquoi: [r`« Ces tendances sont liées au progrès technologique. »`, r`La population a augmenté, pas baissé.`, r`Les marchés se sont au contraire élargis jusqu'à relier le monde entier.`] },
    { id: 'eco1', notion: 'economie', ouverte: true, enonce: r`Définissez l'économie en tant que discipline et décrivez les flux du modèle « ménages, entreprises, biosphère ».`,
      modele: r`L'économie étudie les interactions entre les personnes et leur milieu naturel et son évolution au fil du temps. Le modèle du cours place les entreprises et les ménages à l'intérieur de la biosphère et de l'environnement physique. Les ménages fournissent la force de travail aux entreprises, et les entreprises fournissent des biens et services aux ménages. Les entreprises produisent aussi des machines et de l'équipement pour elles-mêmes, et les ménages assurent le travail des parents et de garde. Enfin, entreprises et ménages prélèvent dans la biosphère la terre, les matières premières, l'énergie et l'eau, et y rejettent de la pollution et des déchets.`,
      attendu: [r`Définition : interactions entre les personnes, avec le <b>milieu naturel</b>, et évolution dans le <b>temps</b>.`, r`Ménages vers entreprises : force de travail. Entreprises vers ménages : biens et services.`, r`De la biosphère : terre, matières premières, énergie, eau.`, r`Vers la biosphère : pollution, déchets.`] },
    { id: 'eco2', notion: 'economie', ouverte: true, enonce: r`Résumez en quelques phrases l'unité 1 : quelles grandes tendances observe-t-on, et quels facteurs les expliquent ?`,
      modele: r`On observe deux grandes tendances : l'inégalité des revenus entre les régions du monde a augmenté significativement au fil du temps, et le PIB a connu une croissance en « crosse de hockey », avec des conséquences négatives sur l'environnement. Ces tendances sont liées au progrès technologique. L'adoption du capitalisme a été un autre facteur clé : le capitalisme combine la propriété privée, les marchés et les entreprises. L'échec de ces institutions peut expliquer la divergence de la croissance économique entre pays. Enfin, les systèmes politiques et le rôle du gouvernement déterminent aussi le type de société capitaliste.`,
      attendu: [r`Inégalité entre régions en hausse ; croissance en crosse de hockey et ses conséquences négatives.`, r`Lien avec le <b>progrès technologique</b>.`, r`Capitalisme = propriété privée + marchés + entreprises.`, r`L'échec des institutions explique la divergence ; rôle du politique et du gouvernement.`] },

    /* ---------- Lire les graphiques du cours ---------- */
    // La crosse de hockey (figures 1.1a et 1.1b)
    { id: 'crv1', notion: 'crosse', visuel: Q.pibOrd, enonce: r`Ce graphique trace le PIB par tête de cinq pays de l'an 1000 à 2015, sur une échelle ordinaire. Que montre-t-il entre l'an 1000 et 1700 environ ?`,
      choix: [r`des niveaux de vie bas et presque plats dans les cinq pays`, r`une croissance rapide et régulière en Grande-Bretagne`, r`des écarts entre pays plus grands qu'en 2015`], bonne: 0,
      pourquoi: [r`Les cinq courbes rampent sous 2 000 dollars : c'est le « manche » de la crosse, sans croissance soutenue.`, r`Sur cette échelle, la courbe britannique ne se redresse nettement qu'au 19e siècle. Avant, elle reste à plat avec les autres.`, r`C'est l'inverse : les courbes sont serrées avant 1700 ; en 2015, elles vont d'environ 4 000 à plus de 25 000 dollars.`] },
    { id: 'crv2', notion: 'crosse', visuel: Q.pibOrd, enonce: r`D'après le graphique, vers 2015, le PIB par tête de la Grande-Bretagne vaut environ :`,
      choix: ['26 000 dollars', '17 500 dollars', '11 000 dollars'], bonne: 0,
      pourquoi: [r`La courbe britannique, la plus haute (en bleu), finit juste au-dessus de la graduation 25 (en milliers de dollars).`, r`C'est la fin de la courbe de l'Italie, qui redescend après 2006. Vérifie le nom écrit au bout de chaque courbe.`, r`C'est la fin de la courbe de la Chine.`] },
    { id: 'crv3', notion: 'crosse', visuel: Q.pibOrd, enonce: r`D'après le graphique, quels pays ont décollé le plus tard ?`,
      choix: [r`la Chine et l'Inde`, r`le Japon et l'Italie`, r`la Grande-Bretagne`], bonne: 0,
      pourquoi: [r`Leurs courbes ne se redressent qu'à la fin du 20e siècle : la charnière de la deuxième moitié du XXe siècle, comme le dit le cours.`, r`Leurs courbes montent dès la première moitié du 20e siècle et s'envolent après 1950 : bien avant la Chine et l'Inde.`, r`C'est le premier pays à avoir décollé.`] },
    { id: 'crv4', notion: 'crosse', visuel: Q.pibOrd, enonce: r`Sur cette échelle ordinaire, la courbe de la Chine après 2000 est plus raide que celle de la Grande-Bretagne au 19e siècle. Quelle lecture est correcte ?`,
      choix: [r`la Chine gagne plus de dollars par an, mais pour comparer des taux de croissance il faut une échelle de rapport`, r`la Chine est désormais plus riche par tête que la Grande-Bretagne`, r`une courbe plus raide sur une échelle ordinaire veut toujours dire un taux de croissance plus élevé`], bonne: 0,
      pourquoi: [r`Sur une échelle ordinaire, la pente mesure des dollars gagnés par an. Le même taux appliqué à un niveau plus élevé donne une pente plus raide : seule l'échelle de rapport compare les taux.`, r`Le niveau se lit à la hauteur, pas à la pente : vers 2015, la Chine est vers 11 000 dollars, la Grande-Bretagne vers 26 000.`, r`Non : à taux constant, une courbe devient de plus en plus raide sur une échelle ordinaire. La pente y mélange le taux et le niveau de départ.`] },
    { id: 'crv5', notion: 'crosse', visuel: Q.pibRap, enonce: r`Sur ce graphique en échelle de rapport, monter d'une graduation sur l'axe vertical veut dire que le PIB par tête :`,
      choix: ['double', 'gagne 250 dollars', 'gagne 1 000 dollars'], bonne: 0,
      pourquoi: [r`0 = 250 dollars, 1 = 500, 2 = 1 000, 3 = 2 000… : chaque graduation multiplie par 2.`, r`250 dollars est le point de départ de l'axe (le 0), pas l'écart entre deux graduations. De 3 à 4, on passe de 2 000 à 4 000 dollars.`, r`Ce n'est vrai qu'entre 2 et 3 (de 1 000 à 2 000 dollars). Plus haut, une graduation ajoute bien plus : de 16 000 à 32 000 entre 6 et 7.`] },
    { id: 'crv6', notion: 'crosse', visuel: Q.pibRap, enonce: r`Entre 1950 et 1973, la courbe du Japon est presque une droite très pentue. Sur une échelle de rapport, cela signifie :`,
      choix: [r`une croissance à un taux élevé et à peu près constant`, r`un PIB par tête qui gagne le même nombre de dollars chaque année`, r`une croissance qui ralentit d'année en année`], bonne: 0,
      pourquoi: [r`Sur une échelle de rapport, une droite veut dire un taux constant, et plus elle est pentue, plus le taux est élevé. Le Japon passe d'environ 1 900 à plus de 11 000 dollars en 23 ans.`, r`Le même montant chaque année pèserait de moins en moins en pourcentage : sur une échelle de rapport, la courbe s'aplatirait.`, r`Un ralentissement donnerait une courbe qui s'aplatit, pas une droite.`] },
    { id: 'crv7', notion: 'crosse', visuel: Q.pibRap, enonce: r`Sur ce graphique, la pente de la Grande-Bretagne entre 1850 et 1950 est moins forte que celle du Japon entre 1950 et 1973. On peut en déduire que :`,
      choix: [r`le taux de croissance britannique était plus faible`, r`la Grande-Bretagne était moins riche que le Japon en 1950`, r`la Grande-Bretagne s'appauvrissait`], bonne: 0,
      pourquoi: [r`Sur une échelle de rapport, la pente mesure le taux de croissance.`, r`C'est confondre pente et hauteur : en 1950, la courbe britannique (vers 6 800 dollars) est bien au-dessus de celle du Japon (vers 2 000).`, r`Sa courbe monte : elle s'enrichit, à un rythme plus modéré.`] },
    { id: 'crv8', notion: 'crosse', visuel: Q.pibRap, enonce: r`D'après la figure, en l'an 1000 :`,
      choix: [r`la Chine et l'Italie étaient plus riches par tête que la Grande-Bretagne`, r`la Grande-Bretagne était déjà le plus riche des cinq pays`, r`les cinq pays avaient exactement le même PIB par tête`], bonne: 0,
      pourquoi: [r`La Chine et l'Italie partent vers 1 400 dollars (entre 2 et 3 sur l'axe), la Grande-Bretagne vers 750 (sous 2).`, r`Sa courbe part sous celles de la Chine et de l'Italie. Elle ne prend la tête qu'à la fin du 17e siècle.`, r`Le monde était « plat » au sens où les écarts étaient faibles par rapport à aujourd'hui, pas nuls : d'environ 500 (Japon) à 1 400 dollars.`] },
    { id: 'crv9', notion: 'crosse', visuel: Q.constant, enonce: r`Ce pays imaginaire croît de 2 % chaque année. Pourquoi sa courbe se redresse-t-elle de plus en plus sur cette échelle ordinaire ?`,
      choix: [r`le même pourcentage s'applique à un montant de plus en plus gros`, r`son taux de croissance augmente avec le temps`, r`la courbe est fausse : un taux constant donne une droite sur toutes les échelles`], bonne: 0,
      pourquoi: [r`2 % de 1 000, c'est 20 dollars ; 2 % de 5 000, c'est 100 dollars. Les hausses en dollars grossissent, donc la pente aussi.`, r`Le taux reste 2 % par an. C'est le niveau qui grandit.`, r`Un taux constant ne donne une droite que sur une échelle de rapport.`] },
    // Un monde inégal
    { id: 'inv1', notion: 'inegalites', visuel: Q.pibOrd, enonce: r`Selon le cours, quel lien y a-t-il entre ce graphique et l'inégalité entre pays d'aujourd'hui ?`,
      choix: [r`les pays ont décollé à des dates différentes : ceux qui ont décollé tôt sont devenus riches, d'où l'écart entre pays`, r`les pays les plus riches en l'an 1000 sont restés les plus riches`, r`aucun : ce graphique ne parle que de croissance`], bonne: 0,
      pourquoi: [r`C'est le lien du cours : l'inégalité croissante entre pays s'explique par la crosse de hockey et ses charnières à des dates différentes.`, r`Faux : en l'an 1000, la Chine était parmi les plus riches ; elle a décollé parmi les derniers.`, r`Le cours relie explicitement l'inégalité croissante entre pays au schéma de crosse de hockey.`] },
    { id: 'inv2', notion: 'inegalites', visuel: Q.pibOrd, enonce: r`En l'an 1000, le pays le plus riche de la figure a un PIB par tête d'environ 3 fois celui du plus pauvre. En 2015, ce rapport (Grande-Bretagne sur Inde) vaut environ :`,
      choix: ['6', '3', '60'], bonne: 0,
      pourquoi: [r`Environ 26 000 dollars contre 4 300 : $26\,000 \div 4\,300 \approx 6$. L'écart entre pays s'est creusé.`, r`Le rapport a doublé : environ 26 000 contre 4 300 dollars.`, r`Erreur d'ordre de grandeur : 26 000 divisé par 4 300 fait environ 6, pas 60.`] },
    // La révolution technologique (figures 1.3 et 1.4)
    { id: 'tev1', notion: 'technologie', visuel: Q.lumiere, enonce: r`Sur ce graphique, l'axe vertical est en puissances de 10 (1 = 10 lm-h, 2 = 100, 3 = 1 000…). Pendant combien de temps la lumière produite par heure de travail a-t-elle très peu progressé ?`,
      choix: [r`pendant près de 100 000 ans, jusque vers 1800`, r`pendant 200 ans, de 1800 à aujourd'hui`, r`jamais : elle progresse régulièrement depuis 100 000 ans`], bonne: 0,
      pourquoi: [r`De 17 lm-h au feu de camp à 24 à Babylone, puis environ 160 en 1800 : la courbe reste basse, puis se dresse à la verticale.`, r`C'est au contraire la période de la rupture : la lumière par heure de travail y est multipliée par des dizaines de milliers.`, r`Une progression régulière ferait une droite inclinée. On voit un long plat suivi d'une verticale.`] },
    { id: 'tev2', notion: 'technologie', visuel: Q.lumZoom, enonce: r`D'après ce zoom (échelle de rapport : chaque graduation multiplie par 10), la lumière par heure de travail de 1992 vaut environ combien de fois celle de 1800 ?`,
      choix: ['50 000 fois', '5 fois', '500 fois'], bonne: 0,
      pourquoi: [r`D'environ 160 (juste au-dessus de 2) à 8,5 millions (près de 7) : presque cinq graduations, soit près de $10^5$. Exactement, $8\,500\,000 \div 160 \approx 53\,000$.`, r`5 est à peu près le nombre de graduations gagnées, pas le facteur : chaque graduation multiplie par 10.`, r`500, ce serait moins de trois graduations. La courbe en gagne presque cinq.`] },
    { id: 'tev3', notion: 'technologie', visuel: Q.lumiere, enonce: r`Quel mécanisme du cours explique la montée presque verticale de cette courbe après 1800 ?`,
      choix: [r`le progrès technologique, qui réduit le travail nécessaire pour produire la même lumière`, r`la croissance de la population, qui produit plus de lumière au total`, r`la hausse du prix de la lumière`], bonne: 0,
      pourquoi: [r`L'axe mesure la lumière par <b>heure de travail</b> : c'est la productivité du travail, qui augmente avec le changement technologique.`, r`Plus d'habitants produisent plus de lumière au total, pas plus par heure de travail. Or c'est ce rapport que mesure l'axe.`, r`Le graphique ne mesure aucun prix ; un prix plus élevé ne change pas ce que produit une heure de travail.`] },
    { id: 'tev4', notion: 'technologie', visuel: Q.nouvelles, enonce: r`D'après ce graphique, entre 1500 et 1800, la vitesse de l'actualité :`,
      choix: [r`n'a pas progressé : environ 1 mile par heure`, r`a doublé`, r`a atteint 12 miles par heure`], bonne: 0,
      pourquoi: [r`La ligne reste plate à 1 mph de l'an 1000 jusqu'au début du 19e siècle.`, r`Le premier saut, à 2,7 mph, n'arrive qu'en 1805.`, r`12 mph n'est atteint qu'en 1865, à la toute fin du graphique.`] },
    { id: 'tev5', notion: 'technologie', visuel: Q.nouvelles, enonce: r`De 1805 à 1865, la vitesse de l'actualité passe de 2,7 à 12 miles par heure. Elle a été multipliée par environ :`,
      choix: ['4,4', '9,3', '0,2'], bonne: 0,
      pourquoi: [r`$12 \div 2{,}7 \approx 4{,}4$ : un facteur se calcule en divisant la valeur finale par la valeur initiale.`, r`9,3 est la différence $12 - 2{,}7$, en miles par heure. Un facteur se calcule par une division.`, r`Tu as divisé dans le mauvais sens : $2{,}7 \div 12 \approx 0{,}2$.`] },
    { id: 'tev6', notion: 'technologie', visuel: Q.nouvelles, enonce: r`Laquelle de ces lectures du graphique est correcte ?`,
      choix: [r`les progrès arrivent par sauts, tous concentrés au 19e siècle`, r`la vitesse augmente un peu à chaque siècle depuis l'an 1000`, r`la vitesse de 12 miles par heure est atteinte dès 1805`], bonne: 0,
      pourquoi: [r`La courbe est plate pendant huit siècles, puis monte en marches : 1805, 1857, 1860, 1865.`, r`De l'an 1000 à 1800, la ligne ne bouge pas : 1 mph en 1500 comme dans l'Antiquité.`, r`En 1805, la vitesse est de 2,7 mph. 12 mph, c'est 1865.`] },
    // Les conséquences environnementales (figure 1.6b)
    { id: 'env1', notion: 'environnement', visuel: Q.temp, enonce: r`Que mesure l'axe vertical de ce graphique ?`,
      choix: [r`l'écart de température par rapport à la moyenne de 1961-1990`, r`la température moyenne de l'hémisphère Nord, en °C`, r`les émissions de CO2`], bonne: 0,
      pourquoi: [r`C'est un écart : 0 veut dire « comme la moyenne de 1961-1990 ».`, r`Ce n'est pas un niveau : une valeur de 0 ne veut pas dire qu'il faisait 0 °C, mais qu'il faisait comme en 1961-1990.`, r`Les émissions de CO2 sont une autre figure du manuel ; celle-ci mesure des températures.`] },
    { id: 'env2', notion: 'environnement', visuel: Q.temp, enonce: r`Vers 1700, la courbe est à environ −0,6. Cela veut dire :`,
      choix: [r`qu'il faisait environ 0,6 °C de moins que la moyenne de 1961-1990`, r`qu'il faisait −0,6 °C en moyenne`, r`que la température baissait de 0,6 °C par an`], bonne: 0,
      pourquoi: [r`L'axe mesure un écart à la moyenne de 1961-1990.`, r`C'est lire un écart comme un niveau. L'hémisphère Nord n'était pas sous zéro en moyenne.`, r`La courbe donne un écart à une date, pas une variation par an. Une baisse de 0,6 °C par an pendant des siècles serait absurde.`] },
    { id: 'env3', notion: 'environnement', visuel: Q.temp, enonce: r`Quelle est la rupture visible sur cette courbe ?`,
      choix: [r`au 20e siècle, une remontée rapide jusqu'à environ +0,6 °C, après neuf siècles entre 0 et −0,6 °C`, r`une baisse continue des températures depuis l'an 1000`, r`aucune : la courbe oscille toujours autour de la même valeur`], bonne: 0,
      pourquoi: [r`Neuf siècles d'oscillations sous 0, puis une montée sans précédent : la forme d'une crosse de hockey.`, r`La courbe baisse un peu jusqu'au 17e siècle, puis remonte fortement au 20e siècle. Elle finit à son plus haut niveau.`, r`La fin de la courbe sort nettement de la bande de 0 à −0,6 °C où elle oscillait.`] },
    { id: 'env4', notion: 'environnement', visuel: Q.temp, enonce: r`La hausse des températures du 20e siècle coïncide avec la crosse de hockey du PIB par tête. Pour affirmer que la production en est une cause, que faut-il en plus ?`,
      choix: [r`un mécanisme : on brûle des énergies fossiles, le CO2 s'accumule dans l'atmosphère, les températures montent`, r`rien : deux courbes qui montent en même temps prouvent la causalité`, r`que les deux courbes aient exactement la même forme`], bonne: 0,
      pourquoi: [r`Corrélation n'est pas causalité. Le cours donne la chaîne qui relie les deux : combustion d'énergies fossiles, émissions de CO2 en forte hausse depuis 1800, concentration en hausse au 20e siècle, températures en hausse.`, r`Deux courbes peuvent monter ensemble par hasard, ou à cause d'une troisième chose. Il faut un mécanisme.`, r`Des formes semblables restent une corrélation.`] },
    { id: 'env5', notion: 'environnement', visuel: Q.temp, enonce: r`Le creux vers 1815 (environ −0,6 °C) s'explique surtout par :`,
      choix: [r`des causes passagères, comme les éruptions volcaniques`, r`le début de la révolution industrielle`, r`la croissance de la production`], bonne: 0,
      pourquoi: [r`Le manuel cite les éruptions volcaniques : 1816 fut « l'année sans été ». Ces variations d'une décennie à l'autre ne durent pas.`, r`La révolution industrielle émet du CO2, qui réchauffe : elle ne peut pas expliquer un refroidissement.`, r`Le cours relie la production au réchauffement du 20e siècle, pas aux creux passagers d'une décennie.`] },
    // Le capitalisme a-t-il causé la croissance ? (figures 1.10 et 1.11)
    { id: 'csv1', notion: 'causalite', visuel: Q.allemagnes, enonce: r`Sur ce graphique (échelle de rapport : 0 = 1 500 dollars, 1 = 3 000, 2 = 6 000, 3 = 12 000), le PIB par tête de l'Allemagne de l'Ouest en 1950 vaut environ :`,
      choix: ['4 300 dollars', '2 800 dollars', '1 500 dollars'], bonne: 0,
      pourquoi: [r`Sa courbe part vers 1,5 sur l'axe : à mi-chemin entre 3 000 et 6 000 en échelle de rapport, soit environ 4 300 dollars.`, r`C'est le point de départ de l'Allemagne de l'Est, plus bas.`, r`1 500 dollars est le 0 de l'axe ; la courbe de l'Ouest part bien plus haut.`] },
    { id: 'csv2', notion: 'causalite', visuel: Q.allemagnes, enonce: r`En 1989, le PIB par tête de l'Allemagne de l'Est vaut environ … celui de l'Allemagne de l'Ouest.`,
      choix: ['la moitié de', 'le même que', 'le quart de'], bonne: 0,
      pourquoi: [r`Environ 8 500 contre 18 000 dollars : une graduation d'écart sur l'échelle de rapport, donc un rapport de 1 à 2. C'est le chiffre du cours : moitié moindre.`, r`Les courbes sont séparées d'environ une graduation en 1989.`, r`Le quart, ce seraient deux graduations d'écart. Il n'y en a qu'une.`] },
    { id: 'csv3', notion: 'causalite', visuel: Q.allemagnes, enonce: r`Entre 1950 et 1989, la courbe du Japon est plus pentue que celle de l'Allemagne de l'Est. Sur une échelle de rapport, cela signifie :`,
      choix: [r`que le Japon a crû à un taux plus élevé`, r`que le Japon était plus riche que l'Allemagne de l'Est en 1950`, r`que l'Allemagne de l'Est s'est appauvrie`], bonne: 0,
      pourquoi: [r`Sur une échelle de rapport, la pente est le taux de croissance.`, r`C'est l'inverse : en 1950, le Japon (environ 1 900 dollars) part sous l'Allemagne de l'Est (environ 2 800). La pente ne dit rien du niveau.`, r`La courbe de l'Est monte : son PIB par tête a triplé. Elle croît moins vite, elle ne recule pas.`] },
    { id: 'csv4', notion: 'causalite', visuel: Q.allemagnes, enonce: r`Que permet de conclure ce graphique, selon le cours ?`,
      choix: [r`que la divergence des institutions économiques a eu un impact sur le niveau de vie des Allemands`, r`que le PIB par tête de l'Allemagne de l'Est a baissé de 1950 à 1989`, r`que le capitalisme garantit partout une croissance rapide`], bonne: 0,
      pourquoi: [r`C'est la conclusion, limitée, du cours : deux Allemagnes semblables avant 1945, séparées par leur système économique, s'écartent.`, r`Faux : la courbe de l'Est monte (d'environ 2 800 à 8 500 dollars). Elle monte moins vite que celle de l'Ouest.`, r`Trop général : une seule expérience ne fait pas une loi, et les croissances divergentes montrent que le capitalisme ne réussit pas partout.`] },
    { id: 'csv5', notion: 'causalite', visuel: Q.allemagnes, enonce: r`Pourquoi le cours compare-t-il l'Allemagne de l'Ouest à l'Allemagne de l'Est, plutôt qu'à l'Espagne ?`,
      choix: [r`les deux Allemagnes étaient semblables avant la guerre (même niveau de vie en 1936, même langue, même culture) : seul le système économique les sépare ensuite`, r`l'Espagne n'apparaît pas sur le graphique`, r`l'Allemagne de l'Est est le pays le plus pauvre du graphique`], bonne: 0,
      pourquoi: [r`Une expérience naturelle compare deux groupes semblables en tout, sauf le facteur étudié.`, r`L'Espagne est sur le graphique. Elle y sert de point de comparaison, pas de groupe témoin.`, r`Faux : en 1950, le Japon et l'Espagne partent plus bas. Et être le plus pauvre ne fait pas une expérience naturelle : il faut deux groupes semblables au départ.`] },
    { id: 'csv6', notion: 'causalite', visuel: Q.divergence, enonce: r`D'après ce graphique, en 1950, la Corée du Sud et le Nigéria ont :`,
      choix: [r`à peu près le même PIB par tête, moins de 1 000 dollars`, r`un écart de 1 à 10 en faveur de la Corée`, r`un PIB par tête supérieur à celui de l'Argentine`], bonne: 0,
      pourquoi: [r`Environ 850 et 750 dollars : leurs courbes sont collées tout en bas. Le manuel dit « identique ».`, r`L'écart de 1 à 10, c'est 2013-2015, pas 1950.`, r`L'Argentine est alors bien plus haut, vers 5 000 dollars.`] },
    { id: 'csv7', notion: 'causalite', visuel: Q.divergence, enonce: r`En 2015, le PIB par tête de la Corée du Sud vaut environ combien de fois celui du Nigéria ?`,
      choix: ['plus de 10 fois', '2 fois', '100 fois'], bonne: 0,
      pourquoi: [r`Environ 25 000 contre 2 000 dollars : plus de 10 fois. Le manuel dit 10 fois plus riche en 2013.`, r`2 fois, c'est plutôt l'écart entre la Corée et l'Argentine en 2015.`, r`Erreur d'ordre de grandeur : 25 000 divisé par 2 000 fait environ 12.`] },
    { id: 'csv8', notion: 'causalite', visuel: Q.divergence, enonce: r`Le Botswana et le Nigéria sont tous deux riches en ressources naturelles. Comment le cours explique-t-il l'écart entre leurs courbes depuis 1970 ?`,
      choix: [r`par la qualité de leurs institutions (corruption, détournement de fonds publics)`, r`par le fait que les diamants valent plus que le pétrole`, r`par le fait que le Nigéria n'a pas adopté le capitalisme`], bonne: 0,
      pourquoi: [r`Mêmes richesses naturelles, institutions différentes : c'est l'exemple du manuel pour les croissances divergentes.`, r`Le cours n'explique pas l'écart par la valeur des ressources, mais par les institutions.`, r`Le graphique compare des pays qui ont connu une révolution capitaliste tardive ; le Nigéria en fait partie.`] },
    { id: 'csv9', notion: 'causalite', visuel: Q.divergence, enonce: r`Laquelle de ces lectures de la courbe de l'Argentine est correcte ?`,
      choix: [r`partie bien plus riche que la Corée, elle croît lentement et se fait dépasser à la fin des années 1980`, r`elle reste toujours plus pauvre que la Corée`, r`son PIB par tête n'a pas changé depuis 1928`], bonne: 0,
      pourquoi: [r`Vers 4 400 dollars en 1928, environ 10 700 en 2015 ; la Corée la dépasse vers 1988.`, r`Jusqu'à la fin des années 1980, l'Argentine est au-dessus de la Corée.`, r`Il a plus que doublé, avec des hauts et des bas (crises vers 1990 et 2002).`] },
    { id: 'csv10', notion: 'causalite', visuel: Q.divergence, enonce: r`La courbe de l'ex-URSS monte jusqu'en 1989, puis chute dans les années 1990. Quelle lecture est correcte ?`,
      choix: [r`le niveau de vie a fortement baissé au moment de la sortie de la planification, puis est remonté dans les années 2000`, r`l'URSS n'a connu aucune croissance sous la planification`, r`le taux de croissance est négatif depuis 1928`], bonne: 0,
      pourquoi: [r`D'environ 7 000 dollars en 1989 à environ 4 000 vers 1998, puis retour vers 7 700 en 2010.`, r`De 1928 à 1989, la courbe monte d'environ 1 350 à 7 000 dollars : une croissance régulière pendant des décennies.`, r`Seule la décennie 1990 baisse ; avant, la pente est positive.`] },
    // Spécialisation et pib : les graphiques d'illustration
    { id: 'spv1', notion: 'specialisation', visuel: Q.greta(40), enonce: r`Au prix de 40 pommes par tonne de blé, la droite pleine (avec échange) est au-dessus de la droite en pointillé (seule). Cela veut dire que :`,
      choix: [r`pour la même quantité de blé gardée, Greta obtient plus de pommes en se spécialisant dans le blé et en échangeant`, r`Greta produit elle-même davantage de pommes`, r`Greta perd à l'échange`], bonne: 0,
      pourquoi: [r`Seule, une tonne de blé lui coûte 25 pommes ; le marché lui en donne 40. La spécialisation et l'échange lui rapportent.`, r`Avec l'échange, Greta ne produit plus de pommes : elle les achète à Carlos.`, r`Elle y perdrait si la droite pleine passait sous le pointillé, c'est-à-dire pour un prix inférieur à 25 pommes la tonne.`] },
    { id: 'spv2', notion: 'specialisation', visuel: Q.greta(20), enonce: r`Au prix de 20 pommes par tonne, la droite pleine passe sous la droite en pointillé. Que faut-il en conclure ?`,
      choix: [r`à ce prix, Greta a intérêt à produire ses pommes elle-même, car une tonne de blé ne lui coûte seule que 25 pommes`, r`Greta gagne quand même à l'échange`, r`Carlos perd à l'échange`], bonne: 0,
      pourquoi: [r`Le prix (20) est inférieur à son coût d'opportunité (25 pommes par tonne) : l'échange lui donne moins de pommes que sa propre production.`, r`Sous le pointillé, elle obtient moins de pommes qu'en produisant tout elle-même.`, r`Au contraire, Carlos paie le blé 20 pommes la tonne alors qu'il lui en coûterait 50 seul. C'est Greta qui y perd.`] },
    { id: 'pbv1', notion: 'pib', visuel: Q.parTete, enonce: r`Sur ce graphique, le PIB total est fixé à 1 000 milliards. Quand la population passe de 25 à 50 millions, le PIB par tête :`,
      choix: ['est divisé par deux', 'double', 'ne change pas'], bonne: 0,
      pourquoi: [r`De $1\,000 \div 25 = 40$ à $1\,000 \div 50 = 20$ milliers : le même PIB partagé entre deux fois plus de personnes.`, r`C'est le sens inverse : plus de têtes pour le même PIB, chacune en a moins.`, r`Le PIB total ne change pas, mais le PIB par tête dépend aussi de la population.`] },

    /* ---------- Analyses de graphiques (questions ouvertes, style partiel) ---------- */
    { id: 'crvo1', notion: 'crosse', ouverte: true, visuel: Q.pibRap, enonce: r`Décrivez l'évolution du PIB par tête des cinq pays depuis l'an 1000. Expliquez pourquoi on parle de « crosse de hockey » et ce que cette figure dit des inégalités entre pays aujourd'hui.`,
      modele: r`De l'an 1000 au 17e siècle, le PIB par tête des cinq pays reste bas et presque plat, entre 500 et 1 500 dollars environ : le monde est « plat ». Puis les courbes se redressent à des dates différentes : la Grande-Bretagne la première (vers 1650 selon le cours), le Japon vers 1870, la Chine et l'Inde dans la deuxième moitié du XXe siècle. C'est la forme d'une crosse : un long manche plat, une charnière, puis une croissance rapide et soutenue, liée au progrès technologique et à l'essor du capitalisme. Sur l'échelle de rapport, la pente mesure le taux de croissance : elle est forte pour le Japon après 1950 et pour la Chine après 1980. Conséquence : les pays qui ont décollé tôt sont devenus riches, les autres restent dans la zone « plate » ; en 2015, la Grande-Bretagne a un PIB par tête environ six fois celui de l'Inde. Ces décollages décalés expliquent l'inégalité croissante entre pays.`,
      attendu: [r`Constat chiffré : des siècles à plat (monde « plat »), puis des décollages à des dates différentes (Grande-Bretagne vers 1650, Japon vers 1870, Chine et Inde après 1950).`, r`La crosse : manche plat, charnière, puis croissance rapide et soutenue du PIB par tête.`, r`Lecture de l'échelle de rapport : la pente donne le taux de croissance.`, r`Conséquence : décollages décalés, donc des écarts entre pays bien plus forts aujourd'hui.`] },
    { id: 'tevo1', notion: 'technologie', ouverte: true, visuel: Q.lumiere, enonce: r`Décrivez l'évolution de la lumière produite par heure de travail. Expliquez ce qui l'a provoquée et quelles en sont les conséquences pour le niveau de vie.`,
      modele: r`Pendant près de 100 000 ans, la lumière obtenue par heure de travail progresse à peine : 17 lm-h autour du feu de camp, 20 avec la lampe à huile, 24 à Babylone. Après 1800, la courbe, tracée en échelle de rapport, devient presque verticale : environ 8,5 millions de lm-h en 1992, un demi-million de fois plus qu'au feu de camp. C'est le progrès technologique (chandelles de suif, puis éclairage moderne jusqu'à l'ampoule fluocompacte) : il réduit la quantité d'effort-travail nécessaire pour produire la même lumière, donc la productivité du travail décolle, en crosse de hockey comme le PIB par tête. Conséquence : avec la même heure de travail, on dispose de beaucoup plus de lumière, et le niveau de vie augmente. Le progrès permet aussi d'économiser des ressources : plus de lumière avec moins de chaleur, donc moins de bois ou de combustibles fossiles.`,
      attendu: [r`Constat : presque plat pendant environ 100 000 ans (17 à 24 lm-h), puis vertical après 1800 (environ 8,5 millions en 1992).`, r`Un demi-million de fois plus : c'est la <b>productivité du travail</b> qui augmente.`, r`Mécanisme : le progrès technologique réduit l'effort-travail nécessaire pour produire.`, r`Conséquences : niveau de vie plus élevé ; ressources économisées.`] },
    { id: 'envo1', notion: 'environnement', ouverte: true, visuel: Q.temp, enonce: r`Décrivez l'évolution des températures de l'hémisphère Nord depuis l'an 1000. Expliquez le lien avec la croissance économique et quelles peuvent en être les conséquences.`,
      modele: r`Le graphique mesure l'écart de température à la moyenne de 1961-1990. De l'an 1000 à la fin du 19e siècle, cet écart oscille entre 0 et −0,6 °C, avec des creux passagers (éruptions volcaniques : 1816, « l'année sans été »). Au 20e siècle, la courbe remonte brutalement jusqu'à environ +0,6 °C en 2006 : une forme en crosse de hockey. La production accrue repose sur les énergies fossiles ; leur combustion fait exploser les émissions de CO2 depuis 1800, le CO2 s'accumule dans l'atmosphère et les températures moyennes montent. Le cours y voit deux causes : l'expansion de l'économie et la manière dont elle est organisée. Conséquences probables : fonte des glaces, montée du niveau de la mer, dérèglement des saisons des pluies ; une biosphère dégradée menace la production future. La révolution technologique permanente peut aussi faire partie de la solution, par une utilisation plus économe des ressources.`,
      attendu: [r`Lecture correcte de l'axe : un écart à la moyenne 1961-1990, pas une température.`, r`Constat : neuf siècles entre 0 et −0,6 °C, puis une hausse brutale au 20e siècle jusqu'à environ +0,6 °C.`, r`Mécanisme : énergies fossiles, émissions de CO2, accumulation dans l'atmosphère ; deux causes, expansion et organisation de l'économie.`, r`Conséquences (glaces, niveau de la mer, pluies) et piste de solution technologique.`] },
    { id: 'csvo1', notion: 'causalite', ouverte: true, visuel: Q.allemagnes, enonce: r`Décrivez les trajectoires des deux Allemagnes de 1950 à 1989. Expliquez pourquoi le cours parle d'expérience naturelle, et concluez sur ce qu'elle permet d'affirmer.`,
      modele: r`En 1950, l'Allemagne de l'Ouest a un PIB par tête d'environ 4 300 dollars, l'Allemagne de l'Est d'environ 2 800. Les deux croissent, mais l'Ouest plus vite : sur l'échelle de rapport, sa pente est plus forte. En 1989, l'Ouest atteint environ 18 000 dollars, l'Est environ 8 500 : moitié moins. Avant la guerre, les deux régions avaient le même niveau de vie (1936), la même langue et la même culture. Après 1945, seul le système économique change : capitalisme à l'ouest, planification centrale à l'est, où propriété privée, marchés et entreprises disparaissent presque. L'Histoire a créé deux groupes comparables sans que les chercheurs les aient constitués : c'est une expérience naturelle. On peut conclure que, dans la seconde moitié du 20e siècle, la divergence des institutions économiques a eu un impact sur le niveau de vie des Allemands. On ne peut pas en conclure que le capitalisme garantit toujours une croissance rapide.`,
      attendu: [r`Constat chiffré : écart en 1950, croissance plus rapide à l'Ouest, moitié moins à l'Est en 1989 (l'Est croît quand même).`, r`Expérience naturelle : mêmes conditions de départ (1936), seul le système économique diffère après 1945.`, r`Conclusion limitée : les institutions ont eu un impact sur le niveau de vie.`, r`Pas de généralisation : un cas ne prouve pas que le capitalisme réussit toujours.`] },
    { id: 'csvo2', notion: 'causalite', ouverte: true, visuel: Q.divergence, enonce: r`Comparez les trajectoires de la Corée du Sud, du Botswana et du Nigéria. Expliquez pourquoi des économies capitalistes connaissent des succès si différents.`,
      modele: r`En 1950, la Corée du Sud (environ 850 dollars) et le Nigéria (environ 750) ont à peu près le même PIB par tête ; le Botswana est encore plus bas. La Corée décolle dans les années 1970 et approche 25 000 dollars en 2015, plus de dix fois le Nigéria (environ 2 000), dont la courbe reste presque plate. Le Botswana monte régulièrement depuis 1970, vers 5 000 dollars. Ces pays ont adopté le capitalisme, mais ses conditions ne sont pas toujours remplies. Conditions économiques : une propriété privée garantie, des marchés concurrentiels, des entreprises dirigées par les plus compétents. Conditions politiques : un gouvernement qui fait respecter les lois et fournit infrastructures et éducation. Botswana et Nigéria sont tous deux riches en ressources naturelles, mais diffèrent par la qualité de leurs institutions (corruption, détournement de fonds publics). L'échec de ces institutions explique la divergence de la croissance entre pays.`,
      attendu: [r`Constat chiffré : même point de départ Corée-Nigéria en 1950, écart de plus de 1 à 10 en 2015 ; Botswana en progression régulière.`, r`Les conditions économiques du capitalisme (propriété privée, marchés, entreprises) peuvent ne pas être remplies.`, r`Les conditions politiques : le gouvernement régit ces institutions et fournit des services essentiels.`, r`Botswana contre Nigéria : mêmes ressources naturelles, institutions de qualité différente.`] },
  ],
};
