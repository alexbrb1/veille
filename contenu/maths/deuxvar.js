// Chapitre 6 : fonctions à deux variables.
// Source : Cours 6_fonctions_deux_variables, Cours 6_Correction_Exercices, Lab 6 et son corrigé (notations du cours conservées).
import { fr, nb, tirer, entier } from '../../outils.js';
const r = String.raw;

const fini = Number.isFinite;
const d2 = v => fr(v, 2, true);                                   // deux décimales fixes
const pw = (v, e) => (e === 0 ? '' : e === 1 ? v : `${v}^{${e}}`); // x^e sans exposant inutile
const par = (n, d = 2) => { const s = fr(n, d); return s.startsWith('-') ? `(${s})` : s; }; // négatif entre parenthèses
const p2 = v => (v < 0 ? `(${d2(v)})` : d2(v));                    // deux décimales, négatif entre parenthèses
const signe = n => (n > 0 ? '+' : '') + fr(n);
const tous = (...v) => new Set(v.map(x => (+x).toFixed(4))).size === v.length;
const un = c => (c === 1 ? '' : c);                               // coefficient 1 non écrit

const fPoly = (x, y) => x * x * y + 3 * x * y * y - y;            // Exemple 6.3 du cours
const Q = (K, L) => 20 * Math.sqrt(K * L);                        // Cobb-Douglas du cours
const C = (x, y) => 100 + .2 * x * x + .3 * x * y + .1 * y * y;   // coût du Lab 6
const ell = (x, y) => x * x + 2 * y * y;                          // Lab 6, exercice 2

// Le camion à café : R(x, y) = 2x + 5y.
const camion = (plus = {}) => ({
  type: 'niveaux', x: [0, 60], y: [0, 50], z: [0, 360], bandes: 12, axes: ['x (cafés)', 'y (sandwichs)'],
  f: (x, y) => 2 * x + 5 * y, point: { x: 30, y: 12 },
  lecture: ({ x, y }) => { const a = Math.round(x), b = Math.round(y); return r`$R(${a}\,;${b}) = 2 \times ${a} + 5 \times ${b} = ${2 * a + 5 * b}$ €<small>${a} cafés et ${b} sandwichs</small>`; },
  ...plus,
});
// Carte du Lab 6 (exercice 2) : f(x, y) = x² + 2y², avec les points A, B, C.
const carteEll = (plus = {}) => ({
  type: 'niveaux', x: [-3.5, 3.5], y: [-2.57, 2.57], z: [0, 24], bandes: 12, f: ell, point: { x: 1, y: 1 },
  reperes: [{ x: 2, y: 0, nom: 'A' }, { x: 0, y: 1, nom: 'B' }, { x: 1, y: 1, nom: 'C' }],
  lecture: ({ x, y, z }) => r`$f(${d2(x)}\,;${d2(y)}) \approx ${d2(z)}$<small>$\nabla f = (2x\,;4y) \approx (${d2(2 * x)}\,;${d2(4 * y)})$</small>`,
  ...plus,
});
const carteQ = (plus = {}) => ({
  type: 'niveaux', x: [5, 200], y: [5, 100], z: [0, 2800], bandes: 14, axes: ['K (capital)', 'L (travail)'], f: Q, point: { x: 100, y: 25 },
  lecture: ({ x, y, z }) => r`$Q(${fr(x, 0)}\,;${fr(y, 0)}) \approx ${fr(z, 0)}$<small>$\dfrac{\partial Q}{\partial K} \approx ${d2(10 * Math.sqrt(y / x))}$ et $\dfrac{\partial Q}{\partial L} \approx ${d2(10 * Math.sqrt(x / y))}$</small>`,
  ...plus,
});
const carteC = (plus = {}) => ({
  type: 'niveaux', x: [0, 30], y: [0, 30], axes: ['x (produit A)', 'y (produit B)'], f: C, point: { x: 10, y: 20 },
  lecture: ({ x, y, z }) => r`$C(${fr(x, 1)}\,;${fr(y, 1)}) \approx ${fr(z, 1)}$ milliers d'euros<small>coûts marginaux : $C'_x \approx ${d2(.4 * x + .3 * y)}$ et $C'_y \approx ${d2(.3 * x + .2 * y)}$</small>`,
  ...plus,
});
// Coupe de f(x, y) = x²y + 3xy² − y à y = y0 fixé, avec sa tangente.
const coupePoly = (plus = {}) => ({
  type: 'courbe', x: [0, 2], y: [-5, 50], axes: ['x', 'f(x ; y₀)'],
  courbes: [{ f: (x, p) => fPoly(x, p.y0), nom: 'coupe à y = y₀', nomEn: .7 }],
  params: [{ id: 'y0', nom: '$y_0$ (fixé)', min: .5, max: 2.5, pas: .25, val: 2 }],
  point: { x: 1, tangente: true },
  lecture: ({ x, y, p }) => r`à $y = ${fr(p.y0)}$ fixé : $f(${d2(x)}\,;${fr(p.y0)}) \approx ${d2(y)}$<small>pente de la coupe : $f'_x = 2xy + 3y^2 \approx ${d2(2 * x * p.y0 + 3 * p.y0 ** 2)}$</small>`,
  ...plus,
});

export default {
  id: 'deuxvar',
  nom: 'Deux variables',
  quoi: "Quand le résultat dépend de deux choix à la fois.",
  notions: [
    /* ------------------------------------------------------------------ */
    {
      id: 'fonction', nom: 'Fonction et domaine',
      etapes: [
        { titre: 'Un résultat qui dépend de deux choix',
          texte: r`<p class="idee">Tu tiens un camion à café. Ta recette du jour dépend de deux nombres : combien de cafés tu vends, et combien de sandwichs.</p>
            <p>Un café rapporte 2 €, un sandwich 5 €. Avec $x$ cafés et $y$ sandwichs, la recette est :</p>
            <div class="regle">$$R(x,y) = 2x + 5y$$</div>
            <p>Exemple : 30 cafés et 12 sandwichs donnent $R(30\,;12) = 2 \times 30 + 5 \times 12 = 120$ €.</p>
            <p>C'est une <b>fonction de deux variables</b> : on lui donne <b>deux</b> nombres, elle en rend <b>un</b>.</p>
            <p class="note">Sur la carte, chaque point est un couple (cafés, sandwichs). Déplace-le : plus la zone est claire, plus la recette est grande.</p>`,
          visuel: camion() },
        { titre: 'La définition du cours',
          texte: r`<p>Une <b>fonction de deux variables</b> est une fonction $f$ définie sur une partie $D$ de $\mathbb{R}^2$ et à valeurs dans $\mathbb{R}$.</p>
            <div class="regle">$$(x,y) \;\longmapsto\; z = f(x,y)$$</div>
            <p>$\mathbb{R}^2$ est l'ensemble des couples de réels $(x,y)$ : c'est le plan. En économie, presque tout dépend de plusieurs choses à la fois : la production dépend du capital et du travail, l'utilité dépend des quantités de deux biens.</p>
            <p>Pour calculer une image, on remplace $x$ et $y$ par leurs valeurs, <b>dans l'ordre</b>. Exemple avec $f(x,y) = x^2y + 3xy^2 - y$ :</p>`,
          lignes: [
            [r`On remplace $x$ par 1 et $y$ par 2.`, r`f(1\,;2) = 1^2 \times 2 + 3 \times 1 \times 2^2 - 2`],
            [r`On calcule chaque terme.`, r`f(1\,;2) = 2 + 12 - 2 = 12`],
            [r`L'ordre compte : en échangeant les deux nombres, on obtient autre chose.`, r`f(2\,;1) = 2^2 \times 1 + 3 \times 2 \times 1^2 - 1 = 9`],
            [r`Remarque d'écriture : le prof note aussi $f(1,2)$ avec une virgule. Ici on sépare deux nombres par un point-virgule, pour ne pas confondre avec le nombre à virgule 1,2.`, ''],
          ] },
        { titre: 'Le graphe est une surface',
          texte: r`<p class="idee">Avec une variable, le graphe est une courbe. Avec deux variables, c'est une <b>surface</b> : au-dessus de chaque point $(x,y)$ du sol, on monte à la hauteur $z = f(x,y)$.</p>
            <div class="regle">$$\mathcal{C}_f = \{(x,y,z) \in \mathbb{R}^3 : (x,y) \in D,\; z = f(x,y)\}$$</div>
            <p>Exemple du cours : le graphe de $f(x,y) = \sqrt{1 - x^2 - y^2}$ est la <b>demi-sphère</b> supérieure de rayon 1, posée sur un disque de rayon 1.</p>
            <p class="note">On ne peut pas dessiner la surface à plat, mais on peut la <b>couper</b> en tranches. Ici on fixe $y = y_0$ et on regarde la tranche : c'est un demi-cercle. Change $y_0$ pour avancer dans la demi-sphère.</p>`,
          visuel: { type: 'courbe', x: [-1.5, 1.5], y: [0, 2.2], axes: ['x', 'z'],
            courbes: [{ f: (x, p) => { const v = 1 - x * x - p.y0 * p.y0; return v >= 0 ? Math.sqrt(v) : NaN; }, nom: 'tranche à y = y₀', nomEn: .62 }],
            params: [{ id: 'y0', nom: '$y_0$ (fixé)', min: -.9, max: .9, pas: .1, val: 0 }],
            point: { x: .4 },
            lecture: ({ x, y, p }) => (fini(y)
              ? r`$f(${d2(x)}\,;${fr(p.y0, 1)}) \approx ${d2(y)}$<small>c'est la hauteur de la surface au-dessus du point $(${d2(x)}\,;${fr(p.y0, 1)})$</small>`
              : r`Pas de surface ici<small>le point $(${d2(x)}\,;${fr(p.y0, 1)})$ est en dehors du disque de rayon 1</small>`) } },
        { titre: 'Le domaine de définition',
          texte: r`<p class="idee">Le domaine $D_f$ est l'ensemble des points $(x,y)$ pour lesquels le calcul est possible. Ce n'est plus un intervalle : c'est une <b>région du plan</b>.</p>
            <p>Les trois interdits sont les mêmes qu'avec une seule variable :</p>
            <div class="regle">$$\sqrt{u} : u \ge 0 \qquad \ln(u) : u > 0 \qquad \dfrac{1}{u} : u \neq 0$$</div>
            <p>Exemple : $f(x,y) = \sqrt{1 - x^2 - y^2}$. Il faut $1 - x^2 - y^2 \ge 0$, soit $x^2 + y^2 \le 1$.</p>
            <p>Or $x^2 + y^2$ est le carré de la distance du point $(x,y)$ à l'origine. La condition dit donc « être à une distance d'au plus 1 de l'origine » : c'est le <b>disque fermé</b> de centre $(0\,;0)$ et de rayon 1.</p>
            <p class="note">Sors le point de la zone colorée : la fonction n'a plus d'image.</p>`,
          visuel: { type: 'niveaux', x: [-1.5, 1.5], y: [-1.1, 1.1], z: [-.6, 1], bandes: 8,
            f: (x, y) => { const v = 1 - x * x - y * y; return v >= 0 ? Math.sqrt(v) : NaN; }, point: { x: .5, y: .3 },
            lecture: ({ x, y, z }) => (fini(z)
              ? r`$x^2 + y^2 \approx ${d2(x * x + y * y)} \le 1$ : dans le domaine<small>$f(${d2(x)}\,;${d2(y)}) \approx ${d2(z)}$</small>`
              : r`$x^2 + y^2 \approx ${d2(x * x + y * y)} > 1$ : hors du domaine<small>il faudrait la racine carrée d'un nombre négatif</small>`) } },
        { titre: 'Exemple résolu : reconnaître la région',
          texte: r`<p><b>Méthode :</b> on écrit la condition, puis on reconnaît la région qu'elle décrit.</p>
            <div class="piege"><b>Fermé ou ouvert ?</b> Avec $\ge$ ou $\le$, le bord fait partie du domaine : on dit <b>fermé</b>. Avec $>$, $<$ ou $\neq$, le bord est exclu : on dit <b>ouvert</b>.</div>`,
          lignes: [
            [r`$\ln(x+y)$ : l'intérieur d'un logarithme doit être strictement positif.`, r`x + y > 0 \iff y > -x`],
            [r`C'est tout ce qui est au-dessus de la droite $y = -x$, droite exclue : un <b>demi-plan ouvert</b>.`, ''],
            [r`$\dfrac{1}{xy}$ : le dénominateur ne doit pas s'annuler. Un produit est nul dès que l'un des facteurs est nul.`, r`xy \neq 0 \iff x \neq 0 \text{ et } y \neq 0`],
            [r`C'est le <b>plan privé des deux axes</b>.`, ''],
            [r`$\sqrt{x+y-1}$ : l'intérieur d'une racine doit être positif ou nul.`, r`x + y - 1 \ge 0 \iff y \ge 1 - x`],
            [r`C'est le <b>demi-plan fermé</b> situé au-dessus de la droite $x + y = 1$, droite comprise.`, ''],
            [r`$\ln(xy)$ : il faut $xy > 0$, donc $x$ et $y$ non nuls et de même signe.`, r`(x > 0 \text{ et } y > 0) \quad\text{ou}\quad (x < 0 \text{ et } y < 0)`],
            [r`C'est la réunion du <b>premier quadrant ouvert</b> et du <b>troisième quadrant ouvert</b> ; les axes sont exclus. C'est ce domaine que montre la carte.`, ''],
          ],
          visuel: { type: 'niveaux', x: [-3, 3], y: [-2.2, 2.2], z: [-4, 2], bandes: 12,
            f: (x, y) => (x * y > 0 ? Math.log(x * y) : NaN), point: { x: 1, y: 1 },
            lecture: ({ x, y, z }) => (fini(z)
              ? r`$xy \approx ${d2(x * y)} > 0$ : dans le domaine<small>$\ln(xy) \approx ${d2(z)}$</small>`
              : r`$xy \approx ${d2(x * y)}$ : hors du domaine<small>$x$ et $y$ doivent être non nuls et de même signe</small>`) } },
        { titre: 'Deux conditions à la fois',
          texte: r`<p>Quand la formule contient deux interdits, il faut respecter <b>les deux en même temps</b>.</p>
            <p>Exemple (Lab 6) : $k(x,y) = \ln(x - y) + \sqrt{y}$.</p>`,
          lignes: [
            [r`Le logarithme impose une inégalité <b>stricte</b>.`, r`x - y > 0 \iff y < x`],
            [r`La racine impose une inégalité <b>large</b>.`, r`y \ge 0`],
            [r`On réunit les deux conditions.`, r`0 \le y < x`],
            [r`C'est la région située sous la droite $y = x$ (droite exclue) et au-dessus de l'axe des abscisses (axe inclus). On a alors forcément $x > 0$.`, ''],
          ],
          visuel: { type: 'niveaux', x: [-1, 4], y: [-1, 2.67], z: [-3, 3], bandes: 12,
            f: (x, y) => (x - y > 0 && y >= 0 ? Math.log(x - y) + Math.sqrt(y) : NaN), point: { x: 2, y: 1 },
            lecture: ({ x, y, z }) => (fini(z)
              ? r`$0 \le ${d2(y)} < ${d2(x)}$ : dans le domaine<small>$k(${d2(x)}\,;${d2(y)}) \approx ${d2(z)}$</small>`
              : r`Hors du domaine<small>${y < 0 ? r`$y < 0$ : la racine $\sqrt{y}$ n'existe pas` : r`$y \ge x$ : le logarithme $\ln(x-y)$ n'existe pas`}</small>`) } },
        { titre: 'À toi',
          question: { enonce: r`Le domaine de définition de $f(x,y) = \ln(x + y)$ est :`,
            choix: [r`le demi-plan ouvert $x + y > 0$`, r`le demi-plan fermé $x + y \ge 0$`, r`le quart de plan $x > 0$ et $y > 0$`], bonne: 0,
            pourquoi: [r`L'intérieur d'un logarithme doit être strictement positif : $x + y > 0$.`,
              r`Sur la droite $x + y = 0$, on aurait $\ln(0)$, qui n'existe pas. L'inégalité est stricte : le bord est exclu.`,
              r`C'est trop restrictif. C'est la <b>somme</b> qui doit être positive, pas chaque nombre : le point $(3\,;-1)$ convient, car $\ln(2)$ existe.`] } },
      ],
      formules: [
        { tex: r`(x,y) \longmapsto z = f(x,y), \qquad (x,y) \in D_f \subset \mathbb{R}^2`, quand: 'Fonction de deux variables : deux nombres en entrée, un en sortie.', mots: 'fonction deux variables définition domaine' },
        { tex: r`\sqrt{u} : u \ge 0 \qquad \ln(u) : u > 0 \qquad \dfrac{1}{u} : u \neq 0`, quand: 'Les trois conditions pour trouver un domaine de définition.', mots: 'domaine définition racine ln quotient condition' },
        { tex: r`\mathcal{C}_f = \{(x,y,z) \in \mathbb{R}^3 : (x,y) \in D,\; z = f(x,y)\}`, quand: 'Le graphe d\'une fonction de deux variables : une surface.', mots: 'graphe surface' },
        { tex: r`x^2 + y^2 \le R^2 : \text{disque fermé de centre } (0\,;0) \text{ et de rayon } R`, quand: 'Reconnaître un disque (avec une inégalité stricte : disque ouvert).', mots: 'disque cercle rayon domaine fermé ouvert' },
      ],
      cartes: [
        { recto: r`Qu'est-ce que le domaine de définition de $f(x,y)$ ?`, verso: r`L'ensemble des points $(x,y)$ du plan qui ont une image par $f$. C'est une région du plan.` },
        { recto: r`Domaine de $\sqrt{1 - x^2 - y^2}$ ?`, verso: r`$x^2 + y^2 \le 1$ : le disque <b>fermé</b> de centre $(0\,;0)$ et de rayon 1.` },
        { recto: r`Domaine de $\ln(xy)$ ?`, verso: r`$xy > 0$ : $x$ et $y$ de même signe. Premier et troisième quadrants ouverts, axes exclus.` },
        { recto: r`Quand un domaine est-il « fermé », quand est-il « ouvert » ?`, verso: r`Fermé : le bord est inclus ($\ge$, $\le$). Ouvert : le bord est exclu ($>$, $<$, $\neq$).` },
        { recto: r`À quoi ressemble le graphe d'une fonction de deux variables ?`, verso: r`À une surface dans l'espace : la hauteur au-dessus de $(x,y)$ est $z = f(x,y)$.` },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'niveaux', nom: 'Courbes de niveau',
      etapes: [
        { titre: "L'idée : toutes les façons d'obtenir le même résultat",
          texte: r`<p class="idee">Reprends le camion à café, $R(x,y) = 2x + 5y$. Il y a plein de façons de faire 150 € : 75 cafés et aucun sandwich, 50 cafés et 10 sandwichs, 25 cafés et 20 sandwichs…</p>
            <p>Tous ces points $(x\,;y)$ forment une ligne sur la carte : c'est la <b>courbe de niveau</b> 150.</p>
            <p>C'est le principe des lignes d'altitude sur une carte de randonnée : tant que tu marches sur la ligne, tu restes à la même hauteur.</p>
            <p class="note">Le point est attaché à la ligne blanche. Fais-le glisser : les quantités changent, la recette ne bouge pas. Le curseur change de niveau.</p>`,
          visuel: camion({ point: { x: 25 },
            params: [{ id: 'k', nom: 'niveau $k$', min: 120, max: 240, pas: 30, val: 150, unite: ' €' }],
            contrainte: (x, p) => (p.k - 2 * x) / 5,
            lecture: ({ x, p }) => { const a = Math.round(x * 10) / 10, b = (p.k - 2 * a) / 5; // valeurs arrondies cohérentes : l'égalité affichée est exacte
              return r`${nb(a, 1)} cafés et ${nb(b, 2)} sandwichs<small>recette : $2 \times ${fr(a, 1)} + 5 \times ${fr(b, 2)} = ${p.k}$ €, toujours la même</small>`; } }) },
        { titre: 'La définition',
          texte: r`<div class="regle">$$C_k = \{(x,y) \in D : f(x,y) = k\}$$</div>
            <p>Pour un réel $k$, la <b>courbe de niveau $k$</b> de $f$ est l'ensemble des points du domaine où $f$ vaut exactement $k$ (quand cet ensemble n'est pas vide).</p>
            <p><b>Méthode :</b> on écrit l'équation $f(x,y) = k$, puis on reconnaît la courbe (droite, cercle, hyperbole…).</p>
            <p>En économie, les courbes de niveau portent un nom :</p>
            <ul><li><b>isoquante</b> : toutes les combinaisons (capital, travail) qui donnent la <b>même production</b> ;</li>
            <li><b>courbe d'indifférence</b> : tous les paniers de deux biens qui donnent la <b>même utilité</b>.</li></ul>
            <p class="note">Sur les cartes de ce chapitre, chaque limite entre deux bandes de couleur est une courbe de niveau.</p>` },
        { titre: 'Exemple résolu : des cercles',
          texte: r`<p>Courbes de niveau de $f(x,y) = x^2 + y^2$.</p>
            <div class="piege"><b>Piège.</b> Le rayon est $\sqrt{k}$, pas $k$. La courbe de niveau 9 est un cercle de rayon 3.</div>`,
          lignes: [
            [r`On écrit l'équation de la courbe de niveau $k$.`, r`x^2 + y^2 = k`],
            [r`$x^2 + y^2$ est le carré de la distance à l'origine. Si $k > 0$, les points situés à la distance $\sqrt{k}$ de l'origine forment un cercle.`, r`C_k : \text{cercle de centre } (0\,;0) \text{ et de rayon } \sqrt{k}`],
            [r`Si $k = 0$ : seul le point $(0\,;0)$ convient.`, r`x^2 + y^2 = 0 \iff x = y = 0`],
            [r`Si $k < 0$ : impossible, une somme de carrés n'est jamais négative. Il n'y a aucun point.`, r`C_k \text{ est vide}`],
          ],
          visuel: { type: 'niveaux', x: [-3, 3], y: [-2.2, 2.2], z: [0, 14], bandes: 14, f: (x, y) => x * x + y * y, point: { x: 1, y: 2 },
            lecture: ({ x, y, z }) => r`$f(${d2(x)}\,;${d2(y)}) \approx ${d2(z)}$<small>tu es sur la courbe de niveau $k \approx ${d2(z)}$ : un cercle de rayon $\sqrt{k} \approx ${d2(Math.sqrt(z))}$</small>` } },
        { titre: 'Exemple résolu : des hyperboles',
          texte: r`<p>Fonction de Cobb-Douglas $f(x,y) = \sqrt{xy}$, pour $x, y > 0$.</p>`,
          lignes: [
            [r`Équation de la courbe de niveau $k$ (avec $k > 0$).`, r`\sqrt{xy} = k`],
            [r`On élève au carré pour faire disparaître la racine.`, r`xy = k^2`],
            [r`On isole $y$ : c'est une hyperbole.`, r`y = \dfrac{k^2}{x}`],
            [r`Lecture : sur une même courbe, si $x$ double, $y$ est divisé par 2. En économie, c'est une <b>isoquante</b> : on peut remplacer du travail par du capital sans changer la production.`, ''],
          ],
          visuel: { type: 'niveaux', x: [.2, 8], y: [.2, 5.92], z: [0, 7], bandes: 14, f: (x, y) => Math.sqrt(x * y), point: { x: 2 },
            params: [{ id: 'k', nom: 'niveau $k$', min: 1, max: 3, pas: .5, val: 2 }],
            contrainte: (x, p) => p.k * p.k / x,
            lecture: ({ x, y, p }) => r`$x \approx ${d2(x)}$ et $y = \dfrac{${fr(p.k * p.k)}}{x} \approx ${d2(y)}$<small>$\sqrt{xy} = ${fr(p.k)}$ : la valeur ne change pas le long de la courbe</small>` } },
        { titre: 'Lire une carte de niveaux',
          texte: r`<p>Lab 6 : la carte montre les courbes de niveau de $f(x,y) = x^2 + 2y^2$ (ici une courbe tous les 2). Ce sont des ellipses.</p>
            <ul><li>$A = (2\,;0)$ est sur la courbe de niveau 4 : $f(A) = 4$.</li>
            <li>$B = (0\,;1)$ est sur la courbe de niveau 2 : $f(B) = 2$.</li>
            <li>$C = (1\,;1)$ est entre les courbes 2 et 4 : on estime $f(C) \approx 3$. Le calcul confirme : $1 + 2 = 3$.</li></ul>
            <p class="idee">Courbes serrées : la fonction varie vite. Courbes espacées : elle varie lentement.</p>
            <p>Ici les courbes sont plus serrées dans la direction verticale : les niveaux 2, 4, 8 sont atteints en $y = 1$ ; $1{,}41$ ; $2$ sur l'axe vertical, contre $x = 1{,}41$ ; $2$ ; $2{,}83$ sur l'axe horizontal. Donc $f$ varie plus vite quand $y$ change que quand $x$ change.</p>`,
          visuel: carteEll({ lecture: ({ x, y, z }) => r`$f(${d2(x)}\,;${d2(y)}) = ${p2(x)}^2 + 2 \times ${p2(y)}^2 \approx ${d2(z)}$<small>tu es sur la courbe de niveau $k \approx ${d2(z)}$</small>` }) },
        { titre: 'Quand la courbe de niveau est vide',
          texte: r`<p>Exercice du cours : $f(x,y) = \ln(4 - x^2 - y^2)$, définie sur le disque ouvert de centre $(0\,;0)$ et de rayon 2. Pour quelles valeurs de $k$ la courbe $C_k$ existe-t-elle ?</p>`,
          lignes: [
            [r`On écrit l'équation et on enlève le logarithme avec l'exponentielle.`, r`\ln(4 - x^2 - y^2) = k \iff 4 - x^2 - y^2 = e^{k}`],
            [r`On isole $x^2 + y^2$.`, r`x^2 + y^2 = 4 - e^{k}`],
            [r`Un carré de distance ne peut pas être négatif : il faut $4 - e^{k} \ge 0$.`, r`e^{k} \le 4 \iff k \le \ln 4 \approx 1{,}39`],
            [r`Si $k < \ln 4$ : un cercle.`, r`C_k : \text{cercle de centre } (0\,;0) \text{ et de rayon } \sqrt{4 - e^{k}}`],
            [r`Si $k = \ln 4$ : le seul point $(0\,;0)$, là où $f$ atteint sa plus grande valeur. Si $k > \ln 4$ : $C_k$ est vide.`, ''],
          ],
          visuel: { type: 'niveaux', x: [-3, 3], y: [-2.2, 2.2], z: [-3, 1.4], bandes: 11,
            f: (x, y) => { const v = 4 - x * x - y * y; return v > 0 ? Math.log(v) : NaN; }, point: { x: 1, y: 1 },
            lecture: ({ x, y, z }) => (fini(z)
              ? r`$f(${d2(x)}\,;${d2(y)}) \approx ${d2(z)}$<small>jamais plus que $\ln 4 \approx 1{,}39$, la valeur au centre</small>`
              : r`Hors du domaine<small>$x^2 + y^2 \approx ${d2(x * x + y * y)} \ge 4$</small>`) } },
        { titre: 'À toi',
          question: { enonce: r`La courbe de niveau $9$ de $f(x,y) = x^2 + y^2$ est :`,
            choix: [r`un cercle de rayon $3$`, r`un cercle de rayon $9$`, r`un cercle de rayon $81$`], bonne: 0,
            pourquoi: [r`$x^2 + y^2 = 9$ : cercle de centre $(0\,;0)$ et de rayon $\sqrt{9} = 3$.`,
              r`Tu as pris $k$ pour le rayon. Dans $x^2 + y^2 = k$, $k$ est le <b>carré</b> du rayon : le rayon vaut $\sqrt{9} = 3$.`,
              r`Tu as élevé au carré au lieu de prendre la racine : le rayon vaut $\sqrt{9} = 3$.`] } },
      ],
      formules: [
        { tex: r`C_k = \{(x,y) \in D : f(x,y) = k\}`, quand: 'Courbe de niveau k : tous les points où f vaut k.', mots: 'courbe niveau définition isoquante indifférence' },
        { tex: r`x^2 + y^2 = k \;(k > 0) : \text{cercle de centre } (0\,;0) \text{ et de rayon } \sqrt{k}`, quand: 'Courbes de niveau de x² + y².', mots: 'cercle rayon niveau' },
        { tex: r`\sqrt{xy} = k \iff xy = k^2 \iff y = \dfrac{k^2}{x}`, quand: 'Courbes de niveau d\'une Cobb-Douglas : des hyperboles.', mots: 'hyperbole cobb douglas isoquante niveau' },
      ],
      cartes: [
        { recto: r`Qu'est-ce que la courbe de niveau $k$ de $f$ ?`, verso: r`L'ensemble des points $(x,y)$ du domaine où $f(x,y) = k$.` },
        { recto: r`Courbe de niveau $k > 0$ de $x^2 + y^2$ ?`, verso: r`Un cercle de centre $(0\,;0)$ et de rayon $\sqrt{k}$ (pas $k$).` },
        { recto: r`Qu'est-ce qu'une isoquante ?`, verso: r`Une courbe de niveau de la fonction de production : les combinaisons $(K\,;L)$ qui donnent la même production.` },
        { recto: r`Qu'est-ce qu'une courbe d'indifférence ?`, verso: r`Une courbe de niveau de la fonction d'utilité : les paniers qui donnent la même satisfaction.` },
        { recto: r`Sur une carte, que signifient des courbes de niveau serrées ?`, verso: r`La fonction varie vite dans cette direction.` },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'partielles', nom: 'Dérivées partielles',
      etapes: [
        { titre: "On ne bouge qu'une variable à la fois",
          texte: r`<p class="idee">Camion à café, $R(x,y) = 2x + 5y$. Si tu vends <b>un café de plus</b> sans toucher aux sandwichs, la recette monte de 2 €. Un <b>sandwich de plus</b> sans toucher aux cafés : elle monte de 5 €.</p>
            <p>Ces deux nombres sont les <b>dérivées partielles</b> de $R$ :</p>
            <div class="regle">$$\dfrac{\partial R}{\partial x} = 2 \qquad \dfrac{\partial R}{\partial y} = 5$$</div>
            <p>« Partielle », parce qu'on ne regarde qu'une partie du mouvement : <b>une seule variable bouge, l'autre reste fixe</b>.</p>
            <p>Le symbole $\partial$ se lit « d rond ». $\dfrac{\partial R}{\partial x}$ est la dérivée de $R$ par rapport à $x$.</p>
            <p class="note">Ici les deux valeurs sont les mêmes partout, parce que la formule est très simple. En général, elles dépendent du point où l'on se trouve.</p>` },
        { titre: "La définition : la pente d'une coupe",
          texte: r`<p>On fixe $y = y_0$. Il ne reste qu'une variable, $x$ : on obtient une fonction ordinaire $x \mapsto f(x, y_0)$, appelée <b>fonction partielle</b>. Sa courbe est une <b>coupe</b> de la surface.</p>
            <p class="idee">La dérivée partielle par rapport à $x$ est la pente de cette coupe.</p>
            <div class="regle">$$\dfrac{\partial f}{\partial x}(x_0,y_0) = f'_x(x_0,y_0) = \lim_{h \to 0} \dfrac{f(x_0+h,\,y_0) - f(x_0,y_0)}{h}$$ $$\dfrac{\partial f}{\partial y}(x_0,y_0) = f'_y(x_0,y_0) = \lim_{h \to 0} \dfrac{f(x_0,\,y_0+h) - f(x_0,y_0)}{h}$$</div>
            <p>Deux notations pour la même chose : $\dfrac{\partial f}{\partial x}$ et $f'_x$. C'est la dérivée habituelle, appliquée à la fonction partielle.</p>
            <p class="note">Le graphique montre la coupe de $f(x,y) = x^2y + 3xy^2 - y$ à $y = y_0$ fixé, avec sa tangente. Change $y_0$ : on change de coupe, donc de pente.</p>`,
          visuel: coupePoly() },
        { titre: "En pratique : l'autre variable devient un nombre",
          texte: r`<p class="idee">Pour calculer $f'_x$, on fait comme si $y$ était un nombre fixé (pense « $y = 7$ ») et on dérive par rapport à $x$ avec les règles habituelles. Pour $f'_y$, c'est $x$ qui joue le rôle du nombre.</p>
            <div class="piege"><b>Piège.</b> « Constante » ne veut pas dire « disparaît ». Une constante <b>toute seule</b> a une dérivée nulle, mais une constante <b>en facteur</b> reste en facteur.</div>
            <p>Trois cas reviennent tout le temps :</p>`,
          lignes: [
            [r`$y$ <b>multiplie</b> une expression en $x$ : c'est un coefficient, il reste. Comme $(7x^2)' = 14x$.`, r`\dfrac{\partial}{\partial x}\big(x^2y\big) = 2xy`],
            [r`Pareil avec $y^2$ : c'est encore un coefficient. Comme $(3 \times 49\,x)' = 3 \times 49$.`, r`\dfrac{\partial}{\partial x}\big(3xy^2\big) = 3y^2`],
            [r`Un terme <b>sans aucun $x$</b> est une constante : sa dérivée est 0. Comme $(-7)' = 0$.`, r`\dfrac{\partial}{\partial x}\big(-y\big) = 0`],
            [r`Par rapport à $y$, les rôles s'échangent : cette fois $x^2$ est le coefficient.`, r`\dfrac{\partial}{\partial y}\big(x^2y\big) = x^2`],
          ] },
        { titre: "Exemple résolu : l'Exemple 6.3 du cours",
          texte: r`<p>$f(x,y) = x^2y + 3xy^2 - y$. Calculer $f'_x$ et $f'_y$, puis leurs valeurs en $(1\,;2)$.</p>`,
          lignes: [
            [r`Par rapport à $x$ ($y$ fixé), terme par terme : $x^2y$ donne $2xy$, $3xy^2$ donne $3y^2$, $-y$ donne 0.`, r`f'_x = 2xy + 3y^2`],
            [r`Par rapport à $y$ ($x$ fixé) : $x^2y$ donne $x^2$, $3xy^2$ donne $3x \times 2y = 6xy$, $-y$ donne $-1$.`, r`f'_y = x^2 + 6xy - 1`],
            [r`On remplace $x$ par 1 et $y$ par 2.`, r`f'_x(1\,;2) = 4 + 12 = 16 \qquad f'_y(1\,;2) = 1 + 12 - 1 = 12`],
            [r`<b>Lecture.</b> $f'_x(1\,;2) = 16 > 0$ : en partant de $(1\,;2)$ et en augmentant légèrement $x$ à $y = 2$ fixé, $f$ augmente d'environ 16 unités par unité de $x$.`, ''],
          ],
          visuel: { type: 'niveaux', x: [0, 3], y: [0, 3], f: fPoly, point: { x: 1, y: 2 },
            lecture: ({ x, y, z }) => r`$f(${d2(x)}\,;${d2(y)}) \approx ${d2(z)}$<small>$f'_x \approx ${d2(2 * x * y + 3 * y * y)}$ (un petit pas vers la droite) et $f'_y \approx ${d2(x * x + 6 * x * y - 1)}$ (un petit pas vers le haut)</small>` } },
        { titre: 'Avec une exponentielle ou un logarithme',
          texte: r`<p>Les règles du chapitre « ln et exp » restent valables : $(e^{u})' = u'\,e^{u}$ et $(\ln u)' = \dfrac{u'}{u}$. Seule nouveauté : $u'$ est la dérivée de $u$ <b>par rapport à la variable choisie</b>.</p>`,
          lignes: [
            [r`$g(x,y) = e^{xy} + x\ln(y)$, dérivée en $x$. Dans $e^{xy}$, $u = xy$ donne $u' = y$. Dans $x\ln(y)$, $\ln(y)$ est un coefficient.`, r`g'_x = y\,e^{xy} + \ln(y)`],
            [r`Même fonction, dérivée en $y$. Cette fois $u' = x$, et $x$ est un coefficient devant $\ln(y)$.`, r`g'_y = x\,e^{xy} + \dfrac{x}{y}`],
            [r`En $(1\,;1)$ : $e^{1 \times 1} = e$ et $\ln(1) = 0$.`, r`g'_x(1\,;1) = e \qquad g'_y(1\,;1) = e + 1`],
            [r`$h(x,y) = \ln(x^2 + y^2)$ : $u = x^2 + y^2$ donne $u' = 2x$ en $x$, et $u' = 2y$ en $y$.`, r`h'_x = \dfrac{2x}{x^2+y^2} \qquad h'_y = \dfrac{2y}{x^2+y^2}`],
            [r`En $(1\,;2)$, le dénominateur vaut $1 + 4 = 5$.`, r`h'_x(1\,;2) = \dfrac{2}{5} \qquad h'_y(1\,;2) = \dfrac{4}{5}`],
            [r`Astuce du cours : $\ln(xy) = \ln x + \ln y$. Pour $f(x,y) = x\,e^{y} + \ln(xy)$ avec $x, y > 0$ :`, r`f'_x = e^{y} + \dfrac{1}{x} \qquad f'_y = x\,e^{y} + \dfrac{1}{y}`],
          ] },
        { titre: 'Avec un quotient',
          texte: r`<p>Règle du quotient : $\left(\dfrac{u}{v}\right)' = \dfrac{u'v - uv'}{v^2}$, en dérivant $u$ et $v$ par rapport à la variable choisie.</p>
            <p>Exemple (Lab 6) : $k(x,y) = \dfrac{x+y}{x-y}$, pour $x \neq y$.</p>`,
          lignes: [
            [r`En $x$ : $u = x + y$ donne $u' = 1$, et $v = x - y$ donne $v' = 1$.`, r`k'_x = \dfrac{1 \times (x-y) - (x+y) \times 1}{(x-y)^2} = \dfrac{-2y}{(x-y)^2}`],
            [r`En $y$ : $u' = 1$, mais $v' = -1$. Attention au signe.`, r`k'_y = \dfrac{1 \times (x-y) - (x+y) \times (-1)}{(x-y)^2} = \dfrac{2x}{(x-y)^2}`],
            [r`En $(3\,;1)$ : $(x-y)^2 = 2^2 = 4$.`, r`k'_x(3\,;1) = \dfrac{-2}{4} = -\dfrac{1}{2} \qquad k'_y(3\,;1) = \dfrac{6}{4} = \dfrac{3}{2}`],
          ] },
        { titre: 'À toi',
          question: { enonce: r`Pour $f(x,y) = x^2y$, la dérivée partielle $\dfrac{\partial f}{\partial x}$ vaut :`,
            choix: [r`$2xy$`, r`$x^2$`, r`$2x$`], bonne: 0,
            pourquoi: [r`$y$ est un coefficient : $(x^2)' = 2x$, multiplié par $y$.`,
              r`C'est $\dfrac{\partial f}{\partial y}$ : tu as dérivé par rapport à $y$. Ici c'est $x$ qui varie.`,
              r`Le facteur $y$ a disparu. Une constante en facteur reste en facteur : $2x \times y$.`] } },
      ],
      formules: [
        { tex: r`\dfrac{\partial f}{\partial x}(x_0,y_0) = f'_x(x_0,y_0) = \lim_{h \to 0} \dfrac{f(x_0+h,\,y_0) - f(x_0,y_0)}{h}`, quand: 'Définition de la dérivée partielle par rapport à x (pour y : on ajoute h à y₀).', mots: 'dérivée partielle définition limite' },
        { tex: r`f'_x : y \text{ constant, on dérive en } x \qquad f'_y : x \text{ constant, on dérive en } y`, quand: 'La méthode de calcul.', mots: 'dérivée partielle calcul constante méthode' },
        { tex: r`\dfrac{\partial}{\partial x}\big(e^{u}\big) = u'_x\,e^{u} \qquad \dfrac{\partial}{\partial x}\big(\ln u\big) = \dfrac{u'_x}{u}`, quand: 'Exponentielle et logarithme : on multiplie par la dérivée de l\'intérieur par rapport à la variable choisie.', mots: 'dérivée partielle exp ln chaîne' },
        { tex: r`\left(\dfrac{u}{v}\right)' = \dfrac{u'v - uv'}{v^2}`, quand: 'Quotient, avec u\' et v\' pris par rapport à la variable choisie.', mots: 'dérivée partielle quotient' },
      ],
      cartes: [
        { recto: r`Comment calcule-t-on $\dfrac{\partial f}{\partial x}$ ?`, verso: r`On considère $y$ comme une constante et on dérive par rapport à $x$.` },
        { recto: r`$\dfrac{\partial}{\partial x}\big(x^2y\big) = \;?$ et $\dfrac{\partial}{\partial y}\big(x^2y\big) = \;?$`, verso: r`$2xy$ et $x^2$.` },
        { recto: r`$\dfrac{\partial}{\partial x}\big(y^3\big) = \;?$`, verso: r`$0$ : un terme sans $x$ est une constante quand on dérive en $x$.` },
        { recto: r`Que signifie $f'_x(1\,;2) = 16$ ?`, verso: r`En partant de $(1\,;2)$, si $x$ augmente un peu à $y$ fixé, $f$ augmente d'environ 16 par unité de $x$.` },
        { recto: r`$\dfrac{\partial}{\partial x}\big(e^{xy}\big) = \;?$`, verso: r`$y\,e^{xy}$ : on multiplie par la dérivée de $xy$ par rapport à $x$.` },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'marginales', nom: 'Productivités et coûts marginaux',
      etapes: [
        { titre: 'Marginal veut dire : pour une unité de plus',
          texte: r`<p class="idee">Une usine produit avec des machines (le capital $K$) et des salariés (le travail $L$). Question de patron : « si j'embauche une personne de plus, sans acheter de machine, combien je produis en plus ? »</p>
            <p>La réponse est une dérivée partielle : on fait bouger $L$, on fixe $K$.</p>
            <ul><li>$\dfrac{\partial Q}{\partial K}$ : <b>productivité marginale du capital</b>. À travail fixé, ce qu'apporte environ une unité de capital en plus.</li>
            <li>$\dfrac{\partial Q}{\partial L}$ : <b>productivité marginale du travail</b>. À capital fixé, ce qu'apporte environ une unité de travail en plus.</li></ul>
            <p>De même, pour un coût $C(x,y)$ qui dépend des quantités de deux produits, $C'_x$ et $C'_y$ sont les <b>coûts marginaux</b> : ce que coûte environ une unité de plus de l'un, l'autre restant fixe.</p>
            <p class="note">« Environ », parce qu'une dérivée donne la pente au point où l'on est. Pour une petite variation, c'est une très bonne estimation.</p>` },
        { titre: r`Exemple du cours : $Q = 20\sqrt{KL}$`,
          texte: r`<p>Une entreprise produit $Q(K,L) = 20\sqrt{KL}$ unités avec $K$ unités de capital et $L$ unités de travail.</p>`,
          lignes: [
            [r`On écrit la racine comme une puissance $\tfrac12$ : c'est plus facile à dériver.`, r`Q = 20\,K^{1/2}L^{1/2}`],
            [r`En $K$ ($L$ fixé) : $K^{1/2}$ donne $\tfrac12 K^{-1/2}$, et $L^{1/2}$ reste en facteur.`, r`\dfrac{\partial Q}{\partial K} = 20 \times \tfrac12\,K^{-1/2}L^{1/2} = 10\sqrt{\dfrac{L}{K}}`],
            [r`En $L$ ($K$ fixé) : même calcul, rôles échangés.`, r`\dfrac{\partial Q}{\partial L} = 10\sqrt{\dfrac{K}{L}}`],
            [r`En $(K\,;L) = (100\,;25)$ : $\sqrt{100 \times 25} = \sqrt{2\,500} = 50$.`, r`Q(100\,;25) = 20 \times 50 = 1\,000`],
            [r`$\sqrt{25/100} = \sqrt{0{,}25} = 0{,}5$ et $\sqrt{100/25} = \sqrt{4} = 2$.`, r`\dfrac{\partial Q}{\partial K} = 10 \times 0{,}5 = 5 \qquad \dfrac{\partial Q}{\partial L} = 10 \times 2 = 20`],
          ],
          visuel: carteQ() },
        { titre: 'Interpréter, et voir les rendements décroissants',
          texte: r`<p class="idee">En $(100\,;25)$ : à travail fixé, une unité de capital supplémentaire augmente la production d'environ 5 unités. À capital fixé, une unité de travail supplémentaire l'augmente d'environ 20 unités.</p>
            <p>Autre remarque du cours : $\dfrac{\partial Q}{\partial K} = 10\sqrt{\dfrac{L}{K}}$ <b>diminue quand $K$ augmente</b> (à $L$ fixé). Chaque unité de capital supplémentaire est moins productive que la précédente.</p>
            <p class="note">Le graphique montre la production quand seul $K$ varie (le curseur fixe $L$). La pente de la tangente est $\dfrac{\partial Q}{\partial K}$ : elle s'aplatit quand on va vers la droite.</p>`,
          visuel: { type: 'courbe', x: [5, 200], y: [0, 2200], axes: ['K (capital)', 'Q'],
            courbes: [{ f: (K, p) => Q(K, p.L), nom: 'Q quand seul K varie', nomEn: .95, nomDessous: true }],
            params: [{ id: 'L', nom: 'travail $L$ (fixé)', min: 5, max: 50, pas: 5, val: 25 }],
            point: { x: 100, tangente: true },
            lecture: ({ x, y, p }) => r`$Q(${fr(x, 0)}\,;${p.L}) \approx ${fr(y, 0)}$<small>pente : $\dfrac{\partial Q}{\partial K} = 10\sqrt{\dfrac{L}{K}} \approx ${d2(10 * Math.sqrt(p.L / x))}$, ce qu'apporte une unité de capital en plus</small>` } },
        { titre: r`Exemple résolu : $Q = 8K^{1/4}L^{3/4}$`,
          texte: r`<p>Exercice du cours. Calculer $\dfrac{\partial Q}{\partial K}$ et $\dfrac{\partial Q}{\partial L}$ en $(16\,;81)$ et les interpréter.</p>`,
          lignes: [
            [r`En $K$ : l'exposant $\tfrac14$ descend devant et diminue de 1. $8 \times \tfrac14 = 2$ et $\tfrac14 - 1 = -\tfrac34$.`, r`\dfrac{\partial Q}{\partial K} = 2\,K^{-3/4}L^{3/4}`],
            [r`En $L$ : $8 \times \tfrac34 = 6$ et $\tfrac34 - 1 = -\tfrac14$.`, r`\dfrac{\partial Q}{\partial L} = 6\,K^{1/4}L^{-1/4}`],
            [r`On prépare les puissances : $16 = 2^4$ et $81 = 3^4$.`, r`16^{1/4} = 2 \quad 16^{3/4} = 8 \quad 81^{1/4} = 3 \quad 81^{3/4} = 27`],
            [r`Un exposant négatif fait passer au dénominateur.`, r`\dfrac{\partial Q}{\partial K} = 2 \times \dfrac{27}{8} = 6{,}75 \qquad \dfrac{\partial Q}{\partial L} = 6 \times \dfrac{2}{3} = 4`],
            [r`Interprétation : une unité de capital de plus (travail fixé) augmente la production d'environ 6,75 unités. Une unité de travail de plus (capital fixé), d'environ 4 unités. Au passage, $Q(16\,;81) = 8 \times 2 \times 27 = 432$.`, ''],
          ] },
        { titre: 'Les coûts marginaux',
          texte: r`<p>Lab 6. Une entreprise fabrique deux produits A et B. Pour $x$ centaines d'unités de A et $y$ centaines d'unités de B, le coût total, en milliers d'euros, est $C(x,y) = 100 + 0{,}2x^2 + 0{,}3xy + 0{,}1y^2$.</p>`,
          lignes: [
            [r`En $x$ : 100 donne 0, $0{,}2x^2$ donne $0{,}4x$, $0{,}3xy$ donne $0{,}3y$, et $0{,}1y^2$ (sans $x$) donne 0.`, r`C'_x = 0{,}4x + 0{,}3y`],
            [r`En $y$ : $0{,}3xy$ donne $0{,}3x$ et $0{,}1y^2$ donne $0{,}2y$.`, r`C'_y = 0{,}3x + 0{,}2y`],
            [r`En $(10\,;20)$.`, r`C'_x = 4 + 6 = 10 \qquad C'_y = 3 + 4 = 7`],
            [r`Interprétation : produire une centaine d'unités de A en plus (B fixé) coûte environ 10 milliers d'euros de plus. Une centaine de B en plus (A fixé) : environ 7 milliers d'euros de plus.`, ''],
          ],
          visuel: carteC() },
        { titre: 'À toi',
          question: { enonce: r`Pour $Q = 20\sqrt{KL}$, on a $\dfrac{\partial Q}{\partial L} = 20$ en $(K\,;L) = (100\,;25)$. Cela signifie que :`,
            choix: ["à capital fixé, une unité de travail de plus augmente la production d'environ 20 unités", 'la production totale est de 20 unités', "si le capital et le travail augmentent chacun d'une unité, la production augmente de 20 unités"], bonne: 0,
            pourquoi: [r`C'est la productivité marginale du travail : l'effet d'une unité de $L$ en plus, $K$ restant fixe.`,
              r`La production totale est $Q(100\,;25) = 1\,000$. La dérivée partielle mesure une <b>variation</b>, pas un niveau.`,
              r`Une dérivée partielle ne fait bouger qu'<b>une</b> variable. Ici seul le travail augmente, le capital reste fixe.`] } },
      ],
      formules: [
        { tex: r`\dfrac{\partial Q}{\partial K} \text{ et } \dfrac{\partial Q}{\partial L} : \text{productivités marginales du capital et du travail}`, quand: 'Effet d\'une unité de plus d\'un facteur, l\'autre restant fixe.', mots: 'productivité marginale capital travail production' },
        { tex: r`Q = 20\sqrt{KL} \;\Longrightarrow\; \dfrac{\partial Q}{\partial K} = 10\sqrt{\dfrac{L}{K}} \qquad \dfrac{\partial Q}{\partial L} = 10\sqrt{\dfrac{K}{L}}`, quand: 'La Cobb-Douglas du cours.', mots: 'cobb douglas productivité marginale racine' },
        { tex: r`\dfrac{\partial}{\partial K}\big(A\,K^{a}L^{b}\big) = aA\,K^{a-1}L^{b} \qquad \dfrac{\partial}{\partial L}\big(A\,K^{a}L^{b}\big) = bA\,K^{a}L^{b-1}`, quand: 'Dériver une Cobb-Douglas : l\'exposant descend devant et diminue de 1.', mots: 'cobb douglas puissance exposant dérivée' },
        { tex: r`C'_x \text{ et } C'_y : \text{coûts marginaux}`, quand: 'Ce que coûte environ une unité de plus d\'un produit, l\'autre restant fixe.', mots: 'coût marginal' },
      ],
      cartes: [
        { recto: r`Que mesure $\dfrac{\partial Q}{\partial K}$ ?`, verso: r`La productivité marginale du capital : à travail fixé, ce qu'apporte environ une unité de capital en plus.` },
        { recto: r`Pour $Q = 20\sqrt{KL}$, que vaut $\dfrac{\partial Q}{\partial K}$ ?`, verso: r`$10\sqrt{\dfrac{L}{K}}$` },
        { recto: r`$\dfrac{\partial Q}{\partial K}$ diminue quand $K$ augmente : qu'est-ce que cela veut dire ?`, verso: r`Chaque unité de capital supplémentaire est moins productive que la précédente.` },
        { recto: r`Que mesure le coût marginal $C'_x$ ?`, verso: r`Ce que coûte environ une unité de plus du premier produit, la quantité de l'autre restant fixe.` },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'ordre2', nom: "Dérivées d'ordre 2 et Schwarz",
      etapes: [
        { titre: 'Dériver une deuxième fois',
          texte: r`<p class="idee">$f'_x$ et $f'_y$ sont elles-mêmes des fonctions de $x$ et de $y$. On peut dériver chacune par rapport à $x$ ou par rapport à $y$ : cela fait <b>quatre</b> dérivées partielles d'ordre 2.</p>
            <div class="regle">$$f''_{x^2} = \dfrac{\partial^2 f}{\partial x^2} = \dfrac{\partial}{\partial x}\!\left[\dfrac{\partial f}{\partial x}\right] \qquad f''_{y^2} = \dfrac{\partial^2 f}{\partial y^2} = \dfrac{\partial}{\partial y}\!\left[\dfrac{\partial f}{\partial y}\right]$$ $$f''_{xy} = \dfrac{\partial^2 f}{\partial x\,\partial y} = \dfrac{\partial}{\partial x}\!\left[\dfrac{\partial f}{\partial y}\right] \qquad f''_{yx} = \dfrac{\partial^2 f}{\partial y\,\partial x} = \dfrac{\partial}{\partial y}\!\left[\dfrac{\partial f}{\partial x}\right]$$</div>
            <ul><li>$f''_{x^2}$ : on dérive deux fois en $x$.</li><li>$f''_{y^2}$ : on dérive deux fois en $y$.</li>
            <li>$f''_{xy}$ et $f''_{yx}$ : une fois en chaque variable. Ce sont les dérivées <b>croisées</b> (ou mixtes).</li></ul>
            <p class="note">Notation du cours : $f''_{xy}$ signifie « on dérive $f'_y$ par rapport à $x$ ». L'ordre des indices change selon les manuels, mais on va voir que cela n'a pas d'importance.</p>` },
        { titre: "Exemple résolu : l'Exemple 6.4 du cours",
          texte: r`<p>$f(x,y) = x^2y + 3xy^2 - y$. On part des dérivées déjà calculées : $f'_x = 2xy + 3y^2$ et $f'_y = x^2 + 6xy - 1$.</p>`,
          lignes: [
            [r`On dérive $f'_x$ par rapport à $x$ : $2xy$ donne $2y$, et $3y^2$ (sans $x$) donne 0.`, r`f''_{x^2} = 2y`],
            [r`On dérive $f'_y$ par rapport à $y$ : $x^2$ donne 0, $6xy$ donne $6x$, $-1$ donne 0.`, r`f''_{y^2} = 6x`],
            [r`Croisée : on dérive $f'_y$ par rapport à $x$.`, r`f''_{xy} = \dfrac{\partial}{\partial x}\big(x^2 + 6xy - 1\big) = 2x + 6y`],
            [r`L'autre croisée : on dérive $f'_x$ par rapport à $y$.`, r`f''_{yx} = \dfrac{\partial}{\partial y}\big(2xy + 3y^2\big) = 2x + 6y`],
            [r`Les deux dérivées croisées sont égales. Ce n'est pas un hasard.`, r`f''_{xy} = f''_{yx}`],
          ] },
        { titre: 'Le théorème de Schwarz',
          texte: r`<div class="regle">$$f \text{ de classe } C^2 \;\Longrightarrow\; f''_{xy} = f''_{yx}$$</div>
            <p><b>Proposition 6.1.</b> Si $f$ est de classe $C^2$ sur un ouvert $D$ (toutes les dérivées partielles jusqu'à l'ordre 2 existent et sont continues), alors $f''_{xy} = f''_{yx}$ sur $D$.</p>
            <p class="idee">L'ordre dans lequel on dérive ne change pas le résultat.</p>
            <p>Les fonctions construites avec des polynômes, des exponentielles et des logarithmes sont de classe $C^2$ là où elles sont définies : le théorème s'applique à <b>tous</b> les exemples du cours.</p>
            <p>En pratique : une seule dérivée croisée suffit. Calculer les deux sert à se vérifier : si elles diffèrent, il y a une erreur de calcul.</p>
            <p class="note">Graphique : la coupe de $f(x,y) = x^2y + 3xy^2 - y$ à $y$ fixé, avec sa tangente. Quand tu augmentes $y$, la pente $f'_x$ change. La dérivée croisée mesure la vitesse de ce changement.</p>`,
          visuel: coupePoly({ params: [{ id: 'y0', nom: '$y$ (fixé)', min: .5, max: 2.5, pas: .25, val: 1 }],
            lecture: ({ x, p }) => r`pente de la coupe : $f'_x = 2xy + 3y^2 \approx ${d2(2 * x * p.y0 + 3 * p.y0 ** 2)}$<small>$f''_{yx} = 2x + 6y \approx ${d2(2 * x + 6 * p.y0)}$ : si $y$ augmente un peu, cette pente augmente d'environ ${nb(2 * x + 6 * p.y0, 1)} par unité de $y$</small>` }) },
        { titre: 'Exemple résolu : Lab 6, exercice 4',
          texte: r`<p>$f(x,y) = 3x^2y - xy^3 + 2x$. Calculer les quatre dérivées d'ordre 2, puis les évaluer en $(1\,;2)$.</p>`,
          lignes: [
            [r`D'abord l'ordre 1.`, r`f'_x = 6xy - y^3 + 2 \qquad f'_y = 3x^2 - 3xy^2`],
            [r`On dérive $f'_x$ en $x$, puis $f'_y$ en $y$.`, r`f''_{x^2} = 6y \qquad f''_{y^2} = -6xy`],
            [r`Croisées : $f'_y$ dérivée en $x$, et $f'_x$ dérivée en $y$.`, r`f''_{xy} = 6x - 3y^2 \qquad f''_{yx} = 6x - 3y^2`],
            [r`Elles sont égales, comme l'annonce Schwarz. En $(1\,;2)$ :`, r`f''_{x^2} = 12 \qquad f''_{y^2} = -12 \qquad f''_{xy} = 6 - 12 = -6`],
          ] },
        { titre: 'Exemple résolu : avec un quotient',
          texte: r`<p>$h(x,y) = \ln(x^2 + y^2)$, pour $(x,y) \neq (0\,;0)$. On a déjà $h'_x = \dfrac{2x}{x^2+y^2}$ et $h'_y = \dfrac{2y}{x^2+y^2}$.</p>`,
          lignes: [
            [r`$h''_{x^2}$ : on dérive $h'_x$ en $x$ avec la règle du quotient ($u = 2x$, $u' = 2$, $v = x^2+y^2$, $v' = 2x$).`, r`h''_{x^2} = \dfrac{2(x^2+y^2) - 2x \times 2x}{(x^2+y^2)^2} = \dfrac{2y^2 - 2x^2}{(x^2+y^2)^2}`],
            [r`$h''_{y^2}$ : même calcul en échangeant les rôles de $x$ et de $y$.`, r`h''_{y^2} = \dfrac{2x^2 - 2y^2}{(x^2+y^2)^2}`],
            [r`$h''_{xy}$ : on dérive $h'_y$ en $x$. Le numérateur $2y$ est une constante ($u' = 0$), et $v' = 2x$.`, r`h''_{xy} = \dfrac{0 - 2y \times 2x}{(x^2+y^2)^2} = \dfrac{-4xy}{(x^2+y^2)^2}`],
            [r`On trouve la même chose pour $h''_{yx}$. Et, particularité de cette fonction $h$ :`, r`h''_{x^2} + h''_{y^2} = 0`],
            [r`Attention, cette dernière égalité n'a rien de général. Pour la fonction $f$ de l'écran précédent, $f''_{x^2} + f''_{y^2} = 6y - 6xy$.`, ''],
          ] },
        { titre: 'Que raconte une dérivée croisée ?',
          texte: r`<p class="idee">Une dérivée croisée dit comment l'effet d'une variable change quand l'<b>autre</b> variable bouge.</p>
            <p>Lab 6 : pour le coût $C(x,y) = 100 + 0{,}2x^2 + 0{,}3xy + 0{,}1y^2$, on a $C'_y = 0{,}3x + 0{,}2y$, donc :</p>
            <div class="regle">$$C''_{xy} = \dfrac{\partial}{\partial x}\big(0{,}3x + 0{,}2y\big) = 0{,}3 > 0$$</div>
            <p>Le signe est positif : le coût marginal de A <b>augmente</b> lorsque la production de B augmente. Les deux produits mobilisent en partie les mêmes ressources, ils se « concurrencent ».</p>
            <p>D'après Schwarz, $C''_{xy} = C''_{yx}$ : c'est aussi la dérivée de $C'_x$ par rapport à $y$.</p>
            <p class="note">Le graphique trace le coût marginal de A, $C'_x = 0{,}4x + 0{,}3y$, en fonction de $x$. Augmente $y$ : toute la droite monte, de 0,3 pour chaque unité de $y$.</p>`,
          visuel: { type: 'courbe', x: [0, 30], y: [0, 22], axes: ['x (produit A)', 'coût marginal de A'],
            courbes: [{ f: (x, p) => .4 * x + .3 * p.y, nom: "C'ₓ = 0,4x + 0,3y", nomEn: .95, nomDessous: true }],
            params: [{ id: 'y', nom: 'production de B : $y$', min: 0, max: 30, pas: 5, val: 20 }],
            point: { x: 10 },
            lecture: ({ x, y, p }) => r`$C'_x(${fr(x, 1)}\,;${p.y}) = 0{,}4 \times ${fr(x, 1)} + 0{,}3 \times ${p.y} \approx ${d2(y)}$<small>une unité de $y$ en plus ajoute $0{,}3$ à ce coût marginal : c'est $C''_{xy}$</small>` } },
        { titre: 'À toi',
          question: { enonce: r`Pour $f(x,y) = x^2y$, la dérivée croisée $f''_{xy}$ vaut :`,
            choix: [r`$2x$`, r`$2y$`, r`$0$`], bonne: 0,
            pourquoi: [r`$f'_y = x^2$, puis on dérive par rapport à $x$ : $2x$. (Et dans l'autre ordre : $f'_x = 2xy$, dérivée en $y$ : $2x$ aussi.)`,
              r`$2y$ est $f''_{x^2}$ : tu as dérivé deux fois en $x$. La croisée dérive une fois en $x$ et une fois en $y$.`,
              r`$0$ est $f''_{y^2}$ : tu as dérivé deux fois en $y$. La croisée dérive une fois en chaque variable.`] } },
      ],
      formules: [
        { tex: r`f''_{x^2} = \dfrac{\partial}{\partial x}\!\left[\dfrac{\partial f}{\partial x}\right] \qquad f''_{y^2} = \dfrac{\partial}{\partial y}\!\left[\dfrac{\partial f}{\partial y}\right]`, quand: 'Dérivées secondes « pures » : deux fois la même variable.', mots: 'dérivée seconde ordre 2' },
        { tex: r`f''_{xy} = \dfrac{\partial}{\partial x}\!\left[\dfrac{\partial f}{\partial y}\right] \qquad f''_{yx} = \dfrac{\partial}{\partial y}\!\left[\dfrac{\partial f}{\partial x}\right]`, quand: 'Dérivées croisées (mixtes), avec la convention du cours.', mots: 'dérivée croisée mixte ordre 2' },
        { tex: r`f \text{ de classe } C^2 \;\Longrightarrow\; f''_{xy} = f''_{yx}`, quand: 'Théorème de Schwarz (Proposition 6.1) : l\'ordre de dérivation ne compte pas.', mots: 'schwarz croisée égalité C2' },
      ],
      cartes: [
        { recto: r`Combien de dérivées partielles d'ordre 2 le cours définit-il, et lesquelles ?`, verso: r`Quatre : $f''_{x^2}$, $f''_{y^2}$, $f''_{xy}$ et $f''_{yx}$.` },
        { recto: r`Que dit le théorème de Schwarz ?`, verso: r`Si $f$ est de classe $C^2$, alors $f''_{xy} = f''_{yx}$.` },
        { recto: r`Comment calcule-t-on $f''_{xy}$ (convention du cours) ?`, verso: r`On dérive $f'_y$ par rapport à $x$.` },
        { recto: r`Pour un coût, que signifie $C''_{xy} > 0$ ?`, verso: r`Le coût marginal d'un produit augmente quand la production de l'autre augmente.` },
        { recto: r`Pour $f = x^2y + 3xy^2 - y$ : $f''_{x^2}$, $f''_{y^2}$, $f''_{xy}$ ?`, verso: r`$2y$, $6x$ et $2x + 6y$.` },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'differentielle', nom: 'Différentielle et approximation',
      etapes: [
        { titre: 'Quand les deux variables bougent en même temps',
          texte: r`<p class="idee">Une dérivée partielle dit ce qui se passe quand <b>une</b> variable bouge. Si les deux bougent un peu, on <b>additionne les deux effets</b>.</p>
            <p>Camion à café, $R(x,y) = 2x + 5y$. Demain tu vends 3 cafés de plus et 2 sandwichs de moins :</p>
            <div class="regle">$$\text{variation de } R = 2 \times (+3) + 5 \times (-2) = -4 \text{ €}$$</div>
            <p>Chaque terme est « effet d'une unité » multiplié par « nombre d'unités en plus ou en moins ».</p>
            <p>Pour une fonction quelconque, le même calcul donne une <b>estimation</b> de la variation. Cette estimation s'appelle la <b>différentielle</b>.</p>` },
        { titre: 'La différentielle',
          texte: r`<div class="regle">$$df(M_0) = \dfrac{\partial f}{\partial x}(M_0)\,dx + \dfrac{\partial f}{\partial y}(M_0)\,dy$$</div>
            <p>$M_0 = (x_0, y_0)$ est le point de départ. $dx$ et $dy$ sont les petites variations de $x$ et de $y$ : positives si on augmente, négatives si on diminue.</p>
            <p><b>Approximation au premier ordre.</b> Pour de petites variations :</p>
            <div class="regle">$$f(x_0 + dx,\; y_0 + dy) - f(x_0, y_0) \;\approx\; df(M_0)$$</div>
            <p><b>Proposition 6.2.</b> Si $f$ admet des dérivées partielles continues au voisinage de $M_0$ (on dit que $f$ est de classe $C^1$), alors $f$ est <b>différentiable</b> en $M_0$. C'est le cas de toutes les fonctions du cours.</p>
            <p class="note">Définition précise du cours : la différentielle est l'application linéaire $(h_1,h_2) \mapsto h_1\,\dfrac{\partial f}{\partial x}(M_0) + h_2\,\dfrac{\partial f}{\partial y}(M_0)$, et $f$ est différentiable en $M_0$ quand l'erreur commise est négligeable devant la taille du déplacement $(h_1,h_2)$.</p>` },
        { titre: "Exemple résolu : l'Exemple 6.5 du cours",
          texte: r`<p>$Q = 20\sqrt{KL}$ en $(100\,;25)$, où $\dfrac{\partial Q}{\partial K} = 5$ et $\dfrac{\partial Q}{\partial L} = 20$. Le capital augmente de 2 unités et le travail diminue de 1 unité.</p>`,
          lignes: [
            [r`On traduit l'énoncé en variations, avec leur signe.`, r`dK = +2 \qquad dL = -1`],
            [r`On applique la formule.`, r`dQ = 5 \times 2 + 20 \times (-1) = -10`],
            [r`Lecture économique : le capital supplémentaire apporte $+10$, le travail perdu coûte $-20$. Au total, la production baisse d'environ 10 unités.`, ''],
            [r`Vérification avec la variation exacte.`, r`Q(102\,;24) - Q(100\,;25) = 20\sqrt{2\,448} - 1\,000 \approx 989{,}5 - 1\,000 = -10{,}5`],
            [r`$-10$ contre $-10{,}5$ : l'approximation est bonne pour de petites variations.`, ''],
          ],
          visuel: carteQ({ x: [60, 140], y: [10, 40], z: [400, 1600], bandes: 12, point: { x: 102, y: 24 }, reperes: [{ x: 100, y: 25, nom: 'M₀' }],
            lecture: ({ x, y, z }) => { const dK = x - 100, dL = y - 25, dQ = 5 * dK + 20 * dL, ex = z - 1000;
              return r`$dK = ${fr(dK, 1)}$ et $dL = ${fr(dL, 1)}$ : estimation $dQ = 5 \times ${par(dK, 1)} + 20 \times ${par(dL, 1)} \approx ${fr(dQ, 1)}$<small>variation exacte $\approx ${fr(ex, 1)}$, soit un écart d'environ $${fr(Math.abs(ex - dQ), 1)}$</small>`; } }) },
        { titre: 'Exemple résolu : estimer une variation',
          texte: r`<p>Exercice du cours. $f(x,y) = x^3y - 2xy^2 + 5$. Estimer $f(1{,}02\,;1{,}98) - f(1\,;2)$.</p>`,
          lignes: [
            [r`Point de départ : $M_0 = (1\,;2)$. Variations : arrivée moins départ.`, r`dx = 1{,}02 - 1 = 0{,}02 \qquad dy = 1{,}98 - 2 = -0{,}02`],
            [r`Dérivées partielles.`, r`f'_x = 3x^2y - 2y^2 \qquad f'_y = x^3 - 4xy`],
            [r`On les évalue au point de <b>départ</b> $(1\,;2)$.`, r`f'_x(1\,;2) = 6 - 8 = -2 \qquad f'_y(1\,;2) = 1 - 8 = -7`],
            [r`On assemble. Attention aux deux signes moins du second terme.`, r`df = (-2) \times 0{,}02 + (-7) \times (-0{,}02) = -0{,}04 + 0{,}14 = 0{,}10`],
            [r`La variation exacte vaut environ $0{,}1036$ : l'estimation $0{,}10$ est très proche.`, ''],
          ] },
        { titre: "Exemple résolu : la variation d'un coût",
          texte: r`<p>Lab 6. $C(x,y) = 100 + 0{,}2x^2 + 0{,}3xy + 0{,}1y^2$ (en milliers d'euros). On passe du plan de production $(10\,;20)$ au plan $(12\,;19)$. De combien le coût varie-t-il ?</p>`,
          lignes: [
            [r`Variations.`, r`dx = 12 - 10 = +2 \qquad dy = 19 - 20 = -1`],
            [r`Coûts marginaux au point de départ (déjà calculés).`, r`C'_x(10\,;20) = 10 \qquad C'_y(10\,;20) = 7`],
            [r`Différentielle.`, r`dC = 10 \times 2 + 7 \times (-1) = 13 \text{ milliers d'euros}`],
            [r`Valeur exacte : $C(10\,;20) = 220$ et $C(12\,;19) = 233{,}3$.`, r`233{,}3 - 220 = 13{,}3`],
            [r`13 contre 13,3 : l'estimation est très proche.`, ''],
          ] },
        { titre: 'Seulement pour de petites variations',
          texte: r`<p class="idee">La différentielle remplace la surface par un plan qui la touche en $M_0$. Près de $M_0$, on ne voit pas la différence. Loin, l'écart grandit.</p>
            <p>Sur le graphique : on part de $(100\,;25)$ avec $Q = 20\sqrt{KL}$ et on répète $t$ fois le déplacement de l'Exemple 6.5 ($dK = 2t$, $dL = -t$). En bleu la variation exacte, en pointillé l'estimation $dQ = -10t$.</p>
            <div class="piege"><b>Piège.</b> Trois erreurs classiques : oublier le signe d'une variation qui diminue ($dL = -1$, pas $+1$) ; croiser les termes ($f'_x$ va avec $dx$, $f'_y$ avec $dy$) ; donner la nouvelle valeur de $f$ alors qu'on demande la <b>variation</b>.</div>`,
          visuel: { type: 'courbe', x: [0, 10], y: [-160, 10], axes: ['t', 'variation de Q'],
            courbes: [{ f: t => Q(100 + 2 * t, 25 - t) - 1000, nom: 'variation exacte', nomEn: .98, nomDessous: true }, { f: t => -10 * t, pointille: true, nom: 'estimation dQ', nomEn: .8 }],
            point: { x: 1, pas: .1 },
            lecture: ({ x, y }) => r`$t = ${fr(x, 1)}$ : estimation $dQ = ${fr(-10 * x, 1)}$, variation exacte $\approx ${fr(y, 1)}$<small>écart $\approx ${fr(Math.abs(y + 10 * x), 1)}$ ${x <= 2 ? '(petit déplacement : estimation très bonne)' : "(grand déplacement : l'estimation se dégrade)"}</small>` } },
        { titre: 'À toi',
          question: { enonce: r`En un point $M_0$, $f'_x(M_0) = 3$ et $f'_y(M_0) = -2$. Pour $dx = 0{,}1$ et $dy = 0{,}2$, la différentielle $df$ vaut :`,
            choix: [r`$-0{,}1$`, r`$0{,}7$`, r`$0{,}4$`], bonne: 0,
            pourquoi: [r`$df = 3 \times 0{,}1 + (-2) \times 0{,}2 = 0{,}3 - 0{,}4 = -0{,}1$.`,
              r`Tu as perdu le signe de $f'_y = -2$ : le second terme vaut $(-2) \times 0{,}2 = -0{,}4$, pas $+0{,}4$.`,
              r`Tu as croisé les termes ($3 \times 0{,}2 - 2 \times 0{,}1$). $f'_x$ se multiplie par $dx$, et $f'_y$ par $dy$.`] } },
      ],
      formules: [
        { tex: r`df(M_0) = \dfrac{\partial f}{\partial x}(M_0)\,dx + \dfrac{\partial f}{\partial y}(M_0)\,dy`, quand: 'La différentielle (Définition 6.7) : on additionne l\'effet de chaque variable.', mots: 'différentielle df dx dy' },
        { tex: r`f(x_0+dx,\,y_0+dy) - f(x_0,y_0) \approx f'_x\,dx + f'_y\,dy`, quand: 'Approximation au premier ordre, pour de petites variations.', mots: 'approximation estimation variation premier ordre' },
        { tex: r`f \text{ de classe } C^1 \;\Longrightarrow\; f \text{ différentiable}`, quand: 'Proposition 6.2 : dérivées partielles continues au voisinage du point.', mots: 'différentiable C1 proposition' },
        { tex: r`dQ = \dfrac{\partial Q}{\partial K}\,dK + \dfrac{\partial Q}{\partial L}\,dL`, quand: 'Variation estimée d\'une production : effet du capital + effet du travail.', mots: 'différentielle production capital travail' },
      ],
      cartes: [
        { recto: r`Formule de la différentielle $df$ ?`, verso: r`$df = f'_x\,dx + f'_y\,dy$, avec les dérivées prises au point de départ.` },
        { recto: r`À quoi sert la différentielle ?`, verso: r`À estimer la variation de $f$ quand $x$ et $y$ varient un peu : $f(x_0+dx, y_0+dy) - f(x_0,y_0) \approx df$.` },
        { recto: r`Le travail diminue de 1 unité : que vaut $dL$ ?`, verso: r`$dL = -1$. Une baisse est une variation négative.` },
        { recto: r`Quand $f$ est-elle différentiable en $M_0$ ?`, verso: r`Dès qu'elle est de classe $C^1$ : dérivées partielles continues au voisinage de $M_0$.` },
        { recto: r`Quand l'approximation par la différentielle est-elle bonne ?`, verso: r`Pour de petites variations $dx$ et $dy$. Plus on s'éloigne, plus l'écart grandit.` },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'chaine', nom: 'Règle de la chaîne',
      etapes: [
        { titre: 'Quand x et y dépendent du temps',
          texte: r`<p class="idee">Dans une entreprise, le capital et le travail changent au fil des mois. La production devient alors une fonction du temps seul : à quelle vitesse évolue-t-elle ?</p>
            <p>On note $u(t)$ et $v(t)$ les valeurs de $x$ et de $y$ à l'instant $t$, et</p>
            <div class="regle">$$\varphi(t) = f\big(u(t),\,v(t)\big)$$</div>
            <p>L'idée est la même que pour la différentielle : on additionne l'effet de chaque variable. Mais chaque effet est multiplié par la <b>vitesse</b> à laquelle sa variable bouge.</p>
            <p>Camion à café : si tu vends 3 cafés de plus chaque jour ($u' = 3$) et 1 sandwich de plus chaque jour ($v' = 1$), ta recette $R = 2x + 5y$ grimpe de $2 \times 3 + 5 \times 1 = 11$ € par jour.</p>` },
        { titre: 'La règle de la chaîne',
          texte: r`<div class="regle">$$\varphi'(t_0) = \dfrac{\partial f}{\partial x}\big(u(t_0),v(t_0)\big)\,u'(t_0) + \dfrac{\partial f}{\partial y}\big(u(t_0),v(t_0)\big)\,v'(t_0)$$</div>
            <p>En abrégé : $\varphi' = f'_x\,u' + f'_y\,v'$.</p>
            <p><b>Proposition 6.3.</b> La formule est valable si $u$ et $v$ sont dérivables en $t_0$ et si $f$ est de classe $C^1$ au voisinage du point $\big(u(t_0),v(t_0)\big)$.</p>
            <p><b>Méthode en 4 temps :</b></p>
            <ol><li>calculer $f'_x$ et $f'_y$ ;</li><li>calculer $u'$ et $v'$ ;</li><li>dans $f'_x$ et $f'_y$, remplacer $x$ par $u(t)$ et $y$ par $v(t)$ ;</li><li>assembler : $f'_x\,u' + f'_y\,v'$.</li></ol>
            <p><b>Usage économique :</b> si le capital et le travail évoluent dans le temps, $\dfrac{dQ}{dt} = \dfrac{\partial Q}{\partial K}\,\dfrac{dK}{dt} + \dfrac{\partial Q}{\partial L}\,\dfrac{dL}{dt}$.</p>` },
        { titre: "Exemple résolu : l'Exemple 6.6 du cours",
          texte: r`<p>$f(x,y) = x^2y$, $u(t) = t$, $v(t) = t^2$. Calculer $\varphi'(t)$ de deux façons.</p>
            <p class="note">Sur la carte, la ligne blanche est le chemin du point $(t\,;t^2)$ quand $t$ avance. Il traverse les courbes de niveau de plus en plus vite.</p>`,
          lignes: [
            [r`<b>Directement.</b> On remplace $x$ par $t$ et $y$ par $t^2$, puis on dérive.`, r`\varphi(t) = t^2 \times t^2 = t^4 \quad\text{donc}\quad \varphi'(t) = 4t^3`],
            [r`<b>Avec la règle.</b> Temps 1 et 2 : les dérivées.`, r`f'_x = 2xy \quad f'_y = x^2 \quad u' = 1 \quad v' = 2t`],
            [r`Temps 3 : on remplace $x$ par $t$ et $y$ par $t^2$ dans les dérivées partielles.`, r`f'_x = 2t \times t^2 = 2t^3 \qquad f'_y = t^2`],
            [r`Temps 4 : on assemble.`, r`\varphi'(t) = 2t^3 \times 1 + t^2 \times 2t = 4t^3`],
            [r`Les deux méthodes donnent le même résultat.`, ''],
          ],
          visuel: { type: 'niveaux', x: [0, 2], y: [0, 4], axes: ['x = t', 'y = t²'], f: (x, y) => x * x * y, point: { x: 1 },
            contrainte: x => x * x,
            lecture: ({ x, z }) => r`$t = ${d2(x)}$ : $\varphi(t) = t^4 \approx ${d2(z)}$<small>$\varphi'(t) = 2t^3 \times 1 + t^2 \times 2t \approx ${d2(2 * x ** 3)} + ${d2(2 * x ** 3)} \approx ${d2(4 * x ** 3)}$</small>` } },
        { titre: 'Exemple résolu : exercice du cours',
          texte: r`<p>$f(x,y) = xy^2$, $u(t) = t + 1$, $v(t) = t^2$. Calculer $\varphi'(t)$, puis $\varphi'(1)$.</p>`,
          lignes: [
            [r`<b>Directement.</b>`, r`\varphi(t) = (t+1)(t^2)^2 = t^5 + t^4 \quad\text{donc}\quad \varphi'(t) = 5t^4 + 4t^3`],
            [r`<b>Avec la règle.</b> Les dérivées.`, r`f'_x = y^2 \quad f'_y = 2xy \quad u' = 1 \quad v' = 2t`],
            [r`On remplace $x$ par $t+1$ et $y$ par $t^2$.`, r`f'_x = (t^2)^2 = t^4 \qquad f'_y = 2(t+1)\,t^2`],
            [r`On assemble.`, r`\varphi'(t) = t^4 \times 1 + 2(t+1)\,t^2 \times 2t = t^4 + 4t^3(t+1) = 5t^4 + 4t^3`],
            [r`En $t = 1$.`, r`\varphi'(1) = 5 + 4 = 9`],
          ],
          visuel: { type: 'courbe', x: [0, 1.5], y: [0, 14], axes: ['t', 'φ(t)'],
            courbes: [{ f: t => t ** 5 + t ** 4, nom: 'φ(t) = t⁵ + t⁴', nomEn: .9 }],
            point: { x: 1, tangente: true },
            lecture: ({ x, y }) => r`$\varphi(${d2(x)}) \approx ${d2(y)}$<small>pente de la tangente : $\varphi'(t) = 5t^4 + 4t^3 \approx ${d2(5 * x ** 4 + 4 * x ** 3)}$</small>` } },
        { titre: 'Exemple résolu : un plan de production qui évolue',
          texte: r`<p>Lab 6. Coût $C(x,y) = 100 + 0{,}2x^2 + 0{,}3xy + 0{,}1y^2$ (milliers d'euros). Le plan de production évolue : $x(t) = 10 + 2t$ et $y(t) = 20 - t$, avec $t$ en mois. Calculer $\dfrac{dC}{dt}$ en $t = 0$.</p>`,
          lignes: [
            [r`Les vitesses : A augmente de 2 centaines par mois, B diminue de 1 centaine par mois.`, r`x'(t) = 2 \qquad y'(t) = -1`],
            [r`Où est-on à $t = 0$ ?`, r`\big(x(0)\,;y(0)\big) = (10\,;20)`],
            [r`Coûts marginaux en ce point (déjà calculés).`, r`C'_x = 10 \qquad C'_y = 7`],
            [r`Règle de la chaîne.`, r`\dfrac{dC}{dt} = C'_x\,x'(t) + C'_y\,y'(t) = 10 \times 2 + 7 \times (-1) = 13`],
            [r`Interprétation : en $t = 0$, le coût total augmente d'environ 13 milliers d'euros par mois. La hausse de A ajoute environ 20, la baisse de B retire environ 7.`, ''],
          ],
          visuel: carteC({ x: [10, 30], y: [8, 22], point: { x: 10 }, contrainte: x => 25 - x / 2,
            lecture: ({ x, y, z }) => r`$t = ${fr((x - 10) / 2, 1)}$ mois : plan $(${fr(x, 1)}\,;${fr(y, 1)})$, coût $\approx ${fr(z, 1)}$<small>$\dfrac{dC}{dt} = C'_x \times 2 + C'_y \times (-1) \approx ${d2(.4 * x + .3 * y)} \times 2 - ${d2(.3 * x + .2 * y)} \approx ${d2(.5 * x + .4 * y)}$ milliers d'euros par mois</small>` }) },
        { titre: 'Les erreurs à éviter',
          texte: r`<div class="piege"><b>Piège.</b> Chaque dérivée partielle se multiplie par la vitesse de <b>sa propre</b> variable : $f'_x$ avec $u'$, $f'_y$ avec $v'$. Écrire $f'_x\,v' + f'_y\,u'$ est faux.</div>
            <p></p>
            <div class="piege"><b>Piège.</b> $f'_x + f'_y$ tout court est faux aussi : il manque les vitesses $u'$ et $v'$.</div>
            <p>Dernier point : $f'_x$ et $f'_y$ se calculent au point <b>atteint</b> à l'instant $t_0$, c'est-à-dire en $\big(u(t_0),v(t_0)\big)$, et non en $(t_0\,;t_0)$.</p>
            <p>Pour te relire : quand c'est possible, remplace d'abord $x$ et $y$ dans $f$, puis dérive directement. Les deux méthodes doivent donner le même résultat.</p>` },
        { titre: 'À toi',
          question: { enonce: r`Soit $\varphi(t) = f\big(u(t),v(t)\big)$. Au point atteint à l'instant $t_0$, $f'_x = 4$ et $f'_y = 3$. De plus $u'(t_0) = 2$ et $v'(t_0) = -1$. Alors $\varphi'(t_0)$ vaut :`,
            choix: [r`$5$`, r`$2$`, r`$7$`], bonne: 0,
            pourquoi: [r`$\varphi' = f'_x\,u' + f'_y\,v' = 4 \times 2 + 3 \times (-1) = 5$.`,
              r`Tu as croisé : $4 \times (-1) + 3 \times 2$. $f'_x$ se multiplie par $u'$, et $f'_y$ par $v'$.`,
              r`Tu as additionné $f'_x + f'_y$ en oubliant les vitesses $u'$ et $v'$.`] } },
      ],
      formules: [
        { tex: r`\varphi(t) = f\big(u(t),v(t)\big) \;\Longrightarrow\; \varphi'(t) = f'_x\,u'(t) + f'_y\,v'(t)`, quand: 'Règle de la chaîne (Proposition 6.3), avec f\'ₓ et f\'ᵧ pris au point (u(t), v(t)).', mots: 'chaîne règle composée temps phi' },
        { tex: r`\dfrac{dQ}{dt} = \dfrac{\partial Q}{\partial K}\,\dfrac{dK}{dt} + \dfrac{\partial Q}{\partial L}\,\dfrac{dL}{dt}`, quand: 'Usage économique : capital et travail évoluent dans le temps.', mots: 'chaîne production temps capital travail vitesse' },
      ],
      cartes: [
        { recto: r`Règle de la chaîne pour $\varphi(t) = f\big(u(t),v(t)\big)$ ?`, verso: r`$\varphi' = f'_x\,u' + f'_y\,v'$` },
        { recto: r`Dans la règle de la chaîne, en quel point calcule-t-on $f'_x$ et $f'_y$ ?`, verso: r`Au point atteint : $\big(u(t_0),v(t_0)\big)$.` },
        { recto: r`Comment vérifier un calcul fait avec la règle de la chaîne ?`, verso: r`Remplacer $x$ et $y$ par $u(t)$ et $v(t)$ dans $f$, puis dériver directement : on doit trouver pareil.` },
        { recto: r`$\dfrac{dQ}{dt} = \;?$ quand $K$ et $L$ dépendent du temps`, verso: r`$\dfrac{\partial Q}{\partial K}\,\dfrac{dK}{dt} + \dfrac{\partial Q}{\partial L}\,\dfrac{dL}{dt}$` },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'gradient', nom: 'Le gradient',
      etapes: [
        { titre: 'Une flèche faite des deux dérivées partielles',
          texte: r`<p class="idee">Le gradient range les deux dérivées partielles dans un seul objet : un <b>vecteur</b>, qu'on dessine comme une flèche partant du point $M_0$.</p>
            <div class="regle">$$\nabla f(M_0) = \big(f'_x(M_0)\,,\; f'_y(M_0)\big)$$</div>
            <p>$\nabla$ se lit « nabla ». On écrit aussi $\text{grad}\,f(M_0)$.</p>
            <p>La première coordonnée dit de combien $f$ monte quand on avance vers la droite, la seconde quand on avance vers le haut.</p>`,
          lignes: [
            [r`$f(x,y) = x^2 + y^2$ en $M_0 = (1\,;2)$ : $f'_x = 2x$ et $f'_y = 2y$.`, r`\nabla f(1\,;2) = (2\,;4)`],
            [r`$f(x,y) = x^3y - 2xy^2 + 5$ en $(1\,;2)$ : $f'_x = 3x^2y - 2y^2$ et $f'_y = x^3 - 4xy$.`, r`\nabla f(1\,;2) = (6 - 8\,;\,1 - 8) = (-2\,;-7)`],
            [r`$f(x,y) = x^2y$ en $(2\,;1)$ : $f'_x = 2xy$ et $f'_y = x^2$.`, r`\nabla f(2\,;1) = (4\,;4)`],
          ] },
        { titre: 'Orthogonal à la courbe de niveau',
          texte: r`<p class="idee">Le long d'une courbe de niveau, $f$ ne change pas. Le gradient, lui, indique par où $f$ change le plus. Ces deux directions sont <b>perpendiculaires</b>.</p>
            <p><b>Proposition 6.4.</b> Si $f$ est de classe $C^1$ au voisinage de $M_0$ et si $\nabla f(M_0) \neq (0\,;0)$, le gradient en $M_0$ est <b>orthogonal à la courbe de niveau</b> de $f$ passant par $M_0$.</p>
            <p>Rappel : deux vecteurs sont orthogonaux quand leur produit scalaire est nul.</p>
            <div class="regle">$$(a\,;b) \cdot (c\,;d) = ac + bd = 0$$</div>
            <p>Exemple 6.7 : $f = x^2 + y^2$ en $M_0 = (1\,;2)$. Le gradient est $(2\,;4)$. La courbe de niveau passant par $M_0$ est le cercle $x^2 + y^2 = 5$, dont la tangente en $M_0$ a pour direction $(-2\,;1)$. Et $(2\,;4) \cdot (-2\,;1) = -4 + 4 = 0$.</p>
            <p class="note">Carte de $f(x,y) = x^2 + 2y^2$. La droite blanche passe par $M_0$ et suit la direction du gradient : elle coupe à angle droit la courbe de niveau qui passe par $M_0$. Déplace $M_0$ avec les curseurs, puis fais glisser le point le long de la droite.</p>`,
          visuel: carteEll({ point: { x: 1.5 },
            params: [{ id: 'a', nom: '$x_0$', min: .5, max: 3, pas: .5, val: 1 }, { id: 'b', nom: '$y_0$', min: -2, max: 2, pas: .5, val: 1 }],
            reperes: p => [{ x: p.a, y: p.b, nom: 'M₀' }],
            contrainte: (x, p) => p.b + 2 * p.b / p.a * (x - p.a),
            lecture: ({ z, p }) => r`$\nabla f(M_0) = (2x_0\,;4y_0) = (${fr(2 * p.a)}\,;${fr(4 * p.b)})$<small>en $M_0$ : $f = ${fr(ell(p.a, p.b))}$ ; au point choisi : $f \approx ${d2(z)}$</small>` }) },
        { titre: 'Dirigé vers les valeurs croissantes',
          texte: r`<p><b>Proposition 6.5.</b> Se déplacer dans le sens de $\nabla f$ fait <b>croître</b> $f$. Mieux : parmi tous les petits déplacements de même longueur, c'est ce sens qui donne la <b>plus grande</b> croissance. Le sens opposé, $-\nabla f$, donne la plus forte décroissance.</p>
            <p>Pourquoi ça monte : pour un petit déplacement $(dx\,;dy) = d\lambda\,\nabla f(M_0)$ avec $d\lambda > 0$, la différentielle vaut</p>
            <div class="regle">$$df = f'_x\,dx + f'_y\,dy = d\lambda\left[\big(f'_x\big)^2 + \big(f'_y\big)^2\right] \ge 0$$</div>
            <p><b>Lecture économique.</b> Pour une fonction d'utilité $U(x,y)$, $\nabla U$ pointe vers les paniers qui augmentent le plus vite la satisfaction. Pour un profit, vers les quantités qui l'augmentent le plus vite.</p>
            <p class="note">Graphique : en un point où $\nabla f = (2\,;4)$, on fait un pas de longueur 1 dans la direction d'angle $\theta$ (0° : vers la droite, 90° : vers le haut). La courbe donne la variation de $f$. Elle est maximale dans le sens du gradient, et nulle le long de la courbe de niveau.</p>`,
          visuel: { type: 'courbe', x: [0, 360], y: [-5, 5], axes: ['direction θ (degrés)', 'variation de f'],
            courbes: [{ f: t => 2 * Math.cos(t * Math.PI / 180) + 4 * Math.sin(t * Math.PI / 180) }],
            point: { x: 0, pas: 1 },
            reperes: [{ x: 63.43, y: 4.472, nom: 'sens du gradient', dessus: true }, { x: 153.43, y: 0, nom: 'courbe de niveau', dessus: true }, { x: 243.43, y: -4.472, nom: 'sens opposé' }],
            lecture: ({ x, y }) => r`direction $\theta = ${fr(x, 0)}^\circ$ : $f$ varie d'environ $${d2(y)}$ par unité de longueur<small>${
              x === 0 ? r`vers la droite : on retrouve $f'_x = 2$` : x === 90 ? r`vers le haut : on retrouve $f'_y = 4$`
              : y > 4.4 ? 'tout près du sens du gradient : la hausse est maximale'
              : y < -4.4 ? 'tout près du sens opposé au gradient : la baisse est maximale'
              : Math.abs(y) < .15 ? r`le long de la courbe de niveau : $f$ ne change presque pas` : y > 0 ? r`$f$ augmente` : r`$f$ diminue`}</small>` } },
        { titre: 'Lire les signes et le gradient sur une carte',
          texte: r`<p>Lab 6, exercice 2 : carte de $f(x,y) = x^2 + 2y^2$, avec $A = (2\,;0)$, $B = (0\,;1)$ et $C = (1\,;1)$.</p>`,
          lignes: [
            [r`<b>Signes en $C$.</b> Vers la droite ($x$ augmente, $y$ fixé), on traverse des niveaux de plus en plus élevés : $f'_x(C) > 0$. Vers le haut, pareil : $f'_y(C) > 0$.`, r`f'_x = 2x \quad f'_y = 4y \quad\text{donc}\quad \nabla f(1\,;1) = (2\,;4)`],
            [r`<b>En $A$.</b> Que l'on monte ou que l'on descende depuis $A$, on va vers des niveaux plus élevés : $f$ passe par un minimum le long de cette verticale, donc $f'_y(A) = 0$.`, r`\nabla f(2\,;0) = (4\,;0)`],
            [r`<b>Gradients.</b> En $A$ il est horizontal, dirigé vers la droite. En $C$ il pointe vers le haut et vers la droite, plutôt vertical.`, ''],
            [r`<b>Courbes serrées.</b> Elles sont plus serrées dans la direction verticale : $f$ varie plus vite quand $y$ change. C'est cohérent avec $f'_y(C) = 4$, deux fois plus grand que $f'_x(C) = 2$.`, ''],
            [r`<b>Orthogonalité en $C$.</b> La tangente à l'ellipse $x^2 + 2y^2 = 3$ a pour direction $(2\,;-1)$.`, r`(2\,;4) \cdot (2\,;-1) = 4 - 4 = 0`],
          ],
          visuel: carteEll() },
        { titre: "Exemple résolu : vérifier l'orthogonalité",
          texte: r`<p>Lab 6, exercice 5. $f(x,y) = x^2y$ pour $x, y > 0$, et $M_0 = (2\,;1)$.</p>`,
          lignes: [
            [r`Gradient en $M_0$ : $f'_x = 2xy$ et $f'_y = x^2$.`, r`\nabla f(2\,;1) = (4\,;4)`],
            [r`Niveau de $M_0$ : $f(2\,;1) = 4$. La courbe de niveau est $x^2y = 4$ : on isole $y$.`, r`y = \varphi(x) = \dfrac{4}{x^2}`],
            [r`Pente de sa tangente : on dérive $4x^{-2}$.`, r`\varphi'(x) = -\dfrac{8}{x^3} \quad\text{donc}\quad \varphi'(2) = -1`],
            [r`Une droite de pente $-1$ a pour direction $(1\,;-1)$ : 1 vers la droite, 1 vers le bas.`, r`\text{direction tangente : } (1\,;-1)`],
            [r`Produit scalaire avec le gradient.`, r`(4\,;4) \cdot (1\,;-1) = 4 - 4 = 0`],
            [r`Le gradient est bien orthogonal à la courbe de niveau. Même vérification dans le cours pour $f = \ln(4 - x^2 - y^2)$ en $(1\,;1)$ : $\nabla f = (-1\,;-1)$, tangente $(-1\,;1)$, produit scalaire nul. Ce gradient pointe vers l'origine, là où $f$ est la plus grande.`, ''],
          ],
          visuel: { type: 'niveaux', x: [1.35, 4.35], y: [0, 2.2], f: (x, y) => x * x * y, point: { x: 2 },
            contrainte: x => 4 / (x * x), reperes: [{ x: 2, y: 1, nom: 'M₀' }],
            lecture: ({ x, y, z }) => r`sur la courbe de niveau : $f = x^2y = ${fr(z, 2)}$<small>$\nabla f = (2xy\,;x^2) \approx (${d2(2 * x * y)}\,;${d2(x * x)})$, tangente $(1\,;${d2(-8 / x ** 3)})$ : produit scalaire $\approx ${d2(2 * x * y - 8 / x)}$</small>` } },
        { titre: "La pente d'une isoquante",
          texte: r`<p class="idee">Le long d'une courbe de niveau, $f$ ne varie pas : $df = 0$. Cette seule égalité donne la pente de la courbe.</p>
            <div class="regle">$$f'_x\,dx + f'_y\,dy = 0 \quad\Longrightarrow\quad \dfrac{dy}{dx} = -\dfrac{f'_x}{f'_y}$$</div>
            <p>Exercice du cours : $Q = 8K^{1/4}L^{3/4}$ en $(16\,;81)$, où $\dfrac{\partial Q}{\partial K} = 6{,}75$ et $\dfrac{\partial Q}{\partial L} = 4$.</p>`,
          lignes: [
            [r`Sur l'isoquante, la production est constante : $dQ = 0$.`, r`6{,}75\,dK + 4\,dL = 0`],
            [r`On isole le rapport $\dfrac{dL}{dK}$.`, r`\dfrac{dL}{dK} = -\dfrac{6{,}75}{4} = -1{,}6875`],
            [r`Interprétation : pour maintenir la production, renoncer à une unité de capital doit être compensé par environ 1,69 unité de travail.`, ''],
            [r`C'est cohérent avec l'orthogonalité : la direction tangente $(1\,;-1{,}6875)$ et le gradient $(6{,}75\,;4)$ ont un produit scalaire nul.`, r`6{,}75 \times 1 + 4 \times (-1{,}6875) = 0`],
          ] },
        { titre: 'À toi',
          question: { enonce: r`Pour $f(x,y) = x^2 + y^2$, le gradient $\nabla f(3\,;1)$ vaut :`,
            choix: [r`$(6\,;2)$`, r`$(3\,;1)$`, r`$(2\,;6)$`], bonne: 0,
            pourquoi: [r`$f'_x = 2x = 6$ et $f'_y = 2y = 2$.`,
              r`Tu as recopié le point. Le gradient contient les <b>dérivées partielles</b> en ce point : $(2x\,;2y) = (6\,;2)$.`,
              r`Les coordonnées sont inversées : d'abord $f'_x = 2 \times 3 = 6$, ensuite $f'_y = 2 \times 1 = 2$.`] } },
      ],
      formules: [
        { tex: r`\nabla f(M_0) = \big(f'_x(M_0)\,,\; f'_y(M_0)\big)`, quand: 'Le gradient (Définition 6.8) : le vecteur des deux dérivées partielles.', mots: 'gradient nabla vecteur' },
        { tex: r`\nabla f(M_0) \perp \text{courbe de niveau passant par } M_0`, quand: 'Proposition 6.4, si f est de classe C¹ et si le gradient n\'est pas nul.', mots: 'gradient orthogonal courbe niveau perpendiculaire' },
        { tex: r`(a\,;b) \cdot (c\,;d) = ac + bd = 0 \iff \text{vecteurs orthogonaux}`, quand: 'Vérifier une orthogonalité avec le produit scalaire.', mots: 'produit scalaire orthogonal' },
        { tex: r`\dfrac{dy}{dx} = -\dfrac{f'_x}{f'_y}`, quand: 'Pente d\'une courbe de niveau (isoquante), obtenue avec df = 0.', mots: 'pente isoquante courbe niveau df nul' },
      ],
      cartes: [
        { recto: r`Définition du gradient $\nabla f(M_0)$ ?`, verso: r`Le vecteur $\big(f'_x(M_0)\,,\; f'_y(M_0)\big)$.` },
        { recto: r`Quel lien entre gradient et courbe de niveau ?`, verso: r`S'il n'est pas nul, le gradient en $M_0$ est orthogonal à la courbe de niveau passant par $M_0$.` },
        { recto: r`Vers où pointe le gradient ?`, verso: r`Vers les valeurs croissantes de $f$ : c'est la direction de la plus forte hausse.` },
        { recto: r`Quand deux vecteurs $(a\,;b)$ et $(c\,;d)$ sont-ils orthogonaux ?`, verso: r`Quand $ac + bd = 0$.` },
        { recto: r`Pente d'une courbe de niveau de $f$ ?`, verso: r`$\dfrac{dy}{dx} = -\dfrac{f'_x}{f'_y}$, car $df = 0$ le long de la courbe.` },
      ],
    },
  ],

  /* ==================================================================== */
  questions: [
    // Fonction et domaine
    { id: 'f1', notion: 'fonction', source: 'prof', num: 601, enonce: r`Le domaine de définition de $f(x,y) = \sqrt{1 - x^2 - y^2}$ est :`,
      choix: [r`$\mathbb{R}^2$`, r`le disque fermé de centre $(0\,;0)$ et de rayon 1`, r`le disque ouvert de centre $(0\,;0)$ et de rayon 1`], bonne: 1,
      pourquoi: [r`Une racine carrée refuse les nombres négatifs : il faut $1 - x^2 - y^2 \ge 0$. Le point $(2\,;0)$, par exemple, donnerait $\sqrt{-3}$.`,
        r`Il faut $1 - x^2 - y^2 \ge 0$, soit $x^2 + y^2 \le 1$ : distance à l'origine au plus 1, bord compris.`,
        r`Le bord est autorisé : sur le cercle $x^2 + y^2 = 1$, on calcule $\sqrt{0} = 0$. L'inégalité est large ($\ge$), donc le disque est <b>fermé</b>.`] },
    { id: 'f2', notion: 'fonction', enonce: r`Le domaine de définition de $f(x,y) = \ln(x + y)$ est :`,
      choix: [r`le demi-plan ouvert $x + y > 0$`, r`le demi-plan fermé $x + y \ge 0$`, r`le quart de plan $x > 0$ et $y > 0$`], bonne: 0,
      pourquoi: [r`L'intérieur d'un logarithme doit être strictement positif.`,
        r`Sur la droite $x + y = 0$, on aurait $\ln(0)$, qui n'existe pas : le bord est exclu.`,
        r`Trop restrictif : c'est la somme qui doit être positive. Le point $(3\,;-1)$ convient, car $\ln(2)$ existe.`] },
    { id: 'f3', notion: 'fonction', enonce: r`Le domaine de définition de $f(x,y) = \dfrac{1}{xy}$ est :`,
      choix: ['le plan privé des deux axes', r`le plan privé du seul point $(0\,;0)$`, r`$\mathbb{R}^2$ tout entier`], bonne: 0,
      pourquoi: [r`Il faut $xy \neq 0$, donc $x \neq 0$ <b>et</b> $y \neq 0$ : on retire les deux axes.`,
        r`Le point $(0\,;5)$ pose aussi problème : $xy = 0$. Un produit est nul dès que l'un des facteurs est nul.`,
        r`On ne peut pas diviser par zéro : tous les points où $xy = 0$ sont interdits.`] },
    { id: 'f4', notion: 'fonction', enonce: r`Le domaine de définition de $f(x,y) = \sqrt{x + y - 1}$ est :`,
      choix: [r`le demi-plan fermé situé au-dessus de la droite $x + y = 1$, droite comprise`, r`le demi-plan ouvert situé au-dessus de la droite $x + y = 1$, droite exclue`, r`le demi-plan fermé situé en dessous de la droite $x + y = 1$`], bonne: 0,
      pourquoi: [r`$x + y - 1 \ge 0 \iff y \ge 1 - x$ : au-dessus de la droite, bord compris.`,
        r`Sur la droite, $\sqrt{0} = 0$ existe. Avec une racine carrée, l'inégalité est large : la droite fait partie du domaine.`,
        r`Teste un point : $(0\,;0)$ donne $\sqrt{-1}$, impossible. Il faut $y \ge 1 - x$, donc être au-dessus.`] },
    { id: 'f5', notion: 'fonction', enonce: r`Le domaine de définition de $g(x,y) = \ln(xy)$ est :`,
      choix: [r`la réunion du premier quadrant ouvert ($x > 0$, $y > 0$) et du troisième quadrant ouvert ($x < 0$, $y < 0$)`, r`le premier quadrant ouvert seulement ($x > 0$, $y > 0$)`, 'le plan privé des deux axes'], bonne: 0,
      pourquoi: [r`Il faut $xy > 0$ : $x$ et $y$ non nuls et de même signe.`,
        r`Tu as oublié les deux négatifs : $(-1\,;-2)$ convient, car $xy = 2 > 0$.`,
        r`$xy \neq 0$ ne suffit pas, il faut $xy > 0$ : le point $(1\,;-1)$ donnerait $\ln(-1)$.`] },
    { id: 'f6', notion: 'fonction', enonce: r`Le domaine de définition de $h(x,y) = \dfrac{1}{x^2 - y}$ est :`,
      choix: [r`le plan privé de la parabole $y = x^2$`, r`le plan privé de la droite $y = x$`, r`la région $y < x^2$, sous la parabole`], bonne: 0,
      pourquoi: [r`Il faut $x^2 - y \neq 0$, soit $y \neq x^2$.`,
        r`$y = x^2$ est l'équation d'une parabole, pas d'une droite.`,
        r`Un dénominateur doit être <b>non nul</b>, pas forcément positif : au-dessus de la parabole, $x^2 - y$ est négatif et la division reste possible.`] },
    { id: 'f7', notion: 'fonction', enonce: r`Le domaine de définition de $k(x,y) = \ln(x - y) + \sqrt{y}$ est l'ensemble des points tels que :`,
      choix: [r`$0 \le y < x$`, r`$0 < y \le x$`, r`$y < x$`], bonne: 0,
      pourquoi: [r`Logarithme : $x - y > 0$ (strict). Racine : $y \ge 0$ (large). Les deux à la fois.`,
        r`Les inégalités sont inversées : le logarithme exige $y < x$ strictement, la racine accepte $y = 0$.`,
        r`Il manque la condition de la racine : $\sqrt{y}$ exige $y \ge 0$.`] },
    { id: 'f8', notion: 'fonction', enonce: r`Le domaine de définition de $f(x,y) = \ln(4 - x^2 - y^2)$ est :`,
      choix: [r`le disque ouvert de centre $(0\,;0)$ et de rayon 2`, r`le disque fermé de centre $(0\,;0)$ et de rayon 2`, r`le disque ouvert de centre $(0\,;0)$ et de rayon 4`], bonne: 0,
      pourquoi: [r`$4 - x^2 - y^2 > 0 \iff x^2 + y^2 < 4$ : distance à l'origine strictement inférieure à $\sqrt{4} = 2$.`,
        r`Sur le cercle de rayon 2, on aurait $\ln(0)$ : le bord est exclu, le disque est ouvert.`,
        r`4 est le <b>carré</b> du rayon : $x^2 + y^2 < 4$ signifie rayon $\sqrt{4} = 2$.`] },
    { id: 'f9', notion: 'fonction', enonce: r`Le graphe d'une fonction de deux variables $z = f(x,y)$ est :`,
      choix: ["une surface dans l'espace", 'une courbe dans le plan', 'une région du plan'], bonne: 0,
      pourquoi: [r`Au-dessus de chaque point $(x,y)$ du domaine, on place un point à la hauteur $z = f(x,y)$.`,
        r`Une courbe dans le plan, c'est le graphe d'une fonction d'<b>une</b> variable, ou une courbe de niveau.`,
        r`La région du plan, c'est le <b>domaine</b>. Le graphe vit dans l'espace, avec une troisième coordonnée $z$.`] },
    { id: 'fg1', notion: 'fonction', gen: () => {
      let a, b, m, v; do { a = entier(1, 4); b = entier(1, 4); m = entier(2, 5); v = [a * a * b + m * a - b, b * b * a + m * b - a, 2 * a * b + m * a - b]; } while (a === b || !tous(...v));
      return { enonce: r`Soit $f(x,y) = x^2y + ${m}x - y$. Alors $f(${a}\,;${b})$ vaut :`, choix: v.map(n => `$${fr(n)}$`), bonne: 0,
        pourquoi: [r`$${a}^2 \times ${b} + ${m} \times ${a} - ${b} = ${a * a * b} + ${m * a} - ${b} = ${fr(v[0])}$.`,
          r`Tu as échangé les deux nombres et calculé $f(${b}\,;${a})$. Le premier nombre remplace $x$, le second remplace $y$.`,
          r`Tu as lu $x^2$ comme $2x$. Or $${a}^2 = ${a * a}$, pas ${2 * a}.`],
        correction: [[r`On remplace $x$ par ${a} et $y$ par ${b}.`, r`f(${a}\,;${b}) = ${a}^2 \times ${b} + ${m} \times ${a} - ${b}`], [r`On calcule.`, r`${a * a * b} + ${m * a} - ${b} = ${fr(v[0])}`]] };
    } },
    { id: 'fg2', notion: 'fonction', gen: () => {
      const c = entier(2, 7);
      return { enonce: r`Lequel de ces points appartient au domaine de définition de $f(x,y) = \ln(x + y - ${c})$ ?`,
        choix: [r`$(${c}\,;1)$`, r`$(${c - 1}\,;1)$`, r`$(1\,;${c - 2})$`], bonne: 0,
        pourquoi: [r`$${c} + 1 - ${c} = 1 > 0$ : $\ln(1)$ existe.`,
          r`$${c - 1} + 1 - ${c} = 0$, et $\ln(0)$ n'existe pas. Avec un logarithme, le bord du domaine est exclu.`,
          r`$1 + ${c - 2} - ${c} = -1 < 0$ : on ne peut pas prendre le logarithme d'un nombre négatif.`] };
    } },
    { id: 'fg3', notion: 'fonction', gen: () => {
      const c = entier(3, 8);
      return { enonce: r`Lequel de ces points appartient au domaine de définition de $f(x,y) = \sqrt{x + y - ${c}}$ ?`,
        choix: [r`$(${c - 1}\,;1)$`, r`$(${c - 2}\,;1)$`, r`$(1\,;${c - 3})$`], bonne: 0,
        pourquoi: [r`$${c - 1} + 1 - ${c} = 0$, et $\sqrt{0} = 0$ existe. Avec une racine carrée, le bord du domaine est inclus.`,
          r`$${c - 2} + 1 - ${c} = -1 < 0$ : pas de racine carrée d'un nombre négatif.`,
          r`$1 + ${c - 3} - ${c} = -2 < 0$ : pas de racine carrée d'un nombre négatif.`] };
    } },

    // Courbes de niveau
    { id: 'n1', notion: 'niveaux', source: 'prof', num: 602, enonce: r`La courbe de niveau $C_k$ de $f(x,y) = x^2 + y^2$, pour $k > 0$, est :`,
      choix: [r`un cercle de rayon $k$`, r`un cercle de rayon $\sqrt{k}$`, 'une parabole'], bonne: 1,
      pourquoi: [r`Dans $x^2 + y^2 = k$, $k$ est le <b>carré</b> du rayon : le rayon vaut $\sqrt{k}$.`,
        r`$x^2 + y^2 = k$ : les points à la distance $\sqrt{k}$ de l'origine.`,
        r`Une parabole serait $y = x^2$. Ici les deux variables sont au carré et s'additionnent : c'est un cercle.`] },
    { id: 'n2', notion: 'niveaux', enonce: r`Pour la fonction de Cobb-Douglas $f(x,y) = \sqrt{xy}$ (avec $x, y > 0$), la courbe de niveau $k > 0$ est :`,
      choix: [r`l'hyperbole $xy = k^2$`, r`la droite $x + y = k$`, r`le cercle $x^2 + y^2 = k^2$`], bonne: 0,
      pourquoi: [r`$\sqrt{xy} = k \iff xy = k^2 \iff y = \dfrac{k^2}{x}$.`,
        r`Sous la racine il y a un <b>produit</b>, pas une somme. $\sqrt{xy} = k$ donne $xy = k^2$.`,
        r`Un cercle viendrait de $x^2 + y^2$. Ici on a un produit $xy$ : c'est une hyperbole.`] },
    { id: 'n3', notion: 'niveaux', enonce: r`Pour $f(x,y) = x^2 + y^2$ et $k < 0$, l'ensemble des points où $f(x,y) = k$ est :`,
      choix: ['vide', r`un cercle de rayon $\sqrt{-k}$`, r`réduit au point $(0\,;0)$`], bonne: 0,
      pourquoi: [r`Une somme de deux carrés n'est jamais négative.`,
        r`$x^2 + y^2$ ne peut pas valoir un nombre négatif : aucun point ne convient.`,
        r`Le point $(0\,;0)$ correspond à $k = 0$, pas à $k < 0$.`] },
    { id: 'n4', notion: 'niveaux', enonce: `En économie, une isoquante est :`,
      choix: ["l'ensemble des combinaisons (capital, travail) qui donnent la même production", "l'ensemble des combinaisons (capital, travail) qui coûtent le même prix", 'la courbe de la production quand seul le capital varie'], bonne: 0,
      pourquoi: [r`C'est une courbe de niveau de la fonction de production.`,
        r`« Iso-quante » : même <b>quantité</b> produite. Le coût n'intervient pas.`,
        r`Ça, c'est une coupe (une fonction partielle). Sur une isoquante, capital et travail varient tous les deux, et la production reste fixe.`] },
    { id: 'n5', notion: 'niveaux', enonce: r`Soit $f(x,y) = x^2 + 2y^2$. Le point $C = (1\,;1)$ est sur la courbe de niveau :`,
      choix: [r`$k = 3$`, r`$k = 2$`, r`$k = 5$`], bonne: 0,
      pourquoi: [r`$f(1\,;1) = 1 + 2 \times 1 = 3$.`,
        r`Tu as oublié le coefficient 2 devant $y^2$ : $1^2 + 2 \times 1^2 = 3$.`,
        r`Tu as mis le 2 au carré lui aussi. Seul $y$ est au carré : $2 \times 1^2 = 2$, pas $(2 \times 1)^2 = 4$.`] },
    { id: 'n6', notion: 'niveaux', enonce: `Sur une carte, les courbes de niveau de f sont plus serrées dans la direction verticale que dans la direction horizontale. On en déduit que :`,
      choix: ['f varie plus vite quand y change que quand x change', 'f varie plus vite quand x change que quand y change', 'f ne dépend pas de y'], bonne: 0,
      pourquoi: [r`Courbes serrées : on change de niveau en peu de distance, donc $f$ varie vite.`,
        r`C'est l'inverse : des courbes serrées signalent une variation <b>rapide</b>.`,
        r`Si $f$ ne dépendait pas de $y$, monter ou descendre ne ferait traverser aucune courbe de niveau.`] },
    { id: 'n7', notion: 'niveaux', enonce: r`Pour $f(x,y) = \ln(4 - x^2 - y^2)$, la courbe de niveau $C_k$ est non vide si et seulement si :`,
      choix: [r`$k \le \ln 4$`, r`$k \le 4$`, r`$k \ge 0$`], bonne: 0,
      pourquoi: [r`$x^2 + y^2 = 4 - e^{k}$ exige $4 - e^{k} \ge 0$, soit $k \le \ln 4$.`,
        r`Il manque le logarithme : la condition est $e^{k} \le 4$, donc $k \le \ln 4 \approx 1{,}39$.`,
        r`$k$ peut être négatif : $f$ prend des valeurs très négatives près du bord du disque. La seule limite est en haut : $k \le \ln 4$.`],
      correction: [[r`Équation de la courbe de niveau.`, r`\ln(4 - x^2 - y^2) = k \iff x^2 + y^2 = 4 - e^{k}`], [r`Le membre de droite doit être positif ou nul.`, r`4 - e^{k} \ge 0 \iff e^{k} \le 4 \iff k \le \ln 4`]] },
    { id: 'n8', notion: 'niveaux', enonce: r`Pour $f(x,y) = \ln(4 - x^2 - y^2)$, la courbe de niveau $0$ est un cercle de centre $(0\,;0)$ et de rayon :`,
      choix: [r`$\sqrt{3}$`, r`$2$`, r`$3$`], bonne: 0,
      pourquoi: [r`$\ln(4 - x^2 - y^2) = 0 \iff 4 - x^2 - y^2 = e^{0} = 1 \iff x^2 + y^2 = 3$.`,
        r`Tu as pris $e^{0} = 0$. Or $e^{0} = 1$ : on obtient $x^2 + y^2 = 3$, pas 4.`,
        r`3 est le carré du rayon : le rayon vaut $\sqrt{3}$.`] },
    { id: 'n9', notion: 'niveaux', enonce: `En économie, une courbe d'indifférence est une courbe de niveau :`,
      choix: ["d'une fonction d'utilité", "d'une fonction de production", "d'une fonction de coût"], bonne: 0,
      pourquoi: [r`Tous les paniers d'une même courbe donnent la même utilité : le consommateur est « indifférent » entre eux.`,
        r`Pour une fonction de production, la courbe de niveau s'appelle une isoquante.`,
        r`L'indifférence concerne la satisfaction du consommateur, donc l'utilité.`] },
    { id: 'ng1', notion: 'niveaux', gen: () => {
      const N = tirer([9, 16, 25, 36, 49, 64, 81, 100]), R = Math.sqrt(N);
      return { enonce: r`La courbe de niveau $k = ${N}$ de $f(x,y) = x^2 + y^2$ est un cercle de centre $(0\,;0)$ et de rayon :`,
        choix: [`$${R}$`, `$${N}$`, `$${fr(N / 2)}$`], bonne: 0,
        pourquoi: [r`$x^2 + y^2 = ${N}$ : le rayon est $\sqrt{${N}} = ${R}$.`,
          r`Tu as pris $k$ pour le rayon. $k$ est le carré du rayon : rayon $= \sqrt{${N}} = ${R}$.`,
          r`Tu as divisé par 2 au lieu de prendre la racine carrée : $\sqrt{${N}} = ${R}$.`] };
    } },
    { id: 'ng2', notion: 'niveaux', gen: () => {
      let a, b, m, v; do { a = entier(1, 4); b = entier(1, 3); m = entier(2, 3); v = [a * a + m * b * b, a * a + (m * b) ** 2, 2 * a + 2 * m * b]; } while (!tous(...v));
      return { enonce: r`Soit $f(x,y) = x^2 + ${m}y^2$. Le point $(${a}\,;${b})$ est sur la courbe de niveau :`, choix: v.map(n => `$k = ${n}$`), bonne: 0,
        pourquoi: [r`$f(${a}\,;${b}) = ${a}^2 + ${m} \times ${b}^2 = ${a * a} + ${m * b * b} = ${v[0]}$.`,
          r`Tu as mis le coefficient ${m} au carré lui aussi. Seul $y$ est au carré : $${m} \times ${b}^2 = ${m * b * b}$.`,
          r`Tu as doublé au lieu d'élever au carré : $x^2$ n'est pas $2x$.`],
        correction: [[r`Un point est sur la courbe de niveau $k = f(\text{ce point})$.`, r`f(${a}\,;${b}) = ${a}^2 + ${m} \times ${b}^2`], [r`On calcule.`, r`${a * a} + ${m * b * b} = ${v[0]}`]] };
    } },
    { id: 'ng3', notion: 'niveaux', gen: () => {
      let k, a, v; do { k = tirer([2, 3, 4, 6]); a = tirer([1, 2, 3, 4, 6]); v = [k * k / a, k / a, k * k - a]; } while (k % a !== 0 || !tous(...v));
      return { enonce: r`Sur la courbe de niveau $k = ${k}$ de $f(x,y) = \sqrt{xy}$ (avec $x, y > 0$), le point d'abscisse $x = ${a}$ a pour ordonnée :`,
        choix: v.map(n => `$y = ${n}$`), bonne: 0,
        pourquoi: [r`$\sqrt{xy} = ${k} \iff xy = ${k * k}$, donc $y = \dfrac{${k * k}}{${a}} = ${v[0]}$.`,
          r`Tu as oublié d'élever $k$ au carré : $\sqrt{xy} = ${k}$ donne $xy = ${k * k}$, pas $xy = ${k}$.`,
          r`De $xy = ${k * k}$ on tire $y$ en <b>divisant</b> par $x$, pas en soustrayant.`],
        correction: [[r`Équation de la courbe de niveau.`, r`\sqrt{xy} = ${k} \iff xy = ${k * k}`], [r`On remplace $x$ par ${a} et on isole $y$.`, r`y = \dfrac{${k * k}}{${a}} = ${v[0]}`]] };
    } },

    // Dérivées partielles
    { id: 'd1', notion: 'partielles', source: 'prof', num: 603, enonce: r`Pour calculer $\dfrac{\partial f}{\partial x}$, on :`,
      choix: [r`considère $y$ comme une constante`, r`considère $x$ comme une constante`, r`dérive $x$ et $y$ ensemble`], bonne: 0,
      pourquoi: [r`On dérive par rapport à $x$, donc c'est $y$ qui est fixé.`,
        r`C'est l'inverse : fixer $x$ sert à calculer $\dfrac{\partial f}{\partial y}$.`,
        r`Une dérivée partielle ne fait varier qu'<b>une</b> variable à la fois.`] },
    { id: 'd2', notion: 'partielles', enonce: r`Pour $f(x,y) = x^2y + 3xy^2 - y$, la dérivée partielle par rapport à $x$ est :`,
      choix: [r`$f'_x = 2xy + 3y^2$`, r`$f'_x = x^2 + 6xy - 1$`, r`$f'_x = 2xy + 3y^2 - 1$`], bonne: 0,
      pourquoi: [r`$x^2y$ donne $2xy$, $3xy^2$ donne $3y^2$, et $-y$ (sans $x$) donne 0.`,
        r`C'est $f'_y$ : tu as dérivé par rapport à $y$.`,
        r`Le terme $-y$ ne contient pas de $x$ : par rapport à $x$, c'est une constante, sa dérivée est 0 et non $-1$.`] },
    { id: 'd3', notion: 'partielles', enonce: r`Pour $f(x,y) = x^2y + 3xy^2 - y$, la valeur $f'_y(1\,;2)$ est :`,
      choix: [r`$12$`, r`$16$`, r`$13$`], bonne: 0,
      pourquoi: [r`$f'_y = x^2 + 6xy - 1$, donc $f'_y(1\,;2) = 1 + 12 - 1 = 12$.`,
        r`16 est $f'_x(1\,;2) = 2xy + 3y^2 = 4 + 12$. La question porte sur $f'_y$.`,
        r`Tu as oublié le $-1$ qui vient du terme $-y$ : $f'_y = x^2 + 6xy - 1$.`],
      correction: [[r`On dérive par rapport à $y$, avec $x$ fixé.`, r`f'_y = x^2 + 6xy - 1`], [r`On remplace $x$ par 1 et $y$ par 2.`, r`f'_y(1\,;2) = 1 + 12 - 1 = 12`]] },
    { id: 'd4', notion: 'partielles', enonce: r`Pour $x, y > 0$ et $f(x,y) = x\,e^{y} + \ln(xy)$, la dérivée partielle $f'_x$ vaut :`,
      choix: [r`$e^{y} + \dfrac{1}{x}$`, r`$x\,e^{y} + \dfrac{1}{y}$`, r`$e^{y} + \dfrac{1}{xy}$`], bonne: 0,
      pourquoi: [r`$x\,e^{y}$ donne $e^{y}$ (coefficient de $x$), et $\ln(xy) = \ln x + \ln y$ donne $\dfrac{1}{x}$.`,
        r`C'est $f'_y$ : tu as dérivé par rapport à $y$.`,
        r`Pour $\ln(u)$ la dérivée est $\dfrac{u'}{u}$ : avec $u = xy$ et $u' = y$, on obtient $\dfrac{y}{xy} = \dfrac{1}{x}$. Tu as oublié $u'$.`] },
    { id: 'd5', notion: 'partielles', enonce: r`Pour $f(x,y) = 3x^2y - xy^3 + 2x$, la valeur $f'_x(1\,;2)$ est :`,
      choix: [r`$6$`, r`$-9$`, r`$4$`], bonne: 0,
      pourquoi: [r`$f'_x = 6xy - y^3 + 2$, donc $f'_x(1\,;2) = 12 - 8 + 2 = 6$.`,
        r`$-9$ est $f'_y(1\,;2) = 3x^2 - 3xy^2 = 3 - 12$. La question porte sur $f'_x$.`,
        r`Tu as oublié le terme $2x$, dont la dérivée est 2 : $12 - 8 + 2 = 6$.`],
      correction: [[r`On dérive par rapport à $x$, avec $y$ fixé.`, r`f'_x = 6xy - y^3 + 2`], [r`On remplace.`, r`f'_x(1\,;2) = 12 - 8 + 2 = 6`]] },
    { id: 'd6', notion: 'partielles', enonce: r`Pour $y > 0$ et $g(x,y) = e^{xy} + x\ln(y)$, la dérivée partielle $g'_x$ vaut :`,
      choix: [r`$y\,e^{xy} + \ln(y)$`, r`$e^{xy} + \ln(y)$`, r`$x\,e^{xy} + \dfrac{x}{y}$`], bonne: 0,
      pourquoi: [r`$(e^{u})' = u'\,e^{u}$ avec $u = xy$ et $u' = y$ ; et $x\ln(y)$ donne $\ln(y)$.`,
        r`Il manque la dérivée de l'exposant : $u = xy$ donne $u' = y$ par rapport à $x$.`,
        r`C'est $g'_y$ : tu as dérivé par rapport à $y$.`] },
    { id: 'd7', notion: 'partielles', enonce: r`Pour $h(x,y) = \ln(x^2 + y^2)$, la valeur $h'_x(1\,;2)$ est :`,
      choix: [r`$\dfrac{2}{5}$`, r`$\dfrac{1}{5}$`, r`$\dfrac{4}{5}$`], bonne: 0,
      pourquoi: [r`$h'_x = \dfrac{2x}{x^2+y^2}$, donc $h'_x(1\,;2) = \dfrac{2}{5}$.`,
        r`Tu as oublié $u' = 2x$ au numérateur : $(\ln u)' = \dfrac{u'}{u}$, pas $\dfrac{1}{u}$.`,
        r`$\dfrac{4}{5}$ est $h'_y(1\,;2) = \dfrac{2y}{x^2+y^2}$. La question porte sur $h'_x$.`],
      correction: [[r`$u = x^2 + y^2$, et par rapport à $x$ : $u' = 2x$.`, r`h'_x = \dfrac{2x}{x^2+y^2}`], [r`En $(1\,;2)$, le dénominateur vaut 5.`, r`h'_x(1\,;2) = \dfrac{2}{5}`]] },
    { id: 'd8', notion: 'partielles', enonce: r`Pour $x \neq y$ et $k(x,y) = \dfrac{x+y}{x-y}$, la dérivée partielle $k'_x$ vaut :`,
      choix: [r`$\dfrac{-2y}{(x-y)^2}$`, r`$\dfrac{2x}{(x-y)^2}$`, r`$1$`], bonne: 0,
      pourquoi: [r`$\dfrac{u'v - uv'}{v^2} = \dfrac{(x-y) - (x+y)}{(x-y)^2} = \dfrac{-2y}{(x-y)^2}$.`,
        r`C'est $k'_y$ : par rapport à $y$, $v' = -1$ et le numérateur devient $2x$.`,
        r`Tu as dérivé le haut et le bas séparément ($1$ sur $1$). Pour un quotient, la règle est $\dfrac{u'v - uv'}{v^2}$.`],
      correction: [[r`Par rapport à $x$ : $u = x+y$, $u' = 1$, $v = x-y$, $v' = 1$.`, r`k'_x = \dfrac{1 \times (x-y) - (x+y) \times 1}{(x-y)^2}`], [r`On simplifie le numérateur.`, r`k'_x = \dfrac{-2y}{(x-y)^2}`]] },
    { id: 'd9', notion: 'partielles', enonce: r`Pour une fonction $f$, on a $f'_x(1\,;2) = 16$. Cela signifie que :`,
      choix: [r`en partant de $(1\,;2)$, si $x$ augmente légèrement à $y$ fixé, $f$ augmente d'environ 16 unités par unité de $x$`, r`$f(1\,;2) = 16$`, r`si $x$ et $y$ augmentent tous les deux d'une unité, $f$ augmente de 16`], bonne: 0,
      pourquoi: [r`C'est la lecture d'une dérivée partielle : une seule variable bouge, l'autre est fixée.`,
        r`$f'_x(1\,;2)$ est une pente, pas la valeur de la fonction.`,
        r`Dans $f'_x$, seule $x$ varie : $y$ reste fixé.`] },
    { id: 'd10', notion: 'partielles', enonce: r`Pour $f(x,y) = x^2 + 2y^2$ et $A = (2\,;0)$, la valeur $f'_y(A)$ est :`,
      choix: [r`$0$`, r`$4$`, r`$8$`], bonne: 0,
      pourquoi: [r`$f'_y = 4y$, donc $f'_y(2\,;0) = 0$. Sur la carte : en montant ou en descendant depuis $A$, on rejoint des niveaux plus élevés des deux côtés.`,
        r`4 est $f'_x(A) = 2x = 4$. La question porte sur $f'_y$.`,
        r`$f'_y = 4y$ : il faut remplacer $y$ par 0, pas par l'abscisse 2.`] },
    { id: 'dg1', notion: 'partielles', gen: () => {
      const a = entier(2, 6), m = entier(2, 4), n = entier(2, 4);
      return { enonce: r`La dérivée partielle par rapport à $x$ de $f(x,y) = ${a}${pw('x', m)}${pw('y', n)}$ est :`,
        choix: [`$f'_x = ${a * m}${pw('x', m - 1)}${pw('y', n)}$`, `$f'_x = ${a * n}${pw('x', m)}${pw('y', n - 1)}$`, `$f'_x = ${a * m}${pw('x', m - 1)}$`], bonne: 0,
        pourquoi: [r`$${pw('y', n)}$ est un coefficient ; $${pw('x', m)}$ donne $${m}${pw('x', m - 1)}$, et $${a} \times ${m} = ${a * m}$.`,
          r`Tu as dérivé par rapport à $y$. Ici c'est $x$ qui varie, $y$ est fixé.`,
          r`Le facteur $${pw('y', n)}$ a disparu. Une constante en facteur reste en facteur.`] };
    } },
    { id: 'dg2', notion: 'partielles', gen: () => {
      let a, b, p, q, v; do { a = entier(1, 4); b = entier(1, 4); p = entier(1, 3); q = entier(1, 3); v = [2 * a * p * q + b * q * q, a * p * p + 2 * b * p * q, a * p * p * q + b * p * q * q]; } while (!tous(...v));
      return { enonce: r`Soit $f(x,y) = ${un(a)}x^2y + ${un(b)}xy^2$. Alors $f'_x(${p}\,;${q})$ vaut :`, choix: v.map(n => `$${n}$`), bonne: 0,
        pourquoi: [r`$f'_x = ${2 * a}xy + ${un(b)}y^2$, donc $f'_x(${p}\,;${q}) = ${2 * a * p * q} + ${b * q * q} = ${v[0]}$.`,
          r`Tu as calculé $f'_y(${p}\,;${q})$, avec $f'_y = ${un(a)}x^2 + ${2 * b}xy$. La question porte sur la dérivée par rapport à $x$.`,
          r`Tu as calculé $f(${p}\,;${q})$ sans dériver.`],
        correction: [[r`On dérive par rapport à $x$, avec $y$ fixé.`, r`f'_x = ${2 * a}xy + ${un(b)}y^2`], [r`On remplace $x$ par ${p} et $y$ par ${q}.`, r`f'_x(${p}\,;${q}) = ${2 * a} \times ${p} \times ${q} + ${b} \times ${q}^2 = ${v[0]}`]] };
    } },
    { id: 'dg3', notion: 'partielles', gen: () => {
      let a, b; do { a = entier(2, 6); b = entier(2, 6); } while (a === b);
      const u = `${a}x + ${b}y`;
      return { enonce: r`La dérivée partielle par rapport à $x$ de $h(x,y) = \ln(${u})$ est :`,
        choix: [r`$h'_x = \dfrac{${a}}{${u}}$`, r`$h'_x = \dfrac{1}{${u}}$`, r`$h'_x = \dfrac{${b}}{${u}}$`], bonne: 0,
        pourquoi: [r`$(\ln u)' = \dfrac{u'}{u}$ avec $u = ${u}$ et, par rapport à $x$, $u' = ${a}$.`,
          r`Il manque $u'$ au numérateur : par rapport à $x$, la dérivée de $${u}$ est ${a}.`,
          r`${b} est la dérivée de $${u}$ par rapport à $y$. Par rapport à $x$, c'est ${a}.`] };
    } },
    { id: 'dg4', notion: 'partielles', gen: () => {
      const a = entier(2, 5);
      return { enonce: r`La dérivée partielle par rapport à $y$ de $g(x,y) = e^{${a}xy}$ est :`,
        choix: [r`$g'_y = ${a}x\,e^{${a}xy}$`, r`$g'_y = e^{${a}xy}$`, r`$g'_y = ${a}y\,e^{${a}xy}$`], bonne: 0,
        pourquoi: [r`$(e^{u})' = u'\,e^{u}$ avec $u = ${a}xy$ et, par rapport à $y$, $u' = ${a}x$.`,
          r`Il manque la dérivée de l'exposant : par rapport à $y$, $u' = ${a}x$.`,
          r`$${a}y$ est la dérivée de l'exposant par rapport à $x$. Par rapport à $y$, c'est $${a}x$.`] };
    } },

    // Productivités et coûts marginaux
    { id: 'm1', notion: 'marginales', enonce: r`Pour $Q(K,L) = 20\sqrt{KL}$, la productivité marginale du capital $\dfrac{\partial Q}{\partial K}$ vaut :`,
      choix: [r`$10\sqrt{\dfrac{L}{K}}$`, r`$10\sqrt{\dfrac{K}{L}}$`, r`$\dfrac{10}{\sqrt{KL}}$`], bonne: 0,
      pourquoi: [r`$Q = 20K^{1/2}L^{1/2}$, donc $\dfrac{\partial Q}{\partial K} = 10K^{-1/2}L^{1/2} = 10\sqrt{\dfrac{L}{K}}$.`,
        r`C'est $\dfrac{\partial Q}{\partial L}$, la productivité marginale du <b>travail</b>.`,
        r`Tu as dérivé la racine sans multiplier par la dérivée de l'intérieur. Par rapport à $K$, $(KL)' = L$ : $20 \times \dfrac{L}{2\sqrt{KL}} = 10\sqrt{\dfrac{L}{K}}$.`] },
    { id: 'm2', notion: 'marginales', enonce: r`Pour $Q(K,L) = 20\sqrt{KL}$, la valeur de $\dfrac{\partial Q}{\partial K}$ en $(K\,;L) = (100\,;25)$ est :`,
      choix: [r`$5$`, r`$20$`, r`$1\,000$`], bonne: 0,
      pourquoi: [r`$10\sqrt{\dfrac{25}{100}} = 10 \times 0{,}5 = 5$.`,
        r`20 est $\dfrac{\partial Q}{\partial L} = 10\sqrt{\dfrac{100}{25}}$, la productivité marginale du travail.`,
        r`1 000 est la production $Q(100\,;25)$ elle-même, pas sa dérivée.`],
      correction: [[r`Formule de la productivité marginale du capital.`, r`\dfrac{\partial Q}{\partial K} = 10\sqrt{\dfrac{L}{K}}`], [r`En $(100\,;25)$.`, r`10\sqrt{\dfrac{25}{100}} = 10 \times 0{,}5 = 5`]] },
    { id: 'm3', notion: 'marginales', enonce: r`Pour une production $Q(K,L)$, on a $\dfrac{\partial Q}{\partial L} = 20$ au point actuel. Cela signifie que :`,
      choix: ["à capital fixé, une unité de travail de plus augmente la production d'environ 20 unités", 'la production totale est de 20 unités', "si le capital et le travail augmentent chacun d'une unité, la production augmente de 20 unités"], bonne: 0,
      pourquoi: [r`C'est la productivité marginale du travail.`,
        r`La dérivée partielle mesure une variation, pas le niveau de production.`,
        r`Seul le travail varie : le capital reste fixé.`] },
    { id: 'm4', notion: 'marginales', enonce: r`Pour $Q = 20\sqrt{KL}$, $\dfrac{\partial Q}{\partial K} = 10\sqrt{\dfrac{L}{K}}$ diminue quand $K$ augmente (à $L$ fixé). Cela signifie que :`,
      choix: ['chaque unité de capital supplémentaire est moins productive que la précédente', 'la production diminue quand le capital augmente', "le capital n'a aucun effet sur la production"], bonne: 0,
      pourquoi: [r`La production continue de monter, mais de moins en moins vite.`,
        r`$\dfrac{\partial Q}{\partial K}$ reste <b>positive</b> : la production augmente toujours avec $K$. C'est la <b>vitesse</b> de hausse qui diminue.`,
        r`$\dfrac{\partial Q}{\partial K}$ n'est pas nulle : le capital a un effet, qui s'affaiblit simplement.`] },
    { id: 'm5', notion: 'marginales', enonce: r`Pour $Q(K,L) = 8K^{1/4}L^{3/4}$, la dérivée partielle $\dfrac{\partial Q}{\partial K}$ vaut :`,
      choix: [r`$2\,K^{-3/4}L^{3/4}$`, r`$8\,K^{-3/4}L^{3/4}$`, r`$6\,K^{1/4}L^{-1/4}$`], bonne: 0,
      pourquoi: [r`L'exposant $\tfrac14$ descend devant ($8 \times \tfrac14 = 2$) et diminue de 1 ($\tfrac14 - 1 = -\tfrac34$).`,
        r`Tu as baissé l'exposant mais oublié de multiplier par $\tfrac14$ : $8 \times \tfrac14 = 2$.`,
        r`C'est $\dfrac{\partial Q}{\partial L}$ : tu as dérivé par rapport à $L$.`] },
    { id: 'm6', notion: 'marginales', enonce: r`Pour $Q(K,L) = 8K^{1/4}L^{3/4}$, on a $\dfrac{\partial Q}{\partial L} = 6K^{1/4}L^{-1/4}$. Sa valeur en $(16\,;81)$ est :`,
      choix: [r`$4$`, r`$6{,}75$`, r`$36$`], bonne: 0,
      pourquoi: [r`$16^{1/4} = 2$ et $81^{-1/4} = \dfrac{1}{3}$, donc $6 \times \dfrac{2}{3} = 4$.`,
        r`$6{,}75$ est $\dfrac{\partial Q}{\partial K} = 2 \times \dfrac{27}{8}$, la productivité marginale du capital.`,
        r`Tu as multiplié par 3 au lieu de diviser : l'exposant $-\tfrac14$ est négatif, donc $81^{-1/4} = \dfrac{1}{3}$.`],
      correction: [[r`Les puissances : $16 = 2^4$ et $81 = 3^4$.`, r`16^{1/4} = 2 \qquad 81^{-1/4} = \dfrac{1}{3}`], [r`On remplace.`, r`\dfrac{\partial Q}{\partial L} = 6 \times 2 \times \dfrac{1}{3} = 4`]] },
    { id: 'm7', notion: 'marginales', enonce: r`Le coût de deux produits est $C(x,y) = 100 + 0{,}2x^2 + 0{,}3xy + 0{,}1y^2$. Le coût marginal $C'_x$ en $(10\,;20)$ vaut :`,
      choix: [r`$10$`, r`$7$`, r`$4$`], bonne: 0,
      pourquoi: [r`$C'_x = 0{,}4x + 0{,}3y = 4 + 6 = 10$.`,
        r`7 est $C'_y(10\,;20) = 0{,}3x + 0{,}2y = 3 + 4$. La question porte sur $C'_x$.`,
        r`Tu as oublié le terme $0{,}3xy$, dont la dérivée par rapport à $x$ est $0{,}3y = 6$.`],
      correction: [[r`On dérive par rapport à $x$.`, r`C'_x = 0{,}4x + 0{,}3y`], [r`En $(10\,;20)$.`, r`C'_x = 4 + 6 = 10`]] },
    { id: 'm8', notion: 'marginales', enonce: r`Le coût total $C(x,y)$ est en milliers d'euros, $x$ et $y$ en centaines d'unités des produits A et B. On a $C'_y(10\,;20) = 7$. Cela signifie que :`,
      choix: ["produire une centaine d'unités de B en plus, avec A fixé, coûte environ 7 milliers d'euros de plus", "le coût total est de 7 milliers d'euros", "produire une centaine d'unités de A en plus, avec B fixé, coûte environ 7 milliers d'euros de plus"], bonne: 0,
      pourquoi: [r`$C'_y$ est le coût marginal de B : $y$ varie, $x$ est fixé.`,
        r`Le coût total est $C(10\,;20)$ (220 dans le Lab 6), pas $C'_y(10\,;20)$. La dérivée mesure un coût <b>supplémentaire</b>.`,
        r`$C'_y$ concerne le produit B (variable $y$). Pour A, c'est $C'_x = 10$.`] },
    { id: 'mg1', notion: 'marginales', gen: () => {
      let A, a, b, v; do { A = tirer([10, 20, 40]); a = tirer([2, 4, 5, 10]); b = tirer([2, 4, 5, 10]); v = [A / 2 * b / a, A / 2 * a / b, A * a * b]; } while (a === b || !tous(...v));
      const K = a * a, L = b * b;
      return { enonce: r`Une entreprise produit $Q(K,L) = ${A}\sqrt{KL}$. En $(K\,;L) = (${K}\,;${L})$, la productivité marginale du capital $\dfrac{\partial Q}{\partial K}$ vaut :`,
        choix: v.map(n => `$${fr(n)}$`), bonne: 0,
        pourquoi: [r`$\dfrac{\partial Q}{\partial K} = ${A / 2}\sqrt{\dfrac{L}{K}} = ${A / 2} \times \dfrac{${b}}{${a}} = ${fr(v[0])}$.`,
          r`Tu as calculé $\dfrac{\partial Q}{\partial L} = ${A / 2}\sqrt{\dfrac{K}{L}}$, la productivité marginale du <b>travail</b>.`,
          r`C'est la production $Q(${K}\,;${L})$ elle-même, pas sa dérivée.`],
        correction: [[r`On écrit $Q = ${A}\,K^{1/2}L^{1/2}$ et on dérive par rapport à $K$.`, r`\dfrac{\partial Q}{\partial K} = ${A / 2}\,K^{-1/2}L^{1/2} = ${A / 2}\sqrt{\dfrac{L}{K}}`],
          [r`On remplace : $\sqrt{${L}} = ${b}$ et $\sqrt{${K}} = ${a}$.`, r`${A / 2} \times \dfrac{${b}}{${a}} = ${fr(v[0])}`]] };
    } },
    { id: 'mg2', notion: 'marginales', gen: () => {
      let a, b, c, p, q, v; do { a = tirer([1, 2, 3]); b = tirer([2, 3, 5]); c = tirer([1, 2]); p = tirer([10, 20]); q = tirer([10, 20, 30]); v = [(2 * a * p + b * q) / 10, (b * p + 2 * c * q) / 10, (a * p + b * q) / 10]; } while (!tous(...v));
      return { enonce: r`Le coût total de deux produits est $C(x,y) = 100 + ${fr(a / 10)}x^2 + ${fr(b / 10)}xy + ${fr(c / 10)}y^2$. Le coût marginal $C'_x$ en $(${p}\,;${q})$ vaut :`,
        choix: v.map(n => `$${fr(n)}$`), bonne: 0,
        pourquoi: [r`$C'_x = ${fr(2 * a / 10)}x + ${fr(b / 10)}y$, donc $C'_x(${p}\,;${q}) = ${fr(2 * a * p / 10)} + ${fr(b * q / 10)} = ${fr(v[0])}$.`,
          r`Tu as calculé $C'_y = ${fr(b / 10)}x + ${fr(2 * c / 10)}y$, le coût marginal de l'autre produit.`,
          r`Tu as oublié le 2 en dérivant $x^2$ : $(${fr(a / 10)}x^2)' = ${fr(2 * a / 10)}x$.`],
        correction: [[r`On dérive par rapport à $x$ : le terme en $y^2$ et la constante donnent 0.`, r`C'_x = ${fr(2 * a / 10)}x + ${fr(b / 10)}y`],
          [r`On remplace $x$ par ${p} et $y$ par ${q}.`, r`C'_x(${p}\,;${q}) = ${fr(2 * a * p / 10)} + ${fr(b * q / 10)} = ${fr(v[0])}`]] };
    } },

    // Dérivées d'ordre 2 et Schwarz
    { id: 's1', notion: 'ordre2', source: 'prof', num: 604, enonce: r`Si $f$ est de classe $C^2$, alors :`,
      choix: [r`$f''_{xy} = f''_{yx}$`, r`$f''_{xy} = -f''_{yx}$`, r`$f''_{xy} = 0$`], bonne: 0,
      pourquoi: [r`C'est le théorème de Schwarz (Proposition 6.1).`,
        r`Aucun signe moins : les deux dérivées croisées sont égales.`,
        r`Elles sont égales entre elles, mais pas nulles en général. Pour $f = x^2y + 3xy^2 - y$, $f''_{xy} = 2x + 6y$.`] },
    { id: 's2', notion: 'ordre2', enonce: r`Pour $f(x,y) = x^2y + 3xy^2 - y$, on a $f'_x = 2xy + 3y^2$. La dérivée seconde $f''_{x^2}$ vaut :`,
      choix: [r`$2y$`, r`$6x$`, r`$2x + 6y$`], bonne: 0,
      pourquoi: [r`On dérive $f'_x$ par rapport à $x$ : $2xy$ donne $2y$, et $3y^2$ donne 0.`,
        r`$6x$ est $f''_{y^2}$ : on y dérive $f'_y$ par rapport à $y$.`,
        r`$2x + 6y$ est la dérivée croisée : tu as dérivé $f'_x$ par rapport à $y$ au lieu de $x$.`] },
    { id: 's3', notion: 'ordre2', enonce: r`Pour $f(x,y) = 3x^2y - xy^3 + 2x$, la dérivée croisée $f''_{xy}$ vaut :`,
      choix: [r`$6x - 3y^2$`, r`$6y$`, r`$-6xy$`], bonne: 0,
      pourquoi: [r`$f'_y = 3x^2 - 3xy^2$, puis on dérive par rapport à $x$ : $6x - 3y^2$.`,
        r`$6y$ est $f''_{x^2}$ : deux dérivations en $x$.`,
        r`$-6xy$ est $f''_{y^2}$ : deux dérivations en $y$.`],
      correction: [[r`Première dérivation, par rapport à $y$.`, r`f'_y = 3x^2 - 3xy^2`], [r`Seconde dérivation, par rapport à $x$.`, r`f''_{xy} = 6x - 3y^2`]] },
    { id: 's4', notion: 'ordre2', enonce: r`Pour $f(x,y) = 3x^2y - xy^3 + 2x$, la valeur $f''_{y^2}(1\,;2)$ est :`,
      choix: [r`$-12$`, r`$12$`, r`$-6$`], bonne: 0,
      pourquoi: [r`$f'_y = 3x^2 - 3xy^2$, donc $f''_{y^2} = -6xy$ et $f''_{y^2}(1\,;2) = -12$.`,
        r`12 est $f''_{x^2}(1\,;2) = 6y$. La question porte sur $f''_{y^2}$.`,
        r`$-6$ est la dérivée croisée $f''_{xy}(1\,;2) = 6x - 3y^2 = 6 - 12$.`],
      correction: [[r`Ordre 1, par rapport à $y$.`, r`f'_y = 3x^2 - 3xy^2`], [r`On dérive encore par rapport à $y$.`, r`f''_{y^2} = -6xy`], [r`En $(1\,;2)$.`, r`f''_{y^2}(1\,;2) = -6 \times 1 \times 2 = -12`]] },
    { id: 's5', notion: 'ordre2', enonce: r`Pour $h(x,y) = \ln(x^2 + y^2)$, on a $h'_y = \dfrac{2y}{x^2+y^2}$. La dérivée croisée $h''_{xy}$ vaut :`,
      choix: [r`$\dfrac{-4xy}{(x^2+y^2)^2}$`, r`$\dfrac{2y^2 - 2x^2}{(x^2+y^2)^2}$`, r`$0$`], bonne: 0,
      pourquoi: [r`On dérive $h'_y$ par rapport à $x$ : $u = 2y$, $u' = 0$, $v' = 2x$, donc $\dfrac{0 - 2y \times 2x}{(x^2+y^2)^2}$.`,
        r`C'est $h''_{x^2}$ : tu as dérivé $h'_x$ par rapport à $x$.`,
        r`Le numérateur $2y$ ne contient pas de $x$, mais le dénominateur $x^2 + y^2$ en contient : la dérivée n'est pas nulle.`] },
    { id: 's6', notion: 'ordre2', enonce: r`Pour $h(x,y) = \ln(x^2 + y^2)$, on a $h'_x = \dfrac{2x}{x^2+y^2}$. La dérivée seconde $h''_{x^2}$ vaut :`,
      choix: [r`$\dfrac{2y^2 - 2x^2}{(x^2+y^2)^2}$`, r`$\dfrac{2}{x^2+y^2}$`, r`$\dfrac{-4x^2}{(x^2+y^2)^2}$`], bonne: 0,
      pourquoi: [r`$\dfrac{u'v - uv'}{v^2} = \dfrac{2(x^2+y^2) - 2x \times 2x}{(x^2+y^2)^2} = \dfrac{2y^2 - 2x^2}{(x^2+y^2)^2}$.`,
        r`Tu as dérivé seulement le numérateur. Le dénominateur dépend aussi de $x$ : il faut la règle du quotient.`,
        r`Il manque le terme $u'v = 2(x^2+y^2)$ : la règle est $\dfrac{u'v - uv'}{v^2}$, pas $\dfrac{-uv'}{v^2}$.`] },
    { id: 's7', notion: 'ordre2', enonce: r`Pour le coût $C(x,y) = 100 + 0{,}2x^2 + 0{,}3xy + 0{,}1y^2$, la dérivée croisée $C''_{xy}$ vaut :`,
      choix: [r`$0{,}3$`, r`$0{,}4$`, r`$0{,}2$`], bonne: 0,
      pourquoi: [r`$C'_y = 0{,}3x + 0{,}2y$, puis on dérive par rapport à $x$ : $0{,}3$.`,
        r`$0{,}4$ est $C''_{x^2}$ : deux dérivations en $x$.`,
        r`$0{,}2$ est $C''_{y^2}$ : deux dérivations en $y$.`] },
    { id: 's8', notion: 'ordre2', enonce: r`Pour un coût $C(x,y)$ de deux produits A et B, on trouve $C''_{xy} = 0{,}3 > 0$. Cela signifie que :`,
      choix: ['le coût marginal de A augmente lorsque la production de B augmente', 'le coût total augmente de 0,3 chaque fois que x augmente de 1', "les coûts des deux produits n'ont aucun lien entre eux"], bonne: 0,
      pourquoi: [r`Les deux produits mobilisent en partie les mêmes ressources : ils se « concurrencent ».`,
        r`Ça, ce serait une dérivée d'ordre 1 ($C'_x = 0{,}3$). Une dérivée croisée décrit la variation d'un coût <b>marginal</b>.`,
        r`Sans lien, la dérivée croisée serait nulle. Ici elle vaut $0{,}3$.`] },
    { id: 's9', notion: 'ordre2', enonce: r`Avec les notations du cours, $f''_{xy}$ désigne :`,
      choix: [r`$\dfrac{\partial}{\partial x}\!\left[\dfrac{\partial f}{\partial y}\right]$`, r`$\dfrac{\partial f}{\partial x} \times \dfrac{\partial f}{\partial y}$`, r`$\dfrac{\partial f}{\partial x} + \dfrac{\partial f}{\partial y}$`], bonne: 0,
      pourquoi: [r`On dérive $f'_y$ par rapport à $x$ : c'est une dérivée <b>de</b> dérivée.`,
        r`Ce n'est pas un produit de deux dérivées premières : on dérive deux fois de suite.`,
        r`Ce n'est pas une somme de deux dérivées premières : on dérive deux fois de suite.`] },
    { id: 'sg1', notion: 'ordre2', gen: () => {
      const a = entier(2, 5), m = entier(2, 4), n = entier(2, 4);
      return { enonce: r`Pour $f(x,y) = ${a}${pw('x', m)}${pw('y', n)}$, la dérivée croisée $f''_{xy}$ vaut :`,
        choix: [`$${a * m * n}${pw('x', m - 1)}${pw('y', n - 1)}$`, `$${a * m * (m - 1)}${pw('x', m - 2)}${pw('y', n)}$`, `$${a * m}${pw('x', m - 1)}${pw('y', n)}$`], bonne: 0,
        pourquoi: [r`$f'_y = ${a * n}${pw('x', m)}${pw('y', n - 1)}$, puis on dérive par rapport à $x$ : $${a * n} \times ${m} = ${a * m * n}$.`,
          r`C'est $f''_{x^2}$ : tu as dérivé deux fois en $x$. La croisée dérive une fois en chaque variable.`,
          r`C'est $f'_x$ : tu t'es arrêté à l'ordre 1. Il reste à dériver par rapport à $y$.`],
        correction: [[r`On dérive d'abord par rapport à $y$.`, r`f'_y = ${a * n}${pw('x', m)}${pw('y', n - 1)}`], [r`Puis par rapport à $x$.`, r`f''_{xy} = ${a * m * n}${pw('x', m - 1)}${pw('y', n - 1)}`]] };
    } },
    { id: 'sg2', notion: 'ordre2', gen: () => {
      let a, b, p, q, v; do { a = entier(1, 4); b = entier(1, 4); p = entier(1, 3); q = entier(1, 3); v = [2 * a * p + 2 * b * q, 2 * a * q, 2 * b * p]; } while (!tous(...v));
      return { enonce: r`Soit $f(x,y) = ${un(a)}x^2y + ${un(b)}xy^2$. La dérivée croisée $f''_{xy}$ en $(${p}\,;${q})$ vaut :`, choix: v.map(n => `$${n}$`), bonne: 0,
        pourquoi: [r`$f'_y = ${un(a)}x^2 + ${2 * b}xy$, puis $f''_{xy} = ${2 * a}x + ${2 * b}y$, soit $${2 * a * p} + ${2 * b * q} = ${v[0]}$.`,
          r`Tu as calculé $f''_{x^2} = ${2 * a}y$ : deux dérivations en $x$.`,
          r`Tu as calculé $f''_{y^2} = ${2 * b}x$ : deux dérivations en $y$.`],
        correction: [[r`On dérive par rapport à $y$.`, r`f'_y = ${un(a)}x^2 + ${2 * b}xy`], [r`Puis par rapport à $x$.`, r`f''_{xy} = ${2 * a}x + ${2 * b}y`], [r`On remplace $x$ par ${p} et $y$ par ${q}.`, r`${2 * a * p} + ${2 * b * q} = ${v[0]}`]] };
    } },
    { id: 'sg3', notion: 'ordre2', gen: () => {
      let a, b; do { a = entier(2, 5); b = entier(2, 5); } while (!tous(a * b, a * a, a + b));
      const e = `e^{${a}x+${b}y}`;
      return { enonce: r`Pour $f(x,y) = ${e}$, la dérivée croisée $f''_{xy}$ vaut :`,
        choix: [`$${a * b}\\,${e}$`, `$${a * a}\\,${e}$`, `$${a + b}\\,${e}$`], bonne: 0,
        pourquoi: [r`$f'_y = ${b}\,${e}$, puis en dérivant par rapport à $x$ on multiplie encore par ${a} : $${a} \times ${b} = ${a * b}$.`,
          r`Tu as dérivé deux fois par rapport à $x$ : c'est $f''_{x^2}$.`,
          r`Les coefficients se <b>multiplient</b> (${a} × ${b}), ils ne s'additionnent pas.`] };
    } },

    // Différentielle
    { id: 'df1', notion: 'differentielle', source: 'prof', num: 606, enonce: r`La différentielle de $f$ en $(x_0,y_0)$ s'écrit :`,
      choix: [r`$df = f'_x\,dy + f'_y\,dx$`, r`$df = f'_x\,dx + f'_y\,dy$`, r`$df = f'_x\,f'_y$`], bonne: 1,
      pourquoi: [r`Les termes sont croisés. Chaque dérivée partielle se multiplie par la variation de <b>sa</b> variable : $f'_x$ avec $dx$.`,
        r`On additionne l'effet de chaque variable (Définition 6.7).`,
        r`Ce n'est pas un produit des deux dérivées : c'est une somme, et il manque $dx$ et $dy$.`] },
    { id: 'df2', notion: 'differentielle', enonce: r`Pour $Q = 20\sqrt{KL}$ en $(100\,;25)$, on a $\dfrac{\partial Q}{\partial K} = 5$ et $\dfrac{\partial Q}{\partial L} = 20$. Le capital augmente de 2 unités et le travail diminue de 1 unité. La production varie d'environ :`,
      choix: [r`$-10$`, r`$+30$`, r`$+35$`], bonne: 0,
      pourquoi: [r`$dQ = 5 \times 2 + 20 \times (-1) = -10$.`,
        r`Tu as oublié que le travail <b>diminue</b> : $dL = -1$, donc le second terme vaut $-20$.`,
        r`Tu as croisé les termes ($5 \times (-1) + 20 \times 2$). $\dfrac{\partial Q}{\partial K}$ va avec $dK$, et $\dfrac{\partial Q}{\partial L}$ avec $dL$.`],
      correction: [[r`Les variations, avec leur signe.`, r`dK = +2 \qquad dL = -1`], [r`La différentielle.`, r`dQ = 5 \times 2 + 20 \times (-1) = -10`]] },
    { id: 'df3', notion: 'differentielle', enonce: r`Soit $f(x,y) = x^3y - 2xy^2 + 5$, avec $f'_x(1\,;2) = -2$ et $f'_y(1\,;2) = -7$. À l'aide de la différentielle, on estime $f(1{,}02\,;1{,}98) - f(1\,;2)$ à :`,
      choix: [r`$0{,}10$`, r`$-0{,}18$`, r`$-0{,}10$`], bonne: 0,
      pourquoi: [r`$dx = 0{,}02$ et $dy = -0{,}02$, donc $df = (-2)(0{,}02) + (-7)(-0{,}02) = -0{,}04 + 0{,}14 = 0{,}10$.`,
        r`Tu as pris $dy = +0{,}02$. Or $y$ passe de 2 à 1,98 : $dy = -0{,}02$.`,
        r`Tu as croisé les termes : $-2$ va avec $dx = 0{,}02$, et $-7$ avec $dy = -0{,}02$.`],
      correction: [[r`Variations : arrivée moins départ.`, r`dx = 0{,}02 \qquad dy = -0{,}02`], [r`Différentielle au point de départ $(1\,;2)$.`, r`df = (-2) \times 0{,}02 + (-7) \times (-0{,}02) = -0{,}04 + 0{,}14 = 0{,}10`]] },
    { id: 'df4', notion: 'differentielle', enonce: r`Pour $Q = 8K^{1/4}L^{3/4}$ en $(16\,;81)$, on a $\dfrac{\partial Q}{\partial K} = 6{,}75$ et $\dfrac{\partial Q}{\partial L} = 4$. La différentielle estime $Q(16{,}5\,;80{,}5) - Q(16\,;81)$ à :`,
      choix: [r`$1{,}375$`, r`$5{,}375$`, r`$-1{,}375$`], bonne: 0,
      pourquoi: [r`$dK = +0{,}5$ et $dL = -0{,}5$ : $dQ = 6{,}75 \times 0{,}5 + 4 \times (-0{,}5) = 3{,}375 - 2 = 1{,}375$.`,
        r`Tu as pris $dL = +0{,}5$. Or $L$ passe de 81 à 80,5 : $dL = -0{,}5$.`,
        r`Tu as croisé les termes : $6{,}75$ va avec $dK = +0{,}5$, et $4$ avec $dL = -0{,}5$.`],
      correction: [[r`Variations.`, r`dK = 16{,}5 - 16 = 0{,}5 \qquad dL = 80{,}5 - 81 = -0{,}5`], [r`Différentielle.`, r`dQ = 6{,}75 \times 0{,}5 + 4 \times (-0{,}5) = 3{,}375 - 2 = 1{,}375`]] },
    { id: 'df5', notion: 'differentielle', enonce: r`Soit $f(x,y) = x^2y$ et $M_0 = (2\,;1)$. À l'aide de la différentielle en $M_0$, on estime $f(2{,}1\,;1{,}05) - f(2\,;1)$ à :`,
      choix: [r`$0{,}6$`, r`$0{,}15$`, r`$4{,}6$`], bonne: 0,
      pourquoi: [r`$\nabla f(2\,;1) = (4\,;4)$, $dx = 0{,}1$, $dy = 0{,}05$ : $df = 4 \times 0{,}1 + 4 \times 0{,}05 = 0{,}6$.`,
        r`Tu as seulement additionné $dx + dy$. Chaque variation se multiplie par sa dérivée partielle : $f'_x = 2xy = 4$ et $f'_y = x^2 = 4$.`,
        r`$4{,}6$ est la nouvelle valeur estimée de $f$. On demande la <b>variation</b> : il ne faut pas ajouter $f(2\,;1) = 4$.`],
      correction: [[r`Dérivées partielles en $(2\,;1)$.`, r`f'_x = 2xy = 4 \qquad f'_y = x^2 = 4`], [r`Variations.`, r`dx = 0{,}1 \qquad dy = 0{,}05`], [r`Différentielle. (Valeur exacte : $2{,}1^2 \times 1{,}05 - 4 = 0{,}6305$.)`, r`df = 4 \times 0{,}1 + 4 \times 0{,}05 = 0{,}6`]] },
    { id: 'df6', notion: 'differentielle', enonce: r`Un coût $C(x,y)$, en milliers d'euros, vérifie $C'_x(10\,;20) = 10$ et $C'_y(10\,;20) = 7$. On passe du plan de production $(10\,;20)$ au plan $(12\,;19)$. La différentielle estime la variation du coût à :`,
      choix: [`13 milliers d'euros`, `27 milliers d'euros`, `4 milliers d'euros`], bonne: 0,
      pourquoi: [r`$dx = +2$ et $dy = -1$ : $dC = 10 \times 2 + 7 \times (-1) = 13$.`,
        r`Tu as oublié que $y$ <b>diminue</b> : $dy = 19 - 20 = -1$.`,
        r`Tu as croisé les termes ($10 \times (-1) + 7 \times 2$). $C'_x$ va avec $dx$, et $C'_y$ avec $dy$.`],
      correction: [[r`Variations.`, r`dx = 12 - 10 = 2 \qquad dy = 19 - 20 = -1`], [r`Différentielle.`, r`dC = 10 \times 2 + 7 \times (-1) = 13`]] },
    { id: 'df7', notion: 'differentielle', enonce: r`Si $f$ admet des dérivées partielles continues au voisinage de $M_0$ (classe $C^1$), alors :`,
      choix: [r`$f$ est différentiable en $M_0$`, r`$f$ est constante au voisinage de $M_0$`, r`$\nabla f(M_0) = (0\,;0)$`], bonne: 0,
      pourquoi: [r`C'est la Proposition 6.2.`,
        r`Avoir des dérivées continues ne veut pas dire avoir des dérivées nulles : $f$ peut très bien varier.`,
        r`La continuité des dérivées partielles ne dit rien sur leur valeur.`] },
    { id: 'df8', notion: 'differentielle', enonce: r`L'approximation $f(x_0 + dx,\, y_0 + dy) - f(x_0,y_0) \approx df$ est bonne :`,
      choix: [r`pour de petites variations $dx$ et $dy$`, r`quelles que soient les variations $dx$ et $dy$`, r`seulement si $dx = dy$`], bonne: 0,
      pourquoi: [r`C'est une approximation au premier ordre : elle vaut près du point de départ.`,
        r`Plus on s'éloigne de $M_0$, plus l'écart avec la variation exacte grandit.`,
        r`$dx$ et $dy$ n'ont pas besoin d'être égaux, seulement petits.`] },
    { id: 'dfg1', notion: 'differentielle', gen: () => {
      const L = [-5, -4, -3, -2, 2, 3, 4, 5, 6];
      let a, b, dx, dy, v; do { a = tirer(L); b = tirer(L); dx = tirer([.1, .2, -.1, .05]); dy = tirer([.1, -.2, -.1, .05]); v = [a * dx + b * dy, a * dy + b * dx, a * dx - b * dy]; } while (!tous(...v));
      return { enonce: r`En un point $M_0$, on a $f'_x(M_0) = ${a}$ et $f'_y(M_0) = ${b}$. Pour $dx = ${fr(dx)}$ et $dy = ${fr(dy)}$, la différentielle $df$ vaut :`,
        choix: v.map(n => `$${fr(n, 3)}$`), bonne: 0,
        pourquoi: [r`$df = ${par(a)} \times ${par(dx)} + ${par(b)} \times ${par(dy)} = ${fr(v[0], 3)}$.`,
          r`Tu as croisé les termes. $f'_x$ se multiplie par $dx$, et $f'_y$ par $dy$.`,
          r`Erreur de signe sur le second terme : c'est une <b>somme</b>, et $${par(b)} \times ${par(dy)} = ${fr(b * dy, 3)}$.`],
        correction: [[r`Formule de la différentielle.`, r`df = f'_x\,dx + f'_y\,dy`], [r`On remplace, en gardant chaque signe.`, r`df = ${par(a)} \times ${par(dx)} + ${par(b)} \times ${par(dy)} = ${fr(a * dx, 3)} + ${par(b * dy, 3)} = ${fr(v[0], 3)}`]] };
    } },
    { id: 'dfg2', notion: 'differentielle', gen: () => {
      let p, q, dx, dy, v; do { p = entier(2, 4); q = entier(1, 3); dx = tirer([.1, .2]); dy = tirer([-.1, .05, .1]); v = [2 * p * q * dx + p * p * dy, p * p * dx + 2 * p * q * dy, p * p * q + 2 * p * q * dx + p * p * dy]; } while (!tous(...v));
      return { enonce: r`Soit $f(x,y) = x^2y$. À l'aide de la différentielle en $(${p}\,;${q})$, on estime $f(${fr(p + dx)}\,;${fr(q + dy)}) - f(${p}\,;${q})$ à :`,
        choix: v.map(n => `$${fr(n, 3)}$`), bonne: 0,
        pourquoi: [r`$f'_x = 2xy = ${2 * p * q}$, $f'_y = x^2 = ${p * p}$, $dx = ${fr(dx)}$, $dy = ${fr(dy)}$ : $df = ${fr(v[0], 3)}$.`,
          r`Tu as croisé les dérivées : $f'_x = 2xy = ${2 * p * q}$ va avec $dx$, et $f'_y = x^2 = ${p * p}$ avec $dy$.`,
          r`Tu as donné la nouvelle valeur estimée de $f$. On demande la <b>variation</b> : il ne faut pas ajouter $f(${p}\,;${q}) = ${p * p * q}$.`],
        correction: [[r`Dérivées partielles en $(${p}\,;${q})$.`, r`f'_x = 2xy = ${2 * p * q} \qquad f'_y = x^2 = ${p * p}`], [r`Variations : arrivée moins départ.`, r`dx = ${fr(dx)} \qquad dy = ${fr(dy)}`],
          [r`Différentielle.`, r`df = ${2 * p * q} \times ${par(dx)} + ${p * p} \times ${par(dy)} = ${fr(v[0], 3)}`]] };
    } },
    { id: 'dfg3', notion: 'differentielle', gen: () => {
      let a, b, m, n, v; do { a = tirer([4, 5, 6, 8]); b = tirer([10, 12, 15, 20]); m = entier(1, 3); n = entier(1, 2); v = [a * m - b * n, a * m + b * n, b * m - a * n]; } while (!tous(...v));
      const u = k => `${k} unité${k > 1 ? 's' : ''}`;
      return { enonce: r`Au point de production actuel, $\dfrac{\partial Q}{\partial K} = ${a}$ et $\dfrac{\partial Q}{\partial L} = ${b}$. Le capital augmente de ${u(m)} et le travail diminue de ${u(n)}. La production varie d'environ :`,
        choix: v.map(x => `$${signe(x)}$`), bonne: 0,
        pourquoi: [r`$dQ = ${a} \times ${m} + ${b} \times (-${n}) = ${fr(v[0])}$.`,
          r`Tu as oublié que le travail <b>diminue</b> : $dL = -${n}$, donc le second terme est négatif.`,
          r`Tu as croisé les termes : $\dfrac{\partial Q}{\partial K} = ${a}$ va avec $dK = ${m}$, et $\dfrac{\partial Q}{\partial L} = ${b}$ avec $dL = -${n}$.`],
        correction: [[r`On traduit l'énoncé en variations.`, r`dK = +${m} \qquad dL = -${n}`], [r`Différentielle.`, r`dQ = ${a} \times ${m} + ${b} \times (-${n}) = ${a * m} - ${b * n} = ${fr(v[0])}`]] };
    } },

    // Règle de la chaîne
    { id: 'c1', notion: 'chaine', source: 'prof', num: 607, enonce: r`Si $\varphi(t) = f\big(u(t),v(t)\big)$, avec $f$ de classe $C^1$, alors $\varphi'(t)$ vaut :`,
      choix: [r`$f'_x\,u' + f'_y\,v'$`, r`$f'_x\,v' + f'_y\,u'$`, r`$f'_x + f'_y$`], bonne: 0,
      pourquoi: [r`C'est la règle de la chaîne (Proposition 6.3).`,
        r`Les vitesses sont croisées : $u$ est ce qui remplace $x$, donc $u'$ va avec $f'_x$.`,
        r`Il manque les vitesses $u'$ et $v'$ : chaque effet se multiplie par la vitesse de sa variable.`] },
    { id: 'c2', notion: 'chaine', enonce: r`Soit $f(x,y) = x^2y$, $u(t) = t$, $v(t) = t^2$ et $\varphi(t) = f\big(u(t),v(t)\big)$. Alors $\varphi'(t)$ vaut :`,
      choix: [r`$4t^3$`, r`$2t^3 + t^2$`, r`$2t^3$`], bonne: 0,
      pourquoi: [r`$\varphi(t) = t^2 \times t^2 = t^4$, donc $\varphi'(t) = 4t^3$. Avec la règle : $2t^3 \times 1 + t^2 \times 2t$.`,
        r`Tu as additionné $f'_x + f'_y$ sans multiplier par les vitesses : il manque $v' = 2t$ devant $f'_y = t^2$.`,
        r`Tu as oublié le terme en $y$ : $f'_y\,v' = t^2 \times 2t = 2t^3$ s'ajoute à $2t^3$.`],
      correction: [[r`Dérivées.`, r`f'_x = 2xy \quad f'_y = x^2 \quad u' = 1 \quad v' = 2t`], [r`On remplace $x$ par $t$ et $y$ par $t^2$.`, r`f'_x = 2t^3 \qquad f'_y = t^2`], [r`On assemble.`, r`\varphi'(t) = 2t^3 \times 1 + t^2 \times 2t = 4t^3`]] },
    { id: 'c3', notion: 'chaine', enonce: r`Soit $f(x,y) = xy^2$, $u(t) = t + 1$, $v(t) = t^2$ et $\varphi(t) = f\big(u(t),v(t)\big)$. Alors $\varphi'(1)$ vaut :`,
      choix: [r`$9$`, r`$5$`, r`$6$`], bonne: 0,
      pourquoi: [r`En $t = 1$, on est au point $(2\,;1)$ : $f'_x = y^2 = 1$, $f'_y = 2xy = 4$, $u' = 1$, $v' = 2$. Donc $1 \times 1 + 4 \times 2 = 9$.`,
        r`Tu as additionné $f'_x + f'_y = 1 + 4$ en oubliant les vitesses $u' = 1$ et $v' = 2$.`,
        r`Tu as croisé les vitesses ($1 \times 2 + 4 \times 1$). $f'_x$ va avec $u'$, et $f'_y$ avec $v'$.`],
      correction: [[r`Point atteint en $t = 1$.`, r`\big(u(1)\,;v(1)\big) = (2\,;1)`], [r`Dérivées partielles en ce point.`, r`f'_x = y^2 = 1 \qquad f'_y = 2xy = 4`], [r`Vitesses en $t = 1$.`, r`u'(1) = 1 \qquad v'(1) = 2`], [r`On assemble. (Vérification directe : $\varphi(t) = t^5 + t^4$, $\varphi'(1) = 5 + 4$.)`, r`\varphi'(1) = 1 \times 1 + 4 \times 2 = 9`]] },
    { id: 'c4', notion: 'chaine', enonce: r`Un coût $C(x,y)$ vérifie $C'_x = 10$ et $C'_y = 7$ au point $(10\,;20)$. Le plan de production suit $x(t) = 10 + 2t$ et $y(t) = 20 - t$. En $t = 0$, $\dfrac{dC}{dt}$ vaut :`,
      choix: [r`$13$`, r`$27$`, r`$17$`], bonne: 0,
      pourquoi: [r`$x'(t) = 2$ et $y'(t) = -1$ : $\dfrac{dC}{dt} = 10 \times 2 + 7 \times (-1) = 13$.`,
        r`Tu as oublié le signe de $y'(t) = -1$ : $y$ diminue, donc le second terme est négatif.`,
        r`Tu as additionné $C'_x + C'_y$ en oubliant les vitesses $x' = 2$ et $y' = -1$.`],
      correction: [[r`Vitesses.`, r`x'(t) = 2 \qquad y'(t) = -1`], [r`Règle de la chaîne en $t = 0$, où l'on est au point $(10\,;20)$.`, r`\dfrac{dC}{dt} = 10 \times 2 + 7 \times (-1) = 13`]] },
    { id: 'c5', notion: 'chaine', enonce: r`Le coût total $C$ est en milliers d'euros et $t$ en mois. On trouve $\dfrac{dC}{dt} = 13$ en $t = 0$. Cela signifie que, à cet instant :`,
      choix: ["le coût total augmente d'environ 13 milliers d'euros par mois", "le coût total est de 13 milliers d'euros", "produire une unité de plus coûte 13 milliers d'euros"], bonne: 0,
      pourquoi: [r`$\dfrac{dC}{dt}$ est la vitesse de variation du coût dans le temps.`,
        r`C'est une vitesse, pas un niveau : le coût lui-même est $C$ (220 en $t = 0$ dans le Lab 6).`,
        r`Ça, ce serait un coût marginal ($C'_x$ ou $C'_y$). Ici on dérive par rapport au <b>temps</b>.`] },
    { id: 'c6', notion: 'chaine', enonce: r`Le capital $K$ et le travail $L$ évoluent dans le temps. La vitesse de variation de la production $Q(K,L)$ est :`,
      choix: [r`$\dfrac{dQ}{dt} = \dfrac{\partial Q}{\partial K}\,\dfrac{dK}{dt} + \dfrac{\partial Q}{\partial L}\,\dfrac{dL}{dt}$`, r`$\dfrac{dQ}{dt} = \dfrac{\partial Q}{\partial K} + \dfrac{\partial Q}{\partial L}$`, r`$\dfrac{dQ}{dt} = \dfrac{\partial Q}{\partial K}\,\dfrac{dL}{dt} + \dfrac{\partial Q}{\partial L}\,\dfrac{dK}{dt}$`], bonne: 0,
      pourquoi: [r`Chaque productivité marginale est multipliée par la vitesse de son propre facteur.`,
        r`Il manque les vitesses $\dfrac{dK}{dt}$ et $\dfrac{dL}{dt}$.`,
        r`Les vitesses sont croisées : $\dfrac{\partial Q}{\partial K}$ va avec $\dfrac{dK}{dt}$.`] },
    { id: 'c7', notion: 'chaine', enonce: r`Dans la formule $\varphi'(t_0) = f'_x\,u'(t_0) + f'_y\,v'(t_0)$, les dérivées partielles $f'_x$ et $f'_y$ sont calculées au point :`,
      choix: [r`$\big(u(t_0)\,,\,v(t_0)\big)$`, r`$(t_0\,,\,t_0)$`, r`$\big(u'(t_0)\,,\,v'(t_0)\big)$`], bonne: 0,
      pourquoi: [r`C'est le point où l'on se trouve à l'instant $t_0$.`,
        r`$x$ et $y$ ne valent pas $t_0$ : ils valent $u(t_0)$ et $v(t_0)$.`,
        r`$u'$ et $v'$ sont des vitesses, pas des positions. Le point atteint est $\big(u(t_0),v(t_0)\big)$.`] },
    { id: 'cg1', notion: 'chaine', gen: () => {
      const V = [-3, -2, -1, 1, 2, 3];
      let a, b, c, d, v; do { a = entier(1, 6); b = entier(1, 6); c = tirer(V); d = tirer(V); v = [a * c + b * d, a * d + b * c, a + b]; } while (!tous(...v));
      return { enonce: r`Soit $\varphi(t) = f\big(u(t),v(t)\big)$. Au point atteint à l'instant $t_0$, $f'_x = ${a}$ et $f'_y = ${b}$. De plus $u'(t_0) = ${c}$ et $v'(t_0) = ${d}$. Alors $\varphi'(t_0)$ vaut :`,
        choix: v.map(n => `$${fr(n)}$`), bonne: 0,
        pourquoi: [r`$\varphi' = f'_x\,u' + f'_y\,v' = ${a} \times ${par(c)} + ${b} \times ${par(d)} = ${fr(v[0])}$.`,
          r`Tu as croisé : $f'_x$ se multiplie par $u'$, et $f'_y$ par $v'$.`,
          r`Tu as additionné $f'_x + f'_y$ en oubliant les vitesses $u'$ et $v'$.`],
        correction: [[r`Règle de la chaîne.`, r`\varphi'(t_0) = f'_x\,u'(t_0) + f'_y\,v'(t_0)`], [r`On remplace.`, r`${a} \times ${par(c)} + ${b} \times ${par(d)} = ${fr(a * c)} + ${par(b * d)} = ${fr(v[0])}`]] };
    } },
    { id: 'cg2', notion: 'chaine', gen: () => {
      let a, b, t, x0, y0, v; do { a = entier(2, 4); b = entier(1, 3); t = entier(1, 3); x0 = a * t + b; y0 = t * t; v = [y0 * a + x0 * 2 * t, y0 + x0, y0 * 2 * t + x0 * a]; } while (!tous(...v));
      return { enonce: r`Soit $f(x,y) = xy$, $u(t) = ${a}t + ${b}$, $v(t) = t^2$ et $\varphi(t) = f\big(u(t),v(t)\big)$. Alors $\varphi'(${t})$ vaut :`,
        choix: v.map(n => `$${n}$`), bonne: 0,
        pourquoi: [r`En $t = ${t}$, on est au point $(${x0}\,;${y0})$ : $f'_x = y = ${y0}$, $f'_y = x = ${x0}$, $u' = ${a}$, $v' = 2t = ${2 * t}$. Donc $${y0} \times ${a} + ${x0} \times ${2 * t} = ${v[0]}$.`,
          r`Tu as additionné $f'_x + f'_y = ${y0} + ${x0}$ en oubliant les vitesses $u' = ${a}$ et $v' = ${2 * t}$.`,
          r`Tu as croisé les vitesses. $f'_x = ${y0}$ se multiplie par $u' = ${a}$, et $f'_y = ${x0}$ par $v' = ${2 * t}$.`],
        correction: [[r`Point atteint en $t = ${t}$.`, r`\big(u(${t})\,;v(${t})\big) = (${x0}\,;${y0})`], [r`Dérivées partielles de $f = xy$ en ce point.`, r`f'_x = y = ${y0} \qquad f'_y = x = ${x0}`],
          [r`Vitesses.`, r`u'(t) = ${a} \qquad v'(t) = 2t = ${2 * t}`], [r`On assemble. (Vérification directe : $\varphi(t) = ${a}t^3 + ${un(b)}t^2$, donc $\varphi'(t) = ${3 * a}t^2 + ${2 * b}t$.)`, r`\varphi'(${t}) = ${y0} \times ${a} + ${x0} \times ${2 * t} = ${v[0]}`]] };
    } },
    { id: 'cg3', notion: 'chaine', gen: () => {
      let a, b, c, d, v; do { a = tirer([6, 8, 10, 12]); b = tirer([3, 4, 5, 7]); c = entier(1, 3); d = entier(1, 3); v = [a * c - b * d, a * c + b * d, a - b]; } while (!tous(...v));
      const ce = k => `${k} centaine${k > 1 ? 's' : ''}`;
      return { enonce: r`En ce moment, les coûts marginaux de deux produits A et B sont $C'_x = ${a}$ et $C'_y = ${b}$ (en milliers d'euros par centaine d'unités). La production de A augmente de ${ce(c)} par mois, celle de B diminue de ${ce(d)} par mois. Le coût total varie d'environ :`,
        choix: v.map(x => `$${signe(x)}$ milliers d'euros par mois`), bonne: 0,
        pourquoi: [r`$\dfrac{dC}{dt} = ${a} \times ${c} + ${b} \times (-${d}) = ${fr(v[0])}$.`,
          r`Tu as oublié que la production de B <b>diminue</b> : sa vitesse est $-${d}$, donc le second terme est négatif.`,
          r`Tu as calculé $${a} - ${b}$ : le signe est bon, mais il manque les vitesses ($${c}$ et $-${d}$). Chaque coût marginal se multiplie par la vitesse de son produit.`],
        correction: [[r`Vitesses.`, r`x'(t) = +${c} \qquad y'(t) = -${d}`], [r`Règle de la chaîne.`, r`\dfrac{dC}{dt} = C'_x\,x' + C'_y\,y' = ${a} \times ${c} + ${b} \times (-${d}) = ${fr(v[0])}`]] };
    } },

    // Gradient
    { id: 'g1', notion: 'gradient', source: 'prof', num: 605, enonce: r`Si $\nabla f(M_0) \neq (0\,;0)$, le gradient en $M_0$ est :`,
      choix: ['tangent à la courbe de niveau', 'orthogonal à la courbe de niveau', 'nul'], bonne: 1,
      pourquoi: [r`Le long de la courbe de niveau, $f$ ne change pas. Le gradient indique au contraire la direction où $f$ change le plus : il lui est perpendiculaire.`,
        r`C'est la Proposition 6.4.`,
        r`L'énoncé dit justement que le gradient n'est pas nul.`] },
    { id: 'g2', notion: 'gradient', enonce: r`Pour $f(x,y) = x^2 + y^2$ et $M_0 = (1\,;2)$, le gradient $\nabla f(M_0)$ vaut :`,
      choix: [r`$(2\,;4)$`, r`$(1\,;2)$`, r`$(4\,;2)$`], bonne: 0,
      pourquoi: [r`$f'_x = 2x = 2$ et $f'_y = 2y = 4$.`,
        r`Tu as recopié le point. Le gradient contient les dérivées partielles : $(2x\,;2y)$.`,
        r`Les coordonnées sont inversées : d'abord $f'_x$, ensuite $f'_y$.`] },
    { id: 'g3', notion: 'gradient', enonce: r`Pour $f(x,y) = x^3y - 2xy^2 + 5$, le gradient $\nabla f(1\,;2)$ vaut :`,
      choix: [r`$(-2\,;-7)$`, r`$(-7\,;-2)$`, r`$(6\,;-7)$`], bonne: 0,
      pourquoi: [r`$f'_x = 3x^2y - 2y^2 = 6 - 8 = -2$ et $f'_y = x^3 - 4xy = 1 - 8 = -7$.`,
        r`Les coordonnées sont inversées : d'abord $f'_x = -2$, ensuite $f'_y = -7$.`,
        r`Dans $f'_x$, tu as oublié le terme $-2y^2 = -8$ : $6 - 8 = -2$.`],
      correction: [[r`Dérivées partielles.`, r`f'_x = 3x^2y - 2y^2 \qquad f'_y = x^3 - 4xy`], [r`En $(1\,;2)$.`, r`f'_x = 6 - 8 = -2 \qquad f'_y = 1 - 8 = -7`], [r`Gradient.`, r`\nabla f(1\,;2) = (-2\,;-7)`]] },
    { id: 'g4', notion: 'gradient', enonce: r`Depuis un point $M_0$ où $\nabla f(M_0) \neq (0\,;0)$, se déplacer un peu dans le sens du gradient :`,
      choix: [r`fait croître $f$ le plus vite possible`, r`laisse $f$ constante`, r`fait décroître $f$ le plus vite possible`], bonne: 0,
      pourquoi: [r`C'est la Proposition 6.5 : le gradient est dirigé vers les valeurs croissantes.`,
        r`$f$ reste constante le long de la <b>courbe de niveau</b>, qui est perpendiculaire au gradient.`,
        r`La plus forte baisse s'obtient dans le sens <b>opposé</b>, $-\nabla f$.`] },
    { id: 'g5', notion: 'gradient', enonce: r`Pour $f(x,y) = x^2 + 2y^2$, le gradient au point $A = (2\,;0)$ vaut :`,
      choix: [r`$(4\,;0)$`, r`$(0\,;4)$`, r`$(2\,;0)$`], bonne: 0,
      pourquoi: [r`$f'_x = 2x = 4$ et $f'_y = 4y = 0$ : un gradient horizontal, dirigé vers la droite.`,
        r`Les coordonnées sont inversées : $f'_x = 4$ vient en premier.`,
        r`Tu as recopié le point. Il faut calculer $(2x\,;4y)$ en $A$.`] },
    { id: 'g6', notion: 'gradient', enonce: r`Pour $f(x,y) = x^2y$ (avec $x, y > 0$), la courbe de niveau passant par $(2\,;1)$ est $y = \dfrac{4}{x^2}$. La pente de sa tangente en $x = 2$ est :`,
      choix: [r`$-1$`, r`$1$`, r`$-2$`], bonne: 0,
      pourquoi: [r`$\varphi(x) = 4x^{-2}$, donc $\varphi'(x) = -\dfrac{8}{x^3}$ et $\varphi'(2) = -1$.`,
        r`Il manque le signe : l'exposant $-2$ descend devant, donc $\varphi'(x) = -\dfrac{8}{x^3}$.`,
        r`L'exposant doit diminuer de 1 : $(x^{-2})' = -2x^{-3}$, pas $-2x^{-2}$. On obtient $-\dfrac{8}{8} = -1$.`],
      correction: [[r`On écrit la courbe avec une puissance.`, r`\varphi(x) = 4x^{-2}`], [r`On dérive.`, r`\varphi'(x) = -8x^{-3} = -\dfrac{8}{x^3}`], [r`En $x = 2$.`, r`\varphi'(2) = -\dfrac{8}{8} = -1`]] },
    { id: 'g7', notion: 'gradient', enonce: r`Deux vecteurs $(a\,;b)$ et $(c\,;d)$ sont orthogonaux lorsque :`,
      choix: [r`$ac + bd = 0$`, r`$ac + bd = 1$`, r`$\dfrac{a}{c} = \dfrac{b}{d}$`], bonne: 0,
      pourquoi: [r`Leur produit scalaire est nul.`,
        r`Le produit scalaire doit valoir 0, pas 1.`,
        r`Cette égalité dit que les vecteurs ont la <b>même direction</b> (colinéaires), le contraire d'orthogonaux.`] },
    { id: 'g8', notion: 'gradient', enonce: r`Pour $f(x,y) = \ln(4 - x^2 - y^2)$, le gradient $\nabla f(1\,;1)$ vaut :`,
      choix: [r`$(-1\,;-1)$`, r`$(-2\,;-2)$`, r`$(1\,;1)$`], bonne: 0,
      pourquoi: [r`$f'_x = \dfrac{-2x}{4-x^2-y^2}$ et $f'_y = \dfrac{-2y}{4-x^2-y^2}$. En $(1\,;1)$ le dénominateur vaut 2 : $(-1\,;-1)$.`,
        r`Tu as oublié de diviser par $u = 4 - x^2 - y^2 = 2$ : $(\ln u)' = \dfrac{u'}{u}$.`,
        r`Erreur de signe : la dérivée de $4 - x^2 - y^2$ par rapport à $x$ est $-2x$, négative.`],
      correction: [[r`$(\ln u)' = \dfrac{u'}{u}$ avec $u = 4 - x^2 - y^2$.`, r`f'_x = \dfrac{-2x}{4-x^2-y^2} \qquad f'_y = \dfrac{-2y}{4-x^2-y^2}`], [r`En $(1\,;1)$ : $u = 4 - 1 - 1 = 2$.`, r`\nabla f(1\,;1) = \left(\dfrac{-2}{2}\,;\dfrac{-2}{2}\right) = (-1\,;-1)`]] },
    { id: 'g9', notion: 'gradient', enonce: r`Pour $Q = 8K^{1/4}L^{3/4}$ en $(16\,;81)$, on a $\dfrac{\partial Q}{\partial K} = 6{,}75$ et $\dfrac{\partial Q}{\partial L} = 4$. La pente $\dfrac{dL}{dK}$ de l'isoquante en ce point vaut :`,
      choix: [r`$-1{,}6875$`, r`$1{,}6875$`, r`$-0{,}5926$`], bonne: 0,
      pourquoi: [r`$dQ = 0$ donne $6{,}75\,dK + 4\,dL = 0$, donc $\dfrac{dL}{dK} = -\dfrac{6{,}75}{4} = -1{,}6875$.`,
        r`Il manque le signe moins : pour garder la même production avec plus de capital, il faut <b>moins</b> de travail.`,
        r`La fraction est inversée : $\dfrac{dL}{dK} = -\dfrac{\partial Q/\partial K}{\partial Q/\partial L}$, soit $6{,}75$ divisé par $4$.`],
      correction: [[r`Sur l'isoquante, $dQ = 0$.`, r`6{,}75\,dK + 4\,dL = 0`], [r`On isole $\dfrac{dL}{dK}$.`, r`\dfrac{dL}{dK} = -\dfrac{6{,}75}{4} = -1{,}6875`]] },
    { id: 'g10', notion: 'gradient', enonce: r`Pour $f(x,y) = x^2 + 2y^2$, on a $\nabla f(1\,;1) = (2\,;4)$. Depuis le point $(1\,;1)$, ce gradient pointe :`,
      choix: ['vers le haut et vers la droite', 'vers le bas et vers la gauche', 'horizontalement vers la droite'], bonne: 0,
      pourquoi: [r`Les deux coordonnées sont positives : $+2$ vers la droite, $+4$ vers le haut.`,
        r`Ce serait le cas avec deux coordonnées négatives, comme $(-2\,;-4)$.`,
        r`Un gradient horizontal a une seconde coordonnée nulle, comme $(4\,;0)$ au point $A = (2\,;0)$.`] },
    { id: 'gg1', notion: 'gradient', gen: () => {
      let a, b, p, q, ch; do { a = entier(1, 4); b = entier(1, 4); p = entier(1, 4); q = entier(1, 4);
        ch = [r`$(${2 * a * p}\,;${2 * b * q})$`, r`$(${2 * b * q}\,;${2 * a * p})$`, r`$(${a * p * p}\,;${b * q * q})$`]; } while (new Set(ch).size < 3);
      return { enonce: r`Soit $f(x,y) = ${un(a)}x^2 + ${un(b)}y^2$. Le gradient $\nabla f(${p}\,;${q})$ vaut :`, choix: ch, bonne: 0,
        pourquoi: [r`$f'_x = ${2 * a}x = ${2 * a * p}$ et $f'_y = ${2 * b}y = ${2 * b * q}$.`,
          r`Les coordonnées sont dans le mauvais ordre : d'abord $f'_x$, ensuite $f'_y$.`,
          r`Tu as calculé les deux termes de $f$ sans dériver. Le gradient contient les <b>dérivées</b> : $(${2 * a}x\,;${2 * b}y)$.`],
        correction: [[r`Dérivées partielles.`, r`f'_x = ${2 * a}x \qquad f'_y = ${2 * b}y`], [r`En $(${p}\,;${q})$.`, r`\nabla f(${p}\,;${q}) = (${2 * a * p}\,;${2 * b * q})`]] };
    } },
    { id: 'gg2', notion: 'gradient', gen: () => {
      let a, b; do { a = entier(1, 6); b = entier(1, 6); } while (a === b);
      return { enonce: r`En un point $M_0$, $\nabla f(M_0) = (${a}\,;${b})$. Laquelle de ces directions est tangente à la courbe de niveau passant par $M_0$ ?`,
        choix: [r`$(${-b}\,;${a})$`, r`$(${a}\,;${b})$`, r`$(${b}\,;${a})$`], bonne: 0,
        pourquoi: [r`Produit scalaire avec le gradient : $${a} \times (${-b}) + ${b} \times ${a} = 0$. Orthogonale au gradient, donc tangente à la courbe de niveau.`,
          r`C'est le gradient lui-même : il est orthogonal à la courbe de niveau, pas tangent.`,
          r`Produit scalaire : $${a} \times ${b} + ${b} \times ${a} = ${2 * a * b} \neq 0$. Il faut échanger les coordonnées <b>et</b> changer un signe.`] };
    } },
    { id: 'gg3', notion: 'gradient', gen: () => {
      const [a, b] = tirer([[5, 4], [2, 5], [1, 4], [5, 2], [1, 2], [4, 5], [2, 8], [8, 5], [4, 1], [10, 4], [4, 10], [8, 2]]);
      return { enonce: r`En un point d'une courbe de niveau de $f$, on a $f'_x = ${a}$ et $f'_y = ${b}$. La pente $\dfrac{dy}{dx}$ de la tangente à cette courbe de niveau vaut :`,
        choix: [`$${fr(-a / b, 3)}$`, `$${fr(a / b, 3)}$`, `$${fr(-b / a, 3)}$`], bonne: 0,
        pourquoi: [r`Le long de la courbe, $df = 0$ : $${a}\,dx + ${b}\,dy = 0$, donc $\dfrac{dy}{dx} = -\dfrac{${a}}{${b}} = ${fr(-a / b, 3)}$.`,
          r`Il manque le signe moins : de $${a}\,dx + ${b}\,dy = 0$ on tire $${b}\,dy = -${a}\,dx$.`,
          r`La fraction est inversée : $\dfrac{dy}{dx} = -\dfrac{f'_x}{f'_y}$, avec $f'_x$ en haut.`],
        correction: [[r`Sur une courbe de niveau, $f$ ne varie pas.`, r`df = ${a}\,dx + ${b}\,dy = 0`], [r`On isole $\dfrac{dy}{dx}$.`, r`\dfrac{dy}{dx} = -\dfrac{${a}}{${b}} = ${fr(-a / b, 3)}`]] };
    } },

    // Questions de cours (ajout du 2 décembre)
    // Fonction et domaine
    { id: 'kf1', notion: 'fonction', enonce: r`Une fonction de deux variables est une fonction définie sur une partie $D$ de :`,
      choix: [r`$\mathbb{R}^2$, à valeurs dans $\mathbb{R}$`, r`$\mathbb{R}$, à valeurs dans $\mathbb{R}^2$`, r`$\mathbb{R}^2$, à valeurs dans $\mathbb{R}^2$`], bonne: 0,
      pourquoi: [r`Définition 6.1 : deux nombres en entrée, $(x,y)$, et un seul en sortie, $z = f(x,y)$.`,
        r`C'est inversé : il y aurait un seul nombre en entrée et deux en sortie.`,
        r`La sortie est un seul nombre réel $z = f(x,y)$, pas un couple.`] },
    { id: 'kf2', notion: 'fonction', enonce: r`Le domaine de définition $D_f$ d'une fonction de deux variables est l'ensemble :`,
      choix: [r`des points $(x,y)$ qui ont une image par $f$`, r`des valeurs $z$ prises par $f$`, r`des points $(x,y)$ où $f(x,y) = 0$`], bonne: 0,
      pourquoi: [r`Ce sont les couples pour lesquels le calcul de $f(x,y)$ est possible : c'est une région du plan.`,
        r`Les valeurs prises forment l'<b>image</b> de $f$, pas son domaine.`,
        r`Les points où $f$ vaut 0 forment la courbe de niveau 0. Le domaine contient tous les points où $f$ existe, quelle que soit sa valeur.`] },
    { id: 'kf3', notion: 'fonction', enonce: r`Le domaine de $f(x,y) = \sqrt{1 - x^2 - y^2}$ est le disque <b>fermé</b> de centre $(0\,;0)$ et de rayon 1. Le mot « fermé » signifie que :`,
      choix: ['le cercle du bord fait partie du domaine', 'le cercle du bord est exclu du domaine', 'le domaine se réduit au cercle du bord'], bonne: 0,
      pourquoi: [r`L'inégalité est large, $x^2 + y^2 \le 1$ : sur le bord, on calcule $\sqrt{0} = 0$, qui existe.`,
        r`Bord exclu, ce serait un disque <b>ouvert</b> (inégalité stricte), comme pour $\ln(4 - x^2 - y^2)$.`,
        r`Le disque contient aussi tout l'intérieur du cercle : $x^2 + y^2 \le 1$.`] },
    { id: 'kf4', notion: 'fonction', enonce: r`Le graphe de la fonction $z = \sqrt{1 - x^2 - y^2}$, étudié dans le cours, est :`,
      choix: ['la demi-sphère supérieure de rayon 1', 'la sphère entière de rayon 1', 'le disque de rayon 1'], bonne: 0,
      pourquoi: [r`$z \ge 0$ et $x^2 + y^2 + z^2 = 1$ : la moitié du haut de la sphère, posée sur le disque $D_f$.`,
        r`Une racine carrée n'est jamais négative : on n'obtient que la moitié où $z \ge 0$.`,
        r`Le disque est le <b>domaine</b>, dans le plan. Le graphe est une surface dans l'espace, au-dessus de ce disque.`] },

    // Courbes de niveau
    { id: 'kn1', notion: 'niveaux', enonce: r`Par définition, la courbe de niveau $k$ de $f$ est l'ensemble des points $(x,y)$ du domaine tels que :`,
      choix: [r`$f(x,y) = k$`, r`$f(x,y) \ge k$`, r`$x = k$`], bonne: 0,
      pourquoi: [r`Définition 6.3 : tous les points où $f$ prend exactement la valeur $k$.`,
        r`$f(x,y) \ge k$ décrit toute une région (les points « au moins aussi hauts »), pas une courbe de niveau.`,
        r`$x = k$ est une droite verticale, sans rapport avec les valeurs de $f$.`] },
    { id: 'kn2', notion: 'niveaux', enonce: r`Les courbes de niveau d'une fonction $f(x,y)$ se dessinent :`,
      choix: [r`dans le plan $(x,y)$, comme sur une carte`, r`dans l'espace, à la hauteur $z = k$`, r`sur l'axe des $z$`], bonne: 0,
      pourquoi: [r`$C_k$ est un ensemble de points $(x,y)$ du domaine : on la trace dans le plan.`,
        r`Dans l'espace, à la hauteur $k$, on trouve la « tranche » de la surface. La courbe de niveau, elle, est tracée à plat, dans le plan $(x,y)$.`,
        r`Sur l'axe des $z$, on ne lit que la valeur $k$. La courbe de niveau est faite de points $(x,y)$.`] },
    { id: 'kn3', notion: 'niveaux', enonce: r`D'après la définition du cours (Définition 6.3), pour un réel $k$ donné, l'ensemble $C_k$ des points du domaine où $f(x,y) = k$ est appelé courbe de niveau $k$ :`,
      choix: [r`seulement lorsqu'il n'est pas vide`, r`seulement lorsque $k > 0$`, r`pour tout réel $k$, sans exception`], bonne: 0,
      pourquoi: [r`Définition 6.3. Pour $f = x^2 + y^2$ et $k = -1$, aucun point ne convient : il n'y a pas de courbe de niveau $-1$.`,
        r`Le signe de $k$ ne compte pas en général : $\ln(4 - x^2 - y^2)$ a des courbes de niveau pour des $k$ négatifs.`,
        r`Certaines valeurs ne sont jamais prises par $f$ : l'ensemble est alors vide, et on ne parle pas de courbe de niveau.`] },

    // Dérivées partielles
    { id: 'kd1', notion: 'partielles', enonce: r`Les fonctions partielles de $f(x,y)$ s'obtiennent :`,
      choix: [r`en fixant l'une des deux variables : il reste une fonction d'une seule variable`, r`en dérivant $f$ par rapport à $x$ ou à $y$`, r`en posant $x = y$`], bonne: 0,
      pourquoi: [r`Définition 6.4 : $t \mapsto f(t,y)$ à $y$ fixé, et $t \mapsto f(x,t)$ à $x$ fixé.`,
        r`En dérivant, on obtient les <b>dérivées</b> partielles. Les fonctions partielles sont l'étape d'avant : ce sont elles qu'on dérive.`,
        r`On ne rend pas les variables égales : on en bloque une à une valeur fixe, et l'autre varie librement.`] },
    { id: 'kd2', notion: 'partielles', enonce: r`Par définition, $f'_x(x_0,y_0)$ est la limite, quand $h \to 0$, de :`,
      choix: [r`$\dfrac{f(x_0 + h,\,y_0) - f(x_0,y_0)}{h}$`, r`$\dfrac{f(x_0,\,y_0 + h) - f(x_0,y_0)}{h}$`, r`$\dfrac{f(x_0 + h,\,y_0 + h) - f(x_0,y_0)}{h}$`], bonne: 0,
      pourquoi: [r`Définition 6.5 : seul $x$ bouge (de $h$), $y$ reste égal à $y_0$.`,
        r`Ici c'est $y$ qui bouge : c'est la définition de $f'_y(x_0,y_0)$.`,
        r`Les deux variables bougent en même temps : ce n'est pas une dérivée partielle. Une dérivée partielle ne fait varier qu'une variable.`] },
    { id: 'kd3', notion: 'partielles', enonce: r`Les notations $\dfrac{\partial f}{\partial x}$ et $f'_x$ désignent :`,
      choix: [r`la même chose : la dérivée partielle de $f$ par rapport à $x$`, r`deux dérivées différentes : la première d'ordre 1, la seconde d'ordre 2`, r`la dérivée par rapport à $x$ pour la première, par rapport à $y$ pour la seconde`], bonne: 0,
      pourquoi: [r`Ce sont deux écritures de la même dérivée partielle (Définition 6.5).`,
        r`Les deux sont d'ordre 1. L'ordre 2 se note avec deux primes, $f''_{x^2}$, ou $\dfrac{\partial^2 f}{\partial x^2}$.`,
        r`L'indice $x$ de $f'_x$ indique la variable par rapport à laquelle on dérive : c'est bien $x$ dans les deux écritures.`] },
    { id: 'kd4', notion: 'partielles', enonce: r`$f'_y(x_0,y_0)$ est la dérivée, en $y_0$, de la fonction d'une seule variable :`,
      choix: [r`$y \mapsto f(x_0,y)$`, r`$x \mapsto f(x,y_0)$`, r`$t \mapsto f(t,t)$`], bonne: 0,
      pourquoi: [r`On bloque $x$ à la valeur $x_0$ et on dérive par rapport à $y$ avec les règles habituelles.`,
        r`Cette fonction partielle fait varier $x$ : sa dérivée en $x_0$ donne $f'_x(x_0,y_0)$.`,
        r`Ici les deux variables varient ensemble. Pour une dérivée partielle, une seule variable bouge.`] },

    // Productivités et coûts marginaux
    { id: 'km1', notion: 'marginales', enonce: r`Pour une fonction de production $Q(K,L)$, la productivité marginale du capital est :`,
      choix: [r`$\dfrac{\partial Q}{\partial K}$`, r`$\dfrac{Q}{K}$`, r`$\dfrac{\partial Q}{\partial L}$`], bonne: 0,
      pourquoi: [r`« Marginale » veut dire dérivée : ici, par rapport au capital $K$.`,
        r`$\dfrac{Q}{K}$ est la production <b>moyenne</b> par unité de capital, pas la productivité marginale.`,
        r`C'est la productivité marginale du <b>travail</b> $L$.`] },
    { id: 'km2', notion: 'marginales', enonce: r`« Une unité de capital supplémentaire augmente la production d'environ $\dfrac{\partial Q}{\partial K}$ unités. » Cette lecture suppose que :`,
      choix: [r`le travail $L$ reste fixé`, r`la production $Q$ reste fixée`, r`le travail augmente lui aussi d'une unité`], bonne: 0,
      pourquoi: [r`Dans une dérivée partielle, une seule variable bouge : ici $K$, à $L$ fixé.`,
        r`La production ne peut pas rester fixée : c'est justement sa variation qu'on mesure.`,
        r`Si les deux facteurs varient, il faut la différentielle : $dQ = \dfrac{\partial Q}{\partial K}\,dK + \dfrac{\partial Q}{\partial L}\,dL$.`] },
    { id: 'km3', notion: 'marginales', enonce: r`Pour un coût $C(x,y)$ de deux produits, la dérivée partielle $C'_x$ s'appelle :`,
      choix: ['le coût marginal du premier produit', 'le coût moyen du premier produit', 'le coût total du premier produit'], bonne: 0,
      pourquoi: [r`C'est à peu près ce que coûte une unité de plus du premier produit, la quantité du second étant fixée.`,
        r`Un coût moyen est un quotient (coût divisé par quantité), pas une dérivée.`,
        r`Le coût total est $C(x,y)$ lui-même. $C'_x$ mesure un coût <b>supplémentaire</b>.`] },
    { id: 'km4', notion: 'marginales', enonce: r`Dans le cours, $Q(K,L) = 20\sqrt{KL}$ est un exemple de fonction de production dite :`,
      choix: ['de Cobb-Douglas', 'de Lagrange', 'de Schwarz'], bonne: 0,
      pourquoi: [r`Une fonction de Cobb-Douglas est un produit de puissances des facteurs : ici $20\,K^{1/2}L^{1/2}$.`,
        r`Lagrange, ce sont les multiplicateurs de l'optimisation sous contrainte (Module 7).`,
        r`Schwarz, c'est le théorème sur les dérivées croisées : $f''_{xy} = f''_{yx}$.`] },

    // Dérivées d'ordre 2 et Schwarz
    { id: 'ks1', notion: 'ordre2', enonce: r`Combien de dérivées partielles d'ordre 2 la Définition 6.6 donne-t-elle pour une fonction de deux variables ?`,
      choix: [r`quatre : $f''_{x^2}$, $f''_{y^2}$, $f''_{xy}$ et $f''_{yx}$`, r`deux : $f''_{x^2}$ et $f''_{y^2}$`, r`une seule, notée $f''$`], bonne: 0,
      pourquoi: [r`Chacune des deux dérivées $f'_x$ et $f'_y$ peut être dérivée par rapport à $x$ ou à $y$ : $2 \times 2 = 4$. (Les deux croisées sont égales si $f$ est de classe $C^2$.)`,
        r`Tu as oublié les dérivées croisées $f''_{xy}$ et $f''_{yx}$.`,
        r`Une seule dérivée seconde $f''$, c'est pour une fonction d'<b>une</b> variable.`] },
    { id: 'ks2', notion: 'ordre2', enonce: r`Les dérivées $f''_{xy}$ et $f''_{yx}$ sont appelées :`,
      choix: ['dérivées croisées (ou mixtes)', "dérivées partielles d'ordre 1", 'dérivées totales'], bonne: 0,
      pourquoi: [r`On dérive une fois par rapport à chaque variable.`,
        r`Les dérivées d'ordre 1 sont $f'_x$ et $f'_y$. Avec deux primes, on a dérivé deux fois : ordre 2.`,
        r`Ce mot n'est pas celui du cours : $f''_{xy}$ et $f''_{yx}$ sont les dérivées d'ordre 2 <b>croisées</b>.`] },
    { id: 'ks3', notion: 'ordre2', enonce: r`Dire que $f$ est de classe $C^2$ sur un ouvert $D$, c'est dire que :`,
      choix: [r`toutes ses dérivées partielles jusqu'à l'ordre 2 existent et sont continues sur $D$`, r`$f$ est continue sur $D$, sans condition sur ses dérivées`, r`ses dérivées croisées sont nulles sur $D$`], bonne: 0,
      pourquoi: [r`C'est l'hypothèse du théorème de Schwarz (Proposition 6.1).`,
        r`La continuité de $f$ seule ne suffit pas : il faut que les dérivées partielles d'ordre 1 et 2 existent et soient continues.`,
        r`Les dérivées croisées sont alors <b>égales</b> entre elles, pas nulles.`] },
    { id: 'ks4', notion: 'ordre2', enonce: r`La dérivée seconde $f''_{x^2}$ s'obtient en :`,
      choix: [r`dérivant $f'_x$ par rapport à $x$`, r`élevant $f'_x$ au carré`, r`dérivant $f'_x$ par rapport à $y$`], bonne: 0,
      pourquoi: [r`$f''_{x^2} = \dfrac{\partial}{\partial x}\!\left[\dfrac{\partial f}{\partial x}\right]$ : on dérive deux fois par rapport à $x$.`,
        r`L'indice $x^2$ veut dire « deux fois par rapport à $x$ », pas « au carré ». Pour $f = x^2y$ : $f'_x = 2xy$ et $f''_{x^2} = 2y$, alors que $(f'_x)^2 = 4x^2y^2$.`,
        r`Dériver $f'_x$ par rapport à $y$ donne une dérivée <b>croisée</b>, $f''_{yx}$.`] },

    // Différentielle
    { id: 'kdf1', notion: 'differentielle', enonce: r`La différentielle de $f$ en $M_0$ sert à :`,
      choix: [r`estimer la variation de $f$ quand $x$ et $y$ varient un peu en même temps`, r`calculer la valeur exacte de $f$ en un point voisin de $M_0$`, r`déterminer le domaine de définition de $f$`], bonne: 0,
      pourquoi: [r`Chaque dérivée partielle ne fait bouger qu'une variable ; la différentielle additionne les deux effets.`,
        r`Elle donne une valeur <b>approchée</b> de la variation, pas une valeur exacte.`,
        r`Le domaine se trouve en regardant où le calcul de $f(x,y)$ est possible, sans aucune dérivée.`] },
    { id: 'kdf2', notion: 'differentielle', enonce: r`Dans $dQ = \dfrac{\partial Q}{\partial K}\,dK + \dfrac{\partial Q}{\partial L}\,dL$, le terme $\dfrac{\partial Q}{\partial K}\,dK$ représente :`,
      choix: ['l\'effet de la variation du capital sur la production', 'l\'effet de la variation du travail sur la production', 'la variation totale de la production'], bonne: 0,
      pourquoi: [r`La productivité marginale du capital multipliée par la variation du capital.`,
        r`L'effet du travail est l'autre terme, $\dfrac{\partial Q}{\partial L}\,dL$.`,
        r`La variation totale est la <b>somme</b> des deux termes : la différentielle additionne l'effet de chaque variable.`] },
    { id: 'kdf3', notion: 'differentielle', enonce: r`Dans l'approximation $f(x_0 + dx,\,y_0 + dy) - f(x_0,y_0) \approx df$, les symboles $dx$ et $dy$ désignent :`,
      choix: [r`les petites variations de $x$ et de $y$`, r`les dérivées partielles de $f$`, r`les coordonnées du point $M_0$`], bonne: 0,
      pourquoi: [r`Exemple : si le capital augmente de 2 et que le travail diminue de 1, on pose $dK = +2$ et $dL = -1$.`,
        r`Les dérivées partielles sont $f'_x$ et $f'_y$ : elles multiplient $dx$ et $dy$ dans $df = f'_x\,dx + f'_y\,dy$.`,
        r`Les coordonnées de $M_0$ sont $x_0$ et $y_0$. $dx$ et $dy$ sont les écarts par rapport à ce point.`] },
    { id: 'kdf4', notion: 'differentielle', enonce: r`Dans l'Exemple 6.5 du cours, la différentielle donne $dQ = -10$ alors que la variation exacte est d'environ $-10{,}5$. Cet écart vient de ce que :`,
      choix: ['la différentielle est une approximation au premier ordre, pas une valeur exacte', "une erreur de calcul s'est glissée dans l'exemple", 'la différentielle ne s\'applique pas à une fonction de production'], bonne: 0,
      pourquoi: [r`Elle est proche de la variation exacte tant que $dK$ et $dL$ sont petits, sans lui être égale.`,
        r`Aucune erreur : un petit écart est normal, la différentielle n'est qu'une estimation.`,
        r`Elle s'applique à toute fonction de classe $C^1$, donc aussi à $Q = 20\sqrt{KL}$.`] },

    // Règle de la chaîne
    { id: 'kc1', notion: 'chaine', enonce: r`La règle de la chaîne (Proposition 6.3) sert à dériver $f(x,y)$ lorsque :`,
      choix: [r`$x$ et $y$ dépendent eux-mêmes d'une variable $t$`, r`$y$ est traité comme une constante`, r`$x$ et $y$ varient de petites quantités $dx$ et $dy$ choisies librement`], bonne: 0,
      pourquoi: [r`On dérive alors $\varphi(t) = f\big(u(t),v(t)\big)$ par rapport à $t$.`,
        r`Traiter $y$ comme une constante, c'est calculer la dérivée partielle $f'_x$.`,
        r`Ça, c'est le cadre de la différentielle $df = f'_x\,dx + f'_y\,dy$. La règle de la chaîne intervient quand $x$ et $y$ suivent une trajectoire $u(t)$, $v(t)$.`] },
    { id: 'kc2', notion: 'chaine', enonce: r`La Proposition 6.3 suppose que $u$ et $v$ sont dérivables en $t_0$ et que $f$ est :`,
      choix: [r`de classe $C^1$ au voisinage du point $\big(u(t_0),v(t_0)\big)$`, r`de classe $C^2$ sur $\mathbb{R}^2$ tout entier`, r`simplement définie au point $\big(u(t_0),v(t_0)\big)$`], bonne: 0,
      pourquoi: [r`Classe $C^1$ : dérivées partielles continues, donc $f$ différentiable (Proposition 6.2).`,
        r`C'est trop demander : la règle n'utilise que les dérivées d'ordre 1, et seulement près du point atteint à l'instant $t_0$.`,
        r`Être définie ne suffit pas : la formule utilise $f'_x$ et $f'_y$, qui doivent exister et être continues près de ce point.`] },
    { id: 'kc3', notion: 'chaine', enonce: r`Dans $\dfrac{dQ}{dt} = \dfrac{\partial Q}{\partial K}\,\dfrac{dK}{dt} + \dfrac{\partial Q}{\partial L}\,\dfrac{dL}{dt}$, le facteur $\dfrac{dK}{dt}$ est :`,
      choix: ['la vitesse à laquelle le capital varie dans le temps', 'la productivité marginale du capital', r`la quantité de capital à l'instant $t$`], bonne: 0,
      pourquoi: [r`C'est la dérivée de $K(t)$ par rapport au temps.`,
        r`La productivité marginale du capital est l'autre facteur, $\dfrac{\partial Q}{\partial K}$.`,
        r`La quantité de capital est $K(t)$. $\dfrac{dK}{dt}$ mesure sa <b>variation</b> par unité de temps.`] },

    // Gradient
    { id: 'kg1', notion: 'gradient', enonce: r`Le gradient de $f$ en $M_0$ est :`,
      choix: [r`le vecteur $\big(f'_x(M_0)\,;f'_y(M_0)\big)$`, r`le nombre $f'_x(M_0) + f'_y(M_0)$`, r`le vecteur $\big(f'_y(M_0)\,;f'_x(M_0)\big)$`], bonne: 0,
      pourquoi: [r`Définition 6.8 : la dérivée partielle en $x$ d'abord, puis celle en $y$.`,
        r`Le gradient est un <b>vecteur</b> à deux coordonnées, pas un nombre : on n'additionne pas les deux dérivées.`,
        r`L'ordre est inversé : la première coordonnée est $f'_x$, la seconde $f'_y$.`] },
    { id: 'kg2', notion: 'gradient', enonce: r`En un point $M_0$ où $\nabla f(M_0) \neq (0\,;0)$, la direction de plus forte <b>décroissance</b> de $f$ est celle de :`,
      choix: [r`$-\nabla f(M_0)$`, r`$\nabla f(M_0)$`, r`la tangente à la courbe de niveau passant par $M_0$`], bonne: 0,
      pourquoi: [r`Proposition 6.5 : le sens opposé au gradient donne la plus forte baisse.`,
        r`$\nabla f$ donne la plus forte <b>croissance</b>. Pour descendre le plus vite, on prend le sens opposé.`,
        r`Le long de la courbe de niveau, $f$ ne varie pas (au premier ordre) : ni hausse, ni baisse.`] },
    { id: 'kg3', notion: 'gradient', enonce: r`La Proposition 6.4 (le gradient en $M_0$ est orthogonal à la courbe de niveau passant par $M_0$) suppose $f$ de classe $C^1$ et :`,
      choix: [r`$\nabla f(M_0) \neq (0\,;0)$`, r`$\nabla f(M_0) = (0\,;0)$`, r`$f(M_0) \neq 0$`], bonne: 0,
      pourquoi: [r`Un vecteur nul n'a pas de direction : on ne peut parler d'orthogonalité que si le gradient n'est pas nul.`,
        r`Si le gradient est nul, il n'indique aucune direction. La proposition demande au contraire qu'il soit non nul.`,
        r`La valeur de $f$ en $M_0$ n'intervient pas : c'est le gradient qui doit être non nul.`] },
    { id: 'kg4', notion: 'gradient', enonce: r`Pour une fonction d'utilité $U(x,y)$, le gradient $\nabla U$ pointe vers :`,
      choix: ['les paniers de consommation qui augmentent le plus vite la satisfaction', 'les paniers de consommation qui procurent la même satisfaction', 'les paniers de consommation les moins chers'], bonne: 0,
      pourquoi: [r`Le gradient est dirigé vers les valeurs croissantes de la fonction, et dans la direction de plus forte hausse.`,
        r`Les paniers de même satisfaction sont sur la courbe d'indifférence, qui est <b>perpendiculaire</b> au gradient.`,
        r`Les prix n'apparaissent pas dans $U$ : le gradient ne parle que de satisfaction.`] },
  ],
};
