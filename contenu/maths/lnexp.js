// Chapitre 4 : fonctions puissance, logarithme et exponentielle.
// Source : Cours 4_log_exp, Fiche_Derivees_log_exp, Lab 4 (notations du cours conservées).
import { fr, nb, tirer, entier } from '../../outils.js';
const r = String.raw;

const ln = x => (x > 0 ? Math.log(x) : NaN);
// Petites écritures pour les questions à valeurs tirées au hasard.
const pgcd = (a, b) => (b ? pgcd(b, a % b) : Math.abs(a));
const p = n => (n < 0 ? `(${n})` : `${n}`);            // nombre, entre parenthèses s'il est négatif
const xp = k => (k === 1 ? 'x' : `x^{${k}}`);           // x^k, sans écrire x^{1}
const ep = k => (k === 1 ? 'e' : `e^{${k}}`);           // e^k, sans écrire e^{1}
const fq = (n, d) => { const g = pgcd(n, d); return d / g === 1 ? `${n / g}` : `${n / g}/${d / g}`; }; // exposant n/d simplifié
const courbeLn = (plus = {}) => ({
  type: 'courbe', x: [0, 22], y: [-2, 3.6],
  courbes: [{ f: ln, nom: 'y = ln(x)', nomDessous: true }],
  point: { x: 5, min: .15 },
  lecture: ({ x, y }) => r`$\ln(${fr(x, 2, true)}) \approx ${fr(y, 2, true)}$<small>parce que $e^{${fr(y, 2, true)}} \approx ${fr(x, 2, true)}$</small>`,
  ...plus,
});
const courbeExp = (plus = {}) => ({
  type: 'courbe', x: [-3, 3], y: [0, 12], aire: true,
  courbes: [{ f: x => Math.exp(x), nom: 'y = eˣ', nomEn: .78 }],
  point: { x: 1 },
  lecture: ({ x, y }) => r`$e^{${fr(x, 2, true)}} \approx ${fr(y, 2, true)}$<small>toujours strictement positif, même quand $x$ est négatif</small>`,
  ...plus,
});

// Graphiques des questions d'interprétation (ajout du 4 décembre) : sans point à déplacer, la réponse se lit sur la courbe.
const ivCourbe = (x, y, courbes, plus = {}) => ({ type: 'courbe', x, y, courbes, ...plus });
const ivLn = ivCourbe([0, 8], [-2, 2.2], [{ f: ln, nom: 'y = ln(x)', nomEn: .96, nomDessous: true }]);

export default {
  id: 'lnexp',
  nom: 'ln et exp',
  quoi: 'Les deux fonctions de la croissance : intérêts composés, doublement, taux.',
  notions: [
    /* ------------------------------------------------------------------ */
    {
      id: 'puissances', nom: 'Puissances',
      etapes: [
        { titre: 'Une puissance est une multiplication répétée',
          texte: r`<p class="idee">$x^3$ veut dire $x \times x \times x$. On étend ensuite l'idée aux exposants négatifs et aux fractions.</p>
            <div class="regle">$$x^{-n} = \dfrac{1}{x^{n}} \qquad x^{1/q} = \sqrt[q]{x} \qquad x^{p/q} = \big(\sqrt[q]{x}\big)^{p}$$</div>
            <p>Un exposant négatif fait passer au dénominateur. Un exposant $\tfrac{1}{2}$ est une racine carrée, un exposant $\tfrac{1}{3}$ une racine cubique.</p>
            <p class="note">Change l'exposant avec le curseur : entre 0 et 1 la courbe s'aplatit, au-dessus de 1 elle s'emballe, en dessous de 0 elle descend.</p>`,
          visuel: { type: 'courbe', x: [0, 4], y: [0, 6],
            courbes: [{ f: (x, p) => (x > 0 ? Math.pow(x, p.a) : NaN), nom: 'y = xᵃ' }],
            params: [{ id: 'a', nom: 'exposant $a$', min: -1, max: 3, pas: .25, val: .5 }],
            point: { x: 2, min: .1 },
            lecture: ({ x, y, p }) => r`$${fr(x, 2, true)}^{\,${fr(p.a)}} \approx ${fr(y, 2, true)}$` } },
        { titre: 'Les règles de calcul',
          texte: r`<p>Pour $x, y > 0$ et tous exposants $r$, $s$ :</p>
            <div class="regle">$$x^{r}\,x^{s} = x^{r+s} \qquad \dfrac{x^{r}}{x^{s}} = x^{r-s}$$ $$(x^{r})^{s} = x^{rs} \qquad (xy)^{r} = x^{r}y^{r} \qquad x^{0} = 1$$</div>
            <p>À retenir en une phrase : quand on <b>multiplie</b> deux puissances du même nombre, on <b>additionne</b> les exposants. Quand on élève une puissance à une puissance, on les <b>multiplie</b>.</p>` },
        { titre: r`Exemple résolu : $27^{2/3}$`,
          lignes: [
            [r`On sépare l'exposant : le dénominateur 3 est une racine cubique, le numérateur 2 un carré.`, r`27^{2/3} = \big(27^{1/3}\big)^{2}`],
            [r`On cherche le nombre qui, mis au cube, donne 27 : c'est 3, car $3^3 = 27$.`, r`27^{1/3} = 3`],
            [r`Il reste à élever au carré.`, r`27^{2/3} = 3^{2} = 9`],
          ] },
        { titre: 'Exemple résolu : simplifier',
          texte: r`<p>Pour $x > 0$, simplifier $x^{1/2}\,x^{3/2}$ puis $\dfrac{x^{5/3}}{x^{2/3}}$.</p>`,
          lignes: [
            [r`Produit de deux puissances de $x$ : on additionne les exposants.`, r`x^{1/2}\,x^{3/2} = x^{\frac12+\frac32} = x^{2}`],
            [r`Quotient : on soustrait les exposants.`, r`\dfrac{x^{5/3}}{x^{2/3}} = x^{\frac53-\frac23} = x^{1} = x`],
          ] },
        { titre: 'Attention au domaine',
          texte: r`<p>Pour $x^{p/q}$ (fraction irréductible), tout dépend du dénominateur $q$ :</p>
            <ul><li>$q$ <b>pair</b> (racine carrée, quatrième…) : il faut $x \ge 0$. Exemple : $x^{1/2} = \sqrt{x}$ est définie sur $[0\,;+\infty[$.</li>
            <li>$q$ <b>impair</b> (racine cubique…) : tout réel convient. Exemple : $x^{1/3}$ est définie sur $\mathbb{R}$.</li>
            <li>Exposant <b>négatif</b> : on divise, donc $x \neq 0$. Exemple : $x^{-1/2} = \dfrac{1}{\sqrt{x}}$ est définie sur $]0\,;+\infty[$.</li></ul>` },
        { titre: 'À toi',
          question: { enonce: r`$8^{2/3}$ est égal à :`, choix: ['$4$', r`$\dfrac{16}{3}$`, '$2$'], bonne: 0,
            pourquoi: [r`Le dénominateur 3 est une racine cubique : $8^{1/3} = 2$. Le numérateur 2 est un carré : $2^2 = 4$.`,
              r`Tu as multiplié 8 par $\tfrac23$. L'exposant n'est pas un coefficient : $8^{2/3} = \big(8^{1/3}\big)^2 = 2^2 = 4$.`,
              r`$2 = 8^{1/3}$ : tu t'es arrêté à la racine cubique. Il reste à élever au carré : $2^2 = 4$.`] } },
      ],
      formules: [
        { tex: r`x^{r}\,x^{s} = x^{r+s} \qquad \dfrac{x^{r}}{x^{s}} = x^{r-s}`, quand: 'Produit et quotient de puissances du même nombre.', mots: 'puissance produit quotient exposant' },
        { tex: r`(x^{r})^{s} = x^{rs} \qquad (xy)^{r} = x^{r}y^{r}`, quand: "Puissance d'une puissance, puissance d'un produit.", mots: 'puissance exposant' },
        { tex: r`x^{-n} = \dfrac{1}{x^{n}} \qquad x^{p/q} = \big(\sqrt[q]{x}\big)^{p}`, quand: 'Exposant négatif, exposant fractionnaire.', mots: 'racine inverse négatif fraction puissance' },
      ],
      cartes: [
        { recto: r`Que vaut $x^{1/2}$ ?`, verso: r`$\sqrt{x}$, définie pour $x \ge 0$.` },
        { recto: r`Que vaut $x^{-1}$ ?`, verso: r`$\dfrac{1}{x}$, définie pour $x \neq 0$.` },
        { recto: r`$x^{r} \times x^{s} = \;?$`, verso: r`$x^{r+s}$ : on additionne les exposants.` },
        { recto: r`$(x^{r})^{s} = \;?$`, verso: r`$x^{rs}$ : on multiplie les exposants.` },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'logarithme', nom: 'Le logarithme',
      etapes: [
        { titre: 'Un logarithme répond à une question',
          texte: r`<p class="idee">À quelle puissance faut-il élever 2 pour obtenir 8 ? La réponse est 3, car $2^3 = 8$. On l'écrit $\log_2(8) = 3$.</p>
            <div class="regle">$$\log_b(x) = y \iff b^{\,y} = x$$</div>
            <p>$b$ s'appelle la base ($b > 0$, $b \neq 1$). Les deux écritures disent exactement la même chose.</p>
            <p>Autres exemples : $\log_{10}(1\,000) = 3$ car $10^3 = 1\,000$, et $\log_5(1) = 0$ car $5^0 = 1$.</p>`,
          visuel: { type: 'courbe', x: [0, 22], y: [-2, 5],
            courbes: [{ f: (x, p) => ln(x) / Math.log(p.b), nom: 'y = log_b(x)', nomDessous: true }],
            params: [{ id: 'b', nom: 'base $b$', min: 2, max: 10, pas: 1, val: 2 }],
            point: { x: 8, min: .15 },
            lecture: ({ x, y, p }) => r`$\log_{${p.b}}(${fr(x, 2, true)}) \approx ${fr(y, 2, true)}$<small>parce que $${p.b}^{\,${fr(y, 2, true)}} \approx ${fr(x, 2, true)}$</small>` } },
        { titre: 'Le logarithme népérien : la base e',
          texte: r`<p class="idee">En économie on utilise presque toujours la base $e \approx 2{,}718$. Ce logarithme-là se note $\ln$.</p>
            <div class="regle">$$\ln(x) = y \iff e^{\,y} = x$$</div>
            <p>$\ln(x)$ est donc la puissance à laquelle il faut élever $e$ pour obtenir $x$. Fais glisser le point : pour chaque $x$, tu lis cette puissance.</p>
            <p class="note">Sur ta calculatrice : la touche <b>ln</b> donne le logarithme népérien, la touche <b>log</b> le logarithme en base 10.</p>`,
          visuel: courbeLn() },
        { titre: 'Trois valeurs à connaître par cœur',
          texte: r`<p>Chacune se retrouve en posant la question de départ.</p>
            <ul><li>$\ln(1) = 0$, car $e^0 = 1$.</li><li>$\ln(e) = 1$, car $e^1 = e$.</li><li>$\ln(e^2) = 2$ : la puissance est déjà écrite.</li></ul>
            <div class="regle">$$\ln(e^{k}) = k$$</div>
            <p>Par exemple $\ln(e^3) = 3$ et $\ln(e^{-2}) = -2$.</p>`,
          visuel: courbeLn({ point: { x: 1, min: .15 }, reperes: [{ x: 1, y: 0, nom: 'x = 1' }, { x: Math.E, y: 1, nom: 'x = e' }, { x: Math.E ** 2, y: 2, nom: 'x = e²' }] }) },
        { titre: 'Où ln existe, et comment elle se comporte',
          texte: r`<ul><li><b>Domaine :</b> $]0\,;+\infty[$. Aucune puissance de $e$ ne donne un nombre négatif ou nul, donc $\ln(0)$ et $\ln(-3)$ n'existent pas.</li>
            <li><b>Image :</b> $\mathbb{R}$. $\ln(x)$ peut prendre n'importe quelle valeur réelle, négative comme positive.</li>
            <li><b>Sens :</b> strictement croissante.</li>
            <li><b>Signe :</b> $\ln(x) < 0$ si $0 < x < 1$, $\ln(x) = 0$ si $x = 1$, $\ln(x) > 0$ si $x > 1$.</li>
            <li><b>Limites :</b> $\ln(x) \to -\infty$ quand $x \to 0^+$, et $\ln(x) \to +\infty$ quand $x \to +\infty$.</li>
            <li><b>Forme :</b> concave, elle monte de plus en plus lentement.</li></ul>
            <div class="piege"><b>Piège.</b> Avant d'écrire $\ln(\text{quelque chose})$, vérifie que ce quelque chose est strictement positif. $\ln(3-x)$ exige $x < 3$.</div>`,
          visuel: courbeLn({ x: [0, 6], y: [-3, 2.2], point: { x: .5, min: .06 } }) },
        { titre: r`Exemple résolu : $\ln(x) = 3$`,
          lignes: [
            [r`On cherche le nombre dont le logarithme vaut 3.`, r`\ln(x) = 3`],
            [r`On traduit avec la définition : le logarithme vaut 3, donc la puissance est 3.`, r`x = e^{3}`],
            [r`À la calculatrice, touche $e^x$ (souvent SHIFT puis ln).`, r`x \approx 20{,}09`],
            [r`On vérifie : 20,09 est bien positif, la solution est acceptable.`, r`\ln(20{,}09) \approx 3 \;\checkmark`],
          ],
          visuel: courbeLn({ point: { x: Math.E ** 3, min: .15 } }) },
        { titre: 'À toi',
          question: { enonce: r`$\ln(e^{3}) + \ln(1) + \ln\!\left(\dfrac{1}{e}\right)$ est égal à :`, choix: ['$2$', '$3$', '$4$'], bonne: 0,
            pourquoi: [r`$\ln(e^3) = 3$, $\ln(1) = 0$ et $\ln\!\left(\dfrac1e\right) = \ln(e^{-1}) = -1$ : total $3 + 0 - 1 = 2$.`,
              r`Tu as pris $\ln(1) = 1$. Or $e^{0} = 1$, donc $\ln(1) = 0$. Avec $\ln\!\left(\dfrac1e\right) = -1$, le total est $3 + 0 - 1 = 2$.`,
              r`Tu as pris $\ln\!\left(\dfrac1e\right) = 1$. Or $\dfrac1e = e^{-1}$, donc son logarithme vaut $-1$ : total $3 + 0 - 1 = 2$.`] } },
      ],
      formules: [
        { tex: r`\ln(x) = y \iff e^{\,y} = x`, quand: 'La définition : elle sert à passer de ln à exp et inversement.', mots: 'définition logarithme ln exp' },
        { tex: r`\ln(1) = 0 \qquad \ln(e) = 1 \qquad \ln(e^{k}) = k`, quand: 'Les valeurs de référence.', mots: 'valeurs ln' },
        { tex: r`\log_b(x) = y \iff b^{\,y} = x`, quand: 'Logarithme en base b quelconque.', mots: 'base log définition' },
      ],
      cartes: [
        { recto: r`Que vaut $\ln(1)$ ?`, verso: r`$0$, car $e^0 = 1$.` },
        { recto: r`Que vaut $\ln(e)$ ?`, verso: r`$1$, car $e^1 = e$.` },
        { recto: r`Sur quel ensemble $\ln$ est-elle définie ?`, verso: r`$]0\,;+\infty[$ : il faut un nombre strictement positif.` },
        { recto: r`Quand a-t-on $\ln(x) < 0$ ?`, verso: r`Quand $0 < x < 1$.` },
        { recto: r`$\ln(x) = y$ : écris-le sans logarithme.`, verso: r`$x = e^{\,y}$.` },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'proprietes', nom: 'Propriétés du ln',
      etapes: [
        { titre: 'Le ln transforme un produit en somme',
          texte: r`<p class="idee">C'est la propriété qui rend le logarithme utile : il remplace les multiplications par des additions.</p>
            <div class="regle">$$\ln(ab) = \ln(a) + \ln(b) \qquad (a, b > 0)$$</div>
            <p>Pourquoi ? Parce que les puissances fonctionnent ainsi : $e^{u}\,e^{v} = e^{u+v}$. Multiplier deux nombres, c'est additionner leurs exposants.</p>
            <p>Vérification en base 2 : $\log_2(16) + \log_2(4) = 4 + 2 = 6$, et $\log_2(16 \times 4) = \log_2(64) = 6$.</p>` },
        { titre: 'Quotient et puissance',
          texte: r`<div class="regle">$$\ln\!\left(\dfrac{a}{b}\right) = \ln(a) - \ln(b) \qquad \ln(a^{r}) = r\,\ln(a)$$</div>
            <p>Un quotient devient une différence. Un exposant <b>descend devant</b> le logarithme : c'est cette règle qui permet d'isoler une durée placée en exposant.</p>
            <p>Deux conséquences à connaître : $\ln\!\left(\dfrac{1}{a}\right) = -\ln(a)$ et $\ln(\sqrt{a}) = \dfrac{1}{2}\ln(a)$.</p>` },
        { titre: 'Exemple résolu : simplifier',
          lignes: [
            [r`Somme de deux logarithmes : on regroupe en un produit.`, r`\ln(10) + \ln(5) = \ln(10 \times 5) = \ln(50)`],
            [r`Différence : on regroupe en un quotient.`, r`\ln(100) - \ln(10) = \ln\!\left(\dfrac{100}{10}\right) = \ln(10)`],
            [r`Exposant : il descend devant.`, r`\ln(2^{6}) = 6\,\ln(2)`],
          ] },
        { titre: 'Les trois fausses règles',
          texte: r`<div class="piege"><b>Piège.</b> Ces égalités sont <b>fausses</b>, et elles reviennent souvent dans les QCM :
            <ul><li>$\ln(a + b) \neq \ln(a) + \ln(b)$</li><li>$\ln(a) \times \ln(b) \neq \ln(ab)$</li><li>$\big(\ln(a)\big)^{2} \neq \ln(a^{2})$</li></ul></div>
            <p>Il n'existe <b>aucune</b> formule pour $\ln(a+b)$. Vérifie avec des nombres : $\ln(2+3) = \ln(5) \approx 1{,}61$, alors que $\ln(2) + \ln(3) = \ln(6) \approx 1{,}79$.</p>
            <p>Le ln transforme les <b>produits</b> en sommes, jamais les sommes.</p>` },
        { titre: 'Changer de base',
          texte: r`<p class="idee">Ta calculatrice ne connaît que $\ln$ et $\log$. Pour une autre base, on passe par $\ln$.</p>
            <div class="regle">$$\log_b(x) = \dfrac{\ln(x)}{\ln(b)}$$</div>`,
          lignes: [
            [r`Exemple : calculer $\log_2(10)$.`, r`\log_2(10) = \dfrac{\ln(10)}{\ln(2)}`],
            [r`Calculatrice.`, r`\dfrac{2{,}3026}{0{,}6931} \approx 3{,}32`],
            [r`Vérification : $2^3 = 8$ et $2^4 = 16$, donc la puissance qui donne 10 est bien entre 3 et 4.`, r`2^{3{,}32} \approx 10 \;\checkmark`],
          ] },
        { titre: 'Exemple résolu : une demande',
          texte: r`<p>La demande d'un produit est $D(p) = 1\,000\,p^{-0{,}8}$, où $p$ est le prix. Montrer que $\ln(D(p)) = \ln(1\,000) - 0{,}8\,\ln(p)$.</p>`,
          lignes: [
            [r`On prend le logarithme des deux côtés.`, r`\ln(D(p)) = \ln\!\big(1\,000 \times p^{-0{,}8}\big)`],
            [r`Le logarithme d'un produit est la somme des logarithmes.`, r`= \ln(1\,000) + \ln\!\big(p^{-0{,}8}\big)`],
            [r`L'exposant $-0{,}8$ descend devant.`, r`= \ln(1\,000) - 0{,}8\,\ln(p)`],
            [r`Lecture : en logarithmes, la relation devient une droite de pente $-0{,}8$. Quand le prix monte de 1 %, la demande baisse d'environ 0,8 %.`, ''],
            [r`Comme $0{,}8 < 1$, la demande baisse proportionnellement moins que le prix n'augmente : elle est <b>peu sensible</b> au prix.`, ''],
          ] },
        { titre: 'À toi',
          question: { enonce: r`$\ln(12) - \ln(3)$ est égal à :`, choix: [r`$2\ln(2)$`, r`$\ln(9)$`, r`$\dfrac{\ln(12)}{\ln(3)}$`], bonne: 0,
            pourquoi: [r`Une différence de logarithmes est le logarithme du quotient : $\ln\!\left(\dfrac{12}{3}\right) = \ln(4) = \ln(2^2) = 2\ln(2)$.`,
              r`Tu as soustrait à l'intérieur : $\ln(12 - 3)$. La différence de deux logarithmes est le logarithme du <b>quotient</b> : $\ln(4) = 2\ln(2)$.`,
              r`On ne divise pas les logarithmes : $\dfrac{\ln(12)}{\ln(3)}$ vaut $\log_3(12)$. La différence donne $\ln\!\left(\dfrac{12}{3}\right) = \ln(4) = 2\ln(2)$.`] } },
      ],
      formules: [
        { tex: r`\ln(ab) = \ln(a) + \ln(b)`, quand: 'Transformer un produit en somme.', mots: 'produit somme ln propriété' },
        { tex: r`\ln\!\left(\dfrac{a}{b}\right) = \ln(a) - \ln(b)`, quand: 'Transformer un quotient en différence.', mots: 'quotient division différence ln' },
        { tex: r`\ln(a^{r}) = r\,\ln(a)`, quand: 'Faire descendre un exposant : indispensable pour isoler une durée.', mots: 'puissance exposant durée ln' },
        { tex: r`\log_b(x) = \dfrac{\ln(x)}{\ln(b)}`, quand: 'Changer de base, pour calculer à la calculatrice.', mots: 'base changement log calculatrice' },
      ],
      cartes: [
        { recto: r`$\ln(ab) = \;?$`, verso: r`$\ln(a) + \ln(b)$` },
        { recto: r`$\ln\!\left(\dfrac{a}{b}\right) = \;?$`, verso: r`$\ln(a) - \ln(b)$` },
        { recto: r`$\ln(a^{r}) = \;?$`, verso: r`$r\,\ln(a)$ : l'exposant descend devant.` },
        { recto: r`Existe-t-il une formule pour $\ln(a+b)$ ?`, verso: r`Non. Le ln transforme les produits en sommes, pas les sommes.` },
        { recto: r`$\log_b(x)$ avec seulement la touche ln ?`, verso: r`$\dfrac{\ln(x)}{\ln(b)}$` },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'exponentielle', nom: "L'exponentielle",
      etapes: [
        { titre: "Dans une exponentielle, la variable est en exposant",
          texte: r`<p class="idee">Ne confonds pas $x^2$ (puissance : la variable est en bas) et $2^x$ (exponentielle : la variable est en haut).</p>
            <div class="regle">$$f(x) = b^{\,x} \qquad (b > 0,\; b \neq 1)$$</div>
            <p>Avec $b = 2$ : $f(3) = 2^3 = 8$, $f(0) = 2^0 = 1$, $f(-2) = 2^{-2} = \dfrac{1}{4}$.</p>
            <p>Elle est définie pour <b>tout</b> réel $x$, et son résultat est <b>toujours strictement positif</b>.</p>`,
          visuel: { type: 'courbe', x: [-3, 4], y: [0, 16], aire: true,
            courbes: [{ f: (x, p) => Math.pow(p.b, x), nom: 'y = bˣ', nomEn: .7 }],
            params: [{ id: 'b', nom: 'base $b$', min: 1.2, max: 4, pas: .1, val: 2 }],
            point: { x: 3 },
            lecture: ({ x, y, p }) => r`$${fr(p.b)}^{\,${fr(x, 2, true)}} \approx ${fr(y, 2, true)}$` } },
        { titre: 'Le nombre e et la fonction exp',
          texte: r`<p class="idee">La base la plus utilisée est $e \approx 2{,}71828$. On note $\exp(x) = e^{x}$.</p>
            <ul><li>$e^0 = 1$, $e^1 \approx 2{,}718$, $e^{-1} \approx 0{,}368$.</li>
            <li><b>Domaine :</b> $\mathbb{R}$. <b>Image :</b> $]0\,;+\infty[$.</li>
            <li>Strictement <b>croissante</b> et <b>convexe</b> : elle monte de plus en plus vite.</li>
            <li>$e^{x} \to 0$ quand $x \to -\infty$ (la courbe se colle à l'axe sans le toucher), et $e^{x} \to +\infty$ quand $x \to +\infty$.</li></ul>`,
          visuel: courbeExp() },
        { titre: 'Les mêmes règles que les puissances',
          texte: r`<div class="regle">$$e^{a+b} = e^{a}\,e^{b} \qquad e^{a-b} = \dfrac{e^{a}}{e^{b}} \qquad (e^{a})^{b} = e^{ab}$$</div>
            <p>Et aussi $e^{0} = 1$ et $e^{-a} = \dfrac{1}{e^{a}}$.</p>`,
          lignes: [
            [r`Produit : on additionne les exposants.`, r`e^{2}\,e^{5} = e^{7}`],
            [r`Quotient : on les soustrait.`, r`\dfrac{e^{8}}{e^{3}} = e^{5}`],
            [r`Puissance de puissance : on les multiplie.`, r`(e^{2})^{4} = e^{8}`],
          ] },
        { titre: "ln et exp se défont l'une l'autre",
          texte: r`<p class="idee">Ce sont deux fonctions réciproques : appliquer l'une puis l'autre ramène au point de départ.</p>
            <div class="regle">$$e^{\ln(x)} = x \quad (x > 0) \qquad \ln(e^{x}) = x \quad (x \in \mathbb{R})$$</div>
            <p>Exemples : $e^{\ln(7)} = 7$ et $\ln(e^{4}) = 4$.</p>
            <p class="note">Sur le graphique, leurs courbes sont symétriques par rapport à la droite $y = x$.</p>`,
          visuel: { type: 'courbe', x: [-3, 7], y: [-3, 7],
            courbes: [{ f: x => Math.exp(x), nom: 'y = eˣ', nomEn: .45 }, { f: ln, nom: 'y = ln(x)', nomDessous: true }, { f: x => x, pointille: true, nom: 'y = x', nomEn: .9, nomDessous: true }],
            point: { x: 1, max: 1.94 },
            reperes: [{ x: 0, y: 1, nom: '(0 ; 1)' }, { x: 1, y: 0, nom: '(1 ; 0)' }],
            lecture: ({ x, y }) => r`$e^{${fr(x, 2, true)}} \approx ${fr(y, 2, true)}$ et $\ln(${fr(y, 2, true)}) \approx ${fr(x, 2, true)}$` } },
        { titre: 'Deux erreurs classiques',
          texte: r`<div class="piege"><b>Piège.</b> $e^{a+b}$ n'est <b>pas</b> $e^{a} + e^{b}$. Une somme en exposant donne un <b>produit</b> : $e^{a+b} = e^{a}\,e^{b}$.</div>
            <p></p>
            <div class="piege"><b>Piège.</b> $e^{x}$ n'est jamais nul ni négatif. Les équations $e^{x} = 0$ et $e^{x} = -2$ n'ont <b>aucune solution</b>.</div>`,
          visuel: false },
        { titre: 'À toi',
          question: { enonce: r`$e^{\ln(5) + 1}$ est égal à :`, choix: [r`$5e$`, r`$6$`, r`$5 + e$`], bonne: 0,
            pourquoi: [r`Une somme en exposant donne un produit : $e^{\ln(5)} \times e^{1} = 5 \times e = 5e$.`,
              r`Le $+1$ est dans l'exposant : il donne un facteur $e^{1} = e$, pas $+1$. $e^{\ln(5) + 1} = 5 \times e \approx 13{,}6$.`,
              r`Une somme en exposant donne un <b>produit</b> : $e^{a + b} = e^{a} \times e^{b}$, donc $5 \times e$, pas $5 + e$.`] } },
      ],
      formules: [
        { tex: r`e^{a+b} = e^{a}\,e^{b} \qquad (e^{a})^{b} = e^{ab}`, quand: 'Règles de calcul sur les exposants.', mots: 'exposant exp règles produit' },
        { tex: r`e^{a-b} = \dfrac{e^{a}}{e^{b}} \qquad e^{-a} = \dfrac{1}{e^{a}}`, quand: 'Quotient et exposant négatif.', mots: 'exposant exp quotient inverse' },
        { tex: r`e^{\ln(x)} = x \qquad \ln(e^{x}) = x`, quand: "ln et exp s'annulent l'une l'autre : c'est ce qui résout les équations.", mots: 'réciproque équation ln exp' },
      ],
      cartes: [
        { recto: r`Que vaut $e^{0}$ ?`, verso: r`$1$` },
        { recto: r`Quel est le signe de $e^{x}$ ?`, verso: r`Toujours strictement positif, pour tout réel $x$.` },
        { recto: r`$e^{a+b} = \;?$`, verso: r`$e^{a}\,e^{b}$ (un produit, pas une somme).` },
        { recto: r`$e^{\ln(x)} = \;?$`, verso: r`$x$, pour $x > 0$.` },
        { recto: r`Limite de $e^{x}$ quand $x \to -\infty$ ?`, verso: r`$0$ : la courbe se colle à l'axe des abscisses.` },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'equations', nom: 'Équations avec ln et exp',
      etapes: [
        { titre: 'La méthode : appliquer la fonction inverse',
          texte: r`<p class="idee">L'inconnue est coincée dans une exponentielle ? On applique $\ln$. Elle est coincée dans un logarithme ? On applique $\exp$.</p>
            <div class="regle">$$e^{u} = k \iff u = \ln(k) \quad (k > 0)$$ $$\ln(u) = k \iff u = e^{k}$$</div>
            <p>Toujours dans cet ordre : <b>1.</b> isoler l'exponentielle ou le logarithme d'un côté, <b>2.</b> appliquer la fonction inverse, <b>3.</b> finir comme une équation ordinaire.</p>` },
        { titre: r`Exemple résolu : $e^{x} = 10$`,
          lignes: [
            [r`L'exponentielle est déjà seule à gauche. On prend le logarithme des deux côtés.`, r`\ln(e^{x}) = \ln(10)`],
            [r`À gauche, ln défait exp.`, r`x = \ln(10)`],
            [r`Calculatrice, touche ln.`, r`x \approx 2{,}30`],
          ],
          visuel: courbeExp({ x: [-1, 3], y: [0, 14], point: { x: Math.log(10) }, reperes: [{ x: Math.log(10), y: 10, nom: 'x = ln(10)', dessus: true }] }) },
        { titre: 'Exemple résolu : la start-up',
          texte: r`<p>Le nombre d'utilisateurs est $N(t) = 5\,000\,e^{0{,}25t}$, avec $t$ en années. Quand dépassera-t-il 20 000 ?</p>`,
          lignes: [
            [r`On pose l'équation.`, r`5\,000\,e^{0{,}25t} = 20\,000`],
            [r`On isole l'exponentielle en divisant par 5 000.`, r`e^{0{,}25t} = 4`],
            [r`On prend le logarithme des deux côtés.`, r`0{,}25\,t = \ln(4)`],
            [r`On divise par 0,25.`, r`t = \dfrac{\ln(4)}{0{,}25} \approx \dfrac{1{,}3863}{0{,}25} \approx 5{,}55`],
            [r`Conclusion : le seuil est dépassé un peu après 5 ans et demi.`, ''],
          ],
          visuel: { type: 'courbe', x: [0, 8], y: [0, 40000], aire: true, axes: ['t (années)', 'N'],
            courbes: [{ f: t => 5000 * Math.exp(.25 * t), nom: 'N(t)', nomEn: .9 }, { f: () => 20000, pointille: true, nom: '20 000', nomEn: .22 }],
            point: { x: 2 },
            lecture: ({ x, y }) => r`$N(${fr(x, 2, true)}) \approx ${fr(y, 0)}$ utilisateurs<small>${y >= 20000 ? 'le seuil de 20 000 est dépassé' : 'encore sous le seuil de 20 000'}</small>` } },
        { titre: 'Inéquations : le sens ne change pas',
          texte: r`<p class="idee">$\ln$ et $\exp$ sont croissantes : on peut les appliquer des deux côtés d'une inégalité sans changer son sens.</p>
            <ul><li>$\ln(x) > 0 \iff x > 1$</li><li>$\ln(x) \le 1 \iff 0 < x \le e$</li><li>$e^{x} \ge 2 \iff x \ge \ln(2)$</li></ul>
            <div class="piege"><b>Piège.</b> Dans $\ln(x) \le 1$, n'oublie pas que $\ln(x)$ n'existe que pour $x > 0$. La réponse est $0 < x \le e$, pas seulement $x \le e$.</div>` },
        { titre: 'Exemple résolu : une équation avec deux logarithmes',
          texte: r`<p>Résoudre $\log_3(x) + \log_3(x - 2) = \log_3(15)$.</p>`,
          lignes: [
            [r`<b>Domaine d'abord.</b> Il faut $x > 0$ et $x - 2 > 0$.`, r`x > 2`],
            [r`On regroupe la somme en un seul logarithme.`, r`\log_3\!\big(x(x-2)\big) = \log_3(15)`],
            [r`Deux logarithmes égaux : leurs contenus sont égaux.`, r`x(x-2) = 15 \iff x^{2} - 2x - 15 = 0`],
            [r`On factorise (ou on calcule le discriminant).`, r`(x-5)(x+3) = 0 \iff x = 5 \text{ ou } x = -3`],
            [r`On confronte au domaine : $-3$ ne vérifie pas $x > 2$, on le rejette.`, r`x = 5`],
          ] },
        { titre: 'Le temps de doublement',
          texte: r`<p class="idee">Une quantité $Q(t) = Q_0\,e^{rt}$ double quand $e^{rt} = 2$.</p>
            <div class="regle">$$e^{rt} = 2 \iff rt = \ln(2) \iff t = \dfrac{\ln(2)}{r}$$</div>
            <p>Le montant de départ n'intervient pas : seul le taux compte. Déplace le curseur pour voir le temps de doublement changer.</p>`,
          visuel: { type: 'courbe', x: [0, 40], y: [0, 4], aire: true, axes: ['t (années)', 'capital ÷ capital initial'],
            courbes: [{ f: (t, p) => Math.exp(p.r / 100 * t), nom: 'e^(rt)', nomEn: .3 }, { f: () => 2, pointille: true, nom: 'le double', nomEn: .98 }],
            params: [{ id: 'r', nom: 'taux $r$', min: 2, max: 10, pas: 1, val: 4, unite: ' %' }],
            reperes: p => [{ x: Math.log(2) / (p.r / 100), y: 2, nom: 'doublement', dessus: true }],
            lecture: ({ p }) => r`Au taux de ${p.r} %, le capital double en $\dfrac{\ln(2)}{${fr(p.r / 100)}} \approx ${fr(Math.log(2) / (p.r / 100), 1)}$ ans.` } },
        { titre: 'À toi',
          question: { enonce: r`L'équation $e^{2x - 1} = 5$ a pour solution :`, choix: [r`$x = \dfrac{\ln(5) + 1}{2}$`, r`$x = \dfrac{\ln(5) - 1}{2}$`, r`$x = 3$`], bonne: 0,
            pourquoi: [r`On prend le logarithme : $2x - 1 = \ln(5)$, puis $2x = \ln(5) + 1$, et on divise par 2.`,
              r`Erreur de signe : de $2x - 1 = \ln(5)$ on tire $2x = \ln(5) + 1$ (le $-1$ passe de l'autre côté en $+1$).`,
              r`Il manque le logarithme : $e^{2x - 1} = 5$ donne $2x - 1 = \ln(5)$, pas $2x - 1 = 5$.`] } },
      ],
      formules: [
        { tex: r`e^{u} = k \iff u = \ln(k) \quad (k > 0)`, quand: 'Résoudre une équation où l\'inconnue est en exposant.', mots: 'équation résoudre exp exposant' },
        { tex: r`\ln(u) = k \iff u = e^{k}`, quand: 'Résoudre une équation où l\'inconnue est dans un logarithme.', mots: 'équation résoudre ln' },
        { tex: r`t = \dfrac{\ln(2)}{r}`, quand: 'Temps de doublement en croissance continue au taux r.', mots: 'doublement double temps' },
      ],
      cartes: [
        { recto: r`Comment résoudre $e^{u} = k$ ?`, verso: r`On prend le logarithme : $u = \ln(k)$, possible seulement si $k > 0$.` },
        { recto: r`Comment résoudre $\ln(u) = k$ ?`, verso: r`On prend l'exponentielle : $u = e^{k}$.` },
        { recto: r`Temps de doublement au taux $r$ ?`, verso: r`$t = \dfrac{\ln(2)}{r}$` },
        { recto: r`$\ln(x) > 0$ équivaut à…`, verso: r`$x > 1$` },
        { recto: r`Première chose à faire avant de résoudre une équation avec des ln ?`, verso: r`Écrire le domaine : tout ce qui est dans un ln doit être strictement positif.` },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'derivees', nom: 'Dérivées de ln et exp',
      etapes: [
        { titre: "L'exponentielle est sa propre dérivée",
          texte: r`<div class="regle">$$\big(e^{x}\big)' = e^{x}$$</div>
            <p class="idee">En chaque point, la pente de la courbe est égale à sa hauteur.</p>
            <p>Fais glisser le point : la tangente se redresse exactement au rythme où la courbe monte. Plus la fonction est grande, plus elle grandit vite.</p>`,
          visuel: courbeExp({ x: [-2, 3], y: [0, 14], point: { x: 1, tangente: true },
            lecture: ({ x, y, pente }) => r`hauteur $e^{${fr(x, 2, true)}} \approx ${fr(y, 2, true)}$<small>pente de la tangente $\approx ${fr(pente, 2, true)}$ : la même valeur</small>` }) },
        { titre: "Avec une fonction à l'intérieur",
          texte: r`<p class="idee">Quand l'exposant n'est pas simplement $x$ mais une fonction $u(x)$, on multiplie par la dérivée de l'exposant.</p>
            <div class="regle">$$\big(e^{u}\big)' = u'\,e^{u}$$</div>`,
          lignes: [
            [r`$u = 3x$, donc $u' = 3$.`, r`\big(e^{3x}\big)' = 3\,e^{3x}`],
            [r`$u = -0{,}5x$, donc $u' = -0{,}5$.`, r`\big(e^{-0{,}5x}\big)' = -0{,}5\,e^{-0{,}5x}`],
            [r`$u = x^2$, donc $u' = 2x$.`, r`\big(e^{x^{2}}\big)' = 2x\,e^{x^{2}}`],
          ] },
        { titre: 'La dérivée de ln',
          texte: r`<div class="regle">$$\big(\ln(x)\big)' = \dfrac{1}{x} \qquad (x > 0)$$</div>
            <p>Comme $\dfrac{1}{x}$ est positif, $\ln$ est croissante. Et comme $\dfrac{1}{x}$ diminue quand $x$ grandit, la courbe monte de moins en moins vite : elle est concave.</p>`,
          visuel: courbeLn({ x: [0, 8], y: [-2.5, 3], point: { x: 1, min: .2, tangente: true },
            lecture: ({ x, pente }) => r`pente de la tangente $\approx ${fr(pente, 2, true)}$<small>et $\dfrac{1}{x} = \dfrac{1}{${fr(x, 2, true)}} \approx ${fr(1 / x, 2, true)}$</small>` }) },
        { titre: 'Avec une fonction à l\'intérieur du ln',
          texte: r`<div class="regle">$$\big(\ln(u)\big)' = \dfrac{u'}{u} \qquad (u > 0)$$</div>
            <p>La dérivée de ce qu'il y a dedans, divisée par ce qu'il y a dedans.</p>`,
          lignes: [
            [r`$u = 3x + 1$, donc $u' = 3$.`, r`\big(\ln(3x+1)\big)' = \dfrac{3}{3x+1}`],
            [r`$u = x^2 + 1$, donc $u' = 2x$.`, r`\big(\ln(x^{2}+1)\big)' = \dfrac{2x}{x^{2}+1}`],
          ] },
        { titre: 'Exemple résolu : la vitesse de croissance',
          texte: r`<p>$N(t) = 5\,000\,e^{0{,}25t}$ modélise un nombre d'utilisateurs. Calculer $N'(t)$ et l'interpréter.</p>`,
          lignes: [
            [r`L'exposant est $u = 0{,}25t$, donc $u' = 0{,}25$. La constante 5 000 reste devant.`, r`N'(t) = 5\,000 \times 0{,}25\,e^{0{,}25t}`],
            [r`On calcule le produit.`, r`N'(t) = 1\,250\,e^{0{,}25t}`],
            [r`On remarque que c'est 0,25 fois la fonction de départ.`, r`N'(t) = 0{,}25\,N(t)`],
            [r`Interprétation : la vitesse de croissance est proportionnelle à la taille actuelle. C'est la signature d'une croissance exponentielle, ici au taux continu de 25 % par an (soit un facteur $e^{0{,}25} \approx 1{,}284$ chaque année, +28,4 %).`, ''],
          ] },
        { titre: "L'erreur à ne pas faire",
          texte: r`<div class="piege"><b>Piège.</b> La règle des puissances $(x^{n})' = n\,x^{n-1}$ ne s'applique <b>pas</b> à une exponentielle : dans $e^{3x}$ la variable est en exposant.
            <ul><li>Faux : $\big(e^{3x}\big)' = 3x\,e^{3x-1}$</li><li>Faux : $\big(e^{3x}\big)' = e^{3x}$ (on a oublié $u'$)</li><li>Juste : $\big(e^{3x}\big)' = 3\,e^{3x}$</li></ul></div>
            <p>L'exponentielle se recopie telle quelle, on la multiplie seulement par la dérivée de son exposant.</p>` },
        { titre: 'À toi',
          question: { enonce: r`La dérivée de $f(x) = e^{x^{2}}$ est :`, choix: [r`$f'(x) = 2x\,e^{x^{2}}$`, r`$f'(x) = e^{x^{2}}$`, r`$f'(x) = x^{2}\,e^{x^{2} - 1}$`], bonne: 0,
            pourquoi: [r`$u = x^2$ et $u' = 2x$, donc $(e^{u})' = u'\,e^{u} = 2x\,e^{x^{2}}$.`,
              r`Il manque la dérivée de l'exposant : $u = x^2$ donne $u' = 2x$, à mettre devant.`,
              r`C'est la règle des puissances, qui ne s'applique pas quand la variable est en exposant. L'exponentielle se recopie, multipliée par $u' = 2x$.`] } },
      ],
      formules: [
        { tex: r`\big(e^{x}\big)' = e^{x} \qquad \big(e^{u}\big)' = u'\,e^{u}`, quand: 'Dériver une exponentielle.', mots: 'dérivée exp exponentielle' },
        { tex: r`\big(\ln(x)\big)' = \dfrac{1}{x} \qquad \big(\ln(u)\big)' = \dfrac{u'}{u}`, quand: 'Dériver un logarithme (u > 0).', mots: 'dérivée ln logarithme' },
      ],
      cartes: [
        { recto: r`$\big(e^{x}\big)' = \;?$`, verso: r`$e^{x}$` },
        { recto: r`$\big(e^{u}\big)' = \;?$`, verso: r`$u'\,e^{u}$` },
        { recto: r`$\big(\ln(x)\big)' = \;?$`, verso: r`$\dfrac{1}{x}$, pour $x > 0$.` },
        { recto: r`$\big(\ln(u)\big)' = \;?$`, verso: r`$\dfrac{u'}{u}$` },
        { recto: r`Que signifie $N'(t) = k\,N(t)$ ?`, verso: r`La vitesse de croissance est proportionnelle à la taille : croissance exponentielle au taux $k$.` },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'croissance', nom: 'Croissance et capitalisation',
      etapes: [
        { titre: 'La capitalisation continue',
          texte: r`<p class="idee">Un capital $P$ placé au taux annuel $r$, dont les intérêts s'ajoutent en permanence, vaut après $t$ années :</p>
            <div class="regle">$$A(t) = P\,e^{rt}$$</div>
            <p>$P$ est le capital de départ, $r$ le taux écrit en décimal (4 % s'écrit 0,04), $t$ la durée en années.</p>
            <p>Exemple du cours : 2 000 € à 4 % pendant 15 ans donnent $2\,000\,e^{0{,}04 \times 15} = 2\,000\,e^{0{,}6} \approx 3\,644{,}24$ €.</p>`,
          visuel: { type: 'courbe', x: [0, 30], y: [0, 12000], aire: true, axes: ['t (années)', 'A (€)'],
            courbes: [{ f: (t, p) => 2000 * Math.exp(p.r / 100 * t), nom: 'A(t)', nomEn: .5 }],
            params: [{ id: 'r', nom: 'taux $r$', min: 1, max: 8, pas: .5, val: 4, unite: ' %' }],
            point: { x: 15, pas: 1 },
            lecture: ({ x, y, p }) => r`$A(${fr(x, 0)}) = 2\,000\,e^{${fr(p.r / 100, 3)} \times ${fr(x, 0)}} \approx ${fr(y, 2, true)}$ €` } },
        { titre: 'Exemple résolu : 3 000 € à 5 %',
          texte: r`<p>Un placement de 3 000 € croît à 5 % par an en capitalisation continue. Quelle est sa valeur après 12 ans ?</p>`,
          lignes: [
            [r`On identifie les lettres.`, r`P = 3\,000 \qquad r = 0{,}05 \qquad t = 12`],
            [r`On remplace dans la formule.`, r`A(12) = 3\,000\,e^{0{,}05 \times 12} = 3\,000\,e^{0{,}6}`],
            [r`Calculatrice : d'abord l'exposant, puis $e^x$.`, r`e^{0{,}6} \approx 1{,}822119`],
            [r`On multiplie.`, r`A(12) \approx 3\,000 \times 1{,}822119 \approx 5\,466{,}36 \text{ €}`],
          ] },
        { titre: 'Multiplier chaque année, c\'est exponentiel',
          texte: r`<p class="idee">Ajouter la même quantité chaque année donne une croissance <b>linéaire</b>. Multiplier par le même nombre chaque année donne une croissance <b>exponentielle</b>.</p>
            <p>Une quantité multipliée par 1,05 chaque année (soit +5 %) vaut $Q_0 \times 1{,}05^{\,t}$ après $t$ années. Ajouter 5 unités chaque année donne $Q_0 + 5t$.</p>
            <p class="note">Les deux partent de 100 et se ressemblent au début. Regarde ce qui se passe après 30 ans.</p>`,
          visuel: { type: 'courbe', x: [0, 60], y: [0, 1600], axes: ['t (années)', ''],
            courbes: [{ f: t => 100 * Math.pow(1.05, t), nom: '100 × 1,05ᵗ', nomEn: .9 }, { f: t => 100 + 5 * t, nom: '100 + 5t', nomEn: .98, nomDessous: true }],
            point: { x: 20, pas: 1 },
            lecture: ({ x, y }) => r`après ${fr(x, 0).replace('{,}', ',')} ans : $${fr(y, 0)}$ en multipliant<small>contre $${fr(100 + 5 * x, 0)}$ en ajoutant</small>` } },
        { titre: 'Qui gagne à long terme ?',
          texte: r`<p class="idee">Quand $x$ devient grand, les trois familles de fonctions ne jouent pas dans la même catégorie.</p>
            <div class="regle">$$\ln(x) \;\ll\; x^{r} \;\ll\; b^{\,x} \qquad (r > 0,\; b > 1)$$</div>
            <p>Pour $x = 20$ : $\ln(20) \approx 3$, $20^2 = 400$, et $2^{20} = 1\,048\,576$.</p>
            <p>L'exponentielle finit <b>toujours</b> par dépasser n'importe quelle puissance, et toute puissance dépasse le logarithme.</p>`,
          visuel: { type: 'courbe', x: [0, 12], y: [0, 160],
            courbes: [{ f: x => Math.pow(2, x), nom: '2ˣ', nomEn: .58 }, { f: x => x * x, nom: 'x²', nomEn: .98 }, { f: ln, nom: 'ln(x)', nomEn: .98 }],
            point: { x: 6, pas: .5, min: .5 },
            lecture: ({ x }) => r`pour $x = ${fr(x)}$ : $\ln(x) \approx ${fr(Math.log(x), 1)}$, $x^2 = ${fr(x * x)}$, $2^x \approx ${fr(Math.pow(2, x), 0)}$` } },
        { titre: 'Une puissance avec n\'importe quel exposant',
          texte: r`<p class="idee">Pour donner un sens à $2^{\pi}$ ou $x^{0{,}7}$, on passe par exp et ln.</p>
            <div class="regle">$$x^{r} = e^{\,r\ln(x)} \qquad (x > 0)$$</div>
            <p>Exemple : $2^{\pi} = e^{\pi\ln(2)} \approx e^{2{,}1776} \approx 8{,}825$. Toutes les règles de calcul sur les puissances restent valables.</p>
            <p>C'est aussi ce qui relie les deux écritures d'une croissance : $1{,}05^{\,t} = e^{\,t\ln(1{,}05)} \approx e^{0{,}0488\,t}$.</p>` },
        { titre: 'Exemple résolu : retrouver le taux',
          texte: r`<p>Un volume de données suit $D(t) = D_0\,e^{kt}$. Il vaut 500 To à $t = 0$ et 1 660 To à $t = 3$. Trouver $D_0$ et $k$.</p>`,
          lignes: [
            [r`À $t = 0$, l'exponentielle vaut 1.`, r`D(0) = D_0\,e^{0} = D_0 = 500`],
            [r`On écrit la deuxième information.`, r`500\,e^{3k} = 1\,660`],
            [r`On isole l'exponentielle.`, r`e^{3k} = \dfrac{1\,660}{500} = 3{,}32`],
            [r`On prend le logarithme, puis on divise par 3.`, r`k = \dfrac{\ln(3{,}32)}{3} \approx \dfrac{1{,}200}{3} \approx 0{,}40`],
            [r`Interprétation : le volume croît au taux continu de 40 % par an, soit un facteur $e^{0{,}4} \approx 1{,}49$ chaque année (+49 %).`, ''],
          ] },
        { titre: "Exemple résolu : des économies d'échelle",
          texte: r`<p>Le coût mensuel pour stocker $D$ téraoctets est $C(D) = 80\,D^{0{,}8}$. Que devient ce coût quand le volume double ?</p>`,
          lignes: [
            [r`On remplace $D$ par $2D$.`, r`C(2D) = 80\,(2D)^{0{,}8}`],
            [r`Puissance d'un produit : $(xy)^{r} = x^{r}y^{r}$.`, r`C(2D) = 2^{0{,}8} \times 80\,D^{0{,}8} = 2^{0{,}8} \times C(D)`],
            [r`Calculatrice, touche puissance.`, r`2^{0{,}8} \approx 1{,}74`],
            [r`Quand le volume double, le coût est multiplié par 1,74 et non par 2. Avec un exposant plus petit que 1, le coût grandit <b>moins vite</b> que le volume : ce sont des économies d'échelle.`, ''],
            [r`Conséquence : le coût moyen par téraoctet diminue quand le volume augmente.`, r`\dfrac{C(D)}{D} = 80\,D^{0{,}8-1} = 80\,D^{-0{,}2}`],
          ] },
        { titre: 'Exemple résolu : une puissance appliquée à une exponentielle',
          texte: r`<p>Le volume stocké est $D(t) = 500\,e^{0{,}4t}$ et le coût est $C(D) = 80\,D^{0{,}8}$. Exprimer le coût en fonction du temps.</p>`,
          lignes: [
            [r`On remplace $D$ par son expression.`, r`C(D(t)) = 80\,\big(500\,e^{0{,}4t}\big)^{0{,}8}`],
            [r`Puissance d'un produit, puis puissance d'une puissance : les exposants se multiplient, $0{,}4 \times 0{,}8 = 0{,}32$.`, r`= 80 \times 500^{0{,}8} \times e^{0{,}32t}`],
            [r`Calculatrice : $500^{0{,}8} \approx 144{,}27$.`, r`C(D(t)) \approx 11\,542\,e^{0{,}32t}`],
            [r`Le coût suit lui aussi une exponentielle, mais avec un taux plus faible (0,32 au lieu de 0,4). Il double en $\dfrac{\ln(2)}{0{,}32} \approx 2{,}17$ ans, alors que le volume double en $\dfrac{\ln(2)}{0{,}4} \approx 1{,}73$ an.`, ''],
          ] },
        { titre: 'À toi',
          question: { enonce: r`Une quantité est multipliée par 1,05 chaque année : $Q(t) = Q_0 \times 1{,}05^{\,t}$. On l'écrit $Q(t) = Q_0\,e^{kt}$. Le taux $k$ vaut :`, choix: [r`$\ln(1{,}05) \approx 0{,}0488$`, r`$0{,}05$`, r`$1{,}05$`], bonne: 0,
            pourquoi: [r`Définition 4.6 : $1{,}05^{\,t} = e^{t\ln(1{,}05)}$, donc $k = \ln(1{,}05) \approx 0{,}0488$.`,
              r`$0{,}05$ est le taux annuel. En écriture exponentielle, c'est $\ln(1{,}05) \approx 0{,}0488$, un peu moins : $e^{0{,}05} \approx 1{,}0513$ dépasse 1,05.`,
              r`$1{,}05$ est le facteur multiplicatif, la base. Pour passer en base $e$ : $1{,}05^{\,t} = e^{t\ln(1{,}05)}$.`] } },
      ],
      formules: [
        { tex: r`A(t) = P\,e^{rt}`, quand: 'Capital P placé au taux r (en décimal) en capitalisation continue, après t années.', mots: 'capitalisation continue capital taux placement' },
        { tex: r`x^{r} = e^{\,r\ln(x)}`, quand: 'Définition d\'une puissance à exposant réel quelconque (x > 0).', mots: 'puissance réelle exposant' },
        { tex: r`\ln(x) \ll x^{r} \ll b^{\,x}`, quand: 'Comparaison des croissances quand x tend vers +∞ (r > 0, b > 1).', mots: 'croissance comparée long terme limite' },
      ],
      cartes: [
        { recto: r`Formule de la capitalisation continue ?`, verso: r`$A(t) = P\,e^{rt}$, avec $r$ en décimal et $t$ en années.` },
        { recto: r`Multiplier par 1,05 chaque année : quel type de croissance ?`, verso: r`Exponentielle : $Q_0 \times 1{,}05^{\,t}$.` },
        { recto: r`Entre $\ln(x)$, $x^2$ et $e^x$, qui croît le plus vite à long terme ?`, verso: r`$e^x$, puis $x^2$, puis $\ln(x)$.` },
        { recto: r`Comment définit-on $x^{r}$ pour $r$ réel ?`, verso: r`$x^{r} = e^{\,r\ln(x)}$, pour $x > 0$.` },
      ],
    },
  ],

  /* ==================================================================== */
  questions: [
    // Puissances
    { id: 'p1', notion: 'puissances', enonce: r`$8^{-2/3}$ est égal à :`, choix: [r`$\dfrac{1}{4}$`, r`$-4$`, r`$4$`], bonne: 0,
      pourquoi: [r`$8^{1/3} = 2$, puis $2^2 = 4$, et l'exposant négatif fait passer au dénominateur : $8^{-2/3} = \dfrac{1}{4}$.`,
        r`Un exposant négatif ne rend pas le nombre négatif : il donne l'<b>inverse</b>. $8^{-2/3} = \dfrac{1}{8^{2/3}} = \dfrac{1}{4}$.`,
        r`$4 = 8^{2/3}$ : tu as oublié le signe moins de l'exposant, qui fait prendre l'inverse.`],
      correction: [[r`L'exposant négatif donne l'inverse.`, r`8^{-2/3} = \dfrac{1}{8^{2/3}}`], [r`Le dénominateur 3 est une racine cubique, le numérateur 2 un carré.`, r`8^{2/3} = \big(8^{1/3}\big)^{2} = 2^{2} = 4`], [r`Donc :`, r`8^{-2/3} = \dfrac{1}{4}`]] },
    { id: 'p2', notion: 'puissances', enonce: r`Pour $x > 0$, $\dfrac{x^{5/3}\,\sqrt{x}}{x^{2/3}}$ est égal à :`, choix: [r`$x^{3/2}$`, r`$x^{5/4}$`, r`$x^{17/6}$`], bonne: 0,
      pourquoi: [r`$\sqrt{x} = x^{1/2}$, puis $\tfrac53 + \tfrac12 - \tfrac23 = 1 + \tfrac12 = \tfrac32$.`,
        r`Tu as multiplié puis divisé les exposants : $\tfrac53 \times \tfrac12 \div \tfrac23 = \tfrac54$. Pour un produit on <b>additionne</b> les exposants, pour un quotient on les <b>soustrait</b>.`,
        r`Tu as ajouté l'exposant du dénominateur : $\tfrac53 + \tfrac12 + \tfrac23 = \tfrac{17}{6}$. Diviser par $x^{2/3}$, c'est soustraire $\tfrac23$.`],
      correction: [[r`On écrit la racine comme une puissance.`, r`\sqrt{x} = x^{1/2}`], [r`Produit : on additionne ; quotient : on soustrait.`, r`\dfrac{5}{3} + \dfrac{1}{2} - \dfrac{2}{3} = 1 + \dfrac{1}{2} = \dfrac{3}{2}`], [r`Donc :`, r`x^{3/2}`]] },
    { id: 'p3', notion: 'puissances', enonce: r`$\left(\dfrac{1}{16}\right)^{-3/4}$ est égal à :`, choix: [r`$8$`, r`$\dfrac{1}{8}$`, r`$-8$`], bonne: 0,
      pourquoi: [r`L'exposant négatif inverse la fraction : $\left(\tfrac{1}{16}\right)^{-3/4} = 16^{3/4} = (16^{1/4})^3 = 2^3 = 8$.`,
        r`$\dfrac{1}{8} = \left(\dfrac{1}{16}\right)^{3/4}$ : tu as oublié le signe moins, qui fait prendre l'inverse.`,
        r`Un exposant négatif ne change pas le signe du résultat : il inverse. L'inverse de $\tfrac{1}{16}$ est 16, et $16^{3/4} = 8$.`],
      correction: [[r`L'exposant négatif inverse la fraction.`, r`\left(\dfrac{1}{16}\right)^{-3/4} = 16^{3/4}`], [r`Racine quatrième, puis cube.`, r`16^{1/4} = 2 \qquad 2^{3} = 8`]] },
    { id: 'p4', notion: 'puissances', enonce: r`La fonction $f(x) = (3 - x)^{1/2}$ est définie pour :`, choix: [r`$x \le 3$`, r`$x \ge 3$`, r`$x \ge 0$`], bonne: 0,
      pourquoi: [r`L'exposant $\tfrac12$ est une racine carrée (dénominateur 2, pair) : il faut $3 - x \ge 0$, soit $x \le 3$.`,
        r`Erreur de sens : $3 - x \ge 0$ donne $3 \ge x$. Pour $x = 4$, $3 - x = -1$ et $\sqrt{-1}$ n'existe pas.`,
        r`C'est la condition pour $x^{1/2}$. Ici la racine porte sur $3 - x$ : c'est lui qui doit être positif ou nul. Pour $x = 5$, par exemple, $3 - x < 0$.`] },
    { id: 'p5', notion: 'puissances', enonce: r`D'après la Définition 4.1 du cours, la fonction $f(x) = x^{4/6}$ est définie sur :`, choix: [r`$\mathbb{R}$`, r`$[0\,;+\infty[$`, r`$]0\,;+\infty[$`], bonne: 0,
      pourquoi: [r`La définition demande d'écrire l'exposant sous forme <b>irréductible</b> : $\tfrac46 = \tfrac23$. Le dénominateur 3 est impair : $D_f = \mathbb{R}$.`,
        r`Le dénominateur 6 est pair, mais la fraction n'est pas irréductible : $\tfrac46 = \tfrac23$, de dénominateur 3, impair. Tout réel convient.`,
        r`On n'exclut 0 que si l'exposant est négatif. Et après simplification, $\tfrac46 = \tfrac23$ a un dénominateur impair : $D_f = \mathbb{R}$.`] },
    { id: 'p6', notion: 'puissances', enonce: r`La fonction $h(x) = x^{-3/2}$ est définie sur :`, choix: [r`$]0\,;+\infty[$`, r`$\mathbb{R} \setminus \{0\}$`, r`$[0\,;+\infty[$`], bonne: 0,
      pourquoi: [r`Dénominateur 2, pair : il faut $x \ge 0$. Exposant négatif : $h(x) = \dfrac{1}{x^{3/2}}$, donc $x \neq 0$.`,
        r`L'exposant négatif exclut bien 0, mais le dénominateur 2 est pair : $x^{3/2} = (\sqrt{x})^3$ n'existe pas pour $x < 0$.`,
        r`En 0 on diviserait par $0^{3/2} = 0$ : l'exposant négatif exclut 0 (Définition 4.1).`] },
    { id: 'pg1', notion: 'puissances', gen: () => {
      let a, b, c;
      do { a = entier(2, 5); b = entier(2, 4); c = entier(1, 9); } while (new Set([a * b - c, a + b - c, a * b + c]).size < 3 || a * b === c || a + b === c);
      return { enonce: r`Pour $x > 0$, $\dfrac{(x^{${a}})^{${b}}}{${xp(c)}}$ est égal à :`, choix: [`$${xp(a * b - c)}$`, `$${xp(a + b - c)}$`, `$${xp(a * b + c)}$`], bonne: 0,
        pourquoi: [r`Puissance de puissance : on multiplie, $${a} \times ${b} = ${a * b}$. Puis quotient : on soustrait, $${a * b} - ${c} = ${a * b - c}$.`,
          r`Tu as additionné ${a} et ${b}. Pour une puissance de puissance, $(x^{${a}})^{${b}}$, on <b>multiplie</b> les exposants.`,
          r`Diviser par $${xp(c)}$, c'est <b>soustraire</b> ${c} à l'exposant, pas l'ajouter.`] };
    } },
    { id: 'pg2', notion: 'puissances', gen: () => {
      const [n, pw, q] = tirer([[8, 2, 3], [16, 3, 4], [27, 2, 3], [32, 3, 5], [81, 3, 4], [125, 2, 3], [4, 3, 2], [9, 3, 2]]), r0 = Math.round(n ** (1 / q)), bon = r0 ** pw;
      const rac = q === 2 ? 'racine carrée' : q === 3 ? 'racine cubique' : `racine ${q}-ième`;
      return { enonce: r`$${n}^{-${pw}/${q}}$ est égal à :`, choix: [r`$\dfrac{1}{${bon}}$`, `$-${bon}$`, `$${bon}$`], bonne: 0,
        pourquoi: [r`$${n}^{1/${q}} = ${r0}$, $${r0}^{${pw}} = ${bon}$, et l'exposant négatif donne l'inverse : $\dfrac{1}{${bon}}$.`,
          r`Un exposant négatif ne rend pas le résultat négatif : il donne l'<b>inverse</b>, $\dfrac{1}{${bon}}$.`,
          r`$${bon} = ${n}^{${pw}/${q}}$ : tu as oublié le signe moins de l'exposant, qui fait prendre l'inverse.`],
        correction: [[`L'exposant négatif donne l'inverse.`, r`${n}^{-${pw}/${q}} = \dfrac{1}{${n}^{${pw}/${q}}}`], [`${rac[0].toUpperCase() + rac.slice(1)}, puis puissance ${pw}.`, r`${n}^{1/${q}} = ${r0} \qquad ${r0}^{${pw}} = ${bon}`]] };
    } },
    { id: 'pg3', notion: 'puissances', gen: () => {
      const a = tirer([1, 3, 5, 7]), b = entier(1, 4);
      return { enonce: r`Pour $x > 0$, $\sqrt{${xp(a)}} \times ${xp(b)}$ est égal à :`, choix: [`$x^{${fq(a + 2 * b, 2)}}$`, (a + b) === 2 ? '$x$' : `$x^{${fq(a + b, 2)}}$`, `$${xp(2 * a + b)}$`], bonne: 0,
        pourquoi: [r`$\sqrt{${xp(a)}} = x^{${a}/2}$, puis on additionne : $\dfrac{${a}}{2} + ${b} = \dfrac{${a + 2 * b}}{2}$.`,
          r`La racine ne porte que sur $${xp(a)}$, pas sur $${xp(b)}$ : seul l'exposant ${a} est divisé par 2.`,
          r`Une racine carrée est un exposant $\tfrac12$ : on <b>divise</b> l'exposant par 2, on ne le multiplie pas.`] };
    } },

    { id: 'p7', notion: 'puissances', enonce: r`Pour $x > 0$, $\dfrac{\sqrt[3]{x^{2}}}{\sqrt{x}}$ s'écrit aussi :`, choix: [r`$x^{1/6}$`, r`$x^{4/3}$`, r`$x^{7/6}$`], bonne: 0,
      pourquoi: [r`$\sqrt[3]{x^2} = x^{2/3}$ et $\sqrt{x} = x^{1/2}$ ; quotient : $\tfrac23 - \tfrac12 = \tfrac16$.`,
        r`Tu as divisé les exposants : $\tfrac23 \div \tfrac12 = \tfrac43$. Pour un quotient de puissances, on les <b>soustrait</b>.`,
        r`Tu as additionné les exposants : $\tfrac23 + \tfrac12 = \tfrac76$. Diviser par $x^{1/2}$, c'est <b>soustraire</b> $\tfrac12$.`],
      correction: [[r`On écrit les racines comme des puissances.`, r`\sqrt[3]{x^{2}} = x^{2/3} \qquad \sqrt{x} = x^{1/2}`], [r`Quotient : on soustrait les exposants.`, r`\dfrac{2}{3} - \dfrac{1}{2} = \dfrac{4 - 3}{6} = \dfrac{1}{6}`]] },
    { id: 'p8', notion: 'puissances', enonce: r`Pour $x > 0$, $\dfrac{1}{\sqrt[4]{x^{3}}}$ s'écrit aussi :`, choix: [r`$x^{-3/4}$`, r`$x^{-4/3}$`, r`$-x^{3/4}$`], bonne: 0,
      pourquoi: [r`$\sqrt[4]{x^3} = x^{3/4}$, et passer au dénominateur change le signe de l'exposant.`,
        r`La fraction est inversée : l'indice de la racine (4) va au <b>dénominateur</b> de l'exposant, la puissance (3) au numérateur.`,
        r`Le signe moins va dans l'exposant, pas devant : $-x^{3/4}$ est négatif, alors que $\dfrac{1}{\sqrt[4]{x^{3}}}$ est positif.`] },
    { id: 'pg4', notion: 'puissances', gen: () => {
      let a, b, c;
      do { a = entier(1, 4); b = entier(2, 4); c = entier(2, 9); } while (new Set([c - a * b, c - a + b, c + a * b]).size < 3 || c - a * b === 0 || c - a + b === 0);
      return { enonce: r`Pour $x > 0$, $(x^{-${a}})^{${b}} \times ${xp(c)}$ est égal à :`, choix: [`$${xp(c - a * b)}$`, `$${xp(c - a + b)}$`, `$${xp(c + a * b)}$`], bonne: 0,
        pourquoi: [r`$(x^{-${a}})^{${b}} = x^{-${a * b}}$ (on multiplie), puis $-${a * b} + ${c} = ${c - a * b}$.`,
          r`Tu as additionné $-${a}$ et ${b}. Pour une puissance de puissance, on <b>multiplie</b> : $-${a} \times ${b} = -${a * b}$.`,
          r`Tu as perdu le signe moins : $(x^{-${a}})^{${b}} = x^{-${a * b}}$, pas $x^{${a * b}}$.`] };
    } },

    // Le logarithme
    { id: 'l1', notion: 'logarithme', source: 'prof', num: 401, enonce: r`La fonction $\ln$ est définie sur :`, choix: [r`$\mathbb{R}$`, r`$]0\,;+\infty[$`, r`$[0\,;+\infty[$`], bonne: 1,
      pourquoi: [r`$\ln(x)$ n'existe pas pour $x \le 0$ : aucune puissance de $e$ ne donne un nombre négatif ou nul.`, r`Il faut $x$ strictement positif.`, r`Zéro est exclu : $\ln(0)$ n'existe pas, car $e^y$ ne vaut jamais 0.`] },
    { id: 'l2', notion: 'logarithme', source: 'prof', num: 402, enonce: r`$\ln(e^{5})$ est égal à :`, choix: [r`$e^{5}$`, r`$5$`, r`$\ln(5)$`], bonne: 1,
      pourquoi: [r`ln défait l'exponentielle : il ne reste que la puissance, 5.`, r`$\ln(e^{k}) = k$.`, r`$\ln(e^5)$ demande « $e$ puissance combien donne $e^5$ ? ». Réponse : 5.`] },
    { id: 'l3', notion: 'logarithme', enonce: r`$\ln\big(\sqrt{e}\big) + \ln\!\left(\dfrac{1}{e^{2}}\right)$ est égal à :`, choix: [r`$-\dfrac{3}{2}$`, r`$\dfrac{5}{2}$`, r`$-1$`], bonne: 0,
      pourquoi: [r`$\sqrt{e} = e^{1/2}$ et $\dfrac{1}{e^2} = e^{-2}$ : on obtient $\tfrac12 - 2 = -\tfrac32$.`,
        r`$\ln\!\left(\dfrac{1}{e^{2}}\right) = \ln(e^{-2}) = -2$, pas $+2$ : l'inverse donne un exposant négatif.`,
        r`$\ln(\sqrt{e})$ vaut $\tfrac12$, pas 1 : $\sqrt{e} = e^{1/2}$.`],
      correction: [[r`On écrit tout en puissances de $e$.`, r`\sqrt{e} = e^{1/2} \qquad \dfrac{1}{e^{2}} = e^{-2}`], [r`$\ln(e^k) = k$.`, r`\dfrac{1}{2} + (-2) = -\dfrac{3}{2}`]] },
    { id: 'l4', notion: 'logarithme', enonce: r`Pour quelles valeurs de $x$ le nombre $\ln(x - 2)$ est-il strictement négatif ?`, choix: [r`$2 < x < 3$`, r`$x < 3$`, r`$0 < x < 1$`], bonne: 0,
      pourquoi: [r`Il faut $x - 2 > 0$ pour que le logarithme existe, et $\ln(x - 2) < 0$ quand $0 < x - 2 < 1$ : donc $2 < x < 3$.`,
        r`Tu as oublié la condition d'existence : $\ln(x - 2)$ n'existe que si $x > 2$. Pour $x = 1$, $\ln(-1)$ n'a pas de sens.`,
        r`C'est la condition pour $\ln(x)$. Ici c'est $x - 2$ qui doit être entre 0 et 1, donc $x$ entre 2 et 3.`] },
    { id: 'l5', notion: 'logarithme', enonce: r`$\log_{4}(8)$ est égal à :`, choix: [r`$\dfrac{3}{2}$`, r`$2$`, r`$3$`], bonne: 0,
      pourquoi: [r`On cherche $y$ tel que $4^{y} = 8$. Comme $4 = 2^2$ et $8 = 2^3$ : $2^{2y} = 2^3$, donc $y = \tfrac32$. Vérification : $4^{3/2} = (\sqrt{4})^3 = 8$.`,
        r`Tu as divisé 8 par 4. Le logarithme demande à quelle <b>puissance</b> élever 4 pour obtenir 8 : $4^2 = 16$, c'est trop.`,
        r`$3 = \log_{2}(8)$ : c'est en base 2. En base 4, $4^3 = 64$.`],
      correction: [[r`Définition 4.2.`, r`\log_{4}(8) = y \iff 4^{y} = 8`], [r`Avec la formule de changement de base.`, r`\log_{4}(8) = \dfrac{\ln(8)}{\ln(4)} = \dfrac{3\ln(2)}{2\ln(2)} = \dfrac{3}{2}`]] },
    { id: 'l6', notion: 'logarithme', enonce: r`À la calculatrice, $\ln(0{,}001)$ vaut environ :`, choix: [r`$-6{,}91$`, r`$0$, car $\ln(x)$ tend vers 0 quand $x$ tend vers 0`, r`rien : il n'existe pas, car $0{,}001 < 1$`], bonne: 0,
      pourquoi: [r`$\ln(0{,}001) = \ln(10^{-3}) = -3\ln(10) \approx -6{,}91$. Près de 0, $\ln$ plonge vers $-\infty$.`,
        r`Quand $x$ tend vers 0 par valeurs positives, $\ln(x)$ tend vers $-\infty$, pas vers 0. C'est $\ln(1)$ qui vaut 0.`,
        r`$\ln$ est définie pour tout $x > 0$, donc aussi entre 0 et 1. Elle y est simplement négative.`] },
    { id: 'lg1', notion: 'logarithme', gen: () => {
      let a, b; do { a = entier(2, 9); b = entier(1, 6); } while (a === b);
      const eb = b === 1 ? 'e' : `e^{${b}}`;
      return { enonce: r`$\ln\big(e^{${a}}\big) + \ln\!\left(\dfrac{1}{${eb}}\right)$ est égal à :`, choix: [`$${a - b}$`, `$${a + b}$`, `$${ep(a - b)}$`], bonne: 0,
        pourquoi: [r`$\ln(e^{${a}}) = ${a}$ et $\dfrac{1}{${eb}} = e^{-${b}}$, donc $\ln(e^{-${b}}) = -${b}$. Total : $${a - b}$.`,
          r`$\ln\!\left(\dfrac{1}{${eb}}\right) = -${b}$, pas $+${b}$ : l'inverse donne un exposant négatif.`,
          r`Le logarithme défait l'exponentielle : le résultat est un simple nombre, $${a} - ${b} = ${a - b}$, sans $e$.`] };
    } },
    { id: 'lg2', notion: 'logarithme', gen: () => {
      const b = tirer([2, 3, 5, 10]), k = b === 10 ? tirer([1, 3]) : tirer([1, 3, 5]), N = b ** k, bk = k === 1 ? `${b}` : `${b}^{${k}}`;
      return { enonce: r`$\log_{${b}}\big(\sqrt{${fr(N)}}\big)$ est égal à :`, choix: [r`$\dfrac{${k}}{2}$`, `$${k}$`, `$${2 * k}$`], bonne: 0,
        pourquoi: [r`$${fr(N)} = ${bk}$, donc $\sqrt{${fr(N)}} = ${b}^{${k}/2}$ et $\log_{${b}}\big(${b}^{${k}/2}\big) = \dfrac{${k}}{2}$.`,
          r`$${k} = \log_{${b}}(${fr(N)})$ : tu as oublié la racine. Une racine carrée divise l'exposant par 2.`,
          r`Une racine carrée <b>divise</b> l'exposant par 2 (c'est un exposant $\tfrac12$), elle ne le multiplie pas.`],
        correction: [[`On écrit ${nb(N)} comme une puissance de ${b}.`, r`\sqrt{${fr(N)}} = \big(${bk}\big)^{1/2} = ${b}^{${k}/2}`], [`Définition 4.2.`, r`\log_{${b}}\big(${b}^{${k}/2}\big) = \dfrac{${k}}{2}`]] };
    } },

    // Propriétés
    { id: 'q1', notion: 'proprietes', source: 'prof', num: 403, enonce: r`Pour $a > 0$ et $b > 0$, $\ln(ab)$ est égal à :`, choix: [r`$\ln(a) + \ln(b)$`, r`$\ln(a)\,\ln(b)$`, r`$\ln(a - b)$`], bonne: 0,
      pourquoi: [r`Le logarithme transforme un produit en somme.`, r`Le produit à l'intérieur ressort en somme, pas en produit.`, r`Aucune formule ne donne $\ln(a - b)$, qui n'existe d'ailleurs que si $a > b$. Le produit $ab$ ressort en <b>somme</b> de logarithmes : $\ln(a) + \ln(b)$.`] },
    { id: 'q2', notion: 'proprietes', enonce: r`$\ln(50) - 2\ln(5)$ est égal à :`, choix: [r`$\ln(2)$`, r`$\ln(5)$`, r`$\ln(25)$`], bonne: 0,
      pourquoi: [r`$2\ln(5) = \ln(5^2) = \ln(25)$, puis $\ln(50) - \ln(25) = \ln\!\left(\dfrac{50}{25}\right) = \ln(2)$.`,
        r`Tu as écrit $2\ln(5) = \ln(10)$. L'exposant remonte en puissance : c'est $\ln(5^{2}) = \ln(25)$, pas $\ln(2 \times 5)$.`,
        r`Tu as soustrait à l'intérieur : $\ln(50 - 25)$. Une différence de logarithmes est le logarithme d'un <b>quotient</b>.`],
      correction: [[r`Le coefficient remonte en exposant.`, r`2\ln(5) = \ln(5^{2}) = \ln(25)`], [r`Différence de logarithmes : quotient.`, r`\ln(50) - \ln(25) = \ln\!\left(\dfrac{50}{25}\right) = \ln(2)`]] },
    { id: 'q3', notion: 'proprietes', enonce: r`Pour quels réels $x$ l'égalité $\ln(x^{2}) = 2\ln(x)$ est-elle vraie ?`, choix: [r`pour $x > 0$ seulement`, r`pour tout $x \neq 0$`, r`pour tout réel $x$`], bonne: 0,
      pourquoi: [r`Le membre de droite, $2\ln(x)$, n'existe que pour $x > 0$ : la Proposition 4.2 est énoncée pour $x > 0$.`,
        r`$\ln(x^2)$ existe bien pour tout $x \neq 0$, mais $2\ln(x)$ n'existe pas pour $x < 0$. Pour $x = -1$ : $\ln(1) = 0$ à gauche, $2\ln(-1)$ impossible à droite.`,
        r`En $x = 0$, ni $\ln(0^2)$ ni $\ln(0)$ n'existent. Et pour $x < 0$, $\ln(x)$ n'existe pas.`] },
    { id: 'q4', notion: 'proprietes', source: 'prof', num: 408, enonce: r`Pour $a > 0$ et $a \neq 1$, le logarithme en base $a$ est donné par :`, choix: [r`$\log_a(x) = \dfrac{\ln(x)}{\ln(a)}$`, r`$\log_a(x) = \ln(x) - \ln(a)$`, r`$\log_a(x) = a\,\ln(x)$`], bonne: 0,
      pourquoi: [r`C'est la formule de changement de base.`, r`$\ln(x) - \ln(a)$ vaut $\ln(x/a)$. Le changement de base est un <b>quotient</b> de logarithmes.`, r`On divise par $\ln(a)$, on ne multiplie pas par $a$.`] },
    { id: 'q5', notion: 'proprietes', enonce: r`Laquelle de ces égalités est vraie pour tout $x > 0$ ?`, choix: [r`$\ln(3x) - \ln(3) = \ln(x)$`, r`$\ln(x + 3) = \ln(x) + \ln(3)$`, r`$\big(\ln(x)\big)^{2} = 2\ln(x)$`], bonne: 0,
      pourquoi: [r`$\ln(3x) = \ln(3) + \ln(x)$ (logarithme d'un produit), donc $\ln(3x) - \ln(3) = \ln(x)$.`,
        r`Le logarithme transforme les <b>produits</b>, pas les sommes : $\ln(x) + \ln(3) = \ln(3x)$. Pour $x = 1$ : $\ln(4) \approx 1{,}39$ mais $\ln(1) + \ln(3) \approx 1{,}10$.`,
        r`$2\ln(x) = \ln(x^2)$ : c'est l'exposant <b>à l'intérieur</b> qui descend. $(\ln x)^2$ est le carré du logarithme : pour $x = e$, il vaut 1, alors que $2\ln(e) = 2$.`] },
    { id: 'q6', notion: 'proprietes', enonce: r`On sait que $\ln(a) = 2$ et $\ln(b) = 3$. Alors $\ln\!\left(\dfrac{a^{2}}{\sqrt{b}}\right)$ vaut :`, choix: [r`$\dfrac{5}{2}$`, r`$\dfrac{8}{3}$`, r`$-2$`], bonne: 0,
      pourquoi: [r`$\ln(a^2) - \ln(b^{1/2}) = 2\ln(a) - \tfrac12\ln(b) = 4 - \tfrac32 = \tfrac52$.`,
        r`Tu as divisé les logarithmes : $\dfrac{4}{3/2}$. Le logarithme d'un quotient est une <b>différence</b> : $\ln(a^2) - \ln(\sqrt{b})$.`,
        r`Tu as traité $\sqrt{b}$ comme $b^2$ : $4 - 2 \times 3$. Une racine carrée est un exposant $\tfrac12$ : $\ln(\sqrt{b}) = \tfrac12 \times 3$.`],
      correction: [[r`Quotient : différence.`, r`\ln\!\left(\dfrac{a^{2}}{\sqrt{b}}\right) = \ln(a^{2}) - \ln\big(b^{1/2}\big)`], [r`Les exposants descendent devant.`, r`2\ln(a) - \dfrac{1}{2}\ln(b) = 2 \times 2 - \dfrac{1}{2} \times 3 = 4 - \dfrac{3}{2} = \dfrac{5}{2}`]] },
    { id: 'qg1', notion: 'proprietes', gen: () => {
      let i, j; do { i = entier(1, 3); j = entier(1, 2); } while (i === 1 && j === 1);
      const N = 2 ** i * 3 ** j, t = (k, b) => `${k === 1 ? '' : k}\\ln(${b})`, c = (k, b) => (k === 1 ? `\\ln(${b})` : `\\big(\\ln(${b})\\big)^{${k}}`), pw = (b, k) => (k === 1 ? `${b}` : `${b}^{${k}}`);
      const [k, b] = i > 1 ? [i, 2] : [j, 3];
      return { enonce: r`$\ln(${N})$ est égal à :`, choix: [`$${t(i, 2)} + ${t(j, 3)}$`, `$${c(i, 2)} + ${c(j, 3)}$`, `$${t(i, 2)} \\times ${t(j, 3)}$`], bonne: 0,
        pourquoi: [r`$${N} = ${pw(2, i)} \times ${pw(3, j)}$ : le produit devient une somme, et les exposants descendent devant.`,
          r`L'exposant descend <b>devant</b> le logarithme : $\ln(${b}^{${k}}) = ${k}\ln(${b})$, pas $\big(\ln(${b})\big)^{${k}}$.`,
          r`Le logarithme d'un produit est une <b>somme</b> de logarithmes, pas un produit.`],
        correction: [[`On décompose ${N}.`, r`${N} = ${pw(2, i)} \times ${pw(3, j)}`], [`Produit, puis exposants.`, r`\ln(${N}) = \ln(${pw(2, i)}) + \ln(${pw(3, j)}) = ${t(i, 2)} + ${t(j, 3)}`]] };
    } },
    { id: 'qg2', notion: 'proprietes', gen: () => {
      let u, k; do { u = tirer([2, 3, 4, 5, -2]); k = entier(2, 5); } while (new Set([k * u - 1, k * (u - 1), u ** k - 1]).size < 3);
      return { enonce: r`On sait que $\ln(a) = ${u}$. Alors $\ln\!\left(\dfrac{a^{${k}}}{e}\right)$ vaut :`, choix: [`$${k * u - 1}$`, `$${k * (u - 1)}$`, `$${u ** k - 1}$`], bonne: 0,
        pourquoi: [r`$\ln(a^{${k}}) - \ln(e) = ${k}\ln(a) - 1 = ${k} \times ${p(u)} - 1 = ${k * u - 1}$.`,
          r`Tu as multiplié $\ln(a) - 1$ par ${k}. L'exposant ${k} ne porte que sur $a$ : $\ln(a^{${k}}) = ${k}\ln(a)$, et on retire ensuite $\ln(e) = 1$.`,
          r`Tu as calculé $\big(\ln(a)\big)^{${k}}$. L'exposant descend <b>devant</b> le logarithme : $\ln(a^{${k}}) = ${k}\ln(a)$.`] };
    } },
    { id: 'qg3', notion: 'proprietes', gen: () => {
      let b, x, v; do { b = tirer([2, 3, 5]); x = tirer([10, 20, 50, 100]); v = [Math.log(x) / Math.log(b), Math.log(x) - Math.log(b), x / b]; } while (Math.min(Math.abs(v[0] - v[1]), Math.abs(v[0] - v[2])) < .4); // « environ » : aucun piège ne doit pouvoir passer pour un arrondi de la bonne réponse
      return { enonce: r`À la calculatrice, $\log_{${b}}(${x})$ vaut environ :`, choix: v.map(n => `$${fr(n, 2)}$`), bonne: 0,
        pourquoi: [r`$\log_{${b}}(${x}) = \dfrac{\ln(${x})}{\ln(${b})}$.`, r`Tu as calculé $\ln(${x}) - \ln(${b})$, qui vaut $\ln(${x}/${b})$. Le changement de base est un quotient.`, r`Tu as divisé ${x} par ${b}. Il faut diviser les <b>logarithmes</b> : $\dfrac{\ln(${x})}{\ln(${b})}$.`],
        correction: [[r`Formule de changement de base.`, r`\log_{${b}}(${x}) = \dfrac{\ln(${x})}{\ln(${b})}`], [r`Calculatrice.`, r`\dfrac{${fr(Math.log(x), 4)}}{${fr(Math.log(b), 4)}} \approx ${fr(v[0], 2)}`]] };
    } },

    // L'exponentielle
    { id: 'e1', notion: 'exponentielle', source: 'prof', num: 405, enonce: r`La fonction exponentielle $x \mapsto e^{x}$ est :`, choix: [r`décroissante sur $\mathbb{R}$`, r`constante sur $\mathbb{R}$`, r`croissante sur $\mathbb{R}$`], bonne: 2,
      pourquoi: [r`Elle monte toujours : $e^{x}$ augmente quand $x$ augmente.`, r`Elle varie : $e^0 = 1$ et $e^1 \approx 2{,}718$.`, r`Strictement croissante, et de plus en plus vite.`] },
    { id: 'e2', notion: 'exponentielle', source: 'prof', num: 404, enonce: r`$e^{\ln(12)}$ est égal à :`, choix: [r`$12$`, r`$\ln(12)$`, r`$e^{12}$`], bonne: 0,
      pourquoi: [r`exp et ln sont réciproques.`, r`exp défait entièrement le logarithme : il reste 12.`, r`exp défait le ln : il ne reste que 12.`] },
    { id: 'e3', notion: 'exponentielle', enonce: r`Quel est le signe de $f(x) = (x - 2)\,e^{x}$ ?`, choix: [r`négatif sur $]-\infty\,;2[$, positif sur $]2\,;+\infty[$`, r`positif pour tout $x$, car $e^{x} > 0$`, r`nul en $x = 0$ et en $x = 2$, du signe de $x(x - 2)$ ailleurs`], bonne: 0,
      pourquoi: [r`$e^{x} > 0$ pour tout $x$ : le signe de $f$ est celui de $x - 2$.`,
        r`$e^{x}$ est bien toujours positif, mais il est multiplié par $x - 2$, négatif pour $x < 2$. Par exemple $f(0) = -2$.`,
        r`$e^{0} = 1$, pas 0 : $f(0) = (0 - 2) \times 1 = -2$. Une exponentielle ne s'annule jamais, donc $f$ ne s'annule qu'en $x = 2$.`] },
    { id: 'e4', notion: 'exponentielle', enonce: r`$e^{2\ln(3)}$ est égal à :`, choix: [r`$9$`, r`$6$`, r`$3e^{2}$`], bonne: 0,
      pourquoi: [r`$2\ln(3) = \ln(3^2) = \ln(9)$, et $e^{\ln(9)} = 9$.`,
        r`Le 2 n'est pas un facteur de 3 : $2\ln(3) = \ln(3^{2})$, donc le résultat est $3^2 = 9$, pas $2 \times 3$.`,
        r`Tu as séparé en $e^{2} \times e^{\ln(3)}$ : ce serait vrai pour $e^{2 + \ln(3)}$. Ici c'est un <b>produit</b> dans l'exposant : $e^{2\ln(3)} = \big(e^{\ln(3)}\big)^{2} = 9$.`] },
    { id: 'e5', notion: 'exponentielle', enonce: r`Soit $f(x) = 3 + 2e^{-x}$. Quand $x$ tend vers $+\infty$, la courbe de $f$ se rapproche de la droite :`, choix: [r`$y = 3$`, r`$y = 5$`, r`$y = 0$`], bonne: 0,
      pourquoi: [r`Quand $x$ tend vers $+\infty$, $-x$ tend vers $-\infty$, donc $e^{-x}$ tend vers 0 : $f(x)$ tend vers $3 + 0 = 3$.`,
        r`$5 = f(0) = 3 + 2e^{0}$ : c'est la valeur en $x = 0$. Quand $x$ grandit, $e^{-x}$ devient minuscule.`,
        r`C'est $e^{-x}$ qui tend vers 0, pas $f$ : il reste le 3.`] },
    { id: 'e6', notion: 'exponentielle', enonce: r`Pour tout réel $x$, $\dfrac{e^{2x} \times e^{1 - x}}{e^{x + 1}}$ est égal à :`, choix: [r`$1$`, r`$e^{2}$`, r`$e^{2x + 2}$`], bonne: 0,
      pourquoi: [r`Exposant : $2x + (1 - x) - (x + 1) = 0$, et $e^{0} = 1$.`,
        r`Tu as oublié les parenthèses : on soustrait <b>tout</b> l'exposant $x + 1$, donc $-x - 1$, pas $-x + 1$.`,
        r`Diviser par $e^{x + 1}$, c'est <b>soustraire</b> $x + 1$ à l'exposant, pas l'ajouter.`],
      correction: [[r`Produit : on additionne les exposants.`, r`e^{2x} \times e^{1 - x} = e^{2x + 1 - x} = e^{x + 1}`], [r`Quotient : on soustrait.`, r`\dfrac{e^{x + 1}}{e^{x + 1}} = e^{0} = 1`]] },
    { id: 'e7', notion: 'exponentielle', enonce: r`L'ensemble des valeurs prises par $f(x) = e^{x} - 3$ (son image) est :`, choix: [r`$]-3\,;+\infty[$`, r`$]0\,;+\infty[$`, r`$]3\,;+\infty[$`], bonne: 0,
      pourquoi: [r`$e^{x}$ prend toutes les valeurs de $]0\,;+\infty[$ ; en retirant 3, on obtient $]-3\,;+\infty[$.`,
        r`C'est l'image de $e^{x}$. Ici on retire 3 : $f(x) > 0 - 3 = -3$. Par exemple $f(0) = -2$.`,
        r`Erreur de signe : on <b>retire</b> 3. Comme $e^{x} > 0$, $f(x) = e^{x} - 3 > -3$.`] },
    { id: 'eg1', notion: 'exponentielle', gen: () => {
      let a, b, c; do { a = entier(2, 7); b = entier(2, 7); c = entier(2, 9); } while (new Set([a + b - c, a * b - c, a + b + c]).size < 3 || a + b === c || a * b === c);
      return { enonce: r`$\dfrac{e^{${a}} \times e^{${b}}}{e^{${c}}}$ est égal à :`, choix: [`$${ep(a + b - c)}$`, `$${ep(a * b - c)}$`, `$${ep(a + b + c)}$`], bonne: 0,
        pourquoi: [r`Produit : on additionne, $${a} + ${b} = ${a + b}$. Quotient : on soustrait, $${a + b} - ${c} = ${a + b - c}$.`,
          r`Tu as multiplié ${a} et ${b} : c'est la règle de $\big(e^{${a}}\big)^{${b}}$. Pour un produit, on additionne.`,
          r`Diviser par $e^{${c}}$, c'est <b>soustraire</b> ${c} à l'exposant.`] };
    } },
    { id: 'eg2', notion: 'exponentielle', gen: () => {
      let a, b; do { a = entier(2, 4); b = entier(2, 5); } while (new Set([b ** a, a * b, a ** b]).size < 3);
      return { enonce: r`$e^{${a}\ln(${b})}$ est égal à :`, choix: [`$${b ** a}$`, `$${a * b}$`, `$${a ** b}$`], bonne: 0,
        pourquoi: [r`$${a}\ln(${b}) = \ln(${b}^{${a}})$, et $e^{\ln(X)} = X$ : on obtient $${b}^{${a}} = ${b ** a}$. C'est la Définition 4.6 : $${b}^{${a}} = e^{${a}\ln(${b})}$.`,
          r`Le ${a} devant le logarithme est un <b>exposant</b> : $${a}\ln(${b}) = \ln(${b}^{${a}})$, donc le résultat est $${b}^{${a}}$, pas $${a} \times ${b}$.`,
          r`Tu as inversé la base et l'exposant : $e^{${a}\ln(${b})} = ${b}^{${a}}$, pas $${a}^{${b}}$.`] };
    } },
    { id: 'eg3', notion: 'exponentielle', gen: () => {
      const a = tirer([1, 3, 5, 7]), b = entier(1, 4), ea = a === 1 ? 'e' : `e^{${a}}`;
      return { enonce: r`$\sqrt{${ea}} \times e^{-${b}}$ est égal à :`, choix: [`$e^{${fq(a - 2 * b, 2)}}$`, a === b ? '$1$' : a - b === 2 ? '$e$' : `$e^{${fq(a - b, 2)}}$`, `$e^{${fq(a + 2 * b, 2)}}$`], bonne: 0,
        pourquoi: [r`$\sqrt{${ea}} = e^{${a}/2}$, puis $\dfrac{${a}}{2} - ${b} = \dfrac{${a - 2 * b}}{2}$.`,
          r`La racine ne porte que sur $${ea}$ : seul l'exposant ${a} est divisé par 2, pas $-${b}$.`,
          r`Tu as perdu le signe moins de $e^{-${b}}$ : on additionne $\dfrac{${a}}{2}$ et $-${b}$.`] };
    } },

    // Équations
    { id: 'eq1', notion: 'equations', enonce: r`L'équation $e^{x + 1} = 5$ a pour solution :`, choix: [r`$x = \ln(5) - 1$`, r`$x = \ln(4)$`, r`$x = \ln(5) + 1$`], bonne: 0,
      pourquoi: [r`On applique $\ln$ : $x + 1 = \ln(5)$, puis $x = \ln(5) - 1 \approx 0{,}61$.`,
        r`Tu as retiré 1 avant de prendre le logarithme, comme si $e^{x + 1}$ valait $e^{x} + 1$. Or $e^{x+1} = e \times e^{x}$ : on applique d'abord $\ln$ aux deux membres.`,
        r`Erreur de signe : de $x + 1 = \ln(5)$ on tire $x = \ln(5) - 1$.`],
      correction: [[r`Logarithme des deux membres.`, r`x + 1 = \ln(5)`], [r`On isole $x$.`, r`x = \ln(5) - 1 \approx 0{,}61`]] },
    { id: 'eq2', notion: 'equations', enonce: r`L'équation $\ln(2x - 1) = 3$ a pour solution :`, choix: [r`$x = \dfrac{e^{3} + 1}{2}$`, r`$x = 2$`, r`$x = \dfrac{\ln(3) + 1}{2}$`], bonne: 0,
      pourquoi: [r`On applique exp : $2x - 1 = e^{3}$, donc $x = \dfrac{e^{3} + 1}{2} \approx 10{,}54$, qui vérifie bien $2x - 1 > 0$.`,
        r`Tu as « enlevé » le ln : $2x - 1 = 3$. Pour défaire un logarithme, on applique l'exponentielle : $2x - 1 = e^{3}$.`,
        r`On ne défait pas un ln avec un autre ln : on applique exp aux deux membres, $2x - 1 = e^{3}$.`],
      correction: [[r`Domaine : $2x - 1 > 0$.`, r`x > \dfrac{1}{2}`], [r`Exponentielle des deux membres.`, r`2x - 1 = e^{3}`], [r`On isole $x$.`, r`x = \dfrac{e^{3} + 1}{2} \approx 10{,}54`]] },
    { id: 'eq3', notion: 'equations', enonce: r`L'inéquation $\ln(x) < \ln(5 - x)$ a pour ensemble de solutions :`, choix: [r`$\left]0\,;\dfrac{5}{2}\right[$`, r`$\left]-\infty\,;\dfrac{5}{2}\right[$`, r`$\left]\dfrac{5}{2}\,;5\right[$`], bonne: 0,
      pourquoi: [r`Domaine : $x > 0$ et $5 - x > 0$, soit $0 < x < 5$. Comme $\ln$ est strictement croissante : $x < 5 - x$, soit $x < \tfrac52$.`,
        r`Tu as oublié le domaine : $\ln(x)$ n'existe que pour $x > 0$.`,
        r`Le sens est inversé : $\ln$ est croissante, donc $\ln(x) < \ln(5 - x)$ équivaut à $x < 5 - x$, pas $x > 5 - x$.`],
      correction: [[r`Domaine.`, r`x > 0 \text{ et } 5 - x > 0 \iff 0 < x < 5`], [r`$\ln$ est strictement croissante : on garde le sens.`, r`x < 5 - x \iff x < \dfrac{5}{2}`], [r`On croise avec le domaine.`, r`0 < x < \dfrac{5}{2}`]] },
    { id: 'eq4', notion: 'equations', enonce: r`L'équation $3e^{x} + 6 = 0$ :`, choix: ["n'a aucune solution", r`a pour solution $x = -\ln(2)$`, r`a pour solution $x = \ln(2)$`], bonne: 0,
      pourquoi: [r`Elle équivaut à $e^{x} = -2$. Or une exponentielle est toujours strictement positive : aucune solution.`,
        r`$e^{-\ln(2)} = \dfrac{1}{2}$, qui est positif. On obtient $e^{x} = -2$, et $\ln(-2)$ n'existe pas : le signe moins ne peut pas passer devant le logarithme.`,
        r`$e^{\ln(2)} = 2$, et $3 \times 2 + 6 = 12 \neq 0$. Tu as perdu le signe : l'équation donne $e^{x} = -2$.`] },
    { id: 'eq5', notion: 'equations', enonce: r`L'inéquation $\ln(x) \le 1$ équivaut à :`, choix: [r`$0 < x \le e$`, r`$x \le e$`, r`$x \le 1$`], bonne: 0,
      pourquoi: [r`$x \le e^{1}$, avec la condition $x > 0$ pour que $\ln(x)$ existe.`, r`Il manque la condition d'existence : $\ln(x)$ n'a de sens que pour $x > 0$.`, r`On applique exp des deux côtés : $x \le e^{1} = e$, pas 1.`] },
    { id: 'eq6', notion: 'equations', enonce: r`L'équation $\ln(x) + \ln(x - 2) = \ln(15)$ a pour ensemble de solutions :`, choix: [r`$\{5\}$`, r`$\{-3\,;5\}$`, r`$\left\{\dfrac{17}{2}\right\}$`], bonne: 0,
      pourquoi: [r`Seul 5 respecte le domaine $x > 2$.`, r`$-3$ est bien racine de $x^2 - 2x - 15 = 0$, mais il est hors du domaine : $\ln(-3)$ n'existe pas.`, r`Tu as écrit $x + (x - 2) = 15$. Une somme de ln est le ln du <b>produit</b> : $x(x-2) = 15$.`],
      correction: [[r`Domaine : $x > 0$ et $x - 2 > 0$.`, r`x > 2`], [r`On regroupe.`, r`\ln\!\big(x(x-2)\big) = \ln(15) \iff x^{2} - 2x - 15 = 0`], [r`On résout.`, r`(x-5)(x+3) = 0 \iff x = 5 \text{ ou } x = -3`], [r`On garde seulement ce qui est dans le domaine.`, r`x = 5`]] },
    { id: 'eqg1', notion: 'equations', gen: () => {
      const a = tirer([2, 3, 4, 5]), b = tirer([2, 3, 4]), c = tirer([1, 2, 3, 5, 7]), K = tirer([2, 3, 5, 7]), d = a * K + c;
      return { enonce: r`L'équation $${a}e^{${b}x} + ${c} = ${d}$ a pour solution :`, choix: [r`$x = \dfrac{\ln(${K})}{${b}}$`, r`$x = \dfrac{\ln(${d - c})}{${b}}$`, r`$x = \ln(${K}) - ${b}$`], bonne: 0,
        pourquoi: [r`On isole l'exponentielle : $e^{${b}x} = \dfrac{${d} - ${c}}{${a}} = ${K}$, puis $${b}x = \ln(${K})$.`,
          r`Il faut diviser par ${a} <b>avant</b> de prendre le logarithme : $e^{${b}x} = ${K}$, pas $${d - c}$.`,
          r`Le ${b} multiplie $x$ : de $${b}x = \ln(${K})$ on tire $x = \dfrac{\ln(${K})}{${b}}$. On divise, on ne soustrait pas.`],
        correction: [[`On isole l'exponentielle.`, r`${a}e^{${b}x} = ${d - c} \iff e^{${b}x} = ${K}`], [`Logarithme des deux membres.`, r`${b}x = \ln(${K})`], [`On divise.`, r`x = \dfrac{\ln(${K})}{${b}} \approx ${fr(Math.log(K) / b, 2)}`]] };
    } },
    { id: 'eqg2', notion: 'equations', gen: () => {
      const t = tirer([2, 3, 4, 5, 6, 8]), P = tirer([1000, 2000, 5000, 8000]), rd = fr(t / 100), bon = Math.log(2) / (t / 100);
      return { enonce: r`On place ${nb(P)} € au taux annuel de ${t} % en capitalisation continue : $A(t) = ${fr(P)}\,e^{${rd}\,t}$. Au bout de combien d'années le capital a-t-il doublé ?`,
        choix: [`${nb(bon, 1)} ans`, `${nb(100 / t, 1)} ans`, `${nb(200 / t, 1)} ans`], bonne: 0,
        pourquoi: [r`$t = \dfrac{\ln(2)}{${rd}}$.`,
          r`Tu as raisonné comme si les intérêts s'ajoutaient sans se cumuler : 100 % divisé par ${t} % donne ${nb(100 / t, 1)} ans. Ici les intérêts produisent eux-mêmes des intérêts, donc le doublement arrive plus tôt.`,
          r`Tu as divisé 2 par le taux. Il manque le logarithme : c'est $\ln(2)$, et non 2, qu'on divise par ${nb(t / 100)}.`],
        correction: [[r`On écrit ce qu'on cherche : le capital vaut deux fois le capital de départ.`, r`P\,e^{${rd}\,t} = 2P`], [r`On divise par $P$. Le montant placé disparaît : il ne compte pas.`, r`e^{${rd}\,t} = 2`],
          [r`On prend le logarithme des deux côtés.`, r`${rd}\,t = \ln(2)`], [r`On isole $t$, puis calculatrice.`, r`t = \dfrac{\ln(2)}{${rd}} \approx \dfrac{0{,}6931}{${rd}} \approx ${fr(bon, 1)} \text{ ans}`]] };
    } },
    { id: 'eqg3', notion: 'equations', gen: () => {
      const N0 = tirer([1000, 2000, 5000]), m = tirer([3, 4, 5, 10]), k = tirer([.1, .2, .25, .5]), kd = fr(k), bon = Math.log(m) / k;
      return { enonce: r`Un nombre d'utilisateurs suit $N(t) = ${fr(N0)}\,e^{${kd}\,t}$, avec $t$ en années. Au bout de combien de temps atteint-il ${nb(N0 * m)} ?`,
        choix: [`${nb(bon, 2)} ans`, `${nb(m / k, 2)} ans`, `${nb(Math.log(m) * k, 2)} ans`], bonne: 0,
        pourquoi: [r`$t = \dfrac{\ln(${m})}{${kd}}$.`, r`Tu as divisé ${m} par ${nb(k)} : il manque le logarithme. $e^{${kd}t} = ${m}$ donne $${kd}\,t = \ln(${m})$.`, r`Tu as multiplié $\ln(${m})$ par ${nb(k)} au lieu de diviser : de $${kd}\,t = \ln(${m})$ on tire $t = \dfrac{\ln(${m})}{${kd}}$.`],
        correction: [[r`On pose l'équation.`, r`${fr(N0)}\,e^{${kd}\,t} = ${fr(N0 * m)}`], [r`On isole l'exponentielle.`, r`e^{${kd}\,t} = ${m}`], [r`Logarithme des deux côtés.`, r`${kd}\,t = \ln(${m})`], [r`On divise.`, r`t = \dfrac{\ln(${m})}{${kd}} \approx ${fr(bon, 2)} \text{ ans}`]] };
    } },
    { id: 'eqg4', notion: 'equations', gen: () => {
      const k = entier(1, 8), moitie = k % 2 ? `\\dfrac{${k}}{2}` : `${k / 2}`, sol = k === 2 ? 'e' : `e^{${k % 2 ? `${k}/2` : k / 2}}`, ek = k === 1 ? 'e' : `e^{${k}}`;
      return { enonce: r`L'équation $2\ln(x) = ${k}$ a pour ensemble de solutions :`, choix: [`$\\{${sol}\\}$`, `$\\{-${sol}\\,;${sol}\\}$`, `$\\left\\{\\dfrac{${ek}}{2}\\right\\}$`], bonne: 0,
        pourquoi: [r`On divise par 2 : $\ln(x) = ${moitie}$, puis $x = ${sol}$, qui est bien strictement positif.`,
          r`Tu es passé par $\ln(x^2) = ${k}$, d'où $x^2 = ${ek}$. Mais l'équation de départ contient $\ln(x)$, qui exige $x > 0$ : on écarte la solution négative.`,
          r`Il faut diviser par 2 <b>avant</b> d'appliquer exp : $\ln(x) = ${moitie}$, donc $x = ${sol}$. Diviser $${ek}$ par 2 n'est pas la même chose.`] };
    } },

    // Dérivées
    { id: 'd1', notion: 'derivees', enonce: r`Soit $f(x) = e^{x} - x$. Que peut-on dire de $f$ ?`, choix: [r`elle admet un minimum égal à 1, atteint en $x = 0$`, r`elle admet un minimum égal à 0, atteint en $x = 1$`, r`elle est croissante sur $\mathbb{R}$, car $e^{x}$ est croissante`], bonne: 0,
      pourquoi: [r`$f'(x) = e^{x} - 1$ est négative pour $x < 0$ et positive pour $x > 0$ : minimum en 0, de valeur $f(0) = e^{0} - 0 = 1$.`,
        r`$f'(x) = e^{x} - 1$ s'annule en $x = 0$ (car $e^0 = 1$), pas en 1. Et la valeur du minimum est $f(0) = 1$.`,
        r`On retire $x$ : $f'(x) = e^{x} - 1$ est négative pour $x < 0$. Par exemple $f(-1) \approx 1{,}37$, plus grand que $f(0) = 1$ : $f$ descend avant 0.`],
      correction: [[r`On dérive.`, r`f'(x) = e^{x} - 1`], [r`Signe : $e^{x} > 1$ exactement quand $x > 0$.`, r`f' < 0 \text{ sur } ]-\infty\,;0[ \qquad f' > 0 \text{ sur } ]0\,;+\infty[`], [r`Minimum en 0.`, r`f(0) = e^{0} - 0 = 1`]] },
    { id: 'd2', notion: 'derivees', enonce: r`Pour $x > 0$, la dérivée de $f(x) = x\ln(x)$ est :`, choix: [r`$f'(x) = \ln(x) + 1$`, r`$f'(x) = \dfrac{1}{x}$`, r`$f'(x) = \ln(x)$`], bonne: 0,
      pourquoi: [r`Règle du produit avec $u = x$ et $v = \ln(x)$ : $u'v + uv' = 1 \times \ln(x) + x \times \dfrac{1}{x} = \ln(x) + 1$.`,
        r`Tu as multiplié les dérivées : $1 \times \dfrac{1}{x}$. La dérivée d'un produit est $u'v + uv'$.`,
        r`Tu t'es arrêté à $u'v = \ln(x)$. Il manque $uv' = x \times \dfrac{1}{x} = 1$.`] },
    { id: 'd3', notion: 'derivees', enonce: r`Une start-up compte $N(t) = 5\,000\,e^{0{,}25t}$ utilisateurs après $t$ années. Au bout de 4 ans, à quel rythme le nombre d'utilisateurs augmente-t-il ?`, choix: ['environ 3 398 utilisateurs par an', 'environ 13 591 utilisateurs par an', 'environ 1 250 utilisateurs par an'], bonne: 0,
      pourquoi: [r`$N'(t) = 1\,250\,e^{0{,}25t}$, donc $N'(4) = 1\,250\,e^{1} \approx 3\,398$.`,
        r`$13\,591 \approx N(4) = 5\,000\,e$ : c'est le nombre d'utilisateurs, pas son rythme d'augmentation. Le rythme est $N'(4)$.`,
        r`$1\,250 = N'(0)$ : c'est le rythme au départ. Il faut remplacer $t$ par 4 : $N'(4) = 1\,250\,e^{0{,}25 \times 4}$.`],
      correction: [[r`On dérive, avec $u = 0{,}25t$ et $u' = 0{,}25$.`, r`N'(t) = 5\,000 \times 0{,}25\,e^{0{,}25t} = 1\,250\,e^{0{,}25t}`], [r`On remplace $t$ par 4.`, r`N'(4) = 1\,250\,e^{1} \approx 3\,397{,}85`]] },
    { id: 'd4', notion: 'derivees', enonce: r`Un nombre d'utilisateurs vérifie $N'(t) = 0{,}25\,N(t)$ pour tout $t$. Quand $N$ passe de 10 000 à 20 000 utilisateurs, sa vitesse de croissance :`, choix: ['double, de 2 500 à 5 000 utilisateurs par an', 'reste égale à 0,25 utilisateur par an', 'augmente de 0,25 utilisateur par an'], bonne: 0,
      pourquoi: [r`La vitesse $N'$ est proportionnelle à $N$ : $0{,}25 \times 10\,000 = 2\,500$, puis $0{,}25 \times 20\,000 = 5\,000$. C'est la signature d'une croissance exponentielle.`,
        r`0,25 n'est pas une vitesse : c'est le coefficient de proportionnalité. La vitesse est $N'(t) = 0{,}25 \times N(t)$, qui dépend de la taille atteinte.`,
        r`La vitesse n'augmente pas d'une quantité fixe : elle est proportionnelle à $N$. Si $N$ double, $N'$ double.`] },
    { id: 'dg1', notion: 'derivees', gen: () => {
      const a = tirer([2, 3, -1, -2]), b = tirer([-3, -1, 1, 2, 5]), u = `${a === 1 ? '' : a === -1 ? '-' : a}x^{2} ${b < 0 ? '-' : '+'} ${Math.abs(b)}`;
      return { enonce: r`La dérivée de $f(x) = e^{${u}}$ est :`, choix: [`$f'(x) = ${2 * a}x\\,e^{${u}}$`, `$f'(x) = e^{${u}}$`, `$f'(x) = ${2 * a}x\\,e^{${2 * a}x}$`], bonne: 0,
        pourquoi: [r`$(e^{u})' = u'\,e^{u}$ avec $u = ${u}$ et $u' = ${2 * a}x$.`, r`Il manque $u' = ${2 * a}x$ devant : l'exponentielle se recopie, mais multipliée par la dérivée de l'exposant.`, r`L'exposant ne change pas : on recopie $e^{${u}}$ et on multiplie par $u'$. On ne remplace pas $u$ par $u'$.`] };
    } },
    { id: 'dg2', notion: 'derivees', gen: () => {
      const C = tirer([1000, 2000, 5000, 20000]), k = tirer([.05, .1, .2, .25]), kd = fr(k), Ck = fr(C * k);
      return { enonce: r`Une machine achetée ${nb(C)} € perd de la valeur : elle vaut $V(t) = ${fr(C)}\,e^{-${kd}\,t}$ euros après $t$ années. La dérivée $V'(t)$ est :`,
        choix: [`$V'(t) = -${Ck}\\,e^{-${kd}\\,t}$`, `$V'(t) = ${Ck}\\,e^{-${kd}\\,t}$`, `$V'(t) = -${Ck}\\,t\\,e^{-${kd}\\,t}$`], bonne: 0,
        pourquoi: [r`$u = -${kd}\,t$ et $u' = -${kd}$ : $V'(t) = ${fr(C)} \times (-${kd})\,e^{-${kd}\,t}$. Elle est négative : la valeur baisse.`,
          r`Le signe moins de l'exposant ne disparaît pas : $u' = -${kd}$. D'ailleurs la valeur baisse, donc $V'(t) < 0$.`,
          r`Tu as multiplié par $u = -${kd}\,t$ au lieu de $u' = -${kd}$ : $(e^{u})' = u'\,e^{u}$, sans $t$ devant.`] };
    } },
    { id: 'dg3', notion: 'derivees', gen: () => {
      let a, b; do { a = entier(2, 9); b = entier(2, 5); } while (pgcd(a, b) > 1);
      return { enonce: r`Pour $x < \dfrac{${a}}{${b}}$, la dérivée de $f(x) = \ln(${a} - ${b}x)$ est :`, choix: [r`$f'(x) = -\dfrac{${b}}{${a} - ${b}x}$`, r`$f'(x) = \dfrac{${b}}{${a} - ${b}x}$`, r`$f'(x) = \dfrac{1}{${a} - ${b}x}$`], bonne: 0,
        pourquoi: [r`$u = ${a} - ${b}x$ et $u' = -${b}$, donc $\dfrac{u'}{u} = -\dfrac{${b}}{${a} - ${b}x}$.`, r`Le signe de $u'$ compte : la dérivée de $${a} - ${b}x$ est $-${b}$, pas $${b}$.`, r`Il manque $u' = -${b}$ au numérateur : $(\ln u)' = \dfrac{u'}{u}$.`] };
    } },
    { id: 'dg4', notion: 'derivees', gen: () => {
      const c = entier(1, 9);
      return { enonce: r`Sur quel intervalle la fonction $f(x) = \ln(x^{2} + ${c})$ est-elle croissante ?`, choix: [r`$[0\,;+\infty[$`, r`$\mathbb{R}$`, r`$]-\infty\,;0]$`], bonne: 0,
        pourquoi: [r`$f'(x) = \dfrac{2x}{x^{2} + ${c}}$ : le dénominateur est positif, donc $f'$ a le signe de $2x$, positif pour $x \ge 0$.`,
          r`$\ln$ est croissante, mais l'intérieur $x^2 + ${c}$ ne l'est pas : il diminue sur $]-\infty\,;0]$. Le signe de $f'(x) = \dfrac{2x}{x^2 + ${c}}$ le confirme.`,
          r`Sur $]-\infty\,;0]$, $f'(x) = \dfrac{2x}{x^2 + ${c}}$ est négative : $f$ y est <b>décroissante</b>.`],
        correction: [[r`On dérive, avec $u = x^2 + ${c}$ et $u' = 2x$.`, r`f'(x) = \dfrac{2x}{x^{2} + ${c}}`], [r`Le dénominateur est toujours positif : $f'$ a le signe de $2x$.`, r`f'(x) \ge 0 \iff x \ge 0`]] };
    } },

    // Croissance
    { id: 'c1', notion: 'croissance', source: 'prof', num: 407, enonce: r`Si une quantité est multipliée chaque année par 1,05, alors elle suit :`, choix: ['une croissance linéaire', 'une croissance exponentielle', 'une croissance constante'], bonne: 1,
      pourquoi: [r`Linéaire, ce serait ajouter la même quantité chaque année.`, r`$Q_0 \times 1{,}05^{\,t}$ : la variable est en exposant.`, r`La quantité change chaque année, et de plus en plus vite.`] },
    { id: 'c2', notion: 'croissance', source: 'prof', num: 406, enonce: r`À long terme, parmi les trois expressions suivantes, celle qui croît le plus vite est :`, choix: [r`$\ln(x)$`, r`$x^{2}$`, r`$e^{x}$`], bonne: 2,
      pourquoi: [r`C'est la plus lente des trois.`, r`Une puissance dépasse le logarithme, mais l'exponentielle finit toujours par la dépasser.`, r`$\ln(x) \ll x^{r} \ll e^{x}$.`] },
    { id: 'c3', notion: 'croissance', enonce: r`Un placement en capitalisation continue vaut $A(t) = 2\,500\,e^{0{,}03t}$ euros après $t$ années. Dans cette formule, que représente 2 500 ?`, choix: [r`le capital placé au départ, puisque $A(0) = 2\,500\,e^{0} = 2\,500$`, r`le capital obtenu au bout d'un an, puisque le taux 0,03 est annuel`, r`le capital placé, qui rapporte chaque année les mêmes intérêts : $2\,500 \times 0{,}03 = 75$ €`], bonne: 0,
      pourquoi: [r`Dans $A(t) = P\,e^{rt}$, $P$ est le capital placé au départ : en $t = 0$, $e^{0} = 1$, donc $A(0) = P$.`,
        r`Au bout d'un an, le capital vaut $A(1) = 2\,500\,e^{0{,}03} \approx 2\,576{,}14$ €, pas 2 500 €. 2 500 € est la valeur en $t = 0$.`,
        r`Les intérêts ne sont pas fixes : ils s'ajoutent au capital et rapportent à leur tour. La première année, le gain est $2\,500\,(e^{0{,}03} - 1) \approx 76{,}14$ €, puis de plus en plus.`] },
    { id: 'c4', notion: 'croissance', enonce: r`D'après la Définition 4.6 du cours, le nombre $3^{\sqrt{2}}$ est défini par :`, choix: [r`$e^{\sqrt{2}\,\ln(3)}$`, r`$e^{3\ln(\sqrt{2})}$`, r`$\sqrt{2}\,\ln(3)$`], bonne: 0,
      pourquoi: [r`Définition 4.6 : $x^{r} = e^{r\ln(x)}$ pour $x > 0$. Ici $x = 3$ (la base) et $r = \sqrt{2}$ (l'exposant) : $3^{\sqrt{2}} = e^{\sqrt{2}\ln(3)} \approx 4{,}73$.`,
        r`Les rôles sont inversés : $e^{3\ln(\sqrt{2})} = (\sqrt{2})^{3} \approx 2{,}83$. Dans $e^{r\ln(x)}$, le logarithme porte sur la <b>base</b> 3, et l'exposant $\sqrt{2}$ le multiplie.`,
        r`$\sqrt{2}\,\ln(3)$ vaut $\ln\big(3^{\sqrt{2}}\big)$ : ce n'est que l'exposant. Il faut encore prendre l'exponentielle, $e^{\sqrt{2}\ln(3)}$.`],
      correction: [[r`Définition 4.6 avec $x = 3$ et $r = \sqrt{2}$.`, r`3^{\sqrt{2}} = e^{\sqrt{2}\ln(3)}`], [r`Calculatrice.`, r`\sqrt{2}\ln(3) \approx 1{,}5537 \qquad e^{1{,}5537} \approx 4{,}73`]] },
    { id: 'c5', notion: 'croissance', enonce: r`La demande d'un produit est $D(p) = 1\,000\,p^{-0{,}8}$, où $p$ est le prix. Si le prix augmente de 10 %, la demande :`, choix: ["baisse d'environ 7,3 %", 'baisse de 8 %', 'baisse de 10 %'], bonne: 0,
      pourquoi: [r`$D(1{,}1p) = 1{,}1^{-0{,}8} \times D(p)$ et $1{,}1^{-0{,}8} \approx 0{,}927$ : la demande est multipliée par 0,927, soit une baisse d'environ 7,3 %.`,
        r`Tu as multiplié 10 % par 0,8. Cette règle (environ $-0{,}8$ % pour $+1$ %) n'est qu'une approximation, valable pour de petites variations. L'exposant s'applique au <b>facteur</b> 1,1 : $1{,}1^{-0{,}8} \approx 0{,}927$, soit une baisse d'environ 7,3 %.`,
        r`La demande ne baisse pas dans la même proportion que la hausse du prix : avec l'exposant $-0{,}8$, elle est multipliée par $1{,}1^{-0{,}8} \approx 0{,}927$.`],
      correction: [[r`On remplace $p$ par $1{,}1p$.`, r`D(1{,}1p) = 1\,000\,(1{,}1p)^{-0{,}8} = 1{,}1^{-0{,}8} \times D(p)`], [r`Calculatrice.`, r`1{,}1^{-0{,}8} \approx 0{,}9266`], [r`Variation en pourcentage.`, r`0{,}9266 - 1 \approx -0{,}073 = -7{,}3\,\%`]] },
    { id: 'c6', notion: 'croissance', enonce: r`La demande d'un produit est $D(p) = 1\,000\,p^{-0{,}8}$, où $p$ est le prix en euros. $D(10)$ vaut environ :`, choix: ['158,5', '6 309,6', '125'], bonne: 0,
      pourquoi: [r`$10^{-0{,}8} \approx 0{,}1585$, donc $D(10) \approx 1\,000 \times 0{,}1585 = 158{,}5$.`, r`Tu as calculé $1\,000 \times 10^{0{,}8}$ : il manque le signe moins de l'exposant.`, r`Tu as divisé $1\,000$ par $0{,}8 \times 10$. L'exposant ne se multiplie pas avec le nombre : $10^{-0{,}8}$ se calcule avec la touche puissance.`],
      correction: [[r`On remplace $p$ par 10.`, r`D(10) = 1\,000 \times 10^{-0{,}8}`], [r`Calculatrice, touche puissance, avec l'exposant entre parenthèses.`, r`10^{-0{,}8} \approx 0{,}1585`], [r`On multiplie.`, r`D(10) \approx 158{,}5`]] },
    { id: 'c7', notion: 'croissance', enonce: r`Un coût est donné par $C(D) = 80\,D^{0{,}8}$. Par combien faut-il multiplier le volume $D$ pour que le coût double ?`, choix: ['environ 2,38', 'environ 1,74', '2,5'], bonne: 0,
      pourquoi: [r`On cherche $m$ tel que $m^{0{,}8} = 2$ : $m = 2^{1/0{,}8} = 2^{1{,}25} \approx 2{,}38$. Le coût grandit moins vite que le volume.`,
        r`$1{,}74 \approx 2^{0{,}8}$ : c'est le facteur sur le <b>coût</b> quand le volume double. Ici on cherche l'inverse : le facteur sur le volume qui double le coût.`,
        r`Tu as divisé 2 par 0,8. L'équation est $m^{0{,}8} = 2$ : on élève à la puissance $\tfrac{1}{0{,}8}$, donc $m = 2^{1/0{,}8}$.`],
      correction: [[r`Le coût est multiplié par $m^{0{,}8}$ quand le volume est multiplié par $m$.`, r`C(mD) = m^{0{,}8} \times C(D)`], [r`On veut un coût doublé.`, r`m^{0{,}8} = 2 \iff m = 2^{1/0{,}8} = 2^{1{,}25} \approx 2{,}38`]] },
    { id: 'c8', notion: 'croissance', enonce: r`$\big(500\,e^{0{,}4t}\big)^{0{,}8}$ est égal à :`, choix: [r`$500^{0{,}8}\,e^{0{,}32t}$`, r`$500^{0{,}8}\,e^{0{,}4t}$`, r`$400\,e^{0{,}32t}$`], bonne: 0,
      pourquoi: [r`L'exposant 0,8 s'applique aux deux facteurs, et $(e^{0{,}4t})^{0{,}8} = e^{0{,}32t}$.`, r`L'exposant 0,8 s'applique aussi à l'exponentielle : $(e^{0{,}4t})^{0{,}8} = e^{0{,}4 \times 0{,}8\,t} = e^{0{,}32t}$.`, r`Tu as multiplié 500 par 0,8. C'est une <b>puissance</b> : $500^{0{,}8} \approx 144{,}27$, pas 400.`] },
    { id: 'cg3', notion: 'croissance', gen: () => {
      let m, b; do { m = tirer([2, 3, 10]); b = tirer([.5, .6, .7, .8, .9]); } while (Math.abs(m ** b - m * b) < .1);
      const a = tirer([50, 80, 120, 200]);
      return { enonce: r`Un coût est donné par $C(D) = ${a}\,D^{${fr(b)}}$. Quand le volume $D$ est multiplié par ${m}, le coût est multiplié par environ :`,
        choix: [nb(m ** b, 2), nb(m, 2), nb(m * b, 2)], bonne: 0,
        pourquoi: [r`$C(${m}D) = ${m}^{${fr(b)}} \times C(D)$ et $${m}^{${fr(b)}} \approx ${fr(m ** b, 2)}$.`, r`Ce serait vrai avec un exposant égal à 1. Ici l'exposant est ${nb(b)} : le coût grandit moins vite que le volume, il est multiplié par $${m}^{${fr(b)}} \approx ${fr(m ** b, 2)}$.`, r`Tu as multiplié ${m} par ${nb(b)}. L'exposant s'applique au facteur : $${m}^{${fr(b)}} \approx ${fr(m ** b, 2)}$.`],
        correction: [[r`On remplace $D$ par $${m}D$.`, r`C(${m}D) = ${a}\,(${m}D)^{${fr(b)}} = ${m}^{${fr(b)}} \times ${a}\,D^{${fr(b)}}`], [r`Calculatrice.`, r`${m}^{${fr(b)}} \approx ${fr(m ** b, 2)}`]] };
    } },
    { id: 'cg1', notion: 'croissance', gen: () => {
      const P = tirer([1000, 2000, 3000, 5000]), t = tirer([2, 3, 4, 5, 6]), n = tirer([5, 8, 10, 12, 15, 20]), rr = t / 100;
      const v = [P * Math.exp(rr * n), P * (1 + rr) ** n, P * (1 + rr * n)];
      return { enonce: r`On place ${nb(P)} € au taux annuel de ${t} % en capitalisation continue. Après ${n} ans, le capital vaut environ :`,
        choix: v.map(x => `${nb(x, 2)} €`), bonne: 0,
        pourquoi: [r`$A(${n}) = ${fr(P)}\,e^{${fr(rr)} \times ${n}}$.`,
          r`Tu as utilisé $P(1+r)^{t}$ : c'est la capitalisation <b>annuelle</b>. En capitalisation continue, la formule est $P\,e^{rt}$.`,
          r`Tu as ajouté les intérêts sans les cumuler ($P(1 + rt)$, intérêts simples). En capitalisation continue : $P\,e^{rt}$.`],
        correction: [[r`On identifie $P = ${fr(P)}$, $r = ${fr(rr)}$, $t = ${n}$.`, r`A(${n}) = ${fr(P)}\,e^{${fr(rr)} \times ${n}} = ${fr(P)}\,e^{${fr(rr * n)}}`], [r`Calculatrice.`, r`e^{${fr(rr * n)}} \approx ${fr(Math.exp(rr * n), 6)} \quad\text{donc}\quad A(${n}) \approx ${fr(v[0], 2)} \text{ €}`]] };
    } },
    { id: 'cg2', notion: 'croissance', gen: () => {
      const m = tirer([2, 3, 4]), T = tirer([2, 4, 5, 10]), V0 = tirer([100, 200, 500]), v = [Math.log(m) / T, m / T, (m - 1) / T];
      return { enonce: r`Un volume suit $V(t) = V_0\,e^{kt}$. Il passe de ${nb(V0)} à ${nb(V0 * m)} en ${T} ans. Le taux $k$ vaut environ :`,
        choix: v.map(x => `$${fr(x, 3)}$`), bonne: 0,
        pourquoi: [r`$k = \dfrac{\ln(${m})}{${T}}$.`, r`Tu as divisé ${m} par ${T} : il manque le logarithme. $e^{${T}k} = ${m}$ donne $${T}k = \ln(${m})$.`, r`Tu as calculé une hausse moyenne par an, comme si la croissance était linéaire. Avec une exponentielle : $e^{${T}k} = ${m}$, donc $k = \dfrac{\ln(${m})}{${T}}$.`],
        correction: [[r`On écrit l'information.`, r`${fr(V0)}\,e^{${T}k} = ${fr(V0 * m)}`], [r`On isole l'exponentielle.`, r`e^{${T}k} = ${m}`], [r`Logarithme, puis on divise par ${T}.`, r`k = \dfrac{\ln(${m})}{${T}} \approx ${fr(v[0], 3)}`]] };
    } },

    // Questions de cours (ajout du 2 décembre)
    // Puissances
    { id: 'kp1', notion: 'puissances', enonce: r`Dans la définition du cours, pour $r = \dfrac{p}{q}$ (fraction irréductible, $q > 0$), la puissance $x^{r}$ est :`, choix: [r`$\big(x^{1/q}\big)^{p}$, où $x^{1/q}$ est la racine $q$-ième de $x$`, r`$\big(x^{1/p}\big)^{q}$, où $x^{1/p}$ est la racine $p$-ième de $x$`, r`$\dfrac{x^{p}}{x^{q}}$`], bonne: 0,
      pourquoi: [r`C'est la Définition 4.1 : le dénominateur $q$ donne la racine, le numérateur $p$ la puissance.`, r`Les rôles sont inversés : c'est le <b>dénominateur</b> $q$ qui donne la racine. Exemple : $27^{2/3} = \big(27^{1/3}\big)^{2} = 3^2 = 9$.`, r`$\dfrac{x^{p}}{x^{q}}$ vaut $x^{p-q}$ : on y soustrait les exposants, on ne les divise pas.`] },
    { id: 'kp2', notion: 'puissances', enonce: r`D'après la définition du cours, la fonction $f(x) = x^{p/q}$ (fraction irréductible) n'est pas définie pour les $x$ négatifs lorsque :`, choix: [r`$q$ est pair`, r`$p$ est pair`, r`$q$ est impair`], bonne: 0,
      pourquoi: [r`Une racine d'indice pair (carrée, quatrième…) n'existe pas pour un nombre négatif : $D_f = [0\,;+\infty[$, ou $]0\,;+\infty[$ si $r < 0$.`, r`Le numérateur ne joue pas sur le domaine : $x^{2/3}$ est définie sur $\mathbb{R}$, parce que son dénominateur 3 est impair.`, r`C'est le contraire : si $q$ est impair, la racine $q$-ième existe pour tout réel et $D_f = \mathbb{R}$. Exemple : $x^{1/3}$.`] },
    { id: 'kp3', notion: 'puissances', enonce: r`Le cours énonce les règles $x^{r}x^{s} = x^{r+s}$, $(x^{r})^{s} = x^{rs}$ et $(xy)^{r} = x^{r}y^{r}$ (Proposition 4.1) pour :`, choix: [r`$x > 0$ et $y > 0$`, r`tous les réels $x$ et $y$`, r`$x \neq 0$ et $y \neq 0$`], bonne: 0,
      pourquoi: [r`Avec des nombres strictement positifs, toutes les puissances existent, quel que soit l'exposant.`, r`Avec un nombre négatif, certaines puissances n'existent pas : $(-4)^{1/2}$ n'a pas de sens. Le cours se place donc à $x, y > 0$.`, r`Exclure 0 ne suffit pas : $-4 \neq 0$, et pourtant $(-4)^{1/2}$ n'existe pas. Il faut $x, y > 0$.`] },
    { id: 'kp4', notion: 'puissances', enonce: r`Pour $x > 0$ et $y > 0$, laquelle de ces égalités n'est <b>pas</b> une règle de calcul du cours (elle est fausse en général) ?`, choix: [r`$(x + y)^{r} = x^{r} + y^{r}$`, r`$(xy)^{r} = x^{r}\,y^{r}$`, r`$x^{0} = 1$`], bonne: 0,
      pourquoi: [r`Aucune règle ne distribue une puissance sur une <b>somme</b>. Vérifie avec $r = 2$ : $(1+1)^2 = 4$, alors que $1^2 + 1^2 = 2$.`, r`Celle-ci est vraie : c'est la puissance d'un <b>produit</b> (Proposition 4.1).`, r`Celle-ci est vraie : tout nombre strictement positif à la puissance 0 vaut 1.`] },

    // Le logarithme
    { id: 'kl1', notion: 'logarithme', enonce: r`Pour $b > 0$, $b \neq 1$ et $x > 0$, dire que $\log_b(x) = y$, c'est dire que :`, choix: [r`$b^{\,y} = x$`, r`$y^{\,b} = x$`, r`$x^{\,y} = b$`], bonne: 0,
      pourquoi: [r`C'est la Définition 4.2 : $y$ est la puissance à laquelle on élève la base $b$ pour obtenir $x$.`, r`C'est la base $b$ qu'on élève à la puissance $y$, pas l'inverse. Exemple : $\log_2(8) = 3$ car $2^3 = 8$ (et non $3^2$).`, r`On élève la base $b$, pas le nombre $x$. Exemple : $\log_2(8) = 3$ car $2^3 = 8$.`] },
    { id: 'kl2', notion: 'logarithme', enonce: r`Avec les notations du cours, $\ln$ et $\log$ (sans base écrite) désignent les logarithmes :`, choix: [r`en base $e$ pour $\ln$, en base 10 pour $\log$`, r`en base 10 pour $\ln$, en base $e$ pour $\log$`, r`en base $e$ pour les deux`], bonne: 0,
      pourquoi: [r`Définition 4.3 : $\ln(x) = \log_e(x)$ est le logarithme népérien, $\log(x) = \log_{10}(x)$ le logarithme décimal.`, r`C'est l'inverse : $\ln$ est le logarithme <b>n</b>épérien, en base $e$. La base 10 est celle de $\log$.`, r`Seul $\ln$ est en base $e$. Sans base écrite, $\log$ désigne le logarithme décimal, en base 10.`] },
    { id: 'kl3', notion: 'logarithme', enonce: r`L'image de la fonction $\log_b$ (l'ensemble des valeurs qu'elle prend) est :`, choix: [r`$\mathbb{R}$`, r`$]0\,;+\infty[$`, r`$[0\,;+\infty[$`], bonne: 0,
      pourquoi: [r`Un logarithme peut être négatif, nul ou positif : $\ln(0{,}5) < 0$, $\ln(1) = 0$, $\ln(e) = 1$.`, r`$]0\,;+\infty[$ est son <b>domaine</b> (les $x$ autorisés), pas son image.`, r`Un logarithme peut être négatif : $\ln(x) < 0$ dès que $0 < x < 1$.`] },
    { id: 'kl4', notion: 'logarithme', enonce: r`Pour une base $b > 1$, la fonction $\log_b$ est :`, choix: ['strictement croissante et concave', 'strictement croissante et convexe', 'strictement décroissante et concave'], bonne: 0,
      pourquoi: [r`Elle monte, mais de moins en moins vite.`, r`Convexe voudrait dire qu'elle monte de plus en plus vite : c'est le cas de l'exponentielle, pas du logarithme.`, r`Pour $b > 1$, plus $x$ est grand, plus il faut une grande puissance de $b$ pour l'atteindre : la fonction est croissante.`] },
    { id: 'kl5', notion: 'logarithme', enonce: r`Pour $b > 1$, la courbe de la fonction $\log_b$ admet :`, choix: [r`une asymptote verticale d'équation $x = 0$`, r`une asymptote horizontale d'équation $y = 0$`, 'aucune asymptote'], bonne: 0,
      pourquoi: [r`Quand $x \to 0^+$, $\log_b(x) \to -\infty$ : la courbe plonge le long de l'axe des ordonnées.`, r`L'asymptote horizontale $y = 0$ est celle de l'exponentielle, en $-\infty$. Le logarithme, lui, tend vers $+\infty$ en $+\infty$ (lentement) : il ne se stabilise pas.`, r`Il y en a une : près de 0, le logarithme tend vers $-\infty$, donc la droite $x = 0$ est asymptote verticale.`] },

    // Propriétés
    { id: 'kq1', notion: 'proprietes', enonce: r`Pour toute base $b > 0$, $b \neq 1$, on a :`, choix: [r`$\log_b(1) = 0$ et $\log_b(b) = 1$`, r`$\log_b(1) = 1$ et $\log_b(b) = 0$`, r`$\log_b(1) = 0$ et $\log_b(b) = b$`], bonne: 0,
      pourquoi: [r`$b^0 = 1$ et $b^1 = b$ (Proposition 4.2).`, r`Les deux valeurs sont inversées : pour obtenir 1 il faut la puissance 0, et pour obtenir $b$ la puissance 1.`, r`$\log_b(b)$ est la <b>puissance</b> à laquelle élever $b$ pour obtenir $b$ : c'est 1, pas $b$.`] },
    { id: 'kq2', notion: 'proprietes', enonce: r`Les propriétés $\log_b(xy) = \log_b(x) + \log_b(y)$ et $\log_b\!\left(\dfrac{x}{y}\right) = \log_b(x) - \log_b(y)$ sont valables pour :`, choix: [r`$x > 0$ et $y > 0$`, r`tous les réels $x$ et $y$`, r`$x \ge 0$ et $y \ge 0$`], bonne: 0,
      pourquoi: [r`Chaque logarithme écrit doit exister, donc $x$ et $y$ doivent être strictement positifs.`, r`Piège : $(-2) \times (-3) = 6$ a bien un logarithme, mais $\ln(-2)$ et $\ln(-3)$ n'existent pas. La formule exige $x, y > 0$.`, r`Zéro est exclu lui aussi : $\log_b(0)$ n'existe pas.`] },
    { id: 'kq3', notion: 'proprietes', enonce: r`Dans la propriété $\log_b(x^{r}) = r\,\log_b(x)$, avec $x > 0$, l'exposant $r$ peut être :`, choix: ["n'importe quel réel", 'seulement un entier positif', 'seulement un nombre positif'], bonne: 0,
      pourquoi: [r`La Proposition 4.2 est énoncée pour $r \in \mathbb{R}$. Exemples : $\ln(\sqrt{x}) = \dfrac{1}{2}\ln(x)$ et $\ln(p^{-0{,}8}) = -0{,}8\,\ln(p)$.`, r`Elle marche aussi avec une fraction : $\ln(\sqrt{a}) = \ln(a^{1/2}) = \dfrac{1}{2}\ln(a)$.`, r`Un exposant négatif descend aussi : $\ln\!\left(\dfrac{1}{x}\right) = \ln(x^{-1}) = -\ln(x)$.`] },
    { id: 'kq4', notion: 'proprietes', enonce: r`D'après le cours, la formule de changement de base $\log_b(x) = \dfrac{\ln(x)}{\ln(b)}$ permet de :`, choix: [r`calculer n'importe quel logarithme avec $\ln$, par exemple à la calculatrice`, r`transformer le logarithme d'un produit en somme de logarithmes, pour simplifier un calcul`, r`résoudre l'équation $e^{x} = b$, dont la solution s'écrit avec le logarithme de base $b$`], bonne: 0,
      pourquoi: [r`La calculatrice ne connaît que $\ln$ et $\log$ : pour $\log_2(10)$, on calcule $\dfrac{\ln(10)}{\ln(2)}$.`, r`Ça, c'est la propriété $\log_b(xy) = \log_b(x) + \log_b(y)$. Le changement de base est un <b>quotient</b> de deux logarithmes.`, r`$e^{x} = b$ se résout directement par $x = \ln(b)$ : c'est le logarithme de base $e$, pas de base $b$, et aucun changement de base n'intervient.`] },

    // L'exponentielle
    { id: 'ke1', notion: 'exponentielle', enonce: r`Une fonction exponentielle de base $b$ (avec $b > 0$, $b \neq 1$) est de la forme :`, choix: [r`$f(x) = b^{\,x}$`, r`$f(x) = x^{\,b}$`, r`$f(x) = b\,x$`], bonne: 0,
      pourquoi: [r`Définition 4.4 : la variable est en <b>exposant</b>.`, r`$x^{b}$ est une fonction <b>puissance</b> : la variable est en bas. Ne confonds pas $x^2$ et $2^x$.`, r`$b\,x$ est une fonction linéaire : on multiplie par $b$, on n'élève pas à une puissance.`] },
    { id: 'ke2', notion: 'exponentielle', enonce: r`D'après les Définitions 4.3 et 4.5 du cours, le nombre d'Euler $e \approx 2{,}718$ est :`, choix: [r`un nombre irrationnel, la base du logarithme népérien : c'est le nombre tel que $\ln(e) = 1$`, r`un nombre irrationnel, la solution de l'équation $\ln(x) = 0$`, r`un nombre décimal exact, 2,718, choisi comme base du logarithme népérien`], bonne: 0,
      pourquoi: [r`Définition 4.3 : $\ln(x) = \log_{e}(x)$, donc $\ln(e) = \log_{e}(e) = 1$. Définition 4.5 : $e = 2{,}71828\ldots$ est irrationnel.`,
        r`La solution de $\ln(x) = 0$ est $x = 1$, car $e^{0} = 1$. Le nombre $e$, lui, vérifie $\ln(e) = 1$.`,
        r`2,718 n'est qu'une valeur approchée : $e = 2{,}71828\ldots$ est irrationnel (Définition 4.5), ses décimales ne s'arrêtent jamais.`] },
    { id: 'ke3', notion: 'exponentielle', enonce: r`Laquelle de ces deux formules n'est valable que pour $x > 0$ ?`, choix: [r`$e^{\ln(x)} = x$`, r`$\ln(e^{x}) = x$`, r`aucune : les deux sont valables pour tout réel $x$`], bonne: 0,
      pourquoi: [r`Pour écrire $\ln(x)$, il faut $x > 0$ (Proposition 4.5).`, r`$e^{x}$ existe et est strictement positif pour tout réel $x$ : $\ln(e^{x})$ a toujours un sens.`, r`$e^{\ln(x)}$ contient $\ln(x)$, qui n'existe que pour $x > 0$.`] },
    { id: 'ke4', notion: 'exponentielle', enonce: r`Pour $b > 1$, la courbe de $x \mapsto b^{\,x}$ admet :`, choix: [r`une asymptote horizontale $y = 0$ quand $x \to -\infty$`, r`une asymptote horizontale $y = 0$ quand $x \to +\infty$`, r`une asymptote verticale $x = 0$`], bonne: 0,
      pourquoi: [r`Très loin à gauche, $b^{x}$ devient minuscule sans jamais s'annuler : la courbe se colle à l'axe des abscisses.`, r`Du côté de $+\infty$, $b^{x}$ explose vers $+\infty$ : c'est en $-\infty$ que la courbe se colle à l'axe.`, r`L'asymptote verticale $x = 0$ est celle du logarithme. L'exponentielle est définie en 0 : $b^0 = 1$.`] },
    { id: 'ke5', notion: 'exponentielle', enonce: r`Pour $b > 1$, la fonction $x \mapsto b^{\,x}$ est :`, choix: ['strictement croissante et convexe', 'strictement croissante et concave', 'strictement décroissante et convexe'], bonne: 0,
      pourquoi: [r`Elle monte, et de plus en plus vite.`, r`Concave voudrait dire qu'elle monte de moins en moins vite : c'est le cas du logarithme, pas de l'exponentielle.`, r`Avec une base $b > 1$, augmenter l'exposant augmente le résultat : la fonction est croissante.`] },

    // Équations
    { id: 'keq1', notion: 'equations', enonce: r`L'équation $e^{x} = k$ admet une solution :`, choix: [r`seulement si $k > 0$`, r`pour tout réel $k$`, r`seulement si $k \ge 0$`], bonne: 0,
      pourquoi: [r`L'exponentielle ne prend que des valeurs strictement positives. Dans ce cas, la solution est $x = \ln(k)$.`, r`$e^{x}$ n'est jamais négatif ni nul : pour $k \le 0$, il n'y a aucune solution.`, r`$k = 0$ est exclu aussi : $e^{x}$ s'approche de 0 sans jamais l'atteindre.`] },
    { id: 'keq2', notion: 'equations', enonce: r`L'équation $\ln(x) = k$ admet une solution :`, choix: [r`pour tout réel $k$`, r`seulement si $k > 0$`, r`seulement si $k \ge 0$`], bonne: 0,
      pourquoi: [r`L'image de $\ln$ est $\mathbb{R}$ : la solution est $x = e^{k}$, qui est toujours strictement positif.`, r`Tu confonds avec la condition sur $x$. C'est $x$ qui doit être strictement positif ; $k$ peut être négatif : $\ln(x) = -2$ donne $x = e^{-2}$.`, r`Un logarithme prend aussi des valeurs négatives (pour $0 < x < 1$) : $\ln(x) = -2$ a pour solution $x = e^{-2}$.`] },
    { id: 'keq3', notion: 'equations', enonce: r`On peut appliquer $\ln$ ou $\exp$ aux deux membres d'une inégalité sans en changer le sens parce que ces deux fonctions sont :`, choix: ['strictement croissantes', 'toujours positives', "réciproques l'une de l'autre"], bonne: 0,
      pourquoi: [r`Une fonction croissante conserve l'ordre : si $a < b$, alors $\ln(a) < \ln(b)$ et $e^{a} < e^{b}$.`, r`$\ln$ n'est pas toujours positive ($\ln(0{,}5) < 0$), et ce n'est pas le signe qui compte : c'est le sens de variation.`, r`C'est vrai, mais ce n'est pas la raison : c'est parce qu'elles sont <b>croissantes</b> que le sens de l'inégalité est conservé.`] },
    { id: 'keq4', notion: 'equations', enonce: r`Dans une équation qui contient $\ln\big(u(x)\big)$, les valeurs de $x$ autorisées (le domaine) sont celles qui vérifient :`, choix: [r`$u(x) > 0$`, r`$u(x) \ge 0$`, r`$x > 0$`], bonne: 0,
      pourquoi: [r`Un logarithme n'est défini que pour un nombre strictement positif (Définition 4.2). Dans l'exercice du cours $\log_3(x) + \log_3(x-2) = \log_3(15)$, il faut $x > 0$ et $x - 2 > 0$, donc $x > 2$ : la valeur $-3$ trouvée par le calcul est rejetée, il reste $x = 5$.`, r`Zéro est exclu lui aussi : $\ln(0)$ n'existe pas. L'inégalité est stricte.`, r`C'est le <b>contenu</b> du logarithme qui doit être strictement positif, pas forcément $x$. Exemple : $\ln(x + 5)$ existe pour $x = -4$, et $\ln(x - 2)$ n'existe pas pour $x = 1$.`] },

    // Dérivées
    { id: 'kd1', notion: 'derivees', enonce: r`Si $u$ est une fonction dérivable, la dérivée de $e^{u(x)}$ est :`, choix: [r`$u'(x)\,e^{u(x)}$`, r`$e^{u(x)}$`, r`$u(x)\,e^{u(x)-1}$`], bonne: 0,
      pourquoi: [r`L'exponentielle se recopie, multipliée par la dérivée de son exposant.`, r`Il manque la dérivée de l'exposant : $e^{u}$ n'est sa propre dérivée que si $u(x) = x$.`, r`C'est la règle des puissances $x^{n}$, qui ne s'applique pas quand la variable est en exposant.`] },
    { id: 'kd2', notion: 'derivees', enonce: r`La formule $\big(\ln(u)\big)' = \dfrac{u'}{u}$ est valable lorsque $u$ est dérivable et :`, choix: [r`$u(x) > 0$`, r`$u(x) \neq 0$`, r`$u'(x) > 0$`], bonne: 0,
      pourquoi: [r`$\ln(u)$ n'existe que si $u$ est strictement positive.`, r`Non nul ne suffit pas : si $u(x) < 0$, $\ln\big(u(x)\big)$ n'existe pas.`, r`C'est $u$ qui doit être positive, pas sa dérivée : $\ln(3 - x)$ se dérive très bien pour $x < 3$, alors que $u'(x) = -1$.`] },
    { id: 'kd3', notion: 'derivees', enonce: r`Les formules $\big(e^{u}\big)' = u'\,e^{u}$ et $\big(\ln(u)\big)' = \dfrac{u'}{u}$ se déduisent de $\big(e^{x}\big)' = e^{x}$ et $\big(\ln(x)\big)' = \dfrac{1}{x}$ grâce à :`, choix: ['la règle de la chaîne', 'la règle du produit', 'la règle du quotient'], bonne: 0,
      pourquoi: [r`$e^{u(x)}$ et $\ln\big(u(x)\big)$ sont des fonctions composées : on dérive « l'extérieur », puis on multiplie par la dérivée de « l'intérieur ».`, r`La règle du produit sert pour $u \times v$. Ici une fonction est <b>dans</b> l'autre : c'est une composée.`, r`Le quotient $\dfrac{u'}{u}$ est le résultat obtenu, pas la règle utilisée : il vient de $\dfrac{1}{u} \times u'$.`] },
    { id: 'kd4', notion: 'derivees', enonce: r`D'après la fiche du cours, la « signature » d'une croissance exponentielle est la relation :`, choix: [r`$N'(t) = k\,N(t)$`, r`$N'(t) = k$`, r`$N'(t) = k\,t$`], bonne: 0,
      pourquoi: [r`La vitesse de croissance est proportionnelle à la taille actuelle : c'est le cas de $N(t) = N_0\,e^{kt}$.`, r`Une dérivée constante correspond à une croissance <b>linéaire</b> : $N(t) = N_0 + kt$.`, r`Une dérivée proportionnelle au temps donne $N(t) = N_0 + \dfrac{k}{2}t^2$ : une croissance en $t^2$, pas une exponentielle.`] },

    // Croissance
    { id: 'kc1', notion: 'croissance', enonce: r`Dans la formule $A(t) = P\,e^{rt}$, un taux annuel de 4 % s'écrit :`, choix: [r`$r = 0{,}04$`, r`$r = 4$`, r`$r = 1{,}04$`], bonne: 0,
      pourquoi: [r`Le taux s'écrit en décimal : $4\,\% = \dfrac{4}{100} = 0{,}04$.`, r`Avec $r = 4$, le capital serait multiplié par $e^{4} \approx 55$ chaque année. Il faut convertir le pourcentage en décimal.`, r`1,04 est le facteur de la capitalisation <b>annuelle</b> $P \times 1{,}04^{\,t}$. Dans $P\,e^{rt}$, on écrit le taux lui-même : 0,04.`] },
    { id: 'kc2', notion: 'croissance', enonce: r`La formule $A(t) = P\,e^{rt}$ donne la valeur, après $t$ années, d'un capital $P$ placé au taux annuel $r$ :`, choix: ['en capitalisation continue', "en capitalisation annuelle (intérêts ajoutés une fois par an)", 'à intérêts simples'], bonne: 0,
      pourquoi: [r`Les intérêts s'ajoutent en permanence et produisent eux-mêmes des intérêts.`, r`La capitalisation annuelle donne $P(1+r)^{t}$. L'exponentielle $e^{rt}$ correspond à la capitalisation <b>continue</b>.`, r`Les intérêts simples donnent $P(1 + rt)$ : les intérêts ne se cumulent pas.`] },
    { id: 'kc3', notion: 'croissance', enonce: r`La définition $x^{r} := e^{\,r\ln(x)}$ d'une puissance à exposant réel exige :`, choix: [r`$x > 0$`, r`$r > 0$`, r`que $r$ soit rationnel`], bonne: 0,
      pourquoi: [r`Il faut que $\ln(x)$ existe, donc $x$ strictement positif (Définition 4.6).`, r`L'exposant $r$ est un réel quelconque, négatif compris : $p^{-0{,}8} = e^{-0{,}8\ln(p)}$.`, r`Cette définition sert justement aux exposants qui ne sont pas des fractions, comme dans $2^{\pi} = e^{\pi\ln(2)}$.`] },
    { id: 'kc4', notion: 'croissance', enonce: r`À long terme (quand $x \to +\infty$), entre $\ln(x)$ et $x^{0{,}1}$, la fonction qui croît le plus vite est :`, choix: [r`$x^{0{,}1}$`, r`$\ln(x)$`, r`aucune : elles croissent à la même vitesse`], bonne: 0,
      pourquoi: [r`Le cours donne $\ln(x) \ll x^{r}$ pour <b>tout</b> $r > 0$, même très petit.`, r`Le logarithme est le plus lent des trois types de croissance : toute puissance $x^{r}$ avec $r > 0$ finit par le dépasser, même avec $r = 0{,}1$ (il faut aller très loin).`, r`Non : $\ln(x) \ll x^{r}$ dès que $r > 0$. La puissance finit toujours par l'emporter.`] },
    // Questions d'interprétation (ajout du 4 décembre)
    // Lecture de graphiques
    { id: 'inl1', notion: 'puissances', visuel: ivCourbe([0, 2], [0, 4], [{ f: x => Math.sqrt(x), nom: 'A', nomEn: .96 }, { f: x => x, nom: 'B', nomEn: .96 }, { f: x => x * x, nom: 'C', nomEn: .93 }]),
      enonce: r`Les trois courbes A, B, C représentent $x^{1/2}$, $x$ et $x^2$ sur $[0\,;2]$. Laquelle est celle de $x^{1/2}$ ?`,
      choix: [r`A`, r`B`, r`C`], bonne: 0,
      pourquoi: [r`$x^{1/2} = \sqrt{x}$ est au-dessus de $x$ entre 0 et 1 (par exemple $\sqrt{0{,}25} = 0{,}5$) et en dessous après 1, avec une courbe qui s'aplatit : c'est A.`,
        r`B est une droite : c'est $x^1 = x$.`,
        r`C est sous la droite entre 0 et 1, puis la dépasse en se redressant : c'est $x^2$ ($0{,}5^2 = 0{,}25$).`] },
    { id: 'inl2', notion: 'puissances', visuel: ivCourbe([-8, 8], [-1, 5], [{ f: x => Math.cbrt(x * x), nom: 'y = x^(2/3)', nomEn: .96 }]),
      enonce: r`Voici la courbe de $f(x) = x^{2/3}$, tracée sur $[-8\,;8]$. Que dit-elle de $f$ ?`,
      choix: [r`$f$ n'est définie que pour $x \ge 0$`, r`$f$ est définie sur $\mathbb{R}$ et paire : $f(-8) = f(8) = 4$`, r`$f$ est impaire : $f(-8) = -4$`], bonne: 1,
      pourquoi: [r`Avec la définition du cours, $x^{2/3} = \left(\sqrt[3]{x}\right)^2$ : la racine cubique existe pour tout réel (dénominateur 3 impair), donc $f$ est définie sur $\mathbb{R}$. La courbe existe à gauche de 0.`,
        r`La courbe est symétrique par rapport à l'axe vertical : $(-8)^{2/3} = \left(\sqrt[3]{-8}\right)^2 = (-2)^2 = 4 = 8^{2/3}$.`,
        r`La courbe reste au-dessus de l'axe : $f(-8) = (-2)^2 = 4$, pas $-4$.`] },
    { id: 'inl3', notion: 'logarithme', visuel: ivCourbe([-2, 5], [-3, 5], [{ f: x => Math.exp(x), nom: 'A', nomEn: .457 }, { f: x => (x >= 0 ? Math.sqrt(x) : NaN), nom: 'B', nomEn: .957 }, { f: ln, nom: 'C', nomEn: .957, nomDessous: true }]),
      enonce: r`Les trois courbes A, B, C représentent $e^x$, $\sqrt{x}$ et $\ln(x)$. Laquelle est celle de la fonction $\ln$ ?`,
      choix: [r`A`, r`B`, r`C`], bonne: 2,
      pourquoi: [r`A passe par $(0 ; 1)$, existe pour $x < 0$ et reste au-dessus de l'axe : c'est l'exponentielle.`,
        r`B part de l'origine $(0 ; 0)$ et ne descend jamais sous l'axe : c'est $\sqrt{x}$. Or $\ln$ n'est pas définie en 0.`,
        r`C n'existe que pour $x > 0$, passe par $(1 ; 0)$, est négative entre 0 et 1 et plonge vers $-\infty$ près de 0 : c'est $\ln$.`] },
    { id: 'inl4', notion: 'logarithme', visuel: ivLn,
      enonce: r`Voici la courbe de $\ln$. D'après le graphique, $\ln(4)$ vaut environ :`,
      choix: [r`$2$`, r`$1{,}4$`, r`$0{,}6$`], bonne: 1,
      pourquoi: [r`2, c'est $\log_2(4)$ (car $2^2 = 4$). Sur la courbe de $\ln$, en $x = 4$, la hauteur est sous 1,5.`,
        r`On part de $x = 4$, on monte jusqu'à la courbe : la hauteur est vers 1,4 ($\ln 4 \approx 1{,}39$).`,
        r`0,6, c'est $\log_{10}(4)$, le logarithme décimal. La courbe de $\ln$ est plus haute.`] },
    { id: 'inl5', notion: 'logarithme', visuel: ivLn,
      enonce: r`Voici la courbe de $\ln$. D'après le graphique, la solution de $\ln(x) = 1$ se lit vers :`,
      choix: [r`$x \approx 0{,}4$`, r`$x = 1$`, r`$x \approx 2{,}7$`], bonne: 2,
      pourquoi: [r`En $x \approx 0{,}4$, la courbe est sous l'axe, vers $-0{,}9$ : c'est à peu près là que $\ln(x) = -1$.`,
        r`En $x = 1$, la courbe coupe l'axe : $\ln(1) = 0$, pas 1.`,
        r`On part de la hauteur 1, on va jusqu'à la courbe : $x \approx 2{,}7$, c'est le nombre $e$.`] },
    { id: 'inl6', notion: 'logarithme', visuel: ivCourbe([0, 8], [-3, 2.2], [{ f: ln, nom: 'y = ln(x)', nomEn: .96, nomDessous: true }]),
      enonce: r`D'après la courbe de $\ln$, pour quels $x$ a-t-on $\ln(x) < 0$ ?`,
      choix: [r`$x < 0$`, r`$0 < x < 1$`, r`$0 < x < e$`], bonne: 1,
      pourquoi: [r`Pour $x \le 0$, il n'y a pas de courbe : $\ln$ n'y est pas définie, elle n'est donc pas négative.`,
        r`La courbe est sous l'axe horizontal entre 0 et 1, où elle coupe l'axe ($\ln 1 = 0$).`,
        r`Entre 1 et $e$, la courbe est au-dessus de l'axe ($\ln 2 \approx 0{,}69$). $e$ est l'endroit où $\ln$ vaut 1.`] },
    { id: 'inl7', notion: 'logarithme', visuel: ivCourbe([0, 10], [-2.5, 3.5], [{ f: x => Math.log2(x), nom: 'A', nomEn: .96 }, { f: ln, nom: 'B', nomEn: .96 }, { f: x => Math.log10(x), nom: 'C', nomEn: .96, nomDessous: true }]),
      enonce: r`Les trois courbes A, B, C représentent $\log_2$, $\ln$ et $\log_{10}$. Laquelle est celle de $\log_{10}$ ?`,
      choix: [r`A`, r`B`, r`C`], bonne: 2,
      pourquoi: [r`A atteint la hauteur 3 vers $x = 8$ : $\log_2(8) = 3$. C'est $\log_2$.`,
        r`B atteint la hauteur 1 vers $x \approx 2{,}7$ : c'est $\ln$ ($\ln e = 1$).`,
        r`C n'atteint la hauteur 1 qu'en $x = 10$ : $\log_{10}(10) = 1$. Plus la base est grande, plus la courbe monte lentement.`] },
    { id: 'inl8', notion: 'exponentielle', visuel: ivCourbe([-6, 2], [-1, 7], [{ f: x => Math.exp(x), nom: 'y = eˣ', nomEn: .9 }]),
      enonce: r`Que montre la courbe de $x \mapsto e^x$ quand $x$ devient très négatif ?`,
      choix: [r`elle finit par couper l'axe horizontal, vers $x = -5$ sur le graphique`, r`elle passe sous l'axe horizontal : $e^x$ devient négative pour $x$ très négatif`, r`elle se rapproche de l'axe horizontal sans jamais l'atteindre`], bonne: 2,
      pourquoi: [r`Elle semble toucher l'axe, mais $e^{-5} \approx 0{,}007 > 0$ : elle reste au-dessus.`,
        r`$e^x > 0$ pour tout réel $x$ : la courbe ne passe jamais sous l'axe.`,
        r`$\lim_{x \to -\infty} e^x = 0$ : la courbe a une asymptote horizontale, l'axe $y = 0$, qu'elle ne touche jamais.`] },
    { id: 'inl9', notion: 'exponentielle', visuel: ivCourbe([-3, 3], [0, 9], [{ f: x => 0.5 ** x, nom: 'y = bˣ', nomEn: .9 }]),
      enonce: r`La courbe tracée est celle de $x \mapsto b^{\,x}$, pour un certain nombre $b > 0$, $b \neq 1$. Que peut-on dire de $b$ ?`,
      choix: [r`$0 < b < 1$`, r`$b > 1$`, r`$b < 0$`], bonne: 0,
      pourquoi: [r`La courbe descend. Le cours dit que $b^{\,x}$ est croissante pour $b > 1$ ; pour $0 < b < 1$, c'est l'inverse : par exemple $0{,}5^{\,x} = \dfrac{1}{2^{x}}$ baisse quand $2^{x}$ augmente. (Ici $b = 0{,}5$ : $0{,}5^{-3} = 8$.)`,
        r`Pour $b > 1$, $b^{\,x}$ est croissante. Ici, la courbe descend de gauche à droite.`,
        r`La base d'une exponentielle est toujours strictement positive. La courbe passe par $(0 ; 1)$ et décroît : $0 < b < 1$.`] },
    { id: 'inl10', notion: 'equations', visuel: ivCourbe([-1, 3], [0, 14], [{ f: x => Math.exp(x), nom: 'y = eˣ', nomEn: .9 }, { f: () => 5, pointille: true, nom: 'y = 5', nomEn: .2 }]),
      enonce: r`Voici la courbe de $y = e^x$ et la droite $y = 5$. D'après le graphique, la solution de $e^x = 5$ vaut environ :`,
      choix: [r`$1{,}6$`, r`$148$`, r`$0{,}7$`], bonne: 0,
      pourquoi: [r`La droite $y = 5$ coupe la courbe vers $x \approx 1{,}6$ (en effet $\ln 5 \approx 1{,}61$).`,
        r`148, c'est $e^5$ : la hauteur de la courbe en $x = 5$. On cherche au contraire l'abscisse où la hauteur vaut 5.`,
        r`En $x = 0{,}7$, la courbe est vers la hauteur 2 ($e^{0{,}7} \approx 2$), pas 5.`] },
    { id: 'inl11', notion: 'equations', visuel: ivCourbe([0, 4], [0, 8000], [{ f: t => 1000 * Math.exp(0.5 * t), nom: 'N(t)', nomEn: .96 }, { f: () => 3000, pointille: true, nom: 'y = 3 000', nomEn: .2 }], { axes: ['t (années)', 'utilisateurs'] }),
      enonce: r`La courbe donne un nombre d'utilisateurs $N(t) = 1\,000\,e^{0{,}5t}$ ($t$ en années), et la droite $y = 3\,000$. Que représente l'abscisse de leur point d'intersection ?`,
      choix: [r`la durée nécessaire pour atteindre 3 000 utilisateurs, environ 2,2 ans`, r`le nombre d'utilisateurs après 3 ans, environ 4 500 utilisateurs`, r`le taux de croissance annuel du nombre d'utilisateurs, environ 50 %`], bonne: 0,
      pourquoi: [r`Au croisement, $N(t) = 3\,000$ : $e^{0{,}5t} = 3$, donc $t = \dfrac{\ln 3}{0{,}5} \approx 2{,}2$ ans. On le lit sur l'axe horizontal.`,
        r`Le nombre d'utilisateurs après 3 ans est la hauteur $N(3)$, lue au-dessus de $t = 3$. Ici on lit une abscisse, un temps.`,
        r`Une abscisse est un temps, pas un taux. Le taux continu est 0,5.`] },
    { id: 'inl12', notion: 'derivees', visuel: ivCourbe([0, 8], [0, 40000], [{ f: t => 5000 * Math.exp(0.25 * t), nom: 'N(t)', nomEn: .96 }], { axes: ['t (années)', 'utilisateurs'] }),
      enonce: r`La courbe donne le nombre d'utilisateurs $N(t) = 5\,000\,e^{0{,}25t}$ d'une start-up après $t$ années. Elle devient de plus en plus raide. Interprétation :`,
      choix: [r`le taux de croissance (en %) augmente avec le temps`, r`plus il y a d'utilisateurs, plus on en gagne chaque année`, r`la croissance ralentit`], bonne: 1,
      pourquoi: [r`Le taux reste le même : $\dfrac{N'(t)}{N(t)} = 0{,}25$ à toute date. C'est le nombre d'utilisateurs gagnés (la pente) qui grandit, parce que ce taux s'applique à une base plus grande.`,
        r`$N'(t) = 0{,}25\,N(t)$ : la pente est proportionnelle au nombre d'utilisateurs. Plus la base est grande, plus le gain annuel est grand.`,
        r`Une courbe de plus en plus raide accélère. La croissance ralentirait si la courbe s'aplatissait.`] },
    { id: 'inl13', notion: 'derivees', visuel: ivCourbe([0, 20], [-2, 3.6], [{ f: ln, nom: 'y = ln(x)', nomEn: .96, nomDessous: true }]),
      enonce: r`Sur la courbe de $\ln$, les tangentes sont de plus en plus plates quand $x$ grandit. Cela traduit le fait que :`,
      choix: [r`$\ln$ finit par atteindre un maximum, où sa tangente devient horizontale`, r`$\ln(x)$ tend vers une limite finie : la courbe se stabilise à une hauteur fixe`, r`$\ln'(x) = \dfrac{1}{x}$ se rapproche de 0 : $\ln$ croît de plus en plus lentement, sans s'arrêter`], bonne: 2,
      pourquoi: [r`$\ln'(x) = \dfrac{1}{x} > 0$ pour tout $x > 0$ : la fonction monte toujours, elle n'a pas de maximum.`,
        r`Malgré ce ralentissement, $\lim_{x \to +\infty} \ln(x) = +\infty$ : elle finit par dépasser n'importe quelle valeur.`,
        r`La pente $\dfrac{1}{x}$ diminue (1 en $x = 1$, 0,1 en $x = 10$) mais reste positive : $\ln$ monte de plus en plus lentement.`] },
    { id: 'inl14', notion: 'croissance', visuel: ivCourbe([0, 20], [6.5, 8.2], [{ f: t => Math.log(1000) + 0.05 * t, nom: 'ln V(t)', nomEn: .96 }], { axes: ['t (années)', 'ln V'] }),
      enonce: r`Le graphique montre $\ln V(t)$, où $V(t)$ est la valeur d'une entreprise (en k€) après $t$ années : c'est une droite de pente 0,05. Que peut-on dire de $V$ ?`,
      choix: [r`$V$ augmente de 0,05 k€ par an`, r`$V$ croît de façon exponentielle, d'environ 5 % par an`, r`$V$ est constante, puisque la droite monte régulièrement`], bonne: 1,
      pourquoi: [r`C'est $\ln V$ qui augmente de 0,05 par an, pas $V$. Une hausse de 0,05 du logarithme correspond à une multiplication de $V$ par $e^{0{,}05} \approx 1{,}051$.`,
        r`$\ln V(t) = \ln V_0 + 0{,}05\,t$ donne $V(t) = V_0\,e^{0{,}05\,t}$ : croissance exponentielle, environ +5 % par an ($e^{0{,}05} \approx 1{,}051$).`,
        r`La droite monte : $\ln V$ augmente, donc $V$ aussi, puisque $\ln$ est croissante.`] },
    { id: 'inl15', notion: 'croissance', visuel: ivCourbe([0, 30], [0, 7000], [{ f: t => 2000 * Math.exp(0.04 * t), nom: 'A(t)', nomEn: .96 }, { f: () => 4000, pointille: true, nom: 'y = 4 000', nomEn: .25 }], { axes: ['t (années)', 'A (€)'] }),
      enonce: r`La courbe donne la valeur d'un capital de 2 000 € placé à 4 % en capitalisation continue. D'après le graphique, au bout de combien de temps le capital a-t-il doublé ?`,
      choix: [r`environ 25 ans`, r`environ 17 ans`, r`environ 4 ans`], bonne: 1,
      pourquoi: [r`25 ans, c'est $100 \div 4$ : le temps de gagner 100 % en intérêts simples. Avec des intérêts qui s'ajoutent au capital, on double plus vite.`,
        r`La courbe croise la droite $y = 4\,000$ vers $t \approx 17$ : en effet, $\dfrac{\ln 2}{0{,}04} \approx 17{,}3$ ans.`,
        r`En 4 ans, le capital n'a gagné qu'environ 17 % ($e^{0{,}16} \approx 1{,}17$) : la courbe est encore loin de 4 000.`] },
    { id: 'inl16', notion: 'croissance', visuel: ivCourbe([0, 100], [0, 8500], [{ f: D => 80 * D ** 0.8, nom: 'C(D)', nomEn: .96, nomDessous: true }, { f: D => 80 * D, pointille: true, nom: '80 D', nomEn: .96 }], { axes: ['D (To)', '€'] }),
      enonce: r`DataVault : la courbe bleue donne le coût $C(D) = 80\,D^{0{,}8}$ pour stocker $D$ téraoctets ; la droite grise, ce que coûterait un prix proportionnel au volume ($80\,D$). Que montre le graphique ?`,
      choix: [r`le coût augmente moins vite que le volume : des économies d'échelle`, r`le coût total baisse quand le volume augmente : la courbe passe sous la droite`, r`le coût double quand le volume double, comme avec un prix proportionnel`], bonne: 0,
      pourquoi: [r`La courbe monte, mais de moins en moins vite, et passe sous la droite : chaque téraoctet supplémentaire coûte de moins en moins cher.`,
        r`La courbe monte : le coût total augmente. C'est le coût <b>par téraoctet</b> qui baisse.`,
        r`Si le coût doublait avec le volume, il serait proportionnel et suivrait la droite grise. Doubler $D$ multiplie le coût par $2^{0{,}8} \approx 1{,}74$.`] },
    { id: 'inl17', notion: 'croissance', visuel: ivCourbe([0, 20], [0, 22000], [{ f: t => 20000 * Math.exp(-0.1 * t), nom: 'V(t)', nomEn: .96 }, { f: () => 10000, pointille: true, nom: 'y = 10 000', nomEn: .25 }], { axes: ['t (années)', 'V (€)'] }),
      enonce: r`La courbe donne la valeur $V(t) = 20\,000\,e^{-0{,}1t}$ d'une machine (en €) après $t$ années. D'après le graphique, au bout de combien de temps environ a-t-elle perdu la moitié de sa valeur ?`,
      choix: [r`5 ans`, r`environ 7 ans`, r`10 ans`], bonne: 1,
      pourquoi: [r`5 ans, c'est $50\,\% \div 10\,\%$ : comme si on perdait chaque année 10 % de la valeur de départ. Or on perd environ 10 % d'une valeur qui baisse : c'est plus long.`,
        r`La courbe croise la hauteur 10 000 vers $t \approx 7$ : $e^{-0{,}1t} = 0{,}5$ donne $t = \dfrac{\ln 2}{0{,}1} \approx 6{,}9$ ans.`,
        r`En 10 ans, $V(10) = 20\,000\,e^{-1} \approx 7\,358$ € : la moitié est déjà dépassée.`] },
    // Donner du sens à une écriture ou à un résultat
    { id: 'inl18', notion: 'puissances', enonce: r`La demande d'un produit est $D(p) = 1\,000\,p^{-0{,}8}$. Le prix passe de 2 € à 4 € ; dans un autre cas, de 10 € à 20 €. Que dire de la baisse de la demande ?`,
      choix: [r`elle est de la même quantité dans les deux cas`, r`elle est du même pourcentage dans les deux cas, environ 43 %`, r`la demande est divisée par 2 dans les deux cas`], bonne: 1,
      pourquoi: [r`En quantité, la baisse est bien plus forte à bas prix : $D(2) - D(4) \approx 574 - 330 = 244$, contre $D(10) - D(20) \approx 158 - 91 = 67$.`,
        r`Doubler le prix multiplie la demande par $2^{-0{,}8} \approx 0{,}57$, quel que soit le prix de départ : $D(2p) = 2^{-0{,}8}\,D(p)$. Baisse d'environ 43 % dans les deux cas.`,
        r`Divisée par 2, ce serait un exposant $-1$. Avec $-0{,}8$, la demande est multipliée par $2^{-0{,}8} \approx 0{,}57$.`] },
    { id: 'inl19', notion: 'puissances', enonce: r`Lab 4 : avec $D(p) = 1\,000\,p^{-0{,}8}$, si le prix augmente de 1 %, la demande :`,
      choix: [r`baisse de 0,8 unité`, r`baisse de 80 %`, r`baisse d'environ 0,8 %`], bonne: 2,
      pourquoi: [r`L'exposant agit sur des pourcentages, pas sur des unités : la baisse en unités dépend du niveau de la demande.`,
        r`Une baisse de 80 % pour 1 % de hausse serait une réaction énorme. $1{,}01^{-0{,}8} \approx 0{,}992$.`,
        r`$D(1{,}01p) = 1{,}01^{-0{,}8}\,D(p) \approx 0{,}992\,D(p)$ : environ $-0{,}8$ %. La demande réagit moins que proportionnellement au prix : elle est peu sensible.`] },
    { id: 'inl20', notion: 'puissances', enonce: r`DataVault : le coût moyen par téraoctet est $\dfrac{C(D)}{D} = 80\,D^{-0{,}2}$. Quand le volume stocké augmente, ce coût moyen :`,
      choix: [r`augmente, car le coût total augmente`, r`baisse, car l'exposant $-0{,}2$ est négatif`, r`reste égal à 80 €`], bonne: 1,
      pourquoi: [r`Le coût total augmente, mais moins vite que le volume : rapporté à chaque téraoctet, il baisse.`,
        r`$D^{-0{,}2} = \dfrac{1}{D^{0{,}2}}$ diminue quand $D$ augmente : chaque téraoctet coûte de moins en moins cher. C'est l'économie d'échelle.`,
        r`80 € est le coût moyen pour $D = 1$ seulement. Pour 1 000 To, il vaut environ $80 \times 1\,000^{-0{,}2} \approx 20$ €.`] },
    { id: 'inl21', notion: 'logarithme', enonce: r`Le chiffre d'affaires d'une entreprise vérifie $\log_{10}(\text{CA}) = 6{,}5$ (CA en €). Le chiffre d'affaires est :`,
      choix: [r`de 6,5 millions d'euros`, r`compris entre 1 million et 10 millions d'euros`, r`de 65 €`], bonne: 1,
      pourquoi: [r`6,5 n'est pas un nombre de millions : $\text{CA} = 10^{6{,}5} \approx 3{,}16$ millions d'euros.`,
        r`$10^{6} < 10^{6{,}5} < 10^{7}$ : le CA est entre 1 et 10 millions d'euros (environ 3,16 millions).`,
        r`$\log_{10}(\text{CA}) = 6{,}5$ veut dire $\text{CA} = 10^{6{,}5}$, pas $6{,}5 \times 10$.`] },
    { id: 'inl22', notion: 'logarithme', enonce: r`Une somme double à chaque période. On a $\log_2(1\,000) \approx 9{,}97$. Interprétation :`,
      choix: [r`1 000 vaut environ 9,97 fois 2`, r`il faut environ 10 doublements pour multiplier la somme par 1 000`, r`il faut 500 doublements pour multiplier la somme par 1 000`], bonne: 1,
      pourquoi: [r`$\log_2(1\,000)$ n'est pas une division par 2 : c'est l'exposant $y$ tel que $2^y = 1\,000$.`,
        r`$\log_2(1\,000) = y$ veut dire $2^y = 1\,000$ : environ 10 doublements ($2^{10} = 1\,024$).`,
        r`$1\,000 \div 2 = 500$ divise au lieu de chercher un exposant. 10 doublements suffisent : $2^{10} = 1\,024$.`] },
    { id: 'inl23', notion: 'proprietes', enonce: r`Si $\ln V$ augmente de 1, la quantité $V$ est :`,
      choix: [r`augmentée de 1`, r`multipliée par 10`, r`multipliée par $e \approx 2{,}72$`], bonne: 2,
      pourquoi: [r`Si $V$ passe de $V_1$ à $V_2$ avec $\ln(V_2) = \ln(V_1) + 1$, alors $V_2 = e^{\ln V_1 + 1} = e \times V_1$ : on multiplie, on n'ajoute pas.`,
        r`Multiplier par 10 correspond à $\log_{10}$ qui augmente de 1. Pour $\ln$, c'est la base $e$.`,
        r`$\ln(V_2) - \ln(V_1) = 1$, soit $\ln\!\left(\dfrac{V_2}{V_1}\right) = 1$, donc $\dfrac{V_2}{V_1} = e$.`] },
    { id: 'inl24', notion: 'proprietes', enonce: r`Le logarithme népérien du chiffre d'affaires d'une entreprise passe de 10 à 10,1. Le chiffre d'affaires a augmenté d'environ :`,
      choix: [r`0,1 €`, r`10,5 %`, r`1 %`], bonne: 1,
      pourquoi: [r`Une hausse de 0,1 du <b>logarithme</b> n'est pas une hausse de 0,1 € : $\ln(V_2) - \ln(V_1) = \ln\!\left(\dfrac{V_2}{V_1}\right) = 0{,}1$.`,
        r`$\dfrac{V_2}{V_1} = e^{0{,}1} \approx 1{,}105$ : hausse d'environ 10,5 %. Pour de petits écarts, l'écart des ln donne à peu près le taux de croissance.`,
        r`1 % correspondrait à un écart de ln d'environ 0,01. Ici l'écart est 0,1, soit environ 10 %.`] },
    { id: 'inl25', notion: 'proprietes', enonce: r`Lab 4 : $D(p) = 1\,000\,p^{-0{,}8}$ donne $\ln D(p) = \ln(1\,000) - 0{,}8\,\ln(p)$. Pourquoi cette écriture est-elle utile ?`,
      choix: [r`elle permet de calculer $D$ sans calculatrice, en additionnant deux logarithmes connus`, r`elle montre que la demande est négative, à cause du signe moins devant $0{,}8\,\ln(p)$`, r`elle donne une relation affine entre $\ln D$ et $\ln p$, de pente $-0{,}8$ : la sensibilité au prix`], bonne: 2,
      pourquoi: [r`Il faut toujours calculer $\ln(1\,000)$ et $\ln(p)$ : l'intérêt n'est pas là.`,
        r`$\ln D$ peut être négatif, pas $D$ : $D = 1\,000\,p^{-0{,}8} > 0$. Le signe $-$ dit que la demande <b>baisse</b> quand le prix monte.`,
        r`$\ln$ transforme le produit et la puissance en somme : $\ln D$ dépend de $\ln p$ comme une droite. La pente $-0{,}8$ résume la réaction de la demande au prix.`] },
    { id: 'inl26', notion: 'proprietes', enonce: r`Le chiffre d'affaires d'une entreprise est multiplié par 2 une année, puis par 3 l'année suivante. Son logarithme $\ln(\text{CA})$ :`,
      choix: [r`est multiplié par 6`, r`augmente de $\ln 2 + \ln 3 = \ln 6$`, r`augmente de 5`], bonne: 1,
      pourquoi: [r`$\ln$ transforme les produits en sommes : $\ln(6\,\text{CA}) = \ln 6 + \ln(\text{CA})$. On ajoute, on ne multiplie pas.`,
        r`$\ln(2 \times 3 \times \text{CA}) = \ln 2 + \ln 3 + \ln(\text{CA})$ : le logarithme augmente de $\ln 6 \approx 1{,}79$.`,
        r`On n'ajoute pas les facteurs eux-mêmes (2 + 3) mais leurs logarithmes : $\ln 2 + \ln 3 \approx 1{,}79$.`] },
    { id: 'inl27', notion: 'exponentielle', enonce: r`Lab 4 : une start-up compte $N(t) = 5\,000\,e^{0{,}25t}$ utilisateurs, $t$ en années. Que signifie $N(0) = 5\,000$ ?`,
      choix: [r`la start-up gagne 5 000 utilisateurs par an`, r`la start-up compte 5 000 utilisateurs au départ`, r`la start-up compte 5 000 utilisateurs au bout d'un an`], bonne: 1,
      pourquoi: [r`5 000 est un nombre d'utilisateurs à une date, pas un gain par an. Le gain annuel est donné par $N'(t)$.`,
        r`$t = 0$ est le point de départ et $e^0 = 1$ : $N(0) = 5\,000$ utilisateurs initialement.`,
        r`Au bout d'un an, c'est $N(1) = 5\,000\,e^{0{,}25} \approx 6\,420$.`] },
    { id: 'inl28', notion: 'exponentielle', enonce: r`Pourquoi le modèle $N(t) = 5\,000\,e^{0{,}25t}$ n'est-il pas réaliste à très long terme ?`,
      choix: [r`il finit par donner un nombre négatif d'utilisateurs quand $t$ devient grand`, r`il prédit un nombre d'utilisateurs sans limite, alors que le marché est limité`, r`il prédit une stabilisation trop rapide du nombre d'utilisateurs, vers 5 000`], bonne: 1,
      pourquoi: [r`$e^{0{,}25t} > 0$ : $N(t)$ reste toujours positif.`,
        r`$\lim_{t \to +\infty} N(t) = +\infty$ : après 60 ans, le modèle annonce plus de 16 milliards d'utilisateurs, plus que la population mondiale.`,
        r`Au contraire, il ne se stabilise jamais : il accélère.`] },
    { id: 'inl29', notion: 'exponentielle', enonce: r`DataVault : $D(t) = 500\,e^{0{,}4t}$ téraoctets. Comment interpréter $k = 0{,}4$ ?`,
      choix: [r`le volume augmente de 40 % exactement chaque année, puisque $k = 0{,}4 = 40\,\%$`, r`c'est le taux continu : le volume est multiplié chaque année par $e^{0{,}4} \approx 1{,}49$, soit +49 %`, r`le volume augmente de 0,4 To chaque année, en plus des 500 To de départ`], bonne: 1,
      pourquoi: [r`Avec une exponentielle de base $e$, le taux annuel est $e^{k} - 1$, pas $k$ : $e^{0{,}4} - 1 \approx 0{,}492$, soit 49,2 %.`,
        r`$D(t + 1) = e^{0{,}4}\,D(t) \approx 1{,}492\,D(t)$ : environ +49,2 % par an.`,
        r`0,4 multiplie $t$ dans l'exposant : c'est un taux, pas une quantité de To ajoutée.`] },
    { id: 'inl30', notion: 'exponentielle', enonce: r`Une voiture vaut $V(t) = 20\,000\,e^{-0{,}2t}$ euros après $t$ années. Comment interpréter $-0{,}2$ ?`,
      choix: [r`la voiture perd 0,2 € par an`, r`la voiture perd exactement 20 % de sa valeur par an`, r`chaque année, la valeur est multipliée par $e^{-0{,}2} \approx 0{,}82$ : elle perd environ 18 %`], bonne: 2,
      pourquoi: [r`$-0{,}2$ est dans l'exposant : c'est un taux, pas un montant.`,
        r`Le taux annuel est $1 - e^{-0{,}2} \approx 18{,}1$ %, pas exactement 20 %.`,
        r`$V(t + 1) = e^{-0{,}2}\,V(t) \approx 0{,}819\,V(t)$ : environ −18 % par an.`] },
    { id: 'inl31', notion: 'equations', enonce: r`Pour un capital de 1 000 € placé à 8 % en capitalisation continue, l'équation $1\,000\,e^{0{,}08t} = 2\,000$ a pour solution $t = \dfrac{\ln 2}{0{,}08} \approx 8{,}7$. Que signifie ce nombre ?`,
      choix: [r`le capital double en environ 8,7 ans`, r`le capital augmente de 8,7 % par an`, r`au bout de 8,7 ans, le capital vaut 8 700 €`], bonne: 0,
      pourquoi: [r`On a résolu « capital = 2 000 € », le double de 1 000 € : il faut environ 8,7 ans.`,
        r`Le taux est 8 % (le 0,08) ; 8,7 est une durée en années.`,
        r`Au bout de 8,7 ans, le capital vaut 2 000 € : c'est l'équation qu'on a résolue.`] },
    { id: 'inl32', notion: 'equations', enonce: r`Le temps de doublement d'un capital placé au taux $r$ en capitalisation continue est $\dfrac{\ln 2}{r}$. Il ne dépend pas du capital de départ $P$. Pourquoi ?`,
      choix: [r`parce que $P$ est négligeable`, r`c'est faux : plus $P$ est grand, plus il faut de temps pour le doubler`, r`parce que $P\,e^{rt} = 2P$ se simplifie en $e^{rt} = 2$ : $P$ disparaît`], bonne: 2,
      pourquoi: [r`$P$ n'est pas négligeable : il disparaît parce qu'il est des deux côtés de l'équation.`,
        r`Un gros capital rapporte plus d'intérêts : il double en autant de temps qu'un petit. 1 000 € et un million à 4 % doublent tous deux en environ 17,3 ans.`,
        r`On divise les deux membres par $P$ : $e^{rt} = 2$, donc $t = \dfrac{\ln 2}{r}$, quel que soit $P$.`] },
    { id: 'inl33', notion: 'equations', enonce: r`Une valeur croît de 3 % par an. Un collègue affirme : « Elle doublera en $100 \div 3 \approx 33$ ans. » Qu'en penser ?`,
      choix: [r`il a raison : $33 \times 3\,\% \approx 100\,\%$`, r`il se trompe : les hausses portent sur une valeur qui grandit, elle double plus vite`, r`il se trompe : elle doublera plus lentement, car 3 % est un petit taux`], bonne: 1,
      pourquoi: [r`Additionner les taux, c'est raisonner comme si chaque année ajoutait 3 % de la valeur de <b>départ</b>. Les hausses portent sur une valeur qui grandit : on double avant 33 ans.`,
        r`Les hausses se multiplient : $1{,}03^{\,t} = 2$ donne $t = \dfrac{\ln 2}{\ln 1{,}03} \approx 23{,}4$ ans (et $\dfrac{\ln 2}{0{,}03} \approx 23{,}1$ en capitalisation continue).`,
        r`C'est l'inverse : comme les hausses portent sur une valeur de plus en plus grande, elle double <b>plus vite</b> que 33 ans, en 23 ans environ.`] },
    { id: 'inl34', notion: 'derivees', enonce: r`Lab 4 : $N(t) = 5\,000\,e^{0{,}25t}$ utilisateurs et $N'(2) \approx 2\,061$. Interprétation :`,
      choix: [r`il y a environ 2 061 utilisateurs à $t = 2$`, r`à $t = 2$, le nombre d'utilisateurs augmente au rythme d'environ 2 061 par an`, r`le nombre d'utilisateurs a augmenté de 2 061 depuis le départ`], bonne: 1,
      pourquoi: [r`À $t = 2$, il y a $N(2) = 5\,000\,e^{0{,}5} \approx 8\,244$ utilisateurs. $N'(2)$ est une vitesse.`,
        r`$N'(2)$ est la vitesse de croissance à la date $t = 2$ : environ 2 061 utilisateurs de plus par an à ce moment-là.`,
        r`Depuis le départ, la hausse est $N(2) - N(0) \approx 3\,244$. $N'(2)$ décrit l'instant $t = 2$.`] },
    { id: 'inl35', notion: 'derivees', enonce: r`DataVault : $D'(t) = 0{,}4\,D(t)$. Quand le volume stocké double, la vitesse de croissance du volume :`,
      choix: [r`reste égale à 0,4 To par an`, r`double aussi`, r`est divisée par 2`], bonne: 1,
      pourquoi: [r`0,4 n'est pas une vitesse en To par an : c'est une proportion. La vitesse $D'(t)$ vaut 0,4 fois le volume.`,
        r`$D'(t) = 0{,}4\,D(t)$ : la vitesse est proportionnelle au volume. Volume × 2, vitesse × 2.`,
        r`La vitesse est proportionnelle au volume : elle augmente avec lui, elle ne baisse pas.`] },
    { id: 'inl36', notion: 'derivees', enonce: r`La valeur $V(t)$ d'un placement vérifie $\dfrac{V'(t)}{V(t)} = 0{,}03$ (c'est la dérivée de $\ln V(t)$). Interprétation :`,
      choix: [r`$V$ augmente de 0,03 € par an`, r`$V$ est multipliée par 0,03 chaque année`, r`$V$ augmente au rythme de 3 % par an`], bonne: 2,
      pourquoi: [r`$V'(t)$ seul serait une vitesse en € par an. Ici on divise par $V(t)$ : c'est un taux relatif, sans unité monétaire.`,
        r`Multiplier par 0,03 ferait perdre 97 % de la valeur ! 0,03 est un taux de croissance.`,
        r`$\dfrac{V'}{V} = 0{,}03$ : la valeur augmente au rythme de 3 % par an, signature d'une croissance exponentielle $V(t) = V_0\,e^{0{,}03t}$.`] },
    { id: 'inl37', notion: 'croissance', enonce: r`Placement A : 5 % par an à intérêts composés annuels ($1{,}05^{\,t}$). Placement B : 5 % en capitalisation continue ($e^{0{,}05t}$). Lequel rapporte le plus ?`,
      choix: [r`B, légèrement : $e^{0{,}05} \approx 1{,}0513 > 1{,}05$`, r`A, car les intérêts sont versés en une fois`, r`ils rapportent exactement la même chose`], bonne: 0,
      pourquoi: [r`En continu, les intérêts s'ajoutent en permanence et produisent eux-mêmes des intérêts : sur un an, $\times 1{,}0513$ au lieu de $\times 1{,}05$.`,
        r`Verser les intérêts une fois par an leur laisse moins de temps pour rapporter. B fait un peu mieux.`,
        r`$e^{0{,}05} \approx 1{,}0513 \neq 1{,}05$ : la différence est petite, mais réelle.`] },
    { id: 'inl38', notion: 'croissance', enonce: r`Un loyer augmente chaque année de 5 % du loyer <b>de 2026</b> (et non de celui de l'année précédente). Ce loyer suit une croissance :`,
      choix: [r`exponentielle`, r`linéaire`, r`logarithmique`], bonne: 1,
      pourquoi: [r`L'exponentielle demande de multiplier par 1,05 chaque année. Ici on ajoute toujours le même montant : 5 % d'une valeur fixe.`,
        r`On ajoute chaque année la même somme (5 % du loyer de 2026) : $L_0 + 0{,}05\,L_0\,t$, une fonction affine de $t$.`,
        r`Une croissance logarithmique ralentit sans cesse. Ici, la hausse annuelle est constante.`] },
    { id: 'inl39', notion: 'croissance', enonce: r`DataVault : le volume croît selon $e^{0{,}4t}$ et le coût d'infrastructure selon $e^{0{,}32t}$. Un responsable affirme que le coût double en même temps que le volume. Qu'en penser ?`,
      choix: [r`il a raison : le coût suit le volume, donc il double au même moment`, r`il a tort : le coût croît plus vite que le volume et double avant lui`, r`il a tort : le coût croît moins vite ; il double en $\dfrac{\ln 2}{0{,}32} \approx 2{,}17$ ans, contre $\dfrac{\ln 2}{0{,}4} \approx 1{,}73$ an pour le volume`], bonne: 2,
      pourquoi: [r`Le coût suit le volume, mais avec l'exposant 0,8 : $C(D(t))$ croît au taux $0{,}8 \times 0{,}4 = 0{,}32$, pas 0,4.`,
        r`$0{,}32 < 0{,}4$ : c'est l'inverse, le coût croît moins vite (économies d'échelle).`,
        r`$C(D(t)) = 80\,(500\,e^{0{,}4t})^{0{,}8} = 80 \times 500^{0{,}8}\,e^{0{,}32t}$ : taux 0,32, doublement en $\dfrac{\ln 2}{0{,}32} \approx 2{,}17$ ans.`] },
    { id: 'inl40', notion: 'croissance', enonce: r`Une machine perd de la valeur selon $V(t) = P\,e^{-0{,}1t}$. Que peut-on dire ?`,
      choix: [r`sa valeur devient négative après 10 ans`, r`sa valeur baisse de $\dfrac{P}{10}$ chaque année`, r`sa valeur baisse, mais ne devient jamais nulle`], bonne: 2,
      pourquoi: [r`$e^{-0{,}1t} > 0$ pour tout $t$ : $V(t)$ reste positive.`,
        r`Une baisse fixe de $\dfrac{P}{10}$ par an serait linéaire. Ici on perd un pourcentage d'une valeur qui baisse : les pertes en euros diminuent.`,
        r`$\lim_{t \to +\infty} e^{-0{,}1t} = 0$ : la valeur tend vers 0 sans jamais l'atteindre.`] },
    // Questions d'interprétation, complément (ajout du 4 décembre)
    { id: 'ixl1', notion: 'proprietes', visuel: ivCourbe([0, 10], [11.5, 14], [{ f: t => 12 + 0.1 * t, nom: 'A', nomEn: .96, nomDessous: true }, { f: t => 13 + 0.05 * t, nom: 'B', nomEn: .96 }], { axes: ['t (années)', 'ln(CA)'] }),
      enonce: r`Le graphique donne $\ln(\text{CA})$ pour deux entreprises A et B ($t$ en années) : deux droites, de pente 0,1 pour A et 0,05 pour B. Que conclure sur la période ?`,
      choix: [r`A a le chiffre d'affaires le plus élevé, puisque sa droite monte le plus`, r`B croît le plus vite en pourcentage, puisque sa droite reste au-dessus de celle de A`, r`B a le CA le plus élevé, mais A croît plus vite (environ 10,5 % par an contre 5,1 %)`], bonne: 2,
      pourquoi: [r`La pente mesure la vitesse de croissance, pas le niveau. La droite de B reste au-dessus : comme $\ln$ est croissante, le CA de B reste le plus grand.`,
        r`Être au-dessus donne le niveau, pas la vitesse. La droite de A est plus pentue : son CA est multiplié par $e^{0{,}1}$ chaque année, celui de B par $e^{0{,}05}$ seulement.`,
        r`Droite au-dessus : $\ln(\text{CA}_B) > \ln(\text{CA}_A)$, donc $\text{CA}_B > \text{CA}_A$. Pente 0,1 : $\text{CA}_A$ est multiplié chaque année par $e^{0{,}1} \approx 1{,}105$, contre $e^{0{,}05} \approx 1{,}051$ pour B.`] },
    { id: 'ixl2', notion: 'proprietes', enonce: r`Le chiffre d'affaires est le produit du prix et de la quantité vendue : $\text{CA} = p \times q$. Cette année, le prix augmente de 3 % et la quantité vendue baisse de 3 %. Le chiffre d'affaires :`,
      choix: [r`reste exactement le même, car $+3\,\% - 3\,\% = 0$`, r`baisse très légèrement, d'environ 0,1 %`, r`augmente, car c'est le prix qui fixe le chiffre d'affaires`], bonne: 1,
      pourquoi: [r`Les pourcentages ne s'additionnent pas : ce sont des facteurs qui se multiplient, et $1{,}03 \times 0{,}97 = 0{,}9991$, pas 1.`,
        r`$\text{CA}$ est multiplié par $1{,}03 \times 0{,}97 = 0{,}9991$ : $-0{,}09$ %. En logarithme, $\ln(\text{CA}) = \ln p + \ln q$ varie de $\ln 1{,}03 + \ln 0{,}97 \approx 0{,}0296 - 0{,}0305 < 0$ : les deux effets se compensent presque.`,
        r`Prix et quantité pèsent de la même façon dans $p \times q$ : la hausse du prix est compensée, et même un peu plus, par la baisse de la quantité.`] },
    { id: 'ixl3', notion: 'proprietes', enonce: r`Pour un produit, $\ln(Q) = 5 - 1{,}5\,\ln(p)$, où $Q$ est la quantité vendue au prix $p$. L'entreprise envisage d'augmenter son prix. Que devient sa recette $R = p \times Q$ ?`,
      choix: [r`elle baisse, car $\ln(R) = \ln p + \ln Q = 5 - 0{,}5\,\ln(p)$ diminue quand $p$ augmente`, r`elle augmente, puisque chaque unité est vendue plus cher`, r`elle ne change pas, puisque le prix et la quantité varient en sens contraire`], bonne: 0,
      pourquoi: [r`$\ln(R) = \ln(p) + \ln(Q) = \ln(p) + 5 - 1{,}5\ln(p) = 5 - 0{,}5\ln(p)$. Quand $p$ monte, $\ln(R)$ baisse, donc $R$ baisse : +1 % de prix fait perdre environ 1,5 % de quantité.`,
        r`Le prix monte, mais la quantité baisse plus fort en pourcentage (1,5 fois plus) : la perte de volume l'emporte.`,
        r`Sens contraire ne veut pas dire compensation exacte : il faudrait un coefficient $-1$ devant $\ln(p)$. Avec $-1{,}5$, la quantité réagit plus fort que le prix.`] },
    { id: 'ixl4', notion: 'proprietes', enonce: r`Le chiffre d'affaires total d'une entreprise est la somme de ses ventes en France, $F$, et à l'export, $X$. Un analyste écrit : $\ln(F + X) = \ln(F) + \ln(X)$. Qu'en penser ?`,
      choix: [r`c'est juste, puisque le logarithme d'une somme est la somme des logarithmes`, r`c'est faux : $\ln(F) + \ln(X) = \ln(F \times X)$, le logarithme d'un produit, qui n'a pas de sens ici`, r`c'est juste seulement si $F = X$`], bonne: 1,
      pourquoi: [r`C'est l'une des fausses règles : $\ln$ transforme un produit en somme (Proposition 4.2), pas une somme en somme. $\ln(a + b)$ ne se simplifie pas.`,
        r`$\ln(F) + \ln(X) = \ln(FX)$. Avec $F = X = 10$ : $\ln(20) \approx 3{,}0$, alors que $\ln(10) + \ln(10) = \ln(100) \approx 4{,}6$.`,
        r`Même avec $F = X$, on a $\ln(2F)$ d'un côté et $\ln(F^2)$ de l'autre : ils ne sont égaux que pour $F = 2$, un cas isolé. Avec $F = X = 10$, $\ln 20 \neq \ln 100$.`] },
    { id: 'ixl5', notion: 'proprietes', enonce: r`Sur un graphique en échelle logarithmique décimale (on trace $\log_{10}$ du CA), les courbes de deux entreprises restent séparées verticalement de 2 unités pendant toute la période. Interprétation :`,
      choix: [r`le CA de l'une est 100 fois celui de l'autre, et leurs taux de croissance en % sont les mêmes`, r`le CA de l'une est 2 fois celui de l'autre à chaque date, puisque l'écart vaut 2 unités`, r`l'écart entre leurs CA, en euros, reste constant d'un bout à l'autre de la période`], bonne: 0,
      pourquoi: [r`$\log_{10}(A) - \log_{10}(B) = \log_{10}\!\left(\dfrac{A}{B}\right) = 2$ donne $\dfrac{A}{B} = 10^2 = 100$. Ce rapport ne change pas : les deux CA sont multipliés par les mêmes facteurs, ils croissent au même rythme en pourcentage.`,
        r`Un écart de 2 sur l'échelle $\log_{10}$ correspond à un facteur $10^2 = 100$, pas 2.`,
        r`L'écart constant porte sur les logarithmes, donc sur le <b>rapport</b> des CA. En euros, l'écart grandit avec eux : 100 fois 1 M€, c'est 99 M€ d'écart ; 100 fois 2 M€, 198 M€.`] },
    { id: 'ixl6', notion: 'puissances', visuel: ivCourbe([0, 100], [0, 110], [{ f: L => 10 * Math.sqrt(L), nom: 'Q(L)', nomEn: .96, nomDessous: true }], { axes: ['L (salariés)', 'Q (unités)'] }),
      enonce: r`Une usine produit $Q(L) = 10\,L^{0{,}5}$ unités avec $L$ salariés. Que se passe-t-il si elle double son effectif ?`,
      choix: [r`la production double aussi, puisque la courbe monte tout le temps quand $L$ augmente`, r`la production est multipliée par 0,5, l'exposant qui porte sur le nombre de salariés`, r`la production n'est multipliée que par $2^{0{,}5} \approx 1{,}41$ : chaque salarié en plus apporte moins que le précédent`], bonne: 2,
      pourquoi: [r`Monter tout le temps ne suffit pas pour doubler : il faudrait une droite passant par l'origine. Ici, la courbe s'aplatit.`,
        r`L'exposant agit à travers le facteur : $Q(2L) = 10\,(2L)^{0{,}5} = 2^{0{,}5}\,Q(L)$. Multiplier par 0,5 ferait baisser la production alors qu'on embauche.`,
        r`$Q(2L) = 2^{0{,}5} \times 10\,L^{0{,}5} \approx 1{,}41\,Q(L)$. Avec un exposant entre 0 et 1, la courbe s'aplatit : les rendements sont décroissants.`] },
    { id: 'ixl7', notion: 'puissances', visuel: ivCourbe([0, 100], [0, 1300], [{ f: x => 5 * x ** 1.2, nom: 'C(x)', nomEn: .96 }, { f: x => 5 * x, pointille: true, nom: '5x', nomEn: .96, nomDessous: true }], { axes: ['x (unités)', '€'] }),
      enonce: r`Le coût d'un service est $C(x) = 5\,x^{1{,}2}$ (courbe bleue) ; la droite grise donne $5x$, un coût proportionnel. Que devient le coût moyen $\dfrac{C(x)}{x}$ quand le volume augmente ?`,
      choix: [r`il augmente : $\dfrac{C(x)}{x} = 5\,x^{0{,}2}$, ce sont des déséconomies d'échelle`, r`il baisse, comme pour tout coût qui augmente de moins en moins vite`, r`il reste égal à 5 €, puisque l'exposant 1,2 est proche de 1`], bonne: 0,
      pourquoi: [r`$\dfrac{5\,x^{1{,}2}}{x} = 5\,x^{1{,}2 - 1} = 5\,x^{0{,}2}$ : il augmente avec $x$ (5 € pour 1 unité, environ 12,6 € pour 100). La courbe passe au-dessus de la droite et se redresse.`,
        r`Ici, le coût augmente de <b>plus en plus</b> vite : l'exposant 1,2 est supérieur à 1. C'est l'inverse de DataVault ($D^{0{,}8}$).`,
        r`Proche de 1 ne veut pas dire égal : $x^{0{,}2}$ change avec $x$. Pour 100 unités, $5 \times 100^{0{,}2} \approx 12{,}6$ € par unité.`] },
    { id: 'ixl8', notion: 'puissances', enonce: r`La demande d'un produit est $D(p) = 500\,p^{-1}$ (en unités, pour un prix $p$ en €). Que devient la recette $R = p \times D(p)$ quand le prix change ?`,
      choix: [r`elle baisse quand le prix monte, puisque la demande baisse`, r`elle reste égale à 500 €, quel que soit le prix`, r`elle double quand le prix double`], bonne: 1,
      pourquoi: [r`La demande baisse, mais exactement dans la même proportion que la hausse du prix : $p \times 500\,p^{-1} = 500\,p^{0} = 500$.`,
        r`$R = p \times 500\,p^{-1} = 500\,p^{1 - 1} = 500\,p^{0} = 500$ € : un prix doublé divise la demande par 2, et la recette ne bouge pas.`,
        r`Doubler le prix divise la demande par 2, car $(2p)^{-1} = \dfrac{1}{2}\,p^{-1}$ : les deux effets s'annulent.`] },
    { id: 'ixl9', notion: 'puissances', enonce: r`Un placement rapporte 12 % par an, intérêts composés. Un conseiller annonce que cela revient à 1 % par mois, intérêts composés chaque mois. Qu'en penser ?`,
      choix: [r`c'est exact : $12\,\% \div 12 = 1\,\%$, puisqu'une année compte douze mois de même durée`, r`c'est faux : le taux mensuel équivalent vaut $1{,}12^{12} - 1$, car les intérêts se composent`, r`c'est faux : 1 % par mois donne $1{,}01^{12} \approx 1{,}127$ sur un an ; le bon taux mensuel est $1{,}12^{1/12} - 1 \approx 0{,}95\,\%$`], bonne: 2,
      pourquoi: [r`Diviser par 12 oublie que les intérêts de chaque mois rapportent eux-mêmes des intérêts. 12 mois à 1 % donnent $1{,}01^{12} \approx 1{,}127$, soit 12,7 % par an, plus que 12 %.`,
        r`$1{,}12^{12} \approx 3{,}9$ correspond à 12 <b>années</b> à 12 %. On cherche le facteur mensuel $m$ tel que $m^{12} = 1{,}12$, soit $m = 1{,}12^{1/12}$.`,
        r`Le facteur mensuel $m$ doit vérifier $m^{12} = 1{,}12$, donc $m = 1{,}12^{1/12} \approx 1{,}0095$ : environ 0,95 % par mois, un peu moins que 1 %.`] },
    { id: 'ixl10', notion: 'equations', visuel: ivCourbe([0, 25], [0, 30000], [{ f: t => 10000 * Math.exp(0.03 * t), nom: 'A', nomEn: .96, nomDessous: true }, { f: t => 8000 * Math.exp(0.05 * t), nom: 'B', nomEn: .9 }], { axes: ['t (années)', 'valeur (€)'] }),
      enonce: r`Placement A : 10 000 € à 3 % ; placement B : 8 000 € à 5 % (capitalisation continue). Les courbes se croisent en $t = \dfrac{\ln(1{,}25)}{0{,}02} \approx 11{,}2$ ans. Que représente ce point, et que se passe-t-il ensuite ?`,
      choix: [r`à partir d'environ 11 ans, B vaut plus que A, et l'écart en faveur de B ne cesse ensuite de grandir`, r`au bout d'environ 11 ans, les deux placements ont rapporté les mêmes intérêts`, r`au bout d'environ 11 ans, A rattrape B, puis repasse devant`], bonne: 0,
      pourquoi: [r`Au croisement, $10\,000\,e^{0{,}03t} = 8\,000\,e^{0{,}05t}$, soit $e^{0{,}02t} = 1{,}25$. Ensuite, le rapport $\dfrac{B}{A} = 0{,}8\,e^{0{,}02t}$ continue d'augmenter : B creuse l'écart.`,
        r`Au croisement, ce sont les <b>valeurs</b> qui sont égales (environ 13 975 €), pas les intérêts : B, parti de 2 000 € plus bas, a gagné environ 5 975 € d'intérêts, contre 3 975 € pour A.`,
        r`C'est l'inverse : A part devant et B le rattrape grâce à son taux plus élevé. Ensuite, A ne repasse jamais devant, car $\dfrac{B}{A} = 0{,}8\,e^{0{,}02t}$ ne fait qu'augmenter.`] },
    { id: 'ixl11', notion: 'equations', enonce: r`Lab 4 : $N(t) = 5\,000\,e^{0{,}25t}$ utilisateurs ($t$ en années). L'inéquation $N(t) > 20\,000$ donne $t > \dfrac{\ln 4}{0{,}25} \approx 5{,}55$. Interprétation :`,
      choix: [r`le nombre d'utilisateurs dépasse 20 000 au bout de 5 ans et 5 mois`, r`le nombre d'utilisateurs dépasse 20 000 à partir d'environ 5 ans et 6 mois et demi, et le reste ensuite`, r`le nombre d'utilisateurs reste au-dessus de 20 000 pendant les 5,55 premières années`], bonne: 1,
      pourquoi: [r`5,55 ans, ce n'est pas 5 ans et 5 mois : la partie décimale est une fraction d'année, et $0{,}55 \times 12 \approx 6{,}5$ mois.`,
        r`$t > 5{,}55$ : à partir de 5 ans et environ $0{,}55 \times 12 \approx 6{,}5$ mois. Comme $N$ est croissante, elle ne repasse plus jamais sous 20 000 ensuite.`,
        r`Le sens est inversé : la solution est $t > 5{,}55$, pas $t < 5{,}55$. Au départ, il n'y a que 5 000 utilisateurs, bien moins que 20 000.`] },
    { id: 'ixl12', notion: 'equations', enonce: r`Une machine perd de la valeur selon $V(t) = V_0\,e^{-0{,}1t}$ ; elle perd la moitié de sa valeur en $\dfrac{\ln 2}{0{,}1} \approx 6{,}9$ ans. Un collègue en déduit qu'elle aura perdu 75 % de sa valeur en $6{,}9 \times 1{,}5 \approx 10{,}4$ ans. Qu'en penser ?`,
      choix: [r`il a raison : 75 %, c'est une fois et demie 50 %, donc une fois et demie la durée`, r`il se trompe : il faudra $6{,}9 \times 3 \approx 20{,}8$ ans, car 75 % = 3 × 25 % de la valeur`, r`il se trompe : perdre 75 %, c'est perdre deux moitiés successives, soit environ 13,9 ans`], bonne: 2,
      pourquoi: [r`Les pertes portent sur une valeur qui baisse : après 6,9 ans, il reste la moitié, et perdre encore 25 % de la valeur <b>initiale</b>, c'est perdre la moitié de ce qui reste, ce qui prend à nouveau 6,9 ans.`,
        r`Le raisonnement en « tranches de 25 % » est linéaire, alors que la baisse est exponentielle. $e^{-0{,}1t} = 0{,}25$ donne $t = \dfrac{\ln 4}{0{,}1} \approx 13{,}9$ ans.`,
        r`Il reste 25 % quand $e^{-0{,}1t} = \dfrac{1}{4}$, soit $t = \dfrac{\ln 4}{0{,}1} = 2 \times \dfrac{\ln 2}{0{,}1} \approx 13{,}9$ ans : une moitié, puis la moitié de la moitié.`] },
    { id: 'ixl13', notion: 'equations', enonce: r`Une dette de 5 000 € et une épargne de 4 000 € croissent toutes les deux au taux continu de 6 % par an. L'épargnant attend que son épargne rattrape sa dette. Quand cela arrivera-t-il ?`,
      choix: [r`jamais : les deux sont multipliées par le même facteur $e^{0{,}06t}$, l'épargne reste à 80 % de la dette`, r`après $\dfrac{\ln(1{,}25)}{0{,}06} \approx 3{,}7$ ans, le temps que l'épargne gagne les 25 % qui lui manquent`, r`après environ 11,6 ans, quand les deux montants auront doublé et se seront rejoints`], bonne: 0,
      pourquoi: [r`$4\,000\,e^{0{,}06t} = 5\,000\,e^{0{,}06t}$ revient à $4\,000 = 5\,000$ : aucune solution. Le rapport reste $\dfrac{4\,000}{5\,000} = 0{,}8$, et l'écart en euros grandit même.`,
        r`Ce calcul répond à une autre question : le temps pour qu'une somme soit multipliée par 1,25. Ici, la dette grossit aussi, au même rythme.`,
        r`Les deux doublent bien en $\dfrac{\ln 2}{0{,}06} \approx 11{,}6$ ans, mais en même temps : 8 000 € d'épargne contre 10 000 € de dette.`] },
    { id: 'ixl14', notion: 'derivees', visuel: ivCourbe([0, 16], [7.5, 13.5], [{ f: t => 8 + 1.2 * Math.sqrt(t), nom: 'ln N(t)', nomEn: .96, nomDessous: true }], { axes: ['t (années)', 'ln N'] }),
      enonce: r`Le graphique donne $\ln N(t)$, où $N(t)$ est le nombre de clients d'une entreprise : la courbe monte, mais s'aplatit. Sachant que $\big(\ln N\big)' = \dfrac{N'}{N}$, interprétation :`,
      choix: [r`$N$ diminue, puisque la courbe s'aplatit`, r`$N$ augmente toujours, mais son taux de croissance en % diminue`, r`$N$ croît à taux constant, puisque $\ln N$ augmente toujours`], bonne: 1,
      pourquoi: [r`La courbe monte : $\ln N$ augmente, donc $N$ aussi ($\ln$ est croissante). S'aplatir veut dire monter moins vite, pas descendre.`,
        r`La pente de cette courbe est $\dfrac{N'}{N}$, le taux de croissance relatif. Elle reste positive ($N$ augmente) mais diminue : la croissance en pourcentage ralentit.`,
        r`Un taux constant donnerait une <b>droite</b> pour $\ln N$ (pente constante). Ici, la pente $\dfrac{N'}{N}$ diminue.`] },
    { id: 'ixl15', notion: 'derivees', enonce: r`Une voiture vaut $V(t) = 20\,000\,e^{-0{,}2t}$ euros après $t$ années ; $V'(t) = -4\,000\,e^{-0{,}2t}$, donc $V'(0) = -4\,000$. Interprétation :`,
      choix: [r`la voiture perd 4 000 € chaque année`, r`la voiture perd 20 % de sa valeur la première année, soit exactement 4 000 €`, r`à l'achat, sa valeur baisse au rythme de 4 000 € par an, puis ce rythme ralentit`], bonne: 2,
      pourquoi: [r`$V'(t) = -4\,000\,e^{-0{,}2t}$ dépend de $t$ : $V'(5) \approx -1\,472$. La perte en euros n'est pas la même chaque année.`,
        r`$V'(0)$ est une vitesse <b>à l'instant</b> 0. Sur la première année, la perte réelle est $20\,000 - V(1) \approx 20\,000 - 16\,375 = 3\,625$ €, car le rythme ralentit dès que la valeur baisse.`,
        r`$V'(0) = -4\,000$ : au moment de l'achat, la valeur baisse au rythme de 4 000 € par an. Comme $V'(t) = -0{,}2\,V(t)$, ce rythme diminue avec la valeur (environ 1 472 € par an au bout de 5 ans).`] },
    { id: 'ixl16', notion: 'derivees', enonce: r`Une étude mesure la satisfaction d'un client par $S(x) = 10\ln(x)$, où $x$ est son budget en €. On a $S'(x) = \dfrac{10}{x}$. Que dit cette dérivée ?`,
      choix: [r`chaque euro de plus augmente la satisfaction, mais de moins en moins : 10 fois moins à 1 000 € qu'à 100 €`, r`la satisfaction baisse quand le budget augmente, puisque $\dfrac{10}{x}$ diminue`, r`la satisfaction finit par atteindre un maximum, quand $\dfrac{10}{x}$ devient presque nul`], bonne: 0,
      pourquoi: [r`$S'(x) = \dfrac{10}{x} > 0$ : la satisfaction augmente toujours. Mais $S'(100) = 0{,}1$ et $S'(1\,000) = 0{,}01$ : un euro de plus compte 10 fois moins pour le client à 1 000 €.`,
        r`C'est $S'$ qui diminue, pas $S$. Comme $S'(x) > 0$, la satisfaction augmente, seulement de plus en plus lentement.`,
        r`$S'(x)$ se rapproche de 0 sans jamais s'annuler, et $\lim_{x \to +\infty} \ln(x) = +\infty$ : pas de maximum, la satisfaction monte sans fin, de plus en plus lentement.`] },
    { id: 'ixl17', notion: 'derivees', enonce: r`Le chiffre d'affaires vaut $\text{CA}(t) = p(t) \times q(t)$. Le prix croît au taux continu de 2 % par an ($\dfrac{p'}{p} = 0{,}02$) et les volumes au taux continu de 5 % ($\dfrac{q'}{q} = 0{,}05$). Comme $\ln(\text{CA}) = \ln p + \ln q$, le taux de croissance continu du CA est :`,
      choix: [r`10 % par an, car on multiplie les deux taux`, r`7 % par an, car $\dfrac{\text{CA}'}{\text{CA}} = \dfrac{p'}{p} + \dfrac{q'}{q}$`, r`5 % par an, car seul le volume vendu fait croître l'entreprise`], bonne: 1,
      pourquoi: [r`Ce sont les facteurs qui se multiplient ($e^{0{,}02} \times e^{0{,}05} = e^{0{,}07}$), donc les taux continus qui s'additionnent. Multiplier 2 par 5 n'a pas de sens ici.`,
        r`En dérivant : $\big(\ln \text{CA}\big)' = \big(\ln p\big)' + \big(\ln q\big)' = \dfrac{p'}{p} + \dfrac{q'}{q} = 0{,}02 + 0{,}05 = 0{,}07$, soit 7 % par an en continu.`,
        r`La hausse du prix fait aussi croître le CA : chaque unité vendue rapporte plus. Elle s'ajoute aux 5 % des volumes.`] },
    { id: 'ixl18', notion: 'exponentielle', visuel: ivCourbe([0, 20], [0, 21000], [{ f: t => 5000 + 15000 * Math.exp(-0.3 * t), nom: 'V(t)', nomEn: .96 }, { f: () => 5000, pointille: true, nom: 'y = 5 000', nomEn: .25, nomDessous: true }], { axes: ['t (années)', 'V (€)'] }),
      enonce: r`La valeur d'un équipement est $V(t) = 5\,000 + 15\,000\,e^{-0{,}3t}$ euros après $t$ années. Que représente la droite $y = 5\,000$, dont la courbe se rapproche ?`,
      choix: [r`la valeur atteinte vers $t = 15$ ; ensuite, l'équipement ne perd plus de valeur`, r`une valeur plancher : l'équipement s'en rapproche sans jamais descendre jusqu'à 5 000 €`, r`la perte de valeur de l'équipement chaque année, qui reste de 5 000 € par an`], bonne: 1,
      pourquoi: [r`Vers $t = 15$, la courbe semble toucher la droite, mais $V(15) = 5\,000 + 15\,000\,e^{-4{,}5} \approx 5\,167$ € : elle continue de baisser, de plus en plus lentement.`,
        r`$e^{-0{,}3t} > 0$ et tend vers 0 : $V(t) > 5\,000$ pour tout $t$, et $V(t)$ se rapproche de 5 000 €. C'est une valeur résiduelle (la revente des pièces, par exemple).`,
        r`La perte annuelle n'est pas constante : elle diminue avec le temps. 5 000 € est le niveau vers lequel tend la valeur, pas une perte.`] },
    { id: 'ixl19', notion: 'exponentielle', enonce: r`Une plateforme constate que la part de ses abonnés d'origine encore inscrits après $t$ mois est $0{,}9^{\,t}$. Interprétation :`,
      choix: [r`chaque mois, 10 % des abonnés encore présents partent ; la part restante tend vers 0 sans jamais l'atteindre`, r`chaque mois, 10 % des abonnés d'origine partent : il n'en reste plus aucun au bout de 10 mois`, r`chaque mois, 90 % des abonnés partent`], bonne: 0,
      pourquoi: [r`Multiplier par 0,9 chaque mois, c'est garder 90 % de ceux qui restent. Comme $0 < 0{,}9 < 1$, $0{,}9^{\,t}$ décroît vers 0 sans l'atteindre : après 10 mois, il en reste encore $0{,}9^{10} \approx 35$ %.`,
        r`Perdre chaque mois 10 % des abonnés d'origine serait une baisse linéaire ($1 - 0{,}1t$). Ici, on perd 10 % d'un groupe qui rétrécit : $0{,}9^{10} \approx 0{,}35$.`,
        r`0,9 est la part qui <b>reste</b> chaque mois, pas celle qui part : 90 % restent, 10 % partent.`] },
    { id: 'ixl20', notion: 'exponentielle', enonce: r`Un capital vaut $A(t) = 1\,000\,e^{0{,}05t}$ euros. Un collègue le réécrit $A(t) = 1\,000 \times 1{,}0513^{\,t}$. Qu'en penser ?`,
      choix: [r`c'est faux : il fallait écrire $1\,000 \times 1{,}05^{\,t}$, puisque le taux est 5 %`, r`c'est faux : la première écriture est continue et la seconde annuelle, donc la seconde rapporte moins`, r`c'est juste, aux arrondis près : $e^{0{,}05t} = \left(e^{0{,}05}\right)^{t}$ avec $e^{0{,}05} \approx 1{,}0513$, soit +5,13 % par an`], bonne: 2,
      pourquoi: [r`$1{,}05^{\,t}$ correspond à 5 % <b>annuels</b>, un peu moins que 5 % en continu : au bout d'un an, $1{,}05 < e^{0{,}05} \approx 1{,}0513$.`,
        r`Les deux écritures donnent les mêmes valeurs pour tout $t$, car $(b^{x})^{y} = b^{xy}$ : $\left(e^{0{,}05}\right)^{t} = e^{0{,}05t}$. C'est le même placement.`,
        r`Règle $(b^{x})^{y} = b^{xy}$ (Proposition 4.4) : $e^{0{,}05t} = \left(e^{0{,}05}\right)^{t} \approx 1{,}0513^{\,t}$. Un taux continu de 5 % équivaut à 5,13 % par an.`] },
    { id: 'ixl21', notion: 'logarithme', visuel: ivCourbe([0, 40], [150, 400], [{ f: a => (a > 0 ? 200 + 50 * Math.log(a) : NaN), nom: 'S(a)', nomEn: .96, nomDessous: true }], { axes: ['a (k€ de publicité)', 'ventes'] }),
      enonce: r`Les ventes d'un produit sont modélisées par $S(a) = 200 + 50\ln(a)$, où $a$ est le budget publicitaire en k€. Que se passe-t-il quand on double le budget ?`,
      choix: [r`chaque doublement apporte le même gain, environ 35 ventes : la publicité rapporte de moins en moins par euro`, r`chaque k€ supplémentaire apporte 50 ventes de plus, quel que soit le budget de départ`, r`doubler le budget double les ventes, puisque les ventes augmentent avec le budget`], bonne: 0,
      pourquoi: [r`$S(2a) - S(a) = 50\ln(2a) - 50\ln(a) = 50\ln 2 \approx 35$ : le même gain à chaque doublement, quel que soit $a$. Il faut donc dépenser toujours plus pour gagner autant.`,
        r`50 multiplie $\ln(a)$, pas $a$ : le gain par k€ est $S'(a) = \dfrac{50}{a}$, qui diminue (5 ventes par k€ à 10 k€, 1,25 à 40 k€).`,
        r`$S(20) = 200 + 50\ln 20 \approx 350$ et $S(40) \approx 384$ : doubler le budget n'ajoute qu'environ 35 ventes.`] },
    { id: 'ixl22', notion: 'logarithme', enonce: r`Avec le même modèle $S(a) = 200 + 50\ln(a)$ ($a$ en k€ de publicité), que se passe-t-il pour un budget très faible ?`,
      choix: [r`les ventes se rapprochent de 200, le niveau de base sans aucune publicité`, r`les ventes deviennent négatives dès que $a < e^{-4} \approx 0{,}018$ k€ : le modèle n'a plus de sens`, r`les ventes sont nulles pour un budget de 1 k€, puisque $\ln(1) = 0$`], bonne: 1,
      pourquoi: [r`Quand $a$ tend vers 0, $\ln(a)$ tend vers $-\infty$ (et non vers 0) : $S(a)$ plonge. 200 est la valeur pour $a = 1$ k€, pas sans publicité.`,
        r`$S(a) < 0 \iff \ln(a) < -4 \iff a < e^{-4} \approx 0{,}018$ (18 €). Des ventes négatives n'ont pas de sens : le modèle ne vaut que pour des budgets raisonnables, et $\ln(0)$ n'existe pas.`,
        r`$\ln(1) = 0$ annule le terme en $\ln$, pas les ventes : $S(1) = 200 + 0 = 200$.`] },
    { id: 'ixl23', notion: 'croissance', visuel: ivCourbe([0, 10], [0, 110], [{ f: t => 1.5 ** t, nom: 'A : 1,5ᵗ', nomEn: .96 }, { f: t => t * t, nom: 'B : t²', nomEn: .8 }], { axes: ['t (années)', 'clients (milliers)'] }),
      enonce: r`Deux modèles prévoient le nombre de clients (en milliers) : A, $1{,}5^{\,t}$, et B, $t^2$. Entre $t \approx 1{,}3$ et $t = 10$, B est au-dessus. Le directeur conclut que le modèle B prévoira toujours plus de clients. Qu'en penser ?`,
      choix: [r`il a raison : sur tout le graphique, la courbe de B reste nettement au-dessus de celle de A`, r`il se trompe, mais seulement parce que $t^2$ finit par ralentir et s'aplatir`, r`il se trompe : une exponentielle de base supérieure à 1 finit toujours par dépasser une puissance ; A passe devant vers $t \approx 12{,}4$`], bonne: 2,
      pourquoi: [r`Sur 10 ans, oui, mais l'écart se resserre déjà vers la fin (environ 43 000 clients d'avance vers $t = 9{,}5$, 42 300 en $t = 10$). Et $1{,}5^{\,t}$ est multiplié par 1,5 chaque année, alors que $t^2$ grandit de moins en moins vite en proportion : pour $t = 20$, A prévoit environ 3 325 milliers de clients, contre 400 pour B.`,
        r`$t^2$ ne ralentit pas : sa pente $2t$ augmente sans cesse. A passe devant parce que l'exponentielle accélère encore plus, pas parce que B s'aplatit.`,
        r`Le cours : $x^{r} \ll b^{\,x}$ pour $b > 1$. Ici, $1{,}5^{\,t} = t^2$ vers $t \approx 12{,}4$, puis A s'envole : $1{,}5^{20} \approx 3\,325$ contre $20^2 = 400$.`] },
    { id: 'ixl24', notion: 'croissance', enonce: r`La population d'une ville augmente de 2 % par an. Pour l'écrire $P(t) = P_0\,e^{kt}$, on prend $k = \ln(1{,}02) \approx 0{,}0198$, et non $k = 0{,}02$. Pourquoi ?`,
      choix: [r`parce qu'il faut $e^{k} = 1{,}02$ pour multiplier la population par 1,02 chaque année ; $e^{0{,}02} \approx 1{,}0202$ est un peu trop`, r`c'est une erreur : en continu, $k$ est toujours égal au taux annuel, ici 0,02`, r`parce que le logarithme sert à convertir un pourcentage en nombre décimal`], bonne: 0,
      pourquoi: [r`$P(t + 1) = e^{k}\,P(t)$ : pour +2 % par an, il faut $e^{k} = 1{,}02$, donc $k = \ln(1{,}02) \approx 0{,}0198$. Le taux continu est un peu plus petit que le taux annuel.`,
        r`$e^{0{,}02} \approx 1{,}0202$ : avec $k = 0{,}02$, la population gagnerait 2,02 % par an. Taux continu et taux annuel sont proches, mais pas égaux.`,
        r`Pour passer de 2 % à 0,02, il suffit de diviser par 100. Le $\ln$ sert ici à trouver l'exposant $k$ tel que $e^{k} = 1{,}02$.`] },
  ],
};
