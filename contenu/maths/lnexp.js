// Chapitre 4 : fonctions puissance, logarithme et exponentielle.
// Source : Cours 4_log_exp, Fiche_Derivees_log_exp, Lab 4 (notations du cours conservées).
import { fr, nb, tirer, entier } from '../../outils.js';
const r = String.raw;

const ln = x => (x > 0 ? Math.log(x) : NaN);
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
          question: { enonce: r`$16^{1/2}$ est égal à :`, choix: ['$8$', '$4$', '$32$'], bonne: 1,
            pourquoi: [r`Tu as divisé 16 par 2. L'exposant $\tfrac12$ est une racine carrée, pas une division par 2.`,
              r`$16^{1/2} = \sqrt{16} = 4$, car $4^2 = 16$.`,
              r`Tu as multiplié 16 par 2. L'exposant $\tfrac12$ est une racine carrée : $\sqrt{16} = 4$.`] } },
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
          question: { enonce: r`$\ln(e^{5})$ est égal à :`, choix: [r`$e^{5}$`, r`$5$`, r`$\ln(5)$`], bonne: 1,
            pourquoi: [r`$\ln$ et l'exponentielle s'annulent l'une l'autre : il ne reste que la puissance, soit 5.`,
              r`$\ln(e^5)$ est la puissance à laquelle élever $e$ pour obtenir $e^5$ : c'est 5.`,
              r`Le $e$ n'a pas disparu tout seul : $\ln(e^5)$ demande « $e$ puissance combien donne $e^5$ ? ». Réponse : 5.`] } },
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
          question: { enonce: r`Pour $a > 0$ et $b > 0$, $\ln(ab)$ est égal à :`, choix: [r`$\ln(a) + \ln(b)$`, r`$\ln(a)\,\ln(b)$`, r`$\ln(a) - \ln(b)$`], bonne: 0,
            pourquoi: [r`Le logarithme transforme un produit en somme.`,
              r`Le produit est à l'intérieur du logarithme, il ressort en <b>somme</b> : $\ln(ab) = \ln(a) + \ln(b)$.`,
              r`La différence correspond au quotient : $\ln(a) - \ln(b) = \ln(a/b)$. Pour un produit, c'est une somme.`] } },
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
          question: { enonce: r`$e^{\ln(12)}$ est égal à :`, choix: [r`$12$`, r`$\ln(12)$`, r`$e^{12}$`], bonne: 0,
            pourquoi: [r`exp et ln sont réciproques : $e^{\ln(x)} = x$.`,
              r`Le logarithme ne reste pas : exp le défait entièrement, $e^{\ln(12)} = 12$.`,
              r`C'est l'inverse : exp défait le ln, il ne reste que 12.`] } },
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
          question: { enonce: r`L'équation $e^{2x} = 5$ a pour solution :`, choix: [r`$x = \dfrac{\ln(5)}{2}$`, r`$x = \ln(5) - 2$`, r`$x = \dfrac{5}{2}$`], bonne: 0,
            pourquoi: [r`On prend le logarithme : $2x = \ln(5)$, puis on divise par 2.`,
              r`Après le logarithme on obtient $2x = \ln(5)$. Le 2 <b>multiplie</b> $x$ : on divise par 2, on ne soustrait pas.`,
              r`Il manque le logarithme. On ne peut pas « faire tomber » l'exponentielle : $e^{2x} = 5$ donne $2x = \ln(5)$.`] } },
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
          question: { enonce: r`La dérivée de $f(x) = e^{2x}$ est :`, choix: [r`$f'(x) = 2\,e^{2x}$`, r`$f'(x) = e^{2x}$`, r`$f'(x) = 2x\,e^{2x-1}$`], bonne: 0,
            pourquoi: [r`$u = 2x$, $u' = 2$, donc $(e^{u})' = u'\,e^{u} = 2\,e^{2x}$.`,
              r`Il manque la dérivée de l'exposant : $u = 2x$ donne $u' = 2$, à mettre devant.`,
              r`C'est la règle des puissances $x^n$, qui ne s'applique pas ici : la variable est en exposant. L'exponentielle se recopie, multipliée par $u' = 2$.`] } },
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
          question: { enonce: r`Si une quantité est multipliée chaque année par 1,05, alors elle suit :`, choix: ['une croissance linéaire', 'une croissance exponentielle', 'une croissance constante'], bonne: 1,
            pourquoi: [r`Linéaire, ce serait <b>ajouter</b> la même quantité chaque année. Ici on <b>multiplie</b> : $Q_0 \times 1{,}05^{\,t}$.`,
              r`Multiplier par un même facteur à chaque période donne $Q_0 \times 1{,}05^{\,t}$ : la variable est en exposant.`,
              r`La quantité change chaque année, et de plus en plus vite : $Q_0 \times 1{,}05^{\,t}$ est une exponentielle.`] } },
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
    { id: 'p1', notion: 'puissances', enonce: r`$27^{1/3}$ est égal à :`, choix: ['$9$', '$3$', '$81$'], bonne: 1,
      pourquoi: [r`Tu as divisé 27 par 3. L'exposant $\tfrac13$ est une racine cubique.`, r`$3^3 = 27$, donc $27^{1/3} = 3$.`, r`Tu as multiplié par 3. L'exposant $\tfrac13$ est une racine cubique : $27^{1/3} = 3$.`] },
    { id: 'p2', notion: 'puissances', enonce: r`Pour $x > 0$, $x^{1/2} \times x^{3/2}$ est égal à :`, choix: [r`$x^{2}$`, r`$x^{3/4}$`, r`$x^{3}$`], bonne: 0,
      pourquoi: [r`On additionne les exposants : $\tfrac12 + \tfrac32 = 2$.`, r`Tu as multiplié les exposants. Dans un produit de puissances, on les <b>additionne</b>.`, r`$\tfrac12 + \tfrac32 = \tfrac42 = 2$, pas 3.`] },
    { id: 'p3', notion: 'puissances', enonce: r`$100^{-1/2}$ est égal à :`, choix: [r`$\dfrac{1}{10}$`, r`$-10$`, r`$-50$`], bonne: 0,
      pourquoi: [r`$100^{-1/2} = \dfrac{1}{100^{1/2}} = \dfrac{1}{\sqrt{100}} = \dfrac{1}{10}$.`, r`Un exposant négatif ne rend pas le résultat négatif : il fait passer au dénominateur.`, r`L'exposant ne se multiplie pas avec le nombre. $-\tfrac12$ signifie « inverse de la racine carrée ».`] },
    { id: 'p4', notion: 'puissances', enonce: r`La fonction $f(x) = x^{1/2}$ est définie sur :`, choix: [r`$\mathbb{R}$`, r`$[0\,;+\infty[$`, r`$]0\,;+\infty[$`], bonne: 1,
      pourquoi: [r`$x^{1/2} = \sqrt{x}$ : on ne peut pas prendre la racine carrée d'un nombre négatif.`, r`$x^{1/2} = \sqrt{x}$, définie pour $x \ge 0$, zéro compris.`, r`Zéro est autorisé : $\sqrt{0} = 0$. On n'exclut 0 que si l'exposant est négatif.`] },
    { id: 'p5', notion: 'puissances', enonce: r`La fonction $f(x) = x^{2/3}$ est définie sur :`, choix: [r`$\mathbb{R}$`, r`$[0\,;+\infty[$`, r`$]0\,;+\infty[$`], bonne: 0,
      pourquoi: [r`Le dénominateur de l'exposant est 3, impair : la racine cubique existe pour tout réel, donc $D_f = \mathbb{R}$.`, r`Ce serait le cas avec un dénominateur <b>pair</b>, comme $x^{1/2}$. Ici le dénominateur est 3, impair : les nombres négatifs conviennent aussi.`, r`On n'exclut 0 que si l'exposant est négatif. Et le dénominateur 3 est impair : tout réel convient.`] },
    { id: 'p6', notion: 'puissances', enonce: r`La fonction $h(x) = x^{-1/2}$ est définie sur :`, choix: [r`$]0\,;+\infty[$`, r`$[0\,;+\infty[$`, r`$\mathbb{R}$`], bonne: 0,
      pourquoi: [r`$x^{-1/2} = \dfrac{1}{\sqrt{x}}$ : il faut $x \ge 0$ pour la racine et $x \neq 0$ pour diviser.`, r`En 0 on diviserait par $\sqrt{0} = 0$ : l'exposant négatif exclut 0.`, r`Le dénominateur de l'exposant est 2, pair : la racine carrée d'un nombre négatif n'existe pas.`] },
    { id: 'pg1', notion: 'puissances', gen: () => {
      const a = entier(2, 5), b = entier(2, 4);
      if (a * b === a + b) return ({ enonce: r`Pour $x > 0$, $(x^{3})^{4}$ est égal à :`, choix: [r`$x^{12}$`, r`$x^{7}$`, r`$x^{81}$`], bonne: 0,
        pourquoi: [r`Puissance d'une puissance : on multiplie, $3 \times 4 = 12$.`, r`Tu as additionné les exposants. Pour une puissance de puissance, on les multiplie.`, r`Tu as calculé $3^4$. On multiplie simplement les exposants : $3 \times 4$.`] });
      return { enonce: r`Pour $x > 0$, $(x^{${a}})^{${b}}$ est égal à :`, choix: [r`$x^{${a * b}}$`, r`$x^{${a + b}}$`, r`$x^{${a ** b}}$`], bonne: 0,
        pourquoi: [r`Puissance d'une puissance : on multiplie les exposants, $${a} \times ${b} = ${a * b}$.`, r`Tu as additionné les exposants. On les additionne pour un <b>produit</b> $x^{${a}} \times x^{${b}}$ ; pour une puissance de puissance, on les multiplie.`, r`Tu as calculé $${a}^{${b}}$. On multiplie simplement les exposants : $${a} \times ${b} = ${a * b}$.`] };
    } },
    { id: 'pg2', notion: 'puissances', gen: () => {
      const [n, p, q, bon, d1, d2] = tirer([[8, 2, 3, 4, 16, 6], [16, 3, 4, 8, 12, 64], [27, 2, 3, 9, 18, 6], [64, 2, 3, 16, 32, 8], [32, 3, 5, 8, 6, 96], [81, 3, 4, 27, 9, 243], [125, 2, 3, 25, 5, 10]]);
      return { enonce: r`$${n}^{${p}/${q}}$ est égal à :`, choix: [`$${bon}$`, `$${d1}$`, `$${d2}$`], bonne: 0,
        pourquoi: [r`$${n}^{1/${q}} = ${Math.round(n ** (1 / q))}$, puis on élève à la puissance ${p} : $${Math.round(n ** (1 / q))}^{${p}} = ${bon}$.`,
          r`Ce n'est pas le bon calcul. On prend d'abord la racine ${q}-ième de ${n}, soit ${Math.round(n ** (1 / q))}, puis on l'élève à la puissance ${p}.`,
          r`Ce n'est pas le bon calcul. On prend d'abord la racine ${q}-ième de ${n}, soit ${Math.round(n ** (1 / q))}, puis on l'élève à la puissance ${p}.`],
        correction: [[r`Le dénominateur de l'exposant est une racine.`, r`${n}^{1/${q}} = ${Math.round(n ** (1 / q))}`], [r`Le numérateur est une puissance.`, r`${n}^{${p}/${q}} = ${Math.round(n ** (1 / q))}^{${p}} = ${bon}`]] };
    } },
    { id: 'pg3', notion: 'puissances', gen: () => {
      let a, b; do { a = entier(2, 7); b = entier(2, 7); } while (a * b === a + b);
      return { enonce: r`Pour $x > 0$, $x^{${a}} \times x^{${b}}$ est égal à :`, choix: [r`$x^{${a + b}}$`, r`$x^{${a * b}}$`, r`$2x^{${a + b}}$`], bonne: 0,
        pourquoi: [r`Produit de puissances du même nombre : on additionne, $${a} + ${b} = ${a + b}$.`, r`Tu as multiplié les exposants : c'est la règle de $(x^{${a}})^{${b}}$. Pour un produit, on les additionne.`, r`Il n'y a aucun 2 à ajouter : $x^{${a}} \times x^{${b}}$, c'est $x$ multiplié ${a + b} fois par lui-même.`] };
    } },

    { id: 'p7', notion: 'puissances', enonce: r`Pour $x > 0$, $\sqrt[3]{x^{2}}$ s'écrit aussi :`, choix: [r`$x^{2/3}$`, r`$x^{3/2}$`, r`$x^{6}$`], bonne: 0,
      pourquoi: [r`La racine cubique est l'exposant $\tfrac13$ : $(x^{2})^{1/3} = x^{2/3}$.`, r`La fraction est inversée : l'indice de la racine (3) va au <b>dénominateur</b> de l'exposant.`, r`Tu as multiplié 2 par 3. Une racine cubique est un exposant $\tfrac13$ : on multiplie 2 par $\tfrac13$.`] },
    { id: 'p8', notion: 'puissances', enonce: r`Pour $x > 0$, $\dfrac{1}{x^{4}}$ s'écrit aussi :`, choix: [r`$x^{-4}$`, r`$x^{1/4}$`, r`$-x^{4}$`], bonne: 0,
      pourquoi: [r`Passer au dénominateur change le signe de l'exposant.`, r`$x^{1/4}$ est la racine quatrième de $x$. L'inverse se note avec un exposant <b>négatif</b>.`, r`Le signe moins va dans l'exposant, pas devant : $-x^{4}$ est un nombre négatif, alors que $\dfrac{1}{x^{4}}$ est positif.`] },
    { id: 'pg4', notion: 'puissances', gen: () => {
      let a, b; do { a = entier(3, 7); b = entier(2, 6); } while (a === b);
      return { enonce: r`Pour $x > 0$, $x^{${a}} \times x^{-${b}}$ est égal à :`, choix: [r`$x^{${a - b}}$`, r`$x^{${a + b}}$`, r`$x^{-${a * b}}$`], bonne: 0,
        pourquoi: [r`On additionne les exposants en gardant leur signe : $${a} + (-${b}) = ${a - b}$.`, r`Tu as oublié le signe moins du second exposant : $${a} + (-${b}) = ${a - b}$, pas ${a + b}.`, r`Tu as multiplié les exposants. Pour un produit de puissances du même nombre, on les <b>additionne</b>.`] };
    } },

    // Le logarithme
    { id: 'l1', notion: 'logarithme', source: 'prof', num: 401, enonce: r`La fonction $\ln$ est définie sur :`, choix: [r`$\mathbb{R}$`, r`$]0\,;+\infty[$`, r`$[0\,;+\infty[$`], bonne: 1,
      pourquoi: [r`$\ln(x)$ n'existe pas pour $x \le 0$ : aucune puissance de $e$ ne donne un nombre négatif ou nul.`, r`Il faut $x$ strictement positif.`, r`Zéro est exclu : $\ln(0)$ n'existe pas, car $e^y$ ne vaut jamais 0.`] },
    { id: 'l2', notion: 'logarithme', source: 'prof', num: 402, enonce: r`$\ln(e^{5})$ est égal à :`, choix: [r`$e^{5}$`, r`$5$`, r`$\ln(5)$`], bonne: 1,
      pourquoi: [r`ln défait l'exponentielle : il ne reste que la puissance, 5.`, r`$\ln(e^{k}) = k$.`, r`$\ln(e^5)$ demande « $e$ puissance combien donne $e^5$ ? ». Réponse : 5.`] },
    { id: 'l3', notion: 'logarithme', enonce: r`$\ln(1)$ est égal à :`, choix: ['$0$', '$1$', '$e$'], bonne: 0,
      pourquoi: [r`$e^0 = 1$, donc $\ln(1) = 0$.`, r`C'est $\ln(e)$ qui vaut 1. Pour obtenir 1, il faut élever $e$ à la puissance 0.`, r`$\ln(1)$ est la puissance qui donne 1 : c'est 0.`] },
    { id: 'l4', notion: 'logarithme', enonce: r`Si $0 < x < 1$, alors $\ln(x)$ est :`, choix: ['strictement négatif', 'strictement positif', 'non défini'], bonne: 0,
      pourquoi: [r`$\ln$ est croissante et $\ln(1) = 0$ : avant 1, elle est négative.`, r`$\ln(x)$ n'est positif qu'à partir de $x > 1$.`, r`$\ln$ est définie pour tout $x > 0$, donc aussi entre 0 et 1. Elle y est négative.`] },
    { id: 'l5', notion: 'logarithme', enonce: r`$\log_2(8)$ est égal à :`, choix: ['$3$', '$4$', '$16$'], bonne: 0,
      pourquoi: [r`$2^3 = 8$.`, r`$2^4 = 16$, pas 8. Et 8 divisé par 2 n'est pas la question posée.`, r`Tu as multiplié. $\log_2(8)$ demande à quelle puissance élever 2 pour obtenir 8.`] },
    { id: 'l6', notion: 'logarithme', enonce: r`Quand $x$ tend vers $0$ par valeurs positives, $\ln(x)$ tend vers :`, choix: [r`$-\infty$`, r`$0$`, r`$+\infty$`], bonne: 0,
      pourquoi: [r`La courbe plonge le long de l'axe vertical.`, r`C'est $\ln(1)$ qui vaut 0. Près de 0, la courbe plonge vers $-\infty$.`, r`$+\infty$ est la limite quand $x$ tend vers $+\infty$.`] },
    { id: 'lg1', notion: 'logarithme', gen: () => {
      const k = tirer([-4, -3, -2, 2, 3, 4, 6, 7, 8, 9]);
      return { enonce: r`$\ln(e^{${k}})$ est égal à :`, choix: [`$${k}$`, r`$e^{${k}}$`, r`$${k}\,e$`], bonne: 0,
        pourquoi: [r`$\ln(e^{k}) = k$ : le logarithme redonne la puissance.`, r`ln défait l'exponentielle, il ne reste que l'exposant ${k}.`, r`Le $e$ disparaît complètement : $\ln(e^{${k}})$ est la puissance à laquelle élever $e$ pour obtenir $e^{${k}}$.`] };
    } },
    { id: 'lg2', notion: 'logarithme', gen: () => {
      let b, k; do { b = tirer([2, 3, 5, 10]); k = entier(2, 4); } while (new Set([k, b ** k / b, b * k]).size < 3 || b ** k > 1000);
      const N = b ** k;
      return { enonce: r`$\log_{${b}}(${fr(N)})$ est égal à :`, choix: [`$${k}$`, `$${fr(N / b)}$`, `$${b * k}$`], bonne: 0,
        pourquoi: [r`$${b}^{${k}} = ${fr(N)}$.`, r`Tu as divisé ${nb(N)} par ${b}. Le logarithme demande à quelle <b>puissance</b> élever ${b} pour obtenir ${nb(N)}.`, r`On cherche l'exposant $y$ tel que $${b}^{y} = ${fr(N)}$ : c'est ${k}.`] };
    } },

    // Propriétés
    { id: 'q1', notion: 'proprietes', source: 'prof', num: 403, enonce: r`Pour $a > 0$ et $b > 0$, $\ln(ab)$ est égal à :`, choix: [r`$\ln(a) + \ln(b)$`, r`$\ln(a)\,\ln(b)$`, r`$\ln(a - b)$`], bonne: 0,
      pourquoi: [r`Le logarithme transforme un produit en somme.`, r`Le produit à l'intérieur ressort en somme, pas en produit.`, r`Aucune formule ne donne $\ln(a - b)$, qui n'existe d'ailleurs que si $a > b$. Le produit $ab$ ressort en <b>somme</b> de logarithmes : $\ln(a) + \ln(b)$.`] },
    { id: 'q2', notion: 'proprietes', enonce: r`Pour $a > 0$ et $b > 0$, $\ln\!\left(\dfrac{a}{b}\right)$ est égal à :`, choix: [r`$\ln(a) - \ln(b)$`, r`$\dfrac{\ln(a)}{\ln(b)}$`, r`$\ln(a - b)$`], bonne: 0,
      pourquoi: [r`Un quotient devient une différence.`, r`$\dfrac{\ln(a)}{\ln(b)}$ est la formule du changement de base, $\log_b(a)$. Le quotient à l'intérieur donne une différence.`, r`C'est l'inverse : la différence est à l'extérieur des logarithmes.`] },
    { id: 'q3', notion: 'proprietes', enonce: r`Pour $x > 0$, $\ln(x^{3})$ est égal à :`, choix: [r`$3\,\ln(x)$`, r`$\big(\ln(x)\big)^{3}$`, r`$\ln(3x)$`], bonne: 0,
      pourquoi: [r`L'exposant descend devant le logarithme.`, r`$(\ln x)^3$ élève le logarithme au cube, ce n'est pas la même chose que le logarithme de $x^3$.`, r`$\ln(3x) = \ln(3) + \ln(x)$. Ici le 3 est un exposant : il descend devant.`] },
    { id: 'q4', notion: 'proprietes', source: 'prof', num: 408, enonce: r`Pour $a > 0$ et $a \neq 1$, le logarithme en base $a$ est donné par :`, choix: [r`$\log_a(x) = \dfrac{\ln(x)}{\ln(a)}$`, r`$\log_a(x) = \ln(x) - \ln(a)$`, r`$\log_a(x) = a\,\ln(x)$`], bonne: 0,
      pourquoi: [r`C'est la formule de changement de base.`, r`$\ln(x) - \ln(a)$ vaut $\ln(x/a)$. Le changement de base est un <b>quotient</b> de logarithmes.`, r`On divise par $\ln(a)$, on ne multiplie pas par $a$.`] },
    { id: 'q5', notion: 'proprietes', enonce: r`Pour $a > 0$ et $b > 0$, $\ln(a + b)$ :`, choix: ['ne se simplifie par aucune formule', r`est égal à $\ln(a) + \ln(b)$`, r`est égal à $\ln(a) \times \ln(b)$`], bonne: 0,
      pourquoi: [r`Le ln transforme les produits, pas les sommes.`, r`$\ln(a) + \ln(b) = \ln(ab)$, pas $\ln(a+b)$. Vérifie : $\ln(2+3) \approx 1{,}61$ mais $\ln(2) + \ln(3) \approx 1{,}79$.`, r`Aucune règle ne donne un produit de logarithmes.`] },
    { id: 'q6', notion: 'proprietes', enonce: r`Pour $x > 0$, $\ln\!\left(\dfrac{1}{x}\right)$ est égal à :`, choix: [r`$-\ln(x)$`, r`$\dfrac{1}{\ln(x)}$`, r`$1 - \ln(x)$`], bonne: 0,
      pourquoi: [r`$\ln(1/x) = \ln(1) - \ln(x) = 0 - \ln(x)$.`, r`L'inverse à l'intérieur ne donne pas l'inverse du logarithme : $\ln(1/x) = \ln(x^{-1}) = -\ln(x)$.`, r`$\ln(1)$ vaut 0, pas 1 : $\ln(1) - \ln(x) = -\ln(x)$.`] },
    { id: 'qg1', notion: 'proprietes', gen: () => {
      let a, b; do { a = entier(2, 9); b = entier(2, 9); } while (a * b === a + b);
      return { enonce: r`$\ln(${a}) + \ln(${b})$ est égal à :`, choix: [r`$\ln(${a * b})$`, r`$\ln(${a + b})$`, r`$\ln(${a}) \times \ln(${b})$`], bonne: 0,
        pourquoi: [r`Une somme de logarithmes est le logarithme du produit : $${a} \times ${b} = ${a * b}$.`, r`Tu as additionné à l'intérieur. La somme de deux ln est le ln du <b>produit</b>.`, r`Une somme ne devient pas un produit de logarithmes.`] };
    } },
    { id: 'qg2', notion: 'proprietes', gen: () => {
      const b = tirer([2, 3]), k = entier(3, b === 2 ? 6 : 4), N = b ** k;
      return { enonce: r`$\ln(${N})$ s'écrit aussi :`, choix: [r`$${k}\,\ln(${b})$`, r`$\big(\ln(${b})\big)^{${k}}$`, r`$${N / b}\,\ln(${b})$`], bonne: 0,
        pourquoi: [r`$${N} = ${b}^{${k}}$, et l'exposant descend devant : $\ln(${b}^{${k}}) = ${k}\,\ln(${b})$.`, r`C'est $\ln(${b})$ élevé à la puissance ${k}, ce qui n'a rien à voir avec $\ln(${b}^{${k}})$.`, r`Tu as écrit $${N} = ${N / b} \times ${b}$ et sorti le facteur ${N / b}. Seul un <b>exposant</b> descend devant le ln : $${N} = ${b}^{${k}}$, donc c'est ${k} qui descend.`],
        correction: [[r`On écrit ${N} comme une puissance de ${b}.`, r`${N} = ${b}^{${k}}`], [r`L'exposant descend devant le logarithme.`, r`\ln(${b}^{${k}}) = ${k}\,\ln(${b})`]] };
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
    { id: 'e3', notion: 'exponentielle', enonce: r`Pour tout réel $x$, le nombre $e^{x}$ est :`, choix: ['strictement positif', 'positif, et nul pour certains $x$', 'de signe quelconque'], bonne: 0,
      pourquoi: [r`L'image de exp est $]0\,;+\infty[$.`, r`$e^{x}$ ne vaut jamais 0 : il s'en approche quand $x \to -\infty$ sans l'atteindre.`, r`Même pour $x$ très négatif, $e^{x}$ reste positif : $e^{-1} \approx 0{,}368$.`] },
    { id: 'e4', notion: 'exponentielle', enonce: r`$e^{0}$ est égal à :`, choix: ['$1$', '$0$', '$e$'], bonne: 0,
      pourquoi: [r`Tout nombre non nul à la puissance 0 vaut 1.`, r`Une exponentielle ne vaut jamais 0. Puissance 0 donne 1.`, r`C'est $e^{1}$ qui vaut $e$.`] },
    { id: 'e5', notion: 'exponentielle', enonce: r`Quand $x$ tend vers $-\infty$, $e^{x}$ tend vers :`, choix: ['$0$', r`$-\infty$`, '$1$'], bonne: 0,
      pourquoi: [r`La courbe se rapproche de l'axe des abscisses.`, r`$e^{x}$ est toujours positif, il ne peut pas tendre vers $-\infty$.`, r`1 est la valeur en $x = 0$. Très loin à gauche, $e^{x}$ devient minuscule.`] },
    { id: 'e6', notion: 'exponentielle', enonce: r`Pour tous réels $a$ et $b$, $e^{a+b}$ est égal à :`, choix: [r`$e^{a}\,e^{b}$`, r`$e^{a} + e^{b}$`, r`$e^{ab}$`], bonne: 0,
      pourquoi: [r`Une somme en exposant donne un produit.`, r`Une somme en exposant ne donne pas une somme : elle donne un produit.`, r`$e^{ab}$ correspond à $(e^{a})^{b}$.`] },
    { id: 'e7', notion: 'exponentielle', enonce: r`L'ensemble des valeurs prises par $e^{x}$ (son image) est :`, choix: [r`$]0\,;+\infty[$`, r`$\mathbb{R}$`, r`$[0\,;+\infty[$`], bonne: 0,
      pourquoi: [r`Tous les réels strictement positifs, et seulement eux.`, r`$\mathbb{R}$ est son domaine de définition, pas son image : $e^{x}$ n'est jamais négatif.`, r`0 n'est jamais atteint.`] },
    { id: 'eg1', notion: 'exponentielle', gen: () => {
      let a, b; do { a = entier(2, 7); b = entier(2, 7); } while (a * b === a + b);
      return { enonce: r`$e^{${a}} \times e^{${b}}$ est égal à :`, choix: [r`$e^{${a + b}}$`, r`$e^{${a * b}}$`, r`$2\,e^{${a + b}}$`], bonne: 0,
        pourquoi: [r`On additionne les exposants : $${a} + ${b} = ${a + b}$.`, r`Tu as multiplié les exposants : c'est la règle de $(e^{${a}})^{${b}}$.`, r`Aucun facteur 2 n'apparaît : on additionne seulement les exposants.`] };
    } },
    { id: 'eg2', notion: 'exponentielle', gen: () => {
      let a, b; do { a = entier(2, 5); b = entier(2, 4); } while (new Set([a * b, a + b, a ** b]).size < 3);
      return { enonce: r`$\big(e^{${a}}\big)^{${b}}$ est égal à :`, choix: [r`$e^{${a * b}}$`, r`$e^{${a + b}}$`, r`$e^{${a ** b}}$`], bonne: 0,
        pourquoi: [r`Puissance de puissance : on multiplie, $${a} \times ${b} = ${a * b}$.`, r`Tu as additionné : c'est la règle du produit $e^{${a}} \times e^{${b}}$.`, r`Tu as calculé $${a}^{${b}}$. On multiplie simplement les deux exposants.`] };
    } },
    { id: 'eg3', notion: 'exponentielle', gen: () => {
      let a, b; do { a = entier(4, 9); b = entier(2, 5); } while (a <= b || a - b === a / b);
      return { enonce: r`$\dfrac{e^{${a}}}{e^{${b}}}$ est égal à :`, choix: [r`$e^{${a - b}}$`, r`$e^{${a}/${b}}$`, r`$e^{${b - a}}$`], bonne: 0,
        pourquoi: [r`Quotient : on soustrait les exposants, $${a} - ${b} = ${a - b}$.`, r`On ne divise pas les exposants, on les soustrait.`, r`Le sens de la soustraction est « haut moins bas » : $${a} - ${b}$.`] };
    } },

    // Équations
    { id: 'eq1', notion: 'equations', enonce: r`L'équation $e^{x} = 1$ a pour solution :`, choix: ['$x = 0$', '$x = 1$', '$x = e$'], bonne: 0,
      pourquoi: [r`$x = \ln(1) = 0$.`, r`$e^{1} = e \approx 2{,}718$, pas 1.`, r`On applique ln : $x = \ln(1) = 0$.`] },
    { id: 'eq2', notion: 'equations', enonce: r`L'équation $\ln(x) = 1$ a pour solution :`, choix: ['$x = e$', '$x = 1$', '$x = 0$'], bonne: 0,
      pourquoi: [r`$x = e^{1} = e$.`, r`$\ln(1) = 0$, pas 1.`, r`$\ln(0)$ n'existe pas. On applique exp : $x = e^1$.`] },
    { id: 'eq3', notion: 'equations', enonce: r`L'inéquation $\ln(x) > 0$ équivaut à :`, choix: ['$x > 1$', '$x > 0$', '$x > e$'], bonne: 0,
      pourquoi: [r`$\ln(1) = 0$ et $\ln$ est croissante.`, r`$x > 0$ est seulement la condition d'existence. Entre 0 et 1, $\ln(x)$ est négatif.`, r`$x > e$ correspond à $\ln(x) > 1$.`] },
    { id: 'eq4', notion: 'equations', enonce: r`L'équation $e^{x} = -3$ :`, choix: ["n'a aucune solution", r`a pour solution $x = \ln(-3)$`, r`a pour solution $x = -\ln(3)$`], bonne: 0,
      pourquoi: [r`Une exponentielle est toujours strictement positive.`, r`$\ln(-3)$ n'existe pas : on ne peut pas prendre le logarithme d'un nombre négatif.`, r`$e^{-\ln(3)} = \dfrac{1}{3}$, qui est positif. Aucun réel ne donne $-3$.`] },
    { id: 'eq5', notion: 'equations', enonce: r`L'inéquation $\ln(x) \le 1$ équivaut à :`, choix: [r`$0 < x \le e$`, r`$x \le e$`, r`$x \le 1$`], bonne: 0,
      pourquoi: [r`$x \le e^{1}$, avec la condition $x > 0$ pour que $\ln(x)$ existe.`, r`Il manque la condition d'existence : $\ln(x)$ n'a de sens que pour $x > 0$.`, r`On applique exp des deux côtés : $x \le e^{1} = e$, pas 1.`] },
    { id: 'eq6', notion: 'equations', enonce: r`L'équation $\ln(x) + \ln(x - 2) = \ln(15)$ a pour ensemble de solutions :`, choix: [r`$\{5\}$`, r`$\{-3\,;5\}$`, r`$\left\{\dfrac{17}{2}\right\}$`], bonne: 0,
      pourquoi: [r`Seul 5 respecte le domaine $x > 2$.`, r`$-3$ est bien racine de $x^2 - 2x - 15 = 0$, mais il est hors du domaine : $\ln(-3)$ n'existe pas.`, r`Tu as écrit $x + (x - 2) = 15$. Une somme de ln est le ln du <b>produit</b> : $x(x-2) = 15$.`],
      correction: [[r`Domaine : $x > 0$ et $x - 2 > 0$.`, r`x > 2`], [r`On regroupe.`, r`\ln\!\big(x(x-2)\big) = \ln(15) \iff x^{2} - 2x - 15 = 0`], [r`On résout.`, r`(x-5)(x+3) = 0 \iff x = 5 \text{ ou } x = -3`], [r`On garde seulement ce qui est dans le domaine.`, r`x = 5`]] },
    { id: 'eqg1', notion: 'equations', gen: () => {
      const a = entier(2, 5), k = tirer([3, 5, 7, 10, 20]);
      return { enonce: r`L'équation $e^{${a}x} = ${k}$ a pour solution :`, choix: [r`$x = \dfrac{\ln(${k})}{${a}}$`, r`$x = \ln(${k}) - ${a}$`, r`$x = \dfrac{${k}}{${a}}$`], bonne: 0,
        pourquoi: [r`$${a}x = \ln(${k})$, puis on divise par ${a}.`, r`Le ${a} multiplie $x$ : on divise par ${a}, on ne soustrait pas.`, r`Il manque le logarithme : $e^{${a}x} = ${k}$ donne $${a}x = \ln(${k})$.`],
        correction: [[r`On prend le logarithme des deux côtés.`, r`${a}x = \ln(${k})`], [r`On divise par ${a}.`, r`x = \dfrac{\ln(${k})}{${a}} \approx ${fr(Math.log(k) / a, 2)}`]] };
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
      const k = entier(2, 6);
      return { enonce: r`L'équation $\ln(x) = ${k}$ a pour solution :`, choix: [r`$x = e^{${k}}$`, r`$x = \ln(${k})$`, r`$x = ${k}\,e$`], bonne: 0,
        pourquoi: [r`On applique exp des deux côtés.`, r`On ne reprend pas le logarithme : pour défaire un ln, on applique exp.`, r`$${k}\,e$ est ${k} fois $e$. Ici ${k} est une <b>puissance</b> : $x = e^{${k}}$.`] };
    } },

    // Dérivées
    { id: 'd1', notion: 'derivees', enonce: r`La dérivée de $f(x) = e^{x}$ est :`, choix: [r`$f'(x) = e^{x}$`, r`$f'(x) = x\,e^{x-1}$`, r`$f'(x) = \dfrac{1}{x}$`], bonne: 0,
      pourquoi: [r`L'exponentielle est sa propre dérivée.`, r`C'est la règle des puissances $x^n$, qui ne s'applique pas quand la variable est en exposant.`, r`$\dfrac{1}{x}$ est la dérivée de $\ln(x)$.`] },
    { id: 'd2', notion: 'derivees', enonce: r`Pour $x > 0$, la dérivée de $f(x) = \ln(x)$ est :`, choix: [r`$f'(x) = \dfrac{1}{x}$`, r`$f'(x) = e^{x}$`, r`$f'(x) = \dfrac{1}{\ln(x)}$`], bonne: 0,
      pourquoi: [r`À connaître par cœur.`, r`$e^{x}$ est la dérivée de $e^{x}$, pas de $\ln(x)$.`, r`La dérivée de $\ln(x)$ est l'inverse de $x$, pas l'inverse de $\ln(x)$.`] },
    { id: 'd3', notion: 'derivees', enonce: r`La dérivée de $N(t) = 5\,000\,e^{0{,}25t}$ est :`, choix: [r`$N'(t) = 1\,250\,e^{0{,}25t}$`, r`$N'(t) = 5\,000\,e^{0{,}25t}$`, r`$N'(t) = 1\,250\,t\,e^{0{,}25t-1}$`], bonne: 0,
      pourquoi: [r`$5\,000 \times 0{,}25 = 1\,250$, et l'exponentielle se recopie.`, r`Il manque la dérivée de l'exposant : $u = 0{,}25t$ donne $u' = 0{,}25$.`, r`La règle des puissances ne s'applique pas ici. L'exponentielle se recopie, multipliée par $u' = 0{,}25$.`] },
    { id: 'd4', notion: 'derivees', enonce: r`Si $N'(t) = 0{,}25\,N(t)$ pour tout $t$, cela signifie que :`, choix: ['la vitesse de croissance est proportionnelle à la taille actuelle', 'N augmente de 0,25 unité par an', 'N est constante'], bonne: 0,
      pourquoi: [r`Plus $N$ est grand, plus il grandit vite : c'est une croissance exponentielle.`, r`Une hausse fixe par an donnerait $N'(t) = 0{,}25$, une constante. Ici la dérivée dépend de $N(t)$.`, r`Une fonction constante a une dérivée nulle.`] },
    { id: 'dg1', notion: 'derivees', gen: () => {
      const a = tirer([2, 3, 4, 5, 6, 7, 8, 9]);
      return { enonce: r`La dérivée de $f(x) = e^{${a}x}$ est :`, choix: [r`$f'(x) = ${a}\,e^{${a}x}$`, r`$f'(x) = e^{${a}x}$`, r`$f'(x) = ${a}x\,e^{${a}x-1}$`], bonne: 0,
        pourquoi: [r`$u = ${a}x$, $u' = ${a}$, donc $(e^{u})' = ${a}\,e^{${a}x}$.`, r`Il manque la dérivée de l'exposant, $u' = ${a}$, à mettre devant.`, r`C'est la règle des puissances, qui ne s'applique pas à une exponentielle.`] };
    } },
    { id: 'dg2', notion: 'derivees', gen: () => {
      const C = tirer([200, 500, 1000, 4000]), k = tirer([.02, .05, .1, .25, .4]), kd = fr(k);
      return { enonce: r`La dérivée de $f(t) = ${fr(C)}\,e^{${kd}\,t}$ est :`, choix: [r`$f'(t) = ${fr(C * k)}\,e^{${kd}\,t}$`, r`$f'(t) = ${fr(C)}\,e^{${kd}\,t}$`, r`$f'(t) = ${kd}\,e^{${kd}\,t}$`], bonne: 0,
        pourquoi: [r`$${fr(C)} \times ${kd} = ${fr(C * k)}$, et l'exponentielle se recopie.`, r`Il manque la dérivée de l'exposant : il faut multiplier par ${nb(k)}.`, r`La constante ${nb(C)} ne disparaît pas : elle reste en facteur.`],
        correction: [[r`L'exposant est $u = ${kd}\,t$, donc $u' = ${kd}$.`, r`f'(t) = ${fr(C)} \times ${kd}\,e^{${kd}\,t}`], [r`On calcule le produit.`, r`f'(t) = ${fr(C * k)}\,e^{${kd}\,t}`]] };
    } },
    { id: 'dg3', notion: 'derivees', gen: () => {
      const a = entier(2, 6), b = entier(1, 9);
      return { enonce: r`La dérivée de $f(x) = \ln(${a}x + ${b})$ est :`, choix: [r`$f'(x) = \dfrac{${a}}{${a}x + ${b}}$`, r`$f'(x) = \dfrac{1}{${a}x + ${b}}$`, r`$f'(x) = ${a}\,\ln(${a}x + ${b})$`], bonne: 0,
        pourquoi: [r`$u = ${a}x + ${b}$, $u' = ${a}$, donc $\dfrac{u'}{u} = \dfrac{${a}}{${a}x + ${b}}$.`, r`Il manque $u' = ${a}$ au numérateur : $(\ln u)' = \dfrac{u'}{u}$.`, r`Le logarithme ne se recopie pas quand on dérive : $(\ln u)' = \dfrac{u'}{u}$.`] };
    } },
    { id: 'dg4', notion: 'derivees', gen: () => {
      const c = entier(1, 9);
      return { enonce: r`La dérivée de $f(x) = \ln(x^{2} + ${c})$ est :`, choix: [r`$f'(x) = \dfrac{2x}{x^{2} + ${c}}$`, r`$f'(x) = \dfrac{1}{x^{2} + ${c}}$`, r`$f'(x) = \dfrac{1}{2x}$`], bonne: 0,
        pourquoi: [r`$u = x^2 + ${c}$, $u' = 2x$, donc $\dfrac{u'}{u} = \dfrac{2x}{x^2 + ${c}}$.`, r`Il manque $u' = 2x$ au numérateur.`, r`On divise $u'$ par $u$, on ne prend pas l'inverse de $u'$.`] };
    } },

    // Croissance
    { id: 'c1', notion: 'croissance', source: 'prof', num: 407, enonce: r`Si une quantité est multipliée chaque année par 1,05, alors elle suit :`, choix: ['une croissance linéaire', 'une croissance exponentielle', 'une croissance constante'], bonne: 1,
      pourquoi: [r`Linéaire, ce serait ajouter la même quantité chaque année.`, r`$Q_0 \times 1{,}05^{\,t}$ : la variable est en exposant.`, r`La quantité change chaque année, et de plus en plus vite.`] },
    { id: 'c2', notion: 'croissance', source: 'prof', num: 406, enonce: r`À long terme, parmi les trois expressions suivantes, celle qui croît le plus vite est :`, choix: [r`$\ln(x)$`, r`$x^{2}$`, r`$e^{x}$`], bonne: 2,
      pourquoi: [r`C'est la plus lente des trois.`, r`Une puissance dépasse le logarithme, mais l'exponentielle finit toujours par la dépasser.`, r`$\ln(x) \ll x^{r} \ll e^{x}$.`] },
    { id: 'c3', notion: 'croissance', enonce: r`Dans la formule $A(t) = P\,e^{rt}$, la lettre $P$ désigne :`, choix: ['le capital placé au départ', "le taux d'intérêt annuel", 'la valeur du capital après t années'], bonne: 0,
      pourquoi: [r`À $t = 0$, $A(0) = P\,e^0 = P$.`, r`Le taux est $r$.`, r`La valeur après $t$ années est $A(t)$.`] },
    { id: 'c4', notion: 'croissance', enonce: r`Le nombre $2^{\pi}$ est défini par :`, choix: [r`$e^{\pi\ln(2)}$`, r`$\pi\,\ln(2)$`, r`$e^{2\ln(\pi)}$`], bonne: 0,
      pourquoi: [r`$x^{r} = e^{\,r\ln(x)}$ avec $x = 2$ et $r = \pi$.`, r`C'est seulement l'exposant : il faut encore prendre l'exponentielle.`, r`$e^{2\ln(\pi)}$ vaut $\pi^2$ : la base et l'exposant sont inversés.`] },
    { id: 'c5', notion: 'croissance', enonce: r`La demande d'un produit est $D(p) = 1\,000\,p^{-0{,}8}$, où $p > 0$ est le prix. Quand le prix augmente, la demande :`, choix: ['diminue', 'augmente', 'reste constante'], bonne: 0,
      pourquoi: [r`$p^{-0{,}8} = \dfrac{1}{p^{0{,}8}}$ : quand $p$ grandit, le dénominateur grandit et la demande baisse.`, r`L'exposant est négatif : $p^{-0{,}8} = \dfrac{1}{p^{0{,}8}}$, qui diminue quand $p$ augmente.`, r`La demande dépend bien de $p$.`] },
    { id: 'c6', notion: 'croissance', enonce: r`La demande d'un produit est $D(p) = 1\,000\,p^{-0{,}8}$, où $p$ est le prix en euros. $D(10)$ vaut environ :`, choix: ['158,5', '6 309,6', '125'], bonne: 0,
      pourquoi: [r`$10^{-0{,}8} \approx 0{,}1585$, donc $D(10) \approx 1\,000 \times 0{,}1585 = 158{,}5$.`, r`Tu as calculé $1\,000 \times 10^{0{,}8}$ : il manque le signe moins de l'exposant.`, r`Tu as divisé $1\,000$ par $0{,}8 \times 10$. L'exposant ne se multiplie pas avec le nombre : $10^{-0{,}8}$ se calcule avec la touche puissance.`],
      correction: [[r`On remplace $p$ par 10.`, r`D(10) = 1\,000 \times 10^{-0{,}8}`], [r`Calculatrice, touche puissance, avec l'exposant entre parenthèses.`, r`10^{-0{,}8} \approx 0{,}1585`], [r`On multiplie.`, r`D(10) \approx 158{,}5`]] },
    { id: 'c7', notion: 'croissance', enonce: r`Un coût est donné par $C(D) = 80\,D^{0{,}8}$. Quand le volume $D$ double, le coût est multiplié par environ :`, choix: ['1,74', '2', '1,6'], bonne: 0,
      pourquoi: [r`$C(2D) = 2^{0{,}8} \times C(D)$ et $2^{0{,}8} \approx 1{,}74$.`, r`Ce serait vrai si le coût était proportionnel au volume (exposant 1). Avec l'exposant 0,8, le coût grandit moins vite : $2^{0{,}8} \approx 1{,}74$.`, r`Tu as multiplié 2 par 0,8. L'exposant s'applique au facteur : $2^{0{,}8} \approx 1{,}74$.`],
      correction: [[r`On remplace $D$ par $2D$.`, r`C(2D) = 80\,(2D)^{0{,}8} = 2^{0{,}8} \times 80\,D^{0{,}8}`], [r`Calculatrice.`, r`2^{0{,}8} \approx 1{,}74`]] },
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
    { id: 'kq4', notion: 'proprietes', enonce: r`D'après le cours, la formule de changement de base $\log_b(x) = \dfrac{\ln(x)}{\ln(b)}$ permet de :`, choix: [r`calculer n'importe quel logarithme à partir de $\ln$, par exemple à la calculatrice`, r`transformer le logarithme d'un produit en somme`, r`résoudre l'équation $e^{x} = b$`], bonne: 0,
      pourquoi: [r`La calculatrice ne connaît que $\ln$ et $\log$ : pour $\log_2(10)$, on calcule $\dfrac{\ln(10)}{\ln(2)}$.`, r`Ça, c'est la propriété $\log_b(xy) = \log_b(x) + \log_b(y)$. Le changement de base est un <b>quotient</b> de deux logarithmes.`, r`$e^{x} = b$ se résout directement par $x = \ln(b)$, sans changement de base.`] },

    // L'exponentielle
    { id: 'ke1', notion: 'exponentielle', enonce: r`Une fonction exponentielle de base $b$ (avec $b > 0$, $b \neq 1$) est de la forme :`, choix: [r`$f(x) = b^{\,x}$`, r`$f(x) = x^{\,b}$`, r`$f(x) = b\,x$`], bonne: 0,
      pourquoi: [r`Définition 4.4 : la variable est en <b>exposant</b>.`, r`$x^{b}$ est une fonction <b>puissance</b> : la variable est en bas. Ne confonds pas $x^2$ et $2^x$.`, r`$b\,x$ est une fonction linéaire : on multiplie par $b$, on n'élève pas à une puissance.`] },
    { id: 'ke2', notion: 'exponentielle', enonce: r`Le nombre d'Euler $e$ vaut environ :`, choix: ['2,718', '3,142', '1,414'], bonne: 0,
      pourquoi: [r`$e \approx 2{,}71828$ : c'est une constante irrationnelle (Définition 4.5).`, r`3,142 est une valeur approchée de $\pi$.`, r`1,414 est une valeur approchée de $\sqrt{2}$.`] },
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
  ],
};
