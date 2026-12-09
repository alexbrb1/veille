// Sujets type partiel : la partie ouverte du partiel d'éco est une étude de documents suivie de trois questions rédigées.
// Le dossier « Japon » est une annale du prof (questions recopiées mot pour mot, graphiques redessinés, titre de presse résumé).
// Les cinq autres dossiers sont construits sur le même modèle à partir de séries publiques (valeurs arrondies) :
// Eurostat, BCE, OCDE, FMI, Insee, Réserve fédérale, BLS, S&P Case-Shiller. Les réponses modèles emploient le vocabulaire des unités 10, 13, 14 et 15.
import { nb, serie, annuelle } from '../../outils.js';
const r = String.raw;

/* ---------- Documents : séries datées tracées avec le visuel « courbe » ---------- */
const val = (v, unite = ' %') => (v < -.004 ? '−' : '') + nb(Math.abs(v), 2) + unite;
const an = x => String(Math.floor(x + 1e-9));
const trim = t => `${['1er', '2e', '3e', '4e'][Math.floor((t % 1) * 4 + 1e-9)]} trimestre ${an(t)}`;
// Mois comptés depuis novembre 2024 (document 2 de l'annale) : 0 = novembre 2024, 14 = janvier 2026.
const MOIS = ['janv.', 'févr.', 'mars', 'avr.', 'mai', 'juin', 'juil.', 'août', 'sept.', 'oct.', 'nov.', 'déc.'];
const mois24 = t => { const m = Math.floor(t + 1e-9) + 10; return `${MOIS[m % 12]} ${24 + Math.floor(m / 12)}`; };
const jour24 = t => { const j = Math.round((t - Math.floor(t + 1e-9)) * 30) + 1; return `${j === 1 ? '1er' : j} ${mois24(t)}`; };
// Un document : une ou deux séries, un point à faire glisser pour lire les valeurs, le titre et la source en légende.
const doc = (titre, source, x, y, series, { point, quand = an, ...plus } = {}) => ({
  type: 'courbe', titre, x, y, etiX: an, axes: ['', 'en %'], courbes: series,
  point: { x: x[1], pas: 1, ...point },
  lecture: ({ x: t }) => `${quand(t)} : ${series.map(s => `${s.nom} ${val(s.f(t), s.unite)}`).join(', ')}<small>${titre}. ${source}.</small>`,
  ...plus,
});
const sources = (...lignes) => `<p class="note">${lignes.join(' ')}</p>`;
const ENTRAINEMENT = `Dossier d'entraînement construit sur le modèle de l'annale. Les questions ne sont pas du prof et les documents sont redessinés à partir de séries publiques, avec des valeurs arrondies.`;

// Annale : taux directeur de la Banque du Japon, relevé sur le graphique de l'annale (source d'origine : Banque du Japon).
const BOJ = serie([[1995, 1], [1995.7, .5], [1998.7, .25], [1999.12, 0], [2000.62, .25], [2001.15, .15], [2001.22, 0], [2006.54, .25], [2007.13, .5],
  [2008.83, .3], [2008.96, .1], [2010.77, 0], [2016.1, -.1], [2024.22, .1], [2024.58, .25], [2025.07, .5], [2025.96, .75]], true);
// Annale : taux des obligations d'État japonaises à 10 ans, relevé sur le graphique de l'annale (source d'origine : Investing).
const JGB = serie([[0, .95], [0.25, 1], [0.5, 1.07], [1, 1.05], [1.5, 1.07], [2, 1.1], [2.5, 1.22], [3, 1.25], [3.5, 1.37], [4, 1.42], [4.5, 1.52], [5, 1.5], [5.25, 1.15], [5.5, 1.33], [6, 1.3], [6.75, 1.53], [7, 1.48], [8, 1.43], [8.5, 1.52], [9, 1.55], [9.5, 1.6], [10, 1.6], [10.25, 1.57], [11, 1.65], [12, 1.67], [12.5, 1.73], [13, 1.85], [13.5, 1.95], [14, 2.07], [14.5, 2.2], [14.75, 2.33], [15, 2.25], [15.25, 2.25]]);
// Zone euro : inflation sur un an, moyenne par trimestre placée au début du trimestre (Eurostat, IPCH), et taux de la facilité de dépôt (BCE), dates des décisions.
const INFL_EURO = serie([1.4, 1.4, 1, 1, 1.1, .2, 0, -.3, 1.1, 1.8, 2.8, 4.6, 6.1, 8, 9.3, 10, 8, 6.2, 4.9, 2.7, 2.6, 2.5, 2.2, 2.2].map((v, k) => [2019 + k / 4, v]));
const TAUX_BCE = serie([[2019, -.4], [2019.71, -.5], [2022.57, 0], [2022.7, .75], [2022.84, 1.5], [2022.97, 2], [2023.1, 2.5], [2023.22, 3], [2023.36, 3.25],
  [2023.47, 3.5], [2023.59, 3.75], [2023.72, 4], [2024.45, 3.75], [2024.72, 3.5], [2024.81, 3.25], [2024.96, 3]], true);
// Grèce et Allemagne, 2007-2014 : taux à 10 ans en moyenne annuelle (OCDE), PIB réel (Eurostat, indice 100 en 2008), dette publique en % du PIB (FMI).
const GR10 = annuelle(2007, [4.5, 4.8, 5.2, 9.1, 15.7, 22.5, 10.1, 6.9]);
const DE10 = annuelle(2007, [4.2, 4, 3.2, 2.7, 2.6, 1.5, 1.6, 1.2]);
const PIB_GR = annuelle(2007, [100, 100, 96, 90, 82, 75, 73, 74]);
const DETTE_GR = annuelle(2007, [105, 111, 128, 148, 175, 164, 181, 183]);
// États-Unis, crise de 2008 : prix des logements (S&P Case-Shiller national, 100 en janvier 2000, moyenne annuelle),
// taux cible des fonds fédéraux (Réserve fédérale, dates des décisions ; 0,25 = haut de la fourchette 0-0,25 %) et taux de chômage, moyenne par trimestre (BLS).
const LOGEMENTS = annuelle(2000, [105, 113, 122, 134, 150, 172, 183, 180, 164, 149, 145, 139, 141, 155]);
const FED_2008 = serie([[2004, 1], [2004.5, 1.25], [2004.61, 1.5], [2004.72, 1.75], [2004.86, 2], [2004.95, 2.25], [2005.09, 2.5], [2005.22, 2.75], [2005.34, 3], [2005.5, 3.25],
  [2005.61, 3.5], [2005.72, 3.75], [2005.83, 4], [2005.95, 4.25], [2006.08, 4.5], [2006.24, 4.75], [2006.36, 5], [2006.49, 5.25], [2007.72, 4.75], [2007.83, 4.5], [2007.95, 4.25],
  [2008.06, 3.5], [2008.08, 3], [2008.21, 2.25], [2008.33, 2], [2008.77, 1.5], [2008.83, 1], [2008.96, .25]], true);
const CHOMAGE_2008 = serie([5.7, 5.6, 5.4, 5.4, 5.3, 5.1, 5, 5, 4.7, 4.6, 4.6, 4.4, 4.5, 4.5, 4.7, 4.8, 5, 5.3, 6, 6.9, 8.3, 9.3, 9.6, 9.9, 9.8, 9.6, 9.5, 9.5].map((v, k) => [2004 + k / 4, v]));
// États-Unis, 1970-1986, moyennes annuelles : inflation (indice des prix à la consommation, BLS), chômage (BLS), taux des fonds fédéraux (Réserve fédérale).
const INFL_US = annuelle(1970, [5.9, 4.2, 3.3, 6.3, 11, 9.1, 5.8, 6.5, 7.6, 11.3, 13.5, 10.4, 6.2, 3.2, 4.4, 3.5, 1.9]);
const CHOMAGE_US = annuelle(1970, [5, 6, 5.6, 4.9, 5.6, 8.5, 7.7, 7.1, 6.1, 5.9, 7.2, 7.6, 9.7, 9.6, 7.5, 7.2, 7]);
const FED_70 = annuelle(1970, [7.2, 4.7, 4.4, 8.7, 10.5, 5.8, 5.1, 5.5, 7.9, 11.2, 13.4, 16.4, 12.3, 9.1, 10.2, 8.1, 6.8]);
// France, 2019-2025 : déficit et dette publics en % du PIB (Insee, au sens de Maastricht), taux des obligations d'État à 10 ans en moyenne annuelle (OCDE).
const DEFICIT_FR = annuelle(2019, [2.4, 8.9, 6.6, 4.7, 5.4, 5.8, 5.1]);
const DETTE_FR = annuelle(2019, [98, 114.9, 112.8, 111.4, 109.5, 112.6, 115.7]);
const OAT = annuelle(2019, [.13, -.15, .01, 1.7, 2.99, 2.97, 3.37]);

const D = {
  j1: doc('Document 1. Le taux directeur de la Banque du Japon, 1995-2026', "Graphique redessiné d'après Banque du Japon", [1995, 2026.5], [-.2, 1.1],
    [{ f: BOJ, nom: 'taux directeur', nomEn: .62 }], { point: { x: 2025.5, pas: .25 }, quand: trim }),
  j2: doc("Document 2. Le taux des obligations d'État japonaises à 10 ans, novembre 2024 à février 2026", "Graphique redessiné d'après Investing", [0, 15.25], [0, 2.6],
    [{ f: JGB, nom: 'taux à 10 ans', nomEn: .82 }], { point: { x: 14.75, pas: .25 }, quand: jour24, etiX: mois24 }),
  b1: doc("Document 1. L'inflation dans la zone euro, 2019-2024 (hausse des prix sur un an)", "D'après Eurostat", [2019, 2025], [-1, 11],
    [{ f: INFL_EURO, nom: 'inflation', nomEn: .5 }], { point: { x: 2022.75, pas: .25, max: 2024.75 }, quand: trim }),
  b2: doc('Document 2. Le taux directeur de la BCE (facilité de dépôt), 2019-2024', "D'après Banque centrale européenne", [2019, 2025], [-1, 5],
    [{ f: TAUX_BCE, nom: 'taux directeur', nomEn: .5 }], { point: { x: 2023.75, pas: .25 }, quand: trim }),
  b12: doc('Documents 1 et 2 réunis. Inflation et taux directeur dans la zone euro, 2019-2024', "D'après Eurostat et Banque centrale européenne", [2019, 2025], [-1, 11],
    [{ f: INFL_EURO, nom: 'inflation', nomEn: .5 }, { f: TAUX_BCE, nom: 'taux directeur', nomEn: .98, pointille: true }], { point: { x: 2022.75, pas: .25, max: 2024.75 }, quand: trim }),
  g1: doc("Document 1. Le taux des obligations d'État à 10 ans, Grèce et Allemagne, 2007-2014 (moyenne annuelle)", "D'après OCDE", [2007, 2014], [0, 24],
    [{ f: GR10, nom: 'Grèce', nomEn: .62 }, { f: DE10, nom: 'Allemagne', nomEn: .5, pointille: true }], { point: { x: 2012 } }),
  g2: doc('Document 2. Grèce, 2007-2014 : PIB réel (indice 100 en 2008) et dette publique (en % du PIB)', "D'après Eurostat et FMI", [2007, 2014], [60, 200],
    [{ f: DETTE_GR, nom: 'dette publique', unite: ' % du PIB', nomEn: .6 }, { f: PIB_GR, nom: 'PIB réel', unite: '', nomEn: .6, pointille: true }], { point: { x: 2013 }, axes: ['', ''] }),
  c1: doc('Document 1. Le prix des logements aux États-Unis, 2000-2013 (indice, 100 en janvier 2000)', "D'après S&P Case-Shiller", [2000, 2013], [90, 200],
    [{ f: LOGEMENTS, nom: 'prix des logements', unite: '', nomEn: .86, nomDessous: true }], { point: { x: 2006 }, axes: ['', 'indice'] }),
  c2: doc('Document 2. États-Unis, 2004-2010 : taux directeur de la Fed et taux de chômage', "D'après Réserve fédérale et BLS (Bureau of Labor Statistics)", [2004, 2010.75], [0, 10.5],
    [{ f: FED_2008, nom: 'taux directeur', nomEn: .2 }, { f: CHOMAGE_2008, nom: 'chômage', nomEn: .98, pointille: true }], { point: { x: 2009, pas: .25 }, quand: trim }),
  s1: doc('Document 1. Inflation et chômage aux États-Unis, 1970-1986 (moyenne annuelle)', "D'après BLS (Bureau of Labor Statistics)", [1970, 1986], [0, 15],
    [{ f: INFL_US, nom: 'inflation', nomEn: .6 }, { f: CHOMAGE_US, nom: 'chômage', nomEn: .98, pointille: true }], { point: { x: 1980 } }),
  s2: doc('Document 2. Le taux directeur de la Fed (taux des fonds fédéraux), 1970-1986, moyenne annuelle', "D'après Réserve fédérale", [1970, 1986], [0, 18],
    [{ f: FED_70, nom: 'taux directeur', nomEn: .6 }], { point: { x: 1981 } }),
  f1: doc('Document 1. Le déficit public de la France, 2019-2025 (en % du PIB)', "D'après Insee", [2019, 2025], [0, 10],
    [{ f: DEFICIT_FR, nom: 'déficit public', unite: ' % du PIB', nomEn: .8 }], { point: { x: 2024 } }),
  f2: doc('Document 2. La dette publique de la France, 2019-2025 (en % du PIB)', "D'après Insee", [2019, 2025], [90, 120],
    [{ f: DETTE_FR, nom: 'dette publique', unite: ' % du PIB', nomEn: .7, nomDessous: true }], { point: { x: 2025 } }),
  f3: doc("Document 3. Le taux des obligations de l'État français à 10 ans, 2019-2025 (moyenne annuelle)", "D'après OCDE", [2019, 2025], [-.5, 4],
    [{ f: OAT, nom: 'taux à 10 ans', nomEn: .9 }], { point: { x: 2025 } }),
};
// Rappel des documents en quelques lignes, pour la question de conclusion d'un dossier.
const rappel = (...docs) => ({ type: 'schema', forme: 'colonnes', titre: 'Les documents du dossier en bref', items: docs.map(([nom, ...points]) => ({ nom, points })) });
// L'ouverture d'un dossier : ses documents à droite, ses trois questions dans le texte.
const sommaire = (...docs) => ({ type: 'schema', forme: 'etapes', titre: 'Les documents du sujet', items: docs.map(([nom, detail]) => ({ nom, detail })) });
const enonces = cle => `<ol>${Q[cle].map(q => `<li>${q}</li>`).join('')}</ol>`;

/* ---------- Les questions de chaque dossier (celles du Japon sont celles du prof, mot pour mot) ---------- */
const Q = {
  japon: [
    r`Expliquez quelle était la politique monétaire menée par la Banque du Japon depuis 15 ans et le changement brutal depuis 2025. Expliquez les causes et les mécanismes de manière synthétique.`,
    r`Expliquez pourquoi le taux à 10 ans japonais remonte fortement depuis 1 an notamment et quelles peuvent être les conséquences pour l'économie japonaise`,
    r`Concluez sur le dilemme dans lequel se trouve la Banque du Japon dans la situation actuelle et notamment au vu de la politique budgétaire menée par le gouvernement Japonais.`,
  ],
  bce: [
    r`Décrivez la politique monétaire menée par la Banque centrale européenne de 2019 à 2021, puis le changement opéré à partir de juillet 2022. Expliquez-en les causes et les mécanismes de manière synthétique.`,
    r`Expliquez par quels canaux la hausse du taux directeur agit sur l'inflation et quelles peuvent en être les conséquences pour l'économie de la zone euro.`,
    r`Concluez sur le dilemme de la BCE face à une inflation venue d'abord d'un choc d'offre, dans une zone monétaire commune.`,
  ],
  grece: [
    r`Décrivez la politique budgétaire menée en Grèce à partir de 2010 et expliquez pourquoi le gouvernement y a été contraint.`,
    r`Expliquez par quel mécanisme cette politique a aggravé la récession et pourquoi le ratio dette-PIB a continué de monter.`,
    r`Concluez sur le dilemme d'un État très endetté en pleine récession, en tenant compte de l'appartenance de la Grèce à la zone euro.`,
  ],
  crise: [
    r`Décrivez la politique monétaire menée par la Réserve fédérale américaine (Fed) entre 2004 et 2008 et expliquez les causes de son retournement.`,
    r`Expliquez comment la baisse des prix des logements a provoqué une crise bancaire, puis une récession. Appuyez-vous sur la notion de levier.`,
    r`Concluez sur le dilemme des autorités américaines fin 2008 : faut-il sauver les banques et relancer l'économie, et à quel prix ?`,
  ],
  stag: [
    r`Expliquez pourquoi, dans les années 1970, l'inflation et le chômage augmentent en même temps aux États-Unis. Présentez les causes et les mécanismes de manière synthétique.`,
    r`Décrivez la politique menée par la Réserve fédérale (Fed) à partir de 1979 et expliquez ses conséquences sur l'inflation et sur le chômage.`,
    r`Concluez sur le dilemme d'une banque centrale face à un choc pétrolier et sur ce que cet épisode a changé dans la conduite de la politique monétaire.`,
  ],
  france: [
    r`Décrivez l'évolution du déficit et de la dette publics de la France depuis 2019 et expliquez-en les causes.`,
    r`Expliquez pourquoi le taux à 10 ans de l'État français remonte depuis 2022 et quelles en sont les conséquences pour les finances publiques et pour l'économie.`,
    r`Concluez sur le dilemme du gouvernement français : réduire vite le déficit ou préserver la croissance ? Tenez compte de l'appartenance de la France à la zone euro.`,
  ],
};
// Énoncé d'une question ouverte : d'où elle vient, puis la question telle quelle.
const sujet = (cle, k, origine) => `<b>${origine}, question ${k + 1} sur 3.</b> ${Q[cle][k]}`;

export default {
  id: 'sujets',
  nom: 'Sujets type partiel',
  quoi: "La partie ouverte du partiel : des documents d'actualité, puis trois questions rédigées. Une annale du prof et cinq dossiers pour s'entraîner.",
  figure: 'entonnoir',
  notions: [
    /* ------------------------------------------------------------------ */
    {
      id: 'methode', nom: 'La méthode',
      etapes: [
        { titre: 'À quoi ressemble la partie ouverte',
          texte: r`<p class="idee">Un tiers de la note se joue sur une étude de documents : deux ou trois documents d'actualité, puis trois questions à rédiger, sans document de cours ni calculatrice.</p>
            <p>L'annale donnée par ton prof (la Banque du Japon, notion suivante) suit une progression que tu retrouveras dans tous les dossiers de ce chapitre.</p>
            <div class="regle"><b>Ce qui est noté.</b> Pas ta connaissance du Japon, mais ta capacité à lire un document et à l'expliquer avec les mécanismes du cours, en peu de lignes.</div>
            <p class="note">Les consignes de l'annale disent « de manière synthétique » : vise 6 à 10 lignes par question, pas une page.</p>`,
          visuel: { type: 'schema', forme: 'etapes', titre: 'La progression des trois questions', items: [
            { nom: r`Question 1 : décrire et expliquer une politique`, detail: r`Quelle politique a été menée, quel changement, pour quelles causes et par quels mécanismes. Tu pars du document 1.` },
            { nom: r`Question 2 : un mécanisme et ses conséquences`, detail: r`Pourquoi une variable bouge (un taux, l'inflation, le chômage) et ce que cela change pour l'économie. Tu pars du document 2.` },
            { nom: r`Question 3 : conclure sur un dilemme`, detail: r`Tu croises tous les documents : deux objectifs qu'on ne peut pas atteindre ensemble, et ce que chaque choix coûte.` },
          ] } },
        { titre: 'Lire un document en quatre questions',
          texte: r`<p class="idee">Avant d'expliquer, décris. Une phrase de constat chiffrée ouvre chaque réponse.</p>`,
          lignes: [
            [r`<b>Que mesure-t-il ?</b> Un taux ou un niveau, du nominal ou du réel, et dans quelle unité. Un taux directeur n'est pas un taux à 10 ans, un déficit n'est pas une dette.`, ''],
            [r`<b>Qui décide de cette variable ?</b> La banque centrale (taux directeur), le gouvernement (budget), ou le marché (taux à 10 ans, taux de change).`, ''],
            [r`<b>Quelle période, quelles phases ?</b> Découpe la courbe en deux ou trois temps et donne une valeur par temps.`, ''],
            [r`<b>Où est la rupture ?</b> La date où la courbe change de sens ou de rythme. C'est presque toujours elle que la question te demande d'expliquer.`, ''],
          ],
          visuel: { type: 'schema', forme: 'colonnes', titre: 'Un constat réussi, un constat raté', items: [
            { nom: 'Réussi', points: [r`« De 2016 à début 2024, le taux directeur reste à −0,1 %, puis il remonte en quatre étapes jusqu'à 0,75 % fin 2025. »`, 'La variable est nommée', 'Deux phases, deux valeurs', 'La rupture est datée'] },
            { nom: 'Raté', points: [r`« On voit que la courbe est basse puis qu'elle monte beaucoup. »`, 'Aucune variable', 'Aucun chiffre', 'Aucune date'] },
          ] } },
        { titre: 'Nommer le mécanisme du cours',
          texte: r`<p class="idee">Chaque document appelle un morceau précis du cours. Reconnais-le, puis emploie ses mots.</p>
            <p>Le correcteur cherche les termes du cours : taux d'intérêt réel, plancher zéro, demande agrégée, multiplicateur, écart de négociation, inflation anticipée, ratio de levier, crise de la dette.</p>
            <p class="note">Si le document contient une idée absente du cours, une phrase simple suffit. Dans ce chapitre, ces passages sont signalés « hors cours, pour comprendre le document ».</p>`,
          visuel: { type: 'schema', forme: 'etapes', titre: 'Ce que tu vois, ce que tu mobilises', items: [
            { nom: r`Un taux directeur qui bouge`, detail: r`Unité 15 : politique monétaire, taux nominal et taux réel, quatre canaux de transmission, plancher zéro, quantitative easing, ciblage de l'inflation.` },
            { nom: r`Inflation et chômage`, detail: r`Unité 15 : courbe de Phillips, écart de négociation, inflation anticipée, choc d'offre ou choc de demande, coût de la désinflation.` },
            { nom: r`Un budget, un déficit, une dette`, detail: r`Unité 14 : stimulus fiscal ou austérité, multiplicateur, stabilisateurs automatiques, déficit (flux) et dette (stock), ratio dette-PIB, crise de la dette.` },
            { nom: r`Un taux à 10 ans, des obligations`, detail: r`Unités 10 et 14 : l'État emprunte en vendant des obligations. Quand leur prix baisse, leur taux monte. Des prêteurs inquiets exigent un taux plus élevé.` },
            { nom: r`Des banques en difficulté`, detail: r`Unité 10 : bilan, capitaux propres, ratio de levier, insolvabilité, risque de liquidité, ruée bancaire.` },
            { nom: r`Une monnaie qui monte ou qui baisse`, detail: r`Unité 15 : canal du taux de change. Baisse du taux d'intérêt, dépréciation, exportations nettes en hausse, importations plus chères.` },
          ] } },
        { titre: 'Enchaîner : constat, cause, mécanisme, conséquence',
          texte: r`<p class="idee">Une réponse synthétique est une chaîne. Chaque phrase fait avancer d'un maillon, avec un terme du cours.</p>
            <div class="regle"><b>Constat</b> (un chiffre du document) $\rightarrow$ <b>cause</b> (pourquoi la politique change) $\rightarrow$ <b>mécanisme</b> (par où ça passe) $\rightarrow$ <b>conséquence</b> (ce que ça donne).</div>`,
          lignes: [
            [r`Constat : « Le taux directeur passe de −0,5 % à 4 % entre juillet 2022 et septembre 2023. »`, ''],
            [r`Cause : « L'inflation atteint 10 %, cinq fois la cible de 2 %. »`, ''],
            [r`Mécanisme : « La hausse du taux renchérit le crédit : l'investissement et la consommation reculent, donc la demande agrégée. »`, ''],
            [r`Conséquence : « L'emploi ralentit, l'écart de négociation se réduit et l'inflation revient vers 2 %, au prix d'une croissance très faible. »`, ''],
          ] },
        { titre: 'Conclure sur un dilemme',
          texte: r`<p class="idee">La question 3 commence par « Concluez ». Elle attend un arbitrage : deux choix possibles, chacun avec son coût.</p>
            <div class="regle"><b>Le moule.</b> Si la banque centrale (ou le gouvernement) fait A, elle obtient X mais risque Y. Si elle fait B, elle évite Y mais renonce à X. Le document 3 aggrave ou allège ce choix. Donc…</div>
            <ul><li>Nomme les <b>deux objectifs</b> qui s'opposent (par exemple : stabilité des prix contre soutien à l'activité, ou réduction de la dette contre croissance).</li>
            <li>Fais intervenir <b>l'autre politique</b> : la politique budgétaire face à la banque centrale, ou l'inverse. C'est le policy mix.</li>
            <li>Termine par une <b>phrase de bilan</b> : ce que l'institution fait en pratique, et à quelle condition elle s'en sort.</li></ul>
            <div class="piege"><b>Piège.</b> Ne récite pas le cours et ne recopie pas tes deux premières réponses. La conclusion met en balance, elle ne décrit plus.</div>` },
        { titre: 'Six confusions qui coûtent des points',
          texte: r`<ul><li><b>Niveau et taux.</b> Une inflation qui passe de 10 % à 3 % est une désinflation : les prix montent encore.</li>
            <li><b>Nominal et réel.</b> Un taux directeur de 0,75 % avec 3 % d'inflation donne un taux réel négatif : la politique reste accommodante.</li>
            <li><b>Taux directeur et taux à 10 ans.</b> Le premier est fixé par la banque centrale, le second par le marché des obligations.</li>
            <li><b>Déficit et dette.</b> Le déficit est un flux annuel, la dette un stock. Réduire le déficit ne réduit pas la dette.</li>
            <li><b>Banque centrale et gouvernement.</b> La politique monétaire n'est pas la politique budgétaire, et elles peuvent tirer en sens contraire.</li>
            <li><b>Point et pour cent.</b> De 2 % à 4 %, un taux gagne 2 points de pourcentage, pas 2 %.</li></ul>` },
        { titre: 'À toi',
          question: { enonce: r`Une question demande : « Expliquez les causes et les mécanismes de manière synthétique. » Quelle réponse est construite comme il faut ?`,
            choix: [r`Une phrase de constat chiffrée, puis la cause, puis le mécanisme du cours et sa conséquence`, r`Un rappel complet du chapitre sur la politique monétaire, puis une phrase sur le document`, r`Une description détaillée de la courbe, année par année, sans explication`], bonne: 0,
            pourquoi: [r`C'est la chaîne constat, cause, mécanisme, conséquence : 6 à 10 lignes, avec les mots du cours.`, r`Réciter le cours ne répond pas à la question : le document doit ouvrir la réponse et le cours doit l'expliquer.`, r`Décrire ne suffit pas : la question demande des causes et des mécanismes. Le constat ne prend qu'une phrase.`] } },
      ],
      formules: [
        { titre: 'Lire un document', quand: 'Que mesure-t-il (taux ou niveau, nominal ou réel) ? Qui décide de cette variable ? Quelles phases ? Où est la rupture ?', mots: 'méthode document graphique sujet partiel question ouverte' },
        { titre: 'La chaîne d\'une réponse', quand: 'Constat chiffré, cause, mécanisme du cours, conséquence. 6 à 10 lignes, un terme du cours par phrase.', mots: 'méthode synthétique rédiger sujet partiel question ouverte' },
        { titre: 'Conclure sur un dilemme', quand: 'Si A : on obtient X mais on risque Y. Si B : on évite Y mais on renonce à X. Faire intervenir l\'autre politique (policy mix), finir par un bilan.', mots: 'méthode conclusion arbitrage sujet partiel' },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'japon', nom: 'Annale : la Banque du Japon',
      etapes: [
        { titre: "L'annale du prof : trois documents, trois questions",
          texte: r`<p class="idee">Ce dossier est la partie ouverte d'une annale de ton prof. Les trois questions sont recopiées mot pour mot.</p>
            ${enonces('japon')}
            <p>Clique sur chaque document pour lire ce qu'il contient. Les écrans suivants les reprennent un par un, puis rappellent le cours à mobiliser.</p>
            ${sources(`Le site étant public, les images de presse ne sont pas reproduites : les deux courbes sont redessinées à partir des originaux (d'après Banque du Japon, graphique publié par Mediapart, et d'après Investing, graphique publié par BFM Business), et le titre de presse du document 3 est résumé.`)}`,
          visuel: sommaire(
            ['Document 1', r`L'évolution du taux directeur de la Banque du Japon, de 1995 à début 2026 (source : Banque du Japon).`],
            ['Document 2', r`Le taux des obligations d'État japonaises à 10 ans, de novembre 2024 à février 2026. Le titre du graphique annonce un niveau record en janvier 2026 (source : Investing).`],
            ['Document 3', r`Un titre de presse : pour 2026, Tokyo adopte un budget record de 664 milliards d'euros, entre relance sociale, hausse des dépenses militaires et tensions sur le yen. Le chapeau ajoute une dette élevée et des tensions sur les marchés.`],
          ) },
        { titre: 'Document 1 : trente ans de taux directeur',
          texte: r`<p class="idee">Le document mesure le taux directeur : un taux nominal à court terme, fixé par la banque centrale. Fais glisser le point pour lire les valeurs.</p>
            <ul><li><b>1995-2010 :</b> le taux ne dépasse plus 0,5 %. Deux tentatives de hausse (2000, puis 2006-2007) sont vite abandonnées.</li>
            <li><b>2010-début 2024 :</b> 0 %, puis −0,1 % à partir de 2016. C'est « la politique menée depuis 15 ans » de la question 1.</li>
            <li><b>Depuis 2024 :</b> quatre hausses, jusqu'à 0,5 % en janvier 2025 et 0,75 % fin 2025, le niveau le plus élevé depuis 1995. C'est le « changement brutal ».</li></ul>
            <div class="piege"><b>Piège.</b> 0,75 % reste un taux très bas. Avec une inflation d'environ 3 % en 2025, le taux d'intérêt réel est encore négatif. Le changement est brutal par rapport à quinze ans de taux nul, pas dans l'absolu.</div>
            <p class="note">Le document s'arrête début 2026. Depuis, la Banque du Japon a encore relevé son taux : 1 % en juin 2026, puis 1,25 % en septembre 2026 (communiqués de la Banque du Japon). Sa réunion suivante se termine le 18 décembre, après ton partiel. Le raisonnement reste le même : réponds avec les chiffres du document qu'on te donne.</p>`,
          visuel: D.j1 },
        { titre: 'Document 2 : le taux à 10 ans',
          texte: r`<p class="idee">Autre taux, autre décideur. Le taux à 10 ans est le rendement des obligations que l'État vend pour emprunter sur dix ans. C'est le marché qui le fixe.</p>
            <div class="regle"><b>Rappel du cours (quantitative easing).</b> Quand le prix des obligations monte, leur taux baisse. Et inversement : si les obligations sont moins demandées ou plus nombreuses, leur prix baisse et leur taux monte.</div>
            <ul><li>Le taux passe d'environ 0,95 % en novembre 2024 à plus de 2,3 % en janvier 2026 : il a plus que doublé en quatorze mois.</li>
            <li>La hausse accélère à partir de novembre 2025 : environ 1,65 % le 1er novembre, plus de 2,3 % après le 20 janvier.</li>
            <li>Le creux d'avril 2025 (1,15 %) est un accident passager, il ne change pas la tendance.</li></ul>
            <p class="note">Hors cours, pour comprendre le document : en avril 2025, l'annonce de droits de douane américains inquiète les marchés, les investisseurs se réfugient quelques jours dans les obligations d'État, ce qui fait monter leur prix et baisser leur taux. Quant au « record » du titre, il vaut pour la période récente : c'est le plus haut depuis la fin des années 1990. Avant, les taux japonais étaient bien plus élevés.</p>`,
          visuel: D.j2 },
        { titre: 'Document 3 : un budget record',
          texte: r`<p class="idee">Le troisième document n'est qu'un titre de presse. Il suffit pourtant à faire entrer la politique budgétaire dans le sujet.</p>
            <p>Traduis chaque mot du titre dans le vocabulaire de l'unité 14. C'est ce que demande la question 3 : « au vu de la politique budgétaire menée par le gouvernement ».</p>
            <p class="note">Repère utile, absent des documents : la dette publique du Japon dépasse deux fois son PIB (entre 230 et 240 % ces dernières années, d'après le FMI), le ratio le plus élevé des grandes économies.</p>`,
          visuel: { type: 'schema', forme: 'colonnes', titre: 'Du titre de presse au cours', items: [
            { nom: 'Ce que dit le document', points: ['Un budget record : 664 milliards d\'euros pour 2026', 'De la relance sociale et une hausse des dépenses militaires', 'Une dette élevée', 'Des tensions sur le yen et sur les marchés'] },
            { nom: 'Ce que ça veut dire', points: [r`Les dépenses du gouvernement $G$ augmentent : politique budgétaire expansionniste`, 'La demande agrégée est soutenue, donc l\'inflation aussi', 'Plus de déficit : l\'État vend encore plus d\'obligations, la dette (un stock) grossit', 'Les prêteurs doutent : ils exigent des taux plus élevés, et le yen baisse'] },
          ] } },
        { titre: 'Le cours à mobiliser',
          texte: r`<p class="idee">Six morceaux du cours suffisent pour les trois questions. Clique sur chacun.</p>
            <p class="note"><b>Hors cours, pour comprendre le document.</b> 1. Le cours dit que le taux nominal ne peut pas être négatif. En pratique, quelques banques centrales (Japon, BCE) sont descendues un peu sous zéro en faisant payer aux banques une partie de leurs réserves : le plancher est légèrement négatif, mais il existe. 2. De 2016 à 2024, la Banque du Japon a aussi plafonné le taux à 10 ans autour de 0 % en achetant autant d'obligations que nécessaire (le « contrôle de la courbe des taux »). 3. Un taux à 10 ans reflète les taux courts attendus pour les dix ans à venir (donc aussi l'inflation attendue), plus un supplément pour le risque.</p>`,
          visuel: { type: 'schema', forme: 'etapes', titre: 'Les mécanismes utiles', items: [
            { nom: r`La déflation et le taux réel`, detail: r`Le cours cite le Japon de 1995 à 2015 : les prix baissent, les ménages reportent leurs achats, le poids réel des dettes augmente. Comme $r = i - \pi^{e}$, le taux réel reste élevé même avec un taux nominal nul.` },
            { nom: r`Le plancher zéro et le quantitative easing`, detail: r`Le taux directeur bute sur zéro. La banque centrale achète alors des obligations : leur prix monte, leur taux baisse, les dépenses repartent. Effet positif mais faible.` },
            { nom: r`La hausse du taux et ses canaux`, detail: r`Monter le taux directeur renchérit le crédit, fait baisser le prix des actifs, pèse sur la confiance et apprécie la monnaie : la demande agrégée ralentit, puis l'inflation.` },
            { nom: r`Le canal du taux de change`, detail: r`Des taux très bas rendent les actifs japonais peu attractifs : le yen se déprécie. Les exportations y gagnent, mais les importations (énergie, alimentation) coûtent plus cher : c'est de l'inflation importée.` },
            { nom: r`Le budget, le déficit, la dette`, detail: r`Un stimulus fiscal soutient la demande agrégée mais creuse le déficit. L'État vend des obligations. Si les prêteurs doutent, ils exigent des taux plus élevés : c'est le début d'une crise de la dette.` },
            { nom: r`Le policy mix et l'indépendance`, detail: r`Politique monétaire et politique budgétaire se combinent. Une banque centrale indépendante garde l'inflation anticipée près de la cible de 2 %, même quand le gouvernement préférerait des taux bas.` },
          ] } },
        { titre: 'Le plan des trois réponses',
          texte: r`<p class="idee">Écris d'abord ta réponse à chaque question dans l'entraînement, puis compare avec la réponse modèle. Voici seulement l'ossature.</p>`,
          lignes: [
            [r`<b>Question 1, avant :</b> taux à 0 % puis −0,1 % pendant quinze ans, et achats massifs d'obligations. Cause : la déflation. Mécanisme : baisser le taux réel pour relancer la demande agrégée, malgré le plancher zéro.`, ''],
            [r`<b>Question 1, depuis 2025 :</b> remontée rapide jusqu'à 0,75 %. Cause : l'inflation dépasse la cible de 2 %. Mécanisme : freiner la demande agrégée, soutenir le yen, garder les anticipations près de la cible.`, ''],
            [r`<b>Question 2, les causes :</b> hausse du taux directeur et hausses attendues, moins d'achats d'obligations par la banque centrale, inflation anticipée plus forte, budget record qui multiplie les émissions.`, ''],
            [r`<b>Question 2, les conséquences :</b> crédit plus cher, pertes pour ceux qui détiennent des obligations, charge d'intérêts de l'État en hausse. Des taux plus élevés devraient soutenir le yen, mais le document 3 signale des tensions.`, ''],
            [r`<b>Question 3 :</b> monter les taux contre l'inflation alourdit la dette et freine l'activité. Ne pas les monter laisse filer l'inflation et le yen. Le budget expansionniste tire en sens contraire de la banque centrale.`, ''],
          ],
          visuel: false },
        { titre: 'À toi',
          question: { enonce: r`Quelle phrase résume correctement « la politique monétaire menée depuis 15 ans » par la Banque du Japon ?`,
            choix: [r`Un taux directeur nul puis légèrement négatif et des achats massifs d'obligations, pour sortir de la déflation`, r`Un taux directeur élevé pour faire baisser une inflation trop forte`, r`Des hausses d'impôts et des baisses de dépenses publiques pour réduire la dette`], bonne: 0,
            pourquoi: [r`C'est une politique monétaire très expansionniste : taux au plancher zéro et quantitative easing, pour faire remonter l'inflation vers 2 %.`, r`C'est l'inverse : pendant quinze ans, le problème du Japon est une inflation trop faible, voire négative. La hausse des taux ne commence qu'en 2024.`, r`Tu décris une politique budgétaire d'austérité, menée par le gouvernement. La question porte sur la banque centrale, donc sur le taux directeur.`] },
          visuel: D.j1 },
      ],
      formules: [
        { titre: 'Annale Japon : la chaîne', quand: "Déflation, taux à 0 % puis −0,1 % et achats d'obligations (2010-2024). Retour de l'inflation, hausses jusqu'à 0,75 % fin 2025. Taux à 10 ans de 1 % à plus de 2,3 %. Budget record : la politique budgétaire tire en sens contraire.", mots: 'Japon annale Banque du Japon taux directeur taux à 10 ans yen sujet partiel' },
        { titre: 'Prix et taux d\'une obligation', quand: "Ils varient en sens inverse. Obligations moins demandées ou plus nombreuses : leur prix baisse, leur taux monte. Le taux à 10 ans est fixé par le marché, pas par la banque centrale.", mots: 'obligation rendement taux long 10 ans marché sujet partiel' },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'bce', nom: 'Dossier : BCE et inflation',
      etapes: [
        { titre: "Le sujet : la BCE face au retour de l'inflation",
          texte: r`<p class="idee">Même format que l'annale : deux courbes, quelques repères, trois questions. Cette fois la banque centrale monte ses taux très vite.</p>
            ${enonces('bce')}${sources(ENTRAINEMENT)}`,
          visuel: sommaire(
            ['Document 1', r`L'inflation dans la zone euro de 2019 à 2024 : hausse des prix sur un an, moyenne par trimestre (d'après Eurostat).`],
            ['Document 2', r`Le taux directeur de la Banque centrale européenne de 2019 à 2024 (taux de la facilité de dépôt, d'après BCE).`],
            ['Document 3', r`Repères. La BCE vise une inflation de 2 % à moyen terme. En 2022, après l'invasion de l'Ukraine, les prix du gaz et du pétrole importés flambent. Le chômage de la zone euro reste proche de 6,5 %, son niveau le plus bas depuis la création de l'euro.`],
          ) },
        { titre: "Document 1 : l'inflation de la zone euro",
          texte: r`<p class="idee">Le document mesure un taux : la hausse des prix sur un an. Repère d'abord la cible de 2 %, puis compte les phases.</p>
            <ul><li><b>2019-2020 :</b> l'inflation est sous la cible, et même légèrement négative fin 2020 (−0,3 %).</li>
            <li><b>2021 :</b> elle remonte quand l'économie rouvre après le Covid : 4,6 % au dernier trimestre.</li>
            <li><b>2022 :</b> elle atteint environ 10 % au dernier trimestre (10,6 % en octobre), cinq fois la cible.</li>
            <li><b>2023-2024 :</b> elle reflue : 2,7 % fin 2023, environ 2,2 % fin 2024.</li></ul>
            <div class="piege"><b>Piège.</b> De 10 % à 2 %, c'est une désinflation : les prix continuent de monter, seulement moins vite. Ils ne sont pas revenus à leur niveau de 2021.</div>`,
          visuel: D.b1 },
        { titre: 'Document 2 : le taux directeur de la BCE',
          texte: r`<p class="idee">Dix hausses d'affilée : de −0,5 % en juillet 2022 à 4 % en septembre 2023, soit 4,5 points de pourcentage en quatorze mois.</p>
            <ul><li><b>Jusqu'en juillet 2022 :</b> le taux est négatif (il l'est depuis 2014) et la BCE achète des obligations : politique très expansionniste.</li>
            <li><b>Juillet 2022 à septembre 2023 :</b> la remontée la plus rapide depuis la création de l'euro.</li>
            <li><b>À partir de juin 2024 :</b> premières baisses, 3 % fin 2024.</li></ul>
            <p>Compare les dates des deux documents : la BCE commence à monter son taux quand l'inflation est déjà proche de 9 %. Fin 2022, avec un taux de 2 % et 10 % d'inflation, le taux d'intérêt réel est encore très négatif.</p>
            <p class="note">Hors cours, pour comprendre le document : la BCE a trois taux directeurs. Celui du document, le taux de la facilité de dépôt, rémunère l'argent que les banques laissent à la BCE. C'est lui qui guide les taux du marché monétaire.</p>`,
          visuel: D.b2 },
        { titre: 'Le cours à mobiliser',
          texte: r`<p class="idee">Tout vient de l'unité 15 : un choc d'offre, des anticipations à tenir, une banque centrale qui cible l'inflation.</p>
            <p>L'inflation de 2022 est d'abord un <b>choc d'offre</b> (l'énergie importée), pas un excès de demande. C'est ce qui rend la question 3 intéressante : la politique monétaire n'agit que sur la demande.</p>`,
          visuel: { type: 'schema', forme: 'etapes', titre: 'Les mécanismes utiles', items: [
            { nom: r`Le choc d'offre`, detail: r`L'énergie importée renchérit : les coûts des entreprises montent, elles relèvent leurs prix pour protéger leurs marges, le salaire réel baisse. La courbe des prix se déplace vers le bas.` },
            { nom: r`L'écart de négociation`, detail: r`Au niveau d'emploi de départ, le salaire de la courbe des salaires dépasse celui de la courbe des prix : l'écart de négociation est positif, l'inflation monte.` },
            { nom: r`Les anticipations`, detail: r`Si salariés et entreprises s'attendent à une inflation durable, la courbe de Phillips se déplace vers le haut : c'est la spirale salaires-prix.` },
            { nom: r`Le ciblage de l'inflation`, detail: r`Une banque centrale indépendante qui vise 2 % monte son taux quand l'inflation dépasse la cible. Son engagement garde l'inflation anticipée près de la cible.` },
            { nom: r`Les quatre canaux de transmission`, detail: r`Taux d'intérêt de marché, prix des actifs, perspectives de profits et confiance, taux de change. Tous agissent sur la demande agrégée, puis sur l'inflation.` },
            { nom: r`Le coût de la désinflation`, detail: r`Pour faire reculer l'inflation, il faut un écart de négociation négatif, donc un chômage au-dessus du taux stabilisant l'inflation pendant un temps.` },
            { nom: r`La zone monétaire commune`, detail: r`Un seul taux directeur pour tous les pays de la zone euro, alors que leur inflation, leur chômage et leur dette publique diffèrent.` },
          ] } },
        { titre: 'À toi',
          question: { enonce: r`En 2022, l'inflation de la zone euro vient d'abord de la hausse du prix de l'énergie importée. Dans le cours, c'est :`,
            choix: [r`un choc d'offre négatif : la courbe des prix descend et la courbe de Phillips se déplace vers le haut`, r`un choc de demande positif : un mouvement le long de la courbe de Phillips`, r`un choc de demande négatif : le chômage monte et l'inflation baisse`], bonne: 0,
            pourquoi: [r`C'est le mécanisme du choc pétrolier : les coûts montent, un écart de négociation positif apparaît, l'inflation augmente sans que la demande ait changé.`, r`Un choc de demande positif viendrait d'une hausse de la consommation, de l'investissement ou des exportations. Ici ce sont les coûts des entreprises qui montent.`, r`Un choc de demande négatif ferait baisser l'inflation. Or elle atteint 10 %.`] },
          visuel: D.b1 },
      ],
      formules: [
        { titre: 'Dossier BCE 2021-2023 : la chaîne', quand: "Choc d'offre (énergie importée), inflation à environ 10 % fin 2022. La BCE monte son taux de −0,5 % à 4 % en quatorze mois pour freiner la demande agrégée et tenir les anticipations. Désinflation vers 2 % en 2024, croissance très faible en 2023 (environ 0,5 %).", mots: 'BCE zone euro inflation 2022 taux directeur choc offre sujet partiel' },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'grece', nom: 'Dossier : austérité en Grèce',
      etapes: [
        { titre: "Le sujet : la Grèce, la dette et l'austérité",
          texte: r`<p class="idee">Un dossier de politique budgétaire : un État qui ne peut plus emprunter, une austérité en pleine récession, et une dette qui monte quand même.</p>
            ${enonces('grece')}${sources(ENTRAINEMENT)}`,
          visuel: sommaire(
            ['Document 1', r`Le taux des obligations d'État à 10 ans de la Grèce et de l'Allemagne, de 2007 à 2014, en moyenne annuelle (d'après OCDE).`],
            ['Document 2', r`Le PIB réel de la Grèce (indice 100 en 2008) et sa dette publique en % du PIB, de 2007 à 2014 (d'après Eurostat et FMI).`],
            ['Document 3', r`Repères. Le déficit public grec atteint environ 15 % du PIB en 2009. En mai 2010, la Grèce, membre de la zone euro, obtient un prêt de 110 milliards d'euros des autres pays de la zone euro et du FMI, en échange de baisses de dépenses publiques et de hausses d'impôts. Son taux de chômage passe d'environ 8 % en 2008 à plus de 27 % en 2013.`],
          ) },
        { titre: 'Document 1 : deux États, deux taux',
          texte: r`<p class="idee">L'écart entre les deux courbes mesure le risque de défaut que les prêteurs attribuent à la Grèce. C'est la définition d'une crise de la dette.</p>
            <ul><li><b>2007-2008 :</b> les deux taux sont presque égaux (4,5 % et 4,2 %). Les prêteurs jugent la dette grecque aussi sûre que la dette allemande.</li>
            <li><b>2010-2012 :</b> le taux grec s'envole : 9 %, puis près de 16 %, puis 22,5 % en moyenne en 2012.</li>
            <li><b>Dans le même temps,</b> le taux allemand tombe à 1,5 % : les prêteurs se réfugient vers la dette jugée sûre.</li>
            <li><b>2013-2014 :</b> le taux grec retombe à 10 %, puis 7 %.</li></ul>
            <p class="note">Hors cours, pour comprendre le document : les taux retombent après l'effacement d'une partie de la dette grecque par ses créanciers privés (2012) et après l'annonce, à l'été 2012, que la BCE est prête à acheter la dette des États de la zone euro en difficulté.</p>`,
          visuel: D.g1 },
        { titre: 'Document 2 : le PIB chute, la dette monte',
          texte: r`<p class="idee">Les deux courbes s'écartent : la production s'effondre et le poids de la dette augmente, alors que l'austérité devait le réduire.</p>
            <ul><li><b>PIB réel :</b> il perd environ 27 % entre 2008 et 2013 (indice 100, puis 73).</li>
            <li><b>Dette publique :</b> 111 % du PIB en 2008, 128 % en 2009, 175 % en 2011, plus de 180 % en 2013 et 2014.</li>
            <li>Le creux de 2012 (164 %) correspond à l'effacement d'une partie de la dette. Il ne dure pas.</li></ul>
            <div class="regle"><b>Un ratio est une course.</b> La dette est au numérateur, le PIB au dénominateur. Si le PIB s'effondre, le ratio monte même quand l'État emprunte moins.</div>`,
          visuel: D.g2 },
        { titre: 'Le cours à mobiliser',
          texte: r`<p class="idee">Tout vient de l'unité 14, plus une limite de l'unité 15 : un pays de la zone euro n'a pas de politique monétaire propre.</p>`,
          visuel: { type: 'schema', forme: 'etapes', titre: 'Les mécanismes utiles', items: [
            { nom: r`La crise de la dette`, detail: r`Les obligations de l'État sont jugées risquées. Les prêteurs exigent des taux plus élevés ou refusent de prêter. Un gouvernement qui ne peut plus emprunter est contraint à l'austérité, même en récession.` },
            { nom: r`La politique d'austérité`, detail: r`Réduire les dépenses du gouvernement ou augmenter les impôts pour améliorer le budget. En récession, elle renforce la récession en réduisant encore la demande agrégée.` },
            { nom: r`Le multiplicateur`, detail: r`La baisse totale de production dépasse la baisse initiale de dépense. Il est élevé en récession, quand des travailleurs et des machines sont inutilisés.` },
            { nom: r`Les stabilisateurs automatiques`, detail: r`Quand la production chute, les recettes d'impôts baissent et les allocations augmentent : le déficit se creuse tout seul. L'austérité réduit donc le déficit moins que prévu.` },
            { nom: r`Le ratio dette-PIB`, detail: r`Il baisse de trois façons : un surplus primaire, un PIB qui augmente plus vite que la dette, ou une inflation élevée. En Grèce, aucune des trois n'est disponible.` },
            { nom: r`L'erreur de composition`, detail: r`Ce qui est sage pour un ménage endetté (dépenser moins) ne l'est pas pour toute l'économie : les dépenses des uns sont les revenus des autres. En récession, le gouvernement ne doit pas se comporter comme un ménage inquiet.` },
            { nom: r`Pas de monnaie propre`, detail: r`Membre de la zone euro, la Grèce ne peut ni baisser son taux directeur ni laisser sa monnaie se déprécier pour relancer ses exportations. Le taux de la BCE est fixé pour toute la zone.` },
          ] } },
        { titre: 'À toi',
          question: { enonce: r`Entre 2009 et 2013, la Grèce réduit ses dépenses publiques. Pourtant son ratio dette-PIB passe de 128 % à plus de 180 %. Pourquoi ?`,
            choix: [r`le PIB, au dénominateur, s'effondre, pendant que la dette continue d'augmenter`, r`le gouvernement a en réalité fortement augmenté ses dépenses`, r`une inflation très élevée a gonflé la valeur de la dette`], bonne: 0,
            pourquoi: [r`L'austérité réduit la demande agrégée, le multiplicateur fait chuter la production de plus d'un quart, et il reste des déficits : le haut du ratio monte, le bas baisse.`, r`Les dépenses ont bien baissé. C'est justement cette baisse, en pleine récession, qui a fait chuter le PIB.`, r`C'est l'inverse : une inflation élevée réduit la valeur réelle de la dette et fait baisser le ratio. La Grèce n'en avait pas.`] },
          visuel: D.g2 },
      ],
      formules: [
        { titre: 'Dossier Grèce : la chaîne', quand: "Crise de la dette (taux à 10 ans de 5 % à plus de 20 %), austérité imposée, demande agrégée en baisse, multiplicateur, PIB −27 % et chômage à plus de 27 %. Le ratio dette-PIB monte de 128 % à plus de 180 % : le dénominateur s'effondre. Pas de monnaie propre pour amortir.", mots: 'Grèce austérité dette zone euro multiplicateur sujet partiel' },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'crise2008', nom: 'Dossier : crise de 2008',
      etapes: [
        { titre: 'Le sujet : des prix immobiliers à la récession',
          texte: r`<p class="idee">Un dossier qui relie l'unité 10 (les banques et leur levier) aux unités 14 et 15 (la récession, puis la réponse des autorités).</p>
            ${enonces('crise')}${sources(ENTRAINEMENT)}`,
          visuel: sommaire(
            ['Document 1', r`Le prix des logements aux États-Unis de 2000 à 2013 (indice 100 en janvier 2000, moyenne annuelle, d'après S&P Case-Shiller).`],
            ['Document 2', r`Le taux directeur de la Réserve fédérale (Fed) et le taux de chômage américain, de 2004 à 2010 (d'après Réserve fédérale et BLS).`],
            ['Document 3', r`Repères. En 2006, le ratio de levier de grandes banques dépasse 30 (environ 36 pour Barclays, l'exemple du cours). Le 15 septembre 2008, la banque Lehman Brothers fait faillite. En octobre 2008, le Congrès américain vote un plan de 700 milliards de dollars pour soutenir les banques. En février 2009, il vote une relance budgétaire d'environ 800 milliards de dollars.`],
          ) },
        { titre: 'Document 1 : le prix des logements',
          texte: r`<p class="idee">Le document mesure un niveau (un indice de prix), pas un taux. Lis la hausse, le sommet, puis la chute.</p>
            <ul><li><b>2000-2006 :</b> l'indice passe d'environ 105 à 183, soit +75 % en six ans.</li>
            <li><b>2006 :</b> le sommet. Les prix se retournent après la hausse des taux d'intérêt.</li>
            <li><b>2006-2011 :</b> l'indice retombe à 139, soit une baisse d'environ un quart. Il retrouve son niveau de 2003-2004.</li></ul>
            <p>Deux liens avec le cours. Le logement est le <b>collatéral</b> des prêts immobiliers : s'il vaut moins que le prêt, la banque perd en cas de défaut. Et c'est une grande part de la <b>richesse</b> des ménages.</p>`,
          visuel: D.c1 },
        { titre: 'Document 2 : le taux directeur et le chômage',
          texte: r`<p class="idee">Deux courbes qui se croisent : le taux directeur s'effondre vers zéro pendant que le chômage double.</p>
            <ul><li><b>Mi-2004 à mi-2006 :</b> la Fed relève son taux de 1 % à 5,25 % en dix-sept petites hausses, puis le maintient plus d'un an.</li>
            <li><b>Septembre 2007 à décembre 2008 :</b> elle le baisse très vite : 2 % au printemps 2008, puis une fourchette de 0 à 0,25 % en décembre.</li>
            <li><b>Chômage :</b> environ 4,5 % en 2006 et 2007, 6 % à l'été 2008, près de 10 % fin 2009.</li></ul>
            <div class="regle"><b>Ce qu'il faut voir.</b> Fin 2008, le taux directeur est au plancher zéro et le chômage monte encore pendant un an, jusqu'à près de 10 % : la politique monétaire conventionnelle est à court de munitions.</div>`,
          visuel: D.c2 },
        { titre: 'Le cours à mobiliser',
          texte: r`<p class="idee">La chaîne va du bilan d'une banque jusqu'au chômage. Suis-la dans l'ordre.</p>
            <p class="note">Hors cours, utile pour la question 3 : des banques sûres d'être secourues peuvent prendre plus de risques. C'est le coût caché d'un sauvetage.</p>`,
          visuel: { type: 'schema', forme: 'etapes', titre: 'Les mécanismes utiles', items: [
            { nom: r`Le ratio de levier`, detail: r`Actifs divisés par capitaux propres. Avec un levier de 36, la banque finance ses actifs avec environ 97 % de dettes. Une baisse d'environ 3 % de la valeur de ses actifs efface ses capitaux propres.` },
            { nom: r`L'insolvabilité`, detail: r`Les dettes ne baissent pas quand les actifs perdent de la valeur : toute la perte tombe sur les capitaux propres. Valeur nette négative : la banque est insolvable.` },
            { nom: r`Le risque de liquidité et la ruée`, detail: r`La banque emprunte à court terme et prête à long terme. Si ses prêteurs s'inquiètent et réclament leur argent en même temps, elle ne peut pas payer : c'est une ruée bancaire.` },
            { nom: r`Le crédit se ferme`, detail: r`Des banques fragilisées prêtent moins et à des conditions plus dures : ménages et entreprises sont rationnés. L'investissement chute.` },
            { nom: r`La richesse des ménages`, detail: r`Le logement vaut moins : la richesse passe sous son niveau cible, les ménages font de l'épargne de précaution. La consommation autonome baisse, comme pendant la Grande Dépression.` },
            { nom: r`Le multiplicateur`, detail: r`La baisse de l'investissement et de la consommation autonome fait descendre la demande agrégée. La production baisse de plus que le choc initial, l'emploi suit.` },
            { nom: r`Les réponses`, detail: r`Baisse du taux directeur jusqu'au plancher zéro, puis quantitative easing. Stimulus fiscal pour compenser la chute de la demande privée. Sauvetage des banques, parce qu'une crise bancaire peut faire s'effondrer le système financier.` },
          ] } },
        { titre: 'À toi',
          question: { enonce: r`Une banque détient 100 d'actifs, financés par 96 de dettes et 4 de capitaux propres. À partir de quelle perte sur ses actifs devient-elle insolvable ?`,
            choix: [r`un peu plus de 4 %`, r`25 %`, r`96 %`], bonne: 0,
            pourquoi: [r`Son levier est de 25. Les dettes restent à 96 : dès que l'actif vaut moins de 96, la valeur nette est négative. Une perte de 1/25, soit 4 %, efface les capitaux propres ; au-delà, la banque est insolvable.`, r`25 est son ratio de levier (100 divisé par 4), pas la perte qu'elle peut absorber. Elle peut absorber 1/25 de son actif, soit 4 %.`, r`96 est le montant de ses dettes. La banque est insolvable bien avant : dès que ses actifs valent moins que ses dettes.`] },
          visuel: false },
      ],
      formules: [
        { titre: 'Dossier 2008 : la chaîne', quand: "Prix des logements −25 % environ, défauts, banques à fort levier insolvables, ruées et faillite de Lehman Brothers, crédit rationné, richesse des ménages en baisse, investissement et consommation en chute, multiplicateur, chômage d'environ 4,5 % à près de 10 %. Réponses : taux à zéro, quantitative easing, stimulus fiscal, sauvetage des banques.", mots: 'crise financière 2008 subprimes levier banques Lehman sujet partiel' },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'stagflation', nom: 'Dossier : chocs pétroliers',
      etapes: [
        { titre: "Le sujet : quand l'inflation et le chômage montent ensemble",
          texte: r`<p class="idee">Le dossier de la courbe de Phillips : deux chocs pétroliers, une inflation à deux chiffres, puis une désinflation payée en chômage.</p>
            ${enonces('stag')}${sources(ENTRAINEMENT)}`,
          visuel: sommaire(
            ['Document 1', r`L'inflation et le taux de chômage aux États-Unis de 1970 à 1986, en moyenne annuelle (d'après BLS).`],
            ['Document 2', r`Le taux directeur de la Réserve fédérale (Fed) de 1970 à 1986, en moyenne annuelle (d'après Réserve fédérale).`],
            ['Document 3', r`Repères. Fin 1973, premier choc pétrolier : le prix du baril est multiplié par quatre environ en quelques mois. En 1979-1980, second choc pétrolier : il fait plus que doubler. En août 1979, Paul Volcker prend la tête de la Réserve fédérale.`],
          ) },
        { titre: "Document 1 : l'inflation et le chômage",
          texte: r`<p class="idee">La courbe de Phillips annonce une relation inverse entre inflation et chômage. Cherche les moments où les deux courbes montent ensemble.</p>
            <ul><li><b>1972 :</b> inflation de 3,3 %, chômage de 5,6 %.</li>
            <li><b>1973-1975 :</b> l'inflation atteint 11 % en 1974, le chômage 8,5 % en 1975. Les deux montent.</li>
            <li><b>1976-1978 :</b> l'inflation ne redescend qu'à 6 % environ : son point bas est plus haut qu'avant le choc.</li>
            <li><b>1979-1982 :</b> 13,5 % d'inflation en 1980, puis 9,7 % de chômage en 1982.</li>
            <li><b>1983-1986 :</b> l'inflation tombe à 3,2 % puis 1,9 %, le chômage ne redescend que lentement (7 % en 1986).</li></ul>
            <p class="note">Hors cours : on appelle « stagflation » cette combinaison de stagnation et d'inflation. Le mot n'est pas dans le manuel, le mécanisme (le choc d'offre) y est.</p>`,
          visuel: D.s1 },
        { titre: 'Document 2 : le taux directeur de la Fed',
          texte: r`<p class="idee">Compare le taux directeur à l'inflation de la même année : c'est le taux d'intérêt réel qui compte.</p>
            <ul><li><b>Années 1970 :</b> le taux suit l'inflation avec retard. En 1975-1977, il est d'environ 5 à 6 % pour une inflation de 6 à 9 % : le taux réel est nul ou négatif.</li>
            <li><b>1979-1981 :</b> il passe de 11 % à 16,4 % en moyenne annuelle, avec des pointes à 19 % en moyenne mensuelle. En 1981, le taux réel est d'environ 6 % (16,4 moins 10,4).</li>
            <li><b>Après 1982 :</b> il redescend à mesure que l'inflation recule : 6,8 % en 1986.</li></ul>
            <div class="piege"><b>Piège.</b> Un taux directeur de 10 % n'est pas forcément restrictif. Avec 11 % d'inflation, comme en 1974, le taux réel est négatif.</div>`,
          visuel: D.s2 },
        { titre: 'Le cours à mobiliser',
          texte: r`<p class="idee">C'est le cœur de l'unité 15 : choc d'offre, anticipations, coût de la désinflation. Le manuel raconte le même épisode pour le Royaume-Uni.</p>`,
          visuel: { type: 'schema', forme: 'etapes', titre: 'Les mécanismes utiles', items: [
            { nom: r`Choc d'offre ou choc de demande`, detail: r`Un choc de demande négatif augmente le chômage et diminue l'inflation. Un choc d'offre négatif peut augmenter les deux à la fois.` },
            { nom: r`Le choc pétrolier dans le modèle`, detail: r`Le pétrole importé renchérit, les entreprises montent leurs prix, le salaire réel baisse : la courbe des prix descend. Un écart de négociation positif apparaît, et le nouvel équilibre du marché du travail a plus de chômage.` },
            { nom: r`Les anticipations`, detail: r`L'inflation anticipée suit l'inflation passée. Chaque année, la courbe de Phillips se déplace vers le haut : c'est la spirale salaires-prix. L'arbitrage entre inflation et chômage n'est que temporaire (Friedman).` },
            { nom: r`Le taux d'intérêt réel`, detail: r`$r = i - \pi^{e}$. Ce qui freine les dépenses, c'est le taux réel. Tant qu'il est négatif, la politique monétaire ne combat pas l'inflation.` },
            { nom: r`Le coût de la désinflation`, detail: r`Pour faire reculer l'inflation, il faut un écart de négociation négatif, donc un chômage au-dessus du taux stabilisant l'inflation. Une fois lancée, la baisse continue : l'inflation anticipée recule.` },
            { nom: r`La leçon : cibler l'inflation`, detail: r`Des banques centrales indépendantes, engagées sur une cible, gardent l'inflation anticipée stable. Le choc pétrolier des années 2000 n'a pas relancé l'inflation.` },
          ] } },
        { titre: 'À toi',
          question: { enonce: r`Entre 1973 et 1975, l'inflation américaine passe d'environ 6 % à 9-11 % et le chômage de 4,9 % à 8,5 %. Quel choc explique que les deux montent ensemble ?`,
            choix: [r`un choc d'offre négatif`, r`un choc de demande négatif`, r`un choc de demande positif`], bonne: 0,
            pourquoi: [r`Le choc pétrolier déplace la courbe de Phillips vers le haut : plus d'inflation à chaque niveau de chômage, et un équilibre du marché du travail avec plus de chômage.`, r`Un choc de demande négatif ferait monter le chômage, mais baisser l'inflation : un mouvement le long de la courbe de Phillips.`, r`Un choc de demande positif ferait monter l'inflation, mais baisser le chômage.`] },
          visuel: D.s1 },
      ],
      formules: [
        { titre: 'Dossier 1970-1986 : la chaîne', quand: "Choc pétrolier (choc d'offre) : inflation et chômage montent ensemble, les anticipations déplacent la courbe de Phillips vers le haut. À partir de 1979, la Fed monte son taux à plus de 16 % : taux réel très positif, récession, chômage à près de 10 %, inflation de 13,5 % à 3 %. Leçon : indépendance et ciblage de l'inflation.", mots: 'stagflation choc pétrolier Volcker désinflation Phillips années 1970 sujet partiel' },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'france', nom: 'Dossier : dette de la France',
      etapes: [
        { titre: 'Le sujet : les finances publiques françaises',
          texte: r`<p class="idee">Le dossier le plus proche de l'actualité, et le cousin de l'annale : un taux à 10 ans qui monte, un budget sous tension, un dilemme.</p>
            ${enonces('france')}${sources(ENTRAINEMENT)}`,
          visuel: sommaire(
            ['Document 1', r`Le déficit public de la France en % du PIB, de 2019 à 2025 (d'après Insee).`],
            ['Document 2', r`La dette publique de la France en % du PIB, de 2019 à 2025 (d'après Insee).`],
            ['Document 3', r`Le taux des obligations de l'État français à 10 ans, de 2019 à 2025, en moyenne annuelle (d'après OCDE). Repère : en 2025, les intérêts versés par les administrations publiques atteignent environ 65 milliards d'euros, en hausse de 11 % sur un an (Insee).`],
          ) },
        { titre: 'Document 1 : le déficit public',
          texte: r`<p class="idee">Le déficit est un flux : ce que les administrations publiques dépensent en plus de leurs recettes pendant une année.</p>
            <ul><li><b>2019 :</b> 2,4 % du PIB.</li>
            <li><b>2020 :</b> 8,9 %, l'année de la récession du Covid.</li>
            <li><b>2021-2022 :</b> il se réduit avec la reprise : 6,6 %, puis 4,7 %.</li>
            <li><b>2023-2024 :</b> il se creuse de nouveau, jusqu'à 5,8 %, alors que le pays n'est pas en récession.</li>
            <li><b>2025 :</b> 5,1 %.</li></ul>
            <p class="note">Hors cours : les règles européennes demandent un déficit inférieur à 3 % du PIB. La France est au-dessus depuis 2020.</p>`,
          visuel: D.f1 },
        { titre: 'Document 2 : la dette publique',
          texte: r`<p class="idee">La dette est un stock : l'accumulation des déficits passés. On la rapporte au PIB pour la comparer à la taille de l'économie.</p>
            <ul><li><b>2019 :</b> environ 98 % du PIB.</li>
            <li><b>2020 :</b> environ 115 % : la dette bondit et le PIB chute.</li>
            <li><b>2021-2023 :</b> le ratio recule jusqu'à 109,5 %, malgré des déficits de 5 à 6 %.</li>
            <li><b>2024-2025 :</b> il remonte : environ 116 % fin 2025, soit environ 3 460 milliards d'euros.</li></ul>
            <div class="piege"><b>Piège.</b> De 2021 à 2023, la dette en euros augmente chaque année. Le ratio baisse parce que le PIB en euros augmente encore plus vite, porté par la reprise et par l'inflation.</div>`,
          visuel: D.f2 },
        { titre: 'Document 3 : le taux à 10 ans',
          texte: r`<p class="idee">Comme dans l'annale : c'est le marché qui fixe ce taux, et il dit à quel prix l'État emprunte aujourd'hui.</p>
            <ul><li><b>2019-2021 :</b> un taux proche de 0 %, et même négatif en 2020. L'État s'endette presque gratuitement.</li>
            <li><b>2022 :</b> 1,7 % en moyenne, l'année où la BCE commence à remonter son taux directeur.</li>
            <li><b>2023-2025 :</b> environ 3 %, puis 3,4 % en 2025.</li></ul>
            <p>La charge d'intérêts suit avec retard : seule la dette nouvelle ou refinancée paie le nouveau taux. Elle atteint environ 65 milliards d'euros en 2025, en hausse de 11 % sur un an.</p>`,
          visuel: D.f3 },
        { titre: 'Le cours à mobiliser',
          texte: r`<p class="idee">Presque tout est dans la notion « Déficit et dette du gouvernement » de l'unité 14. Ajoute la zone monétaire commune de l'unité 15.</p>
            <p class="note">Hors cours, pour comprendre le document : si le taux d'intérêt payé sur la dette dépasse la croissance du PIB en euros, le ratio dette-PIB monte tout seul, même sans nouveau déficit primaire. On parle d'effet « boule de neige ».</p>`,
          visuel: { type: 'schema', forme: 'etapes', titre: 'Les mécanismes utiles', items: [
            { nom: r`Flux et stock`, detail: r`Le déficit est un flux, la dette un stock. Tant qu'il reste un déficit, la dette augmente, seulement moins vite. Le déficit primaire est le déficit hors intérêts de la dette.` },
            { nom: r`Stabilisateurs et stimulus`, detail: r`En récession, le déficit se creuse tout seul (moins d'impôts, plus d'allocations) et le gouvernement peut ajouter un stimulus fiscal pour compenser la baisse de la demande privée.` },
            { nom: r`Le stimulus doit être inversé`, detail: r`Le stimulus fiscal de la récession doit être inversé dans un boom, pour empêcher la dette d'augmenter. Faire du déficit quand la demande est faible sans dégager d'excédents ensuite est une erreur de politique publique.` },
            { nom: r`Le ratio dette-PIB`, detail: r`Il baisse si le solde primaire est positif, si le PIB augmente plus vite que la dette, ou si l'inflation est élevée.` },
            { nom: r`Soutenabilité et crise de la dette`, detail: r`L'État peut refinancer sa dette, mais un taux d'endettement perpétuellement croissant n'est pas soutenable, sans qu'une règle fixe le seuil. Si les prêteurs doutent, ils exigent des taux plus élevés.` },
            { nom: r`Le coût de l'austérité`, detail: r`Réduire les dépenses ou augmenter les impôts diminue la demande agrégée, et le multiplicateur amplifie la baisse. En récession, cela renforce la récession.` },
            { nom: r`La zone monétaire commune`, detail: r`La France n'a pas de politique monétaire propre : le taux directeur est fixé par la BCE pour toute la zone euro. Elle ne peut pas compenser une austérité par une baisse de taux ou une dépréciation.` },
          ] } },
        { titre: 'À toi',
          question: { enonce: r`En 2025, le déficit public français recule de 5,8 % à 5,1 % du PIB. Que fait la dette publique en euros cette année-là ?`,
            choix: [r`elle continue d'augmenter`, r`elle baisse`, r`elle reste stable`], bonne: 0,
            pourquoi: [r`Un déficit, même réduit, s'ajoute au stock de dette. Pour que la dette baisse en euros, il faudrait un surplus.`, r`Tu confonds le flux et le stock. Réduire le déficit ralentit la hausse de la dette, cela ne la fait pas baisser.`, r`La dette ne serait stable qu'avec un budget à l'équilibre. Avec 5,1 % du PIB de déficit, elle augmente d'environ 150 milliards d'euros.`] },
          visuel: D.f1 },
      ],
      formules: [
        { titre: 'Dossier France : la chaîne', quand: "Déficit de 2,4 % du PIB (2019) à 8,9 % (2020), encore 5,1 % en 2025 : le stimulus n'a pas été inversé. Dette de 98 % à environ 116 % du PIB. Taux à 10 ans de 0 % à 3,4 % : la charge d'intérêts monte. Dilemme : l'austérité freine l'activité, l'inaction rend la dette insoutenable, et la zone euro prive d'une politique monétaire propre.", mots: 'France déficit dette publique taux 10 ans OAT austérité sujet partiel' },
      ],
    },
  ],
  questions: [
    // La méthode
    { id: 'me1', notion: 'methode', enonce: r`Le taux directeur d'une banque centrale passe de 2 % à 4 %. Comment l'écrire dans ta copie ?`, choix: ['il augmente de 2 points de pourcentage', 'il augmente de 2 %', 'il augmente de 200 %'], bonne: 0,
      pourquoi: [r`La différence entre deux taux s'exprime en points de pourcentage : 4 − 2 = 2 points.`, r`Une hausse de 2 % ferait passer le taux de 2 % à 2,04 %. Entre deux taux, on compte en points de pourcentage.`, r`Le taux a doublé, ce qui fait +100 %, pas +200 %. Et la formulation attendue est « 2 points de pourcentage ».`] },
    { id: 'me2', notion: 'methode', enonce: r`Un document montre que l'inflation de la zone euro passe d'environ 10 % fin 2022 à environ 2,5 % en 2024. Que peux-tu écrire ?`, choix: ['les prix ont baissé entre 2022 et 2024, puisque l\'inflation a fortement reculé', "c'est une désinflation : les prix montent encore, mais moins vite", "c'est une déflation : le taux d'inflation a été divisé par quatre"], bonne: 1,
      pourquoi: [r`Tu confonds le niveau des prix et le taux d'inflation. Avec 2,5 % d'inflation, les prix montent toujours.`, r`Le taux d'inflation baisse et reste positif : c'est la définition de la désinflation.`, r`La déflation est une baisse du niveau général des prix, donc un taux d'inflation négatif. Ici il reste positif.`] },
    { id: 'me3', notion: 'methode', enonce: r`Dans un dossier, qui fixe quoi ?`, choix: ['la banque centrale fixe le taux directeur, le marché fixe le taux à 10 ans', 'la banque centrale fixe le taux directeur et le taux à 10 ans', 'le gouvernement fixe le taux directeur dans son budget'], bonne: 0,
      pourquoi: [r`Le taux directeur est l'instrument de la banque centrale. Le taux à 10 ans résulte de l'offre et de la demande d'obligations d'État.`, r`La banque centrale influence le taux à 10 ans (par ses hausses de taux ou ses achats d'obligations), mais elle ne le fixe pas.`, r`Le gouvernement décide des dépenses et des impôts : c'est la politique budgétaire. Le taux directeur relève de la banque centrale.`] },
    { id: 'me4', notion: 'methode', enonce: r`La question 3 d'un dossier commence par « Concluez sur le dilemme… ». Qu'attend le correcteur ?`, choix: ['un résumé des réponses aux questions 1 et 2', 'deux choix possibles, le coût de chacun, puis un bilan', 'la définition de la politique monétaire et de la politique budgétaire'], bonne: 1,
      pourquoi: [r`Un résumé ne met rien en balance. La conclusion doit opposer deux objectifs qu'on ne peut pas atteindre ensemble.`, r`Un dilemme est un arbitrage : si on fait A, on risque Y ; si on fait B, on renonce à X. On termine par ce qui est fait en pratique.`, r`Les définitions ne répondent pas à la question. Il faut les utiliser pour montrer ce que chaque choix coûte.`] },
    { id: 'me5', notion: 'methode', enonce: r`Un document montre un taux directeur à 0,75 % dans un pays où l'inflation est d'environ 3 %. Quelle lecture est juste ?`, choix: ['le taux réel est négatif : la politique monétaire reste accommodante', 'le taux réel vaut 3,75 % : la politique monétaire est très restrictive', "le taux réel est égal au taux directeur, l'inflation ne compte pas"], bonne: 0,
      pourquoi: [r`Taux réel = taux nominal − inflation, soit environ 0,75 − 3 = −2,25 %. Emprunter reste très bon marché en termes réels.`, r`Tu as ajouté l'inflation au lieu de la retirer. L'inflation ronge ce que rapporte un prêt.`, r`C'est le taux réel qui pèse sur les décisions de dépense, et il se calcule en retirant l'inflation du taux nominal.`] },
    { id: 'me6', notion: 'methode', enonce: r`Quelle phrase de constat ouvre le mieux une réponse sur un graphique de taux directeur ?`, choix: [r`« Le taux directeur reste à −0,5 % jusqu'en juillet 2022, puis monte à 4 % en septembre 2023. »`, r`« La courbe est d'abord plate, puis elle monte fortement. »`, r`« La politique monétaire est l'ensemble des actions de la banque centrale. »`], bonne: 0,
      pourquoi: [r`La variable est nommée, les deux phases sont chiffrées et la rupture est datée.`, r`Aucune variable, aucun chiffre, aucune date : le correcteur ne sait pas que tu as lu le document.`, r`C'est une définition de cours, pas un constat. Elle peut venir ensuite, en une demi-phrase.`] },
    // Annale : la Banque du Japon
    { id: 'jao1', notion: 'japon', ouverte: true, enonce: sujet('japon', 0, 'Annale du prof, Banque du Japon'), visuel: D.j1,
      modele: r`<b>Constat.</b> De 2010 à début 2024, le taux directeur reste à 0 %, puis à −0,1 % : politique monétaire très expansionniste. <b>Cause.</b> Une déflation installée depuis les années 1990 : les ménages reportent leurs achats, le poids réel des dettes augmente. <b>Mécanisme.</b> La banque centrale veut baisser le taux d'intérêt réel pour relancer la demande agrégée et ramener l'inflation à 2 %. Bloquée par le plancher zéro, elle achète des obligations (quantitative easing) pour faire baisser les taux longs. <b>Changement.</b> Depuis 2024, le taux remonte jusqu'à 0,75 % fin 2025, un record depuis 1995. <b>Cause.</b> L'inflation dépasse 2 % : yen faible, importations chères, salaires en hausse. <b>Mécanisme.</b> Un taux plus élevé renchérit le crédit, freine la demande agrégée et soutient le yen, pour empêcher une spirale salaires-prix.`,
      attendu: [r`Le constat chiffré : taux à <b>0 % puis −0,1 %</b> pendant quinze ans, remontée jusqu'à <b>0,75 %</b> fin 2025.`, r`La cause de la politique passée : la <b>déflation</b> (achats reportés, dettes alourdies).`, r`Le mécanisme : baisser le <b>taux d'intérêt réel</b> pour relancer la <b>demande agrégée</b>, malgré le <b>plancher zéro</b>, d'où le <b>quantitative easing</b>.`, r`La cause du changement : le <b>retour de l'inflation</b> au-dessus de la cible de 2 %.`, r`Le mécanisme de la hausse : crédit plus cher, demande agrégée freinée, yen soutenu, anticipations d'inflation contenues.`] },
    { id: 'jao2', notion: 'japon', ouverte: true, enonce: sujet('japon', 1, 'Annale du prof, Banque du Japon'), visuel: D.j2,
      modele: r`<b>Constat.</b> Le taux à 10 ans passe d'environ 1,2 % en janvier 2025 à plus de 2,3 % en janvier 2026 : il a presque doublé en un an. <b>Causes.</b> 1. Le taux directeur monte et les marchés attendent d'autres hausses. 2. La banque centrale achète moins d'obligations : leur prix baisse, leur taux monte. 3. L'inflation anticipée augmente : les prêteurs exigent un taux nominal plus élevé. 4. Le budget record oblige un État très endetté à émettre plus d'obligations, avec un supplément pour le risque. <b>Conséquences.</b> Le crédit renchérit : l'investissement et la demande agrégée ralentissent. Les obligations déjà émises perdent de la valeur : pertes pour les banques. L'État se refinance plus cher : la charge d'intérêts creuse le déficit. Des taux plus élevés devraient soutenir le yen, mais le document 3 signale encore des tensions.`,
      attendu: [r`Le constat chiffré : d'environ <b>1,2 %</b> début 2025 à plus de <b>2,3 %</b> en janvier 2026, presque un doublement en un an.`, r`Le lien avec la <b>hausse du taux directeur</b> et la <b>baisse des achats</b> d'obligations par la banque centrale (prix en baisse, taux en hausse).`, r`Le rôle de l'<b>inflation anticipée</b> et celui du <b>budget</b> : plus d'obligations émises par un État très endetté.`, r`Les conséquences pour l'économie : <b>crédit plus cher</b>, investissement et demande agrégée freinés, pertes sur les obligations détenues.`, r`La conséquence pour l'État : une <b>charge d'intérêts</b> qui augmente avec le refinancement de la dette.`] },
    { id: 'jao3', notion: 'japon', ouverte: true, enonce: sujet('japon', 2, 'Annale du prof, Banque du Japon'),
      visuel: rappel(['Document 1', 'Taux directeur à 0 % puis −0,1 % de 2010 à début 2024', '0,5 % en janvier 2025, 0,75 % fin 2025'], ['Document 2', 'Taux à 10 ans : environ 1 % fin 2024', 'Plus de 2,3 % en janvier 2026 (« niveau record » selon le titre)'], ['Document 3', 'Budget 2026 record : 664 milliards d\'euros', 'Relance sociale, hausse militaire', 'Dette élevée, tensions sur le yen']),
      modele: r`<b>Si elle continue de monter son taux</b>, la Banque du Japon combat l'inflation et soutient le yen, mais elle pousse les taux longs vers le haut : la charge de la dette publique s'alourdit et la demande agrégée ralentit. <b>Si elle s'arrête</b>, elle ménage l'État, mais l'inflation reste au-dessus de 2 %, le yen se déprécie et les anticipations montent : une spirale salaires-prix menace. <b>Le budget aggrave le dilemme.</b> Ce stimulus record soutient la demande, donc l'inflation, et multiplie les émissions d'obligations, donc les taux longs montent : le policy mix est incohérent. <b>Bilan.</b> Elle ne peut pas à la fois tenir l'inflation et le yen, et garder des taux bas pour l'État et pour l'activité. Elle avance par petites hausses : tout dépend de son indépendance et de la crédibilité budgétaire du gouvernement.`,
      attendu: [r`Le premier terme : <b>monter les taux</b> combat l'inflation et soutient le yen, mais alourdit la <b>dette</b> et freine l'activité.`, r`Le second terme : <b>ne pas monter</b> ménage la dette et la croissance, mais laisse filer l'<b>inflation</b>, le <b>yen</b> et les anticipations.`, r`Le rôle du <b>budget expansionniste</b> : plus de demande (inflation) et plus d'obligations émises (taux longs).`, r`L'idée d'un <b>policy mix incohérent</b> : politique budgétaire et politique monétaire tirent en sens contraire.`, r`Une phrase de bilan : hausses graduelles, <b>indépendance</b> de la banque centrale, crédibilité du gouvernement.`] },
    { id: 'ja1', notion: 'japon', enonce: r`D'après le document, quel est le taux directeur de la Banque du Japon entre 2016 et début 2024 ?`, choix: ['−0,1 %', '0,5 %', '0,75 %'], bonne: 0, visuel: D.j1,
      pourquoi: [r`Le taux passe sous zéro en 2016 et y reste jusqu'en mars 2024.`, r`0,5 % est le niveau atteint en janvier 2025 (et celui de 2007-2008), pas celui de la période 2016-2024.`, r`0,75 % est le niveau de fin 2025, le plus haut depuis 1995.`] },
    { id: 'ja2', notion: 'japon', enonce: r`Le taux à 10 ans japonais dépasse 2,3 % en janvier 2026. Qu'est-il arrivé au prix des obligations d'État japonaises déjà émises ?`, choix: ['il a baissé', 'il a monté', "il n'a pas changé"], bonne: 0, visuel: D.j2,
      pourquoi: [r`Le prix d'une obligation et son taux varient en sens inverse : un taux qui monte signale des obligations qui valent moins cher.`, r`C'est l'inverse. Le cours le dit pour le quantitative easing : quand le prix des obligations monte, leur taux baisse.`, r`Le taux à 10 ans est justement le rendement de ces obligations : il ne peut pas doubler sans que leur prix bouge.`] },
    { id: 'ja3', notion: 'japon', enonce: r`Pourquoi la Banque du Japon a-t-elle acheté massivement des obligations d'État pendant les années 2010 ?`, choix: ['son taux directeur butait sur le plancher zéro : il fallait un autre moyen de faire baisser les taux', "pour faire monter les taux à long terme et freiner une inflation jugée trop forte", "parce que c'est elle qui vote le budget de l'État et doit en financer le déficit"], bonne: 0,
      pourquoi: [r`C'est le quantitative easing : quand le taux directeur ne peut plus baisser, la banque centrale achète des actifs pour réduire les autres taux d'intérêt.`, r`Acheter des obligations fait monter leur prix, donc baisser leur taux. Et le Japon manquait d'inflation.`, r`Le budget est voté par le Parlement et relève du gouvernement. La banque centrale conduit la politique monétaire.`] },
    { id: 'ja4', notion: 'japon', enonce: r`En quoi le budget record (document 3) complique-t-il la tâche de la Banque du Japon ?`, choix: ["il soutient la demande agrégée, donc l'inflation, et il augmente les émissions d'obligations", 'il réduit la dette publique, ce qui fait baisser les taux à long terme', 'il fait baisser les prix, ce qui ramène la déflation'], bonne: 0,
      pourquoi: [r`C'est un stimulus fiscal : plus de demande au moment où la banque centrale veut la freiner, et plus d'obligations à vendre, ce qui pousse les taux à long terme vers le haut.`, r`Un budget record financé par l'emprunt augmente la dette. Et plus d'obligations émises fait monter les taux, pas baisser.`, r`Une hausse des dépenses publiques augmente la demande agrégée : elle pousse les prix vers le haut.`] },
    { id: 'ja5', notion: 'japon', enonce: r`L'inflation dépasse 2 % et la Banque du Japon renonce à relever son taux. Quel est le risque principal ?`, choix: ["le yen se déprécie, les importations renchérissent et les anticipations d'inflation montent", "la charge d'intérêts de l'État augmente tout de suite, avec une dette déjà très lourde", 'le pays retombe en déflation, faute d\'une politique monétaire assez stimulante'], bonne: 0,
      pourquoi: [r`Des taux bas rendent les actifs japonais moins attractifs : la monnaie se déprécie. Si salariés et entreprises s'attendent à une inflation durable, une spirale salaires-prix peut démarrer.`, r`C'est le risque de l'autre branche du dilemme : c'est en montant les taux qu'on alourdit la charge de la dette.`, r`Avec une inflation au-dessus de la cible et une monnaie qui baisse, le risque est une inflation trop forte, pas une baisse des prix.`] },
    // Dossier : la BCE face à l'inflation
    { id: 'bco1', notion: 'bce', ouverte: true, enonce: sujet('bce', 0, "Dossier d'entraînement, BCE"), visuel: D.b2,
      modele: r`<b>Constat.</b> Jusqu'en juillet 2022, le taux directeur reste à −0,5 % et la BCE achète des obligations (quantitative easing) : une politique très expansionniste. <b>Cause.</b> L'inflation est sous la cible de 2 %, et même négative fin 2020, en pleine récession du Covid. <b>Mécanisme.</b> Au plancher, la BCE cherche à baisser le taux d'intérêt réel pour soutenir la demande agrégée. <b>Changement.</b> De juillet 2022 à septembre 2023, le taux passe de −0,5 % à 4 %. <b>Cause.</b> L'inflation atteint 10 % fin 2022. C'est d'abord un choc d'offre : l'énergie importée renchérit, la courbe des prix descend, un écart de négociation positif apparaît. <b>Mécanisme.</b> Si l'inflation anticipée monte, la courbe de Phillips se déplace vers le haut : c'est la spirale salaires-prix. La BCE freine donc la demande agrégée pour garder les anticipations près de sa cible de 2 %.`,
      attendu: [r`Le constat chiffré : <b>−0,5 %</b> jusqu'en juillet 2022, puis <b>4 %</b> en septembre 2023.`, r`Avant : inflation <b>sous la cible</b>, plancher zéro, <b>quantitative easing</b> pour soutenir la demande agrégée.`, r`La cause du changement : une inflation à environ <b>10 %</b>, née d'un <b>choc d'offre</b> (énergie).`, r`Le risque visé : la hausse de l'<b>inflation anticipée</b> et la <b>spirale salaires-prix</b>.`, r`Le mécanisme : hausse du taux, <b>demande agrégée</b> freinée, retour vers la <b>cible de 2 %</b>.`] },
    { id: 'bco2', notion: 'bce', ouverte: true, enonce: sujet('bce', 1, "Dossier d'entraînement, BCE"), visuel: D.b1,
      modele: r`<b>Quatre canaux.</b> 1. Les taux d'intérêt de marché : les banques répercutent la hausse, l'investissement et les achats de logements reculent. 2. Le prix des actifs baisse : les ménages dépensent moins. 3. La confiance : ménages et entreprises s'attendent à moins de demande. 4. Le taux de change : l'euro s'apprécie, les importations coûtent moins cher, les exportations nettes baissent. <b>Mécanisme.</b> La demande agrégée ralentit, amplifiée par le multiplicateur. L'emploi ralentit, l'écart de négociation se réduit, l'inflation revient vers 2,5 % en 2024. <b>Conséquences.</b> Croissance très faible en 2023 (environ 0,5 %), crédit en baisse, emprunts plus chers pour les États endettés. Le chômage reste pourtant bas (environ 6,5 %) : le choc d'énergie s'est résorbé et l'inflation anticipée est restée près de 2 %.`,
      attendu: [r`Les <b>quatre canaux</b> : taux de marché, prix des actifs, confiance, taux de change.`, r`Le passage par la <b>demande agrégée</b> (investissement, consommation, exportations nettes), amplifié par le multiplicateur.`, r`L'effet sur l'inflation : emploi ralenti, <b>écart de négociation</b> réduit, désinflation vers 2 %.`, r`Les conséquences : <b>croissance très faible</b>, crédit en baisse, dette publique plus coûteuse.`, r`Une nuance : le <b>chômage est resté bas</b>, le choc d'énergie s'étant résorbé et les anticipations étant restées ancrées.`] },
    { id: 'bco3', notion: 'bce', ouverte: true, enonce: sujet('bce', 2, "Dossier d'entraînement, BCE"), visuel: D.b12,
      modele: r`L'inflation vient d'un choc d'offre, or le taux directeur n'agit que sur la demande. <b>Si la BCE monte son taux</b>, elle ne fait pas baisser le prix de l'énergie : elle réduit la demande agrégée jusqu'à rendre l'écart de négociation négatif. L'inflation recule, au prix d'une croissance très faible. <b>Si elle attend</b>, elle ménage l'activité, mais le taux d'intérêt réel reste négatif et l'inflation anticipée peut monter : la courbe de Phillips se déplace vers le haut et la désinflation coûtera plus cher. <b>La zone monétaire commune complique le choix</b> : un seul taux pour des pays où l'inflation culmine, en 2022, à 7 % environ (France) ou à plus de 20 % (pays baltes). <b>Bilan.</b> La BCE a monté tard mais vite, pour protéger sa crédibilité : l'inflation est revenue près de 2 % en 2024 sans forte hausse du chômage.`,
      attendu: [r`Le point de départ : un <b>choc d'offre</b>, face à un instrument qui n'agit que sur la <b>demande</b>.`, r`Premier terme : monter les taux fait reculer l'inflation mais <b>coûte en activité</b> (coût de la désinflation).`, r`Second terme : attendre ménage l'activité mais laisse monter l'<b>inflation anticipée</b> (spirale salaires-prix).`, r`La contrainte de la <b>zone monétaire commune</b> : un seul taux pour des pays différents.`, r`Une phrase de bilan sur la <b>crédibilité</b> de la banque centrale et le résultat obtenu.`] },
    { id: 'bc1', notion: 'bce', enonce: r`D'après le document, de combien le taux directeur de la BCE augmente-t-il entre juillet 2022 et septembre 2023 ?`, choix: ['de 4,5 points de pourcentage (de −0,5 % à 4 %)', 'de 4 points de pourcentage (de 0 % à 4 %)', 'de 10 points de pourcentage'], bonne: 0, visuel: D.b2,
      pourquoi: [r`Le taux part de −0,5 % et arrive à 4 % : 4 − (−0,5) = 4,5 points.`, r`Le point de départ n'est pas 0 % : avant la première hausse de juillet 2022, le taux est négatif, à −0,5 %.`, r`10 % est le niveau approximatif de l'inflation fin 2022, pas la hausse du taux directeur.`] },
    { id: 'bc2', notion: 'bce', enonce: r`Fin 2022, le taux directeur de la BCE est à 2 % et l'inflation à environ 10 %. Combien vaut le taux d'intérêt réel ?`, choix: ['environ −8 %', 'environ 12 %', '2 %'], bonne: 0, visuel: D.b12,
      pourquoi: [r`Taux réel = taux nominal − inflation = 2 − 10 = −8 %. La politique monétaire est encore très accommodante malgré les hausses.`, r`Tu as ajouté l'inflation. Elle se retire du taux nominal.`, r`2 % est le taux nominal. Le taux réel tient compte de l'inflation.`] },
    { id: 'bc3', notion: 'bce', enonce: r`Par quel canal une hausse du taux directeur de la BCE fait-elle baisser le prix des produits importés ?`, choix: ["le taux de change : l'euro s'apprécie", 'le prix des actifs : les actions baissent', 'le taux des prêts bancaires : le crédit coûte plus cher'], bonne: 0,
      pourquoi: [r`Des taux plus élevés attirent les investisseurs internationaux : ils demandent des euros, l'euro s'apprécie et les importations coûtent moins cher en euros.`, r`La baisse du prix des actifs réduit la richesse et la dépense des ménages. Elle ne change pas le prix des importations.`, r`Ce canal freine l'investissement et les achats de logements. Il n'agit pas directement sur le prix des importations.`] },
    { id: 'bc4', notion: 'bce', enonce: r`L'inflation de 2022 vient d'un choc d'offre que la BCE ne contrôle pas. Pourquoi monte-t-elle quand même son taux ?`, choix: ["pour empêcher l'inflation anticipée de monter et une spirale salaires-prix de s'installer", 'pour faire baisser le prix mondial du gaz et du pétrole, à l\'origine du choc d\'offre', "pour augmenter la production d'énergie en Europe en y attirant l'investissement"], bonne: 0,
      pourquoi: [r`Si les anticipations restent près de la cible, la courbe de Phillips ne se déplace pas durablement et l'inflation retombe quand le choc s'efface.`, r`Le taux directeur de la BCE n'a pas de prise sur les prix mondiaux de l'énergie : il agit sur la demande agrégée de la zone euro.`, r`La politique monétaire agit sur la demande, pas sur l'offre d'énergie. Des taux plus élevés freinent même l'investissement.`] },
    { id: 'bc5', notion: 'bce', enonce: r`En 2022, l'inflation dépasse 20 % au plus haut dans les pays baltes, contre environ 7 % en France. Or la BCE n'a qu'un taux directeur. Quelle limite du cours cela illustre-t-il ?`, choix: ['une zone monétaire commune a une seule politique monétaire pour tous ses membres', 'le plancher zéro, qui empêche la BCE de baisser assez son taux', 'la contrainte de capacités, qui pousse les marges plus haut dans certains pays'], bonne: 0,
      pourquoi: [r`En rejoignant l'euro, les pays ont renoncé à leur propre politique monétaire : le taux unique convient mieux à certains qu'à d'autres.`, r`Le plancher zéro limite la baisse du taux. Ici le problème est qu'un même taux s'applique à des pays aux situations différentes.`, r`La contrainte de capacités explique une hausse des marges quand les entreprises sont saturées. Elle ne concerne pas le taux unique.`] },
    // Dossier : l'austérité en Grèce
    { id: 'gro1', notion: 'grece', ouverte: true, enonce: sujet('grece', 0, "Dossier d'entraînement, Grèce"), visuel: D.g1,
      modele: r`<b>Constat.</b> À partir de 2010, la Grèce mène une politique d'austérité : baisse des dépenses publiques et hausses d'impôts, face à un déficit d'environ 15 % du PIB. <b>Cause.</b> Une crise de la dette : les prêteurs jugent ses obligations risquées et exigent des taux toujours plus élevés, 9 % en 2010, plus de 22 % en 2012, contre moins de 3 % pour l'Allemagne. <b>Mécanisme.</b> À ces taux, l'État ne peut plus refinancer sa dette. Il obtient en 2010 un prêt de 110 milliards d'euros des pays de la zone euro et du FMI, en échange de l'austérité : un gouvernement qui ne peut plus emprunter ne peut pas dépenser plus que ses recettes, même en récession. <b>Zone euro.</b> Sans monnaie propre, la Grèce ne peut ni baisser son taux directeur ni laisser sa monnaie se déprécier : tout l'ajustement passe par le budget.`,
      attendu: [r`La politique : une <b>austérité</b> (moins de dépenses, plus d'impôts) à partir de 2010.`, r`La cause : une <b>crise de la dette</b>, les obligations de l'État sont jugées risquées (risque de défaut).`, r`Le constat chiffré du document : taux à 10 ans de <b>5 % à plus de 20 %</b>, contre moins de 3 % en Allemagne.`, r`Le mécanisme : impossible de <b>refinancer</b> la dette, donc prêt conditionné et austérité <b>contrainte</b>, même en récession.`, r`La <b>zone euro</b> : pas de taux directeur ni de monnaie propres.`] },
    { id: 'gro2', notion: 'grece', ouverte: true, enonce: sujet('grece', 1, "Dossier d'entraînement, Grèce"), visuel: D.g2,
      modele: r`<b>Mécanisme.</b> Baisser les dépenses publiques et augmenter les impôts réduit la demande agrégée. Le multiplicateur amplifie la baisse : il est élevé en récession, quand des capacités sont inutilisées. <b>Conséquences.</b> Le PIB réel perd environ 27 % entre 2008 et 2013, le chômage passe de 8 % à plus de 27 %. <b>Le ratio.</b> C'est une fraction. Au numérateur, la dette augmente encore : les déficits persistent, car les stabilisateurs automatiques jouent contre l'objectif (moins de recettes, plus d'allocations). Au dénominateur, le PIB s'effondre. Le ratio passe de 128 % en 2009 à plus de 180 % en 2013. Rien ne le réduit : ni surplus primaire, ni croissance, ni inflation. <b>Lecture du cours.</b> Le gouvernement s'est comporté comme un ménage inquiet : c'est l'erreur de composition.`,
      attendu: [r`L'austérité réduit la <b>demande agrégée</b> et le <b>multiplicateur</b> amplifie la baisse.`, r`Les conséquences chiffrées : PIB <b>−27 %</b> environ, chômage à <b>plus de 27 %</b>.`, r`Le ratio est une <b>fraction</b> : la dette (numérateur) monte encore, le PIB (dénominateur) s'effondre.`, r`Le rôle des <b>stabilisateurs automatiques</b> : en récession, le déficit se creuse tout seul.`, r`Une référence au cours : <b>paradoxe de l'épargne</b>, erreur de composition, ou les trois façons de réduire le ratio.`] },
    { id: 'gro3', notion: 'grece', ouverte: true, enonce: sujet('grece', 2, "Dossier d'entraînement, Grèce"),
      visuel: rappel(['Document 1', 'Taux à 10 ans grec : 5 % en 2009, 22,5 % en 2012', 'Taux allemand : moins de 3 %, puis 1,5 %'], ['Document 2', 'PIB réel : −27 % de 2008 à 2013', 'Dette : 128 % du PIB en 2009, plus de 180 % en 2013'], ['Document 3', 'Déficit de 15 % du PIB en 2009', 'Prêt de 110 milliards d\'euros contre austérité', 'Chômage : de 8 % à plus de 27 %', 'Membre de la zone euro']),
      modele: r`<b>Sans austérité</b>, l'État continue de s'endetter, mais plus personne ne lui prête : il risque le défaut, qui ruinerait ses banques. <b>Avec l'austérité</b>, il rassure peut-être ses prêteurs, mais il réduit la demande agrégée en pleine récession : la production et les recettes chutent, le chômage explose et le ratio dette-PIB monte. <b>La zone euro retire les amortisseurs.</b> Sans monnaie propre, la Grèce ne peut ni baisser son taux directeur, ni laisser sa monnaie se déprécier pour relancer ses exportations, ni compter sur l'inflation pour alléger sa dette. <b>Bilan.</b> Le cours ne condamne pas toute austérité, mais une récession n'est pas le bon moment : la dette se réduit pendant un boom. La sortie est venue de l'extérieur : dette en partie effacée en 2012, prêts européens, soutien de la BCE.`,
      attendu: [r`Premier terme : sans austérité, <b>plus de financement</b>, risque de défaut.`, r`Second terme : avec l'austérité, <b>récession aggravée</b> et ratio dette-PIB en hausse.`, r`La <b>zone euro</b> : ni taux directeur, ni dépréciation, ni inflation pour amortir.`, r`La leçon du cours : l'austérité <b>en récession</b> renforce la récession, la dette se réduit <b>dans un boom</b>.`, r`Une phrase de bilan sur l'issue (effacement partiel, aide extérieure).`] },
    { id: 'gr1', notion: 'grece', enonce: r`En 2012, l'État grec emprunte à 10 ans à 22,5 % en moyenne, l'État allemand à 1,5 %. Que mesure cet écart ?`, choix: ['le risque de défaut que les prêteurs attribuent à la Grèce', "la différence d'inflation entre les deux pays", 'le taux directeur que la BCE fixe pour chaque pays'], bonne: 0, visuel: D.g1,
      pourquoi: [r`C'est la définition d'une crise de la dette : les obligations de l'État sont jugées risquées, les prêteurs exigent un taux bien plus élevé.`, r`Les deux pays ont la même monnaie et des inflations proches. Un écart de 21 points ne peut pas venir de là.`, r`La BCE fixe un seul taux directeur pour toute la zone euro. Les taux à 10 ans sont fixés par le marché des obligations.`] },
    { id: 'gr2', notion: 'grece', enonce: r`D'après le document, que devient le PIB réel de la Grèce entre 2008 et 2013 ?`, choix: ['il baisse de plus d\'un quart', 'il baisse d\'environ 7 %', 'il augmente, puisque la dette augmente'], bonne: 0, visuel: D.g2,
      pourquoi: [r`L'indice passe de 100 à 73 environ : la production a perdu près de 27 %.`, r`7 % serait une récession sévère mais ordinaire. Ici l'indice tombe de 100 à 73.`, r`Tu lis la mauvaise courbe : c'est la dette en % du PIB qui monte. Le PIB réel, lui, s'effondre.`] },
    { id: 'gr3', notion: 'grece', enonce: r`Selon le cours, que provoque une politique d'austérité menée pendant une récession ?`, choix: ['une réduction supplémentaire de la demande agrégée, qui renforce la récession', 'une hausse de la consommation, car les ménages sont rassurés', "aucun effet sur la production, seulement sur le budget de l'État"], bonne: 0,
      pourquoi: [r`Baisser les dépenses du gouvernement fait descendre la demande agrégée une deuxième fois, et le multiplicateur amplifie la baisse.`, r`Ce n'est pas le mécanisme du cours : en récession, des revenus et des dépenses publiques en baisse réduisent la consommation.`, r`La dépense publique est une composante de la demande agrégée. La réduire fait baisser la production.`] },
    { id: 'gr4', notion: 'grece', enonce: r`Pourquoi la Grèce n'a-t-elle pas pu compenser l'austérité par une dépréciation de sa monnaie ?`, choix: ["elle est dans la zone euro : elle n'a ni monnaie ni politique monétaire propres", 'son taux directeur était au plancher zéro, ce qui empêchait sa monnaie de baisser', 'ses exportations ne dépendent pas du taux de change : une dépréciation ne les aurait pas aidées'], bonne: 0,
      pourquoi: [r`Dans une zone monétaire commune, la BCE fixe un seul taux pour tous, et un pays membre ne peut pas dévaluer.`, r`La Grèce n'a pas de taux directeur à elle : c'est la BCE qui le fixe pour toute la zone.`, r`Une monnaie plus faible rend les exportations moins chères : c'est le canal du taux de change. Il lui était fermé.`] },
    // Dossier : la crise financière de 2008
    { id: 'cro1', notion: 'crise2008', ouverte: true, enonce: sujet('crise', 0, "Dossier d'entraînement, crise de 2008"), visuel: D.c2,
      modele: r`<b>Constat.</b> De 2004 à 2006, la Fed relève son taux directeur de 1 % à 5,25 %. Dès septembre 2007, elle le baisse très vite, jusqu'à presque 0 % fin 2008. <b>La hausse.</b> L'économie est en boom (chômage sous 5 %, logements +75 % depuis 2000) : la Fed freine la demande agrégée pour contenir l'inflation. Le crédit renchérit et les prix des logements se retournent en 2006. <b>Le retournement.</b> Leur chute déclenche une crise bancaire, puis un choc de demande négatif : investissement et consommation s'effondrent. La Fed baisse son taux pour réduire le taux d'intérêt réel et soutenir la demande agrégée. <b>Limite.</b> Fin 2008, elle atteint le plancher zéro alors que le chômage monte encore, vers 10 %. Elle passe au quantitative easing : des achats d'actifs pour faire baisser les autres taux.`,
      attendu: [r`Le constat chiffré : de <b>1 % à 5,25 %</b> (2004-2006), puis vers <b>0 %</b> fin 2008.`, r`La hausse : freiner un <b>boom</b> (demande agrégée, inflation), avec pour effet le retournement de l'immobilier.`, r`Le retournement : crise bancaire et <b>choc de demande négatif</b>.`, r`Le mécanisme de la baisse : <b>taux réel</b> plus bas, investissement et consommation soutenus.`, r`La limite : le <b>plancher zéro</b>, d'où le <b>quantitative easing</b>.`] },
    { id: 'cro2', notion: 'crise2008', ouverte: true, enonce: sujet('crise', 1, "Dossier d'entraînement, crise de 2008"), visuel: D.c1,
      modele: r`<b>Des prix aux banques.</b> Les prix des logements baissent d'un quart : des emprunteurs font défaut et le logement donné en garantie (collatéral) vaut moins que le prêt. Les actifs des banques perdent de la valeur, pas leurs dettes : la perte tombe sur les capitaux propres. Avec un ratio de levier supérieur à 30, une perte d'environ 3 % de l'actif rend la banque insolvable. <b>La liquidité.</b> Financées à court terme, les banques subissent une ruée de leurs prêteurs : Lehman Brothers fait faillite en septembre 2008. <b>Vers l'économie.</b> 1. Le crédit est rationné : l'investissement chute. 2. La richesse des ménages passe sous son niveau cible : épargne de précaution, la consommation autonome baisse. 3. Le multiplicateur amplifie : le chômage passe d'environ 4,5 % en 2007 à près de 10 % fin 2009.`,
      attendu: [r`Le lien prix des logements, <b>défauts</b> et valeur des actifs (collatéral).`, r`Le <b>ratio de levier</b> : les dettes ne baissent pas, une perte de quelques % efface les <b>capitaux propres</b> (insolvabilité).`, r`Le <b>risque de liquidité</b> : financement à court terme, ruée, faillite de Lehman Brothers.`, r`La transmission : <b>crédit rationné</b> et investissement en chute, <b>richesse</b> en baisse et épargne de précaution.`, r`Le <b>multiplicateur</b> et la conséquence chiffrée sur le chômage.`] },
    { id: 'cro3', notion: 'crise2008', ouverte: true, enonce: sujet('crise', 2, "Dossier d'entraînement, crise de 2008"),
      visuel: rappel(['Document 1', 'Prix des logements : +75 % de 2000 à 2006', 'Puis environ −25 % jusqu\'en 2011'], ['Document 2', 'Taux directeur : 5,25 % en 2007, presque 0 % fin 2008', 'Chômage : environ 4,5 % en 2007, près de 10 % fin 2009'], ['Document 3', 'Levier des banques supérieur à 30', 'Faillite de Lehman Brothers', '700 milliards de dollars pour les banques', 'Relance d\'environ 800 milliards']),
      modele: r`<b>Sauver les banques ?</b> Une crise bancaire peut faire s'effondrer le système financier : la faillite d'une banque déclenche des ruées et gèle le crédit (Lehman Brothers). D'où le plan de 700 milliards de dollars. Mais il pèse sur le budget, et des banques sûres d'être secourues peuvent prendre plus de risques. <b>Relancer ?</b> La politique monétaire bute sur le plancher zéro, et le quantitative easing a un effet faible. Reste le stimulus fiscal (environ 800 milliards de dollars) : efficace en récession, où le multiplicateur est élevé, mais il creuse le déficit et la dette. Ne rien faire, c'était risquer une nouvelle Grande Dépression. <b>Bilan.</b> Les autorités évitent la dépression au prix de plus de dette publique. Deux conditions : inverser le stimulus après la reprise et réduire le levier des banques.`,
      attendu: [r`Pourquoi sauver : une <b>crise bancaire</b> peut faire s'effondrer le système financier.`, r`Le coût du sauvetage : pour le <b>budget</b>, et pour les incitations des banques à prendre des risques.`, r`Le <b>plancher zéro</b> et l'effet faible du quantitative easing : la politique monétaire ne suffit plus.`, r`Le <b>stimulus fiscal</b> : multiplicateur élevé en récession, mais déficit et <b>dette</b> en hausse.`, r`Une phrase de bilan : éviter la dépression, puis <b>inverser le stimulus</b> et réduire le levier.`] },
    { id: 'cr1', notion: 'crise2008', enonce: r`D'après le document, que font les prix des logements américains entre 2006 et 2011 ?`, choix: ['ils baissent d\'environ un quart', 'ils baissent de plus de moitié', 'ils continuent de monter, mais moins vite'], bonne: 0, visuel: D.c1,
      pourquoi: [r`L'indice passe d'environ 183 à 139 : une baisse de 24 %.`, r`Pour une baisse de moitié, l'indice serait tombé vers 90. Il s'arrête à 139.`, r`C'est un niveau de prix, pas un taux : la courbe descend, donc les prix baissent vraiment.`] },
    { id: 'cr2', notion: 'crise2008', enonce: r`Une banque a un ratio de levier de 36. Quelle baisse de la valeur de ses actifs suffit à effacer ses capitaux propres ?`, choix: ['environ 3 %', '36 %', 'environ 64 %'], bonne: 0,
      pourquoi: [r`Les capitaux propres valent 1/36 de l'actif, soit environ 3 %. Les dettes ne baissant pas, une perte de 3 % sur l'actif les efface.`, r`36 est le rapport entre l'actif et les capitaux propres, pas un pourcentage de perte.`, r`Avec un levier de 36, la banque est financée à environ 97 % par la dette : sa marge de sécurité n'est que de 3 %.`] },
    { id: 'cr3', notion: 'crise2008', enonce: r`Fin 2008, le taux directeur de la Fed est presque à 0 % et le chômage continue de monter. Quelle limite de la politique monétaire le document illustre-t-il ?`, choix: ['le plancher zéro', 'la zone monétaire commune', "l'indépendance de la banque centrale"], bonne: 0, visuel: D.c2,
      pourquoi: [r`Le taux nominal ne peut pas descendre sous zéro : la banque centrale ne peut plus baisser son instrument habituel. Elle passe au quantitative easing.`, r`Les États-Unis ont leur propre monnaie et leur propre banque centrale.`, r`L'indépendance est un atout pour tenir l'inflation, pas une limite à la baisse des taux.`] },
    { id: 'cr4', notion: 'crise2008', enonce: r`Selon le cours, par quels canaux une baisse des prix immobiliers réduit-elle la consommation des ménages ?`, choix: ['leur richesse diminue et leurs contraintes de crédit se resserrent', 'leur monnaie se déprécie et les importations renchérissent', "les coûts d'étiquetage augmentent"], bonne: 0,
      pourquoi: [r`Le logement est un avoir (la richesse passe sous son niveau cible) et un collatéral (il vaut moins, emprunter devient plus difficile).`, r`C'est le canal du taux de change, qui n'a rien à voir avec le prix des logements.`, r`Les coûts d'étiquetage sont un coût de l'inflation élevée.`] },
    // Dossier : chocs pétroliers et désinflation
    { id: 'sto1', notion: 'stagflation', ouverte: true, enonce: sujet('stag', 0, "Dossier d'entraînement, années 1970"), visuel: D.s1,
      modele: r`<b>Constat.</b> L'inflation passe de 3,3 % en 1972 à 11 % en 1974, le chômage de 4,9 % en 1973 à 8,5 % en 1975. Or la courbe de Phillips prévoit une relation inverse. <b>Cause.</b> Un choc d'offre négatif, pas un choc de demande : le prix du pétrole importé quadruple fin 1973. <b>Mécanisme.</b> Les coûts montent, les entreprises relèvent leurs prix, le salaire réel baisse : la courbe des prix descend. Un écart de négociation positif apparaît, l'inflation monte, et le nouvel équilibre a plus de chômage. <b>Anticipations.</b> Salariés et entreprises intègrent l'inflation passée : la courbe de Phillips se déplace vers le haut, c'est la spirale salaires-prix. <b>Conséquence.</b> L'arbitrage entre inflation et chômage n'est que temporaire : soutenir l'emploi donne une inflation croissante, sans baisse durable du chômage.`,
      attendu: [r`Le constat chiffré : inflation et chômage <b>montent ensemble</b> (11 % et 8,5 % au milieu des années 1970).`, r`La cause : un <b>choc d'offre négatif</b> (pétrole), pas un choc de demande.`, r`Le mécanisme : <b>courbe des prix</b> vers le bas, <b>écart de négociation</b> positif, équilibre avec plus de chômage.`, r`Le rôle des <b>anticipations</b> : courbe de Phillips déplacée vers le haut, spirale salaires-prix.`, r`L'arbitrage inflation-chômage n'est que <b>temporaire</b>.`] },
    { id: 'sto2', notion: 'stagflation', ouverte: true, enonce: sujet('stag', 1, "Dossier d'entraînement, années 1970"), visuel: D.s2,
      modele: r`<b>Constat.</b> À partir de 1979, sous Paul Volcker, la Fed relève son taux directeur : 5,5 % en 1977, 11 % en 1979, plus de 16 % en 1981. <b>Mécanisme.</b> Le taux d'intérêt réel devient très positif (environ 6 % en 1981). Le crédit est cher : l'investissement recule, le dollar s'apprécie et les exportations nettes baissent. La demande agrégée chute : récession de 1981-1982. <b>Conséquences.</b> Le chômage monte de 5,9 % (1979) à 9,7 % (1982), au-dessus du taux stabilisant l'inflation : l'écart de négociation devient négatif et l'inflation recule de 13,5 % (1980) à 3,2 % (1983). L'inflation anticipée baisse à son tour, la courbe de Phillips redescend, et le chômage peut ensuite diminuer sans relancer l'inflation. <b>Bilan.</b> C'est le coût de la désinflation : plusieurs années de chômage élevé.`,
      attendu: [r`Le constat chiffré : taux directeur de <b>5,5 % à plus de 16 %</b> entre 1977 et 1981.`, r`Le <b>taux d'intérêt réel</b> devient très positif : crédit cher, investissement et demande agrégée en baisse.`, r`Le chômage monte <b>au-dessus du taux stabilisant l'inflation</b> : écart de négociation négatif.`, r`L'inflation recule de <b>13,5 % à 3 %</b> environ, puis les <b>anticipations</b> baissent.`, r`Le <b>coût de la désinflation</b> : plusieurs années de chômage élevé.`] },
    { id: 'sto3', notion: 'stagflation', ouverte: true, enonce: sujet('stag', 2, "Dossier d'entraînement, années 1970"),
      visuel: rappel(['Document 1', 'Inflation : 11 % en 1974, 13,5 % en 1980, 3,2 % en 1983', 'Chômage : 8,5 % en 1975, 9,7 % en 1982'], ['Document 2', 'Taux directeur : environ 5 % en 1976-1977', 'Plus de 16 % en 1981'], ['Document 3', 'Chocs pétroliers de 1973 et de 1979-1980', 'Paul Volcker à la tête de la Fed en 1979']),
      modele: r`Un choc pétrolier est un choc d'offre : il dégrade l'inflation et le chômage, or le taux directeur n'agit que sur la demande. <b>Si la banque centrale soutient la demande</b> pour limiter le chômage, l'écart de négociation reste positif et l'inflation s'emballe : ce sont les années 1970. <b>Si elle monte son taux</b>, elle casse l'inflation mais ajoute une récession au choc : le chômage approche 10 % en 1982. Plus elle attend, plus la désinflation coûte cher. <b>La leçon.</b> Les banques centrales sont devenues indépendantes, avec une cible d'inflation, souvent 2 %. Crédibles, elles maintiennent l'inflation anticipée près de la cible : la spirale salaires-prix ne démarre pas, comme lors du choc pétrolier des années 2000. <b>Bilan.</b> La meilleure réponse au dilemme est d'ancrer les anticipations avant le choc.`,
      attendu: [r`Un <b>choc d'offre</b> dégrade inflation et chômage ensemble ; la politique monétaire n'agit que sur la <b>demande</b>.`, r`Premier terme : soutenir la demande, c'est laisser l'<b>inflation s'emballer</b>.`, r`Second terme : monter les taux, c'est <b>ajouter du chômage</b> (coût de la désinflation).`, r`La leçon : <b>indépendance</b> des banques centrales et <b>ciblage de l'inflation</b>.`, r`Le rôle des <b>anticipations</b> : une cible crédible empêche la spirale salaires-prix (années 2000).`] },
    { id: 'st1', notion: 'stagflation', enonce: r`D'après le document, que se passe-t-il aux États-Unis entre 1980 et 1983 ?`, choix: ["l'inflation est divisée par quatre environ et le chômage augmente", "l'inflation et le chômage baissent ensemble", "l'inflation augmente et le chômage baisse"], bonne: 0, visuel: D.s1,
      pourquoi: [r`L'inflation passe de 13,5 % à 3,2 %, le chômage de 7,2 % à 9,6 % : la désinflation se paie en chômage.`, r`Le chômage ne baisse pas : il monte jusqu'à 9,7 % en 1982. Il ne redescend qu'ensuite, lentement.`, r`C'est l'inverse. L'inflation chute pendant que le chômage monte.`] },
    { id: 'st2', notion: 'stagflation', enonce: r`En 1981, le taux directeur de la Fed est de 16,4 % en moyenne et l'inflation de 10,4 %. Le taux d'intérêt réel vaut environ :`, choix: ['6 %', '26,8 %', '−6 %'], bonne: 0, visuel: D.s2,
      pourquoi: [r`Taux réel = taux nominal − inflation = 16,4 − 10,4 = 6 %. Un niveau très élevé, qui freine fortement les dépenses.`, r`Tu as ajouté l'inflation au taux nominal. Elle se retire.`, r`Tu as inversé la soustraction : on part du taux nominal et on retire l'inflation.`] },
    { id: 'st3', notion: 'stagflation', enonce: r`Entre les deux chocs pétroliers, l'inflation américaine ne redescend qu'à 6 % environ, contre 3 % avant 1973. Comment le modèle l'explique-t-il ?`, choix: ["l'inflation anticipée a augmenté : la courbe de Phillips s'est déplacée vers le haut", 'le chômage était trop élevé, ce qui a entretenu la hausse des prix', 'le prix du pétrole avait retrouvé son niveau de 1972, sans faire baisser les prix'], bonne: 0,
      pourquoi: [r`Salariés et entreprises fixent salaires et prix en comptant sur l'inflation passée : à chômage donné, l'inflation est plus forte qu'avant.`, r`Un chômage élevé crée un écart de négociation négatif : il fait baisser l'inflation, il ne l'empêche pas de reculer.`, r`Le prix du pétrole est resté bien au-dessus de son niveau de 1972, et cela n'expliquerait pas une inflation durablement plus forte.`] },
    { id: 'st4', notion: 'stagflation', enonce: r`Dans le modèle du cours, que faut-il pour faire reculer une inflation installée ?`, choix: ["un chômage au-dessus du taux stabilisant l'inflation, pour que l'écart de négociation soit négatif", "un chômage plus bas, pour que les salariés acceptent des hausses de salaire plus faibles", 'un taux directeur plus bas, pour relancer la production'], bonne: 0,
      pourquoi: [r`Quand l'écart de négociation est négatif, l'inflation passe sous l'inflation anticipée, et les anticipations baissent à leur tour.`, r`Un chômage plus bas renforce le pouvoir de négociation des salariés : l'écart de négociation devient positif et l'inflation monte.`, r`Baisser le taux soutient la demande agrégée et l'emploi : cela fait monter l'inflation, pas baisser.`] },
    // Dossier : le déficit et la dette de la France
    { id: 'fro1', notion: 'france', ouverte: true, enonce: sujet('france', 0, "Dossier d'entraînement, France"),
      visuel: rappel(['Déficit public, en % du PIB', '2019 : 2,4', '2020 : 8,9', '2022 : 4,7', '2024 : 5,8', '2025 : 5,1'], ['Dette publique, en % du PIB', '2019 : environ 98', '2020 : 114,9', '2023 : 109,5', '2024 : 112,6', '2025 : 115,7'], ['Taux à 10 ans, en %', '2019 : 0,1', '2020 : −0,15', '2022 : 1,7', '2023 : 3,0', '2025 : 3,4']),
      modele: r`<b>Constat.</b> Le déficit public passe de 2,4 % du PIB en 2019 à 8,9 % en 2020 et reste élevé : 5,1 % en 2025. La dette passe de 98 % à environ 116 % du PIB : le déficit est un flux, la dette un stock, et tant qu'il reste un déficit elle augmente. <b>Causes.</b> 1. En 2020, la récession du Covid : stabilisateurs automatiques (moins d'impôts, plus d'allocations) et stimulus fiscal. 2. En 2022-2023, des dépenses face à la hausse des prix de l'énergie. 3. Surtout, le stimulus n'a pas été inversé pendant la reprise : le déficit se creuse de nouveau en 2023-2024, sans récession. 4. La charge d'intérêts augmente. <b>Le ratio.</b> Il recule de 2021 à 2023 parce que le PIB en euros augmente plus vite que la dette (reprise, inflation), puis il remonte.`,
      attendu: [r`Le constat chiffré : déficit de <b>2,4 % à 8,9 %</b>, encore <b>5,1 %</b> en 2025 ; dette de <b>98 % à 116 %</b> du PIB.`, r`La distinction <b>flux</b> (déficit) et <b>stock</b> (dette).`, r`2020 : <b>stabilisateurs automatiques</b> et <b>stimulus fiscal</b> face à la récession.`, r`Ensuite : un stimulus <b>non inversé</b> pendant la reprise, et une charge d'intérêts en hausse.`, r`Le <b>ratio dette-PIB</b> dépend aussi du PIB en euros (croissance, inflation).`] },
    { id: 'fro2', notion: 'france', ouverte: true, enonce: sujet('france', 1, "Dossier d'entraînement, France"), visuel: D.f3,
      modele: r`<b>Constat.</b> Proche de 0 % de 2019 à 2021, le taux à 10 ans atteint 3 % en 2023 et environ 3,4 % en 2025. <b>Causes.</b> 1. La BCE relève son taux directeur de −0,5 % à 4 % en 2022-2023 : tous les taux suivent. 2. Elle arrête ses achats d'obligations : leur prix baisse, leur taux monte. 3. L'inflation anticipée augmente : les prêteurs exigent un taux nominal plus élevé. 4. Dette et déficits élevés : ils demandent un supplément pour le risque, bien plus modéré que dans une crise de la dette. <b>Finances publiques.</b> L'État refinance peu à peu sa dette au nouveau taux : la charge d'intérêts atteint environ 65 milliards d'euros en 2025 (+11 % en un an) et creuse le déficit. <b>Économie.</b> Les taux des prêts bancaires montent aussi : l'investissement, les achats de logements et la demande agrégée ralentissent.`,
      attendu: [r`Le constat chiffré : d'environ <b>0 %</b> (2019-2021) à <b>3,4 %</b> (2025).`, r`Le rôle de la <b>BCE</b> : hausse du taux directeur et fin des achats d'obligations.`, r`Le lien <b>prix et taux</b> d'une obligation, l'<b>inflation anticipée</b>, le risque lié à la dette.`, r`La conséquence budgétaire : la <b>charge d'intérêts</b> augmente avec le refinancement et creuse le déficit.`, r`La conséquence économique : crédit plus cher, <b>investissement</b> et demande agrégée freinés.`] },
    { id: 'fro3', notion: 'france', ouverte: true, enonce: sujet('france', 2, "Dossier d'entraînement, France"), visuel: D.f2,
      modele: r`<b>Réduire vite le déficit</b> est une politique d'austérité : elle diminue la demande agrégée, et le multiplicateur amplifie la baisse. Avec une croissance d'environ 1 %, elle peut provoquer une récession : les recettes baissent et le déficit se réduit moins que prévu, comme en Grèce. <b>Ne rien faire</b> laisse la dette croître plus vite que le PIB : la charge d'intérêts grossit, les prêteurs peuvent exiger des taux plus élevés, et un endettement perpétuellement croissant n'est pas soutenable. <b>La zone euro resserre le choix.</b> Sans politique monétaire propre, la France ne peut ni baisser son taux directeur ni laisser sa monnaie se déprécier. <b>Bilan.</b> Le cours donne la ligne : un stimulus s'inverse quand l'économie va mieux, pas en récession. D'où un ajustement progressif, appuyé sur la croissance.`,
      attendu: [r`Premier terme : l'<b>austérité</b> réduit la demande agrégée, amplifiée par le <b>multiplicateur</b>.`, r`Second terme : sans effort, une dette <b>non soutenable</b>, des intérêts et des taux en hausse (crise de la dette).`, r`La <b>zone euro</b> : pas de politique monétaire propre (taux directeur, taux de change) pour amortir.`, r`La ligne du cours : inverser le stimulus <b>quand l'économie va mieux</b>.`, r`Une phrase de bilan : ajustement <b>progressif</b>, rôle de la croissance dans le ratio.`] },
    { id: 'fr1', notion: 'france', enonce: r`D'après le document, en quelle année le déficit public français est-il le plus élevé, et pourquoi ?`, choix: ['en 2020 : récession du Covid, stabilisateurs automatiques et stimulus fiscal', 'en 2024 : hausse du taux directeur de la BCE, qui alourdit la charge de la dette', 'en 2019 : avant toute mesure de relance, avec une économie déjà ralentie'], bonne: 0, visuel: D.f1,
      pourquoi: [r`8,9 % du PIB en 2020 : les recettes chutent avec l'activité, les allocations augmentent, et le gouvernement ajoute des dépenses pour soutenir la demande.`, r`Le déficit de 2024 (5,8 %) est élevé, mais inférieur à celui de 2020.`, r`2019 est le point le plus bas de la période : 2,4 % du PIB.`] },
    { id: 'fr2', notion: 'france', enonce: r`Entre 2021 et 2023, le ratio dette-PIB de la France recule d'environ 113 % à 109,5 %, alors que le déficit reste proche de 5 %. Pourquoi ?`, choix: ["le PIB en euros a augmenté plus vite que la dette, porté par la reprise et l'inflation", "l'État a remboursé une partie de sa dette grâce aux recettes de la reprise", 'un déficit stable de 5 % du PIB fait baisser la dette d\'année en année'], bonne: 0, visuel: D.f2,
      pourquoi: [r`C'est un ratio : la dette augmente, mais le dénominateur augmente plus vite. Le cours cite la croissance du PIB et l'inflation parmi les façons de réduire le ratio.`, r`Avec un déficit chaque année, la dette en euros n'a pas baissé : elle a augmenté.`, r`Un déficit s'ajoute à la dette. Pour qu'elle baisse en euros, il faut un surplus.`] },
    { id: 'fr3', notion: 'france', enonce: r`Le taux à 10 ans passe d'environ 0 % à plus de 3 %. Pourquoi la charge d'intérêts de l'État n'augmente-t-elle que progressivement ?`, choix: ['seule la dette nouvelle ou refinancée paie le nouveau taux', "l'État ne paie des intérêts que sur son déficit de l'année", 'la BCE paie les intérêts à la place des États'], bonne: 0, visuel: D.f3,
      pourquoi: [r`Les obligations déjà émises gardent leur taux d'origine. Chaque année, celles qui arrivent à maturité sont remplacées par de nouvelles, au taux du moment.`, r`L'État paie des intérêts sur tout son stock de dette, pas seulement sur le déficit de l'année.`, r`La BCE fixe le taux directeur, elle ne règle pas les intérêts des États.`] },
    { id: 'fr4', notion: 'france', enonce: r`Selon le cours, à quel moment un gouvernement doit-il réduire son déficit ?`, choix: ["pendant un boom : le stimulus fiscal de la récession doit être inversé", 'pendant la récession, pour rassurer les ménages', 'jamais : un État peut toujours refinancer sa dette'], bonne: 0,
      pourquoi: [r`Le stimulus en récession doit être inversé dans un boom pour empêcher la dette d'augmenter. Une récession n'est pas le meilleur moment pour l'austérité.`, r`En récession, l'austérité réduit encore la demande agrégée et renforce la récession.`, r`L'État peut refinancer sa dette, mais un taux d'endettement perpétuellement croissant n'est pas soutenable.`] },
  ],
};
