// Chapitre 5 : optimisation des fonctions à une variable.
// Source : Cours 5_Optimisation, Cours 5_Correction_Exercices, Lab 5 (notations du cours conservées).
import { fr, nb, tirer, entier } from '../../outils.js';
const r = String.raw;

/* ---------- Outils d'écriture ---------- */
const d2 = v => fr(v, 2, true);
// poly([[1, 3], [-3, 1]]) -> "x^{3} - 3x"
const poly = (termes, v = 'x') => termes.filter(([c]) => c !== 0).map(([c, n], i) => {
  const a = Math.abs(c), signe = c < 0 ? (i ? ' - ' : '-') : (i ? ' + ' : '');
  return signe + (n === 0 || a !== 1 ? fr(a) : '') + (n === 0 ? '' : n === 1 ? v : `${v}^{${n}}`);
}).join('');
// moins(3) -> "x - 3" ; moins(-2) -> "x + 2"
const moins = (a, v = 'x') => (a < 0 ? `${v} + ${fr(-a)}` : a === 0 ? v : `${v} - ${fr(a)}`);
// Seuil très bas : loin du sommet, x e⁻ˣ a une pente petite (−0,03 en x = 5) mais pas nulle.
const dPente = p => fr(p, Math.abs(p) < .005 ? 4 : 2, true);
const sens = pente => !Number.isFinite(pente) ? '' : Math.abs(pente) < 1e-4 ? 'pente nulle : la tangente est horizontale'
  : pente > 0 ? r`pente $\approx ${dPente(pente)}$, positive : la courbe monte` : r`pente $\approx ${dPente(pente)}$, négative : la courbe descend`;

/* ---------- Fonctions du cours ---------- */
const xe = x => x * Math.exp(-x);                       // Exemple 5.3
const x2e = x => 3 * x * x * Math.exp(-x);              // Exercice 2
const cub = x => x ** 3 - 3 * x;                        // Exemples 5.6, 5.8, 5.10
const hyp = x => (Math.abs(x - 2) < .03 ? NaN : x + 1 / (x - 2)); // Exemple 5.4
const quart = x => x ** 4 - 2 * x * x;                  // Lab, exercice 1
const q3 = x => x ** 4 - 8 * x * x + 3;                 // Exercice 3
const lab4 = x => 2 * x ** 3 - 3 * x * x - 12 * x + 6;  // Lab, exercice 4
const lab5 = x => 3 * x * x - x ** 3;                   // Lab, exercice 5
const profit = Q => -.01 * Q * Q + 6 * Q - 200;         // Application du cours
const pm = q => -.75 * q * q + 24 * q - 40;             // Lab, exercice 8
const M7 = Q => (Q > 0 ? Q * Q - 6 * Q + 20 + 32 / Q : NaN), Cm7 = Q => 3 * Q * Q - 12 * Q + 20; // Lab, exercice 7
const imp = x => 2 * x ** 5 - 3 * x ** 3, pai = x => 7 * x ** 8 - 2 * x * x + 3; // Exemple 5.2
const dom = x => (Math.abs(x) < .03 || x <= -1 || x > 4 ? NaN : 1 / (2 * x) + Math.sqrt(4 - x) + Math.log(x + 1)); // Exemple 5.1

/* ---------- Graphiques réutilisés ---------- */
// Droite quasi verticale : sert à dessiner une asymptote verticale avec le type « courbe ».
const verticale = (x0, nom, nomEn) => ({ f: x => -600 * (x - x0), pointille: true, nom, nomEn });
const courbeXe = (plus = {}) => ({
  type: 'courbe', x: [-1, 6], y: [-1, .6],
  courbes: [{ f: xe, nom: 'y = x e⁻ˣ', nomEn: .98 }],
  point: { x: .3, tangente: true, pas: .1 },
  lecture: ({ x, y, pente }) => r`$f(${d2(x)}) \approx ${d2(y)}$<small>${sens(pente)}</small>`,
  ...plus,
});
const graphe54 = (plus = {}) => ({
  type: 'courbe', x: [-3, 7], y: [-6, 10],
  courbes: [{ f: hyp, nom: 'f(x) = x + 1/(x − 2)', nomEn: .98 }, { f: x => x, pointille: true, nom: 'y = x', nomEn: .12 }, verticale(2, 'x = 2', .49)],
  point: { x: 4, pas: .1 },
  lecture: ({ x, y }) => Number.isFinite(y)
    ? r`$f(${d2(x)}) \approx ${d2(y)}$<small>écart avec la droite $y = x$ : $\dfrac{1}{x-2} \approx ${d2(y - x)}$</small>`
    : r`en $x = 2$, $f$ n'est pas définie<small>la courbe longe la droite verticale $x = 2$</small>`,
  ...plus,
});
const grapheCub = (plus = {}) => ({
  type: 'courbe', x: [-2.6, 2.6], y: [-6, 6],
  courbes: [{ f: cub, nom: 'f(x) = x³ − 3x', nomEn: .3 }],
  point: { x: -1.5, tangente: true, pas: .1 },
  reperes: [{ x: -1, y: 2, nom: '(−1 ; 2)', dessus: true }, { x: 1, y: -2, nom: '(1 ; −2)' }],
  lecture: ({ x, y, pente }) => r`$f(${d2(x)}) \approx ${d2(y)}$<small>${sens(pente)}</small>`,
  ...plus,
});
const grapheX2e = (plus = {}) => ({
  type: 'courbe', x: [-1, 8], y: [-.5, 4],
  courbes: [{ f: x2e, nom: 'f(x) = 3x²e⁻ˣ', nomEn: .7 }],
  point: { x: 1, tangente: true, pas: .1 },
  reperes: [{ x: 0, y: 0, nom: '(0 ; 0)' }, { x: 2, y: x2e(2), nom: '(2 ; 12e⁻²)', dessus: true }],
  lecture: ({ x, y, pente }) => r`$f(${d2(x)}) \approx ${d2(y)}$<small>${sens(pente)}</small>`,
  ...plus,
});
// f(x) = x² − 2mx + c sur [a ; b] : extremum global, avec le sommet dans l'intervalle ou en dehors.
const quadSur = max => {
  let m, a, b; do { m = entier(1, 8); a = entier(0, 6); b = a + entier(2, 5); } while (m === a || m === b || Math.abs(a - m) === Math.abs(b - m));
  const c = entier(0, 9), f = t => t * t - 2 * m * t + c, dedans = a < m && m < b;
  const loin = Math.abs(a - m) > Math.abs(b - m) ? a : b, pres = loin === a ? b : a;
  const bonne = max ? (loin === a ? 1 : 2) : dedans ? 0 : (pres === a ? 1 : 2);
  const V = x => `$${fr(f(x))}$, atteint en $x = ${x}$`, quoi = max ? 'maximum' : 'minimum', adj = max ? 'grande' : 'petite';
  const cand = dedans ? [a, m, b] : [a, b], val = x => `f(${x}) = ${fr(f(x))}`;
  const pourquoi = [a, b].map((x, i) => (i + 1 === bonne ? r`C'est la plus ${adj} des valeurs aux points candidats.`
    : r`Ce n'est pas la plus ${adj} valeur. Compare les candidats : ${cand.map(t => `$${val(t)}$`).join(', ')}.`));
  pourquoi.unshift(bonne === 0 ? r`$f'(x) = 2x - ${2 * m} = 0$ en $x = ${m}$, qui est dans l'intervalle, et $f$ est convexe : minimum global.`
    : !dedans ? r`$x = ${m}$ annule bien $f'$, mais il n'est pas dans $[${a}\,;${b}]$ : ce n'est pas un candidat.`
      : r`En $x = ${m}$, la fonction convexe $f$ atteint son <b>minimum</b>, pas son maximum.`);
  const x0 = [m, a, b][bonne];
  return { enonce: r`Soit $f(x) = ${poly([[1, 2], [-2 * m, 1], [c, 0]])}$ sur $[${a}\,;${b}]$. Son ${quoi} global est :`, choix: [V(m), V(a), V(b)], bonne, pourquoi,
    correction: [[r`Point critique.`, r`f'(x) = 2x - ${2 * m} = 0 \iff x = ${m}`],
      [dedans ? r`Il est intérieur à $[${a}\,;${b}]$ : trois candidats.` : r`Il est hors de $[${a}\,;${b}]$ : les seuls candidats sont les extrémités.`, cand.map(val).join(r` \qquad `)],
      [r`On garde la plus ${adj} valeur.`, r`\text{${quoi} global } ${fr(f(x0))} \text{ en } x = ${x0}`]] };
};
// Fonctions et intervalles pour « maximum global sur [a ; b] » : parfois à l'intérieur, parfois à une extrémité.
const CAS_GLOBAL = [
  { tex: 'x^{3} - 3x', f: cub, a: -2, b: 3, crit: [-1, 1], d: '3(x-1)(x+1)' },
  { tex: 'x^{3} - 3x', f: cub, a: -2, b: 4, crit: [-1, 1], d: '3(x-1)(x+1)' },
  { tex: 'x^{3} - 12x', f: x => x ** 3 - 12 * x, a: -3, b: 5, crit: [-2, 2], d: '3(x-2)(x+2)' },
  { tex: 'x^{3} - 12x', f: x => x ** 3 - 12 * x, a: -3, b: 3, crit: [-2, 2], d: '3(x-2)(x+2)' },
  { tex: 'x^{4} - 8x^{2} + 3', f: q3, a: -1, b: 4, crit: [0, 2], d: '4x(x-2)(x+2)' },
  { tex: '3x^{2} - x^{3}', f: lab5, a: 1, b: 4, crit: [2], d: '3x(2-x)' },
];
const TAB_XE =r`\begin{array}{c|ccccc} x & -\infty & & 1 & & +\infty \\ \hline f'(x) & & + & 0 & - & \\ \hline f(x) & -\infty & \nearrow & \dfrac{1}{e} & \searrow & 0 \end{array}`;
const TAB_X2E = r`\begin{array}{c|ccccccc} x & -\infty & & 0 & & 2 & & +\infty \\ \hline f'(x) & & - & 0 & + & 0 & - & \\ \hline f(x) & +\infty & \searrow & 0 & \nearrow & 12e^{-2} & \searrow & 0 \end{array}`;
const TAB_54 = r`\begin{array}{c|ccccccccc} x & -\infty & & 1 & & 2 & & 3 & & +\infty \\ \hline f'(x) & & + & 0 & - & \| & - & 0 & + & \\ \hline f(x) & -\infty & \nearrow & 0 & \searrow\; -\infty & \| & +\infty\; \searrow & 4 & \nearrow & +\infty \end{array}`;
const TAB_LAB4 = r`\begin{array}{c|ccccccc} x & -\infty & & -1 & & 2 & & +\infty \\ \hline f'(x) & & + & 0 & - & 0 & + & \\ \hline f(x) & -\infty & \nearrow & 13 & \searrow & -14 & \nearrow & +\infty \end{array}`;

/* ---------- Graphiques des questions d'interprétation (ajout du 4 décembre) ---------- */
// Une courbe à lire comme sur papier : ni point mobile ni lecture chiffrée, seulement des points nommés.
const vue = (courbes, x, y, reperes = [], plus = {}) => ({ type: 'courbe', x, y, courbes, reperes, ...plus });
const trotiB = x => 25 - .25 * (x - 20) ** 2;                   // Étude de cas, module 2 : bénéfice de TrotiGo
const Mcours = x => (x > 0 ? .5 * x + 20 + 300 / x : NaN);       // coût moyen de l'application du cours
const ventes = t => 50 * (1 - Math.exp(-.5 * t));               // ventes cumulées d'un nouveau produit

export default {
  id: 'optim',
  nom: 'Optimisation',
  quoi: "Trouver le maximum d'un bénéfice ou le minimum d'un coût.",
  notions: [
    /* ------------------------------------------------------------------ */
    {
      id: 'etude', nom: 'Étudier une fonction',
      etapes: [
        { titre: "Avant d'optimiser, on étudie la fonction",
          texte: r`<p class="idee">Optimiser, c'est chercher où une fonction est la plus grande (un bénéfice) ou la plus petite (un coût). Pour le savoir, il faut d'abord connaître son comportement.</p>
            <p>Le cours donne une méthode en cinq étapes, toujours dans le même ordre :</p>
            <ol><li><b>Domaine de définition</b> $D_f$ : où la fonction existe. On le réduit ensuite grâce aux symétries éventuelles.</li>
            <li><b>Dérivée</b> $f'$ et son <b>signe</b> : où la fonction monte, où elle descend.</li>
            <li><b>Limites</b> aux bornes du domaine, et <b>asymptotes</b>.</li>
            <li><b>Tableau de variations</b>, avec les valeurs de $f$ là où $f'(x) = 0$.</li>
            <li><b>Tracé</b> du graphe : asymptotes, tangentes horizontales, points du tableau.</li></ol>
            <p class="note">Fais glisser le point sur la courbe de $f(x) = x\,e^{-x}$. La droite blanche est la tangente : quand elle monte, $f$ monte. Quand elle est horizontale, tu es au sommet.</p>`,
          visuel: courbeXe() },
        { titre: 'Étape 1 : le domaine de définition',
          texte: r`<p class="idee">Le domaine de définition $D_f$ est l'ensemble des $x$ pour lesquels on peut calculer $f(x)$. Trois choses sont interdites.</p>
            <div class="regle">$$\dfrac{1}{u} : u \neq 0 \qquad \sqrt{u} : u \ge 0 \qquad \ln(u) : u > 0$$</div>
            <ul><li>On ne divise pas par zéro : $\dfrac{1}{x-2}$ n'existe pas en $x = 2$.</li>
            <li>Pas de racine carrée d'un nombre négatif : $\sqrt{9 - x^2}$ exige $9 - x^2 \ge 0$, soit $-3 \le x \le 3$.</li>
            <li>Pas de logarithme d'un nombre négatif ou nul : $\ln(3 - x)$ exige $x < 3$.</li></ul>
            <p>C'est la Proposition 5.1. Quand une fonction a plusieurs morceaux, il faut respecter toutes les conditions en même temps. Exemple 5.1 du cours : $f(x) = \dfrac{1}{2x} + \sqrt{4-x} + \ln(x+1)$.</p>`,
          lignes: [
            [r`Premier terme : un dénominateur. Il ne doit pas s'annuler.`, r`2x \neq 0 \iff x \neq 0`],
            [r`Deuxième terme : une racine carrée. Zéro est autorisé dessous.`, r`4 - x \ge 0 \iff x \le 4`],
            [r`Troisième terme : un logarithme. Zéro est interdit dedans.`, r`x + 1 > 0 \iff x > -1`],
            [r`On garde les $x$ qui respectent les trois conditions : entre $-1$ (exclu) et $4$ (inclus), en retirant $0$.`, r`D_f = \,]-1\,;0[\; \cup \;]0\,;4]`],
          ],
          visuel: { type: 'courbe', x: [-2, 5], y: [-6, 8], courbes: [{ f: dom }], point: { x: 1, pas: .1 },
            lecture: ({ x, y }) => Number.isFinite(y)
              ? r`$f(${d2(x)}) \approx ${d2(y)}$<small>$x$ est dans le domaine $]-1\,;0[\,\cup\,]0\,;4]$</small>`
              : r`$f(${d2(x)})$ n'existe pas<small>${x <= -1 ? r`$\ln(x+1)$ demande $x > -1$` : x > 4 ? r`$\sqrt{4-x}$ demande $x \le 4$` : 'on diviserait par zéro'}</small>` } },
        { titre: 'Étape 1 (suite) : les symétries',
          texte: r`<p class="idee">Si la courbe est symétrique, on n'étudie que la moitié et on complète par symétrie.</p>
            <div class="regle">$$f(-x) = f(x) : \text{paire} \qquad f(-x) = -f(x) : \text{impaire}$$</div>
            <ul><li><b>Paire</b> : courbe symétrique par rapport à l'axe des ordonnées (un miroir vertical).</li>
            <li><b>Impaire</b> : courbe symétrique par rapport à l'origine (un demi-tour autour de $O$).</li></ul>
            <p>Dans les deux cas, il suffit d'étudier $f$ sur $D_f \cap \mathbb{R}_+$, c'est-à-dire pour $x \ge 0$ (Proposition 5.2). Les deux exemples du cours :</p>
            <ul><li>$f(x) = 2x^5 - 3x^3$ est impaire : $f(-x) = -2x^5 + 3x^3 = -f(x)$.</li>
            <li>$g(x) = 7x^8 - 2x^2 + 3$ est paire : $g(-x) = g(x)$, car une puissance paire efface le signe.</li></ul>
            <p class="note">Plus général : si $f(a-h) = f(a+h)$ pour tout $h$, la courbe est symétrique par rapport à la droite verticale $x = a$, et il suffit d'étudier $f$ sur $[a\,;+\infty[$. Si $f(a-h) = -f(a+h)$, elle est symétrique par rapport au point $(a\,;0)$.</p>`,
          visuel: { type: 'courbe', x: [-1.25, 1.25], y: [-2, 6],
            courbes: [{ f: (x, p) => (p.k === 1 ? imp(x) : pai(x)) }],
            params: [{ id: 'k', nom: 'fonction', min: 1, max: 2, pas: 1, val: 1 }, { id: 'a', nom: '$x$', min: 0, max: 1, pas: .05, val: .8 }],
            reperes: p => { const f = p.k === 1 ? imp : pai; return [{ x: p.a, y: f(p.a), nom: 'x', dessus: true }, { x: -p.a, y: f(-p.a), nom: '−x', dessus: true }]; },
            lecture: ({ p }) => p.k === 1
              ? r`$f(x) = 2x^5 - 3x^3$ : $f(${fr(p.a)}) \approx ${d2(imp(p.a))}$ et $f(${fr(-p.a)}) \approx ${d2(imp(-p.a))}$<small>deux valeurs opposées : $f$ est impaire (symétrie par rapport à l'origine)</small>`
              : r`$g(x) = 7x^8 - 2x^2 + 3$ : $g(${fr(p.a)}) \approx ${d2(pai(p.a))}$ et $g(${fr(-p.a)}) \approx ${d2(pai(-p.a))}$<small>deux valeurs égales : $g$ est paire (symétrie par rapport à l'axe des ordonnées)</small>` } },
        { titre: 'Étape 2 : le signe de la dérivée',
          texte: r`<p class="idee">Le signe de $f'$ donne le sens de variation : $f' > 0$, la fonction monte ; $f' < 0$, elle descend ; $f' = 0$, la tangente est horizontale.</p>
            <p>La méthode pour trouver ce signe : <b>factoriser</b> $f'$, puis repérer les facteurs toujours positifs (une exponentielle, un carré). Le signe vient des facteurs qui restent.</p>
            <p>Exemple 5.3 du cours : $f(x) = x\,e^{-x}$, définie sur $\mathbb{R}$.</p>`,
          lignes: [
            [r`C'est un produit $u \times v$ avec $u = x$ et $v = e^{-x}$. Donc $u' = 1$ et $v' = -e^{-x}$.`, r`(uv)' = u'v + uv'`],
            [r`On applique la règle du produit.`, r`f'(x) = 1 \times e^{-x} + x \times \big(-e^{-x}\big) = e^{-x} - x\,e^{-x}`],
            [r`On factorise par $e^{-x}$.`, r`f'(x) = e^{-x}(1 - x)`],
            [r`$e^{-x}$ est toujours strictement positif. Le signe de $f'$ est donc celui de $1 - x$.`, r`f'(x) > 0 \iff x < 1 \qquad f'(x) < 0 \iff x > 1`],
            [r`$f$ monte jusqu'à $x = 1$, puis descend. Au sommet :`, r`f(1) = 1 \times e^{-1} = \dfrac{1}{e} \approx 0{,}37`],
          ],
          visuel: courbeXe({ reperes: [{ x: 1, y: xe(1), nom: '(1 ; 1/e)', dessus: true }] }) },
        { titre: 'Étapes 3 et 4 : limites et tableau de variations',
          texte: r`<p class="idee">Le tableau de variations résume tout : le signe de $f'$, le sens de $f$, les valeurs aux points clés et les limites aux bords.</p>
            <p>On reprend $f(x) = x\,e^{-x}$. Il manque les limites aux deux bouts du domaine $\mathbb{R}$ :</p>
            <ul><li>Quand $x \to -\infty$ : $x$ est très négatif et $e^{-x}$ est très grand. Le produit tend vers $-\infty$.</li>
            <li>Quand $x \to +\infty$ : $x$ grandit, mais $e^{-x}$ s'écrase vers 0 beaucoup plus vite. <b>L'exponentielle l'emporte sur la puissance</b> : le produit tend vers $0$.</li></ul>
            $$${TAB_XE}$$
            <p>Lecture : $f$ monte de $-\infty$ jusqu'à $\dfrac{1}{e}$ (atteint en $x = 1$), puis redescend en se rapprochant de $0$. La droite $y = 0$ est une asymptote horizontale en $+\infty$ (c'est la notion suivante).</p>`,
          visuel: courbeXe({ x: [-1, 9], point: { x: 5, tangente: true, pas: .1 }, reperes: [{ x: 1, y: xe(1), nom: '(1 ; 1/e)', dessus: true }] }) },
        { titre: r`Exemple résolu : $f(x) = 3x^{2}e^{-x}$`,
          texte: r`<p>On applique toute la méthode (exercice 2 du cours).</p>`,
          lignes: [
            [r`Domaine : rien d'interdit, ni division, ni racine, ni logarithme.`, r`D_f = \mathbb{R}`],
            [r`Règle du produit avec $u = 3x^2$ (donc $u' = 6x$) et $v = e^{-x}$ (donc $v' = -e^{-x}$).`, r`f'(x) = 6x\,e^{-x} - 3x^{2}e^{-x}`],
            [r`On factorise par $3x\,e^{-x}$.`, r`f'(x) = 3x\,e^{-x}(2 - x)`],
            [r`$3e^{-x} > 0$ : le signe de $f'$ est celui de $x(2-x)$, positif entre ses racines 0 et 2.`, r`f'(x) > 0 \iff 0 < x < 2`],
            [r`Valeurs de $f$ aux deux points où $f'$ s'annule.`, r`f(0) = 0 \qquad f(2) = 12\,e^{-2} \approx 1{,}62`],
            [r`Limites. En $-\infty$, $3x^2$ et $e^{-x}$ sont tous les deux très grands. En $+\infty$, l'exponentielle l'emporte sur la puissance.`, r`\lim_{x \to -\infty} f(x) = +\infty \qquad \lim_{x \to +\infty} f(x) = 0`],
            [r`Tableau de variations.`, TAB_X2E],
          ],
          visuel: grapheX2e() },
        { titre: 'À toi',
          question: { enonce: r`Le domaine de définition de $f(x) = \sqrt{x - 2} + \ln(5 - x)$ est :`, choix: [r`$[2\,;5[$`, r`$]2\,;5[$`, r`$[2\,;5]$`], bonne: 0,
            pourquoi: [r`La racine exige $x - 2 \ge 0$ (2 autorisé, $\sqrt{0} = 0$) ; le logarithme exige $5 - x > 0$ (5 interdit, $\ln(0)$ n'existe pas).`,
              r`Tu as exclu 2, comme pour un logarithme. Sous une racine carrée, zéro est autorisé : $\sqrt{2 - 2} = 0$.`,
              r`Tu as inclus 5 : en $x = 5$, on aurait $\ln(0)$, qui n'existe pas. Le contenu d'un logarithme doit être <b>strictement</b> positif.`] } },
      ],
      formules: [
        { tex: r`\dfrac{1}{u} : u \neq 0 \qquad \sqrt{u} : u \ge 0 \qquad \ln(u) : u > 0`, quand: 'Domaine de définition : les trois interdits (Proposition 5.1).', mots: 'domaine définition racine logarithme dénominateur' },
        { tex: r`f(-x) = f(x) : \text{paire} \qquad f(-x) = -f(x) : \text{impaire}`, quand: "Symétries : on étudie f pour x ≥ 0 puis on complète (axe des ordonnées si paire, origine si impaire).", mots: 'paire impaire symétrie' },
        { tex: r`f' > 0 : f \nearrow \qquad f' < 0 : f \searrow \qquad f' = 0 : \text{tangente horizontale}`, quand: 'Le signe de la dérivée donne le sens de variation.', mots: 'signe dérivée variations croissante décroissante tableau' },
        { tex: r`(uv)' = u'v + uv' \qquad \big(e^{u}\big)' = u'\,e^{u}`, quand: 'Rappel : dériver un produit, dériver une exponentielle.', mots: 'produit dérivée exponentielle rappel' },
      ],
      cartes: [
        { recto: r`Les cinq étapes de l'étude d'une fonction ?`, verso: r`Domaine (et symétries), dérivée et son signe, limites et asymptotes, tableau de variations, tracé.` },
        { recto: r`Quelles sont les trois valeurs interdites dans un domaine ?`, verso: r`Celles qui annulent un dénominateur, rendent négatif le dessous d'une racine, rendent négatif ou nul l'intérieur d'un $\ln$.` },
        { recto: r`Fonction paire : définition et symétrie ?`, verso: r`$f(-x) = f(x)$. Courbe symétrique par rapport à l'axe des ordonnées.` },
        { recto: r`Fonction impaire : définition et symétrie ?`, verso: r`$f(-x) = -f(x)$. Courbe symétrique par rapport à l'origine.` },
        { recto: r`Comment trouver le signe de $f'(x) = e^{-x}(1-x)$ ?`, verso: r`$e^{-x} > 0$ toujours, donc le signe est celui de $1 - x$ : positif pour $x < 1$, négatif pour $x > 1$.` },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'asymptotes', nom: 'Limites et asymptotes',
      etapes: [
        { titre: 'Une asymptote : une droite que la courbe longe',
          texte: r`<p class="idee">Une asymptote est une droite dont la courbe se rapproche de plus en plus. On la trouve en calculant une limite.</p>
            <p>Il y en a trois sortes (Définition 5.1) :</p>
            <ul><li><b>Verticale</b> $x = x_0$ : quand $f(x)$ part vers $\pm\infty$ lorsque $x$ s'approche de $x_0$.</li>
            <li><b>Horizontale</b> $y = \ell$ : quand $f(x)$ se stabilise vers le nombre $\ell$ lorsque $x \to +\infty$ ou $x \to -\infty$.</li>
            <li><b>Oblique</b> $y = ax + b$ : quand l'écart $f(x) - (ax+b)$ tend vers 0 lorsque $x \to \pm\infty$.</li></ul>
            <p><b>Où chercher ?</b> Aux bornes de chaque intervalle du domaine : en $\pm\infty$, et aux points exclus du domaine.</p>
            <p class="note">Sur le graphique : $f(x) = x + \dfrac{1}{x-2}$ a une asymptote verticale ($x = 2$) et une asymptote oblique ($y = x$). Déplace le point loin à droite : l'écart avec la droite fond.</p>`,
          visuel: graphe54() },
        { titre: 'Asymptote verticale : la fonction explose',
          texte: r`<div class="regle">$$\lim_{x \to x_0} f(x) = \pm\infty \;\Longrightarrow\; \text{asymptote verticale } x = x_0$$</div>
            <p>Il suffit que ce soit vrai d'un seul côté (à gauche ou à droite de $x_0$). On la cherche aux valeurs interdites : là où un dénominateur s'annule, au bord d'un logarithme.</p>
            <p>Exemple : $\dfrac{1}{x-2}$ près de 2.</p>
            <ul><li>$x \to 2^+$ veut dire : $x$ s'approche de 2 en restant <b>plus grand</b> que 2. Alors $x - 2$ est petit et positif, et 1 divisé par un petit nombre positif est très grand : la limite est $+\infty$.</li>
            <li>$x \to 2^-$ : $x$ reste <b>plus petit</b> que 2. Alors $x - 2$ est petit et négatif : la limite est $-\infty$.</li></ul>
            <p>Avec des nombres : pour $x = 2{,}1$ on trouve 10, pour $x = 2{,}01$ on trouve 100, pour $x = 2{,}001$ on trouve $1\,000$.</p>`,
          visuel: { type: 'courbe', x: [-2, 6], y: [-10, 10],
            courbes: [{ f: x => (Math.abs(x - 2) < .03 ? NaN : 1 / (x - 2)), nom: 'y = 1/(x − 2)', nomEn: .98 }, verticale(2, 'x = 2', .4875)],
            point: { x: 2.5, pas: .05 },
            lecture: ({ x, y }) => Number.isFinite(y)
              ? r`$x - 2 = ${d2(x - 2)}$ donc $\dfrac{1}{x-2} \approx ${d2(y)}$<small>${x > 2 ? 'à droite de 2 : la courbe part vers +∞' : 'à gauche de 2 : la courbe part vers −∞'}</small>`
              : r`en $x = 2$, on diviserait par zéro<small>la fonction n'est pas définie</small>` } },
        { titre: 'Asymptote horizontale : la fonction se stabilise',
          texte: r`<div class="regle">$$\lim_{x \to +\infty} f(x) = \ell \;\Longrightarrow\; \text{asymptote horizontale } y = \ell$$</div>
            <p>Même chose si la limite est prise en $-\infty$. Ici $\ell$ est un nombre (pas l'infini).</p>
            <ul><li>$f(x) = 2 - \dfrac{1}{x}$ : quand $x \to +\infty$, $\dfrac{1}{x} \to 0$, donc $f(x) \to 2$. Asymptote horizontale $y = 2$.</li>
            <li>$f(x) = x\,e^{-x}$ : l'exponentielle l'emporte sur la puissance, $f(x) \to 0$. Asymptote horizontale $y = 0$ en $+\infty$.</li></ul>
            <p>Deux limites à connaître : $\dfrac{1}{x} \to 0$ quand $x \to \pm\infty$, et $e^{-x} \to 0$ quand $x \to +\infty$.</p>`,
          visuel: { type: 'courbe', x: [0, 20], y: [0, 2.5],
            courbes: [{ f: x => (x > 0 ? 2 - 1 / x : NaN), nom: 'y = 2 − 1/x', nomEn: .5, nomDessous: true }, { f: () => 2, pointille: true, nom: 'y = 2', nomEn: .98 }],
            point: { x: 2, min: .5, pas: .5 },
            lecture: ({ x, y }) => r`$f(${fr(x)}) = 2 - \dfrac{1}{${fr(x)}} \approx ${fr(y, 3, true)}$<small>écart avec la droite $y = 2$ : $\dfrac{1}{x} \approx ${fr(1 / x, 3, true)}$, de plus en plus petit</small>` } },
        { titre: 'Asymptote oblique et position relative',
          texte: r`<div class="regle">$$\lim_{x \to \pm\infty} \big[f(x) - (ax+b)\big] = 0 \;\Longrightarrow\; \text{asymptote oblique } y = ax + b$$</div>
            <p class="idee">En pratique, on écrit $f(x)$ sous la forme « une droite + un reste qui tend vers 0 ». La droite est l'asymptote.</p>
            <p>Exemple : $f(x) = x + \dfrac{1}{x-2}$. Le reste $\dfrac{1}{x-2}$ tend vers 0 en $\pm\infty$ : l'asymptote oblique est $y = x$.</p>
            <p><b>Position relative.</b> On regarde le signe de l'écart $f(x) - (ax+b)$ :</p>
            <ul><li>écart positif : la courbe est <b>au-dessus</b> de l'asymptote ;</li><li>écart négatif : elle est <b>au-dessous</b>.</li></ul>
            <p>Ici l'écart vaut $\dfrac{1}{x-2}$ : positif pour $x > 2$ (courbe au-dessus), négatif pour $x < 2$ (courbe au-dessous).</p>`,
          visuel: graphe54({ lecture: ({ x, y }) => Number.isFinite(y)
            ? r`écart $f(x) - x = \dfrac{1}{x-2} \approx ${d2(y - x)}$<small>${y > x ? 'positif : la courbe est au-dessus de la droite y = x' : 'négatif : la courbe est au-dessous de la droite y = x'}</small>`
            : r`en $x = 2$, $f$ n'est pas définie<small>c'est l'asymptote verticale</small>` }) },
        { titre: r`Exemple résolu : $f(x) = x + \dfrac{1}{x-2}$, les variations`,
          texte: r`<p>C'est l'Exemple 5.4 du cours. On commence par le domaine et la dérivée.</p>`,
          lignes: [
            [r`Domaine : le dénominateur s'annule en 2.`, r`D_f = \,]-\infty\,;2[\; \cup \;]2\,;+\infty[`],
            [r`Dérivée : celle de $x$ est 1, celle de $\dfrac{1}{x-2}$ est $-\dfrac{1}{(x-2)^2}$.`, r`f'(x) = 1 - \dfrac{1}{(x-2)^{2}}`],
            [r`On met au même dénominateur.`, r`f'(x) = \dfrac{(x-2)^{2} - 1}{(x-2)^{2}}`],
            [r`Le numérateur est une différence de deux carrés : $A^2 - 1 = (A-1)(A+1)$ avec $A = x - 2$.`, r`f'(x) = \dfrac{(x-1)(x-3)}{(x-2)^{2}}`],
            [r`Le dénominateur est un carré : toujours positif. Le signe est celui de $(x-1)(x-3)$, positif à l'extérieur des racines 1 et 3.`, r`f'(x) > 0 \iff x < 1 \text{ ou } x > 3`],
            [r`Entre 1 et 3 (sauf en 2, hors du domaine), $f'$ est négative. Valeurs aux deux points critiques :`, r`f(1) = 1 + \dfrac{1}{-1} = 0 \qquad f(3) = 3 + \dfrac{1}{1} = 4`],
          ],
          visuel: graphe54({ point: { x: 0, pas: .1, tangente: true }, reperes: [{ x: 1, y: 0, nom: '(1 ; 0)', dessus: true }, { x: 3, y: 4, nom: '(3 ; 4)' }],
            lecture: ({ x, y, pente }) => Number.isFinite(y) ? r`$f(${d2(x)}) \approx ${d2(y)}$<small>${sens(pente)}</small>` : r`en $x = 2$, $f$ n'est pas définie<small>pas de tangente ici</small>` }) },
        { titre: 'Exemple résolu (suite) : limites, asymptotes, tableau',
          lignes: [
            [r`En 2 par la droite : $x - 2$ est petit et positif.`, r`\lim_{x \to 2^{+}} f(x) = +\infty`],
            [r`En 2 par la gauche : $x - 2$ est petit et négatif.`, r`\lim_{x \to 2^{-}} f(x) = -\infty`],
            [r`La fonction explose en 2 : asymptote verticale.`, r`x = 2`],
            [r`En $\pm\infty$, $\dfrac{1}{x-2}$ tend vers 0 : $f$ se comporte comme $x$.`, r`\lim_{x \to +\infty} f(x) = +\infty \qquad \lim_{x \to -\infty} f(x) = -\infty`],
            [r`L'écart avec la droite $y = x$ tend vers 0 : asymptote oblique.`, r`f(x) - x = \dfrac{1}{x-2} \to 0 \quad\Longrightarrow\quad y = x`],
            [r`Position : l'écart est positif pour $x > 2$ (courbe au-dessus), négatif pour $x < 2$ (courbe au-dessous).`, ''],
            [r`Tableau complet. La double barre marque la valeur interdite.`, TAB_54],
          ],
          visuel: graphe54({ reperes: [{ x: 1, y: 0, nom: '(1 ; 0)', dessus: true }, { x: 3, y: 4, nom: '(3 ; 4)' }] }) },
        { titre: 'À toi',
          question: { enonce: r`La courbe de $f(x) = \dfrac{5x + 1}{x - 3}$ admet pour asymptotes :`, choix: [r`$y = 5$ (horizontale) et $x = 3$ (verticale)`, r`$x = 5$ (verticale) et $y = 3$ (horizontale)`, r`$y = 5$ seulement : un quotient n'a d'asymptote verticale que si le numérateur s'annule aussi`], bonne: 0,
            pourquoi: [r`En $\pm\infty$, $f(x)$ se comporte comme $\dfrac{5x}{x} = 5$. En 3, le dénominateur s'annule et le numérateur vaut 16 : $f(x) \to \pm\infty$.`,
              r`Tu as échangé les rôles. La limite en l'infini (5) donne une droite <b>horizontale</b> $y = 5$ ; la valeur interdite (3) donne une droite <b>verticale</b> $x = 3$.`,
              r`C'est l'inverse : si le numérateur s'annulait aussi en 3, la fraction pourrait se simplifier et la limite rester finie. Ici il vaut 16 : la limite est infinie.`] } },
      ],
      formules: [
        { tex: r`\lim_{x \to x_0} f(x) = \pm\infty \;\Longrightarrow\; \text{asymptote verticale } x = x_0`, quand: 'À chercher aux valeurs exclues du domaine.', mots: 'asymptote verticale limite infini' },
        { tex: r`\lim_{x \to \pm\infty} f(x) = \ell \;\Longrightarrow\; \text{asymptote horizontale } y = \ell`, quand: 'Quand f se stabilise vers un nombre en +∞ ou en −∞.', mots: 'asymptote horizontale limite' },
        { tex: r`\lim_{x \to \pm\infty} \big[f(x) - (ax+b)\big] = 0 \;\Longrightarrow\; \text{asymptote oblique } y = ax+b`, quand: 'Quand f(x) = droite + reste qui tend vers 0.', mots: 'asymptote oblique limite droite' },
        { tex: r`f(x) - (ax+b) > 0 : \text{au-dessus} \qquad f(x) - (ax+b) < 0 : \text{au-dessous}`, quand: "Position de la courbe par rapport à son asymptote y = ax + b.", mots: 'position relative asymptote dessus dessous' },
      ],
      cartes: [
        { recto: r`Quand a-t-on une asymptote verticale $x = x_0$ ?`, verso: r`Quand $f(x) \to \pm\infty$ lorsque $x \to x_0$ (même d'un seul côté).` },
        { recto: r`Quand a-t-on une asymptote horizontale $y = \ell$ ?`, verso: r`Quand $f(x) \to \ell$ lorsque $x \to +\infty$ ou $x \to -\infty$.` },
        { recto: r`Quand a-t-on une asymptote oblique $y = ax + b$ ?`, verso: r`Quand $f(x) - (ax+b) \to 0$ en $\pm\infty$.` },
        { recto: r`Comment savoir si la courbe est au-dessus de son asymptote $y = ax+b$ ?`, verso: r`On étudie le signe de $f(x) - (ax+b)$ : positif, au-dessus ; négatif, au-dessous.` },
        { recto: r`Limite de $x\,e^{-x}$ en $+\infty$ ?`, verso: r`$0$ : l'exponentielle l'emporte sur la puissance. Asymptote horizontale $y = 0$.` },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'concavite', nom: 'Concave ou convexe',
      etapes: [
        { titre: 'Chapeau ou coupe',
          texte: r`<p class="idee">Une fonction <b>concave</b> a la forme d'un chapeau : elle se courbe vers le bas. Une fonction <b>convexe</b> a la forme d'une coupe : elle se courbe vers le haut.</p>
            <p>Pour le dire proprement, on trace une <b>corde</b> : le segment qui relie deux points de la courbe.</p>
            <ul><li>$f$ est <b>concave</b> sur $I$ si toute corde est <b>sous</b> le graphe.</li>
            <li>$f$ est <b>convexe</b> sur $I$ si toute corde est <b>au-dessus</b> du graphe.</li></ul>
            <p>Retourner la courbe transforme une coupe en chapeau : $f$ est convexe si et seulement si $-f$ est concave (Proposition 5.3).</p>
            <p>Pourquoi s'y intéresser ? En économie on maximise un profit ou une utilité, on minimise un coût. C'est facile quand la fonction est concave (un chapeau a un seul sommet) ou convexe (une coupe a un seul fond).</p>
            <p class="note">Sur le graphique, la corde est le segment clair entre les deux points blancs. Change la courbure avec le curseur et regarde de quel côté elle passe.</p>`,
          visuel: { type: 'courbe', x: [-3, 3], y: [-5, 5],
            courbes: [{ f: (x, p) => p.c * (x * x - 4) }, { f: (x, p) => (x < -1 || x > 2 ? NaN : -3 * p.c + p.c * (x + 1)) }],
            params: [{ id: 'c', nom: 'courbure $c$', min: -1, max: 1, pas: .25, val: -1 }],
            reperes: p => [{ x: -1, y: -3 * p.c }, { x: 2, y: 0 }],
            lecture: ({ p }) => r`$f(x) = ${fr(p.c)}\,(x^2 - 4)$ et $f''(x) = ${fr(2 * p.c)}$<small>${p.c < 0 ? 'chapeau : la corde passe sous la courbe, f est concave' : p.c > 0 ? 'coupe : la corde passe au-dessus de la courbe, f est convexe' : 'une droite : la corde est sur la courbe, cas limite (à la fois concave et convexe)'}</small>` } },
        { titre: 'La définition du cours, avec α',
          texte: r`<p>Pour tous $a, b$ dans $I$ et tout $\alpha \in [0\,;1]$ (Définition 5.2) :</p>
            <div class="regle">$$f\big(\alpha a + (1-\alpha)b\big) \;\ge\; \alpha f(a) + (1-\alpha)f(b) \quad \text{: concave}$$ $$f\big(\alpha a + (1-\alpha)b\big) \;\le\; \alpha f(a) + (1-\alpha)f(b) \quad \text{: convexe}$$</div>
            <p>Comment la lire :</p>
            <ul><li>$\alpha a + (1-\alpha)b$ est un point situé entre $a$ et $b$ ($\alpha = 1$ donne $a$, $\alpha = 0$ donne $b$, $\alpha = 0{,}5$ donne le milieu).</li>
            <li>À gauche : la hauteur de la <b>courbe</b> en ce point.</li>
            <li>À droite : la hauteur de la <b>corde</b> au même endroit.</li></ul>
            <p>Concave veut donc dire : courbe $\ge$ corde, partout entre $a$ et $b$.</p>
            <p>Exemple avec $f(x) = \sqrt{x}$, $a = 1$, $b = 9$, $\alpha = 0{,}5$ : le point est 5. Courbe : $\sqrt{5} \approx 2{,}24$. Corde : $0{,}5 \times 1 + 0{,}5 \times 3 = 2$. On a bien $2{,}24 \ge 2$.</p>
            <p class="note"><b>Strictement</b> concave ou convexe (Définition 5.3) : l'inégalité est stricte ($>$ ou $<$) dès que $a \neq b$ et $\alpha \in \,]0\,;1[$. La courbe n'a aucun morceau droit.</p>`,
          visuel: { type: 'courbe', x: [0, 10], y: [0, 3.5],
            courbes: [{ f: x => Math.sqrt(x), nom: 'y = √x', nomEn: .98 }, { f: x => (x < 1 || x > 9 ? NaN : 1 + (x - 1) / 4), nom: 'corde', nomEn: .3, nomDessous: true }],
            params: [{ id: 'al', nom: r`$\alpha$`, min: 0, max: 1, pas: .05, val: .5 }],
            reperes: p => { const m = p.al + (1 - p.al) * 9; return [{ x: m, y: Math.sqrt(m), nom: 'courbe', dessus: true }, { x: m, y: 1 + (m - 1) / 4, nom: 'corde' }]; },
            lecture: ({ p }) => { const m = p.al + (1 - p.al) * 9; return r`point $\alpha a + (1-\alpha)b = ${d2(m)}$ : courbe $\approx ${d2(Math.sqrt(m))}$, corde $= ${d2(1 + (m - 1) / 4)}$<small>courbe $\ge$ corde pour tout $\alpha$ : $\sqrt{x}$ est concave</small>`; } } },
        { titre: 'Le test pratique : le signe de la dérivée seconde',
          texte: r`<p class="idee">On ne trace pas des cordes à chaque fois. On calcule $f''$ et on regarde son signe.</p>
            <div class="regle">$$f \text{ concave sur } I \iff f''(x) \le 0 \text{ pour tout } x \in I$$ $$f \text{ convexe sur } I \iff f''(x) \ge 0 \text{ pour tout } x \in I$$</div>
            <p>C'est la Proposition 5.4, pour $f$ deux fois dérivable sur un intervalle ouvert $I$. Si $f'' < 0$ partout, $f$ est <b>strictement</b> concave. Si $f'' > 0$ partout, <b>strictement</b> convexe.</p>
            <p>Pourquoi : $f'' \le 0$ veut dire que $f'$ diminue. La pente baisse quand on avance, la courbe se courbe vers le bas.</p>`,
          lignes: [
            [r`$f(x) = x^2$ sur $\mathbb{R}$.`, r`f''(x) = 2 > 0 \;\Longrightarrow\; \text{strictement convexe}`],
            [r`$f(x) = e^x$ sur $\mathbb{R}$.`, r`f''(x) = e^{x} > 0 \;\Longrightarrow\; \text{strictement convexe}`],
            [r`$f(x) = \ln(x)$ sur $]0\,;+\infty[$ : $f'(x) = \dfrac{1}{x}$.`, r`f''(x) = -\dfrac{1}{x^{2}} < 0 \;\Longrightarrow\; \text{strictement concave}`],
          ],
          visuel: { type: 'courbe', x: [-2.5, 4], y: [-3, 8],
            courbes: [{ f: (x, p) => (p.k === 1 ? x * x : p.k === 2 ? Math.exp(x) : x > 0 ? Math.log(x) : NaN) }],
            params: [{ id: 'k', nom: 'fonction', min: 1, max: 3, pas: 1, val: 1 }],
            point: { x: 1, tangente: true, pas: .1 },
            lecture: ({ x, y, pente, p }) => !Number.isFinite(y) || !Number.isFinite(pente) ? r`$\ln(x)$ n'existe que pour $x > 0$<small>ramène le point à droite de l'axe vertical</small>`
              : p.k === 1 ? r`$f(x) = x^2$ : $f''(x) = 2 > 0$, convexe<small>pente en $x = ${d2(x)}$ : $\approx ${d2(pente)}$. Elle augmente quand $x$ avance</small>`
              : p.k === 2 ? r`$f(x) = e^x$ : $f''(${d2(x)}) \approx ${d2(Math.exp(x))} > 0$, convexe<small>pente $\approx ${d2(pente)}$. Elle augmente quand $x$ avance</small>`
              : r`$f(x) = \ln(x)$ : $f''(${d2(x)}) \approx ${d2(-1 / (x * x))} < 0$, concave<small>pente $\approx ${d2(pente)}$. Elle diminue quand $x$ avance</small>` } },
        { titre: "Ni l'un ni l'autre : le point d'inflexion",
          texte: r`<p class="idee">Une fonction n'est pas forcément concave ou convexe sur tout son domaine. Elle peut changer de courbure en route.</p>
            <p>Exemple du cours : $f(x) = x^3$, avec $f''(x) = 6x$.</p>
            <ul><li>Sur $\mathbb{R}_-$ : $f''(x) \le 0$, donc $f$ est concave.</li>
            <li>Sur $\mathbb{R}_+$ : $f''(x) \ge 0$, donc $f$ est convexe.</li>
            <li>Sur $\mathbb{R}$ entier : ni concave ni convexe.</li></ul>
            <p>Le point où la concavité change s'appelle un <b>point d'inflexion</b> : c'est un point où $f''$ change de signe. Pour $x^3$, c'est en $x = 0$.</p>
            <div class="piege"><b>Piège.</b> Pour répondre « convexe sur $I$ », il faut $f'' \ge 0$ <b>partout</b> sur $I$. Si $f''$ change de signe sur $I$, la réponse est « ni l'un ni l'autre ».</div>`,
          visuel: { type: 'courbe', x: [-2, 2], y: [-5, 5],
            courbes: [{ f: x => x ** 3, nom: 'y = x³', nomEn: .9 }],
            point: { x: -1, tangente: true, pas: .1 },
            reperes: [{ x: 0, y: 0, nom: "point d'inflexion" }],
            lecture: ({ x }) => r`$f''(${d2(x)}) = 6 \times (${d2(x)}) = ${d2(6 * x)}$<small>${x < -.001 ? 'négatif : ici la courbe est concave (chapeau)' : x > .001 ? 'positif : ici la courbe est convexe (coupe)' : "nul : c'est le point d'inflexion, la concavité change"}</small>` } },
        { titre: 'Exemple résolu : trois fonctions',
          texte: r`<p>Convexe, concave, ou ni l'un ni l'autre ? On calcule $f''$ et on regarde son signe sur tout le domaine (exercice 1 du cours).</p>`,
          lignes: [
            [r`$f(x) = 7x^4 + 8x^2$ sur $\mathbb{R}$. On dérive deux fois.`, r`f'(x) = 28x^{3} + 16x \qquad f''(x) = 84x^{2} + 16`],
            [r`Un carré est positif ou nul, donc $f''(x) \ge 16 > 0$ partout.`, r`f \text{ strictement convexe sur } \mathbb{R}`],
            [r`$g(x) = 7x^4 - 8x^2$ sur $\mathbb{R}$.`, r`g'(x) = 28x^{3} - 16x \qquad g''(x) = 84x^{2} - 16`],
            [r`Cette fois le signe peut changer. On teste deux valeurs.`, r`g''(0) = -16 < 0 \qquad g''(1) = 68 > 0`],
            [r`$g''$ n'est ni partout positive ni partout négative.`, r`g \text{ ni convexe ni concave sur } \mathbb{R}`],
            [r`$h(x) = 2\ln(x) - 4x^3$ sur $]0\,;+\infty[$.`, r`h'(x) = \dfrac{2}{x} - 12x^{2} \qquad h''(x) = -\dfrac{2}{x^{2}} - 24x`],
            [r`Pour $x > 0$, les deux termes sont négatifs.`, r`h''(x) < 0 \;\Longrightarrow\; h \text{ strictement concave sur } ]0\,;+\infty[`],
            [r`Pour aller plus loin sur $g$ : $g''(x) = 0$ donne $x^2 = \dfrac{16}{84} = \dfrac{4}{21}$. $g$ est concave entre ces deux points d'inflexion, convexe à l'extérieur.`, r`x = \pm\dfrac{2}{\sqrt{21}} \approx \pm 0{,}44`],
          ],
          visuel: { type: 'courbe', x: [-1.3, 1.3], y: [-3, 5],
            courbes: [{ f: x => 7 * x ** 4 - 8 * x * x, nom: 'g(x) = 7x⁴ − 8x²', nomEn: .93 }],
            point: { x: 0, tangente: true, pas: .05 },
            reperes: [-1, 1].map(s => ({ x: s * 2 / Math.sqrt(21), y: 7 * (4 / 21) ** 2 - 8 * 4 / 21, nom: 'inflexion' })),
            lecture: ({ x }) => r`$g''(${d2(x)}) = 84 \times (${d2(x)})^2 - 16 \approx ${d2(84 * x * x - 16)}$<small>${84 * x * x - 16 < 0 ? 'négatif : ici g est concave' : 'positif : ici g est convexe'}</small>` } },
        { titre: "Application : l'utilité, croissante et concave",
          texte: r`<p>En microéconomie, $U(x)$ mesure la satisfaction (l'« utilité ») d'un agent qui consomme une quantité $x$ d'un bien.</p>
            <ul><li>Plus il consomme, plus il est satisfait : $U$ est <b>croissante</b>, $U' > 0$.</li>
            <li>Mais chaque unité supplémentaire apporte de moins en moins : $U'$ décroît, donc $U'' \le 0$. $U$ est <b>concave</b>.</li></ul>
            <div class="regle">$$U' > 0 \quad\text{et}\quad U'' \le 0$$</div>
            <p>$U'$ s'appelle l'<b>utilité marginale</b> : ce que rapporte une unité de plus. Elle est décroissante. Les trois exemples classiques du cours :</p>
            <ul><li>$U(x) = \ln(x)$, $x > 0$ : $U'(x) = \dfrac{1}{x} > 0$ et $U''(x) = -\dfrac{1}{x^2} < 0$.</li>
            <li>$U(x) = \sqrt{x}$, $x > 0$ : $U'(x) = \dfrac{1}{2\sqrt{x}} > 0$ et $U''(x) = -\dfrac{1}{4x\sqrt{x}} < 0$.</li>
            <li>$U(x) = -e^{-x}$, $x \in \mathbb{R}$ : $U'(x) = e^{-x} > 0$ et $U''(x) = -e^{-x} < 0$.</li></ul>`,
          visuel: { type: 'courbe', x: [0, 16], y: [0, 4.5], axes: ['quantité x', 'utilité U'],
            courbes: [{ f: x => Math.sqrt(x), nom: 'U(x) = √x', nomEn: .98, nomDessous: true }],
            point: { x: 1, min: .25, tangente: true, pas: .25 },
            lecture: ({ x, y }) => r`$U(${fr(x)}) = \sqrt{${fr(x)}} \approx ${d2(y)}$<small>utilité marginale $U'(x) = \dfrac{1}{2\sqrt{x}} \approx ${fr(1 / (2 * Math.sqrt(x)), 3, true)}$ : elle baisse quand $x$ augmente</small>` } },
        { titre: 'À toi',
          question: { enonce: r`La fonction $f(x) = x^3 - 6x^2$ est :`, choix: [r`concave sur $]-\infty\,;2]$, convexe sur $[2\,;+\infty[$`, r`convexe sur $]-\infty\,;2]$, concave sur $[2\,;+\infty[$`, r`concave sur $[0\,;4]$, convexe ailleurs`], bonne: 0,
            pourquoi: [r`$f''(x) = 6x - 12$ : négative pour $x < 2$ (chapeau), positive pour $x > 2$ (coupe).`,
              r`Le sens est inversé : $f''(0) = -12 < 0$, donc $f$ est concave à gauche de 2.`,
              r`0 et 4 annulent $f'(x) = 3x^2 - 12x$ : ce sont les points critiques. La concavité se lit sur le signe de $f''$, pas sur celui de $f'$.`] } },
      ],
      formules: [
        { tex: r`f \text{ concave sur } I \iff f''(x) \le 0 \;\; \forall x \in I`, quand: 'Test de concavité (Proposition 5.4) : forme de chapeau, corde sous le graphe.', mots: 'concave dérivée seconde chapeau' },
        { tex: r`f \text{ convexe sur } I \iff f''(x) \ge 0 \;\; \forall x \in I`, quand: 'Test de convexité (Proposition 5.4) : forme de coupe, corde au-dessus du graphe.', mots: 'convexe dérivée seconde coupe' },
        { tex: r`f\big(\alpha a + (1-\alpha)b\big) \ge \alpha f(a) + (1-\alpha)f(b)`, quand: 'Définition de concave (≤ pour convexe), pour tous a, b dans I et α dans [0 ; 1].', mots: 'définition concave convexe corde alpha' },
        { tex: r`f \text{ convexe} \iff -f \text{ concave}`, quand: 'Proposition 5.3 : on passe du minimum au maximum en changeant f en −f.', mots: 'convexe concave opposé' },
        { tex: r`U' > 0 \quad\text{et}\quad U'' \le 0`, quand: "Fonction d'utilité : croissante et concave (utilité marginale décroissante).", mots: 'utilité marginale concave croissante' },
      ],
      cartes: [
        { recto: r`$f'' \ge 0$ sur tout $I$ : que dire de $f$ ?`, verso: r`$f$ est convexe sur $I$ (forme de coupe).` },
        { recto: r`$f'' \le 0$ sur tout $I$ : que dire de $f$ ?`, verso: r`$f$ est concave sur $I$ (forme de chapeau).` },
        { recto: r`Concave : où passe la corde ?`, verso: r`Sous le graphe. (Convexe : au-dessus.)` },
        { recto: r`Qu'est-ce qu'un point d'inflexion ?`, verso: r`Un point où la concavité change, c'est-à-dire où $f''$ change de signe.` },
        { recto: r`$\ln(x)$, $e^x$, $x^2$ : concave ou convexe ?`, verso: r`$\ln$ est concave ($f'' = -\frac{1}{x^2} < 0$). $e^x$ et $x^2$ sont convexes ($f'' > 0$).` },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'extrema', nom: 'Extrema locaux et globaux',
      etapes: [
        { titre: 'Maximum global : le point le plus haut de tous',
          texte: r`<p class="idee">Le maximum global, c'est la plus grande valeur que prend la fonction sur tout l'intervalle. Le minimum global, la plus petite.</p>
            <div class="regle">$$f(x) \le f(x_0) \text{ pour tout } x \in I \quad \text{: maximum global en } x_0$$ $$f(x) \ge f(x_0) \text{ pour tout } x \in I \quad \text{: minimum global en } x_0$$</div>
            <p>Deux choses à ne pas confondre :</p>
            <ul><li><b>où</b> il est atteint : c'est une abscisse, $x_0$ ;</li><li><b>combien</b> il vaut : c'est une hauteur, $f(x_0)$.</li></ul>
            <p>Vocabulaire : un <b>extremum</b> est un maximum ou un minimum (au pluriel : des extrema). Il est <b>strict</b> si l'inégalité est stricte pour tout $x \neq x_0$ : le sommet n'est atteint qu'en un seul point.</p>
            <p class="note">Déplace le sommet avec les deux curseurs : l'un change l'endroit, l'autre la valeur.</p>`,
          visuel: { type: 'courbe', x: [-4, 5], y: [-2, 6],
            courbes: [{ f: (x, p) => p.b - (x - p.a) ** 2 }],
            params: [{ id: 'a', nom: 'endroit $x_0$', min: -2, max: 3, pas: .5, val: 1 }, { id: 'b', nom: 'valeur $f(x_0)$', min: 1, max: 5, pas: .5, val: 4 }],
            reperes: p => [{ x: p.a, y: p.b, nom: 'sommet', dessus: true }],
            lecture: ({ p }) => r`maximum global : il vaut $${fr(p.b)}$, il est atteint en $x = ${fr(p.a)}$<small>$f(x) = ${fr(p.b)} - (${moins(p.a)})^2$ : on retire un carré, donc $f(x) \le ${fr(p.b)}$ partout</small>` } },
        { titre: 'Maximum local : le plus haut de son voisinage',
          texte: r`<p class="idee">Un maximum local est plus haut que ses voisins immédiats. Mais la fonction peut monter plus haut ailleurs. Pense à une colline dans une chaîne de montagnes.</p>
            <p>Définition 5.5 : $f$ admet un <b>maximum local</b> en $x_0$ s'il existe $\varepsilon > 0$ tel que $f(x) \le f(x_0)$ pour tout $x \in I \,\cap\, ]x_0 - \varepsilon\,;x_0 + \varepsilon[$. Pour un minimum local, on remplace $\le$ par $\ge$.</p>
            <p>Traduction : $]x_0 - \varepsilon\,;x_0 + \varepsilon[$ est une petite fenêtre autour de $x_0$. On demande seulement que $f(x_0)$ soit la plus grande valeur <b>dans cette fenêtre</b>.</p>
            <p>Exemple 5.6 : $f(x) = x^3 - 3x$ sur $\mathbb{R}$ admet un maximum local en $x = -1$ (valeur 2) et un minimum local en $x = 1$ (valeur $-2$). Aucun des deux n'est global : $f(x) \to +\infty$ en $+\infty$ et $f(x) \to -\infty$ en $-\infty$.</p>`,
          visuel: grapheCub({ point: { x: -1, pas: .1 },
            lecture: ({ x, y }) => r`$f(${d2(x)}) \approx ${d2(y)}$<small>${y > 2.0001 ? "plus haut que le maximum local 2 : ce maximum n'est pas global" : y < -2.0001 ? "plus bas que le minimum local −2 : ce minimum n'est pas global" : 'entre −2 et 2 : va voir plus loin à droite ou à gauche'}</small>` }) },
        { titre: 'Deux précisions de vocabulaire',
          texte: r`<div class="regle">$$\text{extremum global} \;\Longrightarrow\; \text{extremum local}$$</div>
            <p>Le plus haut de tous est forcément le plus haut de son voisinage. <b>La réciproque est fausse</b> : un extremum local n'est pas toujours global (voir $x^3 - 3x$).</p>
            <p class="idee">Un point $x_0$ de $I$ est un <b>point intérieur</b> s'il n'est pas une extrémité de $I$.</p>
            <ul><li>Pour $I = \,]1\,;4[$ : tous les points sont intérieurs.</li>
            <li>Pour $I = [1\,;4]$ : tous les points sont intérieurs, sauf $x_0 = 1$ et $x_0 = 4$.</li></ul>
            <p>Cette distinction va beaucoup servir : les règles avec $f'(x_0) = 0$ ne valent qu'aux points intérieurs. Les extrémités se traitent à part.</p>` },
        { titre: "Local ou global ? Ça dépend de l'intervalle",
          texte: r`<p>On reprend $f(x) = 3x^2e^{-x}$, étudiée dans la première notion : un creux en $x = 0$ (valeur 0) et une bosse en $x = 2$ (valeur $12e^{-2} \approx 1{,}62$).</p>
            <ul><li><b>Sur $\mathbb{R}$</b> : $f(x) \to +\infty$ quand $x \to -\infty$. Donc 1,62 n'est pas la plus grande valeur : en $x = 2$, c'est un maximum local, pas global.</li>
            <li><b>Sur $[0\,;+\infty[$</b> : $f$ monte de 0 à 1,62 puis redescend vers 0. Cette fois $x = 2$ est un maximum <b>global</b>.</li>
            <li>En $x = 0$ : minimum <b>global</b> sur $\mathbb{R}$, car $f(x) = 3x^2e^{-x} \ge 0 = f(0)$ pour tout $x$.</li></ul>
            <p class="idee">Le caractère local ou global d'un extremum dépend toujours de l'intervalle considéré.</p>
            <p class="note">Déplace la borne gauche $a$ : à partir de quel moment la bosse en $x = 2$ devient-elle le point le plus haut de $[a\,;+\infty[$ ?</p>`,
          visuel: { type: 'courbe', x: [-1.2, 8], y: [0, 9],
            courbes: [{ f: (x, p) => (x < p.a - 1e-9 ? NaN : x2e(x)) }],
            params: [{ id: 'a', nom: 'borne gauche $a$', min: -1, max: 0, pas: .05, val: -1 }],
            reperes: p => [{ x: p.a, y: x2e(p.a), nom: 'a', dessus: true }, { x: 2, y: x2e(2), nom: 'x = 2', dessus: true }],
            lecture: ({ p }) => x2e(p.a) > x2e(2)
              ? r`sur $[${fr(p.a)}\,;+\infty[$ : $f(${fr(p.a)}) \approx ${d2(x2e(p.a))}$ dépasse $f(2) \approx 1{,}62$<small>en $x = 2$, le maximum est seulement local</small>`
              : r`sur $[${fr(p.a)}\,;+\infty[$ : $f(${fr(p.a)}) \approx ${d2(x2e(p.a))}$ reste sous $f(2) \approx 1{,}62$<small>en $x = 2$, le maximum est global</small>` } },
        { titre: 'Exemple résolu : lire les extrema sur un graphique',
          texte: r`<p>Premier exercice du Lab : $f(x) = x^4 - 2x^2$ sur $[-1{,}6\,;1{,}6]$. On lit le graphique, puis on vérifie par le calcul.</p>`,
          lignes: [
            [r`Extrema locaux en des points intérieurs : deux creux et une bosse.`, r`\text{min. local } -1 \text{ en } x = \pm 1 \qquad \text{max. local } 0 \text{ en } x = 0`],
            [r`Aux deux extrémités, la courbe monte plus haut que la bosse du milieu.`, r`f(\pm 1{,}6) = 1{,}6^{4} - 2 \times 1{,}6^{2} \approx 1{,}43`],
            [r`Extrema globaux : on compare toutes ces valeurs.`, r`\text{max. global} \approx 1{,}43 \text{ en } x = \pm 1{,}6 \qquad \text{min. global } -1 \text{ en } x = \pm 1`],
            [r`Vérification par le calcul. La dérivée s'annule en $-1$, $0$ et $1$ : ce sont les trois tangentes horizontales.`, r`f'(x) = 4x^{3} - 4x = 4x(x-1)(x+1)`],
            [r`Signe de $f'$ : négatif sur $[-1{,}6\,;-1[$, positif sur $]-1\,;0[$, négatif sur $]0\,;1[$, positif sur $]1\,;1{,}6]$.`, ''],
            [r`Concavité : $f''$ s'annule en $\pm\dfrac{1}{\sqrt{3}} \approx \pm 0{,}58$. $f$ est concave entre les deux, convexe à l'extérieur.`, r`f''(x) = 12x^{2} - 4`],
          ],
          visuel: { type: 'courbe', x: [-1.8, 1.8], y: [-1.5, 2],
            courbes: [{ f: x => (Math.abs(x) > 1.61 ? NaN : quart(x)) }],
            point: { x: -1.6, min: -1.6, max: 1.6, pas: .1, tangente: true },
            reperes: [{ x: -1.6, y: quart(1.6) }, { x: -1, y: -1, nom: '(−1 ; −1)' }, { x: 0, y: 0, nom: '(0 ; 0)', dessus: true }, { x: 1, y: -1, nom: '(1 ; −1)' }, { x: 1.6, y: quart(1.6) }],
            lecture: ({ x, y, pente }) => r`$f(${d2(x)}) \approx ${d2(y)}$<small>${sens(pente)}</small>` } },
        { titre: 'À toi',
          question: { enonce: r`$f(x) = x^3 - 3x$ sur $\mathbb{R}$ admet un maximum local en $x = -1$, de valeur 2. Est-il global ?`,
            choix: [r`Non, car $f(x)$ tend vers $+\infty$ quand $x \to +\infty$`, r`Oui, car $f'(-1) = 0$`, r`Oui, car c'est le seul maximum local`], bonne: 0,
            pourquoi: [r`$f$ prend des valeurs plus grandes que 2 (par exemple $f(3) = 18$) : 2 n'est pas la plus grande valeur sur $\mathbb{R}$.`,
              r`$f'(-1) = 0$ dit seulement que la tangente est horizontale. Ça ne dit rien sur ce qui se passe loin de $-1$ : $f(3) = 18 > 2$.`,
              r`Être le seul maximum local ne suffit pas : $f(x) \to +\infty$ en $+\infty$, donc $f$ dépasse 2 (par exemple $f(3) = 18$).`] } },
      ],
      formules: [
        { tex: r`f(x) \le f(x_0) \;\; \forall x \in I`, quand: 'Maximum global sur I en x₀ (Définition 5.4). Avec ≥ : minimum global.', mots: 'maximum minimum global définition' },
        { tex: r`f(x) \le f(x_0) \;\; \forall x \in I \cap\, ]x_0 - \varepsilon\,;x_0 + \varepsilon[`, quand: 'Maximum local en x₀ : vrai seulement dans une petite fenêtre autour de x₀ (Définition 5.5).', mots: 'maximum minimum local définition voisinage' },
        { tex: r`\text{extremum global} \;\Longrightarrow\; \text{extremum local}`, quand: 'La réciproque est fausse.', mots: 'global local réciproque' },
      ],
      cartes: [
        { recto: r`Définition d'un maximum global de $f$ sur $I$ en $x_0$ ?`, verso: r`$f(x) \le f(x_0)$ pour tout $x \in I$.` },
        { recto: r`Différence entre maximum local et maximum global ?`, verso: r`Local : le plus haut dans une petite fenêtre autour de $x_0$. Global : le plus haut sur tout l'intervalle.` },
        { recto: r`Un extremum global est-il local ? Et l'inverse ?`, verso: r`Global implique local. L'inverse est faux ($x^3 - 3x$ sur $\mathbb{R}$).` },
        { recto: r`Qu'est-ce qu'un point intérieur à $I$ ?`, verso: r`Un point de $I$ qui n'est pas une extrémité. Dans $[1\,;4]$ : tous sauf 1 et 4.` },
        { recto: r`Un même point peut-il être maximum local sur $\mathbb{R}$ et global sur un autre intervalle ?`, verso: r`Oui : local ou global dépend de l'intervalle. $3x^2e^{-x}$ en $x = 2$ : local sur $\mathbb{R}$, global sur $[0\,;+\infty[$.` },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'ordre1', nom: 'Condition du premier ordre',
      etapes: [
        { titre: 'Au sommet, la tangente est horizontale',
          texte: r`<p class="idee">Au sommet d'une bosse ou au fond d'un creux, la courbe ne monte plus et ne descend pas encore : sa pente est nulle.</p>
            <div class="regle">$$f \text{ a un extremum local en } x_0 \text{ (point intérieur)} \;\Longrightarrow\; f'(x_0) = 0$$</div>
            <p>C'est la <b>condition du 1er ordre</b> (Proposition 5.5), pour $f$ dérivable sur $I$. « Premier ordre » parce qu'elle utilise la dérivée première.</p>
            <p>Un point où $f'(x) = 0$ s'appelle un <b>point critique</b>.</p>
            <p class="note">Fais glisser le point sur $f(x) = x^3 - 3x$ jusqu'à la bosse ($x = -1$) puis jusqu'au creux ($x = 1$) : la tangente blanche se met à plat.</p>`,
          visuel: grapheCub() },
        { titre: 'Méthode : chercher les points critiques',
          texte: r`<p class="idee">Pour trouver où peuvent être les extrema, on résout l'équation $f'(x) = 0$.</p>
            <p>Le réflexe : dériver, <b>factoriser</b>, puis lire les solutions (un produit est nul quand l'un de ses facteurs est nul).</p>`,
          lignes: [
            [r`$f(x) = x^3 - 3x$. On dérive et on met 3 en facteur.`, r`f'(x) = 3x^{2} - 3 = 3(x^{2} - 1) = 3(x-1)(x+1)`],
            [r`Le produit est nul quand $x - 1 = 0$ ou $x + 1 = 0$.`, r`f'(x) = 0 \iff x = -1 \text{ ou } x = 1`],
            [r`Autre exemple (Lab) : $f(x) = 2x^3 - 3x^2 - 12x + 6$. On met 6 en facteur.`, r`f'(x) = 6x^{2} - 6x - 12 = 6(x^{2} - x - 2)`],
            [r`On factorise le trinôme : deux nombres de produit $-2$ et de somme $-1$, ce sont $-2$ et $1$. (Le discriminant marche aussi.)`, r`f'(x) = 6(x-2)(x+1)`],
            [r`Points critiques.`, r`f'(x) = 0 \iff x = -1 \text{ ou } x = 2`],
          ] },
        { titre: "Un point critique n'est qu'un candidat",
          texte: r`<div class="piege"><b>Piège.</b> La réciproque de la condition du 1er ordre est <b>fausse</b>. $f'(x_0) = 0$ ne garantit pas un extremum.</div>
            <p>Le contre-exemple du cours : $f(x) = x^3$. On a $f'(x) = 3x^2$, donc $f'(0) = 0$. Pourtant il n'y a ni sommet ni creux en 0 : la courbe marque une pause, puis continue de monter.</p>
            <p>À retenir :</p>
            <ul><li>extremum local en un point intérieur $\Longrightarrow$ $f'(x_0) = 0$ : <b>vrai</b> ;</li>
            <li>$f'(x_0) = 0$ $\Longrightarrow$ extremum local : <b>faux</b> en général.</li></ul>
            <p>Les points critiques sont donc des <b>candidats</b>. Il faut ensuite les trier : c'est le rôle de la concavité (plus bas) et de la dérivée seconde (notion suivante).</p>`,
          visuel: { type: 'courbe', x: [-2, 2], y: [-4, 4],
            courbes: [{ f: x => x ** 3, nom: 'y = x³', nomEn: .88 }],
            point: { x: 0, tangente: true, pas: .1 },
            lecture: ({ x }) => r`$f'(${d2(x)}) = 3 \times (${d2(x)})^2 = ${d2(3 * x * x)}$<small>${Math.abs(x) < .001 ? 'tangente horizontale, et pourtant ni sommet ni creux : la courbe continue de monter' : 'pente positive : la courbe monte, à gauche comme à droite de 0'}</small>` } },
        { titre: 'Attention aux extrémités',
          texte: r`<p class="idee">La condition du 1er ordre ne parle que des points <b>intérieurs</b>. À une extrémité de l'intervalle, $f$ peut être maximale sans que la dérivée s'annule.</p>
            <p>L'exemple du cours : $f(x) = x$ sur $[0\,;1]$. Elle est maximale en $x = 1$, et pourtant $f'(1) = 1 \neq 0$.</p>
            <p>Ce n'est pas une contradiction : $x = 1$ est une extrémité, pas un point intérieur. La courbe ne s'arrête pas de monter, c'est l'intervalle qui s'arrête.</p>
            <p>Conséquence pratique : quand l'intervalle a des extrémités, on les examine à part. On y revient dans la notion « Extremum global sur un intervalle ».</p>`,
          visuel: { type: 'courbe', x: [-.3, 1.3], y: [-.3, 1.3],
            courbes: [{ f: x => (x < 0 || x > 1 ? NaN : x) }],
            point: { x: .5, min: 0, max: 1, pas: .1 },
            reperes: [{ x: 0, y: 0, nom: 'minimum' }, { x: 1, y: 1, nom: 'maximum', dessus: true }],
            lecture: ({ x }) => r`$f(${d2(x)}) = ${d2(x)}$ et $f'(${d2(x)}) = 1$<small>${x > .999 ? "tu es au maximum : c'est une extrémité, et la pente vaut toujours 1" : 'la pente vaut 1 partout : aucune tangente horizontale'}</small>` } },
        { titre: 'Le cas facile : fonction concave ou convexe',
          texte: r`<p class="idee">Un chapeau n'a qu'un sommet. Si $f$ est concave, un point critique est directement le maximum <b>global</b>. Pas de tableau, pas de comparaison.</p>
            <div class="regle">$$f \text{ concave sur } I \text{ et } f'(x_0) = 0 \;\Longrightarrow\; \text{maximum global en } x_0$$ $$f \text{ convexe sur } I \text{ et } f'(x_0) = 0 \;\Longrightarrow\; \text{minimum global en } x_0$$</div>
            <p>C'est la Proposition 5.6 ($f$ dérivable, $x_0$ intérieur à $I$). L'extremum est unique si $f$ est strictement concave ou convexe.</p>
            <p>En pratique : si $f'' \le 0$ sur tout $I$ et $f'(x_0) = 0$, alors $x_0$ est un maximum global. Si $f'' \ge 0$ sur tout $I$ et $f'(x_0) = 0$, minimum global.</p>
            <p>Exemple 5.7 : $f(x) = \ln(x) - x$ sur $]0\,;+\infty[$.</p>`,
          lignes: [
            [r`On dérive.`, r`f'(x) = \dfrac{1}{x} - 1`],
            [r`Point critique.`, r`\dfrac{1}{x} - 1 = 0 \iff \dfrac{1}{x} = 1 \iff x = 1`],
            [r`Dérivée seconde : négative partout sur $]0\,;+\infty[$, donc $f$ est strictement concave.`, r`f''(x) = -\dfrac{1}{x^{2}} < 0`],
            [r`Proposition 5.6 : maximum global en $x = 1$, et il est unique.`, r`f(1) = \ln(1) - 1 = -1`],
          ],
          visuel: { type: 'courbe', x: [0, 8], y: [-4, 1.5],
            courbes: [{ f: (x, p) => (x > 0 ? Math.log(x) - x / p.m : NaN) }],
            params: [{ id: 'm', nom: 'paramètre $m$', min: .5, max: 5, pas: .5, val: 1 }],
            reperes: p => [{ x: p.m, y: Math.log(p.m) - 1, nom: 'maximum global', dessus: true }],
            lecture: ({ p }) => r`$f(x) = \ln(x) - \dfrac{x}{${fr(p.m)}}$ : $f'(x) = \dfrac{1}{x} - \dfrac{1}{${fr(p.m)}} = 0 \iff x = ${fr(p.m)}$<small>$f''(x) = -\dfrac{1}{x^2} < 0$ : concave, donc ce point critique est le maximum global. Il vaut $\ln(${fr(p.m)}) - 1 \approx ${d2(Math.log(p.m) - 1)}$</small>` } },
        { titre: 'Exemple résolu : maximiser une utilité',
          texte: r`<p>L'utilité d'un agent pour une quantité $x > 0$ d'un bien est $U(x) = \ln(x) - e^{x-1}$. Trouver son maximum global (exercice 4 du cours).</p>`,
          lignes: [
            [r`On dérive : $\big(\ln x\big)' = \dfrac{1}{x}$ et $\big(e^{x-1}\big)' = e^{x-1}$ (la dérivée de l'exposant $x - 1$ vaut 1).`, r`U'(x) = \dfrac{1}{x} - e^{x-1}`],
            [r`On dérive encore.`, r`U''(x) = -\dfrac{1}{x^{2}} - e^{x-1}`],
            [r`$\dfrac{1}{x^2} > 0$ et $e^{x-1} > 0$ : on soustrait deux nombres positifs.`, r`U''(x) < 0 \text{ pour tout } x > 0 \;\Longrightarrow\; U \text{ strictement concave}`],
            [r`On teste $x = 1$.`, r`U'(1) = \dfrac{1}{1} - e^{0} = 1 - 1 = 0`],
            [r`$x = 1$ est intérieur à $]0\,;+\infty[$, $U'(1) = 0$ et $U$ est strictement concave : Proposition 5.6.`, r`\text{unique maximum global en } x = 1`],
            [r`Sa valeur.`, r`U(1) = \ln(1) - e^{0} = 0 - 1 = -1`],
            [r`Interprétation : la consommation optimale est $x = 1$, là où l'utilité marginale $U'$ s'annule. Comme $U$ est concave, un seul point critique suffit pour conclure.`, ''],
          ],
          visuel: { type: 'courbe', x: [0, 3], y: [-6, .5], axes: ['quantité x', 'U'],
            courbes: [{ f: x => (x > 0 ? Math.log(x) - Math.exp(x - 1) : NaN), nom: 'U(x) = ln(x) − eˣ⁻¹', nomEn: .55, nomDessous: true }],
            point: { x: .5, min: .1, tangente: true, pas: .1 },
            reperes: [{ x: 1, y: -1, nom: 'U(1) = −1', dessus: true }],
            lecture: ({ x, y }) => r`$U(${d2(x)}) \approx ${d2(y)}$<small>utilité marginale $U'(${d2(x)}) = \dfrac{1}{x} - e^{x-1} \approx ${d2(1 / x - Math.exp(x - 1))}$</small>` } },
        { titre: 'À toi',
          question: { enonce: r`Les points critiques de $f(x) = x^3 - 6x^2 + 9x$ sont :`, choix: [r`$x = 1$ et $x = 3$`, r`$x = 0$ et $x = 3$`, r`$x = 0$ et $x = 4$`], bonne: 0,
            pourquoi: [r`$f'(x) = 3x^2 - 12x + 9 = 3(x - 1)(x - 3)$ s'annule en 1 et 3.`,
              r`0 et 3 annulent $f(x) = x(x - 3)^2$, pas $f'$. Un point critique est un point où $f'(x_0) = 0$.`,
              r`Tu as oublié le terme constant 9 de la dérivée : $3x^2 - 12x = 3x(x - 4)$. Or $f'(x) = 3x^2 - 12x + 9$.`] } },
      ],
      formules: [
        { tex: r`\text{extremum local en } x_0 \text{ intérieur} \;\Longrightarrow\; f'(x_0) = 0`, quand: 'Condition du 1er ordre (Proposition 5.5). La réciproque est fausse : x³ en 0.', mots: 'premier ordre point critique tangente horizontale' },
        { tex: r`f \text{ concave},\; f'(x_0) = 0 \;\Longrightarrow\; \text{maximum global en } x_0`, quand: 'Proposition 5.6 : avec f″ ≤ 0 sur tout I, un point critique est le maximum global.', mots: 'concave maximum global point critique' },
        { tex: r`f \text{ convexe},\; f'(x_0) = 0 \;\Longrightarrow\; \text{minimum global en } x_0`, quand: 'Proposition 5.6 : avec f″ ≥ 0 sur tout I, un point critique est le minimum global.', mots: 'convexe minimum global point critique' },
      ],
      cartes: [
        { recto: r`Condition du 1er ordre ?`, verso: r`Si $f$ (dérivable) a un extremum local en un point intérieur $x_0$, alors $f'(x_0) = 0$.` },
        { recto: r`$f'(x_0) = 0$ garantit-il un extremum ?`, verso: r`Non. $x^3$ vérifie $f'(0) = 0$ sans extremum en 0. Un point critique n'est qu'un candidat.` },
        { recto: r`$f$ concave sur $I$ et $f'(x_0) = 0$ : conclusion ?`, verso: r`$x_0$ est un maximum <b>global</b> sur $I$ (unique si $f$ est strictement concave).` },
        { recto: r`$f$ convexe sur $I$ et $f'(x_0) = 0$ : conclusion ?`, verso: r`$x_0$ est un minimum <b>global</b> sur $I$.` },
        { recto: r`Pourquoi $f(x) = x$ sur $[0\,;1]$ est maximale en 1 alors que $f'(1) \neq 0$ ?`, verso: r`Parce que 1 est une extrémité. La condition $f' = 0$ ne concerne que les points intérieurs.` },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'ordre2', nom: 'Condition du second ordre',
      etapes: [
        { titre: 'Bosse ou creux ? La dérivée seconde tranche',
          texte: r`<p class="idee">En un point critique, la tangente est horizontale. Reste à savoir si on est au sommet d'une bosse ou au fond d'un creux. C'est le signe de $f''$ qui le dit.</p>
            <div class="regle">$$f'(x_0) = 0 \text{ et } f''(x_0) < 0 \;\Longrightarrow\; \text{maximum local strict en } x_0$$ $$f'(x_0) = 0 \text{ et } f''(x_0) > 0 \;\Longrightarrow\; \text{minimum local strict en } x_0$$</div>
            <p>C'est la Proposition 5.8 (condition suffisante du 2e ordre), pour $f$ deux fois dérivable et $x_0$ intérieur à $I$.</p>
            <p>Pour ne pas se tromper de sens : $f'' < 0$, c'est concave, un chapeau, donc on est <b>en haut</b>. $f'' > 0$, c'est convexe, une coupe, donc on est <b>en bas</b>.</p>
            <p class="note">Sur le graphique, $f(x) = \dfrac{c}{2}x^2$ : on a toujours $f'(0) = 0$, et $f''(0) = c$. Change $c$.</p>`,
          visuel: { type: 'courbe', x: [-3, 3], y: [-5, 5],
            courbes: [{ f: (x, p) => p.c / 2 * x * x }],
            params: [{ id: 'c', nom: r`$f''(0)$`, min: -2, max: 2, pas: .5, val: -1 }],
            reperes: [{ x: 0, y: 0, nom: 'point critique', dessus: true }],
            lecture: ({ p }) => p.c < 0 ? r`$f'(0) = 0$ et $f''(0) = ${fr(p.c)} < 0$<small>chapeau : maximum local strict en 0</small>`
              : p.c > 0 ? r`$f'(0) = 0$ et $f''(0) = ${fr(p.c)} > 0$<small>coupe : minimum local strict en 0</small>`
              : r`$f'(0) = 0$ et $f''(0) = 0$<small>la courbe est plate : le test ne permet pas de conclure</small>` } },
        { titre: r`Exemple résolu : $f(x) = x^{3} - 3x$`,
          texte: r`<p>C'est l'Exemple 5.8 du cours.</p>`,
          lignes: [
            [r`Points critiques.`, r`f'(x) = 3x^{2} - 3 = 0 \iff x = -1 \text{ ou } x = 1`],
            [r`Dérivée seconde.`, r`f''(x) = 6x`],
            [r`On l'évalue en $-1$ : négative, donc maximum local strict.`, r`f''(-1) = -6 < 0 \qquad f(-1) = -1 + 3 = 2`],
            [r`On l'évalue en $1$ : positive, donc minimum local strict.`, r`f''(1) = 6 > 0 \qquad f(1) = 1 - 3 = -2`],
          ],
          visuel: grapheCub({ point: { x: -1, tangente: true, pas: .1 },
            lecture: ({ x }) => r`$f''(${d2(x)}) = 6 \times (${d2(x)}) = ${d2(6 * x)}$<small>${x < -.001 ? 'négatif : la courbe est en chapeau ici' : x > .001 ? 'positif : la courbe est en coupe ici' : "nul : point d'inflexion"}</small>` }) },
        { titre: "Quand la dérivée seconde s'annule aussi",
          texte: r`<div class="piege"><b>Piège.</b> Si $f'(x_0) = 0$ <b>et</b> $f''(x_0) = 0$, on ne peut pas conclure. Tout est possible.</div>
            <p>Les trois exemples du cours, tous avec $f'(0) = f''(0) = 0$ :</p>
            <ul><li>$x^4$ : un <b>minimum</b> en 0 ;</li><li>$-x^4$ : un <b>maximum</b> en 0 ;</li><li>$x^3$ : <b>aucun</b> extremum en 0.</li></ul>
            <p>Dans ce cas, on revient au signe de $f'$ de part et d'autre de $x_0$ (le tableau de variations) :</p>
            <ul><li>$f'$ passe de $+$ à $-$ : maximum local ;</li><li>$f'$ passe de $-$ à $+$ : minimum local ;</li><li>$f'$ garde le même signe : pas d'extremum.</li></ul>`,
          visuel: { type: 'courbe', x: [-1.5, 1.5], y: [-3, 3],
            courbes: [{ f: (x, p) => (p.k === 1 ? x ** 4 : p.k === 2 ? -(x ** 4) : x ** 3) }],
            params: [{ id: 'k', nom: 'fonction', min: 1, max: 3, pas: 1, val: 1 }],
            reperes: [{ x: 0, y: 0 }],
            lecture: ({ p }) => p.k === 1 ? r`$f(x) = x^4$ : $f'(0) = 0$ et $f''(0) = 0$<small>pourtant 0 est un minimum : $x^4 \ge 0$ partout</small>`
              : p.k === 2 ? r`$f(x) = -x^4$ : $f'(0) = 0$ et $f''(0) = 0$<small>pourtant 0 est un maximum : $-x^4 \le 0$ partout</small>`
              : r`$f(x) = x^3$ : $f'(0) = 0$ et $f''(0) = 0$<small>aucun extremum : la courbe monte avant et après 0</small>` } },
        { titre: 'Nécessaire ou suffisante : deux propositions à distinguer',
          texte: r`<p>Le cours donne deux énoncés qui se ressemblent. La différence est dans le sens de la flèche et dans l'inégalité.</p>
            <div class="regle">$$\text{maximum local en } x_0 \;\Longrightarrow\; f'(x_0) = 0 \text{ et } f''(x_0) \le 0$$ $$f'(x_0) = 0 \text{ et } f''(x_0) < 0 \;\Longrightarrow\; \text{maximum local strict en } x_0$$</div>
            <ul><li><b>Proposition 5.7, condition nécessaire</b> (première ligne) : elle sert à <b>éliminer</b>. Un point critique où $f'' > 0$ ne peut pas être un maximum. L'inégalité est large : $\le$.</li>
            <li><b>Proposition 5.8, condition suffisante</b> (deuxième ligne) : elle sert à <b>conclure</b>. L'inégalité est stricte : $<$.</li></ul>
            <p>Pour un minimum, on inverse : nécessaire $f''(x_0) \ge 0$, suffisante $f''(x_0) > 0$.</p>
            <p>Pourquoi large d'un côté et stricte de l'autre ? À cause du cas $f''(x_0) = 0$. Exemple : $-x^4$ a un maximum en 0 avec $f''(0) = 0$. On a bien $f''(0) \le 0$, mais pas $f''(0) < 0$.</p>`,
          visuel: false },
        { titre: 'Exemple résolu : deux méthodes pour un polynôme',
          texte: r`<p>$f(x) = 2x^3 - 3x^2 - 12x + 6$ sur $\mathbb{R}$ (Lab). On cherche ses extrema locaux de deux façons.</p>`,
          lignes: [
            [r`Dérivée, factorisée.`, r`f'(x) = 6x^{2} - 6x - 12 = 6(x-2)(x+1)`],
            [r`Points critiques.`, r`x = -1 \text{ ou } x = 2`],
            [r`<b>Méthode 1 :</b> la dérivée seconde.`, r`f''(x) = 12x - 6`],
            [r`En $-1$ : négative, maximum local. En $2$ : positive, minimum local.`, r`f''(-1) = -18 < 0 \qquad f''(2) = 18 > 0`],
            [r`Valeurs.`, r`f(-1) = -2 - 3 + 12 + 6 = 13 \qquad f(2) = 16 - 12 - 24 + 6 = -14`],
            [r`<b>Méthode 2 :</b> le tableau. $6(x-2)(x+1)$ est positif à l'extérieur des racines, négatif entre les deux.`, TAB_LAB4],
            [r`Extrema globaux sur $\mathbb{R}$ ? Aucun : $f$ tend vers $-\infty$ en $-\infty$ et vers $+\infty$ en $+\infty$.`, ''],
          ],
          visuel: { type: 'courbe', x: [-3, 4], y: [-20, 20],
            courbes: [{ f: lab4 }],
            point: { x: -2, tangente: true, pas: .1 },
            reperes: [{ x: -1, y: 13, nom: '(−1 ; 13)', dessus: true }, { x: 2, y: -14, nom: '(2 ; −14)' }],
            lecture: ({ x, y }) => r`$f(${d2(x)}) \approx ${d2(y)}$ et $f'(${d2(x)}) \approx ${d2(6 * (x - 2) * (x + 1))}$<small>$f''(${d2(x)}) = 12 \times (${d2(x)}) - 6 = ${d2(12 * x - 6)}$</small>` } },
        { titre: 'Local avec un point, global avec tout l\'intervalle',
          texte: r`<p class="idee">Le signe de $f''$ <b>au point critique</b> donne un extremum local. Le signe de $f''$ <b>sur tout l'intervalle</b> (concave ou convexe) donne un extremum global.</p>
            <p>Trois fonctions du Lab, définies sur $\mathbb{R}$, traitées sans tableau de variations :</p>`,
          lignes: [
            [r`$g(x) = \dfrac{1}{2}x^2 - 3x + 5$.`, r`g'(x) = x - 3 = 0 \iff x = 3 \qquad g''(x) = 1 > 0`],
            [r`$g$ est convexe sur $\mathbb{R}$ : minimum global en 3. Pas de maximum, car $g(x) \to +\infty$.`, r`g(3) = \dfrac{9}{2} - 9 + 5 = \dfrac{1}{2}`],
            [r`$h(x) = -5x^2 + 90x - 72$.`, r`h'(x) = -10x + 90 = 0 \iff x = 9 \qquad h''(x) = -10 < 0`],
            [r`$h$ est concave sur $\mathbb{R}$ : maximum global en 9. Pas de minimum.`, r`h(9) = -405 + 810 - 72 = 333`],
            [r`$f(x) = 2x^4$.`, r`f'(x) = 8x^{3} = 0 \iff x = 0 \qquad f''(x) = 24x^{2}`],
            [r`Ici $f''(0) = 0$ : le test local ne conclut pas. Mais $f''(x) \ge 0$ <b>partout</b> : $f$ est convexe, donc minimum global en 0. Pas de maximum.`, r`f(0) = 0`],
          ] },
        { titre: 'À toi',
          question: { enonce: r`Le profit est $\Pi(q) = -q^3 + 12q + 10$ pour $q \ge 0$. Que donnent les conditions du 1er et du 2e ordre ?`, choix: [r`$q = 2$ : maximum local strict, car $\Pi''(2) = -12 < 0$ ; profit 26`, r`$q = 2$ : minimum local strict, car $\Pi''(2) = -12$ ; profit 26`, r`$q = 4$ : maximum local strict ; profit $-6$`], bonne: 0,
            pourquoi: [r`$\Pi'(q) = -3q^2 + 12 = 0 \iff q = 2$ (avec $q \ge 0$). $\Pi''(q) = -6q$, donc $\Pi''(2) = -12 < 0$ : maximum local strict, $\Pi(2) = -8 + 24 + 10 = 26$.`,
              r`Le signe est mal lu : $\Pi''(2) < 0$ veut dire concave autour de 2 (chapeau), donc un maximum.`,
              r`$3q^2 = 12$ donne $q^2 = 4$, soit $q = 2$ : tu as oublié la racine carrée. D'ailleurs $\Pi'(4) = -36 \neq 0$.`] } },
      ],
      formules: [
        { tex: r`f'(x_0) = 0,\; f''(x_0) < 0 \;\Longrightarrow\; \text{maximum local strict}`, quand: 'Condition suffisante du 2e ordre (Proposition 5.8) : chapeau, on est en haut.', mots: 'second ordre maximum local dérivée seconde' },
        { tex: r`f'(x_0) = 0,\; f''(x_0) > 0 \;\Longrightarrow\; \text{minimum local strict}`, quand: 'Condition suffisante du 2e ordre (Proposition 5.8) : coupe, on est en bas.', mots: 'second ordre minimum local dérivée seconde' },
        { tex: r`\text{max. local} \Rightarrow f''(x_0) \le 0 \qquad \text{min. local} \Rightarrow f''(x_0) \ge 0`, quand: 'Condition nécessaire du 2e ordre (Proposition 5.7), avec f′(x₀) = 0 : sert à éliminer des candidats.', mots: 'second ordre nécessaire' },
        { tex: r`f'(x_0) = f''(x_0) = 0 \;:\; \text{on ne peut pas conclure}`, quand: 'Exemples : x⁴ (minimum), −x⁴ (maximum), x³ (rien). On revient au signe de f′.', mots: 'dérivée seconde nulle conclure' },
      ],
      cartes: [
        { recto: r`$f'(x_0) = 0$ et $f''(x_0) < 0$ : conclusion ?`, verso: r`Maximum local strict en $x_0$.` },
        { recto: r`$f'(x_0) = 0$ et $f''(x_0) > 0$ : conclusion ?`, verso: r`Minimum local strict en $x_0$.` },
        { recto: r`$f'(x_0) = 0$ et $f''(x_0) = 0$ : conclusion ?`, verso: r`On ne peut pas conclure : $x^4$ a un minimum, $-x^4$ un maximum, $x^3$ rien.` },
        { recto: r`Si $f$ a un maximum local en $x_0$ (intérieur), que sait-on de $f''(x_0)$ ?`, verso: r`$f''(x_0) \le 0$ (inégalité large : condition nécessaire, Proposition 5.7).` },
        { recto: r`$f''$ en un point ou $f''$ partout : quelle différence ?`, verso: r`Signe de $f''$ au point critique : extremum <b>local</b>. Signe de $f''$ sur tout $I$ : extremum <b>global</b>.` },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'global', nom: 'Extremum global sur un intervalle',
      etapes: [
        { titre: "Un extremum global n'existe pas toujours",
          texte: r`<p class="idee">Avant de chercher le maximum, il faut savoir s'il y en a un. Le cours distingue trois situations (Exemple 5.9).</p>
            <ul><li><b>(a) $f$ n'est pas majorée</b> : $f(x) = x^2$ sur $\mathbb{R}_+$. Elle dépasse n'importe quelle hauteur. Pas de maximum global.</li>
            <li><b>(b) $f$ est majorée, mais la borne n'est pas atteinte</b> : $f(x) = 2 - \dfrac{1}{x}$ sur $[1\,;+\infty[$. On a $f(x) < 2$ pour tout $x \ge 1$ et $f(x) \to 2$ : elle s'approche de 2 sans jamais valoir 2. Pas de maximum global.</li>
            <li><b>(c) $f$ est majorée et la borne est atteinte</b> : $f(x) = 2 - x^2$ sur $[-3\,;5]$. Maximum global $f(0) = 2$, en $x_0 = 0$.</li></ul>
            <p>« Majorée » veut dire : il existe un plafond que $f$ ne dépasse jamais. Pour un minimum, même raisonnement avec « minorée » (un plancher).</p>`,
          visuel: { type: 'courbe', x: [-3.5, 8], y: [-8, 6],
            courbes: [{ f: (x, p) => (p.k === 1 ? (x < 0 ? NaN : x * x) : p.k === 2 ? (x < 1 ? NaN : 2 - 1 / x) : (x < -3 || x > 5 ? NaN : 2 - x * x)) }, { f: () => 2, pointille: true, nom: 'y = 2', nomEn: .98 }],
            params: [{ id: 'k', nom: 'situation', min: 1, max: 3, pas: 1, val: 1 }],
            reperes: p => (p.k === 3 ? [{ x: 0, y: 2, nom: 'maximum global', dessus: true }] : p.k === 2 ? [{ x: 1, y: 1, nom: 'f(1) = 1' }] : [{ x: 0, y: 0, nom: 'f(0) = 0' }]),
            lecture: ({ p }) => p.k === 1 ? r`(a) $f(x) = x^2$ sur $\mathbb{R}_+$<small>la courbe dépasse la hauteur 2, puis toutes les autres : pas de maximum global</small>`
              : p.k === 2 ? r`(b) $f(x) = 2 - \dfrac{1}{x}$ sur $[1\,;+\infty[$<small>la courbe s'approche de 2 sans jamais l'atteindre : pas de maximum global</small>`
              : r`(c) $f(x) = 2 - x^2$ sur $[-3\,;5]$<small>la hauteur 2 est atteinte en $x = 0$ : maximum global</small>` } },
        { titre: 'Le théorème de Weierstrass',
          texte: r`<div class="regle">$$f \text{ continue sur } [a\,;b] \;\Longrightarrow\; \text{maximum et minimum globaux sur } [a\,;b]$$</div>
            <p>En mots : si $f$ est continue sur un intervalle fermé borné $[a\,;b]$, alors $f$ admet un maximum global et un minimum global sur $[a\,;b]$.</p>
            <p>C'est la Proposition 5.9. « Intervalle fermé borné $[a\,;b]$ » veut dire : $a$ et $b$ sont deux nombres, et ils font partie de l'intervalle (crochets vers l'intérieur).</p>
            <p>Chaque hypothèse compte :</p>
            <ul><li><b>Borné</b> : $f(x) = x^2$ sur $[0\,;+\infty[$ n'a pas de maximum.</li>
            <li><b>Fermé</b> : $f(x) = x$ sur $]0\,;1[$ n'a ni maximum ni minimum (elle s'approche de 1 et de 0 sans les atteindre).</li>
            <li><b>Continue</b> : $f(x) = \dfrac{1}{x}$ pour $x \neq 0$ et $f(0) = 0$, sur $[-1\,;1]$, n'est pas majorée, donc n'a pas de maximum.</li></ul>
            <p class="idee">Conséquence : pour une fonction continue sur $[a\,;b]$, le maximum et le minimum existent toujours. Il reste seulement à les localiser.</p>`,
          visuel: false },
        { titre: 'Les points candidats',
          texte: r`<p class="idee">Un extremum global, s'il existe, ne peut se trouver qu'en un <b>point candidat</b>. Il y en a de trois types (Définition 5.6).</p>
            <ul><li><b>Type 1</b> : les points $x$ intérieurs à $I$ tels que $f'(x) = 0$.</li>
            <li><b>Type 2</b> : les extrémités de $I$ qui appartiennent à $I$.</li>
            <li><b>Type 3</b> : les points $x$ intérieurs à $I$ où $f$ n'est pas dérivable (une pointe, comme $|x|$ en 0 ; rare dans nos exercices).</li></ul>
            <p><b>Méthode pour une fonction continue sur $[a\,;b]$ :</b></p>
            <ol><li>Lister les points candidats (types 1, 2 et 3).</li>
            <li>Calculer la valeur de $f$ en chacun d'eux.</li>
            <li>La <b>plus grande</b> valeur est le maximum global, la <b>plus petite</b> est le minimum global.</li></ol>
            <p class="note">Raccourci : si $f$ est concave (resp. convexe), un point intérieur où $f'(x_0) = 0$ est le maximum (resp. minimum) global sans autre comparaison (Proposition 5.6). Et pour un maximum, on peut écarter les points de type 1 où $f'' > 0$ (Proposition 5.7).</p>`,
          visuel: false },
        { titre: r`Exemple résolu : $x^{3} - 3x$ sur $[-2\,;2]$`,
          texte: r`<p>Exemple 5.10 : déterminer les extrema globaux de $f(x) = x^3 - 3x$ sur $I = [-2\,;2]$.</p>`,
          lignes: [
            [r`$f$ est continue sur l'intervalle fermé borné $[-2\,;2]$ : les extrema globaux existent (Weierstrass).`, ''],
            [r`Type 1 : les points critiques. Ils sont tous les deux à l'intérieur de $I$.`, r`f'(x) = 3(x-1)(x+1) = 0 \iff x = -1 \text{ ou } x = 1`],
            [r`Type 2 : les extrémités.`, r`x = -2 \text{ et } x = 2`],
            [r`Type 3 : aucun, $f$ est dérivable partout.`, ''],
            [r`On calcule $f$ aux quatre candidats.`, r`f(-2) = -2 \qquad f(-1) = 2 \qquad f(1) = -2 \qquad f(2) = 2`],
            [r`La plus grande valeur : 2. La plus petite : $-2$.`, r`\text{max. global } 2 \text{ en } x = -1 \text{ et } x = 2 \qquad \text{min. global } -2 \text{ en } x = -2 \text{ et } x = 1`],
            [r`Remarque : un extremum global peut être atteint en plusieurs points.`, ''],
          ],
          visuel: { type: 'courbe', x: [-2.6, 2.6], y: [-3.2, 3.2],
            courbes: [{ f: x => (Math.abs(x) > 2.01 ? NaN : cub(x)) }],
            point: { x: 0, min: -2, max: 2, pas: .1, tangente: true },
            reperes: [{ x: -2, y: -2, nom: '(−2 ; −2)' }, { x: -1, y: 2, nom: '(−1 ; 2)', dessus: true }, { x: 1, y: -2, nom: '(1 ; −2)' }, { x: 2, y: 2, nom: '(2 ; 2)', dessus: true }],
            lecture: ({ x, y }) => r`$f(${d2(x)}) \approx ${d2(y)}$<small>${y > 1.9999 ? 'la plus grande valeur possible sur [−2 ; 2]' : y < -1.9999 ? 'la plus petite valeur possible sur [−2 ; 2]' : 'toujours entre −2 et 2 sur cet intervalle'}</small>` } },
        { titre: r`Exemple résolu : $x^{4} - 8x^{2} + 3$ sur $[-1\,;3]$`,
          texte: r`<p>Exercice 3 du cours. Même méthode, avec deux pièges.</p>`,
          lignes: [
            [r`$f$ est continue sur $[-1\,;3]$, fermé borné : les extrema globaux existent.`, ''],
            [r`Type 1 : on dérive et on factorise.`, r`f'(x) = 4x^{3} - 16x = 4x(x-2)(x+2) = 0 \iff x \in \{-2\,;0\,;2\}`],
            [r`<b>Premier piège :</b> $-2$ n'est pas dans $[-1\,;3]$. On ne garde que les points intérieurs.`, r`x = 0 \text{ et } x = 2`],
            [r`Type 2 : les extrémités.`, r`x = -1 \text{ et } x = 3`],
            [r`Valeurs aux quatre candidats.`, r`f(-1) = 1 - 8 + 3 = -4 \qquad f(0) = 3`],
            [r`Suite.`, r`f(2) = 16 - 32 + 3 = -13 \qquad f(3) = 81 - 72 + 3 = 12`],
            [r`Conclusion.`, r`\text{max. global } 12 \text{ en } x = 3 \qquad \text{min. global } -13 \text{ en } x = 2`],
            [r`<b>Deuxième piège :</b> le maximum est à une extrémité, où $f'(3) = 60 \neq 0$. En ne regardant que les points où $f' = 0$, on aurait annoncé un maximum de 3 : faux. Les extrémités font toujours partie des candidats.`, ''],
          ],
          visuel: { type: 'courbe', x: [-1.5, 3.5], y: [-15, 14],
            courbes: [{ f: x => (x < -1.01 || x > 3.01 ? NaN : q3(x)) }],
            point: { x: 0, min: -1, max: 3, pas: .1, tangente: true },
            reperes: [{ x: -1, y: -4, nom: '(−1 ; −4)' }, { x: 0, y: 3, nom: '(0 ; 3)', dessus: true }, { x: 2, y: -13, nom: '(2 ; −13)' }, { x: 3, y: 12, nom: '(3 ; 12)', dessus: true }],
            lecture: ({ x, y, pente }) => r`$f(${d2(x)}) \approx ${d2(y)}$<small>${sens(pente)}</small>` } },
        { titre: "Quand l'intervalle n'est pas fermé",
          texte: r`<p class="idee">Si une borne est ouverte, Weierstrass ne s'applique plus. Il faut regarder ce que fait $f$ près de cette borne.</p>
            <p>Exemple du Lab : $f(x) = 3x^2 - x^3$, avec $f'(x) = 6x - 3x^2 = 3x(2 - x)$. Points critiques : 0 et 2.</p>`,
          lignes: [
            [r`<b>Sur $[1\,;3]$</b> (fermé borné). Candidats : 1, 2 et 3 (le point critique 0 est hors de l'intervalle).`, r`f(1) = 2 \qquad f(2) = 4 \qquad f(3) = 0`],
            [r`On compare.`, r`\text{max. global } 4 \text{ en } x = 2 \qquad \text{min. global } 0 \text{ en } x = 3`],
            [r`<b>Sur $]-2\,;3]$.</b> La borne $-2$ n'appartient pas à l'intervalle : ce n'est pas un candidat. Candidats : 0, 2 et 3.`, r`f(0) = 0 \qquad f(2) = 4 \qquad f(3) = 0`],
            [r`Mais près de $-2$, $f$ prend des valeurs proches de 20, bien plus grandes que 4, sans jamais atteindre 20.`, r`\lim_{x \to -2^{+}} f(x) = 3 \times 4 + 8 = 20`],
            [r`Conclusion : pas de maximum global sur $]-2\,;3]$. Le minimum global est 0, atteint en $x = 0$ et $x = 3$ : en effet $f(x) = x^2(3 - x) \ge 0$ pour $x \le 3$.`, ''],
          ],
          visuel: { type: 'courbe', x: [-2.5, 3.5], y: [-2, 22],
            courbes: [{ f: x => (x <= -2 || x > 3.01 ? NaN : lab5(x)) }],
            point: { x: 1, min: -1.99, max: 3 },
            reperes: [{ x: -2, y: 20, nom: '(−2 ; 20) exclu' }, { x: 0, y: 0, nom: '(0 ; 0)', dessus: true }, { x: 2, y: 4, nom: '(2 ; 4)', dessus: true }, { x: 3, y: 0, nom: '(3 ; 0)', dessus: true }],
            lecture: ({ x, y }) => r`$f(${d2(x)}) \approx ${d2(y)}$<small>${y > 4 ? "plus que 4 : le maximum local en 2 n'est pas global. Et plus près de −2, on trouve encore plus grand" : "approche le point de −2 : les valeurs dépassent 4 et montent vers 20 sans l'atteindre"}</small>` } },
        { titre: 'À toi',
          question: { enonce: r`Sur $[0\,;5]$, le maximum global de $f(x) = x^2 - 4x$ est :`, choix: [r`$5$, atteint en $x = 5$`, r`$-4$, atteint en $x = 2$`, r`$0$, atteint en $x = 0$`], bonne: 0,
            pourquoi: [r`Candidats : le point critique $x = 2$ ($f(2) = -4$) et les extrémités ($f(0) = 0$, $f(5) = 5$). La plus grande valeur est 5.`,
              r`$x = 2$ annule $f'$, mais $f$ est convexe : c'est son <b>minimum</b>. Le maximum se trouve parmi les extrémités.`,
              r`Il faut comparer les deux extrémités : $f(5) = 25 - 20 = 5 > f(0) = 0$.`] } },
      ],
      formules: [
        { tex: r`f \text{ continue sur } [a\,;b] \;\Longrightarrow\; \text{max. et min. globaux existent}`, quand: 'Théorème de Weierstrass (Proposition 5.9) : intervalle fermé borné, fonction continue.', mots: 'weierstrass existence continue fermé borné' },
        { tex: r`\text{candidats} : \; f'(x) = 0 \;\;|\;\; \text{extrémités} \;\;|\;\; f \text{ non dérivable}`, quand: 'Points candidats de types 1, 2 et 3 (Définition 5.6). Le type 1 et le type 3 sont des points intérieurs.', mots: 'points candidats type extrémités critique' },
        { tex: r`\max = \text{plus grande valeur de } f \text{ aux candidats} \qquad \min = \text{plus petite}`, quand: 'Méthode sur [a ; b] : lister les candidats, calculer f en chacun, comparer.', mots: 'méthode comparer valeurs intervalle fermé' },
      ],
      cartes: [
        { recto: r`Théorème de Weierstrass ?`, verso: r`Une fonction continue sur un intervalle fermé borné $[a\,;b]$ y admet un maximum global et un minimum global.` },
        { recto: r`Les trois types de points candidats ?`, verso: r`1 : points intérieurs où $f'(x) = 0$. 2 : extrémités qui appartiennent à $I$. 3 : points intérieurs où $f$ n'est pas dérivable.` },
        { recto: r`Méthode pour les extrema globaux sur $[a\,;b]$ ?`, verso: r`Lister les candidats, calculer $f$ en chacun, garder la plus grande valeur (maximum) et la plus petite (minimum).` },
        { recto: r`$f(x) = 2 - \dfrac{1}{x}$ sur $[1\,;+\infty[$ a-t-elle un maximum global ?`, verso: r`Non : $f(x) < 2$ toujours et $f(x) \to 2$. La borne 2 n'est jamais atteinte.` },
        { recto: r`Un point critique hors de l'intervalle est-il un candidat ?`, verso: r`Non. On ne garde que les points critiques intérieurs à l'intervalle.` },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'eco', nom: 'Applications économiques',
      etapes: [
        { titre: 'Le vocabulaire : recette, coût, profit, marginal',
          texte: r`<p class="idee">En économie, optimiser veut presque toujours dire : maximiser un profit ou minimiser un coût moyen.</p>
            <ul><li><b>Recette</b> : prix $\times$ quantité, soit $R(q) = p(q) \times q$.</li>
            <li><b>Coût total</b> : $C(q)$.</li>
            <li><b>Profit</b> : $\Pi(q) = R(q) - C(q)$.</li>
            <li><b>Coût moyen</b> : $M(x) = \dfrac{C(x)}{x}$, le coût par unité produite.</li>
            <li><b>Marginal</b> veut dire « dérivée » : coût marginal $C'(q)$, recette marginale $R'(q)$. C'est à peu près ce que coûte ou rapporte une unité de plus.</li></ul>
            <p>La méthode est toujours la même :</p>
            <ol><li>écrire la fonction à optimiser et son intervalle ;</li>
            <li>dériver et résoudre « dérivée $= 0$ » ;</li>
            <li>justifier : fonction concave ou convexe (signe de la dérivée seconde), ou points candidats ;</li>
            <li>répondre par une phrase, avec les unités.</li></ol>`,
          visuel: false },
        { titre: 'Exemple résolu : maximiser un profit',
          texte: r`<p>Le profit d'une entreprise, en milliers d'euros, est $\Pi(Q) = -0{,}01Q^2 + 6Q - 200$, où $Q$ est la quantité produite. Des contrats imposent de produire entre 100 et $1\,000$ unités : $Q \in [100\,;1\,000]$. Quelle quantité maximise le profit ?</p>`,
          lignes: [
            [r`$\Pi$ est continue sur $[100\,;1\,000]$, fermé borné : un maximum global existe.`, ''],
            [r`Type 1 : le point critique. Il est bien à l'intérieur de l'intervalle.`, r`\Pi'(Q) = -0{,}02Q + 6 = 0 \iff Q = \dfrac{6}{0{,}02} = 300`],
            [r`Type 2 : les extrémités.`, r`Q = 100 \text{ et } Q = 1\,000`],
            [r`On calcule le profit aux trois candidats.`, r`\Pi(100) = -100 + 600 - 200 = 300`],
            [r`Suite.`, r`\Pi(300) = -900 + 1\,800 - 200 = 700 \qquad \Pi(1\,000) = -10\,000 + 6\,000 - 200 = -4\,200`],
            [r`Réponse : le profit maximal est de 700 milliers d'euros, obtenu pour $Q = 300$ unités.`, ''],
            [r`Raccourci : $\Pi$ est concave, donc $Q = 300$ est le maximum global sans même comparer les extrémités (Proposition 5.6).`, r`\Pi''(Q) = -0{,}02 < 0`],
          ],
          visuel: { type: 'courbe', x: [0, 1000], y: [-1200, 1000], axes: ['Q', 'Π(Q) en milliers €'],
            courbes: [{ f: Q => (Q < 99 || Q > 1001 ? NaN : profit(Q)) }],
            point: { x: 100, min: 100, max: 1000, pas: 50, tangente: true },
            reperes: [{ x: 300, y: 700, nom: 'maximum : 700', dessus: true }],
            lecture: ({ x, y }) => r`$\Pi(${fr(x, 0)}) = ${fr(y, 0)}$ milliers d'euros<small>$\Pi'(${fr(x, 0)}) = -0{,}02 \times ${fr(x, 0)} + 6 = ${fr(-.02 * x + 6)}$ : ${x < 299 ? 'positif, produire plus augmente le profit' : x > 301 ? 'négatif, produire plus réduit le profit' : 'nul, le profit est maximal'}</small>` } },
        { titre: 'Exemple résolu : minimiser un coût moyen',
          texte: r`<p>Une entreprise produit $x$ centaines d'articles par semaine. Son coût total, en centaines d'euros, est $C(x) = 0{,}5x^2 + 20x + 300$. Pour quelle production le coût moyen est-il minimal ?</p>`,
          lignes: [
            [r`Coût moyen : on divise chaque terme de $C(x)$ par $x$.`, r`M(x) = \dfrac{C(x)}{x} = 0{,}5x + 20 + \dfrac{300}{x} \qquad (x > 0)`],
            [r`On dérive : la dérivée de $\dfrac{300}{x}$ est $-\dfrac{300}{x^2}$.`, r`M'(x) = 0{,}5 - \dfrac{300}{x^{2}}`],
            [r`Point critique. On garde la solution positive, car $x > 0$.`, r`0{,}5 = \dfrac{300}{x^{2}} \iff x^{2} = 600 \iff x = \sqrt{600} \approx 24{,}5`],
            [r`Dérivée seconde : positive sur $]0\,;+\infty[$, donc $M$ est strictement convexe.`, r`M''(x) = \dfrac{600}{x^{3}} > 0`],
            [r`Proposition 5.6 : minimum global en $x = \sqrt{600}$. On calcule sa valeur (remarque : $\dfrac{300}{\sqrt{600}} = 0{,}5\sqrt{600}$).`, r`M\big(\sqrt{600}\big) = 20 + \sqrt{600} \approx 44{,}49`],
            [r`Réponse : le coût moyen minimal est d'environ 44,49 euros par article, pour environ 24,5 centaines d'articles par semaine.`, ''],
            [r`Sur le graphique : la courbe est le coût moyen $M(x)$, la droite en pointillé le coût marginal $C'(x) = x + 20$. Change le coût fixe (300 au départ) : le minimum se déplace, toujours là où les deux se croisent.`, ''],
          ],
          visuel: { type: 'courbe', x: [0, 60], y: [0, 100], axes: ["x (centaines d'articles)", 'coût par article'],
            courbes: [{ f: (x, p) => (x > 0 ? .5 * x + 20 + p.F / x : NaN), nom: 'M(x)', nomEn: .98 }, { f: x => x + 20, pointille: true, nom: "C'(x)", nomEn: .98 }],
            params: [{ id: 'F', nom: 'coût fixe', min: 100, max: 800, pas: 50, val: 300 }],
            reperes: p => [{ x: Math.sqrt(2 * p.F), y: 20 + Math.sqrt(2 * p.F), nom: 'minimum' }],
            lecture: ({ p }) => r`$M'(x) = 0{,}5 - \dfrac{${fr(p.F)}}{x^2} = 0 \iff x = \sqrt{${fr(2 * p.F)}} \approx ${fr(Math.sqrt(2 * p.F), 1)}$<small>coût moyen minimal $\approx ${d2(20 + Math.sqrt(2 * p.F))}$ € par article, là où la droite du coût marginal coupe la courbe</small>` } },
        { titre: 'Au minimum du coût moyen, coût marginal = coût moyen',
          texte: r`<p class="idee">Au minimum du coût moyen, le coût marginal est égal au coût moyen.</p>
            <div class="regle">$$M'(x) = \dfrac{C'(x) - M(x)}{x} \qquad\text{donc}\qquad M'(x) = 0 \iff C'(x) = M(x)$$</div>
            <p>Vérification sur l'exemple précédent : $C'(x) = x + 20$, donc $C'(\sqrt{600}) = \sqrt{600} + 20 \approx 44{,}49$, exactement le coût moyen minimal.</p>
            <p>Exemple du Lab : $C(Q) = Q^3 - 6Q^2 + 20Q + 32$, pour $Q > 0$ centaines d'unités, coût en centaines d'euros.</p>`,
          lignes: [
            [r`Coût moyen : on divise chaque terme par $Q$.`, r`M(Q) = Q^{2} - 6Q + 20 + \dfrac{32}{Q}`],
            [r`Dérivée, puis même dénominateur.`, r`M'(Q) = 2Q - 6 - \dfrac{32}{Q^{2}} = \dfrac{2\,(Q^{3} - 3Q^{2} - 16)}{Q^{2}}`],
            [r`Factorisation donnée par l'énoncé.`, r`Q^{3} - 3Q^{2} - 16 = (Q - 4)(Q^{2} + Q + 4)`],
            [r`$Q^2 + Q + 4$ a un discriminant négatif ($1 - 16 = -15$) : il ne s'annule jamais. Un seul point critique.`, r`M'(Q) = 0 \iff Q = 4`],
            [r`Dérivée seconde : positive pour $Q > 0$. $M$ est strictement convexe : minimum global en $Q = 4$.`, r`M''(Q) = 2 + \dfrac{64}{Q^{3}} > 0`],
            [r`Coût moyen minimal.`, r`M(4) = 16 - 24 + 20 + 8 = 20`],
            [r`Coût marginal au même point.`, r`C'(Q) = 3Q^{2} - 12Q + 20 \qquad C'(4) = 48 - 48 + 20 = 20`],
            [r`On retrouve $C'(4) = M(4) = 20$ euros par unité : la dernière unité produite coûte exactement le coût moyen. Sur le graphique, la courbe en pointillé du coût marginal coupe celle du coût moyen pile à son minimum.`, ''],
          ],
          visuel: { type: 'courbe', x: [0, 8], y: [0, 80], axes: ['Q', 'coût par unité'],
            courbes: [{ f: M7, nom: 'M(Q)', nomEn: .98 }, { f: Cm7, pointille: true, nom: "C'(Q)", nomEn: .8 }],
            point: { x: 2, min: .5, pas: .5 },
            reperes: [{ x: 4, y: 20, nom: 'Q = 4' }],
            lecture: ({ x, y }) => r`$M(${fr(x)}) \approx ${d2(y)}$ et $C'(${fr(x)}) = ${d2(Cm7(x))}$<small>${Math.abs(Cm7(x) - y) < 1e-9 ? 'égaux : le coût moyen est à son minimum' : Cm7(x) < y ? 'coût marginal inférieur au coût moyen : produire plus fait baisser la moyenne' : 'coût marginal supérieur au coût moyen : produire plus fait monter la moyenne'}</small>` } },
        { titre: 'Exemple résolu : le monopole',
          texte: r`<p>Un monopole vend $q$ milliers d'unités au prix unitaire $p(q) = 30 - 0{,}5q$ (en euros), pour $q \in [0\,;60]$. Son coût total, en milliers d'euros, est $C(q) = 0{,}25q^2 + 6q + 40$ (Lab).</p>`,
          lignes: [
            [r`Recette = prix $\times$ quantité.`, r`R(q) = (30 - 0{,}5q)\,q = 30q - 0{,}5q^{2}`],
            [r`Profit = recette $-$ coût. Le signe moins s'applique à <b>chaque</b> terme du coût.`, r`\Pi(q) = 30q - 0{,}5q^{2} - 0{,}25q^{2} - 6q - 40 = -0{,}75q^{2} + 24q - 40`],
            [r`Point critique.`, r`\Pi'(q) = -1{,}5q + 24 = 0 \iff q^{*} = \dfrac{24}{1{,}5} = 16`],
            [r`$\Pi$ est concave : $q^* = 16$ est le maximum global sur $[0\,;60]$ (Proposition 5.6).`, r`\Pi''(q) = -1{,}5 < 0`],
            [r`Profit maximal, en milliers d'euros.`, r`\Pi(16) = -192 + 384 - 40 = 152`],
            [r`Prix correspondant, en euros.`, r`p(16) = 30 - 0{,}5 \times 16 = 22`],
            [r`Recette marginale et coût marginal en $q^*$ : ils sont égaux. C'est normal : $\Pi' = R' - C' = 0$.`, r`R'(16) = 30 - 16 = 14 \qquad C'(16) = 0{,}5 \times 16 + 6 = 14`],
          ],
          visuel: { type: 'courbe', x: [0, 34], y: [-60, 180], axes: ['q (milliers)', 'Π(q)'],
            courbes: [{ f: pm, nom: 'profit Π(q)', nomEn: .9, nomDessous: true }],
            point: { x: 4, pas: 1, tangente: true },
            reperes: [{ x: 16, y: 152, nom: 'maximum : 152', dessus: true }],
            lecture: ({ x, y }) => r`$\Pi(${fr(x)}) = ${fr(y)}$<small>recette marginale $R'(q) = 30 - q = ${fr(30 - x)}$, coût marginal $C'(q) = 0{,}5q + 6 = ${fr(.5 * x + 6)}$${Math.abs(x - 16) < 1e-9 ? ' : égaux, le profit est maximal' : x < 16 ? " : une unité de plus rapporte plus qu'elle ne coûte" : " : une unité de plus coûte plus qu'elle ne rapporte"}</small>` } },
        { titre: 'Avec une contrainte de capacité',
          texte: r`<p>Suite du monopole : l'usine ne peut pas produire plus de 12 milliers d'unités. L'intervalle devient $q \in [0\,;12]$.</p>
            <p class="idee">Quand le sommet est hors de l'intervalle autorisé, l'optimum se trouve au bord.</p>`,
          lignes: [
            [r`Le point critique $q = 16$ est hors de $[0\,;12]$ : ce n'est plus un candidat. Il ne reste que les extrémités.`, r`q = 0 \text{ et } q = 12`],
            [r`On calcule le profit aux deux candidats.`, r`\Pi(0) = -40 \qquad \Pi(12) = -108 + 288 - 40 = 140`],
            [r`Quantité optimale : $q = 12$, la capacité maximale. Profit : 140 milliers d'euros.`, ''],
            [r`Prix correspondant.`, r`p(12) = 30 - 0{,}5 \times 12 = 24`],
            [r`Coût de la contrainte : le profit perdu par rapport au cas sans limite.`, r`152 - 140 = 12 \text{ milliers d'euros}`],
            [r`Logique : $\Pi'(q) = -1{,}5q + 24 > 0$ sur $[0\,;12]$, le profit augmente avec $q$. On produit donc le plus possible.`, ''],
          ],
          visuel: { type: 'courbe', x: [0, 34], y: [-60, 180], axes: ['q (milliers)', 'Π(q)'],
            courbes: [{ f: (q, p) => (q > p.K + 1e-9 ? NaN : pm(q)) }, { f: (q, p) => (q < p.K ? NaN : pm(q)), pointille: true }],
            params: [{ id: 'K', nom: 'capacité maximale', min: 4, max: 30, pas: 1, val: 12 }],
            reperes: p => { const q = Math.min(p.K, 16); return [{ x: q, y: pm(q), nom: 'optimum', dessus: true }]; },
            lecture: ({ p }) => p.K < 16
              ? r`capacité $${p.K}$ : on produit le maximum autorisé, $q = ${p.K}$, profit $${fr(pm(p.K))}$<small>coût de la contrainte : $152 - ${fr(pm(p.K))} = ${fr(152 - pm(p.K))}$ milliers d'euros</small>`
              : r`capacité $${p.K}$ : le sommet $q^* = 16$ est autorisé, profit $152$<small>la contrainte ne coûte rien</small>` } },
        { titre: 'À toi',
          question: { enonce: r`Une entreprise a une recette $R(q) = 40q - q^2$ et un coût $C(q) = q^2 + 8q + 50$. La quantité qui maximise son profit est :`, choix: [r`$q = 8$`, r`$q = 20$`, r`$q = 16$`], bonne: 0,
            pourquoi: [r`Recette marginale = coût marginal : $40 - 2q = 2q + 8 \iff 4q = 32 \iff q = 8$. ($\Pi'' = -4 < 0$ : c'est bien un maximum.)`,
              r`$q = 20$ annule la recette marginale : il maximise la <b>recette</b>, en oubliant le coût.`,
              r`Tu as pris le coût marginal égal à 8 en oubliant la dérivée de $q^2$ : $C'(q) = 2q + 8$.`] } },
      ],
      formules: [
        { tex: r`R(q) = p(q) \times q \qquad \Pi(q) = R(q) - C(q)`, quand: 'Recette et profit.', mots: 'recette profit prix quantité' },
        { tex: r`\Pi'(q) = 0 \iff R'(q) = C'(q)`, quand: 'Au maximum du profit (point intérieur) : recette marginale = coût marginal.', mots: 'profit maximum recette marginale coût marginal' },
        { tex: r`M(x) = \dfrac{C(x)}{x}`, quand: 'Coût moyen : le coût total divisé par la quantité.', mots: 'coût moyen' },
        { tex: r`M'(x) = 0 \iff C'(x) = M(x)`, quand: 'Au minimum du coût moyen : coût marginal = coût moyen.', mots: 'coût moyen minimal coût marginal' },
      ],
      cartes: [
        { recto: r`Comment écrire la recette et le profit ?`, verso: r`$R(q) = p(q) \times q$ et $\Pi(q) = R(q) - C(q)$.` },
        { recto: r`Que veut dire « marginal » ?`, verso: r`C'est la dérivée : coût marginal $C'(q)$, recette marginale $R'(q)$.` },
        { recto: r`Que vaut la recette marginale au maximum du profit ?`, verso: r`Elle est égale au coût marginal : $R'(q^*) = C'(q^*)$.` },
        { recto: r`Que se passe-t-il au minimum du coût moyen ?`, verso: r`Le coût marginal est égal au coût moyen : $C'(x) = M(x)$.` },
        { recto: r`Le point critique du profit est hors de l'intervalle autorisé : où est l'optimum ?`, verso: r`À une extrémité de l'intervalle. On compare les valeurs du profit aux extrémités.` },
      ],
    },
  ],

  /* ==================================================================== */
  questions: [
    // Étudier une fonction
    { id: 'et1', notion: 'etude', enonce: r`On étudie $f(x) = \dfrac{x^2}{2} + x - 6\ln(x)$. Un étudiant saute la première étape de la méthode, résout $f'(x) = 0$ et trouve deux points critiques, $x = -3$ et $x = 2$. Que faut-il conclure ?`, choix: [r`Seul $x = 2$ compte, car $D_f = \,]0\,;+\infty[$ ; $f$ y admet un minimum`, r`$f$ admet deux minima locaux, en $x = -3$ et en $x = 2$`, r`Seul $x = 2$ compte, car $D_f = \,]0\,;+\infty[$ ; $f$ y admet un maximum`], bonne: 0,
      pourquoi: [r`À cause de $\ln(x)$, $D_f = \,]0\,;+\infty[$ : $-3$ est hors du domaine. Sur $D_f$, $f'(x) = \dfrac{(x+3)(x-2)}{x}$ a le signe de $x - 2$ : $f$ décroît puis croît, minimum en 2.`, r`C'est ce qu'on obtient en faisant le tableau de signes sur tout $\mathbb{R}$. Mais $f$ n'existe pas en $-3$ ($\ln(-3)$ n'existe pas) : le domaine se détermine <b>avant</b> de dériver.`, r`Le domaine est juste, mais le sens est inversé : pour $0 < x < 2$, $f'(x) < 0$ ($f$ descend), puis $f'(x) > 0$. C'est un creux, donc un minimum.`],
      correction: [[r`Étape 1 : le domaine. Le logarithme exige $x > 0$.`, r`D_f = \,]0\,;+\infty[`], [r`On dérive et on met au même dénominateur.`, r`f'(x) = x + 1 - \dfrac{6}{x} = \dfrac{x^{2} + x - 6}{x} = \dfrac{(x+3)(x-2)}{x}`], [r`Sur $D_f$, $x > 0$ et $x + 3 > 0$ : $f'$ a le signe de $x - 2$. Le point $-3$ est hors du domaine.`, r`f' < 0 \text{ sur } ]0\,;2[ \qquad f' > 0 \text{ sur } ]2\,;+\infty[`], [r`Donc un minimum en 2.`, r`f(2) = 4 - 6\ln 2 \approx -0{,}16`]] },
    { id: 'et2', notion: 'etude', enonce: r`Le domaine de définition de $f(x) = \dfrac{1}{2x} + \sqrt{4-x} + \ln(x+1)$ est :`, choix: [r`$]-1\,;0[\,\cup\,]0\,;4]$`, r`$]-1\,;4]$`, r`$[-1\,;0[\,\cup\,]0\,;4[$`], bonne: 0,
      pourquoi: [r`Il faut à la fois $x \neq 0$, $x \le 4$ et $x > -1$.`, r`Tu as oublié le dénominateur : $\dfrac{1}{2x}$ n'existe pas en $x = 0$, il faut retirer 0.`, r`Les crochets sont inversés. Le logarithme interdit $x = -1$ ($\ln(0)$ n'existe pas) et la racine autorise $x = 4$ ($\sqrt{0} = 0$).`],
      correction: [[r`Dénominateur non nul.`, r`x \neq 0`], [r`Racine : contenu positif ou nul.`, r`4 - x \ge 0 \iff x \le 4`], [r`Logarithme : contenu strictement positif.`, r`x + 1 > 0 \iff x > -1`], [r`Les trois conditions ensemble.`, r`D_f = \,]-1\,;0[\; \cup \;]0\,;4]`]] },
    { id: 'et3', notion: 'etude', enonce: r`On veut réduire le domaine d'étude de $f(x) = x\,e^{-x^2}$, définie sur $\mathbb{R}$. Que faut-il faire ?`, choix: [r`$f$ est impaire : on l'étudie sur $[0\,;+\infty[$, puis on complète par symétrie par rapport à l'origine`, r`$f$ est paire : on l'étudie sur $[0\,;+\infty[$, puis on complète par symétrie par rapport à l'axe des ordonnées`, r`$f$ est impaire : on l'étudie sur $[0\,;+\infty[$, puis on complète par symétrie par rapport à l'axe des ordonnées`], bonne: 0,
      pourquoi: [r`$f(-x) = (-x)\,e^{-(-x)^2} = -x\,e^{-x^2} = -f(x)$ : impaire, donc symétrie de centre $O$.`, r`Le carré dans l'exposant ne change pas : $e^{-(-x)^2} = e^{-x^2}$. Mais le facteur $x$ devant change de signe, donc $f(-x) = -f(x)$ : $f$ est impaire, pas paire.`, r`La parité est bien trouvée, mais la symétrie ne va pas avec : l'axe des ordonnées sert pour une fonction <b>paire</b>. Une fonction impaire est symétrique par rapport à l'origine.`],
      correction: [[r`On calcule $f(-x)$.`, r`f(-x) = (-x)\,e^{-(-x)^{2}} = -x\,e^{-x^{2}}`], [r`On compare avec $f(x)$.`, r`f(-x) = -f(x) \;\Longrightarrow\; f \text{ impaire}`], [r`On étudie $f$ sur $\mathbb{R}_+$ et on complète par la symétrie de centre $O$.`, r`D_f \cap \mathbb{R}_+ = [0\,;+\infty[`]] },
    { id: 'et4', notion: 'etude', enonce: r`$g(x) = x^4 - 8x^2 + 3$ est paire. Sur $[0\,;+\infty[$, on a trouvé que $g$ décroît sur $[0\,;2]$ puis croît sur $[2\,;+\infty[$, avec $g(2) = -13$. Qu'en déduit-on sur $]-\infty\,;0]$ ?`, choix: [r`$g$ décroît sur $]-\infty\,;-2]$, croît sur $[-2\,;0]$ : minimum $-13$ en $x = -2$`, r`$g$ croît sur $]-\infty\,;-2]$, décroît sur $[-2\,;0]$ : maximum $-13$ en $x = -2$`, r`$g$ décroît sur $]-\infty\,;-2]$, croît sur $[-2\,;0]$ : minimum $13$ en $x = -2$`], bonne: 0,
      pourquoi: [r`Une fonction paire est symétrique par rapport à l'axe des ordonnées : le creux en $(2\,;-13)$ a pour reflet un creux en $(-2\,;-13)$, et le sens de variation s'inverse dans le miroir.`, r`Tu as recopié le sens de variation intervalle par intervalle ($[-2\,;0]$ comme $[0\,;2]$). Dans un miroir vertical, une descente vue de gauche à droite devient une montée : $g$ croît sur $[-2\,;0]$.`, r`Changer le signe de la valeur, c'est la symétrie par rapport à l'origine, celle des fonctions <b>impaires</b>. Ici $g$ est paire : $g(-2) = g(2) = -13$.`],
      correction: [[r`Parité : les valeurs sont les mêmes en $x$ et $-x$.`, r`g(-2) = g(2) = -13`], [r`Le miroir est l'axe des ordonnées : décroissante sur $[0\,;2]$ donne croissante sur $[-2\,;0]$, et croissante sur $[2\,;+\infty[$ donne décroissante sur $]-\infty\,;-2]$.`, r`g \searrow \text{ sur } ]-\infty\,;-2] \qquad g \nearrow \text{ sur } [-2\,;0]`], [r`Vérification avec la dérivée.`, r`g'(x) = 4x(x-2)(x+2) < 0 \text{ pour } x < -2`]] },
    { id: 'et5', notion: 'etude', enonce: r`La dérivée de $f(x) = x\,e^{-x}$ est :`, choix: [r`$f'(x) = e^{-x}(1 - x)$`, r`$f'(x) = -e^{-x}$`, r`$f'(x) = e^{-x}(1 + x)$`], bonne: 0,
      pourquoi: [r`$(uv)' = u'v + uv'$ avec $u = x$ et $v = e^{-x}$ : $e^{-x} - x\,e^{-x}$.`, r`Tu as multiplié les deux dérivées ($1 \times -e^{-x}$). La dérivée d'un produit est $u'v + uv'$, pas $u'v'$.`, r`Erreur de signe : la dérivée de $e^{-x}$ est $-e^{-x}$, donc $f'(x) = e^{-x} - x\,e^{-x}$.`],
      correction: [[r`Produit avec $u = x$, $v = e^{-x}$, donc $u' = 1$ et $v' = -e^{-x}$.`, r`f'(x) = e^{-x} - x\,e^{-x}`], [r`On factorise.`, r`f'(x) = e^{-x}(1 - x)`]] },
    { id: 'et6', notion: 'etude', enonce: r`La dérivée de $f(x) = 3x^2e^{-x}$ est :`, choix: [r`$f'(x) = 3x\,e^{-x}(2 - x)$`, r`$f'(x) = -6x\,e^{-x}$`, r`$f'(x) = 3x\,e^{-x}(2 + x)$`], bonne: 0,
      pourquoi: [r`$6x\,e^{-x} - 3x^2e^{-x} = 3x\,e^{-x}(2 - x)$.`, r`Tu as multiplié les deux dérivées. Pour un produit : $u'v + uv'$, soit $6x\,e^{-x} + 3x^2 \times (-e^{-x})$.`, r`Erreur de signe : $(e^{-x})' = -e^{-x}$, donc le second terme est $-3x^2e^{-x}$.`],
      correction: [[r`Produit avec $u = 3x^2$ et $v = e^{-x}$ : $u' = 6x$, $v' = -e^{-x}$.`, r`f'(x) = 6x\,e^{-x} - 3x^{2}e^{-x}`], [r`On factorise par $3x\,e^{-x}$.`, r`f'(x) = 3x\,e^{-x}(2 - x)`]] },
    { id: 'et7', notion: 'etude', enonce: r`Sur $\mathbb{R}$, la fonction $f(x) = x\,e^{-2x}$ admet :`, choix: [r`un maximum égal à $\dfrac{1}{2e} \approx 0{,}18$, atteint en $x = \dfrac12$`, r`un maximum égal à $\dfrac{1}{e^{2}} \approx 0{,}14$, atteint en $x = 1$`, r`un minimum égal à $\dfrac{1}{2e} \approx 0{,}18$, atteint en $x = \dfrac12$`], bonne: 0,
      pourquoi: [r`$f'(x) = e^{-2x}(1 - 2x)$ est positive avant $\frac12$, négative après : sommet en $\frac12$, où $f = \frac12 e^{-1}$.`, r`Tu as dérivé $e^{-2x}$ comme $e^{-x}$, en oubliant le facteur $-2$ : on trouve alors $f'(x) = e^{-2x}(1 - x)$, qui s'annule en 1. La bonne dérivée est $e^{-2x}(1 - 2x)$.`, r`Le point est bon, mais le sens est inversé : $f'$ passe du $+$ au $-$ en $\frac12$, $f$ monte puis descend. C'est un maximum.`],
      correction: [[r`Produit avec $u = x$ et $v = e^{-2x}$ : $u' = 1$, $v' = -2e^{-2x}$.`, r`f'(x) = e^{-2x} - 2x\,e^{-2x} = e^{-2x}(1 - 2x)`], [r`$e^{-2x} > 0$ : le signe est celui de $1 - 2x$.`, r`f' > 0 \text{ si } x < \tfrac12, \qquad f' < 0 \text{ si } x > \tfrac12`], [r`Maximum en $\frac12$.`, r`f\left(\tfrac12\right) = \tfrac12\,e^{-1} = \dfrac{1}{2e} \approx 0{,}18`]] },
    { id: 'et8', notion: 'etude', enonce: r`Soit $g(x) = (x-1)^3 + x - 1$. En calculant $g(1-h)$ et $g(1+h)$, on peut conclure que la courbe de $g$ est :`, choix: [r`symétrique par rapport au point $(1\,;0)$`, r`symétrique par rapport à la droite $x = 1$`, r`sans symétrie utile, car $g$ n'est ni paire ni impaire`], bonne: 0,
      pourquoi: [r`$g(1+h) = h^3 + h$ et $g(1-h) = -h^3 - h$ : $g(1-h) = -g(1+h)$, c'est le critère du point $(1\,;0)$.`, r`La droite $x = 1$ demanderait $g(1-h) = g(1+h)$, sans signe moins. Ici les deux valeurs sont opposées.`, r`Paire et impaire ne parlent que de symétries centrées en 0. Le cours donne aussi les critères en un point $a$ quelconque : ici $a = 1$ fonctionne.`],
      correction: [[r`On remplace $x$ par $1 + h$.`, r`g(1+h) = h^{3} + h`], [r`On remplace $x$ par $1 - h$.`, r`g(1-h) = (-h)^{3} - h = -h^{3} - h`], [r`Les deux sont opposés pour tout $h$.`, r`g(1-h) = -g(1+h) \;\Longrightarrow\; \text{symétrie par rapport au point } (1\,;0)`]] },
    { id: 'et9', notion: 'etude', enonce: r`$f(x) = 3x^2e^{-x}$ a pour dérivée $f'(x) = 3x\,e^{-x}(2 - x)$. Que peut-on conclure ?`, choix: [r`$f$ croît sur $[0\,;2]$ ; maximum local $12e^{-2} \approx 1{,}62$ en $x = 2$`, r`$f$ croît sur $]-\infty\,;0]$ et sur $[2\,;+\infty[$ ; maximum local 0 en $x = 0$`, r`$f$ croît sur $[0\,;2]$ ; $12e^{-2} \approx 1{,}62$ est le maximum global de $f$ sur $\mathbb{R}$`], bonne: 0,
      pourquoi: [r`$3e^{-x} > 0$ : $f'$ a le signe de $x(2 - x)$, positif entre 0 et 2. $f$ monte puis redescend en 2 : $f(2) = 12e^{-2}$.`, r`Tableau de signes inversé : pour $x < 0$, $x < 0$ et $2 - x > 0$, donc $f'(x) < 0$ et $f$ décroît.`, r`Le maximum en 2 n'est que local : $f(x) \to +\infty$ quand $x \to -\infty$ (par exemple $f(-2) = 12e^{2} \approx 88{,}7$).`],
      correction: [[r`Signe de $f'$ : celui de $x(2 - x)$.`, r`f' < 0 \text{ sur } ]-\infty\,;0[, \quad f' > 0 \text{ sur } ]0\,;2[, \quad f' < 0 \text{ sur } ]2\,;+\infty[`], [r`Valeur en 2.`, r`f(2) = 12e^{-2} \approx 1{,}62`], [r`Mais en $-\infty$, $x^2 \to +\infty$ et $e^{-x} \to +\infty$.`, r`f(-2) = 12e^{2} \approx 88{,}7 > 1{,}62`]] },
    { id: 'etg1', notion: 'etude', gen: () => {
      const a = entier(2, 9), b = entier(1, 6);
      return { enonce: r`Le domaine de définition de $f(x) = \sqrt{${a} - x} + \ln(x + ${b})$ est :`,
        choix: [r`$]-${b}\,;${a}]$`, r`$[-${b}\,;${a}]$`, r`$]-${b}\,;${a}[$`], bonne: 0,
        pourquoi: [r`Il faut $x \le ${a}$ (racine) et $x > -${b}$ (logarithme).`,
          r`$-${b}$ doit être exclu : en $x = -${b}$ on aurait $\ln(0)$, qui n'existe pas.`,
          r`${a} est autorisé : en $x = ${a}$ on a $\sqrt{0} = 0$. Sous une racine, zéro est permis.`],
        correction: [[r`La racine exige un contenu positif ou nul.`, r`${a} - x \ge 0 \iff x \le ${a}`], [r`Le logarithme exige un contenu strictement positif.`, r`x + ${b} > 0 \iff x > -${b}`], [r`Les deux conditions à la fois.`, r`D_f = \,]-${b}\,;${a}]`]] };
    } },
    { id: 'etg2', notion: 'etude', gen: () => {
      const a = entier(1, 6);
      return { enonce: r`Soit $f(x) = (x - ${a})\,e^{-x}$ sur $\mathbb{R}$. Sa dérivée $f'$ s'annule en :`,
        choix: [`$x = ${a + 1}$`, `$x = ${a}$`, `$x = ${a - 1}$`], bonne: 0,
        pourquoi: [r`$f'(x) = e^{-x}(${a + 1} - x)$, nul seulement quand $x = ${a + 1}$.`,
          r`$x = ${a}$ annule $f$, pas $f'$. Il faut d'abord dériver le produit.`,
          r`Erreur de signe : la dérivée de $e^{-x}$ est $-e^{-x}$, donc $f'(x) = e^{-x} - (x - ${a})e^{-x} = e^{-x}(${a + 1} - x)$.`],
        correction: [[r`Produit avec $u = x - ${a}$ et $v = e^{-x}$ : $u' = 1$, $v' = -e^{-x}$.`, r`f'(x) = e^{-x} - (x - ${a})\,e^{-x}`], [r`On factorise par $e^{-x}$.`, r`f'(x) = e^{-x}(1 - x + ${a}) = e^{-x}(${a + 1} - x)`], [r`$e^{-x}$ ne s'annule jamais.`, r`f'(x) = 0 \iff x = ${a + 1}`]] };
    } },
    { id: 'etg3', notion: 'etude', gen: () => {
      const m = tirer([-5, -4, -3, -2, -1, 1, 2, 3, 4, 5, 6]), c = entier(-9, 9), d = poly([[2, 1], [-2 * m, 0]]);
      // Le 3e intervalle doit commencer avant m, sinon f y serait croissante aussi : 2m si m < 0, −m si m > 0.
      const faux = m > 0 ? -m : 2 * m;
      return { enonce: r`La fonction $f(x) = ${poly([[1, 2], [-2 * m, 1], [c, 0]])}$ est croissante sur :`,
        choix: [r`$[${m}\,;+\infty[$`, r`$]-\infty\,;${m}]$`, r`$[${faux}\,;+\infty[$`], bonne: 0,
        pourquoi: [r`$f'(x) = ${d}$ est positive dès que $x \ge ${m}$.`,
          r`Sur cet intervalle $f'(x) = ${d}$ est négative : $f$ y est décroissante.`,
          (m > 0 ? r`Erreur de signe : $${d} = 0$ donne $x = ${m}$, pas $x = ${faux}$.` : r`$${d} = 0$ donne $2x = ${2 * m}$, donc $x = ${m}$ : il faut diviser par 2.`)
            + r` Entre $${faux}$ et $${m}$, $f'(x)$ est négative : $f$ y descend.`],
        correction: [[r`On dérive.`, r`f'(x) = ${d}`], [r`On cherche où la dérivée est positive.`, r`${d} \ge 0 \iff 2x \ge ${2 * m} \iff x \ge ${m}`], [r`$f$ est donc décroissante avant ${nb(m)}, croissante après.`, r`f \nearrow \text{ sur } [${m}\,;+\infty[`]] };
    } },

    // Limites et asymptotes
    { id: 'as1', notion: 'asymptotes', enonce: r`Les fonctions $f(x) = \dfrac{x^2 - 4}{x - 2}$ et $g(x) = \dfrac{x^2 + 4}{x - 2}$ ne sont pas définies en 2. Laquelle a pour asymptote verticale la droite $x = 2$ ?`, choix: [r`seulement $g$`, r`les deux : une valeur interdite donne toujours une asymptote verticale`, r`aucune : à gauche et à droite de 2, les limites ne sont pas les mêmes`], bonne: 0,
      pourquoi: [r`Pour $x \neq 2$, $f(x) = \dfrac{(x-2)(x+2)}{x-2} = x + 2 \to 4$ : pas d'asymptote. Pour $g$, le numérateur tend vers 8 et le dénominateur vers 0 : $g(x) \to \pm\infty$.`, r`Une asymptote verticale demande une limite infinie. Pour $f$, le facteur $x - 2$ se simplifie et $f(x) \to 4$ : le trou en 2 n'est pas une asymptote.`, r`Il suffit que $g(x) \to \pm\infty$ d'un côté. Ici $g(x) \to -\infty$ à gauche et $+\infty$ à droite : c'est bien une asymptote verticale.`],
      correction: [[r`On factorise le numérateur de $f$.`, r`f(x) = \dfrac{(x-2)(x+2)}{x-2} = x + 2 \xrightarrow[x \to 2]{} 4`], [r`Pour $g$, le numérateur ne s'annule pas en 2.`, r`x^{2} + 4 \to 8, \quad x - 2 \to 0`], [r`Donc $g$ part à l'infini.`, r`\lim_{x \to 2^{+}} g(x) = +\infty \;\Longrightarrow\; x = 2 \text{ asymptote de } g`]] },
    { id: 'as2', notion: 'asymptotes', enonce: r`Quelles sont les asymptotes horizontales de la courbe de $f(x) = x\,e^{-x}$ ?`, choix: [r`$y = 0$ en $+\infty$ seulement ; en $-\infty$, $f(x) \to -\infty$`, r`$y = 0$ en $+\infty$ et en $-\infty$`, r`aucune : en $+\infty$, le facteur $x$ l'emporte et $f(x) \to +\infty$`], bonne: 0,
      pourquoi: [r`En $+\infty$, l'exponentielle l'emporte : $\dfrac{x}{e^{x}} \to 0$. En $-\infty$, $x \to -\infty$ et $e^{-x} \to +\infty$ : le produit part vers $-\infty$.`, r`En $-\infty$, $e^{-x}$ ne tend pas vers 0 mais vers $+\infty$ (l'exposant $-x$ devient très grand). Le produit $x\,e^{-x}$ part vers $-\infty$.`, r`Croissances comparées : en $+\infty$, l'exponentielle l'emporte toujours sur $x$, donc $x\,e^{-x} = \dfrac{x}{e^{x}} \to 0$.`],
      correction: [[r`En $+\infty$ : croissances comparées.`, r`f(x) = \dfrac{x}{e^{x}} \to 0`], [r`En $-\infty$ : les deux facteurs partent à l'infini.`, r`x \to -\infty, \quad e^{-x} \to +\infty \;\Longrightarrow\; f(x) \to -\infty`]] },
    { id: 'as3', notion: 'asymptotes', enonce: r`On a $x^2 - x + 1 = (x - 2)(x + 1) + 3$. L'asymptote oblique de la courbe de $f(x) = \dfrac{x^2 - x + 1}{x - 2}$ et la position de la courbe pour $x > 2$ sont :`, choix: [r`$y = x + 1$, courbe au-dessus`, r`$y = x - 1$, courbe au-dessus`, r`$y = x + 1$, courbe au-dessous`], bonne: 0,
      pourquoi: [r`$f(x) = x + 1 + \dfrac{3}{x-2}$ ; l'écart $\dfrac{3}{x-2}$ tend vers 0 et il est positif pour $x > 2$.`, r`Tu as divisé seulement les premiers termes, $\dfrac{x^2 - x}{x} = x - 1$, en oubliant le $-2$ du dénominateur. La division complète donne le quotient $x + 1$.`, r`L'écart $f(x) - (x + 1) = \dfrac{3}{x - 2}$ a un numérateur positif, et $x - 2 > 0$ pour $x > 2$ : il est positif, la courbe est au-dessus.`],
      correction: [[r`On divise grâce à l'identité donnée.`, r`f(x) = \dfrac{(x-2)(x+1) + 3}{x-2} = x + 1 + \dfrac{3}{x-2}`], [r`Le reste tend vers 0 en $\pm\infty$.`, r`\dfrac{3}{x-2} \to 0 \;\Longrightarrow\; y = x + 1`], [r`Position : signe de l'écart.`, r`x > 2 \;\Longrightarrow\; \dfrac{3}{x-2} > 0 \;\Longrightarrow\; \text{au-dessus}`]] },
    { id: 'as4', notion: 'asymptotes', enonce: r`Pour $f(x) = \dfrac{x + 1}{2 - x}$, les limites quand $x$ tend vers 2 sont :`, choix: [r`$-\infty$ à droite de 2, $+\infty$ à gauche`, r`$+\infty$ à droite de 2, $-\infty$ à gauche`, r`$+\infty$ des deux côtés`], bonne: 0,
      pourquoi: [r`Le numérateur tend vers 3. À droite ($x > 2$), $2 - x$ est petit et <b>négatif</b> : le quotient part vers $-\infty$ ; à gauche, $2 - x > 0$ : $+\infty$.`, r`C'est la réponse pour un dénominateur $x - 2$. Ici c'est $2 - x$ : pour $x > 2$, il est négatif.`, r`Le dénominateur change de signe en 2 et le numérateur reste positif (proche de 3) : les deux limites sont de signes opposés.`],
      correction: [[r`Numérateur près de 2.`, r`x + 1 \to 3 > 0`], [r`Signe du dénominateur.`, r`x > 2 \Rightarrow 2 - x < 0 \qquad x < 2 \Rightarrow 2 - x > 0`], [r`Conclusion : asymptote verticale $x = 2$.`, r`\lim_{x \to 2^{+}} f(x) = -\infty \qquad \lim_{x \to 2^{-}} f(x) = +\infty`]] },
    { id: 'as5', notion: 'asymptotes', enonce: r`La courbe de $f(x) = 2x + 1 + \dfrac{5}{3 - x}$ admet l'asymptote oblique $y = 2x + 1$. Elle est :`, choix: [r`au-dessus pour $x < 3$, au-dessous pour $x > 3$`, r`au-dessus pour $x > 3$, au-dessous pour $x < 3$`, r`au-dessus pour tout $x \neq 3$, car $5 > 0$`], bonne: 0,
      pourquoi: [r`L'écart vaut $\dfrac{5}{3 - x}$ : positif quand $3 - x > 0$, soit $x < 3$, négatif pour $x > 3$.`, r`C'est vrai pour $\dfrac{5}{x - 3}$. Ici le dénominateur est $3 - x$, qui est négatif pour $x > 3$.`, r`Le numérateur est positif, mais le signe de l'écart dépend aussi du dénominateur $3 - x$, qui change de signe en 3.`],
      correction: [[r`On étudie le signe de l'écart à l'asymptote.`, r`f(x) - (2x + 1) = \dfrac{5}{3 - x}`], [r`Signe du dénominateur.`, r`x < 3 \Rightarrow 3 - x > 0 \qquad x > 3 \Rightarrow 3 - x < 0`], [r`Conclusion.`, r`\text{au-dessus pour } x < 3, \quad \text{au-dessous pour } x > 3`]] },
    { id: 'as6', notion: 'asymptotes', enonce: r`$f(x) = \ln(x) + \dfrac{1}{x - 3}$ est définie sur $]0\,;3[\,\cup\,]3\,;+\infty[$. Pour chercher toutes ses asymptotes, il faut calculer ses limites :`, choix: [r`en $0^+$, en $3^-$, en $3^+$ et en $+\infty$`, r`en $3^-$, en $3^+$ et en $+\infty$`, r`en $-\infty$, en $3^-$, en $3^+$ et en $+\infty$`], bonne: 0,
      pourquoi: [r`Chaque borne de chaque intervalle du domaine. En $0^+$, $\ln(x) \to -\infty$ : la droite $x = 0$ est aussi une asymptote verticale.`, r`Tu as oublié la borne 0 imposée par le logarithme. Or $\ln(x) \to -\infty$ en $0^+$ : $x = 0$ est une asymptote verticale.`, r`$-\infty$ n'est pas une borne du domaine : $f$ n'existe pas pour $x \le 0$, à cause du logarithme.`] },
    { id: 'as7', notion: 'asymptotes', enonce: r`La dérivée de $f(x) = \dfrac{3x^2}{x-2}$ est :`, choix: [r`$f'(x) = \dfrac{3x(x-4)}{(x-2)^{2}}$`, r`$f'(x) = 6x$`, r`$f'(x) = \dfrac{3x(3x-4)}{(x-2)^{2}}$`], bonne: 0,
      pourquoi: [r`$\dfrac{6x(x-2) - 3x^2}{(x-2)^2} = \dfrac{3x^2 - 12x}{(x-2)^2}$.`, r`Tu as divisé les dérivées ($6x$ sur 1). La dérivée d'un quotient est $\dfrac{u'v - uv'}{v^2}$.`, r`Tu as mis un $+$ au numérateur. La formule est $u'v - uv'$ : $6x(x-2) - 3x^2$.`],
      correction: [[r`Quotient avec $u = 3x^2$, $v = x - 2$ : $u' = 6x$, $v' = 1$.`, r`f'(x) = \dfrac{6x(x-2) - 3x^{2} \times 1}{(x-2)^{2}}`], [r`On développe le numérateur.`, r`6x^{2} - 12x - 3x^{2} = 3x^{2} - 12x = 3x(x-4)`], [r`Résultat.`, r`f'(x) = \dfrac{3x(x-4)}{(x-2)^{2}}`]] },
    { id: 'as8', notion: 'asymptotes', enonce: r`L'asymptote oblique de la courbe de $f(x) = \dfrac{3x^2}{x - 2}$ est :`, choix: [r`$y = 3x + 6$`, r`$y = 3x - 6$`, r`$y = 3x$`], bonne: 0,
      pourquoi: [r`$3x^2 = (x - 2)(3x + 6) + 12$, donc $f(x) = 3x + 6 + \dfrac{12}{x - 2}$, et le reste tend vers 0.`, r`Erreur de signe dans la division : $(x - 2)(3x - 6) = 3x^2 - 12x + 12$, ce n'est pas $3x^2$ à un reste constant près. Il faut $3x + 6$ : $(x-2)(3x+6) = 3x^2 - 12$.`, r`Tu n'as gardé que le quotient des termes de plus haut degré. L'écart $f(x) - 3x = \dfrac{6x}{x - 2}$ tend vers 6, pas vers 0.`],
      correction: [[r`On cherche $a$, $b$ et un reste $c$ tels que $3x^2 = (x - 2)(ax + b) + c$.`, r`(x-2)(3x + 6) = 3x^{2} - 12`], [r`Donc :`, r`f(x) = 3x + 6 + \dfrac{12}{x - 2}`], [r`Le reste tend vers 0 en $\pm\infty$.`, r`y = 3x + 6`]] },
    { id: 'as11', notion: 'asymptotes', enonce: r`Pour $f(x) = \dfrac{3x^2}{x-2}$, définie sur $]-\infty\,;2[\,\cup\,]2\,;+\infty[$, quand $x \to 2^+$ :`, choix: [r`$f(x) \to +\infty$ : asymptote verticale $x = 2$`, r`$f(x) \to -\infty$ : asymptote verticale $x = 2$`, r`$f(x) \to 12$ : pas d'asymptote`], bonne: 0,
      pourquoi: [r`Le numérateur tend vers 12 (positif) et le dénominateur $x - 2$ est petit et positif : le quotient part vers $+\infty$.`, r`$-\infty$ est la limite à gauche ($x \to 2^-$), où $x - 2 < 0$. À droite, tout est positif.`, r`12 est seulement la limite du numérateur $3x^2$. Il est divisé par $x - 2$, qui tend vers 0 : le quotient explose.`] },
    { id: 'as9', notion: 'asymptotes', enonce: r`On a $f(x) = \dfrac{3x^2}{x - 2} = 3x + 6 + \dfrac{12}{x - 2}$. Par rapport à son asymptote oblique, la courbe est :`, choix: [r`au-dessus pour $x > 2$ (écart de 4 en $x = 5$), au-dessous pour $x < 2$`, r`au-dessus pour $x > 2$ (écart de 12 en $x = 5$), au-dessous pour $x < 2$`, r`au-dessus pour tout $x \neq 2$ (écart de 4 en $x = 5$), car $12 > 0$`], bonne: 0,
      pourquoi: [r`L'écart vertical est $\dfrac{12}{x - 2}$ : il a le signe de $x - 2$, et vaut $\dfrac{12}{3} = 4$ en $x = 5$.`, r`Le côté est bon, mais l'écart en $x = 5$ est $\dfrac{12}{5 - 2} = 4$, pas 12 : il faut diviser par $x - 2$.`, r`Le numérateur 12 est positif, mais pour $x < 2$ le dénominateur $x - 2$ est négatif : l'écart est négatif, la courbe passe sous l'asymptote.`],
      correction: [[r`Écart entre la courbe et l'asymptote $y = 3x + 6$.`, r`f(x) - (3x + 6) = \dfrac{12}{x - 2}`], [r`Signe : celui de $x - 2$.`, r`x > 2 : \text{au-dessus} \qquad x < 2 : \text{au-dessous}`], [r`En $x = 5$.`, r`\dfrac{12}{5 - 2} = 4`]] },
    { id: 'as10', notion: 'asymptotes', enonce: r`$f(x) = \dfrac{3x^2}{x-2}$ a pour dérivée $f'(x) = \dfrac{3x(x-4)}{(x-2)^2}$. Elle admet :`, choix: [r`un maximum local en $x = 0$ (valeur 0) et un minimum local en $x = 4$ (valeur 24)`, r`un minimum local en $x = 0$ (valeur 0) et un maximum local en $x = 4$ (valeur 24)`, r`un maximum local en $x = 2$`], bonne: 0,
      pourquoi: [r`$f'$ passe de $+$ à $-$ en 0 (maximum local) et de $-$ à $+$ en 4 (minimum local). Le maximum local est plus petit que le minimum local : normal, ils sont de part et d'autre de l'asymptote verticale.`, r`Regarde le signe de $3x(x-4)$ : positif avant 0, négatif entre 0 et 4, positif après 4. $f$ monte puis descend en 0 : c'est un maximum local.`, r`$f$ n'est pas définie en $x = 2$ : c'est l'asymptote verticale.`],
      correction: [[r`Le dénominateur est un carré : le signe de $f'$ est celui de $3x(x-4)$.`, r`f'(x) > 0 \iff x < 0 \text{ ou } x > 4`], [r`En 0, $f'$ passe de $+$ à $-$.`, r`\text{max. local : } f(0) = 0`], [r`En 4, $f'$ passe de $-$ à $+$.`, r`\text{min. local : } f(4) = \dfrac{48}{2} = 24`]] },
    { id: 'asg1', notion: 'asymptotes', gen: () => {
      const a = entier(1, 3), c = entier(1, 5), b = entier(1, 9), k = entier(1, 9), q = b - a * c, r0 = k - b * c;
      const ax = a === 1 ? 'x' : `${a}x`, num = poly([[a, 2], [q, 1], [r0, 0]]);
      const droite = (cst) => `$y = ${poly([[a, 1], [cst, 0]])}$`;
      return { enonce: r`L'asymptote oblique de la courbe de $f(x) = \dfrac{${num}}{x - ${c}}$ est la droite :`,
        choix: [droite(b), droite(q), droite(b - 2 * a * c)], bonne: 0,
        pourquoi: [r`On divise : $${num} = (x - ${c})(${poly([[a, 1], [b, 0]])}) + ${k}$, donc $f(x) = ${poly([[a, 1], [b, 0]])} + \dfrac{${k}}{x - ${c}}$, et le reste tend vers 0.`,
          r`Tu as divisé le numérateur par $x$ au lieu de $x - ${c}$ : $\dfrac{${poly([[a, 2], [q, 1]])}}{x} = ${poly([[a, 1], [q, 0]])}$. Avec le $-${c}$, le quotient devient $${poly([[a, 1], [b, 0]])}$.`,
          r`Erreur de signe dans la division : tu as divisé par $x + ${c}$. Vérifie en développant : $(x - ${c})(${poly([[a, 1], [b, 0]])}) = ${poly([[a, 2], [q, 1], [-b * c, 0]])}$, qui redonne bien le numérateur au reste ${k} près.`],
        correction: [[r`On cherche le quotient de la division par $x - ${c}$ : son premier terme est $${ax}$.`, r`(x - ${c}) \times ${ax} = ${poly([[a, 2], [-a * c, 1]])}`], [r`On complète pour retrouver le terme en $x$, puis on lit le reste.`, r`${num} = (x - ${c})(${poly([[a, 1], [b, 0]])}) + ${k}`], [r`Le reste $\dfrac{${k}}{x - ${c}}$ tend vers 0 en $\pm\infty$.`, r`y = ${poly([[a, 1], [b, 0]])}`]] };
    } },
    { id: 'asg2', notion: 'asymptotes', gen: () => {
      const a = entier(1, 9), b = entier(1, 9), c = tirer([2, 4, 5]), d = entier(1, 9);
      return { enonce: r`La courbe de $f(x) = \dfrac{${a === 1 ? '' : a}x + ${b}}{${c}x - ${d}}$ admet pour asymptotes :`,
        choix: [r`$y = ${fr(a / c)}$ (horizontale) et $x = ${fr(d / c)}$ (verticale)`, r`$y = ${a}$ (horizontale) et $x = ${d}$ (verticale)`, r`$y = ${fr(a / c)}$ (horizontale) et $x = ${fr(-d / c)}$ (verticale)`], bonne: 0,
        pourquoi: [r`En $\pm\infty$, $f(x)$ se comporte comme $\dfrac{${a}x}{${c}x} = ${fr(a / c)}$. Le dénominateur s'annule pour $${c}x = ${d}$, soit $x = ${fr(d / c)}$, où le numérateur ne s'annule pas.`,
          r`Tu as oublié le coefficient ${c} de $x$ au dénominateur : la limite est $\dfrac{${a}}{${c}}$, et la valeur interdite vérifie $${c}x - ${d} = 0$, soit $x = \dfrac{${d}}{${c}}$.`,
          r`L'horizontale est juste, mais erreur de signe sur la valeur interdite : $${c}x - ${d} = 0$ donne $x = +${fr(d / c)}$.`],
        correction: [[r`En $\pm\infty$, on divise en haut et en bas par $x$.`, r`f(x) = \dfrac{${a} + \frac{${b}}{x}}{${c} - \frac{${d}}{x}} \to \dfrac{${a}}{${c}} = ${fr(a / c)}`], [r`Valeur interdite : le dénominateur s'annule.`, r`${c}x - ${d} = 0 \iff x = ${fr(d / c)}`], [r`Le numérateur y vaut $${fr(a * d / c + b)} \neq 0$ : la limite est infinie.`, r`y = ${fr(a / c)} \quad \text{et} \quad x = ${fr(d / c)}`]] };
    } },
    { id: 'asg3', notion: 'asymptotes', gen: () => {
      const c = tirer([-5, -4, -3, -2, -1, 1, 2, 3, 4, 5]), d = entier(1, 6), droite = tirer([true, false]);
      const plus = (c > 0) === droite, bonne = plus ? 0 : 1;
      const cote = droite ? 'à droite' : 'à gauche', signeD = droite ? 'positif' : 'négatif', signeC = c > 0 ? 'positif' : 'négatif';
      const pourquoi = [];
      pourquoi[bonne] = r`${droite ? 'À droite' : 'À gauche'} de ${d}, $x - ${d}$ est petit et ${signeD}. Le numérateur $${c}$ est ${signeC} : le quotient part vers $${plus ? '+' : '-'}\infty$.`;
      pourquoi[1 - bonne] = r`Vérifie les signes : ${cote} de ${d}, $x - ${d}$ est ${signeD}, et le numérateur $${c}$ est ${signeC}. Le quotient est donc ${plus ? 'positif' : 'négatif'}.`;
      pourquoi[2] = r`0 est la limite quand $x \to \pm\infty$. Près de ${d}, le dénominateur tend vers 0 : la fraction explose.`;
      return { enonce: r`$\displaystyle\lim_{x \to ${d}^{${droite ? '+' : '-'}}} \dfrac{${c}}{x - ${d}}$ est égale à :`, choix: [r`$+\infty$`, r`$-\infty$`, `$0$`], bonne, pourquoi };
    } },

    // Concave ou convexe
    { id: 'cc1', notion: 'concavite', source: 'prof', num: 505, enonce: r`Si $f$ est deux fois dérivable sur un intervalle ouvert $I$, alors « $f''(x) \ge 0$ pour tout $x \in I$ » équivaut à :`, choix: [r`$f$ convexe sur $I$`, r`$f$ concave sur $I$`, r`$f$ croissante sur $I$`], bonne: 0,
      pourquoi: [r`C'est la Proposition 5.4 : dérivée seconde positive, forme de coupe.`, r`Concave correspond à $f'' \le 0$ (forme de chapeau). Avec $f'' \ge 0$, la courbe se courbe vers le haut : convexe.`, r`Croissante, c'est le signe de la dérivée <b>première</b> : $f' \ge 0$. La dérivée seconde renseigne sur la courbure.`] },
    { id: 'cc2', notion: 'concavite', enonce: r`Sur $]0\,;+\infty[$, la fonction $f(x) = \ln(x) + x^2$ est :`, choix: [r`concave sur $\left]0\,;\tfrac{1}{\sqrt2}\right]$, convexe sur $\left[\tfrac{1}{\sqrt2}\,;+\infty\right[$`, r`convexe sur $\left]0\,;\tfrac{1}{\sqrt2}\right]$, concave sur $\left[\tfrac{1}{\sqrt2}\,;+\infty\right[$`, r`convexe sur tout $]0\,;+\infty[$, car $x^2$ l'emporte sur $\ln(x)$`], bonne: 0,
      pourquoi: [r`$f''(x) = 2 - \dfrac{1}{x^2}$ : négative tant que $x^2 < \frac12$, positive ensuite.`, r`Erreur de signe sur $(\ln x)''$ : $(\ln x)' = \dfrac1x$ et $\left(\dfrac1x\right)' = -\dfrac{1}{x^2}$. Donc $f''(x) = 2 - \dfrac{1}{x^2}$, négative près de 0.`, r`Près de 0, c'est $-\dfrac{1}{x^2}$ qui l'emporte dans $f''$ : par exemple $f''(0{,}5) = 2 - 4 = -2 < 0$.`],
      correction: [[r`Dérivées.`, r`f'(x) = \dfrac{1}{x} + 2x \qquad f''(x) = -\dfrac{1}{x^{2}} + 2`], [r`Signe de $f''$ pour $x > 0$.`, r`f''(x) \ge 0 \iff x^{2} \ge \tfrac12 \iff x \ge \tfrac{1}{\sqrt2} \approx 0{,}71`]] },
    { id: 'cc3', notion: 'concavite', enonce: r`La fonction $f(x) = x^3 - 3x^2 + 2$ est concave sur quel intervalle, et en quel point change-t-elle de concavité ?`, choix: [r`concave sur $]-\infty\,;1]$ ; changement au point $(1\,;0)$`, r`concave sur $[1\,;+\infty[$ ; changement au point $(1\,;0)$`, r`concave sur $[0\,;2]$ ; changements en $x = 0$ et en $x = 2$`], bonne: 0,
      pourquoi: [r`$f''(x) = 6x - 6 \le 0$ pour $x \le 1$, puis positive : la courbure change en $x = 1$, où $f(1) = 0$.`, r`Le sens est inversé : $f''(x) = 6x - 6$ est <b>négative</b> pour $x < 1$. Concave correspond à $f'' \le 0$.`, r`0 et 2 annulent $f'(x) = 3x(x - 2)$ : ce sont les points critiques. La concavité se lit sur $f''$, pas sur $f'$.`],
      correction: [[r`On dérive deux fois.`, r`f'(x) = 3x^{2} - 6x \qquad f''(x) = 6x - 6`], [r`Signe de $f''$.`, r`f''(x) \le 0 \iff x \le 1`], [r`Le point où la concavité change.`, r`f(1) = 1 - 3 + 2 = 0`]] },
    { id: 'cc4', notion: 'concavite', enonce: r`Sur $\mathbb{R}$, la fonction $f(x) = 7x^4 + 8x^2$ est :`, choix: ['strictement convexe', 'strictement concave', 'ni convexe ni concave'], bonne: 0,
      pourquoi: [r`$f''(x) = 84x^2 + 16 \ge 16 > 0$ pour tout $x$.`, r`$f''(x) = 84x^2 + 16$ est positive, pas négative : c'est une coupe.`, r`$f''(x) = 84x^2 + 16$ ne change jamais de signe : un carré plus 16 est toujours positif.`],
      correction: [[r`On dérive deux fois.`, r`f'(x) = 28x^{3} + 16x \qquad f''(x) = 84x^{2} + 16`], [r`Un carré est positif ou nul.`, r`f''(x) \ge 16 > 0 \;\Longrightarrow\; \text{strictement convexe}`]] },
    { id: 'cc5', notion: 'concavite', enonce: r`Sur $\mathbb{R}$, la fonction $g(x) = 7x^4 - 8x^2$ est :`, choix: ['ni convexe ni concave', 'convexe', 'concave'], bonne: 0,
      pourquoi: [r`$g''(x) = 84x^2 - 16$ change de signe : $g''(0) = -16$ et $g''(1) = 68$.`, r`Il faudrait $g'' \ge 0$ partout. Or $g''(0) = -16 < 0$.`, r`Il faudrait $g'' \le 0$ partout. Or $g''(1) = 68 > 0$.`],
      correction: [[r`On dérive deux fois.`, r`g'(x) = 28x^{3} - 16x \qquad g''(x) = 84x^{2} - 16`], [r`On teste deux valeurs.`, r`g''(0) = -16 < 0 \qquad g''(1) = 68 > 0`], [r`Le signe de $g''$ change.`, r`g \text{ ni convexe ni concave sur } \mathbb{R}`]] },
    { id: 'cc6', notion: 'concavite', enonce: r`Sur $]0\,;+\infty[$, la fonction $h(x) = 2\ln(x) - 4x^3$ est :`, choix: ['strictement concave', 'strictement convexe', 'ni concave ni convexe'], bonne: 0,
      pourquoi: [r`$h''(x) = -\dfrac{2}{x^2} - 24x$ : deux termes négatifs pour $x > 0$.`, r`$h''(x) = -\dfrac{2}{x^2} - 24x$ est négative pour $x > 0$, pas positive.`, r`Sur $]0\,;+\infty[$, $-\dfrac{2}{x^2}$ et $-24x$ sont tous les deux négatifs : le signe de $h''$ ne change pas.`],
      correction: [[r`Dérivée première.`, r`h'(x) = \dfrac{2}{x} - 12x^{2}`], [r`Dérivée seconde.`, r`h''(x) = -\dfrac{2}{x^{2}} - 24x`], [r`Pour $x > 0$, les deux termes sont négatifs.`, r`h''(x) < 0 \;\Longrightarrow\; \text{strictement concave}`]] },
    { id: 'cc7', notion: 'concavite', enonce: r`Une fonction d'utilité $U$ est concave sur $[0\,;+\infty[$, avec $U(4) = 2$ et $U(16) = 4$. Que peut-on affirmer sur $U(10)$ ?`, choix: [r`$U(10) \ge 3$`, r`$U(10) \le 3$`, r`$U(10) = 3$`], bonne: 0,
      pourquoi: [r`10 est le milieu de 4 et 16. Pour une fonction concave, la corde est sous le graphe : $U(10) \ge \frac12 U(4) + \frac12 U(16) = 3$.`, r`C'est l'inégalité d'une fonction <b>convexe</b> (corde au-dessus du graphe). Exemple : $U(x) = \sqrt{x}$ est concave et $\sqrt{10} \approx 3{,}16 > 3$.`, r`L'égalité vaudrait pour une droite. On sait seulement que la courbe est au-dessus de sa corde : $\sqrt{x}$ donne $3{,}16$, d'autres fonctions concaves donneraient d'autres valeurs.`],
      correction: [[r`On écrit 10 comme moyenne de 4 et 16.`, r`10 = \tfrac12 \times 4 + \tfrac12 \times 16`], [r`Définition de la concavité avec $\alpha = \frac12$.`, r`U(10) \ge \tfrac12\,U(4) + \tfrac12\,U(16) = 1 + 2 = 3`]] },
    { id: 'cc8', notion: 'concavite', enonce: r`$f$ est convexe et $g$ est concave sur un intervalle ouvert $I$, toutes deux deux fois dérivables. Alors $f - g$ est, sur $I$ :`, choix: ['convexe', 'concave', 'ni convexe ni concave en général : il faut connaître $f$ et $g$'], bonne: 0,
      pourquoi: [r`$(f - g)'' = f'' - g''$ avec $f'' \ge 0$ et $g'' \le 0$ : la différence est $\ge 0$. (Autrement dit, $-g$ est convexe.)`, r`Retirer une fonction concave revient à <b>ajouter</b> une fonction convexe : $-g$ est convexe. On obtient une somme de deux fonctions convexes.`, r`Ce serait vrai pour $f + g$ (un terme $\ge 0$ plus un terme $\le 0$). Pour $f - g$, les deux termes $f''$ et $-g''$ sont positifs ou nuls : le signe est connu.`],
      correction: [[r`Dérivée seconde de la différence.`, r`(f - g)'' = f'' - g''`], [r`Signes connus.`, r`f'' \ge 0, \quad -g'' \ge 0 \;\Longrightarrow\; (f - g)'' \ge 0`]] },
    { id: 'cc9', notion: 'concavite', enonce: r`L'utilité $U$ d'un consommateur est croissante et strictement concave. Passer de 10 à 11 unités d'un bien lui apporte 0,5 d'utilité en plus. Passer de 20 à 21 unités lui apporte :`, choix: [r`un supplément positif, mais inférieur à 0,5`, r`un supplément supérieur à 0,5`, r`un supplément négatif : l'utilité baisse`], bonne: 0,
      pourquoi: [r`$U$ croissante : le supplément est positif. $U$ strictement concave : $U'$ décroît, chaque unité en plus apporte moins que la précédente (utilité marginale décroissante).`, r`C'est le cas d'une fonction <b>convexe</b>, où $U'$ augmente. Ici $U$ est concave : l'utilité marginale diminue.`, r`Concave ne veut pas dire décroissante : $U$ est croissante, donc l'utilité augmente toujours, simplement de moins en moins vite.`] },
    { id: 'cc10', notion: 'concavite', enonce: r`Pour $U(x) = \sqrt{x}$ avec $x > 0$, la dérivée seconde est :`, choix: [r`$U''(x) = -\dfrac{1}{4x\sqrt{x}}$`, r`$U''(x) = \dfrac{1}{2\sqrt{x}}$`, r`$U''(x) = \dfrac{1}{4x\sqrt{x}}$`], bonne: 0,
      pourquoi: [r`$U'(x) = \tfrac12 x^{-1/2}$, puis $U''(x) = -\tfrac14 x^{-3/2} = -\dfrac{1}{4x\sqrt{x}}$.`, r`C'est la dérivée <b>première</b> $U'(x)$. Il faut dériver une fois de plus.`, r`Il manque le signe moins : en dérivant $x^{-1/2}$, l'exposant $-\tfrac12$ descend devant.`] },
    { id: 'cc11', notion: 'concavite', enonce: r`Une fonction $f$ a pour dérivée seconde $f''(x) = (x - 1)^2(x - 3)$. En quel(s) point(s) sa concavité change-t-elle ?`, choix: [r`seulement en $x = 3$`, r`en $x = 1$ et en $x = 3$, là où $f''$ s'annule`, r`seulement en $x = 1$`], bonne: 0,
      pourquoi: [r`$(x - 1)^2 \ge 0$ : $f''$ a le signe de $x - 3$. Elle ne change de signe qu'en 3 ; en 1 elle s'annule sans changer de signe ($f$ reste concave autour).`, r`S'annuler ne suffit pas : il faut que $f''$ <b>change de signe</b>. En $x = 1$, le carré $(x-1)^2$ s'annule mais reste positif de part et d'autre.`, r`C'est l'inverse : le facteur au carré ne change jamais de signe. Le changement vient du facteur $x - 3$.`],
      correction: [[r`Signe de chaque facteur.`, r`(x-1)^{2} \ge 0 \qquad x - 3 < 0 \text{ si } x < 3`], [r`Donc $f''$ a le signe de $x - 3$.`, r`f'' \le 0 \text{ sur } ]-\infty\,;3] \qquad f'' \ge 0 \text{ sur } [3\,;+\infty[`]] },
    { id: 'cc12', notion: 'concavite', enonce: r`Dire que $f''(x) \le 0$ sur $I$ revient à dire que, sur $I$ :`, choix: [r`$f'$ est décroissante`, r`$f$ est décroissante`, r`$f'$ est négative`], bonne: 0,
      pourquoi: [r`$f''$ est la dérivée de $f'$ : si elle est négative, $f'$ diminue. La pente baisse, la courbe est concave.`, r`$f$ décroissante, c'est $f' \le 0$. Ici on parle de $f''$, la dérivée de $f'$.`, r`$f'' \le 0$ dit que $f'$ <b>diminue</b>, pas qu'elle est négative. $\ln$ est concave et pourtant $f'(x) = \dfrac1x > 0$.`] },
    { id: 'ccg1', notion: 'concavite', gen: () => {
      const a = entier(2, 9), vex = tirer([true, false]), L = r`\ln ${2 * a}`, L1 = r`\ln ${a}`;
      const haut = (l) => r`$[${l}\,;+\infty[$`, bas = (l) => r`$]-\infty\,;${l}]$`;
      return { enonce: r`La fonction $f(x) = e^{x} - ${a}x^{2}$ est ${vex ? 'convexe' : 'concave'} sur :`,
        choix: vex ? [haut(L), haut(L1), bas(L)] : [bas(L), bas(L1), haut(L)], bonne: 0,
        pourquoi: [r`$f''(x) = e^{x} - ${2 * a}$, ${vex ? 'positive' : 'négative'} quand $x ${vex ? r`\ge` : r`\le`} \ln ${2 * a} \approx ${fr(Math.log(2 * a))}$.`,
          r`Tu as oublié le 2 en dérivant $${a}x^2$ : $f'(x) = e^{x} - ${2 * a}x$, puis $f''(x) = e^{x} - ${2 * a}$. La frontière est $\ln ${2 * a}$, pas $\ln ${a}$.`,
          r`C'est l'intervalle où $f$ est ${vex ? 'concave' : 'convexe'} : $e^{x}$ est croissante, donc $f''(x) = e^{x} - ${2 * a}$ est négative avant $\ln ${2 * a}$ et positive après.`],
        correction: [[r`On dérive deux fois.`, r`f'(x) = e^{x} - ${2 * a}x \qquad f''(x) = e^{x} - ${2 * a}`], [r`Signe de $f''$ : $\ln$ est croissante.`, r`f''(x) \ge 0 \iff e^{x} \ge ${2 * a} \iff x \ge \ln ${2 * a} \approx ${fr(Math.log(2 * a))}`], [r`Conclusion.`, vex ? r`f \text{ convexe sur } [\ln ${2 * a}\,;+\infty[` : r`f \text{ concave sur } ]-\infty\,;\ln ${2 * a}]`]] };
    } },
    { id: 'ccg2', notion: 'concavite', gen: () => {
      const a = entier(1, 5), b = entier(0, 9);
      return { enonce: r`La fonction $f(x) = ${poly([[1, 3], [-3 * a, 2], [b, 1]])}$ est convexe sur :`,
        // Le 3e intervalle commence avant a : sur [2a ; +∞[, f serait convexe aussi (deux réponses justes).
        choix: [r`$[${a}\,;+\infty[$`, r`$]-\infty\,;${a}]$`, r`$[-${a}\,;+\infty[$`], bonne: 0,
        pourquoi: [r`$f''(x) = 6x - ${6 * a} \ge 0$ dès que $x \ge ${a}$.`,
          r`Sur cet intervalle $f''(x) = 6x - ${6 * a}$ est négative : $f$ y est concave.`,
          r`Erreur de signe : $6x - ${6 * a} \ge 0$ donne $x \ge ${a}$, pas $x \ge -${a}$. Entre $-${a}$ et $${a}$, $f''(x)$ est négative : $f$ y est concave.`],
        correction: [[r`Dérivée première.`, r`f'(x) = ${poly([[3, 2], [-6 * a, 1], [b, 0]])}`], [r`Dérivée seconde.`, r`f''(x) = 6x - ${6 * a}`], [r`Convexe là où $f'' \ge 0$.`, r`6x - ${6 * a} \ge 0 \iff x \ge ${a}`], [r`$f$ est concave avant ${a}, convexe après : $x = ${a}$ est un point d'inflexion.`, r`f \text{ convexe sur } [${a}\,;+\infty[`]] };
    } },
    { id: 'ccg3', notion: 'concavite', gen: () => {
      const a = entier(1, 5), b = entier(1, 5), cave = tirer([true, false]);
      const L = r`${a === 1 ? '' : a}\ln(x)`, X = r`${b === 1 ? '' : b}x^{2}`;
      return { enonce: r`Sur $]0\,;+\infty[$, la fonction $f(x) = ${cave ? `${L} - ${X}` : `${X} - ${L}`}$ est :`, choix: ['strictement concave', 'strictement convexe', 'ni concave ni convexe'], bonne: cave ? 0 : 1,
        pourquoi: [cave ? r`$f''(x) = -\dfrac{${a}}{x^2} - ${2 * b}$ : deux termes négatifs.` : r`$f''(x) = ${2 * b} + \dfrac{${a}}{x^2}$ est positive, pas négative. Attention au signe devant le logarithme.`,
          cave ? r`$f''(x) = -\dfrac{${a}}{x^2} - ${2 * b}$ est négative, pas positive.` : r`$f''(x) = ${2 * b} + \dfrac{${a}}{x^2}$ : deux termes positifs.`,
          r`Pour $x > 0$, les deux termes de $f''$ ont le même signe : $f''$ ne change jamais de signe.`],
        correction: cave
          ? [[r`Dérivée première.`, r`f'(x) = \dfrac{${a}}{x} - ${2 * b}x`], [r`Dérivée seconde.`, r`f''(x) = -\dfrac{${a}}{x^{2}} - ${2 * b}`], [r`Deux termes négatifs.`, r`f''(x) < 0 \;\Longrightarrow\; \text{strictement concave}`]]
          : [[r`Dérivée première.`, r`f'(x) = ${2 * b}x - \dfrac{${a}}{x}`], [r`Dérivée seconde.`, r`f''(x) = ${2 * b} + \dfrac{${a}}{x^{2}}`], [r`Deux termes positifs.`, r`f''(x) > 0 \;\Longrightarrow\; \text{strictement convexe}`]] };
    } },

    // Extrema locaux et globaux
    { id: 'ex1', notion: 'extrema', enonce: r`Sur $I = [0\,;5]$, on sait que $f(x) \le 7$ pour tout $x \in I$. Peut-on dire que 7 est le maximum global de $f$ sur $I$ ?`, choix: [r`Seulement s'il existe un $x_0 \in I$ tel que $f(x_0) = 7$`, r`Oui, c'est exactement la définition du maximum global`, r`Oui, dès que $f$ est continue sur $[0\,;5]$`], bonne: 0,
      pourquoi: [r`La définition demande $f(x) \le f(x_0)$ pour tout $x$, avec $x_0 \in I$ : le maximum doit être <b>atteint</b>. Un majorant comme 7 ne suffit pas.`, r`Il manque la moitié de la définition : la valeur doit être prise par $f$ en un point $x_0$ de $I$. $f(x) = x$ vérifie $f(x) \le 7$ sur $[0\,;5]$, mais son maximum est 5.`, r`Weierstrass garantit qu'il <b>existe</b> un maximum, pas qu'il vaut 7. Avec $f(x) = x$, le maximum est 5, même si $f \le 7$.`] },
    { id: 'ex2', notion: 'extrema', enonce: r`Parmi ces trois affirmations, laquelle est vraie ?`, choix: [r`Un extremum global est aussi un extremum local.`, r`Une fonction définie sur un intervalle est forcément soit concave, soit convexe.`, r`Si $f'(x_0) = 0$, alors $f$ admet un extremum local en $x_0$.`], bonne: 0,
      pourquoi: [r`Le plus haut de tout l'intervalle est en particulier le plus haut de son voisinage.`, r`Faux : $x^3$ est concave sur $\mathbb{R}_-$ et convexe sur $\mathbb{R}_+$, donc ni l'un ni l'autre sur $\mathbb{R}$.`, r`Faux : $f(x) = x^3$ vérifie $f'(0) = 0$ sans avoir d'extremum en 0.`] },
    { id: 'ex3', notion: 'extrema', enonce: r`$f(x) = x^3 - 3x$ sur $\mathbb{R}$. En $x = -1$ (où $f$ vaut 2), $f$ admet :`, choix: [r`un maximum local, qui n'est pas global`, r`un maximum global`, r`un minimum local`], bonne: 0,
      pourquoi: [r`Autour de $-1$, 2 est la plus grande valeur. Mais $f(x) \to +\infty$ en $+\infty$.`, r`$f$ dépasse 2 ailleurs : $f(3) = 27 - 9 = 18$. Le maximum n'est que local.`, r`Le minimum local est en $x = 1$ (valeur $-2$). En $-1$, la courbe est au sommet d'une bosse.`] },
    { id: 'ex4', notion: 'extrema', enonce: r`$f$ est définie sur $I = \,]0\,;4]$. Pour chercher ses extrema globaux, que dire des bornes 0 et 4 ?`, choix: [r`4 est un point candidat (extrémité de $I$) ; 0 n'en est pas un, car il n'appartient pas à $I$`, r`0 et 4 sont tous les deux des points candidats, comme extrémités de $I$`, r`4 est un point intérieur à $I$, puisqu'il appartient à $I$`], bonne: 0,
      pourquoi: [r`Les candidats de type 2 sont les extrémités qui <b>appartiennent</b> à $I$. 0 est exclu : il ne peut pas être le point où l'extremum est atteint.`, r`0 n'appartient pas à $I$ : $f(0)$ n'existe peut-être même pas. Seules les extrémités incluses sont des candidats.`, r`Appartenir à $I$ ne suffit pas pour être intérieur : il faut un petit intervalle autour du point qui reste dans $I$. À droite de 4, on sort de $I$ : c'est une extrémité.`] },
    { id: 'ex5', notion: 'extrema', enonce: r`$f(x) = x^4 - 2x^2$ sur $[-1{,}6\,;1{,}6]$, avec $f'(x) = 4x(x-1)(x+1)$. Ses extrema locaux en des points intérieurs sont :`, choix: [r`un minimum local $-1$ en $x = -1$ et en $x = 1$, un maximum local $0$ en $x = 0$`, r`un maximum local en $x = -1$ et en $x = 1$, un minimum local en $x = 0$`, r`seulement un maximum local en $x = 0$`], bonne: 0,
      pourquoi: [r`$f(\pm 1) = 1 - 2 = -1$ (deux creux) et $f(0) = 0$ (une bosse entre les deux).`, r`C'est l'inverse : $f(\pm 1) = -1$ est plus bas que $f(0) = 0$. Les creux sont en $\pm 1$.`, r`$f'$ s'annule aussi en $-1$ et en $1$, où $f$ vaut $-1$ : ce sont deux minima locaux.`] },
    { id: 'ex6', notion: 'extrema', enonce: r`$f(x) = x^4 - 2x^2$ sur $[-1{,}6\,;1{,}6]$. Son maximum global est :`, choix: [r`environ $1{,}43$, atteint en $x = -1{,}6$ et en $x = 1{,}6$`, r`$0$, atteint en $x = 0$`, r`il n'y en a pas`], bonne: 0,
      pourquoi: [r`$f(\pm 1{,}6) = 6{,}5536 - 5{,}12 \approx 1{,}43$, plus grand que $f(0) = 0$.`, r`0 est seulement un maximum local. Aux extrémités, $f(\pm 1{,}6) \approx 1{,}43 > 0$.`, r`$f$ est continue sur un intervalle fermé borné : un maximum global existe forcément (Weierstrass).`],
      correction: [[r`Valeur au point critique « bosse ».`, r`f(0) = 0`], [r`Valeur aux extrémités.`, r`f(\pm 1{,}6) = 1{,}6^{4} - 2 \times 1{,}6^{2} = 6{,}5536 - 5{,}12 = 1{,}4336`], [r`On garde la plus grande.`, r`\text{max. global} \approx 1{,}43 \text{ en } x = \pm 1{,}6`]] },
    { id: 'ex7', notion: 'extrema', enonce: r`$f(x) = x^4 - 2x^2$ a pour dérivée $f'(x) = 4x(x - 1)(x + 1)$. Sur quels intervalles $f$ est-elle décroissante ?`, choix: [r`$]-\infty\,;-1]$ et $[0\,;1]$`, r`$[-1\,;0]$ et $[1\,;+\infty[$`, r`$[-1\,;1]$`], bonne: 0,
      pourquoi: [r`Tableau de signes des trois facteurs : $f'$ est négative avant $-1$ et entre 0 et 1.`, r`Ce sont les intervalles où $f$ <b>croît</b>. Teste un point : en $x = -2$, $f'(-2) = 4 \times (-2) \times (-3) \times (-1) = -24 < 0$.`, r`Entre $-1$ et 1, il y a aussi le point critique 0 où $f'$ change de signe : $f'(-0{,}5) = 1{,}5 > 0$, donc $f$ croît sur $[-1\,;0]$.`],
      correction: [[r`Racines de $f'$ : $-1$, $0$, $1$. On teste un point dans chaque intervalle.`, r`f'(-2) = -24 \quad f'(-0{,}5) = 1{,}5 \quad f'(0{,}5) = -1{,}5 \quad f'(2) = 24`], [r`$f$ est décroissante là où $f' \le 0$.`, r`f \searrow \text{ sur } ]-\infty\,;-1] \text{ et sur } [0\,;1]`]] },
    { id: 'ex8', notion: 'extrema', enonce: r`$f(x) = 3x^2e^{-x}$ sur $\mathbb{R}$ : $f$ décroît jusqu'en 0, croît jusqu'en 2, puis décroît vers 0, et $f(x) \to +\infty$ quand $x \to -\infty$. En $x = 2$, $f$ admet :`, choix: [r`un maximum local, mais pas global`, r`un maximum global`, r`un minimum local`], bonne: 0,
      pourquoi: [r`$f(2) = 12e^{-2} \approx 1{,}62$ est un sommet, mais $f$ prend des valeurs bien plus grandes vers $-\infty$.`, r`$f(x) \to +\infty$ en $-\infty$ : par exemple $f(-2) = 12e^{2} \approx 88{,}7$, bien plus que $1{,}62$.`, r`En 2, $f$ passe de croissante à décroissante : c'est un sommet, donc un maximum.`] },
    { id: 'ex9', notion: 'extrema', enonce: r`Même fonction $f(x) = 3x^2e^{-x}$, mais sur l'intervalle $[0\,;+\infty[$. En $x = 2$, $f$ admet :`, choix: [r`un maximum global`, r`un maximum local, mais pas global`, r`aucun extremum`], bonne: 0,
      pourquoi: [r`Sur $[0\,;+\infty[$, $f$ monte de 0 à $12e^{-2}$ puis redescend : c'est la plus grande valeur.`, r`Ce qui empêchait le maximum d'être global, c'était la partie $x < 0$. Sur $[0\,;+\infty[$ elle a disparu.`, r`$f'$ passe de $+$ à $-$ en 2 : il y a bien un maximum.`] },
    { id: 'ex10', notion: 'extrema', enonce: r`$f(x) = 3x^2e^{-x}$ sur $\mathbb{R}$. En $x = 0$, $f$ admet :`, choix: [r`un minimum global, car $f(x) \ge 0 = f(0)$ pour tout $x$`, r`un minimum local, mais pas global`, r`un maximum local`], bonne: 0,
      pourquoi: [r`$3x^2 \ge 0$ et $e^{-x} > 0$ : $f$ n'est jamais négative, et elle vaut 0 en 0.`, r`$f(x) \to 0$ en $+\infty$ mais sans jamais passer sous 0 : aucune valeur n'est plus petite que $f(0) = 0$.`, r`En 0, $f$ passe de décroissante à croissante : c'est un creux, donc un minimum.`] },
    { id: 'exg1', notion: 'extrema', gen: () => {
      let v0, v1, v2, v3; const x1 = entier(2, 4), x2 = entier(6, 8), max = tirer([true, false]);
      do { v2 = entier(-9, 2); v1 = v2 + entier(3, 9); v0 = v1 - entier(2, 12); v3 = v2 + entier(2, 12); } while (v0 === v2 || v3 === v1);
      const tab = r`$$\begin{array}{c|ccccccc} x & 0 & & ${x1} & & ${x2} & & 10 \\ \hline f(x) & ${fr(v0)} & \nearrow & ${fr(v1)} & \searrow & ${fr(v2)} & \nearrow & ${fr(v3)} \end{array}$$`;
      const W = r`$f$ est continue sur un intervalle fermé borné : cet extremum existe forcément (Weierstrass).`;
      if (max) return { enonce: r`Une fonction $f$ continue sur $[0\,;10]$ a le tableau de variations suivant. ${tab} Son maximum global sur $[0\,;10]$ est :`,
        choix: [r`$${fr(v1)}$, atteint en $x = ${x1}$`, r`$${fr(v3)}$, atteint en $x = 10$`, "il n'y en a pas"], bonne: v1 > v3 ? 0 : 1,
        pourquoi: v1 > v3
          ? [r`Deux sommets possibles : $f(${x1}) = ${fr(v1)}$ et $f(10) = ${fr(v3)}$. Le plus grand est $${fr(v1)}$.`, r`$f(10) = ${fr(v3)}$ est plus petit que $f(${x1}) = ${fr(v1)}$.`, W]
          : [r`$${fr(v1)}$ est seulement un maximum local : à l'extrémité, $f(10) = ${fr(v3)}$ est plus grand. Il faut aussi regarder les extrémités.`, r`Deux sommets possibles : $f(${x1}) = ${fr(v1)}$ et $f(10) = ${fr(v3)}$. Le plus grand est $${fr(v3)}$.`, W] };
      return { enonce: r`Une fonction $f$ continue sur $[0\,;10]$ a le tableau de variations suivant. ${tab} Son minimum global sur $[0\,;10]$ est :`,
        choix: [r`$${fr(v2)}$, atteint en $x = ${x2}$`, r`$${fr(v0)}$, atteint en $x = 0$`, "il n'y en a pas"], bonne: v2 < v0 ? 0 : 1,
        pourquoi: v2 < v0
          ? [r`Deux creux possibles : $f(0) = ${fr(v0)}$ et $f(${x2}) = ${fr(v2)}$. Le plus petit est $${fr(v2)}$.`, r`$f(0) = ${fr(v0)}$ est plus grand que $f(${x2}) = ${fr(v2)}$.`, W]
          : [r`$${fr(v2)}$ est seulement un minimum local : à l'extrémité, $f(0) = ${fr(v0)}$ est plus petit. Il faut aussi regarder les extrémités.`, r`Deux creux possibles : $f(0) = ${fr(v0)}$ et $f(${x2}) = ${fr(v2)}$. Le plus petit est $${fr(v0)}$.`, W] };
    } },
    { id: 'exg2', notion: 'extrema', gen: () => {
      let h, C; const k = tirer([1, 2, 3]), haut = tirer([true, false]), A = haut ? -k : k;
      do { h = entier(-5, 6); C = entier(-9, 9); } while (h === 0);
      const f = x => A * x * x - 2 * A * h * x + C, M = haut ? 'maximum' : 'minimum', N = haut ? 'minimum' : 'maximum';
      const tex = poly([[A, 2], [-2 * A * h, 1], [C, 0]]);
      return { enonce: r`Sur $\mathbb{R}$, la fonction $f(x) = ${tex}$ admet :`,
        choix: [r`un ${M} global égal à $${fr(f(h))}$, atteint en $x = ${h}$`, r`un ${M} global égal à $${fr(f(-h))}$, atteint en $x = ${-h}$`, r`un ${N} global égal à $${fr(f(h))}$, atteint en $x = ${h}$`], bonne: 0,
        pourquoi: [r`$f'(x) = ${poly([[2 * A, 1], [-2 * A * h, 0]])}$ s'annule en $x = ${h}$, et $f''(x) = ${2 * A} ${haut ? '< 0' : '> 0'}$ : $f$ est ${haut ? 'concave' : 'convexe'}, ce point critique donne le ${M} global, $f(${h}) = ${fr(f(h))}$.`,
          r`Erreur de signe sur le sommet : $f'(x) = 0$ donne $x = ${h}$, pas $${-h}$ (le sommet est en $-\dfrac{b}{2a}$).`,
          r`Le coefficient de $x^2$ est ${haut ? 'négatif' : 'positif'} : $f'' = ${2 * A}$, la parabole est ${haut ? 'un chapeau, c\'est un maximum' : 'une coupe, c\'est un minimum'}.`],
        correction: [[r`Point critique.`, r`f'(x) = ${poly([[2 * A, 1], [-2 * A * h, 0]])} = 0 \iff x = ${h}`], [r`Concavité.`, r`f''(x) = ${2 * A} ${haut ? r`< 0 \;\Rightarrow\; \text{concave}` : r`> 0 \;\Rightarrow\; \text{convexe}`}`], [r`Valeur.`, r`f(${h}) = ${fr(f(h))}`]] };
    } },

    // Condition du premier ordre
    { id: 'pr1', notion: 'ordre1', source: 'prof', num: 502, enonce: r`Si $f$ est concave et dérivable sur $I$, et si $f'(x_0) = 0$ en un point $x_0$ intérieur à $I$, alors :`, choix: [r`$x_0$ est un maximum global`, r`$x_0$ est un minimum global`, r`$x_0$ est un point d'inflexion`], bonne: 0,
      pourquoi: [r`Proposition 5.6 : un chapeau n'a qu'un sommet, et la tangente y est horizontale.`, r`Le minimum global, c'est pour une fonction <b>convexe</b> (une coupe). Concave = chapeau = maximum.`, r`Un point d'inflexion est un changement de concavité. Or $f$ est concave sur tout $I$ : elle ne change pas de courbure.`] },
    { id: 'pr2', notion: 'ordre1', enonce: r`$f$ est dérivable sur $]0\,;10[$ et $f'(3) = 2$. Que peut-on affirmer en $x = 3$ ?`, choix: [r`$f$ n'admet pas d'extremum local en 3`, r`$f$ admet un minimum local en 3, car $f'(3) > 0$`, r`On ne peut rien dire sans connaître $f''(3)$`], bonne: 0,
      pourquoi: [r`3 est un point intérieur. S'il y avait un extremum local, on aurait $f'(3) = 0$ (condition nécessaire). Or $f'(3) = 2 \neq 0$.`, r`$f'(3) > 0$ dit que $f$ <b>monte</b> en 3 : un peu à gauche, $f$ est plus petite ; un peu à droite, plus grande. Ce n'est ni un minimum ni un maximum.`, r`Le test de $f''$ ne sert qu'aux points critiques. Ici $f'(3) \neq 0$ : la condition nécessaire suffit à exclure un extremum.`] },
    { id: 'pr3', notion: 'ordre1', enonce: r`$f(x) = x^3 - 3x^2 + 3x$ vérifie $f'(1) = 0$. En $x = 1$, $f$ admet :`, choix: [r`aucun extremum`, r`un minimum local, égal à 1`, r`un maximum local, égal à 1`], bonne: 0,
      pourquoi: [r`$f'(x) = 3(x - 1)^2 \ge 0$ : $f$ est croissante sur $\mathbb{R}$, elle ne fait que marquer un palier en 1 (comme $x^3$ en 0).`, r`Un point critique n'est qu'un candidat. Ici $f'$ ne change pas de signe : $f(0{,}9) = 0{,}999 < 1 < f(1{,}1) = 1{,}001$, pas de creux.`, r`Pour un maximum, $f'$ devrait passer du $+$ au $-$. Or $f'(x) = 3(x-1)^2$ reste positive des deux côtés.`],
      correction: [[r`On dérive et on factorise.`, r`f'(x) = 3x^{2} - 6x + 3 = 3(x - 1)^{2}`], [r`Le signe ne change pas en 1.`, r`f'(x) \ge 0 \text{ pour tout } x \;\Longrightarrow\; f \text{ croissante}`], [r`Donc pas d'extremum en 1, malgré $f'(1) = 0$.`, r`f(1) = 1`]] },
    { id: 'pr4', notion: 'ordre1', enonce: r`$f(x) = x$ sur $[0\,;1]$ est maximale en $x = 1$, et pourtant $f'(1) = 1 \neq 0$. Pourquoi cela ne contredit-il pas la condition du 1er ordre ?`, choix: [r`parce que $x = 1$ est une extrémité, pas un point intérieur`, r`parce que $f$ n'est pas dérivable en 1`, r`parce que $f$ n'a pas de maximum sur $[0\,;1]$`], bonne: 0,
      pourquoi: [r`La condition $f'(x_0) = 0$ ne s'applique qu'aux points intérieurs.`, r`$f(x) = x$ est dérivable partout, de dérivée 1. Le point clé : 1 est une extrémité.`, r`Elle en a un : $f(1) = 1$ est la plus grande valeur sur $[0\,;1]$.`] },
    { id: 'pr5', notion: 'ordre1', enonce: r`Sur $]0\,;+\infty[$, la fonction concave $f(x) = \ln(x) - \dfrac{x}{2}$ admet :`, choix: [r`un maximum global égal à $\ln 2 - 1 \approx -0{,}31$, atteint en $x = 2$`, r`un maximum global égal à $\ln(0{,}5) - 0{,}25 \approx -0{,}94$, atteint en $x = 0{,}5$`, r`un minimum global égal à $\ln 2 - 1 \approx -0{,}31$, atteint en $x = 2$`], bonne: 0,
      pourquoi: [r`$f'(x) = \dfrac{1}{x} - \dfrac{1}{2} = 0 \iff x = 2$ ; $f$ concave, donc ce point critique donne le maximum global.`, r`$\dfrac1x = \dfrac12$ donne $x = 2$, pas $x = \dfrac12$ : tu as inversé l'équation.`, r`$f''(x) = -\dfrac{1}{x^2} < 0$ : $f$ est concave, son point critique est un <b>maximum</b> global (Prop. du cours), pas un minimum.`],
      correction: [[r`Condition du premier ordre.`, r`f'(x) = \dfrac{1}{x} - \dfrac{1}{2} = 0 \iff x = 2`], [r`Concavité.`, r`f''(x) = -\dfrac{1}{x^{2}} < 0`], [r`Valeur du maximum global.`, r`f(2) = \ln 2 - 1 \approx -0{,}31`]] },
    { id: 'pr6', notion: 'ordre1', enonce: r`Pour $U(x) = \ln(x) - e^{x - 1}$ ($x > 0$), que vaut $U'(2)$, et qu'en déduit-on ?`, choix: [r`$U'(2) = \dfrac12 - e \approx -2{,}22$ : $U$ décroît en $x = 2$`, r`$U'(2) = \ln 2 - e \approx -2{,}03$ : $U$ décroît en $x = 2$`, r`$U'(2) = \dfrac12 - e^{2} \approx -6{,}89$ : $U$ décroît en $x = 2$`], bonne: 0,
      pourquoi: [r`$U'(x) = \dfrac{1}{x} - e^{x-1}$, donc $U'(2) = 0{,}5 - e^{1}$, négatif : $U$ décroît.`, r`$\ln 2 - e$, c'est $U(2)$, la valeur de la fonction. La dérivée de $\ln(x)$ est $\dfrac1x$, qui vaut $\dfrac12$ en 2.`, r`L'exposant est $x - 1$ : en $x = 2$, $e^{2-1} = e$, pas $e^2$.`],
      correction: [[r`On dérive terme à terme.`, r`U'(x) = \dfrac{1}{x} - e^{x-1}`], [r`En $x = 2$ (calculatrice).`, r`U'(2) = 0{,}5 - e \approx -2{,}22 < 0`]] },
    { id: 'pr7', notion: 'ordre1', enonce: r`$U(x) = \ln(x) - e^{x-1}$ est strictement concave sur $]0\,;+\infty[$ et $U'(1) = 0$. On en déduit que :`, choix: [r`$U$ admet un unique maximum global en $x = 1$, de valeur $-1$`, r`$U$ admet un minimum global en $x = 1$, de valeur $-1$`, r`on ne peut rien dire sans comparer avec d'autres points`], bonne: 0,
      pourquoi: [r`Proposition 5.6, et $U(1) = \ln(1) - e^{0} = 0 - 1 = -1$.`, r`Concave veut dire chapeau : le point critique est un sommet, donc un maximum.`, r`C'est tout l'intérêt de la concavité : un seul point critique suffit, aucune comparaison n'est nécessaire.`] },
    { id: 'pr8', notion: 'ordre1', enonce: r`Quels sont les points critiques de $f(x) = x^3 + 3x^2 - 9x + 2$, et leur nature ?`, choix: [r`$x = -3$ (maximum local, 29) et $x = 1$ (minimum local, $-3$)`, r`$x = -3$ (minimum local, 29) et $x = 1$ (maximum local, $-3$)`, r`$x = -2$ (maximum local) et $x = 0$ (minimum local)`], bonne: 0,
      pourquoi: [r`$f'(x) = 3(x + 3)(x - 1)$ : $+$, puis $-$, puis $+$. Sommet en $-3$, creux en 1.`, r`Les points sont bons, mais pas leur nature : $f'$ passe du $+$ au $-$ en $-3$ ($f$ monte puis descend), c'est un maximum. Un « minimum » de 29 plus haut qu'un « maximum » de $-3$ aurait dû t'alerter.`, r`Tu as oublié le terme $-9$ de la dérivée : $3x^2 + 6x = 3x(x + 2)$ s'annule en 0 et $-2$. Or $f'(x) = 3x^2 + 6x - 9$.`],
      correction: [[r`On dérive et on factorise.`, r`f'(x) = 3x^{2} + 6x - 9 = 3(x + 3)(x - 1)`], [r`Signe de $f'$ : positif à l'extérieur des racines.`, r`+ \text{ sur } ]-\infty\,;-3[, \quad - \text{ sur } ]-3\,;1[, \quad + \text{ sur } ]1\,;+\infty[`], [r`Valeurs.`, r`f(-3) = 29 \qquad f(1) = -3`]] },
    { id: 'pr9', notion: 'ordre1', enonce: r`Sur $[4\,;8]$, la fonction $g(x) = \dfrac{1}{2}x^2 - 3x + 5$ admet :`, choix: [r`un minimum global 1 en $x = 4$ et un maximum global 13 en $x = 8$`, r`un minimum global $\dfrac12$ en $x = 3$ et un maximum global 13 en $x = 8$`, r`un minimum global 1 en $x = 4$, mais pas de maximum global, car $g$ est convexe`], bonne: 0,
      pourquoi: [r`$g'(x) = x - 3$ ne s'annule qu'en 3, hors de $[4\,;8]$ : sur l'intervalle, $g' > 0$ et $g$ croît. Les extrema sont aux bornes : $g(4) = 1$, $g(8) = 13$.`, r`$x = 3$ est le minimum sur $\mathbb{R}$, mais il n'appartient pas à $[4\,;8]$ : ce n'est pas un candidat.`, r`$g$ est continue sur un intervalle fermé borné : Weierstrass garantit un maximum. La convexité empêche seulement un maximum en un point intérieur.`],
      correction: [[r`Point critique.`, r`g'(x) = x - 3 = 0 \iff x = 3 \notin [4\,;8]`], [r`Candidats : les extrémités.`, r`g(4) = 8 - 12 + 5 = 1 \qquad g(8) = 32 - 24 + 5 = 13`]] },
    { id: 'pr10', notion: 'ordre1', enonce: r`On restreint $h(x) = -5x^2 + 90x - 72$ à l'intervalle $[0\,;5]$. Son maximum global sur cet intervalle est :`, choix: [r`$253$, atteint en $x = 5$`, r`$333$, atteint en $x = 9$`, r`il n'y en a pas : le sommet de la parabole est hors de l'intervalle`], bonne: 0,
      pourquoi: [r`$h'(x) = -10x + 90 > 0$ sur $[0\,;5]$ : $h$ croît, son maximum est à la borne droite, $h(5) = -125 + 450 - 72 = 253$.`, r`$x = 9$ est bien le maximum sur $\mathbb{R}$, mais il n'appartient pas à $[0\,;5]$.`, r`$h$ est continue sur $[0\,;5]$, fermé et borné : Weierstrass garantit un maximum. Il est simplement atteint à une extrémité.`],
      correction: [[r`Point critique.`, r`h'(x) = -10x + 90 = 0 \iff x = 9 \notin [0\,;5]`], [r`Sur $[0\,;5]$, $h' > 0$ : on compare les bornes.`, r`h(0) = -72 \qquad h(5) = 253`]] },
    { id: 'pr11', notion: 'ordre1', enonce: r`Si $f$ est convexe et dérivable sur $I$ et si $f'(x_0) = 0$ en un point intérieur $x_0$, alors $f$ admet en $x_0$ :`, choix: ['un minimum global', 'un maximum global', 'un minimum local, mais pas forcément global'], bonne: 0,
      pourquoi: [r`Proposition 5.6 : une coupe n'a qu'un fond.`, r`Le maximum global, c'est pour une fonction concave. Convexe = coupe = minimum.`, r`Avec la convexité sur tout $I$, on a mieux que local : le minimum est global.`] },
    { id: 'pr12', notion: 'ordre1', enonce: r`$f(x) = x^4 - 4x^3$ a pour dérivée $f'(x) = 4x^2(x - 3)$. Parmi ses points critiques, lesquels sont des extrema locaux ?`, choix: [r`seulement $x = 3$ (minimum, $-27$)`, r`$x = 0$ (maximum local) et $x = 3$ (minimum local)`, r`$x = 0$ et $x = 3$, tous deux des minima locaux`], bonne: 0,
      pourquoi: [r`$4x^2 \ge 0$ : $f'$ a le signe de $x - 3$. Elle est négative de part et d'autre de 0 (pas de changement de signe), puis positive après 3.`, r`Les extrema n'alternent pas forcément. En 0, $f'(-1) = -16$ et $f'(1) = -8$ : $f$ descend des deux côtés, 0 n'est qu'un palier.`, r`En 0, $f$ descend avant <b>et</b> après : ce n'est pas un creux. Seul le point 3, où $f'$ passe du $-$ au $+$, est un minimum.`],
      correction: [[r`Points critiques.`, r`f'(x) = 4x^{2}(x - 3) = 0 \iff x = 0 \text{ ou } x = 3`], [r`Signe : $4x^2 \ge 0$, donc celui de $x - 3$.`, r`f' \le 0 \text{ sur } ]-\infty\,;3] \qquad f' \ge 0 \text{ sur } [3\,;+\infty[`], [r`Un seul extremum.`, r`f(3) = 81 - 108 = -27`]] },
    { id: 'prg1', notion: 'ordre1', gen: () => {
      const cave = tirer([true, false]), a = entier(1, 5), xs = entier(1, 9), c = entier(-9, 9), A = cave ? -a : a, B = -2 * A * xs;
      const d = poly([[2 * A, 1], [B, 0]]);
      return { enonce: r`La fonction $f(x) = ${poly([[A, 2], [B, 1], [c, 0]])}$ est ${cave ? 'concave' : 'convexe'} sur $\mathbb{R}$. Son ${cave ? 'maximum' : 'minimum'} global est atteint en :`,
        choix: [`$x = ${xs}$`, `$x = ${2 * xs}$`, `$x = ${-xs}$`], bonne: 0,
        pourquoi: [r`$f'(x) = ${d} = 0$ donne $x = ${xs}$, et $f$ est ${cave ? 'concave' : 'convexe'}.`,
          r`Tu as oublié le 2 en dérivant $x^2$ : la dérivée de $${poly([[A, 2]])}$ est $${poly([[2 * A, 1]])}$.`,
          r`Erreur de signe en résolvant $${d} = 0$ : on trouve $x = ${xs}$.`],
        correction: [[r`On dérive.`, r`f'(x) = ${d}`], [r`Point critique.`, r`${d} = 0 \iff x = \dfrac{${Math.abs(B)}}{${Math.abs(2 * A)}} = ${xs}`], [r`$f''(x) = ${2 * A}$ est ${cave ? 'négative : $f$ est concave, le point critique est le maximum global' : 'positive : $f$ est convexe, le point critique est le minimum global'} (Proposition 5.6).`, r`f(${xs}) = ${fr(A * xs * xs + B * xs + c)}`]] };
    } },
    { id: 'prg2', notion: 'ordre1', gen: () => {
      const [c, x] = tirer([['2', r`\dfrac{1}{2}`], ['4', r`\dfrac{1}{4}`], ['5', r`\dfrac{1}{5}`], ['0{,}5', '2'], ['0{,}25', '4'], ['0{,}2', '5'], ['0{,}1', '10']]);
      return { enonce: r`Sur $]0\,;+\infty[$, la fonction $f(x) = \ln(x) - ${c}\,x$ est concave. Son maximum global est atteint en :`,
        choix: [`$x = ${x}$`, `$x = ${c}$`, `$x = 1$`], bonne: 0,
        pourquoi: [r`$f'(x) = \dfrac1x - ${c} = 0$ donne $\dfrac1x = ${c}$, soit $x = ${x}$.`,
          r`$\dfrac1x = ${c}$ donne $x = \dfrac{1}{${c}}$ : il faut prendre l'inverse.`,
          r`$x = 1$ est la réponse pour $\ln(x) - x$. Ici le coefficient est ${c.replace('{,}', ',')} : $\dfrac1x = ${c}$.`],
        correction: [[r`On dérive.`, r`f'(x) = \dfrac{1}{x} - ${c}`], [r`Point critique.`, r`\dfrac{1}{x} = ${c} \iff x = ${x}`], [r`$f$ est concave : c'est le maximum global (Proposition 5.6).`, r`f''(x) = -\dfrac{1}{x^{2}} < 0`]] };
    } },
    { id: 'prg3', notion: 'ordre1', gen: () => {
      const k = tirer([4, 9, 16, 25]), s = Math.sqrt(k);
      return { enonce: r`Les points critiques de $f(x) = x^{3} - ${3 * k}x$ sont :`,
        choix: [`$x = -${s}$ et $x = ${s}$`, `$x = -${k}$ et $x = ${k}$`, `$x = ${s}$ seulement`], bonne: 0,
        pourquoi: [r`$f'(x) = 3x^2 - ${3 * k} = 0$ donne $x^2 = ${k}$.`,
          r`$x^2 = ${k}$ ne donne pas $x = \pm ${k}$ : il faut prendre la racine carrée, $x = \pm ${s}$.`,
          r`$x^2 = ${k}$ a deux solutions : ${s} et $-${s}$. N'oublie pas la solution négative.`],
        correction: [[r`On dérive.`, r`f'(x) = 3x^{2} - ${3 * k}`], [r`On résout.`, r`3x^{2} = ${3 * k} \iff x^{2} = ${k}`], [r`Deux solutions.`, r`x = -${s} \text{ ou } x = ${s}`]] };
    } },

    // Condition du second ordre
    { id: 'se1', notion: 'ordre2', source: 'prof', num: 501, enonce: r`Si $f$ est deux fois dérivable, $f'(a) = 0$ et $f''(a) < 0$, alors :`, choix: [r`$f$ admet un maximum local strict en $a$`, r`$f$ admet un minimum local strict en $a$`, 'on ne peut pas conclure'], bonne: 0,
      pourquoi: [r`Proposition 5.8 : tangente horizontale et courbe en chapeau, on est au sommet.`, r`$f'' < 0$ veut dire concave (chapeau) : le point critique est en haut. Le minimum, c'est avec $f''(a) > 0$.`, r`On ne peut pas conclure seulement si $f''(a) = 0$. Ici $f''(a) < 0$ suffit.`] },
    { id: 'se2', notion: 'ordre2', enonce: r`$f$ est deux fois dérivable sur $\mathbb{R}$, avec $f'(a) = 0$ et $f''(a) > 0$. Que peut-on affirmer à coup sûr ?`, choix: [r`$f$ admet un minimum local strict en $a$`, r`$f$ admet un minimum global en $a$, car $f''(a) > 0$ rend $f$ convexe`, r`$f$ admet un maximum local strict en $a$, car $f'$ passe du $+$ au $-$ en $a$`], bonne: 0,
      pourquoi: [r`C'est la condition suffisante du 2e ordre (Proposition 5.8) : $f'(a) = 0$ et $f''(a) > 0$ donnent un minimum local strict.`, r`$f''(a) > 0$ ne renseigne que sur le point $a$, pas sur la convexité de $f$ partout. Exemple du cours : $f(x) = x^3 - 3x$ vérifie $f'(1) = 0$ et $f''(1) = 6 > 0$, mais son minimum local en 1 n'est pas global ($f(x) \to -\infty$ en $-\infty$).`, r`C'est l'inverse : $f''(a) > 0$ signifie que $f'$ augmente en $a$. Comme $f'(a) = 0$, $f'$ passe du $-$ au $+$ : $f$ descend puis remonte, c'est un minimum.`],
      correction: [[r`Condition du premier ordre : $a$ est un point critique.`, r`f'(a) = 0`], [r`Condition suffisante du second ordre.`, r`f''(a) > 0 \;\Longrightarrow\; \text{minimum local strict en } a`], [r`Le test est local : il ne dit rien du global.`, r`x^{3} - 3x : \; f''(1) = 6 > 0, \text{ minimum local mais pas global}`]] },
    { id: 'se3', notion: 'ordre2', enonce: r`Si $f'(x_0) = 0$ et $f''(x_0) = 0$, alors :`, choix: ['on ne peut pas conclure', r`$f$ n'a pas d'extremum en $x_0$`, r`$f$ a forcément un extremum en $x_0$`], bonne: 0,
      pourquoi: [r`$x^4$ a un minimum en 0, $-x^4$ un maximum, $x^3$ rien : les trois cas existent.`, r`Pas forcément : $x^4$ vérifie $f'(0) = f''(0) = 0$ et a bien un minimum en 0.`, r`Pas forcément : $x^3$ vérifie $f'(0) = f''(0) = 0$ et n'a aucun extremum en 0.`] },
    { id: 'se4', notion: 'ordre2', enonce: r`Soit $f$ deux fois dérivable sur $\mathbb{R}$. Parmi ces affirmations, laquelle est vraie ?`, choix: [r`Si $f'(0) = 0$ et $f''(0) > 0$, alors $f$ admet un minimum local strict en 0.`, r`Si $f$ admet un minimum local strict en 0, alors $f'(0) = 0$ et $f''(0) > 0$.`, r`Si $f'(0) = 0$ et $f''(0) = 0$, alors $f$ n'admet pas d'extremum en 0.`], bonne: 0,
      pourquoi: [r`C'est la condition suffisante du 2e ordre (Proposition 5.8).`, r`Faux : $x^4$ a un minimum local strict en 0 avec $f''(0) = 0$. On sait seulement que $f''(0) \ge 0$ (condition nécessaire).`, r`Faux : $x^4$ vérifie $f'(0) = f''(0) = 0$ et admet un minimum en 0.`] },
    { id: 'se5', notion: 'ordre2', enonce: r`Que donne le test de la dérivée seconde pour $f(x) = x^3 - 12x + 5$ sur $\mathbb{R}$ ?`, choix: [r`un maximum local 21 en $x = -2$ et un minimum local $-11$ en $x = 2$`, r`un minimum local 21 en $x = -2$ et un maximum local $-11$ en $x = 2$`, r`un maximum global 21 en $x = -2$ et un minimum global $-11$ en $x = 2$`], bonne: 0,
      pourquoi: [r`$f'(x) = 3x^2 - 12 = 0 \iff x = \pm 2$ ; $f''(x) = 6x$ : $f''(-2) = -12 < 0$ (maximum), $f''(2) = 12 > 0$ (minimum).`, r`Lecture du signe inversée : $f'' < 0$ donne un <b>maximum</b> (courbe en chapeau).`, r`Le test du 2e ordre ne donne que des extrema <b>locaux</b>. Ici ils ne sont pas globaux : $f(x) \to +\infty$ en $+\infty$ et $-\infty$ en $-\infty$.`],
      correction: [[r`Points critiques.`, r`f'(x) = 3x^{2} - 12 = 0 \iff x^{2} = 4 \iff x = \pm 2`], [r`Dérivée seconde.`, r`f''(-2) = -12 < 0 \qquad f''(2) = 12 > 0`], [r`Valeurs.`, r`f(-2) = -8 + 24 + 5 = 21 \qquad f(2) = 8 - 24 + 5 = -11`]] },
    { id: 'se6', notion: 'ordre2', enonce: r`$f(x) = 2x^3 - 3x^2 - 12x + 6$ a pour dérivée $f'(x) = 6(x-2)(x+1)$. Elle admet :`, choix: [r`un maximum local en $x = -1$ (valeur 13) et un minimum local en $x = 2$ (valeur $-14$)`, r`un minimum local en $x = -1$ (valeur 13) et un maximum local en $x = 2$ (valeur $-14$)`, r`un maximum local en $x = \dfrac12$`], bonne: 0,
      pourquoi: [r`$f''(x) = 12x - 6$ : $f''(-1) = -18 < 0$ (maximum) et $f''(2) = 18 > 0$ (minimum).`, r`Regarde le signe de $f''$ : $f''(-1) = -18 < 0$ donne un maximum, $f''(2) = 18 > 0$ un minimum.`, r`$x = \dfrac12$ annule $f''$, pas $f'$ : c'est le point d'inflexion, pas un extremum.`],
      correction: [[r`Points critiques.`, r`f'(x) = 6(x-2)(x+1) = 0 \iff x = -1 \text{ ou } x = 2`], [r`Dérivée seconde.`, r`f''(x) = 12x - 6`], [r`Signe aux points critiques.`, r`f''(-1) = -18 < 0 \qquad f''(2) = 18 > 0`], [r`Valeurs.`, r`f(-1) = 13 \qquad f(2) = -14`]] },
    { id: 'se7', notion: 'ordre2', enonce: r`Pour $g(x) = \dfrac{1}{3}x^3 - 2x^2 + 3x + 1$, on a $g'(x) = (x-1)(x-3)$ et $g''(x) = 2x - 4$. Le maximum local de $g$ vaut :`, choix: [r`$\dfrac{7}{3}$, atteint en $x = 1$`, r`$1$, atteint en $x = 3$`, r`$-2$, atteint en $x = 1$`], bonne: 0,
      pourquoi: [r`$g''(1) = -2 < 0$ : maximum local en 1, et $g(1) = \dfrac13 - 2 + 3 + 1 = \dfrac73$.`, r`$g''(3) = 2 > 0$ : en 3, c'est un minimum local (de valeur 1).`, r`$-2$ est la valeur de $g''(1)$, pas celle de $g(1)$. Le maximum vaut $g(1) = \dfrac73$.`],
      correction: [[r`Points critiques.`, r`g'(x) = (x-1)(x-3) = 0 \iff x = 1 \text{ ou } x = 3`], [r`Signe de $g''$.`, r`g''(1) = -2 < 0 \qquad g''(3) = 2 > 0`], [r`Maximum local en 1, minimum local en 3.`, r`g(1) = \dfrac{1}{3} - 2 + 3 + 1 = \dfrac{7}{3} \qquad g(3) = 9 - 18 + 9 + 1 = 1`]] },
    { id: 'se8', notion: 'ordre2', enonce: r`La fonction $f(x) = 2x^3 - 3x^2 - 12x + 6$ admet-elle des extrema globaux sur $\mathbb{R}$ ?`, choix: [r`Non : $f(x) \to -\infty$ en $-\infty$ et $f(x) \to +\infty$ en $+\infty$`, r`Oui : un maximum global 13 et un minimum global $-14$`, r`Oui : seulement un maximum global, égal à 13`], bonne: 0,
      pourquoi: [r`$f$ prend des valeurs aussi grandes et aussi petites qu'on veut : ni plafond ni plancher.`, r`13 et $-14$ sont des extrema <b>locaux</b>. Par exemple $f(4) = 38 > 13$ et $f(-3) = -39 < -14$.`, r`13 n'est qu'un maximum local : $f(4) = 128 - 48 - 48 + 6 = 38 > 13$.`] },
    { id: 'se9', notion: 'ordre2', enonce: r`Si $f$ (deux fois dérivable) admet un maximum local en un point intérieur $x_0$, alors nécessairement :`, choix: [r`$f'(x_0) = 0$ et $f''(x_0) \le 0$`, r`$f'(x_0) = 0$ et $f''(x_0) < 0$`, r`$f''(x_0) = 0$`], bonne: 0,
      pourquoi: [r`Condition nécessaire du 2e ordre (Proposition 5.7), avec une inégalité large.`, r`L'inégalité stricte n'est pas obligatoire : $-x^4$ a un maximum en 0 avec $f''(0) = 0$.`, r`Pas du tout obligatoire : $-x^2$ a un maximum en 0 avec $f''(0) = -2$.`] },
    { id: 'se10', notion: 'ordre2', enonce: r`$f(x) = 2x^4$ vérifie $f'(0) = 0$ et $f''(0) = 0$, avec $f''(x) = 24x^2$. Que peut-on dire ?`, choix: [r`$f$ admet un minimum global en 0, car $f'' \ge 0$ partout : $f$ est convexe`, r`on ne peut rien conclure : le test du 2e ordre échoue, puisque $f''(0) = 0$`, r`$f$ n'a pas d'extremum en 0 : comme pour $x^3$, la courbe y a un simple replat`], bonne: 0,
      pourquoi: [r`Le test local ne conclut pas, mais $f$ est convexe sur tout $\mathbb{R}$ : le point critique 0 est un minimum global (Proposition 5.6).`, r`Le test <b>au point</b> ne conclut pas, c'est vrai. Mais on a une autre arme : $f''(x) = 24x^2 \ge 0$ partout, donc $f$ est convexe.`, r`$2x^4 \ge 0 = f(0)$ pour tout $x$ : 0 est bien un minimum. Contrairement à $x^3$, $2x^4$ ne change pas de signe en 0.`] },
    { id: 'seg1', notion: 'ordre2', gen: () => {
      let p, q; do { p = entier(-3, 4); q = entier(-2, 5); } while (p >= q);
      const c = entier(-5, 5), min = tirer([true, false]), mil = (p + q) / 2, d2f = poly([[12, 1], [-6 * (p + q), 0]]);
      const pMax = r`En $x = ${p}$ : $f''(${p}) = ${6 * (p - q)} < 0$, c'est un maximum local.`, pMin = r`En $x = ${q}$ : $f''(${q}) = ${6 * (q - p)} > 0$, c'est un minimum local.`;
      return { enonce: r`La fonction $f(x) = ${poly([[2, 3], [-3 * (p + q), 2], [6 * p * q, 1], [c, 0]])}$ admet un ${min ? 'minimum' : 'maximum'} local en :`,
        choix: [`$x = ${q}$`, `$x = ${p}$`, `$x = ${fr(mil)}$`], bonne: min ? 0 : 1,
        pourquoi: [pMin, pMax, r`$x = ${fr(mil)}$ annule $f''$, pas $f'$ : c'est le point d'inflexion, pas un extremum.`],
        correction: [[r`On dérive et on factorise.`, r`f'(x) = ${poly([[6, 2], [-6 * (p + q), 1], [6 * p * q, 0]])} = 6${p === 0 ? 'x' : `(${moins(p)})`}${q === 0 ? 'x' : `(${moins(q)})`}`], [r`Points critiques.`, r`x = ${p} \text{ ou } x = ${q}`], [r`Dérivée seconde.`, r`f''(x) = ${d2f}`],
          [r`Son signe aux points critiques : maximum local en ${nb(p)}, minimum local en ${nb(q)}.`, r`f''(${p}) = ${6 * (p - q)} < 0 \qquad f''(${q}) = ${6 * (q - p)} > 0`]] };
    } },
    { id: 'seg2', notion: 'ordre2', gen: () => {
      const a = entier(1, 4), s = tirer([1, -1]), c = entier(1, 9), x0 = tirer([a, -a]);
      const f = x => s * (x ** 3 - 3 * a * a * x) + c, d2v = 6 * s * x0, mini = d2v > 0, N = mini ? 'minimum' : 'maximum', A = mini ? 'maximum' : 'minimum';
      const tex = poly([[s, 3], [-3 * a * a * s, 1], [c, 0]]);
      return { enonce: r`Soit $f(x) = ${tex}$. En $x = ${x0}$, on a $f'(${x0}) = 0$. Le test de la dérivée seconde permet de conclure que $f$ admet en $x = ${x0}$ :`,
        choix: [r`un ${N} local strict, égal à $${fr(f(x0))}$`, r`un ${A} local strict, égal à $${fr(f(x0))}$`, r`un ${N} global, égal à $${fr(f(x0))}$`], bonne: 0,
        pourquoi: [r`$f''(x) = ${poly([[6 * s, 1]])}$, donc $f''(${x0}) = ${d2v} ${mini ? '> 0' : '< 0'}$ : ${N} local strict, de valeur $f(${x0}) = ${fr(f(x0))}$.`,
          r`Lecture du signe inversée : $f''(${x0}) = ${d2v}$ est ${mini ? 'positive (coupe), c\'est un minimum' : 'négative (chapeau), c\'est un maximum'}.`,
          r`Le test ne donne qu'un extremum <b>local</b>. Ici il n'est pas global : une fonction de degré 3 part vers $+\infty$ d'un côté et $-\infty$ de l'autre.`],
        correction: [[r`Dérivée : $${x0}$ est bien un point critique.`, r`f'(x) = ${poly([[3 * s, 2], [-3 * a * a * s, 0]])} \qquad f'(${x0}) = 0`], [r`Dérivée seconde.`, r`f''(x) = ${poly([[6 * s, 1]])} \qquad f''(${x0}) = ${d2v}`], [r`Conclusion et valeur.`, r`f(${x0}) = ${fr(f(x0))}`]] };
    } },
    { id: 'seg3', notion: 'ordre2', gen: () => {
      const k = entier(2, 6), k2 = k * k;
      return { enonce: r`Sur $]0\,;+\infty[$, la fonction $f(x) = x + \dfrac{${k2}}{x}$ admet un minimum local. Sa valeur est :`,
        choix: [`$${2 * k}$`, `$${k}$`, `$${k2 + 1}$`], bonne: 0,
        pourquoi: [r`Point critique $x = ${k}$, et $f(${k}) = ${k} + \dfrac{${k2}}{${k}} = ${2 * k}$.`,
          r`${k} est l'endroit où le minimum est atteint, pas sa valeur. Il faut calculer $f(${k}) = ${k} + ${k} = ${2 * k}$.`,
          r`C'est $f(1) = 1 + ${k2}$. Mais $f'(1) = 1 - ${k2} \neq 0$ : 1 n'est pas un point critique.`],
        correction: [[r`On dérive.`, r`f'(x) = 1 - \dfrac{${k2}}{x^{2}}`], [r`Point critique (on garde la solution positive).`, r`x^{2} = ${k2} \iff x = ${k}`], [r`Dérivée seconde positive : minimum local.`, r`f''(x) = \dfrac{${2 * k2}}{x^{3}} > 0`], [r`Valeur du minimum.`, r`f(${k}) = ${k} + \dfrac{${k2}}{${k}} = ${2 * k}`]] };
    } },

    // Extremum global sur un intervalle
    { id: 'gl1', notion: 'global', source: 'prof', num: 503, enonce: r`Une fonction continue sur $[a\,;b]$ :`, choix: ['admet toujours un maximum et un minimum globaux', "peut n'avoir aucun extremum global", 'admet un maximum mais pas forcément de minimum'], bonne: 0,
      pourquoi: [r`C'est le théorème de Weierstrass (Proposition 5.9).`, r`Cela peut arriver sur un intervalle ouvert ou non borné, mais pas sur un intervalle fermé borné $[a\,;b]$ avec $f$ continue.`, r`Weierstrass garantit les deux : le maximum <b>et</b> le minimum.`] },
    { id: 'gl2', notion: 'global', source: 'prof', num: 504, enonce: r`Le maximum global d'une fonction dérivable sur $[a\,;b]$ est atteint :`, choix: [r`uniquement là où $f' = 0$`, r`là où $f' = 0$ ou en une extrémité de l'intervalle`, 'toujours en une extrémité'], bonne: 1,
      pourquoi: [r`Tu oublies les extrémités : $f(x) = x$ sur $[0\,;1]$ est maximale en 1, où $f'(1) = 1$.`, r`Candidats de type 1 (points intérieurs où $f' = 0$) et de type 2 (extrémités).`, r`Pas toujours : $2 - x^2$ sur $[-3\,;5]$ est maximale en 0, un point intérieur.`] },
    { id: 'gl3', notion: 'global', enonce: r`Parmi ces affirmations, laquelle est vraie ?`, choix: [r`Une fonction continue sur un intervalle fermé borné $[a\,;b]$ admet toujours un maximum global.`, r`Une fonction dérivable et strictement convexe sur $\mathbb{R}$ admet toujours un minimum global.`, r`Une fonction continue sur $]a\,;b[$ admet toujours un maximum global.`], bonne: 0,
      pourquoi: [r`C'est le théorème de Weierstrass.`, r`Faux : $e^x$ est strictement convexe sur $\mathbb{R}$ et n'a pas de minimum (elle s'approche de 0 sans l'atteindre).`, r`Faux : $f(x) = x$ sur $]0\,;1[$ s'approche de 1 sans l'atteindre. L'intervalle doit être fermé.`] },
    { id: 'gl4', notion: 'global', enonce: r`Sur l'intervalle ouvert $]0\,;1[$, la fonction $f(x) = x$ :`, choix: [r`n'a ni maximum ni minimum global`, r`a pour maximum 1 et pour minimum 0`, r`a un maximum égal à 1 mais pas de minimum`], bonne: 0,
      pourquoi: [r`Elle s'approche de 0 et de 1 sans jamais les atteindre : 0 et 1 ne sont pas dans l'intervalle.`, r`0 et 1 ne font pas partie de $]0\,;1[$ : $f$ ne prend jamais ces valeurs.`, r`1 n'est pas atteint non plus : il faudrait $x = 1$, qui est exclu.`] },
    { id: 'gl5', notion: 'global', enonce: r`Sur $[1\,;+\infty[$, la fonction $f(x) = 2 - \dfrac{1}{x}$ :`, choix: [r`n'a pas de maximum global : $f(x) < 2$ toujours, et 2 n'est jamais atteint`, r`a un maximum global égal à 2, valeur vers laquelle $f$ monte quand $x$ grandit`, r`a un maximum global égal à 1, sa valeur au point de départ $x = 1$`], bonne: 0,
      pourquoi: [r`Elle est majorée par 2 et s'en approche, mais la borne n'est pas atteinte.`, r`Il faudrait un $x$ tel que $\dfrac1x = 0$ : il n'y en a pas. 2 est une limite, pas une valeur prise.`, r`$f(1) = 1$ est la plus <b>petite</b> valeur ($f$ est croissante) : c'est le minimum global.`] },
    { id: 'gl6', notion: 'global', enonce: r`Sur $[-2\,;2]$, le maximum global de $f(x) = x^3 - 3x$ est :`, choix: [r`$2$, atteint en $x = -1$ et en $x = 2$`, r`$2$, atteint seulement en $x = -1$`, r`$14$, atteint en $x = 2$`], bonne: 0,
      pourquoi: [r`$f(-1) = 2$ et $f(2) = 8 - 6 = 2$ : la plus grande valeur est atteinte deux fois.`, r`Tu as oublié l'extrémité : $f(2) = 8 - 6 = 2$ aussi.`, r`$f(2) = 2^3 - 3 \times 2 = 8 - 6 = 2$, pas $8 + 6$.`],
      correction: [[r`Type 1 : points critiques intérieurs.`, r`f'(x) = 3(x-1)(x+1) = 0 \iff x = -1 \text{ ou } x = 1`], [r`Type 2 : extrémités.`, r`x = -2 \text{ et } x = 2`], [r`Valeurs aux candidats.`, r`f(-2) = -2 \qquad f(-1) = 2 \qquad f(1) = -2 \qquad f(2) = 2`], [r`La plus grande.`, r`\text{max. global } 2 \text{ en } x = -1 \text{ et } x = 2`]] },
    { id: 'gl7', notion: 'global', enonce: r`Sur $[-1\,;3]$, le maximum global de $f(x) = x^4 - 8x^2 + 3$ est :`, choix: [r`$12$, atteint en $x = 3$`, r`$3$, atteint en $x = 0$`, r`$-4$, atteint en $x = -1$`], bonne: 0,
      pourquoi: [r`$f(3) = 81 - 72 + 3 = 12$, la plus grande des valeurs aux candidats.`, r`3 est le seul maximum local intérieur, mais l'extrémité fait mieux : $f(3) = 12$. Il faut toujours tester les extrémités.`, r`$f(-1) = -4$ est plus petit que $f(0) = 3$ et que $f(3) = 12$.`],
      correction: [[r`Type 1 : points critiques. $-2$ est hors de l'intervalle.`, r`f'(x) = 4x(x-2)(x+2) = 0 \;\Rightarrow\; x = 0 \text{ ou } x = 2`], [r`Type 2 : extrémités.`, r`x = -1 \text{ et } x = 3`], [r`Valeurs.`, r`f(-1) = -4 \qquad f(0) = 3 \qquad f(2) = -13 \qquad f(3) = 12`], [r`La plus grande.`, r`\text{max. global } 12 \text{ en } x = 3`]] },
    { id: 'gl8', notion: 'global', enonce: r`Sur $[-1\,;3]$, le minimum global de $f(x) = x^4 - 8x^2 + 3$ est :`, choix: [r`$-13$, atteint en $x = 2$`, r`$-13$, atteint en $x = -2$ et en $x = 2$`, r`$-4$, atteint en $x = -1$`], bonne: 0,
      pourquoi: [r`$f(2) = 16 - 32 + 3 = -13$, la plus petite des valeurs aux candidats.`, r`$x = -2$ annule bien $f'$, mais il n'est pas dans $[-1\,;3]$ : ce n'est pas un candidat.`, r`$f(-1) = -4$ est plus grand que $f(2) = -13$.`] },
    { id: 'gl9', notion: 'global', enonce: r`Lequel de ces points n'est <b>pas</b> un point candidat pour un extremum global de $f$ sur $I$ ?`, choix: [r`un point intérieur où $f''(x) = 0$ mais $f'(x) \neq 0$`, r`une extrémité de $I$ qui appartient à $I$`, r`un point intérieur où $f$ n'est pas dérivable`], bonne: 0,
      pourquoi: [r`Les candidats de type 1 sont définis par $f'(x) = 0$, pas par $f''(x) = 0$.`, r`C'est un candidat de type 2.`, r`C'est un candidat de type 3.`] },
    { id: 'gl10', notion: 'global', enonce: r`Soit $f(x) = 3x^2 - x^3$, avec $f'(x) = 3x(2 - x)$. Sur $[1\,;3]$, ses extrema globaux sont :`, choix: [r`maximum $4$ en $x = 2$, minimum $0$ en $x = 3$`, r`maximum $4$ en $x = 2$, minimum $0$ en $x = 0$`, r`maximum $4$ en $x = 2$, minimum $2$ en $x = 1$`], bonne: 0,
      pourquoi: [r`Candidats : 1, 2 et 3, avec $f(1) = 2$, $f(2) = 4$, $f(3) = 0$.`, r`$x = 0$ n'est pas dans $[1\,;3]$ : ce n'est pas un candidat ici.`, r`Tu as oublié l'autre extrémité : $f(3) = 27 - 27 = 0$, plus petit que $f(1) = 2$.`],
      correction: [[r`Points critiques : 0 et 2. Seul 2 est intérieur à $[1\,;3]$.`, r`f'(x) = 3x(2-x) = 0 \iff x = 0 \text{ ou } x = 2`], [r`Valeurs aux candidats 1, 2, 3.`, r`f(1) = 3 - 1 = 2 \qquad f(2) = 12 - 8 = 4 \qquad f(3) = 27 - 27 = 0`], [r`On compare.`, r`\text{max. } 4 \text{ en } x = 2 \qquad \text{min. } 0 \text{ en } x = 3`]] },
    { id: 'gl11', notion: 'global', enonce: r`Soit $f(x) = 3x^2 - x^3$. Sur l'intervalle $]-2\,;3]$, la fonction $f$ admet :`, choix: [r`un minimum global ($0$, en $x = 0$ et $x = 3$) mais pas de maximum global`, r`un maximum global égal à $20$, atteint en $x = -2$`, r`un maximum global égal à $4$, atteint en $x = 2$`], bonne: 0,
      pourquoi: [r`Près de $-2$, $f$ s'approche de 20 sans l'atteindre : pas de maximum. Et $f(x) = x^2(3-x) \ge 0$ sur l'intervalle.`, r`$-2$ n'appartient pas à $]-2\,;3]$ : la valeur 20 n'est jamais atteinte.`, r`4 est un maximum local. Mais $f(-1{,}9) \approx 17{,}7 > 4$ : près de $-2$, $f$ fait beaucoup mieux.`],
      correction: [[r`Candidats dans $]-2\,;3]$ : les points critiques 0 et 2, et l'extrémité 3.`, r`f(0) = 0 \qquad f(2) = 4 \qquad f(3) = 0`], [r`La borne ouverte : $f$ s'approche de 20, sans l'atteindre.`, r`\lim_{x \to -2^{+}} f(x) = 12 + 8 = 20`], [r`20 dépasse 4 et n'est pas atteint : pas de maximum global.`, ''], [r`$f(x) = x^2(3 - x) \ge 0$ pour $x \le 3$ : le minimum global est 0.`, r`\text{min. global } 0 \text{ en } x = 0 \text{ et } x = 3`]] },
    { id: 'gl12', notion: 'global', enonce: r`Sur $[-1\,;\sqrt{5}]$, le maximum global de $g(x) = x^5 - 5x^3$ est :`, choix: [r`$4$, atteint en $x = -1$`, r`$0$, atteint en $x = 0$ et en $x = \sqrt{5}$`, r`$6\sqrt{3}$, atteint en $x = -\sqrt{3}$`], bonne: 0,
      pourquoi: [r`$g(-1) = -1 + 5 = 4$, la plus grande valeur aux candidats $-1$, $0$, $\sqrt{3}$, $\sqrt{5}$.`, r`$g(0) = g(\sqrt5) = 0$, mais l'extrémité gauche fait mieux : $g(-1) = 4$.`, r`$-\sqrt{3} \approx -1{,}73$ n'est pas dans $[-1\,;\sqrt5]$ : ce n'est pas un candidat.`],
      correction: [[r`On dérive et on factorise.`, r`g'(x) = 5x^{4} - 15x^{2} = 5x^{2}(x^{2} - 3)`], [r`Points critiques : $0$ et $\pm\sqrt3$. Seuls $0$ et $\sqrt3$ sont intérieurs à l'intervalle.`, r`x = 0 \text{ et } x = \sqrt{3}`], [r`Valeurs aux candidats.`, r`g(-1) = 4 \qquad g(0) = 0 \qquad g(\sqrt3) = 9\sqrt3 - 15\sqrt3 = -6\sqrt3 \qquad g(\sqrt5) = 0`], [r`On compare ($-6\sqrt3 \approx -10{,}39$).`, r`\text{max. global } 4 \text{ en } x = -1 \qquad \text{min. global } -6\sqrt3 \text{ en } x = \sqrt3`]] },
    { id: 'gl13', notion: 'global', enonce: r`Soit $g(x) = \dfrac{1}{3}x^3 - 2x^2 + 3x + 1$, avec $g'(x) = (x-1)(x-3)$. Sur $[0\,;4]$, son maximum global est :`, choix: [r`$\dfrac{7}{3}$, atteint en $x = 1$ et en $x = 4$`, r`$\dfrac{7}{3}$, atteint seulement en $x = 1$`, r`$1$, atteint en $x = 0$ et en $x = 3$`], bonne: 0,
      pourquoi: [r`$g(1) = \dfrac73$ et $g(4) = \dfrac{64}{3} - 32 + 12 + 1 = \dfrac73$ : la même valeur, atteinte deux fois.`, r`Calcule aussi l'extrémité : $g(4) = \dfrac{64}{3} - 19 = \dfrac73$.`, r`1 est la plus <b>petite</b> valeur : c'est le minimum global, atteint en 0 et en 3.`],
      correction: [[r`Candidats : les points critiques 1 et 3, les extrémités 0 et 4.`, r`g(0) = 1 \qquad g(1) = \dfrac{7}{3} \qquad g(3) = 1 \qquad g(4) = \dfrac{7}{3}`], [r`On compare.`, r`\text{max. } \dfrac{7}{3} \text{ en } x = 1 \text{ et } x = 4 \qquad \text{min. } 1 \text{ en } x = 0 \text{ et } x = 3`]] },
    { id: 'gl14', notion: 'global', enonce: r`Pour laquelle de ces fonctions le théorème de Weierstrass garantit-il l'existence d'un maximum global ?`, choix: [r`$C(q) = q^3 - 5q^2 + 40$ sur $[0\,;10]$`, r`$f(x) = \dfrac{1}{x - 2}$ sur $[0\,;5]$`, r`$f(x) = \ln(x)$ sur $[1\,;+\infty[$`], bonne: 0,
      pourquoi: [r`Un polynôme est continu, et $[0\,;10]$ est fermé et borné : les deux hypothèses sont réunies.`, r`L'intervalle est bien fermé et borné, mais $f$ n'est pas continue sur $[0\,;5]$ : elle n'est même pas définie en 2, où elle part à l'infini. Pas de maximum.`, r`$[1\,;+\infty[$ est fermé mais pas borné : $\ln(x)$ croît sans limite, il n'y a pas de maximum.`] },
    { id: 'gl15', notion: 'global', enonce: r`$f$ est concave sur $[a\,;b]$ et $f'(x_0) = 0$ en un point intérieur $x_0$. Pour trouver le maximum global de $f$ :`, choix: [r`inutile de comparer : c'est $f(x_0)$`, r`il faut encore comparer $f(x_0)$ avec $f(a)$ et $f(b)$`, r`il est forcément atteint en une extrémité`], bonne: 0,
      pourquoi: [r`Proposition 5.6 : pour une fonction concave, un point critique intérieur est le maximum global.`, r`Comparer donne le bon résultat, mais c'est inutile ici : la concavité garantit déjà que $x_0$ est le maximum global.`, r`Au contraire : un chapeau a son sommet là où la tangente est horizontale, en $x_0$.`] },
    { id: 'glg1', notion: 'global', gen: () => quadSur(false) },
    { id: 'glg2', notion: 'global', gen: () => quadSur(true) },
    { id: 'glg3', notion: 'global', gen: () => {
      const { tex, f, a, b, crit, d } = tirer(CAS_GLOBAL), V = x => `$${fr(f(x))}$, atteint en $x = ${fr(x)}$`;
      const meilleur = (t, s = 1) => t.reduce((m, x) => (s * f(x) > s * f(m) ? x : m));
      const xi = meilleur(crit), xe = meilleur([a, b]), xm = meilleur([a, ...crit, b], -1), bonne = f(xi) > f(xe) ? 0 : 1;
      const liste = [a, ...crit, b].map(x => `f(${fr(x)}) = ${fr(f(x))}`).join(r` \qquad `);
      return { enonce: r`Sur $[${a}\,;${b}]$, le maximum global de $f(x) = ${tex}$ est :`, choix: [V(xi), V(xe), V(xm)], bonne,
        pourquoi: [bonne === 0 ? r`C'est la plus grande des valeurs aux points candidats.` : r`$${fr(f(xi))}$ est un maximum local, mais l'extrémité fait mieux : $f(${fr(xe)}) = ${fr(f(xe))}$. Il faut toujours tester les extrémités.`,
          bonne === 1 ? r`C'est la plus grande des valeurs aux points candidats : ici le maximum est à une extrémité.` : r`$f(${fr(xe)}) = ${fr(f(xe))}$ est plus petit que $f(${fr(xi)}) = ${fr(f(xi))}$, atteint à l'intérieur.`,
          r`$${fr(f(xm))}$ est la plus <b>petite</b> valeur : c'est le minimum global, pas le maximum.`],
        correction: [[r`Type 1 : points critiques intérieurs à l'intervalle.`, r`f'(x) = ${d} = 0 \;\Rightarrow\; x = ${crit.map(x => fr(x)).join(r` \text{ ou } x = `)}`], [r`Type 2 : extrémités.`, r`x = ${a} \text{ et } x = ${b}`], [r`Valeurs de $f$ aux candidats.`, liste], [r`On garde la plus grande.`, r`\text{max. global } ${fr(Math.max(f(xi), f(xe)))} \text{ en } x = ${fr(bonne === 0 ? xi : xe)}`]] };
    } },

    // Applications économiques
    { id: 'ec1', notion: 'eco', enonce: r`Le profit, en milliers d'euros, est $\Pi(Q) = -0{,}01Q^2 + 6Q - 200$ avec $Q \in [100\,;1\,000]$. La quantité qui maximise le profit est :`, choix: [r`$Q = 300$`, r`$Q = 600$`, r`$Q = 1\,000$`], bonne: 0,
      pourquoi: [r`$\Pi'(Q) = -0{,}02Q + 6 = 0$ donne $Q = 300$, et $\Pi$ est concave.`, r`Tu as résolu $-0{,}01Q + 6 = 0$. La dérivée de $-0{,}01Q^2$ est $-0{,}02Q$ : n'oublie pas le 2.`, r`Produire le plus possible n'est pas optimal : $\Pi(1\,000) = -4\,200$, une perte.`],
      correction: [[r`Point critique.`, r`\Pi'(Q) = -0{,}02Q + 6 = 0 \iff Q = 300`], [r`$\Pi$ est concave : maximum global.`, r`\Pi''(Q) = -0{,}02 < 0`], [r`Profit maximal.`, r`\Pi(300) = -900 + 1\,800 - 200 = 700`]] },
    { id: 'ec2', notion: 'eco', enonce: r`Le profit est $\Pi(Q) = -0{,}01Q^2 + 6Q - 200$ (en milliers d'euros), maximal en $Q = 300$, où il vaut 700. Le coût fixe passe de 200 à 300. La nouvelle quantité optimale et le nouveau profit maximal sont :`, choix: [r`$Q = 300$ et 600 milliers d'euros`, r`$Q = 300$ et 700 milliers d'euros`, r`$Q = 200$ et 500 milliers d'euros`], bonne: 0,
      pourquoi: [r`Le coût fixe est une constante : il disparaît en dérivant. $\Pi'(Q) = -0{,}02Q + 6$ ne change pas, l'optimum reste $Q = 300$ ; le profit baisse juste de 100.`, r`La quantité est bonne, mais la valeur a changé : $\Pi(300) = -900 + 1\,800 - 300 = 600$.`, r`Intuition trompeuse : un coût fixe plus élevé ne change pas la quantité optimale, car il ne dépend pas de $Q$. $\Pi'(300) = 0$ reste vrai.`],
      correction: [[r`Nouveau profit.`, r`\Pi(Q) = -0{,}01Q^{2} + 6Q - 300`], [r`La dérivée est la même qu'avant.`, r`\Pi'(Q) = -0{,}02Q + 6 = 0 \iff Q = 300`], [r`Nouvelle valeur.`, r`\Pi(300) = -900 + 1\,800 - 300 = 600`]] },
    { id: 'ec3', notion: 'eco', enonce: r`Le coût moyen est $M(x) = 0{,}5x + 20 + \dfrac{300}{x}$ pour $x > 0$. Sa dérivée est :`, choix: [r`$M'(x) = 0{,}5 - \dfrac{300}{x^{2}}$`, r`$M'(x) = 0{,}5 + \dfrac{300}{x^{2}}$`, r`$M'(x) = 0{,}5 - \dfrac{300}{x}$`], bonne: 0,
      pourquoi: [r`La dérivée de $\dfrac{1}{x}$ est $-\dfrac{1}{x^2}$, et la constante 20 disparaît.`, r`Il manque le signe moins : $\left(\dfrac1x\right)' = -\dfrac{1}{x^2}$.`, r`Le dénominateur passe au carré : $\left(\dfrac1x\right)' = -\dfrac{1}{x^2}$.`] },
    { id: 'ec4', notion: 'eco', enonce: r`Le coût moyen $M(x) = 0{,}5x + 20 + \dfrac{300}{x}$ ($x > 0$) est minimal pour :`, choix: [r`$x = \sqrt{600} \approx 24{,}5$`, r`$x = 600$`, r`$x = \sqrt{150} \approx 12{,}2$`], bonne: 0,
      pourquoi: [r`$M'(x) = 0$ donne $x^2 = \dfrac{300}{0{,}5} = 600$, et $M$ est convexe.`, r`600 est la valeur de $x^2$. Il reste à prendre la racine carrée.`, r`$0{,}5 = \dfrac{300}{x^2}$ donne $x^2 = \dfrac{300}{0{,}5} = 600$. Tu as multiplié par 0,5 au lieu de diviser.`],
      correction: [[r`On dérive.`, r`M'(x) = 0{,}5 - \dfrac{300}{x^{2}}`], [r`Point critique.`, r`0{,}5 = \dfrac{300}{x^{2}} \iff x^{2} = 600 \iff x = \sqrt{600}`], [r`$M$ est strictement convexe : minimum global.`, r`M''(x) = \dfrac{600}{x^{3}} > 0`]] },
    { id: 'ec5', notion: 'eco', enonce: r`Le coût moyen $M(x) = 0{,}5x + 20 + \dfrac{300}{x}$ est minimal en $x = \sqrt{600}$. Sa valeur minimale est d'environ :`, choix: [`44,49`, `24,49`, `32,25`], bonne: 0,
      pourquoi: [r`$M(\sqrt{600}) = 0{,}5\sqrt{600} + 20 + \dfrac{300}{\sqrt{600}} = 20 + \sqrt{600} \approx 44{,}49$.`, r`C'est $\sqrt{600}$ : tu as oublié d'ajouter 20.`, r`C'est $0{,}5\sqrt{600} + 20$ : tu as oublié le terme $\dfrac{300}{\sqrt{600}} \approx 12{,}25$.`] },
    { id: 'ec6', notion: 'eco', enonce: r`Le coût total est $C(x) = x^2 + 10x + 400$ (en euros). Au minimum du coût moyen, le coût marginal vaut :`, choix: [r`50 €, comme le coût moyen minimal`, r`0 €, car on est au minimum`, r`30 €`], bonne: 0,
      pourquoi: [r`$M(x) = x + 10 + \dfrac{400}{x}$ est minimal en $x = 20$, où $M(20) = 50$, et $C'(20) = 2 \times 20 + 10 = 50$. Au minimum du coût moyen, coût marginal = coût moyen.`, r`C'est $M'$ qui s'annule au minimum du coût moyen, pas $C'$. Le coût marginal $C'(x) = 2x + 10$ est positif.`, r`Tu as dérivé $x^2$ en $x$ : $C'(x) = 2x + 10$, qui vaut 50 en $x = 20$.`],
      correction: [[r`Coût moyen.`, r`M(x) = x + 10 + \dfrac{400}{x}`], [r`Minimum.`, r`M'(x) = 1 - \dfrac{400}{x^{2}} = 0 \iff x = 20`], [r`Coût moyen et coût marginal en 20.`, r`M(20) = 20 + 10 + 20 = 50 \qquad C'(20) = 2 \times 20 + 10 = 50`]] },
    { id: 'ec7', notion: 'eco', enonce: r`Avec $C(Q) = Q^3 - 6Q^2 + 20Q + 32$ et $M(Q) = \dfrac{C(Q)}{Q}$, on rappelle que $M'(Q) = \dfrac{C'(Q) - M(Q)}{Q}$. En $Q = 2$ :`, choix: [r`$M(2) = 28$ et $C'(2) = 8$ : le coût moyen diminue encore`, r`$M(2) = 28$ et $C'(2) = 8$ : le coût moyen augmente`, r`$M(2) = 56$ et $C'(2) = 8$ : le coût moyen diminue encore`], bonne: 0,
      pourquoi: [r`$M(2) = 4 - 12 + 20 + 16 = 28$ et $C'(2) = 12 - 24 + 20 = 8$. Comme $C'(2) < M(2)$, $M'(2) < 0$ : produire plus fait baisser le coût moyen.`, r`Les nombres sont justes, mais la règle est inversée : $M' = \dfrac{C' - M}{Q}$ est négatif quand $C' < M$. Une unité qui coûte moins que la moyenne fait baisser la moyenne.`, r`56, c'est $C(2)$, le coût total. Le coût moyen s'obtient en divisant par $Q = 2$ : $M(2) = 28$.`],
      correction: [[r`Coût moyen en 2.`, r`M(2) = \dfrac{C(2)}{2} = \dfrac{8 - 24 + 40 + 32}{2} = 28`], [r`Coût marginal en 2.`, r`C'(Q) = 3Q^{2} - 12Q + 20 \qquad C'(2) = 8`], [r`Signe de $M'(2)$.`, r`M'(2) = \dfrac{8 - 28}{2} = -10 < 0`]] },
    { id: 'ec8', notion: 'eco', enonce: r`Pour $M(Q) = Q^2 - 6Q + 20 + \dfrac{32}{Q}$ ($Q > 0$), on a $M'(Q) = \dfrac{2(Q-4)(Q^2+Q+4)}{Q^2}$. Le coût moyen minimal est :`, choix: [r`20, atteint en $Q = 4$`, r`environ 21,67, atteint en $Q = 3$`, r`80, atteint en $Q = 4$`], bonne: 0,
      pourquoi: [r`$Q^2 + Q + 4 > 0$ et $Q^2 > 0$ : $M'$ a le signe de $Q - 4$. Minimum global en 4 : $M(4) = 16 - 24 + 20 + 8 = 20$.`, r`$Q = 3$ minimise seulement $Q^2 - 6Q$ : tu as oublié le terme $\dfrac{32}{Q}$. Le point critique est la racine de $M'$, soit $Q = 4$.`, r`80 est le coût <b>total</b> $C(4)$. Le coût moyen est $\dfrac{80}{4} = 20$.`],
      correction: [[r`Signe de $M'$ : seul le facteur $Q - 4$ peut changer de signe.`, r`M' < 0 \text{ sur } ]0\,;4[ \qquad M' > 0 \text{ sur } ]4\,;+\infty[`], [r`Valeur du minimum.`, r`M(4) = 16 - 24 + 20 + \dfrac{32}{4} = 20`]] },
    { id: 'ec9', notion: 'eco', enonce: r`Avec $C(Q) = Q^3 - 6Q^2 + 20Q + 32$, le coût moyen est minimal en $Q = 4$. L'entreprise passe à $Q = 6$. On calcule $C'(6)$ et $M(6)$ :`, choix: [r`$C'(6) = 56 > M(6) \approx 25{,}3$ : le coût moyen remonte`, r`$C'(6) = 56 > M(6) \approx 25{,}3$ : le coût moyen baisse encore, les coûts fixes étant mieux répartis`, r`$C'(6) = 92 > M(6) \approx 25{,}3$ : le coût moyen remonte`], bonne: 0,
      pourquoi: [r`$C'(6) = 108 - 72 + 20 = 56$ et $M(6) = 36 - 36 + 20 + \frac{32}{6} \approx 25{,}3$. L'unité en plus coûte plus que la moyenne : la moyenne monte.`, r`Les calculs sont justes, mais la conclusion non : $M' = \dfrac{C' - M}{Q} > 0$ quand $C' > M$. Au-delà de $Q = 4$, le coût moyen augmente.`, r`Erreur de dérivation : la dérivée de $-6Q^2$ est $-12Q$, pas $-6Q$. $C'(6) = 3 \times 36 - 12 \times 6 + 20 = 56$.`],
      correction: [[r`Coût marginal.`, r`C'(6) = 3 \times 36 - 12 \times 6 + 20 = 56`], [r`Coût moyen.`, r`M(6) = 36 - 36 + 20 + \dfrac{32}{6} \approx 25{,}33`], [r`Comparaison.`, r`C'(6) > M(6) \;\Longrightarrow\; M'(6) > 0`]] },
    { id: 'ec10', notion: 'eco', enonce: r`Un monopole vend $q$ milliers d'unités au prix $p(q) = 30 - 0{,}5q$. Son coût total est $C(q) = 0{,}25q^2 + 6q + 40$. Son profit est :`, choix: [r`$\Pi(q) = -0{,}75q^2 + 24q - 40$`, r`$\Pi(q) = -0{,}25q^2 + 24q - 40$`, r`$\Pi(q) = -0{,}75q^2 + 36q + 40$`], bonne: 0,
      pourquoi: [r`$R(q) = 30q - 0{,}5q^2$, puis $\Pi = R - C$ : $-0{,}5 - 0{,}25 = -0{,}75$, $30 - 6 = 24$.`, r`Tu as calculé $-0{,}5 + 0{,}25$. Le coût se soustrait : $-0{,}5q^2 - 0{,}25q^2 = -0{,}75q^2$.`, r`Tu as soustrait seulement le premier terme du coût. Le signe moins s'applique à chaque terme : $30q - 6q = 24q$ et le coût fixe donne $-40$.`],
      correction: [[r`Recette = prix $\times$ quantité.`, r`R(q) = (30 - 0{,}5q)\,q = 30q - 0{,}5q^{2}`], [r`Profit = recette $-$ coût.`, r`\Pi(q) = 30q - 0{,}5q^{2} - (0{,}25q^{2} + 6q + 40)`], [r`On regroupe.`, r`\Pi(q) = -0{,}75q^{2} + 24q - 40`]] },
    { id: 'ec11', notion: 'eco', enonce: r`Le profit d'un monopole est $\Pi(q) = -0{,}75q^2 + 24q - 40$ pour $q \in [0\,;60]$ (recette $R(q) = 30q - 0{,}5q^2$). La quantité qui maximise le profit est :`, choix: [r`$q^* = 16$`, r`$q^* = 30$`, r`$q^* = 32$`], bonne: 0,
      pourquoi: [r`$\Pi'(q) = -1{,}5q + 24 = 0$ donne $q = 16$, et $\Pi'' = -1{,}5 < 0$.`, r`$q = 30$ maximise la <b>recette</b> ($R'(q) = 30 - q = 0$). Il faut maximiser le profit, coût compris.`, r`Tu as résolu $-0{,}75q + 24 = 0$. La dérivée de $-0{,}75q^2$ est $-1{,}5q$.`],
      correction: [[r`Point critique.`, r`\Pi'(q) = -1{,}5q + 24 = 0 \iff q^{*} = 16`], [r`$\Pi$ concave : maximum global sur $[0\,;60]$.`, r`\Pi''(q) = -1{,}5 < 0`]] },
    { id: 'ec12', notion: 'eco', enonce: r`Pour ce monopole ($p(q) = 30 - 0{,}5q$, $\Pi(q) = -0{,}75q^2 + 24q - 40$, optimum $q^* = 16$), le profit maximal et le prix correspondant sont :`, choix: [`152 milliers d'euros, au prix de 22 €`, `152 milliers d'euros, au prix de 30 €`, `192 milliers d'euros, au prix de 22 €`], bonne: 0,
      pourquoi: [r`$\Pi(16) = -192 + 384 - 40 = 152$ et $p(16) = 30 - 8 = 22$.`, r`30 € est le prix pour $q = 0$. Pour $q = 16$ : $p(16) = 30 - 0{,}5 \times 16 = 22$.`, r`Tu as oublié le coût fixe : $-192 + 384 = 192$, puis on retire 40.`] },
    { id: 'ec13', notion: 'eco', enonce: r`Pour le monopole, $R'(q) = 30 - q$ et $C'(q) = 0{,}5q + 6$, avec un prix $p(q) = 30 - 0{,}5q$. Où la recette marginale égale-t-elle le coût marginal, et combien vaut-elle alors ?`, choix: [r`en $q = 16$ ; elle vaut 14`, r`en $q = 30$ ; elle vaut 0`, r`en $q = 16$ ; elle vaut 22`], bonne: 0,
      pourquoi: [r`$30 - q = 0{,}5q + 6 \iff 1{,}5q = 24 \iff q = 16$, et $R'(16) = C'(16) = 14$.`, r`$q = 30$ annule la recette marginale : c'est le maximum de la <b>recette</b>, pas celui du profit. Il faut $R' = C'$.`, r`22 € est le <b>prix</b> $p(16)$. La recette marginale $R'(16) = 14$ est plus basse que le prix : vendre une unité de plus oblige à baisser le prix de toutes.`],
      correction: [[r`Condition $R' = C'$.`, r`30 - q = 0{,}5q + 6 \iff 1{,}5q = 24 \iff q = 16`], [r`Valeur commune.`, r`R'(16) = 14 \qquad C'(16) = 14`]] },
    { id: 'ec14', notion: 'eco', enonce: r`Le monopole ($\Pi(q) = -0{,}75q^2 + 24q - 40$, $p(q) = 30 - 0{,}5q$) ne peut produire que $q \in [0\,;12]$. La solution optimale est :`, choix: [r`$q = 12$, profit de 140 milliers d'euros, prix de 24 €`, r`$q = 16$, profit de 152 milliers d'euros, prix de 22 €`, r`$q = 0$, profit de $-40$ milliers d'euros, prix de 30 €`], bonne: 0,
      pourquoi: [r`Le point critique 16 est hors de $[0\,;12]$. Candidats : $\Pi(0) = -40$ et $\Pi(12) = 140$.`, r`$q = 16$ dépasse la capacité de 12 : ce n'est plus un candidat.`, r`C'est l'autre extrémité, mais elle donne le plus <b>petit</b> profit : $\Pi(0) = -40 < \Pi(12) = 140$.`],
      correction: [[r`Le point critique $q = 16$ est hors de l'intervalle : il ne reste que les extrémités.`, r`\Pi(0) = -40 \qquad \Pi(12) = -108 + 288 - 40 = 140`], [r`Quantité optimale : $q = 12$. Prix.`, r`p(12) = 30 - 6 = 24`]] },
    { id: 'ec15', notion: 'eco', enonce: r`Le monopole ($\Pi(q) = -0{,}75q^2 + 24q - 40$) était limité à $q \le 12$, avec un profit de 140. Sa capacité passe à $q \le 20$. Son nouveau profit maximal est :`, choix: [r`152, en produisant $q = 16$`, r`140, en produisant $q = 20$`, r`188, car $\Pi'(12) = 6$ par millier d'unités en plus`], bonne: 0,
      pourquoi: [r`Le point critique $q = 16$ est maintenant dans $[0\,;20]$ et $\Pi$ est concave : c'est l'optimum, $\Pi(16) = 152$.`, r`Rien n'oblige à produire au maximum de la capacité : $\Pi(20) = 140 < \Pi(16) = 152$.`, r`Tu as prolongé la pente de $q = 12$ sur 8 milliers d'unités. Mais $\Pi'$ diminue ($\Pi$ concave) et s'annule en 16 : le gain réel n'est que de 12.`],
      correction: [[r`Point critique.`, r`\Pi'(q) = -1{,}5q + 24 = 0 \iff q = 16 \in [0\,;20]`], [r`$\Pi$ est concave : maximum global.`, r`\Pi(16) = -192 + 384 - 40 = 152`], [r`Comparaison avec la borne.`, r`\Pi(20) = -300 + 480 - 40 = 140`]] },
    { id: 'ecg1', notion: 'eco', gen: () => {
      let a, Qs, c; do { a = tirer([.01, .02, .05, .1, .5, 1, 2]); Qs = tirer([20, 30, 40, 50, 60, 80, 100, 150, 200]); c = tirer([50, 100, 200, 500]); } while (a * Qs * Qs <= c); // profit maximal positif
      const b = 2 * a * Qs;
      return { enonce: r`Le profit d'une entreprise, en milliers d'euros, est $\Pi(Q) = ${poly([[-a, 2], [b, 1], [-c, 0]], 'Q')}$, où $Q$ est la quantité produite. La quantité qui maximise le profit est :`,
        choix: [`$Q = ${fr(Qs)}$`, `$Q = ${fr(2 * Qs)}$`, `$Q = ${fr(Qs / 2)}$`], bonne: 0,
        pourquoi: [r`$\Pi'(Q) = ${poly([[-2 * a, 1], [b, 0]], 'Q')} = 0$ donne $Q = ${fr(Qs)}$, et $\Pi$ est concave.`,
          r`Tu as oublié le 2 en dérivant : la dérivée de $${poly([[-a, 2]], 'Q')}$ est $${poly([[-2 * a, 1]], 'Q')}$.`,
          r`Vérifie la division : $\dfrac{${fr(b)}}{${fr(2 * a)}} = ${fr(Qs)}$.`],
        correction: [[r`On dérive.`, r`\Pi'(Q) = ${poly([[-2 * a, 1], [b, 0]], 'Q')}`], [r`Point critique.`, r`\Pi'(Q) = 0 \iff Q = \dfrac{${fr(b)}}{${fr(2 * a)}} = ${fr(Qs)}`], [r`$\Pi$ est concave : c'est le maximum global.`, r`\Pi''(Q) = ${fr(-2 * a)} < 0`], [r`Profit maximal, en milliers d'euros.`, r`\Pi(${fr(Qs)}) = ${fr(a * Qs * Qs - c)}`]] };
    } },
    { id: 'ecg2', notion: 'eco', gen: () => {
      let A, c; const B = tirer([.5, 1, 2]), F = tirer([10, 20, 40, 50]);
      do { A = tirer([20, 30, 40, 50, 60]); c = tirer([4, 6, 8, 10, 12]); } while (A === 2 * c || (A - c) ** 2 / (4 * B) <= F); // trois réponses distinctes, profit maximal positif
      const q = (A - c) / (2 * B), Bq = B === 1 ? 'q' : `${fr(B)}q`;
      return { enonce: r`Un monopole vend $q$ milliers d'unités au prix unitaire $p(q) = ${A} - ${Bq}$ (en euros). Son coût total, en milliers d'euros, est $C(q) = ${c}q + ${F}$. La quantité qui maximise son profit est :`,
        choix: [`$q = ${fr(q)}$`, `$q = ${fr(A / (2 * B))}$`, `$q = ${fr((A - c) / B)}$`], bonne: 0,
        pourquoi: [r`$\Pi(q) = ${poly([[-B, 2], [A - c, 1], [-F, 0]], 'q')}$, et $\Pi'(q) = 0$ donne $q = ${fr(q)}$.`,
          r`Tu as maximisé la <b>recette</b> ($R'(q) = 0$) en oubliant le coût. C'est le profit $\Pi = R - C$ qu'il faut dériver.`,
          r`Tu as oublié le 2 en dérivant : la dérivée de $${poly([[-B, 2]], 'q')}$ est $${poly([[-2 * B, 1]], 'q')}$.`],
        correction: [[r`Recette = prix $\times$ quantité.`, r`R(q) = ${poly([[A, 1], [-B, 2]], 'q')}`], [r`Profit = recette $-$ coût.`, r`\Pi(q) = ${poly([[-B, 2], [A - c, 1], [-F, 0]], 'q')}`], [r`Point critique.`, r`\Pi'(q) = ${poly([[-2 * B, 1], [A - c, 0]], 'q')} = 0 \iff q = ${fr(q)}`], [r`$\Pi$ est concave : c'est le maximum global.`, r`\Pi''(q) = ${fr(-2 * B)} < 0`]] };
    } },
    { id: 'ecg3', notion: 'eco', gen: () => {
      const a = tirer([.5, 1, 2]), k = tirer([4, 5, 6, 8, 10, 20]), b = tirer([5, 10, 20, 30]), F = a * k * k, ax = a === 1 ? 'x' : `${fr(a)}x`;
      return { enonce: r`Le coût total de production de $x$ unités est $C(x) = ${poly([[a, 2], [b, 1], [F, 0]])}$ (en euros), pour $x > 0$. Le coût moyen minimal vaut :`,
        choix: [`$${fr(2 * a * k + b)}$ € par unité`, `$${fr(a * k + b)}$ € par unité`, `$${fr(2 * a * k * k + b * k)}$ € par unité`], bonne: 0,
        pourquoi: [r`Le coût moyen $M(x) = ${ax} + ${b} + \dfrac{${fr(F)}}{x}$ est minimal en $x = ${k}$, où il vaut $${fr(a * k)} + ${b} + ${fr(a * k)} = ${fr(2 * a * k + b)}$.`,
          r`Tu as oublié le terme $\dfrac{${fr(F)}}{x}$ : en $x = ${k}$ il vaut encore $${fr(a * k)}$.`,
          r`C'est le coût <b>total</b> $C(${k})$. Le coût moyen s'obtient en divisant par ${k}.`],
        correction: [[r`Coût moyen : on divise chaque terme par $x$.`, r`M(x) = ${ax} + ${b} + \dfrac{${fr(F)}}{x}`], [r`Point critique (avec $x > 0$).`, r`M'(x) = ${fr(a)} - \dfrac{${fr(F)}}{x^{2}} = 0 \iff x^{2} = ${fr(k * k)} \iff x = ${k}`], [r`$M$ est convexe : minimum global.`, r`M''(x) = \dfrac{${fr(2 * F)}}{x^{3}} > 0`], [r`Valeur du minimum.`, r`M(${k}) = ${fr(a * k)} + ${b} + \dfrac{${fr(F)}}{${k}} = ${fr(2 * a * k + b)}`]] };
    } },
    { id: 'ecg4', notion: 'eco', gen: () => {
      let a, qs, c, K, b, P;
      do { a = tirer([.5, 1, 2]); qs = tirer([10, 12, 16, 20, 24, 30]); c = tirer([20, 40, 50]); K = qs + tirer([-8, -6, -4, -2, 3, 5, 9]); b = 2 * a * qs; P = q => -a * q * q + b * q - c; } while (P(Math.min(K, qs)) <= 0); // profit optimal positif
      const serre = K < qs, d = poly([[-2 * a, 1], [b, 0]], 'q');
      return { enonce: r`Le profit d'une entreprise est $\Pi(q) = ${poly([[-a, 2], [b, 1], [-c, 0]], 'q')}$, où $q$ est la quantité produite. Sa capacité de production impose $q \in [0\,;${K}]$. La quantité qui maximise le profit est :`,
        choix: [`$q = ${qs}$`, `$q = ${K}$`, `$q = ${2 * qs}$`], bonne: serre ? 1 : 0,
        pourquoi: [serre ? r`$q = ${qs}$ annule bien $\Pi'$, mais il dépasse la capacité ${K} : ce n'est pas un candidat.` : r`$\Pi'(q) = ${d} = 0$ donne $q = ${qs}$, qui est dans $[0\,;${K}]$, et $\Pi$ est concave.`,
          serre ? r`Sur $[0\,;${K}]$, $\Pi'(q) = ${d} > 0$ : le profit augmente avec $q$, on produit le maximum autorisé.` : r`La capacité n'est pas contraignante ici : au-delà de $q = ${qs}$, $\Pi'(q) < 0$ et le profit baisse.`,
          r`Tu as oublié le 2 en dérivant : la dérivée de $${poly([[-a, 2]], 'q')}$ est $${poly([[-2 * a, 1]], 'q')}$.`],
        correction: serre
          ? [[r`Point critique.`, r`\Pi'(q) = ${d} = 0 \iff q = ${qs}`], [r`Il est hors de $[0\,;${K}]$ : les seuls candidats sont les extrémités.`, r`\Pi(0) = ${fr(P(0))} \qquad \Pi(${K}) = ${fr(P(K))}`], [r`Le plus grand profit est à la capacité maximale.`, r`q = ${K}`]]
          : [[r`Point critique.`, r`\Pi'(q) = ${d} = 0 \iff q = ${qs}`], [r`Il est à l'intérieur de $[0\,;${K}]$ et $\Pi$ est concave : c'est le maximum global.`, r`\Pi''(q) = ${fr(-2 * a)} < 0`], [r`Profit maximal.`, r`\Pi(${qs}) = ${fr(P(qs))}`]] };
    } },

    // Questions de cours (ajout du 2 décembre)
    // Étudier une fonction
    { id: 'ket1', notion: 'etude', enonce: r`D'après le cours (Proposition 5.1), une valeur $x_0$ est exclue du domaine de définition si elle rend :`, choix: [r`négatif ou nul l'argument d'un logarithme`, r`nulle l'expression sous une racine carrée`, r`nul un numérateur`], bonne: 0,
      pourquoi: [r`$\ln(u)$ exige $u > 0$ strictement. Exemple : $\ln(3 - x)$ exige $x < 3$.`, r`Sous une racine carrée, zéro est autorisé ($\sqrt{0} = 0$) : seul le <b>négatif</b> est interdit. $\sqrt{9 - x^2}$ exige $9 - x^2 \ge 0$.`, r`Un numérateur nul donne simplement 0. C'est le <b>dénominateur</b> qui ne doit pas s'annuler.`] },
    { id: 'ket2', notion: 'etude', enonce: r`$f$ est <b>impaire</b>. Sur $[0\,;+\infty[$, elle croît sur $[0\,;2]$ puis décroît, avec $f(2) = 3$. Sur $]-\infty\,;0]$ :`, choix: [r`$f$ décroît sur $]-\infty\,;-2]$, croît sur $[-2\,;0]$ : minimum local $-3$ en $-2$`, r`$f$ croît sur $]-\infty\,;-2]$, décroît sur $[-2\,;0]$ : maximum local 3 en $-2$`, r`$f$ décroît sur $]-\infty\,;-2]$, croît sur $[-2\,;0]$ : minimum local 3 en $-2$`], bonne: 0,
      pourquoi: [r`Symétrie de centre $O$ : le sommet $(2\,;3)$ devient le creux $(-2\,;-3)$, et une fonction impaire garde le même sens de variation sur $[-2\,;0]$ que sur $[0\,;2]$.`, r`C'est ce que donnerait une fonction <b>paire</b> (miroir par rapport à l'axe des ordonnées). Pour une fonction impaire, $f(-2) = -f(2) = -3$.`, r`Le sens de variation est bon, mais la valeur change de signe : $f(-2) = -f(2) = -3$.`] },
    { id: 'ket3', notion: 'etude', enonce: r`Si $f(a - h) = -f(a + h)$ pour tout $h$, alors la courbe de $f$ est symétrique par rapport :`, choix: [r`au point $(a\,;0)$`, r`à la droite verticale $x = a$`, r`à la droite horizontale $y = a$`], bonne: 0,
      pourquoi: [r`À égale distance de $a$, les hauteurs sont opposées : c'est une symétrie centrale, de centre $(a\,;0)$.`, r`La droite $x = a$ correspond à $f(a - h) = f(a + h)$, <b>sans</b> le signe moins.`, r`$a$ est une abscisse. Avec le signe moins, la symétrie est centrale : son centre est le point $(a\,;0)$.`] },

    // Limites et asymptotes
    { id: 'kas1', notion: 'asymptotes', enonce: r`On sait que $\displaystyle\lim_{x \to -\infty} f(x) = 0$ et $\displaystyle\lim_{x \to +\infty} f(x) = 2$. D'après la définition du cours, la courbe de $f$ admet :`, choix: [r`deux asymptotes horizontales : $y = 0$ en $-\infty$ et $y = 2$ en $+\infty$`, r`une seule asymptote horizontale, $y = 2$ : une limite nulle ne donne pas d'asymptote`, r`aucune asymptote horizontale, car les deux limites ne sont pas égales`], bonne: 0,
      pourquoi: [r`Définition 5.1 : chaque limite <b>finie</b>, en $+\infty$ ou en $-\infty$, donne une asymptote horizontale. Ici il y en a deux, une de chaque côté (c'est le cas de $f(x) = \dfrac{2e^{x}}{e^{x} + 1}$).`, r`0 est un réel comme un autre : une limite nulle en $-\infty$ donne l'asymptote horizontale $y = 0$, c'est-à-dire l'axe des abscisses.`, r`La définition se lit côté par côté : rien n'oblige les limites en $-\infty$ et en $+\infty$ à être égales. Chacune donne sa propre asymptote.`],
      correction: [[r`En $-\infty$ : la limite est finie.`, r`\lim_{x \to -\infty} f(x) = 0 \;\Longrightarrow\; y = 0`], [r`En $+\infty$ : la limite est finie.`, r`\lim_{x \to +\infty} f(x) = 2 \;\Longrightarrow\; y = 2`]] },
    { id: 'kas2', notion: 'asymptotes', enonce: r`Par définition, la droite $y = ax + b$ est asymptote oblique à la courbe de $f$ lorsque :`, choix: [r`$\displaystyle\lim_{x \to \pm\infty} \big[f(x) - (ax + b)\big] = 0$`, r`$\displaystyle\lim_{x \to \pm\infty} f(x) = 0$`, r`$f(x) = ax + b$ pour au moins une valeur de $x$`], bonne: 0,
      pourquoi: [r`Définition 5.1 : l'écart entre la courbe et la droite tend vers 0 à l'infini.`, r`Ça, c'est une asymptote <b>horizontale</b> d'équation $y = 0$.`, r`Cela dit seulement que la courbe coupe la droite en un point. Une asymptote se joue à l'infini.`] },
    { id: 'kas3', notion: 'asymptotes', enonce: r`La courbe de $f(x) = x + 2 - \dfrac{1}{x^2}$ admet l'asymptote oblique $y = x + 2$. Elle est :`, choix: [r`au-dessous de l'asymptote pour tout $x \neq 0$`, r`au-dessus pour $x < 0$, au-dessous pour $x > 0$`, r`au-dessus de l'asymptote pour tout $x \neq 0$, puisque l'écart tend vers 0`], bonne: 0,
      pourquoi: [r`L'écart $f(x) - (x + 2) = -\dfrac{1}{x^2}$ est toujours strictement négatif.`, r`Ce serait le cas pour $-\dfrac{1}{x}$. Ici le dénominateur est un carré, toujours positif : l'écart garde le même signe des deux côtés.`, r`Tendre vers 0 ne dit rien du côté : c'est le <b>signe</b> de l'écart qui compte, et $-\dfrac{1}{x^2} < 0$.`] },
    { id: 'kas4', notion: 'asymptotes', enonce: r`La droite $x = x_0$ est une asymptote verticale dès que $f(x)$ tend vers $+\infty$ ou $-\infty$ quand $x \to x_0$ :`, choix: [r`même si cela n'arrive que d'un seul côté (à gauche ou à droite)`, r`seulement si cela arrive des deux côtés à la fois`, r`seulement si les limites à gauche et à droite sont égales`], bonne: 0,
      pourquoi: [r`La Définition 5.1 le précise : « éventuellement seulement à gauche ou à droite ».`, r`Un seul côté suffit pour que la courbe longe la droite verticale.`, r`Pour $x + \dfrac{1}{x-2}$, la limite en 2 est $+\infty$ à droite et $-\infty$ à gauche : $x = 2$ est quand même une asymptote verticale.`] },

    // Concave ou convexe
    { id: 'kcc1', notion: 'concavite', enonce: r`D'après la définition du cours, $f$ est concave sur $I$ si, pour tous $a, b \in I$ et tout $\alpha \in [0\,;1]$ :`, choix: [r`$f\big(\alpha a + (1-\alpha)b\big) \ge \alpha f(a) + (1-\alpha)f(b)$`, r`$f\big(\alpha a + (1-\alpha)b\big) \le \alpha f(a) + (1-\alpha)f(b)$`, r`$f\big(\alpha a + (1-\alpha)b\big) \ge f(a) + f(b)$`], bonne: 0,
      pourquoi: [r`À gauche, la hauteur du graphe ; à droite, la hauteur de la corde. Concave : le graphe est au-dessus de la corde.`, r`Avec $\le$, le graphe est sous la corde : c'est la définition de <b>convexe</b>.`, r`Il manque les poids $\alpha$ et $1-\alpha$ : on compare le graphe à la corde, c'est-à-dire à la moyenne pondérée $\alpha f(a) + (1-\alpha)f(b)$, pas à la somme $f(a) + f(b)$.`] },
    { id: 'kcc2', notion: 'concavite', enonce: r`La proposition « $f$ concave sur $I \iff f''(x) \le 0$ pour tout $x \in I$ » suppose que $f$ est :`, choix: [r`deux fois dérivable sur un intervalle ouvert $I$`, r`continue sur un intervalle fermé borné $[a\,;b]$`, r`dérivable une seule fois sur $I$`], bonne: 0,
      pourquoi: [r`Proposition 5.4 : il faut que $f''$ existe sur $I$ pour pouvoir étudier son signe.`, r`C'est l'hypothèse du théorème de Weierstrass, qui parle d'existence d'extrema, pas de concavité.`, r`Avec une seule dérivée, $f''$ n'existe pas forcément : le critère ne peut pas s'écrire.`] },
    { id: 'kcc3', notion: 'concavite', enonce: r`Le coût total $C$ d'une entreprise est convexe, sans coût fixe ($C(0) = 0$), et $C(10) = 500$. Que peut-on affirmer sur $C(5)$ ?`, choix: [r`$C(5) \le 250$`, r`$C(5) \ge 250$`, r`$C(5) = 250$`], bonne: 0,
      pourquoi: [r`5 est le milieu de 0 et 10. Pour une fonction convexe, la corde est au-dessus du graphe : $C(5) \le \frac12 C(0) + \frac12 C(10) = 250$.`, r`C'est l'inégalité d'une fonction <b>concave</b>. Une fonction convexe est en coupe : sa courbe passe sous ses cordes.`, r`L'égalité vaudrait pour un coût proportionnel (une droite). Exemple convexe : $C(q) = 5q^2$ donne $C(5) = 125 < 250$.`],
      correction: [[r`5 est la moyenne de 0 et 10.`, r`5 = \tfrac12 \times 0 + \tfrac12 \times 10`], [r`Définition de la convexité avec $\alpha = \frac12$.`, r`C(5) \le \tfrac12\,C(0) + \tfrac12\,C(10) = 250`]] },
    { id: 'kcc4', notion: 'concavite', enonce: r`Parmi ces fonctions, laquelle est strictement convexe sur tout son domaine de définition ?`, choix: [r`$e^{x}$`, r`$\ln(x)$`, r`$x^{3}$`], bonne: 0,
      pourquoi: [r`$f''(x) = e^{x} > 0$ sur $\mathbb{R}$ (Exemple 5.5).`, r`$f''(x) = -\dfrac{1}{x^2} < 0$ : $\ln$ est strictement <b>concave</b> sur $]0\,;+\infty[$.`, r`$f''(x) = 6x$ change de signe : $x^3$ est concave sur $\mathbb{R}_-$, convexe sur $\mathbb{R}_+$, et ni l'un ni l'autre sur $\mathbb{R}$.`] },

    // Extrema locaux et globaux
    { id: 'kex1', notion: 'extrema', enonce: r`Quelle est la définition d'un maximum <b>local</b> de $f$ en $x_0 \in I$ ?`, choix: [r`Il existe $\varepsilon > 0$ tel que $f(x) \le f(x_0)$ pour tout $x \in I\,\cap\,]x_0 - \varepsilon\,;x_0 + \varepsilon[$.`, r`$f(x) \le f(x_0)$ pour tout $x \in I$.`, r`$f'(x_0) = 0$.`], bonne: 0,
      pourquoi: [r`Définition 5.5 : $f(x_0)$ est la plus grande valeur parmi les points <b>voisins</b> de $x_0$.`, r`C'est la définition du maximum <b>global</b>, plus exigeante : on compare à tous les points de $I$, pas seulement aux voisins.`, r`$f'(x_0) = 0$ n'est pas une définition : c'est une condition nécessaire en un point intérieur, et elle ne suffit pas ($x^3$ en 0).`] },
    { id: 'kex2', notion: 'extrema', enonce: r`$f$ est définie sur $[0\,;2]$ et constante, égale à 5. En $x = 1$, $f$ admet :`, choix: [r`à la fois un maximum et un minimum, tous deux non stricts`, r`aucun extremum, car $f'$ ne change pas de signe`, r`un maximum local strict`], bonne: 0,
      pourquoi: [r`$f(x) \le f(1)$ et $f(x) \ge f(1)$ pour tout $x$ : les deux définitions sont vérifiées, mais jamais avec une inégalité stricte.`, r`Le changement de signe de $f'$ est une méthode pour trouver des extrema stricts, pas la définition. Ici $f(x) \le 5 = f(1)$ pour tout $x$ : c'est bien un maximum.`, r`Strict demanderait $f(x) < f(1)$ pour $x \neq 1$. Or $f(x) = f(1)$ partout.`] },
    { id: 'kex3', notion: 'extrema', enonce: r`Le profit est $\Pi(q) = -2(q - 15)^2 + 450$. Quelle phrase est correcte ?`, choix: [r`Le maximum global de $\Pi$ vaut 450 ; il est atteint en $q = 15$, et il est strict`, r`Le maximum global de $\Pi$ vaut 15 ; il est atteint en $q = 450$`, r`Le maximum global de $\Pi$ vaut 450, atteint en $q = 15$, mais il n'est pas strict, car $\Pi(14) = \Pi(16)$`], bonne: 0,
      pourquoi: [r`$-2(q - 15)^2 < 0$ pour tout $q \neq 15$ : $\Pi(q) < 450 = \Pi(15)$. La valeur du maximum est 450, le point où il est atteint est 15, et l'inégalité stricte en fait un maximum strict.`, r`Tu as échangé la valeur et le point : 15 est l'endroit où le carré s'annule (c'est $q$), et 450 est la valeur $\Pi(15)$.`, r`« Strict » compare chaque $q \neq 15$ au point du maximum : il faut $\Pi(q) < \Pi(15)$. Que $\Pi(14)$ et $\Pi(16)$ soient égales entre elles (448) n'y change rien : toutes deux sont sous 450.`] },

    // Condition du premier ordre
    { id: 'kpr1', notion: 'ordre1', enonce: r`Pour qu'un point intérieur $x_0$ soit un extremum local de $f$ (dérivable), la condition $f'(x_0) = 0$ est :`, choix: ['nécessaire, mais pas suffisante', 'suffisante, mais pas nécessaire', 'nécessaire et suffisante'], bonne: 0,
      pourquoi: [r`Extremum local en un point intérieur $\Rightarrow f'(x_0) = 0$ (Proposition 5.5), mais la réciproque est fausse.`, r`C'est l'inverse : tout extremum local intérieur vérifie $f'(x_0) = 0$ (nécessaire), mais $f'(x_0) = 0$ ne garantit rien (pas suffisante).`, r`Elle n'est pas suffisante : $x^3$ vérifie $f'(0) = 0$ sans avoir d'extremum en 0.`] },
    { id: 'kpr2', notion: 'ordre1', enonce: r`La tangente à la courbe de $f$ au point d'abscisse $x_0 = 4$ a pour équation $y = 5$. On en déduit :`, choix: [r`$f'(4) = 0$ et $f(4) = 5$`, r`$f(4) = 0$ et $f'(4) = 5$`, r`$f'(4) = 5$ : la pente de la tangente vaut 5`], bonne: 0,
      pourquoi: [r`La droite $y = 5$ est horizontale : sa pente, $f'(4)$, est nulle. Et la tangente passe par le point de la courbe $(4\,;f(4))$, donc $f(4) = 5$.`, r`Tu as échangé les rôles : 5 est une <b>hauteur</b> (l'ordonnée du point de contact), pas une pente. La droite $y = 5$ ne monte pas : $f'(4) = 0$.`, r`Dans $y = 5$, il n'y a pas de terme en $x$ : la pente est 0, pas 5. Une tangente de pente 5 aurait une équation du type $y = 5x + b$.`],
      correction: [[r`Équation de la tangente en $x_0$.`, r`y = f'(x_0)(x - x_0) + f(x_0)`], [r`On identifie avec $y = 5$ : pas de terme en $x$.`, r`f'(4) = 0 \qquad f(4) = 5`]] },
    { id: 'kpr3', notion: 'ordre1', enonce: r`Soit $f$ dérivable sur $I$ et $f'(x_0) = 0$ en un point intérieur $x_0$. Si $f$ est <b>strictement</b> concave (et pas seulement concave), on sait en plus que le maximum global est :`, choix: [r`unique : il n'est atteint qu'en $x_0$`, r`strictement positif`, r`atteint aussi en une extrémité de $I$`], bonne: 0,
      pourquoi: [r`Proposition 5.6 : maximum global si $f$ est concave, <b>unique</b> si $f$ est strictement concave.`, r`Le signe de la valeur n'a rien à voir : $\ln(x) - x$ est strictement concave et son maximum vaut $-1$.`, r`Au contraire : avec la concavité stricte, aucun autre point ne donne la même valeur.`] },
    { id: 'kpr4', notion: 'ordre1', enonce: r`On sait que $f(2) = 0$, $f'(5) = 0$ et $f''(7) = 0$. Quels points sont à coup sûr des points critiques de $f$ ?`, choix: [r`5 seulement`, r`2 et 5`, r`5 et 7`], bonne: 0,
      pourquoi: [r`Un point critique est un point où $f'$ s'annule. Seul $f'(5) = 0$ est connu ; en 2 et en 7, on ne sait rien de $f'$.`, r`$f(2) = 0$ dit que la courbe <b>coupe l'axe des abscisses</b> en 2, pas que sa tangente y est horizontale. Exemple : $f(x) = x - 2$ s'annule en 2, mais $f'(2) = 1$.`, r`$f''(7) = 0$ concerne la concavité, pas la pente. Exemple : $f(x) = x^3 + x$ vérifie $f''(0) = 0$, mais $f'(0) = 1 \neq 0$.`] },

    // Condition du second ordre
    { id: 'kse1', notion: 'ordre2', enonce: r`Le cours énonce : « si $f$ admet un maximum local en un point intérieur $x_0$, alors $f'(x_0) = 0$ et $f''(x_0) \le 0$ ». C'est une condition :`, choix: ['nécessaire : elle sert à éliminer des candidats', "suffisante : elle sert à conclure qu'il y a un maximum", 'nécessaire et suffisante'], bonne: 0,
      pourquoi: [r`Proposition 5.7 : un point critique où $f'' > 0$ ne peut pas être un maximum.`, r`Elle ne permet pas de conclure : $x^3$ vérifie $f'(0) = 0$ et $f''(0) = 0 \le 0$ sans avoir de maximum. La condition suffisante demande $f''(x_0) < 0$, strictement (Proposition 5.8).`, r`Elle n'est pas suffisante : $x^3$ vérifie $f'(0) = 0$ et $f''(0) \le 0$ sans avoir de maximum en 0.`] },
    { id: 'kse2', notion: 'ordre2', enonce: r`Les fonctions $x^4$, $-x^4$ et $x^3$ vérifient toutes $f'(0) = f''(0) = 0$. En 0, elles admettent respectivement :`, choix: ['un minimum, un maximum, aucun extremum', 'un maximum, un minimum, aucun extremum', 'aucun extremum, toutes les trois'], bonne: 0,
      pourquoi: [r`$x^4 \ge 0$, $-x^4 \le 0$ et $x^3$ change de signe. C'est pour cela qu'on ne peut pas conclure quand $f'(x_0) = f''(x_0) = 0$.`, r`$x^4 \ge 0$ et vaut 0 en 0 : c'est un <b>minimum</b>. C'est $-x^4$ qui a un maximum.`, r`$f''(0) = 0$ ne veut pas dire « pas d'extremum » : cela veut dire que le test ne conclut pas. $x^4$ a bien un minimum en 0.`] },
    { id: 'kse3', notion: 'ordre2', enonce: r`Si $f'(x_0) = 0$ et $f''(x_0) < 0$ en un point intérieur $x_0$, la condition suffisante du 2e ordre garantit un maximum :`, choix: ["local strict, sans garantie qu'il soit global", r`global, puisque $f$ est en chapeau autour de $x_0$`, r`global strict : aucun autre point ne fait mieux que $x_0$`], bonne: 0,
      pourquoi: [r`Le signe de $f''$ en un seul point ne renseigne que sur le voisinage de ce point. Exemple : $x^3 - 3x$ a un maximum local en $-1$ qui n'est pas global.`, r`Pour un maximum global il faut davantage : $f$ concave sur tout l'intervalle, ou la comparaison des points candidats.`, r`Le test au point $x_0$ ne voit que le voisinage : il donne un maximum local strict, pas forcément global.`] },
    { id: 'kse4', notion: 'ordre2', enonce: r`Pour $f(x) = x^3 - x$, un étudiant calcule $f''(1) = 6 > 0$ et conclut : « minimum local strict en $x = 1$ ». A-t-il raison ?`, choix: [r`Non : $f'(1) = 2 \neq 0$, donc 1 n'est pas un point critique et pas un extremum`, r`Oui : $f''(1) > 0$ suffit pour un minimum local strict`, r`Non : il faudrait $f''(1) < 0$ pour un minimum`], bonne: 0,
      pourquoi: [r`Le test de la dérivée seconde ne s'applique qu'en un point où $f'(x_0) = 0$. Ici $f'(1) = 3 - 1 = 2$ : $f$ monte en 1.`, r`Il manque la première condition : $f'(1) = 0$. Comme $f'(1) = 2$, la condition nécessaire exclut tout extremum en 1.`, r`Le signe est bon pour un minimum ($f'' > 0$). Le vrai problème est ailleurs : $f'(1) \neq 0$.`],
      correction: [[r`On vérifie d'abord la condition du premier ordre.`, r`f'(x) = 3x^{2} - 1 \qquad f'(1) = 2 \neq 0`], [r`Les points critiques sont ailleurs.`, r`f'(x) = 0 \iff x = \pm\tfrac{1}{\sqrt3}`]] },

    // Extremum global sur un intervalle
    { id: 'kgl1', notion: 'global', enonce: r`Quel contre-exemple du cours montre que, dans le théorème de Weierstrass, l'intervalle doit être <b>borné</b> ?`, choix: [r`$f(x) = x^2$ sur $[0\,;+\infty[$, qui n'a pas de maximum`, r`$f(x) = x$ sur $]0\,;1[$, qui n'a ni maximum ni minimum`, r`$f(x) = \dfrac{1}{x}$ pour $x \neq 0$ et $f(0) = 0$, sur $[-1\,;1]$, qui n'a pas de maximum`], bonne: 0,
      pourquoi: [r`$[0\,;+\infty[$ est fermé mais pas borné, et $x^2$ y grandit sans limite.`, r`$]0\,;1[$ est borné mais pas fermé : ce contre-exemple montre que l'intervalle doit être <b>fermé</b>.`, r`$[-1\,;1]$ est fermé et borné : ce contre-exemple montre que la fonction doit être <b>continue</b>.`] },
    { id: 'kgl2', notion: 'global', enonce: r`Parmi les points candidats pour un extremum global de $f$ sur $I$, le type 2 regroupe :`, choix: [r`les extrémités de $I$ qui appartiennent à $I$`, r`toutes les bornes de $I$, même celles qui sont exclues`, r`les points intérieurs à $I$ où $f'(x) = 0$`], bonne: 0,
      pourquoi: [r`Définition 5.6. Sur $]-2\,;3]$, seul 3 est un candidat de type 2.`, r`Une borne exclue n'est pas un point de $I$ : $f$ n'y prend aucune valeur, elle ne peut pas y atteindre un extremum.`, r`Ce sont les candidats de type 1.`] },
    { id: 'kgl3', notion: 'global', enonce: r`Raccourci du cours : quand on cherche un <b>maximum</b> global, parmi les points intérieurs où $f'(x) = 0$, on peut ne garder que ceux où :`, choix: [r`$f''(x) \le 0$`, r`$f''(x) \ge 0$`, r`$f''(x) = 0$`], bonne: 0,
      pourquoi: [r`Condition nécessaire du 2e ordre (Proposition 5.7) : en un maximum local intérieur, $f'' \le 0$.`, r`$f'' \ge 0$, c'est le tri à faire quand on cherche un <b>minimum</b>.`, r`Trop restrictif : on écarterait tous les points où $f'' < 0$, qui sont justement des maxima locaux.`] },
    { id: 'kgl4', notion: 'global', enonce: r`Le théorème de Weierstrass affirme qu'une fonction continue sur $[a\,;b]$ admet un maximum et un minimum globaux. Indique-t-il où ils sont atteints ?`, choix: [r`Non : il reste à les localiser, avec la méthode des points candidats.`, r`Oui : toujours aux extrémités $a$ et $b$, puisque l'intervalle est fermé.`, r`Oui : toujours en un point où $f'(x) = 0$, comme tout extremum.`], bonne: 0,
      pourquoi: [r`C'est un théorème d'<b>existence</b> : il garantit que la recherche aboutira, sans dire où.`, r`Pas toujours : $x^3 - 3x$ sur $[-2\,;2]$ atteint son maximum en $-1$, un point intérieur (et aussi en 2).`, r`Pas toujours : $f(x) = x$ sur $[0\,;1]$ atteint son maximum en 1, où $f'(1) = 1 \neq 0$.`] },

    // Applications économiques
    { id: 'kec1', notion: 'eco', enonce: r`Le coût total est $C(x) = 2x^2 + 50x + 800$ (en euros), pour $x > 0$ unités. Quelle expression est le coût moyen $M(x)$ ?`, choix: [r`$M(x) = 2x + 50 + \dfrac{800}{x}$`, r`$M(x) = 4x + 50$`, r`$M(x) = 2x + 50$`], bonne: 0,
      pourquoi: [r`Par définition, $M(x) = \dfrac{C(x)}{x}$ : on divise <b>chaque</b> terme du coût total par $x$, coût fixe compris, d'où $\dfrac{800}{x}$.`, r`$4x + 50$ est $C'(x)$, le coût <b>marginal</b> (le coût d'une unité de plus). Le coût moyen est $\dfrac{C(x)}{x}$.`, r`Tu as oublié le coût fixe : divisé par $x$, il donne $\dfrac{800}{x}$, qui ne disparaît pas. Le coût moyen répartit tout le coût total, coût fixe compris.`],
      correction: [[r`Définition du coût moyen.`, r`M(x) = \dfrac{C(x)}{x} = \dfrac{2x^{2} + 50x + 800}{x}`], [r`On divise chaque terme par $x$.`, r`M(x) = 2x + 50 + \dfrac{800}{x}`]] },
    { id: 'kec2', notion: 'eco', enonce: r`Le coût total est $C(q) = q^2 + 4q + 100$ (en euros), et $C'(5) = 14$. Que représente ce coût marginal ?`, choix: [r`à peu près le coût de la 6e unité : $C(6) - C(5) = 15$`, r`le coût moyen des 5 premières unités`, r`le coût des 5 unités, hors coût fixe`], bonne: 0,
      pourquoi: [r`Marginal = dérivée = effet d'une unité de plus. Vérification : $C(6) - C(5) = 160 - 145 = 15 \approx 14$.`, r`Le coût moyen est $M(5) = \dfrac{145}{5} = 29$, différent de 14 : c'est une moyenne sur toutes les unités, pas le coût de la suivante.`, r`$C(5) - 100 = 45$ : c'est le coût variable total, pas le coût d'une unité supplémentaire.`],
      correction: [[r`Dérivée.`, r`C'(q) = 2q + 4 \qquad C'(5) = 14`], [r`Comparaison avec le coût réel de la 6e unité.`, r`C(6) - C(5) = 160 - 145 = 15`]] },
    { id: 'kec3', notion: 'eco', enonce: r`Le profit est $\Pi(q) = R(q) - C(q)$, avec $R$ et $C$ dérivables. En un point intérieur $q^*$ où il est maximal, on a :`, choix: [r`$R'(q^*) = C'(q^*)$ : la recette marginale est égale au coût marginal`, r`$R(q^*) = C(q^*)$ : la recette est égale au coût`, r`$R'(q^*) = 0$ : la recette marginale est nulle`], bonne: 0,
      pourquoi: [r`$\Pi'(q^*) = R'(q^*) - C'(q^*) = 0$.`, r`$R = C$ voudrait dire que le profit est nul. C'est la <b>dérivée</b> du profit qui s'annule, pas le profit.`, r`$R' = 0$ maximise la recette, pas le profit : il faut aussi tenir compte du coût.`] },
    { id: 'kec4', notion: 'eco', enonce: r`On a $M'(x) = \dfrac{C'(x) - M(x)}{x}$ pour $x > 0$. Le coût moyen $M$ <b>diminue</b> donc tant que :`, choix: ['le coût marginal est inférieur au coût moyen', 'le coût marginal est supérieur au coût moyen', 'le coût marginal est égal au coût moyen'], bonne: 0,
      pourquoi: [r`Si $C'(x) < M(x)$, alors $M'(x) < 0$ : une unité de plus coûte moins cher que la moyenne, elle tire donc la moyenne vers le bas.`, r`Dans ce cas $M'(x) > 0$ : le coût moyen augmente.`, r`Dans ce cas $M'(x) = 0$ : c'est le point où le coût moyen est minimal, il ne diminue plus.`] },

    // Questions d'interprétation (ajout du 4 décembre)
    { id: 'ino1', notion: 'etude', enonce: r`Voici la courbe d'une fonction $f$ définie sur $\mathbb{R}$ ; le point $S$ est son sommet. Sur quel intervalle a-t-on $f'(x) \ge 0$ ?`,
      visuel: vue([{ f: xe, nom: 'y = f(x)', nomEn: .98 }], [-1, 6], [-1, .6], [{ x: 1, y: xe(1), nom: 'S', dessus: true }]),
      choix: [r`$[0\,;+\infty[$`, r`$]-\infty\,;1]$`, r`$[1\,;+\infty[$`], bonne: 1,
      pourquoi: [r`Sur $[0\,;+\infty[$, c'est $f$ qui est positive (la courbe est au-dessus de l'axe), pas $f'$. Après $S$, la courbe descend : $f' < 0$.`,
        r`La courbe monte jusqu'au sommet $S$, d'abscisse 1, puis descend. $f' \ge 0$ là où $f$ monte : sur $]-\infty\,;1]$.`,
        r`Après $S$, la courbe <b>descend</b> : c'est là que $f'(x) \le 0$.`] },
    { id: 'ino2', notion: 'etude', enonce: r`Le signe de la dérivée d'une fonction $f$ est donné par : $$\begin{array}{c|ccccccc} x & -\infty & & -1 & & 3 & & +\infty \\ \hline f'(x) & & + & 0 & - & 0 & + & \end{array}$$ Qu'en conclut-on sur $f$ ?`,
      choix: [r`$f$ admet un maximum local en $3$ et un minimum local en $-1$`, r`$f$ est positive sur $]-\infty\,;-1]$ et sur $[3\,;+\infty[$, négative entre les deux`, r`$f$ croît jusqu'en $-1$, décroît de $-1$ à $3$, puis croît à nouveau`], bonne: 2,
      pourquoi: [r`C'est l'inverse : $f$ monte puis descend autour de $-1$ (maximum local), descend puis monte autour de 3 (minimum local).`,
        r`Ce tableau donne le signe de $f'$, pas celui de $f$. Le signe de $f'$ renseigne sur le <b>sens de variation</b> de $f$, pas sur son signe.`,
        r`$f' > 0$ : $f$ croît ; $f' < 0$ : $f$ décroît. On en déduit aussi un maximum local en $-1$ et un minimum local en 3.`] },
    { id: 'ino3', notion: 'etude', enonce: r`Voici la courbe d'une fonction $f$ définie sur $\mathbb{R}$. Elle est symétrique par rapport à l'axe des ordonnées. Qu'en conclut-on ?`,
      visuel: vue([{ f: quart, nom: 'y = f(x)', nomEn: .9 }], [-1.7, 1.7], [-1.5, 3]),
      choix: [r`$f$ est impaire : on l'étudie pour $x \ge 0$, puis on complète par symétrie`, r`$f$ est paire : on l'étudie pour $x \ge 0$, puis on complète par symétrie`, r`$f$ n'a pas de symétrie utile : il faut l'étudier sur tout $\mathbb{R}$`], bonne: 1,
      pourquoi: [r`Impaire, c'est une symétrie par rapport à l'<b>origine</b> (un demi-tour), avec $f(-x) = -f(x)$. Ici le miroir est l'axe des ordonnées.`,
        r`Miroir vertical : $f(-x) = f(x)$, les points d'abscisses $x$ et $-x$ ont la même hauteur. $f$ est paire (Proposition 5.2).`,
        r`La symétrie sert justement à diviser le travail par deux : on étudie $f$ sur $[0\,;+\infty[$ et on complète le graphe.`] },
    { id: 'ino4', notion: 'extrema', enonce: r`Voici la courbe d'une fonction <b>impaire</b> $f$. Elle admet un minimum local en $x \approx 0{,}95$, de valeur $\approx -1{,}02$. Que se passe-t-il en $x \approx -0{,}95$ ?`,
      visuel: vue([{ f: imp, nom: 'y = f(x)', nomEn: .97 }], [-1.35, 1.35], [-2.5, 2.5]),
      choix: [r`un minimum local, de valeur $\approx -1{,}02$`, r`un maximum local, de valeur $\approx -1{,}02$`, r`un maximum local, de valeur $\approx 1{,}02$`], bonne: 2,
      pourquoi: [r`Ce serait le cas d'une fonction <b>paire</b> (miroir vertical). Une fonction impaire fait un demi-tour autour de l'origine : un creux devient une bosse.`,
        r`La nature change (le creux devient une bosse), mais la valeur aussi : $f(-x) = -f(x)$, donc $f(-0{,}95) \approx 1{,}02$.`,
        r`$f(-x) = -f(x)$ : le symétrique d'un creux par rapport à l'origine est une bosse de hauteur opposée. La courbe le confirme.`] },
    { id: 'ino5', notion: 'etude', enonce: r`Étude de cas TrotiGo : le prix moyen d'une location est $p(x) = 14 - 0{,}2x$ euros, où $x$ est le nombre de centaines de locations par semaine. On a $p'(x) = -0{,}2$. Comment l'interpréter ?`,
      choix: [r`Chaque centaine de locations en plus fait baisser le prix moyen de 0,20 €`, r`Chaque location en plus fait baisser le prix moyen de 20 %`, r`Le prix moyen baisse de 0,20 € chaque semaine`], bonne: 0,
      pourquoi: [r`$p' < 0$ : $p$ décroît. Quand $x$ augmente de 1 (une centaine de locations), $p$ baisse de 0,2 €. C'est la politique tarifaire : plus de volume, un prix plus bas.`,
        r`$-0{,}2$ est une variation en <b>euros</b> (l'unité de $p$), pas un pourcentage, et elle correspond à une <b>centaine</b> de locations (l'unité de $x$).`,
        r`$x$ n'est pas le temps, c'est le volume de locations. La dérivée mesure l'effet d'une centaine de locations en plus.`] },
    { id: 'ino6', notion: 'eco', enonce: r`Étude de cas TrotiGo : le bénéfice hebdomadaire, en centaines d'euros, est $B(x) = 25 - 0{,}25(x - 20)^2$, où $x$ est le nombre de centaines de locations. On trouve $B(0) = -75$. Comment l'interpréter ?`,
      choix: [r`Sans aucune location, TrotiGo perd 75 € par semaine : ce sont ses coûts fixes`, r`Sans aucune location, TrotiGo perd 7 500 € par semaine : ce sont ses coûts fixes`, r`Chaque location fait perdre 75 € à TrotiGo, tant qu'elle loue peu de trottinettes`], bonne: 1,
      pourquoi: [r`Attention à l'unité : $B$ est en <b>centaines</b> d'euros. $-75$ centaines d'euros, c'est $-7\,500$ €.`,
        r`$x = 0$ : aucune recette, il reste les coûts fixes $C(0) = 75$ centaines d'euros, soit 7 500 € par semaine.`,
        r`$B(0)$ est le bénéfice quand on ne loue <b>rien</b> ($x = 0$) : ce n'est pas un montant par location.`] },
    { id: 'ino7', notion: 'eco', enonce: r`Étude de cas TrotiGo : voici la courbe du bénéfice hebdomadaire $B(x)$, en centaines d'euros, où $x$ est le nombre de centaines de locations par semaine. Pour quels volumes TrotiGo est-elle bénéficiaire ?`,
      visuel: vue([{ f: trotiB, nom: 'y = B(x)', nomEn: .4 }], [0, 50], [-80, 40]),
      choix: [r`Au-delà de 2 000 locations par semaine`, r`Entre 10 et 30 locations par semaine`, r`Entre 1 000 et 3 000 locations par semaine`], bonne: 2,
      pourquoi: [r`À partir de 2 000 locations ($x = 20$), le bénéfice <b>diminue</b>, et il devient même négatif après $x = 30$. 20 est le volume du bénéfice <b>maximal</b>.`,
        r`La courbe est bien au-dessus de l'axe pour $10 < x < 30$, mais $x$ compte des <b>centaines</b> de locations : de 1 000 à 3 000 locations.`,
        r`$B(x) > 0$ là où la courbe est au-dessus de l'axe des abscisses : entre $x = 10$ et $x = 30$, soit entre 1 000 et 3 000 locations.`] },
    { id: 'ino8', notion: 'eco', enonce: r`Étude de cas TrotiGo : voici la courbe du bénéfice $B(x)$ ($x$ en centaines de locations par semaine). La responsable commerciale affirme : « Passer de 1 500 à 3 000 locations par semaine améliorera forcément notre bénéfice. » Qu'en penses-tu ?`,
      visuel: vue([{ f: trotiB, nom: 'y = B(x)', nomEn: .4 }], [0, 50], [-80, 40]),
      choix: [r`Elle a raison : la courbe monte, donc plus de locations, c'est plus de bénéfice`, r`Elle a tort : le bénéfice baisse après 2 000 locations et vaut 0 à 3 000`, r`Le graphique ne permet pas de conclure : il faudrait connaître les coûts`], bonne: 1,
      pourquoi: [r`Le prix baisse quand le volume monte, et les coûts augmentent : la courbe redescend après $x = 20$. $B(15) = 18{,}75$ mais $B(30) = 0$.`,
        r`$B$ est maximal en $x = 20$ (2 000 locations). De $x = 15$ à $x = 30$, on passe de $B = 18{,}75$ (1 875 €) à $B = 0$.`,
        r`Il suffit de lire la courbe en $x = 15$ et en $x = 30$ : elle est plus basse en 30.`] },
    { id: 'ino9', notion: 'asymptotes', enonce: r`Sur le graphique, la courbe de $f$ se rapproche de la droite en pointillé $y = 2$ quand $x$ devient grand, sans jamais la toucher. Que traduit ce comportement ?`,
      visuel: vue([{ f: x => (x > 0 ? 2 - 1 / x : NaN), nom: 'y = f(x)', nomEn: .5, nomDessous: true }, { f: () => 2, pointille: true, nom: 'y = 2', nomEn: .98 }], [0, 20], [0, 2.5]),
      choix: [r`$\displaystyle\lim_{x \to +\infty} f(x) = 2$ : la droite $y = 2$ est une asymptote horizontale`, r`$f(x) = 2$ dès que $x$ est assez grand`, r`$f$ admet un maximum global égal à 2`], bonne: 0,
      pourquoi: [r`Se rapprocher d'une droite horizontale $y = \ell$ quand $x \to +\infty$, c'est la définition d'une asymptote horizontale.`,
        r`La courbe se rapproche de 2 sans jamais l'atteindre : $f(x) < 2$ pour tout $x$. Une limite n'est pas forcément atteinte.`,
        r`2 n'est jamais atteint, ce n'est donc pas un maximum : $f$ reste toujours sous 2.`] },
    { id: 'ino10', notion: 'asymptotes', enonce: r`Voici la courbe de $f(x) = x + \dfrac{1}{x-2}$ et ses deux asymptotes en pointillé. Que se passe-t-il quand $x$ s'approche de 2 <b>par la gauche</b> ($x < 2$) ?`,
      visuel: graphe54({ point: undefined, lecture: undefined }),
      choix: [r`$f(x)$ devient très grand : la limite est $+\infty$`, r`$f(x)$ se rapproche de 2`, r`$f(x)$ devient très négatif : la limite est $-\infty$`], bonne: 2,
      pourquoi: [r`C'est ce qui se passe à <b>droite</b> de 2 : la branche de droite monte le long de la droite $x = 2$. À gauche, la branche plonge.`,
        r`2 est une valeur de $x$ (l'asymptote verticale $x = 2$), pas une valeur de $f$. Près de 2, $f$ explose.`,
        r`Juste à gauche de 2, $x - 2$ est petit et négatif, donc $\dfrac{1}{x-2}$ est très négatif : la courbe plonge le long de l'asymptote verticale.`] },
    { id: 'ino11', notion: 'asymptotes', enonce: r`Le coût moyen d'un article est $M(x) = 0{,}5x + 20 + \dfrac{300}{x}$ (en euros, $x > 0$). Sa courbe admet l'asymptote oblique $y = 0{,}5x + 20$. Comment l'interpréter pour une grande production ?`,
      choix: [r`Le coût moyen finit par baisser vers 20 €`, r`Le coût fixe réparti, $\dfrac{300}{x}$, devient négligeable : le coût moyen se comporte comme $0{,}5x + 20$`, r`Le coût moyen devient égal à $0{,}5x + 20$ à partir d'une certaine production`], bonne: 1,
      pourquoi: [r`20 serait une asymptote <b>horizontale</b>. Ici $0{,}5x + 20$ grandit avec $x$ : le coût moyen finit par <b>augmenter</b>.`,
        r`$M(x) - (0{,}5x + 20) = \dfrac{300}{x} \to 0$ : la part du coût fixe par article s'écrase, il reste la partie qui dépend de la quantité.`,
        r`L'écart $\dfrac{300}{x}$ reste toujours strictement positif : la courbe se rapproche de la droite sans jamais la rejoindre.`] },
    { id: 'ino12', notion: 'asymptotes', enonce: r`Voici la courbe du coût moyen $M(x) = 0{,}5x + 20 + \dfrac{300}{x}$ d'un article (en euros). Quand $x$ s'approche de 0, elle part vers $+\infty$ (asymptote verticale $x = 0$). Pourquoi, économiquement ?`,
      visuel: vue([{ f: Mcours, nom: 'y = M(x)', nomEn: .9 }], [0, 80], [0, 100]),
      choix: [r`Le coût fixe de 300 € se répartit sur très peu d'articles : chacun en porte une part énorme`, r`Le coût total $C(x)$ devient infini quand on produit très peu : rien n'est amorti`, r`Les matières premières coûtent plus cher quand on en achète peu : pas de remise de volume`], bonne: 0,
      pourquoi: [r`$\dfrac{300}{x}$ est la part du coût fixe par article : 300 € pour $x = 1$, 3 000 € pour $x = 0{,}1$.`,
        r`Le coût total $C(x) = x\,M(x) = 0{,}5x^2 + 20x + 300$ tend vers 300, pas vers l'infini. C'est le coût <b>par article</b> qui explose.`,
        r`Le modèle ne dit rien de tel : la partie variable $0{,}5x + 20$ est au contraire petite quand $x$ est petit. Tout vient du terme $\dfrac{300}{x}$.`] },
    { id: 'ino13', notion: 'asymptotes', enonce: r`Les ventes cumulées d'un nouveau produit, en milliers d'unités, $t$ mois après son lancement, sont $V(t) = 50\left(1 - e^{-0{,}5t}\right)$. La courbe s'approche de la droite en pointillé $y = 50$. Comment l'interpréter ?`,
      visuel: vue([{ f: ventes, nom: 'y = V(t)', nomEn: .55, nomDessous: true }, { f: () => 50, pointille: true, nom: 'y = 50', nomEn: .98 }], [0, 12], [0, 60], [], { axes: ['t (mois)', 'milliers'] }),
      choix: [r`Les ventes atteindront exactement 50 000 unités au bout d'un certain temps`, r`L'entreprise vendra 50 000 unités chaque mois`, r`Le marché sature : les ventes cumulées ne dépasseront jamais 50 000 unités`], bonne: 2,
      pourquoi: [r`$V(t) < 50$ pour tout $t$ : la limite n'est jamais atteinte, on s'en approche seulement.`,
        r`$V$ est un cumul : c'est le total vendu depuis le lancement, pas les ventes d'un mois. Les ventes mensuelles, elles, s'épuisent.`,
        r`$\displaystyle\lim_{t \to +\infty} V(t) = 50$ car $e^{-0{,}5t} \to 0$ : asymptote horizontale. Le total vendu plafonne à 50 milliers.`] },
    { id: 'ino14', notion: 'concavite', enonce: r`Même modèle de ventes cumulées $V(t) = 50\left(1 - e^{-0{,}5t}\right)$. Sur la courbe, les ventes gagnées entre $t = 0$ et $t = 2$ sont bien plus importantes que celles gagnées entre $t = 6$ et $t = 8$. Qu'est-ce que cela traduit ?`,
      visuel: vue([{ f: ventes, nom: 'y = V(t)', nomEn: .55, nomDessous: true }], [0, 12], [0, 60], [], { axes: ['t (mois)', 'milliers'] }),
      choix: [r`$V$ est convexe : les ventes accélèrent, la pente $V'$ augmente`, r`$V$ est décroissante après $t = 2$ : les ventes cumulées reculent`, r`$V$ est concave : les ventes progressent de moins en moins vite ($V'$ diminue)`], bonne: 2,
      pourquoi: [r`Convexe voudrait dire que la courbe se creuse vers le haut et que les gains grandissent. Ici ils diminuent : la courbe s'aplatit.`,
        r`$V$ augmente toujours (la courbe monte), mais de moins en moins : $V'(t) = 25e^{-0{,}5t} > 0$.`,
        r`$V''(t) = -12{,}5\,e^{-0{,}5t} < 0$ : la pente $V'$ diminue, la courbe se courbe vers le bas. Le produit trouve de moins en moins de nouveaux acheteurs.`] },
    { id: 'ino15', notion: 'concavite', enonce: r`La courbe représente une utilité $U(x) = \sqrt{x}$, concave. Un consommateur passe de 4 à 9 unités d'un bien (de $A$ à $B$), puis de 9 à 14 unités (de $B$ à $C$). Que montre le graphique ?`,
      visuel: vue([{ f: x => (x >= 0 ? Math.sqrt(x) : NaN), nom: 'y = U(x)', nomEn: .97, nomDessous: true }], [0, 16], [0, 4.5], [{ x: 4, y: 2, nom: 'A', dessus: true }, { x: 9, y: 3, nom: 'B', dessus: true }, { x: 14, y: Math.sqrt(14), nom: 'C', dessus: true }]),
      choix: [r`Le passage de $B$ à $C$ apporte plus d'utilité, car on consomme déjà beaucoup`, r`Le passage de $A$ à $B$ apporte plus d'utilité que celui de $B$ à $C$`, r`Les deux passages apportent la même utilité, car on ajoute 5 unités à chaque fois`], bonne: 1,
      pourquoi: [r`C'est l'inverse : la courbe s'aplatit, chaque unité supplémentaire rapporte de moins en moins.`,
        r`$U(9) - U(4) = 3 - 2 = 1$, mais $U(14) - U(9) \approx 0{,}74$. C'est la concavité : l'utilité marginale $U'$ diminue.`,
        r`Ce serait vrai pour une droite. Ici la courbe est concave : la même hausse de 5 unités rapporte moins quand on en a déjà beaucoup.`] },
    { id: 'ino16', notion: 'concavite', enonce: r`Voici la courbe de $f(x) = x^3 - 3x$. Sur quelle partie est-elle concave ?`,
      visuel: vue([{ f: cub, nom: 'y = f(x)', nomEn: .88 }], [-2.6, 2.6], [-6, 6]),
      choix: [r`pour $x \ge 0$`, r`pour $x \le 0$`, r`entre $-1$ et $1$ seulement`], bonne: 1,
      pourquoi: [r`Pour $x \ge 0$, la courbe est en forme de coupe (autour du creux en $x = 1$) : elle est <b>convexe</b>.`,
        r`À gauche de 0, la courbe est en forme de chapeau (autour de la bosse en $x = -1$) : concave. Le calcul confirme : $f''(x) = 6x \le 0$ pour $x \le 0$.`,
        r`$-1$ et $1$ sont les points où la <b>pente</b> s'annule ($f' = 0$). La courbure, elle, change en $x = 0$, où $f''$ change de signe.`] },
    { id: 'ino17', notion: 'concavite', enonce: r`Sur la courbe ci-dessous, le point $I$ est un point d'inflexion. Que se passe-t-il en $I$ ?`,
      visuel: vue([{ f: x => x ** 3 - 6 * x * x + 9 * x + 1, nom: 'y = f(x)', nomEn: .9 }], [-.5, 4.5], [-2, 7], [{ x: 2, y: 3, nom: 'I' }]),
      choix: [r`La tangente y est horizontale : $f'$ s'annule en $I$, la courbe marque une pause`, r`La courbe change de courbure : de concave (en chapeau), elle devient convexe (en coupe)`, r`$f$ y atteint un minimum local : la courbe cesse de descendre et repart`], bonne: 1,
      pourquoi: [r`Non : en $I$, la courbe descend encore (pente négative). Les tangentes horizontales sont au sommet de la bosse et au fond du creux.`,
        r`Avant $I$ la courbe est en chapeau, après elle est en coupe : $f''$ change de signe en $I$.`,
        r`Le minimum local est plus loin, au fond du creux. En $I$, la courbe est en train de descendre.`] },
    { id: 'ino18', notion: 'concavite', enonce: r`Le coût total de production $C(q)$ est une fonction convexe ($C''(q) > 0$). Comment l'interpréter ?`,
      choix: [r`Le coût total diminue quand on produit plus : les économies d'échelle l'emportent`, r`Le coût moyen reste le même quelle que soit la quantité : $C$ est proportionnel à $q$`, r`Le coût marginal $C'$ augmente : chaque unité de plus coûte plus cher que la précédente`], bonne: 2,
      pourquoi: [r`$C''$ renseigne sur la variation de $C'$, pas sur le sens de variation de $C$. Un coût total est en général croissant.`,
        r`Un coût proportionnel à $q$ serait linéaire, avec $C'' = 0$. La convexité porte sur le coût <b>marginal</b> $C'$, qui augmente.`,
        r`$C'' > 0$ : $C'$ est croissante. Produire une unité de plus coûte de plus en plus cher.`] },
    { id: 'ino19', notion: 'concavite', enonce: r`On a tracé ci-dessous la courbe de la <b>dérivée</b> $f'$ d'une fonction $f$ (et non celle de $f$). Elle est décroissante sur $\mathbb{R}$. Qu'en conclut-on sur $f$ ?`,
      visuel: vue([{ f: x => 2 - x, nom: 'y = f′(x)', nomEn: .9 }], [-2, 6], [-4, 4]),
      choix: [r`$f$ est concave sur $\mathbb{R}$`, r`$f$ est décroissante sur $\mathbb{R}$`, r`$f$ est convexe sur $\mathbb{R}$`], bonne: 0,
      pourquoi: [r`$f'$ décroissante, c'est $f'' \le 0$ : $f$ est concave (Proposition 5.4).`,
        r`Le sens de variation de $f$ vient du <b>signe</b> de $f'$ : ici $f'$ est positive pour $x < 2$, donc $f$ croît sur $]-\infty\,;2]$.`,
        r`Convexe correspond à une dérivée <b>croissante</b> ($f'' \ge 0$).`] },
    { id: 'ino20', notion: 'concavite', enonce: r`On a tracé la courbe de la <b>dérivée</b> $f'$ d'une fonction $f$. Elle atteint son minimum en $x = 2$. Pour la fonction $f$, que se passe-t-il en $x = 2$ ?`,
      visuel: vue([{ f: x => (x - 1) * (x - 3), nom: 'y = f′(x)', nomEn: .95 }], [0, 4], [-1.5, 3]),
      choix: [r`$f$ admet un minimum local, car $f'$ y est minimale`, r`$f$ a un point d'inflexion : elle passe de concave à convexe`, r`$f$ s'annule en $x = 2$, là où sa pente est la plus faible`], bonne: 1,
      pourquoi: [r`Un minimum de $f$ se lit là où $f'$ <b>s'annule en changeant de signe</b> (de $-$ à $+$), ici en $x = 3$. En $x = 2$, c'est $f'$ qui est minimale.`,
        r`$f'$ décroît avant 2 ($f'' < 0$, $f$ concave) et croît après ($f'' > 0$, $f$ convexe) : la courbure de $f$ change en 2.`,
        r`Le graphique ne donne aucune valeur de $f$, seulement sa pente. On ne peut rien dire de $f(2)$.`] },
    { id: 'ino21', notion: 'ordre1', enonce: r`On a tracé la courbe de la <b>dérivée</b> $f'$ d'une fonction $f$. Que se passe-t-il pour $f$ en $x = 1$ ?`,
      visuel: vue([{ f: x => (x - 1) * (x - 3), nom: 'y = f′(x)', nomEn: .95 }], [0, 4], [-1.5, 3]),
      choix: [r`$f$ admet un minimum local`, r`$f$ n'a pas d'extremum, car $f'$ ne fait que s'annuler`, r`$f$ admet un maximum local`], bonne: 2,
      pourquoi: [r`Avant 1, $f'$ est positive ($f$ monte) ; après, elle est négative ($f$ descend). Monter puis descendre, c'est un <b>maximum</b>.`,
        r`Ici $f'$ s'annule <b>en changeant de signe</b> : c'est bien un extremum. Seule une annulation sans changement de signe (comme $x^3$ en 0) ne donne rien.`,
        r`$f' > 0$ avant 1 et $f' < 0$ après : $f$ croît puis décroît, d'où un maximum local en 1. Le minimum local est en $x = 3$.`] },
    { id: 'ino22', notion: 'ordre1', enonce: r`Sur la courbe ci-dessous, la tangente au point $A$ est horizontale. Que peut-on dire de $f$ en $A$ ?`,
      visuel: vue([{ f: x => (x - 1) ** 3 + 2, nom: 'y = f(x)', nomEn: .9 }], [-1, 3], [-3, 7], [{ x: 1, y: 2, nom: 'A' }]),
      choix: [r`$f$ admet un minimum local en $A$, puisque la tangente y est horizontale`, r`$f$ n'admet pas d'extremum en $A$ : la courbe continue de monter`, r`$f$ admet un maximum local en $A$ : la courbe atteint là un sommet`], bonne: 1,
      pourquoi: [r`Un minimum demande que la courbe soit plus haute des deux côtés. Ici elle est plus basse à gauche de $A$.`,
        r`$f'(x_A) = 0$ n'est qu'une condition <b>nécessaire</b> : $f$ monte avant et après $A$, la tangente horizontale marque seulement une pause.`,
        r`Un maximum demande que la courbe soit plus basse des deux côtés. À droite de $A$, elle continue de monter.`] },
    { id: 'ino23', notion: 'ordre1', enonce: r`Le profit $\Pi(q)$ d'une entreprise, en milliers d'euros, est dérivable, et l'entreprise produit actuellement $q = 50$ unités. On calcule $\Pi'(50) = 3$. Qu'en conclut-on ?`,
      choix: [r`$q = 50$ n'est pas la production optimale : produire un peu plus augmenterait le profit`, r`$q = 50$ est la production optimale, puisque le profit y augmente`, r`Il faudrait produire moins de 50 unités`], bonne: 0,
      pourquoi: [r`$\Pi'(50) > 0$ : le profit est encore croissant en 50. Une unité de plus rapporterait environ 3 000 € de profit.`,
        r`À un optimum intérieur, la dérivée est <b>nulle</b> (condition du 1er ordre). Tant que $\Pi' > 0$, on gagne à produire plus.`,
        r`Réduire la production ferait baisser le profit, puisque $\Pi$ est croissante autour de 50.`] },
    { id: 'ino24', notion: 'eco', enonce: r`Un monopole produit $q = 10$ milliers d'unités. Sa recette marginale vaut $R'(10) = 20$ et son coût marginal $C'(10) = 11$ (en milliers d'euros par millier d'unités). Que lui conseiller ?`,
      choix: [r`Produire moins : son coût marginal est positif, chaque millier d'unités coûte 11`, r`Produire davantage : un millier d'unités en plus rapporte environ 20 et coûte environ 11`, r`Ne rien changer : sa recette dépasse son coût, l'entreprise est déjà rentable`], bonne: 1,
      pourquoi: [r`Un coût marginal positif est normal (produire coûte). Ce qui compte, c'est la comparaison avec la recette marginale : $20 > 11$.`,
        r`$\Pi'(10) = R'(10) - C'(10) = 9 > 0$ : le profit augmente encore. L'optimum est atteint quand $R' = C'$.`,
        r`On compare les grandeurs <b>marginales</b>, pas les totaux : tant que $R' > C'$, chaque unité en plus augmente le profit.`] },
    { id: 'ino25', notion: 'global', enonce: r`Pour le coût moyen $M(x) = 0{,}5x + 20 + \dfrac{300}{x}$ ($x > 0$), on a trouvé un seul point critique, $x_0 = \sqrt{600}$, et $M''(x) = \dfrac{600}{x^3} > 0$ pour tout $x > 0$. Qu'apporte ce signe de $M''$ ?`,
      choix: [r`$x_0$ n'est qu'un minimum local : il faut encore comparer avec les bornes`, r`$M$ est croissante : le coût moyen augmente avec la production`, r`$M$ est convexe sur $]0\,;+\infty[$ : $x_0$ donne le coût moyen minimal parmi <b>toutes</b> les productions`], bonne: 2,
      pourquoi: [r`Le signe de $M''$ sur <b>tout</b> l'intervalle donne la convexité, donc un minimum global. Un signe en un seul point ne donnerait qu'un minimum local.`,
        r`$M'' > 0$ dit que $M'$ augmente, pas que $M$ augmente : $M$ décroît avant $x_0$ et croît après.`,
        r`Fonction convexe et dérivée nulle en un point intérieur : minimum <b>global</b> (Proposition 5.6).`] },
    { id: 'ino26', notion: 'ordre2', enonce: r`Le profit d'une entreprise vérifie $\Pi'(30) = 0$ et $\Pi''(30) = -2$. Que signifie ce résultat pour l'entreprise ?`,
      choix: [r`$q = 30$ est la pire production : le profit y est minimal, la pente étant nulle`, r`Produire un peu plus ou un peu moins que 30 ferait baisser le profit`, r`Le profit vaut $-2$ en $q = 30$ : l'entreprise y travaille à perte`], bonne: 1,
      pourquoi: [r`$\Pi'' < 0$ : la courbe est en chapeau autour de 30, c'est un <b>maximum</b>. Un minimum demanderait $\Pi'' > 0$.`,
        r`Condition suffisante du 2e ordre : $\Pi' = 0$ et $\Pi'' < 0$ donnent un maximum local strict.`,
        r`$-2$ est la valeur de $\Pi''$ (la courbure), pas celle du profit.`] },
    { id: 'ino27', notion: 'ordre2', enonce: r`Sur la courbe de $f(x) = x^3 - 3x$, les points $A$ et $B$ ont une tangente horizontale. Quels sont les signes de $f''$ en $A$ et en $B$ ?`,
      visuel: vue([{ f: cub, nom: 'y = f(x)', nomEn: .88 }], [-2.6, 2.6], [-6, 6], [{ x: -1, y: 2, nom: 'A', dessus: true }, { x: 1, y: -2, nom: 'B' }]),
      choix: [r`$f''(x_A) > 0$ et $f''(x_B) < 0$`, r`$f''(x_A) = f''(x_B) = 0$, car les tangentes sont horizontales`, r`$f''(x_A) < 0$ et $f''(x_B) > 0$`], bonne: 2,
      pourquoi: [r`C'est l'inverse : en $A$ la courbe est en chapeau (maximum local), donc $f'' < 0$.`,
        r`La tangente horizontale dit $f' = 0$, pas $f'' = 0$. C'est $f'$ qui s'annule en $A$ et en $B$.`,
        r`$A$ est une bosse ($f'' < 0$, maximum local), $B$ un creux ($f'' > 0$, minimum local). Le calcul confirme : $f''(-1) = -6$ et $f''(1) = 6$.`] },
    { id: 'ino28', notion: 'ordre2', enonce: r`Lab 5 : le coût moyen $M(Q) = Q^2 - 6Q + 20 + \dfrac{32}{Q}$ vérifie $M'(4) = 0$ et $M''(4) = 3$. Que permet de conclure $M''(4) > 0$ ?`,
      choix: [r`En $Q = 4$, le coût moyen augmente de 3 € par unité produite en plus`, r`$Q = 4$ rend le coût moyen minimal (au moins localement)`, r`$Q = 4$ rend le coût moyen maximal`], bonne: 1,
      pourquoi: [r`En $Q = 4$, c'est $M'$ qui donne la variation du coût moyen, et $M'(4) = 0$. Le nombre 3 mesure la courbure.`,
        r`$M'(4) = 0$ et $M''(4) > 0$ : minimum local strict. Comme $M''(Q) = 2 + \dfrac{64}{Q^3} > 0$ partout, il est même global.`,
        r`$M'' > 0$ : courbe en coupe, c'est un minimum. Un maximum demanderait $M''(4) < 0$.`] },
    { id: 'ino29', notion: 'ordre2', enonce: r`Le profit d'un monopole vérifie $\Pi''(q) = -1{,}5$ pour tout $q$. Comment lire ce signe en termes de profit marginal ?`,
      choix: [r`Le profit marginal $\Pi'$ diminue : chaque unité de plus rapporte moins que la précédente`, r`Le profit diminue dès qu'on produit plus, puisque $\Pi''$ est négative`, r`Le profit marginal est constant, égal à $-1{,}5$ pour chaque unité produite`], bonne: 0,
      pourquoi: [r`$\Pi'' < 0$ : $\Pi'$ est décroissante, le profit est concave. C'est pour cela que le point où $\Pi' = 0$ est un maximum.`,
        r`$\Pi''$ ne donne pas le sens de variation de $\Pi$ : celui-ci vient du signe de $\Pi'$. Le profit peut très bien croître, puis décroître.`,
        r`C'est $\Pi''$ qui est constante. Le profit marginal $\Pi'$, lui, change avec $q$ : il baisse de 1,5 par unité.`] },
    { id: 'ino30', notion: 'extrema', enonce: r`Voici la courbe de $f(x) = x^4 - 8x^2 + 3$ sur $[-3\,;3]$. Que dire du point $B$ ?`,
      visuel: vue([{ f: q3 }], [-3, 3], [-15, 15], [{ x: -2, y: -13, nom: 'A' }, { x: 0, y: 3, nom: 'B', dessus: true }, { x: 2, y: -13, nom: 'C' }]),
      choix: [r`$f$ admet en $B$ un maximum global sur $[-3\,;3]$`, r`$f$ admet en $B$ un minimum local`, r`$f$ admet en $B$ un maximum local, mais pas global sur $[-3\,;3]$`], bonne: 2,
      pourquoi: [r`Aux extrémités, la courbe monte bien plus haut que $B$ : $f(3) = f(-3) = 12 > f(0) = 3$.`,
        r`$B$ est en haut d'une bosse, pas au fond d'un creux. Les minima sont en $A$ et $C$.`,
        r`Autour de $B$ la courbe est en bosse (maximum local), mais elle est plus haute aux extrémités $x = \pm 3$ : ce n'est pas le maximum global.`] },
    { id: 'ino31', notion: 'extrema', enonce: r`Sur $[0\,;100]$, le profit $\Pi(q)$ admet un maximum local en $q = 20$, où $\Pi(20) = 50$. On sait aussi que $\Pi(80) = 120$. Le directeur affirme : « $q = 20$ est la meilleure production possible. » A-t-il raison ?`,
      choix: [r`Oui : un maximum, c'est la meilleure valeur que le profit puisse atteindre`, r`On ne peut pas savoir sans calculer $\Pi''(20)$ pour confirmer le maximum`, r`Non : 20 bat seulement les productions voisines ; produire 80 rapporte davantage`], bonne: 2,
      pourquoi: [r`Un maximum <b>local</b> compare $\Pi(20)$ aux valeurs proches de 20 seulement. Le maximum global compare toutes les productions.`,
        r`$\Pi''(20)$ confirmerait seulement que 20 est un maximum local. Comparer les valeurs suffit : $120 > 50$.`,
        r`$\Pi(80) = 120 > \Pi(20) = 50$ : le maximum global vaut au moins 120, il n'est pas en 20.`] },
    { id: 'ino32', notion: 'extrema', enonce: r`Voici la courbe d'une fonction $f$ sur $[-2\,;3]$. Quel est le minimum global de $f$ sur cet intervalle, et où est-il atteint ?`,
      visuel: vue([{ f: lab4 }], [-2, 3], [-20, 20], [{ x: -1, y: 13, nom: '(−1 ; 13)', dessus: true }, { x: 2, y: -14, nom: '(2 ; −14)' }]),
      choix: [r`$-14$, atteint en $x = 2$`, r`$2$, atteint en $x = -14$`, r`$2$, atteint à l'extrémité gauche $x = -2$`], bonne: 0,
      pourquoi: [r`Le point le plus bas de la courbe est $(2\,;-14)$ : la <b>valeur</b> du minimum est $-14$ (une ordonnée), atteinte en $x = 2$ (une abscisse).`,
        r`Tu as inversé la valeur et la position : 2 est l'abscisse du point le plus bas, $-14$ sa hauteur.`,
        r`En $x = -2$, la courbe vaut 2 : c'est bien plus haut que le creux à $-14$.`] },
    { id: 'ino33', notion: 'extrema', enonce: r`Voici le tableau de variations d'une fonction $f$ définie sur $\mathbb{R}$ : $$\begin{array}{c|ccccccccc} x & -\infty & & -2 & & 0 & & 3 & & +\infty \\ \hline f(x) & +\infty & \searrow & -3 & \nearrow & 1 & \searrow & -5 & \nearrow & +\infty \end{array}$$ Que peut-on en conclure ?`,
      choix: [r`$f$ admet un maximum global égal à 1, atteint en $x = 0$, le seul sommet du tableau`, r`$f$ admet un minimum global égal à $-5$, atteint en $x = 3$, et pas de maximum global`, r`$f$ admet un minimum global égal à $-3$, atteint en $x = -2$, le premier creux`], bonne: 1,
      pourquoi: [r`1 n'est qu'un maximum <b>local</b> : $f$ tend vers $+\infty$ aux deux bouts, elle dépasse donc 1.`,
        r`Les deux creux valent $-3$ et $-5$ : le plus bas est $-5$. Vers $\pm\infty$, $f$ monte sans limite : pas de maximum global.`,
        r`$-3$ est un minimum local, mais $f(3) = -5$ est plus bas.`] },
    { id: 'ino34', notion: 'extrema', enonce: r`Voici la courbe de $f(x) = x\,e^{-x}$. Admet-elle un minimum global sur $\mathbb{R}$ ?`,
      visuel: vue([{ f: xe, nom: 'y = f(x)', nomEn: .98 }], [-1.2, 6], [-3, .8]),
      choix: [r`Oui : 0, la valeur dont elle se rapproche en $+\infty$`, r`Oui : le point le plus bas visible sur le graphique`, r`Non : quand $x \to -\infty$, $f(x) \to -\infty$, la courbe descend sans fin`], bonne: 2,
      pourquoi: [r`0 n'est pas une valeur basse : à gauche de l'origine, $f$ est négative. Et une limite en $+\infty$ n'est pas un minimum.`,
        r`Le graphique n'est qu'une fenêtre : $f$ est définie sur tout $\mathbb{R}$ et continue de descendre à gauche.`,
        r`À gauche, la courbe plonge : $f(-2) \approx -14{,}8$, $f(-5) \approx -742$… Aucune valeur n'est la plus petite.`] },
    { id: 'ino35', notion: 'global', enonce: r`Voici la courbe de $f(x) = x^3 - 3x$ sur l'intervalle $[-2\,;2{,}5]$. Où $f$ atteint-elle son maximum global sur cet intervalle ?`,
      visuel: vue([{ f: x => (x >= -2 && x <= 2.5 ? cub(x) : NaN) }], [-2.5, 3], [-4, 10], [{ x: -1, y: 2, nom: 'A', dessus: true }, { x: 2.5, y: cub(2.5), nom: 'B' }]),
      choix: [r`En $A$, le seul point en haut d'une bosse, où la tangente est horizontale`, r`En $B$, l'extrémité droite de l'intervalle`, r`Nulle part : une fonction qui n'est pas concave n'a pas de maximum global`], bonne: 1,
      pourquoi: [r`$A$ n'est qu'un maximum local : $f(-1) = 2$, alors que $f(2{,}5) \approx 8{,}1$.`,
        r`Les candidats sont $-1$ et $1$ (où $f' = 0$) et les extrémités $-2$ et $2{,}5$. Le plus haut est $B$, avec $f(2{,}5) \approx 8{,}1$, même si $f'(2{,}5) \neq 0$.`,
        r`Weierstrass : $f$ est continue sur $[-2\,;2{,}5]$, fermé et borné, donc le maximum global existe. La concavité n'est pas nécessaire.`] },
    { id: 'ino36', notion: 'global', enonce: r`On cherche le maximum global d'une fonction dérivable $f$ sur $[0\,;5]$. On sait que $f'(x) > 0$ pour tout $x$ de $[0\,;5]$. Que conclure ?`,
      choix: [r`Le maximum global est atteint en $x = 0$`, r`$f$ n'a pas de maximum, puisque $f'$ ne s'annule jamais`, r`Le maximum global est atteint en $x = 5$`], bonne: 2,
      pourquoi: [r`En 0, $f$ prend au contraire sa plus <b>petite</b> valeur, puisqu'elle ne fait que monter ensuite.`,
        r`Weierstrass garantit un maximum sur $[0\,;5]$. S'il n'est pas en un point où $f' = 0$, il est à une extrémité.`,
        r`$f$ est strictement croissante : la plus grande valeur est au bout de l'intervalle, en 5 (candidat de type 2).`] },
    { id: 'ino37', notion: 'global', enonce: r`Le profit $\Pi(q)$ d'une entreprise est une fonction continue de la quantité $q$, qui peut varier dans $[0\,;100]$. Un associé craint qu'aucune quantité ne maximise le profit. Que lui répondre ?`,
      choix: [r`Le théorème de Weierstrass garantit qu'une quantité de $[0\,;100]$ donne le profit maximal`, r`Il a raison : sans dérivée nulle quelque part, aucun optimum n'est garanti`, r`On ne peut rien dire tant qu'on n'a pas la formule de $\Pi$ pour la dériver`], bonne: 0,
      pourquoi: [r`$\Pi$ est continue sur un intervalle fermé et borné : maximum et minimum globaux existent. Il reste à les trouver.`,
        r`Le maximum peut être atteint à une extrémité, où la dérivée ne s'annule pas forcément. Son existence ne dépend pas de $\Pi'$.`,
        r`Pour <b>localiser</b> l'optimum il faut la formule, mais pour savoir qu'il <b>existe</b>, la continuité sur $[0\,;100]$ suffit.`] },
    { id: 'ino38', notion: 'global', enonce: r`Le coût moyen d'un service numérique est $M(x) = 5 + \dfrac{100}{x}$ euros, pour $x > 0$ clients. Sa courbe est tracée ci-dessous. Que conclure ?`,
      visuel: vue([{ f: x => (x > 0 ? 5 + 100 / x : NaN), nom: 'y = M(x)', nomEn: .9 }, { f: () => 5, pointille: true, nom: 'y = 5', nomEn: .98, nomDessous: true }], [0, 200], [0, 30]),
      choix: [r`Le coût moyen minimal est de 5 €, la valeur vers laquelle la courbe descend`, r`$M$ n'a pas de minimum : il baisse sans cesse et s'approche de 5 € sans l'atteindre`, r`Le coût moyen est minimal pour $x = 100$ clients, où le coût fixe est amorti`], bonne: 1,
      pourquoi: [r`5 n'est jamais atteint : $M(x) > 5$ pour tout $x > 0$. C'est une limite, pas un minimum.`,
        r`$M'(x) = -\dfrac{100}{x^2} < 0$ : $M$ décroît toujours. Sur $]0\,;+\infty[$, non borné, aucune valeur n'est la plus petite.`,
        r`En $x = 100$, $M = 6$ €, mais avec 200 clients on descend à 5,50 €. Il n'y a pas de dernier palier.`] },
    { id: 'ino39', notion: 'eco', enonce: r`Lab 5 : on a tracé le coût moyen $M(Q)$ et le coût marginal $C'(Q)$. Les deux courbes se coupent au point $E$, en $Q = 4$. Que représente ce point ?`,
      visuel: vue([{ f: M7, nom: 'M(Q)', nomEn: .14 }, { f: Cm7, nom: 'C′(Q)', nomEn: .85 }], [0, 7], [0, 60], [{ x: 4, y: 20, nom: 'E' }], { axes: ['Q', '€'] }),
      choix: [r`Le minimum du coût marginal : la courbe de $C'$ y est à son plus bas`, r`Le point où le profit est maximal : la recette y égale le coût`, r`Le minimum du coût moyen : le coût marginal y est égal au coût moyen`], bonne: 2,
      pourquoi: [r`Le coût marginal est minimal plus tôt, en $Q = 2$ (le creux de la courbe de $C'$). En $E$, c'est la courbe de $M$ qui est à son point le plus bas.`,
        r`Il n'y a ni prix ni recette dans ce problème : on ne peut pas parler de profit.`,
        r`$M'(Q) = \dfrac{C'(Q) - M(Q)}{Q}$ s'annule quand $C' = M$ : le coût marginal coupe le coût moyen en son minimum. Ici $M(4) = C'(4) = 20$.`] },
    { id: 'ino40', notion: 'eco', enonce: r`On a tracé le profit $\Pi(q) = -0{,}75q^2 + 24q - 40$ d'un monopole (en milliers d'euros, $q$ en milliers d'unités). Au point $A$, d'abscisse $q = 30$, la courbe descend. Qu'en conclut-on ?`,
      visuel: vue([{ f: pm }], [0, 40], [-60, 170], [{ x: 30, y: pm(30), nom: 'A', dessus: true }]),
      choix: [r`L'entreprise perd de l'argent en $q = 30$, puisque la courbe y descend`, r`En $q = 30$, produire davantage ferait baisser le profit : il faut produire moins`, r`En $q = 30$, la recette diminue : chaque unité vendue en plus rapporte moins`], bonne: 1,
      pourquoi: [r`$A$ est au-dessus de l'axe : $\Pi(30) = 5 > 0$, l'entreprise gagne encore de l'argent. C'est la <b>pente</b> qui est négative, pas le profit.`,
        r`$\Pi'(30) = 24 - 45 = -21 < 0$ : un millier d'unités en plus ferait perdre environ 21 milliers d'euros de profit. L'optimum est en $q = 16$.`,
        r`La courbe tracée est celle du profit, pas de la recette : on n'y lit que l'évolution du profit.`] },
    { id: 'ino41', notion: 'eco', enonce: r`Pour le monopole du Lab 5 ($p(q) = 30 - 0{,}5q$, $q$ en milliers d'unités), le profit est maximal en $q^* = 16$, et $p(16) = 22$ €. Que représentent ces 22 € ?`,
      choix: [r`Le profit réalisé sur chaque unité vendue`, r`Le prix unitaire à fixer pour vendre exactement 16 000 unités`, r`Le coût marginal à l'optimum`], bonne: 1,
      pourquoi: [r`Le profit par unité serait $\dfrac{\Pi(16)}{16} = \dfrac{152}{16} = 9{,}5$ €. 22 € est le prix, pas la marge.`,
        r`$p(q)$ est le prix auquel on écoule $q$ milliers d'unités : pour vendre 16 000 unités, le monopole fixe son prix à 22 €.`,
        r`À l'optimum, le coût marginal vaut $C'(16) = 0{,}5 \times 16 + 6 = 14$, pas 22.`] },
    { id: 'ino42', notion: 'eco', enonce: r`Une usine produit 200 pièces. Son coût moyen est de 25 € par pièce et son coût marginal de 30 €. Si elle produit une pièce de plus, que devient le coût moyen ?`,
      choix: [r`Il baisse : les coûts fixes sont répartis sur plus de pièces`, r`Il augmente : la pièce supplémentaire coûte plus que la moyenne`, r`Il reste égal à 25 €`], bonne: 1,
      pourquoi: [r`La répartition des coûts fixes est déjà comprise dans la comparaison : ici $C' = 30 > M = 25$, le coût moyen monte.`,
        r`$C' > M$ donne $M' = \dfrac{C' - M}{x} > 0$ : la 201e pièce (environ 30 €) tire la moyenne vers le haut.`,
        r`Le coût moyen ne reste stable que si $C' = M$, c'est-à-dire au minimum du coût moyen.`] },
    { id: 'ino43', notion: 'eco', enonce: r`Lab 5 : le coût total est $C(Q) = Q^3 - 6Q^2 + 20Q + 32$. Que représente le terme constant 32 ?`,
      choix: [r`Le coût moyen minimal`, r`Le coût de la première unité produite`, r`Le coût fixe : ce que l'entreprise paie même sans produire, $C(0) = 32$`], bonne: 2,
      pourquoi: [r`Le coût moyen minimal vaut 20 (en $Q = 4$). 32 est le coût à production nulle.`,
        r`La première unité coûte $C(1) - C(0) = 47 - 32 = 15$. Les 32 sont payés avant même de produire.`,
        r`En $Q = 0$, tous les termes en $Q$ s'annulent et il reste 32 : c'est le coût fixe (loyer, machines…).`] },
    { id: 'ino44', notion: 'eco', enonce: r`Le profit d'un monopole est $\Pi(q) = -0{,}75q^2 + 24q - 40$, en milliers d'euros, pour $q$ milliers d'unités. On a $\Pi'(10) = 9$. Comment l'interpréter ?`,
      choix: [r`Passer de 10 000 à 11 000 unités augmente le profit d'environ 9 000 €`, r`Le profit vaut 9 000 € quand on produit 10 000 unités`, r`Chaque unité vendue rapporte 9 € de profit`], bonne: 0,
      pourquoi: [r`La dérivée est un effet marginal : un millier d'unités de plus ($q$ passe de 10 à 11) ajoute environ 9 milliers d'euros de profit.`,
        r`C'est $\Pi(10) = 125$ qui donne le profit (125 000 €). $\Pi'(10)$ mesure sa variation.`,
        r`$\Pi'(10)$ est un effet marginal, valable près de $q = 10$, et il porte sur un millier d'unités, pas sur une unité.`] },
    { id: 'ino45', notion: 'eco', enonce: r`Voici la courbe du coût moyen $M(x) = 0{,}5x + 20 + \dfrac{300}{x}$, en euros par article. Une entreprise qui produit 25 articles envisage d'en produire 60. D'après la courbe, que devient son coût par article ?`,
      visuel: vue([{ f: Mcours, nom: 'y = M(x)', nomEn: .9 }], [0, 80], [0, 100]),
      choix: [r`Il baisse, car les coûts fixes sont répartis sur plus d'articles`, r`Il reste à peu près le même`, r`Il augmente : au-delà d'environ 25 articles, la courbe remonte`], bonne: 2,
      pourquoi: [r`La répartition des coûts fixes joue, mais la partie $0{,}5x$ l'emporte après le minimum : $M(60) = 55$ € contre $M(25) = 44{,}5$ €.`,
        r`La courbe est nettement plus haute en 60 qu'en 25 : environ 55 € contre 44,50 €.`,
        r`Le minimum est vers $x = \sqrt{600} \approx 24{,}5$. Ensuite la courbe monte : $M(60) = 55$ € contre $M(25) = 44{,}5$ €.`] },
    { id: 'ino46', notion: 'etude', enonce: r`Voici la courbe de $f(x) = 3x^2e^{-x}$, avec deux points $A$ (en $x = 1$) et $B$ (en $x = 3$). Quels sont les signes de $f'(1)$ et de $f'(3)$ ?`,
      visuel: vue([{ f: x2e, nom: 'y = f(x)', nomEn: .7 }], [-1, 8], [-.5, 4], [{ x: 1, y: x2e(1), nom: 'A', dessus: true }, { x: 3, y: x2e(3), nom: 'B', dessus: true }]),
      choix: [r`$f'(1) > 0$ et $f'(3) > 0$, car la courbe est au-dessus de l'axe en $A$ et en $B$`, r`$f'(1) < 0$ et $f'(3) > 0$`, r`$f'(1) > 0$ et $f'(3) < 0$`], bonne: 2,
      pourquoi: [r`Être au-dessus de l'axe, c'est $f > 0$. Le signe de $f'$ se lit sur le sens de la courbe : elle monte en $A$, elle descend en $B$.`,
        r`C'est l'inverse : en $A$ la courbe monte vers le sommet (en $x = 2$), en $B$ elle en redescend.`,
        r`En $A$ la courbe monte (pente positive), en $B$ elle descend (pente négative). Le calcul confirme : $f'(x) = 3x\,e^{-x}(2 - x)$.`] },
    { id: 'ino47', notion: 'etude', enonce: r`Un étudiant calcule $f(2) = 5 > 0$ et conclut : « $f$ est croissante en 2 ». Où est l'erreur ?`,
      choix: [r`Il aurait fallu calculer $f''(2)$`, r`Le sens de variation se lit sur le signe de $f'(2)$, pas sur celui de $f(2)$`, r`Il n'y a pas d'erreur : une fonction positive est croissante`], bonne: 1,
      pourquoi: [r`$f''$ renseigne sur la courbure (concave ou convexe), pas sur le sens de variation. C'est $f'$ qu'il faut regarder.`,
        r`$f(2) > 0$ dit seulement que la courbe est au-dessus de l'axe en 2. Elle peut très bien y descendre : c'est $f'$ qui donne la pente.`,
        r`Contre-exemple : $f(x) = 10 - x$ est positive en 2 ($f(2) = 8$) et pourtant décroissante.`] },
    { id: 'ino48', notion: 'ordre1', enonce: r`Le coût moyen $M$ d'une entreprise est minimal pour 25 articles, un point intérieur. Que dit, concrètement, la condition du premier ordre $M'(25) = 0$ ?`,
      choix: [r`Le coût moyen est nul pour 25 articles, sa valeur la plus basse possible`, r`Le coût de fabrication du 25e article est nul : il ne coûte rien de plus`, r`Autour de 25 articles, une unité de plus ou de moins change à peine le coût moyen`], bonne: 2,
      pourquoi: [r`C'est la <b>dérivée</b> qui est nulle, pas le coût moyen lui-même.`,
        r`Le coût d'un article de plus est le coût <b>marginal</b> $C'$ ; au minimum du coût moyen, il est égal au coût moyen, pas à 0.`,
        r`Tangente horizontale : une petite variation de la production autour de 25 laisse le coût moyen presque inchangé. C'est le fond de la cuvette.`] },
    { id: 'ino49', notion: 'etude', enonce: r`Étude de cas TrotiGo : le bénéfice hebdomadaire $B(x) = 25 - 0{,}25(x - 20)^2$ est en centaines d'euros, et $x$ en centaines de locations par semaine. Que dit le maximum de $B$ ?`, choix: [r`Avec 2 000 locations par semaine, le bénéfice est maximal : 2 500 € par semaine`, r`Avec 20 locations par semaine, le bénéfice est maximal : 2 500 € par semaine`, r`Avec 2 000 locations par semaine, le bénéfice est maximal : 25 € par semaine`], bonne: 0,
      pourquoi: [r`Le maximum est $B(20) = 25$. Deux conversions : $x = 20$ centaines = 2 000 locations, et 25 centaines d'euros = 2 500 €.`, r`$x$ compte des <b>centaines</b> de locations : $x = 20$ représente 2 000 locations.`, r`$B$ est en <b>centaines</b> d'euros : $B = 25$ représente 2 500 €.`] },
    { id: 'ino50', notion: 'asymptotes', enonce: r`Le prix d'une machine d'occasion, en euros, $t$ années après son achat, est modélisé par $P(t) = 2\,000\,e^{-0{,}3t} + 300$. Que signifie l'asymptote horizontale $y = 300$ en $+\infty$ ?`,
      choix: [r`Le prix baisse de 300 € par an, jusqu'à ce que la machine ne vaille plus rien`, r`La machine vaut 300 € à l'achat, puis sa valeur décroît avec le temps`, r`Avec le temps, le prix se rapproche de 300 € sans passer dessous : c'est un plancher`], bonne: 2,
      pourquoi: [r`La baisse n'est pas constante : forte au début, puis de plus en plus faible. 300 est un niveau, pas une baisse annuelle.`,
        r`À l'achat ($t = 0$), $P(0) = 2\,000 + 300 = 2\,300$ €.`,
        r`$e^{-0{,}3t} \to 0$ donc $P(t) \to 300$, et $P(t) > 300$ pour tout $t$.`] },
    // Questions d'interprétation, complément (ajout du 4 décembre)
    { id: 'ixo1', notion: 'ordre1', enonce: r`Lab 5 : le profit d'un monopole est $\Pi(q) = -0{,}75q^2 + 24q - 40$ (en milliers d'euros, $q$ en milliers d'unités), mais l'usine ne peut pas dépasser 12 milliers d'unités (droite en pointillé). L'optimum est au point $A$, en $q = 12$, où $\Pi'(12) = 6$. Un associé objecte : « à l'optimum, la dérivée doit être nulle ; 12 ne peut pas être la bonne quantité ». Qu'en penses-tu ?`,
      visuel: vue([{ f: pm, nom: 'Π(q)', nomEn: .3 }, verticale(12, 'capacité', .5326)], [0, 22], [-60, 180], [{ x: 12, y: pm(12), nom: 'A' }], { axes: ['q', 'Π'] }),
      choix: [r`Il a raison : il faut produire $q = 16$, là où $\Pi'(q) = 0$`, r`Il a tort : 12 est une borne de l'intervalle permis, où la condition $\Pi' = 0$ ne s'applique pas ; $\Pi'(12) > 0$ montre que la capacité freine l'entreprise`, r`Il a tort, mais pour une autre raison : $\Pi'(12) > 0$ signifie qu'en produisant un peu moins que 12, le profit augmenterait`], bonne: 1,
      pourquoi: [r`16 milliers d'unités dépassent la capacité de l'usine : ce point n'est pas dans l'intervalle $[0\,;12]$, on ne peut pas le retenir.`,
        r`La condition du premier ordre ne vaut qu'en un point <b>intérieur</b>. Sur $[0\,;12]$, $\Pi$ croît encore en 12 : le meilleur choix permis est la borne, et $\Pi'(12) = 6$ dit qu'un millier d'unités de capacité en plus rapporterait environ 6 000 €.`,
        r`C'est le sens inverse : $\Pi' > 0$ veut dire que le profit <b>monte</b> quand $q$ augmente. Produire moins le ferait baisser.`] },
    { id: 'ixo2', notion: 'eco', enonce: r`Même monopole du Lab 5 : $C(q) = 0{,}25q^2 + 6q + 40$ et $R(q) = 30q - 0{,}5q^2$. Sans contrainte, le profit est maximal en $q = 16$, mais l'usine ne peut produire que 12 milliers d'unités. Porter la capacité de 12 à 16 milliers d'unités coûterait 15 000 € (sur la même période). Faut-il investir ?`,
      choix: [r`Oui : 4 000 unités de plus, vendues environ 22 € l'une, rapportent environ 88 000 €`, r`Oui : $\Pi'(12) = 6 > 0$, donc produire davantage augmente le profit`, r`Non : passer de 12 à 16 ne fait gagner que $\Pi(16) - \Pi(12) = 152 - 140 = 12$ milliers d'euros de profit, moins que les 15 000 € de l'extension`], bonne: 2,
      pourquoi: [r`88 000 € serait un supplément de <b>recette</b>, pas de profit : il faut retirer le coût de production de ces unités.`,
        r`$\Pi'(12) > 0$ dit que le profit augmente, pas de combien sur 4 milliers d'unités. Et le gain se réduit en route ($\Pi'$ baisse jusqu'à 0 en 16).`,
        r`Le gain de profit est de 12 000 €, pour un coût de 15 000 € : l'extension ferait perdre environ 3 000 €. Le « coût de la contrainte » (12 000 €) est le maximum qu'il vaut la peine de payer pour la lever.`] },
    { id: 'ixo3', notion: 'ordre1', enonce: r`Pour ce même monopole du Lab 5, sans contrainte de capacité, le profit est maximal en $q^* = 16$, et on trouve $R'(16) = 14$ et $C'(16) = 14$. Un consultant conclut : « en 16, la dernière unité ne rapporte plus aucun profit ; l'entreprise ferait mieux de s'arrêter à 15 ». Qu'en penses-tu ?`,
      choix: [r`Il a raison : produire une unité qui ne rapporte aucun profit est inutile`, r`Il a tort : il faudrait même produire plus que 16, puisque la recette marginale (14) est encore positive`, r`Il a tort : avant 16, chaque millier d'unités rapporte plus qu'il ne coûte ($R' > C'$) ; s'arrêter à 15 ferait renoncer à une partie de ces gains`], bonne: 2,
      pourquoi: [r`$R' = C'$ en 16 ne vaut que pour la dernière unité. Toutes celles entre 15 et 16 rapportent encore un peu plus qu'elles ne coûtent : s'arrêter à 15, c'est un profit plus faible ($\Pi(15) < \Pi(16)$).`,
        r`Ce qui compte, c'est la recette marginale <b>moins</b> le coût marginal. Au-delà de 16, $C' > R'$ : chaque unité coûte plus qu'elle ne rapporte, même si $R'$ est positive.`,
        r`$R'(q) = 30 - q$ et $C'(q) = 0{,}5q + 6$ : $R' > C'$ tant que $q < 16$. On produit jusqu'à ce que la dernière unité rapporte exactement ce qu'elle coûte : c'est le sens de $\Pi'(16) = 0$.`] },
    { id: 'ixo4', notion: 'ordre1', enonce: r`Un consommateur retire d'une quantité $x$ d'un bien une satisfaction nette $S(x) = U(x) - 2x$ (en euros), où $U$ est croissante et concave et 2 € le prix unitaire. Il choisit la quantité $x^*$ telle que $S'(x^*) = 0$. Comment interpréter ce choix ?`,
      choix: [r`La dernière unité achetée lui apporte une utilité d'environ 2 €, exactement son prix`, r`Sa satisfaction nette est nulle en $x^*$ : il dépense autant qu'il reçoit`, r`Son utilité $U$ est maximale en $x^*$ : une unité de plus ne lui apporterait plus rien`], bonne: 0,
      pourquoi: [r`$S'(x^*) = U'(x^*) - 2 = 0$ donne $U'(x^*) = 2$ : il achète tant qu'une unité lui rapporte plus que son prix, et s'arrête quand l'utilité marginale tombe à 2 €. $S$ étant concave, c'est le maximum global (Proposition 5.6).`,
        r`C'est la <b>dérivée</b> de $S$ qui est nulle, pas $S$. En général $S(x^*) > 0$ : il a gagné à acheter.`,
        r`$U$ est croissante : $U'(x^*) = 2 > 0$, une unité de plus lui apporterait encore de l'utilité, mais moins que les 2 € qu'elle coûte. C'est $S$, pas $U$, qui est maximale.`] },
    { id: 'ixo5', notion: 'ordre1', enonce: r`On a tracé la <b>dérivée</b> $f'$ d'une fonction $f$ définie sur $\mathbb{R}$ (et non $f$). Elle s'annule en $x = 1$ et en $x = 3$. Que dire des extrema locaux de $f$ ?`,
      visuel: vue([{ f: x => (x - 1) ** 2 * (x - 3), nom: 'y = f′(x)', nomEn: .97 }], [-0.2, 4], [-5, 5]),
      choix: [r`$f$ admet un maximum local en 1 et un minimum local en 3`, r`$f$ admet seulement un minimum local, en 3 : en 1, $f'$ s'annule sans changer de signe`, r`$f$ admet un maximum local en 1, là où la courbe de $f'$ forme une bosse, et un minimum local en 3`], bonne: 1,
      pourquoi: [r`Deux zéros de $f'$ ne donnent pas forcément deux extrema. Avant et après 1, $f'$ reste négative : $f$ descend des deux côtés de 1.`,
        r`$f' \le 0$ jusqu'en 3 ($f$ décroît, avec une simple pause en 1), puis $f' > 0$ ($f$ croît) : un seul extremum, un minimum local en 3. Un point où $f'$ s'annule n'est qu'un candidat.`,
        r`La bosse est celle de la courbe de $f'$, pas de $f$. Pour $f$, il faut lire le <b>signe</b> de $f'$ : négatif avant et après 1, donc pas d'extremum en 1.`] },
    { id: 'ixo6', notion: 'ordre1', enonce: r`On a tracé le profit marginal $\Pi'(q)$ d'une entreprise pour $q \in [0\,;40]$ : il est décroissant sur tout l'intervalle et s'annule en $q = 20$. Que conclure sur $q = 20$ ?`,
      visuel: vue([{ f: q => 60 * Math.exp(-q / 10) - 60 * Math.exp(-2), nom: 'Π′(q)', nomEn: .2 }], [0, 40], [-12, 55], [], { axes: ['q', ''] }),
      choix: [r`Il maximise le profit, mais seulement parmi les quantités proches : il faudrait encore comparer avec 0 et 40`, r`Il maximise le profit parmi toutes les quantités de $[0\,;40]$ : $\Pi'$ décroissante signifie $\Pi'' \le 0$, donc $\Pi$ est concave`, r`On ne peut pas conclure sans connaître la valeur de $\Pi''(20)$`], bonne: 1,
      pourquoi: [r`Comparer aux bornes est inutile ici : une fonction concave qui a une tangente horizontale en un point intérieur y atteint son maximum <b>global</b> (Proposition 5.6).`,
        r`$\Pi' > 0$ avant 20 (le profit monte) et $\Pi' < 0$ après (il descend) sur tout l'intervalle. Plus directement : $\Pi'$ décroissante, c'est $\Pi'' \le 0$, $\Pi$ concave, et $\Pi'(20) = 0$ donne le maximum global.`,
        r`Le graphique suffit : $\Pi'$ décroissante sur tout l'intervalle donne le signe de $\Pi''$ partout, ce qui est plus fort que sa valeur en 20.`] },
    { id: 'ixo7', notion: 'ordre2', enonce: r`Pour un nouveau tarif, la recette $R$ d'une entreprise vérifie $R'(a) = 0$ et $R''(a) = 0$ en un point intérieur $a$. Un stagiaire écrit : « le test du second ordre échoue, donc $a$ n'est ni un maximum ni un minimum ». Qu'en penses-tu ?`,
      choix: [r`Il a raison : sans $R''(a) \neq 0$, il n'y a pas d'extremum en $a$`, r`Il a tort : $R''(a) = 0 \le 0$, donc la condition du second ordre donne un maximum local en $a$`, r`Il a tort : avec $R''(a) = 0$, tout est possible ; il faut étudier le signe de $R'$ autour de $a$`], bonne: 2,
      pourquoi: [r`Contre-exemple du cours : $x^4$ a un minimum en 0, alors que sa dérivée et sa dérivée seconde y sont nulles.`,
        r`$R''(a) \le 0$ est une condition <b>nécessaire</b> pour un maximum, pas suffisante. La condition suffisante exige $R''(a) < 0$ strictement.`,
        r`Quand $f'(a) = f''(a) = 0$, le cours conclut « on ne peut pas conclure » : $x^4$ (minimum), $-x^4$ (maximum) et $x^3$ (aucun). Le tableau de signes de $R'$ tranchera.`] },
    { id: 'ixo8', notion: 'ordre2', enonce: r`Une directrice affirme que la quantité $q_0$ maximise localement son profit. Le contrôleur de gestion vérifie : $q_0$ est intérieur, $\Pi'(q_0) = 0$ et $\Pi''(q_0) = 4$. Que doit-il lui répondre ?`,
      choix: [r`$q_0$ est un minimum local strict du profit : s'écarter un peu de $q_0$, dans un sens ou dans l'autre, augmente le profit`, r`Rien de sûr : la condition du second ordre n'est que suffisante, $q_0$ peut tout de même être un maximum`, r`Elle a raison : $\Pi''(q_0) > 0$ signifie que le profit marginal augmente, donc le profit est au plus haut`], bonne: 0,
      pourquoi: [r`$\Pi'(q_0) = 0$ et $\Pi''(q_0) > 0$ : condition suffisante d'un <b>minimum</b> local strict (Proposition 5.8). C'est le pire choix parmi les quantités voisines.`,
        r`Un maximum local en un point intérieur impose $\Pi''(q_0) \le 0$ (condition nécessaire, Proposition 5.7). Avec $\Pi''(q_0) = 4 > 0$, c'est exclu.`,
        r`$\Pi'' > 0$ : la courbe est en coupe, $q_0$ est au fond du creux. Un profit marginal qui passe de négatif à positif signale un minimum.`] },
    { id: 'ixo9', notion: 'ordre2', enonce: r`Une analyste observe que le coût moyen $M$ d'une entreprise atteint un minimum local strict en $q_0 = 50$, un point intérieur. Elle écrit dans son rapport : « donc $M'(50) = 0$ et $M''(50) > 0$ ». Qu'en penses-tu ?`,
      choix: [r`C'est juste : un minimum local strict impose $M'(50) = 0$ et $M''(50) > 0$, rien de moins`, r`C'est trop fort : seuls $M'(50) = 0$ et $M''(50) \ge 0$ sont garantis ; $M''(50)$ peut valoir 0`, r`C'est trop fort : on sait seulement $M'(50) = 0$, le signe de $M''(50)$ n'est pas garanti`], bonne: 1,
      pourquoi: [r`Contre-exemple : $x^4$ a un minimum local strict en 0, et pourtant sa dérivée seconde y vaut 0. La condition $f'' > 0$ est suffisante, pas nécessaire.`,
        r`Proposition 5.7 : un minimum local intérieur donne $M' = 0$ et $M'' \ge 0$. L'inégalité stricte n'est pas garantie (Lab 5, exercice 2, affirmation 5).`,
        r`On en sait plus : la condition nécessaire du second ordre donne $M''(50) \ge 0$. Un minimum ne peut pas avoir $M'' < 0$, ce serait un maximum strict.`] },
    { id: 'ixo10', notion: 'ordre2', enonce: r`On sait que $f'(1) = 0$ et $f'(3) = 0$. On a tracé la <b>dérivée seconde</b> $f''$ (et non $f$) ; les points $A$ et $B$ ont pour abscisses 1 et 3. Que dire de $f$ en 1 et en 3 ?`,
      visuel: vue([{ f: x => 2 * (x - 2), nom: 'y = f″(x)', nomEn: .95 }], [0, 4], [-4.5, 4.5], [{ x: 1, y: -2, nom: 'A' }, { x: 3, y: 2, nom: 'B', dessus: true }]),
      choix: [r`Un minimum local en 1 et un maximum local en 3`, r`Aucun extremum : $f''$ change de signe entre 1 et 3, ce sont des points d'inflexion`, r`Un maximum local en 1 et un minimum local en 3`], bonne: 2,
      pourquoi: [r`C'est l'inverse : $f'' < 0$ (courbe en chapeau) va avec un maximum, $f'' > 0$ (en coupe) avec un minimum.`,
        r`Le changement de signe de $f''$ a lieu en 2, pas en 1 ni en 3 : c'est en 2 que $f$ a un point d'inflexion. En 1 et en 3, $f''$ n'est pas nulle.`,
        r`$f'(1) = 0$ et $f''(1) < 0$ (le point $A$ est sous l'axe) : maximum local strict. $f'(3) = 0$ et $f''(3) > 0$ : minimum local strict (Proposition 5.8).`] },
    { id: 'ixo11', notion: 'ordre2', enonce: r`Application du cours : $\Pi(Q) = -0{,}01Q^2 + 6Q - 200$ sur $[100\,;1000]$, avec $\Pi'(300) = 0$ et $\Pi''(Q) = -0{,}02$ pour tout $Q$. Pourquoi peut-on dire que $Q = 300$ est le maximum <b>global</b> sans comparer avec les bornes 100 et 1000 ?`,
      choix: [r`Parce que $\Pi'' < 0$ sur tout l'intervalle : $\Pi$ est concave, et un point critique intérieur d'une fonction concave est son maximum global`, r`Parce que $\Pi''(300) < 0$ : la condition du second ordre donne toujours un maximum global`, r`Parce que $\Pi$ est continue sur l'intervalle fermé $[100\,;1000]$ : le théorème de Weierstrass place le maximum en 300`], bonne: 0,
      pourquoi: [r`C'est le signe de $\Pi''$ sur <b>tout</b> l'intervalle qui compte : concavité, puis Proposition 5.6. Le test en un point dit « local » ; la concavité partout dit « global ».`,
        r`La condition en un seul point ne donne qu'un maximum <b>local</b> : elle ne dit rien des quantités éloignées de 300.`,
        r`Weierstrass garantit qu'un maximum existe, sans dire où. Il faudrait alors comparer les points candidats, bornes comprises.`] },
    { id: 'ixo12', notion: 'global', enonce: r`Pour un nouveau produit, une entreprise trouve $\Pi'(q) < 0$ pour tout $q \in [0\,;50]$, avec $\Pi(0) = -20$ (ses coûts fixes). Quelle production maximise son profit sur $[0\,;50]$ ?`,
      choix: [r`Aucune : le profit n'a pas de maximum, puisque $\Pi'$ ne s'annule jamais`, r`$q = 50$, la plus grande production possible, puisque le maximum est forcément à une borne`, r`$q = 0$ : chaque unité produite fait baisser le profit ; la perte la plus faible est celle des seuls coûts fixes`], bonne: 2,
      pourquoi: [r`$\Pi$ est continue sur un intervalle fermé borné : un maximum existe (Weierstrass). Comme aucun point intérieur n'annule $\Pi'$, il est à une borne.`,
        r`Il est bien à une borne, mais laquelle ? $\Pi$ décroît sur tout l'intervalle : 50 donne au contraire le <b>plus petit</b> profit.`,
        r`$\Pi$ décroissante : son maximum sur $[0\,;50]$ est en 0. Dans ce modèle, produire ne fait qu'aggraver la perte de 20 due aux coûts fixes.`] },
    { id: 'ixo13', notion: 'global', enonce: r`Application du cours : $\Pi(Q) = -0{,}01Q^2 + 6Q - 200$, maximal en $Q = 300$ sans contrainte. De nouveaux contrats imposent de produire entre 400 et 1 000 unités. Quelle production choisir ?`,
      choix: [r`$Q = 400$ : sur $[400\,;1000]$, le profit ne fait que baisser, donc la meilleure production permise est la plus proche du sommet`, r`$Q = 300$ reste le bon choix, puisque c'est le point critique de $\Pi$`, r`$Q = 1\,000$ : quand le point critique sort de l'intervalle, le maximum est à la borne qui produit le plus`], bonne: 0,
      pourquoi: [r`$\Pi'(Q) = -0{,}02Q + 6 < 0$ pour $Q > 300$ : $\Pi$ décroît sur $[400\,;1000]$. Points candidats : seulement les bornes, $\Pi(400) = 600$ et $\Pi(1000) = -4\,200$.`,
        r`300 n'est pas une production permise par les contrats : un point critique hors de l'intervalle n'est pas un candidat.`,
        r`Il n'y a pas de règle « la plus grande borne » : il faut comparer. Ici $\Pi(1000) = -4\,200$ contre $\Pi(400) = 600$.`] },
    { id: 'ixo14', notion: 'global', enonce: r`Une entreprise étudie son profit pour une production $q \in\, ]0\,;100[$ (bornes exclues), et constate que $\Pi$ est continue et strictement croissante sur cet intervalle. Un associé affirme : « d'après le théorème de Weierstrass, il existe une production qui maximise le profit ». A-t-il raison ?`,
      choix: [r`Oui : $\Pi$ est continue, c'est la seule hypothèse dont le théorème a besoin ici`, r`Non : l'intervalle n'est pas fermé ; $\Pi$ croît, donc toute production est battue par une plus grande`, r`Non : le théorème de Weierstrass ne s'applique qu'aux fonctions concaves`], bonne: 1,
      pourquoi: [r`Le théorème exige aussi un intervalle <b>fermé et borné</b> $[a\,;b]$. Contre-exemple du cours : $f(x) = x$ sur $]0\,;1[$ n'a ni maximum ni minimum.`,
        r`Pour tout $q < 100$, une production un peu plus grande fait mieux : aucune ne donne le maximum. En pratique, il faudrait inclure la borne 100 dans l'étude.`,
        r`Weierstrass ne demande pas la concavité : continuité et intervalle fermé borné suffisent. C'est l'hypothèse « fermé » qui manque ici.`] },
    { id: 'ixo15', notion: 'global', enonce: r`On cherche les extrema globaux de $f(x) = x^4 - 8x^2 + 3$ sur $[-1\,;3]$. Un étudiant trouve les points critiques $-2$, $0$ et $2$, vérifie que $f''(0) = -16 < 0$, et annonce : « le maximum global vaut $f(0) = 3$ ». Qu'en penses-tu ?`,
      choix: [r`Il oublie le point critique $-2$, qui annule aussi $f'$ et peut donner un maximum plus grand`, r`C'est juste : $f'(0) = 0$ et $f''(0) < 0$ confirment le maximum`, r`Il oublie les bornes : $f(3) = 12$ dépasse $f(0) = 3$, le maximum global est atteint en $x = 3$`], bonne: 2,
      pourquoi: [r`$-2$ n'appartient pas à $[-1\,;3]$ : ce n'est pas un candidat. Ce qui manque, ce sont les bornes.`,
        r`$f''(0) < 0$ ne donne qu'un maximum <b>local</b>. Pour le global, on compare la valeur de $f$ en tous les candidats, bornes comprises.`,
        r`Candidats : $0$ et $2$ (intérieurs), $-1$ et $3$ (bornes). $f(-1) = -4$, $f(0) = 3$, $f(2) = -13$, $f(3) = 12$ : maximum global 12 en 3, minimum global $-13$ en 2.`] },
    { id: 'ixo16', notion: 'global', enonce: r`Lab 5 : voici la courbe de $f(x) = 3x^2 - x^3$ sur $]-2\,;3]$ ; le point d'abscisse $-2$ est <b>exclu</b> (la courbe s'approche de la hauteur 20 sans l'atteindre). Que dire des extrema globaux de $f$ sur cet intervalle ?`,
      visuel: vue([{ f: x => (x > -2 && x <= 3 ? lab5(x) : NaN), nom: 'y = f(x)', nomEn: .62 }], [-2, 3.2], [-2, 22]),
      choix: [r`Pas de maximum global ; le minimum global vaut 0, atteint en 0 et en 3`, r`Maximum global 4, atteint en 2 ; minimum global 0, atteint en 0`, r`Maximum global 20, atteint en $-2$ ; minimum global 0, atteint en 0 et en 3`], bonne: 0,
      pourquoi: [r`Près de $-2$, $f$ prend des valeurs aussi proches de 20 qu'on veut, sans l'atteindre : aucun point ne donne le maximum. Le minimum 0 est atteint deux fois : $f(0) = 0$ et $f(3) = 0$.`,
        r`4 n'est qu'un maximum <b>local</b> : près de $-2$, $f$ dépasse largement 4 (par exemple $f(-1{,}5) = 10{,}125$).`,
        r`$-2$ est exclu de l'intervalle : $f(-2)$ ne compte pas. L'intervalle n'est pas fermé, Weierstrass ne garantit rien.`] },
    { id: 'ixo17', notion: 'extrema', enonce: r`Le profit d'une entreprise, en milliers d'euros, selon la quantité $q$, est tracé ci-dessous : il est constant, égal à 50, pour toute quantité entre 10 et 20, et plus faible ailleurs. Que dire de la quantité $q = 15$ (point $A$) ?`,
      visuel: vue([{ f: q => (q < 10 ? 50 - .5 * (q - 10) ** 2 : q <= 20 ? 50 : 50 - .5 * (q - 20) ** 2), nom: 'Π(q)', nomEn: .95 }], [0, 30], [0, 60], [{ x: 15, y: 50, nom: 'A', dessus: true }], { axes: ['q', 'Π'] }),
      choix: [r`Elle donne un maximum global, mais pas strict : toute quantité entre 10 et 20 rapporte autant`, r`Elle ne donne pas de maximum, car le maximum d'une fonction doit être atteint en un seul point`, r`Elle donne un maximum local strict, mais pas global`], bonne: 0,
      pourquoi: [r`$\Pi(15) = 50 \ge \Pi(q)$ pour tout $q$ : c'est un maximum global. Il n'est pas strict, puisque d'autres quantités atteignent la même valeur. L'entreprise a le choix entre 10 et 20.`,
        r`La définition demande $\Pi(q) \le \Pi(15)$ pour tout $q$ (inégalité large) : rien n'interdit que plusieurs points atteignent le maximum.`,
        r`« Strict » exigerait que les quantités voisines rapportent strictement moins ; ici elles rapportent autant. Et 50 est la plus grande valeur de toute la courbe : c'est global.`] },
    { id: 'ixo18', notion: 'extrema', enonce: r`Lab 5 : $f(x) = x^4 - 2x^2$ admet sur $\mathbb{R}$ un minimum global égal à $-1$, atteint en $x = -1$ et en $x = 1$. Un étudiant objecte : « c'est impossible, un minimum global est unique ». Qu'en penses-tu ?`,
      choix: [r`Il a raison : l'un des deux points n'est qu'un minimum local, l'autre est le minimum global`, r`Il a tort : la <b>valeur</b> du minimum global est unique, mais elle peut être atteinte en plusieurs points`, r`Il a raison : $f$ étant paire, on ne garde que le point $x = 1$, situé dans $[0\,;+\infty[$, et on écarte $-1$`], bonne: 1,
      pourquoi: [r`$f(-1) = f(1) = -1$ : aucun des deux n'est plus bas que l'autre, et $f(x) \ge -1$ pour tout $x$. Les deux sont des minima globaux.`,
        r`$f(x) + 1 = (x^2 - 1)^2 \ge 0$ : $-1$ est la plus petite valeur, atteinte exactement en $-1$ et en $1$. $f$ étant paire, ce qui se passe en 1 se reproduit en $-1$.`,
        r`La parité sert à réduire l'<b>étude</b>, puis on complète par symétrie : le minimum atteint en 1 l'est aussi en $-1$. On ne jette pas la moitié des résultats.`] },
    { id: 'ixo19', notion: 'asymptotes', enonce: r`Deux modèles de ventes cumulées d'un produit, en milliers d'unités, $t$ mois après le lancement : $V_1(t) = 50\left(1 - e^{-0{,}5t}\right)$ et $V_2(t) = 15\ln(1 + t)$. Leurs courbes sont tracées sur les 14 premiers mois. Lequel des deux modèles prévoit une saturation du marché ?`,
      visuel: vue([{ f: ventes, nom: 'V₁', nomEn: .97 }, { f: t => 15 * Math.log(1 + t), nom: 'V₂', nomEn: .97, nomDessous: true }], [0, 14], [0, 60], [], { axes: ['t', ''] }),
      choix: [r`Les deux : leurs courbes s'aplatissent, les ventes finissent par plafonner`, r`Aucun : une asymptote horizontale voudrait dire que les ventes s'arrêtent à une date précise`, r`Seulement $V_1$ : elle tend vers 50 (asymptote horizontale $y = 50$), alors que $V_2$ tend vers $+\infty$, même si elle ralentit`], bonne: 2,
      pourquoi: [r`S'aplatir (croître de moins en moins vite, être concave) ne veut pas dire plafonner : $\ln(1 + t) \to +\infty$. $V_2$ finit par dépasser 50 (vers $t = 27$).`,
        r`Une asymptote horizontale ne fixe pas de date : la courbe s'en approche indéfiniment. Les ventes continuent, de plus en plus faibles.`,
        r`$e^{-0{,}5t} \to 0$ donc $V_1(t) \to 50$ : le marché sature à 50 000 unités. $V_2$ croît sans limite : pas de saturation dans ce modèle, malgré l'apparence du graphique.`] },
    { id: 'ixo20', notion: 'asymptotes', enonce: r`Le coût, en milliers d'euros, pour éliminer $p$ % de la pollution d'une usine est $C(p) = \dfrac{80p}{100 - p}$, pour $p \in [0\,;100[$. Sa courbe admet l'asymptote verticale $p = 100$. Comment l'interpréter ?`,
      choix: [r`Éliminer toute la pollution est impossible : plus on approche de 100 %, plus le coût explose`, r`Le coût est plafonné : il ne dépasse jamais 100 milliers d'euros, même près de 100 %`, r`Le coût augmente au même rythme jusqu'à 100 %, puis devient infini d'un coup`], bonne: 0,
      pourquoi: [r`$\displaystyle\lim_{p \to 100^-} C(p) = +\infty$ : chaque point de dépollution supplémentaire coûte de plus en plus cher, et 100 % n'est jamais atteint (90 % coûtent 720, 95 % coûtent 1 520).`,
        r`Ce serait une asymptote <b>horizontale</b> $y = 100$. Ici la droite $p = 100$ est verticale : c'est $p$ qui est bloqué, et $C(p) \to +\infty$.`,
        r`Le rythme n'est pas constant : de 90 % à 95 %, le coût double (de 720 à 1 520 milliers d'euros). La hausse s'accélère avant 100 %.`] },
    { id: 'ixo21', notion: 'etude', enonce: r`Étude de cas TrotiGo : le prix moyen est $p(x) = 14 - 0{,}2x$ euros et la recette $R(x) = x\,p(x) = 14x - 0{,}2x^2$ centaines d'euros ($x$ en centaines de locations par semaine). La responsable commerciale affirme : « passer de 1 500 à 3 000 locations par semaine doublera notre chiffre d'affaires ». Qu'en penses-tu ?`,
      choix: [r`Elle a raison : $R'(x) = 14 - 0{,}4x > 0$ sur $[15\,;30]$, la recette augmente, donc doubler le volume double la recette`, r`Elle a tort : le volume double, mais le prix moyen baisse de 11 € à 8 € ; la recette n'est multipliée que par environ 1,45`, r`Elle a tort : comme le prix baisse quand le volume monte, la recette diminue entre 1 500 et 3 000 locations`], bonne: 1,
      pourquoi: [r`Une recette croissante n'est pas une recette proportionnelle au volume : elle augmente, mais moins vite que le nombre de locations.`,
        r`$R(15) = 15 \times 11 = 165$ et $R(30) = 30 \times 8 = 240$ centaines d'euros : $\dfrac{240}{165} \approx 1{,}45$. La baisse de prix mange une partie du gain de volume.`,
        r`$R'(x) = 14 - 0{,}4x > 0$ tant que $x < 35$ : entre 15 et 30, la hausse du volume l'emporte encore sur la baisse du prix. La recette monte, sans doubler.`] },
    { id: 'ixo22', notion: 'etude', enonce: r`On a tracé une fonction $f$ et sa dérivée $f'$, sans dire laquelle est laquelle : les courbes $C_1$ et $C_2$. Laquelle est la courbe de $f'$, et pourquoi ?`,
      visuel: vue([{ f: x => (1 - x) * Math.exp(-x), nom: 'C₁', nomEn: .45, nomDessous: true }, { f: xe, nom: 'C₂', nomEn: .35 }], [-0.5, 6], [-1, 2.6]),
      choix: [r`$C_2$, car elle est négative là où $C_1$ descend et positive là où $C_1$ monte`, r`$C_2$, car une dérivée passe toujours par l'origine, comme $C_2$ ici`, r`$C_1$, car elle coupe l'axe des abscisses exactement là où $C_2$ a sa tangente horizontale`], bonne: 2,
      pourquoi: [r`$C_1$ descend jusqu'en $x = 2$ environ, alors que $C_2$ n'est négative que pour $x < 0$ : le critère ne colle pas. C'est le signe de $f'$ qui donne le sens de variation de $f$, pas l'inverse.`,
        r`Rien n'oblige une dérivée à s'annuler en 0. Ici $C_1$ vaut 1 en 0.`,
        r`Au sommet de $C_2$ ($x = 1$), la tangente est horizontale et $C_1$ s'annule. $C_1 > 0$ là où $C_2$ monte, $C_1 < 0$ là où elle descend : $C_1$ est $f'$ (ici $f(x) = x\,e^{-x}$).`] },
    { id: 'ixo23', notion: 'concavite', enonce: r`L'utilité d'un salarié pour un revenu mensuel $x$ est $U(x) = \sqrt{x}$, strictement concave, et sa satisfaction sur deux mois est $U(x_1) + U(x_2)$. Il a le choix entre 2 000 € chaque mois, ou 1 000 € le premier mois et 3 000 € le second. Que préfère-t-il ?`,
      choix: [r`Il est indifférent : il touche 4 000 € dans les deux cas`, r`Le revenu irrégulier : les 1 000 € de plus du second mois lui apportent plus que ce que lui coûtent les 1 000 € de moins du premier`, r`Le revenu régulier : par concavité, $U(2\,000) > \frac{1}{2}U(1\,000) + \frac{1}{2}U(3\,000)$, soit $2U(2\,000) > U(1\,000) + U(3\,000)$`], bonne: 2,
      pourquoi: [r`Le total en euros est le même, pas l'utilité : $2\sqrt{2\,000} \approx 89{,}4$ contre $\sqrt{1\,000} + \sqrt{3\,000} \approx 86{,}4$.`,
        r`C'est le raisonnement d'une utilité <b>convexe</b>. Avec $U$ concave, l'utilité marginale baisse : les 1 000 € perdus à bas revenu pèsent plus que les 1 000 € gagnés à haut revenu.`,
        r`C'est la Définition 5.2 avec $\alpha = \frac{1}{2}$ : la corde est sous le graphe. Un agent à utilité concave préfère un revenu régulier à un revenu irrégulier de même total.`] },
    { id: 'ixo24', notion: 'concavite', enonce: r`La production d'un atelier selon le nombre $L$ de salariés, $Q(L)$, est tracée ci-dessous ; $I$ est son point d'inflexion. Que montre la courbe ?`,
      visuel: vue([{ f: L => 100 / (1 + Math.exp(-(L - 10) / 2)), nom: 'Q(L)', nomEn: .95, nomDessous: true }], [0, 25], [0, 105], [{ x: 10, y: 50, nom: 'I' }], { axes: ['L', 'Q'] }),
      choix: [r`Au-delà de $I$, la production diminue quand on embauche : la courbe devient concave`, r`Avant $I$, chaque salarié en plus ajoute plus que le précédent ; après $I$, moins, mais la production augmente encore`, r`$I$ est l'effectif qui maximise la production : au-delà, embaucher ne sert plus à rien`], bonne: 1,
      pourquoi: [r`Après $I$, la courbe monte toujours : $Q$ est croissante. Concave ne veut pas dire décroissante.`,
        r`Convexe puis concave : la productivité marginale $Q'$ augmente jusqu'en $I$, où elle est la plus forte, puis diminue. $I$ marque le début des rendements décroissants.`,
        r`La production n'a pas de maximum sur le graphique : elle augmente partout. En $I$, c'est le <b>supplément</b> apporté par un salarié, $Q'$, qui est maximal.`] },
    { id: 'ixo25', notion: 'eco', enonce: r`Lab 5 : le coût total est $C(Q) = Q^3 - 6Q^2 + 20Q + 32$ (en centaines d'euros, $Q$ en centaines d'unités). L'entreprise produit $Q = 4$, où son coût moyen est minimal : 20 € par unité, et $C'(4) = 20$. Un client propose une commande supplémentaire d'une centaine d'unités, payée 30 € l'unité. Que conclure ?`,
      choix: [r`Elle est rentable : cette centaine coûte $C(5) - C(4) = 27$ centaines d'euros, soit 27 € l'unité, moins que 30 €`, r`Elle est rentable, et rapporte 10 € par unité, puisque le coût moyen est de 20 €`, r`Elle n'est pas rentable : au-delà de $Q = 4$, le coût moyen augmente, donc toute unité en plus fait perdre de l'argent`], bonne: 0,
      pourquoi: [r`$C(5) = 107$ et $C(4) = 80$ : la centaine supplémentaire coûte 2 700 €, la commande rapporte 3 000 €, soit un gain d'environ 300 €.`,
        r`Ce qu'il faut comparer au prix, c'est le coût des unités <b>en plus</b>, pas le coût moyen. Et le coût marginal augmente en route : de 20 € en $Q = 4$, il monte, d'où 27 € par unité en moyenne pour cette centaine.`,
        r`Le coût moyen qui monte un peu (de 20 à 21,40 €) ne dit pas que la commande fait perdre de l'argent : elle coûte 27 € l'unité et rapporte 30 €.`] },
  ],
};
