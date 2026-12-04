// Chapitre 7 : optimisation des fonctions à deux variables (extrema libres, puis sous contrainte).
// Source : Cours 7_Optimisation_deux_variables, Lab 7 (notations du cours conservées : H, F = f + λg, (S), Δ).
import { fr, nb, tirer, entier } from '../../outils.js';
const r = String.raw;

/* ---------- Petites aides d'écriture ---------- */
const d1 = v => fr(v, 1, true), d2 = v => fr(v, 2, true);
const par = n => (n < 0 ? `(${fr(n)})` : fr(n));                 // -3 -> (-3) dans un produit
const pt = (x, y) => r`(${fr(x)}\,;${fr(y)})`;                   // point à la française : (2,5 ; 4)
// poly([[2,'x^{2}'],[-1,'xy'],[5,'']]) -> "2x^{2} - xy + 5"
const poly = termes => termes.filter(([k]) => k).map(([k, v], i) => (k < 0 ? (i ? '- ' : '-') : (i ? '+ ' : '')) + (Math.abs(k) === 1 && v ? '' : fr(Math.abs(k))) + v).join(' ');
const NATURES = ['un minimum local', 'un maximum local', "un point-selle (pas d'extremum)"];
// Test du second ordre à partir de f''x² = A, f''y² = B, f''xy = C : bonne réponse parmi NATURES et explications.
const verdictH = (A, B, C) => {
  const H = A * B - C * C, calc = r`H = ${par(A)} \times ${par(B)} - ${par(C)}^{2} = ${fr(H)}`;
  if (H < 0) return { H, bonne: 2, pourquoi: [
    r`Un minimum demande $H > 0$. Ici $${calc} < 0$ : c'est un point-selle.`,
    r`Un maximum demande $H > 0$. Ici $${calc} < 0$ : c'est un point-selle.`,
    r`$${calc} < 0$ : point-selle, quel que soit le signe de $f''_{x^2}$.`] };
  if (A > 0) return { H, bonne: 0, pourquoi: [
    r`$${calc} > 0$ et $f''_{x^2} = ${fr(A)} > 0$ : minimum local.`,
    r`$H > 0$, c'est bien un extremum. Mais $f''_{x^2} = ${fr(A)}$ est positif : la surface est creuse, c'est un minimum.`,
    r`Un point-selle demande $H < 0$. Ici $${calc} > 0$.`] };
  return { H, bonne: 1, pourquoi: [
    r`$H > 0$, c'est bien un extremum. Mais $f''_{x^2} = ${fr(A)}$ est négatif : la surface est bombée, c'est un maximum.`,
    r`$${calc} > 0$ et $f''_{x^2} = ${fr(A)} < 0$ : maximum local.`,
    r`Un point-selle demande $H < 0$. Ici $${calc} > 0$.`] };
};
// Couples de prix (capital, travail) pour les exercices de coût sous KL = Q.
const PRIX = [[3, 12], [12, 3], [2, 8], [8, 2], [6, 4], [4, 6], [4, 9], [9, 4], [5, 20], [2, 18], [3, 6], [10, 5], [2, 6], [5, 2]];

/* ---------- Fonctions du cours et du lab ---------- */
const f71 = (x, y) => x * x + y * y - 2 * x - 4 * y + 5;          // Exemple 7.1
const f73 = (x, y) => x ** 3 - 3 * x + y * y - 2 * y;             // Exemple 7.3
const fLab11 = (x, y) => x * x + x * y + y * y - 3 * x - 6 * y;   // Lab, exercice 1.1
const gLab12 = (x, y) => 2 * x ** 3 - 6 * x * y + 3 * y * y;      // Lab, exercice 1.2
const profitCours = (x, y) => -x * x - y * y + x * y + 10 * x + 4 * y;
const profitLab = (x, y) => -x * x - 2 * y * y + 2 * x * y + 6 * x + 8 * y;
const produit = (x, y) => x * y;

/* ---------- Graphiques réutilisés ---------- */
const carte = (f, x, y, point, plus = {}) => ({ type: 'niveaux', x, y, axes: ['x', 'y'], f, point, ...plus });
const vueCuvette = (plus = {}) => carte(f71, [-2, 4], [-1, 5], { x: 3, y: 4 }, {
  reperes: [{ x: 1, y: 2, nom: '(1 ; 2)' }],
  lecture: ({ x, y, z }) => r`$f(${d1(x)}\,;${d1(y)}) \approx ${d2(z)}$<small>Bande sombre : valeur basse. Bande claire : valeur haute.</small>`, ...plus });
const vueProfitCours = (plus = {}) => carte(profitCours, [0, 16], [0, 12], { x: 3, y: 3 }, {
  z: [-10, 52], bandes: 16, reperes: [{ x: 8, y: 6, nom: '(8 ; 6)' }],
  lecture: ({ x, y, z }) => r`$\pi(${d1(x)}\,;${d1(y)}) \approx ${d1(z)}$ milliers d'euros<small>Le sommet de la colline est en $(8\,;6)$, où $\pi = 52$.</small>`, ...plus });
const vueProfitLab = (plus = {}) => carte(profitLab, [0, 20], [-1, 14], { x: 4, y: 3 }, {
  z: [-20, 58], bandes: 16, reperes: [{ x: 10, y: 7, nom: '(10 ; 7)' }],
  lecture: ({ x, y, z }) => r`$\pi(${d1(x)}\,;${d1(y)}) \approx ${d1(z)}$ milliers d'euros<small>Le sommet est en $(10\,;7)$, où $\pi = 58$.</small>`, ...plus });
// f = xy le long de x + y = 10 (Exemple 7.5)
const vueSomme10 = (plus = {}) => carte(produit, [0, 10], [0, 10], { x: 2 }, {
  contrainte: x => 10 - x, reperes: [{ x: 5, y: 5, nom: '(5 ; 5)' }],
  lecture: ({ x, y, z }) => r`$x = ${d1(x)}$, $y = 10 - x = ${d1(y)}$ : $xy \approx ${d2(z)}$<small>${Math.abs(x - 5) < .12 ? r`C'est le maximum : $5 \times 5 = 25$.` : r`Fais glisser le point sur la droite : $xy$ monte jusqu'à 25, puis redescend.`}</small>`, ...plus });
// U = xy le long de 2x + 4y = 80 (Exemple 7.6)
const vueUtilite = (plus = {}) => carte(produit, [0, 40], [0, 20], { x: 6 }, {
  contrainte: x => 20 - x / 2, reperes: [{ x: 20, y: 10, nom: '(20 ; 10)' }],
  lecture: ({ x, y, z }) => r`$x = ${d1(x)}$, $y = ${d1(y)}$ : $U = xy \approx ${d1(z)}$<small>${Math.abs(x - 20) < .5 ? r`Maximum : $U(20\,;10) = 200$. La droite de budget frôle la bande la plus haute qu'elle peut atteindre.` : r`Dépense : $2x + 4y = 80$ €, toujours. Cherche le point de la droite où $U$ est le plus grand.`}</small>`, ...plus });
// C = 3K + 12L le long de KL = 36 (Exemple 7.7)
const vueCout = (plus = {}) => carte((K, L) => 3 * K + 12 * L, [2, 30], [0, 18], { x: 4 }, {
  axes: ['K', 'L'], contrainte: K => 36 / K, reperes: [{ x: 12, y: 3, nom: '(12 ; 3)' }],
  lecture: ({ x, y, z }) => r`$K = ${d1(x)}$, $L = \dfrac{36}{K} \approx ${d1(y)}$ : coût $\approx ${d1(z)}$ €<small>${Math.abs(x - 12) < .4 ? r`Minimum : $C(12\,;3) = 72$ €.` : r`Sur la courbe $KL = 36$, le coût descend jusqu'à 72 €, puis remonte.`}</small>`, ...plus });
// Figure de l'exercice 4 du lab : courbes xy = k et droite x + 2y = 8
const figLab4 = {
  type: 'courbe', x: [0, 9], y: [0, 5], axes: ['x', 'y'],
  courbes: [{ f: x => (x <= 8 ? (8 - x) / 2 : NaN) },
    ...[2, 4, 6, 8, 10].map(k => ({ f: x => (x > 0 ? k / x : NaN), ...(k === 2 ? { nom: 'k = 2', nomEn: .99, nomDessous: true } : k === 10 ? { nom: 'k = 10', nomEn: .99 } : {}) }))],
  point: { x: 1, max: 8 },
  reperes: [{ x: 4, y: 2, nom: '(4 ; 2)', dessus: true }],
  lecture: ({ x, y }) => r`$x = ${d1(x)}$, $y = ${d1(y)}$ : $xy \approx ${d2(x * y)}$<small>${Math.abs(x - 4) < .1 ? r`Tu es sur la courbe $k = 8$, celle qui touche la droite sans la traverser.` : r`Droite bleue : la contrainte $x + 2y = 8$. Courbes grises : $xy = k$.`}</small>`,
};

/* ---------- Graphiques des questions d'interprétation (ajout du 4 décembre) ---------- */
// À lire comme sur papier : ni lecture chiffrée, ni repère qui donnerait la réponse.
const LEGENDE = 'Sur la carte, les bandes claires correspondent aux grandes valeurs et les bandes sombres aux petites ; chaque liseré est une courbe de niveau.';
const courbeSeule = (courbes, x, y, reperes = [], plus = {}) => ({ type: 'courbe', x, y, courbes, reperes, ...plus });
const deuxBosses = (x, y) => Math.exp(-((x - 1) ** 2 + y * y)) + .6 * Math.exp(-((x + 1.5) ** 2 + (y - 1) ** 2));
const coutKL36 = K => (K > 0 ? 3 * K + 432 / K : NaN);          // Exemple 7.7 : coût le long de KL = 36

export default {
  id: 'lagrange',
  nom: 'Lagrange',
  quoi: "Optimiser quand un budget ou une contrainte limite les choix.",
  notions: [
    /* ------------------------------------------------------------------ */
    {
      id: 'critique', nom: 'Points critiques',
      etapes: [
        { titre: 'Chercher le sommet ou le creux',
          texte: r`<p class="idee">$f(x,y)$ donne une altitude au-dessus de chaque point $(x\,;y)$. Optimiser, c'est chercher le sommet d'une colline (maximum) ou le fond d'une cuvette (minimum).</p>
            <ul><li><b>Maximum local</b> en $M_0$ : tout près de $M_0$, aucune valeur ne dépasse $f(M_0)$.</li>
            <li><b>Minimum local</b> en $M_0$ : tout près de $M_0$, aucune valeur ne descend sous $f(M_0)$.</li>
            <li><b>Extremum local</b> : l'un ou l'autre.</li></ul>
            <p class="note">Le graphique montre $f$ vue de dessus, comme une carte de randonnée. Chaque bande de couleur est une tranche d'altitude. Déplace le point et cherche le fond de la cuvette.</p>`,
          visuel: vueCuvette() },
        { titre: 'Rappel : les dérivées partielles',
          texte: r`<p class="idee">$f'_x$ : on dérive par rapport à $x$ en traitant $y$ comme un nombre fixe. $f'_y$ : on fait l'inverse.</p>
            <p>Avec $f(x,y) = x^2 + y^2 - 2x - 4y + 5$ :</p>`,
          lignes: [
            [r`Par rapport à $x$ : $y^2$, $-4y$ et $5$ sont des constantes, leur dérivée vaut 0.`, r`f'_x = 2x - 2`],
            [r`Par rapport à $y$ : cette fois ce sont $x^2$ et $-2x$ les constantes.`, r`f'_y = 2y - 4`],
            [r`Les deux ensemble forment le gradient.`, r`\nabla f = (f'_x\,;f'_y) = (2x - 2\,;2y - 4)`],
            [r`À retenir pour la suite, le terme croisé $xy$ : dérivé par rapport à $x$ il donne $y$, dérivé par rapport à $y$ il donne $x$.`, r`(xy)'_x = y \qquad (xy)'_y = x`],
          ],
          visuel: false },
        { titre: 'Un point critique : les deux pentes sont nulles',
          texte: r`<p class="idee">Au sommet d'une colline ou au fond d'une cuvette, le sol est plat dans toutes les directions.</p>
            <div class="regle">$$M_0 \text{ point critique} \iff \begin{cases} f'_x(M_0) = 0 \\ f'_y(M_0) = 0 \end{cases} \iff \nabla f(M_0) = (0\,;0)$$</div>
            <p>C'est la même idée qu'à une variable, où tu cherchais les $x_0$ tels que $f'(x_0) = 0$. Ici il faut annuler <b>deux</b> dérivées <b>en même temps</b>.</p>
            <p class="note">Déplace le point : $f'_x$ s'annule sur toute une verticale, $f'_y$ sur toute une horizontale, mais les deux ensemble en un seul endroit.</p>`,
          visuel: vueCuvette({ lecture: ({ x, y }) => r`$f'_x = 2x - 2 \approx ${d1(2 * x - 2)}$ et $f'_y = 2y - 4 \approx ${d1(2 * y - 4)}$<small>${Math.abs(2 * x - 2) < .2 && Math.abs(2 * y - 4) < .2 ? r`Les deux sont (presque) nulles : tu es sur le point critique $(1\,;2)$.` : r`Amène le point là où les deux valent 0.`}</small>` }) },
        { titre: 'Exemple résolu : trouver le point critique',
          texte: r`<p>Trouver le point critique de $f(x,y) = x^2 + y^2 - 2x - 4y + 5$ (Exemple 7.1 du cours).</p>`,
          lignes: [
            [r`On calcule les deux dérivées partielles.`, r`f'_x = 2x - 2 \qquad f'_y = 2y - 4`],
            [r`On annule la première. Elle ne contient que $x$.`, r`2x - 2 = 0 \iff x = 1`],
            [r`On annule la seconde. Elle ne contient que $y$.`, r`2y - 4 = 0 \iff y = 2`],
            [r`Il y a donc un seul point critique. On calcule la valeur de $f$ en ce point.`, r`(1\,;2) \qquad f(1\,;2) = 1 + 4 - 2 - 8 + 5 = 0`],
            [r`Ici on peut conclure tout de suite : $f$ s'écrit comme une somme de deux carrés, donc elle n'est jamais négative. Le point $(1\,;2)$ est un minimum.`, r`f(x,y) = (x-1)^2 + (y-2)^2 \ge 0`],
          ],
          visuel: vueCuvette({ point: { x: 1, y: 2 } }) },
        { titre: 'Exemple résolu : quand les deux équations se mélangent',
          texte: r`<p>Trouver le point critique de $f(x,y) = x^2 + xy + y^2 - 3x - 6y$ (Lab 7, exercice 1). À cause du terme $xy$, chaque dérivée contient $x$ <b>et</b> $y$ : il faut résoudre un système.</p>`,
          lignes: [
            [r`Dérivée par rapport à $x$ : le terme $xy$ donne $y$.`, r`f'_x = 2x + y - 3`],
            [r`Dérivée par rapport à $y$ : le terme $xy$ donne $x$.`, r`f'_y = x + 2y - 6`],
            [r`On annule les deux en même temps.`, r`\begin{cases} 2x + y - 3 = 0 \\ x + 2y - 6 = 0 \end{cases}`],
            [r`Dans la première équation, on isole $y$.`, r`y = 3 - 2x`],
            [r`On remplace $y$ dans la seconde. Il ne reste que $x$.`, r`x + 2(3 - 2x) - 6 = 0 \iff -3x = 0 \iff x = 0`],
            [r`On revient à $y$.`, r`y = 3 - 2 \times 0 = 3`],
            [r`Un seul point critique.`, r`(0\,;3)`],
          ],
          visuel: carte(fLab11, [-4, 4], [-1, 7], { x: 2, y: 1 }, { z: [-9, 12], reperes: [{ x: 0, y: 3, nom: '(0 ; 3)' }],
            lecture: ({ x, y }) => r`$f'_x = 2x + y - 3 \approx ${d1(2 * x + y - 3)}$ et $f'_y = x + 2y - 6 \approx ${d1(x + 2 * y - 6)}$<small>Les deux s'annulent ensemble en $(0\,;3)$.</small>` }) },
        { titre: "Un point critique n'est qu'un candidat",
          texte: r`<p class="idee">Sol plat ne veut pas dire sommet ou creux. Pense à un col de montagne, ou à une selle de cheval : ça monte dans une direction, ça descend dans l'autre.</p>
            <p><b>Proposition 7.1.</b> Si $f$ a un extremum local en $M_0$, alors $M_0$ est un point critique. La condition est <b>nécessaire mais pas suffisante</b> : l'inverse est faux.</p>
            <p>Exemple 7.2 : $f(x,y) = x^2 - y^2$. On a $f'_x = 2x$ et $f'_y = -2y$, donc $(0\,;0)$ est le seul point critique. Mais :</p>
            <ul><li>le long de l'axe des $x$ : $f(x,0) = x^2 \ge 0$, on dirait un minimum ;</li>
            <li>le long de l'axe des $y$ : $f(0,y) = -y^2 \le 0$, on dirait un maximum.</li></ul>
            <p>Tout près de $(0\,;0)$ il y a des valeurs au-dessus et des valeurs au-dessous de $f(0\,;0) = 0$. Ce n'est <b>pas un extremum</b> : c'est un <b>point-selle</b>.</p>`,
          visuel: carte((x, y) => x * x - y * y, [-3, 3], [-3, 3], { x: 2, y: 0 }, { reperes: [{ x: 0, y: 0, nom: 'point-selle' }],
            lecture: ({ x, y, z }) => r`$f(${d1(x)}\,;${d1(y)}) \approx ${d2(z)}$<small>${Math.abs(z) < .05 ? r`Même altitude que le point critique.` : z > 0 ? r`Plus haut que $f(0\,;0) = 0$.` : r`Plus bas que $f(0\,;0) = 0$.`} Promène le point à droite, puis en haut.</small>` }) },
        { titre: 'À toi',
          question: { enonce: r`Un point critique de $f$ :`, choix: ['est toujours un extremum', "n'est pas nécessairement un extremum", 'est toujours un point-selle'], bonne: 1,
            pourquoi: [r`Non : $f(x,y) = x^2 - y^2$ a un point critique en $(0\,;0)$ qui n'est ni un maximum ni un minimum. Un point critique est seulement un candidat.`,
              r`Un point critique est un candidat. Il peut être un minimum, un maximum ou un point-selle.`,
              r`Non : $(1\,;2)$ est un point critique de $x^2 + y^2 - 2x - 4y + 5$ et c'est un minimum. Le point-selle n'est qu'un des trois cas possibles.`] } },
      ],
      formules: [
        { tex: r`\nabla f(M_0) = (0\,;0) \iff f'_x(M_0) = 0 \text{ et } f'_y(M_0) = 0`, quand: 'Définition du point critique : les deux dérivées partielles s\'annulent en même temps.', mots: 'point critique gradient dérivées partielles nulles' },
        { tex: r`\text{extremum local en } M_0 \implies M_0 \text{ point critique}`, quand: 'Proposition 7.1 : condition nécessaire, pas suffisante. Un point critique peut être un point-selle.', mots: 'condition nécessaire premier ordre candidat point-selle' },
        { tex: r`(xy)'_x = y \qquad (xy)'_y = x`, quand: 'Dériver le terme croisé : il mélange x et y dans le système à résoudre.', mots: 'terme croisé xy dérivée partielle système' },
      ],
      cartes: [
        { recto: r`Qu'est-ce qu'un point critique de $f(x,y)$ ?`, verso: r`Un point où $f'_x = 0$ <b>et</b> $f'_y = 0$, c'est-à-dire $\nabla f = (0\,;0)$.` },
        { recto: r`Un point critique est-il toujours un extremum ?`, verso: r`Non. C'est seulement un candidat : il peut être un minimum, un maximum ou un point-selle.` },
        { recto: r`Qu'est-ce qu'un point-selle ?`, verso: r`Un point critique qui n'est pas un extremum : $f$ monte dans une direction et descend dans une autre. Exemple : $x^2 - y^2$ en $(0\,;0)$.` },
        { recto: r`Comment trouver les points critiques ?`, verso: r`Calculer $f'_x$ et $f'_y$, puis résoudre le système $f'_x = 0$, $f'_y = 0$.` },
        { recto: r`Dérivées partielles de $xy$ ?`, verso: r`Par rapport à $x$ : $y$. Par rapport à $y$ : $x$.` },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'hessien', nom: 'Le test du second ordre',
      etapes: [
        { titre: 'Cuvette, colline ou selle ?',
          texte: r`<p class="idee">Autour d'un point critique, la surface a trois formes possibles : une cuvette (minimum), une colline (maximum) ou une selle (pas d'extremum).</p>
            <p>À une variable, tu regardais le signe de $f''(x_0)$. À deux variables, il y a trois dérivées secondes. On les combine en un seul nombre, que le cours note $H$.</p>
            <p class="note">Change les coefficients $a$ et $b$ de $f(x,y) = a\,x^2 + b\,y^2$. Même signe : cuvette ou colline. Signes contraires : selle.</p>`,
          visuel: carte((x, y, p) => p.a * x * x + p.b * y * y, [-3, 3], [-3, 3], { x: 2, y: 1 }, {
            params: [{ id: 'a', nom: 'coefficient $a$', min: -2, max: 2, pas: 1, val: 1 }, { id: 'b', nom: 'coefficient $b$', min: -2, max: 2, pas: 1, val: 1 }],
            reperes: [{ x: 0, y: 0 }],
            lecture: ({ p }) => { const H = 4 * p.a * p.b; return r`$a = ${p.a}$, $b = ${p.b}$ : $H = 2a \times 2b = ${H}$<small>${H > 0 ? (p.a > 0 ? r`$H > 0$ et $f''_{x^2} = ${2 * p.a} > 0$ : cuvette, minimum en $(0\,;0)$.` : r`$H > 0$ et $f''_{x^2} = ${2 * p.a} < 0$ : colline, maximum en $(0\,;0)$.`) : H < 0 ? r`$H < 0$ : selle, pas d'extremum.` : r`$H = 0$ : le test ne permet pas de conclure.`}</small>`; } }) },
        { titre: 'Le nombre H',
          texte: r`<p>Rappel : $f''_{x^2}$ s'obtient en dérivant deux fois par rapport à $x$, $f''_{y^2}$ deux fois par rapport à $y$, et $f''_{xy}$ une fois par rapport à $x$ puis une fois par rapport à $y$ (l'ordre ne compte pas : $f''_{xy} = f''_{yx}$).</p>
            <div class="regle">$$H(M_0) = f''_{x^2}(M_0) \times f''_{y^2}(M_0) - \big(f''_{xy}(M_0)\big)^2$$</div>
            <p>C'est le <b>déterminant hessien</b> (Définition 7.3). Exemple avec $f(x,y) = x^2 - y^2$ : $f''_{x^2} = 2$, $f''_{y^2} = -2$, $f''_{xy} = 0$, donc $H = 2 \times (-2) - 0^2 = -4$.</p>
            <div class="piege"><b>Piège.</b> Le terme croisé est <b>au carré</b>, et on le <b>soustrait</b>. Avec le curseur, regarde ce qu'il fait : quand $f''_{xy}$ devient trop grand, $H$ passe sous zéro et la cuvette devient une selle.</div>`,
          visuel: carte((x, y, p) => x * x + y * y + p.c * x * y, [-3, 3], [-3, 3], { x: 2, y: 1 }, {
            params: [{ id: 'c', nom: 'coefficient $c$ de $xy$', min: -3, max: 3, pas: .5, val: 0 }],
            reperes: [{ x: 0, y: 0 }],
            lecture: ({ p }) => { const H = 4 - p.c * p.c; return r`$f = x^2 + y^2 + c\,xy$ : $f''_{xy} = ${fr(p.c)}$, donc $H = 2 \times 2 - ${par(p.c)}^2 = ${fr(H)}$<small>${H > 0 ? r`$H > 0$ et $f''_{x^2} = 2 > 0$ : minimum.` : H < 0 ? r`$H < 0$ : point-selle, alors que les coefficients de $x^2$ et $y^2$ sont positifs.` : r`$H = 0$ : le test ne permet pas de conclure.`}</small>`; } }) },
        { titre: 'La règle : Proposition 7.2',
          texte: r`<p>En un point critique $M_0$, on calcule $H(M_0)$ et on lit :</p>
            <div class="regle">$$\begin{array}{ll} H < 0 & \text{point-selle, pas d'extremum} \\ H > 0 \text{ et } f''_{x^2} > 0 & \text{minimum local} \\ H > 0 \text{ et } f''_{x^2} < 0 & \text{maximum local} \\ H = 0 & \text{on ne peut pas conclure} \end{array}$$</div>
            <p>On regarde <b>d'abord</b> $H$. C'est seulement si $H > 0$ qu'on regarde le signe de $f''_{x^2}$.</p>
            <p>Pour retenir le sens : $f''_{x^2} > 0$, la surface est creuse comme un bol, donc minimum. C'est la même règle que $f''(x_0) > 0$ à une variable.</p>
            <div class="piege"><b>Piège.</b> Si $H < 0$, le signe de $f''_{x^2}$ ne sert à rien : c'est un point-selle, on s'arrête là.</div>` },
        { titre: 'La méthode en 4 étapes',
          texte: r`<p class="idee">Pour « déterminer les points critiques et préciser leur nature », toujours le même plan.</p>
            <ol><li><b>Dérivées premières.</b> Calcule $f'_x$ et $f'_y$.</li>
            <li><b>Points critiques.</b> Résous le système $f'_x = 0$ et $f'_y = 0$.</li>
            <li><b>Dérivées secondes.</b> Calcule $f''_{x^2}$, $f''_{y^2}$, $f''_{xy}$, puis la formule de $H(x,y)$.</li>
            <li><b>Verdict.</b> En chaque point critique, calcule $H$ et applique la règle.</li></ol>
            <p class="note">S'il y a plusieurs points critiques, fais un tableau : une ligne par point, avec $H$, $f''_{x^2}$ et la conclusion.</p>` },
        { titre: r`Exemple résolu : $x^3 - 3x + y^2 - 2y$`,
          texte: r`<p>Déterminer et classer les points critiques de $f(x,y) = x^3 - 3x + y^2 - 2y$ (Exemple 7.3).</p>`,
          lignes: [
            [r`<b>Étape 1.</b> Les dérivées premières.`, r`f'_x = 3x^2 - 3 \qquad f'_y = 2y - 2`],
            [r`<b>Étape 2.</b> On les annule. Attention : $x^2 = 1$ a <b>deux</b> solutions.`, r`3x^2 - 3 = 0 \iff x = 1 \text{ ou } x = -1 \qquad 2y - 2 = 0 \iff y = 1`],
            [r`Il y a donc deux points critiques.`, r`(1\,;1) \quad\text{et}\quad (-1\,;1)`],
            [r`<b>Étape 3.</b> Les dérivées secondes, puis $H$.`, r`f''_{x^2} = 6x \quad f''_{y^2} = 2 \quad f''_{xy} = 0 \qquad H(x,y) = 6x \times 2 - 0^2 = 12x`],
            [r`<b>Étape 4</b> en $(1\,;1)$ : $H = 12 > 0$ et $f''_{x^2} = 6 > 0$. Minimum local.`, r`f(1\,;1) = 1 - 3 + 1 - 2 = -3`],
            [r`<b>Étape 4</b> en $(-1\,;1)$ : $H = -12 < 0$. Point-selle, pas d'extremum.`, r`H(-1\,;1) = -12 < 0`],
          ],
          visuel: carte(f73, [-2.5, 2.5], [-1.5, 3.5], { x: 1, y: 1 }, { z: [-6, 6], bandes: 16,
            reperes: [{ x: 1, y: 1, nom: 'minimum local' }, { x: -1, y: 1, nom: 'point-selle' }],
            lecture: ({ x, y, z }) => r`$f(${d1(x)}\,;${d1(y)}) \approx ${d2(z)}$ et $H = 12x \approx ${d1(12 * x)}$<small>À droite ($x > 0$) $H$ est positif, à gauche il est négatif.</small>` }) },
        { titre: 'Exemple résolu : avec un terme croisé',
          texte: r`<p>On reprend $f(x,y) = x^2 + xy + y^2 - 3x - 6y$. Son seul point critique est $(0\,;3)$, trouvé à la notion précédente. Quelle est sa nature ?</p>`,
          lignes: [
            [r`On repart des dérivées premières.`, r`f'_x = 2x + y - 3 \qquad f'_y = x + 2y - 6`],
            [r`On dérive $f'_x$ par rapport à $x$, puis par rapport à $y$.`, r`f''_{x^2} = 2 \qquad f''_{xy} = 1`],
            [r`On dérive $f'_y$ par rapport à $y$.`, r`f''_{y^2} = 2`],
            [r`On calcule $H$. Le terme croisé est au carré, et on le soustrait.`, r`H = 2 \times 2 - 1^2 = 3`],
            [r`$H = 3 > 0$ : c'est un extremum. $f''_{x^2} = 2 > 0$ : c'est un minimum local.`, r`f(0\,;3) = 0 + 0 + 9 - 0 - 18 = -9`],
          ],
          visuel: carte(fLab11, [-4, 4], [-1, 7], { x: 0, y: 3 }, { z: [-9, 12], reperes: [{ x: 0, y: 3, nom: 'minimum' }],
            lecture: ({ x, y, z }) => r`$f(${d1(x)}\,;${d1(y)}) \approx ${d2(z)}$<small>Partout ailleurs qu'en $(0\,;3)$, $f$ dépasse $-9$.</small>` }) },
        { titre: 'À toi',
          question: { enonce: r`Si, en un point critique, $H > 0$ et $f''_{x^2} < 0$, alors $f$ présente :`, choix: ['un maximum local', 'un minimum local', 'un point-selle'], bonne: 0,
            pourquoi: [r`$H > 0$ : c'est un extremum. $f''_{x^2} < 0$ : la surface est bombée, c'est un maximum local.`,
              r`Le minimum, c'est $f''_{x^2} > 0$ (surface creuse). Ici $f''_{x^2} < 0$ : maximum.`,
              r`Le point-selle correspond à $H < 0$. Ici $H > 0$ : c'est bien un extremum.`] } },
      ],
      formules: [
        { tex: r`H = f''_{x^2} \times f''_{y^2} - \big(f''_{xy}\big)^2`, quand: 'Déterminant hessien, à calculer en chaque point critique.', mots: 'hessien H dérivées secondes test second ordre' },
        { tex: r`H < 0 \implies \text{point-selle (pas d'extremum)}`, quand: 'Premier cas de la Proposition 7.2. Inutile de regarder le signe de la dérivée seconde.', mots: 'hessien négatif point-selle selle' },
        { tex: r`H > 0 : \quad f''_{x^2} > 0 \Rightarrow \text{minimum local} \qquad f''_{x^2} < 0 \Rightarrow \text{maximum local}`, quand: 'Quand H est positif, le signe de la dérivée seconde par rapport à x tranche.', mots: 'hessien positif minimum maximum local' },
        { tex: r`H = 0 \implies \text{on ne peut pas conclure}`, quand: 'Le test ne dit rien : il faut étudier la fonction directement.', mots: 'hessien nul pas de conclusion' },
      ],
      cartes: [
        { recto: r`Formule de $H$ ?`, verso: r`$H = f''_{x^2} \times f''_{y^2} - \big(f''_{xy}\big)^2$` },
        { recto: r`$H < 0$ en un point critique ?`, verso: r`Point-selle : pas d'extremum.` },
        { recto: r`$H > 0$ et $f''_{x^2} > 0$ ?`, verso: r`Minimum local.` },
        { recto: r`$H > 0$ et $f''_{x^2} < 0$ ?`, verso: r`Maximum local.` },
        { recto: r`$H = 0$ ?`, verso: r`Le test ne permet pas de conclure. Il faut étudier $f$ directement.` },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'global', nom: 'H = 0, local ou global',
      etapes: [
        { titre: 'Quand H = 0, le test se tait',
          texte: r`<p class="idee">$H = 0$ ne veut dire ni « point-selle » ni « minimum ». Ça veut dire : le test ne sait pas. Il faut regarder la fonction directement.</p>
            <p>Exemple 7.4 : deux fonctions qui ont $(0\,;0)$ pour seul point critique et $H(0\,;0) = 0$.</p>
            <ul><li>$f(x,y) = x^4 + y^4$ : $f''_{x^2} = 12x^2$, $f''_{y^2} = 12y^2$, $f''_{xy} = 0$, donc $H(0\,;0) = 0$. Pourtant $f(x,y) \ge 0 = f(0\,;0)$ : c'est un <b>minimum global</b>.</li>
            <li>$g(x,y) = x^3 + y^3$ : $g''_{x^2} = 6x$, $g''_{y^2} = 6y$, $g''_{xy} = 0$, donc $H(0\,;0) = 0$. Mais $g(t,0) = t^3$ change de signe près de 0 : <b>pas d'extremum</b>.</li></ul>
            <p class="note">C'est comme à une variable quand $f'(x_0) = f''(x_0) = 0$ : $x^4$ a un minimum en 0, $x^3$ n'en a pas.</p>`,
          visuel: carte((x, y) => x ** 3 + y ** 3, [-2, 2], [-2, 2], { x: 1, y: 0 }, { reperes: [{ x: 0, y: 0, nom: '(0 ; 0)' }],
            lecture: ({ x, y, z }) => r`$g(${d1(x)}\,;${d1(y)}) = x^3 + y^3 \approx ${d2(z)}$<small>${z > .005 ? r`Positif ici.` : z < -.005 ? r`Négatif ici.` : r`Nul ici.`} Autour de $(0\,;0)$ on trouve les deux signes : pas d'extremum.</small>` }) },
        { titre: r`Exemple résolu : $x^2 + y^4$ et $x^2 - y^4$`,
          texte: r`<p>On considère $h(x,y) = x^2 + y^4$ et $k(x,y) = x^2 - y^4$ (Lab 7, exercice 2).</p>`,
          lignes: [
            [r`Dérivées premières de $h$. Elles s'annulent seulement pour $x = 0$ et $y = 0$.`, r`h'_x = 2x \qquad h'_y = 4y^3 \qquad \text{point critique : } (0\,;0)`],
            [r`Dérivées secondes de $h$, puis $H$ en $(0\,;0)$.`, r`h''_{x^2} = 2 \quad h''_{y^2} = 12y^2 \quad h''_{xy} = 0 \qquad H(0\,;0) = 2 \times 0 - 0^2 = 0`],
            [r`Pour $k$, seul le signe devant $y^4$ change. Même point critique, même $H$.`, r`k''_{x^2} = 2 \quad k''_{y^2} = -12y^2 \quad k''_{xy} = 0 \qquad H(0\,;0) = 2 \times 0 - 0^2 = 0`],
            [r`Nature pour $h$, sans le test : un carré et une puissance quatrième ne sont jamais négatifs. Minimum global.`, r`h(x,y) = x^2 + y^4 \ge 0 = h(0\,;0)`],
            [r`Nature pour $k$ : positif sur l'axe des $x$, négatif sur l'axe des $y$. Point-selle.`, r`k(x,0) = x^2 \ge 0 \qquad k(0,y) = -y^4 \le 0`],
            [r`Bilan : même $H = 0$, deux natures différentes. Voilà pourquoi le test ne peut pas conclure.`, ''],
          ],
          visuel: carte((x, y, p) => x * x + p.s * y ** 4, [-2, 2], [-2, 2], { x: 1, y: 1 }, {
            params: [{ id: 's', nom: 'signe devant $y^4$', min: -1, max: 1, pas: 2, val: 1 }],
            reperes: [{ x: 0, y: 0, nom: '(0 ; 0)' }],
            lecture: ({ p }) => r`$${p.s > 0 ? 'h' : 'k'}(x,y) = x^2 ${p.s > 0 ? '+' : '-'} y^4$ : $H(0\,;0) = 0$ dans les deux cas<small>${p.s > 0 ? r`Ici toutes les valeurs sont positives ou nulles : minimum en $(0\,;0)$.` : r`Ici du positif sur l'axe des $x$, du négatif sur l'axe des $y$ : point-selle.`}</small>` }) },
        { titre: 'Local ne veut pas dire global',
          texte: r`<p class="idee">Le test du second ordre ne regarde que tout près du point. Il donne des extrema <b>locaux</b>. Un extremum <b>global</b> est la plus grande (ou la plus petite) valeur sur tout le domaine.</p>
            <p>Reprends $f(x,y) = x^3 - 3x + y^2 - 2y$ : minimum local en $(1\,;1)$, où $f = -3$. Est-il global ? On se promène sur la droite $y = 1$ :</p>
            <div class="regle">$$f(x,1) = x^3 - 3x - 1 \to -\infty \quad \text{quand } x \to -\infty$$</div>
            <p>Par exemple $f(-3\,;1) = -27 + 9 + 1 - 2 = -19$, bien plus bas que $-3$. Le minimum en $(1\,;1)$ n'est <b>que local</b>.</p>
            <p class="note">Pour montrer qu'un extremum n'est pas global, il suffit d'un seul chemin le long duquel $f$ part vers $-\infty$ (ou $+\infty$).</p>`,
          visuel: { type: 'courbe', x: [-3.2, 3], y: [-24, 12], axes: ['x', 'f(x ; 1)'],
            courbes: [{ f: x => x ** 3 - 3 * x - 1, nom: 'f(x ; 1)', nomEn: .93 }],
            point: { x: 1, tangente: true }, reperes: [{ x: 1, y: -3, nom: 'creux local' }],
            lecture: ({ x, y }) => r`$f(${d1(x)}\,;1) \approx ${d2(y)}$<small>${y < -3.005 ? r`Plus bas que $-3$ : le creux en $x = 1$ n'est pas le point le plus bas.` : r`Va vers la gauche : la courbe finit par plonger sous $-3$.`}</small>` } },
        { titre: 'Prouver qu\'un extremum est global : les carrés',
          texte: r`<p class="idee">Un carré n'est jamais négatif. Si tu arrives à écrire $f = \text{valeur} + \text{des carrés}$, cette valeur est un minimum global. Avec $f = \text{valeur} - \text{des carrés}$, c'est un maximum global. Condition : les carrés doivent tous s'annuler au point étudié, pour que la valeur soit bien atteinte.</p>`,
          lignes: [
            [r`Exemple 7.1 : deux carrés, donc jamais sous 0. Le minimum $f(1\,;2) = 0$ est global.`, r`x^2 + y^2 - 2x - 4y + 5 = (x-1)^2 + (y-2)^2 \ge 0`],
            [r`Lab, exercice 1 : le minimum local trouvé est $f(0\,;3) = -9$. L'énoncé donne l'écriture à utiliser.`, r`f(x,y) = -9 + x^2 + x(y-3) + (y-3)^2`],
            [r`On pose $a = x$ et $b = y - 3$. Il reste à voir que $a^2 + ab + b^2$ n'est jamais négatif : on le regroupe en deux carrés.`, r`a^2 + ab + b^2 = \left(a + \dfrac{b}{2}\right)^2 + \dfrac{3}{4}\,b^2 \ge 0`],
            [r`Donc $f$ ne descend jamais sous $-9$ : le minimum en $(0\,;3)$ est global.`, r`f(x,y) \ge -9 = f(0\,;3)`],
          ] },
        { titre: 'Sur un domaine fermé et borné',
          texte: r`<p><b>Proposition 7.3 (Weierstrass).</b> Si $f$ est continue sur une partie $D$ <b>fermée et bornée</b>, alors $f$ admet un maximum global et un minimum global sur $D$.</p>
            <ul><li><b>Fermée</b> : le bord fait partie de $D$.</li><li><b>Bornée</b> : $D$ ne part pas à l'infini.</li></ul>
            <p class="idee">Méthode : on compare les valeurs de $f$ aux points critiques situés <b>à l'intérieur</b> de $D$ et ses valeurs extrêmes sur <b>la frontière</b> de $D$.</p>
            <p>La plus grande de toutes ces valeurs est le maximum global, la plus petite le minimum global. C'est la méthode des points candidats du chapitre Optimisation (points critiques et extrémités), en deux variables.</p>
            <p class="note">Étudier $f$ sur la frontière, c'est déjà un problème sous contrainte : la suite du chapitre.</p>` },
        { titre: r`Exemple résolu : $2x^3 - 6xy + 3y^2$`,
          texte: r`<p>Classer les points critiques de $g(x,y) = 2x^3 - 6xy + 3y^2$. Le minimum local éventuel est-il global ? (Lab 7, exercice 1)</p>`,
          lignes: [
            [r`Dérivées premières.`, r`g'_x = 6x^2 - 6y \qquad g'_y = -6x + 6y`],
            [r`La seconde équation est la plus simple : elle donne $y = x$.`, r`-6x + 6y = 0 \iff y = x`],
            [r`On remplace dans la première, puis on factorise.`, r`6x^2 - 6x = 0 \iff 6x(x - 1) = 0 \iff x = 0 \text{ ou } x = 1`],
            [r`Comme $y = x$, on obtient deux points critiques.`, r`(0\,;0) \quad\text{et}\quad (1\,;1)`],
            [r`Dérivées secondes et $H$. Attention : $(-6)^2 = 36$, et on le soustrait.`, r`g''_{x^2} = 12x \quad g''_{y^2} = 6 \quad g''_{xy} = -6 \qquad H = 12x \times 6 - (-6)^2 = 72x - 36`],
            [r`En $(0\,;0)$ : $H = -36 < 0$. Point-selle.`, r`H(0\,;0) = -36`],
            [r`En $(1\,;1)$ : $H = 36 > 0$ et $g''_{x^2} = 12 > 0$. Minimum local.`, r`g(1\,;1) = 2 - 6 + 3 = -1`],
            [r`Global ? Non : sur l'axe des $x$, $g$ plonge vers $-\infty$. Par exemple $g(-2\,;0) = -16 < -1$.`, r`g(x,0) = 2x^3 \to -\infty \quad \text{quand } x \to -\infty`],
          ],
          visuel: carte(gLab12, [-1.5, 2.5], [-1.5, 2.5], { x: 1, y: 1 }, { z: [-4, 6], bandes: 20,
            reperes: [{ x: 1, y: 1, nom: 'minimum local' }, { x: 0, y: 0, nom: 'point-selle' }],
            lecture: ({ x, y, z }) => r`$g(${d1(x)}\,;${d1(y)}) \approx ${d2(z)}$<small>${z < -1.005 ? r`Plus bas que $g(1\,;1) = -1$ : le minimum n'est que local.` : r`Va vers la gauche, près de l'axe des $x$ : $g$ descend sous $-1$.`}</small>` }) },
        { titre: 'À toi',
          question: { enonce: r`Si, en un point critique, $H = 0$ :`, choix: ["c'est un point-selle", 'le test ne permet pas de conclure', "c'est un minimum local"], bonne: 1,
            pourquoi: [r`Le point-selle, c'est $H < 0$. Avec $H = 0$ tout est possible : $x^2 + y^4$ a un minimum en $(0\,;0)$ alors que $H = 0$.`,
              r`Avec $H = 0$, le point peut être un minimum, un maximum ou un point-selle. Il faut étudier $f$ directement.`,
              r`Pas forcément : $x^2 - y^4$ a $H(0\,;0) = 0$ et c'est un point-selle. Le test ne dit rien.`] } },
      ],
      formules: [
        { tex: r`H(M_0) = 0 \implies \text{étudier le signe de } f(M) - f(M_0) \text{ directement}`, quand: 'Le test du second ordre ne conclut pas : minimum, maximum et point-selle restent possibles.', mots: 'hessien nul H=0 étude directe' },
        { tex: r`f(x,y) = c + (\dots)^2 + (\dots)^2 \ge c`, quand: 'Argument algébrique : une valeur plus des carrés, c\'est un minimum global (moins des carrés : maximum global).', mots: 'global carrés somme forme canonique minimum maximum' },
        { tex: r`f \text{ continue sur } D \text{ fermée bornée} \implies \text{max et min globaux sur } D`, quand: 'Proposition 7.3 (Weierstrass) : comparer points critiques intérieurs et frontière.', mots: 'Weierstrass fermé borné global frontière' },
      ],
      cartes: [
        { recto: r`Le test du second ordre donne des extrema locaux ou globaux ?`, verso: r`Locaux seulement. Pour le global, il faut un argument de plus (carrés, ou domaine fermé borné).` },
        { recto: r`Comment montrer qu'un minimum local n'est pas global ?`, verso: r`Trouver un chemin où $f$ descend plus bas, par exemple $f(x,1) \to -\infty$ quand $x \to -\infty$.` },
        { recto: r`Que dit le théorème de Weierstrass dans $\mathbb{R}^2$ ?`, verso: r`$f$ continue sur une partie fermée bornée $D$ admet un maximum global et un minimum global sur $D$.` },
        { recto: r`$x^2 + y^4$ et $x^2 - y^4$ en $(0\,;0)$ : point commun, différence ?`, verso: r`Les deux ont $H = 0$. La première a un minimum, la seconde un point-selle.` },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'profit', nom: 'Maximiser un profit',
      etapes: [
        { titre: 'Deux quantités à choisir',
          texte: r`<p class="idee">Une entreprise vend deux produits. Elle choisit les quantités $x$ et $y$. Son profit $\pi(x,y)$ dépend des deux : on cherche le couple qui le rend maximal.</p>
            <ol><li><b>Point critique.</b> Résous $\pi'_x = 0$ et $\pi'_y = 0$.</li>
            <li><b>Nature.</b> Vérifie $H > 0$ et $\pi''_{x^2} < 0$ : maximum local.</li>
            <li><b>Profit maximal.</b> Calcule $\pi$ au point trouvé.</li>
            <li><b>Global</b> (si on te le demande). Écris $\pi = \text{maximum} - \text{des carrés}$.</li></ol>
            <div class="piege"><b>Piège.</b> Lis les unités. Dans le cours, $x$ et $y$ sont en <b>centaines d'unités</b> et $\pi$ en <b>milliers d'euros</b> : $x = 8$ veut dire 800 unités, $\pi = 52$ veut dire 52 000 €.</div>`,
          visuel: vueProfitCours() },
        { titre: 'Exemple résolu : le point critique',
          texte: r`<p>Le profit, en milliers d'euros, est $\pi(x,y) = -x^2 - y^2 + xy + 10x + 4y$, avec $x$ et $y$ en centaines d'unités (application du cours).</p>`,
          lignes: [
            [r`Dérivée par rapport à $x$ : $xy$ donne $y$.`, r`\pi'_x = -2x + y + 10`],
            [r`Dérivée par rapport à $y$ : $xy$ donne $x$.`, r`\pi'_y = x - 2y + 4`],
            [r`On annule les deux.`, r`\begin{cases} -2x + y + 10 = 0 \\ x - 2y + 4 = 0 \end{cases}`],
            [r`Dans la seconde équation, on isole $x$.`, r`x = 2y - 4`],
            [r`On remplace dans la première.`, r`-2(2y - 4) + y + 10 = 0 \iff -3y + 18 = 0 \iff y = 6`],
            [r`On revient à $x$.`, r`x = 2 \times 6 - 4 = 8`],
            [r`Point critique.`, r`(8\,;6)`],
          ],
          visuel: vueProfitCours({ lecture: ({ x, y }) => r`$\pi'_x = -2x + y + 10 \approx ${d1(-2 * x + y + 10)}$ et $\pi'_y = x - 2y + 4 \approx ${d1(x - 2 * y + 4)}$<small>Les deux s'annulent ensemble en $(8\,;6)$.</small>` }) },
        { titre: 'Exemple résolu : la nature et le profit maximal',
          lignes: [
            [r`Dérivées secondes de $\pi$ (on dérive $\pi'_x = -2x + y + 10$ et $\pi'_y = x - 2y + 4$).`, r`\pi''_{x^2} = -2 \qquad \pi''_{y^2} = -2 \qquad \pi''_{xy} = 1`],
            [r`On calcule $H$.`, r`H = (-2) \times (-2) - 1^2 = 3`],
            [r`$H = 3 > 0$ et $\pi''_{x^2} = -2 < 0$ : maximum local en $(8\,;6)$.`, r`H > 0 \text{ et } \pi''_{x^2} < 0`],
            [r`On calcule le profit en ce point.`, r`\pi(8\,;6) = -64 - 36 + 48 + 80 + 24 = 52`],
            [r`Réponse en clair : 800 unités du premier produit, 600 du second, pour un profit de 52 000 €.`, ''],
          ],
          visuel: vueProfitCours({ point: { x: 8, y: 6 } }) },
        { titre: 'Pourquoi ce maximum est global',
          texte: r`<p class="idee">$\pi$ est un polynôme de degré 2. On le réécrit autour du point critique : le maximum, moins quelque chose qui n'est jamais négatif.</p>`,
          lignes: [
            [r`On pose $a = x - 8$ et $b = y - 6$ : ce sont les écarts au point critique. Le cours donne alors :`, r`\pi(x,y) = 52 - a^2 + ab - b^2`],
            [r`On regroupe en carrés pour voir le signe.`, r`-a^2 + ab - b^2 = -\left[\left(a - \dfrac{b}{2}\right)^2 + \dfrac{3}{4}\,b^2\right] \le 0`],
            [r`Donc le profit ne dépasse jamais 52 : le maximum est global.`, r`\pi(x,y) \le 52 \quad \text{partout}`],
          ] },
        { titre: 'Exemple résolu : deux produits A et B',
          texte: r`<p>Pour $x$ centaines d'unités de A et $y$ centaines d'unités de B, le profit en milliers d'euros est $\pi(x,y) = -x^2 - 2y^2 + 2xy + 6x + 8y$ (Lab 7, exercice 3).</p>`,
          lignes: [
            [r`Dérivées premières.`, r`\pi'_x = -2x + 2y + 6 \qquad \pi'_y = -4y + 2x + 8`],
            [r`De $\pi'_x = 0$, on isole $x$.`, r`-2x + 2y + 6 = 0 \iff x = y + 3`],
            [r`On remplace dans $\pi'_y = 0$.`, r`-4y + 2(y + 3) + 8 = 0 \iff -2y + 14 = 0 \iff y = 7`],
            [r`On revient à $x$. Point critique : $(10\,;7)$.`, r`x = 7 + 3 = 10`],
            [r`Dérivées secondes et $H$.`, r`\pi''_{x^2} = -2 \quad \pi''_{y^2} = -4 \quad \pi''_{xy} = 2 \qquad H = (-2)(-4) - 2^2 = 4`],
            [r`$H = 4 > 0$ et $\pi''_{x^2} = -2 < 0$ : maximum local. Profit :`, r`\pi(10\,;7) = -100 - 98 + 140 + 60 + 56 = 58`],
            [r`Global : avec $a = x - 10$ et $b = y - 7$, l'indication de l'énoncé donne un maximum moins deux carrés.`, r`\pi(x,y) = 58 - (a - b)^2 - b^2 \le 58`],
            [r`Réponse : 1 000 unités de A, 700 unités de B, profit maximal de 58 000 €.`, ''],
          ],
          visuel: vueProfitLab() },
        { titre: 'Et avec un seul produit ?',
          texte: r`<p>Même entreprise. Quel serait le profit maximal si elle ne fabriquait que A, c'est-à-dire $y = 0$ ?</p>`,
          lignes: [
            [r`On remplace $y$ par 0. Il reste une fonction d'une seule variable.`, r`\pi(x,0) = -x^2 + 6x`],
            [r`On dérive et on annule, comme au chapitre Optimisation.`, r`-2x + 6 = 0 \iff x = 3`],
            [r`La dérivée seconde vaut $-2 < 0$ : c'est un maximum.`, r`\pi(3\,;0) = -9 + 18 = 9`],
            [r`Comparaison : 9 000 € avec A seul, contre 58 000 € avec les deux produits. Se priver de B coûte très cher.`, r`9 < 58`],
          ],
          visuel: vueProfitLab({ point: { x: 1 }, contrainte: () => 0, reperes: [{ x: 10, y: 7, nom: '58' }, { x: 3, y: 0, nom: '9' }],
            lecture: ({ x, z }) => r`$\pi(${d1(x)}\,;0) \approx ${d2(z)}$ milliers d'euros<small>Le point est forcé de rester sur la droite $y = 0$. Au mieux il atteint 9, loin du sommet à 58.</small>` }) },
        { titre: 'À toi',
          question: { enonce: r`Le profit d'une entreprise est $\pi(x,y) = -2x^2 - y^2 + 2xy + 20x + 4y$. Son point critique est :`, choix: [r`$(5\,;2)$`, r`$(14\,;12)$`, r`$(12\,;14)$`], bonne: 2,
            pourquoi: [r`Tu as oublié le terme $2xy$ : il ajoute $2y$ dans $\pi'_x$ et $2x$ dans $\pi'_y$. Le vrai système est $-4x + 2y + 20 = 0$ et $-2y + 2x + 4 = 0$.`,
              r`Tu as inversé $x$ et $y$. De $\pi'_y = 0$ on tire $y = x + 2$ : c'est $y$ le plus grand des deux.`,
              r`$\pi'_y = -2y + 2x + 4 = 0$ donne $y = x + 2$. Dans $\pi'_x = -4x + 2y + 20 = 0$ : $-2x + 24 = 0$, donc $x = 12$ et $y = 14$.`] } },
      ],
      formules: [
        { tex: r`\pi'_x = 0 \quad\text{et}\quad \pi'_y = 0`, quand: 'Système à résoudre pour trouver les quantités candidates.', mots: 'profit maximal point critique deux produits' },
        { tex: r`H > 0 \text{ et } \pi''_{x^2} < 0 \implies \text{maximum local}`, quand: 'Vérifier que le point critique est bien un maximum du profit.', mots: 'profit maximum hessien second ordre' },
        { tex: r`\pi(x,y) = \pi_{\max} - (\text{carrés}) \le \pi_{\max}`, quand: 'Montrer que le maximum du profit est global.', mots: 'profit global carrés' },
      ],
      cartes: [
        { recto: r`Profit $\pi(x,y)$ maximal : quelles équations poser ?`, verso: r`$\pi'_x = 0$ et $\pi'_y = 0$, puis résoudre le système.` },
        { recto: r`Comment vérifier que c'est un maximum ?`, verso: r`$H > 0$ et $\pi''_{x^2} < 0$.` },
        { recto: r`$x$ en centaines d'unités, $\pi$ en milliers d'euros : que veut dire $\pi(8\,;6) = 52$ ?`, verso: r`800 unités du premier produit, 600 du second, profit de 52 000 €.` },
        { recto: r`Comment montrer que le profit maximal est global ?`, verso: r`Écrire $\pi = \pi_{\max} - \text{(des carrés)}$ : le profit ne peut pas dépasser $\pi_{\max}$.` },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'substitution', nom: 'Contrainte et substitution',
      etapes: [
        { titre: 'Une contrainte lie x et y',
          texte: r`<p class="idee">Jusqu'ici $x$ et $y$ étaient libres. Maintenant une <b>contrainte</b> les lie : un budget à respecter, une production à atteindre. Le point n'a plus le droit de se promener partout, il doit rester sur une courbe.</p>
            <p>Exemple : maximiser $f(x,y) = xy$ sous la contrainte $x + y = 10$. Si $x$ augmente, $y$ doit diminuer.</p>
            <p class="note">Sur le graphique, la droite blanche est la contrainte. Le point ne peut que glisser dessus. Regarde $xy$ monter, passer par un maximum, puis redescendre.</p>`,
          visuel: vueSomme10() },
        { titre: 'La méthode par substitution',
          texte: r`<p class="idee">La contrainte permet d'écrire $y$ en fonction de $x$. On remplace : il ne reste qu'une variable, et on sait faire.</p>
            <ol><li><b>Isoler</b> $y$ dans la contrainte.</li>
            <li><b>Remplacer</b> $y$ dans $f$ : on obtient une fonction $\varphi(x)$ d'une seule variable.</li>
            <li><b>Dériver</b> et résoudre $\varphi'(x) = 0$.</li>
            <li><b>Vérifier</b> avec $\varphi''$ : négative partout, $\varphi$ est concave et c'est un maximum global. Positive partout, $\varphi$ est convexe et c'est un minimum global.</li>
            <li><b>Revenir</b> à $y$ avec la contrainte, puis calculer la valeur de $f$.</li></ol>` },
        { titre: r`Exemple résolu : $xy$ sous $x + y = 10$`,
          texte: r`<p>Maximiser $f(x,y) = xy$ sous la contrainte $x + y = 10$ (Exemple 7.5).</p>`,
          lignes: [
            [r`On isole $y$ dans la contrainte.`, r`y = 10 - x`],
            [r`On remplace dans $f$.`, r`\varphi(x) = x(10 - x) = 10x - x^2`],
            [r`On dérive et on annule.`, r`\varphi'(x) = 10 - 2x = 0 \iff x = 5`],
            [r`Maximum ou minimum ? La dérivée seconde est négative : $\varphi$ est concave, $x = 5$ est le maximum global.`, r`\varphi''(x) = -2 < 0`],
            [r`On revient à $y$, puis à la valeur.`, r`y = 10 - 5 = 5 \qquad f(5\,;5) = 25`],
          ],
          visuel: { type: 'courbe', x: [0, 10], y: [0, 30], aire: true, axes: ['x', 'φ(x)'],
            courbes: [{ f: x => 10 * x - x * x, nom: 'φ(x) = 10x − x²', nomEn: .98 }],
            point: { x: 2, tangente: true }, reperes: [{ x: 5, y: 25, nom: 'maximum : 25', dessus: true }],
            lecture: ({ x, y, pente }) => r`$\varphi(${d1(x)}) \approx ${d2(y)}$, pente $\varphi'(x) \approx ${d1(pente)}$<small>C'est la même promenade que sur la droite $x + y = 10$, vue de profil.</small>` } },
        { titre: 'Exemple résolu : le choix du consommateur',
          texte: r`<p>Un consommateur a 150 € pour acheter deux biens, aux prix de 3 € et 5 €. Il maximise $U(x,y) = xy$ sous la contrainte $3x + 5y = 150$ (Lab 7, exercice 5).</p>`,
          lignes: [
            [r`On isole $y$ : on passe $3x$ à droite, puis on divise <b>tout</b> par 5.`, r`5y = 150 - 3x \iff y = 30 - 0{,}6x`],
            [r`On remplace dans $U$.`, r`\varphi(x) = x(30 - 0{,}6x) = 30x - 0{,}6x^2`],
            [r`On dérive et on annule.`, r`\varphi'(x) = 30 - 1{,}2x = 0 \iff x = \dfrac{30}{1{,}2} = 25`],
            [r`$\varphi''(x) = -1{,}2 < 0$ : $\varphi$ est concave, le maximum est global.`, r`\varphi''(x) = -1{,}2 < 0`],
            [r`On revient à $y$, puis à l'utilité.`, r`y = 30 - 0{,}6 \times 25 = 15 \qquad U(25\,;15) = 375`],
            [r`Vérification du budget : la moitié pour chaque bien.`, r`3 \times 25 + 5 \times 15 = 75 + 75 = 150 \;\checkmark`],
          ],
          visuel: { type: 'courbe', x: [0, 50], y: [0, 420], aire: true, axes: ['x', 'φ(x)'],
            courbes: [{ f: x => 30 * x - .6 * x * x, nom: 'φ(x) = 30x − 0,6x²', nomEn: .98 }],
            point: { x: 10, tangente: true }, reperes: [{ x: 25, y: 375, nom: 'maximum : 375', dessus: true }],
            lecture: ({ x, y }) => r`$x = ${d1(x)}$, $y = 30 - 0{,}6x \approx ${d1(30 - .6 * x)}$ : $U \approx ${d1(y)}$<small>En $x = 50$ tout le budget part dans le premier bien : $y = 0$ et $U = 0$.</small>` } },
        { titre: 'Exemple résolu : produire le plus possible avec 120 €',
          texte: r`<p>Une entreprise dépense exactement 120 € en capital $K$ (4 € l'unité) et en travail $L$ (2 € l'unité). Elle maximise sa production $Q(K,L) = KL$ (cours, exercice 3).</p>`,
          lignes: [
            [r`On écrit la contrainte de budget.`, r`4K + 2L = 120`],
            [r`On isole $L$ : on divise tout par 2.`, r`L = 60 - 2K`],
            [r`On remplace dans $Q$.`, r`Q(K) = K(60 - 2K) = 60K - 2K^2`],
            [r`On dérive et on annule.`, r`Q'(K) = 60 - 4K = 0 \iff K = 15`],
            [r`$Q''(K) = -4 < 0$ : maximum global.`, r`Q''(K) = -4 < 0`],
            [r`On revient à $L$, puis à la production.`, r`L = 60 - 2 \times 15 = 30 \qquad Q(15\,;30) = 450`],
          ],
          visuel: carte(produit, [0, 30], [0, 60], { x: 5 }, { axes: ['K', 'L'], contrainte: K => 60 - 2 * K, reperes: [{ x: 15, y: 30, nom: '(15 ; 30)' }],
            lecture: ({ x, y, z }) => r`$K = ${d1(x)}$, $L = 60 - 2K = ${d1(y)}$ : $Q = KL \approx ${d1(z)}$<small>${Math.abs(x - 15) < .35 ? r`Maximum : $Q(15\,;30) = 450$.` : r`Dépense : $4K + 2L = 120$ €, toujours.`}</small>` }) },
        { titre: 'Les limites de la substitution',
          texte: r`<p>La substitution marche bien quand la contrainte est une droite. Mais :</p>
            <ul><li>il faut pouvoir isoler une variable. Avec $x^3 + y^3 + xy = 1$, c'est impossible ;</li>
            <li>elle cache le sens économique de la contrainte (on verra que $\lambda$ en a un).</li></ul>
            <p class="idee">La méthode des <b>multiplicateurs de Lagrange</b> fonctionne dans tous les cas et traite $x$ et $y$ de la même façon. C'est la notion suivante.</p>
            <div class="piege"><b>Piège.</b> Sous contrainte, on ne cherche <b>jamais</b> le point critique de $f$ toute seule. Pour $f = xy$, $f'_x = y$ et $f'_y = x$ s'annulent en $(0\,;0)$, qui ne respecte même pas $x + y = 10$.</div>` },
        { titre: 'À toi',
          question: { enonce: r`La contrainte $2x + 4y = 80$ donne :`, choix: [r`$y = 80 - 2x$`, r`$y = 20 - 0{,}5x$`, r`$y = 20 - 2x$`], bonne: 1,
            pourquoi: [r`Tu as passé $2x$ à droite mais oublié de diviser par 4 : $4y = 80 - 2x$, pas $y$.`,
              r`$4y = 80 - 2x$, puis on divise tout par 4 : $y = 20 - 0{,}5x$.`,
              r`Tu as divisé 80 par 4 mais pas $2x$. Il faut diviser <b>tous</b> les termes : $\dfrac{2x}{4} = 0{,}5x$.`] } },
      ],
      formules: [
        { tex: r`g(x,y) = 0 \;\Rightarrow\; y = \dots \;\Rightarrow\; \varphi(x) = f(x, y(x))`, quand: 'Substitution : isoler une variable dans la contrainte, remplacer, optimiser à une variable.', mots: 'substitution contrainte une variable' },
        { tex: r`\varphi'(x) = 0 \quad\text{puis}\quad \varphi'' < 0 \Rightarrow \text{max} \qquad \varphi'' > 0 \Rightarrow \text{min}`, quand: 'Trouver puis classer le candidat après substitution.', mots: 'dérivée seconde concave convexe maximum minimum' },
        { tex: r`\max\; xy \;\text{ sous }\; x + y = 10 \;:\; x = y = 5,\; xy = 25`, quand: 'Exemple 7.5 du cours, à savoir refaire.', mots: 'exemple produit somme' },
      ],
      cartes: [
        { recto: r`Les étapes de la substitution ?`, verso: r`Isoler $y$ dans la contrainte, remplacer dans $f$, résoudre $\varphi'(x) = 0$, vérifier avec $\varphi''$, revenir à $y$.` },
        { recto: r`Maximum de $xy$ sous $x + y = 10$ ?`, verso: r`$25$, atteint en $(5\,;5)$.` },
        { recto: r`Quand la substitution ne marche-t-elle pas ?`, verso: r`Quand on ne peut pas isoler une variable dans la contrainte, par exemple $x^3 + y^3 + xy = 1$.` },
        { recto: r`Sous contrainte, faut-il résoudre $f'_x = 0$ et $f'_y = 0$ ?`, verso: r`Non. Ce sont les points critiques sans contrainte. Ils ne respectent pas la contrainte en général.` },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'lagrangien', nom: 'Le lagrangien',
      etapes: [
        { titre: 'Une inconnue de plus : λ',
          texte: r`<p class="idee">Au lieu d'éliminer une variable, on garde $x$ et $y$ et on ajoute une troisième inconnue, $\lambda$ (« lambda »), le <b>multiplicateur de Lagrange</b>.</p>
            <div class="regle">$$F(x,y,\lambda) = f(x,y) + \lambda\,g(x,y)$$</div>
            <ul><li>$f$ est la <b>fonction objectif</b> : ce qu'on veut rendre maximal ou minimal.</li>
            <li>$g(x,y) = 0$ est la <b>contrainte</b>, écrite avec tout du même côté.</li>
            <li>$F$ s'appelle le <b>lagrangien</b>.</li></ul>
            <p>Exemple : la contrainte $2x + 4y = 80$ s'écrit $2x + 4y - 80 = 0$. Donc $g(x,y) = 2x + 4y - 80$, et pour $f = xy$ : $F = xy + \lambda(2x + 4y - 80)$.</p>
            <div class="piege"><b>Piège.</b> Garde la convention du cours : un signe <b>+</b> devant $\lambda$, et $g$ = membre de gauche moins la constante. Avec une autre convention, le point trouvé serait le même mais $\lambda$ changerait de signe.</div>` },
        { titre: 'Le système (S)',
          texte: r`<p class="idee">On annule les trois dérivées partielles de $F$ : par rapport à $x$, à $y$ et à $\lambda$.</p>
            <div class="regle">$$(S)\quad \begin{cases} f'_x(x,y) + \lambda\,g'_x(x,y) = 0 \\ f'_y(x,y) + \lambda\,g'_y(x,y) = 0 \\ g(x,y) = 0 \end{cases}$$</div>
            <p>La troisième équation, $F'_\lambda = 0$, est tout simplement la contrainte : dériver $\lambda\,g$ par rapport à $\lambda$ donne $g$.</p>
            <p><b>Proposition 7.4.</b> Si $f$ a un extremum sous la contrainte en $(x_0\,;y_0)$, alors il existe un $\lambda_0$ tel que $(x_0\,;y_0\,;\lambda_0)$ vérifie $(S)$.</p>
            <p class="note">Les solutions de $(S)$ sont les points critiques du problème sous contrainte. Ce sont des candidats : il restera à dire si c'est un maximum ou un minimum.</p>` },
        { titre: 'La méthode en 4 étapes',
          texte: r`<p class="idee">La « méthode à retenir » du cours.</p>
            <ol><li><b>Former le lagrangien.</b> Écris la contrainte sous la forme $g(x,y) = 0$, puis $F = f + \lambda g$.</li>
            <li><b>Résoudre $(S)$.</b></li>
            <li><b>Classer</b> chaque point critique : hessien bordé (notion suivante), ou comparaison directe des valeurs.</li>
            <li><b>Interpréter</b> le multiplicateur (dernière notion).</li></ol>
            <p>Pour résoudre $(S)$, une recette qui marche presque toujours :</p>
            <ol><li>avec les deux premières équations, exprime $x$ et $y$ en fonction de $\lambda$ ;</li>
            <li>remplace dans la contrainte : il ne reste que $\lambda$ ;</li>
            <li>trouve $\lambda$, puis reviens à $x$ et $y$.</li></ol>` },
        { titre: "Exemple résolu : maximiser l'utilité",
          texte: r`<p>Un consommateur achète $x$ et $y$ unités de deux biens aux prix de 2 € et 4 €, avec un budget de 80 €. Maximiser $U(x,y) = xy$ sous la contrainte $2x + 4y = 80$ (Exemple 7.6).</p>`,
          lignes: [
            [r`<b>Étape 1.</b> On met la contrainte sous la forme $g = 0$.`, r`g(x,y) = 2x + 4y - 80`],
            [r`On forme le lagrangien.`, r`F(x,y,\lambda) = xy + \lambda(2x + 4y - 80)`],
            [r`<b>Étape 2.</b> $F'_x = 0$ : $xy$ donne $y$, et $\lambda \times 2x$ donne $2\lambda$.`, r`y + 2\lambda = 0`],
            [r`$F'_y = 0$ : $xy$ donne $x$, et $\lambda \times 4y$ donne $4\lambda$.`, r`x + 4\lambda = 0`],
            [r`$F'_\lambda = 0$ : c'est la contrainte.`, r`2x + 4y = 80`],
            [r`On exprime $x$ et $y$ en fonction de $\lambda$.`, r`x = -4\lambda \qquad y = -2\lambda`],
            [r`On remplace dans la contrainte.`, r`2(-4\lambda) + 4(-2\lambda) = 80 \iff -16\lambda = 80 \iff \lambda = -5`],
            [r`On revient à $x$ et $y$, puis à l'utilité.`, r`x = 20 \qquad y = 10 \qquad U(20\,;10) = 200`],
          ],
          visuel: vueUtilite() },
        { titre: 'Exemple résolu : lire le graphique, puis calculer',
          texte: r`<p>Maximiser $f(x,y) = xy$ sous la contrainte $x + 2y = 8$, avec $x, y \ge 0$ (Lab 7, exercice 4). Sur la figure : la droite bleue est la contrainte, les courbes grises sont les courbes de niveau $xy = k$ pour $k = 2, 4, 6, 8, 10$, de bas en haut.</p>`,
          lignes: [
            [r`<b>Lecture.</b> Les courbes $k = 2$, $4$ et $6$ coupent la droite en deux points. La courbe $k = 8$ la touche en un seul point, vers $(4\,;2)$ : elle est tangente. La courbe $k = 10$ ne la touche pas.`, ''],
            [r`Donc la plus grande valeur de $f$ sur la droite est 8. La valeur 10 est impossible sous cette contrainte.`, r`f_{\max} = 8`],
            [r`<b>Calcul.</b> On forme le lagrangien.`, r`g(x,y) = x + 2y - 8 \qquad F = xy + \lambda(x + 2y - 8)`],
            [r`On écrit $(S)$.`, r`y + \lambda = 0 \qquad x + 2\lambda = 0 \qquad x + 2y = 8`],
            [r`$x = -2\lambda$ et $y = -\lambda$, qu'on remplace dans la contrainte.`, r`-2\lambda - 2\lambda = 8 \iff \lambda = -2`],
            [r`On retrouve la lecture graphique.`, r`x = 4 \qquad y = 2 \qquad f(4\,;2) = 8 \;\checkmark`],
          ],
          visuel: figLab4 },
        { titre: 'Exemple résolu : minimiser un coût',
          texte: r`<p>Une entreprise doit utiliser $K$ unités de capital et $L$ unités de travail telles que $KL = 36$ ($K, L > 0$). Le capital coûte 3 € l'unité, le travail 12 €. Minimiser $C(K,L) = 3K + 12L$ (Exemple 7.7).</p>`,
          lignes: [
            [r`Contrainte sous la forme $g = 0$, puis lagrangien.`, r`g(K,L) = KL - 36 \qquad F = 3K + 12L + \lambda(KL - 36)`],
            [r`$F'_K = 0$ : $3K$ donne 3, et $\lambda KL$ dérivé par rapport à $K$ donne $\lambda L$.`, r`3 + \lambda L = 0`],
            [r`$F'_L = 0$ : de la même façon.`, r`12 + \lambda K = 0`],
            [r`$F'_\lambda = 0$ : la contrainte.`, r`KL = 36`],
            [r`On exprime $L$ et $K$ en fonction de $\lambda$.`, r`L = -\dfrac{3}{\lambda} \qquad K = -\dfrac{12}{\lambda}`],
            [r`On remplace dans la contrainte.`, r`KL = \dfrac{36}{\lambda^2} = 36 \iff \lambda^2 = 1 \iff \lambda = 1 \text{ ou } \lambda = -1`],
            [r`Deux valeurs possibles : on choisit avec le bon sens. Avec $\lambda = 1$, on aurait $K = -12$, impossible. Donc $\lambda = -1$.`, r`\lambda = -1 \qquad K = 12 \qquad L = 3`],
            [r`Le coût en ce point.`, r`C(12\,;3) = 36 + 36 = 72 \text{ €}`],
          ],
          visuel: vueCout() },
        { titre: 'À toi',
          question: { enonce: r`Pour optimiser $f(x,y)$ sous la contrainte $g(x,y) = 0$, le lagrangien est :`, choix: [r`$F = f \times g$`, r`$F = f'_x + \lambda\,g'_x$`, r`$F = f + \lambda\,g$`], bonne: 2,
            pourquoi: [r`On ne multiplie pas $f$ par $g$. On <b>ajoute</b> à $f$ la contrainte multipliée par $\lambda$ : $F = f + \lambda g$.`,
              r`$f'_x + \lambda g'_x$ est le membre de gauche de la première équation de $(S)$, pas le lagrangien. Le lagrangien se forme avant de dériver.`,
              r`C'est la Définition 7.4 : $F(x,y,\lambda) = f(x,y) + \lambda\,g(x,y)$.`] } },
      ],
      formules: [
        { tex: r`F(x,y,\lambda) = f(x,y) + \lambda\,g(x,y)`, quand: 'Lagrangien, pour optimiser f sous la contrainte g(x, y) = 0.', mots: 'lagrangien Lagrange multiplicateur contrainte lambda' },
        { tex: r`(S)\; \begin{cases} f'_x + \lambda\,g'_x = 0 \\ f'_y + \lambda\,g'_y = 0 \\ g(x,y) = 0 \end{cases}`, quand: 'Système à résoudre : ses solutions sont les points critiques sous contrainte.', mots: 'système S Lagrange condition nécessaire' },
        { tex: r`ax + by = m \;\Rightarrow\; g(x,y) = ax + by - m`, quand: 'Écrire la contrainte sous la forme g = 0 avant de former F.', mots: 'contrainte budget forme g' },
      ],
      cartes: [
        { recto: r`Formule du lagrangien ?`, verso: r`$F(x,y,\lambda) = f(x,y) + \lambda\,g(x,y)$, avec la contrainte écrite $g(x,y) = 0$.` },
        { recto: r`Quelles sont les trois équations de $(S)$ ?`, verso: r`$f'_x + \lambda g'_x = 0$, $f'_y + \lambda g'_y = 0$ et $g(x,y) = 0$.` },
        { recto: r`Budget $2x + 4y = 80$ : que vaut $g(x,y)$ ?`, verso: r`$g(x,y) = 2x + 4y - 80$` },
        { recto: r`Comment résoudre $(S)$ en pratique ?`, verso: r`Exprimer $x$ et $y$ en fonction de $\lambda$, remplacer dans la contrainte, trouver $\lambda$, revenir à $x$ et $y$.` },
        { recto: r`$(S)$ donne $\lambda = 1$ ou $\lambda = -1$ : comment choisir ?`, verso: r`Avec les conditions de l'énoncé, par exemple $K, L > 0$.` },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'borde', nom: 'Le hessien bordé',
      etapes: [
        { titre: 'Maximum ou minimum ? Le test H ne marche plus',
          texte: r`<p class="idee">$(S)$ donne des candidats. Pour savoir si c'est un maximum ou un minimum <b>sous la contrainte</b>, il faut un test adapté : le <b>hessien bordé</b>, noté $\Delta$.</p>
            <div class="piege"><b>Piège.</b> Appliquer le test sans contrainte (le nombre $H$) au lagrangien n'est <b>pas valable</b>. Pour $f = xy$ sous $x + y = 10$, on trouverait $H = 0 \times 0 - 1^2 = -1 < 0$, donc « point-selle ». Pourtant $(5\,;5)$ est bien un maximum sur la droite.</div>
            <p>La raison : sous contrainte, on ne se déplace pas dans toutes les directions, seulement le long de la contrainte. Le test $H$ regarde toutes les directions, il est trop sévère.</p>`,
          visuel: vueSomme10() },
        { titre: 'La définition de Δ',
          texte: r`<p>Soit $N_0 = (x_0\,;y_0\,;\lambda_0)$ une solution de $(S)$. On pose :</p>
            <div class="regle">$$\Delta(N_0) = \begin{vmatrix} 0 & g'_x & g'_y \\ g'_x & F''_{x^2} & F''_{xy} \\ g'_y & F''_{xy} & F''_{y^2} \end{vmatrix}$$</div>
            <ul><li><b>Le bord</b> (première ligne et première colonne) : $0$, puis les dérivées premières de la contrainte, $g'_x$ et $g'_y$.</li>
            <li><b>Le carré en bas à droite</b> : les dérivées secondes de $F$, le lagrangien. Pas celles de $f$.</li>
            <li>Tout est calculé au point $N_0$.</li></ul>
            <p>Exemple 7.6 : $g = 2x + 4y - 80$ donne $g'_x = 2$ et $g'_y = 4$. Et $F = xy + \lambda(2x + 4y - 80)$ donne $F''_{x^2} = 0$, $F''_{y^2} = 0$, $F''_{xy} = 1$.</p>
            $$\Delta = \begin{vmatrix} 0 & 2 & 4 \\ 2 & 0 & 1 \\ 4 & 1 & 0 \end{vmatrix}$$` },
        { titre: 'Calculer un déterminant 3 × 3',
          texte: r`<p class="idee">On développe selon la première ligne. Comme elle commence par 0, il ne reste que deux morceaux.</p>
            <div class="regle">$$\begin{vmatrix} 0 & a & b \\ a & p & q \\ b & q & s \end{vmatrix} = -a\,(a\,s - q\,b) + b\,(a\,q - p\,b)$$</div>
            <p>En développant, on obtient un raccourci : $\Delta = 2abq - a^2 s - b^2 p$, c'est-à-dire</p>
            $$\Delta = 2\,g'_x\,g'_y\,F''_{xy} - (g'_x)^2\,F''_{y^2} - (g'_y)^2\,F''_{x^2}$$
            <p>Très souvent $F''_{x^2} = F''_{y^2} = 0$ (c'est le cas dans tous les exemples du cours). Il reste alors $\Delta = 2\,g'_x\,g'_y\,F''_{xy}$.</p>
            <p class="note">Ce raccourci n'est pas écrit dans le cours : c'est le même déterminant, développé une fois pour toutes.</p>`,
          lignes: [
            [r`Essai sur le déterminant de la remarque du cours ($f = xy$ sous $x + y = 10$) : $a = 1$, $b = 1$, $p = 0$, $q = 1$, $s = 0$.`, r`\begin{vmatrix} 0 & 1 & 1 \\ 1 & 0 & 1 \\ 1 & 1 & 0 \end{vmatrix} = -1 \times (1 \times 0 - 1 \times 1) + 1 \times (1 \times 1 - 0 \times 1)`],
            [r`On termine le calcul.`, r`= -1 \times (-1) + 1 \times 1 = 2`],
            [r`Avec le raccourci, on retrouve la même valeur.`, r`2 \times 1 \times 1 \times 1 - 0 - 0 = 2 \;\checkmark`],
          ] },
        { titre: 'La règle : Proposition 7.5',
          texte: r`<div class="regle">$$\begin{array}{ll} \Delta > 0 & \text{maximum local (strict) sous la contrainte} \\ \Delta < 0 & \text{minimum local (strict) sous la contrainte} \\ \Delta = 0 & \text{on ne peut pas conclure} \end{array}$$</div>
            <div class="piege"><b>Piège.</b> Le sens surprend. Dans le test sans contrainte, « positif » ($f''_{x^2} > 0$) allait avec <b>minimum</b>. Ici $\Delta > 0$ va avec <b>maximum</b>.</div>
            <p>Pour ne pas te tromper, garde un exemple en tête : utilité $xy$ sous un budget, on cherche un maximum et $\Delta = 16 > 0$.</p>
            <p class="note">Sur le graphique, le point glisse sur la droite de budget : l'utilité monte, passe par un maximum, redescend.</p>`,
          visuel: vueUtilite() },
        { titre: "Exemple résolu : la nature du point pour l'utilité",
          texte: r`<p>Suite de l'Exemple 7.6 : $U = xy$ sous $2x + 4y = 80$. On a trouvé $x = 20$, $y = 10$, $\lambda = -5$.</p>`,
          lignes: [
            [r`Le bord : les dérivées de $g = 2x + 4y - 80$.`, r`g'_x = 2 \qquad g'_y = 4`],
            [r`Les dérivées secondes de $F$. On part de $F'_x = y + 2\lambda$ et $F'_y = x + 4\lambda$.`, r`F''_{x^2} = 0 \qquad F''_{y^2} = 0 \qquad F''_{xy} = 1`],
            [r`On remplit le déterminant.`, r`\Delta = \begin{vmatrix} 0 & 2 & 4 \\ 2 & 0 & 1 \\ 4 & 1 & 0 \end{vmatrix}`],
            [r`On développe selon la première ligne.`, r`\Delta = -2\,(2 \times 0 - 1 \times 4) + 4\,(2 \times 1 - 0 \times 4) = 8 + 8 = 16`],
            [r`$\Delta = 16 > 0$ : maximum local sous la contrainte.`, r`U(20\,;10) = 200`],
            [r`Et il est global : sur le segment de budget ($x, y \ge 0$), $U$ vaut 0 aux deux extrémités $(0\,;20)$ et $(40\,;0)$, et $(20\,;10)$ est le seul point critique (Proposition 7.3).`, ''],
          ],
          visuel: vueUtilite({ point: { x: 20 } }) },
        { titre: 'Exemple résolu : la nature du point pour le coût',
          texte: r`<p>Suite de l'Exemple 7.7 : $C = 3K + 12L$ sous $KL = 36$. On a trouvé $K = 12$, $L = 3$, $\lambda = -1$.</p>
            <div class="piege"><b>Piège.</b> Ici la contrainte contient le produit $KL$. Elle compte donc dans les dérivées secondes de $F$ : $F''_{KL} = \lambda$, pas 0 ni 1.</div>`,
          lignes: [
            [r`Le bord : les dérivées de $g = KL - 36$, calculées au point $(12\,;3)$.`, r`g'_K = L = 3 \qquad g'_L = K = 12`],
            [r`Les dérivées secondes de $F = 3K + 12L + \lambda(KL - 36)$. On part de $F'_K = 3 + \lambda L$ et $F'_L = 12 + \lambda K$.`, r`F''_{KK} = 0 \qquad F''_{LL} = 0 \qquad F''_{KL} = \lambda = -1`],
            [r`On remplit le déterminant.`, r`\Delta = \begin{vmatrix} 0 & 3 & 12 \\ 3 & 0 & -1 \\ 12 & -1 & 0 \end{vmatrix}`],
            [r`On développe selon la première ligne.`, r`\Delta = -3\,\big(3 \times 0 - (-1) \times 12\big) + 12\,\big(3 \times (-1) - 0 \times 12\big) = -36 - 36 = -72`],
            [r`$\Delta = -72 < 0$ : minimum local sous la contrainte.`, r`C(12\,;3) = 72 \text{ €}`],
            [r`Et il est global : sur $KL = 36$, on a $L = \dfrac{36}{K}$, donc le coût s'écrit avec $K$ seul. Il part vers $+\infty$ quand $K \to 0$ et quand $K \to +\infty$.`, r`C = 3K + \dfrac{432}{K}`],
          ],
          visuel: { type: 'courbe', x: [2, 40], y: [0, 260], axes: ['K', 'coût (€)'],
            courbes: [{ f: K => 3 * K + 432 / K, nom: 'C = 3K + 432/K', nomEn: .98 }],
            point: { x: 5, tangente: true }, reperes: [{ x: 12, y: 72, nom: 'minimum : 72 €' }],
            lecture: ({ x, y }) => r`$K = ${d1(x)}$, $L = \dfrac{36}{K} \approx ${d1(36 / x)}$ : coût $\approx ${d1(y)}$ €<small>Peu de capital : il faut beaucoup de travail, cher. Trop de capital : cher aussi. Le creux est en $K = 12$.</small>` } },
        { titre: 'À toi',
          question: { enonce: r`Si le hessien bordé vérifie $\Delta < 0$ en un point critique du lagrangien, alors $f$ présente sous la contrainte :`, choix: ['un maximum local', 'un minimum local', 'aucune conclusion'], bonne: 1,
            pourquoi: [r`C'est l'inverse : le maximum correspond à $\Delta > 0$ (exemple de l'utilité, $\Delta = 16$).`,
              r`$\Delta < 0$ : minimum local strict sous la contrainte (exemple du coût, $\Delta = -72$).`,
              r`On ne peut pas conclure seulement quand $\Delta = 0$. Ici $\Delta < 0$ : c'est un minimum local.`] } },
      ],
      formules: [
        { tex: r`\Delta = \begin{vmatrix} 0 & g'_x & g'_y \\ g'_x & F''_{x^2} & F''_{xy} \\ g'_y & F''_{xy} & F''_{y^2} \end{vmatrix}`, quand: 'Hessien bordé, calculé en une solution de (S). Les dérivées secondes sont celles du lagrangien F.', mots: 'hessien bordé delta déterminant second ordre contrainte' },
        { tex: r`\Delta > 0 \Rightarrow \text{maximum local} \qquad \Delta < 0 \Rightarrow \text{minimum local} \qquad \Delta = 0 \Rightarrow \text{pas de conclusion}`, quand: 'Proposition 7.5 : nature d\'un point critique sous contrainte.', mots: 'hessien bordé delta maximum minimum' },
        { tex: r`\Delta = 2\,g'_x\,g'_y\,F''_{xy} - (g'_x)^2\,F''_{y^2} - (g'_y)^2\,F''_{x^2}`, quand: 'Le même déterminant, développé (raccourci de calcul).', mots: 'déterminant développé raccourci delta' },
      ],
      cartes: [
        { recto: r`$\Delta > 0$ : quelle nature ?`, verso: r`Maximum local (strict) sous la contrainte.` },
        { recto: r`$\Delta < 0$ : quelle nature ?`, verso: r`Minimum local (strict) sous la contrainte.` },
        { recto: r`Que met-on sur le bord du hessien bordé ?`, verso: r`$0$, puis $g'_x$ et $g'_y$ : les dérivées premières de la contrainte.` },
        { recto: r`Dans $\Delta$, les dérivées secondes sont celles de quelle fonction ?`, verso: r`Du lagrangien $F$, pas de $f$.` },
        { recto: r`Peut-on appliquer le test $H$ au lagrangien ?`, verso: r`Non. Pour $xy$ sous $x + y = 10$ il annoncerait un point-selle alors que $(5\,;5)$ est un maximum.` },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'interpretation', nom: 'Interpréter la solution',
      etapes: [
        { titre: 'Sur le dessin : la tangence',
          texte: r`<p class="idee">À l'optimum, la contrainte ne traverse pas la courbe de niveau de $f$ : elle la frôle. Les deux courbes sont <b>tangentes</b>.</p>
            <div class="regle">$$\nabla f(x_0\,;y_0) = -\lambda_0\,\nabla g(x_0\,;y_0)$$</div>
            <p>C'est ce que disent les deux premières équations de $(S)$ : $f'_x = -\lambda\,g'_x$ et $f'_y = -\lambda\,g'_y$. Les gradients de $f$ et de $g$ sont <b>parallèles</b> : l'un est un multiple de l'autre.</p>
            <p>Un gradient est perpendiculaire à sa courbe de niveau. Deux gradients parallèles, ce sont donc deux courbes tangentes.</p>
            <p>Illustration du cours, $xy$ sous $x + y = 10$ : la courbe $xy = 16$ coupe la droite, $xy = 25$ lui est tangente en $(5\,;5)$, $xy = 36$ ne l'atteint pas. La plus grande valeur possible est 25.</p>`,
          visuel: vueSomme10({ lecture: ({ x, y, z }) => r`$\nabla f = (y\,;x) = (${d1(y)}\,;${d1(x)})$ et $\nabla g = (1\,;1)$<small>${Math.abs(x - 5) < .12 ? r`Parallèles : $\nabla f = 5\,\nabla g$. Tu es à l'optimum, $xy = 25$.` : r`Pas parallèles ($xy \approx ${d1(z)}$) : la droite traverse la bande de couleur, on peut encore faire mieux.`}</small>` }) },
        { titre: 'Exemple résolu : vérifier que les gradients sont parallèles',
          lignes: [
            [r`Lab, exercice 4 : $f = xy$ sous $x + 2y = 8$, optimum en $(4\,;2)$ avec $\lambda = -2$. Gradient de $f$ en ce point.`, r`\nabla f = (y\,;x) = (2\,;4)`],
            [r`Gradient de la contrainte $g = x + 2y - 8$.`, r`\nabla g = (1\,;2)`],
            [r`L'un est le double de l'autre : ils sont parallèles. Et le coefficient 2 est bien $-\lambda$.`, r`\nabla f = 2\,\nabla g = -\lambda\,\nabla g \;\checkmark`],
            [r`Cours, exercice 4 : $C = 2x + 8y$ sous $xy = 16$, optimum en $(8\,;2)$ avec $\lambda = -1$.`, r`\nabla C = (2\,;8) \qquad \nabla g = (y\,;x) = (2\,;8)`],
            [r`Ici $-\lambda = 1$ : les deux gradients sont même égaux.`, r`\nabla C = 1 \times \nabla g = -\lambda\,\nabla g \;\checkmark`],
            [r`<b>Piège.</b> Parallèles ne veut pas dire égaux. $\nabla f$ et $\nabla g$ ne sont égaux que dans le cas particulier $\lambda = -1$.`, ''],
          ],
          visuel: figLab4 },
        { titre: 'Le TMS est égal au rapport des prix',
          texte: r`<p>Consommateur : $f = U$ et $g = p_x\,x + p_y\,y - m$ (prix $p_x$ et $p_y$, budget $m$). Les deux premières équations de $(S)$ donnent $U'_x = -\lambda\,p_x$ et $U'_y = -\lambda\,p_y$. On divise l'une par l'autre :</p>
            <div class="regle">$$\dfrac{U'_x}{U'_y} = \dfrac{p_x}{p_y}$$</div>
            <p class="idee">À l'optimum, le <b>taux marginal de substitution</b> (TMS) $\dfrac{U'_x}{U'_y}$ est égal au <b>rapport des prix</b>. La courbe d'indifférence est tangente à la droite de budget.</p>
            <p>Vérification sur l'Exemple 7.6 : $U'_x = y = 10$, $U'_y = x = 20$, donc $\dfrac{U'_x}{U'_y} = \dfrac{10}{20} = \dfrac{1}{2}$, et $\dfrac{p_x}{p_y} = \dfrac{2}{4} = \dfrac{1}{2}$.</p>
            <p>Sur le Lab (prix 3 € et 5 €, optimum $(25\,;15)$) : $\dfrac{U'_x}{U'_y} = \dfrac{15}{25} = \dfrac{3}{5}$.</p>` },
        { titre: 'Le sens de −λ : ce que rapporte un euro de plus',
          texte: r`<p class="idee">Avec la convention $F = f + \lambda g$, le nombre $-\lambda$ dit de combien l'optimum change quand la contrainte se desserre d'une unité.</p>
            <p>Exemple 7.6 : $\lambda = -5$, donc $-\lambda = 5$. C'est l'<b>utilité marginale du revenu</b> : un euro de budget en plus augmente l'utilité maximale d'environ 5.</p>
            <p>Vérification du cours : avec un budget $m$, l'optimum est $x = \dfrac{m}{4}$, $y = \dfrac{m}{8}$, donc $U^*(m) = \dfrac{m^2}{32}$. Sa dérivée est $\dfrac{m}{16}$, et pour $m = 80$ :</p>
            <div class="regle">$$\dfrac{dU^*}{dm}(80) = \dfrac{80}{16} = 5 = -\lambda$$</div>
            <p class="note">Passe le budget de 80 à 81 avec le curseur : l'utilité maximale passe de 200 à environ 205.</p>`,
          visuel: carte(produit, [0, 60], [0, 30], { x: 20 }, {
            params: [{ id: 'm', nom: 'budget $m$', min: 40, max: 120, pas: 1, val: 80, unite: ' €' }],
            contrainte: (x, p) => Math.max(0, (p.m - 2 * x) / 4),
            reperes: p => [{ x: p.m / 4, y: p.m / 8, nom: 'optimum' }],
            lecture: ({ p }) => r`Budget ${p.m} € : $U^* = \dfrac{m^2}{32} \approx ${d2(p.m * p.m / 32)}$, atteint en $${pt(p.m / 4, p.m / 8)}$<small>$-\lambda = \dfrac{m}{16} \approx ${d2(p.m / 16)}$ : ce que rapporte environ un euro de budget en plus.</small>` }) },
        { titre: 'Exemple résolu : estimer avec −λ',
          texte: r`<p>Lab, exercice 5 : $U = xy$ sous $3x + 5y = 150$. La solution est $x = 25$, $y = 15$, $U = 375$, avec $\lambda = -5$. Estimer l'utilité maximale si le budget passe à 151 €.</p>`,
          lignes: [
            [r`On lit l'utilité marginale du revenu.`, r`-\lambda = 5`],
            [r`Un euro de plus rapporte environ $-\lambda$.`, r`U^*(151) \approx 375 + 5 \times 1 = 380`],
            [r`Valeur exacte : l'énoncé donne l'optimum $x = \dfrac{m}{6}$, $y = \dfrac{m}{10}$ pour un budget $m$.`, r`U^*(151) = \dfrac{151}{6} \times \dfrac{151}{10} = \dfrac{22\,801}{60} \approx 380{,}02`],
            [r`L'écart n'est que de 0,02 : l'estimation par $-\lambda$ est excellente.`, r`380 \approx 380{,}02 \;\checkmark`],
          ],
          visuel: false },
        { titre: 'Exemple résolu : un coût, de bout en bout',
          texte: r`<p>Pour fabriquer 24 unités, il faut $KL = 24$ ($K, L > 0$). Le capital coûte 6 € l'unité, le travail 4 € : $C(K,L) = 6K + 4L$ (Lab 7, exercice 6).</p>`,
          lignes: [
            [r`<b>Étape 1.</b> Le lagrangien.`, r`g(K,L) = KL - 24 \qquad F = 6K + 4L + \lambda(KL - 24)`],
            [r`<b>Étape 2.</b> Le système $(S)$.`, r`6 + \lambda L = 0 \qquad 4 + \lambda K = 0 \qquad KL = 24`],
            [r`On exprime $L$ et $K$ avec $\lambda$, puis on remplace dans la contrainte.`, r`L = -\dfrac{6}{\lambda} \quad K = -\dfrac{4}{\lambda} \qquad \dfrac{24}{\lambda^2} = 24 \iff \lambda = \pm 1`],
            [r`$K$ et $L$ doivent être positifs : seul $\lambda = -1$ convient.`, r`\lambda = -1 \qquad K = 4 \qquad L = 6 \qquad C(4\,;6) = 24 + 24 = 48 \text{ €}`],
            [r`<b>Étape 3.</b> Hessien bordé : $g'_K = L = 6$, $g'_L = K = 4$, $F''_{KK} = F''_{LL} = 0$, $F''_{KL} = \lambda = -1$.`, r`\Delta = 2 \times 6 \times 4 \times (-1) = -48 < 0 \;:\; \text{minimum}`],
            [r`Ce minimum est global : avec $L = \dfrac{24}{K}$, le coût part vers $+\infty$ aux deux bouts.`, r`C = 6K + \dfrac{96}{K}`],
            [r`<b>Étape 4.</b> $-\lambda = 1$ : produire une unité de plus coûte environ 1 € de plus.`, r`C^*(25) \approx 48 + 1 = 49 \text{ €}`],
            [r`Valeur exacte avec la formule admise $C^*(Q) = 12\sqrt{\dfrac{2Q}{3}}$.`, r`C^*(25) = 12\sqrt{\dfrac{50}{3}} \approx 48{,}99 \text{ €}`],
          ],
          visuel: carte((K, L) => 6 * K + 4 * L, [1, 12], [0, 16], { x: 2 }, { axes: ['K', 'L'],
            params: [{ id: 'Q', nom: 'production $Q$', min: 12, max: 48, pas: 1, val: 24 }],
            contrainte: (K, p) => p.Q / K,
            reperes: p => [{ x: Math.sqrt(2 * p.Q / 3), y: 1.5 * Math.sqrt(2 * p.Q / 3), nom: 'optimum' }],
            lecture: ({ p }) => r`Pour $Q = ${p.Q}$ : coût minimal $C^* = 12\sqrt{\dfrac{2Q}{3}} \approx ${d2(12 * Math.sqrt(2 * p.Q / 3))}$ €<small>$-\lambda \approx ${d2(4 / Math.sqrt(2 * p.Q / 3))}$ : le coût d'une unité produite en plus, environ.</small>` }) },
        { titre: 'À toi',
          question: { enonce: r`À l'optimum sous contrainte, les gradients $\nabla f$ et $\nabla g$ sont :`, choix: ['parallèles', 'orthogonaux', 'égaux'], bonne: 0,
            pourquoi: [r`$\nabla f = -\lambda\,\nabla g$ : l'un est un multiple de l'autre. C'est ce qui rend la courbe de niveau tangente à la contrainte.`,
              r`Orthogonal, c'est la position d'un gradient par rapport à <b>sa propre</b> courbe de niveau. Entre eux, $\nabla f$ et $\nabla g$ sont parallèles.`,
              r`Égaux seulement si $\lambda = -1$. En général $\nabla f = -\lambda\,\nabla g$ : même direction, pas forcément même longueur.`] } },
      ],
      formules: [
        { tex: r`\nabla f(x_0\,;y_0) = -\lambda_0\,\nabla g(x_0\,;y_0)`, quand: 'À l\'optimum sous contrainte : gradients parallèles, courbe de niveau tangente à la contrainte.', mots: 'gradient parallèle tangence courbe de niveau optimum' },
        { tex: r`\dfrac{U'_x}{U'_y} = \dfrac{p_x}{p_y}`, quand: 'À l\'optimum du consommateur : TMS égal au rapport des prix.', mots: 'TMS taux marginal substitution rapport prix utilité' },
        { tex: r`\dfrac{dU^*}{dm} = -\lambda`, quand: 'Avec F = f + λg : −λ est la valeur marginale de la contrainte (utilité marginale du revenu, coût d\'une unité de plus).', mots: 'lambda multiplicateur interprétation utilité marginale revenu' },
      ],
      cartes: [
        { recto: r`À l'optimum sous contrainte, que dire de $\nabla f$ et $\nabla g$ ?`, verso: r`Ils sont parallèles : $\nabla f = -\lambda\,\nabla g$.` },
        { recto: r`Que vaut le TMS à l'optimum du consommateur ?`, verso: r`Le rapport des prix : $\dfrac{U'_x}{U'_y} = \dfrac{p_x}{p_y}$.` },
        { recto: r`Avec $F = f + \lambda g$, que représente $-\lambda$ pour un consommateur ?`, verso: r`L'utilité marginale du revenu : ce que rapporte environ un euro de budget en plus.` },
        { recto: r`$U^* = 375$ et $\lambda = -5$. Utilité maximale avec 1 € de plus ?`, verso: r`Environ $375 + 5 = 380$.` },
        { recto: r`Sur le graphique, comment reconnaît-on l'optimum sous contrainte ?`, verso: r`La contrainte est tangente à une courbe de niveau de $f$ : elle la touche sans la traverser.` },
      ],
    },
  ],

  /* ==================================================================== */
  questions: [
    // ---------- Points critiques ----------
    { id: 'c1', notion: 'critique', source: 'prof', num: 701, enonce: r`Un point critique de $f$ :`, choix: ['est toujours un extremum', "n'est pas nécessairement un extremum", 'est toujours un point-selle'], bonne: 1,
      pourquoi: [r`Non : $x^2 - y^2$ a un point critique en $(0\,;0)$ qui n'est ni un maximum ni un minimum. Un point critique est seulement un candidat.`, r`Un point critique peut être un minimum, un maximum ou un point-selle.`, r`Non : $(1\,;2)$ est un point critique de $x^2 + y^2 - 2x - 4y + 5$ et c'est un minimum. Le point-selle n'est qu'un des cas possibles.`] },
    { id: 'c2', notion: 'critique', enonce: r`Le point critique de $f(x,y) = x^2 + y^2 - 2x - 4y + 5$ est :`, choix: [r`$(1\,;2)$`, r`$(2\,;4)$`, r`$(-1\,;-2)$`], bonne: 0,
      pourquoi: [r`$2x - 2 = 0$ donne $x = 1$, et $2y - 4 = 0$ donne $y = 2$.`, r`Tu as recopié les coefficients 2 et 4 sans résoudre. $2x - 2 = 0$ donne $x = 1$, et $2y - 4 = 0$ donne $y = 2$.`, r`Erreur de signe : $2x - 2 = 0$ donne $x = +1$, et $2y - 4 = 0$ donne $y = +2$.`],
      correction: [[r`On calcule les dérivées partielles.`, r`f'_x = 2x - 2 \qquad f'_y = 2y - 4`], [r`On annule chacune.`, r`2x - 2 = 0 \iff x = 1 \qquad 2y - 4 = 0 \iff y = 2`]] },
    { id: 'c3', notion: 'critique', enonce: r`Dire que $M_0$ est un point critique de $f$, c'est dire que :`, choix: [r`$f'_x(M_0) = 0$ et $f'_y(M_0) = 0$`, r`$f(M_0) = 0$`, r`$f'_x(M_0) = f'_y(M_0)$`], bonne: 0,
      pourquoi: [r`Les deux dérivées partielles s'annulent en même temps : $\nabla f(M_0) = (0\,;0)$.`, r`Ce n'est pas la valeur de $f$ qui est nulle, ce sont ses deux dérivées partielles.`, r`Il ne suffit pas qu'elles soient égales : elles doivent être <b>nulles</b> toutes les deux.`] },
    { id: 'c4', notion: 'critique', enonce: r`Pour $f(x,y) = x^2 - y^2$, le point critique $(0\,;0)$ est :`, choix: ['un point-selle', 'un minimum local', 'un maximum local'], bonne: 0,
      pourquoi: [r`$f(x,0) = x^2 \ge 0$ mais $f(0,y) = -y^2 \le 0$ : il y a des valeurs au-dessus et au-dessous de $f(0\,;0) = 0$.`, r`C'est vrai le long de l'axe des $x$ seulement. Le long de l'axe des $y$, $f(0,y) = -y^2$ descend sous 0.`, r`C'est vrai le long de l'axe des $y$ seulement. Le long de l'axe des $x$, $f(x,0) = x^2$ monte au-dessus de 0.`] },
    { id: 'c5', notion: 'critique', enonce: r`Le point critique de $f(x,y) = x^2 + xy + y^2 - 3x - 6y$ est :`, choix: [r`$(0\,;3)$`, r`$(1{,}5\,;3)$`, r`$(3\,;0)$`], bonne: 0,
      pourquoi: [r`Le système $2x + y - 3 = 0$, $x + 2y - 6 = 0$ donne $x = 0$ et $y = 3$.`, r`Tu as oublié le terme $xy$ : il ajoute $y$ dans $f'_x$ et $x$ dans $f'_y$. Les équations ne se résolvent plus séparément.`, r`Tu as inversé $x$ et $y$. Vérifie : $f'_x(3\,;0) = 6 + 0 - 3 = 3$, ce n'est pas nul.`],
      correction: [[r`Dérivées premières.`, r`f'_x = 2x + y - 3 \qquad f'_y = x + 2y - 6`], [r`De $f'_x = 0$, on isole $y$.`, r`y = 3 - 2x`], [r`On remplace dans $f'_y = 0$.`, r`x + 2(3 - 2x) - 6 = 0 \iff -3x = 0 \iff x = 0`], [r`On revient à $y$.`, r`y = 3`]] },
    { id: 'c6', notion: 'critique', enonce: r`Les points critiques de $f(x,y) = x^3 - 3x + y^2 - 2y$ sont :`, choix: [r`$(1\,;1)$ et $(-1\,;1)$`, r`$(1\,;1)$ seulement`, r`$(1\,;1)$ et $(1\,;-1)$`], bonne: 0,
      pourquoi: [r`$3x^2 - 3 = 0$ donne $x = 1$ ou $x = -1$, et $2y - 2 = 0$ donne $y = 1$.`, r`$x^2 = 1$ a deux solutions : $x = 1$ <b>et</b> $x = -1$. Tu en as oublié une.`, r`Le « plus ou moins » porte sur $x$ (équation $x^2 = 1$), pas sur $y$ : $2y - 2 = 0$ donne seulement $y = 1$.`],
      correction: [[r`Dérivées premières.`, r`f'_x = 3x^2 - 3 \qquad f'_y = 2y - 2`], [r`On annule.`, r`3x^2 - 3 = 0 \iff x = 1 \text{ ou } x = -1 \qquad 2y - 2 = 0 \iff y = 1`]] },
    { id: 'c7', notion: 'critique', enonce: r`Les points critiques de $f(x,y) = x^3 + y^3 - 3xy$ sont :`, choix: [r`$(0\,;0)$ et $(1\,;1)$`, r`$(1\,;1)$ seulement`, r`$(0\,;0)$ et $(-1\,;-1)$`], bonne: 0,
      pourquoi: [r`$y = x^2$ et $x = y^2$ donnent $x = x^4$, donc $x = 0$ ou $x = 1$.`, r`En résolvant $x = x^4$, tu as divisé par $x$ et perdu la solution $x = 0$. Il faut factoriser : $x(x^3 - 1) = 0$.`, r`Vérifie : $f'_x(-1\,;-1) = 3 \times 1 - 3 \times (-1) = 6$, ce n'est pas nul. L'équation $x^3 = 1$ donne $x = 1$, pas $-1$.`],
      correction: [[r`Dérivées premières.`, r`f'_x = 3x^2 - 3y \qquad f'_y = 3y^2 - 3x`], [r`On annule : chaque équation donne une variable en fonction de l'autre.`, r`y = x^2 \qquad x = y^2`], [r`On remplace $y$ par $x^2$ dans la seconde.`, r`x = x^4 \iff x(x^3 - 1) = 0 \iff x = 0 \text{ ou } x = 1`], [r`Avec $y = x^2$.`, r`(0\,;0) \quad\text{et}\quad (1\,;1)`]] },
    { id: 'c8', notion: 'critique', enonce: r`En un point critique, le plan tangent à la surface $z = f(x,y)$ est :`, choix: ['horizontal', 'vertical', 'incliné dans la direction du gradient'], bonne: 0,
      pourquoi: [r`Les deux pentes $f'_x$ et $f'_y$ sont nulles : au premier ordre, $f$ ne varie dans aucune direction.`, r`Vertical voudrait dire une pente infinie. En un point critique les pentes sont nulles.`, r`En un point critique le gradient vaut $(0\,;0)$ : il n'indique aucune direction, le plan est à plat.`] },
    { id: 'cg1', notion: 'critique', gen: () => {
      const v = [-4, -3, -2, -1, 1, 2, 3, 4, 5], a = tirer(v), b = tirer(v), c = entier(0, 9);
      return { enonce: r`Le point critique de $f(x,y) = ${poly([[1, 'x^{2}'], [1, 'y^{2}'], [-2 * a, 'x'], [-2 * b, 'y'], [c, '']])}$ est :`,
        choix: [`$${pt(a, b)}$`, `$${pt(-a, -b)}$`, `$${pt(2 * a, 2 * b)}$`], bonne: 0,
        pourquoi: [r`$f'_x = ${poly([[2, 'x'], [-2 * a, '']])} = 0$ donne $x = ${a}$, et $f'_y = ${poly([[2, 'y'], [-2 * b, '']])} = 0$ donne $y = ${b}$.`,
          r`Erreur de signe en résolvant : $${poly([[2, 'x'], [-2 * a, '']])} = 0$ donne $x = ${a}$, et $${poly([[2, 'y'], [-2 * b, '']])} = 0$ donne $y = ${b}$.`,
          r`Tu as oublié de diviser par 2 : $${poly([[2, 'x'], [-2 * a, '']])} = 0$ donne $2x = ${2 * a}$, donc $x = ${a}$. Pareil pour $y$.`],
        correction: [[r`On dérive par rapport à $x$ et on annule.`, r`f'_x = ${poly([[2, 'x'], [-2 * a, '']])} = 0 \iff x = ${a}`], [r`On dérive par rapport à $y$ et on annule.`, r`f'_y = ${poly([[2, 'y'], [-2 * b, '']])} = 0 \iff y = ${b}`], [r`Point critique.`, pt(a, b)]] };
    } },
    { id: 'cg2', notion: 'critique', gen: () => {
      let x0, y0; do { x0 = entier(2, 10); y0 = entier(2, 10); } while (x0 === y0 || 2 * x0 - y0 <= 0 || 2 * y0 - x0 <= 0);
      const p = 2 * x0 - y0, q = 2 * y0 - x0;
      return { enonce: r`Le point critique de $f(x,y) = ${poly([[-1, 'x^{2}'], [-1, 'y^{2}'], [1, 'xy'], [p, 'x'], [q, 'y']])}$ est :`,
        choix: [`$${pt(x0, y0)}$`, `$${pt(y0, x0)}$`, `$${pt(p / 2, q / 2)}$`], bonne: 0,
        pourquoi: [r`Le système $${poly([[-2, 'x'], [1, 'y'], [p, '']])} = 0$, $${poly([[1, 'x'], [-2, 'y'], [q, '']])} = 0$ donne $x = ${x0}$ et $y = ${y0}$.`,
          r`Tu as inversé $x$ et $y$. Vérifie dans $f'_x = ${poly([[-2, 'x'], [1, 'y'], [p, '']])}$ : avec $x = ${y0}$ et $y = ${x0}$ on trouve $${-2 * y0 + x0 + p}$, pas 0.`,
          r`Tu as oublié le terme $xy$ : il ajoute $y$ dans $f'_x$ et $x$ dans $f'_y$. Les deux équations forment un système, elles ne se résolvent pas séparément.`],
        correction: [[r`Dérivées premières (le terme $xy$ donne $y$, puis $x$).`, r`f'_x = ${poly([[-2, 'x'], [1, 'y'], [p, '']])} \qquad f'_y = ${poly([[1, 'x'], [-2, 'y'], [q, '']])}`],
          [r`Dans $f'_y = 0$, on isole $x$.`, r`x = 2y - ${q}`],
          [r`On remplace dans $f'_x = 0$.`, r`-2(2y - ${q}) + y + ${p} = 0 \iff -3y + ${2 * q + p} = 0 \iff y = ${y0}`],
          [r`On revient à $x$.`, r`x = 2 \times ${y0} - ${q} = ${x0}`]] };
    } },

    // ---------- Test du second ordre ----------
    { id: 'h1', notion: 'hessien', source: 'prof', num: 702, enonce: r`Si, en un point critique, $H < 0$, alors $f$ présente :`, choix: ['un minimum local', 'un maximum local', "un point-selle (pas d'extremum)"], bonne: 2,
      pourquoi: [r`Un minimum local demande $H > 0$ et $f''_{x^2} > 0$. Avec $H < 0$, il n'y a pas d'extremum.`, r`Un maximum local demande $H > 0$ et $f''_{x^2} < 0$. Avec $H < 0$, il n'y a pas d'extremum.`, r`$H < 0$ : point-selle. Exemple : $x^2 - y^2$, où $H = -4$.`] },
    { id: 'h2', notion: 'hessien', source: 'prof', num: 703, enonce: r`Si, en un point critique, $H > 0$ et $f''_{x^2} < 0$, alors $f$ présente :`, choix: ['un maximum local', 'un minimum local', 'un point-selle'], bonne: 0,
      pourquoi: [r`$H > 0$ : extremum. $f''_{x^2} < 0$ : surface bombée, donc maximum local.`, r`Le minimum, c'est $f''_{x^2} > 0$ (surface creuse). Ici $f''_{x^2} < 0$.`, r`Le point-selle correspond à $H < 0$. Ici $H > 0$.`] },
    { id: 'h3', notion: 'hessien', enonce: r`Le déterminant hessien $H$ est défini par :`, choix: [r`$f''_{x^2} \times f''_{y^2} - \big(f''_{xy}\big)^2$`, r`$f''_{x^2} + f''_{y^2} - \big(f''_{xy}\big)^2$`, r`$f''_{x^2} \times f''_{y^2} - f''_{xy}$`], bonne: 0,
      pourquoi: [r`Le produit des deux dérivées secondes « pures », moins le carré de la dérivée croisée.`, r`Les deux dérivées secondes pures se <b>multiplient</b>, elles ne s'additionnent pas.`, r`Il manque le carré sur la dérivée croisée : c'est $\big(f''_{xy}\big)^2$ qu'on soustrait.`] },
    { id: 'h4', notion: 'hessien', enonce: r`Pour $f(x,y) = x^3 - 3x + y^2 - 2y$, on a $H(x,y) = 12x$ et $f''_{x^2} = 6x$. Le point critique $(1\,;1)$ est :`, choix: ['un minimum local', 'un maximum local', 'un point-selle'], bonne: 0,
      pourquoi: [r`$H(1\,;1) = 12 > 0$ et $f''_{x^2} = 6 > 0$ : minimum local, avec $f(1\,;1) = -3$.`, r`$f''_{x^2} = 6$ est positif : la surface est creuse, c'est un minimum.`, r`$H(1\,;1) = 12$ est positif. Le point-selle, c'est l'autre point critique, $(-1\,;1)$, où $H = -12$.`] },
    { id: 'h5', notion: 'hessien', enonce: r`Pour $f(x,y) = x^3 - 3x + y^2 - 2y$, on a $H(x,y) = 12x$ et $f''_{x^2} = 6x$. Le point critique $(-1\,;1)$ est :`, choix: ['un point-selle', 'un maximum local', 'un minimum local'], bonne: 0,
      pourquoi: [r`$H(-1\,;1) = -12 < 0$ : point-selle, pas d'extremum.`, r`Tu as regardé $f''_{x^2} = -6 < 0$ en premier. On regarde d'abord $H$ : ici $H = -12 < 0$, donc point-selle, et le signe de $f''_{x^2}$ ne compte plus.`, r`Un minimum demande $H > 0$. Ici $H = -12$.`] },
    { id: 'h6', notion: 'hessien', enonce: r`Pour $f(x,y) = x^2 + xy + y^2 - 3x - 6y$, le déterminant hessien $H$ vaut :`, choix: ['$3$', '$4$', '$5$'], bonne: 0,
      pourquoi: [r`$f''_{x^2} = 2$, $f''_{y^2} = 2$, $f''_{xy} = 1$ : $H = 2 \times 2 - 1^2 = 3$.`, r`Tu as oublié le terme croisé : le $xy$ de $f$ donne $f''_{xy} = 1$, et il faut soustraire $1^2$.`, r`Tu as ajouté le carré du terme croisé au lieu de le soustraire : $H = 4 - 1$, pas $4 + 1$.`],
      correction: [[r`Dérivées premières.`, r`f'_x = 2x + y - 3 \qquad f'_y = x + 2y - 6`], [r`Dérivées secondes.`, r`f''_{x^2} = 2 \qquad f''_{y^2} = 2 \qquad f''_{xy} = 1`], [r`On applique la formule.`, r`H = 2 \times 2 - 1^2 = 3`]] },
    { id: 'h7', notion: 'hessien', enonce: r`Pour $g(x,y) = 2x^3 - 6xy + 3y^2$, on a $g''_{x^2} = 12x$, $g''_{y^2} = 6$ et $g''_{xy} = -6$. Le point critique $(1\,;1)$ est :`, choix: ['un minimum local', 'un point-selle', 'un maximum local'], bonne: 0,
      pourquoi: [r`$H(1\,;1) = 12 \times 6 - (-6)^2 = 36 > 0$ et $g''_{x^2} = 12 > 0$ : minimum local.`, r`$H(1\,;1) = 72 - 36 = 36$, positif. Tu as peut-être calculé $H$ en $(0\,;0)$, où il vaut $-36$, ou ajouté 36 avec le mauvais signe.`, r`$g''_{x^2}(1\,;1) = 12$ est positif : c'est un minimum, pas un maximum.`],
      correction: [[r`Formule de $H$. Attention : $(-6)^2 = 36$.`, r`H(x,y) = 12x \times 6 - (-6)^2 = 72x - 36`], [r`Au point $(1\,;1)$.`, r`H(1\,;1) = 36 > 0 \qquad g''_{x^2}(1\,;1) = 12 > 0`], [r`Conclusion : minimum local.`, r`g(1\,;1) = 2 - 6 + 3 = -1`]] },
    { id: 'h8', notion: 'hessien', enonce: r`Pour $f(x,y) = x^3 + y^3 - 3xy$, on a $f''_{x^2} = 6x$, $f''_{y^2} = 6y$ et $f''_{xy} = -3$. Alors $H(x,y)$ vaut :`, choix: [r`$36xy - 9$`, r`$36xy + 9$`, r`$36xy + 3$`], bonne: 0,
      pourquoi: [r`$H = 6x \times 6y - (-3)^2 = 36xy - 9$.`, r`Le carré $(-3)^2 = 9$ est positif, et on le <b>soustrait</b> : $36xy - 9$.`, r`Tu as soustrait $f''_{xy} = -3$ sans le mettre au carré. C'est $\big(f''_{xy}\big)^2 = 9$ qu'on soustrait.`] },
    { id: 'h9', notion: 'hessien', enonce: r`Pour $f(x,y) = x^3 + y^3 - 3xy$, on a $H(x,y) = 36xy - 9$ et $f''_{x^2} = 6x$. Le point critique $(0\,;0)$ est :`, choix: ['un point-selle', 'un minimum local', 'un point où le test ne conclut pas'], bonne: 0,
      pourquoi: [r`$H(0\,;0) = -9 < 0$ : point-selle.`, r`Un minimum demande $H > 0$. Ici $H(0\,;0) = -9$.`, r`Le test ne conclut pas quand $H = 0$. Ici c'est $f''_{x^2}(0\,;0)$ qui vaut 0, mais $H(0\,;0) = -9 < 0$ : on conclut, c'est un point-selle.`] },
    { id: 'h10', notion: 'hessien', enonce: r`Pour $f(x,y) = x^3 + y^3 - 3xy$, on a $H(x,y) = 36xy - 9$ et $f''_{x^2} = 6x$. Le point critique $(1\,;1)$ est :`, choix: [r`un minimum local, avec $f(1\,;1) = -1$`, r`un maximum local, avec $f(1\,;1) = -1$`, r`un point-selle`], bonne: 0,
      pourquoi: [r`$H(1\,;1) = 27 > 0$ et $f''_{x^2} = 6 > 0$ : minimum local. Et $f(1\,;1) = 1 + 1 - 3 = -1$.`, r`$f''_{x^2}(1\,;1) = 6$ est positif : minimum, pas maximum.`, r`$H(1\,;1) = 36 - 9 = 27$, positif. Le point-selle est en $(0\,;0)$.`] },
    { id: 'hg1', notion: 'hessien', gen: () => {
      const v = [-6, -4, -3, -2, 2, 3, 4, 6], A = tirer(v), B = tirer(v), C = tirer([-4, -3, -2, 2, 3, 4]);
      return { enonce: r`En un point critique $M_0$, on a $f''_{x^2}(M_0) = ${A}$, $f''_{y^2}(M_0) = ${B}$ et $f''_{xy}(M_0) = ${C}$. Le déterminant hessien $H(M_0)$ vaut :`,
        choix: [`$${fr(A * B - C * C)}$`, `$${fr(A * B + C * C)}$`, `$${fr(A * B - C)}$`], bonne: 0,
        pourquoi: [r`$H = ${par(A)} \times ${par(B)} - ${par(C)}^{2} = ${A * B} - ${C * C} = ${A * B - C * C}$.`,
          r`Le carré de la dérivée croisée se <b>soustrait</b> : $${A * B} - ${C * C}$, pas $${A * B} + ${C * C}$.`,
          r`Tu as oublié le carré : on soustrait $${par(C)}^{2} = ${C * C}$, pas $${par(C)}$.`],
        correction: [[r`On applique la formule.`, r`H = f''_{x^2} \times f''_{y^2} - \big(f''_{xy}\big)^2 = ${par(A)} \times ${par(B)} - ${par(C)}^{2}`], [r`On calcule.`, r`H = ${A * B} - ${C * C} = ${A * B - C * C}`]] };
    } },
    { id: 'hg2', notion: 'hessien', gen: () => {
      let A, B, C; do { A = tirer([-6, -5, -4, -3, -2, 2, 3, 4, 5, 6]); B = tirer([-6, -4, -3, -2, -1, 1, 2, 3, 4, 6]); C = entier(-5, 5); } while (A * B - C * C === 0);
      const v = verdictH(A, B, C);
      return { enonce: r`En un point critique $M_0$, on a $f''_{x^2}(M_0) = ${A}$, $f''_{y^2}(M_0) = ${B}$ et $f''_{xy}(M_0) = ${C}$. En $M_0$, $f$ présente :`,
        choix: NATURES, bonne: v.bonne, pourquoi: v.pourquoi,
        correction: [[r`On calcule $H$.`, r`H = ${par(A)} \times ${par(B)} - ${par(C)}^{2} = ${v.H}`], [v.H < 0 ? r`$H < 0$ : point-selle.` : r`$H > 0$ : extremum. On regarde alors le signe de $f''_{x^2} = ${A}$.`, v.H < 0 ? r`H < 0` : A > 0 ? r`f''_{x^2} > 0 \;:\; \text{minimum local}` : r`f''_{x^2} < 0 \;:\; \text{maximum local}`]] };
    } },
    { id: 'hg3', notion: 'hessien', gen: () => {
      let a, b, c; do { a = tirer([-3, -2, -1, 1, 2, 3]); b = tirer([-3, -2, -1, 1, 2, 3]); c = entier(-5, 5); } while (4 * a * b - c * c === 0);
      const v = verdictH(2 * a, 2 * b, c);
      return { enonce: r`Le point $(0\,;0)$ est le seul point critique de $f(x,y) = ${poly([[a, 'x^{2}'], [c, 'xy'], [b, 'y^{2}']])}$. En ce point, $f$ présente :`,
        choix: NATURES, bonne: v.bonne, pourquoi: v.pourquoi,
        correction: [[r`Dérivées premières.`, r`f'_x = ${poly([[2 * a, 'x'], [c, 'y']])} \qquad f'_y = ${poly([[c, 'x'], [2 * b, 'y']])}`],
          [r`Dérivées secondes.`, r`f''_{x^2} = ${2 * a} \qquad f''_{y^2} = ${2 * b} \qquad f''_{xy} = ${c}`],
          [r`On calcule $H$.`, r`H = ${par(2 * a)} \times ${par(2 * b)} - ${par(c)}^{2} = ${v.H}`],
          [v.H < 0 ? (a * b > 0 ? r`$H < 0$ : point-selle. Les coefficients de $x^2$ et $y^2$ ont le même signe, mais le terme croisé l'emporte.` : r`$H < 0$ : point-selle.`) : r`$H > 0$ : extremum. On regarde le signe de $f''_{x^2} = ${2 * a}$.`, v.H < 0 ? r`H < 0` : a > 0 ? r`f''_{x^2} > 0 \;:\; \text{minimum local}` : r`f''_{x^2} < 0 \;:\; \text{maximum local}`]] };
    } },

    // ---------- H = 0, local ou global ----------
    { id: 'g1', notion: 'global', source: 'prof', num: 704, enonce: r`Si, en un point critique, $H = 0$ :`, choix: ["c'est un point-selle", 'le test ne permet pas de conclure', "c'est un minimum local"], bonne: 1,
      pourquoi: [r`Le point-selle, c'est $H < 0$. Avec $H = 0$ tout est possible : $x^2 + y^4$ a un minimum en $(0\,;0)$ alors que $H = 0$.`, r`Le point peut être un minimum, un maximum ou un point-selle : il faut étudier $f$ directement.`, r`Pas forcément : $x^2 - y^4$ a $H(0\,;0) = 0$ et c'est un point-selle.`] },
    { id: 'g2', notion: 'global', enonce: r`Pour $h(x,y) = x^2 + y^4$, on a $H(0\,;0) = 0$. Le point critique $(0\,;0)$ est :`, choix: ['un minimum global', 'un point-selle', 'un maximum local'], bonne: 0,
      pourquoi: [r`$h(x,y) = x^2 + y^4 \ge 0 = h(0\,;0)$ pour tous $x$ et $y$.`, r`$H = 0$ ne veut pas dire point-selle. Ici $x^2$ et $y^4$ ne sont jamais négatifs : $h$ ne descend jamais sous $h(0\,;0) = 0$.`, r`$h$ prend des valeurs plus grandes que $h(0\,;0) = 0$ dès qu'on s'écarte : par exemple $h(1\,;0) = 1$.`] },
    { id: 'g3', notion: 'global', enonce: r`Pour $k(x,y) = x^2 - y^4$, on a $H(0\,;0) = 0$. Le point critique $(0\,;0)$ est :`, choix: ["un point-selle (pas d'extremum)", 'un minimum local', 'un maximum local'], bonne: 0,
      pourquoi: [r`$k(x,0) = x^2 \ge 0$ et $k(0,y) = -y^4 \le 0$ : des valeurs des deux côtés de $k(0\,;0) = 0$.`, r`Le long de l'axe des $y$, $k(0,y) = -y^4$ descend sous 0 : ce n'est pas un minimum.`, r`Le long de l'axe des $x$, $k(x,0) = x^2$ monte au-dessus de 0 : ce n'est pas un maximum.`] },
    { id: 'g4', notion: 'global', enonce: r`En un point critique $M_0$, on trouve $H > 0$ et $f''_{x^2} > 0$. On peut affirmer que $f$ admet en $M_0$ :`, choix: ['un minimum local, pas forcément global', 'un minimum global', 'un point-selle'], bonne: 0,
      pourquoi: [r`Le test du second ordre ne regarde que le voisinage du point : il donne un extremum local.`, r`Le test ne dit rien de ce qui se passe loin du point. Exemple : $x^3 - 3x + y^2 - 2y$ a un minimum local en $(1\,;1)$, mais descend vers $-\infty$ ailleurs.`, r`Le point-selle correspond à $H < 0$.`] },
    { id: 'g5', notion: 'global', enonce: r`$f(x,y) = x^3 - 3x + y^2 - 2y$ a un minimum local en $(1\,;1)$, où $f = -3$. Ce minimum est-il global ?`, choix: [r`Non, car $f(x,1) \to -\infty$ quand $x \to -\infty$`, r`Oui, car $H(1\,;1) = 12 > 0$`, `Oui, car c'est le seul minimum local`], bonne: 0,
      pourquoi: [r`Par exemple $f(-3\,;1) = -19$, plus bas que $-3$.`, r`$H > 0$ garantit un extremum <b>local</b> seulement.`, r`Être le seul minimum local ne suffit pas : la fonction peut plonger vers $-\infty$ sans avoir d'autre point critique. Ici $f(-3\,;1) = -19 < -3$.`] },
    { id: 'g6', notion: 'global', enonce: r`Si $f$ est continue sur une partie $D$ fermée et bornée de $\mathbb{R}^2$, alors :`, choix: [r`$f$ admet un maximum global et un minimum global sur $D$`, r`$f$ n'a aucun point critique dans $D$`, r`chaque point critique de $f$ dans $D$ est un extremum`], bonne: 0,
      pourquoi: [r`C'est le théorème de Weierstrass (Proposition 7.3).`, r`Le théorème ne dit rien de tel. Il garantit seulement l'existence d'un maximum et d'un minimum globaux.`, r`Un point critique peut toujours être un point-selle. Le théorème garantit l'existence des extrema globaux, pas la nature de chaque point critique.`] },
    { id: 'g7', notion: 'global', enonce: r`Le minimum de $f(x,y) = x^2 + xy + y^2 - 3x - 6y$ est atteint en $(0\,;3)$. Sa valeur est :`, choix: ['$-9$', '$9$', '$27$'], bonne: 0,
      pourquoi: [r`$f(0\,;3) = 0 + 0 + 9 - 0 - 18 = -9$.`, r`Tu as oublié le terme $-6y = -18$ : $f(0\,;3) = 9 - 18$.`, r`Erreur de signe : le terme est $-6y$, donc $9 - 18$ et non $9 + 18$.`],
      correction: [[r`On remplace $x$ par 0 et $y$ par 3.`, r`f(0\,;3) = 0^2 + 0 \times 3 + 3^2 - 3 \times 0 - 6 \times 3`], [r`On calcule.`, r`f(0\,;3) = 9 - 18 = -9`]] },
    { id: 'g8', notion: 'global', enonce: r`Pour $g(x,y) = x^3 + y^3$, on a $H(0\,;0) = 0$. En $(0\,;0)$, $g$ présente :`, choix: [r`aucun extremum, car $g(t,0) = t^3$ change de signe`, r`un minimum, comme $x^4 + y^4$`, 'un maximum local'], bonne: 0,
      pourquoi: [r`Près de 0, $t^3$ est positif pour $t > 0$ et négatif pour $t < 0$.`, r`$x^4 + y^4$ n'est jamais négatif, mais $x^3 + y^3$ si : $g(-1\,;0) = -1 < 0$. Même $H = 0$, natures différentes.`, r`$g(1\,;0) = 1 > 0 = g(0\,;0)$ : il y a des valeurs plus grandes juste à côté.`] },
    { id: 'g9', notion: 'global', enonce: r`On a montré que $f(x,y) = -9 + \left(a + \dfrac{b}{2}\right)^2 + \dfrac{3}{4}\,b^2$, avec $a = x$ et $b = y - 3$. On en déduit que $-9$ est :`, choix: [r`un minimum global de $f$`, r`un maximum global de $f$`, 'un minimum local seulement'], bonne: 0,
      pourquoi: [r`Les deux carrés ne sont jamais négatifs : $f(x,y) \ge -9$ partout.`, r`On <b>ajoute</b> des carrés à $-9$ : $f$ est toujours au-dessus de $-9$, jamais au-dessous. Un maximum, ce serait $-9$ <b>moins</b> des carrés.`, r`L'inégalité $f(x,y) \ge -9$ est vraie pour tous $x$ et $y$, pas seulement près du point : le minimum est global.`] },
    { id: 'gg1', notion: 'global', gen: () => {
      const [f, nature, haut, bas] = tirer([
        [r`x^4 + y^4`, 0], [r`x^2 + y^4`, 0], [r`x^4 + y^2`, 0], [r`-x^4 - y^4`, 1], [r`-x^2 - y^4`, 1],
        [r`x^2 - y^4`, 2, r`f(x,0) = x^2 \ge 0`, r`f(0,y) = -y^4 \le 0`], [r`x^4 - y^4`, 2, r`f(x,0) = x^4 \ge 0`, r`f(0,y) = -y^4 \le 0`],
        [r`y^2 - x^4`, 2, r`f(0,y) = y^2 \ge 0`, r`f(x,0) = -x^4 \le 0`], [r`x^3 + y^3`, 2, r`f(t,0) = t^3 > 0 \text{ pour } t > 0`, r`f(t,0) = t^3 < 0 \text{ pour } t < 0`]]);
      const pourquoi = nature === 0 ? [r`$f(x,y) \ge 0 = f(0\,;0)$ partout : minimum (global).`, r`Regarde le signe : $f(x,y) \ge 0$. Le point $(0\,;0)$ est le plus bas, pas le plus haut.`, r`$H = 0$ ne veut pas dire « pas d'extremum ». Ici $f(x,y) \ge 0 = f(0\,;0)$ : c'est un minimum.`]
        : nature === 1 ? [r`Regarde le signe : $f(x,y) \le 0$. Le point $(0\,;0)$ est le plus haut, pas le plus bas.`, r`$f(x,y) \le 0 = f(0\,;0)$ partout : maximum (global).`, r`$H = 0$ ne veut pas dire « pas d'extremum ». Ici $f(x,y) \le 0 = f(0\,;0)$ : c'est un maximum.`]
        : [r`Non : $${bas}$. On descend sous $f(0\,;0) = 0$.`, r`Non : $${haut}$. On monte au-dessus de $f(0\,;0) = 0$.`, r`$${haut}$ et $${bas}$ : des valeurs des deux côtés de 0.`];
      return { enonce: r`Pour $f(x,y) = ${f}$, le point $(0\,;0)$ est le seul point critique et $H(0\,;0) = 0$. En ce point, $f$ présente :`, choix: ['un minimum', 'un maximum', "aucun extremum"], bonne: nature, pourquoi };
    } },
    { id: 'gg2', notion: 'global', gen: () => {
      const v = [-4, -3, -2, -1, 1, 2, 3, 4], a = tirer(v), b = tirer(v), c = entier(0, 20), m = c - a * a - b * b;
      return { enonce: r`La fonction $f(x,y) = ${poly([[1, 'x^{2}'], [1, 'y^{2}'], [-2 * a, 'x'], [-2 * b, 'y'], [c, '']])}$ a un seul point critique, qui est un minimum global. La valeur minimale de $f$ est :`,
        choix: [`$${m}$`, `$${c}$`, `$${c + a * a + b * b}$`], bonne: 0,
        pourquoi: [r`Le point critique est $${pt(a, b)}$ et $f${pt(a, b)} = ${m}$.`,
          r`Tu as calculé $f(0\,;0)$. Le minimum est atteint au point critique $${pt(a, b)}$, pas à l'origine.`,
          r`Tu as oublié les termes en $x$ et en $y$ en remplaçant : il faut calculer $f${pt(a, b)}$ en entier.`],
        correction: [[r`Point critique : on annule les deux dérivées.`, r`f'_x = ${poly([[2, 'x'], [-2 * a, '']])} = 0 \iff x = ${a} \qquad f'_y = ${poly([[2, 'y'], [-2 * b, '']])} = 0 \iff y = ${b}`],
          [r`On calcule $f$ en ce point.`, r`f${pt(a, b)} = ${poly([[a * a, ''], [b * b, ''], [-2 * a * a, ''], [-2 * b * b, ''], [c, '']])} = ${m}`],
          [r`C'est bien un minimum global : $f$ est cette valeur plus deux carrés.`, r`f(x,y) = (x ${a < 0 ? '+' : '-'} ${Math.abs(a)})^2 + (y ${b < 0 ? '+' : '-'} ${Math.abs(b)})^2 ${m < 0 ? '-' : '+'} ${Math.abs(m)}`]] };
    } },

    // ---------- Profit ----------
    { id: 'p1', notion: 'profit', enonce: r`Le profit, en milliers d'euros, est $\pi(x,y) = -x^2 - y^2 + xy + 10x + 4y$. Il est maximal en $(8\,;6)$. Le profit maximal vaut :`, choix: ["52 milliers d'euros", "4 milliers d'euros", "104 milliers d'euros"], bonne: 0,
      pourquoi: [r`$\pi(8\,;6) = -64 - 36 + 48 + 80 + 24 = 52$.`, r`Tu as oublié le terme $+xy = +48$.`, r`Tu n'as compté que $10x + 4y = 80 + 24$. Il manque $-x^2 - y^2 + xy = -64 - 36 + 48$.`],
      correction: [[r`On remplace $x$ par 8 et $y$ par 6, terme par terme.`, r`\pi(8\,;6) = -8^2 - 6^2 + 8 \times 6 + 10 \times 8 + 4 \times 6`], [r`On calcule.`, r`\pi(8\,;6) = -64 - 36 + 48 + 80 + 24 = 52`]] },
    { id: 'p2', notion: 'profit', enonce: r`Le profit d'une entreprise est $\pi(x,y) = -2x^2 - y^2 + 2xy + 20x + 4y$. Son point critique est :`, choix: [r`$(12\,;14)$`, r`$(14\,;12)$`, r`$(5\,;2)$`], bonne: 0,
      pourquoi: [r`$y = x + 2$, puis $-2x + 24 = 0$ : $x = 12$ et $y = 14$.`, r`Tu as inversé $x$ et $y$. De $\pi'_y = 0$ on tire $y = x + 2$ : c'est $y$ le plus grand.`, r`Tu as oublié le terme $2xy$ : il ajoute $2y$ dans $\pi'_x$ et $2x$ dans $\pi'_y$.`],
      correction: [[r`Dérivées premières.`, r`\pi'_x = -4x + 2y + 20 \qquad \pi'_y = -2y + 2x + 4`], [r`De $\pi'_y = 0$, on isole $y$.`, r`y = x + 2`], [r`On remplace dans $\pi'_x = 0$.`, r`-4x + 2(x + 2) + 20 = 0 \iff -2x + 24 = 0 \iff x = 12`], [r`On revient à $y$.`, r`y = 12 + 2 = 14`],
        [r`Nature : $H > 0$ et $\pi''_{x^2} < 0$, c'est un maximum local.`, r`\pi''_{x^2} = -4 \quad \pi''_{y^2} = -2 \quad \pi''_{xy} = 2 \qquad H = 8 - 4 = 4`]] },
    { id: 'p3', notion: 'profit', enonce: r`$\pi(x,y)$ est un profit en milliers d'euros, avec $x$ et $y$ en centaines d'unités. On trouve un maximum en $(12\,;14)$ avec $\pi(12\,;14) = 148$. Le profit maximal est de :`, choix: ['148 000 €', '148 €', '26 000 €'], bonne: 0,
      pourquoi: [r`148 milliers d'euros, soit 148 000 €, pour 1 200 et 1 400 unités.`, r`Lis l'unité : $\pi$ est en <b>milliers</b> d'euros. 148 veut dire 148 000 €.`, r`Tu as additionné les quantités $12 + 14$. Le profit est la valeur de $\pi$ au point, pas la somme de $x$ et $y$.`] },
    { id: 'p4', notion: 'profit', enonce: r`Pour deux produits A et B, le profit est $\pi(x,y) = -x^2 - 2y^2 + 2xy + 6x + 8y$. Son point critique est :`, choix: [r`$(10\,;7)$`, r`$(7\,;10)$`, r`$(3\,;2)$`], bonne: 0,
      pourquoi: [r`$x = y + 3$, puis $-2y + 14 = 0$ : $y = 7$ et $x = 10$.`, r`Tu as inversé $x$ et $y$. De $\pi'_x = 0$ on tire $x = y + 3$ : c'est $x$ le plus grand.`, r`Tu as oublié le terme $2xy$ : il ajoute $2y$ dans $\pi'_x$ et $2x$ dans $\pi'_y$. Sans lui on trouve $(3\,;2)$, qui n'annule pas les vraies dérivées.`],
      correction: [[r`Dérivées premières.`, r`\pi'_x = -2x + 2y + 6 \qquad \pi'_y = -4y + 2x + 8`], [r`De $\pi'_x = 0$, on isole $x$.`, r`x = y + 3`], [r`On remplace dans $\pi'_y = 0$.`, r`-4y + 2(y + 3) + 8 = 0 \iff -2y + 14 = 0 \iff y = 7`], [r`On revient à $x$.`, r`x = 7 + 3 = 10`]] },
    { id: 'p5', notion: 'profit', enonce: r`Pour $\pi(x,y) = -x^2 - 2y^2 + 2xy + 6x + 8y$, on a $\pi''_{x^2} = -2$, $\pi''_{y^2} = -4$ et $\pi''_{xy} = 2$. Au point critique :`, choix: [r`$H = 4$ : maximum local`, r`$H = 12$ : maximum local`, r`$H = 4$ : minimum local`], bonne: 0,
      pourquoi: [r`$H = (-2)(-4) - 2^2 = 4 > 0$ et $\pi''_{x^2} = -2 < 0$ : maximum local.`, r`Tu as ajouté le carré du terme croisé. On le soustrait : $8 - 4 = 4$.`, r`$H > 0$ dit seulement « extremum ». C'est le signe de $\pi''_{x^2} = -2 < 0$ qui dit « maximum ».`] },
    { id: 'p6', notion: 'profit', enonce: r`Le profit, en milliers d'euros, est $\pi(x,y) = -x^2 - 2y^2 + 2xy + 6x + 8y$. Il est maximal en $(10\,;7)$. Le profit maximal vaut :`, choix: ["58 milliers d'euros", "116 milliers d'euros", "9 milliers d'euros"], bonne: 0,
      pourquoi: [r`$\pi(10\,;7) = -100 - 98 + 140 + 60 + 56 = 58$.`, r`Tu n'as compté que $6x + 8y = 60 + 56$. Il manque $-x^2 - 2y^2 + 2xy = -100 - 98 + 140$.`, r`9 est le profit maximal quand on ne fabrique que A ($y = 0$). Avec les deux produits, c'est $\pi(10\,;7)$.`],
      correction: [[r`On remplace $x$ par 10 et $y$ par 7. Attention : $-2y^2 = -2 \times 49$.`, r`\pi(10\,;7) = -100 - 98 + 140 + 60 + 56`], [r`On calcule.`, r`\pi(10\,;7) = 58`]] },
    { id: 'p7', notion: 'profit', enonce: r`Le profit est $\pi(x,y) = -x^2 - 2y^2 + 2xy + 6x + 8y$ (en milliers d'euros). Si l'entreprise ne fabrique que le produit A ($y = 0$), son profit maximal vaut :`, choix: ["9 milliers d'euros", "3 milliers d'euros", "58 milliers d'euros"], bonne: 0,
      pourquoi: [r`$\pi(x,0) = -x^2 + 6x$ est maximal en $x = 3$ : $-9 + 18 = 9$.`, r`3 est la quantité $x$ qui maximise le profit, pas le profit. Il faut calculer $\pi(3\,;0) = 9$.`, r`58 est le maximum avec les deux produits, en $(10\,;7)$. Ici $y = 0$ est imposé.`],
      correction: [[r`On remplace $y$ par 0.`, r`\pi(x,0) = -x^2 + 6x`], [r`On dérive et on annule.`, r`-2x + 6 = 0 \iff x = 3`], [r`On calcule le profit.`, r`\pi(3\,;0) = -9 + 18 = 9`]] },
    { id: 'p8', notion: 'profit', enonce: r`On a montré que $\pi(x,y) = 58 - (a - b)^2 - b^2$, avec $a = x - 10$ et $b = y - 7$. On en déduit que 58 est :`, choix: ['le maximum global du profit', 'un maximum local seulement', 'le minimum global du profit'], bonne: 0,
      pourquoi: [r`On retire à 58 deux carrés, jamais négatifs : $\pi(x,y) \le 58$ partout.`, r`L'inégalité $\pi(x,y) \le 58$ est vraie pour tous $x$ et $y$, pas seulement près du point.`, r`On <b>retire</b> des carrés à 58 : le profit est toujours en dessous de 58. C'est un maximum.`] },
    { id: 'pg1', notion: 'profit', gen: () => {
      const p = 2 * entier(1, 6), q = 2 * entier(1, 6), x0 = p + q / 2, y0 = (p + q) / 2;
      return { enonce: r`Le profit d'une entreprise est $\pi(x,y) = ${poly([[-1, 'x^{2}'], [-2, 'y^{2}'], [2, 'xy'], [p, 'x'], [q, 'y']])}$. Son point critique est :`,
        choix: [`$${pt(x0, y0)}$`, `$${pt(y0, x0)}$`, `$${pt(p / 2, q / 4)}$`], bonne: 0,
        pourquoi: [r`$x = y + ${p / 2}$, puis $-2y + ${p + q} = 0$ : $y = ${y0}$ et $x = ${x0}$.`,
          r`Tu as inversé $x$ et $y$. De $\pi'_x = 0$ on tire $x = y + ${p / 2}$ : c'est $x$ le plus grand.`,
          r`Tu as oublié le terme $2xy$ : il ajoute $2y$ dans $\pi'_x$ et $2x$ dans $\pi'_y$.`],
        correction: [[r`Dérivées premières.`, r`\pi'_x = -2x + 2y + ${p} \qquad \pi'_y = -4y + 2x + ${q}`], [r`De $\pi'_x = 0$, on isole $x$.`, r`x = y + ${p / 2}`],
          [r`On remplace dans $\pi'_y = 0$.`, r`-4y + 2(y + ${p / 2}) + ${q} = 0 \iff -2y + ${p + q} = 0 \iff y = ${y0}`], [r`On revient à $x$.`, r`x = ${y0} + ${p / 2} = ${x0}`]] };
    } },
    { id: 'pg2', notion: 'profit', gen: () => {
      const p = 2 * entier(2, 10), q = 2 * entier(1, 5), x0 = (p + q) / 2, y0 = x0 + q / 2, max = -2 * x0 * x0 - y0 * y0 + 2 * x0 * y0 + p * x0 + q * y0;
      return { enonce: r`Le profit d'une entreprise, en milliers d'euros, est $\pi(x,y) = ${poly([[-2, 'x^{2}'], [-1, 'y^{2}'], [2, 'xy'], [p, 'x'], [q, 'y']])}$. Son profit maximal vaut :`,
        choix: [`${nb(max)} milliers d'euros`, `${nb(p * x0 + q * y0)} milliers d'euros`, `${nb(p * p / 8 + q * q / 4 + p * q / 4)} milliers d'euros`], bonne: 0,
        pourquoi: [r`Le maximum est en $${pt(x0, y0)}$ et $\pi${pt(x0, y0)} = ${fr(max)}$.`,
          r`Le point $${pt(x0, y0)}$ est le bon, mais tu n'as compté que $${p}x + ${q}y$. Il manque les termes $-2x^2 - y^2 + 2xy$.`,
          r`Tu as oublié le terme $2xy$ en dérivant : tu as trouvé le point $${pt(p / 4, q / 2)}$, qui n'est pas le point critique. Le vrai système est $-4x + 2y + ${p} = 0$ et $-2y + 2x + ${q} = 0$.`],
        correction: [[r`Dérivées premières.`, r`\pi'_x = -4x + 2y + ${p} \qquad \pi'_y = -2y + 2x + ${q}`], [r`De $\pi'_y = 0$, on isole $y$.`, r`y = x + ${q / 2}`],
          [r`On remplace dans $\pi'_x = 0$.`, r`-4x + 2(x + ${q / 2}) + ${p} = 0 \iff -2x + ${p + q} = 0 \iff x = ${x0}`], [r`On revient à $y$.`, r`y = ${x0} + ${q / 2} = ${y0}`],
          [r`C'est un maximum : $H = (-4)(-2) - 2^2 = 4 > 0$ et $\pi''_{x^2} = -4 < 0$. On calcule le profit.`, r`\pi${pt(x0, y0)} = ${poly([[-2 * x0 * x0, ''], [-y0 * y0, ''], [2 * x0 * y0, ''], [p * x0, ''], [q * y0, '']])} = ${fr(max)}`]] };
    } },
    { id: 'pg3', notion: 'profit', gen: () => {
      const p = 2 * entier(2, 9), q = 2 * entier(1, 6);
      return { enonce: r`Le profit, en milliers d'euros, est $\pi(x,y) = ${poly([[-1, 'x^{2}'], [-2, 'y^{2}'], [2, 'xy'], [p, 'x'], [q, 'y']])}$. Si l'entreprise ne fabrique que le premier produit ($y = 0$), son profit maximal vaut :`,
        choix: [`${nb(p * p / 4)} milliers d'euros`, `${nb(p / 2)} milliers d'euros`, `${nb(p * p / 2)} milliers d'euros`], bonne: 0,
        pourquoi: [r`$\pi(x,0) = -x^2 + ${p}x$ est maximal en $x = ${p / 2}$, où il vaut $${fr(p * p / 4)}$.`,
          r`${p / 2} est la quantité $x$ qui maximise le profit, pas le profit lui-même. Calcule $\pi(${p / 2}\,;0)$.`,
          r`Tu as oublié le terme $-x^2$ : $\pi(${p / 2}\,;0) = -${fr(p * p / 4)} + ${fr(p * p / 2)}$.`],
        correction: [[r`On remplace $y$ par 0.`, r`\pi(x,0) = -x^2 + ${p}x`], [r`On dérive et on annule.`, r`-2x + ${p} = 0 \iff x = ${p / 2}`], [r`On calcule le profit.`, r`\pi(${p / 2}\,;0) = -${fr(p * p / 4)} + ${fr(p * p / 2)} = ${fr(p * p / 4)}`]] };
    } },

    // ---------- Substitution ----------
    { id: 's1', notion: 'substitution', enonce: r`La plus grande valeur de $f(x,y) = xy$ sous la contrainte $x + y = 10$ est :`, choix: ['$25$', '$100$', '$24$'], bonne: 0,
      pourquoi: [r`$\varphi(x) = x(10 - x)$ est maximale en $x = 5$ : $5 \times 5 = 25$.`, r`Tu as pris $x = 10$ et $y = 10$. Ce point ne respecte pas la contrainte : $10 + 10 = 20$.`, r`$24 = 4 \times 6$ respecte la contrainte, mais on peut faire mieux : $5 \times 5 = 25$.`],
      correction: [[r`On isole $y$ et on remplace.`, r`y = 10 - x \qquad \varphi(x) = 10x - x^2`], [r`On dérive et on annule.`, r`\varphi'(x) = 10 - 2x = 0 \iff x = 5`], [r`$\varphi'' = -2 < 0$ : maximum. On revient à $y$ et à la valeur.`, r`y = 5 \qquad f(5\,;5) = 25`]] },
    { id: 's2', notion: 'substitution', enonce: r`La contrainte $2x + 4y = 80$ donne :`, choix: [r`$y = 20 - 0{,}5x$`, r`$y = 80 - 2x$`, r`$y = 20 - 2x$`], bonne: 0,
      pourquoi: [r`$4y = 80 - 2x$, puis on divise tout par 4.`, r`Tu as oublié de diviser par 4 : c'est $4y$ qui vaut $80 - 2x$.`, r`Tu as divisé 80 par 4 mais pas $2x$. Il faut diviser tous les termes.`] },
    { id: 's3', notion: 'substitution', enonce: r`Pour maximiser $U = xy$ sous $3x + 5y = 150$, la substitution donne $\varphi(x) = 30x - 0{,}6x^2$. Le maximum est atteint pour :`, choix: ['$x = 25$', '$x = 50$', '$x = 15$'], bonne: 0,
      pourquoi: [r`$\varphi'(x) = 30 - 1{,}2x = 0$ donne $x = 25$.`, r`Tu as résolu $\varphi(x) = 0$ au lieu de $\varphi'(x) = 0$. En $x = 50$ tout le budget part dans le premier bien et $U = 0$.`, r`15 est la valeur de $y$ à l'optimum : $y = 30 - 0{,}6 \times 25 = 15$.`],
      correction: [[r`On dérive.`, r`\varphi'(x) = 30 - 1{,}2x`], [r`On annule.`, r`30 - 1{,}2x = 0 \iff x = \dfrac{30}{1{,}2} = 25`], [r`$\varphi''(x) = -1{,}2 < 0$ : c'est bien un maximum.`, r`y = 30 - 0{,}6 \times 25 = 15`]] },
    { id: 's4', notion: 'substitution', enonce: r`Un consommateur maximise $U(x,y) = xy$ avec un budget de 150 € et des prix de 3 € et 5 €. Son utilité maximale vaut :`, choix: ['$375$', '$1\\,500$', '$40$'], bonne: 0,
      pourquoi: [r`Optimum en $(25\,;15)$ : $U = 25 \times 15 = 375$.`, r`Tu as pris $x = \dfrac{150}{3} = 50$ et $y = \dfrac{150}{5} = 30$ : cela dépense deux fois le budget.`, r`Tu as additionné $25 + 15$. L'utilité est le <b>produit</b> $xy$.`],
      correction: [[r`Contrainte : $3x + 5y = 150$. On isole $y$.`, r`y = 30 - 0{,}6x`], [r`On remplace dans $U$.`, r`\varphi(x) = 30x - 0{,}6x^2`], [r`On dérive et on annule.`, r`30 - 1{,}2x = 0 \iff x = 25`], [r`On revient à $y$ et à $U$.`, r`y = 15 \qquad U = 25 \times 15 = 375`]] },
    { id: 's5', notion: 'substitution', enonce: r`Après substitution, on trouve $\varphi'(x_0) = 0$ et $\varphi''(x) = -2$ pour tout $x$. Alors $x_0$ donne :`, choix: [r`le maximum global de $\varphi$`, r`le minimum global de $\varphi$`, 'un point où on ne peut pas conclure'], bonne: 0,
      pourquoi: [r`$\varphi'' < 0$ partout : $\varphi$ est concave, son point critique est un maximum global.`, r`Le minimum, c'est $\varphi'' > 0$ (fonction convexe). Ici $\varphi'' = -2 < 0$.`, r`On ne peut pas conclure quand la dérivée seconde est nulle. Ici elle vaut $-2$.`] },
    { id: 's6', notion: 'substitution', enonce: `La méthode par substitution devient impraticable quand :`, choix: [r`on ne peut pas isoler une variable dans la contrainte, comme dans $x^3 + y^3 + xy = 1$`, 'la contrainte est une droite de budget', r`la fonction à optimiser est un produit $xy$`], bonne: 0,
      pourquoi: [r`C'est la limite donnée par le cours. La méthode de Lagrange, elle, fonctionne dans tous les cas.`, r`Avec une droite, on isole $y$ sans difficulté : c'est le cas idéal pour la substitution.`, r`La forme de $f$ ne gêne pas : c'est la <b>contrainte</b> qu'il faut pouvoir résoudre.`] },
    { id: 's7', notion: 'substitution', enonce: r`On maximise $Q(K,L) = KL$ sous la contrainte $4K + 2L = 120$. Après substitution, on obtient :`, choix: [r`$Q(K) = 60K - 2K^2$`, r`$Q(K) = 120K - 4K^2$`, r`$Q(K) = 60K - 2K$`], bonne: 0,
      pourquoi: [r`$L = 60 - 2K$, donc $Q = K(60 - 2K) = 60K - 2K^2$.`, r`Tu as écrit $L = 120 - 4K$ : il faut diviser par 2, car c'est $2L$ qui vaut $120 - 4K$.`, r`En développant $K(60 - 2K)$, le second terme est $K \times 2K = 2K^2$, pas $2K$.`] },
    { id: 'sg1', notion: 'substitution', gen: () => {
      const S = 2 * entier(2, 10);
      return { enonce: r`La plus grande valeur de $f(x,y) = xy$ sous la contrainte $x + y = ${S}$ est :`, choix: [`$${S * S / 4}$`, `$${S * S}$`, `$${S / 2}$`], bonne: 0,
        pourquoi: [r`$\varphi(x) = x(${S} - x)$ est maximale en $x = ${S / 2}$ : $${S / 2} \times ${S / 2} = ${S * S / 4}$.`,
          r`Tu as pris $x = ${S}$ et $y = ${S}$ : ce point ne respecte pas $x + y = ${S}$.`,
          r`${S / 2} est la valeur de $x$ (et de $y$) à l'optimum. La question porte sur la valeur de $f = xy$.`],
        correction: [[r`On isole $y$ et on remplace.`, r`y = ${S} - x \qquad \varphi(x) = ${S}x - x^2`], [r`On dérive et on annule.`, r`\varphi'(x) = ${S} - 2x = 0 \iff x = ${S / 2}`], [r`$\varphi'' = -2 < 0$ : maximum. On revient à $y$ et à la valeur.`, r`y = ${S / 2} \qquad f = ${S / 2} \times ${S / 2} = ${S * S / 4}`]] };
    } },
    { id: 'sg2', notion: 'substitution', gen: () => {
      let a, b; do { a = entier(2, 6); b = entier(2, 6); } while (a === b || a === 2 * b);
      const k = entier(2, 5), m = 2 * a * b * k;
      return { enonce: r`Un consommateur maximise $U(x,y) = xy$ sous la contrainte de budget $${a}x + ${b}y = ${m}$. La quantité optimale $x$ est :`, choix: [`$${b * k}$`, `$${2 * b * k}$`, `$${a * k}$`], bonne: 0,
        pourquoi: [r`$\varphi'(x) = 0$ donne $x = \dfrac{${m}}{${2 * a}} = ${b * k}$ : la moitié du budget va au premier bien.`,
          r`Tu as mis tout le budget dans le premier bien : $\dfrac{${m}}{${a}} = ${2 * b * k}$. Il ne reste alors rien pour $y$, et $U = 0$.`,
          r`${a * k} est la quantité $y$. Vérifie le budget : $${a} \times ${b * k} + ${b} \times ${a * k} = ${m}$.`],
        correction: [[r`On isole $y$ dans la contrainte.`, r`y = \dfrac{${m} - ${a}x}{${b}}`], [r`On remplace dans $U$.`, r`\varphi(x) = \dfrac{${m}x - ${a}x^2}{${b}}`],
          [r`On dérive et on annule.`, r`\varphi'(x) = \dfrac{${m} - ${2 * a}x}{${b}} = 0 \iff x = \dfrac{${m}}{${2 * a}} = ${b * k}`], [r`On revient à $y$.`, r`y = \dfrac{${m} - ${a} \times ${b * k}}{${b}} = ${a * k}`]] };
    } },
    { id: 'sg3', notion: 'substitution', gen: () => {
      let a, b; do { a = entier(2, 9); b = tirer([2, 4, 5]); } while (a === b);
      const m = b * entier(6, 30);
      return { enonce: r`La contrainte $${a}x + ${b}y = ${m}$ donne :`, choix: [r`$y = ${fr(m / b)} - ${fr(a / b)}x$`, r`$y = ${m} - ${a}x$`, r`$y = ${fr(m / b)} - ${a}x$`], bonne: 0,
        pourquoi: [r`$${b}y = ${m} - ${a}x$, puis on divise tout par ${b}.`, r`Tu as oublié de diviser par ${b} : c'est $${b}y$ qui vaut $${m} - ${a}x$.`, r`Tu as divisé ${m} par ${b} mais pas $${a}x$. Il faut diviser tous les termes : $\dfrac{${a}}{${b}} = ${fr(a / b)}$.`],
        correction: [[r`On passe $${a}x$ de l'autre côté.`, r`${b}y = ${m} - ${a}x`], [r`On divise chaque terme par ${b}.`, r`y = ${fr(m / b)} - ${fr(a / b)}x`]] };
    } },

    // ---------- Lagrangien ----------
    { id: 'l1', notion: 'lagrangien', source: 'prof', num: 705, enonce: r`Pour optimiser $f(x,y)$ sous la contrainte $g(x,y) = 0$, le lagrangien est :`, choix: [r`$F = f \times g$`, r`$F = f'_x + \lambda\,g'_x$`, r`$F = f + \lambda\,g$`], bonne: 2,
      pourquoi: [r`On ne multiplie pas $f$ par $g$ : on ajoute à $f$ la contrainte multipliée par $\lambda$.`, r`C'est le membre de gauche de la première équation de $(S)$, obtenu <b>après</b> avoir dérivé le lagrangien.`, r`Définition 7.4 : $F(x,y,\lambda) = f(x,y) + \lambda\,g(x,y)$.`] },
    { id: 'l2', notion: 'lagrangien', enonce: r`La contrainte de budget est $2x + 4y = 80$. Pour former le lagrangien, on pose :`, choix: [r`$g(x,y) = 2x + 4y - 80$`, r`$g(x,y) = 2x + 4y$`, r`$g(x,y) = 2x + 4y + 80$`], bonne: 0,
      pourquoi: [r`Ainsi $g(x,y) = 0$ redonne exactement $2x + 4y = 80$.`, r`Il manque la constante : avec ce $g$, l'équation $g = 0$ dirait $2x + 4y = 0$.`, r`Erreur de signe : $g = 0$ dirait $2x + 4y = -80$. On passe 80 à gauche, il devient $-80$.`] },
    { id: 'l3', notion: 'lagrangien', enonce: r`Avec $F(x,y,\lambda) = xy + \lambda(2x + 4y - 80)$, l'équation $F'_x = 0$ s'écrit :`, choix: [r`$y + 2\lambda = 0$`, r`$x + 2\lambda = 0$`, r`$y + \lambda = 0$`], bonne: 0,
      pourquoi: [r`$xy$ dérivé par rapport à $x$ donne $y$, et $\lambda \times 2x$ donne $2\lambda$.`, r`La dérivée de $xy$ par rapport à $x$ est $y$, pas $x$.`, r`Tu as oublié le coefficient 2 : la dérivée de $\lambda \times 2x$ par rapport à $x$ est $2\lambda$.`] },
    { id: 'l4', notion: 'lagrangien', enonce: r`Un consommateur maximise $U = xy$ sous $2x + 4y = 80$. Le système $(S)$ donne :`, choix: [r`$x = 20$ et $y = 10$`, r`$x = 10$ et $y = 20$`, r`$x = 40$ et $y = 20$`], bonne: 0,
      pourquoi: [r`$x = -4\lambda$, $y = -2\lambda$ et $\lambda = -5$.`, r`Tu as inversé. Vérifie le budget : $2 \times 10 + 4 \times 20 = 100$, pas 80. Le bien le moins cher est acheté en plus grande quantité.`, r`Tu as oublié un terme en remplaçant : $2(-4\lambda) + 4(-2\lambda) = -16\lambda$, pas $-8\lambda$. Ce point coûterait $80 + 80 = 160$ €.`],
      correction: [[r`Lagrangien.`, r`F = xy + \lambda(2x + 4y - 80)`], [r`Système $(S)$.`, r`y + 2\lambda = 0 \qquad x + 4\lambda = 0 \qquad 2x + 4y = 80`], [r`$x$ et $y$ en fonction de $\lambda$.`, r`x = -4\lambda \qquad y = -2\lambda`], [r`Dans la contrainte.`, r`-8\lambda - 8\lambda = 80 \iff \lambda = -5`], [r`Retour à $x$ et $y$.`, r`x = 20 \qquad y = 10`]] },
    { id: 'l5', notion: 'lagrangien', enonce: r`Pour $U = xy$ sous $2x + 4y = 80$, on a $x = -4\lambda$ et $y = -2\lambda$. Le multiplicateur vaut :`, choix: [r`$\lambda = -5$`, r`$\lambda = 5$`, r`$\lambda = -10$`], bonne: 0,
      pourquoi: [r`$2(-4\lambda) + 4(-2\lambda) = -16\lambda = 80$, donc $\lambda = -5$.`, r`Erreur de signe : $-16\lambda = 80$ donne $\lambda = -5$. Avec $\lambda = 5$, $x$ et $y$ seraient négatifs.`, r`Tu n'as compté qu'un des deux termes : $-8\lambda - 8\lambda = -16\lambda$, pas $-8\lambda$.`] },
    { id: 'l6', notion: 'lagrangien', enonce: r`La plus grande valeur de $f(x,y) = xy$ sous la contrainte $x + 2y = 8$ ($x, y \ge 0$) est :`, choix: ['$8$', '$10$', '$6$'], bonne: 0,
      pourquoi: [r`$(S)$ donne $\lambda = -2$, $x = 4$, $y = 2$ : $f = 8$.`, r`La courbe de niveau $xy = 10$ ne touche pas la droite $x + 2y = 8$ : aucun point de la contrainte ne donne 10.`, r`6 est atteint sur la droite, par exemple en $(2\,;3)$, mais on peut faire mieux : $(4\,;2)$ donne 8.`],
      correction: [[r`Lagrangien.`, r`F = xy + \lambda(x + 2y - 8)`], [r`Système $(S)$.`, r`y + \lambda = 0 \qquad x + 2\lambda = 0 \qquad x + 2y = 8`], [r`On remplace $x = -2\lambda$ et $y = -\lambda$ dans la contrainte.`, r`-4\lambda = 8 \iff \lambda = -2`], [r`Retour à $x$, $y$ et $f$.`, r`x = 4 \qquad y = 2 \qquad f(4\,;2) = 8`]] },
    { id: 'l7', notion: 'lagrangien', enonce: r`On maximise $f(x,y) = xy$ sous $x + 2y = 8$. Sur le graphique, la courbe de niveau $xy = 8$ est tangente à la droite. Que peut-on dire de la courbe de niveau $xy = 10$ ?`, choix: ['Elle ne rencontre pas la droite : 10 est impossible sous la contrainte', 'Elle coupe la droite en deux points', 'Elle est aussi tangente à la droite'], bonne: 0,
      pourquoi: [r`Le maximum sur la droite est 8. Toute courbe de niveau plus haute passe au-dessus de la droite sans la toucher.`, r`Ce sont les courbes de niveau plus basses ($k = 2, 4, 6$) qui coupent la droite en deux points.`, r`Une seule courbe de niveau est tangente à la droite : celle du maximum, $k = 8$.`] },
    { id: 'l8', notion: 'lagrangien', enonce: r`Pour minimiser $C = 3K + 12L$ sous $KL = 36$ ($K, L > 0$), le système $(S)$ donne $\lambda = 1$ ou $\lambda = -1$. On garde $\lambda = -1$ parce que :`, choix: [r`$K = -\dfrac{12}{\lambda}$ et $L = -\dfrac{3}{\lambda}$ doivent être positifs`, 'un multiplicateur de Lagrange est toujours négatif', r`on cherche un minimum, ce qui impose $\lambda < 0$`], bonne: 0,
      pourquoi: [r`Avec $\lambda = 1$ on aurait $K = -12$ et $L = -3$ : impossible pour des quantités.`, r`Il n'existe pas de règle de ce genre. C'est la condition $K, L > 0$ de l'énoncé qui élimine $\lambda = 1$.`, r`La nature du point se lit sur le hessien bordé, pas sur le signe de $\lambda$. Ici c'est $K, L > 0$ qui tranche.`] },
    { id: 'l9', notion: 'lagrangien', enonce: r`Une entreprise minimise $C(K,L) = 3K + 12L$ sous la contrainte $KL = 36$ ($K, L > 0$). La solution est :`, choix: [r`$K = 12$ et $L = 3$`, r`$K = 3$ et $L = 12$`, r`$K = 6$ et $L = 6$`], bonne: 0,
      pourquoi: [r`Coût : $36 + 36 = 72$ €. On utilise beaucoup du facteur le moins cher.`, r`Tu as inversé : ce point coûte $9 + 144 = 153$ €. Le travail est cher (12 €), il en faut peu.`, r`Ce point respecte $KL = 36$, mais il coûte $18 + 72 = 90$ €, plus que 72 €.`],
      correction: [[r`Lagrangien.`, r`F = 3K + 12L + \lambda(KL - 36)`], [r`Système $(S)$.`, r`3 + \lambda L = 0 \qquad 12 + \lambda K = 0 \qquad KL = 36`], [r`$L$ et $K$ en fonction de $\lambda$.`, r`L = -\dfrac{3}{\lambda} \qquad K = -\dfrac{12}{\lambda}`], [r`Dans la contrainte.`, r`\dfrac{36}{\lambda^2} = 36 \iff \lambda = \pm 1`], [r`$K, L > 0$ impose $\lambda = -1$.`, r`K = 12 \qquad L = 3 \qquad C = 72 \text{ €}`]] },
    { id: 'l10', notion: 'lagrangien', enonce: r`Dans le système $(S)$, la troisième équation $F'_\lambda = 0$ est :`, choix: [r`la contrainte elle-même, $g(x,y) = 0$`, r`$\lambda = 0$`, r`$f(x,y) = 0$`], bonne: 0,
      pourquoi: [r`Dériver $f + \lambda g$ par rapport à $\lambda$ donne $g$.`, r`On ne pose pas $\lambda = 0$ : $\lambda$ est une inconnue qu'on calcule.`, r`$f$ ne contient pas $\lambda$ : sa dérivée par rapport à $\lambda$ est nulle. Il reste $g(x,y) = 0$.`] },
    { id: 'l11', notion: 'lagrangien', enonce: r`Une entreprise dépense exactement 120 € en capital $K$ (4 € l'unité) et en travail $L$ (2 € l'unité). Elle maximise $Q(K,L) = KL$. La solution de $(S)$ est :`, choix: [r`$K = 15$, $L = 30$, $\lambda = -7{,}5$`, r`$K = 30$, $L = 15$, $\lambda = -7{,}5$`, r`$K = 30$, $L = 60$, $\lambda = -15$`], bonne: 0,
      pourquoi: [r`$K = -2\lambda$, $L = -4\lambda$ et $-16\lambda = 120$.`, r`Tu as inversé $K$ et $L$. Vérifie le budget : $4 \times 30 + 2 \times 15 = 150$, pas 120.`, r`Tu as oublié un terme : $4(-2\lambda) + 2(-4\lambda) = -16\lambda$, pas $-8\lambda$. Ce point coûterait 240 €.`],
      correction: [[r`Contrainte et lagrangien.`, r`g = 4K + 2L - 120 \qquad F = KL + \lambda(4K + 2L - 120)`], [r`Système $(S)$.`, r`L + 4\lambda = 0 \qquad K + 2\lambda = 0 \qquad 4K + 2L = 120`], [r`$K$ et $L$ en fonction de $\lambda$.`, r`K = -2\lambda \qquad L = -4\lambda`], [r`Dans la contrainte.`, r`-8\lambda - 8\lambda = 120 \iff \lambda = -7{,}5`], [r`Retour à $K$, $L$ et $Q$.`, r`K = 15 \qquad L = 30 \qquad Q = 450`]] },
    { id: 'l12', notion: 'lagrangien', enonce: r`Une entreprise utilise des quantités $x, y > 0$ de deux facteurs telles que $xy = 16$. Son coût est $C(x,y) = 2x + 8y$. Le coût minimal est :`, choix: [r`32 €, atteint en $(8\,;2)$`, r`68 €, atteint en $(2\,;8)$`, r`40 €, atteint en $(4\,;4)$`], bonne: 0,
      pourquoi: [r`$(S)$ donne $\lambda = -1$, $x = 8$, $y = 2$ : $C = 16 + 16 = 32$ €.`, r`Tu as inversé $x$ et $y$ : le facteur à 8 € est le plus cher, il en faut peu.`, r`$(4\,;4)$ respecte $xy = 16$, mais $(8\,;2)$ aussi, et il coûte moins cher : 32 €.`],
      correction: [[r`Lagrangien.`, r`F = 2x + 8y + \lambda(xy - 16)`], [r`Système $(S)$.`, r`2 + \lambda y = 0 \qquad 8 + \lambda x = 0 \qquad xy = 16`], [r`$y = -\dfrac{2}{\lambda}$ et $x = -\dfrac{8}{\lambda}$, dans la contrainte.`, r`\dfrac{16}{\lambda^2} = 16 \iff \lambda = \pm 1`], [r`$x, y > 0$ impose $\lambda = -1$.`, r`x = 8 \qquad y = 2 \qquad C = 32 \text{ €}`], [r`Nature : $g'_x = y = 2$, $g'_y = x = 8$, $F''_{xy} = \lambda = -1$.`, r`\Delta = 2 \times 2 \times 8 \times (-1) = -32 < 0 \;:\; \text{minimum}`]] },
    { id: 'lg1', notion: 'lagrangien', gen: () => {
      let a, b; do { a = entier(2, 5); b = entier(2, 5); } while (a === b);
      const k = entier(2, 6), m = 2 * a * b * k;
      return { enonce: r`Un consommateur maximise $U(x,y) = xy$ sous la contrainte $${a}x + ${b}y = ${m}$. Avec $F = xy + \lambda(${a}x + ${b}y - ${m})$, le multiplicateur vaut :`,
        choix: [r`$\lambda = -${k}$`, r`$\lambda = ${k}$`, r`$\lambda = -${2 * k}$`], bonne: 0,
        pourquoi: [r`$x = -${b}\lambda$, $y = -${a}\lambda$, puis $-${2 * a * b}\lambda = ${m}$.`,
          r`Erreur de signe : $-${2 * a * b}\lambda = ${m}$ donne $\lambda = -${k}$. Avec $\lambda > 0$, $x$ et $y$ seraient négatifs.`,
          r`Tu n'as compté qu'un des deux termes : $${a}(-${b}\lambda) + ${b}(-${a}\lambda) = -${2 * a * b}\lambda$, pas $-${a * b}\lambda$.`],
        correction: [[r`Système $(S)$.`, r`y + ${a}\lambda = 0 \qquad x + ${b}\lambda = 0 \qquad ${a}x + ${b}y = ${m}`], [r`$x$ et $y$ en fonction de $\lambda$.`, r`x = -${b}\lambda \qquad y = -${a}\lambda`],
          [r`Dans la contrainte.`, r`${a}(-${b}\lambda) + ${b}(-${a}\lambda) = ${m} \iff -${2 * a * b}\lambda = ${m} \iff \lambda = -${k}`], [r`Retour à $x$ et $y$.`, r`x = ${b * k} \qquad y = ${a * k} \qquad U = ${fr(a * b * k * k)}`]] };
    } },
    { id: 'lg2', notion: 'lagrangien', gen: () => {
      const [a, b] = tirer(PRIX), t = tirer([1, 2]), Q = a * b * t * t;
      return { enonce: r`Une entreprise doit respecter $KL = ${Q}$ ($K, L > 0$). Le capital coûte ${a} € l'unité, le travail ${b} € : $C(K,L) = ${a}K + ${b}L$. Le coût minimal est :`,
        choix: [`${nb(2 * a * b * t)} €`, `${nb((a * a + b * b) * t)} €`, `${nb(a * b * t)} €`], bonne: 0,
        pourquoi: [r`$(S)$ donne $K = ${b * t}$ et $L = ${a * t}$ : $C = ${a * b * t} + ${a * b * t} = ${fr(2 * a * b * t)}$ €.`,
          r`Tu as inversé $K$ et $L$. De $${b} + \lambda K = 0$ on tire $K = -\dfrac{${b}}{\lambda}$ : c'est le prix de l'<b>autre</b> facteur qui apparaît.`,
          r`Tu n'as compté qu'un des deux termes. $${a}K = ${a * b * t}$, et il faut ajouter $${b}L = ${a * b * t}$.`],
        correction: [[r`Lagrangien.`, r`F = ${a}K + ${b}L + \lambda(KL - ${Q})`], [r`Système $(S)$.`, r`${a} + \lambda L = 0 \qquad ${b} + \lambda K = 0 \qquad KL = ${Q}`],
          [r`$L$ et $K$ en fonction de $\lambda$.`, r`L = -\dfrac{${a}}{\lambda} \qquad K = -\dfrac{${b}}{\lambda}`], [r`Dans la contrainte.`, r`\dfrac{${a * b}}{\lambda^2} = ${Q} \iff \lambda^2 = ${fr(1 / (t * t))}`],
          [r`$K, L > 0$ impose $\lambda < 0$.`, r`\lambda = ${fr(-1 / t)} \qquad K = ${b * t} \qquad L = ${a * t}`], [r`Coût minimal.`, r`C = ${a} \times ${b * t} + ${b} \times ${a * t} = ${fr(2 * a * b * t)} \text{ €}`]] };
    } },
    { id: 'lg3', notion: 'lagrangien', gen: () => {
      const a = entier(2, 9), b = entier(2, 9), m = 10 * entier(4, 20);
      return { enonce: r`La contrainte est $${a}x + ${b}y = ${m}$. Pour former le lagrangien $F = f + \lambda g$, on pose :`,
        choix: [r`$g(x,y) = ${a}x + ${b}y - ${m}$`, r`$g(x,y) = ${a}x + ${b}y + ${m}$`, r`$g(x,y) = ${a}x + ${b}y$`], bonne: 0,
        pourquoi: [r`Ainsi $g(x,y) = 0$ redonne exactement la contrainte.`, r`Erreur de signe : avec ce $g$, l'équation $g = 0$ dirait $${a}x + ${b}y = -${m}$.`, r`Il manque la constante : avec ce $g$, l'équation $g = 0$ dirait $${a}x + ${b}y = 0$.`] };
    } },

    // ---------- Hessien bordé ----------
    { id: 'b1', notion: 'borde', source: 'prof', num: 707, enonce: r`Si le hessien bordé vérifie $\Delta < 0$ en un point critique du lagrangien, alors $f$ présente sous la contrainte :`, choix: ['un maximum local', 'un minimum local', 'aucune conclusion'], bonne: 1,
      pourquoi: [r`C'est l'inverse : le maximum correspond à $\Delta > 0$.`, r`$\Delta < 0$ : minimum local strict sous la contrainte.`, r`On ne peut pas conclure seulement quand $\Delta = 0$.`] },
    { id: 'b2', notion: 'borde', enonce: r`Si le hessien bordé vérifie $\Delta > 0$ en un point critique du lagrangien, alors $f$ présente sous la contrainte :`, choix: ['un maximum local', 'un minimum local', 'un point-selle'], bonne: 0,
      pourquoi: [r`$\Delta > 0$ : maximum local strict sous la contrainte (exemple : utilité, $\Delta = 16$).`, r`Attention, le sens est inversé par rapport à $f''_{x^2}$ : ici « positif » va avec maximum.`, r`Le point-selle appartient au test sans contrainte ($H < 0$). La Proposition 7.5 ne propose que maximum, minimum ou pas de conclusion.`] },
    { id: 'b3', notion: 'borde', enonce: r`Le déterminant $\begin{vmatrix} 0 & 2 & 4 \\ 2 & 0 & 1 \\ 4 & 1 & 0 \end{vmatrix}$ vaut :`, choix: ['$16$', '$8$', '$-16$'], bonne: 0,
      pourquoi: [r`$-2(0 - 4) + 4(2 - 0) = 8 + 8 = 16$.`, r`Tu n'as compté qu'un des deux morceaux du développement. Chacun vaut 8.`, r`Erreur de signe : $-2 \times (0 - 4) = +8$, pas $-8$.`],
      correction: [[r`On développe selon la première ligne (le premier terme est nul).`, r`\Delta = -2\,(2 \times 0 - 1 \times 4) + 4\,(2 \times 1 - 0 \times 4)`], [r`On calcule.`, r`\Delta = -2 \times (-4) + 4 \times 2 = 16`]] },
    { id: 'b4', notion: 'borde', enonce: r`Pour $F = 3K + 12L + \lambda(KL - 36)$ au point $K = 12$, $L = 3$, $\lambda = -1$, la dérivée seconde $F''_{KL}$ vaut :`, choix: ['$-1$', '$1$', '$0$'], bonne: 0,
      pourquoi: [r`$F'_K = 3 + \lambda L$, puis on dérive par rapport à $L$ : $F''_{KL} = \lambda = -1$.`, r`$F''_{KL} = \lambda$, et ici $\lambda = -1$. Le 1 serait la dérivée croisée de $KL$ seul, sans le $\lambda$ devant.`, r`Tu as dérivé $C = 3K + 12L$ seulement. Dans $\Delta$, ce sont les dérivées secondes de $F$, et le terme $\lambda KL$ compte.`] },
    { id: 'b5', notion: 'borde', enonce: r`Pour $C = 3K + 12L$ sous $KL = 36$, on trouve $\Delta = -72$ au point $(12\,;3)$. Ce point est :`, choix: ['un minimum local sous la contrainte', 'un maximum local sous la contrainte', 'un point-selle'], bonne: 0,
      pourquoi: [r`$\Delta < 0$ : minimum local. Le coût minimal est 72 €.`, r`Le maximum correspond à $\Delta > 0$. Ici $\Delta = -72 < 0$.`, r`Le point-selle appartient au test sans contrainte ($H < 0$). Avec le hessien bordé, $\Delta < 0$ signifie minimum.`] },
    { id: 'b6', notion: 'borde', enonce: r`Pour classer un point critique sous contrainte, appliquer le test sans contrainte (le nombre $H$) au lagrangien $F$ :`, choix: ["n'est pas valable : il faut le hessien bordé", 'donne toujours la même conclusion que le hessien bordé', r`est valable dès que $H \neq 0$`], bonne: 0,
      pourquoi: [r`Remarque du cours : pour $xy$ sous $x + y = 10$, $H = -1$ suggérerait un point-selle alors que $(5\,;5)$ est un maximum.`, r`Contre-exemple du cours : $xy$ sous $x + y = 10$. $H = -1 < 0$ dirait « point-selle », $\Delta = 2 > 0$ dit « maximum », et c'est $\Delta$ qui a raison.`, r`Dans le contre-exemple du cours, $H = -1 \neq 0$ et la conclusion est pourtant fausse.`] },
    { id: 'b7', notion: 'borde', enonce: r`Dans le hessien bordé $\Delta$, les dérivées secondes du carré en bas à droite sont celles :`, choix: [r`du lagrangien $F$`, r`de la fonction objectif $f$`, r`de la contrainte $g$`], bonne: 0,
      pourquoi: [r`$F''_{x^2}$, $F''_{xy}$ et $F''_{y^2}$ : elles tiennent compte de $f$ et de $\lambda g$.`, r`Pas $f$ seule : pour $C = 3K + 12L$ sous $KL = 36$, les dérivées secondes de $C$ sont nulles, mais $F''_{KL} = \lambda$.`, r`De $g$ on ne prend que les dérivées <b>premières</b> $g'_x$ et $g'_y$, placées sur le bord.`] },
    { id: 'b8', notion: 'borde', enonce: r`Un consommateur maximise $U = xy$ sous $3x + 5y = 150$. Le hessien bordé $\Delta$ vaut :`, choix: ['$30$', '$15$', '$-30$'], bonne: 0,
      pourquoi: [r`$-3(0 - 5) + 5(3 - 0) = 15 + 15 = 30 > 0$ : maximum.`, r`Tu n'as compté qu'un des deux morceaux du développement. Chacun vaut 15.`, r`Erreur de signe : $-3 \times (0 - 5) = +15$. Et $\Delta < 0$ annoncerait un minimum, alors qu'on maximise.`],
      correction: [[r`Le bord : $g = 3x + 5y - 150$.`, r`g'_x = 3 \qquad g'_y = 5`], [r`Dérivées secondes de $F = xy + \lambda(3x + 5y - 150)$.`, r`F''_{x^2} = 0 \qquad F''_{y^2} = 0 \qquad F''_{xy} = 1`], [r`Déterminant.`, r`\Delta = \begin{vmatrix} 0 & 3 & 5 \\ 3 & 0 & 1 \\ 5 & 1 & 0 \end{vmatrix} = -3\,(0 - 5) + 5\,(3 - 0) = 30`], [r`$\Delta > 0$ : maximum local sous la contrainte.`, r`U(25\,;15) = 375`]] },
    { id: 'b9', notion: 'borde', enonce: r`On minimise $C = 6K + 4L$ sous $KL = 24$. Le système $(S)$ donne $K = 4$, $L = 6$, $\lambda = -1$. Le hessien bordé $\Delta$ vaut :`, choix: ['$-48$', '$48$', '$-24$'], bonne: 0,
      pourquoi: [r`$g'_K = 6$, $g'_L = 4$, $F''_{KL} = -1$ : $\Delta = 2 \times 6 \times 4 \times (-1) = -48 < 0$, minimum.`, r`Tu as pris $F''_{KL} = 1$. Or $F''_{KL} = \lambda = -1$.`, r`Tu n'as compté qu'un des deux morceaux du développement. Chacun vaut $-24$.`],
      correction: [[r`Le bord : $g = KL - 24$, au point $(4\,;6)$.`, r`g'_K = L = 6 \qquad g'_L = K = 4`], [r`Dérivées secondes de $F = 6K + 4L + \lambda(KL - 24)$.`, r`F''_{KK} = 0 \qquad F''_{LL} = 0 \qquad F''_{KL} = \lambda = -1`], [r`Déterminant.`, r`\Delta = \begin{vmatrix} 0 & 6 & 4 \\ 6 & 0 & -1 \\ 4 & -1 & 0 \end{vmatrix} = -6\,(0 + 4) + 4\,(-6 - 0) = -48`], [r`$\Delta < 0$ : minimum local sous la contrainte.`, r`C(4\,;6) = 48 \text{ €}`]] },
    { id: 'bg1', notion: 'borde', gen: () => {
      const a = entier(2, 6), b = entier(2, 6), m = 10 * entier(4, 20);
      return { enonce: r`On maximise $U(x,y) = xy$ sous la contrainte $${a}x + ${b}y = ${m}$. Le hessien bordé $\Delta$ vaut :`, choix: [`$${2 * a * b}$`, `$${a * b}$`, `$${-2 * a * b}$`], bonne: 0,
        pourquoi: [r`$-${a}(0 - ${b}) + ${b}(${a} - 0) = ${a * b} + ${a * b} = ${2 * a * b} > 0$ : maximum.`, r`Tu n'as compté qu'un des deux morceaux du développement. Chacun vaut ${a * b}.`, r`Erreur de signe : $-${a} \times (0 - ${b}) = +${a * b}$. Et $\Delta < 0$ annoncerait un minimum.`],
        correction: [[r`Le bord : $g = ${a}x + ${b}y - ${m}$.`, r`g'_x = ${a} \qquad g'_y = ${b}`], [r`Dérivées secondes de $F = xy + \lambda g$.`, r`F''_{x^2} = 0 \qquad F''_{y^2} = 0 \qquad F''_{xy} = 1`],
          [r`Déterminant, développé selon la première ligne.`, r`\Delta = \begin{vmatrix} 0 & ${a} & ${b} \\ ${a} & 0 & 1 \\ ${b} & 1 & 0 \end{vmatrix} = -${a}\,(0 - ${b}) + ${b}\,(${a} - 0) = ${2 * a * b}`]] };
    } },
    { id: 'bg2', notion: 'borde', gen: () => {
      let a, b, p, q, s, v; do { a = entier(1, 4); b = entier(1, 4); p = entier(-2, 2); s = entier(-2, 2); q = entier(-3, 3); v = 2 * a * b * q - a * a * s - b * b * p; } while (v === 0);
      const nat = x => (x > 0 ? 'maximum' : 'minimum');
      return { enonce: r`En un point critique du lagrangien, le hessien bordé est $$\Delta = \begin{vmatrix} 0 & ${a} & ${b} \\ ${a} & ${p} & ${q} \\ ${b} & ${q} & ${s} \end{vmatrix}$$ Alors :`,
        choix: [r`$\Delta = ${v}$ : ${nat(v)} local sous la contrainte`, r`$\Delta = ${v}$ : ${nat(-v)} local sous la contrainte`, r`$\Delta = ${-v}$ : ${nat(-v)} local sous la contrainte`], bonne: 0,
        pourquoi: [r`$\Delta = ${v}$ est ${v > 0 ? 'positif' : 'négatif'} : ${nat(v)} local.`,
          r`Le calcul est juste, mais la lecture est inversée : $\Delta > 0$ donne un maximum, $\Delta < 0$ un minimum.`,
          r`Erreur de signe dans le développement : $\Delta = -${a} \times ${par(a * s - q * b)} + ${b} \times ${par(a * q - p * b)} = ${v}$.`],
        correction: [[r`On développe selon la première ligne (le premier terme est nul).`, r`\Delta = -${a}\,\big(${a} \times ${par(s)} - ${par(q)} \times ${b}\big) + ${b}\,\big(${a} \times ${par(q)} - ${par(p)} \times ${b}\big)`],
          [r`On calcule chaque parenthèse.`, r`\Delta = -${a} \times ${par(a * s - q * b)} + ${b} \times ${par(a * q - p * b)} = ${v}`],
          [r`On lit le signe.`, r`\Delta ${v > 0 ? '>' : '<'} 0 \;:\; \text{${nat(v)} local sous la contrainte}`]] };
    } },
    { id: 'bg3', notion: 'borde', gen: () => {
      const [a, b] = tirer(PRIX), Q = a * b;
      return { enonce: r`On minimise $C = ${a}K + ${b}L$ sous $KL = ${Q}$. Le système $(S)$ donne $K = ${b}$, $L = ${a}$ et $\lambda = -1$. Le hessien bordé $\Delta$ vaut :`, choix: [`$${-2 * a * b}$`, `$${2 * a * b}$`, `$${-a * b}$`], bonne: 0,
        pourquoi: [r`$g'_K = L = ${a}$, $g'_L = K = ${b}$, $F''_{KL} = \lambda = -1$ : $\Delta = 2 \times ${a} \times ${b} \times (-1) = ${-2 * a * b}$.`,
          r`Tu as pris $F''_{KL} = 1$. Or $F = ${a}K + ${b}L + \lambda(KL - ${Q})$ donne $F''_{KL} = \lambda = -1$.`,
          r`Tu n'as compté qu'un des deux morceaux du développement. Chacun vaut $${-a * b}$.`],
        correction: [[r`Le bord : $g = KL - ${Q}$, au point $${pt(b, a)}$.`, r`g'_K = L = ${a} \qquad g'_L = K = ${b}`], [r`Dérivées secondes de $F$.`, r`F''_{KK} = 0 \qquad F''_{LL} = 0 \qquad F''_{KL} = \lambda = -1`],
          [r`Déterminant, développé selon la première ligne.`, r`\Delta = \begin{vmatrix} 0 & ${a} & ${b} \\ ${a} & 0 & -1 \\ ${b} & -1 & 0 \end{vmatrix} = -${a}\,(0 + ${b}) + ${b}\,(-${a} - 0) = ${-2 * a * b}`],
          [r`$\Delta < 0$ : minimum local sous la contrainte.`, r`C = ${a} \times ${b} + ${b} \times ${a} = ${2 * a * b} \text{ €}`]] };
    } },

    // ---------- Interprétation ----------
    { id: 'i1', notion: 'interpretation', source: 'prof', num: 706, enonce: r`À l'optimum sous contrainte, les gradients $\nabla f$ et $\nabla g$ sont :`, choix: ['parallèles', 'orthogonaux', 'égaux'], bonne: 0,
      pourquoi: [r`$\nabla f = -\lambda\,\nabla g$ : l'un est un multiple de l'autre.`, r`Orthogonal, c'est la position d'un gradient par rapport à sa propre courbe de niveau. Entre eux, $\nabla f$ et $\nabla g$ sont parallèles.`, r`Égaux seulement si $\lambda = -1$. En général ils ont la même direction, pas la même longueur.`] },
    { id: 'i2', notion: 'interpretation', enonce: r`À l'optimum sous contrainte, la courbe de niveau de $f$ et la courbe de contrainte sont :`, choix: ['tangentes', 'perpendiculaires', 'confondues'], bonne: 0,
      pourquoi: [r`La contrainte touche la courbe de niveau sans la traverser.`, r`Si elles se croisaient à angle droit, la contrainte traverserait la courbe de niveau : on pourrait encore améliorer $f$.`, r`Elles n'ont qu'un point commun, celui de l'optimum : par exemple $xy = 25$ et $x + y = 10$ se touchent seulement en $(5\,;5)$.`] },
    { id: 'i3', notion: 'interpretation', enonce: r`À l'optimum du consommateur (prix $p_x$ et $p_y$), le taux marginal de substitution $\dfrac{U'_x}{U'_y}$ est égal à :`, choix: [r`$\dfrac{p_x}{p_y}$`, r`$\dfrac{p_y}{p_x}$`, r`$p_x \times p_y$`], bonne: 0,
      pourquoi: [r`$U'_x = -\lambda\,p_x$ et $U'_y = -\lambda\,p_y$ : en divisant, $\lambda$ disparaît.`, r`Le rapport est dans le même ordre des deux côtés : $x$ en haut, $y$ en bas.`, r`C'est un <b>rapport</b> des prix, pas un produit.`] },
    { id: 'i4', notion: 'interpretation', enonce: r`Un consommateur maximise son utilité sous une contrainte de budget, avec $F = U + \lambda g$. Il trouve $\lambda = -5$. Cela signifie que :`, choix: ["un euro de budget en plus augmente l'utilité maximale d'environ 5", "il faut 5 euros de plus pour gagner 1 d'utilité", "l'utilité maximale vaut 5"], bonne: 0,
      pourquoi: [r`$-\lambda = 5$ est l'utilité marginale du revenu.`, r`C'est l'inverse : 1 euro de plus rapporte environ 5 d'utilité.`, r`$-\lambda$ n'est pas l'utilité maximale, c'est sa <b>variation</b> quand le budget augmente d'un euro.`] },
    { id: 'i5', notion: 'interpretation', enonce: r`Pour $U = xy$ sous $3x + 5y = 150$, on trouve $U^* = 375$ et $\lambda = -5$. Si le budget passe à 151 €, l'utilité maximale devient environ :`, choix: ['$380$', '$376$', '$370$'], bonne: 0,
      pourquoi: [r`$375 + (-\lambda) \times 1 = 375 + 5 = 380$. La valeur exacte est $380{,}02$.`, r`Tu as ajouté 1, le nombre d'euros. Chaque euro rapporte $-\lambda = 5$.`, r`Tu as ajouté $\lambda = -5$ au lieu de $-\lambda = 5$. Plus de budget ne peut pas faire baisser l'utilité maximale.`],
      correction: [[r`On lit l'utilité marginale du revenu.`, r`-\lambda = 5`], [r`Un euro de plus rapporte environ $-\lambda$.`, r`U^*(151) \approx 375 + 5 = 380`], [r`Valeur exacte, avec $x = \dfrac{m}{6}$ et $y = \dfrac{m}{10}$.`, r`U^*(151) = \dfrac{151^2}{60} \approx 380{,}02`]] },
    { id: 'i6', notion: 'interpretation', enonce: r`Pour produire 24 unités ($KL = 24$), le coût minimal est de 48 € et $\lambda = -1$. Le coût minimal pour produire 25 unités est environ :`, choix: ['49 €', '47 €', '50 €'], bonne: 0,
      pourquoi: [r`$48 + (-\lambda) \times 1 = 49$ €. La valeur exacte est $12\sqrt{50/3} \approx 48{,}99$ €.`, r`Tu as ajouté $\lambda = -1$ au lieu de $-\lambda = 1$. Produire plus ne peut pas coûter moins.`, r`Tu as fait une règle de trois : $48 \times \dfrac{25}{24} = 50$. Le coût minimal n'est pas proportionnel à la production : c'est $-\lambda = 1$ qui donne le coût de l'unité en plus.`],
      correction: [[r`$-\lambda$ est le coût d'une unité produite en plus.`, r`-\lambda = 1`], [r`Estimation.`, r`C^*(25) \approx 48 + 1 = 49 \text{ €}`], [r`Valeur exacte avec $C^*(Q) = 12\sqrt{\dfrac{2Q}{3}}$.`, r`C^*(25) = 12\sqrt{\dfrac{50}{3}} \approx 48{,}99 \text{ €}`]] },
    { id: 'i7', notion: 'interpretation', enonce: r`Pour $f = xy$ sous $g = x + 2y - 8 = 0$, l'optimum est $(4\,;2)$. En ce point, $\nabla f = (2\,;4)$ et $\nabla g = (1\,;2)$. Donc :`, choix: [r`$\nabla f = 2\,\nabla g$ : les gradients sont parallèles`, r`$\nabla f = \nabla g$ : les gradients sont égaux`, r`les gradients sont orthogonaux`], bonne: 0,
      pourquoi: [r`$(2\,;4) = 2 \times (1\,;2)$, et $2 = -\lambda$ puisque $\lambda = -2$.`, r`$(2\,;4)$ et $(1\,;2)$ ne sont pas égaux : l'un est le double de l'autre. Parallèles, pas égaux.`, r`Orthogonaux voudrait dire un produit scalaire nul. Ici $2 \times 1 + 4 \times 2 = 10$.`] },
    { id: 'i8', notion: 'interpretation', enonce: r`Une entreprise maximise sa production $Q = KL$ avec un budget de 120 €. Elle trouve $Q^* = 450$ et $\lambda = -7{,}5$. Comment interpréter $-\lambda = 7{,}5$ ?`, choix: ["Un euro de budget en plus augmente la production maximale d'environ 7,5 unités", "Un euro de budget en plus diminue la production maximale d'environ 7,5 unités", "Chaque unité produite coûte 7,5 €"], bonne: 0,
      pourquoi: [r`Vérification : avec 121 €, $Q^* = \dfrac{121^2}{32} \approx 457{,}5$.`, r`Plus de budget ne peut pas faire baisser la production maximale. C'est $-\lambda$, positif, qui mesure le gain.`, r`$-\lambda$ se lit dans l'autre sens : ce que rapporte un euro de plus, en unités produites.`] },
    { id: 'i9', notion: 'interpretation', enonce: r`Un consommateur a pour utilité $U = xy$, avec des prix de 3 € et 5 €. À l'optimum $(25\,;15)$, le taux marginal de substitution $\dfrac{U'_x}{U'_y}$ vaut :`, choix: [r`$\dfrac{3}{5}$`, r`$\dfrac{5}{3}$`, r`$375$`], bonne: 0,
      pourquoi: [r`$U'_x = y = 15$ et $U'_y = x = 25$ : $\dfrac{15}{25} = \dfrac{3}{5}$, le rapport des prix.`, r`Tu as inversé : $U'_x = y$ (pas $x$), donc le rapport est $\dfrac{y}{x} = \dfrac{15}{25}$.`, r`375 est l'utilité $U = xy$, pas le TMS.`] },
    { id: 'ig1', notion: 'interpretation', gen: () => {
      const a = entier(2, 5), b = entier(2, 5), k = entier(2, 6), m = 2 * a * b * k, U = a * b * k * k, dm = tirer([1, 2]);
      return { enonce: r`Un consommateur maximise $U = xy$ sous $${a}x + ${b}y = ${m}$. Il trouve $U^* = ${fr(U)}$ et $\lambda = -${k}$. Si son budget passe à ${m + dm} €, son utilité maximale devient environ :`,
        choix: [`$${fr(U + k * dm)}$`, `$${fr(U + dm)}$`, `$${fr(U - k * dm)}$`], bonne: 0,
        pourquoi: [r`$${fr(U)} + ${k} \times ${dm} = ${fr(U + k * dm)}$ : chaque euro en plus rapporte environ $-\lambda = ${k}$.`,
          r`Tu as ajouté le nombre d'euros. Chaque euro rapporte $-\lambda = ${k}$ d'utilité, pas 1.`,
          r`Tu as utilisé $\lambda = -${k}$ au lieu de $-\lambda = ${k}$. Plus de budget ne peut pas faire baisser l'utilité maximale.`],
        correction: [[r`Utilité marginale du revenu.`, r`-\lambda = ${k}`], [r`Estimation pour ${dm} euro${dm > 1 ? 's' : ''} de plus.`, r`U^* \approx ${fr(U)} + ${k} \times ${dm} = ${fr(U + k * dm)}`],
          [r`Pour comparer, la valeur exacte.`, r`\dfrac{${m + dm}}{${2 * a}} \times \dfrac{${m + dm}}{${2 * b}} \approx ${fr((m + dm) ** 2 / (4 * a * b), 2)}`]] };
    } },
    { id: 'ig2', notion: 'interpretation', gen: () => {
      let px, py; do { px = entier(2, 6); py = entier(2, 6); } while (px === py);
      const k = entier(2, 6), x = k * py, y = k * px;
      return { enonce: r`Un consommateur a pour utilité $U(x,y) = xy$. Les prix sont $p_x = ${px}$ € et $p_y = ${py}$ €. À l'optimum, il achète $x = ${x}$ unités du premier bien. La quantité $y$ du second bien est :`,
        choix: [`$${y}$`, `$${fr(x * py / px, 2)}$`, `$${x}$`], bonne: 0,
        pourquoi: [r`TMS $= \dfrac{U'_x}{U'_y} = \dfrac{y}{x} = \dfrac{${px}}{${py}}$, donc $y = ${x} \times \dfrac{${px}}{${py}} = ${y}$.`,
          r`Tu as inversé le rapport des prix : $\dfrac{y}{x} = \dfrac{p_x}{p_y}$, pas $\dfrac{p_y}{p_x}$.`,
          r`$y = x$ seulement si les deux prix sont égaux. Ici $\dfrac{y}{x} = \dfrac{${px}}{${py}}$.`],
        correction: [[r`Utilités marginales de $U = xy$.`, r`U'_x = y \qquad U'_y = x`], [r`À l'optimum, le TMS est égal au rapport des prix.`, r`\dfrac{y}{x} = \dfrac{${px}}{${py}}`], [r`On isole $y$.`, r`y = ${x} \times \dfrac{${px}}{${py}} = ${y}`]] };
    } },
    { id: 'ig3', notion: 'interpretation', gen: () => {
      const [a, b] = tirer(PRIX), t = tirer([1, 2]), Q = a * b * t * t, C = 2 * a * b * t;
      return { enonce: r`Une entreprise minimise $C = ${a}K + ${b}L$ sous la contrainte de production $KL = ${Q}$. Elle trouve un coût minimal de ${nb(C)} € et $\lambda = ${fr(-1 / t)}$. Le coût minimal pour produire une unité de plus ($KL = ${Q + 1}$) est environ :`,
        choix: [`${nb(C + 1 / t)} €`, `${nb(C - 1 / t)} €`, `${nb(C + 2 / t)} €`], bonne: 0,
        pourquoi: [r`$${fr(C)} + (-\lambda) \times 1 = ${fr(C + 1 / t)}$ €.`,
          r`Tu as ajouté $\lambda$ au lieu de $-\lambda$. Produire plus ne peut pas coûter moins.`,
          r`Tu as fait une règle de trois ($${fr(C)} \times \dfrac{${Q + 1}}{${Q}}$). Le coût minimal n'est pas proportionnel à la production : l'unité en plus coûte environ $-\lambda = ${fr(1 / t)}$ €.`],
        correction: [[r`$-\lambda$ est le coût d'une unité produite en plus.`, r`-\lambda = ${fr(1 / t)}`], [r`Estimation.`, r`C^* \approx ${fr(C)} + ${fr(1 / t)} = ${fr(C + 1 / t)} \text{ €}`],
          [r`Pour comparer, la valeur exacte est $2\sqrt{${a} \times ${b} \times ${Q + 1}}$.`, r`2\sqrt{${fr(a * b * (Q + 1))}} \approx ${fr(2 * Math.sqrt(a * b * (Q + 1)), 2)} \text{ €}`]] };
    } },

    // ---------- Questions de cours (ajout du 2 décembre) ----------
    // Points critiques
    { id: 'kc1', notion: 'critique', enonce: r`Par définition, $f$ admet un maximum local en $M_0$ lorsqu'il existe un voisinage $V$ de $M_0$ tel que :`, choix: [r`$f(M) \le f(M_0)$ pour tout $M \in V$`, r`$f(M) \ge f(M_0)$ pour tout $M \in V$`, r`$\nabla f(M) = (0\,;0)$ pour tout $M \in V$`], bonne: 0,
      pourquoi: [r`Définition 7.1 : $f(M_0)$ est la plus grande valeur parmi les points voisins de $M_0$.`, r`Avec $\ge$, tous les voisins sont plus hauts : c'est la définition d'un <b>minimum</b> local.`, r`Un gradient nul sur tout un voisinage voudrait dire que $f$ y est constante. La définition compare des <b>valeurs</b> de $f$.`] },
    { id: 'kc2', notion: 'critique', enonce: r`Pour qu'un point intérieur $M_0$ soit un extremum local de $f$ (différentiable), le fait d'être un point critique est une condition :`, choix: ['nécessaire, mais non suffisante', 'suffisante, mais non nécessaire', 'nécessaire et suffisante'], bonne: 0,
      pourquoi: [r`Proposition 7.1 : extremum local $\Rightarrow$ point critique. La réciproque est fausse, comme pour $f'(x_0) = 0$ à une variable.`, r`C'est l'inverse : tout extremum local intérieur est un point critique, mais un point critique peut être un point-selle.`, r`Elle n'est pas suffisante : $(0\,;0)$ est un point critique de $x^2 - y^2$ sans être un extremum.`] },
    { id: 'kc3', notion: 'critique', enonce: r`En un point critique $M_0$, la différentielle de $f$ vérifie :`, choix: [r`$df(M_0) = 0$ : au premier ordre, $f$ ne varie dans aucune direction`, r`$df(M_0) = dx + dy$`, r`$df(M_0) > 0$ pour tout déplacement`], bonne: 0,
      pourquoi: [r`$df = f'_x\,dx + f'_y\,dy$, et les deux dérivées partielles sont nulles : le plan tangent est horizontal.`, r`Ce serait le cas si $f'_x(M_0) = f'_y(M_0) = 1$. En un point critique, les deux dérivées partielles valent 0.`, r`En un point critique, $f'_x = f'_y = 0$, donc $df = 0$ quel que soit le déplacement.`] },
    { id: 'kc4', notion: 'critique', enonce: r`Un point-selle est un point critique $M_0$ tel que :`, choix: [r`dans tout voisinage de $M_0$, $f$ prend des valeurs plus grandes et des valeurs plus petites que $f(M_0)$`, r`$f(M) \ge f(M_0)$ pour tous les points $M$ voisins de $M_0$`, r`le plan tangent en $M_0$ n'est pas horizontal`], bonne: 0,
      pourquoi: [r`Ni maximum ni minimum. Pour $x^2 - y^2$ en $(0\,;0)$ : $f$ monte le long de l'axe des $x$ et descend le long de l'axe des $y$.`, r`Ça, c'est un minimum local.`, r`En un point-selle, le plan tangent <b>est</b> horizontal (c'est un point critique), et pourtant il n'y a pas d'extremum.`] },

    // Test du second ordre
    { id: 'kh1', notion: 'hessien', enonce: r`Le test du second ordre (Proposition 7.2) s'applique :`, choix: [r`en un point critique de $f$`, r`en n'importe quel point du domaine`, r`seulement aux points où $H = 0$`], bonne: 0,
      pourquoi: [r`On cherche d'abord les points critiques, puis on calcule $H$ en chacun d'eux.`, r`En un point intérieur qui n'est pas critique, il n'y a pas d'extremum : inutile d'y calculer $H$.`, r`$H = 0$ est justement le cas où le test ne conclut pas.`] },
    { id: 'kh2', notion: 'hessien', enonce: r`Lorsque $H(M_0) > 0$ en un point critique, on distingue un minimum d'un maximum grâce au signe de :`, choix: [r`$f''_{x^2}(M_0)$`, r`$f''_{xy}(M_0)$`, r`$f(M_0)$`], bonne: 0,
      pourquoi: [r`$f''_{x^2} > 0$ : minimum local. $f''_{x^2} < 0$ : maximum local.`, r`La dérivée croisée intervient dans le calcul de $H$, mais ce n'est pas elle qui départage minimum et maximum.`, r`La valeur de $f$ au point critique ne dit rien sur sa nature.`] },
    { id: 'kh3', notion: 'hessien', enonce: r`Dans $H = f''_{x^2}\,f''_{y^2} - \big(f''_{xy}\big)^2$, pourquoi n'a-t-on pas besoin de distinguer $f''_{xy}$ et $f''_{yx}$ ?`, choix: [r`Parce que $f$ est de classe $C^2$ : les deux dérivées croisées sont égales (théorème de Schwarz).`, r`Parce que les dérivées croisées sont toujours nulles en un point critique.`, r`Parce que $f''_{yx}$ n'existe pas pour une fonction de deux variables.`], bonne: 0,
      pourquoi: [r`La Définition 7.3 suppose $f$ de classe $C^2$, donc $f''_{xy} = f''_{yx}$.`, r`Ce sont les dérivées d'ordre 1 qui s'annulent en un point critique. Les dérivées croisées peuvent être non nulles : $\pi''_{xy} = 1$ dans l'application du cours.`, r`Elle existe : il y a quatre dérivées partielles d'ordre 2, dont deux croisées, égales entre elles.`] },

    // H = 0, local ou global
    { id: 'kg1', notion: 'global', enonce: r`Lorsque $H(M_0) = 0$ en un point critique, pour connaître la nature de $M_0$ il faut :`, choix: [r`étudier la fonction directement, par exemple le signe de $f(M) - f(M_0)$ près de $M_0$`, r`regarder le signe de $f''_{x^2}(M_0)$`, r`conclure qu'il n'y a pas d'extremum`], bonne: 0,
      pourquoi: [r`Exemples du cours : $x^4 + y^4 \ge 0$ donne un minimum en $(0\,;0)$, alors que $x^3 + y^3$ change de signe et n'a pas d'extremum.`, r`Le signe de $f''_{x^2}$ ne sert que lorsque $H > 0$.`, r`Pas forcément : $x^4 + y^4$ a $H(0\,;0) = 0$ et un minimum global en $(0\,;0)$.`] },
    { id: 'kg2', notion: 'global', enonce: r`Le cas $H(M_0) = 0$ est l'exact analogue, à une variable, du cas :`, choix: [r`$f'(x_0) = 0$ et $f''(x_0) = 0$`, r`$f'(x_0) = 0$ et $f''(x_0) < 0$`, r`$f'(x_0) \neq 0$`], bonne: 0,
      pourquoi: [r`Dans les deux cas le test ne conclut pas : $x^4$ a un minimum en 0, $x^3$ n'en a pas.`, r`Avec $f''(x_0) < 0$, le test conclut : maximum local. L'analogue à deux variables est $H > 0$ et $f''_{x^2} < 0$.`, r`$f'(x_0) \neq 0$ veut dire que $x_0$ n'est pas un point critique. Ici $M_0$ en est un.`] },
    { id: 'kg3', notion: 'global', enonce: r`Le test du second ordre ne donne que des extrema locaux. Pour prouver qu'un extremum est <b>global</b>, le cours propose :`, choix: [r`un argument algébrique (somme de carrés), ou le théorème de Weierstrass sur un domaine fermé borné`, r`de vérifier que $H > 0$ au point critique`, r`de vérifier que $f''_{x^2}$ et $f''_{y^2}$ ont le même signe au point critique`], bonne: 0,
      pourquoi: [r`Exemple : $(x-1)^2 + (y-2)^2 \ge 0$ prouve que 0 est un minimum global.`, r`$H > 0$ ne donne qu'un extremum <b>local</b> : $x^3 - 3x + y^2 - 2y$ a un minimum local en $(1\,;1)$ qui n'est pas global.`, r`Ce sont encore des informations au seul point critique : elles ne disent rien de ce qui se passe loin de lui.`] },
    { id: 'kg4', notion: 'global', enonce: r`Pour trouver les extrema globaux de $f$ continue sur un domaine $D$ fermé et borné, on compare :`, choix: [r`les valeurs de $f$ aux points critiques intérieurs à $D$ et ses valeurs extrêmes sur la frontière de $D$`, r`uniquement les valeurs de $f$ aux points critiques intérieurs à $D$`, r`uniquement les valeurs de $f$ sur la frontière de $D$`], bonne: 0,
      pourquoi: [r`C'est la version à deux variables de la méthode des points candidats : points critiques intérieurs et « bords ».`, r`Un extremum global peut être atteint sur le bord, comme à une extrémité d'intervalle à une variable.`, r`Un extremum global peut aussi être atteint à l'intérieur, en un point critique.`] },

    // Maximiser un profit
    { id: 'kp1', notion: 'profit', enonce: r`$\pi(x,y)$ est un profit en milliers d'euros, où $x$ et $y$ sont des quantités en centaines d'unités. Le profit est maximal en $(8\,;6)$. L'entreprise doit donc produire :`, choix: ['800 unités du premier produit et 600 du second', '8 unités du premier produit et 6 du second', '8 000 unités du premier produit et 6 000 du second'], bonne: 0,
      pourquoi: [r`$x = 8$ centaines et $y = 6$ centaines.`, r`Les quantités sont comptées en <b>centaines</b> d'unités : $x = 8$ signifie 800 unités.`, r`Les milliers concernent le profit (en milliers d'euros), pas les quantités, qui sont en centaines.`] },
    { id: 'kp2', notion: 'profit', enonce: r`Au point intérieur où le profit $\pi(x,y)$ est maximal, les profits marginaux $\pi'_x$ et $\pi'_y$ sont :`, choix: ['tous les deux nuls', 'tous les deux strictement positifs', 'égaux entre eux, mais pas forcément nuls'], bonne: 0,
      pourquoi: [r`Un maximum intérieur est un point critique : $\pi'_x = 0$ et $\pi'_y = 0$.`, r`Si $\pi'_x > 0$, produire un peu plus du premier produit augmenterait encore le profit : on ne serait pas au maximum.`, r`Être égaux ne suffit pas : s'ils valaient tous les deux 3, on pourrait encore augmenter le profit.`] },
    { id: 'kp3', notion: 'profit', enonce: r`Au point critique d'un profit $\pi$, le test du second ordre donne $H > 0$ et $\pi''_{x^2} < 0$. Peut-on affirmer que c'est le profit maximal <b>global</b> ?`, choix: [r`Pas encore : le test ne donne qu'un maximum local, il faut un argument de plus (par exemple écrire $\pi$ comme une constante moins des carrés).`, r`Oui : $H > 0$ garantit toujours un maximum global.`, r`Oui : il suffit que le profit soit positif en ce point.`], bonne: 0,
      pourquoi: [r`Dans le cours : $\pi(x,y) = 52 - (\ldots)$ avec une quantité toujours positive ou nulle entre parenthèses, donc $\pi \le 52$ partout.`, r`$H > 0$ et $\pi''_{x^2} < 0$ donnent un maximum <b>local</b> seulement.`, r`Le signe du profit au point critique ne dit rien sur les valeurs prises ailleurs.`] },

    // Contrainte et substitution
    { id: 'ks1', notion: 'substitution', enonce: `La méthode par substitution consiste à :`, choix: [r`résoudre la contrainte par rapport à une variable, puis optimiser une fonction d'une seule variable`, r`ajouter une inconnue $\lambda$ et résoudre un système de trois équations`, r`calculer le déterminant hessien $H$ aux points critiques de $f$`], bonne: 0,
      pourquoi: [r`Exemple : $x + y = 10$ donne $y = 10 - x$, et on maximise $\varphi(x) = x(10 - x)$ avec les outils du Module 5.`, r`Ça, c'est la méthode des multiplicateurs de Lagrange.`, r`Ça, c'est le test du second ordre <b>sans</b> contrainte : il ignore la contrainte.`] },
    { id: 'ks2', notion: 'substitution', enonce: `D'après le cours, en plus d'exiger de résoudre explicitement la contrainte, la méthode par substitution a un autre défaut :`, choix: ['elle masque le sens économique de la contrainte', 'elle ne trouve que des minima', 'elle ne fonctionne que si la fonction à optimiser est un polynôme'], bonne: 0,
      pourquoi: [r`Sans multiplicateur $\lambda$, on ne voit pas ce que « vaut » la contrainte (ce que rapporterait un euro de budget en plus, par exemple).`, r`Elle trouve aussi bien des maxima : $xy$ sous $x + y = 10$ donne le maximum 25.`, r`Le cours ne pose aucune condition de ce genre : la difficulté vient de la <b>contrainte</b>, qu'il faut pouvoir résoudre.`] },
    { id: 'ks3', notion: 'substitution', enonce: `Dans le problème « minimiser un coût pour une production exigée », la contrainte porte sur :`, choix: ['la production', 'le coût', 'le profit'], bonne: 0,
      pourquoi: [r`La production est imposée (par exemple $KL = 36$) : c'est elle qui lie les deux variables.`, r`Le coût est la fonction <b>objectif</b> : c'est ce qu'on minimise, pas ce qui est imposé.`, r`Le profit n'apparaît pas dans ce problème.`] },
    { id: 'ks4', notion: 'substitution', enonce: `D'après le cours, par rapport à la substitution, la méthode des multiplicateurs de Lagrange :`, choix: [r`fonctionne dans tous les cas et traite $x$ et $y$ de façon symétrique`, 'ne s\'applique qu\'aux contraintes linéaires', 'évite de calculer des dérivées'], bonne: 0,
      pourquoi: [r`C'est ce que dit le cours : pas besoin d'isoler une variable dans la contrainte.`, r`Elle s'applique aussi à des contraintes non linéaires, comme $KL = 36$.`, r`Elle demande au contraire de dériver le lagrangien par rapport à $x$, $y$ et $\lambda$.`] },

    // Le lagrangien
    { id: 'kl1', notion: 'lagrangien', enonce: r`Dans le lagrangien $F(x,y,\lambda) = f(x,y) + \lambda\,g(x,y)$, les rôles sont :`, choix: [r`$f$ est la fonction objectif, $g = 0$ la contrainte, $\lambda$ le multiplicateur de Lagrange`, r`$f = 0$ est la contrainte, $g$ la fonction objectif, $\lambda$ le multiplicateur de Lagrange`, r`$f$ est la fonction objectif, $g = 0$ la contrainte, $\lambda$ le hessien bordé`], bonne: 0,
      pourquoi: [r`Définition 7.4 : on optimise $f$ sous la contrainte $g(x,y) = 0$.`, r`C'est inversé : c'est $g$, multipliée par $\lambda$, qui porte la contrainte.`, r`$\lambda$ est le multiplicateur de Lagrange. Le hessien bordé est le déterminant $\Delta$ du test du second ordre.`] },
    { id: 'kl2', notion: 'lagrangien', enonce: r`Le lagrangien $F$ est une fonction de :`, choix: [r`trois variables : $x$, $y$ et $\lambda$`, r`deux variables : $x$ et $y$`, r`une seule variable : $\lambda$`], bonne: 0,
      pourquoi: [r`$\lambda$ est une inconnue supplémentaire : on dérive $F$ par rapport à chacune des trois, d'où les trois équations de $(S)$.`, r`Il manque $\lambda$, qui est une inconnue au même titre que $x$ et $y$.`, r`$x$ et $y$ restent des inconnues : $\lambda$ s'ajoute à elles, il ne les remplace pas.`] },
    { id: 'kl3', notion: 'lagrangien', enonce: r`Résoudre le système $(S)$ fournit :`, choix: [r`les points critiques du problème sous contrainte, dont il reste à déterminer la nature`, r`directement le maximum de $f$ sous la contrainte`, r`directement le minimum de $f$ sous la contrainte`], bonne: 0,
      pourquoi: [r`La Proposition 7.4 est une condition <b>nécessaire</b> : il reste à classer chaque point (hessien bordé, ou comparaison des valeurs).`, r`Pas directement : un point critique du lagrangien peut aussi être un minimum, comme $(12\,;3)$ pour le coût $3K + 12L$.`, r`Pas directement : un point critique du lagrangien peut aussi être un maximum, comme $(20\,;10)$ pour l'utilité $xy$.`] },
    { id: 'kl4', notion: 'lagrangien', enonce: r`La condition nécessaire de Lagrange (Proposition 7.4) suppose $f$ et $g$ de classe $C^1$ et, au point $(x_0,y_0)$ :`, choix: [r`$\nabla g(x_0,y_0) \neq (0\,;0)$`, r`$\nabla f(x_0,y_0) = (0\,;0)$`, r`$\lambda_0 > 0$`], bonne: 0,
      pourquoi: [r`Le gradient de la contrainte ne doit pas être nul au point étudié.`, r`$\nabla f = (0\,;0)$ caractérise un point critique <b>sans</b> contrainte. Sous contrainte, on a seulement $\nabla f = -\lambda\,\nabla g$.`, r`Aucune condition de signe sur $\lambda$ : dans les exemples du cours, on trouve $\lambda = -5$ et $\lambda = -1$.`] },

    // Le hessien bordé
    { id: 'kb1', notion: 'borde', enonce: r`Si le hessien bordé vérifie $\Delta(N_0) = 0$ en un point critique du lagrangien, alors :`, choix: ['on ne peut pas conclure', "il n'y a pas d'extremum sous la contrainte", r`$f$ est constante le long de la contrainte`], bonne: 0,
      pourquoi: [r`Proposition 7.5 : $\Delta > 0$ maximum, $\Delta < 0$ minimum, $\Delta = 0$ non concluant.`, r`$\Delta = 0$ ne dit pas « pas d'extremum » : il ne dit rien du tout. Il faut une autre méthode.`, r`Rien ne permet de l'affirmer : $\Delta = 0$ signifie seulement que le test ne tranche pas.`] },
    { id: 'kb2', notion: 'borde', enonce: r`Dans le hessien bordé $\Delta$, la première ligne (comme la première colonne) contient :`, choix: [r`$0$, $g'_x$ et $g'_y$`, r`$0$, $f'_x$ et $f'_y$`, r`$\lambda$, $g'_x$ et $g'_y$`], bonne: 0,
      pourquoi: [r`Le carré des dérivées secondes de $F$ est « bordé » par les dérivées de la contrainte $g$.`, r`Ce sont les dérivées de la <b>contrainte</b> $g$ qui bordent le déterminant, pas celles de $f$.`, r`Le coin en haut à gauche vaut toujours 0, pas $\lambda$.`] },
    { id: 'kb3', notion: 'borde', enonce: r`Les coefficients du hessien bordé $\Delta$ sont évalués :`, choix: [r`au point critique $N_0 = (x_0, y_0, \lambda_0)$ du lagrangien`, r`en $(x_0, y_0)$, en prenant $\lambda = 0$`, r`à l'origine $(0\,;0)$`], bonne: 0,
      pourquoi: [r`Pour le coût $3K + 12L$ sous $KL = 36$ : $g'_K = L = 3$, $g'_L = K = 12$ et $F''_{KL} = \lambda = -1$.`, r`La valeur de $\lambda_0$ compte : dans l'exemple du coût, $F''_{KL} = \lambda = -1$. Avec $\lambda = 0$, le déterminant serait faux.`, r`On évalue au point trouvé en résolvant $(S)$, pas à l'origine.`] },
    { id: 'kb4', notion: 'borde', enonce: `Dans la méthode du cours, pour classer un point critique sous contrainte, on utilise le hessien bordé ou bien :`, choix: [r`la comparaison directe des valeurs de $f$ sur une contrainte bornée`, r`le signe du multiplicateur $\lambda$`, r`le déterminant hessien $H$ de $f$`], bonne: 0,
      pourquoi: [r`Exemple : sur le segment de budget, $U = xy$ est nulle aux deux extrémités et vaut 200 en $(20\,;10)$, qui est donc le maximum.`, r`Le signe de $\lambda$ ne distingue pas maximum et minimum : $\lambda = -5$ pour le maximum d'utilité, $\lambda = -1$ pour le minimum de coût.`, r`Le test sans contrainte n'est pas valable ici : pour $xy$ sous $x + y = 10$, il suggérerait un point-selle alors que $(5\,;5)$ est un maximum.`] },

    // Interpréter la solution
    { id: 'ki1', notion: 'interpretation', enonce: r`Avec la convention du cours $F = f + \lambda g$, les deux premières équations de $(S)$ expriment qu'à l'optimum :`, choix: [r`$\nabla f = -\lambda\,\nabla g$`, r`$\nabla f = \lambda\,\nabla g$`, r`$\nabla f = (0\,;0)$`], bonne: 0,
      pourquoi: [r`$f'_x + \lambda g'_x = 0$ donne $f'_x = -\lambda g'_x$, et de même en $y$.`, r`Attention au signe : $f'_x + \lambda g'_x = 0$ donne $f'_x = -\lambda g'_x$. C'est pour cela qu'on interprète $-\lambda$, et non $\lambda$.`, r`$\nabla f = (0\,;0)$ est la condition <b>sans</b> contrainte. Sous contrainte, le gradient de $f$ est seulement parallèle à celui de $g$.`] },
    { id: 'ki2', notion: 'interpretation', enonce: r`À l'optimum, $\nabla f$ et $\nabla g$ sont parallèles. On en déduit que la courbe de niveau de $f$ est tangente à la courbe de contrainte, parce que :`, choix: [r`chaque gradient est orthogonal à sa propre courbe de niveau`, r`chaque gradient est tangent à sa propre courbe de niveau`, r`les deux gradients sont nuls à l'optimum`], bonne: 0,
      pourquoi: [r`Proposition 6.4. La contrainte $g = 0$ est une courbe de niveau de $g$ : deux courbes perpendiculaires à la même direction, au même point, ont la même tangente.`, r`Un gradient est <b>orthogonal</b> à sa courbe de niveau, pas tangent.`, r`Ils ne sont pas nuls : on a $\nabla f = -\lambda\,\nabla g$ avec $\nabla g \neq (0\,;0)$.`] },
    { id: 'ki3', notion: 'interpretation', enonce: r`D'après le récapitulatif du cours, $-\lambda$ s'interprète comme :`, choix: [r`la valeur marginale de la contrainte : à peu près de combien varie la valeur optimale de $f$ quand le niveau de la contrainte (budget, production exigée…) augmente d'une unité`, r`la valeur de $f$ à l'optimum`, r`le rapport des prix $\dfrac{p_x}{p_y}$`], bonne: 0,
      pourquoi: [r`Pour le consommateur, c'est l'utilité marginale du revenu : un euro de budget en plus augmente l'utilité maximale d'environ $-\lambda$.`, r`La valeur optimale est $f(x_0,y_0)$. $-\lambda$ mesure sa <b>variation</b> quand la contrainte bouge d'une unité.`, r`Le rapport des prix est égal au taux marginal de substitution $\dfrac{U'_x}{U'_y}$, pas à $-\lambda$.`] },
    { id: 'ki4', notion: 'interpretation', enonce: r`Sur un graphique, une courbe de niveau $f(x,y) = k$ <b>traverse</b> la courbe de contrainte (elle la coupe en deux points). Pour un problème de maximisation, cette valeur $k$ est :`, choix: ['réalisable, mais pas la plus grande : on peut encore faire mieux en restant sur la contrainte', r`la valeur maximale de $f$ sous la contrainte`, 'impossible à atteindre sous la contrainte'], bonne: 0,
      pourquoi: [r`Dans le cours : $xy = 16$ coupe la droite $x + y = 10$, mais on peut monter jusqu'à 25.`, r`Le maximum correspond à la courbe de niveau <b>tangente</b> à la contrainte ($xy = 25$), pas à une courbe qui la traverse.`, r`Impossible, c'est quand la courbe de niveau ne rencontre pas la contrainte, comme $xy = 36$.`] },

    // Questions d'interprétation (ajout du 4 décembre)
    { id: 'inl1', notion: 'critique', enonce: r`${LEGENDE} Voici la carte de $f(x,y) = x^2 + y^2 - 2x - 4y + 5$. Où est son point critique, et de quelle nature est-il ?`,
      visuel: carte(f71, [-2, 4], [-1, 5], { x: -2, y: -1 }, { z: [0, 12], bandes: 12 }),
      choix: [r`un maximum en $(1\,;2)$`, r`un minimum en $(1\,;2)$`, r`un minimum en $(2\,;1)$`], bonne: 1,
      pourquoi: [r`Les bandes <b>s'assombrissent</b> en approchant du centre : les valeurs y sont les plus petites. C'est une cuvette, pas un sommet.`,
        r`Les liserés entourent $(1\,;2)$ et la bande centrale est la plus sombre : c'est le fond d'une cuvette, un minimum ($f(1\,;2) = 0$).`,
        r`Coordonnées inversées : le centre est à l'abscisse $x = 1$ et à l'ordonnée $y = 2$.`] },
    { id: 'inl2', notion: 'critique', enonce: r`${LEGENDE} Voici la carte de $f(x,y) = xy$. Autour de $O = (0\,;0)$, les bandes s'éclaircissent vers le haut à droite et vers le bas à gauche, et s'assombrissent dans les deux autres coins. Quelle est la nature du point critique $O$ ?`,
      visuel: carte(produit, [-3, 3], [-2.2, 2.2], { x: -3, y: -2.2 }, { z: [-6, 6], bandes: 12, reperes: [{ x: 0, y: 0, nom: 'O' }] }),
      choix: [r`un point-selle : $f$ monte dans certaines directions et descend dans d'autres`, r`un minimum local`, r`un maximum local`], bonne: 0,
      pourquoi: [r`Depuis $O$, $f$ augmente vers deux coins et diminue vers les deux autres : ni sommet ni cuvette, c'est un col. Le test le confirme : $H = 0 \times 0 - 1^2 = -1 < 0$.`,
        r`Un minimum demanderait des valeurs plus grandes tout autour de $O$. Or $f(1\,;-1) = -1 < f(O) = 0$.`,
        r`Un maximum demanderait des valeurs plus petites tout autour de $O$. Or $f(1\,;1) = 1 > f(O) = 0$.`] },
    { id: 'inl3', notion: 'critique', enonce: r`Une entreprise trouve un point critique de son profit $\pi(x,y)$. Peut-elle conclure qu'elle a trouvé la production qui maximise son profit ?`,
      choix: [r`Oui : un point critique est toujours un maximum`, r`Oui, si le profit y est positif`, r`Non : un point critique peut aussi être un minimum ou un point-selle ; il faut le test du second ordre`], bonne: 2,
      pourquoi: [r`Un point critique n'est qu'un <b>candidat</b> : $\nabla \pi = (0\,;0)$ est une condition nécessaire, pas suffisante.`,
        r`Le signe de la valeur du profit ne dit rien de la nature du point.`,
        r`Il faut classer le point critique (signes de $H$ et de $\pi''_{x^2}$), puis vérifier que l'extremum est global.`] },
    { id: 'inl4', notion: 'critique', enonce: r`Pourquoi exige-t-on que les <b>deux</b> dérivées partielles soient nulles en un extremum intérieur, et pas une seule ?`,
      choix: [r`Parce que la formule de $H$ en a besoin`, r`Parce que si $f'_y(M_0) \neq 0$, on pourrait encore augmenter (ou diminuer) $f$ en bougeant seulement $y$`, r`Parce que $f'_x$ et $f'_y$ sont toujours égales`], bonne: 1,
      pourquoi: [r`Le test du second ordre vient après : la condition $\nabla f = (0\,;0)$ porte sur les dérivées premières.`,
        r`Au sommet d'une colline, aucun petit pas, ni en $x$ ni en $y$, ne fait monter au premier ordre : les deux pentes sont nulles.`,
        r`$f'_x$ et $f'_y$ sont en général différentes ; ce sont les dérivées croisées qui sont égales (Schwarz).`] },
    { id: 'inl5', notion: 'hessien', enonce: r`En un point critique du profit $\pi(x,y)$, on trouve $H = -3$. Qu'est-ce que cela signifie pour l'entreprise ?`,
      choix: [r`C'est le profit maximal, puisque $H < 0$`, r`Ce n'est pas un optimum : dans certaines directions, modifier la production augmente le profit, dans d'autres elle le diminue`, r`C'est le profit minimal`], bonne: 1,
      pourquoi: [r`$H < 0$ ne donne jamais un extremum. Un maximum demande $H > 0$ et $\pi''_{x^2} < 0$.`,
        r`$H < 0$ : point-selle. Le profit monte dans certaines directions : l'entreprise peut faire mieux.`,
        r`Un minimum demande $H > 0$ et $\pi''_{x^2} > 0$.`] },
    { id: 'inl6', notion: 'hessien', enonce: r`Pour un coût $C(x,y)$, on trouve un point critique où $H > 0$ et $C''_{x^2} > 0$. Comment l'interpréter ?`,
      choix: [r`Le coût y est maximal : il faut éviter ce plan de production`, r`On ne peut rien conclure`, r`Le coût y est localement minimal : s'écarter un peu de ce plan de production coûte plus cher`], bonne: 2,
      pourquoi: [r`$C''_{x^2} > 0$ : la surface est creuse, c'est un minimum, pas un maximum.`,
        r`Le test conclut dès que $H \neq 0$. Ici $H > 0$ : on peut conclure.`,
        r`$H > 0$ et $C''_{x^2} > 0$ : minimum local. Autour de ce point, le coût est plus élevé.`] },
    { id: 'inl7', notion: 'hessien', enonce: r`Quand $H = f''_{x^2}\,f''_{y^2} - \big(f''_{xy}\big)^2 > 0$, pourquoi suffit-il de regarder le signe de $f''_{x^2}$, et pas aussi celui de $f''_{y^2}$ ?`,
      choix: [r`Parce que $H > 0$ impose $f''_{x^2}\,f''_{y^2} > 0$ : les deux ont forcément le même signe`, r`Parce que $f''_{y^2}$ est toujours positive`, r`Parce que $f''_{y^2}$ ne joue aucun rôle dans la nature du point`], bonne: 0,
      pourquoi: [r`$f''_{x^2}\,f''_{y^2} = H + \big(f''_{xy}\big)^2 > 0$ : un produit positif, donc deux facteurs de même signe. Regarder l'un suffit.`,
        r`$f''_{y^2}$ peut être négative, par exemple en un maximum.`,
        r`Elle joue un rôle, mais quand $H > 0$, son signe est forcément celui de $f''_{x^2}$.`] },
    { id: 'inl8', notion: 'hessien', enonce: r`Pour $f(x,y) = -x^2 - y^2 + 3xy$, le point critique $(0\,;0)$ vérifie $f''_{x^2} = -2 < 0$ et $f''_{y^2} = -2 < 0$. Un étudiant conclut : « maximum local ». Qu'en penses-tu ?`,
      choix: [r`Il a raison : les deux coupes sont en forme de chapeau`, r`Il a tort : c'est un minimum local`, r`Il a tort : $H = 4 - 9 = -5 < 0$, c'est un point-selle ; le terme croisé l'emporte`], bonne: 2,
      pourquoi: [r`Les coupes parallèles aux axes sont bien en chapeau, mais sur la diagonale $y = x$, $f(x\,;x) = x^2$ monte : ce n'est pas un maximum.`,
        r`Un minimum demanderait $H > 0$ et $f''_{x^2} > 0$. Ici $H < 0$ : point-selle.`,
        r`$f''_{xy} = 3$, donc $H = (-2)(-2) - 3^2 = -5 < 0$ : point-selle. Il faut toujours calculer $H$.`] },
    { id: 'inl9', notion: 'global', enonce: r`Le profit $\pi(x,y)$ a un seul point critique, qui est un maximum local, et $\pi$ devient très négatif dès qu'on s'éloigne loin dans n'importe quelle direction. Que peut-on en conclure ?`,
      choix: [r`Ce maximum local est le maximum global : le profit atteint forcément un plus haut quelque part, et c'est le seul candidat`, r`Rien de plus : le test du second ordre ne donne que du local`, r`Le profit n'a pas de maximum global, puisqu'il part vers $-\infty$`], bonne: 0,
      pourquoi: [r`Loin du point, le profit est très bas : son plus haut est atteint dans une zone bornée, en un point critique. Il n'y en a qu'un : c'est lui.`,
        r`Le test seul ne donne que du local, mais le comportement de $\pi$ loin du point permet de conclure.`,
        r`Partir vers $-\infty$ empêche un <b>minimum</b>, pas un maximum.`] },
    { id: 'inl10', notion: 'global', enonce: r`Une entreprise produit $x$ et $y$ avec des capacités limitées : $0 \le x \le 10$ et $0 \le y \le 10$. Son profit $\pi(x,y)$ est continu. Que garantit le cours ?`,
      choix: [r`Le profit atteint son maximum en un point critique intérieur`, r`Le profit atteint un maximum sur ce carré, éventuellement sur son bord`, r`Rien, tant qu'on n'a pas calculé $H$`], bonne: 1,
      pourquoi: [r`L'existence est garantie, mais le maximum peut être sur le bord, là où $\nabla \pi$ n'est pas forcément nul.`,
        r`Le carré est fermé et borné, $\pi$ est continue : un maximum global existe. Il peut être sur le bord (une capacité saturée).`,
        r`L'existence vient de la continuité sur un domaine fermé et borné, pas du test du second ordre.`] },
    { id: 'inl11', notion: 'global', enonce: r`Exemple 7.6 : $U = xy$ sous $2x + 4y = 80$, avec $x, y \ge 0$. La courbe donne l'utilité le long du segment de budget, en fonction de $x$. Pourquoi le point critique $(20\,;10)$ est-il le maximum <b>global</b> ?`,
      visuel: courbeSeule([{ f: x => (x >= 0 && x <= 40 ? x * (80 - 2 * x) / 4 : NaN), nom: 'U le long du budget', nomEn: .75 }], [-2, 42], [-20, 230], [{ x: 20, y: 200, nom: 'panier (20 ; 10)', dessus: true }], { axes: ['x', 'U'] }),
      choix: [r`Parce que le hessien bordé est positif, ce qui suffit pour le global`, r`Parce que $U(20\,;10) = 200$ est un grand nombre`, r`Parce que $U$ s'annule aux deux bouts du segment et que $(20\,;10)$ est le seul point critique`], bonne: 2,
      pourquoi: [r`Le hessien bordé ne donne qu'un maximum <b>local</b> sous la contrainte.`,
        r`La taille de la valeur ne prouve rien : il faut la comparer aux autres valeurs possibles.`,
        r`Sur un segment fermé et borné, $U$ atteint un maximum. Aux extrémités $U = 0$ : le maximum est donc au seul point critique.`] },
    { id: 'inl12', notion: 'global', enonce: r`${LEGENDE} Voici la carte d'une fonction $f$ : on voit deux zones claires, autour de $A$ et de $B$. Que peut-on dire ?`,
      visuel: carte(deuxBosses, [-3.5, 3], [-2, 2.77], { x: -3.5, y: -2 }, { z: [0, 1.05], bandes: 14, reperes: [{ x: 1, y: 0, nom: 'A' }, { x: -1.5, y: 1, nom: 'B' }] }),
      choix: [r`$f$ a deux maxima globaux, en $A$ et en $B$`, r`$f$ a deux maxima locaux ; le plus clair des deux sommets est le maximum global`, r`$f$ n'a qu'un maximum, au milieu de $A$ et $B$`], bonne: 1,
      pourquoi: [r`Les deux sommets n'ont pas la même hauteur : $A$ est sur une bande plus claire que $B$. Seul le plus haut est global.`,
        r`Chaque zone claire est un sommet local. Le maximum global est le plus haut des deux, ici $A$. Entre eux se trouve un col (point-selle).`,
        r`Entre $A$ et $B$, les bandes sont plus sombres : c'est un col, pas un sommet.`] },
    { id: 'inl13', notion: 'profit', enonce: r`${LEGENDE} Voici la carte du profit $\pi(x,y)$, en milliers d'euros, où $x$ et $y$ sont en centaines d'unités des produits A et B. Quel plan de production conseiller ?`,
      visuel: carte(profitCours, [0, 16], [0, 12], { x: 0, y: 0 }, { z: [-10, 52], bandes: 16 }),
      choix: [r`Le plus possible des deux produits : le coin $(16\,;12)$`, r`6 centaines d'unités de A et 8 de B`, r`8 centaines d'unités de A et 6 de B, au centre des bandes les plus claires`], bonne: 2,
      pourquoi: [r`Produire plus n'est pas toujours mieux : vers ce coin, les bandes s'assombrissent, le profit baisse.`,
        r`Coordonnées inversées : l'abscisse $x$ (produit A) vaut 8, l'ordonnée $y$ (produit B) vaut 6.`,
        r`Le sommet de la colline est en $(8\,;6)$, où $\pi = 52$ milliers d'euros.`] },
    { id: 'inl14', notion: 'profit', enonce: r`Lab 7 : le profit maximal vaut 58 milliers d'euros en fabriquant les deux produits, et seulement 9 milliers d'euros si l'entreprise ne fabrique que A ($y = 0$). Comment interpréter l'écart ?`,
      choix: [r`B rapporte 49 000 € de chiffre d'affaires`, r`Fabriquer aussi B rapporte 49 000 € de profit en plus : abandonner B coûterait cher`, r`Le profit de B seul vaut 58 000 €`], bonne: 1,
      pourquoi: [r`Ce sont des profits, pas des chiffres d'affaires : l'écart compare deux profits maximaux.`,
        r`$58 - 9 = 49$ milliers d'euros : c'est ce que l'entreprise perdrait en se limitant au produit A.`,
        r`58 est le profit maximal avec <b>les deux</b> produits, pas avec B seul.`] },
    { id: 'inl15', notion: 'profit', enonce: r`Lab 7 : pour le profit $\pi(x,y) = -x^2 - 2y^2 + 2xy + 6x + 8y$, on a $\pi''_{xy} = 2 > 0$. Comment l'interpréter ?`,
      choix: [r`Produire plus de B augmente le profit marginal de A (et inversement) : les deux produits se complètent`, r`Le profit augmente toujours quand on produit plus`, r`Les deux produits se font concurrence`], bonne: 0,
      pourquoi: [r`$\pi'_x = -2x + 2y + 6$ augmente avec $y$ : chaque centaine de B rend une centaine de A plus rentable.`,
        r`$\pi''_{xy}$ ne donne pas le sens de variation de $\pi$ : le profit finit par baisser si l'on produit trop.`,
        r`Une concurrence entre les produits donnerait une dérivée croisée <b>négative</b>.`] },
    { id: 'inl16', notion: 'profit', enonce: r`Le profit d'une entreprise a pour seul point critique $(-2\,;5)$, un maximum local. Que faire de ce résultat, sachant que $x$ et $y$ sont des quantités produites ?`,
      choix: [r`Produire 2 unités de A et 5 de B, en changeant le signe`, r`Produire $-2$ unités de A et 5 de B`, r`Il n'a pas de sens économique ($x < 0$) : il faut chercher le meilleur profit parmi les productions possibles, $x \ge 0$ et $y \ge 0$`], bonne: 2,
      pourquoi: [r`Changer le signe donne un autre point, sans aucune raison d'être optimal.`,
        r`Une quantité négative est impossible : ce point est hors du domaine économique.`,
        r`Le seul point critique est hors du domaine utile : sur $x \ge 0$, $y \ge 0$, le meilleur profit ne peut donc être que sur le bord ($x = 0$ ou $y = 0$). C'est là qu'il faut le chercher.`] },
    { id: 'inl17', notion: 'profit', enonce: r`${LEGENDE} Voici la carte du profit du Lab 7, en milliers d'euros. L'entreprise produit actuellement au point $P$. Que lui conseiller ?`,
      visuel: carte(profitLab, [0, 20], [-1, 14], { x: 0, y: 0 }, { z: [-20, 58], bandes: 16, reperes: [{ x: 4, y: 3, nom: 'P' }] }),
      choix: [r`Réduire ses deux productions`, r`Ne rien changer : $P$ est déjà sur une bande claire`, r`Augmenter ses deux productions, vers les bandes plus claires autour de $(10\,;7)$`], bonne: 2,
      pourquoi: [r`Vers l'origine, les bandes s'assombrissent : le profit baisserait.`,
        r`Il existe des bandes encore plus claires : le profit peut encore augmenter.`,
        r`En se déplaçant vers le centre des bandes claires, le profit monte jusqu'à 58 en $(10\,;7)$, contre 38 en $P$.`] },
    { id: 'inl18', notion: 'substitution', enonce: r`Un consommateur dépense exactement 150 € en deux biens, à 3 € et 5 € l'unité, et cherche la plus grande satisfaction $U(x,y) = xy$. Comment s'écrit ce problème ?`,
      choix: [r`Maximiser $3x + 5y$ sous la contrainte $xy = 150$`, r`Maximiser $xy$ sous la contrainte $3x + 5y = 150$`, r`Minimiser $3x + 5y$`], bonne: 1,
      pourquoi: [r`Les rôles sont inversés : la dépense est la contrainte, l'utilité est l'objectif.`,
        r`On optimise ce que l'on veut (la satisfaction $xy$) en respectant ce que l'on doit (la dépense $3x + 5y = 150$).`,
        r`La dépense est imposée (150 €) : on ne la minimise pas, on maximise l'utilité.`] },
    { id: 'inl19', notion: 'substitution', enonce: r`Une entreprise doit produire exactement 36 unités, ce qui impose $KL = 36$, en payant le capital 3 € et le travail 12 € l'unité. Comment s'écrit son problème ?`,
      choix: [r`Maximiser $KL$ sous la contrainte $3K + 12L = 36$`, r`Minimiser $KL$ sous la contrainte $3K + 12L = 36$`, r`Minimiser $3K + 12L$ sous la contrainte $KL = 36$`], bonne: 2,
      pourquoi: [r`Ce serait le problème d'une entreprise dont le <b>budget</b> est fixé. Ici c'est la production qui est imposée.`,
        r`On ne cherche pas à produire le moins possible : la production est imposée, c'est le coût que l'on réduit.`,
        r`La production exigée est la contrainte ; le coût est ce que l'on minimise (Exemple 7.7).`] },
    { id: 'inl20', notion: 'substitution', enonce: r`${LEGENDE} Voici la carte de $f(x,y) = xy$ et, en blanc, la contrainte $x + y = 10$. En suivant la droite, où $f$ est-elle la plus grande ?`,
      visuel: carte(produit, [0, 10], [0, 10], { x: 1 }, { z: [0, 50], bandes: 12, contrainte: x => 10 - x }),
      choix: [r`Aux extrémités $(10\,;0)$ et $(0\,;10)$, où l'une des quantités est la plus grande`, r`Partout pareil, puisque $x + y$ vaut toujours 10`, r`En $(5\,;5)$, où la droite frôle la bande la plus claire qu'elle atteint`], bonne: 2,
      pourquoi: [r`Aux extrémités, l'une des deux quantités est nulle : $f = 0$, la bande la plus sombre.`,
        r`C'est la somme qui est fixée, pas le produit : $xy$ varie le long de la droite (9 en $(1\,;9)$, 25 en $(5\,;5)$).`,
        r`La droite touche sans la traverser la courbe $xy = 25$, en $(5\,;5)$ : c'est la plus grande valeur possible sur la contrainte.`] },
    { id: 'inl21', notion: 'substitution', enonce: r`Pour maximiser $f(x,y) = xy$ sous $x + y = 10$, on pose $y = 10 - x$ et $\varphi(x) = x(10 - x)$, tracée ci-dessous. Que représente $\varphi(x)$ ?`,
      visuel: courbeSeule([{ f: x => x * (10 - x), nom: 'y = φ(x)', nomEn: .85 }], [0, 10], [0, 30], [], { axes: ['x', 'φ'] }),
      choix: [r`La valeur de $f$ en un point de la contrainte, exprimée avec $x$ seul`, r`La valeur de $f$ en n'importe quel point du plan`, r`La contrainte elle-même`], bonne: 0,
      pourquoi: [r`En remplaçant $y$ par $10 - x$, on ne regarde que les points de la droite : $\varphi(x) = f(x\,;10 - x)$.`,
        r`Hors de la droite, $y \neq 10 - x$ : $\varphi$ ne donne pas $f$ en ces points.`,
        r`La contrainte est $x + y = 10$. $\varphi$ est l'objectif $f$, lu le long de cette contrainte.`] },
    { id: 'inl22', notion: 'substitution', enonce: r`La contrainte de budget $2x + 4y = 80$ s'écrit $y = 20 - \dfrac{x}{2}$. Comment interpréter le coefficient $-\dfrac{1}{2}$ ?`,
      choix: [r`Le bien $y$ coûte la moitié du bien $x$`, r`Pour acheter 2 unités de $x$ en plus, il faut renoncer à 1 unité de $y$`, r`Le consommateur dépense la moitié de son budget en $y$`], bonne: 1,
      pourquoi: [r`C'est l'inverse : $y$ coûte 4 €, deux fois plus que $x$ (2 €).`,
        r`2 unités de $x$ coûtent 4 €, le prix d'une unité de $y$ : à budget fixé, on échange 2 unités de $x$ contre 1 de $y$.`,
        r`La pente décrit un échange entre les biens, pas la répartition du budget.`] },
    { id: 'inl23', notion: 'lagrangien', enonce: r`${LEGENDE} Voici la carte de l'utilité $U = xy$ et, en blanc, la droite de budget $2x + 4y = 80$. Le consommateur a choisi le panier $A$, où la droite traverse les liserés. Que conclure ?`,
      visuel: carte(produit, [0, 40], [0, 20], { x: 2 }, { z: [0, 300], bandes: 12, contrainte: x => 20 - x / 2, reperes: [{ x: 30, y: 5, nom: 'A' }] }),
      choix: [r`$A$ n'est pas optimal : en glissant sur la droite vers le point de tangence, il atteint des bandes plus claires`, r`$A$ est optimal, puisqu'il respecte le budget`, r`Il faut sortir de la droite de budget pour faire mieux`], bonne: 0,
      pourquoi: [r`Là où la droite traverse un liseré, on peut encore monter. L'optimum est là où elle touche un liseré sans le traverser, en $(20\,;10)$ : $U = 200$ contre 150 en $A$.`,
        r`Respecter le budget ne suffit pas : d'autres paniers du budget donnent plus d'utilité.`,
        r`Au-dessus de la droite, le panier coûterait plus de 80 € : impossible. On reste sur la droite.`] },
    { id: 'inl24', notion: 'lagrangien', enonce: r`Le budget d'un consommateur est d'au plus 80 €, et son utilité $U = xy$ augmente avec chacun des biens. Pourquoi peut-on écrire la contrainte sous la forme d'une égalité, $2x + 4y = 80$ ?`,
      choix: [r`Parce que la méthode de Lagrange l'impose`, r`Parce qu'il n'a pas le droit d'épargner`, r`Parce qu'un consommateur rationnel dépense tout son budget : avec de l'argent restant, il pourrait acheter plus et augmenter $U$`], bonne: 2,
      pourquoi: [r`C'est l'inverse : c'est parce que l'optimum est sur la droite que l'on peut utiliser une contrainte d'égalité.`,
        r`Rien ne l'interdit, mais épargner ne lui rapporte rien dans ce modèle : $U$ ne dépend que de $x$ et $y$.`,
        r`Tant qu'il reste de l'argent, ajouter un peu de $x$ ou de $y$ augmente $U$ : l'optimum est sur la droite de budget.`] },
    { id: 'inl25', notion: 'lagrangien', enonce: r`À l'optimum $(20\,;10)$ du consommateur ($U = xy$ sous $2x + 4y = 80$), on a $\nabla U = (10\,;20) \neq (0\,;0)$. Est-ce une contradiction ?`,
      choix: [r`Oui : en un optimum, le gradient doit être nul`, r`Oui : il y a une erreur de calcul`, r`Non : sous contrainte, $\nabla U$ doit seulement être parallèle à $\nabla g$ ; $U$ pourrait encore augmenter, mais en sortant du budget`], bonne: 2,
      pourquoi: [r`$\nabla f = (0\,;0)$ est la condition des extrema <b>libres</b>. Sous contrainte, la condition est $\nabla f = -\lambda\,\nabla g$.`,
        r`Le calcul est juste : $U'_x = y = 10$ et $U'_y = x = 20$.`,
        r`$\nabla U = (10\,;20) = 5\,(2\,;4) = 5\,\nabla g$ : les gradients sont parallèles, avec $-\lambda = 5$. La direction où $U$ monte sort de la droite de budget.`] },
    { id: 'inl26', notion: 'lagrangien', enonce: r`${LEGENDE} Voici la carte du coût $C = 3K + 12L$ et, en blanc, la courbe $KL = 36$ (la production exigée). Le coût minimal est atteint là où la courbe touche la bande la plus sombre possible. Où, à peu près ?`,
      visuel: carte((K, L) => 3 * K + 12 * L, [2, 30], [0, 18], { x: 4 }, { axes: ['K', 'L'], contrainte: K => 36 / K, z: [0, 320], bandes: 16 }),
      choix: [r`En $(6\,;6)$, où capital et travail sont égaux`, r`En $(12\,;3)$ : beaucoup de capital et peu de travail, car le travail est cher`, r`En $(3\,;12)$`], bonne: 1,
      pourquoi: [r`$C(6\,;6) = 90$ €, plus que $C(12\,;3) = 72$ € : rien n'impose d'utiliser autant de chaque facteur.`,
        r`La courbe frôle la bande la plus sombre en $(12\,;3)$, où $C = 72$ € (Exemple 7.7).`,
        r`$C(3\,;12) = 9 + 144 = 153$ € : c'est là que la courbe est dans les bandes claires, le travail étant 4 fois plus cher.`] },
    { id: 'inl27', notion: 'lagrangien', enonce: r`${LEGENDE} Voici la carte de $f(x,y) = x^2 + y^2$ et, en blanc, la contrainte $x + y = 2$. En quel point de la droite $f$ est-elle la plus petite ?`,
      visuel: carte((x, y) => x * x + y * y, [-1, 3], [-1, 3], { x: -1 }, { z: [0, 10], bandes: 10, contrainte: x => 2 - x }),
      choix: [r`En $(2\,;0)$, sur l'axe des abscisses`, r`En $(1\,;1)$, où la droite est tangente à un cercle`, r`En $(0\,;0)$, le centre des cercles`], bonne: 1,
      pourquoi: [r`$f(2\,;0) = 4$, alors que $f(1\,;1) = 2$ : la droite atteint une bande plus sombre en $(1\,;1)$.`,
        r`La droite touche sans le traverser le cercle $x^2 + y^2 = 2$ en $(1\,;1)$ : c'est le point de la droite le plus proche du centre.`,
        r`$(0\,;0)$ est le minimum <b>sans</b> contrainte, mais il n'est pas sur la droite : $0 + 0 \neq 2$.`] },
    { id: 'inl28', notion: 'lagrangien', enonce: r`À une solution de $(S)$, pourquoi la valeur du lagrangien $F = f + \lambda g$ est-elle égale à la valeur de $f$ ?`,
      choix: [r`Parce que $\lambda = 0$ à la solution`, r`Parce que $F$ et $f$ ont les mêmes dérivées`, r`Parce que la contrainte est respectée : $g = 0$, donc $\lambda g = 0$`], bonne: 2,
      pourquoi: [r`En général $\lambda \neq 0$ (par exemple $\lambda = -5$ pour le consommateur du Lab).`,
        r`Leurs dérivées diffèrent justement du terme $\lambda\,\nabla g$. L'égalité vient de $g = 0$.`,
        r`La troisième équation de $(S)$ impose $g(x_0\,;y_0) = 0$ : le terme $\lambda g$ disparaît.`] },
    { id: 'inl29', notion: 'borde', enonce: r`Pour le consommateur du cours ($U = xy$ sous $2x + 4y = 80$), on trouve $\Delta = 16 > 0$ en $(20\,;10)$. Comment l'interpréter ?`,
      choix: [r`L'utilité vaut 16 en $(20\,;10)$`, r`Parmi les paniers proches qui coûtent exactement 80 €, $(20\,;10)$ est celui qui donne la plus grande utilité`, r`$(20\,;10)$ est le panier qui donne la plus petite utilité`], bonne: 1,
      pourquoi: [r`16 est la valeur du hessien bordé ; l'utilité vaut $20 \times 10 = 200$.`,
        r`$\Delta > 0$ : maximum local sous la contrainte. En glissant un peu sur la droite de budget, l'utilité baisse.`,
        r`Un minimum sous contrainte correspondrait à $\Delta < 0$.`] },
    { id: 'inl30', notion: 'borde', enonce: r`Une entreprise veut minimiser son coût sous une contrainte de production. Au seul point critique du lagrangien qu'elle a trouvé, le hessien bordé vaut $\Delta > 0$. Qu'en conclure ?`,
      choix: [r`C'est le coût minimal cherché`, r`On ne peut rien dire : le signe de $\Delta$ ne sert qu'en maximisation`, r`Ce point est un maximum local du coût sous la contrainte : ce n'est pas le coût minimal cherché`], bonne: 2,
      pourquoi: [r`Un minimum sous contrainte demande $\Delta < 0$.`,
        r`Le test du hessien bordé classe les points dans les deux cas : $\Delta < 0$ minimum, $\Delta > 0$ maximum.`,
        r`$\Delta > 0$ signale un maximum local sous contrainte : produire ainsi coûterait plus que les plans voisins.`] },
    { id: 'inl31', notion: 'borde', enonce: r`Exemple 7.7 : le hessien bordé montre que $(12\,;3)$ est un minimum <b>local</b> du coût sous $KL = 36$. La courbe donne le coût le long de la contrainte, $C = 3K + \dfrac{432}{K}$. Pourquoi ce minimum est-il global ?`,
      visuel: courbeSeule([{ f: coutKL36, nom: 'coût le long de KL = 36', nomEn: .62 }], [0, 50], [0, 250], [{ x: 12, y: 72, nom: '(K ; L) = (12 ; 3)' }], { axes: ['K', '€'] }),
      choix: [r`Parce que le coût part vers $+\infty$ aux deux bouts ($K \to 0$ et $K \to +\infty$) et que $(12\,;3)$ est le seul point critique`, r`Parce que $\Delta < 0$, ce qui suffit toujours`, r`Parce que le coût est positif`], bonne: 0,
      pourquoi: [r`Le coût est très grand près des deux bouts de la courbe $KL = 36$ ; il atteint donc un plus bas, au seul point critique.`,
        r`Le hessien bordé ne renseigne que sur le voisinage du point : il donne un minimum local.`,
        r`Être positif ne dit pas où le coût est le plus bas.`] },
    { id: 'inl32', notion: 'global', enonce: r`Exemple 7.7 : la courbe donne le coût $C = 3K + \dfrac{432}{K}$ le long de la contrainte $KL = 36$. Ce problème a-t-il un coût <b>maximal</b> ?`,
      visuel: courbeSeule([{ f: coutKL36, nom: 'coût le long de KL = 36', nomEn: .62 }], [0, 50], [0, 250], [], { axes: ['K', '€'] }),
      choix: [r`Oui, en $(12\,;3)$`, r`Oui, en $K = 50$, au bord du graphique`, r`Non : en prenant $K$ très grand, ou très petit, le coût dépasse n'importe quelle valeur`], bonne: 2,
      pourquoi: [r`$(12\,;3)$ est le point le plus <b>bas</b> de la courbe : c'est le coût minimal.`,
        r`Le graphique n'est qu'une fenêtre : au-delà de $K = 50$, le coût continue de monter.`,
        r`La contrainte $KL = 36$ n'est pas bornée : le coût n'a pas de maximum. C'est pourquoi on ne cherche que le minimum.`] },
    { id: 'inl33', notion: 'interpretation', enonce: r`Une entreprise minimise son coût $C$ pour produire 50 unités, avec $F = C + \lambda(KL - 50)$. Elle trouve $\lambda = -2$. Comment l'interpréter ?`,
      choix: [r`Produire une unité de plus coûterait environ 2 € de plus`, r`Produire une unité de plus ferait économiser 2 €`, r`Le coût minimal vaut 2 €`], bonne: 0,
      pourquoi: [r`Avec $g = KL - 50$, $-\lambda = 2$ mesure la variation du coût minimal quand la production exigée augmente d'une unité : c'est le coût marginal.`,
        r`Attention au signe : avec la convention $F = f + \lambda g$, c'est $-\lambda$ qui s'interprète. $-\lambda = 2 > 0$ : le coût augmente.`,
        r`$\lambda$ n'est pas la valeur de l'optimum, mais sa sensibilité à la contrainte.`] },
    { id: 'inl34', notion: 'interpretation', enonce: r`Un étudiant maximise $U = xy$ sous un budget, avec $F = U + \lambda(p_x x + p_y y - m)$, et trouve $\lambda = 5 > 0$. Pourquoi ce signe doit-il l'alerter ?`,
      choix: [r`Il n'a pas à l'alerter : le signe de $\lambda$ n'a aucun sens`, r`$-\lambda = -5$ voudrait dire qu'un euro de budget en plus fait <b>baisser</b> l'utilité maximale, ce qui est absurde`, r`Parce qu'un multiplicateur est toujours négatif`], bonne: 1,
      pourquoi: [r`Avec la convention du cours, $-\lambda$ est l'utilité marginale du revenu : son signe a un sens économique.`,
        r`$-\lambda = \dfrac{dU^*}{dm}$ : plus de budget ne peut pas réduire l'utilité maximale. Il faut $\lambda < 0$ : il y a une erreur de signe.`,
        r`Pas toujours : son signe dépend de la façon d'écrire la contrainte. Mais ici, avec $g = p_x x + p_y y - m$, on doit trouver $\lambda < 0$.`] },
    { id: 'inl35', notion: 'interpretation', enonce: r`Deux consommateurs maximisent leur utilité sous leur budget, avec $F = U + \lambda g$ et $g = $ dépense $-$ budget. Pour Anna, $\lambda = -5$ ; pour Bilal, $\lambda = -2$. À qui un euro de budget en plus profite-t-il le plus, en utilité ?`,
      choix: [r`À Bilal, car son $\lambda$ est plus grand`, r`Aux deux autant, puisque c'est le même euro`, r`À Anna : environ 5 d'utilité en plus, contre 2 pour Bilal`], bonne: 2,
      pourquoi: [r`C'est $-\lambda$ qui mesure le gain : 5 pour Anna, 2 pour Bilal.`,
        r`Le gain en utilité dépend de chacun : c'est exactement ce que mesure $-\lambda$.`,
        r`$-\lambda$ est l'utilité marginale du revenu : 5 pour Anna, 2 pour Bilal.`] },
    { id: 'inl36', notion: 'interpretation', enonce: r`À l'optimum du consommateur, $\dfrac{U'_x}{p_x} = \dfrac{U'_y}{p_y}$ (les deux valent $-\lambda$). Comment l'interpréter ?`,
      choix: [r`Le consommateur achète autant de $x$ que de $y$`, r`Le dernier euro dépensé en $x$ rapporte autant d'utilité que le dernier euro dépensé en $y$`, r`Les deux biens ont le même prix`], bonne: 1,
      pourquoi: [r`Les quantités peuvent être très différentes : $(20\,;10)$ dans l'Exemple 7.6.`,
        r`$\dfrac{U'_x}{p_x}$ est l'utilité apportée par un euro de plus dépensé en $x$. Si un bien rapportait plus par euro, on y déplacerait des euros.`,
        r`Les prix peuvent différer (2 € et 4 € dans le cours) ; ce sont les utilités marginales <b>par euro</b> qui s'égalisent.`] },
    { id: 'inl37', notion: 'interpretation', enonce: r`Un consommateur dépense tout son budget, mais au panier choisi on trouve $\dfrac{U'_x}{p_x} = 4$ et $\dfrac{U'_y}{p_y} = 2$. Que lui conseiller ?`,
      choix: [r`Acheter un peu plus de $y$ et un peu moins de $x$`, r`Rien : il dépense déjà tout son budget`, r`Acheter un peu plus de $x$ et un peu moins de $y$`], bonne: 2,
      pourquoi: [r`C'est l'inverse : chaque euro rapporte plus en $x$ (4) qu'en $y$ (2).`,
        r`Dépenser tout le budget ne suffit pas : la répartition n'est pas optimale tant que les deux rapports diffèrent.`,
        r`Un euro déplacé de $y$ vers $x$ fait perdre environ 2 d'utilité et en fait gagner environ 4 : l'utilité augmente.`] },
    { id: 'inl38', notion: 'interpretation', enonce: r`Sur le graphique, la droite de budget $2x + 4y = 80$ (en bleu) est tangente en $T$ à la courbe d'indifférence $xy = 200$. Pourquoi $T$ est-il le meilleur panier possible ?`,
      visuel: courbeSeule([{ f: x => (x <= 40 ? 20 - x / 2 : NaN), nom: 'budget', nomEn: .1 }, { f: x => (x > 0 ? 150 / x : NaN), nom: 'xy = 150', nomEn: .97 }, { f: x => (x > 0 ? 200 / x : NaN), nom: 'xy = 200', nomEn: .75 }, { f: x => (x > 0 ? 250 / x : NaN), nom: 'xy = 250', nomEn: .55 }], [0, 45], [0, 25], [{ x: 20, y: 10, nom: 'T', dessus: true }], { axes: ['x', 'y'] }),
      choix: [r`Parce que $T$ contient plus de $x$ que de $y$`, r`Parce que les courbes plus élevées, comme $xy = 250$, ne touchent pas la droite et que les plus basses la coupent : 200 est le plus haut niveau accessible`, r`Parce que $T$ est à égale distance des deux axes`], bonne: 1,
      pourquoi: [r`Le contenu du panier n'est pas un critère : seul compte le niveau d'utilité atteint.`,
        r`Une courbe d'indifférence qui coupe la droite peut être dépassée ; une courbe qui ne la touche pas est hors budget. La courbe tangente est la meilleure accessible.`,
        r`$T = (20\,;10)$ n'est même pas à égale distance des axes. Ce qui compte, c'est la tangence avec la courbe d'indifférence.`] },
    { id: 'inl39', notion: 'interpretation', enonce: r`Lab 7 : on maximise $f = xy$ sous $x + 2y = 8$ ; l'optimum vaut 8, avec $\lambda = -2$. Sur le graphique, la contrainte passe à $x + 2y = 9$ (en pointillé) et touche une courbe de niveau plus élevée. Que dit $-\lambda = 2$ ?`,
      visuel: courbeSeule([{ f: x => (x <= 8 ? (8 - x) / 2 : NaN), nom: 'x + 2y = 8', nomEn: .1 }, { f: x => (x <= 9 ? (9 - x) / 2 : NaN), pointille: true, nom: 'x + 2y = 9', nomEn: .6 }, { f: x => (x > 0 ? 8 / x : NaN), nom: 'xy = 8', nomEn: .97 }, { f: x => (x > 0 ? 81 / 8 / x : NaN), nom: 'xy ≈ 10,1', nomEn: .8 }], [0, 10], [0, 5], [{ x: 4, y: 2, nom: '(4 ; 2)' }], { axes: ['x', 'y'] }),
      choix: [r`Le maximum de $xy$ double quand la contrainte passe de 8 à 9`, r`Il faut 2 unités de contrainte en plus pour gagner 1 sur le maximum`, r`Desserrer la contrainte d'une unité (de 8 à 9) augmente le maximum de $xy$ d'environ 2 : il passe d'environ 8 à environ 10`], bonne: 2,
      pourquoi: [r`Doubler, ce serait passer de 8 à 16. Le gain est d'environ $-\lambda = 2$ par unité de contrainte.`,
        r`C'est l'inverse : une unité de contrainte en plus rapporte environ 2.`,
        r`$-\lambda$ est la variation de la valeur optimale par unité ajoutée au second membre : $8 + 2 = 10$ (valeur exacte $\dfrac{81}{8} \approx 10{,}1$).`] },
    { id: 'inl40', notion: 'interpretation', enonce: r`On optimise $f$ sous une contrainte $g = 0$ et l'on trouve $\lambda = 0$ à la solution. Comment l'interpréter ?`,
      choix: [r`La contrainte ne gêne pas : la desserrer un peu ne changerait presque pas la valeur optimale`, r`Le problème n'a pas de solution`, r`La valeur optimale vaut 0`], bonne: 0,
      pourquoi: [r`$-\lambda = 0$ : au premier ordre, la valeur optimale ne varie pas quand on desserre la contrainte. Et $\nabla f = -\lambda\,\nabla g = (0\,;0)$ : l'optimum libre est déjà sur la contrainte.`,
        r`$(S)$ a bien une solution ; c'est seulement le multiplicateur qui est nul.`,
        r`$\lambda$ n'est pas la valeur optimale, c'est sa sensibilité à la contrainte.`] },
    { id: 'inl41', notion: 'interpretation', enonce: r`Lab 7 : pour produire 24 unités au moindre coût, on trouve $C^* = 48$ € et $\lambda = -1$, avec $g = KL - 24$. Quel nom économique donner à $-\lambda = 1$ ?`,
      choix: [r`Le coût moyen d'une unité`, r`Le prix d'une unité de capital`, r`Le coût marginal : produire une unité de plus, au moindre coût, coûte environ 1 € de plus`], bonne: 2,
      pourquoi: [r`Le coût moyen vaut $\dfrac{48}{24} = 2$ € par unité. $-\lambda$ mesure le coût d'une unité <b>de plus</b>.`,
        r`Les prix des facteurs (6 € et 4 €) sont des données ; $-\lambda$ sort de l'optimisation.`,
        r`$-\lambda = \dfrac{dC^*}{dQ}$ : en passant de 24 à 25 unités, le coût minimal passe d'environ 48 € à environ 49 €.`] },
  ],
};
