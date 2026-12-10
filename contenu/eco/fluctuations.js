// Séances 7 et 8 : fluctuations économiques (unité 13 du manuel CORE, hors figure 13.12).
// Sources : diapositives « Unité 13 » et manuel CORE, L'Économie, unité 13. Notations du cours conservées.
import { fr, nb, serie, annuelle } from '../../outils.js';
const r = String.raw;
// Schéma (pas des données réelles) : une production qui ondule autour de son niveau normal.
const normal = x => 100 + 2.5 * x;
// Figure 13.10 du manuel, avec une échelle arbitraire et sans intérêts : la consommation vaut la moyenne des revenus à partir du premier emploi.
const revenuVie = x => (x < 6 ? 20 : x < 10 ? 90 : 30);
const consoVie = x => (x < 2 ? 20 : 50);

/* ---------- Graphiques de données du cours ----------
   Valeurs arrondies relevées à l'œil sur les figures des diapositives (CORE L'Économie, unité 13) :
   l'allure, les dates et les grands épisodes sont sûrs, chaque valeur annuelle l'est à un point près environ. */
const an = x => String(Math.floor(x + 1e-9));
const val = (v, u = ' %') => (v < -.004 ? '−' : '') + nb(Math.abs(v), 1) + u;
const legende = v => `<small>${v.titre}. ${v.source}.</small>`;
// Une figure datée : un point à glisser (pas d'un an) affiche les valeurs de toutes les séries, titre et source en dessous.
const doc = (titre, source, x, y, series, { point, axes = ['', 'en %'], ...plus } = {}) => ({
  type: 'courbe', titre, source, x, y, etiX: an, axes, courbes: series, point: { x: x[1], pas: 1, ...point },
  lecture: ({ x: t }) => `${an(t)} : ${series.map(s => `${s.nom} ${val(s.f(t), s.unite)}`).join(', ')}${legende({ titre, source })}`,
  ...plus,
});
// La même figure sans point ni valeur affichée : pour une question où l'on doit lire soi-même.
const muet = (v, plus = {}) => ({ ...v, point: undefined, params: undefined, lecture: () => legende(v), ...plus });
// Diagramme en barres tracé avec le visuel « courbe » : catégorie i au rang i (1, 2, 3...), série k décalée dans la catégorie.
const creneau = (vals, k, n) => x => { const i = Math.round(x) - 1, g = x - i - .65, l = .7 / n; return i >= 0 && i < vals.length && g >= k * l + .02 && g <= (k + 1) * l - .02 ? vals[i] : 0; };
const categories = noms => x => (Math.abs(x - Math.round(x)) < 1e-6 && noms[Math.round(x) - 1]) || '';

// Croissance du PIB et taux de chômage au Royaume-Uni, 1875-2014 (figure 13.3, diapositive 6).
const CROISS_RU = annuelle(1875, [.8, .6, .5, .8, -2.2, 7.9, 2, 1.7, 3.2, -.9, -.9, .8, 4, 3.2, 3.2, .9, 2.2, -2.1, -.7, 5, 3.2, 4.4, .9, 4.7, 3.7,
  -.7, 2.4, 1.4, -1, 1, 3, 2.6, 1.9, -3.8, 2.7, 2.7, 3.3, 1.4, 4.3, 2.3, 6.3, 1.9, .7, 2.1, -10, -7.8, -10.1, 6.2, 3.1, 4.9, 3.8, -3.3, 8.1, .8, 2.9,
  -1.1, -5, .4, 3.4, 6.2, 3.7, 4.9, 3.5, .7, 4.5, 11.3, 9.2, 2, 1.8, -4.8, -5.3, -3, -1.2, 3.6, 3.5, 3.4, 3.7, 2.1, 5.7, 4.2, 3.8, 2, 1.9, .9, 3.6,
  6.5, 2.9, 1.2, 1.6, 5.7, 2.6, 1.4, 2.2, 5.8, 2.2, 2.5, 3.8, 4, 6.8, -2.3, -1.5, 3.1, 2.7, 3.5, 3.3, -2.1, -.9, 2.1, 4, 1.9, 3.7, 2.9, 5.5, 5.8, 2.4,
  .8, -.7, .7, 2.7, 3.7, 2.2, 2.4, 2.3, 3.6, 3.3, 3.8, 2.4, 2.2, 4.4, 2.2, 3.1, 3.1, 2.4, 0, -4.6, 2, 1.6, .7, 1.6, 2.9]);
const CHOMAGE_RU = annuelle(1875, [2.1, 3.2, 4.1, 5.8, 10.1, 4.9, 3.3, 2.2, 2.5, 7.8, 8.7, 9.6, 8, 5.4, 2, 2, 3.3, 6, 7.1, 6.6, 5.5, 3.1, 3.1, 2.6, 1.9,
  2.3, 3, 3.7, 4.4, 5.7, 4.8, 3.4, 3.5, 7.4, 7.2, 4.4, 2.8, 3.1, 1.9, 3, .9, .3, .5, .6, 2.9, 1.9, 11, 9.7, 8, 7.1, 7.7, 8.6, 6.7, 7.4, 7.2,
  11.3, 14.8, 15.3, 14, 11.8, 10.8, 9.3, 7.7, 9.1, 6.3, 2.9, 1, .5, .3, .3, .4, 1.7, 1.3, 1.3, 1.1, 1.4, 1.1, 1.5, 1.5, 1.3, 1, 1, 1.4, 1.8, 1.9,
  1.6, 1.4, 1.9, 2.2, 1.6, 1.4, 1.4, 2.2, 2.3, 2.3, 2.5, 3, 3.3, 2.3, 2.3, 3.9, 5, 5.3, 5.2, 4.9, 6.2, 9.3, 10.9, 11.5, 11.5, 11.8, 11.8, 10.5, 8.6, 7.2,
  7.1, 9, 9.9, 10.4, 9.6, 8.6, 8, 6.9, 6.3, 5.9, 5.4, 5.1, 5.2, 5, 4.8, 4.8, 5.4, 5.3, 5.7, 7.6, 7.9, 8, 8, 7.6, 6.2]);
// Inflation (IPC) au Royaume-Uni, 1875-2014 (figure 13.20c, diapositive 30) : principaux pics et creux seulement, droites entre eux.
const INFL_RU = serie([[1875, -.8], [1880, -3.9], [1881, 2.7], [1886, -3], [1890, 1.4], [1895, -2.3], [1901, 4.8], [1905, .1], [1913, 3.5], [1915, 3.6],
  [1916, 13.3], [1917, 18.9], [1918, 26.7], [1919, 23.3], [1920, 11.2], [1921, 16.7], [1922, -8.8], [1923, -13.9], [1924, -6.4], [1925, -.1], [1929, .3],
  [1931, -3.7], [1934, .3], [1938, 4], [1940, 3.6], [1941, 18.1], [1942, 11.8], [1944, 4.3], [1945, 3.5], [1948, 8.2], [1950, 3.6], [1953, 11.7], [1954, 3.8],
  [1957, 5.9], [1960, 1.2], [1963, 4.9], [1965, 2.8], [1967, 5], [1968, 3], [1970, 6.8], [1971, 10.3], [1972, 8.1], [1973, 10.3], [1975, 24.2], [1976, 16.9],
  [1977, 16.2], [1978, 8.5], [1979, 13.9], [1980, 16.4], [1983, 5.8], [1986, 4], [1988, 4.7], [1990, 8.3], [1993, 3.4], [1995, 3.2], [2000, 1.4], [2004, 2],
  [2008, 3.5], [2009, 2.9], [2011, 5.1], [2014, 2.7]]);
// Inflation des pays riches de l'OCDE, 1961-2014 (diapositive 31).
const INFL_OCDE = annuelle(1961, [2, 4.2, 2.8, 3.5, 4.3, 4, 3.4, 4, 3.5, 5.5, 6, 6.3, 8, 13.8, 11.5, 9.8, 9.5, 8, 9.5, 12.5, 11, 8.5, 6.5, 6.5, 5.5,
  4, 4, 4.7, 5.5, 6, 5, 3.5, 3.5, 2.5, 2.5, 2.2, 2, 1.7, 1.7, 3, 2.8, 2.2, 2, 2.2, 2.3, 2.3, 2.2, 4, .5, 2, 3.2, 2.3, 1.5, .6]);
// Inde, 1961-2014 : croissance du PIB et de la production agricole (figure 13.9b, diapositive 15).
const PIB_INDE = annuelle(1961, [3.8, 2.9, 6, 7.4, -2.6, 0, 7.7, 3.3, 6.5, 5, 1.5, -.6, 3.2, 1.2, 9, 1.6, 7.1, 5.6, -5.2, 6.7, 6, 3.5, 7.2, 3.8, 5.2,
  4.7, 3.9, 9.5, 6, 5.5, 1, 5.4, 4.7, 6.7, 7.5, 7.5, 4, 6.2, 8.7, 3.9, 4.8, 3.8, 7.8, 7.9, 9.2, 9.2, 9.6, 3.9, 8.4, 10.2, 6.5, 5, 6.9, 7.4]);
const AGRI_INDE = annuelle(1961, [1, -2, 2.3, 9.2, -11, -1, 14.8, -.2, 6.3, 7, -2, -5, 7, -1.5, 12.8, -5.8, 9.8, 5.5, -12.7, 12.8, 5.5, -.3, 10, 1.5, .4,
  -.3, -1.6, 15.5, 1.2, 4, -2, 6.6, 3.3, 4.7, -.6, 9.8, -2.5, 6.3, 2.6, 0, 5.9, -6.6, 9, .2, 5.1, 4.1, 5.8, .1, .8, 8.5, 5.3, 1.2, 3.7, 1.2]);
// Zone euro, 1996-2012 : croissance de la demande hors investissement (C + G + X − M), de l'investissement, et indice de confiance des industries (figure 13.18).
const DEMANDE_EURO = annuelle(1996, [1.6, 2.8, 2.2, 2.3, 4, 2.6, 1.7, .6, 2.5, 1.5, 2.9, 2.7, .9, -2.6, 2.8, 1.8, 0]);
const INVEST_EURO = annuelle(1996, [2, 3.1, 6.8, 6.9, 5.4, .7, -1.8, 1.1, 2.5, 3.6, 6.3, 5.8, -1.6, -14.6, -.6, 1.6, -4.6]);
const CONFIANCE_EURO = annuelle(1996, [-14.6, -3, 0, -6, 5.5, -7.8, -10, -9.4, -3.2, -5.8, 3.6, 6.2, -8.2, -28.6, -4.4, .6, -11.6]);
// États-Unis, 1956-2011 : croissance du PIB et de l'investissement brut (figure 13.19a, diapositive 27 ; la consommation n'est pas retracée).
const PIB_US = annuelle(1956, [1.7, 1.7, -.9, 6.5, 2.2, 2.2, 5.7, 3.9, 5.5, 6.1, 6.2, 2.4, 4.4, 3, -.1, 3.2, 4.9, 5.2, -.9, -.6, 5, 4.2, 5.1, 2.3, -.6,
  2.2, -2.3, 4.2, 6.9, 3.8, 3.2, 3.1, 3.8, 3.3, 1.7, -.4, 3.2, 2.4, 3.6, 2.4, 3.4, 4.1, 4.1, 4.5, 3.9, .6, 1.4, 2.4, 3.4, 3.1, 2.5, 1.6, -.5, -3.1, 2.2, 1.4]);
const INVEST_US = annuelle(1956, [0, -.7, -3.3, 12.3, -.6, 1.7, 7.3, 5, 7.1, 7.5, 6.2, -.4, 4.2, 2.7, -3.5, 2, 7.9, 7.7, -4.8, -8.5, 7.7, 10.6, 11, 5.2, -5.4,
  1.1, -6.4, 6.5, 15.7, 6.2, 2.3, 1.1, 2.1, 2.7, -.3, -5.4, 4.5, 5.5, 7, 5.3, 7.4, 7, 8.5, 7.9, 5.9, -.9, -2.1, 3.6, 5.5, 5.3, 2.5, -.9, -5.2, -13.3, 2.2, 3.1]);
// Loi d'Okun (figure 13.5) : droites estimées, R² et point de 2009 relevé sur la figure [pays, période, pente, ordonnée, R², [croissance, Δu] en 2009].
const OKUN = [['États-Unis', '1961-2019', -.3671, 1.0827, .6, [-2.5, 3.5]], ['Espagne', '1961-2019', -.3147, 1.2821, .27, [-3.8, 6.6]],
  ['Allemagne', '1971-2019', -.1869, .4188, .2, [-5.7, .2]], ['Japon', '1961-2019', -.02, .0845, .07, [-5.4, 1.1]],
  ['Brésil', '1990-2013', -.1192, .4225, .23, [-.1, 1.2]], ['Malaisie', '1990-2013', -.0511, .3176, .47, [-1.5, .4]]];
// Parts dans le PIB en 2013 (figure 13.7) et contributions à la croissance américaine de 2009 (figure 13.8, signes corrigés).
const PARTS = { noms: ['C', 'G', 'I', 'stocks', 'X', 'M'], us: [68.4, 15.1, 19.1, .4, 13.6, 16.6], euro: [55.9, 21.1, 19.5, 0, 43.9, 40.5], chine: [37.3, 14.1, 47.3, 2, 26.2, 23.8] };
const CONTRIB = { noms: ['PIB', 'C', 'I', 'G', 'X − M'], v: [-2.8, -1.06, -3.52, .64, 1.14] };

const SRC_RU = "D'après CORE L'Économie, figure 13.3 (diapositive 6) ; données : Thomas et Dimsdale (2017), « A Millennium of UK Data », Banque d'Angleterre";
const V = {
  croissRU: doc('Croissance du PIB réel au Royaume-Uni, 1875-2014 (en % par an)', SRC_RU, [1875, 2014], [-12, 12],
    [{ f: CROISS_RU, nom: 'croissance du PIB', nomEn: .62 }], { point: { x: 2009 } }),
  chomRU: doc('Taux de chômage au Royaume-Uni, 1875-2014 (en % de la population active)', SRC_RU, [1875, 2014], [0, 16],
    [{ f: CHOMAGE_RU, nom: 'taux de chômage', nomEn: .4 }], { point: { x: 1932 } }),
  inflRU: doc("Inflation au Royaume-Uni, 1875-2014 (hausse de l'IPC sur un an, en %)", "D'après CORE L'Économie, figure 13.20c (diapositive 30) ; données : Thomas et Dimsdale (2017), Banque d'Angleterre. Tracé simplifié : seuls les principaux pics et creux sont relevés", [1875, 2014], [-15, 30],
    [{ f: INFL_RU, nom: 'inflation', nomEn: .7 }], { point: { x: 1975 } }),
  inflMonde: doc("Inflation dans les pays riches de l'OCDE, 1961-2014 (hausse de l'IPC sur un an, en %)", "D'après CORE L'Économie, unité 13 (diapositive 31) ; données : Banque mondiale. Les points blancs sont les pics des autres régions", [1961, 2014], [-2, 30],
    [{ f: INFL_OCDE, nom: 'pays riches (OCDE)', nomEn: .5 }], { point: { x: 1974 },
      reperes: [{ x: 1974, y: 23.3, nom: 'Amérique latine, Asie du Sud 1974', dessus: true }, { x: 1990, y: 21.3, nom: 'Amérique latine 1990' }, { x: 1994, y: 28.7, nom: 'Afrique subsaharienne 1994' }] }),
  inde: doc("Inde, 1961-2014 : croissance du PIB et de l'agriculture (en % par an)", "D'après CORE L'Économie, figure 13.9b (diapositive 15) ; données : Banque mondiale", [1961, 2014], [-15, 20],
    [{ f: AGRI_INDE, nom: 'agriculture', nomEn: .5 }, { f: PIB_INDE, nom: 'PIB', nomEn: .97, pointille: true }], { point: { x: 1979 } }),
  confiance: doc('Zone euro, 1996-2012 : investissement, demande et confiance des industries', "D'après CORE L'Économie, figure 13.18 (diapositive 26) ; données : Eurostat et FRED. Croissances en %, indice de confiance en points (même échelle ici, deux axes dans le cours)", [1996, 2012], [-30, 10],
    [{ f: INVEST_EURO, nom: 'investissement', nomEn: .64, unite: ' %' }, { f: DEMANDE_EURO, nom: 'demande C + G + X − M', nomEn: .38, unite: ' %' }, { f: CONFIANCE_EURO, nom: 'confiance', nomEn: .15, pointille: true, nomDessous: true, unite: ' points' }],
    { point: { x: 2009 }, axes: ['', '% ou points'] }),
  volat: doc("États-Unis, 1956-2011 : croissance du PIB et de l'investissement (en % par an)", "D'après CORE L'Économie, figure 13.19a (diapositive 27) ; données : FRED. La consommation, proche du PIB, n'est pas retracée", [1956, 2011], [-15, 20],
    [{ f: INVEST_US, nom: 'investissement', nomEn: .5 }, { f: PIB_US, nom: 'PIB', nomEn: .97, pointille: true }], { point: { x: 2009 } }),
  contrib: { type: 'courbe', titre: 'Contributions à la croissance du PIB réel des États-Unis en 2009 (en points)', source: "D'après CORE L'Économie, figure 13.8 (diapositive 13), signes de G et X − M rectifiés ; données : FRED",
    x: [.5, 5.5], y: [-4, 2], axes: ['', 'points de %'], etiX: categories(CONTRIB.noms), aire: true,
    courbes: [{ f: creneau(CONTRIB.v, 0, 1) }], point: { x: 3, pas: 1, min: 1, max: 5 },
    lecture: ({ x }) => { const k = Math.round(x) - 1; const v = CONTRIB.v[k], t = (v < 0 ? '−' : '+') + nb(Math.abs(v), 2); return `${k ? `Contribution de ${CONTRIB.noms[k]} : ${t} point${Math.abs(v) >= 2 ? 's' : ''}` : `Variation du PIB : ${t} %`}${legende(V.contrib)}`; } },
  parts: { type: 'courbe', titre: 'Parts des composantes dans le PIB en 2013 (en % du PIB)', source: "D'après CORE L'Économie, figure 13.7 (diapositive 12) ; données : OCDE et Banque mondiale. Barre bleue : États-Unis ; blanche : zone euro ; pointillée : Chine",
    x: [.5, 6.5], y: [0, 70], axes: ['', '% du PIB'], etiX: categories(PARTS.noms), aire: true,
    courbes: [{ f: creneau(PARTS.us, 0, 3) }, { f: creneau(PARTS.euro, 1, 3) }, { f: creneau(PARTS.chine, 2, 3), pointille: true }],
    lecture: () => `En % du PIB, États-Unis / zone euro / Chine<small>${PARTS.noms.map((n, i) => `${n} : ${nb(PARTS.us[i])} / ${nb(PARTS.euro[i])} / ${nb(PARTS.chine[i])}`).join(' · ')}. ${V.parts.titre}. ${V.parts.source}.</small>` },
  okun: {
    type: 'courbe', titre: "La loi d'Okun dans six économies", source: "D'après CORE L'Économie, figure 13.5 (diapositive 7) ; données : OCDE et Banque mondiale. Point blanc : l'année 2009, relevée sur la figure ; pointillé : la droite des États-Unis, pour comparer",
    x: [-7, 8], y: [-3, 7], axes: ['croissance du PIB réel (%)', 'variation du chômage (points)'],
    courbes: [{ f: (x, p) => OKUN[p.k - 1][3] + OKUN[p.k - 1][2] * x, nom: 'droite estimée', nomEn: .95 }, { f: x => 1.0827 - .3671 * x, pointille: true }],
    params: [{ id: 'k', nom: 'pays : 1 États-Unis, 2 Espagne, 3 Allemagne, 4 Japon, 5 Brésil, 6 Malaisie', min: 1, max: 6, pas: 1, val: 1 }],
    reperes: p => { const [g, du] = OKUN[p.k - 1][5]; return [{ x: g, y: du, nom: '2009', dessus: true }]; },
    lecture: ({ p }) => {
      const [nom, per, b, a, r2, [g, du]] = OKUN[p.k - 1], prevu = a + b * g;
      return r`${nom} (${per}) : $\Delta u = ${fr(a, 4)} ${b < 0 ? '-' : '+'} ${fr(Math.abs(b), 4)} \times g$, $R^2 = ${fr(r2)}$<small>2009 : croissance de ${val(g)}, la droite prévoit ${val(prevu, Math.abs(prevu) >= 2 ? ' points' : ' point')} de chômage en plus, la variation réelle est de ${val(du, Math.abs(du) >= 2 ? ' points' : ' point')}. ${V.okun.titre}. ${V.okun.source}.</small>`;
    } },
};
// Graphiques propres aux questions : aucune valeur affichée, seulement le titre et la source.
const muetSpec = v => ({ ...v, lecture: () => legende(v) });
const SRC_OKUN = "D'après CORE L'Économie, figure 13.5 (diapositive 7) ; données : OCDE et Banque mondiale";
const droiteOkun = (k, plus = {}) => ({ f: x => OKUN[k][3] + OKUN[k][2] * x, nom: OKUN[k][0], ...plus });
const graphOkun = (titre, courbes, plus = {}) => muetSpec({ type: 'courbe', titre, source: SRC_OKUN, x: [-7, 8], y: [-3, 7], axes: ['croissance du PIB réel (%)', 'variation du chômage (points)'], courbes, ...plus });
const VIE = muetSpec({ type: 'courbe', titre: 'Revenu et consommation au cours de la vie (échelle arbitraire)', source: "D'après CORE L'Économie, figure 13.10 (diapositive 19)", x: [0, 12], y: [0, 100], axes: ['temps', 'revenu, consommation'],
  courbes: [{ f: revenuVie, nom: 'revenu', nomEn: .8 }, { f: consoVie, nom: 'consommation', pointille: true, nomEn: .45 }],
  reperes: [{ x: 2, y: 20, nom: 'commence à travailler' }, { x: 6, y: 90, nom: 'promotion', dessus: true }, { x: 10, y: 30, nom: 'retraite' }] });
const MENAGES = muetSpec({ type: 'courbe', titre: "Annonce d'une hausse future du revenu : deux ménages (échelle arbitraire)", source: "D'après CORE L'Économie, figure 13.11 (diapositive 21)", x: [0, 12], y: [80, 170], axes: ['temps', 'revenu, consommation'],
  courbes: [{ f: x => (x < 4 ? 100 : 150), nom: 'revenu', nomEn: .97 }, { f: x => (x < 2 ? 100 : 140), nom: 'ménage A', nomEn: .55, nomDessous: true }, { f: x => (x < 4 ? 100 : 150), nom: 'ménage B', pointille: true, nomEn: .7 }],
  reperes: [{ x: 2, y: 100, nom: 'annonce' }] });
const VOLONTE = muetSpec({ type: 'courbe', titre: "Annonce d'une baisse future du revenu (échelle arbitraire)", source: "D'après CORE L'Économie, figure 13.13 (diapositive 22)", x: [0, 12], y: [80, 170], axes: ['temps', 'revenu, consommation'],
  courbes: [{ f: x => (x < 4 ? 150 : 100), nom: 'revenu', nomEn: .97, nomDessous: true }, { f: x => (x < 4 ? 150 : 100), nom: 'consommation', pointille: true, nomEn: .3 }],
  reperes: [{ x: 2, y: 150, nom: 'annonce de la baisse', dessus: true }, { x: 4, y: 100, nom: 'baisse du revenu' }] });

const signe = (v, d = 2) => (v > 0 ? '+' : '') + fr(v, d);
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
            <p><b>Lire le graphique.</b> Il mesure un <b>taux de croissance</b> (la variation du PIB réel d'une année sur l'autre), pas un niveau. Au-dessus de 0, la production augmente ; sous 0, elle baisse : c'est une récession.</p>
            <ul><li>des années de croissance négative fréquentes : 24 entre 1875 et 2014, soit près de deux par décennie ;</li>
            <li>de rares épisodes beaucoup plus violents : la fin de la Première Guerre mondiale (près de −10 % en 1919 et 1921), la Grande Dépression (−5 % en 1931), la fin de la Seconde (−5 % en 1944-1945) ;</li>
            <li>après 1950, des fluctuations plus calmes, jusqu'à la crise financière mondiale : −4,6 % en 2009.</li></ul>
            <p class="note">On regarde ici le PIB <b>total</b>, pas le PIB par habitant : ce qui nous intéresse est la taille de l'économie et son évolution d'une année sur l'autre. Fais glisser le point pour lire une année.</p>`,
          visuel: V.croissRU },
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
        { titre: 'Lire le chômage britannique depuis 1875',
          texte: r`<p>Ce graphique accompagne celui de la croissance sur la diapositive 6. Il mesure un <b>niveau</b> : la part de la population active sans emploi, en %.</p>
            <ul><li><b>Les pics suivent les récessions.</b> 1921 (11 %) après l'effondrement de 1919-1921, 1932 (15 %, le record) avec la Grande Dépression, 1982-1986 (près de 12 %) après les récessions de 1974-1975 et 1980-1981, 2009-2012 (8 %) après la crise financière.</li>
            <li><b>Les creux suivent les booms.</b> Pendant les deux guerres mondiales, la production tourne à plein et le chômage tombe sous 1 %. De 1945 au début des années 1970, il reste autour de 1 à 2 %.</li>
            <li><b>Le chômage réagit avec retard.</b> Il reste haut, voire continue de monter, un ou deux ans après la reprise de la croissance (1983-1986, 1992-1993). Le cours le note pour le cycle du début des années 1990.</li></ul>
            <p class="note">Mets les deux graphiques côte à côte : quand la croissance plonge sous 0, le chômage grimpe. C'est la loi d'Okun, la notion suivante.</p>`,
          visuel: V.chomRU },
        { titre: 'Deux confusions à éviter',
          texte: r`<div class="piege"><b>Piège.</b> Ne confonds pas le <b>niveau</b> de la production et son <b>taux de croissance</b>. Si la croissance passe de 3 % à 1 %, la production continue d'augmenter, seulement moins vite. La production ne baisse que si le taux de croissance devient <b>négatif</b>.</div>
            <div class="piege"><b>Piège.</b> Avec la définition alternative, une économie peut être en récession <b>alors qu'elle croît</b> : il suffit que sa production soit encore sous son niveau normal.</div>
            <p class="note">Dans le cycle du début des années 1990 au Royaume-Uni, le chômage a continué de monter un moment alors que la croissance repartait déjà.</p>` },
        { titre: 'À toi',
          question: { enonce: r`Le PIB réel d'un pays vaut 100, tombe à 96, puis remonte à 98 l'année suivante. Son niveau normal est estimé à 101. L'année où il remonte à 98, le pays est-il en récession ?`, choix: [r`non selon le NBER, oui selon la définition alternative`, r`oui selon le NBER, non selon la définition alternative`, r`non selon les deux définitions, puisque la production augmente`], bonne: 0,
            pourquoi: [r`NBER : la récession se termine quand l'économie recommence à croître. Définition alternative : elle dure tant que la production (98) est sous son niveau normal (101).`,
              r`Tu as inversé les deux définitions.`,
              r`La définition alternative ne regarde pas le sens de variation, mais l'écart au niveau normal : 98 reste sous 101.`] } },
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
            [r`Sur la figure 13.5, le point 2009 est placé vers −2,5 % de croissance et +3,5 points de chômage : les données ne viennent pas de la même source que le −2,8 % du tableau 13.8. La conclusion ne change pas.`, ''],
          ] },
        { titre: 'Six pays, six coefficients',
          texte: r`<p>Le coefficient n'est pas le même partout. Clique sur chaque pays de la figure du cours.</p>
            <p>Le $R^2$ (entre 0 et 1) dit si les points sont proches de la droite : 1 pour un ajustement parfait, 0 s'il n'y a aucune relation visible.</p>
            <p>L'Allemagne en 2009 est le contre-exemple célèbre : le PIB chute de 5,7 %, la loi prédit $0{,}42 + (-0{,}19) \times (-5{,}7) \approx 1{,}50$ point de chômage en plus, et pourtant le chômage n'a presque pas bougé. Les heures de travail ont été réduites au lieu de licencier.</p>
            <p><b>Lire le graphique.</b> Change de pays avec le curseur. Trois choses à regarder :</p>
            <ul><li><b>la pente</b> : plus la droite plonge, plus le chômage réagit à la croissance (États-Unis, Espagne) ; presque plate, il réagit à peine (Japon) ;</li>
            <li><b>le point 2009</b> : au-dessus de la droite, le chômage a monté plus que prévu (Espagne : +6,6 points) ; en dessous, moins que prévu (Allemagne) ;</li>
            <li><b>le $R^2$</b>, affiché sous le graphique : il dit si les années du pays sont serrées autour de la droite.</li></ul>`,
          visuel: V.okun },
        { titre: 'Les pièges de la loi',
          texte: r`<div class="piege"><b>Piège.</b> <b>Point de pourcentage</b> n'est pas <b>pourcentage</b>. Un taux de chômage qui passe de 5 % à 7 % augmente de 2 points de pourcentage (et non de 2 %).</div>
            <div class="piege"><b>Piège.</b> Croissance nulle ne veut pas dire chômage stable. Aux États-Unis l'ordonnée à l'origine vaut 1,08 : avec une croissance de 0 %, la droite prédit un chômage qui <b>monte</b> d'environ 1,08 point.</div>
            <div class="piege"><b>Piège.</b> Le coefficient est une <b>moyenne</b> tirée du passé, pas une certitude. On ne peut pas être sûr que 1 % de PIB en plus l'an prochain fera baisser le chômage de 0,37 point.</div>
            <p class="note">Corrélation ne veut pas dire causalité : deux séries peuvent bouger ensemble parce qu'un troisième facteur agit sur les deux.</p>` },
        { titre: 'À toi',
          question: { enonce: r`Pourquoi la droite d'Okun descend-elle ?`, choix: [r`plus la croissance est forte, plus le chômage baisse : la corrélation est négative`, r`plus la croissance est forte, plus le chômage monte : la corrélation est positive`, r`le chômage baisse avec le temps, quelle que soit la croissance du PIB`], bonne: 0,
            pourquoi: [r`C'est la loi d'Okun : le taux de croissance du PIB est négativement corrélé avec les changements du taux de chômage.`,
              r`Tu as inversé le sens de la relation : une droite qui descend traduit une corrélation négative.`,
              r`L'axe horizontal est la croissance du PIB, pas le temps : la droite relie la variation du chômage à la croissance.`] } },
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
        { recto: r`Que signifie un coefficient d'Okun très éloigné de 0 ?`, verso: r`Que le chômage réagit fortement à la croissance : la droite est très pentue, une baisse du PIB s'accompagne d'une nette hausse du chômage.` },
        { recto: r`Formule de la loi d'Okun ?`, verso: r`$\Delta u_t = \alpha + \beta \times (\text{croissance du PIB}_t)$` },
        { recto: r`Que s'est-il passé en Allemagne en 2009 ?`, verso: r`Le PIB a fortement chuté, mais le chômage n'a presque pas bougé : on a réduit les heures de travail au lieu de licencier. Le point de 2009 est sous la droite d'Okun.` },
        { recto: r`À quoi sert le $R^2$ ?`, verso: r`À dire si les données sont proches de la droite : 1 = ajustement parfait, 0 = aucune relation. Ce n'est pas la pente (le coefficient).` },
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
          question: { enonce: r`Un boulanger achète de la farine, verse des salaires à ses employés et vend son pain. Que représente sa valeur ajoutée ?`, choix: [r`la valeur du pain moins celle de la farine : elle paie salaires et profit`, r`la valeur du pain vendu : c'est tout ce que le boulanger a produit`, r`la valeur du pain moins la farine et les salaires : c'est son profit`], bonne: 0,
            pourquoi: [r`Valeur ajoutée = valeur de la production moins biens intermédiaires (la farine). Elle est égale aux salaires plus le profit avant impôt.`,
              r`C'est la valeur de sa production. La valeur ajoutée retire les biens intermédiaires (la farine).`,
              r`Tu as aussi retiré les salaires. Or la valeur ajoutée est égale aux salaires <b>plus</b> les profits.`] } },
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
        { recto: r`Coton, tissu, chemise : que compte-t-on dans le PIB ?`, verso: r`La valeur des chemises vendues aux consommateurs, égale à la somme des valeurs ajoutées des trois industries. Additionner les trois ventes serait un double comptage.` },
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
            <p><b>Lire le graphique.</b> Dans chaque groupe, trois barres : États-Unis (bleu), zone euro (blanc), Chine (pointillé). Les chiffres exacts sont sous le graphique.</p>
            <ul><li>X et M sont énormes dans la zone euro (43,9 % et 40,5 %) : les pays européens commercent beaucoup entre eux. Mais l'écart $X - M$ ne fait que 3,4 % du PIB. Ce qui compte pour le PIB, c'est la <b>différence</b>, pas la taille des barres.</li>
            <li>Les États-Unis ont $M > X$ : un déficit commercial.</li></ul>
            <p class="note">Vérifie avec les États-Unis : $68{,}4 + 15{,}1 + 19{,}1 + 0{,}4 + 13{,}6 - 16{,}6 = 100$.</p>`,
          visuel: V.parts },
        { titre: 'Qui fait bouger le PIB ?',
          texte: r`<p class="idee">Peser lourd dans le PIB ne veut pas dire le faire bouger. La contribution d'une composante dépend de sa <b>part</b> et de sa <b>variation</b>.</p>
            <div class="regle">variation en % du PIB = somme, pour chaque composante, de (variation en % de la composante × part de la composante dans le PIB)</div>
            <p>Avec des chiffres ronds : l'investissement pèse 20 % du PIB et chute de 10 %. Sa contribution est $-10 \times 0{,}20 = -2$ points de croissance.</p>
            <p class="note">Le graphique : la première barre est la variation du PIB, les quatre autres sont les contributions, qui s'additionnent pour la donner. Une barre sous 0 a tiré le PIB vers le bas. Fais glisser le point d'une barre à l'autre.</p>`,
          visuel: V.contrib,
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
        { recto: r`Quelle est la plus grande composante du PIB dans la plupart des pays ?`, verso: r`La consommation privée, dans la plupart des pays. Exception citée par le cours : la Chine, où l'investissement domine.` },
        { recto: r`États-Unis 2009 : qui a le plus fait baisser le PIB ?`, verso: r`L'investissement : son effet est environ trois fois plus large que celui de la consommation, alors qu'il pèse bien moins dans le PIB.` },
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
            <p><b>Lire le graphique.</b> Deux taux de croissance sur la même échelle. L'agriculture (en bleu) va de −13 % à +16 %, le PIB (en pointillé) de −5 % à +10 % : la courbe qui fait les plus grands bonds est la plus volatile. Les creux coïncident : 1965, 1979, 2002 sont des sécheresses où l'agriculture s'effondre et le PIB recule ou ralentit avec elle.</p>
            <p>Après 2000, le PIB croît plus vite que l'agriculture presque chaque année : c'est pour cela que la part de l'agriculture dans l'économie diminue, et que ses chocs pèsent moins sur le PIB.</p>
            <p class="note">« Volatile » : qui varie beaucoup d'une année à l'autre.</p>`,
          visuel: V.inde },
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
          question: { enonce: r`Dans un village, une famille donne une partie de sa bonne récolte à des voisins dont la grange a brûlé, en comptant sur leur aide le jour où elle en aura besoin. Sur quoi repose ce comportement ?`, choix: [r`la co-assurance informelle, fondée sur la réciprocité et la confiance`, r`l'auto-assurance, puisque la famille prépare son propre avenir`, r`un échange de marché : la récolte contre une aide future`], bonne: 0,
            pourquoi: [r`Les ménages regroupent leurs ressources pour que chacun maintienne sa consommation : tu aides ceux qui t'aideront.`,
              r`L'auto-assurance, c'est épargner ou emprunter sans mettre les autres à contribution. Ici, on compte sur les voisins.`,
              r`Un marché suppose des transferts directs réciproques : ici rien n'est garanti en retour, l'aide future repose sur la confiance.`] } },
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
          question: { enonce: r`Tu reçois une prime exceptionnelle, versée une seule fois. Tu comptes vivre encore longtemps avec un revenu stable, et tu lisses ta consommation. Que fait ta consommation ?`, choix: [r`elle augmente un peu chaque année, pour le reste de ta vie`, r`elle augmente de toute la prime cette année, puis revient`, r`elle augmente de toute la prime chaque année, pour toujours`], bonne: 0,
            pourquoi: [r`Un choc transitoire se répartit sur toute la vie : chaque année reçoit une petite part de la prime. Ta consommation de long terme change peu.`,
              r`C'est ne pas lisser : tu dépenserais tout d'un coup.`,
              r`Ce serait traiter un choc transitoire comme permanent : tu ne pourrais pas le financer.`] } },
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
          question: { enonce: r`Deux ménages sans épargne apprennent qu'ils recevront chacun une grosse somme dans un an. Le ménage A peut emprunter, le ménage B non. Tous deux veulent répartir cette somme sur plusieurs années, cette année comprise. Que fait leur consommation cette année ?`, choix: [r`A l'augmente dès cette année ; B attend que la somme arrive`, r`A et B l'augmentent tous les deux dès cette année`, r`A et B attendent tous les deux que la somme arrive`], bonne: 0,
            pourquoi: [r`A emprunte pour consommer dès l'annonce. B, contraint par le crédit, doit attendre : sa consommation suit son revenu.`,
              r`B ne peut pas emprunter : il ne peut pas avancer sa consommation.`,
              r`A peut emprunter : s'il lisse, il augmente sa consommation dès l'annonce.`] } },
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
            <p>Le graphique du cours (zone euro, 1996-2012) le montre : l'indice de confiance des industries suit de près la croissance de la demande hors investissement ($C + G + X - M$) et celle de l'investissement. En 2009, la confiance et l'investissement plongent ensemble.</p>
            <p><b>Lire le graphique.</b> Trois courbes : deux taux de croissance (en %) et un indice de confiance (en points, négatif quand les industriels pessimistes sont plus nombreux que les optimistes). Repère les mêmes bosses et les mêmes creux : 2000 et 2007 en haut, 2002-2003 et surtout 2009 en bas. En 2009, la demande hors investissement recule d'environ 2,6 %, l'investissement de près de 15 %, et la confiance tombe à près de −29.</p>
            <p class="note">Sur la diapositive, la confiance se lit sur l'axe de <b>droite</b> (de −30 à +20), les deux croissances sur l'axe de gauche (de −15 à +10). Ici, les trois courbes partagent un seul axe : la confiance y paraît donc plus agitée que sur la figure du cours.</p>
            <div class="piege"><b>Piège.</b> Les courbes bougent ensemble, mais le graphique seul ne dit pas qui cause quoi. C'est le cours qui donne le mécanisme : chaque entreprise investit si elle croit que les autres investiront.</div>`,
          visuel: V.confiance },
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
        { titre: "Lire la volatilité : l'investissement américain",
          texte: r`<p>Sur la diapositive 27, le cours trace la croissance du PIB, de la consommation et de l'investissement au Royaume-Uni et aux États-Unis. Ici, les États-Unis, avec le PIB et l'investissement.</p>
            <p><b>Lire le graphique.</b> Les deux courbes montent et descendent <b>en même temps</b> : l'investissement suit le cycle. Mais pas avec la même ampleur :</p>
            <ul><li>le PIB reste entre −3 % et +7 % ;</li>
            <li>l'investissement va de −13 % (2009) à +16 % (1984). En 1975, le PIB recule d'à peine 0,6 %, l'investissement de 8,5 %.</li></ul>
            <p>C'est ce que veut dire « plus volatil que le PIB ». Au Royaume-Uni, même image : en 2009, l'investissement recule d'environ 16 %, le PIB d'environ 5 %.</p>
            <p class="note">La consommation, que le cours trace aussi, colle au PIB et bouge un peu moins que lui : c'est le lissage.</p>`,
          visuel: V.volat },
        { titre: 'À toi',
          question: { enonce: r`On modifie le jeu du cours : quand l'autre investit, investir reste la meilleure réponse ; mais quand l'autre n'investit pas, investir seule rapporte désormais plus que de ne pas investir. Que devient le jeu ?`, choix: [r`investir devient une stratégie dominante : un seul équilibre de Nash`, r`il reste un jeu de coordination à deux équilibres de Nash`, r`il n'y a plus aucun équilibre de Nash dans ce jeu`], bonne: 0,
            pourquoi: [r`Investir est la meilleure réponse que l'autre investisse ou non : c'est une stratégie dominante, et les deux investissent.`,
              r`(Ne pas investir, Ne pas investir) n'est plus un équilibre : chacune gagnerait plus en investissant seule.`,
              r`(Investir, Investir) est un équilibre : aucune n'a intérêt à dévier, puisque investir reste la meilleure réponse quand l'autre investit.`] } },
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
        { recto: r`Combien d'équilibres de Nash dans le jeu de l'investissement ?`, verso: r`Deux : les deux entreprises investissent, ou aucune n'investit. Le premier est meilleur pour les deux.` },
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
            <p class="note">La règle générale (récession, donc inflation basse) a des exceptions : après un choc pétrolier, crise et forte inflation vont ensemble.</p>
            <p><b>Lire le graphique</b> (Royaume-Uni). Il mesure un taux : la hausse des prix sur un an. Sous 0, les prix baissent (déflation) : 1922-1923 (−14 %) et une partie des années 1930. Les pics : fin de la Première Guerre mondiale (27 % en 1918), 1975 (24 %), 1980 (16 %). Depuis le début des années 1990, l'inflation reste basse, entre 1 et 5 %.</p>`,
          visuel: V.inflRU },
        { titre: "Les tendances mondiales de l'inflation",
          texte: r`<p>La diapositive 31 trace l'inflation de six groupes de pays depuis 1960. La courbe des pays riches de l'OCDE est retracée ici ; les points blancs marquent les pics les plus hauts des autres régions.</p>
            <ul><li><b>Des augmentations prononcées pendant les crises économiques</b> : 1974 et 1980, les deux chocs pétroliers (près de 14 % et 12,5 % dans les pays riches, 23 % en Amérique latine et en Asie du Sud en 1974) ; 1990 en Amérique latine (21 %), 1994 en Afrique subsaharienne (29 %).</li>
            <li><b>Une tendance générale à la baisse après les années 1970</b> : la courbe des pays riches passe de 10-14 % à environ 2 % à partir du milieu des années 1990.</li>
            <li><b>Une inflation généralement plus élevée dans les pays pauvres</b> : depuis 2000, 6,0 % en moyenne en Afrique subsaharienne et 6,6 % en Asie du Sud, contre 2,2 % dans les pays riches de l'OCDE.</li></ul>
            <div class="piege"><b>Piège.</b> Quand la courbe passe de 12 % à 4 %, l'inflation baisse, pas les prix : ils montent encore, moins vite.</div>`,
          visuel: V.inflMonde },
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
          question: { enonce: r`Cette année, le PIB nominal d'un pays augmente plus vite que son déflateur du PIB. Que fait son PIB réel ?`, choix: [r`il augmente : la hausse du nominal ne vient pas que des prix`, r`il baisse : le déflateur retire toute la hausse du nominal`, r`il ne change pas : seul le PIB nominal suit la production`], bonne: 0,
            pourquoi: [r`PIB réel = PIB nominal ÷ déflateur. Si le nominal monte plus vite que les prix, les quantités produites ont augmenté.`,
              r`Le déflateur ne retire que la hausse des prix ; le reste de la hausse du nominal correspond à plus de production.`,
              r`C'est le PIB réel qui mesure la production en volume ; le nominal mélange quantités et prix.`] } },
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
    { id: 'cy1', notion: 'cycle', enonce: r`Selon la définition du NBER, quand une récession prend-elle fin ?`, choix: [r`quand l'économie recommence à croître`, r`quand la production retrouve son niveau normal`, r`quand le chômage revient à son niveau d'avant la crise`, r`quand la croissance dépasse de nouveau sa moyenne`], bonne: 0,
      pourquoi: [r`Pour le NBER, la récession est une période de déclin de la production : elle se termine dès que la production recommence à augmenter.`, r`C'est la fin de la récession selon la <b>définition alternative</b>, qui compare la production à son niveau normal.`, r`Les deux définitions portent sur la production, pas sur le chômage, même si le chômage suit le cycle.`, r`Il suffit que la croissance redevienne positive, même faible : pas besoin qu'elle dépasse sa moyenne.`] },
    { id: 'cy2', notion: 'cycle', enonce: r`Laquelle de ces affirmations sur la définition <b>alternative</b> de la récession est <b>fausse</b> ?`, choix: [r`la récession s'achève dès que la production recommence à augmenter`, r`elle compare le niveau de production à son niveau normal (potentiel)`, r`une économie peut être en récession alors que sa production augmente`, r`son défaut est que le niveau « normal » est une affaire de jugement`], bonne: 0,
      pourquoi: [r`Fausse : c'est la fin de la récession selon le <b>NBER</b>. Selon la définition alternative, elle ne s'achève que lorsque la production retrouve son niveau normal.`, r`Vraie : c'est le cœur de cette définition.`, r`Vraie : il suffit que la production soit encore sous son niveau normal.`, r`Vraie : c'est la limite de cette définition, le niveau normal est parfois controversé.`] },
    { id: 'cy3', notion: 'cycle', enonce: r`Vrai ou faux : selon le prof, une économie dont la production augmente peut être en récession.`, choix: [r`Vrai, si sa production reste sous son niveau potentiel`, r`Faux : une production qui augmente met fin à la récession`, r`Vrai, mais seulement selon la définition du NBER`], bonne: 0,
      pourquoi: [r`La diapositive : récession = période où la production décroît <b>ou</b> est en dessous de son niveau potentiel. La seconde partie couvre une économie en croissance.`, r`C'est vrai pour le NBER seulement. La définition du prof inclut aussi une production sous son potentiel.`, r`C'est l'inverse : pour le NBER, une production qui augmente n'est plus en récession.`] },
    { id: 'cy4', notion: 'cycle', enonce: r`Quel est le principal défaut de la définition alternative de la récession ?`, choix: [r`le niveau « normal » de production est une affaire de jugement`, r`elle ne tient aucun compte du niveau de la production`, r`elle compte comme une récession tout ralentissement de la croissance`, r`elle ne s'applique qu'aux économies agraires`], bonne: 0,
      pourquoi: [r`Deux économistes peuvent estimer des niveaux normaux différents, et donc ne pas s'accorder sur la présence d'une récession.`, r`C'est l'inverse : elle repose justement sur le niveau de production, comparé au niveau normal.`, r`Un ralentissement avec une production au-dessus de son niveau normal n'est pas une récession selon cette définition.`, r`Rien de tel dans le cours : la définition vaut pour toute économie.`] },
    { id: 'cy5', notion: 'cycle', enonce: r`Vrai ou faux : quand le taux de croissance du PIB diminue, la production diminue.`, choix: [r`Faux, sauf si le taux de croissance devient négatif`, r`Vrai : un taux de croissance plus faible veut dire moins de production`, r`Vrai, dès que le taux passe sous sa moyenne de long terme`], bonne: 0,
      pourquoi: [r`Piège niveau / taux : tant que le taux reste positif, la production augmente, seulement moins vite. Elle ne baisse que si le taux devient négatif.`, r`Tu confonds la baisse du <b>taux</b> de croissance et la baisse du <b>niveau</b> de la production.`, r`Sous sa moyenne mais positif, le taux décrit encore une production qui augmente.`] },
    { id: 'cy6', notion: 'cycle', enonce: r`Selon le prof, dans quel ordre s'enchaînent les effets d'une récession ?`, choix: [r`production en baisse, chômage en hausse, bien-être en baisse`, r`chômage en hausse, production en baisse, bien-être en baisse`, r`bien-être en baisse, consommation en baisse, chômage en hausse`, r`production en baisse, inflation en hausse, chômage en hausse`], bonne: 0,
      pourquoi: [r`La diapositive de la loi d'Okun : la production décroît, le chômage augmente, le bien-être baisse. Produire moins demande moins de travail.`, r`Causalité inversée : c'est la baisse de la production qui fait monter le chômage.`, r`Le bien-être baisse à la fin de la chaîne, à cause du chômage, pas au début.`, r`L'inflation est au contraire généralement plus basse pendant les récessions.`] },
    { id: 'cy7', notion: 'cycle', enonce: r`Selon le cours, comment évolue en général le taux de chômage pendant une expansion ?`, choix: [r`il baisse`, r`il augmente`, r`il reste stable`, r`il suit le taux d'inflation`], bonne: 0,
      pourquoi: [r`Le cycle économique a des effets sur le marché du travail : le chômage baisse pendant les expansions et augmente pendant les récessions.`, r`C'est ce qui se passe pendant les récessions, quand la production décroît.`, r`Le chômage bouge avec le cycle : c'est l'objet de la loi d'Okun.`, r`Le cours relie le chômage à la croissance du PIB (loi d'Okun), pas à l'inflation.`] },
    { id: 'cy8', notion: 'cycle', enonce: r`D'après l'étude de Clark et Oswald citée dans le cours, que coûte le chômage à celui qui perd son emploi ?`, choix: [r`bien plus que son salaire perdu : il attaque aussi l'estime de soi`, r`exactement son salaire perdu, que l'indemnisation peut compenser`, r`moins que son salaire perdu, grâce au temps libre gagné`, r`son salaire perdu, plus les cotisations qu'il ne verse plus`], bonne: 0,
      pourquoi: [r`Il faudrait une somme bien supérieure au salaire perdu pour être aussi heureux : perdre son emploi est l'un des événements les plus stressants d'une vie.`, r`C'est ce que l'étude réfute : rembourser le salaire ne compense qu'une petite partie de la perte de bien-être.`, r`L'étude montre l'inverse : la perte de bien-être dépasse de loin la perte de revenu.`, r`L'étude ne porte pas sur les cotisations : elle montre que l'essentiel du coût n'est pas monétaire.`] },
    { id: 'cy9', notion: 'cycle', ouverte: true, enonce: r`Définissez le cycle économique, puis donnez les deux définitions d'une récession.`,
      modele: r`Le cycle économique est l'alternance de périodes de croissance rapide et de croissance lente, voire négative : l'économie passe d'une expansion à une récession, puis de nouveau à une expansion. Selon le NBER, une récession est une période où la production baisse ; elle se termine quand l'économie recommence à croître. Selon la définition alternative, c'est une période où la production est inférieure à son niveau normal (potentiel), même si elle augmente ; elle ne se termine que lorsque la production retrouve ce niveau. Cette seconde définition pose un problème : le niveau « normal » est subjectif.`,
      attendu: [r`Le cycle : <b>alternance</b> de phases de croissance positive (expansion) et négative ou faible (récession).`, r`Définition du NBER : la production <b>décroît</b>.`, r`Définition alternative : la production est <b>sous son niveau normal</b> (potentiel), même en croissance.`, r`La limite de la seconde : le niveau normal est une affaire de jugement.`] },
    { id: 'cy10', notion: 'cycle', ouverte: true, enonce: r`Expliquez pourquoi une récession réduit le bien-être de la population.`,
      modele: r`Le cycle économique a des effets sur le marché du travail. Quand la production décroît, les entreprises ont besoin de moins de travailleurs et le chômage augmente. Or le chômage est une source majeure de mal-être : c'est l'un des événements les plus stressants d'une vie. La perte de bien-être dépasse largement la perte de salaire, car le chômage réduit l'estime de soi. On résume : la production décroît, le chômage augmente, le bien-être baisse.`,
      attendu: [r`La chaîne : baisse de la production → hausse du chômage → baisse du bien-être.`, r`Le lien entre production et emploi : moins de production, moins de travail demandé.`, r`Le coût du chômage dépasse la perte de revenu (stress, estime de soi).`] },

    /* ---------- Loi d'Okun ---------- */
    { id: 'ok1', notion: 'okun', enonce: r`Lequel de ces graphiques représente la loi d'Okun ?`, choix: [r`croissance du PIB réel en abscisse, variation du taux de chômage en ordonnée : une droite qui descend`, r`taux de chômage en abscisse, taux d'inflation en ordonnée : une courbe qui descend`, r`croissance du PIB réel en abscisse, niveau du taux de chômage en ordonnée : une droite qui monte`, r`croissance du PIB réel en abscisse, variation du taux de chômage en ordonnée : une droite qui monte`], bonne: 0,
      pourquoi: [r`La loi d'Okun relie la croissance du PIB et la <b>variation</b> du taux de chômage, et la relation est négative.`, r`Ce n'est pas la loi d'Okun : elle ne porte pas sur l'inflation.`, r`Deux erreurs : la loi porte sur la <b>variation</b> du chômage, et la relation est <b>négative</b>.`, r`Les bons axes, mais le mauvais sens : la corrélation est négative, la droite descend.`] },
    { id: 'ok2', notion: 'okun', enonce: r`La droite d'Okun d'un pays a une pente négative et une ordonnée à l'origine positive. À partir de quelle croissance du PIB le chômage commence-t-il à baisser ?`, choix: [r`au-delà d'un seuil de croissance positive, et non dès 0 %`, r`dès que la croissance du PIB devient positive, même faible`, r`dès que la croissance est nulle, puisque la pente est négative`, r`jamais : une ordonnée positive fait toujours monter le chômage`], bonne: 0,
      pourquoi: [r`À croissance nulle, la droite prédit une hausse du chômage égale à l'ordonnée à l'origine. Il faut une croissance assez forte pour compenser : le chômage ne baisse qu'au-delà de ce seuil.`, r`Piège : croissance nulle ne veut pas dire chômage stable. Une faible croissance positive laisse encore le chômage monter.`, r`Avec une croissance nulle, il reste l'ordonnée à l'origine, positive : le chômage monte.`, r`La pente négative finit par l'emporter : avec une croissance assez forte, la variation prédite devient négative.`] },
    { id: 'ok3', notion: 'okun', enonce: r`Plus le coefficient d'Okun d'un pays est éloigné de 0, plus :`, choix: [r`son chômage réagit fortement aux variations de la croissance`, r`les années du pays sont serrées autour de la droite d'Okun`, r`son taux de chômage moyen est élevé sur la période`, r`sa croissance du PIB est forte en moyenne`], bonne: 0,
      pourquoi: [r`Le coefficient est la pente : la variation du chômage, en points, associée à 1 % de PIB. Une droite très pentue veut dire un chômage très sensible.`, r`Piège : c'est ce que mesure le $R^2$, pas le coefficient.`, r`Le coefficient relie des <b>variations</b> du chômage à la croissance : il ne dit rien du niveau du chômage.`, r`Le coefficient ne mesure pas la croissance elle-même, mais la réaction du chômage à la croissance.`] },
    { id: 'ok4', notion: 'okun', enonce: r`Selon la loi d'Okun, une forte baisse du PIB est en général associée à :`, choix: [r`une hausse du taux de chômage`, r`une baisse du taux de chômage, car le coefficient est négatif`, r`une baisse du taux d'inflation`, r`une variation du chômage égale à l'ordonnée à l'origine`], bonne: 0,
      pourquoi: [r`Croissance et variation du chômage sont négativement corrélées : une croissance négative va avec une hausse du chômage, d'autant plus forte que la baisse est profonde.`, r`Piège de signe : coefficient négatif et croissance négative donnent une variation <b>positive</b> du chômage.`, r`La loi d'Okun porte sur le chômage, pas sur l'inflation.`, r`L'ordonnée à l'origine est la prédiction pour une croissance <b>nulle</b>. Ici il faut ajouter l'effet de la pente.`] },
    { id: 'ok5', notion: 'okun', enonce: r`Vrai ou faux : d'après la droite d'Okun estimée pour les États-Unis, une année de croissance nulle laisse le taux de chômage stable.`, choix: [r`Faux : le chômage augmente, la droite ne passe pas par l'origine`, r`Vrai : sans croissance, la demande de travail ne change pas`, r`Faux : le chômage baisse, puisque la pente de la droite est négative`], bonne: 0,
      pourquoi: [r`Piège du cours : avec une croissance nulle, il reste l'ordonnée à l'origine, positive. Il faut une croissance positive pour simplement stabiliser le chômage.`, r`C'est l'intuition que le cours dénonce : croissance nulle ne veut pas dire chômage stable.`, r`La pente est multipliée par une croissance nulle et disparaît : seule reste l'ordonnée à l'origine, positive.`] },
    { id: 'ok6', notion: 'okun', enonce: r`Le $R^2$ de la droite d'Okun est nettement plus élevé aux États-Unis qu'en Allemagne. Cela signifie que :`, choix: [r`la droite décrit mieux les données américaines que les allemandes`, r`le chômage réagit davantage à la croissance aux États-Unis`, r`la croissance du PIB est en moyenne plus forte aux États-Unis`, r`la loi d'Okun ne s'applique pas du tout à l'Allemagne`], bonne: 0,
      pourquoi: [r`Le $R^2$ mesure la proximité des points avec la droite : 1 pour un ajustement parfait, 0 pour aucune relation.`, r`Piège : la force de la réaction du chômage est le <b>coefficient</b> (la pente), pas le $R^2$.`, r`Le $R^2$ ne dit rien du niveau de la croissance.`, r`Un $R^2$ plus faible veut dire une relation moins serrée, pas l'absence de relation.`] },
    { id: 'ok7', notion: 'okun', enonce: r`Sur le graphique de la loi d'Okun, où se place une année où le chômage a augmenté moins que ce que prévoit la droite ?`, choix: [r`sous la droite`, r`au-dessus de la droite`, r`exactement sur la droite`, r`à droite de l'axe vertical`], bonne: 0,
      pourquoi: [r`L'axe vertical est la variation du chômage : un point plus bas que la droite veut dire moins de chômage que prévu. C'est l'Allemagne en 2009.`, r`Au-dessus, le chômage a monté <b>plus</b> que prévu, comme l'Espagne en 2009.`, r`Sur la droite, la variation réelle serait égale à la prédiction.`, r`La position gauche / droite dit si la croissance est positive ou négative, pas l'écart à la prédiction.`] },
    { id: 'ok8', notion: 'okun', enonce: r`Dans la loi d'Okun, en quelle unité mesure-t-on la variation du taux de chômage ?`, choix: [r`en points de pourcentage`, r`en pourcentage du taux de départ`, r`en pourcentage du PIB`, r`en nombre de chômeurs`], bonne: 0,
      pourquoi: [r`C'est un écart entre deux taux : un chômage qui passe de 5 % à 7 % augmente de 2 points de pourcentage, pas de 2 %.`, r`Ce serait une variation relative du taux, pas l'écart entre deux taux.`, r`Le PIB est sur l'autre axe : la croissance du PIB se mesure en %.`, r`La loi porte sur le <b>taux</b> de chômage, pas sur le nombre de chômeurs.`] },
    { id: 'ok9', notion: 'okun', enonce: r`Vrai ou faux : le coefficient d'Okun permet de prévoir avec certitude de combien le chômage baissera si le PIB augmente l'an prochain.`, choix: [r`Faux : c'est une relation moyenne observée dans le passé`, r`Vrai : c'est une loi, elle se vérifie chaque année`, r`Vrai, dès que le $R^2$ de la droite dépasse 0,5`], bonne: 0,
      pourquoi: [r`La droite est le meilleur ajustement des années passées. Les points réels s'en écartent, comme l'Allemagne en 2009.`, r`C'est une régularité empirique, pas une loi physique.`, r`Même avec un $R^2$ élevé, les points ne sont pas tous sur la droite.`] },
    { id: 'ok12', notion: 'okun', enonce: r`Le prof écrit que les changements du taux de croissance du PIB et le taux de chômage sont « négativement corrélés ». Que veut dire « négativement corrélés » ?`, choix: [r`quand l'une des deux grandeurs est élevée, l'autre est en général faible`, r`la hausse de la croissance cause la baisse du chômage`, r`les deux grandeurs évoluent en sens inverse chaque année, sans exception`], bonne: 0,
      pourquoi: [r`C'est la définition du cours : une tendance, pas une règle sans exception.`, r`Corrélation ne veut pas dire causalité : un troisième facteur peut agir sur les deux.`, r`« En général » seulement : l'Allemagne en 2009 a vu son PIB chuter sans hausse du chômage.`] },
    { id: 'ok13', notion: 'okun', enonce: r`Sur la diapositive du prof, le coefficient d'Okun est présenté comme :`, choix: ['le degré de corrélation entre chômage et croissance du PIB', 'le taux de chômage d\'un pays quand sa croissance est nulle', 'le taux de croissance moyen du PIB sur la période étudiée'], bonne: 0,
      pourquoi: [r`« Coefficient d'Okun = degré de corrélation ». Le manuel précise : c'est la variation du taux de chômage, en points de pourcentage, associée à une variation de 1 % du PIB (la pente de la droite).`, r`Le coefficient ne donne pas un niveau de chômage. Et quand la croissance est nulle, la droite donne l'ordonnée à l'origine, qui est une <b>variation</b> du chômage.`, r`Le coefficient relie deux grandeurs, la croissance et le chômage. Ce n'est pas une moyenne de la croissance.`] },
    { id: 'ok10', notion: 'okun', ouverte: true, enonce: r`Énoncez la loi d'Okun et définissez le coefficient d'Okun.`,
      modele: r`La loi d'Okun est une relation stable et prononcée entre chômage et croissance du PIB. C'est la régularité empirique selon laquelle le taux de croissance du PIB est négativement corrélé avec les changements du taux de chômage : quand la croissance est forte, le chômage tend à baisser, et quand la production recule, il augmente. Le coefficient d'Okun mesure le degré de cette relation : c'est la variation du taux de chômage, en points de pourcentage, associée à une variation de 1 % du PIB. Par exemple, un coefficient de −0,4 signifie qu'une baisse de 1 % de la production est associée à une hausse de 0,4 point du taux de chômage. C'est une relation moyenne tirée des données, pas une certitude.`,
      attendu: [r`Les deux variables : <b>croissance du PIB</b> et <b>chômage</b> (plus précisément la variation du taux de chômage). Relation <b>stable et prononcée</b>.`, r`Le sens : corrélation <b>négative</b>.`, r`Le coefficient : le « degré de corrélation » du prof, c'est-à-dire la variation du chômage en points de pourcentage pour 1 % de PIB (la pente de la droite).`, r`Un exemple de lecture du coefficient (plus il est éloigné de 0, plus le chômage réagit) ou la mention du caractère empirique (moyenne, pas certitude).`] },
    { id: 'ok11', notion: 'okun', ouverte: true, enonce: r`Dans un pays, la droite d'Okun a une pente négative et une ordonnée à l'origine positive. Que prédit-elle quand le PIB recule ? Une croissance nulle suffit-elle à stabiliser le chômage ? Peut-on être certain de ces prédictions ?`,
      modele: r`La droite d'Okun s'écrit $\Delta u = \alpha + \beta \times g$, où $\beta$, le coefficient d'Okun, est négatif. Quand le PIB recule, $g$ est négatif : le produit $\beta \times g$ est positif et s'ajoute à $\alpha$. La droite prédit donc une hausse du taux de chômage, mesurée en points de pourcentage, d'autant plus forte que le recul est profond. Une croissance nulle ne suffit pas : il reste $\Delta u = \alpha$, positif, donc le chômage monte encore ; il faut une croissance positive assez forte pour le stabiliser. Ces prédictions ne sont pas certaines : la loi d'Okun est une régularité empirique, une relation moyenne estimée sur le passé, et les années réelles s'écartent de la droite. En 2009, le chômage allemand n'a presque pas bougé malgré une forte chute du PIB, parce que les heures de travail ont été réduites au lieu de licencier.`,
      attendu: [r`Recul du PIB : coefficient négatif et croissance négative, donc une <b>hausse</b> du chômage, en <b>points de pourcentage</b>.`, r`Croissance nulle : il reste l'ordonnée à l'origine, positive, donc le chômage <b>monte</b> encore ; il faut une croissance positive suffisante.`, r`La réserve : relation empirique moyenne, pas une certitude (exemple de l'Allemagne en 2009 bienvenu).`] },

    /* ---------- Mesurer le PIB ---------- */
    { id: 'me1', notion: 'mesure', enonce: r`Selon le cours, quelles sont les trois façons équivalentes de mesurer le PIB ?`, choix: [r`la dépense, la production (valeur ajoutée) et le revenu`, r`la consommation, l'investissement et l'épargne`, r`la production, les exportations et les importations`, r`les salaires, les profits et les impôts`], bonne: 0,
      pourquoi: [r`Dépense totale sur les produits domestiques, production domestique totale (valeur ajoutée), revenu domestique total : le circuit économique illustre leur équivalence.`, r`Ce sont des composantes ou des usages du revenu, pas trois mesures du PIB. L'épargne n'est pas une mesure du PIB.`, r`Exportations et importations interviennent dans la mesure par la dépense, mais ce ne sont pas des mesures du PIB.`, r`Salaires et profits forment la mesure par le revenu : ce n'est qu'<b>une</b> des trois façons.`] },
    { id: 'me2', notion: 'mesure', enonce: r`Pourquoi la dépense, la production et le revenu donnent-ils le même PIB ?`, choix: [r`toute dépense pour un bien produit est un revenu pour celui qui le vend`, r`l'État corrige les comptes nationaux pour les faire coïncider`, r`les ménages dépensent toujours la totalité de leur revenu`, r`les prix s'ajustent pour égaliser l'offre et la demande`], bonne: 0,
      pourquoi: [r`C'est le même flux, mesuré à trois endroits du circuit économique.`, r`L'équivalence vient de la logique du circuit, pas d'une correction.`, r`L'équivalence ne suppose rien sur l'épargne des ménages : elle tient au fait qu'un achat est toujours une vente.`, r`Le raisonnement est comptable : il ne dépend pas de l'équilibre des marchés.`] },
    { id: 'me3', notion: 'mesure', enonce: r`Pourquoi exclut-on les biens intermédiaires du calcul du PIB ?`, choix: [r`pour ne pas compter deux fois la même production`, r`parce qu'ils sont en général importés`, r`parce qu'ils ne sont pas vendus sur un marché`, r`parce qu'ils sont déjà comptés dans l'investissement`], bonne: 0,
      pourquoi: [r`La valeur du coton est déjà incluse dans le prix du tissu, puis dans celui des chemises : additionner toutes les ventes serait un double comptage.`, r`Rien ne les rend importés : ils sont souvent produits dans le pays.`, r`Ils sont vendus, d'une entreprise à une autre. Ce sont les services publics qui n'ont pas de prix de marché.`, r`L'investissement contient les biens d'équipement durables et les stocks, pas les biens intermédiaires consommés dans la production.`] },
    { id: 'me4', notion: 'mesure', enonce: r`La valeur ajoutée d'une entreprise est égale à :`, choix: [r`la valeur de sa production moins celle des biens intermédiaires`, r`la valeur de sa production, sans rien en retirer`, r`la valeur de sa production moins les salaires versés`, r`ses profits après impôt`], bonne: 0,
      pourquoi: [r`C'est la définition du cours. Elle est ensuite égale aux salaires plus les profits avant impôt.`, r`La valeur de la production contient les biens intermédiaires, déjà comptés chez leurs producteurs.`, r`Piège : les salaires ne sont pas des biens intermédiaires, ils font partie de la valeur ajoutée.`, r`La valeur ajoutée comprend aussi les salaires, et les profits y sont pris <b>avant</b> impôt.`] },
    { id: 'me5', notion: 'mesure', enonce: r`Laquelle de ces affirmations sur la valeur ajoutée est <b>fausse</b> ?`, choix: [r`la somme des ventes de toutes les entreprises d'un pays est égale à son PIB`, r`la valeur ajoutée est égale aux salaires plus les profits avant impôt`, r`la somme des valeurs ajoutées est égale à la valeur des biens finaux`, r`la valeur ajoutée retire la valeur des biens intermédiaires`], bonne: 0,
      pourquoi: [r`Fausse : la somme des ventes compte plusieurs fois les biens intermédiaires (double comptage). Le PIB est la somme des <b>valeurs ajoutées</b>.`, r`Vraie : c'est l'égalité du cours.`, r`Vraie : dans l'exemple de la chemise, coton, tissu et chemise additionnés en valeur ajoutée donnent la vente finale.`, r`Vraie : c'est sa définition.`] },
    { id: 'me6', notion: 'mesure', enonce: r`Qu'est-ce qui distingue un bien intermédiaire d'un bien d'équipement ?`, choix: [r`le premier est consommé dans la production, le second sert plusieurs années`, r`le premier est acheté par les entreprises, le second par les ménages`, r`le premier est produit dans le pays, le second est en général importé`, r`rien : tous deux servent à produire et sont exclus du PIB`], bonne: 0,
      pourquoi: [r`Le bien intermédiaire est entièrement utilisé pour produire un autre bien : il est exclu. Le bien d'équipement (une machine) est durable : c'est de l'investissement, compté dans $I$.`, r`Tous deux sont achetés par des entreprises. Un ménage qui achète un bien consomme, sauf pour un logement neuf.`, r`L'origine du bien ne fait pas la différence.`, r`Piège : « servir à produire » ne suffit pas. Sinon tout l'investissement disparaîtrait du PIB.`] },
    { id: 'me7', notion: 'mesure', enonce: r`Un ménage français achète 500 € un téléviseur entièrement produit en Corée du Sud. Comment cet achat est-il traité dans $Y = C + I + G + X - M$ pour la France ?`, choix: [r`+500 dans $C$ et +500 dans $M$ : aucun effet sur le PIB français`, r`+500 dans $C$ : le PIB français augmente de 500`, r`+500 dans $X$ : c'est un échange international`], bonne: 0,
      pourquoi: [r`La dépense est bien de la consommation, mais elle s'adresse à une production étrangère : on la retire dans $M$.`, r`C'est oublier $M$ : le PIB mesure la production domestique, et le téléviseur est produit en Corée.`, r`C'est une exportation <b>coréenne</b>, donc une importation pour la France.`] },
    { id: 'me8', notion: 'mesure', enonce: r`Comment la comptabilité nationale évalue-t-elle la valeur ajoutée de l'État, dont les services ne sont pas vendus sur un marché ?`, choix: [r`par leur coût de production`, r`elle la compte pour zéro`, r`par les impôts payés plus le coût de production`, r`par le prix qu'ils auraient sur un marché privé`], bonne: 0,
      pourquoi: [r`L'État est traité comme un autre producteur, dont les services sont « achetés » avec les impôts. On suppose que le coût de production reflète la valeur ajoutée.`, r`Faute de prix, on fait une hypothèse, mais on ne les exclut pas.`, r`Impôts (la dépense) et services (la production) sont deux mesures du même flux : on ne les additionne pas.`, r`Ce prix n'existe pas : c'est justement pourquoi on retient le coût de production.`] },
    { id: 'me9', notion: 'mesure', enonce: r`Dans le modèle du circuit économique, la valeur ajoutée des entreprises est égale :`, choix: ['aux revenus reçus en salaires et en profits', 'aux seuls profits des entreprises', 'aux impôts payés par les ménages'], bonne: 0,
      pourquoi: [r`Valeur ajoutée des entreprises = revenus : ce que la production rapporte en salaires et en profits.`, r`Il manque les salaires, qui sont aussi un revenu tiré de la production.`, r`Dans le circuit simple du cours, il n'y a que des ménages et des entreprises.`] },
    { id: 'me12', notion: 'mesure', enonce: r`Vrai ou faux : pour obtenir le PIB, on additionne la dépense totale, la valeur ajoutée totale et le revenu total.`, choix: [r`Faux : ce sont trois mesures du même flux, qui donnent le même PIB`, r`Vrai : ce sont les trois composantes du PIB`, r`Vrai, mais seulement dans une économie sans État ni commerce extérieur`], bonne: 0,
      pourquoi: [r`Tu achètes un taco 20 pesos : 20 de dépense, 20 de valeur ajoutée, 20 de revenu. Le PIB augmente de 20, pas de 60.`, r`Les composantes du PIB sont $C$, $I$, $G$ et $X - M$. Dépense, production et revenu sont trois façons de le mesurer.`, r`L'équivalence des trois mesures vaut aussi avec l'État et le commerce extérieur ; on ne les additionne jamais.`] },
    { id: 'me10', notion: 'mesure', ouverte: true, enonce: r`Citez les trois façons de mesurer le PIB et expliquez pourquoi elles sont équivalentes.`,
      modele: r`On peut mesurer le PIB par la dépense (dépense totale pour acquérir les produits de l'économie domestique), par la production (production domestique totale, mesurée par la valeur ajoutée) ou par le revenu (somme des revenus tirés de cette production : salaires, profits). Elles sont équivalentes parce que toute dépense pour un bien ou un service, qui a forcément été produit, est un revenu pour celui qui l'a vendu. Le modèle du circuit économique illustre cette équivalence : c'est un même flux qui circule entre ménages et entreprises, mesuré à trois endroits.`,
      attendu: [r`Les trois approches : <b>dépense</b>, <b>production</b> (valeur ajoutée), <b>revenu</b>.`, r`L'argument : une dépense est toujours le revenu de quelqu'un, pour un bien qui a été produit.`, r`La référence au <b>circuit économique</b> (flux circulaire).`] },
    { id: 'me11', notion: 'mesure', ouverte: true, enonce: r`Comment la comptabilité nationale traite-t-elle les exportations, les importations et l'État dans le calcul du PIB ?`,
      modele: r`Le PIB mesure la production domestique. On inclut donc les exportations, produites dans le pays et achetées à l'étranger, et on exclut les importations, produites à l'étranger. Ainsi le PIB reflète la valeur ajoutée, le revenu et la dépense liés à la production du pays. L'État est traité comme un autre producteur : les ménages « achètent » les services publics avec leurs impôts. Comme ces services ne sont pas vendus sur un marché, on suppose que leur valeur ajoutée est égale à leur coût de production.`,
      attendu: [r`Exportations <b>incluses</b>, importations <b>exclues</b>.`, r`La raison : le PIB mesure la production <b>domestique</b>.`, r`L'État vu comme un producteur, payé par les impôts.`, r`L'hypothèse : valeur ajoutée de l'État = <b>coût de production</b>.`] },

    /* ---------- Composantes du PIB ---------- */
    { id: 'co1', notion: 'composantes', enonce: r`Quelle est la décomposition du PIB par la dépense ?`, choix: ['$Y = C + I + G + X - M$', '$Y = C + I + G + X + M$', '$Y = C + I + G - X + M$', '$Y = C + I - G + X - M$'], bonne: 0,
      pourquoi: [r`On ajoute les exportations (demande étrangère pour notre production) et on retire les importations.`, r`Les importations sont produites à l'étranger : il faut les retirer, pas les ajouter.`, r`Les signes sont inversés : on ajoute ce qu'on exporte, on retire ce qu'on importe.`, r`Les dépenses du gouvernement en biens et services s'ajoutent : c'est une demande pour la production du pays.`] },
    { id: 'co2', notion: 'composantes', enonce: r`Toutes ces dépenses entrent dans le PIB par la dépense, <b>sauf</b> :`, choix: [r`les transferts de l'État (retraites, allocations chômage)`, r`la production invendue des entreprises`, r`les biens produits dans le pays et vendus à l'étranger`, r`les achats de biens et services par l'État`], bonne: 0,
      pourquoi: [r`Les transferts sont exclus de $G$ : une fois dépensés par les ménages, ils sont comptés dans $C$ ou $I$. Les compter aussi dans $G$ serait un double comptage.`, r`Piège : la production invendue entre bien dans le PIB, dans $I$, sous le nom de variation des stocks.`, r`Ce sont les exportations $X$ : elles sont incluses.`, r`C'est exactement $G$.`] },
    { id: 'co3', notion: 'composantes', enonce: r`Pourquoi les transferts de l'État sont-ils exclus de $G$ ?`, choix: ['Une fois dépensés par les ménages, ils sont comptés dans $C$ ou $I$ : on les compterait deux fois', r`Parce qu'ils ne sont pas financés par l'impôt, mais par l'emprunt de l'État`, r`Parce que leur montant est négligeable face aux achats de biens et services de l'État`], bonne: 0,
      pourquoi: [r`C'est l'argument du double comptage.`, r`Ils sont financés par les prélèvements publics. Le problème est ailleurs.`, r`Ils sont très importants : en France en 2012, les dépenses publiques totales, transferts compris, valaient 57 % du PIB.`] },
    { id: 'co4', notion: 'composantes', enonce: r`Dans la décomposition du PIB, où range-t-on la production invendue en fin d'année ?`, choix: [r`dans $I$`, r`dans $C$`, r`dans $X - M$`, r`nulle part : elle n'est pas vendue`], bonne: 0,
      pourquoi: [r`L'investissement comprend les stocks, c'est-à-dire la production invendue. Ainsi le PIB par la dépense est égal au PIB par la production.`, r`Personne ne l'a consommée : elle n'est pas dans $C$.`, r`Elle n'a été ni exportée ni importée.`, r`Elle a été produite : sans la variation des stocks, la dépense serait inférieure à la production.`] },
    { id: 'co5', notion: 'composantes', enonce: r`Lequel de ces achats d'un ménage est compté dans l'investissement $I$ ?`, choix: [r`un logement neuf`, r`une voiture neuve`, r`des actions d'une entreprise`, r`un ordinateur portable`], bonne: 0,
      pourquoi: [r`L'investissement inclut les bâtiments, y compris les nouveaux logements.`, r`Piège : un ménage qui achète une voiture consomme ($C$), même si elle dure des années.`, r`Acheter des actions est un placement financier, pas l'achat d'un bien nouvellement produit : ce n'est pas $I$.`, r`Acheté par un ménage, c'est de la consommation ($C$).`] },
    { id: 'co6', notion: 'composantes', enonce: r`Laquelle de ces dépenses de l'État est comptée dans $G$ ?`, choix: [r`l'achat d'ordinateurs pour les écoles publiques`, r`le versement des allocations chômage aux ménages`, r`le versement des pensions de retraite`], bonne: 0,
      pourquoi: [r`$G$ regroupe les dépenses du gouvernement sur les biens et services : ici un achat de biens.`, r`C'est un transfert : il est exclu de $G$, sinon il serait compté une seconde fois quand les ménages le dépensent.`, r`Une pension est un transfert, pas un achat de biens et services : elle est exclue de $G$.`] },
    { id: 'co7', notion: 'composantes', enonce: r`Dans un pays, la somme $C + I + G$ dépasse le PIB. Que peut-on dire de sa balance commerciale ?`, choix: [r`elle est en déficit`, r`elle est en excédent`, r`elle est équilibrée`, r`on ne peut rien dire sans $X$ et $M$ séparément`], bonne: 0,
      pourquoi: [r`Comme $Y = C + I + G + X - M$, si $C + I + G$ dépasse $Y$, c'est que $X - M$ est négatif : le pays importe plus qu'il n'exporte.`, r`Erreur de signe : il faut retirer quelque chose à $C + I + G$ pour retomber sur $Y$.`, r`Équilibrée, elle donnerait $Y = C + I + G$ exactement.`, r`Seule la différence $X - M$ compte dans $Y$ : son signe se déduit des autres composantes.`] },
    { id: 'co8', notion: 'composantes', enonce: r`Dans la plupart des pays, quelle composante constitue la plus grande part du PIB ?`, choix: [r`La consommation privée`, r`L'investissement`, r`Les dépenses du gouvernement`, r`Les exportations nettes`], bonne: 0,
      pourquoi: [r`C'est la diapositive du cours : dans la plupart des pays, la consommation privée constitue la plus grande part du PIB.`, r`C'est l'exception chinoise, pas la règle.`, r`Elles pèsent bien moins que la consommation.`, r`C'est un solde ($X - M$), en général petit, voire négatif.`] },
    { id: 'co9', notion: 'composantes', enonce: r`Laquelle de ces affirmations sur les composantes du PIB est <b>fausse</b> ?`, choix: [r`dans tous les pays, la consommation privée est la plus grande composante`, r`les dépenses du gouvernement excluent les transferts`, r`l'investissement comprend la production invendue`, r`les exportations nettes peuvent être négatives`], bonne: 0,
      pourquoi: [r`Fausse, à un mot près : la diapositive dit « dans la <b>plupart</b> des pays ». En Chine, l'investissement dépasse la consommation.`, r`Vraie : sinon ils seraient comptés deux fois.`, r`Vraie : ce sont les stocks.`, r`Vraie : c'est un déficit de la balance commerciale.`] },
    { id: 'co10', notion: 'composantes', enonce: r`De quoi dépend la contribution d'une composante de la demande à la croissance du PIB ?`, choix: [r`de sa variation et de sa part dans le PIB`, r`de sa seule part dans le PIB`, r`de sa seule variation en pourcentage`, r`de sa volatilité passée`], bonne: 0,
      pourquoi: [r`Contribution = variation de la composante × sa part dans le PIB. Une composante qui pèse peu peut compter beaucoup si elle varie fortement, comme l'investissement.`, r`Une composante qui pèse lourd mais bouge peu contribue peu : c'est le cas de la consommation, lissée par les ménages.`, r`Une forte variation d'une composante qui pèse très peu change peu le PIB : il faut la pondérer par sa part.`, r`La contribution d'une année dépend de ce qui se passe cette année-là, pas de la volatilité passée.`] },
    { id: 'co11', notion: 'composantes', enonce: r`Aux États-Unis en 2009, le PIB réel recule de 2,8 %. Quelle composante a le plus contribué à ce recul ?`, choix: ['L\'investissement, alors qu\'il pèse moins d\'un cinquième du PIB', 'La consommation, parce qu\'elle pèse environ 70 % du PIB', 'Les dépenses du gouvernement'], bonne: 0,
      pourquoi: [r`Contribution de $-3{,}52$ points, plus de trois fois celle de la consommation.`, r`Sa contribution n'est que de $-1{,}06$ point : elle pèse lourd, mais elle a peu varié.`, r`Elles ont contribué positivement : l'État a soutenu l'économie.`] },
    { id: 'co14', notion: 'composantes', enonce: r`Dans la demande agrégée $Y = C + I + G + X - M$, pourquoi soustrait-on les importations ?`, choix: [r`elles sont déjà comptées dans $C$, $I$ et $G$ : on les retire pour ne garder que la demande adressée à la production du pays`, r`parce que chaque importation détruit une production nationale du même montant, qu'il faut retirer`, r`parce que les importations sont une dépense de l'État envers l'étranger, déjà comptée dans $G$`], bonne: 0,
      pourquoi: [r`Un téléphone importé acheté par un ménage est dans $C$ ; sans $-M$, on compterait une production étrangère.`, r`Le cours ne dit pas cela : on retire $M$ pour une raison de comptabilité, pas parce que la production nationale baisse.`, r`Les importations peuvent être achetées par les ménages, les entreprises ou l'État : elles sont dans $C$, $I$ et $G$, pas seulement dans $G$.`] },
    { id: 'co12', notion: 'composantes', ouverte: true, enonce: r`Écrivez la décomposition du PIB par la dépense et définissez chacune de ses composantes.`,
      modele: r`$Y = C + I + G + X - M$. $C$ est la consommation : les dépenses sur les biens et services de consommation. $I$ est l'investissement : les dépenses sur les biens d'équipement nouvellement produits (équipements, bâtiments, et stocks, c'est-à-dire la production invendue). $G$ regroupe les dépenses du gouvernement sur les biens et services, sans les transferts, qui seraient sinon comptés en double. $X - M$ sont les exportations nettes, ou balance commerciale : les exportations moins les importations. Le total est aussi appelé demande agrégée.`,
      attendu: [r`La formule $Y = C + I + G + X - M$.`, r`$C$ : consommation ; $I$ : biens d'équipement, bâtiments, <b>stocks</b>.`, r`$G$ : achats de biens et services de l'État, <b>hors transferts</b> (double comptage).`, r`$X - M$ : exportations nettes ou <b>balance commerciale</b>.`] },
    { id: 'co13', notion: 'composantes', ouverte: true, enonce: r`Aux États-Unis, la consommation représente environ 70 % du PIB et l'investissement moins de 20 %. Expliquez pourquoi l'investissement a pourtant davantage contribué à la récession de 2009.`,
      modele: r`La contribution d'une composante à la croissance du PIB dépend de sa variation et de sa part dans le PIB. Une composante qui pèse peu peut donc compter beaucoup si elle varie fortement. En 2009, l'investissement américain s'effondre alors que la consommation baisse peu : comme le dit le cours, l'effet de l'investissement sur le PIB est environ trois fois plus large que celui de la consommation. L'investissement est beaucoup plus volatil que la consommation : les ménages cherchent à lisser leur consommation, alors que les entreprises ajustent leurs projets d'investissement aux chocs et à leurs anticipations de demande future.`,
      attendu: [r`Le mécanisme : la contribution dépend de la <b>variation</b> de la composante et de sa <b>part</b> dans le PIB.`, r`L'idée du cours : l'effet de l'investissement est environ <b>trois fois plus large</b> que celui de la consommation.`, r`La raison : l'investissement varie beaucoup plus que la consommation, que les ménages <b>lissent</b>.`] },

    /* ---------- Chocs, auto-assurance, co-assurance ---------- */
    { id: 'ch1', notion: 'chocs', enonce: r`En économie, un choc est :`, choix: [r`un évènement inattendu qui engendre une fluctuation du PIB`, r`une baisse du revenu annoncée longtemps à l'avance`, r`une hausse du niveau général des prix`, r`une variation saisonnière de la production`], bonne: 0,
      pourquoi: [r`Par exemple un climat extrême ou une guerre.`, r`Un choc est par définition inattendu.`, r`C'est l'inflation.`, r`Une variation saisonnière est prévisible : ce n'est pas un choc.`] },
    { id: 'ch2', notion: 'chocs', enonce: r`Dans un pays, la part de l'agriculture dans l'économie diminue fortement au fil des décennies. Qu'est-ce que cela change pour l'effet d'une sécheresse sur le PIB ?`, choix: [r`elle pèse moins : une même chute agricole retire moins de croissance au PIB`, r`elle pèse plus : l'agriculture, devenue plus rare, a plus de valeur dans le PIB`, r`rien : l'agriculture reste plus volatile que le PIB, quel que soit son poids`], bonne: 0,
      pourquoi: [r`La contribution d'un secteur à la croissance dépend de sa variation et de sa part : avec une part plus faible, la même chute pèse moins sur le PIB. C'est le cas de l'Inde depuis 1960.`, r`Le poids dans le PIB est une part de la production, pas une rareté.`, r`La volatilité de l'agriculture ne dit pas son <b>poids</b> : c'est le poids qui a changé.`] },
    { id: 'durli1', notion: 'lissage', enonce: r`Qu'est-ce qui distingue la réaction d'un ménage qui lisse sa consommation face à un choc permanent et face à un choc transitoire ?`, choix: [r`permanent : il réajuste sa consommation de long terme ; transitoire : il ne la change pas`, r`permanent : il ne la change pas ; transitoire : il réajuste sa consommation de long terme`, r`dans les deux cas, il réajuste sa consommation de long terme`, r`dans les deux cas, il ne change pas sa consommation de long terme`], bonne: 0,
      pourquoi: [r`C'est la diapositive : réajuster la consommation de long terme si le choc est permanent, ne pas la changer s'il est transitoire.`, r`Tu as inversé les deux cas.`, r`Un choc transitoire change très peu le revenu de toute une vie : pas besoin de réajuster.`, r`Face à un choc permanent, il ne pourrait pas emprunter indéfiniment : il doit réajuster.`] },
    { id: 'ch3', notion: 'chocs', enonce: r`L'auto-assurance consiste à :`, choix: ['épargner et emprunter, sans mettre les autres ménages à contribution', 'compter sur l\'aide de sa famille et de ses voisins', 'recevoir une allocation financée par l\'impôt'], bonne: 0,
      pourquoi: [r`Le ménage se protège seul, avec son épargne ou le crédit.`, r`C'est de la co-assurance informelle.`, r`C'est de la co-assurance organisée par le gouvernement.`] },
    { id: 'ch4', notion: 'chocs', enonce: r`Laquelle de ces associations entre une stratégie face aux chocs et un exemple est <b>fausse</b> ?`, choix: [r`auto-assurance : les allocations chômage financées par l'impôt`, r`auto-assurance : épargner les bonnes années pour les mauvaises`, r`co-assurance : l'entraide entre voisins après une mauvaise récolte`, r`co-assurance : le soutien du gouvernement à ceux qui perdent leur emploi`], bonne: 0,
      pourquoi: [r`Fausse : les allocations chômage regroupent les ressources de nombreux ménages via l'État. C'est de la <b>co</b>-assurance.`, r`Vraie : épargner pour soi n'implique pas les autres ménages.`, r`Vraie : c'est la co-assurance par un réseau social, fondée sur la confiance et la réciprocité.`, r`Vraie : la diapositive cite le soutien d'un réseau social <b>ou du gouvernement</b>.`] },
    { id: 'ch5', notion: 'chocs', enonce: r`Quand un choc défavorable touche tous les ménages en même temps, la co-assurance est :`, choix: [r`moins efficace, mais encore plus nécessaire`, r`plus efficace, car tout le monde est concerné`, r`moins efficace, et donc moins nécessaire`, r`inutile, car chacun peut s'auto-assurer`], bonne: 0,
      pourquoi: [r`Peu de ménages sont épargnés pour aider les autres, alors que le besoin d'aide est maximal. Ce résultat est contre-intuitif : c'est pour cela qu'il est au cours.`, r`Si tout le monde est touché, il reste peu de ménages en mesure d'aider.`, r`La première moitié est juste, la seconde non : c'est justement à ces moments qu'elle est le plus nécessaire.`, r`L'auto-assurance a ses propres limites, et la survie de la communauté exige l'entraide.`] },
    { id: 'ch6', notion: 'chocs', enonce: r`Selon le cours, que reflète le recours des ménages à l'auto-assurance et à la co-assurance ?`, choix: [r`qu'ils préfèrent lisser leur consommation et qu'ils sont, dans une certaine mesure, altruistes`, r`qu'ils cherchent à maximiser leur revenu et qu'ils se méfient des autres ménages`, r`qu'ils sont contraints par le crédit et qu'ils manquent de volonté`, r`qu'ils préfèrent le présent au futur et qu'ils ne regrettent pas leurs choix`], bonne: 0,
      pourquoi: [r`C'est la phrase de la diapositive : ces stratégies reflètent la préférence pour le lissage et une part d'altruisme.`, r`Ces stratégies ne changent pas le revenu, elles répartissent la consommation ; et la co-assurance repose sur la confiance.`, r`Ce sont des <b>limites</b> au lissage, pas ce que révèlent ces stratégies.`, r`C'est la description de l'impatience, sans lien avec l'assurance contre les chocs.`] },
    { id: 'ch7', notion: 'chocs', enonce: r`Dans les économies agraires du passé, sur quoi reposait la co-assurance ?`, choix: [r`la confiance, la réciprocité et l'altruisme`, r`des contrats vendus par des assureurs privés`, r`les allocations versées par l'État`, r`l'emprunt auprès des banques du village`], bonne: 0,
      pourquoi: [r`Ce sont des normes sociales : on aide ceux qui nous ont aidés, et on compte sur eux en retour.`, r`C'est un mécanisme des économies modernes, pas des sociétés agraires du passé.`, r`La co-assurance par l'impôt est récente, surtout dans les pays riches.`, r`Emprunter, c'est de l'auto-assurance, pas de la co-assurance.`] },
    { id: 'ch8', notion: 'chocs', enonce: r`Vrai ou faux : selon le cours, l'alternance de bonnes et de mauvaises périodes concerne les sociétés industrialisées, mais pas les sociétés agraires.`, choix: [r`Faux : elle est vraie pour les deux types de sociétés`, r`Vrai : les sociétés agraires ne connaissent pas de cycle`, r`Vrai : dans les sociétés agraires, seuls les ménages subissent des chocs`], bonne: 0,
      pourquoi: [r`La diapositive : les économies alternent entre de bonnes et de mauvaises périodes, et c'est tout aussi vrai pour les sociétés industrialisées que pour les sociétés agraires.`, r`Les sociétés agraires subissent des climats aléatoires : leurs récoltes, donc leur production, fluctuent.`, r`Une sécheresse frappe toute l'économie agraire en même temps : c'est un choc à l'économie, pas seulement au ménage.`] },
    { id: 'ch9', notion: 'chocs', ouverte: true, enonce: r`Distinguez l'auto-assurance et la co-assurance. Donnez un exemple de chacune.`,
      modele: r`Ce sont les deux stratégies des ménages face à un choc qui touche leur ménage. L'auto-assurance consiste à épargner et emprunter pour maintenir sa consommation : les autres ménages ne sont pas concernés. Exemple : une famille épargne après une bonne récolte pour tenir une mauvaise année. La co-assurance repose sur le soutien d'un réseau social ou du gouvernement : les ménages épargnés aident ceux qui sont touchés. Exemple : l'entraide entre voisins, ou les allocations chômage financées par l'impôt. Ces stratégies montrent que les ménages préfèrent lisser leur consommation et qu'ils sont, dans une certaine mesure, altruistes.`,
      attendu: [r`Auto-assurance : <b>épargner et emprunter</b>, seul.`, r`Co-assurance : soutien d'un <b>réseau social</b> ou du <b>gouvernement</b>.`, r`Un exemple correct pour chacune.`, r`Ce qu'elles révèlent : préférence pour le lissage, altruisme.`] },
    { id: 'ch10', notion: 'chocs', ouverte: true, enonce: r`Expliquez pourquoi la co-assurance est moins efficace, mais plus nécessaire, quand un choc frappe toute l'économie.`,
      modele: r`La co-assurance fonctionne quand les ménages épargnés par un choc aident ceux qui sont touchés. Si une sécheresse ou une inondation frappe tout le monde en même temps, il reste peu de ménages en mesure d'aider : la co-assurance est moins efficace. Mais c'est à ce moment qu'elle est la plus nécessaire, car la survie de la communauté exige que les moins touchés aident les plus touchés. C'est pourquoi les économies agraires du passé, soumises à des climats aléatoires, pratiquaient une co-assurance fondée sur la confiance, la réciprocité et l'altruisme.`,
      attendu: [r`Moins efficace : tous les ménages sont touchés <b>en même temps</b>, peu peuvent aider.`, r`Plus nécessaire : le besoin d'aide est maximal (survie de la communauté).`, r`Les normes qui la soutiennent : <b>confiance, réciprocité, altruisme</b>.`] },

    /* ---------- Lissage de la consommation ---------- */
    { id: 'li1', notion: 'lissage', enonce: r`Lisser sa consommation, c'est :`, choix: [r`garder une consommation stable alors que le revenu fluctue`, r`consommer chaque période exactement son revenu`, r`réduire sa consommation un peu plus chaque année`, r`épargner tout revenu supérieur à la moyenne nationale`], bonne: 0,
      pourquoi: [r`Le ménage épargne quand son revenu est haut et emprunte ou puise dans son épargne quand il est bas.`, r`C'est le contraire : la consommation suivrait alors toutes les fluctuations du revenu.`, r`Lisser ne veut pas dire réduire, mais stabiliser.`, r`Le lissage se juge par rapport au revenu du ménage dans le temps, pas à une moyenne nationale.`] },
    { id: 'li2', notion: 'lissage', enonce: r`Selon le cours, sur quoi les ménages s'appuient-ils pour faire leurs projets de consommation ?`, choix: [r`sur leurs anticipations du futur`, r`sur leur seul revenu de l'année en cours`, r`sur la consommation des autres ménages`, r`sur le niveau général des prix de l'année passée`], bonne: 0,
      pourquoi: [r`La diapositive : les ménages font des projets de consommation s'appuyant sur leurs anticipations du futur, et réagissent aux chocs.`, r`Ce serait l'absence de lissage : la consommation suivrait le revenu courant.`, r`Le cours ne fait pas dépendre le lissage de la consommation des voisins.`, r`Le cours parle du revenu futur anticipé, pas des prix passés.`] },
    { id: 'li3', notion: 'lissage', enonce: r`Vrai ou faux : selon le cours, le lissage de la consommation stabilise toujours l'économie.`, choix: [r`Faux : il la stabilise, mais il a des limites et peut amplifier un choc`, r`Vrai : c'est une source fondamentale de stabilisation`, r`Faux : il amplifie toujours les chocs initiaux`], bonne: 0,
      pourquoi: [r`Un seul mot pose problème : « toujours ». Le lissage est une source fondamentale de stabilisation, mais il ne peut pas toujours stabiliser l'économie (contraintes de crédit, volonté défaillante, co-assurance limitée).`, r`C'est la première moitié de la diapositive. La seconde ajoute qu'il a ses limites et peut amplifier le choc initial.`, r`Trop fort dans l'autre sens : le lissage reste une source de stabilisation.`] },
    { id: 'li4', notion: 'lissage', enonce: r`Dans le graphique du cycle de vie, que fait la personne en début de carrière, quand son revenu est faible et qu'elle anticipe une promotion ?`, choix: ['Elle emprunte', 'Elle épargne', 'Elle consomme exactement son revenu'], bonne: 0,
      pourquoi: [r`Elle avance sa consommation future grâce au crédit : sa consommation dépasse son revenu.`, r`Elle épargnera plus tard, après la promotion, pour rembourser et préparer sa retraite.`, r`Ce serait le cas sans lissage. Ici sa consommation est au-dessus de son revenu.`] },
    { id: 'li5', notion: 'lissage', enonce: r`Dans le graphique du cycle de vie, la consommation de la personne augmente avant son revenu. Qu'est-ce que cela suppose ?`, choix: [r`qu'elle anticipe sa promotion et qu'elle peut emprunter`, r`qu'elle est contrainte par le crédit`, r`qu'elle manque de volonté et consomme trop tôt`], bonne: 0,
      pourquoi: [r`Elle ajuste son niveau de vie à l'avance : il faut prévoir le revenu futur et pouvoir emprunter en attendant.`, r`Un ménage contraint ne peut pas avancer sa consommation : elle suivrait son revenu.`, r`Consommer avant une hausse de revenu prévue fait partie d'un plan de lissage, pas d'un échec de la volonté.`] },
    { id: 'li6', notion: 'lissage', enonce: r`Pourquoi les ménages préfèrent-ils lisser leur consommation plutôt que de consommer beaucoup une année et peu l'année suivante ?`, choix: [r`la consommation a des rendements marginaux décroissants`, r`lisser augmente leur revenu total sur l'ensemble de leur vie`, r`les banques ne prêtent qu'aux ménages à consommation stable`, r`le lissage leur évite de payer des intérêts`], bonne: 0,
      pourquoi: [r`Le dixième repas de la journée apporte moins que le premier : un montant intermédiaire à chaque période vaut mieux que beaucoup un jour et peu un autre.`, r`Lisser ne change pas le revenu de toute une vie : cela répartit la consommation dans le temps.`, r`Le cours ne lie pas le crédit à la stabilité de la consommation ; le crédit est au contraire un outil du lissage.`, r`Lisser suppose souvent d'emprunter, donc parfois de payer des intérêts.`] },
    { id: 'li7', notion: 'lissage', enonce: r`Tous les ménages d'un pays lissent leur consommation et peuvent emprunter. Une mauvaise année fait baisser temporairement leurs revenus. Que deviennent les ventes des entreprises ?`, choix: [r`elles baissent peu : la consommation dépend du revenu de long terme, et le choc est amorti`, r`elles baissent autant que les revenus`, r`elles augmentent, car les ménages empruntent pour consommer plus qu'avant`], bonne: 0,
      pourquoi: [r`Un choc temporaire change très peu le revenu de toute une vie : la demande bouge peu. C'est pourquoi le lissage stabilise l'économie.`, r`C'est ce qui arrive quand les ménages <b>ne peuvent pas</b> lisser : le choc se diffuse.`, r`Ils empruntent pour <b>maintenir</b> leur consommation, pas pour l'augmenter.`] },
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
    { id: 'lm2', notion: 'limites', enonce: r`Lequel de ces ménages subit une contrainte de crédit ?`, choix: [r`un jeune couple sans patrimoine à qui la banque refuse un prêt, alors qu'il sera promu l'an prochain`, r`un ménage qui pourrait épargner pour ses vieux jours, mais n'arrive jamais à s'y tenir`, r`un ménage dont la famille ne peut pas l'aider financièrement après un licenciement`], bonne: 0,
      pourquoi: [r`Une limite à la quantité qu'il peut emprunter : il ne peut pas avancer sa consommation.`, r`C'est la volonté défaillante : rien à voir avec le crédit.`, r`C'est la co-assurance limitée.`] },
    { id: 'lm3', notion: 'limites', enonce: r`Un ménage contraint par le crédit apprend que son revenu augmentera dans un an. Sa consommation :`, choix: ['n\'augmente que lorsque le revenu augmente effectivement', 'augmente dès l\'annonce', 'baisse jusqu\'à la hausse du revenu'], bonne: 0,
      pourquoi: [r`Il ne peut pas emprunter : il doit attendre que le revenu arrive pour ajuster son niveau de vie.`, r`Il faudrait pouvoir emprunter. C'est ce que fait le ménage non contraint.`, r`Rien ne l'oblige à réduire sa consommation : son revenu actuel est inchangé.`] },
    { id: 'lm4', notion: 'limites', enonce: r`Un ménage qui peut emprunter librement apprend que son revenu augmentera dans un an. S'il lisse, sa consommation :`, choix: ['augmente dès l\'annonce, grâce à l\'emprunt', 'augmente seulement quand le revenu arrive', 'reste inchangée pour toujours'], bonne: 0,
      pourquoi: [r`Il emprunte en attendant la hausse, puis rembourse.`, r`C'est le comportement du ménage contraint par le crédit.`, r`Une hausse durable du revenu justifie une consommation de long terme plus élevée.`] },
    { id: 'lm5', notion: 'limites', enonce: r`Un ménage qui manque de volonté apprend que son revenu va baisser. Que fait-il ?`, choix: ['Il ne réagit pas et garde une consommation élevée jusqu\'à la baisse du revenu', r`Il se met à épargner dès l'annonce, pour amortir la baisse à venir`, r`Il emprunte dès l'annonce pour consommer davantage avant la baisse`], bonne: 0,
      pourquoi: [r`Il consomme tout son revenu présent, puis sa consommation chute avec son revenu. Il pourrait le regretter.`, r`C'est ce que fait le ménage qui lisse : il épargne pour maintenir sa consommation plus tard.`, r`Le manque de volonté décrit ici une absence de réaction, pas un endettement supplémentaire.`] },
    { id: 'lm6', notion: 'limites', enonce: r`Qu'est-ce qui distingue le manque de volonté de l'impatience ?`, choix: ['Le manque de volonté entraîne des regrets par la suite, pas l\'impatience', 'L\'impatience entraîne des regrets par la suite, pas le manque de volonté', 'Rien : ce sont deux mots pour la même chose'], bonne: 0,
      pourquoi: [r`Celui qui manque de volonté ne tient pas un plan qu'il sait bénéfique, et le regrette.`, r`C'est l'inverse : l'impatient préfère le présent sans le regretter ensuite.`, r`Le manuel les distingue justement par le regret.`] },
    { id: 'lm7', notion: 'limites', enonce: r`Dans une expérience, beaucoup de salariés disent qu'ils mangeront des fruits la semaine suivante ; le jour venu, bien moins le font. Cette expérience illustre :`, choix: [r`la volonté défaillante`, r`les contraintes de crédit`, r`la co-assurance limitée`, r`l'impatience`], bonne: 0,
      pourquoi: [r`On planifie quelque chose de bénéfique, puis on ne le fait pas le moment venu. Il en va de même pour l'épargne.`, r`Personne n'a besoin d'emprunter pour manger un fruit.`, r`L'expérience porte sur un choix individuel, pas sur l'entraide.`, r`Piège : l'impatient préfère le présent sans regretter. Ici, on a un plan qu'on ne tient pas : c'est la volonté défaillante.`] },
    { id: 'lm8', notion: 'limites', enonce: r`En 2009, la production allemande chute fortement, mais la consommation se maintient et le chômage ne monte presque pas. Quel mécanisme l'explique ?`, choix: [r`la réduction des heures de travail plutôt que des licenciements : une forme de co-assurance`, r`l'auto-assurance : les ménages ont emprunté, ce qui a contourné les contraintes de crédit`, r`la confiance des entreprises, qui ont continué d'investir malgré la crise`, r`la baisse des prix, qui a soutenu le pouvoir d'achat des ménages`], bonne: 0,
      pourquoi: [r`Après une décision du gouvernement et des accords entre entreprises et salariés, on réduit les heures au lieu de licencier : la perte est partagée.`, r`Le cours n'explique pas le cas allemand par l'emprunt des ménages, mais par le partage des heures.`, r`En 2009, la confiance et l'investissement plongent, y compris en zone euro.`, r`Le cours n'invoque pas les prix pour ce cas : il s'agit du partage du travail.`] },
    { id: 'lm9', notion: 'limites', enonce: r`Dans une ville, la moitié des ménages est contrainte par le crédit. Une usine ferme et ses salariés perdent leur revenu. Que prévoit le cours ?`, choix: [r`les ménages contraints réduisent leur consommation autant que leur revenu : les commerces vendent moins et le choc se diffuse`, r`les ménages lissent en empruntant, si bien que la ville ne ressent presque rien`, r`le choc reste limité aux salariés de l'usine, puisque les autres ménages n'ont pas perdu de revenu`], bonne: 0,
      pourquoi: [r`Quand on ne peut pas lisser, la consommation suit le revenu : la baisse frappe les familles qui produisaient ces biens. Le choc est amplifié.`, r`C'est justement ce que la contrainte de crédit empêche.`, r`La baisse de leurs achats devient une baisse de revenu pour d'autres familles.`] },
    { id: 'lm10', notion: 'limites', enonce: r`Un ménage est à la fois contraint par le crédit et sujet au manque de volonté. Sa consommation :`, choix: ['suit exactement son revenu', 'est parfaitement lisse', 'dépasse toujours son revenu'], bonne: 0,
      pourquoi: [r`Contraint, il ne peut pas emprunter. Sans volonté, il n'épargne pas. Il consomme donc son revenu à chaque période.`, r`Il lui manque les deux outils du lissage : l'emprunt et l'épargne.`, r`Pour consommer plus que son revenu, il faudrait emprunter ou avoir épargné.`] },
    { id: 'lm11', notion: 'limites', ouverte: true, enonce: r`Un ménage apprend que son revenu augmentera dans un an. Comparez la réaction d'un ménage qui peut emprunter et celle d'un ménage contraint par le crédit.`,
      modele: r`Les deux ménages ont la même trajectoire de revenu. Le ménage qui peut emprunter lisse sa consommation : elle augmente dès l'annonce. Il emprunte en attendant la hausse, puis rembourse sa dette une fois le revenu arrivé. Le ménage contraint par le crédit ne peut pas emprunter : sa consommation reste égale à son revenu et n'augmente que lorsque le revenu augmente effectivement. Une contrainte de crédit est une limite à la capacité d'emprunt ; le ménage qui ne peut pas s'ajuster est lésé.`,
      attendu: [r`Ménage non contraint : la consommation monte <b>dès l'annonce</b>, par l'emprunt, puis il rembourse.`, r`Ménage contraint : la consommation ne monte qu'<b>à l'arrivée du revenu</b>.`, r`La définition : contrainte de crédit = limite à la capacité d'emprunt.`] },
    { id: 'lm12', notion: 'limites', ouverte: true, enonce: r`Citez les trois limites au lissage de la consommation et expliquez pourquoi elles peuvent amplifier un choc.`,
      modele: r`Les trois limites sont les contraintes de crédit (le ménage ne peut pas emprunter assez), la volonté défaillante (il pourrait épargner mais ne tient pas son plan) et la co-assurance limitée (il ne reçoit pas assez de soutien de ses proches ou de l'État). À cause d'elles, une baisse de revenu entraîne chez de nombreux ménages une baisse de consommation de même ampleur. Les biens qu'ils n'achètent plus étaient produits et vendus par d'autres familles, dont le revenu baisse à son tour. Le choc initial se diffuse et peut être amplifié, au lieu d'être amorti par le lissage.`,
      attendu: [r`Les trois limites : <b>contraintes de crédit</b>, <b>volonté défaillante</b>, <b>co-assurance limitée</b>.`, r`La consommation baisse alors <b>autant que le revenu</b>.`, r`La diffusion : moins d'achats, donc moins de revenu pour d'autres familles ; le choc est amplifié.`] },

    /* ---------- Investissement et jeu de coordination ---------- */
    { id: 'iv1', notion: 'investissement', enonce: r`Par rapport aux ménages avec leur consommation, les entreprises avec leur investissement :`, choix: [r`ne cherchent pas à lisser : elles l'ajustent aux chocs, temporaires comme permanents, pour maximiser leurs profits`, r`lissent de la même façon, en empruntant pendant les mauvaises années pour maintenir leurs projets`, r`ne réagissent qu'aux chocs permanents, comme un ménage qui lisse, et ignorent les chocs temporaires`], bonne: 0,
      pourquoi: [r`Une machine se reporte, un repas non : l'investissement est concentré dans les périodes où les entreprises voient des occasions de profit.`, r`C'est l'erreur à éviter : les entreprises ne lissent pas leur investissement.`, r`C'est le comportement du ménage qui lisse. Les entreprises ajustent leurs projets aux chocs temporaires aussi.`] },
    { id: 'duriv1', notion: 'investissement', enonce: r`Vrai ou faux : la composante qui pèse le plus dans le PIB est toujours celle qui contribue le plus à ses variations.`, choix: [r`Faux : une petite composante très volatile peut contribuer davantage`, r`Vrai : la contribution est proportionnelle à la part dans le PIB`, r`Faux : c'est toujours l'investissement qui contribue le plus`], bonne: 0,
      pourquoi: [r`La contribution dépend de la variation et de la part. Aux États-Unis, la consommation pèse environ 70 % du PIB, mais l'effet de l'investissement est trois fois plus large.`, r`La contribution dépend aussi de la variation : la consommation, lissée, varie peu.`, r`Souvent, pas toujours : « toujours » rend l'affirmation fausse.`] },
    { id: 'iv2', notion: 'investissement', enonce: r`Pourquoi l'investissement peut-il chuter avant même que la demande actuelle ait baissé ?`, choix: [r`il dépend des anticipations de demande future : des entreprises pessimistes reportent leurs projets`, r`parce que les entreprises lissent leur investissement, comme les ménages leur consommation`, r`parce que l'investissement suit exactement les ventes de l'année en cours`], bonne: 0,
      pourquoi: [r`Les décisions d'investissement reposent sur les anticipations ; un achat de machine se reporte facilement.`, r`Faux : les entreprises ne lissent pas leur investissement, elles l'ajustent aux chocs.`, r`Si c'était le cas, il ne pourrait pas chuter avant les ventes.`] },
    { id: 'iv3', notion: 'investissement', enonce: r`Lu à l'envers, le cercle vertueux du cours devient un cercle vicieux. Quel enchaînement est correct ?`, choix: [r`demande anticipée faible, pas d'investissement ni d'embauche, dépense plus faible, demande effectivement faible`, r`demande faible, les entreprises investissent pour relancer leurs ventes, demande accrue`, r`investissement faible, forte utilisation des capacités, profits élevés`], bonne: 0,
      pourquoi: [r`Le pessimisme se confirme tout seul : la demande faible anticipée devient réelle.`, r`Les entreprises n'investissent pas pour relancer la demande : elles investissent quand elles anticipent une forte demande.`, r`Une forte utilisation des capacités suit une demande <b>forte</b> : c'est le cercle vertueux.`] },
    { id: 'iv4', notion: 'investissement', enonce: r`Dans le jeu de coordination de l'investissement, qu'est-ce qu'une meilleure réponse ?`, choix: [r`la stratégie qui rapporte le plus à une entreprise, étant donné le choix de l'autre`, r`la stratégie qui rapporte le plus aux deux entreprises réunies`, r`la stratégie qui rapporte le plus, quel que soit le choix de l'autre`, r`la stratégie choisie par l'entreprise qui décide la première`], bonne: 0,
      pourquoi: [r`La diapositive : l'investissement choisi est une meilleure réponse au choix de l'autre. Ici, la meilleure réponse est de faire comme l'autre.`, r`Ce qui rapporte le plus aux deux ensemble renvoie à l'efficacité au sens de Pareto, pas à la meilleure réponse.`, r`Piège : c'est la définition d'une stratégie <b>dominante</b>. Le jeu n'en a pas.`, r`Les décisions sont simultanées : aucune entreprise ne joue en premier.`] },
    { id: 'iv5', notion: 'investissement', enonce: r`Dans ce jeu (100/100 si les deux investissent, 10/10 si aucune, $-40$ pour celle qui investit seule et 80 pour l'autre), combien y a-t-il d'équilibres de Nash ?`, choix: ['Deux : les deux investissent, ou aucune n\'investit', 'Un seul : les deux investissent', 'Aucun'], bonne: 0,
      pourquoi: [r`Dans les deux cas, aucune entreprise ne gagne à changer seule de décision.`, r`(Ne pas investir, Ne pas investir) est aussi un équilibre : en investissant seule, une entreprise passerait de 10 à $-40$.`, r`Il y en a deux, sur la diagonale du tableau.`] },
    { id: 'iv6', notion: 'investissement', enonce: r`Dans ce même jeu, une entreprise a-t-elle une stratégie dominante ?`, choix: ['Non : sa meilleure réponse dépend du choix de l\'autre', r`Oui : investir, car cela rapporte 100 si l'autre investit`, r`Oui : ne pas investir, car on évite ainsi toute perte`], bonne: 0,
      pourquoi: [r`Si l'autre investit, il vaut mieux investir. Si l'autre n'investit pas, il vaut mieux ne pas investir.`, r`Investir seule fait perdre 40 : ce n'est pas toujours le meilleur choix.`, r`Si l'autre investit, on gagne 100 en investissant contre 80 sinon.`] },
    { id: 'iv7', notion: 'investissement', enonce: r`La situation où aucune des deux entreprises n'investit (10 chacune) est :`, choix: ['un équilibre de Nash, mais pas Pareto-efficace', 'Pareto-efficace, mais pas un équilibre de Nash', 'ni un équilibre de Nash, ni Pareto-efficace'], bonne: 0,
      pourquoi: [r`Personne n'a intérêt à dévier seul, et pourtant les deux gagneraient plus (100) en investissant ensemble.`, r`C'est l'inverse : c'est un équilibre, et il existe une situation meilleure pour les deux.`, r`C'est bien un équilibre de Nash : investir seule ferait passer de 10 à $-40$.`] },
    { id: 'iv8', notion: 'investissement', enonce: r`Dans le jeu du cours, les deux entreprises sont à l'équilibre où aucune n'investit (10 chacune). Qu'est-ce qui peut les faire passer à l'équilibre où les deux investissent (100 chacune) ?`, choix: [r`que chacune croie que l'autre va investir : la confiance coordonne les décisions`, r`rien : un équilibre de Nash est stable, on ne peut jamais en sortir`, r`que chacune investisse sans se soucier de l'autre, puisque investir est sa stratégie dominante`], bonne: 0,
      pourquoi: [r`Investir est la meilleure réponse si l'autre investit. Il faut donc que chacune y croie : c'est le rôle de la confiance des entreprises.`, r`Un équilibre de Nash est stable tant que chacun s'attend à ce que l'autre ne bouge pas. Si les anticipations changent, on peut passer à l'autre équilibre.`, r`Il n'y a pas de stratégie dominante : investir seule rapporte −40, moins que 10.`] },
    { id: 'iv9', notion: 'investissement', enonce: r`Dans les pays riches, quel classement du plus volatil au moins volatil est correct ?`, choix: [r`Investissement, PIB, consommation`, r`Consommation, PIB, investissement`, r`PIB, investissement, consommation`, r`Investissement, consommation, PIB`], bonne: 0,
      pourquoi: [r`L'investissement fluctue plus que le PIB, et la consommation, lissée, fluctue moins.`, r`Ordre inversé : la consommation est la plus stable.`, r`L'investissement est plus volatil que le PIB.`, r`La consommation, lissée par les ménages, est moins volatile que le PIB.`] },
    { id: 'iv10', notion: 'investissement', enonce: r`Selon le cours, pourquoi les dépenses gouvernementales sont-elles moins volatiles que l'investissement ?`, choix: [r`elles ne dépendent pas de la confiance des entreprises`, r`elles dépendent de la demande des pays étrangers`, r`elles sont lissées par les ménages`, r`elles suivent le cycle des marchés à l'export`], bonne: 0,
      pourquoi: [r`C'est la diapositive « Autres composants du PIB ».`, r`Ce sont les exportations qui dépendent de la demande étrangère.`, r`Les ménages lissent leur propre consommation, pas les dépenses de l'État.`, r`C'est ce que le cours dit des exportations.`] },
    { id: 'iv11', notion: 'investissement', enonce: r`La zone euro entre en récession. Que prévoit le cours pour les exportations des États-Unis vers la zone euro ?`, choix: [r`elles baissent : les exportations suivent le cycle des marchés à l'export`, r`elles augmentent : les entreprises européennes en difficulté laissent de la place aux américaines`, r`elles ne bougent pas : elles dépendent de la confiance des entreprises américaines`], bonne: 0,
      pourquoi: [r`Les exportations dépendent de la demande des pays étrangers : une récession chez les clients les fait reculer.`, r`Le cours lie les exportations à la demande étrangère, qui baisse en récession.`, r`La confiance des entreprises gouverne l'investissement ; les exportations suivent la demande étrangère.`] },
    { id: 'iv14', notion: 'investissement', enonce: r`D'après le cours, qu'est-ce qui rend les cycles économiques auto-entretenus ?`, choix: ['L\'avantage à coordonner l\'investissement entre entreprises', 'Le lissage de la consommation par les ménages', 'La stabilité des dépenses gouvernementales'], bonne: 0,
      pourquoi: [r`Chaque entreprise a intérêt à investir quand les autres investissent, et à s'abstenir quand elles s'abstiennent : l'optimisme comme le pessimisme se confirment tout seuls.`, r`Le lissage est au contraire une source de stabilisation : il amortit les chocs.`, r`Des dépenses stables n'entretiennent pas les fluctuations. Elles ne dépendent pas de la confiance des entreprises.`] },
    { id: 'iv12', notion: 'investissement', ouverte: true, enonce: r`Expliquez pourquoi la décision d'investir peut être vue comme un jeu de coordination. Appuyez-vous sur le jeu à deux entreprises du cours.`,
      modele: r`Deux entreprises choisissent en même temps d'investir ou non. Si les deux investissent, elles embauchent, la demande augmente et chacune fait un profit élevé. Si aucune n'investit, chacune fait un petit profit. Si une seule investit, elle perd de l'argent, car la demande ne suit pas, tandis que l'autre s'en sort bien. La meilleure réponse de chacune est de faire comme l'autre : il n'y a pas de stratégie dominante, et il y a deux équilibres de Nash. Celui où aucune n'investit n'est pas Pareto-efficace. C'est un jeu de coordination : pour atteindre le bon équilibre, les entreprises doivent croire que les autres investiront. C'est le rôle de la confiance des entreprises.`,
      attendu: [r`La structure des gains : profit le plus élevé si les deux investissent, faible si aucune n'investit, perte pour celle qui investit seule.`, r`La meilleure réponse est d'<b>imiter l'autre</b> : pas de stratégie dominante.`, r`<b>Deux équilibres de Nash</b>, dont l'un est Pareto-supérieur à l'autre.`, r`Le rôle de la <b>confiance des entreprises</b> pour se coordonner.`] },
    { id: 'iv13', notion: 'investissement', ouverte: true, enonce: r`Pourquoi l'investissement est-il plus volatil que la consommation et que le PIB ?`,
      modele: r`Les ménages préfèrent lisser leur consommation, ce qui la rend stable. Les entreprises n'ont pas cette préférence : elles ajustent leurs investissements aux chocs pour maximiser leurs profits, et ces dépenses peuvent être reportées. Leurs décisions dépendent des anticipations de demande future : une demande forte entraîne une forte utilisation des capacités, donc de l'investissement, donc une demande accrue. Comme chaque entreprise a intérêt à investir quand les autres investissent, la confiance des entreprises les fait bouger ensemble et rend les cycles auto-entretenus. L'investissement est donc plus volatil que le PIB, lui-même plus volatil que la consommation dans les pays riches.`,
      attendu: [r`Les ménages <b>lissent</b>, les entreprises <b>non</b> (maximisation du profit).`, r`Le rôle des <b>anticipations de demande</b> et de l'utilisation des capacités (cercle vertueux ou vicieux).`, r`La <b>coordination</b> par la confiance des entreprises : cycles auto-entretenus.`] },

    /* ---------- Inflation ---------- */
    { id: 'inf1', notion: 'inflation', enonce: r`En un an, le prix du chocolat augmente de 10 %, tandis que le prix du panier représentatif ne bouge pas. Y a-t-il de l'inflation ?`, choix: [r`non : seul un prix relatif a changé, pas le niveau général des prix`, r`oui : un prix a augmenté`, r`non : c'est une déflation, puisque d'autres prix ont forcément baissé`], bonne: 0,
      pourquoi: [r`L'inflation est une hausse du niveau <b>général</b> des prix : c'est le prix du panier qu'il faut regarder.`, r`C'est l'exemple de la barre chocolatée : un prix qui monte peut seulement devenir plus cher par rapport au reste.`, r`Le panier coûte autant qu'avant : le niveau général des prix n'a pas baissé, donc pas de déflation.`] },
    { id: 'inf2', notion: 'inflation', enonce: r`La déflation est :`, choix: [r`une baisse du niveau général des prix`, r`une baisse du taux d'inflation, les prix continuant de monter`, r`une baisse du PIB réel`, r`une baisse du PIB nominal`], bonne: 0,
      pourquoi: [r`Les prix baissent : le taux d'inflation est négatif.`, r`Piège : une inflation qui passe de 5 % à 2 % n'est pas une déflation, les prix montent encore.`, r`Une baisse de la production est une récession (au sens du NBER).`, r`Le PIB nominal peut baisser parce que la production baisse, sans que les prix baissent.`] },
    { id: 'inf3', notion: 'inflation', enonce: r`Pourquoi l'IPC est-il calculé à partir d'un panier représentatif de biens et services ?`, choix: [r`pour suivre le coût de la vie des ménages`, r`pour mesurer la valeur de toute la production du pays`, r`pour suivre seulement les prix des biens importés`, r`pour comparer le PIB de différents pays`], bonne: 0,
      pourquoi: [r`L'inflation est une hausse du niveau <b>général</b> des prix : le panier reflète ce que les ménages achètent vraiment, d'où le « coût de la vie ».`, r`C'est le domaine du déflateur du PIB, qui suit les prix de la production domestique.`, r`L'IPC inclut les biens importés consommés par les ménages, mais aussi les biens produits dans le pays.`, r`C'est un usage du déflateur du PIB, selon la diapositive.`] },
    { id: 'inf4', notion: 'inflation', enonce: r`L'indice des prix à la consommation (IPC) mesure :`, choix: ['le niveau général des prix payés par les consommateurs, taxes sur la consommation comprises', r`le niveau des prix de toute la production réalisée dans le pays, exportations comprises`, r`le prix des seuls biens exportés, payés par les consommateurs des autres pays`], bonne: 0,
      pourquoi: [r`Il repose sur un panier représentatif de biens et services achetés par les ménages.`, r`C'est le déflateur du PIB.`, r`L'IPC exclut au contraire les produits exportés, qui sont consommés à l'étranger.`] },
    { id: 'inf5', notion: 'inflation', enonce: r`En un an, le PIB réel d'un pays ne change pas, mais son PIB nominal augmente. Que s'est-il passé ?`, choix: [r`le déflateur du PIB a augmenté`, r`le pays a produit davantage de biens et services`, r`les prix de la production domestique ont baissé`, r`l'IPC a forcément baissé`], bonne: 0,
      pourquoi: [r`Déflateur = PIB nominal ÷ PIB réel : si le nominal monte à réel constant, le niveau des prix de la production a augmenté.`, r`Si les quantités produites avaient augmenté, le PIB réel aurait augmenté.`, r`Des prix en baisse feraient au contraire baisser le PIB nominal à quantités égales.`, r`L'IPC suit les prix payés par les consommateurs ; rien ici n'indique qu'il ait baissé.`] },
    { id: 'inf6', notion: 'inflation', enonce: r`À quoi sert le déflateur du PIB, selon le cours ?`, choix: [r`à comparer le PIB de différentes années et de différents pays`, r`à mesurer le coût de la vie des ménages, taxes comprises`, r`à mesurer les prix des biens importés par les ménages`, r`à mesurer la variation du PIB nominal`], bonne: 0,
      pourquoi: [r`C'est le ratio du PIB nominal au PIB réel : il retire la hausse des prix, ce qui permet de comparer le PIB de différentes années et de différents pays.`, r`C'est le rôle de l'IPC, fondé sur un panier représentatif.`, r`Le déflateur du PIB exclut les importations : il suit les prix de la production domestique.`, r`Il sert justement à retirer l'effet des prix du PIB nominal, pas à mesurer ce dernier.`] },
    { id: 'inf7', notion: 'inflation', enonce: r`Qu'est-ce qui distingue le déflateur du PIB de l'IPC concernant le commerce extérieur ?`, choix: [r`le déflateur inclut les exportations et exclut les importations ; l'IPC, l'inverse`, r`le déflateur inclut les importations et exclut les exportations ; l'IPC, l'inverse`, r`les deux incluent les exportations et excluent les importations`, r`les deux excluent les exportations comme les importations`], bonne: 0,
      pourquoi: [r`Le déflateur suit les prix de ce qui est produit dans le pays ($C + I + G + X - M$) ; l'IPC suit ce que consomment les ménages, importations comprises.`, r`Tu as inversé les deux indices.`, r`L'IPC inclut les biens importés consommés par les ménages.`, r`Les exportations sont produites dans le pays : elles sont dans le déflateur.`] },
    { id: 'inf8', notion: 'inflation', enonce: r`Un pays importe tout son pétrole. Le prix du pétrole flambe. Quel indice de prix le reflète le plus directement ?`, choix: ['L\'IPC, car il inclut les biens importés consommés par les ménages', 'Le déflateur du PIB, car il inclut les importations', 'Aucun des deux : les importations ne sont dans aucun indice'], bonne: 0,
      pourquoi: [r`Le carburant fait partie du panier des ménages, qu'il soit importé ou non.`, r`Le déflateur du PIB exclut les importations : il suit les prix de la production domestique.`, r`L'IPC inclut les produits importés consommés par les ménages.`] },
    { id: 'inf9', notion: 'inflation', enonce: r`Le taux d'inflation passe de 2 % à −1 %. Que font les prix ?`, choix: [r`ils baissent d'environ 1 % : c'est une déflation`, r`ils baissent de 3 %, puisque l'inflation perd 3 points`, r`ils augmentent encore, mais moins vite`], bonne: 0,
      pourquoi: [r`Une inflation négative est une baisse du niveau général des prix : une déflation de 1 %.`, r`Tu confonds la variation du <b>taux</b> (−3 points) et la variation des <b>prix</b> (−1 %).`, r`Ce serait vrai pour une inflation qui baisse en restant positive. Sous 0, les prix baissent.`] },
    { id: 'inf10', notion: 'inflation', enonce: r`D'après le cours, l'inflation est généralement plus élevée :`, choix: [r`dans les pays pauvres que dans les pays riches`, r`dans les pays riches que dans les pays pauvres`, r`aujourd'hui que dans les années 1970`, r`pendant les récessions que pendant les expansions`], bonne: 0,
      pourquoi: [r`C'est la troisième tendance de la diapositive « Tendances de l'inflation ».`, r`C'est l'inverse.`, r`La tendance générale est à la baisse après les années 1970.`, r`Le prof écrit l'inverse : l'inflation est généralement plus basse pendant les récessions.`] },
    { id: 'inf11', notion: 'inflation', enonce: r`D'après la diapositive « Tendances de l'inflation », à quels moments l'inflation connaît-elle des augmentations prononcées ?`, choix: [r`pendant les crises économiques`, r`pendant les longues périodes de croissance régulière`, r`seulement dans les pays riches`, r`jamais depuis 1960 : elle n'a fait que baisser`], bonne: 0,
      pourquoi: [r`C'est la première tendance du cours : des augmentations prononcées pendant les crises économiques, par exemple après les chocs pétroliers des années 1970.`, r`Le cours associe les pics d'inflation aux crises, pas aux périodes calmes.`, r`L'inflation est au contraire généralement plus élevée dans les pays pauvres.`, r`La baisse générale ne commence qu'après les années 1970, qui ont connu des pics très élevés.`] },
    { id: 'inf14', notion: 'inflation', enonce: r`Le prof écrit que l'inflation est généralement plus basse pendant les récessions. Laquelle de ces situations fait exception ?`, choix: [r`un choc pétrolier qui provoque à la fois une récession et une forte hausse des prix`, r`une récession qui s'accompagne d'un chômage record et de prix en baisse`, r`une récession qui s'accompagne d'un chômage élevé et d'une inflation faible`, r`une expansion qui s'accompagne d'une inflation qui augmente`], bonne: 0,
      pourquoi: [r`Après un choc pétrolier, crise et forte inflation vont ensemble : c'est l'exception à la règle, comme au Royaume-Uni au milieu des années 1970.`, r`C'est l'illustration de la règle : chômage élevé, inflation très faible, voire négative (les années 1930).`, r`Récession et inflation basse : la règle est respectée.`, r`La règle porte sur les récessions ; une expansion avec plus d'inflation est cohérente avec elle.`] },
    { id: 'inf15', notion: 'inflation', enonce: r`Parmi ces tendances de l'inflation dans le monde depuis 1960, laquelle figure sur la diapositive « Tendances de l'inflation » ?`, choix: ['Une tendance générale à la baisse après les années 1970', 'Une tendance générale à la hausse après les années 1970', 'Une inflation généralement plus élevée dans les pays riches que dans les pays pauvres'], bonne: 0,
      pourquoi: [r`Les trois tendances du cours : des augmentations prononcées pendant les crises économiques, une tendance générale à la baisse après les années 1970, une inflation généralement plus élevée dans les pays pauvres.`, r`C'est l'inverse : les années 1970 sont le point haut, l'inflation recule ensuite.`, r`C'est l'inverse : depuis 2000, 2,2 % dans les pays riches de l'OCDE contre 6,0 % en Afrique subsaharienne.`] },
    { id: 'inf12', notion: 'inflation', ouverte: true, enonce: r`Définissez l'IPC et le déflateur du PIB, puis expliquez ce qui les distingue.`,
      modele: r`L'indice des prix à la consommation (IPC) mesure le niveau général des prix que les consommateurs paient pour les biens et services, taxes sur la consommation comprises. Il repose sur un panier représentatif et reflète le coût de la vie ; sa variation est la mesure la plus répandue de l'inflation. Le déflateur du PIB mesure le niveau des prix des biens produits dans le pays : c'est le ratio du PIB nominal au PIB réel, et il suit les prix de toutes les composantes du PIB. La différence : l'IPC suit ce qui est consommé par les ménages, donc il inclut les importations et exclut les exportations, alors que le déflateur suit ce qui est produit dans le pays, donc il inclut les exportations et exclut les importations.`,
      attendu: [r`IPC : prix payés par les <b>consommateurs</b>, <b>panier représentatif</b>, coût de la vie.`, r`Déflateur : prix de la <b>production domestique</b>, ratio <b>PIB nominal / PIB réel</b>.`, r`La différence : biens <b>consommés</b> (avec importations) contre biens <b>produits</b> (avec exportations).`] },
    { id: 'inf13', notion: 'inflation', ouverte: true, enonce: r`Le prix de ta barre chocolatée préférée passe de 0,50 € à 0,55 € en un an. Peut-on en conclure qu'il y a de l'inflation ? Comment le vérifier ?`,
      modele: r`Non, pas à partir d'un seul prix. L'inflation est une augmentation du niveau général des prix. La barre chocolatée a peut-être simplement renchéri par rapport aux autres biens, à cause d'un changement de l'offre ou de la demande sur ce marché. Pour le vérifier, il faut regarder un panier représentatif de tous les biens et services achetés par les ménages et comparer son prix à un an d'intervalle : c'est ce que fait l'indice des prix à la consommation. L'inflation se mesure par la variation de l'IPC.`,
      attendu: [r`Non : l'inflation concerne le <b>niveau général</b> des prix, pas un seul prix.`, r`Un prix isolé peut monter pour des raisons propres à son marché (prix relatif).`, r`La vérification : un <b>panier représentatif</b>, l'<b>IPC</b>, dont la variation mesure l'inflation.`] },
    /* ---------- Lire un graphique (questions posées sur une figure du cours) ---------- */
    { id: 'gcy1', notion: 'cycle', visuel: muet(V.croissRU), enonce: r`D'après ce graphique, quel épisode est la récession la plus violente au Royaume-Uni depuis 1875 ?`,
      choix: ['La fin de la Première Guerre mondiale (1919-1921)', 'La Grande Dépression (1931)', 'La crise financière mondiale (2009)'], bonne: 0,
      pourquoi: [r`La croissance tombe à environ −10 % en 1919 et en 1921 : c'est le creux le plus profond de la courbe.`,
        r`En 1931, le PIB recule d'environ 5 % : une très grave récession, mais deux fois moins profonde que celle de 1919-1921.`,
        r`En 2009, le recul est d'environ 4,6 % : le plus fort depuis 1945, pas depuis 1875.`] },
    { id: 'gcy2', notion: 'cycle', visuel: muet(V.croissRU), enonce: r`En 2009, la courbe descend à environ −4,6 %. Que s'est-il passé ?`,
      choix: ['Le PIB réel britannique a baissé d\'environ 4,6 % par rapport à 2008', 'Le PIB a continué d\'augmenter, car il reste bien plus élevé qu\'en 1875', 'Le taux de chômage a augmenté de 4,6 points'], bonne: 0,
      pourquoi: [r`Le graphique mesure un taux de croissance : une valeur négative veut dire que la production a baissé d'une année sur l'autre. C'est une récession.`,
        r`Tu confonds niveau et taux de croissance. Le niveau du PIB est bien plus haut qu'en 1875, mais la courbe dit comment il varie d'une année à l'autre : en 2009, il recule.`,
        r`Ce graphique ne mesure pas le chômage. Le chômage britannique est sur un autre graphique, et il a monté d'environ 2 points en 2009.`] },
    { id: 'gcy3', notion: 'cycle', visuel: muet(V.croissRU), enonce: r`De 1950 à 1973, la courbe oscille presque toujours entre 1 % et 7 %, sans passer sous 0. Que peut-on dire de la production ?`,
      choix: ['Elle augmente presque chaque année, plus ou moins vite selon les années', 'Elle baisse chaque fois que la courbe redescend', 'Elle stagne, puisque la courbe ne montre aucune tendance à la hausse'], bonne: 0,
      pourquoi: [r`Tant que le taux de croissance est positif, la production augmente. Les oscillations disent seulement qu'elle accélère ou ralentit.`,
        r`Une courbe qui redescend de 5 % à 2 % décrit une croissance qui ralentit : la production augmente encore, moins vite. Elle ne baisse que sous 0.`,
        r`Un taux de croissance stable et positif veut dire une production qui monte chaque année. Pas de tendance du taux, ce n'est pas une production qui stagne.`] },
    { id: 'gcy4', notion: 'cycle', visuel: muet(V.chomRU), enonce: r`Quand le taux de chômage britannique atteint-il son niveau record ?`,
      choix: ['Au début des années 1930, pendant la Grande Dépression', 'Au milieu des années 1980', 'En 1921, juste après la Première Guerre mondiale'], bonne: 0,
      pourquoi: [r`Le pic est vers 1932, à environ 15 % : le plus haut point de la courbe.`,
        r`Le chômage dépasse 11 % entre 1982 et 1986 : c'est le deuxième sommet, sous celui des années 1930.`,
        r`En 1921, le chômage bondit à environ 11 %, mais il ira plus haut dix ans plus tard.`] },
    { id: 'gcy5', notion: 'cycle', visuel: muet(V.chomRU), enonce: r`Pendant les deux guerres mondiales (1914-1918 et 1939-1945), le chômage tombe presque à 0. Quelle explication est cohérente avec le cours ?`,
      choix: [`La production tourne à plein pour l'effort de guerre : les entreprises ont besoin de tous les travailleurs`, 'Les guerres sont des récessions, et le chômage baisse pendant les récessions', 'Le taux de chômage était mal mesuré, il ne faut pas tenir compte de ces années'], bonne: 0,
      pourquoi: [r`C'est le lien du cours : quand la production augmente, le chômage baisse. Pendant les guerres, la demande de l'État fait tourner l'économie à plein.`,
        r`Double erreur : la production augmente pendant les guerres (la croissance atteint 11 % en 1940), et le chômage <b>monte</b> pendant les récessions.`,
        r`Rien ne permet de rejeter ces données : le cours dit justement que le chômage est resté très faible pendant les deux guerres.`] },
    { id: 'gcy6', notion: 'cycle', visuel: muet(V.chomRU), enonce: r`Le chômage passe d'environ 5 % en 1979 à près de 12 % en 1985-1986, alors que la croissance du PIB est redevenue positive dès 1982. Que montre ce décalage ?`,
      choix: ['Le chômage réagit avec retard : il reste élevé après la reprise de la croissance', r`Une croissance positive fait monter le chômage, comme le prévoit la loi d'Okun`, r`Le chômage et la production n'ont aucun lien, puisqu'ils évoluent à contretemps`], bonne: 0,
      pourquoi: [r`Les récessions de 1980-1981 font monter le chômage, qui ne redescend qu'à partir de 1987. Le cours note le même décalage au début des années 1990.`,
        r`Ce serait l'inverse de la loi d'Okun. Le chômage a monté à cause des récessions de 1980-1981, et il reste haut un moment après la reprise.`,
        r`Les deux grandes vagues de chômage (années 1930, années 1980) suivent de grandes récessions : le lien existe, avec un décalage.`] },
    { id: 'gcy7', notion: 'cycle', ouverte: true, visuel: muet(V.croissRU),
      enonce: r`Décrivez l'évolution de la croissance du PIB britannique de 1875 à 2014 et repérez les principales récessions. Expliquez ce que ce graphique montre de la nature du cycle économique.`,
      modele: r`Constat : la croissance du PIB britannique est positive la plupart des années, mais elle est irrégulière. Les années de croissance négative reviennent régulièrement, et quelques chutes sont violentes : la fin de la Première Guerre mondiale, la Grande Dépression, la fin de la Seconde Guerre mondiale, la crise financière de 2009 ; après 1950, les fluctuations sont plus faibles jusqu'à la crise de 2008.
Mécanisme : c'est le cycle économique, l'alternance de périodes de croissance rapide et lente, voire négative. Une récession est une période où la production décroît (définition du NBER) ou reste sous son niveau potentiel.
Conséquence : chaque récession fait monter le chômage (pics du début des années 1930 et du milieu des années 1980), ce qui réduit fortement le bien-être.`,
      attendu: [r`Constat : croissance surtout positive mais irrégulière, années de croissance négative fréquentes.`, r`Les grands creux repérés sur le graphique : fin de la Première Guerre mondiale, Grande Dépression, fin de la Seconde, 2009.`, r`Définition du cycle économique (alternance de croissance rapide et lente ou négative).`, r`Définition de la récession (production qui décroît ou sous son potentiel) et distinction niveau / taux de croissance.`, r`Conséquence : hausse du chômage et baisse du bien-être.`] },

    { id: 'gok1', notion: 'okun', visuel: graphOkun("États-Unis : droite d'Okun et année 2009", [droiteOkun(0, { nom: 'droite estimée' })], { reperes: [{ x: -2.5, y: 3.5, nom: '2009', dessus: true }] }),
      enonce: r`Le point de 2009 est nettement au-dessus de la droite. Comment le lire ?`,
      choix: ['Le chômage a augmenté plus que ce que prévoyait la loi d\'Okun', 'Le chômage a augmenté moins que prévu', 'La croissance a été plus forte que prévu'], bonne: 0,
      pourquoi: [r`À une croissance de −2,5 %, la droite associe environ +2 points de chômage ; le point est à +3,5 points. Plus haut veut dire plus de chômage que prévu.`,
        r`Ce serait un point sous la droite, comme l'Allemagne en 2009.`,
        r`La croissance se lit à l'horizontale et n'est pas « prévue » par la droite : la droite prévoit le chômage à partir de la croissance.`] },
    { id: 'gok2', notion: 'okun', visuel: graphOkun("Deux droites d'Okun", [droiteOkun(0, { nom: 'pays A', nomEn: .9 }), droiteOkun(3, { nom: 'pays B', nomEn: .9, pointille: true, nomDessous: true })]),
      enonce: r`Dans quel pays le chômage réagit-il le plus aux variations de la croissance ?`,
      choix: ['Le pays A, dont la droite est la plus pentue', 'Le pays B, dont la droite est presque plate', 'On ne peut pas savoir sans connaître le taux de chômage des deux pays'], bonne: 0,
      pourquoi: [r`La pente est le coefficient d'Okun : de combien de points varie le chômage pour 1 % de croissance. Ici, A ressemble aux États-Unis ($-0{,}37$).`,
        r`Une droite plate veut dire que le chômage bouge à peine quand la croissance change : c'est le cas du Japon ($-0{,}02$).`,
        r`La question porte sur la <b>réaction</b> du chômage, c'est-à-dire la pente. Le niveau du chômage n'est pas nécessaire.`] },
    { id: 'gok3', notion: 'okun', visuel: graphOkun("États-Unis : droite d'Okun (1961-2019)", [droiteOkun(0, { nom: 'droite estimée' })]),
      enonce: r`D'après cette droite, que devient le chômage américain une année de croissance nulle ?`,
      choix: [`Il augmente d'environ 1 point`, 'Il reste stable', `Il baisse d'environ 1 point`], bonne: 0,
      pourquoi: [r`À une croissance de 0, la droite coupe l'axe vertical vers +1,1 : c'est l'ordonnée à l'origine $\alpha \approx 1{,}08$. Il faut une croissance positive pour simplement stabiliser le chômage.`,
        r`Piège classique : croissance nulle ne veut pas dire chômage stable. La droite coupe l'axe au-dessus de 0.`,
        r`Tu as lu le signe à l'envers : la droite est au-dessus de 0 quand la croissance est nulle.`] },
    { id: 'gok4', notion: 'okun', visuel: graphOkun("Allemagne : droite d'Okun et année 2009", [droiteOkun(2, { nom: 'droite estimée' })], { reperes: [{ x: -5.7, y: .2, nom: '2009' }] }),
      enonce: r`En 2009, le PIB allemand chute d'environ 5,7 % mais le point est sous la droite, presque sur l'axe. Quelle explication donne le cours ?`,
      choix: [`Les heures de travail ont été réduites au lieu de licencier : très peu d'Allemands ont perdu leur emploi`, `Le PIB allemand a en fait augmenté en 2009 : le point se lit à droite de l'axe vertical`, `La loi d'Okun prévoit un chômage stable quand le PIB baisse, tant que la baisse reste modérée`],  bonne: 0,
      pourquoi: [r`Le gouvernement et les accords entre entreprises et salariés ont réparti la baisse d'activité sur tous : c'est une forme de co-assurance.`,
        r`Le point est à gauche de l'axe vertical : la croissance est négative, le PIB a bien chuté.`,
        r`La droite allemande prévoit environ +1,5 point de chômage pour −5,7 % de croissance. Le point est sous la droite : c'est un écart à la loi.`] },
    { id: 'gok5', notion: 'okun', visuel: graphOkun("États-Unis : droite d'Okun (1961-2019)", [droiteOkun(0, { nom: 'droite estimée' })]),
      enonce: r`Cette droite descend. Quelle affirmation peut-on en tirer ?`,
      choix: [`En moyenne, les années de forte croissance sont des années où le chômage baisse`, `Chaque point de croissance en plus fera baisser le chômage d'exactement 0,37 point l'an prochain`, `La hausse du chômage est la cause des récessions`], bonne: 0,
      pourquoi: [r`C'est une corrélation négative tirée du passé : une régularité moyenne, qui ne dit pas tout d'une année précise.`,
        r`Le coefficient est une moyenne du passé, pas une certitude : les points s'écartent de la droite ($R^2 = 0{,}60$).`,
        r`Corrélation n'est pas causalité. Le cours lit la relation dans l'autre sens : la production décroît, donc le chômage augmente.`] },
    { id: 'gok6', notion: 'okun', ouverte: true,
      visuel: graphOkun("L'année 2009 dans six économies, et la droite d'Okun des États-Unis", [droiteOkun(0, { nom: 'droite des États-Unis', pointille: true, nomEn: .55 })], { nuages: [{ pts: OKUN.map(o => [o[5][0], o[5][1], o[0]]), nom: 'année 2009' }] }),
      enonce: r`Décrivez la relation entre croissance et chômage que représente la droite, puis comparez la situation de 2009 dans les six pays. Expliquez pourquoi l'Espagne et l'Allemagne s'écartent de la loi d'Okun, et quelles en sont les conséquences pour les ménages.`,
      modele: r`Constat : la droite descend. C'est la loi d'Okun : la croissance du PIB est négativement corrélée aux variations du chômage. En 2009, tous les pays ont une croissance faible ou négative et leur chômage monte, mais très inégalement : l'Espagne est loin au-dessus de la droite (bien plus de chômage que prévu), l'Allemagne en dessous (son chômage ne bouge presque pas malgré la plus forte chute du PIB).
Mécanisme : la production décroît, donc le travail demandé baisse et le chômage augmente. L'ampleur dépend des institutions : en Allemagne, on a réduit les heures de travail au lieu de licencier (co-assurance) ; en Espagne, la crise a été absorbée par des licenciements.
Conséquence : là où le chômage monte, le revenu et le bien-être des ménages chutent ; là où la co-assurance joue, la consommation se maintient, ce qui limite l'amplification de la récession.`,
      attendu: [r`Énoncer la loi d'Okun (corrélation négative croissance / variation du chômage) et lire la pente.`, r`Comparer la position des points de 2009 par rapport à la droite (Espagne, Allemagne).`, r`Au-dessus de la droite : plus de chômage que prévu ; en dessous : moins.`, r`Allemagne : réduction des heures de travail, co-assurance.`, r`Conséquence : chômage, baisse du bien-être, effet sur la consommation et l'amplification du choc.`] },

    { id: 'gco1', notion: 'composantes', visuel: muet(V.contrib), enonce: r`Quelle composante a le plus contribué au recul du PIB américain en 2009 ?`,
      choix: [`L'investissement (I)`, 'La consommation (C)', 'Les exportations nettes (X − M)'], bonne: 0,
      pourquoi: [r`Sa barre est la plus basse : environ −3,5 points, plus que tout le recul du PIB (−2,8 %).`,
        r`La consommation a contribué négativement, mais d'environ 1 point seulement.`,
        r`Sa barre est au-dessus de 0 : les exportations nettes ont soutenu le PIB (les importations se sont effondrées).`] },
    { id: 'gco2', notion: 'composantes', visuel: muet(V.contrib), enonce: r`Que dit la barre des dépenses publiques (G) ?`,
      choix: [`Elles ont freiné la récession : leur contribution est positive`, `Elles ont aggravé la récession, car l'État a dépensé plus`, `Elles n'ont joué aucun rôle, car leur barre est petite`], bonne: 0,
      pourquoi: [r`Une barre au-dessus de 0 a tiré le PIB vers le haut : l'État a soutenu la demande quand la demande privée s'effondrait. Sur la diapositive, le tableau affiche $-0{,}64$ : c'est une coquille (la somme ne ferait pas $-2{,}8$).`,
        r`Dépenser plus augmente la demande agrégée : c'est un soutien, pas une aggravation.`,
        r`Petite ne veut pas dire nulle : environ +0,6 point, dans le bon sens.`] },
    { id: 'gco3', notion: 'composantes', visuel: muet(V.contrib), enonce: r`La consommation pèse environ 70 % du PIB américain, l'investissement moins de 20 %. Pourtant la barre de I est trois fois plus longue que celle de C. Pourquoi ?`,
      choix: [`L'investissement a baissé, en pourcentage, beaucoup plus fortement que la consommation`, `L'investissement pèse en réalité plus que la consommation dans le PIB`, `La consommation a augmenté en 2009`], bonne: 0,
      pourquoi: [r`Une contribution est la variation de la composante multipliée par sa part. Avec une part quatre fois plus petite, il faut une chute bien plus forte pour peser trois fois plus.`,
        r`Non : la consommation reste la plus grande composante (environ 70 %). C'est la variation qui fait la différence.`,
        r`La barre de C est sous 0 : la consommation a baissé.`] },
    { id: 'gco4', notion: 'composantes', visuel: muet(V.parts), enonce: r`Dans quelle économie l'investissement dépasse-t-il la consommation ?`,
      choix: ['En Chine', 'Aux États-Unis', 'Dans la zone euro'], bonne: 0,
      pourquoi: [r`En Chine, la barre I (47 %) dépasse la barre C (37 %) : c'est l'exception du cours.`,
        r`Aux États-Unis, C pèse 68 % et I 19 % : la consommation domine.`,
        r`Dans la zone euro, C pèse 56 % et I 20 %.`] },
    { id: 'gco5', notion: 'composantes', visuel: muet(V.parts), enonce: r`Dans la zone euro, la barre des exportations (X) est très haute, et pourtant les exportations nettes ne pèsent presque rien dans le PIB. Comment le lire sur le graphique ?`,
      choix: [`Les importations (barre M) sont presque aussi grandes que les exportations : seul l'écart X − M compte dans le PIB`, `Les exportations ne sont pas comptées dans le PIB, qui ne retient que la demande intérieure du pays`, `Il y a une erreur : X − M devrait être aussi grand que les exportations lues sur la barre X`], bonne: 0,
      pourquoi: [r`Les pays européens exportent et importent beaucoup : les barres X et M sont presque aussi hautes, et seul leur écart entre dans le PIB.`,
        r`Les exportations sont incluses dans le PIB ; on retire les importations, déjà comptées dans C, I et G.`,
        r`On ne peut pas ignorer M : les importations sont soustraites, $Y = C + I + G + X - M$.`] },

    { id: 'gch1', notion: 'chocs', visuel: muet(V.inde), enonce: r`Laquelle des deux séries est la plus volatile ?`,
      choix: [`La croissance de l'agriculture`, 'La croissance du PIB', 'Elles sont aussi volatiles l\'une que l\'autre'], bonne: 0,
      pourquoi: [r`Elle va d'environ −13 % à +16 % ; le PIB reste entre −5 % et +10 %. Le cours dit que l'agriculture indienne est environ deux fois plus volatile que le PIB.`,
        r`Le PIB croît plus vite en moyenne après 2000, mais la volatilité, c'est l'ampleur des variations d'une année à l'autre, pas le niveau moyen.`,
        r`Les bonds de la courbe agricole sont bien plus grands, surtout en 1965, 1979 et 1988.`] },
    { id: 'gch2', notion: 'chocs', visuel: muet(V.inde), enonce: r`En 1979, une sécheresse fait reculer l'agriculture d'environ 13 % et le PIB d'environ 5 %. De quel type de choc s'agit-il ?`,
      choix: [`Un aléa qui frappe toute l'économie en même temps`, 'Un aléa qui ne frappe qu\'un ménage', `Un choc permanent, puisque le PIB recule`], bonne: 0,
      pourquoi: [r`Une sécheresse touche tous les agriculteurs à la fois, et à travers eux le PIB. La co-assurance entre voisins est alors moins efficace, mais plus nécessaire.`,
        r`Un aléa propre à un ménage (une maladie du bétail d'une famille) ne ferait pas reculer le PIB du pays.`,
        r`Dès l'année suivante, les deux courbes rebondissent (+13 % et +7 %) : le choc est transitoire.`] },
    { id: 'gch3', notion: 'chocs', visuel: muet(V.inde), enonce: r`Après 2000, la croissance du PIB est presque chaque année au-dessus de celle de l'agriculture. Que devient la part de l'agriculture dans l'économie indienne ?`,
      choix: ['Elle diminue', 'Elle augmente', 'Elle reste constante'], bonne: 0,
      pourquoi: [r`Une composante qui croît moins vite que le total voit sa part baisser. Le cours le confirme : de 43 % en 1960 à 17 % en 2014.`,
        r`Il faudrait que l'agriculture croisse plus vite que le PIB.`,
        r`La part ne resterait constante que si les deux croissaient au même rythme.`] },
    { id: 'gch4', notion: 'chocs', ouverte: true, visuel: muet(V.inde),
      enonce: r`Comparez l'évolution de la croissance de l'agriculture et de celle du PIB en Inde. Expliquez pourquoi les chocs agricoles se transmettent au PIB, et comment les ménages ruraux peuvent s'en protéger.`,
      modele: r`Constat : la croissance agricole est bien plus volatile que celle du PIB, et ses creux coïncident avec ceux du PIB (par exemple au milieu des années 1960 et à la fin des années 1970).
Mécanisme : ce sont des chocs, des évènements inattendus comme une sécheresse. Ils frappent tous les ménages agricoles en même temps, et l'agriculture pèse lourd dans le PIB, donc le PIB recule avec elle. Sa part diminuant au fil du temps, ces chocs pèsent de moins en moins.
Conséquence : face à un choc, les ménages pratiquent l'auto-assurance (épargner les bonnes années) et la co-assurance (famille, voisins, État). Mais quand le choc touche tout le monde, la co-assurance est moins efficace, alors qu'elle est encore plus nécessaire.`,
      attendu: [r`Constat : agriculture plus volatile que le PIB, creux communs repérés sur le graphique.`, r`Définition du choc et choc qui frappe toute l'économie.`, r`Poids de l'agriculture dans le PIB, qui diminue au fil du temps.`, r`Auto-assurance et co-assurance.`, r`Co-assurance moins efficace mais plus nécessaire quand le choc est commun.`] },

    { id: 'gli1', notion: 'lissage', visuel: VIE, enonce: r`Entre le premier emploi et la promotion, la consommation est au-dessus du revenu. Que fait la personne ?`,
      choix: ['Elle emprunte', 'Elle épargne', 'Elle vit sur son épargne de retraite'], bonne: 0,
      pourquoi: [r`Consommer plus que son revenu suppose de financer l'écart : elle emprunte, en comptant sur la promotion à venir.`,
        r`Elle épargne après la promotion, quand le revenu dépasse la consommation : elle rembourse alors sa dette.`,
        r`C'est la dernière phase, après la retraite. En début de carrière, elle n'a pas encore d'épargne.`] },
    { id: 'gli2', notion: 'lissage', visuel: VIE, enonce: r`La consommation monte dès le premier emploi, bien avant la promotion. Pourquoi ?`,
      choix: [`La personne anticipe son revenu futur et lisse sa consommation sur toute sa vie`, r`Son revenu courant a augmenté au même moment, dès le premier emploi`, r`Elle est contrainte par le crédit, ce qui la pousse à consommer tout de suite`], bonne: 0,
      pourquoi: [r`Les ménages font des projets à partir de leurs anticipations : sachant que la promotion viendra, elle ajuste son niveau de vie à l'avance.`,
        r`Le revenu (en bleu) ne monte qu'à la promotion : la consommation change avant lui.`,
        r`Un ménage contraint ne pourrait pas consommer plus que son revenu : sa consommation suivrait le revenu.`] },
    { id: 'glm1', notion: 'limites', visuel: MENAGES, enonce: r`Deux ménages apprennent la même hausse future de leur revenu. Le ménage B (en pointillé) ne consomme plus qu'au moment où le revenu augmente. Lequel est contraint par le crédit ?`,
      choix: ['Le ménage B', 'Le ménage A', 'Les deux'], bonne: 0,
      pourquoi: [r`Sa consommation suit exactement son revenu : il ne peut pas emprunter pour dépenser à l'avance.`,
        r`A consomme plus dès l'annonce, avant d'avoir le revenu : il emprunte, donc il a accès au crédit.`,
        r`A emprunte dès l'annonce, il n'est donc pas contraint.`] },
    { id: 'glm2', notion: 'limites', visuel: VOLONTE, enonce: r`Le ménage apprend que son revenu va baisser. Sa consommation (en pointillé) reste au niveau du revenu jusqu'à la chute, puis tombe avec lui. Quelle limite du lissage illustre-t-il ?`,
      choix: ['La volonté défaillante', 'La contrainte de crédit', 'La co-assurance'], bonne: 0,
      pourquoi: [r`Il pourrait épargner dès l'annonce (cela n'engage que lui), mais il ne tient pas ce plan, et le regrettera.`,
        r`Épargner ne demande aucun crédit : la contrainte de crédit empêche d'emprunter, pas d'épargner.`,
        r`La co-assurance est un soutien venu des autres ; le graphique montre un ménage qui ne lisse pas lui-même.`] },

    { id: 'giv1', notion: 'investissement', visuel: muet(V.confiance), enonce: r`Que se passe-t-il en 2009 sur ce graphique ?`,
      choix: [`La confiance des industries et l'investissement plongent ensemble`, `L'investissement augmente, car les entreprises profitent de la crise pour s'équiper`, 'Seule la demande hors investissement recule fortement'], bonne: 0,
      pourquoi: [r`La confiance tombe vers −29 et l'investissement recule de près de 15 % : les deux creux coïncident.`,
        r`La courbe de l'investissement est au plus bas en 2009.`,
        r`La demande hors investissement recule d'environ 2,6 % : bien moins que l'investissement.`] },
    { id: 'giv2', notion: 'investissement', visuel: muet(V.confiance), enonce: r`En 2009, la demande hors investissement recule d'environ 2,6 %, l'investissement de près de 15 %. Quelle notion du cours ce contraste illustre-t-il ?`,
      choix: [`L'investissement est plus volatil que le reste de la demande`, 'La consommation est plus volatile que l\'investissement', 'Le lissage de l\'investissement par les entreprises'], bonne: 0,
      pourquoi: [r`Les entreprises ne lissent pas : elles reportent leurs projets dès que la demande future paraît faible.`,
        r`C'est l'inverse : la consommation, lissée par les ménages, bouge peu.`,
        r`Les entreprises ne lissent pas leur investissement, elles l'ajustent aux chocs pour maximiser leurs profits.`] },
    { id: 'giv3', notion: 'investissement', visuel: muet(V.confiance), enonce: r`L'indice de confiance et l'investissement montent et descendent ensemble. Que peut-on en conclure ?`,
      choix: [`Le graphique montre une corrélation ; c'est le cours qui fournit le mécanisme (la confiance coordonne les décisions d'investir)`, `Le graphique prouve à lui seul que la confiance cause l'investissement, puisque les courbes coïncident`, r`Rien : deux courbes qui bougent ensemble n'ont jamais de lien, c'est une simple coïncidence`], bonne: 0,
      pourquoi: [r`Une corrélation ne suffit pas à prouver une cause (les deux réagissent aussi à la demande). Le jeu de coordination explique pourquoi la confiance compte.`,
        r`Corrélation n'est pas causalité : le graphique seul ne dit pas qui entraîne qui.`,
        r`Trop fort dans l'autre sens : une corrélation n'est pas une preuve, mais elle peut refléter un lien que la théorie explique.`] },
    { id: 'giv4', notion: 'investissement', visuel: muet(V.volat), enonce: r`Quelle lecture de ce graphique est correcte ?`,
      choix: [`Les deux courbes suivent le même cycle, mais l'investissement varie beaucoup plus fortement que le PIB`, `L'investissement et le PIB évoluent en sens contraire`, `L'investissement est plus stable que le PIB, puisqu'il revient toujours vers 5 %`], bonne: 0,
      pourquoi: [r`Creux communs (1958, 1975, 1982, 1991, 2009), mais l'investissement va de −13 % à +16 % quand le PIB reste entre −3 % et +7 %.`,
        r`Les creux et les pics coïncident : ils évoluent dans le même sens.`,
        r`La volatilité se lit à l'ampleur des écarts : ceux de l'investissement sont bien plus grands.`] },
    { id: 'giv5', notion: 'investissement', visuel: muet(V.volat), enonce: r`Les creux de l'investissement et ceux du PIB tombent les mêmes années. Comment l'expliquer avec le cours ?`,
      choix: [r`l'investissement est une composante du PIB : quand les entreprises cessent d'investir, le PIB recule`, r`c'est une coïncidence : investissement et PIB n'ont aucun lien dans la comptabilité nationale`, r`le PIB entraîne l'investissement, mais avec plusieurs années de retard sur la production`], bonne: 0,
      pourquoi: [r`L'investissement est une composante de $Y = C + I + G + X - M$, et la plus volatile : sa chute pèse lourd sur le PIB, ce qui confirme le pessimisme des entreprises (cercle vicieux).`, r`L'investissement est une composante du PIB : ses variations s'y transmettent directement.`, r`Sur le graphique, les creux coïncident : il n'y a pas de retard de plusieurs années.`] },
    { id: 'giv6', notion: 'investissement', visuel: muet(V.volat), enonce: r`Les entreprises deviennent soudain pessimistes sur la demande future. D'après le cours et ce graphique, à quoi faut-il s'attendre ?`,
      choix: [`Un recul de l'investissement bien plus fort que celui du PIB, qui entraîne la demande à la baisse`, `Une hausse de l'investissement, pour préparer la reprise et gagner des parts de marché`, `Aucun effet : l'investissement ne dépend que du taux d'intérêt, fixé par la banque centrale`], bonne: 0,
      pourquoi: [r`Les décisions d'investissement dépendent des anticipations de demande future : le pessimisme se confirme tout seul (cercle vicieux).`,
        r`Chaque entreprise n'investit que si elle pense que les autres le feront. Le pessimisme fait l'inverse.`,
        r`Le cours insiste sur les anticipations de demande et la confiance ; le taux d'intérêt joue peu en pratique.`] },
    { id: 'giv7', notion: 'investissement', ouverte: true, visuel: muet(V.confiance),
      enonce: r`Décrivez l'évolution de l'investissement, de la demande hors investissement et de la confiance des industries dans la zone euro entre 1996 et 2012. Expliquez le lien entre ces courbes et quelles conséquences il a sur le PIB.`,
      modele: r`Constat : les trois courbes ont les mêmes phases : hausse jusqu'en 2000, creux en 2002-2003, reprise jusqu'en 2007, effondrement en 2009 puis rechute en 2012. L'investissement varie beaucoup plus que la demande : en 2009, il s'effondre bien plus que la demande hors investissement, au moment où la confiance touche son plus bas.
Mécanisme : l'investissement dépend des anticipations de demande future. Investir est un jeu de coordination : une entreprise n'investit que si elle pense que les autres le feront. La confiance des entreprises coordonne ces décisions ; quand elle s'effondre, personne n'investit (cercle vicieux).
Conséquence : l'investissement est plus volatil que le PIB et rend les cycles auto-entretenus : sa chute réduit la demande, les revenus et l'emploi, ce qui confirme le pessimisme initial.`,
      attendu: [r`Constat : mêmes phases, creux de 2009 très marqué, investissement plus volatil que le reste de la demande.`, r`Investissement fondé sur les anticipations de demande future.`, r`Jeu de coordination, deux équilibres de Nash, rôle de la confiance.`, r`Cercle vertueux / vicieux, cycles auto-entretenus.`, r`Prudence : corrélation, le mécanisme vient du cours.`] },

    { id: 'ginf1', notion: 'inflation', visuel: muet(V.inflRU), enonce: r`La courbe montre quelques pics très marqués, notamment à la fin des années 1910 et au milieu des années 1970. Quelle tendance du cours ces pics illustrent-ils ?`,
      choix: [r`des augmentations prononcées pendant les crises`, r`une inflation plus élevée dans les pays pauvres`, r`une tendance générale à la baisse après 1970`, r`une inflation plus basse pendant les récessions`], bonne: 0,
      pourquoi: [r`Ces pics coïncident avec de grandes crises : la Première Guerre mondiale et ses suites, puis le premier choc pétrolier.`,
        r`C'est une autre tendance du cours, mais ce graphique ne porte que sur le Royaume-Uni, un pays riche.`,
        r`Cette tendance décrit ce qui se passe <b>après</b> les pics des années 1970, pas les pics eux-mêmes.`,
        r`C'est la règle générale du prof ; le pic des années 1970 en est justement une exception.`] },
    { id: 'ginf2', notion: 'inflation', visuel: muet(V.inflRU), enonce: r`Au début des années 1920, la courbe descend jusqu'à environ −14 %. Que signifie une valeur négative ?`,
      choix: [`Les prix baissent : c'est une déflation`, 'Les prix augmentent moins vite qu\'avant', 'La production baisse de 14 %'], bonne: 0,
      pourquoi: [r`Le graphique mesure la variation du niveau des prix. Négative, elle veut dire que le niveau général des prix diminue.`,
        r`Ce serait une inflation qui baisse mais reste positive. Sous 0, les prix baissent vraiment.`,
        r`Ce graphique mesure les prix (IPC), pas la production.`] },
    { id: 'ginf3', notion: 'inflation', visuel: muet(V.inflRU), enonce: r`Entre 1980 et 1983, l'inflation britannique passe d'environ 16 % à environ 6 %. Les prix ont-ils baissé ?`,
      choix: ['Non : ils augmentent encore chaque année, mais moins vite', r`Oui, de 10 %, puisque l'inflation a perdu 10 points`, r`Oui, puisque la courbe de l'inflation descend sur la période`], bonne: 0,
      pourquoi: [r`Une inflation de 6 % reste une hausse des prix. Les prix ne baissent que si l'inflation est négative.`,
        r`10 est un écart entre deux taux (des points), pas une baisse des prix.`,
        r`La courbe est un taux de variation : qu'elle descende veut dire que les prix montent moins vite, pas qu'ils baissent.`] },
    { id: 'ginf4', notion: 'inflation', visuel: muet(V.inflMonde), enonce: r`Quelle tendance montre la courbe des pays riches de l'OCDE depuis 1980 ?`, choix: [r`une baisse générale, vers des niveaux faibles`, r`une hausse continue, vers des niveaux élevés`, r`une stabilité, au niveau des années 1970`], bonne: 0,
      pourquoi: [r`Après le pic de 1980, la courbe redescend vers des niveaux faibles : c'est la « tendance générale à la baisse après les années 1970 » du cours.`, r`Après le pic de 1980, la courbe ne fait que redescendre, avec un petit rebond en 2008.`, r`Les niveaux des années 1970 sont les plus élevés de la courbe ; ensuite elle redescend.`] },
    { id: 'ginf5', notion: 'inflation', visuel: muet(V.inflRU), enonce: r`En 1975, le PIB britannique recule (croissance d'environ −1,5 %) alors que l'inflation est à son sommet. Pourquoi est-ce une exception à la règle du cours ?`,
      choix: [`D'habitude l'inflation est plus basse en récession ; après un choc pétrolier, récession et forte inflation vont ensemble`, `D'habitude l'inflation est plus forte en récession ; ici elle devrait être encore plus haute`, `Ce n'en est pas une : l'inflation est toujours forte quand le chômage est élevé`], bonne: 0,
      pourquoi: [r`Le prof : l'inflation est généralement plus basse pendant les récessions. Le choc pétrolier de 1973 fait monter les prix en même temps que la production recule.`,
        r`La règle est inverse : récession et chômage élevé vont d'ordinaire avec une inflation basse (années 1930).`,
        r`Dans les années 1930, chômage record et prix en baisse : l'inflation n'est pas toujours forte quand le chômage est élevé.`] },
    { id: 'ginf6', notion: 'inflation', ouverte: true, visuel: muet(V.inflRU),
      enonce: r`Décrivez les grandes phases de l'inflation au Royaume-Uni depuis 1875. Expliquez pourquoi elle est négative dans les années 1920-1930 et très forte dans les années 1970, et concluez sur le lien entre inflation et cycle économique.`,
      modele: r`Constat : l'inflation oscille autour de 0 avant 1914, culmine pendant et juste après la Première Guerre mondiale, devient fortement négative au début des années 1920 et reste faible ou négative dans les années 1930. Elle remonte ensuite, atteint de nouveaux sommets au milieu des années 1970 et vers 1980, puis reste basse depuis le début des années 1990.
Mécanisme : l'inflation est la hausse du niveau général des prix, généralement plus basse en récession quand le chômage est élevé : c'est le cas de l'entre-deux-guerres (chômage record au début des années 1930, déflation). Les années 1970 sont l'exception : les chocs pétroliers de 1973 et 1979 font monter les prix alors que la production recule.
Conséquence : l'inflation varie avec le cycle, mais un choc sur les prix (pétrole) peut associer récession et forte inflation, ce qui rend la politique économique plus difficile.`,
      attendu: [r`Les grandes phases repérées sur le graphique (fin des années 1910, années 1920-1930, années 1970, depuis 1990).`, r`Définitions : inflation, déflation ; distinguer baisse de l'inflation et baisse des prix.`, r`Règle du cours : inflation plus basse en récession (années 1930).`, r`Exception des chocs pétroliers (1973, 1979).`, r`Conclusion sur le lien entre inflation et cycle.`] },
  ],
};
