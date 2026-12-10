// Unité 15 de CORE : inflation, chômage et politique monétaire (séances 14 et 15).
// Source : les 37 diapositives du prof (font foi), dans leur ordre : A. Introduction, B. Inflation, C. La courbe de Phillips,
// D. Politique monétaire. Le manuel ne sert plus que d'appui court (signalé dans le texte quand c'est le cas).
import { fr, nb, tirer, entier, serie } from '../../outils.js';
const r = String.raw;

// Nombre avec son signe, pour les lectures de graphiques : +2 / −0,5 / 0.
const signe = (v, d = 1) => (Math.abs(v) < .05 ? '0' : (v > 0 ? '+' : '−') + nb(Math.abs(v), d));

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

// Choix du décideur (diapositive « Choisir les taux d'inflation ») : courbe de Phillips convexe, nulle à U = 6 %, 5 % à U = 3 % (point C).
// Courbes d'indifférence : ellipses autour de F (plein emploi N = 100, inflation 2 %), celle de niveau 1 tangente en C.
const CP_CHOIX = N => 5 / 3 * (N - 94) + .1 * (N - 94) * (N - 97);
const PENTE_C = 5 / 3 + .3, IND_A2 = 9 * (1 + 1 / PENTE_C), IND_B2 = PENTE_C * IND_A2;
const INDIFF = (N, k, s) => { const u = 1 - (N - 100) ** 2 / (IND_A2 * k * k); return u < 0 || N > 100 ? NaN : 2 + s * k * Math.sqrt(IND_B2 * u); };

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
    { f: entre([[4.8, 6.5], [5.5, 4.9], [6.1, 3.5]]), nom: 'CP début 1970', nomEn: .2 },
    { f: entre([[5.6, 10.1], [7, 8.5], [8.6, 6.8]]), nom: 'CP fin des années 1970', nomEn: .74 },
    { f: entre([[4.3, 3.05], [7, 2.1], [9.7, 1.5]]), nom: 'CP fin 1990-2010', nomEn: .66 },
  ],
  lecture: () => r`Un point par année : le chômage en abscisse, l'inflation en ordonnée. Les traits sont les courbes de Phillips ajustées (CP)<small>${SOURCE_US}. Courbes relevées sur la figure.</small>`,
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
  lecture: () => r`A : chômage de 6 %. B et C : chômage de 3 %<small>Modèle de la diapositive « Le rôle des anticipations » : écart de négociation de 2 % à 3 % de chômage.</small>`,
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
        { titre: 'Le contexte de cette unité',
          texte: r`<p class="idee">Les fluctuations du PIB ne font pas que changer le chômage : elles affectent aussi les prix. Les gouvernements stabilisent l'économie par la politique budgétaire (dépenses, fiscalité : unité 14) ; ici, on ajoute la banque centrale et sa politique monétaire.</p>
            <p>Trois questions guident l'unité :</p>
            <ul><li>Quels sont les facteurs qui influencent le niveau des prix dans une économie ?</li>
            <li>Quel est le niveau idéal d'inflation, et comment les banques centrales y parviennent-elles ?</li>
            <li>Comment les banques centrales réagissent-elles différemment aux chocs du côté de l'offre et de la demande ?</li></ul>
            <div class="regle"><b>L'arbitrage.</b> Quand le chômage baisse, l'inflation tend à monter ; quand l'inflation baisse, le chômage tend à monter. Les décideurs doivent choisir entre les deux.</div>
            <p class="note">Les diapositives disent tantôt « demande globale » (DG), tantôt « demande agrégée » : c'est la même chose.</p>`,
          visuel: { type: 'schema', forme: 'etapes', titre: 'Le plan des diapositives', items: [
            { nom: r`A. Introduction`, detail: r`Inflation : causes et effets ; l'arbitrage entre inflation et chômage ; la politique monétaire face aux chocs ; le rôle des anticipations.` },
            { nom: r`B. Inflation`, detail: r`Inflation, zéro inflation, déflation, désinflation, taux d'intérêt réel. Ce qui ne va pas avec l'inflation et avec la déflation. Les causes de l'inflation.` },
            { nom: r`C. La courbe de Phillips`, detail: r`Inflation et emploi, écart de négociation, choix du décideur (MRS = MRT), courbe qui se déplace, anticipations, chocs d'offre.` },
            { nom: r`D. Politique monétaire`, detail: r`Les quatre canaux de transmission, le raisonnement à rebours, les limites (plancher zéro, QE, zone euro), les chocs de demande, le ciblage de l'inflation, les contraintes de capacité.` },
          ] } },
        { titre: 'Inflation : concepts clés',
          texte: r`<p class="idee">Quatre mots proches, quatre situations. Demande-toi toujours ce qui bouge : le <b>niveau</b> des prix ou le <b>taux</b> d'inflation.</p>
            <div class="regle"><ul><li><b>Inflation</b> : augmentation du niveau général des prix.</li>
            <li><b>Zéro inflation</b> : un niveau des prix constant d'une année sur l'autre.</li>
            <li><b>Déflation</b> : une baisse du niveau général des prix.</li>
            <li><b>Désinflation</b> : une baisse du taux d'inflation.</li></ul></div>
            <p>Une image pour retenir : le niveau des prix est la <b>distance parcourue</b> par une voiture, le taux d'inflation est sa <b>vitesse</b>.</p>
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
            <p>Et l'inverse : un taux qui remonte de −2 % à −0,5 % reste négatif. Les prix baissent encore (déflation), seulement moins vite.</p>`,
          visuel: { type: 'suite', n: [0, 7], y: [95, 130], choisi: 3,
            u: n => PRIX_DESINF[n],
            lecture: ({ n, u }) => (n === 0 ? r`Année 0 : indice des prix = 100<small>Point de départ.</small>`
              : r`Année ${n} : inflation de ${TAUX_DESINF[n]} %, indice des prix ≈ ${nb(u, 1)}<small>${TAUX_DESINF[n] > 0 ? 'Le taux baisse (désinflation), le niveau des prix monte encore.' : 'Inflation nulle : le niveau des prix cesse de monter, il ne baisse pas.'}</small>`) } },
        { titre: 'Taux d\'intérêt nominal et taux d\'intérêt réel',
          texte: r`<p class="idee">L'inflation ronge ce que rapporte un prêt. Pour savoir ce qu'un prêt rapporte vraiment, on retire l'inflation.</p>
            <ul><li><b>Taux d'intérêt nominal</b> : le taux affiché par les banques, non corrigé de l'inflation.</li>
            <li><b>Taux d'intérêt réel</b> : le taux corrigé de l'inflation. Il mesure combien de <b>biens</b> en plus on obtient demain en renonçant à des biens aujourd'hui.</li></ul>
            <div class="regle"><b>L'équation de Fisher</b> (diapositive « concepts clés ») : $$\text{taux d'intérêt réel} = \text{taux d'intérêt nominal} - \text{taux d'inflation}$$ En lettres : $r = i - \pi$. Quand on regarde l'année qui vient, on prend l'inflation <b>anticipée</b> $\pi^{e}$ : c'est ce que fait la banque centrale (partie D).</div>`,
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
        { titre: 'Qu\'est-ce qui ne va pas avec l\'inflation ?',
          texte: r`<p class="idee">L'inflation redistribue (des créanciers vers les emprunteurs, des revenus fixes vers les autres) et, quand elle est élevée, elle fait fonctionner l'économie moins bien.</p>
            <ul><li><b>Revenu nominal fixe</b> (par exemple les retraités) : une inflation plus élevée signifie une valeur réelle du revenu plus faible.</li>
            <li><b>Dette</b> : l'inflation réduit la valeur réelle de la dette. C'est bon pour les <b>emprunteurs</b>, mauvais pour les <b>créanciers</b>.</li></ul>
            <p>Un taux d'inflation <b>élevé</b> fait que l'économie fonctionne moins bien : une inflation élevée est souvent <b>volatile</b>, d'où de l'<b>incertitude</b>.</p>
            <ul><li>Il est plus difficile pour les producteurs de faire la distinction entre les variations des <b>prix relatifs</b> (le prix d'un bien par rapport aux autres) et l'inflation : le prix de mon produit monte-t-il parce qu'il est plus demandé, ou parce que tout monte ?</li>
            <li><b>Coûts de menu</b> : les entreprises doivent mettre à jour leurs prix plus fréquemment.</li></ul>`,
          visuel: { type: 'schema', forme: 'colonnes', items: [
            { nom: 'Gagnants', points: [r`Les emprunteurs qui ont une dette nominale`, r`Exemple : un emprunt immobilier à taux nominal fixe`, r`La dette reste la même en euros, mais pèse moins en termes réels`] },
            { nom: 'Perdants', points: [r`Les créanciers à taux nominal fixe (banques, épargnants)`, r`Ceux dont le revenu nominal est fixe (retraités)`, r`Ce qu'ils reçoivent achète moins de biens et services`] },
          ] } },
        { titre: 'Qu\'est-ce qui ne va pas avec la déflation ?',
          texte: r`<p class="idee">La déflation pourrait avoir des conséquences encore plus dramatiques qu'une inflation élevée.</p>
            <ul><li><b>Report de la consommation</b> : lorsque les prix baissent, les ménages reportent leurs achats (en particulier de <b>biens durables</b>), parce qu'ils s'attendent à ce que les biens soient moins chers à l'avenir. Cela s'apparente à un <b>choc négatif sur la demande globale</b>.</li>
            <li><b>Fardeau réel de la dette</b> : la déflation alourdit le poids réel de la dette, ce qui peut amener les ménages à réduire leur consommation pour retrouver leur <b>richesse cible</b>.</li></ul>
            <p>Clique sur les étapes du cercle vicieux.</p>
            <div class="regle"><b>Alors, quel niveau d'inflation viser ?</b> Les banques centrales visent généralement <b>2 %</b> (partie D). Pas 0 % : un peu d'inflation laisse au taux d'intérêt réel la possibilité de descendre sous zéro en récession (voir le plancher zéro), et permet aux salaires réels de baisser sans baisse des salaires nominaux.</div>
            <p class="note">Ces deux raisons viennent du manuel : les diapositives posent la question du « niveau idéal d'inflation » et donnent la cible de 2 %, sans détailler pourquoi.</p>`,
          visuel: { type: 'schema', forme: 'etapes', titre: 'Le cercle vicieux de la déflation', items: [
            { nom: r`Les prix baissent`, detail: r`Les ménages s'attendent à ce que les biens soient moins chers demain.` },
            { nom: r`On reporte ses achats`, detail: r`Surtout les biens durables : réfrigérateur, télévision, voiture. C'est comme un choc négatif sur la demande globale.` },
            { nom: r`Les dettes pèsent plus lourd`, detail: r`La déflation alourdit le fardeau réel de la dette. Les ménages consomment moins pour retrouver leur richesse cible.` },
            { nom: r`La demande globale baisse`, detail: r`Moins de consommation, donc moins d'activité économique.` },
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
        { titre: 'Inflation', quand: "Augmentation du niveau général des prix.", mots: 'inflation prix niveau général définition' },
        { titre: 'Zéro inflation', quand: "Un niveau des prix constant d'une année sur l'autre.", mots: 'zéro inflation prix stables constant' },
        { titre: 'Déflation', quand: 'Baisse du niveau général des prix (taux d\'inflation négatif).', mots: 'déflation baisse prix définition' },
        { titre: 'Désinflation', quand: "Baisse du taux d'inflation. Les prix montent encore, mais moins vite.", mots: 'désinflation taux baisse définition' },
        { tex: r`r = i - \pi`, quand: "Équation de Fisher : taux d'intérêt réel = taux nominal − taux d'inflation (pour l'avenir : inflation anticipée $\pi^{e}$). Exemple : 10 % nominal et 6 % d'inflation donnent 4 % réel.", mots: 'fisher taux intérêt réel nominal inflation anticipée' },
        { titre: 'Coûts de menu', quand: "Avec une inflation élevée, les entreprises doivent mettre à jour leurs prix plus fréquemment.", mots: 'coûts de menu étiquetage prix' },
        { titre: "Gagnants et perdants de l'inflation", quand: 'Gagnants : les emprunteurs (la valeur réelle de la dette baisse). Perdants : les créanciers et les revenus nominaux fixes (retraités).', mots: 'emprunteur créancier retraité redistribution dette' },
        { titre: 'Inflation élevée', quand: "Souvent volatile, donc incertitude : les producteurs distinguent mal prix relatifs et inflation ; coûts de menu.", mots: 'volatile incertitude prix relatifs' },
        { titre: 'Déflation : deux dangers', quand: "Report de la consommation (biens durables), comme un choc négatif sur la demande globale ; fardeau réel de la dette alourdi, les ménages consomment moins pour retrouver leur richesse cible.", mots: 'déflation report richesse cible dette' },
      ],
      cartes: [
        { recto: r`Différence entre déflation et désinflation ?`, verso: r`Déflation : le <b>niveau</b> des prix baisse. Désinflation : le <b>taux</b> d'inflation baisse, les prix montent encore.` },
        { recto: r`Que dit l'équation de Fisher ?`, verso: r`Taux d'intérêt réel = taux nominal − taux d'inflation : $r = i - \pi$.` },
        { recto: r`Qu'est-ce que « zéro inflation » ?`, verso: r`Un niveau des prix constant d'une année sur l'autre.` },
        { recto: r`Qui gagne quand l'inflation est élevée ?`, verso: r`Les emprunteurs à dette nominale : leur dette pèse moins en termes réels.` },
        { recto: r`Qui perd quand l'inflation est élevée ?`, verso: r`Les créanciers et ceux qui ont un revenu nominal fixe (retraités).` },
        { recto: r`Pourquoi la déflation fait-elle baisser la consommation ?`, verso: r`On reporte ses achats de biens durables (moins chers demain) et, la dette pesant plus lourd, on consomme moins pour retrouver sa richesse cible.` },
        { recto: r`Deux raisons de préférer un peu d'inflation à zéro ?`, verso: r`Le salaire réel peut s'ajuster sans baisse du salaire nominal, et le taux d'intérêt réel peut descendre plus bas en récession.` },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'conflit', nom: "L'inflation, un conflit de partage",
      etapes: [
        { titre: 'Causes de l\'inflation : qui fixe les salaires et les prix ?',
          texte: r`<p class="idee">Rappel : les salaires et les prix sont déterminés par les interactions entre les entreprises, les consommateurs et les travailleurs. L'inflation apparaît quand salariés et entreprises réclament, à eux tous, plus que ce que l'économie produit.</p>
            <p>Pour suivre le mécanisme, on imagine deux services dans chaque entreprise (image du manuel) :</p>
            <ul><li>le <b>service marketing</b> fixe les <b>prix</b> : il applique la marge qui maximise le profit, compte tenu de la concurrence ;</li>
            <li>le <b>service RH</b> fixe les <b>salaires</b> : le salaire le plus bas pour lequel les salariés fournissent l'effort, compte tenu du chômage.</li></ul>
            <div class="regle"><b>Salaire réel</b> : ce que le salaire permet d'acheter. $$w = \dfrac{W}{P}$$ $W$ est le salaire nominal (en euros), $P$ le niveau des prix.</div>
            <p>Deux courbes dans un graphique emploi $N$ / salaire réel :</p>
            <ul><li><b>Courbe des salaires</b> : le salaire réel nécessaire, à chaque niveau d'emploi, pour encourager l'effort. Elle <b>monte</b> avec l'emploi.</li>
            <li><b>Courbe des prix</b> : le salaire réel qui laisse aux entreprises la marge qu'elles visent. Plus la marge est forte, plus elle est <b>basse</b>.</li></ul>` },
        { titre: 'Causes de l\'inflation : les trois graphiques',
          texte: r`<p class="idee">L'inflation peut être due à une augmentation du pouvoir de négociation d'un camp. La diapositive montre trois graphiques.</p>
            <div class="regle"><ol><li><b>Pouvoir de négociation des entreprises sur leurs consommateurs</b> en hausse, par exemple si la concurrence se réduit : <b>déplacement vers le bas de la courbe des prix</b>.</li>
            <li><b>Pouvoir de négociation des travailleurs</b> en hausse face aux entreprises (syndicats, assurance chômage) : <b>déplacement vers le haut de la courbe des salaires</b>.</li>
            <li><b>Emploi plus élevé</b> (baisse du chômage) : les travailleurs gagnent aussi du pouvoir, mais on se déplace <b>le long</b> de la courbe des salaires, qui ne bouge pas.</li></ol></div>
            <p>Dans les trois cas, une flèche verticale apparaît entre les deux courbes : le salaire réel demandé dépasse celui que les marges permettent.</p>
            <p class="note">Essaie les trois : les deux curseurs pour les causes 1 et 2, le point à glisser vers la droite pour la cause 3.</p>`,
          visuel: marcheTravail({
            params: [{ id: 'm', nom: 'marge des entreprises (courbe des prix vers le bas)', min: 0, max: 1.5, pas: .5, val: 0 },
              { id: 's', nom: 'pouvoir des salariés (courbe des salaires vers le haut)', min: 0, max: 1.5, pas: .5, val: 0 }],
            lecture: ({ x, y, p }) => r`Chômage ${nb(100 - x, 1)} % · salaire réel demandé ${nb(y, 1)} · salaire réel permis par les marges ${nb(100 - p.m, 1)}<small>${verdictEcart(y - (100 - p.m))}</small>` }) },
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
        { titre: 'Inflation et emploi',
          texte: r`<p class="idee">Une hausse de l'emploi peut entraîner de l'inflation : elle augmente la position de négociation des travailleurs $\rightarrow$ des salaires plus élevés $\rightarrow$ des coûts de production plus élevés $\rightarrow$ des prix plus élevés.</p>
            <p>En 1958, l'économiste Bill Phillips place sur un graphique, pour chaque année de 1861 à 1913 au Royaume-Uni, le taux de chômage et l'inflation annuelle des salaires. Le nuage de points montre que les années de chômage faible sont celles où les salaires montent vite, et inversement.</p>
            <div class="regle"><b>Courbe de Phillips</b> : une relation inverse entre le taux d'inflation et le taux de chômage.</div>
            <p><b>Inflation des salaires</b> : hausse du salaire nominal, mesurée en général sur un an.</p>
            <p><b>Lire le graphique</b> (diapositive « Inflation et emploi ») : un point par année. Le nuage descend de gauche à droite. Quand le chômage est bas (2,7 % en 1872), les salaires montent vite (plus de 6 %). Quand il est très élevé (9,1 % en 1879), les salaires baissent (−2,4 %). La courbe ajustée résume cette relation inverse.</p>
            <div class="piege"><b>Attention.</b> L'ordonnée est l'inflation des <b>salaires</b>, pas celle des prix (la diapositive écrit seulement « Inflation (%) »). Et la diapositive trace la figure avec l'axe du chômage inversé (de 12 % à gauche à 0 % à droite) : la courbe y monte. Ici l'axe va dans le sens habituel, la courbe descend. Même relation : moins de chômage, plus d'inflation.</div>
            <p class="note">Graphique : d'après CORE L'Économie, figure 15.3 ; données : Thomas et Dimsdale (2017), « A Millennium of UK Data », Banque d'Angleterre. La courbe ajustée est relevée sur la figure.</p>
`,
          visuel: phillips1861() },
        { titre: 'Inflation et demande globale : la spirale salaires-prix',
          texte: r`<p class="idee">Une reprise du cycle économique est souvent associée à une hausse de l'inflation.</p>
            <div class="regle">Demande globale plus élevée $\rightarrow$ emploi plus élevé $\rightarrow$ salaires plus élevés $\rightarrow$ coûts de production plus élevés $\rightarrow$ prix plus élevés.</div>
            <ul><li>L'économie connaît une inflation des prix <b>et</b> des salaires, mais le <b>salaire réel n'a pas augmenté</b>.</li>
            <li>Un salaire réel constant signifie que l'emploi reste élevé : les travailleurs gardent leur pouvoir de négociation…</li>
            <li>… et la <b>spirale salaires-prix</b> se poursuit.</li></ul>
            <div class="regle"><b>Spirale salaires-prix</b> : une hausse initiale des salaires est suivie d'une hausse du niveau des prix, elle-même suivie d'une hausse des salaires, et ainsi de suite. Elle peut aussi démarrer par une hausse des prix.</div>
            <p>La spirale continue aussi longtemps que :</p>
            <ul><li>les entreprises sont assez puissantes pour maintenir leurs marges plus élevées ;</li>
            <li>les salariés, au taux de chômage donné, ont assez de pouvoir de négociation pour exiger leur salaire réel.</li></ul>
            <div class="piege"><b>Piège.</b> Une fois le pouvoir de négociation modifié, les courbes ne bougent plus. L'inflation ne vient pas d'un déplacement continu des courbes : elle vient du fait que l'économie <b>n'est plus au croisement</b> des deux courbes.</div>
            <p>Autre point à retenir : dans la spirale, salaires nominaux et prix montent du même pourcentage. Le salaire réel $W/P$ ne progresse donc pas.</p>` },
        { titre: 'Niveau de prix stable',
          texte: r`<p class="idee">Les prix sont stables (zéro inflation) lorsque le marché du travail est en équilibre.</p>
            <p>La production par travailleur (la <b>productivité du travail</b>, ligne en pointillé) se partage entre le <b>salaire réel par travailleur</b> et le <b>profit réel par travailleur</b>. Au point A, croisement des deux courbes, ce que réclament les deux camps fait exactement la productivité : personne ne change ses salaires ni ses prix.</p>
            <div class="regle"><b>Chômage inférieur à l'équilibre</b> : revendications des travailleurs à des salaires réels + prétentions des entreprises à des bénéfices réels &gt; productivité totale $\rightarrow$ <b>pression à la hausse sur les salaires et les prix</b>. L'inverse se produit lorsque le chômage est au-dessus de l'équilibre.</div>
            <p>À l'équilibre, il reste des chômeurs (« chômeurs à l'équilibre du marché du travail ») : l'écart entre l'emploi en A et l'offre de travail.</p>
            <p class="note">Fais glisser le point le long de la courbe des salaires. À droite, l'emploi est plus élevé, donc le chômage plus faible. Chiffres d'illustration (productivité 103, profit visé 3) : la figure de la diapositive n'en donne pas.</p>`,
          visuel: marcheTravail({
            courbes: [{ f: N => WS(N), nom: 'courbe des salaires' }, { f: () => 100, nom: 'courbe des prix', nomEn: .3 }, { f: () => 103, nom: 'productivité du travail', nomEn: .3, pointille: true }],
            reperes: [{ x: 94, y: 100, nom: 'A' }],
            lecture: ({ x, y }) => r`Chômage ${nb(100 - x, 1)} % · salaire réel demandé ${nb(y, 1)} + profit réel visé 3 = ${nb(y + 3, 1)} pour une productivité de 103<small>${Math.abs(y - 100) < .05 ? 'Les revendications font exactement la productivité : prix stables.' : y > 100 ? 'Les revendications dépassent la productivité : pression à la hausse sur les salaires et les prix.' : 'Les revendications sont inférieures à la productivité : salaires et prix baissent.'}</small>` }) },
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
        { titre: 'Niveau de prix stable', quand: "Zéro inflation quand le marché du travail est en équilibre. Chômage sous l'équilibre : salaires réels revendiqués + profits réels visés > productivité, d'où pression à la hausse sur salaires et prix.", mots: 'prix stables équilibre productivité revendications' },
      ],
      cartes: [
        { recto: r`Quand les prix sont-ils stables (zéro inflation) ?`, verso: r`Quand le marché du travail est en équilibre : salaire réel + profit réel par travailleur = productivité du travail.` },
        { recto: r`Chômage sous l'équilibre : que se passe-t-il ?`, verso: r`Revendications salariales + prétentions de profit > productivité totale : pression à la hausse sur les salaires et les prix.` },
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
        { titre: 'L\'écart de négociation',
          texte: r`<p class="idee">On mesure le désaccord entre les deux camps par la distance verticale entre la courbe des salaires et la courbe des prix.</p>
            <div class="regle"><b>Écart de négociation</b> = la différence entre le <b>salaire réel requis pour encourager l'effort</b> (courbe des salaires) et le <b>salaire réel qui donne aux entreprises suffisamment de bénéfices pour maintenir leur activité</b> (courbe des prix). En pourcentage : $$\text{écart} = \dfrac{w_{\text{salaires}} - w_{\text{prix}}}{w_{\text{prix}}}$$</div>
            <p>Exemple : 100 sur la courbe des prix, 101 sur la courbe des salaires. L'écart vaut $\dfrac{101 - 100}{100} = 1\,\%$.</p>
            <ul><li>Chômage <b>sous</b> l'équilibre : écart <b>positif</b>, inflation.</li>
            <li>Chômage <b>au-dessus</b> de l'équilibre : écart <b>négatif</b>, déflation.</li>
            <li><b>Équilibre du marché du travail</b> : l'écart de négociation est nul et le niveau des prix est constant.</li></ul>`,
          visuel: marcheTravail({ lecture: ({ x, y }) => r`Chômage ${nb(100 - x, 1)} % · écart de négociation = (${nb(y, 2)} − 100) / 100 = ${signe(y - 100, 2)} %<small>${verdictEcart(y - 100)}</small>` }) },
        { titre: 'Un boom, pas à pas',
          texte: r`<p class="note">Hypothèses du modèle : les RH fixent les salaires nominaux $W$ une fois par an, le marketing fixe les prix $P$ juste après ; ce qui compte pour le salarié, c'est $w = W/P$. On part de l'équilibre du marché du travail, prix constants.</p>`,
          lignes: [
            [r`La demande globale augmente : le chômage passe sous son niveau d'équilibre.`, ''],
            [r`Avec peu de chômage, perdre son emploi coûte moins cher au salarié. Pour qu'il travaille efficacement, les RH doivent relever les salaires.`, r`W \nearrow`],
            [r`Les coûts des entreprises montent. La concurrence n'a pas changé, la marge non plus : le marketing augmente les prix pour couvrir les coûts.`, r`P \nearrow`],
            [r`Salaires et prix ont monté du même pourcentage : le salaire réel n'a pas bougé.`, r`\dfrac{W}{P} \text{ inchangé}`],
            [r`Les salariés sont déçus. Si le chômage reste bas, les RH doivent relever les salaires à la prochaine négociation, puis le marketing relève les prix : c'est la spirale salaires-prix.`, ''],
            [r`En récession, la spirale joue à l'envers : le niveau des prix baisse année après année.`, ''],
          ] },
        { titre: 'La courbe de Phillips et le cycle économique',
          texte: r`<div class="regle">L'inflation, c'est la hausse des prix en pourcentage. Elle est égale à la hausse des coûts par unité produite, donc à la hausse des salaires (si les salaires sont les seuls coûts), donc à l'<b>écart de négociation</b>. $$\text{inflation} = \text{écart de négociation}$$</div>
            <p>On reporte, pour chaque niveau d'emploi, l'inflation obtenue. Trois points suffisent :</p>
            <ul><li><b>A</b> : équilibre du marché du travail (chômage 6 %), écart nul, inflation 0 %.</li>
            <li><b>B</b> : boom (chômage 3 %), écart +1 %, les salaires et les prix montent de 1 % par an.</li>
            <li><b>C</b> : récession (chômage de 9 %), écart −0,5 %, les prix baissent de 0,5 % par an.</li></ul>
            <div class="regle">Un écart de négociation <b>positif</b> en plein boom $\rightarrow$ l'inflation. Un écart de négociation <b>négatif</b> en période de récession $\rightarrow$ la déflation.</div>
            <p>Tant que l'emploi reste au-dessus de l'équilibre, l'histoire se répète : les salariés, déçus, obtiennent 1 % de plus, les prix suivent de 1 %.</p>
            <div class="piege"><b>Attention aux axes.</b> La diapositive met l'<b>emploi</b> en abscisse : la courbe de Phillips y <b>monte</b> vers la droite. Avec le <b>chômage</b> en abscisse, la même courbe <b>descend</b>. Dans les deux cas : moins de chômage, plus d'inflation.</div>`,
          visuel: phillipsSimple(({ x, y }) => r`Chômage ${nb(100 - x, 1)} % · écart de négociation ${signe(y, 2)} % · inflation ${signe(y, 2)} %<small>${Math.abs(y) < .05 ? 'Équilibre du marché du travail : niveau des prix stable.' : y > 0 ? 'Boom : les prix montent chaque année.' : 'Récession : les prix baissent chaque année.'}</small>`) },
        { titre: 'Côté demande, côté offre : les trois graphiques',
          texte: r`<p class="idee">La diapositive empile trois graphiques : en bas le <b>côté demande (court terme)</b>, le modèle du multiplicateur ; au-dessus le <b>côté offre (moyen terme)</b>, le marché du travail et la courbe de Phillips.</p>
            <ul><li>En bas : trois droites de demande globale, DG faible, normale, élevée. Elles coupent la droite à 45° en <b>C</b> (récession, U = 9 %), <b>A</b> (normale, U = 6 %) et <b>B</b> (expansion, U = 3 %).</li>
            <li>Au milieu : la courbe de Phillips, où inflation (%) = écart de négociation (%).</li>
            <li>En haut : la courbe des salaires et la courbe des prix ; à chaque niveau d'emploi, l'écart de négociation est la distance verticale entre les deux.</li></ul>
            <div class="regle">Demande globale $\rightarrow$ production et emploi $\rightarrow$ chômage $\rightarrow$ écart de négociation $\rightarrow$ inflation.</div>`,
          visuel: { type: 'schema', forme: 'colonnes', items: [
            { nom: 'Récession (C)', points: [r`DG faible`, r`U = 9 %, au-dessus de l'équilibre`, r`Écart de négociation négatif (−0,5 %)`, r`Déflation (−0,5 %)`] },
            { nom: 'Normale (A)', points: [r`DG normale`, r`U = 6 %, chômage d'équilibre`, r`Pas d'écart de négociation`, r`Niveau des prix stable`] },
            { nom: 'Expansion (B)', points: [r`DG élevée`, r`U = 3 %, sous l'équilibre`, r`Écart de négociation positif (+1 %)`, r`Inflation (+1 %)`] },
          ] } },
        { titre: 'Choisir les taux d\'inflation : MRS = MRT',
          texte: r`<p class="idee">Le décideur politique veut à la fois une inflation faible et un emploi élevé. La courbe de Phillips dit ce qui est possible, ses courbes d'indifférence disent ce qu'il préfère.</p>
            <ul><li><b>La courbe de Phillips détermine les arbitrages réalisables</b> entre l'inflation et le chômage : c'est la frontière de l'<b>ensemble des possibles</b> (tout ce qui est sous la courbe). Sa pente est le <b>MRT</b> (taux marginal de transformation) : l'inflation en plus qu'il faut accepter pour un point d'emploi en plus.</li>
            <li><b>Les courbes d'indifférence montrent les compromis préférés</b> du décideur entre l'inflation et le chômage. Son meilleur résultat <b>F</b> : inflation à 2 % et emploi au niveau de l'offre de travail (plein emploi). Les courbes sont des cercles autour de F : plus on s'éloigne de F, pire c'est. Leur pente est le <b>MRS</b> (taux marginal de substitution) : l'inflation en plus qu'il accepte pour un point d'emploi en plus.</li>
            <li>F est hors de l'ensemble des possibles. Le décideur choisit le point <b>C</b> de la courbe de Phillips qui touche la courbe d'indifférence la plus proche de F (ici U = 3 % et 5 % d'inflation).</li></ul>
            <div class="regle"><b>Taux d'inflation optimal où : MRS = MRT</b>, c'est-à-dire là où la courbe d'indifférence est tangente à la courbe de Phillips.</div>
            <div class="piege"><b>À suivre.</b> Ce « menu » est trompeur : la diapositive suivante montre que la courbe de Phillips se déplace si l'on s'installe durablement à un chômage trop bas.</div>
            <p class="note">Fais glisser le point sur la courbe de Phillips : en C les deux pentes sont égales. L'emploi est en abscisse : U = 100 − N.</p>`,
          visuel: { type: 'courbe', titre: 'Préférences du décideur politique et arbitrage de la courbe de Phillips', x: [89, 100], y: [-4, 10], axes: [AXE_EMPLOI, 'inflation (%)'],
            courbes: [{ f: CP_CHOIX, nom: 'courbe de Phillips', nomEn: .62 },
              ...[1, .55, 1.45].flatMap((k, j) => [{ f: N => INDIFF(N, k, 1), nom: j ? '' : "courbe d'indifférence", nomEn: .8 }, { f: N => INDIFF(N, k, -1) }])],
            reperes: [{ x: 97, y: 5, nom: 'C', dessus: true }, { x: 100, y: 2, nom: 'F' }],
            point: { x: 97, min: 92, max: 99.5, pas: .5 },
            lecture: ({ x, y, pente }) => { const mrs = y > 2.05 ? (100 - x) * IND_B2 / (IND_A2 * (y - 2)) : NaN;
              return r`U = ${nb(100 - x, 1)} %, inflation ${nb(y, 1)} % · MRT (pente de la courbe de Phillips) ${nb(pente, 2)}${Number.isFinite(mrs) ? ' · MRS (pente de la courbe d\'indifférence) ' + nb(mrs, 2) : ''}<small>${Math.abs(x - 97) < .01 ? 'En C, MRS = MRT : la courbe d\'indifférence touche la courbe de Phillips. C\'est le meilleur choix possible.' : x > 97 ? "Plus d'emploi coûte ici plus d'inflation que le décideur n'est prêt à en accepter : il recule vers C." : "Le décideur accepterait un peu plus d'inflation pour plus d'emploi : il avance vers C."}</small>`; } } },
        { titre: 'À toi',
          question: { enonce: r`Personne n'anticipe d'inflation. L'emploi reste à un niveau où le salaire réel de la courbe des salaires dépasse celui de la courbe des prix. Que deviennent les prix au fil des années ?`,
            choix: [r`ils montent chaque année, au rythme de l'écart de négociation`, r`ils montent une seule fois, puis se stabilisent`, r`ils restent stables, puisque personne n'anticipe d'inflation`], bonne: 0,
            pourquoi: [r`Sans anticipations, inflation = écart de négociation. Tant que l'emploi ne bouge pas, l'écart reste le même : les RH relèvent les salaires, le marketing suit, chaque année.`,
              r`Le salaire réel retombe sur la courbe des prix après chaque hausse : les salariés réclament à nouveau, et la hausse recommence.`,
              r`« Personne n'anticipe d'inflation » ne veut pas dire « pas d'inflation » : un écart de négociation positif suffit.`] } },
      ],
      formules: [
        { tex: r`\text{écart} = \dfrac{w_{\text{salaires}} - w_{\text{prix}}}{w_{\text{prix}}}`, quand: "Écart de négociation en % : distance verticale entre courbe des salaires et courbe des prix, rapportée au salaire de la courbe des prix. Exemple : 101 contre 100 donne 1 %.", mots: 'écart de négociation courbe salaires prix' },
        { titre: "Signe de l'écart de négociation", quand: "Chômage sous l'équilibre : écart positif, inflation. Chômage au-dessus : écart négatif, déflation. À l'équilibre : écart nul, prix stables.", mots: 'écart positif négatif inflation déflation équilibre' },
        { tex: r`\text{inflation} = \text{écart de négociation}`, quand: "Sans inflation anticipée et si les salaires sont les seuls coûts : hausse des prix = hausse des coûts = hausse des salaires = écart.", mots: 'inflation écart salaires coûts phillips' },
        { titre: 'De la demande agrégée à l\'inflation', quand: 'Demande agrégée plus forte, production et emploi plus élevés, chômage plus bas, écart de négociation positif, inflation.', mots: 'demande agrégée multiplicateur chômage inflation chaîne' },
        { titre: 'Choisir le taux d\'inflation', quand: "La courbe de Phillips donne les arbitrages réalisables (MRT) ; les courbes d'indifférence du décideur, ses compromis préférés (MRS). Taux d'inflation optimal où MRS = MRT (tangence).", mots: 'mrs mrt tms tmt indifférence ensemble des possibles décideur' },
      ],
      cartes: [
        { recto: r`Qu'est-ce que l'écart de négociation ?`, verso: r`La différence entre le salaire réel de la courbe des salaires et celui de la courbe des prix, au niveau d'emploi considéré.` },
        { recto: r`Chômage sous l'équilibre : signe de l'écart ? Effet sur les prix ?`, verso: r`Écart positif : salaires et prix montent (inflation).` },
        { recto: r`Pourquoi les RH relèvent-ils les salaires quand le chômage est bas ?`, verso: r`Perdre son emploi coûte peu au salarié : il faut un salaire réel plus élevé pour qu'il travaille efficacement.` },
        { recto: r`Pendant un boom, le salaire réel augmente-t-il ?`, verso: r`Non. Les prix montent du même pourcentage que les salaires : $W/P$ est inchangé.` },
        { recto: r`Quelle chaîne relie la demande agrégée à l'inflation ?`, verso: r`Demande agrégée, emploi, chômage, écart de négociation, inflation.` },
        { recto: r`Où se situe le taux d'inflation optimal du décideur ?`, verso: r`Là où MRS = MRT : sa courbe d'indifférence est tangente à la courbe de Phillips (point C).` },
        { recto: r`Dans les graphiques des diapositives, que porte l'axe horizontal de la courbe de Phillips ?`, verso: r`L'emploi. La courbe monte vers la droite : plus d'emploi (moins de chômage), plus d'inflation. Avec le chômage en abscisse, la même courbe descend.` },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'anticipations', nom: "Les anticipations d'inflation",
      etapes: [
        { titre: 'La courbe de Phillips au fil du temps',
          texte: r`<p class="idee">L'arbitrage entre l'inflation et le chômage n'est pas stable : <b>la courbe de Phillips se déplace au fil du temps</b>.</p>
            <p>La diapositive place l'inflation et le chômage des États-Unis, année par année, de 1960 à 2014, avec une courbe de Phillips (CP) par période : années 1960, début des années 1970, fin des années 1970, fin des années 1990-années 2010. Clique sur chaque période ; le graphique est redessiné à l'écran suivant.</p>
            <div class="regle">Maintenir le chômage « trop bas » entraîne une hausse des prix, <b>mais aussi une hausse de l'inflation</b> (une inflation croissante). <b>Il n'y a qu'un seul taux de chômage auquel l'inflation est stable.</b></div>`,
          visuel: { type: 'schema', forme: 'etapes', titre: 'La courbe de Phillips américaine', items: [
            { nom: r`Années 1960`, detail: r`Une courbe nette : les points s'alignent. Les États-Unis obtiennent des combinaisons d'inflation et de chômage relativement faibles.` },
            { nom: r`Début des années 1970`, detail: r`La courbe se déplace vers le haut : pour un même chômage, l'inflation est plus forte.` },
            { nom: r`Fin des années 1970`, detail: r`Nouveau déplacement vers le haut : vers 6 % de chômage, l'inflation dépasse 7 %, et même 11 % en 1979.` },
            { nom: r`1980 à 1983`, detail: r`Les points labellisés de la diapositive : l'inflation retombe (de plus de 13 % à environ 3 %) pendant que le chômage monte vers 10 %.` },
            { nom: r`Depuis la fin des années 1990`, detail: r`La courbe est redescendue : elle est basse et plate. Plate : une forte variation du chômage va avec une faible variation de l'inflation.` },
          ] } },
        { titre: 'Lire le graphique : des courbes qui se déplacent',
          texte: r`<p class="idee">Chaque point est une année : le chômage en abscisse, l'inflation en ordonnée. Une courbe de Phillips (CP) par période.</p>
            <ul><li><b>Années 1960</b> (points pleins) : les points s'alignent sur une courbe basse et pentue. Le chômage passe de 6,7 % (1961) à 3,5 % (1969) et l'inflation monte de 1,1 % à 5,4 % : on se déplace <b>le long</b> de la courbe.</li>
            <li><b>Fin des années 1970</b> : la courbe est beaucoup plus haute. Vers 6 % de chômage, l'inflation n'est plus de 1 % mais de 7,6 % (1978) ou 11,3 % (1979). C'est la courbe <b>elle-même</b> qui s'est déplacée vers le haut : l'inflation anticipée a monté.</li>
            <li><b>Début des années 1970</b> : une courbe déjà plus haute que celle des années 1960 (vers 5 % de chômage, environ 6 % d'inflation).</li>
            <li><b>1980 à 1983</b> : l'inflation tombe de 13,5 % à 3,2 % pendant que le chômage monte jusqu'à 9,7 % : pour faire baisser l'inflation, il a fallu un chômage au-dessus du taux qui la stabilise (écart de négociation négatif).</li>
            <li><b>Fin des années 1990 à 2014</b> : la courbe est redescendue et elle est <b>plate</b>. En 2009-2010, le chômage dépasse 9 % mais l'inflation bouge peu (−0,3 % puis 1,6 %).</li></ul>
            <div class="piege"><b>Piège.</b> Les points de 1960 à 1980 ne dessinent pas une courbe de Phillips « qui monte ». On voit une succession de courbes, chacune plus haute que la précédente. Mouvement <b>le long</b> d'une courbe : le chômage varie (demande agrégée). Déplacement <b>de</b> la courbe : l'inflation anticipée varie (ou un choc d'offre survient).</div>
            <p class="note">Graphique : d'après CORE L'Économie, figure 15.6 ; données : FRED (Réserve fédérale de Saint-Louis), moyennes annuelles. La diapositive inverse l'axe du chômage ; ici il va dans le sens habituel. Les courbes CP sont relevées sur la figure.</p>`,
          visuel: phillipsUS() },
        { titre: 'Le rôle des anticipations',
          texte: r`<p class="idee">Les attentes concernant les prix futurs peuvent entraîner un déplacement de la courbe de Phillips. Ceux qui fixent les salaires et les prix regardent vers l'avenir : s'ils s'attendent à de l'inflation, ils l'intègrent d'avance.</p>
            <div class="regle"><b>Anticipation d'inflation</b> : l'opinion que se font les agents qui fixent les salaires et les prix sur le niveau de l'inflation à la période suivante.</div>
            <p>Supposons que tout le monde s'attende à 3 % d'inflation, avec une demande agrégée « normale » et un chômage à 6 % (l'équilibre du marché du travail) :</p>
            <ul><li>les RH accordent 3 % de hausse, juste pour maintenir le salaire réel ;</li>
            <li>les coûts montent de 3 %, le marketing relève les prix de 3 % ;</li>
            <li>le salaire réel ne change pas, il reste au croisement des deux courbes.</li></ul>
            <div class="piege"><b>Piège.</b> L'équilibre du marché du travail ne garantit pas une inflation <b>nulle</b>. Il garantit une inflation <b>stable</b> : ici 3 % par an, année après année.</div>` },
        { titre: 'Inflation = inflation anticipée + écart de négociation',
          texte: r`<div class="regle">$$\text{inflation} = \text{inflation anticipée} + \text{écart de négociation}$$</div>
            <p>Exemple de la diapositive : inflation anticipée de 3 %. En <b>A</b> (U = 6 %, équilibre du marché du travail), pas d'écart : 3 % d'inflation. Un boom amène le chômage à 3 % : écart de négociation de 2 %, on passe en <b>B</b> avec 5 % d'inflation.</p>
            <div class="regle">Le <b>taux de stabilisation de l'inflation</b> est le taux de chômage qui maintient l'inflation constante (ici 6 %).</div>
            <p class="note">Le curseur déplace toute la courbe. Le point glisse le long de la courbe : à droite, l'emploi est plus élevé et le chômage plus faible.</p>`,
          lignes: [
            [r`Les salariés s'attendent à 3 % de hausse des prix. Ils demandent 3 % pour ne rien perdre.`, r`\pi^{e} = 3\,\%`],
            [r`Avec un chômage à 3 %, il leur faut 2 % de plus pour atteindre le salaire réel de la courbe des salaires.`, r`\text{écart} = 2\,\%`],
            [r`Les salaires nominaux montent de 5 %. Les coûts aussi, donc les prix aussi.`, r`\pi = 3 + 2 = 5\,\%`],
          ],
          visuel: phillipsAnticipations() },
        { titre: 'L\'inflation anticipée et l\'écart de négociation',
          texte: r`<p class="idee"><b>Tant que l'écart de négociation persiste, l'inflation augmente chaque année.</b> Les deux camps ne peuvent pas être satisfaits en même temps : leurs revendications dépassent la taille du gâteau. La déception relance la hausse chaque année.</p>
            <div class="regle">Hypothèse du modèle : l'inflation anticipée pour l'année qui vient est l'inflation de l'année précédente. Donc l'inflation de l'année est égale à <b>l'inflation de l'année précédente plus l'écart de négociation</b>.</div>`,
          lignes: [
            [r`Année 1. Les salariés espéraient 2 % de salaire réel en plus. Les prix ont monté de 5 %, comme les salaires : ils n'ont rien gagné.`, r`3 + 2 = 5\,\%`],
            [r`Année 2. Ils s'attendent maintenant à 5 % d'inflation. Le chômage est toujours à 3 %, l'écart toujours de 2 %. Les RH accordent 7 %, les prix suivent.`, r`5 + 2 = 7\,\%`],
            [r`Année 3. Même raisonnement avec 7 % d'inflation anticipée.`, r`7 + 2 = 9\,\%`],
            [r`Année 4. Et ainsi de suite : c'est le graphique en escalier de la diapositive (3, 5, 7, 9, 11 %), avec un écart constant de 2 %.`, r`9 + 2 = 11\,\%`],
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
        { titre: 'Le taux de stabilisation de l\'inflation',
          texte: r`<div class="regle"><b>Taux de stabilisation de l'inflation</b> : le taux de chômage qui maintient l'inflation constante. C'est le chômage de l'équilibre du marché du travail. Sur le site, on dit aussi « taux de chômage stabilisant l'inflation » ; les diapositives parlent encore de « taux de chômage compatible avec la stabilité de l'inflation ».</div>
            <p>Il n'y a qu'un seul taux de chômage auquel l'inflation est stable.</p>
            <p>Conséquence : la courbe de Phillips n'est pas un ensemble des possibles. Choisir un point à faible chômage déplace la courbe elle-même. Les décideurs avaient tort d'y voir un menu.</p>
            <p class="note">Pendant la spirale, le salaire réel ne change pas : il reste sur la courbe des prix. Les salariés courent après une hausse qu'ils n'obtiennent jamais.</p>`,
          visuel: { type: 'schema', forme: 'colonnes', items: [
            { nom: 'Chômage en dessous', points: [r`Écart de négociation positif`, r`L'inflation augmente chaque année`, r`La courbe de Phillips monte`] },
            { nom: 'Chômage égal', points: [r`Écart de négociation nul`, r`L'inflation est constante, quel que soit son niveau`, r`La courbe de Phillips ne bouge pas`] },
            { nom: 'Chômage au-dessus', points: [r`Écart de négociation négatif`, r`L'inflation diminue chaque année`, r`La courbe de Phillips descend`] },
          ] } },
        { titre: 'À toi',
          question: { enonce: r`L'inflation anticipée est positive. Une récession porte le chômage au-dessus du taux stabilisant l'inflation, mais l'écart de négociation négatif reste plus petit, en valeur absolue, que l'inflation anticipée. Cette année :`,
            choix: [r`l'inflation baisse mais reste positive : les prix montent encore, moins vite`, r`les prix baissent : une récession entraîne une déflation`, r`l'inflation ne change pas, puisque les anticipations n'ont pas changé`], bonne: 0,
            pourquoi: [r`Inflation = inflation anticipée + écart de négociation : l'écart négatif retire moins que l'inflation anticipée. C'est une désinflation, pas une déflation.`,
              r`Sans anticipations, ce serait vrai ; ici, les salariés demandent d'abord l'inflation anticipée, et l'écart négatif n'en retire qu'une partie.`,
              r`Les anticipations comptent, mais l'écart de négociation aussi : négatif, il fait passer l'inflation sous l'inflation anticipée.`] } },
      ],
      formules: [
        { tex: r`\pi = \pi^{e} + \text{écart de négociation}`, quand: "L'inflation est la somme de l'inflation anticipée et de l'écart de négociation. Exemple : 3 % + 2 % = 5 %.", mots: 'inflation anticipée écart négociation phillips formule' },
        { titre: "Anticipation d'inflation", quand: "L'opinion que se font ceux qui fixent les salaires et les prix sur l'inflation de la période suivante. Dans le modèle : l'inflation de l'année précédente.", mots: 'anticipation inflation anticipée définition' },
        { titre: "Taux de stabilisation de l'inflation", quand: "Le taux de chômage qui maintient l'inflation constante (équilibre du marché du travail). Aussi : taux de chômage stabilisant l'inflation, compatible avec la stabilité de l'inflation.", mots: 'taux de stabilisation chômage stabilisant inflation équilibre' },
        { titre: 'Courbe de Phillips au fil du temps', quand: "L'arbitrage n'est pas stable : une hausse de l'inflation anticipée déplace la courbe vers le haut. Chômage maintenu « trop bas » : inflation croissante (3, 5, 7, 9, 11 %…).", mots: 'phillips instable déplacement inflation croissante arbitrage' },
      ],
      cartes: [
        { recto: r`Quelle formule donne l'inflation avec des anticipations ?`, verso: r`Inflation = inflation anticipée + écart de négociation.` },
        { recto: r`À l'équilibre du marché du travail, l'inflation est-elle nulle ?`, verso: r`Pas forcément. Elle est <b>stable</b>, égale à l'inflation anticipée.` },
        { recto: r`Qu'est-ce qui déplace la courbe de Phillips vers le haut ?`, verso: r`Une hausse de l'inflation anticipée (ou un choc d'offre défavorable).` },
        { recto: r`Chômage maintenu sous le taux stabilisant l'inflation : que fait l'inflation, année après année ?`, verso: r`Elle augmente chaque année : l'inflation anticipée suit l'inflation passée, et l'écart de négociation positif s'y ajoute à nouveau.` },
        { recto: r`Que se passe-t-il si l'on maintient le chômage « trop bas » ?`, verso: r`Une hausse des prix, mais aussi une hausse de l'inflation : la courbe de Phillips se déplace vers le haut.` },
        { recto: r`Qu'est-ce que le taux de stabilisation de l'inflation ?`, verso: r`Le taux de chômage qui maintient l'inflation constante. Il n'y en a qu'un.` },
        { recto: r`Comment les anticipations se forment-elles dans le modèle ?`, verso: r`L'inflation anticipée pour l'an prochain est l'inflation de l'année écoulée.` },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'chocs', nom: "Chocs d'offre et chocs de demande",
      etapes: [
        { titre: 'Deux familles de chocs',
          texte: r`<p class="idee">Un choc de demande fait bouger l'économie le long de la courbe de Phillips. Un choc d'offre déplace la courbe elle-même.</p>
            <ul><li><b>Choc d'offre</b> = changement inattendu du côté de l'offre de l'économie, par exemple un choc des prix du pétrole. C'est une autre cause d'inflation élevée et croissante. <b>Les chocs d'offre déplacent la courbe de Phillips en changeant l'équilibre du marché du travail.</b></li>
            <li><b>Choc de demande</b> = un changement inattendu de la demande globale (consommation, investissement, exportations). Il est traité dans la partie D.</li></ul>
            <div class="regle">Un choc de demande négatif augmente le chômage et <b>diminue</b> l'inflation. Un choc d'offre négatif peut augmenter <b>à la fois</b> le chômage et l'inflation.</div>
            <p>La courbe de Phillips monte quand l'inflation anticipée augmente, mais aussi quand la courbe des prix descend ou quand la courbe des salaires monte.</p>`,
          visuel: { type: 'schema', forme: 'colonnes', items: [
            { nom: 'Choc de demande négatif', points: [r`Exemple : chute de l'investissement ou de la consommation`, r`Passe par la demande agrégée`, r`Chômage en hausse, inflation en baisse`, r`Mouvement le long de la courbe de Phillips`] },
            { nom: "Choc d'offre négatif", points: [r`Exemple : hausse du prix mondial du pétrole`, r`Passe par le marché du travail (courbe des prix ou des salaires)`, r`Chômage en hausse et inflation en hausse`, r`La courbe de Phillips se déplace vers le haut`] },
          ] } },
        { titre: 'Un choc pétrolier, pas à pas',
          texte: r`<div class="regle">Augmentation du prix du pétrole $\rightarrow$ déplacement vers le bas de la courbe des prix $\rightarrow$ les prix augmentent $\rightarrow$ les salaires réels baissent $\rightarrow$ écart positif dans les négociations $\rightarrow$ inflation toujours plus élevée.</div>
            <p class="note">Monte le curseur : la courbe des prix descend. A est l'équilibre du marché du travail avant le choc, B l'équilibre après le choc, le niveau d'emploi compatible avec la stabilité de l'inflation. La courbe des salaires est tracée ici comme une droite, pour simplifier ; le chômage affiché en B est un chiffre d'illustration (la diapositive montre seulement qu'il est plus élevé).</p>`,
          lignes: [
            [r`Le prix mondial du pétrole augmente. Les entreprises utilisent du pétrole importé : leurs coûts montent.`, ''],
            [r`Pour protéger leurs marges, elles augmentent leurs prix. Le niveau des prix monte, le salaire réel baisse.`, r`\dfrac{W}{P} \searrow`],
            [r`Sur le graphique, la <b>courbe des prix se déplace vers le bas</b>. Le gâteau national à partager entre salariés et propriétaires est plus petit, puisqu'il faut payer davantage pour les importations.`, ''],
            [r`Au niveau d'emploi de départ, le salaire réel de la courbe des salaires dépasse celui de la courbe des prix : un écart de négociation positif apparaît (2 % sur la diapositive).`, r`\text{écart} = 2\,\%`],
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
        { titre: 'Les chocs pétroliers dans les années 1970',
          texte: r`<p class="idee">Les augmentations inattendues des prix du pétrole dans les années 1970 ont provoqué une augmentation simultanée du chômage et des prix.</p>
            <p>Le graphique de la diapositive suit, au Royaume-Uni de 1950 à 2014, la croissance du PIB (%) et le prix réel du pétrole (échelle de rapport, 1950 = 1). Clique sur chaque choc.</p>
            <div class="piege"><b>Lire une échelle de rapport.</b> Sur l'axe de droite, chaque graduation multiplie par 10 (0,1 ; 1 ; 10 ; 100). Une même hauteur de montée veut dire une même multiplication du prix.</div>
            <p class="note">Le 3e choc (2002-2008) n'a pas relancé l'inflation comme ceux des années 1970. Le manuel (hors diapositive) le relie au ciblage de l'inflation : des banques centrales crédibles ont fixé les anticipations, donc pas de spirale salaires-prix (dernière notion).</p>`,
          visuel: { type: 'schema', forme: 'colonnes', titre: 'Royaume-Uni : croissance du PIB et prix réel du pétrole (1950-2014)', items: [
            { nom: '1er choc (1973)', points: [r`Le prix réel du pétrole est multiplié par plus de 3 en un an`, r`La croissance passe d'environ +6 % (1973) à une récession en 1974-1975`] },
            { nom: '2e choc (1979)', points: [r`Le prix réel du pétrole monte encore, vers son sommet du milieu des années 1980`, r`Nouvelle récession en 1980-1981`] },
            { nom: '3e choc (2002-2008)', points: [r`Le prix réel du pétrole atteint son plus haut niveau`, r`La croissance reste positive jusqu'à la crise financière de 2008-2009`] },
          ] } },
        { titre: 'À toi',
          question: { enonce: r`Inflation et inflation anticipée sont stables à 2 %, le chômage est au taux stabilisant l'inflation. Le prix du pétrole importé bondit et durablement. La banque centrale ne réagit pas : l'emploi reste à son niveau. Dans le modèle :`,
            choix: [r`la courbe des prix descend, un écart de négociation positif apparaît : l'inflation dépasse 2 %, puis accélère quand les anticipations s'ajustent`, r`la courbe des prix monte : l'écart de négociation devient négatif et l'inflation baisse`, r`l'inflation passe au-dessus de 2 % une seule fois, puis revient à 2 %, puisque le chômage n'a pas bougé`], bonne: 0,
            pourquoi: [r`Le gâteau à partager est plus petit : à marge inchangée, la courbe des prix descend. Au niveau d'emploi de départ, la courbe des salaires est au-dessus : écart positif, inflation. L'année suivante, l'inflation anticipée a monté : la courbe de Phillips se déplace vers le haut.`,
              r`Piège classique : le niveau des prix monte, mais c'est le salaire réel compatible avec la marge qui baisse. La courbe des prix se déplace donc vers le <b>bas</b>.`,
              r`Le chômage n'a pas bougé, mais c'est le chômage d'équilibre qui a monté avec le choc. À l'ancien niveau d'emploi, l'écart reste positif chaque année, et les anticipations s'y ajoutent.`],
            correction: [[r`Effet du choc : la courbe des prix descend.`, ''], [r`Au même emploi, écart positif (2 % sur la diapositive).`, r`\pi = 2 + 2 = 4\,\%`], [r`L'année suivante, l'inflation anticipée a monté : l'inflation accélère.`, r`\pi = 4 + 2 = 6\,\%`]] } },
      ],
      formules: [
        { titre: "Choc d'offre", quand: "Changement inattendu du côté de l'offre de l'économie (par exemple un choc des prix du pétrole). Il déplace la courbe de Phillips en changeant l'équilibre du marché du travail.", mots: 'choc offre pétrole courbe des prix' },
        { titre: 'Choc de demande', quand: 'Changement inattendu de la demande globale (consommation, investissement, exportations). Mouvement le long de la courbe de Phillips.', mots: 'choc demande globale agrégée investissement consommation' },
        { titre: 'Effets comparés', quand: "Choc de demande négatif : chômage en hausse, inflation en baisse. Choc d'offre négatif : chômage en hausse et inflation en hausse.", mots: 'choc offre demande chômage inflation comparaison' },
        { titre: 'Choc pétrolier dans le modèle', quand: "La courbe des prix descend, un écart de négociation positif apparaît, l'inflation monte, et le nouvel équilibre du marché du travail a plus de chômage.", mots: 'pétrole courbe des prix écart nouvel équilibre' },
      ],
      cartes: [
        { recto: r`Choc de demande négatif : effet sur le chômage et l'inflation ?`, verso: r`Chômage en hausse, inflation en baisse.` },
        { recto: r`Choc d'offre négatif : effet sur le chômage et l'inflation ?`, verso: r`Les deux peuvent augmenter en même temps.` },
        { recto: r`Hausse du prix du pétrole : quelle courbe bouge sur le marché du travail ?`, verso: r`La courbe des prix, vers le bas.` },
        { recto: r`Après un choc pétrolier, où se situe le nouvel équilibre du marché du travail ?`, verso: r`À un niveau de chômage plus élevé.` },
        { recto: r`Les deux seules façons de faire reculer une forte inflation dans le modèle ?`, verso: r`Réduire l'écart de négociation, ou faire baisser l'inflation anticipée.` },
        { recto: r`Qu'ont provoqué les chocs pétroliers des années 1970 ?`, verso: r`Une augmentation simultanée du chômage et des prix.` },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'monetaire', nom: 'La politique monétaire',
      etapes: [
        { titre: 'Mécanismes de transmission',
          texte: r`<p class="idee">La banque centrale fixe un objectif d'inflation (généralement de <b>2 %</b>). Son instrument : le <b>taux d'intérêt directeur</b>, le taux auquel elle prête aux banques.</p>
            <p>Le schéma de la diapositive part du taux directeur et arrive à l'inflation. Clique sur chaque case (ici pour une <b>baisse</b> du taux).</p>
            <div class="regle"><b>Quatre canaux</b> : taux d'intérêt du marché, prix des actifs, anticipations/confiance, taux de change. Ils agissent sur la <b>demande globale domestique</b> et les <b>exportations nettes</b>, donc sur la <b>demande globale</b>, puis sur la <b>pression inflationniste domestique</b>. Le taux de change agit en plus directement sur l'inflation par le <b>prix des importations</b>.</div>`,
          visuel: { type: 'schema', forme: 'etapes', titre: 'Du taux directeur à l\'inflation', items: [
            { nom: r`Taux d'intérêt du marché`, detail: r`Les banques fixent le taux de leurs prêts en suivant le taux directeur. Emprunter coûte moins cher : l'investissement des entreprises et des ménages (logements) augmente.` },
            { nom: r`Prix des actifs`, detail: r`Une modification du taux directeur a un effet d'entraînement sur tous les taux d'intérêt de l'économie. Quand le taux baisse, le prix des actifs augmente : les ménages qui possèdent un patrimoine sont plus riches et consomment plus.` },
            { nom: r`Anticipations/confiance`, detail: r`Une politique cohérente et bien expliquée renforce la confiance : les entreprises s'attendent à une demande plus élevée et investissent, les ménages ne craignent plus pour leur emploi et consomment.` },
            { nom: r`Taux de change`, detail: r`La baisse du taux déprécie la monnaie : les exportations nettes augmentent (notion suivante). Et les importations deviennent plus chères.` },
            { nom: r`Demande globale`, detail: r`Demande globale domestique (consommation, investissement) + exportations nettes.` },
            { nom: r`Pression inflationniste domestique`, detail: r`Plus de demande, plus d'emploi, un écart de négociation plus grand : l'inflation monte (courbe de Phillips).` },
            { nom: r`Prix des importations`, detail: r`Deuxième chemin du taux de change, qui ne passe pas par la demande globale : une monnaie dépréciée rend les importations plus chères, ce qui pousse directement l'inflation vers le haut.` },
          ] } },
        { titre: 'Taux d\'intérêt du marché : raisonner à rebours',
          texte: r`<p class="idee">Ce qui pèse sur les dépenses, c'est le taux d'intérêt <b>réel</b> du marché. Or la banque centrale fixe un taux directeur <b>nominal</b>.</p>
            <div class="regle">Pour fixer le taux directeur, la banque centrale travaille <b>à rebours</b> :
            <ol><li>choisir le <b>niveau souhaité de demande globale</b>, en fonction de l'équilibre du marché du travail et de la courbe de Phillips ;</li>
            <li>estimer le <b>taux d'intérêt réel</b> qui produira ce niveau de demande agrégée (modèle multiplicateur) ;</li>
            <li>calculer le <b>taux directeur nominal</b> qui produira le taux d'intérêt du marché approprié.</li></ol></div>
            <p>Pour l'étape 3, on retourne l'équation de Fisher avec l'inflation anticipée : $i = r + \pi^{e}$.</p>`,
          lignes: [
            [r`Étape 1 : la demande globale qui ramène le chômage à son niveau d'équilibre.`, ''],
            [r`Étape 2 : le modèle multiplicateur dit qu'il faut un taux réel de 1 %.`, r`r = 1\,\%`],
            [r`Étape 3 : l'inflation anticipée est de 2 %.`, r`i = r + \pi^{e} = 1 + 2 = 3\,\%`],
          ] },
        { titre: 'Prix des actifs',
          texte: r`<div class="regle">Une modification du taux directeur a un effet d'entraînement sur tous les taux d'intérêt de l'économie. <b>Lorsque le taux d'intérêt baisse, le prix des actifs augmente.</b> Les ménages qui possèdent un patrimoine seront plus riches, ce qui augmentera leur consommation.</div>
            <p>Pour comprendre pourquoi (appui, hors diapositive) : une obligation verse des montants fixés d'avance, ici 2 € par an pendant 10 ans puis 100 €. Si le taux du marché passe de 2 % à 3 %, personne ne paie plus 100 € pour 2 € par an : son prix baisse (vers 91,5 €). Si le taux baisse à 1 %, son prix monte (vers 109,5 €).</p>
            <div class="piege"><b>À retenir pour le QE.</b> Prix et rendement d'une obligation varient en sens inverse : quand la banque centrale achète des obligations, leur prix monte et leur rendement baisse.</div>
            <p class="note">Fais glisser le point. Exemple chiffré d'illustration.</p>`,
          visuel: obligation() },
        { titre: 'Anticipations de profit',
          texte: r`<div class="regle">L'élaboration cohérente des politiques et une bonne communication avec le public renforcent la confiance dans la banque centrale.</div>
            <ul><li>Les <b>entreprises</b> peuvent s'attendre à une demande plus élevée, et donc augmenter leurs <b>investissements</b>.</li>
            <li>Les <b>ménages</b> peuvent être convaincus qu'ils ne perdront pas leur emploi, et augmenter leur <b>consommation</b>.</li></ul>
            <div class="piege"><b>Piège.</b> Ce canal peut jouer avant même que les taux des prêts aient bougé : c'est l'annonce et la confiance qui comptent.</div>` },
        { titre: 'La politique monétaire dans le modèle multiplicateur',
          texte: r`<p class="idee">Pour stabiliser l'économie, la banque centrale stimule l'investissement en abaissant le taux d'intérêt réel. Cela déplace la courbe de demande globale vers le haut.</p>
            <div class="regle">$$DG = c_0 + c_1(1 - t)Y + I(r) + G + X - mY$$ Le taux réel $r$ entre par l'investissement $I(r)$ : un $r$ plus bas, un $I$ plus élevé.</div>
            <ul><li><b>A</b> : l'économie est à l'équilibre, au niveau normal ($c_0 + I(r) + G + X$).</li>
            <li><b>B</b> : la consommation baisse ($c_0'$ plus faible) : la droite DG descend, récession.</li>
            <li><b>Réponse</b> : la banque centrale baisse le taux réel de $r$ à $r'$. L'investissement augmente ($I(r')$), la droite DG remonte ($c_0' + I(r') + G + X$) et l'économie revient en A.</li></ul>
            <p class="note">Graphique à chiffres fictifs (multiplicateur de 2,5, niveau normal à 100). Baisse $c_0$ de 20 à 16 pour créer la récession, puis baisse $r$ de 4 à 2 % pour en sortir.</p>`,
          visuel: { type: 'courbe', x: [0, 160], y: [0, 160], axes: ['production Y', 'demande globale DG'],
            courbes: [{ f: (Y, p) => p.c + INV(p.r) + .6 * Y, nom: 'DG', nomDessous: true }, { f: Y => Y, nom: 'droite à 45°', nomEn: .8 }],
            params: [{ id: 'c', nom: 'consommation autonome $c_0$', min: 12, max: 24, pas: 2, val: 20 },
              { id: 'r', nom: "taux d'intérêt réel $r$", min: 0, max: 6, pas: 1, val: 4, unite: ' %' }],
            reperes: p => [{ x: PROD(p), y: PROD(p), nom: 'équilibre' }],
            lecture: ({ p }) => r`$c_0 = ${fr(p.c)}$, $I(r) = ${fr(INV(p.r))}$ : production d'équilibre $Y = 2{,}5 \times ${fr(p.c + INV(p.r))} = ${fr(PROD(p))}$<small>${PROD(p) < 99.9 ? 'Récession : la production est sous son niveau normal (100), le chômage monte.' : PROD(p) > 100.1 ? "Boom : la production dépasse son niveau normal (100), l'inflation menace." : 'Niveau normal : le marché du travail est à son équilibre.'}</small>` } },
        { titre: 'Et pendant un boom ?',
          texte: r`<p class="idee">La politique inverse : la banque centrale <b>monte</b> les taux pour freiner la demande.</p>
            <p>Une envolée de la consommation déplace la droite de demande agrégée vers le haut. En relevant le taux d'intérêt, la banque centrale la ramène à son niveau de départ.</p>
            <p>Pourquoi freiner la croissance ? À cause de la courbe de Phillips : une expansion donne une inflation plus élevée, et si les anticipations s'ajustent à l'inflation passée, une inflation qui accélère.</p>` },
        { titre: 'À toi',
          question: { enonce: r`L'économie est en surchauffe et l'inflation prévue dépasse la cible. Quelle chaîne le modèle du cours décrit-il ?`,
            choix: [r`taux directeur en hausse, puis taux des prêts en hausse, investissement en baisse, demande agrégée en baisse, chômage en hausse, écart de négociation en baisse, inflation en baisse`, r`taux directeur en hausse, puis épargne en hausse, prêts bancaires en hausse, investissement et production en hausse : l'offre plus abondante fait baisser les prix`, r`taux directeur en hausse, puis investissement en baisse et demande agrégée en baisse : les prix baissent tout de suite, sans effet sur l'emploi`], bonne: 0,
            pourquoi: [r`C'est le raisonnement complet : la banque centrale agit sur la demande agrégée, donc sur l'emploi, et c'est par le marché du travail (écart de négociation) que l'inflation recule.`,
              r`Un taux plus élevé renchérit l'emprunt : l'investissement <b>baisse</b>. Dans le modèle, la politique monétaire passe par la demande agrégée, pas par l'offre.`,
              r`La politique monétaire n'agit pas directement sur les prix : il faut passer par un chômage plus élevé, qui rend l'écart de négociation plus faible. C'est ce qui rend la désinflation coûteuse.`] } },
      ],
      formules: [
        { titre: 'Objectif de la banque centrale', quand: "Un objectif d'inflation, généralement de 2 %. Instrument : le taux d'intérêt directeur.", mots: 'banque centrale objectif cible 2 % taux directeur' },
        { titre: "Taux d'intérêt du marché", quand: 'Le taux des prêts des banques aux ménages et aux entreprises. Il suit le taux directeur (effet d\'entraînement sur tous les taux).', mots: 'taux marché prêts bancaires banques commerciales' },
        { titre: 'Raisonner à rebours', quand: "1. Niveau souhaité de demande globale (équilibre du marché du travail, courbe de Phillips) ; 2. taux d'intérêt réel qui le produit (modèle multiplicateur) ; 3. taux directeur nominal qui donne le taux du marché approprié.", mots: 'rebours étapes taux directeur demande globale multiplicateur' },
        { tex: r`i = r + \pi^{e}`, quand: "La banque centrale fixe le taux nominal i pour viser un taux réel r, compte tenu de l'inflation anticipée. Exemple : 1 % + 2 % = 3 %.", mots: 'taux nominal réel fisher banque centrale' },
        { titre: 'Quatre canaux de transmission', quand: "Taux d'intérêt du marché, prix des actifs, anticipations/confiance (anticipations de bénéfices), taux de change. Ils agissent sur la demande globale, puis sur l'inflation ; le taux de change agit aussi directement par le prix des importations.", mots: 'canaux transmission politique monétaire actifs confiance change importations' },
        { titre: 'Récession ou boom', quand: "Récession : baisse du taux, hausse de l'investissement, la demande agrégée remonte. Boom : hausse du taux, la demande agrégée ralentit.", mots: 'récession boom taux stabilisation demande agrégée' },
      ],
      cartes: [
        { recto: r`Quel objectif d'inflation fixe généralement la banque centrale ?`, verso: r`2 %.` },
        { recto: r`Les trois étapes « à rebours » pour fixer le taux directeur ?`, verso: r`Demande globale souhaitée, puis taux réel nécessaire (multiplicateur), puis taux directeur nominal qui donne le bon taux du marché.` },
        { recto: r`Quel taux d'intérêt influence les dépenses : nominal ou réel ?`, verso: r`Le taux réel : $r = i - \pi^{e}$.` },
        { recto: r`Cite les quatre canaux de transmission de la politique monétaire.`, verso: r`Taux d'intérêt du marché, prix des actifs, anticipations/confiance, taux de change.` },
        { recto: r`Par quel chemin le taux de change agit-il sur l'inflation sans passer par la demande globale ?`, verso: r`Le prix des importations.` },
        { recto: r`Les taux baissent : que deviennent les prix des actifs ?`, verso: r`Ils montent. Les ménages qui en détiennent se sentent plus riches et dépensent plus.` },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'change', nom: 'Le canal du taux de change',
      etapes: [
        { titre: 'Taux de change',
          texte: r`<div class="regle"><b>Taux de change</b> = nombre d'unités de monnaie nationale qui peuvent être échangées contre une unité de devise étrangère.</div>
            <ul><li>Les taux d'intérêt affectent la <b>demande de monnaie nationale</b> sur le marché des changes, et donc le taux de change (appréciation/dépréciation).</li>
            <li>Le taux de change affecte la <b>demande relative de biens produits localement</b>, ce qui affecte les <b>exportations nettes</b>.</li>
            <li>Par conséquent, les taux d'intérêt affectent la demande globale en passant par le marché des actifs financiers.</li></ul>
            <div class="regle">Baisse du taux d'intérêt $\rightarrow$ dépréciation de la monnaie $\rightarrow$ exportations $X$ en hausse, importations $M$ en baisse $\rightarrow$ demande globale en hausse.</div>
            <p class="note">Rappel de l'unité 14 : la demande globale contient les exportations nettes, $DG = C + I + G + X - M$.</p>` },
        { titre: 'Lire un taux de change',
          texte: r`<div class="regle">Avec la définition des diapositives (unités de monnaie nationale pour une unité de devise étrangère), pour l'Australie : $$\text{taux de change} = \dfrac{\text{nombre de dollars australiens}}{1 \text{ dollar américain}}$$</div>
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
          texte: r`<p class="idee">Un exemple chiffré (appui, hors diapositive) pour voir pourquoi les exportations deviennent « relativement moins chères et les importations plus chères ».</p>
            <p class="note">Fais glisser le point pour changer le taux de change. La courbe bleue donne le prix aux États-Unis du t-shirt australien, la courbe en pointillé le prix en Australie d'un t-shirt américain à 18,69 dollars.</p>`,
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
        { titre: 'Le taux de change comme mécanisme de transmission',
          texte: r`<p class="idee">La diapositive suit l'Australie en deux lignes : d'abord ce qui pousse la banque centrale à agir, puis le canal du taux de change. Clique sur chaque case.</p>
            <div class="piege"><b>Piège.</b> La chaîne commence avant la banque centrale : c'est une <b>baisse de la prévision d'inflation</b> (venue d'une baisse de l'investissement, donc de la demande globale) qui la fait baisser son taux. Elle cible l'inflation.</div>`,
          visuel: { type: 'schema', forme: 'etapes', titre: "Une baisse du taux d'intérêt en Australie", items: [
            { nom: r`Baisse de l'investissement (I)`, detail: r`Le point de départ : un choc de demande négatif.` },
            { nom: r`Baisse de la demande globale`, detail: r`Moins d'investissement, moins de production et d'emploi.` },
            { nom: r`Baisse de la prévision d'inflation`, detail: r`Avec moins d'emploi, l'écart de négociation baisse : la banque centrale prévoit une inflation sous sa cible.` },
            { nom: r`La banque centrale australienne baisse le taux d'intérêt`, detail: r`Elle réagit pour ramener l'inflation vers la cible.` },
            { nom: r`Baisse de la demande pour les obligations d'État de l'Australie`, detail: r`Leur rendement baisse : les investisseurs internationaux en achètent moins.` },
            { nom: r`Baisse de la demande pour le dollar AUD`, detail: r`On a moins besoin de dollars australiens pour acheter ces actifs.` },
            { nom: r`Dépréciation du dollar AUD`, detail: r`Il achète moins de dollars américains, de yuans ou d'euros.` },
            { nom: r`Exportations relativement moins chères, importations plus chères`, detail: r`Les produits australiens sont plus compétitifs à l'étranger ; les produits étrangers coûtent plus en Australie.` },
            { nom: r`Hausse de (X − M)`, detail: r`L'étranger achète plus ($X$ monte), les Australiens achètent moins à l'étranger ($M$ baisse).` },
            { nom: r`Hausse de DG`, detail: r`La demande globale remonte : l'économie se stabilise.` },
          ] } },
        { titre: 'À toi',
          question: { enonce: r`La banque centrale d'un pays très ouvert au commerce baisse son taux directeur. Quel enchaînement du canal du taux de change est correct ?`,
            choix: [r`les investisseurs internationaux demandent moins d'actifs du pays, sa monnaie se déprécie, ses exportations deviennent moins chères à l'étranger et ses importations plus chères : la demande agrégée augmente`, r`les investisseurs internationaux demandent moins d'actifs du pays, sa monnaie s'apprécie, ses importations deviennent moins chères : la demande agrégée augmente`, r`le crédit moins cher fait monter les importations, la monnaie se déprécie et les exportations nettes baissent : la demande agrégée diminue`], bonne: 0,
            pourquoi: [r`C'est la chaîne de la diapositive : rendement plus faible, demande de monnaie plus faible, dépréciation, exportations nettes en hausse.`,
              r`Si on demande moins une monnaie, son prix baisse : elle se <b>déprécie</b>. Et ce sont alors les importations qui deviennent plus chères.`,
              r`La dépréciation rend les produits du pays moins chers à l'étranger et les importations plus chères : les exportations nettes <b>augmentent</b>.`] } },
      ],
      formules: [
        { titre: 'Taux de change', quand: "Nombre d'unités de monnaie nationale qui peuvent être échangées contre une unité de devise étrangère. Exemple : 1,25 dollar australien pour 1 dollar américain.", mots: 'taux de change définition monnaie nationale devise' },
        { titre: 'Dépréciation, appréciation', quand: "Dépréciation : la monnaie achète moins de devises étrangères (le taux de change, ainsi défini, monte). Appréciation : l'inverse.", mots: 'dépréciation appréciation monnaie' },
        { tex: r`\text{prix à l'étranger} = \dfrac{\text{prix en monnaie nationale}}{\text{taux de change}}`, quand: "Convertir un prix. Exemple : 20 AUD au taux de 1,25 AUD par dollar américain font 16 dollars.", mots: 'conversion prix exportation taux de change calcul' },
        { titre: 'Canal du taux de change', quand: "Baisse de I, de DG et de la prévision d'inflation ; la banque centrale baisse son taux ; obligations d'État et monnaie moins demandées ; dépréciation ; exportations relativement moins chères, importations plus chères ; hausse de (X − M) ; hausse de DG.", mots: 'canal taux de change exportations nettes dépréciation' },
      ],
      cartes: [
        { recto: r`Comment les diapositives définissent-elles le taux de change ?`, verso: r`Le nombre d'unités de monnaie nationale qui peuvent être échangées contre une unité de devise étrangère.` },
        { recto: r`Dans la chaîne australienne, qu'est-ce qui pousse la banque centrale à baisser son taux ?`, verso: r`Une baisse de la prévision d'inflation, venue d'une baisse de l'investissement et de la demande globale.` },
        { recto: r`Le nombre de dollars australiens pour 1 dollar américain augmente : que s'est-il passé ?`, verso: r`Le dollar australien s'est déprécié : il faut plus de monnaie nationale pour une unité de devise étrangère.` },
        { recto: r`Effet d'une dépréciation sur les exportations et les importations ?`, verso: r`Les exportations deviennent moins chères pour l'étranger, les importations plus chères.` },
        { recto: r`Pourquoi une baisse du taux d'intérêt déprécie-t-elle la monnaie ?`, verso: r`Les actifs du pays rapportent moins : les investisseurs en demandent moins, donc demandent moins sa monnaie.` },
        { recto: r`Le dollar australien se déprécie : un t-shirt australien devient-il plus ou moins cher pour un Américain ?`, verso: r`Moins cher : un dollar américain s'échange contre plus de dollars australiens. Les exportations australiennes augmentent.` },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'limites', nom: 'Les limites de la politique monétaire',
      etapes: [
        { titre: 'Politique monétaire : limites',
          texte: r`<p class="idee">Le taux directeur ne peut pas tout. Il bute sur un plancher, et certains pays n'ont pas la main dessus.</p>
            <div class="regle"><ol><li>Le taux d'intérêt nominal à court terme (taux directeur) ne peut pas descendre en dessous de zéro (« <b>plancher zéro</b> »). Lorsque l'économie est en récession, un taux nominal de zéro peut ne pas être assez bas pour stabiliser l'économie. Réponse : le <b>QE</b>.</li>
            <li>Un pays <b>sans monnaie propre</b> n'a pas sa propre politique monétaire. Par exemple, les pays de la zone euro.</li></ol></div>`,
          visuel: { type: 'schema', forme: 'colonnes', items: [
            { nom: 'Le plancher zéro', points: [r`Le taux d'intérêt nominal à court terme ne peut pas descendre sous zéro`, r`Or c'est l'instrument de la banque centrale`, r`Réponse : le quantitative easing (QE)`] },
            { nom: 'Pas de monnaie propre', points: [r`Un pays sans monnaie propre ne peut pas conduire sa propre politique monétaire`, r`Exemple : les pays de la zone euro`, r`Un seul taux directeur pour tous, fixé par la BCE`] },
          ] } },
        { titre: 'Le plancher zéro',
          texte: r`<div class="regle"><b>Plancher zéro</b> : le taux d'intérêt nominal ne peut pas être négatif. Il existe donc un plancher, à zéro, pour le taux que fixe la banque centrale.</div>
            <p><b>Pourquoi ?</b> Un taux négatif voudrait dire payer la banque pour qu'elle garde ton argent. Les gens préféreraient détenir des liquidités (des billets).</p>
            <p><b>Conséquence</b> (équation de Fisher) : comme le taux réel vaut le taux nominal moins l'inflation, le taux réel le plus bas possible est égal à <b>moins le taux d'inflation</b>. En récession, cela peut ne pas suffire à relancer l'investissement. Et en déflation, c'est pire : le taux réel reste positif.</p>
            <div class="piege"><b>Piège.</b> Le plancher porte sur le taux <b>nominal</b>. Le taux <b>réel</b>, lui, peut être négatif : il suffit que le taux nominal soit inférieur à l'inflation.</div>`,
          visuel: { type: 'courbe', x: [0, 6], y: [-5, 6], axes: ['taux nominal i (%)', 'taux réel r (%)'],
            courbes: [{ f: (i, p) => i - p.pi, nom: 'taux réel = i − inflation' }],
            params: [{ id: 'pi', nom: 'inflation anticipée', min: -1, max: 4, pas: 1, val: 2, unite: ' %' }],
            point: { x: 0, min: 0, max: 6, pas: .25 },
            reperes: p => [{ x: 0, y: -p.pi, nom: 'plancher' }],
            lecture: ({ x, y, p }) => r`$r = ${fr(x)} - ${p.pi < 0 ? '(' + fr(p.pi) + ')' : fr(p.pi)} = ${fr(y)}\,\%$<small>Avec ${p.pi < 0 ? 'une déflation anticipée de ' + nb(-p.pi) : 'une inflation de ' + nb(p.pi)} %, le taux réel ne peut pas descendre sous ${nb(0 - p.pi)} % (taux nominal à zéro).</small>` } },
        { titre: 'Le quantitative easing (QE)',
          texte: r`<div class="regle"><b>QE = « quantitative easing »</b> = achats d'actifs financiers par la banque centrale dans le but d'augmenter l'investissement en réduisant les rendements.</div>
            <p>On y recourt quand le taux directeur est déjà au plancher zéro. Clique sur les étapes.</p>
            <div class="piege"><b>Piège.</b> Le QE n'est pas une baisse du taux directeur : celui-ci est déjà bloqué à zéro. Le QE fait baisser les taux d'<b>autres</b> actifs financiers en les achetant.</div>`,
          visuel: { type: 'schema', forme: 'etapes', titre: 'Comment le QE est censé agir', items: [
            { nom: r`La banque centrale achète des actifs`, detail: r`Des obligations et d'autres actifs financiers.` },
            { nom: r`Le prix des actifs monte`, detail: r`Ces achats augmentent la demande d'obligations : leur prix monte. Du coup leur rendement, c'est-à-dire leur taux d'intérêt, baisse.` },
            { nom: r`Les dépenses augmentent`, detail: r`Emprunter coûte moins et détenir des actifs financiers rapporte moins : les dépenses repartent, surtout en immobilier et en biens de consommation durables.` },
          ] } },
        { titre: 'Pas de monnaie propre : la zone euro',
          texte: r`<div class="regle">Un pays sans monnaie propre n'a pas sa propre politique monétaire. Par exemple, les pays de la zone euro : la Banque centrale européenne (BCE) fixe un seul taux directeur pour toute la zone.</div>
            <p>Conséquence : ce taux unique peut convenir à certains pays mieux qu'à d'autres. Il ne reste à chaque pays que la politique budgétaire pour se stabiliser.</p>`,
          visuel: { type: 'schema', forme: 'colonnes', titre: 'Un seul taux pour deux situations (exemple illustratif)', items: [
            { nom: 'Pays en boom', points: [r`Chômage faible, inflation qui monte`, r`Il lui faudrait un taux plus élevé`] },
            { nom: 'Pays en récession', points: [r`Chômage élevé, inflation faible`, r`Il lui faudrait un taux plus bas`] },
          ] } },
        { titre: 'À toi',
          question: { enonce: r`Le taux directeur est déjà à 0 %. La récession s'aggrave et les agents passent d'une inflation anticipée positive à une déflation anticipée. Sans autre mesure, le taux d'intérêt réel :`,
            choix: [r`monte et devient positif, alors que l'économie aurait besoin qu'il baisse`, r`baisse et devient négatif, ce qui soutient la demande`, r`reste nul, comme le taux directeur`], bonne: 0,
            pourquoi: [r`$r = i - \pi^{e}$ avec $i = 0$ : d'abord négatif, puis positif quand $\pi^{e}$ devient négative. Le plancher zéro bloque $i$ : la déflation anticipée fait monter le taux réel et freine l'investissement.`,
              r`Tu as ajouté l'inflation au lieu de la retirer : le taux réel est le taux nominal <b>moins</b> l'inflation anticipée.`,
              r`0 % est le taux <b>nominal</b>. Le plancher porte sur lui ; le taux réel, qui guide les dépenses, dépend de l'inflation anticipée.`] } },
      ],
      formules: [
        { titre: 'Plancher zéro', quand: "Le taux d'intérêt nominal ne peut pas être négatif : la banque centrale ne peut pas descendre son taux sous zéro.", mots: 'plancher zéro taux nominal borne inférieure' },
        { tex: r`r_{\min} = 0 - \pi = -\pi`, quand: "Taux réel le plus bas possible quand le taux nominal est à zéro : moins le taux d'inflation. Avec 2 % d'inflation : −2 %.", mots: 'taux réel minimum plancher inflation' },
        { titre: 'Quantitative easing (QE)', quand: "Achats d'actifs financiers par la banque centrale dans le but d'augmenter l'investissement en réduisant les rendements (quand le taux directeur est au plancher zéro).", mots: 'quantitative easing qe achat actifs obligations rendements' },
        { titre: 'Pas de monnaie propre', quand: "Un pays sans monnaie propre n'a pas sa propre politique monétaire. Exemple : les pays de la zone euro (un seul taux, fixé par la BCE).", mots: 'zone euro monnaie propre bce union monétaire' },
      ],
      cartes: [
        { recto: r`Qu'est-ce que le plancher zéro ?`, verso: r`Le taux d'intérêt nominal ne peut pas être négatif.` },
        { recto: r`Pourquoi le taux nominal ne peut-il pas être négatif ?`, verso: r`Les gens préféreraient détenir des liquidités plutôt que payer la banque pour garder leur argent.` },
        { recto: r`Taux nominal à zéro, inflation anticipée positive : quel est le signe du taux réel ?`, verso: r`Négatif : il vaut moins l'inflation anticipée. C'est le plus bas que la banque centrale puisse obtenir.` },
        { recto: r`Qu'est-ce que le quantitative easing ?`, verso: r`Des achats d'actifs financiers par la banque centrale dans le but d'augmenter l'investissement en réduisant les rendements.` },
        { recto: r`Qui fixe le taux directeur d'un pays de la zone euro ?`, verso: r`La BCE, pour toute la zone. Le pays n'a plus de politique monétaire propre.` },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'ciblage', nom: "Chocs de demande, ciblage de l'inflation et contraintes de capacité",
      etapes: [
        { titre: 'Chocs de demande',
          texte: r`<div class="regle"><b>Choc de demande</b> = un changement inattendu de la demande globale.</div>
            <p>Les gouvernements peuvent utiliser à la fois la politique budgétaire et la politique monétaire pour stabiliser l'économie (on parle de <b>policy mix</b>) :</p>
            <ul><li><b>Politique monétaire</b> : baisse du taux d'intérêt nominal ;</li>
            <li><b>Politique budgétaire</b> : réductions d'impôts et augmentation des dépenses publiques.</li></ul>
            <p>Le graphique de la diapositive superpose la courbe de Phillips (en haut) et le modèle multiplicateur (en bas). Avant la crise, l'économie est en <b>C</b> (4 % d'inflation) ; le meilleur résultat <b>X</b> est à 2 %. Clique sur les étapes.</p>
            <div class="piege"><b>Piège.</b> Un choc de demande fait bouger l'économie <b>le long</b> de la courbe de Phillips : chômage et inflation varient en sens inverse. Ce n'est pas le cas d'un choc d'offre.</div>`,
          visuel: { type: 'schema', forme: 'etapes', titre: 'Un choc de demande négatif dans le modèle', items: [
            { nom: r`Avant la crise`, detail: r`L'économie est au point C : DG (avant la crise), 4 % d'inflation.` },
            { nom: r`Chute de l'investissement`, detail: r`La droite de demande globale descend : DG (chute de l'investissement). La production et l'emploi baissent.` },
            { nom: r`Plus de chômage, moins d'inflation`, detail: r`L'économie passe de C à D, le long de la courbe de Phillips : l'inflation tombe près de 0.` },
            { nom: r`Relance monétaire et budgétaire`, detail: r`Baisse du taux d'intérêt nominal, baisses d'impôts et hausse des dépenses publiques : DG (relance monétaire et budgétaire) remonte.` },
            { nom: r`Retour vers le haut`, detail: r`La production et l'emploi remontent, l'économie remonte le long de la courbe de Phillips, vers la cible.` },
          ] } },
        { titre: 'Ciblage de l\'inflation',
          texte: r`<div class="regle"><b>Ciblage de l'inflation</b> = régime de politique monétaire dans le cadre duquel la banque centrale utilise des instruments de politique pour maintenir l'économie près d'une cible d'inflation.</div>
            <p>Rendre la banque centrale <b>indépendante du gouvernement</b> donne de la <b>crédibilité</b> aux objectifs d'inflation et empêche une spirale inflationniste <b>en fixant les anticipations</b>.</p>
            <p>Le graphique de la diapositive : plusieurs courbes de Phillips (une par niveau d'inflation anticipée) et les courbes d'indifférence de la banque centrale, centrées sur <b>X</b> : inflation ciblée (2 %) et U = 6 %, le niveau d'emploi à l'équilibre du marché du travail, c'est-à-dire le taux de chômage compatible avec la stabilité de l'inflation.</p>
            <div class="piege"><b>Piège.</b> Le résultat préféré de la banque centrale n'est pas le plein emploi (l'offre de travail) : c'est X, sur la courbe de Phillips où l'inflation anticipée est égale à la cible.</div>` },
        { titre: 'Inflation et indépendance de la banque centrale',
          texte: r`<p class="idee">Pour que la promesse d'une inflation faible soit crédible, il faut la confier à quelqu'un qui n'a pas d'élection à gagner.</p>
            <ul><li><b>La tentation des élus</b> : promettre moins de chômage maintenant, quitte à avoir de l'inflation plus tard.</li>
            <li><b>La solution</b> : une banque centrale indépendante, avec une cible explicite, résiste plus facilement aux pressions politiques.</li></ul>
            <div class="regle">L'engagement de la banque centrale maintient l'<b>inflation anticipée</b> par les salariés et les entreprises près de la cible. Cela empêche la spirale salaires-prix.</div>
            <p><b>Ce que disent les données</b> (diapositive) : dans les pays de l'OCDE, plus la banque centrale était indépendante au milieu des années 1980, plus l'inflation moyenne de 1962 à 1990 a été faible : une forte corrélation négative.</p>
            <div class="piege"><b>Piège.</b> Cette corrélation ne prouve pas, à elle seule, que l'indépendance cause la baisse de l'inflation. Elle le suggère seulement : d'autres différences entre pays peuvent jouer.</div>
            <p><b>Lire le graphique</b> : un point par pays. Le nuage descend : le Portugal (indice 3) a eu 13,9 % d'inflation moyenne, l'Allemagne (indice 13) 3,5 %. La droite de meilleur ajustement perd environ 0,8 point d'inflation par point d'indépendance. La Nouvelle-Zélande (indice 3, 9,3 %) est sous la droite, l'Australie (indice 9, 7,2 %) au-dessus : la relation n'est pas parfaite.</p>
            <p class="note">Graphique : d'après CORE L'Économie, figure 15.20 ; données : OCDE (inflation), Grilli et al. (1991) (indice d'indépendance).</p>`,
          visuel: independance() },
        { titre: 'Comment réagit une banque centrale qui cible l\'inflation',
          texte: r`<p class="idee">Elle ramène l'économie vers un point précis : l'inflation à la cible et le chômage à son taux stabilisant l'inflation.</p>
            <p>Sur la diapositive, c'est le point <b>X</b> : inflation de 2 %, chômage de 6 %.</p>
            <ul><li>Chômage <b>sous</b> 6 % : l'inflation monte le long de la courbe de Phillips. La banque centrale <b>monte</b> son taux pour réduire la demande agrégée. Si elle tarde, une spirale salaires-prix peut démarrer et la courbe se déplace vers le haut.</li>
            <li>Inflation <b>sous</b> la cible (après une chute de la demande) : elle <b>baisse</b> son taux.</li></ul>
            <div class="piege"><b>Piège.</b> Le meilleur résultat visé n'est pas le plein emploi, ni un chômage nul. C'est le niveau d'emploi de l'équilibre du marché du travail, le seul compatible avec une inflation constante.</div>
            <p class="note">C'est aussi la raison que donne le manuel pour le 3e choc pétrolier (2002-2008) : avec des banques centrales crédibles, les anticipations n'ont pas bougé, donc pas de spirale salaires-prix.</p>`,
          visuel: { type: 'courbe', x: [89, 99], y: [-2, 6], axes: [AXE_EMPLOI, 'inflation (%)'],
            courbes: [{ f: N => PC(N, 2), nom: 'courbe de Phillips' }],
            point: { x: 94, min: 89.5, max: 98.5, pas: .5 },
            reperes: [{ x: 94, y: 2, nom: 'X' }],
            lecture: ({ x, y }) => r`Chômage ${nb(100 - x, 1)} % · inflation ${nb(y, 1)} % (cible : 2 %)<small>${x > 94.1 ? "Chômage sous 6 %, inflation au-dessus de la cible : la banque centrale monte son taux d'intérêt pour freiner la demande agrégée." : x < 93.9 ? "Chômage au-dessus de 6 %, inflation sous la cible : la banque centrale baisse son taux d'intérêt pour soutenir la demande agrégée." : "Point X : inflation à la cible et chômage stabilisant l'inflation. La banque centrale ne touche à rien."}</small>` } },
        { titre: 'Contraintes de capacité',
          texte: r`<p class="idee">Les contraintes de capacité sont une <b>autre raison de l'arbitrage entre l'inflation et le chômage</b>. Jusqu'ici, tout passait par les salaires ; ici, cela passe par les marges.</p>
            <ul><li>Les entreprises réagissent à l'augmentation de l'utilisation de la capacité en augmentant leurs <b>investissements</b>.</li>
            <li>Mais à court terme, les entreprises sont <b>limitées en termes de capacité</b> : incapables de répondre à la demande excédentaire de production, elles <b>augmentent donc les prix</b>.</li>
            <li>Les salaires s'envolent lorsque d'autres entreprises réagissent de la même manière.</li></ul>
            <div class="regle">Sur la diapositive : la <b>courbe de majoration des prix</b> monte, de plus en plus vite, avec l'<b>utilisation des capacités productives</b>. Plus les capacités sont utilisées, moindre est la concurrence (les concurrents sont saturés eux aussi), plus la majoration (la marge) est forte.</div>
            <p class="note">Fais glisser le point. Courbe de forme illustrative : la diapositive n'a pas de chiffres.</p>`,
          visuel: { type: 'courbe', x: [50, 100], y: [0, 10], axes: ['utilisation des capacités productives (%)', 'majoration des prix'],
            courbes: [{ f: u => 1.5 + 8 * ((u - 50) / 50) ** 2.5, nom: 'courbe de majoration des prix', nomEn: .7 }],
            point: { x: 70, min: 50, max: 100, pas: 5 },
            lecture: ({ x }) => r`Capacités utilisées à ${nb(x, 0)} %<small>${x < 72.5 ? "Des capacités libres : pour vendre plus, il suffit de produire plus, la marge bouge peu." : x < 92.5 ? 'Les capacités se remplissent : la concurrence faiblit, la marge monte de plus en plus vite.' : 'Capacités saturées : impossible de répondre à la demande excédentaire, les entreprises augmentent leurs prix.'}</small>` } },
        { titre: 'À toi',
          question: { enonce: r`Une banque centrale cible 2 % d'inflation. Un choc de demande négatif fait monter le chômage et tomber l'inflation sous la cible. Elle :`,
            choix: ["baisse son taux d'intérêt pour soutenir la demande agrégée", "monte son taux d'intérêt pour ramener l'inflation à la cible", "ne fait rien, puisque l'inflation est faible"], bonne: 0,
            pourquoi: [r`Un taux plus bas relance l'investissement et la demande agrégée : le chômage recule et l'inflation remonte vers 2 %.`,
              r`Monter le taux freine la demande et ferait encore baisser l'inflation. On monte le taux quand l'inflation est <b>au-dessus</b> de la cible.`,
              r`Une inflation sous la cible est aussi un écart à corriger : la cible vaut dans les deux sens, et le risque de déflation est réel.`] } },
      ],
      formules: [
        { titre: "Ciblage de l'inflation", quand: "Régime de politique monétaire dans le cadre duquel la banque centrale utilise des instruments de politique pour maintenir l'économie près d'une cible d'inflation.", mots: 'ciblage inflation cible banque centrale définition' },
        { titre: 'Choc de demande', quand: "Un changement inattendu de la demande globale. Réponse : politique monétaire (baisse du taux d'intérêt nominal) et politique budgétaire (baisses d'impôts, hausse des dépenses publiques), le policy mix.", mots: 'choc de demande policy mix budgétaire monétaire' },
        { titre: 'Indépendance de la banque centrale', quand: "Elle donne de la crédibilité aux objectifs d'inflation et empêche une spirale inflationniste en fixant les anticipations. Corrélation négative avec l'inflation (OCDE, 1962-1990).", mots: 'indépendance banque centrale crédibilité anticipations' },
        { titre: "Règle de réaction", quand: "Chômage sous le taux stabilisant l'inflation (inflation au-dessus de la cible) : hausse du taux. Inflation sous la cible : baisse du taux.", mots: 'réaction banque centrale hausse baisse taux cible' },
        { titre: 'Contraintes de capacité', quand: "Autre raison de l'arbitrage inflation-chômage : à court terme, les entreprises ne peuvent pas répondre à la demande excédentaire, elles augmentent leurs prix (majoration) ; les salaires s'envolent quand toutes font de même.", mots: 'contraintes capacité utilisation majoration marges' },
      ],
      cartes: [
        { recto: r`Qu'est-ce que le ciblage de l'inflation ?`, verso: r`Un régime de politique monétaire où la banque centrale utilise ses instruments pour maintenir l'économie près d'une cible d'inflation (souvent 2 %).` },
        { recto: r`Face à un choc de demande négatif, que peuvent faire les gouvernements ?`, verso: r`Politique monétaire (baisse du taux nominal) et politique budgétaire (baisses d'impôts, hausse des dépenses publiques).` },
        { recto: r`Pourquoi rendre la banque centrale indépendante ?`, verso: r`Pour qu'elle résiste aux pressions politiques et que les anticipations d'inflation restent proches de la cible.` },
        { recto: r`Pourquoi les contraintes de capacité font-elles monter les prix ?`, verso: r`À court terme, les entreprises ne peuvent pas répondre à la demande excédentaire : elles augmentent leurs prix (et les salaires s'envolent quand toutes font de même).` },
        { recto: r`Quel est le meilleur résultat visé par une banque centrale qui cible l'inflation ?`, verso: r`L'inflation à la cible et le chômage au taux stabilisant l'inflation (pas le plein emploi).` },
        { recto: r`Pourquoi une banque centrale indépendante et crédible peut-elle empêcher un choc pétrolier de déclencher une spirale salaires-prix ?`, verso: r`Sa cible est crédible : les anticipations d'inflation restent fixées près de la cible, donc l'inflation anticipée ne s'ajuste pas à la hausse et la courbe de Phillips ne monte pas année après année.` },
      ],
    },
  ],
  questions: [
    // L'inflation et ses coûts
    { id: 'pb1', notion: 'probleme', enonce: r`Vrai ou faux : quand le taux d'inflation baisse, le niveau général des prix baisse.`,
      choix: [r`Faux : le niveau des prix ne baisse que si le taux d'inflation devient négatif`, r`Vrai : une baisse du taux d'inflation, c'est une déflation`, r`Vrai, mais seulement si le taux baisse plusieurs années de suite`], bonne: 0,
      pourquoi: [r`Une baisse du <b>taux</b> d'inflation est une désinflation : tant que le taux reste positif, le <b>niveau</b> des prix monte encore, moins vite.`, r`Piège niveau / taux : la déflation est une baisse du <b>niveau</b> général des prix, pas du taux d'inflation.`, r`La durée ne change rien : un taux positif qui baisse longtemps fait monter les prix de moins en moins vite, sans les faire baisser.`] },
    { id: 'pb2', notion: 'probleme', enonce: r`Laquelle de ces affirmations est <b>fausse</b> ?`,
      choix: [r`La désinflation est une baisse du taux d'inflation.`, r`La déflation est une baisse du niveau général des prix.`, r`Zéro inflation : un niveau des prix constant d'une année sur l'autre.`, r`Pendant une désinflation, le niveau général des prix baisse.`], bonne: 3,
      pourquoi: [r`C'est la définition des diapositives : vraie.`, r`C'est la définition des diapositives : vraie.`, r`C'est la définition des diapositives : vraie.`, r`Fausse : pendant une désinflation, les prix montent encore, seulement moins vite. Une baisse du niveau des prix, c'est une déflation.`] },
    { id: 'pbg1', notion: 'probleme', enonce: r`L'inflation se révèle plus forte que prévu alors que le taux nominal d'un prêt est fixe. Le taux d'intérêt réel de ce prêt :`,
      choix: [r`baisse, et c'est le prêteur qui y perd`, r`monte, et c'est l'emprunteur qui y perd`, r`ne change pas, car le taux nominal est fixé par contrat`, r`baisse, et c'est l'emprunteur qui y perd`], bonne: 0,
      pourquoi: [r`Taux réel = taux nominal − taux d'inflation : à taux nominal fixe, plus d'inflation veut dire un taux réel plus bas. L'inflation réduit la valeur réelle de la dette : bon pour l'emprunteur, mauvais pour le créancier.`, r`Sens inversé : l'inflation se <b>retranche</b> du taux nominal dans l'équation de Fisher.`, r`Le contrat fixe le taux <b>nominal</b> ; le taux réel dépend aussi de l'inflation.`, r`Le sens de variation est juste, mais pas le perdant : une dette qui vaut moins en termes réels avantage celui qui la rembourse.`] },
    { id: 'pb3', notion: 'probleme', enonce: r`L'inflation se révèle plus forte que prévu. Qui y gagne ?`, choix: ['un ménage qui rembourse un emprunt immobilier à taux nominal fixe', 'une banque qui a prêté à taux nominal fixe', 'un retraité dont la pension est fixée en euros'], bonne: 0,
      pourquoi: [r`Sa dette reste la même en euros, mais elle pèse moins en termes réels.`, r`Le prêteur y perd : les remboursements qu'il reçoit achètent moins de biens et services.`, r`Un revenu fixé en termes nominaux achète de moins en moins quand les prix montent.`] },
    { id: 'pb4', notion: 'probleme', enonce: r`Un taux d'inflation constant et positif, année après année, signifie que le niveau général des prix :`,
      choix: [r`est constant d'une année sur l'autre`, r`augmente chaque année du même pourcentage`, r`augmente de plus en plus vite`, r`augmente, mais de moins en moins vite`], bonne: 1,
      pourquoi: [r`Piège niveau / taux : un niveau constant, c'est zéro inflation (un taux nul), pas un taux constant.`, r`Le taux mesure la vitesse de hausse du niveau : s'il est constant et positif, les prix montent chaque année au même rythme.`, r`Des prix qui montent de plus en plus vite, c'est un taux d'inflation qui augmente.`, r`Des prix qui montent de moins en moins vite, c'est une désinflation : le taux baisse.`] },
    { id: 'pb5', notion: 'probleme', enonce: r`Un pays passe de 2 % à 40 % d'inflation par an, très variable d'un mois à l'autre. Lequel de ces effets est un coût de menu ?`,
      choix: [r`un supermarché mobilise des employés chaque semaine pour changer les prix affichés en rayon`, r`un retraité dont la pension est fixée en euros achète de moins en moins de biens`, r`une entreprise ne sait plus si la hausse du prix de l'acier signale une pénurie ou une hausse générale`], bonne: 0,
      pourquoi: [r`Coûts de menu : les entreprises doivent mettre à jour leurs prix plus fréquemment quand l'inflation est élevée.`, r`C'est un coût réel, mais c'est un effet de <b>redistribution</b> : l'inflation prend à ceux dont le revenu est fixé en termes nominaux.`, r`C'est le brouillage des <b>prix relatifs</b> : on ne distingue plus le signal du bruit. Un autre coût de l'inflation élevée.`] },
    { id: 'pb6', notion: 'probleme', enonce: r`Selon les diapositives, pourquoi la déflation pourrait-elle avoir des conséquences encore plus dramatiques qu'une inflation élevée ?`,
      choix: [r`les ménages reportent leurs achats, ce qui s'apparente à un choc négatif sur la demande globale`, r`les entreprises baissent leurs prix plus souvent, ce qui multiplie leurs coûts de menu`, r`les créanciers y perdent, car la valeur réelle des dettes qu'on leur doit diminue`, r`le taux d'intérêt réel devient négatif, ce qui décourage l'épargne des ménages`], bonne: 0,
      pourquoi: [r`C'est l'argument de la diapositive : on attend que les biens (surtout durables) soient moins chers, et la demande globale recule. S'y ajoute le fardeau réel de la dette, qui s'alourdit.`, r`Les coûts de menu sont cités pour l'inflation élevée, pas comme le danger de la déflation.`, r`C'est l'inverse : la déflation <b>alourdit</b> le fardeau réel de la dette ; les créanciers y gagnent, les emprunteurs y perdent.`, r`Avec des prix qui baissent, le taux réel est au-dessus du taux nominal : il ne devient pas négatif.`] },
    { id: 'pb7', notion: 'probleme', enonce: r`En période de déflation, avec un taux d'intérêt nominal positif, le taux d'intérêt réel est :`,
      choix: [r`inférieur au taux nominal`, r`supérieur au taux nominal`, r`égal au taux nominal, car les prix ne montent pas`, r`négatif, car les prix baissent`], bonne: 1,
      pourquoi: [r`Ce serait vrai avec de l'inflation. Ici le taux d'inflation est négatif : on retranche un nombre négatif.`, r`Taux réel = taux nominal − taux d'inflation ; avec un taux d'inflation négatif, le taux réel dépasse le taux nominal. C'est pourquoi la déflation alourdit le coût réel du crédit.`, r`Le taux réel n'égale le taux nominal qu'à zéro inflation ; en déflation, les prix baissent.`, r`Sens inversé : la baisse des prix fait <b>monter</b> le taux réel, au-dessus d'un taux nominal déjà positif.`] },
    { id: 'pbg2', notion: 'probleme', enonce: r`Selon les diapositives, chacun de ces effets est un problème de l'inflation élevée, <b>sauf</b> un. Lequel ?`,
      choix: [r`elle réduit la valeur réelle des revenus nominaux fixes, comme les pensions`, r`elle brouille la distinction entre variations des prix relatifs et inflation`, r`elle oblige les entreprises à mettre à jour leurs prix plus souvent`, r`elle alourdit le fardeau réel des dettes que doivent les emprunteurs`], bonne: 3,
      pourquoi: [r`Cité par la diapositive : les retraités à revenu nominal fixe perdent en valeur réelle.`, r`Cité : une inflation élevée est souvent volatile, et les producteurs distinguent mal un prix relatif qui bouge d'une hausse générale.`, r`Cité : ce sont les coûts de menu.`, r`C'est l'intrus : l'inflation <b>réduit</b> la valeur réelle de la dette (bon pour les emprunteurs). C'est la déflation qui alourdit le fardeau réel de la dette.`] },
    { id: 'pb9', notion: 'probleme', enonce: r`Une inflation élevée gêne les décisions économiques surtout parce que :`, choix: ['elle est aussi volatile, ce qui brouille le signal envoyé par les prix relatifs', 'elle fait baisser tous les salaires nominaux, ce qui décourage les salariés et l\'embauche', 'elle augmente la valeur réelle des dettes, ce qui freine l\'investissement des emprunteurs'], bonne: 0,
      pourquoi: [r`On ne sait plus si un prix monte parce que le bien est devenu plus rare ou simplement parce que tout augmente.`, r`Avec de l'inflation, les salaires nominaux ont plutôt tendance à monter.`, r`C'est l'inverse : l'inflation <b>réduit</b> la valeur réelle des dettes. C'est la déflation qui l'augmente.`] },
    { id: 'pbo1', notion: 'probleme', ouverte: true, enonce: r`Distinguez l'inflation, la déflation et la désinflation.`,
      modele: r`L'inflation est une hausse du niveau général des prix, mesurée en général sur un an. La déflation est une baisse du niveau général des prix : le taux d'inflation est négatif. La désinflation est une baisse du taux d'inflation : les prix continuent de monter, mais moins vite. Par exemple, une inflation qui passe de 6 % à 2 % est une désinflation, pas une déflation.`,
      attendu: [r`Inflation : <b>hausse du niveau général</b> des prix.`, r`Déflation : <b>baisse du niveau</b> des prix (taux négatif).`, r`Désinflation : <b>baisse du taux</b> d'inflation, les prix montent encore.`, r`Un exemple ou la distinction explicite entre niveau et taux.`] },
    { id: 'pbo2', notion: 'probleme', ouverte: true, enonce: r`Qui gagne et qui perd quand l'inflation est élevée ? Appuyez-vous sur la notion de taux d'intérêt réel.`,
      modele: r`Le taux d'intérêt réel est le taux nominal moins l'inflation (équation de Fisher). Quand l'inflation monte alors que le taux nominal est fixe, le taux réel baisse. Les emprunteurs qui ont une dette nominale y gagnent : leur dette reste la même en euros mais pèse moins en termes réels. Les prêteurs à taux fixe y perdent, car ce qu'on leur rembourse achète moins de biens. Ceux dont le revenu est fixé en termes nominaux, comme les retraités, y perdent aussi.`,
      attendu: [r`Taux réel = taux nominal − inflation.`, r`Gagnants : les <b>emprunteurs</b> à dette nominale.`, r`Perdants : les <b>prêteurs</b> à taux fixe et les <b>revenus nominaux fixes</b> (retraités).`] },
    { id: 'pbo3', notion: 'probleme', ouverte: true, enonce: r`Expliquez pourquoi une déflation durable est dangereuse pour l'économie.`,
      modele: r`Quand les prix baissent, les ménages reportent leurs achats, surtout de biens durables, car ils s'attendent à payer moins cher plus tard : cela s'apparente à un choc négatif sur la demande globale. La déflation alourdit aussi le fardeau réel de la dette, ce qui amène les ménages à réduire leur consommation pour retrouver leur richesse cible. La consommation baisse, donc la demande agrégée et l'activité baissent. Des dépenses plus faibles font encore baisser les prix : c'est un cercle vicieux de baisse des prix et de stagnation.`,
      attendu: [r`Le <b>report de la consommation</b> (biens durables moins chers demain), comme un choc négatif sur la demande globale.`, r`La hausse du <b>fardeau réel de la dette</b> : on consomme moins pour retrouver sa <b>richesse cible</b>.`, r`La baisse de la demande globale et le <b>cercle vicieux</b>.`] },

    // L'inflation, un conflit de partage
    { id: 'cf1', notion: 'conflit', enonce: r`D'après la diapositive « Niveau de prix stable », il y a une pression à la hausse sur les salaires et les prix quand :`,
      choix: [r`les revendications de salaire réel et de bénéfices réels dépassent, ensemble, la productivité totale`, r`le salaire réel revendiqué par les travailleurs dépasse le salaire réel de l'année précédente`, r`les prétentions de bénéfices réels des entreprises dépassent les revendications des travailleurs`, r`la productivité totale dépasse la somme des salaires réels et des bénéfices réels revendiqués`], bonne: 0,
      pourquoi: [r`C'est le cas d'un chômage inférieur à l'équilibre : les deux camps réclament plus que le « gâteau » à partager.`, r`Ce qui compte n'est pas la comparaison avec l'an dernier, mais la somme des revendications face à la productivité.`, r`Peu importe qui réclame le plus : c'est la <b>somme</b> des deux revendications qui est comparée à la productivité.`, r`C'est l'inverse : quand la productivité dépasse les revendications (chômage au-dessus de l'équilibre), la pression est à la baisse.`] },
    { id: 'cf2', notion: 'conflit', enonce: r`La courbe des salaires indique :`, choix: ['le salaire réel qui résulte des prix choisis par les entreprises pour maximiser leur profit', "le salaire réel nécessaire, à chaque niveau d'emploi, pour inciter les salariés à travailler dur", 'le salaire nominal minimum fixé par le gouvernement'], bonne: 1,
      pourquoi: [r`C'est la définition de la courbe des <b>prix</b>.`, r`Plus l'emploi est élevé, plus ce salaire réel est élevé : la courbe monte.`, r`La courbe porte sur le salaire <b>réel</b> et vient du comportement des entreprises (service RH), pas de la loi.`] },
    { id: 'cf3', notion: 'conflit', enonce: r`Selon la diapositive « Causes de l'inflation », l'inflation peut venir de chacune de ces évolutions, <b>sauf</b> :`,
      choix: [r`une concurrence plus forte entre les entreprises`, r`une réduction de la concurrence entre les entreprises`, r`un pouvoir de négociation des travailleurs plus élevé`, r`un niveau d'emploi plus élevé`], bonne: 0,
      pourquoi: [r`C'est l'intrus : plus de concurrence réduit le pouvoir des entreprises sur leurs consommateurs (marges plus faibles), ce qui pousse plutôt les prix à la baisse.`, r`Citée : les entreprises gagnent du pouvoir de négociation sur leurs consommateurs.`, r`Citée : les travailleurs gagnent du pouvoir face aux entreprises.`, r`Citée : un emploi plus élevé renforce la position de négociation des travailleurs.`] },
    { id: 'cf4', notion: 'conflit', enonce: r`Les syndicats deviennent plus puissants. Sur le graphique du marché du travail :`, choix: ['on se déplace le long de la courbe des salaires', 'la courbe des prix se déplace vers le haut', 'la courbe des salaires se déplace vers le haut'], bonne: 2,
      pourquoi: [r`Un déplacement le long de la courbe vient d'une variation de l'emploi (cycle économique), pas d'un changement des institutions.`, r`La courbe des prix dépend des marges des entreprises, pas du pouvoir des syndicats.`, r`À chaque niveau d'emploi, les salariés obtiennent un salaire réel plus élevé : toute la courbe monte.`] },
    { id: 'cf5', notion: 'conflit', enonce: r`Vrai ou faux : pendant un boom, la courbe des salaires se déplace vers le haut, car les travailleurs ont plus de pouvoir de négociation.`,
      choix: [r`Faux : on se déplace le long de la courbe des salaires, vers plus d'emploi`, r`Vrai : un emploi plus élevé déplace la courbe des salaires vers le haut`, r`Faux : pendant un boom, c'est la courbe des prix qui descend`], bonne: 0,
      pourquoi: [r`Le pouvoir de négociation monte bien, mais <b>parce que</b> l'emploi augmente : c'est un mouvement le long de la courbe. Elle ne se déplace que si quelque chose change à emploi donné (des syndicats plus puissants, par exemple).`, r`Piège classique : déplacement <b>le long</b> de la courbe (l'emploi change) et déplacement <b>de</b> la courbe (autre cause) ne sont pas la même chose.`, r`La courbe des prix descend avec moins de concurrence ou un choc d'offre, pas parce que l'emploi augmente.`] },
    { id: 'cf6', notion: 'conflit', enonce: r`Selon la diapositive « Inflation et demande globale », pendant la spirale salaires-prix qui suit une hausse de la demande globale :`,
      choix: [r`salaires et prix augmentent, mais le salaire réel n'augmente pas`, r`les salaires montent plus vite que les prix : le salaire réel augmente`, r`les prix montent plus vite que les salaires : l'emploi recule`, r`le salaire réel augmente, ce qui réduit l'emploi et arrête la spirale`], bonne: 0,
      pourquoi: [r`C'est la diapositive : inflation des prix et des salaires, salaire réel inchangé. Comme il ne monte pas, l'emploi reste élevé… et la spirale continue.`, r`Si le salaire réel augmentait, la spirale s'arrêterait : c'est justement parce que les prix rattrapent les salaires qu'elle se poursuit.`, r`Les prix suivent les coûts salariaux, ils ne les dépassent pas durablement ; et l'emploi reste élevé.`, r`Le salaire réel ne monte pas, et c'est pour cela que l'emploi reste élevé et que la spirale se poursuit.`] },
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
    { id: 'ph1', notion: 'phillips', enonce: r`Pendant un boom, l'emploi continue d'augmenter. Que devient l'écart de négociation ?`,
      choix: [r`il augmente : on monte le long de la courbe des salaires, la courbe des prix ne bouge pas`, r`il ne change pas : aucune des deux courbes ne se déplace`, r`il diminue : la courbe des prix monte quand les entreprises produisent plus`, r`il s'annule : les salaires nominaux finissent par rattraper la courbe des salaires`], bonne: 0,
      pourquoi: [r`L'écart est la distance entre les deux courbes au niveau d'emploi actuel : plus l'emploi est élevé, plus la courbe des salaires est haute, et la courbe des prix est plate.`, r`Les courbes ne bougent pas, mais on se déplace <b>le long</b> de la courbe des salaires : l'écart change avec l'emploi.`, r`La courbe des prix ne dépend pas du niveau de production dans le modèle.`, r`Les hausses de salaires nominaux sont suivies par les prix : le salaire réel ne rattrape pas la courbe des salaires, l'écart subsiste.`] },
    { id: 'phg1', notion: 'phillips', enonce: r`D'après les diapositives, l'écart de négociation est la différence entre :`,
      choix: [r`le salaire réel requis pour encourager l'effort et celui qui laisse aux entreprises assez de bénéfices`, r`le salaire nominal demandé par les syndicats et le salaire nominal offert par les entreprises`, r`le salaire réel requis pour encourager l'effort et le salaire minimum fixé par l'État`, r`le salaire réel de cette année et le salaire réel de l'année précédente`], bonne: 0,
      pourquoi: [r`C'est la définition : courbe des salaires (effort) contre courbe des prix (bénéfices suffisants pour maintenir l'activité).`, r`L'écart porte sur des salaires <b>réels</b>, et sur ce qui est requis de chaque côté, pas sur une négociation nominale.`, r`Le salaire minimum n'intervient pas : la courbe des prix représente les bénéfices des entreprises.`, r`L'écart est mesuré au niveau d'emploi actuel, entre deux courbes, pas d'une année à l'autre.`] },
    { id: 'ph2', notion: 'phillips', enonce: r`Le chômage passe sous son niveau d'équilibre. L'écart de négociation devient :`, choix: ['négatif, et les prix baissent', 'positif, et les prix montent', 'nul, et les prix sont stables'], bonne: 1,
      pourquoi: [r`C'est le cas d'un chômage <b>au-dessus</b> de l'équilibre (récession).`, r`Avec peu de chômage, le salaire réel demandé dépasse celui que les marges permettent.`, r`L'écart n'est nul qu'à l'équilibre du marché du travail.`] },
    { id: 'ph3', notion: 'phillips', enonce: r`Sans inflation anticipée, un écart de négociation positif apparaît. Au bout d'un an de hausse des salaires puis des prix, le salaire réel :`,
      choix: [r`est inchangé : salaires nominaux et prix ont monté du même pourcentage`, r`a augmenté, du montant de l'écart de négociation`, r`a baissé, car les prix ont monté plus vite que les salaires`], bonne: 0,
      pourquoi: [r`Les RH relèvent les salaires nominaux, puis les entreprises répercutent la hausse des coûts dans leurs prix : le salaire réel revient sur la courbe des prix. D'où l'inflation sans gain de salaire réel.`, r`Piège nominal / réel : c'est le salaire <b>nominal</b> qui monte de l'écart ; le salaire réel est rattrapé par les prix.`, r`Avec une marge constante, les prix montent du même pourcentage que les coûts salariaux, pas plus.`] },
    { id: 'ph4', notion: 'phillips', enonce: r`Pourquoi les RH doivent-ils relever les salaires quand le chômage est faible ?`, choix: ['les entreprises font plus de profits et choisissent de les partager pour fidéliser leurs salariés', "perdre son emploi coûte moins cher au salarié : il faut le payer plus pour qu'il travaille efficacement", 'le gouvernement relève le salaire minimum pendant les booms, et les autres salaires suivent'], bonne: 1,
      pourquoi: [r`Le modèle ne repose pas sur la générosité : le salaire sert à motiver.`, r`Avec peu de chômage, un salarié licencié retrouve vite un emploi. La menace de perdre son poste pèse moins.`, r`Le salaire minimum n'intervient pas dans ce mécanisme.`] },
    { id: 'ph5', notion: 'phillips', enonce: r`Selon la diapositive « L'écart de négociation », quand l'écart de négociation est-il négatif ?`,
      choix: [r`quand le chômage est au-dessus de l'équilibre, ce qui entraîne une déflation`, r`quand le chômage est en dessous de l'équilibre, ce qui entraîne une inflation`, r`quand le marché du travail est à l'équilibre, ce qui stabilise les prix`, r`quand le chômage est au-dessus de l'équilibre, ce qui entraîne une inflation`], bonne: 0,
      pourquoi: [r`C'est la diapositive : chômage au-dessus de l'équilibre, écart négatif et déflation (sans inflation anticipée).`, r`C'est le cas d'un écart <b>positif</b>.`, r`À l'équilibre, l'écart est <b>nul</b> et le niveau des prix constant.`, r`Le constat sur le chômage est juste, mais la conséquence est inversée : un écart négatif pousse salaires et prix à la baisse.`] },
    { id: 'ph6', notion: 'phillips', enonce: r`Dans le modèle sans inflation anticipée, l'inflation est nulle quand :`, choix: ['le chômage est nul', "le chômage est à son niveau d'équilibre du marché du travail", 'la demande agrégée est à son maximum'], bonne: 1,
      pourquoi: [r`Un chômage nul n'existe pas dans le modèle, et plus le chômage est bas, plus l'écart de négociation est grand.`, r`À l'équilibre (6 % dans l'exemple), l'écart de négociation est nul : les prix sont stables.`, r`Une demande agrégée très forte fait baisser le chômage : c'est là que l'inflation est la plus forte.`] },
    { id: 'ph7', notion: 'phillips', enonce: r`Un plan de relance augmente la demande agrégée. Quel enchaînement est celui du modèle ?`,
      choix: [r`production en hausse, chômage en baisse, montée le long de la courbe des salaires, écart de négociation positif, salaires puis prix en hausse`, r`production en hausse, chômage en baisse, déplacement de la courbe des salaires vers le haut, salaires puis prix en hausse`, r`production en hausse, prix en hausse car la demande dépasse l'offre, puis salaires en hausse, puis chômage en baisse`], bonne: 0,
      pourquoi: [r`On relie trois modèles : multiplicateur (production), marché du travail (écart de négociation), courbe de Phillips (inflation).`, r`Un boom ne déplace pas la courbe des salaires : on se déplace <b>le long</b> de cette courbe. Elle ne monte que si le pouvoir des salariés change (syndicats, assurance chômage).`, r`Dans le modèle, les prix suivent les coûts : ce sont d'abord les salaires qui montent, parce que le chômage a baissé. L'ordre est inversé.`] },
    { id: 'ph8', notion: 'phillips', enonce: r`Le décideur public lit la courbe de Phillips comme un menu. Son idéal F combine l'inflation à la cible et le plein emploi. Pourquoi retient-il un autre point de la courbe ?`,
      choix: [r`F n'est pas sur la courbe de Phillips : se rapprocher du plein emploi impose une inflation au-dessus de la cible`, r`F est sur la courbe, mais l'atteindre exigerait un taux d'intérêt nominal négatif, impossible`, r`F n'est pas sur la courbe : le plein emploi exigerait une déflation, que la cible interdit`], bonne: 0,
      pourquoi: [r`La courbe de Phillips est l'ensemble des possibles. Il choisit le point de la courbe situé sur la courbe d'indifférence la plus proche de F : un compromis entre emploi et inflation.`, r`Le problème n'est pas l'instrument : F n'appartient pas à l'ensemble des possibles.`, r`Le long de la courbe, plus d'emploi va avec <b>plus</b> d'inflation, pas avec une déflation.`] },
    { id: 'ph9', notion: 'phillips', enonce: r`Sans inflation anticipée, un écart de négociation négatif persiste pendant une récession. Il en résulte :`,
      choix: [r`une baisse du niveau des prix, chaque année`, r`une baisse du taux d'inflation, mais des prix qui montent encore`, r`une baisse du salaire réel, chaque année`, r`une baisse ponctuelle des prix, puis des prix stables`], bonne: 0,
      pourquoi: [r`Sans anticipations, inflation = écart de négociation : un écart négatif qui persiste donne une déflation qui persiste (récession → déflation, diapositive du cycle).`, r`Ce serait une désinflation ; elle suppose une inflation anticipée positive, que l'énoncé exclut.`, r`Salaires et prix baissent ensemble : le salaire réel reste sur la courbe des prix.`, r`Tant que l'écart reste négatif, la baisse recommence chaque année.`] },
    { id: 'ph10', notion: 'phillips', enonce: r`Pourquoi, dans le modèle sans inflation anticipée, l'inflation est-elle égale à l'écart de négociation ?`,
      choix: [r`les salaires montent de l'écart ; ce sont les seuls coûts et la marge est constante, donc les prix montent du même pourcentage`, r`les entreprises montent leurs prix de l'écart pour que le salaire réel rejoigne la courbe des salaires, où l'écart s'annule`, r`les prix montent du double de l'écart : une fois pour suivre les salaires, une fois pour reconstituer la marge`], bonne: 0,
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
    { id: 'ang1', notion: 'anticipations', enonce: r`D'après la diapositive « Le rôle des anticipations », l'inflation est égale à :`,
      choix: [r`l'inflation anticipée plus l'écart de négociation`, r`l'inflation anticipée moins l'écart de négociation`, r`l'écart de négociation, quelles que soient les anticipations`, r`l'inflation de l'an dernier plus le taux de chômage`], bonne: 0,
      pourquoi: [r`C'est la relation du cours : inflation = inflation anticipée + écart de négociation.`, r`Le signe est faux : un écart positif <b>ajoute</b> de l'inflation.`, r`C'était le cas du modèle sans anticipations ; ici, les anticipations comptent et déplacent la courbe.`, r`C'est le chômage qui détermine l'écart, il ne s'additionne pas tel quel à l'inflation.`] },
    { id: 'ang2', notion: 'anticipations', enonce: r`Vrai ou faux : à l'équilibre du marché du travail, l'inflation est nulle.`,
      choix: [r`Faux : elle est constante, égale à l'inflation anticipée`, r`Vrai : l'écart de négociation est nul, donc l'inflation aussi`, r`Vrai, mais seulement si la banque centrale cible 0 %`], bonne: 0,
      pourquoi: [r`À l'équilibre, l'écart de négociation est nul : inflation = inflation anticipée. Elle est <b>stable</b>, pas forcément nulle.`, r`C'est vrai seulement sans inflation anticipée. Avec des anticipations, un écart nul laisse l'inflation égale à l'inflation anticipée.`, r`La cible n'entre pas dans la relation : ce sont les anticipations qui fixent l'inflation à l'équilibre.`] },
    { id: 'an1', notion: 'anticipations', enonce: r`Selon le cours, le taux de stabilisation de l'inflation est le taux de chômage qui :`,
      choix: [r`maintient l'inflation constante d'une année sur l'autre`, r`rend l'écart de négociation positif, mais sans spirale`, r`correspond au plein emploi : chacun trouve un travail`, r`ramène l'inflation à la cible de la banque centrale`], bonne: 0,
      pourquoi: [r`Définition de la diapositive « Le rôle des anticipations » : à ce taux, l'écart de négociation est nul et l'inflation ne bouge plus, elle reste égale à l'inflation anticipée.`, r`Un écart positif fait monter l'inflation chaque année (« tant que l'écart de négociation persiste, l'inflation augmente ») : au taux stabilisant, l'écart est nul.`, r`C'est le chômage de l'équilibre du marché du travail : il comporte toujours du chômage. Le plein emploi (sur l'offre de travail) est hors d'atteinte.`, r`L'inflation y est stable, mais à son niveau anticipé, qui peut être loin de la cible : ramener les anticipations vers la cible est le rôle du ciblage.`] },
    { id: 'an2', notion: 'anticipations', enonce: r`Selon les diapositives, combien existe-t-il de taux de chômage auxquels l'inflation est stable ?`,
      choix: [r`un seul : le taux de stabilisation de l'inflation`, r`un par niveau d'inflation anticipée`, r`une infinité : chaque point de la courbe de Phillips`, r`aucun : l'arbitrage n'est jamais stable`], bonne: 0,
      pourquoi: [r`« Il n'y a qu'un seul taux de chômage auquel l'inflation est stable » : celui de l'équilibre du marché du travail, où l'écart de négociation est nul.`, r`Piège : l'inflation anticipée change le <b>niveau</b> de l'inflation stable, pas le taux de chômage où l'écart est nul.`, r`Ailleurs que sur ce taux, l'écart de négociation n'est pas nul et l'inflation change d'année en année.`, r`L'arbitrage n'est pas stable, mais il existe bien un taux de chômage où l'inflation l'est.`] },
    { id: 'an3', notion: 'anticipations', enonce: r`Un gouvernement maintient durablement le chômage sous le taux stabilisant l'inflation. Dans le modèle, l'inflation :`, choix: ['est plus élevée, mais stable', 'augmente année après année', 'revient peu à peu à zéro'], bonne: 1,
      pourquoi: [r`Ce serait vrai si les anticipations ne bougeaient pas. Mais elles suivent l'inflation passée.`, r`L'écart de négociation reste positif et s'ajoute chaque année à une inflation anticipée de plus en plus haute.`, r`L'inflation ne recule que si l'écart de négociation est négatif, donc avec un chômage élevé.`] },
    { id: 'an4', notion: 'anticipations', enonce: r`L'inflation anticipée est élevée et ne baisse pas d'elle-même. Pour faire reculer l'inflation, le modèle implique qu'il faut :`,
      choix: [r`un chômage au-dessus du taux stabilisant l'inflation, pour rendre l'écart négatif`, r`un chômage égal au taux stabilisant l'inflation, pour stabiliser les prix`, r`un chômage sous le taux stabilisant l'inflation, pour relancer la production`], bonne: 0,
      pourquoi: [r`Inflation = anticipée + écart : si l'inflation anticipée ne bouge pas, seul un écart négatif fait passer l'inflation en dessous.`, r`Au taux stabilisant, l'inflation est stable… au niveau élevé de l'inflation anticipée : elle ne recule pas.`, r`Un chômage plus bas crée un écart positif : l'inflation monte encore.`] },
    { id: 'an5', notion: 'anticipations', enonce: r`Selon le cours, qu'est-ce qui déplace la courbe de Phillips vers le haut ?`,
      choix: [r`une baisse du taux de chômage`, r`une hausse de l'inflation anticipée`, r`une hausse de la demande globale`, r`une baisse du prix du pétrole`], bonne: 1,
      pourquoi: [r`Une baisse du chômage est un mouvement <b>le long</b> de la courbe.`, r`Les attentes concernant les prix futurs déplacent la courbe : chaque point de chômage correspond à plus d'inflation.`, r`La demande globale change l'emploi : on glisse le long de la courbe.`, r`Un choc d'offre favorable : il déplacerait la courbe dans l'autre sens.`] },
    { id: 'an6', notion: 'anticipations', enonce: r`Après un boom qui a fait monter l'inflation, le chômage revient au taux stabilisant l'inflation. Dans le modèle, l'inflation :`,
      choix: [r`se stabilise au niveau atteint pendant le boom`, r`revient à son niveau d'avant le boom`, r`continue d'augmenter, pour rattraper le boom`, r`passe sous son niveau d'avant le boom`], bonne: 0,
      pourquoi: [r`Résultat contre-intuitif : l'écart devient nul, mais l'inflation anticipée a suivi l'inflation passée. L'inflation reste là où elle est arrivée.`, r`Un écart nul stabilise l'inflation, il ne la fait pas redescendre : pour cela, il faudrait un écart négatif ou une baisse des anticipations.`, r`Elle ne monte que si l'écart reste positif, donc si le chômage reste trop bas.`, r`Il faudrait un chômage au-dessus du taux stabilisant (écart négatif).`] },
    { id: 'an7', notion: 'anticipations', enonce: r`Le chômage passe sous le taux stabilisant l'inflation. Quand la courbe de Phillips se déplace-t-elle vers le haut ?`,
      choix: [r`immédiatement, dès que le chômage baisse et que les salaires commencent à monter`, r`à la période suivante, quand l'inflation passée a fait monter l'inflation anticipée`, r`jamais : le chômage a baissé, donc seul le point se déplace le long de la courbe`], bonne: 1,
      pourquoi: [r`Dans un premier temps, on glisse le long de la courbe : moins de chômage, plus d'inflation.`, r`C'est la hausse de l'inflation anticipée qui déplace la courbe, et elle suit l'inflation de l'année écoulée.`, r`Si le chômage reste bas, les anticipations montent et la courbe finit par se déplacer.`] },
    { id: 'an8', notion: 'anticipations', enonce: r`Vrai ou faux : un chômage durablement au-dessus du taux stabilisant l'inflation finit par stabiliser l'inflation à un niveau plus bas.`,
      choix: [r`Faux : l'inflation continue de baisser chaque année tant que l'écart reste négatif`, r`Vrai : l'inflation baisse une fois, puis se stabilise plus bas`, r`Vrai : l'inflation anticipée baisse, ce qui ramène l'écart à zéro`], bonne: 0,
      pourquoi: [r`Chaque année, l'inflation passe sous l'inflation anticipée, qui recule à son tour : l'inflation ne se stabilise qu'au taux de chômage stabilisant.`, r`C'est ce qui se passe quand le chômage <b>revient</b> au taux stabilisant, pas quand il reste au-dessus.`, r`L'écart de négociation dépend du chômage, pas des anticipations : tant que le chômage reste au-dessus du taux stabilisant, l'écart reste négatif.`] },
    { id: 'an9', notion: 'anticipations', enonce: r`Aux États-Unis, entre les années 1960 et le début des années 1980, la courbe de Phillips :`, choix: ['est restée stable', "s'est déplacée vers le haut à plusieurs reprises", "s'est déplacée vers le bas à plusieurs reprises"], bonne: 1,
      pourquoi: [r`Les données de 1960 à 2014 ne s'alignent pas sur une seule courbe.`, r`Années 1960, début des années 1970, fin des années 1970 : trois courbes, chacune plus haute que la précédente.`, r`La courbe ne redescend qu'ensuite : elle est basse et plate depuis la fin des années 1990.`] },
    { id: 'an10', notion: 'anticipations', enonce: r`Pendant une spirale où l'inflation augmente chaque année, le salaire réel des salariés :`,
      choix: [r`ne change pas`, r`augmente chaque année, de l'écart de négociation`, r`baisse chaque année, de l'écart de négociation`], bonne: 0,
      pourquoi: [r`Salaires nominaux et prix montent ensemble : le salaire réel reste sur la courbe des prix. C'est la déception des salariés qui relance la spirale.`, r`Les salariés obtiennent des hausses nominales, mais les prix les rattrapent aussitôt.`, r`La marge des entreprises est constante : les prix ne montent pas plus que les salaires.`] },
    { id: 'ano1', notion: 'anticipations', ouverte: true, enonce: r`Expliquez pourquoi il n'existe pas d'arbitrage permanent entre inflation et chômage.`,
      modele: r`Si le gouvernement maintient le chômage sous le taux stabilisant l'inflation, un écart de négociation positif subsiste. L'inflation dépasse alors l'inflation anticipée. Comme ceux qui fixent les salaires et les prix anticipent l'inflation d'après celle de l'année précédente, l'inflation anticipée monte, ce qui déplace la courbe de Phillips vers le haut. Le même chômage bas s'accompagne donc d'une inflation toujours plus forte. L'arbitrage n'est que temporaire : seule une inflation croissante permet de garder le chômage sous ce taux.`,
      attendu: [r`Chômage trop bas : <b>écart de négociation positif</b> qui persiste.`, r`Les <b>anticipations d'inflation</b> s'ajustent à l'inflation passée.`, r`La <b>courbe de Phillips se déplace</b> vers le haut : inflation croissante.`, r`Conclusion : arbitrage <b>temporaire</b>, pas permanent.`] },
    { id: 'ano2', notion: 'anticipations', ouverte: true, enonce: r`L'inflation est stable et le chômage est au taux stabilisant l'inflation. Un boom fait passer durablement le chômage en dessous de ce taux. Décrivez l'évolution de l'inflation au fil des années et ce qui arrive à la courbe de Phillips.`,
      modele: r`L'inflation est la somme de l'inflation anticipée et de l'écart de négociation. Avec un chômage sous le taux stabilisant, l'écart est positif : la première année, l'inflation dépasse l'inflation anticipée, et l'économie se déplace le long de la courbe de Phillips. Les salariés n'ont rien gagné en salaire réel, car les prix ont suivi les salaires ; ceux qui fixent salaires et prix anticipent désormais l'inflation de l'année écoulée. L'année suivante, l'écart s'ajoute à cette inflation anticipée plus élevée : l'inflation monte encore, et la courbe de Phillips se déplace vers le haut. Tant que l'écart persiste, l'inflation augmente chaque année : l'arbitrage n'est pas stable.`,
      attendu: [r`La relation : inflation = <b>anticipée + écart</b>.`, r`Une inflation <b>croissante</b> chaque année tant que l'écart persiste.`, r`Année 1 : mouvement <b>le long</b> de la courbe ; ensuite la courbe <b>se déplace vers le haut</b>.`, r`La cause : les anticipations suivent l'inflation passée.`] },
    { id: 'ano3', notion: 'anticipations', ouverte: true, enonce: r`Définissez le taux de chômage stabilisant l'inflation et dites ce qui se passe quand le chômage s'en écarte.`,
      modele: r`C'est le taux de chômage, à l'équilibre du marché du travail, pour lequel l'inflation est constante. À ce taux, l'écart de négociation est nul : l'inflation reste égale à l'inflation anticipée. Si le chômage est plus bas, l'écart est positif et l'inflation augmente d'année en année. S'il est plus élevé, l'écart est négatif et l'inflation diminue d'année en année.`,
      attendu: [r`Le taux de chômage pour lequel l'inflation est <b>constante</b> (équilibre du marché du travail).`, r`Chômage <b>en dessous</b> : inflation croissante.`, r`Chômage <b>au-dessus</b> : inflation décroissante.`] },

    // Chocs d'offre et chocs de demande
    { id: 'ch1', notion: 'chocs', enonce: r`Trois événements : (1) le prix mondial du pétrole double ; (2) les ménages, inquiets, réduisent leur consommation ; (3) une assurance chômage plus généreuse renforce le pouvoir de négociation des salariés. Comment les classer ?`,
      choix: [r`(1) et (3) sont des chocs d'offre, (2) un choc de demande`, r`(1) est un choc d'offre, (2) et (3) des chocs de demande`, r`(2) et (3) sont des chocs d'offre, (1) un choc de demande`], bonne: 0,
      pourquoi: [r`Un choc d'offre passe par le marché du travail : (1) fait descendre la courbe des prix, (3) fait monter la courbe des salaires. (2) passe par la demande agrégée.`, r`(3) ne passe pas par la demande agrégée : il déplace la courbe des salaires, donc le chômage d'équilibre.`, r`Le pétrole passe par les coûts des entreprises et la courbe des prix : c'est un choc d'offre. La baisse de consommation est un choc de demande.`] },
    { id: 'ch2', notion: 'chocs', enonce: r`Une crise de confiance fait chuter l'investissement. L'inflation anticipée ne bouge pas. Dans le modèle :`,
      choix: [r`le chômage monte et l'inflation baisse : on glisse le long de la courbe de Phillips, qui ne bouge pas`, r`le chômage et l'inflation montent : la courbe de Phillips se déplace vers le haut`, r`le chômage monte et l'inflation baisse : la courbe de Phillips se déplace vers le bas`], bonne: 0,
      pourquoi: [r`Choc de demande négatif : la demande agrégée baisse, le chômage monte, l'écart de négociation baisse. La courbe ne bouge que si l'inflation anticipée change.`, r`Chômage et inflation qui montent ensemble, c'est la signature d'un choc d'<b>offre</b>.`, r`Le sens est juste, mais c'est un mouvement <b>le long</b> de la courbe. Elle ne se déplace pas tant que l'inflation anticipée est stable.`] },
    { id: 'ch3', notion: 'chocs', enonce: r`Qu'est-ce qui distingue un choc d'offre négatif d'un choc de demande négatif, selon le cours ?`,
      choix: [r`seul le choc d'offre peut faire monter en même temps le chômage et l'inflation`, r`seul le choc de demande fait monter le chômage`, r`seul le choc d'offre fait glisser l'économie le long de la courbe de Phillips`, r`seul le choc de demande modifie l'équilibre du marché du travail`], bonne: 0,
      pourquoi: [r`Le choc de demande négatif fait monter le chômage et baisser l'inflation ; le choc d'offre négatif peut faire monter les deux (années 1970).`, r`Les deux font monter le chômage ; c'est l'inflation qui les distingue.`, r`C'est le choc de demande qui fait glisser le long de la courbe ; le choc d'offre la déplace.`, r`C'est l'inverse : le choc d'offre change l'équilibre du marché du travail (courbe des prix).`] },
    { id: 'ch4', notion: 'chocs', enonce: r`Pourquoi un choc d'offre négatif fait-il monter l'inflation en même temps que le chômage ?`,
      choix: [r`la courbe des prix descend : le chômage d'équilibre monte, et à l'emploi de départ un écart de négociation positif apparaît`, r`il fait baisser la demande agrégée : les entreprises vendent moins, licencient et montent leurs prix pour compenser`, r`il déplace la courbe des prix vers le haut : le salaire réel compatible avec la marge monte, et un écart de négociation négatif apparaît`], bonne: 0,
      pourquoi: [r`Le nouvel équilibre du marché du travail est à un emploi plus faible. Tant que l'emploi reste au-dessus, l'écart est positif : inflation et chômage d'équilibre plus élevés à la fois.`, r`Une baisse de la demande agrégée fait <b>baisser</b> l'inflation. Le choc d'offre passe par le marché du travail.`, r`Moins de gâteau à partager, c'est un salaire réel compatible avec la marge plus bas : la courbe des prix descend, et l'écart devient positif.`] },
    { id: 'ch5', notion: 'chocs', enonce: r`Après une hausse durable du prix du pétrole, laquelle de ces affirmations est <b>fausse</b> ?`,
      choix: [r`la courbe des prix se déplace vers le bas`, r`les salaires réels baissent`, r`le chômage d'équilibre augmente`, r`la courbe des salaires se déplace vers le haut`], bonne: 3,
      pourquoi: [r`Vraie : c'est le premier maillon de la diapositive « Chocs pétroliers et inflation ».`, r`Vraie : les prix augmentent, les salaires réels baissent.`, r`Vraie : la courbe des prix plus basse croise la courbe des salaires à un emploi plus faible.`, r`Fausse : le choc pétrolier touche la courbe des <b>prix</b> ; la courbe des salaires, elle, ne bouge pas.`] },
    { id: 'ch6', notion: 'chocs', enonce: r`Après un choc pétrolier durable, la banque centrale veut retrouver une inflation stable. Le chômage compatible avec une inflation stable est désormais :`,
      choix: [r`plus élevé qu'avant le choc, car le nouvel équilibre du marché du travail est à un emploi plus faible`, r`le même qu'avant, une fois l'inflation retombée et le nouveau prix du pétrole intégré dans les prix`, r`plus faible, car les entreprises, qui paient des salaires réels plus bas, peuvent embaucher davantage`], bonne: 0,
      pourquoi: [r`La courbe des prix est descendue : elle croise la courbe des salaires plus à gauche. Le taux de chômage stabilisant l'inflation a monté.`, r`Le choc a déplacé une courbe du marché du travail : l'équilibre ne revient pas à l'ancien niveau tant que la courbe des prix reste basse.`, r`Un salaire réel plus bas sur la courbe des prix n'est compatible avec la courbe des salaires qu'à un emploi plus faible (chômage plus élevé).`] },
    { id: 'ch7', notion: 'chocs', enonce: r`Selon la diapositive « Chocs pétroliers et inflation », dans quel ordre s'enchaînent les effets d'une hausse du prix du pétrole ?`,
      choix: [r`courbe des prix vers le bas, prix en hausse, salaires réels en baisse, écart de négociation positif, inflation toujours plus élevée`, r`courbe des salaires vers le haut, salaires en hausse, prix en hausse, écart de négociation négatif, inflation en baisse`, r`courbe des prix vers le haut, prix en hausse, salaires réels en hausse, écart de négociation positif, inflation plus élevée`, r`courbe des prix vers le bas, prix en hausse, salaires réels en hausse, écart de négociation négatif, déflation`], bonne: 0,
      pourquoi: [r`C'est la chaîne de la diapositive : les salariés, dont le salaire réel a baissé, réclament des hausses ; l'écart positif entretient l'inflation.`, r`Le choc touche d'abord la courbe des prix, et l'écart qui en résulte est positif.`, r`La courbe des prix descend (moins à partager), et le salaire réel baisse.`, r`Le salaire réel baisse quand les prix montent ; l'écart devient positif, pas négatif.`] },
    { id: 'ch8', notion: 'chocs', enonce: r`Vrai ou faux : selon les diapositives, les chocs d'offre déplacent la courbe de Phillips en changeant l'équilibre du marché du travail.`,
      choix: [r`Vrai : le chômage d'équilibre change, donc la courbe aussi`, r`Faux : ils font glisser l'économie le long de la courbe`, r`Faux : seules les anticipations déplacent la courbe`], bonne: 0,
      pourquoi: [r`C'est la diapositive « Chocs d'offre » : en changeant l'équilibre du marché du travail, ils déplacent la courbe de Phillips.`, r`C'est le cas d'un choc de <b>demande</b>.`, r`Les anticipations la déplacent aussi, mais pas seules : les chocs d'offre sont l'autre cause du cours.`] },
    { id: 'ch9', notion: 'chocs', enonce: r`D'après la relation inflation = inflation anticipée + écart de négociation, quelles sont les deux façons de faire reculer une inflation élevée ?`,
      choix: [r`réduire l'écart de négociation ou faire baisser l'inflation anticipée`, r`augmenter la demande globale ou baisser le taux d'intérêt`, r`faire baisser l'inflation anticipée ou réduire le chômage`, r`réduire le chômage ou augmenter l'écart de négociation`], bonne: 0,
      pourquoi: [r`Ce sont les deux termes de la relation : un écart négatif (chômage plus élevé) ou des anticipations qui baissent (crédibilité de la banque centrale).`, r`Ces mesures relancent l'économie : elles augmentent l'écart, donc l'inflation.`, r`La première moitié est juste, mais réduire le chômage augmente l'écart de négociation.`, r`Les deux font monter l'inflation.`] },
    { id: 'ch10', notion: 'chocs', enonce: r`Pourquoi une hausse du prix du pétrole fait-elle baisser la courbe des prix ?`, choix: ['à marge inchangée, il reste moins à partager entre salariés et propriétaires une fois les importations payées', 'les entreprises réduisent leurs marges pour garder leurs clients malgré la hausse de leurs coûts', 'les salariés acceptent des salaires nominaux plus faibles pour préserver leur emploi face au choc'], bonne: 0,
      pourquoi: [r`Le gâteau national rétrécit. Les profits ne peuvent rester inchangés que si les salaires réels diminuent.`, r`C'est l'inverse : les entreprises <b>protègent</b> leurs marges en augmentant leurs prix.`, r`Les salaires nominaux ne baissent pas : ce sont les prix qui montent, et le salaire réel qui recule.`] },
    { id: 'ch11', notion: 'chocs', enonce: r`D'après les diapositives, les augmentations inattendues des prix du pétrole dans les années 1970 ont provoqué :`,
      choix: [r`une augmentation simultanée du chômage et des prix`, r`une hausse des prix et une baisse du chômage`, r`une hausse du chômage et une baisse des prix`, r`une baisse simultanée du chômage et des prix`], bonne: 0,
      pourquoi: [r`C'est la diapositive « Les chocs pétroliers dans les années 1970 » : la marque d'un choc d'offre négatif.`, r`Ce serait un glissement le long de la courbe de Phillips, après une hausse de la demande.`, r`C'est l'effet d'un choc de demande négatif, pas d'un choc pétrolier.`, r`Ce serait un choc d'offre favorable.`] },
    { id: 'cho1', notion: 'chocs', ouverte: true, enonce: r`Quelle différence entre un choc de demande négatif et un choc d'offre négatif, du point de vue de l'inflation et du chômage ?`,
      modele: r`Un choc de demande négatif est une baisse inattendue de la demande agrégée, par exemple une chute de l'investissement. L'emploi baisse, le chômage monte et l'écart de négociation devient négatif : l'inflation diminue. L'économie se déplace le long de la courbe de Phillips. Un choc d'offre négatif, comme une hausse du prix du pétrole, modifie l'équilibre du marché du travail : la courbe de Phillips se déplace vers le haut. Il peut faire monter en même temps le chômage et l'inflation.`,
      attendu: [r`Choc de demande négatif : <b>chômage en hausse, inflation en baisse</b>.`, r`Choc d'offre négatif : <b>chômage et inflation en hausse</b>.`, r`Mouvement <b>le long</b> de la courbe de Phillips contre <b>déplacement</b> de la courbe.`, r`Un exemple de chaque (investissement, pétrole).`] },
    { id: 'cho2', notion: 'chocs', ouverte: true, enonce: r`Expliquez comment une hausse du prix du pétrole peut faire monter à la fois l'inflation et le chômage. Illustrez avec le modèle.`,
      modele: r`Les entreprises utilisent du pétrole importé. Quand son prix monte, elles augmentent leurs prix pour protéger leurs marges : le salaire réel baisse et la courbe des prix se déplace vers le bas. Au niveau d'emploi initial, le salaire réel de la courbe des salaires dépasse celui de la courbe des prix : un écart de négociation positif apparaît, l'inflation monte, puis les anticipations s'ajustent et la courbe de Phillips se déplace vers le haut. Le nouvel équilibre du marché du travail, où l'inflation est stable, se situe à un chômage plus élevé.`,
      attendu: [r`La <b>courbe des prix</b> se déplace vers le bas (le gâteau à partager rétrécit).`, r`Un <b>écart de négociation positif</b> apparaît à l'emploi initial : inflation.`, r`Les anticipations s'ajustent : la <b>courbe de Phillips monte</b>.`, r`Le <b>nouvel équilibre</b> comporte plus de chômage.`] },

    // La politique monétaire
    { id: 'mo1', notion: 'monetaire', enonce: r`Le taux directeur est :`, choix: ['le taux moyen facturé par les banques commerciales aux ménages et aux entreprises', "le taux d'intérêt fixé par la banque centrale, auquel les banques s'empruntent de la monnaie centrale", "le taux d'intérêt corrigé de l'inflation"], bonne: 1,
      pourquoi: [r`C'est le taux d'intérêt du marché, que les banques fixent en suivant le taux directeur.`, r`C'est l'instrument de la politique monétaire.`, r`C'est le taux d'intérêt réel.`] },
    { id: 'mo2', notion: 'monetaire', enonce: r`Vrai ou faux : la banque centrale fixe directement le taux d'intérêt des prêts accordés aux ménages et aux entreprises.`,
      choix: [r`Faux : elle fixe le taux directeur, qui se répercute sur les autres taux`, r`Vrai : c'est l'instrument même de la politique monétaire`, r`Faux : c'est le gouvernement qui fixe ces taux`], bonne: 0,
      pourquoi: [r`Elle fixe le taux directeur ; sa modification a un effet d'entraînement sur tous les taux d'intérêt de l'économie, que les banques fixent.`, r`L'instrument est le taux <b>directeur</b> ; les taux des prêts (taux du marché) en découlent.`, r`Le gouvernement mène la politique budgétaire ; les taux des prêts sont fixés par les banques.`] },
    { id: 'mo3', notion: 'monetaire', enonce: r`La banque centrale baisse son taux directeur, et l'inflation anticipée baisse exactement d'autant. Toutes choses égales par ailleurs, l'investissement :`,
      choix: [r`ne change pas : le taux réel, qui guide l'investissement, est inchangé`, r`augmente, car le taux directeur a baissé`, r`augmente fortement, car le taux réel baisse deux fois`], bonne: 0,
      pourquoi: [r`Taux réel = taux nominal − inflation anticipée : les deux baissent d'autant, le taux réel ne bouge pas.`, r`Piège nominal / réel : c'est le taux <b>réel</b> qui compte pour les dépenses.`, r`Une baisse de l'inflation anticipée fait <b>monter</b> le taux réel : elle compense la baisse du taux nominal.`] },
    { id: 'mo4', notion: 'monetaire', enonce: r`Selon le cours, quel taux d'intérêt guide les décisions d'investissement et de dépense ?`,
      choix: [r`le taux réel : le taux nominal moins l'inflation anticipée`, r`le taux nominal, car c'est lui qui figure dans les contrats de prêt`, r`le taux directeur, car c'est lui que fixe la banque centrale`, r`le taux réel : le taux nominal plus l'inflation anticipée`], bonne: 0,
      pourquoi: [r`C'est pourquoi la banque centrale estime d'abord le taux réel voulu, puis en déduit le taux directeur nominal.`, r`Le contrat fixe le taux nominal, mais ce qui coûte vraiment à l'emprunteur, c'est le taux réel.`, r`Le taux directeur est un instrument ; il agit en modifiant le taux réel du marché.`, r`Bonne notion, mauvais signe : l'inflation se <b>retranche</b> du taux nominal.`] },
    { id: 'mog1', notion: 'monetaire', enonce: r`L'inflation anticipée monte. La banque centrale veut garder le même taux d'intérêt réel. Son taux directeur nominal doit :`,
      choix: [r`monter d'autant que l'inflation anticipée`, r`rester inchangé`, r`baisser d'autant que l'inflation anticipée`, r`monter, mais moins que l'inflation anticipée`], bonne: 0,
      pourquoi: [r`Pour que $i - \pi^{e}$ reste le même, $i$ doit suivre $\pi^{e}$.`, r`À taux nominal inchangé, la hausse de l'inflation anticipée fait <b>baisser</b> le taux réel.`, r`Le taux réel baisserait alors deux fois : par le taux nominal et par l'inflation anticipée.`, r`Le taux réel baisserait encore un peu : la hausse doit être complète.`] },
    { id: 'mo5', notion: 'monetaire', enonce: r`Sur le canal du prix des actifs, laquelle de ces affirmations est <b>fausse</b> ?`,
      choix: [r`quand le taux d'intérêt baisse, le prix des actifs augmente`, r`les ménages qui possèdent un patrimoine deviennent plus riches`, r`la hausse de leur richesse augmente leur consommation`, r`quand le taux d'intérêt baisse, le prix des actifs baisse`], bonne: 3,
      pourquoi: [r`Vraie : c'est la diapositive « Prix des actifs ».`, r`Vraie : leurs actifs valent plus.`, r`Vraie : c'est ainsi que ce canal soutient la demande globale.`, r`Fausse : taux d'intérêt et prix des actifs varient en sens inverse.`] },
    { id: 'mo6', notion: 'monetaire', enonce: r`Selon la diapositive « La politique monétaire dans le modèle multiplicateur », comment la banque centrale stabilise-t-elle l'économie en récession ?`,
      choix: [r`elle abaisse le taux réel pour stimuler l'investissement : la demande globale se déplace vers le haut`, r`elle abaisse le taux réel pour stimuler l'épargne : la demande globale se déplace vers le haut`, r`elle relève le taux réel pour freiner l'inflation : la demande globale se déplace vers le bas`, r`elle abaisse le taux réel, ce qui déplace la courbe de Phillips vers le bas`], bonne: 0,
      pourquoi: [r`C'est la diapositive : l'investissement augmente et la droite de demande globale monte.`, r`Un taux plus bas décourage l'épargne ; c'est l'investissement qui est stimulé.`, r`C'est la réponse à une surchauffe, pas à une récession.`, r`Elle agit sur la demande : on se déplace le long de la courbe de Phillips.`] },
    { id: 'mo7', notion: 'monetaire', enonce: r`Une envolée de la consommation porte le chômage sous le taux stabilisant l'inflation. La banque centrale ne réagit pas, et les anticipations s'ajustent à l'inflation passée. Que se passe-t-il ?`,
      choix: [r`l'inflation monte, puis continue de monter chaque année : la courbe de Phillips se déplace vers le haut`, r`l'inflation monte une fois, puis se stabilise à un niveau plus élevé`, r`l'inflation monte, puis redescend d'elle-même quand les salariés ont obtenu leur hausse`], bonne: 0,
      pourquoi: [r`C'est pourquoi la banque centrale freine un boom : une inflation plus élevée, puis croissante, coûte cher.`, r`C'est la lecture « menu » de la courbe de Phillips. Avec des anticipations qui s'ajustent, l'inflation <b>accélère</b> tant que le chômage reste trop bas.`, r`Les salariés n'obtiennent jamais durablement leur hausse de salaire réel : les prix suivent. L'écart reste positif et la spirale continue.`] },
    { id: 'mo9', notion: 'monetaire', enonce: r`Une banque centrale baisse son taux et explique publiquement pourquoi. Avant même que le taux d'intérêt du marché ait bougé, les entreprises investissent davantage. Par quel canal ?`,
      choix: [r`les perspectives de profits et la confiance : elles anticipent une demande plus forte`, r`le taux de change : la monnaie s'apprécie et leurs ventes à l'étranger progressent`, r`le prix des actifs : les obligations perdent de la valeur, ce qui pousse à investir dans des machines`], bonne: 0,
      pourquoi: [r`C'est le canal anticipations/confiance du schéma des mécanismes de transmission : une décision expliquée peut changer les plans d'investissement à elle seule.`, r`Une baisse du taux <b>déprécie</b> la monnaie. Et ce canal passe par les exportations nettes, pas par l'annonce.`, r`Quand les taux baissent, le prix des obligations <b>monte</b> : c'est l'effet richesse des ménages.`] },
    { id: 'mo10', notion: 'monetaire', enonce: r`Dans le raisonnement « à rebours » de la banque centrale, à quoi sert le modèle multiplicateur ?`,
      choix: [r`à estimer le taux d'intérêt réel qui produira le niveau de demande globale souhaité`, r`à choisir le niveau de demande globale souhaité à partir de la courbe de Phillips`, r`à calculer le taux directeur nominal à partir du taux d'intérêt du marché`, r`à prévoir l'effet du taux de change sur le prix des importations`], bonne: 0,
      pourquoi: [r`C'est l'étape 2 de la diapositive « Taux d'intérêt du marché ».`, r`C'est l'étape 1 : elle s'appuie sur le marché du travail et la courbe de Phillips.`, r`C'est l'étape 3, qui ne passe pas par le multiplicateur.`, r`Ce n'est pas une étape du raisonnement à rebours.`] },
    { id: 'mo11', notion: 'monetaire', enonce: r`La banque centrale « raisonne à rebours » pour fixer son taux. Dans quel ordre ?`, choix: ['demande agrégée voulue, puis taux réel nécessaire, puis taux directeur nominal', 'taux directeur nominal, puis taux réel, puis demande agrégée voulue', 'taux de change voulu, puis exportations, puis taux réel'], bonne: 0,
      pourquoi: [r`Elle part du résultat visé et remonte jusqu'à son instrument.`, r`C'est l'ordre dans lequel les effets se produisent, pas celui du raisonnement de la banque centrale.`, r`Le taux de change est un canal de transmission, pas le point de départ du raisonnement.`] },
    { id: 'moo1', notion: 'monetaire', ouverte: true, enonce: r`Expliquez comment une baisse du taux directeur stimule la demande agrégée. Citez au moins trois canaux de transmission.`,
      modele: r`Quand la banque centrale baisse son taux directeur, les banques commerciales baissent le taux de leurs prêts : emprunter coûte moins cher et l'investissement des entreprises et des ménages (logements) augmente. La baisse des taux fait aussi monter le prix des actifs financiers : les ménages qui en détiennent se sentent plus riches et consomment davantage. Elle peut renforcer la confiance et les anticipations de profit, ce qui encourage l'investissement. Enfin, elle déprécie la monnaie, ce qui augmente les exportations nettes. Dans tous les cas, la demande agrégée augmente.`,
      attendu: [r`Le <b>taux de marché</b> baisse : l'investissement augmente.`, r`Le <b>prix des actifs</b> monte : effet de richesse sur les dépenses.`, r`<b>Confiance</b> et perspectives de profits.`, r`<b>Taux de change</b> : dépréciation, hausse des exportations nettes.`] },
    { id: 'moo2', notion: 'monetaire', ouverte: true, enonce: r`Pourquoi dit-on que la banque centrale fixe un taux nominal mais vise un taux réel ?`,
      modele: r`Le taux directeur que fixe la banque centrale est un taux nominal. Or les ménages et les entreprises décident de leurs dépenses d'après le taux d'intérêt réel, c'est-à-dire le taux nominal moins l'inflation anticipée (équation de Fisher). La banque centrale raisonne donc à rebours : elle choisit la demande globale souhaitée, estime le taux réel qui la produira, puis en déduit le taux directeur nominal en tenant compte de l'inflation anticipée. Si l'inflation anticipée monte, elle doit relever son taux nominal pour garder le même taux réel.`,
      attendu: [r`Le taux directeur est <b>nominal</b>.`, r`C'est le <b>taux réel</b> qui influence les dépenses.`, r`L'équation de Fisher : $r = i - \pi^{e}$.`, r`La conséquence : le taux nominal doit tenir compte de l'<b>inflation anticipée</b>.`] },
    { id: 'moo3', notion: 'monetaire', ouverte: true, enonce: r`Une chute de la confiance des ménages fait entrer l'économie en récession. Que fait la banque centrale ? Illustrez avec le modèle du multiplicateur.`,
      modele: r`La baisse de la confiance réduit la consommation autonome : la droite de demande agrégée se déplace vers le bas et la production d'équilibre diminue, amplifiée par le multiplicateur. La banque centrale baisse alors son taux directeur pour faire baisser le taux d'intérêt réel. L'investissement augmente, ce qui déplace la droite de demande agrégée vers le haut. La production revient vers son niveau de départ et le chômage recule.`,
      attendu: [r`La <b>consommation autonome</b> baisse : la droite de demande agrégée descend.`, r`La banque centrale <b>baisse le taux d'intérêt</b> (réel).`, r`L'<b>investissement</b> augmente : la droite remonte.`, r`Retour de la production vers son niveau de départ.`] },

    // Les limites de la politique monétaire
    { id: 'lig1', notion: 'limites', enonce: r`Au plancher zéro, pourquoi une déflation anticipée aggrave-t-elle la situation ?`,
      choix: [r`le taux nominal étant bloqué à zéro, le taux réel devient positif et freine l'investissement`, r`la déflation fait passer le taux nominal sous zéro, ce qui pénalise les épargnants`, r`la déflation rend impossible l'achat d'actifs par la banque centrale`, r`le taux réel devient très négatif, ce qui fait repartir l'inflation`], bonne: 0,
      pourquoi: [r`Taux réel = taux nominal − inflation anticipée : avec $i = 0$ et une inflation anticipée négative, le taux réel est positif, alors que la récession demande un taux réel bas.`, r`Le taux nominal ne peut justement pas passer sous zéro.`, r`Le QE reste possible ; c'est précisément l'outil prévu au plancher zéro.`, r`Sens inversé : retrancher une inflation négative <b>augmente</b> le taux réel.`] },
    { id: 'li1', notion: 'limites', enonce: r`Pourquoi le plancher zéro porte-t-il sur le taux nominal et pas sur le taux réel ?`,
      choix: [r`chacun peut garder des billets à 0 %, d'où un plancher pour $i$ ; le taux réel $i - \pi$, lui, devient négatif dès que l'inflation dépasse $i$`, r`le taux réel est fixé par la banque centrale, le taux nominal par les marchés, qui refusent de prêter à perte`, r`l'inflation ne peut pas être négative, donc le taux réel est toujours au-dessus du taux nominal`], bonne: 0,
      pourquoi: [r`Un taux nominal négatif voudrait dire payer la banque pour garder son argent. Le taux réel est $i - \pi$ : avec $i = 0$ et une inflation positive, il est négatif.`, r`C'est l'inverse : la banque centrale fixe un taux <b>nominal</b> (le taux directeur) et vise un taux réel.`, r`L'inflation peut être négative (déflation). Et avec une inflation positive, le taux réel est <b>sous</b> le taux nominal.`] },
    { id: 'li3', notion: 'limites', enonce: r`Le taux directeur est à 0 %. La banque centrale achète massivement des obligations (quantitative easing). Quel enchaînement est attendu ?`,
      choix: [r`prix des obligations en hausse, rendement en baisse, emprunter coûte moins : les dépenses en immobilier et en biens durables repartent`, r`prix des obligations en baisse, rendement en hausse : les épargnants, mieux payés, dépensent plus`, r`le taux directeur passe sous zéro, ce qui rend le taux réel négatif`], bonne: 0,
      pourquoi: [r`Les achats augmentent la demande d'obligations : leur prix monte, leur rendement (leur taux) baisse. C'est une façon de baisser les taux quand le taux directeur ne peut plus baisser.`, r`Acheter des obligations en fait monter le prix. Et un rendement plus élevé freinerait les dépenses.`, r`Le QE ne touche pas au taux directeur, bloqué à zéro : il agit sur les autres taux, par le prix des actifs.`] },
    { id: 'li4', notion: 'limites', enonce: r`Quand la banque centrale achète massivement des obligations, leur prix :`, choix: ['monte et leur rendement baisse', 'baisse et leur rendement monte', 'monte et leur rendement monte'], bonne: 0,
      pourquoi: [r`Plus de demande, donc un prix plus élevé. Et quand le prix d'une obligation monte, son rendement baisse.`, r`Des achats massifs augmentent la demande : le prix monte.`, r`Prix et rendement d'une obligation varient en sens contraire.`] },
    { id: 'li5', notion: 'limites', enonce: r`Un pays de la zone euro est en récession, avec un chômage très élevé, alors que ses voisins de la zone vont bien. Que peut faire sa banque centrale nationale pour soutenir son économie ?`,
      choix: [r`rien par le taux d'intérêt : la BCE fixe un taux unique pour toute la zone euro ; il reste surtout la politique budgétaire`, r`baisser son propre taux directeur sous celui de ses voisins pour relancer le crédit chez elle`, r`déprécier sa monnaie par rapport à celle de ses voisins pour rendre ses exportations moins chères chez eux`], bonne: 0,
      pourquoi: [r`Un pays sans monnaie propre n'a pas sa propre politique monétaire (diapositive « Politique monétaire : limites »). Le taux de la BCE ne peut pas convenir à la fois à tous les pays.`, r`Dans une zone monétaire commune, il n'y a qu'une politique monétaire : le taux directeur est le même partout.`, r`Il utilise la même monnaie que ses voisins : aucune dépréciation n'est possible entre eux.`] },
    { id: 'li6', notion: 'limites', enonce: r`Vrai ou faux : au plancher zéro, le taux d'intérêt réel ne peut pas être négatif.`,
      choix: [r`Faux : seul le taux nominal est bloqué, pas le taux réel`, r`Vrai : le plancher porte sur le taux réel, celui qui guide les dépenses`, r`Vrai, dès que l'inflation anticipée est positive`], bonne: 0,
      pourquoi: [r`Le plancher porte sur le taux <b>nominal</b> à court terme. Avec de l'inflation anticipée, le taux réel peut descendre sous zéro, jusqu'à moins l'inflation anticipée.`, r`Piège nominal / réel : c'est le taux nominal qui ne descend pas sous zéro.`, r`C'est l'inverse : une inflation anticipée positive rend le taux réel négatif à taux nominal nul.`] },
    { id: 'li7', notion: 'limites', enonce: r`Dans la zone euro, le chômage est faible dans certains pays et élevé dans d'autres. Quel problème de la zone euro cela illustre-t-il ?`, choix: ['une politique monétaire unique ne convient pas forcément à tous les pays membres', 'chaque pays fixe son propre taux, ce qui crée des écarts', "l'euro ne peut pas se déprécier"], bonne: 0,
      pourquoi: [r`Le taux de la BCE peut être adapté à certains pays et trop restrictif pour d'autres.`, r`C'est l'inverse : il n'y a qu'un seul taux directeur pour toute la zone.`, r`L'euro peut se déprécier face aux autres monnaies. Le problème est l'unicité du taux d'intérêt.`] },
    { id: 'li9', notion: 'limites', enonce: r`Dans quel cas une banque centrale a-t-elle le plus de raisons de recourir au quantitative easing ?`,
      choix: [r`récession, taux directeur déjà à 0 % et inflation anticipée proche de zéro`, r`récession, taux directeur à 3 % et inflation de 2 %`, r`inflation au-dessus de la cible et taux directeur à 0 %`], bonne: 0,
      pourquoi: [r`Le taux directeur ne peut plus baisser et le taux réel reste trop élevé : il faut un autre outil pour faire baisser les taux.`, r`Avec un taux directeur à 3 %, elle peut encore le baisser : la politique conventionnelle suffit.`, r`Le QE sert à stimuler la demande. Avec une inflation trop forte, elle voudrait au contraire la freiner.`] },
    { id: 'lio1', notion: 'limites', ouverte: true, enonce: r`Qu'est-ce que le plancher zéro ? Pourquoi limite-t-il l'efficacité de la politique monétaire pendant une récession ?`,
      modele: r`Le plancher zéro désigne le fait que le taux d'intérêt nominal ne peut pas être négatif : sinon, les gens préféreraient détenir des liquidités plutôt que de payer la banque pour garder leur argent. Or ce sont les taux réels qui influencent les dépenses, et le taux réel vaut le taux nominal moins l'inflation. Avec un taux nominal bloqué à zéro, le taux réel ne peut pas descendre sous moins le taux d'inflation. En récession, ce niveau peut être trop élevé pour relancer l'investissement : un taux nominal de zéro peut ne pas être assez bas pour stabiliser l'économie.`,
      attendu: [r`Le taux <b>nominal</b> ne peut pas être négatif (on garderait des liquidités).`, r`Le taux <b>réel</b> minimal vaut moins le taux d'inflation.`, r`Il peut être insuffisant pour relancer la demande agrégée en récession.`] },
    { id: 'lio2', notion: 'limites', ouverte: true, enonce: r`Expliquez comment le quantitative easing est censé stimuler la demande agrégée.`,
      modele: r`Le quantitative easing est l'achat d'actifs financiers par la banque centrale, utilisé quand le taux directeur a atteint le plancher zéro. La banque centrale achète des obligations et d'autres actifs financiers, dans le but d'augmenter l'investissement en réduisant les rendements. Ces achats augmentent la demande de ces actifs : leur prix monte et leur rendement, c'est-à-dire leur taux d'intérêt, baisse. Le coût de l'emprunt diminue, ce qui stimule l'investissement et les dépenses, en particulier l'immobilier et les biens de consommation durables.`,
      attendu: [r`Contexte : taux directeur au <b>plancher zéro</b>.`, r`La banque centrale <b>achète des actifs</b> (obligations).`, r`Leur <b>prix monte</b>, leur <b>taux baisse</b>.`, r`L'<b>investissement</b> et les dépenses augmentent.`] },
    { id: 'lio3', notion: 'limites', ouverte: true, enonce: r`Pourquoi un pays de la zone euro ne peut-il pas mener sa propre politique monétaire ? Quel problème cela peut-il poser ?`,
      modele: r`La zone euro est une zone monétaire commune : tous les membres utilisent la même monnaie, donc il n'y a qu'une seule politique monétaire. C'est la Banque centrale européenne qui fixe le taux directeur pour l'ensemble de la zone. Ce taux unique peut convenir à certains pays et pas à d'autres : un pays en récession aurait besoin d'un taux plus bas qu'un pays en boom, mais tous ont le même. Il ne reste à chaque pays que la politique budgétaire.`,
      attendu: [r`<b>Zone monétaire commune</b> : une monnaie, une seule politique monétaire.`, r`La <b>BCE</b> fixe le taux directeur pour tous.`, r`Le taux unique peut être <b>inadapté</b> à certains pays (l'un en boom, l'autre en récession).`] },

    // Le canal du taux de change
    { id: 'tc1', notion: 'change', enonce: r`Les diapositives définissent le taux de change comme :`, choix: ["le nombre d'unités de devise étrangère qui peuvent être échangées contre une unité de monnaie nationale", "le nombre d'unités de monnaie nationale qui peuvent être échangées contre une unité de devise étrangère", 'le rapport entre les exportations et les importations'], bonne: 1,
      pourquoi: [r`C'est la définition inverse. Avec celle du cours, un taux qui monte signale une dépréciation de la monnaie nationale.`, r`Exemple : le nombre de dollars australiens pour un dollar américain.`, r`Le taux de change est le prix d'une monnaie dans une autre, pas un rapport de flux commerciaux.`] },
    { id: 'tc2', notion: 'change', enonce: r`Avec la définition des diapositives (unités de monnaie nationale pour une unité de devise étrangère), une hausse du taux de change signifie que la monnaie nationale :`,
      choix: [r`s'est dépréciée`, r`s'est appréciée`, r`n'a pas changé : seule la devise étrangère a bougé`], bonne: 0,
      pourquoi: [r`Il faut plus de monnaie nationale pour une unité de devise : la monnaie nationale vaut moins.`, r`Piège de sens : avec cette définition, un taux qui monte est une dépréciation.`, r`Un taux de change est un prix relatif : si la devise vaut plus de monnaie nationale, la monnaie nationale vaut moins de devise.`] },
    { id: 'tc3', notion: 'change', enonce: r`Selon la diapositive « Taux de change », dans quel ordre les taux d'intérêt agissent-ils sur la demande globale ?`,
      choix: [r`taux d'intérêt, demande de monnaie nationale, taux de change, demande relative de biens locaux, exportations nettes`, r`taux de change, taux d'intérêt, exportations nettes, demande de monnaie nationale, demande relative de biens locaux`, r`taux d'intérêt, exportations nettes, demande de monnaie nationale, taux de change, demande relative de biens locaux`], bonne: 0,
      pourquoi: [r`Les taux d'intérêt changent la demande de monnaie nationale sur le marché des changes, donc le taux de change, qui change la demande relative de biens produits localement, donc les exportations nettes.`, r`Le taux de change est une conséquence des taux d'intérêt, pas leur point de départ.`, r`Les exportations nettes ne bougent qu'après le taux de change.`] },
    { id: 'tc4', notion: 'change', enonce: r`La banque centrale australienne baisse son taux, le taux américain ne bouge pas. Le taux de change (dollars australiens pour 1 dollar américain) :`,
      choix: [r`augmente : le dollar australien se déprécie`, r`baisse : le dollar australien se déprécie`, r`augmente : le dollar australien s'apprécie`, r`baisse : le dollar australien s'apprécie`], bonne: 0,
      pourquoi: [r`Moins de demande d'obligations australiennes, donc de dollars australiens : il en faut plus pour un dollar américain.`, r`La dépréciation est juste, mais elle se lit par une <b>hausse</b> du nombre de dollars australiens par dollar américain.`, r`Le taux monte bien, mais avec cette définition une hausse est une dépréciation.`, r`Une baisse du taux d'intérêt réduit la demande de la monnaie : pas d'appréciation.`] },
    { id: 'tc5', notion: 'change', enonce: r`Dans la chaîne australienne de la diapositive « Le taux de change comme mécanisme de transmission », qu'est-ce qui suit <b>directement</b> la baisse du taux d'intérêt ?`,
      choix: [r`une baisse de la demande pour les obligations d'État de l'Australie`, r`une dépréciation du dollar australien face au dollar américain`, r`une hausse des exportations nettes de l'Australie`, r`une baisse de la prévision d'inflation australienne`], bonne: 0,
      pourquoi: [r`Les obligations australiennes rapportent moins : les investisseurs en veulent moins, puis demandent moins de dollars australiens.`, r`Elle vient ensuite, après la baisse de la demande d'obligations puis de dollars australiens.`, r`C'est presque la fin de la chaîne, après la dépréciation.`, r`C'est la cause de la baisse du taux, pas sa conséquence.`] },
    { id: 'tc6', notion: 'change', enonce: r`Pourquoi une baisse du taux d'intérêt fait-elle baisser la demande de la monnaie du pays ?`, choix: ["les exportateurs du pays vendent moins à l'étranger, et les acheteurs étrangers demandent moins sa monnaie", "les investisseurs internationaux demandent moins d'actifs financiers du pays, donc moins de sa monnaie", 'les ménages du pays épargnent davantage et gardent moins de monnaie pour leurs achats courants'], bonne: 1,
      pourquoi: [r`C'est l'inverse : la dépréciation qui suit aide les exportateurs. Et ce n'est pas la cause de la baisse de la demande de monnaie.`, r`Les obligations du pays rapportent moins : on a moins besoin de sa monnaie pour en acheter.`, r`Le mécanisme passe par les investisseurs internationaux et les actifs financiers, pas par l'épargne des ménages.`] },
    { id: 'tc7', notion: 'change', enonce: r`Vrai ou faux : quand une monnaie se déprécie, les importations deviennent moins chères pour les habitants du pays.`,
      choix: [r`Faux : elles deviennent plus chères, et les exportations moins chères`, r`Vrai : la monnaie vaut moins, donc les biens étrangers coûtent moins`, r`Vrai, tant que les prix étrangers ne s'ajustent pas`], bonne: 0,
      pourquoi: [r`Il faut plus de monnaie nationale pour payer les biens étrangers : les importations renchérissent, les exportations deviennent relativement moins chères.`, r`C'est l'inverse : une monnaie qui vaut moins achète moins de biens étrangers.`, r`Même à prix étrangers inchangés, les importations coûtent plus cher en monnaie nationale.`] },
    { id: 'tc9', notion: 'change', enonce: r`La monnaie d'un pays se déprécie. Ce pays importe beaucoup de pétrole, payé en dollars. Que permet d'anticiper le cours ?`,
      choix: [r`les exportations nettes augmentent et soutiennent la demande agrégée, mais le pétrole importé coûte plus cher : les prix sont poussés vers le haut`, r`les exportations nettes baissent, car le pétrole coûte plus cher : la demande agrégée et l'inflation baissent`, r`les exportations nettes augmentent et les importations deviennent moins chères en monnaie nationale : l'inflation baisse`], bonne: 0,
      pourquoi: [r`La dépréciation rend les exportations moins chères et les importations plus chères : exportations nettes en hausse. Mais des importations plus chères agissent comme le choc pétrolier du cours : la courbe des prix descend.`, r`Dans le modèle, une dépréciation fait <b>augmenter</b> les exportations nettes. Et un pétrole plus cher pousse l'inflation vers le haut, pas vers le bas.`, r`Une dépréciation rend les importations plus <b>chères</b>.`] },
    { id: 'tc10', notion: 'change', enonce: r`D'après le schéma « Mécanismes de transmission », le taux de change agit sur l'inflation :`,
      choix: [r`par deux voies : les exportations nettes, via la demande globale, et le prix des importations`, r`par une seule voie : les exportations nettes, qui modifient la demande globale`, r`par une seule voie : le prix des importations, sans passer par la demande globale`, r`par le prix des actifs, qui modifie la consommation des ménages`], bonne: 0,
      pourquoi: [r`Sur le schéma, le taux de change mène aux exportations nettes (puis demande globale, pression inflationniste domestique) et directement au prix des importations.`, r`Il manque la flèche directe vers le prix des importations.`, r`Il manque la voie des exportations nettes, qui passe par la demande globale.`, r`Le prix des actifs est un autre canal de transmission.`] },
    { id: 'tco1', notion: 'change', ouverte: true, enonce: r`Expliquez pourquoi une baisse du taux d'intérêt directeur entraîne une dépréciation de la monnaie.`,
      modele: r`Une grande partie de la demande d'une monnaie vient des investisseurs internationaux qui veulent acheter les actifs financiers du pays, par exemple ses obligations d'État. Ces investisseurs cherchent le rendement le plus élevé. Quand la banque centrale baisse son taux, les actifs du pays rapportent moins et sont moins demandés. Les investisseurs ont donc moins besoin de la monnaie du pays pour les acheter. La demande de cette monnaie baisse et son prix par rapport aux autres monnaies diminue : elle se déprécie.`,
      attendu: [r`Le rôle des <b>investisseurs internationaux</b> et des actifs financiers (obligations).`, r`Taux plus bas : <b>rendement plus faible</b>, actifs moins demandés.`, r`<b>Demande de la monnaie</b> en baisse, donc dépréciation.`] },
    { id: 'tco2', notion: 'change', ouverte: true, enonce: r`Comment une dépréciation de la monnaie stimule-t-elle la demande agrégée ? Donnez un exemple.`,
      modele: r`Une dépréciation rend les produits du pays relativement moins chers pour les acheteurs étrangers et les produits étrangers plus chers pour ses habitants. Par exemple, après la baisse du taux australien, le dollar australien se déprécie : avec un dollar américain, on obtient plus de dollars australiens, et les biens australiens deviennent moins chers aux États-Unis. Les exportations augmentent et les importations diminuent : les exportations nettes augmentent. Comme elles font partie de la demande agrégée, celle-ci augmente.`,
      attendu: [r`<b>Exportations moins chères</b> à l'étranger, <b>importations plus chères</b>.`, r`Hausse des <b>exportations nettes</b> ($X - M$).`, r`Elles sont une composante de la <b>demande agrégée</b>.`, r`Un exemple cohérent.`] },

    // Policy mix et ciblage de l'inflation
    { id: 'ci1', notion: 'ciblage', enonce: r`Pourquoi une banque centrale qui cible l'inflation peut-elle monter son taux alors que l'inflation est encore à la cible ?`,
      choix: [r`le chômage est passé sous le taux stabilisant : l'inflation va monter, et attendre risque une spirale salaires-prix`, r`une inflation à la cible signale une récession, qu'il faut freiner avant qu'elle ne s'aggrave`, r`le ciblage l'oblige à monter son taux dès que le chômage baisse, quel que soit son niveau`, r`monter son taux fait baisser le chômage d'équilibre, ce qui garde l'inflation à la cible`], bonne: 0,
      pourquoi: [r`Un écart de négociation positif fera monter l'inflation puis les anticipations ; agir tôt évite d'avoir à combattre une inflation installée.`, r`Une récession appellerait une baisse du taux, pas une hausse.`, r`Ce qui compte est la position du chômage par rapport au taux stabilisant, pas sa baisse en soi.`, r`Le taux d'intérêt agit sur la demande, pas sur l'équilibre du marché du travail.`] },
    { id: 'ci3', notion: 'ciblage', enonce: r`Selon le cours, par quel mécanisme une banque centrale indépendante, avec une cible explicite, aide-t-elle à garder l'inflation basse ?`,
      choix: [r`sa promesse est crédible : l'inflation anticipée reste près de la cible, ce qui empêche la spirale salaires-prix`, r`elle maintient un chômage durablement élevé, pour garder un écart de négociation négatif`, r`n'ayant pas d'élection à gagner, elle peut viser un chômage plus bas sans craindre l'inflation`], bonne: 0,
      pourquoi: [r`C'est la voie des anticipations : si salariés et entreprises croient la cible, ils l'intègrent dans leurs salaires et leurs prix.`, r`Un écart négatif permanent ferait baisser l'inflation chaque année, jusqu'à la déflation. Elle vise le chômage stabilisant l'inflation, pas un chômage élevé.`, r`C'est l'inverse : c'est l'élu qui est tenté de viser un chômage trop bas. L'indépendance protège de cette tentation.`] },
    { id: 'ci4', notion: 'ciblage', enonce: r`Un choc pétrolier fait monter l'inflation au-dessus de la cible, et le chômage avec elle. Pourquoi est-ce plus délicat pour la banque centrale qu'un choc de demande ?`,
      choix: [r`monter son taux freine l'inflation mais aggrave le chômage : ses deux objectifs tirent en sens opposés`, r`la politique monétaire n'a aucun effet sur l'inflation en cas de choc d'offre`, r`ce n'est pas plus délicat : baisser le taux réduit à la fois le chômage et l'inflation`], bonne: 0,
      pourquoi: [r`Face à un choc de demande, inflation et chômage demandent la même réponse. Face à un choc d'offre, réduire l'inflation passe par un chômage encore plus élevé.`, r`Elle agit toujours sur la demande agrégée, donc sur l'écart de négociation et l'inflation. Mais au prix du chômage.`, r`Baisser le taux stimule la demande : le chômage baisse, mais l'inflation <b>monte</b> encore.`] },
    { id: 'ci5', notion: 'ciblage', enonce: r`Dans les années 2000, le prix du pétrole a fortement monté sans retour à l'inflation des années 1970. L'explication du cours :`, choix: ['le chômage était très élevé dans tous les pays, ce qui a freiné les revendications salariales', "l'engagement des banques centrales sur une cible a empêché l'inflation anticipée de monter", 'les banques centrales avaient perdu leur indépendance, ce qui a permis aux gouvernements de contenir les prix'], bonne: 1,
      pourquoi: [r`Le chômage n'était pas particulièrement élevé, et un chômage élevé n'explique pas pourquoi les anticipations n'ont pas bougé.`, r`Indépendance et cible crédible fixent les anticipations : l'inflation anticipée reste près de la cible, pas de spirale salaires-prix.`, r`C'est l'inverse : l'indépendance donne de la crédibilité aux objectifs d'inflation (diapositive « Ciblage de l'inflation »).`] },
    { id: 'ci6', notion: 'ciblage', enonce: r`Laquelle de ces affirmations sur le ciblage de l'inflation est <b>fausse</b> ?`,
      choix: [r`c'est un régime de politique monétaire`, r`la banque centrale utilise ses instruments pour rester près d'une cible`, r`l'indépendance de la banque centrale rend la cible plus crédible`, r`la cible est de 0 %, pour que le niveau des prix reste constant`], bonne: 3,
      pourquoi: [r`Vraie : c'est la définition de la diapositive.`, r`Vraie : c'est la définition de la diapositive.`, r`Vraie : la crédibilité fixe les anticipations et empêche la spirale inflationniste.`, r`Fausse : l'objectif est généralement de 2 %, pas de zéro inflation.`] },
    { id: 'ci9', notion: 'ciblage', enonce: r`Qu'est-ce qui distingue le meilleur résultat F du décideur (« Choisir les taux d'inflation ») de ce que vise durablement une banque centrale qui cible l'inflation ?`,
      choix: [r`F suppose le plein emploi, hors d'atteinte ; la banque centrale vise la cible avec le chômage au taux stabilisant`, r`F correspond à une inflation nulle ; la banque centrale accepte, elle, une inflation d'environ 2 %`, r`F est sur la courbe de Phillips ; le point visé par la banque centrale est au-dessus de cette courbe`, r`rien : la cible d'inflation est atteinte précisément quand l'économie est au plein emploi`], bonne: 0,
      pourquoi: [r`F (inflation à la cible, emploi au niveau de l'offre de travail) est hors de l'ensemble des possibles. Une inflation stable à la cible n'est possible qu'au seul taux de chômage où l'inflation est stable.`, r`Piège : F n'est pas à inflation nulle, il est lui aussi à 2 %. C'est le chômage qui fait la différence.`, r`C'est l'inverse : F est hors de l'ensemble des possibles, au-delà de la courbe de Phillips ; le point visé, lui, est réalisable.`, r`Sous le taux stabilisant, a fortiori au plein emploi, l'écart de négociation est positif : l'inflation monterait chaque année au-dessus de la cible.`] },
    { id: 'ci10', notion: 'ciblage', enonce: r`En pleine expansion, les restaurants d'une ville sont complets tous les soirs. Selon le cours, pourquoi cela peut-il lancer une spirale salaires-prix ?`,
      choix: [r`saturés comme leurs concurrents, ils peuvent monter leurs prix : la concurrence faiblit, les marges augmentent, la courbe des prix descend`, r`ils doivent investir dans de nouvelles salles, ce qui augmente l'offre et fait baisser les prix dans un premier temps`, r`leurs marges augmentent, ce qui renforce les salariés et déplace la courbe des salaires vers le haut`], bonne: 0,
      pourquoi: [r`C'est la contrainte de capacités : une autre raison pour laquelle un chômage faible fait monter les prix.`, r`Construire de nouvelles capacités prend du temps : en attendant, ce sont les prix qui montent.`, r`Des marges plus élevées déplacent la courbe des <b>prix</b> vers le bas. La courbe des salaires dépend du pouvoir des salariés.`] },
    { id: 'ci11', notion: 'ciblage', enonce: r`Après une chute de l'investissement, la banque centrale baisse fortement son taux nominal, et le gouvernement baisse les impôts et augmente ses dépenses. Dans le modèle de la diapositive « Chocs de demande » :`,
      choix: [r`les deux politiques font remonter la droite de demande agrégée : l'économie revient de D vers C le long de la courbe de Phillips`, r`les deux politiques déplacent la courbe de Phillips vers le bas, ce qui réduit à la fois chômage et inflation`, r`la baisse des taux agit sur l'offre (les capacités des entreprises), la relance budgétaire sur la demande agrégée`], bonne: 0,
      pourquoi: [r`C'est un policy mix face à un choc de demande négatif : les deux leviers agissent sur la demande agrégée, et l'économie remonte le long de la courbe.`, r`La courbe de Phillips ne bouge que si l'inflation anticipée (ou l'offre) change. Ici, on se déplace le long de la courbe.`, r`Les deux politiques passent par la demande agrégée : investissement et consommation pour l'une, impôts et dépenses publiques pour l'autre.`] },
    { id: 'ci12', notion: 'ciblage', enonce: r`Sur le niveau d'inflation que visent les banques centrales, laquelle de ces affirmations est <b>fausse</b> ?`,
      choix: [r`la banque centrale fixe généralement sa cible d'inflation autour de 2 %`, r`une légère déflation serait préférable : la baisse des prix soutient la consommation`, r`une cible de 0 % reviendrait à viser un niveau des prix constant d'une année sur l'autre`, r`avec un peu d'inflation, le taux réel peut passer sous zéro même au plancher zéro`], bonne: 1,
      pourquoi: [r`Vraie : « la banque centrale fixe un objectif d'inflation (généralement de 2 %) ».`, r`Fausse : quand les prix baissent, les ménages <b>reportent</b> leur consommation et le fardeau réel de la dette s'alourdit. La déflation pourrait être plus grave qu'une inflation élevée.`, r`Vraie : zéro inflation, c'est un niveau des prix constant d'une année sur l'autre.`, r`Vraie : taux réel = taux nominal − inflation. Avec un taux nominal à zéro et une inflation positive, le taux réel est négatif.`] },
    { id: 'cio1', notion: 'ciblage', ouverte: true, enonce: r`Définissez le ciblage de l'inflation et expliquez pourquoi on l'a confié à des banques centrales indépendantes.`,
      modele: r`Le ciblage de l'inflation est un régime de politique monétaire dans le cadre duquel la banque centrale utilise des instruments de politique (le taux directeur) pour maintenir l'économie près d'une cible d'inflation, généralement 2 %. Rendre la banque centrale indépendante du gouvernement donne de la crédibilité aux objectifs d'inflation : un gouvernement pourrait être tenté de réduire le chômage tout de suite, quitte à créer de l'inflation plus tard. Si salariés et entreprises croient la cible, l'inflation anticipée reste près de la cible : les anticipations sont fixées, ce qui empêche une spirale inflationniste.`,
      attendu: [r`La définition : régime de politique monétaire, instruments, maintenir l'économie près d'une <b>cible d'inflation</b>.`, r`L'indépendance du gouvernement donne de la <b>crédibilité</b> aux objectifs d'inflation.`, r`Elle <b>fixe les anticipations</b> : pas de spirale inflationniste.`] },
    { id: 'cio2', notion: 'ciblage', ouverte: true, enonce: r`Une économie est à sa cible d'inflation, avec un chômage au taux stabilisant l'inflation. Un choc de demande positif fait baisser le chômage. Que se passe-t-il, quel risque apparaît si rien n'est fait, et que fait une banque centrale qui cible l'inflation ? Illustrez avec la courbe de Phillips.`,
      modele: r`Au départ, l'inflation est à la cible et le chômage au taux stabilisant l'inflation : l'écart de négociation est nul. Le choc de demande positif fait passer le chômage sous ce taux : un écart de négociation positif apparaît et l'inflation monte au-dessus de la cible, le long de la courbe de Phillips. Si rien n'est fait, l'inflation anticipée augmente et la courbe se déplace vers le haut : c'est la spirale salaires-prix. La banque centrale monte donc son taux directeur pour réduire la demande agrégée, ramener le chômage au taux stabilisant l'inflation et l'inflation à la cible.`,
      attendu: [r`Chômage sous le taux stabilisant l'inflation : <b>inflation au-dessus de la cible</b>, le long de la courbe.`, r`Le risque : hausse des <b>anticipations</b> et déplacement de la courbe (spirale).`, r`La réponse : <b>hausse du taux d'intérêt</b>, baisse de la demande agrégée.`] },
    { id: 'cio3', notion: 'ciblage', ouverte: true, enonce: r`Pourquoi le choc pétrolier des années 2000 n'a-t-il pas relancé l'inflation comme ceux des années 1970 ?`,
      modele: r`Dans les années 1970, la hausse du prix du pétrole a créé un écart de négociation positif, puis les anticipations d'inflation se sont ajustées à la hausse : une spirale salaires-prix s'est installée. Dans les années 2000, les banques centrales étaient indépendantes et engagées sur une cible d'inflation. Salariés et entreprises ont cru à la cible : l'inflation anticipée est restée proche de la cible et la spirale ne s'est pas enclenchée.`,
      attendu: [r`Le rôle des <b>anticipations d'inflation</b> dans la spirale salaires-prix.`, r`L'<b>engagement</b> des banques centrales sur une cible (ciblage, indépendance).`, r`Des <b>anticipations fixées</b> près de la cible : pas d'ajustement, pas de spirale.`] },
    /* ---------- Lire les graphiques du cours ---------- */
    { id: 'gi11', notion: 'conflit', visuel: phillips1861(), enonce: r`Graphique de Phillips (Royaume-Uni, 1861-1913). Que montre ce nuage de points ?`,
      choix: [r`une relation inverse : les années de chômage faible sont celles où les salaires montent vite`, r`une relation positive : plus le chômage est élevé, plus les salaires montent`, r`aucune relation entre chômage et salaires`], bonne: 0,
      pourquoi: [r`Le nuage descend de gauche à droite : c'est la courbe de Phillips.`, r`Tu lis la pente à l'envers : les points à fort chômage (à droite) sont en bas.`, r`Les points ne sont pas alignés parfaitement, mais la tendance est nette, et la courbe ajustée la résume.`] },
    { id: 'gi12', notion: 'conflit', visuel: phillips1861(), enonce: r`D'après le graphique, quelles années les salaires nominaux ont-ils baissé ?`,
      choix: [r`des années de chômage élevé`, r`des années de chômage faible`, r`aucune : ils montent toutes les années`], bonne: 0,
      pourquoi: [r`Les points sous zéro (hausse des salaires négative) sont à droite, du côté du chômage élevé : avec beaucoup de chômage, les salariés ont peu de pouvoir de négociation.`, r`À gauche (chômage faible), les points sont en haut : les salaires montent vite.`, r`Plusieurs points sont sous l'axe horizontal : des années de baisse des salaires nominaux.`] },
    { id: 'gi14', notion: 'phillips', visuel: PHILLIPS_FIGEE, enonce: r`Sur cette courbe de Phillips du modèle (emploi en abscisse), à quoi correspond le point B ?`,
      choix: [r`à un boom : chômage sous l'équilibre, écart de négociation positif, prix en hausse`, r`à une récession : chômage au-dessus de l'équilibre, écart négatif, prix en baisse`, r`à l'équilibre du marché du travail : écart nul, prix stables d'une année sur l'autre`], bonne: 0,
      pourquoi: [r`B est à droite de A (plus d'emploi) et au-dessus de zéro : écart de négociation positif, donc inflation.`, r`C'est le point C, à gauche de A, sous l'axe : déflation.`, r`C'est le point A, où la courbe coupe l'axe horizontal.`] },
    { id: 'gi15', notion: 'phillips', visuel: PHILLIPS_FIGEE, enonce: r`La demande agrégée augmente et l'économie passe de A à B. Comment décrire ce mouvement ?`,
      choix: [r`un déplacement le long de la courbe de Phillips : moins de chômage, plus d'inflation`, r`un déplacement de la courbe de Phillips vers le haut : plus d'inflation pour chaque niveau d'emploi`, r`un choc d'offre négatif, qui fait monter l'inflation en même temps que l'emploi`], bonne: 0,
      pourquoi: [r`La courbe ne bouge pas : c'est l'emploi qui change. Un choc de demande fait glisser l'économie sur la courbe.`, r`La courbe se déplace quand l'inflation anticipée change (ou après un choc d'offre), pas quand l'emploi change.`, r`Un choc d'offre passe par le marché du travail et déplace la courbe. Ici c'est la demande agrégée qui bouge.`] },
    { id: 'gi16', notion: 'anticipations', visuel: phillipsUS(), enonce: r`Graphique : courbes de Phillips aux États-Unis. Que signifie le fait que la courbe de la fin des années 1970 soit située au-dessus de celle des années 1960 ?`,
      choix: [r`pour un même chômage, l'inflation est plus forte : l'arbitrage s'est dégradé`, r`le chômage a baissé : l'économie a glissé vers le haut le long d'une même courbe`, r`l'inflation réagit désormais plus fortement à chaque variation du chômage`], bonne: 0,
      pourquoi: [r`Une courbe plus haute, c'est un arbitrage moins favorable : à chômage égal, plus d'inflation. C'est le sens de « la courbe de Phillips se déplace au fil du temps ».`, r`Un glissement le long d'une courbe ne change pas la courbe ajustée. Ici, ce sont deux courbes différentes, l'une au-dessus de l'autre.`, r`Piège position / pente : une courbe plus haute n'est pas forcément plus pentue. La figure montre un déplacement, pas un changement de pente.`] },
    { id: 'gi17', notion: 'anticipations', visuel: phillipsUS(), enonce: r`Quel mécanisme du cours explique le déplacement de la courbe de Phillips entre les années 1960 et la fin des années 1970 ?`,
      choix: [r`la hausse de l'inflation anticipée, nourrie par l'inflation passée, avec des chocs pétroliers qui la renforcent`, r`une hausse de la demande agrégée, qui fait baisser le chômage et monter l'inflation année après année`, r`une baisse du prix du pétrole, qui a relevé les marges des entreprises et donc l'inflation`], bonne: 0,
      pourquoi: [r`Inflation = inflation anticipée + écart de négociation : quand les anticipations montent, toute la courbe monte. Les chocs d'offre défavorables la déplacent aussi vers le haut.`, r`Une hausse de la demande agrégée fait glisser l'économie le long de la courbe : elle ne déplace pas la courbe.`, r`Une baisse du prix du pétrole est un choc d'offre favorable : elle ferait plutôt descendre la courbe.`] },
    { id: 'gi18', notion: 'anticipations', visuel: phillipsUS(), enonce: r`Dans les années 1960 (points pleins), le chômage baisse au fil des années. Que fait l'inflation, et comment le lire ?`,
      choix: [r`elle monte : l'économie glisse le long de la courbe des années 1960`, r`elle baisse : moins de chômage veut dire moins de tensions sur les prix`, r`elle ne bouge pas : la courbe des années 1960 est plate`, r`elle monte : la courbe se déplace vers le haut à chaque année`], bonne: 0,
      pourquoi: [r`Les points des années 1960 s'alignent sur une même courbe pentue : moins de chômage, plus d'inflation.`, r`C'est l'inverse : avec moins de chômage, l'écart de négociation devient positif.`, r`La courbe des années 1960 est pentue ; c'est celle de la fin de période qui est plate.`, r`Les points restent sur une seule courbe ajustée : c'est un mouvement le long de la courbe. Le déplacement vient ensuite, dans les années 1970.`] },
    { id: 'gi19', notion: 'anticipations', visuel: phillipsUS(), enonce: r`Vrai ou faux : la courbe ajustée de la fin des années 1990 aux années 2010, très plate, montre que la courbe de Phillips a disparu.`,
      choix: [r`vrai : le chômage n'a plus aucun lien avec l'inflation`, r`faux : la pente est faible, mais un arbitrage subsiste`, r`faux : elle est plate car l'inflation anticipée a beaucoup monté`], bonne: 1,
      pourquoi: [r`Plate ne veut pas dire inexistante : la courbe ajustée garde une pente, faible.`, r`C'est la lecture de la figure : une courbe basse et plate, où de fortes variations du chômage vont avec de faibles variations de l'inflation.`, r`Une hausse de l'inflation anticipée déplacerait la courbe vers le <b>haut</b> ; or la courbe récente est bien plus basse que celle de la fin des années 1970.`] },
    { id: 'gi20', notion: 'anticipations', visuel: phillipsUS(), enonce: r`Au début des années 1980, l'inflation américaine baisse fortement pendant que le chômage monte. Comment l'interpréter ?`,
      choix: [r`une désinflation coûteuse : un chômage au-dessus du taux stabilisant l'inflation rend l'écart de négociation négatif`, r`une déflation : le niveau des prix a baissé, ce qui a fait monter le chômage`, r`un choc d'offre favorable, qui a fait baisser à la fois le chômage et l'inflation ces années-là`], bonne: 0,
      pourquoi: [r`L'inflation baisse mais reste positive : c'est une désinflation, obtenue au prix d'un chômage élevé.`, r`Piège niveau / taux : le taux d'inflation baisse en restant positif, les prix montent encore. Et la causalité est inversée.`, r`Le chômage a monté, pas baissé : ce n'est pas un choc d'offre favorable.`] },
    { id: 'gi21', notion: 'anticipations', visuel: ANTICIPATIONS_FIGEE, enonce: r`Sur ce graphique du modèle, on passe de B à C sans que le chômage change. Comment l'expliquer ?`,
      choix: [r`l'inflation anticipée a augmenté : toute la courbe de Phillips s'est déplacée vers le haut`, r`la demande globale a augmenté : l'économie a glissé le long de la courbe, vers plus d'inflation`, r`le chômage a d'abord monté, ce qui a relancé l'inflation par un écart de négociation positif`], bonne: 0,
      pourquoi: [r`À chômage inchangé, plus d'inflation : c'est un déplacement de la courbe, dû à la hausse de l'inflation anticipée.`, r`Un glissement le long de la courbe changerait le chômage ; ici, il ne bouge pas.`, r`Un chômage plus élevé donnerait un écart négatif, pas positif.`] },
    { id: 'gi22', notion: 'anticipations', visuel: ANTICIPATIONS_FIGEE, enonce: r`L'économie est en C, et le chômage reste au même niveau, sous le taux stabilisant l'inflation. Que se passe-t-il l'année suivante ?`,
      choix: [r`la courbe se déplace encore vers le haut : l'inflation augmente encore`, r`l'économie reste en C : l'inflation est stable à ce niveau`, r`l'économie revient en B : les anticipations se corrigent`], bonne: 0,
      pourquoi: [r`Tant que l'écart de négociation persiste, l'inflation augmente chaque année : l'inflation anticipée suit, et la courbe monte encore.`, r`L'inflation ne serait stable qu'au taux de chômage stabilisant (écart nul).`, r`Les anticipations suivent l'inflation passée, qui a monté : elles ne redescendent pas.`] },
    { id: 'gi27', notion: 'monetaire', visuel: OBLIGATION_FIGEE, enonce: r`Le taux d'intérêt du marché monte. D'après la courbe, le prix de cette obligation :`,
      choix: [r`baisse`, r`monte`, r`ne change pas, puisque le coupon ne change pas`], bonne: 0,
      pourquoi: [r`La courbe descend : quand le taux du marché monte, il faut un prix plus bas pour que l'obligation rapporte autant que les autres placements.`, r`Sens inversé : prix et taux d'intérêt varient en sens contraire.`, r`Le coupon est fixe, c'est justement pour cela que le prix doit s'ajuster.`] },
    { id: 'gi28', notion: 'monetaire', visuel: OBLIGATION_FIGEE, enonce: r`La banque centrale achète massivement des obligations (quantitative easing). Sur ce graphique, que se passe-t-il ?`,
      choix: [r`le prix des obligations monte et leur rendement baisse : on se déplace vers la gauche de la courbe`, r`le prix et le rendement des obligations montent ensemble, car leur demande augmente`, r`le prix des obligations baisse et leur rendement monte, car la banque centrale en retire du marché`], bonne: 0,
      pourquoi: [r`La demande d'obligations augmente, leur prix monte ; avec des versements fixes, le rendement (le taux) baisse. C'est le but du QE.`, r`Impossible sur cette courbe : quand le prix monte, le taux baisse.`, r`C'est l'effet d'une vente d'obligations, ou d'une hausse des taux.`] },
    { id: 'gi30', notion: 'limites', visuel: PLANCHER_FIGE, enonce: r`L'inflation anticipée est positive (droite pleine). Pourquoi la banque centrale ne peut-elle pas obtenir un taux réel aussi bas qu'elle le voudrait ?`,
      choix: [r`le taux nominal ne descend pas sous zéro : le taux réel le plus bas vaut moins l'inflation anticipée`, r`le taux réel ne peut pas descendre sous zéro, quelle que soit l'inflation anticipée`, r`le taux réel est fixé par les marchés, la banque centrale n'a aucune prise sur lui`], bonne: 0,
      pourquoi: [r`La droite s'arrête à $i = 0$ : à cet endroit, $r = -\pi^{e}$. Plus bas, c'est impossible.`, r`Sur la droite pleine, le taux réel est bien négatif quand $i$ est proche de zéro.`, r`Elle agit sur le taux réel par le taux nominal ; sa limite est le plancher zéro.`] },
    { id: 'gi31', notion: 'limites', visuel: PLANCHER_FIGE, enonce: r`L'économie passe à une déflation anticipée (droite en pointillé). Que devient le taux réel le plus bas possible ?`,
      choix: [r`il devient positif : même à taux nominal nul, le crédit reste cher en termes réels`, r`il devient encore plus négatif, ce qui facilite la relance`, r`il ne change pas : le plancher porte sur le taux nominal, qui n'a pas bougé`], bonne: 0,
      pourquoi: [r`Avec une inflation anticipée négative, $r = i - \pi^{e}$ est positif à $i = 0$ : la droite pointillée est au-dessus de zéro.`, r`Sens inversé : retrancher une inflation négative revient à l'ajouter.`, r`Le plancher sur $i$ n'a pas bougé, mais le taux réel dépend aussi de l'inflation anticipée.`] },
    { id: 'gi32', notion: 'ciblage', visuel: independance(), enonce: r`Graphique : indépendance des banques centrales et inflation moyenne (pays de l'OCDE). Laquelle de ces lectures est <b>fausse</b> ?`,
      choix: [r`la droite descend : plus d'indépendance va avec moins d'inflation en moyenne`, r`chaque point est un pays, avec son inflation moyenne sur une longue période`, r`les écarts à la droite montrent que la relation n'est pas parfaite`, r`un pays au-dessus de la droite a une banque centrale plus indépendante que prévu`], bonne: 3,
      pourquoi: [r`Vraie : la pente négative traduit une corrélation négative entre indépendance et inflation.`, r`Vraie : chaque point donne, pour un pays, son indice d'indépendance (en abscisse) et son inflation moyenne sur la période (en ordonnée).`, r`Vraie : la droite de meilleur ajustement résume une tendance ; les pays s'en écartent plus ou moins.`, r`Fausse : l'indépendance se lit en abscisse. Un pays au-dessus de la droite a eu <b>plus d'inflation</b> que ne le laisse prévoir son degré d'indépendance.`] },
    { id: 'gi33', notion: 'ciblage', visuel: independance(), enonce: r`Peut-on conclure de ce graphique que l'indépendance de la banque centrale fait baisser l'inflation ?`,
      choix: [r`pas à lui seul : il montre une corrélation, qui suggère ce lien sans le prouver`, r`oui : la pente de la droite, nettement négative, prouve la causalité`, r`non, car la relation est positive : plus d'indépendance va avec plus d'inflation`], bonne: 0,
      pourquoi: [r`C'est la prudence qu'il faut : beaucoup d'observateurs pensent que l'indépendance réduit l'inflation, et les faits le suggèrent, mais une corrélation ne démontre pas une causalité.`, r`Une pente mesure une association statistique. D'autres facteurs propres à chaque pays peuvent jouer.`, r`La relation est négative : la droite descend.`] },

    /* ---------- Analyse de graphique, questions ouvertes ---------- */
    { id: 'gio1', notion: 'anticipations', ouverte: true, visuel: phillipsUS(), enonce: r`Décrivez l'évolution de l'inflation et du chômage aux États-Unis de 1960 à 2014. Expliquez pourquoi la courbe de Phillips s'est déplacée. Quel enseignement en tirer pour les décideurs publics ?`,
      modele: r`Constat : dans les années 1960, les points s'alignent sur une courbe basse et pentue : quand le chômage baisse, l'inflation monte. À la fin des années 1970, la courbe est beaucoup plus haute : pour un même chômage, l'inflation est bien plus forte. Elle redescend ensuite et devient basse et plate. Mécanisme : inflation = inflation anticipée + écart de négociation ; quand le chômage reste sous son taux stabilisant, l'inflation passée nourrit les anticipations et toute la courbe monte ; les chocs pétroliers l'ont encore relevée. Enseignement : l'arbitrage inflation-chômage n'est pas stable ; la courbe n'est pas un menu, et viser durablement un chômage trop bas donne une inflation croissante.`,
      attendu: [r`Lecture : courbe basse des années 1960, <b>déplacement vers le haut</b> dans les années 1970, courbe basse et plate ensuite.`, r`Le long de la courbe (chômage) / déplacement de la courbe (<b>anticipations</b>, chocs d'offre).`, r`$\pi = \pi^{e} + $ écart de négociation ; inflation <b>croissante</b> si le chômage reste trop bas.`, r`Enseignement : arbitrage <b>pas stable</b>, un seul taux de chômage où l'inflation est stable ; la courbe n'est pas un menu.`] },
    { id: 'gio4', notion: 'ciblage', ouverte: true, visuel: independance(), enonce: r`Décrivez la relation entre l'indépendance des banques centrales et l'inflation dans les pays de l'OCDE. Expliquez pourquoi une banque centrale indépendante pourrait réduire l'inflation. Peut-on parler de causalité ?`,
      modele: r`Constat : la relation est négative. Les pays dont la banque centrale était peu indépendante, comme le Portugal ou la Grèce, ont eu une inflation moyenne élevée ; ceux dont la banque centrale était très indépendante, comme l'Allemagne, une inflation faible. La droite de meilleur ajustement descend. Mécanisme : rendre la banque centrale indépendante du gouvernement donne de la crédibilité aux objectifs d'inflation ; l'inflation anticipée reste près de la cible (les anticipations sont fixées), ce qui empêche une spirale inflationniste. Limite : le graphique montre une corrélation, qui suggère ce lien sans le prouver ; d'autres caractéristiques des pays peuvent jouer.`,
      attendu: [r`Lecture : <b>corrélation négative</b>, illustrée par des pays opposés (Portugal, Allemagne).`, r`L'indépendance du gouvernement donne de la <b>crédibilité</b> aux objectifs d'inflation.`, r`Mécanisme : <b>inflation anticipée</b> ancrée, pas de spirale salaires-prix.`, r`Prudence : <b>corrélation n'est pas causalité</b>.`] },
    { id: 'durpb1', notion: 'probleme', enonce: r`Pendant une déflation, à taux nominaux fixes, qui voit sa situation réelle s'améliorer ?`,
      choix: [r`un ménage endetté à taux nominal fixe`, r`une banque qui a prêté à taux nominal fixe`, r`une entreprise qui a emprunté pour investir`, r`un État lourdement endetté en monnaie nationale`], bonne: 1,
      pourquoi: [r`Il y perd : la déflation alourdit le fardeau réel de sa dette, ce qui peut l'amener à réduire sa consommation.`, r`Le créancier y gagne : on lui rembourse des euros qui valent plus en pouvoir d'achat. C'est le miroir de l'inflation, qui favorise les emprunteurs.`, r`Comme tout emprunteur, elle voit le poids réel de sa dette augmenter.`, r`Un débiteur comme un autre : sa dette pèse plus lourd en termes réels quand les prix baissent.`] },
    { id: 'durcf1', notion: 'conflit', enonce: r`La concurrence s'intensifie sur les marchés des biens (marges plus faibles) et, en même temps, une récession fait monter le chômage. Pour l'écart de négociation :`,
      choix: [r`les deux effets vont dans le même sens : l'écart devient négatif, ce qui pousse les prix à la baisse`, r`les deux effets se compensent : la courbe des prix monte, mais le chômage plus élevé la fait redescendre`, r`l'écart devient positif, car la courbe des prix passe au-dessus de la courbe des salaires`], bonne: 0,
      pourquoi: [r`Moins de marge : la courbe des prix monte. Plus de chômage : on descend le long de la courbe des salaires. La courbe des salaires passe sous la courbe des prix : écart négatif.`, r`Le chômage ne déplace pas la courbe des prix : il fait bouger le point le long de la courbe des salaires. Les deux effets s'ajoutent.`, r`L'écart est le salaire de la courbe des salaires <b>moins</b> celui de la courbe des prix : si la courbe des prix est au-dessus, il est négatif.`] },
    { id: 'durch1', notion: 'chocs', enonce: r`Un choc pétrolier porte l'inflation de 3 % à 5 %. La banque centrale veut éviter que l'inflation anticipée suive. Dans le modèle, que doit-elle accepter ?`,
      choix: [r`une hausse du chômage : réduire la demande jusqu'au nouvel équilibre, où l'écart de négociation est nul`, r`rien : en baissant son taux, elle peut réduire à la fois le chômage et l'inflation, comme après un choc de demande`, r`une baisse du chômage, car les salariés acceptent des salaires réels plus faibles`], bonne: 0,
      pourquoi: [r`Après le choc, le chômage stabilisant l'inflation est plus élevé. Pour supprimer l'écart positif, il faut atteindre ce nouvel équilibre, avec plus de chômage.`, r`Une baisse du taux augmente la demande : le chômage baisse mais l'écart de négociation grandit, l'inflation monte.`, r`À l'ancien niveau d'emploi, les salariés n'acceptent justement pas la baisse du salaire réel : c'est ce qui crée l'écart positif.`] },
    { id: 'durli1', notion: 'limites', enonce: r`Dans la zone euro, le taux directeur est unique. Dans quel pays la politique monétaire est-elle, en termes réels, la plus restrictive ?`,
      choix: [r`dans celui où l'inflation anticipée est la plus faible, souvent celui en récession`, r`dans celui où l'inflation anticipée est la plus forte, souvent celui en boom`, r`dans aucun : avec un taux unique, le taux réel est le même partout`], bonne: 0,
      pourquoi: [r`À taux nominal identique, une inflation anticipée plus faible donne un taux réel plus élevé : la politique est la plus dure là où l'économie va le plus mal.`, r`Une forte inflation anticipée fait baisser le taux réel : la politique y est plutôt accommodante.`, r`Le taux <b>nominal</b> est unique, pas le taux réel, qui dépend de l'inflation anticipée de chaque pays.`] },
    { id: 'durmo1', notion: 'monetaire', enonce: r`L'économie est en surchauffe. Quelle décision de la banque centrale, et quel effet sur l'emploi ?`,
      choix: [r`hausse du taux directeur : l'investissement ralentit, la demande globale baisse et le chômage remonte vers son taux stabilisant`, r`hausse du taux directeur : l'épargne augmente, donc l'investissement aussi, et l'emploi progresse`, r`baisse du taux directeur : le taux réel monte, l'investissement ralentit et le chômage remonte`, r`hausse du taux directeur : la courbe de Phillips se déplace vers le bas, sans hausse du chômage`], bonne: 0,
      pourquoi: [r`Taux réel plus élevé, moins d'investissement, demande globale en baisse : le chômage revient vers le taux où l'inflation est stable.`, r`Un taux plus élevé freine l'investissement, il ne le stimule pas.`, r`Une baisse du taux directeur fait baisser le taux réel, à inflation anticipée donnée.`, r`La hausse du taux agit sur la demande : on se déplace le long de la courbe, avec plus de chômage.`] },
    // Questions ajoutées d'après les diapositives
    { id: 'pb10', notion: 'probleme', enonce: r`Vrai ou faux : quand une économie retrouve zéro inflation, son niveau des prix revient à ce qu'il était avant la période d'inflation.`,
      choix: [r`Faux : le niveau des prix reste constant, les hausses passées ne sont pas effacées`, r`Vrai : zéro inflation veut dire que les hausses passées sont compensées`, r`Vrai, à condition que le retour à zéro passe par une désinflation`], bonne: 0,
      pourquoi: [r`Zéro inflation = un niveau des prix constant d'une année sur l'autre. Pour revenir au niveau d'avant, il faudrait une déflation (une baisse du niveau).`, r`Confusion entre « les prix ne montent plus » et « les prix redescendent ».`, r`Une désinflation fait baisser le <b>taux</b> d'inflation ; elle ne fait pas reculer le niveau des prix.`] },
    { id: 'pb11', notion: 'probleme', enonce: r`Les prix baissent de 2 % par an. Un ménage a une dette nominale fixe et vise un patrimoine net donné (sa richesse cible). Que prédit le cours ?`,
      choix: [r`sa dette pèse plus lourd en termes réels, son patrimoine net réel s'éloigne de sa cible : il réduit sa consommation pour épargner`, r`sa dette nominale baisse avec les prix : son patrimoine net s'améliore et il consomme davantage`, r`la baisse des prix augmente son pouvoir d'achat : il atteint plus vite sa richesse cible et consomme davantage`], bonne: 0,
      pourquoi: [r`La déflation alourdit le fardeau réel de la dette : pour retrouver sa richesse cible, le ménage consomme moins. Cela s'ajoute au report des achats de biens durables.`, r`Une dette nominale ne bouge pas avec les prix : c'est sa valeur <b>réelle</b> qui augmente en déflation.`, r`Le gain de pouvoir d'achat sur ses achats ne compense pas le poids réel accru de sa dette ; et le cours retient l'effet richesse cible : il consomme moins.`] },
    { id: 'pb12', notion: 'probleme', enonce: r`Selon le cours, pourquoi une inflation élevée complique-t-elle les décisions des producteurs ?`,
      choix: [r`souvent volatile, elle brouille la distinction entre une hausse du prix relatif de leur produit et l'inflation`, r`elle alourdit la valeur réelle de leurs dettes, ce qui les dissuade d'investir dans de nouvelles capacités`, r`elle fait attendre des prix plus bas à l'avenir, ce qui pousse leurs clients à reporter leurs achats`, r`elle les oblige à fixer leurs prix une fois pour toutes, faute de pouvoir les réviser souvent`], bonne: 0,
      pourquoi: [r`Diapositive « Qu'est-ce qui ne va pas avec l'inflation ? » : inflation élevée souvent volatile, donc incertitude ; il est plus difficile pour les producteurs de distinguer les variations des prix relatifs et l'inflation.`, r`C'est l'inverse : l'inflation <b>réduit</b> la valeur réelle de la dette, ce qui est bon pour les emprunteurs et mauvais pour les créanciers.`, r`C'est le problème de la <b>déflation</b> : les ménages reportent leur consommation parce qu'ils attendent des biens moins chers.`, r`C'est l'inverse : ce sont les coûts de menu, les entreprises doivent mettre à jour leurs prix <b>plus fréquemment</b>.`] },
    { id: 'cf11', notion: 'conflit', enonce: r`Selon le cours, que se passe-t-il quand le chômage est au-dessus de son niveau d'équilibre ?`,
      choix: [r`revendications de salaires et de bénéfices, ensemble, restent sous la productivité : pression à la baisse sur salaires et prix`, r`revendications de salaires et de bénéfices, ensemble, dépassent la productivité : pression à la hausse sur salaires et prix`, r`revendications de salaires et de bénéfices égalent la productivité : salaires et prix restent stables`], bonne: 0,
      pourquoi: [r`« L'inverse se produit » : avec beaucoup de chômage, les travailleurs ont peu de pouvoir de négociation ; l'écart de négociation est négatif.`, r`C'est le cas d'un chômage <b>inférieur</b> à l'équilibre.`, r`C'est le cas de l'équilibre du marché du travail, où l'écart de négociation est nul.`] },
    { id: 'ph11', notion: 'phillips', enonce: r`Sur la diapositive « Choisir les taux d'inflation », qu'est-ce qui distingue le MRT du MRS ?`,
      choix: [r`le MRT vient de la courbe de Phillips (ce qui est réalisable), le MRS des courbes d'indifférence (ce que préfère le décideur)`, r`le MRT vient des courbes d'indifférence (ce que préfère le décideur), le MRS de la courbe de Phillips (ce qui est réalisable)`, r`le MRT mesure l'inflation à court terme, le MRS l'inflation à long terme, une fois les anticipations ajustées`], bonne: 0,
      pourquoi: [r`La courbe de Phillips donne les arbitrages réalisables (MRT) ; les courbes d'indifférence, les compromis préférés (MRS). L'optimum est là où MRS = MRT.`, r`Les deux rôles sont inversés.`, r`Ce n'est pas une distinction de délai : les deux taux sont lus au même point de la courbe.`] },
    { id: 'ph12', notion: 'phillips', enonce: r`Un nouveau décideur déteste davantage l'inflation que le précédent. La courbe de Phillips ne change pas. D'après le graphique MRS = MRT :`,
      choix: [r`ses courbes d'indifférence changent : il choisit un autre point de la même courbe, avec moins d'inflation et moins d'emploi`, r`la courbe de Phillips se déplace vers le bas : il obtient moins d'inflation pour le même emploi`, r`il garde le même point : le choix dépend seulement de la courbe de Phillips (MRT), qui n'a pas bougé`], bonne: 0,
      pourquoi: [r`Les préférences (MRS) changent, pas les possibilités (MRT). La tangence se fait plus bas sur la même courbe de Phillips.`, r`Erreur typique : confondre préférences et contrainte. La courbe de Phillips (les arbitrages réalisables) dépend du marché du travail, pas des goûts du décideur.`, r`Le choix optimal dépend des deux : MRS = MRT. Si le MRS change, le point de tangence change.`] },
    { id: 'ch13', notion: 'chocs', enonce: r`Pourquoi les chocs pétroliers des années 1970 ne se sont-ils pas limités à une hausse ponctuelle des prix ?`,
      choix: [r`l'écart de négociation positif a nourri les anticipations : l'inflation a continué de monter`, r`la demande globale a augmenté, faisant glisser l'économie le long de la courbe de Phillips`, r`le chômage a baissé, ce qui a renforcé le pouvoir de négociation des salariés`], bonne: 0,
      pourquoi: [r`Le choc crée un écart positif (« inflation toujours plus élevée ») ; l'inflation passée fait monter l'inflation anticipée, et la courbe de Phillips monte encore.`, r`Un glissement le long de la courbe ferait baisser le chômage ; or chômage et prix ont augmenté ensemble.`, r`Le chômage a monté, pas baissé : la courbe des prix plus basse a réduit l'emploi d'équilibre.`] },
    { id: 'ch14', notion: 'chocs', enonce: r`Une banque centrale cible 2 %. L'inflation monte à 4 %. Cas A : un boom de la demande. Cas B : un choc pétrolier, le chômage étant déjà en hausse. Quelle comparaison est juste ?`,
      choix: [r`A : monter le taux ramène l'économie à son ancien équilibre ; B : une inflation stable exige un chômage durablement plus élevé`, r`dans les deux cas, monter le taux suffit : l'économie revient à son ancien équilibre, avec le même chômage qu'avant le choc`, r`B : elle baisse son taux, car un choc d'offre se combat en relançant la demande ; A : elle monte son taux pour freiner le boom`], bonne: 0,
      pourquoi: [r`Un choc de demande se corrige le long de la même courbe de Phillips. Un choc d'offre déplace l'équilibre du marché du travail : l'emploi compatible avec la stabilité de l'inflation est plus bas.`, r`Vrai pour A seulement. Dans B, le choc d'offre a fait monter le taux de stabilisation de l'inflation : l'ancien chômage n'est plus compatible avec une inflation stable.`, r`Relancer la demande après un choc d'offre maintient l'emploi au-dessus du nouvel équilibre : l'écart de négociation reste positif et l'inflation accélère.`] },
    { id: 'mo12', notion: 'monetaire', enonce: r`La banque centrale baisse son taux et la monnaie se déprécie aussitôt. Avant même que la demande globale ait réagi, l'inflation monte un peu. Par quel chemin du schéma des mécanismes de transmission ?`,
      choix: [r`taux de change, puis prix des importations, puis inflation`, r`prix des actifs, puis demande globale, puis pression inflationniste domestique`, r`taux de change, puis exportations nettes, puis demande globale, puis pression inflationniste domestique`], bonne: 0,
      pourquoi: [r`C'est le seul chemin du schéma qui arrive à l'inflation sans passer par la demande globale : une monnaie dépréciée rend les importations plus chères.`, r`Ce chemin passe par la demande globale, qui n'a pas encore réagi.`, r`Piège : c'est bien un effet du taux de change, mais celui-là passe par la demande globale.`] },
    { id: 'mo13', notion: 'monetaire', enonce: r`La consommation autonome chute. Avec la seule politique monétaire, comment la banque centrale ramène-t-elle la production à son niveau de départ dans le modèle multiplicateur ?`,
      choix: [r`elle baisse le taux réel jusqu'à ce que la hausse de l'investissement compense la baisse de la consommation autonome`, r`elle baisse le taux réel jusqu'à ce que l'investissement augmente autant que la production perdue`, r`elle monte le taux réel pour que les ménages épargnent davantage et rétablissent leur consommation`], bonne: 0,
      pourquoi: [r`Diapositive « La politique monétaire dans le modèle multiplicateur » : la baisse du taux réel stimule l'investissement et remonte la droite de demande globale. Il suffit de compenser le choc de dépense autonome : le multiplicateur fait le reste, comme il avait amplifié la baisse.`, r`Erreur typique : oublier le multiplicateur. La production perdue est un multiple de la baisse de la consommation autonome ; compenser celle-ci suffit.`, r`Monter le taux réel fait baisser l'investissement : la droite de demande globale descendrait encore. Et épargner davantage, c'est consommer moins, pas plus.`] },
    { id: 'tc11', notion: 'change', enonce: r`Dans la chaîne australienne de la diapositive « Le taux de change comme mécanisme de transmission », qu'est-ce qui pousse la banque centrale à baisser son taux ?`,
      choix: [r`une baisse de la prévision d'inflation, après une baisse de l'investissement et de la demande globale`, r`une dépréciation du dollar australien, qui renchérit les importations`, r`une hausse des exportations nettes, qui menace de faire surchauffer l'économie`], bonne: 0,
      pourquoi: [r`Baisse de I, baisse de DG, baisse de la prévision d'inflation : la banque centrale, qui cible l'inflation, baisse alors son taux.`, r`La dépréciation est une <b>conséquence</b> de la baisse du taux, plus loin dans la chaîne.`, r`Une surchauffe pousserait à <b>monter</b> le taux. Et la hausse de (X − M) arrive à la fin de la chaîne.`] },
    { id: 'tc12', notion: 'change', enonce: r`Les taux d'intérêt australiens montent, les taux étrangers ne bougent pas. Quel enchaînement est correct ?`,
      choix: [r`demande de dollars australiens en hausse, appréciation, exportations relativement plus chères et importations moins chères, (X − M) en baisse, DG en baisse`, r`demande de dollars australiens en hausse, appréciation, exportations moins chères, (X − M) en hausse, DG en hausse`, r`dépréciation, car des taux plus élevés freinent l'économie et font fuir les capitaux`], bonne: 0,
      pourquoi: [r`Les actifs australiens rapportent plus : on demande plus de monnaie nationale sur le marché des changes, elle s'apprécie, et les produits locaux deviennent relativement plus chers.`, r`Une appréciation rend les exportations <b>plus</b> chères pour l'étranger.`, r`Des taux plus élevés <b>attirent</b> les investisseurs : la demande de la monnaie augmente.`] },
    { id: 'li10', notion: 'limites', enonce: r`Le taux directeur est à 0 % et l'économie est en récession. La banque centrale achète massivement des obligations. D'après la définition de la diapositive, elle cherche à :`,
      choix: [r`augmenter l'investissement en réduisant les rendements des actifs financiers`, r`faire passer le taux directeur sous zéro pour rendre le taux réel négatif`, r`augmenter le rendement des obligations pour encourager l'épargne`], bonne: 0,
      pourquoi: [r`QE : achats d'actifs financiers par la banque centrale dans le but d'augmenter l'investissement en réduisant les rendements.`, r`Le taux directeur reste au plancher zéro : le QE est justement l'outil qui contourne ce plancher.`, r`C'est l'inverse : en achetant, elle fait monter le prix des obligations et baisser leur rendement.`] },
    { id: 'ci13', notion: 'ciblage', enonce: r`Sur la diapositive « Chocs de demande », une chute de l'investissement fait passer l'économie de C à D. Quelle description est juste ?`,
      choix: [r`chômage en hausse et inflation en baisse, le long de la courbe de Phillips ; politiques monétaire et budgétaire peuvent la ramener vers C`, r`chômage et inflation en hausse : la courbe de Phillips se déplace vers le haut, comme après un choc d'offre`, r`chômage en hausse et inflation en baisse, le long de la courbe de Phillips ; la banque centrale monte son taux`], bonne: 0,
      pourquoi: [r`Un choc de demande fait glisser le long de la courbe. Baisse du taux nominal, baisses d'impôts et hausse des dépenses publiques relancent la demande globale.`, r`C'est le profil d'un choc d'offre ; un choc de demande négatif fait <b>baisser</b> l'inflation.`, r`Le diagnostic est juste, mais l'inflation est passée sous la cible : il faut <b>baisser</b> le taux.`] },
    { id: 'ci14', notion: 'ciblage', enonce: r`Pendant un boom, l'utilisation des capacités augmente fortement. D'après la diapositive « Contraintes de capacité », pourquoi les prix montent-ils, en plus de l'effet des salaires ?`,
      choix: [r`à court terme, les entreprises ne peuvent pas répondre à la demande excédentaire : elles augmentent leurs prix`, r`les entreprises investissent pour accroître leurs capacités et répercutent tout de suite ce coût dans leurs prix`, r`la concurrence s'intensifie entre entreprises saturées, ce qui baisse les marges ; seuls les salaires poussent les prix`], bonne: 0,
      pourquoi: [r`Limitées en termes de capacité, elles augmentent les prix ; les salaires s'envolent quand les autres entreprises font de même.`, r`L'investissement est leur réponse pour plus tard ; à court terme, c'est la capacité limitée qui fait monter les prix.`, r`C'est l'inverse : quand les capacités sont saturées, les entreprises peuvent monter leurs prix.`] },
    { id: 'ox1', notion: 'anticipations', ouverte: true, enonce: r`Question de cours. a) Définissez l'écart de négociation. b) Un boom maintient le chômage sous le taux stabilisant l'inflation, et l'inflation anticipée est celle de l'année précédente. Expliquez comment l'inflation évolue d'année en année. c) Qu'est-ce que le taux de stabilisation de l'inflation ? Pourquoi n'y en a-t-il qu'un ?`,
      modele: r`a) L'écart de négociation est la différence entre le salaire réel requis pour encourager l'effort (courbe des salaires) et le salaire réel qui donne aux entreprises suffisamment de bénéfices pour maintenir leur activité (courbe des prix). b) Inflation = inflation anticipée + écart de négociation. Avec un chômage trop bas, l'écart est positif : l'inflation dépasse l'inflation anticipée. L'année suivante, l'inflation anticipée rattrape l'inflation passée et l'écart s'y ajoute encore : tant que l'écart persiste, l'inflation augmente chaque année et la courbe de Phillips se déplace vers le haut. c) C'est le taux de chômage qui maintient l'inflation constante. Il correspond à l'équilibre du marché du travail, où l'écart de négociation est nul ; à tout autre taux de chômage, l'écart n'est pas nul et l'inflation monte ou baisse d'année en année, d'où un seul taux.`,
      attendu: [r`a) La définition : salaire réel <b>requis pour l'effort</b> moins salaire réel qui laisse <b>assez de bénéfices</b>.`, r`b) La relation <b>inflation = anticipée + écart</b> et une inflation <b>croissante</b> chaque année.`, r`c) Le taux de chômage qui maintient l'inflation <b>constante</b> : l'écart y est <b>nul</b>, et seulement là.`] },
    { id: 'ox2', notion: 'monetaire', ouverte: true, enonce: r`Question de cours. a) Citez les quatre canaux de transmission de la politique monétaire. b) Décrivez les trois étapes par lesquelles la banque centrale fixe son taux directeur « à rebours ». c) Pourquoi cette démarche peut-elle échouer dans une récession profonde, et quel outil reste-t-il à la banque centrale ?`,
      modele: r`a) Le taux d'intérêt du marché, le prix des actifs, les anticipations et la confiance (anticipations de bénéfices), le taux de change. b) Elle choisit le niveau souhaité de demande globale en fonction de l'équilibre du marché du travail et de la courbe de Phillips ; elle estime avec le modèle multiplicateur le taux d'intérêt réel qui produira ce niveau ; elle calcule le taux directeur nominal qui produira le taux d'intérêt du marché approprié (taux réel + inflation anticipée). c) Le taux directeur ne peut pas descendre sous zéro (plancher zéro) : si le taux réel nécessaire est inférieur à moins l'inflation anticipée, il est hors d'atteinte. Il reste le quantitative easing : des achats d'actifs financiers pour augmenter l'investissement en réduisant les rendements.`,
      attendu: [r`a) Les <b>quatre canaux</b> : taux du marché, prix des actifs, anticipations/confiance, taux de change.`, r`b) Les trois étapes dans l'ordre : <b>DG souhaitée</b>, <b>taux réel</b> (multiplicateur), <b>taux directeur nominal</b>.`, r`c) Le <b>plancher zéro</b>, puis le <b>QE</b> et sa définition.`] },
    { id: 'ox3', notion: 'chocs', ouverte: true, enonce: r`Question de cours. a) Définissez un choc d'offre et un choc de demande. b) À l'aide du marché du travail, expliquez comment une hausse du prix du pétrole fait monter l'inflation. c) Pourquoi l'indépendance de la banque centrale aide-t-elle à éviter une spirale inflationniste après un tel choc ?`,
      modele: r`a) Un choc d'offre est un changement inattendu du côté de l'offre de l'économie, par exemple un choc des prix du pétrole ; un choc de demande est un changement inattendu de la demande globale. b) La hausse du prix du pétrole déplace la courbe des prix vers le bas : les prix augmentent, les salaires réels baissent. Au niveau d'emploi de départ, le salaire réel requis pour l'effort dépasse celui que les marges permettent : l'écart de négociation devient positif, et l'inflation est toujours plus élevée tant que l'emploi reste au-dessus du nouvel équilibre, qui comporte plus de chômage. c) Une banque centrale indépendante, qui cible l'inflation, est crédible : salariés et entreprises s'attendent à ce que l'inflation revienne à la cible. Les anticipations restent fixées, donc l'inflation anticipée ne monte pas et la spirale salaires-prix ne démarre pas.`,
      attendu: [r`a) Les deux définitions (changement <b>inattendu</b> de l'offre / de la demande globale).`, r`b) <b>Courbe des prix vers le bas</b>, salaires réels en baisse, <b>écart de négociation positif</b>, nouvel équilibre à plus de chômage.`, r`c) <b>Crédibilité</b> de la banque centrale et <b>anticipations fixées</b> : pas de spirale.`] },
  ],
};
