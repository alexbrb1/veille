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
          question: { enonce: r`Le seul point critique de $f(x,y) = x^2 - y^2 + 4x$ est $(-2\,;0)$. Est-ce un extremum ?`, choix: [`Non : c'est un point-selle`, r`Oui : un minimum, car $f(x,0) = x^2 + 4x$ est minimale en $x = -2$`, r`Oui, puisque $\nabla f(-2\,;0) = (0\,;0)$`], bonne: 0,
            pourquoi: [r`Le long de $y = 0$, $f(x,0) = x^2 + 4x$ monte de part et d'autre de $x = -2$ ; le long de $x = -2$, $f(-2,y) = -4 - y^2$ descend. Des valeurs au-dessus et au-dessous de $f(-2\,;0) = -4$ : point-selle, comme $x^2 - y^2$.`,
              r`Une seule direction ne suffit pas : le long de la droite $x = -2$, $f(-2,y) = -4 - y^2$ passe sous $-4$.`,
              r`Un point critique n'est qu'un candidat : il peut être un minimum, un maximum ou un point-selle.`] } },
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
          question: { enonce: r`Le point $(0\,;0)$ est le seul point critique de $f(x,y) = -x^2 + xy - y^2$. En ce point, $f$ présente :`, choix: ['un maximum local', 'un minimum local', 'un point-selle'], bonne: 0,
            pourquoi: [r`$f''_{x^2} = -2$, $f''_{y^2} = -2$, $f''_{xy} = 1$ : $H = (-2)(-2) - 1^2 = 3 > 0$ et $f''_{x^2} < 0$, maximum local.`,
              r`$H = 3 > 0$ dit « extremum », mais $f''_{x^2} = -2 < 0$ : la surface est bombée, c'est un maximum.`,
              r`Le point-selle demande $H < 0$. Attention au signe : $(-2) \times (-2) = +4$, donc $H = 4 - 1 = 3 > 0$.`] } },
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
          question: { enonce: r`Pour $f(x,y) = x^4 + y^2$, le point $(0\,;0)$ est le seul point critique et $H(0\,;0) = 0$. Que conclure ?`, choix: [r`$(0\,;0)$ est un minimum global, car $f(x,y) \ge 0 = f(0\,;0)$`, r`On ne peut rien dire de $(0\,;0)$, puisque le test ne conclut pas`, r`$(0\,;0)$ est un point-selle, puisque $H = 0$`], bonne: 0,
            pourquoi: [r`Le test ne conclut pas, mais l'étude directe, si : $x^4 \ge 0$ et $y^2 \ge 0$, donc $f(x,y) \ge 0 = f(0\,;0)$ partout.`,
              r`Le test se tait, mais on peut encore étudier $f$ directement : ici $f(x,y) = x^4 + y^2 \ge 0 = f(0\,;0)$.`,
              r`Le point-selle, c'est $H < 0$. Avec $H = 0$ tout est possible ; ici $f \ge 0 = f(0\,;0)$, c'est un minimum.`] } },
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
          question: { enonce: r`On maximise $f(x,y) = xy$ sous la contrainte $x + 2y = 8$ par substitution. On obtient :`, choix: [r`$\varphi(x) = 4x - 0{,}5x^2$, maximale en $x = 4$ (donc $y = 2$)`, r`$\varphi(x) = 4x - x^2$, maximale en $x = 2$ (donc $y = 2$)`, r`$\varphi(x) = 8x - x^2$, maximale en $x = 4$ (donc $y = 4$)`], bonne: 0,
            pourquoi: [r`$2y = 8 - x$, donc $y = 4 - 0{,}5x$ et $\varphi(x) = x(4 - 0{,}5x)$. $\varphi'(x) = 4 - x = 0$ : $x = 4$, $y = 2$, et $f = 8$.`,
              r`Tu as divisé 8 par 2 mais pas $x$ : $y = 4 - x$ est faux. Vérifie : $(2\,;2)$ donne $2 + 2 \times 2 = 6$, pas 8.`,
              r`Tu as oublié de diviser par 2 : c'est $2y$ qui vaut $8 - x$. Vérifie : $(4\,;4)$ donne $4 + 8 = 12$, pas 8.`] } },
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
          question: { enonce: r`On maximise $f(x,y) = xy$ sous $x + 2y = 8$, avec $F = xy + \lambda(x + 2y - 8)$. Le système $(S)$ donne :`, choix: [r`$\lambda = -2$, $x = 4$, $y = 2$`, r`$\lambda = -4$, $x = 8$, $y = 4$`, r`$\lambda = -2$, $x = 2$, $y = 4$`], bonne: 0,
            pourquoi: [r`$y + \lambda = 0$ et $x + 2\lambda = 0$ donnent $y = -\lambda$ et $x = -2\lambda$ ; dans la contrainte, $-2\lambda - 2\lambda = 8$, donc $\lambda = -2$.`,
              r`Tu n'as remplacé que $x$ dans la contrainte : $x + 2y = -2\lambda + 2(-\lambda) = -4\lambda$, pas $-2\lambda$. Vérifie : $(8\,;4)$ donne $8 + 8 = 16$, pas 8.`,
              r`Tu as inversé $x$ et $y$ : $F'_x = y + \lambda$ donne $y = -\lambda = 2$, et $F'_y = x + 2\lambda$ donne $x = 4$. Vérifie : $2 + 2 \times 4 = 10 \neq 8$.`] } },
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
          question: { enonce: r`On minimise $C = 2x + 8y$ sous $xy = 16$. Le système $(S)$ donne $x = 8$, $y = 2$ et $\lambda = -1$. Le hessien bordé et la conclusion sont :`, choix: [r`$\Delta = -32$ : minimum local sous la contrainte`, r`$\Delta = 32$ : maximum local sous la contrainte`, r`$\Delta = -32$ : maximum local sous la contrainte`], bonne: 0,
            pourquoi: [r`$g'_x = y = 2$, $g'_y = x = 8$, $F''_{x^2} = F''_{y^2} = 0$, $F''_{xy} = \lambda = -1$ : $\Delta = -2\,(0 + 8) + 8\,(-2 - 0) = -32 < 0$, minimum.`,
              r`Tu as pris $F''_{xy} = 1$, la dérivée croisée de $xy$ seul. Dans $\Delta$, c'est celle de $F$ : $F''_{xy} = \lambda = -1$.`,
              r`Le calcul est juste, mais la lecture est inversée : $\Delta < 0$ donne un <b>minimum</b>, $\Delta > 0$ un maximum.`] } },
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
          question: { enonce: r`Exemple 7.6 : $U = xy$ sous $2x + 4y = 80$ donne $U^* = 200$ et $\lambda = -5$. Avec un budget de 82 €, l'utilité maximale devient environ :`, choix: ['$210$', '$190$', '$202$'], bonne: 0,
            pourquoi: [r`$-\lambda = 5$ : chaque euro en plus rapporte environ 5. Pour 2 euros : $200 + 2 \times 5 = 210$ (valeur exacte $\dfrac{82^2}{32} \approx 210{,}1$).`,
              r`Tu as utilisé $\lambda = -5$ au lieu de $-\lambda = 5$. Plus de budget ne peut pas faire baisser l'utilité maximale.`,
              r`Tu as ajouté le nombre d'euros. Chaque euro rapporte $-\lambda = 5$ d'utilité, pas 1.`] } },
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
    { id: 'c2', notion: 'critique', enonce: r`Le point critique de $f(x,y) = x^2 + xy + 2y^2 - 4x - 9y$, et la valeur de $f$ en ce point, sont :`, choix: [r`$(1\,;2)$, où $f = -11$`, r`$(2\,;1)$, où $f = -9$`, r`$(2\,;2{,}25)$, où $f = -9{,}625$`], bonne: 0,
      pourquoi: [r`Le système $2x + y - 4 = 0$, $x + 4y - 9 = 0$ donne $x = 1$ et $y = 2$, puis $f(1\,;2) = 1 + 2 + 8 - 4 - 18 = -11$.`, r`Tu as inversé $x$ et $y$. Vérifie : $f'_x(2\,;1) = 4 + 1 - 4 = 1 \neq 0$, ce point n'est pas critique.`, r`Tu as oublié le terme $xy$ en dérivant ($2x - 4 = 0$ et $4y - 9 = 0$). Or $xy$ ajoute $y$ dans $f'_x$ et $x$ dans $f'_y$ : les deux équations forment un système.`],
      correction: [[r`Dérivées premières (le terme $xy$ donne $y$, puis $x$).`, r`f'_x = 2x + y - 4 \qquad f'_y = x + 4y - 9`], [r`De $f'_x = 0$, on isole $y$.`, r`y = 4 - 2x`], [r`On remplace dans $f'_y = 0$.`, r`x + 4(4 - 2x) - 9 = 0 \iff -7x + 7 = 0 \iff x = 1`], [r`On revient à $y$, puis on calcule $f$.`, r`y = 2 \qquad f(1\,;2) = 1 + 2 + 8 - 4 - 18 = -11`]] },
    { id: 'c3', notion: 'critique', enonce: r`En un point $M_0$ intérieur au domaine, on trouve $f'_x(M_0) = 0$ et $f'_y(M_0) = 3$. Que peut-on affirmer ?`, choix: [r`$M_0$ n'est pas un extremum local : ce n'est pas un point critique`, r`$M_0$ est un point critique, qu'il reste à classer avec $H$`, r`On ne peut rien affirmer sans calculer $H(M_0)$`], bonne: 0,
      pourquoi: [r`Un point critique exige les <b>deux</b> dérivées nulles. Ici $f'_y(M_0) = 3 \neq 0$ : en bougeant seulement $y$, $f$ monte d'un côté et descend de l'autre. Par la Proposition 7.1, ce n'est pas un extremum local.`, r`Une seule dérivée nulle ne suffit pas : point critique veut dire $\nabla f(M_0) = (0\,;0)$, donc aussi $f'_y(M_0) = 0$.`, r`Le test avec $H$ ne sert qu'aux points critiques. Ici la condition du premier ordre échoue déjà ($f'_y \neq 0$) : on conclut sans $H$.`] },
    { id: 'c4', notion: 'critique', enonce: r`Le seul point critique de $f(x,y) = x^2 + 4xy + y^2$ est $(0\,;0)$. Le long des deux axes, $f(x,0) = x^2$ et $f(0,y) = y^2$ sont positifs. En calculant $f(t,-t)$, on conclut que $(0\,;0)$ est :`, choix: [r`un point-selle, car $f(t,-t) = -2t^2 < 0$`, r`un minimum local, car $f(t,-t) = 6t^2 \ge 0$`, r`un minimum local : il suffit que $f \ge 0$ le long des deux axes`], bonne: 0,
      pourquoi: [r`$f(t,-t) = t^2 - 4t^2 + t^2 = -2t^2$ : sur la diagonale $y = -x$, $f$ passe sous $f(0\,;0) = 0$, alors qu'elle passe au-dessus le long des axes.`, r`Erreur de signe : $4 \times t \times (-t) = -4t^2$, pas $+4t^2$. Donc $f(t,-t) = t^2 - 4t^2 + t^2 = -2t^2$.`, r`Regarder deux directions ne suffit pas : un minimum demande $f \ge f(0\,;0)$ dans <b>tout</b> un voisinage. Sur la diagonale $y = -x$, $f(t,-t) = -2t^2 < 0$.`],
      correction: [[r`On remplace $x$ par $t$ et $y$ par $-t$.`, r`f(t,-t) = t^2 + 4t(-t) + (-t)^2 = t^2 - 4t^2 + t^2 = -2t^2`], [r`Des valeurs au-dessus de 0 (le long des axes) et au-dessous (sur la diagonale) : pas d'extremum.`, r`(0\,;0) \text{ est un point-selle}`]] },
    { id: 'c5', notion: 'critique', enonce: r`Le point critique de $f(x,y) = x^2 + xy + y^2 - 3x - 6y$ est :`, choix: [r`$(0\,;3)$`, r`$(1{,}5\,;3)$`, r`$(3\,;0)$`], bonne: 0,
      pourquoi: [r`Le système $2x + y - 3 = 0$, $x + 2y - 6 = 0$ donne $x = 0$ et $y = 3$.`, r`Tu as oublié le terme $xy$ : il ajoute $y$ dans $f'_x$ et $x$ dans $f'_y$. Les équations ne se résolvent plus séparément.`, r`Tu as inversé $x$ et $y$. Vérifie : $f'_x(3\,;0) = 6 + 0 - 3 = 3$, ce n'est pas nul.`],
      correction: [[r`Dérivées premières.`, r`f'_x = 2x + y - 3 \qquad f'_y = x + 2y - 6`], [r`De $f'_x = 0$, on isole $y$.`, r`y = 3 - 2x`], [r`On remplace dans $f'_y = 0$.`, r`x + 2(3 - 2x) - 6 = 0 \iff -3x = 0 \iff x = 0`], [r`On revient à $y$.`, r`y = 3`]] },
    { id: 'c6', notion: 'critique', enonce: r`Les points critiques de $f(x,y) = x^3 - 3x + y^2 - 2y$ sont :`, choix: [r`$(1\,;1)$ et $(-1\,;1)$`, r`$(1\,;1)$ seulement`, r`$(1\,;1)$ et $(1\,;-1)$`], bonne: 0,
      pourquoi: [r`$3x^2 - 3 = 0$ donne $x = 1$ ou $x = -1$, et $2y - 2 = 0$ donne $y = 1$.`, r`$x^2 = 1$ a deux solutions : $x = 1$ <b>et</b> $x = -1$. Tu en as oublié une.`, r`Le « plus ou moins » porte sur $x$ (équation $x^2 = 1$), pas sur $y$ : $2y - 2 = 0$ donne seulement $y = 1$.`],
      correction: [[r`Dérivées premières.`, r`f'_x = 3x^2 - 3 \qquad f'_y = 2y - 2`], [r`On annule.`, r`3x^2 - 3 = 0 \iff x = 1 \text{ ou } x = -1 \qquad 2y - 2 = 0 \iff y = 1`]] },
    { id: 'c7', notion: 'critique', enonce: r`Les points critiques de $f(x,y) = x^3 + y^3 - 3xy$ sont :`, choix: [r`$(0\,;0)$ et $(1\,;1)$`, r`$(1\,;1)$ seulement`, r`$(0\,;0)$ et $(-1\,;-1)$`], bonne: 0,
      pourquoi: [r`$y = x^2$ et $x = y^2$ donnent $x = x^4$, donc $x = 0$ ou $x = 1$.`, r`En résolvant $x = x^4$, tu as divisé par $x$ et perdu la solution $x = 0$. Il faut factoriser : $x(x^3 - 1) = 0$.`, r`Vérifie : $f'_x(-1\,;-1) = 3 \times 1 - 3 \times (-1) = 6$, ce n'est pas nul. L'équation $x^3 = 1$ donne $x = 1$, pas $-1$.`],
      correction: [[r`Dérivées premières.`, r`f'_x = 3x^2 - 3y \qquad f'_y = 3y^2 - 3x`], [r`On annule : chaque équation donne une variable en fonction de l'autre.`, r`y = x^2 \qquad x = y^2`], [r`On remplace $y$ par $x^2$ dans la seconde.`, r`x = x^4 \iff x(x^3 - 1) = 0 \iff x = 0 \text{ ou } x = 1`], [r`Avec $y = x^2$.`, r`(0\,;0) \quad\text{et}\quad (1\,;1)`]] },
    { id: 'c8', notion: 'critique', enonce: r`$f$ est différentiable et $(2\,;1)$ est un point critique de $f$, avec $f(2\,;1) = 5$. D'après la différentielle, quand on passe de $(2\,;1)$ à $(2{,}1\,;0{,}8)$, $f$ vaut environ :`, choix: [r`$5$, car $df = f'_x\,dx + f'_y\,dy = 0$`, r`$4{,}9$, car $df = dx + dy = -0{,}1$`, r`on ne peut pas l'estimer sans connaître $f'_x(2\,;1)$ et $f'_y(2\,;1)$`], bonne: 0,
      pourquoi: [r`En un point critique, $f'_x = f'_y = 0$, donc $df = 0 \times 0{,}1 + 0 \times (-0{,}2) = 0$ : au premier ordre, $f$ ne varie pas ($f \approx 5$).`, r`$df$ n'est pas $dx + dy$ : chaque déplacement est multiplié par la dérivée partielle correspondante, $df = f'_x\,dx + f'_y\,dy$. Ici les deux dérivées sont nulles.`, r`On les connaît : « point critique » veut dire justement $f'_x(2\,;1) = f'_y(2\,;1) = 0$.`],
      correction: [[r`Déplacement.`, r`dx = 0{,}1 \qquad dy = -0{,}2`], [r`Différentielle en un point critique.`, r`df = f'_x(2\,;1)\,dx + f'_y(2\,;1)\,dy = 0 \times 0{,}1 + 0 \times (-0{,}2) = 0`], [r`Estimation.`, r`f(2{,}1\,;0{,}8) \approx 5 + 0 = 5`]] },
    { id: 'cg1', notion: 'critique', gen: () => {
      let x0, y0; do { x0 = tirer([-4, -3, -2, -1, 1, 2, 3, 4, 5]); y0 = tirer([-4, -3, -2, -1, 1, 2, 3, 4, 5]); } while (x0 === y0);
      const p = 2 * x0 + y0, q = x0 + 2 * y0, fx = poly([[2, 'x'], [1, 'y'], [-p, '']]), fy = poly([[1, 'x'], [2, 'y'], [-q, '']]), yx = poly([[p, ''], [-2, 'x']]);
      return { enonce: r`Le point critique de $f(x,y) = ${poly([[1, 'x^{2}'], [1, 'xy'], [1, 'y^{2}'], [-p, 'x'], [-q, 'y']])}$ est :`,
        choix: [`$${pt(x0, y0)}$`, `$${pt(y0, x0)}$`, `$${pt(p / 2, q / 2)}$`], bonne: 0,
        pourquoi: [r`Le système $${fx} = 0$, $${fy} = 0$ donne $x = ${x0}$ et $y = ${y0}$.`,
          r`Tu as inversé $x$ et $y$. Vérifie dans $f'_x = ${fx}$ : avec $x = ${y0}$ et $y = ${x0}$, on trouve $${y0 - x0}$, pas 0.`,
          r`Tu as oublié le terme $xy$ en dérivant ($2x = ${p}$ et $2y = ${q}$). Or $xy$ ajoute $y$ dans $f'_x$ et $x$ dans $f'_y$ : les deux équations forment un système.`],
        correction: [[r`Dérivées premières (le terme $xy$ donne $y$, puis $x$).`, r`f'_x = ${fx} \qquad f'_y = ${fy}`],
          [r`De $f'_x = 0$, on isole $y$.`, r`y = ${yx}`],
          [r`On remplace dans $f'_y = 0$.`, r`x + 2\left(${yx}\right) ${q < 0 ? '+ ' + -q : q > 0 ? '- ' + q : ''} = 0 \iff ${poly([[-3, 'x'], [2 * p - q, '']])} = 0 \iff x = ${x0}`],
          [r`On revient à $y$.`, r`y = ${p} - 2 \times ${par(x0)} = ${y0}`]] };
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
    { id: 'h3', notion: 'hessien', enonce: r`En un point critique $M_0$, on trouve $f''_{x^2}(M_0) = 3$ et $f''_{y^2}(M_0) = -2$, mais on ne connaît pas $f''_{xy}(M_0)$. Que peut-on conclure ?`, choix: [r`Un point-selle : $H = -6 - \big(f''_{xy}\big)^2 < 0$ quelle que soit $f''_{xy}$`, r`Rien : sans $f''_{xy}$, on ne peut pas calculer $H$`, r`Un minimum local, car $f''_{x^2}(M_0) = 3 > 0$`], bonne: 0,
      pourquoi: [r`$H = f''_{x^2}\,f''_{y^2} - \big(f''_{xy}\big)^2 = -6 - \big(f''_{xy}\big)^2$. On retire un carré, jamais négatif, à $-6$ : $H \le -6 < 0$ dans tous les cas.`, r`On n'a pas besoin de sa valeur : le carré $\big(f''_{xy}\big)^2$ est positif ou nul, et on le <b>soustrait</b> à $3 \times (-2) = -6$. $H$ est donc forcément négatif.`, r`On ne lit le signe de $f''_{x^2}$ que si $H > 0$. Ici $H = -6 - \big(f''_{xy}\big)^2 < 0$ : point-selle.`] },
    { id: 'h4', notion: 'hessien', enonce: r`Les points critiques de $f(x,y) = x^3 - 12x + 3y^2 - 6y$ sont $(2\,;1)$ et $(-2\,;1)$. Le test du second ordre donne :`, choix: [r`$(2\,;1)$ : minimum local ; $(-2\,;1)$ : point-selle`, r`$(2\,;1)$ : minimum local ; $(-2\,;1)$ : maximum local`, r`$(2\,;1)$ et $(-2\,;1)$ : deux minima locaux, car $f''_{y^2} = 6 > 0$`], bonne: 0,
      pourquoi: [r`$H(x,y) = 6x \times 6 - 0^2 = 36x$. En $(2\,;1)$ : $H = 72 > 0$ et $f''_{x^2} = 12 > 0$, minimum. En $(-2\,;1)$ : $H = -72 < 0$, point-selle.`, r`En $(-2\,;1)$, tu as lu $f''_{x^2} = -12 < 0$ sans regarder $H$. Or $H(-2\,;1) = -72 < 0$ : c'est un point-selle, le signe de $f''_{x^2}$ ne compte plus.`, r`On ne décide pas avec $f''_{y^2}$ seule. Il faut $H = 36x$ : il est négatif en $(-2\,;1)$, qui est donc un point-selle.`],
      correction: [[r`Dérivées secondes.`, r`f''_{x^2} = 6x \qquad f''_{y^2} = 6 \qquad f''_{xy} = 0`], [r`Déterminant hessien.`, r`H(x,y) = 6x \times 6 - 0^2 = 36x`], [r`En $(2\,;1)$.`, r`H = 72 > 0,\; f''_{x^2} = 12 > 0 \;:\; \text{minimum local}`], [r`En $(-2\,;1)$.`, r`H = -72 < 0 \;:\; \text{point-selle}`]] },
    { id: 'h5', notion: 'hessien', enonce: r`Pour $f(x,y) = x^3 - 3x + y^2 - 2y$, on a $H(x,y) = 12x$ et $f''_{x^2} = 6x$. Le point critique $(-1\,;1)$ est :`, choix: ['un point-selle', 'un maximum local', 'un minimum local'], bonne: 0,
      pourquoi: [r`$H(-1\,;1) = -12 < 0$ : point-selle, pas d'extremum.`, r`Tu as regardé $f''_{x^2} = -6 < 0$ en premier. On regarde d'abord $H$ : ici $H = -12 < 0$, donc point-selle, et le signe de $f''_{x^2}$ ne compte plus.`, r`Un minimum demande $H > 0$. Ici $H = -12$.`] },
    { id: 'h6', notion: 'hessien', enonce: r`Pour $f(x,y) = x^2 + xy + y^2 - 3x - 6y$, le déterminant hessien $H$ vaut :`, choix: ['$3$', '$4$', '$5$'], bonne: 0,
      pourquoi: [r`$f''_{x^2} = 2$, $f''_{y^2} = 2$, $f''_{xy} = 1$ : $H = 2 \times 2 - 1^2 = 3$.`, r`Tu as oublié le terme croisé : le $xy$ de $f$ donne $f''_{xy} = 1$, et il faut soustraire $1^2$.`, r`Tu as ajouté le carré du terme croisé au lieu de le soustraire : $H = 4 - 1$, pas $4 + 1$.`],
      correction: [[r`Dérivées premières.`, r`f'_x = 2x + y - 3 \qquad f'_y = x + 2y - 6`], [r`Dérivées secondes.`, r`f''_{x^2} = 2 \qquad f''_{y^2} = 2 \qquad f''_{xy} = 1`], [r`On applique la formule.`, r`H = 2 \times 2 - 1^2 = 3`]] },
    { id: 'h7', notion: 'hessien', enonce: r`Pour $g(x,y) = 2x^3 - 6xy + 3y^2$, on a $g''_{x^2} = 12x$, $g''_{y^2} = 6$ et $g''_{xy} = -6$. Le point critique $(1\,;1)$ est :`, choix: ['un minimum local', 'un point-selle', 'un maximum local'], bonne: 0,
      pourquoi: [r`$H(1\,;1) = 12 \times 6 - (-6)^2 = 36 > 0$ et $g''_{x^2} = 12 > 0$ : minimum local.`, r`$H(1\,;1) = 72 - 36 = 36$, positif. Tu as peut-être calculé $H$ en $(0\,;0)$, où il vaut $-36$, ou ajouté 36 avec le mauvais signe.`, r`$g''_{x^2}(1\,;1) = 12$ est positif : c'est un minimum, pas un maximum.`],
      correction: [[r`Formule de $H$. Attention : $(-6)^2 = 36$.`, r`H(x,y) = 12x \times 6 - (-6)^2 = 72x - 36`], [r`Au point $(1\,;1)$.`, r`H(1\,;1) = 36 > 0 \qquad g''_{x^2}(1\,;1) = 12 > 0`], [r`Conclusion : minimum local.`, r`g(1\,;1) = 2 - 6 + 3 = -1`]] },
    { id: 'h8', notion: 'hessien', enonce: r`Pour $f(x,y) = x^3 + y^3 - 3xy$, le déterminant hessien en un point $(x\,;y)$ quelconque vaut :`, choix: [r`$36xy - 9$`, r`$36xy + 9$`, r`$36xy + 3$`], bonne: 0,
      pourquoi: [r`$f''_{x^2} = 6x$, $f''_{y^2} = 6y$, $f''_{xy} = -3$ : $H = 6x \times 6y - (-3)^2 = 36xy - 9$.`, r`Le carré $(-3)^2 = 9$ est positif, et on le <b>soustrait</b> : $36xy - 9$.`, r`Tu as soustrait $f''_{xy} = -3$ sans le mettre au carré. C'est $\big(f''_{xy}\big)^2 = 9$ qu'on soustrait.`],
      correction: [[r`Dérivées premières.`, r`f'_x = 3x^2 - 3y \qquad f'_y = 3y^2 - 3x`], [r`Dérivées secondes ($-3y$ dérivé par rapport à $y$ donne $-3$).`, r`f''_{x^2} = 6x \qquad f''_{y^2} = 6y \qquad f''_{xy} = -3`], [r`Formule de $H$.`, r`H = 6x \times 6y - (-3)^2 = 36xy - 9`]] },
    { id: 'h9', notion: 'hessien', enonce: r`Pour $f(x,y) = x^3 + y^3 - 3xy$, on a $H(x,y) = 36xy - 9$ et $f''_{x^2} = 6x$. Le point critique $(0\,;0)$ est :`, choix: ['un point-selle', 'un minimum local', 'un point où le test ne conclut pas'], bonne: 0,
      pourquoi: [r`$H(0\,;0) = -9 < 0$ : point-selle.`, r`Un minimum demande $H > 0$. Ici $H(0\,;0) = -9$.`, r`Le test ne conclut pas quand $H = 0$. Ici c'est $f''_{x^2}(0\,;0)$ qui vaut 0, mais $H(0\,;0) = -9 < 0$ : on conclut, c'est un point-selle.`] },
    { id: 'h10', notion: 'hessien', enonce: r`Le point $(1\,;1)$ est un point critique de $f(x,y) = 3xy - x^3 - y^3$. En ce point, $f$ présente :`, choix: [r`un maximum local, où $f$ vaut 1`, r`un minimum local, où $f$ vaut 1`, r`un maximum local, où $f$ vaut $-1$`], bonne: 0,
      pourquoi: [r`$f''_{x^2} = -6x$, $f''_{y^2} = -6y$, $f''_{xy} = 3$ : $H(1\,;1) = 36 - 9 = 27 > 0$ et $f''_{x^2}(1\,;1) = -6 < 0$, maximum. $f(1\,;1) = 3 - 1 - 1 = 1$.`, r`Attention au signe : la dérivée seconde de $-x^3$ est $-6x$, donc $f''_{x^2}(1\,;1) = -6 < 0$. La surface est bombée : maximum.`, r`$-1$ est la valeur en $(1\,;1)$ de la fonction du cours $x^3 + y^3 - 3xy$. Ici les signes sont inversés : $f(1\,;1) = 3 - 1 - 1 = 1$.`],
      correction: [[r`Dérivées secondes.`, r`f''_{x^2} = -6x \qquad f''_{y^2} = -6y \qquad f''_{xy} = 3`], [r`Au point $(1\,;1)$.`, r`H = (-6)(-6) - 3^2 = 27 > 0 \qquad f''_{x^2} = -6 < 0`], [r`Maximum local, de valeur :`, r`f(1\,;1) = 3 - 1 - 1 = 1`]] },
    { id: 'hg1', notion: 'hessien', gen: () => {
      let a, b, c; do { a = tirer([-3, -2, -1, 1, 2, 3]); b = tirer([-3, -2, -1, 1, 2, 3]); c = tirer([-5, -4, -3, -2, -1, 1, 2, 3, 4, 5]); } while (a * b === c * c);
      const d = entier(-9, 9), e = entier(-9, 9), H = 4 * a * b - c * c;
      return { enonce: r`Pour $f(x,y) = ${poly([[a, 'x^{2}'], [c, 'xy'], [b, 'y^{2}'], [d, 'x'], [e, 'y']])}$, le déterminant hessien vaut, en tout point :`,
        choix: [`$${H}$`, `$${a * b - c * c}$`, `$${4 * a * b - 4 * c * c}$`], bonne: 0,
        pourquoi: [r`$f''_{x^2} = ${2 * a}$, $f''_{y^2} = ${2 * b}$, $f''_{xy} = ${c}$ : $H = ${par(2 * a)} \times ${par(2 * b)} - ${par(c)}^{2} = ${H}$.`,
          r`Tu as pris les coefficients de $x^2$ et de $y^2$ comme dérivées secondes. Or $\big(${poly([[a, 'x^{2}']])}\big)'' = ${2 * a}$ : il faut les doubler.`,
          r`Tu as doublé aussi la dérivée croisée. Le terme $${poly([[c, 'xy']])}$, dérivé par rapport à $x$ puis à $y$, donne $${c}$, pas $${2 * c}$.`],
        correction: [[r`Dérivées premières.`, r`f'_x = ${poly([[2 * a, 'x'], [c, 'y'], [d, '']])} \qquad f'_y = ${poly([[c, 'x'], [2 * b, 'y'], [e, '']])}`],
          [r`Dérivées secondes (ce sont des constantes).`, r`f''_{x^2} = ${2 * a} \qquad f''_{y^2} = ${2 * b} \qquad f''_{xy} = ${c}`],
          [r`Formule de $H$.`, r`H = ${par(2 * a)} \times ${par(2 * b)} - ${par(c)}^{2} = ${H}`]] };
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
    { id: 'g2', notion: 'global', enonce: r`Pour $f(x,y) = x^2 + y^3$, le point $(0\,;0)$ est le seul point critique et $H(0\,;0) = 0$. En $(0\,;0)$, $f$ présente :`, choix: [r`aucun extremum, car $f(0,t) = t^3$ change de signe près de 0`, r`un minimum local, car $f(x,0) = x^2 \ge 0 = f(0\,;0)$`, r`un minimum local, car $f''_{x^2}(0\,;0) = 2 > 0$`], bonne: 0,
      pourquoi: [r`Le long de l'axe des $y$, $f(0,t) = t^3$ est positif pour $t > 0$ et négatif pour $t < 0$ : il y a des valeurs des deux côtés de $f(0\,;0) = 0$.`, r`Une seule direction ne suffit pas. Le long de l'axe des $y$, $f(0,t) = t^3 < 0$ pour $t < 0$ : on descend sous $f(0\,;0)$.`, r`Le signe de $f''_{x^2}$ ne compte que si $H > 0$. Ici $H(0\,;0) = 2 \times 0 - 0^2 = 0$ : le test ne conclut pas, il faut étudier $f$ directement.`],
      correction: [[r`Dérivées secondes en $(0\,;0)$.`, r`f''_{x^2} = 2 \qquad f''_{y^2} = 6y = 0 \qquad f''_{xy} = 0 \qquad H = 0`], [r`Le test ne conclut pas : on étudie $f$ le long de l'axe des $y$.`, r`f(0,t) = t^3 > 0 \text{ si } t > 0 \qquad f(0,t) = t^3 < 0 \text{ si } t < 0`], [r`Valeurs au-dessus et au-dessous de $f(0\,;0) = 0$.`, r`\text{pas d'extremum en } (0\,;0)`]] },
    { id: 'g3', notion: 'global', enonce: r`Pour $f(x,y) = (x - y)^2$, tous les points de la droite $y = x$ sont des points critiques, et $H = 0$ en chacun. En $(1\,;1)$, $f$ présente :`, choix: [r`un minimum global, car $f(x,y) \ge 0 = f(1\,;1)$ partout`, `aucun extremum, puisque le test du second ordre ne conclut pas`, r`un maximum local, car $f$ reste égale à 0 le long de la droite $y = x$`], bonne: 0,
      pourquoi: [r`Un carré n'est jamais négatif : $f(x,y) \ge 0 = f(1\,;1)$ pour tous $x$ et $y$. Le minimum est global (atteint aussi en tous les points de la droite).`, r`« Le test ne conclut pas » ne veut pas dire « pas d'extremum » : il faut étudier $f$ directement, et ici $f \ge 0 = f(1\,;1)$.`, r`Hors de la droite, $f$ est strictement positive, donc au-dessus de $f(1\,;1) = 0$ : par exemple $f(1\,;0) = 1$. Ce n'est pas un maximum.`],
      correction: [[r`Dérivées premières : elles s'annulent dès que $x = y$.`, r`f'_x = 2(x - y) \qquad f'_y = -2(x - y)`], [r`Dérivées secondes et $H$.`, r`f''_{x^2} = 2 \qquad f''_{y^2} = 2 \qquad f''_{xy} = -2 \qquad H = 4 - 4 = 0`], [r`Le test ne conclut pas ; on regarde $f$ directement.`, r`f(x,y) = (x - y)^2 \ge 0 = f(1\,;1)`]] },
    { id: 'g4', notion: 'global', enonce: r`En un point critique $M_0$, on trouve $H > 0$ et $f''_{x^2} > 0$. On peut affirmer que $f$ admet en $M_0$ :`, choix: ['un minimum local, pas forcément global', 'un minimum global', 'un point-selle'], bonne: 0,
      pourquoi: [r`Le test du second ordre ne regarde que le voisinage du point : il donne un extremum local.`, r`Le test ne dit rien de ce qui se passe loin du point. Exemple : $x^3 - 3x + y^2 - 2y$ a un minimum local en $(1\,;1)$, mais descend vers $-\infty$ ailleurs.`, r`Le point-selle correspond à $H < 0$.`] },
    { id: 'g5', notion: 'global', enonce: r`$f(x,y) = x^3 - 3x + y^2 - 2y$ a un minimum local en $(1\,;1)$, où $f = -3$. Ce minimum est-il global ?`, choix: [r`Non, car $f(x,1) \to -\infty$ quand $x \to -\infty$`, r`Oui, car $H(1\,;1) = 12 > 0$`, `Oui, car c'est le seul minimum local`], bonne: 0,
      pourquoi: [r`Par exemple $f(-3\,;1) = -19$, plus bas que $-3$.`, r`$H > 0$ garantit un extremum <b>local</b> seulement.`, r`Être le seul minimum local ne suffit pas : la fonction peut plonger vers $-\infty$ sans avoir d'autre point critique. Ici $f(-3\,;1) = -19 < -3$.`] },
    { id: 'g6', notion: 'global', enonce: r`Soit $f(x,y) = x + y$ sur $D = \{(x,y) : x > 0,\ y > 0,\ x + y < 10\}$, le triangle <b>sans</b> son bord. $f$ admet-elle un maximum global sur $D$, et pourquoi ?`, choix: [r`Non : $f$ s'approche de 10 sans l'atteindre, car $D$ n'est pas fermé`, r`Oui : $f$ est continue et $D$ est borné, donc Weierstrass s'applique`, r`Non, car une fonction affine comme $x + y$ n'admet jamais de maximum global`], bonne: 0,
      pourquoi: [r`Dans $D$, $x + y < 10$ : la valeur 10 n'est jamais atteinte, mais on s'en approche autant qu'on veut. Weierstrass exige un domaine fermé <b>et</b> borné ; ici le bord est exclu.`, r`Il manque une hypothèse : $D$ doit être fermé et borné. Ici le bord $x + y = 10$ est exclu, et $f$ n'atteint jamais 10.`, r`La conclusion est juste, pas la raison : sur le triangle fermé (bord compris), la même fonction $x + y$ atteint son maximum 10, sur le bord. C'est l'absence du bord qui empêche le maximum.`] },
    { id: 'g7', notion: 'global', enonce: r`La fonction $f(x,y) = x^2 + xy + y^2 - 3x - 6y$ admet un minimum global. Sa valeur est :`, choix: ['$-9$', r`$-6{,}75$`, r`$-11{,}25$`], bonne: 0,
      pourquoi: [r`Le point critique est $(0\,;3)$ et $f(0\,;3) = 9 - 18 = -9$. C'est un minimum global : $f(x,y) = -9 + x^2 + x(y - 3) + (y - 3)^2 \ge -9$.`, r`Tu as trouvé le point $(1{,}5\,;3)$ en oubliant le terme $xy$ dans les dérivées, puis calculé $f(1{,}5\,;3)$. Ce n'est pas le point critique : $f'_x(1{,}5\,;3) = 3 + 3 - 3 = 3 \neq 0$.`, r`Tu as oublié le terme $xy$ partout : en dérivant (point $(1{,}5\,;3)$) et en calculant $f$. Le vrai point critique est $(0\,;3)$.`],
      correction: [[r`Dérivées premières.`, r`f'_x = 2x + y - 3 \qquad f'_y = x + 2y - 6`], [r`On résout : $y = 3 - 2x$, puis $x + 2(3 - 2x) - 6 = 0$.`, r`x = 0 \qquad y = 3`], [r`Valeur en ce point.`, r`f(0\,;3) = 0 + 0 + 9 - 0 - 18 = -9`], [r`C'est bien le minimum global (indication du Lab).`, r`f(x,y) = -9 + x^2 + x(y - 3) + (y - 3)^2 \ge -9`]] },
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
    { id: 'p1', notion: 'profit', enonce: r`Le profit, en milliers d'euros, est $\pi(x,y) = -x^2 - y^2 + xy + 10x + 4y$. Son maximum (global) vaut :`, choix: ["52 milliers d'euros", "40 milliers d'euros", "39 milliers d'euros"], bonne: 0,
      pourquoi: [r`Le point critique est $(8\,;6)$ et $\pi(8\,;6) = -64 - 36 + 48 + 80 + 24 = 52$.`, r`Tu as inversé $x$ et $y$ : $\pi(6\,;8) = 40$. De $\pi'_y = x - 2y + 4 = 0$ on tire $x = 2y - 4$ : c'est $x$ le plus grand.`, r`Tu as oublié le terme $xy$ en dérivant et trouvé $(5\,;2)$, où $\pi = 39$. Avec $xy$, les dérivées forment un système : $-2x + y + 10 = 0$ et $x - 2y + 4 = 0$.`],
      correction: [[r`Dérivées premières.`, r`\pi'_x = -2x + y + 10 \qquad \pi'_y = x - 2y + 4`], [r`De $\pi'_y = 0$ : $x = 2y - 4$, puis dans $\pi'_x = 0$.`, r`-2(2y - 4) + y + 10 = 0 \iff -3y + 18 = 0 \iff y = 6,\; x = 8`], [r`Nature : $H = (-2)(-2) - 1^2 = 3 > 0$ et $\pi''_{x^2} = -2 < 0$, maximum (global, d'après le cours).`, r`\pi(8\,;6) = -64 - 36 + 48 + 80 + 24 = 52`]] },
    { id: 'p2', notion: 'profit', enonce: r`Le profit d'une entreprise est $\pi(x,y) = -2x^2 - y^2 + 2xy + 20x + 4y$. Son point critique est :`, choix: [r`$(12\,;14)$`, r`$(14\,;12)$`, r`$(5\,;2)$`], bonne: 0,
      pourquoi: [r`$y = x + 2$, puis $-2x + 24 = 0$ : $x = 12$ et $y = 14$.`, r`Tu as inversé $x$ et $y$. De $\pi'_y = 0$ on tire $y = x + 2$ : c'est $y$ le plus grand.`, r`Tu as oublié le terme $2xy$ : il ajoute $2y$ dans $\pi'_x$ et $2x$ dans $\pi'_y$.`],
      correction: [[r`Dérivées premières.`, r`\pi'_x = -4x + 2y + 20 \qquad \pi'_y = -2y + 2x + 4`], [r`De $\pi'_y = 0$, on isole $y$.`, r`y = x + 2`], [r`On remplace dans $\pi'_x = 0$.`, r`-4x + 2(x + 2) + 20 = 0 \iff -2x + 24 = 0 \iff x = 12`], [r`On revient à $y$.`, r`y = 12 + 2 = 14`],
        [r`Nature : $H > 0$ et $\pi''_{x^2} < 0$, c'est un maximum local.`, r`\pi''_{x^2} = -4 \quad \pi''_{y^2} = -2 \quad \pi''_{xy} = 2 \qquad H = 8 - 4 = 4`]] },
    { id: 'p3', notion: 'profit', enonce: r`Le profit $\pi(x,y) = -2x^2 - y^2 + 2xy + 20x + 4y$ est en milliers d'euros, avec $x$ et $y$ en centaines d'unités. Il est maximal en $(12\,;14)$, où il vaut 148. Si l'entreprise produit 100 unités de A en plus, sans changer B, son profit :`, choix: ['baisse de 2 000 €', r`reste à 148 000 €, car $\pi'_x(12\,;14) = 0$`, 'baisse de 2 €'], bonne: 0,
      pourquoi: [r`100 unités de plus, c'est $x = 13$ : $\pi(13\,;14) = -338 - 196 + 364 + 260 + 56 = 146$, soit 2 milliers d'euros de moins.`, r`$\pi'_x = 0$ dit seulement qu'au premier ordre le profit ne bouge pas pour un <b>petit</b> déplacement. Pour une unité de $x$ entière (100 pièces), l'effet du second ordre se voit : $\pi$ baisse de 2.`, r`Lis les unités : $\pi$ est en <b>milliers</b> d'euros. Une baisse de 2 veut dire 2 000 €.`],
      correction: [[r`100 unités de A en plus : $x$ passe de 12 à 13.`, r`\pi(13\,;14) = -2 \times 169 - 196 + 2 \times 13 \times 14 + 260 + 56`], [r`On calcule.`, r`\pi(13\,;14) = -338 - 196 + 364 + 260 + 56 = 146`], [r`Écart, en milliers d'euros.`, r`146 - 148 = -2 \;:\; \text{baisse de } 2\,000 \text{ €}`]] },
    { id: 'p4', notion: 'profit', enonce: r`Pour deux produits A et B, le profit est $\pi(x,y) = -x^2 - 2y^2 + 2xy + 6x + 8y$. Son point critique est :`, choix: [r`$(10\,;7)$`, r`$(7\,;10)$`, r`$(3\,;2)$`], bonne: 0,
      pourquoi: [r`$x = y + 3$, puis $-2y + 14 = 0$ : $y = 7$ et $x = 10$.`, r`Tu as inversé $x$ et $y$. De $\pi'_x = 0$ on tire $x = y + 3$ : c'est $x$ le plus grand.`, r`Tu as oublié le terme $2xy$ : il ajoute $2y$ dans $\pi'_x$ et $2x$ dans $\pi'_y$. Sans lui on trouve $(3\,;2)$, qui n'annule pas les vraies dérivées.`],
      correction: [[r`Dérivées premières.`, r`\pi'_x = -2x + 2y + 6 \qquad \pi'_y = -4y + 2x + 8`], [r`De $\pi'_x = 0$, on isole $x$.`, r`x = y + 3`], [r`On remplace dans $\pi'_y = 0$.`, r`-4y + 2(y + 3) + 8 = 0 \iff -2y + 14 = 0 \iff y = 7`], [r`On revient à $x$.`, r`x = 7 + 3 = 10`]] },
    { id: 'p5', notion: 'profit', enonce: r`Pour $\pi(x,y) = -x^2 - 2y^2 + 2xy + 6x + 8y$, on a $\pi''_{x^2} = -2$, $\pi''_{y^2} = -4$ et $\pi''_{xy} = 2$. Au point critique :`, choix: [r`$H = 4$ : maximum local`, r`$H = 12$ : maximum local`, r`$H = 4$ : minimum local`], bonne: 0,
      pourquoi: [r`$H = (-2)(-4) - 2^2 = 4 > 0$ et $\pi''_{x^2} = -2 < 0$ : maximum local.`, r`Tu as ajouté le carré du terme croisé. On le soustrait : $8 - 4 = 4$.`, r`$H > 0$ dit seulement « extremum ». C'est le signe de $\pi''_{x^2} = -2 < 0$ qui dit « maximum ».`] },
    { id: 'p6', notion: 'profit', enonce: r`Lab 7 : le profit $\pi(x,y) = -x^2 - 2y^2 + 2xy + 6x + 8y$ (en milliers d'euros) est maximal en $(10\,;7)$. Combien l'entreprise gagne-t-elle à fabriquer les deux produits plutôt que A seul ($y = 0$) ?`, choix: ["49 milliers d'euros", "55 milliers d'euros", "40 milliers d'euros"], bonne: 0,
      pourquoi: [r`Avec les deux produits : $\pi(10\,;7) = 58$. Avec A seul : $\pi(x,0) = -x^2 + 6x$ est maximal en $x = 3$, où il vaut 9. Écart : $58 - 9 = 49$.`, r`Tu as retiré 3, la <b>quantité</b> optimale de A seul. Il faut retirer le <b>profit</b> correspondant, $\pi(3\,;0) = -9 + 18 = 9$.`, r`Tu as calculé $\pi(3\,;0)$ en oubliant $-x^2$ : $6 \times 3 = 18$. En fait $\pi(3\,;0) = -9 + 18 = 9$, d'où un écart de 49.`],
      correction: [[r`Profit maximal avec les deux produits.`, r`\pi(10\,;7) = -100 - 98 + 140 + 60 + 56 = 58`], [r`A seul : on maximise $\pi(x,0) = -x^2 + 6x$.`, r`-2x + 6 = 0 \iff x = 3 \qquad \pi(3\,;0) = -9 + 18 = 9`], [r`Écart.`, r`58 - 9 = 49 \text{ milliers d'euros}`]] },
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
    { id: 's1', notion: 'substitution', enonce: r`Sous la contrainte $x + y = 10$, la fonction $f(x,y) = x^2 + y^2$ admet en $(5\,;5)$ :`, choix: ['un minimum, égal à 50', 'un maximum, égal à 50', 'un minimum, égal à 25'], bonne: 0,
      pourquoi: [r`$\varphi(x) = x^2 + (10 - x)^2 = 2x^2 - 20x + 100$, avec $\varphi''(x) = 4 > 0$ : $\varphi$ est convexe, $x = 5$ donne son minimum, $\varphi(5) = 25 + 25 = 50$.`, r`C'est le même point que pour $xy$ sous $x + y = 10$, mais pas la même nature : ici $\varphi''(x) = 4 > 0$, donc minimum. Aux extrémités, par exemple en $(10\,;0)$, $f$ vaut 100.`, r`Tu as compté un seul des deux carrés : $f(5\,;5) = 5^2 + 5^2 = 50$.`],
      correction: [[r`On isole $y$ et on remplace.`, r`y = 10 - x \qquad \varphi(x) = x^2 + (10 - x)^2 = 2x^2 - 20x + 100`], [r`On dérive et on annule.`, r`\varphi'(x) = 4x - 20 = 0 \iff x = 5`], [r`$\varphi''(x) = 4 > 0$ : $\varphi$ est convexe, c'est un minimum (global).`, r`f(5\,;5) = 25 + 25 = 50`]] },
    { id: 's2', notion: 'substitution', enonce: r`On maximise $U(x,y) = xy$ sous la contrainte $2x + 4y = 80$ par substitution. On obtient :`, choix: [r`$\varphi(x) = 20x - 0{,}5x^2$, maximale en $x = 20$`, r`$\varphi(x) = 80x - 2x^2$, maximale en $x = 20$`, r`$\varphi(x) = 20x - 2x^2$, maximale en $x = 5$`], bonne: 0,
      pourquoi: [r`$y = 20 - 0{,}5x$, donc $\varphi(x) = x(20 - 0{,}5x) = 20x - 0{,}5x^2$, et $\varphi'(x) = 20 - x = 0$ pour $x = 20$.`, r`Le bon $x$, mais une mauvaise fonction : tu as écrit $y = 80 - 2x$ sans diviser par 4. Ce $\varphi$ n'est pas l'utilité (en $x = 20$, il vaut 800 au lieu de 200).`, r`Tu as divisé 80 par 4 mais pas $2x$ : $y = 20 - 2x$ est faux. Il faut diviser tous les termes, $\dfrac{2x}{4} = 0{,}5x$.`],
      correction: [[r`On isole $y$ : $4y = 80 - 2x$, puis on divise tout par 4.`, r`y = 20 - 0{,}5x`], [r`On remplace dans $U$.`, r`\varphi(x) = x(20 - 0{,}5x) = 20x - 0{,}5x^2`], [r`On dérive et on annule ; $\varphi'' = -1 < 0$ : maximum.`, r`\varphi'(x) = 20 - x = 0 \iff x = 20 \qquad y = 10`]] },
    { id: 's3', notion: 'substitution', enonce: r`Un consommateur maximise $U(x,y) = xy$ sous la contrainte $3x + 5y = 150$. Par substitution, son panier optimal est :`, choix: [r`$(25\,;15)$`, r`$(15\,;25)$`, r`$(5\,;15)$`], bonne: 0,
      pourquoi: [r`$y = 30 - 0{,}6x$, $\varphi(x) = 30x - 0{,}6x^2$, $\varphi'(x) = 30 - 1{,}2x = 0$ : $x = 25$, puis $y = 15$.`, r`Tu as inversé $x$ et $y$. Vérifie le budget : $3 \times 15 + 5 \times 25 = 170$, pas 150.`, r`Tu as divisé 150 par 5 mais pas $3x$ : $y = 30 - 3x$ est faux, il faut $y = 30 - 0{,}6x$. Vérifie : $3 \times 5 + 5 \times 15 = 90$, le budget n'est pas dépensé.`],
      correction: [[r`On isole $y$ : $5y = 150 - 3x$.`, r`y = 30 - 0{,}6x`], [r`On remplace dans $U$.`, r`\varphi(x) = 30x - 0{,}6x^2`], [r`On dérive et on annule ; $\varphi'' = -1{,}2 < 0$ : maximum.`, r`30 - 1{,}2x = 0 \iff x = 25 \qquad y = 30 - 15 = 15`]] },
    { id: 's4', notion: 'substitution', enonce: r`Un consommateur maximise $U(x,y) = xy$ avec un budget de 150 € et des prix de 3 € et 5 €. Son utilité maximale vaut :`, choix: ['$375$', '$1\\,500$', '$40$'], bonne: 0,
      pourquoi: [r`Optimum en $(25\,;15)$ : $U = 25 \times 15 = 375$.`, r`Tu as pris $x = \dfrac{150}{3} = 50$ et $y = \dfrac{150}{5} = 30$ : cela dépense deux fois le budget.`, r`Tu as additionné $25 + 15$. L'utilité est le <b>produit</b> $xy$.`],
      correction: [[r`Contrainte : $3x + 5y = 150$. On isole $y$.`, r`y = 30 - 0{,}6x`], [r`On remplace dans $U$.`, r`\varphi(x) = 30x - 0{,}6x^2`], [r`On dérive et on annule.`, r`30 - 1{,}2x = 0 \iff x = 25`], [r`On revient à $y$ et à $U$.`, r`y = 15 \qquad U = 25 \times 15 = 375`]] },
    { id: 's5', notion: 'substitution', enonce: r`Après substitution, on trouve $\varphi'(x_0) = 0$ et $\varphi''(x_0) < 0$, mais $\varphi''$ change de signe ailleurs. Le point $(x_0\,;y_0)$ correspondant est :`, choix: [r`un maximum local de $f$ sous la contrainte, pas forcément global`, r`le maximum global de $f$ sous la contrainte`, r`un maximum local de $f$ sur tout le plan, sans contrainte`], bonne: 0,
      pourquoi: [r`$\varphi''(x_0) < 0$ donne un maximum local de $\varphi$ (Module 5). Pour le global, il faudrait $\varphi$ concave partout, ou comparer les valeurs sur tout le domaine.`, r`Le global demande plus : $\varphi$ concave sur tout son domaine (Exemple 7.5 : $\varphi'' = -2$ partout), ou une comparaison des valeurs. Ici $\varphi''$ change de signe.`, r`$\varphi$ ne décrit $f$ que <b>sur la contrainte</b>. Hors de la contrainte, $f$ peut faire mieux : pour $xy$ sous $x + y = 10$, $(5\,;5)$ n'est même pas un point critique de $f$.`] },
    { id: 's6', notion: 'substitution', enonce: `Pour laquelle de ces contraintes la méthode par substitution est-elle impraticable ?`, choix: [r`$x^4 + xy + y^5 = 3$`, r`$KL = 36$`, r`$x^2 + 4y = 20$`], bonne: 0,
      pourquoi: [r`On ne sait isoler ni $x$ ni $y$ : $x$ apparaît dans $x^4$ et dans $xy$, $y$ dans $xy$ et dans $y^5$. C'est le cas où le cours recommande Lagrange.`, r`Elle n'est pas linéaire, mais on isole $L$ sans peine : $L = \dfrac{36}{K}$. C'est ce que fait le cours dans l'Exemple 7.7 ($C = 3K + \dfrac{432}{K}$).`, r`$x$ est au carré, mais $y$ s'isole : $y = 5 - \dfrac{x^2}{4}$. La substitution marche.`] },
    { id: 's7', notion: 'substitution', enonce: r`On maximise $Q(K,L) = KL$ sous la contrainte $4K + 2L = 120$. Après substitution, on obtient :`, choix: [r`$Q(K) = 60K - 2K^2$`, r`$Q(K) = 120K - 4K^2$`, r`$Q(K) = 60K - 2K$`], bonne: 0,
      pourquoi: [r`$L = 60 - 2K$, donc $Q = K(60 - 2K) = 60K - 2K^2$.`, r`Tu as écrit $L = 120 - 4K$ : il faut diviser par 2, car c'est $2L$ qui vaut $120 - 4K$.`, r`En développant $K(60 - 2K)$, le second terme est $K \times 2K = 2K^2$, pas $2K$.`] },
    { id: 'sg1', notion: 'substitution', gen: () => {
      const k = tirer([2, 3, 4]), n = entier(1, 3), S = 2 * k * (k + 1) * n, v = S * S / (4 * k);
      return { enonce: r`La plus grande valeur de $f(x,y) = xy$ sous la contrainte $x + ${k}y = ${S}$ ($x, y \ge 0$) est :`, choix: [`$${fr(v)}$`, `$${fr(2 * v)}$`, `$${fr((S / (k + 1)) ** 2)}$`], bonne: 0,
        pourquoi: [r`$y = \dfrac{${S} - x}{${k}}$, donc $\varphi(x) = \dfrac{${S}x - x^2}{${k}}$, maximale en $x = ${S / 2}$ ; alors $y = ${S / (2 * k)}$ et $f = ${fr(v)}$.`,
          r`Tu as pris $x = ${S / 2}$ et $y = ${S / k}$ : ce point ne respecte pas la contrainte ($${S / 2} + ${k} \times ${S / k} = ${S / 2 + S}$). Avec $x = ${S / 2}$, il reste $y = ${S / (2 * k)}$.`,
          r`Tu as supposé $x = y$, comme pour $x + y = ${S}$. Ici les coefficients diffèrent : $x = y = ${S / (k + 1)}$ respecte la contrainte, mais ne donne pas le maximum.`],
        correction: [[r`On isole $y$ et on remplace.`, r`y = \dfrac{${S} - x}{${k}} \qquad \varphi(x) = \dfrac{${S}x - x^2}{${k}}`], [r`On dérive et on annule.`, r`\varphi'(x) = \dfrac{${S} - 2x}{${k}} = 0 \iff x = ${S / 2}`],
          [r`$\varphi''(x) = -\dfrac{2}{${k}} < 0$ : maximum. On revient à $y$ et à $f$.`, r`y = \dfrac{${S} - ${S / 2}}{${k}} = ${S / (2 * k)} \qquad f = ${S / 2} \times ${S / (2 * k)} = ${fr(v)}`]] };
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
      const k = entier(1, 4), m = 2 * a * b * k, c = fr(m / b), e = fr(a / b);
      return { enonce: r`On maximise $U(x,y) = xy$ sous la contrainte $${a}x + ${b}y = ${m}$ par substitution. On obtient :`,
        choix: [r`$\varphi(x) = ${c}x - ${e}x^{2}$, maximale en $x = ${b * k}$`, r`$\varphi(x) = ${c}x - ${a}x^{2}$, maximale en $x = ${k}$`, r`$\varphi(x) = ${fr(m)}x - ${a}x^{2}$, maximale en $x = ${b * k}$`], bonne: 0,
        pourquoi: [r`$${b}y = ${m} - ${a}x$ donne $y = ${c} - ${e}x$, d'où $\varphi(x) = x\,y = ${c}x - ${e}x^{2}$ ; $\varphi'(x) = ${c} - ${fr(2 * a / b)}x = 0$ donne $x = ${b * k}$.`,
          r`Tu as divisé ${m} par ${b} mais pas $${a}x$ : $y = ${c} - ${a}x$ est faux. Il faut diviser tous les termes : $\dfrac{${a}}{${b}} = ${e}$.`,
          r`Le bon $x$, mais une mauvaise fonction : tu as écrit $y = ${m} - ${a}x$, sans diviser par ${b}. Ce $\varphi$ vaut ${b} fois l'utilité, pas l'utilité.`],
        correction: [[r`On isole $y$ : $${b}y = ${m} - ${a}x$, puis on divise chaque terme par ${b}.`, r`y = ${c} - ${e}x`], [r`On remplace dans $U$.`, r`\varphi(x) = x\left(${c} - ${e}x\right) = ${c}x - ${e}x^{2}`],
          [r`On dérive et on annule ; $\varphi'' < 0$ : maximum.`, r`\varphi'(x) = ${c} - ${fr(2 * a / b)}x = 0 \iff x = ${b * k} \qquad y = ${a * k}`]] };
    } },

    // ---------- Lagrangien ----------
    { id: 'l1', notion: 'lagrangien', source: 'prof', num: 705, enonce: r`Pour optimiser $f(x,y)$ sous la contrainte $g(x,y) = 0$, le lagrangien est :`, choix: [r`$F = f \times g$`, r`$F = f'_x + \lambda\,g'_x$`, r`$F = f + \lambda\,g$`], bonne: 2,
      pourquoi: [r`On ne multiplie pas $f$ par $g$ : on ajoute à $f$ la contrainte multipliée par $\lambda$.`, r`C'est le membre de gauche de la première équation de $(S)$, obtenu <b>après</b> avoir dérivé le lagrangien.`, r`Définition 7.4 : $F(x,y,\lambda) = f(x,y) + \lambda\,g(x,y)$.`] },
    { id: 'l2', notion: 'lagrangien', enonce: r`Pour $U = xy$ sous $2x + 4y = 80$, un camarade écrit $F = xy + \lambda(80 - 2x - 4y)$ et trouve $\lambda = 5$. Avec la convention du cours, $g = 2x + 4y - 80$, que trouve-t-on ?`, choix: [r`$\lambda = -5$ ; l'utilité marginale du revenu est $-\lambda = 5$`, r`$\lambda = 5$ ; l'utilité marginale du revenu est $-\lambda = -5$`, r`$\lambda = -5$ ; l'utilité marginale du revenu est $\lambda = -5$`], bonne: 0,
      pourquoi: [r`Son $g$ est l'opposé de celui du cours, donc son $\lambda$ aussi : $\lambda = -5$. Avec la convention du cours, c'est $-\lambda = 5$ qui s'interprète : un euro de plus rapporte environ 5 d'utilité.`, r`Changer le signe de $g$ change le signe de $\lambda$ (le produit $\lambda g$ reste le même). Et une utilité marginale du revenu négative serait absurde : plus de budget ne fait pas baisser l'utilité maximale.`, r`Le bon $\lambda$, mais la mauvaise lecture : avec $F = f + \lambda g$ et $g = $ dépense $-$ budget, c'est $-\lambda$ qui s'interprète, ici $-\lambda = 5$.`],
      correction: [[r`Les deux lagrangiens sont égaux si les produits $\lambda g$ le sont.`, r`\lambda\,(2x + 4y - 80) = 5\,(80 - 2x - 4y) \iff \lambda = -5`], [r`Avec la convention du cours, on lit $-\lambda$.`, r`-\lambda = 5 \;:\; \text{un euro de budget en plus rapporte environ 5 d'utilité}`]] },
    { id: 'l3', notion: 'lagrangien', enonce: r`Une entreprise minimise $C = 2x + 8y$ sous la contrainte $xy = 16$, avec $F = 2x + 8y + \lambda(xy - 16)$. Les équations $F'_x = 0$ et $F'_y = 0$ s'écrivent :`, choix: [r`$2 + \lambda y = 0$ et $8 + \lambda x = 0$`, r`$2 + \lambda x = 0$ et $8 + \lambda y = 0$`, r`$2 + \lambda = 0$ et $8 + \lambda = 0$`], bonne: 0,
      pourquoi: [r`Par rapport à $x$, $y$ est une constante : $\lambda xy$ se dérive en $\lambda y$. Par rapport à $y$, il se dérive en $\lambda x$.`, r`Tu as dérivé $xy$ par rapport à $x$ en gardant $x$. C'est l'autre variable qui reste : $(xy)'_x = y$.`, r`$\lambda xy$ dérivé par rapport à $x$ donne $\lambda y$, pas $\lambda$. D'ailleurs ce système imposerait à la fois $\lambda = -2$ et $\lambda = -8$ : impossible.`],
      correction: [[r`Dérivée par rapport à $x$ ($y$ et $\lambda$ sont des constantes).`, r`F'_x = 2 + \lambda y`], [r`Dérivée par rapport à $y$.`, r`F'_y = 8 + \lambda x`], [r`Avec $F'_\lambda = xy - 16 = 0$, on obtient $(S)$, qui donne $\lambda = -1$, $x = 8$, $y = 2$.`, r`2 + \lambda y = 0 \qquad 8 + \lambda x = 0 \qquad xy = 16`]] },
    { id: 'l4', notion: 'lagrangien', enonce: r`Un consommateur maximise $U = xy$ sous $2x + 4y = 80$. Le système $(S)$ donne :`, choix: [r`$x = 20$ et $y = 10$`, r`$x = 10$ et $y = 20$`, r`$x = 40$ et $y = 20$`], bonne: 0,
      pourquoi: [r`$x = -4\lambda$, $y = -2\lambda$ et $\lambda = -5$.`, r`Tu as inversé. Vérifie le budget : $2 \times 10 + 4 \times 20 = 100$, pas 80. Le bien le moins cher est acheté en plus grande quantité.`, r`Tu as oublié un terme en remplaçant : $2(-4\lambda) + 4(-2\lambda) = -16\lambda$, pas $-8\lambda$. Ce point coûterait $80 + 80 = 160$ €.`],
      correction: [[r`Lagrangien.`, r`F = xy + \lambda(2x + 4y - 80)`], [r`Système $(S)$.`, r`y + 2\lambda = 0 \qquad x + 4\lambda = 0 \qquad 2x + 4y = 80`], [r`$x$ et $y$ en fonction de $\lambda$.`, r`x = -4\lambda \qquad y = -2\lambda`], [r`Dans la contrainte.`, r`-8\lambda - 8\lambda = 80 \iff \lambda = -5`], [r`Retour à $x$ et $y$.`, r`x = 20 \qquad y = 10`]] },
    { id: 'l5', notion: 'lagrangien', enonce: r`Un consommateur maximise $U = xy$ sous $x + 3y = 60$, avec $F = xy + \lambda(x + 3y - 60)$. Le multiplicateur vaut :`, choix: [r`$\lambda = -10$`, r`$\lambda = 10$`, r`$\lambda = -20$`], bonne: 0,
      pourquoi: [r`$(S)$ donne $y = -\lambda$ et $x = -3\lambda$, puis $-3\lambda - 3\lambda = 60$ : $\lambda = -10$ (et $x = 30$, $y = 10$).`, r`Erreur de signe : $-6\lambda = 60$ donne $\lambda = -10$. Avec $\lambda = 10$, on aurait $x = -30$ et $y = -10$.`, r`Tu n'as remplacé qu'une des deux inconnues : $x + 3y = -3\lambda + 3(-\lambda) = -6\lambda$, pas $-3\lambda$.`],
      correction: [[r`Système $(S)$.`, r`y + \lambda = 0 \qquad x + 3\lambda = 0 \qquad x + 3y = 60`], [r`$x$ et $y$ en fonction de $\lambda$.`, r`x = -3\lambda \qquad y = -\lambda`], [r`Dans la contrainte.`, r`-3\lambda - 3\lambda = 60 \iff \lambda = -10`], [r`Retour à $x$ et $y$.`, r`x = 30 \qquad y = 10 \qquad U = 300`]] },
    { id: 'l6', notion: 'lagrangien', enonce: r`La plus grande valeur de $f(x,y) = xy$ sous la contrainte $x + 2y = 8$ ($x, y \ge 0$) est :`, choix: ['$8$', '$10$', '$6$'], bonne: 0,
      pourquoi: [r`$(S)$ donne $\lambda = -2$, $x = 4$, $y = 2$ : $f = 8$.`, r`La courbe de niveau $xy = 10$ ne touche pas la droite $x + 2y = 8$ : aucun point de la contrainte ne donne 10.`, r`6 est atteint sur la droite, par exemple en $(2\,;3)$, mais on peut faire mieux : $(4\,;2)$ donne 8.`],
      correction: [[r`Lagrangien.`, r`F = xy + \lambda(x + 2y - 8)`], [r`Système $(S)$.`, r`y + \lambda = 0 \qquad x + 2\lambda = 0 \qquad x + 2y = 8`], [r`On remplace $x = -2\lambda$ et $y = -\lambda$ dans la contrainte.`, r`-4\lambda = 8 \iff \lambda = -2`], [r`Retour à $x$, $y$ et $f$.`, r`x = 4 \qquad y = 2 \qquad f(4\,;2) = 8`]] },
    { id: 'l7', notion: 'lagrangien', enonce: r`On maximise $f(x,y) = xy$ sous $x + 2y = 8$. Sur le graphique, la courbe de niveau $xy = 8$ est tangente à la droite. Que peut-on dire de la courbe de niveau $xy = 10$ ?`, choix: [r`Elle ne rencontre pas la droite : 10 est impossible sous la contrainte`, r`Elle coupe la droite en deux points, puisque 10 est plus grand que le niveau tangent 8`, r`Elle est aussi tangente à la droite, mais en un autre point que $xy = 8$`], bonne: 0,
      pourquoi: [r`Le maximum sur la droite est 8. Toute courbe de niveau plus haute passe au-dessus de la droite sans la toucher.`, r`Ce sont les courbes de niveau plus basses ($k = 2, 4, 6$) qui coupent la droite en deux points.`, r`Une seule courbe de niveau est tangente à la droite : celle du maximum, $k = 8$.`] },
    { id: 'l8', notion: 'lagrangien', enonce: r`Pour minimiser $C = 3K + 12L$ sous $KL = 36$ ($K, L > 0$), le système $(S)$ donne $\lambda = 1$ ou $\lambda = -1$. On garde $\lambda = -1$ parce que :`, choix: [r`$K = -\dfrac{12}{\lambda}$ et $L = -\dfrac{3}{\lambda}$ doivent être positifs`, 'un multiplicateur de Lagrange est toujours négatif', r`on cherche un minimum, ce qui impose $\lambda < 0$`], bonne: 0,
      pourquoi: [r`Avec $\lambda = 1$ on aurait $K = -12$ et $L = -3$ : impossible pour des quantités.`, r`Il n'existe pas de règle de ce genre. C'est la condition $K, L > 0$ de l'énoncé qui élimine $\lambda = 1$.`, r`La nature du point se lit sur le hessien bordé, pas sur le signe de $\lambda$. Ici c'est $K, L > 0$ qui tranche.`] },
    { id: 'l9', notion: 'lagrangien', enonce: r`Une entreprise minimise $C(K,L) = 3K + 12L$ sous la contrainte $KL = 36$ ($K, L > 0$). La solution est :`, choix: [r`$K = 12$ et $L = 3$`, r`$K = 3$ et $L = 12$`, r`$K = 6$ et $L = 6$`], bonne: 0,
      pourquoi: [r`Coût : $36 + 36 = 72$ €. On utilise beaucoup du facteur le moins cher.`, r`Tu as inversé : ce point coûte $9 + 144 = 153$ €. Le travail est cher (12 €), il en faut peu.`, r`Ce point respecte $KL = 36$, mais il coûte $18 + 72 = 90$ €, plus que 72 €.`],
      correction: [[r`Lagrangien.`, r`F = 3K + 12L + \lambda(KL - 36)`], [r`Système $(S)$.`, r`3 + \lambda L = 0 \qquad 12 + \lambda K = 0 \qquad KL = 36`], [r`$L$ et $K$ en fonction de $\lambda$.`, r`L = -\dfrac{3}{\lambda} \qquad K = -\dfrac{12}{\lambda}`], [r`Dans la contrainte.`, r`\dfrac{36}{\lambda^2} = 36 \iff \lambda = \pm 1`], [r`$K, L > 0$ impose $\lambda = -1$.`, r`K = 12 \qquad L = 3 \qquad C = 72 \text{ €}`]] },
    { id: 'l10', notion: 'lagrangien', enonce: r`Pour $U = xy$ sous $2x + 4y = 80$, un étudiant n'écrit que $F'_x = 0$ et $F'_y = 0$, et obtient $x = -4\lambda$, $y = -2\lambda$. Il ne sait pas comment trouver $\lambda$. Que lui manque-t-il ?`, choix: [r`La troisième équation $F'_\lambda = 0$, c'est-à-dire la contrainte, qui donne $\lambda = -5$`, r`Rien : il peut choisir $\lambda = 0$, d'où le point $(0\,;0)$`, r`Le hessien bordé, qui fixe la valeur de $\lambda$`], bonne: 0,
      pourquoi: [r`$F'_\lambda = 2x + 4y - 80 = 0$ : avec $x = -4\lambda$ et $y = -2\lambda$, on a $-16\lambda = 80$, donc $\lambda = -5$, $x = 20$, $y = 10$.`, r`$\lambda$ n'est pas libre : $(0\,;0)$ ne respecte même pas $2x + 4y = 80$. C'est $F'_\lambda = 0$ (la contrainte) qui fixe $\lambda$.`, r`Le hessien bordé sert <b>après</b> $(S)$, à classer le point trouvé ; il ne détermine pas $\lambda$.`],
      correction: [[r`Troisième équation de $(S)$ : la dérivée de $F$ par rapport à $\lambda$.`, r`F'_\lambda = 2x + 4y - 80 = 0`], [r`On remplace.`, r`2(-4\lambda) + 4(-2\lambda) = 80 \iff -16\lambda = 80 \iff \lambda = -5`], [r`Retour à $x$ et $y$.`, r`x = 20 \qquad y = 10`]] },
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
      let a, b; do { a = entier(2, 9); b = entier(2, 9); } while (a === b);
      const m = 10 * entier(4, 20);
      return { enonce: r`On maximise $U = xy$ sous la contrainte $${a}x + ${b}y = ${m}$, avec la convention du cours $F = f + \lambda g$. Les équations $F'_x = 0$ et $F'_y = 0$ donnent :`,
        choix: [r`$x = -${b}\lambda$ et $y = -${a}\lambda$`, r`$x = -${a}\lambda$ et $y = -${b}\lambda$`, r`$x = ${b}\lambda$ et $y = ${a}\lambda$`], bonne: 0,
        pourquoi: [r`$g = ${a}x + ${b}y - ${m}$ et $F = xy + \lambda g$. $F'_x = y + ${a}\lambda = 0$ donne $y = -${a}\lambda$ ; $F'_y = x + ${b}\lambda = 0$ donne $x = -${b}\lambda$.`,
          r`Les coefficients sont croisés : $F'_x = y + ${a}\lambda$ fait apparaître $y$ (dérivée de $xy$ par rapport à $x$), donc c'est $y$ qui vaut $-${a}\lambda$.`,
          r`Erreur de signe : $y + ${a}\lambda = 0$ donne $y = -${a}\lambda$. Comme on trouvera $\lambda < 0$, les quantités seront bien positives.`],
        correction: [[r`Contrainte et lagrangien.`, r`g = ${a}x + ${b}y - ${m} \qquad F = xy + \lambda(${a}x + ${b}y - ${m})`], [r`On dérive par rapport à $x$, puis à $y$.`, r`F'_x = y + ${a}\lambda = 0 \qquad F'_y = x + ${b}\lambda = 0`], [r`On isole.`, r`x = -${b}\lambda \qquad y = -${a}\lambda`]] };
    } },

    // ---------- Hessien bordé ----------
    { id: 'b1', notion: 'borde', source: 'prof', num: 707, enonce: r`Si le hessien bordé vérifie $\Delta < 0$ en un point critique du lagrangien, alors $f$ présente sous la contrainte :`, choix: ['un maximum local', 'un minimum local', 'aucune conclusion'], bonne: 1,
      pourquoi: [r`C'est l'inverse : le maximum correspond à $\Delta > 0$.`, r`$\Delta < 0$ : minimum local strict sous la contrainte.`, r`On ne peut pas conclure seulement quand $\Delta = 0$.`] },
    { id: 'b2', notion: 'borde', enonce: r`En un point critique du lagrangien, on trouve $\Delta = 12 > 0$ et $F''_{x^2} = 2 > 0$. Sous la contrainte, $f$ présente :`, choix: [r`un maximum local : seul le signe de $\Delta$ compte`, r`un minimum local, car $F''_{x^2} > 0$, comme dans le test sans contrainte`, r`aucune conclusion possible : les signes de $\Delta$ et de $F''_{x^2}$ se contredisent`], bonne: 0,
      pourquoi: [r`Proposition 7.5 : $\Delta > 0$ donne un maximum local strict sous la contrainte. Le signe de $F''_{x^2}$ n'intervient pas.`, r`Ce réflexe vient du test sans contrainte ($H > 0$, puis signe de $f''_{x^2}$). Avec le hessien bordé, on ne lit que $\Delta$ : $\Delta > 0$, maximum.`, r`On ne peut pas conclure seulement si $\Delta = 0$. Le signe de $F''_{x^2}$ n'entre pas dans le test.`] },
    { id: 'b3', notion: 'borde', enonce: r`Le déterminant $\begin{vmatrix} 0 & 2 & 4 \\ 2 & 0 & 1 \\ 4 & 1 & 0 \end{vmatrix}$ vaut :`, choix: ['$16$', '$8$', '$-16$'], bonne: 0,
      pourquoi: [r`$-2(0 - 4) + 4(2 - 0) = 8 + 8 = 16$.`, r`Tu n'as compté qu'un des deux morceaux du développement. Chacun vaut 8.`, r`Erreur de signe : $-2 \times (0 - 4) = +8$, pas $-8$.`],
      correction: [[r`On développe selon la première ligne (le premier terme est nul).`, r`\Delta = -2\,(2 \times 0 - 1 \times 4) + 4\,(2 \times 1 - 0 \times 4)`], [r`On calcule.`, r`\Delta = -2 \times (-4) + 4 \times 2 = 16`]] },
    { id: 'b4', notion: 'borde', enonce: r`Pour $F = 3K + 12L + \lambda(KL - 36)$ au point $K = 12$, $L = 3$, $\lambda = -1$, la dérivée seconde $F''_{KL}$ vaut :`, choix: ['$-1$', '$1$', '$0$'], bonne: 0,
      pourquoi: [r`$F'_K = 3 + \lambda L$, puis on dérive par rapport à $L$ : $F''_{KL} = \lambda = -1$.`, r`$F''_{KL} = \lambda$, et ici $\lambda = -1$. Le 1 serait la dérivée croisée de $KL$ seul, sans le $\lambda$ devant.`, r`Tu as dérivé $C = 3K + 12L$ seulement. Dans $\Delta$, ce sont les dérivées secondes de $F$, et le terme $\lambda KL$ compte.`] },
    { id: 'b5', notion: 'borde', enonce: r`On minimise $C = 3K + 12L$ sous $KL = 36$. La solution $\lambda = 1$ de $(S)$ donne le point $(-12\,;-3)$, où le hessien bordé vaut $\Delta = 72$. Que conclure ?`, choix: [r`C'est un maximum local du coût sous la contrainte, et il est hors du domaine $K, L > 0$ : on le rejette`, r`C'est le vrai coût minimal : $C(-12\,;-3) = -72$ est plus petit que $C(12\,;3) = 72$, l'autre point critique`, r`C'est un minimum local du coût sous la contrainte, car $\Delta > 0$ joue le même rôle que $H > 0$`], bonne: 0,
      pourquoi: [r`$\Delta > 0$ : maximum local sous la contrainte. De toute façon, des quantités négatives n'ont pas de sens : seul $(12\,;3)$, où $\Delta = -72 < 0$, est le minimum cherché.`, r`Un coût négatif obtenu avec des quantités négatives n'a aucun sens économique : l'énoncé impose $K, L > 0$. Et $\Delta > 0$ ne donne pas un minimum.`, r`Avec le hessien bordé, $\Delta > 0$ veut dire <b>maximum</b> local. L'analogie avec $H > 0$ est trompeuse.`],
      correction: [[r`Au point $(-12\,;-3)$, avec $\lambda = 1$.`, r`g'_K = L = -3 \qquad g'_L = K = -12 \qquad F''_{KL} = \lambda = 1`], [r`Déterminant, développé selon la première ligne.`, r`\Delta = \begin{vmatrix} 0 & -3 & -12 \\ -3 & 0 & 1 \\ -12 & 1 & 0 \end{vmatrix} = 3 \times 12 + (-12) \times (-3) = 72`], [r`$\Delta > 0$ : maximum local, et point exclu par $K, L > 0$.`, r`\text{on garde } (12\,;3),\ C = 72 \text{ €}`]] },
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
    { id: 'i2', notion: 'interpretation', enonce: r`On maximise $f = xy$ sous $g = x + 2y - 8 = 0$. Le point $(3\,;2{,}5)$ est sur la droite. Est-ce l'optimum ?`, choix: [r`Non : $\nabla f = (2{,}5\,;3)$ n'est pas parallèle à $\nabla g = (1\,;2)$`, r`Oui : $\nabla f$ et $\nabla g$ ont des coordonnées positives, ils sont donc parallèles`, r`On ne peut pas le savoir sans calculer $\lambda$`], bonne: 0,
      pourquoi: [r`$\nabla f = (y\,;x) = (2{,}5\,;3)$. Pour être parallèle à $(1\,;2)$, il faudrait une seconde coordonnée double de la première (5, pas 3). La courbe de niveau $xy = 7{,}5$ traverse donc la droite : en glissant vers $(4\,;2)$, on atteint $f = 8$.`, r`Parallèles veut dire proportionnels : $(2{,}5\,;3) = k\,(1\,;2)$ imposerait $k = 2{,}5$ et $k = 1{,}5$ à la fois. Impossible.`, r`Pas besoin de $\lambda$ : à l'optimum, $\nabla f = -\lambda\,\nabla g$, donc les gradients doivent être parallèles. Ils ne le sont pas : ce n'est pas l'optimum.`] },
    { id: 'i3', notion: 'interpretation', enonce: r`Un consommateur a pour utilité $U(x,y) = x^2y$. Les prix sont $p_x = 2$ € et $p_y = 6$ €. À l'optimum, sa consommation vérifie :`, choix: [r`$y = \dfrac{x}{6}$`, r`$y = \dfrac{3x}{2}$`, r`$y = \dfrac{x}{3}$`], bonne: 0,
      pourquoi: [r`$U'_x = 2xy$ et $U'_y = x^2$ : le TMS vaut $\dfrac{2xy}{x^2} = \dfrac{2y}{x}$. Égal au rapport des prix : $\dfrac{2y}{x} = \dfrac{2}{6}$, d'où $y = \dfrac{x}{6}$.`, r`Tu as inversé le rapport des prix : à l'optimum, $\dfrac{U'_x}{U'_y} = \dfrac{p_x}{p_y} = \dfrac{2}{6}$, pas $\dfrac{6}{2}$.`, r`Tu as pris le TMS de $xy$, $\dfrac{y}{x}$. Ici $U'_x = 2xy$ (dérivée de $x^2$) : le TMS est $\dfrac{2y}{x}$.`],
      correction: [[r`Utilités marginales.`, r`U'_x = 2xy \qquad U'_y = x^2`], [r`TMS égal au rapport des prix.`, r`\dfrac{2xy}{x^2} = \dfrac{2y}{x} = \dfrac{2}{6}`], [r`On isole $y$.`, r`y = \dfrac{x}{6}`]] },
    { id: 'i4', notion: 'interpretation', enonce: r`Un consommateur maximise son utilité sous une contrainte de budget, avec $F = U + \lambda g$. Il trouve $\lambda = -5$. Cela signifie que :`, choix: ["un euro de budget en plus augmente l'utilité maximale d'environ 5", "il faut 5 euros de plus pour gagner 1 d'utilité", "l'utilité maximale vaut 5"], bonne: 0,
      pourquoi: [r`$-\lambda = 5$ est l'utilité marginale du revenu.`, r`C'est l'inverse : 1 euro de plus rapporte environ 5 d'utilité.`, r`$-\lambda$ n'est pas l'utilité maximale, c'est sa <b>variation</b> quand le budget augmente d'un euro.`] },
    { id: 'i5', notion: 'interpretation', enonce: r`Pour $U = xy$ sous $3x + 5y = 150$, on trouve $U^* = 375$ et $\lambda = -5$. Si le budget passe à 151 €, l'utilité maximale devient environ :`, choix: ['$380$', '$376$', '$370$'], bonne: 0,
      pourquoi: [r`$375 + (-\lambda) \times 1 = 375 + 5 = 380$. La valeur exacte est $380{,}02$.`, r`Tu as ajouté 1, le nombre d'euros. Chaque euro rapporte $-\lambda = 5$.`, r`Tu as ajouté $\lambda = -5$ au lieu de $-\lambda = 5$. Plus de budget ne peut pas faire baisser l'utilité maximale.`],
      correction: [[r`On lit l'utilité marginale du revenu.`, r`-\lambda = 5`], [r`Un euro de plus rapporte environ $-\lambda$.`, r`U^*(151) \approx 375 + 5 = 380`], [r`Valeur exacte, avec $x = \dfrac{m}{6}$ et $y = \dfrac{m}{10}$.`, r`U^*(151) = \dfrac{151^2}{60} \approx 380{,}02`]] },
    { id: 'i6', notion: 'interpretation', enonce: r`Pour produire 24 unités ($KL = 24$), le coût minimal est de 48 € et $\lambda = -1$. Le coût minimal pour produire 25 unités est environ :`, choix: ['49 €', '47 €', '50 €'], bonne: 0,
      pourquoi: [r`$48 + (-\lambda) \times 1 = 49$ €. La valeur exacte est $12\sqrt{50/3} \approx 48{,}99$ €.`, r`Tu as ajouté $\lambda = -1$ au lieu de $-\lambda = 1$. Produire plus ne peut pas coûter moins.`, r`Tu as fait une règle de trois : $48 \times \dfrac{25}{24} = 50$. Le coût minimal n'est pas proportionnel à la production : c'est $-\lambda = 1$ qui donne le coût de l'unité en plus.`],
      correction: [[r`$-\lambda$ est le coût d'une unité produite en plus.`, r`-\lambda = 1`], [r`Estimation.`, r`C^*(25) \approx 48 + 1 = 49 \text{ €}`], [r`Valeur exacte avec $C^*(Q) = 12\sqrt{\dfrac{2Q}{3}}$.`, r`C^*(25) = 12\sqrt{\dfrac{50}{3}} \approx 48{,}99 \text{ €}`]] },
    { id: 'i7', notion: 'interpretation', enonce: r`Pour $f = xy$ sous $g = x + 2y - 8 = 0$, l'optimum est $(4\,;2)$, avec $\lambda = -2$. Que vérifie-t-on en ce point ?`, choix: [r`$\nabla f = (2\,;4) = 2\,\nabla g$, et $2 = -\lambda$`, r`$\nabla f = (4\,;2)$ n'est pas parallèle à $\nabla g = (1\,;2)$ : il y a une erreur`, r`$\nabla f = (2\,;4) = 2\,\nabla g$, et $2 = \lambda$`], bonne: 0,
      pourquoi: [r`$\nabla f = (y\,;x) = (2\,;4)$ et $\nabla g = (1\,;2)$ : $\nabla f = 2\,\nabla g = -\lambda\,\nabla g$, comme le disent les deux premières équations de $(S)$.`, r`$f'_x = y$ et $f'_y = x$ : en $(4\,;2)$, $\nabla f = (2\,;4)$, pas $(4\,;2)$. Il est bien parallèle à $\nabla g$.`, r`Avec $F = f + \lambda g$, les équations $f'_x + \lambda g'_x = 0$ et $f'_y + \lambda g'_y = 0$ donnent $\nabla f = -\lambda\,\nabla g$. Le coefficient 2 est donc $-\lambda$.`] },
    { id: 'i8', notion: 'interpretation', enonce: r`Une entreprise maximise sa production $Q = KL$ avec un budget de 120 €. Elle trouve $Q^* = 450$ et $\lambda = -7{,}5$. Comment interpréter $-\lambda = 7{,}5$ ?`, choix: ["Un euro de budget en plus augmente la production maximale d'environ 7,5 unités", "Un euro de budget en plus diminue la production maximale d'environ 7,5 unités", "Chaque unité produite coûte 7,5 €"], bonne: 0,
      pourquoi: [r`Vérification : avec 121 €, $Q^* = \dfrac{121^2}{32} \approx 457{,}5$.`, r`Plus de budget ne peut pas faire baisser la production maximale. C'est $-\lambda$, positif, qui mesure le gain.`, r`$-\lambda$ se lit dans l'autre sens : ce que rapporte un euro de plus, en unités produites.`] },
    { id: 'i9', notion: 'interpretation', enonce: r`Un consommateur a pour utilité $U = xy$, avec des prix de 3 € et 5 € et un budget de 140 €. Il achète $x = 30$ et $y = 10$. Son choix est-il optimal ?`, choix: [r`Non : il gagne à acheter plus de $y$ et moins de $x$`, r`Non : il gagne à acheter plus de $x$ et moins de $y$`, `Oui : il dépense exactement tout son budget`], bonne: 0,
      pourquoi: [r`$\dfrac{U'_x}{p_x} = \dfrac{10}{3} \approx 3{,}3$ et $\dfrac{U'_y}{p_y} = \dfrac{30}{5} = 6$ : le dernier euro rapporte plus en $y$. Déplacer des euros de $x$ vers $y$ augmente $U$ (l'optimum est en $x \approx 23{,}3$, $y = 14$).`, r`Sens inversé : $U'_y = x = 30$ est grand. Un euro en $y$ rapporte $\dfrac{30}{5} = 6$ d'utilité, un euro en $x$ seulement $\dfrac{10}{3} \approx 3{,}3$.`, r`Dépenser tout le budget est nécessaire, pas suffisant : il faut aussi que le TMS $\dfrac{y}{x} = \dfrac{1}{3}$ soit égal au rapport des prix $\dfrac{3}{5}$. Ce n'est pas le cas.`],
      correction: [[r`Budget : $3 \times 30 + 5 \times 10 = 140$, tout est dépensé. Utilités marginales :`, r`U'_x = y = 10 \qquad U'_y = x = 30`], [r`Utilité du dernier euro dans chaque bien.`, r`\dfrac{U'_x}{p_x} = \dfrac{10}{3} \approx 3{,}3 \qquad \dfrac{U'_y}{p_y} = \dfrac{30}{5} = 6`], [r`Un euro en $y$ rapporte plus : on déplace la dépense vers $y$. L'optimum est :`, r`x = \dfrac{140}{6} \approx 23{,}3 \qquad y = \dfrac{140}{10} = 14`]] },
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
    { id: 'kc3', notion: 'critique', enonce: r`En un point $M_0$, la différentielle de $f$ est $df(M_0) = 2\,dx - dy$. $M_0$ est-il un point critique ?`, choix: [r`Non : $f'_x(M_0) = 2$ et $f'_y(M_0) = -1$ ne sont pas nuls`, r`Oui, car $df(M_0) = 0$ pour le déplacement $dx = 1$, $dy = 2$`, `On ne peut pas le savoir sans les dérivées secondes`], bonne: 0,
      pourquoi: [r`$df = f'_x\,dx + f'_y\,dy$ : on lit $f'_x(M_0) = 2$ et $f'_y(M_0) = -1$. Un point critique demande $df(M_0) = 0$ pour <b>tout</b> déplacement, c'est-à-dire les deux dérivées nulles.`, r`Trouver une direction où $df = 0$ ne suffit pas : c'est seulement la direction de la courbe de niveau. En un point critique, $df = 0$ dans <b>toutes</b> les directions.`, r`Être un point critique ne dépend que des dérivées <b>premières</b>, qu'on lit directement dans $df(M_0)$.`] },
    { id: 'kc4', notion: 'critique', enonce: r`Un point-selle est un point critique $M_0$ tel que :`, choix: [r`dans tout voisinage de $M_0$, $f$ prend des valeurs plus grandes et des valeurs plus petites que $f(M_0)$`, r`$f(M) \ge f(M_0)$ pour tous les points $M$ voisins de $M_0$ : la surface remonte tout autour, comme une selle`, r`le plan tangent en $M_0$ n'est pas horizontal : la surface y est penchée, comme une selle de cheval`], bonne: 0,
      pourquoi: [r`Ni maximum ni minimum. Pour $x^2 - y^2$ en $(0\,;0)$ : $f$ monte le long de l'axe des $x$ et descend le long de l'axe des $y$.`, r`Ça, c'est un minimum local.`, r`En un point-selle, le plan tangent <b>est</b> horizontal (c'est un point critique), et pourtant il n'y a pas d'extremum.`] },

    // Test du second ordre
    { id: 'kh1', notion: 'hessien', enonce: r`Pour conclure avec la Proposition 7.2 que $f$ (de classe $C^2$) admet un minimum local en $M_0$, que faut-il réunir, au minimum ?`, choix: [r`$\nabla f(M_0) = (0\,;0)$, $H(M_0) > 0$ et $f''_{x^2}(M_0) > 0$`, r`$H(M_0) > 0$ et $f''_{x^2}(M_0) > 0$`, r`$\nabla f(M_0) = (0\,;0)$, $f''_{x^2}(M_0) > 0$ et $f''_{y^2}(M_0) > 0$`], bonne: 0,
      pourquoi: [r`Le test ne s'applique qu'en un point critique ; ensuite $H > 0$ dit « extremum » et $f''_{x^2} > 0$ dit « minimum ».`, r`Il manque la première condition : le test ne s'applique qu'en un point <b>critique</b>. Si $\nabla f(M_0) \neq (0\,;0)$ en un point intérieur, il n'y a même pas d'extremum.`, r`Deux dérivées secondes positives ne suffisent pas : le terme croisé peut l'emporter. Pour $x^2 + 4xy + y^2$, $f''_{x^2} = f''_{y^2} = 2$, mais $H = 4 - 16 < 0$ : point-selle.`] },
    { id: 'kh2', notion: 'hessien', enonce: r`En un point critique $M_0$, on trouve $H(M_0) = 8 > 0$ et $f''_{y^2}(M_0) = -3$. On ne connaît pas $f''_{x^2}(M_0)$. Que conclure ?`, choix: [r`Un maximum local : $H > 0$ impose à $f''_{x^2}$ le signe de $f''_{y^2}$`, r`Rien : il faut connaître $f''_{x^2}(M_0)$`, r`Un minimum local, car $H > 0$`], bonne: 0,
      pourquoi: [r`$H = f''_{x^2}\,f''_{y^2} - \big(f''_{xy}\big)^2 > 0$ impose $f''_{x^2}\,f''_{y^2} > 0$ : $f''_{x^2}$ est donc négative, comme $f''_{y^2}$. Maximum local.`, r`On peut s'en passer : si $H > 0$, le produit $f''_{x^2}\,f''_{y^2}$ est strictement positif, donc les deux ont le même signe. Ici $f''_{x^2} < 0$.`, r`$H > 0$ dit seulement « extremum ». C'est le signe des dérivées secondes pures (ici négatives) qui décide : maximum.`] },
    { id: 'kh3', notion: 'hessien', enonce: r`Dans $H = f''_{x^2}\,f''_{y^2} - \big(f''_{xy}\big)^2$, pourquoi n'a-t-on pas besoin de distinguer $f''_{xy}$ et $f''_{yx}$ ?`, choix: [r`Parce que $f$ est de classe $C^2$ : les deux dérivées croisées sont égales (théorème de Schwarz).`, r`Parce que les dérivées croisées sont toujours nulles en un point critique.`, r`Parce que $f''_{yx}$ n'existe pas pour une fonction de deux variables.`], bonne: 0,
      pourquoi: [r`La Définition 7.3 suppose $f$ de classe $C^2$, donc $f''_{xy} = f''_{yx}$.`, r`Ce sont les dérivées d'ordre 1 qui s'annulent en un point critique. Les dérivées croisées peuvent être non nulles : $\pi''_{xy} = 1$ dans l'application du cours.`, r`Elle existe : il y a quatre dérivées partielles d'ordre 2, dont deux croisées, égales entre elles.`] },

    // H = 0, local ou global
    { id: 'kg1', notion: 'global', enonce: r`Lorsque $H(M_0) = 0$ en un point critique, pour connaître la nature de $M_0$ il faut :`, choix: [r`étudier la fonction directement, par exemple le signe de $f(M) - f(M_0)$ près de $M_0$`, r`regarder le signe de $f''_{x^2}(M_0)$, qui tranche entre maximum et minimum`, r`conclure qu'il n'y a pas d'extremum, comme lorsque $H < 0$`], bonne: 0,
      pourquoi: [r`Exemples du cours : $x^4 + y^4 \ge 0$ donne un minimum en $(0\,;0)$, alors que $x^3 + y^3$ change de signe et n'a pas d'extremum.`, r`Le signe de $f''_{x^2}$ ne sert que lorsque $H > 0$.`, r`Pas forcément : $x^4 + y^4$ a $H(0\,;0) = 0$ et un minimum global en $(0\,;0)$.`] },
    { id: 'kg2', notion: 'global', enonce: r`Le cas $H(M_0) = 0$ est l'exact analogue, à une variable, du cas :`, choix: [r`$f'(x_0) = 0$ et $f''(x_0) = 0$`, r`$f'(x_0) = 0$ et $f''(x_0) < 0$`, r`$f'(x_0) \neq 0$`], bonne: 0,
      pourquoi: [r`Dans les deux cas le test ne conclut pas : $x^4$ a un minimum en 0, $x^3$ n'en a pas.`, r`Avec $f''(x_0) < 0$, le test conclut : maximum local. L'analogue à deux variables est $H > 0$ et $f''_{x^2} < 0$.`, r`$f'(x_0) \neq 0$ veut dire que $x_0$ n'est pas un point critique. Ici $M_0$ en est un.`] },
    { id: 'kg3', notion: 'global', enonce: r`Le test du second ordre ne donne que des extrema locaux. Pour prouver qu'un extremum est <b>global</b>, le cours propose :`, choix: [r`un argument algébrique (somme de carrés), ou le théorème de Weierstrass sur un domaine fermé borné`, r`de vérifier que $H > 0$ au point critique : le test du second ordre suffit alors à conclure`, r`de vérifier que $f''_{x^2}$ et $f''_{y^2}$ ont le même signe au point critique, ce qui rend l'extremum global`], bonne: 0,
      pourquoi: [r`Exemple : $(x-1)^2 + (y-2)^2 \ge 0$ prouve que 0 est un minimum global.`, r`$H > 0$ ne donne qu'un extremum <b>local</b> : $x^3 - 3x + y^2 - 2y$ a un minimum local en $(1\,;1)$ qui n'est pas global.`, r`Ce sont encore des informations au seul point critique : elles ne disent rien de ce qui se passe loin de lui.`] },
    { id: 'kg4', notion: 'global', enonce: r`Pour trouver les extrema globaux de $f$ continue sur un domaine $D$ fermé et borné, on compare :`, choix: [r`les valeurs de $f$ aux points critiques intérieurs à $D$ et ses valeurs extrêmes sur la frontière de $D$`, r`uniquement les valeurs de $f$ aux points critiques intérieurs à $D$, car un extremum annule le gradient`, r`uniquement les valeurs de $f$ sur la frontière de $D$, là où sont toujours atteints les extrema`], bonne: 0,
      pourquoi: [r`C'est la version à deux variables de la méthode des points candidats : points critiques intérieurs et « bords ».`, r`Un extremum global peut être atteint sur le bord, comme à une extrémité d'intervalle à une variable.`, r`Un extremum global peut aussi être atteint à l'intérieur, en un point critique.`] },

    // Maximiser un profit
    { id: 'kp1', notion: 'profit', enonce: r`$\pi(x,y)$ est un profit en milliers d'euros, où $x$ et $y$ sont des quantités en centaines d'unités. Au plan actuel, $\pi'_x = 6$. Comment l'interpréter ?`, choix: ['100 unités de A en plus (B inchangé) rapportent environ 6 000 € de profit', '1 unité de A en plus (B inchangé) rapporte environ 6 000 € de profit', '100 unités de A en plus (B inchangé) rapportent environ 6 € de profit'], bonne: 0,
      pourquoi: [r`$x$ augmente de 1, soit une centaine d'unités, et $\pi$ d'environ 6, soit 6 milliers d'euros.`, r`Une unité de $x$, c'est une <b>centaine</b> d'unités. Pour une seule pièce de A, le gain est environ cent fois plus petit : 60 €.`, r`$\pi$ est en <b>milliers</b> d'euros : 6 veut dire 6 000 €.`] },
    { id: 'kp2', notion: 'profit', enonce: r`Au point intérieur où le profit $\pi(x,y)$ est maximal, les profits marginaux $\pi'_x$ et $\pi'_y$ sont :`, choix: ['tous les deux nuls', 'tous les deux strictement positifs', 'égaux entre eux, mais pas forcément nuls'], bonne: 0,
      pourquoi: [r`Un maximum intérieur est un point critique : $\pi'_x = 0$ et $\pi'_y = 0$.`, r`Si $\pi'_x > 0$, produire un peu plus du premier produit augmenterait encore le profit : on ne serait pas au maximum.`, r`Être égaux ne suffit pas : s'ils valaient tous les deux 3, on pourrait encore augmenter le profit.`] },
    { id: 'kp3', notion: 'profit', enonce: r`Au point critique d'un profit $\pi$, le test du second ordre donne $H > 0$ et $\pi''_{x^2} < 0$. Peut-on affirmer que c'est le profit maximal <b>global</b> ?`, choix: [r`Pas encore : le test ne donne qu'un maximum local, il faut un argument de plus (par exemple une somme de carrés).`, r`Oui : $H > 0$ avec $\pi''_{x^2} < 0$ garantit toujours un maximum global, valable sur tout le domaine du profit.`, r`Oui : il suffit que le profit soit positif en ce point pour que ce soit le plus grand possible.`], bonne: 0,
      pourquoi: [r`Dans le cours : $\pi(x,y) = 52 - (\ldots)$ avec une quantité toujours positive ou nulle entre parenthèses, donc $\pi \le 52$ partout.`, r`$H > 0$ et $\pi''_{x^2} < 0$ donnent un maximum <b>local</b> seulement.`, r`Le signe du profit au point critique ne dit rien sur les valeurs prises ailleurs.`] },

    // Contrainte et substitution
    { id: 'ks1', notion: 'substitution', enonce: r`Pour optimiser $f(x,y)$ sous la contrainte $x + y = 10$, en quoi consiste la méthode par substitution ?`, choix: [r`Optimiser, sans contrainte, la fonction d'une seule variable $\varphi(x) = f(x\,;10 - x)$`, r`Chercher les points critiques de $f$ seule, puis garder ceux qui vérifient $x + y = 10$`, r`Optimiser $f(x,y) + (x + y - 10)$ sans contrainte, avec les deux variables`], bonne: 0,
      pourquoi: [r`On résout la contrainte, $y = 10 - x$, et on remplace : il ne reste qu'une variable, et on applique le Module 5 à $\varphi$ (Exemple 7.5 : $\varphi(x) = x(10 - x)$).`, r`Les points critiques de $f$ seule ignorent la contrainte : pour $f = xy$, le seul est $(0\,;0)$, qui n'est même pas sur la droite, alors que l'optimum sous la contrainte est $(5\,;5)$.`, r`Ajouter la contrainte à $f$ ne la fait pas respecter. La substitution s'en sert pour éliminer une variable ; c'est Lagrange qui ajoute un terme $\lambda g$, avec une inconnue $\lambda$ en plus.`] },
    { id: 'ks2', notion: 'substitution', enonce: `Quel avantage de la méthode de Lagrange la substitution n'offre-t-elle pas ?`, choix: [r`Un multiplicateur $\lambda$, dont $-\lambda$ donne la valeur marginale de la contrainte`, `La garantie que le point trouvé est un maximum`, `Des calculs avec une seule variable`], bonne: 0,
      pourquoi: [r`C'est le défaut cité par le cours : la substitution « masque le sens économique de la contrainte », que $-\lambda$ fait apparaître (utilité marginale du revenu, coût marginal…).`, r`Aucune des deux méthodes ne le garantit : avec Lagrange, il faut encore le hessien bordé ou une comparaison des valeurs.`, r`C'est l'inverse : se ramener à une seule variable est le principe de la substitution. Lagrange, lui, ajoute une inconnue $\lambda$.`] },
    { id: 'ks3', notion: 'substitution', enonce: r`On veut minimiser $C = 3K + 12L$ en produisant exactement $KL = 36$. Pourquoi ne peut-on pas simplement chercher le point critique de $C$ ?`, choix: [r`$\nabla C = (3\,;12)$ ne s'annule jamais : sans la contrainte, le moins cher serait de ne rien produire`, r`On le peut : le point critique de $C$ est $(12\,;3)$`, r`Parce que $C$ a un point critique, mais que c'est un point-selle`], bonne: 0,
      pourquoi: [r`$C$ est linéaire : ses dérivées valent 3 et 12, jamais 0. C'est la contrainte de production qui empêche de tout réduire à zéro ; il faut l'intégrer (substitution ou Lagrange).`, r`$C'_K = 3$ et $C'_L = 12$ ne s'annulent nulle part. $(12\,;3)$ est l'optimum <b>sous la contrainte</b> $KL = 36$, obtenu avec $L = \dfrac{36}{K}$.`, r`$C$ n'a aucun point critique : $\nabla C = (3\,;12) \neq (0\,;0)$ partout.`] },
    { id: 'ks4', notion: 'substitution', enonce: r`Pour optimiser $f$ sous la contrainte $x^3 + y^3 + xy = 1$, pourquoi le cours passe-t-il aux multiplicateurs de Lagrange ?`, choix: [r`On ne sait isoler ni $x$ ni $y$ dans la contrainte, et Lagrange n'en a pas besoin`, `La substitution ne marche qu'avec des contraintes linéaires`, `Lagrange donne directement la nature du point (maximum ou minimum)`], bonne: 0,
      pourquoi: [r`C'est la limite de la substitution citée par le cours. Lagrange travaille avec $g$ telle quelle, et traite $x$ et $y$ de façon symétrique.`, r`Faux : $KL = 36$ n'est pas linéaire, et on la résout sans peine ($L = \dfrac{36}{K}$). Ce qui compte, c'est de pouvoir <b>isoler</b> une variable.`, r`$(S)$ ne donne que des candidats : leur nature se décide ensuite (hessien bordé ou comparaison des valeurs).`] },

    // Le lagrangien
    { id: 'kl1', notion: 'lagrangien', enonce: r`Une entreprise minimise son coût $3K + 12L$ en devant produire $KL = 36$. Dans $F = f + \lambda g$ :`, choix: [r`$f = 3K + 12L$ et $g = KL - 36$`, r`$f = KL$ et $g = 3K + 12L - 36$`, r`$f = 3K + 12L$ et $g = KL$`], bonne: 0,
      pourquoi: [r`$f$ est ce qu'on optimise (le coût), et $g = 0$ doit redonner la contrainte $KL = 36$.`, r`Rôles inversés : ici on minimise le <b>coût</b>, et la contrainte porte sur la <b>production</b> $KL$.`, r`Il manque le niveau : $g = 0$ dirait $KL = 0$. Il faut $g = KL - 36$.`] },
    { id: 'kl2', notion: 'lagrangien', enonce: r`Pourquoi le système $(S)$ compte-t-il trois équations ?`, choix: [r`Parce que $F$ dépend de trois variables, $x$, $y$ et $\lambda$ : on annule ses trois dérivées partielles`, r`Une pour $f$, une pour $g$, et une pour imposer $\lambda = 0$`, r`Les deux premières viennent de $F$ ; la troisième est la condition $\Delta \neq 0$`], bonne: 0,
      pourquoi: [r`$F(x,y,\lambda)$ a trois variables. $F'_x = 0$ et $F'_y = 0$ donnent $\nabla f = -\lambda\,\nabla g$, et $F'_\lambda = g = 0$ redonne la contrainte.`, r`$\lambda$ n'est pas fixé à 0 : c'est une inconnue qu'on calcule. Les trois équations sont $F'_x = 0$, $F'_y = 0$ et $F'_\lambda = 0$.`, r`$\Delta$ sert après $(S)$, pour classer les points. La troisième équation est $F'_\lambda = 0$, c'est-à-dire la contrainte.`] },
    { id: 'kl3', notion: 'lagrangien', enonce: r`Résoudre le système $(S)$ fournit :`, choix: [r`les points critiques du problème sous contrainte, dont il reste à déterminer la nature`, r`directement le maximum de $f$ sous la contrainte, sans autre vérification à faire`, r`directement le minimum de $f$ sous la contrainte, puisque le gradient du lagrangien s'y annule`], bonne: 0,
      pourquoi: [r`La Proposition 7.4 est une condition <b>nécessaire</b> : il reste à classer chaque point (hessien bordé, ou comparaison des valeurs).`, r`Pas directement : un point critique du lagrangien peut aussi être un minimum, comme $(12\,;3)$ pour le coût $3K + 12L$.`, r`Pas directement : un point critique du lagrangien peut aussi être un maximum, comme $(20\,;10)$ pour l'utilité $xy$.`] },
    { id: 'kl4', notion: 'lagrangien', enonce: r`La condition nécessaire de Lagrange (Proposition 7.4) suppose $f$ et $g$ de classe $C^1$ et, au point $(x_0,y_0)$ :`, choix: [r`$\nabla g(x_0,y_0) \neq (0\,;0)$`, r`$\nabla f(x_0,y_0) = (0\,;0)$`, r`$\lambda_0 > 0$`], bonne: 0,
      pourquoi: [r`Le gradient de la contrainte ne doit pas être nul au point étudié.`, r`$\nabla f = (0\,;0)$ caractérise un point critique <b>sans</b> contrainte. Sous contrainte, on a seulement $\nabla f = -\lambda\,\nabla g$.`, r`Aucune condition de signe sur $\lambda$ : dans les exemples du cours, on trouve $\lambda = -5$ et $\lambda = -1$.`] },

    // Le hessien bordé
    { id: 'kb1', notion: 'borde', enonce: r`Si le hessien bordé vérifie $\Delta(N_0) = 0$ en un point critique du lagrangien, alors :`, choix: ['on ne peut pas conclure', "il n'y a pas d'extremum sous la contrainte", r`$f$ est constante le long de la contrainte`], bonne: 0,
      pourquoi: [r`Proposition 7.5 : $\Delta > 0$ maximum, $\Delta < 0$ minimum, $\Delta = 0$ non concluant.`, r`$\Delta = 0$ ne dit pas « pas d'extremum » : il ne dit rien du tout. Il faut une autre méthode.`, r`Rien ne permet de l'affirmer : $\Delta = 0$ signifie seulement que le test ne tranche pas.`] },
    { id: 'kb2', notion: 'borde', enonce: r`Dans le hessien bordé $\Delta$, la première ligne (comme la première colonne) contient :`, choix: [r`$0$, $g'_x$ et $g'_y$`, r`$0$, $f'_x$ et $f'_y$`, r`$\lambda$, $g'_x$ et $g'_y$`], bonne: 0,
      pourquoi: [r`Le carré des dérivées secondes de $F$ est « bordé » par les dérivées de la contrainte $g$.`, r`Ce sont les dérivées de la <b>contrainte</b> $g$ qui bordent le déterminant, pas celles de $f$.`, r`Le coin en haut à gauche vaut toujours 0, pas $\lambda$.`] },
    { id: 'kb3', notion: 'borde', enonce: r`Dans le hessien bordé $\Delta(N_0)$ de la Proposition 7.5, d'où viennent les coefficients ?`, choix: [r`Bordure : dérivées premières de $g$ ; intérieur : dérivées secondes de $F = f + \lambda g$ ; le tout évalué en $N_0 = (x_0\,;y_0\,;\lambda_0)$`, r`Bordure : dérivées premières de $g$ ; intérieur : dérivées secondes de $f$ seule ; le tout évalué en $(x_0\,;y_0)$`, r`Bordure : dérivées premières de $f$ ; intérieur : dérivées secondes de $F = f + \lambda g$ ; le tout évalué en $N_0$`], bonne: 0,
      pourquoi: [r`C'est la définition : $\Delta = \begin{vmatrix} 0 & g'_x & g'_y \\ g'_x & F''_{x^2} & F''_{xy} \\ g'_y & F''_{xy} & F''_{y^2} \end{vmatrix}$, en $N_0$. Comme $F$ contient $\lambda g$, la valeur $\lambda_0$ intervient : pour $C = 3K + 12L$ sous $KL = 36$, $F''_{KL} = \lambda_0 = -1$.`, r`Ce serait prendre $\lambda = 0$. Or $F''_{xy} = f''_{xy} + \lambda\,g''_{xy}$ : pour $C = 3K + 12L$ sous $KL = 36$, $C''_{KL} = 0$ mais $F''_{KL} = \lambda_0 = -1$, et $\Delta$ passerait de $-72$ (minimum) à $0$ (pas de conclusion).`, r`La bordure décrit la contrainte : ce sont les dérivées de $g$, comme $g'_K = L$ et $g'_L = K$ dans l'Exemple 7.7.`] },
    { id: 'kb4', notion: 'borde', enonce: `Dans la méthode du cours, pour classer un point critique sous contrainte, on utilise le hessien bordé ou bien :`, choix: [r`la comparaison directe des valeurs de $f$ sur une contrainte bornée`, r`le signe du multiplicateur $\lambda$ : positif pour un maximum, négatif pour un minimum`, r`le déterminant hessien $H$ de $f$, comme pour un extremum sans contrainte`], bonne: 0,
      pourquoi: [r`Exemple : sur le segment de budget, $U = xy$ est nulle aux deux extrémités et vaut 200 en $(20\,;10)$, qui est donc le maximum.`, r`Le signe de $\lambda$ ne distingue pas maximum et minimum : $\lambda = -5$ pour le maximum d'utilité, $\lambda = -1$ pour le minimum de coût.`, r`Le test sans contrainte n'est pas valable ici : pour $xy$ sous $x + y = 10$, il suggérerait un point-selle alors que $(5\,;5)$ est un maximum.`] },

    // Interpréter la solution
    { id: 'ki1', notion: 'interpretation', enonce: r`Avec la convention du cours $F = f + \lambda g$, les deux premières équations de $(S)$ expriment qu'à l'optimum :`, choix: [r`$\nabla f = -\lambda\,\nabla g$`, r`$\nabla f = \lambda\,\nabla g$`, r`$\nabla f = (0\,;0)$`], bonne: 0,
      pourquoi: [r`$f'_x + \lambda g'_x = 0$ donne $f'_x = -\lambda g'_x$, et de même en $y$.`, r`Attention au signe : $f'_x + \lambda g'_x = 0$ donne $f'_x = -\lambda g'_x$. C'est pour cela qu'on interprète $-\lambda$, et non $\lambda$.`, r`$\nabla f = (0\,;0)$ est la condition <b>sans</b> contrainte. Sous contrainte, le gradient de $f$ est seulement parallèle à celui de $g$.`] },
    { id: 'ki2', notion: 'interpretation', enonce: r`À l'optimum, $\nabla f$ et $\nabla g$ sont parallèles. On en déduit que la courbe de niveau de $f$ est tangente à la courbe de contrainte, parce que :`, choix: [r`chaque gradient est orthogonal à sa propre courbe de niveau`, r`chaque gradient est tangent à sa propre courbe de niveau`, r`les deux gradients sont nuls à l'optimum`], bonne: 0,
      pourquoi: [r`Proposition 6.4. La contrainte $g = 0$ est une courbe de niveau de $g$ : deux courbes perpendiculaires à la même direction, au même point, ont la même tangente.`, r`Un gradient est <b>orthogonal</b> à sa courbe de niveau, pas tangent.`, r`Ils ne sont pas nuls : on a $\nabla f = -\lambda\,\nabla g$ avec $\nabla g \neq (0\,;0)$.`] },
    { id: 'ki3', notion: 'interpretation', enonce: r`Exemple 7.7 : pour produire $KL = 36$, le coût minimal est de 72 €, avec $\lambda = -1$ et $g = KL - 36$. D'après le cours, $-\lambda = 1$ signifie que :`, choix: ['produire 37 unités au lieu de 36 coûte, au mieux, environ 73 €', "produire 37 unités au lieu de 36 fait baisser le coût minimal d'environ 1 €", 'chaque unité produite coûte en moyenne 1 €'], bonne: 0,
      pourquoi: [r`$-\lambda$ est la valeur marginale de la contrainte : quand le niveau exigé passe de 36 à 37, le coût minimal augmente d'environ $-\lambda = 1$ €.`, r`C'est $\lambda = -1$ lu sans le signe moins. Avec la convention du cours, c'est $-\lambda = +1$ qui s'interprète : produire plus coûte plus.`, r`Le coût moyen est $\dfrac{72}{36} = 2$ € par unité. $-\lambda$ est un coût <b>marginal</b> : celui de l'unité en plus.`] },
    { id: 'ki4', notion: 'interpretation', enonce: r`Sur un graphique, une courbe de niveau $f(x,y) = k$ <b>traverse</b> la courbe de contrainte (elle la coupe en deux points). Pour un problème de maximisation, cette valeur $k$ est :`, choix: [r`réalisable, mais pas la plus grande : on peut encore faire mieux en restant sur la contrainte`, r`la valeur maximale de $f$ sous la contrainte, puisque la courbe de niveau touche la contrainte`, r`impossible à atteindre sous la contrainte, puisque la courbe de niveau ne fait que la traverser`], bonne: 0,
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
      choix: [r`un point-selle : $f$ monte dans certaines directions et descend dans d'autres`, r`un minimum local : $f(O) = 0$ et le produit $xy$ ne peut pas descendre plus bas`, r`un maximum local, puisque les deux zones claires se rejoignent en $O$`], bonne: 0,
      pourquoi: [r`Depuis $O$, $f$ augmente vers deux coins et diminue vers les deux autres : ni sommet ni cuvette, c'est un col. Le test le confirme : $H = 0 \times 0 - 1^2 = -1 < 0$.`,
        r`Un minimum demanderait des valeurs plus grandes tout autour de $O$. Or $f(1\,;-1) = -1 < f(O) = 0$.`,
        r`Un maximum demanderait des valeurs plus petites tout autour de $O$. Or $f(1\,;1) = 1 > f(O) = 0$.`] },
    { id: 'inl3', notion: 'critique', enonce: r`Une entreprise trouve un point critique de son profit $\pi(x,y)$. Peut-elle conclure qu'elle a trouvé la production qui maximise son profit ?`,
      choix: [r`Non : le point peut aussi être un minimum ou un point-selle, et même un maximum peut n'être que local`, r`Oui, si en plus $\pi''_{x^2} < 0$ en ce point : le profit est alors tourné vers le bas, donc maximal`, r`Oui, si c'est le seul point critique du profit : il n'y a alors aucun autre candidat`], bonne: 0,
      pourquoi: [r`Un point critique n'est qu'un <b>candidat</b> : il faut le classer ($H$ et $\pi''_{x^2}$), puis montrer que l'extremum est global (somme de carrés, domaine fermé borné…).`,
        r`Le signe de $\pi''_{x^2}$ ne compte que si $H > 0$. Avec $H < 0$, c'est un point-selle même si $\pi''_{x^2} < 0$ (exemple : $-x^2 - y^2 + 3xy$).`,
        r`Être le seul point critique ne dit pas sa nature : $x^2 - y^2$ n'a qu'un point critique, et c'est un point-selle.`] },
    { id: 'inl4', notion: 'critique', enonce: r`Pourquoi exige-t-on que les <b>deux</b> dérivées partielles soient nulles en un extremum intérieur, et pas une seule ?`,
      choix: [r`Parce que si $f'_y(M_0) \neq 0$, bouger seulement $y$ suffirait à augmenter (ou diminuer) $f$`, r`Parce qu'avec une seule dérivée nulle, $M_0$ serait forcément un point-selle`, r`En fait une seule suffit : $f'_x(M_0) = 0$ entraîne $f'_y(M_0) = 0$ (théorème de Schwarz)`], bonne: 0,
      pourquoi: [r`Si $f'_y(M_0) > 0$, augmenter un peu $y$ fait monter $f$ et le diminuer la fait baisser : $M_0$ ne peut être ni un maximum ni un minimum.`,
        r`Un point-selle est un point <b>critique</b> (les deux dérivées nulles). Avec $f'_y(M_0) \neq 0$, $M_0$ n'est même pas critique.`,
        r`Schwarz dit que les dérivées <b>croisées</b> $f''_{xy}$ et $f''_{yx}$ sont égales. Il ne relie pas $f'_x$ et $f'_y$ : pour $f = x^2 + y$, $f'_x(0\,;0) = 0$ mais $f'_y = 1$.`] },
    { id: 'inl5', notion: 'hessien', enonce: r`En un point critique du profit $\pi(x,y)$, on trouve $H = -3$. Qu'est-ce que cela signifie pour l'entreprise ?`,
      choix: [r`C'est le profit maximal, puisque $H < 0$ indique une surface de profit tournée vers le bas`, r`Ce n'est pas un optimum : selon la direction, modifier la production augmente ou diminue le profit`, r`C'est le profit minimal : l'entreprise ne peut que l'améliorer en changeant sa production`], bonne: 1,
      pourquoi: [r`$H < 0$ ne donne jamais un extremum. Un maximum demande $H > 0$ et $\pi''_{x^2} < 0$.`,
        r`$H < 0$ : point-selle. Le profit monte dans certaines directions : l'entreprise peut faire mieux.`,
        r`Un minimum demande $H > 0$ et $\pi''_{x^2} > 0$.`] },
    { id: 'inl6', notion: 'hessien', enonce: r`Pour un coût $C(x,y)$, on trouve un point critique où $H > 0$ et $C''_{x^2} > 0$. Comment l'interpréter ?`,
      choix: [r`Le coût y est localement minimal : s'écarter un peu de ce plan de production coûte plus cher`, r`C'est le plan de production le moins cher de tous, sur tout le domaine`, r`Le coût y est minimal, à condition de vérifier aussi que $C''_{y^2} > 0$`], bonne: 0,
      pourquoi: [r`$H > 0$ et $C''_{x^2} > 0$ : minimum <b>local</b>. Près de ce plan, toute petite modification augmente le coût.`,
        r`Le test du second ordre ne donne qu'un extremum <b>local</b> : il ne dit rien des plans éloignés, qui pourraient coûter moins cher.`,
        r`Inutile : $H > 0$ impose $C''_{x^2}\,C''_{y^2} > 0$, donc $C''_{y^2}$ a forcément le même signe que $C''_{x^2}$.`] },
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
      choix: [r`Ce maximum local est global : loin du point, le profit est très bas, donc son plus haut est atteint, au seul point critique`, r`Rien de plus : le test du second ordre ne donne que du local, quel que soit le comportement loin du point`, r`Le profit n'a pas de maximum global, puisqu'il part vers $-\infty$ : une fonction non bornée n'atteint pas ses bornes`], bonne: 0,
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
      choix: [r`Parce que $U$ s'annule aux deux bouts du segment et que $(20\,;10)$ est le seul point critique`, r`Parce que le hessien bordé est positif, ce qui suffit pour le global`, r`Parce que $\nabla U(20\,;10) = (0\,;0)$ : c'est le sommet de la surface`], bonne: 0,
      pourquoi: [r`Sur un segment fermé et borné, $U$ atteint un maximum. Aux extrémités $U = 0$ : le maximum est donc au seul point critique.`,
        r`Le hessien bordé ne donne qu'un maximum <b>local</b> sous la contrainte.`,
        r`Faux : $\nabla U(20\,;10) = (10\,;20) \neq (0\,;0)$. Sans contrainte, $U = xy$ n'a pas de maximum ; $(20\,;10)$ n'est le meilleur que <b>sur la droite de budget</b>.`] },
    { id: 'inl12', notion: 'global', enonce: r`${LEGENDE} Voici la carte d'une fonction $f$ : on voit deux zones claires, autour de $A$ et de $B$. Que peut-on dire ?`,
      visuel: carte(deuxBosses, [-3.5, 3], [-2, 2.77], { x: -3.5, y: -2 }, { z: [0, 1.05], bandes: 14, reperes: [{ x: 1, y: 0, nom: 'A' }, { x: -1.5, y: 1, nom: 'B' }] }),
      choix: [r`$f$ a deux maxima globaux, en $A$ et en $B$, un pour chaque zone claire`, r`$f$ a deux maxima locaux ; le plus clair des deux sommets est le maximum global`, r`$f$ n'a qu'un maximum, au milieu de $A$ et $B$, entre les deux zones claires`], bonne: 1,
      pourquoi: [r`Les deux sommets n'ont pas la même hauteur : $A$ est sur une bande plus claire que $B$. Seul le plus haut est global.`,
        r`Chaque zone claire est un sommet local. Le maximum global est le plus haut des deux, ici $A$. Entre eux se trouve un col (point-selle).`,
        r`Entre $A$ et $B$, les bandes sont plus sombres : c'est un col, pas un sommet.`] },
    { id: 'inl13', notion: 'profit', enonce: r`${LEGENDE} Voici la carte du profit $\pi(x,y)$, en milliers d'euros, où $x$ et $y$ sont en centaines d'unités des produits A et B. Quel plan de production conseiller ?`,
      visuel: carte(profitCours, [0, 16], [0, 12], { x: 0, y: 0 }, { z: [-10, 52], bandes: 16 }),
      choix: [r`Le plus possible des deux produits : le coin $(16\,;12)$, où les quantités vendues sont maximales`, r`6 centaines d'unités de A et 8 de B, au centre des bandes les plus claires`, r`8 centaines d'unités de A et 6 de B, au centre des bandes les plus claires`], bonne: 2,
      pourquoi: [r`Produire plus n'est pas toujours mieux : vers ce coin, les bandes s'assombrissent, le profit baisse.`,
        r`Coordonnées inversées : l'abscisse $x$ (produit A) vaut 8, l'ordonnée $y$ (produit B) vaut 6.`,
        r`Le sommet de la colline est en $(8\,;6)$, où $\pi = 52$ milliers d'euros.`] },
    { id: 'inl14', notion: 'profit', enonce: r`Lab 7 : le profit maximal vaut 58 milliers d'euros en fabriquant les deux produits, et seulement 9 milliers d'euros si l'entreprise ne fabrique que A ($y = 0$). Comment interpréter l'écart ?`,
      choix: [r`B rapporte 49 000 € de chiffre d'affaires, soit l'écart entre les deux situations`, r`Fabriquer aussi B rapporte 49 000 € de profit en plus : abandonner B coûterait cher`, r`Le profit de B seul vaut 58 000 € : c'est ce que rapporterait l'arrêt de A`], bonne: 1,
      pourquoi: [r`Ce sont des profits, pas des chiffres d'affaires : l'écart compare deux profits maximaux.`,
        r`$58 - 9 = 49$ milliers d'euros : c'est ce que l'entreprise perdrait en se limitant au produit A.`,
        r`58 est le profit maximal avec <b>les deux</b> produits, pas avec B seul.`] },
    { id: 'inl15', notion: 'profit', enonce: r`Lab 7 : pour le profit $\pi(x,y) = -x^2 - 2y^2 + 2xy + 6x + 8y$, on a $\pi''_{xy} = 2 > 0$. Comment l'interpréter ?`,
      choix: [r`Produire plus de B augmente le profit marginal de A (et inversement) : les deux produits se complètent`, r`Le profit augmente toujours quand on produit plus, puisque la dérivée croisée est positive`, r`Les deux produits se font concurrence : produire plus de B rend chaque centaine de A moins rentable`], bonne: 0,
      pourquoi: [r`$\pi'_x = -2x + 2y + 6$ augmente avec $y$ : chaque centaine de B rend une centaine de A plus rentable.`,
        r`$\pi''_{xy}$ ne donne pas le sens de variation de $\pi$ : le profit finit par baisser si l'on produit trop.`,
        r`Une concurrence entre les produits donnerait une dérivée croisée <b>négative</b>.`] },
    { id: 'inl16', notion: 'profit', enonce: r`Le profit d'une entreprise a pour seul point critique $(-2\,;5)$, un maximum local. Que faire de ce résultat, sachant que $x$ et $y$ sont des quantités produites ?`,
      choix: [r`Produire 2 unités de A et 5 de B, en changeant le signe : seule la quantité compte, pas son signe`, r`Produire $-2$ unités de A et 5 de B : c'est le seul point critique, donc le profit maximal`, r`Il n'a pas de sens économique ($x < 0$) : il faut chercher le meilleur profit sur $x \ge 0$, $y \ge 0$`], bonne: 2,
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
      choix: [r`Maximiser $xy$ sous la contrainte $3x + 5y = 150$`, r`Maximiser $3x + 5y$ sous la contrainte $xy = 150$`, r`Maximiser $xy - 3x - 5y$, sans contrainte`], bonne: 0,
      pourquoi: [r`L'objectif est la satisfaction $U = xy$ ; la dépense $3x + 5y$ est fixée à 150 €.`,
        r`Les rôles sont inversés : la dépense est la contrainte, l'utilité est l'objectif.`,
        r`On ne retire pas la dépense de l'utilité comme on le fait pour un profit (recette $-$ coût) : le budget de 150 € est imposé, c'est une contrainte.`] },
    { id: 'inl19', notion: 'substitution', enonce: r`Une entreprise doit produire exactement 36 unités, ce qui impose $KL = 36$, en payant le capital 3 € et le travail 12 € l'unité. Comment s'écrit son problème ?`,
      choix: [r`Maximiser $KL$ sous la contrainte $3K + 12L = 36$`, r`Minimiser $KL$ sous la contrainte $3K + 12L = 36$`, r`Minimiser $3K + 12L$ sous la contrainte $KL = 36$`], bonne: 2,
      pourquoi: [r`Ce serait le problème d'une entreprise dont le <b>budget</b> est fixé. Ici c'est la production qui est imposée.`,
        r`On ne cherche pas à produire le moins possible : la production est imposée, c'est le coût que l'on réduit.`,
        r`La production exigée est la contrainte ; le coût est ce que l'on minimise (Exemple 7.7).`] },
    { id: 'inl20', notion: 'substitution', enonce: r`${LEGENDE} Voici la carte de $f(x,y) = xy$ et, en blanc, la contrainte $x + y = 10$. En suivant la droite, où $f$ est-elle la plus grande ?`,
      visuel: carte(produit, [0, 10], [0, 10], { x: 1 }, { z: [0, 50], bandes: 12, contrainte: x => 10 - x }),
      choix: [r`En $(5\,;5)$, où la droite frôle la bande la plus claire qu'elle atteint`, r`Aux extrémités $(10\,;0)$ et $(0\,;10)$, où l'une des quantités est la plus grande`, r`Nulle part : la droite est infinie, $f$ n'a pas de plus grande valeur dessus`], bonne: 0,
      pourquoi: [r`La droite touche sans la traverser la courbe $xy = 25$, en $(5\,;5)$ : c'est la plus grande valeur possible sur la contrainte.`,
        r`Aux extrémités, l'une des deux quantités est nulle : $f = 0$, la bande la plus sombre.`,
        r`Sur la droite, $f = x(10 - x)$ : quand $x$ s'éloigne, $f$ devient négative ou nulle. Elle culmine à 25, en $(5\,;5)$.`] },
    { id: 'inl21', notion: 'substitution', enonce: r`Pour maximiser $f(x,y) = xy$ sous $x + y = 10$, on pose $y = 10 - x$ et $\varphi(x) = x(10 - x)$, tracée ci-dessous. Que représente $\varphi(x)$ ?`,
      visuel: courbeSeule([{ f: x => x * (10 - x), nom: 'y = φ(x)', nomEn: .85 }], [0, 10], [0, 30], [], { axes: ['x', 'φ'] }),
      choix: [r`La valeur de $f$ en un point de la contrainte, exprimée avec $x$ seul`, r`La valeur de $f$ en n'importe quel point du plan`, r`La valeur de $y$ sur la contrainte, en fonction de $x$`], bonne: 0,
      pourquoi: [r`En remplaçant $y$ par $10 - x$, on ne regarde que les points de la droite : $\varphi(x) = f(x\,;10 - x)$.`,
        r`$\varphi$ ne dépend que de $x$ : elle ne voit que les points où $y = 10 - x$, pas tout le plan.`,
        r`C'est $10 - x$ qui donne $y$ sur la contrainte. $\varphi(x) = x(10 - x)$ est la valeur de $f = xy$ en ce point.`] },
    { id: 'inl22', notion: 'substitution', enonce: r`La contrainte de budget $2x + 4y = 80$ s'écrit $y = 20 - \dfrac{x}{2}$. Comment interpréter le coefficient $-\dfrac{1}{2}$ ?`,
      choix: [r`Le bien $y$ coûte la moitié du bien $x$`, r`Pour acheter 2 unités de $x$ en plus, il faut renoncer à 1 unité de $y$`, r`Le consommateur dépense la moitié de son budget en $y$`], bonne: 1,
      pourquoi: [r`C'est l'inverse : $y$ coûte 4 €, deux fois plus que $x$ (2 €).`,
        r`2 unités de $x$ coûtent 4 €, le prix d'une unité de $y$ : à budget fixé, on échange 2 unités de $x$ contre 1 de $y$.`,
        r`La pente décrit un échange entre les biens, pas la répartition du budget.`] },
    { id: 'inl23', notion: 'lagrangien', enonce: r`${LEGENDE} Voici la carte de l'utilité $U = xy$ et, en blanc, la droite de budget $2x + 4y = 80$. Le consommateur a choisi le panier $A$, où la droite traverse les liserés. Que conclure ?`,
      visuel: carte(produit, [0, 40], [0, 20], { x: 2 }, { z: [0, 300], bandes: 12, contrainte: x => 20 - x / 2, reperes: [{ x: 30, y: 5, nom: 'A' }] }),
      choix: [r`$A$ n'est pas optimal : en glissant sur la droite vers le point de tangence, il atteint des bandes plus claires`, r`$A$ est optimal : il est sur la droite de budget, donc tout l'argent disponible est dépensé`, r`Il faut sortir de la droite de budget pour faire mieux, vers les bandes claires en haut à droite`], bonne: 0,
      pourquoi: [r`Là où la droite traverse un liseré, on peut encore monter. L'optimum est là où elle touche un liseré sans le traverser, en $(20\,;10)$ : $U = 200$ contre 150 en $A$.`,
        r`Respecter le budget ne suffit pas : d'autres paniers du budget donnent plus d'utilité.`,
        r`Au-dessus de la droite, le panier coûterait plus de 80 € : impossible. On reste sur la droite.`] },
    { id: 'inl24', notion: 'lagrangien', enonce: r`Le budget d'un consommateur est d'au plus 80 €, et son utilité $U = xy$ augmente avec chacun des biens. Pourquoi peut-on écrire la contrainte sous la forme d'une égalité, $2x + 4y = 80$ ?`,
      choix: [r`Parce que la méthode de Lagrange l'impose : elle ne sait traiter que des contraintes d'égalité`, r`Parce qu'il n'a pas le droit d'épargner : le modèle interdit de garder une partie du budget`, r`Parce qu'un consommateur rationnel dépense tout son budget : avec un reste, il achèterait plus et augmenterait $U$`], bonne: 2,
      pourquoi: [r`C'est l'inverse : c'est parce que l'optimum est sur la droite que l'on peut utiliser une contrainte d'égalité.`,
        r`Rien ne l'interdit, mais épargner ne lui rapporte rien dans ce modèle : $U$ ne dépend que de $x$ et $y$.`,
        r`Tant qu'il reste de l'argent, ajouter un peu de $x$ ou de $y$ augmente $U$ : l'optimum est sur la droite de budget.`] },
    { id: 'inl25', notion: 'lagrangien', enonce: r`À l'optimum $(20\,;10)$ du consommateur ($U = xy$ sous $2x + 4y = 80$), on a $\nabla U = (10\,;20) \neq (0\,;0)$. Est-ce une contradiction ?`,
      choix: [r`Oui : en un optimum, le gradient doit être nul, avec ou sans contrainte ; $(20\,;10)$ n'est donc pas l'optimum`, r`Oui : il y a une erreur de calcul, car au point optimal $(20\,;10)$ on devrait trouver $\nabla U = (0\,;0)$ exactement`, r`Non : sous contrainte, $\nabla U$ doit seulement être parallèle à $\nabla g$ ; $U$ monterait encore, mais hors budget`], bonne: 2,
      pourquoi: [r`$\nabla f = (0\,;0)$ est la condition des extrema <b>libres</b>. Sous contrainte, la condition est $\nabla f = -\lambda\,\nabla g$.`,
        r`Le calcul est juste : $U'_x = y = 10$ et $U'_y = x = 20$.`,
        r`$\nabla U = (10\,;20) = 5\,(2\,;4) = 5\,\nabla g$ : les gradients sont parallèles, avec $-\lambda = 5$. La direction où $U$ monte sort de la droite de budget.`] },
    { id: 'inl26', notion: 'lagrangien', enonce: r`${LEGENDE} Voici la carte du coût $C = 3K + 12L$ et, en blanc, la courbe $KL = 36$ (la production exigée). Le coût minimal est atteint là où la courbe touche la bande la plus sombre possible. Où, à peu près ?`,
      visuel: carte((K, L) => 3 * K + 12 * L, [2, 30], [0, 18], { x: 4 }, { axes: ['K', 'L'], contrainte: K => 36 / K, z: [0, 320], bandes: 16 }),
      choix: [r`En $(6\,;6)$, où capital et travail sont égaux : les facteurs s'équilibrent`, r`En $(12\,;3)$ : beaucoup de capital et peu de travail, car le travail est cher`, r`En $(3\,;12)$ : peu de capital et beaucoup de travail, car le capital est cher`], bonne: 1,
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
      choix: [r`Parmi les paniers proches qui coûtent exactement 80 €, $(20\,;10)$ est celui qui donne la plus grande utilité`, r`L'utilité maximale augmente d'environ 16 si le budget augmente d'un euro`, r`$(20\,;10)$ est un maximum de $U$ sur tout le plan, sans contrainte`], bonne: 0,
      pourquoi: [r`$\Delta > 0$ : maximum local <b>sous la contrainte</b>, c'est-à-dire parmi les paniers voisins sur la droite de budget.`,
        r`C'est le rôle de $-\lambda$ (ici 5), pas de $\Delta$. Le hessien bordé ne sert qu'à classer le point ; seul son signe compte.`,
        r`Sans contrainte, $U = xy$ n'a pas de maximum. $\Delta$ ne compare qu'avec les paniers qui respectent le budget.`] },
    { id: 'inl30', notion: 'borde', enonce: r`Une entreprise veut minimiser son coût sous une contrainte de production. Au seul point critique du lagrangien qu'elle a trouvé, le hessien bordé vaut $\Delta > 0$. Qu'en conclure ?`,
      choix: [r`C'est le coût minimal cherché : $\Delta > 0$ joue le même rôle que $H > 0$ pour un minimum`, r`On ne peut rien dire : le signe de $\Delta$ ne sert qu'en maximisation, pas pour un coût à minimiser`, r`Ce point est un maximum local du coût sous la contrainte : ce n'est pas le coût minimal cherché`], bonne: 2,
      pourquoi: [r`Un minimum sous contrainte demande $\Delta < 0$.`,
        r`Le test du hessien bordé classe les points dans les deux cas : $\Delta < 0$ minimum, $\Delta > 0$ maximum.`,
        r`$\Delta > 0$ signale un maximum local sous contrainte : produire ainsi coûterait plus que les plans voisins.`] },
    { id: 'inl31', notion: 'borde', enonce: r`Exemple 7.7 : le hessien bordé montre que $(12\,;3)$ est un minimum <b>local</b> du coût sous $KL = 36$. La courbe donne le coût le long de la contrainte, $C = 3K + \dfrac{432}{K}$. Pourquoi ce minimum est-il global ?`,
      visuel: courbeSeule([{ f: coutKL36, nom: 'coût le long de KL = 36', nomEn: .62 }], [0, 50], [0, 250], [{ x: 12, y: 72, nom: '(K ; L) = (12 ; 3)' }], { axes: ['K', '€'] }),
      choix: [r`Parce que le coût part vers $+\infty$ aux deux bouts ($K \to 0$ et $K \to +\infty$) et que $(12\,;3)$ est le seul point critique`, r`Parce que $\Delta < 0$ au point critique, ce qui suffit toujours à prouver un minimum global`, r`Parce que $C(12\,;3) = 72$ € est moins cher que $C(6\,;6) = 90$ €, un autre point de la contrainte`], bonne: 0,
      pourquoi: [r`Le coût est très grand près des deux bouts de la courbe $KL = 36$ ; il atteint donc un plus bas, au seul point critique.`,
        r`Le hessien bordé ne donne qu'un minimum <b>local</b> sous la contrainte.`,
        r`Comparer avec un seul autre point ne prouve rien : il faut savoir qu'<b>aucun</b> point de la contrainte ne fait mieux.`] },
    { id: 'inl32', notion: 'global', enonce: r`Exemple 7.7 : la courbe donne le coût $C = 3K + \dfrac{432}{K}$ le long de la contrainte $KL = 36$. Ce problème a-t-il un coût <b>maximal</b> ?`,
      visuel: courbeSeule([{ f: coutKL36, nom: 'coût le long de KL = 36', nomEn: .62 }], [0, 50], [0, 250], [], { axes: ['K', '€'] }),
      choix: [r`Oui, en $(12\,;3)$ : c'est le seul point critique trouvé par la méthode de Lagrange`, r`Oui, en $K = 50$, au bord du graphique, là où la courbe est la plus haute`, r`Non : en prenant $K$ très grand, ou très petit, le coût dépasse n'importe quelle valeur`], bonne: 2,
      pourquoi: [r`$(12\,;3)$ est le point le plus <b>bas</b> de la courbe : c'est le coût minimal.`,
        r`Le graphique n'est qu'une fenêtre : au-delà de $K = 50$, le coût continue de monter.`,
        r`La contrainte $KL = 36$ n'est pas bornée : le coût n'a pas de maximum. C'est pourquoi on ne cherche que le minimum.`] },
    { id: 'inl33', notion: 'interpretation', enonce: r`Une entreprise minimise son coût $C$ pour produire 50 unités, avec $F = C + \lambda(KL - 50)$. Elle trouve $\lambda = -2$. Comment l'interpréter ?`,
      choix: [r`Produire une unité de plus coûterait environ 2 € de plus`, r`Produire une unité de plus ferait économiser 2 €`, r`Chaque unité produite coûte en moyenne 2 €`], bonne: 0,
      pourquoi: [r`Avec $g = KL - 50$, $-\lambda = 2$ mesure la variation du coût minimal quand la production exigée augmente d'une unité : c'est le coût marginal.`,
        r`C'est $\lambda$ qu'on a lu, au lieu de $-\lambda$. Produire plus ne peut pas coûter moins au minimum.`,
        r`Le coût moyen serait $\dfrac{C^*}{50}$. $-\lambda$ est un coût <b>marginal</b> : celui de l'unité en plus.`] },
    { id: 'inl34', notion: 'interpretation', enonce: r`Un étudiant maximise $U = xy$ sous un budget, avec $F = U + \lambda(p_x x + p_y y - m)$, et trouve $\lambda = 5 > 0$. Pourquoi ce signe doit-il l'alerter ?`,
      choix: [r`Il n'a pas à l'alerter : le signe de $\lambda$ n'a aucun sens, seule sa valeur absolue compte`, r`$-\lambda = -5$ voudrait dire qu'un euro de budget en plus fait <b>baisser</b> l'utilité maximale, ce qui est absurde`, r`Parce qu'un multiplicateur de Lagrange est toujours négatif, quelle que soit la contrainte`], bonne: 1,
      pourquoi: [r`Avec la convention du cours, $-\lambda$ est l'utilité marginale du revenu : son signe a un sens économique.`,
        r`$-\lambda = \dfrac{dU^*}{dm}$ : plus de budget ne peut pas réduire l'utilité maximale. Il faut $\lambda < 0$ : il y a une erreur de signe.`,
        r`Pas toujours : son signe dépend de la façon d'écrire la contrainte. Mais ici, avec $g = p_x x + p_y y - m$, on doit trouver $\lambda < 0$.`] },
    { id: 'inl35', notion: 'interpretation', enonce: r`Deux consommateurs maximisent leur utilité sous leur budget, avec $F = U + \lambda g$ et $g = $ dépense $-$ budget. Pour Anna, $\lambda = -5$ ; pour Bilal, $\lambda = -2$. À qui un euro de budget en plus profite-t-il le plus, en utilité ?`,
      choix: [r`À Bilal, car son $\lambda$ est plus grand`, r`Aux deux autant, puisque c'est le même euro`, r`À Anna : environ 5 d'utilité en plus, contre 2 pour Bilal`], bonne: 2,
      pourquoi: [r`C'est $-\lambda$ qui mesure le gain : 5 pour Anna, 2 pour Bilal.`,
        r`Le gain en utilité dépend de chacun : c'est exactement ce que mesure $-\lambda$.`,
        r`$-\lambda$ est l'utilité marginale du revenu : 5 pour Anna, 2 pour Bilal.`] },
    { id: 'inl36', notion: 'interpretation', enonce: r`À l'optimum du consommateur, $\dfrac{U'_x}{p_x} = \dfrac{U'_y}{p_y}$ (les deux valent $-\lambda$). Comment l'interpréter ?`,
      choix: [r`Le consommateur achète autant de $x$ que de $y$, puisque les deux rapports sont égaux`, r`Le dernier euro dépensé en $x$ rapporte autant d'utilité que le dernier euro dépensé en $y$`, r`Les deux biens ont le même prix, puisque leurs utilités marginales sont égales`], bonne: 1,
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
      choix: [r`Parce que les courbes plus élevées, comme $xy = 250$, ne touchent pas la droite, et que les plus basses la coupent`, r`Parce que $T$ coûte exactement 80 € : c'est le seul panier qui dépense tout le budget`, r`Parce que $xy = 200$ est la plus haute de toutes les courbes d'indifférence : aucune ne la dépasse`], bonne: 0,
      pourquoi: [r`200 est le plus haut niveau d'utilité qu'on peut atteindre en restant sur la droite de budget.`,
        r`Tous les points de la droite coûtent exactement 80 €. Respecter le budget ne suffit pas à être le meilleur.`,
        r`Il y a des courbes plus hautes ($xy = 250$…) ; elles sont simplement hors de portée avec 80 €.`] },
    { id: 'inl39', notion: 'interpretation', enonce: r`Lab 7 : on maximise $f = xy$ sous $x + 2y = 8$ ; l'optimum vaut 8, avec $\lambda = -2$. Sur le graphique, la contrainte passe à $x + 2y = 9$ (en pointillé) et touche une courbe de niveau plus élevée. Que dit $-\lambda = 2$ ?`,
      visuel: courbeSeule([{ f: x => (x <= 8 ? (8 - x) / 2 : NaN), nom: 'x + 2y = 8', nomEn: .1 }, { f: x => (x <= 9 ? (9 - x) / 2 : NaN), pointille: true, nom: 'x + 2y = 9', nomEn: .6 }, { f: x => (x > 0 ? 8 / x : NaN), nom: 'xy = 8', nomEn: .97 }, { f: x => (x > 0 ? 81 / 8 / x : NaN), nom: 'xy ≈ 10,1', nomEn: .8 }], [0, 10], [0, 5], [{ x: 4, y: 2, nom: '(4 ; 2)' }], { axes: ['x', 'y'] }),
      choix: [r`Le maximum de $xy$ double quand la contrainte passe de 8 à 9 : il est multiplié par 2`, r`Il faut 2 unités de contrainte en plus pour gagner seulement 1 sur le maximum de $xy$`, r`Desserrer la contrainte d'une unité augmente le maximum de $xy$ d'environ 2 : il passe de 8 à environ 10`], bonne: 2,
      pourquoi: [r`Doubler, ce serait passer de 8 à 16. Le gain est d'environ $-\lambda = 2$ par unité de contrainte.`,
        r`C'est l'inverse : une unité de contrainte en plus rapporte environ 2.`,
        r`$-\lambda$ est la variation de la valeur optimale par unité ajoutée au second membre : $8 + 2 = 10$ (valeur exacte $\dfrac{81}{8} \approx 10{,}1$).`] },
    { id: 'inl40', notion: 'interpretation', enonce: r`On optimise $f$ sous une contrainte $g = 0$ et l'on trouve $\lambda = 0$ à la solution. Comment l'interpréter ?`,
      choix: [r`La contrainte ne gêne pas : la desserrer un peu ne changerait presque pas la valeur optimale`, r`Le problème n'a pas de solution : un multiplicateur nul signale que $(S)$ est impossible`, r`La valeur optimale de $f$ vaut 0, puisque $\lambda$ mesure le niveau atteint par $f$`], bonne: 0,
      pourquoi: [r`$-\lambda = 0$ : au premier ordre, la valeur optimale ne varie pas quand on desserre la contrainte. Et $\nabla f = -\lambda\,\nabla g = (0\,;0)$ : l'optimum libre est déjà sur la contrainte.`,
        r`$(S)$ a bien une solution ; c'est seulement le multiplicateur qui est nul.`,
        r`$\lambda$ n'est pas la valeur optimale, c'est sa sensibilité à la contrainte.`] },
    { id: 'inl41', notion: 'interpretation', enonce: r`Lab 7 : pour produire 24 unités au moindre coût, on trouve $C^* = 48$ € et $\lambda = -1$, avec $g = KL - 24$. Quel nom économique donner à $-\lambda = 1$ ?`,
      choix: [r`Le coût moyen d'une unité : le coût total réparti sur les 24 unités produites`, r`Le prix d'une unité de capital, celui que l'entreprise paie à ses fournisseurs`, r`Le coût marginal : produire une unité de plus, au moindre coût, coûte environ 1 € de plus`], bonne: 2,
      pourquoi: [r`Le coût moyen vaut $\dfrac{48}{24} = 2$ € par unité. $-\lambda$ mesure le coût d'une unité <b>de plus</b>.`,
        r`Les prix des facteurs (6 € et 4 €) sont des données ; $-\lambda$ sort de l'optimisation.`,
        r`$-\lambda = \dfrac{dC^*}{dQ}$ : en passant de 24 à 25 unités, le coût minimal passe d'environ 48 € à environ 49 €.`] },
    // Questions d'interprétation, complément (ajout du 4 décembre)
    { id: 'ixg1', notion: 'borde', enonce: r`Pour l'utilité $U = xy$, on a $H = U''_{x^2}\,U''_{y^2} - \big(U''_{xy}\big)^2 = 0 - 1 = -1 < 0$ en tout point : sans contrainte, ce serait le signe d'un point-selle. Pourtant, le cours montre que $(20\,;10)$ est un maximum de $U$ sous la contrainte $2x + 4y = 80$. Est-ce contradictoire ?`,
      choix: [r`Oui : un point-selle ne peut pas être un maximum, donc l'un des deux calculs est forcément faux`, r`Non : sous contrainte, il suffit d'inverser la règle du second ordre, et $H < 0$ signifie alors un maximum`, r`Non : $H$ regarde toutes les directions ; sous contrainte, on ne bouge que le long de la droite de budget, où $U$ monte puis redescend`], bonne: 2,
      pourquoi: [r`Les deux sont justes, ils ne répondent pas à la même question : sans contrainte, $U = xy$ n'a pas d'extremum ; sur la droite de budget, elle a un maximum.`,
        r`Il n'y a pas de règle « $H$ inversé ». Sous contrainte, on utilise le hessien bordé $\Delta$ (Proposition 7.5) : ici $\Delta = 16 > 0$, maximum.`,
        r`C'est le piège signalé par le cours : le test $H$ n'est pas valable sous contrainte. Les directions où $U$ augmenterait sortent de la droite de budget, elles sont interdites. Le hessien bordé tient compte de la contrainte.`] },
    { id: 'ixg2', notion: 'borde', enonce: r`On optimise $f(x,y) = x + y$ sous la contrainte $x^2 + y^2 = 2$ (le cercle). Le lagrangien a deux points critiques : $A = (1\,;1)$, où le hessien bordé vaut $\Delta = 8$, et $B = (-1\,;-1)$, où $\Delta = -8$. Les droites en pointillé sont les courbes de niveau de $f$ qui passent par $A$ et par $B$. Que conclure ?`,
      visuel: courbeSeule([{ f: x => 2 - x, pointille: true, nom: 'x + y = 2', nomEn: .83 },
        { f: x => (x * x <= 2 ? Math.sqrt(2 - x * x) : NaN) }, { f: x => (x * x <= 2 ? -Math.sqrt(2 - x * x) : NaN) },
        { f: x => -2 - x, pointille: true, nom: 'x + y = −2', nomEn: .16, nomDessous: true }], [-2.4, 2.4], [-1.79, 1.79], [{ x: 1, y: 1, nom: 'A', dessus: true }, { x: -1, y: -1, nom: 'B' }], { axes: ['x', 'y'] }),
      choix: [r`$A$ donne le maximum local de $x + y$ sur le cercle, $B$ le minimum local`, r`$A$ donne le minimum local et $B$ le maximum local : comme pour le test $H$, un signe positif va avec un minimum`, r`Ni l'un ni l'autre : $\Delta$ change de signe entre $A$ et $B$, comme autour d'un point-selle`], bonne: 0,
      pourquoi: [r`Proposition 7.5 : $\Delta > 0$, maximum local sous la contrainte ; $\Delta < 0$, minimum local. Cohérent avec le dessin : $f(A) = 2$, $f(B) = -2$, et sur le cercle $x + y$ reste entre ces deux droites tangentes.`,
        r`Sous contrainte, le sens est inversé par rapport à $f''_{x^2}$ : $\Delta > 0$ va avec un <b>maximum</b>. Repère du cours : utilité $xy$ sous un budget, $\Delta = 16 > 0$, maximum.`,
        r`Chaque $\Delta$ se lit en son propre point. Qu'il soit positif en $A$ et négatif en $B$ dit seulement que les deux points sont de natures différentes.`] },
    { id: 'ixg3', notion: 'critique', enonce: r`Une entreprise vend deux produits et son profit est $\pi(x,y) = 3x + 2y - 10$ (en milliers d'euros). Le système $\pi'_x = 0$, $\pi'_y = 0$ n'a aucune solution. Qu'en conclure ?`,
      choix: [r`Le profit est maximal en $(0\,;0)$, puisqu'aucun autre point ne se distingue par une dérivée partielle nulle`, r`Le profit n'a pas d'extremum intérieur : il augmente sans fin, et avec des limites de capacité le meilleur plan est sur le bord`, r`Le profit est constant, puisque ses dérivées partielles ne s'annulent nulle part : il ne varie jamais`], bonne: 1,
      pourquoi: [r`En $(0\,;0)$, $\pi = -10$ : c'est le plus petit profit possible pour $x, y \ge 0$, puisque $\pi$ croît avec $x$ et avec $y$.`,
        r`Un extremum intérieur exige $\pi'_x = \pi'_y = 0$ (Proposition 7.1). Ici $\pi'_x = 3$ et $\pi'_y = 2$ partout : produire plus rapporte toujours plus. Seule une limite (capacité, demande) arrête la hausse.`,
        r`Constant voudrait dire $\pi'_x = \pi'_y = 0$ partout. Ici elles valent 3 et 2 : le profit varie.`] },
    { id: 'ixg4', notion: 'critique', enonce: r`Une entreprise vend deux produits A et B, avec un profit $\pi(x,y) = R(x,y) - C(x,y)$ (recette moins coût). En un point critique intérieur $(x^*, y^*)$, on a $\pi'_x = 0$. Que signifie cette condition pour le produit A ?`,
      choix: [r`Le produit A ne rapporte aucun profit à l'entreprise`, r`Le niveau $x^*$ est le meilleur pour A, quelle que soit la production de B`, r`À production de B inchangée, la dernière unité de A rapporte autant qu'elle coûte : $R'_x = C'_x$`], bonne: 2,
      pourquoi: [r`C'est la <b>dérivée</b> qui est nulle, pas le profit apporté par A : les unités précédentes de A ont pu rapporter beaucoup.`,
        r`$\pi'_x(x^*, y^*) = 0$ est évaluée pour $y = y^*$. Si la production de B change, le meilleur niveau de A peut changer (dès que $\pi''_{xy} \neq 0$).`,
        r`$\pi'_x = R'_x - C'_x = 0$ : comme pour une seule variable, recette marginale égale coût marginal, ici pour A, à $y$ fixé. La même chose vaut pour B avec $\pi'_y = 0$.`] },
    { id: 'ixg5', notion: 'hessien', enonce: r`Le coût d'une entreprise est $C(x,y) = 2x^2 + y^2 - 4x - 6y + 30$ (en centaines d'euros). Au plan actuel $(2\,;2)$, un stagiaire calcule $C''_{x^2} = 4 > 0$ et $H = 4 \times 2 - 0^2 = 8 > 0$, puis conclut : « notre plan actuel minimise localement le coût ». Qu'en penses-tu ?`,
      choix: [r`Il a raison : $H > 0$ et $C''_{x^2} > 0$ donnent un minimum local, et ces deux conditions sont bien vérifiées en $(2\,;2)$`, r`Il a tort : avec $H > 0$ et $C''_{x^2} > 0$, c'est un maximum local du coût, le pire plan des environs`, r`Il a tort : $(2\,;2)$ n'est pas un point critique ($C'_x = 4 \neq 0$), le test ne s'applique pas : réduire A ferait baisser le coût`], bonne: 2,
      pourquoi: [r`La règle « $H > 0$ et $f''_{x^2} > 0$ : minimum » ne vaut qu'en un <b>point critique</b>. Il faut d'abord vérifier que le gradient est nul.`,
        r`$H > 0$ avec $f''_{x^2} > 0$ va avec un minimum, pas un maximum. Mais le vrai problème est ailleurs : ce n'est pas un point critique.`,
        r`$\nabla C(2\,;2) = (4\,;-2) \neq (0\,;0)$ : réduire $x$ ou augmenter $y$ fait baisser le coût. Le point critique est $(1\,;3)$, où $C = 19$, contre $C(2\,;2) = 22$.`] },
    { id: 'ixg6', notion: 'hessien', enonce: r`${LEGENDE} Voici la carte du profit $\pi(x,y)$ de deux produits autour de son maximum $S$. Les liserés sont des ellipses allongées le long de la diagonale. Que montre cette forme ?`,
      visuel: carte((x, y) => 50 - (x - 5) ** 2 - (y - 5) ** 2 + 1.6 * (x - 5) * (y - 5), [0, 10], [1.27, 8.73], { x: 0, y: 1.27 }, { z: [-20, 50], bandes: 14, reperes: [{ x: 5, y: 5, nom: 'S' }] }),
      choix: [r`Le profit est le même en tout point de la diagonale qui passe par $S$ : les liserés s'étirent justement dans ce sens`, r`Augmenter ou réduire les deux productions ensemble coûte peu de profit ; les déséquilibrer, l'une montant et l'autre baissant, le fait chuter vite`, r`$S$ n'est pas un vrai maximum, puisque le profit ne baisse presque pas le long de la diagonale : c'est un col`], bonne: 1,
      pourquoi: [r`Le long de la diagonale, les bandes s'assombrissent aussi, lentement : le profit baisse. Un profit constant sur toute une droite irait avec $H = 0$.`,
        r`Ici $\pi''_{x^2} = \pi''_{y^2} = -2$ et $\pi''_{xy} = 1{,}6 > 0$ : les deux produits se complètent. Les liserés serrés en travers de la diagonale montrent que déséquilibrer la production coûte cher.`,
        r`Le profit baisse dans <b>toutes</b> les directions autour de $S$, même lentement : $H = 4 - 2{,}56 = 1{,}44 > 0$ et $\pi''_{x^2} < 0$, maximum local strict.`] },
    { id: 'ixg7', notion: 'profit', enonce: r`Lab 7 : le profit $\pi(x,y) = -x^2 - 2y^2 + 2xy + 6x + 8y$ (en milliers d'euros, $x$ et $y$ en centaines d'unités de A et de B) est maximal en $(10\,;7)$. Une panne limite désormais la production de A à 8 centaines. Le directeur propose $(8\,;7)$ : « la contrainte ne porte que sur A, inutile de toucher à B ». Qu'en penses-tu ?`,
      choix: [r`Il a raison : la meilleure production de B reste 7 centaines, quel que soit le niveau de A`, r`Il a tort : comme $\pi''_{xy} = 2 > 0$, produire moins de A réduit le profit marginal de B ; il faut aussi réduire B`, r`Il a tort : il faut augmenter la production de B, pour compenser le profit perdu sur A`], bonne: 1,
      pourquoi: [r`7 centaines de B, c'est le meilleur choix quand $x = 10$. Comme $\pi'_y = -4y + 2x + 8$ dépend de $x$, le meilleur $y$ change avec $x$.`,
        r`À $x = 8$, $\pi'_y = 24 - 4y$, nul pour $y = 6$. En $(8\,;7)$, $\pi'_y = -4 < 0$ : réduire B augmente le profit. Les deux produits se complètent.`,
        r`Compenser par B serait le bon réflexe pour des produits qui se concurrencent ($\pi''_{xy} < 0$). Ici $\pi''_{xy} = 2 > 0$ : B devient moins rentable à la marge quand A baisse.`] },
    { id: 'ixg8', notion: 'substitution', enonce: r`Exemple 7.6 : $U = xy$ sous $2x + 4y = 80$. Avec $y = 20 - \dfrac{x}{2}$, l'utilité le long du budget est $\varphi(x) = 20x - \dfrac{x^2}{2}$, tracée ci-dessous. Le consommateur achète actuellement $x = 10$ (point $A$), où $\varphi'(10) = 10 > 0$. Comment l'interpréter ?`,
      visuel: courbeSeule([{ f: x => (x >= 0 && x <= 40 ? 20 * x - x * x / 2 : NaN), nom: 'y = φ(x)', nomEn: .8 }], [-2, 42], [-20, 230], [{ x: 10, y: 150, nom: 'A', dessus: true }], { axes: ['x', 'φ'] }),
      choix: [r`Une unité de $x$ de plus, payée en renonçant à une demi-unité de $y$, augmente son utilité : il a intérêt à acheter plus de $x$`, r`Acheter une unité de $x$ de plus, sans rien changer d'autre, augmente son utilité d'environ 10`, r`Son utilité augmente avec $x$ : il a intérêt à consacrer tout son budget au bien $x$, soit $x = 40$`], bonne: 0,
      pourquoi: [r`$\varphi$ mesure l'utilité <b>sur la droite de budget</b> : chaque unité de $x$ en plus s'accompagne d'une demi-unité de $y$ en moins. Le bilan, $\varphi'(10) = 10 > 0$, est positif.`,
        r`Sans réduire $y$, il dépasserait son budget. Et à $y$ fixé, une unité de $x$ ajouterait $U'_x = y = 15$, pas 10.`,
        r`$\varphi'(x) = 20 - x$ n'est positive que jusqu'à $x = 20$ ; au-delà, l'utilité baisse. Tout en $x$ ($x = 40$, $y = 0$) donne $U = 0$.`] },
  ],
};
