// Outils quantitatifs : les quatre travaux dirigés du cours (séances 3, 6, 9 et 12).
// Sources : diapositives TD 1 à TD 4 (notations du prof conservées) ; définitions complétées par le manuel CORE (unités 1, 13, 14).
import { fr, nb, tirer, entier, serie, annuelle } from '../../outils.js';
const r = String.raw;

// Petites aides d'affichage : nombre négatif entre parenthèses, signe explicite.
const par = (v, d = 2) => (v < 0 ? `(${fr(v, d)})` : fr(v, d));
const signe = (v, d = 2) => `${v < 0 ? '-' : '+'} ${fr(Math.abs(v), d)}`;

/* ---------- Visuels ---------- */
// Droite affine avec curseurs sur la pente et l'ordonnée à l'origine.
const droite = (plus = {}) => ({
  type: 'courbe', titre: 'Droite y = ax + b', x: [-6, 6], y: [-6, 8], axes: ['x', 'y'],
  courbes: [{ f: (x, p) => p.a * x + p.b, nom: 'y = ax + b' }],
  params: [{ id: 'a', nom: 'pente $a$', min: -2, max: 2, pas: .5, val: .5 }, { id: 'b', nom: r`ordonnée à l'origine $b$`, min: -3, max: 5, pas: 1, val: 2 }],
  point: { x: 2, pas: .5 },
  reperes: p => [{ x: 0, y: p.b, nom: 'b' }],
  lecture: ({ x, y, p }) => r`$y = ${fr(p.a)} \times ${par(x)} ${signe(p.b)} = ${fr(y)}$<small>Quand $x$ augmente de 1, $y$ ${p.a > 0 ? `augmente de ${nb(p.a)}` : p.a < 0 ? `baisse de ${nb(-p.a)}` : 'ne bouge pas'}. La droite coupe l'axe vertical en $y = ${fr(p.b)}$.</small>`,
  ...plus,
});
const visDeuxDroites = {
  type: 'courbe', titre: 'Les deux droites du TD', x: [-7, 7], y: [-7, 8], axes: ['x', 'y'],
  courbes: [{ f: x => .5 * x + 2, nom: 'y = 0,5x + 2' }, { f: x => -x + 5, nom: 'y = −x + 5', nomEn: .93, nomDessous: true }],
  point: { x: 0, pas: .5 },
  reperes: [{ x: 0, y: 5, nom: 'b = 5', dessus: true }, { x: 2, y: 3, nom: '(2 ; 3)', dessus: true }],
  lecture: ({ x, y }) => r`Sur $y = 0{,}5x + 2$ : $x = ${fr(x)}$ donne $y = ${fr(y)}$<small>Avance de 1 vers la droite : $y$ gagne toujours 0,5. Sur l'autre droite, $y$ perd 1 à chaque pas.</small>`,
};
const visConso = {
  type: 'courbe', titre: 'Fonction de consommation', x: [0, 100], y: [0, 100], axes: ['revenu Y (milliers)', 'consommation C (milliers)'],
  courbes: [{ f: (Y, p) => p.c0 + p.c1 * Y, nom: 'C = c₀ + c₁Y' }],
  params: [{ id: 'c1', nom: 'pente $c_1$', min: 0, max: 1, pas: .1, val: .6 }, { id: 'c0', nom: r`$c_0$ (milliers)`, min: 0, max: 30, pas: 2, val: 12 }],
  point: { x: 50, pas: 5 },
  reperes: p => [{ x: 0, y: p.c0, nom: 'c₀' }],
  lecture: ({ x, y, p }) => r`$C = ${fr(p.c0 * 1000, 0)} + ${fr(p.c1)} \times ${fr(x * 1000, 0)} = ${fr(y * 1000, 0)}$<small>Avec un revenu de ${nb(x * 1000, 0)}, la consommation est de ${nb(y * 1000, 0)}. Un euro de revenu en plus ajoute ${nb(p.c1)} euro de consommation.</small>`,
};

// Série temporelle inventée : variation absolue et taux de croissance d'une période à l'autre.
const SERIE = [200, 210, 220, 198, 198, 220, 242];
const visSerie = {
  type: 'suite', titre: 'Une série temporelle', n: [0, 6], y: [0, 270], axes: ['temps t', 'y'], choisi: 1,
  u: n => SERIE[n],
  lecture: ({ n, u }) => {
    if (n === 0) return r`$y_0 = ${fr(u)}$<small>Point de départ. Fais glisser vers la droite pour comparer chaque période à la précédente.</small>`;
    const av = SERIE[n - 1], d = u - av;
    return r`$\Delta y = ${fr(u)} - ${fr(av)} = ${fr(d)}$ et $\dfrac{\Delta y}{y_{${n - 1}}} = \dfrac{${fr(d)}}{${fr(av)}} = ${fr(100 * d / av, 1)}\,\%$<small>${d > 0 ? 'La variable augmente.' : d < 0 ? 'La variable baisse : la variation absolue et le taux de croissance sont négatifs.' : 'La variable ne bouge pas : la variation et le taux sont nuls.'}</small>`;
  },
};
const visTauxConstant = {
  type: 'suite', titre: 'Croissance à taux constant', n: [0, 25], y: [0, 1200], axes: ['périodes', 'y'], choisi: 10,
  params: [{ id: 'g', nom: 'taux de croissance', min: 0, max: 10, pas: 1, val: 5, unite: ' %' }],
  u: (n, p) => 100 * (1 + p.g / 100) ** n,
  lecture: ({ n, u, p }) => r`$y_{${n}} \approx ${fr(u, 1)}$<small>${n > 0 ? `Hausse depuis la période précédente : ${nb(u - u / (1 + p.g / 100), 1)}. ${p.g > 0 ? `C'est toujours ${nb(p.g)} % de la valeur précédente, mais cette valeur grossit.` : 'Avec un taux de 0 %, la série ne bouge pas.'}` : 'Valeur de départ : 100.'}</small>`,
};
const visExp = {
  type: 'courbe', titre: 'Croissance exponentielle', x: [0, 60], y: [0, 200], axes: ['temps t', 'y (milliers)'], aire: true,
  courbes: [{ f: (t, p) => 40 * Math.exp(p.a / 100 * t), nom: 'y(t) = A·e^(αt)', nomEn: .62 }],
  params: [{ id: 'a', nom: r`taux $\alpha$`, min: 0, max: 4, pas: .5, val: 2, unite: ' %' }],
  point: { x: 0, pas: 5 },
  lecture: ({ x, y, p }) => r`$y(${fr(x, 0)}) = 40\,000 \times e^{\,${fr(p.a / 100, 3)} \times ${fr(x, 0)}} \approx ${fr(y * 1000, 0)}$<small>${p.a > 0 ? `À chaque unité de temps, $y$ augmente d'environ ${nb(p.a)} %. Le pourcentage est constant, la hausse en valeur grossit.` : 'Avec un taux de 0 %, $y$ reste à 40 000 : la courbe est plate.'}</small>`,
};
const visLn = {
  type: 'courbe', titre: 'Logarithme de la série', x: [0, 60], y: [10, 13.5], axes: ['temps t', 'ln y'],
  courbes: [{ f: (t, p) => Math.log(40000) + p.a / 100 * t, nom: 'ln y(t) = ln(A) + αt', nomDessous: true }],
  params: [{ id: 'a', nom: r`taux $\alpha$`, min: 0, max: 4, pas: .5, val: 2, unite: ' %' }],
  point: { x: 0, pas: 5 },
  lecture: ({ x, y, p }) => r`$\ln y(${fr(x, 0)}) \approx 10{,}6 + ${fr(p.a / 100, 3)} \times ${fr(x, 0)} \approx ${fr(y, 2)}$<small>Une droite de pente ${nb(p.a / 100, 3)} : la pente est le taux de croissance $\alpha$.</small>`,
};

// PIB nominal et PIB réel d'une économie inventée (année 0 = année de base, PIB de départ 100).
const visNominalReel = {
  type: 'courbe', titre: 'PIB nominal et PIB réel', x: [0, 10], y: [60, 260], axes: ['années', 'PIB'],
  courbes: [{ f: (t, p) => 100 * ((1 + p.g / 100) * (1 + p.pi / 100)) ** t, nom: 'PIB nominal' },
    { f: (t, p) => 100 * (1 + p.g / 100) ** t, nom: 'PIB réel', nomDessous: true, pointille: true }],
  params: [{ id: 'g', nom: 'croissance des quantités', min: -2, max: 5, pas: 1, val: 2, unite: ' %' }, { id: 'pi', nom: 'hausse des prix', min: 0, max: 8, pas: 1, val: 3, unite: ' %' }],
  point: { x: 5, pas: 1 },
  lecture: ({ x, y, p }) => {
    const reel = 100 * (1 + p.g / 100) ** x;
    return r`Année ${fr(x, 0)} : nominal $\approx ${fr(y, 1)}$, réel $\approx ${fr(reel, 1)}$, déflateur $= 100 \times \dfrac{${fr(y, 1)}}{${fr(reel, 1)}} \approx ${fr(100 * y / reel, 1)}$<small>L'année 0 est l'année de base : les deux PIB valent 100, le déflateur aussi.</small>`;
  },
};
const visAnneeBase = {
  type: 'courbe', titre: 'Croisement du PIB réel et du PIB nominal', x: [0, 20], y: [80, 220], axes: ['années', 'PIB'],
  courbes: [{ f: t => 100 * (1.015 * 1.02) ** t, nom: 'PIB nominal' },
    { f: (t, p) => 100 * 1.015 ** t * 1.02 ** p.b, nom: 'PIB réel', nomDessous: true, pointille: true }],
  params: [{ id: 'b', nom: 'année de base', min: 0, max: 20, pas: 1, val: 10 }],
  point: { x: 4, pas: 1 },
  reperes: p => [{ x: p.b, y: 100 * (1.015 * 1.02) ** p.b, nom: 'année de base', dessus: true }],
  lecture: ({ x, y, p }) => {
    const reel = 100 * 1.015 ** x * 1.02 ** p.b;
    const lu = x < p.b ? "Avant l'année de base, les prix étaient plus bas : le nominal est sous le réel." : x > p.b ? "Après l'année de base, les prix sont plus hauts : le nominal dépasse le réel." : "C'est l'année de base : mêmes quantités, mêmes prix, donc les deux PIB sont égaux.";
    return r`Année ${fr(x, 0)} : nominal $\approx ${fr(y, 1)}$, réel $\approx ${fr(reel, 1)}$<small>${lu}</small>`;
  },
};

// Croissance trimestrielle inventée, pour repérer les récessions.
const TRIM = [.4, .3, -.2, -.5, .1, .3, -.1, .2, .3, -.3, -.4, -.1, .2];
const visRecession = {
  type: 'suite', titre: 'Croissance trimestrielle du PIB réel', n: [1, 13], y: [-.8, .8], axes: ['trimestres', 'croissance (%)'], choisi: 3,
  u: n => TRIM[n - 1],
  lecture: ({ n, u }) => {
    const neg = k => k >= 1 && k <= TRIM.length && TRIM[k - 1] < 0;
    const lu = u >= 0 ? 'Croissance positive : le PIB réel augmente.' : neg(n - 1) || neg(n + 1) ? "Croissance négative, et un trimestre voisin aussi : ce trimestre fait partie d'une récession." : "Un seul trimestre négatif, isolé : ce n'est pas une récession selon la définition du TD.";
    return r`Trimestre ${n} : $${u < 0 ? '' : '+'}${fr(u, 1)}\,\%$<small>${lu}</small>`;
  },
};

// Histogramme de la diapositive : âge de 20 étudiants.
const AGES = [['10 à moins de 20', 3], ['20 à moins de 30', 6], ['30 à moins de 40', 5], ['40 à moins de 50', 4], ['50 à moins de 60', 2]];
const visHisto = {
  type: 'suite', titre: 'Histogramme : âge de 20 étudiants', n: [1, 5], y: [0, 8], axes: ['classe', 'fréquence'], choisi: 2,
  u: n => AGES[n - 1][1],
  lecture: ({ n, u }) => r`Classe ${n} (de ${AGES[n - 1][0]} ans) : fréquence $${u}$<small>Fréquence relative : $${u} / 20 = ${fr(u / 20)}$, soit ${nb(100 * u / 20)} % des étudiants.</small>`,
};

// Moyenne et médiane face à une valeur extrême (exemple de la diapositive : 11, 12, 13, 14, puis 15 ou 20).
const visExtreme = {
  type: 'suite', titre: 'Moyenne et médiane', n: [1, 5], y: [0, 65], axes: ['rang', 'valeur'], choisi: 5,
  params: [{ id: 'v', nom: 'cinquième valeur', min: 15, max: 60, pas: 1, val: 15 }],
  u: (k, p) => (k < 5 ? 10 + k : p.v),
  limite: p => (50 + p.v) / 5,
  lecture: ({ p }) => r`Moyenne $= \dfrac{11 + 12 + 13 + 14 + ${p.v}}{5} = ${fr((50 + p.v) / 5, 1)}$ ; médiane $= 13$<small>${p.v > 15 ? 'La moyenne suit la valeur extrême. La médiane ne bouge pas : la valeur du milieu est toujours 13.' : 'Liste symétrique : la moyenne et la médiane coïncident.'}</small>`,
};

// Même centre, dispersion différente.
const cloche = s => x => Math.exp(-((x - 10) ** 2) / (2 * s * s)) / (s * Math.sqrt(2 * Math.PI));
const visCloche = {
  type: 'courbe', titre: 'Même centre, dispersion différente', x: [0, 20], y: [0, .45], axes: ['valeurs', ''], aire: true,
  courbes: [{ f: (x, p) => cloche(p.s)(x) }, { f: cloche(2), pointille: true }],
  params: [{ id: 's', nom: r`écart type $\sigma$`, min: 1, max: 5, pas: .5, val: 3.5 }],
  lecture: ({ p }) => r`$\mu = 10$ et $\sigma = ${fr(p.s)}$<small>Dans une distribution en cloche, environ 95 % des valeurs sont à moins de deux écarts types de la moyenne : ici entre ${nb(10 - 2 * p.s)} et ${nb(10 + 2 * p.s)}.</small>`,
};

// Nuage de points inventé dont la corrélation vaut exactement le curseur.
const NUAGE = (() => {
  const xs = [-1.9, -1.5, -1.2, -.9, -.6, -.4, -.1, .1, .3, .6, .8, 1.1, 1.4, 1.8, .5, -.2];
  const zs = [.4, -1.1, .9, -.3, 1.5, -.8, .2, -1.4, 1, -.2, .7, -1.6, .5, .3, 1.2, -1.3];
  const ps = (a, b) => a.reduce((s, v, i) => s + v * b[i], 0);
  const centrer = t => { const m = ps(t, t.map(() => 1)) / t.length; return t.map(v => v - m); };
  const reduire = t => { const e = Math.sqrt(ps(t, t) / t.length); return t.map(v => v / e); };
  const x = centrer(xs), z0 = centrer(zs), k = ps(x, z0) / ps(x, x);
  return { x: reduire(x), z: reduire(z0.map((v, i) => v - k * x[i])) };
})();
const lireRho = v => {
  const a = Math.round(Math.abs(v) * 10) / 10, sens = v > 0 ? 'positive' : 'négative';
  if (a === 0) return "Aucune corrélation linéaire : le nuage n'a pas de direction.";
  if (a === 1) return `Relation linéaire ${sens} la plus forte : tous les points sont alignés sur une droite ${v > 0 ? 'croissante' : 'décroissante'}.`;
  return a >= .7 ? `Relation linéaire ${sens} forte : le nuage est serré autour de la droite.` : a >= .3 ? `Relation ${sens}, mais le nuage reste dispersé.` : `Relation ${sens} très faible : on devine à peine une direction.`;
};
const visNuage = {
  type: 'courbe', titre: 'Nuage de points et corrélation', x: [-3.2, 3.2], y: [-3.2, 3.2], axes: ['X', 'Y'],
  courbes: [{ f: (x, p) => p.r * x }],
  params: [{ id: 'r', nom: r`corrélation $\rho$`, min: -1, max: 1, pas: .1, val: .3 }],
  reperes: p => NUAGE.x.map((x, i) => ({ x, y: p.r * x + Math.sqrt(Math.max(0, 1 - p.r * p.r)) * NUAGE.z[i] })),
  lecture: ({ p }) => r`$\rho = ${fr(p.r, 1)}$<small>${lireRho(p.r)}</small>`,
};

// Droite de régression : cinq points inventés, dont la droite des moindres carrés est Ŷ = 12 + 0,6 X.
const REG = { x: [10, 20, 30, 40, 50], y: [19, 22, 32, 34, 43] };
const visRegression = {
  type: 'courbe', titre: 'Droite de régression', x: [0, 60], y: [0, 60], axes: ['X', 'Y'],
  courbes: [{ f: (x, p) => p.b0 + p.b1 * x, nom: 'Ŷ = b₀ + b₁X' }],
  params: [{ id: 'b0', nom: r`ordonnée à l'origine $b_0$`, min: 0, max: 24, pas: 1, val: 4 }, { id: 'b1', nom: 'pente $b_1$', min: 0, max: 1.2, pas: .05, val: .9 }],
  point: { x: 30, pas: 5 },
  reperes: REG.x.map((x, i) => ({ x, y: REG.y[i] })),
  lecture: ({ x, y, p }) => {
    const sse = REG.x.reduce((s, X, i) => s + (REG.y[i] - p.b0 - p.b1 * X) ** 2, 0);
    const lu = Math.abs(sse - 14) < .01 ? "Tu as trouvé le minimum : c'est la droite de régression." : 'Le minimum possible est 14, atteint pour $b_0 = 12$ et $b_1 = 0{,}6$.';
    return r`Somme des carrés des erreurs : $${fr(sse, 1)}$<small>Pour $X = ${fr(x, 0)}$, la droite prédit $\hat Y = ${fr(p.b0)} + ${fr(p.b1)} \times ${fr(x, 0)} = ${fr(y, 1)}$. ${lu}</small>`;
  },
};

/* ---------- Visuels des questions de lecture graphique ---------- */
const lireDroite = (a, b, pts) => ({
  type: 'courbe', titre: 'Droite à lire', x: [-1, 6], y: [-1, 7], axes: ['x', 'y'],
  courbes: [{ f: x => a * x + b }],
  reperes: pts.map(([x, y]) => ({ x, y, nom: `(${x} ; ${y})`, dessus: a < 0 })),
});
const visBaseFixe = {
  type: 'courbe', titre: 'PIB réel et PIB nominal', x: [0, 20], y: [80, 220], axes: ['années', 'PIB'],
  courbes: [{ f: t => 100 * (1.015 * 1.02) ** t, nom: 'PIB nominal' }, { f: t => 100 * 1.015 ** t * 1.02 ** 6, nom: 'PIB réel', nomDessous: true, pointille: true }],
  point: { x: 14, pas: 1 },
  lecture: ({ x, y }) => r`Année ${fr(x, 0)} : nominal $\approx ${fr(y, 1)}$, réel $\approx ${fr(100 * 1.015 ** x * 1.02 ** 6, 1)}$`,
};
const visRecessionMuette = { ...visRecession, choisi: 1, lecture: ({ n, u }) => r`Trimestre ${n} : $${u < 0 ? '' : '+'}${fr(u, 1)}\,\%$` };
const visNuageFixe = {
  type: 'courbe', titre: 'Nuage de points', x: [-3.2, 3.2], y: [-3.2, 3.2], axes: ['X', 'Y'],
  courbes: [{ f: x => -.8 * x, pointille: true }],
  reperes: NUAGE.x.map((x, i) => ({ x, y: -.8 * x + .6 * NUAGE.z[i] })),
};
// Quatre points inventés dont la droite de régression est exactement Ŷ = 1 + X.
const visResidu = {
  type: 'courbe', titre: 'Nuage et droite de régression', x: [0, 10], y: [0, 12], axes: ['X', 'Y'],
  courbes: [{ f: x => 1 + x, nom: 'Ŷ = 1 + X' }],
  point: { x: 6, pas: 1 },
  reperes: [[2, 5, true], [4, 3, false], [6, 5, false], [8, 11, true]].map(([x, y, dessus]) => ({ x, y, nom: `(${x} ; ${y})`, dessus })),
  lecture: ({ x, y }) => r`Pour $X = ${fr(x, 0)}$, la droite prédit $\hat Y = ${fr(y, 0)}$`,
};

/* ---------- Graphiques redessinés des TD ---------- */
// Données des fichiers Excel des TD (arrondies), ou relevées à l'œil sur les figures des diapositives (la source le dit).
// Le visuel « courbe » n'affiche pas de titre : le titre et la source vont dans la légende (lecture), comme dans sujets.js.
const an = x => String(Math.round(x));
const HORS = 1e8; // valeur que le tracé ignore (|y| > 1e7) : coupe une courbe sans la faire échouer au contrôle
const sg = (v, d = 1) => `${v > .04 ? '+' : v < -.04 ? '−' : ''}${nb(Math.abs(v), d)}`;
// Un document : valeurs(d) dit ce qu'on lit au point mobile (leçons) ; sans point, la légende ne donne que le titre et la source.
const doc = (titre, source, spec, valeurs) => ({
  type: 'courbe', titre, source, etiX: an, ...spec,
  lecture: d => (valeurs && spec.point ? `${valeurs(d)}<small>${titre}. ${source}</small>` : `${titre}<small>${source}</small>`),
});
// Version pour une question : pas de point mobile, aucune valeur affichée.
const muet = v => { const { point, ...reste } = v; return { ...reste, lecture: () => `${v.titre}<small>${v.source}</small>` }; };

// TD 1, fichier Excel, 2e feuille : PIB réel annuel de la France et sa croissance (%). Valeurs du fichier divisées par 1 000.
// Le fichier écrit « dollars 2010 chaînés », la diapositive « USD 2015 constants » ; les valeurs sont celles de la série FRED du TD 2
// (millions d'euros chaînés de 2010 par trimestre, moyenne de l'année) : 563 en 2019, 503 en 2008, comme sur le graphique FRED.
const SRC_FR = r`TD 1, données : fichier Excel du TD, 2e feuille. Unité : milliards d'euros chaînés de 2010 par trimestre (moyenne de l'année), comme la série FRED du TD 2 ; le fichier écrit « dollars 2010 chaînés » et la diapositive « USD 2015 constants », mais les valeurs sont celles de FRED. Seules les évolutions comptent ici`;
const PIB_FR = [274.8, 278, 284.7, 288.3, 293.1, 298, 304.9, 312.8, 327.4, 342.4, 351.9, 356.5, 361.5, 360, 368.6, 377.7, 382.8, 392.4, 406, 419.2, 437.6, 445.6, 450.6,
  455.1, 466.5, 475.8, 489.8, 501.9, 503.2, 489.5, 498.5, 510.9, 512, 516.8, 522, 527.2, 531.1, 543.1, 551.7, 563.3, 520.5, 555.8, 571.4, 581.7, 590, 595.3];
const CROIS_FR = [1.2, 2.4, 1.3, 1.7, 1.7, 2.3, 2.6, 4.7, 4.6, 2.8, 1.3, 1.4, -.4, 2.4, 2.5, 1.3, 2.5, 3.5, 3.3, 4.4, 1.8, 1.1, 1, 2.5, 2, 2.9, 2.5, .3, -2.7,
  1.8, 2.5, .2, .9, 1, 1, .7, 2.3, 1.6, 2.1, -7.6, 6.8, 2.8, 1.8, 1.4, .9];
const pibFr = annuelle(1980, PIB_FR), croisFr = annuelle(1981, CROIS_FR), indFr = t => 100 * pibFr(t) / PIB_FR[0];
const lirePib = ({ x }) => `${an(x)} : PIB réel ≈ ${nb(pibFr(x), 1)} milliards d’euros${x > 1980.5 ? ` ; croissance sur un an : ${sg(croisFr(x))} %` : ''}`;
const visPibFr = doc('PIB réel de la France, 1980-2025', SRC_FR, { x: [1980, 2025], y: [250, 620], axes: ['', 'PIB réel (milliards d’euros)'], courbes: [{ f: pibFr }], point: { x: 2009, pas: 1 } }, lirePib);
const visPibFrZero = { ...visPibFr, y: [0, 650], point: { x: 2025, pas: 1 } };
const visCroisFr = {
  type: 'suite', titre: 'Taux de croissance annuel du PIB réel de la France', n: [1981, 2025], y: [-8, 8], etiX: an, axes: ['', 'croissance (%)'], choisi: 2009,
  u: n => CROIS_FR[n - 1981],
  lecture: ({ n, u }) => `${n} : ${sg(u)} % ; PIB réel ${nb(PIB_FR[n - 1981], 1)} → ${nb(PIB_FR[n - 1980], 1)} milliards d’euros<small>${u < 0 ? 'Barre sous zéro : le PIB réel baisse cette année-là.' : 'Barre au-dessus de zéro : le PIB réel augmente, même si la barre est plus courte que la précédente.'} Taux de croissance annuel du PIB réel de la France. ${SRC_FR} ; taux calculés.</small>`,
};
const visCroisFrQ = doc('Taux de croissance annuel du PIB réel de la France, 1981-2025', SRC_FR + ' ; taux calculés', { x: [1981, 2025], y: [-8, 8], axes: ['', 'croissance (%)'], courbes: [{ f: croisFr }], nuages: [{ pts: CROIS_FR.map((g, k) => [1981 + k, g]) }] });
const visIndiceFr = doc('PIB réel de la France en indice, base 100 en 1980', SRC_FR + ' ; indice calculé', { x: [1980, 2025], y: [80, 230], axes: ['', 'indice (1980 = 100)'], courbes: [{ f: indFr }], reperes: [{ x: 1980, y: 100, nom: 'base 100', dessus: true }], point: { x: 2000, pas: 1 } },
  ({ x, y }) => `${an(x)} : indice ≈ ${nb(y, 0)}, soit ${sg(y - 100, 0)} % depuis 1980`);
const visDeuxAxes = doc('Deux axes : PIB réel (axe de gauche) et taux de croissance (axe de droite)', SRC_FR + ' ; le taux de croissance est tracé sur un second axe, dont les graduations sont les repères « +8 % », « 0 % », « −8 % »',
  { x: [1981, 2025], y: [250, 650], axes: ['', 'PIB réel (milliards d’euros)'],
    courbes: [{ f: pibFr, nom: 'PIB réel (axe de gauche)', nomEn: .97, nomDessous: true }, { f: t => 450 + 20 * croisFr(t), nom: 'croissance (axe de droite)', nomEn: .33 }, { f: () => 450, pointille: true }],
    reperes: [{ x: 1999, y: 610, nom: '+8 %', dessus: true }, { x: 1999, y: 450, nom: '0 %', dessus: true }, { x: 1999, y: 290, nom: '−8 %', dessus: true }], point: { x: 2009, pas: 1 } },
  ({ x }) => `${an(x)} : PIB réel ≈ ${nb(pibFr(x), 1)} milliards d’euros (axe de gauche) ; croissance ${sg(croisFr(x))} % (axe de droite)`);
// Logarithme du PIB français et tendance linéaire de 1980-2007 (moindres carrés sur ln PIB), prolongée.
const tendFr = t => -32.63562 + .02280093 * t;
const visLnFr = doc('Logarithme du PIB réel de la France et tendance 1980-2007 prolongée', SRC_FR + ' ; logarithme et tendance calculés',
  { x: [1980, 2025], y: [12.4, 13.6], axes: ['', 'ln(PIB réel)'], courbes: [{ f: t => Math.log(pibFr(t) * 1000), nom: 'ln(PIB réel)', nomEn: .55, nomDessous: true }, { f: tendFr, nom: 'tendance 1980-2007', nomEn: .97, pointille: true }], point: { x: 2025, pas: 1 } },
  ({ x, y }) => `${an(x)} : ln(PIB) ≈ ${nb(y, 2)}${x >= 2008 ? ` ; le PIB est environ ${nb(100 * (1 - Math.exp(y - tendFr(x))), 0)} % sous la tendance d'avant 2008` : ''}`);

// TD 1, « Exemple : croissance du PIB » (CORE, figure 1.1). Relevé à l'œil, arrondi ; valeurs en dollars de 1990 (PPA).
const SRC_CROSSE = r`TD 1, d'après CORE, figure 1.1 (1000-2018 ; données Maddison, PIB par tête en dollars de 1990, en parité de pouvoir d'achat). Les séries s'arrêtent en 2018, comme dans le manuel : sur la diapositive, les dates de l'axe horizontal de la figure de droite sont décalées. Valeurs relevées à l'œil sur la figure et arrondies : seules les formes et les ordres de grandeur comptent`;
const CROSSE = [
  ['Grande-Bretagne', [[1000, 800], [1500, 1100], [1700, 1600], [1785, 2000], [1900, 4000], [1966, 8000], [1984, 16000], [2018, 25600]]],
  ['Japon', [[1000, 500], [1600, 550], [1850, 700], [1898, 1000], [1929, 2000], [1940, 2700], [1945, 1300], [1959, 4000], [1969, 8000], [1984, 16000], [2018, 22800]]],
  ['Italie', [[1000, 1450], [1400, 1700], [1600, 1350], [1800, 1400], [1909, 2000], [1940, 3000], [1945, 1600], [1957, 4000], [1967, 8000], [1992, 16000], [2018, 17500]]],
  ['Chine', [[1000, 1450], [1100, 1050], [1500, 1100], [1700, 800], [1850, 600], [1950, 450], [1976, 1000], [1989, 2000], [2000, 4000], [2018, 11400]]],
  ['Inde', [[1600, 650], [1700, 600], [1850, 530], [1900, 650], [1950, 620], [1981, 1000], [2007, 2000], [2018, 4300]]],
];
const L2 = CROSSE.map(([, pts]) => { const f = serie(pts.map(([a, v]) => [a, Math.log2(v / 250)])); return t => (t < pts[0][0] - 1e-9 ? HORS : f(t)); });
const autres = i => [0, 1, 2, 3, 4].filter(j => j !== i);
const crosse = (log, titre) => ({
  type: 'courbe', titre, source: SRC_CROSSE, x: [1000, 2020], etiX: an,
  y: log ? [0, 7.4] : [0, 30000], axes: ['', log ? 'doublements depuis 250 dollars' : 'PIB par tête (dollars de 1990)'],
  params: [{ id: 'p', nom: 'pays en bleu', min: 0, max: 4, pas: 1, val: 0 }],
  courbes: [0, 1, 2, 3, 4].map(k => ({ f: (t, p) => { const l = L2[k ? autres(p.p)[k - 1] : p.p](t); return log || l === HORS ? l : 250 * 2 ** l; } })),
  reperes: log ? ['500', '1 000', '2 000', '4 000', '8 000', '16 000', '32 000'].map((nom, k) => ({ x: 1015, y: k + 1, nom, dessus: true })) : [],
  lecture: ({ p }) => `En bleu : ${CROSSE[p.p][0]}. Les quatre autres pays sont en gris (curseur : 0 Grande-Bretagne, 1 Japon, 2 Italie, 3 Chine, 4 Inde).<small>${titre}. ${SRC_CROSSE}.</small>`,
});
const visCrosseLin = crosse(false, 'PIB par tête depuis l’an 1000, échelle linéaire');
const visCrosseLog = crosse(true, 'PIB par tête depuis l’an 1000, échelle logarithmique : une graduation = ×2');

// TD 1, exercice 1 du fichier Excel : croissants et vin rouge (année de base 1).
const N_CV = [200, 600, 1200], R_CV = [200, 350, 500];
const visCroissants = doc('PIB nominal et PIB réel de l’économie « croissants et vin »', r`TD 1, exercice 1 du fichier Excel (adapté de Mankiw) ; PIB recalculés à partir des prix et des quantités du fichier`,
  { x: [.8, 3.2], y: [0, 1300], etiX: x => (Math.abs(x - Math.round(x)) < 1e-6 ? `année ${Math.round(x)}` : ''), axes: ['', 'PIB'],
    courbes: [N_CV, R_CV].map((t, k) => { const s = serie(t.map((v, j) => [j + 1, v])); return { f: x => (x < 1 - 1e-9 || x > 3 + 1e-9 ? HORS : s(x)), nom: k ? 'PIB réel (base année 1)' : 'PIB nominal', nomEn: k ? .9 : .7, nomDessous: !!k, pointille: !!k }; }),
    nuages: [{ pts: N_CV.map((v, k) => [k + 1, v]) }, { pts: R_CV.slice(1).map((v, k) => [k + 2, v]) }], point: { x: 2, pas: 1 } },
  ({ x }) => { const k = Math.round(x) - 1; return `Année ${k + 1} : nominal ${N_CV[k]}, réel ${R_CV[k]}, déflateur ≈ ${nb(100 * N_CV[k] / R_CV[k], 0)}`; });

// TD 2 : dépenses des ménages de l'UE en 2019 (diagramme en secteurs de la diapositive, redessiné en barres, du plus gros poste au plus petit).
const BUDGET = [['Logement, eau, énergie', 24], ['Alimentation et boissons non alcoolisées', 13], ['Transports', 13], ['Biens et services divers', 11], ['Loisirs et culture', 9],
  ['Restaurants et hôtels', 9], ['Ameublement et équipement du logement', 7], ['Habillement et chaussures', 5], ['Alcool et tabac', 4], ['Santé', 4], ['Communications', 2], ['Éducation', 1]];
const visBudget = {
  type: 'suite', titre: 'Dépenses des ménages de l’UE par poste, 2019', n: [1, 12], y: [0, 28], etiX: () => '', axes: ['postes, du plus gros au plus petit', 'part (%)'], choisi: 1,
  u: n => BUDGET[n - 1][1],
  lecture: ({ n, u }) => `${BUDGET[n - 1][0]} : ${u} % des dépenses<small>Dépenses de consommation des ménages de l'UE en 2019, par poste. TD 2, données : Eurostat (diagramme en secteurs de la diapositive, redessiné en barres). Les parts arrondies totalisent 102 %.</small>`,
};
// TD 2, fichier Excel : PIB par habitant 2025 de 27 pays européens, regroupé en classes de 10 000 dollars.
const UE = [['Autriche', 62930], ['Belgique', 60750], ['Bulgarie', 20328], ['Croatie', 27104], ['Chypre', 41783], ['Tchéquie', 35917], ['Danemark', 76970], ['Estonie', 34418],
  ['Finlande', 56149], ['France', 48986], ['Allemagne', 60496], ['Grèce', 26948], ['Hongrie', 25907], ['Irlande', 131593], ['Italie', 43309], ['Lettonie', 26312], ['Lituanie', 32959],
  ['Luxembourg', 147252], ['Malte', 47907], ['Pays-Bas', 73684], ['Pologne', 28420], ['Portugal', 32082], ['Roumanie', 22538], ['Slovaquie', 28544], ['Slovénie', 37376], ['Espagne', 38627], ['Suède', 63133]];
const classeUE = k => UE.filter(([, v]) => Math.floor(v / 10000) === k);
const SRC_UE = r`TD 2, données : fichier Excel du TD (PIB par tête 2025, en dollars, de 27 pays de l'UE), classes de 10 000 dollars comme dans l'exemple NB.SI.ENS de la diapositive`;
const visHistoUE = {
  type: 'suite', titre: 'Histogramme du PIB par habitant de 27 pays européens, 2025', n: [2, 14], y: [0, 9], etiX: v => nb(v * 10000), axes: ['PIB par habitant (dollars)', 'nombre de pays'], choisi: 2,
  u: k => classeUE(k).length,
  lecture: ({ n, u }) => `De ${nb(n * 10000)} à moins de ${nb((n + 1) * 10000)} dollars : ${u} pays${u ? ` (${classeUE(n).map(c => c[0]).join(', ')})` : ''}<small>${SRC_UE}.</small>`,
};
const visHistoUEQ = { ...visHistoUE, choisi: 8, lecture: () => `Histogramme du PIB par habitant de 27 pays européens, 2025<small>${SRC_UE}.</small>` };
// TD 2 : CORE, figure 13.1 (diapositive « Scatterplot »), points relevés à l'œil. Abscisse : stress ; ordonnée : chômage, comme sur la diapositive.
const STRESS = [[1.2, 9.1, 'Nevada'], [-.4, 7, 'Californie'], [1.1, 7.3], [.4, 6.7], [1.9, 6.5], [.9, 6], [.9, 5.6], [1.3, 5.6], [1.1, 5.3], [1.2, 5.3], [.7, 5.2], [1.9, 5.5], [2, 5.5],
  [2.3, 5.6], [3.3, 5.9], [3.1, 5.5], [3.5, 5.7, 'Idaho'], [-.3, 5], [1.3, 4.7], [1.9, 4.6], [-.5, 4.5], [-.4, 4.5], [.6, 4.4], [.2, 4.3], [.3, 4.2], [.5, 4.1], [1.5, 4.4], [1.6, 4.4],
  [1.4, 4], [1.7, 4], [1.7, 3.8], [1.2, 3.8], [-2.2, 4, 'Virginie'], [0, 3.7], [3, 3.6], [-.1, 2.7], [-.5, 2.6], [2.5, 2.8], [2.5, 2.5], [1.7, 2.6], [3.2, 3], [1.5, 1.7],
  [-4.1, 2.2, 'Dakota du Sud'], [-3.6, .7, 'Dakota du Nord']];
const visStress = doc('Chômage et stress dans les États américains, 2007-2010', r`TD 2, d'après CORE, figure 13.1 : variation de l'indice de stress (recherches Google) en abscisse, variation du taux de chômage en points en ordonnée, comme sur la diapositive du TD 2 ; points relevés à l'œil`,
  { x: [-5, 5], y: [0, 10], axes: ['stress', 'chômage'], courbes: [{ f: x => 4.25 + .3 * x, nom: 'droite d’ajustement', nomEn: .3, nomDessous: true, pointille: true }], nuages: [{ pts: STRESS }] });
// TD 2 : salaire minimum américain (diapositive « chart junk », la bonne présentation).
const SMIC_US = [[1960, 1], [1970, 1.6], [1980, 3.1], [1990, 3.8]];
const visSmic = doc('Salaire minimum américain, 1960-1990', r`TD 2, diapositive « chart junk » (bonne présentation), d'après Anderson et al., Statistics for Managers ; montants en dollars courants`,
  { x: [1960, 1990], y: [0, 4.5], axes: ['', 'dollars'], courbes: [{ f: serie(SMIC_US) }], nuages: [{ pts: SMIC_US }], point: { x: 1980, pas: 10 } }, ({ x, y }) => `${an(x)} : ${nb(y, 2)} dollars`);
// TD 2, FRED : PIB nominal et réel de la France (milliards d'euros par trimestre), croissance trimestrielle et chômage. Relevés à l'œil.
const NOM_FRQ = serie([[2000, 358], [2002, 393], [2004, 417], [2006, 446], [2008, 499], [2008.75, 497], [2009.25, 480], [2010, 491], [2011, 512], [2012, 518], [2016, 555], [2018, 580],
  [2019.75, 611], [2020.25, 528], [2020.5, 595], [2021.5, 637], [2022, 655], [2024, 729], [2026, 758]]);
const REEL_FRQ = serie([[2000, 431], [2002, 445], [2004, 460], [2006, 485], [2008, 507], [2008.75, 502], [2009.25, 487], [2010, 496], [2011, 507], [2012, 511], [2016, 529], [2018, 548],
  [2019.75, 565], [2020.25, 464], [2020.5, 538], [2021.5, 563], [2022, 568], [2024, 586], [2026, 598]]);
const visFredPib = doc('PIB nominal et PIB réel de la France (FRED)', r`TD 2, graphique FRED de la diapositive (Eurostat, FMI) ; valeurs relevées à l'œil et arrondies, en milliards d'euros par trimestre (PIB réel en euros chaînés de 2010)`,
  { x: [2000, 2026], y: [300, 800], axes: ['', "milliards d'euros"], courbes: [{ f: NOM_FRQ, nom: 'PIB nominal', nomEn: .9 }, { f: REEL_FRQ, nom: 'PIB réel', nomEn: .9, nomDessous: true, pointille: true }], point: { x: 2010, pas: 1 } },
  ({ x }) => `${an(x)} : PIB nominal ≈ ${nb(NOM_FRQ(x), 0)}, PIB réel ≈ ${nb(REEL_FRQ(x), 0)}`);
const CR_FRQ = serie([[2003, .4], [2008, .4], [2008.25, -.5], [2008.5, -.2], [2008.75, -1.5], [2009, -1.9], [2009.25, 0], [2009.5, .3], [2011, .5], [2012.5, -.2], [2014, .2], [2017, .6], [2019.75, -.1],
  [2020, -5], [2020.25, -12], [2020.47, 15], [2020.53, 15], [2020.75, 0], [2021.5, 3], [2022, .3], [2026, .2]]);
const CHO_FRQ = serie([[2003, 8.3], [2006, 9], [2008, 7.2], [2010, 9.5], [2013.2, 10.4], [2015, 10.5], [2017, 9.8], [2019.75, 8.1], [2020.25, 7.2], [2020.5, 8.9], [2021, 8.1], [2022.5, 7.3], [2024, 7.5], [2026, 8.3]]);
const trim = t => `${['1er', '2e', '3e', '4e'][Math.round((t - Math.floor(t + 1e-9)) * 4) % 4]} trimestre ${Math.floor(t + 1e-9)}`;
const visFredChomage = doc('Croissance trimestrielle du PIB réel et taux de chômage, France (FRED)', r`TD 2, graphique FRED de la diapositive (Eurostat, OCDE) ; valeurs relevées à l'œil et arrondies, en %`,
  { x: [2003, 2026], y: [-14, 16], axes: ['', '%'], courbes: [{ f: CR_FRQ, nom: 'croissance du PIB réel', nomEn: .3, nomDessous: true }, { f: CHO_FRQ, nom: 'taux de chômage', nomEn: .3 }], point: { x: 2009, pas: .25 } },
  ({ x }) => `${trim(x)} : croissance ≈ ${sg(CR_FRQ(x))} %, chômage ≈ ${nb(CHO_FRQ(x), 1)} %`);

// TD 3 : boîtes à moustaches de la diapositive (PIB par habitant). Quartiles et moustaches relevés à l'œil, le reste lu dans le tableau de la diapositive.
const boite = (q1, q3, l) => x => (x < q1 - 1e-9 || x > q3 + 1e-9 ? HORS : Math.min(l + .3, l - .3 + 1.2 * Math.min(x - q1, q3 - x)));
const seg = (a, b, y) => x => (x >= a - 1e-9 && x <= b + 1e-9 ? y : HORS);
const trait = (a, l) => x => (x >= a - 1e-9 && x <= a + .5 + 1e-9 ? l - .3 + 1.2 * (x - a) : HORS);
const moustaches = (w0, q1, q3, w1, l) => x => ((x >= w0 - 1e-9 && x <= q1 + 1e-9) || (x >= q3 - 1e-9 && x <= w1 + 1e-9) ? l : HORS);
const boiteEntiere = ([w0, q1, med, q3, w1], l) => [boite(q1, q3, l), seg(q1, q3, l - .3), trait(med, l), moustaches(w0, q1, q3, w1, l)].map(f => ({ f }));
const SRC_BOITES = r`TD 3, diapositive « Distributions de revenu US et UE » : N, minimum, maximum, moyenne, médiane et écart type lus dans le tableau ; quartiles et moustaches relevés à l'œil sur les boîtes`;
const visBoitesQ = {
  type: 'courbe', titre: 'PIB par habitant : pays européens et États américains', source: SRC_BOITES, x: [0, 160], y: [0, 3], etiX: an, axes: ['milliers de dollars', ''],
  courbes: [{ f: () => HORS }, ...boiteEntiere([13.5, 34.5, 46, 62, 90.5], 2), ...boiteEntiere([39, 54, 60.5, 68.5, 88], 1)],
  nuages: [{ pts: [[49.1, 2], [61.8, 1]], nom: 'moyenne' }, { pts: [[115.7, 2], [132.4, 2], [90.7, 1]], nom: 'valeurs isolées' }],
  reperes: [{ x: 3, y: 2.5, nom: 'pays européens (N = 43)', dessus: true }, { x: 3, y: 1.5, nom: 'États américains (N = 50)', dessus: true }],
  lecture: () => `PIB par habitant : pays européens (en haut) et États américains (en bas)<small>${SRC_BOITES}.</small>`,
};
const visBoites = { ...visBoitesQ, lecture: () => `Europe : médiane 46 210, moyenne 49 139, écart type 24 265. États-Unis : médiane 60 361, moyenne 61 769, écart type 11 341.<small>Boîte : du premier au troisième quartile ; trait dans la boîte : médiane ; point plein : moyenne ; cercles : valeurs isolées. ${SRC_BOITES}.</small>` };
// TD 2, fichier Excel, 2e feuille : revenu disponible par tête 2024 des régions (milliers de dollars PPA). Léger décalage vertical pour éviter que les points se cachent.
const REG_FR = [['Île-de-France', 35.6], ['Centre-Val de Loire', 30.8], ['Bourgogne-Franche-Comté', 30.8], ['Normandie', 29.8], ['Hauts-de-France', 27.6], ['Grand Est', 30.1], ['Pays de la Loire', 29.4],
  ['Bretagne', 30.2], ['Nouvelle-Aquitaine', 30.3], ['Occitanie', 28.9], ['Auvergne-Rhône-Alpes', 30.6], ["Provence-Alpes-Côte d'Azur", 30.4], ['Corse', 30.5], ['Guadeloupe', 24.2],
  ['Martinique', 26.8], ['Guyane', 16.3], ['La Réunion', 26.2], ['Mayotte', 10.5]];
const REG_IT = [['Piémont', 35.2], ["Val d'Aoste", 34.4], ['Ligurie', 34.9], ['Lombardie', 38.8], ['Abruzzes', 28.8], ['Molise', 26.8], ['Campanie', 23.2], ['Pouilles', 24.8], ['Basilicate', 25.3],
  ['Calabre', 23.7], ['Sicile', 24.5], ['Sardaigne', 27.3], ['Bolzano', 43.6], ['Trente', 34.3], ['Vénétie', 34.6], ['Frioul-Vénétie julienne', 33.9], ['Émilie-Romagne', 37.4],
  ['Toscane', 33.2], ['Ombrie', 31.7], ['Marches', 32], ['Latium', 32.7]];
const montres = ['Mayotte', 'Guyane', 'Île-de-France', 'Campanie', 'Bolzano', 'Lombardie'];
const bande = (t, l) => t.map(([nom, v], k) => [v, l + (k % 3 - 1) * .12, montres.includes(nom) ? nom : '']);
const visRegions = doc('Revenu disponible par habitant des régions françaises et italiennes, 2024', r`TD 2, données : fichier Excel du TD, 2e feuille (revenu disponible par tête en 2024, dollars en parité de pouvoir d'achat). France : moyenne 27 700, médiane 30 000, écart type 5 700 ; Italie : moyenne 31 500, médiane 32 700, écart type 5 400 (calculés, arrondis)`,
  { x: [5, 45], y: [0, 3], axes: ['milliers de dollars PPA', ''], nuages: [{ pts: bande(REG_FR, 2), nom: 'régions françaises (en haut)' }, { pts: bande(REG_IT, 1), nom: 'régions italiennes (en bas)' }],
    reperes: [{ x: 27.7, y: 2.45, nom: 'moyenne', dessus: true }, { x: 31.5, y: 1.45, nom: 'moyenne', dessus: true }] });

// TD 4, fichier Excel : heures travaillées (2014) et années de démocratie (jusqu'en 2015), 19 pays. Droite de régression recalculée : Ĥ = 2 162,7 − 6,868 A.
const DEMO = [['Australie', 1803, 61], ['Danemark', 1438, 97], ['Allemagne', 1371, 82], ['Pays-Bas', 1420, 93], ['États-Unis', 1765, 46], ['Suède', 1609, 96], ['Royaume-Uni', 1675, 89],
  ['France', 1474, 73], ['Italie', 1734, 71], ['Belgique', 1575, 69], ['Canada', 1688, 86], ['Suisse', 1568, 46], ['Finlande', 1643, 111], ['Norvège', 1427, 99], ['Autriche', 1629, 78],
  ['Corée du Sud', 2124, 29], ['Japon', 1729, 65], ['Pologne', 2039, 35], ['Mexique', 2137, 20]];
const visDemo = doc('Années de démocratie et heures travaillées, 19 pays', r`TD 4, données : fichier Excel du TD (heures moyennes travaillées par an en 2014, nombre d'années de démocratie jusqu'en 2015) ; droite de régression recalculée`,
  { x: [0, 120], y: [1200, 2300], axes: ['années de démocratie', 'heures par an'], courbes: [{ f: x => 2162.7 - 6.868 * x, nom: 'droite de régression', nomEn: .97, pointille: true }],
    nuages: [{ pts: DEMO.map(([p, h, a]) => [a, h, ['Mexique', 'Corée du Sud', 'Allemagne', 'Finlande', 'France'].includes(p) ? p : '']) }], point: { x: 70, pas: 5 } },
  ({ x, y }) => `Pour ${an(x)} années de démocratie, la droite prédit ≈ ${nb(y, 0)} heures travaillées par an`);
// TD 4, fichier Excel (FRED) : consommation (PCECC96) et revenu disponible (DSPIC96) réels des États-Unis, milliards de dollars de 2017, moyennes annuelles 1959-2025.
const C_US = [2074, 2131, 2175, 2282, 2376, 2518, 2677, 2829, 2914, 3082, 3197, 3272, 3397, 3605, 3783, 3752, 3837, 4051, 4222, 4407, 4511, 4497, 4560, 4626, 4888, 5145, 5412, 5635, 5826,
  6069, 6246, 6372, 6384, 6619, 6849, 7115, 7324, 7579, 7864, 8282, 8727, 9167, 9394, 9633, 9938, 10312, 10677, 10987, 11254, 11271, 11124, 11336, 11528, 11686, 11890, 12226, 12639,
  12949, 13291, 13655, 13948, 13597, 14798, 15228, 15578, 16030, 16451];
const Y_US = [2358, 2420, 2505, 2627, 2726, 2919, 3101, 3266, 3409, 3564, 3685, 3855, 4033, 4227, 4490, 4440, 4549, 4694, 4842, 5063, 5162, 5201, 5321, 5439, 5632, 6009, 6195, 6430, 6548,
  6879, 7079, 7225, 7286, 7576, 7699, 7909, 8169, 8423, 8724, 9238, 9537, 10004, 10297, 10615, 10884, 11233, 11365, 11778, 12054, 12244, 12273, 12505, 12775, 13125, 12937, 13384, 13909,
  14172, 14614, 15144, 15617, 16613, 17285, 16300, 17267, 17828, 18119];
const visConsoUS = doc('Consommation et revenu disponible réels, États-Unis, 1959-2025', r`TD 4, données : fichier Excel du TD (FRED, séries PCECC96 et DSPIC96, milliards de dollars de 2017 ; un point par année, moyenne des trimestres) ; droite recalculée sur les données trimestrielles du fichier`,
  { x: [0, 20000], y: [0, 18000], etiX: v => nb(v), axes: ['revenu disponible', 'consommation'], courbes: [{ f: y => -164.8 + .9132 * y, nom: 'droite de régression', nomEn: .62, nomDessous: true, pointille: true }],
    nuages: [{ pts: Y_US.map((y, k) => [y, C_US[k]]) }], point: { x: 10000, pas: 1000 } },
  ({ x, y }) => `Revenu disponible ${nb(x, 0)} : la droite prédit une consommation ≈ ${nb(y, 0)}`);
// Résidus trimestriels e = C − Ĉ de la régression C = −164,8 + 0,9132 (Y − T) estimée sur le fichier (1er trimestre 1959 → 3e trimestre 2026).
const RESIDUS = [78, 76, 100, 87, 82, 95, 82, 86, 64, 62, 42, 41, 41, 43, 49, 60, 55, 54, 59, 39, 36, 10, 22, -2, 23, 21, -10, 8, 20, 20, 15, -8, -37, -22, -37, -42, -24, -30, 17, 5, 32, 20, -32,
  -33, -49, -77, -104, -104, -112, -134, -127, -113, -85, -57, -76, -146, -108, -144, -149, -206, -171, -119, -107, -156, -119, -244, -128, -119, -92, -79, -70, -45, -6, -24, -45, -66, -78,
  -34, -51, -46, -79, -39, -17, -16, -40, -101, -103, -106, -83, -86, -168, -203, -181, -198, -192, -130, -133, -73, -61, -95, -154, -170, -203, -182, -80, -142, -24, -75, -104, -117, -51,
  -17, -55, 85, 45, -29, -25, -51, -61, -52, -92, -42, -25, -53, -52, -81, -57, -53, -97, -94, -87, -143, -153, -172, -132, -83, -84, -45, 25, 37, 70, 54, 66, 39, -5, 38, 37, 46, 44, 56, 42,
  63, 73, 40, 80, 56, -36, -9, 14, 71, 67, 192, 228, 244, 224, 203, 170, 189, 149, 175, -6, 304, 100, 71, 126, 121, 166, 167, 138, 180, 228, 180, 235, 232, 440, 463, 513, 440, 363, 379, 434,
  408, 394, 369, 425, 456, 394, 197, 327, 99, 79, -51, 161, 132, 130, 43, 62, 88, 16, 51, 24, 18, -79, -138, -20, -304, 256, 201, 208, 297, 201, 166, 172, 138, 62, 110, 129, 108, 100, 190,
  207, 190, 155, 77, 73, 136, 91, 42, -40, -130, -281, -153, -91, -68, -390, -3032, -1357, -857, -2379, -581, -314, -9, 476, 678, 503, 376, 107, -45, -62, -100, -186, -149, -53, 45, 25, -1,
  98, 156, 85, 247, 308];
const visResidus = doc('Résidus de la régression de la consommation sur le revenu disponible, États-Unis', r`TD 4, données : fichier Excel du TD (FRED) ; résidus recalculés trimestre par trimestre, $e = C - \hat C$, en milliards de dollars de 2017. La diapositive montre le pic de 2020 vers le haut : son graphique est tracé avec le signe inverse`,
  { x: [1959, 2027], y: [-3200, 800], axes: ['', 'résidu'], nuages: [{ pts: RESIDUS.map((e, k) => [1959 + k / 4, e]) }] });
// Version pour les questions : la légende ne dit pas dans quel sens va le pic de 2020.
const visResidusQ = { ...visResidus, lecture: () => `${visResidus.titre}<small>TD 4, données : fichier Excel du TD (FRED) ; résidus recalculés trimestre par trimestre, $e = C - \hat C$, en milliards de dollars de 2017.</small>` };
// Versions muettes pour les questions : aucune valeur lue à la place de l'étudiant.
const [visPibFrQ, visIndiceFrQ, visDeuxAxesQ, visLnFrQ, visCroissantsQ, visSmicQ, visFredPibQ, visFredChomageQ, visDemoQ, visConsoUSQ] =
  [visPibFr, visIndiceFr, visDeuxAxes, visLnFr, visCroissants, visSmic, visFredPib, visFredChomage, visDemo, visConsoUS].map(muet);

/* ---------- Questions générées (calculs faisables de tête) ---------- */
const genValeur = () => {
  const a = tirer([-3, -2, 2, 3]), x1 = tirer([2, 3, 4]), y1 = entier(5, 15), b = y1 - a * x1;
  return { enonce: r`Une droite de pente $${a}$ passe par le point $(${x1}\,;\,${y1})$. Que vaut son ordonnée à l'origine ?`,
    choix: [`$${b}$`, `$${y1 + a * x1}$`, `$${y1 - a}$`], bonne: 0,
    pourquoi: [r`Pour revenir de $x = ${x1}$ à $x = 0$, on recule de ${x1} unités : $y$ varie de $${a} \times (-${x1}) = ${-a * x1}$. Donc $b = ${y1} ${signe(-a * x1, 0)} = ${b}$.`,
      r`Erreur de signe : tu as avancé de ${x1} unités au lieu de reculer jusqu'à $x = 0$. On résout $${y1} = ${a} \times ${x1} + b$, donc $b = ${y1} - ${par(a * x1, 0)}$.`,
      r`Tu as reculé d'une seule unité, comme si le point était en $x = 1$. Il faut reculer de ${x1} unités : $b = ${y1} - ${par(a, 0)} \times ${x1}$.`],
    correction: [[r`Le point vérifie l'équation $y = ax + b$.`, r`${y1} = ${a} \times ${x1} + b`], [r`On isole $b$.`, r`b = ${y1} - ${par(a * x1, 0)} = ${b}`]] };
};
const genPente = () => {
  const a = tirer([-3, -2, 2, 3, 4]), b = entier(1, 5), x1 = entier(0, 2), dx = tirer([2, 4, 5]), x2 = x1 + dx;
  const y1 = a * x1 + b, y2 = a * x2 + b, dy = y2 - y1;
  return { enonce: r`Une droite passe par les points $(${x1}\,;\,${y1})$ et $(${x2}\,;\,${y2})$. Quelle est sa pente ?`,
    choix: [`$${a}$`, r`$${a < 0 ? '-' : ''}\dfrac{1}{${Math.abs(a)}}$`, `$${dy}$`], bonne: 0,
    pourquoi: [r`$\Delta y = ${dy}$ et $\Delta x = ${dx}$, donc la pente vaut $\dfrac{${dy}}{${dx}} = ${a}$.`,
      r`Tu as inversé le rapport. La pente est $\dfrac{\Delta y}{\Delta x}$, pas $\dfrac{\Delta x}{\Delta y}$.`,
      r`C'est seulement la variation de $y$. Il reste à la diviser par la variation de $x$, qui vaut ${dx}.`],
    correction: [[r`Variation de $y$ : arrivée moins départ.`, r`\Delta y = ${y2} - ${par(y1)} = ${dy}`], [r`Variation de $x$.`, r`\Delta x = ${x2} - ${x1} = ${dx}`], [r`La pente est le rapport des deux.`, r`a = \dfrac{${dy}}{${dx}} = ${a}`]] };
};
const genTaux = () => {
  const [p1, p2, tot] = tirer([[10, 20, 32], [20, 10, 32], [25, -20, 0], [50, -20, 20], [20, -25, -10], [10, 10, 21], [50, -50, -25]]);
  const mot = p => p < 0 ? `baisse de ${-p} %` : `augmente de ${p} %`, pc = p => (p > 0 ? '+' : p < 0 ? '−' : '') + Math.abs(p) + ' %';
  const f1 = 1 + p1 / 100, f2 = 1 + p2 / 100;
  return { enonce: r`Le PIB par tête d'un pays ${mot(p1)} une année, puis ${mot(p2)} l'année suivante. Sur les deux ans, il a varié de :`,
    choix: [pc(tot), pc(p1 + p2), r`impossible à dire sans connaître le niveau de départ`], bonne: 0,
    pourquoi: [r`Les taux se composent : on multiplie les coefficients, $${fr(f1)} \times ${fr(f2)} = ${fr(f1 * f2)}$, soit ${pc(tot)}.`,
      r`On n'additionne pas des taux de croissance : le second s'applique à un niveau qui a déjà changé. $${fr(f1)} \times ${fr(f2)} = ${fr(f1 * f2)}$, pas $${fr(1 + (p1 + p2) / 100)}$.`,
      r`Le niveau de départ s'efface : quel qu'il soit, il est multiplié par $${fr(f1)}$ puis par $${fr(f2)}$. Essaie avec 100.`],
    correction: [[r`Coefficient multiplicateur de chaque année.`, r`${fr(f1)} \quad\text{et}\quad ${fr(f2)}`], [r`On les multiplie.`, r`${fr(f1)} \times ${fr(f2)} = ${fr(f1 * f2)}`], [r`On revient à un taux.`, r`${fr(f1 * f2)} - 1 = ${fr(tot / 100)}`]] };
};
const genDeflateur = () => {
  const reel = tirer([200, 400, 500, 1000]), d = tirer([110, 120, 125, 150]), nominal = reel * d / 100;
  return { enonce: r`Une année donnée, le PIB nominal vaut ${nb(nominal)} et le PIB réel ${nb(reel)}. Que vaut le déflateur du PIB ?`,
    choix: [`${d}`, `${nb(100 * reel / nominal, 1)}`, `${d - 100}`], bonne: 0,
    pourquoi: [r`$100 \times \dfrac{${fr(nominal)}}{${fr(reel)}} = ${d}$ : les prix sont ${d - 100} % plus élevés que l'année de base.`,
      r`Tu as inversé le rapport. Le nominal est au numérateur, le réel au dénominateur.`,
      r`${d - 100} % est la hausse des prix depuis l'année de base. Le déflateur, lui, est un indice qui part de 100 : il vaut ${d}.`],
    correction: [[r`On applique la formule.`, r`\text{déflateur} = 100 \times \dfrac{\text{PIB nominal}}{\text{PIB réel}}`], [r`On remplace.`, r`100 \times \dfrac{${fr(nominal)}}{${fr(reel)}} = ${d}`]] };
};
const genMediane = () => {
  const [liste, med, moy] = tirer([[[12, 3, 40, 7, 8], 8, 14], [[9, 2, 30, 4, 5], 5, 10], [[15, 6, 50, 9, 10], 10, 18], [[20, 5, 60, 7, 8], 8, 20], [[6, 1, 25, 3, 5], 5, 8]]);
  const tri = [...liste].sort((a, b) => a - b);
  return { enonce: r`Quelle est la médiane de la série ${liste.join(', ')} ?`,
    choix: [`${med}`, `${moy}`, `${liste[2]}`], bonne: 0,
    pourquoi: [r`Une fois la série rangée (${tri.join(', ')}), la valeur du milieu, la troisième, est ${med}.`,
      r`${moy} est la moyenne : la somme (${moy * 5}) divisée par 5. Elle est tirée vers le haut par la valeur ${tri[4]}.`,
      r`${liste[2]} est au milieu de la liste telle qu'elle est écrite, mais la liste n'est pas rangée. Il faut trier avant de chercher le milieu.`],
    correction: [[r`On range les valeurs par ordre croissant.`, r`${tri.join(' \\quad ')}`], [r`Cinq valeurs : la médiane est la troisième.`, r`\dfrac{5 + 1}{2} = 3 \quad\Rightarrow\quad \text{médiane} = ${med}`]] };
};
const genPrevision = () => {
  const b1 = tirer([.5, .8]), b0 = tirer([10, 20, 50]), X = tirer([100, 200]), d = tirer([-15, -12, -8, 8, 12, 15]), pred = b0 + b1 * X, Y = pred + d;
  const pos = e => e > 0 ? 'le point est au-dessus de la droite' : 'le point est sous la droite';
  return { enonce: r`Une régression donne $\hat Y = ${b0} + ${fr(b1)}\,X$. Pour une observation, $X = ${X}$ et $Y = ${Y}$. Que vaut son résidu ?`,
    choix: [`$${d}$ : ${pos(d)}`, `$${-d}$ : ${pos(-d)}`, `$${b0 + d}$ : ${pos(b0 + d)}`], bonne: 0,
    pourquoi: [r`Valeur prédite : $${b0} + ${fr(b1)} \times ${X} = ${pred}$. Résidu : $e = Y - \hat Y = ${Y} - ${pred} = ${d}$. ${d > 0 ? 'Positif : la valeur observée dépasse la prévision.' : 'Négatif : la valeur observée est sous la prévision.'}`,
      r`Tu as calculé $\hat Y - Y$. Le résidu est observé <b>moins</b> prédit : $${Y} - ${pred} = ${d}$.`,
      r`Tu as oublié l'ordonnée à l'origine dans la prévision : $\hat Y = ${b0} + ${fr(b1)} \times ${X} = ${pred}$, pas $${fr(b1 * X)}$.`],
    correction: [[r`Valeur prédite.`, r`\hat Y = ${b0} + ${fr(b1)} \times ${X} = ${pred}`], [r`Résidu : observé moins prédit.`, r`e = ${Y} - ${pred} = ${d}`]] };
};
const genR2 = () => {
  const sst = tirer([100, 200, 400]), k = tirer([60, 75, 80, 90]), ssr = sst * k / 100;
  return { enonce: r`Dans une régression, la somme totale des carrés vaut $SST = ${sst}$ et la somme des carrés de la régression $SSR = ${ssr}$. Que vaut $r^2$ ?`,
    choix: [`$${fr(k / 100)}$`, `$${fr(1 - k / 100)}$`, `$${fr(sst / ssr)}$`], bonne: 0,
    pourquoi: [r`$r^2 = \dfrac{SSR}{SST} = \dfrac{${ssr}}{${sst}} = ${fr(k / 100)}$ : la droite explique ${k} % de la variation de $Y$.`,
      r`${fr(1 - k / 100).replace('{,}', ',')} est la part <b>non</b> expliquée, $SSE / SST$. Le $r^2$ est la part expliquée.`,
      r`Tu as inversé le rapport. Un $r^2$ ne dépasse jamais 1 : c'est une part.`],
    correction: [[r`La formule.`, r`r^2 = \dfrac{SSR}{SST}`], [r`On remplace.`, r`r^2 = \dfrac{${ssr}}{${sst}} = ${fr(k / 100)}`]] };
};

export default {
  id: 'outils',
  nom: 'Outils quantitatifs',
  horsEpreuve: true, // aucun TD n'est une section de l'examen final (consigne du 11 décembre) : plus de questions, chapitre signalé en rouge
  quoi: "Les outils des TD : fonctions, taux de croissance, lecture de graphiques, statistiques, régression.",
  figure: 'barres',
  notions: [
    /* ================= TD 1 ================= */
    {
      id: 'affine', nom: 'Fonctions affines',
      etapes: [
        { titre: 'Une droite pour décrire une relation',
          texte: r`<p class="idee">Une fonction affine décrit une relation où, chaque fois que $x$ augmente de 1, $y$ change toujours de la même quantité.</p>
            <div class="regle">$$f(x) = ax + b$$ $a$ et $b$ sont des constantes (des nombres fixés), $x$ est la variable.</div>
            <p>Exemple : un taxi facture 2 € de prise en charge, puis 0,50 € par kilomètre. Pour $x$ kilomètres, le prix est $0{,}5x + 2$. Ici $a = 0{,}5$ et $b = 2$.</p>
            <p>Le graphe d'une fonction affine dans le plan $(x, y)$ est une <b>droite</b> d'équation $y = ax + b$.</p>
            <p class="note">Bouge les deux curseurs, puis fais glisser le point : la droite ne se courbe jamais.</p>`,
          visuel: droite() },
        { titre: 'La pente a',
          texte: r`<p class="idee">La pente dit de combien $y$ varie quand $x$ augmente de 1.</p>
            <div class="regle">$$a = \dfrac{\Delta y}{\Delta x} = \dfrac{\text{variation de } y}{\text{variation de } x}$$ On l'appelle aussi <b>coefficient directeur</b>.</div>
            <p>Le symbole $\Delta$ (delta) veut dire « variation de ». $\Delta x = 4$ signifie que $x$ a augmenté de 4.</p>
            <ul><li>$a > 0$ : la droite monte.</li><li>$a < 0$ : la droite descend.</li><li>$a = 0$ : la droite est horizontale.</li><li>Plus $a$ est loin de zéro, plus la droite est raide.</li></ul>
            <p>Les deux droites de la diapositive : $y = 0{,}5x + 2$ monte (pente $0{,}5$), $y = -x + 5$ descend (pente $-1$).</p>`,
          visuel: visDeuxDroites },
        { titre: "L'ordonnée à l'origine b",
          texte: r`<p class="idee">$b$ est la valeur de $y$ quand $x = 0$. C'est l'endroit où la droite coupe l'axe vertical.</p>
            <p>Vérification : $f(0) = a \times 0 + b = b$.</p>
            <p>Changer $b$ déplace toute la droite vers le haut ou vers le bas, sans changer son inclinaison : la nouvelle droite est <b>parallèle</b> à l'ancienne.</p>
            <div class="piege"><b>Piège.</b> Ne confonds pas les deux rôles. $a$ règle l'inclinaison, $b$ règle la hauteur de départ.</div>`,
          visuel: { type: 'schema', forme: 'colonnes', items: [
            { nom: 'Si $a$ change', points: ["La droite pivote autour du point $(0 ; b)$", 'Elle devient plus ou moins raide', "L'ordonnée à l'origine ne bouge pas"] },
            { nom: 'Si $b$ change', points: ['La droite glisse vers le haut ou vers le bas', 'Elle reste parallèle à elle-même', 'La pente ne bouge pas'] },
          ] } },
        { titre: "Exemple résolu : retrouver l'équation d'une droite",
          texte: r`<p>Une droite passe par les points $(0 ; 5)$ et $(5 ; 0)$. Quelle est son équation ?</p>`,
          lignes: [
            [r`On lit $b$ au point où $x = 0$.`, r`b = 5`],
            [r`On calcule la variation de $y$ entre les deux points : arrivée moins départ.`, r`\Delta y = 0 - 5 = -5`],
            [r`Puis la variation de $x$.`, r`\Delta x = 5 - 0 = 5`],
            [r`La pente est le rapport des deux.`, r`a = \dfrac{\Delta y}{\Delta x} = \dfrac{-5}{5} = -1`],
            [r`On assemble. C'est la deuxième droite de la diapositive.`, r`y = -x + 5`],
          ] },
        { titre: 'Application : la fonction de consommation keynésienne',
          texte: r`<p class="idee">En macroéconomie, on suppose que la consommation des ménages est une fonction affine de leur revenu.</p>
            <div class="regle">$$C(Y) = c_1 Y + c_0$$ $C$ : consommation des ménages. $Y$ : revenu.</div>
            <p>Exemple du TD : $C(Y) = 0{,}6\,Y + 12\,000$.</p>
            <ul><li>$c_0 = 12\,000$ est l'ordonnée à l'origine : la <b>consommation autonome</b>, celle qui est indépendante du revenu courant.</li>
            <li>$c_1 = 0{,}6$ est la pente : la <b>propension marginale à consommer</b> (PmC), la variation de la consommation quand le revenu varie d'une unité. Un euro de revenu en plus augmente la consommation de 60 centimes.</li></ul>
            <p class="note">Tu retrouves cette droite dans le chapitre sur le modèle du multiplicateur (unité 14 du manuel).</p>`,
          visuel: visConso },
        { titre: 'Valeurs raisonnables et déplacements de la droite',
          texte: r`<p>La diapositive pose trois questions sur $c_0$ et $c_1$. Voici les réponses.</p>
            <ul><li><b>Valeurs raisonnables.</b> $c_0$ est positif. $c_1$ est compris entre 0 et 1 : seule une partie d'une hausse de revenu est consommée, le reste est épargné. Le manuel retient 0,6 en moyenne.</li>
            <li><b>Si $c_0$ augmente</b>, la droite se déplace vers le haut, parallèlement à elle-même : on consomme plus à chaque niveau de revenu.</li>
            <li><b>Si $c_1$ diminue</b>, la droite devient moins pentue. Elle pivote autour de son point de départ $c_0$ : la consommation réagit moins au revenu.</li></ul>
            <div class="piege"><b>Piège.</b> Une hausse de $c_0$ ne rend pas la droite plus raide. Seul $c_1$ change l'inclinaison.</div>`,
          visuel: { type: 'schema', forme: 'colonnes', items: [
            { nom: 'Si $c_0$ augmente', points: ['Déplacement parallèle vers le haut', 'Même pente', 'Plus de consommation à chaque niveau de revenu'] },
            { nom: 'Si $c_1$ diminue', points: ['Droite moins pentue', 'Même ordonnée à l\'origine $c_0$', 'La consommation réagit moins à une variation du revenu'] },
          ] } },
        { titre: 'À toi',
          question: { enonce: r`Avec $C(Y) = 0{,}6\,Y + 12\,000$, le revenu $Y$ passe de 20 000 à 25 000. Comment évolue la consommation ?`,
            choix: [r`De 24 000 à 27 000 : elle augmente de 3 000`, r`De 24 000 à 29 000 : elle augmente de 5 000`, r`De 12 000 à 15 000 : elle augmente de 3 000`], bonne: 0,
            pourquoi: [r`$C(20\,000) = 12\,000 + 12\,000 = 24\,000$ et $C(25\,000) = 15\,000 + 12\,000 = 27\,000$. La hausse vaut $0{,}6 \times 5\,000 = 3\,000$ : seule la pente joue sur la variation.`,
              r`Tu as fait comme si chaque euro de revenu en plus était entièrement consommé (pente 1). La pente vaut $0{,}6$ : sur 5 000 de revenu en plus, 3 000 sont consommés.`,
              r`La variation est juste, mais tu as oublié l'ordonnée à l'origine $12\,000$ dans les niveaux : $0{,}6 \times 20\,000 = 12\,000$ n'est que la partie liée au revenu.`] } },
      ],
      formules: [
        { tex: r`f(x) = ax + b`, quand: 'Fonction affine : son graphe est une droite. $a$ et $b$ sont des constantes.', mots: 'affine droite fonction linéaire équation' },
        { tex: r`a = \dfrac{\Delta y}{\Delta x}`, quand: 'Pente, ou coefficient directeur : la variation de $y$ quand $x$ augmente de 1.', mots: 'pente coefficient directeur delta variation' },
        { titre: "Ordonnée à l'origine", quand: 'Le nombre $b$ : la valeur de $y$ quand $x = 0$, là où la droite coupe l\'axe vertical.', mots: 'ordonnée origine b intercept' },
        { tex: r`C(Y) = c_1 Y + c_0`, quand: 'Fonction de consommation keynésienne : $c_0$ consommation autonome, $c_1$ propension marginale à consommer (entre 0 et 1).', mots: 'consommation keynes PmC propension marginale autonome' },
      ],
      cartes: [
        { recto: r`Que représente $a$ dans $y = ax + b$ ?`, verso: r`La pente (ou coefficient directeur) : $\dfrac{\Delta y}{\Delta x}$, la variation de $y$ quand $x$ augmente de 1.` },
        { recto: r`Que représente $b$ dans $y = ax + b$ ?`, verso: r`L'ordonnée à l'origine : la valeur de $y$ quand $x = 0$.` },
        { recto: r`Une droite descend de gauche à droite. Quel est le signe de sa pente ?`, verso: r`Négatif : $a < 0$.` },
        { recto: r`Comment calculer la pente d'une droite à partir de deux points ?`, verso: r`Variation de $y$ divisée par variation de $x$ : $\dfrac{y_2 - y_1}{x_2 - x_1}$.` },
        { recto: r`Dans $C = c_0 + c_1 Y$, comment s'appellent $c_0$ et $c_1$ ?`, verso: r`$c_0$ : consommation autonome. $c_1$ : propension marginale à consommer.` },
        { recto: r`Que devient la droite de consommation si $c_0$ augmente ?`, verso: r`Elle se déplace vers le haut, parallèlement à elle-même. Sa pente ne change pas.` },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'croissance', nom: 'Séries temporelles et taux de croissance',
      etapes: [
        { titre: 'Une série temporelle : une variable qui dépend du temps',
          texte: r`<p class="idee">Le PIB, le chômage ou les prix changent d'une période à l'autre. Une série temporelle est la liste des valeurs d'une même variable, date après date.</p>
            <p>On note $y(t)$ ou $y_t$ la valeur de la variable $y$ au temps $t$. Le temps peut être :</p>
            <ul><li><b>discret</b> : $t = 1, 2, 3, \dots$ On a une valeur par année ou par trimestre. C'est le cas des données économiques.</li>
            <li><b>continu</b> : $t$ peut prendre n'importe quelle valeur réelle ($t \in \mathbb{R}$).</li></ul>
            <p class="note">Fais glisser le point d'une période à l'autre. Cette série est inventée pour l'exemple.</p>`,
          visuel: visSerie },
        { titre: 'La variation absolue',
          texte: r`<p class="idee">La variation absolue répond à la question « de combien ? ». On soustrait la valeur de départ à la valeur d'arrivée.</p>
            <div class="regle">$$\Delta y = y_{t'} - y_t$$ variation de $y$ entre le temps $t$ (départ) et le temps $t'$ (arrivée).</div>
            <p>Elle s'exprime dans la même unité que $y$ : des euros, des personnes, des points.</p>
            <p>Exemple : un PIB par tête passe de 200 à 210. $\Delta y = 210 - 200 = 10$.</p>
            <div class="piege"><b>Piège.</b> L'ordre compte : arrivée moins départ. Si tu inverses, tu changes le signe.</div>` },
        { titre: 'Le taux de croissance',
          texte: r`<p class="idee">Le taux de croissance répond à la question « de combien, par rapport au départ ? ».</p>
            <div class="regle">$$\text{taux de croissance} = \dfrac{\Delta y}{y_t} = \dfrac{y_{t'} - y_t}{y_t}$$</div>
            <p>On divise la variation par la valeur <b>initiale</b>. Le résultat n'a pas d'unité. On le multiplie par 100 pour l'écrire en pourcentage.</p>`,
          lignes: [
            [r`Exemple du manuel : le PIB par tête de la Grande-Bretagne vaut 21 046 dollars en 2000 et 21 567 dollars en 2001. On calcule d'abord la variation absolue.`, r`\Delta y = 21\,567 - 21\,046 = 521`],
            [r`On la rapporte à la valeur de départ, celle de 2000.`, r`\dfrac{521}{21\,046} \approx 0{,}0247`],
            [r`On convertit en pourcentage.`, r`0{,}0247 \approx 2{,}5\,\%`],
            [r`Au partiel, sans calculatrice, les nombres sont ronds. De 200 à 210 :`, r`\dfrac{10}{200} = 0{,}05 = 5\,\%`],
          ] },
        { titre: 'Que veut dire un signe négatif ?',
          texte: r`<ul><li><b>Variation absolue négative</b> : la variable a baissé. $\Delta y = -22$ veut dire « 22 de moins ».</li>
            <li><b>Taux de croissance négatif</b> : la variable a baissé en proportion. $-10\,\%$ veut dire « un dixième de moins qu'au départ ».</li></ul>
            <p>Quand $y_t$ est positif, les deux ont toujours le même signe : si l'un est négatif, l'autre aussi.</p>
            <div class="piege"><b>Piège.</b> Ne confonds pas le <b>niveau</b> et le <b>taux de croissance</b>. Si la croissance passe de 3 % à 1 %, le taux baisse mais reste positif : le PIB continue d'augmenter, seulement moins vite. Le PIB ne baisse que si le taux devient négatif.</div>`,
          visuel: { type: 'schema', forme: 'colonnes', items: [
            { nom: 'Le taux passe de 3 % à 1 %', points: ['Le taux de croissance diminue', 'Il reste positif', 'Le niveau du PIB augmente encore, moins vite'] },
            { nom: 'Le taux passe de 1 % à −2 %', points: ['Le taux de croissance devient négatif', 'La variation absolue aussi', 'Le niveau du PIB baisse'] },
          ] } },
        { titre: 'Même variation, taux différents',
          texte: r`<p class="idee">Une même variation absolue ne pèse pas pareil selon le point de départ.</p>`,
          lignes: [
            [r`Un revenu passe de 50 à 100 : il gagne 50.`, r`\dfrac{50}{50} = 1 = 100\,\%`],
            [r`Un autre passe de 1 000 à 1 050 : il gagne aussi 50.`, r`\dfrac{50}{1\,000} = 0{,}05 = 5\,\%`],
            [r`Dans la série du premier écran : de 200 à 210, puis de 210 à 220. Deux hausses de 10, mais le second taux est plus petit car le départ est plus haut.`, r`\dfrac{10}{200} = 5\,\% \qquad \dfrac{10}{210} \approx 4{,}8\,\%`],
            [r`C'est pour cela qu'on compare les pays avec des taux de croissance : un pays pauvre et un pays riche n'ont pas le même point de départ.`, ''],
            [r`<b>Piège.</b> Diviser par la valeur d'arrivée. De 200 à 210, ce n'est pas $10 / 210$ : on divise par 200, la valeur de départ.`, ''],
          ] },
        { titre: 'Lire une vraie série : le PIB réel de la France',
          texte: r`<p class="idee">Au TD 1, tu traces le PIB réel annuel de la France de 1980 à 2025 (deuxième feuille du fichier Excel). Pour lire un graphique, on suit toujours le même ordre.</p>
            <ul><li><b>Ce qu'il mesure.</b> La production à prix constants, une valeur par année. Attention : l'axe vertical commence à 250, pas à zéro.</li>
            <li><b>La tendance.</b> Le PIB réel passe d'environ 275 à 595 milliards d’euros : il est multiplié par 2,2 en 45 ans.</li>
            <li><b>Les ruptures.</b> Deux creux nets : 2009 (crise financière, −2,7 %) et 2020 (crise du Covid, −7,6 %), suivi d'un fort rebond en 2021. Un tout petit creux en 1993 (−0,4 %).</li>
            <li><b>Ce que ça signifie.</b> Après 2009, la pente est plus faible qu'avant : la croissance a ralenti. Le PIB ne baisse pas pour autant, il monte moins vite.</li></ul>
            <p class="note">Fais glisser le point d'une année à l'autre : la légende donne le niveau et la croissance sur un an.</p>`,
          visuel: visPibFr },
        { titre: 'La même série en taux de croissance',
          texte: r`<p class="idee">Chaque barre donne le taux de croissance du PIB réel par rapport à l'année précédente. C'est la même information que l'écran précédent, vue autrement.</p>
            <ul><li>Une barre au-dessus de zéro : le PIB <b>augmente</b>. Une barre plus courte que la précédente : il augmente <b>moins vite</b>, il ne baisse pas.</li>
            <li>Une barre sous zéro : le PIB baisse. Il n'y en a que trois en 45 ans : 1993, 2009 et 2020.</li>
            <li>Les pics : 1988-1989 et 2000 (plus de 4 %), puis 2021 (+6,8 %). Ce dernier est un rebond : en 2021, le PIB (555,8 milliards d’euros) reste encore sous son niveau de 2019 (563,3).</li></ul>
            <div class="piege"><b>Piège.</b> Un taux de croissance élevé après une chute ne veut pas dire que l'économie est plus riche qu'avant : on repart d'un niveau bas. Reviens toujours au niveau.</div>`,
          visuel: visCroisFr },
        { titre: 'À toi',
          question: { enonce: r`Le PIB d'un pays passe de 400 à 440, puis l'année suivante de 440 à 462. Ses taux de croissance successifs sont :`,
            choix: ['+10 % puis +5 %', '+10 % puis +5,5 %', '+10 % puis environ +4,8 %'], bonne: 0,
            pourquoi: [r`$\dfrac{40}{400} = 10\,\%$, puis $\dfrac{22}{440} = 5\,\%$. Le PIB augmente encore, mais deux fois moins vite.`,
              r`Tu as rapporté la seconde hausse (22) au niveau de la première année (400). Chaque taux se calcule par rapport à la valeur de départ <b>de sa période</b> : 440.`,
              r`Tu as divisé 22 par la valeur d'arrivée (462). On divise toujours par la valeur initiale de la période : 440.`] } },
      ],
      formules: [
        { tex: r`\Delta y = y_{t'} - y_t`, quand: "Variation absolue entre $t$ et $t'$ : arrivée moins départ, dans l'unité de $y$.", mots: 'variation absolue delta différence' },
        { tex: r`\dfrac{\Delta y}{y_t} = \dfrac{y_{t'} - y_t}{y_t}`, quand: 'Taux de croissance : la variation divisée par la valeur initiale. On multiplie par 100 pour un pourcentage.', mots: 'taux de croissance pourcentage variation relative' },
        { titre: 'Série temporelle', quand: 'Une variable observée au cours du temps, notée $y(t)$ ou $y_t$. Le temps est discret ($t = 1, 2, 3, \\dots$) ou continu.', mots: 'série temporelle temps discret continu' },
        { titre: 'Niveau et taux de croissance', quand: 'Un taux qui baisse mais reste positif : le niveau monte encore, moins vite. Le niveau ne baisse que si le taux est négatif.', mots: 'niveau taux ralentissement négatif' },
      ],
      cartes: [
        { recto: r`Formule de la variation absolue de $y$ entre $t$ et $t'$ ?`, verso: r`$\Delta y = y_{t'} - y_t$ : arrivée moins départ.` },
        { recto: r`Formule du taux de croissance ?`, verso: r`$\dfrac{y_{t'} - y_t}{y_t}$ : la variation divisée par la valeur <b>initiale</b>.` },
        { recto: r`Par quoi divise-t-on pour calculer un taux de croissance ?`, verso: r`Par la valeur de départ, jamais par la valeur d'arrivée.` },
        { recto: r`La croissance du PIB passe de 3 % à 1 %. Le PIB baisse-t-il ?`, verso: r`Non. Le taux reste positif : le PIB augmente encore, mais moins vite.` },
        { recto: r`Que signifie un taux de croissance négatif ?`, verso: r`La variable a baissé : sa variation absolue est négative elle aussi.` },
        { recto: r`Temps discret ou temps continu : quelle différence ?`, verso: r`Discret : $t = 1, 2, 3, \dots$ (une valeur par période). Continu : $t$ prend n'importe quelle valeur réelle.` },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'echelles', nom: 'Croissance exponentielle et échelle de rapport',
      etapes: [
        { titre: 'Croître à taux constant',
          texte: r`<p class="idee">Quand une variable augmente du même pourcentage à chaque période, ses hausses en valeur absolue grossissent d'une période à l'autre.</p>
            <p>Pourquoi ? Parce que le pourcentage s'applique chaque fois à un nombre plus grand. 5 % de 100 font 5. 5 % de 200 font 10.</p>
            <p>Sur un graphique ordinaire, cela donne une courbe qui se redresse de plus en plus. On parle de <b>croissance exponentielle</b>.</p>
            <p class="note">Règle le taux avec le curseur et regarde la forme de la série. À 0 %, elle est plate.</p>`,
          visuel: visTauxConstant },
        { titre: 'La fonction exponentielle',
          texte: r`<div class="regle">$$y(t) = A\,e^{\alpha t}$$ Cette fonction a un taux de croissance <b>constant</b>, égal à $\alpha$.</div>
            <ul><li>$A$ est la valeur de départ, celle de $t = 0$.</li><li>$\alpha$ (alpha) est le taux de croissance par unité de temps.</li><li>$e \approx 2{,}718$ est un nombre fixe, comme $\pi$.</li></ul>
            <p>Exemple du TD : $y(t) = 40\,000\,e^{0{,}02\,t}$ signifie que $y$ part de 40 000 et croît au taux de 0,02, soit 2 % par unité de temps.</p>
            <p class="note">Le prof le précise sur la diapositive : les formules avec $e^x$ et $\ln(x)$ sont facultatives et ne figurent pas à l'examen. Retiens l'idée : taux constant, courbe qui s'emballe.</p>`,
          visuel: visExp },
        { titre: 'Le logarithme redresse la courbe',
          texte: r`<p class="idee">$\ln(x)$ est la fonction inverse de $e^x$ : elle défait ce que l'exponentielle a fait.</p>
            <div class="regle">$$\ln y(t) = \ln(A) + \alpha\,t$$</div>
            <p>Quel genre de fonction de $t$ est-ce ? Une <b>fonction affine</b> : ordonnée à l'origine $\ln(A)$, pente $\alpha$.</p>
            <p>Conséquence : si tu traces le logarithme d'une série qui croît à taux constant, tu obtiens une <b>droite</b>, et sa pente est le taux de croissance.</p>
            <p>C'est l'exercice du TD sur le PIB réel de la France : calculer son logarithme, le tracer, puis ajouter une tendance linéaire.</p>
            <p class="note">Tu n'as pas à connaître les propriétés générales des logarithmes pour ce cours.</p>`,
          visuel: visLn },
        { titre: 'Échelle linéaire, échelle de rapport',
          texte: r`<p class="idee">Plutôt que de calculer un logarithme, on peut changer la graduation de l'axe vertical.</p>
            <p>Sur une échelle de rapport, passer de 500 à 1 000 occupe la même hauteur que passer de 16 000 à 32 000 : dans les deux cas, la valeur double.</p>
            <p>Il est souvent utile de représenter avec une échelle de rapport des données qui augmentent rapidement.</p>`,
          visuel: { type: 'schema', forme: 'colonnes', items: [
            { nom: 'Échelle linéaire', points: ['Graduations : 5 000, 10 000, 15 000, 20 000', 'Même distance sur l\'axe = même <b>différence</b>', 'Sert à comparer des niveaux'] },
            { nom: 'Échelle de rapport (ou logarithmique)', points: ['Graduations : 250, 500, 1 000, 2 000, 4 000', 'Même distance sur l\'axe = même <b>rapport</b> (ici un doublement)', 'Sert à comparer des taux de croissance'] },
          ] } },
        { titre: 'Lire un graphique à échelle de rapport',
          texte: r`<div class="regle">Sur une échelle de rapport, une série qui croît à taux constant est une <b>droite</b>. Plus la droite est pentue, plus le taux de croissance est élevé.</div>
            <p>L'exemple du cours est la « crosse de hockey » : le PIB par tête de la Grande-Bretagne, du Japon, de l'Italie, de la Chine et de l'Inde depuis l'an 1000.</p>
            <ul><li><b>Avec une échelle linéaire</b>, les courbes restent écrasées en bas pendant des siècles, puis montent presque à la verticale. On voit bien les écarts de niveau, mal les rythmes de croissance.</li>
            <li><b>Avec une échelle de rapport</b>, les courbes se déplient. On compare les pentes, donc les taux de croissance. On voit par exemple que la croissance récente du Japon et de la Chine a été plus rapide qu'ailleurs.</li></ul>
            <p class="note">Ci-dessous, la figure du TD en échelle linéaire, redessinée avec des valeurs relevées à l'œil. Le curseur met un pays en bleu. Jusqu'en 1800, toutes les courbes sont écrasées près de zéro ; ensuite elles montent presque à la verticale. On lit bien qui est le plus riche à la fin (la Grande-Bretagne, environ 25 600 dollars ; l'Inde, environ 4 300), mal qui croît le plus vite.</p>`,
          visuel: visCrosseLin },
        { titre: 'La même figure en échelle logarithmique',
          texte: r`<p class="idee">Sur l'axe vertical, chaque graduation correspond maintenant à un <b>doublement</b> : 250, 500, 1 000, 2 000… jusqu'à 32 000 dollars. Les rythmes de croissance deviennent visibles.</p>
            <ul><li><b>Une droite = un taux de croissance constant.</b> Une courbe plate = pas de croissance.</li>
            <li><b>La pente compare les taux.</b> Monter d'une graduation en 20 ans, c'est doubler en 20 ans. La monter en 10 ans, c'est croître deux fois plus vite.</li>
            <li><b>La rupture.</b> Pendant des siècles, les courbes sont presque plates. Puis elles se redressent : dès le XVIIIe siècle pour la Grande-Bretagne, vers 1900 pour le Japon et l'Italie, après 1950 pour la Chine et l'Inde. C'est la « crosse de hockey ».</li>
            <li><b>Comparer.</b> De 1950 à 1975, la pente du Japon est la plus forte ; après 1980, c'est celle de la Chine. Ces pays croissent plus vite que la Grande-Bretagne, déjà riche.</li></ul>
            <div class="piege"><b>Piège.</b> Le niveau se lit toujours à la hauteur, même en échelle logarithmique : une courbe plus haute est un pays plus riche. Ce qui change, c'est qu'une même hauteur gagnée correspond à un même <b>pourcentage</b>, pas à un même montant.</div>
            <p class="note">Le site n'a pas d'axe logarithmique : l'axe vertical compte les doublements depuis 250 dollars (0 = 250, 1 = 500, 2 = 1 000…) et les repères à gauche rappellent les montants.</p>`,
          visuel: visCrosseLog },
        { titre: 'Application du TD : le logarithme du PIB français',
          texte: r`<p class="idee">Le TD 1 fait calculer le logarithme du PIB réel de la France, puis ajouter une tendance linéaire. Sur ce graphique, la pente se lit comme un taux de croissance.</p>
            <ul><li>De 1980 à 2007, les points suivent presque une droite de pente 0,023 : une croissance d'environ <b>2,3 % par an</b>, à peu près constante.</li>
            <li>Après 2008, la courbe passe sous la droite prolongée (en pointillé) et ne la rejoint plus. La pente est plus faible : environ 1,4 % par an de 2010 à 2019. En 2025, le PIB est environ 21 % sous la tendance d'avant la crise.</li>
            <li>La tendance qu'Excel trace sur toute la période a une pente d'environ 0,017, soit 1,7 % par an : une moyenne qui mélange les deux rythmes.</li></ul>
            <p class="note">Rappel du prof : $\ln$ et $e^x$ ne sont pas à l'examen. Retiens la lecture : une droite veut dire un taux constant, une pente plus faible une croissance plus lente.</p>`,
          visuel: visLnFr },
        { titre: 'Quatre lectures à ne pas mélanger',
          texte: r`<p>La même forme ne veut pas dire la même chose selon l'échelle. Clique sur chaque case.</p>
            <div class="piege"><b>Piège.</b> Une droite ne signifie pas « taux constant » sur n'importe quel graphique. Regarde d'abord les graduations de l'axe vertical.</div>`,
          visuel: { type: 'schema', forme: 'matrice', axes: ['Forme de la courbe', "Échelle de l'axe vertical"], items: [
            { nom: 'Échelle linéaire, droite croissante', detail: 'La variable augmente du même montant à chaque période.' },
            { nom: 'Échelle linéaire, courbe qui se redresse', detail: 'Les hausses grossissent en valeur absolue. C\'est cohérent avec un taux de croissance positif et constant.' },
            { nom: 'Échelle de rapport, droite croissante', detail: 'Le taux de croissance est constant.' },
            { nom: 'Échelle de rapport, courbe qui se redresse', detail: 'Le taux de croissance augmente.' },
          ] } },
        { titre: 'À toi',
          question: { enonce: r`Sur un graphique à échelle de rapport, le PIB par tête d'un pays dessine une droite croissante. Cela signifie que :`,
            choix: ['son taux de croissance est constant', 'il augmente du même montant chaque année', 'son taux de croissance augmente chaque année'], bonne: 0,
            pourquoi: [r`Sur une échelle de rapport, une même hauteur correspond à un même rapport : une droite traduit un pourcentage de hausse constant.`,
              r`C'est la lecture d'une droite sur une échelle <b>linéaire</b>. Sur une échelle de rapport, une droite traduit un taux constant, donc des hausses de plus en plus grandes en valeur.`,
              r`Un taux qui augmente donnerait une courbe qui se redresse, même sur une échelle de rapport.`] } },
      ],
      formules: [
        { tex: r`y(t) = A\,e^{\alpha t}`, quand: 'Croissance exponentielle : taux de croissance constant $\\alpha$, valeur de départ $A$. Formule facultative, hors examen.', mots: 'exponentielle taux constant alpha' },
        { tex: r`\ln y(t) = \ln(A) + \alpha\,t`, quand: 'Le logarithme d\'une exponentielle est une fonction affine du temps, de pente $\\alpha$. Formule facultative.', mots: 'logarithme ln droite affine pente' },
        { titre: 'Échelle de rapport (logarithmique)', quand: 'Axe où une même distance représente un même rapport (les graduations doublent, par exemple). Elle sert à comparer des taux de croissance.', mots: 'échelle rapport logarithmique ratio graduation doublement' },
        { titre: 'Échelle linéaire', quand: 'Axe ordinaire : une même distance représente une même différence. Elle sert à comparer des niveaux.', mots: 'échelle linéaire niveau' },
        { titre: 'Droite sur une échelle de rapport', quand: 'Taux de croissance constant. Plus la droite est pentue, plus le taux est élevé.', mots: 'droite pente taux constant crosse de hockey' },
      ],
      cartes: [
        { recto: r`Sur une échelle de rapport, que représente une même distance verticale ?`, verso: r`Un même rapport : par exemple un doublement (250, 500, 1 000, 2 000…).` },
        { recto: r`Sur une échelle de rapport, que signifie une droite croissante ?`, verso: r`Un taux de croissance constant.` },
        { recto: r`Sur une échelle linéaire, que signifie une droite croissante ?`, verso: r`La variable augmente du même montant à chaque période.` },
        { recto: r`À quoi sert une échelle de rapport ?`, verso: r`À comparer des taux de croissance, surtout pour des données qui augmentent rapidement.` },
        { recto: r`Une variable croît à taux constant. Quelle est sa forme sur une échelle linéaire ?`, verso: r`Une courbe qui se redresse de plus en plus (croissance exponentielle).` },
        { recto: r`Dans $y(t) = A\,e^{\alpha t}$, que représente $\alpha$ ?`, verso: r`Le taux de croissance, constant, par unité de temps.` },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'pibreel', nom: 'PIB nominal, PIB réel et déflateur',
      etapes: [
        { titre: 'Le problème : le PIB peut gonfler sans produire plus',
          texte: r`<p class="idee">Le PIB additionne des croissants, des voitures et des coupes de cheveux. Pour les additionner, on les compte en euros. Du coup, il bouge aussi quand les prix bougent.</p>
            <div class="regle">$$\text{PIB nominal} = \sum_i p_i\,q_i$$ La valeur de marché des biens et services finaux produits dans l'économie : pour chaque bien $i$, son prix $p_i$ fois sa quantité $q_i$.</div>
            <p>Le symbole $\sum$ (sigma) veut dire « on additionne pour tous les biens ».</p>
            <p>Si toutes les quantités restent identiques mais que les prix montent de 2 %, le PIB nominal monte de 2 %. Pourtant l'économie n'a rien produit de plus.</p>` },
        { titre: 'Le PIB réel : on bloque les prix',
          texte: r`<p class="idee">Pour mesurer les quantités produites, on calcule le PIB de chaque année avec les prix d'une seule et même année.</p>
            <ul><li>On choisit une <b>année de base</b>.</li><li>On multiplie les quantités de chaque année par les prix de l'année de base.</li><li>Le résultat est le <b>PIB réel</b>, aussi appelé PIB à <b>prix constants</b>.</li></ul>
            <p>L'année de base, les deux PIB sont égaux : les prix utilisés sont les mêmes.</p>`,
          visuel: { type: 'schema', forme: 'colonnes', items: [
            { nom: 'PIB nominal', points: ["Quantités de l'année × prix de la même année", 'On dit aussi : à prix courants', 'Bouge avec les quantités <b>et</b> avec les prix'] },
            { nom: 'PIB réel', points: ["Quantités de l'année × prix de l'année de base", 'On dit aussi : à prix constants', 'Ne bouge qu\'avec les quantités'] },
          ] } },
        { titre: 'Exemple du TD : croissants et vin rouge',
          texte: r`<p>L'économie du fichier Excel produit deux biens. Année 1 : 100 croissants à 1 et 50 bouteilles de vin à 2. Année 2 : 150 croissants à 2 et 100 bouteilles à 3. Année 3 : 200 croissants à 3 et 150 bouteilles à 4. L'année de base est l'année 1.</p>
            <p class="note">Dans Excel, une formule commence par « = » et utilise des références de cellules : le PIB nominal de l'année 1 s'écrit =B2*C2+D2*E2. Les diapositives ne donnent pas le corrigé : les résultats ci-dessous sont recalculés à partir des prix et des quantités du fichier.</p>`,
          lignes: [
            [r`PIB nominal de l'année 1 : prix et quantités de l'année 1.`, r`1 \times 100 + 2 \times 50 = 200`],
            [r`PIB nominal de l'année 2 : prix et quantités de l'année 2.`, r`2 \times 150 + 3 \times 100 = 600`],
            [r`PIB nominal de l'année 3.`, r`3 \times 200 + 4 \times 150 = 1\,200`],
            [r`PIB réel de l'année 2 : quantités de l'année 2, prix de l'année 1.`, r`1 \times 150 + 2 \times 100 = 350`],
            [r`PIB réel de l'année 3 : quantités de l'année 3, prix de l'année 1.`, r`1 \times 200 + 2 \times 150 = 500`],
            [r`L'année 1, le PIB réel est égal au PIB nominal : c'est l'année de base.`, r`\text{PIB réel}_1 = 200`],
            [r`Sur le graphique, les deux courbes partent du même point l'année de base, puis s'écartent : l'écart est l'effet des prix. La production, elle, se lit sur la seule courbe du PIB réel.`, ''],
          ],
          visuel: visCroissants },
        { titre: 'Le déflateur du PIB',
          texte: r`<p class="idee">Le déflateur compare les deux PIB. Il mesure le changement du niveau des prix de toute la production depuis l'année de base.</p>
            <div class="regle">$$\text{déflateur} = 100 \times \dfrac{\text{PIB nominal}}{\text{PIB réel}}$$</div>
            <ul><li>L'année de base, il vaut 100.</li><li>Un déflateur de 120 signifie que les prix sont 20 % plus élevés que l'année de base.</li><li>Un déflateur de 95 signifie qu'ils sont 5 % plus bas.</li></ul>`,
          lignes: [
            [r`Année 1 de l'exemple.`, r`100 \times \dfrac{200}{200} = 100`],
            [r`Année 2.`, r`100 \times \dfrac{600}{350} \approx 171`],
            [r`Année 3.`, r`100 \times \dfrac{1\,200}{500} = 240`],
            [r`Lecture : entre l'année 1 et l'année 3, le niveau des prix de cette économie a été multiplié par 2,4.`, ''],
          ] },
        { titre: 'Trois taux de croissance pour une même économie',
          texte: r`<p>On applique la formule du taux de croissance à chaque série de l'exemple, de l'année 1 à l'année 2.</p>
            <p class="note">Sur le graphique (une autre économie, inventée), bouge les curseurs. Avec une hausse des prix de 0 %, les deux courbes se confondent. Avec des quantités en baisse et des prix en hausse, le PIB nominal peut monter alors que le PIB réel recule.</p>`,
          lignes: [
            [r`PIB nominal.`, r`\dfrac{600 - 200}{200} = 2 = 200\,\%`],
            [r`PIB réel.`, r`\dfrac{350 - 200}{200} = 0{,}75 = 75\,\%`],
            [r`Déflateur.`, r`\dfrac{171 - 100}{100} \approx 71\,\%`],
            [r`Lecture : la production a augmenté de 75 %. Le reste de la hausse du PIB nominal vient des prix.`, ''],
            [r`Le fichier demande aussi les taux de l'année 2 à l'année 3. PIB nominal : il double. Avec Excel, on trouve environ 43 % pour le PIB réel (de 350 à 500) et 40 % pour le déflateur (de 171 à 240).`, r`\dfrac{1\,200 - 600}{600} = 1 = 100\,\%`],
            [r`<b>Piège.</b> Pour savoir si une économie produit plus, regarde la croissance du PIB <b>réel</b>. La croissance du PIB nominal mélange les quantités et les prix.`, ''],
          ],
          visuel: visNominalReel },
        { titre: 'À toi',
          question: { enonce: r`Entre deux années, les quantités produites augmentent de 5 % et tous les prix augmentent de 10 %. Alors :`,
            choix: [r`le PIB réel augmente de 5 % et le PIB nominal d'environ 15,5 %`, r`le PIB réel augmente de 10 % et le PIB nominal d'environ 15,5 %`, r`le PIB réel augmente de 5 % et le PIB nominal de 10 %`], bonne: 0,
            pourquoi: [r`Le PIB réel suit les quantités : +5 %. Le PIB nominal suit les quantités <b>et</b> les prix : $1{,}05 \times 1{,}10 = 1{,}155$, soit +15,5 %.`,
              r`Le PIB réel est calculé aux prix de l'année de base : la hausse des prix ne le touche pas. Il augmente comme les quantités, de 5 %.`,
              r`Le PIB nominal ne reflète pas seulement les prix : il multiplie les quantités produites par les prix courants. Les deux hausses se cumulent.`],
            correction: [[r`PIB réel : seules les quantités changent.`, r`\times 1{,}05 \;\Rightarrow\; +5\,\%`], [r`PIB nominal : quantités et prix.`, r`1{,}05 \times 1{,}10 = 1{,}155 \;\Rightarrow\; +15{,}5\,\%`]] } },
      ],
      formules: [
        { tex: r`\text{PIB nominal} = \sum_i p_i\,q_i`, quand: "Valeur de marché des biens et services finaux : prix × quantités de l'année, additionnés pour tous les biens.", mots: 'PIB nominal prix courants somme valeur' },
        { titre: 'PIB réel (à prix constants)', quand: "Les quantités de l'année valorisées aux prix d'une année de base. Il ne bouge qu'avec les quantités.", mots: 'PIB réel prix constants année de base volume' },
        { tex: r`\text{déflateur} = 100 \times \dfrac{\text{PIB nominal}}{\text{PIB réel}}`, quand: "Mesure le changement du niveau des prix de la production. 100 l'année de base ; 120 veut dire des prix 20 % plus hauts que l'année de base.", mots: 'déflateur indice prix inflation' },
        { titre: 'Année de base', quand: "L'année dont on garde les prix. Cette année-là, PIB réel = PIB nominal et le déflateur vaut 100.", mots: 'année de base référence' },
      ],
      cartes: [
        { recto: r`Comment calcule-t-on le PIB nominal ?`, verso: r`$\sum_i p_i\,q_i$ : les quantités de l'année multipliées par les prix de la même année.` },
        { recto: r`Comment calcule-t-on le PIB réel ?`, verso: r`Les quantités de l'année multipliées par les prix d'une année de base (prix constants).` },
        { recto: r`Formule du déflateur du PIB ?`, verso: r`$100 \times \dfrac{\text{PIB nominal}}{\text{PIB réel}}$` },
        { recto: r`Que signifie un déflateur de 120 ?`, verso: r`Les prix sont 20 % plus élevés que l'année de base.` },
        { recto: r`Que valent le PIB réel et le déflateur l'année de base ?`, verso: r`Le PIB réel est égal au PIB nominal, et le déflateur vaut 100.` },
        { recto: r`Quelle croissance regarder pour savoir si l'on produit plus ?`, verso: r`Celle du PIB réel. Celle du PIB nominal mélange quantités et prix.` },
      ],
    },
    /* ================= TD 2 ================= */
    {
      id: 'graphiques', nom: 'Choisir le bon graphique',
      etapes: [
        { titre: 'Deux questions à se poser avant de tracer',
          texte: r`<p class="idee">Le bon graphique dépend du type de données. On se pose deux questions.</p>
            <ul><li><b>Combien de variables ?</b> Une seule : données <b>univariées</b>. Deux : <b>bivariées</b>. Plusieurs : <b>multivariées</b>.</li>
            <li><b>De quelle nature ?</b> Des catégories (un pays, un poste de dépense) : données <b>catégorielles</b>. Des nombres (un revenu, un âge) : données <b>numériques</b>.</li></ul>
            <p class="note">Les diapositives de ce TD sont en anglais. Les mots à reconnaître : univariate, multivariate, categorical, numerical.</p>`,
          visuel: { type: 'schema', forme: 'etapes', titre: 'À chaque type de données son graphique', items: [
            { nom: 'Une variable catégorielle', detail: 'Diagramme en barres (bar chart) ou diagramme en secteurs, le « camembert » (pie chart).' },
            { nom: 'Une variable numérique', detail: 'Histogramme (histogram) ou distribution de fréquences (frequency distribution).' },
            { nom: 'Deux variables', detail: 'Nuage de points (scatterplot, ou X-Y chart).' },
            { nom: 'Une variable au cours du temps', detail: "Courbe (line chart), s'il y a assez d'observations." },
          ] } },
        { titre: 'Des catégories : barres ou secteurs',
          texte: r`<p class="idee">Avec des catégories, on montre le poids de chacune.</p>
            <p><b>Diagramme en secteurs.</b> Il montre comment un total se partage. Exemple du TD : les dépenses des ménages de l'Union européenne en 2019, réparties en douze postes. Le logement, l'eau et l'énergie pèsent 24 %, l'alimentation 13 %, les transports 13 %, l'éducation 1 %.</p>
            <p><b>Diagramme en barres.</b> Il compare des valeurs entre catégories. Exemple du TD : une figure du manuel (14.16) compare la France et l'Allemagne avant, pendant et après la relance budgétaire française de 1982, avec une barre par pays pour le solde budgétaire, la croissance du PIB, les exportations et les importations.</p>`,
          visuel: { type: 'schema', forme: 'colonnes', items: [
            { nom: 'Secteurs', points: ['Les parts d\'un total', 'Chaque secteur est proportionnel à la part de la catégorie', 'Lisible avec peu de catégories'] },
            { nom: 'Barres', points: ['Une barre par catégorie', 'La longueur de la barre donne la valeur', 'Permet de comparer plusieurs groupes côte à côte'] },
          ] } },
        { titre: 'Le diagramme du TD, redessiné en barres',
          texte: r`<p class="idee">Le diagramme en secteurs du TD montre les dépenses des ménages de l'UE en 2019. Redessiné en barres rangées de la plus grande à la plus petite, il se lit plus facilement : on compare des longueurs plutôt que des angles.</p>
            <ul><li><b>Ce qu'il mesure.</b> La part de chaque poste dans les dépenses de consommation, en %. Le total fait 100 % (102 % ici, à cause des arrondis).</li>
            <li><b>La lecture.</b> Le logement, l'eau et l'énergie pèsent presque un quart des dépenses (24 %), soit autant que l'alimentation et les transports réunis (13 + 13 = 26 %). L'éducation ne pèse que 1 %.</li>
            <li><b>La limite.</b> Une part n'est pas un montant : 13 % des dépenses d'un pays riche peut représenter plus d'euros que 24 % de celles d'un pays pauvre.</li></ul>
            <p class="note">Fais glisser le point d'une barre à l'autre pour lire le poste.</p>`,
          visuel: visBudget },
        { titre: "Des nombres : l'histogramme",
          texte: r`<p class="idee">Un histogramme résume une distribution de fréquences en regroupant les données en classes (« bins » en anglais).</p>
            <p>Exemple du TD : l'âge de 20 étudiants, réparti en cinq classes de dix ans.</p>
            <ul><li><b>Fréquence</b> : le nombre d'observations dans la classe.</li><li><b>Fréquence relative</b> : la fréquence divisée par le total. Pour la classe la plus fournie, $6 / 20 = 0{,}30$.</li><li><b>Pourcentage</b> : la fréquence relative fois 100, ici 30 %.</li></ul>
            <p>Chaque classe va « de 20 à moins de 30 » : une borne est incluse, l'autre exclue, pour qu'aucune valeur ne soit comptée deux fois.</p>
            <p class="note">Dans Excel, on compte les valeurs d'une classe avec NB.SI.ENS (COUNTIFS). Au TD, tu l'as fait pour le PIB par habitant des pays européens.</p>`,
          visuel: visHisto },
        { titre: "Application du TD : l'histogramme des revenus européens",
          texte: r`<p class="idee">Le fichier du TD 2 donne le PIB par habitant de 27 pays de l'UE en 2025. Avec des classes de 10 000 dollars, comme dans l'exemple NB.SI.ENS de la diapositive, on obtient cet histogramme.</p>
            <ul><li><b>La classe la plus fournie</b> (le mode) : de 20 000 à 30 000 dollars, avec 8 pays, surtout d'Europe centrale et orientale.</li>
            <li><b>La forme.</b> La distribution est étirée vers la droite : beaucoup de pays entre 20 000 et 40 000 dollars, de moins en moins au-delà, puis un grand vide entre 80 000 et 130 000.</li>
            <li><b>Deux valeurs isolées</b> : l'Irlande (131 593) et le Luxembourg (147 252). Elles tirent la moyenne (environ 49 300 dollars) bien au-dessus de la médiane (38 627, l'Espagne).</li></ul>
            <div class="piege"><b>Piège.</b> Un histogramme compte des pays, il ne les pèse pas : l'Allemagne et Malte comptent chacune pour un.</div>`,
          visuel: visHistoUE },
        { titre: 'Deux variables : le nuage de points',
          texte: r`<p class="idee">Chaque point est une observation. Sa position horizontale donne la première variable, sa position verticale la seconde.</p>
            <p>Exemple du TD (figure 13.1 du manuel) : chaque point est un État américain. Sur la diapositive du TD 2, la variation d'un indice de stress mesuré par les recherches Google (2007-2010) est en abscisse, la variation du taux de chômage en ordonnée. Le nuage monte vers la droite : les États où le stress a le plus augmenté sont, en moyenne, ceux où le chômage a le plus augmenté.</p>
            <p>La droite tracée au milieu du nuage est la <b>droite de meilleur ajustement</b>. Tu la retrouves dans la leçon sur la régression.</p>
            <p class="note">Attention aux libellés des axes. La version française de la figure (manuel, diapositive du TD 4) intervertit les deux libellés : chômage en abscisse, stress en ordonnée, pour le même nuage. C'est la version anglaise du TD 2 qui est juste : le Nevada (+9 points) a bien connu la plus forte hausse du chômage, et le chômage du Dakota du Sud n'a pas baissé de 4 points pendant la crise. Au partiel, lis toujours les libellés de la figure qu'on te donne. La corrélation (0,30) et la conclusion ne changent pas.</p>
            <p><b>Plus de dimensions.</b> On peut ajouter de l'information avec la couleur et la taille des points. Dans un autre exemple du TD (Acemoglu et Restrepo, 2022), l'automatisation est en abscisse, la variation du salaire réel en ordonnée, la couleur indique le niveau d'éducation et la surface de la bulle la taille de l'industrie.</p>` },
        { titre: 'Le nuage de la diapositive du TD 2',
          texte: r`<p class="idee">Voici le nuage du TD 2 redessiné comme sur la diapositive : la variation de l'indice de stress en abscisse, la variation du taux de chômage (en points) en ordonnée. Un point = un État américain.</p>
            <ul><li><b>Ce qu'il mesure.</b> Des <b>variations</b> entre 2007 et 2010, pas des niveaux. Le Nevada, tout en haut, est l'État où le chômage a le plus augmenté (environ +9 points), pas forcément celui où il est le plus élevé.</li>
            <li><b>La tendance.</b> La droite d'ajustement monte : les États où le stress a le plus augmenté sont, en moyenne, ceux où le chômage a le plus augmenté.</li>
            <li><b>La force.</b> Les points sont très dispersés autour de la droite : la relation est positive mais faible. Le TD 4 donne $\rho = 0{,}30$.</li></ul>
            <p class="note">Points relevés à l'œil sur la figure : ils sont approximatifs. Tu retrouves ce nuage dans la leçon sur la corrélation.</p>`,
          visuel: visStress },
        { titre: 'Une variable dans le temps : la courbe',
          texte: r`<p class="idee">Une série temporelle, c'est-à-dire une seule variable observée au cours du temps, se représente le plus souvent par une courbe, s'il y a assez d'observations.</p>
            <p>Le temps est en abscisse, la variable en ordonnée, et on relie les points. Exemple du TD : l'écart de température de l'hémisphère Nord par rapport à la période préindustrielle, de 1850 à 2026.</p>
            <p>Tu as déjà croisé des courbes de ce type : le PIB par tête sur mille ans, ou le PIB réel et le PIB nominal d'un pays.</p>
            <p>La « bonne présentation » de la diapositive sur le chart junk est aussi une courbe : le salaire minimum américain, de 1 dollar en 1960 à 3,80 dollars en 1990. On y lit la tendance (une hausse continue) et la rupture : la hausse la plus forte a lieu entre 1970 et 1980, où le salaire minimum passe de 1,60 à 3,10 dollars et presque double.</p>
            <div class="piege"><b>Piège.</b> Ces montants sont en dollars courants : ce sont des valeurs <b>nominales</b>. Pour parler de pouvoir d'achat, il faudrait les corriger de la hausse des prix, comme on passe du PIB nominal au PIB réel.</div>`,
          visuel: visSmic },
        { titre: 'Éviter le « chart junk »',
          texte: r`<p class="idee">Le « chart junk », ce sont les décorations qui encombrent un graphique sans rien apporter.</p>
            <p>Exemple du TD : le salaire minimum américain. Les données sont les mêmes des deux côtés : 1,00 dollar en 1960, 1,60 en 1970, 3,10 en 1980, 3,80 en 1990.</p>`,
          visuel: { type: 'schema', forme: 'colonnes', items: [
            { nom: 'Mauvaise présentation', points: ['Des images de billets de plus en plus grosses', 'Pas d\'axe, pas d\'échelle', 'Les images attirent l\'œil mais on ne lit pas l\'évolution'] },
            { nom: 'Bonne présentation', points: ['Une simple courbe, de 1960 à 1990', 'Un axe vertical gradué en dollars', 'La hausse se lit d\'un coup d\'œil'] },
          ] } },
        { titre: 'À toi',
          question: { enonce: r`Tu veux montrer comment les taux de chômage de la France et de l'Allemagne ont évolué chaque trimestre depuis 2000. Quel graphique choisis-tu ?`,
            choix: [r`Deux courbes sur le même graphique, la date en abscisse`, r`Un nuage de points, le chômage français en abscisse et le chômage allemand en ordonnée`, r`Un histogramme des taux de chômage trimestriels de chaque pays`], bonne: 0,
            pourquoi: [r`Ce sont deux séries temporelles, dans la même unité : une courbe par pays, avec le temps en abscisse, montre leur évolution et permet de les comparer date par date.`,
              r`Un nuage de points montre le lien entre deux variables, mais il fait disparaître l'ordre des dates : on ne voit plus l'évolution dans le temps.`,
              r`Un histogramme montre la distribution des valeurs (combien de trimestres dans chaque tranche), pas leur succession dans le temps.`] } },
      ],
      formules: [
        { titre: 'Une variable catégorielle', quand: 'Diagramme en barres ou diagramme en secteurs.', mots: 'catégorielle barres secteurs camembert bar chart pie chart univariée' },
        { titre: 'Une variable numérique', quand: 'Histogramme ou distribution de fréquences : les valeurs sont regroupées en classes.', mots: 'numérique histogramme fréquences classes bins univariée' },
        { titre: 'Deux variables (données bivariées)', quand: 'Nuage de points : un point par observation, une variable sur chaque axe.', mots: 'bivariée nuage de points scatterplot' },
        { titre: 'Série temporelle : quel graphique ?', quand: "Une courbe, avec le temps en abscisse, s'il y a assez d'observations.", mots: 'série temporelle courbe line chart temps' },
        { tex: r`\text{fréquence relative} = \dfrac{\text{fréquence de la classe}}{\text{nombre total d'observations}}`, quand: 'Part des observations qui tombent dans une classe. Multipliée par 100, elle donne le pourcentage.', mots: 'fréquence relative pourcentage classe histogramme' },
        { titre: 'Chart junk', quand: 'Décorations inutiles qui encombrent un graphique. Une bonne présentation montre les données simplement.', mots: 'chart junk présentation décoration' },
      ],
      cartes: [
        { recto: r`Quel graphique pour une variable catégorielle ?`, verso: r`Un diagramme en barres ou un diagramme en secteurs.` },
        { recto: r`Quel graphique pour la distribution d'une variable numérique ?`, verso: r`Un histogramme (ou distribution de fréquences).` },
        { recto: r`Quel graphique pour le lien entre deux variables ?`, verso: r`Un nuage de points : un point par observation.` },
        { recto: r`Quel graphique pour une série temporelle ?`, verso: r`Une courbe, avec le temps en abscisse.` },
        { recto: r`Que fait un histogramme ?`, verso: r`Il regroupe les données en classes et montre la fréquence de chaque classe.` },
        { recto: r`Qu'est-ce que le « chart junk » ?`, verso: r`Les décorations inutiles qui encombrent un graphique et gênent la lecture.` },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'fred', nom: 'Lire des séries avec FRED',
      etapes: [
        { titre: 'FRED : où trouver les données',
          texte: r`<p class="idee">FRED est la base de données économiques de la Réserve fédérale américaine, en accès libre sur fred.stlouisfed.org.</p>
            <p>Une fois la série trouvée, on peut la télécharger au format tableur ou la travailler directement sur le site. Clique sur chaque étape.</p>`,
          visuel: { type: 'schema', forme: 'etapes', titre: 'Travailler une série sur FRED', items: [
            { nom: 'Chercher une série', detail: 'On tape par exemple « real GDP Germany » dans la barre de recherche, puis on choisit la série voulue dans les résultats.' },
            { nom: 'Edit graph : changer les unités ou la fréquence', detail: "On passe par exemple du niveau (en millions d'euros) à la variation en pourcentage (« percent change »), ou de données trimestrielles à des données annuelles." },
            { nom: 'Add line : ajouter une série', detail: 'On superpose une deuxième série, par exemple le taux de chômage, et on peut faire des opérations simples entre les séries.' },
            { nom: 'Download : exporter', detail: 'On récupère le graphique ou les données pour les travailler dans Excel.' },
          ] } },
        { titre: 'Niveau ou variation en pourcentage',
          texte: r`<p class="idee">Une même série se lit de deux façons : son niveau, ou son taux de croissance.</p>
            <p>Exemple du TD : le PIB réel de l'Allemagne. En niveau, la courbe monte avec deux creux nets, pendant la crise financière et en 2020. En variation, la série reste proche de zéro avec deux chutes brutales aux mêmes dates.</p>
            <p>La seconde série est simplement le taux de croissance de la première, calculé d'une période à l'autre.</p>`,
          visuel: { type: 'schema', forme: 'colonnes', items: [
            { nom: 'En niveau', points: ["PIB réel, en millions d'euros", 'Une courbe qui monte sur le long terme', 'Une crise est un creux dans la courbe'] },
            { nom: 'En variation (%)', points: ["Taux de croissance d'une période à l'autre", 'Une série qui oscille autour de zéro', 'Une crise est une pointe vers le bas, sous zéro'] },
          ] } },
        { titre: 'PIB réel et PIB nominal : pourquoi les courbes se croisent',
          texte: r`<p>Au TD, tu traces sur le même graphique le PIB nominal et le PIB réel de la France. Les deux courbes se croisent une fois. Où exactement, et pourquoi ?</p>
            <div class="regle">Elles se croisent l'<b>année de base</b> du PIB réel. Cette année-là, le PIB réel est calculé avec les prix de l'année même : il est égal au PIB nominal.</div>
            <p>Sur le graphique du TD, le PIB réel est exprimé en euros de 2010 : le croisement a lieu en 2010.</p>
            <ul><li>Avant l'année de base, les prix étaient plus bas : le PIB nominal est sous le PIB réel.</li><li>Après, les prix sont plus hauts : le PIB nominal passe au-dessus.</li></ul>
            <p class="note">Déplace l'année de base : le point de croisement la suit. L'exemple est inventé : les quantités augmentent de 1,5 % par an et les prix de 2 %.</p>`,
          visuel: visAnneeBase },
        { titre: 'Le graphique FRED du TD : la France depuis 2000',
          texte: r`<p class="idee">Voici le graphique de la diapositive, redessiné : le PIB nominal et le PIB réel de la France, en milliards d'euros par trimestre.</p>
            <ul><li><b>Le croisement.</b> Les courbes se croisent vers 2010, l'année de base du PIB réel (euros chaînés de 2010). Avant, le nominal est sous le réel : les prix étaient plus bas qu'en 2010.</li>
            <li><b>La tendance.</b> Le PIB réel monte lentement : d'environ 430 à 600 milliards par trimestre de 2000 à 2026. Le nominal monte plus vite, car il suit aussi les prix.</li>
            <li><b>Les ruptures.</b> Un creux en 2008-2009, puis une chute brutale au 2e trimestre 2020 (environ −18 % pour le réel par rapport à la fin 2019), suivie d'un rebond.</li>
            <li><b>Après 2021.</b> L'écart entre les deux courbes se creuse vite : le nominal gagne environ 16 % de 2022 à 2026, le réel environ 5 %. C'est la poussée d'inflation.</li></ul>
            <p class="note">Valeurs relevées à l'œil sur la diapositive : elles sont arrondies.</p>`,
          visuel: visFredPib },
        { titre: 'Repérer une récession',
          texte: r`<div class="regle">Dans ce TD, une <b>récession</b> est définie par deux trimestres consécutifs de croissance négative du PIB réel.</div>
            <p>Pour les compter, on affiche le PIB réel en variation trimestrielle et on cherche les endroits où la série passe sous zéro deux trimestres de suite.</p>
            <ul><li>Un seul trimestre négatif ne suffit pas.</li><li>Un ralentissement non plus : si la croissance passe de 0,5 % à 0,1 %, elle reste positive et le PIB augmente encore.</li></ul>
            <p class="note">La diapositive écrit seulement « two quarters of negative growth ». Le mot « consécutifs » vient de l'exercice du manuel (unité 13) que le TD reprend. Il n'existe pas de définition unique d'une récession : le manuel en présente d'autres. Celle des deux trimestres est la règle simple utilisée ici. La série ci-dessous est inventée.</p>`,
          visuel: visRecession },
        { titre: 'Croissance et chômage',
          texte: r`<p>Dernière étape du TD : on ajoute le taux de chômage trimestriel au graphique de la croissance du PIB réel, et on regarde comment il réagit pendant les récessions.</p>
            <ul><li>Les deux séries évoluent en sens inverse : quand la croissance devient négative, le chômage a tendance à monter.</li>
            <li>Pour le vérifier, le TD fait comparer le taux de chômage au premier et au dernier trimestre de croissance négative de chaque récession.</li>
            <li>Sur le graphique de la France, le taux de chômage passe d'environ 7 % à plus de 9 % après la récession de 2008-2009.</li>
            <li>La diapositive demande aussi si une série bouge avant l'autre. Elle ne donne pas de corrigé. Sur le graphique, la croissance chute d'abord et le chômage monte ensuite, avec un peu de retard.</li></ul>
            <p class="note">Ce lien porte un nom dans le cours : la <b>loi d'Okun</b>, la régularité empirique selon laquelle le taux de croissance du PIB est négativement corrélé avec les changements du taux de chômage (unité 13).</p>
            <div class="piege"><b>Piège.</b> La loi d'Okun relie la croissance du PIB aux <b>variations</b> du taux de chômage, pas à son niveau. Une forte croissance fait baisser le chômage ; elle ne dit pas que le chômage est bas.</div>
            <p class="note">Le graphique redessine la diapositive (valeurs relevées à l'œil). Les deux séries sont en %, sur le même axe, mais ce ne sont pas les mêmes grandeurs : un taux de croissance d'un trimestre à l'autre et un niveau de chômage. Ne compare pas leurs hauteurs, compare leurs mouvements.</p>`,
          visuel: visFredChomage },
        { titre: 'À toi',
          question: { enonce: r`La croissance trimestrielle du PIB réel d'un pays vaut successivement +0,3 %, −0,2 %, +0,1 %, −0,4 %, +0,2 %. Selon la définition du TD, combien de récessions ce pays a-t-il connues ?`,
            choix: ['Aucune', 'Une', 'Deux'], bonne: 0,
            pourquoi: [r`Il y a deux trimestres négatifs, mais ils ne se suivent pas. Il faut deux trimestres <b>consécutifs</b> de croissance négative.`,
              r`Aucune paire de trimestres négatifs consécutifs : les deux baisses sont séparées par un trimestre positif.`,
              r`Tu as compté chaque trimestre négatif comme une récession. Un trimestre isolé ne suffit pas.`] } },
      ],
      formules: [
        { titre: 'FRED', quand: 'Base de données économiques de la Réserve fédérale américaine (fred.stlouisfed.org). On y cherche une série, on change ses unités ou sa fréquence (Edit graph), on ajoute une série (Add line), on télécharge (Download).', mots: 'FRED Réserve fédérale données séries edit graph add line' },
        { titre: 'Récession (définition du TD)', quand: 'Deux trimestres consécutifs de croissance négative du PIB réel.', mots: 'récession trimestres croissance négative' },
        { titre: 'Croisement du PIB réel et du PIB nominal', quand: "Les deux courbes se croisent l'année de base : cette année-là, les prix utilisés sont les mêmes.", mots: 'croisement réel nominal année de base prix constants' },
        { titre: "Loi d'Okun", quand: 'Régularité empirique : le taux de croissance du PIB est négativement corrélé avec les changements du taux de chômage.', mots: 'Okun chômage croissance corrélation négative' },
      ],
      cartes: [
        { recto: r`Qu'est-ce que FRED ?`, verso: r`La base de données économiques de la Réserve fédérale américaine (fred.stlouisfed.org).` },
        { recto: r`Où les courbes du PIB réel et du PIB nominal se croisent-elles ?`, verso: r`L'année de base du PIB réel : les deux sont calculés avec les mêmes prix.` },
        { recto: r`Comment le TD définit-il une récession ?`, verso: r`Deux trimestres consécutifs de croissance négative du PIB réel.` },
        { recto: r`La croissance passe de 0,5 % à 0,1 %. Est-ce une récession ?`, verso: r`Non. La croissance ralentit mais reste positive : le PIB augmente encore.` },
        { recto: r`Que dit la loi d'Okun ?`, verso: r`Le taux de croissance du PIB est négativement corrélé avec les changements du taux de chômage.` },
        { recto: r`Sur FRED, comment passer du niveau d'une série à son taux de croissance ?`, verso: r`Avec « Edit graph », en changeant les unités (percent change).` },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'lecture', nom: 'Lire et interpréter un graphique',
      etapes: [
        { titre: 'La méthode en quatre temps',
          texte: r`<p class="idee">La partie rédigée du partiel part d'un ou deux graphiques : « Décrivez… », « Expliquez… », « Concluez… ». La lecture suit toujours les mêmes étapes. Clique sur chacune.</p>
            <p>Les écrans suivants passent en revue les pièges classiques, avec les graphiques des TD.</p>`,
          visuel: { type: 'schema', forme: 'etapes', titre: 'Lire un graphique', items: [
            { nom: 'Identifier', detail: "Titre, source, unité, ce que mesure chaque axe. Un niveau (des euros), un taux (des %), un indice (base 100) ? Un total ou un montant par habitant ? Du nominal ou du réel ? Où commence l'axe vertical ? Échelle linéaire ou logarithmique ?" },
            { nom: 'Décrire la tendance', detail: "Le sens général (hausse, baisse, stabilité), avec deux ou trois chiffres lus sur le graphique : la valeur de départ, la valeur d'arrivée, l'ordre de grandeur de la variation (« multiplié par 2 », « +20 % »)." },
            { nom: 'Repérer les ruptures', detail: 'Pics, creux, changements de pente, écarts qui se creusent entre deux courbes. Donne chaque fois la date et la valeur.' },
            { nom: 'Expliquer et conclure', detail: "Relie ce que tu vois aux mécanismes du cours (crise, inflation, politique monétaire…). Reste prudent : une corrélation n'est pas une causalité, et un graphique ne montre pas tout." },
          ] } },
        { titre: 'Un axe qui ne part pas de zéro',
          texte: r`<p class="idee">Le premier graphique du PIB français (leçon sur les taux de croissance) avait un axe vertical qui commençait à 250. Le voici avec un axe qui part de zéro.</p>
            <ul><li>Avec l'axe tronqué, la courbe semblait s'envoler : en 2025, elle était environ quatorze fois plus haut au-dessus du bas du cadre qu'en 1980.</li>
            <li>En réalité, le PIB réel passe d'environ 275 à 595 milliards d’euros : il est multiplié par 2,2. C'est ce que montre l'axe complet.</li></ul>
            <div class="regle">Avant de comparer des hauteurs, regarde où commence l'axe vertical. Les variations se calculent avec les valeurs lues sur l'axe, jamais avec les hauteurs du dessin.</div>
            <p>Un axe tronqué n'est pas une faute : il rend visibles les fluctuations (les creux de 2009 et 2020 se voient mieux). Il interdit seulement de lire les hauteurs comme des proportions.</p>`,
          visuel: visPibFrZero },
        { titre: 'Un indice base 100',
          texte: r`<p class="idee">Un indice base 100 divise chaque valeur par celle de l'année de base, puis multiplie par 100. Il garde les évolutions et efface l'unité.</p>
            <div class="regle">$$\text{indice}_t = 100 \times \dfrac{y_t}{y_{\text{base}}}$$</div>
            <ul><li><b>Depuis la base</b>, la lecture est directe : l'indice du PIB français vaut environ 128 en 1990, soit +28 % depuis 1980.</li>
            <li><b>Entre deux autres dates</b>, il faut recalculer un taux : de 128 (1990) à 159 (2000), l'indice gagne 31 points, mais le PIB augmente de $31 / 128 \approx 24\,\%$.</li>
            <li><b>Un indice ne dit rien du niveau</b> : deux pays à 100 la même année n'ont pas le même PIB. Il sert à comparer des évolutions.</li></ul>
            <div class="piege"><b>Piège.</b> Les points d'indice ne sont des pourcentages qu'à partir de la base. De 100 à 130, c'est +30 % ; de 130 à 160, c'est $30 / 130$, environ +23 %.</div>
            <p class="note">Le déflateur du PIB est lui aussi un indice base 100 : celui des prix.</p>`,
          visuel: visIndiceFr },
        { titre: 'Deux axes verticaux',
          texte: r`<p class="idee">Pour mettre sur un même graphique deux séries d'unités différentes, on donne à chacune son axe vertical : l'un à gauche, l'autre à droite.</p>
            <ul><li>Chaque courbe se lit sur <b>son</b> axe : ici le PIB réel en milliards d’euros à gauche, le taux de croissance en % sur les repères de droite.</li>
            <li>Le croisement des deux courbes ne veut rien dire : il dépend du choix des deux échelles. Change l'une, et le croisement change de date.</li>
            <li>Ce qui se lit : le sens de chaque série et leur synchronisation. Les deux creux du PIB (2009 et 2020) tombent les années où la croissance passe sous 0 %.</li></ul>
            <div class="piege"><b>Piège.</b> Ne compare jamais les hauteurs de deux courbes tracées sur des axes différents.</div>
            <p class="note">Les graphiques du site n'ont qu'un axe gradué : la croissance est tracée à l'échelle de droite, que donnent les repères « +8 % », « 0 % » et « −8 % ».</p>`,
          visuel: visDeuxAxes },
        { titre: 'Total ou par habitant',
          texte: r`<p class="idee">Un PIB total mesure la taille d'une économie. Un PIB par habitant divise ce total par la population : il mesure un niveau de vie moyen.</p>`,
          lignes: [
            [r`Dans le fichier du TD 2, le Luxembourg a le PIB par habitant le plus élevé (147 252 dollars), l'Allemagne 60 496 : environ 2,4 fois moins.`, r`147\,252 / 60\,496 \approx 2{,}4`],
            [r`Pourtant l'économie allemande est bien plus grosse : le Luxembourg compte à peine plus d'un demi-million d'habitants, l'Allemagne plus de 80 millions.`, ''],
            [r`Même chose sur la figure du TD 1 : le PIB par tête de la Chine reste loin sous celui du Japon, mais sa population est plus de dix fois plus nombreuse.`, ''],
            [r`<b>Règle.</b> Pour comparer des niveaux de vie, prends le PIB par habitant. Pour comparer des poids économiques, prends le total. Et un total peut croître seulement parce que la population augmente.`, ''],
          ] },
        { titre: 'Une date de pic ou de creux',
          texte: r`<p class="idee">Une date de pic ou de creux se lit sur l'axe horizontal, à l'aplomb du point le plus haut ou le plus bas d'un épisode. Donne toujours la date et la valeur.</p>
            <ul><li><b>Creux de la croissance ou creux du niveau ?</b> Quand la croissance trimestrielle passe de −12 % à +15 % en 2020, le PIB rebondit, mais il ne retrouve pas tout de suite son niveau d'avant la crise.</li>
            <li><b>Un creux, c'est une baisse suivie d'une remontée.</b> Le point le plus bas d'une série qui monte est souvent… son point de départ, ce n'est pas un creux.</li>
            <li><b>Les ruptures peuvent être décalées.</b> Ici, la croissance chute dès 2008, mais le chômage n'atteint son maximum (environ 10,5 %) que vers 2013-2015.</li></ul>
            <div class="piege"><b>Piège.</b> En 2020, le chômage mesuré baisse un instant pendant la chute du PIB, puis remonte. Ne conclus pas d'un seul trimestre : regarde tout l'épisode.</div>`,
          visuel: visFredChomage },
        { titre: 'À toi',
          question: { enonce: r`L'indice du PIB réel d'un pays passe de 100 à 120, puis de 120 à 150. Sur la seconde période, le PIB réel a augmenté de :`,
            choix: ['25 %', '30 %', '50 %'], bonne: 0,
            pourquoi: [r`On rapporte la hausse à la valeur de départ de la période : $30 / 120 = 0{,}25$, soit 25 %.`,
              r`30, ce sont des points d'indice. Ce n'est un pourcentage que si l'on part de 100 ; ici on part de 120.`,
              r`50 % est la hausse depuis la base (de 100 à 150), pas sur la seconde période.`] } },
      ],
      formules: [
        { tex: r`\text{indice}_t = 100 \times \dfrac{y_t}{y_{\text{base}}}`, quand: "Indice base 100 : 100 l'année de base. Depuis la base, indice − 100 = variation en %. Entre deux autres dates, recalculer un taux.", mots: 'indice base 100 évolution' },
        { titre: 'Axe qui ne part pas de zéro', quand: 'Les hauteurs du dessin ne sont plus proportionnelles aux valeurs : on calcule avec les valeurs lues sur l\'axe.', mots: 'axe tronqué zéro hauteur' },
        { titre: 'Deux axes', quand: 'Chaque courbe se lit sur son axe. Le croisement des courbes ne veut rien dire ; on compare les mouvements, pas les hauteurs.', mots: 'deux axes double échelle croisement' },
        { titre: 'Total et par habitant', quand: 'Le total mesure la taille de l\'économie, le par habitant le niveau de vie moyen.', mots: 'total par habitant par tête population' },
        { titre: 'Méthode de lecture', quand: 'Identifier (unités, axes) → décrire la tendance (chiffres) → repérer les ruptures (dates, valeurs) → expliquer et conclure.', mots: 'méthode décrire expliquer conclure graphique' },
      ],
      cartes: [
        { recto: r`Un indice passe de 130 à 160. De combien la variable a-t-elle augmenté ?`, verso: r`$30 / 130 \approx 23\,\%$. Les points d'indice ne sont des % qu'à partir de 100.` },
        { recto: r`Un indice base 100 vaut 128. Que signifie-t-il ?`, verso: r`La variable est 28 % au-dessus de sa valeur de l'année de base.` },
        { recto: r`L'axe vertical commence à 250. Peut-on comparer les hauteurs des points ?`, verso: r`Non : il faut calculer avec les valeurs lues sur l'axe.` },
        { recto: r`Deux courbes sur deux axes se croisent. Qu'est-ce que cela signifie ?`, verso: r`Rien : le croisement dépend du choix des échelles.` },
        { recto: r`PIB total ou PIB par habitant : lequel pour comparer des niveaux de vie ?`, verso: r`Le PIB par habitant. Le total mesure la taille de l'économie.` },
        { recto: r`Les quatre temps de la lecture d'un graphique ?`, verso: r`Identifier, décrire la tendance, repérer les ruptures, expliquer et conclure.` },
      ],
    },
    /* ================= TD 3 ================= */
    {
      id: 'centre', nom: 'Moyenne, médiane, mode',
      etapes: [
        { titre: 'Résumer une population par un seul nombre',
          texte: r`<p class="idee">Face à une liste de 50 revenus, on veut un chiffre qui dise « où se situe le centre ». Il y a trois façons de le définir.</p>
            <p>On les appelle les <b>mesures de tendance centrale</b>.</p>`,
          visuel: { type: 'schema', forme: 'colonnes', items: [
            { nom: 'Moyenne', points: ['La somme des valeurs divisée par leur nombre', 'Utilise toutes les valeurs', 'Sensible aux valeurs extrêmes'] },
            { nom: 'Médiane', points: ['La valeur du milieu des données ordonnées', '50 % des observations au-dessus, 50 % au-dessous', 'Moins sensible aux valeurs extrêmes'] },
            { nom: 'Mode', points: ['La valeur la plus fréquemment observée', 'Marche aussi pour des catégories', 'Il peut y en avoir plusieurs, ou aucun'] },
          ] } },
        { titre: 'La moyenne',
          texte: r`<div class="regle">$$\mu = \sum_{i=1}^{N} \dfrac{X_i}{N} = \dfrac{X_1 + \dots + X_N}{N}$$ $\mu$ (mu) : moyenne de la population. $N$ : taille de la population. $X_i$ : $i$-ème valeur de la variable $X$.</div>
            <p>En mots : on additionne toutes les valeurs, puis on divise par leur nombre.</p>
            <p class="note">On parle de moyenne « de la population » parce qu'on dispose de tous les individus (tous les pays, tous les États), pas d'un échantillon. Dans Excel : MOYENNE (AVERAGE).</p>`,
          lignes: [
            [r`Cinq valeurs : 11, 12, 13, 14, 15. On les additionne.`, r`11 + 12 + 13 + 14 + 15 = 65`],
            [r`On divise par le nombre de valeurs, $N = 5$.`, r`\mu = \dfrac{65}{5} = 13`],
          ] },
        { titre: 'La médiane',
          texte: r`<p class="idee">On range les valeurs de la plus petite à la plus grande. La médiane est celle du milieu : 50 % des observations sont au-dessus, 50 % au-dessous.</p>
            <ul><li><b>Nombre impair de valeurs</b> : la médiane est la valeur située à la position $\dfrac{N+1}{2}$.</li><li><b>Nombre pair de valeurs</b> : la médiane est la moyenne des deux valeurs du milieu.</li></ul>
            <div class="piege"><b>Piège.</b> Prendre la valeur du milieu sans avoir rangé la liste. Il faut toujours trier d'abord.</div>
            <p class="note">Dans Excel : MEDIANE (MEDIAN).</p>`,
          lignes: [
            [r`Cinq valeurs rangées : 11, 12, 13, 14, 15. La position du milieu est la troisième.`, r`\dfrac{5 + 1}{2} = 3 \quad\Rightarrow\quad \text{médiane} = 13`],
            [r`Quatre valeurs rangées : 11, 12, 14, 20. Les deux valeurs du milieu sont 12 et 14.`, r`\text{médiane} = \dfrac{12 + 14}{2} = 13`],
            [r`Valeurs en désordre : 14, 11, 20, 12, 13. On range d'abord : 11, 12, 13, 14, 20.`, r`\text{médiane} = 13`],
          ] },
        { titre: 'Moyenne ou médiane ? Le test de la valeur extrême',
          texte: r`<p class="idee">La médiane est moins sensible que la moyenne aux valeurs extrêmes.</p>
            <p>Exemple de la diapositive : 11, 12, 13, 14, 15, puis 11, 12, 13, 14, 20. La médiane vaut 13 dans les deux cas. La moyenne, elle, passe de 13 à 14.</p>
            <p>Pour des revenus, c'est décisif : quelques très hauts revenus tirent la moyenne vers le haut, alors que la médiane reste au niveau de la personne « du milieu ». Une moyenne nettement au-dessus de la médiane signale quelques valeurs très élevées.</p>
            <p class="note">Augmente la cinquième valeur avec le curseur. Le trait en pointillé est la moyenne.</p>`,
          visuel: visExtreme },
        { titre: 'Le mode',
          texte: r`<div class="regle">Le <b>mode</b> est la valeur la plus fréquente.</div>
            <ul><li>Il ne dépend pas des valeurs extrêmes.</li><li>Il est valable pour les données numériques <b>et</b> catégorielles (la diapositive écrit « catégoriques »). Pour des catégories sans ordre (un pays, un secteur), ni la moyenne ni la médiane n'ont de sens : seul le mode se calcule.</li><li>Il peut ne pas y avoir de mode, ou il peut y en avoir plusieurs.</li></ul>
            <p>Exemples : dans 1, 3, 5, 5, 9, 9, 9, 12, le mode est 9 (il apparaît trois fois). Dans 0, 1, 2, 3, 5, 6, aucune valeur ne revient : il n'y a pas de mode.</p>` },
        { titre: 'À toi',
          question: { enonce: r`Cinq personnes gagnent 1 000, 1 200, 1 500, 1 800 et 9 500 euros par mois. Quelle mesure décrit le mieux le revenu d'une personne typique, et combien de personnes gagnent moins que la moyenne ?`,
            choix: [r`La médiane, 1 500 euros ; quatre personnes sur cinq gagnent moins que la moyenne`, r`La moyenne, 3 000 euros ; la moitié du groupe gagne moins qu'elle`, r`La médiane, 1 500 euros ; la moitié du groupe gagne moins que la moyenne`], bonne: 0,
            pourquoi: [r`La moyenne vaut $15\,000 / 5 = 3\,000$ euros, tirée vers le haut par le revenu de 9 500. Seule cette personne la dépasse : 4 sur 5 gagnent moins. La médiane, 1 500, décrit mieux une personne typique.`,
              r`C'est la médiane qui coupe le groupe en deux, pas la moyenne. Ici, la moyenne est tirée par une valeur extrême : 4 personnes sur 5 sont en dessous.`,
              r`La médiane est bien le bon choix, mais « la moitié en dessous » vaut pour la médiane. Sous la moyenne de 3 000 euros, il y a 4 personnes sur 5.`],
            correction: [[r`Moyenne.`, r`\dfrac{1\,000 + 1\,200 + 1\,500 + 1\,800 + 9\,500}{5} = 3\,000`], [r`Médiane : troisième valeur sur cinq.`, r`1\,500`]] } },
      ],
      formules: [
        { tex: r`\mu = \dfrac{X_1 + \dots + X_N}{N}`, quand: 'Moyenne de la population : la somme des valeurs divisée par la taille $N$.', mots: 'moyenne mu somme population' },
        { titre: 'Médiane', quand: 'Valeur du milieu de la liste ordonnée : 50 % des observations au-dessus, 50 % au-dessous. $N$ impair : position $(N+1)/2$. $N$ pair : moyenne des deux valeurs du milieu.', mots: 'médiane milieu ordonnée' },
        { titre: 'Mode', quand: 'Valeur la plus fréquente. Valable aussi pour des catégories. Il peut y en avoir plusieurs, ou aucun.', mots: 'mode fréquente catégorielle' },
        { titre: 'Sensibilité aux valeurs extrêmes', quand: 'La moyenne y est sensible, la médiane beaucoup moins, le mode pas du tout.', mots: 'valeurs extrêmes aberrantes moyenne médiane' },
      ],
      cartes: [
        { recto: r`Comment calcule-t-on la moyenne d'une population ?`, verso: r`$\mu = \dfrac{X_1 + \dots + X_N}{N}$ : la somme des valeurs divisée par leur nombre.` },
        { recto: r`Qu'est-ce que la médiane ?`, verso: r`La valeur du milieu de la liste ordonnée : 50 % des observations au-dessus, 50 % au-dessous.` },
        { recto: r`Médiane d'un nombre pair de valeurs ?`, verso: r`La moyenne des deux valeurs du milieu.` },
        { recto: r`Qu'est-ce que le mode ?`, verso: r`La valeur la plus fréquente. Il peut y en avoir plusieurs, ou aucun.` },
        { recto: r`Moyenne ou médiane : laquelle résiste le mieux aux valeurs extrêmes ?`, verso: r`La médiane. La moyenne est tirée vers la valeur extrême.` },
        { recto: r`Quelle mesure de tendance centrale vaut aussi pour des catégories ?`, verso: r`Le mode.` },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'dispersion', nom: 'Mesurer la dispersion',
      etapes: [
        { titre: 'Même centre, dispersion différente',
          texte: r`<p class="idee">Deux populations peuvent avoir la même moyenne et ne pas se ressembler du tout. Il manque une information : les valeurs sont-elles serrées autour du centre, ou très étalées ?</p>
            <p>Exemple : deux groupes ont une note moyenne de 10. Dans le premier, les notes sont 9, 10, 10, 11. Dans le second, 2, 6, 14, 18.</p>
            <p>Les <b>mesures de dispersion</b> renseignent sur l'écart, la variabilité des données autour de leur centre. Le TD en donne quatre : l'étendue, l'écart interquartile, la variance et l'écart type.</p>
            <p class="note">Change l'écart type avec le curseur : la moyenne reste à 10, mais la cloche s'aplatit et s'élargit. La courbe en pointillé sert de repère ($\sigma = 2$).</p>`,
          visuel: visCloche },
        { titre: "L'étendue",
          texte: r`<div class="regle">$$\text{étendue} = X_{max} - X_{min}$$ La différence entre la plus grande et la plus petite valeur.</div>
            <p>C'est la mesure de dispersion la plus simple. Pour 9, 10, 10, 11 : $11 - 9 = 2$. Pour 2, 6, 14, 18 : $18 - 2 = 16$.</p>
            <div class="piege"><b>Piège.</b> L'étendue ne regarde que deux valeurs, les deux extrêmes. Une seule valeur aberrante suffit à la faire exploser.</div>` },
        { titre: "Les quartiles et l'écart interquartile",
          texte: r`<p class="idee">Pour ne pas dépendre des extrêmes, on mesure l'étalement de la moitié centrale des données.</p>
            <ul><li>$\hat q_{0{,}25}$, le premier quartile ($Q_1$) : 25 % des observations ont une valeur moins élevée.</li><li>$\hat q_{0{,}75}$, le troisième quartile ($Q_3$) : 75 % des observations ont une valeur moins élevée.</li></ul>
            <div class="regle">$$IQR = \hat q_{0{,}75} - \hat q_{0{,}25}$$ C'est l'<b>écart interquartile</b> (EIQ, ou IQR en anglais).</div>
            <p class="note">Formule de la diapositive pour $n$ observations rangées : $\hat q_{0{,}25}$ est l'observation de rang $\dfrac{1 + \lfloor (n+1)/2 \rfloor}{2}$ et $\hat q_{0{,}75}$ celle de rang $n + 1 - \dfrac{1 + \lfloor (n+1)/2 \rfloor}{2}$, où $\lfloor\ \rfloor$ désigne la partie entière. Dans Excel : CENTILE (PERCENTILE).</p>`,
          lignes: [
            [r`Neuf valeurs rangées : 2, 4, 5, 7, 8, 10, 11, 13, 20. La médiane est la cinquième.`, r`\dfrac{9 + 1}{2} = 5 \quad\Rightarrow\quad \text{médiane} = 8`],
            [r`Rang du premier quartile : on ajoute 1 au rang de la médiane, puis on divise par 2.`, r`\dfrac{1 + 5}{2} = 3 \quad\Rightarrow\quad \hat q_{0{,}25} = 5`],
            [r`Rang du troisième quartile : le même, compté depuis la fin.`, r`9 + 1 - 3 = 7 \quad\Rightarrow\quad \hat q_{0{,}75} = 11`],
            [r`L'écart interquartile.`, r`IQR = 11 - 5 = 6`],
            [r`Compare avec l'étendue : $20 - 2 = 18$. La valeur 20, isolée, gonfle l'étendue mais ne touche pas l'écart interquartile.`, ''],
          ] },
        { titre: "La variance et l'écart type",
          texte: r`<div class="regle">$$\sigma^2 = \dfrac{\sum_{i=1}^{N} (X_i - \mu)^2}{N} \qquad \sigma = \sqrt{\sigma^2}$$ La <b>variance</b> $\sigma^2$ est la moyenne des carrés des écarts à la moyenne. L'<b>écart type</b> $\sigma$ (sigma) est sa racine carrée.</div>
            <p>L'écart type mesure la variation autour de la moyenne <b>dans la même unité que les données</b>. La variance, elle, est dans l'unité au carré : des « euros au carré » ne se commentent pas.</p>
            <p class="note">On divise par $N$ (mesures « de population ») parce qu'on considère tous les individus plutôt qu'un échantillon. Dans Excel : VAR.P pour la variance, ECARTYPE.PEARSON (STDEV.P) pour l'écart type.</p>`,
          lignes: [
            [r`Quatre valeurs : 3, 9, 11, 17. On calcule la moyenne.`, r`\mu = \dfrac{3 + 9 + 11 + 17}{4} = 10`],
            [r`On calcule l'écart de chaque valeur à la moyenne.`, r`-7 \qquad -1 \qquad 1 \qquad 7`],
            [r`On met chaque écart au carré : les signes disparaissent, les grands écarts pèsent lourd.`, r`49 \qquad 1 \qquad 1 \qquad 49`],
            [r`La variance est la moyenne de ces carrés.`, r`\sigma^2 = \dfrac{49 + 1 + 1 + 49}{4} = 25`],
            [r`L'écart type est la racine carrée de la variance.`, r`\sigma = \sqrt{25} = 5`],
          ] },
        { titre: 'La boîte à moustaches',
          texte: r`<p class="idee">La boîte à moustaches résume une distribution avec cinq nombres. Clique sur chacun.</p>
            <ul><li>La boîte va de $Q_1$ à $Q_3$ : sa longueur est l'écart interquartile, et elle contient la moitié centrale des observations.</li><li>Boîte et moustaches plus allongées : plus de dispersion.</li><li>Données symétriques autour de la médiane : la boîte et le trait de la médiane sont centrés entre les extrémités.</li><li><b>Asymétrie</b> : une moustache, c'est-à-dire une « queue » de la distribution, est plus longue que l'autre.</li></ul>
            <p class="note">Une boîte à moustaches peut être tracée horizontalement ou verticalement. Excel peut afficher à part les valeurs extrêmes, sous forme de points isolés.</p>`,
          visuel: { type: 'schema', forme: 'etapes', titre: 'Les cinq nombres, du plus petit au plus grand', items: [
            { nom: r`$X_{min}$`, detail: 'La plus petite valeur : le bout de la première moustache.' },
            { nom: r`$Q_1$`, detail: 'Le premier quartile : le premier bord de la boîte. 25 % des observations sont en dessous.' },
            { nom: 'Médiane', detail: "Le trait à l'intérieur de la boîte. 50 % des observations sont en dessous." },
            { nom: r`$Q_3$`, detail: 'Le troisième quartile : le second bord de la boîte. 75 % des observations sont en dessous.' },
            { nom: r`$X_{max}$`, detail: 'La plus grande valeur : le bout de la seconde moustache.' },
          ] } },
        { titre: 'Application : revenus des États américains et des pays européens',
          texte: r`<p>Au TD, tu compares le PIB par habitant, en dollars, de 43 pays européens et des 50 États américains. Voici les résultats affichés sur la diapositive.</p>
            <ul><li><b>Centre.</b> Les États américains sont plus riches en moyenne (61 769 contre 49 139) et en médiane.</li>
            <li><b>Dispersion.</b> L'étendue et l'écart type sont plus de deux fois plus grands en Europe : les pays européens sont bien plus inégaux entre eux que les États américains.</li>
            <li><b>Asymétrie.</b> En Europe, la moyenne dépasse la médiane de près de 3 000 dollars et deux pays apparaissent comme des points isolés au-dessus de la boîte : quelques pays très riches tirent la moyenne vers le haut.</li></ul>
            <p class="note">Le TD applique la même méthode à des données de la Banque mondiale sur l'accès aux services financiers en 2019 : comptes bancaires, agences bancaires, part des entreprises ayant un crédit.</p>`,
          visuel: { type: 'schema', forme: 'colonnes', items: [
            { nom: 'Pays européens (N = 43)', points: ['Moyenne : 49 139', 'Médiane : 46 210', 'Minimum : 13 547 ; maximum : 132 414', 'Étendue : 118 867', 'Écart type : 24 265'] },
            { nom: 'États américains (N = 50)', points: ['Moyenne : 61 769', 'Médiane : 60 361', 'Minimum : 39 103 ; maximum : 90 731', 'Étendue : 51 628', 'Écart type : 11 341'] },
          ] } },
        { titre: 'Lire les deux boîtes à moustaches du TD',
          texte: r`<p class="idee">La diapositive du TD 3 trace une boîte à moustaches par groupe. Ici, elles sont couchées et mises sur le même axe, ce qui permet de les comparer d'un coup d'œil.</p>
            <ul><li><b>Le centre.</b> La médiane américaine (le trait dans la boîte du bas, environ 60 000) est à droite de la médiane européenne (environ 46 000) : les États américains sont plus riches.</li>
            <li><b>La dispersion.</b> La boîte européenne (environ 35 000 à 62 000) et ses moustaches sont bien plus longues que la boîte américaine (environ 54 000 à 68 500) : les pays européens sont beaucoup plus inégaux entre eux.</li>
            <li><b>L'asymétrie.</b> En Europe, la moustache de droite est plus longue que celle de gauche, et deux pays apparaissent comme des points isolés vers 116 000 et 132 000 : la distribution est étirée vers le haut, ce qui place la moyenne au-dessus de la médiane.</li></ul>
            <p class="note">Les quartiles sont relevés à l'œil sur la diapositive ; les autres nombres viennent de son tableau.</p>`,
          visuel: visBoites },
        { titre: 'Application : les régions françaises et italiennes',
          texte: r`<p class="idee">La seconde feuille du fichier du TD 2 donne le revenu disponible par habitant de 18 régions françaises et de 21 régions italiennes en 2024. Chaque point est une région.</p>
            <ul><li><b>France.</b> Les régions de métropole sont très resserrées, entre 27 600 et 35 600 dollars. Deux régions d'outre-mer sont très en dessous : Mayotte (10 500) et la Guyane (16 300). Elles tirent la moyenne (27 700) sous la médiane (30 000).</li>
            <li><b>Italie.</b> Pas de valeur extrême, mais un étalement régulier, du sud (Campanie, 23 200) au nord (province de Bolzano, 43 600).</li>
            <li><b>Même écart type, formes différentes.</b> Les écarts types sont proches (5 700 et 5 400 dollars). En France, la dispersion vient de deux valeurs isolées ; en Italie, de tout l'éventail des régions.</li></ul>
            <div class="piege"><b>Piège.</b> Deux distributions qui ont le même écart type ne se ressemblent pas forcément. Regarde le graphique avant de conclure.</div>`,
          visuel: visRegions },
        { titre: 'À toi',
          question: { enonce: r`Deux groupes de quatre élèves ont la même moyenne, 10. Notes du groupe A : 8, 10, 10, 12. Notes du groupe B : 6, 8, 12, 14. Que valent les variances (de population) ?`,
            choix: [r`2 pour A et 10 pour B : les notes de B sont plus étalées`, r`8 pour A et 40 pour B : les notes de B sont plus étalées`, r`0 pour A et 0 pour B : les deux groupes sont aussi dispersés`], bonne: 0,
            pourquoi: [r`A : écarts $-2, 0, 0, 2$, carrés $4 + 0 + 0 + 4 = 8$, divisés par 4 : 2. B : écarts $-4, -2, 2, 4$, carrés $16 + 4 + 4 + 16 = 40$, divisés par 4 : 10.`,
              r`Tu as additionné les carrés des écarts sans diviser par $N = 4$. La variance est la <b>moyenne</b> des carrés des écarts.`,
              r`Tu as fait la moyenne des écarts sans les mettre au carré : elle vaut toujours 0, les écarts positifs compensent les négatifs. C'est pour cela qu'on les élève au carré.`],
            correction: [[r`Groupe A.`, r`\sigma^2 = \dfrac{4 + 0 + 0 + 4}{4} = 2`], [r`Groupe B.`, r`\sigma^2 = \dfrac{16 + 4 + 4 + 16}{4} = 10`]] } },
      ],
      formules: [
        { tex: r`\text{étendue} = X_{max} - X_{min}`, quand: 'La mesure de dispersion la plus simple. Elle ne dépend que des deux valeurs extrêmes.', mots: 'étendue maximum minimum range' },
        { tex: r`IQR = \hat q_{0{,}75} - \hat q_{0{,}25}`, quand: "Écart interquartile : l'étalement de la moitié centrale des observations.", mots: 'écart interquartile EIQ IQR quartile' },
        { tex: r`\sigma^2 = \dfrac{\sum_{i=1}^{N} (X_i - \mu)^2}{N}`, quand: 'Variance de la population : la moyenne des carrés des écarts à la moyenne.', mots: 'variance sigma carré écarts' },
        { tex: r`\sigma = \sqrt{\dfrac{\sum_{i=1}^{N} (X_i - \mu)^2}{N}}`, quand: 'Écart type : la racine carrée de la variance, dans la même unité que les données.', mots: 'écart type sigma racine' },
        { titre: 'Boîte à moustaches', quand: 'Résumé en cinq nombres : minimum, $Q_1$, médiane, $Q_3$, maximum. Boîte et moustaches allongées : plus de dispersion. Une moustache plus longue que l\'autre : asymétrie.', mots: 'boîte à moustaches boxplot quartiles asymétrie' },
      ],
      cartes: [
        { recto: r`Qu'est-ce que l'étendue ?`, verso: r`$X_{max} - X_{min}$ : la plus grande valeur moins la plus petite.` },
        { recto: r`Qu'est-ce que la variance d'une population ?`, verso: r`La moyenne des carrés des écarts à la moyenne : $\sigma^2 = \dfrac{\sum (X_i - \mu)^2}{N}$.` },
        { recto: r`Quel lien entre la variance et l'écart type ?`, verso: r`L'écart type est la racine carrée de la variance. Il a la même unité que les données.` },
        { recto: r`Qu'est-ce que l'écart interquartile ?`, verso: r`$\hat q_{0{,}75} - \hat q_{0{,}25}$ : l'écart entre le troisième et le premier quartile.` },
        { recto: r`Quels sont les cinq nombres d'une boîte à moustaches ?`, verso: r`Minimum, premier quartile, médiane, troisième quartile, maximum.` },
        { recto: r`Sur une boîte à moustaches, comment voit-on une asymétrie ?`, verso: r`Une moustache (une queue de la distribution) est plus longue que l'autre.` },
      ],
    },
    /* ================= TD 4 ================= */
    {
      id: 'correlation', nom: 'Covariance et corrélation',
      etapes: [
        { titre: 'Deux variables bougent-elles ensemble ?',
          texte: r`<p class="idee">Sur un nuage de points, on voit si deux variables ont tendance à varier dans le même sens, en sens opposé, ou sans lien apparent. La covariance et la corrélation mettent un nombre sur cette impression.</p>
            <ul><li>Nuage qui monte vers la droite : relation <b>positive</b>. Quand $X$ est élevé, $Y$ l'est souvent aussi.</li><li>Nuage qui descend : relation <b>négative</b>.</li><li>Nuage sans direction : pas de relation linéaire.</li></ul>
            <p class="note">Règle le coefficient de corrélation $\rho$ : le nuage se resserre autour de la droite ou se disperse. Les points sont inventés pour l'exemple.</p>`,
          visuel: visNuage },
        { titre: 'La covariance',
          texte: r`<div class="regle">$$cov(X, Y) = \sum_{i=1}^{N} \dfrac{(X_i - \mu_X)(Y_i - \mu_Y)}{N}$$ $\mu_X$ et $\mu_Y$ : moyennes de $X$ et de $Y$. $N$ : taille de la population.</div>
            <p>En mots : pour chaque observation, on multiplie l'écart de $X$ à sa moyenne par l'écart de $Y$ à sa moyenne. Puis on fait la moyenne de ces produits.</p>
            <ul><li>$cov(X, Y) > 0$ : $X$ et $Y$ tendent à varier ensemble.</li><li>$cov(X, Y) < 0$ : ils varient en sens opposé.</li></ul>
            <p>Pourquoi ? Si $X$ et $Y$ sont tous les deux au-dessus de leur moyenne, ou tous les deux en dessous, le produit des écarts est positif. Si l'un est au-dessus et l'autre en dessous, il est négatif.</p>` },
        { titre: 'Exemple résolu : une covariance à la main',
          texte: r`<p>Trois observations : $X$ vaut 0, 2, 4 et $Y$ vaut 1, 4, 7.</p>`,
          lignes: [
            [r`Les moyennes.`, r`\mu_X = \dfrac{0 + 2 + 4}{3} = 2 \qquad \mu_Y = \dfrac{1 + 4 + 7}{3} = 4`],
            [r`Les écarts de $X$ à sa moyenne.`, r`-2 \qquad 0 \qquad 2`],
            [r`Les écarts de $Y$ à sa moyenne.`, r`-3 \qquad 0 \qquad 3`],
            [r`On multiplie les écarts deux à deux.`, r`(-2) \times (-3) = 6 \qquad 0 \times 0 = 0 \qquad 2 \times 3 = 6`],
            [r`On fait la moyenne des produits.`, r`cov(X, Y) = \dfrac{6 + 0 + 6}{3} = 4`],
            [r`La covariance est positive : $X$ et $Y$ augmentent ensemble.`, ''],
          ] },
        { titre: 'Le coefficient de corrélation',
          texte: r`<p class="idee">La covariance donne le sens de la relation, mais sa taille ne dit rien : elle dépend des unités. Mesurer en heures ou en minutes change sa valeur. On la ramène donc à une échelle fixe.</p>
            <p>Les mots de la diapositive : la covariance d'une population « mesure l'ampleur d'une relation linéaire entre les deux variables », mais elle « ne mesure pas l'ampleur de la relation efficacement ». C'est pourquoi « on utilise généralement le coefficient de corrélation ».</p>
            <div class="regle">$$\rho = \dfrac{cov(X, Y)}{\sigma_X\,\sigma_Y}$$ $\sigma_X$ et $\sigma_Y$ : écarts types de $X$ et de $Y$. $\rho$ (rho) est toujours compris entre $-1$ et $1$.</div>
            <ul><li>$\rho = 1$ : relation linéaire positive la plus forte.</li><li>$\rho = -1$ : relation linéaire négative la plus forte.</li><li>$\rho = 0$ : absence de corrélation linéaire.</li></ul>
            <p>Dans l'exemple précédent, $\sigma_X\,\sigma_Y = 4$, donc $\rho = 4 / 4 = 1$. C'est logique : les trois points sont alignés sur la droite $Y = 1{,}5X + 1$.</p>
            <p class="note">Dans Excel : COVARIANCE.PEARSON (COVARIANCE.P) pour la covariance, COEFFICIENT.CORRELATION (CORREL) pour la corrélation.</p>` },
        { titre: 'Deux exemples du TD',
          texte: r`<p>Compare les deux covariances : $-4\,317$ paraît énorme à côté de $0{,}73$, simplement parce que les heures travaillées se comptent en milliers. Seul $\rho$ permet de comparer la force des deux relations.</p>
            <p>Le prof ajoute une réserve sur le second exemple : la corrélation est forte, mais elle est sensible à la définition des variables. L'indice de démocratie repose sur plusieurs critères (qui a le droit de vote, par exemple), et le score de certains pays, comme les États-Unis et le Royaume-Uni, a diminué en 2016.</p>`,
          visuel: { type: 'schema', forme: 'colonnes', items: [
            { nom: 'Chômage et stress (États américains, 2007-2010)', points: [r`$cov(X, Y) = 0{,}73$`, r`$\rho = 0{,}30$`, 'Relation positive mais modeste : le nuage est très dispersé autour de la droite'] },
            { nom: 'Années de démocratie et heures travaillées', points: [r`$cov(X, Y) \approx -4\,317$`, r`$\rho \approx -0{,}78$`, 'Relation linéaire négative forte : plus un pays est démocratique depuis longtemps, moins on y travaille d\'heures'] },
          ] } },
        { titre: 'Le nuage du TD : démocratie et heures travaillées',
          texte: r`<p class="idee">Le TD 4 demande de tracer ce nuage à partir du fichier Excel : 19 pays, avec en abscisse le nombre d'années pendant lesquelles le pays a été très démocratique (jusqu'en 2015) et en ordonnée les heures travaillées par an (2014).</p>
            <ul><li><b>La tendance.</b> Le nuage descend : le Mexique (20 ans, 2 137 heures) et la Corée du Sud (29 ans, 2 124 heures) en haut à gauche, l'Allemagne (82 ans, 1 371 heures) tout en bas, la Finlande (111 ans, 1 643 heures) tout à droite.</li>
            <li><b>La force.</b> Les points restent proches de la droite : $\rho \approx -0{,}78$, une relation linéaire négative forte. La droite de régression explique 61 % de la variation des heures ($r^2 = 0{,}61$).</li>
            <li><b>La pente.</b> Environ $-6{,}9$ : une année de démocratie de plus va de pair, en moyenne, avec 6,9 heures travaillées de moins par an.</li></ul>
            <div class="piege"><b>Piège.</b> L'axe vertical commence à 1 200 heures : les écarts de hauteur exagèrent les écarts d'heures. Et le nuage montre une association, pas une causalité.</div>
            <p class="note">Fais glisser le point le long de la droite pour lire la prévision. Recalculés sur le fichier : covariance $-4\,317$, corrélation $-0{,}78$, comme sur la diapositive.</p>`,
          visuel: visDemo },
        { titre: "Corrélation n'est pas causalité",
          texte: r`<div class="regle">La covariance et la corrélation mesurent une <b>association</b> entre deux variables. Elles n'indiquent pas de <b>causalité</b>.</div>
            <p>Deux variables peuvent être corrélées sans que la première cause la seconde :</p>
            <ul><li><b>Causalité inverse</b> : c'est peut-être $Y$ qui agit sur $X$.</li><li><b>Troisième facteur</b> : un autre élément agit sur les deux à la fois. Le manuel cite un ouragan, qui peut faire monter en même temps le chômage et le stress.</li><li><b>Hasard</b> : certaines corrélations sont fortuites.</li></ul>
            <div class="piege"><b>Piège.</b> $\rho = 0$ signifie « pas de relation <b>linéaire</b> », pas « aucune relation ». Deux variables peuvent être liées par une courbe et avoir une corrélation nulle.</div>` },
        { titre: 'À toi',
          question: { enonce: r`Mois par mois, dans une ville côtière, le coefficient de corrélation entre les ventes de glaces et le nombre de noyades vaut $0{,}9$. Quelle conclusion est correcte ?`,
            choix: [r`Les deux séries sont fortement associées, mais rien ne dit que l'une cause l'autre : la chaleur peut faire monter les deux`, r`Les glaces provoquent des noyades : interdire leur vente réduirait les noyades`, r`90 % des variations des noyades s'expliquent par les ventes de glaces`], bonne: 0,
            pourquoi: [r`$\rho = 0{,}9$ : relation linéaire positive et forte. La corrélation mesure une <b>association</b>, pas une causalité ; un troisième facteur, l'été, peut faire varier les deux.`,
              r`C'est confondre corrélation et causalité : une corrélation forte ne prouve pas que l'une des variables agit sur l'autre.`,
              r`$0{,}9$ est le coefficient de corrélation, pas une part expliquée. La part de variation expliquée par une droite est $r^2 = 0{,}81$, et « expliquer » au sens statistique ne veut pas dire causer.`] } },
      ],
      formules: [
        { tex: r`cov(X, Y) = \sum_{i=1}^{N} \dfrac{(X_i - \mu_X)(Y_i - \mu_Y)}{N}`, quand: 'Covariance de la population : la moyenne des produits des écarts aux moyennes. Positive : $X$ et $Y$ varient ensemble. Négative : en sens opposé.', mots: 'covariance écarts moyenne association' },
        { tex: r`\rho = \dfrac{cov(X, Y)}{\sigma_X\,\sigma_Y}`, quand: 'Coefficient de corrélation : toujours entre $-1$ et $1$, sans unité. $0$ : absence de corrélation linéaire.', mots: 'corrélation rho coefficient écart type' },
        { titre: 'Corrélation et causalité', quand: 'Une corrélation mesure une association, pas une relation de cause à effet : causalité inverse, troisième facteur ou hasard sont possibles.', mots: 'causalité association causalité inverse troisième facteur' },
        { titre: 'Pourquoi la corrélation plutôt que la covariance', quand: 'La taille de la covariance dépend des unités des variables. La corrélation est ramenée entre $-1$ et $1$ : on peut juger la force de la relation.', mots: 'covariance unités ampleur force relation' },
      ],
      cartes: [
        { recto: r`Que signifie $cov(X, Y) > 0$ ?`, verso: r`$X$ et $Y$ tendent à varier ensemble. Si la covariance est négative, ils varient en sens opposé.` },
        { recto: r`Formule du coefficient de corrélation ?`, verso: r`$\rho = \dfrac{cov(X, Y)}{\sigma_X\,\sigma_Y}$` },
        { recto: r`Entre quelles valeurs $\rho$ est-il compris ?`, verso: r`Entre $-1$ (relation linéaire négative la plus forte) et $1$ (positive la plus forte).` },
        { recto: r`Que signifie $\rho = 0$ ?`, verso: r`L'absence de corrélation <b>linéaire</b>.` },
        { recto: r`Pourquoi la covariance mesure-t-elle mal la force d'une relation ?`, verso: r`Sa taille dépend des unités des variables. On la divise par $\sigma_X\,\sigma_Y$ pour obtenir la corrélation.` },
        { recto: r`Une forte corrélation prouve-t-elle une causalité ?`, verso: r`Non. Elle mesure une association entre deux variables, pas un lien de cause à effet.` },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'regression', nom: 'La régression linéaire',
      etapes: [
        { titre: 'Expliquer une variable par une autre',
          texte: r`<p class="idee">La corrélation dit si deux variables sont liées. La régression va plus loin : elle trace la droite qui résume le nuage et permet de dire « quand $X$ augmente de 1, $Y$ change de tant ».</p>
            <ul><li><b>Variable indépendante</b> $X$ : celle qu'on utilise pour prédire ou expliquer.</li><li><b>Variable dépendante</b> $Y$ : celle qu'on souhaite prédire ou expliquer.</li></ul>
            <div class="regle">$$Y_i = \beta_0 + \beta_1 X_i + \varepsilon_i$$ Modèle de régression linéaire simple. Pour chaque observation $i$, $Y$ a une composante linéaire $\beta_0 + \beta_1 X_i$ et un <b>terme d'erreur</b> $\varepsilon_i$, aléatoire du point de vue de l'observateur.</div>
            <p>C'est une fonction affine, plus un écart : $\beta_0$ est l'ordonnée à l'origine, $\beta_1$ la pente, et $\varepsilon_i$ la distance verticale entre le point observé et la droite.</p>`,
          visuel: { type: 'schema', forme: 'colonnes', items: [
            { nom: 'Variable indépendante $X$', points: ['Sert à prédire ou à expliquer', "Sur l'axe horizontal", 'Exemple : le revenu disponible'] },
            { nom: 'Variable dépendante $Y$', points: ["Celle qu'on veut prédire ou expliquer", "Sur l'axe vertical", 'Exemple : la consommation'] },
          ] } },
        { titre: "L'équation de régression : la droite la mieux ajustée",
          texte: r`<p class="idee">On ne connaît pas les vrais $\beta_0$ et $\beta_1$. On les estime à partir des données.</p>
            <div class="regle">$$\hat Y_i = b_0 + b_1 X_i$$ $\hat Y_i$ (« Y chapeau ») : valeur estimée ou prédite. $b_0$ et $b_1$ : estimations de l'ordonnée à l'origine et de la pente.</div>
            <p>Comment choisit-on $b_0$ et $b_1$ ? En rendant la droite aussi proche que possible des points : on minimise la somme des carrés des distances entre les valeurs observées $Y_i$ et les valeurs prédites $\hat Y_i$.</p>
            $$\min_{b_0,\,b_1} \sum_{i=1}^{N} \big(Y_i - (b_0 + b_1 X_i)\big)^2$$
            <p class="note">Essaie : règle $b_0$ et $b_1$ pour rendre la somme des carrés la plus petite possible. Excel le fait pour toi avec DROITEREG (LINEST). Les cinq points sont inventés.</p>`,
          visuel: visRegression },
        { titre: 'Interpréter les deux coefficients',
          texte: r`<div class="regle">$b_1$ est le changement estimé de la valeur moyenne de $Y$ quand $X$ augmente d'une unité. $b_0$ est la valeur moyenne estimée de $Y$ quand $X$ vaut zéro.</div>
            <p>Exemple du TD : on régresse la consommation américaine $C$ sur le revenu disponible $Y - T$. Excel donne :</p>
            $$C = -176 + 0{,}91\,(Y - T)$$
            <ul><li>$b_1 = 0{,}91$ : quand le revenu disponible augmente de 1 dollar, la consommation augmente en moyenne de 0,91 dollar. C'est une estimation de la <b>propension marginale à consommer</b> (PMC), la pente $c_1$ de la fonction de consommation keynésienne.</li>
            <li>$b_0 = -176$ : la consommation estimée pour un revenu disponible nul.</li></ul>
            <div class="piege"><b>Piège.</b> Une régression sert à prévoir à l'intérieur de la plage des $X$ observés : c'est le champ pertinent pour l'<b>interpolation</b>. Aucun revenu proche de zéro n'a été observé, donc $-176$ ne se lit pas comme une vraie consommation : une consommation ne peut pas être négative.</div>
            <p class="note">Autre droite de régression du cours : la loi d'Okun (unité 13). Son coefficient est une pente $b_1$ : le manuel donne $-0{,}37$ pour les États-Unis, soit 0,37 point de chômage en plus quand la croissance baisse de 1 %.</p>
            <p><b>Le graphique.</b> Les données du fichier, une année par point de 1959 à 2025 : le revenu disponible en abscisse, la consommation en ordonnée (milliards de dollars de 2017). Les points montent presque en ligne droite. Recalculée sur le fichier, qui va jusqu'en 2026, la droite donne $-165 + 0{,}91\,(Y - T)$ ; la diapositive, calculée sur des données qui s'arrêtent vers 2024, donne $-176 + 0{,}91\,(Y - T)$. La pente est la même. Au partiel, retiens l'équation de la diapositive : $C = -176 + 0{,}91\,(Y - T)$. Pente : quand le revenu disponible augmente de 10 000, la consommation augmente d'environ 9 100.</p>`,
          visuel: visConsoUS },
        { titre: 'Le coefficient de détermination',
          texte: r`<p class="idee">La droite colle-t-elle bien aux points ? On découpe la variation de $Y$ en deux parts : ce que la droite explique, et ce qui reste.</p>
            <div class="regle">$$SST = SSR + SSE \qquad r^2 = \dfrac{SSR}{SST}$$ Le <b>coefficient de détermination</b> $r^2$ indique quelle part de la variation de $Y$ est expliquée par la droite de régression, c'est-à-dire par la variable indépendante.</div>
            <ul><li>$r^2$ est compris entre 0 et 1. Proche de 1 : les points sont presque sur la droite.</li><li>Exemple : $SST = 100$ et $SSR = 80$ donnent $r^2 = 0{,}8$. La droite explique 80 % de la variation de $Y$.</li><li>Dans une régression simple, $r^2$ est le carré du coefficient de corrélation. Démocratie et heures travaillées : $\rho = -0{,}78$ et $r^2 = 0{,}61$.</li></ul>
            <p class="note">Dans Excel, DROITEREG (LINEST) renvoie un tableau de résultats. Ceux à regarder : $b_1$, $b_0$, $R^2$, $SSR$ et $SSE$.</p>`,
          visuel: { type: 'schema', forme: 'colonnes', items: [
            { nom: 'SST : variation totale', points: [r`$SST = \sum (Y_i - \bar Y)^2$`, 'Somme totale des carrés', r`Écarts entre les valeurs observées et la moyenne $\bar Y$`] },
            { nom: 'SSR : part expliquée', points: [r`$SSR = \sum (\hat Y_i - \bar Y)^2$`, 'Somme des carrés de la régression', 'Écarts entre les valeurs prédites et la moyenne'] },
            { nom: 'SSE : part non expliquée', points: [r`$SSE = \sum (Y_i - \hat Y_i)^2$`, 'Somme des carrés des erreurs', 'Écarts entre les valeurs observées et les valeurs prédites'] },
          ] } },
        { titre: 'Les résidus et les hypothèses du modèle',
          texte: r`<div class="regle">Le <b>résidu</b> est la différence entre la valeur observée et la valeur prédite : $$e_i = Y_i - \hat Y_i$$</div>
            <p>Avant de se fier à une régression, trois questions :</p>
            <ol><li>La relation entre les variables est-elle approximativement linéaire ?</li><li>Y a-t-il des valeurs aberrantes (« outliers ») ?</li><li>Les résidus paraissent-ils aléatoires au fil du temps ?</li></ol>
            <p>On y répond en traçant les résidus. S'ils forment une bande régulière et sans forme autour de zéro, tout va bien. S'ils dessinent un motif, une hypothèse du modèle est en cause.</p>`,
          visuel: { type: 'schema', forme: 'etapes', titre: 'Les hypothèses du modèle linéaire', items: [
            { nom: 'Linéarité', detail: 'La relation entre X et Y est linéaire. Signe du contraire : les résidus dessinent une courbe, un arc, au lieu d\'une bande plate.' },
            { nom: 'Indépendance des erreurs', detail: 'Les erreurs sont statistiquement indépendantes. Hypothèse particulièrement importante quand les données sont collectées au fil du temps. Signe du contraire : les résidus ont un comportement cyclique, ils montent ou ondulent.' },
            { nom: 'Normalité des erreurs', detail: 'Pour toute valeur de X, les erreurs suivent une distribution en forme de cloche. En gris sur la diapositive : moins centrale pour ce cours.' },
            { nom: 'Égalité de variance (homoscédasticité)', detail: 'Les erreurs ont une variance constante. Signe du contraire : les résidus s\'écartent de plus en plus quand X augmente, en entonnoir. En gris sur la diapositive : moins centrale pour ce cours.' },
          ] } },
        { titre: 'Application : un r² élevé ne suffit pas',
          texte: r`<p>Retour à la consommation américaine. La régression donne $r^2 = 0{,}994$ : la droite explique plus de 99 % de la variation de la consommation. Régression parfaite ?</p>
            <div class="regle">Un $r^2$ élevé n'est pas synonyme d'une bonne régression.</div>
            <ul><li>Tracés dans l'ordre du temps, les résidus montrent un <b>schéma cyclique</b> (jusqu'au COVID) : ils restent longtemps du même côté de zéro au lieu de se répartir au hasard. L'hypothèse d'<b>indépendance</b> est remise en question.</li>
            <li>Les économistes préfèrent régresser la consommation actuelle sur le revenu disponible de la période précédente : $C_{t+1} = \beta_0 + \beta_1 (Y - T)_t + \varepsilon_{t+1}$.</li>
            <li>Même alors, il est préférable de disposer d'une variation indépendante du revenu pour estimer la PMC. C'est le problème de causalité inverse que tu retrouves avec l'estimation du multiplicateur (unité 14).</li></ul>
            <p><b>Le graphique des résidus</b>, recalculé trimestre par trimestre sur le fichier ($e = C - \hat C$) : de 1959 au milieu des années 1960 ils sont positifs, de la fin des années 1960 au début des années 1990 presque tous négatifs, puis positifs jusque vers 2011. Des vagues longues, pas un nuage au hasard autour de zéro. En 2020, la consommation s'effondre alors que le revenu disponible monte, soutenu par les aides publiques : le résidu plonge vers $-3\,000$.</p>`,
          visuel: visResidus },
        { titre: 'À toi',
          question: { enonce: r`La régression des heures travaillées par an $H$ sur le nombre d'années de démocratie $A$ donne $\hat H = 2\,163 - 6{,}9\,A$. Un pays compte 100 années de démocratie et on y travaille 1 600 heures par an. Que vaut son résidu ?`,
            choix: [r`$+127$ : on y travaille plus que ne le prédit la droite`, r`$-127$ : on y travaille moins que ne le prédit la droite`, r`$-563$ : on y travaille moins que ne le prédit la droite`], bonne: 0,
            pourquoi: [r`Prévision : $2\,163 - 6{,}9 \times 100 = 2\,163 - 690 = 1\,473$ heures. Résidu : $1\,600 - 1\,473 = +127$. Positif : le point est au-dessus de la droite.`,
              r`Tu as calculé prédit moins observé. Le résidu est $e = Y - \hat Y$, observé moins prédit : $1\,600 - 1\,473 = +127$.`,
              r`Tu as comparé 1 600 à l'ordonnée à l'origine (2 163) en oubliant l'effet des 100 années de démocratie, $-6{,}9 \times 100 = -690$.`],
            correction: [[r`Valeur prédite.`, r`\hat H = 2\,163 - 6{,}9 \times 100 = 1\,473`], [r`Résidu : observé moins prédit.`, r`e = 1\,600 - 1\,473 = 127`]] } },
      ],
      formules: [
        { tex: r`Y_i = \beta_0 + \beta_1 X_i + \varepsilon_i`, quand: "Modèle de régression linéaire simple : une composante linéaire plus un terme d'erreur aléatoire.", mots: 'régression modèle beta erreur variable dépendante indépendante' },
        { tex: r`\hat Y_i = b_0 + b_1 X_i`, quand: 'Équation de régression : $b_0$ valeur moyenne estimée de $Y$ quand $X = 0$, $b_1$ changement estimé de $Y$ quand $X$ augmente de 1.', mots: 'équation régression droite pente ordonnée prédite moindres carrés' },
        { tex: r`r^2 = \dfrac{SSR}{SST}`, quand: 'Coefficient de détermination : la part de la variation de $Y$ expliquée par la régression. Entre 0 et 1.', mots: 'r2 coefficient de détermination SSR SST' },
        { tex: r`SST = SSR + SSE`, quand: 'Variation totale = part expliquée par la régression + part non expliquée (erreurs).', mots: 'somme des carrés SST SSR SSE' },
        { tex: r`e_i = Y_i - \hat Y_i`, quand: 'Résidu : valeur observée moins valeur prédite. On trace les résidus pour vérifier les hypothèses.', mots: 'résidu erreur observée prédite' },
        { titre: 'Hypothèses du modèle linéaire', quand: 'Linéarité, indépendance des erreurs, normalité des erreurs, égalité de variance (homoscédasticité).', mots: 'hypothèses linéarité indépendance normalité homoscédasticité' },
      ],
      cartes: [
        { recto: r`Dans une régression, qu'est-ce que la variable dépendante ?`, verso: r`Celle qu'on souhaite prédire ou expliquer ($Y$). La variable indépendante ($X$) sert à la prédire.` },
        { recto: r`Comment interpréter $b_1$ dans $\hat Y = b_0 + b_1 X$ ?`, verso: r`Le changement estimé de la valeur moyenne de $Y$ quand $X$ augmente d'une unité.` },
        { recto: r`Comment interpréter $b_0$ ?`, verso: r`La valeur moyenne estimée de $Y$ quand $X$ vaut zéro.` },
        { recto: r`Que mesure $r^2$ ?`, verso: r`La part de la variation de $Y$ expliquée par la droite de régression : $r^2 = \dfrac{SSR}{SST}$.` },
        { recto: r`Qu'est-ce qu'un résidu ?`, verso: r`$e_i = Y_i - \hat Y_i$ : la valeur observée moins la valeur prédite.` },
        { recto: r`Un $r^2$ élevé garantit-il une bonne régression ?`, verso: r`Non. Il faut vérifier les hypothèses avec les résidus (linéarité, indépendance).` },
      ],
    },
  ],
  questions: [
    /* ---------- Fonctions affines ---------- */
    { id: 'af1', notion: 'affine', enonce: r`Une fonction affine vérifie $f(0) = 4$ et $f(2) = 10$. Que vaut $f(5)$ ?`, choix: ['$19$', '$25$', '$15$'], bonne: 0,
      pourquoi: [r`Pente : $\dfrac{10 - 4}{2 - 0} = 3$ ; ordonnée à l'origine : $f(0) = 4$. Donc $f(5) = 3 \times 5 + 4 = 19$.`,
        r`Tu as raisonné comme si $f$ était proportionnelle ($10 / 2 \times 5$). Une fonction affine ne l'est que si $b = 0$ ; ici $f(0) = 4$.`,
        r`Tu as bien trouvé la pente, 3, mais oublié l'ordonnée à l'origine : $3 \times 5 = 15$, plus $b = 4$.`],
      correction: [[r`La pente.`, r`a = \dfrac{10 - 4}{2 - 0} = 3`], [r`L'ordonnée à l'origine est $f(0)$.`, r`b = 4`], [r`On calcule.`, r`f(5) = 3 \times 5 + 4 = 19`]] },
    { id: 'af2', notion: 'affine', enonce: r`En quel point la droite $y = -2x + 6$ coupe-t-elle l'axe <b>horizontal</b> ?`, choix: ['En $x = 3$', 'En $x = 6$', 'En $x = -3$'], bonne: 0,
      pourquoi: [r`Sur l'axe horizontal, $y = 0$ : $-2x + 6 = 0$, donc $x = 3$.`,
        r`6 est l'ordonnée à l'origine : là où la droite coupe l'axe <b>vertical</b> ($x = 0$).`,
        r`Erreur de signe : $-2x + 6 = 0$ donne $2x = 6$, soit $x = 3$. Vérifie : $-2 \times (-3) + 6 = 12$, pas 0.`],
      correction: [[r`Sur l'axe horizontal, $y = 0$.`, r`-2x + 6 = 0`], [r`On isole $x$.`, r`x = \dfrac{6}{2} = 3`]] },
    { id: 'af3', notion: 'affine', gen: genValeur },
    { id: 'af4', notion: 'affine', gen: genPente },
    { id: 'af5', notion: 'affine', enonce: r`Une droite passe par les points $(2\,;\,9)$ et $(6\,;\,1)$. Quelle est son équation ?`, choix: ['$y = -2x + 13$', '$y = -2x + 9$', '$y = -0{,}5x + 10$'], bonne: 0,
      pourquoi: [r`Pente : $\dfrac{1 - 9}{6 - 2} = -2$. Puis $9 = -2 \times 2 + b$, donc $b = 13$. Vérification : $-2 \times 6 + 13 = 1$.`,
        r`La pente est juste, mais 9 est la valeur de $y$ en $x = 2$, pas en $x = 0$. Il faut reculer de 2 unités : $b = 9 + 4 = 13$.`,
        r`Tu as inversé le rapport ($\Delta x / \Delta y = 4 / (-8)$). La pente est $\Delta y / \Delta x = -8 / 4 = -2$.`],
      correction: [[r`La pente.`, r`a = \dfrac{1 - 9}{6 - 2} = -2`], [r`Le point $(2 ; 9)$ donne $b$.`, r`9 = -2 \times 2 + b \;\Rightarrow\; b = 13`]] },
    { id: 'af6', notion: 'affine', enonce: r`Avec $C = 0{,}8\,Y + 500$, un ménage a un revenu $Y = 5\,000$. Quelle part de son revenu consomme-t-il ?`,
      choix: ['90 %', '80 %', '70 %'], bonne: 0,
      pourquoi: [r`$C = 0{,}8 \times 5\,000 + 500 = 4\,500$, et $4\,500 / 5\,000 = 0{,}9$. La part consommée dépasse la PMC à cause de la consommation autonome.`,
        r`0,8 est la propension <b>marginale</b> : la part consommée d'un euro <b>supplémentaire</b>. La part de tout le revenu inclut aussi $c_0 = 500$.`,
        r`Tu as retranché la consommation autonome au lieu de l'ajouter : $0{,}8 - 500/5\,000 = 0{,}7$. Elle s'ajoute : $C = 4\,000 + 500$.`],
      correction: [[r`On calcule la consommation.`, r`C = 0{,}8 \times 5\,000 + 500 = 4\,500`], [r`On la rapporte au revenu.`, r`\dfrac{4\,500}{5\,000} = 0{,}9 = 90\,\%`]] },
    { id: 'af7', notion: 'affine', enonce: r`La propension marginale à consommer passe de $0{,}8$ à $0{,}6$ ; la consommation autonome ne change pas. Sur le graphique de $C = c_0 + c_1 Y$ :`,
      choix: [r`la droite pivote autour de son ordonnée à l'origine et devient moins pentue`, r`la droite se déplace vers le bas, parallèlement à elle-même`, r`la droite devient moins pentue et coupe l'axe vertical plus bas`], bonne: 0,
      pourquoi: [r`$c_1$ est la pente : elle baisse. $c_0$, le point de départ sur l'axe vertical, ne bouge pas. La consommation baisse d'autant plus que le revenu est élevé.`,
        r`Un déplacement parallèle correspond à un changement de $c_0$, pas de $c_1$ : la consommation baisserait du même montant à tous les revenus.`,
        r`L'ordonnée à l'origine est $c_0$, qui ne change pas : la droite part toujours du même point sur l'axe vertical.`] },
    { id: 'af8', notion: 'affine', enonce: r`Avec $C = 0{,}6\,Y + 12\,000$, pour quel revenu $Y$ les ménages consomment-ils exactement leur revenu (épargne nulle) ?`, choix: [r`$30\,000$`, r`$20\,000$`, r`$7\,500$`], bonne: 0,
      pourquoi: [r`On cherche $C = Y$ : $Y = 0{,}6\,Y + 12\,000$, donc $0{,}4\,Y = 12\,000$ et $Y = 30\,000$. Vérification : $0{,}6 \times 30\,000 + 12\,000 = 30\,000$.`,
        r`Tu as divisé 12 000 par la pente 0,6. Il faut diviser par $1 - 0{,}6 = 0{,}4$ : à ce revenu, $C = 24\,000 \ne 20\,000$.`,
        r`Erreur de signe : en passant $0{,}6\,Y$ de l'autre côté, on obtient $Y - 0{,}6\,Y = 0{,}4\,Y$, pas $1{,}6\,Y$.`],
      correction: [[r`Épargne nulle : la consommation égale le revenu.`, r`Y = 0{,}6\,Y + 12\,000`], [r`On regroupe les $Y$.`, r`0{,}4\,Y = 12\,000`], [r`On divise.`, r`Y = 30\,000`]] },
    { id: 'af9', notion: 'affine', enonce: r`Quand le revenu d'un pays passe de 1 000 à 1 500, sa consommation passe de 900 à 1 300. Que vaut la propension marginale à consommer, et est-elle plausible ?`,
      choix: [r`$0{,}8$ : plausible, elle est entre 0 et 1`, r`Environ $0{,}87$ : plausible, elle est entre 0 et 1`, r`$1{,}25$ : peu plausible, elle dépasse 1`], bonne: 0,
      pourquoi: [r`PMC $= \dfrac{\Delta C}{\Delta Y} = \dfrac{400}{500} = 0{,}8$ : sur un euro de revenu en plus, 80 centimes sont consommés.`,
        r`$1\,300 / 1\,500 \approx 0{,}87$ est la part de tout le revenu consommée. La PMC ne porte que sur le revenu <b>supplémentaire</b> : $400 / 500$.`,
        r`Tu as inversé le rapport ($\Delta Y / \Delta C = 500 / 400$). La pente est $\Delta C / \Delta Y$.`],
      correction: [[r`Variations.`, r`\Delta C = 400, \quad \Delta Y = 500`], [r`La PMC est la pente.`, r`c_1 = \dfrac{400}{500} = 0{,}8`]] },
    { id: 'af10', notion: 'affine', enonce: r`Deux ménages ont pour fonctions de consommation $C_A = 0{,}5\,Y + 400$ et $C_B = 0{,}7\,Y + 100$. Pour quel revenu consomment-ils autant, et qui consomme le plus au-delà ?`,
      choix: [r`1 500 ; au-delà, B consomme plus que A`, r`1 500 ; au-delà, A consomme plus que B`, r`2 500 ; au-delà, B consomme plus que A`], bonne: 0,
      pourquoi: [r`$0{,}5\,Y + 400 = 0{,}7\,Y + 100$ donne $0{,}2\,Y = 300$, $Y = 1\,500$. Au-delà, la droite de B, plus pentue, passe au-dessus.`,
        r`A part plus haut (400 contre 100) mais monte moins vite : c'est vrai <b>avant</b> 1 500. Au-delà, la pente plus forte de B l'emporte.`,
        r`Tu as additionné les ordonnées à l'origine ($400 + 100$). Il faut leur différence : $400 - 100 = 300$, divisée par $0{,}2$.`],
      correction: [[r`On égalise les deux consommations.`, r`0{,}5\,Y + 400 = 0{,}7\,Y + 100`], [r`On regroupe.`, r`0{,}2\,Y = 300 \;\Rightarrow\; Y = 1\,500`]] },
    { id: 'af13', notion: 'affine', enonce: r`Quelle est l'équation de la droite tracée ?`, visuel: lireDroite(2, 1, [[0, 1], [2, 5]]),
      choix: [r`$y = 2x + 1$`, r`$y = x + 2$`, r`$y = 0{,}5x + 1$`], bonne: 0,
      pourquoi: [r`En $x = 0$ la droite passe par $y = 1$, donc $b = 1$. Entre les deux points, $y$ gagne 4 quand $x$ gagne 2 : $a = 4 / 2 = 2$.`,
        r`Tu as échangé les deux rôles : 2 est la pente et 1 l'ordonnée à l'origine. Avec $y = x + 2$, la droite couperait l'axe vertical en 2.`,
        r`L'ordonnée à l'origine est juste, mais la pente est inversée : c'est $\Delta y / \Delta x = 4 / 2$, pas $2 / 4$.`],
      correction: [[r`On lit l'ordonnée à l'origine au point où $x = 0$.`, r`b = 1`], [r`On calcule la pente entre $(0 ; 1)$ et $(2 ; 5)$.`, r`a = \dfrac{5 - 1}{2 - 0} = \dfrac{4}{2} = 2`], [r`On assemble.`, r`y = 2x + 1`]] },
    { id: 'af14', notion: 'affine', enonce: r`Quelle est la pente de la droite tracée ?`, visuel: lireDroite(-.5, 4, [[0, 4], [4, 2]]),
      choix: [r`$-0{,}5$`, r`$-2$`, r`$4$`], bonne: 0,
      pourquoi: [r`Entre les deux points, $y$ perd 2 quand $x$ gagne 4 : $a = \dfrac{-2}{4} = -0{,}5$.`,
        r`Tu as inversé le rapport : $\Delta x / \Delta y$ au lieu de $\Delta y / \Delta x$.`,
        r`4 est l'ordonnée à l'origine, la valeur de $y$ quand $x = 0$. La droite descend : sa pente est négative.`],
      correction: [[r`Variation de $y$ entre $(0 ; 4)$ et $(4 ; 2)$.`, r`\Delta y = 2 - 4 = -2`], [r`Variation de $x$.`, r`\Delta x = 4 - 0 = 4`], [r`La pente.`, r`a = \dfrac{-2}{4} = -0{,}5`]] },
    { id: 'af11', notion: 'affine', ouverte: true, enonce: r`Définissez la pente et l'ordonnée à l'origine d'une fonction affine $f(x) = ax + b$. Comment les lit-on sur un graphique ?`,
      modele: r`Une fonction affine s'écrit $f(x) = ax + b$, où $a$ et $b$ sont des constantes. Son graphe est une droite. La pente $a$, ou coefficient directeur, est le rapport $\Delta y / \Delta x$ : elle indique de combien $y$ varie quand $x$ augmente d'une unité. Si $a$ est positif la droite monte, si $a$ est négatif elle descend. L'ordonnée à l'origine $b$ est la valeur de $y$ quand $x = 0$ : c'est le point où la droite coupe l'axe vertical. Sur un graphique, on lit $b$ sur l'axe vertical et on calcule $a$ en prenant deux points de la droite.`,
      attendu: [r`La pente $a = \Delta y / \Delta x$ : variation de $y$ pour une unité de $x$ en plus.`, r`Le signe de la pente : droite croissante si $a > 0$, décroissante si $a < 0$.`, r`L'ordonnée à l'origine $b$ : valeur de $y$ quand $x = 0$, intersection avec l'axe vertical.`, r`Le graphe est une droite.`] },
    { id: 'af12', notion: 'affine', ouverte: true, enonce: r`La fonction de consommation keynésienne s'écrit $C(Y) = c_1 Y + c_0$. Interprétez $c_0$ et $c_1$, donnez des valeurs raisonnables, puis expliquez comment le graphe change si $c_0$ augmente et si $c_1$ diminue.`,
      modele: r`$C$ est la consommation des ménages et $Y$ leur revenu. $c_0$ est l'ordonnée à l'origine : c'est la consommation autonome, indépendante du revenu courant, et elle est positive. $c_1$ est la pente : c'est la propension marginale à consommer, la hausse de consommation provoquée par une unité de revenu en plus. Elle est comprise entre 0 et 1, par exemple 0,6, car une partie du revenu supplémentaire est épargnée. Si $c_0$ augmente, la droite se déplace vers le haut parallèlement à elle-même. Si $c_1$ diminue, la droite devient moins pentue : la consommation réagit moins au revenu. (La diapositive pose ces questions sans donner de corrigé : les valeurs raisonnables s'appuient sur le manuel, unité 14.)`,
      attendu: [r`$c_0$ : consommation autonome (ordonnée à l'origine), positive.`, r`$c_1$ : propension marginale à consommer (pente), entre 0 et 1.`, r`Hausse de $c_0$ : déplacement parallèle vers le haut.`, r`Baisse de $c_1$ : droite moins pentue.`] },

    /* ---------- Séries temporelles et taux de croissance ---------- */
    { id: 'cr1', notion: 'croissance', gen: genTaux },
    { id: 'cr2', notion: 'croissance', enonce: r`Un PIB passe de 500 à 450. Sa variation absolue et son taux de croissance valent :`, choix: [r`$-50$ et $-10\,\%$`, r`$-50$ et $-11{,}1\,\%$`, r`$50$ et $10\,\%$`], bonne: 0,
      pourquoi: [r`$450 - 500 = -50$, puis $\dfrac{-50}{500} = -0{,}10$, soit $-10\,\%$.`, r`La variation est juste, mais tu as divisé par la valeur d'arrivée (450) au lieu de la valeur de départ (500).`, r`Tu as calculé départ moins arrivée. Le PIB a baissé : la variation et le taux sont négatifs.`],
      correction: [[r`Variation absolue : arrivée moins départ.`, r`\Delta y = 450 - 500 = -50`], [r`On divise par la valeur de départ.`, r`\dfrac{-50}{500} = -0{,}10 = -10\,\%`]] },
    { id: 'cr3', notion: 'croissance', enonce: r`Les ventes d'une entreprise passent de 80 à 100, puis l'année suivante redescendent de 100 à 80. Ses taux de croissance successifs sont :`, choix: ['+25 % puis −20 %', '+25 % puis −25 %', '+20 % puis −20 %'], bonne: 0,
      pourquoi: [r`$20 / 80 = 25\,\%$, puis $-20 / 100 = -20\,\%$. La même variation absolue (20) pèse moins quand on part d'un niveau plus haut.`,
        r`Tu as divisé la baisse par 80, le niveau d'arrivée. On divise par la valeur de départ de la période : 100.`,
        r`Tu as divisé la hausse par 100, le niveau d'arrivée. Pour la première année, la valeur de départ est 80.`],
      correction: [[r`Première année.`, r`\dfrac{100 - 80}{80} = 0{,}25`], [r`Seconde année.`, r`\dfrac{80 - 100}{100} = -0{,}2`]] },
    { id: 'cr4', notion: 'croissance', enonce: r`Le taux de croissance du PIB d'un pays passe de 3 % une année à 1 % l'année suivante. Le PIB :`,
      choix: ["continue d'augmenter, mais moins vite", 'diminue de 2 %', 'reste constant'], bonne: 0,
      pourquoi: [r`Un taux de 1 % est positif : le PIB augmente encore. C'est le <b>taux</b> qui a baissé, pas le niveau.`, r`Tu as confondu le niveau et le taux de croissance. Le PIB ne baisserait que si le taux devenait négatif.`, r`Le PIB serait constant avec un taux de croissance de 0 %. Ici il vaut 1 %.`] },
    { id: 'cr5', notion: 'croissance', enonce: r`Le PIB par tête du pays A passe de 2 000 à 2 300 dollars ; celui du pays B de 40 000 à 44 000 dollars. Que peut-on dire ?`,
      choix: [r`A croît plus vite (15 % contre 10 %), même si B gagne bien plus de dollars`, r`B croît plus vite : il gagne 4 000 dollars contre 300`, r`A croît plus vite : 15 % contre environ 9 % pour B`], bonne: 0,
      pourquoi: [r`A : $300 / 2\,000 = 15\,\%$. B : $4\,000 / 40\,000 = 10\,\%$. La variation absolue de B est plus grande, mais son taux de croissance est plus faible.`,
        r`Tu compares des variations absolues. Un rythme de croissance se compare avec des taux, rapportés à la valeur de départ.`,
        r`La conclusion est juste, mais le taux de B est faux : tu as divisé par la valeur d'arrivée ($4\,000 / 44\,000$). On divise par 40 000 : 10 %.`] },
    { id: 'cr6', notion: 'croissance', enonce: r`Le taux de croissance d'une variable passe de $-2\,\%$ une année à $-1\,\%$ l'année suivante. La variable :`,
      choix: ['continue de baisser, mais moins vite', 'augmente, puisque son taux de croissance augmente', 'baisse de plus en plus vite'], bonne: 0,
      pourquoi: [r`Un taux négatif veut dire que la variable baisse. Passer de −2 % à −1 %, c'est baisser moins fort, mais baisser encore.`,
        r`C'est le <b>taux</b> qui augmente, pas la variable. Tant qu'il reste négatif, la variable diminue.`,
        r`La baisse ralentit : −1 % est une baisse plus faible que −2 %.`] },
    { id: 'cr7', notion: 'croissance', enonce: r`Le PIB d'un pays augmente de 1 % chaque trimestre pendant un an. Sur l'année, il augmente de :`,
      choix: [r`un peu plus de 4 %, car chaque hausse s'applique à un niveau plus élevé`, r`exactement 4 %, la somme des quatre hausses`, r`1 %, puisque le taux est le même chaque trimestre`], bonne: 0,
      pourquoi: [r`Les hausses se composent : $1{,}01^4 \approx 1{,}0406$, soit environ 4,06 %. Chaque trimestre, le 1 % porte sur un PIB déjà plus élevé.`,
        r`Additionner les taux oublie que le deuxième 1 % s'applique à un PIB qui a déjà augmenté. L'écart est faible ici, mais il existe.`,
        r`1 % est le taux d'un trimestre. Sur quatre trimestres, le PIB augmente quatre fois de suite.`],
      correction: [[r`On multiplie les coefficients des quatre trimestres.`, r`1{,}01^4 \approx 1{,}0406`], [r`Soit un taux annuel d'environ.`, r`4{,}06\,\%`]] },
    { id: 'cr8', notion: 'croissance', enonce: r`Le taux de chômage d'un pays passe de 8 % à 10 %. Quelle phrase est exacte ?`,
      choix: [r`Il augmente de 2 points de pourcentage, soit une hausse de 25 %`, r`Il augmente de 2 %`, r`Il augmente de 2 points de pourcentage, soit une hausse de 20 %`], bonne: 0,
      pourquoi: [r`La variation absolue d'un taux se compte en points : $10 - 8 = 2$ points. Son taux de croissance est $2 / 8 = 25\,\%$.`,
        r`« 2 % » confond la variation absolue (2 points) avec un taux de croissance. Un taux de 8 % qui augmenterait de 2 % passerait à 8,16 %.`,
        r`Tu as divisé par la valeur d'arrivée (10). On divise par la valeur de départ : $2 / 8 = 25\,\%$.`],
      correction: [[r`Variation absolue, en points.`, r`10 - 8 = 2`], [r`Taux de croissance.`, r`\dfrac{2}{8} = 0{,}25 = 25\,\%`]] },
    { id: 'cr9', notion: 'croissance', ouverte: true, enonce: r`Quelle différence entre la variation absolue et le taux de croissance d'une variable ? Illustrez avec un PIB par tête qui passe de 200 à 210.`,
      modele: r`La variation absolue est la différence entre la valeur d'arrivée et la valeur de départ : $\Delta y = y_{t'} - y_t$. Elle s'exprime dans l'unité de la variable. Le taux de croissance rapporte cette variation à la valeur initiale : $\Delta y / y_t$. Il n'a pas d'unité et s'écrit en pourcentage. Ici la variation absolue est $210 - 200 = 10$ et le taux de croissance est $10 / 200 = 5\,\%$. Le taux permet de comparer des variables qui n'ont pas le même niveau de départ.`,
      attendu: [r`Variation absolue : $y_{t'} - y_t$, dans l'unité de la variable.`, r`Taux de croissance : la variation divisée par la valeur <b>initiale</b>, en pourcentage.`, r`Le calcul : variation de 10, taux de 5 %.`, r`L'intérêt du taux : comparer malgré des niveaux de départ différents.`] },
    { id: 'cr10', notion: 'croissance', ouverte: true, enonce: r`Que signifie un taux de croissance négatif ? Le PIB baisse-t-il quand son taux de croissance passe de 3 % à 1 % ?`,
      modele: r`Un taux de croissance négatif signifie que la variable a diminué entre les deux dates : sa variation absolue est négative elle aussi. Quand le taux de croissance du PIB passe de 3 % à 1 %, le PIB ne baisse pas. Le taux reste positif, donc le PIB augmente encore, mais moins vite. Il ne faut pas confondre le niveau de la variable et son taux de croissance : le niveau ne baisse que lorsque le taux devient négatif.`,
      attendu: [r`Taux négatif : la variable a baissé (variation absolue négative).`, r`De 3 % à 1 % : le taux baisse mais reste positif.`, r`Le PIB continue donc d'augmenter, moins vite.`, r`La distinction entre niveau et taux de croissance.`] },

    /* ---------- Croissance exponentielle et échelle de rapport ---------- */
    { id: 'ec1', notion: 'echelles', enonce: r`Laquelle de ces suites de graduations est celle d'une échelle de rapport ?`, choix: ['250, 500, 1 000, 2 000', '250, 500, 750, 1 000', '0, 1 000, 2 000, 3 000'], bonne: 0,
      pourquoi: [r`Chaque graduation est le double de la précédente : une même distance représente un même rapport.`, r`On ajoute 250 à chaque fois : même différence, donc échelle linéaire.`, r`On ajoute 1 000 à chaque fois : c'est une échelle linéaire.`] },
    { id: 'ec2', notion: 'echelles', enonce: r`Une variable croît de 5 % par an. Sur un graphique à échelle linéaire, elle dessine :`, choix: ['une courbe qui monte de plus en plus vite', 'une droite croissante', 'une droite horizontale'], bonne: 0,
      pourquoi: [r`5 % d'un nombre de plus en plus grand donne des hausses de plus en plus grandes : la courbe se redresse.`, r`Une droite sur une échelle linéaire correspond à une hausse du même <b>montant</b> chaque année, pas du même pourcentage.`, r`Une droite horizontale correspond à une variable constante, avec un taux de croissance nul.`] },
    { id: 'ec3', notion: 'echelles', enonce: r`Sur un graphique à échelle de rapport, les PIB par tête de deux pays dessinent deux droites. Celle du pays A est plus pentue. On en déduit que :`,
      choix: ['A a un taux de croissance plus élevé que B', 'A a un PIB par tête plus élevé que B', 'A gagne chaque année le même nombre de dollars que B'], bonne: 0,
      pourquoi: [r`Sur une échelle de rapport, la pente d'une droite traduit le taux de croissance : plus pentue veut dire plus rapide.`, r`Le niveau se lit à la hauteur de la courbe, pas à sa pente. Un pays pauvre peut croître plus vite qu'un pays riche.`, r`La pente sur une échelle de rapport renseigne sur des pourcentages, pas sur des montants.`] },
    { id: 'ec4', notion: 'echelles', enonce: r`Sur une échelle de rapport, la distance verticale entre 500 et 1 000 est :`,
      choix: ["la même qu'entre 2 000 et 4 000", "la même qu'entre 1 000 et 1 500", "deux fois plus petite qu'entre 1 000 et 2 000"], bonne: 0,
      pourquoi: [r`Dans les deux cas la valeur double. Même rapport, même distance.`, r`De 500 à 1 000 comme de 1 000 à 1 500, on ajoute 500 : c'est la même différence, donc la même distance sur une échelle <b>linéaire</b>.`, r`De 1 000 à 2 000 la valeur double aussi : la distance est identique, pas deux fois plus grande.`] },
    { id: 'ec5', notion: 'echelles', enonce: r`Sur une échelle linéaire, une droite croissante signifie que la variable :`, choix: ['augmente du même montant à chaque période', 'augmente du même pourcentage à chaque période', 'double à chaque période'], bonne: 0,
      pourquoi: [r`Sur une échelle linéaire, une même hauteur correspond à une même différence : la droite traduit des hausses égales en valeur.`, r`Un même pourcentage donnerait une courbe qui se redresse sur une échelle linéaire, et une droite sur une échelle de rapport.`, r`Un doublement à chaque période est un taux constant de 100 % : sur une échelle linéaire, cela donne une courbe très raide, pas une droite.`] },
    { id: 'ec6', notion: 'echelles', enonce: r`Sur une échelle de rapport graduée 250, 500, 1 000, 2 000…, le PIB par tête d'un pays monte de trois graduations en 60 ans. Il a été multiplié par :`, choix: ['$8$', '$3$', '$6$'], bonne: 0,
      pourquoi: [r`Chaque graduation est un doublement : $2 \times 2 \times 2 = 8$. Par exemple, de 500 à 4 000 dollars.`,
        r`Tu as compté les graduations comme des unités. Chaque graduation est un doublement : trois graduations font $\times 8$.`,
        r`Tu as multiplié 2 par 3. Trois doublements successifs se composent : $2^3 = 8$.`],
      correction: [[r`Une graduation = un doublement.`, r`\times 2`], [r`Trois graduations.`, r`2^3 = 8`]] },
    { id: 'ec7', notion: 'echelles', enonce: r`Une série croît à taux constant. Si l'on trace son logarithme en fonction du temps, on obtient :`, choix: ['une droite croissante', 'une courbe qui monte de plus en plus vite', 'une droite horizontale'], bonne: 0,
      pourquoi: [r`$\ln y(t) = \ln(A) + \alpha t$ est une fonction affine du temps : une droite de pente $\alpha$.`, r`C'est la forme de la série elle-même sur une échelle linéaire. Le logarithme la redresse en droite.`, r`La droite serait horizontale si le taux de croissance était nul.`] },
    { id: 'ec8', notion: 'echelles', enonce: r`En 20 ans, le PIB par tête du pays A passe de 1 000 à 2 000 dollars, celui du pays B de 10 000 à 15 000 dollars. Sur une échelle de rapport, quelle droite est la plus pentue sur ces 20 ans ?`,
      choix: [r`Celle de A : il a doublé, B n'a été multiplié que par 1,5`, r`Celle de B : il a gagné 5 000 dollars, contre 1 000 pour A`, r`Celle de B : son PIB par tête est le plus élevé`], bonne: 0,
      pourquoi: [r`Sur une échelle de rapport, la pente mesure le taux de croissance : A (+100 %) croît plus vite que B (+50 %).`,
        r`C'est ce que montrerait une échelle <b>linéaire</b>, où la pente mesure la variation absolue.`,
        r`Le niveau se lit à la <b>hauteur</b> de la courbe, pas à sa pente. B est plus haut, mais monte moins vite.`] },
    { id: 'ec9', notion: 'echelles', ouverte: true, enonce: r`Quelle différence entre une échelle linéaire et une échelle de rapport ? Dans quel cas utilise-t-on la seconde ?`,
      modele: r`Sur une échelle linéaire, une même distance sur l'axe représente une même différence : les graduations sont par exemple 5 000, 10 000, 15 000. Sur une échelle de rapport, aussi appelée échelle logarithmique, une même distance représente un même rapport : les graduations doublent, par exemple 250, 500, 1 000, 2 000. On utilise l'échelle de rapport pour comparer des taux de croissance et pour représenter des données qui augmentent rapidement, comme le PIB par tête sur plusieurs siècles. Une série qui croît à taux constant y apparaît comme une droite, et une droite plus pentue indique un taux de croissance plus élevé.`,
      attendu: [r`Échelle linéaire : même distance = même différence ; elle sert à comparer des niveaux.`, r`Échelle de rapport : même distance = même rapport (les graduations doublent).`, r`Usage : comparer des taux de croissance, données qui augmentent rapidement.`, r`Une droite sur une échelle de rapport = taux de croissance constant.`] },
    { id: 'ec10', notion: 'echelles', ouverte: true, enonce: r`Le PIB par tête d'un pays double tous les cent ans. Quelle forme prend sa courbe avec une échelle linéaire, puis avec une échelle de rapport ? Expliquez.`,
      modele: r`Doubler tous les cent ans, c'est croître à un taux constant. Avec une échelle linéaire, la courbe monte de plus en plus vite : elle est convexe, car le PIB augmente d'un montant de plus en plus grand en valeur absolue. Avec une échelle de rapport, la courbe est une droite croissante : chaque doublement occupe la même hauteur sur l'axe, donc un taux de croissance constant donne une pente constante.`,
      attendu: [r`Doubler à intervalles réguliers = taux de croissance constant.`, r`Échelle linéaire : courbe qui se redresse (convexe), hausses de plus en plus grandes en valeur.`, r`Échelle de rapport : droite croissante.`] },

    /* ---------- PIB nominal, PIB réel et déflateur ---------- */
    { id: 'pr1', notion: 'pibreel', gen: genDeflateur },
    { id: 'pr2', notion: 'pibreel', enonce: r`Le PIB réel d'une année se calcule avec :`,
      choix: ["les quantités de l'année et les prix de l'année de base", "les quantités de l'année de base et les prix de l'année", "les quantités et les prix de l'année"], bonne: 0,
      pourquoi: [r`On bloque les prix à ceux de l'année de base pour ne mesurer que l'évolution des quantités.`, r`C'est l'inverse : ce sont les prix qu'on fige, pas les quantités.`, r`Quantités et prix de la même année donnent le PIB <b>nominal</b>.`] },
    { id: 'pr3', notion: 'pibreel', enonce: r`Que signifie un déflateur du PIB de 120 ?`,
      choix: ["Les prix sont 20 % plus élevés que l'année de base", 'Le PIB réel a augmenté de 20 %', 'Les prix ont augmenté de 120 %'], bonne: 0,
      pourquoi: [r`Le déflateur vaut 100 l'année de base. 120 signifie que le niveau des prix est supérieur de 20 %.`, r`Le déflateur mesure le niveau des prix, pas les quantités produites.`, r`Le déflateur est un indice qui part de 100, pas de 0. La hausse est de $120 - 100 = 20\,\%$.`] },
    { id: 'pr4', notion: 'pibreel', enonce: r`En 2020, le déflateur du PIB d'un pays vaut 125 (base 2015) et son PIB réel 800 milliards. Que vaut son PIB nominal ?`, choix: [r`$1\,000$ milliards`, '$640$ milliards', '$925$ milliards'], bonne: 0,
      pourquoi: [r`Déflateur $= 100 \times \dfrac{\text{nominal}}{\text{réel}}$, donc nominal $= 800 \times 1{,}25 = 1\,000$ milliards : les prix sont 25 % plus hauts qu'en 2015.`,
        r`Tu as divisé par 1,25 au lieu de multiplier. Avec des prix plus élevés que l'année de base, le PIB nominal dépasse le PIB réel.`,
        r`Tu as ajouté 125 au PIB réel. Le déflateur est un indice : il s'applique en multipliant, pas en additionnant.`],
      correction: [[r`On isole le PIB nominal dans la formule du déflateur.`, r`\text{nominal} = \text{réel} \times \dfrac{\text{déflateur}}{100}`], [r`On remplace.`, r`800 \times 1{,}25 = 1\,000`]] },
    { id: 'pr5', notion: 'pibreel', enonce: r`Une économie ne produit que du pain. Année 1 : 100 pains à 2 euros. Année 2 : 110 pains à 3 euros. L'année de base est l'année 1. Que vaut le PIB réel de l'année 2 ?`, choix: ['220', '330', '300'], bonne: 0,
      pourquoi: [r`Quantités de l'année 2 aux prix de l'année 1 : $110 \times 2 = 220$.`, r`$110 \times 3 = 330$ est le PIB <b>nominal</b> de l'année 2, calculé avec les prix de l'année 2.`, r`$100 \times 3$ combine les quantités de l'année de base et les prix de l'année 2 : c'est l'inverse de ce qu'il faut faire.`],
      correction: [[r`PIB réel : quantités de l'année, prix de l'année de base.`, r`110 \times 2 = 220`], [r`Pour comparer : le PIB réel de l'année 1 vaut 200. La production a augmenté de 10 %.`, r`\dfrac{220 - 200}{200} = 10\,\%`]] },
    { id: 'pr6', notion: 'pibreel', enonce: r`Même économie : année 1, 100 pains à 2 euros ; année 2, 110 pains à 3 euros ; année de base 1. Que vaut le déflateur du PIB de l'année 2 ?`, choix: ['150', '110', '165'], bonne: 0,
      pourquoi: [r`Nominal : $110 \times 3 = 330$. Réel : $110 \times 2 = 220$. Déflateur : $100 \times \dfrac{330}{220} = 150$. Le prix du pain a bien augmenté de 50 %.`, r`110 traduit la hausse des quantités (de 100 à 110 pains), pas celle des prix.`, r`Tu as divisé le PIB nominal de l'année 2 par celui de l'année 1 ($330 / 200$). Il faut le diviser par le PIB réel de la <b>même</b> année.`],
      correction: [[r`PIB nominal de l'année 2.`, r`110 \times 3 = 330`], [r`PIB réel de l'année 2 (prix de l'année 1).`, r`110 \times 2 = 220`], [r`Déflateur.`, r`100 \times \dfrac{330}{220} = 100 \times 1{,}5 = 150`]] },
    { id: 'pr7', notion: 'pibreel', enonce: r`Entre deux années, le PIB nominal augmente de 8 % et le déflateur du PIB de 10 %. La production (le PIB réel) :`,
      choix: ["a baissé d'environ 2 %", 'a augmenté de 8 %', "a augmenté d'environ 2 %"], bonne: 0,
      pourquoi: [r`PIB réel $= \dfrac{\text{nominal}}{\text{déflateur}}$ : $\dfrac{1{,}08}{1{,}10} \approx 0{,}98$. Les prix ont monté plus vite que la valeur de la production : les quantités ont baissé.`,
        r`8 % est la hausse du PIB <b>nominal</b>, gonflée par la hausse des prix. Il faut retirer l'effet des prix.`,
        r`Erreur de signe : la hausse des prix (10 %) dépasse celle du PIB nominal (8 %), donc les quantités ont <b>baissé</b>.`],
      correction: [[r`Le PIB réel est le nominal corrigé des prix.`, r`\dfrac{1{,}08}{1{,}10} \approx 0{,}982`], [r`Soit une baisse d'environ.`, r`-1{,}8\,\% \approx -2\,\%`]] },
    { id: 'pr8', notion: 'pibreel', enonce: r`Une année, le PIB nominal d'un pays augmente de 6 % et son PIB réel de 2,5 %. Un journal titre : « L'économie a crû de 6 % ». Que faut-il corriger ?`,
      choix: [r`La production a crû d'environ 2,5 % ; le reste de la hausse du PIB nominal vient surtout de la hausse des prix`, r`Rien : le PIB nominal mesure la production de l'année`, r`La production a crû de 8,5 %, en ajoutant la croissance nominale et la croissance réelle`], bonne: 0,
      pourquoi: [r`La croissance économique se mesure avec le PIB <b>réel</b>, aux prix d'une année de base. Le déflateur a augmenté d'environ $1{,}06 / 1{,}025 \approx 1{,}034$, soit 3,4 % : c'est l'effet des prix.`,
        r`Le PIB nominal bouge aussi quand les prix bougent : il ne dit pas si l'on a produit davantage.`,
        r`Le PIB nominal contient déjà la hausse des quantités. On n'additionne pas les deux : le réel est une partie de l'histoire du nominal.`] },
    { id: 'pr9', notion: 'pibreel', enonce: r`Une année donnée, le PIB nominal est inférieur au PIB réel. Cette année-là :`,
      choix: ["le déflateur est inférieur à 100 : les prix sont plus bas que l'année de base", "le déflateur est supérieur à 100 : les prix sont plus hauts que l'année de base", 'la production a forcément diminué'], bonne: 0,
      pourquoi: [r`Nominal plus petit que réel donne un rapport inférieur à 1, donc un déflateur inférieur à 100.`, r`Un déflateur supérieur à 100 correspond au cas inverse : nominal plus grand que réel.`, r`L'écart entre nominal et réel renseigne sur les prix, pas sur la production. La production se lit sur l'évolution du PIB réel.`] },
    { id: 'pr12', notion: 'pibreel', enonce: r`Ce graphique (exemple inventé) montre le PIB nominal et le PIB réel d'un pays sur vingt ans. Fais glisser le point pour lire les valeurs. Quelle est l'année de base du PIB réel ?`, visuel: visBaseFixe,
      choix: ["L'année 6", "L'année 0", "L'année 20"], bonne: 0,
      pourquoi: [r`C'est l'année où les deux courbes se croisent : le PIB réel y est égal au PIB nominal, car les prix utilisés sont les mêmes.`,
        r`L'année 0, le PIB réel est au-dessus du PIB nominal : les prix de l'année 0 sont plus bas que ceux de l'année de base.`,
        r`L'année 20, le PIB nominal est nettement au-dessus du PIB réel : les prix ont augmenté depuis l'année de base.`] },
    { id: 'pr10', notion: 'pibreel', ouverte: true, enonce: r`Quelle différence entre le PIB nominal et le PIB réel ? Pourquoi calcule-t-on le second ?`,
      modele: r`Le PIB nominal est la valeur de marché des biens et services finaux produits dans l'économie : on multiplie les quantités de l'année par les prix de la même année et on additionne. Le PIB réel est calculé à prix constants : on choisit une année de base et on multiplie les quantités de chaque année par les prix de cette année de base. On calcule le PIB réel parce que les prix évoluent dans le temps : le PIB nominal peut augmenter sans que l'on produise davantage. Seul le PIB réel permet de dire si l'économie est en croissance.`,
      attendu: [r`PIB nominal : $\sum p_i q_i$, quantités et prix de l'année (prix courants).`, r`PIB réel : quantités de l'année aux prix d'une année de base (prix constants).`, r`La raison : les prix changent, le nominal mélange quantités et prix.`, r`Le PIB réel mesure l'évolution de la production.`] },
    { id: 'pr11', notion: 'pibreel', ouverte: true, enonce: r`Définissez le déflateur du PIB. Que signifie un déflateur de 120 ? Que vaut-il l'année de base ?`,
      modele: r`Le déflateur du PIB mesure le changement du niveau des prix de l'ensemble de la production. Il est égal à 100 fois le rapport entre le PIB nominal et le PIB réel. L'année de base, le PIB réel est calculé avec les prix de l'année même : il est égal au PIB nominal, et le déflateur vaut 100. Un déflateur de 120 signifie que le niveau des prix est 20 % plus élevé que l'année de base.`,
      attendu: [r`La formule : $100 \times \dfrac{\text{PIB nominal}}{\text{PIB réel}}$.`, r`Il mesure le changement du niveau des prix.`, r`Il vaut 100 l'année de base, car nominal = réel.`, r`120 : prix 20 % plus élevés que l'année de base.`] },

    /* ---------- Choisir le bon graphique ---------- */
    { id: 'gr1', notion: 'graphiques', enonce: r`Tu dois comparer le poids de douze postes de dépense des ménages, dont plusieurs pèsent entre 4 % et 6 %. Quel graphique rend la comparaison la plus facile ?`,
      choix: [r`Un diagramme en barres rangées de la plus grande à la plus petite`, r`Un diagramme en secteurs, puisque les parts font 100 %`, r`Un histogramme des douze parts`], bonne: 0,
      pourquoi: [r`Avec des catégories, secteurs et barres conviennent ; mais on compare plus facilement des longueurs que des angles, surtout entre parts proches.`,
        r`Un diagramme en secteurs est possible, mais avec douze parts dont plusieurs entre 4 et 6 %, les angles sont presque impossibles à départager à l'œil.`,
        r`Un histogramme regroupe une variable <b>numérique</b> en classes. Ici, la variable est catégorielle (le poste de dépense).`] },
    { id: 'gr2', notion: 'graphiques', enonce: r`Pour représenter la distribution du PIB par habitant de 30 pays européens (combien de pays dans chaque tranche de revenu), on choisit :`,
      choix: ['un histogramme', 'un diagramme en secteurs', 'une courbe'], bonne: 0,
      pourquoi: [r`Une seule variable numérique : on regroupe les valeurs en classes et on compte les pays de chaque classe.`, r`Le diagramme en secteurs montre le partage d'un total entre catégories. Ici on veut la répartition des valeurs d'une variable numérique.`, r`Une courbe sert aux séries temporelles. Ici les données portent sur une seule date.`] },
    { id: 'gr3', notion: 'graphiques', enonce: r`Dans lequel de ces cas une courbe est-elle un mauvais choix ?`,
      choix: [r`Le PIB par habitant de 27 pays en 2025, les pays rangés par ordre alphabétique`, r`Le taux de chômage mensuel de la France depuis 1990`, r`Le PIB réel annuel de la France depuis 1980`], bonne: 0,
      pourquoi: [r`Une courbe relie des points qui se suivent dans le temps. Relier des pays rangés par ordre alphabétique suggère une évolution qui n'existe pas : il faut des barres (ou un histogramme pour la distribution).`,
        r`C'est une série temporelle avec beaucoup d'observations : la courbe est le bon choix.`,
        r`C'est une série temporelle : la courbe est le bon choix.`] },
    { id: 'gr4', notion: 'graphiques', enonce: r`Un histogramme porte sur 40 pays répartis en quatre classes. Les trois premières ont des fréquences relatives de 0,15, 0,40 et 0,30. Combien de pays la dernière classe contient-elle ?`, choix: ['$6$', '$15$', '$34$'], bonne: 0,
      pourquoi: [r`Les fréquences relatives somment à 1 : la dernière vaut $1 - 0{,}85 = 0{,}15$, soit $0{,}15 \times 40 = 6$ pays.`,
        r`Tu as lu 0,15 comme un nombre de pays. Une fréquence relative est une <b>part</b> : il faut la multiplier par l'effectif total.`,
        r`34 ($0{,}85 \times 40$) est le nombre de pays des trois <b>premières</b> classes. La dernière contient le reste : $40 - 34$.`],
      correction: [[r`Fréquence relative de la dernière classe.`, r`1 - (0{,}15 + 0{,}40 + 0{,}30) = 0{,}15`], [r`Nombre de pays.`, r`0{,}15 \times 40 = 6`]] },
    { id: 'gr5', notion: 'graphiques', enonce: r`Sur le nuage du TD 2, chaque point est un État américain : en abscisse, la variation de l'indice de stress ; en ordonnée, la variation du taux de chômage entre 2007 et 2010. Deux points sont à la même hauteur, mais très éloignés horizontalement. Cela signifie que :`,
      choix: [r`le chômage a varié autant dans les deux États, mais le stress très différemment`, r`le stress a varié autant dans les deux États, mais le chômage très différemment`, r`les deux États avaient le même taux de chômage en 2010`], bonne: 0,
      pourquoi: [r`Même hauteur = même valeur en ordonnée (variation du chômage). L'écart horizontal porte sur l'abscisse (variation du stress).`,
        r`Tu as inversé les axes : la hauteur se lit sur l'axe vertical, celui du chômage.`,
        r`L'ordonnée donne la <b>variation</b> du taux de chômage entre 2007 et 2010, pas son niveau en 2010.`] },
    { id: 'gr6', notion: 'graphiques', enonce: r`Laquelle de ces variables est catégorielle, même si elle s'écrit avec des chiffres ?`,
      choix: [r`Le code postal d'une entreprise`, r`Le nombre de salariés d'une entreprise`, r`Le chiffre d'affaires d'une entreprise, en euros`], bonne: 0,
      pourquoi: [r`Un code postal désigne une catégorie (un lieu) : additionner ou faire la moyenne de codes postaux n'a aucun sens.`,
        r`Le nombre de salariés est une quantité : on peut le comparer, le moyenner. C'est une variable numérique.`,
        r`Un chiffre d'affaires est un montant : c'est une variable numérique.`] },
    { id: 'gr7', notion: 'graphiques', enonce: r`Lequel de ces éléments n'est <b>pas</b> du « chart junk » ?`,
      choix: [r`Le titre du graphique et l'unité de chaque axe`, r`Un effet 3D sur les barres`, r`Une image de billets en fond de graphique`], bonne: 0,
      pourquoi: [r`Le titre et les unités apportent une information indispensable à la lecture : ce n'est pas de la décoration.`,
        r`La 3D ne transmet aucune donnée et déforme les longueurs : c'est du chart junk.`,
        r`Une image de fond encombre le graphique sans rien apporter : c'est du chart junk.`] },
    { id: 'gr8', notion: 'graphiques', enonce: r`Sur un nuage de points, comment ajouter l'information de deux variables supplémentaires ?`, choix: ['Avec la couleur et la taille des points', 'Avec un second axe horizontal', 'En remplaçant les points par des barres'], bonne: 0,
      pourquoi: [r`C'est l'exemple du TD : la couleur indique le niveau d'éducation, la surface de la bulle la taille de l'industrie.`, r`Ce n'est pas la méthode présentée au TD, et deux axes horizontaux rendraient les positions illisibles.`, r`Des barres servent à comparer des catégories. On perdrait le nuage, donc le lien entre les deux variables.`] },
    { id: 'gr9', notion: 'graphiques', enonce: r`Pour 30 pays, tu disposes du taux d'inflation et du taux de chômage d'une même année. Comment qualifier ces données, et quel graphique montre le lien entre les deux variables ?`,
      choix: [r`Des données bivariées : un nuage de points`, r`Deux séries univariées : un histogramme par variable`, r`Des séries temporelles : une courbe par pays`], bonne: 0,
      pourquoi: [r`Chaque pays est décrit par deux variables à la fois : données bivariées, représentées par un nuage de points.`,
        r`Deux histogrammes montrent chaque distribution séparément, mais pas le lien entre les deux variables : on ne sait plus quel chômage va avec quelle inflation.`,
        r`Il n'y a qu'une année : ce ne sont pas des séries temporelles.`] },
    { id: 'gr12', notion: 'graphiques', enonce: r`Cet histogramme donne l'âge de 20 étudiants, par classes de dix ans (classe 1 : de 10 à moins de 20 ans). Fais glisser le point pour lire les fréquences. Combien d'étudiants ont moins de 30 ans ?`, visuel: { ...visHisto, choisi: 1 },
      choix: ['9', '6', '3'], bonne: 0,
      pourquoi: [r`On additionne les deux premières classes : $3 + 6 = 9$ étudiants.`,
        r`6 est la fréquence de la seule classe « de 20 à moins de 30 ans ». Les moins de 30 ans comprennent aussi la classe précédente.`,
        r`3 est la fréquence de la première classe : ce sont les moins de 20 ans.`],
      correction: [[r`Moins de 30 ans : les classes « 10 à moins de 20 » et « 20 à moins de 30 ».`, r`3 + 6 = 9`]] },
    { id: 'gr10', notion: 'graphiques', ouverte: true, enonce: r`Quel graphique choisir selon le type de données ? Présentez les quatre cas vus en TD.`,
      modele: r`Le choix dépend du nombre de variables et de leur nature. Pour une variable catégorielle, on utilise un diagramme en barres ou en secteurs, par exemple la répartition des dépenses des ménages par poste. Pour une variable numérique, on utilise un histogramme, qui regroupe les valeurs en classes et montre la fréquence de chacune. Pour deux variables, on utilise un nuage de points, avec un point par observation. Pour une série temporelle, c'est-à-dire une variable observée au cours du temps, on utilise une courbe.`,
      attendu: [r`Une variable catégorielle : barres ou secteurs.`, r`Une variable numérique : histogramme (distribution de fréquences).`, r`Deux variables : nuage de points.`, r`Série temporelle : courbe.`] },
    { id: 'gr11', notion: 'graphiques', ouverte: true, enonce: r`Qu'est-ce qu'un histogramme ? Expliquez comment on le construit et ce que sont la fréquence et la fréquence relative d'une classe.`,
      modele: r`Un histogramme représente la distribution d'une variable numérique. On regroupe les données en classes, par exemple « de 20 à moins de 30 », puis on compte le nombre d'observations dans chaque classe : c'est la fréquence. La hauteur de chaque barre correspond à cette fréquence. La fréquence relative est la fréquence divisée par le nombre total d'observations ; multipliée par 100, elle donne le pourcentage. Par exemple, 6 observations sur 20 donnent une fréquence relative de 0,30, soit 30 %.`,
      attendu: [r`Il représente la distribution d'une variable <b>numérique</b>.`, r`Les données sont regroupées en classes.`, r`Fréquence : nombre d'observations dans la classe.`, r`Fréquence relative : fréquence divisée par le total.`] },

    /* ---------- FRED ---------- */
    { id: 'fd1', notion: 'fred', enonce: r`Sur un graphique, les courbes du PIB réel et du PIB nominal d'un pays se croisent :`,
      choix: ["l'année de base du PIB réel", 'à chaque récession', "l'année où la croissance est la plus forte"], bonne: 0,
      pourquoi: [r`L'année de base, le PIB réel est calculé avec les prix de l'année même : il est égal au PIB nominal.`, r`Une récession fait baisser les deux séries. Elle ne les rend pas égales.`, r`Le croisement dépend des prix utilisés pour le calcul, pas du rythme de la croissance.`] },
    { id: 'fd2', notion: 'fred', enonce: r`Le PIB réel d'un pays est exprimé en euros de 2010, et les prix ont augmenté chaque année depuis. En 2020, le PIB nominal est :`,
      choix: ['supérieur au PIB réel', 'inférieur au PIB réel', 'égal au PIB réel'], bonne: 0,
      pourquoi: [r`Le nominal utilise les prix de 2020, plus élevés que ceux de 2010 : pour les mêmes quantités, il est plus grand.`, r`C'est le cas <b>avant</b> l'année de base, quand les prix étaient plus bas qu'en 2010.`, r`Les deux ne sont égaux que l'année de base, 2010.`] },
    { id: 'fd3', notion: 'fred', enonce: r`Le PIB réel trimestriel d'un pays vaut successivement 500, 498, 499, 497, 495. Selon la définition du TD, y a-t-il une récession ?`,
      choix: [r`Oui : le PIB baisse au 4e et au 5e trimestre`, r`Oui : du 2e au 5e trimestre, car le PIB reste sous 500`, r`Non : le PIB remonte au 3e trimestre, donc les baisses ne sont pas consécutives`], bonne: 0,
      pourquoi: [r`Variations : −2, +1, −2, −2. Les deux dernières sont deux trimestres consécutifs de croissance négative : c'est une récession.`,
        r`La définition porte sur la <b>croissance</b> d'un trimestre à l'autre, pas sur le niveau comparé au départ. Au 3e trimestre, le PIB augmente.`,
        r`La remontée du 3e trimestre interrompt la première baisse, mais il y a ensuite deux baisses de suite (4e et 5e trimestres).`] },
    { id: 'fd4', notion: 'fred', enonce: r`La croissance trimestrielle du PIB réel vaut +0,4 %, −0,1 %, −0,3 %, +0,2 %. Selon la définition du TD, y a-t-il une récession ?`,
      choix: ['Oui : les deuxième et troisième trimestres', 'Non : la croissance redevient positive ensuite', 'Non : les baisses sont inférieures à 1 %'], bonne: 0,
      pourquoi: [r`Deux trimestres de suite avec une croissance négative : la condition est remplie.`, r`Le retour à une croissance positive marque la fin de la récession, il ne l'efface pas.`, r`La définition ne fixe aucun seuil : il suffit que la croissance soit négative deux trimestres consécutifs.`] },
    { id: 'fd5', notion: 'fred', enonce: r`La croissance trimestrielle du PIB réel passe de 0,6 % à 0,2 %, puis à 0,1 %. L'économie est-elle en récession ?`,
      choix: ['Non : la croissance reste positive, le PIB augmente encore', 'Oui : le taux de croissance baisse deux trimestres de suite', 'Oui : le PIB diminue'], bonne: 0,
      pourquoi: [r`Une récession demande une croissance <b>négative</b>. Ici elle ralentit sans passer sous zéro.`, r`Tu as confondu baisse du taux et taux négatif. Un taux qui diminue en restant positif est un ralentissement.`, r`Le PIB ne diminue pas : avec une croissance de 0,1 %, il augmente encore un peu.`] },
    { id: 'fd6', notion: 'fred', enonce: r`Sur FRED, tu passes l'unité de la série du PIB réel trimestriel de « milliards de dollars » à « Percent Change » (variation en pourcentage). La courbe obtenue :`,
      choix: [r`donne le taux de croissance d'un trimestre à l'autre : elle passe sous zéro quand le PIB baisse`, r`reste croissante, comme le PIB réel`, r`donne le PIB de chaque trimestre en pourcentage du PIB de l'année de base`], bonne: 0,
      pourquoi: [r`« Percent Change » transforme le niveau en taux de croissance. C'est cette série qu'on lit pour repérer les récessions.`,
        r`Un PIB qui augmente presque toujours n'a pas pour autant un taux de croissance croissant : le taux monte et descend, et devient négatif en récession.`,
        r`Ce serait un indice (base 100), pas une variation d'une période à l'autre.`] },
    { id: 'fd7', notion: 'fred', enonce: r`Pour les États-Unis, le manuel estime la pente de la loi d'Okun à $-0{,}37$ : 0,37 point de chômage en plus quand la croissance baisse d'un point. Si la croissance passe de 3 % à 1 %, le taux de chômage :`,
      choix: [r`augmente d'environ 0,7 point de plus qu'il ne l'aurait fait`, r`baisse d'environ 0,7 point`, r`augmente d'environ 0,37 point de plus qu'il ne l'aurait fait`], bonne: 0,
      pourquoi: [r`La croissance baisse de 2 points : $2 \times 0{,}37 = 0{,}74$ point de chômage en plus. La corrélation entre croissance et variation du chômage est négative.`,
        r`Erreur de sens : une croissance plus faible s'accompagne d'une <b>hausse</b> du chômage.`,
        r`0,37 point correspond à une baisse de croissance de 1 point. Ici, elle baisse de 2 points.`],
      correction: [[r`Baisse de la croissance.`, r`3 - 1 = 2`], [r`Effet sur le chômage.`, r`2 \times 0{,}37 = 0{,}74`]] },
    { id: 'fd8', notion: 'fred', enonce: r`Sur un graphique FRED, le PIB réel est exprimé en euros de 2010, et les prix ont augmenté chaque année depuis 2000. En 2005, quelle courbe est la plus haute ?`,
      choix: [r`Celle du PIB réel : en 2005, les prix étaient plus bas qu'en 2010`, r`Celle du PIB nominal : le PIB nominal est toujours au-dessus du réel`, r`Aucune : les deux courbes sont confondues avant l'année de base`], bonne: 0,
      pourquoi: [r`Le PIB réel de 2005 valorise la production de 2005 aux prix de 2010, plus élevés que ceux de 2005 : il dépasse le PIB nominal. Le déflateur est inférieur à 100.`,
        r`Le PIB nominal ne dépasse le réel qu'après l'année de base, quand les prix sont plus hauts qu'en 2010.`,
        r`Les deux courbes ne se croisent qu'en un point : l'année de base, où prix courants et prix de base sont les mêmes.`] },
    { id: 'fd11', notion: 'fred', enonce: r`Ce graphique (série inventée) donne la croissance trimestrielle du PIB réel d'un pays sur treize trimestres. Selon la définition du TD, combien de récessions compte-t-on ?`, visuel: visRecessionMuette,
      choix: ['2', '3', '6'], bonne: 0,
      pourquoi: [r`Deux périodes ont au moins deux trimestres négatifs de suite : les trimestres 3 et 4, puis les trimestres 10 à 12.`,
        r`Tu as compté le trimestre 7 comme une récession. Il est négatif, mais isolé entre deux trimestres positifs.`,
        r`6 est le nombre de trimestres négatifs. Une récession est une <b>période</b> d'au moins deux trimestres négatifs consécutifs.`] },
    { id: 'fd9', notion: 'fred', ouverte: true, enonce: r`Sur un graphique FRED, les séries du PIB réel et du PIB nominal de la France se croisent en un point. Où exactement, et pourquoi ?`,
      modele: r`Les deux séries se croisent l'année de base du PIB réel. Le PIB réel est calculé à prix constants, c'est-à-dire avec les prix de l'année de base, alors que le PIB nominal utilise les prix de chaque année. L'année de base, les deux calculs utilisent donc les mêmes prix et les mêmes quantités : les deux PIB sont égaux. Avant cette date, les prix étaient plus bas et le PIB nominal est inférieur au PIB réel ; après, les prix sont plus élevés et le nominal dépasse le réel. Sur le graphique du TD, le PIB réel est en euros de 2010 et le croisement a lieu en 2010. (La diapositive pose la question sans donner de corrigé.)`,
      attendu: [r`Le croisement a lieu l'<b>année de base</b>.`, r`PIB réel : prix constants de l'année de base ; PIB nominal : prix courants.`, r`L'année de base, mêmes prix donc mêmes valeurs.`, r`Avant : nominal inférieur au réel. Après : nominal supérieur (prix en hausse).`] },
    { id: 'fd10', notion: 'fred', ouverte: true, enonce: r`Comment repère-t-on une récession sur une série de PIB réel, selon la définition du TD ? Comment le chômage réagit-il, et quel nom porte cette régularité ?`,
      modele: r`On affiche le PIB réel en variation trimestrielle. Une récession est définie comme deux trimestres consécutifs de croissance négative : on cherche donc les périodes où la série passe sous zéro deux trimestres de suite. Un simple ralentissement, où la croissance baisse mais reste positive, n'est pas une récession. Pendant les récessions, le taux de chômage a tendance à augmenter. Cette relation est la loi d'Okun : le taux de croissance du PIB est négativement corrélé avec les changements du taux de chômage. (La diapositive pose ces questions sans donner de corrigé ; la loi d'Okun vient du manuel, unité 13.)`,
      attendu: [r`Deux trimestres <b>consécutifs</b> de croissance <b>négative</b> du PIB réel.`, r`Un ralentissement (croissance positive plus faible) n'est pas une récession.`, r`Le chômage a tendance à monter pendant les récessions.`, r`La loi d'Okun : corrélation négative entre croissance du PIB et variation du chômage.`] },

    /* ---------- Moyenne, médiane, mode ---------- */
    { id: 'ce1', notion: 'centre', gen: genMediane },
    { id: 'ce2', notion: 'centre', enonce: r`La moyenne de quatre notes vaut 12. Avec une cinquième note, la moyenne passe à 13. Quelle est cette cinquième note ?`, choix: ['$17$', '$13$', '$14$'], bonne: 0,
      pourquoi: [r`Somme des quatre notes : $4 \times 12 = 48$. Somme des cinq : $5 \times 13 = 65$. La note ajoutée vaut $65 - 48 = 17$.`,
        r`Une note de 13 ne suffit pas : la moyenne passerait à $61 / 5 = 12{,}2$. Pour atteindre 13, la nouvelle note doit dépasser 13.`,
        r`Il faut que la nouvelle note relève d'un point la moyenne des cinq notes : elle doit apporter $13$ plus un point pour chacune des quatre autres, $13 + 4 = 17$.`],
      correction: [[r`Somme des quatre notes.`, r`4 \times 12 = 48`], [r`Somme des cinq notes.`, r`5 \times 13 = 65`], [r`Note ajoutée.`, r`65 - 48 = 17`]] },
    { id: 'ce3', notion: 'centre', enonce: r`Quelle est la médiane de la série 2, 4, 6, 100 ?`, choix: ['5', '28', '4'], bonne: 0,
      pourquoi: [r`Quatre valeurs, nombre pair : la médiane est la moyenne des deux valeurs du milieu, $\dfrac{4 + 6}{2} = 5$.`, r`28 est la moyenne ($112 / 4$), tirée vers le haut par la valeur 100.`, r`Avec un nombre pair de valeurs, on ne prend pas l'une des deux valeurs du milieu : on fait leur moyenne.`],
      correction: [[r`La série est déjà rangée. Elle compte 4 valeurs : les deux du milieu sont 4 et 6.`, r`\text{médiane} = \dfrac{4 + 6}{2} = 5`]] },
    { id: 'ce4', notion: 'centre', enonce: r`Dans une série de revenus, on remplace le revenu le plus élevé par un revenu dix fois plus grand. Que deviennent la moyenne et la médiane ?`,
      choix: ['La moyenne augmente, la médiane ne change pas', 'La moyenne et la médiane augmentent', 'La médiane augmente, la moyenne ne change pas'], bonne: 0,
      pourquoi: [r`La moyenne utilise toutes les valeurs, donc elle monte. La valeur du milieu de la liste rangée, elle, reste la même.`, r`La médiane ne dépend que de la valeur du milieu : la plus grande valeur peut grandir sans la déplacer.`, r`C'est l'inverse : la moyenne est sensible aux valeurs extrêmes, pas la médiane.`] },
    { id: 'ce5', notion: 'centre', enonce: r`Série : 2, 3, 3, 5, 7, 7, 7, 30. Comment se classent la médiane, le mode et la moyenne ?`,
      choix: [r`médiane (6) < mode (7) < moyenne (8)`, r`médiane (5) < mode (7) < moyenne (8)`, r`médiane (7) = mode (7) < moyenne (8)`], bonne: 0,
      pourquoi: [r`Moyenne : $64 / 8 = 8$. Huit valeurs : la médiane est la moyenne des 4e et 5e, $(5 + 7)/2 = 6$. Mode : 7, qui apparaît trois fois.`,
        r`5 est la 4e valeur seulement. Avec un nombre <b>pair</b> de valeurs, la médiane est la moyenne des deux valeurs du milieu.`,
        r`7 est la 5e valeur seulement. Avec huit valeurs, la médiane est entre la 4e et la 5e : $(5 + 7)/2$.`],
      correction: [[r`Moyenne.`, r`\dfrac{64}{8} = 8`], [r`Médiane : moyenne des 4e et 5e valeurs.`, r`\dfrac{5 + 7}{2} = 6`]] },
    { id: 'ce6', notion: 'centre', enonce: r`Quelle mesure de tendance centrale peut-on calculer pour la variable « continent d'un pays » ?`, choix: ['Le mode', 'La moyenne', 'La médiane'], bonne: 0,
      pourquoi: [r`Le mode est valable pour les données catégorielles : c'est le continent qui revient le plus souvent.`, r`On ne peut pas additionner des continents.`, r`La médiane suppose de ranger les valeurs par ordre croissant. Des continents n'ont pas d'ordre.`] },
    { id: 'ce7', notion: 'centre', enonce: r`Dans une entreprise de 9 salariés, le dirigeant, qui a le salaire le plus élevé, double son salaire. Le salaire moyen passe de 3 000 à 4 000 euros. Quel était le salaire du dirigeant avant la hausse, et que devient le salaire médian ?`,
      choix: [r`9 000 euros ; le salaire médian ne change pas`, r`1 000 euros ; le salaire médian augmente aussi`, r`18 000 euros ; le salaire médian ne change pas`], bonne: 0,
      pourquoi: [r`La masse salariale passe de $9 \times 3\,000 = 27\,000$ à $9 \times 4\,000 = 36\,000$ : +9 000, soit le salaire de départ du dirigeant (il double). Il reste le plus haut : la valeur du milieu ne bouge pas.`,
        r`1 000 euros est la hausse de la <b>moyenne</b>. Multipliée par 9 salariés, elle donne la hausse de la masse salariale : 9 000.`,
        r`18 000 euros est son salaire <b>après</b> la hausse. Avant, il gagnait la moitié.`],
      correction: [[r`Masse salariale avant et après.`, r`9 \times 3\,000 = 27\,000 \quad 9 \times 4\,000 = 36\,000`], [r`La hausse égale l'ancien salaire du dirigeant.`, r`36\,000 - 27\,000 = 9\,000`]] },
    { id: 'ce8', notion: 'centre', enonce: r`Dans un pays, la moitié des salariés gagne moins de 2 000 euros par mois et le salaire moyen est de 2 500 euros. Un salarié gagne 2 200 euros. Il est :`,
      choix: [r`au-dessus du salaire médian, mais au-dessous du salaire moyen`, r`au-dessous du salaire médian et du salaire moyen`, r`au-dessus du salaire médian et du salaire moyen`], bonne: 0,
      pourquoi: [r`La médiane est 2 000 euros (la moitié gagne moins) : 2 200 la dépasse. Mais 2 200 reste sous la moyenne, 2 500, tirée par les hauts salaires.`,
        r`2 200 dépasse 2 000, la valeur qui coupe la population en deux : il gagne plus que la moitié des salariés.`,
        r`La moyenne vaut 2 500 euros : 2 200 est en dessous.`] },
    { id: 'ce9', notion: 'centre', enonce: r`Une série de 7 valeurs a pour médiane 20. On lui ajoute deux valeurs : 5 et 100. La médiane devient :`,
      choix: ['$20$', r`plus grande que 20, car 100 est très élevé`, r`impossible à calculer sans connaître les autres valeurs`], bonne: 0,
      pourquoi: [r`Avant : 3 valeurs sous 20 et 3 au-dessus. On ajoute une valeur de chaque côté : 4 dessous, 4 dessus. 20 reste au milieu (5e valeur sur 9).`,
        r`La médiane ne dépend que du rang des valeurs, pas de leur taille : 100 compte comme « une valeur au-dessus », comme 21 le ferait.`,
        r`Pas besoin des autres valeurs : il suffit de savoir combien sont au-dessus et au-dessous de 20.`] },
    { id: 'ce10', notion: 'centre', ouverte: true, enonce: r`Définissez la moyenne, la médiane et le mode d'une population.`,
      modele: r`Ce sont trois mesures de tendance centrale. La moyenne est la somme des valeurs divisée par la taille de la population : $\mu = (X_1 + \dots + X_N) / N$. La médiane est la valeur du milieu de la liste ordonnée : 50 % des observations sont au-dessus et 50 % au-dessous ; si le nombre de valeurs est pair, c'est la moyenne des deux valeurs du milieu. Le mode est la valeur la plus fréquente ; il existe aussi pour des données catégorielles, et il peut y en avoir plusieurs ou aucun.`,
      attendu: [r`Moyenne : somme des valeurs divisée par $N$.`, r`Médiane : valeur du milieu de la liste <b>ordonnée</b> (50 % de part et d'autre).`, r`Mode : valeur la plus fréquente.`, r`Une précision : cas pair pour la médiane, ou mode valable pour des catégories.`] },
    { id: 'ce11', notion: 'centre', ouverte: true, enonce: r`Pourquoi préfère-t-on souvent la médiane à la moyenne pour décrire les revenus d'une population ? Illustrez avec un exemple chiffré simple.`,
      modele: r`La moyenne est sensible aux valeurs extrêmes, alors que la médiane l'est beaucoup moins. Dans une distribution de revenus, quelques revenus très élevés tirent la moyenne vers le haut, si bien qu'elle ne décrit plus la situation de la plupart des gens. Exemple : cinq personnes gagnent 1 000, 1 200, 1 500, 1 800 et 9 500 euros. La moyenne vaut 3 000 euros, alors que quatre personnes sur cinq gagnent moins de 2 000. La médiane vaut 1 500 euros : c'est le revenu de la personne du milieu, et elle ne change pas si le plus haut revenu augmente encore.`,
      attendu: [r`La moyenne est sensible aux valeurs extrêmes.`, r`La médiane y est moins sensible : elle ne dépend que de la valeur du milieu.`, r`Dans les revenus, quelques valeurs très élevées tirent la moyenne vers le haut.`, r`Un exemple chiffré où la moyenne dépasse nettement la médiane.`] },

    /* ---------- Dispersion ---------- */
    { id: 'di1', notion: 'dispersion', enonce: r`Série : 4, 7, 9, 15. On remplace 15 par 40. Que deviennent l'étendue et la médiane ?`,
      choix: [r`L'étendue passe de 11 à 36 ; la médiane reste 8`, r`L'étendue passe de 11 à 36 ; la moyenne reste la même`, r`L'étendue passe de 11 à 25 ; la médiane reste 8`], bonne: 0,
      pourquoi: [r`Étendue : $15 - 4 = 11$, puis $40 - 4 = 36$. Médiane : $(7 + 9)/2 = 8$ dans les deux cas, car seule la valeur extrême a changé.`,
        r`La moyenne, elle, bouge : de $35/4 = 8{,}75$ à $60/4 = 15$. Elle est sensible aux valeurs extrêmes.`,
        r`25 est l'écart entre l'ancien et le nouveau maximum. L'étendue est maximum moins minimum : $40 - 4$.`],
      correction: [[r`Nouvelle étendue.`, r`40 - 4 = 36`], [r`Médiane (quatre valeurs).`, r`\dfrac{7 + 9}{2} = 8`]] },
    { id: 'di2', notion: 'dispersion', enonce: r`La série 4, 6, 6, 8 a pour moyenne 6. Quelle est sa variance (de population) ?`, choix: ['2', '8', '0'], bonne: 0,
      pourquoi: [r`Écarts à la moyenne : $-2$, $0$, $0$, $2$. Carrés : 4, 0, 0, 4. Moyenne des carrés : $8 / 4 = 2$.`, r`8 est la somme des carrés des écarts. Il reste à la diviser par $N = 4$.`, r`Tu as additionné les écarts sans les mettre au carré : ils s'annulent toujours. C'est pour cela qu'on les élève au carré.`],
      correction: [[r`Écarts à la moyenne.`, r`-2 \qquad 0 \qquad 0 \qquad 2`], [r`Carrés des écarts.`, r`4 \qquad 0 \qquad 0 \qquad 4`], [r`Moyenne des carrés.`, r`\sigma^2 = \dfrac{4 + 0 + 0 + 4}{4} = 2`]] },
    { id: 'di3', notion: 'dispersion', enonce: r`Les salaires d'une équipe ont une moyenne de 2 000 euros et un écart type de 200 euros. Chaque salarié reçoit 100 euros de plus. Que deviennent la moyenne et l'écart type ?`,
      choix: [r`La moyenne passe à 2 100 ; l'écart type reste 200`, r`La moyenne passe à 2 100 ; l'écart type passe à 300`, r`La moyenne passe à 2 100 ; l'écart type reste 200, mais la variance augmente`], bonne: 0,
      pourquoi: [r`Toutes les valeurs sont décalées de 100 : la moyenne aussi. Les écarts à la moyenne ne changent pas, donc ni la variance ni l'écart type.`,
        r`L'écart type mesure l'étalement autour de la moyenne. Si tout le monde gagne 100 de plus, l'étalement est le même.`,
        r`La variance est la moyenne des carrés des mêmes écarts : elle ne change pas non plus. L'écart type est sa racine carrée.`] },
    { id: 'di4', notion: 'dispersion', enonce: r`Pourquoi commente-t-on l'écart type plutôt que la variance ?`,
      choix: ["Il s'exprime dans la même unité que les données", 'Il ne dépend pas de la moyenne', 'Il n\'est pas sensible aux valeurs extrêmes'], bonne: 0,
      pourquoi: [r`La variance est dans l'unité au carré. En prenant la racine, on revient à l'unité d'origine.`, r`Les deux sont calculés à partir des écarts à la moyenne.`, r`Les deux utilisent toutes les valeurs, y compris les extrêmes, et les écarts sont même mis au carré.`] },
    { id: 'di5', notion: 'dispersion', enonce: r`Sur une boîte à moustaches de PIB par habitant, la boîte va de 30 000 à 50 000 dollars et la médiane est à 35 000. Que peut-on dire ?`,
      choix: [r`La moitié centrale des pays est entre 30 000 et 50 000, plus étalée au-dessus de la médiane qu'en dessous`, r`La moyenne vaut 40 000 dollars, au milieu de la boîte`, r`La moitié des pays est entre 35 000 et 50 000 dollars`], bonne: 0,
      pourquoi: [r`La boîte va du premier au troisième quartile : 50 % des pays. Le quart au-dessus de la médiane s'étale sur 15 000 dollars, celui du dessous sur 5 000 : asymétrie vers les grandes valeurs.`,
        r`Une boîte à moustaches ne montre pas la moyenne, et le milieu de la boîte n'est pas la médiane (35 000).`,
        r`Entre la médiane et le troisième quartile, il y a 25 % des pays, pas la moitié.`] },
    { id: 'di6', notion: 'dispersion', enonce: r`Pour 100 pays, le premier quartile vaut 20, la médiane 30 et le troisième quartile 60. Combien de pays ont une valeur comprise entre 30 et 60 ?`, choix: ['$25$', '$50$', '$30$'], bonne: 0,
      pourquoi: [r`50 % des pays sont sous la médiane (30) et 75 % sous le troisième quartile (60) : entre les deux, 25 %, soit 25 pays.`,
        r`50 pays sont entre le premier et le troisième quartile (20 et 60). Entre la médiane et le troisième quartile, il n'y en a qu'un quart.`,
        r`Tu as calculé l'écart entre les deux valeurs ($60 - 30$). Les quartiles disent combien d'observations, pas de combien elles diffèrent.`] },
    { id: 'di7', notion: 'dispersion', enonce: r`Sur une boîte à moustaches horizontale, la moustache de droite est beaucoup plus longue que celle de gauche. Cela indique :`,
      choix: ['une asymétrie : la distribution a une queue plus longue du côté des grandes valeurs', 'une faible dispersion des données', 'que la moyenne est égale à la médiane'], bonne: 0,
      pourquoi: [r`Une moustache plus longue que l'autre signale qu'une queue de la distribution s'étire davantage.`, r`Des moustaches longues indiquent au contraire plus de dispersion.`, r`La moyenne n'apparaît pas forcément sur la boîte, et une distribution asymétrique a en général une moyenne différente de la médiane.`] },
    { id: 'di8', notion: 'dispersion', enonce: r`PIB par habitant : 43 pays européens, moyenne 49 139 dollars, écart type 24 265 ; 50 États américains, moyenne 61 769 dollars, écart type 11 341. Que peut-on conclure ?`,
      choix: [r`Les États américains sont en moyenne plus riches et bien plus homogènes que les pays européens`, r`Les États américains sont plus riches et plus dispersés, puisque leur moyenne est plus haute`, r`Les pays européens sont plus riches, puisque leur écart type est plus élevé`], bonne: 0,
      pourquoi: [r`Moyenne plus haute aux États-Unis ; écart type plus de deux fois plus faible : les États américains sont plus proches les uns des autres.`,
        r`La dispersion se lit sur l'écart type, pas sur la moyenne : il est plus faible pour les États américains.`,
        r`L'écart type mesure l'étalement autour de la moyenne, pas le niveau. Le niveau se lit sur la moyenne, plus basse en Europe.`] },
    { id: 'di9', notion: 'dispersion', enonce: r`On ajoute à une série une valeur extrêmement élevée. Quelle mesure de dispersion change le moins ?`, choix: ["L'écart interquartile", "L'étendue", 'La variance'], bonne: 0,
      pourquoi: [r`Il ne dépend que des quartiles, donc de la moitié centrale des données.`, r`L'étendue est $X_{max} - X_{min}$ : elle suit directement la nouvelle valeur maximale.`, r`La variance met les écarts au carré : une valeur très éloignée de la moyenne pèse énormément.`] },
    { id: 'di10', notion: 'dispersion', enonce: r`Une série a pour minimum 5, premier quartile 20, médiane 30, troisième quartile 50 et maximum 200. Que peut-on dire ?`,
      choix: [r`Écart interquartile de 30 ; la distribution est étirée vers les grandes valeurs, la moyenne dépasse sans doute 30`, r`Écart interquartile de 195 ; la distribution est étirée vers les grandes valeurs`, r`Écart interquartile de 30 ; la moyenne est sans doute inférieure à 30, tirée par le minimum`], bonne: 0,
      pourquoi: [r`$Q_3 - Q_1 = 50 - 20 = 30$. Au-dessus de la médiane, les valeurs s'étalent jusqu'à 200, contre 5 en dessous : asymétrie à droite, qui tire la moyenne vers le haut.`,
        r`195 est l'étendue (maximum moins minimum), pas l'écart interquartile.`,
        r`La longue queue est du côté des grandes valeurs (jusqu'à 200), pas des petites : elle tire la moyenne vers le haut.`] },
    { id: 'di11', notion: 'dispersion', ouverte: true, enonce: r`Définissez la variance et l'écart type d'une population. Pourquoi commente-t-on plutôt l'écart type ?`,
      modele: r`La variance d'une population est la moyenne des carrés des écarts à la moyenne : $\sigma^2 = \sum (X_i - \mu)^2 / N$. L'écart type $\sigma$ est la racine carrée de la variance. Tous deux mesurent la dispersion des données autour de leur moyenne : plus ils sont grands, plus les valeurs sont étalées. On commente l'écart type parce qu'il s'exprime dans la même unité que les données d'origine, alors que la variance est exprimée dans cette unité au carré.`,
      attendu: [r`Variance : moyenne des <b>carrés</b> des écarts à la moyenne.`, r`Écart type : racine carrée de la variance.`, r`Ce sont des mesures de dispersion autour de la moyenne.`, r`L'écart type a la même unité que les données.`] },
    { id: 'di12', notion: 'dispersion', ouverte: true, enonce: r`Que représente une boîte à moustaches ? Comment y lit-on la dispersion et l'asymétrie d'une distribution ?`,
      modele: r`Une boîte à moustaches résume une distribution par cinq nombres : le minimum, le premier quartile, la médiane, le troisième quartile et le maximum. La boîte va du premier au troisième quartile, avec un trait pour la médiane, et les moustaches rejoignent le minimum et le maximum. Plus la boîte et les moustaches sont allongées, plus les données sont dispersées. Si les données sont symétriques autour de la médiane, la boîte et le trait sont centrés entre les extrémités. Si une moustache est nettement plus longue que l'autre, la distribution est asymétrique : une de ses queues est plus longue.`,
      attendu: [r`Les cinq nombres : minimum, $Q_1$, médiane, $Q_3$, maximum.`, r`La boîte va de $Q_1$ à $Q_3$.`, r`Dispersion : boîte et moustaches plus allongées.`, r`Asymétrie : une moustache (queue) plus longue que l'autre.`] },
    { id: 'di13', notion: 'dispersion', ouverte: true, enonce: r`Le PIB par habitant de 43 pays européens a une moyenne de 49 139 dollars, une médiane de 46 210 et un écart type de 24 265. Celui des 50 États américains a une moyenne de 61 769, une médiane de 60 361 et un écart type de 11 341. Commentez.`,
      modele: r`Les États américains ont un revenu par habitant plus élevé : leur moyenne et leur médiane dépassent celles des pays européens d'environ 12 000 à 14 000 dollars. La dispersion est en revanche bien plus forte en Europe : l'écart type y est plus de deux fois plus grand, ce qui signifie que les pays européens sont beaucoup plus inégaux entre eux que les États américains. Enfin, en Europe, la moyenne dépasse nettement la médiane : quelques pays très riches tirent la moyenne vers le haut, signe d'une distribution asymétrique.`,
      attendu: [r`Tendance centrale : les États américains sont plus riches (moyenne et médiane).`, r`Dispersion : écart type plus de deux fois plus grand en Europe.`, r`Moyenne supérieure à la médiane en Europe : valeurs extrêmes élevées, asymétrie.`] },

    /* ---------- Covariance et corrélation ---------- */
    { id: 'co1', notion: 'correlation', enonce: r`Lequel de ces résultats est forcément une erreur de calcul ?`,
      choix: [r`$\rho = 1{,}3$`, r`$cov(X, Y) = -4\,317$`, r`$cov(X, Y) = 250$ et $\rho = 0{,}2$`], bonne: 0,
      pourquoi: [r`Le coefficient de corrélation est toujours compris entre $-1$ et $1$.`,
        r`La covariance n'a pas de borne : sa taille dépend des unités. Le cours trouve justement $-4\,317$ pour les heures travaillées.`,
        r`Une grande covariance peut aller avec une corrélation faible si les écarts types sont grands : $\rho = cov / (\sigma_X \sigma_Y)$.`] },
    { id: 'co2', notion: 'correlation', enonce: r`On a $cov(X, Y) = -6$, une variance de $X$ égale à 16 et une variance de $Y$ égale à 9. Que vaut le coefficient de corrélation ?`, choix: ['$-0{,}5$', r`environ $-0{,}04$`, '$0{,}5$'], bonne: 0,
      pourquoi: [r`Écarts types : $\sqrt{16} = 4$ et $\sqrt{9} = 3$. $\rho = \dfrac{-6}{4 \times 3} = -0{,}5$.`,
        r`Tu as divisé par le produit des <b>variances</b> ($16 \times 9 = 144$). La formule utilise les écarts types, leurs racines carrées.`,
        r`Le signe de $\rho$ est celui de la covariance : elle est négative.`],
      correction: [[r`Écarts types.`, r`\sigma_X = \sqrt{16} = 4 \quad \sigma_Y = \sqrt{9} = 3`], [r`Coefficient de corrélation.`, r`\rho = \dfrac{-6}{4 \times 3} = -0{,}5`]] },
    { id: 'co3', notion: 'correlation', enonce: r`Une covariance négative entre $X$ et $Y$ signifie que :`,
      choix: ['quand $X$ est au-dessus de sa moyenne, $Y$ tend à être en dessous de la sienne', '$X$ et $Y$ prennent des valeurs négatives', "il n'y a aucun lien entre $X$ et $Y$"], bonne: 0,
      pourquoi: [r`Les deux variables varient en sens opposé : les produits des écarts aux moyennes sont le plus souvent négatifs.`, r`Le signe de la covariance vient des écarts aux moyennes, pas du signe des valeurs elles-mêmes.`, r`L'absence de lien linéaire correspond à une covariance proche de zéro, pas à une covariance négative.`] },
    { id: 'co4', notion: 'correlation', enonce: r`Pourquoi utilise-t-on généralement le coefficient de corrélation plutôt que la covariance ?`,
      choix: ["La taille de la covariance dépend des unités : elle ne dit pas si la relation est forte", 'La covariance est toujours positive', 'La corrélation prouve la causalité'], bonne: 0,
      pourquoi: [r`En divisant par $\sigma_X\,\sigma_Y$, on obtient un nombre entre $-1$ et $1$, comparable d'un exemple à l'autre.`, r`La covariance peut être négative : c'est justement son signe qui donne le sens de la relation.`, r`Ni la covariance ni la corrélation n'indiquent une causalité.`] },
    { id: 'co5', notion: 'correlation', enonce: r`Entre la variation du chômage et celle de l'indice de stress des États américains, on trouve $\rho = 0{,}30$. Quelle lecture est correcte ?`,
      choix: ['La relation est positive mais modeste', 'Le chômage explique 30 % des variations du stress', '30 % des États sont concernés par la relation'], bonne: 0,
      pourquoi: [r`Le signe est positif et la valeur est loin de 1 : les deux variables tendent à augmenter ensemble, avec un nuage très dispersé.`, r`La part de variation expliquée est donnée par $r^2$, pas par $\rho$. Ici $r^2 = 0{,}30^2 = 0{,}09$.`, r`$\rho$ n'est pas une proportion d'observations. Il résume la relation sur l'ensemble du nuage.`] },
    { id: 'co6', notion: 'correlation', enonce: r`On observe $\rho = -0{,}78$ entre le nombre d'années de démocratie d'un pays et les heures travaillées par an. Quelle affirmation est exacte ?`,
      choix: [r`La relation est négative et forte, mais elle ne dit pas si la démocratie réduit le travail, l'inverse, ou si un autre facteur agit sur les deux`, r`La relation est négative et forte : la démocratie réduit le temps de travail`, r`78 % de la variation des heures travaillées s'explique par les années de démocratie`], bonne: 0,
      pourquoi: [r`$-0{,}78$ est proche de $-1$ : association linéaire négative forte. Mais une corrélation ne donne ni le sens ni l'existence d'une causalité.`,
        r`Corrélation n'est pas causalité, même quand elle est forte.`,
        r`La part expliquée est $r^2 = 0{,}78^2 \approx 0{,}61$, soit 61 %, pas 78 %.`] },
    { id: 'co7', notion: 'correlation', enonce: r`Un coefficient de corrélation égal à 0 signifie :`, choix: ["l'absence de corrélation linéaire entre les deux variables", "l'absence de toute relation, quelle qu'elle soit", 'que les deux variables sont égales'], bonne: 0,
      pourquoi: [r`$\rho$ ne détecte que les relations linéaires.`, r`Deux variables peuvent être liées par une relation non linéaire (une courbe) et avoir une corrélation nulle.`, r`Deux variables égales auraient une corrélation de 1.`] },
    { id: 'co8', notion: 'correlation', enonce: r`Trois observations : $X$ vaut 1, 2, 3 et $Y$ vaut 10, 8, 6. Que peut-on dire de la covariance et du coefficient de corrélation ?`,
      choix: [r`Covariance négative et $\rho = -1$`, r`Covariance négative et $\rho = -2$`, r`Covariance positive et $\rho = 1$, car toutes les valeurs sont positives`], bonne: 0,
      pourquoi: [r`Quand $X$ augmente de 1, $Y$ baisse toujours de 2 : les points sont parfaitement alignés sur une droite décroissante, donc $\rho = -1$.`,
        r`$-2$ est la <b>pente</b> de la droite. Le coefficient de corrélation ne dépasse jamais 1 en valeur absolue.`,
        r`Le signe de la covariance dépend des écarts aux moyennes, pas du signe des valeurs : quand $X$ est au-dessus de sa moyenne, $Y$ est en dessous de la sienne.`] },
    { id: 'co9', notion: 'correlation', enonce: r`On mesure une durée de travail en minutes plutôt qu'en heures. Que deviennent sa covariance et sa corrélation avec une autre variable ?`,
      choix: ['La covariance change, la corrélation reste la même', 'Les deux sont multipliées par 60', 'Aucune des deux ne change'], bonne: 0,
      pourquoi: [r`La covariance dépend des unités, la corrélation non : c'est la raison pour laquelle on préfère la seconde.`, r`La covariance est bien multipliée par 60, mais l'écart type de la durée aussi : dans le rapport, les deux se compensent.`, r`La covariance contient les écarts à la moyenne de la durée, qui sont 60 fois plus grands en minutes.`] },
    { id: 'co12', notion: 'correlation', enonce: r`Ce nuage de points (inventé) correspond à un coefficient de corrélation proche de :`, visuel: visNuageFixe,
      choix: [r`$-0{,}8$`, r`$0{,}8$`, r`$0$`], bonne: 0,
      pourquoi: [r`Le nuage descend vers la droite et reste assez serré autour de la droite : relation linéaire négative forte.`,
        r`La force est la bonne, pas le signe. Un nuage qui descend vers la droite correspond à une corrélation négative.`,
        r`Avec une corrélation nulle, le nuage n'aurait aucune direction. Ici il descend nettement.`] },
    { id: 'co10', notion: 'correlation', ouverte: true, enonce: r`Quelle différence entre la covariance et le coefficient de corrélation ? Pourquoi utilise-t-on généralement le second ?`,
      modele: r`La covariance est la moyenne des produits des écarts de $X$ et de $Y$ à leurs moyennes. Son signe indique le sens de la relation : positive si les deux variables tendent à varier ensemble, négative si elles varient en sens opposé. Mais sa taille dépend des unités de mesure, si bien qu'elle ne mesure pas efficacement l'ampleur de la relation. Le coefficient de corrélation divise la covariance par le produit des écarts types : $\rho = cov(X, Y) / (\sigma_X \sigma_Y)$. Il est toujours compris entre $-1$ et $1$, ce qui permet de juger la force de la relation linéaire et de comparer des exemples entre eux.`,
      attendu: [r`Covariance : moyenne des produits des écarts aux moyennes ; son signe donne le sens.`, r`Sa taille dépend des unités : elle mesure mal l'ampleur.`, r`$\rho = cov(X, Y) / (\sigma_X \sigma_Y)$.`, r`$\rho$ est entre $-1$ et $1$ : il mesure la force de la relation linéaire.`] },
    { id: 'co11', notion: 'correlation', ouverte: true, enonce: r`On observe une corrélation de $-0{,}78$ entre le nombre d'années pendant lesquelles un pays a été très démocratique et le nombre d'heures travaillées par an. Interprétez ce chiffre, et dites ce qu'il ne permet pas de conclure.`,
      modele: r`Le coefficient est négatif et proche de $-1$ : il existe une relation linéaire négative forte entre les deux variables. Les pays démocratiques depuis longtemps sont ceux où l'on travaille le moins d'heures. En revanche, ce chiffre mesure une association et non une causalité : il ne permet pas de dire que la démocratie fait baisser le temps de travail. La relation peut venir d'un troisième facteur ou d'une causalité inverse. Elle est aussi sensible à la définition des variables, par exemple à la façon de construire l'indice de démocratie.`,
      attendu: [r`Signe négatif : les deux variables varient en sens opposé.`, r`Valeur proche de $-1$ : relation linéaire forte.`, r`Corrélation n'est pas causalité.`, r`Une limite : troisième facteur, causalité inverse, ou sensibilité à la définition des variables.`] },

    /* ---------- Régression linéaire ---------- */
    { id: 're1', notion: 'regression', gen: genPrevision },
    { id: 're2', notion: 'regression', gen: genR2 },
    { id: 're3', notion: 'regression', enonce: r`La régression du salaire mensuel $S$ (en euros) sur l'expérience $E$ (en années) donne $\hat S = 1\,500 + 40\,E$. Quelle lecture est correcte ?`,
      choix: [r`Sans expérience, le salaire moyen estimé est de 1 500 euros ; une année d'expérience de plus va de pair, en moyenne, avec 40 euros de plus`, r`Chaque salarié gagne exactement 40 euros de plus par année d'expérience`, r`Le salaire de départ est de 40 euros, et il augmente de 1 500 euros par année d'expérience`], bonne: 0,
      pourquoi: [r`$b_0 = 1\,500$ : valeur moyenne estimée de $S$ quand $E = 0$. $b_1 = 40$ : changement estimé de la valeur <b>moyenne</b> de $S$ pour une année de plus.`,
        r`La pente décrit une moyenne : chaque salarié a un résidu, certains gagnent plus que la droite, d'autres moins.`,
        r`Tu as inversé l'ordonnée à l'origine et la pente.`] },
    { id: 're4', notion: 'regression', enonce: r`La régression de la consommation sur le revenu disponible donne $C = -176 + 0{,}91\,(Y - T)$. Pour un revenu disponible de 10 000, quelle consommation prédit-elle, et de combien augmente-t-elle si ce revenu augmente de 1 000 ?`,
      choix: [r`$8\,924$, puis $+910$`, r`$9\,276$, puis $+910$`, r`$8\,924$, puis $+734$`], bonne: 0,
      pourquoi: [r`$0{,}91 \times 10\,000 - 176 = 9\,100 - 176 = 8\,924$. Une variation de revenu ne joue que sur la pente : $0{,}91 \times 1\,000 = 910$.`,
        r`Erreur de signe : l'ordonnée à l'origine vaut $-176$, il faut la retrancher.`,
        r`L'ordonnée à l'origine ne compte qu'une fois, dans le niveau. Dans une <b>variation</b>, elle s'annule : $\Delta C = 0{,}91 \times \Delta(Y - T)$.`],
      correction: [[r`Consommation prédite.`, r`-176 + 0{,}91 \times 10\,000 = 8\,924`], [r`Variation : seule la pente compte.`, r`0{,}91 \times 1\,000 = 910`]] },
    { id: 're5', notion: 'regression', enonce: r`On veut estimer de combien la consommation change quand le revenu disponible augmente. Comment construire la régression ?`,
      choix: [r`Consommation en variable dépendante, revenu disponible en variable indépendante (en abscisse)`, r`Revenu disponible en variable dépendante, consommation en variable indépendante`, r`Consommation en variable dépendante, placée en abscisse puisqu'on veut l'expliquer`], bonne: 0,
      pourquoi: [r`On explique $C$ par $Y - T$ : $C$ est la variable dépendante (en ordonnée), le revenu la variable indépendante (en abscisse). La pente est alors la PMC.`,
        r`Ce serait expliquer le revenu par la consommation : la pente ne serait plus la variation de $C$ pour un euro de revenu en plus.`,
        r`La variable dépendante se place en <b>ordonnée</b> ; l'abscisse est pour la variable qui sert à l'expliquer.`] },
    { id: 're6', notion: 'regression', enonce: r`Une régression donne $SST = 200$ et $SSE = 40$. Que vaut $r^2$ ?`, choix: ['$0{,}8$', '$0{,}2$', '$5$'], bonne: 0,
      pourquoi: [r`$SSR = SST - SSE = 160$, puis $r^2 = \dfrac{160}{200} = 0{,}8$.`, r`$40 / 200 = 0{,}2$ est la part <b>non</b> expliquée. Le $r^2$ est la part expliquée.`, r`Tu as divisé $SST$ par $SSE$. Un $r^2$ est une part : il ne dépasse jamais 1.`],
      correction: [[r`La variation totale se partage en part expliquée et part non expliquée.`, r`SSR = SST - SSE = 200 - 40 = 160`], [r`Le coefficient de détermination est la part expliquée.`, r`r^2 = \dfrac{SSR}{SST} = \dfrac{160}{200} = 0{,}8`]] },
    { id: 're7', notion: 'regression', enonce: r`Dans une régression, la somme totale des carrés vaut $SST = 120$ et la somme des carrés des erreurs $SSE = 30$. Que valent la somme des carrés de la régression $SSR$ et $r^2$ ?`,
      choix: [r`$SSR = 90$ et $r^2 = 0{,}75$`, r`$SSR = 150$ et $r^2 = 1{,}25$`, r`$SSR = 90$ et $r^2 = 0{,}25$`], bonne: 0,
      pourquoi: [r`$SST = SSR + SSE$, donc $SSR = 120 - 30 = 90$, et $r^2 = SSR / SST = 90 / 120 = 0{,}75$.`,
        r`Tu as additionné SST et SSE. SST est le total : il se découpe en part expliquée (SSR) et part non expliquée (SSE). Un $r^2$ ne dépasse jamais 1.`,
        r`$0{,}25 = SSE / SST$ est la part <b>non</b> expliquée. Le $r^2$ est la part expliquée.`],
      correction: [[r`Décomposition de la variation totale.`, r`SSR = SST - SSE = 120 - 30 = 90`], [r`Coefficient de détermination.`, r`r^2 = \dfrac{90}{120} = 0{,}75`]] },
    { id: 're8', notion: 'regression', enonce: r`Tracés dans l'ordre chronologique, les résidus d'une régression montent et descendent par cycles réguliers autour de zéro. Quelle hypothèse est remise en question ?`,
      choix: ["L'indépendance des erreurs", "L'égalité de variance (homoscédasticité)", 'Aucune, tant que $r^2$ est élevé'], bonne: 0,
      pourquoi: [r`Un comportement cyclique des résidus signifie que les erreurs se suivent et se ressemblent : elles ne sont pas indépendantes.`, r`L'homoscédasticité concerne l'ampleur des résidus, qui ne doit pas grandir ou rétrécir avec $X$. Ici c'est leur enchaînement qui pose problème.`, r`Un $r^2$ élevé n'est pas synonyme d'une bonne régression : il faut regarder les résidus.`] },
    { id: 're9', notion: 'regression', enonce: r`Deux régressions sur des séries temporelles : A a un $r^2$ de 0,95, mais ses résidus forment des cycles réguliers dans le temps ; B a un $r^2$ de 0,60 et ses résidus sont dispersés au hasard autour de zéro. Laquelle respecte le mieux les hypothèses du modèle ?`,
      choix: [r`B : ses résidus ne montrent aucune structure`, r`A : son $r^2$ est bien plus élevé`, r`Aucune : un $r^2$ inférieur à 0,9 suffit à rejeter B`], bonne: 0,
      pourquoi: [r`Les hypothèses se vérifient sur les résidus. Des cycles montrent que les erreurs de A ne sont pas indépendantes ; ceux de B ne montrent pas de problème.`,
        r`Un $r^2$ élevé ne garantit pas une bonne régression : la consommation américaine du TD a un $r^2$ de 0,99 et des résidus qui posent problème.`,
        r`Aucun seuil de $r^2$ ne valide ou ne rejette une régression : un $r^2$ de 0,60 veut dire que la droite explique 60 % de la variation.`] },
    { id: 're10', notion: 'regression', enonce: r`Plusieurs droites passent au milieu d'un même nuage de points. Laquelle est la droite de régression ?`,
      choix: [r`Celle qui rend la plus petite possible la somme des carrés des résidus`, r`Celle dont la somme des résidus vaut zéro`, r`Celle qui passe par le plus grand nombre de points`], bonne: 0,
      pourquoi: [r`C'est le critère des moindres carrés : $b_0$ et $b_1$ minimisent $\sum (Y_i - \hat Y_i)^2$.`,
        r`La droite de régression a bien des résidus de somme nulle, mais une infinité d'autres droites aussi : les grands résidus positifs et négatifs se compensent. Le critère porte sur les <b>carrés</b>.`,
        r`La droite de régression peut ne passer par aucun point : elle résume le nuage, elle ne relie pas des points.`] },
    { id: 're11', notion: 'regression', enonce: r`Sur un graphique, les résidus s'écartent de plus en plus de zéro à mesure que $X$ augmente, en forme d'entonnoir. Quelle hypothèse est en cause ?`,
      choix: ["L'égalité de variance (homoscédasticité)", 'La linéarité', "L'indépendance des erreurs"], bonne: 0,
      pourquoi: [r`La variance des erreurs n'est pas constante : elle augmente avec $X$.`, r`Un défaut de linéarité se voit quand les résidus dessinent une courbe, un arc, au lieu d'une bande plate.`, r`Un défaut d'indépendance se voit à un comportement cyclique des résidus.`] },
    { id: 're12', notion: 'regression', enonce: r`La régression des heures travaillées sur le nombre d'années de démocratie donne $r^2 = 0{,}61$. Cela signifie que :`,
      choix: ['61 % de la variation des heures travaillées est expliquée par la variable indépendante', 'le coefficient de corrélation vaut 0,61', '61 % des pays se trouvent sur la droite'], bonne: 0,
      pourquoi: [r`C'est la définition du coefficient de détermination : la part de la variation de $Y$ expliquée par la droite.`, r`Dans une régression simple, $r^2$ est le <b>carré</b> de la corrélation : ici $\rho = -0{,}78$.`, r`$r^2$ est une part de variation, pas une proportion d'observations.`] },
    { id: 're13', notion: 'regression', enonce: r`La régression $C = -176 + 0{,}91\,(Y - T)$ a été estimée avec des revenus disponibles compris entre 2 000 et 16 000. Que prédit-elle pour un revenu disponible nul, et faut-il s'y fier ?`,
      choix: [r`Une consommation de $-176$, absurde : on sort de l'intervalle des données, la prévision n'est pas fiable`, r`Une consommation de $-176$ : sans revenu, les ménages s'endettent de 176`, r`Une consommation nulle : sans revenu, pas de consommation`], bonne: 0,
      pourquoi: [r`$b_0 = -176$ est la valeur prédite en $Y - T = 0$. Une consommation négative n'a pas de sens : la droite n'est fiable que dans l'intervalle des revenus observés.`,
        r`On ne peut pas interpréter $b_0$ quand $X = 0$ est loin des données : la régression ne dit rien de ce qui se passe sans revenu.`,
        r`La droite ne passe pas par l'origine : en $Y - T = 0$, elle donne $b_0 = -176$, pas 0.`] },
    { id: 're17', notion: 'regression', enonce: r`La droite tracée est la droite de régression de ces quatre points : $\hat Y = 1 + X$. Quel est le résidu du point $(4 ; 3)$ ?`, visuel: visResidu,
      choix: [r`$-2$`, r`$2$`, r`$3$`], bonne: 0,
      pourquoi: [r`Pour $X = 4$, la droite prédit $\hat Y = 5$. Résidu : observé moins prédit, $3 - 5 = -2$. Le point est sous la droite.`,
        r`Tu as calculé prédit moins observé. Le résidu est $Y_i - \hat Y_i$ : il est négatif quand le point est sous la droite.`,
        r`3 est la valeur observée de $Y$. Le résidu est son écart à la valeur prédite.`],
      correction: [[r`Valeur prédite pour $X = 4$.`, r`\hat Y = 1 + 4 = 5`], [r`Résidu : valeur observée moins valeur prédite.`, r`e = 3 - 5 = -2`]] },
    { id: 're14', notion: 'regression', ouverte: true, enonce: r`Dans l'équation de régression $\hat Y = b_0 + b_1 X$, comment interprète-t-on $b_0$ et $b_1$ ? Appliquez à $C = -176 + 0{,}91\,(Y - T)$, où $C$ est la consommation et $Y - T$ le revenu disponible.`,
      modele: r`$b_1$ est la pente : c'est le changement estimé de la valeur moyenne de $Y$ quand $X$ augmente d'une unité. $b_0$ est l'ordonnée à l'origine : la valeur moyenne estimée de $Y$ quand $X$ vaut zéro. Dans l'exemple, $b_1 = 0{,}91$ signifie qu'un dollar de revenu disponible en plus est associé à 0,91 dollar de consommation en plus : c'est une estimation de la propension marginale à consommer. $b_0 = -176$ serait la consommation pour un revenu disponible nul ; cette valeur n'a pas de sens économique car aucun revenu proche de zéro n'a été observé, et une régression ne se lit qu'à l'intérieur de la plage des données. (La diapositive donne l'équation et demande la PMC sans corrigé ; la lecture de $-176$ s'appuie sur le « champ pertinent pour l'interpolation ».)`,
      attendu: [r`$b_1$ : changement estimé de $Y$ pour une unité de $X$ en plus (pente).`, r`$b_0$ : valeur moyenne estimée de $Y$ quand $X = 0$ (ordonnée à l'origine).`, r`$0{,}91$ : estimation de la propension marginale à consommer.`, r`$-176$ : à ne pas interpréter hors de la plage des données observées.`] },
    { id: 're15', notion: 'regression', ouverte: true, enonce: r`Qu'est-ce que le coefficient de détermination $r^2$ ? Un $r^2$ élevé garantit-il une bonne régression ? Appuyez-vous sur l'exemple de la fonction de consommation.`,
      modele: r`Le coefficient de détermination est le rapport entre la somme des carrés de la régression et la somme totale des carrés : $r^2 = SSR / SST$. Il indique quelle part de la variation de $Y$ est expliquée par la droite de régression, c'est-à-dire par la variable indépendante. Un $r^2$ élevé n'est pas synonyme d'une bonne régression. Dans la régression de la consommation américaine sur le revenu disponible, $r^2$ vaut 0,994, mais les résidus montrent un schéma cyclique : l'hypothèse d'indépendance des erreurs est remise en question. Il faut donc toujours examiner les résidus avant de se fier au résultat.`,
      attendu: [r`$r^2 = SSR / SST$ : part de la variation de $Y$ expliquée par la régression.`, r`Un $r^2$ élevé ne suffit pas.`, r`Exemple : $r^2 = 0{,}994$ mais résidus cycliques.`, r`L'hypothèse d'indépendance des erreurs est remise en question ; il faut examiner les résidus.`] },
    { id: 're16', notion: 'regression', ouverte: true, enonce: r`Qu'est-ce qu'un résidu ? À quoi sert un graphique des résidus ?`,
      modele: r`Le résidu d'une observation est la différence entre la valeur observée et la valeur prédite par la droite de régression : $e_i = Y_i - \hat Y_i$. Le graphique des résidus sert à vérifier les hypothèses du modèle linéaire. Si les résidus forment une bande sans forme autour de zéro, la relation est bien linéaire et les erreurs paraissent indépendantes. S'ils dessinent une courbe, la relation n'est pas linéaire. S'ils ont un comportement cyclique, les erreurs ne sont pas indépendantes. S'ils s'écartent de plus en plus, la variance n'est pas constante.`,
      attendu: [r`$e_i = Y_i - \hat Y_i$ : valeur observée moins valeur prédite.`, r`Le graphique sert à vérifier les hypothèses du modèle.`, r`Linéarité : pas de courbe dans les résidus.`, r`Indépendance : pas de comportement cyclique.`] },

    /* ---------- Interprétation des graphiques des TD ---------- */
    // Niveau et taux de croissance
    { id: 'lg1', notion: 'croissance', visuel: visCroisFrQ, enonce: r`Sur ce graphique, le taux de croissance du PIB réel français passe de 2,3 % en 2017 à 1,6 % en 2018. Qu'est-il arrivé au PIB réel en 2018 ?`,
      choix: ["Il a augmenté, mais moins vite qu'en 2017", 'Il a baissé', 'Il est resté au même niveau'], bonne: 0,
      pourquoi: [r`Le taux reste positif : le PIB augmente encore (de 543,1 à 551,7 milliards d’euros). La courbe descend parce que la hausse ralentit.`,
        r`Le PIB ne baisse que si le taux est négatif. Ici la courbe descend mais reste au-dessus de zéro.`,
        r`Un niveau stable correspondrait à un taux de 0 %. Avec +1,6 %, le PIB a augmenté.`] },
    { id: 'lg2', notion: 'croissance', visuel: visCroisFrQ, enonce: r`D'après ce graphique, en quelle année le PIB réel de la France a-t-il le plus baissé ?`,
      choix: ['2020', '2009', '2021'], bonne: 0,
      pourquoi: [r`C'est le point le plus bas, vers −7,6 % : la crise du Covid.`,
        r`En 2009, le PIB baisse aussi, d'environ 2,7 %, mais beaucoup moins qu'en 2020.`,
        r`2021 est le point le plus haut (+6,8 %) : un rebond, pas une baisse. Ne confonds pas le pic et le creux.`] },
    { id: 'lg3', notion: 'croissance', visuel: visCroisFrQ, enonce: r`D'après ce graphique, combien d'années de baisse du PIB réel la France a-t-elle connues de 1981 à 2025 ?`,
      choix: ['3', '5', '2'], bonne: 0,
      pourquoi: [r`Trois points sous zéro : 1993 (−0,4 %), 2009 (−2,7 %) et 2020 (−7,6 %).`,
        r`Tu as compté aussi des années de croissance très faible mais positive, comme 2008 (+0,3 %) ou 2012 (+0,2 %). Un point au-dessus de zéro, même de peu, est une hausse.`,
        r`Tu as oublié 1993 : le point est juste sous zéro (−0,4 %), mais c'est bien une baisse.`] },
    { id: 'lg4', notion: 'lecture', visuel: visPibFrQ, enonce: r`Sur ce graphique du PIB réel de la France, la courbe monte moins vite de 2010 à 2019 que de 1997 à 2007. Qu'en conclure ?`,
      choix: ["Le PIB réel a continué d'augmenter, mais à un rythme plus lent", 'Le PIB réel a baissé de 2010 à 2019', 'La France était en récession de 2010 à 2019'], bonne: 0,
      pourquoi: [r`Une pente plus faible veut dire une hausse plus lente : environ 1,4 % par an de 2010 à 2019, contre environ 2,5 % de 1997 à 2007. Le niveau monte toujours.`,
        r`La courbe monte sur toute la période 2010-2019 : le niveau augmente. Seule sa pente diminue.`,
        r`Une récession est une baisse du PIB réel. Ici, le PIB augmente chaque année de 2010 à 2019.`] },
    // Nominal et réel
    { id: 'lg6', notion: 'pibreel', visuel: visCroissantsQ, enonce: r`Ce graphique reprend l'exercice « croissants et vin » du TD 1 (année de base : l'année 1). De l'année 1 à l'année 2, le PIB nominal passe de 200 à 600 et le PIB réel de 200 à 350. De combien la production a-t-elle augmenté ?`,
      choix: ['De 75 %', 'De 200 %', 'De 71 %'], bonne: 0,
      pourquoi: [r`La production se lit sur le PIB réel : de 200 à 350, soit $150 / 200 = 75\,\%$.`,
        r`C'est la hausse du PIB nominal (de 200 à 600). Elle mélange les quantités et les prix.`,
        r`Environ 71 %, c'est la hausse du déflateur (de 100 à 171), donc des prix, pas de la production.`] },
    { id: 'lg7', notion: 'fred', visuel: visFredPibQ, enonce: r`Ce graphique (TD 2) montre le PIB nominal et le PIB réel de la France depuis 2000. Vers quelle date les deux courbes se croisent-elles, et pourquoi ?`,
      choix: ["Vers 2010 : c'est l'année de base du PIB réel", 'Vers 2020 : la crise sanitaire fait chuter les deux PIB', 'Vers 2008 : la crise financière'], bonne: 0,
      pourquoi: [r`Le PIB réel est en euros de 2010 : cette année-là, il est calculé avec les prix de l'année même, donc égal au PIB nominal.`,
        r`En 2020, les deux courbes plongent ensemble, mais le PIB nominal reste au-dessus du PIB réel : elles ne se croisent pas.`,
        r`En 2008, le PIB nominal est encore sous le PIB réel ; le croisement vient vers 2010. Une crise ne crée pas de croisement : seule l'année de base le fait.`] },
    { id: 'lg8', notion: 'fred', visuel: visFredPibQ, enonce: r`Sur ce graphique, de 2022 à 2026, le PIB nominal passe d'environ 655 à 758 milliards d'euros par trimestre, le PIB réel d'environ 568 à 598. Que traduit l'écart qui se creuse ?`,
      choix: ["Une hausse des prix : l'essentiel de la hausse du PIB nominal vient de l'inflation", 'Une production qui augmente plus vite que les prix', 'Une erreur de mesure : le PIB réel devrait suivre le PIB nominal'], bonne: 0,
      pourquoi: [r`Le PIB réel, à prix constants, gagne environ 5 % (30 / 568) ; le nominal environ 16 % (103 / 655). La différence vient des prix.`,
        r`C'est l'inverse : la production (le réel) progresse beaucoup moins que la valeur en euros courants.`,
        r`Les deux PIB n'ont aucune raison d'évoluer ensemble : le nominal suit aussi les prix, que le réel neutralise.`] },
    { id: 'lg27', notion: 'graphiques', visuel: visSmicQ, enonce: r`Ce graphique du TD 2 donne le salaire minimum américain en dollars courants. Peut-on dire que son pouvoir d'achat a presque doublé entre 1970 et 1980 ?`,
      choix: ['Non : ce sont des montants nominaux, il faudrait les corriger de la hausse des prix', 'Oui : le salaire minimum passe de 1,60 à 3,10 dollars', 'Oui, car le graphique est présenté sans « chart junk »'], bonne: 0,
      pourquoi: [r`Le graphique donne des valeurs nominales. Le pouvoir d'achat est une grandeur réelle : il faut tenir compte des prix, comme pour passer du PIB nominal au PIB réel.`,
        r`Ce sont des dollars de chaque année. Si les prix ont augmenté entre-temps, le salaire achète moins que ce que suggère la courbe.`,
        r`Une présentation claire ne change pas la nature des données : elles restent en dollars courants.`] },
    { id: 'lg26', notion: 'graphiques', visuel: visSmicQ, enonce: r`Sur ce graphique, le salaire minimum américain passe de 1,60 dollar en 1970 à 3,10 dollars en 1980. De combien a-t-il augmenté ?`,
      choix: ["D'environ 94 % : il a presque doublé", 'De 1,50 %', 'De 50 %'], bonne: 0,
      pourquoi: [r`Une hausse de 1,50 dollar rapportée à la valeur de départ : $1{,}5 / 1{,}6 \approx 0{,}94$.`,
        r`1,50 est la variation absolue, en dollars, pas un pourcentage.`,
        r`Pour +50 %, il aurait fallu passer de 1,60 à 2,40 dollars.`] },
    // Total et par habitant
    { id: 'lg11', notion: 'lecture', visuel: visHistoUEQ, enonce: r`Cet histogramme répartit 27 pays européens selon leur PIB par habitant en 2025. Les deux pays au-delà de 130 000 dollars sont l'Irlande et le Luxembourg. Sont-ils les deux plus grandes économies du groupe ?`,
      choix: ['On ne peut pas le dire : le PIB par habitant ne mesure pas la taille de l’économie, qui dépend aussi de la population', 'Oui, puisque leur PIB par habitant est le plus élevé', "Oui, car un histogramme range les pays selon leur PIB total"], bonne: 0,
      pourquoi: [r`Le PIB par habitant divise le total par la population. Un petit pays très riche par habitant peut avoir une économie bien plus petite qu'un grand pays (le Luxembourg compte à peine plus d'un demi-million d'habitants).`,
        r`Un PIB par habitant élevé dit qu'on y produit beaucoup par personne, pas que l'économie est grande.`,
        r`L'histogramme compte des pays par classe de PIB par habitant : chaque pays pèse un, quelle que soit sa taille.`] },
    { id: 'lg12', notion: 'echelles', visuel: visCrosseLog, enonce: r`Cette figure du TD 1 donne le PIB par tête. À la fin de la période, la courbe de la Chine est nettement sous celle du Japon. Peut-on en conclure que la Chine produit moins que le Japon ?`,
      choix: ['Non : le PIB par tête divise la production par la population, très nombreuse en Chine', 'Oui : le PIB par tête mesure la production totale', "Oui, car l'échelle logarithmique compare des totaux"], bonne: 0,
      pourquoi: [r`Le PIB par tête mesure un niveau de vie moyen. La Chine a un PIB par tête environ deux fois plus faible que le Japon, mais une population plus de dix fois plus nombreuse.`,
        r`C'est le PIB total qui mesure la production totale. Le PIB par tête est ce total divisé par la population.`,
        r`L'échelle (linéaire ou logarithmique) change la façon de lire les écarts, pas la nature de la variable : ici, du PIB par tête.`] },
    { id: 'lg13', notion: 'dispersion', visuel: visBoitesQ, enonce: r`Sur ces boîtes à moustaches du TD 3, deux pays apparaissent comme des points isolés au-dessus de la boîte européenne. Que signifient-ils ?`,
      choix: ['Leur PIB par habitant est exceptionnellement élevé par rapport aux autres pays européens', 'Ce sont les deux plus grandes économies européennes', 'Ce sont des erreurs de mesure, à retirer des calculs'], bonne: 0,
      pourquoi: [r`Une valeur isolée est très éloignée du reste de la distribution, ici vers le haut : environ 116 000 et 132 000 dollars par habitant.`,
        r`Le graphique porte sur le PIB par habitant : un pays peut être très riche par habitant et petit en taille totale.`,
        r`Rien ne dit qu'elles sont fausses. Excel les isole pour ne pas allonger la moustache ; elles comptent dans la moyenne, qu'elles tirent vers le haut.`] },
    // Indice base 100
    { id: 'lg14', notion: 'lecture', visuel: visIndiceFrQ, enonce: r`Sur ce graphique, l'indice du PIB réel français (base 100 en 1980) vaut environ 128 en 1990. De combien le PIB réel a-t-il augmenté de 1980 à 1990 ?`,
      choix: ["D'environ 28 %", 'De 128 %', "D'environ 1,28 %"], bonne: 0,
      pourquoi: [r`Depuis la base 100, l'écart se lit directement en pourcentage : $128 - 100 = 28$, soit +28 %.`,
        r`+128 % voudrait dire que le PIB a plus que doublé. Un indice de 128 veut dire 1,28 fois la valeur de 1980.`,
        r`1,28 est le coefficient multiplicateur, pas un pourcentage : la hausse est de 28 %.`] },
    { id: 'lg15', notion: 'lecture', visuel: visIndiceFrQ, enonce: r`Sur ce graphique, l'indice passe d'environ 128 en 1990 à 159 en 2000. De combien le PIB réel a-t-il augmenté de 1990 à 2000 ?`,
      choix: ["D'environ 24 %", 'De 31 %', 'De 59 %'], bonne: 0,
      pourquoi: [r`On rapporte la hausse à la valeur de départ : $31 / 128 \approx 0{,}24$, un peu moins d'un quart.`,
        r`31, ce sont des points d'indice. Ce n'est un pourcentage que si l'on part de 100.`,
        r`59 % est la hausse depuis 1980 (de 100 à 159), pas depuis 1990.`] },
    { id: 'lg16', notion: 'lecture', visuel: visIndiceFrQ, enonce: r`L'indice du PIB réel français vaut 100 en 1980 et environ 217 en 2025. Qu'en déduire ?`,
      choix: ['Le PIB réel a été multiplié par environ 2,2 en 45 ans', 'Le PIB réel de 2025 vaut 217 milliards d’euros', 'Le PIB réel a augmenté de 217 %'], bonne: 0,
      pourquoi: [r`$217 / 100 \approx 2{,}2$ : le PIB réel a un peu plus que doublé, soit environ +117 %.`,
        r`Un indice n'a pas d'unité : il ne donne pas le niveau du PIB, seulement son évolution depuis la base.`,
        r`La hausse est de $217 - 100 = 117\,\%$. Dire 217 % confond l'indice et la variation.`] },
    { id: 'lg17', notion: 'lecture', visuel: visIndiceFrQ, enonce: r`Sur ce graphique, l'indice tombe d'environ 205 en 2019 à 189 en 2020. De combien le PIB réel a-t-il baissé en 2020 ?`,
      choix: ["D'environ 8 %", 'De 16 %', "D'environ 89 %"], bonne: 0,
      pourquoi: [r`$16 / 205 \approx 0{,}08$ : une baisse d'environ 8 % (le fichier donne −7,6 %).`,
        r`16 points d'indice ne sont pas 16 % : on part de 205, pas de 100.`,
        r`$189 - 100 = 89$ mesure la hausse depuis 1980, pas la variation de 2020.`] },
    // Échelle logarithmique
    { id: 'lg18', notion: 'echelles', visuel: visCrosseLin, enonce: r`Sur cette figure du TD 1 à échelle linéaire, les cinq courbes sont presque plates et collées en bas jusqu'en 1800. Que peut-on en conclure ?`,
      choix: ["Les niveaux étaient faibles : l'échelle linéaire écrase leurs différences et leurs variations", 'Le PIB par tête était nul avant 1800', 'Tous les pays avaient le même PIB par tête avant 1800'], bonne: 0,
      pourquoi: [r`À côté des 25 000 dollars de la fin, des niveaux de quelques centaines ou de 1 000 à 2 000 dollars sont écrasés près de zéro : on ne voit plus leurs écarts ni leurs variations. D'où l'échelle logarithmique.`,
        r`Les niveaux sont faibles, pas nuls : de 500 à 2 000 dollars environ selon les pays.`,
        r`Les niveaux différaient : l'Italie autour de 1 500 dollars, le Japon autour de 500. L'échelle linéaire les fait paraître confondus.`] },
    { id: 'lg19', notion: 'echelles', visuel: visCrosseLog, enonce: r`Sur cette échelle logarithmique, la courbe de la Grande-Bretagne monte d'une graduation du milieu des années 1960 au milieu des années 1980. Qu'a fait son PIB par tête ?`,
      choix: ['Il a doublé', 'Il a augmenté de 1 000 dollars', 'Il a augmenté de 1 %'], bonne: 0,
      pourquoi: [r`Une graduation = ×2 : de 8 000 à 16 000 dollars environ.`,
        r`Sur une échelle logarithmique, une graduation n'est pas un montant fixe : en haut du graphique elle représente des milliers de dollars, en bas quelques centaines.`,
        r`Une graduation est un doublement, soit +100 %, pas +1 %.`] },
    { id: 'lg20', notion: 'echelles', visuel: visCrosseLog, enonce: r`Sur cette échelle logarithmique, de 1950 à 1975 environ, quelle courbe est la plus pentue, et qu'est-ce que cela signifie ?`,
      choix: ['Celle du Japon : son PIB par tête a crû au taux le plus élevé', 'Celle de la Grande-Bretagne : c’est le pays le plus riche', "Celle de l'Inde : c'est le pays le plus pauvre"], bonne: 0,
      pourquoi: [r`Sur une échelle logarithmique, la pente mesure le taux de croissance. Le Japon gagne plus de deux graduations en 25 ans : son PIB par tête est multiplié par plus de 4.`,
        r`Être le plus haut, c'est être le plus riche, pas croître le plus vite. La courbe britannique est la plus haute, mais l'une des moins pentues.`,
        r`Être le plus bas, c'est avoir le niveau le plus faible. La courbe de l'Inde est presque plate sur cette période.`] },
    { id: 'lg21', notion: 'echelles', visuel: visLnFrQ, enonce: r`Ce graphique trace le logarithme du PIB réel de la France et, en pointillé, la tendance de 1980-2007 prolongée. Que montre l'écart qui s'ouvre après 2008 ?`,
      choix: ['La croissance est restée plus lente qu’avant 2008 : le PIB ne rattrape pas son ancienne tendance', 'Le PIB baisse chaque année depuis 2008', 'Le taux de croissance est plus élevé après 2008, puisque l’écart grandit'], bonne: 0,
      pourquoi: [r`La courbe monte toujours, mais avec une pente plus faible que la droite : sur un graphique du logarithme, la pente est le taux de croissance.`,
        r`La courbe continue de monter (sauf en 2009 et 2020) : le PIB augmente. Elle monte seulement moins vite que la tendance.`,
        r`L'écart grandit parce que la courbe monte moins vite que la droite : le taux de croissance est plus faible, pas plus élevé.`] },
    { id: 'lg23', notion: 'echelles', visuel: visCrosseLog, enonce: r`Sur cette échelle logarithmique, la courbe de l'Italie est au-dessus de celle de la Grande-Bretagne de l'an 1000 à 1500 environ. Que peut-on dire ?`,
      choix: ["L'Italie avait un PIB par tête plus élevé que la Grande-Bretagne", "L'Italie croissait plus vite que la Grande-Bretagne", 'On ne peut pas comparer des niveaux sur une échelle logarithmique'], bonne: 0,
      pourquoi: [r`L'échelle logarithmique garde l'ordre des valeurs : plus haut veut dire plus riche, ici environ 1 500 dollars contre 800 à 1 100.`,
        r`Le rythme de croissance se lit sur la pente, pas sur la hauteur. Sur cette période, les deux courbes sont presque plates.`,
        r`On le peut : l'ordre des courbes reste celui des niveaux. Ce sont les écarts de hauteur qui changent de sens : ils mesurent des rapports, pas des différences.`] },
    // Axe qui ne part pas de zéro
    { id: 'lg24', notion: 'lecture', visuel: visPibFrQ, enonce: r`Sur ce graphique, la courbe de 2025 est environ quatorze fois plus haut au-dessus du bas du cadre que celle de 1980. Le PIB réel a-t-il été multiplié par 14 ?`,
      choix: ["Non, par un peu plus de 2 : l'axe vertical commence à 250, pas à 0", 'Oui : la hauteur de la courbe est proportionnelle au PIB', 'Non, par environ 3 : il faut lire la pente'], bonne: 0,
      pourquoi: [r`On lit les valeurs sur l'axe : environ 275 en 1980 et 595 en 2025, soit ×2,2. L'axe tronqué grossit les écarts de hauteur.`,
        r`Ce serait vrai seulement si l'axe partait de zéro. Ici, le bas du cadre vaut 250.`,
        r`La pente donne un rythme, pas un rapport entre deux niveaux. Pour le rapport, on divise les deux valeurs lues sur l'axe : $595 / 275 \approx 2{,}2$.`] },
    { id: 'lg25', notion: 'lecture', visuel: visDemoQ, enonce: r`Sur ce nuage du TD 4, le point de la Corée du Sud est plus de cinq fois plus haut au-dessus du bas du cadre que celui de l'Allemagne. Les Sud-Coréens travaillent-ils cinq fois plus ?`,
      choix: ['Non : environ 2 100 heures contre 1 400, à peu près une fois et demie plus', 'Oui : la hauteur des points est proportionnelle aux heures', 'Non : ils travaillent deux fois moins'], bonne: 0,
      pourquoi: [r`L'axe vertical commence à 1 200 heures : on lit les valeurs sur l'axe (2 124 et 1 371 heures), on ne compare pas les hauteurs du dessin.`,
        r`Ce serait vrai seulement si l'axe partait de zéro. Ici, le bas du cadre vaut 1 200 heures.`,
        r`Le point de la Corée du Sud est au-dessus de celui de l'Allemagne : on y travaille davantage.`] },
    // Deux axes
    { id: 'lg28', notion: 'lecture', visuel: visDeuxAxesQ, enonce: r`Sur ce graphique à deux axes (PIB réel à gauche, taux de croissance à droite), les deux courbes se croisent plusieurs fois. Que signifie un croisement ?`,
      choix: ["Rien : les deux courbes n'ont pas la même unité, leur croisement dépend du choix des échelles", 'Le taux de croissance est égal au niveau du PIB', 'Le PIB atteint un maximum'], bonne: 0,
      pourquoi: [r`Le PIB se lit en milliards d’euros sur l'axe de gauche, la croissance en % sur l'axe de droite. Change une des deux échelles, et le croisement change de date.`,
        r`Un niveau en milliards d’euros et un taux en % ne sont pas des grandeurs comparables : ils ne peuvent pas être « égaux ».`,
        r`Un maximum du PIB se lit sur sa seule courbe. Le croisement avec une autre série ne dit rien de son niveau.`] },
    { id: 'lg29', notion: 'lecture', visuel: visDeuxAxesQ, enonce: r`Sur ce graphique à deux axes, en 2020, la courbe de la croissance passe nettement sous le repère « 0 % » de l'axe de droite. Que s'est-il passé ?`,
      choix: ['Le PIB réel a baissé en 2020', 'Le PIB réel est devenu négatif', "Le PIB réel a continué d'augmenter, moins vite"], bonne: 0,
      pourquoi: [r`Sous 0 %, le taux de croissance est négatif : le PIB baisse (−7,6 % selon le fichier). La courbe du PIB, sur l'axe de gauche, plonge la même année.`,
        r`C'est le taux de croissance qui devient négatif, pas le PIB : sur l'axe de gauche, il reste au-dessus de 500 milliards d’euros.`,
        r`Une croissance plus faible mais positive resterait au-dessus du repère 0 %.`] },
    // Moyenne et dispersion
    { id: 'lg31', notion: 'dispersion', visuel: visBoitesQ, enonce: r`Sur ces boîtes à moustaches du TD 3, quelle distribution est la plus dispersée ?`,
      choix: ['Celle des pays européens : la boîte et les moustaches sont bien plus longues', 'Celle des États américains, dont la médiane est plus haute', 'Elles ont la même dispersion, puisque chacune a des points isolés'], bonne: 0,
      pourquoi: [r`La boîte (l'écart interquartile) et les moustaches sont bien plus longues en Europe ; l'écart type le confirme : 24 265 contre 11 341.`,
        r`La médiane indique le centre, pas la dispersion. Une distribution peut être plus haute et plus resserrée : c'est le cas des États américains.`,
        r`Les points isolés ne mesurent pas la dispersion d'ensemble. Il faut comparer la longueur des boîtes et des moustaches.`] },
    { id: 'lg32', notion: 'dispersion', visuel: visBoitesQ, enonce: r`Pour les pays européens, la moyenne (49 139 dollars) dépasse la médiane (46 210). Que montre le graphique pour l'expliquer ?`,
      choix: ['Quelques valeurs très élevées, isolées en haut, tirent la moyenne vers le haut', 'La plupart des pays européens sont au-dessus de la moyenne', 'La distribution est parfaitement symétrique'], bonne: 0,
      pourquoi: [r`La moustache de droite est longue et deux pays sont isolés vers 116 000 et 132 000 dollars : la distribution est étirée vers le haut. La moyenne y est sensible, la médiane beaucoup moins.`,
        r`La médiane, sous la moyenne, partage les pays en deux moitiés : plus de la moitié des pays sont donc sous la moyenne.`,
        r`Une distribution symétrique aurait une moyenne proche de la médiane et des moustaches de même longueur. Ici, le côté droit est bien plus long.`] },
    { id: 'lg33', notion: 'dispersion', visuel: visRegions, enonce: r`Le revenu disponible par habitant des régions françaises a un écart type proche de celui des régions italiennes (environ 5 700 dollars contre 5 400). Que montre pourtant le graphique ?`,
      choix: ["En France, la dispersion vient surtout de deux régions d'outre-mer très en dessous ; les autres régions sont resserrées", 'Les régions italiennes sont toutes plus riches que les régions françaises', 'Les deux distributions ont exactement la même forme'], bonne: 0,
      pourquoi: [r`Mayotte (10 500) et la Guyane (16 300) sont isolées à gauche ; la métropole tient entre 27 600 et 35 600. En Italie, les régions s'étalent régulièrement de 23 200 à 43 600.`,
        r`Faux : la Campanie (23 200) ou la Calabre (23 700) sont sous la plupart des régions françaises, l'Île-de-France (35 600) au-dessus de la plupart des régions italiennes.`,
        r`Un même écart type peut cacher des formes très différentes : deux valeurs extrêmes d'un côté, ou un étalement régulier de l'autre.`] },
    { id: 'lg34', notion: 'centre', visuel: visRegions, enonce: r`Pour les régions françaises, la moyenne (environ 27 700 dollars) est inférieure à la médiane (environ 30 000). Pourquoi, d'après le graphique ?`,
      choix: ['Deux valeurs très basses, Mayotte et la Guyane, tirent la moyenne vers le bas', 'La plupart des régions sont sous la moyenne', 'La médiane est toujours supérieure à la moyenne'], bonne: 0,
      pourquoi: [r`La moyenne utilise toutes les valeurs : deux régions très en dessous suffisent à la faire baisser. La médiane, valeur du milieu, ne bouge presque pas.`,
        r`C'est l'inverse : 12 régions sur 18 sont au-dessus de 27 700 dollars.`,
        r`Non : avec quelques valeurs très élevées, comme pour les pays européens, la moyenne passe au-dessus de la médiane. Tout dépend du côté des valeurs extrêmes.`] },
    { id: 'lg35', notion: 'graphiques', visuel: visHistoUEQ, enonce: r`Dans cet histogramme du PIB par habitant de 27 pays européens (TD 2), quelle classe contient le plus de pays ?`,
      choix: ['De 20 000 à 30 000 dollars', 'De 30 000 à 40 000 dollars', 'À partir de 130 000 dollars'], bonne: 0,
      pourquoi: [r`C'est la barre la plus haute : 8 pays, dont la Grèce, la Hongrie et la Pologne. C'est la classe modale.`,
        r`Cette classe compte 6 pays : c'est la deuxième.`,
        r`Ces deux barres isolées ne comptent qu'un pays chacune (l'Irlande, le Luxembourg) : elles se remarquent, mais elles sont basses.`] },
    { id: 'lg36', notion: 'centre', visuel: visHistoUEQ, enonce: r`Pour ces 27 pays, la moyenne du PIB par habitant vaut environ 49 300 dollars et la médiane 38 600. Que montre l'histogramme ?`,
      choix: ['Une distribution étirée vers la droite : quelques pays très riches tirent la moyenne vers le haut', 'Une distribution symétrique', 'La plupart des pays dépassent la moyenne'], bonne: 0,
      pourquoi: [r`Beaucoup de pays entre 20 000 et 40 000 dollars, puis une longue queue à droite jusqu'à l'Irlande et au Luxembourg : ces valeurs gonflent la moyenne, pas la médiane.`,
        r`Une distribution symétrique aurait une moyenne proche de la médiane, et pas de barres isolées d'un seul côté.`,
        r`Seuls 9 pays sur 27 dépassent 49 300 dollars : la majorité est en dessous.`] },
    // Corrélation et causalité
    { id: 'lg37', notion: 'correlation', visuel: visDemoQ, enonce: r`Ce nuage du TD 4 croise, pour 19 pays, le nombre d'années de démocratie (abscisse) et les heures travaillées par an (ordonnée). Quel coefficient de corrélation lui correspond ?`,
      choix: [r`$-0{,}78$`, r`$0{,}78$`, r`$-0{,}08$`], bonne: 0,
      pourquoi: [r`Le nuage descend nettement et reste assez serré autour de la droite : relation négative forte. Le TD trouve $\rho \approx -0{,}78$.`,
        r`La force est plausible, pas le signe : un nuage qui descend vers la droite correspond à une corrélation négative.`,
        r`Une corrélation proche de zéro donnerait un nuage sans direction. Ici, la tendance à la baisse est nette.`] },
    { id: 'lg38', notion: 'correlation', visuel: visDemoQ, enonce: r`Quelle conclusion ce nuage permet-il de tirer ?`,
      choix: ['Les pays démocratiques depuis longtemps sont, en moyenne, ceux où l’on travaille le moins', 'Devenir démocratique fait baisser le temps de travail', 'Travailler moins rend un pays plus démocratique'], bonne: 0,
      pourquoi: [r`Le nuage montre une association : plus d'années de démocratie vont, en moyenne, avec moins d'heures. Il ne dit pas pourquoi.`,
        r`C'est une lecture causale, que la corrélation ne prouve pas : un troisième facteur, le niveau de richesse par exemple, peut agir sur les deux.`,
        r`C'est la causalité inverse, tout aussi impossible à établir avec ce seul nuage.`] },
    { id: 'lg39', notion: 'regression', visuel: visDemoQ, enonce: r`La droite de régression de ce nuage s'écrit à peu près $\hat H = 2\,163 - 6{,}9\,A$, où $H$ est le nombre d'heures travaillées par an et $A$ le nombre d'années de démocratie. Comment lire $-6{,}9$ ?`,
      choix: ['Une année de démocratie de plus va de pair, en moyenne, avec environ 6,9 heures travaillées de moins par an', 'La démocratie réduit le temps de travail de 6,9 % par an', 'Chaque pays travaille 6,9 heures de moins chaque année'], bonne: 0,
      pourquoi: [r`$b_1 \approx -6{,}9$ est la variation estimée de $H$ quand $A$ augmente de 1. C'est une association moyenne entre pays.`,
        r`La pente est en heures par année de démocratie, pas en pourcentage. Et elle ne prouve pas un effet causal.`,
        r`Les données sont une photo de 19 pays à une date : la pente compare des pays entre eux, elle ne décrit pas une évolution dans le temps.`] },
    { id: 'lg40', notion: 'correlation', visuel: visStress, enonce: r`Ce nuage du TD 2 croise la variation de l'indice de stress et celle du taux de chômage des États américains entre 2007 et 2010. Que montre-t-il ?`,
      choix: ['Une relation positive mais faible : les points sont très dispersés autour de la droite', 'Une relation négative forte', 'Aucune relation, puisque des points sont loin de la droite'], bonne: 0,
      pourquoi: [r`La droite monte (relation positive), mais le nuage est très étalé : le TD donne $\rho = 0{,}30$.`,
        r`La droite d'ajustement monte vers la droite : la relation est positive. Et le nuage est trop dispersé pour une relation forte.`,
        r`Des points éloignés n'annulent pas la relation, ils l'affaiblissent. Le nuage a bien une direction, vers le haut.`] },
    { id: 'lg41', notion: 'correlation', visuel: visStress, enonce: r`Dans ce nuage, le Nevada est le point le plus haut. Que peut-on en dire ?`,
      choix: ["C'est l'État où le chômage a le plus augmenté entre 2007 et 2010", "C'est l'État où le stress a le plus augmenté", "C'est l'État où le taux de chômage était le plus élevé en 2010"], bonne: 0,
      pourquoi: [r`L'axe vertical mesure la <b>variation</b> du taux de chômage : le Nevada est le plus haut, environ +9 points. Sur la version française de la figure (TD 4), les libellés sont intervertis : lis toujours les axes.`,
        r`Le stress est en abscisse : sa plus forte hausse est le point le plus à droite (l'Idaho).`,
        r`Le graphique donne des variations entre 2007 et 2010, pas des niveaux. Un État peut avoir la plus forte hausse sans avoir le chômage le plus élevé.`] },
    { id: 'lg49', notion: 'regression', visuel: visConsoUSQ, enonce: r`Sur ce nuage du TD 4, les points sont presque tous sur la droite ($r^2 \approx 0{,}99$). Peut-on en conclure que le revenu cause la consommation ?`,
      choix: ['Non : la consommation agit aussi sur le revenu, et les résidus ne sont pas indépendants', 'Oui : un $r^2$ proche de 1 prouve la causalité', "Oui, car le revenu est sur l'axe horizontal"], bonne: 0,
      pourquoi: [r`Une forte corrélation reste une association. Quand on consomme plus, les entreprises produisent et distribuent plus de revenus : c'est la causalité inverse de l'unité 14. Et les résidus suivent des cycles.`,
        r`Le $r^2$ mesure la part de la variation de $Y$ expliquée par la droite, pas un lien de cause à effet.`,
        r`Le choix des axes est une convention de présentation : mettre une variable en abscisse ne la rend pas cause de l'autre.`] },
    { id: 'lg48', notion: 'regression', visuel: visConsoUSQ, enonce: r`Ce nuage donne la consommation et le revenu disponible réels des États-Unis, un point par année (1959-2025), avec la droite de régression. Quelle propension marginale à consommer sa pente suggère-t-elle ?`,
      choix: ['Environ 0,9', 'Environ 9', 'Environ 0,1'], bonne: 0,
      pourquoi: [r`Quand le revenu disponible augmente de 10 000, la consommation lue sur la droite augmente d'environ 9 000. La régression du TD donne 0,91.`,
        r`Une propension marginale à consommer est comprise entre 0 et 1 : 9 voudrait dire consommer 9 dollars par dollar de revenu en plus.`,
        r`0,1 est à peu près la part d'un dollar supplémentaire qui n'est pas consommée, pas la propension à consommer.`] },
    // Dates de pic et de creux
    { id: 'lg42', notion: 'fred', visuel: visFredChomageQ, enonce: r`Sur ce graphique FRED du TD 2, quand le taux de chômage atteint-il son niveau le plus élevé ?`,
      choix: ['Vers 2013-2015', 'En 2020, pendant la chute du PIB', 'En 2009, pendant la récession'], bonne: 0,
      pourquoi: [r`La courbe du chômage culmine vers 10,5 % de 2013 à 2015, plusieurs années après la récession de 2008-2009.`,
        r`En 2020, le chômage mesuré bouge peu (entre 7 et 9 % environ) malgré la chute du PIB : ce n'est pas son maximum.`,
        r`En 2009, le chômage monte (de 7 % à 9 % environ), mais il continue ensuite à grimper : le pic vient plus tard.`] },
    { id: 'lg43', notion: 'regression', visuel: visResidusQ, enonce: r`Ce graphique trace les résidus trimestriels $e = C - \hat C$ de la régression de la consommation sur le revenu disponible (États-Unis). Quand se trouve le résidu le plus négatif, et que signifie-t-il ?`,
      choix: ['Au 2e trimestre 2020 : la consommation observée est très en dessous de ce que prédit le revenu', 'Au 2e trimestre 2020 : la consommation observée dépasse largement la prévision', 'Vers 2005 : la droite y prédit mal la consommation'], bonne: 0,
      pourquoi: [r`Le point le plus bas, vers −3 000 : $C < \hat C$. La consommation s'effondre alors que le revenu disponible, soutenu par les aides publiques, augmente.`,
        r`Un résidu négatif veut dire observé < prédit. Le pic vers le haut de la diapositive vient d'un tracé avec le signe inverse.`,
        r`Vers 2005, les résidus sont positifs (autour de +500) : c'est un sommet, pas le creux.`] },

    /* ---------- Questions ouvertes d'analyse de graphique (style de l'annale) ---------- */
    { id: 'lgo1', notion: 'croissance', ouverte: true, visuel: visCroisFrQ, enonce: r`Le graphique donne le taux de croissance annuel du PIB réel de la France de 1981 à 2025 (TD 1). Décrivez son évolution, puis expliquez ce qui est arrivé au niveau du PIB en 2009, en 2020 et en 2021.`,
      modele: r`Le graphique représente le taux de croissance annuel du PIB réel français, c'est-à-dire la variation en % de la production à prix constants d'une année sur l'autre. Sur l'ensemble de la période, il est presque toujours positif, le plus souvent entre 1 et 3 % : le PIB réel augmente, il est multiplié par 2,2 en 45 ans. Il tend toutefois à baisser : plus de 4 % en 1988-1989 et en 2000, le plus souvent moins de 2 % après 2010. Trois années seulement sont négatives : 1993 (−0,4 %), 2009 (−2,7 %, crise financière) et 2020 (−7,6 %, crise du Covid) ; ces années-là, le niveau du PIB baisse. En 2021, le taux de +6,8 % est un rebond : le PIB remonte, mais reste sous son niveau de 2019. Une croissance qui ralentit n'est donc pas une baisse : seul un taux négatif fait reculer le PIB.`,
      attendu: [r`Identifier la variable : un taux de croissance annuel du PIB réel (en %), pas un niveau.`, r`Tendance chiffrée : taux presque toujours positif, souvent entre 1 et 3 %, plus faible après 2010.`, r`Ruptures datées : 1993, 2009 (−2,7 %), 2020 (−7,6 %) ; rebond de 2021 (+6,8 %).`, r`Niveau : il baisse seulement quand le taux est négatif ; 2021 reste sous le niveau de 2019.`] },
    { id: 'lgo2', notion: 'fred', ouverte: true, visuel: visFredPibQ, enonce: r`Le graphique (TD 2, FRED) représente le PIB nominal et le PIB réel de la France depuis 2000. Expliquez pourquoi les deux courbes se croisent vers 2010. Quelles conséquences tirer de l'écart qui se creuse après 2021 ?`,
      modele: r`Le PIB nominal valorise la production aux prix de chaque année ; le PIB réel la valorise aux prix d'une année de base, ici 2010 (euros chaînés de 2010). En 2010, les deux calculs utilisent les mêmes prix : les deux PIB sont égaux et les courbes se croisent. Avant 2010, les prix étaient plus bas qu'en 2010 : le nominal est sous le réel ; après, ils sont plus hauts : le nominal passe au-dessus. Après 2021, l'écart se creuse vite : de 2022 à 2026, le PIB nominal gagne environ 16 % (de 655 à 758 milliards par trimestre) mais le PIB réel seulement 5 % (de 568 à 598). L'essentiel de la hausse du nominal vient donc des prix : c'est la poussée d'inflation. Pour juger de la croissance de la production, il faut regarder le PIB réel.`,
      attendu: [r`Définir PIB nominal (prix courants) et PIB réel (prix d'une année de base).`, r`Croisement l'année de base (2010) : mêmes prix, donc même valeur.`, r`Avant : nominal sous le réel (prix plus bas) ; après : au-dessus.`, r`Après 2021 : nominal +16 % environ contre +5 % pour le réel : la différence vient de l'inflation.`] },
    { id: 'lgo3', notion: 'echelles', ouverte: true, visuel: visCrosseLog, enonce: r`La figure du TD 1 donne le PIB par tête de cinq pays depuis l'an 1000, sur une échelle logarithmique. Comparez leurs trajectoires. Expliquez pourquoi on utilise ici une échelle logarithmique plutôt qu'une échelle linéaire.`,
      modele: r`Pendant des siècles, les cinq courbes sont presque plates, entre 500 et 2 000 dollars par tête environ : il n'y a pratiquement pas de croissance. Puis elles se redressent, mais pas en même temps : la Grande-Bretagne décolle la première, dès le XVIIIe siècle ; le Japon et l'Italie vers 1900 ; la Chine et l'Inde après 1950, la Chine surtout après 1980. Les retardataires croissent ensuite plus vite : de 1950 à 1975, la pente du Japon est la plus forte, et il rejoint presque la Grande-Bretagne. À la fin, les écarts restent grands : environ 25 000 dollars pour la Grande-Bretagne, 4 000 pour l'Inde. Sur une échelle linéaire, les niveaux anciens sont écrasés près de zéro et les courbes récentes paraissent verticales. Sur une échelle logarithmique, une même hauteur correspond à un même rapport : une droite signale un taux de croissance constant, et la pente permet de comparer les taux des pays.`,
      attendu: [r`Longue stagnation avant le décollage, puis courbes qui se redressent (« crosse de hockey »).`, r`Décollages décalés et datés : Grande-Bretagne d'abord, Japon et Italie vers 1900, Chine et Inde après 1950.`, r`Comparaison des pentes (taux) et des hauteurs (niveaux), avec des ordres de grandeur.`, r`Échelle logarithmique : même hauteur = même rapport ; droite = taux constant ; elle rend lisibles des données qui croissent très vite.`] },
    { id: 'lgo4', notion: 'dispersion', ouverte: true, visuel: visBoitesQ, enonce: r`Les boîtes à moustaches (TD 3) résument le PIB par habitant de 43 pays européens et de 50 États américains. Comparez les deux distributions : centre, dispersion et asymétrie.`,
      modele: r`Chaque boîte va du premier au troisième quartile, le trait intérieur marque la médiane, les moustaches les valeurs extrêmes non isolées. Les États américains sont plus riches : médiane d'environ 60 000 dollars contre 46 000 en Europe, moyenne de 61 769 contre 49 139. Les pays européens sont beaucoup plus dispersés : leur boîte (environ 35 000 à 62 000) et leurs moustaches sont bien plus longues que celles des États-Unis (environ 54 000 à 68 500), et l'écart type est plus de deux fois plus grand (24 265 contre 11 341). Enfin, la distribution européenne est asymétrique : la moustache du haut est longue et deux pays sont isolés vers 116 000 et 132 000 dollars, ce qui place la moyenne nettement au-dessus de la médiane. L'Europe réunit donc des pays aux niveaux de vie très différents, les États-Unis des États plus homogènes.`,
      attendu: [r`Centre : médiane et moyenne plus élevées aux États-Unis.`, r`Dispersion : boîte, moustaches et écart type bien plus grands en Europe.`, r`Asymétrie : valeurs isolées en haut en Europe, moyenne au-dessus de la médiane.`, r`Conclusion : pays européens bien plus hétérogènes que les États américains.`] },
    { id: 'lgo5', notion: 'correlation', ouverte: true, visuel: visDemoQ, enonce: r`Le nuage de points (TD 4) croise, pour 19 pays, le nombre d'années de démocratie et les heures travaillées par an. Décrivez la relation, puis concluez : peut-on affirmer que la démocratie réduit le temps de travail ?`,
      modele: r`Chaque point est un pays : le nombre d'années pendant lesquelles il a été très démocratique (jusqu'en 2015) en abscisse, les heures travaillées par an (2014) en ordonnée. Le nuage descend : le Mexique et la Corée du Sud, démocraties récentes, travaillent plus de 2 100 heures, l'Allemagne moins de 1 400. La relation est linéaire, négative et forte : la covariance vaut environ −4 317 et la corrélation −0,78 ; la droite de régression, de pente −6,9 heures par année de démocratie, explique 61 % de la variation ($r^2 = 0{,}61$). En revanche, on ne peut pas conclure à une causalité : une corrélation mesure une association. Un troisième facteur, comme le niveau de richesse, peut agir sur les deux, et la relation est sensible à la définition de l'indice de démocratie, dont certains scores ont baissé en 2016.`,
      attendu: [r`Décrire : relation négative, avec des exemples chiffrés lus sur le graphique.`, r`Mesurer : $\rho \approx -0{,}78$, relation linéaire forte ; $r^2 = 0{,}61$ ou pente d'environ −6,9 heures.`, r`Conclure : association, pas causalité (troisième facteur, causalité inverse).`, r`Prudence sur la définition des variables (indice de démocratie).`] },
    { id: 'lgo6', notion: 'regression', ouverte: true, visuel: visResidusQ, enonce: r`Le graphique représente les résidus de la régression de la consommation américaine sur le revenu disponible (TD 4), dont le $r^2$ vaut 0,99. Expliquez ce que montre ce graphique. Concluez sur le dilemme : faut-il se fier à cette régression ?`,
      modele: r`Le résidu est l'écart entre la consommation observée et la consommation prédite par la droite, $e = C - \hat C$. Si le modèle était bon, les résidus formeraient une bande sans forme autour de zéro. Ici, ils dessinent de longues vagues : positifs jusqu'au milieu des années 1960, presque tous négatifs de la fin des années 1960 au début des années 1990, positifs ensuite jusque vers 2011. Un résidu dépend donc du précédent : l'hypothèse d'indépendance des erreurs est remise en question. En 2020, le résidu plonge vers −3 000 : la consommation s'effondre alors que le revenu disponible, soutenu par les aides, augmente. Le dilemme : un $r^2$ de 0,99 semble montrer un ajustement presque parfait, mais un $r^2$ élevé n'est pas synonyme d'une bonne régression. La pente de 0,91 donne un ordre de grandeur de la PMC, à manier avec prudence : il vaut mieux régresser la consommation sur le revenu de la période précédente, et disposer d'une variation indépendante du revenu.`,
      attendu: [r`Définir le résidu : observé moins prédit.`, r`Décrire le schéma cyclique des résidus, avec des dates.`, r`Conséquence : hypothèse d'indépendance des erreurs remise en question.`, r`Conclusion : un $r^2$ élevé ne suffit pas ; estimation de la PMC à prendre avec prudence.`] },
    { id: 'dur1', notion: 'lecture', enonce: r`Un indice base 100 en 2010 vaut 80 en 2000 et 120 en 2020. De combien la variable a-t-elle augmenté de 2000 à 2020 ?`, choix: ['De 50 %', 'De 40 %', 'De 20 %'], bonne: 0,
      pourquoi: [r`Un indice garde les évolutions : $\dfrac{120}{80} = 1{,}5$, soit +50 %.`,
        r`40 est la variation en <b>points d'indice</b>. Comme on ne part pas de 100, il faut la rapporter à la valeur de départ : $40 / 80$.`,
        r`$120 - 100$ mesure l'évolution depuis 2010, l'année de base, pas depuis 2000.`],
      correction: [[r`Rapport des deux valeurs de l'indice.`, r`\dfrac{120}{80} = 1{,}5`], [r`Taux de croissance.`, r`1{,}5 - 1 = 50\,\%`]] },
    { id: 'dur2', notion: 'lecture', enonce: r`Le pays A a un PIB de 2 000 milliards de dollars et 50 millions d'habitants ; le pays B un PIB de 600 milliards et 10 millions d'habitants. Quel pays a le niveau de vie moyen le plus élevé ?`,
      choix: [r`B : 60 000 dollars par habitant, contre 40 000 pour A`, r`A : son PIB est plus de trois fois plus grand`, r`A : 40 000 dollars par habitant, contre 6 000 pour B`], bonne: 0,
      pourquoi: [r`Le niveau de vie moyen se mesure par le PIB par habitant : $2\,000 / 50 = 40$ milliers de dollars pour A, $600 / 10 = 60$ milliers pour B.`,
        r`Le PIB total mesure la taille de l'économie, pas le niveau de vie : A a aussi cinq fois plus d'habitants.`,
        r`Erreur d'unité pour B : 600 milliards divisés par 10 millions font 60 000 dollars, pas 6 000.`],
      correction: [[r`Pays A.`, r`\dfrac{2\,000 \text{ milliards}}{50 \text{ millions}} = 40\,000`], [r`Pays B.`, r`\dfrac{600 \text{ milliards}}{10 \text{ millions}} = 60\,000`]] },
    { id: 'dur3', notion: 'lecture', enonce: r`Sur un graphique à deux axes, le PIB réel est lu à gauche et son taux de croissance à droite. En 2023, la courbe du taux de croissance descend fortement mais reste au-dessus du repère « 0 % ». Que fait le PIB réel en 2023 ?`,
      choix: [r`Il augmente, mais nettement moins vite que l'année précédente`, r`Il baisse fortement`, r`Il baisse légèrement, sans récession`], bonne: 0,
      pourquoi: [r`Un taux de croissance positif veut dire que le PIB augmente ; un taux qui baisse veut dire qu'il augmente moins vite.`,
        r`C'est confondre le niveau et le taux de croissance : une courbe de croissance qui descend ne signifie pas un PIB qui baisse, tant qu'elle reste positive.`,
        r`Le PIB ne baisse que si le taux de croissance passe <b>sous</b> zéro.`] },
  ],
};
