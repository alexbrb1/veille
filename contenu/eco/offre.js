// Unité 1 (CORE 2.0) : le côté offre de la macroéconomie, chômage et salaire réel. Séances 4 et 5.
// Sources : diapositives « Unité 1 2.0 » (elles font foi) et unité 9 de CORE 1.0 pour la profondeur.
import { fr, nb, tirer, annuelle } from '../../outils.js';
const r = String.raw;

// Modèle chiffré d'illustration : la force de travail compte 100 personnes, N = emploi.
// Valeurs choisies pour un équilibre de départ rond : w = 6, N = 90 (seule la forme des courbes vient du cours).
const FT = 100, X = [0, 125], AXES = ['Emploi N', 'Salaire réel w'];
const ratio = N => N / (FT - N);
const ws = (N, a = 1.5) => (N >= 0 && N < FT ? a + .5 * ratio(N) : NaN);
const reserve = N => (N >= 0 && N < FT ? .3 + .3 * ratio(N) : NaN);
const emploi = (w, a = 1.5) => { const x = Math.max(0, (w - a) / .5); return FT * x / (1 + x); };
const plat = h => (N, p) => (N <= FT ? h(p) : NaN); // droite horizontale, tracée jusqu'à la force de travail
// Verticale « Force de travail » : le moteur ne trace que des y = f(x), donc une droite très pentue passant par N = 100.
const forceTravail = y => ({ f: N => (N - FT) * 3.5 * (y[1] - y[0]) * 320 / (X[1] - X[0]), nom: 'Force de travail', nomEn: (FT - 1) / X[1], pointille: true });
const resFirme = N => 2 + .04 * N; // salaire de réserve dans une entreprise (diapositive 22)
const AXES_FIRME = ["Emploi dans l'entreprise", 'Salaire réel w'];

// Le modèle WS-PS à ses valeurs de départ, avec le point d'équilibre A.
const modele = (plus = {}) => ({
  type: 'courbe', x: X, y: [0, 14], axes: AXES,
  courbes: [{ f: N => ws(N), nom: 'WS', nomEn: .44 }, { f: plat(() => 6), nom: 'PS', nomEn: .24 }, { f: plat(() => 10), nom: 'λ', nomEn: .24, pointille: true }, forceTravail([0, 14])],
  reperes: [{ x: 90, y: 6, nom: 'A' }],
  ...plus,
});

/* ---------- Figures de données du cours, redessinées ----------
   Valeurs arrondies relevées à l'œil sur les diapositives (figures de CORE L'Économie 2.0, unité 1 de macroéconomie). */
const an = x => String(Math.round(x));
const pied = (titre, source) => `<small>${titre}. ${source}.</small>`;
// Verticale tracée comme une droite très pentue (le moteur ne trace que des y = f(x)), comme forceTravail.
const verticale = (x0, x, y) => ({ f: v => (v - x0) * 3.5 * (y[1] - y[0]) * 320 / (x[1] - x[0]), pointille: true });

// Figure 1.1 : chômage moyen et croissance annuelle moyenne du salaire réel, 2010-2019, 15 pays (OCDE).
// La diapositive intitule l'axe vertical « taux de croissance du PIB réel » ; le manuel (CORE 2.0) parle de croissance du salaire réel.
const PAYS_OCDE = [[7.5, 2.13, 'SWE'], [3.85, 1.37, 'NOR'], [4.8, 1.12, 'GER'], [5.5, 1.06], [6.4, .87], [6.9, .74], [5.55, .61], [3.6, .49, 'JPN'], [6.25, .11, 'USA'],
  [6, -.14, 'UK'], [7.5, .24, 'BEL'], [8.15, .11], [9.3, 1.12, 'FRA'], [10.8, .49, 'ITA'], [20.6, -.4, 'ESP']];
const SRC_OCDE = "D'après CORE L'Économie 2.0, unité 1, figure 1.1 ; données : OCDE. Valeurs relevées sur la diapositive. Non étiquetés : Australie (5,5 ; 1,1), Danemark (6,4 ; 0,9), Canada (6,9 ; 0,7), Pays-Bas (5,6 ; 0,6), Finlande (8,2 ; 0,1)";
const nuageOCDE = (plus = {}) => ({
  type: 'courbe', titre: 'Chômage et croissance du salaire réel, 2010-2019', x: [0, 22], y: [-1, 2.5], axes: ['taux de chômage (%)', 'croissance annuelle (%)'],
  courbes: [{ f: () => .8, pointille: true }, verticale(6.6, [0, 22], [-1, 2.5])],
  nuages: [{ pts: PAYS_OCDE }],
  lecture: () => pied('Figure 1.1. Taux de chômage moyen (horizontal) et croissance annuelle moyenne du salaire réel (vertical ; la diapositive écrit « PIB réel ») de 15 pays riches, 2010-2019. Les pointillés, de simples repères, partagent le graphique en quatre quadrants', SRC_OCDE),
  ...plus,
});

// Figure 1.5 : statistiques du marché du travail, moyennes 2000-2019, en % (relevées sur le graphique en barres de la diapositive).
const MARCHE = { pays: ['Australie', 'Allemagne', 'Norvège', 'Espagne'], emploi: [61, 55, 67.5, 48], participation: [64.5, 59, 70, 57], chomage: [5.3, 6.7, 3.5, 14.5] };
const SRC_MARCHE = "D'après CORE L'Économie 2.0, unité 1, figure 1.5 ; données : OCDE, valeurs relevées sur la diapositive";
const marches = (valeurs, plus = {}) => {
  const pts = cle => MARCHE[cle].map((v, i) => (valeurs ? [i + 1, v, nb(v, 1)] : [i + 1, v]));
  return {
    type: 'courbe', titre: 'Statistiques du marché du travail, 2000-2019', x: [.4, 4.6], y: [0, 100], axes: ['', 'en %'], // jusqu'à 100 : la légende reste au-dessus des points
    etiX: v => (Number.isInteger(v) && v >= 1 && v <= 4 ? MARCHE.pays[v - 1] : ''),
    nuages: [{ pts: pts('emploi'), nom: "taux d'emploi (plein)" }, { pts: pts('participation'), nom: 'participation (cercle, en haut)' }, { pts: pts('chomage'), nom: 'chômage (cercle, en bas)' }],
    lecture: () => pied('Figure 1.5. Taux d\'emploi, de participation et de chômage, moyennes 2000-2019, en %. Le graphique du prof est en barres', SRC_MARCHE),
    ...plus,
  };
};

// Figure 1.9 : indices du salaire nominal, des prix à la consommation et du salaire réel aux États-Unis, base 100 en 2010 (BLS).
const US = {
  nominal: annuelle(2010, [100, 101.3, 102.9, 104, 106, 108.4, 111.5, 115.2, 118.7, 122.8, 131.8, 133.6, 141.7]),
  ipc: annuelle(2010, [100, 103.1, 105.3, 106.9, 108.5, 108.7, 110, 112.4, 115.2, 117.2, 118.7, 124.2, 134.2]),
  reel: annuelle(2010, [100, 98.2, 97.7, 97.4, 97.7, 99.7, 101.3, 102.5, 103, 104.8, 111.1, 107.6, 105.6]),
};
const SRC_US = "D'après CORE L'Économie 2.0, unité 1, figure 1.9 ; données : Bureau of Labor Statistics (2023), valeurs relevées sur la diapositive";
const indicesUS = (plus = {}) => ({
  type: 'courbe', titre: 'Salaire nominal, IPC et salaire réel aux États-Unis, 2010-2022', x: [2010, 2022], y: [90, 145], etiX: an, axes: ['', 'indice (2010 = 100)'],
  courbes: [{ f: US.reel, nom: 'salaire réel', nomEn: 1 }, { f: US.nominal, nom: 'salaire nominal', nomEn: 1 }, { f: US.ipc, nom: 'IPC', nomEn: 1, nomDessous: true }, { f: () => 100, pointille: true }],
  lecture: () => pied('Figure 1.9. Indices du salaire nominal, des prix à la consommation (IPC) et du salaire réel aux États-Unis, 2010-2022, base 100 en 2010', SRC_US),
  ...plus,
});

// Graphiques de modèle posés dans les questions : position de départ en pointillé, nouvelle position en trait plein.
const neutre = t => () => `<small>${t} Valeurs d'illustration : seule la forme des courbes vient du cours.</small>`;
const choc = ({ a = 1.5, w = 6, a0 = 1.5, w0 = 6, texte }) => ({
  type: 'courbe', x: X, y: [0, 14], axes: AXES,
  courbes: [{ f: N => ws(N, a), nom: 'WS', nomEn: .44 }, { f: plat(() => w), nom: 'PS', nomEn: .24 },
    ...(a !== a0 ? [{ f: N => ws(N, a0), pointille: true }] : []), ...(w !== w0 ? [{ f: plat(() => w0), pointille: true }] : []), forceTravail([0, 14])],
  reperes: [{ x: emploi(w0, a0), y: w0, nom: 'A' }, { x: emploi(w, a), y: w, nom: "A'", dessus: true }],
  lecture: neutre(texte),
});
const QV = {
  ocde: nuageOCDE(), marche: marches(false), us: indicesUS(),
  modele: modele({ lecture: neutre('Le modèle WS-PS. Force de travail : 100 personnes.') }),
  wsHaut: choc({ a: 3, texte: 'WS se déplace de la position en pointillé à la courbe pleine ; PS ne bouge pas. A : ancien équilibre, A\' : nouvel équilibre.' }),
  psHaut: choc({ w: 8, texte: 'PS se déplace de la droite en pointillé à la droite pleine ; WS ne bouge pas. A : ancien équilibre, A\' : nouvel équilibre.' }),
  psBas: choc({ w: 4.5, texte: 'PS se déplace de la droite en pointillé à la droite pleine ; WS ne bouge pas. A : ancien équilibre, A\' : nouvel équilibre.' }),
  nonEsquive: { type: 'courbe', x: [0, 100], y: [0, 11], axes: AXES_FIRME,
    courbes: [{ f: N => resFirme(N) + 2, nom: 'Salaire de non-esquive', nomEn: .98 }, { f: resFirme, nom: 'Salaire de réserve', nomEn: .98, nomDessous: true }, { f: N => resFirme(N) + 1, pointille: true }],
    lecture: neutre("Dans une entreprise : salaire de réserve, salaire de réserve plus le coût de l'effort (pointillé), salaire de non-esquive.") },
  partage: { type: 'courbe', x: X, y: [0, 14], axes: AXES,
    courbes: [{ f: plat(() => 6), nom: 'PS', nomEn: .3 }, { f: plat(() => 10), nom: 'λ (output par travailleur)', nomEn: .7, pointille: true }, forceTravail([0, 14])],
    lecture: neutre('La courbe PS et l\'output par travailleur λ.') },
  involontaire: { type: 'courbe', x: X, y: [0, 12], axes: AXES,
    courbes: [{ f: N => ws(N), nom: 'WS', nomEn: .32 }, { f: plat(() => 6), nom: 'PS', nomEn: .2 }, { f: N => reserve(N), nom: 'Salaire de réserve', nomEn: .32 }, forceTravail([0, 12])],
    reperes: [{ x: 90, y: 6, nom: 'A' }, { x: 95, y: 6, nom: 'V' }],
    lecture: neutre('WS, PS et la courbe du salaire de réserve. A : équilibre ; V : là où le salaire de réserve atteint PS.') },
  pointB: modele({ reperes: [{ x: 90, y: 6, nom: 'A' }, { x: 94, y: ws(94), nom: 'B' }], lecture: neutre('Le point B est sur la courbe WS, à droite de A.') }),
  pointC: modele({ reperes: [{ x: 90, y: 6, nom: 'A', dessus: true }, { x: 80, y: ws(80), nom: 'C' }], lecture: neutre('Le point C est sur la courbe WS, à gauche de A.') }),
};

export default {
  id: 'offre',
  nom: 'Le côté offre',
  quoi: "Chômage et salaire réel : fixation des salaires, fixation des prix, équilibre du marché du travail.",
  figure: 'croisement',
  notions: [
    /* ------------------------------------------------------------------ */
    {
      id: 'mesure', nom: 'Mesurer le marché du travail',
      etapes: [
        { titre: 'La question de départ',
          texte: r`<p class="idee">Des pays riches vendent sur les mêmes marchés mondiaux et ont accès aux mêmes technologies. Pourtant leur chômage n'a rien à voir.</p>
            <p>Le cours part d'un nuage de points de l'OCDE (moyennes 2010-2019). Chaque point est un pays. En abscisse, son taux de chômage : l'Espagne est tout à droite, autour de 20 %. Le Japon, la Norvège et l'Allemagne sont à gauche, entre 3,5 et 5 %. La France est vers 9 %.</p>
            <p>En ordonnée, un taux de croissance, qui varie lui aussi beaucoup : un peu plus de 2 % par an en Suède, négatif en Espagne. Ces valeurs sont lues sur le graphique.</p>
            <p class="note">L'axe vertical de la diapositive est intitulé « taux de croissance du PIB réel », alors que la question du prof porte sur la « croissance des salaires ». Retiens la question : pourquoi ces pays diffèrent-ils en termes de chômage et de croissance des salaires ?</p>
            <p>Pour y répondre, l'unité avance en trois temps.</p>`,
          visuel: { type: 'schema', forme: 'etapes', titre: "Le plan de l'unité", items: [
            { nom: 'Mesurer', detail: 'Décrire comment on mesure le chômage et les salaires réels.' },
            { nom: 'Modéliser', detail: "Développer un modèle de l'offre avec une courbe de fixation des salaires (WS) et une courbe de fixation des prix (PS), induites par les décisions au sein des entreprises." },
            { nom: 'Expliquer', detail: "Expliquer la présence de chômage involontaire à l'équilibre." },
          ] } },
        { titre: 'Lire le nuage de points de départ',
          texte: r`<p><b>Ce qu'il mesure :</b> chaque point est un pays riche, avec deux moyennes sur 2010-2019 : en abscisse son taux de chômage, en ordonnée la croissance annuelle moyenne du <b>salaire réel</b>, en %. C'est ce que dit le manuel (CORE 2.0, figure 1.1). La diapositive intitule cet axe « taux de croissance du PIB réel » : c'est une erreur de titre, car la question posée sous le graphique porte bien sur la « croissance des salaires ». Au partiel, si on te demande ce que mesure l'axe vertical, réponds « la croissance du salaire réel » et précise que la diapositive écrit « PIB réel ».</p>
            <p><b>Les quadrants :</b> deux droites pointillées (vers 6,6 % de chômage et 0,8 % de croissance) partagent le graphique en quatre. Le cours ne dit pas d'où viennent ces deux valeurs : ce sont de simples repères, pas des moyennes à retenir. En haut à gauche, la meilleure combinaison : peu de chômage et des salaires réels qui progressent (Norvège, Allemagne). En bas à droite, la pire : chômage élevé et salaires réels en baisse (Espagne, vers 20,6 % de chômage et $-0{,}4\,\%$ par an).</p>
            <p><b>Ce qu'il révèle :</b> on trouve des pays dans toutes les combinaisons. La France (environ 9 % de chômage, 1,1 % de croissance) a un chômage élevé mais des salaires réels qui montent ; le Royaume-Uni (environ 6 % et $-0{,}1\,\%$) un chômage moyen mais des salaires réels en baisse.</p>
            <div class="piege"><b>Piège.</b> Ne confonds pas les axes : le chômage se lit à l'horizontale, la croissance à la verticale. Et un nuage de moyennes décrit, il n'explique pas : il pose la question, le modèle WS-PS y répond.</div>`,
          visuel: nuageOCDE() },
        { titre: 'Ranger la population dans des cases',
          texte: r`<p class="idee">Pour mesurer le chômage, on découpe la population en cases emboîtées. Chaque personne finit dans une seule case.</p>
            <p>Clique sur chaque case pour lire sa définition.</p>
            <p class="note">« Force de travail » et « population active » désignent la même chose. Les diapositives utilisent les deux.</p>
            <p class="note">La diapositive montre seulement les cases. Les définitions viennent du manuel.</p>`,
          visuel: { type: 'schema', forme: 'etapes', titre: 'De la population aux chômeurs', items: [
            { nom: 'Population', detail: 'Tous les habitants du pays.' },
            { nom: 'Population en âge de travailler', detail: "Une convention statistique qui, dans plusieurs pays, s'applique à toutes les personnes âgées de 15 à 64 ans. Le reste (enfants, personnes plus âgées) forme la population pas en âge de travailler." },
            { nom: 'Force de travail (population active)', detail: "Les personnes en âge de travailler qui ont ou aimeraient avoir un emploi rémunéré. Elles sont soit employées, soit au chômage." },
            { nom: 'Employés', detail: 'Les personnes qui ont un emploi rémunéré. Dans les statistiques, cela inclut les indépendants.' },
            { nom: 'Au chômage', detail: 'Les personnes sans emploi, disponibles pour travailler et qui cherchent activement un emploi.' },
            { nom: 'Pas dans la population active (inactifs)', detail: "Les personnes en âge de travailler qui ne sont ni employées, ni à la recherche active d'un travail rémunéré. Exemple : un parent qui reste à la maison pour élever ses enfants." },
          ] } },
        { titre: 'Chômeur ou inactif ?',
          texte: r`<p>Être sans emploi ne suffit pas pour être compté comme chômeur. Selon la définition standardisée de l'Organisation internationale du travail (OIT), reprise par le manuel, un chômeur remplit trois conditions :</p>
            <ol><li>il est <b>sans emploi</b> pendant une période de référence (habituellement quatre semaines) ;</li>
            <li>il est <b>disponible</b> pour travailler ;</li>
            <li>il <b>cherche activement</b> un emploi.</li></ol>
            <div class="piege"><b>Piège.</b> Une personne sans emploi qui ne cherche pas n'est pas au chômage : elle est inactive. Elle sort de la force de travail, donc aussi du calcul du taux de chômage.</div>`,
          visuel: { type: 'schema', forme: 'colonnes', items: [
            { nom: 'Employé', points: ['A un emploi rémunéré', 'Dans la force de travail'] },
            { nom: 'Au chômage', points: ['Sans emploi', 'Disponible pour travailler', 'Cherche activement', 'Dans la force de travail'] },
            { nom: 'Inactif', points: ['Sans emploi', 'Ne cherche pas activement', 'Hors de la force de travail'] },
          ] } },
        { titre: 'Trois taux, deux dénominateurs',
          texte: r`<p class="idee">Trois statistiques résument un marché du travail. Regarde bien ce qu'on met en bas de chaque fraction.</p>
            <div class="regle">$$\text{taux de participation} = \dfrac{\text{population active}}{\text{population en âge de travailler}}$$
            $$\text{taux de chômage} = \dfrac{\text{chômeurs}}{\text{population active}}$$
            $$\text{taux d'emploi} = \dfrac{\text{employés}}{\text{population en âge de travailler}}$$</div>
            <p>Population active = employés + chômeurs. Le taux de participation s'écrit donc aussi (employés + chômeurs) divisé par la population en âge de travailler.</p>
            <p>Le taux de chômage est le <b>seul</b> qui se calcule sur la population active. Les deux autres se calculent sur la population en âge de travailler.</p>` },
        { titre: 'Exemple chiffré',
          texte: r`<p>Un pays imaginaire, avec des nombres ronds : 50 millions de personnes en âge de travailler, dont 36 millions d'employés, 4 millions de chômeurs et 10 millions d'inactifs.</p>`,
          lignes: [
            [r`Population active : on additionne employés et chômeurs.`, r`36 + 4 = 40 \text{ millions}`],
            [r`Taux de participation : la population active rapportée à la population en âge de travailler.`, r`\dfrac{40}{50} = 0{,}8 = 80\,\%`],
            [r`Taux de chômage : les chômeurs rapportés à la population active (40, pas 50).`, r`\dfrac{4}{40} = 0{,}1 = 10\,\%`],
            [r`Taux d'emploi : les employés rapportés à la population en âge de travailler.`, r`\dfrac{36}{50} = 0{,}72 = 72\,\%`],
            [r`Vérifie le piège : 72 % + 10 % ne fait pas 100 %. Les deux taux n'ont pas le même dénominateur.`, ''],
          ] },
        { titre: 'Comparer des pays',
          texte: r`<p>Le cours compare quatre pays avec un graphique en barres (moyennes 2000-2019). Lecture approximative :</p>
            <ul><li><b>Norvège :</b> taux d'emploi le plus haut (près de 68 %), participation la plus haute (environ 70 %), chômage le plus bas (3 à 4 %).</li>
            <li><b>Espagne :</b> taux d'emploi le plus bas (environ 48 %), chômage de loin le plus haut (environ 15 %).</li>
            <li><b>Australie</b> et <b>Allemagne</b> sont entre les deux : emploi autour de 61 % et 55 %, chômage entre 5 et 7 %.</li></ul>
            <div class="regle">Deux pays qui ont le même taux de chômage peuvent avoir des taux d'emploi différents, si la participation est forte dans l'un et faible dans l'autre.</div>
            <p><b>Comment lire :</b> pour chaque pays, le point de participation est au-dessus du point d'emploi, et l'écart correspond aux chômeurs rapportés à la population en âge de travailler. Il est petit en Norvège (70 contre 67,5), grand en Espagne (57 contre 48).</p>
            <p class="note">Le graphique du prof est en barres ; ici chaque barre devient un point (plein : emploi ; cercles : participation en haut, chômage en bas). Valeurs relevées sur la diapositive.</p>`,
          visuel: marches(true) },
        { titre: 'Les chiffres du manuel : Norvège et Espagne',
          texte: r`<p>Le manuel donne les nombres de personnes derrière ces taux, pour la Norvège et l'Espagne sur 2000-2015. Refais les divisions.</p>`,
          visuel: { type: 'schema', forme: 'colonnes', items: [
            { nom: 'Norvège (2000-2015)', points: ['Population en âge de travailler : 3,5 millions', 'Population active : 2,5 millions (2,4 employés, 0,1 chômeur)', 'Taux de participation : 2,5 / 3,5 = 71 %', "Taux d'emploi : 2,4 / 3,5 = 69 %", 'Taux de chômage : 0,1 / 2,5 = 4 %'] },
            { nom: 'Espagne (2000-2015)', points: ['Population en âge de travailler : 37,6 millions', 'Population active : 21,6 millions (18,1 employés, 3,5 chômeurs)', 'Taux de participation : 58 % dans le manuel (avec ces nombres arrondis, 21,6 / 37,6 donne plutôt 57 %)', "Taux d'emploi : 18,1 / 37,6 = 48 %", 'Taux de chômage : 3,5 / 21,6 = 16 %'] },
          ] } },
        { titre: 'À toi',
          question: { enonce: r`Des chômeurs, découragés, cessent de chercher un emploi ; personne ne trouve ni ne perd de travail. Que deviennent le taux de chômage et le taux d'emploi ?`, choix: [r`le chômage baisse ; l'emploi ne change pas`, r`le chômage ne change pas, car ils sont toujours sans emploi ; l'emploi non plus`, r`le chômage baisse ; l'emploi baisse aussi`, r`le chômage monte ; l'emploi ne change pas`], bonne: 0,
            pourquoi: [r`Sans recherche active, ils deviennent inactifs : ils sortent des chômeurs et de la population active, donc le taux de chômage baisse. Les employés et la population en âge de travailler ne bougent pas : le taux d'emploi est inchangé.`,
              r`Sans emploi ne suffit pas : un chômeur doit chercher activement. Ceux qui arrêtent deviennent inactifs et sortent du calcul du taux de chômage.`,
              r`Le taux d'emploi rapporte les employés à la population en âge de travailler : aucun des deux ne change, puisque personne n'a perdu son emploi.`,
              r`Le nombre de chômeurs baisse plus, en proportion, que la population active : le taux de chômage baisse.`] } },
      ],
      formules: [
        { tex: r`\text{taux de chômage} = \dfrac{\text{chômeurs}}{\text{population active}}`, quand: 'La proportion de la population active qui est au chômage.', mots: 'chômage taux population active force de travail' },
        { tex: r`\text{taux d'emploi} = \dfrac{\text{employés}}{\text{population en âge de travailler}}`, quand: 'La proportion de la population en âge de travailler qui a un emploi.', mots: 'emploi taux population âge travailler' },
        { tex: r`\text{taux de participation} = \dfrac{\text{employés} + \text{chômeurs}}{\text{population en âge de travailler}}`, quand: 'La proportion de la population en âge de travailler qui est dans la population active.', mots: 'participation taux population active' },
        { titre: 'Chômeur (définition OIT)', quand: "Personne sans emploi pendant la période de référence, disponible pour travailler et activement en recherche d'emploi.", mots: 'chômeur chômage OIT définition' },
        { titre: 'Population active (force de travail)', quand: "Les personnes en âge de travailler qui ont ou aimeraient avoir un emploi rémunéré : employés + chômeurs.", mots: 'population active force de travail' },
        { titre: 'Population inactive', quand: "Personnes en âge de travailler qui ne sont ni employées, ni à la recherche active d'un travail rémunéré.", mots: 'inactif inactive population' },
      ],
      cartes: [
        { recto: r`Comment calcule-t-on le taux de chômage ?`, verso: r`Chômeurs divisés par la population active (employés + chômeurs).` },
        { recto: r`Comment calcule-t-on le taux d'emploi ?`, verso: r`Employés divisés par la population en âge de travailler.` },
        { recto: r`Comment calcule-t-on le taux de participation ?`, verso: r`Population active (employés + chômeurs) divisée par la population en âge de travailler.` },
        { recto: r`Quelles sont les trois conditions pour être chômeur (OIT) ?`, verso: r`Être sans emploi, être disponible pour travailler, chercher activement un emploi.` },
        { recto: r`Pourquoi taux d'emploi + taux de chômage ne fait pas 100 % ?`, verso: r`Ils n'ont pas le même dénominateur : population en âge de travailler pour l'un, population active pour l'autre.` },
        { recto: r`Quelle question ouvre l'unité ?`, verso: r`Pourquoi des pays à revenu élevé, sur les mêmes marchés mondiaux et avec les mêmes technologies, diffèrent en termes de chômage et de croissance des salaires.` },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'salreel', nom: 'Salaire nominal, IPC et salaire réel',
      etapes: [
        { titre: 'Un salaire qui monte peut acheter moins',
          texte: r`<p class="idee">Ton salaire passe de 2 000 à 2 100 euros. Si tous les prix ont monté davantage, tu peux acheter moins qu'avant.</p>
            <p>Il faut donc deux mots différents.</p>
            <div class="regle"><b>Salaire nominal :</b> le montant monétaire, dans une monnaie donnée, reçu en contrepartie pour du travail.</div>
            <div class="regle"><b>Salaire réel :</b> le salaire nominal ajusté pour tenir compte des changements de prix. Il mesure la quantité de biens et de services qu'un travailleur peut acheter avec son salaire.</div>`,
          visuel: { type: 'schema', forme: 'colonnes', items: [
            { nom: 'Salaire nominal', points: ['Un montant en euros', "Ce qui est écrit sur la fiche de paie", 'Ne dit rien sur les prix'] },
            { nom: 'Salaire réel', points: ['Une quantité de biens et services', "Ce que le salaire permet d'acheter", 'Baisse si les prix montent plus vite que le salaire nominal'] },
          ] } },
        { titre: "L'IPC : le prix d'un panier",
          texte: r`<p>Pour passer du nominal au réel, il faut une mesure des prix.</p>
            <div class="regle"><b>Indice des prix à la consommation (IPC) :</b> une mesure du prix d'un « panier » de biens et services habituellement achetés par les ménages, par exemple de la nourriture, de l'éducation, des services financiers.</div>
            <p>Un <b>indice</b> compare à une année de base, fixée à 100. Un IPC de 120 veut dire : le panier coûte 20 % de plus que l'année de base.</p>
            <p>On fait pareil pour les salaires. Un indice de salaire nominal de 130 veut dire : les salaires en monnaie ont augmenté de 30 % depuis l'année de base.</p>` },
        { titre: "La formule de l'indice de salaire réel",
          texte: r`<div class="regle">$$\text{Indice de salaire réel} = \dfrac{\text{Indice de salaire nominal}}{\text{Indice des prix à la consommation}} \times 100$$</div>
            <p>En mots : on divise ce que les salaires ont gagné par ce que les prix ont gagné. Le « fois 100 » remet le résultat sous forme d'indice.</p>
            <ul><li><b>Au-dessus de 100 :</b> les salaires ont monté plus vite que les prix. Le salaire achète plus.</li>
            <li><b>Égal à 100 :</b> salaires et prix ont monté au même rythme.</li>
            <li><b>Sous 100 :</b> les prix ont monté plus vite. Le salaire achète moins.</li></ul>
            <p class="note">Règle le salaire nominal avec le curseur, puis fais glisser le point pour changer l'IPC.</p>`,
          visuel: { type: 'courbe', x: [90, 160], y: [60, 170], axes: ['IPC', 'Indice de salaire réel'],
            courbes: [{ f: (ipc, p) => p.n / ipc * 100, nom: 'indice de salaire réel', nomEn: .98 }, { f: () => 100, pointille: true }],
            params: [{ id: 'n', nom: 'indice de salaire nominal', min: 100, max: 150, pas: 5, val: 120 }],
            point: { x: 110, min: 100, pas: 1 },
            lecture: ({ x, y, p }) => r`$\dfrac{${fr(p.n)}}{${fr(x, 0)}} \times 100 \approx ${fr(y, 1)}$<small>${y > 100.05 ? "Les salaires ont monté plus vite que les prix : le salaire achète plus que l'année de base." : y < 99.95 ? "Les prix ont monté plus vite que les salaires : le salaire achète moins que l'année de base." : "Salaires et prix ont évolué au même rythme : le salaire achète autant que l'année de base."}</small>` } },
        { titre: 'Exemple pas à pas',
          lignes: [
            [r`Les salaires nominaux ont pris 32 %, les prix 20 %. On pose la division.`, r`\dfrac{132}{120} \times 100`],
            [r`132 divisé par 120 fait 1,1 : 120 plus un dixième de 120 (soit 12) donne 132.`, r`\dfrac{132}{120} = 1{,}1`],
            [r`On multiplie par 100 pour retrouver un indice.`, r`1{,}1 \times 100 = 110`],
            [r`Lecture : le salaire achète 10 % de biens en plus que l'année de base. Ce n'est pas $32 - 20 = 12$ : on divise, on ne soustrait pas.`, ''],
            [r`Autre cas : salaires + 20 %, prix + 25 %.`, r`\dfrac{120}{125} \times 100 = 96`],
            [r`L'indice est sous 100 : malgré la hausse du salaire nominal, le salaire réel a baissé de 4 %.`, ''],
          ] },
        { titre: 'Le cas des États-Unis, 2010-2022',
          texte: r`<p><b>Ce qu'il mesure :</b> trois indices pour les États-Unis, base 100 en 2010 : le salaire nominal, l'IPC et le salaire réel (le premier divisé par le deuxième, fois 100). La ligne pointillée marque 100, le niveau de 2010.</p>
            <p><b>Lecture :</b> de 2010 à 2014, l'IPC monte plus vite que le salaire nominal : le salaire réel passe sous 100, vers 97,5. Vers 2015, les deux courbes se croisent et le salaire réel repasse au-dessus de 100 ; il culmine en 2020 vers 111. <b>La rupture :</b> de 2020 à 2022, l'IPC grimpe d'environ 119 à 134 (+13 %), le salaire nominal d'environ 132 à 142 seulement (+7,5 %) : le salaire réel recule vers 106.</p>
            <p>Vérifie 2022 avec la formule : $\dfrac{142}{134} \times 100 \approx 106$.</p>
            <div class="piege"><b>Piège.</b> De 2020 à 2022, le salaire nominal augmente et le salaire réel baisse. Ce n'est pas contradictoire : les prix ont augmenté plus vite que les salaires.</div>
            <p class="note">Fais glisser le point le long de la courbe du salaire réel. Valeurs relevées sur la diapositive.</p>`,
          visuel: indicesUS({ point: { x: 2020, min: 2010, max: 2022, pas: 1 },
            lecture: ({ x }) => `${an(x)} : salaire nominal ${nb(US.nominal(x), 1)}, IPC ${nb(US.ipc(x), 1)}, salaire réel ${nb(US.reel(x), 1)}.` + pied('Figure 1.9, base 100 en 2010', SRC_US) }) },
        { titre: 'Trois périodes à retenir',
          texte: r`<p>Le même graphique, résumé en trois périodes. Clique sur chacune.</p>`,
          visuel: { type: 'schema', forme: 'etapes', titre: 'Trois périodes', items: [
            { nom: '2010 à 2014', detail: "L'IPC monte plus vite que l'indice de salaire nominal. L'indice de salaire réel passe sous 100, vers 97 ou 98 : le salaire achète un peu moins qu'en 2010." },
            { nom: '2015 à 2020', detail: "L'indice de salaire nominal dépasse l'IPC et l'écart se creuse. L'indice de salaire réel repasse au-dessus de 100 et atteint son maximum en 2020, vers 111." },
            { nom: '2021 à 2022', detail: "Le salaire nominal continue de monter (environ 142 en 2022), mais l'IPC accélère (environ 134). L'indice de salaire réel recule vers 106." },
          ] } },
        { titre: 'Dans le modèle : w = W / P',
          texte: r`<p>Le modèle de la suite n'utilise pas des indices mais des niveaux.</p>
            <div class="regle">$$w = \dfrac{W}{P}$$</div>
            <p>$W$ (majuscule) est le salaire nominal, en euros. $P$ est le prix d'une unité de produit. $w$ (minuscule) est le salaire réel : le nombre d'unités de produit que le salaire permet d'acheter.</p>
            <p>Exemple : $W = 20$ euros et $P = 4$ euros. Alors $w = 5$ : le salaire achète 5 unités.</p>
            <p>Il y a donc deux façons de faire baisser le salaire réel : baisser $W$, ou monter $P$.</p>` },
        { titre: 'À toi',
          question: { enonce: r`Depuis l'année de base, le salaire nominal a augmenté, mais moins vite que les prix. L'indice de salaire réel est :`, choix: [r`sous 100`, r`au-dessus de 100, puisque le salaire nominal a augmenté`, r`égal à 100 : les deux hausses se compensent`], bonne: 0,
            pourquoi: [r`Indice de salaire réel = indice nominal / IPC × 100. L'IPC a plus augmenté que l'indice nominal : le rapport est inférieur à 1, l'indice sous 100. Le salaire achète moins qu'à l'année de base.`,
              r`Une hausse du salaire nominal ne suffit pas : il faut la comparer à la hausse des prix.`,
              r`L'indice vaut 100 seulement si salaires et prix ont augmenté exactement au même rythme.`] } },
      ],
      formules: [
        { tex: r`\text{Indice de salaire réel} = \dfrac{\text{Indice de salaire nominal}}{\text{IPC}} \times 100`, quand: "Passer du salaire nominal au salaire réel avec des indices. Au-dessus de 100 : le salaire achète plus que l'année de base.", mots: 'salaire réel indice IPC nominal' },
        { tex: r`w = \dfrac{W}{P}`, quand: 'Le salaire réel dans le modèle : salaire nominal divisé par le prix.', mots: 'salaire réel nominal prix W P' },
        { titre: 'Salaire nominal', quand: 'Le montant monétaire, dans une monnaie donnée, reçu en contrepartie pour du travail.', mots: 'salaire nominal définition' },
        { titre: 'Indice des prix à la consommation (IPC)', quand: "Une mesure du prix d'un « panier » de biens et services habituellement achetés par les ménages.", mots: 'IPC indice prix consommation panier' },
        { titre: 'Salaire réel', quand: "Le salaire nominal ajusté des changements de prix : la quantité de biens et de services qu'un travailleur peut acheter avec son salaire.", mots: 'salaire réel définition' },
      ],
      cartes: [
        { recto: r`Qu'est-ce que le salaire nominal ?`, verso: r`Le montant monétaire, dans une monnaie donnée, reçu en contrepartie pour du travail.` },
        { recto: r`Que mesure l'IPC ?`, verso: r`Le prix d'un « panier » de biens et services habituellement achetés par les ménages.` },
        { recto: r`Formule de l'indice de salaire réel ?`, verso: r`Indice de salaire nominal divisé par l'IPC, fois 100.` },
        { recto: r`Indice de salaire réel sous 100 : que s'est-il passé ?`, verso: r`Les prix ont augmenté plus vite que les salaires nominaux depuis l'année de base.` },
        { recto: r`Dans le modèle, que vaut le salaire réel $w$ ?`, verso: r`$w = \dfrac{W}{P}$ : le salaire nominal divisé par le prix.` },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'modele', nom: "Le modèle de l'offre",
      etapes: [
        { titre: 'Deux acteurs, deux arènes',
          texte: r`<p class="idee">Le côté offre de l'économie, c'est la production : qui travaille, pour quel salaire, et à quel prix on vend.</p>
            <p>Les acteurs dont les choix influent sur l'offre :</p>
            <ul><li>les <b>propriétaires des entreprises</b>, qui emploient des travailleurs et vendent leur production ;</li>
            <li>les <b>ménages</b>, qui achètent ces produits et qui sont soit employés, soit sans emploi.</li></ul>
            <p>Ils interagissent dans deux arènes : le <b>marché du travail</b> et le <b>marché des produits</b>. Clique sur les quatre cases.</p>`,
          visuel: { type: 'schema', forme: 'matrice', axes: ['marché du travail à gauche, marché des produits à droite', 'entreprises en haut, ménages en bas'], items: [
            { nom: 'Employeurs', detail: 'Sur le marché du travail, les firmes sont les employeurs.' },
            { nom: 'Vendeurs', detail: 'Sur le marché des produits, les entreprises sont les vendeurs de biens et services.' },
            { nom: 'Travailleurs', detail: 'Sur le marché du travail, les ménages sont les travailleurs, avec ou sans emploi.' },
            { nom: 'Clients', detail: 'Sur le marché des produits, les ménages sont les clients.' },
          ] } },
        { titre: 'Les simplifications et les lettres',
          texte: r`<p>Un modèle simplifie pour faire ressortir un mécanisme. Celui-ci :</p>
            <ul><li>laisse de côté les travailleurs autonomes et les personnes en dehors de la force de travail ;</li>
            <li>fait abstraction des différents types d'emploi et de produit ;</li>
            <li>suppose que les travailleurs obtiennent tous le même salaire.</li></ul>
            <div class="regle">$Y$ : quantité totale produite. $P$ : prix d'une unité d'output. $N$ : emploi total. $W$ : salaire nominal.
            $$\lambda = \dfrac{Y}{N} \qquad w = \dfrac{W}{P}$$</div>
            <p>$\lambda$ (lambda) est la quantité produite par travailleur : le <b>produit moyen du travail</b>. C'est une mesure de la productivité appelée <b>productivité du travail</b>.</p>
            <p>Le modèle la suppose <b>constante</b> : un travailleur de plus produit autant que les autres.</p>` },
        { titre: 'Exemple chiffré',
          lignes: [
            [r`Une économie produit 1 000 unités avec 100 travailleurs. Productivité du travail :`, r`\lambda = \dfrac{Y}{N} = \dfrac{1\,000}{100} = 10`],
            [r`Chaque travailleur reçoit 24 euros et une unité se vend 4 euros. Salaire réel :`, r`w = \dfrac{W}{P} = \dfrac{24}{4} = 6`],
            [r`Chaque travailleur produit 10 unités et en reçoit 6 en salaire réel. Le reste va aux propriétaires : c'est le profit réel par travailleur.`, r`\lambda - w = 10 - 6 = 4`],
            [r`Vérification en euros : 10 unités vendues 4 euros rapportent 40 euros. Salaire 24 euros, profit 16 euros, soit 4 unités à 4 euros.`, r`40 - 24 = 16 = 4 \times 4`],
          ] },
        { titre: "Le schéma : l'axe horizontal",
          texte: r`<p>Tous les graphiques du chapitre ont le même cadre. En horizontal : l'emploi $N$. En vertical : la productivité par travailleur et le salaire réel.</p>
            <p>L'axe horizontal se lit de gauche à droite.</p>
            <div class="regle">Sur ces graphiques, aller vers la <b>droite</b> veut dire : plus d'emploi, donc <b>moins de chômage</b>.</div>`,
          visuel: { type: 'schema', forme: 'etapes', titre: 'De gauche à droite', items: [
            { nom: 'Employés', detail: "De l'origine jusqu'au niveau d'emploi N." },
            { nom: 'Chômeurs', detail: "Entre le niveau d'emploi N et la droite verticale « Force de travail ». Plus N se rapproche de cette droite, plus le chômage est faible." },
            { nom: 'Inactifs', detail: "Entre la droite « Force de travail » et la droite « Population en âge de travailler ». Le modèle ne s'en occupe pas : les graphiques suivants s'arrêtent à la force de travail." },
          ] } },
        { titre: "Le schéma : l'axe vertical",
          texte: r`<p>On trace deux droites horizontales : l'output par travailleur $\lambda$ et le salaire réel $w$.</p>
            <div class="regle">$$\text{profit réel par travailleur} = \lambda - w$$</div>
            <p>Ce que produit un travailleur se partage en deux : le salaire réel (de 0 à $w$) et le profit réel (de $w$ à $\lambda$).</p>
            <p class="note">Bouge les curseurs : si le salaire réel monte sans que la productivité change, le profit par travailleur se réduit.</p>`,
          visuel: { type: 'courbe', x: X, y: [0, 18], axes: AXES, titre: 'Le partage de la production par travailleur',
            courbes: [{ f: plat(p => p.w), nom: 'w (salaire réel)', nomEn: .5 }, { f: plat(p => p.l), nom: 'λ (output par travailleur)', nomEn: .5, pointille: true }, forceTravail([0, 18])],
            params: [{ id: 'l', nom: r`productivité $\lambda$`, min: 10, max: 16, pas: 1, val: 10 }, { id: 'w', nom: r`salaire réel $w$`, min: 2, max: 10, pas: 1, val: 6 }],
            lecture: ({ p }) => r`$\lambda - w = ${fr(p.l)} - ${fr(p.w)} = ${fr(p.l - p.w)}$<small>Sur ${nb(p.l)} unités produites par travailleur, ${nb(p.w)} vont au salaire réel et ${nb(p.l - p.w)} au profit réel.</small>` } },
        { titre: "Dans l'entreprise : deux services décident",
          texte: r`<p>Le modèle considère que deux acteurs distincts prennent les décisions dans chaque entreprise.</p>
            <p>Le salaire réel $w = W/P$ dépend donc des deux : les RH choisissent le haut de la fraction, le marketing le bas.</p>`,
          visuel: { type: 'schema', forme: 'colonnes', items: [
            { nom: 'Ressources humaines (RH)', points: ['Décisions relatives au marché du travail', 'Fixent le salaire nominal $W$', 'But : des salaires qui assurent que les employés seront recrutés et travailleront productivement', 'Donne la courbe de fixation des salaires (WS)'] },
            { nom: 'Marketing', points: ['Décisions relatives au marché des produits', "Fixe le prix $P$ de la production de l'entreprise", 'But : maximiser les profits', 'Donne la courbe de fixation des prix (PS)'] },
          ] } },
        { titre: 'À toi',
          question: { enonce: r`Dans le modèle, les RH augmentent le salaire nominal $W$ ; le prix $P$ et la productivité $\lambda$ ne changent pas. Que devient le partage de la production d'un travailleur ?`, choix: [r`le salaire réel augmente et le profit réel par travailleur baisse d'autant`, r`le salaire réel et le profit réel par travailleur augmentent ensemble`, r`rien ne change, puisque la productivité $\lambda$ reste la même`], bonne: 0,
            pourquoi: [r`$w = W/P$ monte. La production par travailleur $\lambda$ ne change pas : ce que gagne le salaire réel, le profit réel $\lambda - w$ le perd.`,
              r`$\lambda$ est fixe : le salaire réel ne peut gagner que ce que perd le profit.`,
              r`La taille du « gâteau » $\lambda$ ne change pas, mais son partage, si : $w$ monte, $\lambda - w$ baisse.`] } },
      ],
      formules: [
        { tex: r`\lambda = \dfrac{Y}{N}`, quand: 'Productivité du travail : quantité produite par travailleur (produit moyen du travail), supposée constante.', mots: 'lambda productivité travail output produit moyen' },
        { tex: r`w = \dfrac{W}{P}`, quand: 'Salaire réel : salaire nominal divisé par le prix.', mots: 'salaire réel W P' },
        { tex: r`\text{profit réel par travailleur} = \lambda - w`, quand: 'Ce qui reste de la production par travailleur une fois le salaire réel payé.', mots: 'profit réel travailleur partage' },
        { titre: 'Les deux arènes', quand: 'Le marché du travail (firmes employeurs, ménages travailleurs) et le marché des produits (entreprises vendeurs, ménages clients).', mots: 'arènes marché travail produits acteurs' },
        { titre: 'RH et marketing', quand: 'Les RH fixent des salaires qui permettent de recruter et de faire travailler productivement. Le marketing fixe le prix qui maximise les profits.', mots: 'RH ressources humaines marketing décisions entreprise' },
      ],
      cartes: [
        { recto: r`Quelles sont les deux arènes du modèle de l'offre ?`, verso: r`Le marché du travail et le marché des produits.` },
        { recto: r`Que représente $\lambda$ ?`, verso: r`La productivité du travail : $Y/N$, la quantité produite par travailleur, supposée constante.` },
        { recto: r`Que décident les RH ? Et le marketing ?`, verso: r`Les RH : des salaires qui permettent de recruter et de faire travailler productivement. Le marketing : le prix qui maximise les profits.` },
        { recto: r`Que vaut le profit réel par travailleur ?`, verso: r`$\lambda - w$ : la production par travailleur moins le salaire réel.` },
        { recto: r`Sur le graphique, où lit-on les chômeurs ?`, verso: r`Sur l'axe horizontal, entre le niveau d'emploi $N$ et la droite « Force de travail ».` },
        { recto: r`Qui le modèle laisse-t-il de côté ?`, verso: r`Les travailleurs autonomes et les personnes en dehors de la force de travail. Il ignore aussi les différents types d'emploi et de produit.` },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'ws', nom: 'La courbe de fixation des salaires (WS)',
      etapes: [
        { titre: 'Le problème des RH',
          texte: r`<p class="idee">Les RH cherchent le salaire le plus bas qui permet à la fois de <b>recruter</b> et de <b>faire travailler</b>.</p>
            <p>Le cadre, pour simplifier :</p>
            <ul><li>on laisse de côté les changements de poste : l'entreprise embauche parmi les chômeurs ;</li>
            <li>elle fait au candidat une offre « à prendre ou à laisser » ;</li>
            <li>tous les employés ont le même salaire.</li></ul>
            <p>Deux obstacles : le candidat peut refuser l'offre, et une fois embauché il peut ne pas faire d'effort.</p>`,
          visuel: { type: 'schema', forme: 'etapes', titre: 'Deux obstacles, un salaire', items: [
            { nom: 'Recruter', detail: "Le salaire doit atteindre le salaire de réservation du candidat, sinon il refuse l'offre." },
            { nom: 'Motiver', detail: "Le salaire doit dépasser le salaire de réservation. Sinon l'employé n'a rien à perdre s'il est licencié, et rien ne le pousse à l'effort." },
            { nom: 'Le salaire de non-esquive', detail: "Le salaire qui passe les deux obstacles. C'est celui que les RH fixent." },
          ] } },
        { titre: 'Le salaire de réservation',
          texte: r`<p>Le candidat compare l'offre à sa meilleure alternative : rester sans emploi et trouver un autre poste.</p>
            <div class="regle"><b>Salaire de réservation</b> (ou salaire de réserve) : la valeur de la meilleure alternative du candidat. En dessous, il refuse l'offre.</div>
            <p>Le manuel précise ce qui compte dans cette alternative : ce que la personne pourrait obtenir comme salaire dans un autre emploi, ou via les allocations chômage ou tout autre type d'aide.</p>
            <p>Sur le graphique du cours, la droite du salaire de réserve <b>monte</b> avec l'emploi dans l'entreprise : c'est le « salaire requis pour employer $N$ travailleurs ». Pour passer du point A (peu d'employés, $N_{low}$ sur la diapositive) au point C (beaucoup d'employés, $N_{high}$), l'entreprise doit offrir davantage.</p>`,
          visuel: { type: 'courbe', x: [0, 100], y: [0, 8], axes: AXES_FIRME,
            courbes: [{ f: resFirme, nom: 'Salaire de réserve', nomEn: .98 }],
            point: { x: 50, pas: 5 },
            reperes: [{ x: 25, y: 3, nom: 'A' }, { x: 75, y: 5, nom: 'C' }],
            lecture: ({ x, y }) => r`Pour employer ${nb(x, 0)} travailleurs : salaire de réserve $= ${fr(y)}$<small>En dessous de ce salaire, l'entreprise ne trouve pas ${nb(x, 0)} candidats qui acceptent son offre. Valeurs d'illustration.</small>` } },
        { titre: 'Accepter ne suffit pas : le salaire de non-esquive',
          texte: r`<p class="idee">Payé exactement son salaire de réservation, l'employé ne perd rien s'il est licencié. Il n'a aucune raison de faire des efforts.</p>
            <div class="regle">Afin d'inciter une nouvelle recrue à l'effort, le département RH propose un salaire <b>au-dessus</b> du salaire de réservation : le <b>salaire de non-esquive</b> (no-shirking wage).</div>
            <p>Le graphique du cours empile trois étages :</p>
            <ul><li>le <b>salaire de réserve</b> ;</li>
            <li>plus le <b>coût de l'effort</b> : travailler demande un effort, il faut le compenser ;</li>
            <li>plus une <b>rente</b> : l'avantage net d'avoir cet emploi plutôt que d'être au chômage. C'est ce que l'employé perd s'il est licencié.</li></ul>
            <p>« Esquiver », c'est ne fournir aucun effort. La rente rend l'esquive risquée : se faire renvoyer coûte quelque chose.</p>`,
          visuel: { type: 'courbe', x: [0, 100], y: [0, 11], axes: AXES_FIRME,
            courbes: [{ f: (N, p) => resFirme(N) + p.e + p.r, nom: 'Salaire de non-esquive', nomEn: .98 },
              { f: resFirme, nom: 'Salaire de réserve', nomEn: .98, nomDessous: true },
              { f: (N, p) => resFirme(N) + p.e, pointille: true }],
            params: [{ id: 'e', nom: "coût de l'effort", min: .5, max: 2, pas: .5, val: 1 }, { id: 'r', nom: 'rente', min: 0, max: 2, pas: .5, val: 1 }],
            point: { x: 50, pas: 5 },
            lecture: ({ x, y, p }) => r`$${fr(resFirme(x))} + ${fr(p.e)} + ${fr(p.r)} = ${fr(y)}$<small>Salaire de réserve + coût de l'effort + rente = salaire de non-esquive pour ${nb(x, 0)} travailleurs.${p.r === 0 ? " Sans rente, perdre son emploi ne coûte rien : rien ne pousse à l'effort." : ''}</small>` } },
        { titre: "De l'entreprise à l'économie : la courbe WS",
          texte: r`<p>On passe de l'emploi dans une entreprise à l'emploi total $N$ de l'économie.</p>
            <div class="regle"><b>Courbe de fixation des salaires (WS, wage-setting) :</b> elle indique le salaire réel nécessaire, à chaque niveau d'emploi total, pour inciter les travailleurs à travailler dur et bien.</div>
            <p>Elle est <b>croissante</b>. Fais glisser le point vers la droite : l'emploi monte, le chômage baisse, et le salaire réel à payer augmente, de plus en plus vite.</p>
            <div class="piege"><b>Piège.</b> WS n'est pas une courbe d'offre de travail. Elle ne dit pas combien de personnes veulent travailler : elle dit quel salaire les entreprises doivent payer. En dessous de WS, le salaire est insuffisant et les employés esquivent.</div>
            <p class="note">Graphique d'illustration : la force de travail compte 100 personnes, donc $N = 90$ veut dire 10 % de chômage. Les valeurs du salaire sont choisies pour l'exemple ; seule la forme de la courbe vient du cours.</p>`,
          visuel: { type: 'courbe', x: X, y: [0, 16], axes: AXES,
            courbes: [{ f: N => ws(N), nom: 'WS', nomEn: .44 }, forceTravail([0, 16])],
            point: { x: 80, min: 5, max: 96, pas: 1 },
            lecture: ({ x, y }) => r`Emploi $N = ${fr(x, 0)}$, soit ${nb(FT - x, 0)} % de chômage : il faut payer $w \approx ${fr(y)}$` } },
        { titre: 'Pourquoi WS monte',
          texte: r`<p>Le raisonnement, maillon par maillon :</p>`,
          lignes: [
            [r`L'emploi total est élevé : il y a peu de chômeurs.`, ''],
            [r`Un travailleur licencié retrouve vite un poste. Sa meilleure alternative vaut cher : son salaire de réservation est élevé.`, ''],
            [r`Perdre son emploi fait moins peur. Pour que l'employé ait encore quelque chose à perdre, les RH doivent payer plus.`, ''],
            [r`À l'inverse, quand le chômage est élevé, retrouver un poste prend du temps. Le salaire de réservation est bas et un salaire modeste suffit à motiver.`, ''],
            [r`Tout près de la force de travail, il n'y a presque plus de chômage : il faudrait un salaire énorme. La courbe devient presque verticale.`, ''],
          ] },
        { titre: 'Ce qui déplace WS',
          texte: r`<p class="note">Complément du manuel : les diapositives tracent WS mais ne la déplacent pas.</p>
            <p>Se déplacer <b>le long</b> de WS, c'est changer l'emploi. <b>Déplacer</b> WS, c'est changer le salaire nécessaire pour un même niveau d'emploi.</p>
            <ul><li><b>Allocations chômage plus élevées :</b> le salaire de réservation monte. WS se déplace vers le <b>haut</b>.</li>
            <li><b>Allocations plus basses</b>, meilleure détection du manque d'effort, ou travail moins pénible : il faut moins payer pour motiver. WS se déplace vers le <b>bas</b>.</li></ul>
            <p>Bouge le curseur et compare à la position de départ, en pointillé.</p>`,
          visuel: { type: 'courbe', x: X, y: [0, 16], axes: AXES,
            courbes: [{ f: (N, p) => ws(N, p.a), nom: 'WS', nomEn: .44 }, { f: N => ws(N), pointille: true }, forceTravail([0, 16])],
            params: [{ id: 'a', nom: 'salaire de réservation (allocations chômage)', min: .5, max: 3.5, pas: .5, val: 2.5 }],
            point: { x: 90, min: 5, max: 95, pas: 1 },
            lecture: ({ x, y, p }) => r`À $N = ${fr(x, 0)}$, il faut payer $w \approx ${fr(y)}$<small>${p.a > 1.5 ? 'WS est au-dessus de sa position de départ : à emploi égal, il faut payer plus.' : p.a < 1.5 ? 'WS est en dessous de sa position de départ : à emploi égal, on peut payer moins.' : 'WS est à sa position de départ.'}</small>` } },
        { titre: 'À toi',
          question: { enonce: r`L'emploi total se rapproche de la force de travail : il ne reste presque plus de chômeurs. D'après la courbe WS, que devient le salaire réel nécessaire pour motiver les travailleurs ?`, choix: [r`il augmente fortement : quand le chômage est faible, perdre son emploi coûte peu`, r`il ne change pas : la courbe WS n'a pas bougé, donc le salaire non plus`, r`il baisse : avec plus de monde au travail, chacun a moins de raisons d'esquiver`], bonne: 0,
            pourquoi: [r`On se déplace le long de WS vers la droite : près de la force de travail, la courbe devient presque verticale.`,
              r`La courbe ne bouge pas, mais on se déplace <b>le long</b> d'elle : à un emploi plus élevé correspond un salaire réel plus élevé.`,
              r`C'est l'inverse : moins de chômage rend la perte d'emploi moins coûteuse, donc l'esquive moins risquée.`] } },
      ],
      formules: [
        { titre: 'Salaire de réservation (salaire de réserve)', quand: "La valeur de la meilleure alternative du candidat : rester sans emploi et trouver un autre poste. En dessous, il refuse l'offre.", mots: 'salaire réservation réserve alternative' },
        { titre: 'Salaire de non-esquive (no-shirking wage)', quand: "Le salaire, au-dessus du salaire de réservation, que les RH proposent pour inciter à l'effort : salaire de réserve + coût de l'effort + rente.", mots: 'non-esquive no-shirking effort rente' },
        { titre: "Rente d'emploi", quand: "L'avantage net d'avoir son emploi plutôt que sa meilleure alternative (être au chômage). Aussi appelée coût de la perte d'emploi.", mots: 'rente emploi coût perte' },
        { titre: 'Courbe WS (fixation des salaires)', quand: "Le salaire réel nécessaire, à chaque niveau d'emploi total, pour inciter les travailleurs à travailler dur et bien. Croissante, presque verticale près de la force de travail.", mots: 'WS wage-setting courbe salaires fixation' },
        { titre: 'Déplacements de WS (manuel)', quand: "Vers le haut si les allocations chômage augmentent. Vers le bas si elles baissent, si l'effort est mieux surveillé ou si le travail est moins pénible.", mots: 'WS déplacement allocations chômage' },
      ],
      cartes: [
        { recto: r`Qu'est-ce que le salaire de réservation ?`, verso: r`La valeur de la meilleure alternative du candidat : rester sans emploi et trouver un autre poste.` },
        { recto: r`Pourquoi les RH paient-elles plus que le salaire de réservation ?`, verso: r`Pour inciter à l'effort : l'employé doit avoir quelque chose à perdre (une rente) s'il est licencié.` },
        { recto: r`De quoi se compose le salaire de non-esquive ?`, verso: r`Salaire de réserve + coût de l'effort + rente.` },
        { recto: r`Que donne la courbe WS ?`, verso: r`Le salaire réel nécessaire, à chaque niveau d'emploi total, pour recruter et motiver les travailleurs.` },
        { recto: r`Pourquoi WS est-elle croissante ?`, verso: r`Plus l'emploi est élevé, moins il y a de chômage, plus il est facile de retrouver un poste : le salaire de réservation monte et il faut payer plus pour motiver.` },
        { recto: r`Que se passe-t-il en dessous de WS ?`, verso: r`Le salaire réel est insuffisant pour motiver : les employés esquivent l'effort.` },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'ps', nom: 'La courbe de fixation des prix (PS)',
      etapes: [
        { titre: 'Le problème du marketing',
          texte: r`<p class="idee">Les RH ont fixé le salaire nominal $W$. Le marketing choisit maintenant le prix $P$ qui maximise les profits.</p>
            <p>Une entreprise individuelle :</p>
            <ul><li><b>emploie plusieurs travailleurs, en leur payant un salaire nominal $W$</b> : le département RH détermine le salaire à fixer, qui dépend du nombre d'employés souhaité ;</li>
            <li><b>vend son produit à un prix $P$</b> : ce prix est choisi par l'entreprise afin de maximiser ses profits.</li></ul>
            <p>Le dilemme : un prix plus haut rapporte plus par unité vendue, mais fait vendre moins d'unités. Tout dépend de la réaction des clients.</p>`,
          visuel: { type: 'schema', forme: 'etapes', titre: 'Du salaire nominal au salaire réel', items: [
            { nom: 'Les RH fixent W', detail: 'Le salaire nominal, en monnaie.' },
            { nom: 'Le coût de production en découle', detail: 'Dans le modèle, le coût est le coût salarial. Produire une unité coûte en moyenne W / λ.' },
            { nom: 'Le marketing ajoute un markup', detail: "Il fixe le prix au-dessus du coût. L'écart dépend de la sensibilité des clients au prix." },
            { nom: 'Les prix de toute l\'économie en découlent', detail: 'Toutes les entreprises font de même : cela donne le prix P.' },
            { nom: 'Le salaire réel W / P est déterminé', detail: "C'est la hauteur de la courbe PS." },
          ] } },
        { titre: 'Élasticité, marge et markup',
          texte: r`<div class="regle"><b>Élasticité de la demande :</b> la baisse de la quantité demandée, en pourcentage, en réponse à une augmentation du prix, en pourcentage.</div>
            <p>Exemple : le prix monte de 1 % et les ventes baissent de 4 %. L'élasticité prix de la demande (PED) vaut 4.</p>
            <div class="regle"><b>Marge de profit :</b> la différence entre le prix et le coût marginal, $P - MC$.<br><b>Markup :</b> la marge en proportion du prix. $$\text{markup} = \dfrac{P - MC}{P}$$</div>
            <p>Le coût marginal $MC$ est le coût d'une unité produite en plus.</p>
            <p>Exemple : $P = 10$ euros et $MC = 8$ euros. La marge est de 2 euros. Le markup est de $2/10 = 20\,\%$ du prix.</p>` },
        { titre: 'Le markup optimal : 1 / PED',
          texte: r`<div class="regle">Quand la firme fixe son prix optimal, le markup est inversement proportionnel à l'élasticité prix de la demande : $$\dfrac{P - MC}{P} = \dfrac{1}{\text{PED}}$$</div>
            <p>Clients très sensibles au prix (PED élevée) : petit markup. Clients peu sensibles (PED faible) : gros markup.</p>
            <p>Le manuel relie cela à la concurrence : plus elle est intense, plus la demande adressée à chaque entreprise est élastique, et plus le markup est faible.</p>
            <p class="note">Le prof précise que tout ceci sera traité plus en détail dans le cours de microéconomie de troisième année. Retiens la formule et le sens de la relation.</p>`,
          visuel: { type: 'courbe', x: [0, 10], y: [0, 100], axes: ['PED', 'markup (% du prix)'],
            courbes: [{ f: e => (e >= 1 ? 100 / e : NaN), nom: 'markup = 1 / PED', nomEn: .98 }],
            point: { x: 4, min: 1, max: 10, pas: .5 },
            lecture: ({ x, y }) => r`$\text{PED} = ${fr(x)}$ : $\text{markup} = \dfrac{1}{${fr(x)}} \approx ${fr(y, 1)}\,\%$<small>${x >= 5 ? 'Clients très sensibles au prix : petit markup.' : x <= 2 ? 'Clients peu sensibles au prix : gros markup.' : 'Fais glisser le point : plus la PED est grande, plus le markup est petit.'}</small>` } },
        { titre: 'Du coût au prix',
          texte: r`<p>Les formules de la diapositive, avec un exemple : $W = 30$ euros et $\lambda = 10$ unités par travailleur.</p>
            <p class="note">La diapositive donne ces formules sans définir $\mu$, $\eta$ ni $\sigma$. $\mu$ est le markup : $P = \dfrac{1}{1-\mu}MC$ revient à $\dfrac{P - MC}{P} = \mu$. $\sigma$ se lit sur le graphique suivant. Pour $\eta$, ce qui suit est une <b>interprétation</b> : le salaire à fixer dépend du nombre d'employés souhaité, et tous les employés ont le même salaire. Produire plus oblige donc à payer plus cher tout le monde : l'unité de plus coûte davantage que la moyenne.</p>`,
          lignes: [
            [r`Coût moyen ($AC$) : le coût salarial total divisé par les unités produites. Chaque unité contient un dixième de salaire.`, r`AC = \dfrac{WN}{Y} = \dfrac{W}{\lambda} = \dfrac{30}{10} = 3`],
            [r`Coût marginal ($MC$) : c'est le coût moyen majoré d'une proportion $\eta$ (êta). Prenons $\eta = 0{,}2$.`, r`MC = (1+\eta)\,\dfrac{W}{\lambda} = 1{,}2 \times 3 = 3{,}6`],
            [r`Prix : le marketing applique le markup $\mu$ (mu). Prenons $\mu = 0{,}25$, soit une PED de 4. Diviser par $1 - \mu$ place le prix au-dessus du coût.`, r`P = \dfrac{1}{1-\mu}\,MC = \dfrac{3{,}6}{0{,}75} = 4{,}8`],
            [r`Vérification : le markup est bien de 25 % du prix.`, r`\dfrac{P - MC}{P} = \dfrac{4{,}8 - 3{,}6}{4{,}8} = 0{,}25`],
            [r`Salaire réel : combien d'unités achète un salaire de 30 euros ?`, r`\dfrac{W}{P} = \dfrac{30}{4{,}8} = 6{,}25`],
          ] },
        { titre: 'La courbe PS',
          texte: r`<div class="regle"><b>Courbe de fixation des prix (PS, price-setting) :</b> elle donne le salaire réel payé quand les entreprises choisissent le prix qui maximise leurs profits. $$\dfrac{W}{P} = (1 - \sigma)\,\lambda$$</div>
            <p>$\sigma$ (sigma) est la part de ce que produit un travailleur qui va au profit. Le partage se lit sur le graphique :</p>
            <ul><li>profit réel par travailleur : $\sigma\lambda$ ;</li>
            <li>salaire réel : $(1-\sigma)\lambda$.</li></ul>
            <p>Dans l'exemple précédent, $W/P = 6{,}25$ et $\lambda = 10$ : les travailleurs reçoivent 62,5 % de ce qu'ils produisent, donc $\sigma = 0{,}375$.</p>
            <p>D'où vient $\sigma$ ? En combinant les formules de l'étape précédente, on trouve $1 - \sigma = \dfrac{1-\mu}{1+\eta}$. Cette relation n'est pas écrite sur la diapositive : c'est une déduction. Plus le markup $\mu$ est grand, plus $\sigma$ est grand et plus le salaire réel est bas.</p>`,
          visuel: { type: 'courbe', x: X, y: [0, 18], axes: AXES,
            courbes: [{ f: plat(p => (1 - p.s) * p.l), nom: 'PS', nomEn: .3 }, { f: plat(p => p.l), nom: 'λ (output par travailleur)', nomEn: .7, pointille: true }, forceTravail([0, 18])],
            params: [{ id: 'l', nom: r`productivité $\lambda$`, min: 8, max: 16, pas: 1, val: 10 }, { id: 's', nom: r`part des profits $\sigma$`, min: .1, max: .6, pas: .05, val: .4 }],
            lecture: ({ p }) => r`$\dfrac{W}{P} = (1 - ${fr(p.s)}) \times ${fr(p.l)} = ${fr((1 - p.s) * p.l)}$<small>Profit réel par travailleur : $\sigma\lambda = ${fr(p.s * p.l)}$. Aucun de ces nombres ne dépend de l'emploi $N$ : la droite est horizontale.</small>` } },
        { titre: 'Pourquoi PS est horizontale, et ce qui la déplace',
          texte: r`<p>La formule $(1-\sigma)\lambda$ ne contient pas l'emploi $N$. Le salaire réel compatible avec le prix optimal est le même quel que soit le niveau d'emploi : PS est une <b>droite horizontale</b>. Le manuel dit que ce n'est « pas vraiment une courbe », juste un chiffre.</p>
            <p>Deux choses changent sa hauteur (manuel) : la productivité et l'intensité de la concurrence.</p>
            <div class="piege"><b>Piège.</b> PS ne donne pas un prix, elle donne un <b>salaire réel</b>. Quand les entreprises augmentent leur markup, les prix montent et PS <b>descend</b> : à salaire nominal donné, des prix plus hauts font un salaire réel plus bas.</div>`,
          visuel: { type: 'schema', forme: 'colonnes', items: [
            { nom: 'PS monte : salaire réel plus élevé', points: ['Productivité du travail $\\lambda$ plus élevée : plus de production à partager', 'Concurrence plus intense : demande plus élastique, markup plus faible, prix plus bas'] },
            { nom: 'PS descend : salaire réel plus bas', points: ['Productivité du travail plus faible', 'Concurrence moins intense : markup plus élevé, prix plus hauts, chaque salaire achète moins'] },
          ] } },
        { titre: 'À toi',
          question: { enonce: r`L'élasticité prix de la demande adressée à une entreprise augmente : ses clients deviennent plus sensibles au prix. À coût marginal inchangé, que fait-elle pour maximiser son profit ?`, choix: [r`elle baisse son prix, car son markup optimal diminue`, r`elle monte son prix, pour que chaque vente rapporte plus`, r`elle garde son prix : le markup ne dépend que du coût marginal`], bonne: 0,
            pourquoi: [r`Markup optimal $= 1/\text{PED}$ : une élasticité plus forte donne un markup plus faible, donc un prix plus proche du coût marginal.`,
              r`C'est l'inverse : face à des clients sensibles au prix, une hausse ferait fuir beaucoup de ventes. Le markup baisse.`,
              r`Le markup optimal dépend de l'élasticité de la demande : $1/\text{PED}$.`] } },
      ],
      formules: [
        { tex: r`\text{markup} = \dfrac{P - MC}{P} = \dfrac{1}{\text{PED}}`, quand: "La marge de profit en proportion du prix. Au prix optimal, elle vaut l'inverse de l'élasticité prix de la demande.", mots: 'markup marge élasticité PED prix optimal' },
        { tex: r`P = \dfrac{1}{1-\mu}\,MC`, quand: 'Le prix optimal : le coût marginal, gonflé par le markup μ.', mots: 'prix markup mu coût marginal' },
        { tex: r`AC = \dfrac{WN}{Y} = \dfrac{W}{\lambda} \qquad MC = (1+\eta)\,\dfrac{W}{\lambda}`, quand: 'Coût moyen (coût salarial total divisé par les unités produites) et coût marginal.', mots: 'coût moyen marginal AC MC êta' },
        { tex: r`\dfrac{W}{P} = (1-\sigma)\,\lambda`, quand: 'La courbe PS : le salaire réel quand les entreprises fixent le prix qui maximise leurs profits. σλ est le profit réel par travailleur.', mots: 'PS price-setting salaire réel sigma lambda' },
        { titre: 'Élasticité de la demande', quand: 'La baisse de la quantité demandée, en pourcentage, en réponse à une augmentation du prix, en pourcentage.', mots: 'élasticité demande PED' },
        { titre: 'Déplacements de PS (manuel)', quand: 'Vers le haut si la productivité augmente ou si la concurrence est plus intense (markup plus faible). Vers le bas dans les cas inverses.', mots: 'PS déplacement productivité concurrence' },
      ],
      cartes: [
        { recto: r`Qu'est-ce que le markup ?`, verso: r`La marge de profit en proportion du prix : $\dfrac{P - MC}{P}$.` },
        { recto: r`Que vaut le markup au prix optimal ?`, verso: r`$\dfrac{1}{\text{PED}}$ : l'inverse de l'élasticité prix de la demande.` },
        { recto: r`Équation de la courbe PS ?`, verso: r`$\dfrac{W}{P} = (1-\sigma)\lambda$, où $\sigma\lambda$ est le profit réel par travailleur.` },
        { recto: r`Pourquoi PS est-elle horizontale ?`, verso: r`Le salaire réel compatible avec le prix qui maximise le profit ne dépend pas du niveau de l'emploi.` },
        { recto: r`Que vaut le coût moyen $AC$ ?`, verso: r`$\dfrac{WN}{Y} = \dfrac{W}{\lambda}$ : le coût salarial total divisé par les unités produites.` },
        { recto: r`Concurrence plus intense : que devient PS ?`, verso: r`Elle monte : le markup baisse, les prix baissent, le salaire réel augmente (manuel).` },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'equilibre', nom: "L'équilibre WS-PS et le chômage involontaire",
      etapes: [
        { titre: 'On superpose WS et PS',
          texte: r`<p class="idee">WS dit quel salaire réel il faut payer pour motiver. PS dit quel salaire réel résulte des prix choisis. L'économie est à l'équilibre là où les deux coïncident.</p>
            <div class="regle"><b>Équilibre du marché du travail :</b> la combinaison du salaire réel et du niveau d'emploi déterminée par l'intersection des courbes WS et PS. Sur le graphique : le point A, de coordonnées $N_A$ et $w_A$.</div>
            <p>On lit trois choses en A :</p>
            <ul><li>les <b>travailleurs</b> employés : de 0 à $N_A$ ;</li>
            <li>les <b>chômeurs</b> : de $N_A$ à la force de travail ;</li>
            <li>le partage : salaire réel $w_A$, profit réel par travailleur $\lambda - w_A$.</li></ul>`,
          visuel: modele({ lecture: () => r`Équilibre A : $w_A = 6$ et $N_A = 90$<small>10 chômeurs sur une force de travail de 100 : taux de chômage 10 %. Profit réel par travailleur : $10 - 6 = 4$. Valeurs d'illustration.</small>` }) },
        { titre: 'Pourquoi A est un équilibre',
          texte: r`<p>En A, personne n'a de raison de changer sa décision. Clique sur chaque acteur.</p>
            <p class="note">Le détail acteur par acteur vient du manuel. La règle ci-dessous est celle du résumé du prof.</p>
            <div class="regle">Il existe une <b>seule</b> combinaison de salaire réel et de taux de chômage pour laquelle l'équilibre de l'économie correspond aux attentes des entreprises quand elles prennent leurs décisions. Ce sont les niveaux qu'on espère observer <b>en moyenne sur des périodes prolongées</b>.</div>`,
          visuel: { type: 'schema', forme: 'etapes', titre: 'En A, chacun fait de son mieux', items: [
            { nom: 'Les RH', detail: "Le salaire est sur WS : il est assez haut pour recruter et motiver, sans payer plus que nécessaire. Les RH ne peuvent rien recommander de plus rentable." },
            { nom: 'Le marketing', detail: "Le salaire réel est sur PS : le prix est celui qui maximise le profit. Aucun changement de prix ou de production n'améliore le profit." },
            { nom: 'Les employés', detail: "S'ils travaillaient moins, ils risqueraient de perdre leur emploi. S'ils demandaient plus, l'employeur refuserait ou embaucherait quelqu'un d'autre." },
            { nom: 'Les chômeurs', detail: "Ils préféreraient être embauchés, mais ils ne peuvent pas obtenir un emploi, pas même en proposant de travailler pour un salaire plus bas." },
          ] } },
        { titre: 'Pourquoi il reste toujours du chômage',
          texte: r`<p class="idee">Dans ce modèle, le chômage n'est pas un accident : sans lui, plus personne n'aurait de raison de faire des efforts.</p>
            <p class="note">La diapositive écrit « pas de rente de chômage ». Le manuel parle de « rente d'emploi » : l'avantage d'avoir son emploi plutôt que d'être au chômage. C'est la même idée.</p>`,
          lignes: [
            [r`Imagine qu'il n'y ait aucun chômage. Un travailleur qui perd son emploi en trouve immédiatement un autre au même salaire.`, ''],
            [r`Le coût d'une perte d'emploi est donc zéro : il n'y a plus de rente.`, ''],
            [r`Si perdre son emploi ne coûte rien, les employés ne craignent pas d'être licenciés. Ils sont indifférents entre faire un effort ou non.`, ''],
            [r`Sans effort, pas de production, donc pas de produits à vendre ni de profits.`, ''],
            [r`Donc un certain chômage est nécessaire : il permet à l'entreprise de motiver ses employés à fournir un effort.`, ''],
            [r`Donc le salaire est toujours fixé au-dessus du salaire de réservation. À l'intersection de WS et PS, il doit y avoir des personnes au chômage.`, ''],
          ] },
        { titre: 'Involontaire ou volontaire ?',
          texte: r`<div class="regle"><b>Chômage involontaire :</b> situation d'une personne qui ne travaille pas, alors qu'elle aurait préféré avoir un travail au salaire et aux conditions des employés qui lui sont comparables.</div>
            <p>Le graphique du cours ajoute une courbe sous WS : le <b>salaire de réserve</b>. Elle croise PS au point V, à l'emploi $N_V$.</p>
            <ul><li>De $N_A$ à $N_V$ : <b>chômage involontaire</b>. Le salaire d'équilibre $w_A$ dépasse le salaire de réserve de ces personnes. Elles accepteraient un emploi à ce salaire, mais il n'y en a pas pour elles.</li>
            <li>De $N_V$ à la force de travail : <b>chômage volontaire</b>. Leur salaire de réserve dépasse $w_A$ : à ce salaire, elles préfèrent ne pas prendre l'emploi.</li>
            <li>Le total, de $N_A$ à la force de travail : les <b>chômeurs</b>.</li></ul>
            <p class="note">La diapositive ne commente pas ce graphique. Cette lecture s'appuie sur les étiquettes du graphique et sur la définition du manuel.</p>`,
          visuel: { type: 'courbe', x: X, y: [0, 12], axes: AXES,
            courbes: [{ f: N => ws(N), nom: 'WS', nomEn: .32 }, { f: plat(() => 6), nom: 'PS', nomEn: .2 }, { f: N => reserve(N), nom: 'Salaire de réserve', nomEn: .32 }, forceTravail([0, 12])],
            reperes: [{ x: 90, y: 6, nom: 'A' }, { x: 95, y: 6, nom: 'V' }],
            lecture: () => r`Involontaire : $N_V - N_A = 95 - 90 = 5$. Volontaire : $100 - 95 = 5$<small>90 employés et 10 chômeurs sur une force de travail de 100. Valeurs d'illustration.</small>` } },
        { titre: "Piège : l'équilibre n'est pas le plein emploi",
          texte: r`<p>Sur un marché ordinaire, à l'équilibre, l'offre égale la demande. Le marché du travail de ce modèle ne fonctionne pas ainsi.</p>
            <div class="piege"><b>Piège.</b> À l'équilibre WS-PS, il reste des personnes qui veulent travailler au salaire en vigueur et qui ne trouvent pas d'emploi. « Équilibre » veut dire que personne ne change sa décision, pas que tout le monde a un emploi.</div>
            <p>Pourquoi un chômeur ne se fait-il pas embaucher en proposant de travailler pour moins cher ? Un salaire plus bas serait sous la courbe WS : il ne suffirait plus à motiver.</p>
            <p>Et pourquoi ne pas supprimer presque tout le chômage ? WS devient presque verticale près de la force de travail : il faudrait des salaires si élevés qu'ils absorberaient les profits des entreprises.</p>` },
        { titre: 'À toi',
          question: { enonce: r`Sur le graphique, où se trouve un chômeur dont le salaire de réserve est inférieur au salaire réel d'équilibre $w_A$, et comment qualifier son chômage ?`, choix: [r`entre $N_A$ et $N_V$ : chômage involontaire`, r`au-delà de $N_V$ : chômage volontaire`, r`entre $N_A$ et $N_V$ : chômage volontaire`, r`au-delà de $N_V$ : chômage involontaire`], bonne: 0,
            pourquoi: [r`Il accepterait de travailler au salaire en vigueur : c'est le chômage involontaire, de $N_A$ jusqu'à $N_V$, là où le salaire de réserve atteint $w_A$.`,
              r`Au-delà de $N_V$, le salaire de réserve dépasse $w_A$ : ce n'est pas son cas.`,
              r`Il voudrait travailler au salaire en vigueur : son chômage n'est pas volontaire.`,
              r`Au-delà de $N_V$, le salaire de réserve dépasse $w_A$ : ces chômeurs-là sont volontaires.`] } },
      ],
      formules: [
        { titre: 'Équilibre du marché du travail', quand: "La combinaison du salaire réel et du niveau d'emploi déterminée par l'intersection des courbes WS et PS (point A).", mots: 'équilibre WS PS intersection' },
        { titre: 'Chômage involontaire', quand: "Ne pas travailler alors qu'on aurait préféré avoir un travail au salaire et aux conditions des employés comparables. Sur le graphique : de N_A à N_V.", mots: 'chômage involontaire définition' },
        { titre: 'Chômage volontaire', quand: 'Sur le graphique : de N_V à la force de travail. Le salaire de réserve de ces personnes dépasse le salaire en vigueur.', mots: 'chômage volontaire salaire réserve' },
        { tex: r`\text{chômeurs} = \text{force de travail} - N_A`, quand: "Le chômage à l'équilibre : l'écart horizontal entre l'emploi d'équilibre et la force de travail.", mots: 'chômeurs équilibre force de travail' },
        { titre: 'Pourquoi du chômage à l\'équilibre', quand: "Sans chômage, perdre son emploi ne coûte rien, donc plus d'effort, plus de production, plus de profit. Le salaire est donc fixé au-dessus du salaire de réservation.", mots: 'chômage équilibre effort rente réservation' },
      ],
      cartes: [
        { recto: r`Où se situe l'équilibre du marché du travail ?`, verso: r`À l'intersection des courbes WS et PS : le point A, avec le salaire réel $w_A$ et l'emploi $N_A$.` },
        { recto: r`S'il n'y avait pas de chômage, que vaudrait le coût d'une perte d'emploi ?`, verso: r`Zéro : on retrouverait immédiatement un emploi au même salaire. Plus personne ne craindrait d'être licencié.` },
        { recto: r`Qu'est-ce que le chômage involontaire ?`, verso: r`Ne pas travailler alors qu'on aurait préféré avoir un travail au salaire et aux conditions des employés comparables.` },
        { recto: r`Sur le graphique, où lit-on le chômage involontaire ?`, verso: r`Entre $N_A$ (emploi d'équilibre) et $N_V$ (là où le salaire de réserve atteint $w_A$).` },
        { recto: r`Y a-t-il du chômage à l'équilibre WS-PS ?`, verso: r`Oui, toujours : un certain chômage est nécessaire pour que les entreprises puissent motiver leurs employés.` },
        { recto: r`Quels niveaux d'équilibre observe-t-on, et quand ?`, verso: r`Le salaire réel et le taux de chômage d'équilibre sont ceux qu'on espère observer en moyenne sur des périodes prolongées.` },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'desequilibre', nom: "Hors de l'équilibre : emploi trop élevé, emploi trop bas",
      etapes: [
        { titre: "Et si l'économie n'est pas en A ?",
          texte: r`<p class="idee">L'équilibre A n'est pas seulement un croisement de courbes. C'est le point vers lequel l'économie revient quand elle s'en écarte.</p>
            <p>Le cours regarde deux cas, placés sur la courbe WS :</p>
            <ul><li>le point <b>B</b> : l'emploi $N_B$ est trop élevé, à droite de $N_A$ ;</li>
            <li>le point <b>C</b> : l'emploi $N_C$ est trop bas, à gauche de $N_A$.</li></ul>
            <p>Fais glisser le point le long de WS et lis ce que font les entreprises.</p>
            <p class="note">Les diapositives montrent les graphiques et les flèches de retour vers A, sans texte. L'explication du mécanisme vient du manuel.</p>`,
          visuel: modele({ point: { x: 94, min: 60, max: 96, pas: 1 },
            lecture: ({ x, y }) => (x > 90 ? r`Point B : $N = ${fr(x, 0)}$, WS exige $w \approx ${fr(y)}$, au-dessus de PS<small>Markup trop bas : les entreprises montent leurs prix. Le salaire réel baisse, les ventes et l'emploi reculent vers A.</small>`
              : x < 90 ? r`Point C : $N = ${fr(x, 0)}$, WS exige $w \approx ${fr(y)}$, en dessous de PS<small>Markup trop élevé : les entreprises baissent leurs prix. Le salaire réel remonte, les ventes et l'emploi augmentent vers A.</small>`
                : r`Point A : $N = 90$ et $w = 6$<small>WS et PS coïncident : ni les RH ni le marketing ne changent leur décision.</small>`) }) },
        { titre: 'Emploi trop élevé : le point B',
          visuel: modele({ reperes: [{ x: 90, y: 6, nom: 'A' }, { x: 94, y: ws(94), nom: 'B' }],
            lecture: () => r`Point B : $N_B = 94$, WS exige $w_B \approx ${fr(ws(94), 1)}$, au-dessus de PS (6)<small>La diapositive « Déséquilibre : emploi trop élevé » trace une flèche de B vers A : vers le bas et vers la gauche, le long de WS. Valeurs d'illustration.</small>` }),
          lignes: [
            [r`En B, l'emploi dépasse son niveau d'équilibre : il y a peu de chômage.`, r`N_B > N_A`],
            [r`Pour motiver malgré ce chômage faible, les RH doivent payer le salaire réel $w_B$, lu sur WS. Il est au-dessus de la courbe PS.`, r`w_B > w_A`],
            [r`Un salaire réel au-dessus de PS veut dire que le markup est trop bas : les entreprises ne font pas la marge qui maximise leur profit.`, ''],
            [r`Le marketing augmente donc les prix. Deux effets : le salaire réel $W/P$ baisse, et les ventes reculent.`, ''],
            [r`Moins de ventes, donc moins de production et moins d'emploi. L'économie glisse de B vers A : la flèche pointe vers le bas et vers la gauche.`, r`N_B \to N_A`],
          ] },
        { titre: 'Emploi trop bas : le point C',
          visuel: modele({ reperes: [{ x: 90, y: 6, nom: 'A', dessus: true }, { x: 80, y: ws(80), nom: 'C' }],
            lecture: () => r`Point C : $N_C = 80$, WS n'exige que $w_C \approx ${fr(ws(80), 1)}$, sous PS (6)<small>La diapositive « Déséquilibre : emploi trop bas » trace une flèche de C vers A : vers le haut et vers la droite, le long de WS. Valeurs d'illustration.</small>` }),
          lignes: [
            [r`En C, l'emploi est inférieur à son niveau d'équilibre : le chômage est élevé.`, r`N_C < N_A`],
            [r`Avec beaucoup de chômage, un salaire réel modeste $w_C$ suffit à motiver. Il est en dessous de la courbe PS.`, r`w_C < w_A`],
            [r`Un salaire réel sous PS veut dire que le markup est trop élevé : les prix sont trop hauts, les entreprises vendent trop peu.`, ''],
            [r`Le marketing baisse les prix : le salaire réel $W/P$ remonte et les ventes augmentent.`, ''],
            [r`Plus de ventes, donc plus de production et d'embauches. L'économie remonte de C vers A : la flèche pointe vers le haut et vers la droite.`, r`N_C \to N_A`],
          ] },
        { titre: 'La règle à retenir',
          texte: r`<div class="regle">Au-dessus de PS : les prix montent et l'emploi baisse. En dessous de PS : les prix baissent et l'emploi monte. Dans les deux cas, on revient vers A.</div>`,
          visuel: { type: 'schema', forme: 'colonnes', items: [
            { nom: 'Point B : au-dessus de PS', points: ['Emploi trop élevé, chômage faible', 'Salaire réel exigé par WS supérieur à celui de PS', 'Markup trop bas', 'Les entreprises montent leurs prix', "L'emploi baisse vers $N_A$"] },
            { nom: 'Point C : en dessous de PS', points: ['Emploi trop bas, chômage élevé', 'Salaire réel exigé par WS inférieur à celui de PS', 'Markup trop élevé', 'Les entreprises baissent leurs prix', "L'emploi monte vers $N_A$"] },
          ] } },
        { titre: 'Deux confusions à éviter',
          texte: r`<div class="piege"><b>Piège.</b> En B, le salaire réel est plus élevé et le chômage plus faible qu'en A. On pourrait croire que cette situation peut durer. Dans le modèle, non : les entreprises ne font pas leur marge, elles montent les prix, et l'emploi recule.</div>
            <div class="piege"><b>Piège.</b> Le retour vers A est un déplacement <b>le long</b> de WS. Les courbes ne bougent pas. Pour changer durablement le salaire réel ou le chômage, il faut que WS ou PS elles-mêmes se déplacent.</div>
            <p>C'est pour cela que le cours parle des niveaux « qu'on espère observer en moyenne sur des périodes prolongées » : l'économie peut s'écarter de A, mais elle y revient.</p>` },
        { titre: 'À toi',
          question: { enonce: r`L'économie est au point B : l'emploi dépasse son niveau d'équilibre et le salaire réel exigé par WS est au-dessus de PS. Quel enchaînement le modèle prévoit-il ?`, choix: [r`markup trop bas, donc hausse des prix, donc salaire réel plus bas et ventes plus faibles : l'emploi recule vers A`, r`markup trop élevé, donc baisse des prix, donc ventes plus fortes : l'emploi augmente encore`, r`les salaires sont trop hauts, donc WS se déplace vers le bas jusqu'à passer par B`], bonne: 0,
            pourquoi: [r`Au-dessus de PS, les entreprises ne font pas la marge qui maximise leur profit : elles montent leurs prix, et l'économie redescend le long de WS vers A.`,
              r`C'est le cas du point C, sous PS. Au-dessus de PS, le markup est trop <b>bas</b>.`,
              r`Le retour vers A se fait <b>le long</b> de WS : les courbes ne bougent pas.`] } },
      ],
      formules: [
        { titre: 'Point B : emploi trop élevé', quand: "Le salaire réel exigé par WS dépasse celui de PS. Markup trop bas : les entreprises montent leurs prix, l'emploi baisse vers N_A.", mots: 'déséquilibre emploi trop élevé B' },
        { titre: 'Point C : emploi trop bas', quand: "Le salaire réel exigé par WS est inférieur à celui de PS. Markup trop élevé : les entreprises baissent leurs prix et embauchent, l'emploi monte vers N_A.", mots: 'déséquilibre emploi trop bas C' },
        { titre: 'Règle au-dessus / en dessous de PS', quand: "Au-dessus de PS : hausse des prix, baisse de l'emploi. En dessous de PS : baisse des prix, hausse de l'emploi.", mots: 'PS au-dessus dessous prix emploi' },
        { titre: 'Le long de la courbe ou déplacement', quand: "Le retour vers A se fait le long de WS, sans que les courbes bougent. Un changement durable demande un déplacement de WS ou de PS.", mots: 'déplacement le long courbe' },
      ],
      cartes: [
        { recto: r`Au point B, où est le salaire réel par rapport à PS ?`, verso: r`Au-dessus : l'emploi est trop élevé, il faut payer cher pour motiver.` },
        { recto: r`Que font les entreprises au point B ?`, verso: r`Elles augmentent leurs prix (markup trop bas). Le salaire réel baisse, les ventes et l'emploi reculent vers A.` },
        { recto: r`Que font les entreprises au point C ?`, verso: r`Elles baissent leurs prix (markup trop élevé) et embauchent. L'emploi remonte vers A.` },
        { recto: r`Dans quel sens va la flèche de B vers A ?`, verso: r`Vers le bas (le salaire réel baisse) et vers la gauche (l'emploi baisse).` },
        { recto: r`Le retour vers A déplace-t-il les courbes ?`, verso: r`Non. C'est un déplacement le long de WS ; WS et PS restent en place.` },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'general', nom: 'Équilibre général et bilan du modèle',
      etapes: [
        { titre: "Deux étapes pour passer à l'économie entière",
          texte: r`<p class="idee">Comprendre l'économie dans son ensemble demande deux étapes : additionner, puis relier les marchés entre eux.</p>`,
          visuel: { type: 'schema', forme: 'etapes', items: [
            { nom: "L'agrégation", detail: "Littéralement, additionner. On additionne les décisions de toutes les entreprises et de tous les ménages : cela donne l'emploi total N, la production totale Y." },
            { nom: "L'équilibre général", detail: "On étudie comment les acteurs interagissent, soit directement, soit indirectement, avec des effets qui peuvent passer d'un marché à un autre." },
          ] } },
        { titre: 'Équilibre partiel, équilibre général',
          texte: r`<div class="regle"><b>Équilibre partiel :</b> l'attention se porte sur des interactions où le reste de l'économie est tenu constant.<br><b>Équilibre général :</b> on étudie comment les acteurs interagissent directement ou indirectement, avec des effets qui peuvent passer d'un marché à un autre.</div>
            <p>Pris séparément, chaque moitié du modèle est un équilibre partiel : la fixation des salaires ne regarde que le marché du travail, la fixation des prix ne regarde que le marché des produits.</p>`,
          visuel: { type: 'schema', forme: 'colonnes', items: [
            { nom: 'Équilibre partiel', points: ["Le reste de l'économie est tenu constant", 'Un seul marché à la fois', 'Exemple : la fixation des salaires seule, ou la fixation des prix seule'] },
            { nom: 'Équilibre général', points: ["Les effets passent d'un marché à un autre", 'Tous les marchés ensemble', 'Exemple : le modèle WS-PS complet'] },
          ] } },
        { titre: 'WS-PS relie deux équilibres partiels',
          texte: r`<p>Le modèle WS-PS combine deux modèles d'équilibre partiel : celui du marché du travail (WS) et celui du marché des produits (PS). Il suit la boucle entre les deux.</p>
            <p>C'est ce va-et-vient qui fait qu'il n'existe qu'une seule combinaison de salaire réel et de taux de chômage compatible avec les décisions de tous.</p>`,
          visuel: { type: 'schema', forme: 'etapes', titre: "D'un marché à l'autre", items: [
            { nom: 'Les salaires sont fixés sur le marché du travail', detail: 'Les RH choisissent le salaire nominal qui recrute et motive.' },
            { nom: 'Ils deviennent les coûts des firmes', detail: 'Dans le modèle, le coût de production est le coût salarial.' },
            { nom: 'Les firmes fixent leurs prix', detail: 'Le marketing applique son markup sur le coût.' },
            { nom: 'Les prix déterminent le niveau de vie des travailleurs', detail: 'À salaire nominal donné, des prix plus hauts font un salaire réel plus bas.' },
            { nom: "Ce qui change les salaires qu'il faut leur payer", detail: 'Et on revient au marché du travail : la boucle est bouclée.' },
          ] } },
        { titre: 'Retour à la question de départ',
          texte: r`<p class="idee">Mêmes marchés mondiaux, mêmes technologies, mais des chômages différents : dans le modèle, cela veut dire que WS et PS ne sont pas à la même place d'un pays à l'autre.</p>
            <p class="note">Complément du manuel : les diapositives posent la question, le manuel montre comment l'équilibre se déplace. Teste les trois curseurs.</p>
            <ul><li><b>Productivité $\lambda$ plus élevée :</b> PS monte. Salaire réel et emploi d'équilibre augmentent.</li>
            <li><b>Part des profits $\sigma$ plus élevée</b> (concurrence moins intense, markup plus grand) : PS descend. Salaire réel plus bas, chômage plus élevé.</li>
            <li><b>Salaire de réservation plus élevé</b> (allocations chômage plus généreuses) : WS monte. Le chômage d'équilibre augmente. Le salaire réel ne change pas, car PS est horizontale.</li></ul>`,
          visuel: { type: 'courbe', x: X, y: [0, 16], axes: AXES,
            courbes: [{ f: (N, p) => ws(N, p.a), nom: 'WS', nomEn: .44 }, { f: plat(p => (1 - p.s) * p.l), nom: 'PS', nomEn: .24 }, { f: plat(p => p.l), nom: 'λ', nomEn: .24, pointille: true }, forceTravail([0, 16])],
            params: [{ id: 'l', nom: r`productivité $\lambda$`, min: 8, max: 14, pas: 1, val: 10 },
              { id: 's', nom: r`part des profits $\sigma$`, min: .25, max: .5, pas: .05, val: .4 },
              { id: 'a', nom: 'salaire de réservation (allocations)', min: .5, max: 3, pas: .5, val: 1.5 }],
            reperes: p => { const w = (1 - p.s) * p.l; return [{ x: emploi(w, p.a), y: w, nom: 'A' }]; },
            lecture: ({ p }) => { const w = (1 - p.s) * p.l, N = emploi(w, p.a); return r`Équilibre A : $w = ${fr(w)}$, $N \approx ${fr(N, 1)}$, chômage $\approx ${fr(FT - N, 1)}\,\%$<small>Au départ : $w = 6$, $N = 90$, chômage 10 %. Valeurs d'illustration.</small>`; } } },
        { titre: 'Exemple : la productivité augmente',
          texte: r`<p>Le manuel prend le cas d'une meilleure éducation et formation, qui augmente la productivité du travail.</p>`,
          lignes: [
            [r`La productivité du travail augmente. Avec les valeurs du graphique :`, r`\lambda : 10 \to 12`],
            [r`Le markup dépend de la concurrence, pas de la productivité : le partage entre salaires et profits ne change pas.`, r`\sigma = 0{,}4`],
            [r`Le salaire réel compatible avec les prix augmente : PS se déplace vers le haut.`, r`(1-\sigma)\lambda : 6 \to 7{,}2`],
            [r`Le nouvel équilibre est plus haut et plus à droite le long de WS : salaire réel plus élevé, emploi plus élevé.`, ''],
            [r`Sur le graphique, le chômage passe de 10 % à environ 8 %.`, ''],
          ] },
        { titre: 'Le résumé du prof en quatre points',
          texte: r`<p>C'est la dernière diapositive du chapitre. Si tu ne devais retenir que quatre phrases, ce seraient celles-là.</p>`,
          visuel: { type: 'schema', forme: 'etapes', titre: 'Résumé', items: [
            { nom: 'Deux arènes', detail: 'Le modèle de fixation des prix et des salaires (WS-PS) combine deux arènes où les ménages et les entreprises interagissent : le marché du travail et le marché des produits.' },
            { nom: 'Des salaires et des prix fixés par les entreprises', detail: 'Les managers des entreprises fixent des salaires assez hauts pour recruter et motiver les travailleurs, et des prix qui maximisent leur profit.' },
            { nom: 'Un seul équilibre', detail: "Il existe une seule combinaison de salaire réel et de taux de chômage pour laquelle l'équilibre de l'économie correspond aux attentes des entreprises. Ce sont les niveaux qu'on espère observer en moyenne sur des périodes prolongées." },
            { nom: "Du chômage involontaire à l'équilibre", detail: "Il y a du chômage involontaire à l'équilibre, c'est-à-dire à l'intersection de WS et de PS." },
          ] } },
        { titre: 'À toi',
          question: { enonce: r`Pourquoi le modèle WS-PS relève-t-il de l'équilibre général ?`, choix: [r`le salaire fixé sur le marché du travail change les coûts, donc les prix fixés sur le marché des produits, qui changent à leur tour le salaire réel`, r`il étudie le marché du travail en tenant le reste de l'économie constant`, r`il additionne les emplois de toutes les entreprises de l'économie`], bonne: 0,
            pourquoi: [r`Il combine deux équilibres partiels (WS pour le travail, PS pour les produits) et suit la boucle entre les deux.`,
              r`Tenir le reste constant, c'est la définition de l'équilibre <b>partiel</b>.`,
              r`Additionner, c'est l'agrégation : la première étape, pas l'équilibre général.`] } },
      ],
      formules: [
        { titre: 'Agrégation', quand: "Première étape pour comprendre l'économie dans son ensemble : littéralement, additionner.", mots: 'agrégation additionner' },
        { titre: 'Équilibre général', quand: "Analyse qui étudie comment les acteurs interagissent directement ou indirectement, avec des effets qui peuvent passer d'un marché à un autre.", mots: 'équilibre général marchés' },
        { titre: 'Équilibre partiel', quand: "Analyse où l'attention se porte sur des interactions où le reste de l'économie est tenu constant.", mots: 'équilibre partiel constant' },
        { titre: "Ce qui déplace l'équilibre (manuel)", quand: 'Productivité ou concurrence en hausse : PS monte, salaire réel et emploi augmentent. Allocations chômage en hausse : WS monte, le chômage augmente.', mots: 'déplacement équilibre productivité concurrence allocations' },
        { titre: 'Résumé WS-PS', quand: "Deux arènes (travail, produits) ; des salaires pour recruter et motiver, des prix pour maximiser le profit ; un seul équilibre ; du chômage involontaire à l'équilibre.", mots: 'résumé WS PS' },
      ],
      cartes: [
        { recto: r`Qu'est-ce que l'agrégation ?`, verso: r`Additionner : la première étape pour comprendre l'économie dans son ensemble.` },
        { recto: r`Qu'est-ce qu'une analyse d'équilibre partiel ?`, verso: r`Une analyse où le reste de l'économie est tenu constant.` },
        { recto: r`Qu'étudie l'équilibre général ?`, verso: r`Comment les acteurs interagissent directement ou indirectement, avec des effets qui passent d'un marché à un autre.` },
        { recto: r`Pourquoi dit-on que WS-PS combine deux équilibres partiels ?`, verso: r`Il relie les salaires fixés sur le marché du travail aux coûts et aux prix des firmes, puis l'effet de ces prix sur le niveau de vie des travailleurs et les salaires à leur payer.` },
        { recto: r`La productivité augmente : que devient l'équilibre ? (manuel)`, verso: r`PS monte : le salaire réel et l'emploi d'équilibre augmentent.` },
        { recto: r`Les allocations chômage augmentent : que devient l'équilibre ? (manuel)`, verso: r`WS monte : le chômage d'équilibre augmente.` },
      ],
    },
  ],

  questions: [
    // Mesurer le marché du travail
    { id: 'me1', notion: 'mesure', enonce: r`Le taux de chômage se calcule en divisant le nombre de chômeurs par :`, choix: ['la population active', 'la population en âge de travailler', 'la population totale', "le nombre d'employés"], bonne: 0,
      pourquoi: [r`Taux de chômage = chômeurs / population active (employés + chômeurs).`, r`C'est le dénominateur du taux d'emploi et du taux de participation. Les inactifs ne comptent pas dans le taux de chômage.`, r`La population totale contient les enfants et les personnes âgées, qui ne sont pas en âge de travailler.`, r`Diviser par les seuls employés oublie les chômeurs eux-mêmes au dénominateur : la population active, ce sont les employés <b>et</b> les chômeurs.`] },
    { id: 'me2', notion: 'mesure', enonce: r`Vrai ou faux : le taux d'emploi et le taux de chômage d'un pays font toujours 100 % à eux deux.`, choix: ['Faux', 'Vrai', 'Faux : ce sont le taux de participation et le taux de chômage qui font 100 %'], bonne: 0,
      pourquoi: [r`Les deux taux n'ont pas le même dénominateur : la population en âge de travailler pour l'emploi, la population active pour le chômage. Leur somme n'a aucune raison de faire 100 %.`, r`Tout actif est bien employé ou chômeur, mais le taux d'emploi se calcule sur la population en âge de travailler, qui compte aussi les inactifs.`, r`Non plus : participation et chômage n'ont pas le même dénominateur. Ce qui fait 100 %, c'est la part des employés et celle des chômeurs <b>dans la population active</b>.`] },
    { id: 'me3', notion: 'mesure', enonce: r`Laquelle de ces personnes est comptée comme chômeuse ?`, choix: [r`une ingénieure licenciée, disponible tout de suite, qui envoie des candidatures chaque semaine`, r`un ouvrier licencié qui touche une allocation chômage, mais a cessé de chercher un emploi`, r`un étudiant à temps plein qui aimerait un petit boulot, mais n'en cherche pas`, r`une salariée à temps partiel qui cherche activement un second emploi`], bonne: 0,
      pourquoi: [r`Les trois conditions de l'OIT : sans emploi, disponible, en recherche active.`, r`Toucher une allocation ne compte pas : sans recherche active, il est inactif.`, r`Aimer avoir un emploi ne suffit pas : sans recherche active, il est inactif.`, r`Elle a un emploi : elle est comptée parmi les employés, même si elle en cherche un autre. Un chômeur est d'abord <b>sans emploi</b>.`] },
    { id: 'durme1', notion: 'mesure', enonce: r`D'une année à l'autre, le taux de chômage d'un pays baisse, mais son taux d'emploi baisse aussi. Quelle explication est cohérente ?`, choix: [r`des employés partent à la retraite et des chômeurs découragés cessent de chercher : tous deviennent inactifs`, r`des chômeurs ont trouvé un emploi : ils quittent le chômage sans quitter la population active`, r`des inactifs se sont mis à chercher un emploi, sans en trouver : ils deviennent chômeurs`], bonne: 0,
      pourquoi: [r`Les chômeurs découragés sortent de la population active : le taux de chômage baisse. Les retraités ne sont plus employés : le taux d'emploi baisse. C'est la seule explication qui fait baisser les deux.`, r`Cela ferait baisser le chômage, mais <b>monter</b> le taux d'emploi.`, r`Ils deviennent chômeurs : le taux de chômage <b>monte</b>, et le taux d'emploi ne change pas.`] },
    { id: 'me4', notion: 'mesure', enonce: r`Selon la définition de l'OIT reprise par le manuel, un chômeur remplit toutes ces conditions, <b>sauf</b> une. Laquelle ?`, choix: ['toucher une allocation chômage', 'être sans emploi pendant la période de référence', 'être disponible pour travailler', 'chercher activement un emploi'], bonne: 0,
      pourquoi: [r`Toucher une allocation ne fait pas partie de la définition : on peut être chômeur sans allocation, et inactif avec une allocation.`, r`C'est bien une des trois conditions.`, r`C'est bien une des trois conditions.`, r`C'est bien une des trois conditions, et c'est souvent elle qui sépare le chômeur de l'inactif.`] },
    { id: 'me5', notion: 'mesure', enonce: r`Qu'est-ce qui distingue un chômeur d'un inactif ?`, choix: [r`la recherche active d'un emploi`, r`le fait d'avoir ou non un emploi`, r`le fait de toucher ou non une allocation chômage`, r`l'âge : l'inactif n'est pas en âge de travailler`], bonne: 0,
      pourquoi: [r`Ni l'un ni l'autre n'a d'emploi ; le chômeur, disponible, en cherche activement un, et fait donc partie de la population active. L'inactif, non.`, r`Ni le chômeur ni l'inactif n'ont d'emploi : ce n'est pas ce qui les distingue.`, r`L'allocation n'entre pas dans la définition de l'OIT.`, r`Piège : la population inactive se compose de personnes <b>en âge de travailler</b> qui ne sont ni employées ni en recherche active (étudiants, personnes au foyer…).`] },
    { id: 'me6', notion: 'mesure', enonce: r`Laquelle de ces affirmations est <b>fausse</b> ?`, choix: [r`le taux de participation peut être inférieur au taux d'emploi`, r`deux pays de même taux de chômage peuvent avoir des taux d'emploi différents`, r`des chômeurs qui cessent de chercher un emploi font baisser le taux de chômage`, r`le taux de participation et le taux d'emploi ont le même dénominateur`], bonne: 0,
      pourquoi: [r`Fausse : les deux taux se calculent sur la population en âge de travailler, et la population active (employés + chômeurs) compte au moins tous les employés. La participation est toujours au moins égale à l'emploi.`, r`Vraie : le taux d'emploi dépend aussi de la participation.`, r`Vraie : ils deviennent inactifs et sortent de la population active, sans que personne ait trouvé d'emploi.`, r`Vraie : tous deux se rapportent à la population en âge de travailler.`] },
    { id: 'me7', notion: 'mesure', enonce: r`D'après les définitions du cours, un taux de chômage faible peut aller avec un taux d'emploi faible. Dans quel cas ?`, choix: [r`quand la participation est faible : beaucoup de personnes en âge de travailler sont inactives`, r`quand beaucoup de chômeurs découragés restent comptés parmi les chômeurs`, r`quand la population active dépasse la population en âge de travailler`, r`jamais : un chômage faible implique toujours un taux d'emploi élevé`], bonne: 0,
      pourquoi: [r`Peu de chômeurs parmi les actifs (chômage faible), mais peu d'actifs dans la population en âge de travailler, donc peu d'employés rapportés à elle (emploi faible).`, r`Un découragé qui ne cherche plus est inactif, pas chômeur. Et compté comme chômeur, il ferait monter le chômage, pas baisser.`, r`Impossible : la population active est une partie de la population en âge de travailler.`, r`Les deux taux n'ont pas le même dénominateur : avec une participation basse, chômage et emploi peuvent être faibles ensemble.`] },
    { id: 'meg1', notion: 'mesure', enonce: r`Le taux de chômage d'un pays baisse. Peut-on en conclure que l'emploi a augmenté ?`, choix: [r`non : le chômage baisse aussi quand des chômeurs cessent de chercher et deviennent inactifs`, r`oui : un chômeur de moins, c'est forcément un employé de plus dans l'économie`, r`oui, à condition que la population en âge de travailler n'ait pas changé`, r`non : le taux de chômage se calcule sur la population totale, pas sur les actifs`], bonne: 0,
      pourquoi: [r`Le taux de chômage peut baisser sans création d'emploi : les chômeurs découragés sortent de la population active.`, r`Un chômeur peut quitter le chômage en trouvant un emploi <b>ou</b> en devenant inactif.`, r`Même à population constante, des chômeurs peuvent devenir inactifs : le chômage baisse sans emploi en plus.`, r`La conclusion est juste, la raison est fausse : le taux de chômage se calcule sur la population active.`] },
    { id: 'meg2', notion: 'mesure', enonce: r`Le taux de participation rapporte :`, choix: [r`les employés et les chômeurs à la population en âge de travailler`, r`les employés à la population en âge de travailler`, r`les chômeurs à la population active`, r`la population active à la population totale du pays`], bonne: 0,
      pourquoi: [r`Participation = population active (employés + chômeurs) / population en âge de travailler.`, r`C'est le taux d'<b>emploi</b> : il ne compte pas les chômeurs au numérateur.`, r`C'est le taux de <b>chômage</b>.`, r`Presque : le dénominateur est la population en âge de travailler, pas la population totale, qui compte les enfants et les personnes âgées.`] },
    { id: 'meo1', notion: 'mesure', ouverte: true, enonce: r`Définissez le taux de chômage et le taux d'emploi. Pourquoi leur somme ne fait-elle pas 100 % ?`,
      modele: r`Le taux de chômage est le nombre de chômeurs rapporté à la population active, c'est-à-dire aux employés et aux chômeurs. Le taux d'emploi est le nombre d'employés rapporté à la population en âge de travailler. Les deux taux n'ont pas le même dénominateur : le taux d'emploi tient compte des inactifs, le taux de chômage non. Leur somme ne fait donc pas 100 %. Deux pays peuvent ainsi avoir le même taux de chômage et des taux d'emploi différents, si la participation est forte dans l'un et faible dans l'autre.`,
      attendu: [r`Taux de chômage = chômeurs / <b>population active</b>.`, r`Taux d'emploi = employés / <b>population en âge de travailler</b>.`, r`Les <b>dénominateurs sont différents</b> (les inactifs comptent dans l'un, pas dans l'autre).`, r`Conséquence : même taux de chômage, taux d'emploi différents si la participation diffère.`] },
    { id: 'meo2', notion: 'mesure', ouverte: true, enonce: r`Quelle différence y a-t-il entre un chômeur et un inactif ? Que devient le taux de chômage si des chômeurs, découragés, cessent de chercher un emploi ?`,
      modele: r`Un chômeur est sans emploi, disponible pour travailler et cherche activement un emploi : il fait partie de la population active. Un inactif n'est ni employé ni à la recherche active d'un emploi : il est hors de la population active. Si des chômeurs cessent de chercher, ils deviennent inactifs. Le nombre de chômeurs baisse, donc le taux de chômage baisse, alors que personne n'a trouvé de travail. Le taux d'emploi, lui, ne change pas : il y a toujours autant d'employés dans la population en âge de travailler.`,
      attendu: [r`Chômeur : sans emploi, disponible, en <b>recherche active</b> ; il est dans la population active.`, r`Inactif : ni employé ni en recherche ; il est <b>hors</b> de la population active.`, r`Les chômeurs découragés deviennent inactifs : le <b>taux de chômage baisse</b> sans création d'emploi.`, r`Le taux d'emploi reste inchangé (même nombre d'employés, même population en âge de travailler).`] },

    // Salaire nominal, IPC, salaire réel
    { id: 'sr1', notion: 'salreel', enonce: r`Le salaire nominal est :`, choix: ['le montant monétaire, dans une monnaie donnée, reçu en contrepartie pour du travail', "la quantité de biens et services que le salaire permet d'acheter", 'le salaire une fois les impôts déduits'], bonne: 0,
      pourquoi: [r`C'est la définition du cours : un montant en monnaie.`, r`C'est la définition du salaire <b>réel</b>.`, r`Le cours ne parle pas d'impôts ici : nominal s'oppose à réel, c'est-à-dire corrigé des prix.`] },
    { id: 'sr2', notion: 'salreel', enonce: r`Cette année, l'IPC vaut 120 (base 100 il y a cinq ans). Que signifie ce chiffre ?`, choix: [r`le panier habituel des ménages coûte 20 % de plus qu'il y a cinq ans`, r`les prix augmentent de 20 % par an depuis cinq ans`, r`le panier habituel des ménages coûte 120 euros cette année`], bonne: 0,
      pourquoi: [r`Un indice compare à l'année de base, fixée à 100.`, r`Tu confonds niveau et taux : 120 est un niveau, atteint en cinq ans. La hausse annuelle est bien plus faible.`, r`Un indice n'est pas un prix en euros : c'est un rapport à l'année de base.`] },
    { id: 'sr3', notion: 'salreel', enonce: r`On connaît l'indice de salaire nominal et l'IPC, avec la même année de base. Comment obtient-on l'indice de salaire réel ?`, choix: [r`on divise l'indice nominal par l'IPC, puis on multiplie par 100`, r`on retranche l'IPC de l'indice nominal, puis on ajoute 100`, r`on divise l'IPC par l'indice nominal, puis on multiplie par 100`, r`on multiplie l'indice nominal par l'IPC, puis on divise par 100`], bonne: 0,
      pourquoi: [r`Indice de salaire réel = indice nominal / IPC × 100 : on retire au salaire l'effet de la hausse des prix.`, r`La formule est une <b>division</b> d'indices, pas une soustraction.`, r`Fraction inversée : le salaire nominal va au numérateur, l'IPC au dénominateur.`, r`Multiplier par l'IPC ajouterait la hausse des prix au lieu de la retirer.`] },
    { id: 'sr4', notion: 'salreel', enonce: r`Vrai ou faux : quand le salaire nominal augmente, le salaire réel augmente aussi.`, choix: ['Faux', 'Vrai', 'Vrai, sauf si les prix baissent en même temps'], bonne: 0,
      pourquoi: [r`Le salaire réel compare le salaire nominal aux prix : si les prix montent plus vite, il baisse malgré la hausse nominale. C'est ce qui arrive aux États-Unis en 2021-2022.`, r`Un salaire nominal qui monte peut acheter moins : tout dépend des prix.`, r`Inversé : si les prix baissent, le salaire réel monte encore plus. Il baisse quand les prix montent plus vite que le salaire nominal.`] },
    { id: 'sr5', notion: 'salreel', enonce: r`Un indice de salaire réel (base 100 l'année de départ) passe sous 100. Cela signifie que, depuis l'année de base :`, choix: ['les prix ont augmenté plus vite que les salaires nominaux', 'les salaires nominaux ont forcément baissé', "l'IPC a baissé"], bonne: 0,
      pourquoi: [r`Le rapport nominal / IPC est inférieur à 1 : l'IPC a plus augmenté que l'indice nominal.`, r`Pas forcément : le salaire nominal peut avoir monté, mais moins vite que les prix.`, r`Si l'IPC avait baissé, à salaire nominal égal, l'indice de salaire réel serait au-dessus de 100.`] },
    { id: 'sr6', notion: 'salreel', enonce: r`Selon le cours, le salaire réel est :`, choix: [r`la quantité de biens et services qu'un travailleur peut acheter avec son salaire`, r`le salaire effectivement versé, une fois les impôts et les cotisations déduits`, r`la part de la production totale de l'économie qui revient aux salariés`, r`le salaire nominal divisé par la productivité du travail`], bonne: 0,
      pourquoi: [r`C'est la définition du cours : le salaire nominal ajusté des changements de prix.`, r`Réel s'oppose à nominal : il s'agit de corriger des prix, pas des impôts.`, r`Le salaire réel se mesure pour un travailleur, en biens et services, pas comme une part de la production totale.`, r`$W/\lambda$ est le coût salarial d'une unité produite (le coût moyen). Le salaire réel divise par le <b>prix</b> : $W/P$.`] },
    { id: 'sr7', notion: 'salreel', enonce: r`Dans le modèle, le marketing augmente le prix $P$ et les RH ne changent pas le salaire nominal $W$. Le salaire réel $w$ :`, choix: [r`baisse : chaque salaire achète moins d'unités de produit`, r`augmente : l'entreprise vend plus cher, elle peut mieux payer`, r`ne change pas : seules les RH décident du salaire réel`], bonne: 0,
      pourquoi: [r`$w = W/P$ : à $W$ inchangé, une hausse de $P$ réduit $w$. C'est l'une des deux façons de faire baisser le salaire réel.`, r`Dans le modèle, la hausse du prix va au profit : $W$ ne bouge pas, et $w = W/P$ baisse.`, r`Les RH fixent le salaire <b>nominal</b> ; le salaire réel dépend aussi du prix fixé par le marketing.`] },
    { id: 'srg1', notion: 'salreel', enonce: r`Dans le modèle, les RH augmentent le salaire nominal $W$ et le marketing augmente le prix $P$ dans la même proportion. Quelle est la conséquence sur le salaire réel $w$ ?`, choix: [r`aucune : $W$ et $P$ augmentent au même rythme`, r`il augmente, puisque le salaire nominal est plus élevé`, r`il baisse, puisque le prix des produits est plus élevé`, r`il augmente du double : salaire et prix montent tous deux`], bonne: 0,
      pourquoi: [r`$w = W/P$ : si le numérateur et le dénominateur sont multipliés par le même nombre, le rapport est inchangé.`, r`Le salaire nominal plus élevé est compensé par la hausse du prix : il n'achète pas plus d'unités de produit.`, r`La hausse du prix est compensée par celle du salaire nominal : le pouvoir d'achat est le même.`, r`Le prix est au <b>dénominateur</b> : sa hausse joue contre le salaire réel, elle ne s'ajoute pas.`] },
    { id: 'sro1', notion: 'salreel', ouverte: true, enonce: r`Quelle différence y a-t-il entre le salaire nominal et le salaire réel ? Comment calcule-t-on un indice de salaire réel ?`,
      modele: r`Le salaire nominal est le montant monétaire, dans une monnaie donnée, reçu en contrepartie pour du travail. Le salaire réel est le salaire nominal ajusté des changements de prix : il mesure la quantité de biens et de services que le salaire permet d'acheter. Pour le calculer avec des indices, on divise l'indice de salaire nominal par l'indice des prix à la consommation (IPC), qui mesure le prix d'un panier de biens et services habituellement achetés par les ménages, puis on multiplie par 100. Si le résultat est supérieur à 100, les salaires ont augmenté plus vite que les prix depuis l'année de base.`,
      attendu: [r`Salaire nominal : un <b>montant monétaire</b> reçu pour du travail.`, r`Salaire réel : ce que le salaire <b>permet d'acheter</b> (nominal corrigé des prix).`, r`Formule : indice nominal / <b>IPC</b> × 100.`, r`L'IPC : prix d'un <b>panier</b> de biens et services achetés par les ménages.`] },
    { id: 'sro2', notion: 'salreel', ouverte: true, enonce: r`Aux États-Unis, entre 2020 et 2022, l'indice de salaire nominal augmente alors que l'indice de salaire réel baisse. Expliquez comment c'est possible.`,
      modele: r`L'indice de salaire réel est le rapport entre l'indice de salaire nominal et l'indice des prix à la consommation, multiplié par 100. Entre 2020 et 2022, le salaire nominal augmente, mais l'IPC augmente plus vite. Le dénominateur croît plus vite que le numérateur, donc le rapport baisse. Les salariés reçoivent plus de dollars, mais chaque dollar achète moins : la quantité de biens et services que le salaire permet d'acheter diminue.`,
      attendu: [r`Le salaire réel dépend <b>à la fois</b> du salaire nominal et des prix (rapport nominal / IPC).`, r`Sur la période, l'<b>IPC augmente plus vite</b> que le salaire nominal.`, r`Conclusion : le pouvoir d'achat du salaire baisse malgré la hausse du salaire en monnaie.`] },

    // Le modèle de l'offre
    { id: 'mo1', notion: 'modele', enonce: r`Dans le modèle de l'offre, sur quel marché les ménages offrent-ils quelque chose, et sur lequel en demandent-ils ?`, choix: [r`ils offrent leur travail sur le marché du travail et demandent des produits sur le marché des produits`, r`ils offrent des produits sur le marché des produits et demandent du travail sur le marché du travail`, r`ils sont demandeurs sur les deux marchés : ils demandent des emplois et des produits`], bonne: 0,
      pourquoi: [r`Marché du travail : ménages travailleurs, firmes employeurs. Marché des produits : entreprises vendeurs, ménages clients.`, r`Tu as inversé les rôles : ce sont les entreprises qui vendent les produits et qui emploient.`, r`« Demander un emploi », c'est en langage courant. En économie, celui qui propose son travail l'<b>offre</b>.`] },
    { id: 'mo2', notion: 'modele', enonce: r`Dans le modèle, la productivité $\lambda$ augmente et le salaire réel $w$ ne change pas. Le profit réel par travailleur :`, choix: [r`augmente : la production par travailleur s'accroît, pas le salaire`, r`ne change pas, puisque le salaire réel est le même qu'avant`, r`baisse : il faut produire davantage pour le même salaire réel`], bonne: 0,
      pourquoi: [r`Profit réel par travailleur $= \lambda - w$ : si $\lambda$ monte à $w$ donné, l'écart grandit.`, r`Le profit réel est ce qui reste de la production une fois le salaire payé : la production a augmenté.`, r`Produire plus pour le même salaire laisse <b>plus</b>, pas moins, au profit.`] },
    { id: 'mo3', notion: 'modele', enonce: r`Selon l'hypothèse du modèle sur $\lambda$, que devient la production $Y$ quand l'emploi $N$ augmente ?`, choix: [r`elle augmente dans la même proportion que l'emploi`, r`elle augmente moins vite que l'emploi : rendements décroissants`, r`elle ne change pas : elle se répartit entre plus de travailleurs`, r`elle augmente plus vite que l'emploi : les travailleurs se spécialisent`], bonne: 0,
      pourquoi: [r`Le modèle suppose $\lambda = Y/N$ constante : $Y = \lambda N$ suit l'emploi. Chaque nouveau travailleur produit autant que les autres.`, r`C'est une intuition courante, mais le modèle suppose qu'un travailleur de plus produit autant que les autres.`, r`Dans le modèle, c'est $\lambda$ qui est fixe, et $Y$ suit l'emploi.`, r`Le modèle ne suppose pas de gains de productivité avec l'emploi : $\lambda$ est une droite horizontale.`] },
    { id: 'mo4', notion: 'modele', enonce: r`Dans le modèle, en quoi se mesurent le salaire réel $w = W/P$ et le profit réel par travailleur $\lambda - w$ ?`, choix: [r`en unités de produit`, r`en euros, comme le salaire nominal`, r`en pourcentage de la production d'un travailleur`], bonne: 0,
      pourquoi: [r`$W$ est en euros, $P$ en euros par unité : $W/P$ est en unités de produit, comme $\lambda$, la production par travailleur.`, r`En euros, c'est le salaire <b>nominal</b> $W$. Diviser par le prix donne des unités de produit.`, r`Les parts sont $\sigma$ et $1 - \sigma$ ; $w$ et $\lambda - w$ sont des quantités de produit.`] },
    { id: 'mo5', notion: 'modele', enonce: r`Le modèle de l'offre repose sur toutes ces hypothèses, <b>sauf</b> une. Laquelle ?`, choix: [r`les entreprises paient exactement le salaire de réservation`, r`la productivité du travail $\lambda$ est constante`, r`les RH fixent le salaire, le marketing fixe le prix`, r`les ménages sont soit employés, soit sans emploi`], bonne: 0,
      pourquoi: [r`Piège : le salaire est fixé <b>au-dessus</b> du salaire de réservation (salaire de non-esquive), pour motiver les employés.`, r`C'est bien une hypothèse : le produit moyen du travail est constant.`, r`C'est bien la répartition des rôles dans l'entreprise.`, r`C'est bien ainsi que le modèle décrit les ménages, avec les entreprises comme seconds acteurs.`] },
    { id: 'mo6', notion: 'modele', enonce: r`Dans le modèle, le salaire réel $w = W/P$ dépend de deux services de l'entreprise. Comment ?`, choix: [r`les RH fixent $W$, le haut de la fraction ; le marketing fixe $P$, le bas`, r`les RH fixent directement $w$ ; le marketing ne choisit que les quantités vendues`, r`le marketing fixe $W$ pour maximiser les profits ; les RH fixent $P$ pour recruter`], bonne: 0,
      pourquoi: [r`Les RH fixent un salaire qui permet de recruter et de motiver ; le marketing, le prix qui maximise les profits. Le salaire réel résulte des deux.`, r`Les RH fixent un salaire <b>nominal</b>. Le salaire réel dépend aussi du prix choisi par le marketing.`, r`Tu as inversé les rôles des deux services.`] },
    { id: 'mo7', notion: 'modele', enonce: r`Sur le graphique du modèle, la droite horizontale $\lambda$ est au-dessus du salaire réel $w$. Que représentent les deux segments verticaux, de 0 à $w$ puis de $w$ à $\lambda$ ?`, choix: [r`le salaire réel, puis le profit réel par travailleur`, r`le profit réel par travailleur, puis le salaire réel`, r`le salaire nominal, puis le prix d'une unité de produit`, r`l'emploi, puis le chômage de l'économie`], bonne: 0,
      pourquoi: [r`La production d'un travailleur ($\lambda$) se partage : de 0 à $w$ le salaire réel, de $w$ à $\lambda$ le profit réel.`, r`Inversé : le salaire est la hauteur $w$ elle-même ; le profit est ce qui reste au-dessus.`, r`L'axe vertical mesure des grandeurs <b>réelles</b>, en unités de produit, pas en euros.`, r`L'emploi et le chômage se lisent sur l'axe horizontal, pas comme des hauteurs.`] },
    { id: 'mo8', notion: 'modele', enonce: r`Le modèle de l'offre ne fait pas figurer :`, choix: ['les travailleurs autonomes et les personnes en dehors de la force de travail', r`les ménages sans emploi, qui cherchent un poste auprès des entreprises`, r`les propriétaires des entreprises, qui emploient les travailleurs`], bonne: 0,
      pourquoi: [r`Le modèle les laisse de côté, comme les différents types d'emploi et de produit.`, r`Les ménages sont « soit employés, soit sans emploi » : les chômeurs sont bien dans le modèle.`, r`Ce sont des acteurs centraux : ils emploient des travailleurs et vendent leur production.`] },
    { id: 'mog1', notion: 'modele', enonce: r`Dans le modèle, que se passerait-il si le salaire réel $w$ était égal à la productivité $\lambda$ ?`, choix: [r`le profit réel par travailleur serait nul`, r`le salaire réel serait nul`, r`le profit réel par travailleur serait maximal`, r`le chômage disparaîtrait`], bonne: 0,
      pourquoi: [r`Profit réel par travailleur $= \lambda - w = 0$ : toute la production irait aux salaires. C'est pourquoi PS est sous $\lambda$.`, r`Inversé : $w$ est ce que reçoit le travailleur ; s'il égale $\lambda$, c'est le profit qui disparaît.`, r`Avec $w = \lambda$, il ne reste rien pour le profit.`, r`Le chômage d'équilibre vient de la nécessité de motiver (WS), pas du niveau de $\lambda$.`] },
    { id: 'moo1', notion: 'modele', ouverte: true, enonce: r`Présentez les acteurs du modèle de l'offre et les deux arènes dans lesquelles ils interagissent.`,
      modele: r`Les acteurs dont les choix influent sur l'offre sont les propriétaires des entreprises, qui emploient des travailleurs et vendent leur production, et les ménages, qui achètent ces produits et sont soit employés, soit sans emploi. Ils interagissent dans deux arènes. Sur le marché du travail, les firmes sont les employeurs et les ménages sont les travailleurs, avec ou sans emploi. Sur le marché des produits, les entreprises sont les vendeurs de biens et services et les ménages sont les clients.`,
      attendu: [r`Deux acteurs : les <b>propriétaires des entreprises</b> et les <b>ménages</b>.`, r`Le <b>marché du travail</b> : firmes employeurs, ménages travailleurs (avec ou sans emploi).`, r`Le <b>marché des produits</b> : entreprises vendeurs, ménages clients.`] },
    { id: 'moo2', notion: 'modele', ouverte: true, enonce: r`Dans le modèle, comment la production d'un travailleur se partage-t-elle ? Précisez le rôle des deux services de l'entreprise dans la détermination du salaire réel.`,
      modele: r`Chaque travailleur produit $\lambda = Y/N$ unités, la productivité du travail, supposée constante. Cette production se partage entre le salaire réel $w = W/P$ et le profit réel par travailleur, égal à $\lambda - w$. Le salaire réel dépend de deux décisions prises dans l'entreprise. Le département des ressources humaines fixe le salaire nominal $W$ de façon à recruter les employés et à les faire travailler productivement. Le département du marketing fixe le prix $P$ de manière à maximiser les profits.`,
      attendu: [r`$\lambda = Y/N$ : production par travailleur, <b>constante</b>.`, r`Partage : salaire réel $w$ et <b>profit réel par travailleur</b> $\lambda - w$.`, r`Les <b>RH</b> fixent le salaire (recruter et faire travailler productivement).`, r`Le <b>marketing</b> fixe le prix (maximiser les profits) ; $w = W/P$ dépend des deux.`] },

    // La courbe WS
    { id: 'ws1', notion: 'ws', enonce: r`Le salaire de réservation d'un candidat correspond à :`, choix: ['la valeur de sa meilleure alternative : rester sans emploi et trouver un autre poste', r`le salaire le plus élevé que l'entreprise peut payer sans faire de perte`, r`le salaire moyen de l'économie, que touchent les employés comparables`, r`le salaire de non-esquive, qui comprend le coût de l'effort et une rente`], bonne: 0,
      pourquoi: [r`C'est la définition du cours. En dessous, le candidat refuse l'offre.`, r`Le salaire de réservation se définit du côté du <b>candidat</b>, pas de l'entreprise.`, r`Ce n'est pas une moyenne : c'est ce que vaut l'alternative du candidat.`, r`Le salaire de non-esquive est <b>au-dessus</b> du salaire de réservation : il y ajoute le coût de l'effort et une rente.`] },
    { id: 'ws2', notion: 'ws', enonce: r`Qu'est-ce qui distingue le salaire de non-esquive du salaire de réservation ?`, choix: [r`il y ajoute le coût de l'effort et une rente`, r`il y ajoute seulement le coût de l'effort`, r`il y ajoute les allocations chômage`, r`rien : ce sont deux noms du même salaire`], bonne: 0,
      pourquoi: [r`Salaire de non-esquive = salaire de réserve + coût de l'effort + rente. La rente rend la perte d'emploi coûteuse.`, r`Presque : sans la rente, être licencié ramènerait l'employé à une situation qui le satisfait autant. Il n'aurait pas de raison de faire des efforts.`, r`Les allocations jouent sur le salaire de réservation lui-même (la meilleure alternative), pas sur l'écart entre les deux.`, r`Le salaire de non-esquive est au-dessus : c'est lui qu'il faut payer pour inciter à l'effort.`] },
    { id: 'ws3', notion: 'ws', enonce: r`Les allocations chômage baissent. Pourquoi les RH peuvent-elles alors motiver leurs employés avec un salaire réel plus bas ?`, choix: [r`le salaire de réservation baisse : la même rente s'obtient avec un salaire plus bas`, r`les employés deviennent plus productifs quand les allocations baissent`, r`la baisse des allocations réduit le chômage, ce qui rend la perte d'emploi plus coûteuse`], bonne: 0,
      pourquoi: [r`Les allocations font partie de la meilleure alternative. Elle vaut moins : il faut moins payer pour que perdre son emploi coûte autant. WS se déplace vers le bas.`, r`La productivité $\lambda$ n'entre pas dans WS.`, r`C'est confondre déplacement et mouvement le long de WS : à emploi donné, c'est la courbe qui descend, et moins de chômage rendrait au contraire la perte d'emploi <b>moins</b> coûteuse.`] },
    { id: 'ws4', notion: 'ws', enonce: r`Selon le cours, la rente d'emploi est :`, choix: [r`l'avantage net d'avoir son emploi plutôt que sa meilleure alternative`, r`l'écart entre le salaire et le salaire de réserve, sans tenir compte de l'effort`, r`la part de la production qui va au profit des propriétaires`, r`l'allocation versée à un travailleur qui perd son emploi`], bonne: 0,
      pourquoi: [r`C'est la définition ; on l'appelle aussi coût de la perte d'emploi.`, r`Presque : licencié, l'employé n'a plus d'effort à fournir. La rente retranche aussi le coût de l'effort.`, r`C'est le profit réel par travailleur, $\lambda - w$.`, r`L'allocation fait partie de la meilleure alternative ; la rente est justement ce que l'emploi apporte <b>en plus</b>.`] },
    { id: 'ws5', notion: 'ws', enonce: r`La courbe WS indique :`, choix: ["le salaire réel nécessaire, à chaque niveau d'emploi, pour recruter et motiver les travailleurs", 'le salaire réel qui résulte du prix maximisant le profit des entreprises', 'le nombre de personnes qui souhaitent travailler à chaque niveau de salaire', "le salaire le plus bas qu'un candidat accepte, à chaque niveau d'emploi"], bonne: 0,
      pourquoi: [r`C'est la courbe de fixation des salaires : elle vient des décisions des RH.`, r`C'est la définition de la courbe <b>PS</b>.`, r`Ce serait une courbe d'offre de travail. WS dit quel salaire les entreprises doivent payer.`, r`Piège : c'est le salaire de réserve. WS est au-dessus : elle y ajoute le coût de l'effort et une rente pour motiver.`] },
    { id: 'ws6', notion: 'ws', enonce: r`D'après la courbe WS, faire passer le chômage de 10 % à 5 % exige une hausse du salaire réel bien plus forte que le faire passer de 15 % à 10 %. Pourquoi ?`, choix: [r`plus le chômage est faible, moins perdre son emploi coûte : il faut une hausse de salaire de plus en plus forte pour motiver`, r`la productivité du travail baisse à mesure que l'emploi augmente, ce qui renchérit chaque embauche`, r`la courbe PS est horizontale : chaque hausse de l'emploi doit donc être payée par un salaire réel plus élevé`], bonne: 0,
      pourquoi: [r`C'est pourquoi WS monte de plus en plus vite et devient presque verticale près de la force de travail.`, r`Le modèle suppose $\lambda$ constante : ce n'est pas la productivité qui explique la forme de WS.`, r`PS dit quel salaire réel résulte des prix : elle n'explique pas la forme de WS.`] },
    { id: 'ws7', notion: 'ws', enonce: r`Laquelle de ces affirmations sur la courbe WS est <b>fausse</b> ?`, choix: [r`elle se déplace vers le haut quand l'emploi augmente`, r`elle est croissante avec le niveau d'emploi total`, r`elle devient presque verticale près de la force de travail`, r`sous la courbe, les employés esquivent l'effort`], bonne: 0,
      pourquoi: [r`Fausse : une hausse de l'emploi est un déplacement <b>le long</b> de WS. La courbe se déplace quand le salaire nécessaire change à emploi donné (allocations, surveillance de l'effort…).`, r`Vraie : moins de chômage, perte d'emploi moins coûteuse, salaire plus élevé pour motiver.`, r`Vraie : sans presque plus de chômeurs, il faudrait un salaire énorme pour motiver.`, r`Vraie : sous WS, le salaire ne suffit pas à motiver.`] },
    { id: 'durws1', notion: 'ws', enonce: r`Les entreprises détectent mieux le manque d'effort : un employé qui esquive est plus souvent repéré et renvoyé. D'après le manuel, la courbe WS :`, choix: [r`se déplace vers le bas : il faut moins payer pour motiver`, r`se déplace vers le haut : surveiller davantage oblige à mieux payer`, r`ne bouge pas : on se déplace le long de WS`], bonne: 0,
      pourquoi: [r`Si l'esquive est plus souvent sanctionnée, une rente plus petite suffit à motiver : à chaque niveau d'emploi, le salaire nécessaire baisse.`, r`C'est l'inverse : mieux détecter l'esquive est un des facteurs qui font <b>descendre</b> WS.`, r`L'emploi n'a pas changé : c'est le salaire nécessaire pour chaque niveau d'emploi qui change, donc la courbe se déplace.`] },
    { id: 'ws8', notion: 'ws', enonce: r`Le gouvernement réduit les allocations chômage. D'après le manuel, que deviennent WS et l'équilibre, toutes choses égales par ailleurs ?`, choix: [r`WS descend : le chômage d'équilibre baisse, le salaire réel ne change pas`, r`WS descend : le salaire réel d'équilibre baisse, l'emploi ne change pas`, r`WS monte : il faut compenser les travailleurs pour la perte d'allocations`], bonne: 0,
      pourquoi: [r`Le salaire de réservation baisse : il faut moins payer pour motiver. L'équilibre glisse à droite sur PS, horizontale.`, r`Le salaire réel d'équilibre est fixé par PS, qui ne bouge pas. C'est l'emploi qui change.`, r`C'est l'inverse : des allocations plus basses rendent la perte d'emploi plus coûteuse, donc WS descend.`] },
    { id: 'wso1', notion: 'ws', ouverte: true, enonce: r`Définissez le salaire de réservation et expliquez pourquoi le département RH propose un salaire supérieur.`,
      modele: r`Le salaire de réservation est la valeur de la meilleure alternative du candidat, qui est de rester sans emploi et de trouver un autre poste. En dessous de ce salaire, il refuse l'offre. Mais recruter ne suffit pas : il faut aussi que l'employé fournisse un effort. Payé exactement son salaire de réservation, il ne perdrait rien à être licencié et n'aurait aucune raison de travailler dur. Les RH proposent donc un salaire au-dessus du salaire de réservation, le salaire de non-esquive, qui couvre le coût de l'effort et laisse une rente. Perdre son emploi devient coûteux, ce qui incite à l'effort.`,
      attendu: [r`Salaire de réservation : valeur de la <b>meilleure alternative</b> (rester sans emploi et trouver un autre poste).`, r`Au salaire de réservation, perdre son emploi <b>ne coûte rien</b> : pas d'incitation à l'effort.`, r`Salaire de <b>non-esquive</b> : au-dessus, il couvre le coût de l'effort et laisse une <b>rente</b>.`] },
    { id: 'wso2', notion: 'ws', ouverte: true, enonce: r`Pourquoi la courbe de fixation des salaires (WS) est-elle croissante ?`,
      modele: r`La courbe WS indique le salaire réel nécessaire, à chaque niveau d'emploi total, pour recruter et motiver les travailleurs. Quand l'emploi est élevé, le chômage est faible. Un travailleur licencié retrouve facilement un autre poste : sa meilleure alternative vaut plus, donc son salaire de réservation est élevé. Perdre son emploi coûte peu, et les entreprises doivent payer davantage pour que l'employé ait encore quelque chose à perdre. À l'inverse, quand le chômage est élevé, un salaire plus bas suffit. La courbe monte donc avec l'emploi, et devient presque verticale près de la force de travail.`,
      attendu: [r`Définition de WS : salaire réel <b>nécessaire</b> pour recruter et motiver, à chaque niveau d'emploi.`, r`Emploi élevé = chômage faible = retrouver un emploi est <b>facile</b>.`, r`Le <b>salaire de réservation</b> monte, le coût de la perte d'emploi baisse : il faut payer plus.`, r`Courbe presque verticale près de la force de travail.`] },

    // La courbe PS
    { id: 'ps1', notion: 'ps', enonce: r`Le markup est défini par :`, choix: [r`$\dfrac{P - MC}{P}$`, r`$P - MC$`, r`$\dfrac{MC}{P}$`, r`$\dfrac{P - MC}{MC}$`], bonne: 0,
      pourquoi: [r`C'est la marge de profit exprimée en proportion du prix.`, r`$P - MC$ est la <b>marge de profit</b>, en monnaie. Le markup est cette marge divisée par le prix.`, r`C'est la part du prix qui couvre le coût marginal, soit $1$ moins le markup.`, r`Piège : le markup se rapporte au <b>prix</b>, pas au coût marginal.`] },
    { id: 'ps2', notion: 'ps', enonce: r`Le markup d'une entreprise est inférieur à l'inverse de l'élasticité prix de la demande qu'elle affronte. Pour maximiser son profit, elle doit :`, choix: [r`augmenter son prix`, r`baisser son prix pour vendre davantage`, r`garder son prix : un markup faible est le signe d'une entreprise efficace`, r`embaucher pour produire davantage au même prix`], bonne: 0,
      pourquoi: [r`Au prix optimal, markup $= 1/\text{PED}$. En dessous, le prix est trop bas par rapport au coût : c'est la situation des entreprises au point B.`, r`C'est la réaction quand le markup est trop <b>élevé</b> (au point C).`, r`Le profit est maximal seulement quand le markup vaut $1/\text{PED}$.`, r`Avec une marge trop faible, produire plus au même prix n'est pas la solution : c'est le prix qu'il faut relever.`] },
    { id: 'ps3', notion: 'ps', enonce: r`L'élasticité prix de la demande mesure :`, choix: [r`la baisse de la quantité demandée, en %, en réponse à une hausse du prix, en %`, r`la hausse du prix, en euros, que les clients acceptent avant de cesser d'acheter`, r`la marge de profit de l'entreprise, rapportée au prix qu'elle fait payer`, r`la hausse du coût marginal, en %, quand la quantité produite augmente`], bonne: 0,
      pourquoi: [r`C'est la définition du cours : une réaction en pourcentage à une variation en pourcentage.`, r`L'élasticité compare deux variations en pourcentage ; elle ne se mesure pas en euros.`, r`C'est le markup, $(P - MC)/P$. Au prix optimal, il vaut l'inverse de l'élasticité.`, r`L'élasticité de la demande concerne les clients, pas les coûts de l'entreprise.`] },
    { id: 'ps4', notion: 'ps', enonce: r`Pourquoi la courbe PS est-elle horizontale ?`, choix: ["Le salaire réel compatible avec le prix qui maximise le profit ne dépend pas du niveau de l'emploi", r`Parce que l'emploi est fixe dans le modèle : toute la force de travail est employée`, r`Parce que le salaire nominal est fixé par l'État, au même niveau pour tous les emplois`], bonne: 0,
      pourquoi: [r`$W/P = (1-\sigma)\lambda$ : l'emploi $N$ n'apparaît pas dans la formule.`, r`L'emploi varie dans le modèle : c'est l'axe horizontal du graphique.`, r`Dans le modèle, ce sont les RH des entreprises qui fixent le salaire.`] },
    { id: 'ps5', notion: 'ps', enonce: r`Sur la courbe PS, $W/P = (1-\sigma)\lambda$. Si la productivité $\lambda$ augmente et que la part des profits $\sigma$ ne change pas, le salaire réel donné par PS :`, choix: [r`augmente`, r`ne change pas, puisque $\sigma$ est le même`, r`baisse, car les profits absorbent le surplus`], bonne: 0,
      pourquoi: [r`$1 - \sigma$ est fixe et $\lambda$ monte : $(1-\sigma)\lambda$ augmente. La même part revient aux salaires, mais d'une production plus grande : PS se déplace vers le haut.`, r`$\sigma$ fixe la part, mais la taille du « gâteau » $\lambda$ augmente : le salaire réel aussi.`, r`À $\sigma$ fixe, salaire réel et profit réel par travailleur augmentent tous les deux.`] },
    { id: 'ps6', notion: 'ps', enonce: r`Toutes les entreprises augmentent leur markup. Que devient la courbe PS, et pourquoi ?`, choix: [r`elle descend : à salaire nominal donné, des prix plus élevés donnent un salaire réel plus bas`, r`elle monte : des entreprises qui gagnent plus peuvent payer davantage`, r`elle ne bouge pas : PS donne le prix fixé par les entreprises, et ce prix monte le long de la courbe`], bonne: 0,
      pourquoi: [r`Un markup plus grand, c'est un $\sigma$ plus grand, donc $(1 - \sigma)\lambda$ plus petit.`, r`Dans le modèle, la marge plus élevée va au profit, pas au salaire réel.`, r`Piège du cours : PS ne donne pas un prix, elle donne un <b>salaire réel</b>. Et étant horizontale, on ne se déplace pas « le long » d'elle en changeant le prix.`] },
    { id: 'ps7', notion: 'ps', enonce: r`Dans le modèle, le coût moyen d'une unité produite vaut $AC = W/\lambda$. Si la productivité $\lambda$ augmente à salaire nominal $W$ inchangé, ce coût :`, choix: [r`baisse`, r`augmente : il faut mieux payer des travailleurs plus productifs`, r`ne change pas : il dépend seulement du salaire nominal`], bonne: 0,
      pourquoi: [r`Le coût salarial total $WN$ est réparti sur plus d'unités $Y = \lambda N$ : le coût par unité baisse.`, r`Le salaire nominal est inchangé par hypothèse : seul le nombre d'unités produites augmente.`, r`$\lambda$ est au dénominateur : quand elle monte, le coût par unité baisse.`] },
    { id: 'ps8', notion: 'ps', enonce: r`Le prix optimal s'écrit $P = \dfrac{1}{1-\mu}\,MC$. À coût marginal donné, que devient le prix si le markup $\mu$ augmente ?`, choix: [r`il augmente : le prix s'éloigne davantage du coût marginal`, r`il baisse : un markup plus élevé se paie par des prix plus bas`, r`il ne change pas : le prix ne dépend que du coût marginal`], bonne: 0,
      pourquoi: [r`$1 - \mu$ diminue, donc $1/(1-\mu)$ augmente : le prix monte au-dessus de $MC$.`, r`Le markup est la marge en proportion du prix : une marge plus grande veut dire un prix plus haut par rapport au coût.`, r`La formule contient aussi $\mu$ : le prix est le coût marginal gonflé par le markup.`] },
    { id: 'ps9', notion: 'ps', enonce: r`Laquelle de ces affirmations sur la courbe PS est <b>fausse</b> ?`, choix: [r`elle monte quand le markup des entreprises augmente`, r`elle est horizontale : elle ne dépend pas de l'emploi`, r`elle monte quand la productivité du travail augmente`, r`elle se trouve sous la droite de la productivité $\lambda$`], bonne: 0,
      pourquoi: [r`Fausse : un markup plus élevé, c'est un $\sigma$ plus grand, donc un salaire réel $(1-\sigma)\lambda$ plus bas. PS <b>descend</b>.`, r`Vraie : $W/P = (1-\sigma)\lambda$ ne contient pas $N$.`, r`Vraie : $(1-\sigma)\lambda$ augmente avec $\lambda$.`, r`Vraie : l'écart entre les deux, $\sigma\lambda$, est le profit réel par travailleur.`] },
    { id: 'psg1', notion: 'ps', enonce: r`La concurrence entre entreprises s'intensifie : la part des profits $\sigma$ diminue, à productivité $\lambda$ inchangée. Que devient la courbe PS ?`, choix: [r`elle monte`, r`elle descend : les entreprises, qui gagnent moins, paient moins bien`, r`elle ne bouge pas : PS ne dépend que de la productivité du travail`, r`elle devient croissante : l'emploi augmente avec la concurrence`], bonne: 0,
      pourquoi: [r`$\sigma$ baisse, donc $1 - \sigma$ monte : le salaire réel compatible avec les prix, $(1-\sigma)\lambda$, augmente.`, r`Moins de profit par travailleur, à production égale, c'est plus de salaire réel : PS monte.`, r`PS dépend de la productivité <b>et</b> de l'intensité de la concurrence, à travers $\sigma$.`, r`PS reste horizontale : $(1-\sigma)\lambda$ ne dépend pas de l'emploi. Elle change seulement de hauteur.`] },
    { id: 'durps1', notion: 'ps', enonce: r`Selon le cours, quand une entreprise fait face à moins de concurrence :`, choix: [r`sa demande est moins élastique et son markup optimal plus élevé`, r`sa demande est plus élastique et son markup optimal plus élevé`, r`sa demande est moins élastique et son markup optimal plus faible`, r`son markup ne change pas : il ne dépend que du coût marginal`], bonne: 0,
      pourquoi: [r`Avec peu de concurrents, les clients ont peu d'alternatives : ils réagissent peu au prix. Markup optimal $= 1/\text{PED}$ : il est plus élevé.`, r`Moins de concurrence rend la demande <b>moins</b> élastique.`, r`Markup $= 1/\text{PED}$ : une demande moins élastique donne un markup plus <b>élevé</b>.`, r`Le markup optimal dépend de l'élasticité de la demande, donc de la concurrence.`] },
    { id: 'pso1', notion: 'ps', ouverte: true, enonce: r`Définissez la courbe de fixation des prix (PS) et expliquez pourquoi elle est horizontale.`,
      modele: r`La courbe PS donne le salaire réel payé quand les entreprises choisissent le prix qui maximise leurs profits. Le département marketing fixe le prix en appliquant un markup sur le coût, qui dépend du salaire nominal et de la productivité. Une fois les prix fixés, la production par travailleur $\lambda$ se partage entre le profit réel par travailleur, $\sigma\lambda$, et le salaire réel, $W/P = (1-\sigma)\lambda$. Cette valeur ne dépend pas du niveau de l'emploi : elle est la même quel que soit $N$. La courbe PS est donc une droite horizontale.`,
      attendu: [r`Définition : le <b>salaire réel</b> qui résulte du prix maximisant le profit.`, r`Formule : $W/P = (1-\sigma)\lambda$, avec $\sigma\lambda$ le profit réel par travailleur.`, r`Elle <b>ne dépend pas de l'emploi</b> $N$, d'où une droite horizontale.`] },
    { id: 'pso2', notion: 'ps', ouverte: true, enonce: r`Expliquez le lien entre l'élasticité de la demande, le markup et le salaire réel donné par la courbe PS.`,
      modele: r`L'élasticité de la demande mesure la baisse de la quantité demandée, en pourcentage, quand le prix augmente d'un certain pourcentage. Le markup est la marge de profit en proportion du prix, $(P - MC)/P$. Quand l'entreprise fixe son prix optimal, le markup est égal à l'inverse de l'élasticité prix de la demande : plus les clients sont sensibles au prix, plus le markup est faible. Un markup plus élevé signifie des prix plus élevés par rapport aux coûts salariaux, donc un salaire réel $W/P$ plus bas : la courbe PS est plus basse. À l'inverse, une concurrence plus intense rend la demande plus élastique, réduit le markup et relève la courbe PS.`,
      attendu: [r`Élasticité : baisse en % de la quantité demandée pour une hausse en % du prix.`, r`Markup $= (P - MC)/P = $ <b>$1/\text{PED}$</b> au prix optimal.`, r`Élasticité forte = markup faible ; élasticité faible = markup élevé.`, r`Markup plus élevé = prix plus hauts = <b>salaire réel plus bas</b> (PS plus basse).`] },

    // L'équilibre et le chômage involontaire
    { id: 'eq1', notion: 'equilibre', enonce: r`Dans le modèle WS-PS, l'équilibre du marché du travail se situe :`, choix: ["à l'intersection des courbes WS et PS", "à l'intersection de WS et de la droite « Force de travail »", 'là où le salaire réel est égal à la productivité $\\lambda$', "à l'intersection de PS et de la courbe du salaire de réserve"], bonne: 0,
      pourquoi: [r`En ce point, le salaire qui motive (WS) est aussi celui qui résulte des prix choisis (PS).`, r`WS ne touche pas la force de travail : elle devient presque verticale avant. Il reste toujours du chômage.`, r`Si $w = \lambda$, il n'y a plus aucun profit. PS est en dessous de $\lambda$.`, r`Piège : c'est le point V, qui sépare le chômage involontaire du chômage volontaire. L'équilibre A est plus à gauche, sur WS.`] },
    { id: 'eq2', notion: 'equilibre', enonce: r`Pourquoi le modèle WS-PS prévoit-il qu'il reste toujours du chômage à l'équilibre ?`, choix: [r`sans chômage, perdre son emploi ne coûterait rien : il faudrait un salaire si élevé pour motiver qu'il absorberait les profits`, r`parce que certains chômeurs refusent de travailler au salaire en vigueur, qu'ils jugent trop bas`, r`parce que la productivité baisse quand l'emploi se rapproche de la force de travail, ce qui freine l'embauche`], bonne: 0,
      pourquoi: [r`Le chômage rend la perte d'emploi coûteuse : c'est lui qui permet de motiver avec un salaire compatible avec PS.`, r`Ce chômage volontaire existe, mais le modèle prévoit aussi du chômage <b>involontaire</b>, qui ne s'explique pas ainsi.`, r`Le modèle suppose $\lambda$ constante. C'est WS, pas la productivité, qui devient presque verticale.`] },
    { id: 'eq3', notion: 'equilibre', enonce: r`Lequel de ces chômeurs est en chômage involontaire au sens du cours ?`, choix: [r`un chômeur dont le salaire de réserve est inférieur au salaire d'équilibre, et qu'aucune entreprise n'embauche`, r`un chômeur dont le salaire de réserve dépasse le salaire d'équilibre, si bien qu'aucune offre ne lui convient`, r`une personne sans emploi qui a cessé de chercher, découragée par l'absence d'offres`], bonne: 0,
      pourquoi: [r`Il préférerait travailler au salaire et aux conditions des employés comparables, mais il n'y a pas d'emploi pour lui (entre $N_A$ et $N_V$).`, r`À ce salaire, il préfère ne pas prendre l'emploi : c'est du chômage volontaire (au-delà de $N_V$).`, r`Sans recherche active, elle est inactive : elle n'est pas comptée parmi les chômeurs.`] },
    { id: 'eq4', notion: 'equilibre', enonce: r`Sur le graphique du cours, la courbe du salaire de réserve croise PS au point V (emploi $N_V$), à droite de l'équilibre A (emploi $N_A$). Le chômage involontaire correspond à :`, choix: [r`l'écart entre $N_A$ et $N_V$`, r`l'écart entre $N_V$ et la force de travail`, r`l'écart entre $0$ et $N_A$`], bonne: 0,
      pourquoi: [r`Ces personnes ont un salaire de réserve inférieur à $w_A$ : elles voudraient travailler à ce salaire.`, r`C'est le chômage <b>volontaire</b> : leur salaire de réserve dépasse $w_A$.`, r`De 0 à $N_A$, ce sont les personnes employées.`] },
    { id: 'eq5', notion: 'equilibre', enonce: r`Au point A, intersection de WS et de PS, pourquoi ni les RH ni le marketing ne changent-ils leurs décisions ?`, choix: [r`le salaire suffit à motiver, et le prix est celui qui maximise le profit`, r`tous ceux qui veulent travailler au salaire en vigueur ont un emploi`, r`le salaire réel est égal à la productivité, le profit est donc maximal`, r`l'État a fixé le salaire et le prix au niveau qui assure l'équilibre`], bonne: 0,
      pourquoi: [r`Sur WS, les RH paient ce qu'il faut pour recruter et motiver ; sur PS, le marketing a fixé le prix qui maximise le profit. Les deux décisions sont compatibles.`, r`Faux : il reste du chômage involontaire en A. L'équilibre n'est pas le plein emploi.`, r`Si $w = \lambda$, il n'y aurait aucun profit. En A, le salaire réel est sous $\lambda$.`, r`Le modèle ne fait pas intervenir l'État : salaires et prix sont fixés par les entreprises.`] },
    { id: 'eq6', notion: 'equilibre', enonce: r`Vrai ou faux : à l'équilibre A du modèle WS-PS, le salaire réel est égal au salaire de réservation.`, choix: ['Faux', 'Vrai', 'Faux : il lui est inférieur, ce qui crée du chômage'], bonne: 0,
      pourquoi: [r`Il est <b>supérieur</b> : le salaire est toujours fixé au-dessus du salaire de réservation, pour motiver les employés.`, r`À égalité, perdre son emploi ne coûterait rien et personne ne ferait d'effort.`, r`Inversé : un salaire inférieur au salaire de réservation serait refusé. Il est supérieur.`] },
    { id: 'eq7', notion: 'equilibre', enonce: r`Le taux de chômage d'un pays passe de 6 % à 9 % en trois ans, sans que WS ni PS se déplacent. Selon le modèle, comment l'interpréter ?`, choix: [r`l'économie s'est écartée de l'équilibre ; sans déplacement des courbes, elle devrait y revenir`, r`le chômage d'équilibre est passé de 6 % à 9 %`, r`le modèle est réfuté : le chômage d'équilibre devrait être observé chaque année`], bonne: 0,
      pourquoi: [r`Le niveau d'équilibre est celui qu'on espère observer en moyenne sur des périodes prolongées : l'économie peut s'en écarter, puis y revient.`, r`Le chômage d'équilibre est fixé par l'intersection de WS et PS. Si elles ne bougent pas, il ne change pas.`, r`Le cours ne dit pas cela : l'équilibre est une moyenne sur longue période, pas un niveau observé chaque mois.`] },
    { id: 'eq8', notion: 'equilibre', enonce: r`Vrai ou faux : dans le modèle, un chômeur involontaire peut se faire embaucher en proposant de travailler pour un salaire plus bas que celui de l'équilibre.`, choix: ['Faux', 'Vrai', "Vrai, s'il reste au-dessus de son salaire de réserve"], bonne: 0,
      pourquoi: [r`Un salaire plus bas serait sous la courbe WS : il ne suffirait plus à motiver, et l'employeur n'y gagnerait pas.`, r`L'entreprise ne cherche pas le salaire le plus bas : elle paie ce qu'il faut pour que l'employé fournisse un effort.`, r`Piège : au-dessus du salaire de réserve, il accepterait l'emploi, mais il ne serait pas motivé. Ce n'est pas le salaire de réserve qui compte pour l'employeur, c'est WS.`] },
    { id: 'eqg1', notion: 'equilibre', enonce: r`Au sens du cours, être en chômage involontaire, c'est :`, choix: [r`ne pas travailler alors qu'on préférerait un emploi au salaire et aux conditions des employés comparables`, r`avoir perdu son emploi à la suite d'un licenciement, plutôt que d'avoir démissionné de son poste`, r`ne pas travailler parce que le salaire offert est inférieur à son salaire de réserve`, r`être sans emploi et avoir cessé de chercher, faute d'offres qui correspondent à son profil`], bonne: 0,
      pourquoi: [r`C'est la définition du cours. Sur le graphique, ce chômage va de $N_A$ à $N_V$.`, r`Le cours ne définit pas ce chômage par la façon de perdre son emploi, mais par ce que la personne préférerait au salaire en vigueur.`, r`Refuser un salaire inférieur à son salaire de réserve, c'est le chômage volontaire, au-delà de $N_V$.`, r`Sans recherche active, la personne est inactive : elle n'est pas chômeuse du tout.`] },
    { id: 'eqo1', notion: 'equilibre', ouverte: true, enonce: r`Expliquez pourquoi il y a toujours du chômage involontaire à l'équilibre dans le modèle WS-PS.`,
      modele: r`S'il n'y avait pas de chômage, le coût d'une perte d'emploi serait nul : un travailleur licencié retrouverait immédiatement un emploi au même salaire. Les employés ne craindraient donc pas d'être licenciés et seraient indifférents entre faire un effort ou non. Sans effort, il n'y a pas de production, donc ni produits à vendre ni profits. Un certain chômage est donc nécessaire pour que les entreprises puissent motiver leurs employés. Le salaire est toujours fixé au-dessus du salaire de réservation, ce qui implique qu'à l'intersection des courbes WS et PS, des personnes voudraient travailler au salaire en vigueur et ne trouvent pas d'emploi.`,
      attendu: [r`Sans chômage, le <b>coût de la perte d'emploi est nul</b> (on retrouve tout de suite un emploi au même salaire).`, r`Sans coût, <b>pas d'incitation à l'effort</b>, donc pas de production ni de profit.`, r`Un certain chômage est <b>nécessaire</b> pour motiver les employés.`, r`Le salaire est fixé <b>au-dessus du salaire de réservation</b> : il reste des chômeurs à l'intersection WS-PS.`] },
    { id: 'eqo2', notion: 'equilibre', ouverte: true, enonce: r`À l'aide du graphique WS-PS complété par la courbe du salaire de réserve, distinguez chômage involontaire et chômage volontaire.`,
      modele: r`L'équilibre est au point A, à l'intersection de WS et de PS, avec l'emploi $N_A$ et le salaire réel $w_A$. La courbe du salaire de réserve, située sous WS, croise PS au point V, à l'emploi $N_V$. Entre $N_A$ et $N_V$, le salaire de réserve des personnes est inférieur à $w_A$ : elles accepteraient de travailler au salaire en vigueur mais ne trouvent pas d'emploi, c'est le chômage involontaire. Entre $N_V$ et la force de travail, le salaire de réserve dépasse $w_A$ : ces personnes ne souhaitent pas travailler à ce salaire, c'est le chômage volontaire. Le total des chômeurs va de $N_A$ à la force de travail.`,
      attendu: [r`Équilibre A (intersection WS-PS) : emploi $N_A$, salaire $w_A$.`, r`Point V : là où le <b>salaire de réserve</b> atteint $w_A$ (croisement avec PS).`, r`<b>Involontaire</b> : de $N_A$ à $N_V$ (accepteraient le salaire en vigueur).`, r`<b>Volontaire</b> : de $N_V$ à la force de travail (salaire de réserve supérieur à $w_A$).`] },
    { id: 'eqo3', notion: 'equilibre', ouverte: true, enonce: r`Pourquoi l'intersection des courbes WS et PS est-elle un équilibre ?`,
      modele: r`À l'intersection, le salaire réel est à la fois sur WS et sur PS. Être sur WS signifie que le salaire est juste suffisant pour recruter et motiver les travailleurs à ce niveau d'emploi : les RH n'ont pas de raison de le changer. Être sur PS signifie que ce salaire réel résulte du prix qui maximise le profit : le marketing n'a pas de raison de changer ses prix. Les décisions des deux services sont donc compatibles. C'est la seule combinaison de salaire réel et de taux de chômage pour laquelle l'équilibre correspond aux attentes des entreprises, et celle qu'on espère observer en moyenne sur des périodes prolongées.`,
      attendu: [r`Sur <b>WS</b> : le salaire suffit à recruter et motiver ; les RH ne changent rien.`, r`Sur <b>PS</b> : le prix maximise le profit ; le marketing ne change rien.`, r`<b>Une seule</b> combinaison salaire réel / taux de chômage est compatible avec les deux.`] },

    // Déséquilibre
    { id: 'de1', notion: 'desequilibre', enonce: r`Au point B, l'emploi $N_B$ est supérieur à l'emploi d'équilibre $N_A$. Le salaire réel exigé par la courbe WS est alors :`, choix: ['supérieur à celui de la courbe PS', 'inférieur à celui de la courbe PS', 'égal à celui de la courbe PS'], bonne: 0,
      pourquoi: [r`WS est croissante : à droite de A, elle passe au-dessus de PS. Avec peu de chômage, il faut payer cher pour motiver.`, r`C'est le cas à gauche de A, au point C.`, r`Les deux ne coïncident qu'en A.`] },
    { id: 'de2', notion: 'desequilibre', enonce: r`Quand le salaire réel est au-dessus de la courbe PS, le markup des entreprises est :`, choix: ['trop bas par rapport à celui qui maximise leur profit', 'trop élevé par rapport à celui qui maximise leur profit', 'exactement celui qui maximise leur profit', "impossible à juger sans connaître l'élasticité de la demande"], bonne: 0,
      pourquoi: [r`Un salaire réel trop élevé signifie des prix trop bas par rapport aux salaires : la marge est insuffisante.`, r`C'est le cas en dessous de PS.`, r`Le markup optimal correspond à un salaire réel <b>sur</b> PS, pas au-dessus.`, r`PS intègre déjà le markup optimal : au-dessus d'elle, le markup est forcément trop bas.`] },
    { id: 'de3', notion: 'desequilibre', enonce: r`Qu'est-ce qui distingue le point B du point C dans le modèle ?`, choix: [r`en B, l'emploi est trop élevé et le markup trop bas ; en C, c'est l'inverse`, r`en B, l'emploi est trop élevé et le markup trop élevé ; en C, c'est l'inverse`, r`en B, WS s'est déplacée vers le haut ; en C, elle s'est déplacée vers le bas`, r`B est sur la courbe PS, alors que C est sur la courbe WS`], bonne: 0,
      pourquoi: [r`B est sur WS à droite de A (salaire réel au-dessus de PS, markup trop bas) ; C est sur WS à gauche de A (salaire réel sous PS, markup trop élevé).`, r`En B, le salaire réel est au-dessus de PS : la marge est trop <b>faible</b>, pas trop élevée.`, r`Les courbes ne bougent pas : B et C sont deux points de la même courbe WS.`, r`B et C sont tous deux sur WS ; aucun des deux n'est sur PS, sinon ce serait l'équilibre.`] },
    { id: 'de4', notion: 'desequilibre', enonce: r`Sur le graphique « emploi trop élevé », la flèche qui va de B vers A pointe vers le bas. Pourquoi ?`, choix: ['La hausse des prix réduit le salaire réel', 'La productivité du travail diminue', 'La courbe WS se déplace vers le bas'], bonne: 0,
      pourquoi: [r`Le salaire réel est $W/P$ : quand les entreprises montent $P$, il baisse.`, r`La productivité $\lambda$ est constante dans le modèle.`, r`Les courbes ne bougent pas : l'économie se déplace le long de WS.`] },
    { id: 'de5', notion: 'desequilibre', enonce: r`Après un épisode au point B, l'économie est revenue en A. Un journaliste écrit que « la courbe WS s'est déplacée vers le bas ». A-t-il raison ?`, choix: [r`non : l'économie est revenue le long de WS ; ce sont les prix, donc le salaire réel, qui ont changé`, r`oui : le salaire réel a baissé de B à A, donc la courbe WS est descendue avec lui`, r`non : c'est PS qui est montée jusqu'au point B, puis redescendue pour ramener l'économie en A`], bonne: 0,
      pourquoi: [r`Le retour vers A est un déplacement le long de WS. Un déplacement de courbe demanderait un changement d'allocations, de surveillance, etc.`, r`Confusion classique : une baisse du salaire réel le long de WS n'est pas un déplacement de WS.`, r`PS ne bouge pas : ce sont les prix des entreprises qui montent, à courbes inchangées.`] },
    { id: 'de6', notion: 'desequilibre', enonce: r`Au point B, les entreprises augmentent leurs prix. Par quel enchaînement l'emploi recule-t-il ?`, choix: [r`prix plus hauts, ventes plus faibles, production plus faible, moins d'emplois`, r`prix plus hauts, salaire réel plus bas, les travailleurs démissionnent`, r`prix plus hauts, profits plus hauts, les entreprises remplacent des travailleurs par des machines`], bonne: 0,
      pourquoi: [r`Le mécanisme du manuel : la hausse des prix réduit les ventes, donc la production, donc l'emploi.`, r`Le salaire réel baisse bien, mais l'emploi recule parce que les entreprises produisent moins, pas par des démissions.`, r`Le modèle ne fait pas intervenir de machines : $\lambda$ est constante.`] },
    { id: 'durde1', notion: 'desequilibre', enonce: r`L'économie est au point C, sur WS, à gauche de A. Un étudiant affirme : « le chômage y est plus élevé qu'en A, donc le salaire réel doit baisser pour que l'emploi remonte ». Qu'en dit le modèle ?`, choix: [r`il se trompe : les entreprises baissent leurs prix, le salaire réel monte le long de WS pendant que l'emploi augmente vers A`, r`il a raison : les RH baissent les salaires nominaux jusqu'à ce que l'emploi revienne en A`, r`il a raison : WS se déplace vers le bas jusqu'à passer par C`], bonne: 0,
      pourquoi: [r`En C, le salaire réel est sous PS : le markup est trop élevé. Les prix baissent, les ventes et l'emploi montent, et le salaire réel augmente jusqu'à celui de A.`, r`En C, le salaire réel est déjà sous celui de A. Le retour se fait par la baisse des <b>prix</b>, qui fait monter le salaire réel.`, r`Les courbes ne bougent pas : on revient vers A le long de WS.`] },
    { id: 'deg1', notion: 'desequilibre', gen: () => {
      const w = tirer([3, 4, 5, 7, 8, 9]), haut = w > 6;
      return { enonce: r`Dans une économie, la courbe PS donne un salaire réel de 6. Au niveau d'emploi actuel, la courbe WS exige un salaire réel de ${w}. L'emploi actuel est :`,
        choix: ["supérieur à son niveau d'équilibre", "inférieur à son niveau d'équilibre", "égal à son niveau d'équilibre"], bonne: haut ? 0 : 1,
        pourquoi: [haut ? r`WS est au-dessus de PS : on est à droite de l'équilibre, comme au point B. Les entreprises vont monter leurs prix et l'emploi va baisser.` : r`Si l'emploi était trop élevé, WS exigerait plus que PS. Ici WS exige ${w}, moins que 6.`,
          haut ? r`Si l'emploi était trop bas, WS exigerait moins que PS. Ici WS exige ${w}, plus que 6.` : r`WS est en dessous de PS : on est à gauche de l'équilibre, comme au point C. Les entreprises vont baisser leurs prix et embaucher.`,
          r`À l'équilibre, WS et PS donnent le même salaire réel. Ici ${w} est différent de 6.`] };
    } },
    { id: 'deo1', notion: 'desequilibre', ouverte: true, enonce: r`L'emploi dépasse son niveau d'équilibre (point B du cours). Expliquez, avec le modèle WS-PS, comment l'économie revient à l'équilibre.`,
      modele: r`Au point B, l'emploi $N_B$ est supérieur à $N_A$ : le chômage est faible. Pour motiver les travailleurs, les entreprises doivent payer le salaire réel $w_B$ donné par la courbe WS, qui est supérieur au salaire réel de la courbe PS. Le markup est donc trop bas par rapport à celui qui maximise le profit. Les entreprises augmentent leurs prix, ce qui réduit le salaire réel et fait baisser les ventes, donc la production et l'emploi. L'économie se déplace le long de WS, vers le bas et vers la gauche, jusqu'au point A où WS et PS se croisent.`,
      attendu: [r`En B : emploi élevé, chômage faible, salaire réel sur WS <b>au-dessus de PS</b>.`, r`<b>Markup trop bas</b> : les entreprises ne font pas la marge qui maximise leur profit.`, r`Elles <b>augmentent leurs prix</b> : le salaire réel baisse, les ventes et l'emploi reculent.`, r`Retour en <b>A</b>, le long de WS (les courbes ne se déplacent pas).`] },
    { id: 'deo2', notion: 'desequilibre', ouverte: true, enonce: r`L'emploi est inférieur à son niveau d'équilibre (point C du cours). Que se passe-t-il ? Illustrez avec le modèle WS-PS.`,
      modele: r`Au point C, l'emploi $N_C$ est inférieur à $N_A$ : le chômage est élevé. Un salaire réel faible, $w_C$, suffit à motiver les travailleurs : il est en dessous de la courbe PS. Le markup des entreprises est alors plus élevé que celui qui maximise leur profit : leurs prix sont trop hauts et elles vendent trop peu. Elles baissent leurs prix, ce qui fait remonter le salaire réel et augmente les ventes. Elles produisent davantage et embauchent. L'emploi augmente le long de WS jusqu'à $N_A$, où le salaire exigé par WS rejoint celui de PS.`,
      attendu: [r`En C : emploi faible, chômage élevé, salaire réel sur WS <b>en dessous de PS</b>.`, r`<b>Markup trop élevé</b> : les entreprises ont intérêt à baisser leurs prix.`, r`Baisse des prix : le salaire réel remonte, les ventes, la production et l'<b>emploi augmentent</b>.`, r`Retour en <b>A</b> le long de WS.`] },

    // Équilibre général et bilan
    { id: 'ge1', notion: 'general', enonce: r`D'après le cours, comprendre l'économie dans son ensemble demande deux étapes. Lesquelles ?`, choix: [r`additionner (agréger), puis relier les marchés entre eux (équilibre général)`, r`isoler chaque marché en tenant le reste constant, puis comparer les pays`, r`additionner la production de tous les marchés, puis la diviser par la population`], bonne: 0,
      pourquoi: [r`Agréger, puis suivre les effets qui passent d'un marché à l'autre.`, r`Isoler un marché, c'est l'équilibre partiel : le contraire de la deuxième étape.`, r`Diviser par la population donne un PIB par tête, pas une analyse de l'économie entière.`] },
    { id: 'ge2', notion: 'general', enonce: r`Une analyse d'équilibre partiel est une analyse dans laquelle :`, choix: ["le reste de l'économie est tenu constant", "les effets passent d'un marché à un autre", "la moitié des marchés seulement est à l'équilibre"], bonne: 0,
      pourquoi: [r`L'attention se porte sur des interactions où le reste de l'économie ne bouge pas.`, r`C'est ce qu'étudie l'équilibre <b>général</b>.`, r`« Partiel » ne veut pas dire « à moitié à l'équilibre » : il veut dire qu'on regarde une partie de l'économie.`] },
    { id: 'ge3', notion: 'general', enonce: r`L'analyse de l'équilibre général étudie :`, choix: ["comment les acteurs interagissent, directement ou non, avec des effets qui passent d'un marché à un autre", r`un seul marché à la fois, toutes choses égales par ailleurs, sans tenir compte des autres`, r`uniquement les décisions de l'État, qui fixe les règles de tous les marchés`], bonne: 0,
      pourquoi: [r`C'est la seconde étape, après l'agrégation, pour comprendre l'économie dans son ensemble.`, r`C'est l'équilibre partiel.`, r`L'État n'apparaît pas dans cette définition : il s'agit des interactions entre marchés.`] },
    { id: 'ge4', notion: 'general', enonce: r`Dans le modèle WS-PS, les salaires fixés sur le marché du travail ont un effet sur :`, choix: ["les coûts des firmes et donc les prix qu'elles fixent, lesquels pèsent sur le niveau de vie des travailleurs", r`le marché du travail uniquement : l'emploi et le chômage, sans effet sur les prix des produits`, r`la productivité du travail $\lambda$, qui augmente quand des salaires plus élevés motivent les travailleurs`], bonne: 0,
      pourquoi: [r`C'est la boucle du modèle : salaires, coûts, prix, niveau de vie, puis salaires à payer.`, r`Ce serait une analyse d'équilibre partiel. Le modèle suit les effets jusqu'au marché des produits.`, r`La productivité est supposée constante : elle ne dépend pas des salaires dans le modèle.`] },
    { id: 'ge5', notion: 'general', enonce: r`D'après le manuel, toutes choses égales par ailleurs, une hausse de la productivité du travail :`, choix: ["déplace PS vers le haut : le salaire réel et l'emploi d'équilibre augmentent", 'déplace WS vers le haut : le chômage augmente', "ne change pas l'équilibre, car le markup est inchangé"], bonne: 0,
      pourquoi: [r`Le markup ne change pas, mais il y a plus de production à partager : le salaire réel compatible avec les prix augmente. Le nouvel équilibre est plus haut et plus à droite sur WS.`, r`La productivité agit sur PS, pas sur WS.`, r`Le markup est bien inchangé, mais la hauteur de PS dépend aussi de $\lambda$ : $(1-\sigma)\lambda$ augmente.`] },
    { id: 'ge6', notion: 'general', enonce: r`La concurrence entre entreprises diminue et la part des profits $\sigma$ augmente ; WS ne bouge pas. Que se passe-t-il ?`, choix: [r`PS descend : l'équilibre glisse le long de WS, salaire réel plus bas et chômage plus élevé`, r`PS descend, mais l'emploi d'équilibre ne change pas, puisque WS n'a pas bougé`, r`PS monte : les profits augmentent, donc les entreprises embauchent davantage`, r`WS descend : les salariés, moins bien payés, acceptent de travailler pour moins`], bonne: 0,
      pourquoi: [r`$(1-\sigma)\lambda$ baisse. Le nouvel équilibre est plus bas et plus à gauche sur WS.`, r`WS monte avec l'emploi : un salaire réel plus bas sur WS correspond forcément à un emploi plus faible.`, r`PS est le salaire réel, $(1-\sigma)\lambda$ : quand $\sigma$ monte, elle descend.`, r`Le markup agit sur PS. WS dépend de ce qu'il faut payer pour motiver, qui ne change pas ici.`] },
    { id: 'ge7', notion: 'general', enonce: r`D'après le manuel, toutes choses égales par ailleurs, une hausse des allocations chômage :`, choix: ["déplace WS vers le haut : le chômage d'équilibre augmente", "déplace PS vers le haut : le chômage d'équilibre baisse", "déplace WS vers le bas : le chômage d'équilibre baisse"], bonne: 0,
      pourquoi: [r`Le salaire de réservation monte : il faut payer plus à chaque niveau d'emploi. WS croise PS plus à gauche.`, r`Les allocations ne changent ni la productivité ni le markup : PS ne bouge pas.`, r`C'est l'effet d'une <b>baisse</b> des allocations.`] },
    { id: 'ge8', notion: 'general', enonce: r`Dans le modèle du cours, où la courbe PS est horizontale, la courbe WS se déplace vers le haut et PS ne bouge pas. Au nouvel équilibre, le salaire réel :`, choix: ['est inchangé, et le chômage est plus élevé', 'est plus élevé, et le chômage est inchangé', 'est plus bas, et le chômage est plus faible'], bonne: 0,
      pourquoi: [r`L'équilibre reste sur PS, donc au même salaire réel. Mais WS croise PS plus à gauche : l'emploi baisse.`, r`Le salaire réel d'équilibre est donné par la hauteur de PS, qui n'a pas changé. C'est l'emploi qui s'ajuste.`, r`Une WS plus haute rend la motivation plus coûteuse : l'emploi d'équilibre baisse, il ne monte pas.`] },
    { id: 'ge9', notion: 'general', enonce: r`Laquelle de ces affirmations sur le modèle WS-PS est <b>fausse</b> ?`, choix: [r`à l'équilibre, tous ceux qui veulent travailler au salaire en vigueur trouvent un emploi`, r`les managers fixent des salaires assez hauts pour recruter et motiver, et des prix qui maximisent le profit`, r`il existe une seule combinaison de salaire réel et de chômage compatible avec les décisions de tous`], bonne: 0,
      pourquoi: [r`Faux : il reste du chômage <b>involontaire</b> à l'équilibre. « Équilibre » veut dire que personne ne change sa décision, pas plein emploi.`, r`C'est vrai : c'est le résumé du prof.`, r`C'est vrai : c'est l'intersection unique de WS et PS.`] },
    { id: 'durge1', notion: 'general', enonce: r`Deux pays ont au départ les mêmes courbes WS et PS. Le pays 1 augmente ses allocations chômage ; dans le pays 2, la concurrence entre entreprises diminue. Toutes choses égales par ailleurs, que prévoit le modèle ?`, choix: [r`chômage plus élevé dans les deux ; salaire réel plus bas seulement dans le pays 2`, r`chômage plus élevé dans les deux ; salaire réel plus bas seulement dans le pays 1`, r`chômage plus élevé seulement dans le pays 1 ; salaire réel plus bas seulement dans le pays 2`], bonne: 0,
      pourquoi: [r`Pays 1 : WS monte, l'équilibre glisse à gauche sur PS horizontale (même salaire réel). Pays 2 : PS descend, l'équilibre glisse vers le bas et à gauche sur WS.`, r`Dans le pays 1, PS ne bouge pas : comme elle est horizontale, le salaire réel d'équilibre reste le même.`, r`Dans le pays 2, l'équilibre descend le long de WS : un salaire réel plus bas va avec un emploi plus faible, donc plus de chômage aussi.`] },
    { id: 'geo1', notion: 'general', ouverte: true, enonce: r`Quelle différence y a-t-il entre équilibre partiel et équilibre général ? En quoi le modèle WS-PS relève-t-il de l'équilibre général ?`,
      modele: r`Dans une analyse d'équilibre partiel, l'attention se porte sur des interactions où le reste de l'économie est tenu constant. L'analyse de l'équilibre général étudie comment les acteurs interagissent directement ou indirectement, avec des effets qui peuvent passer d'un marché à un autre. Le modèle WS-PS combine deux modèles d'équilibre partiel, celui du marché du travail et celui du marché des produits. Il prend en compte l'effet des salaires fixés sur le marché du travail sur les coûts des firmes et les prix qu'elles fixent, ainsi que l'effet de ces prix sur le niveau de vie des travailleurs et sur les salaires qu'il faut leur payer.`,
      attendu: [r`Équilibre partiel : le <b>reste de l'économie est tenu constant</b>.`, r`Équilibre général : des effets qui <b>passent d'un marché à un autre</b>.`, r`WS-PS <b>combine deux équilibres partiels</b> (marché du travail, marché des produits).`, r`La boucle : salaires, coûts, prix, niveau de vie des travailleurs, salaires à payer.`] },
    { id: 'geo2', notion: 'general', ouverte: true, enonce: r`Deux pays à revenu élevé ont accès aux mêmes technologies, mais l'un a un chômage bien plus élevé que l'autre. À l'aide du modèle WS-PS, proposez deux explications possibles.`,
      modele: r`Dans le modèle WS-PS, le chômage d'équilibre est donné par l'intersection des courbes WS et PS. Un chômage plus élevé signifie que cette intersection se situe plus à gauche. Première explication : la courbe PS est plus basse dans ce pays, par exemple parce que la concurrence entre entreprises y est moins intense, ce qui donne un markup plus élevé et un salaire réel plus bas. Seconde explication : la courbe WS est plus haute, par exemple parce que le salaire de réservation y est plus élevé (allocations chômage plus généreuses) ; il faut alors payer plus pour motiver à chaque niveau d'emploi. Dans les deux cas, l'emploi d'équilibre est plus faible. Les diapositives posent cette question sans y répondre : cette réponse s'appuie sur les déplacements de courbes du manuel.`,
      attendu: [r`Le chômage d'équilibre dépend de la <b>position de WS et de PS</b>.`, r`Explication par <b>PS plus basse</b> : concurrence moins intense, markup plus élevé (ou productivité plus faible).`, r`Explication par <b>WS plus haute</b> : salaire de réservation plus élevé (allocations chômage).`, r`Dans les deux cas, l'intersection est plus à gauche : emploi plus faible, chômage plus élevé.`] },
    { id: 'geo3', notion: 'general', ouverte: true, enonce: r`Que se passe-t-il à l'équilibre du modèle WS-PS si la productivité du travail augmente, toutes choses égales par ailleurs ? Illustrez avec le modèle.`,
      modele: r`La courbe PS s'écrit $W/P = (1-\sigma)\lambda$. Si la productivité du travail $\lambda$ augmente et que le markup ne change pas, puisqu'il dépend de la concurrence, le partage entre salaires et profits reste le même mais il y a plus de production à partager. Le salaire réel compatible avec les prix fixés par les entreprises augmente : la courbe PS se déplace vers le haut. La courbe WS ne bouge pas. Le nouvel équilibre se situe plus haut et plus à droite le long de WS : le salaire réel est plus élevé, l'emploi est plus élevé et le chômage plus faible.`,
      attendu: [r`PS : $W/P = (1-\sigma)\lambda$ ; une hausse de $\lambda$ <b>déplace PS vers le haut</b>.`, r`Le markup (donc $\sigma$) ne change pas ; <b>WS ne bouge pas</b>.`, r`Nouvel équilibre : <b>salaire réel et emploi plus élevés</b>, chômage plus faible.`] },

    /* ---------- Lire les graphiques du cours ---------- */
    // Mesurer (figures 1.1 et 1.5)
    { id: 'mev1', notion: 'mesure', visuel: QV.ocde, enonce: r`Sur ce nuage, le point de l'Espagne est isolé, tout à droite et en bas. Qu'est-ce que cela signifie ?`,
      choix: [r`un chômage moyen très élevé et des salaires réels qui ont baissé`, r`un chômage moyen très faible et une croissance du salaire réel très forte`, r`un chômage moyen très élevé, mais des salaires réels en nette hausse`, r`un chômage moyen faible, mais des salaires réels qui ont baissé`], bonne: 0,
      pourquoi: [r`À droite : le chômage (axe horizontal) est élevé. En bas, sous zéro : la croissance du salaire réel est négative. C'est la pire combinaison du graphique.`, r`Tu as inversé le sens des axes : à droite veut dire beaucoup de chômage, en bas peu ou pas de croissance.`, r`En bas du graphique, la croissance du salaire réel est faible, ici même négative.`, r`À droite sur l'axe horizontal, le chômage est élevé, pas faible.`] },
    { id: 'mev2', notion: 'mesure', visuel: QV.ocde, enonce: r`Dans le manuel, l'axe vertical de ce nuage mesure la croissance annuelle moyenne du salaire réel. Où sont les pays qui combinent le mieux emploi et salaires ?`,
      choix: ['en haut à gauche', 'en bas à droite', 'en haut à droite'], bonne: 0,
      pourquoi: [r`Peu de chômage (à gauche) et des salaires réels qui progressent (en haut) : la Norvège, l'Allemagne.`, r`C'est la pire combinaison : chômage élevé et salaires réels en baisse, comme l'Espagne.`, r`En haut à droite, les salaires réels progressent mais le chômage est élevé (la France, par exemple).`] },
    { id: 'mev3', notion: 'mesure', visuel: QV.ocde, enonce: r`Sur ce nuage, chaque point représente :`,
      choix: [r`un pays, avec son chômage moyen et sa croissance moyenne du salaire réel sur 2010-2019`, r`une année, avec le chômage et la croissance du salaire réel moyens des quinze pays`, r`un pays, avec son chômage et son niveau de salaire réel mesurés en 2019`], bonne: 0,
      pourquoi: [r`Les étiquettes (SWE, ESP, FRA…) sont des pays, et chaque valeur est une moyenne sur dix ans.`, r`Les points portent des noms de pays : ce sont quinze pays, pas dix années.`, r`Ce sont des moyennes sur 2010-2019, et l'axe vertical mesure une croissance (un taux), pas un niveau.`] },
    { id: 'mev4', notion: 'mesure', visuel: QV.ocde, enonce: r`Peut-on conclure de ce nuage qu'un chômage élevé cause une faible croissance des salaires réels ?`,
      choix: [r`non : on trouve des pays dans toutes les combinaisons, et un nuage de moyennes décrit sans expliquer`, r`oui : tous les points sont alignés sur une droite descendante, de gauche à droite`, r`oui : l'Espagne, en bas à droite, cumule le plus fort chômage et la plus faible croissance`], bonne: 0,
      pourquoi: [r`La France combine chômage élevé et salaires réels en hausse, le Royaume-Uni chômage moyen et salaires en baisse. Pour expliquer, il faut un modèle : c'est le rôle de WS-PS.`, r`Les points sont dispersés dans les quatre quadrants.`, r`Un seul pays ne fait pas une loi, et une corrélation ne prouve pas une causalité.`] },
    { id: 'mev5', notion: 'mesure', visuel: QV.marche, enonce: r`Sur ce graphique, quel indicateur faut-il regarder pour savoir dans quel pays la plus grande part de la population en âge de travailler a un emploi ?`,
      choix: [r`le taux d'emploi`, r`le taux de chômage, le plus bas des quatre`, r`le taux de participation, le plus haut des quatre`], bonne: 0,
      pourquoi: [r`Taux d'emploi = employés / population en âge de travailler : c'est exactement la part demandée.`, r`Le taux de chômage se calcule sur la population active : un chômage faible peut aller avec un taux d'emploi faible, si la participation est basse.`, r`La participation compte aussi les chômeurs : elle mesure ceux qui ont <b>ou cherchent</b> un emploi.`] },
    { id: 'mev6', notion: 'mesure', visuel: QV.marche, enonce: r`Pour chacun des quatre pays, le taux de participation est au-dessus du taux d'emploi. Pourquoi est-ce toujours le cas ?`,
      choix: [r`la population active compte les employés et les chômeurs, et les deux taux ont le même dénominateur`, r`le taux de participation est la somme du taux d'emploi et du taux de chômage`, r`c'est une coïncidence propre à ces quatre pays`], bonne: 0,
      pourquoi: [r`Les deux taux se calculent sur la population en âge de travailler ; la population active (employés + chômeurs) est au moins égale à l'emploi.`, r`Faux : le taux de chômage n'a pas le même dénominateur (la population active), on ne peut pas l'ajouter au taux d'emploi.`, r`C'est vrai partout, par construction.`] },
    { id: 'mev7', notion: 'mesure', visuel: QV.marche, enonce: r`Sur ce graphique, l'Allemagne a un chômage à peine plus élevé que l'Australie, mais un taux d'emploi nettement plus bas. Quelle est la raison principale ?`,
      choix: [r`une participation plus faible en Allemagne`, r`l'écart de chômage, qui suffit à expliquer l'écart d'emploi`, r`l'Allemagne compte ses inactifs parmi ses chômeurs`], bonne: 0,
      pourquoi: [r`Le taux d'emploi dépend du chômage et de la participation. L'écart de chômage est petit : c'est la participation, plus basse en Allemagne (plus d'inactifs), qui explique l'essentiel.`, r`L'écart de chômage est faible, et il porte sur la population active, pas sur la population en âge de travailler.`, r`Les inactifs sont hors de la population active dans tous les pays : ce ne sont pas des chômeurs.`] },
    { id: 'mev8', notion: 'mesure', visuel: QV.marche, enonce: r`Sur ce graphique, pour l'Espagne, l'écart entre le taux de participation et le taux d'emploi représente :`,
      choix: [r`les chômeurs, rapportés à la population en âge de travailler`, r`le taux de chômage, rapporté à la population active`, r`les inactifs, rapportés à la population en âge de travailler`], bonne: 0,
      pourquoi: [r`Participation moins emploi : (employés + chômeurs − employés) divisé par la population en âge de travailler.`, r`Piège : le taux de chômage se calcule sur la population active. Il est plus grand que cet écart, qui se rapporte à toute la population en âge de travailler.`, r`Les inactifs sont en dehors de la population active : ils correspondent à ce qui manque au taux de participation pour atteindre 100 %.`] },
    // Salaire nominal, IPC et salaire réel (figure 1.9)
    { id: 'srv1', notion: 'salreel', visuel: QV.us, enonce: r`Sur ce graphique, les trois courbes partent toutes de 100 en 2010. Pourquoi ?`,
      choix: [r`2010 est l'année de base : chaque indice compare son niveau à celui de 2010`, r`en 2010, le salaire nominal et le salaire réel valaient 100 dollars de l'heure`, r`en 2010, les prix et les salaires sont restés stables d'un mois sur l'autre`], bonne: 0,
      pourquoi: [r`Un indice vaut 100 l'année de base ; au-dessus de 100, le niveau est plus élevé qu'en 2010.`, r`Un indice n'est pas un montant en dollars : c'est un rapport à l'année de base, fois 100.`, r`Le graphique ne dit rien de l'évolution pendant 2010 : 100 est la valeur fixée pour l'année de référence.`] },
    { id: 'srv2', notion: 'salreel', visuel: QV.us, enonce: r`De 2020 à 2022, le salaire nominal monte mais le salaire réel baisse. Pourquoi ?`,
      choix: [r`l'IPC augmente plus vite que le salaire nominal`, 'le salaire nominal baisse', r`l'IPC baisse`], bonne: 0,
      pourquoi: [r`L'IPC passe d'environ 119 à 134, le salaire nominal d'environ 132 à 142 : les prix vont plus vite, chaque salaire achète moins.`, r`La courbe du salaire nominal monte sur toute la période.`, r`Si l'IPC baissait, le salaire réel monterait.`] },
    { id: 'srv3', notion: 'salreel', visuel: QV.us, enonce: r`Vers 2013, la courbe du salaire réel est sous 100. Cela veut dire :`,
      choix: [r`que le salaire achète moins qu'en 2010`, r`que le salaire nominal a baissé depuis 2010`, r`que les prix ont baissé depuis 2010`, r`qu'il ne repassera plus au-dessus de 100`], bonne: 0,
      pourquoi: [r`Sous 100, les prix ont monté plus vite que les salaires depuis l'année de base : le pouvoir d'achat a baissé.`, r`La courbe du salaire nominal monte. C'est ce que le salaire permet d'acheter qui a baissé.`, r`L'IPC a monté : c'est justement pour cela que le salaire réel baisse.`, r`Être sous 100 compare seulement à l'année de base. D'ailleurs, l'indice repasse au-dessus de 100 vers 2015, quand le salaire nominal dépasse l'IPC.`] },
    { id: 'srv4', notion: 'salreel', visuel: QV.us, enonce: r`Vers 2015, les courbes du salaire nominal et de l'IPC se croisent. Que vaut alors l'indice de salaire réel ?`,
      choix: [r`environ 100, puis il passe au-dessus`, r`son maximum, puis il redescend sous 100`, r`environ 0, puis il devient positif`], bonne: 0,
      pourquoi: [r`Deux indices égaux donnent un rapport de 1, donc un indice de 100. Ensuite le nominal passe devant : le salaire réel dépasse 100.`, r`Son maximum est en 2020, vers 111.`, r`Deux indices égaux donnent un rapport de 1, donc 100, pas 0 : c'est la différence qui vaut 0.`] },
    { id: 'srv5', notion: 'salreel', visuel: QV.us, enonce: r`En 2022, la courbe du salaire nominal est au-dessus de celle de l'IPC. Que peut-on dire de l'indice de salaire réel cette année-là ?`,
      choix: [r`il est au-dessus de 100`, r`il est sous 100, puisqu'il recule depuis 2020`, r`il est égal à l'écart entre les deux courbes`], bonne: 0,
      pourquoi: [r`Indice nominal plus grand que l'IPC : le rapport dépasse 1, l'indice dépasse 100. Depuis 2010, les salaires ont monté plus que les prix, même si le salaire réel a reculé depuis 2020.`, r`Piège : reculer ne veut pas dire passer sous 100. On compare à l'année de base, 2010, pas à 2020.`, r`On divise l'indice nominal par l'IPC, on ne fait pas la différence.`] },
    { id: 'srv6', notion: 'salreel', visuel: QV.us, enonce: r`De 2014 à 2019, la courbe du salaire réel monte. Cela signifie :`,
      choix: [r`que le salaire nominal augmente plus vite que les prix`, r`que les prix baissent`, r`que le salaire nominal augmente, ce qui suffit toujours à faire monter le salaire réel`], bonne: 0,
      pourquoi: [r`Le salaire réel monte quand le salaire nominal progresse plus vite que l'IPC.`, r`L'IPC continue de monter (d'environ 108 à 117) ; ce sont les salaires qui vont plus vite.`, r`De 2010 à 2014 et de 2020 à 2022, le salaire nominal augmente aussi, et le salaire réel baisse. Seule la comparaison avec les prix compte.`] },
    // WS
    { id: 'wsv1', notion: 'ws', visuel: QV.modele, enonce: r`Sur ce graphique, près de la force de travail, la courbe WS devient presque verticale. Pourquoi ?`,
      choix: [r`quand il n'y a presque plus de chômage, perdre son emploi ne coûte presque rien : il faut un salaire énorme pour motiver`, r`les entreprises ne peuvent plus rien produire, car la productivité de chaque travailleur s'effondre`, r`les travailleurs refusent tous de travailler, quel que soit le salaire qu'on leur propose`], bonne: 0,
      pourquoi: [r`Avec très peu de chômeurs, on retrouve un emploi tout de suite : le salaire de réservation s'envole, et le salaire qui motive avec lui.`, r`La productivité $\lambda$ est supposée constante : chaque travailleur produit autant, quel que soit l'emploi.`, r`WS ne décrit pas une envie de travailler (ce n'est pas une offre de travail) : elle donne le salaire nécessaire pour motiver.`] },
    { id: 'wsv2', notion: 'ws', visuel: QV.wsHaut, enonce: r`WS passe de la courbe en pointillé à la courbe pleine. Quelle cause du cours peut expliquer ce déplacement ?`,
      choix: [r`des allocations chômage plus généreuses, qui élèvent le salaire de réservation`, r`une hausse de l'emploi, qui rend les travailleurs plus exigeants`, r`une hausse de la productivité du travail, qui augmente ce que vaut chaque employé`], bonne: 0,
      pourquoi: [r`À emploi égal, il faut payer plus pour motiver : WS se déplace vers le haut.`, r`Une hausse de l'emploi est un déplacement <b>le long</b> de WS, pas un déplacement de la courbe.`, r`La productivité déplace PS, pas WS.`] },
    { id: 'wsv3', notion: 'ws', visuel: QV.wsHaut, enonce: r`Après ce déplacement de WS, PS restant inchangée, que deviennent l'emploi et le salaire réel d'équilibre ?`,
      choix: [r`l'emploi baisse et le salaire réel reste le même`, r`l'emploi et le salaire réel augmentent`, r`le salaire réel augmente et l'emploi ne change pas`], bonne: 0,
      pourquoi: [r`Le nouvel équilibre A' est sur la même droite PS, plus à gauche : moins d'emploi, plus de chômage, même salaire réel.`, r`WS plus haute coupe PS plus à gauche : l'emploi baisse.`, r`PS est horizontale : tant qu'elle ne bouge pas, le salaire réel d'équilibre ne change pas.`] },
    { id: 'wsv4', notion: 'ws', visuel: QV.nonEsquive, enonce: r`Sur ce graphique, l'écart entre le salaire de réserve et le salaire de non-esquive se compose :`,
      choix: [r`du coût de l'effort et de la rente`, r`du profit de l'entreprise`, r`des allocations chômage`], bonne: 0,
      pourquoi: [r`Salaire de non-esquive = salaire de réserve + coût de l'effort (jusqu'au pointillé) + rente.`, r`Le profit est l'écart entre $\lambda$ et le salaire réel, sur le graphique du partage.`, r`Les allocations jouent sur le salaire de réserve lui-même, la droite du bas.`] },
    { id: 'wsv5', notion: 'ws', visuel: QV.nonEsquive, enonce: r`Pourquoi ces droites montent-elles quand l'emploi dans l'entreprise augmente ?`,
      choix: [r`pour employer plus de travailleurs, l'entreprise doit offrir davantage`, r`plus l'entreprise est grande, plus ses prix montent`, r`plus l'entreprise emploie de monde, plus chacun produit`], bonne: 0,
      pourquoi: [r`Le salaire de réserve est le « salaire requis pour employer N travailleurs » : pour attirer davantage de candidats, il faut une offre plus élevée.`, r`Le graphique ne parle pas des prix : ce sont des salaires réels exigés par les travailleurs.`, r`La productivité est supposée constante dans le modèle.`] },
    // PS
    { id: 'psv1', notion: 'ps', visuel: QV.partage, enonce: r`Sur ce graphique, que représente l'écart vertical entre la droite $\lambda$ et la droite PS ?`,
      choix: [r`le profit réel par travailleur, $\sigma\lambda$`, 'le salaire réel', 'le nombre de chômeurs'], bonne: 0,
      pourquoi: [r`Ce que produit un travailleur ($\lambda$) se partage : le salaire réel de 0 à PS, le profit réel de PS à $\lambda$.`, r`Le salaire réel est la hauteur de PS, de 0 jusqu'à la droite.`, r`Les chômeurs se lisent sur l'axe horizontal, pas comme un écart vertical.`] },
    { id: 'psv2', notion: 'ps', visuel: QV.partage, enonce: r`Sur ce graphique, que représente la hauteur de PS rapportée à celle de $\lambda$ ?`,
      choix: [r`la part des salaires, $1 - \sigma$, dans la production par travailleur`, r`la part des profits, $\sigma$, dans la production par travailleur`, r`le taux d'emploi, la part des actifs qui ont un emploi`], bonne: 0,
      pourquoi: [r`PS est à $(1-\sigma)\lambda$ : divisée par $\lambda$, elle donne la part qui va aux salaires.`, r`La part des profits est l'écart entre $\lambda$ et PS, rapporté à $\lambda$ : $\sigma$.`, r`L'emploi se lit sur l'axe horizontal, pas comme une hauteur.`] },
    { id: 'psv3', notion: 'ps', visuel: QV.psBas, enonce: r`PS descend de la droite en pointillé à la droite pleine. Quelle cause du cours peut l'expliquer ?`,
      choix: [r`une concurrence moins intense, qui permet un markup plus élevé`, r`une hausse de la productivité du travail`, r`des allocations chômage plus généreuses`], bonne: 0,
      pourquoi: [r`Moins de concurrence : demande moins élastique, markup plus élevé, prix plus hauts, donc un salaire réel plus bas.`, r`Une hausse de la productivité ferait <b>monter</b> PS.`, r`Les allocations déplacent WS, pas PS.`] },
    { id: 'psv4', notion: 'ps', visuel: QV.psBas, enonce: r`Après cette baisse de PS, le nouvel équilibre A' est :`,
      choix: [r`plus bas et plus à gauche sur WS : salaire réel plus bas, chômage plus élevé`, r`plus à droite sur WS : plus d'emploi, avec un salaire réel plus bas`, r`au même endroit, car WS ne bouge pas et c'est elle qui fixe l'emploi`], bonne: 0,
      pourquoi: [r`La droite PS plus basse coupe WS plus à gauche : moins d'emploi et un salaire réel plus bas.`, r`Sur WS, croissante, un salaire réel plus bas va avec moins d'emploi, pas plus. Aller à droite, c'est l'effet d'une hausse de PS.`, r`L'équilibre est l'intersection des deux courbes : si l'une bouge, il bouge.`] },
    // Bilan : ce qui déplace l'équilibre
    { id: 'gev1', notion: 'general', visuel: QV.psHaut, enonce: r`PS monte de la droite en pointillé à la droite pleine, après une hausse de la productivité du travail. Que deviennent l'équilibre et le chômage ?`,
      choix: [r`salaire réel et emploi plus élevés, chômage plus faible`, r`salaire réel plus élevé mais emploi plus faible`, r`rien : WS n'a pas bougé, donc l'équilibre non plus`], bonne: 0,
      pourquoi: [r`A' est plus haut et plus à droite sur WS : plus de production à partager, un salaire réel plus élevé, plus d'emploi.`, r`En montant le long de WS, on va vers la droite : l'emploi augmente.`, r`L'équilibre est l'intersection de WS et de PS : si PS bouge, il bouge.`] },
    { id: 'gev2', notion: 'general', visuel: QV.ocde, enonce: r`Selon le modèle WS-PS, qu'est-ce qui peut expliquer que l'Espagne ait eu, en moyenne sur dix ans, bien plus de chômage que la Norvège ?`,
      choix: [r`des courbes WS et PS placées autrement (salaire de réservation, concurrence, productivité), donc un autre chômage d'équilibre`, r`l'Espagne utilise de moins bonnes technologies, donc ses entreprises ont besoin de moins de travailleurs`, r`l'Espagne est restée dix ans hors équilibre, au point B, avec un emploi trop élevé pour durer`], bonne: 0,
      pourquoi: [r`Le cours dit que les niveaux d'équilibre sont ceux qu'on observe en moyenne sur des périodes prolongées ; ils dépendent de la position de WS et de PS dans chaque pays.`, r`La question de départ suppose justement les mêmes marchés mondiaux et les mêmes technologies.`, r`Au point B, l'emploi est trop élevé, donc le chômage trop faible, et l'économie revient vers A. C'est l'inverse de l'Espagne.`] },
    // Équilibre et chômage involontaire
    { id: 'eqv1', notion: 'equilibre', visuel: QV.involontaire, enonce: r`Sur ce graphique, où lit-on le chômage involontaire ?`,
      choix: [r`entre l'emploi de A et celui de V`, r`entre l'origine et l'emploi de A`, r`entre l'emploi de V et la force de travail`], bonne: 0,
      pourquoi: [r`Ces personnes ont un salaire de réserve inférieur au salaire d'équilibre : elles voudraient travailler à ce salaire, mais il n'y a pas d'emploi pour elles.`, r`De l'origine à $N_A$, ce sont les employés.`, r`Au-delà de V, le salaire de réserve dépasse le salaire d'équilibre : ce chômage est volontaire.`] },
    { id: 'eqv2', notion: 'equilibre', visuel: QV.modele, enonce: r`Sur ce graphique, comment lit-on le nombre de chômeurs à l'équilibre A ?`,
      choix: [r`à l'horizontale, entre l'emploi de A et la droite « Force de travail »`, r`à la verticale, entre le salaire réel de A et la droite $\lambda$`, r`à l'horizontale, entre l'origine et l'emploi de A`], bonne: 0,
      pourquoi: [r`Chômeurs = force de travail − $N_A$ : un écart horizontal, puisque l'emploi est en abscisse.`, r`Cet écart vertical, c'est le profit réel par travailleur, pas le chômage.`, r`De l'origine à $N_A$, ce sont les employés.`] },
    { id: 'eqv3', notion: 'equilibre', visuel: QV.modele, enonce: r`Pourquoi un chômeur ne peut-il pas obtenir un emploi en proposant de travailler pour moins que le salaire réel de A ?`,
      choix: [r`un salaire sous la courbe WS ne suffit pas à motiver : l'entreprise n'a pas intérêt à l'embaucher`, r`la loi interdit de payer moins que le salaire d'équilibre, fixé par l'État`, r`il n'y a plus de production à partager entre davantage de travailleurs`], bonne: 0,
      pourquoi: [r`À ce salaire, l'employé esquiverait l'effort : l'entreprise y perdrait.`, r`Le modèle ne fait intervenir aucun salaire minimum légal : le salaire de A vient de WS et de PS, pas de l'État.`, r`La production par travailleur $\lambda$ ne dépend pas de l'emploi : le problème est la motivation, pas la production.`] },
    { id: 'eqv4', notion: 'equilibre', visuel: QV.involontaire, enonce: r`Sur ce graphique, les chômeurs situés entre V et la force de travail sont :`,
      choix: [r`volontaires : leur salaire de réserve dépasse le salaire d'équilibre`, r`involontaires : aucune entreprise ne veut les embaucher`, r`des inactifs : ils ne font pas partie de la force de travail`], bonne: 0,
      pourquoi: [r`À droite de V, la courbe du salaire de réserve est au-dessus de PS : à ce salaire, ces personnes préfèrent ne pas prendre l'emploi.`, r`Le chômage involontaire est entre A et V.`, r`Les inactifs sont hors de la force de travail ; ces personnes en font partie.`] },
    // Hors de l'équilibre
    { id: 'dev1', notion: 'desequilibre', visuel: QV.pointB, enonce: r`Le point B est sur WS, à droite de A. Que se passe-t-il ensuite selon le modèle ?`,
      choix: [r`les entreprises augmentent leurs prix : le salaire réel baisse et l'emploi recule vers A`, r`les entreprises baissent leurs prix et embauchent davantage, au-delà de B`, r`rien : B est un équilibre, puisque le point est sur la courbe WS`], bonne: 0,
      pourquoi: [r`En B, le salaire réel exigé par WS est au-dessus de PS : le markup est trop bas, les entreprises montent leurs prix.`, r`C'est la réaction au point C, sous PS.`, r`Être sur WS ne suffit pas : B n'est pas sur PS. À ce salaire réel, le prix ne maximise pas le profit.`] },
    { id: 'dev2', notion: 'desequilibre', visuel: QV.pointC, enonce: r`Le point C est sur WS, à gauche de A. Dans quel sens l'économie se déplace-t-elle ?`,
      choix: [r`vers le haut et vers la droite, jusqu'à A`, r`vers le bas et vers la gauche`, r`elle reste en C`], bonne: 0,
      pourquoi: [r`En C, le markup est trop élevé : les entreprises baissent leurs prix, le salaire réel remonte, ventes et emploi augmentent.`, r`C'est le chemin de B vers A.`, r`C n'est pas sur PS : les entreprises y vendent trop peu, elles ont intérêt à baisser leurs prix.`] },
    { id: 'dev3', notion: 'desequilibre', visuel: QV.pointB, enonce: r`Le retour de B vers A est :`,
      choix: [r`un déplacement le long de WS, sans que les courbes bougent`, r`un déplacement de WS vers le bas, qui fait baisser le salaire`, r`un déplacement de PS vers le haut, qui réduit l'emploi`], bonne: 0,
      pourquoi: [r`L'économie glisse sur WS ; seule la position du point change.`, r`WS ne bouge que si le salaire nécessaire pour motiver change à emploi donné (allocations, surveillance…).`, r`PS ne bouge que si la productivité ou le markup changent.`] },
    { id: 'dev4', notion: 'desequilibre', visuel: QV.pointB, enonce: r`En B, le salaire réel exigé par WS est au-dessus de PS. Pour les entreprises, cela veut dire :`,
      choix: [r`que leur markup est trop bas : elles ne font pas la marge qui maximise leur profit`, r`que leur markup est trop élevé : elles peuvent baisser leurs prix`, r`que leurs employés esquivent l'effort, faute d'un salaire suffisant`], bonne: 0,
      pourquoi: [r`Un salaire réel plus haut que celui de PS laisse trop peu de marge : les entreprises vont monter leurs prix.`, r`C'est la situation de C, sous PS.`, r`En B, le salaire est sur WS : il suffit à motiver.`] },

    /* ---------- Analyses de graphiques (questions ouvertes, style partiel) ---------- */
    { id: 'mevo1', notion: 'mesure', ouverte: true, visuel: QV.ocde, enonce: r`Décrivez ce graphique. Que révèle-t-il, et quelle question pose-t-il à l'économiste ?`,
      modele: r`Le graphique place quinze pays riches selon leur taux de chômage moyen (en abscisse) et la croissance annuelle moyenne de leur salaire réel (en ordonnée), sur 2010-2019. Les écarts sont considérables, pour le chômage comme pour la croissance du salaire réel, qui est même négative dans certains pays comme l'Espagne ou le Royaume-Uni. On trouve des pays dans les quatre quadrants : la Norvège et l'Allemagne combinent peu de chômage et des salaires en hausse, l'Espagne cumule chômage élevé et salaires en baisse. Question posée : pourquoi des pays riches, dont les entreprises opèrent sur les mêmes marchés mondiaux avec les mêmes technologies, ont-ils des résultats si différents ? Le modèle WS-PS y répond : le chômage d'équilibre dépend de la position des courbes de fixation des salaires et des prix, propre à chaque pays.`,
      attendu: [r`Ce que mesurent les axes : chômage moyen et croissance annuelle moyenne du salaire réel, 2010-2019.`, r`Constat : de grands écarts entre pays ; des pays dans les quatre quadrants, avec des exemples.`, r`La question de l'unité : mêmes marchés et mêmes technologies, résultats différents.`, r`Piste : la position de WS et de PS, donc le chômage d'équilibre, diffère d'un pays à l'autre.`] },
    { id: 'srvo1', notion: 'salreel', ouverte: true, visuel: QV.us, enonce: r`Décrivez l'évolution des trois indices aux États-Unis de 2010 à 2022. Expliquez pourquoi le salaire réel baisse après 2020 alors que le salaire nominal monte, et quelles en sont les conséquences pour les ménages.`,
      modele: r`Les trois indices valent 100 en 2010, l'année de base. Jusque vers 2014, l'IPC monte plus vite que le salaire nominal : l'indice de salaire réel passe sous 100. Ensuite, le salaire nominal dépasse l'IPC et le salaire réel monte jusqu'à son maximum, en 2020. En 2021-2022, l'IPC accélère : le salaire nominal monte encore, mais moins vite, et le salaire réel recule. L'indice de salaire réel est le rapport de l'indice de salaire nominal à l'IPC, fois 100 : il baisse dès que les prix progressent plus vite que les salaires. Conséquence : le pouvoir d'achat des ménages diminue ; chaque salaire achète moins de biens et de services, même si la fiche de paie augmente. Il reste toutefois au-dessus de son niveau de 2010.`,
      attendu: [r`Les trois phases : sous 100 jusque vers 2014, hausse jusqu'à un maximum en 2020, recul ensuite.`, r`Mécanisme : indice réel = nominal / IPC × 100 ; il baisse quand les prix vont plus vite que les salaires.`, r`Conséquence : baisse du pouvoir d'achat malgré la hausse du salaire nominal.`] },
    { id: 'wsvo1', notion: 'ws', ouverte: true, visuel: QV.wsHaut, enonce: r`Le gouvernement augmente les allocations chômage. À l'aide du graphique, expliquez le déplacement de la courbe et ses conséquences sur l'équilibre du marché du travail.`,
      modele: r`La courbe WS passe de la position en pointillé à la courbe pleine, plus haute ; PS ne bouge pas. Des allocations plus généreuses augmentent la valeur de la meilleure alternative du travailleur, le chômage : son salaire de réservation monte. Pour qu'il ait encore quelque chose à perdre s'il est licencié (une rente), les RH doivent payer plus à chaque niveau d'emploi : WS se déplace vers le haut. Le nouvel équilibre A' est sur la même droite PS, mais plus à gauche. Le salaire réel d'équilibre ne change pas, car PS est horizontale et ne dépend que de la productivité et du markup ; l'emploi baisse et le chômage d'équilibre augmente.`,
      attendu: [r`Constat : WS se déplace vers le haut, PS est inchangée.`, r`Mécanisme : salaire de réservation plus élevé, il faut payer plus pour motiver à chaque niveau d'emploi.`, r`Nouvel équilibre plus à gauche : <b>plus de chômage</b>.`, r`Salaire réel d'équilibre <b>inchangé</b>, car PS est horizontale.`] },
    { id: 'eqvo1', notion: 'equilibre', ouverte: true, visuel: QV.involontaire, enonce: r`Expliquez, à l'aide du graphique, pourquoi il existe du chômage involontaire à l'équilibre du modèle WS-PS.`,
      modele: r`À l'équilibre A, intersection de WS et de PS, l'emploi $N_A$ est inférieur à la force de travail. Entre $N_A$ et $N_V$, là où la courbe du salaire de réserve atteint PS, se trouvent des chômeurs dont le salaire de réserve est inférieur au salaire d'équilibre : ils voudraient travailler à ce salaire. S'il n'y avait pas de chômage, perdre son emploi ne coûterait rien, puisqu'on en retrouverait un immédiatement au même salaire ; les employés n'auraient aucune raison de faire des efforts, et il n'y aurait ni production ni profit. Les entreprises fixent donc le salaire au-dessus du salaire de réservation, ce qui suppose un certain chômage. Un chômeur ne peut pas se faire embaucher en proposant un salaire plus bas, qui serait sous WS et ne motiverait pas. Le chômage entre $N_A$ et $N_V$ est involontaire ; au-delà de $N_V$, il est volontaire.`,
      attendu: [r`Lecture : A à l'intersection de WS et PS ; chômage involontaire entre $N_A$ et $N_V$, volontaire au-delà.`, r`Sans chômage, perdre son emploi ne coûte rien : plus d'effort, plus de production ni de profit.`, r`Le salaire est donc fixé au-dessus du salaire de réservation.`, r`Un salaire plus bas serait sous WS : il ne motiverait pas, d'où pas d'embauche.`] },
    { id: 'devo1', notion: 'desequilibre', ouverte: true, visuel: QV.pointB, enonce: r`L'économie se trouve au point B. Décrivez cette situation et expliquez comment elle évolue.`,
      modele: r`En B, sur la courbe WS à droite de A, l'emploi $N_B$ dépasse l'emploi d'équilibre $N_A$ : le chômage est faible. Pour motiver les employés malgré ce faible chômage, les RH doivent payer le salaire réel $w_B$, lu sur WS, supérieur à celui de PS. Un salaire réel au-dessus de PS signifie que le markup est trop bas : les entreprises ne font pas la marge qui maximise leur profit. Le marketing augmente donc les prix ; le salaire réel $W/P$ baisse et les ventes reculent. Moins de ventes, donc moins de production et moins d'emploi : l'économie glisse le long de WS, vers le bas et vers la gauche, jusqu'à A. B n'est pas durable, et le retour se fait sans que les courbes bougent.`,
      attendu: [r`Constat : emploi trop élevé, salaire réel exigé par WS au-dessus de PS.`, r`Mécanisme : markup trop bas, les entreprises augmentent leurs prix.`, r`Conséquence : salaire réel et ventes en baisse, emploi qui recule.`, r`Retour vers A le long de WS (vers le bas et la gauche), sans déplacement des courbes.`] },
    { id: 'gevo1', notion: 'general', ouverte: true, visuel: QV.psBas, enonce: r`Les entreprises d'un pays font face à une concurrence moins intense. À l'aide du graphique, expliquez les conséquences sur le salaire réel et sur le chômage d'équilibre.`,
      modele: r`La droite PS passe de la position en pointillé à une position plus basse ; WS ne bouge pas. Avec moins de concurrence, la demande adressée à chaque entreprise est moins élastique, et le markup optimal, égal à $1/\text{PED}$, augmente. Les prix montent par rapport aux salaires nominaux : la part des profits $\sigma$ augmente et le salaire réel compatible avec les prix, $(1-\sigma)\lambda$, baisse. Le nouvel équilibre A' se situe plus bas et plus à gauche sur WS : le salaire réel d'équilibre baisse, l'emploi recule et le chômage d'équilibre augmente. Une politique qui renforce la concurrence aurait l'effet inverse.`,
      attendu: [r`Constat : PS se déplace vers le bas, WS inchangée.`, r`Mécanisme : demande moins élastique, markup $1/\text{PED}$ plus élevé, $\sigma$ plus grand.`, r`Salaire réel $(1-\sigma)\lambda$ plus bas.`, r`Nouvel équilibre plus bas et plus à gauche : <b>chômage d'équilibre plus élevé</b>.`] },
  ],
};
