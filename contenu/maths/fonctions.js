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
          question: { enonce: r`D'après la courbe ci-contre, sur l'intervalle $[-2\,;2]$ la fonction $f$ est :`, choix: ['décroissante', 'croissante', 'ni croissante ni décroissante'], bonne: 0,
            pourquoi: [r`De $x = -2$ à $x = 2$, la courbe descend de 3 jusqu'à $-1$.`,
              r`Elle est croissante avant $-2$ et après $2$. Entre les deux, la courbe descend de 3 à $-1$.`,
              r`C'est vrai sur $[-4\,;4]$ tout entier, où elle change de sens. Mais sur $[-2\,;2]$ seulement, elle ne fait que descendre.`] },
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
          question: { enonce: r`La fonction $g(x) = -3x + 5$ est :`, choix: [r`strictement décroissante sur $\mathbb{R}$`, r`strictement croissante sur $\mathbb{R}$`, r`constante sur $\mathbb{R}$`], bonne: 0,
            pourquoi: [r`La pente est $a = -3$, négative : la droite descend.`,
              r`Tu as peut-être regardé $b = 5$, qui est positif. C'est le signe de la pente $a = -3$ qui compte : négative, donc décroissante.`,
              r`Une fonction affine n'est constante que si $a = 0$. Ici $a = -3$.`] },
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
          question: { enonce: r`Le discriminant de $f(x) = x^2 + x - 6$ vaut :`, choix: ['$25$', '$-23$', '$5$'], bonne: 0,
            pourquoi: [r`$\Delta = 1^2 - 4 \times 1 \times (-6) = 1 + 24 = 25$.`,
              r`Erreur de signe : $c = -6$, donc $-4ac = -4 \times 1 \times (-6) = +24$. On obtient $1 + 24$, pas $1 - 24$.`,
              r`5 est $\sqrt{\Delta}$, pas $\Delta$. Le discriminant vaut $25$ ; c'est sa racine carrée, 5, qu'on utilise ensuite dans les formules des racines.`] },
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
          question: { enonce: r`Le polynôme $f(x) = x^2 + x - 6$ a pour racines $-3$ et $2$. On a $f(x) < 0$ pour :`, choix: [r`$x \in \;]-3\,;2[$`, r`$x < -3$ ou $x > 2$`, r`tout réel $x$`], bonne: 0,
            pourquoi: [r`$a = 1 > 0$ : $f(x)$ est du signe opposé à $a$, donc négatif, entre les racines.`,
              r`C'est là que $f(x)$ est <b>positif</b>. À l'extérieur des racines, $f(x)$ est du signe de $a = 1$.`,
              r`« Du signe de $a$ partout » ne vaut que si $\Delta \le 0$. Ici il y a deux racines, donc le signe change. Et $f(3) = 6 > 0$.`] },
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
    { id: 'dm3', notion: 'domaine', enonce: r`L'ensemble de définition de $f(x) = \dfrac{2x+3}{x-1}$ est :`, choix: [r`$\mathbb{R} \setminus \{1\}$`, r`$\mathbb{R} \setminus \left\{-\dfrac{3}{2}\right\}$`, r`$\mathbb{R} \setminus \{-1\}$`], bonne: 0,
      pourquoi: [r`Le dénominateur $x - 1$ s'annule pour $x = 1$.`, r`$-\dfrac{3}{2}$ annule le <b>numérateur</b> : là, $f$ vaut simplement 0. C'est le dénominateur qui ne doit pas s'annuler.`, r`Erreur de signe : $x - 1 = 0$ donne $x = 1$, pas $-1$.`] },
    { id: 'dm4', notion: 'domaine', enonce: r`Soit $f(x) = \dfrac{2x+3}{x-1}$. L'image de $-1$ est :`, choix: [r`$-\dfrac{1}{2}$`, r`$\dfrac{1}{2}$`, r`$-\dfrac{5}{2}$`], bonne: 0,
      pourquoi: [r`$f(-1) = \dfrac{-2 + 3}{-1 - 1} = \dfrac{1}{-2}$.`, r`Le dénominateur vaut $(-1) - 1 = -2$, pas 2 : le résultat est négatif.`, r`Au numérateur, $2 \times (-1) = -2$, donc $-2 + 3 = 1$ et non 5.`],
      correction: [[r`On remplace chaque $x$ par $(-1)$.`, r`f(-1) = \dfrac{2 \times (-1) + 3}{(-1) - 1}`], [r`On calcule en haut et en bas.`, r`f(-1) = \dfrac{1}{-2} = -\dfrac{1}{2}`]] },
    { id: 'dm5', notion: 'domaine', enonce: r`Soit $f(x) = \dfrac{2x+3}{x-1}$. L'antécédent de $5$ par $f$ est :`, choix: [r`$\dfrac{8}{3}$`, r`$\dfrac{13}{4}$`, r`$\dfrac{2}{3}$`], bonne: 0,
      pourquoi: [r`On résout $f(x) = 5$ : $2x + 3 = 5x - 5$, donc $3x = 8$.`, r`Tu as calculé $f(5) = \dfrac{13}{4}$ : c'est l'<b>image</b> de 5. Pour un antécédent, on résout $f(x) = 5$.`, r`Erreur de signe en regroupant : $2x + 3 = 5x - 5$ donne $3 + 5 = 3x$, soit $8 = 3x$, et non $2 = 3x$.`],
      correction: [[r`Chercher un antécédent de 5, c'est résoudre $f(x) = 5$.`, r`\dfrac{2x+3}{x-1} = 5`], [r`On multiplie par $x - 1$.`, r`2x + 3 = 5x - 5`], [r`On regroupe.`, r`8 = 3x \iff x = \dfrac{8}{3}`]] },
    { id: 'dm6', notion: 'domaine', enonce: r`L'ensemble de définition de $f(x) = \dfrac{x^2+x-12}{x^2-3x+2}$ est :`, choix: [r`$\mathbb{R} \setminus \{1\,;2\}$`, r`$\mathbb{R} \setminus \{-4\,;3\}$`, r`$\mathbb{R} \setminus \{-2\,;-1\}$`], bonne: 0,
      pourquoi: [r`Le dénominateur $x^2 - 3x + 2$ s'annule pour $x = 1$ et $x = 2$.`, r`$-4$ et $3$ sont les racines du <b>numérateur</b>. Elles ne posent aucun problème : $f$ y vaut 0. On retire les racines du dénominateur.`, r`Erreur de signe sur les racines : $x^2 - 3x + 2 = (x - 1)(x - 2)$, qui s'annule en $1$ et $2$.`],
      correction: [[r`On cherche où le dénominateur s'annule.`, r`x^2 - 3x + 2 = 0 \qquad \Delta = 9 - 8 = 1`], [r`Deux racines.`, r`x = \dfrac{3 - 1}{2} = 1 \qquad x = \dfrac{3 + 1}{2} = 2`], [r`On les retire.`, r`D_f = \mathbb{R} \setminus \{1\,;2\}`]] },
    { id: 'dm7', notion: 'domaine', enonce: r`La fonction $f(x) = \sqrt{x - 3}$ est définie sur :`, choix: [r`$[3\,;+\infty[$`, r`$\mathbb{R} \setminus \{3\}$`, r`$[-3\,;+\infty[$`], bonne: 0,
      pourquoi: [r`Il faut $x - 3 \ge 0$, donc $x \ge 3$. La valeur 3 est acceptée : $\sqrt{0} = 0$.`, r`Tu as traité la racine comme une division. Ici il ne s'agit pas d'éviter 0, mais d'éviter les négatifs : il faut $x - 3 \ge 0$.`, r`Erreur de signe : $x - 3 \ge 0$ donne $x \ge 3$, pas $x \ge -3$.`] },
    { id: 'dm8', notion: 'domaine', enonce: r`Soit $f$ de $\mathbb{N}$ dans $\mathbb{N}$ définie par $f(x) = 2x$. L'image de $f$, notée $\text{Im}(f)$, est :`, choix: ["l'ensemble des entiers pairs", r`$\mathbb{N}$ tout entier`, "l'ensemble des entiers impairs"], bonne: 0,
      pourquoi: [r`Les résultats possibles sont $0, 2, 4, 6\ldots$`, r`$\mathbb{N}$ est le domaine de définition $D_f$. L'image est l'ensemble des <b>résultats</b> : un double est toujours pair, donc 3 par exemple n'est jamais atteint.`, r`Le double d'un entier est toujours pair : aucun entier impair n'est atteint.`] },
    { id: 'dm9', notion: 'domaine', enonce: r`Chercher les antécédents de $5$ par une fonction $f$, c'est :`, choix: [r`résoudre l'équation $f(x) = 5$`, r`calculer $f(5)$`, r`calculer $\dfrac{1}{f(5)}$`], bonne: 0,
      pourquoi: [r`On cherche les $x$ dont l'image vaut 5.`, r`$f(5)$ est l'<b>image</b> de 5. Pour un antécédent, 5 est le résultat, pas le point de départ.`, r`Aucun rapport avec l'inverse. Un antécédent de 5 est un $x$ tel que $f(x) = 5$.`] },
    { id: 'dmg1', notion: 'domaine', gen: () => {
      let a, b, c, k; do { a = entier(1, 3); b = entier(2, 5); c = entier(1, 9); k = entier(1, 4); } while (a * k === b);
      const bon = a * k * k + b * k + c;
      return { enonce: r`Soit $f(x) = ${poly(a, -b, c)}$. L'image de $-${k}$ est :`, choix: [`$${bon}$`, `$${-a * k * k + b * k + c}$`, `$${a * k * k - b * k + c}$`], bonne: 0,
        pourquoi: [r`$(-${k})^2 = ${k * k}$ et $-${b} \times (-${k}) = +${b * k}$.`,
          r`Tu as pris $(-${k})^2 = -${k * k}$. Un carré est toujours positif : $(-${k})^2 = ${k * k}$. Mets des parenthèses autour du nombre négatif.`,
          r`Erreur de signe sur le terme en $x$ : $-${b} \times (-${k}) = +${b * k}$, moins par moins donne plus.`],
        correction: [[r`On remplace chaque $x$ par $(-${k})$, avec des parenthèses.`, r`f(-${k}) = ${a === 1 ? '' : a + r` \times `}(-${k})^2 - ${b} \times (-${k}) + ${c}`], [r`On calcule terme par terme.`, r`f(-${k}) = ${a * k * k} + ${b * k} + ${c} = ${bon}`]] };
    } },
    { id: 'dmg2', notion: 'domaine', gen: () => {
      let p, q; do { p = entier(1, 9); q = tirer([-6, -5, -4, -3, -2, -1, 1, 2, 3, 4, 5, 6]); } while (p === Math.abs(q));
      return { enonce: r`La fonction $f(x) = \dfrac{x + ${p}}{x ${signe(-q)}}$ est définie sur :`, choix: [r`$\mathbb{R} \setminus \{${q}\}$`, r`$\mathbb{R} \setminus \{${-q}\}$`, r`$\mathbb{R} \setminus \{${-p}\}$`], bonne: 0,
        pourquoi: [r`Le dénominateur $x ${signe(-q)}$ s'annule pour $x = ${q}$.`,
          r`Erreur de signe : $x ${signe(-q)} = 0$ donne $x = ${q}$, pas $${-q}$.`,
          r`$${-p}$ annule le <b>numérateur</b> : $f(${-p}) = 0$, ce qui est permis. C'est le dénominateur qui ne doit pas valoir 0.`],
        correction: [[r`On cherche la valeur qui annule le dénominateur.`, r`x ${signe(-q)} = 0 \iff x = ${q}`], [r`On la retire de $\mathbb{R}$.`, r`D_f = \mathbb{R} \setminus \{${q}\}`]] };
    } },
    { id: 'dmg3', notion: 'domaine', gen: () => {
      const a = entier(2, 5), b = entier(1, 9), x0 = entier(2, 6), y = a * x0 + b;
      return { enonce: r`Soit $f(x) = ${a}x + ${b}$. L'antécédent de $${y}$ par $f$ est :`, choix: [`$${x0}$`, `$${a * x0}$`, `$${a * y + b}$`], bonne: 0,
        pourquoi: [r`$${a}x + ${b} = ${y}$ donne $${a}x = ${y - b}$, puis $x = ${x0}$.`,
          r`Tu t'es arrêté trop tôt : $${a}x = ${y - b}$, il reste à diviser par ${a}.`,
          r`Tu as calculé $f(${y})$, l'<b>image</b> de ${y}. Pour l'antécédent, on résout $f(x) = ${y}$.`],
        correction: [[r`On résout $f(x) = ${y}$.`, r`${a}x + ${b} = ${y}`], [r`On retire ${b}, puis on divise par ${a}.`, r`${a}x = ${y - b} \iff x = ${x0}`]] };
    } },

    // Fonction composée
    { id: 'co1', notion: 'composee', source: 'prof', num: 203, enonce: r`La composée $(g \circ f)(x)$ est :`, choix: [r`$g(x) \times f(x)$`, r`$g(f(x))$`, r`$f(g(x))$`], bonne: 1,
      pourquoi: [r`Composer n'est pas multiplier : on met $f(x)$ à l'intérieur de $g$.`, r`$f$ d'abord, puis $g$.`, r`C'est $(f \circ g)(x)$. Dans $g \circ f$, c'est $f$ qui agit en premier.`] },
    { id: 'co2', notion: 'composee', enonce: r`Soient $f(x) = x + 1$ et $g(x) = x^2$. Alors $(g \circ f)(x)$ est égal à :`, choix: [r`$(x+1)^2$`, r`$x^2 + 1$`, r`$x^2(x+1)$`], bonne: 0,
      pourquoi: [r`$g(f(x)) = g(x+1) = (x+1)^2$.`, r`C'est $(f \circ g)(x) = f(x^2)$. Dans $g \circ f$, on applique $f$ d'abord, puis on élève au carré.`, r`Tu as multiplié $g(x)$ par $f(x)$. Composer, c'est remplacer $x$ par $f(x)$ dans $g$.`] },
    { id: 'co3', notion: 'composee', enonce: r`Soient $f(x) = x + 1$ et $g(x) = x^2$. Alors $(f \circ g)(3)$ vaut :`, choix: ['$10$', '$16$', '$36$'], bonne: 0,
      pourquoi: [r`$g(3) = 9$, puis $f(9) = 10$.`, r`Tu as calculé $(g \circ f)(3) = g(4) = 16$. Dans $f \circ g$, c'est $g$ qui agit en premier.`, r`Tu as multiplié $g(3) = 9$ par $f(3) = 4$. Composer n'est pas multiplier.`],
      correction: [[r`On applique d'abord $g$.`, r`g(3) = 3^2 = 9`], [r`Puis $f$ au résultat.`, r`f(9) = 9 + 1 = 10`]] },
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
    { id: 'co8', notion: 'composee', enonce: r`Dans $g \circ f$, quelle fonction applique-t-on en premier à $x$ ?`, choix: [r`$f$`, r`$g$`, "peu importe, le résultat est le même"], bonne: 0,
      pourquoi: [r`$(g \circ f)(x) = g(f(x))$ : $f$ est au contact de $x$.`, r`On lit de droite à gauche : $g(f(x))$, donc $f$ d'abord, puis $g$.`, r`L'ordre compte : avec $f(x) = x+1$ et $g(x) = x^2$, on obtient $(x+1)^2$ dans un sens et $x^2+1$ dans l'autre.`] },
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
      const a = entier(1, 9);
      return { enonce: r`Soient $f(x) = x - ${a}$ et $g(x) = \sqrt{x}$. La fonction $g \circ f$ est définie sur :`, choix: [r`$[${a}\,;+\infty[$`, r`$[-${a}\,;+\infty[$`, r`$\mathbb{R} \setminus \{${a}\}$`], bonne: 0,
        pourquoi: [r`$(g \circ f)(x) = \sqrt{x - ${a}}$ existe si $x - ${a} \ge 0$.`,
          r`Erreur de signe : $x - ${a} \ge 0$ donne $x \ge ${a}$, pas $x \ge -${a}$.`,
          r`Une racine carrée n'interdit pas seulement une valeur : elle interdit tous les $x$ pour lesquels $x - ${a}$ est négatif.`],
        correction: [[r`On écrit la composée.`, r`(g \circ f)(x) = \sqrt{x - ${a}}`], [r`Ce qui est sous la racine doit être positif ou nul.`, r`x - ${a} \ge 0 \iff x \ge ${a}`]] };
    } },

    // Bijection et réciproque
    { id: 're1', notion: 'reciproque', source: 'prof', num: 204, enonce: r`Une fonction admet une fonction réciproque si :`, choix: [r`plusieurs valeurs de $x$ ont la même image`, r`chaque image est associée à une unique valeur de $x$`, r`la fonction est constante`], bonne: 1,
      pourquoi: [r`C'est le contraire : avec deux antécédents pour une même image, on ne peut pas revenir en arrière.`, r`Un seul antécédent par image : c'est une bijection.`, r`Une fonction constante donne la même image à tous les $x$ : impossible de revenir en arrière.`] },
    { id: 're2', notion: 'reciproque', source: 'prof', num: 205, enonce: r`Soit $f(x) = 100 - 5x$ définie sur $[0\,;20]$. Alors :`, choix: ['elle admet une fonction réciproque', "elle n'admet pas de fonction réciproque", 'elle est constante'], bonne: 0,
      pourquoi: [r`$f$ est affine de pente $-5 < 0$ : strictement décroissante, donc chaque image a un seul antécédent.`, r`Une fonction strictement décroissante ne prend jamais deux fois la même valeur : c'est une bijection de $[0\,;20]$ dans $[0\,;100]$.`, r`Sa pente est $-5$, pas 0 : $f(0) = 100$ et $f(20) = 0$.`] },
    { id: 're3', notion: 'reciproque', enonce: r`L'application réciproque de $f(x) = 2x + 1$ est :`, choix: [r`$f^{-1}(y) = \dfrac{y - 1}{2}$`, r`$f^{-1}(y) = \dfrac{1}{2y + 1}$`, r`$f^{-1}(y) = \dfrac{y}{2} - 1$`], bonne: 0,
      pourquoi: [r`$y = 2x + 1 \iff x = \dfrac{y - 1}{2}$.`, r`Tu as pris l'inverse $\dfrac{1}{f}$. La réciproque n'est pas l'inverse : on isole $x$ dans $y = 2x + 1$.`, r`Ordre des opérations : on retire 1 <b>d'abord</b>, puis on divise le tout par 2. Vérifie : $f(1) = 3$, mais $\dfrac{3}{2} - 1 \neq 1$.`],
      correction: [[r`On écrit $y = f(x)$.`, r`y = 2x + 1`], [r`On isole $x$.`, r`y - 1 = 2x \iff x = \dfrac{y - 1}{2}`]] },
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
    { id: 're8', notion: 'reciproque', enonce: r`TrotiGo : $p(x)$ est le prix moyen (en €) pour $x$ centaines de locations. Que représente $p^{-1}(y)$ ?`, choix: ['le nombre de centaines de locations pour lequel le prix moyen vaut y', 'le prix moyen pour y centaines de locations', "l'inverse du prix, 1 divisé par p(y)"], bonne: 0,
      pourquoi: [r`$p^{-1}$ fait le chemin inverse : du prix vers la quantité.`, r`C'est ce que fait $p$, pas $p^{-1}$. La réciproque part d'un prix et renvoie une quantité.`, r`$p^{-1}$ n'est pas $\dfrac{1}{p}$ : c'est la fonction réciproque.`] },
    { id: 're9', notion: 'reciproque', enonce: r`Dans $\mathbb{R}$, l'équation $x^2 = 9$ a pour ensemble de solutions :`, choix: [r`$\{-3\,;3\}$`, r`$\{3\}$`, r`$\{4{,}5\}$`], bonne: 0,
      pourquoi: [r`$x = \sqrt{9}$ ou $x = -\sqrt{9}$.`, r`Tu as oublié la solution négative : $(-3)^2 = 9$ aussi.`, r`Tu as divisé par 2. Le carré se défait avec une racine carrée, pas avec une division.`] },
    { id: 're10', notion: 'reciproque', enonce: r`La fonction $f(x) = x^2$ est une bijection :`, choix: [r`de $\mathbb{R}_+$ dans $\mathbb{R}_+$`, r`de $\mathbb{R}$ dans $\mathbb{R}$`, r`de $\mathbb{R}$ dans $\mathbb{R}_+$`], bonne: 0,
      pourquoi: [r`Tout $y \ge 0$ a un seul antécédent positif : $\sqrt{y}$.`, r`Les nombres négatifs n'ont pas d'antécédent (un carré est positif), et 4 en a deux.`, r`Chaque $y > 0$ a alors <b>deux</b> antécédents, $\sqrt{y}$ et $-\sqrt{y}$. Il faut aussi restreindre le départ à $\mathbb{R}_+$.`] },
    { id: 're11', notion: 'reciproque', enonce: r`Les courbes de $f$ et de sa réciproque $f^{-1}$ sont symétriques par rapport à :`, choix: [r`la droite d'équation $y = x$`, "l'axe des ordonnées", "l'origine du repère"], bonne: 0,
      pourquoi: [r`Passer de $f$ à $f^{-1}$ échange $x$ et $y$.`, r`C'est la symétrie de la courbe d'une fonction <b>paire</b>.`, r`C'est la symétrie de la courbe d'une fonction <b>impaire</b>.`] },
    { id: 're12', notion: 'reciproque', enonce: r`$A$ est un ensemble fini à 5 éléments et il existe une bijection de $A$ dans $B$. Combien $B$ a-t-il d'éléments ?`, choix: ['5', '10', '25'], bonne: 0,
      pourquoi: [r`Une bijection apparie chaque élément de $A$ à un seul élément de $B$ : $\text{card}(A) = \text{card}(B)$.`, r`Chaque élément de $B$ a <b>un seul</b> antécédent, pas deux : il y en a autant que dans $A$.`, r`On ne compte pas des couples : chaque élément de $A$ est associé à un seul élément de $B$.`] },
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
      return { enonce: r`Soit $f(x) = ${a}x + ${b}$. Alors $f^{-1}(${k})$ vaut :`, choix: [`$${x0}$`, `$${a * k + b}$`, r`$\dfrac{1}{${k}}$`], bonne: 0,
        pourquoi: [r`$f^{-1}(${k})$ est l'antécédent de ${k} : $${a}x + ${b} = ${k}$ donne $x = ${x0}$.`,
          r`Tu as calculé $f(${k})$. $f^{-1}(${k})$ est le nombre $x$ tel que $f(x) = ${k}$.`,
          r`$f^{-1}$ n'est pas l'inverse $\dfrac{1}{f}$, et encore moins $\dfrac{1}{${k}}$ : c'est l'antécédent de ${k}.`],
        correction: [[r`$f^{-1}(${k})$ est la solution de $f(x) = ${k}$.`, r`${a}x + ${b} = ${k}`], [r`On résout.`, r`${a}x = ${k - b} \iff x = ${x0}`]] };
    } },
    { id: 'reg3', notion: 'reciproque', gen: () => {
      const n = entier(3, 12);
      return { enonce: r`Dans $\mathbb{R}$, l'équation $x^2 = ${n * n}$ a pour ensemble de solutions :`, choix: [r`$\{-${n}\,;${n}\}$`, r`$\{${n}\}$`, r`$\{${fr(n * n / 2, 1)}\}$`], bonne: 0,
        pourquoi: [r`$\sqrt{${n * n}} = ${n}$, et il y a deux solutions : $${n}$ et $-${n}$.`,
          r`Il manque la solution négative : $(-${n})^2 = ${n * n}$ aussi.`,
          r`Tu as divisé ${n * n} par 2. Pour défaire un carré, on prend la racine carrée.`] };
    } },

    // Variations, parité, valeur absolue
    { id: 'va1', notion: 'variations', enonce: r`Sur $\mathbb{R}$, la fonction $h(x) = x^2$ est :`, choix: ['non monotone', 'croissante', 'décroissante'], bonne: 0,
      pourquoi: [r`Elle décroît sur $\mathbb{R}_-$ puis croît sur $\mathbb{R}_+$ : elle change de sens.`, r`Seulement sur $\mathbb{R}_+$. Sur $\mathbb{R}_-$ elle descend : $h(-3) = 9$ et $h(-1) = 1$.`, r`Seulement sur $\mathbb{R}_-$. Sur $\mathbb{R}_+$ elle monte : $h(1) = 1$ et $h(3) = 9$.`] },
    { id: 'va2', notion: 'variations', enonce: r`Dire que $f$ est croissante sur un intervalle $I$ signifie que, pour tous $x_1 < x_2$ dans $I$ :`, choix: [r`$f(x_1) \le f(x_2)$`, r`$f(x_1) \ge f(x_2)$`, r`$f(x_1) \ge 0$ et $f(x_2) \ge 0$`], bonne: 0,
      pourquoi: [r`Une fonction croissante conserve l'ordre.`, r`C'est la définition de <b>décroissante</b> : l'ordre est inversé.`, r`Tu confonds croissante et positive. Une fonction peut être croissante et négative : $f(x) = x$ sur $[-5\,;-1]$.`] },
    { id: 'va3', notion: 'variations', enonce: r`La fonction $f(x) = 2x^4 - x^2 + 7$ est :`, choix: ['paire', 'impaire', 'ni paire ni impaire'], bonne: 0,
      pourquoi: [r`$f(-x) = 2x^4 - x^2 + 7 = f(x)$ : que des puissances paires et une constante.`, r`Pour être impaire il faudrait $f(-x) = -f(x)$. Or $f(-1) = 8 = f(1)$.`, r`La constante 7 ne gêne pas : elle compte comme $7x^0$, exposant pair. On a bien $f(-x) = f(x)$.`] },
    { id: 'va4', notion: 'variations', enonce: r`La fonction $g(x) = x^3 - 7x$ est :`, choix: ['impaire', 'paire', 'ni paire ni impaire'], bonne: 0,
      pourquoi: [r`$g(-x) = -x^3 + 7x = -g(x)$ : que des puissances impaires.`, r`Pour être paire il faudrait $g(-x) = g(x)$. Or $g(1) = -6$ et $g(-1) = 6$.`, r`Les deux exposants (3 et 1) sont impairs : $g(-x) = -x^3 + 7x = -g(x)$.`] },
    { id: 'va5', notion: 'variations', enonce: r`La fonction $F(x) = \dfrac{x^3 + 8}{x^2 + 7}$ est :`, choix: ['ni paire ni impaire', 'paire', 'impaire'], bonne: 0,
      pourquoi: [r`$F(1) = \dfrac{9}{8}$ et $F(-1) = \dfrac{7}{8}$ : ni égaux, ni opposés.`, r`Il faudrait $F(-1) = F(1)$. Or $F(1) = \dfrac{9}{8}$ et $F(-1) = \dfrac{7}{8}$.`, r`Il faudrait $F(-1) = -F(1) = -\dfrac{9}{8}$. Or $F(-1) = \dfrac{7}{8}$ : le $+8$ du numérateur casse la symétrie.`] },
    { id: 'va6', notion: 'variations', enonce: r`La courbe d'une fonction paire est symétrique par rapport à :`, choix: ["l'axe des ordonnées", "l'origine du repère", r`la droite d'équation $y = x$`], bonne: 0,
      pourquoi: [r`$f(-x) = f(x)$ : même hauteur à gauche et à droite.`, r`C'est la symétrie d'une fonction <b>impaire</b>.`, r`C'est le lien entre la courbe de $f$ et celle de sa réciproque $f^{-1}$.`] },
    { id: 'va7', notion: 'variations', enonce: r`Pour un réel $x \le 0$, la valeur absolue $|x|$ est égale à :`, choix: [r`$-x$`, r`$x$`, r`$0$`], bonne: 0,
      pourquoi: [r`Si $x$ est négatif, $-x$ est positif : $|-3| = -(-3) = 3$.`, r`Si $x$ est négatif, $x$ lui-même est négatif, or une valeur absolue est toujours positive ou nulle.`, r`Seul $|0|$ vaut 0. Par exemple $|-3| = 3$.`] },
    { id: 'va8', notion: 'variations', enonce: r`Pour tous réels $x$ et $y$, l'inégalité triangulaire affirme que :`, choix: [r`$|x + y| \le |x| + |y|$`, r`$|x + y| = |x| + |y|$`, r`$|x + y| \ge |x| + |y|$`], bonne: 0,
      pourquoi: [r`C'est la proposition 2.4.`, r`L'égalité est fausse quand $x$ et $y$ sont de signes contraires : $|3 + (-5)| = 2$, mais $|3| + |-5| = 8$.`, r`Le sens est inversé : $|3 + (-5)| = 2$ est plus <b>petit</b> que $|3| + |-5| = 8$.`] },
    { id: 'va9', notion: 'variations', enonce: r`Une fonction $f$ a le tableau de variations suivant. $$\begin{array}{c|ccccccc} x & -4 & & -2 & & 2 & & 4 \\ \hline f(x) & -1 & \nearrow & 3 & \searrow & -1 & \nearrow & 3 \end{array}$$ Le maximum de $f$ sur $[-4\,;4]$ est :`, choix: ['$3$', '$4$', '$-2$'], bonne: 0,
      pourquoi: [r`La plus grande valeur de $f(x)$ est 3, atteinte en $x = -2$ et en $x = 4$.`, r`4 est la plus grande valeur de $x$, pas de $f(x)$. Le maximum se lit sur la ligne $f(x)$.`, r`$-2$ est une valeur de $x$ où le maximum est atteint. Le maximum lui-même est la valeur $f(-2) = 3$.`] },
    { id: 'va10', notion: 'variations', enonce: r`Une fonction $f$ a le tableau de variations suivant (les flèches indiquent une courbe sans saut). $$\begin{array}{c|ccccccc} x & -4 & & -2 & & 2 & & 4 \\ \hline f(x) & -1 & \nearrow & 3 & \searrow & -1 & \nearrow & 3 \end{array}$$ Combien d'antécédents le nombre $0$ a-t-il ?`, choix: ['3', '1', '2'], bonne: 0,
      pourquoi: [r`$f$ passe par 0 une fois sur chaque flèche : en montant de $-1$ à 3, en redescendant de 3 à $-1$, puis en remontant.`, r`Tu t'es arrêté à la première flèche. La courbe repasse par 0 en redescendant, puis en remontant.`, r`Il y a trois flèches, et 0 est compris entre $-1$ et 3 sur chacune : trois passages par 0.`] },
    { id: 'va11', notion: 'variations', enonce: r`La fonction $f(x) = 2x + 3$ est strictement croissante sur $\mathbb{R}$. Si $x_1 < x_2$, alors :`, choix: [r`$f(x_1) < f(x_2)$`, r`$f(x_1) > f(x_2)$`, r`$f(x_1) = f(x_2)$`], bonne: 0,
      pourquoi: [r`Strictement croissante : l'ordre est conservé, avec une inégalité stricte.`, r`Ce serait le cas d'une fonction strictement décroissante, comme $-3x + 5$.`, r`Une fonction strictement croissante ne prend jamais deux fois la même valeur.`] },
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
      const a = entier(1, 8), m = entier(a + 1, 12);
      return { enonce: r`$|${a} - ${m}|$ est égal à :`, choix: [`$${m - a}$`, `$${a - m}$`, `$${a + m}$`], bonne: 0,
        pourquoi: [r`$${a} - ${m} = ${a - m}$, et la valeur absolue enlève le signe moins.`,
          r`Une valeur absolue n'est jamais négative : $|${a - m}| = ${m - a}$.`,
          r`Tu as calculé $|${a}| + |${m}|$. On calcule d'abord l'intérieur, $${a} - ${m} = ${a - m}$, puis on prend la valeur absolue.`] };
    } },

    // Fonctions linéaires et affines
    { id: 'af1', notion: 'affine', enonce: r`La fonction $f(x) = \dfrac{1}{2}x + 2$ est affine, avec :`, choix: [r`une pente $\dfrac{1}{2}$ et une ordonnée à l'origine $2$`, r`une pente $2$ et une ordonnée à l'origine $\dfrac{1}{2}$`, r`une pente $\dfrac{1}{2}$ et une ordonnée à l'origine $-4$`], bonne: 0,
      pourquoi: [r`Dans $ax + b$ : $a = \dfrac{1}{2}$ multiplie $x$, et $b = 2 = f(0)$.`, r`Rôles inversés : la pente est le nombre qui <b>multiplie</b> $x$.`, r`$-4$ est la racine (là où $f$ s'annule, sur l'axe horizontal). L'ordonnée à l'origine est $f(0) = 2$.`] },
    { id: 'af2', notion: 'affine', enonce: r`La fonction $g(x) = -3x + 5$ est :`, choix: [r`strictement décroissante sur $\mathbb{R}$`, r`strictement croissante sur $\mathbb{R}$`, r`constante sur $\mathbb{R}$`], bonne: 0,
      pourquoi: [r`Pente $a = -3 < 0$.`, r`C'est le signe de la pente $a = -3$ qui compte, pas celui de $b = 5$.`, r`Constante seulement si $a = 0$.`] },
    { id: 'af3', notion: 'affine', enonce: r`La représentation graphique d'une fonction linéaire $f(x) = ax$ est :`, choix: [r`une droite passant par le point $(0\,;0)$`, 'une droite horizontale', 'une parabole'], bonne: 0,
      pourquoi: [r`$f(0) = a \times 0 = 0$ : la droite passe par l'origine.`, r`Une droite horizontale correspond à une fonction constante ($a = 0$ dans $ax + b$).`, r`Une parabole est la courbe d'un polynôme de degré 2. Ici $x$ est à la puissance 1 : c'est une droite.`] },
    { id: 'af4', notion: 'affine', enonce: r`Parmi ces fonctions, laquelle est linéaire ?`, choix: [r`$f(x) = 3x$`, r`$f(x) = 3x + 2$`, r`$f(x) = 3x^2$`], bonne: 0,
      pourquoi: [r`De la forme $ax$, avec $a = 3$.`, r`Elle est affine, mais pas linéaire : à cause du $+2$, sa droite ne passe pas par l'origine.`, r`C'est un monôme de degré 2 : sa courbe est une parabole, pas une droite.`] },
    { id: 'af5', notion: 'affine', enonce: r`Dans le modèle keynésien simple $C = cY + C_0$, la pente $c$ s'appelle :`, choix: ['la propension marginale à consommer', 'la consommation quand le revenu est nul', 'le revenu'], bonne: 0,
      pourquoi: [r`Sur 1 € de revenu en plus, on en consomme $c$.`, r`C'est $C_0$, l'ordonnée à l'origine : la valeur de $C$ quand $Y = 0$.`, r`Le revenu est $Y$, la variable.`] },
    { id: 'af6', notion: 'affine', enonce: r`Dans $C = cY + C_0$, l'hypothèse $0 < c < 1$ traduit le fait que :`, choix: ['la consommation augmente moins vite que le revenu', 'la consommation augmente plus vite que le revenu', 'la consommation diminue quand le revenu augmente'], bonne: 0,
      pourquoi: [r`Pour 1 € de revenu en plus, la consommation augmente de $c$, qui est inférieur à 1 €.`, r`Ce serait le cas avec $c > 1$.`, r`Ce serait le cas avec $c < 0$. Ici $c > 0$ : la consommation est une fonction croissante du revenu.`] },
    { id: 'af7', notion: 'affine', enonce: r`Le prix unitaire d'un produit est $p(x) = 100 - 5x$, où $x$ est la production en milliers d'unités. Pour 8 milliers d'unités, le prix est :`, choix: ['60 €', '92 €', '140 €'], bonne: 0,
      pourquoi: [r`$p(8) = 100 - 5 \times 8 = 100 - 40$.`, r`Tu as calculé $100 - 8$ : il manque la multiplication par 5.`, r`Erreur de signe : on <b>retire</b> $5 \times 8 = 40$, on ne l'ajoute pas.`] },
    { id: 'af8', notion: 'affine', enonce: r`Le prix unitaire d'un produit est $p(x) = 100 - 5x$, où $x$ est la production en milliers d'unités. Le prix vaut 45 € pour :`, choix: [r`$x = 11$`, r`$x = 29$`, r`$x = -125$`], bonne: 0,
      pourquoi: [r`$100 - 5x = 45 \iff 5x = 55 \iff x = 11$.`, r`Erreur de signe : $100 - 5x = 45$ donne $5x = 100 - 45 = 55$, pas $100 + 45$.`, r`Tu as calculé $p(45)$, l'image de 45. Ici 45 est le prix : on résout $p(x) = 45$.`],
      correction: [[r`On cherche l'antécédent de 45.`, r`100 - 5x = 45`], [r`On isole $x$.`, r`5x = 55 \iff x = 11`]] },
    { id: 'af9', notion: 'affine', enonce: r`TrotiGo : le prix moyen d'une location est $p(x) = 14 - 0{,}2x$ (en €), où $x$ est le nombre de <b>centaines</b> de locations par semaine. Pour 2 000 locations par semaine, le prix moyen est :`, choix: ['10 €', '13,60 €', '−386 €'], bonne: 0,
      pourquoi: [r`2 000 locations, c'est $x = 20$ centaines : $p(20) = 14 - 4 = 10$.`, r`Tu as pris $x = 2$. Or 2 000 locations font 20 centaines, pas 2.`, r`Tu as pris $x = 2\,000$. Or $x$ compte des centaines : $x = 20$. Un prix négatif doit t'alerter.`] },
    { id: 'af10', notion: 'affine', enonce: r`TrotiGo : $p(x) = 14 - 0{,}2x$ (en €), avec $x$ en centaines de locations. La pente $-0{,}2$ signifie que chaque centaine de locations supplémentaire :`, choix: ['fait baisser le prix moyen de 0,20 €', 'fait baisser le prix moyen de 20 %', 'fait baisser le prix moyen de 14 €'], bonne: 0,
      pourquoi: [r`Quand $x$ augmente de 1, $p(x)$ varie de la pente : $-0{,}2$ €.`, r`La pente est une variation en euros, pas en pourcentage : $-0{,}2$ €, soit 20 centimes.`, r`14 est l'ordonnée à l'origine, le prix pour $x = 0$. La variation par unité de $x$ est la pente.`] },
    { id: 'afg1', notion: 'affine', gen: () => {
      const pgcd = (m, n) => (n ? pgcd(n, m % n) : m);
      let a, b; do { a = entier(2, 7); b = entier(2, 9); } while (pgcd(a, b) > 1);
      const s = tirer([1, -1]), fra = (neg, n, d) => (neg ? '-' : '') + r`\dfrac{${n}}{${d}}`;
      return { enonce: r`La fonction $f(x) = ${poly(0, a, s * b)}$ s'annule pour :`, choix: [`$x = ${fra(s > 0, b, a)}$`, `$x = ${fra(s < 0, b, a)}$`, `$x = ${fra(s > 0, a, b)}$`], bonne: 0,
        pourquoi: [r`$${a}x = ${-s * b}$, puis on divise par ${a}.`,
          r`Erreur de signe : en passant ${s > 0 ? '$+' + b + '$' : '$-' + b + '$'} de l'autre côté, il change de signe. On obtient $${a}x = ${-s * b}$.`,
          r`Fraction inversée : on divise par le nombre qui multiplie $x$, c'est-à-dire ${a}.`],
        correction: [[r`On pose $f(x) = 0$.`, r`${poly(0, a, s * b)} = 0`], [r`On isole $x$.`, r`${a}x = ${-s * b} \iff x = ${fra(s > 0, b, a)}`]] };
    } },
    { id: 'afg2', notion: 'affine', gen: () => {
      let A, B, x0, P, v; do { B = tirer([2, 4, 5]); A = tirer([60, 80, 100, 120]); x0 = entier(3, 9); P = A - B * x0; v = [x0, (A + P) / B, A - B * P]; } while (new Set(v).size < 3);
      return { enonce: r`Le prix unitaire d'un produit est $p(x) = ${A} - ${B}x$ (en €), où $x$ est la production en milliers d'unités. Le prix vaut ${P} € pour :`, choix: v.map(n => `$x = ${fr(n)}$`), bonne: 0,
        pourquoi: [r`$${B}x = ${A} - ${P} = ${A - P}$, donc $x = ${x0}$.`,
          r`Erreur de signe : $${A} - ${B}x = ${P}$ donne $${B}x = ${A} - ${P}$, pas $${A} + ${P}$.`,
          r`Tu as calculé $p(${P})$. Ici ${P} est le prix : on cherche son antécédent en résolvant $p(x) = ${P}$.`],
        correction: [[r`On pose l'équation.`, r`${A} - ${B}x = ${P}`], [r`On isole $x$.`, r`${B}x = ${A - P} \iff x = ${x0}`]] };
    } },
    { id: 'afg3', notion: 'affine', gen: () => {
      let c, C0, dY, v; do { c = tirer([.6, .7, .75, .8, .9]); C0 = tirer([20, 50, 100]); dY = tirer([100, 200, 400]); v = [c * dY, dY, c * dY + C0].map(n => Math.round(n)); } while (new Set(v).size < 3);
      return { enonce: r`Dans une économie, la consommation suit $C = ${fr(c)}\,Y + ${C0}$. Si le revenu $Y$ augmente de ${dY}, la consommation augmente de :`, choix: v.map(n => `$${fr(n)}$`), bonne: 0,
        pourquoi: [r`La variation de $C$ est la pente fois la variation de $Y$ : $${fr(c)} \times ${dY}$.`,
          r`Ce serait vrai avec $c = 1$. Ici la propension marginale à consommer est ${nb(c)} : seule cette fraction du revenu supplémentaire est consommée.`,
          r`Le terme $C_0 = ${C0}$ ne dépend pas du revenu : il ne change pas quand $Y$ augmente. Seule la pente compte pour une variation.`],
        correction: [[r`Pour une fonction affine, la variation est la pente multipliée par la variation de la variable.`, r`\text{variation de } C = ${fr(c)} \times ${dY} = ${fr(v[0])}`]] };
    } },

    // Polynômes et racines
    { id: 'po1', notion: 'polynomes', enonce: r`Le polynôme $f(x) = 4x^3 - 4x$ est de degré :`, choix: ['$3$', '$4$', '$1$'], bonne: 0,
      pourquoi: [r`Le plus grand exposant de $x$ est 3.`, r`4 est un coefficient. Le degré est le plus grand <b>exposant</b>.`, r`Il y a bien un terme de degré 1, mais on retient le plus grand exposant : 3.`] },
    { id: 'po2', notion: 'polynomes', enonce: r`La fonction constante $f(x) = 5$ est un monôme de degré :`, choix: ['$0$', '$1$', '$5$'], bonne: 0,
      pourquoi: [r`$5 = 5x^0$.`, r`Le degré 1 correspond à une fonction linéaire $cx$. Ici il n'y a pas de $x$ du tout.`, r`5 est le coefficient, pas l'exposant.`] },
    { id: 'po3', notion: 'polynomes', enonce: r`Le produit $(2x + 3)(3x^2 - 7)$ est égal à :`, choix: [r`$6x^3 + 9x^2 - 14x - 21$`, r`$6x^3 - 21$`, r`$6x^3 + 9x^2 + 14x + 21$`], bonne: 0,
      pourquoi: [r`Quatre produits : $6x^3$, $-14x$, $9x^2$ et $-21$.`, r`Tu n'as multiplié que « premier par premier » et « dernier par dernier ». Chaque terme de la première parenthèse multiplie <b>chaque</b> terme de la seconde.`, r`Erreurs de signe : $2x \times (-7) = -14x$ et $3 \times (-7) = -21$.`] },
    { id: 'po4', notion: 'polynomes', enonce: r`Le polynôme $Q(x) = x^2 - 3x + 2$ a pour racines 1 et 2. Il se factorise en :`, choix: [r`$(x - 1)(x - 2)$`, r`$(x + 1)(x + 2)$`, r`$(x - 1)(x + 2)$`], bonne: 0,
      pourquoi: [r`Chaque racine $a$ donne un facteur $(x - a)$.`, r`La racine $a$ donne $(x - a)$, avec un moins. $(x+1)(x+2)$ s'annule en $-1$ et $-2$.`, r`$(x + 2)$ s'annule en $-2$, pas en 2. En développant on obtiendrait $x^2 + x - 2$.`] },
    { id: 'po5', notion: 'polynomes', enonce: r`Si $f$ est un polynôme tel que $f(4) = 0$, alors on peut factoriser $f(x)$ par :`, choix: [r`$(x - 4)$`, r`$(x + 4)$`, r`$4x$`], bonne: 0,
      pourquoi: [r`4 est racine, donc $f(x) = (x - 4) \times P(x)$.`, r`$(x + 4)$ s'annule en $-4$. La racine 4 donne le facteur $(x - 4)$.`, r`$4x$ s'annule en 0, pas en 4.`] },
    { id: 'po6', notion: 'polynomes', enonce: r`Les racines de $f(x) = x^2 + x - 6$ sont :`, choix: [r`$-3$ et $2$`, r`$-2$ et $3$`, 'il n\'y en a aucune'], bonne: 0,
      pourquoi: [r`$\Delta = 25$, donc $x = \dfrac{-1 \pm 5}{2}$.`, r`Tu as oublié le signe moins devant $b$ : c'est $\dfrac{-1 \pm 5}{2}$, pas $\dfrac{1 \pm 5}{2}$.`, r`$\Delta = 1 + 24 = 25 > 0$ : il y a deux racines. Attention au signe : $-4 \times 1 \times (-6) = +24$.`],
      correction: [[r`$a = 1$, $b = 1$, $c = -6$.`, r`\Delta = 1^2 - 4 \times 1 \times (-6) = 25`], [r`Deux racines.`, r`x_1 = \dfrac{-1 - 5}{2} = -3 \qquad x_2 = \dfrac{-1 + 5}{2} = 2`]] },
    { id: 'po7', notion: 'polynomes', enonce: r`Le discriminant de $g(x) = -x^2 + x - 6$ vaut :`, choix: ['$-23$', '$25$', '$-24$'], bonne: 0,
      pourquoi: [r`$\Delta = 1^2 - 4 \times (-1) \times (-6) = 1 - 24$.`, r`Ici $a = -1$ et $c = -6$ sont tous deux négatifs : $4ac = 24$ est positif, donc $\Delta = 1 - 24$.`, r`Tu as oublié $b^2 = 1$.`] },
    { id: 'po8', notion: 'polynomes', enonce: r`Le polynôme $h(x) = 4x^2 + 4x + 1$ a pour discriminant $\Delta = 0$. Son unique racine est :`, choix: [r`$-\dfrac{1}{2}$`, r`$\dfrac{1}{2}$`, r`$-2$`], bonne: 0,
      pourquoi: [r`$x_1 = -\dfrac{b}{2a} = -\dfrac{4}{8}$.`, r`Il manque le signe moins : la formule est $-\dfrac{b}{2a}$.`, r`Fraction inversée : c'est $-\dfrac{b}{2a} = -\dfrac{4}{8}$, pas $-\dfrac{2a}{b}$.`] },
    { id: 'po9', notion: 'polynomes', enonce: r`Si le discriminant d'un polynôme de degré 2 est strictement négatif, alors ce polynôme :`, choix: ["n'a aucune racine réelle", 'a deux racines négatives', 'a une unique racine'], bonne: 0,
      pourquoi: [r`On ne peut pas prendre la racine carrée d'un $\Delta$ négatif.`, r`Le signe de $\Delta$ ne dit rien du signe des racines : il dit combien il y en a. $\Delta < 0$ : aucune.`, r`Une unique racine, c'est le cas $\Delta = 0$.`] },
    { id: 'po10', notion: 'polynomes', enonce: r`Si $f$ et $g$ sont deux polynômes, laquelle de ces fonctions n'est en général <b>pas</b> un polynôme ?`, choix: [r`$f / g$`, r`$f \times g$`, r`$f - g$`], bonne: 0,
      pourquoi: [r`Un quotient de polynômes est une fonction rationnelle, par exemple $\dfrac{1}{x}$.`, r`Un produit de polynômes se développe en une somme de monômes : c'est un polynôme.`, r`Une différence de polynômes reste une somme de monômes.`] },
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
    { id: 'si1', notion: 'signe', enonce: r`Le polynôme $f(x) = x^2 + x - 6$ a pour racines $-3$ et $2$. On a $f(x) < 0$ pour :`, choix: [r`$x \in \;]-3\,;2[$`, r`$x < -3$ ou $x > 2$`, r`tout réel $x$`], bonne: 0,
      pourquoi: [r`$a = 1 > 0$ : signe opposé à $a$ entre les racines.`, r`C'est là que $f(x)$ est positif, du signe de $a$.`, r`Il y a deux racines, donc le signe change.`] },
    { id: 'si2', notion: 'signe', enonce: r`Le polynôme $g(x) = -x^2 + x - 6$ a un discriminant $\Delta = -23$. Alors :`, choix: [r`$g(x) < 0$ pour tout réel $x$`, r`$g(x) > 0$ pour tout réel $x$`, r`$g(x)$ change de signe`], bonne: 0,
      pourquoi: [r`$\Delta < 0$ : $g(x)$ est du signe de $a = -1$ partout.`, r`Le signe est celui de $a$, pas celui de « plus ». Ici $a = -1$. Vérifie : $g(0) = -6$.`, r`Pour changer de signe, il faut passer par 0, donc avoir des racines. Avec $\Delta < 0$ il n'y en a pas.`] },
    { id: 'si3', notion: 'signe', enonce: r`Le polynôme $h(x) = 4x^2 + 4x + 1$ a un discriminant nul. Alors :`, choix: [r`$h(x) \ge 0$ pour tout $x$, et $h$ s'annule seulement en $-\dfrac{1}{2}$`, r`$h(x) > 0$ pour tout réel $x$, sans exception`, r`$h(x) < 0$ pour $x < -\dfrac{1}{2}$`], bonne: 0,
      pourquoi: [r`$\Delta = 0$ : signe de $a = 4$ partout, avec une racine unique $-\dfrac{b}{2a}$.`, r`Presque : il y a une exception, la racine. $h\!\left(-\dfrac{1}{2}\right) = 1 - 2 + 1 = 0$.`, r`Avec $\Delta = 0$ le signe ne change pas de part et d'autre de la racine : $h(-1) = 4 - 4 + 1 = 1 > 0$.`] },
    { id: 'si4', notion: 'signe', enonce: r`Soit $f(x) = ax^2 + bx + c$ avec $\Delta > 0$ et deux racines $x_1 < x_2$. Pour $x$ strictement entre $x_1$ et $x_2$, $f(x)$ est :`, choix: [r`du signe opposé à $a$`, r`du signe de $a$`, 'nul'], bonne: 0,
      pourquoi: [r`C'est la proposition 2.11.`, r`Le signe de $a$, c'est à l'<b>extérieur</b> des racines.`, r`$f$ ne s'annule qu'aux racines elles-mêmes, pas entre elles.`] },
    { id: 'si5', notion: 'signe', enonce: r`L'ensemble des solutions de l'inéquation $x^2 - 3x + 2 > 0$ est :`, choix: [r`$]-\infty\,;1[ \;\cup\; ]2\,;+\infty[$`, r`$]1\,;2[$`, r`$]2\,;+\infty[$`], bonne: 0,
      pourquoi: [r`Racines 1 et 2, $a = 1 > 0$ : positif à l'extérieur des racines.`, r`Entre les racines, le polynôme est du signe opposé à $a$, donc négatif. Vérifie : en $x = 1{,}5$ on obtient $-0{,}25$.`, r`Tu as oublié la partie à gauche : pour $x < 1$ aussi le polynôme est positif. Vérifie en $x = 0$ : on obtient 2.`],
      correction: [[r`Racines : $\Delta = 9 - 8 = 1$.`, r`x_1 = 1 \qquad x_2 = 2`], [r`$a = 1 > 0$ : positif à l'extérieur des racines, négatif entre.`, r`\begin{array}{c|ccccc} x & & 1 & & 2 & \\ \hline x^2 - 3x + 2 & + & 0 & - & 0 & + \end{array}`], [r`On garde le signe $+$, racines exclues.`, r`]-\infty\,;1[ \;\cup\; ]2\,;+\infty[`]] },
    { id: 'si6', notion: 'signe', enonce: r`La courbe de $f(x) = ax^2 + bx + c$ avec $a < 0$ est une parabole tournée vers le bas. La fonction $f$ admet donc :`, choix: ['un maximum', 'un minimum', 'ni maximum ni minimum'], bonne: 0,
      pourquoi: [r`Le sommet est le point le plus haut de la parabole.`, r`Un minimum, c'est pour $a > 0$ (parabole en U).`, r`Toute parabole a un sommet : c'est un maximum si $a < 0$, un minimum si $a > 0$.`] },
    { id: 'si7', notion: 'signe', enonce: r`TrotiGo : le bénéfice est $B(x) = -0{,}25x^2 + 10x - 75$. Sa forme canonique est :`, choix: [r`$25 - 0{,}25(x - 20)^2$`, r`$-75 - 0{,}25(x - 20)^2$`, r`$25 - 0{,}25(x + 20)^2$`], bonne: 0,
      pourquoi: [r`En développant : $25 - 0{,}25(x^2 - 40x + 400) = -0{,}25x^2 + 10x - 75$.`, r`Le nombre devant n'est pas $c = -75$ mais $\beta = B(20) = 25$. En développant ta réponse, le terme constant serait $-175$.`, r`Erreur de signe : $\alpha = -\dfrac{b}{2a} = 20$, donc on écrit $(x - 20)$. Avec $(x + 20)^2$, le terme en $x$ serait $-10x$.`],
      correction: [[r`Abscisse du sommet.`, r`\alpha = -\dfrac{b}{2a} = -\dfrac{10}{-0{,}5} = 20`], [r`Hauteur du sommet.`, r`\beta = B(20) = -100 + 200 - 75 = 25`], [r`Forme canonique $a(x - \alpha)^2 + \beta$.`, r`B(x) = -0{,}25(x - 20)^2 + 25`]] },
    { id: 'si8', notion: 'signe', enonce: r`Soit $f(x) = 2(x - 3)^2 + 5$. Alors $f$ admet :`, choix: [r`un minimum égal à $5$, atteint en $x = 3$`, r`un maximum égal à $5$, atteint en $x = 3$`, r`un minimum égal à $5$, atteint en $x = -3$`], bonne: 0,
      pourquoi: [r`$2(x-3)^2 \ge 0$ : on ajoute toujours quelque chose à 5, et rien du tout quand $x = 3$.`, r`$a = 2 > 0$ : la parabole est tournée vers le haut, le sommet est un minimum.`, r`$(x - 3)^2$ s'annule pour $x = 3$, pas $-3$.`] },
    { id: 'si9', notion: 'signe', enonce: r`TrotiGo : $B(x) = 25 - 0{,}25(x - 20)^2$, en centaines d'euros, pour $x$ centaines de locations. Le bénéfice hebdomadaire maximal est :`, choix: ['2 500 €, pour 2 000 locations', '25 €, pour 20 locations', '2 000 €, pour 2 500 locations'], bonne: 0,
      pourquoi: [r`Maximum $\beta = 25$ centaines d'euros, atteint en $\alpha = 20$ centaines de locations.`, r`Les nombres sont bons mais pas les unités : $B$ est en centaines d'euros et $x$ en centaines de locations.`, r`Tu as échangé les deux : 20 est la valeur de $x$ (les locations), 25 la valeur de $B$ (le bénéfice).`] },
    { id: 'si10', notion: 'signe', enonce: r`Soit $f(x) = ax^2 + bx + c$ avec $\Delta < 0$ et $a > 0$. Alors :`, choix: [r`$f(x) > 0$ pour tout réel $x$`, r`$f(x) < 0$ pour tout réel $x$`, r`$f(x) > 0$ seulement entre les racines`], bonne: 0,
      pourquoi: [r`Sans racine, $f(x)$ garde le signe de $a$ partout.`, r`$\Delta$ négatif ne veut pas dire $f$ négatif : le signe de $f$ est celui de $a$, ici positif.`, r`Avec $\Delta < 0$ il n'y a pas de racines du tout.`] },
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
      const a = tirer([1, 2, 3, -1, -2]), al = tirer([-4, -3, -2, -1, 1, 2, 3, 4]), be = entier(-5, 9), b = -2 * a * al, c = a * al * al + be;
      const mot = a < 0 ? 'maximum' : 'minimum';
      return { enonce: r`La fonction $f(x) = ${poly(a, b, c)}$ atteint son ${mot} en :`, choix: [`$x = ${al}$`, `$x = ${-al}$`, `$x = ${2 * al}$`], bonne: 0,
        pourquoi: [r`$\alpha = -\dfrac{b}{2a} = -\dfrac{${b}}{${2 * a}} = ${al}$.`,
          r`Erreur de signe : la formule est $-\dfrac{b}{2a}$, avec $b = ${b}$ et $2a = ${2 * a}$.`,
          r`Tu as calculé $-\dfrac{b}{a}$. Il faut diviser par $2a = ${2 * a}$, pas par $a$.`],
        correction: [[r`Le sommet de la parabole est en $\alpha = -\dfrac{b}{2a}$, avec $a = ${a}$ et $b = ${b}$.`, r`\alpha = -\dfrac{${b}}{2 \times ${par(a)}} = ${al}`], [r`$a ${a < 0 ? '< 0' : '> 0'}$ : c'est un ${mot}.`, '']] };
    } },
    { id: 'sig3', notion: 'signe', gen: () => {
      let a, al, be, c; do { a = tirer([1, 2, -1, -2]); al = tirer([-3, -2, -1, 1, 2, 3]); be = entier(-5, 9); c = a * al * al + be; } while (!c || new Set([be, c, al]).size < 3);
      const b = -2 * a * al, mot = a < 0 ? 'maximum' : 'minimum';
      return { enonce: r`La fonction $f(x) = ${poly(a, b, c)}$ atteint son ${mot} en $x = ${al}$. Ce ${mot} vaut :`, choix: [`$${be}$`, `$${c}$`, `$${al}$`], bonne: 0,
        pourquoi: [r`C'est $f(${al}) = ${a * al * al} ${signe(b * al)} ${signe(c)} = ${be}$.`,
          r`$${c}$ est $f(0)$, le terme constant. Le ${mot} est la valeur de $f$ au sommet : $f(${al})$.`,
          r`$${al}$ est l'endroit où le ${mot} est atteint (une valeur de $x$). Le ${mot} lui-même est $f(${al})$.`],
        correction: [[r`On calcule l'image de $${al}$.`, r`f(${al}) = ${a === 1 ? '' : a === -1 ? '-' : a + r` \times `}(${al})^2 ${signe(b)} \times ${par(al)} ${signe(c)}`], [r`Terme par terme.`, r`f(${al}) = ${a * al * al} ${signe(b * al)} ${signe(c)} = ${be}`]] };
    } },

    // Coût, recette, bénéfice
    { id: 'ec1', notion: 'economie', source: 'prof', num: 206, enonce: r`Le coût moyen $M(x) = \dfrac{1\,000}{x} + 20$ n'est pas défini pour :`, choix: [r`$x = -20$`, r`$x = 0$`, r`$x = 20$`], bonne: 1,
      pourquoi: [r`$M(-20) = -50 + 20$ se calcule sans problème. C'est le dénominateur $x$ qui ne doit pas valoir 0.`, r`On ne peut pas diviser par 0.`, r`$M(20) = 50 + 20 = 70$. Le 20 est ajouté, il n'est pas au dénominateur.`] },
    { id: 'ec2', notion: 'economie', enonce: r`Le coût total est $C(x) = 0{,}5x^2 + 20x + 300$. Le coût moyen $M(x) = \dfrac{C(x)}{x}$ s'écrit :`, choix: [r`$0{,}5x + 20 + \dfrac{300}{x}$`, r`$0{,}5x + 20 + 300$`, r`$0{,}5x^2 + 20x + \dfrac{300}{x}$`], bonne: 0,
      pourquoi: [r`On divise chacun des trois termes par $x$.`, r`Le coût fixe 300 doit lui aussi être divisé par $x$.`, r`Tu n'as divisé que le dernier terme. Les deux premiers aussi : $\dfrac{0{,}5x^2}{x} = 0{,}5x$ et $\dfrac{20x}{x} = 20$.`] },
    { id: 'ec3', notion: 'economie', enonce: r`Le coût moyen est $M(x) = 0{,}5x + 20 + \dfrac{300}{x}$. Alors $M(10)$ vaut :`, choix: ['$55$', '$550$', '$25$'], bonne: 0,
      pourquoi: [r`$5 + 20 + 30 = 55$.`, r`550 est le coût <b>total</b> $C(10)$. Le coût moyen est dix fois plus petit : on divise par $x = 10$.`, r`Tu as oublié le terme $\dfrac{300}{10} = 30$.`] },
    { id: 'ec4', notion: 'economie', enonce: r`Le coût moyen $M(x) = 0{,}5x + 20 + \dfrac{300}{x}$ vaut $82{,}5$ pour $x = 5$, $45$ pour $x = 20$ et $73$ pour $x = 100$. Quand la production augmente de 5 à 100, le coût moyen :`, choix: ['diminue puis augmente', 'diminue sans cesse', 'augmente sans cesse'], bonne: 0,
      pourquoi: [r`Il baisse de 82,5 à 45, puis remonte à 73.`, r`Il baisse au début (le coût fixe se dilue), mais $M(100) = 73$ est plus grand que $M(20) = 45$ : il remonte.`, r`$M(20) = 45$ est plus petit que $M(5) = 82{,}5$ : il commence par baisser.`] },
    { id: 'ec5', notion: 'economie', enonce: r`Le coût total d'une firme est $C(x) = 10 + 2x$. Son coût fixe est :`, choix: ['$10$', '$2$', '$12$'], bonne: 0,
      pourquoi: [r`C'est le terme sans $x$ : $C(0) = 10$.`, r`2 est le coût de chaque unité supplémentaire : il fait partie du coût variable $2x$.`, r`12 est $C(1)$, le coût total pour une unité.`] },
    { id: 'ec6', notion: 'economie', enonce: r`Le coût total d'une firme est $C(x) = 10 + 2x$. Son coût moyen est :`, choix: [r`$CM(x) = \dfrac{10}{x} + 2$`, r`$CM(x) = 10 + \dfrac{2}{x}$`, r`$CM(x) = \dfrac{12}{x}$`], bonne: 0,
      pourquoi: [r`$\dfrac{10 + 2x}{x} = \dfrac{10}{x} + \dfrac{2x}{x}$.`, r`C'est 10 qui est divisé par $x$. Le terme $2x$ divisé par $x$ donne 2.`, r`On ne peut pas additionner 10 et $2x$ : ce ne sont pas des termes de même nature.`] },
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
      const a = tirer([.5, 1, 2]), b = tirer([10, 20, 30]), x0 = tirer([5, 10, 20]), F = x0 * tirer([10, 20, 30, 40]);
      const bon = a * x0 + b + F / x0;
      return { enonce: r`Le coût total de production de $x$ unités est $C(x) = ${poly(a, b, F)}$. Le coût moyen pour $x = ${x0}$ vaut :`, choix: [`$${fr(bon)}$`, `$${fr(a * x0 * x0 + b * x0 + F)}$`, `$${fr(a * x0 + b)}$`], bonne: 0,
        pourquoi: [r`$CM(${x0}) = \dfrac{C(${x0})}{${x0}} = \dfrac{${fr(a * x0 * x0 + b * x0 + F)}}{${x0}}$.`,
          r`C'est le coût <b>total</b> $C(${x0})$. Pour le coût moyen, on divise encore par $x = ${x0}$.`,
          r`Tu as oublié le coût fixe : il faut ajouter $\dfrac{${fr(F)}}{${x0}} = ${fr(F / x0)}$.`],
        correction: [[r`On calcule le coût total.`, r`C(${x0}) = ${fr(a * x0 * x0)} + ${fr(b * x0)} + ${fr(F)} = ${fr(a * x0 * x0 + b * x0 + F)}`], [r`On divise par la quantité.`, r`CM(${x0}) = \dfrac{${fr(a * x0 * x0 + b * x0 + F)}}{${x0}} = ${fr(bon)}`]] };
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
    { id: 'gr1', notion: 'variations', visuel: courbeLueA, enonce: r`Voici la courbe d'une fonction $f$ définie sur $[-2\,;6]$. L'image de $4$ par $f$ est :`, choix: ['$1$', '$0$', '$3$'], bonne: 0,
      pourquoi: [r`On part de $x = 4$ sur l'axe horizontal, on monte jusqu'à la courbe, on lit la hauteur : $f(4) = 1$.`,
        r`Tu as cherché l'inverse : 0 est un nombre dont l'image vaut 1, c'est un <b>antécédent</b> de 1. L'image de 4 se lit en partant de $x = 4$ : $f(4) = 1$.`,
        r`3 est la valeur la plus haute de la courbe, atteinte en $x = 2$. En $x = 4$ la courbe est redescendue à la hauteur 1.`] },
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
    { id: 'qc2', notion: 'domaine', enonce: r`Le domaine de définition $D_f$ d'une fonction $f$ de $A$ dans $B$ est l'ensemble :`, choix: [r`des éléments de $A$ qui ont une image par $f$`, r`des éléments de $B$ qui ont au moins un antécédent`, r`des éléments de $A$ dont l'image est nulle`], bonne: 0,
      pourquoi: [r`Définition 2.2 : ce sont les $x$ pour lesquels $f(x)$ existe.`,
        r`Cet ensemble-là est l'<b>image</b> de $f$, notée $\text{Im}(f)$ ou $f(A)$.`,
        r`Ce sont les solutions de $f(x) = 0$. Le domaine contient tous les $x$ pour lesquels $f(x)$ existe, quelle que soit sa valeur.`] },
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
    { id: 'qc11', notion: 'reciproque', enonce: r`Pour $x \ge 0$, le nombre $\sqrt{x}$ est :`, choix: [r`l'unique réel positif dont le carré est égal à $x$`, r`n'importe lequel des deux réels dont le carré est égal à $x$`, r`la moitié de $x$`], bonne: 0,
      pourquoi: [r`Définition 2.12. C'est ce qui fait de la racine carrée la réciproque de $x^2$ sur $\mathbb{R}_+$.`,
        r`L'équation $t^2 = 9$ a deux solutions, 3 et $-3$, mais $\sqrt{9}$ désigne seulement la solution positive : $\sqrt{9} = 3$.`,
        r`Tu confonds avec la division par 2 : $\sqrt{9} = 3$, pas 4,5.`] },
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
    { id: 'qc25', notion: 'signe', enonce: r`Soit $f(x) = ax^2 + bx + c$ avec $a \neq 0$ et un discriminant $\Delta = 0$. Alors $f(x)$ :`, choix: [r`est du signe de $a$ pour tout $x$, et s'annule en un seul point`, r`change de signe en $x = -\dfrac{b}{2a}$`, r`ne s'annule jamais`], bonne: 0,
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
      choix: [r`non : elle est décroissante`, r`oui : elle est strictement décroissante, chaque valeur est atteinte une seule fois`, r`non : sa courbe ne passe pas par l'origine`], bonne: 1,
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
      choix: [r`le coût moyen devient très élevé : les 300 € de coût fixe sont répartis sur très peu d'unités`, r`le coût moyen se rapproche de 0, puisqu'on ne produit presque rien`, r`le coût <b>total</b> devient très élevé`], bonne: 0,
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
      choix: [r`produire zéro unité ne coûte rien`, r`le coût moyen est nul quand on ne produit rien`, r`sans production, il n'y a aucune unité sur laquelle répartir le coût : un coût par unité n'a pas de sens`], bonne: 2,
      pourquoi: [r`Faux : même sans produire, on paie le coût fixe ($C(0) = 300$ € dans le Lab).`,
        r`Le coût moyen n'est pas nul en 0 : il n'existe pas. Et près de 0, il est même énorme.`,
        r`Un coût <b>par unité</b> suppose au moins une unité : diviser par $x = 0$ n'a de sens ni en mathématiques ni en économie.`] },
    { id: 'inf23', notion: 'domaine', enonce: r`TrotiGo : le prix moyen $p(x) = 14 - 0{,}2x$ est étudié sur $[0\,;50]$, où $x$ compte des centaines de locations par semaine. Pourquoi se limiter à cet intervalle ?`,
      choix: [r`parce que $p$ n'est pas définie en dehors de $[0\,;50]$`, r`parce que $x$ est un volume (donc positif) et que le modèle n'est réaliste que sur une plage limitée, où le prix reste positif`, r`parce que le prix s'annule en $x = 50$`], bonne: 1,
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
      choix: [r`le prix net perçu par location quand TrotiGo fait 2 000 locations par semaine`, r`le prix payé par le client pour 20 locations`, r`le montant de la commission pour 2 000 locations`], bonne: 0,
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
      choix: [r`il a raison : un profit décroissant est négatif`, r`on ne peut pas l'affirmer : le profit baisse, mais il peut rester positif`, r`il a tort : le profit augmente forcément`], bonne: 1,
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
      choix: [r`les profits maximaux`, r`les quantités pour lesquelles l'entreprise ne gagne ni ne perd d'argent`, r`des profits de 100 € et de 400 €`], bonne: 1,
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
      choix: [r`parce que $x \le 20$`, r`parce que $0{,}25(x - 20)^2$ est toujours positif ou nul, et qu'on le retranche à 25`, r`parce que $0{,}25 < 1$`], bonne: 1,
      pourquoi: [r`$x$ peut dépasser 20 (jusqu'à 50) : l'inégalité vient du carré, valable pour tout $x$.`,
        r`Un carré est toujours positif ou nul : on retire à 25 une quantité positive ou nulle, donc $B(x) \le 25$, avec égalité pour $x = 20$.`,
        r`Le coefficient 0,25 ne joue pas : avec $3(x - 20)^2$, on aurait encore $B(x) \le 25$. C'est le signe du carré qui compte.`] },
    { id: 'inf42', notion: 'signe', enonce: r`Le profit d'une entreprise est négatif pour $q < 100$, positif entre 100 et 400, et négatif au-delà de 400. Le directeur veut produire 450 unités pour « profiter des volumes ». Que lui conseiller ?`,
      choix: [r`c'est une bonne idée : plus de volume, plus de profit`, r`produire 100 unités, le premier seuil, pour maximiser le profit`, r`à 450 unités, l'entreprise perd de l'argent : rester entre 100 et 400`], bonne: 2,
      pourquoi: [r`Le signe du profit dit le contraire : au-delà de 400, il est négatif.`,
        r`En 100, le profit est <b>nul</b> : c'est un seuil, pas un maximum.`,
        r`Au-delà de 400, le profit est négatif : produire 450 fait perdre de l'argent. La zone rentable est $]100\,;400[$.`] },
    { id: 'inf43', notion: 'signe', enonce: r`Le coût unitaire d'un produit est $f(x) = 2(x - 3)^2 + 5$ euros, pour un réglage $x$ de la machine. Que représente le nombre 5 ?`,
      choix: [r`le coût unitaire minimal, obtenu avec le réglage $x = 3$`, r`le coût fixe`, r`le coût pour le réglage $x = 5$`], bonne: 0,
      pourquoi: [r`Forme canonique : $2(x - 3)^2 \ge 0$, donc $f(x) \ge 5$, avec égalité en $x = 3$. 5 est le minimum.`,
        r`Il n'y a pas de coût fixe dans cette fonction : 5 est la valeur du minimum, atteinte en $x = 3$.`,
        r`Pour $x = 5$ : $f(5) = 2 \times 4 + 5 = 13$. 5 est la valeur minimale, pas un réglage.`] },
    { id: 'inf44', notion: 'economie', enonce: r`Une entreprise vend un produit 100 € pièce ; son coût est $C(q) = 20q + 12\,000$. Le seuil de rentabilité est $q = 150$. Que signifie-t-il ?`,
      choix: [r`l'entreprise gagne 150 € par unité`, r`à partir de 150 unités vendues, la recette couvre les coûts`, r`l'entreprise doit vendre au moins 150 € de produits`], bonne: 1,
      pourquoi: [r`Le gain par unité, hors coût fixe, est $100 - 20 = 80$ €. 150 est une quantité, pas un montant.`,
        r`$100q = 20q + 12\,000$ pour $q = 150$ : en dessous, perte ; au-dessus, bénéfice. Les 80 € gagnés par unité remboursent le coût fixe après 150 unités.`,
        r`150 est un nombre d'unités : en chiffre d'affaires, il faut au moins $150 \times 100 = 15\,000$ €.`] },
    { id: 'inf45', notion: 'economie', enonce: r`La responsable de TrotiGo affirme : « Passer de 1 500 à 3 000 locations par semaine doublera notre chiffre d'affaires. » Sans calcul, pourquoi est-ce faux ?`,
      choix: [r`parce que les coûts augmentent aussi`, r`parce que $R$ est une fonction affine`, r`parce que le prix moyen baisse quand le volume augmente : $R(x) = x \times p(x)$ n'est pas proportionnel à $x$`], bonne: 2,
      pourquoi: [r`Les coûts jouent sur le bénéfice, pas sur le chiffre d'affaires. Le CA ne double pas pour une autre raison : le prix moyen baisse.`,
        r`$R(x) = 14x - 0{,}2x^2$ est du second degré, pas affine. Et même une fonction affine ne double pas forcément quand $x$ double.`,
        r`Le volume double, mais chaque location rapporte moins ($p(15) = 11$ €, $p(30) = 8$ €) : le CA passe de 165 à 240 centaines d'euros.`] },
    { id: 'inf46', notion: 'economie', enonce: r`Pour 100 unités produites, le coût moyen est de 45 €. Cela signifie que :`,
      choix: [r`produire ces 100 unités coûte 4 500 € au total`, r`la 100e unité a coûté 45 €`, r`chaque unité coûte toujours 45 €, quelle que soit la production`], bonne: 0,
      pourquoi: [r`$CM(100) = \dfrac{C(100)}{100} = 45$, donc $C(100) = 4\,500$ €.`,
        r`Le coût de la dernière unité est le coût <b>marginal</b> (chapitre Dérivées). Le coût moyen répartit le total sur les 100 unités.`,
        r`Le coût moyen change avec la production (il baisse quand le coût fixe se répartit sur plus d'unités). 45 € vaut pour 100 unités.`] },
  ],
};
