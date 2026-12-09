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
          question: { enonce: r`Au 14e siècle, un voyageur aurait vu partout des seigneurs et des serfs, des maîtres et des esclaves. Pourtant le cours dit que le monde était « plat ». Depuis, qu'est-ce qui a le plus changé ?`, choix: [r`l'écart entre les revenus moyens des pays, devenu bien plus grand`, r`l'écart entre riches et pauvres à l'intérieur des pays, qui est apparu avec l'industrialisation`, r`l'écart entre riches et pauvres à l'intérieur des pays, qui a disparu dans les pays riches`], bonne: 0,
            pourquoi: [r`Les deux formes d'inégalité semblent avoir augmenté, mais ce sont surtout les différences de revenu moyen <b>entre</b> pays qui sont bien plus importantes que par le passé.`,
              r`Tentant, mais l'inégalité intra-pays n'est pas « apparue » : le voyageur voyait déjà des seigneurs et des serfs. « Plat » parle des écarts <b>entre</b> régions.`,
              r`Non : les gratte-ciel de 2014 montrent que les 10 % les plus riches des pays riches se sont encore éloignés du reste.`] } },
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
          question: { enonce: r`Ana a un revenu total de 2 400 €, paie 700 € de taxes et ne reçoit aucun transfert. Ben a un revenu total de 1 800 €, paie 300 € de taxes et reçoit 250 € de transferts. Qui a le revenu disponible le plus élevé, et de combien ?`, choix: ['Ben, de 50 €', 'Ana, de 200 €', 'Ana, de 450 €'], bonne: 0,
            pourquoi: [r`Ana : $2\,400 - 700 = 1\,700$ €. Ben : $1\,800 - 300 + 250 = 1\,750$ €. Le revenu total le plus élevé ne donne pas forcément le revenu disponible le plus élevé.`,
              r`Tu as oublié les transferts de Ben (il aurait 1 500 €). Ce sont des sommes reçues : on les ajoute.`,
              r`Tu as soustrait les transferts de Ben (il aurait 1 250 €). On retire les taxes, on <b>ajoute</b> les transferts.`] } },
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
          question: { enonce: r`Le PIB par tête d'un pays passe de 20 000 à 21 000 dollars la première année, puis de 21 000 à 22 000 dollars la deuxième. Que fait son taux de croissance ?`, choix: [r`il baisse un peu : 5 %, puis environ 4,8 %`, r`il reste de 5 % : le pays gagne 1 000 dollars chaque année`, r`il passe de 5 % à 10 %, puisque le pays est maintenant 2 000 dollars au-dessus de son départ`], bonne: 0,
            pourquoi: [r`$1\,000 \div 20\,000 = 5\,\%$, puis $1\,000 \div 21\,000 \approx 4{,}8\,\%$. Le même gain en dollars pèse moins sur une base plus grande.`,
              r`Un même gain en <b>dollars</b> n'est pas un même <b>taux</b> : on divise par la valeur initiale de chaque année, qui a grandi.`,
              r`10 % est la croissance cumulée sur deux ans. Le taux de la deuxième année se calcule à partir de 21 000.`] } },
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
          question: { enonce: r`Au sens du cours, laquelle de ces situations est un progrès technologique ?`, choix: [r`un atelier réorganise ses tâches et produit autant de chaussures, avec les mêmes machines, en deux fois moins d'heures de travail`, r`un atelier achète une machine dernier cri, mais produit autant de chaussures avec autant d'heures et de cuir qu'avant`, r`un atelier embauche deux fois plus d'ouvriers et produit deux fois plus de chaussures`], bonne: 0,
            pourquoi: [r`Le procédé change et réduit les ressources requises pour la même production : c'est un progrès technologique, même sans nouvelle machine.`,
              r`En économie, la technologie n'est pas la machine : si les ressources requises ne baissent pas, il n'y a pas de progrès technologique.`,
              r`La production double, mais avec deux fois plus de travail : la quantité de ressources par chaussure n'a pas baissé.`] } },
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
          question: { enonce: r`Deux pays ont la même production totale, mais le premier émet deux fois plus de CO2 que le second. Selon le cours, qu'est-ce qui peut expliquer cette différence ?`, choix: [r`la manière dont chaque économie est organisée : ce qui est valorisé et conservé`, r`l'expansion de l'économie : le premier produit forcément davantage`, r`rien : à production égale, l'impact environnemental est forcément le même`], bonne: 0,
            pourquoi: [r`Le cours donne deux causes : la taille de l'économie et son organisation. À taille égale, c'est l'organisation qui fait la différence.`,
              r`L'énoncé fixe la même production totale : la taille de l'économie ne peut pas expliquer l'écart.`,
              r`C'est oublier la deuxième cause du cours : la manière dont l'économie est organisée.`] } },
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
          question: { enonce: r`Des familles possèdent leurs outils, produisent elles-mêmes et vendent sur des marchés, sans employer personne. Cette économie est :`, choix: [r`une économie de marché, mais pas une économie capitaliste`, r`une économie capitaliste, puisque la propriété privée et les marchés y existent`, r`ni une économie de marché ni une économie capitaliste, puisque personne n'y est salarié`], bonne: 0,
            pourquoi: [r`Propriété privée et marchés sont là, mais il manque l'entreprise, où des propriétaires de biens capitaux embauchent du travail.`,
              r`Propriété privée et marchés existaient bien avant le capitalisme. Ce qui le définit, c'est la troisième institution : l'entreprise.`,
              r`Un marché n'exige pas de salariés : il suffit d'échanges réciproques, volontaires et souvent impersonnels.`] } },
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
          question: { enonce: r`Que permet d'affirmer l'expérience naturelle des deux Allemagnes ?`, choix: [r`que la différence de système économique a eu un impact sur le niveau de vie des Allemands entre 1950 et 1989`, r`que l'Allemagne de l'Est s'est appauvrie sous la planification centrale`, r`que l'écart vient de différences de culture entre l'Est et l'Ouest`], bonne: 0,
            pourquoi: [r`Deux populations semblables au départ, deux systèmes ensuite : l'écart qui se creuse est attribué aux institutions économiques, et seulement à ce cas.`,
              r`Faux : le PIB par tête de l'Est a environ triplé. Il a crû moins vite que celui de l'Ouest, il n'a pas baissé.`,
              r`C'est justement ce que l'expérience écarte : même langue, même culture, même niveau de vie en 1936.`] } },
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
    { id: 'in1', notion: 'inegalites', enonce: r`Dire qu'il y a 1 000 ans le monde était « plat » signifie que :`, choix: [r`les différences de revenu moyen entre régions du monde étaient faibles`, r`tous les habitants d'une même région avaient à peu près le même revenu`, r`les pays riches d'aujourd'hui étaient déjà en tête, mais avec une faible avance`], bonne: 0,
      pourquoi: [r`« Plat » décrit les écarts entre régions : ils étaient petits par rapport à ceux d'aujourd'hui.`, r`Non : dans chaque région, il y avait déjà des riches et des pauvres (seigneurs et serfs). « Plat » parle des écarts <b>entre</b> régions.`, r`Faux : en l'an 1000, la Chine et l'Italie (vers 1 400 dollars) étaient plus riches par tête que la Grande-Bretagne (vers 750). Le classement d'aujourd'hui vient des dates de décollage.`] },
    { id: 'in2', notion: 'inegalites', enonce: r`Laquelle de ces données du cours mesure une inégalité <b>inter</b>-pays ?`, choix: [r`le revenu moyen en Norvège vaut 19 fois celui du Nigéria`, r`au Libéria, les 10 % les plus riches gagnent environ 58 fois plus que les 10 % les plus pauvres`, r`le PIB par tête de la Grande-Bretagne a été multiplié par plus de 30 depuis l'an 1000`], bonne: 0,
      pourquoi: [r`On compare les revenus <b>moyens</b> de deux pays : c'est l'inégalité entre pays.`, r`C'est le ratio riches/pauvres d'un seul pays : une inégalité <b>intra</b>-pays.`, r`C'est une évolution dans le temps d'un même pays, donc de la croissance, pas une comparaison entre pays.`] },
    { id: 'in3', notion: 'inegalites', enonce: r`Dans un pays, les 10 % les plus riches ont un revenu moyen de 60 000 dollars et les 10 % les plus pauvres de 3 000 dollars. Dix ans plus tard, le revenu des plus pauvres a doublé et celui des plus riches a augmenté de 50 %. Le ratio riches/pauvres :`, choix: [r`passe de 20 à 15 : l'inégalité dans le pays a diminué`, r`passe de 20 à 30 : les riches ont gagné 30 000 dollars, les pauvres seulement 3 000`, r`reste à 20 : les deux revenus ont augmenté`], bonne: 0,
      pourquoi: [r`Riches : $60\,000 \times 1{,}5 = 90\,000$. Pauvres : $3\,000 \times 2 = 6\,000$. Ratio : $90\,000 \div 6\,000 = 15$. Le revenu des pauvres a augmenté plus vite, en proportion.`, r`Tu as divisé 90 000 par l'<b>ancien</b> revenu des pauvres (3 000). Et l'écart en dollars a bien grandi (de 57 000 à 84 000), mais le ratio compare des <b>proportions</b>.`, r`Le ratio ne reste stable que si les deux revenus augmentent <b>du même pourcentage</b>. Ici, +100 % contre +50 %.`],
      correction: [[r`Nouveau revenu des 10 % les plus riches.`, r`60\,000 \times 1{,}5 = 90\,000`], [r`Nouveau revenu des 10 % les plus pauvres.`, r`3\,000 \times 2 = 6\,000`], [r`Nouveau ratio, à comparer à l'ancien (20).`, r`\dfrac{90\,000}{6\,000} = 15 < 20`]] },
    { id: 'in4', notion: 'inegalites', enonce: r`Sur le graphique des « gratte-ciel », la largeur de la bande d'un pays représente :`, choix: [r`sa population`, r`son PIB par tête`, r`son niveau d'inégalité`], bonne: 0,
      pourquoi: [r`Plus le pays est peuplé, plus sa bande est large.`, r`Le PIB par tête donne l'<b>ordre</b> des pays, de gauche à droite, pas leur largeur.`, r`L'inégalité se lit en comparant les hauteurs des barres d'un même pays, de l'avant vers l'arrière.`] },
    { id: 'in5', notion: 'inegalites', enonce: r`Sur ce même graphique, les pays sont rangés de gauche à droite :`, choix: [r`du moins peuplé au plus peuplé`, r`du plus égalitaire au plus inégalitaire`, r`du PIB par tête le plus faible au plus élevé`], bonne: 2,
      pourquoi: [r`La population donne la largeur des bandes, pas leur ordre.`, r`Non : le Libéria, tout à gauche, a un ratio riches/pauvres plus élevé que Singapour, tout à droite.`, r`Les plus pauvres à gauche (Libéria), les plus riches à droite (Singapour).`] },
    { id: 'in6', notion: 'inegalites', enonce: r`En l'an 1000, la Chine était plus riche par tête que la Grande-Bretagne. Au milieu du 20e siècle, son PIB par tête valait moins de 7 % du britannique. Comment le cours explique-t-il ce renversement ?`, choix: [r`la Grande-Bretagne a décollé vers 1650, la Chine seulement dans la deuxième moitié du XXe siècle`, r`la Chine a toujours crû moins vite que la Grande-Bretagne, y compris depuis 1980`, r`la population chinoise, très nombreuse, a divisé un PIB total comparable entre beaucoup plus d'habitants`], bonne: 0,
      pourquoi: [r`L'écart entre pays vient des dates de décollage : partie deux siècles plus tôt, la Grande-Bretagne a accumulé l'avance.`, r`Faux pour la période récente : sur l'échelle de rapport, la pente chinoise après 1980 est bien plus forte que la pente britannique.`, r`La population joue sur le PIB par tête, mais le cours n'explique pas le renversement ainsi : il l'explique par le décalage du décollage.`] },
    { id: 'in7', notion: 'inegalites', enonce: r`En 2014, les 10 % les plus riches et les 10 % les plus pauvres gagnent 67 436 et 3 652 dollars à Singapour, 994 et 17 dollars au Libéria. Que peut-on conclure ?`, choix: [r`l'inégalité intra-pays est plus forte au Libéria (ratio d'environ 58 contre 18), alors que ses plus riches gagnent moins que les plus pauvres de Singapour`, r`Singapour est le plus inégalitaire des deux, car l'écart en dollars entre ses riches et ses pauvres y est bien plus grand`, r`le Libéria est le plus égalitaire des deux, car riches et pauvres y ont tous des revenus très bas`], bonne: 0,
      pourquoi: [r`$994 \div 17 \approx 58$ et $67\,436 \div 3\,652 \approx 18$. Et 3 652 > 994 : l'inégalité <b>entre</b> pays est énorme.`, r`L'écart en dollars (environ 63 800 contre 977) dépend du niveau de revenu. Le ratio, lui, compare des proportions : c'est lui qui mesure l'inégalité intra-pays.`, r`Être pauvre en moyenne ne veut pas dire être égalitaire : au Libéria, les plus riches gagnent 58 fois plus que les plus pauvres.`],
      correction: [[r`Ratio du Libéria.`, r`\dfrac{994}{17} \approx 58`], [r`Ratio de Singapour.`, r`\dfrac{67\,436}{3\,652} \approx 18`], [r`Comparaison entre pays : les plus pauvres de Singapour gagnent plus que les plus riches du Libéria.`, r`3\,652 > 994`]] },
    { id: 'in8', notion: 'inegalites', enonce: r`Sur le graphique des « gratte-ciel », comment repère-t-on l'inégalité <b>intra</b>-pays d'un pays donné ?`, choix: [r`en comparant, dans sa bande, la barre des 10 % les plus riches à celle des 10 % les plus pauvres`, r`à la largeur de sa bande, qui grandit avec l'écart entre ses riches et ses pauvres`, r`à sa position de gauche à droite, les pays les plus inégaux étant placés à droite`], bonne: 0,
      pourquoi: [r`Les dix barres d'un pays donnent le revenu moyen de chaque décile : plus la barre du fond domine celle de devant, plus l'écart interne est grand.`, r`La largeur représente la population, pas l'inégalité.`, r`La position donne le rang du PIB par tête : elle sert à comparer les pays entre eux (inter-pays).`] },
    { id: 'in9', notion: 'inegalites', enonce: r`Entre 1980 et 2014, les gratte-ciel du graphique ont grandi, et les pays les plus riches en 1980 sont toujours en tête. Laquelle de ces conclusions est correcte ?`, choix: [r`dans de nombreux pays, les 10 % les plus riches se sont éloignés du reste : l'inégalité intra-pays a augmenté`, r`les 10 % les plus pauvres des pays riches se sont forcément appauvris, puisque l'écart avec les gratte-ciel s'est creusé`, r`la Chine, qui a remonté le classement, a vu son inégalité interne baisser`], bonne: 0,
      pourquoi: [r`C'est la lecture du cours : des gratte-ciel plus hauts, ce sont des écarts internes plus grands.`, r`Un écart qui se creuse ne veut pas dire une baisse : les plus pauvres peuvent gagner plus, simplement moins vite que les plus riches.`, r`Remonter le classement concerne le revenu <b>moyen</b> (inter-pays). Le cours ne dit rien d'une baisse de l'inégalité interne chinoise.`] },
    { id: 'durin1', notion: 'inegalites', enonce: r`En Norvège, le ratio riches/pauvres vaut 5,4 ; au Nigéria, 22. Les 10 % les plus pauvres de Norvège reçoivent environ le double des 10 % les plus riches du Nigéria. Les 10 % les plus riches de Norvège gagnent donc environ combien de fois plus que les 10 % les plus pauvres du Nigéria ?`, choix: [r`environ 240 fois plus`, r`environ 120 fois plus`, r`environ 11 fois plus`], bonne: 0,
      pourquoi: [r`Riches norvégiens = 5,4 × pauvres norvégiens = 5,4 × 2 × riches nigérians = 5,4 × 2 × 22 × pauvres nigérians, soit $5{,}4 \times 44 \approx 238$.`, r`Tu as oublié le facteur 2 entre les pauvres norvégiens et les riches nigérians : $5{,}4 \times 22 \approx 119$.`, r`Tu as fait $5{,}4 \times 2$ en oubliant de passer des riches aux pauvres du Nigéria (ratio de 22).`],
      correction: [[r`On note $p$ le revenu des 10 % les plus pauvres du Nigéria. Les plus riches du Nigéria gagnent 22 fois plus.`, r`22\,p`], [r`Les plus pauvres de Norvège gagnent le double.`, r`2 \times 22\,p = 44\,p`], [r`Les plus riches de Norvège gagnent 5,4 fois plus qu'eux.`, r`5{,}4 \times 44\,p \approx 238\,p`]] },
    { id: 'ino1', notion: 'inegalites', ouverte: true, enonce: r`Quelle différence y a-t-il entre l'inégalité intra-pays et l'inégalité inter-pays ? Comment ont-elles évolué depuis 1 000 ans ?`,
      modele: r`L'inégalité intra-pays est l'écart de revenu entre les riches et les pauvres à l'intérieur d'un même pays ; on peut la mesurer par le ratio entre le revenu moyen des 10 % les plus riches et celui des 10 % les plus pauvres. L'inégalité inter-pays est l'écart entre les revenus moyens des différents pays. Il y a 1 000 ans, le monde était « plat » : les différences entre régions étaient faibles, même s'il y avait partout des riches et des pauvres. Aujourd'hui, les deux formes d'inégalité semblent avoir augmenté, mais ce sont surtout les différences de revenu moyen entre pays qui sont bien plus importantes que par le passé.`,
      attendu: [r`Intra-pays : entre riches et pauvres <b>dans</b> un pays.`, r`Inter-pays : entre les revenus moyens <b>des</b> pays.`, r`Il y a 1 000 ans, le monde était « plat ».`, r`Aujourd'hui les écarts <b>entre pays</b> sont bien plus importants que par le passé.`] },
    { id: 'ino2', notion: 'inegalites', ouverte: true, enonce: r`Expliquez pourquoi on peut lier l'inégalité croissante entre pays à la croissance en « crosse de hockey ».`,
      modele: r`Pendant très longtemps, les standards de vie n'ont pas augmenté de manière soutenue, et les écarts entre pays étaient faibles. Quand la croissance soutenue a démarré, elle l'a fait à des moments différents selon les endroits. Les pays qui ont décollé il y a un siècle ou plus, comme le Royaume-Uni, le Japon ou l'Italie, sont maintenant riches. Les pays qui n'ont décollé que récemment, ou pas du tout, sont restés dans la zone « plate ». C'est ce décalage dans les dates de décollage qui a creusé l'écart de revenu moyen entre pays.`,
      attendu: [r`Longue période sans croissance soutenue, où les écarts entre pays sont faibles.`, r`Le décollage a lieu à des <b>moments différents</b> selon les pays.`, r`Les pays partis tôt (Royaume-Uni, Japon, Italie) sont riches.`, r`Les pays partis tard ou pas du tout sont dans la zone « plate ».`] },

    /* ---------- PIB et revenu disponible ---------- */
    { id: 'pb1', notion: 'pib', enonce: r`Un boulanger achète 1 € de farine, vend son pain 3 € à ses clients, et possède sa boulangerie depuis dix ans. Lequel de ces montants entre dans le PIB de l'année ?`, choix: [r`les 3 € du pain vendu aux clients`, r`les 3 € du pain et le 1 € de farine, soit 4 €`, r`les 3 € du pain et la valeur de la boulangerie`], bonne: 0,
      pourquoi: [r`Le PIB compte la valeur marchande des biens <b>finaux</b> produits pendant la période.`, r`La farine est un bien intermédiaire : son euro est déjà dans le prix du pain. L'ajouter, c'est la compter deux fois.`, r`La boulangerie est un patrimoine (un stock), pas une production de l'année. Le PIB est un flux.`] },
    { id: 'pb2', notion: 'pib', enonce: r`Un meunier produit de la farine et la vend 1 € à un boulanger, qui en fait un pain vendu 3 €. Un statisticien veut mesurer la production finale de cette petite économie. Quel montant doit-il retenir ?`, choix: ['3 €', '4 €', '2 €'], bonne: 0,
      pourquoi: [r`Seul le pain est un bien final. L'euro de farine est déjà compris dans ses 3 €.`, r`Additionner farine et pain, c'est compter la farine deux fois : c'est précisément ce que l'exclusion des biens intermédiaires évite.`, r`2 €, c'est ce que le boulanger ajoute. Mais le meunier a lui aussi produit 1 € : au total, la production finale vaut 3 €.`] },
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
    { id: 'pb6', notion: 'pib', enonce: r`Deux pays ont exactement le même PIB par tête. On peut en conclure que :`, choix: [r`leurs habitants ont le même bien-être, à revenu par tête égal`, r`ils ont le même PIB total, puisque le PIB par tête est égal`, r`leur revenu moyen est le même, mais pas forcément sa répartition`], bonne: 2,
      pourquoi: [r`Le PIB par tête est une mesure imparfaite du bien-être : il ignore le temps libre, l'environnement, la répartition.`, r`Le PIB total dépend aussi de la population : même PIB par tête, mais populations différentes, donc PIB différents.`, r`Une moyenne identique peut cacher des répartitions très différentes entre riches et pauvres.`] },
    { id: 'pb7', notion: 'pib', enonce: r`Un parent gardait lui-même son enfant. Il confie désormais la garde à une nounou payée 800 € par mois et reprend un emploi où il produit pour 2 000 € par mois. Combien cela ajoute-t-il au PIB, par mois ?`, choix: [r`2 800 €`, r`2 000 €`, r`1 200 €`], bonne: 0,
      pourquoi: [r`La garde devient marchande (800 €) et le parent produit dans son emploi (2 000 €). Pourtant la garde existait déjà avant : le PIB l'ignorait, car elle n'était pas vendue.`, r`Tu oublies que la garde, désormais payée, devient une production marchande comptée dans le PIB.`, r`Tu as raisonné sur ce qui reste au parent. Le PIB additionne des productions vendues, il ne retire pas ce que le parent dépense.`] },
    { id: 'pb8', notion: 'pib', enonce: r`D'une année à l'autre, toutes les quantités produites augmentent de 3 % et tous les prix de 2 %. Que deviennent, environ, le PIB réel et le PIB nominal ?`, choix: [r`PIB réel : +3 % ; PIB nominal : environ +5 %`, r`PIB réel : +5 % ; PIB nominal : +3 %`, r`PIB réel et PIB nominal : environ +5 % tous les deux`], bonne: 0,
      pourquoi: [r`Le PIB réel, à prix constants, ne suit que les quantités (+3 %). Le nominal suit les quantités et les prix : $1{,}03 \times 1{,}02 \approx 1{,}05$.`, r`Tu as inversé : c'est le nominal qui réagit aux prix. Le réel est calculé à prix constants.`, r`Le PIB réel élimine justement la hausse des prix : il ne garde que les +3 % de quantités.`] },
    { id: 'pb9', notion: 'pib', enonce: r`Dans un pays, le PIB par tête vaut 40 000 dollars, mais le revenu disponible moyen des ménages est nettement plus bas. Quelle explication du cours est correcte ?`, choix: [r`le PIB compte aussi les services de l'État (éducation, justice), financés par des impôts qui réduisent le revenu disponible`, r`le PIB compte aussi les biens intermédiaires (acier, farine), que le revenu disponible exclut`, r`le revenu disponible ne compte que les salaires, alors que le PIB inclut aussi les profits, les rentes et les intérêts`], bonne: 0,
      pourquoi: [r`Les impôts réduisent le revenu disponible, alors que les services publics qu'ils financent restent dans le PIB, évalués à leur coût.`, r`C'est l'inverse : le PIB exclut les biens intermédiaires, pour éviter de compter en double.`, r`Faux : le revenu total regroupe salaires, profits, rentes et intérêts.`] },
    { id: 'pb10', notion: 'pib', enonce: r`Dans le groupe A, la moitié des membres gagne 10 000 et l'autre moitié 500. Dans le groupe B, tout le monde gagne 5 000. Que montre la comparaison ?`, choix: [r`A a le revenu moyen le plus élevé (5 250 contre 5 000), alors que la moitié de ses membres n'a que 500`, r`B a le revenu moyen le plus élevé, puisque personne n'y vit avec 500 et que tous y ont 5 000`, r`les deux groupes ont le même revenu moyen, 5 000 : seule la répartition diffère`], bonne: 0,
      pourquoi: [r`$(10\,000 + 500) \div 2 = 5\,250 > 5\,000$. Une moyenne plus haute ne dit rien du bien-être de chacun.`, r`Tu confonds revenu moyen et bien-être : la moyenne de A est plus élevée, malgré ses pauvres.`, r`5 000 serait la moyenne de A si l'autre moitié n'avait rien. Elle a 500.`],
      correction: [[r`Moyenne du groupe A : les deux moitiés ont le même poids.`, r`\dfrac{10\,000 + 500}{2} = 5\,250`], [r`On compare à B.`, r`5\,250 > 5\,000`]] },
    { id: 'durpb1', notion: 'pib', enonce: r`Au taux de change courant, le PIB par tête de l'Indonésie vaut 6 % de celui de la Suède. À parité de pouvoir d'achat (PPA), il en vaut 21 %. Pourquoi l'écart se réduit-il ?`, choix: [r`les prix sont plus bas en Indonésie : avec la même somme convertie, on y achète davantage de biens et services`, r`le PIB à PPA corrige l'inflation, plus forte en Indonésie qu'en Suède`, r`la PPA ajoute au PIB la production domestique non vendue, plus importante en Indonésie`], bonne: 0,
      pourquoi: [r`La PPA compare des quantités qu'on peut acheter. Les prix étant en général plus bas dans les pays pauvres, l'écart réel est moins grand qu'au taux de change.`, r`Tu confonds PPA et PIB réel : le PIB réel corrige les prix d'une <b>année</b> à l'autre ; la PPA corrige les écarts de prix d'un <b>pays</b> à l'autre.`, r`La PPA ne change pas ce qui est compté : la production domestique reste hors du PIB.`] },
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
    { id: 'cr3', notion: 'crosse', enonce: r`Sur une échelle de rapport, la courbe du PIB par tête d'un pays monte toujours, mais de moins en moins vite (elle s'aplatit). Cela signifie que :`, choix: [r`le PIB par tête augmente encore, mais à un taux de croissance de plus en plus faible`, r`le taux de croissance est constant ; seul un aplatissement sur une échelle ordinaire signalerait un ralentissement`, r`le PIB par tête recule, puisque la pente diminue`], bonne: 0,
      pourquoi: [r`Sur une échelle de rapport, la pente est le taux de croissance. Elle diminue mais reste positive : on s'enrichit, de moins en moins vite.`, r`À taux constant, la courbe serait une <b>droite</b> sur l'échelle de rapport. Une courbe qui s'aplatit traduit un taux qui baisse.`, r`Tant que la courbe monte, le PIB par tête augmente. Il ne reculerait que si la courbe descendait.`] },
    { id: 'cr4', notion: 'crosse', enonce: r`Le PIB par tête d'un pays double tous les 100 ans : 1 000 dollars, puis 2 000, puis 4 000. Que peut-on dire du deuxième siècle par rapport au premier ?`, choix: [r`il ajoute deux fois plus de dollars, mais donne la même pente sur une échelle de rapport`, r`il ajoute le même nombre de dollars, et donne une pente deux fois plus forte sur une échelle de rapport`, r`il ajoute deux fois plus de dollars, et donne une pente deux fois plus forte sur une échelle de rapport`], bonne: 0,
      pourquoi: [r`+1 000 puis +2 000 dollars : sur une échelle ordinaire, la courbe se redresse. Mais le taux est le même (×2 par siècle) : même pente sur l'échelle de rapport.`, r`Le second siècle ajoute 2 000 dollars, pas 1 000. Et la pente sur l'échelle de rapport dépend du taux, inchangé.`, r`La pente d'une échelle de rapport suit le taux de croissance, pas le nombre de dollars ajoutés.`] },
    { id: 'cr5', notion: 'crosse', enonce: r`Sur une échelle de rapport, un pays passe de 500 à 1 000 dollars en un siècle ; un autre passe de 2 000 à 4 000 dollars en un siècle. Les deux segments ont :`, choix: [r`la même pente`, r`une pente quatre fois plus forte pour le second`, r`une pente deux fois plus forte pour le second`], bonne: 0,
      pourquoi: [r`Dans les deux cas le revenu double en un siècle : même taux de croissance, donc même pente.`, r`Le gain en dollars est quatre fois plus grand (2 000 contre 500), mais l'échelle de rapport montre les proportions, pas les montants.`, r`Aucune raison : les deux pays doublent sur la même durée.`] },
    { id: 'cr6', notion: 'crosse', enonce: r`Quel pays a été le premier à connaître une croissance soutenue ?`, choix: [r`la Grande-Bretagne, vers 1650`, r`le Japon, vers 1870`, r`la Chine, au milieu du 18e siècle`], bonne: 0,
      pourquoi: [r`La Grande-Bretagne a été la première ; sa croissance a démarré vers 1650.`, r`Le Japon a décollé vers 1870, plus de deux siècles après la Grande-Bretagne.`, r`Pour la Chine, la charnière date de la deuxième moitié du XXe siècle.`] },
    { id: 'cr7', notion: 'crosse', enonce: r`Au Japon, la croissance soutenue a démarré vers :`, choix: ['1650', '1870', '1950'], bonne: 1,
      pourquoi: [r`1650, c'est la Grande-Bretagne.`, r`Le coude du Japon apparaît vers 1870.`, r`La deuxième moitié du XXe siècle concerne la Chine et l'Inde.`] },
    { id: 'cr8', notion: 'crosse', enonce: r`Pour la Chine et l'Inde, la charnière de la crosse de hockey a eu lieu :`, choix: [r`au milieu du 18e siècle`, r`vers 1870`, r`dans la deuxième moitié du XXe siècle`], bonne: 2,
      pourquoi: [r`Le milieu du 18e siècle correspond à la charnière de la Grande-Bretagne.`, r`1870, c'est le Japon.`, r`Ces deux pays ont décollé tard, dans la deuxième moitié du XXe siècle.`] },
    { id: 'cr9', notion: 'crosse', enonce: r`Sur une échelle de rapport, de 1950 à 2000, la droite du pays A est plus pentue que celle du pays B, mais elle reste en dessous. Que peut-on conclure ?`, choix: [r`A croît plus vite que B, mais reste moins riche par tête`, r`A est plus riche par tête que B, puisque sa courbe monte plus`, r`A gagne chaque année plus de dollars par tête que B`], bonne: 0,
      pourquoi: [r`La pente donne le taux, la hauteur donne le niveau. Plus pentue et plus basse : un taux plus élevé appliqué à un niveau plus bas.`, r`Tu confonds niveau et taux : le niveau se lit à la hauteur, et A est en dessous.`, r`Pas forcément : un taux plus élevé appliqué à un niveau plus bas peut rapporter moins de dollars. Une échelle de rapport compare des proportions, pas des montants.`] },
    { id: 'cr10', notion: 'crosse', enonce: r`Sous l'Empire britannique, le PIB par tête de l'Inde a chuté ; vers 1947, un enfant né en Inde avait une espérance de vie de 27 ans, puis de 65 ans un demi-siècle plus tard. Quelle idée du cours ces faits illustrent-ils ?`, choix: [r`dans certaines économies, les améliorations significatives du niveau de vie n'ont eu lieu qu'après l'indépendance vis-à-vis de pays européens`, r`les colonies ont décollé en même temps que la Grande-Bretagne, car elles faisaient partie de la même économie`, r`le niveau de vie s'est amélioré en Inde sans aucune croissance du PIB par tête`], bonne: 0,
      pourquoi: [r`C'est la phrase du cours : l'Inde n'a décollé qu'après 1947, dans la deuxième moitié du XXe siècle.`, r`C'est l'inverse : le PIB par tête indien a même chuté pendant la période coloniale, alors que la Grande-Bretagne décollait.`, r`Faux : la Chine et l'Inde ont connu leur charnière dans la deuxième moitié du XXe siècle, avec une forte croissance.`] },
    { id: 'durcr1', notion: 'crosse', enonce: r`En une année, le PIB par tête de la Grande-Bretagne passe de 21 046 à 21 567 dollars, et celui d'un pays pauvre de 1 000 à 1 060 dollars. Lequel a le taux de croissance le plus élevé ?`, choix: [r`le pays pauvre : 6 % contre environ 2,5 %`, r`la Grande-Bretagne, qui gagne 521 dollars contre 60`, r`la Grande-Bretagne : environ 25 % contre 6 %`], bonne: 0,
      pourquoi: [r`$60 \div 1\,000 = 6\,\%$. Pour la Grande-Bretagne, 1 % de 21 046 vaut environ 210, et $521 \div 210 \approx 2{,}5$ : environ 2,5 %.`, r`Tu compares des montants. Le taux divise la variation par la valeur de départ, beaucoup plus haute en Grande-Bretagne.`, r`Erreur de virgule : $521 \div 21\,046 \approx 0{,}025$, soit 2,5 %, pas 25 %.`],
      correction: [[r`Pays pauvre.`, r`\dfrac{1\,060 - 1\,000}{1\,000} = 6\,\%`], [r`Grande-Bretagne : la variation vaut 521 et 1 % de 21 046 vaut environ 210.`, r`\dfrac{521}{21\,046} \approx 2{,}5\,\%`], [r`On compare.`, r`6\,\% > 2{,}5\,\%`]] },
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
    { id: 'te1', notion: 'technologie', enonce: r`L'usine A remplace sa vieille machine par une machine neuve identique. L'usine B réorganise ses ateliers sans acheter de machine et produit autant avec moins d'heures de travail. Laquelle a changé de technologie, au sens du cours ?`, choix: [r`seulement B : la technologie est le procédé de production, pas la machine`, r`seulement A : une machine neuve est une technologie nouvelle`, r`les deux, puisque chacune a modifié son outil de production`], bonne: 0,
      pourquoi: [r`Une technologie décrit un processus qui combine des inputs pour produire. B a changé ce processus ; A a remplacé un bien capital à l'identique.`, r`Piège du cours : en économie, la technologie n'est pas la machine.`, r`A n'a rien changé au procédé : mêmes inputs, même production.`] },
    { id: 'te2', notion: 'technologie', enonce: r`La révolution industrielle a débuté :`, choix: [r`aux États-Unis au 19e siècle`, r`en Grande-Bretagne au 18e siècle`, r`au Japon vers 1870`], bonne: 1,
      pourquoi: [r`Elle s'est diffusée ensuite, mais elle a commencé en Grande-Bretagne, un siècle plus tôt.`, r`Une vague de progrès technologiques débutant en Grande-Bretagne au 18e siècle.`, r`1870 est la date du décollage japonais, bien après le début de la révolution industrielle.`] },
    { id: 'te3', notion: 'technologie', enonce: r`La révolution industrielle a transformé :`, choix: [r`une économie agraire et artisanale en une économie commerciale et industrielle`, r`une économie planifiée par l'État en une économie de marché et d'échanges`, r`une économie industrielle et urbaine en une économie de services et de commerce`], bonne: 0,
      pourquoi: [r`C'est la définition du cours.`, r`Cela décrirait la fin de la planification centralisée, pas la révolution industrielle.`, r`Avant la révolution industrielle, l'économie n'était pas industrielle mais agraire et artisanale.`] },
    { id: 'te4', notion: 'technologie', enonce: r`Un pays adopte une technologie qui divise par deux le temps de travail nécessaire pour produire sa nourriture. D'après le mécanisme du cours, comment son niveau de vie peut-il augmenter ?`, choix: [r`le travail libéré peut produire d'autres biens et services : on obtient davantage avec le même effort-travail`, r`la nourriture devient plus rare, donc plus chère, ce qui enrichit les agriculteurs`, r`il faut davantage de travailleurs pour faire fonctionner la nouvelle technologie, ce qui crée des emplois`], bonne: 0,
      pourquoi: [r`C'est le cœur du cours : en réduisant l'effort-travail nécessaire pour produire ce dont nous avons besoin, le progrès technique augmente le niveau de vie.`, r`Au contraire : avec le même travail, on produit plus de nourriture, pas moins.`, r`C'est l'inverse : la technologie <b>économise</b> du travail pour la même production.`] },
    { id: 'te5', notion: 'technologie', enonce: r`De nos jours, la productivité du travail dans la production de lumière est, par rapport à celle de nos ancêtres autour de leurs feux de camp :`, choix: [r`5 000 fois plus grande`, r`45 000 fois plus grande`, r`500 000 fois plus grande`], bonne: 2,
      pourquoi: [r`Il manque deux zéros : un demi-million, c'est 500 000.`, r`45 000 est le gain des ampoules fluocompactes de 1992 par rapport aux éclairages d'il y a deux siècles, pas par rapport au feu de camp.`, r`Un demi-million de fois, soit 500 000.`] },
    { id: 'te6', notion: 'technologie', enonce: r`Autour d'un feu de camp, une heure de travail produit 17 lumens-heures ; aujourd'hui, environ 8,5 millions. Une famille veut 1 700 lumens-heures de lumière. Combien de temps de travail lui faut-il ?`, choix: [r`100 heures autour du feu ; moins d'une seconde aujourd'hui`, r`100 heures autour du feu ; environ 12 minutes aujourd'hui`, r`36 secondes autour du feu ; presque rien aujourd'hui`], bonne: 0,
      pourquoi: [r`$1\,700 \div 17 = 100$ heures. Aujourd'hui : $1\,700 \div 8\,500\,000 = 1/5\,000$ d'heure, soit $3\,600 \div 5\,000 = 0{,}72$ seconde.`, r`Tu as divisé par 8 500 au lieu de 8,5 millions : 1 700 ÷ 8 500 = 0,2 heure. Il manque un facteur 1 000.`, r`Tu as divisé dans le mauvais sens : $17 \div 1\,700 = 0{,}01$ heure. On cherche des heures de travail : quantité voulue ÷ quantité par heure.`],
      correction: [[r`Feu de camp : quantité voulue divisée par la productivité.`, r`\dfrac{1\,700}{17} = 100 \text{ heures}`], [r`Aujourd'hui.`, r`\dfrac{1\,700}{8\,500\,000} = \dfrac{1}{5\,000} \text{ heure}`], [r`En secondes.`, r`\dfrac{3\,600}{5\,000} = 0{,}72 \text{ seconde}`]] },
    { id: 'te7', notion: 'technologie', enonce: r`Pendant des siècles, une nouvelle voyage à environ 1 mile par heure ; en 1865, à 12 miles par heure. Combien de temps met-elle pour parcourir 1 200 miles, avant le 19e siècle puis en 1865 ?`, choix: [r`environ 50 jours, puis environ 4 jours`, r`environ 50 jours, puis environ 2 semaines`, r`1 200 jours, puis 100 jours`], bonne: 0,
      pourquoi: [r`$1\,200 \div 1 = 1\,200$ heures, soit 50 jours. $1\,200 \div 12 = 100$ heures, soit environ 4 jours.`, r`Deux semaines, c'est la vitesse de 1857 (3,7 mph : environ 324 heures). En 1865, on est à 12 mph.`, r`Tu as pris les heures pour des jours : 1 200 heures, c'est 50 jours.`] },
    { id: 'te8', notion: 'technologie', enonce: r`Le cours écrit : « des progrès scientifiques remarquables ont eu lieu plus ou moins en même temps que la charnière de la crosse de la Grande-Bretagne ». Quelle date donne-t-il dans cette phrase ?`, choix: [r`le milieu du 18e siècle`, r`vers 1650`, r`1700`], bonne: 0,
      pourquoi: [r`C'est la date de la diapositive « La révolution technologique », associée à la charnière de la crosse britannique.`, r`Vers 1650, c'est le début de la croissance soutenue de la Grande-Bretagne (diapositive « Dynamique de la croissance »), pas la date de cette phrase.`, r`1700, c'est la date de la diapositive d'ouverture (croissance rapide et soutenue des standards de vie moyens).`] },
    { id: 'durte1', notion: 'technologie', enonce: r`Sur le graphique de la lumière (échelle de rapport, chaque graduation multiplie par 10), la productivité passe d'environ 160 lumens-heures par heure de travail en 1800 à environ 1,7 million en 1990. Combien de graduations la courbe a-t-elle gagnées ?`, choix: [r`environ 4`, r`environ 10 000`, r`environ 6`], bonne: 0,
      pourquoi: [r`$1\,700\,000 \div 160 \approx 10\,600$, soit environ $10^4$ : quatre multiplications par 10, donc quatre graduations.`, r`10 000 est le facteur de multiplication. Une graduation correspond à une multiplication par 10 : il faut compter les puissances de 10.`, r`6 est la <b>hauteur</b> de 1990 sur l'axe (1,7 million, entre $10^6$ et $10^7$). On demande l'écart avec 1800, qui part déjà vers 2,2.`],
      correction: [[r`Facteur de multiplication.`, r`\dfrac{1\,700\,000}{160} \approx 10\,600`], [r`En puissances de 10.`, r`10\,600 \approx 10^4 \Rightarrow 4 \text{ graduations}`]] },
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
    { id: 'en2', notion: 'environnement', enonce: r`Le cours dit que la relation entre l'économie et l'environnement va « dans les deux sens ». Que veut-il dire ?`, choix: [r`on utilise la nature pour produire, et la production abîme la nature, donc sa capacité à soutenir la production future`, r`les effets sur l'environnement viennent à la fois de l'expansion de l'économie et de son organisation`, r`la croissance abîme l'environnement, puis le progrès technique répare automatiquement les dégâts`], bonne: 0,
      pourquoi: [r`Les deux sens : de la nature vers la production (ressources), et de la production vers la nature (dégradation).`, r`C'est vrai, mais ce sont les <b>deux causes</b> des effets environnementaux, pas les deux sens de la relation.`, r`Le cours dit que la technologie <b>pourrait</b> faire partie de la solution, pas qu'elle répare automatiquement.`] },
    { id: 'en3', notion: 'environnement', enonce: r`Quand le cours parle de « la manière dont l'économie est organisée », il donne comme exemple :`, choix: [r`ce qui est valorisé et conservé`, r`la croissance de la production totale`, r`le nombre d'habitants`], bonne: 0,
      pourquoi: [r`Qu'est-ce qu'on valorise, qu'est-ce qu'on préserve : c'est une question d'organisation.`, r`La production totale illustre l'autre cause : l'expansion de l'économie.`, r`La population relève de la taille, pas de l'organisation.`] },
    { id: 'en4', notion: 'environnement', enonce: r`Le cours présente la révolution technologique permanente comme une partie possible de la solution aux problèmes environnementaux. Quelle nuance apporte le manuel ?`, choix: [r`c'est cette même révolution technologique qui a débouché sur la dépendance aux énergies fossiles`, r`le progrès technique n'a jamais permis d'économiser des ressources`, r`les énergies renouvelables ne sont pas une technologie au sens économique`], bonne: 0,
      pourquoi: [r`La technologie est à la fois une cause du problème (énergies fossiles) et une partie possible de la solution.`, r`Faux : l'éclairage moderne produit plus de lumière avec moins de chaleur, donc moins de combustible.`, r`Une technologie est un procédé de production : produire de l'énergie avec le vent ou le soleil en est un.`] },
    { id: 'en5', notion: 'environnement', enonce: r`La courbe des températures de l'hémisphère Nord a des creux vers 1460, 1700, 1815 et 1840, puis monte fortement au 20e siècle. Quelle lecture est conforme au cours ?`, choix: [r`les creux ont des causes passagères (éruptions volcaniques) ; la hausse du 20e siècle vient de la chaîne énergies fossiles, CO2, températures`, r`les creux correspondent à des années de faible production, donc de faibles émissions, qui refroidissaient le climat`, r`la hausse du 20e siècle est une fluctuation passagère, de même nature que les creux, qui devrait se résorber d'elle-même`], bonne: 0,
      pourquoi: [r`Le cours sépare les variations passagères (1816, « l'année sans été ») de la rupture du 20e siècle, liée aux émissions de CO2.`, r`C'est appliquer le mécanisme du 20e siècle au mauvais cas : le cours attribue ces creux à des causes passagères comme les éruptions volcaniques (1816, « l'année sans été »), pas à la production.`, r`Pendant neuf siècles, la courbe oscille entre 0 et −0,6 °C ; au 20e siècle, elle sort de cette bande jusqu'à +0,6 °C. Ce n'est pas la même chose.`] },
    { id: 'en6', notion: 'environnement', enonce: r`De 1800 à 2000, la population mondiale et le PIB par tête ont tous deux fortement augmenté. Pourquoi le cours cite-t-il les deux pour expliquer la pression sur l'environnement ?`, choix: [r`la production totale vaut le PIB par tête multiplié par la population : les deux font grossir la quantité de ressources utilisées`, r`le PIB par tête suffit, car il mesure déjà la production totale du pays`, r`seule la population compte : chaque habitant prélève autant de ressources, quel que soit son revenu`], bonne: 0,
      pourquoi: [r`Le cours dit : la production accrue <b>et</b> la croissance de la population agissent sur l'environnement.`, r`Le PIB par tête est une moyenne par habitant. La production totale dépend aussi du nombre d'habitants.`, r`Un habitant qui consomme et produit davantage prélève davantage : le niveau de production compte aussi.`] },
    { id: 'en7', notion: 'environnement', enonce: r`Dans la chaîne du cours, les émissions de CO2 augmentent fortement depuis 1800, mais les températures moyennes montent surtout depuis 1900. Comment lire ce décalage ?`, choix: [r`le CO2 doit d'abord s'accumuler dans l'atmosphère avant que les températures montent : la cause précède l'effet`, r`il montre que le CO2 n'a pas de lien avec les températures, sinon elles auraient monté dès 1800`, r`il montre que c'est la hausse des températures qui a provoqué celle des émissions`], bonne: 0,
      pourquoi: [r`Chaîne du cours : énergies fossiles brûlées, émissions de CO2, accumulation de CO2 dans l'atmosphère, hausse des températures. Le maillon « accumulation » prend du temps.`, r`Un effet peut venir avec retard : c'est le stock de CO2 dans l'atmosphère qui compte, pas les émissions d'une année.`, r`Impossible : les émissions montent <b>avant</b> les températures. Une cause ne vient pas après son effet.`] },
    { id: 'en8', notion: 'environnement', enonce: r`Avec le progrès de l'éclairage, on produit bien plus de lumière qu'avant. Pourquoi le cours y voit-il pourtant une économie de ressources ?`, choix: [r`chaque lumen demande beaucoup moins de chaleur, donc moins de bois ou de combustible`, r`on s'éclaire moins qu'avant, car la lumière est devenue plus chère`, r`l'éclairage moderne ne consomme plus aucune énergie`], bonne: 0,
      pourquoi: [r`Le progrès réduit les ressources requises <b>par unité</b> de lumière : c'est la définition du progrès technologique.`, r`C'est l'inverse : la lumière demande beaucoup moins de travail, elle est donc devenue bien moins chère, et on en consomme bien plus.`, r`Exagéré : elle en consomme beaucoup moins par lumen, mais pas zéro.`] },
    { id: 'eno1', notion: 'environnement', ouverte: true, enonce: r`Quelles sont les conséquences environnementales de la croissance économique, et de quoi résultent-elles ?`,
      modele: r`La production accrue et la croissance de la population agissent sur l'environnement. On distingue des impacts globaux, comme les changements climatiques, et des impacts locaux, comme la pollution dans les villes et la déforestation. Ces effets résultent à la fois de l'expansion de l'économie, illustrée par la croissance de la production totale, et de la manière dont l'économie est organisée, par exemple ce qui est valorisé et conservé.`,
      attendu: [r`Impacts <b>globaux</b> : changements climatiques.`, r`Impacts <b>locaux</b> : pollution dans les villes, déforestation.`, r`Cause 1 : l'expansion de l'économie (production totale).`, r`Cause 2 : la manière dont l'économie est organisée.`] },
    { id: 'eno2', notion: 'environnement', ouverte: true, enonce: r`Expliquez pourquoi la révolution technologique est à la fois liée au problème environnemental et une partie possible de sa solution.`,
      modele: r`La révolution technologique a permis la croissance en crosse de hockey de la production, qui s'appuie sur les énergies fossiles : leur combustion émet du CO2 et provoque le changement climatique. Elle est donc liée au problème. Mais la révolution technologique permanente pourrait aussi faire partie de la solution, en rendant possible une utilisation plus économe des ressources. Par exemple, on produit aujourd'hui beaucoup plus de lumière avec moins de chaleur, donc avec moins de combustible, et les progrès actuels permettent de recourir davantage aux énergies renouvelables.`,
      attendu: [r`La croissance de la production pèse sur l'environnement (énergies fossiles, CO2, climat).`, r`La technologie peut rendre possible une utilisation <b>plus économe des ressources</b>.`, r`Un exemple : l'éclairage, ou les énergies renouvelables.`] },

    /* ---------- Le capitalisme et ses institutions ---------- */
    { id: 'ca1', notion: 'capitalisme', enonce: r`Lequel de ces exemples est une institution au sens du cours ?`, choix: [r`la règle informelle selon laquelle on fait la queue au guichet`, r`le bâtiment du ministère des Finances, où se préparent les lois de finances`, r`le pétrole que possède un pays, qui oriente toute son économie`], bonne: 0,
      pourquoi: [r`Les institutions sont les lois <b>et règles informelles</b> qui régulent les interactions sociales : les règles du jeu.`, r`Une administration n'est pas une règle. Et un bâtiment encore moins : c'est un bien capital.`, r`C'est une ressource naturelle, pas une règle qui régule les interactions.`] },
    { id: 'ca2', notion: 'capitalisme', enonce: r`Les trois institutions principales d'un système capitaliste sont :`, choix: [r`la propriété privée, les marchés et la démocratie`, r`la propriété privée, les marchés et les entreprises`, r`les entreprises, l'État et la planification`], bonne: 1,
      pourquoi: [r`La démocratie est un système politique. Le capitalisme a existé sans elle.`, r`Capitalisme = propriété privée + marchés + entreprises.`, r`La planification par l'État caractérise un autre système économique : la planification centralisée.`] },
    { id: 'ca3', notion: 'capitalisme', enonce: r`Des trois institutions du capitalisme, laquelle est la plus récente ?`, choix: [r`l'entreprise`, r`la propriété privée`, r`le marché`], bonne: 0,
      pourquoi: [r`Propriété privée et marchés existaient bien avant. C'est l'entreprise qui fait basculer dans le capitalisme.`, r`La propriété privée existait déjà dans les économies de production familiale.`, r`Les marchés existaient déjà dans les économies où les familles produisaient et vendaient.`] },
    { id: 'ca4', notion: 'capitalisme', enonce: r`Laquelle de ces organisations est une entreprise au sens du cours ?`, choix: [r`une chaîne de supermarchés détenue par des actionnaires privés, qui emploie des salariés et vend pour faire un profit`, r`une compagnie d'eau détenue par l'État, qui emploie des salariés et vend son eau pour faire un profit`, r`une coopérative dont les membres possèdent les machines, y travaillent eux-mêmes et vendent pour faire un profit`], bonne: 0,
      pourquoi: [r`Les quatre critères sont réunis : propriétaires <b>privés</b> de biens capitaux, qui <b>embauchent</b> du travail, pour <b>produire et vendre</b>, avec un <b>profit</b>.`, r`Il manque les propriétaires privés : c'est un organisme d'État.`, r`Il manque le travail salarié : dans une coopérative, ce sont les membres qui travaillent.`] },
    { id: 'ca5', notion: 'capitalisme', enonce: r`Selon le cours, une coopérative n'est pas une entreprise parce que :`, choix: [r`le travail n'y est pas salarié mais fait par des membres`, r`elle ne vend rien sur un marché`, r`ses biens capitaux appartiennent à l'État`], bonne: 0,
      pourquoi: [r`C'est la raison donnée sur la diapositive.`, r`Ce critère est celui des organismes à but non lucratif, pas des coopératives.`, r`Ce critère est celui des organismes d'État.`] },
    { id: 'ca6', notion: 'capitalisme', enonce: r`D'après la définition du cours, qu'est-ce qui distingue un échange sur un marché d'un don ?`, choix: [r`il est réciproque : chaque transfert a une contrepartie directe`, r`il est volontaire : personne n'est obligé d'y prendre part`, r`il porte sur des biens ou des services qui ont une valeur pour celui qui les reçoit`], bonne: 0,
      pourquoi: [r`Sur un marché, on donne quelque chose contre autre chose. Dans un don, rien ne revient en échange.`, r`Un don est volontaire lui aussi. Le caractère volontaire distingue le marché du vol.`, r`Un don peut aussi porter sur un bien ou un service utile à celui qui le reçoit : cela ne les distingue pas.`] },
    { id: 'ca7', notion: 'capitalisme', enonce: r`Lequel de ces échanges n'est <b>pas</b> un marché au sens du cours ?`, choix: [r`des tickets de rationnement attribués par l'État en temps de guerre`, r`la vente d'armes illégales entre deux inconnus`, r`la revente de billets devant une salle de concert`], bonne: 0,
      pourquoi: [r`Les biens sont attribués par une décision de l'État, pas par un échange volontaire et réciproque.`, r`Surprenant, mais c'est bien un marché au sens de la définition du cours : l'échange est réciproque, volontaire et impersonnel. Être illégal ne change pas la nature de l'échange.`, r`C'est un marché : un transfert réciproque et volontaire, entre personnes qui ne se connaissent pas.`] },
    { id: 'ca8', notion: 'capitalisme', enonce: r`Les biens capitaux sont :`, choix: [r`l'argent placé sur un compte en banque ou investi en actions par une entreprise`, r`les ressources durables et coûteuses utilisées dans la production, comme les machines et les bâtiments`, r`toutes les ressources utilisées pour produire, y compris l'air, l'eau et les connaissances`], bonne: 1,
      pourquoi: [r`Confusion avec le sens financier du mot « capital ». Ici il s'agit d'équipements utilisés pour produire.`, r`Machines, bâtiments : durables, coûteux, utilisés dans la production.`, r`La définition exclut les ressources essentielles utilisées sans coût : air, eau, connaissances.`] },
    { id: 'ca9', notion: 'capitalisme', enonce: r`En Russie soviétique, un fermier cultive une terre et en garde la récolte, mais il ne peut pas la vendre, et l'État peut la transférer à quelqu'un d'autre. Cette terre est-elle sa propriété privée ?`, choix: [r`Non : il en a l'usage, mais ni le droit d'exclure ni celui d'échanger son droit`, r`Oui : il l'utilise et en tire seul la récolte`, r`Oui, car c'est un bien capital : une ressource durable utilisée dans la production`], bonne: 0,
      pourquoi: [r`La propriété privée réunit trois droits : exclure les autres, bénéficier de l'usage, échanger. Il n'en a qu'un. C'est l'exemple du manuel.`, r`Bénéficier de l'usage ne suffit pas : il faut aussi pouvoir exclure les autres (ici l'État) et échanger son droit.`, r`Être un bien capital ne dit rien de qui le possède : une usine d'État est aussi un bien capital.`] },
    { id: 'ca10', notion: 'capitalisme', enonce: r`En Union soviétique, les usines appartenaient à l'État et des fonctionnaires décidaient quoi produire. Pourquoi le cours ne parle-t-il pas d'économie capitaliste ?`, choix: [r`les biens capitaux n'ont pas de propriétaires privés et la production n'est pas coordonnée par des marchés : c'est une planification centralisée`, r`il n'y avait pas de travail salarié : la planification remplaçait les salaires par des ordres venus des ministères`, r`la propriété privée n'existait sous aucune forme, pas même pour les vêtements ou les meubles, et l'argent n'y circulait pas`], bonne: 0,
      pourquoi: [r`Il manque les propriétaires privés de biens capitaux et le rôle central des marchés : c'est le système de planification centralisée.`, r`Il y avait des travailleurs, employés et payés par l'État. Ce qui manque, ce sont les propriétaires privés des usines.`, r`Exagéré, et hors sujet : les ménages possédaient des biens et se servaient de monnaie. Ce qui compte pour le capitalisme, c'est la propriété privée des <b>biens capitaux</b>.`] },
    { id: 'ca11', notion: 'capitalisme', enonce: r`Un cordonnier travaille seul avec ses propres outils et vend ses chaussures avec profit. Il embauche ensuite deux salariés. Qu'est-ce qui change, au sens du cours ?`, choix: [r`son atelier devient une entreprise : il embauche et dirige du travail`, r`rien : il était déjà une entreprise, puisqu'il possédait ses outils et vendait avec profit`, r`rien : une entreprise doit avoir plusieurs propriétaires, pas un seul`], bonne: 0,
      pourquoi: [r`Le critère qui manquait : des propriétaires privés de biens capitaux qui <b>embauchent</b> du travail.`, r`Sans employé, c'est de la production familiale : il manque l'embauche de travail.`, r`Le cours ne pose aucune condition sur le nombre de propriétaires : un propriétaire privé suffit.`] },
    { id: 'durca1', notion: 'capitalisme', enonce: r`Dans une même région, une ferme familiale peu efficace survit depuis des décennies, alors qu'une entreprise peu efficace fait faillite en deux ans. Comment le cours l'explique-t-il ?`, choix: [r`une entreprise doit faire un profit face à la concurrence, sinon elle disparaît ; rien n'oblige une ferme familiale à fermer`, r`la ferme familiale emploie des salariés moins payés, donc ses coûts sont plus bas que ceux de l'entreprise`, r`la ferme familiale vend ses produits sans passer par un marché, donc sans subir la concurrence`], bonne: 0,
      pourquoi: [r`Le cours oppose les deux : l'entreprise peut grandir et disparaître très vite ; la ferme familiale grandit difficilement, et rien ne l'oblige à fermer si elle est peu efficace.`, r`Une ferme familiale n'emploie pas de salariés : c'est justement pour cela que ce n'est pas une entreprise.`, r`Une ferme familiale peut très bien vendre sur un marché ; la différence tient à l'embauche de travail et à la sanction de la faillite.`] },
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
    { id: 'sp1', notion: 'specialisation', enonce: r`Selon le manuel, que peut-on affirmer du lien entre les entreprises capitalistes et le progrès technique ?`, choix: [r`cela ne prouve pas qu'elles l'ont causé, mais elles avaient de fortes raisons de l'adopter et de le développer`, r`elles ont inventé l'essentiel des technologies de la révolution industrielle, ce qui prouve que le capitalisme a causé la croissance`, r`elles n'y ont joué aucun rôle : le capitalisme n'a agi sur le niveau de vie que par la spécialisation`], bonne: 0,
      pourquoi: [r`Le manuel reste prudent : la concurrence leur donnait de fortes incitations, sans que cela prouve une causalité.`, r`Le cours ne dit pas cela, et une coïncidence ne prouve pas une causalité.`, r`Le cours cite deux canaux : la technologie <b>et</b> la spécialisation.`] },
    { id: 'sp2', notion: 'specialisation', enonce: r`Toutes ses concurrentes adoptent une technologie qui réduit les coûts, mais une entreprise capitaliste refuse de le faire. D'après le cours, que risque-t-elle ?`, choix: [r`de perdre ses clients et de faire faillite : une entreprise peut disparaître très vite`, r`rien : comme une ferme familiale, rien ne l'oblige à fermer si elle est peu efficace`, r`d'être sanctionnée par l'État, qui impose les technologies les plus récentes`], bonne: 0,
      pourquoi: [r`La concurrence sur les marchés pousse à adopter les nouvelles technologies : sinon, la faillite.`, r`C'est justement la différence : la ferme familiale peut survivre en étant peu efficace, l'entreprise non.`, r`Dans une économie capitaliste, ce sont les marchés qui sanctionnent, pas un plan de l'État.`] },
    { id: 'sp3', notion: 'specialisation', enonce: r`Dans la fabrique d'épingles d'Adam Smith, un ouvrier qui ne fait que redresser le fil devient très rapide à force de le faire. Quelle source des gains de la spécialisation est-ce ?`, choix: [r`le learning-by-doing`, r`les économies d'échelle`, r`les différences naturelles de compétences et de talents`], bonne: 0,
      pourquoi: [r`Il acquiert des compétences <b>en produisant</b> : c'est l'apprentissage par la pratique.`, r`Les économies d'échelle viennent de la quantité produite (coût unitaire plus bas), pas de l'habileté acquise.`, r`Ici l'habileté vient de la répétition, pas d'un don de départ.`] },
    { id: 'sp4', notion: 'specialisation', enonce: r`Un constructeur répartit le coût d'une chaîne de montage sur un million de voitures au lieu de mille : le coût par voiture chute. Quelle source des gains de la spécialisation est-ce ?`, choix: [r`les économies d'échelle`, r`le learning-by-doing`, r`l'avantage comparatif`], bonne: 0,
      pourquoi: [r`Produire beaucoup d'unités coûte moins cher, par unité, que d'en produire peu.`, r`Personne ne devient plus habile ici : c'est le volume qui fait baisser le coût unitaire.`, r`L'avantage comparatif compare les coûts relatifs de deux producteurs, pas le coût d'un même producteur selon les quantités.`] },
    { id: 'sp5', notion: 'specialisation', enonce: r`Grâce à de meilleurs outils, Carlos peut désormais produire 1 500 pommes ou 30 tonnes de blé. Greta produit toujours 1 250 pommes ou 50 tonnes. Qui a l'avantage absolu, et qui a l'avantage comparatif dans les pommes ?`, choix: [r`absolu : Carlos dans les pommes, Greta dans le blé ; comparatif dans les pommes : Carlos`, r`absolu : Greta dans les deux biens ; comparatif dans les pommes : Carlos`, r`absolu : Carlos dans les pommes, Greta dans le blé ; comparatif dans les pommes : Greta`], bonne: 0,
      pourquoi: [r`1 500 > 1 250 et 50 > 30. Une tonne de blé coûte $1\,500 \div 30 = 50$ pommes à Carlos et 25 à Greta : les pommes restent moins coûteuses pour Carlos.`, r`C'était vrai avec les anciens chiffres. Désormais Carlos produit plus de pommes que Greta.`, r`Pour Greta, une tonne de blé ne coûte que 25 pommes : c'est dans le blé qu'elle a l'avantage comparatif, pas dans les pommes.`],
      correction: [[r`Coût d'une tonne de blé en pommes, pour Carlos.`, r`\dfrac{1\,500}{30} = 50`], [r`Pour Greta.`, r`\dfrac{1\,250}{50} = 25`]] },
    { id: 'sp6', notion: 'specialisation', enonce: r`Avec les mêmes chiffres (Greta : 1 250 pommes ou 50 tonnes de blé ; Carlos : 1 000 pommes ou 20 tonnes), qui a l'avantage comparatif dans les pommes ?`, choix: [r`Greta, car elle produit plus de pommes que Carlos`, r`Carlos, car c'est dans les pommes qu'il est le moins désavantagé`, r`personne, car Greta est meilleure partout`], bonne: 1,
      pourquoi: [r`Produire plus, c'est l'avantage absolu. L'avantage comparatif de Greta est dans le blé, où son avance est la plus forte.`, r`Greta produit 2,5 fois plus de blé que lui, mais seulement 1,25 fois plus de pommes.`, r`Même celui qui est moins bon partout a un avantage comparatif : le bien où son retard est le plus faible.`] },
    { id: 'sp7', notion: 'specialisation', enonce: r`Greta peut produire 1 250 pommes ou 50 tonnes de blé ; Carlos, 1 000 pommes ou 20 tonnes. Dans quel bien Greta est-elle la plus avantagée ?`, choix: [r`le blé : elle en produit 2,5 fois plus que Carlos, contre 1,25 fois plus de pommes`, r`les pommes : elle en produit 250 de plus, alors qu'elle n'a que 30 tonnes de blé d'avance`, r`aucun : elle est meilleure dans les deux biens, donc également avantagée`], bonne: 0,
      pourquoi: [r`$50 \div 20 = 2{,}5$ et $1\,250 \div 1\,000 = 1{,}25$ : son avance relative est plus grande dans le blé. C'est son avantage comparatif.`, r`On ne compare pas des écarts dans des unités différentes (pommes et tonnes) : il faut des rapports.`, r`Être meilleur partout (avantage absolu) n'empêche pas d'être <b>plus</b> avantagé dans un bien que dans l'autre.`] },
    { id: 'sp8', notion: 'specialisation', enonce: r`En autosuffisance, Greta et Carlos produisent au total 800 pommes et 44 tonnes de blé. S'ils se spécialisent selon leur avantage comparatif, que gagnent-ils au total ?`, choix: [r`200 pommes et 6 tonnes de blé de plus`, r`1 450 pommes et 26 tonnes de blé de plus`, r`450 pommes de plus, mais 24 tonnes de blé de moins`], bonne: 0,
      pourquoi: [r`Greta fait 50 tonnes de blé, Carlos 1 000 pommes : $1\,000 - 800 = 200$ et $50 - 44 = 6$.`, r`Tu as additionné tout ce que chacun produirait dans <b>chaque</b> bien (2 250 et 70). Mais on ne peut pas consacrer 100 % de son temps aux deux.`, r`C'est la spécialisation inversée (Greta en pommes, Carlos en blé : 1 250 pommes et 20 tonnes).`],
      correction: [[r`Spécialisation selon l'avantage comparatif : Greta fait du blé, Carlos des pommes.`, r`1\,000 \text{ pommes et } 50 \text{ tonnes}`], [r`On compare à l'autosuffisance.`, r`1\,000 - 800 = 200 \qquad 50 - 44 = 6`]] },
    { id: 'sp9', notion: 'specialisation', enonce: r`Adam Smith écrit que « la division du travail est limitée par l'étendue du marché ». Qu'en déduit-on ?`, choix: [r`plus le marché est grand, plus chacun peut se spécialiser étroitement, donc plus la productivité peut augmenter`, r`plus le marché est grand, plus la concurrence empêche chacun de se spécialiser`, r`la spécialisation n'est possible qu'à l'intérieur d'une même entreprise, sans passer par un marché`], bonne: 0,
      pourquoi: [r`On ne peut se spécialiser que si l'on peut acquérir le reste : un grand marché permet des spécialités plus étroites.`, r`C'est l'inverse : le marché permet la spécialisation, il ne l'empêche pas.`, r`Greta et Carlos ne sont pas dans la même entreprise : c'est le marché qui leur permet de se spécialiser.`] },
    { id: 'sp10', notion: 'specialisation', enonce: r`Greta peut produire 1 250 pommes ou 50 tonnes de blé ; Carlos, 1 000 pommes ou 20 tonnes. Lequel de ces prix arrange les deux pour échanger du blé de Greta contre des pommes de Carlos ?`, choix: [r`30 pommes par tonne`, r`20 pommes par tonne`, r`60 pommes par tonne`], bonne: 0,
      pourquoi: [r`Une tonne de blé coûte 25 pommes à Greta et 50 à Carlos. Tout prix entre 25 et 50 arrange les deux.`, r`À 20 pommes, Greta perd : produire elle-même lui coûte seulement 25 pommes par tonne.`, r`À 60 pommes, Carlos perd : produire lui-même une tonne de blé ne lui coûte que 50 pommes.`],
      correction: [[r`Coût d'une tonne de blé pour Greta.`, r`\dfrac{1\,250}{50} = 25 \text{ pommes}`], [r`Coût d'une tonne de blé pour Carlos.`, r`\dfrac{1\,000}{20} = 50 \text{ pommes}`], [r`Le prix doit être entre les deux.`, r`25 < 30 < 50`]] },
    { id: 'sp11', notion: 'specialisation', enonce: r`Greta pourrait produire des pommes avec moins de travail que Carlos. Pourquoi a-t-elle quand même intérêt à les lui acheter, à 40 pommes la tonne de blé ?`, choix: [r`une tonne de blé lui coûte 25 pommes si elle produit ses pommes elle-même, mais lui en rapporte 40 à l'échange`, r`Carlos produit les pommes avec moins de travail qu'elle, donc à un coût plus bas`, r`elle n'y a pas intérêt : seul Carlos gagne à l'échange, puisqu'il est le moins productif des deux`], bonne: 0,
      pourquoi: [r`Son temps est mieux employé dans le blé, son avantage comparatif : chaque tonne vendue lui rapporte 15 pommes de plus.`, r`Faux : Greta a l'avantage absolu dans les deux biens. C'est le résultat « surprenant » du cours.`, r`Tous les producteurs bénéficient de la spécialisation et de l'échange, à un prix compris entre 25 et 50.`] },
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
    { id: 'cs1', notion: 'causalite', enonce: r`Lequel de ces cas est une expérience naturelle ?`, choix: [r`une frontière tracée par un traité coupe une région en deux ; un seul côté adopte un nouveau système scolaire`, r`un chercheur tire au sort 200 élèves pour suivre un nouveau programme scolaire`, r`on constate que les pays les plus riches sont aussi ceux qui ont le plus d'écoles`], bonne: 0,
      pourquoi: [r`Les deux groupes sont apparus sans que le chercheur les constitue, et ils se ressemblaient avant.`, r`Ici le chercheur assigne lui-même les participants : c'est une expérience contrôlée, pas naturelle.`, r`C'est une simple corrélation : rien n'assure que les deux groupes étaient semblables au départ.`] },
    { id: 'cs2', notion: 'causalite', enonce: r`Pour que la comparaison des deux Allemagnes isole l'effet du système économique, quelle condition est indispensable ?`, choix: [r`que les deux groupes aient été semblables avant la division (langue, culture, niveau de vie en 1936)`, r`que les deux Allemagnes aient atteint le même PIB par tête en 1989, à la fin de l'expérience`, r`que chaque Allemand ait choisi librement son système économique, en s'installant à l'Est ou à l'Ouest`], bonne: 0,
      pourquoi: [r`Deux groupes semblables en tout, sauf le facteur étudié : si leurs résultats divergent, ce facteur y est pour quelque chose.`, r`C'est le résultat qu'on mesure, pas une condition de départ. Et justement, ils divergent.`, r`Ce serait un problème : ceux qui choisissent un système peuvent différer des autres, et on ne saurait plus ce qui cause l'écart.`] },
    { id: 'cs3', notion: 'causalite', enonce: r`Sur le graphique des deux Allemagnes, le cours ajoute le Japon et l'Espagne, deux pays témoins. Que montrent-ils ?`, choix: [r`que des pays capitalistes partis plus bas que l'Est l'ont rattrapé ou dépassé, alors que l'Est n'a pas rattrapé l'Ouest`, r`que la planification centrale fait croître plus vite les pays partis de bas, comme l'Allemagne de l'Est`, r`que tous les pays capitalistes croissent au même taux, quel que soit leur point de départ`], bonne: 0,
      pourquoi: [r`Le Japon, parti vers 1 900 dollars, rattrape l'Ouest en 1989 ; l'Espagne dépasse l'Est au milieu des années 1960. Partir de bas n'explique pas le retard de l'Est.`, r`Le Japon et l'Espagne sont capitalistes ; c'est l'Est, planifié, qui ne rattrape pas.`, r`Non : la pente du Japon est bien plus forte que celle de l'Espagne.`] },
    { id: 'cs4', notion: 'causalite', enonce: r`PIB par tête en 1950 : environ 4 300 dollars à l'Ouest et 2 800 à l'Est. En 1989 : environ 18 000 et 8 500. Que s'est-il passé ?`, choix: [r`les deux ont crû, l'Ouest plus vite (environ ×4 contre ×3) : l'écart relatif s'est creusé`, r`l'Est a crû plus vite, car il partait de plus bas, mais pas assez pour rattraper`, r`l'Est a stagné pendant que l'Ouest quadruplait`], bonne: 0,
      pourquoi: [r`$18\,000 \div 4\,300 \approx 4{,}2$ et $8\,500 \div 2\,800 \approx 3$. En 1950, l'Est avait environ les deux tiers du niveau de l'Ouest ; en 1989, la moitié.`, r`Partir de plus bas ne garantit pas de croître plus vite : ici, l'Est a été multiplié par 3 seulement, contre 4 pour l'Ouest.`, r`Faux : le PIB par tête de l'Est a triplé. L'écart se creuse sans que l'Est recule.`],
      correction: [[r`Multiplication à l'Ouest.`, r`\dfrac{18\,000}{4\,300} \approx 4{,}2`], [r`Multiplication à l'Est.`, r`\dfrac{8\,500}{2\,800} \approx 3`], [r`Rapport Est/Ouest en 1950 puis en 1989.`, r`\dfrac{2\,800}{4\,300} \approx 0{,}65 \quad \dfrac{8\,500}{18\,000} \approx 0{,}47`]] },
    { id: 'cs5', notion: 'causalite', enonce: r`Un camarade conclut de l'exemple allemand que « le capitalisme garantit la croissance partout ». Quelle objection du cours est la plus solide ?`, choix: [r`une seule expérience ne fait pas une loi : la Corée du Sud, l'Argentine et le Nigéria, tous capitalistes, ont des trajectoires très différentes`, r`l'Allemagne de l'Est, planifiée, a crû plus vite que l'Ouest de 1950 à 1989, ce qui contredit directement sa conclusion`, r`les deux Allemagnes étaient trop différentes avant la guerre (langue, culture, niveau de vie) pour être comparées`], bonne: 0,
      pourquoi: [r`L'expérience dit seulement que les institutions ont eu un impact sur le niveau de vie des Allemands. Les croissances divergentes montrent que les conditions économiques et politiques comptent.`, r`Faux : l'Ouest a crû plus vite.`, r`Faux : elles partageaient langue, culture et niveau de vie en 1936. C'est ce qui fait l'intérêt de l'expérience.`] },
    { id: 'cs6', notion: 'causalite', enonce: r`Laquelle de ces situations relève des conditions <b>politiques</b>, et non économiques, du succès du capitalisme ?`, choix: [r`un gouvernement qui détourne les fonds publics au lieu de financer routes et écoles`, r`des marchés qui fonctionnent mal`, r`des entreprises mal gérées, qui n'adoptent pas les technologies les plus efficaces`], bonne: 0,
      pourquoi: [r`Le gouvernement régit les institutions et fournit infrastructure et éducation : c'est la condition politique. C'est ce qui distingue le Botswana du Nigéria.`, r`Le mauvais fonctionnement des marchés fait partie des conditions <b>économiques</b>.`, r`Des entreprises qui fonctionnent mal : c'est une condition <b>économique</b> du cours.`] },
    { id: 'cs7', notion: 'causalite', enonce: r`Quand le cours dit que « les conditions économiques peuvent ne pas être remplies », il vise :`, choix: [r`le mauvais fonctionnement des entreprises, de la propriété privée et des marchés`, r`l'absence de démocratie et d'élections libres pour choisir le gouvernement`, r`une population trop peu nombreuse pour faire vivre de grands marchés`], bonne: 0,
      pourquoi: [r`Propriété mal garantie, marchés non concurrentiels, entreprises tenues par des proches du pouvoir.`, r`La démocratie relève du système politique, pas des conditions économiques.`, r`Le cours ne cite pas la taille de la population.`] },
    { id: 'cs8', notion: 'causalite', enonce: r`Lequel de ces changements est un changement de système politique, et pas de système économique ?`, choix: [r`un pays remplace un parti unique par des élections libres, sans changer la propriété des usines`, r`un pays transfère ses usines de l'État à des propriétaires privés, sans changer de gouvernement`, r`un pays remplace la planification par des marchés, sous le même parti unique`], bonne: 0,
      pourquoi: [r`Le système politique détermine comment le gouvernement est sélectionné et comment il décide. Ici, seul cela change.`, r`La propriété des biens capitaux relève du système <b>économique</b>.`, r`Planification ou marchés : c'est la façon d'organiser l'économie, donc le système <b>économique</b>.`] },
    { id: 'cs9', notion: 'causalite', enonce: r`Quel constat du cours contredit l'idée que « capitalisme et démocratie, c'est la même chose » ?`, choix: [r`le capitalisme a aussi coexisté avec des systèmes non démocratiques`, r`dans la plupart des pays aujourd'hui, capitalisme et démocratie coexistent`, r`le capitalisme n'existe que dans les démocraties, mais toutes les démocraties ne sont pas capitalistes`], bonne: 0,
      pourquoi: [r`Si l'un existe sans l'autre, ce sont deux choses distinctes : un système économique et un système politique.`, r`C'est vrai, mais cela va plutôt dans le sens de l'idée : coexister souvent ne prouve pas qu'ils sont distincts.`, r`Faux : le cours dit que le capitalisme a coexisté avec des systèmes non démocratiques.`] },
    { id: 'cs10', notion: 'causalite', enonce: r`Le capitalisme apparaît en même temps que la charnière de la crosse de hockey. Pourquoi cela ne suffit-il pas à dire qu'il l'a causée ?`, choix: [r`d'autres changements avaient lieu à la même époque, comme les Lumières : une coïncidence dans le temps ne dit pas lequel a joué`, r`parce que la croissance soutenue a commencé bien avant le capitalisme, dès l'an 1000 en Europe et en Chine`, r`parce que le capitalisme est un système politique, qui ne peut pas agir directement sur la production`], bonne: 0,
      pourquoi: [r`C'est une corrélation. Pour une causalité, il faut écarter les autres explications, par exemple avec une expérience naturelle.`, r`Faux : il y a 1 000 ans, le monde était « plat », sans croissance soutenue.`, r`Le capitalisme est un système <b>économique</b>.`] },
    { id: 'cs11', notion: 'causalite', enonce: r`Pourquoi le cours dit-il que le succès d'une économie capitaliste dépend aussi du gouvernement ?`, choix: [r`il régit les institutions capitalistes (propriété, marchés, entreprises) et fournit des services comme l'infrastructure et l'éducation`, r`il doit fixer les prix des principaux biens et les salaires, pour éviter que les marchés ne fonctionnent mal`, r`seul un gouvernement démocratique, élu librement, permet la croissance dans une économie capitaliste`], bonne: 0,
      pourquoi: [r`Ce sont les conditions politiques du cours : le Botswana et le Nigéria diffèrent par la qualité de leurs institutions.`, r`Fixer les prix, c'est la planification centralisée, pas le capitalisme.`, r`Le capitalisme a aussi coexisté avec des systèmes non démocratiques.`] },
    { id: 'cs12', notion: 'causalite', enonce: r`PIB par tête : en 1950, environ 850 dollars en Corée du Sud et 750 au Nigéria ; en 2015, environ 25 000 et 2 000. Que peut-on conclure ?`, choix: [r`la Corée a multiplié son PIB par tête par près de 30, le Nigéria par moins de 3 : elle est désormais plus de 10 fois plus riche`, r`l'écart vient surtout de ce que la Corée partait de plus haut en 1950, avec déjà 100 dollars d'avance`, r`la Corée a crû environ 10 fois plus vite que le Nigéria chaque année, d'où l'écart de 12,5 en 2015`], bonne: 0,
      pourquoi: [r`$25\,000 \div 850 \approx 29$ et $2\,000 \div 750 \approx 2{,}7$. En 2015, $25\,000 \div 2\,000 = 12{,}5$.`, r`Les deux partaient presque du même niveau (100 dollars d'écart, à peine 13 %) : c'est la croissance qui a fait l'écart.`, r`Tu confonds un rapport de <b>niveaux</b> (12,5 en 2015) et un rapport de <b>taux</b> de croissance annuels.`],
      correction: [[r`Multiplication en Corée.`, r`\dfrac{25\,000}{850} \approx 29`], [r`Multiplication au Nigéria.`, r`\dfrac{2\,000}{750} \approx 2{,}7`], [r`Rapport des niveaux en 2015.`, r`\dfrac{25\,000}{2\,000} = 12{,}5`]] },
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
    { id: 'ec1', notion: 'economie', enonce: r`Une usine pollue une rivière dont dépendent des pêcheurs. Selon la définition du cours, pourquoi la question relève-t-elle de l'économie ?`, choix: [r`l'économie étudie comment les individus interagissent entre eux et avec leur environnement naturel pour assurer leur subsistance`, r`parce que la pollution a un prix de marché, payé par l'usine comme ses autres matières premières`, r`elle n'en relève pas : c'est de l'écologie, l'économie étudie surtout la monnaie et les marchés`], bonne: 0,
      pourquoi: [r`Les interactions entre personnes (usine, pêcheurs) et avec le milieu naturel (la rivière) sont au cœur de la définition.`, r`La pollution n'a pas de prix de marché : c'est un rejet vers la biosphère.`, r`La définition du cours inclut explicitement le milieu naturel.`] },
    { id: 'ec2', notion: 'economie', enonce: r`Une famille cultive un potager, mange ses légumes et met ses épluchures au compost. Dans le schéma du cours, ces flux relient :`, choix: [r`les ménages et la biosphère, sans passer par les entreprises`, r`les ménages et les entreprises, puisque le potager est une production`, r`les entreprises et la biosphère`], bonne: 0,
      pourquoi: [r`Les ménages prélèvent dans la biosphère (terre, eau) et y rejettent des déchets. Ils produisent aussi eux-mêmes, sans marché.`, r`Une production des ménages ne passe pas forcément par une entreprise : rien n'est vendu ici.`, r`Aucune entreprise n'intervient.`] },
    { id: 'ec3', notion: 'economie', enonce: r`Dans ce modèle, que fournit la biosphère aux entreprises et aux ménages ?`, choix: [r`la terre, les matières premières, l'énergie et l'eau`, r`la pollution et les déchets de l'activité économique`, r`la force de travail, les machines et les bâtiments`], bonne: 0,
      pourquoi: [r`Ce sont les ressources que l'économie prélève dans la nature.`, r`C'est le flux inverse : l'économie rejette pollution et déchets dans la biosphère.`, r`La force de travail vient des ménages ; machines et bâtiments sont des biens capitaux produits par les entreprises.`] },
    { id: 'ec4', notion: 'economie', enonce: r`Pourquoi le schéma du cours place-t-il les ménages et les entreprises à l'intérieur de la biosphère, et non à côté ?`, choix: [r`l'économie dépend d'une biosphère saine : ce qu'elle y rejette (pollution, déchets) peut réduire ce qu'elle pourra y prélever`, r`pour montrer que la nature est une ressource gratuite et illimitée, à la disposition des entreprises et des ménages`, r`parce que la biosphère est un troisième acteur, qui vend ses ressources aux entreprises contre un paiement`], bonne: 0,
      pourquoi: [r`L'économie fait partie de la société, qui fait partie de la biosphère : elle dépend d'un environnement physique stable.`, r`C'est la vision ancienne que le cours critique : on a longtemps traité les ressources comme gratuites et illimitées.`, r`La biosphère fournit terre, matières premières, énergie et eau, mais elle ne vend rien : ce n'est pas un marché.`] },
    { id: 'ec5', notion: 'economie', enonce: r`Sur le schéma, la flèche « parents, travail de garde » part des ménages et y revient. Elle signifie que :`, choix: [r`les ménages produisent aussi, notamment en élevant la future force de travail, sans passer par un marché`, r`ce travail est compté dans le PIB, puisqu'il produit la future force de travail`, r`les ménages ne produisent rien : cette flèche représente une consommation`], bonne: 0,
      pourquoi: [r`Une production réelle, mais non marchande.`, r`Non : ce qui n'est pas vendu échappe au PIB. C'est une des limites des mesures du revenu.`, r`Élever des enfants est une production, même si elle n'est pas vendue.`] },
    { id: 'ec6', notion: 'economie', enonce: r`Le cours représente l'économie comme :`, choix: [r`indépendante de la nature`, r`une partie de la société, elle-même partie de la biosphère`, r`un ensemble qui contient la biosphère`], bonne: 1,
      pourquoi: [r`Non : elle prélève des ressources dans la nature et y rejette des déchets.`, r`L'économie est dans la société, qui est dans la biosphère.`, r`C'est l'inverse : c'est la biosphère qui contient l'économie.`] },
    { id: 'ec7', notion: 'economie', enonce: r`Le résumé de l'unité cite deux facteurs clés : le progrès technologique et le capitalisme. Lequel de ces faits illustre le rôle du second ?`, choix: [r`la Corée du Sud et le Nigéria, au même niveau en 1950, ont divergé selon la qualité de leurs institutions`, r`la lumière produite par heure de travail a été multipliée par un demi-million`, r`les températures de l'hémisphère Nord montent au 20e siècle`], bonne: 0,
      pourquoi: [r`Le résumé : l'échec des institutions du capitalisme (propriété privée, marchés, entreprises) peut expliquer la divergence entre pays.`, r`C'est une illustration du progrès technologique.`, r`C'est une conséquence environnementale de la croissance.`] },
    { id: 'ec8', notion: 'economie', enonce: r`D'après le résumé de l'unité, à quoi sont liées l'inégalité entre régions, la crosse de hockey du PIB et ses conséquences environnementales ?`, choix: [r`au progrès technologique`, r`à l'échec des institutions du capitalisme`, r`à la croissance de la population mondiale`], bonne: 0,
      pourquoi: [r`Le résumé lie ces grandes tendances au progrès technologique.`, r`Dans le résumé, l'échec des institutions sert à expliquer la <b>divergence</b> entre pays, pas ces tendances.`, r`La population agit sur l'environnement, mais le résumé lie ces tendances au progrès technologique.`] },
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
      choix: [r`les pays ont décollé à des dates différentes : ceux qui ont décollé tôt sont devenus riches, d'où l'écart entre pays`, r`les pays les plus riches en l'an 1000 sont restés les plus riches, et l'écart entre eux s'est creusé`, r`aucun : ce graphique ne parle que de croissance, et l'inégalité se mesure à l'intérieur des pays`], bonne: 0,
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
      choix: [r`au 20e siècle, une remontée rapide jusqu'à environ +0,6 °C, après neuf siècles entre 0 et −0,6 °C`, r`vers 1800, au début de la révolution industrielle, une hausse brutale qui ne s'arrête plus`, r`au 20e siècle, une remontée qui reste dans la bande où la courbe oscillait depuis l'an 1000`], bonne: 0,
      pourquoi: [r`Neuf siècles d'oscillations sous 0, puis une montée sans précédent : la forme d'une crosse de hockey.`, r`Non : la courbe a encore des creux vers 1815 et 1840. La rupture des températures vient au 20e siècle, après celle des émissions.`, r`La fin de la courbe sort nettement de la bande de 0 à −0,6 °C : elle atteint environ +0,6 °C.`] },
    { id: 'env4', notion: 'environnement', visuel: Q.temp, enonce: r`La hausse des températures du 20e siècle coïncide avec la crosse de hockey du PIB par tête. Pour affirmer que la production en est une cause, que faut-il en plus ?`,
      choix: [r`un mécanisme : on brûle des énergies fossiles, le CO2 s'accumule dans l'atmosphère, les températures montent`, r`rien : deux courbes qui montent en même temps prouvent la causalité, surtout sur deux siècles`, r`que les deux courbes aient exactement la même forme et commencent à monter la même année`], bonne: 0,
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
      choix: [r`que la divergence des institutions économiques a eu un impact sur le niveau de vie des Allemands`, r`que le PIB par tête de l'Allemagne de l'Est a baissé de 1950 à 1989, sous la planification`, r`que le capitalisme garantit partout une croissance rapide, quelles que soient les conditions`], bonne: 0,
      pourquoi: [r`C'est la conclusion, limitée, du cours : deux Allemagnes semblables avant 1945, séparées par leur système économique, s'écartent.`, r`Faux : la courbe de l'Est monte (d'environ 2 800 à 8 500 dollars). Elle monte moins vite que celle de l'Ouest.`, r`Trop général : une seule expérience ne fait pas une loi, et les croissances divergentes montrent que le capitalisme ne réussit pas partout.`] },
    { id: 'csv5', notion: 'causalite', visuel: Q.allemagnes, enonce: r`Pourquoi le cours compare-t-il l'Allemagne de l'Ouest à l'Allemagne de l'Est, plutôt qu'à l'Espagne ?`,
      choix: [r`les deux Allemagnes étaient semblables avant la guerre (niveau de vie, langue, culture) : seul le système économique les sépare ensuite`, r`l'Espagne n'apparaît pas sur le graphique, faute de données comparables pour les années 1950 à 1989`, r`l'Allemagne de l'Est est le pays le plus pauvre du graphique, donc la meilleure comparaison pour l'Ouest`], bonne: 0,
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
      choix: [r`partie bien plus riche que la Corée, elle croît lentement et se fait dépasser à la fin des années 1980`, r`elle reste toujours plus pauvre que la Corée, qui la devance dès les années 1950`, r`son PIB par tête n'a pas changé depuis 1928, malgré la forte croissance coréenne`], bonne: 0,
      pourquoi: [r`Vers 4 400 dollars en 1928, environ 10 700 en 2015 ; la Corée la dépasse vers 1988.`, r`Jusqu'à la fin des années 1980, l'Argentine est au-dessus de la Corée.`, r`Il a plus que doublé, avec des hauts et des bas (crises vers 1990 et 2002).`] },
    { id: 'csv10', notion: 'causalite', visuel: Q.divergence, enonce: r`La courbe de l'ex-URSS monte jusqu'en 1989, puis chute dans les années 1990. Quelle lecture est correcte ?`,
      choix: [r`le niveau de vie a fortement baissé au moment de la sortie de la planification, puis est remonté dans les années 2000`, r`l'URSS n'a connu aucune croissance sous la planification, puis a décollé grâce aux marchés`, r`le taux de croissance est négatif depuis 1928, la chute des années 1990 en étant la suite`], bonne: 0,
      pourquoi: [r`D'environ 7 000 dollars en 1989 à environ 4 000 vers 1998, puis retour vers 7 700 en 2010.`, r`Faux sur les deux points : après 1989, elle chute d'abord. Et de 1928 à 1989, la courbe monte d'environ 1 350 à 7 000 dollars : une croissance régulière pendant des décennies.`, r`Seule la décennie 1990 baisse ; avant, la pente est positive.`] },
    // Spécialisation et pib : les graphiques d'illustration
    { id: 'spv1', notion: 'specialisation', visuel: Q.greta(40), enonce: r`Au prix de 40 pommes par tonne de blé, la droite pleine (avec échange) est au-dessus de la droite en pointillé (seule). Cela veut dire que :`,
      choix: [r`pour la même quantité de blé gardée, Greta obtient plus de pommes en se spécialisant dans le blé et en échangeant`, r`Greta produit elle-même davantage de pommes, car elle consacre plus de temps aux vergers`, r`Greta perd à l'échange, puisqu'elle doit céder une partie du blé qu'elle aurait pu consommer`], bonne: 0,
      pourquoi: [r`Seule, une tonne de blé lui coûte 25 pommes ; le marché lui en donne 40. La spécialisation et l'échange lui rapportent.`, r`Avec l'échange, Greta ne produit plus de pommes : elle les achète à Carlos.`, r`Elle y perdrait si la droite pleine passait sous le pointillé, c'est-à-dire pour un prix inférieur à 25 pommes la tonne.`] },
    { id: 'spv2', notion: 'specialisation', visuel: Q.greta(20), enonce: r`Au prix de 20 pommes par tonne, la droite pleine passe sous la droite en pointillé. Que faut-il en conclure ?`,
      choix: [r`à ce prix, Greta a intérêt à produire ses pommes elle-même, car une tonne de blé ne lui coûte seule que 25 pommes`, r`Greta gagne quand même à l'échange, puisqu'elle a l'avantage absolu dans les deux biens`, r`Carlos perd à l'échange, car à ce prix il doit céder trop de pommes pour chaque tonne de blé`], bonne: 0,
      pourquoi: [r`Le prix (20) est inférieur à son coût d'opportunité (25 pommes par tonne) : l'échange lui donne moins de pommes que sa propre production.`, r`L'avantage absolu ne compte pas ici : sous le pointillé, elle obtient moins de pommes qu'en produisant tout elle-même.`, r`Au contraire, Carlos paie le blé 20 pommes la tonne alors qu'il lui en coûterait 50 seul. C'est Greta qui y perd.`] },
    { id: 'pbv1', notion: 'pib', visuel: Q.parTete, enonce: r`Sur ce graphique, le PIB total est fixé à 1 000 milliards. La population passe de 25 à 40 millions. De quel pourcentage le PIB par tête baisse-t-il ?`, choix: ['37,5 %', '60 %', '15 %'], bonne: 0,
      pourquoi: [r`Il passe de $1\,000 \div 25 = 40$ milliers à $1\,000 \div 40 = 25$ milliers. Baisse : $15 \div 40 = 37{,}5\,\%$.`, r`60 % est la hausse de la population ($15 \div 25$). Le PIB par tête ne baisse pas du même pourcentage, car on divise par la population.`, r`15 est la baisse en milliers de dollars (de 40 000 à 25 000). Un pourcentage se calcule en divisant par la valeur initiale.`],
      correction: [[r`PIB par tête au départ.`, r`\dfrac{1\,000 \text{ milliards}}{25 \text{ millions}} = 40\,000`], [r`PIB par tête à l'arrivée.`, r`\dfrac{1\,000 \text{ milliards}}{40 \text{ millions}} = 25\,000`], [r`Taux de variation.`, r`\dfrac{25\,000 - 40\,000}{40\,000} = -37{,}5\,\%`]] },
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
