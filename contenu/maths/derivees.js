// Chapitre 3 : les dérivées.
// Source : Cours 3_Derivees, Lab 3_Derivees, Étude de cas module 3 (ClairIA). Notations du cours conservées.
import { fr, nb, tirer, entier } from '../../outils.js';
const r = String.raw;

// Courbe des questions de lecture graphique sur le signe de f' (Lab 3, exercice 2).
const courbeLue = { type: 'courbe', x: [-4, 4], y: [-1.6, 3.6], courbes: [{ f: x => (x ** 3 - 12 * x) / 8 + 1 }] };

// Polynôme en LaTeX à partir de ses coefficients, du plus haut degré à la constante : poly([3, 0, -5]) -> 3x^{2} - 5
function poly(cs, v = 'x') {
  let s = '';
  cs.forEach((c, i) => {
    if (!c) return;
    const n = cs.length - 1 - i, a = Math.abs(c);
    const corps = (a === 1 && n ? '' : fr(a, 4)) + (n === 0 ? '' : n === 1 ? v : `${v}^{${n}}`);
    s += s ? ` ${c < 0 ? '-' : '+'} ${corps}` : (c < 0 ? '-' : '') + corps;
  });
  return s || '0';
}
const pgcd = (a, b) => (b ? pgcd(b, a % b) : Math.abs(a));
const par = t => (t.startsWith('-') ? `(${t})` : t); // parenthèses autour d'un nombre négatif
const un = k => (Math.abs(k) === 1 ? '' : Math.abs(k)); // coefficient devant une parenthèse : on n'écrit pas « 1( »
const p = n => par(String(n)); // nombre, entre parenthèses s'il est négatif
const xa = a => (a < 0 ? `x + ${-a}` : `x - ${a}`); // le facteur (x - a) de la tangente, écrit sans « - (-2) »
const sens = pente => (pente > .05 ? 'la tangente monte' : pente < -.05 ? 'la tangente descend' : 'la tangente est horizontale');

const carre = x => x * x;
// Même allure que la courbe de l'exercice 2 du Lab : sommet (-1, 2), creux (1, 0), passe par (0, 1), (-3, -2) et (3, 4).
const lab = x => 1 - 1.53125 * x + .5625 * x ** 3 - .03125 * x ** 5;
const ex315 = x => x ** 3 - 3 * x * x - 9 * x + 5;   // Exemple 3.15
const coutLab = x => .02 * x * x + 15 * x + 500;     // Lab, exercice 3
const benef = x => (-x * x + 90 * x - 300) / (x + 20); // ClairIA, en milliers d'euros
const tarif = x => (x <= 0 ? NaN : x <= 10 ? 5 : x < 10.07 ? NaN : 8); // Exemple 3.7 (la coupure évite un trait vertical)

const courbeCarre = (plus = {}) => ({
  type: 'courbe', x: [-3, 3], y: [-2, 9],
  courbes: [{ f: carre, nom: 'y = x²', nomEn: .93 }],
  point: { x: 1, tangente: true },
  lecture: ({ x, pente }) => r`en $x = ${fr(x, 2, true)}$ : pente de la tangente $\approx ${fr(pente, 2, true)}$<small>${sens(pente)}</small>`,
  ...plus,
});
const courbeLab = (plus = {}) => ({
  type: 'courbe', x: [-3, 3], y: [-2, 4.5],
  courbes: [{ f: lab, nom: 'y = f(x)', nomEn: .9 }],
  point: { x: 0, tangente: true },
  reperes: [{ x: -1, y: 2, nom: 'sommet', dessus: true }, { x: 1, y: 0, nom: 'creux' }],
  lecture: ({ x, pente }) => r`en $x = ${fr(x, 2, true)}$ : $f'(x) \approx ${fr(pente, 2, true)}$<small>${pente > .05 ? "f′ &gt; 0 : la courbe monte" : pente < -.05 ? "f′ &lt; 0 : la courbe descend" : "f′ = 0 : tangente horizontale"}</small>`,
  ...plus,
});
const courbeTarif = () => ({
  type: 'courbe', x: [0, 20], y: [0, 10], axes: ['x (kg)', 'S (€)'],
  courbes: [{ f: tarif, nom: 'S(x)', nomEn: .9 }],
  point: { x: 6, pas: .5, min: .5 },
  reperes: [{ x: 10, y: 5, nom: '5 € jusqu\'à 10 kg inclus' }],
  lecture: ({ x, y }) => r`colis de $${fr(x, 1)}$ kg : $S(x) = ${fr(y, 0)}$ €<small>à gauche de 10 le tarif vaut 5, à droite il vaut 8</small>`,
});
const courbe315 = (plus = {}) => ({
  type: 'courbe', x: [-4, 6], y: [-30, 20],
  courbes: [{ f: ex315, nom: 'y = f(x)', nomEn: .93 }],
  point: { x: 0, tangente: true },
  reperes: [{ x: -1, y: 10, nom: 'maximum local', dessus: true }, { x: 3, y: -22, nom: 'minimum local' }, { x: 1, y: -6, nom: 'inflexion' }],
  lecture: ({ x, pente }) => r`$f'(${fr(x, 2, true)}) \approx ${fr(pente, 2, true)}$ et $f''(${fr(x, 2, true)}) \approx ${fr(6 * x - 6, 2, true)}$<small>${pente > .05 ? 'f monte' : pente < -.05 ? 'f descend' : 'tangente horizontale'}, courbe ${6 * x - 6 > .05 ? 'convexe (en coupe)' : 6 * x - 6 < -.05 ? 'concave (en chapeau)' : 'au point d\'inflexion'}</small>`,
  ...plus,
});

// Graphiques des questions d'interprétation (ajout du 4 décembre) : sans point à déplacer, la réponse se lit sur la courbe.
const ivCourbe = (x, y, courbes, plus = {}) => ({ type: 'courbe', x, y, courbes, ...plus });
const ivDerivee = ivCourbe([-3, 3], [-5.5, 2], [{ f: x => (x + 1) * (2 - x) / 2, nom: 'y = f′(x)', nomEn: .45 }]);
const ivRecette = ivCourbe([0, 400], [0, 7000], [{ f: x => 50 * x - 0.1 * x * x, nom: 'R(x)', nomEn: .96 }], { axes: ['x (unités)', 'R (€)'] });

export default {
  id: 'derivees',
  nom: 'Dérivées',
  quoi: "Mesurer à quelle vitesse une fonction monte ou descend.",
  notions: [
    /* ------------------------------------------------------------------ */
    {
      id: 'taux', nom: "Taux d'accroissement et nombre dérivé",
      etapes: [
        { titre: 'La pente moyenne entre deux points',
          texte: r`<p class="idee">Sur une droite, la pente dit de combien $y$ monte quand $x$ avance de 1. Sur une courbe, cette pente change sans arrêt. On commence donc par une pente <b>moyenne</b>, entre deux points.</p>
            <p><b>Définition 3.1.</b> La droite qui passe par les points $(a, f(a))$ et $(b, f(b))$ s'appelle la <b>sécante</b>. Sa pente est le <b>taux d'accroissement moyen</b> de $f$ entre $a$ et $b$ :</p>
            <div class="regle">$$\dfrac{f(b) - f(a)}{b - a}$$</div>
            <p>En haut : de combien $f$ a varié. En bas : de combien $x$ a avancé.</p>
            <p class="note">Ici $f(x) = x^2$ et $a = 1$. Déplace le second point $b$ avec le curseur : la sécante pivote et sa pente change.</p>`,
          visuel: { type: 'courbe', x: [0, 4], y: [0, 14],
            courbes: [{ f: carre, nom: 'y = x²', nomEn: .82 }, { f: (x, p) => 1 + (p.b + 1) * (x - 1), pointille: true, nom: 'sécante', nomEn: .2 }],
            params: [{ id: 'b', nom: 'second point $b$', min: 1.1, max: 3.5, pas: .1, val: 3 }],
            reperes: p => [{ x: 1, y: 1, nom: 'a = 1' }, { x: p.b, y: p.b * p.b, nom: 'b', dessus: true }],
            lecture: ({ p }) => r`entre $1$ et $${fr(p.b)}$ : $\dfrac{${fr(p.b * p.b)} - 1}{${fr(p.b)} - 1} = ${fr(p.b + 1)}$<small>c'est la pente de la sécante</small>` } },
        { titre: r`Exemple résolu : $x^2$ entre 1 et 3`,
          texte: r`<p>Exemple 3.1 du cours : pour $f(x) = x^2$, calculer le taux d'accroissement moyen entre $a = 1$ et $b = 3$.</p>
            <div class="piege"><b>Piège.</b> Garde le même ordre en haut et en bas : $f(b) - f(a)$ au numérateur, $b - a$ au dénominateur.</div>`,
          lignes: [
            [r`On calcule les deux images.`, r`f(1) = 1^{2} = 1 \qquad f(3) = 3^{2} = 9`],
            [r`On applique la formule.`, r`\dfrac{f(3) - f(1)}{3 - 1} = \dfrac{9 - 1}{2}`],
            [r`On calcule.`, r`\dfrac{8}{2} = 4`],
            [r`Lecture : entre 1 et 3, $f$ gagne en moyenne 4 chaque fois que $x$ avance de 1. C'est la pente de la sécante qui passe par $(1, 1)$ et $(3, 9)$.`, ''],
          ],
          visuel: { type: 'courbe', x: [0, 4], y: [0, 14],
            courbes: [{ f: carre, nom: 'y = x²', nomEn: .82 }, { f: x => 4 * x - 3, pointille: true, nom: 'sécante, pente 4', nomEn: .42, nomDessous: true }],
            reperes: [{ x: 1, y: 1, nom: '(1, 1)' }, { x: 3, y: 9, nom: '(3, 9)', dessus: true }],
            lecture: () => r`$\dfrac{f(3) - f(1)}{3 - 1} = \dfrac{9 - 1}{2} = 4$` } },
        { titre: 'Rapprocher les deux points',
          texte: r`<p class="idee">Une moyenne sur un grand intervalle renseigne mal sur ce qui se passe en un point précis. On rapproche donc le second point du premier.</p>
            <p>On note $h$ l'écart entre les deux points : $b = a + h$. Le taux d'accroissement s'écrit alors :</p>
            <div class="regle">$$\dfrac{f(a + h) - f(a)}{h}$$</div>
            <p>Avec $f(x) = x^2$ et $a = 2$ :</p>
            <ul><li>$h = 1$ : le taux vaut $5$</li><li>$h = 0{,}1$ : le taux vaut $4{,}1$</li><li>$h = 0{,}01$ : le taux vaut $4{,}01$</li></ul>
            <p>Plus $h$ est petit, plus le taux se rapproche de 4. Réduis $h$ avec le curseur.</p>`,
          visuel: { type: 'courbe', x: [0, 4.5], y: [0, 18],
            courbes: [{ f: carre, nom: 'y = x²', nomEn: .88 }, { f: (x, p) => 4 + (4 + p.h) * (x - 2), pointille: true, nom: 'sécante', nomEn: .33 }],
            params: [{ id: 'h', nom: 'écart $h$', min: .05, max: 2, pas: .05, val: 2 }],
            reperes: p => [{ x: 2, y: 4, nom: 'a = 2' }, { x: 2 + p.h, y: (2 + p.h) ** 2, nom: 'a + h', dessus: true }],
            lecture: ({ p }) => r`$h = ${fr(p.h)}$ : $\dfrac{f(2 + h) - f(2)}{h} = ${fr(4 + p.h)}$<small>quand $h$ se rapproche de 0, le taux se rapproche de 4</small>` } },
        { titre: 'Le nombre dérivé',
          texte: r`<p class="idee">Le nombre dérivé $f'(a)$ est la valeur dont le taux d'accroissement se rapproche quand $h$ devient minuscule.</p>
            <p><b>Définition 3.2.</b></p>
            <div class="regle">$$f'(a) = \lim_{h \to 0} \dfrac{f(a + h) - f(a)}{h}$$</div>
            <p>« $\lim_{h \to 0}$ » se lit « limite quand $h$ tend vers 0 » : ce que devient l'expression quand $h$ se rapproche de 0. Si cette limite existe, on dit que $f$ est <b>dérivable</b> en $a$.</p>
            <p><b>Définition 3.4.</b> $f'(a)$ s'appelle aussi le <b>taux d'accroissement instantané</b> de $f$ en $a$ : la vitesse de variation exactement au point $a$, et non plus en moyenne sur un intervalle.</p>
            <div class="piege"><b>Piège.</b> Ne remplace pas $h$ par 0 dès le début : tu obtiendrais $\dfrac{0}{0}$, qui ne veut rien dire. On simplifie d'abord par $h$, on remplace ensuite.</div>`,
          visuel: false },
        { titre: r`Exemple résolu : $f'(2)$ pour $f(x) = x^2$`,
          texte: r`<p>Exemple 3.2 du cours : déterminer $f'(2)$ à l'aide de la définition.</p>`,
          lignes: [
            [r`On écrit le taux d'accroissement entre $2$ et $2 + h$.`, r`\dfrac{f(2+h) - f(2)}{h} = \dfrac{(2+h)^{2} - 2^{2}}{h}`],
            [r`On développe $(2+h)^2$ avec $(a+b)^2 = a^2 + 2ab + b^2$.`, r`\dfrac{4 + 4h + h^{2} - 4}{h} = \dfrac{4h + h^{2}}{h}`],
            [r`On met $h$ en facteur en haut et on simplifie (permis, car $h \neq 0$).`, r`\dfrac{h(4 + h)}{h} = 4 + h`],
            [r`On fait tendre $h$ vers 0.`, r`f'(2) = \lim_{h \to 0} (4 + h) = 4`],
            [r`Lecture : au point d'abscisse 2, la courbe monte avec une pente de 4.`, ''],
          ],
          visuel: courbeCarre({ x: [0, 4], y: [-2, 14], courbes: [{ f: carre, nom: 'y = x²', nomEn: .82 }], point: { x: 2, tangente: true } }) },
        { titre: "Exemple résolu : l'exercice 1 du Lab",
          texte: r`<p>$f(x) = x^2 + 2x - 3$. Calculer le taux d'accroissement de $f$ entre $1$ et $1 + h$, le simplifier, puis en déduire $f'(1)$.</p>`,
          lignes: [
            [r`On calcule $f(1)$.`, r`f(1) = 1 + 2 - 3 = 0`],
            [r`On calcule $f(1+h)$ en développant.`, r`f(1+h) = (1+h)^{2} + 2(1+h) - 3 = 1 + 2h + h^{2} + 2 + 2h - 3`],
            [r`On regroupe.`, r`f(1+h) = h^{2} + 4h`],
            [r`On forme le taux d'accroissement.`, r`\dfrac{f(1+h) - f(1)}{h} = \dfrac{h^{2} + 4h - 0}{h}`],
            [r`On simplifie par $h$.`, r`\dfrac{h(h + 4)}{h} = h + 4`],
            [r`Quand $h$ se rapproche de 0, $h + 4$ se rapproche de 4.`, r`f'(1) = 4`],
          ],
          visuel: { type: 'courbe', x: [-4, 3], y: [-5, 12],
            courbes: [{ f: x => x * x + 2 * x - 3, nom: 'y = x² + 2x − 3', nomEn: .93 }],
            point: { x: 1, tangente: true },
            lecture: ({ x, pente }) => r`en $x = ${fr(x, 2, true)}$ : pente de la tangente $\approx ${fr(pente, 2, true)}$<small>${sens(pente)}</small>` } },
        { titre: 'À toi',
          question: { enonce: r`Pour $f(x) = x^2 - 5x$, le nombre dérivé $f'(2)$, calculé à partir du taux d'accroissement entre $2$ et $2 + h$, vaut :`,
            choix: [r`$-1$`, r`$-6$`, r`$h - 1$`], bonne: 0,
            pourquoi: [r`$f(2 + h) = h^2 - h - 6$ et $f(2) = -6$, donc le taux vaut $\dfrac{h^2 - h}{h} = h - 1$, qui tend vers $-1$ quand $h$ tend vers 0.`,
              r`$-6$ est $f(2)$, la hauteur du point. Le nombre dérivé est une <b>pente</b> : la limite du taux $\dfrac{f(2+h) - f(2)}{h} = h - 1$, soit $-1$.`,
              r`$h - 1$ est le taux d'accroissement lui-même. Le nombre dérivé est sa <b>limite</b> quand $h$ tend vers 0 : il ne contient plus de $h$, il vaut $-1$.`] } },
      ],
      formules: [
        { tex: r`\dfrac{f(b) - f(a)}{b - a}`, quand: "Définition 3.1 : taux d'accroissement moyen entre a et b, c'est la pente de la sécante.", mots: 'taux accroissement moyen sécante pente' },
        { tex: r`f'(a) = \lim_{h \to 0} \dfrac{f(a+h) - f(a)}{h}`, quand: "Définition 3.2 : nombre dérivé en a (taux d'accroissement instantané).", mots: 'nombre dérivé définition limite instantané' },
      ],
      cartes: [
        { recto: r`Qu'est-ce qu'une sécante ?`, verso: r`La droite qui passe par deux points de la courbe, $(a, f(a))$ et $(b, f(b))$.` },
        { recto: r`Taux d'accroissement moyen de $f$ entre $a$ et $b$ ?`, verso: r`$\dfrac{f(b) - f(a)}{b - a}$ : la pente de la sécante.` },
        { recto: r`Définition du nombre dérivé $f'(a)$ ?`, verso: r`$f'(a) = \lim_{h \to 0} \dfrac{f(a+h) - f(a)}{h}$` },
        { recto: r`Différence entre taux moyen et taux instantané ?`, verso: r`Le taux moyen se calcule entre deux points. Le taux instantané $f'(a)$ est sa limite quand les deux points se rejoignent en $a$.` },
        { recto: r`Pourquoi ne pas remplacer $h$ par 0 tout de suite ?`, verso: r`On obtiendrait $\dfrac{0}{0}$. On simplifie d'abord par $h$, puis on fait tendre $h$ vers 0.` },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'tangente', nom: 'La tangente',
      etapes: [
        { titre: 'La tangente : la sécante quand les deux points se rejoignent',
          texte: r`<p class="idee">Quand le second point glisse jusqu'au premier, la sécante se stabilise sur une droite qui frôle la courbe : la <b>tangente</b>.</p>
            <p>La tangente au point d'abscisse $a$ passe par le point $(a, f(a))$, et sa pente est le nombre dérivé $f'(a)$.</p>
            <p>Fais glisser le point sur la courbe de $f(x) = x^2$. À gauche la tangente descend (pente négative). Tout en bas elle est horizontale (pente nulle). À droite elle monte (pente positive).</p>`,
          visuel: courbeCarre() },
        { titre: "L'équation de la tangente",
          texte: r`<p><b>Proposition 3.1.</b> Si $f$ est dérivable en $a$, la tangente à la courbe de $f$ au point $(a, f(a))$ a pour équation :</p>
            <div class="regle">$$y - f(a) = f'(a)\,(x - a)$$</div>
            <p>ce qui s'écrit aussi :</p>
            <div class="regle">$$y = f(a) + f'(a)\,(x - a)$$</div>
            <p>La méthode tient en trois temps :</p>
            <ol><li>calculer $f(a)$ : la hauteur du point ;</li><li>calculer $f'(a)$ : la pente ;</li><li>remplacer dans la formule, puis développer.</li></ol>`,
          visuel: false },
        { titre: r`Exemple résolu : $x^2$ en $a = 2$`,
          texte: r`<p>Exemple 3.3 du cours. Change ensuite $a$ avec le curseur pour voir l'équation de la tangente en d'autres points.</p>`,
          lignes: [
            [r`La hauteur du point.`, r`f(2) = 2^{2} = 4`],
            [r`La pente : on l'a calculée avec la définition.`, r`f'(2) = 4`],
            [r`On remplace dans la formule avec $a = 2$.`, r`y - 4 = 4(x - 2)`],
            [r`On développe et on isole $y$.`, r`y = 4x - 8 + 4 = 4x - 4`],
          ],
          visuel: { type: 'courbe', x: [-3, 4], y: [-6, 12],
            courbes: [{ f: carre, nom: 'y = x²', nomEn: .93 }, { f: (x, p) => p.a * p.a + 2 * p.a * (x - p.a), pointille: true }],
            params: [{ id: 'a', nom: 'point $a$', min: -2, max: 3, pas: .5, val: 2 }],
            reperes: p => [{ x: p.a, y: p.a * p.a, nom: 'a', dessus: true }],
            lecture: ({ p }) => r`en $a = ${fr(p.a)}$ : $f(a) = ${fr(p.a * p.a)}$ et $f'(a) = ${fr(2 * p.a)}$<small>tangente : $y = ${poly([2 * p.a, -p.a * p.a])}$</small>` } },
        { titre: "Exemple résolu : l'exercice 1 du cours",
          texte: r`<p>$f(x) = x^2 + 3x$. Trouver $f'(1)$ avec la définition, puis l'équation de la tangente en $x = 1$.</p>`,
          lignes: [
            [r`La hauteur du point.`, r`f(1) = 1 + 3 = 4`],
            [r`On développe $f(1+h)$.`, r`f(1+h) = (1+h)^{2} + 3(1+h) = h^{2} + 5h + 4`],
            [r`Taux d'accroissement, simplifié par $h$.`, r`\dfrac{h^{2} + 5h + 4 - 4}{h} = h + 5`],
            [r`On fait tendre $h$ vers 0.`, r`f'(1) = 5`],
            [r`Équation de la tangente avec $a = 1$.`, r`y = 4 + 5(x - 1) = 5x - 1`],
          ],
          visuel: { type: 'courbe', x: [-4, 3], y: [-4, 14],
            courbes: [{ f: x => x * x + 3 * x, nom: 'y = x² + 3x', nomEn: .88 }, { f: x => 5 * x - 1, pointille: true, nom: 'y = 5x − 1', nomEn: .5, nomDessous: true }],
            reperes: [{ x: 1, y: 4, nom: '(1, 4)', dessus: true }],
            lecture: () => r`tangente en $x = 1$ : $y = 5x - 1$<small>elle passe par $(1, 4)$ avec une pente de 5</small>` } },
        { titre: 'Lire un nombre dérivé sur un graphique',
          texte: r`<p class="idee">Sur un graphique, $f'(a)$ se lit comme la pente de la tangente : de combien elle monte ou descend quand on avance de 1 vers la droite.</p>
            <ul><li>la tangente monte : $f'(a) > 0$</li><li>la tangente descend : $f'(a) < 0$</li><li>la tangente est horizontale : $f'(a) = 0$</li></ul>
            <p>La courbe du graphique a la même allure que celle de l'exercice 2 du Lab. En $x = 0$, la tangente descend d'environ 1,5 quand on avance de 1 : $f'(0) \approx -1{,}5$. Elle est horizontale au sommet ($x = -1$) et au creux ($x = 1$).</p>
            <p>Elle monte avant $-1$ et après $1$, là où la courbe est croissante. Elle descend entre $-1$ et $1$, là où la courbe est décroissante.</p>`,
          visuel: courbeLab() },
        { titre: 'Trois erreurs classiques',
          texte: r`<div class="piege"><b>Piège.</b> Écrire $y = f'(a)\,x$. Cette droite a la bonne pente, mais elle passe par l'origine et non par le point $(a, f(a))$.</div>
            <p></p>
            <div class="piege"><b>Piège.</b> Échanger $f(a)$ et $f'(a)$. $f(a)$ est une <b>hauteur</b>, $f'(a)$ est une <b>pente</b>.</div>
            <p></p>
            <div class="piege"><b>Piège.</b> Croire que $f'(a) = 0$ veut dire $f(a) = 0$, ou que la fonction n'existe pas. $f'(a) = 0$ signifie seulement que la tangente est horizontale.</div>`,
          visuel: false },
        { titre: 'À toi',
          question: { enonce: r`Pour $f(x) = x^2$, on a $f'(-1) = -2$. La tangente à la courbe au point d'abscisse $-1$ a pour équation :`,
            choix: [r`$y = -2x - 1$`, r`$y = -2x + 3$`, r`$y = -2x + 1$`], bonne: 0,
            pourquoi: [r`$f(-1) = 1$, donc $y = f(-1) + f'(-1)(x - (-1)) = 1 - 2(x + 1) = -2x - 1$.`,
              r`Erreur de signe : avec $a = -1$, le facteur est $x - (-1) = x + 1$, pas $x - 1$. On obtient $y = 1 - 2(x + 1) = -2x - 1$.`,
              r`Tu as écrit $y = f(-1) + f'(-1)\,x$ : il manque le décalage $(x + 1)$. La formule est $y = f(a) + f'(a)(x - a)$, ce qui donne $y = -2x - 1$.`] } },
      ],
      formules: [
        { tex: r`y = f(a) + f'(a)\,(x - a)`, quand: 'Proposition 3.1 : équation de la tangente au point d\'abscisse a.', mots: 'tangente équation droite pente' },
        { tex: r`f'(a) = \text{pente de la tangente en } a`, quand: 'Lecture graphique du nombre dérivé.', mots: 'tangente pente graphique lecture nombre dérivé' },
        { tex: r`f'(a) = 0 \iff \text{tangente horizontale en } a`, quand: 'Repérer les sommets et les creux d\'une courbe.', mots: 'tangente horizontale nul sommet' },
      ],
      cartes: [
        { recto: r`Équation de la tangente en $a$ ?`, verso: r`$y = f(a) + f'(a)(x - a)$` },
        { recto: r`Que représente $f'(a)$ sur le graphique ?`, verso: r`La pente de la tangente à la courbe au point d'abscisse $a$.` },
        { recto: r`Que se passe-t-il si $f'(a) = 0$ ?`, verso: r`La tangente en $a$ est horizontale.` },
        { recto: r`Les trois temps pour écrire une tangente ?`, verso: r`Calculer $f(a)$, calculer $f'(a)$, remplacer dans $y = f(a) + f'(a)(x - a)$.` },
        { recto: r`$f'(a) < 0$ : que fait la courbe en $a$ ?`, verso: r`Elle descend : la tangente a une pente négative.` },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'fonction', nom: 'La fonction dérivée',
      etapes: [
        { titre: "D'un nombre à une fonction",
          texte: r`<p class="idee">$f'(a)$ est un nombre : la pente en un point. Si on recommence pour chaque $x$, on obtient une nouvelle fonction, la <b>fonction dérivée</b> $f'$.</p>
            <p><b>Définition 3.3.</b> La fonction dérivée $f'$ associe à chaque $x$ où $f$ est dérivable la valeur $f'(x)$. On la note aussi :</p>
            <div class="regle">$$f'(x) \qquad \dfrac{dy}{dx} \qquad y'$$</div>
            <p>$\dfrac{dy}{dx}$ se lit « dérivée de $y$ par rapport à $x$ ». Ce n'est pas une vraie division.</p>
            <p class="note">Fais glisser le point sur $y = x^2$ et note la pente pour $x = 1$, $x = 2$, $x = 3$. Tu vois le lien ?</p>`,
          visuel: courbeCarre({ lecture: ({ x, pente }) => r`en $x = ${fr(x, 2, true)}$ : pente $\approx ${fr(pente, 2, true)}$<small>la pente vaut toujours le double de $x$</small>` }) },
        { titre: r`Exemple résolu : la dérivée de $x^2$`,
          texte: r`<p>Exemple 3.4 du cours : on refait le calcul de $f'(2)$, mais en un point $x$ quelconque.</p>`,
          lignes: [
            [r`Taux d'accroissement entre $x$ et $x + h$.`, r`\dfrac{f(x+h) - f(x)}{h} = \dfrac{(x+h)^{2} - x^{2}}{h}`],
            [r`On développe : $(x+h)^2 = x^2 + 2xh + h^2$. Les $x^2$ s'éliminent.`, r`\dfrac{2xh + h^{2}}{h}`],
            [r`On simplifie par $h$.`, r`2x + h`],
            [r`On fait tendre $h$ vers 0.`, r`f'(x) = \lim_{h \to 0} (2x + h) = 2x`],
            [r`Vérification : on retrouve bien $f'(2) = 2 \times 2 = 4$.`, ''],
          ],
          visuel: false },
        { titre: 'f donne la hauteur, f′ donne la pente',
          texte: r`<p class="idee">$f(x)$ répond à « à quelle hauteur est la courbe ? ». $f'(x)$ répond à « avec quelle pente monte-t-elle ? ».</p>
            <p>Pour $f(x) = x^2$ et $f'(x) = 2x$ :</p>
            <ul><li>en $x = -1$ : hauteur $f(-1) = 1$, pente $f'(-1) = -2$, la courbe descend ;</li>
            <li>en $x = 0$ : hauteur $0$, pente $0$, la courbe est à plat ;</li>
            <li>en $x = 3$ : hauteur $9$, pente $6$, la courbe monte fort.</li></ul>
            <div class="piege"><b>Piège.</b> $f(a)$ et $f'(a)$ sont deux nombres différents. Dans un QCM, une mauvaise réponse est très souvent la valeur $f(a)$ à la place de $f'(a)$.</div>`,
          visuel: { type: 'courbe', x: [-3, 3], y: [-6, 9],
            courbes: [{ f: carre, nom: 'f(x) = x²', nomEn: .93 }, { f: x => 2 * x, pointille: true, nom: "f'(x) = 2x", nomEn: .62, nomDessous: true }],
            point: { x: 1, tangente: true },
            lecture: ({ x, y, pente }) => r`hauteur $f(${fr(x, 2, true)}) \approx ${fr(y, 2, true)}$<small>pente $f'(${fr(x, 2, true)}) = 2 \times ${par(fr(x, 2, true))} \approx ${fr(pente, 2, true)}$</small>` } },
        { titre: 'Dérivable implique continue, pas l\'inverse',
          texte: r`<p><b>Proposition 3.2.</b> Si $f$ est dérivable en $a$, alors $f$ est continue en $a$ (sa courbe n'a ni trou ni saut en $a$). La réciproque est <b>fausse</b> : une fonction peut être continue en $a$ sans y être dérivable.</p>
            <p><b>Exemple 3.5.</b> $f(x) = |x|$ est continue en $x = 0$, mais elle n'y est pas dérivable. La courbe fait un <b>point anguleux</b> : la pente à gauche vaut $-1$, la pente à droite vaut $+1$. Les deux ne coïncident pas, donc il n'y a pas de tangente en 0.</p>
            <p class="note">Fais passer le point de gauche à droite : la pente saute de $-1$ à $+1$ sans transition.</p>`,
          visuel: { type: 'courbe', x: [-3, 3], y: [-1, 3.5],
            courbes: [{ f: x => Math.abs(x), nom: 'y = |x|', nomEn: .93 }],
            point: { x: -1.5, tangente: true },
            reperes: [{ x: 0, y: 0, nom: 'point anguleux en 0' }],
            lecture: ({ pente }) => (Math.abs(pente) < .99 ? r`en $0$ : pas de tangente, la fonction n'est pas dérivable` : pente < 0 ? r`à gauche de 0 : pente $= -1$` : r`à droite de 0 : pente $= +1$`) } },
        { titre: 'À toi',
          question: { enonce: r`Pour $f(x) = x^2$, en quel point de la courbe la tangente a-t-elle une pente égale à 5 ?`,
            choix: [r`au point $\left(\dfrac{5}{2}, \dfrac{25}{4}\right)$`, r`au point $(5, 25)$`, r`au point $\left(\dfrac{5}{2}, 5\right)$`], bonne: 0,
            pourquoi: [r`$f'(x) = 2x$ vaut 5 pour $x = \dfrac{5}{2}$, et la hauteur du point est $f\!\left(\dfrac52\right) = \dfrac{25}{4}$.`,
              r`Tu as pris $f'(x) = x$. La dérivée de $x^2$ est $2x$ : on résout $2x = 5$, d'où $x = \dfrac{5}{2}$ et le point $\left(\dfrac52, \dfrac{25}{4}\right)$.`,
              r`L'abscisse est juste, mais 5 est la <b>pente</b> en ce point, pas sa hauteur. La hauteur est $f\!\left(\dfrac52\right) = \dfrac{25}{4}$.`] } },
      ],
      formules: [
        { tex: r`f'(x) = \lim_{h \to 0} \dfrac{f(x+h) - f(x)}{h}`, quand: 'Définition 3.3 : la fonction dérivée, aussi notée dy/dx ou y′.', mots: 'fonction dérivée définition notation' },
        { tex: r`\big(x^{2}\big)' = 2x`, quand: 'Exemple 3.4, à connaître par cœur.', mots: 'dérivée carré x2' },
        { tex: r`\text{dérivable en } a \;\Longrightarrow\; \text{continue en } a`, quand: 'Proposition 3.2. La réciproque est fausse : |x| en 0.', mots: 'dérivable continue valeur absolue point anguleux' },
      ],
      cartes: [
        { recto: r`Dérivée de $f(x) = x^2$ ?`, verso: r`$f'(x) = 2x$` },
        { recto: r`Trois notations de la dérivée ?`, verso: r`$f'(x)$, $\dfrac{dy}{dx}$ et $y'$.` },
        { recto: r`Dérivable en $a$ entraîne… ?`, verso: r`Continue en $a$. Mais continue n'entraîne pas dérivable.` },
        { recto: r`Exemple de fonction continue mais non dérivable en un point ?`, verso: r`$|x|$ en $0$ : point anguleux, pente $-1$ à gauche et $+1$ à droite.` },
        { recto: r`Que mesurent $f(a)$ et $f'(a)$ ?`, verso: r`$f(a)$ : la hauteur de la courbe en $a$. $f'(a)$ : sa pente en $a$.` },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'limites', nom: 'Limites et continuité',
      etapes: [
        { titre: 'La limite : la valeur dont on se rapproche',
          texte: r`<p class="idee">La limite de $f(x)$ quand $x$ tend vers $a$ est la valeur dont $f(x)$ se rapproche quand $x$ se rapproche de $a$.</p>
            <p><b>Définition 3.5.</b> On note :</p>
            <div class="regle">$$\lim_{x \to a} f(x) = L$$</div>
            <p>Deux précisions. $x$ s'approche de $a$ <b>des deux côtés</b>. Et on ne s'occupe pas de ce qui se passe <b>en</b> $a$ lui-même : la fonction peut même ne pas y être définie.</p>
            <p>Sur le graphique, $f(x) = \dfrac{x^2 - 9}{x - 3}$ n'a pas de valeur en $x = 3$ (on diviserait par 0). Pourtant, près de 3, ses valeurs se rapprochent de 6.</p>
            <p class="note">Le nombre dérivé est défini par une limite : c'est pour cela que le cours en parle ici.</p>`,
          visuel: { type: 'courbe', x: [0, 6], y: [0, 10],
            courbes: [{ f: x => (Math.abs(x - 3) < 1e-9 ? NaN : x + 3), nom: 'y = f(x)', nomEn: .9 }],
            point: { x: 2, pas: .1 },
            reperes: [{ x: 3, y: 6, nom: 'trou en x = 3' }],
            lecture: ({ x, y }) => (Number.isFinite(y) ? r`$f(${fr(x, 1)}) = ${fr(y, 1)}$<small>plus $x$ s'approche de 3, plus $f(x)$ s'approche de 6</small>` : r`en $x = 3$ : pas de valeur<small>mais la limite existe et vaut 6</small>`) } },
        { titre: r`Exemple résolu : une forme $\frac{0}{0}$`,
          texte: r`<p>Exemple 3.6 du cours : calculer $\lim_{x \to 3} \dfrac{x^2 - 9}{x - 3}$. En remplaçant $x$ par 3, on obtient $\dfrac{0}{0}$ : il faut d'abord simplifier.</p>`,
          lignes: [
            [r`On factorise le numérateur avec $a^2 - b^2 = (a - b)(a + b)$.`, r`x^{2} - 9 = (x - 3)(x + 3)`],
            [r`Pour $x \neq 3$, on simplifie par $(x - 3)$.`, r`\dfrac{(x - 3)(x + 3)}{x - 3} = x + 3`],
            [r`On fait tendre $x$ vers 3 dans ce qui reste.`, r`\lim_{x \to 3} \dfrac{x^{2} - 9}{x - 3} = 3 + 3 = 6`],
          ],
          visuel: false },
        { titre: 'Limite à gauche, limite à droite',
          texte: r`<p><b>Définition 3.6.</b></p>
            <ul><li>Limite à gauche $\lim_{x \to a^-} f(x)$ : $x$ s'approche de $a$ par valeurs <b>inférieures</b> à $a$.</li>
            <li>Limite à droite $\lim_{x \to a^+} f(x)$ : $x$ s'approche de $a$ par valeurs <b>supérieures</b> à $a$.</li></ul>
            <p><b>Proposition 3.3.</b> La limite en $a$ existe si et seulement si les deux existent et sont égales :</p>
            <div class="regle">$$\lim_{x \to a} f(x) = L \iff \lim_{x \to a^-} f(x) = \lim_{x \to a^+} f(x) = L$$</div>
            <p><b>Exemple 3.7.</b> Un transporteur facture $S(x) = 5$ € pour un colis de poids $x \in \,]0\,;10]$ kg, et $S(x) = 8$ € pour $x > 10$ kg.</p>
            <p>$\lim_{x \to 10^-} S(x) = 5$ et $\lim_{x \to 10^+} S(x) = 8$. Comme $5 \neq 8$, $\lim_{x \to 10} S(x)$ <b>n'existe pas</b> : le tarif fait un saut en $x = 10$.</p>`,
          visuel: courbeTarif() },
        { titre: 'Calculer avec des limites',
          texte: r`<p><b>Proposition 3.4.</b> Si $\lim_{x \to a} f(x) = L$ et $\lim_{x \to a} g(x) = M$ existent toutes les deux :</p>
            <div class="regle">$$\lim_{x \to a} \big[f(x) \pm g(x)\big] = L \pm M \qquad \lim_{x \to a} \big[f(x)\,g(x)\big] = LM$$ $$\lim_{x \to a} \dfrac{f(x)}{g(x)} = \dfrac{L}{M} \quad (M \neq 0)$$</div>
            <p>En pratique : pour un polynôme, on remplace simplement $x$ par $a$. Par exemple $\lim_{x \to 2} (x^2 + 3x) = 4 + 6 = 10$.</p>
            <div class="piege"><b>Piège.</b> La règle du quotient exige $M \neq 0$. Si le dénominateur tend vers 0 en même temps que le numérateur (forme $\tfrac{0}{0}$), on factorise et on simplifie avant de remplacer.</div>`,
          visuel: false },
        { titre: 'La continuité',
          texte: r`<p class="idee">Une fonction continue en $a$ n'a ni trou ni saut en $a$ : on trace sa courbe sans lever le crayon.</p>
            <p><b>Définition 3.7.</b> $f$ est <b>continue</b> en $a$ si :</p>
            <div class="regle">$$\lim_{x \to a} f(x) = f(a)$$</div>
            <p>Cela demande trois choses : $f(a)$ est défini, la limite en $a$ existe, et les deux sont égales.</p>
            <p><b>Exemple 3.8.</b> Le tarif $S$ du transporteur est <b>discontinu</b> en $x = 10$, puisque $\lim_{x \to 10} S(x)$ n'existe même pas.</p>
            <p class="note">Rappel de la Proposition 3.2 : dérivable entraîne continue. Une fonction discontinue en $a$, comme $S$ en 10, n'y est donc pas dérivable.</p>`,
          visuel: courbeTarif() },
        { titre: 'À toi',
          question: { enonce: r`$\lim_{x \to 1} \dfrac{x^2 + 2x - 3}{x - 1}$ vaut :`, choix: [r`$4$`, r`$0$`, r`elle n'existe pas`], bonne: 0,
            pourquoi: [r`Le numérateur s'annule en 1 : $x^2 + 2x - 3 = (x - 1)(x + 3)$. Pour $x \neq 1$ la fraction vaut $x + 3$, qui tend vers 4.`,
              r`Le numérateur tend vers 0, mais le dénominateur aussi : $\tfrac{0}{0}$ ne vaut pas 0. On factorise : $(x - 1)(x + 3)$, et il reste $x + 3$, qui tend vers 4.`,
              r`La fonction n'est pas définie en 1, mais sa limite existe : après simplification par $x - 1$, il reste $x + 3$, qui tend vers 4.`] } },
      ],
      formules: [
        { tex: r`\lim_{x \to a} f(x) = L \iff \lim_{x \to a^-} f(x) = \lim_{x \to a^+} f(x) = L`, quand: 'Proposition 3.3 : la limite existe si les limites à gauche et à droite existent et sont égales.', mots: 'limite gauche droite existe' },
        { tex: r`\lim (f \pm g) = L \pm M \qquad \lim (fg) = LM \qquad \lim \dfrac{f}{g} = \dfrac{L}{M} \;(M \neq 0)`, quand: 'Proposition 3.4 : opérations sur les limites.', mots: 'limite somme produit quotient opérations' },
        { tex: r`f \text{ continue en } a \iff \lim_{x \to a} f(x) = f(a)`, quand: 'Définition 3.7 : continuité en un point.', mots: 'continuité continue limite' },
      ],
      cartes: [
        { recto: r`Que signifie $\lim_{x \to a} f(x) = L$ ?`, verso: r`$f(x)$ se rapproche de $L$ quand $x$ se rapproche de $a$ des deux côtés, sans que $x$ soit forcément égal à $a$.` },
        { recto: r`Quand la limite en $a$ existe-t-elle ?`, verso: r`Quand les limites à gauche et à droite existent et sont égales.` },
        { recto: r`Que faire devant une forme $\dfrac{0}{0}$ ?`, verso: r`Factoriser, simplifier, puis remplacer.` },
        { recto: r`Définition de « $f$ continue en $a$ » ?`, verso: r`$\lim_{x \to a} f(x) = f(a)$` },
        { recto: r`$\lim_{x \to 3} \dfrac{x^2 - 9}{x - 3} = \;?$`, verso: r`$6$, car la fraction vaut $x + 3$ pour $x \neq 3$.` },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'regles', nom: 'Dériver un polynôme',
      etapes: [
        { titre: 'Des règles à la place de la limite',
          texte: r`<p class="idee">Calculer une limite à chaque fois serait trop long. On retient quelques règles et on les applique mécaniquement.</p>
            <p><b>Proposition 3.5.</b> Pour une constante $c$ et pour $f(x) = x^n$ ($n$ entier) :</p>
            <div class="regle">$$\dfrac{d}{dx}\big[c\big] = 0 \qquad \dfrac{d}{dx}\big[x^{n}\big] = n\,x^{n-1}$$</div>
            <p>$\dfrac{d}{dx}[\ldots]$ veut dire « dérivée de ». Pour une puissance : <b>l'exposant descend devant, puis il baisse de 1</b>.</p>
            <p><b>Exemple 3.9.</b> Si $f(x) = x^5$, alors $f'(x) = 5x^4$. Si $g(x) = 7$, alors $g'(x) = 0$.</p>
            <p class="note">Choisis l'exposant $n$ et compare la pente mesurée sur la courbe avec $n\,x^{n-1}$.</p>`,
          visuel: { type: 'courbe', x: [-2, 2], y: [-6, 8],
            courbes: [{ f: (x, p) => Math.pow(x, p.n), nom: 'y = xⁿ', nomEn: .7 }],
            params: [{ id: 'n', nom: 'exposant $n$', min: 1, max: 5, pas: 1, val: 3 }],
            point: { x: 1, pas: .01, tangente: true },
            lecture: ({ x, pente, p }) => r`pente mesurée $\approx ${fr(pente, 2, true)}$<small>et $${p.n}\,x^{${p.n - 1}} = ${p.n} \times ${par(fr(x, 2, true))}^{${p.n - 1}} \approx ${fr(p.n * Math.pow(x, p.n - 1), 2, true)}$</small>` } },
        { titre: 'Les cas à connaître',
          texte: r`<p>La règle $n\,x^{n-1}$ donne tout de suite :</p>
            <ul><li>$x = x^1$ a pour dérivée $1 \times x^0 = 1$ ;</li>
            <li>$x^2$ a pour dérivée $2x$ ;</li>
            <li>$x^3$ a pour dérivée $3x^2$ ;</li>
            <li>$\dfrac{1}{x} = x^{-1}$ a pour dérivée $-1 \times x^{-2} = -\dfrac{1}{x^2}$.</li></ul>
            <p>Une constante a une dérivée nulle : sa courbe est une droite horizontale, de pente 0.</p>
            <p class="note">Le graphique montre $y = \dfrac{1}{x}$ : la courbe descend toujours, sa pente $-\dfrac{1}{x^2}$ est toujours négative.</p>`,
          visuel: { type: 'courbe', x: [0, 5], y: [0, 5],
            courbes: [{ f: x => (x > 0 ? 1 / x : NaN), nom: 'y = 1/x', nomEn: .9 }],
            point: { x: 1, min: .25, pas: .01, tangente: true },
            lecture: ({ x, pente }) => r`pente mesurée $\approx ${fr(pente, 2, true)}$<small>et $-\dfrac{1}{x^2} = -\dfrac{1}{${fr(x, 2, true)}^2} \approx ${fr(-1 / (x * x), 2, true)}$</small>` } },
        { titre: 'Somme, différence, facteur constant',
          texte: r`<p><b>Proposition 3.6.</b></p>
            <div class="regle">$$\dfrac{d}{dx}\big[f(x) \pm g(x)\big] = f'(x) \pm g'(x) \qquad \dfrac{d}{dx}\big[c\,f(x)\big] = c\,f'(x)$$</div>
            <p>En clair : on dérive <b>terme par terme</b>, et un nombre qui <b>multiplie</b> reste devant.</p>
            <ul><li>$5x^3$ : le 5 reste, $x^3$ donne $3x^2$, donc $5 \times 3x^2 = 15x^2$.</li>
            <li>$-4x$ : le $-4$ reste, $x$ donne 1, donc $-4$.</li></ul>
            <div class="piege"><b>Piège.</b> Ne confonds pas une constante <b>seule</b> (sa dérivée est 0) et une constante <b>en facteur</b> (elle reste). Dans $5x^3 + 7$, le 5 reste et le 7 disparaît.</div>`,
          visuel: false },
        { titre: 'Exemple résolu : un polynôme',
          texte: r`<p>Exemple 3.10 du cours : dériver $f(x) = 3x^4 - 5x^2 + 7$.</p>`,
          lignes: [
            [r`Premier terme : le 3 reste, $x^4$ donne $4x^3$.`, r`\big(3x^{4}\big)' = 3 \times 4x^{3} = 12x^{3}`],
            [r`Deuxième terme : le $-5$ reste, $x^2$ donne $2x$.`, r`\big(-5x^{2}\big)' = -5 \times 2x = -10x`],
            [r`Troisième terme : une constante seule.`, r`\big(7\big)' = 0`],
            [r`On additionne.`, r`f'(x) = 12x^{3} - 10x`],
          ],
          visuel: { type: 'courbe', x: [-1.6, 1.6], y: [0, 16],
            courbes: [{ f: x => 3 * x ** 4 - 5 * x * x + 7, nom: 'y = 3x⁴ − 5x² + 7', nomEn: .8 }],
            point: { x: 1, pas: .01, tangente: true },
            lecture: ({ x, pente }) => r`pente mesurée $\approx ${fr(pente, 2, true)}$<small>et $12x^3 - 10x \approx ${fr(12 * x ** 3 - 10 * x, 2, true)}$ en $x = ${fr(x, 2, true)}$</small>` } },
        { titre: 'Exemple résolu : un coût',
          texte: r`<p>Exercice 3 du Lab : le coût total de production de $x$ objets est $C(x) = 0{,}02x^2 + 15x + 500$. Déterminer $C'(x)$.</p>`,
          lignes: [
            [r`Premier terme : $0{,}02$ reste, $x^2$ donne $2x$.`, r`\big(0{,}02x^{2}\big)' = 0{,}02 \times 2x = 0{,}04x`],
            [r`Deuxième terme : 15 reste, $x$ donne 1.`, r`\big(15x\big)' = 15`],
            [r`Troisième terme : 500 est une constante seule (les coûts fixes).`, r`\big(500\big)' = 0`],
            [r`On additionne.`, r`C'(x) = 0{,}04x + 15`],
            [r`Remarque : les coûts fixes disparaissent. Ils ne changent pas quand on produit un objet de plus.`, ''],
          ],
          visuel: { type: 'courbe', x: [0, 300], y: [0, 7000], aire: true, axes: ['x (objets)', 'C (€)'],
            courbes: [{ f: coutLab, nom: 'C(x)', nomEn: .9 }],
            point: { x: 100, pas: 10, tangente: true },
            lecture: ({ x, y, pente }) => r`$C(${fr(x, 0)}) = ${fr(y, 0)}$ €<small>pente $C'(${fr(x, 0)}) = 0{,}04 \times ${fr(x, 0)} + 15 = ${fr(pente, 1)}$ € par objet</small>` } },
        { titre: 'Les erreurs qui coûtent des points',
          texte: r`<div class="piege"><b>Piège.</b> Trois erreurs reviennent sans cesse dans les QCM :
            <ul><li>oublier de baisser l'exposant : $\big(x^5\big)' = 5x^5$ est <b>faux</b>, c'est $5x^4$ ;</li>
            <li>garder la constante : $\big(x^2 + 7\big)' = 2x + 7$ est <b>faux</b>, c'est $2x$ ;</li>
            <li>garder le $x$ d'un terme en $x$ : $\big(15x\big)' = 15x$ est <b>faux</b>, c'est $15$.</li></ul></div>
            <p>Réflexe de vérification : en dérivant un polynôme, le degré baisse toujours de 1. Un polynôme de degré 4 a une dérivée de degré 3.</p>`,
          visuel: false },
        { titre: 'À toi',
          question: { enonce: r`La dérivée de $f(x) = 2x^3 - \dfrac{5}{x} + 1$ est :`, choix: [r`$f'(x) = 6x^2 + \dfrac{5}{x^2}$`, r`$f'(x) = 6x^2 - \dfrac{5}{x^2}$`, r`$f'(x) = 6x^2 + \dfrac{5}{x^2} + 1$`], bonne: 0,
            pourquoi: [r`$2x^3$ donne $6x^2$ ; $-\dfrac{5}{x} = -5x^{-1}$ donne $-5 \times (-1)\,x^{-2} = +\dfrac{5}{x^2}$ ; la constante 1 donne 0.`,
              r`Erreur de signe : $-5x^{-1}$ a pour dérivée $-5 \times (-1)\,x^{-2} = +\dfrac{5}{x^{2}}$. Les deux moins se compensent.`,
              r`Tu as gardé la constante 1. Une constante seule a une dérivée nulle : $f'(x) = 6x^2 + \dfrac{5}{x^2}$.`] } },
      ],
      formules: [
        { tex: r`\dfrac{d}{dx}\big[c\big] = 0 \qquad \dfrac{d}{dx}\big[x^{n}\big] = n\,x^{n-1}`, quand: 'Proposition 3.5 : constante et puissance.', mots: 'dérivée puissance constante exposant' },
        { tex: r`(f \pm g)' = f' \pm g' \qquad (c\,f)' = c\,f'`, quand: 'Proposition 3.6 : on dérive terme par terme, un facteur constant reste.', mots: 'dérivée somme différence facteur constant polynôme' },
        { tex: r`\big(x\big)' = 1 \qquad \big(x^{2}\big)' = 2x \qquad \left(\dfrac{1}{x}\right)' = -\dfrac{1}{x^{2}}`, quand: 'Les cas particuliers les plus fréquents.', mots: 'dérivée usuelles inverse carré' },
      ],
      cartes: [
        { recto: r`$\big(x^{n}\big)' = \;?$`, verso: r`$n\,x^{n-1}$ : l'exposant descend devant, puis baisse de 1.` },
        { recto: r`Dérivée d'une constante ?`, verso: r`$0$` },
        { recto: r`$\big(c\,f\big)' = \;?$`, verso: r`$c\,f'$ : le facteur constant reste.` },
        { recto: r`$\left(\dfrac{1}{x}\right)' = \;?$`, verso: r`$-\dfrac{1}{x^2}$` },
        { recto: r`Dérivée de $C(x) = 0{,}02x^2 + 15x + 500$ ?`, verso: r`$C'(x) = 0{,}04x + 15$` },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'produit', nom: 'Produit, quotient, chaîne',
      etapes: [
        { titre: 'Le produit : ce n\'est pas le produit des dérivées',
          texte: r`<p><b>Proposition 3.7 (règle du produit).</b></p>
            <div class="regle">$$\dfrac{d}{dx}\big[f(x)\,g(x)\big] = f'(x)\,g(x) + f(x)\,g'(x)$$</div>
            <p class="idee">On dérive le premier en gardant le second, puis on garde le premier en dérivant le second, et on additionne.</p>
            <p>Pourquoi pas simplement $f' \times g'$ ? Teste avec $x \times x = x^2$, dont la dérivée est $2x$ :</p>
            <ul><li>$f' \times g' = 1 \times 1 = 1$ : faux ;</li><li>$f'g + fg' = 1 \times x + x \times 1 = 2x$ : juste.</li></ul>`,
          visuel: false },
        { titre: 'Exemple résolu : un produit',
          texte: r`<p>Exemple 3.11 du cours : dériver $f(x) = (2x + 1)(x^2 - 3)$.</p>`,
          lignes: [
            [r`On nomme les deux facteurs et on dérive chacun.`, r`u = 2x + 1,\; u' = 2 \qquad v = x^{2} - 3,\; v' = 2x`],
            [r`On applique $u'v + uv'$.`, r`f'(x) = 2(x^{2} - 3) + (2x + 1)(2x)`],
            [r`On développe.`, r`f'(x) = 2x^{2} - 6 + 4x^{2} + 2x`],
            [r`On regroupe.`, r`f'(x) = 6x^{2} + 2x - 6`],
            [r`Vérification : en développant d'abord, $f(x) = 2x^3 + x^2 - 6x - 3$, dont la dérivée terme à terme est la même.`, r`f'(x) = 6x^{2} + 2x - 6 \;\checkmark`],
          ],
          visuel: { type: 'courbe', x: [-2.5, 2.5], y: [-14, 14],
            courbes: [{ f: x => (2 * x + 1) * (x * x - 3), nom: 'y = (2x + 1)(x² − 3)', nomEn: .86 }],
            point: { x: 1, pas: .01, tangente: true },
            lecture: ({ x, pente }) => r`pente mesurée $\approx ${fr(pente, 2, true)}$<small>et $6x^2 + 2x - 6 \approx ${fr(6 * x * x + 2 * x - 6, 2, true)}$ en $x = ${fr(x, 2, true)}$</small>` } },
        { titre: 'Le quotient',
          texte: r`<p><b>Proposition 3.8 (règle du quotient).</b> Là où $g(x) \neq 0$ :</p>
            <div class="regle">$$\dfrac{d}{dx}\left[\dfrac{f(x)}{g(x)}\right] = \dfrac{f'(x)\,g(x) - f(x)\,g'(x)}{\big[g(x)\big]^{2}}$$</div>
            <p>C'est la règle du produit avec deux changements : un <b>moins</b> à la place du plus, et le dénominateur <b>au carré</b>.</p>
            <div class="piege"><b>Piège.</b> L'ordre compte à cause du moins : on commence par la dérivée du <b>haut</b>. Si tu écris $fg' - f'g$, tu obtiens le résultat avec le mauvais signe.</div>
            <p class="note">Conseil : ne développe pas le dénominateur. Laisse $(x - 2)^2$ tel quel, c'est plus lisible et son signe est évident.</p>`,
          visuel: false },
        { titre: 'Exemple résolu : un quotient',
          texte: r`<p>Exemple 3.12 du cours : dériver $f(x) = \dfrac{x^2 + 1}{x - 2}$.</p>`,
          lignes: [
            [r`On nomme le haut et le bas, et on dérive chacun.`, r`u = x^{2} + 1,\; u' = 2x \qquad v = x - 2,\; v' = 1`],
            [r`On applique $\dfrac{u'v - uv'}{v^2}$.`, r`f'(x) = \dfrac{(2x)(x - 2) - (x^{2} + 1)(1)}{(x - 2)^{2}}`],
            [r`On développe le numérateur. Attention au moins devant la parenthèse.`, r`f'(x) = \dfrac{2x^{2} - 4x - x^{2} - 1}{(x - 2)^{2}}`],
            [r`On regroupe.`, r`f'(x) = \dfrac{x^{2} - 4x - 1}{(x - 2)^{2}}`],
          ],
          visuel: { type: 'courbe', x: [-4, 8], y: [-12, 20],
            courbes: [{ f: x => (x * x + 1) / (x - 2), nom: 'y = f(x)', nomEn: .95, nomDessous: true }],
            point: { x: 4, pas: .01, tangente: true },
            lecture: ({ x, y, pente }) => (Number.isFinite(y) ? r`pente mesurée $\approx ${fr(pente, 2, true)}$<small>et $\dfrac{x^2 - 4x - 1}{(x-2)^2} \approx ${fr((x * x - 4 * x - 1) / (x - 2) ** 2, 2, true)}$ en $x = ${fr(x, 2, true)}$</small>` : r`en $x = 2$ : la fonction n'est pas définie`) } },
        { titre: 'La règle de la chaîne',
          texte: r`<p class="idee">Une fonction composée est une fonction dans une autre, comme $(3x + 1)^4$ : à l'intérieur $3x + 1$, à l'extérieur « puissance 4 ».</p>
            <p><b>Proposition 3.9 (règle de la chaîne).</b> Si $h(x) = g(f(x))$, alors :</p>
            <div class="regle">$$h'(x) = g'(f(x)) \cdot f'(x)$$</div>
            <p>En notation de Leibniz, si $y = g(u)$ et $u = f(x)$ : $\dfrac{dy}{dx} = \dfrac{dy}{du} \cdot \dfrac{du}{dx}$.</p>
            <p>En clair : on dérive l'<b>extérieur</b> en laissant l'intérieur intact, puis on <b>multiplie par la dérivée de l'intérieur</b>. Pour une puissance, cela donne :</p>
            <div class="regle">$$\big(u^{n}\big)' = n\,u^{n-1} \times u'$$</div>
            <p class="note">La même règle sert pour $e^{u}$ et $\ln(u)$ : voir le chapitre « ln et exp ».</p>`,
          visuel: false },
        { titre: 'Exemple résolu : une composée',
          texte: r`<p>Exemple 3.13 du cours : dériver $f(x) = (3x + 1)^4$.</p>
            <div class="piege"><b>Piège.</b> L'oubli classique est le « $\times\, u'$ ». Écrire $4(3x + 1)^3$ donne une réponse trois fois trop petite.</div>`,
          lignes: [
            [r`On repère l'intérieur et l'extérieur.`, r`u = 3x + 1 \qquad g(u) = u^{4}`],
            [r`On dérive chacun.`, r`u' = 3 \qquad g'(u) = 4u^{3}`],
            [r`On dérive l'extérieur en gardant l'intérieur, puis on multiplie par $u'$.`, r`f'(x) = 4(3x + 1)^{3} \times 3`],
            [r`On range les nombres devant.`, r`f'(x) = 12(3x + 1)^{3}`],
          ],
          visuel: { type: 'courbe', x: [-1, .4], y: [0, 24],
            courbes: [{ f: x => (3 * x + 1) ** 4, nom: 'y = (3x + 1)⁴', nomEn: .9 }],
            point: { x: 0, pas: .01, tangente: true },
            lecture: ({ x, pente }) => r`pente mesurée $\approx ${fr(pente, 2, true)}$<small>et $12(3x + 1)^3 \approx ${fr(12 * (3 * x + 1) ** 3, 2, true)}$ en $x = ${fr(x, 2, true)}$</small>` } },
        { titre: 'À toi',
          question: { enonce: r`La dérivée de $f(x) = \dfrac{x + 1}{x^2 + 1}$ est :`, choix: [r`$f'(x) = \dfrac{-x^2 - 2x + 1}{(x^2 + 1)^2}$`, r`$f'(x) = \dfrac{x^2 + 2x - 1}{(x^2 + 1)^2}$`, r`$f'(x) = \dfrac{1}{2x}$`], bonne: 0,
            pourquoi: [r`Règle du quotient avec $u = x + 1$, $v = x^2 + 1$ : $\dfrac{u'v - uv'}{v^2} = \dfrac{(x^2 + 1) - (x + 1) \times 2x}{(x^2 + 1)^2} = \dfrac{-x^2 - 2x + 1}{(x^2 + 1)^2}$.`,
              r`Tu as inversé l'ordre du numérateur : $uv' - u'v$. On commence par la dérivée du haut : $u'v - uv' = (x^2 + 1) - 2x(x + 1)$.`,
              r`Tu as dérivé le haut et le bas séparément : $\dfrac{1}{2x}$. Un quotient se dérive avec $\dfrac{u'v - uv'}{v^2}$.`] } },
      ],
      formules: [
        { tex: r`(f\,g)' = f'\,g + f\,g'`, quand: 'Proposition 3.7 : dériver un produit.', mots: 'dérivée produit règle' },
        { tex: r`\left(\dfrac{f}{g}\right)' = \dfrac{f'\,g - f\,g'}{g^{2}}`, quand: 'Proposition 3.8 : dériver un quotient (g ≠ 0).', mots: 'dérivée quotient fraction règle' },
        { tex: r`\big(g(f(x))\big)' = g'(f(x)) \cdot f'(x)`, quand: 'Proposition 3.9 : règle de la chaîne, pour une fonction composée.', mots: 'dérivée composée chaîne règle' },
        { tex: r`\big(u^{n}\big)' = n\,u^{n-1}\,u'`, quand: 'Règle de la chaîne appliquée à une puissance.', mots: 'dérivée puissance composée chaîne' },
      ],
      cartes: [
        { recto: r`$(f\,g)' = \;?$`, verso: r`$f'g + fg'$` },
        { recto: r`$\left(\dfrac{f}{g}\right)' = \;?$`, verso: r`$\dfrac{f'g - fg'}{g^2}$` },
        { recto: r`Règle de la chaîne pour $h(x) = g(f(x))$ ?`, verso: r`$h'(x) = g'(f(x)) \cdot f'(x)$ : dérivée de l'extérieur fois dérivée de l'intérieur.` },
        { recto: r`$\big(u^{n}\big)' = \;?$`, verso: r`$n\,u^{n-1}\,u'$` },
        { recto: r`Dérivée de $(3x + 1)^4$ ?`, verso: r`$4(3x + 1)^3 \times 3 = 12(3x + 1)^3$` },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'variations', nom: 'Dérivée seconde et variations',
      etapes: [
        { titre: 'Le signe de f′ donne le sens de f',
          texte: r`<p class="idee">La dérivée est une pente. Pente positive : la courbe monte. Pente négative : elle descend.</p>
            <p><b>Proposition 3.10 (test de la dérivée première).</b></p>
            <ul><li>Si $f'(x) > 0$ sur un intervalle, $f$ y est <b>croissante</b>.</li>
            <li>Si $f'(x) < 0$ sur un intervalle, $f$ y est <b>décroissante</b>.</li></ul>
            <p>C'est la réponse à la dernière question de l'exercice 2 du Lab. Sur la courbe du graphique, $f$ est croissante sur $[-3\,;-1]$, décroissante sur $[-1\,;1]$, puis croissante sur $[1\,;3]$. Fais glisser le point et regarde le signe de $f'$.</p>`,
          visuel: courbeLab({ point: { x: -2, tangente: true } }) },
        { titre: 'Points critiques, maximum et minimum',
          texte: r`<p><b>Définition 3.9.</b> Un <b>point critique</b> de $f$ est une valeur $x = c$ du domaine telle que $f'(c) = 0$ ou $f'(c)$ n'existe pas.</p>
            <p><b>Proposition 3.10 (suite).</b> En un point critique $c$ :</p>
            <ul><li>si $f'$ passe de $+$ à $-$, $f$ admet un <b>maximum local</b> en $c$ (elle monte puis descend) ;</li>
            <li>si $f'$ passe de $-$ à $+$, $f$ admet un <b>minimum local</b> en $c$ (elle descend puis monte).</li></ul>
            <div class="piege"><b>Piège.</b> $f'(c) = 0$ ne suffit pas : il faut un <b>changement de signe</b>. Pour $f(x) = x^3$, $f'(x) = 3x^2$ s'annule en 0 mais reste positive des deux côtés. La courbe marque un palier puis continue de monter : ni maximum ni minimum.</div>`,
          visuel: { type: 'courbe', x: [-2, 2], y: [-8, 8],
            courbes: [{ f: x => x ** 3, nom: 'y = x³', nomEn: .9 }],
            point: { x: 0, pas: .01, tangente: true },
            lecture: ({ x, pente }) => r`$f'(${fr(x, 2, true)}) = 3 \times ${par(fr(x, 2, true))}^2 \approx ${fr(pente, 2, true)}$<small>jamais négatif : la courbe ne redescend pas</small>` } },
        { titre: 'La dérivée seconde',
          texte: r`<p><b>Définition 3.8.</b> La <b>dérivée seconde</b> $f''(x)$, aussi notée $\dfrac{d^2y}{dx^2}$, est la dérivée de $f'(x)$. Plus généralement, la dérivée d'ordre $n$, notée $f^{(n)}(x)$, s'obtient en dérivant $f$ $n$ fois de suite.</p>
            <p>Exemple 3.14 du cours : $f(x) = x^4 - 3x^3 + 2x - 5$.</p>`,
          lignes: [
            [r`On dérive une première fois.`, r`f'(x) = 4x^{3} - 9x^{2} + 2`],
            [r`On dérive le résultat : c'est la dérivée seconde.`, r`f''(x) = 12x^{2} - 18x`],
            [r`Encore une fois : dérivée troisième.`, r`f'''(x) = 24x - 18`],
          ],
          visuel: false },
        { titre: "Convexe, concave, point d'inflexion",
          texte: r`<p class="idee">$f'$ dit si la courbe monte. $f''$ dit comment elle se <b>courbe</b>.</p>
            <p><b>Définition 3.10.</b></p>
            <ul><li>$f''(x) > 0$ sur un intervalle : $f$ est <b>convexe</b>, la courbe se courbe vers le haut, comme une coupe.</li>
            <li>$f''(x) < 0$ : $f$ est <b>concave</b>, la courbe se courbe vers le bas, comme un chapeau.</li>
            <li>Un <b>point d'inflexion</b> est un point où la concavité change : $f''$ y change de signe.</li></ul>
            <p>Sur le graphique, $f(x) = x^3 - 3x^2 - 9x + 5$ et $f''(x) = 6x - 6$. La courbe est en chapeau avant $x = 1$, en coupe après.</p>`,
          visuel: courbe315({ point: { x: -1, tangente: true } }) },
        { titre: 'Le test de la dérivée seconde',
          texte: r`<p><b>Proposition 3.11.</b> En un point critique $c$ où $f'(c) = 0$ :</p>
            <div class="regle">$$f''(c) > 0 \;\Rightarrow\; \text{minimum local} \qquad f''(c) < 0 \;\Rightarrow\; \text{maximum local}$$</div>
            <p>Si $f''(c) = 0$, le test <b>ne conclut pas</b> : il faut revenir au signe de $f'$.</p>
            <p>Pour s'en souvenir : $f'' > 0$ veut dire courbe en coupe, et le point à tangente horizontale d'une coupe est son fond, donc un minimum. $f'' < 0$ veut dire chapeau, dont le point plat est le sommet, donc un maximum.</p>
            <div class="piege"><b>Piège.</b> Le signe est contre-intuitif : $f''$ <b>positive</b> donne un <b>minimum</b>, $f''$ <b>négative</b> donne un <b>maximum</b>.</div>`,
          visuel: courbe315({ point: { x: 3, tangente: true } }) },
        { titre: 'Exemple complet : étude de variations',
          texte: r`<p>Exemple 3.15 du cours : étudier les variations de $f(x) = x^3 - 3x^2 - 9x + 5$.</p>`,
          lignes: [
            [r`On dérive, puis on factorise.`, r`f'(x) = 3x^{2} - 6x - 9 = 3(x - 3)(x + 1)`],
            [r`Points critiques : là où $f'$ s'annule.`, r`x = -1 \quad\text{et}\quad x = 3`],
            [r`Signe de $f'$ : positif à l'extérieur des racines, négatif entre elles (le coefficient de $x^2$ est positif).`, r`f' > 0 \text{ sur } ]-\infty\,;-1[ \text{ et } ]3\,;+\infty[ \qquad f' < 0 \text{ sur } ]-1\,;3[`],
            [r`Dérivée seconde.`, r`f''(x) = 6x - 6 = 6(x - 1)`],
            [r`Test de la dérivée seconde aux points critiques.`, r`f''(-1) = -12 < 0 \Rightarrow \text{maximum local} \qquad f''(3) = 12 > 0 \Rightarrow \text{minimum local}`],
            [r`Valeurs de $f$ en ces points.`, r`f(-1) = 10 \qquad f(3) = -22`],
            [r`$f''$ change de signe en $x = 1$ : c'est le point d'inflexion.`, r`f''(1) = 0`],
            [r`Tableau de variations.`, r`\begin{array}{c|ccccccc} x & -\infty & & -1 & & 3 & & +\infty \\ \hline f'(x) & & + & 0 & - & 0 & + & \\ \hline f(x) & & \nearrow & 10 & \searrow & -22 & \nearrow & \end{array}`],
          ],
          visuel: courbe315() },
        { titre: 'À toi',
          question: { enonce: r`Soit $g(x) = x^3 - 6x^2 + 9x + 1$. Alors $g$ admet :`,
            choix: [r`un maximum local en $x = 1$ et un minimum local en $x = 3$`, r`un minimum local en $x = 1$ et un maximum local en $x = 3$`, r`un maximum local en $x = 2$`], bonne: 0,
            pourquoi: [r`$g'(x) = 3x^2 - 12x + 9 = 3(x - 1)(x - 3)$ est positive avant 1, négative entre 1 et 3, positive après 3 : $g$ monte, descend, remonte.`,
              r`C'est l'inverse. $g'(x) = 3(x - 1)(x - 3)$ passe de $+$ à $-$ en 1 (maximum) et de $-$ à $+$ en 3 (minimum). Avec $g''(x) = 6x - 12$ : $g''(1) = -6 < 0$ et $g''(3) = 6 > 0$.`,
              r`$x = 2$ annule $g''(x) = 6x - 12$ : c'est le point d'inflexion. Les extrema sont là où $g'(x) = 3(x - 1)(x - 3)$ s'annule, en 1 et en 3.`] } },
      ],
      formules: [
        { tex: r`f' > 0 \Rightarrow f \text{ croissante} \qquad f' < 0 \Rightarrow f \text{ décroissante}`, quand: 'Proposition 3.10 : test de la dérivée première, sur un intervalle.', mots: 'variations signe dérivée croissante décroissante' },
        { tex: r`f'' > 0 : \text{convexe} \qquad f'' < 0 : \text{concave}`, quand: "Définition 3.10. Point d'inflexion : là où f″ change de signe.", mots: 'dérivée seconde convexe concave inflexion' },
        { tex: r`f'(c) = 0 \text{ et } f''(c) > 0 \Rightarrow \text{minimum local}`, quand: 'Proposition 3.11 : test de la dérivée seconde.', mots: 'test dérivée seconde minimum' },
        { tex: r`f'(c) = 0 \text{ et } f''(c) < 0 \Rightarrow \text{maximum local}`, quand: 'Proposition 3.11. Si f″(c) = 0, le test ne conclut pas.', mots: 'test dérivée seconde maximum' },
      ],
      cartes: [
        { recto: r`$f'(x) > 0$ sur un intervalle : que fait $f$ ?`, verso: r`Elle est croissante sur cet intervalle.` },
        { recto: r`Qu'est-ce qu'un point critique ?`, verso: r`Une valeur $c$ du domaine où $f'(c) = 0$ ou $f'(c)$ n'existe pas.` },
        { recto: r`$f'(c) = 0$ et $f''(c) < 0$ : conclusion ?`, verso: r`Maximum local en $c$.` },
        { recto: r`$f''(x) > 0$ : la courbe est… ?`, verso: r`Convexe : courbée vers le haut, comme une coupe.` },
        { recto: r`Qu'est-ce qu'un point d'inflexion ?`, verso: r`Un point où la concavité change : $f''$ y change de signe.` },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'marginal', nom: 'Coût marginal et coût moyen',
      etapes: [
        { titre: 'Marginal veut dire : pour une unité de plus',
          texte: r`<p class="idee">En économie, la dérivée d'une recette ou d'un coût s'appelle une grandeur <b>marginale</b>. Elle mesure ce que rapporte ou ce que coûte, à peu près, <b>une unité supplémentaire</b>.</p>
            <ul><li><b>Recette marginale</b> $R'(x)$ : la recette supplémentaire approximative générée par la vente d'une unité de plus.</li>
            <li><b>Coût marginal</b> $C'(x)$ : le coût supplémentaire approximatif de la production d'une unité de plus.</li></ul>
            <p>Exemple du cours : si $R'(x) = 50 - 0{,}2x$, alors pour $x = 100$ unités :</p>
            <div class="regle">$$R'(100) = 50 - 0{,}2 \times 100 = 30$$</div>
            <p>Vendre une unité de plus au-delà de la 100<sup>e</sup> rapporte environ 30 € de recette supplémentaire.</p>
            <p class="note">Le graphique montre une recette qui a cette dérivée, $R(x) = 50x - 0{,}1x^2$. Sa pente est la recette marginale.</p>`,
          visuel: { type: 'courbe', x: [0, 400], y: [0, 7000], aire: true, axes: ['x (unités)', 'R (€)'],
            courbes: [{ f: x => 50 * x - .1 * x * x, nom: 'R(x)', nomEn: .45 }],
            point: { x: 100, pas: 10, tangente: true },
            lecture: ({ x, pente }) => r`$R'(${fr(x, 0)}) = 50 - 0{,}2 \times ${fr(x, 0)} = ${fr(pente, 1)}$ €<small>${pente > .05 ? 'une unité de plus augmente encore la recette' : pente < -.05 ? 'une unité de plus fait baisser la recette' : 'la recette est à son maximum'}</small>` } },
        { titre: 'Exemple résolu : le coût marginal du Lab',
          texte: r`<p>Exercice 3 du Lab : $C(x) = 0{,}02x^2 + 15x + 500$, où $x$ est le nombre d'objets produits.</p>`,
          lignes: [
            [r`Coût total de 100 objets.`, r`C(100) = 0{,}02 \times 10\,000 + 15 \times 100 + 500 = 2\,200 \text{ €}`],
            [r`Fonction dérivée (voir la notion « Dériver un polynôme »).`, r`C'(x) = 0{,}04x + 15`],
            [r`Coût marginal pour 100 objets.`, r`C'(100) = 0{,}04 \times 100 + 15 = 19 \text{ €}`],
            [r`Interprétation : quand on produit déjà 100 objets, en produire un de plus coûte environ 19 €.`, ''],
            [r`Vérification : le coût exact du 101<sup>e</sup> objet est très proche.`, r`C(101) - C(100) = 2\,219{,}02 - 2\,200 = 19{,}02 \text{ €}`],
          ],
          visuel: { type: 'courbe', x: [0, 300], y: [0, 7000], aire: true, axes: ['x (objets)', 'C (€)'],
            courbes: [{ f: coutLab, nom: 'C(x)', nomEn: .9 }],
            point: { x: 100, pas: 10, tangente: true },
            lecture: ({ x, y, pente }) => r`coût total $C(${fr(x, 0)}) = ${fr(y, 0)}$ €<small>coût marginal $C'(${fr(x, 0)}) = ${fr(pente, 1)}$ € pour un objet de plus</small>` } },
        { titre: 'Le coût moyen, à ne pas confondre',
          texte: r`<p class="idee">Le coût <b>moyen</b> répartit le coût total sur tous les objets. Le coût <b>marginal</b> ne regarde que le prochain objet.</p>
            <div class="regle">$$CM(x) = \dfrac{C(x)}{x}$$</div>
            <p>Pour le Lab : $CM(100) = \dfrac{2\,200}{100} = 22$ € par objet, alors que $C'(100) = 19$ €.</p>
            <p><b>Comparaison.</b> Le 101<sup>e</sup> objet coûte environ 19 €, moins que la moyenne de 22 €. Il tire donc la moyenne vers le bas : produire plus fait <b>baisser</b> le coût moyen.</p>
            <ul><li>coût marginal &lt; coût moyen : le coût moyen diminue ;</li><li>coût marginal &gt; coût moyen : le coût moyen augmente.</li></ul>
            <p class="note">Sur le graphique, les deux courbes se croisent vers 158 objets : c'est là que le coût moyen est le plus bas.</p>`,
          visuel: { type: 'courbe', x: [0, 400], y: [0, 40], axes: ['x (objets)', '€ par objet'],
            courbes: [{ f: x => (x > 0 ? coutLab(x) / x : NaN), nom: 'coût moyen CM(x)', nomEn: .98, nomDessous: true }, { f: x => .04 * x + 15, nom: "coût marginal C'(x)", nomEn: .8 }],
            point: { x: 100, pas: 10, min: 20 },
            lecture: ({ x, y }) => r`pour $${fr(x, 0)}$ objets : coût moyen $\approx ${fr(y, 2, true)}$ €, coût marginal $= ${fr(.04 * x + 15, 2, true)}$ €<small>${.04 * x + 15 < y ? 'marginal &lt; moyen : le coût moyen baisse' : 'marginal &gt; moyen : le coût moyen monte'}</small>` } },
        { titre: 'Étude de cas ClairIA : poser le modèle',
          texte: r`<p>La start-up ClairIA a $x$ <b>centaines</b> de clients, avec $x \in [0\,;100]$. Le revenu mensuel moyen par client est $p(x) = \dfrac{1\,250}{x + 20}$ euros. Les coûts mensuels sont de 15 000 € fixes, plus 10 € par client. Recette $R$, coût $C$ et bénéfice $B$ sont exprimés en <b>milliers d'euros</b>.</p>`,
          lignes: [
            [r`Pour $x = 20$, soit 2 000 clients.`, r`p(20) = \dfrac{1\,250}{40} = 31{,}25 \text{ € par client}`],
            [r`Variations de $p$ : règle du quotient avec $u = 1\,250$ ($u' = 0$) et $v = x + 20$ ($v' = 1$).`, r`p'(x) = \dfrac{0 \times (x + 20) - 1\,250 \times 1}{(x + 20)^{2}} = -\dfrac{1\,250}{(x + 20)^{2}} < 0`],
            [r`$p$ est donc décroissante : plus il y a de clients, moins chacun rapporte.`, ''],
            [r`Recette : $100x$ clients qui rapportent chacun $p(x)$ euros. On divise par 1 000 pour passer en milliers d'euros.`, r`R(x) = \dfrac{100x \times p(x)}{1\,000} = \dfrac{125x}{x + 20}`],
            [r`Coût : $15\,000 + 10 \times 100x$ euros, soit en milliers d'euros :`, r`C(x) = x + 15`],
            [r`Bénéfice = recette − coût. On met tout sur le dénominateur $x + 20$.`, r`B(x) = \dfrac{125x - (x + 15)(x + 20)}{x + 20}`],
            [r`On développe $(x + 15)(x + 20) = x^2 + 35x + 300$.`, r`B(x) = \dfrac{-x^{2} + 90x - 300}{x + 20}`],
            [r`Sans aucun client, on perd les coûts fixes, soit 15 000 €.`, r`B(0) = \dfrac{-300}{20} = -15`],
          ],
          visuel: { type: 'courbe', x: [0, 100], y: [0, 70], aire: true, axes: ['x (centaines de clients)', 'p (€)'],
            courbes: [{ f: x => 1250 / (x + 20), nom: 'p(x)', nomEn: .5 }],
            point: { x: 20, pas: 1, tangente: true },
            lecture: ({ x, y, pente }) => r`$${fr(100 * x, 0)}$ clients : $p(${fr(x, 0)}) \approx ${fr(y, 2, true)}$ € par client<small>pente $p'(${fr(x, 0)}) \approx ${fr(pente, 2, true)}$ : toujours négative</small>` } },
        { titre: 'Étude de cas ClairIA : maximiser le bénéfice',
          texte: r`<p>On cherche le nombre de clients qui rend maximal $B(x) = \dfrac{-x^2 + 90x - 300}{x + 20}$ sur $[0\,;100]$.</p>`,
          lignes: [
            [r`Règle du quotient : $u = -x^2 + 90x - 300$ donne $u' = -2x + 90$, et $v = x + 20$ donne $v' = 1$.`, r`B'(x) = \dfrac{(-2x + 90)(x + 20) - (-x^{2} + 90x - 300)}{(x + 20)^{2}}`],
            [r`On développe le numérateur : $-2x^2 + 50x + 1\,800 + x^2 - 90x + 300$.`, r`B'(x) = \dfrac{-x^{2} - 40x + 2\,100}{(x + 20)^{2}}`],
            [r`Le dénominateur est un carré, donc positif : $B'$ a le signe du numérateur. On cherche ses racines, avec $\Delta = (-40)^2 - 4 \times (-1) \times 2\,100 = 10\,000$.`, r`x = 30 \quad\text{ou}\quad x = -70`],
            [r`Sur $[0\,;100]$, seul $x = 30$ compte. Avant 30, $B' > 0$ : $B$ monte. Après 30, $B' < 0$ : $B$ descend. C'est un maximum.`, r`B(30) = \dfrac{-900 + 2\,700 - 300}{50} = 30`],
            [r`Conclusion : le bénéfice est maximal pour 3 000 clients. Il vaut 30 000 € par mois, avec un revenu moyen de $p(30) = 25$ € par client.`, ''],
            [r`Seuil de rentabilité : $B(x) \ge 0$ quand $-x^2 + 90x - 300 \ge 0$, soit entre les racines $\dfrac{90 \pm \sqrt{6\,900}}{2}$.`, r`3{,}47 \le x \le 86{,}53 \quad (\text{environ 347 à 8 653 clients})`],
            [r`Passer de 3 000 à 6 000 clients ne double pas la recette, et le bénéfice baisse.`, r`R(30) = 75,\; R(60) = 93{,}75 \qquad B(30) = 30,\; B(60) = 18{,}75`],
          ],
          visuel: { type: 'courbe', x: [0, 100], y: [-20, 35], axes: ['x (centaines de clients)', 'B (k€)'],
            courbes: [{ f: benef, nom: 'B(x)', nomEn: .62 }],
            point: { x: 10, pas: 1, tangente: true },
            reperes: [{ x: 30, y: 30, nom: 'maximum', dessus: true }],
            lecture: ({ x, y, pente }) => r`$${fr(100 * x, 0)}$ clients : $B(${fr(x, 0)}) \approx ${fr(y, 2, true)}$ milliers d'euros<small>$B'(${fr(x, 0)}) \approx ${fr(pente, 2, true)}$ : ${pente > .005 ? 'le bénéfice monte encore' : pente < -.005 ? 'le bénéfice baisse' : 'bénéfice maximal'}</small>` } },
        { titre: 'À toi',
          question: { enonce: r`Pour $C(x) = 0{,}02x^2 + 15x + 500$, en euros, que vaut le coût marginal pour 100 objets, et que signifie-t-il ?`,
            choix: [r`$C'(100) = 19$ € : produire le 101e objet coûte environ 19 €`, r`$C'(100) = 19$ € : chaque objet coûte en moyenne 19 €`, r`$\dfrac{C(100)}{100} = 22$ € : produire le 101e objet coûte environ 22 €`], bonne: 0,
            pourquoi: [r`$C'(x) = 0{,}04x + 15$, donc $C'(100) = 19$ : c'est le coût approximatif d'une unité produite en plus.`,
              r`Le calcul est juste, mais l'interprétation non : le coût moyen est $\dfrac{C(100)}{100} = 22$ €. Le coût marginal ne concerne que la prochaine unité.`,
              r`22 € est le coût <b>moyen</b> : le coût total réparti sur les 100 objets. Le coût d'un objet de plus est le coût marginal, $C'(100) = 0{,}04 \times 100 + 15 = 19$ €.`] } },
      ],
      formules: [
        { tex: r`C'(x) \approx \text{coût d'une unité de plus}`, quand: 'Coût marginal : dérivée du coût total.', mots: 'coût marginal dérivée unité supplémentaire' },
        { tex: r`R'(x) \approx \text{recette d'une unité de plus}`, quand: 'Recette marginale : dérivée de la recette.', mots: 'recette marginale dérivée' },
        { tex: r`CM(x) = \dfrac{C(x)}{x}`, quand: 'Coût moyen par unité. Si le coût marginal est inférieur au coût moyen, le coût moyen baisse.', mots: 'coût moyen unitaire' },
        { tex: r`B(x) = R(x) - C(x)`, quand: 'Bénéfice = recette − coût. Il est maximal là où B′ s\'annule en passant de + à −.', mots: 'bénéfice recette coût maximum' },
      ],
      cartes: [
        { recto: r`Qu'est-ce que le coût marginal ?`, verso: r`$C'(x)$ : le coût approximatif d'une unité supplémentaire.` },
        { recto: r`Formule du coût moyen ?`, verso: r`$CM(x) = \dfrac{C(x)}{x}$` },
        { recto: r`$R'(100) = 30$ : interprétation ?`, verso: r`Vendre une unité de plus au-delà de la 100<sup>e</sup> rapporte environ 30 € de recette en plus.` },
        { recto: r`Coût marginal &lt; coût moyen : que fait le coût moyen ?`, verso: r`Il baisse : l'unité suivante coûte moins que la moyenne.` },
        { recto: r`Comment trouver la production qui maximise le bénéfice ?`, verso: r`Calculer $B'(x)$, chercher où elle s'annule, vérifier que $B'$ passe de $+$ à $-$.` },
      ],
    },
  ],

  /* ==================================================================== */
  questions: [
    // Taux d'accroissement et nombre dérivé
    { id: 'ta1', notion: 'taux', enonce: r`Pour $f(x) = x^3 - 2x$, le taux d'accroissement moyen entre $a = 1$ et $b = 3$ vaut :`, choix: ['$11$', '$22$', '$10$'], bonne: 0,
      pourquoi: [r`$f(3) = 21$ et $f(1) = -1$, donc $\dfrac{21 - (-1)}{3 - 1} = \dfrac{22}{2} = 11$.`,
        r`$22$ est la variation $f(3) - f(1)$. Il reste à la diviser par l'écart des abscisses, $3 - 1 = 2$.`,
        r`Tu as écrit $21 - 1$ au lieu de $21 - (-1)$ : comme $f(1) = -1$ est négatif, il faut des parenthèses, et la soustraction devient une addition.`],
      correction: [[r`On calcule les deux images.`, r`f(3) = 27 - 6 = 21 \qquad f(1) = 1 - 2 = -1`], [r`On applique la Définition 3.1, avec des parenthèses autour de $f(1)$.`, r`\dfrac{f(3) - f(1)}{3 - 1} = \dfrac{21 - (-1)}{2} = \dfrac{22}{2} = 11`]] },
    { id: 'ta2', notion: 'taux', enonce: r`Le taux d'accroissement moyen d'une fonction $f$ entre $1$ et $5$ est nul. Qu'est-ce qui est certain ?`,
      choix: [r`$f(1) = f(5)$ : la sécante qui relie les points d'abscisses 1 et 5 est horizontale`, r`$f$ est constante sur $[1\,;5]$`, r`$f'(1) = 0$ : la tangente au point d'abscisse 1 est horizontale`], bonne: 0,
      pourquoi: [r`$\dfrac{f(5) - f(1)}{5 - 1} = 0$ impose $f(5) - f(1) = 0$. C'est tout ce qu'on sait : la pente de la sécante est nulle.`,
        r`Un taux moyen ne regarde que les deux extrémités. $f(x) = (x - 1)(x - 5)$ vaut 0 en 1 et en 5, donc son taux moyen est nul, et pourtant elle descend jusqu'à $-4$ en $x = 3$ avant de remonter.`,
        r`Le taux moyen est la pente de la <b>sécante</b>, pas celle de la tangente. Avec $f(x) = (x - 1)(x - 5)$, le taux moyen entre 1 et 5 est nul mais $f'(1) = -4$.`] },
    { id: 'ta3', notion: 'taux', enonce: r`Pour $f(x) = x^2 + 2x - 3$, le taux d'accroissement entre $1$ et $1 + h$ vaut, après simplification :`, choix: [r`$h + 4$`, r`$h^2 + 4h$`, r`$4$`], bonne: 0,
      pourquoi: [r`$f(1 + h) - f(1) = h^2 + 4h$, et on divise par $h$.`, r`C'est $f(1+h) - f(1)$. Il reste à diviser par $h$ pour obtenir le taux.`, r`4 est la limite du taux quand $h$ tend vers 0, c'est-à-dire $f'(1)$. Le taux lui-même dépend encore de $h$.`],
      correction: [[r`On calcule les deux images.`, r`f(1) = 0 \qquad f(1+h) = (1+h)^{2} + 2(1+h) - 3 = h^{2} + 4h`], [r`On forme le taux et on simplifie par $h$.`, r`\dfrac{h^{2} + 4h - 0}{h} = h + 4`]] },
    { id: 'ta4', notion: 'taux', enonce: r`Soit $f(x) = \dfrac{1}{x}$. Le taux d'accroissement de $f$ entre $2$ et $2 + h$ vaut, après simplification :`, choix: [r`$-\dfrac{1}{2(2 + h)}$`, r`$\dfrac{1}{2(2 + h)}$`, r`$-\dfrac{1}{4}$`], bonne: 0,
      pourquoi: [r`$f(2 + h) - f(2) = \dfrac{2 - (2 + h)}{2(2 + h)} = \dfrac{-h}{2(2 + h)}$, puis on divise par $h$.`,
        r`Erreur de signe : le numérateur est $f(2 + h) - f(2) = \dfrac{1}{2 + h} - \dfrac{1}{2}$, négatif pour $h > 0$ (la courbe de $\tfrac1x$ descend). Tu as calculé $\dfrac{1}{2} - \dfrac{1}{2 + h}$.`,
        r`$-\dfrac{1}{4}$ est la limite du taux quand $h$ tend vers 0, c'est-à-dire $f'(2)$. Le taux lui-même dépend encore de $h$.`],
      correction: [[r`On calcule la différence des images, sur le dénominateur commun $2(2 + h)$.`, r`\dfrac{1}{2 + h} - \dfrac{1}{2} = \dfrac{2 - (2 + h)}{2(2 + h)} = \dfrac{-h}{2(2 + h)}`], [r`On divise par $h$.`, r`\dfrac{-h}{2(2 + h)} \times \dfrac{1}{h} = -\dfrac{1}{2(2 + h)}`], [r`Pour mémoire : quand $h$ tend vers 0, on retrouve $f'(2)$.`, r`-\dfrac{1}{2(2 + h)} \to -\dfrac{1}{4}`]] },
    { id: 'ta5', notion: 'taux', enonce: r`On calcule le taux d'accroissement de $f$ entre $2$ et $2 + h$ : on obtient $4{,}1$ pour $h = 0{,}1$, $4{,}01$ pour $h = 0{,}01$ et $3{,}99$ pour $h = -0{,}01$. Que peut-on en déduire ?`,
      choix: [r`$f'(2)$ vaut très probablement $4$`, r`$f'(2)$ vaut $4{,}01$, le calcul fait avec le plus petit $h$ positif`, r`$f'(2)$ n'existe pas, car le taux n'est pas le même pour $h > 0$ et pour $h < 0$`], bonne: 0,
      pourquoi: [r`$f'(2)$ est la <b>limite</b> du taux quand $h$ tend vers 0. Des deux côtés, les valeurs se rapprochent de 4.`,
        r`Le taux pour $h = 0{,}01$ n'est qu'une approximation. $f'(2)$ est la valeur vers laquelle tendent les taux quand $h$ tend vers 0, d'un côté comme de l'autre : ici 4.`,
        r`Le taux dépend de $h$ : il n'a aucune raison d'être identique pour $h = 0{,}01$ et $h = -0{,}01$. Ce qui compte, c'est que les deux côtés tendent vers la <b>même limite</b>, ici 4.`] },
    { id: 'ta6', notion: 'taux', enonce: r`Un placement vaut $V(t)$ euros après $t$ années. Entre $t = 0$ et $t = 4$, son taux d'accroissement moyen vaut 150 € par an, et $V'(4) = 250$. Quelle phrase est juste ?`,
      choix: [r`$V$ a augmenté de 600 € en 4 ans, et à $t = 4$ il augmente au rythme d'environ 250 € par an`, r`$V$ a augmenté de 150 € en 4 ans, et à $t = 4$ il augmente au rythme d'environ 250 € par an`, r`$V$ a augmenté de 600 € en 4 ans, et à $t = 4$ il vaut 250 €`], bonne: 0,
      pourquoi: [r`Taux moyen $\times$ durée : $150 \times 4 = 600$ € gagnés. $V'(4)$ est le taux <b>instantané</b> : la vitesse d'augmentation exactement à $t = 4$.`,
        r`150 € est un gain <b>par an</b>, en moyenne : sur 4 ans, $V(4) - V(0) = 150 \times 4 = 600$ €.`,
        r`$V'(4) = 250$ est une vitesse, en € par an, pas une valeur. La valeur du placement serait $V(4)$, qu'on ne connaît pas.`] },
    { id: 'tag1', notion: 'taux', gen: () => {
      let k, a, d, b, fa, fb, T, choix;
      do { k = entier(2, 9); a = tirer([-2, -1, 1, 2]); d = tirer([2, 3]); b = a + d; fa = a ** 3 - k * a; fb = b ** 3 - k * b; T = (fb - fa) / d;
        choix = [`$${T}$`, `$${fb - fa}$`, `$${(fb + fa) / d}$`]; } while (fa >= 0 || (fb + fa) % d || new Set(choix).size < 3);
      return { enonce: r`Pour $f(x) = x^{3} - ${k}x$, le taux d'accroissement moyen entre $${a}$ et $${b}$ vaut :`, choix, bonne: 0,
        pourquoi: [r`$f(${b}) = ${fb}$ et $f(${a}) = ${fa}$, donc $\dfrac{${fb} - (${fa})}{${b} - ${p(a)}} = \dfrac{${fb - fa}}{${d}} = ${T}$.`,
          r`$${fb - fa}$ est la variation $f(${b}) - f(${a})$. Il reste à la diviser par l'écart des abscisses, $${d}$.`,
          r`Tu as écrit $${fb} - ${-fa}$ au lieu de $${fb} - (${fa})$ : $f(${a})$ est négatif, il faut des parenthèses, et la soustraction devient une addition.`],
        correction: [[r`On calcule les deux images.`, r`f(${b}) = ${p(b)}^{3} - ${k} \times ${p(b)} = ${fb} \qquad f(${a}) = ${p(a)}^{3} - ${k} \times ${p(a)} = ${fa}`],
          [r`On applique la formule, avec des parenthèses autour de $f(${a})$, qui est négatif.`, r`\dfrac{${fb} - (${fa})}{${b} - ${p(a)}} = \dfrac{${fb - fa}}{${d}} = ${T}`]] };
    } },
    { id: 'tag2', notion: 'taux', gen: () => {
      let a, b, m, Ca, Cb, choix;
      do { a = tirer([10, 20, 50]); b = a + tirer([10, 20, 30, 50]); m = tirer([12, 15, 20, 25, 30, 40]); Ca = tirer([500, 800, 1000, 1500]); Cb = Ca + m * (b - a);
        choix = [`${nb(m)} € par objet`, `${nb(Cb - Ca)} € par objet`, `${nb(Cb / b, 2)} € par objet`]; } while (new Set(choix).size < 3);
      return { enonce: `Le coût de production passe de ${nb(Ca)} € pour ${a} objets à ${nb(Cb)} € pour ${b} objets. Le taux d'accroissement moyen du coût entre ${a} et ${b} objets est :`, choix, bonne: 0,
        pourquoi: [r`$\dfrac{${fr(Cb)} - ${fr(Ca)}}{${b} - ${a}} = \dfrac{${fr(Cb - Ca)}}{${b - a}} = ${fr(m)}$.`,
          `Tu as calculé la hausse du coût, ${nb(Cb - Ca)} €, sans la diviser par le nombre d'objets en plus (${b - a}).`,
          `Tu as divisé le coût de ${b} objets par ${b} : c'est un coût moyen par objet. Le taux d'accroissement divise la variation du coût par la variation de la quantité.`],
        correction: [[`Variation du coût.`, r`${fr(Cb)} - ${fr(Ca)} = ${fr(Cb - Ca)}`], [`Variation de la quantité.`, r`${b} - ${a} = ${b - a}`], [`On divise.`, r`\dfrac{${fr(Cb - Ca)}}{${b - a}} = ${fr(m)} \text{ € par objet}`]] };
    } },
    { id: 'tag3', notion: 'taux', gen: () => {
      const k = entier(1, 5), a = entier(1, 4), s = 2 * a + k, fa = a * a + k * a;
      return { enonce: r`Pour $f(x) = ${poly([1, k, 0])}$, le taux d'accroissement entre $${a}$ et $${a} + h$ vaut, après simplification :`, choix: [`$h + ${s}$`, `$h^{2} + ${s}h$`, `$${s}$`], bonne: 0,
        pourquoi: [r`$f(${a} + h) - f(${a}) = h^2 + ${s}h$, qu'on divise par $h$.`,
          r`C'est $f(${a} + h) - f(${a})$. Il reste à diviser par $h$.`,
          r`${s} est la limite du taux quand $h$ tend vers 0, c'est-à-dire $f'(${a})$. Le taux contient encore $h$.`],
        correction: [[r`On calcule $f(${a})$.`, r`f(${a}) = ${a * a} + ${k * a} = ${fa}`], [r`On développe $f(${a} + h)$.`, r`f(${a}+h) = (${a}+h)^{2} + ${k === 1 ? '' : k}(${a}+h) = h^{2} + ${s}h + ${fa}`],
          [r`On soustrait, puis on divise par $h$.`, r`\dfrac{h^{2} + ${s}h}{h} = h + ${s}`]] };
    } },

    // La tangente
    { id: 'tn1', notion: 'tangente', source: 'prof', num: 301, enonce: r`Le nombre dérivé d'une fonction en un point représente :`, choix: ['la pente de la tangente', 'la valeur maximale', "l'ordonnée à l'origine"], bonne: 0,
      pourquoi: [r`$f'(a)$ est la pente de la tangente à la courbe au point d'abscisse $a$.`, r`La valeur maximale est une hauteur atteinte par $f$. Le nombre dérivé est une <b>pente</b>.`, r`L'ordonnée à l'origine est la hauteur où une droite coupe l'axe vertical. Le nombre dérivé est la <b>pente</b> de la tangente.`] },
    { id: 'tn2', notion: 'tangente', source: 'prof', num: 302, enonce: r`L'équation de la tangente à la courbe de $f$ au point d'abscisse $a$ est :`, choix: [r`$y = f(a) + f'(a)(x - a)$`, r`$y = f'(a)\,x$`, r`$y = f(x) + a$`], bonne: 0,
      pourquoi: [r`Droite de pente $f'(a)$ passant par $(a, f(a))$.`, r`Bonne pente, mais cette droite passe par l'origine au lieu de passer par $(a, f(a))$.`, r`$f(x) + a$ n'est pas une droite : c'est la courbe de $f$ décalée. Une tangente s'écrit $y = f(a) + f'(a)(x - a)$.`] },
    { id: 'tn3', notion: 'tangente', source: 'prof', num: 305, enonce: r`Si $f'(a) = 0$, alors :`, choix: ['la tangente est horizontale', "la fonction n'existe pas", 'la fonction est toujours décroissante'], bonne: 0,
      pourquoi: [r`La tangente en $a$ a une pente nulle : elle est horizontale.`, r`Si $f'(a)$ se calcule, c'est que $f$ existe et est dérivable en $a$. Une dérivée nulle signifie une pente nulle.`, r`$f'(a) = 0$ ne renseigne que sur le point $a$. Une fonction décroissante a une dérivée <b>négative</b> sur tout un intervalle.`] },
    { id: 'tn4', notion: 'tangente', enonce: r`Soit $f(x) = x^3 - 2x + 1$. La tangente à la courbe de $f$ au point d'abscisse 1 a pour équation :`, choix: [r`$y = x - 1$`, r`$y = 3x - 3$`, r`$y = x + 1$`], bonne: 0,
      pourquoi: [r`$f(1) = 0$ et $f'(1) = 3 - 2 = 1$, donc $y = 0 + 1 \times (x - 1)$.`,
        r`Ta pente vaut 3 : tu as oublié de dériver le terme $-2x$. $f'(x) = 3x^2 - 2$, donc $f'(1) = 1$.`,
        r`Erreur de signe dans $(x - a)$ : avec $a = 1$, c'est $(x - 1)$, donc $y = x - 1$.`],
      correction: [[r`Le point.`, r`f(1) = 1 - 2 + 1 = 0`], [r`La pente.`, r`f'(x) = 3x^{2} - 2 \quad\text{donc}\quad f'(1) = 1`], [r`On applique $y = f(a) + f'(a)(x - a)$.`, r`y = 0 + 1 \times (x - 1) = x - 1`]] },
    { id: 'tn5', notion: 'tangente', enonce: r`Soit $f(x) = (2x - 1)^2$. La tangente à la courbe de $f$ au point d'abscisse 1 a pour équation :`, choix: [r`$y = 4x - 3$`, r`$y = 2x - 1$`, r`$y = x + 3$`], bonne: 0,
      pourquoi: [r`$f(1) = 1$ et $f'(x) = 2(2x - 1) \times 2$, donc $f'(1) = 4$ : $y = 1 + 4(x - 1)$.`,
        r`Ta pente vaut 2 : tu as oublié la dérivée de l'intérieur. Règle de la chaîne : $f'(x) = 2(2x - 1) \times 2$, donc $f'(1) = 4$.`,
        r`Tu as échangé $f(1)$ et $f'(1)$ : la pente est $f'(1) = 4$, et la droite passe par le point $(1, f(1)) = (1, 1)$.`],
      correction: [[r`Le point.`, r`f(1) = (2 - 1)^{2} = 1`], [r`La pente, avec la règle de la chaîne.`, r`f'(x) = 2(2x - 1) \times 2 = 4(2x - 1) \quad\text{donc}\quad f'(1) = 4`], [r`On applique $y = f(a) + f'(a)(x - a)$.`, r`y = 1 + 4(x - 1) = 4x - 3`]] },
    { id: 'tn6', notion: 'tangente', enonce: r`La tangente à la courbe de $f$ au point d'abscisse 2 a pour équation $y = -3x + 10$. Que peut-on en déduire ?`,
      choix: [r`$f(2) = 4$ et la courbe descend au point d'abscisse 2`, r`$f(2) = 10$ et la courbe descend au point d'abscisse 2`, r`$f(2) = 4$, mais on ne peut rien dire du sens de variation sans l'expression de $f$`], bonne: 0,
      pourquoi: [r`La tangente passe par $(2, f(2))$ : $f(2) = -3 \times 2 + 10 = 4$. Sa pente est $f'(2) = -3 < 0$ : la courbe descend en ce point.`,
        r`10 est l'ordonnée à l'origine de la tangente, sa hauteur en $x = 0$. La hauteur de la courbe en 2 est celle de la tangente en $x = 2$ : $-6 + 10 = 4$.`,
        r`La tangente suffit : sa pente est $f'(2) = -3$, négative, donc la courbe descend au point d'abscisse 2.`] },
    { id: 'tn7', notion: 'tangente', enonce: r`La tangente à la courbe de $f$ au point d'abscisse 2 a pour équation $y = -3x + 10$. La meilleure estimation de $f(2{,}1)$ est :`, choix: [r`$3{,}7$`, r`$9{,}7$`, r`$4{,}3$`], bonne: 0,
      pourquoi: [r`Près de 2, la courbe se confond avec sa tangente : $f(2{,}1) \approx -3 \times 2{,}1 + 10 = 3{,}7$.`,
        r`Tu es parti de l'ordonnée à l'origine, 10. Il faut partir de $f(2) = 4$ : $f(2{,}1) \approx 4 - 3 \times 0{,}1 = 3{,}7$.`,
        r`Erreur de signe : la pente vaut $-3$, la courbe descend. Quand $x$ avance de $0{,}1$, $f$ <b>baisse</b> d'environ $0{,}3$ : $4 - 0{,}3 = 3{,}7$.`],
      correction: [[r`Hauteur du point de contact.`, r`f(2) = -3 \times 2 + 10 = 4`], [r`Près de 2, on remplace la courbe par sa tangente.`, r`f(2{,}1) \approx 4 + (-3) \times 0{,}1 = 3{,}7`]] },
    { id: 'tng1', notion: 'tangente', gen: () => {
      const a = tirer([-2, -1, 1, 2]), k = Math.abs(a) === 2 ? tirer([4, 8, 12]) : tirer([2, 3, 5, 6]), fa = k / a, d = -k / (a * a), y0 = fa - d * a;
      return { enonce: r`Soit $f(x) = \dfrac{${k}}{x}$. La tangente à la courbe de $f$ au point d'abscisse $${a}$ a pour équation :`,
        choix: [`$y = ${poly([d, y0])}$`, `$y = ${poly([-d, fa + d * a])}$`, `$y = ${poly([d, fa])}$`], bonne: 0,
        pourquoi: [r`$f(${a}) = ${fa}$ et $f'(x) = -\dfrac{${k}}{x^{2}}$, donc $f'(${a}) = ${d}$ : $y = ${fa} - ${un(d)}(${xa(a)})$, qu'on développe.`,
          r`Ta pente a le mauvais signe : $\dfrac{${k}}{x} = ${k}x^{-1}$ a pour dérivée $-${k}x^{-2} = -\dfrac{${k}}{x^{2}}$, négative. La courbe de $\dfrac{${k}}{x}$ descend.`,
          r`Tu as écrit $y = f(${a}) + f'(${a})\,x$ : il manque le décalage $(${xa(a)})$ de la formule $y = f(a) + f'(a)(x - a)$.`],
        correction: [[r`Le point.`, r`f(${a}) = \dfrac{${k}}{${a}} = ${fa}`], [r`La pente : $\dfrac{${k}}{x} = ${k}x^{-1}$, de dérivée $-${k}x^{-2}$.`, r`f'(${a}) = -\dfrac{${k}}{${p(a)}^{2}} = ${d}`],
          [r`On applique $y = f(a) + f'(a)(x - a)$ et on développe.`, r`y = ${fa} - ${un(d)}(${xa(a)}) = ${poly([d, y0])}`]] };
    } },
    { id: 'tng2', notion: 'tangente', gen: () => {
      const a = tirer([-3, -2, -1, 1, 2, 3, 4]), fa = entier(-5, 8), d = tirer([-4, -3, -2, -1, 1, 2, 3, 5]), v = [fa - d * a, fa + d * a, fa];
      return { enonce: r`On sait que $f(${a}) = ${fa}$ et $f'(${a}) = ${d}$. La tangente à la courbe de $f$ au point d'abscisse $${a}$ coupe l'axe des ordonnées au point d'ordonnée :`,
        choix: v.map(n => `$${n}$`), bonne: 0,
        pourquoi: [r`La tangente est $y = ${fa} ${d < 0 ? '-' : '+'} ${un(d)}(${xa(a)})$. L'axe des ordonnées correspond à $x = 0$ : $y = ${fa} + ${p(d)} \times ${p(-a)} = ${v[0]}$.`,
          r`Erreur de signe : en $x = 0$, le facteur $(${xa(a)})$ vaut $${-a}$, pas $${a}$.`,
          r`$${fa}$ est la hauteur du point de contact, en $x = ${a}$. L'axe des ordonnées est en $x = 0$ : il faut remplacer $x$ par 0 dans l'équation de la tangente.`],
        correction: [[r`Équation de la tangente.`, r`y = ${fa} ${d < 0 ? '-' : '+'} ${un(d)}(${xa(a)})`], [r`On remplace $x$ par 0.`, r`y = ${fa} + ${p(d)} \times ${p(-a)} = ${v[0]}`]] };
    } },
    { id: 'tng3', notion: 'tangente', gen: () => {
      let a, y1, dx, m, x2, y2, choix;
      do { a = entier(-2, 3); y1 = entier(-3, 6); dx = tirer([1, 2, 3]) * tirer([-1, 1]); m = tirer([-3, -2, -1, 1, 2, 3]); x2 = a + dx; y2 = y1 + m * dx;
        choix = [`$y = ${poly([m, y1 - m * a])}$`, `$y = ${poly([m, y1])}$`, `$y = ${poly([m, y1 + m * a])}$`]; } while (!a || new Set(choix).size < 3);
      return { enonce: r`On sait que $f(${a}) = ${y1}$ et que la tangente à la courbe de $f$ au point d'abscisse $${a}$ passe aussi par le point $(${x2}, ${y2})$. Cette tangente a pour équation :`, choix, bonne: 0,
        pourquoi: [r`Elle passe par $(${a}, ${y1})$ et $(${x2}, ${y2})$ : sa pente est $f'(${a}) = \dfrac{${y2} - ${p(y1)}}{${x2} - ${p(a)}} = ${m}$. Puis $y = ${y1} ${m < 0 ? '-' : '+'} ${un(m)}(${xa(a)})$, qu'on développe.`,
          r`Tu as écrit $y = f'(${a})\,x + f(${a})$ : il manque le décalage $(${xa(a)})$. Cette droite ne passe pas par $(${a}, ${y1})$.`,
          r`Erreur de signe dans le décalage : avec $a = ${a}$, c'est $(${xa(a)})$, pas $(${xa(-a)})$.`],
        correction: [[r`La tangente passe par $(${a}, ${y1})$ et $(${x2}, ${y2})$ : sa pente est $f'(${a})$.`, r`f'(${a}) = \dfrac{${y2} - ${p(y1)}}{${x2} - ${p(a)}} = \dfrac{${y2 - y1}}{${dx}} = ${m}`],
          [r`On applique $y = f(a) + f'(a)(x - a)$.`, r`y = ${y1} ${m < 0 ? '-' : '+'} ${un(m)}(${xa(a)}) = ${poly([m, y1 - m * a])}`]] };
    } },

    // La fonction dérivée
    { id: 'fd1', notion: 'fonction', source: 'prof', num: 303, enonce: r`Si $f(x) = x^2$, alors :`, choix: [r`$f'(x) = 2x$`, r`$f'(x) = x$`, r`$f'(x) = x^2$`], bonne: 0,
      pourquoi: [r`Le taux d'accroissement $2x + h$ tend vers $2x$.`, r`Il manque le facteur 2 : l'exposant descend devant.`, r`$x^2$ est la fonction elle-même. Sa dérivée est $2x$.`] },
    { id: 'fd2', notion: 'fonction', enonce: r`Le tarif $T$ d'un transporteur passe brusquement de 12 € à 15 € quand le poids dépasse 20 kg. Que peut-on dire de $T'(20)$ ?`,
      choix: [r`$T'(20)$ n'existe pas : $T$ n'est pas continue en 20, donc pas dérivable`, r`$T'(20) = 3$ : c'est la hausse du tarif au passage de 20 kg`, r`$T'(20) = 0$ : le tarif est constant juste avant et juste après 20 kg`], bonne: 0,
      pourquoi: [r`Proposition 3.2 : une fonction dérivable en $a$ est continue en $a$. Ici $T$ fait un saut en 20, donc elle ne peut pas y être dérivable.`,
        r`3 € est la hauteur du saut, pas une pente. Un nombre dérivé est la limite d'un taux d'accroissement ; à droite de 20, ce taux vaut $\tfrac{3}{h}$ et ne tend vers aucun nombre.`,
        r`La pente est bien nulle de chaque côté, mais pas <b>en</b> 20 : le saut empêche la continuité, donc la dérivabilité (Proposition 3.2).`] },
    { id: 'fd3', notion: 'fonction', enonce: r`Soit $f(x) = |x - 2|$. Pour $h \neq 0$, le taux d'accroissement $\dfrac{f(2 + h) - f(2)}{h}$ vaut :`,
      choix: [r`$1$ si $h > 0$ et $-1$ si $h < 0$ : $f$ n'est donc pas dérivable en 2`, r`$1$ pour tout $h \neq 0$, puisque $|h| = h$ : donc $f'(2) = 1$`, r`$0$, car $f(2) = 0$ annule tout le quotient : donc $f'(2) = 0$`], bonne: 0,
      pourquoi: [r`$f(2 + h) - f(2) = |h|$, et $\dfrac{|h|}{h}$ vaut 1 ou $-1$ selon le signe de $h$. Les limites à gauche et à droite diffèrent : pas de nombre dérivé, la courbe a un point anguleux en 2.`,
        r`Tu as remplacé $|h|$ par $h$. Pour $h < 0$, $|h| = -h$ : le taux vaut alors $-1$. Pente $-1$ à gauche, $+1$ à droite : pas de dérivée en 2.`,
        r`$f(2) = 0$ donne la hauteur du point, pas la pente. Le taux vaut $\dfrac{|h|}{h}$, soit $\pm 1$, jamais 0.`],
      correction: [[r`On calcule les images.`, r`f(2 + h) = |h| \qquad f(2) = 0`], [r`On forme le taux.`, r`\dfrac{|h| - 0}{h} = \dfrac{|h|}{h}`], [r`On distingue le signe de $h$.`, r`h > 0 : \dfrac{h}{h} = 1 \qquad h < 0 : \dfrac{-h}{h} = -1`], [r`Limites différentes à gauche et à droite : la limite n'existe pas.`, r`f'(2) \text{ n'existe pas}`]] },
    { id: 'fd4', notion: 'fonction', enonce: r`On sait que $f$ est dérivable en 2, avec $f(2) = 5$ et $f'(2) = 3$. Que vaut $\lim_{x \to 2} f(x)$ ?`, choix: [r`$5$`, r`$3$`, r`On ne peut pas le savoir sans l'expression de $f$`], bonne: 0,
      pourquoi: [r`Dérivable en 2 entraîne continue en 2 (Proposition 3.2), donc $\lim_{x \to 2} f(x) = f(2) = 5$.`,
        r`3 est la pente de la tangente, $f'(2)$. La limite de $f$ en 2 porte sur les <b>hauteurs</b> de la courbe près de 2 : elle vaut $f(2)$ dès que $f$ est continue.`,
        r`On le sait sans calcul : une fonction dérivable en 2 est continue en 2 (Proposition 3.2), et continue signifie $\lim_{x \to 2} f(x) = f(2)$.`] },
    { id: 'fd5', notion: 'fonction', enonce: r`Le coût de production $C$, en euros, dépend de la quantité $q$ produite, en tonnes. Dans quelle unité s'exprime $\dfrac{dC}{dq}$ ?`, choix: ['en euros par tonne', 'en euros', 'en tonnes par euro'], bonne: 0,
      pourquoi: [r`$\dfrac{dC}{dq}$ est la limite du quotient $\dfrac{\Delta C}{\Delta q}$ : des euros divisés par des tonnes. C'est le coût d'une tonne de plus, le coût marginal.`,
        r`Ce serait l'unité de $C$ lui-même. La dérivée est la limite d'un <b>quotient</b> $\dfrac{\Delta C}{\Delta q}$ : des euros par tonne.`,
        r`C'est l'inverse : on divise la variation de $C$ (en euros) par la variation de $q$ (en tonnes). Dans $\dfrac{dC}{dq}$, le haut est la fonction, le bas la variable.`] },
    { id: 'fd6', notion: 'fonction', enonce: r`Pour $f(x) = x^2$, en quel point de la courbe la tangente est-elle parallèle à la droite $y = -6x + 1$ ?`, choix: [r`au point $(-3, 9)$`, r`au point $(-3, -6)$`, r`au point $(3, 9)$`], bonne: 0,
      pourquoi: [r`Deux droites parallèles ont la même pente : on cherche $f'(a) = 2a = -6$, donc $a = -3$, et le point est $(-3, f(-3)) = (-3, 9)$.`,
        r`L'abscisse est juste, mais $-6$ est la <b>pente</b> en ce point. Sa hauteur est $f(-3) = (-3)^2 = 9$.`,
        r`Erreur de signe : $2a = -6$ donne $a = -3$. En $x = 3$, la pente vaut $f'(3) = 6$ : la tangente monte.`],
      correction: [[r`Même pente que la droite.`, r`f'(a) = -6`], [r`On résout.`, r`2a = -6 \iff a = -3`], [r`On calcule la hauteur du point.`, r`f(-3) = (-3)^{2} = 9`]] },
    { id: 'fd7', notion: 'fonction', enonce: r`On sait que $f(5) = 12$ et $f'(5) = -2$. Laquelle de ces affirmations est <b>certaine</b> ?`, choix: [r`La tangente au point $(5, 12)$ a pour équation $y = -2x + 22$`, r`$f(6) = 10$`, r`$f$ est décroissante sur $[5\,;+\infty[$`], bonne: 0,
      pourquoi: [r`$y = f(5) + f'(5)(x - 5) = 12 - 2(x - 5) = -2x + 22$.`,
        r`$12 - 2 = 10$ n'est qu'une <b>estimation</b> de $f(6)$, obtenue avec la tangente. La courbe s'écarte de sa tangente quand on s'éloigne de 5.`,
        r`$f'(5) < 0$ ne renseigne que sur le point d'abscisse 5. Plus loin, $f'$ peut devenir positive et la courbe remonter.`] },
    { id: 'fdg1', notion: 'fonction', gen: () => {
      const k = tirer([-8, -6, -4, -2, 2, 4, 6, 8, 10]), x0 = k / 2, y0 = -x0 * x0;
      return { enonce: r`Soit $f(x) = ${poly([1, -k, 0])}$. En quel point la courbe de $f$ a-t-elle une tangente horizontale ?`,
        choix: [`$(${x0}, ${y0})$`, `$(${x0}, 0)$`, `$(${k}, 0)$`], bonne: 0,
        pourquoi: [r`Tangente horizontale : $f'(x) = 0$. Or $f'(x) = ${poly([2, -k])}$ s'annule en $x = ${x0}$, et $f(${x0}) = ${y0}$.`,
          r`L'abscisse est juste, mais 0 est la <b>pente</b> en ce point, pas sa hauteur. La hauteur est $f(${x0}) = ${y0}$.`,
          r`$x = ${k}$ annule $f$ (la courbe y coupe l'axe des abscisses), pas $f'$. La tangente y a pour pente $f'(${k}) = ${k}$.`],
        correction: [[r`On dérive.`, r`f'(x) = ${poly([2, -k])}`], [r`Tangente horizontale : pente nulle.`, r`${poly([2, -k])} = 0 \iff x = ${x0}`], [r`Hauteur du point.`, r`f(${x0}) = ${p(x0)}^{2} ${k < 0 ? '+' : '-'} ${Math.abs(k)} \times ${p(x0)} = ${y0}`]] };
    } },
    { id: 'fdg2', notion: 'fonction', gen: () => {
      const t = entier(3, 9), v = entier(20, 90), d = tirer([-6, -5, -4, -3, -2, 2, 3, 4, 5, 6, 8]), ad = Math.abs(d), mot = d > 0 ? 'augmente' : 'diminue', inverse = d > 0 ? 'diminue' : 'augmente';
      return { enonce: r`Le chiffre d'affaires d'une boutique après $t$ mois est $f(t)$, en milliers d'euros. On sait que $f(${t}) = ${v}$ et $f'(${t}) = ${d}$. Au mois ${t} :`,
        choix: [`le chiffre d'affaires vaut ${v} k€ et ${mot} d'environ ${ad} k€ par mois`, `le chiffre d'affaires vaut ${ad} k€ et ${mot} d'environ ${v} k€ par mois`, `le chiffre d'affaires vaut ${v} k€ et ${inverse} d'environ ${ad} k€ par mois`], bonne: 0,
        pourquoi: [r`$f(${t})$ est la valeur, $f'(${t})$ est la vitesse de variation, ${d > 0 ? 'positive donc en hausse' : 'négative donc en baisse'}.`,
          r`Tu as échangé les rôles : $f(${t}) = ${v}$ est la valeur du chiffre d'affaires, $f'(${t}) = ${d}$ sa vitesse de variation.`,
          r`Le signe de $f'(${t})$ donne le sens : ${d > 0 ? 'positif, le chiffre d\'affaires augmente' : 'négatif, le chiffre d\'affaires diminue'}.`] };
    } },
    { id: 'fdg3', notion: 'fonction', gen: () => {
      const k = entier(2, 6), m = tirer([-7, -5, -3, -2, -1, 1, 2, 3, 5, 7]), s = m < 0 ? '-' : '+', um = Math.abs(m) === 1 ? '' : Math.abs(m);
      const taux = `${2 * k}x + ${k}h ${s} ${Math.abs(m)}`, diff = `${2 * k}xh + ${k}h^{2} ${s} ${um}h`;
      return { enonce: r`Pour $f(x) = ${poly([k, m, 0])}$, le taux d'accroissement entre $x$ et $x + h$ vaut, après simplification :`,
        choix: [`$${taux}$`, `$${poly([2 * k, m])}$`, `$${diff}$`], bonne: 0,
        pourquoi: [r`$f(x + h) - f(x) = ${diff}$, qu'on divise par $h$.`, r`C'est la <b>limite</b> du taux quand $h$ tend vers 0, c'est-à-dire $f'(x)$. Le taux lui-même contient encore $h$.`, r`C'est $f(x + h) - f(x)$. Il reste à diviser par $h$.`],
        correction: [[r`On développe $f(x + h)$.`, r`${k}(x + h)^{2} ${s} ${um}(x + h) = ${k}x^{2} + ${2 * k}xh + ${k}h^{2} ${s} ${um}x ${s} ${um}h`], [r`On retire $f(x) = ${poly([k, m, 0])}$.`, r`f(x + h) - f(x) = ${diff}`], [r`On divise par $h$.`, r`\dfrac{${diff}}{h} = ${taux}`]] };
    } },

    // Limites et continuité
    { id: 'li1', notion: 'limites', enonce: r`$\lim_{x \to 3} \dfrac{x^2 - 9}{x - 3}$ vaut :`, choix: ['$6$', '$0$', "elle n'existe pas"], bonne: 0,
      pourquoi: [r`Pour $x \neq 3$, la fraction vaut $x + 3$, qui tend vers 6.`, r`Le numérateur tend vers 0, mais le dénominateur aussi. $\tfrac{0}{0}$ ne vaut pas 0 : il faut factoriser.`, r`La fonction n'est pas définie en 3, mais la limite ne regarde pas ce qui se passe en 3. Elle vaut 6.`],
      correction: [[r`On factorise.`, r`\dfrac{x^{2} - 9}{x - 3} = \dfrac{(x - 3)(x + 3)}{x - 3} = x + 3`], [r`On fait tendre $x$ vers 3.`, r`3 + 3 = 6`]] },
    { id: 'li2', notion: 'limites', enonce: r`$\lim_{x \to -2} \dfrac{x^2 - 4}{x + 2}$ vaut :`, choix: ['$-4$', '$4$', '$0$'], bonne: 0,
      pourquoi: [r`La fraction vaut $x - 2$ pour $x \neq -2$, et $-2 - 2 = -4$.`, r`Erreur de signe : après simplification il reste $x - 2$, et en $x = -2$ cela donne $-2 - 2 = -4$.`, r`$\tfrac{0}{0}$ ne vaut pas 0. On factorise $x^2 - 4 = (x - 2)(x + 2)$ et on simplifie.`],
      correction: [[r`On factorise.`, r`\dfrac{x^{2} - 4}{x + 2} = \dfrac{(x - 2)(x + 2)}{x + 2} = x - 2`], [r`On fait tendre $x$ vers $-2$.`, r`-2 - 2 = -4`]] },
    { id: 'li3', notion: 'limites', enonce: r`Un transporteur facture $S(x) = 5$ € pour $x \in \,]0\,;10]$ kg et $S(x) = 8$ € pour $x > 10$ kg. La limite $\lim_{x \to 10} S(x)$ :`, choix: ["n'existe pas", 'vaut 5', 'vaut 8'], bonne: 0,
      pourquoi: [r`La limite à gauche vaut 5, la limite à droite vaut 8 : elles sont différentes.`, r`5 est seulement la limite à <b>gauche</b> (et la valeur $S(10)$). À droite, la limite vaut 8.`, r`8 est seulement la limite à <b>droite</b>. À gauche, la limite vaut 5.`] },
    { id: 'li4', notion: 'limites', enonce: r`Soit $f$ définie par $f(x) = x^2 - 1$ pour $x < 2$, $f(2) = 4$ et $f(x) = 5 - x$ pour $x > 2$. En $x = 2$ :`,
      choix: [r`$\lim_{x \to 2} f(x)$ existe et vaut 3, mais $f$ n'est pas continue en 2`, r`$\lim_{x \to 2} f(x)$ n'existe pas, car $f(2) = 4$ est différent de 3`, r`$f$ est continue en 2, car les limites à gauche et à droite sont égales`], bonne: 0,
      pourquoi: [r`À gauche, $x^2 - 1$ tend vers 3 ; à droite, $5 - x$ tend vers 3. Les deux limites valent 3, donc la limite existe (Proposition 3.3). Mais $f(2) = 4 \neq 3$ : $f$ n'est pas continue en 2 (Définition 3.7).`,
        r`La limite ne dépend pas de la valeur en 2 : elle ne regarde que les $x$ proches de 2. Les limites à gauche et à droite valent toutes deux 3, donc la limite existe.`,
        r`L'égalité des limites à gauche et à droite assure seulement que la limite existe. Pour la continuité, il faut en plus qu'elle soit égale à $f(2)$, ici 4.`],
      correction: [[r`Limite à gauche.`, r`\lim_{x \to 2^-} (x^{2} - 1) = 4 - 1 = 3`], [r`Limite à droite.`, r`\lim_{x \to 2^+} (5 - x) = 3`], [r`Elles sont égales : la limite existe. On la compare à $f(2)$.`, r`\lim_{x \to 2} f(x) = 3 \neq 4 = f(2)`]] },
    { id: 'li5', notion: 'limites', enonce: r`Laquelle de ces fonctions est continue en $x = 1$ ?`,
      choix: [r`$f(x) = \dfrac{x^2 - 1}{x - 1}$ pour $x \neq 1$, et $f(1) = 2$`, r`$g(x) = \dfrac{x^2 - 1}{x - 1}$ pour $x \neq 1$, et $g(1) = 0$`, r`$h(x) = x$ pour $x \le 1$, et $h(x) = x + 1$ pour $x > 1$`], bonne: 0,
      pourquoi: [r`Pour $x \neq 1$, $\dfrac{x^2 - 1}{x - 1} = x + 1$, qui tend vers 2. Et $f(1) = 2$ : la limite est égale à la valeur, $f$ est continue en 1.`,
        r`La limite vaut 2 (la fraction se simplifie en $x + 1$), mais $g(1) = 0$. Limite et valeur diffèrent : $g$ n'est pas continue en 1.`,
        r`À gauche, $h$ tend vers 1 ; à droite, vers 2. Les limites diffèrent : la limite n'existe pas, et $h$ fait un saut en 1.`] },
    { id: 'li6', notion: 'limites', enonce: r`Soit $f(x) = 2x + 1$ pour $x \le 3$ et $f(x) = x^2 + k$ pour $x > 3$, où $k$ est une constante. Pour quelle valeur de $k$ la fonction $f$ est-elle continue en 3 ?`,
      choix: [r`$k = -2$`, r`$k = 2$`, `Aucune : une fonction définie en deux morceaux fait forcément un saut`], bonne: 0,
      pourquoi: [r`À gauche et en 3, $f$ vaut $2 \times 3 + 1 = 7$ ; à droite, $x^2 + k$ tend vers $9 + k$. Continuité : $9 + k = 7$, donc $k = -2$.`,
        r`Erreur de signe : $9 + k = 7$ donne $k = 7 - 9 = -2$. Avec $k = 2$, la limite à droite vaudrait 11.`,
        r`Deux morceaux peuvent se raccorder sans saut : il suffit que la limite à droite soit égale à $f(3) = 7$. C'est le cas pour $k = -2$.`],
      correction: [[r`Valeur en 3, qui est aussi la limite à gauche.`, r`f(3) = 2 \times 3 + 1 = 7`], [r`Limite à droite.`, r`\lim_{x \to 3^+} (x^{2} + k) = 9 + k`], [r`Continuité : les deux doivent être égales.`, r`9 + k = 7 \iff k = -2`]] },
    { id: 'li7', notion: 'limites', enonce: r`Soit $f(x) = \dfrac{|x - 3|}{x - 3}$ pour $x \neq 3$. La limite à gauche $\lim_{x \to 3^-} f(x)$ vaut :`, choix: [r`$-1$`, r`$1$`, `elle n'existe pas`], bonne: 0,
      pourquoi: [r`À gauche, $x < 3$, donc $x - 3 < 0$ et $|x - 3| = -(x - 3)$ : la fraction vaut $-1$.`,
        r`$1$ est la limite à <b>droite</b>, où $x - 3 > 0$. À gauche, $x - 3$ est négatif et $|x - 3| = -(x - 3)$.`,
        r`C'est la limite tout court qui n'existe pas (à gauche $-1$, à droite $1$). La limite à gauche, elle, existe : $f$ vaut $-1$ pour tout $x < 3$.`] },
    { id: 'lig1', notion: 'limites', gen: () => {
      const a = tirer([-9, -8, -7, -6, -5, -4, -3, -2, -1, 1, 2, 3, 4, 5, 6, 7, 8, 9]), bas = poly([1, -a]), autre = poly([1, a]);
      return { enonce: r`$\lim_{x \to ${a}} \dfrac{x^{2} - ${a * a}}{${bas}}$ vaut :`, choix: [`$${2 * a}$`, '$0$', "elle n'existe pas"], bonne: 0,
        pourquoi: [r`Pour $x \neq ${a}$, la fraction vaut $${autre}$, qui tend vers $${2 * a}$.`, r`Le numérateur tend vers 0, mais le dénominateur aussi : $\tfrac{0}{0}$ ne vaut pas 0. Il faut factoriser.`, r`La fonction n'est pas définie en $${a}$, mais sa limite existe : après simplification il reste $${autre}$.`],
        correction: [[r`On factorise le numérateur.`, r`x^{2} - ${a * a} = (${bas})(${autre})`], [r`On simplifie par $(${bas})$.`, r`\dfrac{(${bas})(${autre})}{${bas}} = ${autre}`], [r`On remplace $x$ par $${a}$.`, r`${a} ${a < 0 ? '-' : '+'} ${Math.abs(a)} = ${2 * a}`]] };
    } },
    { id: 'lig2', notion: 'limites', gen: () => {
      let L, M, v;
      do { L = tirer([-5, -4, -3, -2, -1, 1, 2, 3, 4, 5, 6]); M = tirer([-5, -4, -3, -2]); v = [3 * L - M * M, 3 * L + M * M, 3 * L - 2 * M]; } while (new Set(v).size < 3);
      return { enonce: r`On sait que $\lim_{x \to 1} f(x) = ${L}$ et $\lim_{x \to 1} g(x) = ${M}$. Alors $\lim_{x \to 1} \big[3f(x) - g(x)^{2}\big]$ vaut :`, choix: v.map(n => `$${n}$`), bonne: 0,
        pourquoi: [r`Proposition 3.4 : $3 \times ${p(L)} - (${M})^{2} = ${3 * L} - ${M * M} = ${v[0]}$.`,
          r`Tu as calculé $(${M})^{2} = -${M * M}$. Le carré d'un nombre négatif est positif : $(${M})^{2} = ${M * M}$.`,
          r`Tu as multiplié la limite de $g$ par 2 au lieu de l'élever au carré : $(${M})^{2} = (${M}) \times (${M}) = ${M * M}$.`],
        correction: [[r`Limite d'un produit : $g(x)^{2} = g(x) \times g(x)$.`, r`\lim_{x \to 1} g(x)^{2} = (${M})^{2} = ${M * M}`], [r`Constante en facteur, puis différence.`, r`3 \times ${p(L)} - ${M * M} = ${v[0]}`]] };
    } },
    { id: 'lig3', notion: 'limites', gen: () => {
      let a, r0;
      do { a = tirer([-4, -3, -2, -1, 1, 2, 3, 4, 5]); r0 = tirer([-5, -4, -3, -2, -1, 1, 2, 3, 4, 5]); } while (a === r0 || a + r0 === 0);
      const num = poly([1, -(a + r0), a * r0]), den = poly([1, -a]), reste = poly([1, -r0]);
      return { enonce: r`$\lim_{x \to ${a}} \dfrac{${num}}{${den}}$ vaut :`, choix: [`$${a - r0}$`, '$0$', "elle n'existe pas"], bonne: 0,
        pourquoi: [r`Le numérateur s'annule en $${a}$ : il se factorise par $(${den})$, et il reste $${reste}$, qui tend vers $${a - r0}$.`,
          r`$\tfrac{0}{0}$ ne vaut pas 0 : c'est une forme qu'il faut lever. On factorise le numérateur par $(${den})$.`,
          r`La fonction n'est pas définie en $${a}$, mais sa limite existe : après simplification il reste $${reste}$, qui tend vers $${a - r0}$.`],
        correction: [[r`En $x = ${a}$, numérateur et dénominateur s'annulent : on factorise.`, r`${num} = (${den})(${reste})`], [r`On simplifie par $(${den})$, ce qui est permis car $x \neq ${a}$.`, r`\dfrac{(${den})(${reste})}{${den}} = ${reste}`],
          [r`On remplace $x$ par $${a}$.`, r`${a} ${r0 < 0 ? '+' : '-'} ${Math.abs(r0)} = ${a - r0}`]] };
    } },
    { id: 'lig4', notion: 'limites', gen: () => {
      const T = tirer([50, 100, 200, 500]), p1 = tirer([10, 12, 15, 20]), p2 = p1 - tirer([2, 3, 5]), c = (p1 - p2) * T;
      return { enonce: r`Un fournisseur facture $f(x) = ${p1}x$ euros pour $x \le ${T}$ unités, et $f(x) = ${p2}x + c$ au-delà, où $c$ est un forfait. Pour quelle valeur de $c$ le tarif est-il continu en ${T}, sans saut de prix ?`,
        choix: [`$c = ${fr(c)}$`, `$c = ${fr((p1 + p2) * T)}$`, `$c = ${fr(p1 * T)}$`], bonne: 0,
        pourquoi: [r`En ${T}, le premier tarif donne $${p1} \times ${T} = ${fr(p1 * T)}$ ; à droite, $${p2}x + c$ tend vers $${fr(p2 * T)} + c$. Continuité : $c = ${fr(p1 * T)} - ${fr(p2 * T)} = ${fr(c)}$.`,
          r`Erreur de signe : de $${fr(p2 * T)} + c = ${fr(p1 * T)}$ on tire $c = ${fr(p1 * T)} - ${fr(p2 * T)}$, une différence.`,
          r`$${fr(p1 * T)}$ est le prix de ${T} unités au premier tarif. Mais le second tarif facture déjà $${fr(p2 * T)}$ € pour ces unités : le forfait ne couvre que l'écart.`],
        correction: [[`Prix en ${T}, avec le premier tarif.`, r`f(${T}) = ${p1} \times ${T} = ${fr(p1 * T)}`], [`Limite à droite.`, r`\lim_{x \to ${T}^+} (${p2}x + c) = ${fr(p2 * T)} + c`], [`Pas de saut : les deux sont égaux.`, r`${fr(p2 * T)} + c = ${fr(p1 * T)} \iff c = ${fr(c)}`]] };
    } },

    // Dériver un polynôme
    { id: 're1', notion: 'regles', enonce: r`La dérivée de $f(x) = \dfrac{4}{x^{2}}$ est :`, choix: [r`$f'(x) = -\dfrac{8}{x^{3}}$`, r`$f'(x) = -\dfrac{8}{x}$`, r`$f'(x) = \dfrac{2}{x}$`], bonne: 0,
      pourquoi: [r`$\dfrac{4}{x^2} = 4x^{-2}$, de dérivée $4 \times (-2)\,x^{-3} = -\dfrac{8}{x^{3}}$.`,
        r`Erreur sur l'exposant : $-2 - 1 = -3$, pas $-1$. On obtient $-8x^{-3} = -\dfrac{8}{x^{3}}$.`,
        r`Tu as dérivé le dénominateur ($x^2$ donne $2x$). On ne dérive pas « le bas » : on écrit $\dfrac{4}{x^2} = 4x^{-2}$ et on applique la règle de la puissance, valable pour $n = -2$.`],
      correction: [[r`On écrit avec un exposant négatif.`, r`f(x) = 4x^{-2}`], [r`Règle de la puissance avec $n = -2$ (Proposition 3.5).`, r`f'(x) = 4 \times (-2)\,x^{-3} = -8x^{-3} = -\dfrac{8}{x^{3}}`]] },
    { id: 're2', notion: 'regles', enonce: r`Soit $a$ une constante. La dérivée par rapport à $x$ de $f(x) = a^{2}x + 3a$ est :`, choix: [r`$f'(x) = a^{2}$`, r`$f'(x) = 2ax + 3$`, r`$f'(x) = a^{2} + 3$`], bonne: 0,
      pourquoi: [r`$a^2$ est un nombre fixe qui multiplie $x$ : $(a^2 x)' = a^2$. Et $3a$ est une constante : sa dérivée est 0.`,
        r`Tu as dérivé par rapport à $a$. La variable est $x$ : $a$ est un nombre fixe, comme 5 ou 7.`,
        r`$3a$ ne contient pas $x$ : c'est une constante, de dérivée nulle. Seul $a^2 x$ varie avec $x$.`] },
    { id: 're3', notion: 'regles', enonce: r`Pour $x \neq 0$, la dérivée de $f(x) = \dfrac{2x^{3} - x}{x^{2}}$ est :`, choix: [r`$f'(x) = 2 + \dfrac{1}{x^{2}}$`, r`$f'(x) = 2 - \dfrac{1}{x^{2}}$`, r`$f'(x) = \dfrac{6x^{2} - 1}{2x}$`], bonne: 0,
      pourquoi: [r`On simplifie d'abord : $f(x) = 2x - \dfrac{1}{x} = 2x - x^{-1}$, puis $f'(x) = 2 + x^{-2}$.`,
        r`Erreur de signe : $(-x^{-1})' = -(-1)\,x^{-2} = +\dfrac{1}{x^{2}}$. Les deux moins se compensent.`,
        r`Tu as dérivé le haut et le bas séparément. On sépare la fraction en deux termes, ou on applique la règle du quotient.`],
      correction: [[r`On sépare la fraction.`, r`f(x) = \dfrac{2x^{3}}{x^{2}} - \dfrac{x}{x^{2}} = 2x - x^{-1}`], [r`On dérive terme par terme.`, r`f'(x) = 2 - (-1)\,x^{-2} = 2 + \dfrac{1}{x^{2}}`]] },
    { id: 're4', notion: 'regles', enonce: r`Pour $f(x) = x^{3} - \dfrac{6}{x}$, le nombre dérivé $f'(-1)$ vaut :`, choix: ['$9$', '$-3$', '$5$'], bonne: 0,
      pourquoi: [r`$f'(x) = 3x^2 + \dfrac{6}{x^2}$, donc $f'(-1) = 3 + 6 = 9$.`,
        r`Erreur de signe : $\left(-\dfrac{6}{x}\right)' = -6 \times (-1)\,x^{-2} = +\dfrac{6}{x^{2}}$.`,
        r`$5$ est $f(-1) = -1 + 6$, la hauteur du point. Il faut d'abord dériver, puis remplacer.`],
      correction: [[r`On écrit $\dfrac{6}{x} = 6x^{-1}$ et on dérive.`, r`f'(x) = 3x^{2} - 6 \times (-1)\,x^{-2} = 3x^{2} + \dfrac{6}{x^{2}}`], [r`On remplace $x$ par $-1$.`, r`f'(-1) = 3 \times 1 + \dfrac{6}{1} = 9`]] },
    { id: 're5', notion: 'regles', enonce: r`Le coût total est $C(x) = 0{,}02x^{2} + 15x + 500$, en euros. Pour quelle production le coût marginal $C'(x)$ atteint-il 19 € ?`, choix: [r`$x = 100$`, r`$x = 200$`, r`$x = 475$`], bonne: 0,
      pourquoi: [r`$C'(x) = 0{,}04x + 15 = 19$ donne $0{,}04x = 4$, soit $x = 100$.`,
        r`Tu as dérivé $0{,}02x^2$ en $0{,}02x$ : il faut multiplier par l'exposant, $0{,}02 \times 2x = 0{,}04x$.`,
        r`Tu as oublié le 15 : la dérivée de $15x$ est 15, qu'il faut retirer avant de diviser.`],
      correction: [[r`On dérive.`, r`C'(x) = 0{,}04x + 15`], [r`On résout.`, r`0{,}04x + 15 = 19 \iff 0{,}04x = 4 \iff x = 100`]] },
    { id: 're6', notion: 'regles', enonce: r`On pose $g(x) = 5f(x) - 3x + 7$, et on sait que $f'(2) = 4$. Alors $g'(2)$ vaut :`, choix: ['$17$', '$24$', '$1$'], bonne: 0,
      pourquoi: [r`$g'(x) = 5f'(x) - 3$, donc $g'(2) = 5 \times 4 - 3 = 17$.`,
        r`Tu as gardé le 7 : une constante seule a une dérivée nulle. $g'(2) = 20 - 3 = 17$.`,
        r`Le facteur 5 ne disparaît pas : $\big(5f(x)\big)' = 5f'(x)$ (Proposition 3.6). Donc $g'(2) = 5 \times 4 - 3$.`] },
    { id: 're7', notion: 'regles', enonce: r`Soit $f(x) = ax^{2} + 3x$, où $a$ est une constante. On sait que $f'(2) = 11$. Alors $a$ vaut :`, choix: ['$2$', '$4$', r`$\dfrac{5}{4}$`], bonne: 0,
      pourquoi: [r`$f'(x) = 2ax + 3$, donc $f'(2) = 4a + 3 = 11$ et $a = 2$.`,
        r`Tu as dérivé $ax^2$ en $ax$ : l'exposant 2 descend devant, $(ax^2)' = 2ax$.`,
        r`Tu as utilisé $f(2) = 4a + 6$ au lieu de $f'(2)$. L'information porte sur la dérivée.`],
      correction: [[r`On dérive ($a$ est une constante).`, r`f'(x) = 2ax + 3`], [r`On écrit $f'(2) = 11$.`, r`4a + 3 = 11 \iff a = 2`]] },
    { id: 'reg1', notion: 'regles', gen: () => {
      const a = entier(2, 7), n = entier(2, 4), xp = k => (k === 1 ? 'x' : `x^{${k}}`);
      return { enonce: r`La dérivée de $f(x) = \dfrac{${a}}{${xp(n)}}$ est :`, choix: [r`$f'(x) = -\dfrac{${a * n}}{${xp(n + 1)}}$`, r`$f'(x) = -\dfrac{${a * n}}{${xp(n - 1)}}$`, r`$f'(x) = \dfrac{${a}}{${n}${xp(n - 1)}}$`], bonne: 0,
        pourquoi: [r`$\dfrac{${a}}{${xp(n)}} = ${a}x^{-${n}}$, de dérivée $${a} \times (-${n})\,x^{-${n + 1}} = -\dfrac{${a * n}}{${xp(n + 1)}}$.`,
          r`Erreur sur l'exposant : $-${n} - 1 = -${n + 1}$, pas $-${n - 1}$. Avec un exposant négatif, baisser de 1 éloigne de zéro.`,
          r`Tu as dérivé le dénominateur. On écrit $\dfrac{${a}}{${xp(n)}} = ${a}x^{-${n}}$ et on applique la règle de la puissance, valable pour les entiers négatifs.`],
        correction: [[r`On écrit avec un exposant négatif.`, r`f(x) = ${a}x^{-${n}}`], [r`Règle de la puissance avec $n = -${n}$.`, r`f'(x) = ${a} \times (-${n})\,x^{-${n + 1}} = -\dfrac{${a * n}}{${xp(n + 1)}}`]] };
    } },
    { id: 'reg2', notion: 'regles', gen: () => {
      const a = tirer([1, 2, 3, -1, -2]), b = tirer([-5, -4, -3, -2, 2, 3, 4, 5]), c = tirer([-9, -7, -5, -3, -2, 2, 3, 5, 7, 9]), C = Math.abs(c);
      const bon = `${poly([2 * a, b])} ${c > 0 ? '-' : '+'} \\dfrac{${C}}{x^{2}}`, signe = `${poly([2 * a, b])} ${c > 0 ? '+' : '-'} \\dfrac{${C}}{x^{2}}`, seul = `${poly([a, b, 0])} ${c < 0 ? '-' : '+'} \\dfrac{${C}}{x}`;
      return { enonce: r`Pour $x \neq 0$, la dérivée de $f(x) = \dfrac{${poly([a, b, 0, c])}}{x}$ est :`, choix: [`$f'(x) = ${bon}$`, `$f'(x) = ${signe}$`, `$f'(x) = ${poly([3 * a, 2 * b, 0])}$`], bonne: 0,
        pourquoi: [r`On sépare la fraction : $f(x) = ${seul}$, puis on dérive terme par terme.`,
          r`Erreur de signe sur le dernier terme : la dérivée de $\dfrac{1}{x}$ est $-\dfrac{1}{x^{2}}$, le signe s'inverse.`,
          r`Tu as dérivé le haut et le bas séparément (le bas, $x$, donne 1). Il faut d'abord séparer la fraction, ou appliquer la règle du quotient.`],
        correction: [[r`On divise chaque terme par $x$.`, r`f(x) = ${seul} = ${poly([a, b, 0])} ${c < 0 ? '-' : '+'} ${C}x^{-1}`], [r`On dérive terme par terme.`, r`f'(x) = ${bon}`]] };
    } },
    { id: 'reg3', notion: 'regles', gen: () => {
      let a, k, b, v;
      do { a = tirer([1, 2, -1, -2]); k = tirer([-2, -1, 1, 2]); b = tirer([-12, -8, -4, 4, 8, 12]); v = [3 * a * k * k - b / (k * k), 3 * a * k * k + b / (k * k), a * k ** 3 + b / k]; } while (new Set(v).size < 3);
      const t2 = -b / (k * k);
      return { enonce: r`Pour $f(x) = ${poly([a, 0, 0, 0])} ${b < 0 ? '-' : '+'} \dfrac{${Math.abs(b)}}{x}$, le nombre dérivé $f'(${k})$ vaut :`, choix: v.map(n => `$${n}$`), bonne: 0,
        pourquoi: [r`$f'(x) = ${poly([3 * a, 0, 0])} ${b < 0 ? '+' : '-'} \dfrac{${Math.abs(b)}}{x^{2}}$, puis on remplace $x$ par $${k}$.`,
          r`Erreur de signe sur le terme en $\dfrac{1}{x}$ : la dérivée de $\dfrac{1}{x}$ est $-\dfrac{1}{x^{2}}$, le signe s'inverse.`,
          r`$${v[2]}$ est $f(${k})$, la hauteur du point. Il faut d'abord dériver, puis remplacer $x$ par $${k}$.`],
        correction: [[r`On dérive ($\tfrac{1}{x} = x^{-1}$ a pour dérivée $-x^{-2}$).`, r`f'(x) = ${poly([3 * a, 0, 0])} ${b < 0 ? '+' : '-'} \dfrac{${Math.abs(b)}}{x^{2}}`],
          [r`On remplace $x$ par $${k}$.`, r`f'(${k}) = ${3 * a * k * k} ${t2 < 0 ? '-' : '+'} ${Math.abs(t2)} = ${v[0]}`]] };
    } },
    { id: 'reg4', notion: 'regles', gen: () => {
      const m = entier(2, 9), A = m * m;
      return { enonce: r`Sur $]0\,;+\infty[$, la fonction $f(x) = x + \dfrac{${A}}{x}$ atteint son minimum au point :`, choix: [`$(${m}, ${2 * m})$`, `$(${m}, 0)$`, `$(${A}, ${A + 1})$`], bonne: 0,
        pourquoi: [r`$f'(x) = 1 - \dfrac{${A}}{x^{2}}$ s'annule pour $x^2 = ${A}$, soit $x = ${m}$ (on garde la solution positive). $f'$ passe de $-$ à $+$ : minimum, de valeur $f(${m}) = ${m} + ${m} = ${2 * m}$.`,
          r`L'abscisse est juste, mais 0 est la valeur de la <b>dérivée</b> en ce point. La hauteur du minimum est $f(${m}) = ${2 * m}$.`,
          r`Tu as dérivé $\dfrac{${A}}{x}$ en $-\dfrac{${A}}{x}$. Avec $${A}x^{-1}$, la règle de la puissance donne $-${A}x^{-2} = -\dfrac{${A}}{x^{2}}$.`],
        correction: [[r`On dérive.`, r`f'(x) = 1 - \dfrac{${A}}{x^{2}}`], [r`On cherche où elle s'annule, avec $x > 0$.`, r`x^{2} = ${A} \iff x = ${m}`], [r`Avant ${m}, $f' < 0$ ; après, $f' > 0$ : minimum.`, r`f(${m}) = ${m} + \dfrac{${A}}{${m}} = ${2 * m}`]] };
    } },

    // Produit, quotient, chaîne
    { id: 'pr1', notion: 'produit', enonce: r`La dérivée de $f(x) = (2x + 1)(x^2 - 3)$ est :`, choix: [r`$f'(x) = 6x^2 + 2x - 6$`, r`$f'(x) = 4x$`, r`$f'(x) = -2x^2 - 2x - 6$`], bonne: 0,
      pourquoi: [r`$u'v + uv' = 2(x^2 - 3) + (2x + 1)(2x)$.`, r`Tu as multiplié les dérivées : $2 \times 2x$. La règle du produit est $u'v + uv'$.`, r`Tu as mis un moins entre les deux morceaux : c'est le signe de la règle du <b>quotient</b>. Pour un produit, c'est un plus.`],
      correction: [[r`Les deux facteurs et leurs dérivées.`, r`u = 2x + 1,\; u' = 2 \qquad v = x^{2} - 3,\; v' = 2x`], [r`Règle du produit.`, r`f'(x) = 2(x^{2} - 3) + (2x + 1)(2x)`], [r`On développe et on regroupe.`, r`f'(x) = 2x^{2} - 6 + 4x^{2} + 2x = 6x^{2} + 2x - 6`]] },
    { id: 'pr2', notion: 'produit', enonce: r`La dérivée de $f(x) = (x^2 - 1)(3x + 2)$ est :`, choix: [r`$f'(x) = 9x^2 + 4x - 3$`, r`$f'(x) = 6x$`, r`$f'(x) = 6x^2 + 4x$`], bonne: 0,
      pourquoi: [r`$2x(3x + 2) + (x^2 - 1) \times 3 = 9x^2 + 4x - 3$.`, r`Tu as multiplié les dérivées : $2x \times 3$. La règle du produit est $u'v + uv'$.`, r`Il manque le second morceau $uv' = 3(x^2 - 1)$.`],
      correction: [[r`Les deux facteurs et leurs dérivées.`, r`u = x^{2} - 1,\; u' = 2x \qquad v = 3x + 2,\; v' = 3`], [r`Règle du produit.`, r`f'(x) = 2x(3x + 2) + 3(x^{2} - 1)`], [r`On développe et on regroupe.`, r`f'(x) = 6x^{2} + 4x + 3x^{2} - 3 = 9x^{2} + 4x - 3`], [r`Vérification en développant d'abord : $f(x) = 3x^3 + 2x^2 - 3x - 2$.`, r`f'(x) = 9x^{2} + 4x - 3 \;\checkmark`]] },
    { id: 'pr3', notion: 'produit', enonce: r`La dérivée de $f(x) = \dfrac{x^2 + 1}{x - 2}$ est :`, choix: [r`$f'(x) = \dfrac{x^2 - 4x - 1}{(x - 2)^2}$`, r`$f'(x) = 2x$`, r`$f'(x) = \dfrac{-x^2 + 4x + 1}{(x - 2)^2}$`], bonne: 0,
      pourquoi: [r`$\dfrac{u'v - uv'}{v^2} = \dfrac{2x(x - 2) - (x^2 + 1)}{(x - 2)^2}$.`, r`Tu as dérivé le haut et le bas séparément : $\dfrac{2x}{1}$. Un quotient se dérive avec $\dfrac{u'v - uv'}{v^2}$.`, r`Tu as inversé l'ordre : $uv' - u'v$. On commence par la dérivée du haut : $u'v - uv'$.`],
      correction: [[r`Le haut, le bas et leurs dérivées.`, r`u = x^{2} + 1,\; u' = 2x \qquad v = x - 2,\; v' = 1`], [r`Règle du quotient.`, r`f'(x) = \dfrac{2x(x - 2) - (x^{2} + 1)}{(x - 2)^{2}}`], [r`On développe le numérateur.`, r`f'(x) = \dfrac{x^{2} - 4x - 1}{(x - 2)^{2}}`]] },
    { id: 'pr4', notion: 'produit', enonce: r`Pour $f(x) = (1 - 2x)^{3}$, le nombre dérivé $f'(1)$ vaut :`, choix: ['$-6$', '$3$', '$6$'], bonne: 0,
      pourquoi: [r`Règle de la chaîne : $f'(x) = 3(1 - 2x)^{2} \times (-2) = -6(1 - 2x)^2$, donc $f'(1) = -6 \times (-1)^2 = -6$.`,
        r`Il manque la dérivée de l'intérieur : $u = 1 - 2x$ donne $u' = -2$, à multiplier. Sans elle, on trouve $3(1 - 2)^2 = 3$.`,
        r`Tu as pris $u' = 2$ au lieu de $-2$ : le signe de $-2x$ compte. Ici $f'(x) = -6(1 - 2x)^2$ est toujours négative ou nulle.`],
      correction: [[r`L'intérieur et sa dérivée.`, r`u = 1 - 2x \qquad u' = -2`], [r`Règle de la chaîne.`, r`f'(x) = 3(1 - 2x)^{2} \times (-2) = -6(1 - 2x)^{2}`], [r`On remplace $x$ par 1.`, r`f'(1) = -6 \times (-1)^{2} = -6`]] },
    { id: 'pr5', notion: 'produit', enonce: r`On sait que $u(2) = 3$, $u'(2) = -1$, $v(2) = 4$ et $v'(2) = 5$. Le nombre dérivé du produit $uv$ en 2 vaut :`, choix: ['$11$', '$-5$', '$-19$'], bonne: 0,
      pourquoi: [r`Proposition 3.7 : $(uv)' = u'v + uv'$, soit $(-1) \times 4 + 3 \times 5 = -4 + 15 = 11$.`,
        r`Tu as multiplié les dérivées : $(-1) \times 5$. La dérivée d'un produit n'est pas le produit des dérivées : $(uv)' = u'v + uv'$.`,
        r`Tu as mis un moins : $u'v - uv'$ est le numérateur de la règle du <b>quotient</b>. Pour un produit, c'est $u'v + uv'$.`],
      correction: [[r`Règle du produit en 2.`, r`(uv)'(2) = u'(2)\,v(2) + u(2)\,v'(2)`], [r`On remplace.`, r`(-1) \times 4 + 3 \times 5 = -4 + 15 = 11`]] },
    { id: 'pr6', notion: 'produit', enonce: r`On sait que $u(1) = 2$, $u'(1) = 3$, $v(1) = 4$ et $v'(1) = -1$. Le nombre dérivé du quotient $\dfrac{u}{v}$ en 1 vaut :`, choix: [r`$\dfrac{7}{8}$`, r`$\dfrac{5}{8}$`, r`$-3$`], bonne: 0,
      pourquoi: [r`Proposition 3.8 : $\dfrac{u'v - uv'}{v^2} = \dfrac{3 \times 4 - 2 \times (-1)}{4^2} = \dfrac{14}{16} = \dfrac{7}{8}$.`,
        r`Tu as mis un plus au numérateur, comme pour un produit : $\dfrac{12 + (-2)}{16}$. La règle du quotient a un <b>moins</b> : $12 - (-2) = 14$.`,
        r`Tu as divisé les dérivées : $\dfrac{u'(1)}{v'(1)} = \dfrac{3}{-1}$. Un quotient se dérive avec $\dfrac{u'v - uv'}{v^2}$.`],
      correction: [[r`Règle du quotient en 1.`, r`\left(\dfrac{u}{v}\right)'(1) = \dfrac{u'(1)\,v(1) - u(1)\,v'(1)}{v(1)^{2}}`], [r`On remplace, attention au signe de $v'(1)$.`, r`\dfrac{3 \times 4 - 2 \times (-1)}{4^{2}} = \dfrac{14}{16} = \dfrac{7}{8}`]] },
    { id: 'pr7', notion: 'produit', enonce: r`Le revenu moyen par client de ClairIA est $p(x) = \dfrac{1\,250}{x + 20}$. Sa dérivée est :`, choix: [r`$p'(x) = -\dfrac{1\,250}{(x + 20)^{2}}$`, r`$p'(x) = \dfrac{1\,250}{(x + 20)^{2}}$`, r`$p'(x) = -\dfrac{1\,250}{x + 20}$`], bonne: 0,
      pourquoi: [r`$\dfrac{0 \times (x + 20) - 1\,250 \times 1}{(x + 20)^2}$.`, r`Il manque le signe moins : le numérateur est $u'v - uv' = 0 - 1\,250$. D'ailleurs $p$ décroît, sa dérivée est négative.`, r`Le dénominateur doit être au carré : $(x + 20)^2$.`],
      correction: [[r`Le haut, le bas et leurs dérivées.`, r`u = 1\,250,\; u' = 0 \qquad v = x + 20,\; v' = 1`], [r`Règle du quotient.`, r`p'(x) = \dfrac{0 \times (x + 20) - 1\,250 \times 1}{(x + 20)^{2}} = -\dfrac{1\,250}{(x + 20)^{2}}`]] },
    { id: 'pr8', notion: 'produit', enonce: r`La recette de ClairIA est $R(x) = \dfrac{125x}{x + 20}$. Sa dérivée est :`, choix: [r`$R'(x) = \dfrac{2\,500}{(x + 20)^{2}}$`, r`$R'(x) = 125$`, r`$R'(x) = \dfrac{250x + 2\,500}{(x + 20)^{2}}$`], bonne: 0,
      pourquoi: [r`$125(x + 20) - 125x = 2\,500$ au numérateur.`, r`Tu as dérivé le haut et le bas séparément : $\dfrac{125}{1}$. Il faut la règle du quotient.`, r`Tu as mis un plus au numérateur : $125(x + 20) + 125x$. La règle du quotient a un <b>moins</b>.`],
      correction: [[r`Le haut, le bas et leurs dérivées.`, r`u = 125x,\; u' = 125 \qquad v = x + 20,\; v' = 1`], [r`Règle du quotient.`, r`R'(x) = \dfrac{125(x + 20) - 125x \times 1}{(x + 20)^{2}}`], [r`Les $125x$ s'éliminent.`, r`R'(x) = \dfrac{2\,500}{(x + 20)^{2}}`]] },
    { id: 'prg1', notion: 'produit', gen: () => {
      let a, x0, u, b, n, v;
      do { a = tirer([2, 3, -2, -3]); x0 = entier(-2, 2); u = tirer([-2, -1, 2]); b = u - a * x0; n = entier(3, 5); v = [n * a * u ** (n - 1), n * u ** (n - 1), n * a * u ** n]; } while (new Set(v).size < 3);
      const inner = poly([a, b]);
      return { enonce: r`Pour $f(x) = (${inner})^{${n}}$, le nombre dérivé $f'(${x0})$ vaut :`, choix: v.map(k => `$${k}$`), bonne: 0,
        pourquoi: [r`$f'(x) = ${n}(${inner})^{${n - 1}} \times ${p(a)}$. En $x = ${x0}$, l'intérieur vaut $${u}$ : $f'(${x0}) = ${n} \times ${p(u)}^{${n - 1}} \times ${p(a)} = ${v[0]}$.`,
          r`Il manque la dérivée de l'intérieur : $u = ${inner}$ donne $u' = ${a}$, à multiplier.`,
          r`Tu as gardé l'exposant ${n} : il faut le baisser de 1, $(u^{${n}})' = ${n}\,u^{${n - 1}}\,u'$.`],
        correction: [[r`L'intérieur, sa dérivée et sa valeur en $${x0}$.`, r`u = ${inner} \qquad u' = ${a} \qquad u(${x0}) = ${u}`], [r`Règle de la chaîne.`, r`f'(x) = ${n}(${inner})^{${n - 1}} \times ${p(a)}`],
          [r`On remplace $x$ par $${x0}$.`, r`f'(${x0}) = ${n} \times ${p(u)}^{${n - 1}} \times ${p(a)} = ${v[0]}`]] };
    } },
    { id: 'prg2', notion: 'produit', gen: () => {
      const a = entier(2, 4), c = entier(1, 3), b = tirer([-5, -4, -3, -2, -1, 1, 2, 3, 4, 5]), d = tirer([-5, -4, -3, -2, -1, 1, 2, 3, 4, 5]), u = poly([a, b]), v = poly([c, d]);
      return { enonce: r`La dérivée de $f(x) = (${u})(${v})$ est :`, choix: [`$f'(x) = ${poly([2 * a * c, a * d + b * c])}$`, `$f'(x) = ${a * c}$`, `$f'(x) = ${poly([a * c, a * d])}$`], bonne: 0,
        pourquoi: [r`$u'v + uv' = ${a}(${v}) + ${c === 1 ? '' : c}(${u})$.`, r`Tu as multiplié les dérivées : $${a} \times ${c}$. La règle du produit est $u'v + uv'$.`, r`Tu t'es arrêté à $u'v = ${a}(${v})$. Il manque $uv' = ${c === 1 ? '' : c}(${u})$.`],
        correction: [[r`Les deux facteurs et leurs dérivées.`, r`u = ${u},\; u' = ${a} \qquad v = ${v},\; v' = ${c}`], [r`Règle du produit.`, r`f'(x) = ${a}(${v}) + ${c === 1 ? '' : c}(${u})`], [r`On développe et on regroupe.`, r`f'(x) = ${poly([2 * a * c, a * d + b * c])}`]] };
    } },
    { id: 'prg3', notion: 'produit', gen: () => {
      let a, b, c, d, D;
      do { a = entier(1, 5); b = tirer([-6, -5, -4, -3, -2, -1, 1, 2, 3, 4, 5, 6]); c = entier(1, 3); d = tirer([-6, -5, -4, -3, -2, -1, 1, 2, 3, 4, 5, 6]); D = a * d - b * c; } while (!D);
      const u = poly([a, b]), v = poly([c, d]), g = pgcd(a, c), frac = (n, bas) => `${n < 0 ? '-' : ''}\\dfrac{${Math.abs(n)}}{${bas}}`;
      return { enonce: r`La dérivée de $f(x) = \dfrac{${u}}{${v}}$ est :`,
        choix: [`$f'(x) = ${frac(D, `(${v})^{2}`)}$`, `$f'(x) = ${c / g === 1 ? a / g : frac(a / g, c / g)}$`, `$f'(x) = ${frac(-D, `(${v})^{2}`)}$`], bonne: 0,
        pourquoi: [r`$u'v - uv' = ${un(a)}(${v}) - ${un(c)}(${u}) = ${D}$.`, r`Tu as dérivé le haut et le bas séparément. Un quotient se dérive avec $\dfrac{u'v - uv'}{v^2}$.`, r`Tu as inversé l'ordre du numérateur : $uv' - u'v$. On commence par la dérivée du haut.`],
        correction: [[r`Le haut, le bas et leurs dérivées.`, r`u = ${u},\; u' = ${a} \qquad v = ${v},\; v' = ${c}`], [r`Règle du quotient.`, r`f'(x) = \dfrac{${un(a)}(${v}) - ${un(c)}(${u})}{(${v})^{2}}`], [r`On développe le numérateur : les termes en $x$ s'éliminent.`, r`f'(x) = ${frac(D, `(${v})^{2}`)}`]] };
    } },
    { id: 'prg4', notion: 'produit', gen: () => {
      const c = entier(1, 6), u = `x^{2} + ${c}`;
      return { enonce: r`La dérivée de $f(x) = x\,(${u})^{2}$ est :`, choix: [`$f'(x) = (${u})(5x^{2} + ${c})$`, `$f'(x) = (${u})(x^{2} + 2x + ${c})$`, `$f'(x) = 4x(${u})$`], bonne: 0,
        pourquoi: [r`Règle du produit avec $u = x$ et $v = (${u})^2$, dont la dérivée (règle de la chaîne) est $v' = 2(${u}) \times 2x$. On factorise ensuite par $(${u})$.`,
          r`Dans $v'$, tu as oublié la dérivée de l'intérieur : $\big((${u})^2\big)' = 2(${u}) \times 2x$, pas $2(${u})$.`,
          r`Tu as multiplié les dérivées : $u' \times v' = 1 \times 4x(${u})$. La règle du produit est $u'v + uv'$.`],
        correction: [[r`Les deux facteurs et leurs dérivées.`, r`u = x,\; u' = 1 \qquad v = (${u})^{2},\; v' = 2(${u}) \times 2x = 4x(${u})`], [r`Règle du produit.`, r`f'(x) = (${u})^{2} + x \times 4x(${u})`],
          [r`On factorise par $(${u})$.`, r`f'(x) = (${u})(x^{2} + ${c} + 4x^{2}) = (${u})(5x^{2} + ${c})`]] };
    } },

    // Dérivée seconde et variations
    { id: 'va1', notion: 'variations', enonce: r`La dérivée $f'$ est positive sur $]-\infty\,;-1[$, négative sur $]-1\,;4[$ et positive sur $]4\,;+\infty[$. Que peut-on en conclure ?`,
      choix: [r`$f$ admet un maximum local en $-1$ et un minimum local en $4$`, r`$f$ est négative sur $]-1\,;4[$`, r`$f$ admet un minimum local en $-1$ et un maximum local en $4$`], bonne: 0,
      pourquoi: [r`Test de la dérivée première (Proposition 3.10) : $f$ monte puis descend autour de $-1$ (maximum), descend puis remonte autour de 4 (minimum).`,
        r`Le signe de $f'$ donne le <b>sens de variation</b> de $f$, pas le signe de $f$. Sur $]-1\,;4[$, $f$ diminue, mais ses valeurs peuvent rester positives.`,
        r`C'est l'inverse : $f'$ passe de $+$ à $-$ en $-1$, donc $f$ monte puis descend : c'est un sommet, un maximum.`] },
    { id: 'va2', notion: 'variations', enonce: r`Pour $f(x) = |x - 2|$, on sait que $f'(2)$ n'existe pas (point anguleux). La valeur $x = 2$ est-elle un point critique de $f$ ?`,
      choix: [r`oui : un point critique est une valeur du domaine où $f'$ s'annule <b>ou n'existe pas</b>`, r`non : pour être un point critique, il faudrait $f'(2) = 0$`, r`non : $f$ n'est pas dérivable en 2, donc la notion de point critique ne s'y applique pas`], bonne: 0,
      pourquoi: [r`Définition 3.9 : $c$ est un point critique si $c \in D_f$ et si $f'(c) = 0$ <b>ou</b> $f'(c)$ n'existe pas. Ici $2 \in D_f$ et $f'(2)$ n'existe pas : c'est un point critique (et même un minimum, $f(2) = 0$).`,
        r`C'est la moitié de la définition. La Définition 3.9 compte aussi les valeurs du domaine où $f'$ n'existe pas, comme le point anguleux de $|x - 2|$ en 2.`,
        r`C'est justement le second cas de la Définition 3.9 : une valeur du domaine où $f'$ n'existe pas est un point critique. Il faut l'examiner, car un extremum peut s'y trouver.`] },
    { id: 'va3', notion: 'variations', enonce: r`On sait que $f'(x) = (x - 2)^{2}(x + 1)$. En $x = 2$, la fonction $f$ admet :`, choix: ['ni maximum ni minimum local', 'un minimum local', 'un maximum local'], bonne: 0,
      pourquoi: [r`Autour de 2, $(x - 2)^2 \ge 0$ et $x + 1 > 0$ : $f'$ est positive des deux côtés. Elle s'annule sans changer de signe, donc pas d'extremum (Proposition 3.10).`,
        r`Le carré $(x - 2)^2$ fait penser à un creux, mais c'est $f'$ qui s'écrit ainsi, pas $f$. $f'$ reste positive autour de 2 : $f$ monte avant et après.`,
        r`Pour un maximum, $f'$ devrait passer de $+$ à $-$. Ici $f'$ est positive juste avant et juste après 2.`] },
    { id: 'va4', notion: 'variations', enonce: r`La dérivée seconde de $f(x) = x^4 - 3x^3 + 2x - 5$ est :`, choix: [r`$f''(x) = 12x^2 - 18x$`, r`$f''(x) = 4x^3 - 9x^2 + 2$`, r`$f''(x) = 12x^2 - 18x + 2$`], bonne: 0,
      pourquoi: [r`$f'(x) = 4x^3 - 9x^2 + 2$, qu'on dérive encore.`, r`C'est $f'(x)$. Il faut dériver une seconde fois.`, r`Le 2 de $f'(x)$ est une constante : sa dérivée est 0.`],
      correction: [[r`Dérivée première.`, r`f'(x) = 4x^{3} - 9x^{2} + 2`], [r`On dérive encore.`, r`f''(x) = 12x^{2} - 18x`]] },
    { id: 'va5', notion: 'variations', enonce: r`On sait seulement que $f''(x) > 0$ sur $]-\infty\,;0[$. Que peut-on en déduire sur cet intervalle ?`,
      choix: [r`$f$ est convexe, mais on ne sait pas si elle y croît ou y décroît`, r`$f$ est croissante, puisque sa dérivée seconde $f''$ est positive`, r`$f$ est concave, en forme de chapeau, puisque $f''$ est positive`], bonne: 0,
      pourquoi: [r`Définition 3.10 : $f'' > 0$ signifie que $f$ est convexe. Cela ne donne pas le signe de $f'$ : $f(x) = x^2$ a $f''(x) = 2 > 0$, et pourtant elle décroît sur $]-\infty\,;0[$.`,
        r`$f'' > 0$ dit que $f'$ est croissante, pas $f$. Contre-exemple : $f(x) = x^2$ a $f''(x) = 2 > 0$, mais $f'(x) = 2x < 0$ sur $]-\infty\,;0[$ : $f$ y décroît.`,
        r`C'est l'inverse (Définition 3.10) : $f'' > 0$ donne une courbe convexe, en coupe. Concave, en chapeau, correspond à $f'' < 0$.`] },
    { id: 'va6', notion: 'variations', enonce: r`Soit $f(x) = x^{3} - 3x$ sur l'intervalle $[-3\,;3]$. On a $f'(1) = 0$ et $f''(1) = 6 > 0$. Où $f$ atteint-elle sa plus petite valeur sur $[-3\,;3]$ ?`, choix: [r`en $x = -3$`, r`en $x = 1$`, r`en $x = -1$`], bonne: 0,
      pourquoi: [r`$x = 1$ n'est qu'un minimum <b>local</b> : $f(1) = -2$. Il faut comparer avec les bornes : $f(-3) = -27 + 9 = -18$, plus petit.`,
        r`Le test de la dérivée seconde donne un minimum <b>local</b> en 1, avec $f(1) = -2$. Mais à la borne gauche, $f(-3) = -18$ est encore plus bas.`,
        r`En $-1$, $f''(-1) = -6 < 0$ : c'est un maximum local, $f(-1) = 2$. La plus petite valeur est à la borne $x = -3$.`],
      correction: [[r`Points critiques.`, r`f'(x) = 3x^{2} - 3 = 3(x - 1)(x + 1)`], [r`Valeurs aux points critiques.`, r`f(-1) = 2 \qquad f(1) = -2`], [r`Valeurs aux bornes de l'intervalle.`, r`f(-3) = -18 \qquad f(3) = 18`], [r`On compare : la plus petite est en $x = -3$.`, r`f(-3) = -18`]] },
    { id: 'va7', notion: 'variations', enonce: r`La fonction $f(x) = x^3 - 3x^2 - 9x + 5$ est décroissante sur :`, choix: [r`$[-1\,;3]$`, r`$]-\infty\,;-1]$`, r`$[3\,;+\infty[$`], bonne: 0,
      pourquoi: [r`$f'(x) = 3(x - 3)(x + 1)$ est négative entre ses racines $-1$ et $3$.`, r`Avant $-1$, $f'(x) > 0$ : la fonction monte.`, r`Après 3, $f'(x) > 0$ : la fonction remonte.`],
      correction: [[r`On dérive et on factorise.`, r`f'(x) = 3x^{2} - 6x - 9 = 3(x - 3)(x + 1)`], [r`Un trinôme à coefficient dominant positif est négatif entre ses racines.`, r`f'(x) < 0 \iff -1 < x < 3`], [r`Donc $f$ décroît sur cet intervalle.`, r`f \text{ décroissante sur } [-1\,;3]`]] },
    { id: 'va8', notion: 'variations', enonce: r`Le point d'inflexion de $g(x) = x^3 - 6x^2 + 9x + 1$ se trouve en :`, choix: [r`$x = 2$`, r`$x = 1$`, r`$x = 3$`], bonne: 0,
      pourquoi: [r`$g''(x) = 6x - 12$ s'annule et change de signe en $x = 2$.`, r`$x = 1$ annule $g'$ : c'est un point critique (maximum local), pas le point d'inflexion.`, r`$x = 3$ annule $g'$ : c'est un point critique (minimum local), pas le point d'inflexion.`],
      correction: [[r`Dérivée première.`, r`g'(x) = 3x^{2} - 12x + 9 = 3(x - 1)(x - 3)`], [r`Dérivée seconde.`, r`g''(x) = 6x - 12`], [r`Elle s'annule en changeant de signe.`, r`6x - 12 = 0 \iff x = 2`], [r`Pour mémoire : maximum local $g(1) = 5$, minimum local $g(3) = 1$, et $g(2) = 3$.`, '']] },
    { id: 'va9', notion: 'variations', enonce: r`Pour $f(x) = x^{4}$, on a $f'(0) = 0$ et $f''(0) = 0$. En $x = 0$, $f$ admet :`, choix: ['un minimum local', "aucun extremum : c'est un point d'inflexion", 'on ne peut pas le savoir'], bonne: 0,
      pourquoi: [r`Le test de la dérivée seconde ne conclut pas, mais celui de la dérivée première, si : $f'(x) = 4x^3$ passe de $-$ à $+$ en 0. C'est un minimum local.`,
        r`$f''(0) = 0$ ne suffit pas pour un point d'inflexion : il faut que $f''$ <b>change de signe</b>. Or $f''(x) = 12x^2 \ge 0$ des deux côtés.`,
        r`Quand le test de la dérivée seconde échoue (Proposition 3.11), on revient au signe de $f'$ (Proposition 3.10) : $4x^3$ passe de $-$ à $+$, donc minimum.`] },
    { id: 'va10', notion: 'variations', enonce: r`Soit $f(x) = x^{3} - 3x^{2} + 3x$. On a $f'(1) = 0$. En $x = 1$, $f$ admet :`, choix: ['ni maximum ni minimum local', 'un minimum local', 'un maximum local'], bonne: 0,
      pourquoi: [r`$f'(x) = 3x^2 - 6x + 3 = 3(x - 1)^2 \ge 0$ : $f'$ s'annule en 1 sans changer de signe. $f$ est croissante avant et après.`,
        r`Pour un minimum, $f'$ devrait passer de $-$ à $+$. Or $3(x - 1)^2$ n'est jamais négative.`,
        r`Pour un maximum, $f'$ devrait passer de $+$ à $-$. Or $3(x - 1)^2$ reste positive après 1.`],
      correction: [[r`On dérive et on factorise.`, r`f'(x) = 3x^{2} - 6x + 3 = 3(x - 1)^{2}`], [r`Un carré est positif ou nul.`, r`f'(x) \ge 0 \text{ pour tout } x`], [r`Pas de changement de signe en 1.`, r`\text{ni maximum ni minimum en } x = 1`]] },
    { id: 'vag1', notion: 'variations', gen: () => {
      const k = entier(1, 4), c = entier(-5, 5), min = tirer([true, false]), bon = min ? k : -k;
      return { enonce: r`Soit $f(x) = ${poly([1, 0, -3 * k * k, c])}$. $f$ admet un ${min ? 'minimum' : 'maximum'} local en :`, choix: [`$x = ${bon}$`, `$x = ${-bon}$`, `$x = 0$`], bonne: 0,
        pourquoi: [r`$f'(${bon}) = 0$ et $f''(${bon}) = ${6 * bon}$ est ${min ? 'positive' : 'négative'}.`,
          r`En $x = ${-bon}$, $f''(${-bon}) = ${-6 * bon}$ est ${min ? 'négative' : 'positive'} : c'est un ${min ? 'maximum' : 'minimum'} local.`,
          r`$x = 0$ annule $f''(x) = 6x$ : c'est le point d'inflexion. Les extrema sont là où $f'$ s'annule.`],
        correction: [[r`On dérive et on factorise.`, r`f'(x) = 3x^{2} - ${3 * k * k} = 3(x - ${k})(x + ${k})`], [r`Points critiques.`, r`x = -${k} \quad\text{et}\quad x = ${k}`], [r`Dérivée seconde.`, r`f''(x) = 6x`],
          [r`Test de la dérivée seconde.`, r`f''(-${k}) = -${6 * k} < 0 \Rightarrow \text{maximum} \qquad f''(${k}) = ${6 * k} > 0 \Rightarrow \text{minimum}`]] };
    } },
    { id: 'vag2', notion: 'variations', gen: () => {
      const a = tirer([1, 2, -1, -2]), x0 = tirer([-3, -2, -1, 1, 2, 3]), b = -3 * a * x0, c = entier(-6, 6), d = entier(-5, 9);
      const droite = s => `[${s}\\,;+\\infty[`, gauche = s => `]-\\infty\\,;${s}]`, vrai = a > 0 ? droite(x0) : gauche(x0), faux = a > 0 ? gauche(x0) : droite(x0), signe = a > 0 ? droite(-x0) : gauche(-x0);
      const f2 = poly([6 * a, 2 * b]), sens = a > 0 ? '\\ge' : '\\le';
      return { enonce: r`La fonction $f(x) = ${poly([a, b, c, d])}$ est convexe sur :`, choix: [`$${vrai}$`, `$${faux}$`, `$${signe}$`], bonne: 0,
        pourquoi: [r`$f''(x) = ${f2}$ est positive ou nulle pour $x ${sens} ${x0}$ : $f$ y est convexe.`,
          a > 0 ? r`Sur cet intervalle, $f''(x) = ${f2}$ est négative : $f$ y est concave.` : r`En résolvant $${f2} \ge 0$, il faut changer le sens de l'inégalité quand on divise par $${6 * a}$, négatif. Sur cet intervalle $f''$ est négative : $f$ y est concave.`,
          r`Erreur de signe en résolvant : $${f2} = 0$ donne $x = ${x0}$, pas $${-x0}$.`],
        correction: [[r`Dérivée première.`, r`f'(x) = ${poly([3 * a, 2 * b, c])}`], [r`Dérivée seconde.`, r`f''(x) = ${f2}`], [r`Convexe là où $f'' \ge 0$.`, r`${f2} \ge 0 \iff x ${sens} ${x0}`]] };
    } },
    { id: 'vag3', notion: 'variations', gen: () => {
      let r1, r2, c, F, v;
      do { r1 = entier(-4, 2); r2 = r1 + tirer([2, 4]); c = entier(-5, 5); F = x => x ** 3 - 1.5 * (r1 + r2) * x * x + 3 * r1 * r2 * x + c; v = [F(r1), F(r2), r1]; } while (!r1 || !r2 || new Set(v).size < 3);
      const xr = r => poly([1, -r]);
      return { enonce: r`Soit $f(x) = ${poly([1, -1.5 * (r1 + r2), 3 * r1 * r2, c])}$. La valeur du maximum local de $f$ est :`, choix: v.map(n => `$${n}$`), bonne: 0,
        pourquoi: [r`$f'(x) = 3(${xr(r1)})(${xr(r2)})$ passe de $+$ à $-$ en $${r1}$ : maximum local, de valeur $f(${r1}) = ${v[0]}$.`,
          r`$${v[1]}$ est $f(${r2})$, le minimum local : en $${r2}$, $f'$ passe de $-$ à $+$.`,
          r`$${r1}$ est l'<b>abscisse</b> du maximum. On demande sa valeur : $f(${r1}) = ${v[0]}$.`],
        correction: [[r`On dérive et on factorise.`, r`f'(x) = ${poly([3, -3 * (r1 + r2), 3 * r1 * r2])} = 3(${xr(r1)})(${xr(r2)})`], [r`$f'$ est positive avant $${r1}$, négative entre $${r1}$ et $${r2}$, positive après.`, r`\text{maximum local en } x = ${r1}`],
          [r`On calcule sa valeur.`, r`f(${r1}) = ${v[0]}`]] };
    } },

    // Coût marginal et coût moyen
    { id: 'ma1', notion: 'marginal', source: 'prof', num: 304, enonce: r`Le coût marginal correspond :`, choix: ["au coût d'une unité supplémentaire", 'au coût total', 'au coût moyen'], bonne: 0,
      pourquoi: [r`$C'(x)$ est le coût approximatif d'une unité de plus.`, r`Le coût total est $C(x)$. Le coût marginal est sa dérivée.`, r`Le coût moyen est $\dfrac{C(x)}{x}$. Le coût marginal ne concerne que la prochaine unité.`] },
    { id: 'ma2', notion: 'marginal', enonce: r`Pour 100 unités vendues, la recette vaut $R(100) = 4\,000$ € et la recette marginale $R'(100) = 30$ €. La meilleure estimation de la recette pour 102 unités est :`, choix: ['4 060 €', '4 030 €', '3 060 €'], bonne: 0,
      pourquoi: [r`Chaque unité au-delà de la 100e rapporte environ 30 € : $R(102) \approx 4\,000 + 2 \times 30 = 4\,060$ €.`,
        r`$4\,030$ € correspond à <b>une</b> unité de plus. Pour 102 unités, on en ajoute deux : $4\,000 + 2 \times 30$.`,
        r`Tu as supposé que chaque unité rapporte 30 €. La recette marginale ne concerne que les unités <b>supplémentaires</b> : les 100 premières rapportent déjà $R(100) = 4\,000$ €.`] },
    { id: 'ma3', notion: 'marginal', enonce: r`Pour $C(x) = 0{,}02x^2 + 15x + 500$, en euros, le coût <b>exact</b> de fabrication du 101e objet, $C(101) - C(100)$, vaut :`, choix: ['19,02 €', '19 €', '2 219,02 €'], bonne: 0,
      pourquoi: [r`$C(101) = 2\,219{,}02$ et $C(100) = 2\,200$ : la différence vaut $19{,}02$ €.`,
        r`19 € est le coût marginal $C'(100)$ : une <b>approximation</b> du coût du 101e objet, très proche de la valeur exacte $19{,}02$ €, mais pas égale.`,
        r`C'est $C(101)$, le coût total des 101 objets. Le coût du 101e seul est $C(101) - C(100)$.`],
      correction: [[r`Coût total pour 101 objets.`, r`C(101) = 0{,}02 \times 10\,201 + 15 \times 101 + 500 = 204{,}02 + 1\,515 + 500 = 2\,219{,}02`], [r`Coût total pour 100 objets.`, r`C(100) = 200 + 1\,500 + 500 = 2\,200`], [r`On soustrait.`, r`C(101) - C(100) = 19{,}02 \text{ €}`]] },
    { id: 'ma4', notion: 'marginal', enonce: r`Une entreprise produit 100 objets ; son coût marginal vaut $C'(100) = 19$ € et son coût moyen 22 €. Un client propose d'acheter un objet de plus à 20 €. Du point de vue du bénéfice :`,
      choix: [`elle a intérêt à accepter : l'objet supplémentaire lui coûte environ 19 €, moins que 20 €`, `elle doit refuser : chaque objet lui coûte en moyenne 22 €, plus que 20 €`, `elle doit refuser : 20 € ne couvre pas le coût total de 2 200 €`], bonne: 0,
      pourquoi: [r`Pour une unité de plus, ce qui compte est ce qu'elle coûte en plus : le coût marginal, environ 19 €. Le bénéfice augmente d'environ $20 - 19 = 1$ €.`,
        r`Le coût moyen répartit aussi les coûts fixes, déjà payés quoi qu'il arrive. L'objet supplémentaire ne coûte qu'environ $C'(100) = 19$ € de plus.`,
        r`Le coût des 100 premiers objets est déjà engagé. La question porte sur <b>un</b> objet de plus : il coûte environ 19 € et rapporte 20 €.`] },
    { id: 'ma5', notion: 'marginal', enonce: r`Pour $C(x) = 0{,}02x^2 + 15x + 500$, en euros, le coût moyen est $CM(x) = \dfrac{C(x)}{x} = 0{,}02x + 15 + \dfrac{500}{x}$. Pour quelle production est-il minimal ?`, choix: ['environ 158 objets', '25 000 objets', 'environ 112 objets'], bonne: 0,
      pourquoi: [r`$CM'(x) = 0{,}02 - \dfrac{500}{x^2}$ s'annule pour $x^2 = 25\,000$, soit $x \approx 158{,}1$ ; $CM'$ passe de $-$ à $+$ : minimum.`,
        r`Tu as trouvé $x^2 = 25\,000$ et oublié la racine carrée : $x = \sqrt{25\,000} \approx 158$.`,
        r`Tu as dérivé $0{,}02x$ en $0{,}04x$, comme pour $0{,}02x^2$. Ici le terme est $0{,}02x$, de dérivée $0{,}02$.`],
      correction: [[r`On dérive, avec $\tfrac{500}{x} = 500x^{-1}$.`, r`CM'(x) = 0{,}02 - \dfrac{500}{x^{2}}`], [r`On résout $CM'(x) = 0$ avec $x > 0$.`, r`x^{2} = \dfrac{500}{0{,}02} = 25\,000 \iff x = \sqrt{25\,000} \approx 158{,}1`], [r`Avant, $CM' < 0$ ; après, $CM' > 0$ : c'est un minimum.`, r`CM(158{,}1) \approx 21{,}32 \text{ €}`]] },
    { id: 'ma6', notion: 'marginal', enonce: r`Pour 100 objets, le coût marginal est de 19 € et le coût moyen de 22 €. Produire un objet de plus :`, choix: ['fait baisser le coût moyen', 'fait monter le coût moyen', 'ne change pas le coût moyen'], bonne: 0,
      pourquoi: [r`L'objet suivant coûte moins que la moyenne : il la tire vers le bas.`, r`Le coût moyen monterait si l'objet suivant coûtait <b>plus</b> que la moyenne. Ici $19 < 22$.`, r`Le coût moyen resterait stable seulement si coût marginal et coût moyen étaient égaux.`] },
    { id: 'ma7', notion: 'marginal', enonce: r`ClairIA : $R(x) = \dfrac{125x}{x + 20}$ et $C(x) = x + 15$. Le bénéfice $B(x) = R(x) - C(x)$ s'écrit :`,
      choix: [r`$\dfrac{-x^2 + 90x - 300}{x + 20}$`, r`$\dfrac{-x^2 + 90x + 300}{x + 20}$`, r`$\dfrac{124x - 15}{x + 20}$`], bonne: 0,
      pourquoi: [r`$125x - (x + 15)(x + 20) = 125x - x^2 - 35x - 300$.`, r`Erreur de signe : le moins devant $(x + 15)(x + 20)$ s'applique aussi au $+300$.`, r`Tu as soustrait $x + 15$ directement au numérateur. Il faut d'abord le mettre sur le dénominateur $x + 20$ : $(x + 15)(x + 20)$.`],
      correction: [[r`On met $C(x)$ sur le dénominateur $x + 20$.`, r`B(x) = \dfrac{125x - (x + 15)(x + 20)}{x + 20}`], [r`On développe le produit.`, r`(x + 15)(x + 20) = x^{2} + 35x + 300`], [r`On soustrait.`, r`B(x) = \dfrac{-x^{2} + 90x - 300}{x + 20}`]] },
    { id: 'ma8', notion: 'marginal', enonce: r`ClairIA : $x$ est en centaines de clients et $B'(x) = \dfrac{-x^2 - 40x + 2\,100}{(x + 20)^2}$ sur $[0\,;100]$. Le bénéfice est maximal pour :`, choix: ['3 000 clients', '30 clients', '7 000 clients'], bonne: 0,
      pourquoi: [r`$B'$ s'annule en $x = 30$ en passant de $+$ à $-$, et $x$ compte des centaines.`, r`$x = 30$ est juste, mais $x$ est en <b>centaines</b> de clients : $30 \times 100 = 3\,000$.`, r`L'autre racine du numérateur est $-70$, hors de $[0\,;100]$. On ne garde que $x = 30$.`],
      correction: [[r`Le signe de $B'$ est celui du numérateur. On cherche ses racines.`, r`-x^{2} - 40x + 2\,100 = 0 \iff x = 30 \text{ ou } x = -70`], [r`Sur $[0\,;100]$ : $B' > 0$ avant 30, $B' < 0$ après.`, r`\text{maximum en } x = 30`], [r`On convertit.`, r`30 \times 100 = 3\,000 \text{ clients}`]] },
    { id: 'ma9', notion: 'marginal', enonce: r`La dérivée de $B(x) = \dfrac{-x^{2} + 90x - 300}{x + 20}$ est :`,
      choix: [r`$B'(x) = \dfrac{-x^{2} - 40x + 2\,100}{(x + 20)^{2}}$`, r`$B'(x) = -2x + 90$`, r`$B'(x) = \dfrac{-3x^{2} + 140x + 1\,500}{(x + 20)^{2}}$`], bonne: 0,
      pourquoi: [r`$(-2x + 90)(x + 20) - (-x^2 + 90x - 300) = -x^2 - 40x + 2\,100$.`, r`Tu as dérivé le haut et le bas séparément. Il faut la règle du quotient.`, r`Tu as mis un plus au numérateur. La règle du quotient est $u'v - uv'$.`],
      correction: [[r`Le haut, le bas et leurs dérivées.`, r`u = -x^{2} + 90x - 300,\; u' = -2x + 90 \qquad v = x + 20,\; v' = 1`], [r`Règle du quotient.`, r`B'(x) = \dfrac{(-2x + 90)(x + 20) - (-x^{2} + 90x - 300)}{(x + 20)^{2}}`],
        [r`On développe : $-2x^2 + 50x + 1\,800 + x^2 - 90x + 300$.`, r`B'(x) = \dfrac{-x^{2} - 40x + 2\,100}{(x + 20)^{2}}`]] },
    { id: 'ma10', notion: 'marginal', enonce: r`ClairIA, en milliers d'euros : $R(x) = \dfrac{125x}{x + 20}$ et $B(x) = \dfrac{-x^2 + 90x - 300}{x + 20}$. En passant de 3 000 à 6 000 clients ($x = 30$ à $x = 60$) :`,
      choix: ['la recette passe de 75 à 93,75 et le bénéfice baisse de 30 à 18,75', 'la recette double et le bénéfice double', 'la recette double et le bénéfice reste à 30'], bonne: 0,
      pourquoi: [r`$R(60) = \dfrac{7\,500}{80} = 93{,}75$ et $B(60) = \dfrac{1\,500}{80} = 18{,}75$.`, r`Doubler les clients ne double pas la recette, car chaque client rapporte moins : $R(30) = 75$ et $R(60) = 93{,}75$.`, r`La recette ne double pas ($75 \to 93{,}75$), et au-delà de $x = 30$ le bénéfice diminue.`],
      correction: [[r`Recette.`, r`R(30) = \dfrac{3\,750}{50} = 75 \qquad R(60) = \dfrac{7\,500}{80} = 93{,}75`], [r`Bénéfice.`, r`B(30) = \dfrac{1\,500}{50} = 30 \qquad B(60) = \dfrac{-3\,600 + 5\,400 - 300}{80} = 18{,}75`]] },
    { id: 'mag1', notion: 'marginal', gen: () => {
      let a, b, c, q, Cm, CM;
      do { a = tirer([.01, .02, .05, .1]); b = tirer([5, 10, 15, 20]); c = tirer([200, 500, 800, 1000, 2000]); q = tirer([50, 100, 200]); Cm = 2 * a * q + b; CM = (a * q * q + b * q + c) / q; } while (Math.abs(Cm - CM) < .5);
      const baisse = Cm < CM, ph = (m, M, sens) => `$C'(${q}) = ${fr(m, 2)}$ € et $CM(${q}) = ${fr(M, 2)}$ € : produire une unité de plus fait ${sens} le coût moyen`;
      return { enonce: r`Le coût total de production de $x$ objets est $C(x) = ${poly([a, b, c])}$, en euros. L'entreprise produit ${q} objets. Quelle affirmation est juste ?`,
        choix: [ph(Cm, CM, baisse ? 'baisser' : 'monter'), ph(CM, Cm, baisse ? 'monter' : 'baisser'), ph(Cm, CM, baisse ? 'monter' : 'baisser')], bonne: 0,
        pourquoi: [r`$C'(${q}) = ${fr(Cm, 2)}$ et $CM(${q}) = ${fr(CM, 2)}$ : l'objet suivant coûte ${baisse ? 'moins' : 'plus'} que la moyenne, il la tire vers le ${baisse ? 'bas' : 'haut'}.`,
          r`Tu as échangé coût marginal et coût moyen. Le coût marginal est la dérivée $C'(${q})$ ; le coût moyen est $\dfrac{C(${q})}{${q}}$.`,
          `Les valeurs sont justes, mais la conclusion est inversée : un objet qui coûte ${baisse ? 'moins' : 'plus'} que la moyenne la fait ${baisse ? 'baisser' : 'monter'}.`],
        correction: [[`Coût marginal.`, r`C'(x) = ${poly([2 * a, b])} \quad\text{donc}\quad C'(${q}) = ${fr(Cm, 2)}`], [`Coût moyen.`, r`CM(${q}) = \dfrac{C(${q})}{${q}} = \dfrac{${fr(a * q * q + b * q + c, 2)}}{${q}} = ${fr(CM, 2)}`], [`On compare.`, r`C'(${q}) ${baisse ? '<' : '>'} CM(${q})`]] };
    } },
    { id: 'mag2', notion: 'marginal', gen: () => {
      const a = tirer([.01, .02, .05, .1]), x0 = tirer([50, 100, 200]), c = Math.round(a * x0 * x0), b = tirer([5, 10, 15, 20]), carre = Math.round(c / a);
      return { enonce: r`Le coût total de production de $x$ objets est $C(x) = ${poly([a, b, c])}$, en euros. Pour quelle production le coût moyen $CM(x) = \dfrac{C(x)}{x}$ est-il minimal ?`,
        choix: [`${nb(x0)} objets`, `${nb(carre)} objets`, `environ ${nb(Math.sqrt(c / (2 * a)), 0)} objets`], bonne: 0,
        pourquoi: [r`$CM(x) = ${fr(a)}x + ${b} + \dfrac{${fr(c)}}{x}$, donc $CM'(x) = ${fr(a)} - \dfrac{${fr(c)}}{x^{2}}$, nul pour $x^2 = ${fr(carre)}$, soit $x = ${x0}$.`,
          r`Tu as trouvé $x^2 = ${fr(carre)}$ et oublié la racine carrée : $x = \sqrt{${fr(carre)}} = ${x0}$.`,
          r`Tu as dérivé $${fr(a)}x$ en $${fr(2 * a)}x$. Dans $CM(x)$, ce terme est de degré 1 : sa dérivée est $${fr(a)}$.`],
        correction: [[`On écrit le coût moyen.`, r`CM(x) = ${fr(a)}x + ${b} + \dfrac{${fr(c)}}{x}`], [`On dérive.`, r`CM'(x) = ${fr(a)} - \dfrac{${fr(c)}}{x^{2}}`], [`On résout avec $x > 0$ ; $CM'$ passe de $-$ à $+$ : minimum.`, r`x^{2} = \dfrac{${fr(c)}}{${fr(a)}} = ${fr(carre)} \iff x = ${x0}`]] };
    } },
    { id: 'mag3', notion: 'marginal', gen: () => {
      let A, B, q;
      do { A = tirer([40, 50, 60, 80, 100]); B = tirer([.1, .2, .25, .5]); q = Math.round(A / B * 1000) / 1000; } while (!Number.isInteger(q));
      return { enonce: r`La recette marginale d'une entreprise est $R'(x) = ${A} - ${fr(B)}x$, en euros. Pour quelle quantité vendue la recette totale $R$ est-elle maximale ?`,
        choix: [`${nb(q)} unités`, `${nb(2 * q)} unités`, `0 unité : la recette marginale baisse dès la première unité`], bonne: 0,
        pourquoi: [r`$R'(x) > 0$ tant que $x < ${fr(q)}$, et $R'(x) < 0$ au-delà : $R$ monte puis descend. Son maximum est en $x = ${fr(q)}$.`,
          r`${nb(2 * q)} est la quantité où la recette totale retombe à zéro (si $R(0) = 0$). Elle est maximale bien avant, là où $R'$ s'annule.`,
          r`Une recette marginale qui baisse mais reste positive fait encore <b>monter</b> la recette : chaque unité rapporte un peu moins, mais elle rapporte. $R$ ne baisse qu'une fois $R' < 0$.`],
        correction: [[`On cherche où la recette marginale s'annule.`, r`${A} - ${fr(B)}x = 0 \iff x = ${fr(q)}`], [`Avant, $R' > 0$ ; après, $R' < 0$.`, r`\text{maximum de } R \text{ en } x = ${fr(q)}`]] };
    } },
    { id: 'mag4', notion: 'marginal', gen: () => {
      let m, M;
      do { m = entier(10, 30); M = entier(10, 30); } while (m === M);
      const baisse = m < M;
      return { enonce: `Pour la production actuelle, le coût marginal est de ${m} € et le coût moyen de ${M} €. Produire un objet de plus :`, choix: ['fait baisser le coût moyen', 'fait monter le coût moyen', 'ne change pas le coût moyen'], bonne: baisse ? 0 : 1,
        pourquoi: [baisse ? `L'objet suivant coûte ${m} €, moins que la moyenne de ${M} € : il la tire vers le bas.` : `Le coût moyen baisserait si l'objet suivant coûtait moins que la moyenne. Ici ${m} € dépasse ${M} €.`,
          baisse ? `Le coût moyen monterait si l'objet suivant coûtait plus que la moyenne. Ici ${m} € est inférieur à ${M} €.` : `L'objet suivant coûte ${m} €, plus que la moyenne de ${M} € : il la tire vers le haut.`,
          `Le coût moyen ne reste stable que si coût marginal et coût moyen sont égaux. Ici ${m} € et ${M} € diffèrent.`] };
    } },

    // Compléments ajoutés après relecture
    { id: 'cx1', notion: 'variations', enonce: r`Pour $f(x) = x^{5} - 2x^{3} + x$, la dérivée troisième en 1, $f'''(1)$, vaut :`, choix: ['$48$', '$8$', '$0$'], bonne: 0,
      pourquoi: [r`$f'(x) = 5x^4 - 6x^2 + 1$, $f''(x) = 20x^3 - 12x$, $f'''(x) = 60x^2 - 12$, donc $f'''(1) = 48$.`,
        r`$8$ est $f''(1) = 20 - 12$ : tu t'es arrêté à la dérivée seconde. Il faut dériver une fois de plus.`,
        r`$0$ est $f'(1) = 5 - 6 + 1$ : c'est la dérivée première. On en demande trois successives.`],
      correction: [[r`Première dérivée.`, r`f'(x) = 5x^{4} - 6x^{2} + 1`], [r`Deuxième.`, r`f''(x) = 20x^{3} - 12x`], [r`Troisième.`, r`f'''(x) = 60x^{2} - 12`], [r`En $x = 1$.`, r`f'''(1) = 60 - 12 = 48`]] },
    { id: 'cx2', notion: 'variations', enonce: r`Pour $f(x) = x^{3}$, que vaut $f^{(3)}(2)$ ?`, choix: ['$6$', '$27$', '$512$'], bonne: 0,
      pourquoi: [r`$f^{(3)}$ est la dérivée troisième (Définition 3.8) : $3x^2$, puis $6x$, puis $6$. Elle vaut 6 partout, donc en 2 aussi.`,
        r`$27 = f'(3)$ : tu as lu le 3 comme le point où l'on calcule la dérivée. En exposant et entre parenthèses, il compte les dérivations.`,
        r`$512 = \big(f(2)\big)^{3} = 8^3$ : tu as lu un cube. Les parenthèses autour de l'exposant indiquent un nombre de dérivations.`] },
    { id: 'cx3', notion: 'variations', enonce: r`La fonction $f(x) = x^{3} - 6x^{2} + 1$ est convexe sur :`, choix: [r`$[2\,;+\infty[$`, r`$]-\infty\,;2]$`, r`$[-2\,;+\infty[$`], bonne: 0,
      pourquoi: [r`$f''(x) = 6x - 12 \ge 0$ dès que $x \ge 2$.`,
        r`Sur cet intervalle $f''(x) = 6x - 12$ est négative : $f$ y est concave.`,
        r`Erreur de signe : $6x - 12 \ge 0$ donne $x \ge 2$, pas $x \ge -2$. Entre $-2$ et $2$, $f''$ est négative.`],
      correction: [[r`Dérivée première.`, r`f'(x) = 3x^{2} - 12x`], [r`Dérivée seconde.`, r`f''(x) = 6x - 12`], [r`Convexe là où $f'' \ge 0$.`, r`6x - 12 \ge 0 \iff x \ge 2`]] },
    { id: 'cxg1', notion: 'tangente', gen: () => {
      const a = entier(1, 3), b = entier(1, 5), c = entier(-3, 5), fa = a * a + b * a + c, m = 2 * a + b;
      const droite = (p, k) => `y = ${p}x${k ? (k < 0 ? ` - ${-k}` : ` + ${k}`) : ''}`;
      const f = `x^{2} + ${b === 1 ? '' : b}x${c ? (c < 0 ? ` - ${-c}` : ` + ${c}`) : ''}`;
      return { enonce: r`Soit $f(x) = ${f}$. L'équation de la tangente à la courbe de $f$ au point d'abscisse $${a}$ est :`,
        choix: [`$${droite(m, fa - m * a)}$`, `$${droite(m, fa)}$`, `$${droite(2 * a, fa - 2 * a * a)}$`], bonne: 0,
        pourquoi: [r`$f(${a}) = ${fa}$ et $f'(${a}) = ${m}$, donc $y = ${fa} + ${m}(x - ${a})$.`,
          r`Tu as écrit $y = f'(${a})\,x + f(${a})$. La formule est $y = f(a) + f'(a)(x - a)$ : il faut développer $${m}(x - ${a})$, ce qui retire $${m * a}$.`,
          r`Ta pente est fausse : $f'(x) = 2x + ${b}$, donc $f'(${a}) = ${m}$ et non ${2 * a}. Tu as oublié de dériver le terme $${b === 1 ? '' : b}x$.`],
        correction: [[r`On calcule le point.`, r`f(${a}) = ${a}^{2} + ${b} \times ${a}${c ? (c < 0 ? ` - ${-c}` : ` + ${c}`) : ''} = ${fa}`], [r`On dérive, puis on calcule la pente.`, r`f'(x) = 2x + ${b} \quad\text{donc}\quad f'(${a}) = ${m}`],
          [r`On applique $y = f(a) + f'(a)(x - a)$.`, r`y = ${fa} + ${m}(x - ${a})`], [r`On développe.`, droite(m, fa - m * a)]] };
    } },
    { id: 'cx4', notion: 'marginal', enonce: r`Le bénéfice d'une entreprise, en milliers d'euros, est $B(x) = \dfrac{-x^{2} + 90x - 300}{x + 20}$ pour $x \in [0\,;100]$ centaines de clients. L'entreprise ne fait pas de perte lorsque $x$ est compris, à peu près, entre :`, choix: ['3,47 et 86,53', '0 et 30', '30 et 100'], bonne: 0,
      pourquoi: [r`Le dénominateur est positif, donc $B(x)$ a le signe de $-x^2 + 90x - 300$, positif entre ses racines $x \approx 3{,}47$ et $x \approx 86{,}53$.`,
        r`30 est la valeur de $x$ qui rend le bénéfice <b>maximal</b>, pas une borne de la zone sans perte. Et en $x = 0$ le bénéfice vaut $-15$ : c'est une perte.`,
        r`30 est l'endroit du bénéfice maximal. Après $x \approx 86{,}53$ le bénéfice redevient négatif : $B(100) \approx -10{,}8$.`],
      correction: [[r`Sur $[0\,;100]$, $x + 20 > 0$ : le signe de $B$ est celui du numérateur.`, r`-x^{2} + 90x - 300 \ge 0`], [r`Discriminant.`, r`\Delta = 90^{2} - 4 \times (-1) \times (-300) = 6\,900`],
        [r`Racines.`, r`x = \dfrac{-90 \pm \sqrt{6\,900}}{-2} \approx 3{,}47 \text{ ou } 86{,}53`], [r`Le coefficient de $x^2$ est négatif : le numérateur est positif entre les racines.`, r`B(x) \ge 0 \iff 3{,}47 \le x \le 86{,}53`]] },
    { id: 'cxg2', notion: 'marginal', gen: () => {
      let a, b, M, q; const cf = k => (k === 1 ? '' : fr(k));
      do { a = tirer([40, 50, 60, 80]); b = tirer([.1, .2, .5]); M = tirer([10, 20, 30]); q = Math.round((a - M) / (2 * b) * 1000) / 1000; } while (M >= a || !Number.isInteger(q) || new Set([q, (a - M) / b, (a + M) / (2 * b)].map(v => Math.round(v))).size < 3);
      return { enonce: r`La recette d'une entreprise est $R(x) = ${a}x - ${fr(b)}x^{2}$, en euros, pour $x$ objets vendus. Pour quelle quantité la recette marginale vaut-elle ${M} € ?`,
        choix: [`${nb(q)} objets`, `${nb((a - M) / b)} objets`, `${nb((a + M) / (2 * b))} objets`], bonne: 0,
        pourquoi: [r`$R'(x) = ${a} - ${cf(2 * b)}x = ${M}$ donne $${cf(2 * b)}x = ${a - M}$, soit $x = ${fr(q)}$.`,
          r`Tu as dérivé $${fr(b)}x^2$ en $${fr(b)}x$ : l'exposant descend devant, $(${fr(b)}x^2)' = ${cf(2 * b)}x$.`,
          r`Erreur de signe en isolant $x$ : de $${a} - ${cf(2 * b)}x = ${M}$ on tire $${cf(2 * b)}x = ${a} - ${M}$, une différence.`],
        correction: [[`On dérive la recette.`, r`R'(x) = ${a} - ${cf(2 * b)}x`], [`On résout.`, r`${a} - ${cf(2 * b)}x = ${M} \iff ${cf(2 * b)}x = ${a - M} \iff x = ${fr(q)}`]] };
    } },
    { id: 'cx5', notion: 'variations', visuel: courbeLue, enonce: r`Voici la courbe d'une fonction $f$ définie sur $[-4\,;4]$. Sa dérivée $f'$ est négative sur :`, choix: [r`$]-2\,;2[$`, r`$]-4\,;-2[$ et $]2\,;4[$`, r`$]0\,;4[$`], bonne: 0,
      pourquoi: [r`$f'$ est négative là où la courbe <b>descend</b> : entre le sommet ($x = -2$) et le creux ($x = 2$).`,
        r`Sur ces deux intervalles la courbe <b>monte</b> : $f'$ y est positive.`,
        r`Tu as regardé où la courbe est basse, pas où elle descend. Le signe de $f'$ dépend du sens de variation : entre 2 et 4 la courbe remonte, $f'$ y est positive.`] },
    { id: 'cx6', notion: 'tangente', visuel: courbeLue, enonce: r`Voici la courbe d'une fonction $f$ définie sur $[-4\,;4]$. La tangente à la courbe est horizontale en :`, choix: [r`$x = -2$ et $x = 2$`, r`$x = 0$`, r`$x = -4$ et $x = 4$`], bonne: 0,
      pourquoi: [r`Au sommet ($x = -2$) et au creux ($x = 2$), la courbe est à plat : $f'(-2) = f'(2) = 0$.`,
        r`En $x = 0$ la courbe descend franchement : la tangente y est inclinée, de pente négative.`,
        r`Aux extrémités la courbe monte : la tangente y est inclinée. Elle est horizontale là où la courbe change de sens.`] },
    { id: 'cx7', notion: 'fonction', visuel: courbeLue, enonce: r`Voici la courbe d'une fonction $f$ définie sur $[-4\,;4]$. Le nombre dérivé $f'(0)$ est :`, choix: ['négatif', 'nul', 'positif'], bonne: 0,
      pourquoi: [r`En $x = 0$ la courbe descend : la tangente a une pente négative.`,
        r`$f'(0)$ serait nul si la tangente était horizontale en 0. Elle l'est en $x = -2$ et en $x = 2$, pas en 0. Ne confonds pas avec $f(0)$, qui vaut 1.`,
        r`$f(0) = 1$ est positif, mais la question porte sur $f'(0)$, la <b>pente</b> : la courbe descend en 0, donc elle est négative.`] },

    // Questions de cours (ajout du 2 décembre) : définitions, énoncés et conditions de validité, sans calcul
    // Taux d'accroissement et nombre dérivé
    { id: 'qc1', notion: 'taux', enonce: r`Le taux d'accroissement moyen de $f$ entre $a$ et $b$ (avec $a \neq b$) est :`, choix: [r`$\dfrac{f(b) - f(a)}{b - a}$`, r`$\dfrac{b - a}{f(b) - f(a)}$`, r`$f(b) - f(a)$`], bonne: 0,
      pourquoi: [r`Définition 3.1 : la variation de $f$ divisée par la variation de $x$. C'est la pente de la sécante.`,
        r`Fraction à l'envers : la variation de $f$ va en haut, l'écart entre les abscisses en bas.`,
        r`C'est seulement la variation de $f$. Il faut la rapporter à l'écart $b - a$ : pour $x^2$ entre 1 et 3, $\dfrac{9 - 1}{3 - 1} = 4$, pas 8.`] },
    { id: 'qc2', notion: 'taux', enonce: r`Le nombre dérivé $f'(a)$ est la limite du taux d'accroissement moyen de $f$ entre $a$ et $b$ lorsque :`, choix: [r`$b$ tend vers $a$`, r`$b$ tend vers $+\infty$`, r`$b$ tend vers $0$`], bonne: 0,
      pourquoi: [r`Définition 3.2 : on pose $b = a + h$ et on fait tendre $h$ vers 0, donc $b$ vers $a$.`,
        r`On ne s'éloigne pas, on se rapproche : le second point vient se coller au premier.`,
        r`C'est l'écart $h = b - a$ qui tend vers 0, pas $b$. Le point $b$ se rapproche de $a$.`] },
    { id: 'qc3', notion: 'taux', enonce: r`On dit que $f$ est dérivable en $a$ lorsque :`, choix: [r`la limite $\lim_{h \to 0} \dfrac{f(a+h) - f(a)}{h}$ existe`, r`$f(a)$ est défini`, r`$f'(a) = 0$`], bonne: 0,
      pourquoi: [r`Définition 3.2 : cette limite, quand elle existe, est le nombre dérivé $f'(a)$.`,
        r`Être définie en $a$ ne suffit pas : $|x|$ est définie en 0 sans y être dérivable.`,
        r`$f'(a) = 0$ signifie que la tangente est horizontale. Une fonction est tout aussi dérivable quand $f'(a) = 4$.`] },
    { id: 'qc4', notion: 'taux', enonce: r`Par opposition au taux d'accroissement instantané $f'(a)$, le taux d'accroissement <b>moyen</b> se calcule :`, choix: [r`sur un intervalle, entre deux valeurs $a$ et $b$`, r`en un seul point $a$`, r`seulement pour les fonctions affines`], bonne: 0,
      pourquoi: [r`Définition 3.4 : le taux instantané mesure la variation exactement au point $a$, le taux moyen sur un intervalle.`,
        r`En un seul point, c'est le taux <b>instantané</b>, c'est-à-dire la dérivée $f'(a)$.`,
        r`Il se calcule pour n'importe quelle fonction : pour $x^2$ entre 1 et 3, il vaut 4.`] },
    // La tangente
    { id: 'qc5', notion: 'tangente', enonce: r`La tangente à la courbe de $f$ au point $(a, f(a))$ est la position limite des sécantes passant par ce point, lorsque le second point :`, choix: [r`se rapproche de $(a, f(a))$`, r`s'éloigne indéfiniment`, r`se rapproche de l'origine du repère`], bonne: 0,
      pourquoi: [r`Proposition 3.1 : quand les deux points se rejoignent, la sécante devient la tangente.`,
        r`C'est l'inverse : la sécante devient tangente quand les deux points se rejoignent, pas quand ils s'écartent.`,
        r`L'origine ne joue aucun rôle : le second point se rapproche du point de contact $(a, f(a))$.`] },
    { id: 'qc6', notion: 'tangente', enonce: r`La tangente à la courbe de $f$ au point d'abscisse $a$ passe par le point :`, choix: [r`$(a, f(a))$`, r`$(a, f'(a))$`, r`$(0, f(a))$`], bonne: 0,
      pourquoi: [r`Elle passe par le point de la courbe d'abscisse $a$, dont l'ordonnée est $f(a)$.`,
        r`$f'(a)$ est la <b>pente</b> de la tangente, pas une ordonnée. Le point de contact a pour ordonnée $f(a)$.`,
        r`L'ordonnée à l'origine de la tangente vaut $f(a) - a\,f'(a)$, pas $f(a)$ en général.`] },
    { id: 'qc7', notion: 'tangente', enonce: r`La proposition 3.1 donne l'équation de la tangente en $a$ à condition que $f$ soit :`, choix: [r`dérivable en $a$`, r`seulement continue en $a$`, r`croissante autour de $a$`], bonne: 0,
      pourquoi: [r`Il faut que $f'(a)$ existe, puisque c'est la pente de la tangente.`,
        r`La continuité ne suffit pas : $|x|$ est continue en 0, mais sa courbe y fait un point anguleux, sans pente unique.`,
        r`Le sens de variation n'intervient pas : une tangente peut avoir une pente négative, ou nulle.`] },
    // La fonction dérivée
    { id: 'qc8', notion: 'fonction', enonce: r`La fonction dérivée $f'$ associe à chaque $x$ du domaine de dérivabilité :`, choix: [r`le nombre dérivé $f'(x)$, c'est-à-dire la pente de la tangente en $x$`, r`l'image $f(x)$`, r`le taux d'accroissement moyen de $f$ entre $0$ et $x$`], bonne: 0,
      pourquoi: [r`Définition 3.3 : on passe d'un nombre, $f'(a)$, à une fonction qui donne la pente en chaque point.`,
        r`$f(x)$ est la hauteur de la courbe. $f'(x)$ est sa pente.`,
        r`La dérivée est un taux <b>instantané</b>, en $x$, et non un taux moyen sur un intervalle.`] },
    { id: 'qc9', notion: 'fonction', enonce: r`Parmi ces notations, laquelle ne désigne <b>pas</b> la dérivée de $y = f(x)$ ?`, choix: [r`$f^{-1}(x)$`, r`$\dfrac{dy}{dx}$`, r`$y'$`], bonne: 0,
      pourquoi: [r`$f^{-1}$ est l'application réciproque de $f$ (chapitre 2). Rien à voir avec la dérivée.`,
        r`C'est la notation de Leibniz de la dérivée, citée dans la définition 3.3.`,
        r`C'est une autre écriture de la dérivée, citée dans la définition 3.3.`] },
    { id: 'qc10', notion: 'fonction', enonce: r`Pourquoi $f(x) = |x|$ n'est-elle pas dérivable en $0$ ?`, choix: [r`Sa courbe fait un angle en 0 : les pentes à gauche et à droite diffèrent`, r`Elle n'est pas continue en $0$ : sa courbe y fait un saut`, r`Elle n'est pas définie en $0$ : $|x|$ n'a pas de valeur en 0`], bonne: 0,
      pourquoi: [r`Exemple 3.5 : la pente vaut $-1$ à gauche de 0 et $+1$ à droite. Il n'y a pas une pente unique.`,
        r`Elle est continue en 0 : sa courbe ne fait pas de saut. C'est justement l'exemple d'une fonction continue mais non dérivable.`,
        r`Elle est définie en 0 : $|0| = 0$.`] },
    { id: 'qc11', notion: 'fonction', enonce: r`Si $f$ n'est pas continue en $a$, alors :`, choix: [r`$f$ n'est pas dérivable en $a$`, r`$f$ peut quand même être dérivable en $a$`, r`$f'(a) = 0$`], bonne: 0,
      pourquoi: [r`Proposition 3.2 : dérivable implique continue. Donc pas continue implique pas dérivable.`,
        r`Impossible : si $f$ était dérivable en $a$, elle y serait continue.`,
        r`$f'(a)$ n'existe pas du tout : il ne vaut ni 0 ni autre chose.`] },
    // Limites et continuité
    { id: 'qc12', notion: 'limites', enonce: r`Pour que $\lim_{x \to a} f(x)$ existe, faut-il que $f(a)$ soit défini ?`, choix: [r`Non : $\dfrac{x^2 - 9}{x - 3}$ n'est pas définie en $3$ et a pourtant pour limite $6$ en $3$`, r`Oui, sinon la limite n'a pas de sens`, r`Oui, et la limite vaut alors toujours $f(a)$`], bonne: 0,
      pourquoi: [r`Définition 3.5 : $x$ se rapproche de $a$ « sans que $x$ soit nécessairement égal à $a$ ».`,
        r`La limite regarde ce qui se passe <b>autour</b> de $a$, pas en $a$.`,
        r`Une limite égale à $f(a)$, c'est la définition de la <b>continuité</b> : une propriété en plus. Le tarif $S$ du cours est défini en 10 et n'y a pas de limite.`] },
    { id: 'qc13', notion: 'limites', enonce: r`On sait que $\lim_{x \to a} f(x) = L$ et $\lim_{x \to a} g(x) = M$. Pour conclure que $\lim_{x \to a} \dfrac{f(x)}{g(x)} = \dfrac{L}{M}$, il faut en plus :`, choix: [r`$M \neq 0$`, r`$L \neq 0$`, r`$L = M$`], bonne: 0,
      pourquoi: [r`Proposition 3.4 : on ne divise pas par 0.`,
        r`Le numérateur peut tendre vers 0 : le quotient tend alors vers $\dfrac{0}{M} = 0$.`,
        r`Les deux limites n'ont pas à être égales : avec $L = 6$ et $M = 2$, le quotient tend vers 3.`] },
    { id: 'qc14', notion: 'limites', enonce: r`Laquelle de ces conditions n'est <b>pas</b> exigée pour que $f$ soit continue en $a$ ?`, choix: [r`$f$ est dérivable en $a$`, r`$f(a)$ est défini`, r`$\lim_{x \to a} f(x)$ existe`], bonne: 0,
      pourquoi: [r`La continuité ne demande pas la dérivabilité : $|x|$ est continue en 0 sans y être dérivable.`,
        r`Cette condition est exigée (définition 3.7) : il faut pouvoir comparer la limite à $f(a)$.`,
        r`Cette condition est exigée (définition 3.7) : la limite doit exister, et être égale à $f(a)$.`] },
    // Dériver un polynôme
    { id: 'qc15', notion: 'regles', enonce: r`Dans la proposition 3.5 du cours, la règle $\dfrac{d}{dx}\left[x^n\right] = n\,x^{n-1}$ est énoncée pour :`, choix: [r`tout entier relatif $n$ ($n \in \mathbb{Z}$), y compris négatif`, r`les entiers $n \ge 1$ seulement`, r`les entiers $n$ pairs seulement`], bonne: 0,
      pourquoi: [r`Elle sert donc aussi pour $\dfrac{1}{x} = x^{-1}$, dont la dérivée est $-x^{-2} = -\dfrac{1}{x^2}$.`,
        r`Elle marche aussi pour les exposants négatifs : le cours écrit $n \in \mathbb{Z}$.`,
        r`Aucune condition de parité : $x^5$ a pour dérivée $5x^4$.`] },
    { id: 'qc16', notion: 'regles', enonce: r`La dérivée de la somme $f(x) + g(x)$ est :`, choix: [r`$f'(x) + g'(x)$`, r`$f'(x)\,g(x) + f(x)\,g'(x)$`, r`$f'(x) \times g'(x)$`], bonne: 0,
      pourquoi: [r`Proposition 3.6 : on dérive terme à terme.`,
        r`C'est la règle du <b>produit</b> $f(x)\,g(x)$, pas celle de la somme.`,
        r`On additionne les dérivées, on ne les multiplie pas.`] },
    { id: 'qc17', notion: 'regles', enonce: r`Pour dériver $\dfrac{1}{x}$ avec la règle de la puissance, on l'écrit d'abord :`, choix: [r`$x^{-1}$`, r`$-x$`, r`$x^{-2}$`], bonne: 0,
      pourquoi: [r`$\dfrac{1}{x} = x^{-1}$. Avec $n = -1$, la dérivée est $-1 \times x^{-2} = -\dfrac{1}{x^2}$.`,
        r`$-x$ est l'<b>opposé</b> de $x$. L'<b>inverse</b> $\dfrac{1}{x}$ s'écrit avec un exposant négatif.`,
        r`$x^{-2}$ vaut $\dfrac{1}{x^2}$ : il apparaît dans la dérivée, pas dans la fonction de départ.`] },
    // Produit, quotient, chaîne
    { id: 'qc18', notion: 'produit', enonce: r`Règle de la chaîne : si $h(x) = g(f(x))$, alors $h'(x)$ est égal à :`, choix: [r`$g'(f(x)) \cdot f'(x)$`, r`$g'(x) \cdot f'(x)$`, r`$g'(f'(x))$`], bonne: 0,
      pourquoi: [r`Proposition 3.9 : la dérivée de $g$, prise en $f(x)$, multipliée par la dérivée de $f$.`,
        r`$g'$ doit être calculée en $f(x)$, pas en $x$. Pour $(3x+1)^4$ : $4(3x+1)^3 \times 3$, et non $4x^3 \times 3$.`,
        r`On ne compose pas les dérivées : on dérive $g$, on l'évalue en $f(x)$, puis on <b>multiplie</b> par $f'(x)$.`] },
    { id: 'qc19', notion: 'produit', enonce: r`En notation de Leibniz, si $y = g(u)$ et $u = f(x)$, la règle de la chaîne s'écrit :`, choix: [r`$\dfrac{dy}{dx} = \dfrac{dy}{du} \cdot \dfrac{du}{dx}$`, r`$\dfrac{dy}{dx} = \dfrac{dy}{du} + \dfrac{du}{dx}$`, r`$\dfrac{dy}{dx} = \dfrac{du}{dy} \cdot \dfrac{dx}{du}$`], bonne: 0,
      pourquoi: [r`On multiplie la dérivée de $y$ par rapport à $u$ par celle de $u$ par rapport à $x$.`,
        r`C'est un produit, pas une somme.`,
        r`Les deux fractions sont à l'envers : c'est $y$ qu'on dérive par rapport à $u$, puis $u$ par rapport à $x$.`] },
    { id: 'qc20', notion: 'produit', enonce: r`La règle du quotient $\left(\dfrac{f}{g}\right)' = \dfrac{f'g - fg'}{g^2}$ s'applique aux points $x$ où :`, choix: [r`$g(x) \neq 0$`, r`$f(x) \neq 0$`, r`$g'(x) \neq 0$`], bonne: 0,
      pourquoi: [r`Proposition 3.8 : le quotient n'existe que si le dénominateur $g(x)$ n'est pas nul.`,
        r`Le numérateur peut s'annuler : le quotient vaut alors 0, et la règle s'applique quand même.`,
        r`Dans la formule, on divise par $[g(x)]^2$, pas par $g'(x)$ : c'est $g(x)$ qui ne doit pas être nul.`] },
    { id: 'qc21', notion: 'produit', enonce: r`Pour dériver $f(x) = (3x + 1)^4$ sans développer, la règle adaptée est :`, choix: [r`la règle de la chaîne`, r`la règle du quotient`, r`la règle de la somme`], bonne: 0,
      pourquoi: [r`C'est une composée : $g(u) = u^4$ avec $u = 3x + 1$. D'où $f'(x) = 4(3x+1)^3 \times 3 = 12(3x+1)^3$.`,
        r`Il n'y a aucune division dans $f$.`,
        r`$f$ n'est pas écrite comme une somme de termes : il faudrait d'abord développer la puissance 4.`] },
    // Dérivée seconde et variations
    { id: 'qc22', notion: 'variations', enonce: r`La notation $\dfrac{d^2y}{dx^2}$ désigne :`, choix: [r`la dérivée seconde, c'est-à-dire la dérivée de $f'$`, r`le carré de la dérivée, $\big(f'(x)\big)^2$`, r`la dérivée de $y^2$`], bonne: 0,
      pourquoi: [r`Définition 3.8 : c'est une autre écriture de $f''(x)$, obtenue en dérivant deux fois.`,
        r`Les « 2 » indiquent qu'on dérive deux fois, pas qu'on élève au carré. Pour $f(x) = x^3$ : $f''(x) = 6x$, alors que $\big(f'(x)\big)^2 = 9x^4$.`,
        r`On dérive $y$ deux fois de suite. On ne dérive pas $y^2$.`] },
    { id: 'qc23', notion: 'variations', enonce: r`Un point d'inflexion est un point où :`, choix: [r`la concavité change : $f''$ change de signe`, r`$f'$ change de signe`, r`$f$ change de signe`], bonne: 0,
      pourquoi: [r`Définition 3.10 : la courbe passe de convexe à concave, ou l'inverse.`,
        r`Si $f'$ change de signe, $f$ passe de croissante à décroissante (ou l'inverse) : c'est un maximum ou un minimum local.`,
        r`Si $f$ change de signe, la courbe traverse l'axe des abscisses : c'est une racine de $f$.`] },
    { id: 'qc24', notion: 'variations', enonce: r`Une fonction concave sur un intervalle ($f''(x) < 0$) a une courbe :`, choix: [r`qui se courbe vers le bas, comme un chapeau`, r`qui se courbe vers le haut, comme une coupe`, r`forcément décroissante`], bonne: 0,
      pourquoi: [r`Définition 3.10 : concave, c'est $f'' < 0$, en chapeau.`,
        r`C'est la forme d'une fonction <b>convexe</b> ($f'' > 0$).`,
        r`Concave ne veut pas dire décroissante : c'est $f'$ qui donne le sens de variation. Une courbe concave peut monter, de moins en moins vite.`] },
    { id: 'qc25', notion: 'variations', enonce: r`Le test de la dérivée seconde s'utilise en un point $c$ où :`, choix: [r`$f'(c) = 0$`, r`$f(c) = 0$`, r`$f''(c) = 0$`], bonne: 0,
      pourquoi: [r`Proposition 3.11 : en un point critique où $f'(c) = 0$, le signe de $f''(c)$ dit s'il s'agit d'un minimum ou d'un maximum local.`,
        r`$f(c) = 0$ signifie que la courbe coupe l'axe des abscisses. Le test concerne les points où la <b>tangente</b> est horizontale.`,
        r`Si $f''(c) = 0$, le test ne conclut justement pas. On part de $f'(c) = 0$, puis on regarde le signe de $f''(c)$.`] },
    // Coût marginal et coût moyen
    { id: 'qc26', notion: 'marginal', enonce: r`Le coût marginal se calcule à partir du coût total $C$ avec :`, choix: [r`la dérivée $C'(x)$`, r`le quotient $\dfrac{C(x)}{x}$`, r`la différence $C(x) - C(0)$`], bonne: 0,
      pourquoi: [r`« Marginal » renvoie à la dérivée, comme pour la recette marginale $R'(x)$ du cours.`,
        r`C'est le coût <b>moyen</b> : le coût total réparti sur toutes les unités.`,
        r`C'est le coût variable : le coût total moins le coût fixe $C(0)$.`] },
    { id: 'qc27', notion: 'marginal', enonce: r`La recette marginale $R'(x)$ donne la recette supplémentaire pour une unité vendue en plus :`, choix: [r`de façon approchée`, r`de façon exacte, au centime près`, r`en moyenne sur toutes les unités vendues`], bonne: 0,
      pourquoi: [r`Le cours parle de recette supplémentaire « approximative » : la dérivée est une limite, pas la différence $R(x+1) - R(x)$.`,
        r`La valeur exacte serait $R(x+1) - R(x)$. La dérivée en donne une approximation, d'où le « environ 30 € » de l'exemple du cours.`,
        r`La moyenne par unité vendue est la recette moyenne $\dfrac{R(x)}{x}$. Le marginal concerne seulement l'unité suivante.`] },
    { id: 'qc28', notion: 'marginal', enonce: r`Une recette marginale négative, $R'(x) < 0$, signifie que :`, choix: [r`vendre une unité de plus fait baisser la recette totale`, r`la recette totale est devenue négative à ce niveau de ventes`, r`l'entreprise fait une perte sur l'ensemble de sa production`], bonne: 0,
      pourquoi: [r`$R' < 0$ : la fonction $R$ est décroissante à cet endroit.`,
        r`$R'$ donne la pente de $R$, pas sa hauteur. La recette peut être élevée et en train de baisser.`,
        r`La perte dépend du bénéfice (recette moins coût), pas du signe de $R'$.`] },
    // Questions d'interprétation (ajout du 4 décembre)
    // Lecture de graphiques
    { id: 'ind1', notion: 'taux', visuel: ivCourbe([0, 10], [0, 60], [{ f: t => 10 + 8 * t - 0.4 * t * t, nom: 'f(t)', nomEn: .96 }, { f: t => 24.4 + 4.8 * (t - 2), pointille: true, nom: 'sécante', nomEn: .75 }], { axes: ['t (mois)', 'CA (k€)'], reperes: [{ x: 2, y: 24.4 }, { x: 6, y: 43.6 }] }),
      enonce: r`La courbe donne le chiffre d'affaires $f(t)$ d'une boutique (en k€) au mois $t$. On trace la sécante qui passe par les points d'abscisses 2 et 6. Que représente sa pente ?`,
      choix: [r`le chiffre d'affaires moyen réalisé chaque mois entre les mois 2 et 6`, r`la hausse moyenne du chiffre d'affaires par mois entre les mois 2 et 6`, r`le chiffre d'affaires du mois 4, au milieu de la période étudiée`], bonne: 1,
      pourquoi: [r`La pente est une variation divisée par une durée, $\dfrac{f(6) - f(2)}{6 - 2}$, en k€ par mois : ce n'est pas un niveau de CA.`,
        r`Pente de la sécante $= \dfrac{f(6) - f(2)}{6 - 2}$ : c'est le taux d'accroissement moyen, la hausse moyenne du CA par mois sur cette période (ici environ 4,8 k€ par mois).`,
        r`La pente ne donne pas une valeur de $f$ : elle mesure à quelle vitesse $f$ a changé entre 2 et 6.`] },
    { id: 'ind2', notion: 'taux', visuel: ivCourbe([0, 10], [0, 70], [{ f: t => 20 + 40 * Math.sqrt(t / 10), nom: 'A', nomEn: .3 }, { f: t => 20 + 0.4 * t * t, nom: 'B', nomEn: .3, nomDessous: true }], { axes: ['t (mois)', 'CA (k€)'] }),
      enonce: r`Les courbes donnent le chiffre d'affaires (en k€) de deux boutiques A et B, du mois 0 au mois 10. Que dire de leurs taux d'accroissement moyens entre 0 et 10 ?`,
      choix: [r`celui de A est plus grand, car A monte plus vite au début`, r`on ne peut pas savoir sans les formules`, r`ils sont égaux`], bonne: 2,
      pourquoi: [r`Le taux moyen ne dépend que des points de départ et d'arrivée, pas du chemin entre les deux.`,
        r`Le graphique suffit : on lit $f(0)$ et $f(10)$ pour chaque boutique, et c'est tout ce qu'il faut.`,
        r`Les deux partent de 20 et arrivent à 60 : $\dfrac{60 - 20}{10 - 0} = 4$ k€ par mois pour chacune.`] },
    { id: 'ind3', notion: 'taux', visuel: ivCourbe([0, 12], [0, 70], [{ f: t => 20 + 10 * t - 0.6 * t * t, nom: 'f(t)', nomEn: .96 }], { axes: ['t (mois)', 'CA (k€)'] }),
      enonce: r`La courbe donne le chiffre d'affaires $f(t)$ d'une boutique (en k€) au mois $t$. Le taux d'accroissement moyen entre $t = 0$ et $t = 12$ est positif, alors que la courbe descend après $t \approx 8$. Est-ce contradictoire ?`,
      choix: [r`oui : le taux moyen devrait être négatif puisque le CA finit par baisser`, r`non : le taux moyen ne compare que le début et la fin, et $f(12) > f(0)$`, r`oui : un taux moyen positif signifie que $f$ est croissante sur $[0\,;12]$`], bonne: 1,
      pourquoi: [r`Le taux moyen $\dfrac{f(12) - f(0)}{12}$ ne regarde que les deux extrémités : $f(12) \approx 54 > f(0) = 20$, il est positif.`,
        r`Le taux moyen résume toute la période en un seul nombre : ce qui se passe entre les deux extrémités (hausse puis baisse) n'y apparaît pas.`,
        r`Un taux moyen positif dit seulement qu'on finit plus haut qu'on a commencé, pas qu'on a monté tout le temps.`] },
    { id: 'ind4', notion: 'tangente', visuel: ivCourbe([-1, 6], [-2, 7], [{ f: x => -0.5 * x * x + 2 * x + 3, nom: 'Cf', nomEn: .1 }, { f: x => 7.5 - x, nom: 'tangente', nomEn: .96 }], { reperes: [{ x: 3, y: 4.5, nom: 'A', dessus: true }] }),
      enonce: r`On a tracé la courbe d'une fonction $f$ et sa tangente au point A d'abscisse 3. Quel est le signe de $f'(3)$ ?`,
      choix: [r`positif, car $f(3) > 0$`, r`nul, car A est près du sommet`, r`négatif`], bonne: 2,
      pourquoi: [r`$f(3)$ est la hauteur du point A : elle est positive. Mais $f'(3)$ est la <b>pente</b> de la tangente, et la tangente descend.`,
        r`Le sommet est en $x = 2$, là où la tangente serait horizontale. En A, la tangente penche nettement vers le bas.`,
        r`$f'(3)$ est la pente de la tangente en A. Elle descend de gauche à droite : $f'(3) < 0$ (ici $-1$).`] },
    { id: 'ind5', notion: 'tangente', visuel: ivCourbe([-1.5, 3], [-1, 6], [{ f: x => x * x }, { f: x => 2 * x - 1, nom: 'A', nomEn: .96 }, { f: x => x, nom: 'B', nomEn: .96, nomDessous: true }, { f: () => 1, nom: 'C', nomEn: .06 }], { reperes: [{ x: 1, y: 1 }] }),
      enonce: r`La courbe bleue est celle de $f(x) = x^2$. Laquelle des droites A, B, C est sa tangente au point d'abscisse 1 ?`,
      choix: [r`A`, r`B`, r`C`], bonne: 0,
      pourquoi: [r`A touche la courbe en $(1 ; 1)$ sans la traverser et a la même inclinaison qu'elle en ce point : pente $f'(1) = 2$.`,
        r`B coupe la courbe en deux points, $(0 ; 0)$ et $(1 ; 1)$ : c'est une sécante. Sa pente (1) est le taux moyen entre 0 et 1, pas la pente en 1.`,
        r`C passe bien par $(1 ; 1)$, mais elle est horizontale alors que la courbe monte en $x = 1$ ; elle recoupe d'ailleurs la courbe en $(-1 ; 1)$.`] },
    { id: 'ind6', notion: 'tangente', visuel: ivCourbe([0, 5], [0, 12], [{ f: x => 0.25 * x * x + x + 1, nom: 'f(t)', nomEn: .9 }, { f: x => 2 * x, pointille: true, nom: 'tangente', nomEn: .6 }], { axes: ['t (mois)', 'CA (k€)'], reperes: [{ x: 2, y: 4, nom: 'A' }] }),
      enonce: r`La courbe donne le chiffre d'affaires $f(t)$ (en k€) au mois $t$, avec sa tangente au point A d'abscisse 2. Cette tangente passe par $(1 ; 2)$ et $(3 ; 6)$. Au mois 2, le chiffre d'affaires augmente au rythme d'environ :`,
      choix: [r`2 k€ par mois`, r`4 k€ par mois`, r`6 k€ par mois`], bonne: 0,
      pourquoi: [r`Pente de la tangente $= \dfrac{6 - 2}{3 - 1} = 2$ : $f'(2) = 2$, soit environ 2 k€ de plus par mois à ce moment-là.`,
        r`4 est la hauteur du point A, $f(2)$ : c'est le CA lui-même, pas sa vitesse d'augmentation.`,
        r`6 est une hauteur lue sur la tangente, pas sa pente. La pente divise la hausse (4) par l'écart horizontal (2).`] },
    { id: 'ind7', notion: 'tangente', visuel: ivCourbe([-1, 3], [-6, 10], [{ f: x => (x - 1) ** 3 + 2, nom: 'Cf', nomEn: .9 }, { f: () => 2, pointille: true, nom: 'tangente en 1', nomEn: .45 }]),
      enonce: r`En $x = 1$, la courbe de $f$ a une tangente horizontale (en pointillé). La fonction $f$ admet-elle un extremum en $x = 1$ ?`,
      choix: [r`oui, un maximum, car $f'(1) = 0$`, r`non : la courbe monte avant et après 1`, r`oui, un minimum, car la courbe change de forme en 1`], bonne: 1,
      pourquoi: [r`$f'(1) = 0$ ne suffit pas : il faut que $f'$ change de signe. Ici la courbe monte des deux côtés.`,
        r`La pente s'annule en 1 mais reste positive de part et d'autre : $f$ croît avant et après. C'est un point d'inflexion à tangente horizontale, pas un extremum.`,
        r`Changer de forme (de chapeau à coupe), c'est un point d'inflexion. Un minimum demanderait que la courbe descende puis remonte.`] },
    { id: 'ind8', notion: 'fonction', visuel: ivCourbe([-2.5, 2.5], [-3, 4], [{ f: x => x ** 3 / 3 - x, nom: 'f', nomEn: .96 }, { f: x => x * x - 1, nom: 'g', nomEn: .85 }]),
      enonce: r`Voici la courbe d'une fonction $f$ (en bleu) et celle d'une fonction $g$ (en gris). La courbe de $g$ peut-elle être celle de la dérivée $f'$ ?`,
      choix: [r`non : la courbe de $f'$ devrait avoir la même allure que celle de $f$`, r`oui : $g$ est négative où $f$ descend, et s'annule au sommet et au creux de $f$`, r`non : $g$ devrait passer par le sommet et par le creux de la courbe de $f$`], bonne: 1,
      pourquoi: [r`$f'$ ne ressemble pas à $f$ : elle mesure sa pente. Il faut comparer le signe de $g$ au sens de variation de $f$.`,
        r`$f$ descend sur $]-1\,;1[$ et $g$ y est sous l'axe ; $f$ a un sommet en $-1$ et un creux en $1$, et $g$ s'annule en $-1$ et en $1$. Tout concorde.`,
        r`Aux sommets et creux de $f$, c'est la <b>pente</b> qui est nulle : $f'$ y vaut 0 (elle coupe l'axe horizontal), elle n'a pas à passer par ces points.`] },
    { id: 'ind9', notion: 'fonction', visuel: ivDerivee,
      enonce: r`Attention : la courbe tracée est celle de la <b>dérivée</b> $f'$, pas de $f$. Sur quel intervalle $f$ est-elle croissante ?`,
      choix: [r`$[-3\,;0{,}5]$, là où la courbe tracée monte`, r`$[-1\,;2]$`, r`$[-3\,;-1]$ et $[2\,;3]$`], bonne: 1,
      pourquoi: [r`Que $f'$ monte veut dire que la pente de $f$ augmente, pas que $f$ monte. $f$ croît là où $f'$ est <b>positive</b>.`,
        r`$f$ est croissante là où $f' \ge 0$ : la courbe tracée est au-dessus de l'axe entre $-1$ et $2$.`,
        r`Sur ces intervalles, $f'$ est sous l'axe : $f' < 0$, donc $f$ y est décroissante.`] },
    { id: 'ind10', notion: 'fonction', visuel: ivCourbe([0, 6], [0, 11], [{ f: x => (x < 4 ? x : 4 + 3 * (x - 4)), nom: 'Cf', nomEn: .9 }]),
      enonce: r`La courbe d'une fonction $f$ fait un angle en $x = 4$, sans saut. En $x = 4$, la fonction $f$ est :`,
      choix: [r`ni continue ni dérivable`, r`continue mais pas dérivable`, r`continue et dérivable, puisqu'il n'y a pas de saut`], bonne: 1,
      pourquoi: [r`La courbe se trace sans lever le crayon : $f$ est continue en 4.`,
        r`Pas de saut : $f$ est continue. Mais la pente vaut 1 à gauche et 3 à droite : il n'y a pas une tangente unique, donc $f$ n'est pas dérivable en 4 (comme $|x|$ en 0).`,
        r`Continue ne suffit pas pour être dérivable : en 4, la pente saute de 1 à 3.`] },
    { id: 'ind11', notion: 'limites', visuel: ivCourbe([0, 100], [0, 800], [{ f: x => (x <= 50 ? 200 + 2 * x : x < 50.4 ? NaN : 500 + 2 * x), nom: 'C(x)', nomEn: .96 }], { axes: ['x (unités)', 'C (€)'], reperes: [{ x: 50, y: 300 }] }),
      enonce: r`La courbe donne le coût de production $C(x)$ d'une usine. Au-delà de 50 unités, il faut louer une seconde machine. Que montre le graphique en $x = 50$ ?`,
      choix: [r`$C$ n'est pas continue en 50 : le coût fait un bond d'environ 300 €`, r`$C$ n'est pas définie en 50 : la courbe y est interrompue`, r`$C$ est décroissante autour de 50 : le coût redescend après 50`], bonne: 0,
      pourquoi: [r`La courbe est coupée : juste avant 50, le coût est vers 300 € ; juste après, vers 600 €. Les limites à gauche et à droite diffèrent : pas de continuité.`,
        r`$C(50)$ existe (le point marqué, 300 €) : le problème n'est pas la définition, c'est le saut.`,
        r`Les deux morceaux montent : le coût augmente partout, et le saut va vers le haut.`] },
    { id: 'ind12', notion: 'variations', visuel: ivDerivee,
      enonce: r`La courbe tracée est celle de la <b>dérivée</b> $f'$. En quelle valeur la fonction $f$ admet-elle un maximum local ?`,
      choix: [r`$x = 2$`, r`$x = 0{,}5$, le sommet de la courbe tracée`, r`$x = -1$`], bonne: 0,
      pourquoi: [r`En $x = 2$, $f'$ passe du positif au négatif : $f$ monte puis descend, c'est un maximum local.`,
        r`Le sommet de la courbe de $f'$ est l'endroit où la pente de $f$ est la plus forte, pas un maximum de $f$.`,
        r`En $x = -1$, $f'$ passe du négatif au positif : $f$ descend puis monte, c'est un <b>minimum</b> local.`] },
    { id: 'ind13', notion: 'variations', visuel: ivCourbe([-4, 6], [-30, 20], [{ f: x => x ** 3 - 3 * x * x - 9 * x + 5, nom: 'y = f(x)', nomEn: .93 }]),
      enonce: r`Voici la courbe de $f(x) = x^3 - 3x^2 - 9x + 5$. Sur quel intervalle semble-t-elle convexe (tournée vers le haut, comme une coupe) ?`,
      choix: [r`$[3\,;6]$, là où elle monte`, r`$[-4\,;1]$`, r`$[1\,;6]$`], bonne: 2,
      pourquoi: [r`Convexe ne veut pas dire croissante : entre 1 et 3, la courbe descend, mais elle est déjà en forme de coupe.`,
        r`Sur $[-4\,;1]$, la courbe est tournée vers le bas (en chapeau) : elle est concave.`,
        r`La courbure change en $x = 1$, le point d'inflexion ($f''(x) = 6x - 6$ s'annule et change de signe) : à droite, la courbe est en forme de coupe.`] },
    { id: 'ind14', notion: 'variations', visuel: ivCourbe([0, 25], [0, 55], [{ f: t => 10 * Math.sqrt(t), nom: 'f(t)', nomEn: .96 }], { axes: ['t (mois)', 'utilisateurs (milliers)'] }),
      enonce: r`La courbe donne le nombre d'utilisateurs $f(t)$ d'une application (en milliers) après $t$ mois : il augmente, mais de moins en moins vite. Que peut-on dire de $f'$ et de $f''$ ?`,
      choix: [r`$f' > 0$ et $f'' < 0$`, r`$f' < 0$ et $f'' > 0$`, r`$f' > 0$ et $f'' > 0$`], bonne: 0,
      pourquoi: [r`La courbe monte : $f' > 0$. Ses pentes diminuent (elle s'aplatit, en chapeau) : $f'$ décroît, donc $f'' < 0$.`,
        r`La courbe monte : $f'$ est positive, pas négative.`,
        r`$f'' > 0$ voudrait dire que la pente augmente : la courbe se redresserait. Ici elle s'aplatit.`] },
    { id: 'ind15', notion: 'variations', visuel: ivCourbe([0, 10], [0, 11], [{ f: t => 10 / (1 + Math.exp(5 - t)), nom: 'f(t)', nomEn: .96 }], { axes: ['t (mois)', 'ventes cumulées (milliers)'] }),
      enonce: r`La courbe donne les ventes cumulées $f(t)$ d'un nouveau produit. À quel moment les ventes progressent-elles le plus vite ?`,
      choix: [r`vers $t = 10$, là où la courbe est la plus haute`, r`vers $t = 5$, au point d'inflexion, là où la pente est la plus forte`, r`vers $t = 0$, au lancement`], bonne: 1,
      pourquoi: [r`Être haut, c'est avoir beaucoup vendu au total. Vers $t = 10$, la courbe est presque plate : on vend peu de nouveaux produits.`,
        r`La vitesse est la pente $f'(t)$. Elle est maximale là où la courbe passe de « en coupe » à « en chapeau » : le point d'inflexion, vers $t = 5$.`,
        r`Au lancement, la courbe est encore presque plate : on vend peu au début.`] },
    { id: 'ind16', notion: 'marginal', visuel: ivRecette,
      enonce: r`La courbe donne la recette $R(x)$ (en €) pour $x$ unités vendues. Pour quelles quantités la recette marginale $R'(x)$ est-elle négative ?`,
      choix: [r`pour $x > 250$`, r`pour $x < 250$`, r`pour aucune : la recette est toujours positive`], bonne: 0,
      pourquoi: [r`Au-delà de 250, la courbe descend : sa pente $R'(x)$ est négative. Chaque unité de plus fait baisser la recette.`,
        r`Avant 250, la courbe monte : $R'(x) > 0$.`,
        r`Ne confonds pas $R$ et $R'$ : la recette reste positive, mais elle <b>baisse</b> après 250, donc sa dérivée est négative.`] },
    { id: 'ind17', notion: 'marginal', visuel: ivRecette,
      enonce: r`La courbe donne la recette $R(x)$ (en €) pour $x$ unités vendues. Au sommet, en $x = 250$, que vaut la recette marginale ?`,
      choix: [r`elle est maximale, puisque la recette atteint son sommet en 250`, r`elle vaut $R(250) = 6\,250$ €, la recette lue au sommet de la courbe`, r`environ 0 : une unité de plus ne change presque pas la recette`], bonne: 2,
      pourquoi: [r`C'est la <b>recette</b> qui est maximale en 250. Sa pente, la recette marginale, y est nulle (tangente horizontale).`,
        r`6 250 € est la recette totale $R(250)$, la hauteur du sommet. La recette marginale est la pente en ce point.`,
        r`Au sommet, la tangente est horizontale : $R'(250) = 0$. La 251e unité ne rapporte presque rien de plus.`] },
    { id: 'ind18', notion: 'marginal', visuel: ivCourbe([0, 400], [0, 40], [{ f: x => (x > 0 ? 0.02 * x + 15 + 500 / x : NaN), nom: 'CM', nomEn: .96 }, { f: x => 0.04 * x + 15, nom: 'Cm', nomEn: .96 }], { axes: ['x (objets)', '€ par objet'] }),
      enonce: r`Les courbes donnent le coût moyen $CM$ et le coût marginal $Cm$ (en € par objet) selon la production $x$. Pour quelle production le coût moyen est-il le plus bas ?`,
      choix: [r`vers $x = 0$, là où le coût marginal est le plus bas`, r`vers $x = 400$`, r`vers $x = 160$, là où les deux courbes se croisent`], bonne: 2,
      pourquoi: [r`Près de 0, le coût moyen est au contraire énorme : les 500 € de coût fixe pèsent sur très peu d'objets.`,
        r`Vers 400, la courbe $CM$ est remontée (environ 24 €).`,
        r`Le creux de $CM$ est vers $x = 160$ : c'est là que $Cm$ le traverse. À gauche, $Cm < CM$ fait baisser la moyenne ; à droite, $Cm > CM$ la fait monter.`] },
    { id: 'ind19', notion: 'marginal', visuel: ivCourbe([0, 100], [-20, 35], [{ f: x => (-x * x + 90 * x - 300) / (x + 20), nom: 'B(x)', nomEn: .96 }], { axes: ['x (centaines de clients)', 'B (k€)'] }),
      enonce: r`La courbe donne le bénéfice $B(x)$ de ClairIA (en k€) pour $x$ centaines de clients. Sur quel intervalle a-t-on $B'(x) > 0$ ?`,
      choix: [r`entre 3,5 et 86,5 environ, là où $B > 0$`, r`sur $[0\,;30[$`, r`sur $]30\,;100]$`], bonne: 1,
      pourquoi: [r`Entre 3,5 et 86,5, c'est $B$ qui est positif (courbe au-dessus de l'axe). Le signe de $B'$ se lit sur le sens de variation.`,
        r`$B' > 0$ là où la courbe monte : de 0 jusqu'au sommet, en $x = 30$.`,
        r`Après 30, la courbe descend : $B' < 0$.`] },
    // Donner du sens à une écriture ou à un résultat
    { id: 'ind20', notion: 'taux', enonce: r`Le chiffre d'affaires d'une entreprise est passé de 200 k€ en 2020 à 300 k€ en 2025. Le taux d'accroissement moyen vaut 20 k€ par an. Cela signifie que :`,
      choix: [r`le CA a augmenté de 20 % par an`, r`en moyenne, le CA a augmenté de 20 k€ par an sur la période`, r`le CA a augmenté d'exactement 20 k€ chaque année`], bonne: 1,
      pourquoi: [r`Le taux d'accroissement s'exprime en k€ par an, pas en pourcentage : $\dfrac{300 - 200}{2025 - 2020} = 20$ k€ par an.`,
        r`$\dfrac{300 - 200}{5} = 20$ : la hausse totale de 100 k€ correspond à 20 k€ par an en moyenne.`,
        r`C'est une moyenne : le CA a pu monter de 50 k€ une année et baisser une autre. Seuls les deux bouts comptent.`] },
    { id: 'ind21', notion: 'taux', enonce: r`$d(t)$ est la distance parcourue par une voiture (en km) après $t$ heures, et $d'(2) = 80$. Interprétation :`,
      choix: [r`la voiture a parcouru 80 km en 2 heures`, r`à l'instant $t = 2$, la voiture roule à environ 80 km/h`, r`la vitesse moyenne depuis le départ est de 80 km/h`], bonne: 1,
      pourquoi: [r`La distance parcourue en 2 heures, c'est $d(2)$, pas $d'(2)$.`,
        r`$d'(2)$ est le taux d'accroissement instantané : la vitesse exactement à $t = 2$.`,
        r`La vitesse moyenne depuis le départ est $\dfrac{d(2) - d(0)}{2}$, un taux moyen. $d'(2)$ est la vitesse à l'instant $t = 2$.`] },
    { id: 'ind22', notion: 'tangente', enonce: r`$f(x)$ est le coût (en €) de $x$ objets, avec $f(10) = 50$ et $f'(10) = 3$. Quelle est la meilleure estimation de $f(11)$ ?`,
      choix: [r`environ 3 €`, r`environ 80 €`, r`environ 53 €`], bonne: 2,
      pourquoi: [r`3 € est le supplément pour un objet de plus, $f'(10)$, pas le coût total de 11 objets.`,
        r`$50 + 3 \times 10 = 80$ ajoute 10 fois la pente, comme si on passait de 10 à 20 objets. De 10 à 11, on n'ajoute qu'une fois 3.`,
        r`Près de 10, la courbe se confond avec sa tangente : $f(11) \approx f(10) + f'(10) \times 1 = 53$ €.`] },
    { id: 'ind23', notion: 'fonction', enonce: r`$N(t)$ est le nombre d'utilisateurs d'une application au mois $t$, et $N'(5) = -200$. Interprétation :`,
      choix: [r`au mois 5, l'application perd environ 200 utilisateurs par mois`, r`il reste 200 utilisateurs au mois 5`, r`l'application a perdu 200 utilisateurs depuis son lancement`], bonne: 0,
      pourquoi: [r`$N'(5)$ est une vitesse : négative, elle dit qu'au mois 5, le nombre d'utilisateurs baisse d'environ 200 par mois.`,
        r`Le nombre d'utilisateurs au mois 5, c'est $N(5)$. $N'(5)$ mesure sa variation.`,
        r`La perte depuis le lancement est $N(5) - N(0)$. $N'(5)$ décrit ce qui se passe au mois 5 seulement.`] },
    { id: 'ind24', notion: 'fonction', enonce: r`$f(x)$ est le profit (en k€) d'une entreprise qui produit $x$ unités, et $f'(x) > 0$ sur $[0\,;10]$. Cela signifie que, sur $[0\,;10]$ :`,
      choix: [r`le profit est positif, puisque sa dérivée l'est`, r`le profit est maximal, puisque sa dérivée est positive`, r`le profit augmente quand la production augmente`], bonne: 2,
      pourquoi: [r`$f' > 0$ parle du sens de variation, pas du signe de $f$ : le profit peut augmenter tout en restant négatif (une perte qui se réduit).`,
        r`Un maximum se repère là où $f'$ s'annule et change de signe. Ici $f'$ reste positive.`,
        r`$f' > 0$ sur un intervalle : $f$ y est croissante. Produire plus y rapporte plus de profit.`] },
    { id: 'ind25', notion: 'fonction', enonce: r`Le bénéfice $f(t)$ d'une entreprise (en k€) au mois $t$ vérifie $f(5) = -8$ et $f'(5) = 2$. Au mois 5 :`,
      choix: [r`l'entreprise gagne de l'argent, mais sa situation se dégrade`, r`l'entreprise perd de l'argent, mais sa situation s'améliore`, r`l'entreprise perd de plus en plus d'argent`], bonne: 1,
      pourquoi: [r`$f(5) = -8 < 0$ : c'est une perte, pas un gain.`,
        r`$f(5) = -8$ : perte de 8 k€. $f'(5) = 2 > 0$ : le bénéfice augmente d'environ 2 k€ par mois. La perte se réduit.`,
        r`$f' > 0$ : le bénéfice monte, donc la perte diminue. Perdre de plus en plus correspondrait à $f' < 0$.`] },
    { id: 'ind26', notion: 'fonction', enonce: r`La valeur d'un portefeuille est $V(t)$ euros au jour $t$. Que représente $\dfrac{dV}{dt}$ ?`,
      choix: [r`la valeur du portefeuille au jour $t$`, r`le rendement du portefeuille, en %`, r`la vitesse de variation de la valeur, en euros par jour`], bonne: 2,
      pourquoi: [r`La valeur au jour $t$, c'est $V(t)$. Sa dérivée mesure à quelle vitesse elle change.`,
        r`$\dfrac{dV}{dt}$ s'exprime en euros par jour, pas en pourcentage.`,
        r`$\dfrac{dV}{dt} = V'(t)$ : variation de $V$ (en €) par unité de temps (en jours).`] },
    { id: 'ind27', notion: 'limites', enonce: r`Dire que le coût de production $C$ est continu en $a$ signifie concrètement que :`,
      choix: [r`le coût ne change pas quand la production varie un peu autour de $a$`, r`produire un peu plus ou un peu moins que $a$ ne change le coût que d'un peu`, r`le coût est dérivable en $a$ : sa courbe y a une tangente bien définie`], bonne: 1,
      pourquoi: [r`Continu ne veut pas dire constant : le coût peut changer, mais sans bond.`,
        r`$\lim_{x \to a} C(x) = C(a)$ : en se rapprochant de $a$, le coût se rapproche de $C(a)$. Pas de saut brutal, comme une machine supplémentaire à louer.`,
        r`Dérivable est plus exigeant que continu : $|x|$ est continue en 0 sans y être dérivable.`] },
    { id: 'ind28', notion: 'regles', enonce: r`Pour $C(x) = 0{,}02x^2 + 15x + 500$, le coût marginal $C'(x) = 0{,}04x + 15$ augmente avec $x$. Interprétation :`,
      choix: [r`chaque objet de plus coûte un peu plus cher à produire que le précédent`, r`le coût total diminue à mesure que la production augmente`, r`le coût moyen par objet reste constant, quel que soit $x$`], bonne: 0,
      pourquoi: [r`$C'(x)$ est le coût de l'objet suivant : il passe de 15 € au début à 19 € pour $x = 100$. Produire devient un peu plus coûteux à la marge.`,
        r`$C'(x) > 0$ : le coût total augmente toujours. C'est le supplément par objet qui augmente.`,
        r`Le coût moyen $\dfrac{C(x)}{x}$ change avec $x$ ; et ce que dit la phrase concerne le coût marginal.`] },
    { id: 'ind29', notion: 'regles', enonce: r`Dans $C(x) = 0{,}02x^2 + 15x + 500$, le coût fixe de 500 € disparaît de $C'(x) = 0{,}04x + 15$. Pourquoi est-ce logique ?`,
      choix: [r`parce que le coût fixe est négligeable devant les coûts variables`, r`parce que le coût fixe est remboursé par les ventes des premiers objets`, r`parce qu'il est le même pour 100 ou 101 objets : il ne pèse pas sur le coût marginal`], bonne: 2,
      pourquoi: [r`500 € n'est pas négligeable (c'est même la plus grosse part de $C(10) = 652$ €). Il disparaît parce qu'il est constant.`,
        r`Les ventes n'interviennent pas dans $C$. Le coût fixe disparaît parce que la dérivée d'une constante est nulle.`,
        r`La dérivée d'une constante est nulle : le coût fixe est le même pour 100 ou 101 objets, il n'entre pas dans le coût de l'objet supplémentaire.`] },
    { id: 'ind30', notion: 'regles', enonce: r`Une entreprise vend tout au même prix : $R(x) = 50x$, donc $R'(x) = 50$. Interprétation :`,
      choix: [r`la recette totale vaut 50 €, quel que soit le volume vendu`, r`chaque unité vendue en plus rapporte 50 €, quel que soit le volume`, r`la recette augmente de 50 % à chaque unité vendue en plus`], bonne: 1,
      pourquoi: [r`La recette totale est $R(x) = 50x$ : elle dépend de $x$. 50 est la recette marginale.`,
        r`Recette marginale constante : le prix ne change pas avec le volume, donc chaque unité de plus rapporte 50 €.`,
        r`$R'(x)$ est en euros par unité, pas en pourcentage.`] },
    { id: 'ind31', notion: 'regles', enonce: r`Pour $C(x) = 0{,}02x^2 + 15x + 500$ (en €), on a $C'(0) = 15$. Interprétation :`,
      choix: [r`le coût fixe vaut 15 €`, r`les tout premiers objets coûtent environ 15 € chacun`, r`produire zéro objet coûte 15 €`], bonne: 1,
      pourquoi: [r`Le coût fixe est $C(0) = 500$ €. $C'(0)$ est un coût marginal.`,
        r`$C'(0) = 15$ : au tout début, chaque objet supplémentaire coûte environ 15 €.`,
        r`Produire zéro objet coûte $C(0) = 500$ €, le coût fixe.`] },
    { id: 'ind32', notion: 'produit', enonce: r`La recette s'écrit $R(x) = x \times p(x)$, où le prix $p(x)$ baisse quand $x$ augmente. Dans $R'(x) = p(x) + x\,p'(x)$, que représente le terme $x\,p'(x)$, qui est négatif ?`,
      choix: [r`le prix auquel se vend la dernière unité, celle qu'on ajoute`, r`la recette perdue car la baisse du prix touche toutes les unités déjà vendues`, r`le coût marginal de production de l'unité supplémentaire`], bonne: 1,
      pourquoi: [r`Le prix de l'unité supplémentaire, c'est le premier terme, $p(x)$.`,
        r`Vendre une unité de plus rapporte son prix $p(x)$, mais fait baisser le prix de $p'(x)$ sur les $x$ autres unités : on perd environ $x\,p'(x)$.`,
        r`$R'$ ne parle que de recettes ; le coût marginal est $C'(x)$.`] },
    { id: 'ind33', notion: 'produit', enonce: r`Une usine produit $q(t)$ objets au jour $t$, et le coût de production est $C(q)$. Règle de la chaîne : $\dfrac{dC}{dt} = C'(q) \times q'(t)$. Si le coût marginal vaut 10 € par objet et que la production augmente de 5 objets par jour, le coût augmente d'environ :`,
      choix: [r`15 € par jour`, r`50 € par jour`, r`2 € par jour`], bonne: 1,
      pourquoi: [r`Les deux vitesses se <b>multiplient</b>, elles ne s'ajoutent pas : 10 € par objet fois 5 objets par jour.`,
        r`$\dfrac{dC}{dt} = 10 \times 5 = 50$ : chaque jour, 5 objets de plus à 10 € chacun.`,
        r`Diviser 10 par 5 ne donne pas d'unité cohérente : € par objet × objets par jour = € par jour.`] },
    { id: 'ind34', notion: 'produit', enonce: r`ClairIA : le revenu mensuel moyen par client, $p(x) = \dfrac{1\,250}{x + 20}$, a une dérivée négative sur $[0\,;100]$ ($x$ en centaines de clients). Interprétation au regard de sa stratégie commerciale :`,
      choix: [r`plus ClairIA a de clients, moins chacun rapporte en moyenne : promotions et abonnements groupés`, r`chaque client paie de moins en moins chaque mois, à mesure que le temps passe`, r`le chiffre d'affaires total baisse quand le nombre de clients augmente`], bonne: 0,
      pourquoi: [r`$p'(x) < 0$ : le revenu moyen par client baisse quand $x$ augmente. ClairIA accepte de gagner moins par client pour en attirer davantage.`,
        r`$x$ est un nombre de clients, pas un temps : $p$ décrit le revenu moyen selon la taille de la clientèle, pas son évolution mois après mois.`,
        r`Le chiffre d'affaires $R(x) = x\,p(x)$ peut augmenter même si $p$ baisse, car il y a plus de clients. Ici $R(x) = \dfrac{125x}{x + 20}$ (en k€) est croissante.`] },
    { id: 'ind35', notion: 'variations', enonce: r`Le bénéfice $f(x)$ (en k€) d'une entreprise a une dérivée positive sur $[0\,;4[$ et négative sur $]4\,;10]$. Conclusion :`,
      choix: [r`le bénéfice est positif sur $[0\,;4[$`, r`le bénéfice est minimal pour $x = 4$`, r`le bénéfice est maximal pour $x = 4$`], bonne: 2,
      pourquoi: [r`Le signe de $f'$ donne le sens de variation de $f$, pas son signe : $f$ monte sur $[0\,;4[$, mais peut être négatif.`,
        r`Un minimum, c'est $f'$ qui passe de $-$ à $+$ (descendre puis monter). Ici c'est l'inverse.`,
        r`$f'$ passe de $+$ à $-$ en 4 : $f$ monte puis descend, son maximum est en $x = 4$.`] },
    { id: 'ind36', notion: 'variations', enonce: r`Le coût moyen $CM$ d'une entreprise vérifie $CM'(c) = 0$ et $CM''(c) > 0$. Interprétation :`,
      choix: [r`la production $c$ rend le coût moyen le plus bas (au moins localement)`, r`la production $c$ rend le coût moyen le plus élevé`, r`le coût moyen est nul pour la production $c$`], bonne: 0,
      pourquoi: [r`Tangente horizontale et courbe en coupe ($CM'' > 0$) : c'est un minimum local. En $c$, le coût par unité est le plus bas.`,
        r`Un maximum demanderait $CM''(c) < 0$ (courbe en chapeau).`,
        r`$CM'(c) = 0$ dit que la <b>pente</b> est nulle, pas le coût moyen.`] },
    { id: 'ind37', notion: 'variations', enonce: r`Le chiffre d'affaires $f$ d'une entreprise vérifie $f' > 0$ et $f'' < 0$ sur une période. Quelle phrase le décrit le mieux ?`,
      choix: [r`le CA baisse de plus en plus vite`, r`le CA augmente, mais de moins en moins vite`, r`le CA augmente de plus en plus vite`], bonne: 1,
      pourquoi: [r`$f' > 0$ : le CA augmente, il ne baisse pas.`,
        r`$f' > 0$ : le CA monte. $f'' < 0$ : $f'$ diminue, la hausse ralentit.`,
        r`« De plus en plus vite » voudrait dire que $f'$ augmente, donc $f'' > 0$.`] },
    { id: 'ind38', notion: 'variations', enonce: r`Un analyste calcule $f'(3) = 0$ pour une fonction de bénéfice et annonce : « Le bénéfice est maximal en 3. » Que lui répondre ?`,
      choix: [r`il a raison : $f'(3) = 0$ suffit, la tangente horizontale signale le sommet`, r`il a tort : $f'(3) = 0$ signifie que le bénéfice est nul en 3, pas maximal`, r`il faut encore vérifier que $f'$ passe de $+$ à $-$ en 3 : ce pourrait être un minimum, ou rien`], bonne: 2,
      pourquoi: [r`$f'(3) = 0$ donne un point critique, pas forcément un maximum : $x^3$ a une dérivée nulle en 0 sans extremum.`,
        r`$f'(3) = 0$ concerne la pente, pas le bénéfice : la tangente est horizontale en 3.`,
        r`Un point critique peut être un maximum, un minimum ou rien : il faut le changement de signe de $f'$, ou le test de la dérivée seconde.`] },
    { id: 'ind39', notion: 'marginal', enonce: r`La recette marginale d'une entreprise devient négative au-delà de 250 unités vendues. A-t-elle intérêt à vendre plus de 250 unités ?`,
      choix: [r`oui : chaque unité vendue rapporte de l'argent, donc la recette ne peut qu'augmenter`, r`non : au-delà de 250, chaque unité supplémentaire fait baisser la recette totale`, r`oui, tant que la recette totale reste positive : l'entreprise encaisse encore de l'argent`], bonne: 1,
      pourquoi: [r`Au-delà de 250, l'unité supplémentaire n'ajoute pas de recette, elle en retire : pour la vendre, il faut baisser le prix de toutes les autres.`,
        r`$R'(x) < 0$ : vendre une unité de plus réduit la recette totale. Mieux vaut ne pas dépasser 250 (et les coûts aggravent encore la situation).`,
        r`La recette totale peut rester positive tout en diminuant. Ce qui compte pour décider, c'est ce qu'apporte l'unité de plus : $R' < 0$, elle fait perdre de la recette.`] },
    { id: 'ind40', notion: 'marginal', enonce: r`Pour 100 objets, le coût marginal est de 19 € et l'entreprise vend chaque objet 25 €. Produire et vendre le 101e objet :`,
      choix: [r`augmente le bénéfice d'environ 6 €`, r`fait perdre environ 6 €`, r`rapporte 25 € de bénéfice`], bonne: 0,
      pourquoi: [r`Le 101e objet rapporte 25 € et coûte environ 19 € : le bénéfice augmente d'environ $25 - 19 = 6$ €.`,
        r`Le prix (25 €) dépasse le coût de l'objet supplémentaire (19 €) : c'est un gain, pas une perte.`,
        r`25 € est la recette de l'objet. Il faut retirer son coût, environ 19 €.`] },
    { id: 'ind41', notion: 'marginal', enonce: r`Pour 100 unités, la recette marginale vaut 30 € et le coût marginal 35 €. Vendre la 101e unité :`,
      choix: [r`augmente le bénéfice d'environ 5 €`, r`fait baisser le bénéfice d'environ 5 €`, r`rapporte 30 € de bénéfice`], bonne: 1,
      pourquoi: [r`Elle rapporte environ 30 € mais coûte environ 35 € : c'est une perte, pas un gain.`,
        r`$B'(100) = R'(100) - C'(100) = 30 - 35 = -5$ : l'unité de plus coûte plus qu'elle ne rapporte.`,
        r`30 € est une recette ; il faut retirer le coût de l'unité (35 €).`] },
    { id: 'ind42', notion: 'marginal', enonce: r`ClairIA : $B(x) = \dfrac{-x^2 + 90x - 300}{x + 20}$ en k€, pour $x$ centaines de clients. Que signifie $B(0) = -15$ ?`,
      choix: [r`ClairIA doit avoir 15 clients pour être rentable`, r`sans aucun client, ClairIA perd 15 000 € par mois : ses coûts fixes`, r`sans client, ClairIA perd 15 € par mois`], bonne: 1,
      pourquoi: [r`$B(0)$ est un montant (en k€), pas un nombre de clients. Le seuil de rentabilité se trouve en résolvant $B(x) = 0$.`,
        r`$B(0) = \dfrac{-300}{20} = -15$ k€ : sans client, il n'y a aucune recette et il reste les 15 000 € de coûts fixes.`,
        r`Attention à l'unité : $B$ est en milliers d'euros, donc $-15$ k€ $= -15\,000$ €.`] },
    { id: 'ind43', notion: 'marginal', enonce: r`ClairIA : $B'(30) = 0$ et le bénéfice est maximal en $x = 30$ (3 000 clients). Si ClairIA passe de 3 000 à 3 100 clients :`,
      choix: [r`le bénéfice ne change presque pas`, r`le bénéfice augmente fortement`, r`le bénéfice devient nul`], bonne: 0,
      pourquoi: [r`Au sommet, la tangente est horizontale : une petite variation de $x$ ne change presque pas $B$ ($B(31) \approx 29{,}98$ contre $B(30) = 30$).`,
        r`En 30, $B' = 0$ : le bénéfice a cessé d'augmenter. Au-delà, il commence même à baisser.`,
        r`Le bénéfice reste proche de son maximum (30 k€), loin de 0.`] },
    // Questions d'interprétation, complément (ajout du 4 décembre)
    { id: 'ixd1', notion: 'limites', visuel: ivCourbe([0, 4], [0, 6], [{ f: x => (Math.abs(x - 2) < .06 ? NaN : x + 1), nom: 'Cf', nomEn: .96 }], { reperes: [{ x: 2, y: 5, nom: 'point isolé', dessus: true }] }),
      enonce: r`La courbe de $f$ a un trou au point $(2 ; 3)$, et $f(2) = 5$ (le point isolé). Que peut-on conclure en $x = 2$ ?`,
      choix: [r`$\lim_{x \to 2} f(x) = 5$, puisque $f(2) = 5$ : $f$ est continue en 2`, r`$\lim_{x \to 2} f(x) = 3$, mais $f$ n'est pas continue en 2, car $f(2) \neq 3$`, r`la limite en 2 n'existe pas, puisque la valeur $f(2)$ n'est pas celle dont la courbe se rapproche`], bonne: 1,
      pourquoi: [r`La limite ne regarde pas la valeur <b>en</b> 2 : elle regarde où vont les valeurs $f(x)$ quand $x$ s'approche de 2. Des deux côtés, la courbe se rapproche de la hauteur 3, pas de 5.`,
        r`À gauche comme à droite, $f(x)$ se rapproche de 3 : la limite existe et vaut 3. Mais la continuité exige $\lim_{x \to 2} f(x) = f(2)$ (Définition 3.7), et ici $3 \neq 5$ : $f$ n'est pas continue en 2.`,
        r`La limite existe dès que les limites à gauche et à droite sont égales (Proposition 3.3) : ici, les deux valent 3. Que $f(2)$ soit ailleurs empêche la continuité, pas l'existence de la limite.`] },
    { id: 'ixd2', notion: 'limites', enonce: r`Pour obtenir $f'(2)$, on étudie $\dfrac{f(2 + h) - f(2)}{h}$, qui n'est pas défini pour $h = 0$. Un camarade en conclut : « $f'(2)$ ne peut pas exister, puisqu'on diviserait par 0. » Que lui répondre ?`,
      choix: [r`il a raison : une limite en 0 n'existe que si l'expression est définie pour $h = 0$`, r`il se trompe, et $f'(2)$ s'obtient en prenant $h = 1$, la plus petite valeur entière possible`, r`il se trompe : la limite décrit ce dont l'expression se rapproche quand $h$ tend vers 0, sans jamais prendre $h = 0$`], bonne: 2,
      pourquoi: [r`Une limite ignore ce qui se passe au point lui-même (Définition 3.5) : $\dfrac{x^2 - 9}{x - 3}$ n'est pas définie en 3, et pourtant sa limite en 3 existe et vaut 6.`,
        r`$h = 1$ donne le taux d'accroissement moyen entre 2 et 3, la pente d'une sécante. $f'(2)$ est la limite de ce taux quand $h$ devient aussi petit qu'on veut.`,
        r`C'est tout l'intérêt de la limite (Définition 3.2) : on calcule le taux pour des $h$ de plus en plus petits, jamais nuls, et on regarde vers quelle valeur il se rapproche. Si cette valeur existe, c'est $f'(2)$.`] },
    { id: 'ixd3', notion: 'limites', visuel: ivCourbe([0, 150], [0, 1300], [{ f: x => (x < 99 ? 10 * x : x < 100 ? NaN : 8 * x), nom: 'T(x)', nomEn: .96 }], { axes: ['x (unités)', 'T (€)'], reperes: [{ x: 100, y: 800, nom: '(100 ; 800)' }] }),
      enonce: r`Un fournisseur facture $T(x) = 10x$ euros pour moins de 100 unités, et $T(x) = 8x$ à partir de 100 unités (la remise porte sur toute la commande). Un client a besoin de 95 unités. Que montre le graphique, et que conclure pour lui ?`,
      choix: [r`$T$ est discontinue en 100 : 100 unités coûtent moins cher que 95 (800 € contre 950 €), il a intérêt à en commander 100`, r`$T$ est continue, puisque la courbe existe des deux côtés de 100 : commander plus coûte toujours plus cher`, r`$T$ n'est pas définie en 100 : il ne peut pas commander exactement 100 unités`], bonne: 0,
      pourquoi: [r`Juste avant 100, la facture se rapproche de 1 000 € ; à partir de 100, elle vaut 800 €. La limite à gauche (1 000) diffère de $T(100) = 800$ : la courbe saute vers le bas. 100 unités coûtent 800 €, moins que les 950 € de 95 unités.`,
        r`Exister des deux côtés ne suffit pas : il faut que les deux morceaux se raccordent. Ici, la facture tombe de presque 1 000 € à 800 € en 100 : c'est un saut, et commander plus peut coûter moins.`,
        r`$T(100) = 8 \times 100 = 800$ € existe (le point marqué). Le problème en 100 n'est pas l'existence de la valeur, c'est le saut.`] },
    { id: 'ixd4', notion: 'limites', enonce: r`Un analyste modélise le bénéfice d'une entreprise par une fonction $B$ dérivable sur $[0\,;100]$. Il veut que ce modèle montre une chute brutale du bénéfice en $x = 40$, quand un second entrepôt doit être loué. Qu'en penser ?`,
      choix: [r`c'est possible, à condition que $B'(40) = 0$`, r`c'est impossible avec ce modèle : une fonction dérivable en 40 y est continue, donc sans saut`, r`c'est possible : être dérivable veut seulement dire qu'on peut calculer $B'$ à gauche et à droite de 40`], bonne: 1,
      pourquoi: [r`$B'(40) = 0$ donne une tangente horizontale en 40 : la courbe y est lisse, sans aucun saut. Cela ne crée pas de chute brutale.`,
        r`Proposition 3.2 : dérivable en 40 entraîne continue en 40, donc $\lim_{x \to 40} B(x) = B(40)$, sans saut. Pour représenter la location du second entrepôt, il faut une fonction définie par morceaux, discontinue en 40.`,
        r`Dérivable en 40 veut dire que le nombre dérivé existe <b>en</b> 40 : le taux d'accroissement a une limite quand on s'approche de 40. Un saut l'en empêche, puisqu'il rend $B$ discontinue en 40.`] },
    { id: 'ixd5', notion: 'limites', visuel: ivCourbe([0, 12], [0, 110], [{ f: t => (t < 7 ? 100 - 100 * t / 7 : t < 7.1 ? NaN : 100 - 100 * (t - 7) / 7), nom: 'S(t)', nomEn: .96 }], { axes: ['t (jours)', 'stock (articles)'], reperes: [{ x: 7, y: 100, nom: 'livraison', dessus: true }] }),
      enonce: r`La courbe donne le stock $S(t)$ d'un magasin au jour $t$ : il baisse régulièrement, puis la livraison du jour 7 le remet à 100 articles ($S(7) = 100$). Que peut-on dire en $t = 7$ ?`,
      choix: [r`$S$ est dérivable en 7, puisqu'elle est dérivable juste avant et juste après`, r`$\lim_{t \to 7} S(t) = 50$, la moyenne entre avant et après la livraison`, r`$S$ n'a pas de limite en 7 (0 à gauche, 100 à droite), donc elle n'y est ni continue ni dérivable`], bonne: 2,
      pourquoi: [r`Être dérivable de chaque côté ne suffit pas : en 7, la courbe fait un saut. Une fonction discontinue en 7 ne peut pas y être dérivable (Proposition 3.2).`,
        r`Une limite n'est pas une moyenne. Elle existe seulement si les limites à gauche et à droite sont égales (Proposition 3.3) ; ici, 0 et 100 diffèrent.`,
        r`Juste avant la livraison, le stock se rapproche de 0 ; juste après, il vaut environ 100. Les deux limites diffèrent : pas de limite en 7, donc pas de continuité, donc pas de dérivabilité.`] },
    { id: 'ixd6', notion: 'limites', enonce: r`Un forfait téléphonique coûte $f(x) = 0{,}10\,x$ euros pour $x \le 100$ minutes, et $f(x) = 10 + 0{,}05\,(x - 100)$ au-delà. Que se passe-t-il en $x = 100$ ?`,
      choix: [r`$f$ est continue mais pas dérivable en 100 : pas de saut de facture, mais la minute passe de 0,10 € à 0,05 €`, r`$f$ est discontinue en 100, puisque la formule change et que le prix de la minute baisse à cet endroit`, r`$f$ est continue et dérivable en 100, puisque les deux formules donnent 10 € en 100`], bonne: 0,
      pourquoi: [r`Des deux côtés, la facture se rapproche de 10 €, et $f(100) = 10$ : $f$ est continue. Mais la pente vaut 0,10 à gauche et 0,05 à droite : la courbe fait un angle, comme $|x|$ en 0, et $f$ n'est pas dérivable en 100.`,
        r`Un changement de formule ne crée pas forcément de saut : il faut comparer les limites. À gauche, $0{,}10 \times 100 = 10$ ; à droite, $10 + 0 = 10$. Elles sont égales et valent $f(100)$ : $f$ est continue.`,
        r`Le raccord à 10 € prouve la continuité, pas la dérivabilité : il faut aussi que les pentes se raccordent. Ici, 0,10 € par minute avant 100 et 0,05 € après : pas de tangente unique.`] },
    { id: 'ixd7', notion: 'produit', enonce: r`Une boutique vend $q(t)$ articles au prix $p(t)$ au mois $t$ ; son chiffre d'affaires est $R(t) = q(t)\,p(t)$. Au mois 6 : $q = 200$ articles, $q' = 10$ articles par mois, $p = 15$ € et $p' = -1$ € par mois. Au mois 6, le chiffre d'affaires :`,
      choix: [r`augmente d'environ 150 € par mois, puisque les 10 ventes en plus rapportent 15 € chacune`, r`baisse d'environ 10 € par mois : on multiplie les deux variations, $R' = q' \times p' = 10 \times (-1)$`, r`baisse d'environ 50 € par mois : la baisse du prix sur 200 articles pèse plus que 10 ventes en plus`], bonne: 2,
      pourquoi: [r`150 € ($q' \times p = 10 \times 15$) ne compte que l'effet des ventes supplémentaires. La règle du produit ajoute l'effet du prix : $R' = q'p + qp'$.`,
        r`La dérivée d'un produit n'est pas le produit des dérivées (Proposition 3.7) : $R' = q'p + qp'$, pas $q'p'$.`,
        r`$R' = q'p + qp' = 10 \times 15 + 200 \times (-1) = 150 - 200 = -50$. Les ventes en plus rapportent 150 € par mois, mais la baisse de prix coûte 1 € sur chacun des 200 articles : le CA baisse.`] },
    { id: 'ixd8', notion: 'produit', enonce: r`Le coût moyen est $CM(x) = \dfrac{C(x)}{x}$, et la règle du quotient donne $CM'(x) = \dfrac{C'(x) - CM(x)}{x}$. Une entreprise a un coût marginal de 12 € et un coût moyen de 15 €. Si elle produit un peu plus, son coût moyen :`,
      choix: [r`baisse : l'unité supplémentaire coûte moins que la moyenne, elle la fait descendre`, r`augmente, puisque produire plus augmente toujours le coût total de l'entreprise`, r`baisse d'exactement 3 € par unité produite en plus, l'écart entre 15 € et 12 €`], bonne: 0,
      pourquoi: [r`$CM'(x)$ a le signe de $C'(x) - CM(x) = 12 - 15 < 0$ : le coût moyen baisse. Comme une note de 12 fait baisser une moyenne de 15.`,
        r`Le coût total augmente bien ($C' = 12 > 0$), mais il se répartit sur plus d'unités. Ce qui décide du sens du coût moyen, c'est la comparaison entre le coût de l'unité en plus (12 €) et la moyenne (15 €).`,
        r`L'écart de 3 € donne le <b>signe</b> de $CM'$, pas sa valeur : $CM'(x) = \dfrac{12 - 15}{x}$ dépend de $x$. Une unité de plus change à peine la moyenne de milliers d'unités.`] },
    { id: 'ixd9', notion: 'produit', enonce: r`La demande $D(p)$ d'un produit baisse quand son prix $p$ monte, et l'inflation fait monter ce prix avec le temps : $p'(t) > 0$. Que devient la demande au fil du temps ?`,
      choix: [r`elle augmente, puisque le prix augmente avec le temps`, r`elle baisse, car $\dfrac{dD}{dt} = D'(p) \times p'(t)$ est le produit d'un nombre négatif et d'un nombre positif`, r`on ne peut rien dire sans connaître les formules de $D$ et de $p$`], bonne: 1,
      pourquoi: [r`Le prix augmente, mais la demande réagit au prix en sens inverse : $D'(p) < 0$. Il faut combiner les deux effets.`,
        r`Règle de la chaîne (Proposition 3.9) : $\dfrac{dD}{dt} = D'(p(t)) \times p'(t)$. Ici $D' < 0$ et $p' > 0$ : le produit est négatif, la demande baisse avec le temps.`,
        r`Pour le <b>signe</b>, les formules sont inutiles : la règle de la chaîne multiplie $D'(p) < 0$ par $p'(t) > 0$, ce qui donne un nombre négatif.`] },
    { id: 'ixd10', notion: 'produit', enonce: r`La masse salariale d'une entreprise est $S = N \times w$ (effectif $N$ fois salaire moyen $w$). L'effectif est stable ($N' = 0$) et les salaires augmentent ($w' > 0$). Un collègue calcule $S' = N' \times w' = 0$ et conclut que la masse salariale ne bouge pas. Qu'en penser ?`,
      choix: [r`il se trompe : $S' = N'w + Nw' = Nw' > 0$, la masse salariale augmente`, r`il a raison : si l'effectif ne change pas, la masse salariale non plus`, r`il se trompe : $S' = N' + w' = w'$, la masse salariale augmente de $w'$ par an`], bonne: 0,
      pourquoi: [r`Règle du produit : $(Nw)' = N'w + Nw'$. Avec $N' = 0$, il reste $Nw' > 0$ : la masse salariale augmente de $N$ fois la hausse du salaire moyen.`,
        r`Un effectif stable n'empêche pas la masse salariale d'augmenter : chacun des $N$ salariés est mieux payé.`,
        r`On n'additionne pas les dérivées d'un produit. Avec $S' = w'$, une entreprise de 1 000 salariés verrait sa masse salariale augmenter comme celle d'un seul salarié : il faut multiplier $w'$ par $N$.`] },
    { id: 'ixd11', notion: 'regles', enonce: r`Deux entreprises ont pour coûts $C_A(x) = 0{,}5x^2 + 10x + 1\,000$ et $C_B(x) = 0{,}5x^2 + 10x + 200$ (en €). Laquelle a le coût marginal le plus élevé ?`,
      choix: [r`A, car ses coûts fixes sont plus élevés`, r`A pour les petites quantités, puis l'écart se réduit quand la production augmente`, r`aucune : $C_A'(x) = C_B'(x) = x + 10$ pour toute production`], bonne: 2,
      pourquoi: [r`Les coûts fixes ne changent pas quand on produit une unité de plus : la dérivée d'une constante est nulle, ils disparaissent de $C'$.`,
        r`Ce raisonnement décrit le coût <b>moyen</b> : $\dfrac{1\,000}{x}$ et $\dfrac{200}{x}$ pèsent beaucoup au début, puis de moins en moins. Le coût marginal, lui, est identique dès la première unité.`,
        r`Les deux fonctions ne diffèrent que d'une constante : $C_A'(x) = C_B'(x) = x + 10$. L'unité supplémentaire coûte autant aux deux entreprises ; seul le coût moyen de A est plus élevé.`] },
    { id: 'ixd12', notion: 'regles', enonce: r`Un atelier a pour coût $C(x) = 12x + 400$ (en €), donc $C'(x) = 12$ pour tout $x$. Que dit ce modèle ?`,
      choix: [r`le coût moyen est constant, égal à 12 € par unité quel que soit le volume`, r`chaque unité de plus coûte 12 €, mais le coût moyen baisse quand on produit plus`, r`le coût total est constant, puisque sa dérivée est constante`], bonne: 1,
      pourquoi: [r`Le coût moyen est $\dfrac{C(x)}{x} = 12 + \dfrac{400}{x}$ : il dépasse 12 € et dépend de $x$ (52 € pour 10 unités, 16 € pour 100).`,
        r`$C'(x) = 12$ : le coût marginal est constant. Mais le coût moyen $12 + \dfrac{400}{x}$ baisse, car les 400 € de coûts fixes se répartissent sur de plus en plus d'unités.`,
        r`Une dérivée constante et positive veut dire que le coût augmente toujours au même rythme (12 € par unité), pas qu'il est constant. Un coût constant aurait une dérivée nulle.`] },
    { id: 'ixd13', notion: 'regles', enonce: r`Un site compte $V(t) = 50\,t^2$ visiteurs au mois $t$, donc $V'(t) = 100\,t$. Que dit cette dérivée de l'évolution du site ?`,
      choix: [r`le gain mensuel de visiteurs grandit : environ 500 par mois au mois 5, 1 000 au mois 10`, r`le site gagne 100 nouveaux visiteurs par mois, le coefficient de la dérivée`, r`le nombre de visiteurs double chaque mois, puisque la dérivée de $t^2$ est $2t$`], bonne: 0,
      pourquoi: [r`$V'(t) = 100t$ augmente avec $t$ : la vitesse de croissance du site grandit. Au mois 5, il gagne environ 500 visiteurs par mois ; au mois 10, environ 1 000.`,
        r`100 est le coefficient devant $t$, pas la vitesse : $V'(t) = 100t$ dépend du mois. Ce serait vrai pour $V(t) = 100t$.`,
        r`Le 2 de $2t$ vient de la règle de la puissance, il ne veut pas dire « doubler ». Doubler chaque mois serait une croissance exponentielle, en $2^{t}$. Ici, $V(10) = 5\,000$ et $V(11) = 6\,050$ : +21 %, pas +100 %.`] },
    { id: 'ixd14', notion: 'taux', visuel: ivCourbe([0, 8], [0, 40], [{ f: t => 5 + 10 * Math.sqrt(t), nom: 'N(t)', nomEn: .96, nomDessous: true }], { axes: ['t (mois)', 'abonnés (milliers)'], reperes: [{ x: 0, y: 5 }, { x: 4, y: 25 }, { x: 8, y: 5 + 10 * Math.sqrt(8) }] }),
      enonce: r`La courbe donne le nombre d'abonnés $N(t)$ (en milliers) d'un service au mois $t$. On compare le taux d'accroissement moyen entre les mois 0 et 4 et celui entre les mois 4 et 8. Quelle conclusion est juste ?`,
      choix: [r`le taux est plus grand entre 4 et 8, car le nombre d'abonnés y est plus élevé`, r`le taux est plus grand entre 0 et 4 : le service gagne toujours des abonnés, mais moins vite`, r`les deux taux sont égaux, car les deux périodes durent 4 mois`], bonne: 1,
      pourquoi: [r`Être plus haut n'est pas monter plus vite. Le taux compare des hausses : de 5 à 25 milliers entre 0 et 4 (+20), d'environ 25 à 33 milliers entre 4 et 8 (+8 environ).`,
        r`Entre 0 et 4 : $\dfrac{25 - 5}{4} = 5$ milliers par mois. Entre 4 et 8 : $\dfrac{33{,}3 - 25}{4} \approx 2{,}1$. Les deux sont positifs (le service progresse), mais la progression ralentit.`,
        r`Les durées sont égales, mais pas les hausses : +20 milliers d'abord, environ +8 ensuite. Le taux divise la hausse par la durée.`] },
    { id: 'ixd15', notion: 'taux', enonce: r`Le cours $f(t)$ d'une action ($t$ en mois) est passé de 50 € début janvier à 62 € début juillet : taux d'accroissement moyen de 2 € par mois. Un journaliste écrit : « Début avril, l'action montait de 2 € par mois. » Qu'en penser ?`,
      choix: [r`c'est exact : le taux moyen donne la vitesse à chaque instant de la période`, r`c'est exact, mais seulement au milieu de la période, donc vers début avril`, r`rien ne permet de l'affirmer : début avril, la vitesse $f'$ peut valoir autre chose, et même être négative`], bonne: 2,
      pourquoi: [r`Un taux moyen résume toute la période en ne regardant que les deux bouts (Définition 3.1). Le cours a pu monter fort, baisser, puis remonter.`,
        r`Rien n'oblige la vitesse à valoir la moyenne au milieu de la période : si l'action a chuté en avril avant de remonter en juin, $f'$ y était négatif.`,
        r`La vitesse à une date précise est le nombre dérivé, limite de taux sur des intervalles de plus en plus petits (Définition 3.4). Le taux sur six mois ne dit rien de ce qui se passait début avril.`] },
    { id: 'ixd16', notion: 'taux', enonce: r`Le taux d'accroissement moyen du coût de production $C$ entre 100 et 200 unités vaut 18 € par unité. Interprétation :`,
      choix: [r`chaque unité ajoutée a coûté 18 € de plus en moyenne : 1 800 € de plus de 100 à 200 unités`, r`produire 200 unités coûte en moyenne 18 € par unité, coûts fixes compris`, r`passer de 100 à 200 unités augmente le coût total de 18 € seulement`], bonne: 0,
      pourquoi: [r`$\dfrac{C(200) - C(100)}{200 - 100} = 18$ donne $C(200) - C(100) = 18 \times 100 = 1\,800$ € : 18 € de plus par unité ajoutée, en moyenne.`,
        r`Ce serait le coût <b>moyen</b> $\dfrac{C(200)}{200}$, qui compte aussi les coûts fixes et les 100 premières unités. Le taux d'accroissement ne regarde que ce que coûtent les unités ajoutées entre 100 et 200.`,
        r`18 est une hausse <b>par unité</b> : il faut la multiplier par les 100 unités ajoutées. La hausse totale est de 1 800 €.`] },
    { id: 'ixd17', notion: 'tangente', visuel: ivCourbe([0, 10], [0, 70], [{ f: t => 5 + 10 * t - 0.5 * t * t, nom: 'f(t)', nomEn: .96, nomDessous: true }, { f: t => 37 + 6 * (t - 4), pointille: true, nom: 'tangente en A', nomEn: .7 }], { axes: ['t (mois)', 'CA (k€)'], reperes: [{ x: 4, y: 37, nom: 'A' }] }),
      enonce: r`La courbe donne le chiffre d'affaires $f(t)$ (en k€) ; on a tracé sa tangente au point A d'abscisse 4. Pour prévoir le CA du mois 6, on lit la hauteur de la tangente en $t = 6$. Cette prévision est :`,
      choix: [r`trop haute : la courbe est en chapeau, elle passe sous sa tangente, car la hausse ralentit`, r`trop basse : le chiffre d'affaires continue de monter après le mois 4`, r`exacte : la tangente touche la courbe, elle donne donc ses valeurs`], bonne: 0,
      pourquoi: [r`La tangente prolonge le rythme du mois 4 (6 k€ par mois). Comme la pente de la courbe diminue ensuite, le vrai CA monte moins : la tangente donne 49 k€, la courbe 47 k€.`,
        r`Le CA monte, mais moins vite que la tangente : la courbe reste sous elle. La prévision est donc trop haute, pas trop basse.`,
        r`La tangente ne touche la courbe qu'en A. Ailleurs, elle s'en écarte : elle approche la courbe seulement près de $t = 4$.`] },
    { id: 'ixd18', notion: 'tangente', enonce: r`La tangente à la courbe du chiffre d'affaires $f$ (en k€) au mois 10 a pour équation $y = 3t + 20$. Quelle phrase est juste ?`,
      choix: [r`au mois 10, le CA vaut 20 k€ et augmente d'environ 3 k€ par mois`, r`au mois 10, le CA vaut 50 k€ et augmente d'environ 3 k€ par mois`, r`le CA augmentera de 3 k€ par mois pendant toute l'année qui suit`], bonne: 1,
      pourquoi: [r`20 est l'ordonnée à l'origine de la tangente, sa hauteur en $t = 0$. Le CA du mois 10 est la hauteur du point de contact : $3 \times 10 + 20 = 50$.`,
        r`La tangente passe par $(10, f(10))$ : $f(10) = 3 \times 10 + 20 = 50$ k€. Sa pente donne $f'(10) = 3$ : à ce moment, le CA augmente d'environ 3 k€ par mois.`,
        r`La pente 3 décrit le rythme <b>au</b> mois 10. Ensuite, la pente de la courbe peut changer : la tangente n'est fiable que près du point de contact.`] },
    { id: 'ixd19', notion: 'tangente', enonce: r`Pour un coût $C$ (en €), on connaît $C(100) = 5\,000$ et $C'(100) = 30$. Un stagiaire estime $C(200) \approx 5\,000 + 30 \times 100 = 8\,000$ €. Que penser de cette estimation ?`,
      choix: [r`elle est fiable : la tangente donne la valeur de $C$ partout, même loin de 100`, r`il faut plutôt $C(200) \approx 5\,000 + 30 = 5\,030$ €, car $C'(100)$ est la hausse totale du coût entre 100 et 200`, r`elle est risquée : la tangente n'approche la courbe que près de 100, et le coût marginal a pu changer`], bonne: 2,
      pourquoi: [r`La tangente se confond avec la courbe seulement près du point de contact. Loin de 100, elle peut s'en écarter beaucoup.`,
        r`$C'(100) = 30$ est un coût <b>par unité</b> supplémentaire : 5 030 € serait une estimation de $C(101)$, pas de $C(200)$.`,
        r`L'approximation $C(100 + h) \approx C(100) + C'(100) \times h$ vaut pour $h$ petit. Avec $h = 100$, elle suppose que chaque unité coûte toujours 30 € de plus, alors que le coût marginal évolue avec la production.`] },
    { id: 'ixd20', notion: 'tangente', visuel: ivCourbe([0, 10], [0, 65], [{ f: t => 60 * (1 - Math.exp(-0.3 * t)), nom: 'f(t)', nomEn: .96, nomDessous: true }, { f: t => 60 * (1 - Math.exp(-0.9)) + 4.8254 * (t - 3), pointille: true, nom: 'droite tracée', nomEn: .8 }], { axes: ['t (mois)', 'ventes cumulées (milliers)'], reperes: [{ x: 3, y: 60 * (1 - Math.exp(-0.9)) }, { x: 6, y: 60 * (1 - Math.exp(-1.8)) }] }),
      enonce: r`La courbe donne les ventes cumulées $f(t)$ d'un produit. Pour connaître le rythme des ventes exactement au mois 3, le gérant trace la droite qui passe par les points d'abscisses 3 et 6, et lit sa pente. Que mesure-t-il ?`,
      choix: [r`exactement $f'(3)$, puisque la droite passe par le point d'abscisse 3`, r`le rythme moyen entre les mois 3 et 6, plus faible que $f'(3)$ car les ventes ralentissent`, r`un rythme plus fort que $f'(3)$, car la droite va plus loin dans le temps`], bonne: 1,
      pourquoi: [r`Passer par le point d'abscisse 3 ne suffit pas : cette droite recoupe la courbe en 6, c'est une sécante. La tangente en 3 aurait l'inclinaison de la courbe en ce point.`,
        r`La pente de la sécante est le taux moyen $\dfrac{f(6) - f(3)}{6 - 3} \approx 4{,}8$ milliers par mois. La courbe s'aplatit : la pente en 3 (environ 7,3) est plus forte que la moyenne sur $[3\,;6]$.`,
        r`La durée ne rend pas la pente plus forte. Comme la courbe s'aplatit après 3, la moyenne sur $[3\,;6]$ est au contraire plus faible que la pente en 3.`] },
    { id: 'ixd21', notion: 'fonction', visuel: ivCourbe([0, 10], [0, 5], [{ f: x => 4 / (1 + x), nom: 'y = B′(x)', nomEn: .96 }], { axes: ['x (centaines d\'unités)', 'k€ par centaine'] }),
      enonce: r`Attention : la courbe tracée est celle du <b>bénéfice marginal</b> $B'(x)$, pas du bénéfice. Elle reste au-dessus de l'axe et descend. Que peut-on en déduire sur le bénéfice $B$ ?`,
      choix: [r`$B$ est décroissant, puisque la courbe tracée descend`, r`$B$ est maximal en $x = 0$, là où la courbe tracée est la plus haute`, r`$B$ augmente sur tout l'intervalle, mais de moins en moins vite`], bonne: 2,
      pourquoi: [r`Le sens de variation de $B$ se lit sur le <b>signe</b> de $B'$, pas sur son sens de variation : $B' > 0$ partout, donc $B$ est croissant.`,
        r`En $x = 0$, c'est la <b>pente</b> de $B$ qui est la plus forte. Comme $B' > 0$ partout, $B$ ne fait que monter : il est au plus bas en 0, pas au plus haut.`,
        r`$B' > 0$ : chaque centaine d'unités en plus augmente le bénéfice, donc $B$ est croissant. $B'$ diminue : ce gain est de plus en plus petit, la courbe de $B$ s'aplatit.`] },
    { id: 'ixd22', notion: 'fonction', enonce: r`$P(t)$ est la population d'une ville, <b>en milliers d'habitants</b>, $t$ années après 2020, et $P'(6) = 2{,}5$. Quelle phrase est juste ?`,
      choix: [r`en 2026, la ville gagne environ 2 500 habitants par an`, r`en 2026, la ville gagne environ 2,5 habitants par an`, r`en 2026, la population augmente d'environ 2,5 % par an`], bonne: 0,
      pourquoi: [r`$P'(6)$ est en milliers d'habitants par an : 2,5 milliers, soit environ 2 500 habitants de plus par an, à ce moment-là ($t = 6$, c'est 2026).`,
        r`L'unité de $P'$ est celle de $P$ divisée par celle de $t$ : des <b>milliers</b> d'habitants par an. 2,5 correspond donc à 2 500 habitants.`,
        r`$P'$ est une vitesse en milliers d'habitants par an, pas un pourcentage. Le pourcentage serait $\dfrac{P'(6)}{P(6)}$, qui demande de connaître $P(6)$.`] },
    { id: 'ixd23', notion: 'variations', enonce: r`Le coût $C(x) = 0{,}01x^3 - 0{,}6x^2 + 20x + 300$ vérifie $C''(x) = 0{,}06x - 1{,}2$ : $C'' < 0$ avant 20 unités et $C'' > 0$ après. Interprétation économique :`,
      choix: [r`le coût total baisse jusqu'à 20 unités, puis augmente`, r`le coût de l'unité supplémentaire baisse jusqu'à 20 unités, puis augmente`, r`le coût total est minimal pour 20 unités`], bonne: 1,
      pourquoi: [r`$C''$ renseigne sur les variations de $C'$, pas de $C$. Le coût total augmente tout le temps : $C'(x) = 0{,}03x^2 - 1{,}2x + 20$ reste positif (il vaut au minimum 8, en $x = 20$).`,
        r`$C'' < 0$ puis $C'' > 0$ : le coût marginal $C'$ décroît puis croît, avec un minimum en 20. Les unités coûtent de moins en moins cher à produire jusqu'à 20, puis de plus en plus.`,
        r`Un minimum de $C$ demanderait $C'(20) = 0$. Or $C'(20) = 8 > 0$ : en 20, c'est le coût <b>marginal</b> qui est minimal (point d'inflexion de $C$).`] },
    { id: 'ixd24', notion: 'variations', visuel: ivCourbe([0, 10], [-4, 16], [{ f: x => 0.1 * x ** 3 - 1.2 * x * x + 3.6 * x - 2, nom: 'B(x)', nomEn: .96 }], { axes: ['x (centaines d\'unités)', 'B (k€)'], reperes: [{ x: 2, y: 1.2, nom: 'maximum local', dessus: true }] }),
      enonce: r`La courbe donne le bénéfice $B(x)$ d'une entreprise sur $[0\,;10]$. On a $B'(2) = 0$ et $B''(2) < 0$. Quelle production maximise le bénéfice sur $[0\,;10]$ ?`,
      choix: [r`$x = 2$, puisque $B'(2) = 0$ et $B''(2) < 0$`, r`$x = 6$, l'autre valeur où $B'$ s'annule`, r`$x = 10$, la borne de l'intervalle`], bonne: 2,
      pourquoi: [r`Le test de la dérivée seconde donne un maximum <b>local</b> en 2 : plus haut que les points voisins seulement. Or $B(2) = 1{,}2$ k€, alors que $B(10) = 14$ k€.`,
        r`En 6, $B'$ passe de $-$ à $+$ : c'est un minimum local (le bénéfice y est même négatif, $-2$ k€).`,
        r`Il faut comparer les maximums locaux et les bornes : $B(2) = 1{,}2$ et $B(10) = 14$. Après le creux en 6, le bénéfice remonte et dépasse largement le sommet local : le maximum sur $[0\,;10]$ est en 10.`] },
    { id: 'ixd25', notion: 'variations', enonce: r`Une application perd des utilisateurs : $N'(t) < 0$. Mais on observe aussi $N''(t) > 0$. Interprétation :`,
      choix: [r`les pertes ralentissent : l'application perd des utilisateurs, mais de moins en moins vite`, r`les pertes s'accélèrent : l'application perd de plus en plus d'utilisateurs chaque mois`, r`le nombre d'utilisateurs recommence à augmenter`], bonne: 0,
      pourquoi: [r`$N'' > 0$ : $N'$ augmente. Comme $N'$ est négatif, il se rapproche de 0 (par exemple de $-500$ à $-200$ par mois) : on perd encore des utilisateurs, mais moins vite.`,
        r`Perdre de plus en plus vite voudrait dire que $N'$ devient de plus en plus négatif, donc diminue : ce serait $N'' < 0$.`,
        r`Tant que $N' < 0$, $N$ baisse. $N'' > 0$ dit seulement que la baisse ralentit ; la remontée ne commencerait que si $N'$ devenait positif.`] },
    { id: 'ixd26', notion: 'marginal', visuel: ivCourbe([0, 80], [0, 3200], [{ f: x => 1000 + 10 * x, nom: 'usine A', nomEn: .96, nomDessous: true }, { f: x => 500 + 0.4 * x * x, nom: 'usine B', nomEn: .93 }], { axes: ['x (unités)', 'coût (€)'], reperes: [{ x: 50, y: 1500 }] }),
      enonce: r`Deux usines ont les coûts tracés ci-dessus. Pour 50 unités, leurs coûts totaux sont égaux (1 500 €). Le groupe veut produire une 51e unité : dans quelle usine coûtera-t-elle le moins cher ?`,
      choix: [r`dans l'usine B, dont les coûts fixes sont plus faibles`, r`dans l'usine A, dont la courbe est la moins pentue en 50`, r`indifféremment : les deux usines ont le même coût en 50`], bonne: 1,
      pourquoi: [r`Les coûts fixes (la hauteur en 0) n'entrent pas dans le coût d'une unité de plus. En 50, la courbe de B est bien plus pentue que celle de A.`,
        r`Le coût de la 51e unité est le coût marginal, la pente de la tangente en 50 : 10 € pour A (une droite de pente 10), environ $0{,}8 \times 50 = 40$ € pour B.`,
        r`Un même coût total en 50 ne dit rien de la suite : c'est la pente en 50, et non la hauteur, qui donne le coût de l'unité suivante.`] },
    { id: 'ixd27', notion: 'marginal', enonce: r`Une entreprise vend chaque unité 40 €, et son coût marginal est $C'(x) = 0{,}04x + 15$ (en €). Jusqu'à quelle production a-t-elle intérêt à aller pour maximiser son bénéfice ?`,
      choix: [r`tant que le coût marginal reste sous 40 €, soit jusqu'à 625 unités`, r`tant que le coût moyen reste sous 40 €`, r`le plus loin possible : chaque unité vendue rapporte 40 €`], bonne: 0,
      pourquoi: [r`Une unité de plus rapporte 40 € et coûte environ $C'(x)$ : elle augmente le bénéfice tant que $0{,}04x + 15 < 40$, soit $x < 625$. Au-delà, chaque unité coûte plus qu'elle ne rapporte.`,
        r`Un coût moyen sous 40 € dit que l'entreprise gagne de l'argent <b>au total</b>. Mais au-delà de 625 unités, chaque unité ajoutée coûte plus de 40 € et fait baisser ce bénéfice, même s'il reste positif.`,
        r`Rapporter 40 € ne suffit pas : il faut aussi coûter moins. Comme le coût marginal augmente avec $x$, il finit par dépasser 40 €.`] },
    { id: 'ixd28', notion: 'marginal', enonce: r`ClairIA : $R(x) = \dfrac{125x}{x + 20}$ et $B(x) = \dfrac{-x^2 + 90x - 300}{x + 20}$ (en k€, $x$ en centaines de clients), avec $B'(x) < 0$ au-delà de $x = 30$. La responsable commerciale affirme : « Passer de 3 000 à 6 000 clients doublera notre chiffre d'affaires et améliorera forcément notre bénéfice. » Qu'en penser ?`,
      choix: [r`vrai pour le chiffre d'affaires, puisqu'il y aura deux fois plus de clients, mais faux pour le bénéfice`, r`faux pour le chiffre d'affaires, mais vrai pour le bénéfice, puisque le chiffre d'affaires augmente`, r`faux sur les deux points : le CA n'augmente que de 25 % et le bénéfice baisse`], bonne: 2,
      pourquoi: [r`Le revenu moyen par client baisse quand la clientèle grandit : $R(60) = 93{,}75$ k€, seulement 1,25 fois $R(30) = 75$ k€.`,
        r`Le CA augmente, mais les coûts aussi (10 € par client), et $B' < 0$ au-delà de 30 : le bénéfice baisse, $B(60) = 18{,}75$ k€ contre $B(30) = 30$ k€.`,
        r`$R(30) = \dfrac{3\,750}{50} = 75$ et $R(60) = \dfrac{7\,500}{80} = 93{,}75$ : +25 % seulement. Et comme $B' < 0$ au-delà de 30, le bénéfice baisse : $B(60) = \dfrac{1\,500}{80} = 18{,}75$ k€.`] },
  ],
};
