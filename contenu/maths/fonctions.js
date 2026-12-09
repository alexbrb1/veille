// Chapitre 2 : fonctions à une variable.
// Source : Cours 2_Fonctions_une_variable, Lab 2, Étude de cas module 2 (TrotiGo). Notations du cours conservées.
import { fr, nb, tirer, entier } from '../../outils.js';
const r = String.raw;

// Courbes des questions de lecture graphique (elles s'affichent dans le QCM, sans point à déplacer).
const courbeLueA = { type: 'courbe', x: [-2, 6], y: [-5.2, 3.4], courbes: [{ f: x => -x * x / 2 + 2 * x + 1 }] };
const courbeLueB = { type: 'courbe', x: [-4, 4], y: [-1.6, 3.6], courbes: [{ f: x => (x ** 3 - 12 * x) / 8 + 1 }] };

// Écriture d'un polynôme de degré 2 au plus : poly(1, -3, 2) -> "x^{2} - 3x + 2".
const terme = (k, v, premier) => {
  if (!k) return '';
  const m = Math.abs(k), signe = k < 0 ? (premier ? '-' : ' - ') : (premier ? '' : ' + ');
  return signe + (m === 1 && v ? '' : fr(m, 4)) + v;
};
const poly = (a, b, c) => { let s = terme(a, 'x^{2}', true); s += terme(b, 'x', !s); s += terme(c, '', !s); return s || '0'; };
const signe = n => (n < 0 ? '- ' : '+ ') + fr(Math.abs(n), 4); // "+ 3" ou "- 3"
const par = (n, d = 4) => (n < 0 ? `(${fr(n, d)})` : fr(n, d));     // parenthèses autour d'un négatif
const egal = v => (Math.abs(v * 100 - Math.round(v * 100)) < 1e-7 ? '=' : r`\approx`); // « = » si la valeur affichée (2 décimales) est exacte
const pgcdF = (a, b) => (b ? pgcdF(b, a % b) : Math.abs(a));
const frac = (a, b) => {                                              // fraction simplifiée en LaTeX : frac(-6, 4) -> "-\dfrac{3}{2}"
  const g = pgcdF(a, b) * (b < 0 ? -1 : 1); a /= g; b /= g;
  return b === 1 ? `${a}` : r`${a < 0 ? '-' : ''}\dfrac{${Math.abs(a)}}{${b}}`;
};
const ens = (...v) => [...new Set(v)].sort((x, y) => x - y).map(x => fr(x)).join(r`\,;`);   // {-2 ; 4} : valeurs triées

const fLab = x => (x === 1 ? NaN : (2 * x + 3) / (x - 1));          // Lab 2, exercice 1
const fLecture = x => (x * x * x - 12 * x) / 8 + 1;                  // courbe pour la lecture graphique
const pTroti = x => 14 - .2 * x, cTroti = x => .05 * x * x + 4 * x + 75;
const rTroti = x => x * pTroti(x), bTroti = x => rTroti(x) - cTroti(x);
const mLab = x => (x > 0 ? .5 * x + 20 + 300 / x : NaN);            // Lab 2, exercice 4
const courbeLecture = (plus = {}) => ({
  type: 'courbe', x: [-4, 4], y: [-2, 4],
  courbes: [{ f: fLecture, nom: 'Cf', nomEn: .9, nomDessous: true }],
  point: { x: 0, pas: .5 },
  lecture: ({ x, y }) => r`$f(${fr(x)}) ${egal(y)} ${fr(y, 2)}$<small>l'image de $${fr(x)}$ se lit sur l'axe vertical</small>`,
  ...plus,
});

// Graphiques des questions d'interprétation (ajout du 4 décembre) : sans point à déplacer, la réponse se lit sur la courbe.
const ivCourbe = (x, y, courbes, plus = {}) => ({ type: 'courbe', x, y, courbes, ...plus });
const ivBenef = ivCourbe([0, 40], [-80, 35], [{ f: x => -0.25 * x * x + 10 * x - 75, nom: 'B(x)', nomEn: .85 }], { axes: ['x (centaines)', 'B (centaines d\'€)'] });
const ivMoyen = ivCourbe([0, 60], [0, 120], [{ f: x => (x > 0 ? 0.5 * x + 20 + 300 / x : NaN), nom: 'M(x)', nomEn: .95 }], { axes: ['x (unités)', 'M (€)'] });

export default {
  id: 'fonctions',
  nom: 'Fonctions',
  quoi: "Lire, décrire et manipuler une fonction avant de la dériver.",
  notions: [
    /* ------------------------------------------------------------------ */
    {
      id: 'domaine', nom: 'Image, antécédent, domaine',
      etapes: [
        { titre: 'Une fonction est une machine',
          texte: r`<p class="idee">Tu donnes un nombre $x$ à la machine, elle te rend <b>au plus un</b> nombre, noté $f(x)$.</p>
            <div class="regle">$$f : A \to B, \qquad x \mapsto f(x)$$</div>
            <p>$A$ est l'<b>ensemble de départ</b> (les nombres qu'on présente à la machine), $B$ l'<b>ensemble d'arrivée</b> (là où tombent les résultats).</p>
            <p>Exemple du cours : le bénéfice d'une entreprise selon l'année. $f(2010) = 17\,235$, $f(2011) = 18\,201$, $f(2012) = 16\,475$, $f(2013) = 16\,953$ (en €). Le bénéfice est <b>fonction</b> de l'année.</p>
            <p class="note">Sur le graphique, $f(x) = x^2 - 1$. Fais glisser le point : à chaque $x$ correspond une seule hauteur $f(x)$.</p>`,
          visuel: { type: 'courbe', x: [-3, 3], y: [-2, 8],
            courbes: [{ f: x => x * x - 1, nom: 'y = x² − 1' }],
            point: { x: 2, pas: .25 },
            lecture: ({ x, y }) => r`$f(${fr(x)}) = ${par(x)}^2 - 1 = ${fr(y, 4)}$<small>on entre $${fr(x)}$, il sort $${fr(y, 4)}$</small>` } },
        { titre: 'Image et antécédent',
          texte: r`<p class="idee">Quand $y = f(x)$, on dit que $y$ est <b>l'image</b> de $x$, et que $x$ est <b>un antécédent</b> de $y$.</p>
            <div class="regle">$$x \;\xrightarrow{\;f\;}\; y = f(x)$$ $$\text{antécédent} \longrightarrow \text{image}$$</div>
            <p>L'image est le résultat. L'antécédent est le nombre de départ.</p>
            <p>Exemple du cours : $f(x) = 2x$. Comme $f(8) = 16$, le nombre 16 est l'image de 8, et 8 est un antécédent de 16.</p>
            <p>Un nombre a <b>une seule</b> image. Mais une image peut avoir <b>plusieurs</b> antécédents, ou aucun. Sur le graphique, $f(x) = x^2 - 1$ : le nombre 3 a deux antécédents, $-2$ et $2$.</p>`,
          visuel: { type: 'courbe', x: [-3, 3], y: [-2, 8],
            courbes: [{ f: x => x * x - 1, nom: 'y = x² − 1' }, { f: () => 3, pointille: true, nom: 'y = 3', nomEn: .16 }],
            point: { x: 2, pas: .25 },
            reperes: [{ x: -2, y: 3, nom: 'x = −2' }, { x: 2, y: 3, nom: 'x = 2' }],
            lecture: ({ x, y }) => r`l'image de $${fr(x)}$ est $${fr(y, 4)}$<small>et $${fr(x)}$ est un antécédent de $${fr(y, 4)}$</small>` } },
        { titre: 'Exemple résolu : calculer des images',
          texte: r`<p>Lab 2, exercice 1. On considère $f(x) = \dfrac{2x+3}{x-1}$. Calculer $f(0)$, $f(2)$ et $f(-1)$.</p>
            <p class="note">Méthode : on remplace <b>chaque</b> $x$ par le nombre, entre parenthèses s'il est négatif.</p>`,
          lignes: [
            [r`On remplace $x$ par 0.`, r`f(0) = \dfrac{2 \times 0 + 3}{0 - 1} = \dfrac{3}{-1} = -3`],
            [r`On remplace $x$ par 2.`, r`f(2) = \dfrac{2 \times 2 + 3}{2 - 1} = \dfrac{7}{1} = 7`],
            [r`On remplace $x$ par $-1$, avec des parenthèses.`, r`f(-1) = \dfrac{2 \times (-1) + 3}{(-1) - 1} = \dfrac{1}{-2} = -\dfrac{1}{2}`],
          ],
          visuel: false },
        { titre: 'Exemple résolu : chercher un antécédent',
          texte: r`<p>Même fonction $f(x) = \dfrac{2x+3}{x-1}$. Quels sont les antécédents de 5 ?</p>
            <p class="note">Chercher un antécédent de 5, c'est <b>résoudre l'équation</b> $f(x) = 5$.</p>`,
          lignes: [
            [r`On pose l'équation.`, r`\dfrac{2x+3}{x-1} = 5`],
            [r`On multiplie les deux côtés par $x - 1$ (possible car $x \neq 1$).`, r`2x + 3 = 5(x - 1)`],
            [r`On développe.`, r`2x + 3 = 5x - 5`],
            [r`On regroupe les $x$ d'un côté, les nombres de l'autre.`, r`3 + 5 = 5x - 2x \iff 8 = 3x`],
            [r`On divise par 3. Le nombre 5 a un seul antécédent.`, r`x = \dfrac{8}{3} \approx 2{,}67`],
          ],
          visuel: { type: 'courbe', x: [-4, 6], y: [-6, 12],
            courbes: [{ f: fLab, nom: 'y = f(x)', nomEn: .98 }, { f: () => 5, pointille: true, nom: 'y = 5', nomEn: .16 }],
            point: { x: 2, pas: .5 },
            reperes: [{ x: 8 / 3, y: 5, nom: 'x = 8/3', dessus: true }],
            lecture: ({ x, y }) => (Number.isFinite(y) ? r`$f(${fr(x)}) ${egal(y)} ${fr(y, 2)}$<small>la courbe coupe la droite $y = 5$ en un seul point : $x = \dfrac{8}{3}$</small>` : r`$1$ n'a pas d'image<small>on ne peut pas diviser par $1 - 1 = 0$</small>`) } },
        { titre: 'Le domaine de définition',
          texte: r`<p class="idee">Le domaine de définition $D_f$ est l'ensemble des $x$ qui <b>ont une image</b>. Certains nombres font « planter » la machine.</p>
            <p>Dans ce chapitre, deux opérations sont interdites :</p>
            <ul><li><b>diviser par zéro</b> : le dénominateur doit être différent de 0 ;</li>
            <li><b>prendre la racine carrée d'un nombre négatif</b> : ce qui est sous la racine doit être $\ge 0$.</li></ul>
            <div class="regle">$$f(x) = \dfrac{A(x)}{B(x)} \quad\Longrightarrow\quad D_f = \{x \in \mathbb{R}\;;\; B(x) \neq 0\}$$</div>
            <p>Un quotient de deux polynômes s'appelle une <b>fonction rationnelle</b>. On cherche les valeurs qui annulent le dénominateur, et on les retire.</p>
            <ul><li>$f(x) = \dfrac{1}{x+2}$ : $x + 2 = 0$ pour $x = -2$, donc $D_f = \mathbb{R} \setminus \{-2\}$.</li>
            <li>$f(x) = \dfrac{x^2+x-12}{x^2-3x+2}$ : $x^2 - 3x + 2 = 0$ pour $x = 1$ et $x = 2$, donc $D_f = \mathbb{R} \setminus \{1\,;2\}$.</li></ul>`,
          visuel: { type: 'courbe', x: [-5, 5], y: [-6, 6],
            courbes: [{ f: (x, p) => (x === p.a ? NaN : 1 / (x - p.a)), nom: 'y = f(x)', nomEn: .98 }],
            params: [{ id: 'a', nom: 'valeur interdite', min: -3, max: 3, pas: 1, val: -2 }],
            lecture: ({ p }) => r`$f(x) = \dfrac{1}{${p.a ? 'x ' + signe(-p.a) : 'x'}}$<small>$D_f = \mathbb{R} \setminus \{${fr(p.a)}\}$ : la courbe est coupée en deux en $x = ${fr(p.a)}$</small>` } },
        { titre: "L'image d'une fonction, et un piège",
          texte: r`<p class="idee">L'image de $f$, notée $\text{Im}(f)$ ou $f(A)$, est l'ensemble de <b>tous les résultats possibles</b>.</p>
            <ul><li>$D_f$ se lit sur l'axe <b>horizontal</b> : les $x$ autorisés.</li>
            <li>$\text{Im}(f)$ se lit sur l'axe <b>vertical</b> : les hauteurs atteintes par la courbe.</li></ul>
            <p>Exemple du cours : $f(x) = 2x$ de $\mathbb{N}$ dans $\mathbb{N}$. Tout entier a une image, donc $D_f = \mathbb{N}$. Les résultats sont $0, 2, 4, 6\ldots$ : $\text{Im}(f)$ est l'ensemble des entiers pairs.</p>
            <p>Sur le graphique, $f(x) = x^2$ : la courbe ne descend jamais sous 0, donc $\text{Im}(f) = [0\,;+\infty[$.</p>
            <div class="piege"><b>Piège.</b> Ne confonds pas « l'image <b>de 3</b> » (un nombre : $f(3)$) et « l'image <b>de f</b> » (un ensemble : toutes les valeurs prises).</div>`,
          visuel: { type: 'courbe', x: [-3, 3], y: [-2, 8], aire: true,
            courbes: [{ f: x => x * x, nom: 'y = x²' }],
            point: { x: -2, pas: .25 },
            lecture: ({ x, y }) => r`$f(${fr(x)}) = ${fr(y, 4)}$<small>toujours positif ou nul : $\text{Im}(f) = [0\,;+\infty[$</small>` } },
        { titre: 'À toi',
          question: { enonce: r`Si $f(3) = 7$, alors :`, choix: [r`$3$ est un antécédent de $7$`, r`$7$ est un antécédent de $3$`, r`$f^{-1}(3) = 7$`], bonne: 0,
            pourquoi: [r`$f(3) = 7$ : on part de 3 (l'antécédent) et on arrive à 7 (l'image).`,
              r`Tu as inversé les rôles. Dans $f(3) = 7$, le nombre de départ est 3 : c'est lui l'antécédent. 7 est l'image.`,
              r`$f^{-1}$ fait le chemin inverse : elle part de l'image 7 et revient à 3. Donc ce serait $f^{-1}(7) = 3$, et non $f^{-1}(3) = 7$.`] },
          visuel: false },
      ],
      formules: [
        { tex: r`\begin{array}{l} y = f(x) \;:\; y \text{ est l'image de } x, \\ x \text{ est un antécédent de } y \end{array}`, quand: 'Vocabulaire de base : image = résultat, antécédent = nombre de départ.', mots: 'image antécédent vocabulaire' },
        { tex: r`f(x) = \dfrac{A(x)}{B(x)} \;\Longrightarrow\; D_f = \{x \in \mathbb{R}\;;\; B(x) \neq 0\}`, quand: "Domaine d'une fonction rationnelle : on retire les valeurs qui annulent le dénominateur.", mots: 'domaine définition rationnelle dénominateur quotient' },
        { tex: r`\sqrt{u(x)} \text{ existe} \iff u(x) \ge 0`, quand: "Domaine d'une racine carrée.", mots: 'domaine racine carrée' },
      ],
      cartes: [
        { recto: r`$f(3) = 7$ : qui est l'image, qui est l'antécédent ?`, verso: r`7 est l'image de 3. 3 est un antécédent de 7.` },
        { recto: r`Comment trouver les antécédents de $k$ par $f$ ?`, verso: r`On résout l'équation $f(x) = k$.` },
        { recto: r`Domaine de $f(x) = \dfrac{A(x)}{B(x)}$ ?`, verso: r`Tous les réels sauf ceux qui annulent le dénominateur : $B(x) \neq 0$.` },
        { recto: r`Que désignent $D_f$ et $\text{Im}(f)$ ?`, verso: r`$D_f$ : les $x$ qui ont une image. $\text{Im}(f)$ : l'ensemble des valeurs prises par $f$.` },
        { recto: r`Un nombre peut-il avoir plusieurs images ? Plusieurs antécédents ?`, verso: r`Une seule image au plus. Mais une image peut avoir plusieurs antécédents, ou aucun.` },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'composee', nom: 'Fonction composée',
      etapes: [
        { titre: 'Composer, c\'est enchaîner deux machines',
          texte: r`<p class="idee">On applique d'abord $f$, puis on donne le résultat à $g$. La fonction obtenue se note $g \circ f$ (« g rond f »).</p>
            <div class="regle">$$(g \circ f)(x) = g\big(f(x)\big)$$</div>
            <p>On lit de <b>droite à gauche</b> : dans $g \circ f$, c'est $f$ qui agit en premier, parce que c'est elle qui est collée à $x$.</p>
            <p>Pour le cours : $f$ va de $A$ dans $B$, $g$ va de $B$ dans $C$, et $g \circ f$ va directement de $A$ dans $C$.</p>
            <p class="note">Sur le graphique : $f(x) = x + 1$ et $g(x) = x^2$. Les deux ordres donnent deux courbes différentes.</p>`,
          visuel: { type: 'courbe', x: [-4, 3], y: [0, 12],
            courbes: [{ f: x => (x + 1) ** 2, nom: 'g∘f : (x + 1)²', nomEn: .93 }, { f: x => x * x + 1, nom: 'f∘g : x² + 1', nomEn: .3 }],
            point: { x: 2, pas: .25 },
            lecture: ({ x, y }) => r`$(g \circ f)(${fr(x)}) = (${fr(x)} + 1)^2 = ${fr(y, 4)}$<small>alors que $(f \circ g)(${fr(x)}) = ${par(x)}^2 + 1 = ${fr(x * x + 1, 4)}$</small>` } },
        { titre: r`Exemple résolu : $g \circ f$ et $f \circ g$`,
          texte: r`<p>Exemple du cours : $f(x) = x + 1$ et $g(x) = x^2$.</p>`,
          lignes: [
            [r`Pour $g \circ f$ : on écrit $g(\ldots)$ et on met $f(x)$ à l'intérieur.`, r`(g \circ f)(x) = g\big(f(x)\big) = g(x + 1)`],
            [r`$g$ élève au carré ce qu'on lui donne.`, r`(g \circ f)(x) = (x + 1)^2`],
            [r`Pour $f \circ g$ : cette fois c'est $g(x)$ qui entre dans $f$.`, r`(f \circ g)(x) = f\big(g(x)\big) = f(x^2)`],
            [r`$f$ ajoute 1 à ce qu'on lui donne.`, r`(f \circ g)(x) = x^2 + 1`],
            [r`On teste avec $x = 2$ : les deux résultats sont différents.`, r`(g \circ f)(2) = 3^2 = 9 \qquad (f \circ g)(2) = 4 + 1 = 5`],
            [r`Conclusion du cours : en général, $g \circ f \neq f \circ g$. <b>L'ordre compte.</b>`, ''],
          ],
          visuel: false },
        { titre: 'La méthode : remplacer x par f(x)',
          texte: r`<p class="idee">Pour écrire $g \circ f$, prends la formule de $g$ et remplace <b>chaque</b> $x$ par l'expression de $f(x)$, entre parenthèses.</p>
            <p>Lab 2, exercice 1 : $f(x) = \dfrac{2x+3}{x-1}$ et $g(x) = x^2 + 1$. Déterminer $g \circ f$ et son ensemble de définition.</p>`,
          lignes: [
            [r`On écrit $g$ avec une case vide à la place de $x$.`, r`g(\square) = \square^{\,2} + 1`],
            [r`On met $f(x)$ dans la case.`, r`(g \circ f)(x) = \left(\dfrac{2x+3}{x-1}\right)^{2} + 1`],
            [r`Domaine : il faut que $f(x)$ existe, donc $x \neq 1$. Ensuite $g$ accepte n'importe quel nombre.`, r`D_{g \circ f} = \mathbb{R} \setminus \{1\}`],
          ],
          visuel: false },
        { titre: "Le domaine d'une composée",
          texte: r`<p class="idee">Pour que $g(f(x))$ existe, il faut franchir deux portes l'une après l'autre.</p>
            <div class="regle">$$x \in D_{g \circ f} \iff x \in D_f \;\text{ et }\; f(x) \in D_g$$</div>
            <ol><li>$x$ doit être accepté par $f$.</li><li>Le résultat $f(x)$ doit être accepté par $g$.</li></ol>
            <p>Exemple : $f(x) = x - 3$ et $g(x) = \sqrt{x}$. Alors $(g \circ f)(x) = \sqrt{x - 3}$.</p>
            <p>$f$ accepte tout réel. Mais $g$ exige un nombre positif ou nul : il faut $x - 3 \ge 0$, donc $x \ge 3$. Le domaine est $[3\,;+\infty[$.</p>`,
          visuel: { type: 'courbe', x: [0, 12], y: [0, 4],
            courbes: [{ f: x => (x >= 3 ? Math.sqrt(x - 3) : NaN), nom: 'y = √(x − 3)' }],
            point: { x: 7, min: 3, pas: .5 },
            reperes: [{ x: 3, y: 0, nom: 'départ en x = 3', dessus: true }],
            lecture: ({ x, y }) => r`$\sqrt{${fr(x)} - 3} = \sqrt{${fr(x - 3)}} ${Number.isInteger(y) ? '=' : r`\approx`} ${fr(y, 2)}$<small>rien à gauche de 3 : la racine d'un négatif n'existe pas</small>` } },
        { titre: 'Exemple résolu : le prix net de TrotiGo',
          texte: r`<p>TrotiGo loue des trottinettes. Pour $x$ <b>centaines</b> de locations par semaine, le prix moyen d'une location est $p(x) = 14 - 0{,}2x$ (en €). L'application de réservation prélève 15 % : pour un prix $y$, TrotiGo touche $n(y) = 0{,}85\,y$.</p>
            <p>Exprimer le prix net en fonction de $x$, puis trouver le volume pour lequel il vaut 8,50 €.</p>`,
          lignes: [
            [r`Le prix net s'obtient en appliquant $p$ puis $n$ : c'est $n \circ p$.`, r`(n \circ p)(x) = n\big(p(x)\big) = 0{,}85 \times (14 - 0{,}2x)`],
            [r`On développe : 0,85 multiplie <b>les deux</b> termes.`, r`(n \circ p)(x) = 11{,}9 - 0{,}17x`],
            [r`On pose l'équation demandée.`, r`11{,}9 - 0{,}17x = 8{,}5`],
            [r`On isole $x$.`, r`0{,}17x = 11{,}9 - 8{,}5 = 3{,}4 \iff x = \dfrac{3{,}4}{0{,}17} = 20`],
            [r`Attention à l'unité : $x$ est en centaines. Il faut 2 000 locations par semaine.`, r`p(20) = 10 \text{ €} \quad\text{et}\quad 0{,}85 \times 10 = 8{,}50 \text{ €} \;\checkmark`],
          ],
          visuel: { type: 'courbe', x: [0, 50], y: [0, 16], axes: ['x (centaines)', '€'],
            courbes: [{ f: x => .85 * pTroti(x), nom: 'prix net n∘p', nomEn: .98, nomDessous: true }, { f: pTroti, pointille: true, nom: 'prix p(x)', nomEn: .98 }],
            point: { x: 20, pas: 1 },
            lecture: ({ x, y }) => r`prix net pour ${nb(x * 100)} locations : $${fr(y, 2, true)}$ €<small>prix payé par le client : $p(${fr(x)}) = ${fr(pTroti(x), 2, true)}$ €</small>` } },
        { titre: 'Deux erreurs classiques',
          texte: r`<div class="piege"><b>Piège.</b> $g \circ f$ n'est <b>pas</b> le produit $g(x) \times f(x)$. Le rond $\circ$ veut dire « mettre à l'intérieur », pas « multiplier ».</div>
            <p></p>
            <div class="piege"><b>Piège.</b> $g \circ f$ et $f \circ g$ ne sont pas la même fonction. Dans $g \circ f$, la fonction écrite <b>à droite</b> ($f$) agit en premier.</div>
            <p>Pour ne pas te tromper, écris toujours l'étape intermédiaire : $(g \circ f)(x) = g\big(f(x)\big)$. La fonction la plus proche de $x$ travaille d'abord.</p>`,
          visuel: false },
        { titre: 'À toi',
          question: { enonce: r`La composée $(g \circ f)(x)$ est :`, choix: [r`$g(x) \times f(x)$`, r`$g(f(x))$`, r`$f(g(x))$`], bonne: 1,
            pourquoi: [r`Le rond $\circ$ n'est pas une multiplication. Composer, c'est mettre $f(x)$ à l'intérieur de $g$.`,
              r`On applique $f$ d'abord, puis $g$ au résultat.`,
              r`C'est $(f \circ g)(x)$ : l'ordre est inversé. Dans $g \circ f$, la fonction de droite, $f$, agit en premier.`] },
          visuel: false },
      ],
      formules: [
        { tex: r`(g \circ f)(x) = g\big(f(x)\big)`, quand: 'Définition de la composée : f agit en premier, puis g.', mots: 'composée rond enchaîner' },
        { tex: r`x \in D_{g \circ f} \iff x \in D_f \;\text{ et }\; f(x) \in D_g`, quand: "Domaine d'une composée : deux conditions à vérifier.", mots: 'composée domaine définition' },
        { tex: r`g \circ f \neq f \circ g \quad\text{en général}`, quand: "L'ordre de composition compte.", mots: 'composée ordre' },
      ],
      cartes: [
        { recto: r`$(g \circ f)(x) = \;?$`, verso: r`$g\big(f(x)\big)$ : on applique $f$, puis $g$.` },
        { recto: r`Dans $g \circ f$, quelle fonction agit en premier ?`, verso: r`$f$, celle qui est écrite à droite, au contact de $x$.` },
        { recto: r`A-t-on toujours $g \circ f = f \circ g$ ?`, verso: r`Non. Avec $f(x) = x+1$ et $g(x) = x^2$ : $(x+1)^2 \neq x^2 + 1$.` },
        { recto: r`Quelles conditions pour que $g(f(x))$ existe ?`, verso: r`$x \in D_f$, et $f(x) \in D_g$.` },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'reciproque', nom: 'Bijection et réciproque',
      etapes: [
        { titre: 'Une bijection : un antécédent, et un seul',
          texte: r`<p class="idee">$f$ est une bijection de $A$ dans $B$ si <b>tout</b> élément de $B$ a <b>un et un seul</b> antécédent dans $A$.</p>
            <p>Vocabulaire du cours : si tout élément de $A$ a une image ($D_f = A$), $f$ est une <b>application</b>. Une bijection est une application qui, en plus, n'oublie aucun élément de $B$ et n'en atteint aucun deux fois.</p>
            <p>Test graphique : trace une droite horizontale à n'importe quelle hauteur $k$. Elle doit couper la courbe <b>exactement une fois</b>.</p>
            <p>Exemple du cours : $f(x) = 2x + 1$ est une bijection de $\mathbb{R}$ dans $\mathbb{R}$. Tout $y$ a un unique antécédent, $x = \dfrac{y - 1}{2}$. Déplace la hauteur avec le curseur.</p>`,
          visuel: { type: 'courbe', x: [-4, 4], y: [-6, 8],
            courbes: [{ f: x => 2 * x + 1, nom: 'y = 2x + 1', nomEn: .7 }, { f: (x, p) => p.k, pointille: true, nom: 'y = k', nomEn: .16 }],
            params: [{ id: 'k', nom: 'hauteur $k$', min: -5, max: 7, pas: 1, val: 3 }],
            reperes: p => [{ x: (p.k - 1) / 2, y: p.k }],
            lecture: ({ p }) => r`$${fr(p.k)}$ a un seul antécédent : $x = \dfrac{${fr(p.k)} - 1}{2} = ${fr((p.k - 1) / 2)}$<small>une seule intersection, quelle que soit la hauteur</small>` } },
        { titre: 'Quand ce n\'est pas une bijection',
          texte: r`<p class="idee">Il suffit d'un seul élément de $B$ qui a <b>deux</b> antécédents, ou <b>aucun</b>, pour que ce ne soit pas une bijection.</p>
            <ul><li>$f(x) = x^2$ de $\mathbb{R}$ dans $\mathbb{R}$ : le nombre 4 a deux antécédents ($2$ et $-2$), et $-1$ n'en a aucun.</li>
            <li>Exemple du cours : $f(n) = 2n$ de $\mathbb{N}$ dans $\mathbb{N}$. Les entiers impairs n'ont pas d'antécédent : ce n'est pas une bijection.</li></ul>
            <p>Proposition 2.1 : s'il existe une bijection entre deux ensembles <b>finis</b> $A$ et $B$, ils ont le même nombre d'éléments, $\text{card}(A) = \text{card}(B)$. Chaque élément de $A$ est apparié à un seul élément de $B$.</p>`,
          visuel: { type: 'courbe', x: [-3.5, 3.5], y: [-3, 10],
            courbes: [{ f: x => x * x, nom: 'y = x²' }, { f: (x, p) => p.k, pointille: true, nom: 'y = k', nomEn: .16 }],
            params: [{ id: 'k', nom: 'hauteur $k$', min: -2, max: 9, pas: 1, val: 4 }],
            reperes: p => (p.k > 0 ? [{ x: -Math.sqrt(p.k), y: p.k }, { x: Math.sqrt(p.k), y: p.k }] : p.k === 0 ? [{ x: 0, y: 0 }] : []),
            lecture: ({ p }) => (p.k > 0 ? r`$${fr(p.k)}$ a <b>deux</b> antécédents : $-\sqrt{${fr(p.k)}}$ et $\sqrt{${fr(p.k)}}$<small>deux intersections : pas une bijection de $\mathbb{R}$ dans $\mathbb{R}$</small>`
              : p.k === 0 ? r`$0$ a un seul antécédent : $0$` : r`$${fr(p.k)}$ n'a <b>aucun</b> antécédent<small>un carré n'est jamais négatif</small>`) } },
        { titre: "L'application réciproque défait f",
          texte: r`<p class="idee">Si $f$ est une bijection de $A$ dans $B$, on peut faire le chemin à l'envers : partir de l'image $y$ et retrouver son unique antécédent $x$. Cette fonction « retour » se note $f^{-1}$.</p>
            <div class="regle">$$f^{-1}(y) = x \iff f(x) = y$$</div>
            <p>$f^{-1}$ va de $B$ dans $A$. Appliquer $f$ puis $f^{-1}$ (ou l'inverse) ramène au point de départ :</p>
            <div class="regle">$$(f^{-1} \circ f)(x) = x \qquad (f \circ f^{-1})(y) = y$$</div>
            <div class="piege"><b>Piège.</b> $f^{-1}$ n'est <b>pas</b> $\dfrac{1}{f}$. Le $-1$ n'est pas une puissance ici : il signifie « fonction réciproque ».</div>
            <p class="note">Une fonction qui n'est pas une bijection n'a pas de réciproque : si une image avait deux antécédents, on ne saurait pas lequel choisir au retour.</p>`,
          visuel: false },
        { titre: 'La méthode : résoudre y = f(x)',
          texte: r`<p class="idee">Pour trouver $f^{-1}$, on écrit $y = f(x)$ et on <b>isole $x$</b>.</p>
            <p>Exemple du cours : $f(x) = 2x + 1$.</p>`,
          lignes: [
            [r`On écrit l'égalité de départ.`, r`y = 2x + 1`],
            [r`On retire 1 des deux côtés.`, r`y - 1 = 2x`],
            [r`On divise par 2 : $x$ est isolé.`, r`x = \dfrac{y - 1}{2}`],
            [r`On lit la réciproque.`, r`f^{-1}(y) = \dfrac{y - 1}{2}`],
            [r`Vérification : $f^{-1}$ appliquée à $f(x)$ doit redonner $x$.`, r`f^{-1}\big(f(x)\big) = \dfrac{(2x + 1) - 1}{2} = \dfrac{2x}{2} = x \;\checkmark`],
            [r`Cas général (exercice 1 du cours) : pour $f(x) = ax + b$ avec $a \neq 0$, la même méthode donne`, r`f^{-1}(y) = \dfrac{y - b}{a}`],
          ],
          visuel: false },
        { titre: 'Deux courbes symétriques',
          texte: r`<p class="idee">Les courbes de $f$ et de $f^{-1}$ sont symétriques par rapport à la droite $y = x$.</p>
            <p>Pourquoi ? Si le point $(x\,;y)$ est sur la courbe de $f$, alors $f^{-1}(y) = x$ : le point $(y\,;x)$ est sur la courbe de $f^{-1}$. Échanger les deux coordonnées, c'est faire un miroir par rapport à $y = x$.</p>
            <p>Exemple du cours : $f(x) = 3x$ et $g(x) = \dfrac{1}{3}x$ sont réciproques l'une de l'autre. Multiplier par 3, puis diviser par 3, ramène au départ.</p>
            <p class="note">Change la pente avec le curseur : les deux droites restent en miroir.</p>`,
          visuel: { type: 'courbe', x: [-6, 6], y: [-6, 6],
            courbes: [{ f: (x, p) => p.a * x, nom: 'y = f(x)', nomEn: .62 }, { f: (x, p) => x / p.a, nom: 'y = f⁻¹(x)', nomEn: .98 }, { f: x => x, pointille: true, nom: 'y = x', nomEn: .9, nomDessous: true }],
            params: [{ id: 'a', nom: 'pente $a$', min: 2, max: 5, pas: 1, val: 3 }],
            point: { x: 1, min: -1.2, max: 1.2, pas: .2 },
            lecture: ({ x, y, p }) => r`$f(${fr(x)}) = ${p.a} \times ${par(x)} = ${fr(y)}$<small>et $f^{-1}(${fr(y)}) = \dfrac{${fr(y)}}{${p.a}} = ${fr(x)}$ : on revient au départ</small>` } },
        { titre: 'La racine carrée, réciproque du carré',
          texte: r`<p class="idee">Sur $\mathbb{R}$, $x^2$ n'est pas une bijection. Mais si on ne garde que les nombres positifs, elle le devient : $f(x) = x^2$ est une bijection de $\mathbb{R}_+$ dans $\mathbb{R}_+$.</p>
            <p>Sa réciproque est la <b>racine carrée</b>. Pour $x \ge 0$, $\sqrt{x}$ est l'unique réel <b>positif</b> dont le carré vaut $x$ :</p>
            <div class="regle">$$\big(\sqrt{x}\big)^2 = x \qquad (x \ge 0)$$</div>
            <p>Proposition 2.7 : si $\alpha > 0$, l'équation $x^2 = \alpha$ a <b>deux</b> solutions dans $\mathbb{R}$ :</p>
            <div class="regle">$$x^2 = \alpha \iff x = \sqrt{\alpha} \;\text{ ou }\; x = -\sqrt{\alpha}$$</div>
            <div class="piege"><b>Piège.</b> $\sqrt{9} = 3$ (un seul nombre, positif). Mais l'équation $x^2 = 9$ a deux solutions : $3$ et $-3$.</div>`,
          visuel: { type: 'courbe', x: [0, 5], y: [0, 5],
            courbes: [{ f: x => x * x, nom: 'y = x²', nomEn: .4 }, { f: x => Math.sqrt(x), nom: 'y = √x', nomEn: .98 }, { f: x => x, pointille: true, nom: 'y = x', nomEn: .86, nomDessous: true }],
            point: { x: 2, max: 2.2, pas: .1 },
            lecture: ({ x, y }) => r`$${fr(x)}^2 = ${fr(y)}$ et $\sqrt{${fr(y)}} = ${fr(x)}$<small>les deux courbes sont en miroir par rapport à $y = x$</small>` } },
        { titre: 'À toi',
          question: { enonce: r`Une fonction admet une fonction réciproque si :`, choix: [r`plusieurs valeurs de $x$ ont la même image`, r`chaque image est associée à une unique valeur de $x$`, r`la fonction est constante`], bonne: 1,
            pourquoi: [r`C'est le contraire : si deux valeurs de $x$ donnent la même image, on ne sait plus laquelle choisir pour revenir en arrière.`,
              r`Chaque image a un seul antécédent : on peut faire le chemin retour sans hésiter. C'est une bijection.`,
              r`Une fonction constante envoie tous les $x$ sur la même image : impossible de retrouver le $x$ de départ.`] },
          visuel: false },
      ],
      formules: [
        { tex: r`f^{-1}(y) = x \iff f(x) = y`, quand: "Définition de la réciproque d'une bijection. Pour la trouver : isoler x dans y = f(x).", mots: 'réciproque bijection inverse définition' },
        { tex: r`(f^{-1} \circ f)(x) = x \qquad (f \circ f^{-1})(y) = y`, quand: "f et sa réciproque se défont l'une l'autre.", mots: 'réciproque composée' },
        { tex: r`f(x) = ax + b \;(a \neq 0) \;\Longrightarrow\; f^{-1}(y) = \dfrac{y - b}{a}`, quand: "Réciproque d'une fonction affine.", mots: 'réciproque affine' },
        { tex: r`x^2 = \alpha \iff x = \pm\sqrt{\alpha} \quad (\alpha > 0)`, quand: 'Équation « carré = nombre positif » : deux solutions.', mots: 'racine carrée équation carré' },
      ],
      cartes: [
        { recto: r`Quand dit-on que $f$ est une bijection de $A$ dans $B$ ?`, verso: r`Quand tout élément de $B$ a un et un seul antécédent dans $A$.` },
        { recto: r`Comment trouver $f^{-1}$ ?`, verso: r`On écrit $y = f(x)$ et on isole $x$.` },
        { recto: r`Réciproque de $f(x) = ax + b$ ($a \neq 0$) ?`, verso: r`$f^{-1}(y) = \dfrac{y - b}{a}$` },
        { recto: r`Lien entre les courbes de $f$ et de $f^{-1}$ ?`, verso: r`Elles sont symétriques par rapport à la droite $y = x$.` },
        { recto: r`Solutions de $x^2 = \alpha$ avec $\alpha > 0$ ?`, verso: r`Deux solutions : $\sqrt{\alpha}$ et $-\sqrt{\alpha}$.` },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'variations', nom: 'Variations, parité, valeur absolue',
      etapes: [
        { titre: 'Croissante, décroissante',
          texte: r`<p class="idee">Une fonction est <b>croissante</b> quand elle monte : si $x$ augmente, $f(x)$ augmente aussi. Elle est <b>décroissante</b> quand elle descend.</p>
            <p>Définition du cours, sur un intervalle $I$ :</p>
            <div class="regle">$$\text{croissante : } x_1 < x_2 \Rightarrow f(x_1) \le f(x_2)$$ $$\text{décroissante : } x_1 < x_2 \Rightarrow f(x_1) \ge f(x_2)$$</div>
            <p>On dit « strictement » quand les inégalités sur $f$ sont strictes ($<$ ou $>$). Une fonction <b>monotone</b> sur $I$ est une fonction croissante sur $I$, ou décroissante sur $I$ : elle ne change pas de sens.</p>
            <p>Exemples du cours : $f(x) = 2x + 3$ est strictement croissante sur $\mathbb{R}$, $g(x) = -3x + 5$ strictement décroissante sur $\mathbb{R}$. Mais $h(x) = x^2$ <b>n'est pas monotone</b> sur $\mathbb{R}$ : elle est strictement décroissante sur $\mathbb{R}_-$, puis strictement croissante sur $\mathbb{R}_+$.</p>`,
          visuel: { type: 'courbe', x: [-3, 3], y: [-1, 9],
            courbes: [{ f: x => x * x, nom: 'h(x) = x²' }],
            point: { x: -2, pas: .25, tangente: true },
            lecture: ({ x, y }) => r`$h(${fr(x)}) = ${fr(y, 4)}$<small>${x < 0 ? r`ici la courbe descend : $h$ est décroissante sur $\mathbb{R}_-$` : x > 0 ? r`ici la courbe monte : $h$ est croissante sur $\mathbb{R}_+$` : 'point le plus bas : le sens de variation change'}</small>` } },
        { titre: 'Lire une courbe',
          texte: r`<p class="idee">Les $x$ se lisent sur l'axe horizontal, les images $f(x)$ sur l'axe vertical.</p>
            <p>Sur la courbe ci-contre (du même type que l'exercice 2 du Lab) :</p>
            <ul><li><b>Ensemble de définition :</b> la courbe existe de $x = -4$ à $x = 4$, donc $D_f = [-4\,;4]$.</li>
            <li><b>Image de 2 :</b> on se place en $x = 2$, on rejoint la courbe, on lit la hauteur. $f(2) = -1$.</li>
            <li><b>Antécédents de 3 :</b> on trace l'horizontale $y = 3$. Elle touche la courbe en $x = -2$ et en $x = 4$.</li>
            <li><b>Antécédents de 1 :</b> l'horizontale $y = 1$ (en pointillé) coupe la courbe trois fois : en $x = 0$, et vers $x \approx -3{,}5$ et $x \approx 3{,}5$.</li>
            <li><b>Résoudre $f(x) \ge 1$ :</b> on garde les $x$ pour lesquels la courbe est au-dessus de la droite $y = 1$. Ici, environ $[-3{,}5\,;0] \cup [3{,}5\,;4]$.</li></ul>`,
          visuel: courbeLecture({ courbes: [{ f: fLecture, nom: 'Cf', nomEn: .9, nomDessous: true }, { f: () => 1, pointille: true, nom: 'y = 1', nomEn: .62 }],
            point: { x: 2, pas: .5 }, reperes: [{ x: -2, y: 3, nom: '(−2 ; 3)', dessus: true }, { x: 4, y: 3 }, { x: 0, y: 1 }] }) },
        { titre: 'Tableau de variations, maximum, minimum',
          texte: r`<p class="idee">Le tableau de variations résume la courbe : où elle monte, où elle descend, et les valeurs aux points où elle tourne.</p>
            $$\begin{array}{c|ccccccc} x & -4 & & -2 & & 2 & & 4 \\ \hline & & & 3 & & & & 3 \\ f(x) & & \nearrow & & \searrow & & \nearrow & \\ & -1 & & & & -1 & & \end{array}$$
            <ul><li><b>Maximum :</b> la plus grande valeur de $f(x)$. Ici 3, atteint en $x = -2$ et en $x = 4$.</li>
            <li><b>Minimum :</b> la plus petite valeur. Ici $-1$, atteint en $x = -4$ et en $x = 2$.</li>
            <li><b>Bijective ?</b> Non : 3 a deux antécédents. Une horizontale coupe la courbe plusieurs fois.</li></ul>
            <p>À retenir : une fonction <b>strictement monotone</b> sur un intervalle ne prend jamais deux fois la même valeur. C'est l'argument qui sert à justifier qu'une fonction est bijective.</p>
            <div class="piege"><b>Piège.</b> Le maximum est une valeur de $f(x)$ (axe vertical), pas la valeur de $x$ où il est atteint. Ici le maximum est 3, pas $-2$.</div>`,
          visuel: courbeLecture({ point: { x: -2, pas: .5 }, reperes: [{ x: -4, y: -1, nom: 'min' }, { x: -2, y: 3, nom: 'max', dessus: true }, { x: 2, y: -1, nom: 'min' }, { x: 4, y: 3 }] }) },
        { titre: 'Fonction paire, fonction impaire',
          texte: r`<p class="idee">On compare $f(-x)$ et $f(x)$ : que se passe-t-il quand on change $x$ en son opposé ?</p>
            <div class="regle">$$\text{paire : } f(-x) = f(x) \qquad \text{impaire : } f(-x) = -f(x)$$</div>
            <ul><li><b>Paire :</b> la courbe est symétrique par rapport à l'<b>axe des ordonnées</b> (miroir gauche-droite).</li>
            <li><b>Impaire :</b> la courbe est symétrique par rapport à l'<b>origine</b> (demi-tour autour de $O$).</li></ul>
            <p>Exemples du cours : $x^2$ est paire, car $(-x)^2 = x^2$. $x^3$ est impaire, car $(-x)^3 = -x^3$. Plus généralement, le monôme $x^n$ est pair si $n$ est pair, impair si $n$ est impair.</p>
            <p class="note">Change l'exposant $n$ avec le curseur et observe la symétrie.</p>`,
          visuel: { type: 'courbe', x: [-1.6, 1.6], y: [-3, 3],
            courbes: [{ f: (x, p) => x ** p.n, nom: 'y = xⁿ' }],
            params: [{ id: 'n', nom: 'exposant $n$', min: 1, max: 6, pas: 1, val: 2 }],
            point: { x: 1.2, pas: .1 },
            lecture: ({ x, y, p }) => r`$f(${fr(x)}) ${egal(y)} ${fr(y, 2)}$ et $f(${fr(-x)}) ${egal(y)} ${fr((-x) ** p.n, 2)}$<small>${p.n % 2 ? `$n = ${p.n}$ est impair : les deux images sont opposées, la fonction est impaire` : `$n = ${p.n}$ est pair : les deux images sont égales, la fonction est paire`}</small>` } },
        { titre: 'Exemple résolu : paire, impaire, ou ni l\'un ni l\'autre ?',
          texte: r`<p>Exercice 2 du cours. Méthode : on calcule $f(-x)$, en se rappelant que $(-x)^{\text{pair}} = x^{\text{pair}}$ et $(-x)^{\text{impair}} = -x^{\text{impair}}$.</p>`,
          lignes: [
            [r`$f(x) = 2x^4 - x^2 + 7$ : que des puissances paires (et une constante).`, r`f(-x) = 2(-x)^4 - (-x)^2 + 7 = 2x^4 - x^2 + 7 = f(x)`],
            [r`Donc $f$ est <b>paire</b>.`, ''],
            [r`$g(x) = x^3 - 7x$ : que des puissances impaires.`, r`g(-x) = (-x)^3 - 7(-x) = -x^3 + 7x = -(x^3 - 7x) = -g(x)`],
            [r`Donc $g$ est <b>impaire</b>.`, ''],
            [r`$F(x) = \dfrac{x^3 + 8}{x^2 + 7}$ : on teste avec $x = 1$.`, r`F(1) = \dfrac{9}{8} \qquad F(-1) = \dfrac{-1 + 8}{1 + 7} = \dfrac{7}{8}`],
            [r`$F(-1)$ n'est égal ni à $F(1)$ ni à $-F(1)$ : $F$ n'est <b>ni paire ni impaire</b>. Un seul contre-exemple suffit.`, ''],
          ],
          visuel: false },
        { titre: 'La valeur absolue',
          texte: r`<p class="idee">$|x|$ est la distance entre $x$ et 0. On garde le nombre s'il est positif, on enlève le signe moins s'il est négatif.</p>
            <div class="regle">$$|x| = x \;\text{ si } x \ge 0 \qquad |x| = -x \;\text{ si } x \le 0$$</div>
            <p>Exemples : $|5| = 5$ et $|-3| = -(-3) = 3$. Une valeur absolue n'est jamais négative.</p>
            <p>La fonction valeur absolue est <b>paire</b> ($|-x| = |x|$) : sa courbe en V est symétrique par rapport à l'axe des ordonnées.</p>
            <p>Proposition 2.4, l'<b>inégalité triangulaire</b> : pour tous réels $x$ et $y$,</p>
            <div class="regle">$$|x + y| \le |x| + |y| \qquad |x - y| \le |x| + |y|$$</div>
            <p>Vérification : $|3 + (-5)| = |-2| = 2$, alors que $|3| + |-5| = 8$. On a bien $2 \le 8$.</p>
            <div class="piege"><b>Piège.</b> Dans $|x| = -x$ pour $x \le 0$, le résultat est positif : si $x = -3$, alors $-x = 3$.</div>`,
          visuel: { type: 'courbe', x: [-5, 5], y: [-1, 5],
            courbes: [{ f: x => Math.abs(x), nom: 'y = |x|' }],
            point: { x: -3, pas: .5 },
            lecture: ({ x, y }) => r`$|${fr(x)}| = ${fr(y)}$<small>${x < 0 ? `$x$ est négatif : on prend son opposé` : `$x$ est positif ou nul : on le garde tel quel`}</small>` } },
        { titre: 'À toi',
          question: { enonce: r`D'après la courbe ci-contre, sur $[-4\,;4]$, le maximum de $f$ vaut 3. Il est atteint :`, choix: [r`en $x = -2$ et en $x = 4$`, r`en $x = -2$ seulement`, r`en $x = 3$`], bonne: 0,
            pourquoi: [r`La courbe monte jusqu'à 3 en $x = -2$, redescend, puis remonte jusqu'à 3 au bord droit : $f(4) = 3$ aussi.`,
              r`N'oublie pas le bord de l'intervalle : en $x = 4$, la courbe remonte jusqu'à 3.`,
              r`3 est la valeur du maximum (sur l'axe vertical). On demande les $x$ où il est atteint.`] },
          visuel: courbeLecture({ point: { x: 0, pas: .5 }, reperes: [{ x: -2, y: 3, nom: '(−2 ; 3)', dessus: true }, { x: 2, y: -1, nom: '(2 ; −1)' }] }) },
      ],
      formules: [
        { tex: r`\text{croissante : } x_1 < x_2 \Rightarrow f(x_1) \le f(x_2)`, quand: "Définition d'une fonction croissante (décroissante : inégalité inversée sur f).", mots: 'croissante décroissante monotone variation' },
        { tex: r`\text{paire : } f(-x) = f(x) \qquad \text{impaire : } f(-x) = -f(x)`, quand: "Parité : symétrie par rapport à l'axe des ordonnées (paire) ou à l'origine (impaire).", mots: 'paire impaire parité symétrie' },
        { tex: r`|x| = x \text{ si } x \ge 0 \qquad |x| = -x \text{ si } x \le 0`, quand: 'Définition de la valeur absolue.', mots: 'valeur absolue' },
        { tex: r`|x + y| \le |x| + |y|`, quand: 'Inégalité triangulaire.', mots: 'valeur absolue inégalité triangulaire' },
      ],
      cartes: [
        { recto: r`$f$ est croissante sur $I$ : définition ?`, verso: r`Pour tous $x_1 < x_2$ dans $I$ : $f(x_1) \le f(x_2)$.` },
        { recto: r`$f$ est paire : définition et symétrie ?`, verso: r`$f(-x) = f(x)$. Courbe symétrique par rapport à l'axe des ordonnées.` },
        { recto: r`$f$ est impaire : définition et symétrie ?`, verso: r`$f(-x) = -f(x)$. Courbe symétrique par rapport à l'origine.` },
        { recto: r`Le monôme $x^n$ est-il pair ou impair ?`, verso: r`Pair si $n$ est pair, impair si $n$ est impair.` },
        { recto: r`Inégalité triangulaire ?`, verso: r`$|x + y| \le |x| + |y|$` },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'affine', nom: 'Fonctions linéaires et affines',
      etapes: [
        { titre: 'Une droite, deux nombres',
          texte: r`<p class="idee">Une fonction <b>affine</b> s'écrit $f(x) = ax + b$. Sa courbe est une droite, entièrement décrite par deux nombres.</p>
            <div class="regle">$$f(x) = ax + b$$</div>
            <ul><li>$a$ est la <b>pente</b> (ou coefficient directeur) : quand $x$ augmente de 1, $f(x)$ varie de $a$.</li>
            <li>$b$ est l'<b>ordonnée à l'origine</b> : c'est $f(0)$, la hauteur où la droite coupe l'axe vertical.</li></ul>
            <p>Exemple du cours : $f(x) = \dfrac{1}{2}x + 2$ est affine, de pente $\dfrac{1}{2}$ et d'ordonnée à l'origine 2.</p>
            <p class="note">Bouge les deux curseurs : $a$ fait pivoter la droite, $b$ la fait monter ou descendre.</p>`,
          visuel: { type: 'courbe', x: [-6, 6], y: [-6, 6],
            courbes: [{ f: (x, p) => p.a * x + p.b, nom: 'y = ax + b', nomEn: .5 }],
            params: [{ id: 'a', nom: 'pente $a$', min: -3, max: 3, pas: .5, val: .5 }, { id: 'b', nom: 'ordonnée $b$', min: -4, max: 4, pas: 1, val: 2 }],
            reperes: p => [{ x: 0, y: p.b, nom: 'b' }],
            lecture: ({ p }) => r`$f(x) = ${poly(0, p.a, p.b)}$<small>${p.a > 0 ? `pente positive : la droite monte, $f$ est strictement croissante` : p.a < 0 ? `pente négative : la droite descend, $f$ est strictement décroissante` : `pente nulle : droite horizontale, $f$ est constante`}</small>` } },
        { titre: 'Linéaire ou affine ?',
          texte: r`<p class="idee">Une fonction <b>linéaire</b> est une fonction affine sans le terme $b$ : $f(x) = ax$.</p>
            <ul><li><b>Linéaire</b> : $f(x) = ax$. La droite passe par le point $(0\,;0)$. Exemple du cours : $f(x) = 3x$.</li>
            <li><b>Affine</b> : $f(x) = ax + b$. La droite coupe l'axe vertical en $b$.</li></ul>
            <p>Toute fonction linéaire est affine (c'est le cas $b = 0$). L'inverse est faux : $3x + 2$ est affine mais pas linéaire.</p>
            <p>Linéaire veut dire <b>proportionnel</b> : si on double $x$, on double $f(x)$. Ce n'est plus vrai dès que $b \neq 0$.</p>`,
          visuel: { type: 'courbe', x: [-4, 4], y: [-8, 8],
            courbes: [{ f: (x, p) => p.a * x, nom: 'y = ax', nomEn: .9, nomDessous: true }],
            params: [{ id: 'a', nom: 'constante $a$', min: -3, max: 3, pas: .5, val: 3 }],
            point: { x: 1, pas: .5 },
            reperes: [{ x: 0, y: 0, nom: '(0 ; 0)' }],
            lecture: ({ x, y, p }) => r`$f(${fr(x)}) = ${fr(p.a)} \times ${par(x)} = ${fr(y)}$<small>la droite passe toujours par l'origine</small>` } },
        { titre: 'Sens de variation et racine',
          texte: r`<p class="idee">Le signe de la pente $a$ donne tout de suite le sens de variation.</p>
            <div class="regle">$$\begin{array}{ll} a > 0 & \text{strictement croissante} \\ a < 0 & \text{strictement décroissante} \\ a = 0 & \text{constante} \end{array}$$</div>
            <p>Le nombre $b$ ne joue aucun rôle dans le sens de variation : il déplace la droite sans la faire tourner.</p>
            <p>La <b>racine</b> est le nombre où la fonction s'annule. Pour $a \neq 0$ :</p>
            <div class="regle">$$ax + b = 0 \iff x = -\dfrac{b}{a}$$</div>
            <p>Exemple : $2x + 3 = 0 \iff 2x = -3 \iff x = -\dfrac{3}{2}$.</p>
            <div class="piege"><b>Piège.</b> Pour le sens de variation de $g(x) = -3x + 5$, regarde $a = -3$ (négatif, donc décroissante), pas $b = 5$.</div>`,
          visuel: false },
        { titre: 'Exemple résolu : le prix de vente',
          texte: r`<p>Lab 2, exercice 3. Le prix unitaire d'un produit est $p(x) = 100 - 5x$, pour $x \in [0\,;20]$ milliers d'unités produites.</p>`,
          lignes: [
            [r`Prix pour 8 milliers d'unités : on calcule l'image de 8.`, r`p(8) = 100 - 5 \times 8 = 60 \text{ €}`],
            [r`Production pour un prix de 45 € : on cherche l'antécédent de 45.`, r`100 - 5x = 45 \iff 5x = 55 \iff x = 11`],
            [r`Il faut produire 11 milliers d'unités.`, ''],
            [r`Bijective ? La pente $-5$ est négative : $p$ est strictement décroissante. Elle descend de $p(0) = 100$ à $p(20) = 0$ sans jamais repasser par la même valeur.`, r`p \text{ est une bijection de } [0\,;20] \text{ dans } [0\,;100]`],
            [r`Réciproque : on isole $x$ dans $y = 100 - 5x$.`, r`5x = 100 - y \iff x = \dfrac{100 - y}{5}`],
            [r`On lit la réciproque.`, r`p^{-1}(y) = \dfrac{100 - y}{5} = 20 - 0{,}2\,y`],
            [r`Interprétation : $p$ donne le prix à partir de la quantité. $p^{-1}$ fait l'inverse : elle donne la quantité (en milliers) qui correspond à un prix $y$. Vérification : $p^{-1}(45) = 20 - 9 = 11$.`, ''],
          ],
          visuel: { type: 'courbe', x: [0, 20], y: [0, 110], aire: true, axes: ['x (milliers)', 'prix (€)'],
            courbes: [{ f: x => 100 - 5 * x, nom: 'p(x) = 100 − 5x', nomEn: .98 }],
            point: { x: 8, pas: 1 },
            reperes: [{ x: 11, y: 45, nom: '(11 ; 45)' }],
            lecture: ({ x, y }) => r`$p(${fr(x)}) = 100 - 5 \times ${fr(x)} = ${fr(y)}$ €<small>et dans l'autre sens : $p^{-1}(${fr(y)}) = ${fr(x)}$</small>` } },
        { titre: 'Application : le modèle keynésien simple',
          texte: r`<p class="idee">Dans le modèle keynésien simple, la consommation $C$ est une fonction affine croissante du revenu $Y$.</p>
            <div class="regle">$$C = cY + C_0$$</div>
            <ul><li>La pente $c$ s'appelle la <b>propension marginale à consommer</b> : sur 1 € de revenu en plus, on en consomme $c$.</li>
            <li>$C_0$ est l'ordonnée à l'origine : la consommation quand le revenu est nul.</li></ul>
            <p>On suppose $0 < c < 1$. C'est la loi psychologique fondamentale de Keynes : la consommation augmente <b>moins vite</b> que le revenu.</p>
            <p>Exemple : avec $c = 0{,}8$, si le revenu augmente de 100, la consommation augmente de $0{,}8 \times 100 = 80$.</p>`,
          visuel: { type: 'courbe', x: [0, 100], y: [0, 120], axes: ['revenu Y', 'C'],
            courbes: [{ f: (y, p) => p.c * y + p.C0, nom: 'C = cY + C₀', nomEn: .98 }, { f: y => y, pointille: true, nom: 'C = Y', nomEn: .7, nomDessous: true }],
            params: [{ id: 'c', nom: 'propension $c$', min: .1, max: .95, pas: .05, val: .8 }, { id: 'C0', nom: '$C_0$', min: 0, max: 40, pas: 10, val: 20 }],
            point: { x: 50, pas: 10 },
            lecture: ({ x, y, p }) => r`$C = ${fr(p.c)} \times ${fr(x)} + ${fr(p.C0)} = ${fr(y, 2)}$<small>si le revenu augmente de 10, la consommation augmente de $${fr(p.c * 10, 2)}$ seulement</small>` } },
        { titre: 'Exemple résolu : le tarif de TrotiGo',
          texte: r`<p>TrotiGo loue des trottinettes. On note $x$ le nombre de <b>centaines</b> de locations par semaine, avec $x \in [0\,;50]$. Le prix moyen d'une location est $p(x) = 14 - 0{,}2x$ (en €).</p>`,
          lignes: [
            [r`Que signifie $x = 20$ ? $x$ compte des centaines.`, r`x = 20 \;\Longrightarrow\; 20 \times 100 = 2\,000 \text{ locations par semaine}`],
            [r`Prix moyen correspondant.`, r`p(20) = 14 - 0{,}2 \times 20 = 14 - 4 = 10 \text{ €}`],
            [r`Sens de variation : $p$ est affine de pente $-0{,}2 < 0$.`, r`p \text{ est strictement décroissante sur } [0\,;50]`],
            [r`Interprétation : chaque centaine de locations en plus fait baisser le prix moyen de 0,20 €. C'est bien la politique annoncée : baisser le tarif quand le volume augmente.`, ''],
            [r`Pourquoi s'arrêter à 50 ? Une quantité est positive ($x \ge 0$), et le prix reste positif sur tout l'intervalle.`, r`p(0) = 14 \text{ €} \qquad p(50) = 14 - 10 = 4 \text{ €}`],
          ],
          visuel: { type: 'courbe', x: [0, 50], y: [0, 16], aire: true, axes: ['x (centaines)', 'prix (€)'],
            courbes: [{ f: pTroti, nom: 'p(x) = 14 − 0,2x', nomEn: .98 }],
            point: { x: 20, pas: 1 },
            lecture: ({ x, y }) => r`pour ${nb(x * 100)} locations : $p(${fr(x)}) = ${fr(y, 2, true)}$ €` } },
        { titre: 'À toi',
          question: { enonce: r`La droite d'une fonction affine $f$ coupe l'axe des ordonnées en $4$ et l'axe des abscisses en $2$. Alors :`, choix: [r`$f(x) = -2x + 4$`, r`$f(x) = 2x + 4$`, r`$f(x) = 4x + 2$`], bonne: 0,
            pourquoi: [r`$f(0) = 4$, donc $b = 4$. $f(2) = 0$, donc $2a + 4 = 0$ et $a = -2$ : la droite descend.`,
              r`Avec $2x + 4$, on aurait $f(2) = 8$, pas 0. La droite passe de 4 (en $x = 0$) à 0 (en $x = 2$) : elle descend, la pente est négative.`,
              r`Tu as mis 4 comme pente et 2 comme ordonnée à l'origine. L'ordonnée à l'origine est $f(0) = 4$.`] },
          visuel: false },
      ],
      formules: [
        { tex: r`\begin{array}{l} f(x) = ax + b \\ a : \text{pente} \qquad b = f(0) : \text{ordonnée à l'origine} \end{array}`, quand: 'Fonction affine. Linéaire si b = 0 (droite passant par l\'origine).', mots: 'affine linéaire pente ordonnée droite' },
        { tex: r`\begin{array}{ll} a > 0 & \text{strictement croissante} \\ a < 0 & \text{strictement décroissante} \\ a = 0 & \text{constante} \end{array}`, quand: "Sens de variation d'une fonction affine : seul le signe de a compte.", mots: 'affine variation croissante décroissante' },
        { tex: r`ax + b = 0 \iff x = -\dfrac{b}{a} \quad (a \neq 0)`, quand: "Racine d'une fonction affine (polynôme de degré 1).", mots: 'affine racine équation degré 1' },
        { tex: r`C = cY + C_0 \qquad 0 < c < 1`, quand: 'Modèle keynésien simple : c est la propension marginale à consommer.', mots: 'keynes consommation revenu propension' },
      ],
      cartes: [
        { recto: r`Dans $f(x) = ax + b$, que représentent $a$ et $b$ ?`, verso: r`$a$ : la pente (coefficient directeur). $b$ : l'ordonnée à l'origine, $f(0)$.` },
        { recto: r`Différence entre linéaire et affine ?`, verso: r`Linéaire : $f(x) = ax$, la droite passe par $(0\,;0)$. Affine : $f(x) = ax + b$.` },
        { recto: r`Sens de variation de $f(x) = ax + b$ ?`, verso: r`Strictement croissante si $a > 0$, strictement décroissante si $a < 0$, constante si $a = 0$.` },
        { recto: r`Dans $C = cY + C_0$, comment s'appelle $c$ ?`, verso: r`La propension marginale à consommer, avec $0 < c < 1$.` },
        { recto: r`Racine de $ax + b$ ($a \neq 0$) ?`, verso: r`$x = -\dfrac{b}{a}$` },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'polynomes', nom: 'Polynômes et racines',
      etapes: [
        { titre: 'Monômes et polynômes',
          texte: r`<p class="idee">Un <b>monôme</b> est un nombre multiplié par une puissance entière de $x$. Un <b>polynôme</b> est une somme de monômes.</p>
            <div class="regle">$$\text{monôme : } f(x) = a\,x^{k} \qquad (a \in \mathbb{R},\; k \in \mathbb{N})$$</div>
            <p>Si $a \neq 0$, l'exposant $k$ est le <b>degré</b> du monôme. Exemples du cours : $3x^2$ est de degré 2, une fonction linéaire $cx$ (avec $c \neq 0$) est de degré 1, la constante $5$ est de degré 0.</p>
            <div class="regle">$$\text{polynôme : } f(x) = a_n x^n + a_{n-1} x^{n-1} + \cdots + a_1 x + a_0$$</div>
            <p>Le <b>degré</b> d'un polynôme est le plus grand exposant présent (avec $a_n \neq 0$). $3x^2 + 6x - 4$ est de degré 2, $4x^3 - 4x$ est de degré 3.</p>
            <div class="piege"><b>Piège.</b> Le degré est le plus grand <b>exposant</b>, pas le plus grand coefficient. $4x^3 - 4x$ est de degré 3, pas 4.</div>`,
          visuel: { type: 'courbe', x: [-2, 2], y: [-6, 6],
            courbes: [{ f: (x, p) => p.a * x ** p.k, nom: 'y = a·xᵏ' }],
            params: [{ id: 'a', nom: 'coefficient $a$', min: -2, max: 2, pas: .5, val: 1 }, { id: 'k', nom: 'exposant $k$', min: 0, max: 5, pas: 1, val: 2 }],
            lecture: ({ p }) => (p.a ? r`$f(x) = ${terme(p.a, p.k === 0 ? '' : p.k === 1 ? 'x' : `x^{${p.k}}`, true)}$<small>monôme de degré ${p.k}${p.k === 0 ? ' : une constante' : p.k === 1 ? ' : une fonction linéaire' : ''}</small>` : r`$f(x) = 0$<small>avec $a = 0$, le monôme est nul</small>`) } },
        { titre: 'Additionner et multiplier des polynômes',
          texte: r`<p class="idee">La somme, la différence et le produit de deux polynômes sont encore des polynômes (proposition 2.8). Le quotient, en général, n'en est pas un : c'est une fonction rationnelle.</p>
            <p>Exemple du cours : $f(x) = 2x + 3$ et $g(x) = 3x^2 - 7$. On développe le produit en multipliant <b>chaque terme par chaque terme</b>.</p>`,
          lignes: [
            [r`On distribue $2x$, puis $3$.`, r`(2x + 3)(3x^2 - 7) = 2x \times 3x^2 + 2x \times (-7) + 3 \times 3x^2 + 3 \times (-7)`],
            [r`On calcule chaque produit. Rappel : $x \times x^2 = x^3$.`, r`= 6x^3 - 14x + 9x^2 - 21`],
            [r`On range par exposants décroissants.`, r`(f \times g)(x) = 6x^3 + 9x^2 - 14x - 21`],
            [r`Contrôle rapide : degré 1 fois degré 2 donne degré $1 + 2 = 3$.`, ''],
          ],
          visuel: false },
        { titre: 'Racine et factorisation',
          texte: r`<p class="idee">Une <b>racine</b> d'un polynôme $f$ est un nombre $a$ qui l'annule : $f(a) = 0$. Sur le graphique, c'est un point où la courbe coupe l'axe des abscisses.</p>
            <div class="regle">$$a \text{ racine de } f \iff f(x) = (x - a) \times P(x)$$</div>
            <p>Proposition 2.9 : dès qu'on connaît une racine $a$, on peut <b>factoriser par $(x - a)$</b>, où $P$ est un autre polynôme.</p>
            <p>Exemple du cours : $Q(x) = x^2 - 3x + 2$. On a $Q(1) = 1 - 3 + 2 = 0$ et $Q(2) = 4 - 6 + 2 = 0$. Donc 1 et 2 sont racines, et $Q(x) = (x - 1)(x - 2)$.</p>
            <div class="piege"><b>Piège.</b> La racine $a$ donne le facteur $(x - a)$, avec un signe <b>moins</b>. La racine $-3$ donne le facteur $(x + 3)$.</div>`,
          visuel: { type: 'courbe', x: [-1, 4], y: [-1, 5],
            courbes: [{ f: x => x * x - 3 * x + 2, nom: 'Q(x)', nomEn: .9 }],
            point: { x: 3, pas: .25 },
            reperes: [{ x: 1, y: 0, nom: '1', dessus: true }, { x: 2, y: 0, nom: '2', dessus: true }],
            lecture: ({ x, y }) => r`$Q(${fr(x)}) = (${fr(x)} - 1)(${fr(x)} - 2) = ${fr(y, 4)}$<small>${y === 0 ? `$${fr(x)}$ est une racine : la courbe coupe l'axe` : `pas une racine : $Q(${fr(x)}) \\neq 0$`}</small>` } },
        { titre: 'Le discriminant',
          texte: r`<p class="idee">Pour un polynôme de degré 2, $f(x) = ax^2 + bx + c$ avec $a \neq 0$, un seul nombre dit combien il y a de racines : le discriminant $\Delta$ (« delta »).</p>
            <div class="regle">$$\Delta = b^2 - 4ac$$</div>
            <ul><li>$\Delta > 0$ : <b>deux</b> racines réelles distinctes, $x_1 = \dfrac{-b - \sqrt{\Delta}}{2a}$ et $x_2 = \dfrac{-b + \sqrt{\Delta}}{2a}$.</li>
            <li>$\Delta = 0$ : <b>une</b> unique racine, $x_1 = -\dfrac{b}{2a}$.</li>
            <li>$\Delta < 0$ : <b>aucune</b> racine réelle.</li></ul>
            <p>Pour un polynôme de degré 1, $f(x) = a_1 x + a_0$ avec $a_1 \neq 0$, pas besoin de discriminant : l'unique racine est $x = -\dfrac{a_0}{a_1}$.</p>
            <p class="note">Bouge $a$, $b$, $c$ : la parabole coupe l'axe deux fois, une fois, ou jamais.</p>`,
          visuel: { type: 'courbe', x: [-6, 6], y: [-10, 10],
            courbes: [{ f: (x, p) => p.a * x * x + p.b * x + p.c, nom: 'y = ax² + bx + c', nomEn: .98 }],
            params: [{ id: 'a', nom: '$a$', min: -2, max: 2, pas: .5, val: 1 }, { id: 'b', nom: '$b$', min: -6, max: 6, pas: 1, val: 1 }, { id: 'c', nom: '$c$', min: -6, max: 6, pas: 1, val: -6 }],
            reperes: p => { const D = p.b * p.b - 4 * p.a * p.c; return !p.a || D < 0 ? [] : D === 0 ? [{ x: -p.b / (2 * p.a), y: 0 }] : [{ x: (-p.b - Math.sqrt(D)) / (2 * p.a), y: 0 }, { x: (-p.b + Math.sqrt(D)) / (2 * p.a), y: 0 }]; },
            lecture: ({ p }) => { const D = p.b * p.b - 4 * p.a * p.c, s = Math.sqrt(Math.max(D, 0)), u = (-p.b - s) / (2 * p.a), w = (-p.b + s) / (2 * p.a);
              if (!p.a) return r`$a = 0$ : ce n'est plus un polynôme de degré 2<small>le discriminant ne s'applique pas</small>`;
              return r`$\Delta = ${par(p.b)}^2 - 4 \times ${par(p.a)} \times ${par(p.c)} = ${fr(D)}$<small>${D > 0 ? `$\\Delta > 0$ : deux racines, $${fr(Math.min(u, w), 2)}$ et $${fr(Math.max(u, w), 2)}$${egal(u) === '=' && egal(w) === '=' ? '' : ' (valeurs arrondies)'}` : D === 0 ? `$\\Delta = 0$ : une seule racine, $${fr(-p.b / (2 * p.a), 2)}$` : `$\\Delta < 0$ : aucune racine, la parabole ne touche pas l'axe`}</small>`; } } },
        { titre: 'Exemple résolu : les trois cas',
          texte: r`<p>Exemple 2.16 du cours. À chaque fois : on repère $a$, $b$, $c$, on calcule $\Delta$, on conclut.</p>`,
          lignes: [
            [r`$f(x) = x^2 + x - 6$ : $a = 1$, $b = 1$, $c = -6$.`, r`\Delta = 1^2 - 4 \times 1 \times (-6) = 1 + 24 = 25 > 0`],
            [r`Deux racines, avec $\sqrt{25} = 5$.`, r`x_1 = \dfrac{-1 - 5}{2} = -3 \qquad x_2 = \dfrac{-1 + 5}{2} = 2`],
            [r`$g(x) = -x^2 + x - 6$ : $a = -1$, $b = 1$, $c = -6$.`, r`\Delta = 1^2 - 4 \times (-1) \times (-6) = 1 - 24 = -23 < 0`],
            [r`$\Delta$ est négatif : aucune racine réelle.`, ''],
            [r`$h(x) = 4x^2 + 4x + 1$ : $a = 4$, $b = 4$, $c = 1$.`, r`\Delta = 4^2 - 4 \times 4 \times 1 = 16 - 16 = 0`],
            [r`Une unique racine.`, r`x_1 = -\dfrac{b}{2a} = -\dfrac{4}{8} = -\dfrac{1}{2}`],
          ],
          visuel: false },
        { titre: 'Les erreurs qui coûtent des points',
          texte: r`<div class="piege"><b>Piège 1 : le signe dans $-4ac$.</b> Si $a$ et $c$ sont de signes contraires, $-4ac$ devient <b>positif</b>. Avec $a = 1$ et $c = -6$ : $-4 \times 1 \times (-6) = +24$.</div>
            <p></p>
            <div class="piege"><b>Piège 2 : le $-b$.</b> Si $b = -5$, alors $-b = +5$. Et $b^2 = (-5)^2 = 25$, toujours positif.</div>
            <p></p>
            <div class="piege"><b>Piège 3 : la division.</b> On divise <b>tout</b> le numérateur $-b \pm \sqrt{\Delta}$ par $2a$, et pas seulement la racine. Et c'est bien $2a$, pas 2.</div>
            <p></p>
            <div class="piege"><b>Piège 4 : $\Delta < 0$.</b> Cela veut dire « aucune racine », pas « des racines négatives ».</div>
            <p>Avant de calculer, range le polynôme : $a$ est devant $x^2$, $b$ devant $x$, $c$ est le terme sans $x$. Dans $3 - 2x + x^2$ : $a = 1$, $b = -2$, $c = 3$.</p>`,
          visuel: false },
        { titre: 'À toi',
          question: { enonce: r`Le discriminant de $f(x) = -2x^{2} + 3x + 2$ vaut :`, choix: ['$25$', '$-7$', '$5$'], bonne: 0,
            pourquoi: [r`$\Delta = 3^{2} - 4 \times (-2) \times 2 = 9 + 16 = 25$.`,
              r`Erreur de signe : $a = -2$, donc $-4ac = -4 \times (-2) \times 2 = +16$.`,
              r`5 est $\sqrt{\Delta}$, pas $\Delta$. On s'en sert ensuite dans les formules des racines.`] },
          visuel: false },
      ],
      formules: [
        { tex: r`\Delta = b^2 - 4ac`, quand: 'Discriminant de ax² + bx + c. Son signe donne le nombre de racines.', mots: 'discriminant delta second degré trinôme' },
        { tex: r`\Delta > 0 : \; x_1 = \dfrac{-b - \sqrt{\Delta}}{2a} \qquad x_2 = \dfrac{-b + \sqrt{\Delta}}{2a}`, quand: 'Deux racines réelles distinctes.', mots: 'racines second degré solutions équation' },
        { tex: r`\Delta = 0 : \; x_1 = -\dfrac{b}{2a} \qquad \Delta < 0 : \text{ aucune racine}`, quand: 'Une unique racine, ou aucune.', mots: 'racine double aucune second degré' },
        { tex: r`f(a) = 0 \iff f(x) = (x - a) \times P(x)`, quand: 'Une racine a permet de factoriser par (x − a).', mots: 'racine factoriser polynôme' },
      ],
      cartes: [
        { recto: r`Discriminant de $ax^2 + bx + c$ ?`, verso: r`$\Delta = b^2 - 4ac$` },
        { recto: r`Racines quand $\Delta > 0$ ?`, verso: r`$x_1 = \dfrac{-b - \sqrt{\Delta}}{2a}$ et $x_2 = \dfrac{-b + \sqrt{\Delta}}{2a}$` },
        { recto: r`Que se passe-t-il si $\Delta = 0$ ? si $\Delta < 0$ ?`, verso: r`$\Delta = 0$ : une unique racine $-\dfrac{b}{2a}$. $\Delta < 0$ : aucune racine réelle.` },
        { recto: r`$a$ est racine de $f$ : que peut-on écrire ?`, verso: r`$f(a) = 0$, et $f(x) = (x - a) \times P(x)$.` },
        { recto: r`Qu'est-ce que le degré d'un polynôme ?`, verso: r`Le plus grand exposant de $x$ dont le coefficient n'est pas nul.` },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'signe', nom: 'Signe du second degré',
      etapes: [
        { titre: 'Une parabole, tournée vers le haut ou vers le bas',
          texte: r`<p class="idee">La courbe de $f(x) = ax^2 + bx + c$ est une parabole. Le signe de $a$ décide de son sens.</p>
            <ul><li>$a > 0$ : la parabole est tournée vers le <b>haut</b> (en forme de U).</li>
            <li>$a < 0$ : elle est tournée vers le <b>bas</b> (en forme de cloche).</li></ul>
            <p>Étudier le <b>signe</b> de $f(x)$, c'est dire pour quels $x$ la courbe est au-dessus de l'axe des abscisses ($f(x) > 0$) et pour lesquels elle est en dessous ($f(x) < 0$).</p>
            <p class="note">Ici $f(x) = a(x^2 + x - 6)$, de racines $-3$ et $2$. Change le signe de $a$ avec le curseur, puis promène le point.</p>`,
          visuel: { type: 'courbe', x: [-5, 4], y: [-14, 14],
            courbes: [{ f: (x, p) => p.a * (x * x + x - 6), nom: 'y = f(x)', nomEn: .98 }],
            params: [{ id: 'a', nom: '$a$', min: -2, max: 2, pas: .5, val: 1 }],
            point: { x: 0, pas: .25 },
            reperes: [{ x: -3, y: 0, nom: '−3', dessus: true }, { x: 2, y: 0, nom: '2', dessus: true }],
            lecture: ({ x, y, p }) => (!p.a ? r`$a = 0$ : ce n'est plus un polynôme de degré 2` : r`$f(${fr(x)}) = ${fr(y, 5)}$<small>${y === 0 ? 'une racine : $f(x) = 0$' : (x > -3 && x < 2 ? 'entre les racines' : 'à l\'extérieur des racines') + ` : $f(x)$ est ${y > 0 ? 'positif' : 'négatif'}, ${(y > 0) === (p.a > 0) ? 'du signe de $a$' : 'du signe opposé à $a$'}`}</small>`) } },
        { titre: 'La règle du signe',
          texte: r`<p class="idee">$f(x)$ est du signe de $a$ partout, <b>sauf entre les racines</b> quand il y en a deux.</p>
            <p>Proposition 2.11, pour $f(x) = ax^2 + bx + c$ de discriminant $\Delta$ :</p>
            <ul><li>$\Delta > 0$ : $f(x)$ est du <b>signe opposé à $a$ entre</b> les racines $x_1$ et $x_2$, et du signe de $a$ à l'extérieur.</li>
            <li>$\Delta = 0$ : $f(x)$ est du signe de $a$ pour tout $x$, et s'annule seulement en $x_1 = -\dfrac{b}{2a}$.</li>
            <li>$\Delta < 0$ : $f(x)$ est du signe de $a$ pour tout $x$, et ne s'annule jamais.</li></ul>
            <p>Le cas $\Delta > 0$ en tableau (racines rangées dans l'ordre croissant) :</p>
            $$\begin{array}{c|ccccc} x & & x_1 & & x_2 & \\ \hline f(x) & \text{signe de } a & 0 & \text{signe opposé} & 0 & \text{signe de } a \end{array}$$`,
          visuel: false },
        { titre: 'Exemple résolu : les trois cas',
          texte: r`<p>Exemple 2.17 du cours, avec les trois polynômes dont on a déjà calculé $\Delta$.</p>`,
          lignes: [
            [r`$f(x) = x^2 + x - 6$ : racines $-3$ et $2$, et $a = 1 > 0$. Signe opposé à $a$ (négatif) entre les racines.`, r`f(x) < 0 \text{ si } x \in \;]-3\,;2[`],
            [r`Signe de $a$ (positif) à l'extérieur.`, r`f(x) > 0 \text{ si } x < -3 \text{ ou } x > 2`],
            [r`$g(x) = -x^2 + x - 6$ : $\Delta = -23 < 0$ et $a = -1 < 0$. Signe de $a$ partout.`, r`g(x) < 0 \text{ pour tout } x \in \mathbb{R}`],
            [r`$h(x) = 4x^2 + 4x + 1$ : $\Delta = 0$ et $a = 4 > 0$. Signe de $a$ partout, sauf à la racine.`, r`h(x) > 0 \text{ pour tout } x \neq -\dfrac{1}{2}, \qquad h\!\left(-\dfrac{1}{2}\right) = 0`],
          ],
          visuel: false },
        { titre: 'Résoudre une inéquation',
          texte: r`<p class="idee">Résoudre $ax^2 + bx + c \le 0$, c'est une étude de signe. Trois étapes, toujours les mêmes.</p>
            <ol><li>Calculer $\Delta$ et les racines.</li><li>Écrire le signe de $f(x)$ avec la règle.</li><li>Garder les $x$ qui donnent le signe demandé.</li></ol>
            <p>Exemple : résoudre $x^2 + x - 6 \le 0$. Les racines sont $-3$ et $2$, et $a = 1 > 0$.</p>
            $$\begin{array}{c|ccccc} x & & -3 & & 2 & \\ \hline x^2 + x - 6 & + & 0 & - & 0 & + \end{array}$$
            <p>On veut « négatif ou nul » : l'ensemble des solutions est $[-3\,;2]$. Pour $x^2 + x - 6 > 0$, ce serait $]-\infty\,;-3[ \;\cup\; ]2\,;+\infty[$.</p>
            <div class="piege"><b>Piège.</b> Avec $\le$ ou $\ge$, les racines font partie des solutions : crochets fermés. Avec $<$ ou $>$, on les exclut : crochets ouverts.</div>`,
          visuel: { type: 'courbe', x: [-5, 4], y: [-8, 10],
            courbes: [{ f: x => x * x + x - 6, nom: 'y = x² + x − 6', nomEn: .98 }],
            point: { x: 0, pas: .25 },
            reperes: [{ x: -3, y: 0, nom: '−3', dessus: true }, { x: 2, y: 0, nom: '2', dessus: true }],
            lecture: ({ x, y }) => r`$f(${fr(x)}) = ${fr(y, 4)}$<small>${y <= 0 ? `négatif ou nul : $${fr(x)}$ est solution de $f(x) \\le 0$` : `positif : $${fr(x)}$ n'est pas solution de $f(x) \\le 0$`}</small>` } },
        { titre: 'La forme canonique et le sommet',
          texte: r`<p class="idee">Tout polynôme de degré 2 peut se réécrire pour faire apparaître le <b>sommet</b> de la parabole, c'est-à-dire son point le plus haut ou le plus bas.</p>
            <div class="regle">$$f(x) = a(x - \alpha)^2 + \beta \qquad \alpha = -\dfrac{b}{2a}, \quad \beta = f(\alpha)$$</div>
            <p>Un carré est toujours positif ou nul : $(x - \alpha)^2 \ge 0$, et il vaut 0 seulement pour $x = \alpha$. Donc :</p>
            <ul><li>si $a < 0$, on <b>retire</b> quelque chose à $\beta$ : $f(x) \le \beta$. Le <b>maximum</b> est $\beta$, atteint en $x = \alpha$ ;</li>
            <li>si $a > 0$, on <b>ajoute</b> quelque chose à $\beta$ : $f(x) \ge \beta$. Le <b>minimum</b> est $\beta$, atteint en $x = \alpha$.</li></ul>
            <p class="note">Cette écriture n'est pas dans les diapositives du cours, mais elle est demandée dans l'étude de cas. Pour la vérifier, il suffit de la développer.</p>`,
          visuel: { type: 'courbe', x: [-6, 6], y: [-8, 8],
            courbes: [{ f: (x, p) => p.a * (x - p.al) ** 2 + p.be, nom: 'y = f(x)', nomEn: .98 }],
            params: [{ id: 'a', nom: '$a$', min: -2, max: 2, pas: .5, val: -1 }, { id: 'al', nom: '$\\alpha$', min: -3, max: 3, pas: 1, val: 1 }, { id: 'be', nom: '$\\beta$', min: -4, max: 4, pas: 1, val: 3 }],
            reperes: p => [{ x: p.al, y: p.be, nom: 'sommet', dessus: p.a < 0 }],
            lecture: ({ p }) => r`$f(x) = ${p.a ? (p.a === 1 ? '' : p.a === -1 ? '-' : fr(p.a)) + (p.al ? `(x ${signe(-p.al)})^2` : 'x^2') + (p.be ? ' ' + signe(p.be) : '') : fr(p.be)}$<small>${p.a < 0 ? `$a < 0$ : maximum $${fr(p.be)}$, atteint en $x = ${fr(p.al)}$` : p.a > 0 ? `$a > 0$ : minimum $${fr(p.be)}$, atteint en $x = ${fr(p.al)}$` : `$a = 0$ : fonction constante, plus de parabole`}</small>` } },
        { titre: 'Exemple résolu : le bénéfice de TrotiGo',
          texte: r`<p>Le bénéfice hebdomadaire de TrotiGo (en centaines d'euros) est $B(x) = -0{,}25x^2 + 10x - 75$, où $x \in [0\,;50]$ est le nombre de centaines de locations.</p>`,
          lignes: [
            [r`On vérifie la forme canonique proposée, $25 - 0{,}25(x - 20)^2$, en développant.`, r`25 - 0{,}25(x^2 - 40x + 400) = 25 - 0{,}25x^2 + 10x - 100`],
            [r`On retrouve bien $B(x)$.`, r`= -0{,}25x^2 + 10x - 75 \;\checkmark`],
            [r`Comme $(x - 20)^2 \ge 0$, on retire toujours quelque chose à 25 : le maximum est 25, atteint pour $x = 20$.`, r`B(x) \le 25 \quad\text{et}\quad B(20) = 25`],
            [r`Traduction : bénéfice maximal de 2 500 € par semaine, pour 2 000 locations, au prix $p(20) = 10$ €.`, ''],
            [r`Racines de $B$ : $a = -0{,}25$, $b = 10$, $c = -75$.`, r`\Delta = 10^2 - 4 \times (-0{,}25) \times (-75) = 100 - 75 = 25`],
            [r`Deux racines, avec $\sqrt{25} = 5$ et $2a = -0{,}5$.`, r`\dfrac{-10 + 5}{-0{,}5} = 10 \qquad \dfrac{-10 - 5}{-0{,}5} = 30`],
            [r`Signe : $a < 0$, donc $B(x)$ est <b>positif entre les racines</b>. TrotiGo gagne de l'argent entre 1 000 et 3 000 locations par semaine.`, r`B(x) > 0 \iff 10 < x < 30`],
            [r`Variations : $B$ est croissante sur $[0\,;20]$, puis décroissante sur $[20\,;50]$.`, ''],
          ],
          visuel: { type: 'courbe', x: [0, 50], y: [-210, 40], axes: ['x (centaines)', 'B'],
            courbes: [{ f: bTroti, nom: 'B(x)', nomEn: .9 }],
            point: { x: 20, pas: 1 },
            reperes: [{ x: 10, y: 0, nom: '10', dessus: true }, { x: 30, y: 0, nom: '30', dessus: true }, { x: 20, y: 25, nom: 'max', dessus: true }],
            lecture: ({ x, y }) => r`$B(${fr(x)}) = ${fr(y, 2)}$<small>${y > 1e-9 ? `bénéfice de ${nb(y * 100, 0)} € par semaine` : y < -1e-9 ? `perte de ${nb(-y * 100, 0)} € par semaine` : 'ni bénéfice ni perte : seuil de rentabilité'}</small>` } },
        { titre: 'À toi',
          question: { enonce: r`Le polynôme $f(x) = -x^{2} + x + 6$ a pour racines $-2$ et $3$. On a $f(x) < 0$ pour :`, choix: [r`$x < -2$ ou $x > 3$`, r`$x \in \;]-2\,;3[$`, r`$x \in \;]-3\,;2[$`], bonne: 0,
            pourquoi: [r`$a = -1 < 0$ : à l'extérieur des racines, $f(x)$ est du signe de $a$, donc négatif.`,
              r`Entre les racines, $f(x)$ est du signe <b>opposé</b> à $a = -1$ : positif. Vérifie : $f(0) = 6 > 0$.`,
              r`Les racines sont $-2$ et $3$, pas $-3$ et $2$. Et entre elles, $f$ est positif.`] },
          visuel: false },
      ],
      formules: [
        { tex: r`\begin{array}{l} \Delta > 0 : \text{ signe opposé à } a \text{ entre les racines,} \\ \text{signe de } a \text{ à l'extérieur} \end{array}`, quand: 'Signe de ax² + bx + c quand il y a deux racines.', mots: 'signe second degré trinôme racines inéquation' },
        { tex: r`\Delta \le 0 : \; f(x) \text{ du signe de } a \text{ pour tout } x`, quand: "Pas de changement de signe (s'annule en −b/2a si Δ = 0).", mots: 'signe second degré discriminant négatif nul' },
        { tex: r`f(x) = a(x - \alpha)^2 + \beta \qquad \alpha = -\dfrac{b}{2a}, \quad \beta = f(\alpha)`, quand: 'Forme canonique : sommet (α ; β). Maximum si a < 0, minimum si a > 0.', mots: 'forme canonique sommet maximum minimum parabole' },
      ],
      cartes: [
        { recto: r`Signe de $ax^2 + bx + c$ quand $\Delta > 0$ ?`, verso: r`Signe opposé à $a$ entre les racines, signe de $a$ à l'extérieur.` },
        { recto: r`Signe de $ax^2 + bx + c$ quand $\Delta < 0$ ?`, verso: r`Du signe de $a$ pour tout $x$, sans jamais s'annuler.` },
        { recto: r`Forme canonique : où est le sommet ?`, verso: r`En $x = \alpha = -\dfrac{b}{2a}$, à la hauteur $\beta = f(\alpha)$.` },
        { recto: r`Parabole avec $a < 0$ : maximum ou minimum ?`, verso: r`Un maximum (parabole tournée vers le bas).` },
        { recto: r`Les trois étapes pour résoudre $ax^2 + bx + c \ge 0$ ?`, verso: r`Calculer $\Delta$ et les racines, écrire le signe, garder les $x$ qui conviennent.` },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'economie', nom: 'Coût, recette, bénéfice',
      etapes: [
        { titre: 'Coût total, coût fixe, coût variable',
          texte: r`<p class="idee">Le coût total $C(x)$ de production d'une quantité $x$ se découpe en deux morceaux : ce qu'on paie même sans rien produire, et ce qui dépend de la production.</p>
            <div class="regle">$$C(x) = CF + CV(x)$$</div>
            <ul><li>$CF$ : le <b>coût fixe</b> (loyer, abonnements…). C'est le terme sans $x$, et c'est aussi $C(0)$.</li>
            <li>$CV(x)$ : le <b>coût variable</b>, tout ce qui contient $x$.</li></ul>
            <p>Exemple du cours : $C(x) = 10 + 2x$. Coût fixe $CF = 10$, coût variable $CV(x) = 2x$.</p>
            <p>TrotiGo (graphique) : $C(x) = 0{,}05x^2 + 4x + 75$, en centaines d'euros, pour $x$ centaines de locations. Le coût fixe est $C(0) = 75$, soit 7 500 € par semaine.</p>`,
          visuel: { type: 'courbe', x: [0, 50], y: [0, 420], aire: true, axes: ['x (centaines)', 'C'],
            courbes: [{ f: cTroti, nom: 'C(x)', nomEn: .9 }],
            point: { x: 0, pas: 5 },
            reperes: [{ x: 0, y: 75, nom: 'coût fixe : 75' }],
            lecture: ({ x, y }) => r`$C(${fr(x)}) = ${fr(y, 2)}$ centaines d'euros<small>dont 75 de coût fixe et $${fr(y - 75, 2)}$ de coût variable</small>` } },
        { titre: 'Le coût moyen',
          texte: r`<p class="idee">Le coût moyen est le coût <b>par unité produite</b> : on divise le coût total par la quantité.</p>
            <div class="regle">$$CM(x) = \dfrac{C(x)}{x}$$</div>
            <p>Si $C$ est un polynôme, $CM$ est une fonction rationnelle. Elle n'est <b>pas définie en $x = 0$</b> : on ne peut pas diviser par zéro, et un coût par unité n'a pas de sens si on ne produit rien.</p>
            <p>Exemple du cours : $C(x) = 10 + 2x$.</p>
            $$CM(x) = \dfrac{10 + 2x}{x} = \dfrac{10}{x} + 2$$
            <p>Le coût fixe se répartit sur de plus en plus d'unités : $\dfrac{10}{x}$ diminue, et le coût moyen se rapproche de 2 sans jamais l'atteindre.</p>
            <div class="piege"><b>Piège.</b> On divise <b>chaque terme</b> par $x$ : $\dfrac{10 + 2x}{x}$ n'est pas $10 + 2$, ni $\dfrac{10}{x} + 2x$.</div>`,
          visuel: { type: 'courbe', x: [0, 20], y: [0, 14],
            courbes: [{ f: (x, p) => (x > 0 ? p.F / x + 2 : NaN), nom: 'CM(x)', nomEn: .98 }, { f: () => 2, pointille: true, nom: 'y = 2', nomEn: .98, nomDessous: true }],
            params: [{ id: 'F', nom: 'coût fixe $CF$', min: 10, max: 50, pas: 10, val: 10 }],
            point: { x: 5, min: 1, pas: 1 },
            lecture: ({ x, y, p }) => r`$CM(${fr(x)}) = \dfrac{${fr(p.F)}}{${fr(x)}} + 2 ${egal(y)} ${fr(y, 2)}$<small>plus on produit, plus le coût fixe est dilué</small>` } },
        { titre: 'Exemple résolu : un coût moyen qui remonte',
          texte: r`<p>Lab 2, exercice 4. Une entreprise produit $x$ centaines d'objets par semaine, $x \in \;]0\,;100]$. Le coût total (en centaines d'euros) est $C(x) = 0{,}5x^2 + 20x + 300$, et le coût moyen $M(x) = \dfrac{C(x)}{x}$.</p>`,
          lignes: [
            [r`On divise chaque terme par $x$.`, r`M(x) = \dfrac{0{,}5x^2}{x} + \dfrac{20x}{x} + \dfrac{300}{x} = 0{,}5x + 20 + \dfrac{300}{x}`],
            [r`Ensemble de définition : il faut $x \neq 0$, et le contexte impose $x \le 100$.`, r`D_M = \;]0\,;100]`],
            [r`On calcule trois valeurs.`, r`M(10) = 5 + 20 + 30 = 55 \qquad M(20) = 10 + 20 + 15 = 45`],
            [r`Et la troisième.`, r`M(50) = 25 + 20 + 6 = 51`],
            [r`Le tableau complet.`, r`\begin{array}{c|ccccccc} x & 5 & 10 & 20 & 40 & 60 & 80 & 100 \\ \hline M(x) & 82{,}5 & 55 & 45 & 47{,}5 & 55 & 63{,}75 & 73 \end{array}`],
            [r`Conjecture : le coût moyen <b>diminue d'abord, puis réaugmente</b>. Il semble minimal quelque part entre 20 et 40.`, ''],
            [r`Pourquoi ? Au début, le coût fixe $\dfrac{300}{x}$ se dilue. Ensuite, le terme $0{,}5x$ prend le dessus : produire beaucoup coûte de plus en plus cher par objet.`, ''],
          ],
          visuel: { type: 'courbe', x: [0, 100], y: [0, 100], axes: ['x (centaines)', 'M'],
            courbes: [{ f: mLab, nom: 'M(x)', nomEn: .98 }],
            point: { x: 10, min: 5, pas: 5 },
            lecture: ({ x, y }) => r`$M(${fr(x)}) = 0{,}5 \times ${fr(x)} + 20 + \dfrac{300}{${fr(x)}} ${egal(y)} ${fr(y, 2)}$` } },
        { titre: 'Recette, bénéfice, seuil de rentabilité',
          texte: r`<p class="idee">La recette est ce qu'on encaisse. Le bénéfice est ce qu'il reste une fois les coûts payés.</p>
            <div class="regle">$$R(x) = \text{prix} \times \text{quantité} \qquad B(x) = R(x) - C(x)$$</div>
            <p>Le cours note aussi le bénéfice $\Pi$ (profit). L'étude de cas appelle la recette « chiffre d'affaires ».</p>
            <ul><li>$B(x) > 0$ : l'entreprise gagne de l'argent.</li>
            <li>$B(x) < 0$ : elle en perd.</li>
            <li>$B(x) = 0$ : c'est le <b>seuil de rentabilité</b>, la recette couvre exactement les coûts.</li></ul>
            <p>Quand $B$ est un polynôme de degré 2, on retrouve tout le chapitre : le seuil se calcule avec $\Delta$, la zone rentable avec la règle du signe.</p>
            <div class="piege"><b>Piège.</b> En écrivant $R(x) - C(x)$, mets $C(x)$ entre <b>parenthèses</b> : le signe moins s'applique à <b>tous</b> les termes du coût, coût fixe compris.</div>`,
          visuel: false },
        { titre: 'Exemple résolu : coût quadratique et profit',
          texte: r`<p>Exercice 3 du cours. Une entreprise vend des objets 100 € pièce. Fabriquer $q$ objets coûte $C(q) = 0{,}1q^2 + 50q + 4\,000$. Calculer le profit $\Pi(q)$, puis trouver quand il est nul et quand il est positif.</p>`,
          lignes: [
            [r`Recette : $q$ objets vendus 100 € chacun.`, r`R(q) = 100q`],
            [r`Profit : recette moins coût, avec des parenthèses.`, r`\Pi(q) = 100q - (0{,}1q^2 + 50q + 4\,000)`],
            [r`On distribue le signe moins et on regroupe.`, r`\Pi(q) = -0{,}1q^2 + 50q - 4\,000`],
            [r`Profit nul : on calcule $\Delta$ avec $a = -0{,}1$, $b = 50$, $c = -4\,000$.`, r`\Delta = 50^2 - 4 \times (-0{,}1) \times (-4\,000) = 2\,500 - 1\,600 = 900`],
            [r`Deux racines, avec $\sqrt{900} = 30$ et $2a = -0{,}2$.`, r`\dfrac{-50 + 30}{-0{,}2} = 100 \qquad \dfrac{-50 - 30}{-0{,}2} = 400`],
            [r`Signe : $a = -0{,}1 < 0$, donc $\Pi(q)$ est positif <b>entre</b> les racines.`, r`\Pi(q) > 0 \iff 100 < q < 400`],
            [r`Conclusion : profit nul pour 100 ou 400 objets, positif entre les deux. En dessous de 100 on ne couvre pas les coûts fixes, au-dessus de 400 les coûts s'emballent.`, ''],
          ],
          visuel: { type: 'courbe', x: [0, 500], y: [-4500, 2500], axes: ['q', 'Π'],
            courbes: [{ f: q => -.1 * q * q + 50 * q - 4000, nom: 'Π(q)', nomEn: .9 }],
            point: { x: 250, pas: 10 },
            reperes: [{ x: 100, y: 0, nom: '100', dessus: true }, { x: 400, y: 0, nom: '400', dessus: true }],
            lecture: ({ x, y }) => r`$\Pi(${fr(x)}) = ${fr(y, 0)}$ €<small>${y > 0 ? 'profit positif : on est entre les deux seuils' : y < 0 ? 'profit négatif : l\'entreprise perd de l\'argent' : 'profit nul : seuil de rentabilité'}</small>` } },
        { titre: 'Exemple résolu : TrotiGo',
          texte: r`<p>Prix moyen $p(x) = 14 - 0{,}2x$ (en €), coût $C(x) = 0{,}05x^2 + 4x + 75$ (en centaines d'euros), pour $x$ centaines de locations par semaine.</p>`,
          lignes: [
            [r`Chiffre d'affaires : $x$ centaines de locations à $p(x)$ € donnent des centaines d'euros.`, r`R(x) = x \times p(x) = 14x - 0{,}2x^2`],
            [r`Bénéfice : recette moins coût.`, r`B(x) = 14x - 0{,}2x^2 - (0{,}05x^2 + 4x + 75)`],
            [r`On regroupe : $B$ est un polynôme de degré 2.`, r`B(x) = -0{,}25x^2 + 10x - 75`],
            [r`Sans aucune location, il reste les coûts fixes : une perte de 7 500 € par semaine.`, r`B(0) = -75`],
            [r`Seuils de rentabilité (calculés à la notion précédente) : $B(x) = 0$ pour $x = 10$ et $x = 30$.`, r`B(x) > 0 \iff 10 < x < 30`],
            [r`« Doubler le volume double la recette et améliore le bénéfice » ? On compare $x = 15$ et $x = 30$.`, r`R(15) = 165 \qquad R(30) = 240 \qquad B(15) = 18{,}75 \qquad B(30) = 0`],
            [r`Faux deux fois : la recette ne double pas (il faudrait 330), car le prix baisse quand le volume monte. Et le bénéfice tombe à zéro.`, ''],
          ],
          visuel: { type: 'courbe', x: [0, 50], y: [0, 420], axes: ['x (centaines)', ''],
            courbes: [{ f: rTroti, nom: 'recette R(x)', nomEn: .98, nomDessous: true }, { f: cTroti, pointille: true, nom: 'coût C(x)', nomEn: .9 }],
            point: { x: 20, pas: 1 },
            reperes: [{ x: 10, y: 120, nom: 'seuil', dessus: true }, { x: 30, y: 240, nom: 'seuil', dessus: true }],
            lecture: ({ x, y }) => r`$R(${fr(x)}) = ${fr(y, 2)}$ et $C(${fr(x)}) = ${fr(cTroti(x), 2)}$<small>$B(${fr(x)}) = ${fr(bTroti(x), 2)}$ : ${bTroti(x) > 1e-9 ? 'la recette dépasse le coût' : bTroti(x) < -1e-9 ? 'le coût dépasse la recette' : 'recette = coût, seuil de rentabilité'}</small>` } },
        { titre: 'À toi',
          question: { enonce: r`Le coût moyen $M(x) = \dfrac{1\,000}{x} + 20$ n'est pas défini pour :`, choix: [r`$x = -20$`, r`$x = 0$`, r`$x = 20$`], bonne: 1,
            pourquoi: [r`$-20$ ne pose aucun problème de calcul : $\dfrac{1\,000}{-20} + 20 = -30$. La valeur interdite est celle qui annule le dénominateur, $x$.`,
              r`On ne peut pas diviser par 0. Et sans production, un coût par unité n'a pas de sens.`,
              r`Le 20 est ajouté, il n'est pas au dénominateur : $M(20) = 50 + 20 = 70$. La valeur interdite est celle qui annule le dénominateur, $x = 0$.`] },
          visuel: false },
      ],
      formules: [
        { tex: r`C(x) = CF + CV(x) \qquad CF = C(0)`, quand: 'Coût total = coût fixe + coût variable.', mots: 'coût fixe variable total' },
        { tex: r`CM(x) = \dfrac{C(x)}{x} \qquad (x \neq 0)`, quand: 'Coût moyen : coût par unité produite.', mots: 'coût moyen unitaire rationnelle' },
        { tex: r`R(x) = \text{prix} \times \text{quantité} \qquad B(x) = R(x) - C(x)`, quand: 'Recette (chiffre d\'affaires) et bénéfice (profit Π).', mots: 'recette bénéfice profit chiffre affaires' },
        { tex: r`B(x) = 0`, quand: 'Seuil de rentabilité : on résout cette équation (souvent avec Δ).', mots: 'seuil rentabilité profit nul' },
      ],
      cartes: [
        { recto: r`Formule du coût moyen ?`, verso: r`$CM(x) = \dfrac{C(x)}{x}$, non défini en $x = 0$.` },
        { recto: r`Comment lire le coût fixe dans $C(x)$ ?`, verso: r`C'est le terme sans $x$, c'est-à-dire $C(0)$.` },
        { recto: r`Recette et bénéfice ?`, verso: r`$R(x) = \text{prix} \times \text{quantité}$ et $B(x) = R(x) - C(x)$.` },
        { recto: r`Qu'est-ce que le seuil de rentabilité ?`, verso: r`La quantité pour laquelle $B(x) = 0$ : la recette couvre exactement les coûts.` },
        { recto: r`$B(x) = ax^2 + bx + c$ avec $a < 0$ et deux racines : où est-il positif ?`, verso: r`Entre les deux racines.` },
      ],
    },
  ],

  /* ==================================================================== */
  questions: [
    // Image, antécédent, domaine
    { id: 'dm1', notion: 'domaine', source: 'prof', num: 201, enonce: r`La fonction $f(x) = \dfrac{1}{x+2}$ est définie sur :`, choix: [r`$\mathbb{R}$`, r`$\mathbb{R} \setminus \{-2\}$`, r`$\mathbb{R}_+$`], bonne: 1,
      pourquoi: [r`Pour $x = -2$ le dénominateur vaut 0 : on ne peut pas calculer $f(-2)$. Il faut retirer cette valeur.`, r`Le dénominateur $x + 2$ s'annule seulement pour $x = -2$ : on retire ce seul nombre.`, r`Rien n'interdit les nombres négatifs ici : $f(-1) = 1$ existe. La seule valeur interdite est $-2$, celle qui annule le dénominateur.`] },
    { id: 'dm2', notion: 'domaine', source: 'prof', num: 202, enonce: r`Si $f(3) = 7$, alors :`, choix: [r`$3$ est un antécédent de $7$`, r`$7$ est un antécédent de $3$`, r`$f^{-1}(3) = 7$`], bonne: 0,
      pourquoi: [r`On part de 3 (antécédent) et on arrive à 7 (image).`, r`Rôles inversés : 7 est l'image, 3 est l'antécédent.`, r`La réciproque part de l'image : ce serait $f^{-1}(7) = 3$.`] },
    { id: 'dm3', notion: 'domaine', enonce: r`L'ensemble de définition de $f(x) = \dfrac{\sqrt{x + 2}}{x - 3}$ est :`, choix: [r`$[-2\,;3[\;\cup\;]3\,;+\infty[$`, r`$[-2\,;+\infty[$`, r`$\mathbb{R} \setminus \{3\}$`], bonne: 0,
      pourquoi: [r`Deux conditions : $x + 2 \ge 0$ (racine carrée), donc $x \ge -2$ ; et $x - 3 \neq 0$ (dénominateur), donc $x \neq 3$.`, r`Tu as oublié le dénominateur : en $x = 3$, on diviserait par 0. Il faut retirer 3.`, r`Tu as oublié la racine carrée : pour $x = -5$, $\sqrt{-3}$ n'existe pas. Il faut $x \ge -2$.`],
      correction: [[r`Racine carrée : son contenu doit être positif ou nul.`, r`x + 2 \ge 0 \iff x \ge -2`], [r`Dénominateur : il ne doit pas s'annuler.`, r`x - 3 \neq 0 \iff x \neq 3`], [r`On garde les $x$ qui vérifient les deux.`, r`D_f = [-2\,;3[\;\cup\;]3\,;+\infty[`]] },
    { id: 'dm4', notion: 'domaine', enonce: r`Soit $f(x) = \dfrac{2x+3}{x-1}$. Lequel de ces nombres n'a <b>aucun</b> antécédent par $f$ ?`, choix: ['$2$', '$0$', '$1$'], bonne: 0,
      pourquoi: [r`$f(x) = 2$ donne $2x + 3 = 2x - 2$, soit $3 = -2$ : impossible. Aucun $x$ n'a pour image 2.`, r`0 a un antécédent : le numérateur s'annule en $x = -\dfrac{3}{2}$, et $f\left(-\dfrac{3}{2}\right) = 0$.`, r`Tu as confondu avec la valeur interdite de $x$. Le nombre 1 a bien un antécédent : $f(-4) = \dfrac{-5}{-5} = 1$.`],
      correction: [[r`On cherche $x$ tel que $f(x) = y$.`, r`2x + 3 = y\,(x - 1) \iff (2 - y)\,x = -y - 3`], [r`Si $y \neq 2$, on divise : il y a un antécédent.`, r`x = \dfrac{y + 3}{y - 2}`], [r`Si $y = 2$, l'équation devient impossible.`, r`0 \times x = -5`]] },
    { id: 'dm5', notion: 'domaine', enonce: r`Soit $f(x) = \dfrac{2x+3}{x-1}$. L'antécédent de $5$ par $f$ est :`, choix: [r`$\dfrac{8}{3}$`, r`$\dfrac{13}{4}$`, r`$\dfrac{2}{3}$`], bonne: 0,
      pourquoi: [r`On résout $f(x) = 5$ : $2x + 3 = 5x - 5$, donc $3x = 8$.`, r`Tu as calculé $f(5) = \dfrac{13}{4}$ : c'est l'<b>image</b> de 5. Pour un antécédent, on résout $f(x) = 5$.`, r`Erreur de signe en regroupant : $2x + 3 = 5x - 5$ donne $3 + 5 = 3x$, soit $8 = 3x$, et non $2 = 3x$.`],
      correction: [[r`Chercher un antécédent de 5, c'est résoudre $f(x) = 5$.`, r`\dfrac{2x+3}{x-1} = 5`], [r`On multiplie par $x - 1$.`, r`2x + 3 = 5x - 5`], [r`On regroupe.`, r`8 = 3x \iff x = \dfrac{8}{3}`]] },
    { id: 'dm6', notion: 'domaine', enonce: r`L'ensemble de définition de $f(x) = \dfrac{x^2+x-12}{x^2-3x+2}$ est :`, choix: [r`$\mathbb{R} \setminus \{1\,;2\}$`, r`$\mathbb{R} \setminus \{-4\,;3\}$`, r`$\mathbb{R} \setminus \{-2\,;-1\}$`], bonne: 0,
      pourquoi: [r`Le dénominateur $x^2 - 3x + 2$ s'annule pour $x = 1$ et $x = 2$.`, r`$-4$ et $3$ sont les racines du <b>numérateur</b>. Elles ne posent aucun problème : $f$ y vaut 0. On retire les racines du dénominateur.`, r`Erreur de signe sur les racines : $x^2 - 3x + 2 = (x - 1)(x - 2)$, qui s'annule en $1$ et $2$.`],
      correction: [[r`On cherche où le dénominateur s'annule.`, r`x^2 - 3x + 2 = 0 \qquad \Delta = 9 - 8 = 1`], [r`Deux racines.`, r`x = \dfrac{3 - 1}{2} = 1 \qquad x = \dfrac{3 + 1}{2} = 2`], [r`On les retire.`, r`D_f = \mathbb{R} \setminus \{1\,;2\}`]] },
    { id: 'dm7', notion: 'domaine', enonce: r`La fonction $f(x) = \sqrt{6 - 2x}$ est définie sur :`, choix: [r`$]-\infty\,;3]$`, r`$[3\,;+\infty[$`, r`$]-\infty\,;3[$`], bonne: 0,
      pourquoi: [r`Il faut $6 - 2x \ge 0$, soit $2x \le 6$, donc $x \le 3$.`, r`Sens de l'inégalité : $6 - 2x \ge 0$ donne $x \le 3$, pas $x \ge 3$. Teste $x = 5$ : $\sqrt{-4}$ n'existe pas.`, r`3 est permis : $\sqrt{6 - 6} = \sqrt{0} = 0$ existe. Seul un nombre négatif sous la racine est interdit.`],
      correction: [[r`Le contenu de la racine doit être positif ou nul.`, r`6 - 2x \ge 0`], [r`On isole $x$.`, r`2x \le 6 \iff x \le 3`]] },
    { id: 'dm8', notion: 'domaine', enonce: r`Soit $f$ de $\mathbb{R}$ dans $\mathbb{R}$ définie par $f(x) = x^{2} + 1$. Son image $\text{Im}(f)$ est :`, choix: [r`$[1\,;+\infty[$`, r`$\mathbb{R}$`, r`$[0\,;+\infty[$`], bonne: 0,
      pourquoi: [r`$x^{2} \ge 0$, donc $f(x) \ge 1$ ; et tout $y \ge 1$ est atteint, par $x = \sqrt{y - 1}$.`, r`$\mathbb{R}$ est l'ensemble de départ (le domaine). L'image, ce sont les valeurs <b>prises</b> par $f$ : jamais moins de 1.`, r`C'est l'image de $x^{2}$. Le $+\,1$ décale tout vers le haut : 0 n'est pas atteint, car $x^{2} + 1 = 0$ n'a pas de solution.`] },
    { id: 'dm9', notion: 'domaine', enonce: r`Soit $f(x) = x^{2} - 4x$. Le nombre $-4$ a pour antécédent(s) par $f$ :`, choix: [r`$2$ seulement`, r`$0$ et $4$`, r`$32$`], bonne: 0,
      pourquoi: [r`$x^{2} - 4x = -4 \iff x^{2} - 4x + 4 = 0 \iff (x - 2)^{2} = 0$ : une seule solution, $x = 2$.`, r`0 et 4 sont les antécédents de <b>0</b> (les solutions de $x^{2} - 4x = 0$). On cherche ceux de $-4$.`, r`C'est l'image de $-4$ : $f(-4) = 16 + 16 = 32$. Un antécédent de $-4$ est un $x$ tel que $f(x) = -4$.`],
      correction: [[r`On résout $f(x) = -4$.`, r`x^{2} - 4x + 4 = 0`], [r`On reconnaît un carré (ou $\Delta = 16 - 16 = 0$).`, r`(x - 2)^{2} = 0 \iff x = 2`]] },
    { id: 'dmg1', notion: 'domaine', gen: () => {
      const a = tirer([-3, -2, -1, 1, 2, 3]), b = tirer([-9, -7, -6, -5, -4, -3, -2, -1, 1, 2, 3, 4, 5, 6, 7, 9]), c = tirer([-8, -5, -3, -1, 1, 2, 4, 6, 7]);
      const x1 = frac(-b, a);
      return { enonce: r`Soit $f(x) = ${poly(a, b, c)}$. Les antécédents de $${c}$ par $f$ sont :`, choix: [r`$0$ et $${x1}$`, r`$0$ et $${frac(b, a)}$`, r`$${x1}$ seulement`], bonne: 0,
        pourquoi: [r`$f(x) = ${c}$ donne $${poly(a, b, 0)} = 0$, soit $x\,(${poly(0, a, b)}) = 0$ : $x = 0$ ou $x = ${x1}$.`,
          r`Erreur de signe : $${poly(0, a, b)} = 0$ donne $x = ${x1}$.`,
          r`Tu as divisé par $x$ et perdu la solution $x = 0$ : $f(0) = ${c}$, donc 0 est bien un antécédent. On factorise par $x$ au lieu de diviser.`],
        correction: [[r`On résout $f(x) = ${c}$.`, r`${poly(a, b, c)} = ${c} \iff ${poly(a, b, 0)} = 0`], [r`On factorise par $x$.`, r`x\,(${poly(0, a, b)}) = 0`], [r`Un produit est nul si l'un des facteurs l'est.`, r`x = 0 \quad \text{ou} \quad x = ${x1}`]] };
    } },
    { id: 'dmg2', notion: 'domaine', gen: () => {
      let r1, r2, k;
      do { r1 = entier(-6, 6); r2 = entier(-6, 6); k = entier(-9, 9); } while (r1 >= r2 || !r1 || !r2 || r1 === -r2 || k === 0 || -k === r1 || -k === r2);
      const den = poly(1, -(r1 + r2), r1 * r2), D = (r2 - r1) ** 2;
      return { enonce: r`L'ensemble de définition de $f(x) = \dfrac{${poly(0, 1, k)}}{${den}}$ est :`, choix: [r`$\mathbb{R} \setminus \{${ens(r1, r2)}\}$`, r`$\mathbb{R} \setminus \{${ens(-r1, -r2)}\}$`, r`$\mathbb{R} \setminus \{${-k}\}$`], bonne: 0,
        pourquoi: [r`Le dénominateur s'annule en $${r1}$ et en $${r2}$ : ce sont les deux seules valeurs interdites.`,
          r`Erreur de signe sur les racines : $${den} = (x ${signe(-r1)})(x ${signe(-r2)})$ s'annule en $${r1}$ et $${r2}$.`,
          r`$${-k}$ annule le <b>numérateur</b> : la fraction vaut alors 0, elle existe bien. Seul le dénominateur interdit des valeurs.`],
        correction: [[r`Le dénominateur ne doit pas s'annuler.`, r`${den} = 0`], [r`Discriminant et racines.`, r`\Delta = ${D} \qquad x_1 = ${r1} \qquad x_2 = ${r2}`], [r`On retire ces deux valeurs.`, r`D_f = \mathbb{R} \setminus \{${ens(r1, r2)}\}`]] };
    } },
    { id: 'dmg3', notion: 'domaine', gen: () => {
      let a, b, c, y, v;
      do { a = entier(1, 3); b = entier(-9, 9); c = tirer([-6, -4, -3, -2, -1, 1, 2, 3, 5]); y = entier(-5, 8); v = [(y * c - b) / (a - y), (a * y + b) / (y + c), (y - b) / a]; }
      while (b === a * c || y === a || y === -c || b === 0 || v.some((x, i) => v.some((z, j) => i < j && Math.abs(x - z) < 1e-9)));
      const f = r`\dfrac{${poly(0, a, b)}}{${poly(0, 1, c)}}`;
      return { enonce: r`Soit $f(x) = ${f}$. L'antécédent de $${y}$ par $f$ est :`, choix: [`$${frac(y * c - b, a - y)}$`, `$${frac(a * y + b, y + c)}$`, `$${frac(y - b, a)}$`], bonne: 0,
        pourquoi: [r`$f(x) = ${y}$ donne $${poly(0, a, b)} = ${y}\,(${poly(0, 1, c)})$, d'où $x = ${frac(y * c - b, a - y)}$.`,
          r`Tu as calculé $f(${y})$, l'<b>image</b> de $${y}$. Un antécédent de $${y}$ est un $x$ tel que $f(x) = ${y}$.`,
          r`Tu as résolu $${poly(0, a, b)} = ${y}$ en oubliant le dénominateur. Il faut d'abord multiplier les deux côtés par $${poly(0, 1, c)}$.`],
        correction: [[r`On résout $f(x) = ${y}$ ; on multiplie par le dénominateur.`, r`${poly(0, a, b)} = ${y}\,(${poly(0, 1, c)})`], [r`On regroupe les $x$.`, r`${poly(0, a - y, 0)} = ${y * c - b}`], [r`On divise.`, r`x = ${frac(y * c - b, a - y)}`]] };
    } },

    // Fonction composée
    { id: 'co1', notion: 'composee', source: 'prof', num: 203, enonce: r`La composée $(g \circ f)(x)$ est :`, choix: [r`$g(x) \times f(x)$`, r`$g(f(x))$`, r`$f(g(x))$`], bonne: 1,
      pourquoi: [r`Composer n'est pas multiplier : on met $f(x)$ à l'intérieur de $g$.`, r`$f$ d'abord, puis $g$.`, r`C'est $(f \circ g)(x)$. Dans $g \circ f$, c'est $f$ qui agit en premier.`] },
    { id: 'co2', notion: 'composee', enonce: r`Soient $f(x) = 2x - 1$ et $g(x) = x^{2} + 3$. Alors $(g \circ f)(x)$ est égal à :`, choix: [r`$4x^{2} - 4x + 4$`, r`$2x^{2} + 5$`, r`$4x^{2} + 4$`], bonne: 0,
      pourquoi: [r`$g(f(x)) = (2x - 1)^{2} + 3 = 4x^{2} - 4x + 1 + 3$.`, r`C'est $f \circ g$ : $f(g(x)) = 2(x^{2} + 3) - 1$. Dans $g \circ f$, on applique $f$ <b>d'abord</b>, puis $g$.`, r`$(2x - 1)^{2} \neq 4x^{2} + 1$ : il manque le double produit $-4x$.`],
      correction: [[r`On remplace $x$ par $f(x)$ dans $g$.`, r`g(f(x)) = (2x - 1)^{2} + 3`], [r`On développe.`, r`= 4x^{2} - 4x + 1 + 3 = 4x^{2} - 4x + 4`]] },
    { id: 'co3', notion: 'composee', enonce: r`Soient $f(x) = 3 - x$ et $g(x) = x^{2} - 1$. Alors $(f \circ g)(-2)$ vaut :`, choix: ['$0$', '$24$', '$15$'], bonne: 0,
      pourquoi: [r`On applique $g$ d'abord : $g(-2) = 4 - 1 = 3$, puis $f(3) = 3 - 3 = 0$.`, r`C'est $(g \circ f)(-2) = g(5) = 24$ : ordre inversé. Dans $f \circ g$, $g$ agit en premier.`, r`C'est le produit $f(-2) \times g(-2) = 5 \times 3$. Composer, c'est enchaîner, pas multiplier.`],
      correction: [[r`On calcule d'abord $g(-2)$.`, r`g(-2) = (-2)^{2} - 1 = 3`], [r`Puis $f$ de ce résultat.`, r`f(3) = 3 - 3 = 0`]] },
    { id: 'co4', notion: 'composee', enonce: r`Soient $f(x) = \dfrac{2x+3}{x-1}$ et $g(x) = x^2 + 1$. Alors $(g \circ f)(x)$ est égal à :`, choix: [r`$\left(\dfrac{2x+3}{x-1}\right)^{2} + 1$`, r`$\dfrac{2x^2+5}{x^2}$`, r`$\dfrac{(x^2+1)(2x+3)}{x-1}$`], bonne: 0,
      pourquoi: [r`Dans $g(\square) = \square^2 + 1$, on met $f(x)$ dans la case.`, r`C'est $(f \circ g)(x)$ : tu as mis $x^2 + 1$ dans $f$. Dans $g \circ f$, c'est $f(x)$ qui entre dans $g$.`, r`C'est le produit $g(x) \times f(x)$, pas la composée.`] },
    { id: 'co5', notion: 'composee', enonce: r`Soient $f(x) = \dfrac{2x+3}{x-1}$ et $g(x) = x^2 + 1$. L'ensemble de définition de $g \circ f$ est :`, choix: [r`$\mathbb{R} \setminus \{1\}$`, r`$\mathbb{R}$`, r`$\mathbb{R} \setminus \{0\}$`], bonne: 0,
      pourquoi: [r`Il faut que $f(x)$ existe ($x \neq 1$). Ensuite $g$ accepte tout réel.`, r`$g$ est définie partout, mais on doit d'abord calculer $f(x)$, qui n'existe pas en $x = 1$.`, r`0 est la valeur interdite de $f \circ g$, pas de $g \circ f$. Ici on calcule $f(x)$ en premier : la valeur interdite est $x = 1$.`] },
    { id: 'co6', notion: 'composee', enonce: r`TrotiGo : le prix d'une location est $p(x) = 14 - 0{,}2x$ et le prix net après commission est $n(y) = 0{,}85\,y$. Alors $(n \circ p)(x)$ est égal à :`, choix: [r`$11{,}9 - 0{,}17x$`, r`$14 - 0{,}17x$`, r`$11{,}9 - 0{,}2x$`], bonne: 0,
      pourquoi: [r`$0{,}85 \times 14 = 11{,}9$ et $0{,}85 \times 0{,}2 = 0{,}17$.`, r`Tu n'as multiplié que le second terme. 0,85 multiplie toute la parenthèse : $0{,}85 \times 14 = 11{,}9$.`, r`Tu n'as multiplié que le premier terme. 0,85 multiplie aussi $0{,}2x$ : $0{,}85 \times 0{,}2 = 0{,}17$.`],
      correction: [[r`On met $p(x)$ dans $n$.`, r`(n \circ p)(x) = 0{,}85 \times (14 - 0{,}2x)`], [r`On distribue.`, r`= 11{,}9 - 0{,}17x`]] },
    { id: 'co7', notion: 'composee', enonce: r`TrotiGo : pour $x$ <b>centaines</b> de locations par semaine, le prix net d'une location est $11{,}9 - 0{,}17x$ (en €). Le prix net vaut 8,50 € pour :`, choix: ['2 000 locations par semaine', '20 locations par semaine', '2 750 locations par semaine'], bonne: 0,
      pourquoi: [r`$0{,}17x = 3{,}4$ donne $x = 20$ centaines, soit 2 000 locations.`, r`Le calcul $x = 20$ est juste, mais $x$ compte des <b>centaines</b> : $20 \times 100 = 2\,000$ locations.`, r`Tu as résolu $14 - 0{,}2x = 8{,}5$, c'est-à-dire avec le prix <b>avant</b> commission. Le prix net est $11{,}9 - 0{,}17x$.`],
      correction: [[r`On pose l'équation.`, r`11{,}9 - 0{,}17x = 8{,}5`], [r`On isole $x$.`, r`0{,}17x = 3{,}4 \iff x = 20`], [r`On convertit : $x$ est en centaines.`, r`20 \times 100 = 2\,000 \text{ locations}`]] },
    { id: 'co8', notion: 'composee', enonce: r`On écrit $h(x) = (3x - 2)^{5}$ sous la forme $h = g \circ f$. On peut prendre :`, choix: [r`$f(x) = 3x - 2$ et $g(x) = x^{5}$`, r`$f(x) = x^{5}$ et $g(x) = 3x - 2$`, r`$f(x) = (3x)^{5}$ et $g(x) = x - 2$`], bonne: 0,
      pourquoi: [r`$g(f(x)) = (3x - 2)^{5}$ : on calcule d'abord $3x - 2$, puis on élève à la puissance 5.`, r`Ordre inversé : $g(f(x)) = 3x^{5} - 2$. Dans $g \circ f$, $f$ agit en premier.`, r`$g(f(x)) = (3x)^{5} - 2$ : on retire 2 <b>après</b> la puissance, ce n'est pas $h$.`] },
    { id: 'cog1', notion: 'composee', gen: () => {
      let a, b, k, v; do { a = entier(2, 4); b = entier(1, 5); k = entier(2, 3); v = [(a * k + b) ** 2, a * k * k + b, (a * k + b) * k * k]; } while (new Set(v).size < 3);
      return { enonce: r`Soient $f(x) = ${a}x + ${b}$ et $g(x) = x^2$. Alors $(g \circ f)(${k})$ vaut :`, choix: v.map(n => `$${n}$`), bonne: 0,
        pourquoi: [r`$f(${k}) = ${a * k + b}$, puis $g(${a * k + b}) = ${a * k + b}^2$.`,
          r`Tu as calculé $(f \circ g)(${k}) = f(${k * k})$. Dans $g \circ f$, on applique $f$ d'abord.`,
          r`Tu as multiplié $f(${k}) = ${a * k + b}$ par $g(${k}) = ${k * k}$. Composer n'est pas multiplier.`],
        correction: [[r`On applique d'abord $f$.`, r`f(${k}) = ${a} \times ${k} + ${b} = ${a * k + b}`], [r`Puis $g$ au résultat.`, r`g(${a * k + b}) = ${a * k + b}^2 = ${v[0]}`]] };
    } },
    { id: 'cog2', notion: 'composee', gen: () => {
      let a, b, c, d; do { a = entier(2, 5); b = entier(1, 6); c = entier(2, 5); d = entier(1, 6); } while (c * b + d === a * d + b);
      return { enonce: r`Soient $f(x) = ${a}x + ${b}$ et $g(x) = ${c}x + ${d}$. Alors $(g \circ f)(x)$ est égal à :`, choix: [r`$${a * c}x + ${c * b + d}$`, r`$${a * c}x + ${a * d + b}$`, r`$${a * c}x + ${b + d}$`], bonne: 0,
        pourquoi: [r`$g(f(x)) = ${c}(${a}x + ${b}) + ${d}$.`,
          r`C'est $(f \circ g)(x) = ${a}(${c}x + ${d}) + ${b}$. Dans $g \circ f$, on met $f(x)$ dans $g$.`,
          r`Le ${c} multiplie toute la parenthèse $(${a}x + ${b})$, y compris le ${b} : $${c} \times ${b} = ${c * b}$.`],
        correction: [[r`On remplace $x$ par $f(x)$ dans $g$.`, r`(g \circ f)(x) = ${c}(${a}x + ${b}) + ${d}`], [r`On distribue, puis on regroupe.`, r`= ${a * c}x + ${c * b} + ${d} = ${a * c}x + ${c * b + d}`]] };
    } },
    { id: 'cog3', notion: 'composee', gen: () => {
      const m = entier(1, 9);
      return { enonce: r`Soient $f(x) = x^{2} - ${m * m}$ et $g(x) = \dfrac{1}{x}$. La fonction $g \circ f$ est définie sur :`, choix: [r`$\mathbb{R} \setminus \{-${m}\,;${m}\}$`, r`$\mathbb{R} \setminus \{${m}\}$`, r`$\mathbb{R} \setminus \{0\}$`], bonne: 0,
        pourquoi: [r`$(g \circ f)(x) = \dfrac{1}{x^{2} - ${m * m}}$ : il faut $x^{2} \neq ${m * m}$, donc $x \neq ${m}$ et $x \neq -${m}$.`,
          r`Il manque la valeur négative : $(-${m})^{2} = ${m * m}$ aussi, donc $f(-${m}) = 0$.`,
          r`0 est interdit pour $g$, mais c'est $f(x)$ qui ne doit pas valoir 0, pas $x$. $f(0) = -${m * m}$ ne pose aucun problème.`],
        correction: [[r`On écrit la composée.`, r`(g \circ f)(x) = \dfrac{1}{x^{2} - ${m * m}}`], [r`Le dénominateur ne doit pas s'annuler.`, r`x^{2} = ${m * m} \iff x = ${m} \text{ ou } x = -${m}`]] };
    } },

    // Bijection et réciproque
    { id: 're1', notion: 'reciproque', source: 'prof', num: 204, enonce: r`Une fonction admet une fonction réciproque si :`, choix: [r`plusieurs valeurs de $x$ ont la même image`, r`chaque image est associée à une unique valeur de $x$`, r`la fonction est constante`], bonne: 1,
      pourquoi: [r`C'est le contraire : avec deux antécédents pour une même image, on ne peut pas revenir en arrière.`, r`Un seul antécédent par image : c'est une bijection.`, r`Une fonction constante donne la même image à tous les $x$ : impossible de revenir en arrière.`] },
    { id: 're2', notion: 'reciproque', source: 'prof', num: 205, enonce: r`Soit $f(x) = 100 - 5x$ définie sur $[0\,;20]$. Alors :`, choix: ['elle admet une fonction réciproque', "elle n'admet pas de fonction réciproque", 'elle est constante'], bonne: 0,
      pourquoi: [r`$f$ est affine de pente $-5 < 0$ : strictement décroissante, donc chaque image a un seul antécédent.`, r`Une fonction strictement décroissante ne prend jamais deux fois la même valeur : c'est une bijection de $[0\,;20]$ dans $[0\,;100]$.`, r`Sa pente est $-5$, pas 0 : $f(0) = 100$ et $f(20) = 0$.`] },
    { id: 're3', notion: 'reciproque', enonce: r`L'application réciproque de $f(x) = \dfrac{x}{4} + 3$ est :`, choix: [r`$f^{-1}(y) = 4y - 12$`, r`$f^{-1}(y) = 4y - 3$`, r`$f^{-1}(y) = \dfrac{4}{y + 12}$`], bonne: 0,
      pourquoi: [r`$y = \dfrac{x}{4} + 3 \iff \dfrac{x}{4} = y - 3 \iff x = 4(y - 3) = 4y - 12$.`, r`Ordre des opérations : on retire 3 <b>d'abord</b>, puis on multiplie le tout par 4 : $4(y - 3)$, et non $4y - 3$.`, r`C'est $\dfrac{1}{f(y)}$, l'inverse. La réciproque défait $f$ : elle n'est pas « 1 divisé par $f$ ».`],
      correction: [[r`On écrit $y = f(x)$ et on isole $x$.`, r`\dfrac{x}{4} = y - 3`], [r`On multiplie par 4.`, r`x = 4(y - 3) = 4y - 12`], [r`Vérification avec $x = 8$.`, r`f(8) = 5 \qquad f^{-1}(5) = 20 - 12 = 8`]] },
    { id: 're4', notion: 'reciproque', enonce: r`Pour $a \neq 0$, l'application réciproque de $f(x) = ax + b$ est :`, choix: [r`$f^{-1}(y) = \dfrac{y - b}{a}$`, r`$f^{-1}(y) = \dfrac{y - a}{b}$`, r`$f^{-1}(y) = \dfrac{y}{a} - b$`], bonne: 0,
      pourquoi: [r`$y = ax + b \iff ax = y - b \iff x = \dfrac{y - b}{a}$.`, r`Les rôles de $a$ et $b$ sont échangés : on retire $b$ (ce qui est ajouté), puis on divise par $a$ (ce qui multiplie).`, r`On retire $b$ avant de diviser : c'est $\dfrac{y - b}{a}$, c'est-à-dire $\dfrac{y}{a} - \dfrac{b}{a}$.`] },
    { id: 're5', notion: 'reciproque', enonce: r`Le prix d'un produit est $p(x) = 100 - 5x$ pour $x \in [0\,;20]$. Sa fonction réciproque est :`, choix: [r`$p^{-1}(y) = \dfrac{100 - y}{5}$`, r`$p^{-1}(y) = \dfrac{y - 100}{5}$`, r`$p^{-1}(y) = 100 - \dfrac{y}{5}$`], bonne: 0,
      pourquoi: [r`$y = 100 - 5x \iff 5x = 100 - y$.`, r`Erreur de signe : $y = 100 - 5x$ donne $5x = 100 - y$, pas $y - 100$. Vérifie avec $y = 45$ : on doit trouver 11.`, r`Il faut diviser <b>tout</b> $100 - y$ par 5, y compris le 100 : $20 - \dfrac{y}{5}$.`],
      correction: [[r`On isole $x$ dans $y = 100 - 5x$.`, r`5x = 100 - y`], [r`On divise par 5.`, r`x = \dfrac{100 - y}{5} = 20 - 0{,}2\,y`]] },
    { id: 're6', notion: 'reciproque', enonce: r`TrotiGo : $p(x) = 14 - 0{,}2x$ sur $[0\,;50]$. La fonction $p$ est une bijection de $[0\,;50]$ dans :`, choix: [r`$[4\,;14]$`, r`$[0\,;14]$`, r`$[0\,;50]$`], bonne: 0,
      pourquoi: [r`$p$ est strictement décroissante, de $p(0) = 14$ à $p(50) = 4$.`, r`Le prix ne descend pas jusqu'à 0 sur cet intervalle : $p(50) = 4$. Les prix entre 0 et 4 n'ont pas d'antécédent.`, r`$[0\,;50]$ est l'ensemble de <b>départ</b> (les quantités). L'ensemble d'arrivée contient les prix : de $p(50) = 4$ à $p(0) = 14$.`] },
    { id: 're7', notion: 'reciproque', enonce: r`TrotiGo : $p(x) = 14 - 0{,}2x$. Sa fonction réciproque est :`, choix: [r`$p^{-1}(y) = 70 - 5y$`, r`$p^{-1}(y) = 5y - 70$`, r`$p^{-1}(y) = 2{,}8 - 0{,}2y$`], bonne: 0,
      pourquoi: [r`$0{,}2x = 14 - y$, donc $x = \dfrac{14 - y}{0{,}2} = 70 - 5y$.`, r`Erreur de signe : $y = 14 - 0{,}2x$ donne $0{,}2x = 14 - y$. Vérifie : pour $y = 10$ on doit trouver $x = 20$.`, r`Tu as multiplié par 0,2 au lieu de diviser. Diviser par 0,2 revient à multiplier par 5.`],
      correction: [[r`On isole $x$ dans $y = 14 - 0{,}2x$.`, r`0{,}2x = 14 - y`], [r`On divise par 0,2 (c'est multiplier par 5).`, r`x = \dfrac{14 - y}{0{,}2} = 70 - 5y`], [r`Vérification avec $y = 10$.`, r`p^{-1}(10) = 70 - 50 = 20 \;\checkmark`]] },
    { id: 're8', notion: 'reciproque', enonce: r`TrotiGo : $p(x)$ est le prix moyen (en €) pour $x$ centaines de locations. Que représente $p^{-1}(y)$ ?`, choix: ['le nombre de centaines de locations qui donne un prix moyen de y', 'le prix moyen pour y centaines de locations, comme p mais noté autrement', "l'inverse du prix, 1 divisé par p(y), d'où l'exposant −1"], bonne: 0,
      pourquoi: [r`$p^{-1}$ fait le chemin inverse : du prix vers la quantité.`, r`C'est ce que fait $p$, pas $p^{-1}$. La réciproque part d'un prix et renvoie une quantité.`, r`$p^{-1}$ n'est pas $\dfrac{1}{p}$ : c'est la fonction réciproque.`] },
    { id: 're9', notion: 'reciproque', enonce: r`Dans $\mathbb{R}$, l'équation $x^{2} = -4$ a pour ensemble de solutions :`, choix: [r`$\varnothing$ : aucun réel n'a un carré négatif`, r`$\{-2\,;2\}$ : les deux racines, au signe près`, r`$\{-2\}$, car $(-2)^{2}$ garde le signe moins`], bonne: 0,
      pourquoi: [r`Un carré est toujours positif ou nul : il ne peut pas valoir $-4$. Le cours donne deux solutions seulement pour $x^{2} = \alpha$ avec $\alpha > 0$.`, r`$2^{2} = 4$ et $(-2)^{2} = 4$ aussi : aucun des deux ne donne $-4$.`, r`$(-2)^{2} = +4$ : le carré d'un négatif est positif.`] },
    { id: 're10', notion: 'reciproque', enonce: r`La fonction $f(x) = x^2$ est une bijection :`, choix: [r`de $\mathbb{R}_+$ dans $\mathbb{R}_+$`, r`de $\mathbb{R}$ dans $\mathbb{R}$`, r`de $\mathbb{R}$ dans $\mathbb{R}_+$`], bonne: 0,
      pourquoi: [r`Tout $y \ge 0$ a un seul antécédent positif : $\sqrt{y}$.`, r`Les nombres négatifs n'ont pas d'antécédent (un carré est positif), et 4 en a deux.`, r`Chaque $y > 0$ a alors <b>deux</b> antécédents, $\sqrt{y}$ et $-\sqrt{y}$. Il faut aussi restreindre le départ à $\mathbb{R}_+$.`] },
    { id: 're11', notion: 'reciproque', enonce: r`$f$ est une bijection, et sa courbe passe par le point $(2\,;7)$. Alors la courbe de $f^{-1}$ passe par :`, choix: [r`le point $(7\,;2)$`, r`le point $\left(2\,;\dfrac{1}{7}\right)$`, r`le point $(-2\,;-7)$`], bonne: 0,
      pourquoi: [r`$f(2) = 7$, donc $f^{-1}(7) = 2$ : on échange abscisse et ordonnée (symétrie par rapport à la droite $y = x$).`, r`$\dfrac{1}{7}$ serait l'inverse $\dfrac{1}{f(2)}$. La réciproque n'est pas l'inverse : elle renvoie 7 vers 2.`, r`$(-2\,;-7)$ est le symétrique par rapport à l'origine (fonctions impaires). Pour la réciproque, c'est la symétrie par rapport à $y = x$.`] },
    { id: 're12', notion: 'reciproque', enonce: r`$A = \{1, 2, 3, 4, 5, 6\}$ et $B = \{a, b, c, d, e\}$. Peut-il exister une bijection de $A$ dans $B$ ?`, choix: [r`non : une bijection imposerait $\text{card}(A) = \text{card}(B)$, or $6 \neq 5$`, r`oui, si chaque élément de $B$ a au moins un antécédent`, r`oui, si chaque élément de $A$ a une image dans $B$`], bonne: 0,
      pourquoi: [r`Entre deux ensembles finis, une bijection n'existe que s'ils ont le même nombre d'éléments.`, r`« Au moins un » ne suffit pas : il faut <b>un et un seul</b>. Avec 6 éléments pour 5 images, deux éléments de $A$ auront forcément la même.`, r`Ça, c'est être une application. Une bijection demande en plus que chaque élément de $B$ ait un unique antécédent : impossible avec 6 éléments pour 5.`] },
    { id: 'reg1', notion: 'reciproque', gen: () => {
      const a = entier(2, 6), b = tirer([-9, -7, -5, -4, -3, -2, -1, 1, 2, 3, 4, 5, 7, 9]);
      return { enonce: r`L'application réciproque de $f(x) = ${poly(0, a, b)}$ est :`, choix: [r`$f^{-1}(y) = \dfrac{y ${signe(-b)}}{${a}}$`, r`$f^{-1}(y) = \dfrac{y ${signe(b)}}{${a}}$`, r`$f^{-1}(y) = \dfrac{y}{${a}} ${signe(-b)}$`], bonne: 0,
        pourquoi: [r`$y = ${poly(0, a, b)} \iff ${a}x = y ${signe(-b)}$, puis on divise par ${a}.`,
          r`Erreur de signe : pour défaire « $${signe(b)}$ », on fait l'opération contraire, « $${signe(-b)}$ ».`,
          r`Ordre des opérations : on fait « $${signe(-b)}$ » <b>d'abord</b>, puis on divise le tout par ${a}.`],
        correction: [[r`On écrit $y = f(x)$.`, r`y = ${poly(0, a, b)}`], [r`On isole le terme en $x$.`, r`${a}x = y ${signe(-b)}`], [r`On divise par ${a}.`, r`x = \dfrac{y ${signe(-b)}}{${a}}`]] };
    } },
    { id: 'reg2', notion: 'reciproque', gen: () => {
      const a = entier(2, 5), b = entier(1, 9), x0 = entier(1, 6), k = a * x0 + b;
      return { enonce: r`Soit $f(x) = ${a}x + ${b}$. Alors $f^{-1}(${k})$ vaut :`, choix: [`$${x0}$`, `$${a * k + b}$`, `$${frac(k - a * b, a)}$`], bonne: 0,
        pourquoi: [r`$f^{-1}(${k})$ est l'antécédent de ${k} : $${a}x + ${b} = ${k}$ donne $x = ${x0}$.`,
          r`Tu as calculé $f(${k})$. $f^{-1}(${k})$ est le nombre $x$ tel que $f(x) = ${k}$.`,
          r`Ordre des opérations : tu as divisé par ${a} avant de retirer ${b} ($\dfrac{${k}}{${a}} - ${b}$). Pour défaire « $\times ${a}$ puis $+\,${b}$ », on retire d'abord ${b}, puis on divise.`],
        correction: [[r`$f^{-1}(${k})$ est la solution de $f(x) = ${k}$.`, r`${a}x + ${b} = ${k}`], [r`On résout.`, r`${a}x = ${k - b} \iff x = ${x0}`]] };
    } },
    { id: 'reg3', notion: 'reciproque', gen: () => {
      const h = tirer([-6, -5, -4, -3, -2, -1, 1, 2, 3, 4, 5, 6]), k = entier(2, 9);
      return { enonce: r`Dans $\mathbb{R}$, l'équation $(x ${signe(-h)})^{2} = ${k * k}$ a pour ensemble de solutions :`, choix: [r`$\{${ens(h - k, h + k)}\}$`, r`$\{${fr(h + k)}\}$`, r`$\{${ens(-h - k, -h + k)}\}$`], bonne: 0,
        pourquoi: [r`$x ${signe(-h)} = ${k}$ ou $x ${signe(-h)} = -${k}$ : deux solutions, $${h + k}$ et $${h - k}$.`,
          r`Il manque la solution négative : $(-${k})^{2} = ${k * k}$ aussi, donc $x ${signe(-h)} = -${k}$ donne $x = ${h - k}$.`,
          r`Erreur de signe en isolant $x$ : $x ${signe(-h)} = ${k}$ donne $x = ${k} ${signe(h)}$.`],
        correction: [[r`Un carré vaut ${k * k} si le nombre vaut ${k} ou $-${k}$.`, r`x ${signe(-h)} = ${k} \quad \text{ou} \quad x ${signe(-h)} = -${k}`], [r`On isole $x$.`, r`x = ${h + k} \quad \text{ou} \quad x = ${h - k}`]] };
    } },

    // Variations, parité, valeur absolue
    { id: 'va1', notion: 'variations', enonce: r`Sur l'intervalle $[-3\,;1]$, la fonction $h(x) = x^{2}$ atteint son maximum :`, choix: [r`en $x = -3$, où elle vaut 9`, r`en $x = 1$, où elle vaut 1`, r`en $x = 0$, où elle vaut 0`], bonne: 0,
      pourquoi: [r`$h$ décroît sur $[-3\,;0]$ puis croît sur $[0\,;1]$. Les candidats sont les bords : $h(-3) = 9$ et $h(1) = 1$. Le plus grand est 9.`, r`Tu as supposé $h$ croissante, donc maximale à droite. Mais sur $[-3\,;0]$ elle décroît : $h(-3) = 9 > h(1)$.`, r`En $x = 0$, $h$ atteint son <b>minimum</b>, pas son maximum.`] },
    { id: 'va2', notion: 'variations', enonce: r`$f$ est strictement décroissante sur $[0\,;10]$, et $f(2) = 5$. Alors :`, choix: [r`$f(7) < 5$`, r`$f(7) > 5$`, r`on ne peut pas comparer $f(7)$ à 5 sans l'expression de $f$`], bonne: 0,
      pourquoi: [r`$2 < 7$ et $f$ est strictement décroissante, donc l'ordre s'inverse : $f(7) < f(2) = 5$.`, r`Une fonction décroissante <b>inverse</b> l'ordre : plus $x$ est grand, plus $f(x)$ est petit.`, r`La définition suffit : pour $x_1 < x_2$ dans l'intervalle, $f(x_1) > f(x_2)$. On l'applique à $x_1 = 2$ et $x_2 = 7$.`] },
    { id: 'va3', notion: 'variations', enonce: r`La fonction $f(x) = 2x^4 - x^2 + 7$ est :`, choix: ['paire', 'impaire', 'ni paire ni impaire'], bonne: 0,
      pourquoi: [r`$f(-x) = 2x^4 - x^2 + 7 = f(x)$ : que des puissances paires et une constante.`, r`Pour être impaire il faudrait $f(-x) = -f(x)$. Or $f(-1) = 8 = f(1)$.`, r`La constante 7 ne gêne pas : elle compte comme $7x^0$, exposant pair. On a bien $f(-x) = f(x)$.`] },
    { id: 'va4', notion: 'variations', enonce: r`La fonction $g(x) = x^3 - 7x$ est :`, choix: ['impaire', 'paire', 'ni paire ni impaire'], bonne: 0,
      pourquoi: [r`$g(-x) = -x^3 + 7x = -g(x)$ : que des puissances impaires.`, r`Pour être paire il faudrait $g(-x) = g(x)$. Or $g(1) = -6$ et $g(-1) = 6$.`, r`Les deux exposants (3 et 1) sont impairs : $g(-x) = -x^3 + 7x = -g(x)$.`] },
    { id: 'va5', notion: 'variations', enonce: r`La fonction $F(x) = \dfrac{x^3 + 8}{x^2 + 7}$ est :`, choix: ['ni paire ni impaire', 'paire', 'impaire'], bonne: 0,
      pourquoi: [r`$F(1) = \dfrac{9}{8}$ et $F(-1) = \dfrac{7}{8}$ : ni égaux, ni opposés.`, r`Il faudrait $F(-1) = F(1)$. Or $F(1) = \dfrac{9}{8}$ et $F(-1) = \dfrac{7}{8}$.`, r`Il faudrait $F(-1) = -F(1) = -\dfrac{9}{8}$. Or $F(-1) = \dfrac{7}{8}$ : le $+8$ du numérateur casse la symétrie.`] },
    { id: 'va6', notion: 'variations', enonce: r`$f$ est une fonction impaire définie sur $\mathbb{R}$, et $f(3) = 4$. Alors :`, choix: [r`$f(-3) = -4$`, r`$f(-3) = 4$`, r`$f(-4) = -3$`], bonne: 0,
      pourquoi: [r`Impaire : $f(-x) = -f(x)$, donc $f(-3) = -f(3) = -4$.`, r`C'est la propriété d'une fonction <b>paire</b> : $f(-x) = f(x)$.`, r`Tu as échangé $x$ et $f(x)$ : c'est l'idée de la réciproque. L'imparité porte sur $f(-3)$.`] },
    { id: 'va7', notion: 'variations', enonce: r`Pour tout réel $x < 2$, $|x - 2|$ est égal à :`, choix: [r`$2 - x$`, r`$x - 2$`, r`$-x - 2$`], bonne: 0,
      pourquoi: [r`Si $x < 2$, alors $x - 2 < 0$ : sa valeur absolue est son opposé, $-(x - 2) = 2 - x$.`, r`$x - 2$ est négatif quand $x < 2$ : une valeur absolue ne peut pas l'être. Exemple : $x = 0$ donne $|-2| = 2$, pas $-2$.`, r`Tu as pris l'opposé de $x$ seulement. C'est tout $x - 2$ qu'il faut changer de signe : $-(x - 2) = -x + 2$.`] },
    { id: 'va8', notion: 'variations', enonce: r`On prend $x = 3$ et $y = -5$. Que donne l'inégalité triangulaire ?`, choix: [r`$|x + y| = 2$, strictement plus petit que $|x| + |y| = 8$`, r`$|x + y| = |x| + |y| = 8$`, r`$|x + y| > |x| + |y|$, car $y$ est négatif`], bonne: 0,
      pourquoi: [r`$|3 + (-5)| = |-2| = 2$ et $|3| + |-5| = 8$ : on a bien $|x + y| \le |x| + |y|$, et ici l'inégalité est stricte.`, r`L'égalité n'a lieu que si $x$ et $y$ sont de même signe. Ici, 3 et $-5$ se compensent : $|x + y| = 2$.`, r`L'inégalité triangulaire est vraie pour tous réels : $|x + y|$ n'est jamais plus grand que $|x| + |y|$.`] },
    { id: 'va9', notion: 'variations', enonce: r`Une fonction $f$ a le tableau de variations suivant. $$\begin{array}{c|ccccccc} x & -4 & & -2 & & 2 & & 4 \\ \hline f(x) & -1 & \nearrow & 3 & \searrow & -1 & \nearrow & 3 \end{array}$$ Le minimum de $f$ sur $[-4\,;4]$ est :`, choix: [r`$-1$, atteint en $x = -4$ et en $x = 2$`, r`$-1$, atteint seulement en $x = 2$`, r`$-4$`], bonne: 0,
      pourquoi: [r`La plus petite valeur de la ligne $f(x)$ est $-1$, et elle apparaît deux fois : au bord gauche et en $x = 2$.`, r`N'oublie pas les bords de l'intervalle : $f(-4) = -1$ aussi.`, r`$-4$ est une valeur de $x$, pas de $f(x)$. Le minimum se lit sur la ligne du bas.`] },
    { id: 'va10', notion: 'variations', enonce: r`Une fonction $f$ a le tableau de variations suivant (les flèches indiquent une courbe sans saut). $$\begin{array}{c|ccccccc} x & -4 & & -2 & & 2 & & 4 \\ \hline f(x) & -1 & \nearrow & 3 & \searrow & -1 & \nearrow & 3 \end{array}$$ Combien d'antécédents le nombre $0$ a-t-il ?`, choix: ['3', '1', '2'], bonne: 0,
      pourquoi: [r`$f$ passe par 0 une fois sur chaque flèche : en montant de $-1$ à 3, en redescendant de 3 à $-1$, puis en remontant.`, r`Tu t'es arrêté à la première flèche. La courbe repasse par 0 en redescendant, puis en remontant.`, r`Il y a trois flèches, et 0 est compris entre $-1$ et 3 sur chacune : trois passages par 0.`] },
    { id: 'va11', notion: 'variations', enonce: r`$f$ est strictement croissante sur $\mathbb{R}$, et l'on sait que $f(a) < f(b)$. Alors :`, choix: [r`$a < b$`, r`$a > b$`, r`on ne peut rien dire de $a$ et $b$`], bonne: 0,
      pourquoi: [r`Si on avait $a \ge b$, la croissance stricte donnerait $f(a) \ge f(b)$. Donc $a < b$ : une fonction strictement croissante conserve l'ordre dans les deux sens.`, r`Ce serait le cas pour une fonction <b>décroissante</b>, qui inverse l'ordre.`, r`On peut conclure : avec $a \ge b$, on aurait $f(a) \ge f(b)$, ce qui contredit $f(a) < f(b)$.`] },
    { id: 'vag1', notion: 'variations', gen: () => {
      const type = entier(0, 2), a = entier(2, 5), b = entier(1, 9), s = tirer([1, -1]);
      const [m, n] = tirer([[[4, 2], [2, 0], [4, 0]], [[3, 1], [5, 3], [5, 1]], [[2, 1], [3, 0], [3, 2], [4, 1], [1, 0]]][type]);
      const x = e => (e === 0 ? '' : e === 1 ? 'x' : `x^{${e}}`);
      const expr = `${a}${x(m)} ${s > 0 ? '+' : '-'} ${n === 0 ? b : (b === 1 ? '' : b) + x(n)}`;
      const cst = n === 0 ? r` La constante compte comme un exposant pair ($x^0$).` : '';
      const expl = [r`Tous les exposants sont pairs, donc $f(-x) = f(x)$ : $f$ est paire.` + cst,
        r`Tous les exposants sont impairs, donc $f(-x) = -f(x)$ : $f$ est impaire.`,
        r`Le polynôme mélange un exposant pair et un exposant impair : $f(-x)$ n'est égal ni à $f(x)$ ni à $-f(x)$.` + cst][type];
      const debut = [r`Pour être paire, il faudrait que tous les exposants soient pairs. `, r`Pour être impaire, il faudrait que tous les exposants soient impairs. `, r`Regarde les exposants : ils ont tous la même parité. `];
      return { enonce: r`La fonction $f(x) = ${expr}$ est :`, choix: ['paire', 'impaire', 'ni paire ni impaire'], bonne: type,
        pourquoi: [0, 1, 2].map(i => (i === type ? expl : debut[i] + expl)) };
    } },
    { id: 'vag2', notion: 'variations', gen: () => {
      const a = tirer([-7, -5, -4, -3, -2, -1, 1, 2, 3, 4, 5, 7, 8]), b = entier(1, 8);
      return { enonce: r`L'ensemble des réels $x$ tels que $|x ${signe(-a)}| \le ${b}$ est :`, choix: [r`$[${a - b}\,;${a + b}]$`, r`$]-\infty\,;${a + b}]$`, r`$[${-a - b}\,;${-a + b}]$`], bonne: 0,
        pourquoi: [r`$|x ${signe(-a)}| \le ${b}$ veut dire $-${b} \le x ${signe(-a)} \le ${b}$, donc $${a - b} \le x \le ${a + b}$.`,
          r`Tu as oublié la borne du bas : pour $x = ${a - b - 5}$, $|x ${signe(-a)}| = ${b + 5} > ${b}$. La valeur absolue limite l'écart dans les deux sens.`,
          r`Erreur de signe : $|x ${signe(-a)}|$ est l'écart entre $x$ et $${a}$. L'intervalle est centré sur $${a}$, pas sur $${-a}$.`],
        correction: [[r`Une valeur absolue inférieure à ${b} : encadrement.`, r`-${b} \le x ${signe(-a)} \le ${b}`], [r`On ajoute $${a}$ partout.`, r`${a - b} \le x \le ${a + b}`]] };
    } },

    // Fonctions linéaires et affines
    { id: 'af1', notion: 'affine', enonce: r`La fonction $f(x) = \dfrac{3 - 2x}{4}$ est affine, avec :`, choix: [r`une pente $-\dfrac{1}{2}$ et une ordonnée à l'origine $\dfrac{3}{4}$`, r`une pente $-2$ et une ordonnée à l'origine $3$`, r`une pente $\dfrac{3}{4}$ et une ordonnée à l'origine $-\dfrac{1}{2}$`], bonne: 0,
      pourquoi: [r`$f(x) = \dfrac{3}{4} - \dfrac{2}{4}x = -\dfrac{1}{2}x + \dfrac{3}{4}$.`, r`Tu as oublié de diviser par 4 : chaque terme du numérateur est divisé.`, r`Pente et ordonnée à l'origine inversées : la pente est le nombre qui multiplie $x$.`],
      correction: [[r`On sépare la fraction.`, r`f(x) = \dfrac{3}{4} - \dfrac{2x}{4}`], [r`Forme $ax + b$.`, r`f(x) = -\dfrac{1}{2}\,x + \dfrac{3}{4}`]] },
    { id: 'af2', notion: 'affine', enonce: r`$f$ est une fonction affine telle que $f(2) = 5$ et $f(6) = -3$. Alors $f$ est :`, choix: [r`strictement décroissante, d'ordonnée à l'origine $9$`, r`strictement décroissante, d'ordonnée à l'origine $5$`, r`strictement croissante, de pente $2$`], bonne: 0,
      pourquoi: [r`Pente $a = \dfrac{-3 - 5}{6 - 2} = -2 < 0$, puis $b = f(2) - 2a = 5 + 4 = 9$.`, r`5 est $f(2)$, pas $f(0)$. L'ordonnée à l'origine est la valeur en $x = 0$ : $5 - 2 \times (-2) = 9$.`, r`Erreur de signe : $f$ passe de 5 à $-3$ quand $x$ augmente, elle descend. $a = \dfrac{-3 - 5}{4} = -2$.`],
      correction: [[r`Pente.`, r`a = \dfrac{f(6) - f(2)}{6 - 2} = \dfrac{-8}{4} = -2`], [r`Ordonnée à l'origine, avec $f(2) = 2a + b$.`, r`5 = -4 + b \iff b = 9`]] },
    { id: 'af3', notion: 'affine', enonce: r`$f$ est une fonction <b>linéaire</b> telle que $f(4) = 10$. Alors $f(-6)$ vaut :`, choix: [r`$-15$`, r`$0$`, r`$-2{,}4$`], bonne: 0,
      pourquoi: [r`Linéaire : $f(x) = ax$ avec $a = \dfrac{10}{4} = 2{,}5$. Donc $f(-6) = -15$.`, r`Tu as pris $f(x) = x + 6$. Une fonction linéaire s'écrit $ax$ : sa droite passe par $(0\,;0)$, ce qui n'est pas le cas de $x + 6$.`, r`Fraction inversée : $a = \dfrac{f(4)}{4} = 2{,}5$, pas $\dfrac{4}{10}$.`],
      correction: [[r`Coefficient de la fonction linéaire.`, r`a = \dfrac{f(4)}{4} = 2{,}5`], [r`On calcule.`, r`f(-6) = 2{,}5 \times (-6) = -15`]] },
    { id: 'af4', notion: 'affine', enonce: r`Parmi ces fonctions, laquelle est <b>linéaire</b> ?`, choix: [r`$f(x) = 2(x + 1) - 2$`, r`$f(x) = 2(x + 1)$`, r`$f(x) = (2x)^{2}$`], bonne: 0,
      pourquoi: [r`$2(x + 1) - 2 = 2x$ : c'est bien de la forme $ax$.`, r`$2(x + 1) = 2x + 2$ : affine, mais pas linéaire, car $f(0) = 2 \neq 0$.`, r`$(2x)^{2} = 4x^{2}$ : ce n'est pas une fonction affine, c'est un monôme de degré 2.`] },
    { id: 'af5', notion: 'affine', enonce: r`Dans le modèle keynésien $C = 0{,}75\,Y + 400$, quelle part d'un euro de revenu <b>supplémentaire</b> est épargnée ?`, choix: ['25 centimes, quel que soit le revenu', '75 centimes', 'cela dépend du niveau de revenu, à cause des 400 €'], bonne: 0,
      pourquoi: [r`La propension marginale à consommer est $c = 0{,}75$ : un euro de plus fait consommer 75 centimes de plus, le reste (25 centimes) est épargné.`, r`0,75 € est la part <b>consommée</b> de l'euro supplémentaire.`, r`Les 400 € ne bougent pas quand le revenu change : ils n'interviennent pas dans l'effet d'un euro de plus. Seule la pente compte.`] },
    { id: 'af6', notion: 'affine', enonce: r`Un économiste propose le modèle $C = 1{,}2\,Y + 100$. Ce modèle :`, choix: [r`contredit la loi de Keynes : la consommation augmenterait plus vite que le revenu`, r`est un modèle keynésien valide, car sa pente est positive`, r`contredit la loi de Keynes, car $C_0$ devrait être nul`], bonne: 0,
      pourquoi: [r`Keynes suppose $0 < c < 1$. Avec $c = 1{,}2$, chaque euro de revenu en plus ferait consommer 1,20 € de plus.`, r`Une pente positive ne suffit pas : il faut aussi $c < 1$.`, r`$C_0$, la consommation quand le revenu est nul, est justement positif dans le modèle. C'est la pente qui pose problème.`] },
    { id: 'af7', notion: 'affine', enonce: r`Le prix unitaire est $p(x) = 100 - 5x$ (en €), avec $x$ en milliers d'unités. Quand la production passe de 8 à 12 milliers d'unités, le prix baisse :`, choix: ['de 20 €, soit environ 33 %', 'de 20 €, soit 20 %', 'de 20 €, soit 50 %'], bonne: 0,
      pourquoi: [r`$p(8) = 60$ et $p(12) = 40$ : $-20$ €, rapporté au prix de départ, $\dfrac{20}{60} \approx 33\,\%$.`, r`20 € n'est pas 20 % : un pourcentage se calcule par rapport au prix de départ, 60 €.`, r`Tu as divisé par le prix d'arrivée (40 €). Une évolution se rapporte à la valeur de <b>départ</b>.`],
      correction: [[r`Prix avant et après.`, r`p(8) = 60 \qquad p(12) = 40`], [r`Taux d'évolution.`, r`\dfrac{40 - 60}{60} \approx -33\,\%`]] },
    { id: 'af8', notion: 'affine', enonce: r`Le prix unitaire est $p(x) = 100 - 5x$ (en €), où $x$ est la production en <b>milliers</b> d'unités, toute vendue. Quand le prix est de 45 €, la recette vaut :`, choix: ['495 000 €', '495 €', '1 305 000 €'], bonne: 0,
      pourquoi: [r`$100 - 5x = 45$ donne $x = 11$ milliers d'unités. Recette : $11\,000 \times 45 = 495\,000$ €.`, r`$x = 11$ compte des <b>milliers</b> d'unités : on vend 11 000 unités, pas 11.`, r`Erreur de signe : $100 - 5x = 45$ donne $5x = 55$, pas $145$. Tu as obtenu $x = 29$.`],
      correction: [[r`Quantité pour un prix de 45 €.`, r`100 - 5x = 45 \iff x = 11`], [r`Recette = quantité × prix.`, r`11\,000 \times 45 = 495\,000`]] },
    { id: 'af9', notion: 'affine', enonce: r`TrotiGo : le prix moyen d'une location est $p(x) = 14 - 0{,}2x$ (en €), où $x$ est le nombre de <b>centaines</b> de locations par semaine. Pour 2 000 locations par semaine, le prix moyen est :`, choix: ['10 €', '13,60 €', '−386 €'], bonne: 0,
      pourquoi: [r`2 000 locations, c'est $x = 20$ centaines : $p(20) = 14 - 4 = 10$.`, r`Tu as pris $x = 2$. Or 2 000 locations font 20 centaines, pas 2.`, r`Tu as pris $x = 2\,000$. Or $x$ compte des centaines : $x = 20$. Un prix négatif doit t'alerter.`] },
    { id: 'af10', notion: 'affine', enonce: r`TrotiGo : $p(x) = 14 - 0{,}2x$ (en €), avec $x$ en centaines de locations. La pente $-0{,}2$ signifie que chaque centaine de locations supplémentaire :`, choix: ['fait baisser le prix moyen de 0,20 €', 'fait baisser le prix moyen de 20 %', 'fait baisser le prix moyen de 14 €'], bonne: 0,
      pourquoi: [r`Quand $x$ augmente de 1, $p(x)$ varie de la pente : $-0{,}2$ €.`, r`La pente est une variation en euros, pas en pourcentage : $-0{,}2$ €, soit 20 centimes.`, r`14 est l'ordonnée à l'origine, le prix pour $x = 0$. La variation par unité de $x$ est la pente.`] },
    { id: 'afg1', notion: 'affine', gen: () => {
      let a, b, c, d, v;
      do { a = tirer([-3, -2, -1, 1, 2, 3, 4]); c = tirer([-3, -2, -1, 1, 2, 3, 5]); b = entier(-9, 9); d = entier(-9, 9); v = [(d - b) / (a - c), (b - d) / (a - c), (d - b) / (a + c)]; }
      while (a === c || a + c === 0 || b === d || v.some((x, i) => v.some((z, j) => i < j && Math.abs(x - z) < 1e-9)));
      return { enonce: r`Les droites des fonctions $f(x) = ${poly(0, a, b)}$ et $g(x) = ${poly(0, c, d)}$ se coupent au point d'abscisse :`, choix: [`$x = ${frac(d - b, a - c)}$`, `$x = ${frac(b - d, a - c)}$`, `$x = ${frac(d - b, a + c)}$`], bonne: 0,
        pourquoi: [r`$f(x) = g(x) \iff ${poly(0, a - c, 0)} = ${d - b}$, donc $x = ${frac(d - b, a - c)}$.`,
          r`Erreur de signe en passant les constantes de l'autre côté : on obtient $${poly(0, a - c, 0)} = ${d} - ${par(b)} = ${d - b}$.`,
          r`Erreur de signe sur les $x$ : $${poly(0, a, 0)} - ${par(c)}x$ fait $${poly(0, a - c, 0)}$, pas $${poly(0, a + c, 0)}$.`],
        correction: [[r`Les droites se coupent quand $f(x) = g(x)$.`, r`${poly(0, a, b)} = ${poly(0, c, d)}`], [r`On regroupe les $x$ d'un côté, les nombres de l'autre.`, r`${poly(0, a - c, 0)} = ${d - b}`], [r`On divise.`, r`x = ${frac(d - b, a - c)}`]] };
    } },
    { id: 'afg2', notion: 'affine', gen: () => {
      let A, B, x, P;
      do { A = tirer([60, 80, 100, 120]); B = tirer([2, 4, 5]); x = entier(2, 15); P = A - B * x; } while (P < 10);
      const x2 = (A + P) / B;
      return { enonce: r`Le prix unitaire est $p(x) = ${A} - ${B}x$ (en €), où $x$ est la production en <b>milliers</b> d'unités, toute vendue. Quand le prix est de ${P} €, la recette vaut :`,
        choix: [`${nb(x * P * 1000)} €`, `${nb(x * P)} €`, `${nb(x2 * P * 1000)} €`], bonne: 0,
        pourquoi: [r`$${A} - ${B}x = ${P}$ donne $x = ${x}$ milliers d'unités. Recette : $${fr(x * 1000)} \times ${P} = ${fr(x * P * 1000)}$ €.`,
          r`$x = ${x}$ compte des <b>milliers</b> d'unités : on vend ${nb(x * 1000)} unités, pas ${x}.`,
          r`Erreur de signe : $${A} - ${B}x = ${P}$ donne $${B}x = ${A - P}$, pas $${A + P}$.`],
        correction: [[r`Quantité pour un prix de ${P} €.`, r`${A} - ${B}x = ${P} \iff x = ${x}`], [r`Recette = quantité × prix.`, r`${fr(x * 1000)} \times ${P} = ${fr(x * P * 1000)}`]] };
    } },
    { id: 'afg3', notion: 'affine', gen: () => {
      let c, dY, C0, v;
      do { c = tirer([0.6, 0.7, 0.75, 0.8, 0.9]); dY = tirer([100, 200, 400, 1000]); C0 = tirer([20, 50, 100]); v = [(1 - c) * dY, c * dY, (1 - c) * dY - C0].map(x => Math.round(x * 100) / 100); } while (new Set(v).size < 3);
      return { enonce: r`Dans une économie, $C = ${fr(c)}\,Y + ${C0}$, et l'épargne est $S = Y - C$. Si le revenu $Y$ augmente de ${dY}, l'épargne varie de :`, choix: v.map(x => `$${fr(x)}$`), bonne: 0,
        pourquoi: [r`La consommation augmente de $${fr(c)} \times ${dY} = ${fr(c * dY)}$ ; l'épargne prend le reste : $${dY} - ${fr(c * dY)} = ${fr(v[0])}$.`,
          r`C'est la hausse de la <b>consommation</b>. L'épargne reçoit la part non consommée : $(1 - ${fr(c)}) \times ${dY}$.`,
          r`Tu as retiré les ${C0} une deuxième fois. $C_0$ est fixe : il ne varie pas quand le revenu augmente, il disparaît dans la variation.`],
        correction: [[r`Épargne en fonction du revenu.`, r`S = Y - (${fr(c)}\,Y + ${C0}) = ${fr(1 - c)}\,Y - ${C0}`], [r`Variation : seule la pente compte.`, r`\Delta S = ${fr(1 - c)} \times ${dY} = ${fr(v[0])}`]] };
    } },

    // Polynômes et racines
    { id: 'po1', notion: 'polynomes', enonce: r`Le polynôme $f(x) = (2x^{2} - 1)(3 - x^{3}) + 2x^{5}$ est de degré :`, choix: ['$3$', '$5$', '$6$'], bonne: 0,
      pourquoi: [r`En développant, $-2x^{5}$ apparaît, puis s'annule avec $+2x^{5}$ : $f(x) = x^{3} + 6x^{2} - 3$.`, r`Le terme en $x^{5}$ s'annule : $2x^{2} \times (-x^{3}) = -2x^{5}$, et on ajoute $2x^{5}$. Il faut développer avant de conclure.`, r`Dans un produit, les degrés s'<b>additionnent</b> ($2 + 3 = 5$), ils ne se multiplient pas. Et ici le terme de degré 5 disparaît.`],
      correction: [[r`On développe le produit.`, r`(2x^{2} - 1)(3 - x^{3}) = 6x^{2} - 2x^{5} - 3 + x^{3}`], [r`On ajoute $2x^{5}$.`, r`f(x) = x^{3} + 6x^{2} - 3`]] },
    { id: 'po2', notion: 'polynomes', enonce: r`Soient $f(x) = 3x^{2} + 2x + 1$ et $g(x) = 3x^{2} - 5$, deux polynômes de degré 2. Le polynôme $f - g$ est de degré :`, choix: ['$1$', '$2$', '$0$'], bonne: 0,
      pourquoi: [r`$(f - g)(x) = 2x + 6$ : les termes en $x^{2}$ s'annulent.`, r`Le degré d'une différence peut baisser : $3x^{2} - 3x^{2} = 0$.`, r`Il reste le terme $2x$ : $f - g = 2x + 6$, de degré 1.`],
      correction: [[r`On soustrait terme à terme.`, r`(3x^{2} + 2x + 1) - (3x^{2} - 5) = 2x + 6`]] },
    { id: 'po3', notion: 'polynomes', enonce: r`Le produit $(x - 2)(x^{2} + 2x + 4)$ est égal à :`, choix: [r`$x^{3} - 8$`, r`$x^{3} + 8$`, r`$x^{3} + 4x^{2} + 8x - 8$`], bonne: 0,
      pourquoi: [r`$x^{3} + 2x^{2} + 4x - 2x^{2} - 4x - 8$ : les termes du milieu s'annulent.`, r`Erreur de signe sur la constante : $(-2) \times 4 = -8$.`, r`Tu as oublié le signe moins du $-2$ en multipliant $x^{2}$ et $2x$ : il donne $-2x^{2} - 4x$, qui annule $+2x^{2} + 4x$.`],
      correction: [[r`On distribue $x$, puis $-2$.`, r`x^{3} + 2x^{2} + 4x - 2x^{2} - 4x - 8`], [r`On réduit.`, r`x^{3} - 8`]] },
    { id: 'po4', notion: 'polynomes', enonce: r`Le polynôme $Q(x) = 2x^{2} - 2x - 12$ a pour racines $-2$ et $3$. Il se factorise en :`, choix: [r`$2(x + 2)(x - 3)$`, r`$(x + 2)(x - 3)$`, r`$2(x - 2)(x + 3)$`], bonne: 0,
      pourquoi: [r`Racine $a$ : facteur $(x - a)$. Donc $(x + 2)(x - 3) = x^{2} - x - 6$, et il faut le coefficient 2 pour retrouver $2x^{2}$.`, r`Il manque le coefficient dominant : $(x + 2)(x - 3) = x^{2} - x - 6$, c'est la moitié de $Q$.`, r`Signes inversés : la racine $-2$ donne le facteur $(x - (-2)) = (x + 2)$.`],
      correction: [[r`Racines $-2$ et $3$, coefficient de $x^{2}$ égal à 2.`, r`Q(x) = 2\,(x + 2)(x - 3)`], [r`Vérification.`, r`2\,(x^{2} - x - 6) = 2x^{2} - 2x - 12`]] },
    { id: 'po5', notion: 'polynomes', enonce: r`Un polynôme $f$ de degré 2, de coefficient dominant 3, a pour racines $4$ et $-1$. Alors $f(0)$ vaut :`, choix: ['$-12$', '$-4$', '$12$'], bonne: 0,
      pourquoi: [r`$f(x) = 3(x - 4)(x + 1)$, donc $f(0) = 3 \times (-4) \times 1 = -12$.`, r`Tu as oublié le coefficient dominant 3 : $f(x) = 3(x - 4)(x + 1)$.`, r`Erreur de signe : les facteurs sont $(x - 4)$ et $(x + 1)$, qui valent $-4$ et $1$ en $x = 0$.`],
      correction: [[r`Une racine $a$ donne un facteur $(x - a)$.`, r`f(x) = 3\,(x - 4)(x + 1)`], [r`On remplace $x$ par 0.`, r`f(0) = 3 \times (-4) \times 1 = -12`]] },
    { id: 'po6', notion: 'polynomes', enonce: r`Les racines de $f(x) = 2x^{2} - x - 6$ sont :`, choix: [r`$-\dfrac{3}{2}$ et $2$`, r`$-2$ et $\dfrac{3}{2}$`, r`$-3$ et $4$`], bonne: 0,
      pourquoi: [r`$\Delta = 1 + 48 = 49$, puis $x = \dfrac{1 \pm 7}{4}$ : $2$ et $-\dfrac{3}{2}$.`, r`Erreur de signe : $-b = +1$, donc $x = \dfrac{1 \pm 7}{4}$, et non $\dfrac{-1 \pm 7}{4}$.`, r`Tu as divisé par 2 au lieu de $2a = 4$.`],
      correction: [[r`Discriminant.`, r`\Delta = (-1)^{2} - 4 \times 2 \times (-6) = 49`], [r`Racines.`, r`x = \dfrac{1 \pm 7}{4} \;:\; x_1 = -\dfrac{3}{2}, \quad x_2 = 2`]] },
    { id: 'po7', notion: 'polynomes', enonce: r`Le discriminant de $g(x) = -3x^{2} + 2x + 1$ vaut :`, choix: ['$16$', '$-8$', '$4$'], bonne: 0,
      pourquoi: [r`$\Delta = 2^{2} - 4 \times (-3) \times 1 = 4 + 12 = 16$.`, r`Erreur de signe : $a = -3$, donc $-4ac = -4 \times (-3) \times 1 = +12$.`, r`4 est $\sqrt{\Delta}$, pas $\Delta$.`],
      correction: [[r`On identifie $a = -3$, $b = 2$, $c = 1$.`, r`\Delta = b^{2} - 4ac = 4 - 4 \times (-3) \times 1 = 16`]] },
    { id: 'po8', notion: 'polynomes', enonce: r`Pour quelle valeur de $m$ le polynôme $x^{2} + 6x + m$ a-t-il une <b>unique</b> racine ?`, choix: [r`$m = 9$`, r`$m = 36$`, r`$m = 3$`], bonne: 0,
      pourquoi: [r`Une seule racine quand $\Delta = 0$ : $36 - 4m = 0$, donc $m = 9$. On retrouve $(x + 3)^{2}$.`, r`Tu as oublié le facteur 4 : $\Delta = 36 - 4m$, pas $36 - m$.`, r`3 est la racine double (au signe près), pas la valeur de $m$ : $x^{2} + 6x + 9 = (x + 3)^{2}$.`],
      correction: [[r`Discriminant en fonction de $m$.`, r`\Delta = 6^{2} - 4 \times 1 \times m = 36 - 4m`], [r`Une seule racine quand $\Delta = 0$.`, r`36 - 4m = 0 \iff m = 9`]] },
    { id: 'po9', notion: 'polynomes', enonce: r`Combien de racines réelles le polynôme $f(x) = 2x^{2} - 3x + 5$ a-t-il ?`, choix: ['aucune', 'deux', 'une seule'], bonne: 0,
      pourquoi: [r`$\Delta = 9 - 40 = -31 < 0$ : aucune racine réelle.`, r`Erreur de signe : $-4ac = -4 \times 2 \times 5 = -40$, donc $\Delta = 9 - 40 < 0$, pas $9 + 40$.`, r`Une seule racine demande $\Delta = 0$. Ici $\Delta = -31$.`],
      correction: [[r`Discriminant.`, r`\Delta = (-3)^{2} - 4 \times 2 \times 5 = -31 < 0`]] },
    { id: 'po10', notion: 'polynomes', enonce: r`Soient $f(x) = x^{2} + 1$ et $g(x) = x$. Laquelle de ces fonctions est un polynôme ?`, choix: [r`$f \times g$`, r`$\dfrac{f}{g}$`, r`$\sqrt{f}$`], bonne: 0,
      pourquoi: [r`$(f \times g)(x) = x^{3} + x$ : le produit de deux polynômes est un polynôme.`, r`$\dfrac{f}{g}(x) = x + \dfrac{1}{x}$ : le terme $\dfrac{1}{x}$ n'est pas un monôme, et la fonction n'est pas définie en 0.`, r`$\sqrt{x^{2} + 1}$ n'est pas une somme de monômes $a\,x^{k}$ : ce n'est pas un polynôme.`] },
    { id: 'pog1', notion: 'polynomes', gen: () => {
      let a, b, c, v; do { a = tirer([1, 2, 3, -1, -2]); b = tirer([-7, -6, -5, -4, -3, -2, 2, 3, 4, 5, 6, 7]); c = tirer([-6, -5, -4, -3, -2, -1, 1, 2, 3, 4, 5, 6]); v = [b * b - 4 * a * c, b * b + 4 * a * c, b - 4 * a * c]; } while (new Set(v).size < 3);
      return { enonce: r`Le discriminant de $f(x) = ${poly(a, b, c)}$ vaut :`, choix: v.map(n => `$${n}$`), bonne: 0,
        pourquoi: [r`$\Delta = b^2 - 4ac$ avec $a = ${a}$, $b = ${b}$, $c = ${c}$.`,
          r`Erreur de signe sur $-4ac$ : $-4 \times ${par(a)} \times ${par(c)} = ${-4 * a * c}$.`,
          r`Tu as oublié le carré : c'est $b^2 = ${par(b)}^2 = ${b * b}$, pas $b = ${b}$.`],
        correction: [[r`On repère les coefficients.`, r`a = ${a} \qquad b = ${b} \qquad c = ${c}`], [r`On applique la formule, avec des parenthèses autour des négatifs.`, r`\Delta = ${par(b)}^2 - 4 \times ${par(a)} \times ${par(c)} = ${b * b} ${signe(-4 * a * c)} = ${v[0]}`]] };
    } },
    { id: 'pog2', notion: 'polynomes', gen: () => {
      let r1, r2; do { r1 = entier(-6, 6); r2 = entier(-6, 6); } while (r1 >= r2 || !r1 || !r2 || r1 + r2 === 0);
      const S = r1 + r2, P = r1 * r2, d = r2 - r1;
      return { enonce: r`Les racines de $f(x) = ${poly(1, -S, P)}$ sont :`, choix: [`$${r1}$ et $${r2}$`, `$${-r2}$ et $${-r1}$`, `$${2 * r1}$ et $${2 * r2}$`], bonne: 0,
        pourquoi: [r`$\Delta = ${d * d}$, $\sqrt{\Delta} = ${d}$, puis $x = \dfrac{${S} \pm ${d}}{2}$.`,
          r`Erreur de signe sur $-b$ : ici $b = ${-S}$, donc $-b = ${S}$.`,
          r`Tu as oublié de diviser par $2a = 2$.`],
        correction: [[r`$a = 1$, $b = ${-S}$, $c = ${P}$.`, r`\Delta = ${par(-S)}^2 - 4 \times 1 \times ${par(P)} = ${S * S} ${signe(-4 * P)} = ${d * d}`], [r`$\sqrt{${d * d}} = ${d}$ et $-b = ${S}$.`, r`x_1 = \dfrac{${S} - ${d}}{2} = ${r1} \qquad x_2 = \dfrac{${S} + ${d}}{2} = ${r2}`]] };
    } },
    { id: 'pog3', notion: 'polynomes', gen: () => {
      const type = entier(0, 2), a = tirer([1, 2, -1]);
      let A = a, B, C;
      if (type === 0) { let r1, r2; do { r1 = entier(-4, 4); r2 = entier(-4, 4); } while (r1 === r2); B = -a * (r1 + r2); C = a * r1 * r2; }
      else if (type === 1) { const t = tirer([-4, -3, -2, -1, 1, 2, 3, 4]); B = -2 * a * t; C = a * t * t; }
      else { const h = entier(-3, 3), k = entier(1, 5); B = -2 * a * h; C = a * (h * h + k); }
      const D = B * B - 4 * A * C;
      const expl = r`$\Delta = ${par(B)}^2 - 4 \times ${par(A)} \times ${par(C)} = ${D}$` + [r` est strictement positif : deux racines.`, r` : une seule racine, $-\dfrac{b}{2a}$.`, r` est strictement négatif : aucune racine réelle.`][type];
      const debut = [r`Deux racines, ce serait pour $\Delta > 0$. Ici `, r`Une seule racine, ce serait pour $\Delta = 0$. Ici `, r`Aucune racine, ce serait pour $\Delta < 0$. Ici `];
      return { enonce: r`Combien de racines réelles le polynôme $f(x) = ${poly(A, B, C)}$ a-t-il ?`, choix: ['deux', 'une seule', 'aucune'], bonne: type,
        pourquoi: [0, 1, 2].map(i => (i === type ? expl : debut[i] + expl)),
        correction: [[r`On calcule le discriminant.`, r`\Delta = ${par(B)}^2 - 4 \times ${par(A)} \times ${par(C)} = ${D}`], [[r`$\Delta > 0$ : deux racines réelles distinctes.`, r`$\Delta = 0$ : une unique racine.`, r`$\Delta < 0$ : aucune racine réelle.`][type], '']] };
    } },

    // Signe du second degré
    { id: 'si1', notion: 'signe', enonce: r`L'ensemble des solutions de $-2x^{2} + 2x + 12 \ge 0$ est :`, choix: [r`$[-2\,;3]$`, r`$]-\infty\,;-2] \cup [3\,;+\infty[$`, r`$[-3\,;2]$`], bonne: 0,
      pourquoi: [r`Racines $-2$ et $3$ ; $a = -2 < 0$ : $f(x)$ est du signe opposé à $a$, donc positif, <b>entre</b> les racines.`, r`Tu as raisonné comme si $a > 0$. Ici $a = -2$ : à l'extérieur des racines, $f(x)$ est négatif.`, r`Erreur de signe sur les racines : $\Delta = 100$, $x = \dfrac{-2 \pm 10}{-4}$ donne $-2$ et $3$.`],
      correction: [[r`Discriminant et racines.`, r`\Delta = 4 + 96 = 100 \qquad x = \dfrac{-2 \pm 10}{-4} \;:\; -2 \text{ et } 3`], [r`$a = -2 < 0$ : positif entre les racines.`, r`S = [-2\,;3]`]] },
    { id: 'si2', notion: 'signe', enonce: r`Pour quelles valeurs de $m$ le polynôme $x^{2} + 4x + m$ est-il strictement positif pour tout réel $x$ ?`, choix: [r`$m > 4$`, r`$m < 4$`, r`$m > 16$`], bonne: 0,
      pourquoi: [r`$a = 1 > 0$ : il faut aucune racine, donc $\Delta = 16 - 4m < 0$, soit $m > 4$.`, r`Sens de l'inégalité : pour $m = 0$, $x^{2} + 4x$ s'annule en 0. Il faut $16 - 4m < 0$, donc $m > 4$.`, r`Tu as oublié le facteur 4 : $\Delta = 16 - 4m$, pas $16 - m$.`],
      correction: [[r`$a = 1 > 0$ : $f(x) > 0$ partout s'il n'y a aucune racine.`, r`\Delta = 16 - 4m < 0`], [r`On résout.`, r`m > 4`]] },
    { id: 'si3', notion: 'signe', enonce: r`L'ensemble des solutions de $x^{2} - 6x + 9 > 0$ est :`, choix: [r`$\mathbb{R} \setminus \{3\}$`, r`$\mathbb{R}$`, r`$]3\,;+\infty[$`], bonne: 0,
      pourquoi: [r`$\Delta = 0$ : $x^{2} - 6x + 9 = (x - 3)^{2}$, du signe de $a > 0$ partout, sauf en 3 où il vaut 0.`, r`En $x = 3$, on obtient $0$, qui n'est pas $> 0$ : il faut retirer 3.`, r`Pour $x = 0$, on obtient $9 > 0$ : les $x$ plus petits que 3 conviennent aussi.`],
      correction: [[r`Discriminant nul.`, r`\Delta = 36 - 36 = 0 \qquad x^{2} - 6x + 9 = (x - 3)^{2}`], [r`Un carré est positif, nul seulement en 3.`, r`S = \mathbb{R} \setminus \{3\}`]] },
    { id: 'si4', notion: 'signe', enonce: r`$f(x) = ax^{2} + bx + c$ avec $a < 0$, et l'on sait que $f(1) = 0$ et $f(5) = 0$. Alors $f(3)$ est :`, choix: ['strictement positif', 'strictement négatif', 'impossible à connaître sans $b$ et $c$'], bonne: 0,
      pourquoi: [r`1 et 5 sont les racines, et 3 est entre elles : $f(3)$ est du signe <b>opposé</b> à $a$, donc positif.`, r`Le signe de $a$ vaut à l'extérieur des racines. Entre elles, c'est le signe opposé.`, r`Le signe se déduit des racines et du signe de $a$, sans connaître $b$ et $c$.`] },
    { id: 'si5', notion: 'signe', enonce: r`L'ensemble des solutions de l'inéquation $x^{2} < 4x$ est :`, choix: [r`$]0\,;4[$`, r`$]-\infty\,;4[$`, r`$]-\infty\,;0[ \;\cup\; ]4\,;+\infty[$`], bonne: 0,
      pourquoi: [r`$x^{2} - 4x < 0$ : racines 0 et 4, $a = 1 > 0$, donc négatif entre les racines.`, r`Tu as divisé par $x$, sans savoir son signe. Pour $x = -1$ : $1 < -4$ est faux.`, r`C'est là que $x^{2} - 4x$ est <b>positif</b>. On veut $x^{2} - 4x < 0$.`],
      correction: [[r`On passe tout du même côté.`, r`x^{2} - 4x < 0 \iff x(x - 4) < 0`], [r`Racines 0 et 4, $a > 0$ : négatif entre les racines.`, r`S = \;]0\,;4[`]] },
    { id: 'si6', notion: 'signe', enonce: r`La parabole de $f(x) = ax^{2} + bx + c$ est tournée vers le bas et coupe l'axe des abscisses en $-1$ et $5$. Alors :`, choix: [r`$f$ atteint son maximum en $x = 2$`, r`$f$ atteint son minimum en $x = 2$`, r`$f$ atteint son maximum en $x = 3$`], bonne: 0,
      pourquoi: [r`Tournée vers le bas ($a < 0$) : un maximum, au milieu des racines, $\dfrac{-1 + 5}{2} = 2$.`, r`Une parabole tournée vers le bas a un sommet en haut : c'est un maximum.`, r`Tu as calculé $\dfrac{5 - (-1)}{2} = 3$, la demi-distance entre les racines. Le sommet est au milieu : $\dfrac{-1 + 5}{2} = 2$.`] },
    { id: 'si7', notion: 'signe', enonce: r`TrotiGo : le bénéfice est $B(x) = -0{,}25x^2 + 10x - 75$. Sa forme canonique est :`, choix: [r`$25 - 0{,}25(x - 20)^2$`, r`$-75 - 0{,}25(x - 20)^2$`, r`$25 - 0{,}25(x + 20)^2$`], bonne: 0,
      pourquoi: [r`En développant : $25 - 0{,}25(x^2 - 40x + 400) = -0{,}25x^2 + 10x - 75$.`, r`Le nombre devant n'est pas $c = -75$ mais $\beta = B(20) = 25$. En développant ta réponse, le terme constant serait $-175$.`, r`Erreur de signe : $\alpha = -\dfrac{b}{2a} = 20$, donc on écrit $(x - 20)$. Avec $(x + 20)^2$, le terme en $x$ serait $-10x$.`],
      correction: [[r`Abscisse du sommet.`, r`\alpha = -\dfrac{b}{2a} = -\dfrac{10}{-0{,}5} = 20`], [r`Hauteur du sommet.`, r`\beta = B(20) = -100 + 200 - 75 = 25`], [r`Forme canonique $a(x - \alpha)^2 + \beta$.`, r`B(x) = -0{,}25(x - 20)^2 + 25`]] },
    { id: 'si8', notion: 'signe', enonce: r`Soit $f(x) = 2(x - 3)^2 + 5$. Alors $f$ admet :`, choix: [r`un minimum égal à $5$, atteint en $x = 3$`, r`un maximum égal à $5$, atteint en $x = 3$`, r`un minimum égal à $5$, atteint en $x = -3$`], bonne: 0,
      pourquoi: [r`$2(x-3)^2 \ge 0$ : on ajoute toujours quelque chose à 5, et rien du tout quand $x = 3$.`, r`$a = 2 > 0$ : la parabole est tournée vers le haut, le sommet est un minimum.`, r`$(x - 3)^2$ s'annule pour $x = 3$, pas $-3$.`] },
    { id: 'si9', notion: 'signe', enonce: r`TrotiGo : $B(x) = 25 - 0{,}25(x - 20)^2$, en centaines d'euros, pour $x$ centaines de locations. Le bénéfice hebdomadaire maximal est :`, choix: ['2 500 €, pour 2 000 locations', '25 €, pour 20 locations', '2 000 €, pour 2 500 locations'], bonne: 0,
      pourquoi: [r`Maximum $\beta = 25$ centaines d'euros, atteint en $\alpha = 20$ centaines de locations.`, r`Les nombres sont bons mais pas les unités : $B$ est en centaines d'euros et $x$ en centaines de locations.`, r`Tu as échangé les deux : 20 est la valeur de $x$ (les locations), 25 la valeur de $B$ (le bénéfice).`] },
    { id: 'si10', notion: 'signe', enonce: r`Un polynôme $f$ de degré 2 n'a aucune racine réelle, et $f(0) = -3$. Alors :`, choix: [r`$f(x) < 0$ pour tout réel $x$`, r`$f(x) > 0$ pour tout réel $x$`, r`on ne peut pas conclure sans connaître $a$`], bonne: 0,
      pourquoi: [r`Sans racine, $f(x)$ garde le même signe partout. Comme $f(0) = -3 < 0$, ce signe est négatif.`, r`$f(0) = -3$ est négatif : le signe constant de $f$ est donc négatif, pas positif.`, r`Pas besoin de $a$ : un seul point suffit, puisque le signe ne change jamais. On en déduit d'ailleurs $a < 0$.`] },
    { id: 'sig1', notion: 'signe', gen: () => {
      let r1, r2; do { r1 = entier(-6, 6); r2 = entier(-6, 6); } while (r1 >= r2 || !r1 || !r2 || r1 + r2 === 0);
      const a = tirer([1, -1]), sens = tirer(['>', '<']), S = r1 + r2, P = r1 * r2;
      const dedans = (u, w) => r`$]${u}\,;${w}[$`, dehors = (u, w) => r`$]-\infty\,;${u}[ \;\cup\; ]${w}\,;+\infty[$`;
      const entre = (sens === '>') === (a < 0), bonne = entre ? 0 : 1;
      return { enonce: r`L'ensemble des solutions de l'inéquation $${poly(a, -a * S, a * P)} ${sens} 0$ est :`,
        choix: [dedans(r1, r2), dehors(r1, r2), entre ? dedans(-r2, -r1) : dehors(-r2, -r1)], bonne,
        pourquoi: [entre ? r`Racines $${r1}$ et $${r2}$, $a = ${a}$ : entre les racines, le polynôme est du signe opposé à $a$.` : r`Entre les racines, le polynôme est du signe opposé à $a = ${a}$, donc ${a > 0 ? 'négatif' : 'positif'} : c'est le contraire de ce qu'on cherche.`,
          entre ? r`À l'extérieur des racines, le polynôme est du signe de $a = ${a}$, donc ${a > 0 ? 'positif' : 'négatif'} : c'est le contraire de ce qu'on cherche.` : r`Racines $${r1}$ et $${r2}$, $a = ${a}$ : à l'extérieur des racines, le polynôme est du signe de $a$.`,
          r`Erreur de signe sur les racines : ce sont $${r1}$ et $${r2}$. Vérifie en remplaçant $x$ par $${r1}$ : on doit trouver 0.`],
        correction: [[r`On calcule le discriminant.`, r`\Delta = ${par(-a * S)}^2 - 4 \times ${par(a)} \times ${par(a * P)} = ${(r2 - r1) ** 2}`], [r`Les racines.`, r`x = ${r1} \quad\text{ou}\quad x = ${r2}`],
          [r`$a = ${a}$ : le polynôme est ${a > 0 ? 'négatif' : 'positif'} entre les racines, ${a > 0 ? 'positif' : 'négatif'} à l'extérieur.`, entre ? r`]${r1}\,;${r2}[` : r`]-\infty\,;${r1}[ \;\cup\; ]${r2}\,;+\infty[`]] };
    } },
    { id: 'sig2', notion: 'signe', gen: () => {
      const a = entier(1, 3), x0 = tirer([-4, -3, -2, -1, 1, 2, 3, 4]), b = -2 * a * x0, c = tirer([-9, -7, -5, -3, -2, -1, 1, 2, 3, 4, 5, 6, 8, 10, 12]), m = c - a * x0 * x0;
      return { enonce: r`La fonction $f(x) = ${poly(a, b, c)}$ admet un minimum. Il vaut :`, choix: [`$${m}$`, `$${a * x0 * x0 + 2 * a * x0 * x0 + c}$`, `$${c}$`], bonne: 0,
        pourquoi: [r`$a = ${a} > 0$ : minimum en $x = -\dfrac{b}{2a} = ${x0}$, et $f(${x0}) = ${m}$.`,
          r`Erreur de signe : le minimum est atteint en $x = -\dfrac{b}{2a} = ${x0}$, pas en $${-x0}$. Tu as calculé $f(${-x0})$.`,
          r`C'est $f(0)$, la valeur en $x = 0$. Le minimum est atteint au sommet, en $x = ${x0}$.`],
        correction: [[r`Abscisse du sommet.`, r`x_0 = -\dfrac{b}{2a} = -\dfrac{${b}}{${2 * a}} = ${x0}`], [r`Valeur du minimum.`, r`f(${x0}) = ${a === 1 ? '' : a + ' \\times '}${par(x0)}^{2} ${signe(b)} \times ${par(x0)} ${signe(c)} = ${m}`]] };
    } },
    { id: 'sig3', notion: 'signe', gen: () => {
      let k, c, M;
      do { k = entier(3, 9); c = entier(5, 40); M = k * k - c; } while (M <= 0 || M === k);
      return { enonce: r`Le bénéfice d'une entreprise est $B(x) = ${poly(-1, 2 * k, -c)}$ (en k€) pour $x$ centaines d'unités. Le bénéfice maximal vaut :`, choix: [`$${M}$ k€`, `$${-c}$ k€`, `$${k}$ k€`], bonne: 0,
        pourquoi: [r`$a = -1 < 0$ : maximum en $x = \dfrac{${2 * k}}{2} = ${k}$, et $B(${k}) = ${-k * k} + ${2 * k * k} - ${c} = ${M}$.`,
          r`Tu as calculé $B(${2 * k})$ en oubliant de diviser par $2a$ : le sommet est en $x = -\dfrac{b}{2a} = ${k}$.`,
          r`${k} est l'abscisse du sommet (la production qui maximise), pas la valeur du bénéfice. Il faut calculer $B(${k})$.`],
        correction: [[r`Abscisse du sommet.`, r`x_0 = -\dfrac{${2 * k}}{2 \times (-1)} = ${k}`], [r`Bénéfice maximal.`, r`B(${k}) = -${k * k} + ${2 * k * k} - ${c} = ${M}`]] };
    } },

    // Coût, recette, bénéfice
    { id: 'ec1', notion: 'economie', source: 'prof', num: 206, enonce: r`Le coût moyen $M(x) = \dfrac{1\,000}{x} + 20$ n'est pas défini pour :`, choix: [r`$x = -20$`, r`$x = 0$`, r`$x = 20$`], bonne: 1,
      pourquoi: [r`$M(-20) = -50 + 20$ se calcule sans problème. C'est le dénominateur $x$ qui ne doit pas valoir 0.`, r`On ne peut pas diviser par 0.`, r`$M(20) = 50 + 20 = 70$. Le 20 est ajouté, il n'est pas au dénominateur.`] },
    { id: 'ec2', notion: 'economie', enonce: r`Le coût total est $C(x) = 2x^{2} + 10x + 200$. Pour quelle(s) production(s) le coût moyen $\dfrac{C(x)}{x}$ vaut-il 60 ?`, choix: [r`$x = 5$ ou $x = 20$`, r`$x = 20$ seulement`, 'aucune'], bonne: 0,
      pourquoi: [r`$2x + 10 + \dfrac{200}{x} = 60$ donne $x^{2} - 25x + 100 = 0$ : $\Delta = 225$, $x = 5$ ou $x = 20$.`, r`$x = 5$ convient aussi : $\dfrac{C(5)}{5} = \dfrac{300}{5} = 60$. L'équation du second degré a deux racines.`, r`Tu as résolu $C(x) = 60$, le coût <b>total</b>. On cherche le coût <b>moyen</b> $\dfrac{C(x)}{x} = 60$.`],
      correction: [[r`On écrit l'équation, puis on multiplie par $x > 0$.`, r`\dfrac{2x^{2} + 10x + 200}{x} = 60 \iff 2x^{2} - 50x + 200 = 0`], [r`On divise par 2 et on résout.`, r`x^{2} - 25x + 100 = 0 \qquad \Delta = 225 \qquad x = \dfrac{25 \pm 15}{2}`], [r`Deux solutions.`, r`x = 5 \quad \text{ou} \quad x = 20`]] },
    { id: 'ec3', notion: 'economie', enonce: r`Une entreprise produit $x$ <b>centaines</b> d'objets ; son coût total $C(x)$ est en <b>centaines d'euros</b>, et $M(x) = \dfrac{C(x)}{x}$. On trouve $M(10) = 55$. Cela signifie :`, choix: ['pour 1 000 objets, chaque objet coûte en moyenne 55 €', 'pour 10 objets, chaque objet coûte en moyenne 5 500 €', 'pour 1 000 objets, le coût total est de 5 500 €'], bonne: 0,
      pourquoi: [r`$x = 10$ centaines, soit 1 000 objets. $M$ divise des centaines d'euros par des centaines d'objets : les centaines se simplifient, $M$ est en € par objet.`, r`$x = 10$ compte des <b>centaines</b> : 1 000 objets. Et le quotient de centaines par centaines donne des euros par objet, pas des centaines d'euros.`, r`55 est un coût <b>moyen</b>, par objet. Le coût total vaut $C(10) = 10 \times 55 = 550$ centaines d'euros, soit 55 000 €.`] },
    { id: 'ec4', notion: 'economie', enonce: r`Le coût moyen est $M(x) = 0{,}5x + 20 + \dfrac{300}{x}$. Parmi ces trois productions, laquelle donne le coût moyen le plus bas ?`, choix: [r`$x = 25$`, r`$x = 20$`, r`$x = 30$`], bonne: 0,
      pourquoi: [r`$M(25) = 12{,}5 + 20 + 12 = 44{,}5$, contre $M(20) = M(30) = 45$.`, r`$M(20) = 10 + 20 + 15 = 45$ : un peu plus que $M(25) = 44{,}5$.`, r`$M(30) = 15 + 20 + 10 = 45$ : un peu plus que $M(25) = 44{,}5$. Le coût moyen baisse puis remonte.`],
      correction: [[r`On calcule les trois valeurs.`, r`M(20) = 45 \qquad M(25) = 44{,}5 \qquad M(30) = 45`], [r`On compare.`, r`M(25) < M(20) = M(30)`]] },
    { id: 'ec5', notion: 'economie', enonce: r`Une firme a un coût fixe de 500 € et un coût variable de 4 € par unité. Pour 200 unités, son coût moyen vaut :`, choix: ['6,50 €', '4 €', '1 300 €'], bonne: 0,
      pourquoi: [r`$C(200) = 500 + 4 \times 200 = 1\,300$ €, réparti sur 200 unités : $\dfrac{1\,300}{200} = 6{,}50$ €.`, r`Tu as oublié le coût fixe : il se répartit aussi sur les unités, $\dfrac{500}{200} = 2{,}50$ € de plus par unité.`, r`1 300 € est le coût <b>total</b>. Le coût moyen le divise par le nombre d'unités.`],
      correction: [[r`Coût total.`, r`C(200) = 500 + 4 \times 200 = 1\,300`], [r`Coût moyen.`, r`CM(200) = \dfrac{1\,300}{200} = 6{,}5`]] },
    { id: 'ec6', notion: 'economie', enonce: r`Le coût moyen d'une firme est $CM(x) = 8 + \dfrac{200}{x}$. Son coût total est :`, choix: [r`$C(x) = 8x + 200$`, r`$C(x) = 8 + 200x$`, r`$C(x) = 8x + \dfrac{200}{x}$`], bonne: 0,
      pourquoi: [r`$C(x) = x \times CM(x) = 8x + 200$ : coût fixe 200, coût variable $8x$.`, r`Tu as échangé les rôles : $x \times \dfrac{200}{x} = 200$ et $x \times 8 = 8x$.`, r`Il faut multiplier <b>chaque</b> terme par $x$ : $x \times \dfrac{200}{x} = 200$.`],
      correction: [[r`Le coût moyen est $\dfrac{C(x)}{x}$, donc $C(x) = x \times CM(x)$.`, r`C(x) = x\left(8 + \dfrac{200}{x}\right) = 8x + 200`]] },
    { id: 'ec7', notion: 'economie', enonce: r`Une entreprise vend des objets 100 € pièce. Fabriquer $q$ objets coûte $C(q) = 0{,}1q^2 + 50q + 4\,000$. Le profit est :`, choix: [r`$\Pi(q) = -0{,}1q^2 + 50q - 4\,000$`, r`$\Pi(q) = -0{,}1q^2 + 50q + 4\,000$`, r`$\Pi(q) = 0{,}1q^2 + 150q + 4\,000$`], bonne: 0,
      pourquoi: [r`$100q - (0{,}1q^2 + 50q + 4\,000)$ : le moins s'applique aux trois termes.`, r`Le signe moins s'applique aussi au coût fixe : $-4\,000$.`, r`Tu as additionné la recette et le coût. Le profit est la recette <b>moins</b> le coût.`] },
    { id: 'ec8', notion: 'economie', enonce: r`Le profit d'une entreprise est $\Pi(q) = -0{,}1q^2 + 50q - 4\,000$. Il est nul pour :`, choix: [r`$q = 100$ ou $q = 400$`, r`$q = 10$ ou $q = 40$`, r`$q = 80$ seulement`], bonne: 0,
      pourquoi: [r`$\Delta = 900$, puis $q = \dfrac{-50 \pm 30}{-0{,}2}$.`, r`Erreur de virgule : tu as divisé par $-2$ au lieu de $2a = -0{,}2$.`, r`Tu as oublié le terme $-0{,}1q^2$ et résolu $50q - 4\,000 = 0$. C'est un polynôme de degré 2 : il faut le discriminant.`],
      correction: [[r`$a = -0{,}1$, $b = 50$, $c = -4\,000$.`, r`\Delta = 2\,500 - 1\,600 = 900 \qquad \sqrt{\Delta} = 30`], [r`Deux racines.`, r`\dfrac{-50 + 30}{-0{,}2} = 100 \qquad \dfrac{-50 - 30}{-0{,}2} = 400`]] },
    { id: 'ec9', notion: 'economie', enonce: r`Le profit $\Pi(q) = -0{,}1q^2 + 50q - 4\,000$ s'annule pour $q = 100$ et $q = 400$. Il est strictement positif pour :`, choix: [r`$100 < q < 400$`, r`$q < 100$ ou $q > 400$`, r`$q > 100$`], bonne: 0,
      pourquoi: [r`$a = -0{,}1 < 0$ : signe opposé à $a$, donc positif, entre les racines.`, r`À l'extérieur des racines, $\Pi$ est du signe de $a$, donc négatif. Vérifie : $\Pi(0) = -4\,000$.`, r`Au-delà de 400 le profit redevient négatif : $\Pi(500) = -4\,000$.`] },
    { id: 'ec10', notion: 'economie', enonce: r`TrotiGo : pour $x$ centaines de locations, le prix moyen est $p(x) = 14 - 0{,}2x$ (en €). Le chiffre d'affaires, en centaines d'euros, est :`, choix: [r`$R(x) = 14x - 0{,}2x^2$`, r`$R(x) = 14x - 0{,}2x$`, r`$R(x) = 14 - 0{,}2x$`], bonne: 0,
      pourquoi: [r`$R(x) = x \times p(x)$ : $x$ multiplie les deux termes.`, r`$x$ multiplie aussi le second terme : $x \times 0{,}2x = 0{,}2x^2$.`, r`C'est le prix d'<b>une</b> location. La recette est le prix multiplié par la quantité.`] },
    { id: 'ec11', notion: 'economie', enonce: r`TrotiGo : $R(x) = 14x - 0{,}2x^2$ et $C(x) = 0{,}05x^2 + 4x + 75$. Le bénéfice $B(x) = R(x) - C(x)$ est :`, choix: [r`$-0{,}25x^2 + 10x - 75$`, r`$-0{,}15x^2 + 10x - 75$`, r`$-0{,}25x^2 + 10x + 75$`], bonne: 0,
      pourquoi: [r`$-0{,}2 - 0{,}05 = -0{,}25$, $14 - 4 = 10$, et $-75$.`, r`Le moins s'applique à $0{,}05x^2$ : $-0{,}2x^2 - 0{,}05x^2 = -0{,}25x^2$, pas $-0{,}15x^2$.`, r`Le moins s'applique aussi au coût fixe : $-75$.`],
      correction: [[r`On soustrait le coût, entre parenthèses.`, r`B(x) = 14x - 0{,}2x^2 - (0{,}05x^2 + 4x + 75)`], [r`On distribue le moins et on regroupe.`, r`B(x) = -0{,}25x^2 + 10x - 75`]] },
    { id: 'ec12', notion: 'economie', enonce: r`TrotiGo : le bénéfice hebdomadaire, en <b>centaines d'euros</b>, est $B(x) = -0{,}25x^2 + 10x - 75$. Que signifie $B(0) = -75$ ?`, choix: ['sans aucune location, TrotiGo perd 7 500 € par semaine (ses coûts fixes)', 'sans aucune location, TrotiGo perd 75 € par semaine', 'TrotiGo doit faire 75 locations pour être rentable'], bonne: 0,
      pourquoi: [r`$-75$ centaines d'euros, soit $-7\,500$ € : il reste les coûts fixes à payer.`, r`Attention à l'unité : $B$ est en centaines d'euros. $75 \times 100 = 7\,500$ €.`, r`$B(0)$ est un montant d'argent, pas un nombre de locations. Le seuil de rentabilité se trouve en résolvant $B(x) = 0$.`] },
    { id: 'ec13', notion: 'economie', enonce: r`TrotiGo : $B(x) = -0{,}25x^2 + 10x - 75$ s'annule pour $x = 10$ et $x = 30$ ($x$ en centaines de locations). L'activité est rentable :`, choix: ['entre 1 000 et 3 000 locations par semaine', 'entre 10 et 30 locations par semaine', 'au-delà de 3 000 locations par semaine'], bonne: 0,
      pourquoi: [r`$a < 0$ : $B$ est positif entre les racines, soit pour $10 < x < 30$ centaines.`, r`$x$ compte des centaines : 10 et 30 correspondent à 1 000 et 3 000 locations.`, r`Au-delà de $x = 30$, $B$ est du signe de $a = -0{,}25$, donc négatif : $B(40) = -75$.`] },
    { id: 'ec14', notion: 'economie', enonce: r`TrotiGo : $R(x) = 14x - 0{,}2x^2$ (en centaines d'euros). Quand le volume passe de $x = 15$ à $x = 30$, le chiffre d'affaires :`, choix: ['passe de 165 à 240 : il ne double pas', 'passe de 165 à 330 : il double', 'passe de 210 à 420 : il double'], bonne: 0,
      pourquoi: [r`$R(15) = 210 - 45 = 165$ et $R(30) = 420 - 180 = 240$. Le prix baisse quand le volume monte.`, r`$R$ n'est pas linéaire : doubler $x$ ne double pas $R(x)$. $R(30) = 420 - 180 = 240$.`, r`Tu as oublié le terme $-0{,}2x^2$ : $R(15) = 210 - 45$ et $R(30) = 420 - 180$.`] },
    { id: 'ecg1', notion: 'economie', gen: () => {
      let F, v, d, N, e;
      do { F = tirer([1000, 1200, 1500, 2000, 3000]); v = tirer([2, 3, 4, 5]); d = tirer([3, 6, 7, 9]); N = Math.floor(F / d + 1e-9) + 1; e = Math.floor(F / (v + d) + 1e-9) + 1; } while (new Set([N, N - 1, e]).size < 3);
      const P = v + d, x = F / d;
      return { enonce: r`Une entreprise a un coût fixe de ${nb(F)} € et un coût variable de ${v} € par unité : $C(x) = ${fr(F)} + ${v}x$. À partir de combien d'unités le coût moyen passe-t-il strictement sous ${P} € ?`,
        choix: [`${nb(N)} unités`, `${nb(N - 1)} unités`, `${nb(e)} unités`], bonne: 0,
        pourquoi: [r`$\dfrac{${fr(F)}}{x} + ${v} < ${P} \iff \dfrac{${fr(F)}}{x} < ${d} \iff x > ${fr(x)}$ : le premier entier est ${nb(N)}.`,
          r`Pour ${nb(N - 1)} unités, le coût moyen vaut $\dfrac{${fr(F)}}{${N - 1}} + ${v} ${egal(F / (N - 1) + v)} ${fr(F / (N - 1) + v)}$ : il n'est pas encore strictement sous ${P} €. Il faut l'entier suivant.`,
          r`Tu as oublié le coût variable : tu as résolu $\dfrac{${fr(F)}}{x} < ${P}$. Or chaque unité coûte déjà ${v} € : il ne reste que ${d} € pour couvrir le coût fixe.`],
        correction: [[r`Coût moyen.`, r`CM(x) = \dfrac{${fr(F)}}{x} + ${v}`], [r`On résout $CM(x) < ${P}$, avec $x > 0$.`, r`\dfrac{${fr(F)}}{x} < ${d} \iff x > \dfrac{${fr(F)}}{${d}} ${egal(x)} ${fr(x)}`], [r`Premier entier qui convient.`, r`x = ${N}`]] };
    } },
    { id: 'ecg2', notion: 'economie', gen: () => {
      let P, v, F; do { P = tirer([20, 25, 40, 50, 80, 100]); v = tirer([5, 10, 15, 20, 25, 30, 40, 50, 60]); F = tirer([600, 1200, 2400, 3000, 6000, 12000]); } while (v >= P || F % (P - v) || F % P || F % v || P - v === v);
      return { enonce: r`Une entreprise vend un produit ${P} € pièce. Produire $q$ unités coûte $C(q) = ${v}q + ${fr(F)}$ (en €). Le seuil de rentabilité est atteint pour :`, choix: [`$q = ${fr(F / (P - v))}$`, `$q = ${fr(F / P)}$`, `$q = ${fr(F / v)}$`], bonne: 0,
        pourquoi: [r`$B(q) = ${P}q - (${v}q + ${fr(F)}) = ${P - v}q - ${fr(F)}$, nul pour $q = \dfrac{${fr(F)}}{${P - v}}$.`,
          r`Tu as oublié le coût variable : chaque unité vendue ${P} € coûte ${v} € à produire, elle ne rapporte donc que ${P - v} €.`,
          r`Tu as divisé le coût fixe par le coût variable unitaire. Il faut le diviser par ce que rapporte chaque unité : $${P} - ${v} = ${P - v}$ €.`],
        correction: [[r`Recette et bénéfice.`, r`R(q) = ${P}q \qquad B(q) = ${P}q - (${v}q + ${fr(F)}) = ${P - v}q - ${fr(F)}`], [r`Seuil de rentabilité : $B(q) = 0$.`, r`${P - v}q = ${fr(F)} \iff q = ${fr(F / (P - v))}`]] };
    } },
    { id: 'ecg3', notion: 'economie', gen: () => {
      const [q1, q2] = tirer([[100, 400], [200, 300], [100, 300], [200, 600], [300, 600], [50, 200], [150, 300]]), v = tirer([20, 30, 50]);
      const S = q1 + q2, m = S / 10, F = q1 * q2 / 10, P = v + m, D = m * m - .4 * F, rac = (q2 - q1) / 10;
      return { enonce: r`Une entreprise vend des objets ${P} € pièce. Fabriquer $q$ objets coûte $C(q) = 0{,}1q^2 + ${v}q + ${fr(F)}$ (en €). Le profit est strictement positif :`,
        choix: [`pour $q$ entre ${q1} et ${q2}`, `dès que $q$ dépasse ${fr(F / m)}`, `pour $q$ entre ${fr(q1 / 10)} et ${fr(q2 / 10)}`], bonne: 0,
        pourquoi: [r`$\Pi(q) = -0{,}1q^2 + ${fr(m)}q - ${fr(F)}$ a pour racines ${q1} et ${q2}, et il est positif entre elles car $a < 0$.`,
          r`Tu as oublié le terme $0{,}1q^2$ du coût et résolu $${fr(m)}q - ${fr(F)} = 0$. Le profit est un polynôme de degré 2 : il redevient négatif quand $q$ est grand.`,
          r`Erreur de virgule : tu as divisé par $-2$ au lieu de $2a = -0{,}2$ dans la formule des racines.`],
        correction: [[r`Profit : recette moins coût.`, r`\Pi(q) = ${P}q - (0{,}1q^2 + ${v}q + ${fr(F)}) = -0{,}1q^2 + ${fr(m)}q - ${fr(F)}`],
          [r`Discriminant, avec $a = -0{,}1$, $b = ${fr(m)}$, $c = -${fr(F)}$.`, r`\Delta = ${fr(m)}^2 - 4 \times (-0{,}1) \times (-${fr(F)}) = ${fr(m * m)} - ${fr(.4 * F)} = ${fr(D)}`],
          [r`Racines, avec $\sqrt{\Delta} = ${fr(rac)}$ et $2a = -0{,}2$.`, r`\dfrac{-${fr(m)} + ${fr(rac)}}{-0{,}2} = ${q1} \qquad \dfrac{-${fr(m)} - ${fr(rac)}}{-0{,}2} = ${q2}`],
          [r`$a < 0$ : le profit est positif entre les racines.`, r`\Pi(q) > 0 \iff ${q1} < q < ${q2}`]] };
    } },

    // Lecture graphique (Lab 2, exercice 2) : questions posées directement sur une courbe
    { id: 'gr1', notion: 'variations', visuel: courbeLueA, enonce: r`Voici la courbe d'une fonction $f$ définie sur $[-2\,;6]$. Combien de solutions l'équation $f(x) = -5$ a-t-elle ?`, choix: [r`deux : $x = -2$ et $x = 6$`, 'aucune', 'une seule'], bonne: 0,
      pourquoi: [r`La courbe commence en $(-2\,;-5)$ et finit en $(6\,;-5)$ : les deux bords de l'intervalle sont des solutions.`, r`La courbe atteint $-5$ à ses deux extrémités. Comme $-2$ et $6$ font partie de $[-2\,;6]$, ce sont des solutions.`, r`Regarde les deux bords : $f(-2) = -5$ et $f(6) = -5$. La courbe est symétrique autour de son sommet en $x = 2$.`] },
    { id: 'gr2', notion: 'variations', visuel: courbeLueA, enonce: r`Voici la courbe d'une fonction $f$ définie sur $[-2\,;6]$. Les antécédents de $1$ par $f$ sont :`, choix: ['$0$ et $4$', '$2{,}5$', '$4$ seulement'], bonne: 0,
      pourquoi: [r`On trace l'horizontale $y = 1$ : elle coupe la courbe en $x = 0$ et en $x = 4$.`,
        r`2,5 est l'<b>image</b> de 1 : $f(1) = 2{,}5$. Les antécédents de 1 sont les $x$ dont l'image vaut 1 : on part de la hauteur 1 sur l'axe vertical.`,
        r`L'horizontale $y = 1$ coupe la courbe deux fois : en $x = 4$, mais aussi en $x = 0$.`] },
    { id: 'gr3', notion: 'variations', visuel: courbeLueA, enonce: r`Voici la courbe d'une fonction $f$ définie sur $[-2\,;6]$. La fonction $f$ est croissante sur :`, choix: [r`$[-2\,;2]$`, r`$[-5\,;3]$`, r`$[2\,;6]$`], bonne: 0,
      pourquoi: [r`La courbe monte de $x = -2$ jusqu'à son sommet en $x = 2$.`,
        r`Tu as lu les valeurs sur l'axe vertical (de $-5$ à $3$). Un intervalle de croissance se donne avec des valeurs de $x$, sur l'axe horizontal.`,
        r`Sur $[2\,;6]$ la courbe descend : $f$ y est décroissante.`] },
    { id: 'gr4', notion: 'variations', visuel: courbeLueA, enonce: r`Voici la courbe d'une fonction $f$ définie sur $[-2\,;6]$. Le maximum de $f$ est :`, choix: [r`$3$, atteint en $x = 2$`, r`$2$, atteint en $x = 3$`, r`$6$`], bonne: 0,
      pourquoi: [r`Le point le plus haut de la courbe est $(2\,;3)$ : le maximum est la hauteur, 3, et il est atteint en $x = 2$.`,
        r`Tu as inversé les deux coordonnées. Le maximum est une <b>valeur</b> de $f$ (une hauteur) : 3. Il est atteint en $x = 2$.`,
        r`6 est la plus grande valeur de $x$, pas la plus grande valeur de $f(x)$. Le maximum se lit sur l'axe vertical.`] },
    { id: 'gr5', notion: 'variations', visuel: courbeLueA, enonce: r`Voici la courbe d'une fonction $f$ définie sur $[-2\,;6]$. L'ensemble des solutions de $f(x) \ge 1$ est :`, choix: [r`$[0\,;4]$`, r`$[-2\,;0] \cup [4\,;6]$`, r`$[2\,;6]$`], bonne: 0,
      pourquoi: [r`La courbe est au-dessus de la droite $y = 1$ (ou dessus) entre $x = 0$ et $x = 4$.`,
        r`C'est l'inverse : sur ces deux intervalles la courbe est <b>en dessous</b> de $y = 1$. Ce sont les solutions de $f(x) \le 1$.`,
        r`Sur $[4\,;6]$ la courbe passe sous la hauteur 1, et tu as oublié $[0\,;2]$ où elle est au-dessus.`] },
    { id: 'gr6', notion: 'variations', visuel: courbeLueA, enonce: r`Voici la courbe d'une fonction $f$ définie sur $[-2\,;6]$. L'ensemble des valeurs prises par $f$ (son image) est :`, choix: [r`$[-5\,;3]$`, r`$[-2\,;6]$`, r`$[1\,;3]$`], bonne: 0,
      pourquoi: [r`La courbe descend jusqu'à $-5$ (aux deux extrémités) et monte jusqu'à 3 : toutes les hauteurs entre les deux sont atteintes.`,
        r`$[-2\,;6]$ est l'ensemble de définition, lu sur l'axe horizontal. L'image se lit sur l'axe vertical.`,
        r`La courbe descend bien plus bas que 1 : elle atteint $-5$ en $x = -2$ et en $x = 6$.`] },
    { id: 'gr7', notion: 'variations', visuel: courbeLueB, enonce: r`Voici la courbe d'une fonction $g$ définie sur $[-4\,;4]$. L'équation $g(x) = 0$ a :`, choix: ['trois solutions', 'une seule solution', 'deux solutions'], bonne: 0,
      pourquoi: [r`La courbe coupe l'axe horizontal trois fois : une fois avant $-2$, une fois entre 0 et 2, une fois après 2.`,
        r`Compte tous les points où la courbe traverse l'axe horizontal : il y en a trois, pas un.`,
        r`Il y a un troisième point de rencontre avec l'axe horizontal : la courbe le traverse à chaque changement de signe.`] },
    { id: 'gr8', notion: 'variations', visuel: courbeLueB, enonce: r`Voici la courbe d'une fonction $g$ définie sur $[-4\,;4]$. Le nombre $3$ a :`, choix: ['deux antécédents', 'un seul antécédent', 'trois antécédents'], bonne: 0,
      pourquoi: [r`L'horizontale $y = 3$ touche la courbe en $x = -2$ (le sommet) et en $x = 4$ (l'extrémité).`,
        r`Il y en a un second : la courbe remonte jusqu'à la hauteur 3 à son extrémité droite, en $x = 4$.`,
        r`L'horizontale $y = 3$ ne rencontre la courbe qu'en deux points : le sommet en $x = -2$ et l'extrémité en $x = 4$.`] },

    // Questions de cours (ajout du 2 décembre) : définitions, énoncés et conditions de validité, sans calcul
    // Image, antécédent, domaine
    { id: 'qc1', notion: 'domaine', enonce: r`D'après la définition du cours, une fonction $f$ de $A$ dans $B$ associe à chaque élément de $A$ :`, choix: [r`au plus un élément de $B$`, r`exactement un élément de $B$`, r`au moins un élément de $B$`], bonne: 0,
      pourquoi: [r`Définition 2.1 : au plus un, c'est-à-dire un seul ou aucun. Les éléments qui ont une image forment le domaine de définition.`,
        r`« Exactement un » est le cas particulier d'une <b>application</b> ($D_f = A$). Une fonction peut laisser des éléments sans image : $\dfrac{1}{x}$ n'en donne pas à 0.`,
        r`Un élément ne peut jamais avoir deux images. En revanche, il peut n'en avoir aucune.`] },
    { id: 'qc2', notion: 'domaine', enonce: r`Le domaine de définition $D_f$ d'une fonction $f$ de $A$ dans $B$ est l'ensemble :`, choix: [r`des éléments de $A$ qui ont une image par $f$`, r`des éléments de $B$ qui ont au moins un antécédent`, r`de départ $A$ tout entier, par définition`], bonne: 0,
      pourquoi: [r`Définition 2.2 : ce sont les $x$ pour lesquels $f(x)$ existe.`,
        r`Cet ensemble-là est l'<b>image</b> de $f$, notée $\text{Im}(f)$ ou $f(A)$.`,
        r`Pas forcément : une fonction associe « au plus un » élément, certains $x$ de $A$ peuvent ne pas avoir d'image. $D_f = A$ seulement si $f$ est une application.`] },
    { id: 'qc3', notion: 'domaine', enonce: r`Par une fonction, un même nombre $y$ peut-il avoir plusieurs antécédents ?`, choix: [r`Oui : par $f(x) = x^2$, le nombre $9$ a deux antécédents, $3$ et $-3$`, r`Non : un nombre a toujours un seul antécédent`, r`Non : la définition d'une fonction l'interdit`], bonne: 0,
      pourquoi: [r`Rien ne l'empêche : plusieurs $x$ peuvent avoir la même image.`,
        r`Un seul antécédent pour chaque $y$, c'est la propriété d'une <b>bijection</b>, pas de toute fonction.`,
        r`La définition interdit qu'un $x$ ait deux <b>images</b>. Elle n'interdit pas que deux $x$ différents aient la même image.`] },
    { id: 'qc4', notion: 'domaine', enonce: r`Une fonction rationnelle $f(x) = \dfrac{A(x)}{B(x)}$, où $A$ et $B$ sont des polynômes, a pour domaine de définition :`, choix: [r`$\{x \in \mathbb{R}\,;\, B(x) \neq 0\}$`, r`$\{x \in \mathbb{R}\,;\, A(x) \neq 0\}$`, r`$\{x \in \mathbb{R}\,;\, B(x) > 0\}$`], bonne: 0,
      pourquoi: [r`Définition 2.15 : on retire seulement les valeurs qui annulent le dénominateur.`,
        r`Le numérateur peut s'annuler sans problème : la fonction vaut alors 0. C'est le <b>dénominateur</b> qui ne doit pas être nul.`,
        r`Un dénominateur négatif ne gêne pas : $\dfrac{1}{-2}$ existe. La condition « positif » concerne les racines carrées, pas les quotients.`] },
    // Fonction composée
    { id: 'qc5', notion: 'composee', enonce: r`En général, les fonctions $g \circ f$ et $f \circ g$ sont :`, choix: [r`différentes`, r`égales`, r`réciproques l'une de l'autre`], bonne: 0,
      pourquoi: [r`Exemple 2.3 : avec $f(x) = x + 1$ et $g(x) = x^2$, $(g \circ f)(x) = (x+1)^2$ alors que $(f \circ g)(x) = x^2 + 1$.`,
        r`L'ordre compte : ajouter 1 puis mettre au carré ne donne pas le même résultat que mettre au carré puis ajouter 1.`,
        r`La réciproque de $f$ est $f^{-1}$, qui défait $f$. Changer l'ordre d'une composée ne « défait » rien.`] },
    { id: 'qc6', notion: 'composee', enonce: r`$f$ est une fonction de $A$ dans $B$. Pour former la composée $g \circ f$ selon la définition du cours, $g$ doit être une fonction :`, choix: [r`de $B$ dans $C$`, r`de $A$ dans $B$`, r`de $C$ dans $A$`], bonne: 0,
      pourquoi: [r`$g$ prend en entrée les résultats de $f$, qui sont dans $B$. La composée $g \circ f$ va alors de $A$ dans $C$ (définition 2.3).`,
        r`$g$ doit partir de l'ensemble d'<b>arrivée</b> de $f$, c'est-à-dire $B$ : c'est à $f(x)$ qu'on applique $g$, pas à $x$.`,
        r`$g$ s'applique à $f(x)$, qui est dans $B$ : son ensemble de départ doit être $B$, pas $C$.`] },
    // Bijection et réciproque
    { id: 'qc7', notion: 'reciproque', enonce: r`Une fonction $f$ de $A$ dans $B$ est une <b>application</b> lorsque :`, choix: [r`tout élément de $A$ a une image, c'est-à-dire $D_f = A$`, r`tout élément de $B$ a au moins un antécédent`, r`tout élément de $B$ a un et un seul antécédent`], bonne: 0,
      pourquoi: [r`Définition 2.4 : aucun élément de l'ensemble de départ n'est laissé sans image.`,
        r`Cette condition porte sur l'ensemble d'arrivée. Une application concerne l'ensemble de <b>départ</b> : tout élément de $A$ a une image.`,
        r`C'est la condition supplémentaire qui fait d'une application une <b>bijection</b>.`] },
    { id: 'qc8', notion: 'reciproque', enonce: r`La fonction $f : \mathbb{N} \to \mathbb{N}$ définie par $f(n) = 2n$ n'est pas une bijection parce que :`, choix: [r`les entiers impairs n'ont pas d'antécédent`, r`certains entiers ont deux antécédents`, r`certains entiers n'ont pas d'image`], bonne: 0,
      pourquoi: [r`Exemple 2.4 : aucun entier $n$ ne vérifie $2n = 3$. Or, dans une bijection, tout élément de l'ensemble d'arrivée a un antécédent.`,
        r`Si $2n = 2m$, alors $n = m$ : aucun entier n'a deux antécédents. Le problème vient de ceux qui n'en ont aucun.`,
        r`Tout entier $n$ a une image, $2n$ : $f$ est bien une application. Ce sont des <b>antécédents</b> qui manquent.`] },
    { id: 'qc9', notion: 'reciproque', enonce: r`$f$ est une bijection de $A$ dans $B$ et $f^{-1}$ son application réciproque. Pour tout $x \in A$, $(f^{-1} \circ f)(x)$ est égal à :`, choix: [r`$x$`, r`$1$`, r`$f(x)$`], bonne: 0,
      pourquoi: [r`Proposition 2.2 : $f^{-1}$ défait ce que $f$ a fait. Avec $f(x) = 2x + 1$ : $f^{-1}(f(x)) = \dfrac{(2x+1) - 1}{2} = x$.`,
        r`Tu confonds avec l'inverse $\dfrac{1}{f}$, pour lequel $\dfrac{1}{f(x)} \times f(x) = 1$. Ici $\circ$ est une composition, pas une multiplication.`,
        r`$f^{-1}$ ramène $f(x)$ à son point de départ, qui est $x$.`] },
    { id: 'qc10', notion: 'reciproque', enonce: r`Pour une bijection $f$, la notation $f^{-1}$ désigne :`, choix: [r`l'application réciproque de $f$`, r`la fonction $\dfrac{1}{f}$`, r`la fonction $-f$`], bonne: 0,
      pourquoi: [r`Définition 2.5 : si $f(x) = y$, alors $f^{-1}(y) = x$.`,
        r`Le « $-1$ » n'est pas un exposant ici. Pour $f(x) = 2x + 1$ : $f^{-1}(y) = \dfrac{y-1}{2}$, alors que $\dfrac{1}{f(x)} = \dfrac{1}{2x+1}$.`,
        r`$-f$ change le signe des images. $f^{-1}$ retrouve l'antécédent à partir de l'image.`] },
    { id: 'qc11', notion: 'reciproque', enonce: r`Pour $x \ge 0$, le nombre $\sqrt{x}$ est :`, choix: [r`l'unique réel positif dont le carré est égal à $x$`, r`n'importe lequel des deux réels dont le carré est égal à $x$`, r`l'unique réel dont le carré est égal à $x$, positif ou négatif selon $x$`], bonne: 0,
      pourquoi: [r`Définition 2.12. C'est ce qui fait de la racine carrée la réciproque de $x^2$ sur $\mathbb{R}_+$.`,
        r`L'équation $t^2 = 9$ a deux solutions, 3 et $-3$, mais $\sqrt{9}$ désigne seulement la solution positive : $\sqrt{9} = 3$.`,
        r`Pour $x > 0$, deux réels ont $x$ pour carré ($3$ et $-3$ pour 9) : il n'y a pas unicité sans la condition « positif ». Et $\sqrt{x}$ est toujours positif ou nul.`] },
    // Variations, parité, valeur absolue
    { id: 'qc12', notion: 'variations', enonce: r`Une fonction $f$ de $\mathbb{R}$ dans $\mathbb{R}$ est paire si, pour tout réel $x$ :`, choix: [r`$f(-x) = f(x)$`, r`$f(-x) = -f(x)$`, r`$f(x) \ge 0$`], bonne: 0,
      pourquoi: [r`Définition 2.7 : deux nombres opposés ont la même image.`,
        r`C'est la définition d'une fonction <b>impaire</b>.`,
        r`Paire ne veut pas dire positive : $f(x) = x^2 - 5$ est paire et prend des valeurs négatives.`] },
    { id: 'qc13', notion: 'variations', enonce: r`Le graphe d'une fonction impaire est symétrique par rapport à :`, choix: [r`l'origine du repère`, r`l'axe des ordonnées`, r`l'axe des abscisses`], bonne: 0,
      pourquoi: [r`Proposition 2.3 : $f$ est impaire si et seulement si son graphe est symétrique par rapport à l'origine.`,
        r`C'est la symétrie des fonctions <b>paires</b>.`,
        r`Si la courbe était symétrique par rapport à l'axe des abscisses, un même $x$ aurait deux images, $y$ et $-y$ (dès que $y \neq 0$) : ce ne serait plus une fonction.`] },
    { id: 'qc14', notion: 'variations', enonce: r`Sur $\mathbb{R}_-$ (les réels négatifs ou nuls), la fonction $h(x) = x^2$ est :`, choix: [r`strictement décroissante`, r`strictement croissante`, r`non monotone`], bonne: 0,
      pourquoi: [r`Exemple 2.7 : pour $x_1 < x_2 \le 0$, on a $x_1^2 > x_2^2$. Par exemple $(-3)^2 = 9 > (-1)^2 = 1$.`,
        r`C'est sur $\mathbb{R}_+$ qu'elle est strictement croissante.`,
        r`Elle n'est pas monotone sur $\mathbb{R}$ tout entier, mais elle l'est sur chacune des deux moitiés $\mathbb{R}_-$ et $\mathbb{R}_+$.`] },
    { id: 'qc15', notion: 'variations', enonce: r`La fonction valeur absolue $x \mapsto |x|$ est :`, choix: [r`paire`, r`impaire`, r`ni paire ni impaire`], bonne: 0,
      pourquoi: [r`Proposition 2.4 : $|-x| = |x|$. Son graphe en V est symétrique par rapport à l'axe des ordonnées.`,
        r`Il faudrait $|-x| = -|x|$. Or $|-3| = 3$, pas $-3$.`,
        r`$|-x| = |x|$ pour tout réel $x$ : c'est exactement la définition d'une fonction paire.`] },
    { id: 'qc16', notion: 'variations', enonce: r`Pour tous réels $x$ et $y$, le cours affirme que :`, choix: [r`$|x - y| \le |x| + |y|$`, r`$|x - y| = |x| - |y|$`, r`$|x - y| \le |x| - |y|$`], bonne: 0,
      pourquoi: [r`C'est la seconde inégalité de la proposition 2.4 (inégalité triangulaire).`,
        r`Contre-exemple : $x = 1$ et $y = -1$. On a $|x - y| = 2$, alors que $|x| - |y| = 0$.`,
        r`Avec $x = 1$ et $y = -1$ : $|x - y| = 2$, qui n'est pas inférieur à $|x| - |y| = 0$. Même avec un « moins » à gauche, c'est un <b>plus</b> à droite.`] },
    // Fonctions linéaires et affines
    { id: 'qc17', notion: 'affine', enonce: r`Les fonctions linéaires sont les fonctions affines $f(x) = ax + b$ pour lesquelles :`, choix: [r`$b = 0$`, r`$a = 0$`, r`$a = 1$`], bonne: 0,
      pourquoi: [r`Définition 2.10 : les fonctions linéaires sont des fonctions affines particulières, celles où $b = 0$. Il reste $f(x) = ax$.`,
        r`Avec $a = 0$, il reste $f(x) = b$ : c'est une fonction constante.`,
        r`Avec $a = 1$, on obtient $f(x) = x + b$, qui n'est linéaire que si $b = 0$.`] },
    { id: 'qc18', notion: 'affine', enonce: r`Pour une fonction affine $f(x) = ax + b$, le « coefficient directeur » est un autre nom pour :`, choix: [r`la pente $a$`, r`l'ordonnée à l'origine $b$`, r`la racine $-\dfrac{b}{a}$`], bonne: 0,
      pourquoi: [r`Proposition 2.6 : $a$ est la pente, ou coefficient directeur, de la droite.`,
        r`$b$ est l'ordonnée à l'origine : il fixe la hauteur de la droite, pas sa direction.`,
        r`La racine est la valeur de $x$ où la fonction s'annule. Le coefficient directeur dit de combien $f(x)$ varie quand $x$ augmente de 1.`] },
    { id: 'qc19', notion: 'affine', enonce: r`L'ordonnée à l'origine $b$ d'une fonction affine $f(x) = ax + b$ est :`, choix: [r`la valeur $f(0)$`, r`la valeur de $x$ pour laquelle $f(x) = 0$`, r`la quantité dont $f(x)$ augmente quand $x$ augmente de $1$`], bonne: 0,
      pourquoi: [r`$f(0) = a \times 0 + b = b$ : c'est la hauteur à laquelle la droite coupe l'axe des ordonnées.`,
        r`Ça, c'est la racine, $x = -\dfrac{b}{a}$ : l'endroit où la droite coupe l'axe des <b>abscisses</b>.`,
        r`Ça, c'est la pente $a$ : $f(x+1) - f(x) = a$.`] },
    { id: 'qc20', notion: 'affine', enonce: r`Que peut-on dire d'une fonction affine $f(x) = ax + b$ lorsque $a = 0$ ?`, choix: [r`Elle est constante`, r`Ce n'est plus une fonction affine`, r`Elle est strictement croissante`], bonne: 0,
      pourquoi: [r`Proposition 2.6 : $f(x) = b$ pour tout $x$. Sa droite est horizontale.`,
        r`La définition 2.10 autorise n'importe quelles constantes $a$ et $b$, y compris $a = 0$ : une fonction constante est une fonction affine particulière.`,
        r`Strictement croissante demande $a > 0$.`] },
    // Polynômes et racines
    { id: 'qc21', notion: 'polynomes', enonce: r`Le degré d'un polynôme $f(x) = a_n x^n + \cdots + a_1 x + a_0$ est :`, choix: [r`le plus grand exposant $n$ dont le coefficient $a_n$ n'est pas nul`, r`le nombre de monômes qui le composent`, r`le plus grand de ses coefficients`], bonne: 0,
      pourquoi: [r`Définition 2.13 : si $a_n \neq 0$, $n$ est le degré du polynôme.`,
        r`$4x^3 - 4x$ est fait de deux monômes, et il est de degré 3.`,
        r`Le degré se lit sur les <b>exposants</b>, pas sur les coefficients : $4x^3 - 4x$ est de degré 3, pas 4.`] },
    { id: 'qc22', notion: 'polynomes', enonce: r`On appelle racine d'un polynôme $f$ tout réel $a$ tel que :`, choix: [r`$f(a) = 0$`, r`$f(0) = a$`, r`$f(a) = a$`], bonne: 0,
      pourquoi: [r`Définition 2.14. On peut alors factoriser $f$ par $(x - a)$.`,
        r`$f(0)$ est le terme constant du polynôme, pas une racine.`,
        r`Une racine annule le polynôme. Pour $Q(x) = x^2 - 3x + 2$ : $Q(1) = 0$, donc 1 est racine.`] },
    { id: 'qc23', notion: 'polynomes', enonce: r`Le discriminant du polynôme $f(x) = ax^2 + bx + c$ est :`, choix: [r`$\Delta = b^2 - 4ac$`, r`$\Delta = b^2 + 4ac$`, r`$\Delta = b - 4ac$`], bonne: 0,
      pourquoi: [r`Proposition 2.10. Son signe donne le nombre de racines réelles.`,
        r`C'est un signe <b>moins</b>. Un « plus » n'apparaît que lorsque $a$ et $c$ sont de signes contraires : pour $x^2 + x - 6$, $\Delta = 1 - 4 \times 1 \times (-6) = 1 + 24$.`,
        r`Il manque le carré sur $b$.`] },
    { id: 'qc24', notion: 'polynomes', enonce: r`Une fonction rationnelle est :`, choix: [r`le quotient de deux fonctions polynômes`, r`le produit de deux fonctions polynômes`, r`la racine carrée d'une fonction polynôme`], bonne: 0,
      pourquoi: [r`Définition 2.15 : $f(x) = \dfrac{A(x)}{B(x)}$, où $A$ et $B$ sont des polynômes.`,
        r`Le produit de deux polynômes est encore un polynôme (proposition 2.8).`,
        r`« Rationnelle » renvoie à un quotient, comme dans « nombre rationnel ». Il n'y a aucune racine carrée dans la définition.`] },
    // Signe du second degré
    { id: 'qc25', notion: 'signe', enonce: r`Soit $f(x) = ax^2 + bx + c$ avec $a \neq 0$ et un discriminant $\Delta = 0$. Alors $f(x)$ :`, choix: [r`est du signe de $a$ pour tout $x$, et s'annule en un seul point`, r`change de signe en $x = -\dfrac{b}{2a}$, là où la parabole traverse l'axe`, r`ne s'annule jamais, car son discriminant n'est pas positif`], bonne: 0,
      pourquoi: [r`Proposition 2.11 : $f$ s'annule en $x_1 = -\dfrac{b}{2a}$ et garde le signe de $a$ partout ailleurs.`,
        r`Elle s'annule en ce point mais ne change pas de signe : la parabole touche l'axe des abscisses sans le traverser.`,
        r`Ne jamais s'annuler, c'est le cas $\Delta < 0$. Avec $\Delta = 0$, il y a une racine.`] },
    { id: 'qc26', notion: 'signe', enonce: r`Laquelle de ces affirmations sur $f(x) = ax^2 + bx + c$ (avec $a \neq 0$) est <b>fausse</b> ?`, choix: [r`Si $\Delta < 0$, $f(x)$ change de signe`, r`Si $\Delta > 0$, $f(x)$ est du signe opposé à $a$ entre les racines`, r`Si $\Delta = 0$, $f(x)$ est du signe de $a$ et s'annule une seule fois`], bonne: 0,
      pourquoi: [r`Elle est bien fausse : sans racine, $f(x)$ garde le signe de $a$ pour tout $x$ et ne s'annule jamais.`,
        r`Cette affirmation est vraie (proposition 2.11) : signe opposé à $a$ entre les racines, signe de $a$ à l'extérieur.`,
        r`Cette affirmation est vraie : avec $\Delta = 0$, $f$ s'annule seulement en $-\dfrac{b}{2a}$ et garde le signe de $a$.`] },
    // Coût, recette, bénéfice
    { id: 'qc27', notion: 'economie', enonce: r`Le coût moyen $CM(x)$ associé à un coût total $C(x)$ est défini par :`, choix: [r`$CM(x) = \dfrac{C(x)}{x}$`, r`$CM(x) = C(x) \times x$`, r`$CM(x) = \dfrac{x}{C(x)}$`], bonne: 0,
      pourquoi: [r`Le coût total divisé par la quantité produite : ce que coûte une unité, en moyenne.`,
        r`On répartit le coût total sur les $x$ unités : c'est une division, pas une multiplication.`,
        r`Fraction à l'envers : le coût va en haut, la quantité en bas. Pour $C(x) = 10 + 2x$, $CM(x) = \dfrac{10}{x} + 2$.`] },
    { id: 'qc28', notion: 'economie', enonce: r`Si le coût total $C$ est un polynôme, alors le coût moyen $CM(x) = \dfrac{C(x)}{x}$ est :`, choix: [r`une fonction rationnelle`, r`un polynôme de même degré que $C$`, r`une fonction linéaire`], bonne: 0,
      pourquoi: [r`C'est le quotient de deux polynômes, $C(x)$ et $x$. Elle n'est pas définie en $x = 0$.`,
        r`Diviser par $x$ fait en général apparaître un terme en $\dfrac{1}{x}$ : pour $C(x) = 10 + 2x$, $CM(x) = \dfrac{10}{x} + 2$, qui n'est pas un polynôme.`,
        r`Une fonction linéaire s'écrit $ax$. Avec $C(x) = 10 + 2x$, on obtient $\dfrac{10}{x} + 2$, qui n'est pas de cette forme.`] },
    { id: 'qc29', notion: 'economie', enonce: r`Dans un coût total, le coût fixe est la partie qui :`, choix: [r`ne dépend pas de la quantité produite`, r`est proportionnelle à la quantité produite`, r`correspond au coût d'une seule unité`], bonne: 0,
      pourquoi: [r`Dans $C(x) = 10 + 2x$, c'est le 10 : on le paie même pour $x = 0$.`,
        r`Ça, c'est le coût <b>variable</b>, $CV(x) = 2x$ dans l'exemple du cours.`,
        r`Le coût d'une unité, en moyenne, est le coût moyen $\dfrac{C(x)}{x}$. Le coût fixe ne dépend pas du nombre d'unités.`] },
    { id: 'qc30', notion: 'economie', enonce: r`Une entreprise vend toute sa production. Son profit est :`, choix: [r`la recette moins le coût`, r`la recette`, r`le coût moins la recette`], bonne: 0,
      pourquoi: [r`$\Pi(q) = R(q) - C(q)$ : ce qu'on encaisse, moins ce qu'on dépense.`,
        r`La recette (prix × quantité) est ce qu'on encaisse. Il reste à retirer les coûts.`,
        r`Erreur de sens : avec cette formule, le profit serait négatif chaque fois que l'entreprise gagne de l'argent.`] },
    // Questions d'interprétation (ajout du 4 décembre)
    // Lecture de graphiques
    { id: 'inf1', notion: 'domaine', visuel: ivCourbe([-3, 7], [-5, 7], [{ f: x => 1 / (x - 2) + 1, nom: 'Cf', nomEn: .95 }]),
      enonce: r`Voici la courbe d'une fonction $f$. D'après le graphique, quel nombre semble exclu de son domaine de définition ?`,
      choix: [r`$x = 1$`, r`$x = 0$`, r`$x = 2$`], bonne: 2,
      pourquoi: [r`La courbe se rapproche de la <b>hauteur</b> 1 sans l'atteindre. Mais l'abscisse $x = 1$ a bien une image : la courbe passe par le point $(1 ; 0)$.`,
        r`La courbe passe bien au-dessus de $x = 0$ : $f(0)$ existe (il vaut $0{,}5$).`,
        r`La courbe est coupée en deux autour de $x = 2$ : aucun point n'a cette abscisse. $x = 2$ n'a pas d'image.`] },
    { id: 'inf2', notion: 'domaine', visuel: ivCourbe([-3, 6], [-1, 3], [{ f: x => (x >= -1 ? Math.sqrt(x + 1) : NaN), nom: 'Cf', nomEn: .95 }]),
      enonce: r`Voici la courbe d'une fonction $f$, qui commence au point $(-1 ; 0)$. Son domaine de définition semble être :`,
      choix: [r`$[-1\,;+\infty[$`, r`$[0\,;+\infty[$`, r`$\mathbb{R}$`], bonne: 0,
      pourquoi: [r`Le domaine se lit sur l'axe horizontal : la courbe existe pour toutes les abscisses à partir de $-1$.`,
        r`$[0\,;+\infty[$ est l'ensemble des <b>hauteurs</b> atteintes (l'image). Le domaine se lit sur l'axe horizontal, à partir de $x = -1$.`,
        r`À gauche de $x = -1$, il n'y a aucun point : ces abscisses n'ont pas d'image.`] },
    { id: 'inf3', notion: 'domaine', visuel: ivCourbe([0, 40], [0, 80], [{ f: p => 80 - 2 * p, nom: 'q(p)', nomEn: .3 }], { axes: ['p (prix, €)', 'q (demande)'] }),
      enonce: r`La droite donne la demande $q$ d'un produit (en unités) en fonction de son prix $p$ (en €). Pour quel prix la demande vaut-elle 30 unités ?`,
      choix: [r`$30$ €`, r`$25$ €`, r`$20$ €`], bonne: 1,
      pourquoi: [r`30 est une quantité : on la cherche sur l'axe vertical, pas sur l'axe des prix. Au prix de 30 €, la demande n'est que de 20 unités.`,
        r`On part de la hauteur 30, on va jusqu'à la droite, on descend : $p = 25$ €. C'est l'antécédent de 30.`,
        r`20 est la demande au prix de 30 € ($q(30) = 20$) : tu as lu l'image de 30 au lieu de son antécédent.`] },
    { id: 'inf4', notion: 'composee', visuel: ivCourbe([0, 4.5], [0, 8], [{ f: x => 4 - x, nom: 'f', nomEn: .1 }, { f: x => x * x / 2, nom: 'g', nomEn: .8 }]),
      enonce: r`Voici les courbes de deux fonctions : $f$ (la droite) et $g$. D'après le graphique, $(g \circ f)(1)$ vaut :`,
      choix: [r`$3$`, r`$4{,}5$`, r`$3{,}5$`], bonne: 1,
      pourquoi: [r`3, c'est $f(1)$ : la première étape seulement. Il faut ensuite appliquer $g$ à ce résultat : $g(3) = 4{,}5$.`,
        r`On applique d'abord $f$ : $f(1) = 3$. Puis $g$ : on lit la hauteur de la courbe de $g$ en $x = 3$, soit $4{,}5$.`,
        r`3,5, c'est $f(g(1)) = f(0{,}5)$ : tu as appliqué $g$ en premier. Dans $g \circ f$, on commence par $f$.`] },
    { id: 'inf5', notion: 'reciproque', visuel: ivCourbe([-4, 4], [-4, 4], [{ f: x => 2 * x + 1, nom: 'f', nomEn: .62 }, { f: x => (x - 1) / 2, nom: 'A', nomEn: .96 }, { f: x => -2 * x - 1, nom: 'B', nomEn: .3 }, { f: x => x, pointille: true, nom: 'y = x', nomEn: .9 }]),
      enonce: r`La droite bleue est la courbe de $f(x) = 2x + 1$. Laquelle des droites grises A ou B est la courbe de sa réciproque $f^{-1}$ ?`,
      choix: [r`B, symétrique de $f$ par rapport à l'axe des abscisses`, r`A, symétrique de $f$ par rapport à la droite $y = x$`, r`aucune : une fonction affine n'a pas de réciproque`], bonne: 1,
      pourquoi: [r`B est le symétrique de $f$ par rapport à l'axe horizontal : c'est la courbe de $-f$, pas de $f^{-1}$.`,
        r`Les courbes de $f$ et $f^{-1}$ sont symétriques par rapport à la droite $y = x$. A est la droite $y = \dfrac{x - 1}{2}$, la réciproque de $f$.`,
        r`$f(x) = 2x + 1$ avec $2 \neq 0$ est une bijection de $\mathbb{R}$ dans $\mathbb{R}$ : elle a une réciproque, $f^{-1}(y) = \dfrac{y - 1}{2}$.`] },
    { id: 'inf6', notion: 'reciproque', visuel: ivCourbe([0, 8.5], [0, 7], [{ f: x => (x >= 0 && x <= 8 ? 6 / (x + 1) : NaN), nom: 'Cf', nomEn: .9 }]),
      enonce: r`Voici la courbe d'une fonction $f$ sur $[0\,;8]$. Est-elle une bijection de $[0\,;8]$ sur l'ensemble des valeurs qu'elle prend ?`,
      choix: [r`non : elle est décroissante, et une bijection doit être croissante`, r`oui : strictement décroissante, elle atteint chaque valeur une seule fois`, r`non : sa courbe ne passe pas par l'origine, point de départ obligé`], bonne: 1,
      pourquoi: [r`Décroître n'empêche pas d'être une bijection : il suffit que chaque valeur soit atteinte une seule fois, ce qui est le cas d'une fonction strictement décroissante.`,
        r`Toute droite horizontale à une hauteur entre $\dfrac{2}{3}$ et 6 coupe la courbe une seule fois : chaque valeur a un unique antécédent.`,
        r`Passer par l'origine n'a rien à voir avec la bijectivité. Ce qui compte : chaque valeur atteinte l'est une seule fois.`] },
    { id: 'inf7', notion: 'variations', visuel: ivBenef,
      enonce: r`Voici la courbe du bénéfice hebdomadaire $B$ de TrotiGo (en centaines d'euros) selon le nombre $x$ de centaines de locations. Sur quel intervalle le bénéfice augmente-t-il quand le volume augmente ?`,
      choix: [r`$[10\,;30]$`, r`$[0\,;20]$`, r`$[20\,;40]$`], bonne: 1,
      pourquoi: [r`Sur $[10\,;30]$, le bénéfice est <b>positif</b> (la courbe est au-dessus de l'axe). Mais il ne monte que jusqu'à $x = 20$, puis il descend : positif ne veut pas dire croissant.`,
        r`La courbe monte de $x = 0$ jusqu'au sommet en $x = 20$ : sur $[0\,;20]$, le bénéfice augmente avec le volume.`,
        r`Après $x = 20$, la courbe descend : chaque centaine de locations en plus fait baisser le bénéfice.`] },
    { id: 'inf8', notion: 'signe', visuel: ivBenef,
      enonce: r`Voici la courbe du bénéfice hebdomadaire $B$ de TrotiGo (en centaines d'euros) selon le nombre $x$ de centaines de locations. Pour quels volumes l'activité est-elle rentable ($B(x) > 0$) ?`,
      choix: [r`pour $x = 20$ seulement`, r`pour $0 \le x < 20$`, r`pour $10 < x < 30$`], bonne: 2,
      pourquoi: [r`En $x = 20$, le bénéfice est <b>maximal</b>. Mais il est positif sur toute une plage autour de 20.`,
        r`Sur $[0\,;20]$ la courbe <b>monte</b>, mais elle reste sous l'axe jusqu'à $x = 10$ : entre 0 et 10, TrotiGo perd de l'argent.`,
        r`La courbe est au-dessus de l'axe horizontal entre ses deux points d'intersection, $x = 10$ et $x = 30$ : de 1 000 à 3 000 locations.`] },
    { id: 'inf9', notion: 'economie', visuel: { ...ivBenef, reperes: [{ x: 20, y: 25, nom: 'sommet', dessus: true }] },
      enonce: r`Sur la courbe du bénéfice $B$ de TrotiGo ($B$ en centaines d'euros, $x$ en centaines de locations par semaine), le sommet est le point $(20 ; 25)$. Que signifie-t-il ?`,
      choix: [r`avec 2 000 locations par semaine, le bénéfice est maximal : 2 500 €`, r`avec 25 locations, le bénéfice est de 20 €`, r`avec 20 locations par semaine, le bénéfice est maximal : 25 €`], bonne: 0,
      pourquoi: [r`$x = 20$ centaines, soit 2 000 locations ; $B = 25$ centaines d'euros, soit 2 500 € : c'est le meilleur bénéfice possible.`,
        r`Tu as inversé les coordonnées : l'abscisse (20) est le volume, l'ordonnée (25) le bénéfice.`,
        r`Les unités comptent : $x$ et $B$ sont en <b>centaines</b>. 20 centaines de locations, 25 centaines d'euros.`] },
    { id: 'inf10', notion: 'economie', visuel: ivCourbe([0, 40], [0, 300], [{ f: x => 14 * x - 0.2 * x * x, nom: 'R', nomEn: .96 }, { f: x => 0.05 * x * x + 4 * x + 75, nom: 'C', nomEn: .5, nomDessous: true }], { axes: ['x (centaines)', 'centaines d\'€'] }),
      enonce: r`Les courbes donnent le chiffre d'affaires $R$ et le coût $C$ de TrotiGo (en centaines d'euros) selon le volume $x$. Pour quels volumes TrotiGo fait-elle un bénéfice ?`,
      choix: [r`là où la courbe de $R$ monte, de 0 à 35`, r`entre $x = 10$ et $x = 30$, là où $R$ est au-dessus de $C$`, r`là où la courbe de $C$ est la plus basse, vers $x = 0$`], bonne: 1,
      pourquoi: [r`Un chiffre d'affaires qui monte ne garantit pas un bénéfice : avant $x = 10$, les coûts dépassent encore les recettes.`,
        r`Bénéfice $= R - C$ : il est positif quand la courbe de $R$ passe au-dessus de celle de $C$, entre leurs deux croisements.`,
        r`Près de 0, les coûts sont bas mais le chiffre d'affaires est encore plus bas : $B(0) = -75$, c'est une perte.`] },
    { id: 'inf11', notion: 'economie', visuel: ivCourbe([0, 50], [0, 260], [{ f: x => 14 * x - 0.2 * x * x, nom: 'R(x)', nomEn: .96 }], { axes: ['x (centaines)', 'R (centaines d\'€)'] }),
      enonce: r`La courbe donne le chiffre d'affaires $R(x) = 14x - 0{,}2x^2$ de TrotiGo (en centaines d'euros) pour $x$ centaines de locations. Que se passe-t-il au-delà de $x = 35$ ?`,
      choix: [r`le chiffre d'affaires baisse : la baisse du prix moyen l'emporte sur la hausse du volume`, r`le chiffre d'affaires continue d'augmenter, puisqu'on loue davantage`, r`le chiffre d'affaires devient négatif`], bonne: 0,
      pourquoi: [r`Après le sommet ($x = 35$), la courbe descend : on loue plus, mais chaque location rapporte tellement moins que le total baisse.`,
        r`Plus de locations ne veut pas dire plus de chiffre d'affaires : le prix moyen baisse avec le volume, et au-delà de 35 la courbe descend.`,
        r`La courbe descend, mais reste au-dessus de l'axe horizontal jusqu'à $x = 50$ ($R(50) = 200$) : le chiffre d'affaires baisse sans devenir négatif.`] },
    { id: 'inf12', notion: 'economie', visuel: ivMoyen,
      enonce: r`La courbe donne le coût moyen $M(x) = 0{,}5x + 20 + \dfrac{300}{x}$ (en €) pour $x$ unités produites. Que montre-t-elle pour de très petites productions ?`,
      choix: [r`le coût moyen devient très élevé : le coût fixe pèse sur très peu d'unités`, r`le coût moyen se rapproche de 0, puisqu'on ne produit presque rien`, r`le coût <b>total</b> devient très élevé, car chaque unité coûte cher`], bonne: 0,
      pourquoi: [r`Près de $x = 0$, la courbe monte en flèche : $\dfrac{300}{x}$ devient énorme. Un coût fixe partagé entre 2 ou 3 unités pèse lourd sur chacune.`,
        r`Produire peu coûte peu au total, mais <b>par unité</b>, c'est cher : la courbe monte quand $x$ se rapproche de 0.`,
        r`Le coût total, lui, se rapproche du coût fixe (300 €) quand on produit peu. C'est le coût <b>moyen</b> qui explose.`] },
    { id: 'inf13', notion: 'economie', visuel: ivMoyen,
      enonce: r`D'après la courbe du coût moyen $M$ (en €, pour $x$ unités produites), la production qui rend le coût moyen le plus bas est d'environ :`,
      choix: [r`60 unités`, r`25 unités`, r`0 unité`], bonne: 1,
      pourquoi: [r`À droite du creux, la courbe remonte : pour 60 unités, $M(60) = 55$ €, plus que vers 25 unités.`,
        r`Le point le plus bas de la courbe est vers $x = 25$ (environ 44,50 €).`,
        r`Près de 0, le coût moyen est au contraire énorme : le coût fixe pèse sur très peu d'unités.`] },
    { id: 'inf14', notion: 'affine', visuel: ivCourbe([0, 200], [0, 130], [{ f: x => 20 + 0.5 * x, nom: 'A', nomEn: .96 }, { f: x => 50 + 0.2 * x, nom: 'B', nomEn: .96, nomDessous: true }], { axes: ['km', 'prix (€)'] }),
      enonce: r`Deux loueurs de voitures : A facture 20 € plus 0,50 € par km, B facture 50 € plus 0,20 € par km. D'après le graphique, à partir de quelle distance B devient-il moins cher que A ?`,
      choix: [r`100 km`, r`50 km`, r`dès le premier km : B est moins cher au km`], bonne: 0,
      pourquoi: [r`Les droites se croisent en $x = 100$ (les deux prix valent 70 €). Au-delà, la droite de B est sous celle de A.`,
        r`50 € est le forfait de B, l'endroit où sa droite coupe l'axe vertical : c'est un prix, pas une distance.`,
        r`B est moins cher au km, mais il part de plus haut (50 € contre 20 €) : il faut rouler 100 km pour combler l'écart de 30 €.`] },
    { id: 'inf15', notion: 'affine', visuel: ivCourbe([0, 100], [0, 120], [{ f: Y => 0.8 * Y + 20, nom: 'C', nomEn: .96 }], { axes: ['revenu Y', 'C'] }),
      enonce: r`La droite représente la consommation $C = cY + C_0$ d'un ménage en fonction de son revenu $Y$. Que représente la hauteur où elle coupe l'axe vertical ?`,
      choix: [r`la propension marginale à consommer`, r`la consommation $C_0$ quand le revenu est nul`, r`le revenu à partir duquel le ménage épargne`], bonne: 1,
      pourquoi: [r`La propension marginale $c$ est la <b>pente</b> de la droite (ce qu'on consomme en plus pour 1 € de revenu en plus), pas sa hauteur au départ.`,
        r`Pour $Y = 0$, $C = C_0$ : c'est la consommation incompressible, l'ordonnée à l'origine (ici 20).`,
        r`L'axe vertical correspond à $Y = 0$ : on y lit une consommation, pas un revenu.`] },
    { id: 'inf16', notion: 'affine', visuel: ivCourbe([0, 50], [0, 15], [{ f: x => 14 - 0.2 * x, nom: 'p(x)', nomEn: .96 }], { axes: ['x (centaines)', 'p (€)'] }),
      enonce: r`La droite donne le prix moyen $p$ d'une location TrotiGo (en €) selon le nombre $x$ de centaines de locations par semaine. D'après le graphique, de combien baisse le prix quand $x$ augmente de 10 ?`,
      choix: [r`de 2 €`, r`de 0,2 €`, r`de 10 €`], bonne: 0,
      pourquoi: [r`De $x = 0$ à $x = 10$, le prix passe de 14 € à 12 € : il baisse de 2 €. La pente vaut $-0{,}2$ par centaine, donc $-2$ pour 10 centaines.`,
        r`0,2 € est la baisse pour <b>une</b> centaine de locations (la pente). Pour 10 centaines, c'est 10 fois plus.`,
        r`10 est la variation de $x$, pas celle du prix. Sur le graphique, le prix ne descend que de 14 à 12.`] },
    { id: 'inf17', notion: 'polynomes', visuel: ivCourbe([-3, 5], [-5, 6], [{ f: x => x * x - 2 * x - 3, nom: 'Cf', nomEn: .9 }]),
      enonce: r`Voici la courbe d'un polynôme $f$ de degré 2. D'après le graphique, ses racines sont :`,
      choix: [r`$-3$`, r`$1$`, r`$-1$ et $3$`], bonne: 2,
      pourquoi: [r`$-3$ est la hauteur où la courbe coupe l'axe <b>vertical</b> : c'est $f(0)$, pas une racine.`,
        r`En $x = 1$, la courbe atteint son point le plus bas : c'est l'abscisse du sommet, à mi-chemin entre les racines.`,
        r`Les racines sont les abscisses où la courbe coupe l'axe horizontal ($f(x) = 0$) : $x = -1$ et $x = 3$.`] },
    { id: 'inf18', notion: 'polynomes', visuel: ivCourbe([-2, 4], [-2, 10], [{ f: x => x * x - 2 * x + 3, nom: 'Cf', nomEn: .92 }]),
      enonce: r`Voici la courbe d'un polynôme $f(x) = ax^2 + bx + c$. Que peut-on dire de son discriminant $\Delta$ ?`,
      choix: [r`$\Delta > 0$, car la parabole est tournée vers le haut`, r`$\Delta < 0$`, r`$\Delta = 0$`], bonne: 1,
      pourquoi: [r`L'orientation de la parabole dépend du signe de $a$, pas de $\Delta$. $\Delta > 0$ voudrait dire deux racines, donc deux points sur l'axe horizontal.`,
        r`La courbe ne touche jamais l'axe horizontal : $f(x) = 0$ n'a aucune solution, donc $\Delta < 0$.`,
        r`$\Delta = 0$ correspondrait à une parabole qui touche l'axe en un seul point, son sommet. Ici le sommet est à la hauteur 2.`] },
    { id: 'inf19', notion: 'polynomes', visuel: ivCourbe([-3, 4], [-6, 6], [{ f: x => x * (x + 2) * (x - 3) / 2, nom: 'Cf', nomEn: .93 }]),
      enonce: r`Voici la courbe d'un polynôme $f$ de degré 3. D'après les points où elle coupe l'axe horizontal, $f(x)$ peut se factoriser par :`,
      choix: [r`$(x - 2)$, $x$ et $(x + 3)$`, r`$(x + 2)$, $x$ et $(x - 3)$`, r`$(x + 2)(x - 3)$ seulement`], bonne: 1,
      pourquoi: [r`Attention aux signes : la racine $-2$ donne le facteur $(x - (-2)) = (x + 2)$, et la racine 3 donne $(x - 3)$.`,
        r`La courbe coupe l'axe en $-2$, $0$ et $3$ : ce sont les racines, et chaque racine $a$ donne un facteur $(x - a)$.`,
        r`La courbe passe aussi par l'origine : 0 est une racine, il faut donc aussi le facteur $x$.`] },
    { id: 'inf20', notion: 'signe', visuel: ivCourbe([-1, 7], [-6, 6], [{ f: x => -(x - 1) * (x - 5), nom: 'Cf', nomEn: .5 }]),
      enonce: r`Voici la courbe d'un polynôme $f$ de degré 2. Sur quel ensemble a-t-on $f(x) \ge 0$ ?`,
      choix: [r`$]-\infty\,;1] \cup [5\,;+\infty[$`, r`$[1\,;5]$`, r`$[3\,;+\infty[$`], bonne: 1,
      pourquoi: [r`C'est l'inverse : à l'extérieur des racines, la courbe est sous l'axe. Parabole tournée vers le bas ($a < 0$) : positive entre les racines.`,
        r`La courbe est au-dessus de l'axe horizontal (ou dessus) entre $x = 1$ et $x = 5$.`,
        r`En $x = 3$, la courbe atteint son maximum ; à droite de 3 elle descend et devient négative après 5. Le signe se lit par rapport à l'axe horizontal.`] },
    { id: 'inf21', notion: 'signe', visuel: ivCourbe([-1, 5], [-1, 5], [{ f: x => 0.5 * (x - 2) ** 2, nom: 'Cf', nomEn: .9 }]),
      enonce: r`Voici la courbe d'un polynôme $f$ de degré 2. Pour quelles valeurs de $x$ a-t-on $f(x) > 0$ ?`,
      choix: [r`pour tous les $x$`, r`pour $x > 2$`, r`pour tous les $x$ sauf $x = 2$`], bonne: 2,
      pourquoi: [r`En $x = 2$, la courbe touche l'axe : $f(2) = 0$, qui n'est pas strictement positif.`,
        r`À gauche de 2 aussi, la courbe est au-dessus de l'axe : $f(0) = 2 > 0$.`,
        r`La courbe touche l'axe en un seul point, $x = 2$ ($\Delta = 0$), et reste au-dessus partout ailleurs.`] },
    // Donner du sens à une écriture ou à un résultat
    { id: 'inf22', notion: 'domaine', enonce: r`Le coût moyen $M(x) = \dfrac{C(x)}{x}$ n'est pas défini en $x = 0$. Quelle en est l'interprétation économique ?`,
      choix: [r`produire zéro unité ne coûte rien : il n'y a donc rien à mesurer`, r`le coût moyen est nul quand on ne produit rien, faute de dépense`, r`sans aucune unité produite, un coût par unité n'a pas de sens`], bonne: 2,
      pourquoi: [r`Faux : même sans produire, on paie le coût fixe ($C(0) = 300$ € dans le Lab).`,
        r`Le coût moyen n'est pas nul en 0 : il n'existe pas. Et près de 0, il est même énorme.`,
        r`Un coût <b>par unité</b> suppose au moins une unité : diviser par $x = 0$ n'a de sens ni en mathématiques ni en économie.`] },
    { id: 'inf23', notion: 'domaine', enonce: r`TrotiGo : le prix moyen $p(x) = 14 - 0{,}2x$ est étudié sur $[0\,;50]$, où $x$ compte des centaines de locations par semaine. Pourquoi se limiter à cet intervalle ?`,
      choix: [r`parce que la formule de $p$ n'est pas définie en dehors de $[0\,;50]$`, r`parce que $x$ est positif et que le modèle n'est réaliste que sur une plage limitée`, r`parce que le prix s'annule en $x = 50$ et deviendrait négatif au-delà`], bonne: 1,
      pourquoi: [r`$p$ est une fonction affine, définie sur $\mathbb{R}$. La limite à $[0\,;50]$ vient du contexte, pas de la formule.`,
        r`Un nombre de locations ne peut pas être négatif, et au-delà d'un certain volume la baisse de prix n'aurait plus de sens (le prix s'annulerait en $x = 70$).`,
        r`$p(50) = 14 - 10 = 4$ € : le prix est encore positif en 50. Il ne s'annulerait qu'en $x = 70$.`] },
    { id: 'inf24', notion: 'domaine', enonce: r`Le chiffre d'affaires d'une entreprise est $f(x)$ milliers d'euros quand elle vend $x$ milliers d'unités. Que signifie $f(3) = 7$ ?`,
      choix: [r`vendre 7 000 unités rapporte 3 000 €`, r`vendre 3 000 unités rapporte 7 000 €`, r`vendre 3 unités rapporte 7 €`], bonne: 1,
      pourquoi: [r`Tu as inversé : dans $f(3) = 7$, 3 est ce qu'on donne à $f$ (la quantité), 7 ce qu'on obtient (le chiffre d'affaires).`,
        r`3 est la quantité (en milliers d'unités), 7 son image, le chiffre d'affaires (en milliers d'euros).`,
        r`Les deux nombres sont en milliers : 3 milliers d'unités, 7 milliers d'euros.`] },
    { id: 'inf25', notion: 'domaine', enonce: r`Le prix unitaire d'un produit est $p(x)$ euros pour une production de $x$ milliers d'unités. Résoudre $p(x) = 45$, c'est chercher :`,
      choix: [r`le prix pour 45 milliers d'unités`, r`le prix maximal`, r`la production pour laquelle le prix vaut 45 €`], bonne: 2,
      pourquoi: [r`Le prix pour 45 milliers d'unités, c'est $p(45)$ : on calculerait une image.`,
        r`Rien ne dit que 45 € soit un maximum : on cherche simplement la production qui donne ce prix.`,
        r`On connaît le prix (45 €) et on cherche $x$ : c'est chercher un antécédent de 45.`] },
    { id: 'inf26', notion: 'composee', enonce: r`TrotiGo : $p(x)$ est le prix moyen d'une location pour $x$ centaines de locations par semaine, et $n(y) = 0{,}85\,y$ le prix net perçu après la commission de 15 %. Que représente $(n \circ p)(20)$ ?`,
      choix: [r`le prix net perçu par location pour 2 000 locations par semaine`, r`le prix payé par le client pour 20 locations, commission comprise`, r`le montant de la commission pour 2 000 locations par semaine`], bonne: 0,
      pourquoi: [r`On calcule d'abord $p(20)$, le prix moyen pour 2 000 locations, puis $n$ retire la commission : c'est le prix net.`,
        r`$x = 20$ compte des <b>centaines</b> de locations, et $n \circ p$ donne un prix net, pas le prix payé par le client.`,
        r`La commission vaut 15 % du prix ; $n$ donne ce qui reste après l'avoir retirée, soit 85 %.`] },
    { id: 'inf27', notion: 'composee', enonce: r`Un article coûte $x$ euros hors taxe. On applique d'abord la TVA, $t(x) = 1{,}2x$, puis une remise de 10 €, $r(y) = y - 10$. Quelle fonction donne le prix final ?`,
      choix: [r`$(t \circ r)(x) = 1{,}2x - 12$`, r`$(r \circ t)(x) = 1{,}2x - 10$`, r`$r(x) + t(x) = 2{,}2x - 10$`], bonne: 1,
      pourquoi: [r`$t \circ r$ applique d'abord la remise, puis la TVA : ce n'est pas l'ordre annoncé, et le prix final change (la remise est alors taxée).`,
        r`La TVA d'abord ($t$), la remise ensuite ($r$) : $r(t(x)) = 1{,}2x - 10$. Dans $r \circ t$, on lit de droite à gauche : $t$ agit en premier.`,
        r`Composer n'est pas additionner : on applique $r$ au <b>résultat</b> de $t$.`] },
    { id: 'inf28', notion: 'reciproque', enonce: r`La demande d'un produit est $q = D(p)$ unités au prix $p$ (en €), et $D$ est une bijection. Que donne $D^{-1}(500)$ ?`,
      choix: [r`la quantité vendue au prix de 500 €`, r`le prix auquel on vend 500 unités`, r`le nombre $\dfrac{1}{D(500)}$`], bonne: 1,
      pourquoi: [r`La quantité vendue au prix de 500 €, c'est $D(500)$, pas $D^{-1}(500)$.`,
        r`$D$ transforme un prix en quantité ; $D^{-1}$ fait l'inverse : on lui donne une quantité (500 unités) et elle rend le prix correspondant.`,
        r`$D^{-1}$ est la fonction réciproque, pas l'inverse d'un nombre : $D^{-1}(500)$ n'a rien à voir avec $\dfrac{1}{D(500)}$.`] },
    { id: 'inf29', notion: 'reciproque', enonce: r`On convertit $x$ euros en dollars avec $d(x) = 1{,}1x$. Que représente $d^{-1}(y) = \dfrac{y}{1{,}1}$ ?`,
      choix: [r`le montant en dollars d'un euro`, r`le nombre $\dfrac{1}{1{,}1y}$`, r`le montant en euros qui correspond à $y$ dollars`], bonne: 2,
      pourquoi: [r`Un euro vaut $d(1) = 1{,}1$ dollar : c'est une image de $d$, pas sa réciproque.`,
        r`La réciproque n'est pas l'inverse $\dfrac{1}{d}$ : on divise $y$ par 1,1, on ne prend pas l'inverse de $1{,}1y$.`,
        r`$d^{-1}$ fait le chemin inverse : on part de $y$ dollars et on retrouve les euros. Vérification : $d^{-1}(d(x)) = \dfrac{1{,}1x}{1{,}1} = x$.`] },
    { id: 'inf30', notion: 'variations', enonce: r`Le chiffre d'affaires $f(x)$ d'une entreprise est une fonction strictement croissante de son budget publicitaire $x$ sur $[0\,;50]$ (en k€). Si le budget passe de 20 à 30 k€ :`,
      choix: [r`le chiffre d'affaires augmente de 10 k€`, r`le chiffre d'affaires double`, r`le chiffre d'affaires augmente, sans qu'on sache de combien`], bonne: 2,
      pourquoi: [r`Croissante dit seulement que $f(30) > f(20)$. L'écart dépend de la fonction, pas de la hausse du budget.`,
        r`Rien n'indique une proportionnalité : la croissance donne le sens de variation, pas l'ampleur.`,
        r`$20 < 30$ et $f$ strictement croissante, donc $f(20) < f(30)$ : le CA augmente. De combien ? Il faudrait la formule de $f$.`] },
    { id: 'inf31', notion: 'variations', enonce: r`Le bénéfice $B$ d'une entreprise (en k€) a le tableau de variations suivant. $$\begin{array}{c|ccccc} x & 0 & & 20 & & 50 \\ \hline B(x) & -75 & \nearrow & 25 & \searrow & -200 \end{array}$$ Que peut-on en conclure ?`,
      choix: [r`le bénéfice est positif sur $[0\,;20]$`, r`le bénéfice est maximal pour $x = 20$ et vaut 25 k€`, r`le bénéfice est maximal pour $x = 25$`], bonne: 1,
      pourquoi: [r`Le tableau dit que $B$ <b>augmente</b> sur $[0\,;20]$, pas qu'il est positif : il part de $-75$, c'est une perte.`,
        r`$B$ monte jusqu'à $x = 20$ puis descend : le maximum est atteint en $x = 20$, et il vaut $B(20) = 25$ k€.`,
        r`25 est la valeur du maximum (ligne du bas), pas l'endroit où il est atteint (ligne du haut, $x = 20$).`] },
    { id: 'inf32', notion: 'variations', enonce: r`Le profit d'une entreprise est une fonction décroissante de la production sur $[20\,;40]$. Un manager affirme : « Si on produit 30 au lieu de 20, le profit devient négatif. » Qu'en penser ?`,
      choix: [r`il a raison : un profit décroissant est forcément négatif`, r`on ne peut pas l'affirmer : le profit baisse mais peut rester positif`, r`il a tort : le profit augmente forcément entre 20 et 30`], bonne: 1,
      pourquoi: [r`Décroissant décrit le <b>sens</b> de variation, pas le signe : un profit peut baisser de 50 k€ à 30 k€ et rester positif.`,
        r`Décroissante donne $f(30) \le f(20)$. Le profit baisse, mais pour savoir s'il devient négatif, il faudrait connaître ses valeurs.`,
        r`Sur $[20\,;40]$, le profit décroît : produire 30 au lieu de 20 le fait baisser, pas augmenter.`] },
    { id: 'inf33', notion: 'variations', enonce: r`La fonction $f$ est strictement croissante sur $[0\,;5]$ et $f(2) = 10$. Que peut-on dire de $f(4)$ ?`,
      choix: [r`$f(4) = 20$`, r`$f(4) > 10$`, r`$f(4) < 10$`], bonne: 1,
      pourquoi: [r`Croissante ne veut pas dire proportionnelle : doubler $x$ ne double pas $f(x)$.`,
        r`$2 < 4$ et $f$ strictement croissante, donc $f(2) < f(4)$, soit $f(4) > 10$.`,
        r`C'est ce que donnerait une fonction décroissante. Croissante : plus $x$ est grand, plus $f(x)$ est grand.`] },
    { id: 'inf34', notion: 'variations', enonce: r`Le poids $x$ (en grammes) d'un paquet doit vérifier $|x - 100| \le 5$. Cela signifie que le poids est :`,
      choix: [r`au plus 105 g`, r`entre 100 g et 105 g`, r`entre 95 g et 105 g`], bonne: 2,
      pourquoi: [r`Il y a aussi une borne basse : 90 g est interdit, car l'écart avec 100 serait $|90 - 100| = 10$.`,
        r`Le poids peut aussi être sous 100 g : pour 98 g, $|98 - 100| = 2 \le 5$.`,
        r`$|x - 100|$ est l'écart entre $x$ et 100 : il doit être d'au plus 5 g, dans un sens ou dans l'autre, donc $95 \le x \le 105$.`] },
    { id: 'inf35', notion: 'affine', enonce: r`Le coût total de production de $x$ unités est $C(x) = 0{,}5x + 300$ (en €). Que représente 0,5 ?`,
      choix: [r`le coût moyen d'une unité`, r`le coût de chaque unité supplémentaire`, r`le coût fixe`], bonne: 1,
      pourquoi: [r`Le coût moyen est $\dfrac{C(x)}{x} = 0{,}5 + \dfrac{300}{x}$ : il dépasse 0,5, car il inclut une part du coût fixe.`,
        r`0,5 est la pente : chaque unité en plus ajoute 0,50 € au coût total. C'est le coût variable par unité.`,
        r`Le coût fixe est 300 € : ce qu'on paie même sans produire ($C(0) = 300$).`] },
    { id: 'inf36', notion: 'affine', enonce: r`Deux ménages ont des fonctions de consommation $C = cY + C_0$, avec $c = 0{,}9$ pour le premier et $c = 0{,}6$ pour le second. Lequel épargne la plus grande part d'un euro de revenu supplémentaire ?`,
      choix: [r`le second ($c = 0{,}6$) : il épargne 40 centimes par euro supplémentaire`, r`le premier ($c = 0{,}9$) : il consomme plus, donc il est plus riche`, r`les deux autant, car $c < 1$ pour les deux`], bonne: 0,
      pourquoi: [r`Sur 1 € de plus, le second consomme 0,60 € et épargne 0,40 € ; le premier consomme 0,90 € et n'épargne que 0,10 €.`,
        r`$c$ dit quelle part d'un euro supplémentaire est consommée, pas qui est riche. Avec $c = 0{,}9$, on n'épargne que 10 centimes par euro.`,
        r`$c < 1$ garantit qu'on épargne quelque chose, mais pas autant : $1 - c$ vaut 0,1 pour l'un et 0,4 pour l'autre.`] },
    { id: 'inf37', notion: 'affine', enonce: r`Un forfait téléphonique coûte 15 € par mois plus 0,10 € par minute. Le prix mensuel $f(x)$ pour $x$ minutes est :`,
      choix: [r`linéaire : $f(x) = 0{,}1x$, car le prix est proportionnel aux minutes`, r`affine mais pas linéaire : $f(x) = 0{,}1x + 15$`, r`affine : $f(x) = 15x + 0{,}1$`], bonne: 1,
      pourquoi: [r`À cause des 15 € fixes, le prix n'est pas proportionnel : 0 minute coûte déjà 15 €.`,
        r`Pente 0,1 (le prix d'une minute), ordonnée à l'origine 15 (le forfait) : $b = 15 \neq 0$, donc affine non linéaire.`,
        r`Les rôles sont inversés : 15 € est payé une fois (ordonnée à l'origine), 0,10 € par minute (pente).`] },
    { id: 'inf38', notion: 'polynomes', enonce: r`Le profit $\Pi(q)$ d'une entreprise, polynôme du second degré, s'annule pour $q = 100$ et $q = 400$. Que représentent ces deux nombres ?`,
      choix: [r`les deux quantités qui donnent le profit maximal de l'entreprise`, r`les quantités pour lesquelles l'entreprise ne gagne ni ne perd d'argent`, r`des profits de 100 € et de 400 €, selon la quantité produite`], bonne: 1,
      pourquoi: [r`En 100 et 400, le profit vaut 0 : ce sont les seuils de rentabilité. Le maximum est entre les deux (en 250).`,
        r`$\Pi(100) = \Pi(400) = 0$ : la recette couvre exactement les coûts. Ce sont les seuils de rentabilité.`,
        r`100 et 400 sont des quantités (les racines, sur l'axe horizontal), pas des montants de profit.`] },
    { id: 'inf39', notion: 'polynomes', enonce: r`Le bénéfice d'une entreprise est un polynôme $B(x) = ax^2 + bx + c$ avec $a < 0$ et un discriminant $\Delta < 0$. Concrètement :`,
      choix: [r`l'entreprise gagne de l'argent quel que soit le volume`, r`l'entreprise n'a aucun coût`, r`l'entreprise perd de l'argent quel que soit le volume`], bonne: 2,
      pourquoi: [r`Avec $\Delta < 0$, $B$ a le signe de $a$ partout. Ici $a < 0$, donc $B(x) < 0$ partout.`,
        r`$\Delta$ dit seulement si $B$ s'annule. Rien à voir avec l'absence de coûts.`,
        r`$\Delta < 0$ : $B$ ne s'annule jamais et garde le signe de $a$, négatif. Aucun volume n'est rentable.`] },
    { id: 'inf40', notion: 'polynomes', enonce: r`TrotiGo : le bénéfice s'écrit $B(x) = -0{,}25(x - 10)(x - 30)$. Que lit-on directement sur cette forme factorisée ?`,
      choix: [r`le bénéfice maximal, 30`, r`les volumes où le bénéfice est nul : $x = 10$ et $x = 30$`, r`le bénéfice sans aucune location, 10`], bonne: 1,
      pourquoi: [r`30 est une racine, un volume. Le maximum se lit sur la forme canonique $B(x) = 25 - 0{,}25(x - 20)^2$ : il vaut 25.`,
        r`Un produit est nul quand un facteur est nul : $B(x) = 0$ pour $x = 10$ et $x = 30$ (1 000 et 3 000 locations).`,
        r`Sans location, $B(0) = -0{,}25 \times (-10) \times (-30) = -75$, pas 10.`] },
    { id: 'inf41', notion: 'signe', enonce: r`TrotiGo : le bénéfice s'écrit aussi $B(x) = 25 - 0{,}25(x - 20)^2$. Pourquoi peut-on affirmer que $B(x) \le 25$ pour tout $x$ ?`,
      choix: [r`parce que $x \le 20$ sur tout le domaine étudié, donc $x - 20 \le 0$`, r`parce qu'on retranche à 25 la quantité $0{,}25(x - 20)^2$, jamais négative`, r`parce que le coefficient $0{,}25 < 1$ empêche $B$ de dépasser sa constante 25`], bonne: 1,
      pourquoi: [r`$x$ peut dépasser 20 (jusqu'à 50) : l'inégalité vient du carré, valable pour tout $x$.`,
        r`Un carré est toujours positif ou nul : on retire à 25 une quantité positive ou nulle, donc $B(x) \le 25$, avec égalité pour $x = 20$.`,
        r`Le coefficient 0,25 ne joue pas : avec $3(x - 20)^2$, on aurait encore $B(x) \le 25$. C'est le signe du carré qui compte.`] },
    { id: 'inf42', notion: 'signe', enonce: r`Le profit d'une entreprise est négatif pour $q < 100$, positif entre 100 et 400, et négatif au-delà de 400. Le directeur veut produire 450 unités pour « profiter des volumes ». Que lui conseiller ?`,
      choix: [r`c'est une bonne idée : plus de volume, plus de profit`, r`produire 100 unités, le premier seuil, pour maximiser le profit`, r`à 450 unités, l'entreprise perd de l'argent : rester entre 100 et 400`], bonne: 2,
      pourquoi: [r`Le signe du profit dit le contraire : au-delà de 400, il est négatif.`,
        r`En 100, le profit est <b>nul</b> : c'est un seuil, pas un maximum.`,
        r`Au-delà de 400, le profit est négatif : produire 450 fait perdre de l'argent. La zone rentable est $]100\,;400[$.`] },
    { id: 'inf43', notion: 'signe', enonce: r`Le coût unitaire d'un produit est $f(x) = 2(x - 3)^2 + 5$ euros, pour un réglage $x$ de la machine. Que représente le nombre 5 ?`,
      choix: [r`le coût unitaire minimal, obtenu avec le réglage $x = 3$`, r`le coût fixe, payé quel que soit le réglage`, r`le coût unitaire obtenu pour le réglage $x = 5$`], bonne: 0,
      pourquoi: [r`Forme canonique : $2(x - 3)^2 \ge 0$, donc $f(x) \ge 5$, avec égalité en $x = 3$. 5 est le minimum.`,
        r`Il n'y a pas de coût fixe dans cette fonction : 5 est la valeur du minimum, atteinte en $x = 3$.`,
        r`Pour $x = 5$ : $f(5) = 2 \times 4 + 5 = 13$. 5 est la valeur minimale, pas un réglage.`] },
    { id: 'inf44', notion: 'economie', enonce: r`Une entreprise vend un produit 100 € pièce ; son coût est $C(q) = 20q + 12\,000$. Le seuil de rentabilité est $q = 150$. Que signifie-t-il ?`,
      choix: [r`l'entreprise gagne 150 € par unité`, r`à partir de 150 unités vendues, la recette couvre les coûts`, r`l'entreprise doit vendre au moins 150 € de produits`], bonne: 1,
      pourquoi: [r`Le gain par unité, hors coût fixe, est $100 - 20 = 80$ €. 150 est une quantité, pas un montant.`,
        r`$100q = 20q + 12\,000$ pour $q = 150$ : en dessous, perte ; au-dessus, bénéfice. Les 80 € gagnés par unité remboursent le coût fixe après 150 unités.`,
        r`150 est un nombre d'unités : en chiffre d'affaires, il faut au moins $150 \times 100 = 15\,000$ €.`] },
    { id: 'inf45', notion: 'economie', enonce: r`La responsable de TrotiGo affirme : « Passer de 1 500 à 3 000 locations par semaine doublera notre chiffre d'affaires. » Sans calcul, pourquoi est-ce faux ?`,
      choix: [r`parce que les coûts augmentent aussi avec le nombre de locations`, r`parce que $R$ est une fonction affine, avec une ordonnée à l'origine`, r`parce que le prix moyen baisse avec le volume : $R(x) = x \times p(x)$ n'est pas proportionnel à $x$`], bonne: 2,
      pourquoi: [r`Les coûts jouent sur le bénéfice, pas sur le chiffre d'affaires. Le CA ne double pas pour une autre raison : le prix moyen baisse.`,
        r`$R(x) = 14x - 0{,}2x^2$ est du second degré, pas affine. Et même une fonction affine ne double pas forcément quand $x$ double.`,
        r`Le volume double, mais chaque location rapporte moins ($p(15) = 11$ €, $p(30) = 8$ €) : le CA passe de 165 à 240 centaines d'euros.`] },
    { id: 'inf46', notion: 'economie', enonce: r`Pour 100 unités produites, le coût moyen est de 45 €. Cela signifie que :`,
      choix: [r`produire ces 100 unités coûte 4 500 € au total`, r`la 100e unité a coûté 45 €`, r`chaque unité coûte toujours 45 €, quelle que soit la production`], bonne: 0,
      pourquoi: [r`$CM(100) = \dfrac{C(100)}{100} = 45$, donc $C(100) = 4\,500$ €.`,
        r`Le coût de la dernière unité est le coût <b>marginal</b> (chapitre Dérivées). Le coût moyen répartit le total sur les 100 unités.`,
        r`Le coût moyen change avec la production (il baisse quand le coût fixe se répartit sur plus d'unités). 45 € vaut pour 100 unités.`] },
    // Questions d'interprétation, complément (ajout du 4 décembre)
    { id: 'ixf1', notion: 'composee', enonce: r`Dans une usine, $f(x)$ est la production (en unités) obtenue avec $x$ ouvriers, et $C(q)$ le coût (en €) de $q$ unités produites. Quelle fonction donne le coût en fonction du nombre d'ouvriers ?`,
      choix: [r`$(f \circ C)(x)$ : on calcule d'abord un coût, puis une production`, r`$(C \circ f)(x)$ : on calcule d'abord la production, puis son coût`, r`$C(x) \times f(x)$ : le coût multiplié par la production`], bonne: 1,
      pourquoi: [r`$f \circ C$ applique d'abord $C$ à $x$ : on calculerait le coût de « $x$ unités » alors que $x$ compte des ouvriers, puis on donnerait des euros à $f$, qui attend des ouvriers. Les unités ne collent pas.`,
        r`Ouvriers → production avec $f$, puis production → coût avec $C$ : $(C \circ f)(x) = C\big(f(x)\big)$. Dans $C \circ f$, $f$ agit en premier.`,
        r`Composer n'est pas multiplier : un coût multiplié par une production donne des « euros × unités », sans signification ici. On applique $C$ au <b>résultat</b> de $f$.`] },
    { id: 'ixf2', notion: 'composee', visuel: ivCourbe([0, 6.5], [0, 7], [{ f: x => (x >= 0 && x <= 6 ? 6 - x : NaN), nom: 'f', nomEn: .15 }]),
      enonce: r`La droite est la courbe de $f(x) = 6 - x$ sur $[0\,;6]$. On pose $g(y) = \sqrt{y - 2}$. Pour quelles valeurs de $x$ le nombre $(g \circ f)(x)$ existe-t-il ?`,
      choix: [r`$[0\,;4]$`, r`$[2\,;6]$`, r`$[4\,;6]$`], bonne: 0,
      pourquoi: [r`Il faut $f(x) \ge 2$ pour que la racine existe : la droite doit être à une hauteur d'au moins 2, ce qui arrive pour $x \le 4$. Sur $[0\,;6]$, cela donne $[0\,;4]$.`,
        r`Tu as appliqué la condition de $g$ à $x$ ($x \ge 2$). Mais $g$ reçoit $f(x)$, pas $x$ : c'est $f(x)$ qui doit valoir au moins 2.`,
        r`Sur $]4\,;6]$, la droite est <b>sous</b> la hauteur 2 : $f(x) - 2 < 0$ et la racine n'existe pas. C'est la zone interdite, pas la zone permise.`] },
    { id: 'ixf3', notion: 'composee', enonce: r`Un magasin applique à un prix hors taxe $x$ une remise de 10 %, $r(x) = 0{,}9x$, et la TVA de 20 %, $t(x) = 1{,}2x$. Un vendeur se demande si l'ordre change le prix final. Que lui répondre ?`,
      choix: [r`l'ordre compte toujours, puisque $g \circ f \neq f \circ g$`, r`mieux vaut appliquer la remise après la TVA : elle porte alors sur un prix plus élevé`, r`l'ordre ne change rien ici : les deux donnent $1{,}08\,x$`], bonne: 2,
      pourquoi: [r`Le cours dit « en général » : $g \circ f$ et $f \circ g$ diffèrent souvent, pas toujours. Ici $r(t(x)) = 0{,}9 \times 1{,}2x$ et $t(r(x)) = 1{,}2 \times 0{,}9x$ : c'est le même nombre.`,
        r`La remise est alors plus grosse en euros, mais la TVA a porté sur un prix non remisé : les deux effets se compensent exactement, car $0{,}9 \times 1{,}2 = 1{,}2 \times 0{,}9$.`,
        r`Deux pourcentages successifs se multiplient, et l'ordre d'une multiplication ne compte pas : $(r \circ t)(x) = (t \circ r)(x) = 1{,}08\,x$. Avec une remise fixe en euros, l'ordre compterait.`] },
    { id: 'ixf4', notion: 'composee', enonce: r`$q(t)$ est la quantité vendue le mois $t$ et $R(q)$ la recette pour $q$ unités vendues. $R$ est strictement croissante et les ventes $q$ baissent de mois en mois. Comment évolue la recette mensuelle $(R \circ q)(t)$ ?`,
      choix: [r`elle baisse de mois en mois`, r`elle augmente, puisque $R$ est croissante`, r`on ne peut rien dire sans les formules de $R$ et de $q$`], bonne: 0,
      pourquoi: [r`Quand $t$ augmente, $q(t)$ baisse ; comme $R$ est croissante, une quantité plus petite donne une recette plus petite. $R \circ q$ est décroissante.`,
        r`$R$ croissante veut dire : plus on vend, plus la recette est grande. Mais ici on vend de moins en moins : la recette suit les ventes, elle baisse.`,
        r`Les sens de variation suffisent : $t$ augmente, donc $q(t)$ baisse, donc $R(q(t))$ baisse. Les formules ne servent que pour les valeurs.`] },
    { id: 'ixf5', notion: 'composee', visuel: ivCourbe([0, 50], [0, 16], [{ f: x => 0.85 * pTroti(x), nom: 'prix net', nomEn: .98, nomDessous: true }, { f: pTroti, pointille: true, nom: 'prix p(x)', nomEn: .98 }], { axes: ['x (centaines)', '€'] }),
      enonce: r`TrotiGo : la droite en pointillé est le prix moyen $p(x) = 14 - 0{,}2x$ (en €), l'autre le prix net $(n \circ p)(x) = 0{,}85\,p(x)$ après la commission de 15 %. Pourquoi l'écart entre les deux droites diminue-t-il quand $x$ augmente ?`,
      choix: [r`la commission est un pourcentage du prix, et le prix baisse quand le volume augmente`, r`la commission baisse de 0,20 € par centaine de locations, comme le prix`, r`la droite du prix net descend plus vite que celle du prix`], bonne: 0,
      pourquoi: [r`L'écart est la commission, $0{,}15\,p(x)$ : 15 % d'un prix qui baisse. Il passe de 2,10 € pour $x = 0$ à 0,60 € pour $x = 50$.`,
        r`La commission baisse de $0{,}15 \times 0{,}2 = 0{,}03$ € par centaine, pas de 0,20 €. C'est le prix qui baisse de 0,20 €.`,
        r`C'est l'inverse : la pente du prix net, $0{,}85 \times (-0{,}2) = -0{,}17$, est plus douce que celle du prix, $-0{,}2$. C'est justement pour cela que les droites se rapprochent.`] },
    { id: 'ixf6', notion: 'reciproque', visuel: ivCourbe([0, 50], [0, 260], [{ f: rTroti, nom: 'R(x)', nomEn: .9 }], { axes: ['x (centaines)', 'R (centaines d\'€)'] }),
      enonce: r`La courbe donne le chiffre d'affaires $R(x) = 14x - 0{,}2x^2$ de TrotiGo sur $[0\,;50]$. Pourquoi $R$ n'est-elle pas une bijection de $[0\,;50]$ sur l'ensemble des valeurs qu'elle prend ?`,
      choix: [r`parce que $R$ n'est pas une fonction affine`, r`parce que certains chiffres d'affaires, comme 300, ne sont jamais atteints`, r`parce qu'un même chiffre d'affaires peut correspondre à deux volumes différents`], bonne: 2,
      pourquoi: [r`Être affine n'est pas une condition : $x^2$ sur $\mathbb{R}_+$ est une bijection sans être affine. Le problème est qu'une valeur est atteinte deux fois.`,
        r`On ne vise que les valeurs que $R$ <b>prend</b> : 300 n'en fait pas partie, ce n'est donc pas un obstacle. L'obstacle, c'est une valeur atteinte deux fois.`,
        r`Une droite horizontale à la hauteur 200 coupe la courbe deux fois : $R(20) = R(50) = 200$. Connaissant le chiffre d'affaires, on ne saurait pas quel volume retrouver.`] },
    { id: 'ixf7', notion: 'reciproque', enonce: r`L'aire d'un carré de côté $x$ (en m) est $A(x) = x^2$. Un architecte veut retrouver le côté à partir de l'aire. Pourquoi est-ce possible, alors que $x \mapsto x^2$ n'est pas une bijection de $\mathbb{R}$ dans $\mathbb{R}$ ?`,
      choix: [r`parce que l'équation $x^2 = A$ a une seule solution, $\sqrt{A}$`, r`parce qu'un côté est positif : sur $[0\,;+\infty[$, le carré est une bijection, de réciproque la racine carrée`, r`parce que l'équation $x^2 = A$ a deux solutions, et l'architecte peut prendre l'une ou l'autre`], bonne: 1,
      pourquoi: [r`Dans $\mathbb{R}$, $x^2 = A$ (avec $A > 0$) a <b>deux</b> solutions, $\sqrt{A}$ et $-\sqrt{A}$. C'est le contexte, un côté positif, qui permet d'écarter $-\sqrt{A}$.`,
        r`En se limitant aux $x \ge 0$, chaque aire a un unique côté : le carré est une bijection de $\mathbb{R}_+$ dans $\mathbb{R}_+$, et sa réciproque donne le côté $\sqrt{A}$.`,
        r`Une réciproque doit donner <b>un seul</b> antécédent, et $-\sqrt{A}$ n'est pas un côté possible. C'est parce qu'on travaille sur $\mathbb{R}_+$ que la réponse est unique.`] },
    { id: 'ixf8', notion: 'reciproque', enonce: r`Une banque change $x$ euros en $d(x) = 1{,}1x$ dollars, et $y$ dollars en $e(y) = \dfrac{y}{1{,}15}$ euros. La fonction $e$ est-elle la réciproque de $d$ ?`,
      choix: [r`oui, puisqu'elle convertit dans l'autre sens, des dollars vers les euros`, r`non : $(e \circ d)(x) \neq x$, on ne retrouve pas ses euros`, r`non : la réciproque de $d$ serait $\dfrac{1}{d(x)} = \dfrac{1}{1{,}1x}$`], bonne: 1,
      pourquoi: [r`Aller dans l'autre sens ne suffit pas : la réciproque doit <b>ramener au point de départ</b>. 100 € donnent 110 dollars, qui ne redonnent qu'environ 95,65 €.`,
        r`La réciproque de $d$ est $d^{-1}(y) = \dfrac{y}{1{,}1}$, celle qui vérifie $d^{-1}(d(x)) = x$. Avec $e$, $e(d(x)) = \dfrac{1{,}1}{1{,}15}\,x \approx 0{,}957\,x$ : l'écart entre les deux taux est la marge de la banque.`,
        r`$f^{-1}$ n'est pas $\dfrac{1}{f}$. La réciproque de $d$ défait la multiplication par 1,1 : $d^{-1}(y) = \dfrac{y}{1{,}1}$. Et $e$ n'est pas celle-là non plus.`] },
    { id: 'ixf9', notion: 'reciproque', visuel: ivCourbe([0, 5], [0, 5], [{ f: x => 0.5 * x * x + 1, nom: 'f', nomEn: .5 }, { f: x => (x >= 1 ? Math.sqrt(2 * (x - 1)) : NaN), nom: 'A', nomEn: .96 }, { f: x => 1 / (0.5 * x * x + 1), nom: 'B', nomEn: .96 }, { f: x => x, pointille: true, nom: 'y = x', nomEn: .8 }]),
      enonce: r`La courbe bleue est celle de $f(x) = 0{,}5x^2 + 1$ sur $[0\,;+\infty[$. Laquelle des courbes grises A ou B est celle de sa réciproque $f^{-1}$ ?`,
      choix: [r`B, car $f^{-1}$ s'obtient en calculant $\dfrac{1}{f}$`, r`aucune : $f$ n'est pas affine, elle n'a donc pas de réciproque`, r`A, symétrique de la courbe de $f$ par rapport à la droite $y = x$`], bonne: 2,
      pourquoi: [r`B est la courbe de $\dfrac{1}{f}$, pas de $f^{-1}$ : ici le $-1$ ne désigne pas un inverse. Par exemple $f(2) = 3$, donc $f^{-1}(3) = 2$ ; or B ne passe pas par $(3 ; 2)$.`,
        r`$f$ est strictement croissante sur $[0\,;+\infty[$ : chaque valeur atteinte l'est une seule fois. C'est une bijection sur son image, même sans être affine.`,
        r`Si $(x ; y)$ est sur la courbe de $f$, alors $(y ; x)$ est sur celle de $f^{-1}$ : on échange les coordonnées, ce qui revient à un miroir par rapport à $y = x$. $f(2) = 3$, et A passe bien par $(3 ; 2)$.`] },
    { id: 'ixf10', notion: 'reciproque', enonce: r`La demande $q = D(p)$ d'un produit est strictement décroissante en son prix $p$, et $D$ est une bijection. Que peut-on dire de la demande inverse $p = D^{-1}(q)$ ?`,
      choix: [r`elle est décroissante : pour vendre davantage d'unités, il faut baisser le prix`, r`elle est croissante, car une réciproque inverse le sens de variation`, r`elle est croissante : pour vendre davantage d'unités, il faut augmenter le prix`], bonne: 0,
      pourquoi: [r`Si $q_1 < q_2$, les prix correspondants vérifient $p_1 > p_2$ (un prix plus haut donnerait une demande plus faible). $D^{-1}$ a le même sens de variation que $D$ : décroissante.`,
        r`La réciproque <b>garde</b> le sens de variation : sa courbe est le miroir de celle de $D$ par rapport à $y = x$, et le miroir d'une courbe qui descend descend aussi.`,
        r`C'est contraire à la loi de la demande : plus le prix est haut, moins on vend. Pour écouler plus d'unités, il faut un prix plus bas.`] },
    { id: 'ixf11', notion: 'polynomes', enonce: r`Le bénéfice d'une entreprise est $B(x) = -0{,}5(x - 40)^2$ (en k€) pour $x$ unités produites ; son discriminant est nul. Concrètement :`,
      choix: [r`l'entreprise devient rentable à partir de 40 unités, la racine de $B$`, r`elle ne gagne jamais d'argent : au mieux, à 40 unités, elle est à l'équilibre`, r`le bénéfice maximal est de 40 k€, atteint au sommet de la parabole`], bonne: 1,
      pourquoi: [r`40 est une racine double : la parabole, tournée vers le bas, touche l'axe en 40 sans le traverser. Au-delà de 40, le bénéfice redevient négatif.`,
        r`Un carré est positif ou nul, donc $-0{,}5(x - 40)^2 \le 0$ : jamais de bénéfice. Le maximum, 0, est atteint pour l'unique racine (double) $x = 40$.`,
        r`40 est une quantité, l'abscisse du sommet. Le bénéfice maximal est $B(40) = 0$ k€.`] },
    { id: 'ixf12', notion: 'polynomes', visuel: ivCourbe([-3.5, 3], [-4, 6], [{ f: x => 0.5 * (x + 2) * (x - 1) ** 2, nom: 'Cf', nomEn: .9 }]),
      enonce: r`Voici la courbe d'un polynôme $f$ de degré 3 : elle traverse l'axe horizontal en $-2$ et le touche en $1$ sans le traverser. Quelle écriture (avec $a$ un réel non nul) est compatible ?`,
      choix: [r`$a(x + 2)(x - 1)$`, r`$a(x - 2)(x + 1)^2$`, r`$a(x + 2)(x - 1)^2$`], bonne: 2,
      pourquoi: [r`C'est un polynôme de degré 2 : il manque un facteur. Un degré 3 demande trois facteurs du premier degré, et la courbe n'a que deux racines : l'une compte double.`,
        r`Attention aux signes : la racine $-2$ donne le facteur $(x + 2)$ et la racine 1 le facteur $(x - 1)$. Ici les signes sont inversés.`,
        r`Racines $-2$ et $1$, degré 3 : une racine est double. C'est celle où la courbe touche l'axe sans le traverser, comme une parabole de discriminant nul : d'où $(x - 1)^2$.`] },
    { id: 'ixf13', notion: 'polynomes', enonce: r`Le prix unitaire est une fonction affine décroissante du volume : $p(x) = ax + b$ avec $a < 0$ et $b > 0$. Sans calcul, que peut-on dire du chiffre d'affaires $R(x) = x \times p(x)$ ?`,
      choix: [r`$R$ est de degré 2 avec $a < 0$ devant $x^2$ : le chiffre d'affaires passe par un maximum`, r`$R$ est affine, comme $p$, puisqu'on multiplie seulement par $x$`, r`$R$ est de degré 2 et sa courbe est tournée vers le haut, car $b > 0$`], bonne: 0,
      pourquoi: [r`$R(x) = ax^2 + bx$ : degré 2, coefficient de $x^2$ égal à $a < 0$. Parabole tournée vers le bas : le CA monte, atteint un maximum, puis baisse. C'est le cas de TrotiGo.`,
        r`Multiplier par $x$ augmente le degré de 1 : $x \times (ax + b) = ax^2 + bx$, de degré 2.`,
        r`L'orientation de la parabole dépend du coefficient de $x^2$, ici $a < 0$, pas de $b$. Elle est tournée vers le bas.`] },
    { id: 'ixf14', notion: 'variations', enonce: r`Le coût de non-qualité $c(e)$ d'une pièce dépend de l'écart $e$ (en mm) entre sa longueur et la cote prévue ($e > 0$ : trop longue, $e < 0$ : trop courte). On sait que $c$ est paire. Concrètement :`,
      choix: [r`le coût est nul quand l'écart est nul, car la pièce est alors parfaite`, r`une pièce trop longue de 2 mm coûte autant qu'une trop courte de 2 mm`, r`plus l'écart est grand, plus le coût est élevé, dans un sens comme dans l'autre`], bonne: 1,
      pourquoi: [r`Paire veut dire $c(-e) = c(e)$ : cela ne dit rien de la valeur en 0. $c(e) = e^2 + 5$ est paire et vaut 5 en 0.`,
        r`$c(-2) = c(2)$ : un écart de 2 mm coûte la même chose dans un sens ou dans l'autre. La courbe est symétrique par rapport à l'axe des ordonnées.`,
        r`Ce serait une information sur les <b>variations</b>, pas sur la parité. La parité compare $e$ et $-e$, pas deux écarts de tailles différentes.`] },
    { id: 'ixf15', notion: 'variations', enonce: r`Une pièce est assemblée à partir de deux éléments dont les erreurs de longueur $e_1$ et $e_2$ vérifient $|e_1| \le 2$ mm et $|e_2| \le 3$ mm. L'erreur totale est $e_1 + e_2$. Que garantit l'inégalité triangulaire ?`,
      choix: [r`$|e_1 + e_2| = 5$ mm`, r`$|e_1 + e_2| \ge 1$ mm`, r`$|e_1 + e_2| \le 5$ mm`], bonne: 2,
      pourquoi: [r`5 mm est le pire cas, quand les deux erreurs sont maximales et dans le même sens. Avec $e_1 = 1$ et $e_2 = -1$, l'erreur totale est nulle.`,
        r`Les erreurs peuvent se compenser : $e_1 = 2$ et $e_2 = -2$ donnent une erreur totale nulle. Aucune erreur minimale n'est garantie.`,
        r`$|e_1 + e_2| \le |e_1| + |e_2| \le 2 + 3 = 5$ : l'erreur totale ne dépasse jamais 5 mm, quel que soit le sens des erreurs.`] },
    { id: 'ixf16', notion: 'variations', visuel: ivCourbe([0, 10], [0, 27], [{ f: x => 0.15 * x ** 3 - 1.8 * x * x + 5.4 * x + 1, nom: 'B(x)', nomEn: .9 }], { axes: ['x (centaines)', 'B (k€)'] }),
      enonce: r`La courbe donne le bénéfice $B$ (en k€) d'une entreprise pour une production $x \in [0\,;10]$ (en centaines). Un consultant affirme : « le bénéfice est maximal pour $x = 2$, puisque la courbe y fait un sommet. » Qu'en penser ?`,
      choix: [r`il a tort : sur $[0\,;10]$, le maximum est atteint en $x = 10$`, r`il a raison : un maximum est un point où la courbe change de sens`, r`il a tort : il n'y a pas de maximum, puisque la courbe redescend puis remonte`], bonne: 0,
      pourquoi: [r`Le maximum est la plus grande valeur sur <b>tout</b> l'intervalle. Le sommet en $x = 2$ est seulement plus haut que ses voisins ; à l'extrémité $x = 10$, la courbe monte bien plus haut.`,
        r`Changer de sens donne un sommet <b>local</b>. Pour le maximum sur $[0\,;10]$, il faut comparer toutes les valeurs, extrémités comprises : $B(10)$ dépasse largement $B(2)$.`,
        r`Sur l'intervalle fermé $[0\,;10]$, la courbe a bien un point le plus haut : à l'extrémité $x = 10$. Un maximum n'est pas forcément un sommet.`] },
    { id: 'ixf17', notion: 'signe', enonce: r`Deux produits ont pour bénéfices $B_1(x) = 100 - (x - 20)^2$ et $B_2(x) = 100 - 3(x - 20)^2$, de même sommet $(20 ; 100)$. Lequel est rentable sur la plus large plage de production ?`,
      choix: [r`le second, car son coefficient 3 est plus grand`, r`le premier : son coefficient plus petit donne une parabole plus ouverte`, r`aucun : même sommet, donc même zone de rentabilité`], bonne: 1,
      pourquoi: [r`Le coefficient 3 fait <b>baisser</b> $B_2$ trois fois plus vite quand on s'éloigne de 20 : sa zone positive est plus étroite (environ $20 \pm 5{,}8$, contre $20 \pm 10$).`,
        r`$B_1 > 0 \iff (x - 20)^2 < 100 \iff 10 < x < 30$. Pour $B_2$, il faut $(x - 20)^2 < \dfrac{100}{3}$, soit environ $14{,}2 < x < 25{,}8$. La parabole de $B_1$ est plus ouverte.`,
        r`Le sommet donne le maximum, pas la largeur de la zone positive : celle-ci dépend aussi du coefficient devant le carré.`] },
    { id: 'ixf18', notion: 'signe', visuel: ivCourbe([-3, 6], [-6, 5], [{ f: x => -0.5 * (x + 1) * (x - 4), nom: 'Cf', nomEn: .85 }]),
      enonce: r`Voici la courbe d'un polynôme $f(x) = ax^2 + bx + c$. Quels sont les signes de $a$ et de son discriminant $\Delta$ ?`,
      choix: [r`$a > 0$ et $\Delta > 0$, car la courbe est au-dessus de l'axe au milieu`, r`$a < 0$ et $\Delta < 0$, car le sommet est au-dessus de l'axe`, r`$a < 0$ et $\Delta > 0$`], bonne: 2,
      pourquoi: [r`Positive entre les racines et négative à l'extérieur : à l'extérieur des racines, $f$ a le signe de $a$, donc $a < 0$. La parabole est tournée vers le bas.`,
        r`$\Delta < 0$ voudrait dire aucune racine : la courbe ne couperait jamais l'axe. Ici elle le coupe deux fois.`,
        r`Parabole tournée vers le bas : $a < 0$. Deux points d'intersection avec l'axe horizontal : deux racines, donc $\Delta > 0$.`] },
    { id: 'ixf19', notion: 'signe', enonce: r`Le coût de stockage est $C(x) = x^2 - 10x + 40$ (en k€) pour $x$ milliers d'unités. Respecter un budget de 24 k€ revient à $x^2 - 10x + 16 \le 0$, dont les racines sont 2 et 8. Pour quels stocks le budget est-il respecté ?`,
      choix: [r`entre 2 000 et 8 000 unités`, r`en dessous de 2 000 ou au-dessus de 8 000 unités`, r`à partir de 8 000 unités`], bonne: 0,
      pourquoi: [r`$a = 1 > 0$ : le polynôme est négatif ou nul <b>entre</b> ses racines. Le budget est tenu pour $2 \le x \le 8$, soit de 2 000 à 8 000 unités.`,
        r`À l'extérieur des racines, le polynôme a le signe de $a$, ici positif : c'est là que le budget est <b>dépassé</b>. Par exemple $C(0) = 40 > 24$.`,
        r`Au-delà de 8, le polynôme redevient positif : $C(10) = 40 > 24$. Le budget n'est tenu qu'entre les deux racines.`] },
    { id: 'ixf20', notion: 'affine', visuel: ivCourbe([0, 400], [0, 1400], [{ f: x => 2 * x + 500, nom: 'C', nomEn: .96 }, { f: x => 2 * x + 400, nom: 'A', nomEn: .7 }, { f: x => 1.5 * x + 500, nom: 'B', nomEn: .96, nomDessous: true }], { axes: ['x (unités)', '€'] }),
      enonce: r`Le coût d'une entreprise est $C(x) = 2x + 500$ (en €). Deux pistes d'économie sont tracées : baisser le loyer de 100 €, ou baisser la matière de 0,50 € par unité. Quelle droite correspond à la baisse du loyer, et quand est-ce la meilleure piste ?`,
      choix: [r`B, la moins pentue ; c'est la meilleure piste en dessous de 200 unités`, r`A, la parallèle à $C$ ; c'est la meilleure piste en dessous de 200 unités`, r`A, la parallèle à $C$ ; c'est la meilleure piste au-delà de 200 unités`], bonne: 1,
      pourquoi: [r`Le loyer est un coût <b>fixe</b> : l'ordonnée à l'origine passe de 500 à 400, la pente ne change pas. La droite moins pentue, B, correspond à la baisse de la matière (pente 1,5 au lieu de 2).`,
        r`A : $2x + 400$, parallèle à $C$ et 100 € en dessous. B : $1{,}5x + 500$. Elles se croisent quand $0{,}5x = 100$, soit $x = 200$. En dessous de 200 unités, A est plus basse : l'économie fixe de 100 € dépasse l'économie de 0,50 € par unité.`,
        r`Au-delà de 200 unités, l'économie sur la matière ($0{,}5x$) dépasse 100 € : c'est B, la moins pentue, qui passe en dessous.`] },
    { id: 'ixf21', notion: 'affine', visuel: ivCourbe([0, 160], [0, 160], [{ f: Y => 0.8 * Y + 20, nom: 'C = 0,8Y + 20', nomEn: .96, nomDessous: true }, { f: Y => Y, pointille: true, nom: 'C = Y', nomEn: .9 }], { axes: ['revenu Y', 'C'] }),
      enonce: r`La droite pleine représente la consommation $C = 0{,}8Y + 20$ d'un ménage, la droite en pointillé $C = Y$. Elles se croisent pour $Y = 100$. Que signifie ce point ?`,
      choix: [r`c'est le revenu pour lequel la consommation est maximale`, r`au-dessus de ce revenu, le ménage consomme plus que ce qu'il gagne`, r`à ce revenu, le ménage consomme tout ce qu'il gagne : son épargne est nulle`], bonne: 2,
      pourquoi: [r`La consommation est une fonction affine croissante de $Y$ ($c = 0{,}8 > 0$) : elle n'a pas de maximum. Le croisement compare $C$ et $Y$.`,
        r`C'est l'inverse : au-delà de 100, la droite de $C$ est <b>sous</b> la droite $C = Y$. Comme $c < 1$, la consommation augmente moins vite que le revenu.`,
        r`En $Y = 100$, $C = 0{,}8 \times 100 + 20 = 100 = Y$ : tout le revenu est consommé, l'épargne $Y - C$ est nulle. En dessous, $C > Y$ (le ménage puise dans son épargne) ; au-dessus, $C < Y$.`] },
    { id: 'ixf22', notion: 'economie', enonce: r`Le loyer d'un atelier augmente de 1 000 € par mois : le coût fixe passe de $CF$ à $CF + 1\,000$. Comment évolue le coût moyen $CM(x) = \dfrac{C(x)}{x}$ ?`,
      choix: [r`il augmente de 1 000 € par unité, quelle que soit la production`, r`il augmente de $\dfrac{1\,000}{x}$ € : beaucoup pour une petite production, peu pour une grande`, r`il ne change pas, puisque le coût fixe ne dépend pas de la production`], bonne: 1,
      pourquoi: [r`Les 1 000 € s'ajoutent au coût <b>total</b>, puis sont répartis sur les $x$ unités : par unité, cela fait $\dfrac{1\,000}{x}$, soit 1 € pour 1 000 unités.`,
        r`Le nouveau coût moyen vaut $\dfrac{C(x) + 1\,000}{x} = CM(x) + \dfrac{1\,000}{x}$ : +10 € par unité pour 100 unités, +1 € pour 1 000 unités. Les grosses productions absorbent mieux un coût fixe.`,
        r`Le coût fixe ne dépend pas de $x$, mais il fait partie du coût total, donc du coût moyen : $CM(x)$ augmente de $\dfrac{1\,000}{x}$.`] },
    { id: 'ixf23', notion: 'economie', enonce: r`Un café vend chaque boisson 4 € ; chacune lui coûte 1,50 € d'ingrédients, et ses coûts fixes sont de 3 000 € par mois. S'il augmente son prix (coûts inchangés), son seuil de rentabilité :`,
      choix: [r`baisse : chaque boisson rembourse une plus grande part du coût fixe`, r`augmente, car il faudra convaincre plus de clients`, r`ne change pas : il ne dépend que du coût fixe`], bonne: 0,
      pourquoi: [r`Seuil : $(\text{prix} - 1{,}5) \times q = 3\,000$. À 4 €, chaque boisson rapporte 2,50 € au-delà des ingrédients : $q = 1\,200$. À 5 €, elle rapporte 3,50 € : $q \approx 857$. Il faut moins de boissons.`,
        r`Le seuil est le nombre de boissons qui couvre les coûts <b>à prix donné</b> ; une éventuelle baisse de la demande est une autre question. Mathématiquement, $q = \dfrac{3\,000}{\text{prix} - 1{,}5}$ baisse quand le prix monte.`,
        r`Le seuil dépend du coût fixe <b>et</b> de ce que rapporte chaque boisson : $q = \dfrac{3\,000}{\text{prix} - 1{,}5}$. Changer le prix change le seuil.`] },
    { id: 'ixf24', notion: 'domaine', enonce: r`Le temps d'attente moyen à un guichet est $T(x) = \dfrac{10}{20 - x}$ minutes quand arrivent $x$ clients par heure. Quelle interprétation de la valeur interdite $x = 20$ est correcte ?`,
      choix: [r`à 20 clients par heure, il n'y a plus d'attente : on diviserait 10 par 0, ce qui donne 0`, r`20 est la seule valeur exclue : pour 25 clients par heure, le modèle reste valable`, r`20 clients par heure est la capacité du guichet : l'attente explose quand $x$ s'en approche`], bonne: 2,
      pourquoi: [r`Diviser par 0 ne donne pas 0 : c'est impossible. Et près de 20, $T(x)$ est énorme : $T(19{,}9) = 100$ minutes.`,
        r`La formule donne $T(25) = \dfrac{10}{-5} = -2$ : un temps négatif n'a pas de sens. Mathématiquement seul 20 est exclu, mais le contexte limite le modèle à $0 \le x < 20$.`,
        r`Quand $x$ approche 20, le dénominateur $20 - x$ approche 0 et $T(x)$ explose : $T(19) = 10$ min, $T(19{,}9) = 100$ min. 20 clients par heure, c'est la capacité maximale du guichet.`] },
  ],
};
