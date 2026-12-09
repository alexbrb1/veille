// Chapitre 1 : suites numériques.
// Source : Cours 1_Suites, son corrigé d'exercices, Lab 1, Étude de cas module 1 (notations du cours conservées :
// u_n = u_0 + nr, u_n = q^n u_0, S_n = somme de k = 0 à n, limite notée l, (EC) et (EH)).
import { fr, nb, tirer, entier } from '../../outils.js';
const r = String.raw;

const par = v => (v < 0 ? `(${fr(v)})` : fr(v));                      // nombre négatif entre parenthèses
const sig = v => (v < 0 ? `- ${fr(-v)}` : `+ ${fr(v)}`);              // « + 3 » ou « - 3 » dans une formule
const eq = (v, d = 2) => (Math.abs(v - Number(v.toFixed(d))) < 1e-9 ? '=' : r`\approx`);
const pgcd = (a, b) => (b ? pgcd(b, a % b) : Math.abs(a));
const frac = (a, b) => {                                              // fraction simplifiée en LaTeX
  const g = pgcd(a, b) * (b < 0 ? -1 : 1); a /= g; b /= g;
  return b === 1 ? `${a}` : r`${a < 0 ? '-' : ''}\dfrac{${Math.abs(a)}}{${b}}`;
};
const eur = x => `${(+x.toFixed(2)).toLocaleString('fr-FR', Number.isInteger(+x.toFixed(2)) ? {} : { minimumFractionDigits: 2, maximumFractionDigits: 2 })} €`;   // montant en texte
const un = v => Math.abs(v - 1) < 1e-9;
const sommeGeo = (q, n) => (un(q) ? n + 1 : (1 - q ** (n + 1)) / (1 - q));   // 1 + q + ... + q^n
const devGeo = (q, n) => (n === 0 ? '1' : n === 1 ? `1 + ${q}` : r`1 + ${q} + \cdots + ${q}^{${n}}`);   // 1 + q + ... + q^n, sans terme en trop
const harmonique = n => { let s = 0; for (let k = 1; k <= n; k++) s += 1 / k; return s; };
const alterne = plus => ({ type: 'suite', n: [0, 12], y: [-1.6, 1.6], choisi: 3, u: k => (k % 2 ? -1 : 1), ...plus });
const quotient = plus => ({ type: 'suite', y: [-1, 2], choisi: 2, u: k => (3 * k - 7) / (2 * k + 8), limite: () => 1.5, ...plus });

// Graphiques des questions d'interprétation (ajout du 4 décembre) : on lit les points, aucune valeur de réponse n'est affichée.
const ivSuite = (u, n, y, plus = {}) => ({ type: 'suite', n, y, choisi: n[0], u, ...plus });
const ivPts = (f, n1, etiquette) => Array.from({ length: n1 + 1 }, (_, k) => (etiquette && k === etiquette[0] ? [k, f(k), etiquette[1]] : [k, f(k)]));
const ivArith = ivSuite(k => 2 + 1.5 * k, [0, 8], [0, 16]);
// Nuages de points sans point mobile (complément du 4 décembre) : séries = [[u, nom?], ...], rangs 0 à n1.
const ixNuages = (n1, y, series, plus = {}) => ({ type: 'courbe', x: [-0.5, n1 + 0.5], y, nuages: series.map(([u, nom]) => ({ pts: ivPts(u, n1), ...(nom ? { nom } : {}) })), ...plus });

export default {
  id: 'suites',
  nom: 'Suites',
  quoi: "Faire évoluer une quantité étape par étape : un capital, un nombre d'abonnés.",
  notions: [
    /* ------------------------------------------------------------------ */
    {
      id: 'bases', nom: 'Suites : le vocabulaire',
      etapes: [
        { titre: 'Une suite est une liste de nombres numérotés',
          texte: r`<p class="idee">Une suite, c'est une liste de nombres rangés dans l'ordre. Chaque nombre porte un numéro, son <b>rang</b> $n$.</p>
            <div class="regle">$$(u_n)_{n \in \mathbb{N}} : \quad u_0,\; u_1,\; u_2,\; \dots,\; u_n,\; \dots$$</div>
            <p>Définition du cours : une suite numérique est une <b>fonction de $\mathbb{N}$ dans $\mathbb{R}$</b>. À chaque entier $n$ elle associe un nombre $u_n$, le <b>terme</b> de rang $n$. On part souvent de $u_0$.</p>
            <p>Exemple : je dépose 100 € par mois sur un compte qui contient 2 000 € au départ. Après $n$ mois, le capital est $u_n = 2\,000 + 100n$.</p>
            <p class="note">$u_n$ (sans parenthèses) est un nombre, le terme de rang $n$. $(u_n)$ (avec parenthèses) désigne la suite entière. Fais glisser le point pour lire chaque terme.</p>`,
          visuel: { type: 'suite', n: [0, 12], y: [0, 3600], choisi: 3, axes: ['n (mois)', 'capital (€)'], u: k => 2000 + 100 * k,
            lecture: ({ n, u }) => r`$u_{${n}} = 2\,000 + 100 \times ${n} = ${fr(u)}$ €<small>le capital après ${n} mois</small>` } },
        { titre: 'Deux façons de définir une suite',
          texte: r`<p class="idee">Soit on donne une formule qui calcule directement $u_n$, soit on explique comment passer d'un terme au suivant.</p>
            <ul><li><b>Formule explicite :</b> $u_n$ en fonction de $n$. Exemple : $u_n = 1\,000 \times 1{,}05^{\,n}$. Pour $u_{10}$, tu remplaces $n$ par 10.</li>
            <li><b>Relation de récurrence :</b> un premier terme et une règle qui donne $u_{n+1}$ à partir de $u_n$. Exemple : $u_0 = 1\,000$ et $u_{n+1} = 1{,}05\,u_n$. Pour $u_3$, il faut d'abord $u_1$, puis $u_2$.</li></ul>
            <p>Ces deux écritures décrivent la même suite : un capital de 1 000 € placé à 5 %.</p>
            <div class="piege"><b>Piège.</b> $u_{n+1}$ est le terme <b>suivant</b> $u_n$. Ce n'est pas $u_n + 1$.</div>`,
          lignes: [
            [r`On part du premier terme.`, r`u_0 = 1\,000`],
            [r`On applique la règle une fois.`, r`u_1 = 1{,}05 \times 1\,000 = 1\,050`],
            [r`Encore une fois, à partir de $u_1$.`, r`u_2 = 1{,}05 \times 1\,050 = 1\,102{,}50`],
            [r`Et encore, à partir de $u_2$.`, r`u_3 = 1{,}05 \times 1\,102{,}50 \approx 1\,157{,}63`],
            [r`La formule explicite donne le même résultat d'un seul coup.`, r`u_3 = 1\,000 \times 1{,}05^{3} \approx 1\,157{,}63`],
          ],
          visuel: { type: 'suite', n: [0, 20], y: [0, 2800], choisi: 3, axes: ['n (années)', 'capital (€)'], u: k => 1000 * 1.05 ** k,
            lecture: ({ n, u }) => r`$u_{${n}} = 1\,000 \times 1{,}05^{${n}} ${eq(u)} ${fr(u, 2, true)}$ €` } },
        { titre: 'Croissante, décroissante, monotone',
          texte: r`<p class="idee">Une suite est croissante quand chaque terme est au moins aussi grand que le précédent.</p>
            <div class="regle">$$\text{croissante : } u_n \le u_{n+1} \qquad \text{décroissante : } u_n \ge u_{n+1} \qquad (\forall n \in \mathbb{N})$$</div>
            <p>$\forall n \in \mathbb{N}$ se lit « pour tout entier $n$ ». Avec des inégalités strictes ($<$ ou $>$), on dit <b>strictement</b> croissante ou décroissante. Une suite <b>monotone</b> est croissante ou décroissante : elle ne change jamais de sens.</p>
            <p><b>Méthode :</b> calcule $u_{n+1} - u_n$ et regarde son signe. Positif pour tout $n$ : croissante. Négatif pour tout $n$ : décroissante.</p>
            <ul><li>$u_n = 2\,000 + 100n$ : strictement croissante (on ajoute 100 à chaque étape).</li>
            <li>$x_n = \dfrac{1}{1+n}$ : strictement décroissante.</li>
            <li>$y_n = (-1)^n$ vaut 1, −1, 1, −1… : ni croissante, ni décroissante.</li></ul>`,
          visuel: { type: 'suite', n: [0, 12], y: [0, 1.1], choisi: 1, u: k => 1 / (1 + k),
            lecture: ({ n, u }) => r`$x_{${n}} = \dfrac{1}{1 + ${n}} ${eq(u, 3)} ${fr(u, 3)}$<small>chaque terme est plus petit que le précédent</small>` } },
        { titre: r`Exemple résolu : le sens de variation de $x_n = \dfrac{1}{1+n}$`,
          lignes: [
            [r`On écrit le terme suivant : on remplace $n$ par $n+1$.`, r`x_{n+1} = \dfrac{1}{1 + (n+1)} = \dfrac{1}{n+2}`],
            [r`On forme la différence.`, r`x_{n+1} - x_n = \dfrac{1}{n+2} - \dfrac{1}{n+1}`],
            [r`On met au même dénominateur.`, r`x_{n+1} - x_n = \dfrac{(n+1) - (n+2)}{(n+1)(n+2)} = \dfrac{-1}{(n+1)(n+2)}`],
            [r`Le dénominateur est positif et le numérateur vaut $-1$ : la différence est négative pour tout $n$.`, r`x_{n+1} - x_n < 0`],
            [r`Conclusion : la suite $(x_n)$ est strictement décroissante.`, ''],
          ] },
        { titre: 'Majorée, minorée, bornée',
          texte: r`<p class="idee">Une suite est majorée si ses termes ne dépassent jamais un certain plafond. Elle est minorée s'ils ne descendent jamais sous un certain plancher.</p>
            <div class="regle">$$\text{majorée : } \exists M \in \mathbb{R},\; u_n \le M \qquad \text{minorée : } \exists m \in \mathbb{R},\; u_n \ge m \qquad (\forall n \in \mathbb{N})$$</div>
            <p>$\exists$ se lit « il existe ». Une suite <b>bornée</b> est majorée <b>et</b> minorée : tous ses termes restent entre $m$ et $M$.</p>
            <ul><li>$u_n = \dfrac{1}{1+n}$ : minorée par 0, majorée par 1, donc bornée.</li>
            <li>$u_n = n^2$ : non majorée, donc non bornée.</li>
            <li>$u_n = (-1)^n$ : bornée, car $-1 \le (-1)^n \le 1$.</li></ul>
            <p class="note">Un majorant n'est pas unique : si 1 majore la suite, alors 2 et 10 la majorent aussi.</p>`,
          visuel: alterne({ lecture: ({ n, u }) => r`$(-1)^{${n}} = ${u}$<small>bornée : toujours entre $-1$ et $1$. Mais ni croissante ni décroissante.</small>` }) },
        { titre: 'À toi',
          question: { enonce: r`La suite $u_n = n^{2} - 4n$ est :`, choix: ['ni croissante ni décroissante', r`croissante, car $n^{2}$ l'emporte sur $4n$`, r`décroissante, car $u_1 < u_0$`], bonne: 0,
            pourquoi: [r`$u_0 = 0$, $u_1 = -3$, $u_2 = -4$, $u_3 = -3$ : elle descend, puis remonte.`,
              r`$n^{2}$ l'emporte pour $n$ grand, mais au début la suite descend : $u_1 = -3 < u_0 = 0$. Croissante veut dire « pour <b>tout</b> $n$ ».`,
              r`Deux termes ne suffisent pas : $u_3 = -3 > u_2 = -4$, la suite remonte.`] } },
      ],
      formules: [
        { tex: r`u_n \le u_{n+1} \;\; (\forall n) \qquad u_n \ge u_{n+1} \;\; (\forall n)`, quand: 'Suite croissante, suite décroissante. Monotone : l\'une ou l\'autre.', mots: 'croissante décroissante monotone sens variation' },
        { tex: r`\text{signe de } u_{n+1} - u_n`, quand: 'Méthode pour trouver le sens de variation d\'une suite.', mots: 'sens variation différence méthode' },
        { tex: r`m \le u_n \le M \;\; (\forall n)`, quand: 'Suite bornée : majorée par M et minorée par m.', mots: 'bornée majorée minorée' },
      ],
      cartes: [
        { recto: r`Qu'est-ce qu'une suite numérique ?`, verso: r`Une fonction de $\mathbb{N}$ dans $\mathbb{R}$ : à chaque entier $n$ elle associe un terme $u_n$.` },
        { recto: r`Quand dit-on qu'une suite est monotone ?`, verso: r`Quand elle est croissante ou décroissante : elle ne change jamais de sens.` },
        { recto: r`Comment étudier le sens de variation de $(u_n)$ ?`, verso: r`On étudie le signe de $u_{n+1} - u_n$.` },
        { recto: r`Quand dit-on qu'une suite est bornée ?`, verso: r`Quand elle est majorée <b>et</b> minorée : $m \le u_n \le M$ pour tout $n$.` },
        { recto: r`$(-1)^n$ : monotone ? bornée ?`, verso: r`Bornée (entre $-1$ et $1$), mais ni croissante ni décroissante.` },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'arith', nom: 'Suites arithmétiques',
      etapes: [
        { titre: 'On ajoute toujours le même nombre',
          texte: r`<p class="idee">Dans une suite arithmétique, on passe d'un terme au suivant en <b>ajoutant</b> toujours le même nombre $r$, la <b>raison</b>.</p>
            <div class="regle">$$u_{n+1} = u_n + r \qquad (\forall n \in \mathbb{N})$$</div>
            <p>Avec $u_0 = 3$ et $r = 4$ : 3, 7, 11, 15, 19… La raison peut être négative : avec $r = -2$, on descend de 2 à chaque étape.</p>
            <p class="note">Règle les deux curseurs. Les points restent <b>alignés</b> : $r$ est l'écart entre deux points voisins, $u_0$ la hauteur du premier.</p>`,
          visuel: { type: 'suite', n: [0, 10], y: [-40, 60], choisi: 4, u: (k, p) => p.u0 + k * p.r,
            params: [{ id: 'u0', nom: 'premier terme $u_0$', min: -10, max: 20, pas: 1, val: 3 }, { id: 'r', nom: 'raison $r$', min: -3, max: 4, pas: .5, val: 4 }],
            lecture: ({ n, u, p }) => r`$u_{${n}} = ${fr(p.u0)} + ${n} \times ${par(p.r)} = ${fr(u)}$<small>${p.r > 0 ? `on monte de ${nb(p.r)} à chaque étape : suite strictement croissante` : p.r < 0 ? `on descend de ${nb(-p.r)} à chaque étape : suite strictement décroissante` : 'raison nulle : suite constante'}</small>` } },
        { titre: r`Le terme général : $u_n = u_0 + nr$`,
          texte: r`<p class="idee">Pour aller de $u_0$ à $u_n$, on ajoute $r$ exactement $n$ fois. Inutile de calculer tous les termes un par un.</p>
            <div class="regle">$$u_n = u_0 + nr$$</div>
            <p>Exercice 1 du cours : $u_0 = 3$ et $u_{n+1} = u_n + 4$. Trouver $u_n$ et calculer $u_{20}$.</p>`,
          lignes: [
            [r`On reconnaît la forme $u_{n+1} = u_n + r$ : la suite est arithmétique de raison 4.`, r`r = 4`],
            [r`On applique la formule du terme général.`, r`u_n = u_0 + nr = 3 + 4n`],
            [r`On remplace $n$ par 20.`, r`u_{20} = 3 + 4 \times 20 = 83`],
          ] },
        { titre: 'Sens de variation : le signe de la raison',
          texte: r`<p class="idee">Comme $u_{n+1} - u_n = r$, le signe de la raison donne directement le sens de variation.</p>
            <ul><li>$r > 0$ : strictement croissante.</li><li>$r < 0$ : strictement décroissante.</li><li>$r = 0$ : constante.</li></ul>
            <p>Exercice 1 du Lab : $u_0 = 15$ et $r = -2$.</p>
            <div class="piege"><b>Piège.</b> Quand la suite commence à $u_0$, le 1er terme est $u_0$, le 2e est $u_1$, et le 20e est $u_{19}$.</div>`,
          lignes: [
            [r`On enlève 2 à chaque étape.`, r`u_1 = 15 - 2 = 13 \qquad u_2 = 13 - 2 = 11`],
            [r`Forme explicite.`, r`u_n = 15 - 2n`],
            [r`Terme de rang 5.`, r`u_5 = 15 - 2 \times 5 = 5`],
            [r`Le 20e terme est $u_{19}$, puisqu'on part de $u_0$.`, r`u_{19} = 15 - 2 \times 19 = -23`],
          ],
          visuel: { type: 'suite', n: [0, 20], y: [-30, 20], choisi: 5, u: k => 15 - 2 * k,
            lecture: ({ n, u }) => r`$u_{${n}} = 15 - 2 \times ${n} = ${fr(u)}$<small>c'est le ${n + 1}${n ? 'e' : 'er'} terme de la suite</small>` } },
        { titre: r`Partir d'un autre terme que $u_0$`,
          texte: r`<p class="idee">Entre $u_p$ et $u_n$, il y a $n - p$ étapes : on ajoute $n - p$ fois la raison.</p>
            <div class="regle">$$u_n = u_p + (n - p)\,r \qquad\text{donc}\qquad r = \dfrac{u_n - u_p}{n - p}$$</div>
            <p>C'est la formule à utiliser quand la suite commence à $u_1$, ou quand on connaît deux termes quelconques.</p>
            <p>Exercice 2 du Lab : $u_5 = 17$ et $u_{13} = 29$. Calculer $r$ et $u_0$.</p>`,
          lignes: [
            [r`On écrit la formule entre les rangs 5 et 13.`, r`u_{13} = u_5 + (13 - 5)\,r`],
            [r`On remplace par les valeurs.`, r`29 = 17 + 8r`],
            [r`On isole $r$ : l'écart entre les termes, divisé par l'écart entre les rangs.`, r`r = \dfrac{29 - 17}{8} = \dfrac{12}{8} = 1{,}5`],
            [r`Pour $u_0$, on recule de 5 étapes depuis $u_5$.`, r`u_0 = u_5 - 5r = 17 - 5 \times 1{,}5 = 9{,}5`],
          ] },
        { titre: 'Reconnaître une suite arithmétique',
          texte: r`<p class="idee">Une suite est arithmétique si la différence $u_{n+1} - u_n$ est <b>la même pour tout $n$</b>.</p>
            <p>Pour montrer qu'une suite n'est <b>pas</b> arithmétique, il suffit de trouver deux différences qui ne sont pas égales. Exercice 2 du Lab :</p>
            <div class="piege"><b>Piège.</b> Le « $+\,3$ » de $u_{n+1} = -u_n + 3$ ne suffit pas. Il faut $u_{n+1} = u_n + r$, avec un coefficient <b>1</b> devant $u_n$.</div>`,
          lignes: [
            [r`Suite A : $u_0 = 11$ et $u_{n+1} = -u_n + 3$. On calcule les premiers termes.`, r`u_1 = -11 + 3 = -8 \qquad u_2 = 8 + 3 = 11`],
            [r`On compare les différences.`, r`u_1 - u_0 = -19 \qquad u_2 - u_1 = 19`],
            [r`Elles sont différentes : la suite A n'est pas arithmétique.`, r`-19 \neq 19`],
            [r`Suite B : $u_0 = -3$ et $u_{n+1} = \dfrac{4u_n + 3}{2}$.`, r`u_1 = \dfrac{-12 + 3}{2} = -4{,}5 \qquad u_2 = \dfrac{-18 + 3}{2} = -7{,}5`],
            [r`On compare les différences.`, r`u_1 - u_0 = -1{,}5 \qquad u_2 - u_1 = -3`],
            [r`Elles sont différentes : la suite B n'est pas arithmétique non plus.`, r`-1{,}5 \neq -3`],
          ] },
        { titre: 'Application : épargne régulière et intérêts simples',
          texte: r`<p class="idee">Dès qu'une quantité augmente d'un <b>montant fixe</b> à chaque période, c'est une suite arithmétique.</p>
            <ul><li><b>Épargne :</b> 5 000 € au départ, puis 2 000 € de plus par an. $x_n = 5\,000 + 2\,000n$, donc $x_{10} = 25\,000$ €.</li>
            <li><b>Intérêts simples :</b> les intérêts sont calculés chaque année sur le capital <b>initial</b>. 1 000 € à 5 % rapportent $0{,}05 \times 1\,000 = 50$ € par an : $u_n = 1\,000 + 50n$, donc $u_{10} = 1\,500$ €.</li></ul>
            <p class="note">Change le taux : les intérêts annuels changent, mais ils restent les mêmes d'une année à l'autre. Les points sont alignés.</p>`,
          visuel: { type: 'suite', n: [0, 20], y: [0, 3200], choisi: 10, axes: ['n (années)', 'capital (€)'], u: (k, p) => 1000 + 10 * p.t * k,
            params: [{ id: 't', nom: 'taux', min: 1, max: 10, pas: 1, val: 5, unite: ' %' }],
            lecture: ({ n, u, p }) => r`après ${n} an${n > 1 ? 's' : ''} : $u_{${n}} = 1\,000 + ${fr(10 * p.t)} \times ${n} = ${fr(u)}$ €<small>intérêts simples : ${p.t} % de 1 000 €, soit ${nb(10 * p.t)} € par an, toujours le même montant</small>` } },
        { titre: 'À toi',
          question: { enonce: r`$(u_n)$ est arithmétique avec $u_2 = 1$ et $u_6 = -11$. Alors $u_0$ vaut :`, choix: ['$7$', '$-5$', '$4$'], bonne: 0,
            pourquoi: [r`$r = \dfrac{-11 - 1}{6 - 2} = -3$, puis $u_0 = u_2 - 2r = 1 + 6 = 7$.`,
              r`Tu as ajouté $2r$ au lieu de le retirer : $1 + 2 \times (-3) = -5$, c'est $u_4$. Pour revenir de $u_2$ à $u_0$, on retire 2 fois la raison.`,
              r`C'est $u_1$ : tu n'as reculé que d'un rang. De $u_2$ à $u_0$, il y a 2 étapes.`] } },
      ],
      formules: [
        { tex: r`u_{n+1} = u_n + r`, quand: 'Définition d\'une suite arithmétique de raison r.', mots: 'arithmétique définition raison récurrence' },
        { tex: r`u_n = u_0 + nr`, quand: 'Terme général à partir de u₀.', mots: 'arithmétique terme général explicite' },
        { tex: r`u_n = u_p + (n - p)\,r`, quand: 'Terme général à partir d\'un terme quelconque (suite qui commence à u₁, par exemple).', mots: 'arithmétique terme général rang' },
        { tex: r`r = \dfrac{u_n - u_p}{n - p}`, quand: 'Retrouver la raison à partir de deux termes.', mots: 'arithmétique raison deux termes' },
      ],
      cartes: [
        { recto: r`Définition d'une suite arithmétique de raison $r$ ?`, verso: r`$u_{n+1} = u_n + r$ pour tout $n$ : on ajoute toujours $r$.` },
        { recto: r`Terme général d'une suite arithmétique ?`, verso: r`$u_n = u_0 + nr$, ou $u_n = u_p + (n-p)\,r$.` },
        { recto: r`Sens de variation d'une suite arithmétique ?`, verso: r`$r > 0$ : croissante. $r < 0$ : décroissante. $r = 0$ : constante.` },
        { recto: r`Comment prouver qu'une suite n'est pas arithmétique ?`, verso: r`On trouve deux différences $u_{n+1} - u_n$ qui ne sont pas égales.` },
        { recto: r`Intérêts simples : quel modèle ?`, verso: r`Arithmétique. Les intérêts sont calculés sur le capital initial : le même montant chaque année.` },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'geo', nom: 'Suites géométriques',
      etapes: [
        { titre: 'On multiplie toujours par le même nombre',
          texte: r`<p class="idee">Dans une suite géométrique, on passe d'un terme au suivant en <b>multipliant</b> toujours par le même nombre $q$, la <b>raison</b>.</p>
            <div class="regle">$$u_{n+1} = q\,u_n \qquad (q \neq 0,\; \forall n \in \mathbb{N})$$</div>
            <p>Avec $u_0 = 3$ et $q = 2$ : 3, 6, 12, 24, 48… Avec $q = 0{,}5$, chaque terme est la moitié du précédent.</p>
            <p class="note">Règle les curseurs. Cette fois les points ne sont plus alignés : la suite s'emballe si $q > 1$, elle s'écrase vers 0 si $0 < q < 1$.</p>`,
          visuel: { type: 'suite', n: [0, 8], y: [0, 80], choisi: 4, u: (k, p) => p.u0 * p.q ** k,
            params: [{ id: 'u0', nom: 'premier terme $u_0$', min: 1, max: 5, pas: 1, val: 3 }, { id: 'q', nom: 'raison $q$', min: .5, max: 1.4, pas: .05, val: 1.2 }],
            lecture: ({ n, u, p }) => r`$u_{${n}} = ${fr(p.q)}^{${n}} \times ${fr(p.u0)} ${eq(u)} ${fr(u, 2)}$<small>${un(p.q) ? 'on multiplie par 1 : suite constante' : p.q > 1 ? 'on multiplie par plus que 1 : la suite monte, de plus en plus vite' : 'on multiplie par moins que 1 : la suite descend vers 0'}</small>` } },
        { titre: r`Le terme général : $u_n = q^{n}\,u_0$`,
          texte: r`<p class="idee">Pour aller de $u_0$ à $u_n$, on multiplie $n$ fois par $q$.</p>
            <div class="regle">$$u_n = q^{\,n}\,u_0 \qquad\text{et, à partir de } u_p : \quad u_n = q^{\,n-p}\,u_p$$</div>
            <p>Exemple du cours : un capital $y_0 = 5\,000$ € placé à 5 % par an.</p>
            <div class="piege"><b>Piège.</b> Dans $5\,000 \times 1{,}05^{10}$, la puissance passe avant la multiplication. Ce n'est pas $(5\,000 \times 1{,}05)^{10}$.</div>`,
          lignes: [
            [r`Gagner 5 %, c'est multiplier par 1,05. La suite est géométrique de raison 1,05.`, r`y_{n+1} = 1{,}05\,y_n`],
            [r`Terme général.`, r`y_n = 5\,000 \times 1{,}05^{\,n}`],
            [r`Après 10 ans. Calculatrice : d'abord la puissance.`, r`1{,}05^{10} \approx 1{,}62889`],
            [r`Puis on multiplie.`, r`y_{10} \approx 5\,000 \times 1{,}62889 \approx 8\,144 \text{ €}`],
          ] },
        { titre: 'Trouver la raison à partir de deux termes',
          texte: r`<p class="idee">La raison est le quotient de deux termes consécutifs : le suivant divisé par le précédent.</p>
            <div class="regle">$$q = \dfrac{u_{n+1}}{u_n}$$</div>
            <p>Une suite est géométrique quand ce quotient est le même pour tout $n$. Pour une suite arithmétique, c'est la différence qui est constante.</p>
            <div class="piege"><b>Piège.</b> $\dfrac{u_1}{u_2}$ donne l'inverse de la raison. Toujours le <b>suivant</b> en haut.</div>`,
          lignes: [
            [r`$u_1 = 5$ et $u_2 = 2$ : on divise le terme par celui qui le précède.`, r`q = \dfrac{u_2}{u_1} = \dfrac{2}{5} = 0{,}4`],
            [r`$u_3 = 2$ et $u_4 = 6$ : même méthode.`, r`q = \dfrac{u_4}{u_3} = \dfrac{6}{2} = 3`],
            [r`On en déduit le terme suivant.`, r`u_5 = q \times u_4 = 3 \times 6 = 18`],
            [r`$u_0 = 3$ et $q = 4$ : terme général.`, r`u_3 = 4^{3} \times 3 = 64 \times 3 = 192`],
          ] },
        { titre: 'Pourcentages : la raison est le coefficient multiplicateur',
          texte: r`<p class="idee">Augmenter de $t$ %, c'est multiplier par $1 + \dfrac{t}{100}$. Baisser de $t$ %, c'est multiplier par $1 - \dfrac{t}{100}$.</p>
            <ul><li>+ 2 % par an : raison $1{,}02$ (et non 0,02, ni 2).</li><li>+ 5 % par an : raison $1{,}05$.</li><li>− 20 % par an : raison $0{,}8$.</li></ul>
            <p>Après $n$ périodes, la quantité de départ est multipliée par $q^{\,n}$.</p>
            <div class="piege"><b>Piège.</b> Les pourcentages successifs ne s'additionnent pas. Cinq hausses de 5 % ne font pas + 25 %, et cinq baisses de 20 % ne font pas − 100 %.</div>`,
          lignes: [
            [r`Une production augmente de 5 % par an. Après 5 ans, elle est multipliée par :`, r`1{,}05^{5} \approx 1{,}276`],
            [r`Multiplier par 1,276, c'est augmenter de 27,6 %, soit environ 28 %.`, r`1{,}276 - 1 = 0{,}276`],
            [r`Un équipement perd 20 % de sa valeur chaque année. Après 5 ans, sa valeur est multipliée par :`, r`0{,}8^{5} \approx 0{,}328`],
            [r`Il reste 32,8 % de la valeur : il a perdu environ 67 %.`, r`1 - 0{,}328 = 0{,}672`],
          ],
          visuel: { type: 'suite', n: [0, 8], y: [0, 450], choisi: 5, axes: ['n (périodes)', 'indice'], u: (k, p) => 100 * (1 + p.t / 100) ** k,
            params: [{ id: 't', nom: 'variation par période', min: -30, max: 20, pas: 5, val: 5, unite: ' %' }],
            lecture: ({ n, u, p }) => r`départ à 100, raison $${fr(1 + p.t / 100)}$ : $100 \times ${fr(1 + p.t / 100)}^{${n}} ${eq(u, 1)} ${fr(u, 1)}$<small>variation totale : ${u >= 100 ? '+' : '−'} ${nb(Math.abs(u - 100), 1)} %, alors que ${n} fois ${Math.abs(p.t)} % ferait ${n * Math.abs(p.t)} %</small>` } },
        { titre: 'Sens de variation',
          texte: r`<p class="idee">Pour un premier terme $u_0 > 0$, c'est la position de $q$ par rapport à 1 qui décide.</p>
            <ul><li>$q > 1$ : strictement croissante (on multiplie par plus que 1).</li>
            <li>$0 < q < 1$ : strictement décroissante.</li>
            <li>$q = 1$ : constante.</li>
            <li>$q < 0$ : le signe change à chaque étape. La suite n'est ni croissante ni décroissante.</li></ul>
            <p class="note">Si $u_0 < 0$, les deux premiers cas s'inversent : multiplier un nombre négatif par 2 le rend plus petit.</p>`,
          visuel: { type: 'suite', n: [0, 10], y: [-28, 28], choisi: 3, u: (k, p) => 10 * p.q ** k,
            params: [{ id: 'q', nom: 'raison $q$', min: -1.1, max: 1.1, pas: .2, val: .7 }],
            lecture: ({ n, u, p }) => r`$u_{${n}} = ${par(p.q)}^{${n}} \times 10 ${eq(u)} ${fr(u, 2)}$<small>${p.q < 0 ? 'raison négative : les signes alternent, la suite n\'est ni croissante ni décroissante' : p.q > 1 ? 'raison plus grande que 1 : strictement croissante' : 'raison entre 0 et 1 : strictement décroissante'}</small>` } },
        { titre: 'Intérêts simples ou intérêts composés ?',
          texte: r`<p class="idee">À intérêts composés, les intérêts sont calculés chaque année sur le capital <b>déjà acquis</b> : les intérêts produisent eux-mêmes des intérêts.</p>
            <p>Capital initial 1 000 €, taux 5 % :</p>
            <ul><li><b>Intérêt simple</b> (modèle arithmétique) : + 50 € par an. $u_n = 1\,000 + 50n$. Après 10 ans : 1 500 €.</li>
            <li><b>Intérêt composé</b> (modèle géométrique) : × 1,05 par an. $u_n = 1\,000 \times 1{,}05^{\,n}$. Après 10 ans : environ 1 629 €.</li></ul>
            <div class="regle">$$\text{capital } C,\ \text{taux } t \text{ en décimal} : \qquad \text{simples : } C\,(1 + nt) \qquad \text{composés : } C\,(1 + t)^{n}$$</div>
            <p>À retenir : les intérêts composés sont plus avantageux, et l'écart se creuse avec le temps.</p>`,
          visuel: { type: 'courbe', x: [0, 25], y: [0, 7000], axes: ['n (années)', 'capital (€)'],
            courbes: [{ f: (x, p) => 1000 * (1 + p.t / 100) ** x, nom: 'composés', nomEn: .92 }, { f: (x, p) => 1000 * (1 + p.t / 100 * x), nom: 'simples', nomEn: .98, nomDessous: true }],
            params: [{ id: 't', nom: 'taux', min: 1, max: 8, pas: 1, val: 5, unite: ' %' }],
            point: { x: 10, pas: 1 },
            lecture: ({ x, y, p }) => r`après ${fr(x, 0)} ans à ${p.t} % : $${fr(y, 0)}$ € à intérêts composés<small>contre $${fr(1000 * (1 + p.t / 100 * x), 0)}$ € à intérêts simples</small>` } },
        { titre: 'À toi',
          question: { enonce: r`$(u_n)$ est géométrique, commence à $u_1 = 6$, et a pour raison $q = 3$. Alors $u_4$ vaut :`, choix: ['$162$', '$486$', '$54$'], bonne: 0,
            pourquoi: [r`De $u_1$ à $u_4$, il y a 3 étapes : $u_4 = 6 \times 3^{3} = 162$.`,
              r`Tu as calculé $6 \times 3^{4}$, comme si 6 était $u_0$. La suite part de $u_1$ : on ne multiplie que 3 fois.`,
              r`C'est $u_3 = 6 \times 3^{2}$ : il manque une étape.`] } },
      ],
      formules: [
        { tex: r`u_{n+1} = q\,u_n`, quand: 'Définition d\'une suite géométrique de raison q (q ≠ 0).', mots: 'géométrique définition raison récurrence' },
        { tex: r`u_n = q^{\,n}\,u_0 \qquad u_n = q^{\,n-p}\,u_p`, quand: 'Terme général, à partir de u₀ ou d\'un terme quelconque.', mots: 'géométrique terme général explicite' },
        { tex: r`q = \dfrac{u_{n+1}}{u_n}`, quand: 'Retrouver la raison : le terme suivant divisé par le précédent.', mots: 'géométrique raison quotient' },
        { tex: r`+\,t\,\% \;\Rightarrow\; q = 1 + \dfrac{t}{100} \qquad -\,t\,\% \;\Rightarrow\; q = 1 - \dfrac{t}{100}`, quand: 'Traduire une hausse ou une baisse en pourcentage par une raison.', mots: 'pourcentage hausse baisse coefficient multiplicateur taux' },
        { tex: r`C\,(1 + nt) \qquad C\,(1 + t)^{n}`, quand: 'Capital C au taux t (en décimal) après n années : intérêts simples, puis intérêts composés.', mots: 'intérêts simples composés capital placement' },
      ],
      cartes: [
        { recto: r`Définition d'une suite géométrique de raison $q$ ?`, verso: r`$u_{n+1} = q\,u_n$ pour tout $n$ : on multiplie toujours par $q$.` },
        { recto: r`Terme général d'une suite géométrique ?`, verso: r`$u_n = q^{\,n}\,u_0$, ou $u_n = q^{\,n-p}\,u_p$.` },
        { recto: r`Hausse de 2 % par an : quelle raison ?`, verso: r`$q = 1{,}02$ (ni 2, ni 0,02).` },
        { recto: r`Baisse de 20 % par an : quelle raison ?`, verso: r`$q = 0{,}8$ : il reste 80 % chaque année.` },
        { recto: r`Pourquoi les intérêts composés rapportent-ils plus que les intérêts simples ?`, verso: r`Parce que les intérêts déjà versés produisent eux-mêmes des intérêts.` },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'convergence', nom: 'Limite et convergence',
      etapes: [
        { titre: "Converger, c'est se rapprocher d'un nombre",
          texte: r`<p class="idee">Une suite converge vers $l$ si ses termes finissent par se rapprocher de $l$ autant qu'on veut.</p>
            <div class="regle">$$l = \lim_{n \to +\infty} u_n$$</div>
            <p>Définition du cours : $(u_n)$ est <b>convergente</b> s'il existe un réel $l$ tel que, pour $n$ assez grand, $u_n$ se rapproche arbitrairement de $l$. Ce nombre $l$ est la <b>limite</b>. Une suite qui ne converge pas <b>diverge</b>.</p>
            <p>Exemple : $u_n = \dfrac{1}{1+n}$ converge vers $l = 0$. Quand $n$ grandit, on divise 1 par un nombre de plus en plus grand.</p>
            <p class="note">Le graphique montre une autre suite du cours, $u_n = \dfrac{3n-7}{2n+8}$, qui converge vers 1,5. Ses termes se collent à la ligne en pointillé sans la toucher.</p>`,
          visuel: quotient({ n: [0, 30], lecture: ({ n, u }) => r`$u_{${n}} = \dfrac{3 \times ${n} - 7}{2 \times ${n} + 8} ${eq(u, 3)} ${fr(u, 3)}$<small>écart avec la limite 1,5 : ${nb(1.5 - u, 3)}</small>` }) },
        { titre: "Diverger : partir à l'infini, ou osciller",
          texte: r`<p class="idee">Il y a deux façons de ne pas converger.</p>
            <ul><li><b>Limite infinie.</b> $(u_n)$ tend vers $+\infty$ si, pour tout $A > 0$, on a $u_n > A$ pour $n$ assez grand : les termes dépassent n'importe quel seuil. Exemple : $u_n = n^2 \to +\infty$. De même, $u_n = -n^2 \to -\infty$.</li>
            <li><b>Aucune limite.</b> $u_n = (-1)^n$ vaut 1, −1, 1, −1… Elle oscille sans se rapprocher d'un nombre.</li></ul>
            <p>Lecture économique, si $u_n$ est ma richesse l'année $n$ :</p>
            <ul><li>$\lim u_n = l \in \mathbb{R}$ : ma richesse tend vers une valeur stable.</li>
            <li>$\lim u_n = +\infty$ : je m'enrichis indéfiniment.</li>
            <li>$\lim u_n = -\infty$ : je m'endette indéfiniment.</li></ul>
            <div class="piege"><b>Piège.</b> « Diverger » ne veut pas dire « tendre vers l'infini ». $(-1)^n$ diverge en restant entre −1 et 1.</div>`,
          visuel: alterne({ lecture: ({ n, u }) => r`$(-1)^{${n}} = ${u}$<small>la suite saute sans cesse de 1 à −1 : elle ne se rapproche d'aucun nombre</small>` }) },
        { titre: "Limite d'une suite arithmétique",
          texte: r`<p class="idee">On ajoute $r$ indéfiniment : si $r$ n'est pas nul, la suite finit par dépasser tout seuil.</p>
            <div class="regle">$$u_n = u_0 + nr : \qquad \begin{cases} r > 0 : & \lim u_n = +\infty \\ r < 0 : & \lim u_n = -\infty \\ r = 0 : & \text{suite constante, } \lim u_n = u_0 \end{cases}$$</div>
            <p>Une suite arithmétique ne converge donc que si elle est constante. Le premier terme $u_0$ ne change rien : seul le signe de $r$ compte.</p>
            <p>Exemples : $2\,000 + 100n \to +\infty$ et $15 - 2n \to -\infty$.</p>`,
          visuel: { type: 'suite', n: [0, 20], y: [-50, 80], choisi: 10, u: (k, p) => 15 + k * p.r, limite: p => (p.r === 0 ? 15 : NaN),
            params: [{ id: 'r', nom: 'raison $r$', min: -3, max: 3, pas: .5, val: -2 }],
            lecture: ({ n, u, p }) => r`$u_{${n}} = 15 + ${n} \times ${par(p.r)} = ${fr(u)}$<small>${p.r > 0 ? r`$r > 0$ : la suite tend vers $+\infty$` : p.r < 0 ? r`$r < 0$ : la suite tend vers $-\infty$` : r`$r = 0$ : suite constante, elle converge vers 15`}</small>` } },
        { titre: "Limite d'une suite géométrique",
          texte: r`<p class="idee">Tout dépend de la raison. Multiplier sans cesse par un nombre compris entre −1 et 1 écrase les termes vers 0.</p>
            <div class="regle">$$u_n = u_0\,q^{\,n} : \qquad \begin{cases} |q| < 1 : & \lim u_n = 0 \\ q = 1 : & \text{suite constante} = u_0 \\ q > 1 : & \lim u_n = \pm\infty \text{ selon le signe de } u_0 \\ q \le -1 : & \text{diverge (pas de limite)} \end{cases}$$</div>
            <p>$|q| < 1$ signifie $-1 < q < 1$. Si $-1 < q < 0$, les termes changent de signe à chaque étape tout en se rapprochant de 0.</p>
            <p class="note">Ici $u_0 = 10$. Fais passer $q$ de part et d'autre de 1 et de −1.</p>`,
          visuel: { type: 'suite', n: [0, 12], y: [-40, 40], choisi: 4, u: (k, p) => 10 * p.q ** k, limite: p => (Math.abs(p.q) < 1 - 1e-9 ? 0 : un(p.q) ? 10 : NaN),
            params: [{ id: 'q', nom: 'raison $q$', min: -1.2, max: 1.2, pas: .1, val: .7 }],
            lecture: ({ n, u, p }) => r`$u_{${n}} = 10 \times ${par(p.q)}^{${n}} ${eq(u)} ${fr(u, 2)}$<small>${un(p.q) ? r`$q = 1$ : suite constante égale à 10` : p.q > 1 ? r`$q > 1$ et $u_0 > 0$ : la suite tend vers $+\infty$` : p.q <= -1 + 1e-9 ? r`$q \le -1$ : la suite diverge, elle n'a pas de limite` : r`$|q| < 1$ : la suite converge vers 0`}</small>` } },
        { titre: 'Trois propriétés des suites convergentes',
          texte: r`<ul><li><b>Proposition 1.1.</b> Toute suite convergente est bornée.</li>
            <li><b>Proposition 1.2.</b> Quand une suite converge, sa limite est unique.</li>
            <li><b>Proposition 1.3.</b> Si $\lim |u_n| = 0$, alors $\lim u_n = 0$.</li></ul>
            <div class="piege"><b>Piège.</b> La réciproque de la proposition 1.1 est fausse : bornée n'implique <b>pas</b> convergente. $u_n = (-1)^n$ est bornée ($|u_n| \le 1$) mais diverge.</div>
            <p>Dans l'autre sens, la proposition 1.1 prouve des divergences : une suite non bornée, comme $n^2$, ne peut pas converger.</p>
            <p>La proposition 1.3 règle les suites qui changent de signe. Exemple : $u_n = (-0{,}5)^n$. On a $|u_n| = 0{,}5^{\,n} \to 0$, donc $u_n \to 0$.</p>` },
        { titre: "Exemple résolu : cinq limites à lire d'un coup d'œil",
          texte: r`<p>Pour chaque suite : arithmétique ou géométrique ? Puis on regarde la raison.</p>
            <p class="note">$0{,}98$ est proche de 1, mais strictement plus petit : $0{,}98^{\,n}$ finit quand même par s'écraser sur 0. C'est seulement plus lent.</p>`,
          lignes: [
            [r`$v_n = 0{,}98^{\,n}$ : géométrique de raison 0,98, et $|q| < 1$.`, r`\lim v_n = 0`],
            [r`$y_n = 5\,000 \times 1{,}05^{\,n}$ : géométrique, $q = 1{,}05 > 1$ et $u_0 > 0$.`, r`\lim y_n = +\infty`],
            [r`$z_n = -3 \times 2^{\,n}$ : $q = 2 > 1$, mais $u_0 < 0$.`, r`\lim z_n = -\infty`],
            [r`$t_n = (-2)^{n}$ : $q = -2 \le -1$. Les termes valent 1, −2, 4, −8…`, r`\text{pas de limite}`],
            [r`$x_n = 5\,000 + 2\,000n$ : arithmétique, $r = 2\,000 > 0$.`, r`\lim x_n = +\infty`],
          ],
          visuel: { type: 'suite', n: [0, 200], y: [0, 1.05], choisi: 50, u: k => .98 ** k,
            lecture: ({ n, u }) => r`$0{,}98^{${n}} ${eq(u, 4)} ${fr(u, 4)}$<small>la descente est lente, mais elle continue jusqu'à 0</small>` } },
        { titre: 'À toi',
          question: { enonce: r`La suite géométrique $u_n = 4 \times (-0{,}5)^{\,n}$ :`, choix: [r`converge vers $0$`, r`n'a pas de limite, car ses termes changent de signe`, r`tend vers $-\infty$, car la raison est négative`], bonne: 0,
            pourquoi: [r`$|q| = 0{,}5 < 1$ : 4 ; −2 ; 1 ; −0,5… Les termes alternent de signe mais se rapprochent de 0.`,
              r`Changer de signe n'empêche pas de converger : ici les termes sont divisés par 2 à chaque rang. C'est seulement pour $q \le -1$ qu'il n'y a pas de limite.`,
              r`Le signe de la raison fait alterner les termes ; il ne les fait pas plonger. Avec $|q| < 1$, ils tendent vers 0.`] } },
      ],
      formules: [
        { tex: r`l = \lim_{n \to +\infty} u_n`, quand: 'La suite converge vers l : ses termes se rapprochent de l autant qu\'on veut. Sinon elle diverge.', mots: 'limite convergence converge diverge' },
        { tex: r`u_n = u_0 + nr : \quad r > 0 \Rightarrow +\infty \qquad r < 0 \Rightarrow -\infty`, quand: 'Limite d\'une suite arithmétique (constante si r = 0).', mots: 'limite arithmétique raison' },
        { tex: r`|q| < 1 \Rightarrow \lim u_0\,q^{\,n} = 0`, quand: 'Suite géométrique de raison strictement comprise entre −1 et 1.', mots: 'limite géométrique raison zéro' },
        { tex: r`q > 1 \Rightarrow \pm\infty \text{ (signe de } u_0) \qquad q \le -1 \Rightarrow \text{pas de limite}`, quand: 'Suite géométrique : les deux cas de divergence.', mots: 'limite géométrique diverge infini' },
        { tex: r`\text{convergente} \Rightarrow \text{bornée}`, quand: 'Proposition 1.1. La réciproque est fausse : (−1)ⁿ est bornée mais diverge.', mots: 'bornée convergente réciproque' },
      ],
      cartes: [
        { recto: r`Que veut dire « $(u_n)$ converge » ?`, verso: r`Il existe un réel $l$ dont $u_n$ se rapproche autant qu'on veut quand $n$ grandit.` },
        { recto: r`Limite de $u_0\,q^{\,n}$ quand $|q| < 1$ ?`, verso: r`$0$.` },
        { recto: r`Limite de $u_0\,q^{\,n}$ quand $q > 1$ ?`, verso: r`$+\infty$ si $u_0 > 0$, $-\infty$ si $u_0 < 0$.` },
        { recto: r`Que se passe-t-il pour $u_0\,q^{\,n}$ quand $q \le -1$ ?`, verso: r`La suite diverge : elle n'a pas de limite.` },
        { recto: r`Une suite bornée est-elle toujours convergente ?`, verso: r`Non : $(-1)^n$ est bornée mais diverge. En revanche, toute suite convergente est bornée.` },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'theoremes', nom: 'Théorèmes de convergence',
      etapes: [
        { titre: 'Opérations sur les limites',
          texte: r`<p class="idee">Quand deux suites convergent, on calcule avec leurs limites comme avec des nombres.</p>
            <p>Si $(u_n) \to l_1$ et $(v_n) \to l_2$, alors :</p>
            <div class="regle">$$\lambda u_n \to \lambda l_1 \qquad u_n + v_n \to l_1 + l_2 \qquad u_n v_n \to l_1 l_2 \qquad \dfrac{u_n}{v_n} \to \dfrac{l_1}{l_2} \;\; (l_2 \neq 0)$$</div>
            <p>Les briques de base : une constante tend vers elle-même, et $\dfrac{1}{n} \to 0$, $\dfrac{1}{n^2} \to 0$.</p>`,
          lignes: [
            [r`Exemple : $5\left(3 - \dfrac{7}{n}\right)$. Chaque morceau a une limite connue.`, r`3 \to 3 \qquad \dfrac{7}{n} = 7 \times \dfrac{1}{n} \to 0`],
            [r`Limite d'une différence.`, r`3 - \dfrac{7}{n} \to 3 - 0 = 3`],
            [r`Produit par la constante 5.`, r`5\left(3 - \dfrac{7}{n}\right) \to 5 \times 3 = 15`],
          ] },
        { titre: 'Les formes indéterminées',
          texte: r`<p class="idee">Dans quatre situations, les règles ne permettent pas de conclure. Il faut transformer l'expression avant de passer à la limite.</p>
            <div class="regle">$$+\infty + (-\infty) \qquad 0 \times (\pm\infty) \qquad \dfrac{+\infty}{+\infty} \qquad \dfrac{0}{0}$$</div>
            <p>« Indéterminée » ne veut pas dire « pas de limite ». Cela veut dire que le résultat dépend du cas :</p>
            <div class="piege"><b>Piège.</b> $+\infty + (+\infty)$ et $(+\infty) \times (+\infty)$ ne sont <b>pas</b> indéterminées : elles donnent $+\infty$.</div>`,
          lignes: [
            [r`$\dfrac{n}{n^{2}}$ est de la forme $\dfrac{+\infty}{+\infty}$. On simplifie.`, r`\dfrac{n}{n^{2}} = \dfrac{1}{n} \to 0`],
            [r`$\dfrac{n^{2}}{n}$ est de la même forme, mais le résultat est tout autre.`, r`\dfrac{n^{2}}{n} = n \to +\infty`],
            [r`$n^{2} - n$ est de la forme $+\infty + (-\infty)$. On factorise.`, r`n^{2} - n = n(n-1) \to +\infty`],
          ] },
        { titre: 'Quotient de deux polynômes : diviser par la plus grande puissance',
          texte: r`<p>Exemple du cours : $u_n = \dfrac{3n - 7}{2n + 8}$. Le haut et le bas tendent vers $+\infty$ : forme indéterminée.</p>
            <p class="idee">On divise le numérateur et le dénominateur par $n$. Les morceaux gênants deviennent des $\dfrac{1}{n}$, qui tendent vers 0.</p>`,
          lignes: [
            [r`On divise en haut et en bas par $n$.`, r`u_n = \dfrac{3n - 7}{2n + 8} = \dfrac{3 - \frac{7}{n}}{2 + \frac{8}{n}}`],
            [r`Quand $n \to +\infty$, les fractions en $\frac{1}{n}$ tendent vers 0.`, r`\dfrac{7}{n} \to 0 \qquad \dfrac{8}{n} \to 0`],
            [r`Il reste le quotient des limites.`, r`\lim u_n = \dfrac{3 - 0}{2 + 0} = \dfrac{3}{2}`],
          ],
          visuel: quotient({ n: [0, 40], lecture: ({ n, u }) => r`$u_{${n}} ${eq(u, 3)} ${fr(u, 3)}$<small>la limite est $\dfrac{3}{2} = 1{,}5$ : le quotient des coefficients de $n$</small>` }) },
        { titre: 'Exemple résolu : un quotient de degré 2',
          texte: r`<p>Exercice 2 du cours : $w_n = \dfrac{5n^{2} + 27n + 8}{4n^{2} + 28}$.</p>
            <p><b>Méthode générale :</b> on divise numérateur et dénominateur par $n$ élevé à la puissance du plus haut degré du <b>dénominateur</b>. Seuls les termes de plus haut degré décident de la limite.</p>
            <div class="piege"><b>Piège.</b> Ne prends pas les constantes : $\dfrac{8}{28}$ est la valeur de $w_0$, pas la limite.</div>
            <p class="note">Si le dénominateur a un degré plus grand que le numérateur, la limite est 0 : $\dfrac{n}{n^{2}+1} = \dfrac{\frac{1}{n}}{1 + \frac{1}{n^{2}}} \to \dfrac{0}{1} = 0$.</p>`,
          lignes: [
            [r`Le plus haut degré est 2 : on divise en haut et en bas par $n^2$.`, r`w_n = \dfrac{5 + \frac{27}{n} + \frac{8}{n^{2}}}{4 + \frac{28}{n^{2}}}`],
            [r`Tous les termes en $\frac{1}{n}$ et $\frac{1}{n^2}$ tendent vers 0.`, r`\dfrac{27}{n} \to 0 \qquad \dfrac{8}{n^{2}} \to 0 \qquad \dfrac{28}{n^{2}} \to 0`],
            [r`Il reste le quotient des coefficients de $n^2$.`, r`\lim w_n = \dfrac{5}{4}`],
          ],
          visuel: { type: 'suite', n: [0, 40], y: [0, 2.4], choisi: 4, u: k => (5 * k * k + 27 * k + 8) / (4 * k * k + 28), limite: () => 1.25,
            lecture: ({ n, u }) => r`$w_{${n}} ${eq(u, 3)} ${fr(u, 3)}$<small>la suite monte, puis redescend vers $\dfrac{5}{4} = 1{,}25$</small>` } },
        { titre: 'Encadrer : le théorème des gendarmes',
          texte: r`<p class="idee">Une suite coincée entre deux suites qui tendent vers la même limite n'a pas le choix : elle tend aussi vers cette limite.</p>
            <div class="regle">$$x_n \le y_n \le z_n \;\text{ et }\; \lim x_n = \lim z_n = l \quad\Rightarrow\quad \lim y_n = l$$</div>
            <ul><li><b>Suite encadrée</b> (proposition 1.6) : si $0 \le u_n \le v_n$ pour $n$ grand et $\lim v_n = 0$, alors $\lim u_n = 0$. Corollaire : si $|u_n| \le A\,q^{\,n}$ avec $0 < q < 1$, alors $\lim u_n = 0$.</li>
            <li><b>Proposition 1.8</b> : si $u_n \ge v_n$ pour $n$ grand et $\lim v_n = +\infty$, alors $\lim u_n = +\infty$.</li></ul>
            <p>Exemple : $y_n = \dfrac{(-1)^n}{n+1}$. On a $-\dfrac{1}{n+1} \le y_n \le \dfrac{1}{n+1}$, et les deux gendarmes tendent vers 0. Donc $y_n \to 0$.</p>
            <p class="note">Sur le graphique, la suite est faite des points d'abscisse entière. Les deux gendarmes sont en pointillé.</p>`,
          visuel: { type: 'courbe', x: [0, 20], y: [-1.1, 1.1], axes: ['n', ''],
            courbes: [{ f: x => Math.cos(Math.PI * x) / (x + 1) }, { f: x => 1 / (x + 1), pointille: true, nom: '1/(n+1)', nomEn: .5 }, { f: x => -1 / (x + 1), pointille: true, nom: '−1/(n+1)', nomEn: .5, nomDessous: true }],
            point: { x: 3, pas: 1 },
            lecture: ({ x, y }) => r`$y_{${fr(x, 0)}} = \dfrac{(-1)^{${fr(x, 0)}}}{${fr(x + 1, 0)}} ${eq(y, 3)} ${fr(y, 3)}$<small>coincé entre $-${fr(1 / (x + 1), 3)}$ et $${fr(1 / (x + 1), 3)}$</small>` } },
        { titre: 'Suites monotones bornées, suites adjacentes',
          texte: r`<p class="idee">Une suite qui monte sans pouvoir dépasser un plafond finit forcément par se stabiliser.</p>
            <div class="regle">$$\text{croissante et majorée} \Rightarrow \text{converge} \qquad \text{décroissante et minorée} \Rightarrow \text{converge}$$</div>
            <p>Exemple : $u_n = 1 - \dfrac{1}{n}$ (pour $n \ge 1$) est croissante et majorée par 1, donc elle converge.</p>
            <div class="piege"><b>Piège.</b> Ce résultat dit que la limite <b>existe</b>, pas ce qu'elle vaut. $u_n$ est aussi majorée par 5, et pourtant sa limite est 1.</div>
            <p><b>Suites adjacentes :</b> $(u_n)$ croissante, $(v_n)$ décroissante, $u_n \le v_n$ et $\lim (v_n - u_n) = 0$. Dans ce cas (proposition 1.11), elles convergent vers la <b>même limite</b> $l$, avec $u_n \le l \le v_n$.</p>
            <p class="note">Sur le graphique : $u_n = 1 - \dfrac{1}{n}$ monte, $v_n = 1 + \dfrac{1}{n}$ descend, et l'écart $\dfrac{2}{n}$ tend vers 0. Elles sont adjacentes, de limite commune 1.</p>`,
          visuel: { type: 'courbe', x: [1, 20], y: [0, 2.1], axes: ['n', ''],
            courbes: [{ f: x => 1 - 1 / x, nom: 'uₙ = 1 − 1/n', nomEn: .6, nomDessous: true }, { f: x => 1 + 1 / x, nom: 'vₙ = 1 + 1/n', nomEn: .6 }, { f: () => 1, pointille: true }],
            point: { x: 2, pas: 1, min: 1 },
            lecture: ({ x, y }) => r`$u_{${fr(x, 0)}} ${eq(y, 3)} ${fr(y, 3)}$ et $v_{${fr(x, 0)}} ${eq(1 + 1 / x, 3)} ${fr(1 + 1 / x, 3)}$<small>écart $v_n - u_n = \dfrac{2}{${fr(x, 0)}} ${eq(2 / x, 3)} ${fr(2 / x, 3)}$</small>` } },
        { titre: 'À toi',
          question: { enonce: r`La limite de $u_n = \dfrac{4n^{2} + 1}{(2n - 3)^{2}}$ est :`, choix: ['$1$', '$2$', r`$+\infty$`], bonne: 0,
            pourquoi: [r`$(2n - 3)^{2} = 4n^{2} - 12n + 9$ : même degré, la limite est $\dfrac{4}{4} = 1$.`,
              r`Tu as oublié d'élever 2 au carré : $(2n - 3)^{2}$ commence par $4n^{2}$, pas $2n^{2}$.`,
              r`Le dénominateur est aussi de degré 2 une fois développé : la fraction se stabilise.`] } },
      ],
      formules: [
        { tex: r`u_n + v_n \to l_1 + l_2 \qquad u_n v_n \to l_1 l_2 \qquad \dfrac{u_n}{v_n} \to \dfrac{l_1}{l_2} \;\; (l_2 \neq 0)`, quand: 'Opérations sur les limites de deux suites convergentes.', mots: 'opérations limites somme produit quotient' },
        { tex: r`+\infty + (-\infty) \qquad 0 \times (\pm\infty) \qquad \dfrac{+\infty}{+\infty} \qquad \dfrac{0}{0}`, quand: 'Les quatre formes indéterminées : transformer l\'expression avant de conclure.', mots: 'formes indéterminées' },
        { tex: r`\dfrac{a\,n^{p} + \cdots}{b\,n^{p} + \cdots} \to \dfrac{a}{b}`, quand: 'Quotient de deux polynômes de même degré : on divise haut et bas par la plus grande puissance.', mots: 'quotient polynômes fraction rationnelle degré limite' },
        { tex: r`x_n \le y_n \le z_n,\;\; \lim x_n = \lim z_n = l \;\Rightarrow\; \lim y_n = l`, quand: 'Théorème des gendarmes.', mots: 'gendarmes encadrement' },
        { tex: r`\text{croissante et majorée} \Rightarrow \text{converge}`, quand: 'Suites monotones bornées (de même : décroissante et minorée).', mots: 'monotone bornée majorée converge adjacentes' },
      ],
      cartes: [
        { recto: r`Les quatre formes indéterminées ?`, verso: r`$+\infty + (-\infty)$, $\;0 \times (\pm\infty)$, $\;\dfrac{+\infty}{+\infty}$, $\;\dfrac{0}{0}$.` },
        { recto: r`Méthode pour la limite de $\dfrac{3n - 7}{2n + 8}$ ?`, verso: r`On divise haut et bas par $n$ : la limite est $\dfrac{3}{2}$.` },
        { recto: r`Énonce le théorème des gendarmes.`, verso: r`Si $x_n \le y_n \le z_n$ et si $(x_n)$ et $(z_n)$ tendent vers $l$, alors $(y_n)$ tend vers $l$.` },
        { recto: r`Que sait-on d'une suite croissante et majorée ?`, verso: r`Elle converge. On ne sait pas pour autant ce que vaut sa limite.` },
        { recto: r`Quand deux suites sont-elles adjacentes ?`, verso: r`$(u_n)$ croissante, $(v_n)$ décroissante, $u_n \le v_n$ et $\lim (v_n - u_n) = 0$. Elles ont alors la même limite.` },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'sommes', nom: 'Sommes de termes',
      etapes: [
        { titre: "Additionner les termes d'une suite",
          texte: r`<p class="idee">On a souvent besoin du <b>cumul</b> : total remboursé, chiffre d'affaires cumulé, somme des revenus d'un projet.</p>
            <div class="regle">$$S_n = \sum_{k=0}^{n} u_k = u_0 + u_1 + \cdots + u_n$$</div>
            <p>Le symbole $\sum$ (sigma) veut dire « somme ». $S_n$ s'appelle une <b>somme partielle</b>.</p>
            <p>Exemple du cours : un projet rapporte des revenus $R_1, R_2, \dots$ chaque année. Le cumul sur $n$ années est $S_n = R_1 + R_2 + \cdots + R_n$.</p>
            <div class="piege"><b>Piège.</b> De $u_0$ à $u_n$, il y a $n + 1$ termes, pas $n$. Compte : de $u_0$ à $u_3$, il y a $u_0, u_1, u_2, u_3$, soit 4 termes. En général, de $u_p$ à $u_n$, il y a $n - p + 1$ termes.</div>
            <p class="note">Le graphique montre les sommes partielles de la suite $u_k = 2 + 3k$.</p>`,
          visuel: { type: 'suite', n: [0, 9], y: [0, 170], choisi: 3, u: k => (k + 1) * (4 + 3 * k) / 2,
            lecture: ({ n, u }) => r`$S_{${n}} = ${n ? r`u_0 + \cdots + u_{${n}}` : 'u_0'} = ${fr(u)}$<small>${n + 1} terme${n ? 's' : ''} additionné${n ? 's' : ''} ; le dernier est $u_{${n}} = ${2 + 3 * n}$</small>` } },
        { titre: "Somme des termes d'une suite arithmétique",
          texte: r`<p class="idee">Nombre de termes, multiplié par la moyenne du premier et du dernier.</p>
            <div class="regle">$$S_n = \dfrac{(n+1)(u_0 + u_n)}{2} = (n+1)\,u_0 + \dfrac{n(n+1)}{2}\,r$$</div>
            <p>Exemple du cours : $u_0 = 2$, $r = 3$. Somme des 10 premiers termes, donc de $u_0$ à $u_9$ : $n = 9$.</p>
            <p class="note">En mots, quel que soit le rang de départ : somme = nombre de termes × (premier + dernier) ÷ 2.</p>`,
          lignes: [
            [r`On calcule le dernier terme, $u_9$.`, r`u_9 = 2 + 9 \times 3 = 29`],
            [r`Il y a $9 + 1 = 10$ termes.`, r`S_9 = \dfrac{10 \times (2 + 29)}{2}`],
            [r`On calcule.`, r`S_9 = \dfrac{10 \times 31}{2} = 155`],
            [r`Vérification avec la deuxième écriture.`, r`S_9 = 10 \times 2 + \dfrac{9 \times 10}{2} \times 3 = 20 + 135 = 155`],
          ],
          visuel: { type: 'suite', n: [0, 10], y: [0, 280], choisi: 9, u: (k, p) => (k + 1) * (2 * p.u0 + k * p.r) / 2,
            params: [{ id: 'u0', nom: 'premier terme $u_0$', min: 0, max: 5, pas: 1, val: 2 }, { id: 'r', nom: 'raison $r$', min: 0, max: 4, pas: .5, val: 3 }],
            lecture: ({ n, u, p }) => r`$S_{${n}} = \dfrac{${n + 1} \times (${fr(p.u0)} + ${fr(p.u0 + n * p.r)})}{2} = ${fr(u)}$<small>${n + 1} terme${n ? 's' : ''}, premier $u_0 = ${fr(p.u0)}$, dernier $u_{${n}} = ${fr(p.u0 + n * p.r)}$</small>` } },
        { titre: 'Exemple résolu : deux sommes du Lab',
          texte: r`<p>Dans les deux cas : on repère le premier terme, le dernier terme, et on compte les termes.</p>
            <p class="note">Pour la deuxième somme, si on compte 0 comme premier entier pair, on additionne de 0 à 198 et on trouve $\dfrac{100 \times (0 + 198)}{2} = 9\,900$. Lis bien l'énoncé pour savoir d'où part la somme.</p>`,
          lignes: [
            [r`<b>Lab, exercice 1.</b> $u_0 = 15$, $r = -2$. Les 50 premiers termes vont de $u_0$ à $u_{49}$.`, r`u_{49} = 15 - 2 \times 49 = -83`],
            [r`50 termes, premier 15, dernier −83.`, r`S_{49} = \dfrac{50 \times (15 + (-83))}{2} = \dfrac{50 \times (-68)}{2} = -1\,700`],
            [r`<b>Lab, exercice 2.</b> Somme des 100 premiers entiers pairs à partir de 2 : $2 + 4 + \cdots + 200$. C'est une suite arithmétique de raison 2.`, r`\text{premier} = 2 \qquad \text{dernier} = 2 \times 100 = 200`],
            [r`100 termes, premier 2, dernier 200.`, r`\dfrac{100 \times (2 + 200)}{2} = 10\,100`],
          ] },
        { titre: "Exemple résolu : le crédit d'Anaïs",
          texte: r`<p>Anaïs achète un ordinateur à crédit. Elle rembourse 20 € en janvier 2026, 22 € en février, 24 € en mars, et ainsi de suite (2 € de plus chaque mois) jusqu'en septembre 2027 inclus. On note $u_n$ le montant remboursé le $n$-ième mois, avec $u_1 = 20$. L'ordinateur coûte 720 € neuf.</p>`,
          lignes: [
            [r`On ajoute 2 € chaque mois : la suite est arithmétique de raison 2.`, r`u_3 = 24 \qquad u_4 = 26`],
            [r`La suite commence à $u_1$ : on utilise $u_n = u_p + (n-p)\,r$ avec $p = 1$.`, r`u_n = 20 + 2(n - 1) = 18 + 2n`],
            [r`Septembre 2027 : 12 mois en 2026, puis 9 mois en 2027.`, r`n = 12 + 9 = 21`],
            [r`Montant dû ce mois-là.`, r`u_{21} = 18 + 2 \times 21 = 60 \text{ €}`],
            [r`Total remboursé : 21 termes, du premier (20) au dernier (60).`, r`\dfrac{21 \times (20 + 60)}{2} = 840 \text{ €}`],
            [r`Coût de l'emprunt : ce qu'elle paie en plus du prix.`, r`840 - 720 = 120 \text{ €}`],
          ],
          visuel: { type: 'suite', n: [1, 21], y: [0, 70], choisi: 21, axes: ['n (mois)', 'mensualité (€)'], u: k => 18 + 2 * k,
            lecture: ({ n, u }) => r`mois ${n} : $u_{${n}} = 18 + 2 \times ${n} = ${u}$ €<small>total remboursé depuis le début : $\dfrac{${n} \times (20 + ${u})}{2} = ${fr(n * (20 + u) / 2)}$ €</small>` } },
        { titre: "Somme des termes d'une suite géométrique",
          texte: r`<div class="regle">$$S_n = \sum_{k=0}^{n} q^{k} = 1 + q + q^{2} + \cdots + q^{n} = \dfrac{1 - q^{\,n+1}}{1 - q} \qquad (q \neq 1)$$</div>
            <p>L'exposant est $n + 1$ : c'est le nombre de termes. Si la suite a un premier terme $u_0$, il se met en facteur :</p>
            <div class="regle">$$u_0 + u_0\,q + \cdots + u_0\,q^{\,n} = u_0 \times \dfrac{1 - q^{\,n+1}}{1 - q}$$</div>
            <p class="note">Quand $q > 1$, on écrit plutôt $\dfrac{q^{\,n+1} - 1}{q - 1}$. C'est la même fraction (signe changé en haut et en bas), sans nombres négatifs. Si $q = 1$, tous les termes valent 1 et $S_n = n + 1$.</p>`,
          lignes: [
            [r`Exemple : $1 + 2 + 4 + \cdots + 2^{10}$. Ici $q = 2$ et $n = 10$, donc 11 termes.`, r`S_{10} = \dfrac{2^{11} - 1}{2 - 1}`],
            [r`On calcule.`, r`S_{10} = 2\,048 - 1 = 2\,047`],
          ],
          visuel: { type: 'suite', n: [0, 12], y: [0, 50], choisi: 4, u: (k, p) => sommeGeo(p.q, k),
            params: [{ id: 'q', nom: 'raison $q$', min: .5, max: 1.2, pas: .05, val: 1.1 }],
            lecture: ({ n, u, p }) => (un(p.q) ? r`$q = 1$ : $S_{${n}} = ${n} + 1 = ${fr(u)}$<small>la formule ne s'applique pas, on compte simplement les termes</small>`
              : r`$S_{${n}} = \dfrac{1 - ${fr(p.q)}^{${n + 1}}}{1 - ${fr(p.q)}} ${eq(u, 3)} ${fr(u, 3)}$<small>somme de ${n + 1} terme${n ? 's' : ''} : $${devGeo(fr(p.q), n)}$</small>`) } },
        { titre: "Application : le chiffre d'affaires cumulé",
          texte: r`<p>La clientèle augmente de 10 % par an. Le chiffre d'affaires de l'année $n$ est $u_n = u_0 \times 1{,}1^{\,n}$. Le cumul de l'année 0 à l'année $n$ est :</p>
            <div class="regle">$$S_n = \sum_{k=0}^{n} u_0 \times 1{,}1^{\,k} = u_0 \times \dfrac{1{,}1^{\,n+1} - 1}{1{,}1 - 1} = 10\,u_0 \times \left(1{,}1^{\,n+1} - 1\right)$$</div>
            <p>Exemple du cours : $u_0 = 50\,000$ € et $n = 8$.</p>`,
          lignes: [
            [r`De l'année 0 à l'année 8, il y a 9 années : l'exposant est 9.`, r`S_8 = 50\,000 \times \dfrac{1{,}1^{9} - 1}{0{,}1}`],
            [r`Diviser par 0,1 revient à multiplier par 10.`, r`S_8 = 10 \times 50\,000 \times \left(1{,}1^{9} - 1\right)`],
            [r`Calculatrice.`, r`1{,}1^{9} \approx 2{,}357948`],
            [r`On termine : le chiffre d'affaires cumulé sur 9 ans dépasse 678 000 €.`, r`S_8 \approx 500\,000 \times 1{,}357948 \approx 678\,974 \text{ €}`],
          ],
          visuel: { type: 'suite', n: [0, 10], y: [0, 1250000], choisi: 8, axes: ['n (années)', 'cumul (€)'], u: (k, p) => 50000 * sommeGeo(1 + p.t / 100, k),
            params: [{ id: 't', nom: 'croissance annuelle', min: 2, max: 15, pas: 1, val: 10, unite: ' %' }],
            lecture: ({ n, u, p }) => r`cumul de l'année 0 à l'année ${n} : $S_{${n}} \approx ${fr(u, 0)}$ €<small>dont $u_{${n}} = 50\,000 \times ${fr(1 + p.t / 100)}^{${n}} \approx ${fr(50000 * (1 + p.t / 100) ** n, 0)}$ € pour la dernière année</small>` } },
        { titre: 'À toi',
          question: { enonce: r`$(u_n)$ est arithmétique avec $u_0 = 1$ et $r = 2$. La somme de ses 20 premiers termes vaut :`, choix: ['$400$', '$441$', '$800$'], bonne: 0,
            pourquoi: [r`Les 20 premiers termes vont de $u_0$ à $u_{19} = 39$ : $\dfrac{20 \times (1 + 39)}{2} = 400$.`,
              r`Tu as sommé jusqu'à $u_{20}$, soit 21 termes. Les 20 premiers s'arrêtent à $u_{19}$.`,
              r`Tu as oublié de diviser par 2 : la somme vaut nombre de termes × (premier + dernier) ÷ 2.`] } },
      ],
      formules: [
        { tex: r`S_n = \sum_{k=0}^{n} u_k = u_0 + u_1 + \cdots + u_n`, quand: 'Somme partielle : elle contient n + 1 termes.', mots: 'somme partielle sigma cumul' },
        { tex: r`S_n = \dfrac{(n+1)(u_0 + u_n)}{2} = (n+1)\,u_0 + \dfrac{n(n+1)}{2}\,r`, quand: 'Somme des termes d\'une suite arithmétique, de u₀ à uₙ. En mots : nombre de termes × (premier + dernier) ÷ 2.', mots: 'somme arithmétique série' },
        { tex: r`\sum_{k=0}^{n} q^{k} = \dfrac{1 - q^{\,n+1}}{1 - q} \qquad (q \neq 1)`, quand: 'Somme des puissances de q, de 1 à qⁿ.', mots: 'somme géométrique série' },
        { tex: r`\sum_{k=0}^{n} u_0\,q^{k} = u_0 \times \dfrac{1 - q^{\,n+1}}{1 - q}`, quand: 'Somme des termes d\'une suite géométrique de premier terme u₀ : chiffre d\'affaires cumulé, par exemple.', mots: 'somme géométrique cumul chiffre affaires' },
      ],
      cartes: [
        { recto: r`De $u_0$ à $u_n$, combien de termes ?`, verso: r`$n + 1$. De $u_p$ à $u_n$ : $n - p + 1$.` },
        { recto: r`Somme $u_0 + \cdots + u_n$ d'une suite arithmétique ?`, verso: r`$S_n = \dfrac{(n+1)(u_0 + u_n)}{2}$` },
        { recto: r`La somme d'une suite arithmétique, en mots ?`, verso: r`Nombre de termes × (premier terme + dernier terme) ÷ 2.` },
        { recto: r`$1 + q + q^2 + \cdots + q^n = \;?$ (pour $q \neq 1$)`, verso: r`$\dfrac{1 - q^{\,n+1}}{1 - q}$` },
        { recto: r`Dans $\dfrac{1 - q^{\,n+1}}{1 - q}$, pourquoi l'exposant $n + 1$ ?`, verso: r`C'est le nombre de termes de la somme, de $q^0$ à $q^n$.` },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'series', nom: 'Séries',
      etapes: [
        { titre: 'Peut-on additionner une infinité de nombres ?',
          texte: r`<p class="idee">Parfois, oui. Si les termes deviennent petits assez vite, le total reste fini.</p>
            <p>La <b>série de terme général $u_n$</b> est la suite $(S_n)$ des sommes partielles $S_n = u_0 + u_1 + \cdots + u_n$. La série <b>converge</b> si la suite $(S_n)$ converge. Sa limite se note :</p>
            <div class="regle">$$S = \sum_{n=0}^{+\infty} u_n$$</div>
            <p>Exemple : $1 + \dfrac{1}{2} + \dfrac{1}{4} + \dfrac{1}{8} + \cdots$ Les sommes partielles valent 1 ; 1,5 ; 1,75 ; 1,875… Elles se rapprochent de 2 sans le dépasser : la série converge et $S = 2$.</p>
            <p>Lecture économique : étudier la convergence de la série des revenus d'un projet, c'est savoir si la somme totale des revenus est finie.</p>`,
          visuel: { type: 'suite', n: [0, 12], y: [0, 2.3], choisi: 3, u: k => sommeGeo(.5, k), limite: () => 2,
            lecture: ({ n, u }) => r`$S_{${n}} ${eq(u, 4)} ${fr(u, 4)}$<small>somme de ${n + 1} terme${n ? 's' : ''} ; il manque $${fr(2 - u, 4)}$ pour atteindre 2</small>` } },
        { titre: 'La série géométrique',
          texte: r`<div class="regle">$$\sum_{n=0}^{+\infty} q^{\,n} \;\text{ converge} \iff -1 < q < 1 \qquad\text{et dans ce cas}\qquad S = \dfrac{1}{1 - q}$$</div>
            <p>Pourquoi : $S_n = \dfrac{1 - q^{\,n+1}}{1 - q}$, et $q^{\,n+1}$ tend vers 0 exactement quand $|q| < 1$.</p>
            <ul><li>$q = \dfrac{1}{2}$ : $S = \dfrac{1}{1 - \frac{1}{2}} = 2$.</li><li>$q = 1{,}1$ : la série diverge.</li></ul>
            <p>Avec un premier terme $u_0$, il se met en facteur : $\displaystyle\sum_{n=0}^{+\infty} u_0\,q^{\,n} = \dfrac{u_0}{1 - q}$, toujours pour $|q| < 1$.</p>
            <div class="piege"><b>Piège.</b> Vérifie $|q| < 1$ <b>avant</b> d'utiliser $\dfrac{1}{1-q}$. Pour $q = 1{,}1$, la formule donnerait $-10$ : absurde pour une somme de nombres positifs. La série diverge.</div>`,
          visuel: { type: 'suite', n: [0, 14], y: [0, 12], choisi: 5, u: (k, p) => sommeGeo(p.q, k), limite: p => (Math.abs(p.q) < 1 - 1e-9 ? 1 / (1 - p.q) : NaN),
            params: [{ id: 'q', nom: 'raison $q$', min: -.8, max: 1.1, pas: .1, val: .5 }],
            lecture: ({ n, u, p }) => r`$S_{${n}} = ${n ? `${devGeo(par(p.q), n)} ${eq(u, 3)} ` : ''}${fr(u, 3)}$<small>${Math.abs(p.q) < 1 - 1e-9 ? r`$|q| < 1$ : la série converge vers $\dfrac{1}{1 - ${par(p.q)}} ${eq(1 / (1 - p.q), 3)} ${fr(1 / (1 - p.q), 3)}$` : r`$q \ge 1$ : les sommes grandissent sans limite, la série diverge`}</small>` } },
        { titre: 'La série arithmétique diverge toujours',
          texte: r`<p class="idee">Les termes d'une suite arithmétique ne deviennent pas petits. En les additionnant sans fin, le total s'envole.</p>
            <p>Proposition 1.12 : une série arithmétique <b>diverge toujours</b>, sauf dans le cas trivial $u_0 = 0$ et $r = 0$, où tous les termes sont nuls.</p>
            <p>Exemple avec $u_0 = 2$ et $r = 3$ : $S_9 = 155$, puis $S_{99} = \dfrac{100 \times (2 + 299)}{2} = 15\,050$. Les sommes partielles tendent vers $+\infty$.</p>
            <p class="note">Ici $u_0 = 2$. Essaie une raison négative : les sommes finissent par plonger vers $-\infty$. Même avec $r = 0$, on additionne 2 sans fin.</p>`,
          visuel: { type: 'suite', n: [0, 12], y: [-140, 270], choisi: 9, u: (k, p) => (k + 1) * (4 + k * p.r) / 2,
            params: [{ id: 'r', nom: 'raison $r$', min: -2, max: 3, pas: .5, val: 3 }],
            lecture: ({ n, u, p }) => r`$S_{${n}} = \dfrac{${n + 1} \times (2 + ${par(2 + n * p.r)})}{2} = ${fr(u)}$<small>${p.r >= 0 ? r`les sommes partielles tendent vers $+\infty$ : la série diverge` : r`les sommes partielles finissent par tendre vers $-\infty$ : la série diverge`}</small>` } },
        { titre: 'Condition nécessaire : le terme général doit tendre vers 0',
          texte: r`<div class="regle">$$\text{si la série de terme général } u_n \text{ converge, alors } \lim_{n \to +\infty} u_n = 0$$</div>
            <p>On s'en sert surtout à l'envers : si $u_n$ ne tend <b>pas</b> vers 0, la série <b>diverge</b>. Exemple : $1{,}1^{\,n}$ ne tend pas vers 0, donc $\sum 1{,}1^{\,n}$ diverge.</p>
            <div class="piege"><b>Piège.</b> La réciproque est fausse : $u_n \to 0$ ne suffit <b>pas</b> pour que la série converge. Contre-exemple du cours : $u_n = \dfrac{1}{n} \to 0$, et pourtant $\sum \dfrac{1}{n}$ diverge.</div>
            <p class="note">Le graphique montre $1 + \dfrac{1}{2} + \dfrac{1}{3} + \cdots + \dfrac{1}{n}$. On ajoute des termes de plus en plus petits, mais le total ne se stabilise jamais.</p>`,
          visuel: { type: 'suite', n: [1, 40], y: [0, 5], choisi: 10, u: k => harmonique(k),
            lecture: ({ n, u }) => r`${n === 1 ? r`un seul terme : $1$` : r`$1 + \dfrac{1}{2} ${n === 2 ? '' : r`+ \cdots + \dfrac{1}{${n}}`} ${eq(u, 3)} ${fr(u, 3)}$`}<small>le dernier terme ajouté vaut $${fr(1 / n, 3)}$ : il tend vers 0, mais la somme continue de monter</small>` } },
        { titre: 'Convergence absolue',
          texte: r`<p class="idee">Quand les termes changent de signe, on regarde d'abord la série des valeurs absolues.</p>
            <p>Une série est <b>absolument convergente</b> si la série de terme général $|u_n|$ converge.</p>
            <div class="regle">$$\text{absolument convergente} \Rightarrow \text{convergente}$$</div>
            <p>La réciproque est fausse : une série peut converger sans converger absolument.</p>
            <p>Exemple : $u_n = \left(-\dfrac{1}{2}\right)^{n}$. On a $|u_n| = \left(\dfrac{1}{2}\right)^{n}$, terme général d'une série géométrique convergente. La série est donc absolument convergente, donc convergente. Sa somme vaut $\dfrac{1}{1 - (-\frac{1}{2})} = \dfrac{2}{3}$.</p>`,
          visuel: { type: 'suite', n: [0, 12], y: [0, 1.1], choisi: 2, u: k => sommeGeo(-.5, k), limite: () => 2 / 3,
            lecture: ({ n, u }) => r`$S_{${n}} = \displaystyle\sum_{k=0}^{${n}} \left(-\dfrac{1}{2}\right)^{k} ${eq(u, 4)} ${fr(u, 4)}$<small>les sommes passent tour à tour au-dessus et en dessous de $\dfrac{2}{3} \approx 0{,}6667$</small>` } },
        { titre: "La règle de D'Alembert",
          texte: r`<p class="idee">Pour une série à termes strictement positifs, on regarde le quotient de deux termes consécutifs.</p>
            <div class="regle">$$\lim_{n \to +\infty} \dfrac{u_{n+1}}{u_n} = l \qquad \begin{cases} 0 \le l < 1 : & \text{la série converge} \\ l > 1 : & \text{la série diverge (tend vers } +\infty) \\ l = 1 : & \text{test non concluant} \end{cases}$$</div>
            <div class="piege"><b>Piège.</b> $l = 1$ ne veut pas dire « diverge ». Le test ne dit rien : il faut une autre méthode.</div>`,
          lignes: [
            [r`Série géométrique $u_n = q^{\,n}$ avec $q > 0$. On forme le quotient.`, r`\dfrac{u_{n+1}}{u_n} = \dfrac{q^{\,n+1}}{q^{\,n}} = q`],
            [r`Le quotient est constant : sa limite est $q$.`, r`l = q`],
            [r`$q < 1$ : la série converge. $q > 1$ : elle diverge. On retrouve le résultat sur la série géométrique.`, ''],
            [r`Autre exemple : $u_n = \dfrac{n}{2^{n}}$ pour $n \ge 1$.`, r`\dfrac{u_{n+1}}{u_n} = \dfrac{n+1}{2^{\,n+1}} \times \dfrac{2^{\,n}}{n} = \dfrac{n+1}{2n}`],
            [r`On divise haut et bas par $n$.`, r`\dfrac{n+1}{2n} = \dfrac{1 + \frac{1}{n}}{2} \to \dfrac{1}{2}`],
            [r`$l = \dfrac{1}{2} < 1$ : la série de terme général $\dfrac{n}{2^{n}}$ converge.`, ''],
          ] },
        { titre: 'À toi',
          question: { enonce: r`La somme $\displaystyle\sum_{n=0}^{+\infty} 2 \times \left(\dfrac{1}{3}\right)^{n}$ vaut :`, choix: ['$3$', r`$\dfrac{3}{2}$`, r`$+\infty$, car $2 > 1$`], bonne: 0,
            pourquoi: [r`Raison $\dfrac{1}{3}$ : $2 \times \dfrac{1}{1 - \frac{1}{3}} = 2 \times \dfrac{3}{2} = 3$.`,
              r`Tu as oublié le facteur 2 : chaque terme est doublé, la somme aussi.`,
              r`2 est le premier terme, pas la raison. La raison $\dfrac{1}{3}$ est entre −1 et 1 : la série converge.`] } },
      ],
      formules: [
        { tex: r`S = \sum_{n=0}^{+\infty} u_n = \lim_{n \to +\infty} S_n`, quand: 'Une série converge quand la suite de ses sommes partielles converge.', mots: 'série convergence somme infinie' },
        { tex: r`\sum_{n=0}^{+\infty} q^{\,n} = \dfrac{1}{1 - q} \qquad (-1 < q < 1)`, quand: 'Série géométrique : elle converge si et seulement si |q| < 1.', mots: 'série géométrique somme infinie' },
        { tex: r`\sum u_n \text{ converge} \Rightarrow \lim u_n = 0`, quand: 'Condition nécessaire. Réciproque fausse : 1/n tend vers 0 mais la série diverge.', mots: 'condition nécessaire terme général série' },
        { tex: r`\lim \dfrac{u_{n+1}}{u_n} = l : \quad l < 1 \text{ converge} \qquad l > 1 \text{ diverge} \qquad l = 1 \text{ ?}`, quand: 'Règle de D\'Alembert, pour une série à termes strictement positifs.', mots: 'alembert quotient série termes positifs' },
      ],
      cartes: [
        { recto: r`Quand dit-on qu'une série converge ?`, verso: r`Quand la suite $(S_n)$ de ses sommes partielles converge.` },
        { recto: r`Pour quelles raisons $q$ la série $\sum q^{\,n}$ converge-t-elle ? Vers quoi ?`, verso: r`Pour $-1 < q < 1$, et alors $S = \dfrac{1}{1 - q}$.` },
        { recto: r`Une série arithmétique peut-elle converger ?`, verso: r`Non, elle diverge toujours (sauf si $u_0 = 0$ et $r = 0$).` },
        { recto: r`$u_n \to 0$ suffit-il pour que $\sum u_n$ converge ?`, verso: r`Non : $\dfrac{1}{n} \to 0$ mais $\sum \dfrac{1}{n}$ diverge. C'est seulement une condition nécessaire.` },
        { recto: r`Règle de D'Alembert : que conclure selon $l = \lim \dfrac{u_{n+1}}{u_n}$ ?`, verso: r`$l < 1$ : converge. $l > 1$ : diverge. $l = 1$ : on ne peut pas conclure.` },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'recurrentes', nom: 'Suites récurrentes',
      etapes: [
        { titre: 'Multiplier, puis ajouter',
          texte: r`<p class="idee">Beaucoup de situations mêlent les deux mécanismes : à chaque période, la quantité est <b>multipliée</b> par un nombre, puis on lui <b>ajoute</b> (ou on lui retire) quelque chose.</p>
            <div class="regle">$$(EC) \quad x_{n+1} = a\,x_n + u_n \qquad (a \neq 0,\; (u_n) \text{ suite connue})$$</div>
            <p>C'est une <b>suite récurrente linéaire d'ordre 1</b>. $(EC)$ est l'<b>équation complète</b> et $u_n$ son <b>second membre</b>. Le plus souvent, $u_n$ est une constante.</p>
            <ul><li>Capital à 10 % avec 1 000 € versés chaque année : $x_{n+1} = 1{,}1\,x_n + 1\,000$.</li>
            <li>Capital à 6 % avec 15 000 € retirés chaque année : $x_{n+1} = 1{,}06\,x_n - 15\,000$.</li>
            <li>Abonnés : 15 % de résiliations et 600 nouveaux par mois : $u_{n+1} = 0{,}85\,u_n + 600$.</li></ul>
            <p>Ces suites ne sont ni arithmétiques ni géométriques. Avec les abonnés et $u_0 = 2\,000$ : $u_1 = 2\,300$ et $u_2 = 2\,555$. Les différences (300 puis 255) ne sont pas égales, les quotients (1,15 puis environ 1,11) non plus.</p>`,
          visuel: { type: 'suite', n: [0, 10], y: [0, 60000], choisi: 5, axes: ['n (années)', 'capital (€)'], u: (k, p) => (p.x0 + 10 * p.b) * 1.1 ** k - 10 * p.b,
            params: [{ id: 'x0', nom: 'capital initial $x_0$', min: 0, max: 10000, pas: 1000, val: 5000, unite: ' €' }, { id: 'b', nom: 'versement annuel', min: 0, max: 2000, pas: 500, val: 1000, unite: ' €' }],
            lecture: ({ n, u, p }) => r`$x_{${n}} ${eq(u, 0)} ${fr(u, 0)}$ €<small>chaque année : on multiplie par 1,1 puis on ajoute ${nb(p.b)} €${p.b ? '' : ' (suite géométrique)'}</small>` } },
        { titre: "D'abord sans le second membre : l'équation homogène",
          texte: r`<p class="idee">On commence par oublier ce qu'on ajoute. Il reste une suite géométrique.</p>
            <div class="regle">$$(EH) \quad y_{n+1} = a\,y_n \qquad\Rightarrow\qquad y_n = a^{\,n}\,y_0$$</div>
            <p>$(EH)$ est l'<b>équation homogène associée</b>. Sa solution générale dépend d'un paramètre libre $y_0$ : il y a une infinité de solutions, une par valeur de départ.</p>
            <ul><li>$|a| < 1$ : $y_n \to 0$.</li><li>$|a| > 1$ : $(y_n)$ diverge.</li></ul>`,
          lignes: [
            [r`Capital à 10 % sans ajout.`, r`(EH) \quad y_{n+1} = 1{,}1\,y_n \;\Rightarrow\; y_n = y_0 \times 1{,}1^{\,n}`],
            [r`Une solution par valeur de $y_0$.`, r`y_0 = 1 \Rightarrow y_n = 1{,}1^{\,n} \qquad y_0 = 5\,000 \Rightarrow y_n = 5\,000 \times 1{,}1^{\,n}`],
            [r`Avec 5 000 € au départ, après 10 ans.`, r`1{,}1^{10} \times 5\,000 \approx 12\,969 \text{ €}`],
          ] },
        { titre: 'La solution générale : (EH) + une solution particulière',
          texte: r`<div class="regle">$$x_n = y_n + \bar{x}_n$$</div>
            <p>$y_n = a^{\,n} y_0$ est la solution générale de $(EH)$. $\bar{x}_n$ est <b>une</b> solution particulière de $(EC)$. On la cherche <b>de la même forme que le second membre</b> $u_n$ :</p>
            <ul><li>$u_n = c$ (constante) : chercher $\bar{x}_n = k$, une constante.</li>
            <li>$u_n = cn + d$ : chercher $\bar{x}_n = An + B$.</li>
            <li>$u_n$ polynôme de degré $p$ : chercher $\bar{x}_n$ polynôme de degré $p$.</li></ul>
            <p><b>La méthode en 4 temps :</b></p>
            <ol><li>Résoudre $(EH)$ : $y_n = a^{\,n} y_0$.</li><li>Trouver une solution particulière $\bar{x}_n$.</li><li>Additionner : $x_n = a^{\,n} y_0 + \bar{x}_n$.</li><li>Calculer $y_0$ avec la condition initiale, en $n = 0$.</li></ol>
            <div class="piege"><b>Piège.</b> $y_0$ n'est pas $x_0$. On le calcule à la fin, à partir de $x_0 = y_0 + \bar{x}_0$.</div>
            <p>Exemple de solution particulière quand le second membre n'est pas constant : $x_{n+1} = 2x_n + n$.</p>`,
          lignes: [
            [r`Second membre $u_n = n$, de la forme $cn + d$ : on cherche $\bar{x}_n = An + B$ et on remplace dans $(EC)$.`, r`A(n+1) + B = 2(An + B) + n`],
            [r`On range chaque côté : les $n$ d'une part, les constantes de l'autre.`, r`An + (A + B) = (2A + 1)\,n + 2B`],
            [r`Les deux côtés doivent être égaux pour tout $n$ : on identifie.`, r`A = 2A + 1 \qquad A + B = 2B`],
            [r`On résout.`, r`A = -1 \qquad B = -1 \qquad \bar{x}_n = -n - 1`],
          ] },
        { titre: 'Exemple résolu : capital à 10 % avec 1 000 € ajoutés par an',
          texte: r`<p>$(EC)$ : $x_{n+1} = 1{,}1\,x_n + 1\,000$, avec $x_0 = 5\,000$ €.</p>
            <p class="note">La constante $c = -10\,000$ est négative : elle n'a pas de sens financier, c'est un outil de calcul.</p>`,
          lignes: [
            [r`<b>1.</b> Équation homogène : suite géométrique de raison 1,1.`, r`y_n = y_0 \times 1{,}1^{\,n}`],
            [r`<b>2.</b> Second membre constant : on cherche une solution constante $\bar{x}_n = c$. Alors $x_{n+1}$ et $x_n$ valent tous les deux $c$.`, r`c = 1{,}1\,c + 1\,000`],
            [r`On regroupe les $c$ à gauche.`, r`-0{,}1\,c = 1\,000 \;\Rightarrow\; c = -10\,000`],
            [r`<b>3.</b> Solution générale.`, r`x_n = y_0 \times 1{,}1^{\,n} - 10\,000`],
            [r`<b>4.</b> Condition initiale, en $n = 0$.`, r`x_0 = y_0 - 10\,000 \;\Rightarrow\; y_0 = x_0 + 10\,000 = 15\,000`],
            [r`Formule finale.`, r`x_n = 15\,000 \times 1{,}1^{\,n} - 10\,000`],
            [r`Dans 10 ans.`, r`x_{10} = 15\,000 \times 1{,}1^{10} - 10\,000 \approx 28\,906 \text{ €}`],
          ],
          visuel: { type: 'suite', n: [0, 10], y: [0, 30000], choisi: 10, axes: ['n (années)', 'capital (€)'], u: k => 15000 * 1.1 ** k - 10000,
            lecture: ({ n, u }) => r`$x_{${n}} = 15\,000 \times 1{,}1^{${n}} - 10\,000 ${eq(u, 0)} ${fr(u, 0)}$ €<small>sans les versements, on aurait seulement $5\,000 \times 1{,}1^{${n}} ${eq(5000 * 1.1 ** n, 0)} ${fr(5000 * 1.1 ** n, 0)}$ €</small>` } },
        { titre: "Exemple résolu : l'épargne de M. Dupond",
          texte: r`<p>M. Dupond dispose de 200 000 € placés à 6 % par an. Chaque année, après les intérêts, il prélève 15 000 €. Quel sera son capital dans 10 ans ? Dans 20 ans ?</p>
            <p class="note">Le capital diminue : la première année, les intérêts ($6\,\% \times 200\,000 = 12\,000$ €) sont inférieurs au prélèvement. Il serait épuisé quand $1{,}06^{\,n} = 5$, soit $n = \dfrac{\ln 5}{\ln 1{,}06} \approx 27{,}6$ : au bout d'environ 28 ans.</p>`,
          lignes: [
            [r`Mise en équation : on multiplie par 1,06, puis on retire 15 000.`, r`(EC) \quad x_{n+1} = 1{,}06\,x_n - 15\,000 \qquad x_0 = 200\,000`],
            [r`<b>1.</b> Équation homogène.`, r`y_n = y_0 \times 1{,}06^{\,n}`],
            [r`<b>2.</b> Solution particulière constante $c$.`, r`c = 1{,}06\,c - 15\,000 \;\Rightarrow\; -0{,}06\,c = -15\,000 \;\Rightarrow\; c = \dfrac{15\,000}{0{,}06} = 250\,000`],
            [r`<b>3.</b> Solution générale. Le corrigé note $A$ la constante $y_0$.`, r`x_n = A \times 1{,}06^{\,n} + 250\,000`],
            [r`<b>4.</b> Condition initiale, en $n = 0$.`, r`A + 250\,000 = 200\,000 \;\Rightarrow\; A = -50\,000`],
            [r`Formule finale.`, r`x_n = 250\,000 - 50\,000 \times 1{,}06^{\,n}`],
            [r`Dans 10 ans, avec $1{,}06^{10} \approx 1{,}79085$.`, r`x_{10} \approx 250\,000 - 89\,542 = 160\,458 \text{ €}`],
            [r`Dans 20 ans, avec $1{,}06^{20} \approx 3{,}20714$.`, r`x_{20} \approx 250\,000 - 160\,357 = 89\,643 \text{ €}`],
          ],
          visuel: { type: 'suite', n: [0, 27], y: [0, 210000], choisi: 10, axes: ['n (années)', 'capital (€)'], u: k => 250000 - 50000 * 1.06 ** k,
            lecture: ({ n, u }) => r`$x_{${n}} = 250\,000 - 50\,000 \times 1{,}06^{${n}} ${eq(u, 0)} ${fr(u, 0)}$ €<small>le capital fond de plus en plus vite</small>` } },
        { titre: 'Exemple résolu : les abonnés de NutriBox',
          texte: r`<p>NutriBox compte 2 000 abonnés au mois 0. Chaque mois, 15 % des abonnés résilient et 600 nouveaux clients arrivent. $u_n$ est le nombre d'abonnés au début du mois $n$.</p>
            <p>L'étude de cas suit la même méthode avec d'autres mots : la solution particulière s'appelle « solution constante $c$ », et on pose $v_n = u_n - c$.</p>
            <p class="idee">Quand $|a| < 1$, la suite tend vers la solution constante $c$, quel que soit le point de départ.</p>
            <p class="note">À 4 000 abonnés, les départs (15 % de 4 000, soit 600) compensent exactement les 600 arrivées. Règle les curseurs : le niveau de long terme vaut (nouveaux abonnés) ÷ (taux de résiliation).</p>`,
          lignes: [
            [r`Il reste 85 % des abonnés, plus 600 nouveaux.`, r`u_{n+1} = 0{,}85\,u_n + 600 \qquad u_0 = 2\,000`],
            [r`Solution constante.`, r`c = 0{,}85\,c + 600 \;\Rightarrow\; 0{,}15\,c = 600 \;\Rightarrow\; c = 4\,000`],
            [r`On pose $v_n = u_n - 4\,000$ et on calcule $v_{n+1}$.`, r`v_{n+1} = 0{,}85\,u_n + 600 - 4\,000 = 0{,}85\,u_n - 3\,400`],
            [r`On factorise par 0,85, car $3\,400 = 0{,}85 \times 4\,000$.`, r`v_{n+1} = 0{,}85\,(u_n - 4\,000) = 0{,}85\,v_n`],
            [r`$(v_n)$ est géométrique de raison 0,85 et de premier terme $v_0 = 2\,000 - 4\,000 = -2\,000$.`, r`v_n = -2\,000 \times 0{,}85^{\,n}`],
            [r`On revient à $u_n = v_n + 4\,000$.`, r`u_n = 4\,000 - 2\,000 \times 0{,}85^{\,n}`],
            [r`Comme $|0{,}85| < 1$, on a $0{,}85^{\,n} \to 0$.`, r`\lim u_n = 4\,000`],
          ],
          visuel: { type: 'suite', n: [0, 24], y: [0, 8500], choisi: 12, axes: ['n (mois)', 'abonnés'],
            u: (k, p) => { const c = p.N / (p.t / 100); return c + (2000 - c) * (1 - p.t / 100) ** k; }, limite: p => p.N / (p.t / 100),
            params: [{ id: 't', nom: 'taux de résiliation', min: 15, max: 30, pas: 5, val: 15, unite: ' %' }, { id: 'N', nom: 'nouveaux abonnés par mois', min: 300, max: 1200, pas: 100, val: 600 }],
            lecture: ({ n, u, p }) => r`mois ${n} : $u_{${n}} ${eq(u, 0)} ${fr(u, 0)}$ abonnés<small>niveau de long terme : $\dfrac{${fr(p.N)}}{${fr(p.t / 100)}} = ${fr(p.N / (p.t / 100), 0)}$ abonnés</small>` } },
        { titre: 'À toi',
          question: { enonce: r`On considère $x_{n+1} = 0{,}5\,x_n + 100$ avec $x_0 = 50$. Pour tout $n$ :`, choix: [r`$x_n = 200 - 150 \times 0{,}5^{\,n}$`, r`$x_n = 50 \times 0{,}5^{\,n} + 200$`, r`$x_n = 200 + 150 \times 0{,}5^{\,n}$`], bonne: 0,
            pourquoi: [r`$c = 0{,}5\,c + 100$ donne $c = 200$. Puis $x_0 = y_0 + 200 = 50$, donc $y_0 = -150$.`,
              r`Tu as pris $y_0 = x_0 = 50$. En $n = 0$, cette formule donne 250, pas 50.`,
              r`Erreur de signe : $y_0 = x_0 - c = 50 - 200 = -150$. Vérifie en $n = 0$ : ta formule donne 350.`] } },
      ],
      formules: [
        { tex: r`(EC) \quad x_{n+1} = a\,x_n + u_n`, quand: 'Suite récurrente linéaire d\'ordre 1 : équation complète, de second membre uₙ.', mots: 'récurrente linéaire ordre équation complète EC' },
        { tex: r`(EH) \quad y_{n+1} = a\,y_n \;\Rightarrow\; y_n = a^{\,n}\,y_0`, quand: 'Équation homogène associée : sa solution générale est une suite géométrique.', mots: 'homogène EH géométrique' },
        { tex: r`x_n = y_n + \bar{x}_n`, quand: 'Solution générale de (EC) : solution générale de (EH) + une solution particulière de (EC).', mots: 'solution générale particulière structure' },
        { tex: r`c = a\,c + b \iff c = \dfrac{b}{1 - a}`, quand: 'Solution particulière constante quand le second membre est une constante b (a ≠ 1).', mots: 'solution constante particulière point fixe' },
        { tex: r`x_n = (x_0 - c)\,a^{\,n} + c`, quand: 'Résultat final quand le second membre est constant. Si |a| < 1, la suite tend vers c.', mots: 'arithmético-géométrique formule finale limite' },
      ],
      cartes: [
        { recto: r`Que désignent $(EC)$ et $(EH)$ ?`, verso: r`$(EC)$ : $x_{n+1} = a\,x_n + u_n$, l'équation complète. $(EH)$ : $y_{n+1} = a\,y_n$, l'équation homogène associée.` },
        { recto: r`Solution générale de $(EH)$ : $y_{n+1} = a\,y_n$ ?`, verso: r`$y_n = a^{\,n}\,y_0$, une suite géométrique de raison $a$.` },
        { recto: r`Structure de la solution générale de $(EC)$ ?`, verso: r`$x_n = y_n + \bar{x}_n$ : solution générale de $(EH)$ plus une solution particulière de $(EC)$.` },
        { recto: r`Second membre constant : quelle solution particulière chercher ?`, verso: r`Une constante $c$, qui vérifie $c = a\,c + b$.` },
        { recto: r`$u_{n+1} = 0{,}85\,u_n + 600$ : vers quoi tend la suite ?`, verso: r`Vers la solution constante $c = \dfrac{600}{0{,}15} = 4\,000$, car $|0{,}85| < 1$.` },
      ],
    },
  ],

  /* ==================================================================== */
  questions: [
    // Vocabulaire
    { id: 'b1', notion: 'bases', enonce: r`Le bénéfice d'une entreprise vaut $u_n = 2\,000 + 100n - 3n^{2}$ (en k€) l'année $n$. La suite $(u_n)$ est :`, choix: [r`ni croissante ni décroissante : elle monte jusqu'à $u_{17}$, puis baisse`, r`ni croissante ni décroissante : elle monte jusqu'à $u_{16}$, puis baisse`, r`strictement croissante, car on ajoute $100n$ à chaque rang`], bonne: 0,
      pourquoi: [r`$u_{n+1} - u_n = 97 - 6n$ : positif tant que $n \le 16$, donc $u_{17} > u_{16}$ ; négatif dès $n = 17$, donc $u_{18} < u_{17}$. Le maximum est $u_{17}$.`, r`Décalage d'indice : $u_{17} - u_{16} = 97 - 6 \times 16 = 1 > 0$, la suite monte encore entre $u_{16}$ et $u_{17}$ (2 832 puis 2 833 k€).`, r`Le terme $-3n^{2}$ finit par l'emporter sur $100n$ : $u_{18} - u_{17} = 97 - 102 = -5 < 0$. La suite n'est donc pas croissante.`],
      correction: [[r`On calcule l'écart entre deux termes consécutifs.`, r`u_{n+1} - u_n = 100 - 3\big[(n+1)^{2} - n^{2}\big] = 100 - 3(2n + 1) = 97 - 6n`], [r`Il est positif tant que $6n < 97$, c'est-à-dire $n \le 16$.`, r`u_{17} - u_{16} = 1 > 0 \qquad u_{18} - u_{17} = -5 < 0`], [r`La suite monte jusqu'à $u_{17}$, puis descend : elle n'est pas monotone.`, '']] },
    { id: 'b2', notion: 'bases', enonce: r`La suite $u_n = 2 + \dfrac{(-1)^n}{n+1}$ est :`, choix: ['bornée, mais ni croissante ni décroissante', 'décroissante et minorée par 2', r`non bornée, car $(-1)^n$ n'a pas de limite`], bonne: 0,
      pourquoi: [r`Elle vaut 3 ; 1,5 ; 2,33 ; 1,75… Elle reste entre $u_1 = 1{,}5$ et $u_0 = 3$, mais elle descend puis remonte à chaque rang.`, r`Tu as pensé que la fraction ne faisait que diminuer. Mais elle change de signe : $u_1 = 2 - \dfrac{1}{2} = 1{,}5 < 2$, et $u_2 = 2{,}33 > u_1$.`, r`Ne pas avoir de limite ne veut pas dire être non bornée : ici $\left|\dfrac{(-1)^n}{n+1}\right| \le 1$, donc $1 \le u_n \le 3$.`],
      correction: [[r`Premiers termes.`, r`u_0 = 3 \qquad u_1 = 1{,}5 \qquad u_2 \approx 2{,}33 \qquad u_3 = 1{,}75`], [r`Ça monte et ça descend : pas monotone. Mais la fraction est entre $-1$ et $1$.`, r`1 \le u_n \le 3`]] },
    { id: 'b3', notion: 'bases', enonce: r`La suite $u_n = \dfrac{2n + 3}{n + 1}$ est :`, choix: [r`décroissante, minorée par $2$ et majorée par $3$`, r`croissante et majorée par $2$`, r`non bornée, car $2n + 3$ dépasse tout nombre`], bonne: 0,
      pourquoi: [r`$u_n = 2 + \dfrac{1}{n+1}$ : on ajoute à 2 une quantité positive qui diminue. Donc $2 < u_n \le u_0 = 3$, et la suite décroît.`, r`Elle se rapproche bien de 2, mais <b>par au-dessus</b> : $u_0 = 3$, $u_1 = 2{,}5$, $u_2 \approx 2{,}33$… Elle descend vers 2.`, r`Le numérateur grandit, mais le dénominateur aussi : leur quotient reste entre 2 et 3. Il faut regarder la fraction entière, pas un morceau.`],
      correction: [[r`On fait apparaître 2.`, r`\dfrac{2n + 3}{n + 1} = \dfrac{2(n + 1) + 1}{n + 1} = 2 + \dfrac{1}{n+1}`], [r`$\dfrac{1}{n+1}$ est positif, vaut 1 en $n = 0$ et diminue.`, r`2 < u_n \le 3, \quad (u_n) \text{ décroissante}`]] },
    { id: 'b4', notion: 'bases', enonce: r`La suite $u_n = (-2)^n$ est :`, choix: ['ni majorée ni minorée', r`minorée par $-2$, mais non majorée`, r`minorée par $0$, car $|u_n| = 2^n$ est positif`], bonne: 0,
      pourquoi: [r`Les termes valent 1, −2, 4, −8, 16, −32… Les rangs pairs dépassent tout plafond, les rangs impairs passent sous tout plancher.`, r`Tu t'es arrêté aux premiers termes. $u_3 = -8 < -2$, $u_5 = -32$… Les termes de rang impair descendent sans limite.`, r`C'est $|u_n|$ qui est positif, pas $u_n$ : $u_1 = -2 < 0$. Un minorant doit être sous <b>tous</b> les termes.`] },
    { id: 'b5', notion: 'bases', enonce: r`On sait seulement que $|u_n| \le 5$ pour tout entier $n$. Que peut-on en conclure ?`, choix: [r`$(u_n)$ est bornée, mais on ne sait pas si elle converge`, r`$(u_n)$ est bornée, donc elle converge`, r`$(u_n)$ est majorée par 5, mais on ne sait pas si elle est minorée`], bonne: 0,
      pourquoi: [r`$|u_n| \le 5$ veut dire $-5 \le u_n \le 5$ : majorée et minorée. Mais bornée n'implique pas convergente : $5 \times (-1)^n$ vérifie l'inégalité et diverge.`, r`C'est la réciproque fausse du cours : bornée n'implique pas convergente. Contre-exemple : $u_n = 5 \times (-1)^n$.`, r`$|u_n| \le 5$ donne les deux côtés à la fois : $-5 \le u_n \le 5$. La suite est donc aussi minorée, par $-5$.`] },
    { id: 'b6', notion: 'bases', enonce: r`Une suite à termes strictement positifs vérifie $\dfrac{u_{n+1}}{u_n} < 1$ pour tout entier $n$. Alors :`, choix: [r`elle est strictement décroissante, sans qu'on sache si elle tend vers $0$`, r`elle est strictement décroissante et tend vers $0$`, r`elle est strictement croissante, car le quotient est positif`], bonne: 0,
      pourquoi: [r`Comme $u_n > 0$, $u_{n+1} < u_n$ : elle décroît. Mais rien n'impose la limite 0 : $u_n = 1 + \dfrac{1}{n+1}$ vérifie l'hypothèse et tend vers 1.`, r`Le quotient est sous 1 mais peut se rapprocher de 1 : la suite peut ralentir et se stabiliser au-dessus de 0. Contre-exemple : $1 + \dfrac{1}{n+1}$, qui tend vers 1.`, r`Le quotient est positif parce que les termes le sont. Ce qui compte, c'est qu'il soit <b>plus petit que 1</b> : chaque terme est une fraction du précédent.`] },
    { id: 'b7', notion: 'bases', enonce: r`Un compte rémunéré à 5 % prélève 20 € de frais chaque année, après le versement des intérêts : $u_0 = 1\,000$ et $u_{n+1} = 1{,}05\,u_n - 20$. Le capital $u_2$ vaut :`, choix: ['1 061,50 €', '1 060 €', '1 082,50 €'], bonne: 0,
      pourquoi: [r`$u_1 = 1\,050 - 20 = 1\,030$, puis $u_2 = 1{,}05 \times 1\,030 - 20 = 1\,061{,}50$ €.`, r`Tu as ajouté 30 € par an (50 € d'intérêts moins 20 € de frais). Mais la deuxième année, les intérêts portent sur 1 030 €, pas sur 1 000 €.`, r`Tu as appliqué deux fois le taux, puis retiré les frais une seule fois ($1\,000 \times 1{,}05^{2} - 20$). Les frais tombent <b>chaque</b> année.`],
      correction: [[r`On applique la règle à $u_0$.`, r`u_1 = 1{,}05 \times 1\,000 - 20 = 1\,030`], [r`On l'applique de nouveau, à $u_1$.`, r`u_2 = 1{,}05 \times 1\,030 - 20 = 1\,061{,}50`]] },
    { id: 'b8', notion: 'bases', enonce: r`Une suite est une fonction de $\mathbb{N}$ dans $\mathbb{R}$. Laquelle de ces formules ne définit <b>pas</b> une suite $(u_n)_{n \in \mathbb{N}}$ ?`, choix: [r`$u_n = \dfrac{1}{n - 3}$`, r`$u_n = \sqrt{n}$`, r`$u_n = \dfrac{(-1)^n}{n + 1}$`], bonne: 0,
      pourquoi: [r`En $n = 3$, on diviserait par 0 : $u_3$ n'existe pas. Or une suite doit associer un réel à <b>chaque</b> entier naturel.`, r`$n \ge 0$ pour tout entier naturel : $\sqrt{n}$ existe toujours ($\sqrt{0} = 0$).`, r`$n + 1 \ge 1$ ne s'annule jamais : chaque terme existe. Le $(-1)^n$ fait seulement changer le signe.`] },
    { id: 'bg1', notion: 'bases', gen: () => {
      let a, b, c, u1, u2;
      do { a = entier(1, 5); b = tirer([-2, -1, 2, 3]); c = tirer([-4, -3, -2, -1, 1, 2, 3, 4, 5]); u1 = b * a + c; u2 = b * u1 + c; } while (new Set([u2, u1, b * u1]).size < 3);
      return { enonce: r`La suite $(u_n)$ est définie par $u_0 = ${a}$ et $u_{n+1} = ${b === -1 ? '-' : b}\,u_n ${sig(c)}$. Alors $u_2$ vaut :`,
        choix: [`$${u2}$`, `$${u1}$`, `$${b * u1}$`], bonne: 0,
        pourquoi: [r`$u_1 = ${u1}$, puis $u_2 = ${b} \times ${par(u1)} ${sig(c)} = ${u2}$.`, r`C'est $u_1$. Il faut appliquer la règle une deuxième fois, à partir de $u_1$.`, r`Tu as bien multiplié $u_1$ par $${b}$, mais tu as oublié le « $${sig(c)}$ » à la deuxième étape.`],
        correction: [[r`On applique la règle à $u_0$.`, r`u_1 = ${b} \times ${a} ${sig(c)} = ${u1}`], [r`On l'applique de nouveau, à $u_1$.`, r`u_2 = ${b} \times ${par(u1)} ${sig(c)} = ${u2}`]] };
    } },
    { id: 'bg2', notion: 'bases', gen: () => {
      let b, c;
      do { b = entier(-6, 6); c = entier(-9, 9); } while (b === 0 || b === -1 || c === 0);
      const bn = `${b === 1 ? '+ ' : b === -1 ? '- ' : sig(b)}n`, plus = k => (k ? ` ${sig(k)}` : '');
      return { enonce: r`On considère la suite $u_n = n^{2} ${bn} ${sig(c)}$. Pour tout entier $n$, on a :`,
        choix: [r`$u_{n+1} = u_n + 2n${plus(b + 1)}$`, r`$u_{n+1} = u_n + 2n${plus(b)}$`, r`$u_{n+1} = u_n${plus(b + 1)}$`], bonne: 0,
        pourquoi: [r`$u_{n+1} - u_n = (n+1)^{2} - n^{2} ${sig(b)} = 2n + 1 ${sig(b)} = 2n${plus(b + 1)}$.`,
          r`Tu as oublié le $+\,1$ de $(n+1)^{2} = n^{2} + 2n + 1$.`,
          r`Tu as écrit $(n+1)^{2} = n^{2} + 1$. Or $(n+1)^{2} = n^{2} + 2n + 1$ : il manque le terme $2n$.`],
        correction: [[r`On remplace $n$ par $n + 1$.`, r`u_{n+1} = (n+1)^{2} ${b === 1 ? '+ ' : sig(b)}(n+1) ${sig(c)}`], [r`On développe et on soustrait $u_n$ : la constante ${c} disparaît.`, r`u_{n+1} - u_n = 2n + 1 ${sig(b)} = 2n${plus(b + 1)}`]] };
    } },

    // Suites arithmétiques
    { id: 'a1', notion: 'arith', source: 'prof', num: 101, enonce: r`$(u_n)$ est une suite arithmétique de premier terme $u_0$ et de raison $r$. Si $u_0 = -2$ et $r = 3$, alors $u_4$ est égal à :`, choix: ['$7$', '$12$', '$10$'], bonne: 2,
      pourquoi: [r`C'est $u_3$ : tu t'es arrêté une étape trop tôt. De $u_0$ à $u_4$, on ajoute 4 fois la raison.`, r`Tu as calculé $4 \times 3$ en oubliant le premier terme : $u_4 = u_0 + 4r = -2 + 12$.`, r`$u_4 = u_0 + 4r = -2 + 4 \times 3 = 10$.`] },
    { id: 'a2', notion: 'arith', source: 'prof', num: 102, enonce: r`$(u_n)$ est une suite arithmétique de raison $r$. Si $u_1 = -5$ et $u_2 = 2$, alors $r$ est égal à :`, choix: ['$7$', '$-3$', '$-7$'], bonne: 0,
      pourquoi: [r`$r = u_2 - u_1 = 2 - (-5) = 7$.`, r`Tu as additionné les deux termes. La raison est la <b>différence</b> $u_2 - u_1$, et soustraire $-5$ revient à ajouter 5.`, r`Tu as calculé $u_1 - u_2$. La raison est « le suivant moins le précédent » : $u_2 - u_1$.`] },
    { id: 'a3', notion: 'arith', source: 'prof', num: 103, enonce: r`$(u_n)$ est une suite arithmétique. Si $u_3 = 2$ et $u_4 = 5$, alors $u_5$ est égal à :`, choix: ['$7$', '$8$', '$9$'], bonne: 1,
      pourquoi: [r`Tu as additionné $u_3 + u_4$. Il faut ajouter la raison $r = 5 - 2 = 3$ à $u_4$.`, r`$r = u_4 - u_3 = 3$, donc $u_5 = 5 + 3 = 8$.`, r`La raison vaut $u_4 - u_3 = 3$, et on l'ajoute une seule fois à $u_4$ : $5 + 3 = 8$, pas 9.`] },
    { id: 'a4', notion: 'arith', enonce: r`On pose $u_0 = 3$ et $u_{n+1} = u_n + 4$ pour tout $n$. À partir de quel rang a-t-on $u_n > 100$ ?`, choix: [r`$n = 25$`, r`$n = 24$`, r`$n = 26$`], bonne: 0,
      pourquoi: [r`$3 + 4n > 100 \iff n > 24{,}25$ : le premier entier est 25 ($u_{25} = 103$).`, r`$u_{24} = 3 + 96 = 99$ : pas encore au-dessus de 100. On prend l'entier <b>suivant</b> $24{,}25$.`, r`Tu as oublié le premier terme : $4n > 100$ donne 26. Or $u_n = 3 + 4n$, et $u_{25} = 103$ suffit déjà.`],
      correction: [[r`La suite est arithmétique de raison 4.`, r`u_n = 3 + 4n`], [r`On résout l'inéquation.`, r`3 + 4n > 100 \iff n > \dfrac{97}{4} = 24{,}25`], [r`Premier entier qui convient, et vérification.`, r`n = 25 \qquad u_{24} = 99 \qquad u_{25} = 103`]] },
    { id: 'a5', notion: 'arith', enonce: r`$(u_n)$ est arithmétique de premier terme $u_0 = 15$ et de raison $r = -2$. Son 20e terme, c'est-à-dire $u_{19}$, vaut :`, choix: ['$-23$', '$-25$', '$53$'], bonne: 0,
      pourquoi: [r`$u_{19} = 15 - 2 \times 19 = -23$.`, r`C'est $u_{20}$, le 21e terme. La suite part de $u_0$ : son 20e terme est $u_{19}$.`, r`Erreur de signe : la raison est négative, on <b>retire</b> $2 \times 19 = 38$ à 15.`],
      correction: [[r`Forme explicite.`, r`u_n = 15 - 2n`], [r`Le 20e terme est celui de rang 19.`, r`u_{19} = 15 - 2 \times 19 = 15 - 38 = -23`]] },
    { id: 'a6', notion: 'arith', enonce: r`$(u_n)$ est une suite arithmétique telle que $u_5 = 17$ et $u_{13} = 29$. Sa raison vaut :`, choix: [r`$1{,}5$`, '$12$', r`$\dfrac{2}{3}$`], bonne: 0,
      pourquoi: [r`$r = \dfrac{29 - 17}{13 - 5} = \dfrac{12}{8} = 1{,}5$.`, r`12 est l'écart total entre $u_5$ et $u_{13}$. Il se répartit sur $13 - 5 = 8$ étapes : il faut diviser par 8.`, r`Tu as divisé dans le mauvais sens : c'est l'écart entre les termes (12) divisé par l'écart entre les rangs (8).`],
      correction: [[r`Formule entre deux rangs.`, r`u_{13} = u_5 + (13 - 5)\,r`], [r`On remplace.`, r`29 = 17 + 8r`], [r`On isole $r$.`, r`r = \dfrac{12}{8} = 1{,}5`]] },
    { id: 'a7', notion: 'arith', enonce: r`$(u_n)$ est une suite arithmétique de raison $1{,}5$ telle que $u_5 = 17$. Alors $u_0$ vaut :`, choix: [r`$9{,}5$`, r`$24{,}5$`, r`$15{,}5$`], bonne: 0,
      pourquoi: [r`$u_0 = u_5 - 5r = 17 - 7{,}5 = 9{,}5$.`, r`Tu as ajouté $5r$ : c'est $u_{10}$. Pour revenir vers $u_0$, on <b>retire</b> 5 fois la raison.`, r`Tu n'as retiré la raison qu'une fois : c'est $u_4$. De $u_5$ à $u_0$, il y a 5 étapes.`],
      correction: [[r`De $u_0$ à $u_5$, on ajoute 5 fois la raison.`, r`u_5 = u_0 + 5r`], [r`On isole $u_0$.`, r`u_0 = 17 - 5 \times 1{,}5 = 9{,}5`]] },
    { id: 'a8', notion: 'arith', enonce: r`La suite définie par $u_0 = 11$ et $u_{n+1} = -u_n + 3$ est-elle arithmétique ?`, choix: [r`Non : $u_1 - u_0 = -19$ alors que $u_2 - u_1 = 19$`, r`Oui, de raison $3$`, r`Oui, de raison $-1$`], bonne: 0,
      pourquoi: [r`Les termes valent 11, −8, 11… Deux différences inégales suffisent à conclure.`, r`Le « $+\,3$ » ne suffit pas : il faudrait $u_{n+1} = u_n + 3$. Ici c'est $-u_n$, on change le signe avant d'ajouter 3.`, r`$-1$ est le coefficient devant $u_n$, pas une raison. Les termes 11, −8, 11… n'ont pas une différence constante.`],
      correction: [[r`On calcule les premiers termes.`, r`u_1 = -11 + 3 = -8 \qquad u_2 = 8 + 3 = 11`], [r`On compare deux différences consécutives.`, r`u_1 - u_0 = -19 \qquad u_2 - u_1 = 19`], [r`Elles ne sont pas égales : la suite n'est pas arithmétique.`, '']] },
    { id: 'a9', notion: 'arith', enonce: r`La suite définie par $u_0 = -3$ et $u_{n+1} = \dfrac{4u_n + 3}{2}$ est-elle arithmétique ?`, choix: [r`Non : $u_1 - u_0 = -1{,}5$ alors que $u_2 - u_1 = -3$`, r`Oui, de raison $\dfrac{3}{2}$`, r`Oui, de raison $2$`], bonne: 0,
      pourquoi: [r`Les termes valent −3 ; −4,5 ; −7,5… Deux différences inégales suffisent à conclure.`, r`$\dfrac{4u_n + 3}{2} = 2u_n + \dfrac{3}{2}$ : le coefficient devant $u_n$ est 2, pas 1. Ce n'est pas $u_n + \dfrac{3}{2}$.`, r`2 est le coefficient devant $u_n$, pas une raison. Les termes −3 ; −4,5 ; −7,5 n'ont pas une différence constante.`],
      correction: [[r`On calcule les premiers termes.`, r`u_1 = \dfrac{-12 + 3}{2} = -4{,}5 \qquad u_2 = \dfrac{-18 + 3}{2} = -7{,}5`], [r`On compare deux différences consécutives.`, r`u_1 - u_0 = -1{,}5 \qquad u_2 - u_1 = -3`], [r`Elles ne sont pas égales : la suite n'est pas arithmétique.`, '']] },
    { id: 'a10', notion: 'arith', enonce: r`Anaïs rembourse 20 € en janvier 2026, puis 2 € de plus chaque mois (22 € en février, 24 € en mars…) jusqu'en septembre 2027 inclus. On note $u_n$ le montant du $n$-ième mois, avec $u_1 = 20$. En septembre 2027, elle rembourse :`, choix: ['60 €', '62 €', '58 €'], bonne: 0,
      pourquoi: [r`Septembre 2027 est le 21e mois : $u_{21} = 20 + 2 \times 20 = 60$ €.`, r`Tu as utilisé $u_n = 20 + 2n$, valable si la suite partait de $u_0$. Elle part de $u_1$ : $u_n = 20 + 2(n - 1)$.`, r`Septembre 2027 est le 21e mois (12 mois en 2026, puis 9 en 2027), pas le 20e.`],
      correction: [[r`Suite arithmétique de raison 2 qui commence à $u_1$.`, r`u_n = u_1 + (n - 1)\,r = 20 + 2(n - 1) = 18 + 2n`], [r`Rang de septembre 2027.`, r`n = 12 + 9 = 21`], [r`On remplace.`, r`u_{21} = 18 + 2 \times 21 = 60 \text{ €}`]] },
    { id: 'a11', notion: 'arith', enonce: r`Un capital placé à <b>intérêts simples</b> vaut 1 150 € au bout de 3 ans et 1 250 € au bout de 5 ans. Le taux annuel est de :`, choix: ['5 %', 'environ 4,3 %', '10 %'], bonne: 0,
      pourquoi: [r`Les intérêts sont de $\dfrac{100}{2} = 50$ € par an, le capital initial est $1\,150 - 3 \times 50 = 1\,000$ €, et $\dfrac{50}{1\,000} = 5\,\%$.`, r`Tu as rapporté les 50 € d'intérêts au capital de l'année 3 (1 150 €). À intérêts simples, le taux s'applique au capital <b>initial</b>, qu'il faut retrouver.`, r`100 € est l'écart sur <b>deux</b> ans : il faut le diviser par $5 - 3 = 2$ pour avoir les intérêts d'une année.`],
      correction: [[r`Modèle arithmétique : raison = intérêts annuels.`, r`r = \dfrac{1\,250 - 1\,150}{5 - 3} = 50`], [r`Capital initial.`, r`u_0 = u_3 - 3r = 1\,150 - 150 = 1\,000`], [r`Taux.`, r`t = \dfrac{50}{1\,000} = 5\,\%`]] },
    { id: 'a12', notion: 'arith', enonce: r`$(u_n)$ est une suite arithmétique avec $u_3 = 40$ et $u_{10} = 12$. Laquelle de ces affirmations est vraie ?`, choix: [r`elle est strictement décroissante, et $u_n < 0$ à partir de $n = 14$`, r`elle est strictement décroissante, et $u_n < 0$ à partir de $n = 13$`, r`elle est strictement décroissante, mais ses termes restent positifs`], bonne: 0,
      pourquoi: [r`$r = -4$ et $u_0 = 52$, donc $u_n = 52 - 4n$. $u_{13} = 0$ (pas encore négatif), $u_{14} = -4 < 0$.`, r`$u_{13} = 52 - 52 = 0$ : c'est nul, pas strictement négatif. Il faut aller jusqu'à $n = 14$.`, r`Une raison négative retire 4 à chaque rang, sans fin : la suite tend vers $-\infty$ et finit forcément sous 0.`],
      correction: [[r`Raison.`, r`r = \dfrac{12 - 40}{10 - 3} = -4`], [r`Premier terme et forme explicite.`, r`u_0 = 40 + 3 \times 4 = 52 \qquad u_n = 52 - 4n`], [r`Signe.`, r`52 - 4n < 0 \iff n > 13 \qquad u_{14} = -4`]] },
    { id: 'ag1', notion: 'arith', gen: () => {
      let a, d, k;
      do { a = entier(-9, 15); d = tirer([-5, -4, -3, -2, 2, 3, 4, 5, 6]); k = entier(8, 30); } while (a === 0 || a + d === 0);
      const v = [a + (k - 1) * d, a + k * d, (k - 1) * d];
      return { enonce: r`$(u_n)$ est une suite arithmétique de premier terme $u_0 = ${a}$ et de raison $r = ${d}$. Son ${k}e terme vaut :`, choix: v.map(x => `$${x}$`), bonne: 0,
        pourquoi: [r`La suite part de $u_0$ : son ${k}e terme est $u_{${k - 1}} = ${a} + ${k - 1} \times ${par(d)} = ${v[0]}$.`,
          r`C'est $u_{${k}}$, le ${k + 1}e terme. Comme la suite commence à $u_0$, le ${k}e terme a pour rang ${k - 1}.`,
          r`Tu as bien pris le rang ${k - 1}, mais oublié le premier terme : $u_{${k - 1}} = u_0 + ${k - 1}\,r$, avec $u_0 = ${a}$.`],
        correction: [[r`La suite part de $u_0$ : le ${k}e terme est celui de rang ${k - 1}.`, r`${k}\text{e terme} = u_{${k - 1}}`], [r`Terme général d'une suite arithmétique.`, r`u_{${k - 1}} = u_0 + ${k - 1}\,r = ${a} + ${k - 1} \times ${par(d)} = ${v[0]}`]] };
    } },
    { id: 'ag2', notion: 'arith', gen: () => {
      const p = entier(2, 6), e = entier(2, 6), d = tirer([-4, -3, -2, -1.5, -.5, .5, 1.5, 2, 3, 4, 5]), up = entier(-10, 20), m = p + e, um = up + e * d;
      return { enonce: r`$(u_n)$ est une suite arithmétique telle que $u_{${p}} = ${fr(up)}$ et $u_{${m}} = ${fr(um)}$. Sa raison vaut :`, choix: [`$${fr(d)}$`, `$${fr(um - up)}$`, `$${fr(-d)}$`], bonne: 0,
        pourquoi: [r`$r = \dfrac{u_{${m}} - u_{${p}}}{${m} - ${p}} = \dfrac{${fr(um - up)}}{${e}} = ${fr(d)}$.`,
          r`C'est l'écart total entre les deux termes. Il se répartit sur $${m} - ${p} = ${e}$ étapes : il faut diviser par ${e}.`,
          r`Erreur de signe : on calcule $u_{${m}} - u_{${p}}$, le terme de plus grand rang moins l'autre.`],
        correction: [[r`Formule entre deux rangs.`, r`u_{${m}} = u_{${p}} + (${m} - ${p})\,r`], [r`On remplace.`, r`${fr(um)} = ${fr(up)} + ${e}r`], [r`On isole $r$.`, r`r = \dfrac{${fr(um)} - ${par(up)}}{${e}} = \dfrac{${fr(um - up)}}{${e}} = ${fr(d)}`]] };
    } },
    { id: 'ag3', notion: 'arith', gen: () => {
      let C, t, m, i, x, n;
      do { C = tirer([1000, 2000, 4000, 5000, 8000]); t = tirer([2, 2.5, 3, 4, 6, 7]); m = tirer([1.3, 1.5, 1.8, 2]); i = C * t / 100; x = (m - 1) * 100 / t; n = Math.ceil(x - 1e-9); } while (Math.abs(x - Math.round(x)) < 1e-9);
      const K = C * m, faux = Math.ceil(K / i - 1e-9);
      return { enonce: r`On place ${nb(C)} € au taux annuel de ${nb(t)} % à <b>intérêts simples</b>. Au bout de combien d'années entières le capital atteindra-t-il au moins ${nb(K)} € ?`,
        choix: [`${n} ans`, `${n - 1} ans`, `${faux} ans`], bonne: 0,
        pourquoi: [r`Les intérêts sont de ${eur(i)} par an et il en faut ${eur(K - C)} : $\dfrac{${fr(K - C)}}{${fr(i)}} \approx ${fr(x)}$, donc ${n} ans.`,
          r`Au bout de ${n - 1} ans, le capital n'est que de ${eur(C + (n - 1) * i)} : il manque encore de l'argent. On arrondit à l'entier <b>supérieur</b>.`,
          r`Tu as divisé ${nb(K)} € par les intérêts annuels, comme si le capital partait de 0. Les intérêts n'ont à apporter que ${eur(K - C)}.`],
        correction: [[r`Intérêts annuels (toujours calculés sur le capital initial).`, r`${fr(C)} \times \dfrac{${fr(t)}}{100} = ${fr(i)}`], [r`On veut $u_n = ${fr(C)} + ${fr(i)}\,n \ge ${fr(K)}$.`, r`n \ge \dfrac{${fr(K)} - ${fr(C)}}{${fr(i)}} \approx ${fr(x)}`], [r`Premier entier qui convient.`, r`n = ${n}`]] };
    } },
    { id: 'ag4', notion: 'arith', gen: () => {
      let a, d, n;
      do { a = entier(2, 30); d = tirer([-3, -2, 2, 3, 4, 5]); n = entier(5, 15); } while (a + d === 0);
      const v = [a + (n - 1) * d, a + n * d, (n - 1) * d];
      return { enonce: r`$(u_n)$ est une suite arithmétique qui commence à $u_1 = ${a}$, de raison $r = ${d}$. Alors $u_{${n}}$ vaut :`, choix: v.map(x => `$${x}$`), bonne: 0,
        pourquoi: [r`De $u_1$ à $u_{${n}}$, il y a ${n - 1} étapes : $u_{${n}} = ${a} + ${n - 1} \times ${par(d)} = ${v[0]}$.`,
          r`Tu as utilisé $u_n = u_0 + nr$, alors que la suite part de $u_1$. De $u_1$ à $u_{${n}}$, il n'y a que ${n - 1} étapes.`,
          r`Tu as oublié le premier terme $u_1 = ${a}$.`],
        correction: [[r`Formule à partir du rang $p = 1$.`, r`u_n = u_1 + (n - 1)\,r`], [r`On remplace.`, r`u_{${n}} = ${a} + ${n - 1} \times ${par(d)} = ${v[0]}`]] };
    } },

    // Suites géométriques
    { id: 'g1', notion: 'geo', source: 'prof', num: 104, enonce: r`$(u_n)$ est une suite géométrique de premier terme $u_0$ et de raison $q$. Si $u_0 = 3$ et $q = 4$, alors $u_3$ est égal à :`, choix: ['$12$', '$48$', '$192$'], bonne: 2,
      pourquoi: [r`Tu as calculé $3 \times 4$ : c'est $u_1$. Pour $u_3$, on multiplie 3 fois par 4.`, r`C'est $u_2 = 4^2 \times 3$. Il manque une multiplication par 4.`, r`$u_3 = 4^3 \times 3 = 64 \times 3 = 192$.`] },
    { id: 'g2', notion: 'geo', source: 'prof', num: 105, enonce: r`$(u_n)$ est une suite géométrique de raison $q$. Si $u_1 = 5$ et $u_2 = 2$, alors $q$ est égal à :`, choix: ['$10$', r`$0{,}4$`, r`$2{,}5$`], bonne: 1,
      pourquoi: [r`Tu as multiplié les deux termes. La raison est le <b>quotient</b> $\dfrac{u_2}{u_1}$.`, r`$q = \dfrac{u_2}{u_1} = \dfrac{2}{5} = 0{,}4$.`, r`Tu as calculé $\dfrac{u_1}{u_2}$. C'est le suivant divisé par le précédent : $\dfrac{u_2}{u_1} = \dfrac{2}{5}$.`] },
    { id: 'g3', notion: 'geo', source: 'prof', num: 106, enonce: r`$(u_n)$ est une suite géométrique. Si $u_3 = 2$ et $u_4 = 6$, alors $u_5$ est égal à :`, choix: ['$12$', '$18$', '$36$'], bonne: 1,
      pourquoi: [r`Tu as multiplié $u_3$ par $u_4$. Il faut multiplier $u_4$ par la raison $q = \dfrac{6}{2} = 3$.`, r`$q = \dfrac{u_4}{u_3} = 3$, donc $u_5 = 3 \times 6 = 18$.`, r`Tu as multiplié $u_4$ par lui-même. On multiplie par la raison $q = 3$, pas par 6.`] },
    { id: 'g4', notion: 'geo', source: 'prof', num: 107, enonce: r`Dans un placement à intérêts composés au taux annuel de 2 %, les capitaux disponibles au bout d'un an, de 2 ans, de 3 ans, …, de $n$ ans, sont les termes d'une suite géométrique de raison :`, choix: ['$2$', r`$0{,}02$`, r`$1{,}02$`], bonne: 2,
      pourquoi: [r`2 est le pourcentage. Multiplier par 2 doublerait le capital chaque année.`, r`0,02 est le taux. Multiplier par 0,02 ne laisserait que 2 % du capital. On garde le capital <b>et</b> on ajoute 2 % : on multiplie par 1,02.`, r`Augmenter de 2 %, c'est multiplier par $1 + \dfrac{2}{100} = 1{,}02$.`] },
    { id: 'g5', notion: 'geo', source: 'prof', num: 108, enonce: r`On place un capital de 10 000 euros à 4 % par an avec intérêts composés. Au bout de deux ans, le capital acquis est de :`, choix: ['10 800 euros', '10 816 euros', '10 400 euros'], bonne: 1,
      pourquoi: [r`Tu as ajouté deux fois 400 € : ce sont des intérêts simples. La deuxième année, les 4 % portent sur 10 400 €, soit 416 €.`, r`$10\,000 \times 1{,}04^{2} = 10\,816$.`, r`C'est le capital au bout d'<b>un</b> an. Il faut encore multiplier par 1,04.`],
      correction: [[r`+ 4 % par an : on multiplie par 1,04 chaque année.`, r`u_n = 10\,000 \times 1{,}04^{\,n}`], [r`Après un an.`, r`u_1 = 10\,000 \times 1{,}04 = 10\,400`], [r`Après deux ans.`, r`u_2 = 10\,400 \times 1{,}04 = 10\,816`]] },
    { id: 'g6', notion: 'geo', source: 'prof', num: 109, enonce: r`La production d'une entreprise augmente de 5 % chaque année. Au bout de 5 ans, elle aura augmenté d'environ :`, choix: ['25 %', '27 %', '28 %'], bonne: 2,
      pourquoi: [r`Tu as additionné 5 fois 5 %. Les hausses successives se multiplient : $1{,}05^{5}$.`, r`$1{,}05^{5} \approx 1{,}2763$, soit + 27,63 %. L'arrondi à l'unité est 28 %, pas 27 % : tu as tronqué au lieu d'arrondir.`, r`$1{,}05^{5} \approx 1{,}276$ : la production est multipliée par 1,276, soit une hausse d'environ 28 %.`],
      correction: [[r`+ 5 % par an : on multiplie par 1,05 chaque année.`, r`1{,}05^{5} \approx 1{,}2763`], [r`Hausse totale : ce qui dépasse 1.`, r`1{,}2763 - 1 = 0{,}2763 \approx 28\,\%`]] },
    { id: 'g7', notion: 'geo', source: 'prof', num: 110, enonce: r`Chaque année, la valeur d'un équipement informatique est multipliée par 0,8 (c'est-à-dire qu'il perd 20 % de sa valeur de l'année précédente). Au bout de 5 ans, il aura perdu :`, choix: ['100 % de sa valeur', 'environ 33 % de sa valeur', 'environ 67 % de sa valeur'], bonne: 2,
      pourquoi: [r`Tu as additionné 5 fois 20 %. Chaque baisse porte sur la valeur de l'année précédente, déjà réduite.`, r`33 % est ce qui <b>reste</b> ($0{,}8^{5} \approx 0{,}328$). La perte est le complément : $1 - 0{,}328$.`, r`$0{,}8^{5} \approx 0{,}328$ : il reste 32,8 % de la valeur, donc environ 67 % sont perdus.`],
      correction: [[r`Après 5 ans, la valeur est multipliée par :`, r`0{,}8^{5} = 0{,}32768`], [r`Part perdue.`, r`1 - 0{,}32768 = 0{,}67232 \approx 67\,\%`]] },
    { id: 'g8', notion: 'geo', enonce: r`On place 5 000 € à 5 % par an à intérêts composés. Au bout de combien d'années le capital dépasse-t-il 8 000 € pour la première fois ?`, choix: ['10 ans', '11 ans', '12 ans'], bonne: 0,
      pourquoi: [r`$u_n = 5\,000 \times 1{,}05^{\,n}$ : $u_9 \approx 7\,757$ € et $u_{10} \approx 8\,144$ €. C'est la 10e année.`, r`Tu as utilisé $1{,}05^{\,n-1}$, comme si le capital de départ était $u_1$. Ici $u_0 = 5\,000$ et $u_n = 5\,000 \times 1{,}05^{\,n}$ : $u_{10} \approx 8\,144$ € suffit.`, r`C'est le calcul à intérêts <b>simples</b> : 250 € par an, il en faut 3 000, soit 12 ans. À intérêts composés, les intérêts produisent eux-mêmes des intérêts : on y arrive plus vite.`],
      correction: [[r`Modèle géométrique de raison 1,05.`, r`u_n = 5\,000 \times 1{,}05^{\,n}`], [r`On teste à la calculatrice autour de la réponse.`, r`u_9 \approx 7\,757 < 8\,000 \qquad u_{10} \approx 8\,144 > 8\,000`]] },
    { id: 'g9', notion: 'geo', enonce: r`Une quantité baisse de 20 % chaque année. Sur trois ans, elle baisse au total d'environ :`, choix: ['48,8 %', '60 %', '51,2 %'], bonne: 0,
      pourquoi: [r`Elle est multipliée par $0{,}8^{3} = 0{,}512$ : il reste 51,2 %, elle a donc perdu 48,8 %.`, r`Les pourcentages ne s'additionnent pas : chaque baisse porte sur une valeur déjà réduite. $3 \times 20\,\%$ surestime la perte.`, r`$0{,}512$ est ce qui <b>reste</b> (51,2 %). La baisse est le complément : $1 - 0{,}512 = 0{,}488$.`],
      correction: [[r`Coefficient multiplicateur sur 3 ans.`, r`0{,}8^{3} = 0{,}512`], [r`Taux d'évolution.`, r`0{,}512 - 1 = -0{,}488, \text{ soit } -48{,}8\,\%`]] },
    { id: 'g10', notion: 'geo', enonce: r`$(u_n)$ est la suite géométrique de premier terme $u_0 = -500$ et de raison $q = 0{,}8$. Elle est :`, choix: [r`strictement croissante, et tend vers $0$`, r`strictement décroissante, car $0 < q < 1$`, r`strictement décroissante, et tend vers $-\infty$`], bonne: 0,
      pourquoi: [r`$-500$, $-400$, $-320$, $-256$… Chaque terme est plus grand que le précédent : on se rapproche de 0 par en dessous.`, r`« $0 < q < 1$ donne une suite décroissante » n'est vrai que si $u_0 > 0$. Avec $u_0 < 0$, multiplier par 0,8 rapproche de 0, donc fait <b>monter</b>.`, r`$|q| < 1$ : $0{,}8^{\,n}$ tend vers 0, donc $u_n = -500 \times 0{,}8^{\,n}$ aussi. Et elle monte : $-400 > -500$.`],
      correction: [[r`Premiers termes.`, r`u_0 = -500 \qquad u_1 = -400 \qquad u_2 = -320`], [r`Écart entre deux termes : $u_n < 0$, donc l'écart est positif.`, r`u_{n+1} - u_n = (0{,}8 - 1)\,u_n = -0{,}2\,u_n > 0`]] },
    { id: 'g11', notion: 'geo', enonce: r`On place 1 000 € à 5 %, d'un côté à intérêts simples, de l'autre à intérêts composés. Au bout d'<b>un</b> an, l'écart entre les deux capitaux est de :`, choix: ['0 € : l\'écart n\'apparaît qu\'en 2e année', '2,50 € : 5 % des 50 € d\'intérêts déjà gagnés', '50 € : les intérêts gagnés la première année'], bonne: 0,
      pourquoi: [r`La première année, les deux calculent 5 % de 1 000 € : 1 050 € dans les deux cas. Ensuite seulement, les intérêts composés portent aussi sur les 50 € déjà gagnés.`, r`2,50 € est l'écart au bout de <b>deux</b> ans : $1\,102{,}50 - 1\,100$. C'est 5 % des 50 € d'intérêts de la première année.`, r`50 € sont les intérêts de la première année, identiques dans les deux placements. Ils ne créent pas d'écart.`],
      correction: [[r`Après un an.`, r`1\,000 + 50 = 1\,050 \qquad 1\,000 \times 1{,}05 = 1\,050`], [r`Après deux ans, pour comparer.`, r`1\,000 + 100 = 1\,100 \qquad 1\,000 \times 1{,}05^{2} = 1\,102{,}50`]] },
    { id: 'gg1', notion: 'geo', gen: () => {
      let a, q, k, v;
      do { a = tirer([2, 3, 4, 5, -2, -3]); q = tirer([2, 3, -2, -3]); k = entier(4, 6); v = [a * q ** (k - 1), a * q ** k, a + (k - 1) * q]; } while (new Set(v).size < 3);
      return { enonce: r`$(u_n)$ est une suite géométrique qui commence à $u_1 = ${a}$, de raison $q = ${q}$. Alors $u_{${k}}$ vaut :`, choix: v.map(x => `$${fr(x)}$`), bonne: 0,
        pourquoi: [r`De $u_1$ à $u_{${k}}$, il y a ${k - 1} étapes : $u_{${k}} = ${par(q)}^{${k - 1}} \times ${par(a)} = ${fr(v[0])}$.`,
          r`Tu as utilisé $q^{${k}}$, valable si la suite partait de $u_0$. Elle part de $u_1$ : on multiplie ${k - 1} fois par la raison, pas ${k}.`,
          r`Tu as <b>ajouté</b> la raison ${k - 1} fois : c'est le calcul d'une suite arithmétique. Dans une suite géométrique, on multiplie.`],
        correction: [[r`Formule entre deux rangs.`, r`u_{${k}} = q^{${k} - 1}\,u_1`], [r`On remplace.`, r`u_{${k}} = ${par(q)}^{${k - 1}} \times ${par(a)} = ${fr(q ** (k - 1))} \times ${par(a)} = ${fr(v[0])}`]] };
    } },
    { id: 'gg2', notion: 'geo', gen: () => {
      const K = tirer([5000, 8000, 10000, 12000, 20000]), t = tirer([2, 3, 4, 5]), n = entier(3, 8), q = 1 + t / 100;
      const v = [K / q ** n, K * (1 - t / 100) ** n, K / (1 + n * t / 100)];
      return { enonce: r`Combien faut-il placer aujourd'hui, au taux annuel de ${t} % à <b>intérêts composés</b>, pour disposer de ${nb(K)} € dans ${n} ans ? (au centime près)`, choix: v.map(eur), bonne: 0,
        pourquoi: [r`Le capital $C$ est multiplié par $${fr(q)}^{${n}}$ : $C = \dfrac{${fr(K)}}{${fr(q)}^{${n}}} ${eq(v[0])} ${fr(v[0])}$ €.`,
          r`Tu as appliqué une <b>baisse</b> de ${t} % par an. Revenir en arrière, c'est diviser par ${nb(q)} chaque année, et diviser par ${nb(q)} n'est pas multiplier par ${nb(1 - t / 100)}.`,
          r`C'est le calcul à intérêts <b>simples</b> : $C\,(1 + ${n} \times ${fr(t / 100)}) = ${fr(K)}$. À intérêts composés, le capital est multiplié par $${fr(q)}^{${n}}$, qui est plus grand.`],
        correction: [[r`Capital au bout de ${n} ans.`, r`C \times ${fr(q)}^{${n}} = ${fr(K)}`], [r`On isole $C$.`, r`C = \dfrac{${fr(K)}}{${fr(q)}^{${n}}} ${eq(v[0])} ${fr(v[0])}`]] };
    } },
    { id: 'gg3', notion: 'geo', gen: () => {
      let t, n, m, v;
      do { t = tirer([2, 3, 4, 5, 6, 8, 10]); n = entier(3, 10); m = (1 + t / 100) ** n; v = [(m - 1) * 100, n * t, m * 100].map(x => nb(x, 1)); } while (new Set(v).size < 3 || (m - 1) * 100 - n * t < 1);   // au moins 1 point d'écart avec la somme des taux
      const q = fr(1 + t / 100);
      return { enonce: r`Un chiffre d'affaires augmente de ${t} % par an. Au bout de ${n} ans, il aura augmenté d'environ :`, choix: v.map(x => `${x} %`), bonne: 0,
        pourquoi: [r`$${q}^{${n}} ${eq(m, 4)} ${fr(m, 4)}$ : la hausse totale est d'environ ${v[0]} %.`,
          r`Tu as additionné ${n} fois ${t} %. Les hausses successives se multiplient : $${q}^{${n}}$.`,
          r`${v[2]} % est la valeur finale rapportée à la valeur de départ (coefficient $${fr(m, 4)}$). La <b>hausse</b> est ce qui dépasse 100 %.`],
        correction: [[r`+ ${t} % par an : on multiplie par ${nb(1 + t / 100)} chaque année.`, r`${q}^{${n}} ${eq(m, 4)} ${fr(m, 4)}`], [r`Hausse totale : ce qui dépasse 1.`, r`${fr(m, 4)} - 1 = ${fr(m - 1, 4)} ${eq((m - 1) * 100, 1)} ${fr((m - 1) * 100, 1)}\,\%`]] };
    } },
    { id: 'gg4', notion: 'geo', gen: () => {
      let t, n, m, v;
      do { t = tirer([10, 15, 20, 25, 30]); n = entier(2, 5); m = (1 - t / 100) ** n; v = [(1 - m) * 100, m * 100, Math.min(100, n * t)].map(x => nb(x, 1)); } while (new Set(v).size < 3);
      const q = fr(1 - t / 100);
      return { enonce: r`Une machine perd chaque année ${t} % de sa valeur de l'année précédente. Au bout de ${n} ans, elle aura perdu environ :`, choix: v.map(x => `${x} % de sa valeur`), bonne: 0,
        pourquoi: [r`Il reste $${q}^{${n}} ${eq(m, 4)} ${fr(m, 4)}$ de la valeur : la perte est d'environ ${v[0]} %.`,
          r`${v[1]} % est ce qui <b>reste</b> ($${q}^{${n}} ${eq(m, 4)} ${fr(m, 4)}$). La perte est le complément à 100 %.`,
          r`Tu as additionné ${n} fois ${t} %${n * t > 100 ? ` (cela ferait même ${n * t} %, plus que toute la valeur)` : ''}. Chaque baisse porte sur la valeur de l'année précédente, déjà réduite : on multiplie ${n} fois par ${nb(1 - t / 100)}.`],
        correction: [[r`− ${t} % par an : on multiplie par ${nb(1 - t / 100)} chaque année.`, r`${q}^{${n}} ${eq(m, 4)} ${fr(m, 4)}`], [r`Part perdue : le complément à 1.`, r`1 - ${fr(m, 4)} = ${fr(1 - m, 4)} ${eq((1 - m) * 100, 1)} ${fr((1 - m) * 100, 1)}\,\%`]] };
    } },
    { id: 'gg5', notion: 'geo', gen: () => {
      let q, e, A, B, p, v;
      do { q = tirer([2, 3, 0.5, 1.5]); e = tirer([2, 3]); A = tirer([4, 8, 16, 32, 64, 3, 9, 27]); p = entier(1, 5); B = A * q ** e; v = [q, B / (e * A), (B - A) / e]; }
      while (!Number.isInteger(B) || v.some((x, i) => v.some((y, j) => i < j && Math.abs(x - y) < 1e-9)));
      const rac = e === 2 ? 'carré' : 'cube';
      return { enonce: r`$(u_n)$ est une suite géométrique de raison $q > 0$, avec $u_{${p}} = ${A}$ et $u_{${p + e}} = ${B}$. Sa raison vaut :`, choix: [`$${fr(q)}$`, `$${frac(B, e * A)}$`, `$${frac(B - A, e)}$`], bonne: 0,
        pourquoi: [r`De $u_{${p}}$ à $u_{${p + e}}$, on multiplie ${e} fois par $q$ : $q^{${e}} = ${frac(B, A)}$. Le nombre positif dont le ${rac} vaut $${frac(B, A)}$ est $${fr(q)}$.`,
          r`Tu as divisé le quotient $${frac(B, A)}$ par ${e}, comme on partage un écart dans une suite arithmétique. Ici, ${e} étapes multiplient par $q^{${e}}$ : il faut une racine, pas une division.`,
          r`C'est la raison d'une suite <b>arithmétique</b> : $\dfrac{u_{${p + e}} - u_{${p}}}{${e}}$. Une suite géométrique se décrit par des quotients, pas par des écarts.`],
        correction: [[r`Formule entre deux rangs.`, r`u_{${p + e}} = q^{${e}}\,u_{${p}}`], [r`On remplace.`, r`${B} = q^{${e}} \times ${A} \;\Rightarrow\; q^{${e}} = ${frac(B, A)}`], [r`On cherche le nombre positif dont le ${rac} vaut $${frac(B, A)}$.`, r`q = ${fr(q)} \quad \text{car } ${fr(q)}^{${e}} = ${frac(B, A)}`]] };
    } },

    // Limite et convergence
    { id: 'c1', notion: 'convergence', enonce: r`La suite $v_n = 500 - 300 \times 0{,}98^{\,n}$ :`, choix: [r`converge vers $500$`, r`converge vers $200$`, r`converge vers $0$, car $0{,}98^{\,n}$ tend vers $0$`], bonne: 0,
      pourquoi: [r`$|0{,}98| < 1$ : $0{,}98^{\,n} \to 0$, donc $300 \times 0{,}98^{\,n} \to 0$ et $v_n \to 500 - 0 = 500$.`, r`200 est la valeur de départ : $v_0 = 500 - 300 = 200$. La limite décrit ce qui se passe quand $n$ est grand.`, r`C'est $0{,}98^{\,n}$ qui tend vers 0, pas $v_n$. Il reste $500 - 0 = 500$.`],
      correction: [[r`Limite de la partie géométrique ($|q| < 1$).`, r`0{,}98^{\,n} \to 0`], [r`Opérations sur les limites.`, r`v_n \to 500 - 300 \times 0 = 500`]] },
    { id: 'c2', notion: 'convergence', enonce: r`La suite $u_n = \dfrac{(-2)^n}{3^n}$ :`, choix: [r`converge vers $0$, en changeant de signe à chaque rang`, r`n'a pas de limite, car $(-2)^n$ n'en a pas`, r`on ne peut pas conclure : c'est une forme indéterminée`], bonne: 0,
      pourquoi: [r`$u_n = \left(-\dfrac{2}{3}\right)^{n}$ : suite géométrique de raison $-\dfrac{2}{3}$, avec $\left|-\dfrac{2}{3}\right| < 1$. Elle tend vers 0 en alternant de signe.`, r`On ne peut pas conclure sur un quotient en regardant le numérateur seul. Réécrite, $u_n = \left(-\dfrac{2}{3}\right)^{n}$ converge.`, r`Le quotient se simplifie en une seule puissance : $\dfrac{(-2)^n}{3^n} = \left(-\dfrac{2}{3}\right)^{n}$. Plus d'indétermination.`],
      correction: [[r`On regroupe les puissances.`, r`u_n = \left(-\dfrac{2}{3}\right)^{n}`], [r`Raison de valeur absolue $< 1$.`, r`\left|-\dfrac{2}{3}\right| < 1 \;\Rightarrow\; u_n \to 0`]] },
    { id: 'c3', notion: 'convergence', enonce: r`On sait qu'une suite $(u_n)$ n'est pas majorée. Que peut-on affirmer ?`, choix: [r`elle diverge`, r`elle tend vers $+\infty$`, r`on ne peut rien dire de sa convergence`], bonne: 0,
      pourquoi: [r`Toute suite convergente est bornée. Une suite non majorée n'est pas bornée : elle ne peut donc pas converger.`, r`Pas forcément : $u_n = (-1)^n\,n$ (0, −1, 2, −3, 4…) n'est pas majorée, mais elle n'a pas de limite, car ses termes impairs descendent.`, r`On peut dire quelque chose : une suite convergente est bornée, donc une suite non majorée diverge.`] },
    { id: 'c4', notion: 'convergence', enonce: r`On sait que $(u_n)$ converge vers 3. Laquelle de ces affirmations est forcément vraie ?`, choix: [r`$(u_n)$ est bornée`, r`$(u_n)$ est monotone`, r`$u_n \le 3$ pour tout $n$`], bonne: 0,
      pourquoi: [r`C'est une propriété du cours : toute suite convergente est bornée.`, r`Une suite peut converger en oscillant : $3 + \dfrac{(-1)^n}{n+1}$ tend vers 3 sans être monotone.`, r`Les termes peuvent dépasser la limite : $3 + \dfrac{1}{n+1}$ tend vers 3 en restant au-dessus.`] },
    { id: 'c5', notion: 'convergence', enonce: r`Le solde d'un compte vaut $u_n = 2\,000 - 150\,n$ (en €) au mois $n$. Que dit le modèle ?`, choix: [r`$\lim u_n = -\infty$ : le compte est à découvert dès le mois 14, et le découvert grandit sans fin`, r`$\lim u_n = -\infty$ : le compte est à découvert dès le mois 13, et le découvert grandit sans fin`, r`$\lim u_n = 0$ : le compte se vide progressivement`], bonne: 0,
      pourquoi: [r`Raison $-150 < 0$ : limite $-\infty$. $u_{13} = 50 > 0$, $u_{14} = -100 < 0$.`, r`$u_{13} = 2\,000 - 1\,950 = 50$ € : encore positif. Le découvert commence au mois 14.`, r`On retire 150 € chaque mois, sans s'arrêter à 0 : une suite arithmétique de raison négative tend vers $-\infty$.`],
      correction: [[r`Suite arithmétique de raison $-150 < 0$.`, r`\lim u_n = -\infty`], [r`Signe.`, r`2\,000 - 150\,n < 0 \iff n > 13{,}3 \qquad u_{13} = 50 \qquad u_{14} = -100`]] },
    { id: 'c6', notion: 'convergence', enonce: r`La suite géométrique $u_n = 3 \times (-1{,}5)^{\,n}$ :`, choix: [r`n'a pas de limite : ses termes alternent de signe et grossissent`, r`tend vers $+\infty$, car $|-1{,}5| > 1$ : ses termes grandissent en valeur absolue`, r`converge vers $0$, car la raison négative fait osciller les termes autour de 0`], bonne: 0,
      pourquoi: [r`$q = -1{,}5 \le -1$ : 3 ; −4,5 ; 6,75 ; −10,1… Ni limite finie, ni $+\infty$, ni $-\infty$.`, r`$|q| > 1$ ne suffit pas : avec $q < 0$, un terme sur deux est négatif. La suite ne peut pas rester au-dessus d'un grand nombre.`, r`Le signe de la raison ne fait que l'alternance. Pour converger vers 0, il faut $|q| < 1$ ; ici $|q| = 1{,}5$.`] },
    { id: 'c7', notion: 'convergence', enonce: r`Un capital placé à 5 % par an vaut $5\,000 \times 1{,}05^{\,n}$ euros l'année $n$, mais les prix augmentent de 7 % par an. Son pouvoir d'achat, en euros d'aujourd'hui, est $y_n = \dfrac{5\,000 \times 1{,}05^{\,n}}{1{,}07^{\,n}}$. Sa limite est :`, choix: [r`$0$`, r`$+\infty$`, r`on ne peut pas conclure : c'est une forme $\dfrac{+\infty}{+\infty}$`], bonne: 0,
      pourquoi: [r`$y_n = 5\,000 \times \left(\dfrac{1{,}05}{1{,}07}\right)^{n}$, avec $\dfrac{1{,}05}{1{,}07} \approx 0{,}981 < 1$ : la limite est 0. Le capital grossit, mais moins vite que les prix.`, r`Le numérateur tend bien vers $+\infty$, mais le dénominateur grandit plus vite. Il faut regarder le quotient $\dfrac{1{,}05}{1{,}07}$.`, r`La forme est indéterminée au départ, mais on la lève en regroupant les puissances : $\dfrac{1{,}05^{\,n}}{1{,}07^{\,n}} = \left(\dfrac{1{,}05}{1{,}07}\right)^{n}$.`],
      correction: [[r`On regroupe les puissances.`, r`y_n = 5\,000 \times \left(\dfrac{1{,}05}{1{,}07}\right)^{n}`], [r`La raison est entre 0 et 1.`, r`\dfrac{1{,}05}{1{,}07} \approx 0{,}981 \;\Rightarrow\; y_n \to 0`]] },
    { id: 'c8', notion: 'convergence', enonce: r`$u_n$ désigne ma richesse l'année $n$, et $\lim u_n = -\infty$. Que signifie précisément cette limite ?`, choix: [r`quel que soit le seuil de dette choisi, ma richesse finit par passer dessous et y rester`, r`ma richesse baisse chaque année : chaque bilan est pire que le précédent`, r`ma dette finit par se stabiliser à un niveau très élevé, sans plus bouger`], bonne: 0,
      pourquoi: [r`C'est la définition : pour tout $B < 0$, $u_n < B$ pour $n$ assez grand. Je m'endette indéfiniment.`, r`La limite ne dit rien année par année : la richesse peut remonter certaines années et tendre quand même vers $-\infty$. Baisser chaque année ne suffit pas non plus : $-1 + \dfrac{1}{n+1}$ baisse et tend vers $-1$.`, r`Se stabiliser, ce serait converger vers une limite finie. Tendre vers $-\infty$, c'est passer sous <b>tout</b> seuil.`] },
    { id: 'c9', notion: 'convergence', enonce: r`On sait que $\lim |u_n| = 2$. Alors :`, choix: [r`on ne peut pas conclure : la limite peut être $2$, $-2$, ou ne pas exister`, r`$\lim u_n = 2$, car une suite et sa valeur absolue ont la même limite`, r`$\lim u_n = 2$ ou $\lim u_n = -2$ : seul le signe de la limite reste inconnu`], bonne: 0,
      pourquoi: [r`La propriété « $|u_n| \to 0 \Rightarrow u_n \to 0$ » ne vaut que pour 0. Ici $u_n = 2 \times (-1)^n$ vérifie $|u_n| = 2$ et n'a pas de limite.`, r`La valeur absolue efface le signe : $u_n = -2$ (suite constante) vérifie $|u_n| \to 2$ et tend vers $-2$.`, r`Il y a un troisième cas : $u_n = 2 \times (-1)^n$ saute entre 2 et −2 sans jamais se fixer.`] },
    { id: 'c10', notion: 'convergence', enonce: r`La limite de la suite $z_n = \dfrac{-3}{0{,}5^{\,n}}$ est :`, choix: [r`$-\infty$`, r`$0$, car $0{,}5^{\,n}$ tend vers $0$`, r`$+\infty$`], bonne: 0,
      pourquoi: [r`$\dfrac{1}{0{,}5^{\,n}} = 2^n$, donc $z_n = -3 \times 2^n$ : $q = 2 > 1$ et $u_0 = -3 < 0$, la limite est $-\infty$.`, r`Le dénominateur tend vers 0 : diviser par un nombre de plus en plus petit donne un résultat de plus en plus grand en valeur absolue.`, r`$2^n \to +\infty$, mais il est multiplié par $-3$ : le signe du premier terme donne $-\infty$.`],
      correction: [[r`On réécrit la suite.`, r`z_n = -3 \times \left(\dfrac{1}{0{,}5}\right)^{n} = -3 \times 2^n`], [r`Raison $> 1$, premier terme négatif.`, r`z_n \to -\infty`]] },
    { id: 'cg1', notion: 'convergence', gen: () => {
      const a = tirer([-200, -100, -50, 50, 100, 200]), q = tirer([-1.5, -1.2, -1, -0.9, -0.5, 0.5, 0.8, 1.1, 1.5, 2]);
      const inf = a > 0 ? r`+\infty` : r`-\infty`, cas = Math.abs(q) < 1 ? 0 : q > 1 ? 1 : 2, alt = q < 0 ? ', en changeant de signe à chaque rang' : '';
      const pourquoi = [
        cas === 0 ? r`$|q| = ${fr(Math.abs(q))} < 1$ : $q^{\,n}$ tend vers 0, donc $u_n$ aussi${alt}.` : r`Il faudrait $|q| < 1$. Ici $|q| = ${fr(Math.abs(q))}$ : les termes ne se rapprochent pas de 0.`,
        cas === 1 ? r`$q = ${fr(q)} > 1$ : $q^{\,n} \to +\infty$, et le premier terme ${fr(a)} donne le signe : $${inf}$.` : cas === 0 ? r`$|q| < 1$ : $q^{\,n}$ tend vers 0, la suite ne s'envole pas.` : r`Avec $q < 0$, les termes changent de signe à chaque rang : ils ne peuvent pas tous rester du même côté d'un seuil.`,
        cas === 2 ? r`$q = ${fr(q)} \le -1$ : les termes alternent de signe ${q === -1 ? `entre ${fr(a)} et ${fr(-a)}` : 'et grandissent en valeur absolue'}. Pas de limite.` : cas === 0 ? r`Même ${q < 0 ? 'en changeant de signe' : 'sans changer de signe'}, les termes se rapprochent de 0, car $|q| < 1$ : la suite converge.` : r`Elle a une limite, infinie. « Pas de limite » correspond au cas $q \le -1$.`];
      return { enonce: r`La suite géométrique $u_n = ${fr(a)} \times ${par(q)}^{\,n}$ :`, choix: [r`converge vers $0$`, r`tend vers $${inf}$`, `n'a pas de limite`], bonne: cas, pourquoi };
    } },
    { id: 'cg2', notion: 'convergence', gen: () => {
      let A, d, B, x, N, e;
      do { A = tirer([100, 150, 200, 250, 300]); d = tirer([-7, -6, -4, -3, 3, 4, 6, 7]); B = d < 0 ? -tirer([100, 200, 500]) : A + tirer([500, 1000, 2000]); x = (B - A) / d; N = Math.floor(x + 1e-9) + 1; e = Math.floor(Math.abs(B) / Math.abs(d) + 1e-9) + 1; } while (new Set([N, N - 1, e]).size < 3);
      const bas = d < 0, op = bas ? '<' : '>', uN1 = A + d * (N - 1);
      return { enonce: r`La suite arithmétique $u_n = ${A} ${sig(d)}\,n$ tend vers $${bas ? '-' : '+'}\infty$ : elle finit par ${bas ? 'passer sous' : 'dépasser'} n'importe quel seuil. À partir de quel rang a-t-on $u_n ${op} ${fr(B)}$ ?`,
        choix: [`$n = ${N}$`, `$n = ${N - 1}$`, `$n = ${e}$`], bonne: 0,
        pourquoi: [r`$${A} ${sig(d)}\,n ${op} ${fr(B)} \iff n > ${fr(x)}$ : le premier entier est ${N} ($u_{${N}} = ${fr(A + d * N)}$).`,
          r`$u_{${N - 1}} = ${fr(uN1)}$ : ${uN1 === B ? 'c\'est égal au seuil, pas strictement ' + (bas ? 'en dessous' : 'au-dessus') : 'le seuil n\'est pas encore franchi'}.`,
          r`Tu as divisé le seuil par la raison en oubliant le premier terme ${A} : il faut résoudre $${A} ${sig(d)}\,n ${op} ${fr(B)}$.`],
        correction: [[r`On écrit l'inégalité.`, r`${A} ${sig(d)}\,n ${op} ${fr(B)}`], [bas ? r`On isole $n$ : diviser par $${d}$ (négatif) change le sens.` : r`On isole $n$.`, r`n > \dfrac{${fr(B - A)}}{${par(d)}} ${eq(x)} ${fr(x)}`], [r`Premier entier qui convient.`, r`n = ${N}`]] };
    } },

    // Théorèmes de convergence
    { id: 't1', notion: 'theoremes', enonce: r`La limite de $u_n = \dfrac{(2n + 1)^{2}}{3n^{2} - n}$ est :`, choix: [r`$\dfrac{4}{3}$`, r`$\dfrac{2}{3}$`, r`$\dfrac{1}{3}$`], bonne: 0,
      pourquoi: [r`$(2n+1)^{2} = 4n^{2} + 4n + 1$ : même degré en haut et en bas, la limite est $\dfrac{4}{3}$.`, r`Tu as oublié d'élever le 2 au carré : $(2n + 1)^{2}$ commence par $4n^{2}$, pas $2n^{2}$.`, r`Tu as pris $(2n+1)^{2} \approx n^{2}$. Le coefficient de $n^{2}$ est $2^{2} = 4$.`],
      correction: [[r`On développe le numérateur.`, r`(2n + 1)^{2} = 4n^{2} + 4n + 1`], [r`On divise haut et bas par $n^{2}$.`, r`u_n = \dfrac{4 + \frac{4}{n} + \frac{1}{n^{2}}}{3 - \frac{1}{n}} \to \dfrac{4}{3}`]] },
    { id: 't2', notion: 'theoremes', enonce: r`La limite de $w_n = \dfrac{5n^{2} + 27n}{n + 4} - 5n$ est :`, choix: ['$7$', '$0$', '$27$'], bonne: 0,
      pourquoi: [r`On réduit au même dénominateur : $w_n = \dfrac{7n}{n + 4}$, qui tend vers 7.`, r`$+\infty - \infty$ ne vaut pas 0 : c'est une forme indéterminée. Il faut réduire au même dénominateur.`, r`Tu as écrit $5n(n + 4) = 5n^{2} + 4$. En fait $5n(n+4) = 5n^{2} + 20n$, et il reste $27n - 20n = 7n$.`],
      correction: [[r`Même dénominateur.`, r`w_n = \dfrac{5n^{2} + 27n - 5n(n + 4)}{n + 4} = \dfrac{7n}{n + 4}`], [r`On divise haut et bas par $n$.`, r`w_n = \dfrac{7}{1 + \frac{4}{n}} \to 7`]] },
    { id: 't3', notion: 'theoremes', enonce: r`Laquelle de ces situations n'est <b>pas</b> une forme indéterminée ?`, choix: [r`$\dfrac{0}{+\infty}$`, r`$0 \times (+\infty)$`, r`$\dfrac{+\infty}{+\infty}$`], bonne: 0,
      pourquoi: [r`Un nombre qui tend vers 0, divisé par un nombre qui devient très grand, tend vers 0 : pas d'ambiguïté. Exemple : $\dfrac{1/n}{n} = \dfrac{1}{n^{2}} \to 0$.`, r`Forme indéterminée : $\dfrac{1}{n} \times n^{2} \to +\infty$, mais $\dfrac{1}{n} \times n = 1$. Le résultat dépend du cas.`, r`Forme indéterminée : $\dfrac{n^{2}}{n} \to +\infty$, mais $\dfrac{n}{n^{2}} \to 0$. Le résultat dépend du cas.`] },
    { id: 't4', notion: 'theoremes', enonce: r`On sait que $2 - \dfrac{1}{n} \le y_n \le 2 + \dfrac{3}{n^{2}}$ pour tout $n \ge 1$. Alors :`, choix: [r`$\lim y_n = 2$`, r`on ne peut pas conclure, car les deux bornes ne sont pas égales`, r`$(y_n)$ est constante égale à 2 à partir d'un certain rang`], bonne: 0,
      pourquoi: [r`Les deux bornes tendent vers 2 : par le théorème des gendarmes, $y_n$ aussi.`, r`Les gendarmes n'ont pas besoin d'être égaux : il suffit qu'ils aient la <b>même limite</b>. Ici, les deux tendent vers 2.`, r`L'encadrement donne la limite, pas la valeur des termes : $y_n$ peut s'approcher de 2 sans jamais l'atteindre.`],
      correction: [[r`Limites des deux bornes.`, r`2 - \dfrac{1}{n} \to 2 \qquad 2 + \dfrac{3}{n^{2}} \to 2`], [r`Théorème des gendarmes.`, r`\lim y_n = 2`]] },
    { id: 't5', notion: 'theoremes', enonce: r`$(u_n)$ est croissante, avec $u_5 = 7$ et $u_n \le 10$ pour tout $n$. Que peut-on dire de sa limite $l$ ?`, choix: [r`elle existe, et $7 \le l \le 10$`, r`elle existe, et $l = 10$`, r`on ne peut pas savoir si elle existe`], bonne: 0,
      pourquoi: [r`Croissante et majorée : elle converge. Comme elle croît, $l \ge u_5 = 7$ ; comme $u_n \le 10$, $l \le 10$.`, r`10 est <b>un</b> majorant, pas forcément la limite : une suite croissante peut rester sous 10 en tendant vers 8, par exemple.`, r`Le cours le garantit : toute suite croissante et majorée converge.`] },
    { id: 't6', notion: 'theoremes', enonce: r`$(u_n)$ est croissante, $(v_n)$ est décroissante, $u_0 = 2$, $v_0 = 12$, et $v_n - u_n = 10 \times 0{,}5^{\,n}$. Que peut-on affirmer ?`, choix: [r`elles convergent vers une même limite $l$, avec $2 \le l \le 12$`, r`elles convergent, peut-être vers deux limites différentes`, r`elles convergent vers $l = 7$, le milieu de 2 et 12`], bonne: 0,
      pourquoi: [r`$v_n - u_n \ge 0$ et tend vers 0 : les suites sont adjacentes. Elles ont la même limite, et $u_0 \le l \le v_0$.`, r`$\lim (v_n - u_n) = 0$ : l'écart disparaît, les deux limites sont égales.`, r`Rien n'impose le milieu : selon la vitesse de chaque suite, la limite commune peut être n'importe où entre 2 et 12.`] },
    { id: 't7', notion: 'theoremes', enonce: r`La limite de $u_n = \dfrac{3^n + 2^n}{3^n}$ est :`, choix: ['$1$', '$2$', r`$+\infty$`], bonne: 0,
      pourquoi: [r`$u_n = 1 + \left(\dfrac{2}{3}\right)^{n}$, et $\left(\dfrac{2}{3}\right)^{n} \to 0$ : la limite est 1.`, r`Tu as cru que $\dfrac{2^n}{3^n}$ tendait vers 1. C'est $\left(\dfrac{2}{3}\right)^{n}$, qui tend vers 0 car $\dfrac{2}{3} < 1$.`, r`Le numérateur tend vers $+\infty$, mais le dénominateur aussi, au même rythme que son terme principal $3^n$ : il faut diviser.`],
      correction: [[r`On sépare la fraction.`, r`u_n = \dfrac{3^n}{3^n} + \dfrac{2^n}{3^n} = 1 + \left(\dfrac{2}{3}\right)^{n}`], [r`$\dfrac{2}{3} < 1$.`, r`u_n \to 1 + 0 = 1`]] },
    { id: 't8', notion: 'theoremes', enonce: r`On sait que $u_n \le v_n$ pour $n$ grand et que $\lim v_n = +\infty$. Alors :`, choix: [r`on ne peut rien conclure sur $(u_n)$`, r`$\lim u_n = +\infty$`, r`$(u_n)$ converge`], bonne: 0,
      pourquoi: [r`Être <b>sous</b> une suite qui s'envole n'oblige à rien : $u_n = 0$, $u_n = -n$ ou $u_n = n$ conviennent tous.`, r`Le cours dit l'inverse : c'est $u_n \ge v_n$ avec $v_n \to +\infty$ qui force $u_n \to +\infty$. Ici $u_n$ est en dessous.`, r`$u_n = -n$ est sous $v_n = n^{2}$ et tend vers $-\infty$ : elle ne converge pas forcément.`] },
    { id: 't9', notion: 'theoremes', enonce: r`La suite $y_n = \dfrac{(-1)^n}{n+1}$ :`, choix: ['converge vers $0$', r`diverge, à cause du $(-1)^n$`, 'converge vers $1$'], bonne: 0,
      pourquoi: [r`$-\dfrac{1}{n+1} \le y_n \le \dfrac{1}{n+1}$, et les deux gendarmes tendent vers 0.`, r`$(-1)^n$ seul diverge, mais ici il est divisé par $n+1$ : les oscillations s'écrasent sur 0.`, r`$y_0 = 1$ est le premier terme. Ensuite $|y_n| = \dfrac{1}{n+1}$ tend vers 0.`] },
    { id: 't10', notion: 'theoremes', enonce: r`On sait que $|u_n - 4| \le 3 \times 0{,}5^{\,n}$ pour tout $n$. Alors :`, choix: [r`$\lim u_n = 4$`, r`$\lim u_n = 0$`, r`on ne peut pas conclure : on ne connaît que $|u_n - 4|$`], bonne: 0,
      pourquoi: [r`$3 \times 0{,}5^{\,n} \to 0$, donc $|u_n - 4| \to 0$ : l'écart entre $u_n$ et 4 disparaît, $u_n \to 4$.`, r`C'est l'écart $u_n - 4$ qui tend vers 0, pas $u_n$.`, r`Le corollaire du cours s'applique à la suite $u_n - 4$ : elle tend vers 0, donc $u_n$ tend vers 4.`],
      correction: [[r`Corollaire du cours appliqué à $v_n = u_n - 4$ ($0 < 0{,}5 < 1$).`, r`|v_n| \le 3 \times 0{,}5^{\,n} \;\Rightarrow\; v_n \to 0`], [r`On revient à $u_n$.`, r`u_n = v_n + 4 \to 4`]] },
    { id: 'tg1', notion: 'theoremes', gen: () => {
      let l1, l2, a, N, D, v;
      do { l1 = tirer([-1, -2, -3, -4]); l2 = entier(-5, 6); a = tirer([2, 3, -2]); N = l1 * l1 + a * l2; D = l2 - l1; v = [N / D, (-l1 * l1 + a * l2) / D, N / (l2 + l1)]; }
      while (l2 === l1 || l2 + l1 === 0 || N === 0 || v.some((x, i) => v.some((y, j) => i < j && Math.abs(x - y) < 1e-9)));
      const sa = `${a > 0 ? '+' : '-'} ${Math.abs(a)}`;
      return { enonce: r`On sait que $\lim u_n = ${l1}$ et $\lim v_n = ${l2}$. Alors $\lim \dfrac{u_n^{2} ${sa}\,v_n}{v_n - u_n}$ vaut :`,
        choix: [`$${frac(N, D)}$`, `$${frac(-l1 * l1 + a * l2, D)}$`, `$${frac(N, l2 + l1)}$`], bonne: 0,
        pourquoi: [r`Numérateur : $(${l1})^{2} ${sa} \times ${par(l2)} = ${N}$. Dénominateur : $${l2} - (${l1}) = ${D} \neq 0$. La limite est le quotient.`,
          r`Attention au carré : $(${l1})^{2} = ${l1 * l1}$, il est positif. Tu as calculé $${l1}^{2}$ comme $-${l1 * l1}$.`,
          r`Erreur de signe au dénominateur : $v_n - u_n \to ${l2} - (${l1}) = ${D}$, pas $${l2 + l1}$.`],
        correction: [[r`Limite du numérateur.`, r`u_n^{2} ${sa}\,v_n \to (${l1})^{2} ${sa} \times ${par(l2)} = ${N}`], [r`Limite du dénominateur.`, r`v_n - u_n \to ${l2} - (${l1}) = ${D}`], [r`Le dénominateur ne tend pas vers 0 : on divise.`, r`\lim = ${frac(N, D)}`]] };
    } },
    { id: 'tg2', notion: 'theoremes', gen: () => {
      let a, b, c, d, v;
      do { a = tirer([2, 3, 4, 5, 6, 8, 9, 12]); c = tirer([2, 3]); b = tirer([-9, -7, -5, -3, -1, 1, 2, 4, 5, 7]); d = tirer([-5, -4, -3, -2, -1, 1, 2, 3, 4, 5]); v = [a / (c * c), a / c, b / (d * d)]; }
      while ((d < 0 && -d % c === 0) || v.some((x, i) => v.some((y, j) => i < j && Math.abs(x - y) < 1e-9)));
      return { enonce: r`La limite de $u_n = \dfrac{${a}n^{2} ${sig(b)}}{(${c}n ${sig(d)})^{2}}$ est :`, choix: [`$${frac(a, c * c)}$`, `$${frac(a, c)}$`, `$${frac(b, d * d)}$`], bonne: 0,
        pourquoi: [r`$(${c}n ${sig(d)})^{2} = ${c * c}n^{2} + \cdots$ : même degré 2 en haut et en bas, la limite est $\dfrac{${a}}{${c * c}}$, soit $${frac(a, c * c)}$.`,
          r`Tu as oublié d'élever ${c} au carré : $(${c}n ${sig(d)})^{2}$ commence par $${c * c}n^{2}$, pas $${c}n^{2}$.`,
          r`C'est $u_0$, la valeur en $n = 0$. La limite se lit sur les termes de plus haut degré, quand $n$ est grand.`],
        correction: [[r`On développe le dénominateur.`, r`(${c}n ${sig(d)})^{2} = ${c * c}n^{2} ${sig(2 * c * d)}n + ${d * d}`], [r`On divise haut et bas par $n^{2}$ : les termes en $\frac{1}{n}$ et $\frac{1}{n^{2}}$ tendent vers 0.`, r`u_n \to \dfrac{${a}}{${c * c}} = ${frac(a, c * c)}`]] };
    } },
    { id: 'tg3', notion: 'theoremes', gen: () => {
      const p = entier(1, 3), q = entier(1, 3), a = tirer([-5, -3, -2, 2, 3, 4, 5, 6]), b = tirer([2, 3, 4, 5, 7]), e1 = tirer([-9, -4, -1, 1, 3, 8]), e2 = tirer([-11, -1, 1, 5, 9]);
      const pn = (k, d) => `${k === 1 ? '' : k === -1 ? '-' : k}${d === 1 ? 'n' : `n^{${d}}`}`;
      const cas = p < q ? 0 : p === q ? 1 : 2, inf = a > 0 ? r`+\infty` : r`-\infty`;
      const pourquoi = [
        cas === 0 ? r`Degré ${p} en haut, ${q} en bas : en divisant par $n^{${q}}$, le numérateur tend vers 0 et le dénominateur vers ${b}.` : cas === 1 ? r`Les degrés sont égaux (${p}) : la limite est le quotient des coefficients dominants, pas 0.` : r`Le numérateur a le plus grand degré : il l'emporte, la fraction s'envole.`,
        cas === 1 ? r`Même degré ${p} en haut et en bas : on divise par $n^{${p}}$, il reste $\dfrac{${a}}{${b}}$.` : r`Le quotient des coefficients dominants n'est la limite que si les degrés sont égaux. Ici ${p} ${p < q ? '<' : '>'} ${q} : c'est le ${p < q ? 'dénominateur' : 'numérateur'} qui l'emporte.`,
        cas === 2 ? r`Degré ${p} > ${q} : après division par $n^{${q}}$, le numérateur se comporte comme $${pn(a, p - q)}$, qui tend vers $${inf}$ ; le dénominateur tend vers ${b} > 0.` : cas === 0 ? r`C'est le dénominateur qui a le plus grand degré : la fraction s'écrase vers 0.` : r`Degrés égaux : numérateur et dénominateur grandissent au même rythme, la fraction se stabilise.`];
      return { enonce: r`La limite de $u_n = \dfrac{${pn(a, p)} ${sig(e1)}}{${pn(b, q)} ${sig(e2)}}$ est :`, choix: ['$0$', `$${frac(a, b)}$`, `$${inf}$`], bonne: cas, pourquoi };
    } },

    // Sommes de termes
    { id: 's1', notion: 'sommes', enonce: r`$(u_n)$ est arithmétique avec $u_0 = 2$ et $r = 3$. La somme de ses 10 premiers termes vaut :`, choix: ['$155$', '$170$', r`$139{,}5$`], bonne: 0,
      pourquoi: [r`De $u_0$ à $u_9 = 29$ : $\dfrac{10 \times (2 + 29)}{2} = 155$.`, r`Tu as pris $u_{10} = 32$ comme dernier terme. Les 10 premiers termes s'arrêtent à $u_9 = 29$.`, r`Tu as compté 9 termes. De $u_0$ à $u_9$, il y en a 10.`],
      correction: [[r`Les 10 premiers termes vont de $u_0$ à $u_9$.`, r`u_9 = 2 + 9 \times 3 = 29`], [r`Nombre de termes × (premier + dernier) ÷ 2.`, r`S_9 = \dfrac{10 \times (2 + 29)}{2} = 155`]] },
    { id: 's2', notion: 'sommes', enonce: r`$(u_n)$ est arithmétique avec $u_0 = 15$ et $r = -2$. La somme de ses 50 premiers termes vaut :`, choix: [r`$-1\,700$`, r`$-1\,750$`, r`$-1\,785$`], bonne: 0,
      pourquoi: [r`De $u_0 = 15$ à $u_{49} = -83$ : $\dfrac{50 \times (15 - 83)}{2} = -1\,700$.`, r`Tu as pris $u_{50} = -85$ comme dernier terme. Les 50 premiers termes vont de $u_0$ à $u_{49} = -83$.`, r`Tu as additionné 51 termes, de $u_0$ à $u_{50}$. Les 50 premiers termes s'arrêtent à $u_{49}$.`],
      correction: [[r`Les 50 premiers termes vont de $u_0$ à $u_{49}$.`, r`u_{49} = 15 - 2 \times 49 = -83`], [r`Nombre de termes × (premier + dernier) ÷ 2.`, r`S_{49} = \dfrac{50 \times (15 + (-83))}{2} = \dfrac{50 \times (-68)}{2} = -1\,700`]] },
    { id: 's3', notion: 'sommes', enonce: r`La somme $2 + 4 + 6 + \cdots + 200$ des 100 premiers entiers pairs à partir de 2 vaut :`, choix: [r`$10\,100$`, r`$20\,200$`, r`$10\,000$`], bonne: 0,
      pourquoi: [r`100 termes, premier 2, dernier 200 : $\dfrac{100 \times 202}{2} = 10\,100$.`, r`Tu as oublié de diviser par 2 : on multiplie le nombre de termes par la <b>moyenne</b> du premier et du dernier.`, r`Tu as calculé $\dfrac{100 \times 200}{2}$ en oubliant le premier terme. C'est (premier + dernier), soit $2 + 200$.`],
      correction: [[r`Suite arithmétique de raison 2 : 100 termes, de 2 à 200.`, r`\dfrac{100 \times (2 + 200)}{2}`], [r`On calcule.`, r`\dfrac{100 \times 202}{2} = 10\,100`]] },
    { id: 's4', notion: 'sommes', enonce: r`Anaïs achète à crédit un ordinateur qui coûte 720 €. Elle rembourse 20 € en janvier 2026, puis 2 € de plus chaque mois, jusqu'en septembre 2027 inclus (dernière mensualité : 60 €). Le coût de l'emprunt est de :`, choix: ['120 €', '840 €', '60 €'], bonne: 0,
      pourquoi: [r`Total remboursé : $\dfrac{21 \times (20 + 60)}{2} = 840$ €, soit 120 € de plus que le prix.`, r`840 € est le total remboursé. Le coût de l'emprunt est ce qu'elle paie <b>en plus</b> du prix : $840 - 720$.`, r`Tu as compté 20 mensualités (total 780 €). De janvier 2026 à septembre 2027 inclus, il y en a 21.`],
      correction: [[r`Nombre de mensualités : 12 en 2026, 9 en 2027.`, r`12 + 9 = 21`], [r`Total remboursé : suite arithmétique, de 20 à 60.`, r`\dfrac{21 \times (20 + 60)}{2} = 840 \text{ €}`], [r`Coût de l'emprunt.`, r`840 - 720 = 120 \text{ €}`]] },
    { id: 's5', notion: 'sommes', enonce: r`$(u_n)$ est arithmétique. Pour calculer $u_3 + u_4 + \cdots + u_{12}$ avec la formule « nombre de termes × (premier + dernier) / 2 », on écrit :`, choix: [r`$\dfrac{10\,(u_3 + u_{12})}{2}$`, r`$\dfrac{9\,(u_3 + u_{12})}{2}$`, r`$S_{12} - S_3$`], bonne: 0,
      pourquoi: [r`De $u_3$ à $u_{12}$, il y a $12 - 3 + 1 = 10$ termes. Le premier est $u_3$, le dernier $u_{12}$.`, r`$12 - 3 = 9$ compte les écarts entre les rangs, pas les termes : il faut ajouter 1 (de 3 à 12 inclus, il y a 10 termes).`, r`$S_{12} - S_3$ retire aussi $u_3$, qui fait partie de la somme. Il faudrait $S_{12} - S_2$.`] },
    { id: 's6', notion: 'sommes', enonce: r`Le chiffre d'affaires d'une entreprise est $u_n = 50\,000 \times 1{,}1^{\,n}$ l'année $n$. Le chiffre d'affaires cumulé de l'année 0 à l'année 8 vaut environ :`, choix: ['678 974 €', '571 794 €', '107 179 €'], bonne: 0,
      pourquoi: [r`$S_8 = 50\,000 \times \dfrac{1{,}1^{9} - 1}{0{,}1} \approx 678\,974$ €.`, r`Tu as mis l'exposant 8. De l'année 0 à l'année 8, il y a 9 années : l'exposant est 9.`, r`C'est le chiffre d'affaires de la seule année 8 ($50\,000 \times 1{,}1^{8}$), pas le cumul.`],
      correction: [[r`Somme des termes d'une suite géométrique : 9 termes, de $u_0$ à $u_8$.`, r`S_8 = 50\,000 \times \dfrac{1{,}1^{9} - 1}{1{,}1 - 1}`], [r`Diviser par 0,1 revient à multiplier par 10.`, r`S_8 = 500\,000 \times (1{,}1^{9} - 1)`], [r`Calculatrice.`, r`S_8 \approx 500\,000 \times 1{,}357948 \approx 678\,974 \text{ €}`]] },
    { id: 's7', notion: 'sommes', enonce: r`La somme $1 + 2 + 4 + 8 + \cdots + 2^{10}$ vaut :`, choix: [r`$2\,047$`, r`$2\,048$`, r`$1\,023$`], bonne: 0,
      pourquoi: [r`11 termes : $\dfrac{2^{11} - 1}{2 - 1} = 2\,047$.`, r`$2\,048 = 2^{11}$ : tu as oublié le « $-\,1$ » de la formule.`, r`$1\,023 = 2^{10} - 1$ : tu as mis l'exposant 10. De $2^0$ à $2^{10}$, il y a 11 termes, donc l'exposant est 11.`] },
    { id: 's8', notion: 'sommes', enonce: r`Pour $q \neq 1$, la somme $q^{3} + q^{4} + \cdots + q^{10}$ est égale à :`, choix: [r`$q^{3} \times \dfrac{1 - q^{8}}{1 - q}$`, r`$q^{3} \times \dfrac{1 - q^{7}}{1 - q}$`, r`$\dfrac{1 - q^{11}}{1 - q} - \dfrac{1 - q^{4}}{1 - q}$`], bonne: 0,
      pourquoi: [r`On factorise : $q^{3}(1 + q + \cdots + q^{7})$. La parenthèse a 8 termes, d'où $\dfrac{1 - q^{8}}{1 - q}$.`, r`De $q^{3}$ à $q^{10}$, il y a $10 - 3 + 1 = 8$ termes, pas 7 : la formule $1 + q + \cdots + q^{n}$ s'écrit avec $q^{\,n+1}$.`, r`Tu retires $1 + q + q^{2} + q^{3}$ : tu enlèves aussi $q^{3}$, qui fait partie de la somme. Il fallait retirer $\dfrac{1 - q^{3}}{1 - q}$.`],
      correction: [[r`On met $q^{3}$ en facteur.`, r`q^{3} + \cdots + q^{10} = q^{3}\,(1 + q + \cdots + q^{7})`], [r`Somme géométrique à 8 termes.`, r`1 + q + \cdots + q^{7} = \dfrac{1 - q^{8}}{1 - q}`]] },
    { id: 'sg1', notion: 'sommes', gen: () => {
      let a, d, N, der, v;
      do { a = entier(-5, 20); d = tirer([-3, -2, 2, 3, 4, 5]); N = tirer([10, 20, 30, 40, 50]); der = a + (N - 1) * d; v = [N * (a + der) / 2, N * (a + der + d) / 2, N * (a + der)]; } while (new Set(v).size < 3);
      return { enonce: r`$(u_n)$ est arithmétique de premier terme $u_0 = ${a}$ et de raison $r = ${d}$. La somme de ses ${N} premiers termes vaut :`, choix: v.map(x => `$${fr(x)}$`), bonne: 0,
        pourquoi: [r`Les ${N} premiers termes vont de $u_0$ à $u_{${N - 1}} = ${der}$ : $\dfrac{${N} \times (${a} + ${par(der)})}{2} = ${fr(v[0])}$.`,
          r`Tu as pris $u_{${N}}$ comme dernier terme. Les ${N} premiers termes s'arrêtent à $u_{${N - 1}}$, puisqu'on part de $u_0$.`,
          r`Tu as oublié de diviser par 2 : la somme est le nombre de termes fois la <b>moyenne</b> du premier et du dernier.`],
        correction: [[r`Les ${N} premiers termes vont de $u_0$ à $u_{${N - 1}}$. On calcule le dernier.`, r`u_{${N - 1}} = ${a} + ${N - 1} \times ${par(d)} = ${der}`], [r`Nombre de termes × (premier + dernier) ÷ 2.`, r`\dfrac{${N} \times (${a} + ${par(der)})}{2} = ${fr(v[0])}`]] };
    } },
    { id: 'sg2', notion: 'sommes', gen: () => {
      let a, d, n, der, v;
      do { a = entier(1, 10); d = entier(2, 6); n = tirer([5, 7, 9, 11, 19]); der = a + n * d; v = [(n + 1) * (a + der) / 2, n * (a + der) / 2, (n + 1) * (a + der)]; } while (new Set(v).size < 3);
      return { enonce: r`$(u_n)$ est arithmétique avec $u_0 = ${a}$ et $r = ${d}$. La somme $S_{${n}} = u_0 + u_1 + \cdots + u_{${n}}$ vaut :`, choix: v.map(x => `$${fr(x)}$`), bonne: 0,
        pourquoi: [r`$u_{${n}} = ${der}$ et il y a ${n + 1} termes : $S_{${n}} = \dfrac{${n + 1} \times (${a} + ${der})}{2} = ${fr(v[0])}$.`,
          r`Tu as compté ${n} termes. De $u_0$ à $u_{${n}}$, il y en a ${n + 1}.`,
          r`Tu as oublié de diviser par 2.`],
        correction: [[r`Dernier terme.`, r`u_{${n}} = ${a} + ${n} \times ${d} = ${der}`], [r`Formule du cours, avec $n + 1 = ${n + 1}$ termes.`, r`S_{${n}} = \dfrac{(n+1)(u_0 + u_n)}{2} = \dfrac{${n + 1} \times (${a} + ${der})}{2} = ${fr(v[0])}`]] };
    } },
    { id: 'sg3', notion: 'sommes', gen: () => {
      const a = entier(1, 5), q = tirer([2, 3]), n = entier(3, 7);
      const v = [a * (q ** (n + 1) - 1) / (q - 1), a * (q ** n - 1) / (q - 1), a * q ** n];
      return { enonce: r`$(u_n)$ est géométrique avec $u_0 = ${a}$ et $q = ${q}$. La somme $u_0 + u_1 + \cdots + u_{${n}}$ vaut :`, choix: v.map(x => `$${fr(x)}$`), bonne: 0,
        pourquoi: [r`$${a} \times \dfrac{${q}^{${n + 1}} - 1}{${q} - 1} = ${fr(v[0])}$.`,
          r`Tu as mis l'exposant ${n}. De $u_0$ à $u_{${n}}$, il y a ${n + 1} termes : l'exposant est ${n + 1}.`,
          r`C'est seulement le dernier terme, $u_{${n}} = ${a} \times ${q}^{${n}}$. La somme additionne tous les termes depuis $u_0$.`],
        correction: [[r`Somme des termes d'une suite géométrique, avec ${n + 1} termes.`, r`u_0 \times \dfrac{q^{\,n+1} - 1}{q - 1} = ${a} \times \dfrac{${q}^{${n + 1}} - 1}{${q} - 1}`], [r`On calcule.`, r`${a} \times \dfrac{${fr(q ** (n + 1))} - 1}{${q - 1}} = ${fr(v[0])}`]] };
    } },
    { id: 'sg4', notion: 'sommes', gen: () => {
      const u0 = tirer([20000, 50000, 100000]), t = tirer([5, 10, 20]), n = entier(4, 9), q = 1 + t / 100, Q = fr(q);
      const v = [u0 * (q ** (n + 1) - 1) / (q - 1), u0 * (q ** n - 1) / (q - 1), u0 * q ** n];
      return { enonce: r`Le chiffre d'affaires d'une entreprise est de ${nb(u0)} € l'année 0, puis il augmente de ${t} % par an. Le chiffre d'affaires cumulé de l'année 0 à l'année ${n} incluse vaut environ :`, choix: v.map(x => `${nb(x, 0)} €`), bonne: 0,
        pourquoi: [r`$${fr(u0)} \times \dfrac{${Q}^{${n + 1}} - 1}{${Q} - 1} \approx ${fr(v[0], 0)}$ €.`,
          r`Tu as mis l'exposant ${n}. De l'année 0 à l'année ${n}, il y a ${n + 1} années : l'exposant est ${n + 1}.`,
          r`C'est le chiffre d'affaires de la seule année ${n} ($${fr(u0)} \times ${Q}^{${n}}$), pas le cumul.`],
        correction: [[r`Le chiffre d'affaires suit une suite géométrique de raison ${nb(q)}.`, r`u_n = ${fr(u0)} \times ${Q}^{\,n}`], [r`Cumul de ${n + 1} termes, de $u_0$ à $u_{${n}}$.`, r`S_{${n}} = ${fr(u0)} \times \dfrac{${Q}^{${n + 1}} - 1}{${Q} - 1}`], [r`Calculatrice.`, r`${Q}^{${n + 1}} \approx ${fr(q ** (n + 1), 5)} \quad\text{donc}\quad S_{${n}} \approx ${fr(v[0], 0)} \text{ €}`]] };
    } },

    // Séries
    { id: 'z1', notion: 'series', enonce: r`Pour quelles valeurs du réel $x$ la série $\displaystyle\sum_{n=0}^{+\infty} \left(\dfrac{x}{2}\right)^{n}$ converge-t-elle ?`, choix: [r`$-2 < x < 2$`, r`$x < 2$`, r`$-1 < x < 1$`], bonne: 0,
      pourquoi: [r`Série géométrique de raison $q = \dfrac{x}{2}$ : elle converge si et seulement si $-1 < \dfrac{x}{2} < 1$, c'est-à-dire $-2 < x < 2$.`, r`Il manque la borne du bas : pour $x = -3$, $q = -1{,}5$ et la série diverge. La condition est $-1 < q < 1$, pas $q < 1$.`, r`Tu as appliqué la condition à $x$ au lieu de la raison $q = \dfrac{x}{2}$. Par exemple $x = 1{,}5$ donne $q = 0{,}75$ : ça converge.`],
      correction: [[r`Raison de la série géométrique.`, r`q = \dfrac{x}{2}`], [r`Condition de convergence.`, r`-1 < \dfrac{x}{2} < 1 \iff -2 < x < 2`]] },
    { id: 'z2', notion: 'series', enonce: r`La somme $\displaystyle\sum_{n=1}^{+\infty} \left(\dfrac{1}{2}\right)^{n} = \dfrac{1}{2} + \dfrac{1}{4} + \dfrac{1}{8} + \cdots$ vaut :`, choix: ['$1$', '$2$', r`$\dfrac{3}{2}$`], bonne: 0,
      pourquoi: [r`La somme commence à $n = 1$ : c'est $\dfrac{1}{1 - \frac{1}{2}} = 2$, moins le terme $n = 0$, qui vaut 1. Reste 1.`, r`La formule $\dfrac{1}{1 - q}$ compte le terme $n = 0$, qui vaut 1. Ici la somme commence à $n = 1$ : il faut l'enlever.`, r`Tu as retiré $\dfrac{1}{2}$ (le terme $n = 1$) au lieu du terme $n = 0$, qui vaut $\left(\dfrac{1}{2}\right)^{0} = 1$.`],
      correction: [[r`Somme à partir de $n = 0$.`, r`\sum_{n=0}^{+\infty} \left(\dfrac{1}{2}\right)^{n} = \dfrac{1}{1 - \frac{1}{2}} = 2`], [r`On retire le terme $n = 0$.`, r`\sum_{n=1}^{+\infty} \left(\dfrac{1}{2}\right)^{n} = 2 - 1 = 1`]] },
    { id: 'z3', notion: 'series', enonce: r`La série géométrique de raison $q = 1{,}1$, c'est-à-dire $1 + 1{,}1 + 1{,}1^{2} + \cdots$ :`, choix: ['diverge', r`converge vers $-10$`, r`converge vers $10$`], bonne: 0,
      pourquoi: [r`$q = 1{,}1$ n'est pas entre −1 et 1 : la série diverge.`, r`Tu as appliqué $\dfrac{1}{1-q}$ sans vérifier $|q| < 1$. Une somme de nombres positifs ne peut pas valoir $-10$.`, r`La formule $\dfrac{1}{1 - q}$ ne vaut que pour $|q| < 1$. Ici les termes $1{,}1^{\,n}$ grandissent : la série diverge.`] },
    { id: 'z4', notion: 'series', enonce: r`On considère la série arithmétique de premier terme $u_0 = 4$ et de raison $r = -0{,}5$. Elle :`, choix: [r`diverge vers $-\infty$`, r`converge, car $|r| < 1$`, r`converge vers $\dfrac{4}{1 - (-0{,}5)} = \dfrac{8}{3}$`], bonne: 0,
      pourquoi: [r`Une série arithmétique diverge toujours (sauf $u_0 = r = 0$). Ici les termes deviennent négatifs dès $u_9 = -0{,}5$, de plus en plus grands en valeur absolue : les sommes tendent vers $-\infty$.`, r`$|r| < 1$ est une condition sur les séries <b>géométriques</b>. Une série arithmétique diverge toujours : son terme général ne tend pas vers 0.`, r`$\dfrac{u_0}{1 - q}$ est la somme d'une série <b>géométrique</b>. Ici on ajoute $-0{,}5$ à chaque terme, on ne multiplie pas.`] },
    { id: 'z5', notion: 'series', enonce: r`On sait seulement que $\lim u_n = 0$. La série de terme général $u_n$ :`, choix: ['peut converger ou diverger', 'converge forcément', 'diverge forcément'], bonne: 0,
      pourquoi: [r`$u_n \to 0$ est nécessaire, mais pas suffisant.`, r`C'est la réciproque de la proposition 1.14, et elle est fausse : $\dfrac{1}{n} \to 0$ mais $\sum \dfrac{1}{n}$ diverge.`, r`Non : $\left(\dfrac{1}{2}\right)^{n} \to 0$ et la série correspondante converge, vers 2.`] },
    { id: 'z6', notion: 'series', enonce: r`Pour $u_n = \dfrac{1}{n}$, on calcule $\dfrac{u_{n+1}}{u_n} = \dfrac{n}{n+1}$, qui tend vers 1. Que dit la règle de D'Alembert ?`, choix: [r`rien : avec $l = 1$, le test ne permet pas de conclure`, r`la série converge, car $\dfrac{u_{n+1}}{u_n} < 1$ pour tout $n$`, r`la série diverge, car $l = 1$ n'est pas strictement inférieur à 1`], bonne: 0,
      pourquoi: [r`$l = 1$ est le cas non concluant. Le cours montre autrement que la série de terme général $\dfrac{1}{n}$ diverge, bien que $u_n \to 0$.`, r`La règle regarde la <b>limite</b> $l$ du quotient, pas ses valeurs. Ici $l = 1$ : pas de conclusion. Et cette série diverge.`, r`$l = 1$ ne permet de conclure ni dans un sens ni dans l'autre : c'est le cas « test non concluant ». La divergence se démontre autrement.`] },
    { id: 'z7', notion: 'series', enonce: r`Une série à termes strictement positifs vérifie $\dfrac{u_{n+1}}{u_n} = 0{,}9 + \dfrac{1}{n}$ pour $n \ge 1$. D'après la règle de D'Alembert, la série :`, choix: [r`converge, car la limite du quotient vaut $0{,}9$`, r`diverge, car le quotient dépasse 1 pour les premiers rangs`, r`ne relève pas de la règle, car le quotient n'est pas constant`], bonne: 0,
      pourquoi: [r`$\dfrac{1}{n} \to 0$, donc $l = 0{,}9 < 1$ : la série converge. Seule la limite compte.`, r`Le quotient vaut bien plus de 1 pour $n < 10$, mais la règle ne regarde que sa <b>limite</b> : les premiers termes ne changent pas la convergence.`, r`La règle demande seulement que le quotient ait une limite $l$ ; il n'a pas besoin d'être constant. Ici $l = 0{,}9$.`],
      correction: [[r`Limite du quotient.`, r`\dfrac{u_{n+1}}{u_n} = 0{,}9 + \dfrac{1}{n} \to 0{,}9`], [r`Règle de D'Alembert.`, r`l = 0{,}9 < 1 \;\Rightarrow\; \text{la série converge}`]] },
    { id: 'z8', notion: 'series', enonce: r`On applique la règle de D'Alembert à $u_n = n \times 0{,}5^{\,n}$ (pour $n \ge 1$). On trouve :`, choix: [r`$l = 0{,}5$ : la série converge`, r`$l = 1$ : le test ne conclut pas`, r`$l = +\infty$ : la série diverge, car $n$ tend vers $+\infty$`], bonne: 0,
      pourquoi: [r`$\dfrac{u_{n+1}}{u_n} = \dfrac{n+1}{n} \times 0{,}5 \to 1 \times 0{,}5 = 0{,}5 < 1$.`, r`$\dfrac{n+1}{n}$ tend bien vers 1, mais il est multiplié par $0{,}5$ : la limite du quotient est $0{,}5$.`, r`Dans le quotient, les $n$ se compensent : $\dfrac{n+1}{n} \to 1$. Ce qui reste, c'est $0{,}5$.`],
      correction: [[r`Quotient de deux termes consécutifs.`, r`\dfrac{u_{n+1}}{u_n} = \dfrac{(n+1) \times 0{,}5^{\,n+1}}{n \times 0{,}5^{\,n}} = \dfrac{n+1}{n} \times 0{,}5`], [r`Limite et conclusion.`, r`l = 0{,}5 < 1 \;\Rightarrow\; \text{converge}`]] },
    { id: 'z9', notion: 'series', enonce: r`La série de terme général $u_n = (-0{,}8)^{n}$ :`, choix: [r`converge, car la série des $|u_n| = 0{,}8^{\,n}$ converge`, r`diverge, car ses termes changent de signe`, r`ne peut pas être étudiée : D'Alembert ne s'applique qu'aux termes positifs`], bonne: 0,
      pourquoi: [r`$\sum 0{,}8^{\,n}$ converge (géométrique, $0{,}8 < 1$) : la série est absolument convergente, donc convergente.`, r`Changer de signe n'empêche pas de converger. Ici $|u_n| = 0{,}8^{\,n}$ et sa série converge : la série converge absolument.`, r`On peut l'étudier : soit comme série géométrique de raison $-0{,}8$ ($|q| < 1$), soit par la convergence absolue (D'Alembert sur $|u_n|$).`] },
    { id: 'z10', notion: 'series', enonce: r`On sait que $\lim u_n = 5$. La série de terme général $u_n$ :`, choix: ['diverge', 'converge vers $5$', 'peut converger ou diverger'], bonne: 0,
      pourquoi: [r`Le terme général ne tend pas vers 0 : la condition nécessaire n'est pas remplie.`, r`Tu confonds la suite et la série. On additionne une infinité de termes proches de 5 : le total explose.`, r`Le doute n'existe que si $u_n \to 0$. Ici $u_n \to 5 \neq 0$ : la série diverge à coup sûr.`] },
    { id: 'zg1', notion: 'series', gen: () => {
      let A, p, d, v;
      do { A = tirer([2, 3, 5, 6, 10]); [p, d] = tirer([[1, 2], [1, 3], [1, 4], [2, 3], [3, 4], [-1, 2], [-1, 3], [-1, 4]]); v = [A * d / (d - p), d / (d - p), A * d / (d + p)]; }
      while (v.some((x, i) => v.some((y, j) => i < j && Math.abs(x - y) < 1e-9)));
      const q = frac(p, d);
      return { enonce: r`La somme $\displaystyle\sum_{n=0}^{+\infty} ${A} \times \left(${q}\right)^{n}$ vaut :`, choix: [`$${frac(A * d, d - p)}$`, `$${frac(d, d - p)}$`, `$${frac(A * d, d + p)}$`], bonne: 0,
        pourquoi: [r`Raison $${q}$, avec $|q| < 1$ : $${A} \times \dfrac{1}{1 - q} = ${A} \times ${frac(d, d - p)} = ${frac(A * d, d - p)}$.`,
          r`Tu as oublié le facteur ${A} : chaque terme est multiplié par ${A}, la somme aussi.`,
          p > 0 ? r`Tu as calculé $\dfrac{1}{1 + q}$ au lieu de $\dfrac{1}{1 - q}$.` : r`Tu as oublié le signe de la raison : $1 - q = 1 - \left(${q}\right) = ${frac(d - p, d)}$, pas $${frac(d + p, d)}$.`],
        correction: [[r`Série géométrique de raison $${q}$, avec $|q| < 1$ : elle converge.`, r`\sum_{n=0}^{+\infty} q^{n} = \dfrac{1}{1 - q} = \dfrac{1}{1 - \left(${q}\right)} = ${frac(d, d - p)}`], [r`On multiplie par ${A}.`, r`${A} \times ${frac(d, d - p)} = ${frac(A * d, d - p)}`]] };
    } },
    { id: 'zg2', notion: 'series', gen: () => {
      const l = tirer([0, .2, .5, .9, 1, 1, 1.5, 2, 3]), k = l < 1 ? 0 : l > 1 ? 1 : 2, L = fr(l);
      return { enonce: r`$(u_n)$ est une suite à termes strictement positifs telle que $\lim \dfrac{u_{n+1}}{u_n} = ${L}$. D'après la règle de D'Alembert, la série de terme général $u_n$ :`,
        choix: ['converge', 'diverge', 'peut converger ou diverger : le test ne conclut pas'], bonne: k,
        pourquoi: k === 0 ? [r`$l = ${L} < 1$ : la série converge.`, r`Elle divergerait pour $l > 1$. Ici $l = ${L} < 1$.`, r`Le test ne reste muet que pour $l = 1$. Ici $l = ${L} < 1$ : il conclut à la convergence.`]
          : k === 1 ? [r`Elle convergerait pour $l < 1$. Ici $l = ${L} > 1$.`, r`$l = ${L} > 1$ : la série diverge, elle tend vers $+\infty$.`, r`Le test ne reste muet que pour $l = 1$. Ici $l = ${L} > 1$ : il conclut à la divergence.`]
            : [r`Il faudrait $l < 1$ strictement. Avec $l = 1$, le test ne dit rien.`, r`Il faudrait $l > 1$ strictement. Avec $l = 1$, le test ne dit rien.`, r`$l = 1$ est le cas où la règle de D'Alembert ne conclut pas : il faut une autre méthode.`] };
    } },
    { id: 'zg3', notion: 'series', gen: () => {
      const R = tirer([1000, 2000, 5000, 12000]), q = tirer([.6, .75, .8, .9]), S = R / (1 - q);
      return { enonce: r`Un projet rapporte ${nb(R)} € la première année. Ensuite, chaque année, il rapporte ${nb(q * 100, 0)} % du revenu de l'année précédente, sans limite de durée. Le total de tous les revenus est :`,
        choix: [`${nb(S, 0)} €`, `${nb(R / q, 0)} €`, 'infini : la série diverge'], bonne: 0,
        pourquoi: [r`Série géométrique de premier terme ${nb(R)} et de raison ${nb(q)} : $\dfrac{u_0}{1 - q} = \dfrac{${fr(R)}}{${fr(1 - q)}} = ${fr(S, 0)}$ €.`,
          r`Tu as divisé par $q$ au lieu de $1 - q$ : la somme est $\dfrac{u_0}{1 - q}$.`,
          r`La raison ${nb(q)} est strictement comprise entre −1 et 1 : la série géométrique converge, le total est fini.`],
        correction: [[r`Les revenus forment une suite géométrique.`, r`u_n = ${fr(R)} \times ${fr(q)}^{\,n}`], [r`$|q| < 1$ : la série converge, et le premier terme se met en facteur.`, r`S = \dfrac{u_0}{1 - q} = \dfrac{${fr(R)}}{1 - ${fr(q)}}`], [r`On calcule.`, r`S = \dfrac{${fr(R)}}{${fr(1 - q)}} = ${fr(S, 0)} \text{ €}`]] };
    } },

    // Suites récurrentes
    { id: 'r1', notion: 'recurrentes', enonce: r`Pour $(EC)$ : $x_{n+1} = 1{,}1\,x_n + 1\,000$, la solution particulière constante $c$ vaut :`, choix: [r`$-10\,000$`, r`$10\,000$`, r`$1\,000$`], bonne: 0,
      pourquoi: [r`$c = 1{,}1\,c + 1\,000$ donne $-0{,}1\,c = 1\,000$, donc $c = -10\,000$.`, r`Erreur de signe : en passant $1{,}1\,c$ à gauche, on obtient $c - 1{,}1\,c = -0{,}1\,c$.`, r`Tu as pris le second membre tel quel. Il faut résoudre $c = 1{,}1\,c + 1\,000$.`],
      correction: [[r`Une suite constante vérifie $x_{n+1} = x_n = c$.`, r`c = 1{,}1\,c + 1\,000`], [r`On regroupe les $c$ à gauche.`, r`-0{,}1\,c = 1\,000`], [r`On divise par $-0{,}1$.`, r`c = -10\,000`]] },
    { id: 'r2', notion: 'recurrentes', enonce: r`Un capital suit $x_{n+1} = 1{,}1\,x_n + 1\,000$ avec $x_0 = 5\,000$ € (placement à 10 %, versement de 1 000 € par an). Dans 10 ans, il vaudra environ :`, choix: ['28 906 €', '12 969 €', '22 969 €'], bonne: 0,
      pourquoi: [r`$x_n = 15\,000 \times 1{,}1^{\,n} - 10\,000$, donc $x_{10} \approx 28\,906$ €.`, r`C'est $5\,000 \times 1{,}1^{10}$ : la solution de l'équation homogène, sans les versements.`, r`Tu as ajouté $10 \times 1\,000$ au capital sans versement. Or chaque versement rapporte lui aussi des intérêts.`],
      correction: [[r`Équation homogène.`, r`y_n = y_0 \times 1{,}1^{\,n}`], [r`Solution particulière constante.`, r`c = 1{,}1\,c + 1\,000 \;\Rightarrow\; c = -10\,000`], [r`Solution générale, puis condition initiale.`, r`x_n = y_0 \times 1{,}1^{\,n} - 10\,000 \qquad y_0 = 5\,000 + 10\,000 = 15\,000`], [r`Dans 10 ans.`, r`x_{10} = 15\,000 \times 1{,}1^{10} - 10\,000 \approx 28\,906 \text{ €}`]] },
    { id: 'r3', notion: 'recurrentes', enonce: r`M. Dupond place 200 000 € à 6 % par an. Chaque année, après application des intérêts, il prélève 15 000 €. Son capital $x_n$ vérifie :`, choix: [r`$x_{n+1} = 1{,}06\,x_n - 15\,000$`, r`$x_{n+1} = 0{,}06\,x_n - 15\,000$`, r`$x_{n+1} = 1{,}06\,(x_n - 15\,000)$`], bonne: 0,
      pourquoi: [r`On multiplie par 1,06 (les intérêts), puis on retire 15 000.`, r`$0{,}06\,x_n$ ne donne que les intérêts. Le capital est conservé : on multiplie par 1,06.`, r`Ici le prélèvement serait fait <b>avant</b> les intérêts. L'énoncé dit : après application des intérêts.`] },
    { id: 'r4', notion: 'recurrentes', enonce: r`Pour $x_{n+1} = 1{,}06\,x_n - 15\,000$, la solution particulière constante $c$ vaut :`, choix: [r`$250\,000$`, r`$-250\,000$`, r`environ $14\,151$`], bonne: 0,
      pourquoi: [r`$-0{,}06\,c = -15\,000$, donc $c = \dfrac{15\,000}{0{,}06} = 250\,000$.`, r`Erreur de signe : $c - 1{,}06\,c = -0{,}06\,c$ et le second membre vaut $-15\,000$. Deux signes moins donnent un résultat positif.`, r`Tu as divisé 15 000 par 1,06. En regroupant les $c$, c'est par 0,06 qu'on divise.`],
      correction: [[r`Une suite constante vérifie $x_{n+1} = x_n = c$.`, r`c = 1{,}06\,c - 15\,000`], [r`On regroupe les $c$ à gauche.`, r`-0{,}06\,c = -15\,000`], [r`On divise.`, r`c = \dfrac{15\,000}{0{,}06} = 250\,000`]] },
    { id: 'r5', notion: 'recurrentes', enonce: r`Le capital de M. Dupond est $x_n = 250\,000 - 50\,000 \times 1{,}06^{\,n}$. Dans 10 ans, il vaudra environ :`, choix: ['160 458 €', '339 542 €', '50 000 €'], bonne: 0,
      pourquoi: [r`$1{,}06^{10} \approx 1{,}79085$, donc $x_{10} \approx 250\,000 - 89\,542 = 160\,458$ €.`, r`Tu as ajouté au lieu de soustraire. Le capital diminue : il ne peut pas dépasser les 200 000 € de départ.`, r`Tu as retiré $10 \times 15\,000$ aux 200 000 € en oubliant les intérêts gagnés chaque année.`],
      correction: [[r`Calculatrice.`, r`1{,}06^{10} \approx 1{,}79085`], [r`On remplace.`, r`x_{10} \approx 250\,000 - 50\,000 \times 1{,}79085 \approx 250\,000 - 89\,542 = 160\,458 \text{ €}`]] },
    { id: 'r6', notion: 'recurrentes', enonce: r`NutriBox compte $u_0 = 2\,000$ abonnés. Chaque mois, 15 % des abonnés résilient et 600 nouveaux clients s'abonnent. Le nombre d'abonnés au début du mois 1 est :`, choix: [r`$2\,300$`, r`$2\,600$`, r`$2\,210$`], bonne: 0,
      pourquoi: [r`$u_1 = 0{,}85 \times 2\,000 + 600 = 1\,700 + 600 = 2\,300$.`, r`Tu as ajouté les 600 nouveaux sans retirer les 15 % de résiliations (300 abonnés).`, r`Tu as appliqué les 15 % de départs aux nouveaux abonnés aussi : $0{,}85 \times 2\,600$. Les départs portent sur les 2 000 abonnés présents.`],
      correction: [[r`Il reste 85 % des abonnés, plus 600 nouveaux.`, r`u_{n+1} = 0{,}85\,u_n + 600`], [r`On applique à $u_0$.`, r`u_1 = 0{,}85 \times 2\,000 + 600 = 2\,300`], [r`Et encore une fois, pour le mois 2.`, r`u_2 = 0{,}85 \times 2\,300 + 600 = 2\,555`]] },
    { id: 'r7', notion: 'recurrentes', enonce: r`La solution constante $c$ de l'équation $c = 0{,}85\,c + 600$ est :`, choix: [r`$4\,000$`, r`$-4\,000$`, r`environ $706$`], bonne: 0,
      pourquoi: [r`$0{,}15\,c = 600$, donc $c = \dfrac{600}{0{,}15} = 4\,000$.`, r`Erreur de signe : $c - 0{,}85\,c = +0{,}15\,c$, donc $0{,}15\,c = 600$.`, r`Tu as divisé 600 par 0,85. En regroupant les $c$, c'est par $1 - 0{,}85 = 0{,}15$ qu'on divise.`],
      correction: [[r`On regroupe les $c$ à gauche.`, r`c - 0{,}85\,c = 600 \iff 0{,}15\,c = 600`], [r`On divise.`, r`c = \dfrac{600}{0{,}15} = 4\,000`]] },
    { id: 'r8', notion: 'recurrentes', enonce: r`On a $u_{n+1} = 0{,}85\,u_n + 600$ et $u_0 = 2\,000$. On pose $v_n = u_n - 4\,000$. La suite $(v_n)$ est :`, choix: [r`géométrique de raison $0{,}85$ et de premier terme $-2\,000$`, r`géométrique de raison $0{,}85$ et de premier terme $2\,000$`, r`arithmétique de raison $600$`], bonne: 0,
      pourquoi: [r`$v_{n+1} = 0{,}85\,v_n$ et $v_0 = 2\,000 - 4\,000 = -2\,000$.`, r`La raison est juste, mais $v_0 = u_0 - 4\,000 = -2\,000$ : n'oublie pas de retirer 4 000.`, r`$v_{n+1} = 0{,}85\,u_n - 3\,400 = 0{,}85\,(u_n - 4\,000) = 0{,}85\,v_n$ : on multiplie, on n'ajoute pas.`],
      correction: [[r`On écrit $v_{n+1}$ et on remplace $u_{n+1}$.`, r`v_{n+1} = u_{n+1} - 4\,000 = 0{,}85\,u_n + 600 - 4\,000 = 0{,}85\,u_n - 3\,400`], [r`On factorise par 0,85.`, r`v_{n+1} = 0{,}85\,(u_n - 4\,000) = 0{,}85\,v_n`], [r`Premier terme.`, r`v_0 = u_0 - 4\,000 = -2\,000`]] },
    { id: 'r9', notion: 'recurrentes', enonce: r`Le nombre d'abonnés est $u_n = 4\,000 - 2\,000 \times 0{,}85^{\,n}$ au mois $n$. À partir de quel mois dépasse-t-il 3 900 ?`, choix: ['à partir du mois 19', 'à partir du mois 18', 'jamais : 4 000 n\'est jamais atteint'], bonne: 0,
      pourquoi: [r`Il faut $2\,000 \times 0{,}85^{\,n} < 100$, soit $0{,}85^{\,n} < 0{,}05$. À la calculatrice : $u_{18} \approx 3\,893$, $u_{19} \approx 3\,909$.`, r`$u_{18} \approx 3\,893$ : pas encore 3 900. L'écart avec 4 000 est $2\,000 \times 0{,}85^{18} \approx 107$, encore au-dessus de 100.`, r`4 000 n'est jamais atteint, mais 3 900 l'est : l'écart $2\,000 \times 0{,}85^{\,n}$ tend vers 0, il passe donc sous 100.`],
      correction: [[r`On traduit la condition.`, r`4\,000 - 2\,000 \times 0{,}85^{\,n} > 3\,900 \iff 0{,}85^{\,n} < 0{,}05`], [r`On teste à la calculatrice.`, r`0{,}85^{18} \approx 0{,}054 \qquad 0{,}85^{19} \approx 0{,}046`], [r`Premier mois qui convient.`, r`n = 19`]] },
    { id: 'r10', notion: 'recurrentes', enonce: r`Avec $u_n = 4\,000 - 2\,000 \times 0{,}85^{\,n}$, le nombre d'abonnés au bout d'un an ($n = 12$) est d'environ :`, choix: [r`$3\,716$`, r`$284$`, r`$4\,284$`], bonne: 0,
      pourquoi: [r`$2\,000 \times 0{,}85^{12} \approx 284$, donc $u_{12} \approx 4\,000 - 284 = 3\,716$, soit 92,9 % de la limite.`, r`284 est l'<b>écart</b> $4\,000 - u_{12}$. Il faut le retirer de 4 000.`, r`Tu as ajouté l'écart au lieu de le soustraire. La suite reste sous 4 000.`],
      correction: [[r`Calculatrice.`, r`0{,}85^{12} \approx 0{,}14224`], [r`Écart avec la limite.`, r`4\,000 - u_{12} = 2\,000 \times 0{,}85^{12} \approx 284`], [r`Nombre d'abonnés.`, r`u_{12} \approx 4\,000 - 284 = 3\,716`], [r`Part de la limite atteinte.`, r`\dfrac{3\,716}{4\,000} \approx 92{,}9\,\%`]] },
    { id: 'r11', notion: 'recurrentes', enonce: r`Avec $u_n = 4\,000 - 2\,000 \times 0{,}85^{\,n}$, la somme $u_0 + u_1 + \cdots + u_{11}$ (abonnements-mois des douze premiers mois) vaut environ :`, choix: [r`$36\,563$`, r`$59\,437$`, r`$48\,000$`], bonne: 0,
      pourquoi: [r`$12 \times 4\,000 - 2\,000 \times \dfrac{1 - 0{,}85^{12}}{0{,}15} \approx 48\,000 - 11\,437 = 36\,563$.`, r`Tu as ajouté la partie géométrique au lieu de la soustraire. Chaque $u_n$ est inférieur à 4 000 : la somme est inférieure à 48 000.`, r`Tu as compté 4 000 abonnés chaque mois. Il faut retirer la somme des écarts $2\,000 \times 0{,}85^{\,n}$.`],
      correction: [[r`On additionne séparément les deux morceaux, sur 12 termes ($n = 0$ à 11).`, r`\sum_{n=0}^{11} u_n = 12 \times 4\,000 - 2\,000 \times \sum_{n=0}^{11} 0{,}85^{\,n}`], [r`Somme géométrique de 12 termes.`, r`\sum_{n=0}^{11} 0{,}85^{\,n} = \dfrac{1 - 0{,}85^{12}}{1 - 0{,}85} \approx 5{,}7184`], [r`On assemble.`, r`48\,000 - 2\,000 \times 5{,}7184 \approx 36\,563`], [r`Chiffre d'affaires correspondant, à 25 € par abonné et par mois (914 081 € si on n'arrondit pas la somme).`, r`25 \times 36\,563 = 914\,075 \text{ €}`]] },
    { id: 'r12', notion: 'recurrentes', enonce: r`Dans le modèle $u_{n+1} = 0{,}85\,u_n + 600$, le nombre d'abonnés tend vers 4 000. Si le nombre de nouveaux abonnés passe de 600 à 1 200 par mois, le niveau de long terme devient :`, choix: ['8 000 : il double', '4 600 : il gagne 600', '4 000 : il ne change pas'], bonne: 0,
      pourquoi: [r`$c = \dfrac{1\,200}{0{,}15} = 8\,000$.`, r`Les 600 abonnés supplémentaires arrivent <b>chaque mois</b>, pas une seule fois. On recalcule : $c = 0{,}85\,c + 1\,200$.`, r`Le niveau de long terme dépend du second membre : $c = \dfrac{b}{1 - a}$. Si $b$ double, $c$ double.`],
      correction: [[r`Nouvelle solution constante.`, r`c = 0{,}85\,c + 1\,200 \iff 0{,}15\,c = 1\,200`], [r`On divise.`, r`c = \dfrac{1\,200}{0{,}15} = 8\,000`]] },
    { id: 'r13', notion: 'recurrentes', enonce: r`Dans le modèle NutriBox (600 nouveaux abonnés par mois, limite 4 000), le taux de résiliation passe de 15 % à 20 %. Le niveau de long terme devient :`, choix: ['3 000, soit une baisse de 25 %', '3 800, soit une baisse de 5 %', '3 600, soit une baisse de 10 %'], bonne: 0,
      pourquoi: [r`$c = 0{,}8\,c + 600$ donne $c = \dfrac{600}{0{,}2} = 3\,000$, soit $\dfrac{1\,000}{4\,000} = 25\,\%$ de moins.`, r`Le taux gagne 5 points, mais le niveau de long terme ne baisse pas de 5 % : il vaut $\dfrac{600}{0{,}20}$.`, r`C'est à peu près ce qu'affirme le directeur (« moins de 10 % »), à tort. On recalcule : $c = \dfrac{600}{0{,}20} = 3\,000$.`],
      correction: [[r`Avec 20 % de résiliations, il reste 80 % des abonnés.`, r`u_{n+1} = 0{,}8\,u_n + 600`], [r`Nouvelle solution constante.`, r`0{,}2\,c = 600 \iff c = 3\,000`], [r`Baisse par rapport à 4 000.`, r`\dfrac{4\,000 - 3\,000}{4\,000} = 25\,\%`]] },
    { id: 'r14', notion: 'recurrentes', enonce: r`Deux épargnants suivent la même règle $x_{n+1} = 1{,}1\,x_n + 1\,000$, l'un avec $x_0 = 5\,000$ €, l'autre avec $x_0 = 6\,000$ €. L'écart $d_n$ entre leurs capitaux l'année $n$ vaut :`, choix: [r`$1\,000 \times 1{,}1^{\,n}$`, r`$1\,000$ chaque année`, r`$1\,000 + 1\,000\,n$`], bonne: 0,
      pourquoi: [r`Le $+\,1\,000$ s'annule dans la différence : $d_{n+1} = 1{,}1\,d_n$. L'écart vérifie $(EH)$, c'est une suite géométrique de raison 1,1 et de premier terme 1 000.`, r`L'écart de départ ne se conserve pas : les intérêts portent aussi sur ces 1 000 € de plus. Après un an : $7\,600 - 6\,500 = 1\,100$ €.`, r`Les deux reçoivent le même versement de 1 000 € : il n'augmente pas l'écart. C'est le taux de 10 % qui le fait grossir, de façon géométrique.`],
      correction: [[r`On soustrait les deux équations.`, r`d_{n+1} = 1{,}1\,x'_n + 1\,000 - (1{,}1\,x_n + 1\,000) = 1{,}1\,d_n`], [r`Suite géométrique de premier terme $d_0 = 1\,000$.`, r`d_n = 1\,000 \times 1{,}1^{\,n}`]] },
    { id: 'r15', notion: 'recurrentes', enonce: r`Pour $(EC)$ : $x_{n+1} = a\,x_n + u_n$ avec un second membre $u_n = cn + d$, on cherche une solution particulière de la forme :`, choix: [r`$\bar{x}_n = An + B$`, r`$\bar{x}_n = k$ (constante)`, r`$\bar{x}_n = A \times a^{\,n}$`], bonne: 0,
      pourquoi: [r`On cherche $\bar{x}_n$ de la même forme que le second membre.`, r`Une constante convient quand le second membre est constant. Ici il dépend de $n$.`, r`$A \times a^{\,n}$ est la forme des solutions de l'équation <b>homogène</b>, pas d'une solution particulière.`] },
    { id: 'r16', notion: 'recurrentes', enonce: r`On considère l'équation homogène $(EH)$ : $y_{n+1} = -0{,}5\,y_n$. Ses solutions (avec $y_0 \neq 0$) :`, choix: [r`tendent toutes vers $0$, en changeant de signe à chaque rang`, r`n'ont pas de limite, car $a < 0$ fait alterner le signe`, r`sont des suites arithmétiques de raison $-0{,}5$`], bonne: 0,
      pourquoi: [r`$y_n = (-0{,}5)^{n}\,y_0$ et $|a| = 0{,}5 < 1$ : $y_n \to 0$, quel que soit $y_0$.`, r`Le signe alterne, mais les termes sont divisés par 2 à chaque rang : avec $|a| < 1$, ils tendent vers 0.`, r`$y_{n+1} = a\,y_n$ <b>multiplie</b> par $a$ : la solution est géométrique, $y_n = a^{\,n}\,y_0$.`] },
    { id: 'rg1', notion: 'recurrentes', gen: () => {
      let a, b, c, X;
      do {
        a = tirer([1.1, 1.2, 1.05, 0.8, 0.9, 0.5]);
        b = a > 1 ? tirer([-500, -200, -100, 100, 200, 300]) : tirer([100, 200, 300, 600]);
        c = Math.round(b / (1 - a)); X = tirer([1000, 2000, 5000, 10000]);
      } while (X === c || X + c === 0);
      const ch = (y, k) => r`$x_n = ${fr(y)} \times ${fr(a)}^{\,n} ${sig(k)}$`;
      return { enonce: r`On considère $x_{n+1} = ${fr(a)}\,x_n ${sig(b)}$ avec $x_0 = ${fr(X)}$. Pour tout $n$ :`, choix: [ch(X - c, c), ch(X, c), ch(X + c, -c)], bonne: 0,
        pourquoi: [r`Solution constante : $c = ${fr(a)}\,c ${sig(b)}$ donne $c = ${fr(c)}$. En $n = 0$ : $x_0 = y_0 ${sig(c)}$, donc $y_0 = ${fr(X)} - ${par(c)} = ${fr(X - c)}$.`,
          r`Tu as pris $y_0 = x_0$. Mais en $n = 0$, la formule donne $x_0 = y_0 + c$ : il faut $y_0 = x_0 - c = ${fr(X - c)}$.`,
          r`Erreur de signe sur la solution constante : $c = \dfrac{${fr(b)}}{1 - ${fr(a)}} = ${fr(c)}$, pas $${fr(-c)}$.`],
        correction: [[r`Solution constante $c$.`, r`c = ${fr(a)}\,c ${sig(b)} \;\Rightarrow\; c = \dfrac{${fr(b)}}{1 - ${fr(a)}} = ${fr(c)}`], [r`Solution générale.`, r`x_n = y_0 \times ${fr(a)}^{\,n} ${sig(c)}`], [r`Condition initiale, en $n = 0$.`, r`${fr(X)} = y_0 ${sig(c)} \;\Rightarrow\; y_0 = ${fr(X - c)}`]] };
    } },
    { id: 'rg2', notion: 'recurrentes', gen: () => {
      let N, t, u0, c;
      do { N = tirer([200, 300, 500, 600, 800]); t = tirer([10, 20, 25, 40]); u0 = tirer([1000, 2000, 3000, 5000]); c = N / (t / 100); } while (Math.abs(u0 - c) < 1);
      const a = 1 - t / 100, A = fr(a), T = fr(t / 100);
      return { enonce: r`Une plateforme compte ${nb(u0)} abonnés. Chaque mois, ${t} % des abonnés résilient et ${N} nouveaux s'abonnent : $u_{n+1} = ${A}\,u_n + ${N}$. À long terme, le nombre d'abonnés :`,
        choix: [`se stabilise vers ${nb(c, 0)}`, `se stabilise vers ${nb(N / a, 0)}`, 'augmente sans limite'], bonne: 0,
        pourquoi: [r`Solution constante : $${T}\,c = ${N}$, donc $c = ${fr(c, 0)}$. Comme $|${A}| < 1$, la suite tend vers $c$.`,
          r`Tu as divisé ${N} par ${nb(a)}. De $c = ${A}\,c + ${N}$, on tire $${T}\,c = ${N}$ : on divise par ${nb(t / 100)}.`,
          r`Plus il y a d'abonnés, plus il y a de départs (${t} % du total). La suite s'écrit $u_n = c + (u_0 - c) \times ${A}^{\,n}$ et converge, car $|${A}| < 1$.`],
        correction: [[r`Solution constante.`, r`c = ${A}\,c + ${N} \iff ${T}\,c = ${N} \iff c = ${fr(c, 0)}`], [r`Forme générale, avec $u_0 = ${fr(u0)}$.`, r`u_n = ${fr(c, 0)} ${sig(u0 - c)} \times ${A}^{\,n}`], [r`$|${A}| < 1$, donc $${A}^{\,n} \to 0$.`, r`\lim u_n = ${fr(c, 0)}`]] };
    } },
    { id: 'rg3', notion: 'recurrentes', gen: () => {
      const a = tirer([1.05, 1.1, 1.2, .5, .8]), b = tirer([100, 200, 500, 1000]), x0 = tirer([1000, 2000, 5000]), A = fr(a);
      const x1 = a * x0 + b, x2 = a * x1 + b, v = [x2, a * a * x0 + b, a * a * x0 + 2 * b];
      return { enonce: r`On considère $x_{n+1} = ${A}\,x_n + ${fr(b)}$ avec $x_0 = ${fr(x0)}$. Alors $x_2$ vaut :`, choix: v.map(x => `$${fr(x, 2)}$`), bonne: 0,
        pourquoi: [r`$x_1 = ${fr(x1, 2)}$, puis $x_2 = ${A} \times ${fr(x1, 2)} + ${fr(b)} = ${fr(x2, 2)}$.`,
          r`Tu as calculé $${A}^{2} \times ${fr(x0)}$ puis ajouté ${nb(b)} une seule fois. Il faut ajouter ${nb(b)} à <b>chaque</b> étape.`,
          r`Tu as ajouté deux fois ${nb(b)} à la fin. Le premier ajout est lui aussi multiplié par ${nb(a)} à la deuxième étape.`],
        correction: [[r`Première étape.`, r`x_1 = ${A} \times ${fr(x0)} + ${fr(b)} = ${fr(x1, 2)}`], [r`Deuxième étape, à partir de $x_1$.`, r`x_2 = ${A} \times ${fr(x1, 2)} + ${fr(b)} = ${fr(x2, 2)}`]] };
    } },

    // Étude de cas NutriBox, questions 3 à 5 (ajoutées après relecture)
    { id: 'nbx1', notion: 'recurrentes', enonce: r`Une start-up a $u_0 = 2\,000$ abonnés et $u_{n+1} = 0{,}85\,u_n + 600$. On a montré que $u_n = 4\,000 - 2\,000 \times 0{,}85^{n}$. La suite $(u_n)$ est :`, choix: ['croissante et majorée par 4 000', 'décroissante et minorée par 4 000', 'croissante et non majorée'], bonne: 0,
      pourquoi: [r`$2\,000 \times 0{,}85^{n}$ diminue vers 0 en restant positif : on retire de moins en moins à 4 000, donc $u_n$ augmente sans jamais dépasser 4 000.`,
        r`C'est le terme $2\,000 \times 0{,}85^{n}$ qui décroît. Comme on le <b>soustrait</b> de 4 000, $u_n$ augmente : $u_0 = 2\,000$, $u_1 = 2\,300$.`,
        r`$u_n = 4\,000 - (\text{un nombre positif})$ : elle reste toujours en dessous de 4 000.`] },
    { id: 'nbx2', notion: 'recurrentes', enonce: r`Avec $u_0 = 2\,000$ et $u_{n+1} = 0{,}85\,u_n + 600$, on pose $v_n = 4\,000 - u_n$ (l'écart avec la limite). La suite $(v_n)$ est :`, choix: ['géométrique de raison 0,85 et de premier terme 2 000', 'arithmétique de raison 600', 'géométrique de raison 0,15 et de premier terme 2 000'], bonne: 0,
      pourquoi: [r`$v_{n+1} = 4\,000 - 0{,}85\,u_n - 600 = 3\,400 - 0{,}85\,u_n = 0{,}85\,(4\,000 - u_n) = 0{,}85\,v_n$, et $v_0 = 4\,000 - 2\,000$.`,
        r`600 est le nombre de nouveaux abonnés, pas une raison : l'écart avec 4 000 est <b>multiplié</b> par 0,85 chaque mois, il n'augmente pas de 600.`,
        r`15 % est la part des abonnés qui partent. L'écart avec la limite, lui, est multiplié par ce qui reste : $1 - 0{,}15 = 0{,}85$.`],
      correction: [[r`On exprime $v_{n+1}$.`, r`v_{n+1} = 4\,000 - u_{n+1} = 4\,000 - 0{,}85\,u_n - 600 = 3\,400 - 0{,}85\,u_n`], [r`On factorise par 0,85, en remarquant que $3\,400 = 0{,}85 \times 4\,000$.`, r`v_{n+1} = 0{,}85\,(4\,000 - u_n) = 0{,}85\,v_n`], [r`Premier terme.`, r`v_0 = 4\,000 - 2\,000 = 2\,000`]] },
    { id: 'nbx3', notion: 'recurrentes', enonce: r`Sur les douze premiers mois, le total des abonnements est $u_0 + u_1 + \cdots + u_{11} \approx 36\,563$ abonnements-mois. Chaque abonné paie 25 € par mois et coûte 9 € par mois à servir ; les frais fixes de l'année sont de 120 000 €. Le résultat de l'année est d'environ :`, choix: ['465 000 €', '794 000 €', '648 000 €'], bonne: 0,
      pourquoi: [r`Marge de $25 - 9 = 16$ € par abonnement-mois : $36\,563 \times 16 - 120\,000 \approx 465\,000$ €.`, r`Tu as oublié le coût de 9 € par abonné : $36\,563 \times 25 - 120\,000 \approx 794\,000$ €. C'est le chiffre d'affaires moins les frais fixes, pas le résultat.`, r`Tu as compté 4 000 abonnés chaque mois. Mais la start-up part de 2 000 et n'approche 4 000 que peu à peu : il faut le total réel, 36 563.`],
      correction: [[r`Marge par abonnement-mois.`, r`25 - 9 = 16`], [r`Résultat de l'année.`, r`36\,563 \times 16 - 120\,000 \approx 465\,008`]] },

    // Questions de cours (ajout du 2 décembre) : définitions, énoncés et conditions de validité, sans calcul
    // Vocabulaire
    { id: 'qc1', notion: 'bases', enonce: r`Dans les notations du cours, $(u_n)$, écrit avec des parenthèses, désigne :`, choix: [r`la suite tout entière`, r`le terme de rang $n$`, r`le rang $n$`], bonne: 0,
      pourquoi: [r`Avec les parenthèses, $(u_n)$ ou $(u_n)_{n \in \mathbb{N}}$ désigne la suite, c'est-à-dire la liste de tous ses termes.`,
        r`Le terme de rang $n$ s'écrit $u_n$, sans parenthèses : c'est un nombre, l'image de l'entier $n$.`,
        r`Le rang est l'entier $n$ lui-même, l'indice. $(u_n)$ désigne la suite entière.`] },
    { id: 'qc2', notion: 'bases', enonce: r`Par définition, une suite monotone est une suite :`, choix: [r`croissante ou décroissante`, r`majorée et minorée`, r`dont tous les termes ont le même signe`], bonne: 0,
      pourquoi: [r`Définition 1.2 : monotone veut dire croissante ou décroissante. Elle ne change jamais de sens.`,
        r`Majorée et minorée, c'est la définition de <b>bornée</b>. $(-1)^n$ est bornée sans être monotone.`,
        r`Le signe des termes ne dit rien du sens de variation : $2 + (-1)^n$ vaut 3, 1, 3, 1… Tous ses termes sont positifs, et elle n'est pas monotone.`] },
    { id: 'qc3', notion: 'bases', enonce: r`Dans la définition d'une suite majorée ($u_n \le M$ pour tout $n$), le nombre $M$ :`, choix: [r`est le même pour tous les rangs $n$`, r`peut changer à chaque rang $n$`, r`est forcément le plus grand terme de la suite`], bonne: 0,
      pourquoi: [r`On écrit « il existe $M$ tel que, pour tout $n$, $u_n \le M$ » : un seul plafond, valable pour tous les termes.`,
        r`Si $M$ pouvait changer avec $n$, toute suite serait majorée : il suffirait de prendre $M = u_n$. Le plafond est fixé une fois pour toutes.`,
        r`Un majorant n'est pas forcément un terme de la suite, et il n'est pas unique : $\dfrac{1}{1+n}$ est majorée par 1, mais aussi par 2 ou par 10.`] },
    // Suites arithmétiques
    { id: 'qc4', notion: 'arith', enonce: r`Une suite $(u_n)$ est arithmétique de raison $r$ si, pour tout entier $n$ :`, choix: [r`$u_{n+1} = u_n + r$`, r`$u_{n+1} = r\,u_n$`, r`$u_{n+1} = u_n + n\,r$`], bonne: 0,
      pourquoi: [r`Définition 1.4 : on passe d'un terme au suivant en ajoutant toujours le même nombre $r$.`,
        r`Multiplier par un nombre fixe, c'est la définition d'une suite <b>géométrique</b>.`,
        r`On ajoute $r$, pas $n\,r$ : la quantité ajoutée est la même à chaque étape. Le produit $nr$ apparaît dans le terme général, $u_n = u_0 + nr$.`] },
    { id: 'qc5', notion: 'arith', enonce: r`$(u_n)$ est arithmétique de raison $r$. À partir d'un terme $u_p$ quelconque, le terme général s'écrit :`, choix: [r`$u_n = u_p + (n - p)\,r$`, r`$u_n = u_p + n\,r$`, r`$u_n = u_p + (n + p)\,r$`], bonne: 0,
      pourquoi: [r`Entre les rangs $p$ et $n$, il y a $n - p$ étapes : on ajoute $n - p$ fois la raison.`,
        r`C'est la formule du cas $p = 0$ : $u_n = u_0 + nr$. En partant de $u_p$, il ne reste que $n - p$ étapes.`,
        r`On <b>retire</b> $p$ à $n$ : les $p$ premières étapes sont déjà comptées dans $u_p$.`] },
    { id: 'qc6', notion: 'arith', enonce: r`Une suite arithmétique de raison $r = 0$ est :`, choix: [r`constante`, r`nulle : tous ses termes valent $0$`, r`géométrique de raison $0$`], bonne: 0,
      pourquoi: [r`On ajoute 0 à chaque étape : tous les termes valent $u_0$ (proposition 1.4).`,
        r`Elle est constante, égale à $u_0$. Elle n'est nulle que si, en plus, $u_0 = 0$.`,
        r`Une suite constante (non nulle) est géométrique de raison 1, pas 0 : on multiplie par 1 pour garder la même valeur. Et le cours exige $q \neq 0$.`] },
    { id: 'qc7', notion: 'arith', enonce: r`Dans un placement à <b>intérêts simples</b>, le capital suit un modèle :`, choix: [r`arithmétique : les intérêts sont calculés chaque année sur le capital initial`, r`géométrique : les intérêts sont calculés chaque année sur le capital déjà acquis`, r`géométrique : les intérêts sont calculés chaque année sur le capital initial`], bonne: 0,
      pourquoi: [r`Les intérêts sont les mêmes chaque année : on ajoute toujours le même montant au capital.`,
        r`C'est la description des intérêts <b>composés</b>.`,
        r`Si les intérêts sont toujours calculés sur le capital initial, on ajoute le même montant chaque année : c'est une suite arithmétique, pas géométrique.`] },
    // Suites géométriques
    { id: 'qc8', notion: 'geo', enonce: r`Une suite $(u_n)$ est géométrique de raison $q$ si, pour tout entier $n$ :`, choix: [r`$u_{n+1} = q\,u_n$`, r`$u_{n+1} = u_n + q$`, r`$u_{n+1} = (u_n)^{q}$`], bonne: 0,
      pourquoi: [r`Définition 1.4 : on passe d'un terme au suivant en multipliant toujours par le même nombre $q$.`,
        r`Ajouter un nombre fixe, c'est la définition d'une suite <b>arithmétique</b>.`,
        r`On multiplie le terme par $q$, on ne l'élève pas à la puissance $q$. La puissance apparaît dans le terme général : $u_n = q^{\,n}\,u_0$.`] },
    { id: 'qc9', notion: 'geo', enonce: r`Le terme général d'une suite géométrique de premier terme $u_0$ et de raison $q$ est :`, choix: [r`$u_n = q^{\,n}\,u_0$`, r`$u_n = u_0 + n\,q$`, r`$u_n = (q\,u_0)^{n}$`], bonne: 0,
      pourquoi: [r`De $u_0$ à $u_n$, on multiplie $n$ fois par $q$.`,
        r`C'est le terme général d'une suite <b>arithmétique</b> de raison $q$.`,
        r`Seule la raison est élevée à la puissance $n$, pas le premier terme : $5\,000 \times 1{,}05^{10}$ n'est pas $(5\,000 \times 1{,}05)^{10}$.`] },
    { id: 'qc10', notion: 'geo', enonce: r`Dans la définition du cours, la raison $q$ d'une suite géométrique doit vérifier :`, choix: [r`$q \neq 0$`, r`$q > 0$`, r`$q \neq 1$`], bonne: 0,
      pourquoi: [r`Définition 1.4 : « géométrique de raison $q \neq 0$ ». C'est la seule condition.`,
        r`Une raison négative est permise : avec $q = -2$, les termes changent de signe à chaque étape.`,
        r`$q = 1$ est permis : la suite est alors constante, égale à $u_0$.`] },
    { id: 'qc11', notion: 'geo', enonce: r`Dans un placement à <b>intérêts composés</b>, les intérêts d'une année sont calculés sur :`, choix: [r`le capital déjà acquis`, r`le capital initial`, r`les seuls intérêts de l'année précédente`], bonne: 0,
      pourquoi: [r`Capital de départ et intérêts déjà versés : le capital est multiplié par le même nombre chaque année, d'où le modèle géométrique.`,
        r`Ce sont les intérêts <b>simples</b> (modèle arithmétique).`,
        r`Ils portent sur tout le capital acquis : le capital de départ plus tous les intérêts déjà versés.`] },
    // Limite et convergence
    { id: 'qc12', notion: 'convergence', enonce: r`Une suite qui ne converge pas est dite :`, choix: [r`divergente`, r`non bornée`, r`indéterminée`], bonne: 0,
      pourquoi: [r`Définition 1.5 : si $(u_n)$ ne converge pas, on dit qu'elle diverge. Cela couvre deux cas : une limite infinie, ou pas de limite du tout.`,
        r`Une suite peut diverger en restant bornée : $(-1)^n$ reste entre $-1$ et $1$.`,
        r`« Indéterminée » qualifie une forme rencontrée dans un calcul de limite, comme $\dfrac{+\infty}{+\infty}$, pas une suite.`] },
    { id: 'qc13', notion: 'convergence', enonce: r`Quand une suite converge, sa limite est :`, choix: [r`unique`, r`égale à son premier terme`, r`unique seulement si la suite est monotone`], bonne: 0,
      pourquoi: [r`Proposition 1.2 : une suite convergente n'a qu'une seule limite.`,
        r`$\dfrac{1}{1+n}$ part de $u_0 = 1$ et converge vers 0 : la limite n'a rien à voir avec le premier terme.`,
        r`L'unicité vaut pour toute suite convergente, monotone ou non : $\dfrac{(-1)^n}{n+1}$ oscille et n'a qu'une limite, 0.`] },
    { id: 'qc14', notion: 'convergence', enonce: r`Dire que $(u_n)$ tend vers $+\infty$, c'est dire que :`, choix: [r`pour tout $A > 0$, on a $u_n > A$ pour $n$ assez grand`, r`il existe un $A > 0$ tel que $u_n > A$ pour $n$ assez grand`, r`$(u_n)$ est strictement croissante`], bonne: 0,
      pourquoi: [r`Définition 1.6 : les termes finissent par dépasser n'importe quel seuil $A$, aussi grand soit-il.`,
        r`Un seul seuil ne suffit pas : la suite constante $u_n = 5$ dépasse $A = 1$ sans tendre vers $+\infty$. Il faut dépasser <b>tous</b> les seuils.`,
        r`Croissante ne suffit pas : $1 - \dfrac{1}{1+n}$ est strictement croissante et converge vers 1.`] },
    { id: 'qc15', notion: 'convergence', enonce: r`Une suite géométrique $u_n = u_0\,q^{\,n}$ (avec $u_0 \neq 0$) de raison $-1 < q < 0$ :`, choix: [r`converge vers $0$, en changeant de signe à chaque étape`, r`diverge, parce que ses termes changent de signe`, r`tend vers $-\infty$`], bonne: 0,
      pourquoi: [r`$|q| < 1$ : la suite converge vers 0. La raison négative fait seulement alterner les signes (proposition 1.5).`,
        r`L'alternance de signes n'empêche pas de converger : $(-0{,}5)^n$ vaut 1 ; −0,5 ; 0,25… et se rapproche de 0. La divergence, c'est pour $q \le -1$.`,
        r`Un terme sur deux est positif, et les valeurs absolues diminuent : la suite ne peut pas plonger vers $-\infty$.`] },
    // Théorèmes de convergence
    { id: 'qc16', notion: 'theoremes', enonce: r`On sait que $(u_n) \to l_1$ et $(v_n) \to l_2$. Pour conclure que $\dfrac{u_n}{v_n} \to \dfrac{l_1}{l_2}$, le cours demande une seule condition :`, choix: [r`$l_2 \neq 0$`, r`$l_1 \neq 0$`, r`$l_1 \neq l_2$`], bonne: 0,
      pourquoi: [r`On ne divise pas par 0 : la proposition 1.9 exige $l_2 \neq 0$.`,
        r`Le numérateur peut tendre vers 0 : le quotient tend alors vers $\dfrac{0}{l_2} = 0$.`,
        r`Les deux limites peuvent être égales : avec $l_1 = l_2 = 2$, le quotient tend vers 1. Seul $l_2 = 0$ pose problème.`] },
    { id: 'qc17', notion: 'theoremes', enonce: r`Une « forme indéterminée », comme $\dfrac{+\infty}{+\infty}$, est une situation où :`, choix: [r`les règles de calcul ne concluent pas : il faut d'abord transformer l'expression`, r`la limite n'existe pas, puisque les deux infinis se neutralisent`, r`la limite vaut $1$, comme pour tout quotient d'une quantité par elle-même`], bonne: 0,
      pourquoi: [r`Le cours les dit « non conclusives » : on transforme l'expression avant de passer à la limite.`,
        r`Indéterminée ne veut pas dire sans limite : $\dfrac{n}{n^2} = \dfrac{1}{n}$ est de cette forme et tend vers 0.`,
        r`$\dfrac{+\infty}{+\infty}$ ne se simplifie pas comme $\dfrac{a}{a}$ : $\dfrac{n^2}{n} = n$ tend vers $+\infty$, et $\dfrac{3n-7}{2n+8}$ tend vers $\dfrac{3}{2}$.`] },
    { id: 'qc18', notion: 'theoremes', enonce: r`$(u_n)$ est croissante et majorée par $5$. Alors :`, choix: [r`elle converge, mais sa limite ne vaut pas forcément $5$`, r`elle converge vers $5$, la valeur de son majorant`, r`elle tend vers $+\infty$, puisqu'elle ne cesse de croître`], bonne: 0,
      pourquoi: [r`La proposition 1.10 dit que la limite existe, pas ce qu'elle vaut. $u_n = 1 - \dfrac{1}{1+n}$ est croissante, majorée par 5, et converge vers 1.`,
        r`5 est un majorant parmi d'autres (6 et 10 en sont aussi). La limite peut être plus petite.`,
        r`Une suite majorée ne dépasse jamais son plafond : elle ne peut pas tendre vers $+\infty$.`] },
    { id: 'qc19', notion: 'theoremes', enonce: r`Deux suites $(u_n)$ et $(v_n)$, avec $u_n \le v_n$, sont adjacentes lorsque :`, choix: [r`$(u_n)$ est croissante, $(v_n)$ est décroissante, et $\lim (v_n - u_n) = 0$`, r`$(u_n)$ et $(v_n)$ sont toutes les deux croissantes, et $\lim (v_n - u_n) = 0$`, r`$(u_n)$ est croissante, $(v_n)$ est décroissante, et $v_n - u_n = 1$ pour tout $n$`], bonne: 0,
      pourquoi: [r`Définition 1.7. Elles convergent alors vers la même limite (proposition 1.11).`,
        r`Il faut que les deux suites aillent l'une vers l'autre : celle du bas monte, celle du haut descend.`,
        r`L'écart doit tendre vers 0. S'il reste égal à 1, les deux suites ne peuvent pas avoir la même limite.`] },
    // Sommes de termes
    { id: 'qc20', notion: 'sommes', enonce: r`Pour une suite arithmétique, la somme $S_n = u_0 + u_1 + \cdots + u_n$ est égale à :`, choix: [r`$\dfrac{(n+1)(u_0 + u_n)}{2}$`, r`$\dfrac{n\,(u_0 + u_n)}{2}$`, r`$(n+1)(u_0 + u_n)$`], bonne: 0,
      pourquoi: [r`Nombre de termes ($n + 1$) multiplié par la moyenne du premier et du dernier.`,
        r`De $u_0$ à $u_n$, il y a $n + 1$ termes, pas $n$.`,
        r`Il manque la division par 2 : on multiplie le nombre de termes par la <b>moyenne</b> du premier et du dernier, pas par leur somme.`] },
    { id: 'qc21', notion: 'sommes', enonce: r`Une suite part de $u_0$. La « somme de ses 10 premiers termes » est la somme :`, choix: [r`de $u_0$ à $u_9$`, r`de $u_0$ à $u_{10}$`, r`de $u_1$ à $u_{10}$`], bonne: 0,
      pourquoi: [r`Dix termes en partant de $u_0$ : $u_0, u_1, \dots, u_9$. Dans la formule de $S_n$, on prend $n = 9$ (exemple 1.10 du cours).`,
        r`De $u_0$ à $u_{10}$, il y a 11 termes.`,
        r`Cela ferait bien 10 termes, mais la suite commence à $u_0$ : son premier terme est $u_0$, pas $u_1$.`] },
    { id: 'qc22', notion: 'sommes', enonce: r`La formule $1 + q + \cdots + q^{n} = \dfrac{1 - q^{\,n+1}}{1 - q}$ ne s'applique pas lorsque :`, choix: [r`$q = 1$`, r`$q < 0$`, r`$q > 1$`], bonne: 0,
      pourquoi: [r`Le dénominateur $1 - q$ serait nul. Dans ce cas tous les termes valent 1 et la somme vaut simplement $n + 1$.`,
        r`Elle reste valable pour une raison négative. Avec $q = -1$ et $n = 2$ : $\dfrac{1 - (-1)^3}{1 - (-1)} = \dfrac{2}{2} = 1$, et on a bien $1 - 1 + 1 = 1$.`,
        r`Elle reste valable pour $q > 1$ : c'est celle du chiffre d'affaires cumulé, avec $q = 1{,}1$. C'est la somme <b>infinie</b> $\dfrac{1}{1-q}$ qui exige $|q| < 1$.`] },
    // Séries
    { id: 'qc23', notion: 'series', enonce: r`La série de terme général $u_n$ est, par définition :`, choix: [r`la suite $(S_n)$ des sommes partielles $S_n = u_0 + u_1 + \cdots + u_n$`, r`la suite $(u_n)$ elle-même`, r`la suite des différences $u_{n+1} - u_n$`], bonne: 0,
      pourquoi: [r`Définition 1.8 : étudier une série, c'est étudier la suite des cumuls $S_n$.`,
        r`La suite $(u_n)$ donne les termes qu'on additionne. La série, c'est la suite de leurs cumuls.`,
        r`Une série additionne les termes, elle ne les soustrait pas. La différence $u_{n+1} - u_n$ sert à étudier le sens de variation.`] },
    { id: 'qc24', notion: 'series', enonce: r`Dire que la série de terme général $u_n$ converge, c'est dire que :`, choix: [r`la suite $(S_n)$ des sommes partielles converge`, r`la suite $(u_n)$ converge`, r`la suite $(u_n)$ est décroissante`], bonne: 0,
      pourquoi: [r`Définition 1.8. La limite de $(S_n)$ se note alors $S = \displaystyle\sum_{n=0}^{+\infty} u_n$.`,
        r`Ce n'est pas la même chose : la suite constante $u_n = 1$ converge (vers 1), et pourtant $S_n = n + 1$ tend vers $+\infty$.`,
        r`Décroître ne suffit pas : $\dfrac{1}{n}$ décroît vers 0, et la série $\sum \dfrac{1}{n}$ diverge.`] },
    { id: 'qc25', notion: 'series', enonce: r`Dans la règle de D'Alembert, on étudie la limite $l$ de :`, choix: [r`$\dfrac{u_{n+1}}{u_n}$`, r`$u_{n+1} - u_n$`, r`$\dfrac{u_n}{u_{n+1}}$`], bonne: 0,
      pourquoi: [r`Le quotient de deux termes consécutifs. Si $l < 1$ la série converge, si $l > 1$ elle diverge, si $l = 1$ le test ne conclut pas.`,
        r`La différence sert à étudier le sens de variation d'une suite, pas la convergence d'une série.`,
        r`Quotient renversé : la règle divise le terme <b>suivant</b> par le terme courant, $\dfrac{u_{n+1}}{u_n}$. Avec ton quotient, les conclusions $l < 1$ et $l > 1$ seraient inversées.`] },
    { id: 'qc26', notion: 'series', enonce: r`Une série de terme général $u_n$ est dite absolument convergente si :`, choix: [r`la série de terme général $|u_n|$ converge`, r`tous ses termes $u_n$ sont positifs`, r`la suite $(|u_n|)$ converge`], bonne: 0,
      pourquoi: [r`Proposition 1.15 : on remplace chaque terme par sa valeur absolue, et la nouvelle série doit converger.`,
        r`Ce n'est pas la définition : $\sum 1{,}1^{\,n}$ a tous ses termes positifs et diverge.`,
        r`C'est la <b>série</b> des valeurs absolues qui doit converger, pas la suite : $\dfrac{1}{n} \to 0$, mais $\sum \dfrac{1}{n}$ diverge.`] },
    // Suites récurrentes
    { id: 'qc27', notion: 'recurrentes', enonce: r`Dans l'équation complète $(EC)$ : $x_{n+1} = a\,x_n + u_n$, la suite $(u_n)$ s'appelle :`, choix: [r`le second membre`, r`la solution particulière`, r`la raison`], bonne: 0,
      pourquoi: [r`Définition 1.11 : $(EC)$ est l'équation complète, « avec second membre $u_n$ ». C'est une suite connue.`,
        r`La solution particulière se note $\bar{x}_n$ : c'est une suite qui vérifie $(EC)$. On la cherche de la même forme que $u_n$, mais ce n'est pas $u_n$.`,
        r`Le nombre qui joue le rôle d'une raison est $a$ : c'est la raison de la suite géométrique solution de $(EH)$.`] },
    { id: 'qc28', notion: 'recurrentes', enonce: r`L'équation homogène $(EH)$ associée à $(EC)$ : $x_{n+1} = a\,x_n + u_n$ s'obtient :`, choix: [r`en supprimant le second membre : $y_{n+1} = a\,y_n$`, r`en remplaçant $a$ par $1$ : $y_{n+1} = y_n + u_n$`, r`en remplaçant $u_n$ par une constante : $y_{n+1} = a\,y_n + c$`], bonne: 0,
      pourquoi: [r`Définition 1.11 : « homogène » veut dire sans second membre. Il reste une suite géométrique de raison $a$.`,
        r`On garde le coefficient $a$ : c'est le second membre $u_n$ qu'on enlève.`,
        r`Une constante non nulle est encore un second membre. Dans $(EH)$, il n'y en a plus du tout.`] },
    { id: 'qc29', notion: 'recurrentes', enonce: r`La solution générale de $(EH)$ : $y_{n+1} = a\,y_n$ est $y_n = a^{\,n}\,y_0$. Combien $(EH)$ a-t-elle de solutions ?`, choix: [r`une infinité : une pour chaque valeur du paramètre libre $y_0$`, r`une seule : la formule $y_n = a^{\,n}\,y_0$ est unique`, r`deux : une positive et une négative, selon le signe de $y_0$`], bonne: 0,
      pourquoi: [r`Proposition 1.17 : la solution générale dépend du paramètre libre $y_0$.`,
        r`Il n'y en aurait qu'une si $y_0$ était imposé. Dans la solution <b>générale</b>, $y_0$ est libre : $y_0 = 1$ donne $1{,}1^{\,n}$, $y_0 = 5\,000$ donne $5\,000 \times 1{,}1^{\,n}$.`,
        r`Ce n'est pas une équation du second degré : chaque valeur de $y_0$ donne une solution différente.`] },
    { id: 'qc30', notion: 'recurrentes', enonce: r`On a trouvé la solution générale $x_n = y_0\,a^{\,n} + \bar{x}_n$ de $(EC)$. Comment obtient-on la constante $y_0$ ?`, choix: [r`avec la condition initiale : on écrit la formule en $n = 0$`, r`on prend toujours $y_0 = x_0$, la valeur de départ de la suite`, r`on prend $y_0 = 0$ pour ne garder que la solution particulière`], bonne: 0,
      pourquoi: [r`En $n = 0$ : $x_0 = y_0 + \bar{x}_0$, donc $y_0 = x_0 - \bar{x}_0$. Exemple du cours : $y_0 = 5\,000 + 10\,000 = 15\,000$.`,
        r`$y_0$ n'est pas $x_0$ : il faut tenir compte de la solution particulière. Dans l'exemple du cours, $x_0 = 5\,000$ mais $y_0 = 15\,000$.`,
        r`Avec $y_0 = 0$, il ne resterait que la solution particulière, qui ne respecte pas en général la valeur de départ $x_0$.`] },
    // Questions d'interprétation (ajout du 4 décembre)
    // Lecture de graphiques
    { id: 'ins1', notion: 'bases', visuel: ivSuite(k => 10 * 0.8 ** k, [0, 12], [0, 11]), enonce: r`Voici les premiers termes d'une suite $(u_n)$. D'après le graphique, la suite semble :`,
      choix: [r`croissante, puisque ses termes se rapprochent de l'axe horizontal`, r`décroissante et minorée par $0$`, r`décroissante et tendre vers $-\infty$`], bonne: 1,
      pourquoi: [r`Se rapprocher de l'axe, c'est descendre : chaque point est plus bas que le précédent, donc $u_{n+1} < u_n$. La suite est décroissante.`,
        r`Chaque point est plus bas que le précédent ($u_{n+1} < u_n$), mais tous restent au-dessus de 0 : décroissante et minorée par 0.`,
        r`Les termes descendent de moins en moins et restent au-dessus de 0 : ils ne partent pas vers $-\infty$.`] },
    { id: 'ins2', notion: 'bases', visuel: ivSuite(k => 5 * (-0.8) ** k, [0, 12], [-5.5, 5.5]), enonce: r`Voici les premiers termes d'une suite $(u_n)$. D'après le graphique, cette suite est :`,
      choix: [r`ni croissante ni décroissante`, r`décroissante, car ses termes se rapprochent de 0`, r`croissante à partir du rang 1`], bonne: 0,
      pourquoi: [r`Les points sautent d'un côté à l'autre de l'axe : $u_1 < u_0$ mais $u_2 > u_1$. Le sens change à chaque rang : la suite n'est pas monotone.`,
        r`Se rapprocher de 0 ne veut pas dire décroître : $u_2 \approx 3{,}2$ est plus grand que $u_1 = -4$. Une suite décroissante descend à chaque rang.`,
        r`De $u_2$ à $u_3$, elle redescend (de 3,2 à −2,56) : elle n'est croissante à partir d'aucun rang.`] },
    { id: 'ins3', notion: 'bases', visuel: ivSuite(k => 4 - 3 * 0.7 ** k, [0, 12], [0, 5]), enonce: r`Voici les premiers termes d'une suite $(u_n)$. Laquelle de ces affirmations le graphique rend-il plausible ?`,
      choix: [r`la suite est décroissante et minorée`, r`la suite n'est pas bornée, car elle monte toujours`, r`la suite est croissante et majorée`], bonne: 2,
      pourquoi: [r`Chaque point est plus haut que le précédent : la suite est croissante, pas décroissante.`,
        r`Elle monte toujours, mais de moins en moins, et ne dépasse jamais 4 : elle est majorée (et minorée par $u_0 = 1$). Monter sans arrêt n'empêche pas d'être bornée.`,
        r`Les points montent à chaque rang et restent tous sous la hauteur 4 : croissante et majorée (par 4, par exemple).`] },
    { id: 'ins4', notion: 'arith', visuel: ivArith, enonce: r`Voici les premiers termes d'une suite : les points sont alignés. Cette suite est :`,
      choix: [r`géométrique, car elle augmente régulièrement`, r`arithmétique`, r`ni arithmétique ni géométrique`], bonne: 1,
      pourquoi: [r`Une suite géométrique de raison $q > 1$ monte de plus en plus vite : ses points dessinent une courbe qui se redresse, pas une droite.`,
        r`Des points alignés signifient qu'on ajoute la même quantité à chaque rang : $u_{n+1} - u_n$ est constant, c'est une suite arithmétique.`,
        r`Points alignés = même écart d'un rang au suivant : c'est exactement la définition d'une suite arithmétique.`] },
    { id: 'ins5', notion: 'arith', visuel: ivArith, enonce: r`Voici les premiers termes d'une suite arithmétique. D'après le graphique, sa raison $r$ vaut :`,
      choix: [r`$2$`, r`$3$`, r`$1{,}5$`], bonne: 2,
      pourquoi: [r`2 est le premier terme $u_0$ (la hauteur du premier point), pas la raison. La raison est l'écart entre deux points consécutifs.`,
        r`3 est l'écart entre $u_0 = 2$ et $u_2 = 5$, c'est-à-dire sur deux rangs. Un seul rang vaut $3 \div 2 = 1{,}5$.`,
        r`$u_0 = 2$ et $u_4 = 8$ (deux points sur le quadrillage) : $+6$ en 4 rangs, soit $1{,}5$ par rang.`] },
    { id: 'ins6', notion: 'geo', visuel: { type: 'courbe', x: [-0.5, 10.5], y: [0, 520], axes: ['n (années)', 'capital (€)'],
        nuages: [{ pts: ivPts(k => 100 + 20 * k, 10), nom: 'A : points pleins' }, { pts: ivPts(k => 100 * 1.15 ** k, 10), nom: 'B : points creux' }] },
      enonce: r`Deux placements partent de 100 €. Le graphique montre leur valeur année après année. Lequel est à intérêts composés ?`,
      choix: [r`A : il est au-dessus de B les premières années`, r`les deux, puisqu'ils partent du même capital`, r`B : ses gains annuels grandissent d'année en année`], bonne: 2,
      pourquoi: [r`Être au-dessus au début ne dit rien du mode de calcul. Les points de A sont alignés (+20 € par an) : intérêts simples, suite arithmétique.`,
        r`Le capital de départ ne décide pas du type de placement. Ce qui compte, c'est la forme : A monte en ligne droite, B se redresse.`,
        r`Les points de B se redressent : chaque année on gagne 15 % d'un capital plus gros, donc un peu plus que l'année d'avant. C'est une suite géométrique : des intérêts composés.`] },
    { id: 'ins7', notion: 'geo', visuel: ivSuite(k => 1000 * 0.8 ** k, [0, 10], [0, 1100], { axes: ['n (années)', 'valeur (€)'] }),
      enonce: r`Le graphique montre la valeur d'une machine, qui perd 20 % de sa valeur chaque année. Comment évolue la perte de valeur, en euros, d'une année à l'autre ?`,
      choix: [r`elle augmente : la machine s'use de plus en plus`, r`elle diminue : 20 % d'une valeur de plus en plus petite`, r`elle reste la même : 20 % chaque année`], bonne: 1,
      pourquoi: [r`Sur le graphique, les marches entre deux points sont de plus en plus petites : la perte en euros diminue. 1re année : −200 €, 2e année : −160 €.`,
        r`La 1re année on perd $0{,}2 \times 1\,000 = 200$ €, la 2e $0{,}2 \times 800 = 160$ €. Le pourcentage est fixe, mais il s'applique à une valeur qui baisse.`,
        r`C'est le <b>taux</b> qui reste à 20 %. Le <b>montant</b> perdu change : 200 €, puis 160 €, puis 128 €… Ne confonds pas le taux et le montant.`] },
    { id: 'ins8', notion: 'convergence', visuel: ivSuite(k => 5 + 4 * (-0.7) ** k, [0, 14], [0, 10]), enonce: r`Voici les premiers termes d'une suite $(u_n)$. D'après le graphique, la suite :`,
      choix: [r`semble converger vers $5$`, r`diverge, puisqu'elle n'est pas monotone`, r`semble converger vers $9$`], bonne: 0,
      pourquoi: [r`Les points sautent au-dessus puis au-dessous de la hauteur 5, avec des écarts de plus en plus petits : ils se rapprochent de 5.`,
        r`Une suite peut converger sans être monotone : ici elle oscille, mais les oscillations s'écrasent autour de 5.`,
        r`9 est le premier terme $u_0$. La limite se lit à droite du graphique, là où les points se resserrent : vers 5.`] },
    { id: 'ins9', notion: 'convergence', visuel: ivSuite(k => 20 - 3 * k, [0, 12], [-20, 25], { axes: ['n (mois)', 'trésorerie (k€)'] }),
      enonce: r`Le graphique montre la trésorerie $u_n$ d'une entreprise, en milliers d'euros, mois après mois. Si la tendance se poursuit, que peut-on conclure ?`,
      choix: [r`la trésorerie converge vers $0$ : elle se stabilise`, r`$\lim u_n = -\infty$ : l'entreprise s'endette indéfiniment`, r`la trésorerie converge vers $-16$, la dernière valeur du graphique`], bonne: 1,
      pourquoi: [r`Les points passent sous 0 vers le 7e mois et continuent de descendre du même pas (−3 k€ par mois) : rien ne les arrête à 0.`,
        r`Les points sont alignés et descendent de 3 k€ par mois : suite arithmétique de raison $r = -3 < 0$, donc $\lim u_n = -\infty$. Comme dans l'exemple du cours, une richesse qui tend vers $-\infty$, c'est un endettement sans fin.`,
        r`Le graphique s'arrête, la suite non : la dernière valeur affichée n'est pas une limite. La trésorerie continue de baisser de 3 k€ par mois.`] },
    { id: 'ins10', notion: 'convergence', visuel: ivSuite(k => 10 + 50 * 0.6 ** k, [0, 12], [0, 65]), enonce: r`Voici les premiers termes d'une suite $(u_n)$. D'après le graphique, vers quelle valeur semble-t-elle converger ?`,
      choix: [r`$60$`, r`$0$`, r`$10$`], bonne: 2,
      pourquoi: [r`60 est le premier terme $u_0$. La limite se lit quand $n$ devient grand, pas au départ.`,
        r`Les points descendent mais se tassent nettement au-dessus de 0, vers la hauteur 10. Une suite décroissante ne tend pas forcément vers 0.`,
        r`Les points se resserrent vers la hauteur 10 : à partir de $n = 8$, ils y sont presque collés.`] },
    { id: 'ins11', notion: 'convergence', visuel: { type: 'courbe', x: [-0.5, 14.5], y: [-3, 9],
        nuages: [{ pts: ivPts(k => 6 * 0.6 ** k, 14, [12, 'A']), nom: 'A : points pleins' }, { pts: ivPts(k => 4 + 4 * 0.6 ** k, 14, [12, 'B']), nom: 'B et C : points creux' }, { pts: ivPts(k => 7 - 0.6 * k, 14, [9, 'C']) }] },
      enonce: r`Le graphique montre les premiers termes de trois suites A, B et C. Laquelle semble converger vers 0 ?`,
      choix: [r`B : elle est décroissante`, r`C : elle passe par 0 vers $n = 12$`, r`A`], bonne: 2,
      pourquoi: [r`B décroît, mais ses points se tassent vers la hauteur 4 : une suite décroissante ne tend pas forcément vers 0.`,
        r`C passe par 0 sans s'y arrêter : elle continue de descendre du même pas et tend vers $-\infty$. Converger vers 0, c'est s'en rapprocher durablement.`,
        r`Les points de A se collent à l'axe horizontal : A tend vers 0.`] },
    { id: 'ins12', notion: 'arith', visuel: ivSuite(k => 120 - 8 * k, [0, 16], [-20, 130], { axes: ['n (semaines)', 'stock'] }),
      enonce: r`Le graphique montre le stock d'un entrepôt, qui baisse du même nombre d'unités chaque semaine. Au bout de combien de semaines sera-t-il épuisé ?`,
      choix: [r`$8$ semaines`, r`$15$ semaines`, r`$16$ semaines, la fin du graphique`], bonne: 1,
      pourquoi: [r`8 est la baisse hebdomadaire (la raison, en valeur absolue), pas une durée : après 8 semaines, il reste $120 - 8 \times 8 = 56$ unités.`,
        r`Le point $n = 15$ est sur l'axe : $u_{15} = 0$. Par le calcul, $120 - 8n = 0$ donne $n = 15$.`,
        r`En $n = 16$, le point est déjà sous l'axe (−8) : le stock est épuisé une semaine plus tôt.`] },
    { id: 'ins13', notion: 'theoremes', visuel: { type: 'courbe', x: [-0.5, 15.5], y: [-1.5, 5.5],
        nuages: [{ pts: ivPts(k => 2 + 2.5 * (-1) ** k / (k + 1), 15), nom: 'yₙ : points pleins' }, { pts: ivPts(k => 2 - 3 / (k + 1), 15), nom: 'xₙ (en bas) et zₙ (en haut)' }, { pts: ivPts(k => 2 + 3 / (k + 1), 15) }] },
      enonce: r`Sur le graphique, la suite $(y_n)$ (points pleins) reste toujours entre $(x_n)$ et $(z_n)$ (points creux), qui se rapprochent toutes les deux de 2. Que peut-on conclure sur $(y_n)$ ?`,
      choix: [r`rien, puisqu'elle n'est pas monotone`, r`elle converge vers 2`, r`elle converge, mais vers une limite qu'on ne peut pas connaître`], bonne: 1,
      pourquoi: [r`Le théorème des gendarmes n'exige pas que $(y_n)$ soit monotone : il suffit qu'elle soit coincée entre deux suites de même limite.`,
        r`C'est le théorème des gendarmes : $x_n \le y_n \le z_n$ et $\lim x_n = \lim z_n = 2$, donc $\lim y_n = 2$.`,
        r`Coincée entre deux suites qui tendent vers 2, $(y_n)$ n'a pas le choix : sa limite est 2 aussi.`] },
    { id: 'ins14', notion: 'theoremes', visuel: { type: 'courbe', x: [-0.5, 14.5], y: [0, 9],
        courbes: [{ f: () => 8, pointille: true, nom: 'y = 8', nomEn: .98 }], nuages: [{ pts: ivPts(k => 6 - 4 * 0.75 ** k, 14) }] },
      enonce: r`Les termes d'une suite $(u_n)$ montent à chaque rang et restent tous sous la droite $y = 8$. Que peut-on affirmer ?`,
      choix: [r`elle converge, mais pas forcément vers 8`, r`elle converge vers 8, son majorant`, r`elle tend vers $+\infty$, puisqu'elle monte sans arrêt`], bonne: 0,
      pourquoi: [r`Croissante et majorée, donc convergente (théorème du cours). Mais la limite peut être plus basse que le majorant : ici les points se tassent vers 6, pas vers 8.`,
        r`Un majorant n'est pas forcément la limite : 8, 10 ou 100 sont aussi des majorants. Les points se tassent vers 6.`,
        r`Monter sans arrêt ne veut pas dire monter sans limite : les montées sont de plus en plus petites et la suite ne dépasse jamais 8.`] },
    { id: 'ins15', notion: 'sommes', visuel: ivSuite(k => 20 + 2 * k, [0, 11], [0, 50], { axes: ['n (mois)', 'CA (k€)'] }),
      enonce: r`Le graphique montre le chiffre d'affaires $u_n$ (en k€) d'une boutique le mois $n$, de $n = 0$ (janvier) à $n = 11$ (décembre). Que représente la somme $u_0 + u_1 + \cdots + u_{11}$ ?`,
      choix: [r`le chiffre d'affaires du mois de décembre`, r`le chiffre d'affaires total de l'année`, r`le chiffre d'affaires moyen par mois`], bonne: 1,
      pourquoi: [r`Le CA de décembre est un seul terme, $u_{11}$ (le dernier point). La somme additionne les 12 points.`,
        r`On additionne les CA des 12 mois, de janvier ($u_0$) à décembre ($u_{11}$) : c'est le total de l'année.`,
        r`La moyenne s'obtient en divisant cette somme par 12. La somme seule est le total.`] },
    { id: 'ins16', notion: 'sommes', visuel: ivSuite(k => 50 * sommeGeo(1.1, k), [0, 10], [0, 1000], { axes: ['n (années)', 'CA cumulé (k€)'] }),
      enonce: r`Le graphique montre le chiffre d'affaires <b>cumulé</b> $S_n = u_0 + u_1 + \cdots + u_n$ d'une entreprise (en k€). Que représente l'écart de hauteur entre deux points consécutifs, $S_n - S_{n-1}$ ?`,
      choix: [r`le chiffre d'affaires de l'année $n$, c'est-à-dire $u_n$`, r`le chiffre d'affaires cumulé jusqu'à l'année $n$`, r`le taux de croissance du chiffre d'affaires`], bonne: 0,
      pourquoi: [r`$S_n - S_{n-1} = (u_0 + \cdots + u_n) - (u_0 + \cdots + u_{n-1}) = u_n$ : chaque marche est le CA d'une année.`,
        r`Le cumul jusqu'à l'année $n$, c'est la hauteur du point $S_n$ elle-même, pas l'écart entre deux points.`,
        r`L'écart est un montant en k€, pas un pourcentage : c'est le CA de l'année $n$.`] },
    { id: 'ins17', notion: 'series', visuel: ivSuite(k => 2 * sommeGeo(0.5, k), [0, 12], [0, 4.5]),
      enonce: r`Le graphique montre les sommes partielles $S_n = u_0 + \cdots + u_n$ d'une série à termes positifs. Que suggère-t-il ?`,
      choix: [r`la série diverge, puisque $S_n$ augmente à chaque rang`, r`la série converge et sa somme vaut environ 4`, r`le terme général $u_n$ tend vers 4`], bonne: 1,
      pourquoi: [r`$S_n$ augmente, mais de moins en moins, et se tasse sous la hauteur 4 : une suite croissante et majorée converge.`,
        r`Les sommes partielles se stabilisent vers 4 : la série converge, et sa somme est la limite de $S_n$.`,
        r`C'est la somme $S_n$ qui tend vers 4. Les termes $u_n$ sont les marches entre deux points : elles deviennent minuscules, donc $u_n$ tend vers 0.`] },
    { id: 'ins18', notion: 'series', visuel: ivSuite(k => (k + 1) * (k + 2) / 2, [0, 12], [0, 100]),
      enonce: r`Le graphique montre les sommes partielles $S_n$ d'une série. Que peut-on en conclure ?`,
      choix: [r`elle converge vers la dernière valeur affichée`, r`elle converge, car les points montent régulièrement`, r`elle diverge : $S_n$ grandit de plus en plus vite`], bonne: 2,
      pourquoi: [r`Le graphique s'arrête à $n = 12$, la série non : la dernière valeur affichée n'est pas une limite.`,
        r`Monter régulièrement (et même de plus en plus vite) n'a rien d'une stabilisation : pour converger, les $S_n$ devraient se tasser vers une valeur.`,
        r`Les marches grandissent à chaque rang : les termes ajoutés ne tendent même pas vers 0. $S_n$ dépasse toute valeur, la série diverge.`] },
    { id: 'ins19', notion: 'recurrentes', visuel: ivSuite(k => 4000 - 2000 * 0.85 ** k, [0, 24], [0, 4500], { axes: ['n (mois)', 'abonnés'] }),
      enonce: r`Le graphique montre le nombre d'abonnés de NutriBox : $u_{n+1} = 0{,}85\,u_n + 600$ et $u_0 = 2\,000$. Que dire du nombre d'abonnés à long terme ?`,
      choix: [r`il atteint 4 000 vers le 24e mois, puis ne bouge plus`, r`il se rapproche de 4 000 sans jamais l'atteindre`, r`il augmente sans limite, de 600 abonnés par mois`], bonne: 1,
      pourquoi: [r`$u_n = 4\,000 - 2\,000 \times 0{,}85^{\,n}$ : on retranche toujours un nombre strictement positif, donc $u_n < 4\,000$ pour tout $n$.`,
        r`La suite est croissante, majorée par 4 000, de limite 4 000 : à long terme, le nombre d'abonnés se stabilise près de 4 000.`,
        r`On gagne 600 nouveaux abonnés par mois, mais on en perd 15 % : plus il y a d'abonnés, plus on en perd. Les marches rapetissent, la croissance s'essouffle.`] },
    { id: 'ins20', notion: 'recurrentes', visuel: ivSuite(k => 4000 + 2000 * 0.85 ** k, [0, 24], [0, 6500], { axes: ['n (mois)', 'abonnés'] }),
      enonce: r`Même modèle, $u_{n+1} = 0{,}85\,u_n + 600$, mais la start-up démarre avec $u_0 = 6\,000$ abonnés. Comment interpréter le graphique ?`,
      choix: [r`le modèle est faux : avec 600 nouveaux abonnés par mois, le nombre devrait augmenter`, r`la start-up va finir par perdre tous ses abonnés`, r`le nombre baisse vers 4 000 : au-dessus de ce niveau, les résiliations dépassent les arrivées`], bonne: 2,
      pourquoi: [r`Avec 6 000 abonnés, 15 % de résiliations font 900 départs, contre 600 arrivées : le solde est négatif, le nombre baisse.`,
        r`Les points se tassent vers 4 000, pas vers 0 : la baisse ralentit à mesure qu'on s'approche de l'équilibre.`,
        r`À 6 000 abonnés : 900 départs pour 600 arrivées. La baisse ralentit et le nombre se rapproche du même niveau d'équilibre, 4 000, qui ne dépend pas de $u_0$.`] },
    { id: 'ins21', notion: 'recurrentes', visuel: ivSuite(k => 250000 - 50000 * 1.06 ** k, [0, 30], [-50000, 210000], { axes: ['n (années)', 'capital (€)'] }),
      enonce: r`Le graphique montre le capital de M. Dupond : 200 000 € placés à 6 %, avec un retrait de 15 000 € par an. Que signifie le moment où les points passent sous l'axe horizontal ?`,
      choix: [r`le capital est épuisé : il ne peut plus financer les retraits`, r`les intérêts deviennent plus grands que les retraits`, r`le capital est revenu à sa valeur de départ`], bonne: 0,
      pourquoi: [r`Passer sous 0, c'est un capital nul puis négatif : vers la 28e année, il n'y a plus de quoi retirer 15 000 €.`,
        r`C'est l'inverse : dès le départ, les intérêts (12 000 €) sont plus petits que le retrait (15 000 €), et ils baissent avec le capital. C'est pour cela que le capital fond de plus en plus vite.`,
        r`La valeur de départ, 200 000 €, est la hauteur du premier point. L'axe horizontal correspond à un capital nul.`] },
    // Donner du sens à une écriture ou à un résultat
    { id: 'ins22', notion: 'bases', enonce: r`Le prix $u_n$ d'un produit l'année $n$ forme une suite majorée par 50 (en €). Concrètement :`,
      choix: [r`le prix finit par atteindre 50 €`, r`le prix ne dépasse jamais 50 €`, r`le prix augmente jusqu'à 50 €`], bonne: 1,
      pourquoi: [r`Majorée par 50 veut dire $u_n \le 50$ pour tout $n$. Rien n'oblige le prix à atteindre 50 : il peut rester à 30 €.`,
        r`$u_n \le 50$ pour tout $n$ : 50 € est un plafond que le prix ne franchit jamais.`,
        r`Être majorée ne dit rien du sens de variation : le prix peut monter, baisser ou osciller, tant qu'il reste sous 50 €.`] },
    { id: 'ins23', notion: 'bases', enonce: r`Une boutique note $u_n$ son chiffre d'affaires du mois $n$, avec $n = 0$ pour janvier. Le nombre $u_5$ est le chiffre d'affaires :`,
      choix: [r`de mai`, r`cumulé des cinq premiers mois`, r`de juin`], bonne: 2,
      pourquoi: [r`Mai est le 5e mois, mais il correspond à $n = 4$ puisque janvier est $n = 0$. Même piège que « 20e terme = $u_{19}$ ».`,
        r`$u_5$ est un seul terme : le CA d'un mois. Le cumul s'écrirait $u_0 + u_1 + \cdots + u_4$.`,
        r`$n = 0$ janvier, 1 février, 2 mars, 3 avril, 4 mai, 5 juin : $u_5$ est le CA de juin.`] },
    { id: 'ins24', notion: 'arith', enonce: r`On note $u_n$ le nombre de clients d'une boutique le mois $n$. On sait que $u_{n+1} - u_n = -40$ pour tout $n$. Cela signifie que :`,
      choix: [r`la boutique perd 40 % de ses clients chaque mois`, r`la boutique perd 40 clients chaque mois`, r`la boutique n'a plus que 40 clients`], bonne: 1,
      pourquoi: [r`Une baisse en pourcentage s'écrirait $u_{n+1} = 0{,}6\,u_n$. Ici, c'est une différence : on retire 40 clients, quel que soit leur nombre.`,
        r`$u_{n+1} = u_n - 40$ : d'un mois au suivant, on perd 40 clients. C'est une suite arithmétique de raison $-40$.`,
        r`$-40$ est une variation d'un mois à l'autre, pas un niveau. Le nombre de clients lui-même dépend de $u_0$.`] },
    { id: 'ins25', notion: 'arith', enonce: r`Un loyer vaut $u_n = 800 + 25n$ euros, $n$ années après 2026. Que représente le nombre 25 ?`,
      choix: [r`le taux d'augmentation annuel, 25 %`, r`la hausse du loyer chaque année, 25 €`, r`le loyer en 2026`], bonne: 1,
      pourquoi: [r`25 s'ajoute, il ne multiplie pas : c'est un montant en euros, pas un pourcentage. Un taux de 25 % donnerait $u_n = 800 \times 1{,}25^{\,n}$.`,
        r`Suite arithmétique de raison $r = 25$ : chaque année, le loyer augmente de 25 €.`,
        r`Le loyer en 2026 correspond à $n = 0$ : $u_0 = 800$ €. 25 est la raison.`] },
    { id: 'ins26', notion: 'arith', enonce: r`Un salarié gagne 2 000 € par mois la première année, puis son salaire mensuel augmente de 50 € chaque année. La suite de ses salaires mensuels est :`,
      choix: [r`géométrique de raison 1,025`, r`arithmétique de raison 50`, r`géométrique de raison 50`], bonne: 1,
      pourquoi: [r`50 € représentent 2,5 % de 2 000 € la première année seulement. L'année suivante, 50 € ne font plus que 2,44 % de 2 050 € : le taux n'est pas constant.`,
        r`On ajoute le même montant, 50 €, chaque année : suite arithmétique de raison $r = 50$.`,
        r`Une raison géométrique de 50 voudrait dire multiplier le salaire par 50 chaque année ! Ici on ajoute 50 €.`] },
    { id: 'ins27', notion: 'arith', enonce: r`Deux offres de salaire annuel (en €), $n$ années après l'embauche : A, $a_n = 30\,000 + 1\,200n$, et B, $b_n = 33\,000 + 800n$. Laquelle paie le plus à long terme ?`,
      choix: [r`B, car elle commence plus haut`, r`A : sa raison est plus grande, elle dépasse B à partir de $n = 8$`, r`aucune : l'écart entre les deux reste le même`], bonne: 1,
      pourquoi: [r`B commence plus haut, mais elle augmente moins vite (800 € par an contre 1 200 €) : l'écart de 3 000 € se comble en 7,5 ans.`,
        r`L'écart se réduit de 400 € par an : $30\,000 + 1\,200n > 33\,000 + 800n$ dès que $400n > 3\,000$, soit $n > 7{,}5$. À long terme, c'est la raison qui décide.`,
        r`Les deux raisons sont différentes (1 200 et 800) : l'écart change de 400 € chaque année.`] },
    { id: 'ins28', notion: 'geo', enonce: r`Une suite à termes positifs vérifie $\dfrac{u_{n+1}}{u_n} = 1{,}03$ pour tout $n$. Concrètement, la quantité :`,
      choix: [r`augmente de 3 % à chaque période`, r`augmente de 1,03 unité à chaque période`, r`augmente de 103 % à chaque période`], bonne: 0,
      pourquoi: [r`$u_{n+1} = 1{,}03\,u_n = u_n + 0{,}03\,u_n$ : on ajoute 3 % de la valeur précédente. Suite géométrique de raison 1,03.`,
        r`Ajouter 1,03 unité s'écrirait $u_{n+1} = u_n + 1{,}03$ (arithmétique). Ici, on <b>multiplie</b> par 1,03.`,
        r`Augmenter de 103 % reviendrait à multiplier par 2,03. Multiplier par 1,03, c'est +3 %.`] },
    { id: 'ins29', notion: 'geo', enonce: r`Le nombre de clients d'un service vérifie $u_{n+1} = 0{,}9\,u_n$. D'une période à l'autre :`,
      choix: [r`on perd 90 % des clients`, r`on perd 0,9 client`, r`on perd 10 % des clients`], bonne: 2,
      pourquoi: [r`Multiplier par 0,9, c'est <b>garder</b> 90 % des clients, donc en perdre 10 %.`,
        r`Perdre 0,9 client s'écrirait $u_{n+1} = u_n - 0{,}9$. Ici, on multiplie par 0,9.`,
        r`On garde 90 % des clients : on en perd 10 %. Suite géométrique de raison 0,9.`] },
    { id: 'ins30', notion: 'geo', enonce: r`Un prix baisse de 10 %, puis augmente de 10 %. Par rapport au prix de départ, le prix final est :`,
      choix: [r`égal : les deux variations s'annulent`, r`plus élevé`, r`plus bas, de 1 %`], bonne: 2,
      pourquoi: [r`Les deux 10 % ne portent pas sur la même base : on baisse de 10 % du prix de départ, puis on remonte de 10 % d'un prix plus petit. $0{,}9 \times 1{,}1 = 0{,}99$.`,
        r`La hausse porte sur un prix déjà réduit : elle rapporte moins que ce que la baisse a fait perdre. $0{,}9 \times 1{,}1 = 0{,}99 < 1$.`,
        r`On multiplie par 0,9 puis par 1,1 : $0{,}9 \times 1{,}1 = 0{,}99$. Le prix final vaut 99 % du prix de départ.`] },
    { id: 'ins31', notion: 'geo', enonce: r`Un prix augmente de 2 % par an pendant 10 ans. Sans calculer, la hausse totale est :`,
      choix: [r`supérieure à 20 %`, r`égale à 20 %`, r`inférieure à 20 %`], bonne: 0,
      pourquoi: [r`Chaque hausse de 2 % porte sur un prix déjà augmenté : les hausses portent sur des bases de plus en plus grandes. ($1{,}02^{10} \approx 1{,}219$, soit +21,9 %.)`,
        r`Additionner les taux ($10 \times 2\,\%$) revient à raisonner en intérêts simples. Les pourcentages successifs se <b>multiplient</b> : $1{,}02^{10} \approx 1{,}219$.`,
        r`Chaque année, 2 % d'un prix plus grand fait plus que 2 % du prix de départ : le total dépasse 20 %.`] },
    { id: 'ins32', notion: 'geo', enonce: r`Une ville compte $u_n = 5\,000 \times 1{,}02^{\,n}$ habitants $n$ années après 2026. Que représente le nombre 1,02 ?`,
      choix: [r`le coefficient multiplicateur : la population gagne 2 % par an`, r`le nombre d'habitants gagnés chaque année depuis 2026`, r`un taux de croissance de 102 % par an, appliqué à la population`], bonne: 0,
      pourquoi: [r`$u_{n+1} = 1{,}02\,u_n$ : chaque année, on multiplie par 1,02, c'est-à-dire +2 %.`,
        r`Les habitants gagnés changent chaque année : $0{,}02 \times 5\,000 = 100$ la première année, puis un peu plus. 1,02 n'est pas un nombre d'habitants.`,
        r`Multiplier par 1,02, c'est garder 100 % et ajouter 2 %. Une hausse de 102 % multiplierait par 2,02.`] },
    { id: 'ins33', notion: 'geo', enonce: r`Le chiffre d'affaires d'une entreprise vaut $u_n = 200\,000 \times 0{,}95^{\,n}$ euros l'année $n$. Que peut-on dire ?`,
      choix: [r`il perd 10 000 € par an`, r`il baisse de 5 % par an, mais reste positif`, r`il baisse de 95 % par an`], bonne: 1,
      pourquoi: [r`10 000 € est la baisse de la première année seulement ($5\,\% \times 200\,000$). Ensuite, 5 % d'un CA plus petit, c'est moins : 9 500 € la 2e année.`,
        r`Multiplier par 0,95, c'est perdre 5 % chaque année. Le CA diminue et tend vers 0, mais un produit de nombres positifs reste positif.`,
        r`Multiplier par 0,95, c'est garder 95 %. Une baisse de 95 % multiplierait par 0,05.`] },
    { id: 'ins34', notion: 'convergence', enonce: r`On note $u_n$ le nombre de clients d'une enseigne l'année $n$, et l'on sait que $\lim u_n = 3\,000$. Interprétation :`,
      choix: [r`à long terme, le nombre de clients se stabilise autour de 3 000`, r`le nombre de clients atteint 3 000 une certaine année, puis ne bouge plus`, r`le nombre de clients va forcément augmenter jusqu'à 3 000`], bonne: 0,
      pourquoi: [r`La limite dit que $u_n$ se rapproche autant qu'on veut de 3 000 quand $n$ devient grand : c'est un niveau de long terme.`,
        r`Une limite peut n'être jamais atteinte : NutriBox se rapproche de 4 000 abonnés sans jamais y arriver.`,
        r`La limite ne dit pas d'où l'on part : si l'enseigne a 5 000 clients aujourd'hui, elle va en perdre jusqu'à se stabiliser vers 3 000.`] },
    { id: 'ins35', notion: 'convergence', enonce: r`La dette d'un pays vaut $d_n = 2\,000 \times 0{,}9^{\,n}$ milliards d'euros l'année $n$, donc $\lim d_n = 0$. Qu'en conclure ?`,
      choix: [r`la dette se résorbe peu à peu, sans jamais être exactement nulle`, r`la dette disparaît au bout de 10 ans, à raison de 10 % par an`, r`la dette baisse de 200 milliards chaque année jusqu'à s'annuler`], bonne: 0,
      pourquoi: [r`$0 < 0{,}9 < 1$ : $0{,}9^{\,n}$ tend vers 0, la dette devient aussi petite qu'on veut, mais $2\,000 \times 0{,}9^{\,n}$ n'est jamais exactement 0.`,
        r`Après 10 ans, il reste $2\,000 \times 0{,}9^{10} \approx 697$ milliards. La limite décrit le très long terme, pas une date.`,
        r`200 milliards, c'est 10 % de la dette de la première année seulement. Ensuite, 10 % d'une dette plus petite font moins : 180 milliards, puis 162…`] },
    { id: 'ins36', notion: 'convergence', enonce: r`Un stock $u_n$ est décroissant et $\lim u_n = 200$. Que peut-on affirmer ?`,
      choix: [r`le stock finit par s'épuiser`, r`le stock passe sous 200 puis remonte`, r`le stock ne descend jamais sous 200`], bonne: 2,
      pourquoi: [r`Le stock se rapproche de 200, pas de 0 : il ne s'épuise pas.`,
        r`Une suite décroissante ne remonte jamais. Si elle passait sous 200, elle ne pourrait plus s'en rapprocher.`,
        r`Une suite décroissante s'approche de sa limite par le haut : si un terme passait sous 200, tous les suivants seraient encore plus bas et ne pourraient plus revenir vers 200.`] },
    { id: 'ins37', notion: 'convergence', enonce: r`Le nombre de clients d'une entreprise est modélisé par $u_n = 1\,000 \times 1{,}02^{\,n}$. À très long terme, ce modèle prédit :`,
      choix: [r`une stabilisation autour de 1 000 clients`, r`une croissance sans limite, ce qui devient irréaliste`, r`une baisse, car 1,02 est proche de 1`], bonne: 1,
      pourquoi: [r`1 000 est le point de départ. Avec une raison $q = 1{,}02 > 1$, la suite ne se stabilise pas.`,
        r`$q = 1{,}02 > 1$ et $u_0 > 0$ : $\lim u_n = +\infty$. Aucun marché n'a une taille infinie : c'est une limite du modèle.`,
        r`$q > 1$ suffit : même proche de 1, la suite croît et tend vers $+\infty$. Pour baisser, il faudrait $q < 1$.`] },
    { id: 'ins38', notion: 'theoremes', enonce: r`Le coût moyen de production de $n$ objets est $c_n = \dfrac{5\,000 + 3n}{n}$ euros. Que devient-il quand la production devient très grande ?`,
      choix: [r`il tend vers 0, car on divise par $n$, qui devient très grand`, r`il se rapproche de 3 € : le coût fixe se dilue dans la production`, r`il tend vers $+\infty$, car le coût total augmente sans limite`], bonne: 1,
      pourquoi: [r`On divise par $n$, mais le numérateur grandit aussi : $c_n = \dfrac{5\,000}{n} + 3$. Seul le premier morceau tend vers 0.`,
        r`$c_n = \dfrac{5\,000}{n} + 3$ : la part du coût fixe, $\dfrac{5\,000}{n}$, tend vers 0, et il reste le coût de 3 € par objet.`,
        r`Le coût total augmente, mais le coût <b>moyen</b> (par objet) baisse : 5 000 € de coût fixe sont partagés entre de plus en plus d'objets.`] },
    { id: 'ins39', notion: 'theoremes', enonce: r`Le taux d'équipement $u_n$ des ménages (en %) est une suite croissante qui tend vers 80 %. Un analyste prévoit 85 % pour une année future. Selon ce modèle :`,
      choix: [r`c'est possible à très long terme`, r`c'est impossible : une suite croissante reste sous sa limite`, r`c'est possible, car une suite croissante peut dépasser sa limite`], bonne: 1,
      pourquoi: [r`Même à très long terme : une suite croissante qui tend vers 80 reste toujours sous 80.`,
        r`Si un terme dépassait 80 %, tous les suivants seraient au-dessus (la suite croît) et ne pourraient plus se rapprocher de 80 : impossible.`,
        r`Au-dessus de 80, la croissance l'empêcherait de redescendre : elle ne pourrait plus converger vers 80.`] },
    { id: 'ins40', notion: 'sommes', enonce: r`Un abonnement coûte 30 € le premier mois, puis 1 € de plus chaque mois. Pour connaître le total payé sur deux ans, on calcule :`,
      choix: [r`la somme des 24 premiers termes d'une suite arithmétique`, r`la 24e mensualité multipliée par 24`, r`la somme des 24 premiers termes d'une suite géométrique`], bonne: 0,
      pourquoi: [r`Les mensualités 30, 31, 32… forment une suite arithmétique de raison 1 ; le total est la somme de ses 24 premiers termes.`,
        r`Multiplier la dernière mensualité par 24 suppose qu'on l'a payée tous les mois : on surestime le total. Il faut additionner des mensualités différentes.`,
        r`On ajoute 1 € chaque mois, on ne multiplie pas : la suite est arithmétique.`] },
    { id: 'ins41', notion: 'sommes', enonce: r`Un salarié gagne 30 000 € la première année, puis son salaire augmente de 2 % par an. Sans calculer, le total gagné sur 10 ans est :`,
      choix: [r`égal à $30\,000 \times 1{,}02^{10}$`, r`égal à 300 000 €`, r`supérieur à 300 000 €`], bonne: 2,
      pourquoi: [r`$30\,000 \times 1{,}02^{10}$ est un seul salaire : celui de la 11e année. Le total est une somme de 10 salaires.`,
        r`300 000 €, c'est 10 fois le premier salaire : ce serait le total sans aucune augmentation.`,
        r`Chaque salaire après le premier dépasse 30 000 € : la somme des 10 salaires dépasse $10 \times 30\,000$. (Elle vaut environ 328 500 €.)`] },
    { id: 'ins42', notion: 'series', enonce: r`Un actif rapporte 1 000 € la première année, puis chaque année 90 % du revenu de l'année précédente, sans fin. La série de ces revenus converge. Concrètement :`,
      choix: [r`le revenu annuel se stabilise à 10 000 €`, r`le total des revenus, même sur une durée infinie, reste fini : 10 000 €`, r`les revenus tendent vers 0, donc leur total aussi`], bonne: 1,
      pourquoi: [r`10 000 € est le total cumulé, $\dfrac{1\,000}{1 - 0{,}9}$, pas un revenu annuel. Le revenu annuel, lui, tend vers 0.`,
        r`Série géométrique de raison $0{,}9 < 1$ : la somme infinie vaut $\dfrac{1\,000}{1 - 0{,}9} = 10\,000$ €. On ajoute des revenus sans fin, mais le total ne dépasse jamais 10 000 €.`,
        r`Les revenus annuels tendent vers 0, mais leur total vaut 10 000 € : ne confonds pas le terme général et la somme de la série.`] },
    { id: 'ins43', notion: 'series', enonce: r`Une entreprise verse chaque année un dividende de 100 €, indéfiniment. La série des dividendes :`,
      choix: [r`converge vers 100 €`, r`converge, car les dividendes sont bornés`, r`diverge : le total cumulé dépasse n'importe quel montant`], bonne: 2,
      pourquoi: [r`100 € est le dividende de chaque année (le terme général). Le total après $n + 1$ versements vaut $100(n + 1)$ : il grandit sans limite.`,
        r`Les termes sont bornés, mais ils ne tendent pas vers 0 : on ajoute 100 € à chaque fois, la somme explose.`,
        r`$S_n = 100(n + 1) \to +\infty$ : un terme général qui ne tend pas vers 0 fait toujours diverger la série.`] },
    { id: 'ins44', notion: 'recurrentes', enonce: r`Dans le modèle NutriBox $u_{n+1} = 0{,}85\,u_n + 600$, que représente le coefficient 0,85 ?`,
      choix: [r`la part des abonnés qui résilient chaque mois`, r`la part des abonnés qui restent d'un mois au suivant`, r`le nombre d'abonnés perdus chaque mois`], bonne: 1,
      pourquoi: [r`Ce sont 15 % qui résilient. Garder 85 % des abonnés, c'est multiplier par 0,85.`,
        r`15 % résilient, donc 85 % restent : $0{,}85\,u_n$ est le nombre d'abonnés qui restent, auxquels s'ajoutent les 600 nouveaux.`,
        r`0,85 multiplie $u_n$ : c'est une proportion, pas un nombre d'abonnés. Les départs valent $0{,}15\,u_n$.`] },
    { id: 'ins45', notion: 'recurrentes', enonce: r`Dans le modèle NutriBox $u_{n+1} = 0{,}85\,u_n + 600$, que représente le nombre 600 ?`,
      choix: [r`le nombre d'abonnés qui résilient chaque mois`, r`le nombre d'abonnés à long terme`, r`le nombre de nouveaux abonnés chaque mois`], bonne: 2,
      pourquoi: [r`Les résiliations dépendent du nombre d'abonnés : $0{,}15\,u_n$. Elles ne sont pas fixes.`,
        r`Le niveau de long terme est la solution de $c = 0{,}85\,c + 600$, soit $c = 4\,000$. 600 n'en est qu'un ingrédient.`,
        r`Chaque mois, 600 nouveaux clients s'abonnent : on les ajoute aux 85 % qui restent.`] },
    { id: 'ins46', notion: 'recurrentes', enonce: r`M. Dupond place son capital à 6 % et retire 15 000 € par an : $x_{n+1} = 1{,}06\,x_n - 15\,000$. La solution constante est $c = 250\,000$ €. S'il avait placé exactement 250 000 € :`,
      choix: [r`son capital serait épuisé en 17 ans, retrait après retrait`, r`il resterait à 250 000 € : les intérêts paieraient le retrait`, r`son capital doublerait en 12 ans grâce aux intérêts composés`], bonne: 1,
      pourquoi: [r`Avec 250 000 €, les intérêts font $0{,}06 \times 250\,000 = 15\,000$ €, exactement le retrait : le capital ne baisse pas.`,
        r`$1{,}06 \times 250\,000 - 15\,000 = 250\,000$ : la solution constante est le capital qui se maintient tout seul.`,
        r`Le capital ne bouge pas : tous les intérêts partent dans le retrait, rien ne s'accumule.`] },
    { id: 'ins47', notion: 'recurrentes', enonce: r`NutriBox : à long terme, le nombre d'abonnés vaut $\dfrac{\text{nouveaux abonnés par mois}}{\text{taux de résiliation}} = \dfrac{600}{0{,}15} = 4\,000$. Quel levier augmente le plus ce niveau : passer à 800 nouveaux abonnés par mois, ou ramener la résiliation à 10 % ?`,
      choix: [r`passer à 800 nouveaux abonnés par mois`, r`les deux se valent`, r`ramener la résiliation à 10 %`], bonne: 2,
      pourquoi: [r`$\dfrac{800}{0{,}15} \approx 5\,333$, contre $\dfrac{600}{0{,}10} = 6\,000$ en fidélisant : l'acquisition rapporte moins ici.`,
        r`$\dfrac{800}{0{,}15} \approx 5\,333$ et $\dfrac{600}{0{,}10} = 6\,000$ : les deux leviers ne donnent pas le même niveau.`,
        r`$\dfrac{600}{0{,}10} = 6\,000$, plus que $\dfrac{800}{0{,}15} \approx 5\,333$ : dans ce modèle, fidéliser rapporte plus qu'acquérir. (La formule vient de la solution constante : $c = 0{,}85\,c + 600$ donne $0{,}15\,c = 600$.)`] },
    // Questions d'interprétation, complément (ajout du 4 décembre)
    { id: 'ixs1', notion: 'bases', visuel: ixNuages(10, [0, 24], [[k => 0.5 * (k - 4) ** 2 + 3]], { axes: ['n (années)', 'coût (k€)'] }),
      enonce: r`Le graphique montre le coût de maintenance $u_n$ (en k€) d'une machine l'année $n$, avec $u_n = 0{,}5(n - 4)^2 + 3$. Quelle description est exacte ?`,
      choix: [r`la suite est minorée par 3, mais elle n'est ni majorée ni monotone`, r`la suite est bornée, puisqu'elle est minorée par 3`, r`la suite est monotone : décroissante jusqu'à $n = 4$, puis croissante`], bonne: 0,
      pourquoi: [r`$(n - 4)^2 \ge 0$, donc $u_n \ge 3$ : minorée par 3 (valeur atteinte en $n = 4$). Elle descend puis remonte : pas monotone. Et $(n - 4)^2$ grandit sans limite : pas majorée.`,
        r`Bornée veut dire minorée <b>et</b> majorée. Ici $u_n$ dépasse n'importe quel plafond quand $n$ grandit ($u_{20} = 131$, $u_{100} = 4\,611$) : elle n'est pas majorée.`,
        r`Monotone veut dire qu'elle ne change <b>jamais</b> de sens. Descendre puis remonter, c'est justement ne pas être monotone.`] },
    { id: 'ixs2', notion: 'bases', enonce: r`Le stock $u_n$ d'un entrepôt (en unités) vérifie chaque mois $u_{n+1} - u_n = 50 - 0{,}1\,u_n$ : on reçoit 50 unités et on écoule 10 % du stock. Comment évolue le stock ?`,
      choix: [r`il augmente chaque mois, puisqu'on reçoit 50 unités`, r`il diminue chaque mois, puisqu'on écoule 10 % du stock`, r`il augmente tant qu'il est sous 500 unités et diminue au-dessus`], bonne: 2,
      pourquoi: [r`Les 50 unités reçues ne suffisent pas toujours : avec 800 unités en stock, on en écoule 80, et $u_{n+1} - u_n = 50 - 80 = -30 < 0$.`,
        r`Avec 200 unités, on n'en écoule que 20 pour 50 reçues : $u_{n+1} - u_n = 30 > 0$, le stock monte.`,
        r`Le sens de variation se lit sur le signe de $u_{n+1} - u_n = 50 - 0{,}1\,u_n$ : positif si $u_n < 500$, négatif si $u_n > 500$. Il dépend du niveau du stock.`] },
    { id: 'ixs3', notion: 'bases', enonce: r`Les ventes mensuelles $u_n$ d'un produit, toujours positives, vérifient $\dfrac{u_{n+1}}{u_n} = 0{,}97 + 0{,}01\,n$. Comment évoluent-elles ?`,
      choix: [r`elles baissent chaque mois, car le coefficient de départ, 0,97, est inférieur à 1`, r`elles baissent les premiers mois, puis repartent à la hausse : la suite n'est pas monotone`, r`elles augmentent chaque mois, car le coefficient grandit de 0,01 par mois`], bonne: 1,
      pourquoi: [r`Le coefficient change chaque mois : dès $n = 4$, il vaut $1{,}01 > 1$ et les ventes repartent à la hausse.`,
        r`Les ventes étant positives, $u_{n+1} < u_n$ quand le quotient est inférieur à 1 : c'est le cas pour $n = 0, 1, 2$ (0,97 ; 0,98 ; 0,99). Pour $n = 3$, il vaut 1 (ventes stables), puis il dépasse 1 : les ventes remontent. Elles changent de sens.`,
        r`Un coefficient qui augmente n'est pas un coefficient supérieur à 1 : tant qu'il reste sous 1 ($n = 0, 1, 2$), on multiplie par moins que 1 et les ventes baissent.`] },
    { id: 'ixs4', notion: 'bases', enonce: r`Deux épargnants suivent la même règle $u_{n+1} = 1{,}04\,u_n + 500$ (placement à 4 % et 500 € versés par an). L'un part de 1 000 €, l'autre de 5 000 €. Que peut-on dire de leurs deux suites ?`,
      choix: [r`elles sont identiques à partir du rang 1, puisque la règle est la même`, r`elles sont différentes, et leur écart, 4 000 € au départ, se réduit peu à peu`, r`elles sont différentes, et leur écart, 4 000 € au départ, grandit chaque année`], bonne: 2,
      pourquoi: [r`Une relation de récurrence ne suffit pas à définir une suite : il faut aussi le premier terme. Ici $u_1 = 1\,540$ € pour l'un et $5\,700$ € pour l'autre.`,
        r`Les 500 € versés sont les mêmes pour les deux : ils ne rapprochent pas les capitaux. L'écart $e_n$ vérifie $e_{n+1} = 1{,}04\,e_n$ : il est multiplié par 1,04 chaque année.`,
        r`En soustrayant les deux relations, les 500 € disparaissent : l'écart vérifie $e_{n+1} = 1{,}04\,e_n$. Suite géométrique de raison 1,04 : l'écart grandit (4 160 € après un an).`] },
    { id: 'ixs5', notion: 'bases', visuel: ixNuages(11, [60, 140], [[k => 100 + 10 * Math.floor(k / 3)]], { axes: ['n (années)', 'prix (€)'] }),
      enonce: r`Le graphique montre le prix $u_n$ (en €) d'un abonnement l'année $n$ : il est revu à la hausse tous les trois ans. Quelle affirmation est exacte ?`,
      choix: [r`la suite n'est pas croissante, puisque le prix stagne certaines années`, r`la suite est croissante, mais pas strictement croissante`, r`la suite est strictement croissante, puisque le prix finit toujours par monter`], bonne: 1,
      pourquoi: [r`Croissante veut dire $u_n \le u_{n+1}$ : l'égalité est permise. Un prix qui stagne puis monte, sans jamais baisser, est croissant.`,
        r`Le prix ne baisse jamais ($u_n \le u_{n+1}$) : la suite est croissante. Mais certaines années $u_{n+1} = u_n$ : elle n'est pas <b>strictement</b> croissante, ce qui exigerait $u_n < u_{n+1}$ pour tout $n$.`,
        r`Strictement croissante exige une hausse à <b>chaque</b> rang ($u_n < u_{n+1}$). De $u_0$ à $u_1$, le prix ne bouge pas : une hausse qui finit par venir ne suffit pas.`] },
    { id: 'ixs6', notion: 'arith', enonce: r`Une machine achetée 12 000 € est amortie <b>linéairement</b> sur 8 ans : sa valeur comptable baisse du même montant chaque année et vaut 0 € au bout de 8 ans. La suite $(v_n)$ de ses valeurs est :`,
      choix: [r`arithmétique de raison $-1\,500$`, r`géométrique de raison $\dfrac{7}{8}$`, r`arithmétique de raison $-\dfrac{1}{8}$`], bonne: 0,
      pourquoi: [r`Même montant retiré chaque année : suite arithmétique. Pour passer de 12 000 € à 0 € en 8 étapes, on retire $\dfrac{12\,000}{8} = 1\,500$ € par an : $v_n = 12\,000 - 1\,500n$.`,
        r`Une raison $\dfrac{7}{8}$ ferait perdre $\dfrac{1}{8}$ de la valeur <b>restante</b> chaque année : les montants retirés diminueraient et la valeur n'atteindrait jamais 0.`,
        r`La raison d'une suite arithmétique est un <b>montant</b> qu'on ajoute, ici en euros. $\dfrac{1}{8}$ est la fraction de la valeur d'achat perdue chaque année : en euros, la raison vaut $-1\,500$.`] },
    { id: 'ixs7', notion: 'arith', visuel: ixNuages(10, [0, 1200], [[k => 600 + 50 * k]], { axes: ['n (années)', 'loyer (€)'] }),
      enonce: r`Le graphique montre un loyer $u_n$ (en €) qui augmente de 50 € chaque année. Que devient son augmentation <b>en pourcentage</b> d'une année à l'autre ?`,
      choix: [r`elle reste constante, puisque les points sont alignés`, r`elle augmente, puisque le loyer est de plus en plus élevé`, r`elle diminue d'année en année`], bonne: 2,
      pourquoi: [r`Des points alignés signifient un écart constant <b>en euros</b>. En pourcentage, 50 € pèsent de moins en moins sur un loyer qui grandit.`,
        r`C'est l'inverse : la même hausse de 50 €, rapportée à un loyer plus grand, donne un pourcentage plus petit.`,
        r`$\dfrac{50}{600} \approx 8{,}3\,\%$ la 1re année, mais $\dfrac{50}{1\,050} \approx 4{,}8\,\%$ la 10e : une hausse fixe en euros pèse de moins en moins. Une suite arithmétique croissante a un taux de croissance qui baisse.`] },
    { id: 'ixs8', notion: 'arith', enonce: r`Laquelle de ces situations est modélisée par une suite <b>arithmétique</b> ?`,
      choix: [r`un capital placé à 3 % par an à intérêts composés, sans versement`, r`un capital placé à 3 % par an à intérêts simples (calculés sur le capital initial), auquel on ajoute 100 € chaque année`, r`un nombre d'abonnés dont 3 % résilient chaque mois, avec 100 nouveaux abonnés par mois`], bonne: 1,
      pourquoi: [r`Intérêts composés : on multiplie par 1,03 chaque année. C'est une suite géométrique.`,
        r`Intérêts simples : on ajoute chaque année 3 % du capital <b>initial</b>, un montant fixe. Avec les 100 € versés, on ajoute toujours la même somme : suite arithmétique.`,
        r`$u_{n+1} = 0{,}97\,u_n + 100$ : on multiplie <b>puis</b> on ajoute. Ni arithmétique ni géométrique : c'est une suite récurrente linéaire d'ordre 1.`] },
    { id: 'ixs9', notion: 'geo', enonce: r`Placé à 7 % par an à intérêts composés, un capital double en environ 10 ans. En combien de temps est-il multiplié par 4 ?`,
      choix: [r`environ 20 ans`, r`environ 30 ans`, r`environ 40 ans`], bonne: 0,
      pourquoi: [r`Quadrupler, c'est doubler deux fois. Sur 10 ans, on multiplie toujours par $1{,}07^{10} \approx 1{,}97$, quel que soit le capital : 10 ans pour doubler, 10 de plus pour doubler encore ($1{,}07^{20} \approx 3{,}87$).`,
        r`Ce raisonnement ajoute un capital initial tous les 10 ans (×2, puis ×3, puis ×4) : c'est un raisonnement d'intérêts simples. En composé, la deuxième période de 10 ans fait passer de 2 à 4 fois le capital.`,
        r`Multiplier par 4 ne demande pas 4 fois plus de temps : chaque période de 10 ans <b>multiplie</b> le capital par 2, donc deux périodes donnent $2 \times 2 = 4$.`] },
    { id: 'ixs10', notion: 'geo', visuel: { type: 'courbe', x: [-0.5, 25.5], y: [0, 4600], axes: ['n (années)', 'capital (€)'],
        nuages: [{ pts: ivPts(k => 1000 * 1.06 ** k, 25), nom: 'A : points pleins' }, { pts: ivPts(k => 1500 * 1.03 ** k, 25), nom: 'B : points creux' }] },
      enonce: r`Le graphique montre deux placements à intérêts composés : A, 1 000 € à 6 %, et B, 1 500 € à 3 %. A dépasse B vers la 14e année. Que se passe-t-il ensuite ?`,
      choix: [r`B repasse devant plus tard, puisqu'il a démarré avec plus de capital`, r`l'écart entre A et B grandit sans cesse, en faveur de A`, r`l'écart se stabilise, puisque les deux placements augmentent`], bonne: 1,
      pourquoi: [r`Une fois devant, A garde l'avantage : chaque année, il est multiplié par 1,06 et B seulement par 1,03. À long terme, c'est la raison qui décide, pas le capital de départ.`,
        r`Le rapport $\dfrac{A_n}{B_n}$ est multiplié chaque année par $\dfrac{1{,}06}{1{,}03} \approx 1{,}029 > 1$ : il grandit sans limite, et l'écart en euros aussi.`,
        r`Deux suites qui augmentent peuvent s'éloigner : A est multiplié par 1,06, B par 1,03. Sur le graphique, la distance entre les deux nuages s'agrandit après le croisement.`] },
    { id: 'ixs11', notion: 'geo', enonce: r`Pour un placement d'un an, une banque propose 6 % par an ; une autre propose 0,5 % par mois, à intérêts composés chaque mois. Laquelle rapporte le plus ?`,
      choix: [r`les deux rapportent autant, puisque $12 \times 0{,}5\,\% = 6\,\%$`, r`6 % par an, car le taux annuel porte d'emblée sur tout le capital`, r`0,5 % par mois`], bonne: 2,
      pourquoi: [r`Additionner les taux mensuels revient à raisonner en intérêts simples. En composé, on multiplie : $1{,}005^{12} \approx 1{,}0617$, soit 6,17 % sur l'année.`,
        r`Les deux placements partent du même capital. La différence vient des intérêts mensuels, qui s'ajoutent au capital et rapportent à leur tour : $1{,}005^{12} \approx 1{,}0617 > 1{,}06$.`,
        r`Chaque mois, les intérêts s'ajoutent au capital et rapportent eux-mêmes des intérêts : $1{,}005^{12} \approx 1{,}0617$, soit 6,17 % sur l'année, plus que 6 %.`] },
    { id: 'ixs12', notion: 'geo', enonce: r`La population d'une région baisse de 1 % par an. Un élu affirme : « Dans 100 ans, il n'y aura plus personne. » Qu'en penser ?`,
      choix: [r`il a raison : $100 \times 1\,\% = 100\,\%$`, r`il a tort : la population ne s'annule jamais, il en resterait environ 37 % dans 100 ans`, r`il a tort : la baisse ralentit, donc la population se stabilise à un niveau positif`], bonne: 1,
      pourquoi: [r`Les baisses de 1 % ne s'additionnent pas : chacune porte sur une population déjà réduite. On multiplie par 0,99 chaque année : $0{,}99^{100} \approx 0{,}366$.`,
        r`Suite géométrique de raison 0,99 : $u_{100} = 0{,}99^{100}\,u_0 \approx 0{,}37\,u_0$. Un produit de nombres strictement positifs n'est jamais nul.`,
        r`La baisse ralentit en nombre d'habitants, mais elle ne s'arrête pas : $0 < 0{,}99 < 1$, donc la population tend vers 0. Elle ne se stabilise pas à un niveau positif.`] },
    { id: 'ixs13', notion: 'convergence', enonce: r`Sur un marché agricole, l'écart $e_n$ entre le prix de l'année $n$ et le prix d'équilibre vérifie $e_{n+1} = -0{,}6\,e_n$ : les producteurs sur-réagissent. Que se passe-t-il à long terme ?`,
      choix: [r`le prix oscille autour du prix d'équilibre en s'en rapprochant`, r`le prix s'éloigne de l'équilibre, puisque la raison est négative`, r`le prix oscille sans fin autour de l'équilibre, comme $(-1)^n$`], bonne: 0,
      pourquoi: [r`Suite géométrique de raison $-0{,}6$ : le signe change chaque année (prix tour à tour au-dessus et au-dessous de l'équilibre), et $|-0{,}6| < 1$, donc $e_n \to 0$. Le prix converge vers l'équilibre.`,
        r`Le signe de la raison fait alterner le signe de l'écart, mais c'est $|q|$ qui décide : $|-0{,}6| = 0{,}6 < 1$, l'écart rétrécit de 40 % chaque année.`,
        r`$(-1)^n$ a pour raison $-1$ : ses oscillations gardent la même taille. Ici, chaque écart vaut 60 % du précédent en valeur absolue : les oscillations s'écrasent.`] },
    { id: 'ixs14', notion: 'convergence', visuel: ixNuages(12, [-20, 20], [[k => 2 * (-1.2) ** k]], { axes: ['n (années)', 'écart (€)'] }),
      enonce: r`Le graphique montre l'écart $e_n = 2 \times (-1{,}2)^n$ entre le prix et le prix d'équilibre sur un autre marché. Que conclure ?`,
      choix: [r`l'écart tend vers $+\infty$, puisque les points s'éloignent de l'axe`, r`les écarts se compensent : en moyenne, l'écart tend vers 0`, r`l'écart diverge sans avoir de limite, ni finie ni infinie`], bonne: 2,
      pourquoi: [r`Les points s'éloignent de l'axe, mais un coup vers le haut, un coup vers le bas : les termes de rang impair sont de plus en plus négatifs. La suite ne tend pas vers $+\infty$.`,
        r`Les écarts positifs et négatifs ne se compensent pas : ils grandissent en valeur absolue ($|e_n| = 2 \times 1{,}2^{\,n} \to +\infty$). Rien ne tend vers 0.`,
        r`Raison $q = -1{,}2 \le -1$ : la suite géométrique diverge sans limite. Les oscillations s'amplifient : le marché est instable.`] },
    { id: 'ixs15', notion: 'convergence', enonce: r`Les ventes mensuelles d'un produit saisonnier battent un nouveau record chaque mois de décembre, si bien qu'elles finissent par dépasser tout seuil fixé à l'avance ; mais chaque mois de janvier, elles retombent à environ 100 unités. Que peut-on affirmer ?`,
      choix: [r`rien, puisque la suite des ventes n'est pas monotone`, r`les ventes ne convergent pas`, r`les ventes tendent forcément vers $+\infty$`], bonne: 1,
      pourquoi: [r`Pas besoin de monotonie : la proposition 1.1 dit que toute suite convergente est bornée. Une suite qui dépasse tout seuil n'est pas majorée, donc elle ne converge pas.`,
        r`Dépasser tout seuil, c'est ne pas être majorée. Or toute suite convergente est bornée (proposition 1.1) : ces ventes ne peuvent pas converger.`,
        r`Tendre vers $+\infty$ exige qu'à partir d'un rang, <b>tous</b> les termes restent au-dessus du seuil. Ici, chaque janvier, les ventes retombent à 100 unités : elles ne tendent pas vers $+\infty$, elles divergent sans limite.`] },
    { id: 'ixs16', notion: 'convergence', visuel: ixNuages(16, [0, 11], [[k => 7 + 2.5 * (-0.75) ** k]], { axes: ['n (trimestres)', 'taux (%)'] }),
      enonce: r`Le graphique montre un taux de chômage $u_n$ (en %) trimestre après trimestre, avec $\lim u_n = 7$. Que garantit cette limite ?`,
      choix: [r`le taux finira par valoir exactement 7 % un trimestre`, r`à partir d'un certain rang, le taux ne dépassera plus 7 %`, r`à partir d'un certain rang, le taux reste aussi près de 7 % qu'on le souhaite`], bonne: 2,
      pourquoi: [r`Une limite peut n'être jamais atteinte : ici, aucun point n'est exactement à la hauteur 7, les termes passent tour à tour au-dessus et en dessous.`,
        r`Une suite peut s'approcher de sa limite par au-dessus <b>et</b> par en dessous : sur le graphique, les points repassent au-dessus de 7 un trimestre sur deux.`,
        r`C'est la définition : pour n'importe quelle marge (0,1 point, 0,01 point…), le taux finit par rester dans cette marge autour de 7 %. Il peut osciller autour sans jamais valoir 7.`] },
    { id: 'ixs17', notion: 'theoremes', enonce: r`Le chiffre d'affaires $R_n$ et le coût total $C_n$ d'une entreprise tendent tous les deux vers $+\infty$. Que peut-on dire du bénéfice $R_n - C_n$ à long terme ?`,
      choix: [r`il tend vers 0, puisque les deux infinis se compensent`, r`il tend vers $+\infty$, puisque le chiffre d'affaires tend vers $+\infty$`, r`on ne peut pas conclure sans connaître $R_n$ et $C_n$ plus précisément`], bonne: 2,
      pourquoi: [r`$+\infty - (+\infty)$ ne fait pas 0 : c'est une forme indéterminée. Selon le cas, la différence peut tendre vers $+\infty$, vers $-\infty$ ou vers un nombre.`,
        r`Le coût tend aussi vers $+\infty$, et il peut croître plus vite : avec $R_n = n$ et $C_n = n^2$, le bénéfice $n - n^2$ tend vers $-\infty$.`,
        r`C'est la forme indéterminée $+\infty - (+\infty)$ : il faut transformer l'expression (factoriser) pour savoir qui l'emporte.`] },
    { id: 'ixs18', notion: 'theoremes', enonce: r`Le chiffre d'affaires est $R_n = 50n$ et le coût $C_n = 0{,}1n^2 + 1\,000$ (en €) pour $n$ unités. Que devient le bénéfice $R_n - C_n$ quand $n$ devient très grand ?`,
      choix: [r`il tend vers $-\infty$ : le coût, en $n^2$, finit par l'emporter`, r`il tend vers $+\infty$, car 50 est bien plus grand que 0,1`, r`il se stabilise, car recette et coût augmentent tous les deux`], bonne: 0,
      pourquoi: [r`On factorise par le terme dominant : $R_n - C_n = n^2\left(\dfrac{50}{n} - 0{,}1 - \dfrac{1\,000}{n^2}\right)$. La parenthèse tend vers $-0{,}1$ et $n^2 \to +\infty$ : le bénéfice tend vers $-\infty$.`,
        r`Comparer les coefficients ne suffit pas quand les puissances diffèrent : $0{,}1n^2$ dépasse $50n$ dès que $n > 500$. Le degré compte plus que le coefficient.`,
        r`Augmenter tous les deux ne veut pas dire se compenser : le coût croît comme $n^2$, la recette comme $n$. L'écart se creuse au profit du coût.`] },
    { id: 'ixs19', notion: 'theoremes', enonce: r`Un indicateur d'erreur $u_n$ doit tendre vers 0. Laquelle de ces informations suffit pour l'affirmer ?`,
      choix: [r`$u_n \le \dfrac{2}{n+1}$ pour tout $n$`, r`$0 \le u_n \le \dfrac{2}{n+1}$ pour tout $n$`, r`$0 \le u_n \le 2$ pour tout $n$`], bonne: 1,
      pourquoi: [r`Il manque un plancher : $u_n = -n$ vérifie $u_n \le \dfrac{2}{n+1}$ et tend vers $-\infty$. Il faut être coincé des deux côtés.`,
        r`$u_n$ est coincée entre 0 et $\dfrac{2}{n+1}$, qui tendent tous les deux vers 0 : d'après la proposition 1.6 (suite encadrée, un cas du théorème des gendarmes), $u_n \to 0$.`,
        r`Être entre 0 et 2 rend la suite bornée, pas convergente : $u_n = 1 + (-1)^n$ reste entre 0 et 2 sans converger.`] },
    { id: 'ixs20', notion: 'theoremes', enonce: r`On veut démontrer que le chiffre d'affaires mensuel $u_n$ d'une start-up tend vers $+\infty$. Laquelle de ces informations le permet ?`,
      choix: [r`$(u_n)$ est strictement croissante`, r`$u_n \le 1\,000 + 50n$ pour tout $n$`, r`$u_n \ge 1\,000 + 50n$ pour tout $n$`], bonne: 2,
      pourquoi: [r`Une suite strictement croissante peut converger : $1 - \dfrac{1}{n+1}$ monte sans cesse mais reste sous 1.`,
        r`Être <b>sous</b> une suite qui tend vers $+\infty$ ne force rien : la suite constante égale à 0 vérifie cette inégalité.`,
        r`Proposition 1.8 : $u_n$ reste au-dessus de $1\,000 + 50n$, qui tend vers $+\infty$. Elle est entraînée vers $+\infty$, même si elle fluctue.`] },
    { id: 'ixs21', notion: 'theoremes', visuel: { type: 'courbe', x: [-0.5, 12.5], y: [50, 125], axes: ['tour de négociation', 'prix (k€)'],
        nuages: [{ pts: ivPts(k => 85 - 25 * 0.7 ** k, 12), nom: 'offre uₙ : points pleins' }, { pts: ivPts(k => 85 + 35 * 0.6 ** k, 12), nom: 'prix demandé vₙ : points creux' }] },
      enonce: r`Dans une négociation, l'acheteur relève son offre $u_n$ à chaque tour, le vendeur baisse son prix $v_n$, on a toujours $u_n \le v_n$, et l'écart $v_n - u_n$ tend vers 0. Que peut-on conclure ?`,
      choix: [r`les deux suites convergent vers un même prix, compris entre toutes les offres et tous les prix demandés`, r`le prix final est la moyenne de la première offre et du premier prix demandé`, r`rien de sûr : deux suites monotones ne convergent pas forcément`], bonne: 0,
      pourquoi: [r`$(u_n)$ croissante, $(v_n)$ décroissante, $u_n \le v_n$ et $v_n - u_n \to 0$ : elles sont adjacentes. Elles ont la même limite $l$, avec $u_n \le l \le v_n$ à chaque tour.`,
        r`Rien n'impose la moyenne : ici, 60 et 120 donnent 90, mais les deux suites se rejoignent vers 85. Le point de rencontre dépend du rythme des concessions.`,
        r`Prises séparément, peut-être. Mais ici $(u_n)$ est majorée par $v_0$, $(v_n)$ minorée par $u_0$, et l'écart tend vers 0 : ce sont des suites adjacentes, qui convergent vers la même limite.`] },
    { id: 'ixs22', notion: 'theoremes', visuel: ixNuages(12, [0, 110], [[k => 20 + 80 * 0.7 ** k]], { axes: ['n (années)', 'prix (€)'] }),
      enonce: r`Le prix $p_n$ d'un composant électronique baisse strictement chaque année (graphique). Que peut-on en déduire avec certitude ?`,
      choix: [r`il tend vers 0, puisqu'il baisse chaque année`, r`il converge, mais pas forcément vers 0`, r`rien : il faudrait connaître la vitesse de la baisse`], bonne: 1,
      pourquoi: [r`Baisser chaque année n'oblige pas à tendre vers 0 : sur le graphique, la baisse ralentit et les points se tassent vers 20 €.`,
        r`Un prix n'est jamais négatif : la suite est décroissante et minorée par 0, donc elle converge (suites monotones bornées). Mais la limite peut être n'importe quel nombre positif ou nul : ici, environ 20 €.`,
        r`Le théorème des suites monotones bornées suffit : décroissante et minorée (un prix n'est jamais négatif) implique convergente, quelle que soit la vitesse.`] },
    { id: 'ixs23', notion: 'sommes', enonce: r`Plan A : 20 mensualités de 100 €, 105 €, 110 €… jusqu'à 195 €. Plan B : 20 mensualités fixes de 147,50 €. Sans tout additionner, que peut-on dire du total payé ?`,
      choix: [r`A coûte moins cher, car ses premières mensualités sont plus faibles`, r`A coûte plus cher, car ses dernières mensualités dépassent 147,50 €`, r`les deux plans coûtent exactement autant`], bonne: 2,
      pourquoi: [r`Les petites mensualités du début sont compensées exactement par les grosses de la fin : 100 et 195, 105 et 190… chaque paire fait 295 €, soit 147,50 € en moyenne.`,
        r`Les mensualités au-dessus de 147,50 € compensent exactement celles du dessous : la moyenne d'une suite arithmétique est la moyenne du premier et du dernier terme, $\dfrac{100 + 195}{2} = 147{,}50$ €.`,
        r`Somme d'une suite arithmétique = nombre de termes × (premier + dernier) ÷ 2 $= 20 \times 147{,}50$ : exactement le total du plan B, 2 950 €.`] },
    { id: 'ixs24', notion: 'sommes', enonce: r`Le chiffre d'affaires d'une entreprise augmente de 10 % par an : $u_n = 50\,000 \times 1{,}1^{\,n}$. Pour le cumul des années 0 à 8, un stagiaire calcule $9 \times u_8$. Que penser de son résultat ?`,
      choix: [r`il surestime le cumul, car $u_8$ est le plus gros chiffre d'affaires de la période`, r`il est exact, puisque la croissance est régulière`, r`il sous-estime le cumul, car il ne tient pas compte de la croissance`], bonne: 0,
      pourquoi: [r`Il fait comme si chaque année avait rapporté autant que la dernière, la meilleure. $9 \times u_8 \approx 964\,600$ €, contre environ 679 000 € pour le vrai cumul $50\,000 \times \dfrac{1{,}1^{9} - 1}{0{,}1}$.`,
        r`Une croissance régulière en pourcentage ne donne pas des chiffres d'affaires égaux : ils vont de 50 000 € à environ 107 000 €. Il faut additionner 9 termes différents.`,
        r`Le cumul porte sur les années 0 à 8, rien après. Et prendre $u_8$ pour toutes les années gonfle le total, puisque toutes les autres années ont rapporté moins.`] },
    { id: 'ixs25', notion: 'sommes', visuel: ixNuages(10, [0, 520], [[k => 100 * sommeGeo(0.8, k)]], { axes: ['n (années)', 'CA cumulé (k€)'] }),
      enonce: r`Le graphique montre le chiffre d'affaires <b>cumulé</b> $S_n = u_0 + \cdots + u_n$ d'un produit en fin de vie (en k€). Que peut-on dire du chiffre d'affaires annuel $u_n$ ?`,
      choix: [r`il augmente, puisque le cumul augmente`, r`il diminue d'année en année, tout en restant positif`, r`il devient négatif, puisque le cumul ralentit`], bonne: 1,
      pourquoi: [r`Le cumul augmente dès que $u_n > 0$, même si $u_n$ baisse. C'est la <b>hauteur des marches</b> $S_n - S_{n-1} = u_n$ qui renseigne sur $u_n$ : elles rapetissent.`,
        r`Chaque marche $S_n - S_{n-1}$ est le CA de l'année $n$ : les marches sont positives (le cumul monte) mais de plus en plus petites. Le CA annuel baisse.`,
        r`Un CA négatif ferait <b>descendre</b> le cumul. Ici il monte toujours, mais de moins en moins : le CA reste positif et diminue.`] },
    { id: 'ixs26', notion: 'sommes', enonce: r`On verse 1 000 € à la fin de chaque année, pendant 10 ans, sur un placement à 5 %. Le capital final s'écrit $1\,000 + 1\,000 \times 1{,}05 + \cdots + 1\,000 \times 1{,}05^{9}$. Que représente le terme $1\,000 \times 1{,}05^{9}$ ?`,
      choix: [r`le dernier versement, celui de la 10e année`, r`le capital accumulé au bout de 9 ans`, r`le premier versement, qui a rapporté des intérêts pendant 9 ans`], bonne: 2,
      pourquoi: [r`Le versement de la 10e année est fait à la toute fin : il n'a pas le temps de rapporter. Il compte pour 1 000 €, le premier terme de la somme.`,
        r`Le capital accumulé est une <b>somme</b> de plusieurs versements. $1\,000 \times 1{,}05^{9}$ n'est qu'un terme : la valeur finale d'un seul versement.`,
        r`Le versement de la fin de la 1re année reste placé 9 ans : il est multiplié 9 fois par 1,05. Chaque terme de la somme est la valeur finale d'un versement.`] },
    { id: 'ixs27', notion: 'sommes', visuel: ixNuages(9, [0, 2100], [[k => 1000 + 100 * k]], { axes: ['n (années)', 'prime (€)'] }),
      enonce: r`Une prime annuelle augmente de 100 € chaque année pendant 10 ans (graphique). Comparée à la moitié du total des 10 primes, la somme des 5 premières primes est :`,
      choix: [r`égale, puisque 5 années sur 10 se sont écoulées`, r`plus petite`, r`impossible à situer sans connaître le montant de la première prime`], bonne: 1,
      pourquoi: [r`Ce serait vrai si toutes les primes étaient égales. Ici chaque prime de la 2e moitié dépasse de 500 € celle qui lui correspond dans la 1re ($u_5 = u_0 + 500$, $u_6 = u_1 + 500$…).`,
        r`Les 5 dernières primes valent chacune 500 € de plus que les 5 premières ($u_{k+5} = u_k + 500$) : la 2e moitié pèse plus. Les 5 premières années représentent donc moins de la moitié du total.`,
        r`Le montant de départ change la part exacte, mais pas le sens de la comparaison : quel que soit $u_0 > 0$, la 2e moitié dépasse la 1re de $5 \times 500 = 2\,500$ €.`] },
    { id: 'ixs28', notion: 'sommes', enonce: r`Anaïs rembourse son crédit en 21 mensualités : 20 €, 22 €, 24 €… jusqu'à 60 €, soit 840 € au total. Que représente le nombre $\dfrac{840}{21} = 40$ € ?`,
      choix: [r`la mensualité moyenne, qui est aussi celle du 11e mois, au milieu du crédit`, r`la mensualité moyenne ; aucun mois ne tombe exactement sur 40 €`, r`la mensualité moyenne, qui est aussi celle du 10e mois`], bonne: 0,
      pourquoi: [r`Total = nombre de termes × moyenne du premier et du dernier : $\dfrac{20 + 60}{2} = 40$. Avec 21 mensualités, celle du milieu est la 11e (10 avant, 10 après) : $u_{11} = 18 + 2 \times 11 = 40$ €.`,
        r`Pour une suite arithmétique, la moyenne tombe pile sur le terme du milieu : $u_{11} = 18 + 2 \times 11 = 40$ €.`,
        r`Le 10e mois vaut $u_{10} = 38$ €. Le milieu de 21 mensualités est la 11e : 10 avant elle, 10 après.`] },
    { id: 'ixs29', notion: 'series', enonce: r`Pour la série des revenus $u_n > 0$ d'un projet, on trouve $\lim \dfrac{u_{n+1}}{u_n} = 1$. Un analyste conclut : « le total des revenus sera infini ». Qu'en penser ?`,
      choix: [r`il a raison : $l = 1$ n'est pas strictement inférieur à 1, donc la série diverge`, r`il conclut trop vite : avec $l = 1$, la règle de D'Alembert ne permet pas de trancher`, r`il a tort : avec $l = 1$, la série converge et sa somme vaut 1`], bonne: 1,
      pourquoi: [r`La règle ne conclut à la divergence que pour $l > 1$. Le cas $l = 1$ est laissé ouvert.`,
        r`$l = 1$ : test non concluant. Selon la série, le total peut être fini ou infini ; il faut une autre méthode (par exemple $\dfrac{1}{n}$ donne $l = 1$, et sa série diverge, mais ce n'est pas une règle générale).`,
        r`$l$ n'est pas la somme de la série : c'est la limite d'un quotient de deux termes. Et $l = 1$ ne permet de conclure ni à la convergence ni à la divergence.`] },
    { id: 'ixs30', notion: 'series', enonce: r`Une rente verse 100 € par an, sans fin. Comme 1 € reçu dans $n$ ans ne vaut que $0{,}95^{\,n}$ € aujourd'hui, la valeur actuelle de la rente est $\displaystyle\sum_{n=0}^{+\infty} 100 \times 0{,}95^{\,n}$. Pourquoi cette valeur est-elle finie ?`,
      choix: [r`parce que la rente finit en pratique par s'arrêter`, r`parce que les versements, ramenés à aujourd'hui, tendent vers 0`, r`parce que c'est une série géométrique de raison $0{,}95$, avec $|0{,}95| < 1$`], bonne: 2,
      pourquoi: [r`La rente est perpétuelle : on additionne bien une infinité de termes. C'est leur décroissance géométrique qui rend le total fini.`,
        r`Tendre vers 0 est nécessaire mais pas suffisant : $\dfrac{1}{n}$ tend vers 0 et sa série diverge. Ce qui garantit la convergence ici, c'est la raison $0{,}95 < 1$.`,
        r`Série géométrique de raison $|q| < 1$ : elle converge, et vaut $\dfrac{100}{1 - 0{,}95} = 2\,000$ €. Une infinité de versements a une valeur actuelle finie.`] },
    { id: 'ixs31', notion: 'series', enonce: r`Un fonds alterne gains et pertes : $+100$, $-50$, $+25$, $-12{,}5$… (en €), soit $u_n = 100 \times (-0{,}5)^n$. Le total cumulé converge-t-il ?`,
      choix: [r`oui : la série des valeurs absolues, $\sum 100 \times 0{,}5^{\,n}$, converge, donc la série converge`, r`non : une série dont les termes changent de signe ne converge pas`, r`on ne peut pas savoir : la règle de D'Alembert ne s'applique qu'aux termes positifs`], bonne: 0,
      pourquoi: [r`$|u_n| = 100 \times 0{,}5^{\,n}$ : série géométrique convergente. La série est absolument convergente, donc convergente (vers $\dfrac{100}{1{,}5} \approx 66{,}67$ €).`,
        r`Changer de signe n'empêche pas de converger : ici gains et pertes rétrécissent de moitié à chaque fois, et le cumul se stabilise.`,
        r`C'est vrai pour D'Alembert, mais on a un autre outil : la convergence absolue. $\sum |u_n|$ converge, donc $\sum u_n$ aussi. (C'est d'ailleurs une série géométrique de raison $-0{,}5$.)`] },
    { id: 'ixs32', notion: 'series', visuel: ixNuages(12, [0, 1.1], [[k => sommeGeo(-0.6, k)]]),
      enonce: r`Le graphique montre les sommes partielles $S_n$ d'une série dont les termes changent de signe. Que suggère-t-il ?`,
      choix: [r`la série diverge, puisque $(S_n)$ n'est pas monotone`, r`la série converge vers 0, puisque les termes $u_n$ tendent vers 0`, r`la série semble converger : les $S_n$ oscillent en se resserrant autour d'une valeur`], bonne: 2,
      pourquoi: [r`Une suite peut converger sans être monotone : les $S_n$ sautent au-dessus puis au-dessous d'une même hauteur, avec des sauts de plus en plus petits.`,
        r`Ce sont les <b>termes</b> $u_n$ (les sauts) qui tendent vers 0. La somme, elle, se stabilise vers la hauteur où les points se resserrent, environ 0,6, pas 0.`,
        r`Les sauts $u_n = S_n - S_{n-1}$ rétrécissent et les $S_n$ se resserrent autour d'une valeur (ici $\dfrac{1}{1{,}6} = 0{,}625$) : la série converge.`] },
    { id: 'ixs33', notion: 'series', enonce: r`Un brevet rapporte 10 000 € la première année, puis chaque année une fraction $q$ du revenu précédent, sans fin. Si les revenus déclinent moins vite ($q$ passe de 0,9 à 0,95), que devient le total de tous les revenus ?`,
      choix: [r`il double, de 100 000 € à 200 000 €`, r`il augmente d'environ 5 %, comme $q$`, r`il ne change pas, puisque les revenus tendent toujours vers 0`], bonne: 0,
      pourquoi: [r`$S = \dfrac{10\,000}{1 - q}$ : $\dfrac{10\,000}{0{,}1} = 100\,000$ € devient $\dfrac{10\,000}{0{,}05} = 200\,000$ €. Diviser $1 - q$ par 2 double la somme.`,
        r`La somme dépend de $1 - q$, pas de $q$ directement : passer de 0,1 à 0,05 divise le dénominateur par 2. Près de 1, un petit changement de $q$ a un gros effet.`,
        r`Les revenus tendent vers 0 dans les deux cas, mais plus lentement avec 0,95 : chaque année rapporte plus, et la somme $\dfrac{10\,000}{1 - q}$ passe de 100 000 € à 200 000 €.`] },
    { id: 'ixs34', notion: 'series', enonce: r`Un projet rapporte 1 000 € la première année, puis 50 € de moins chaque année (950 €, 900 €…), et le modèle est prolongé sans fin. Que dit-il du cumul des revenus à très long terme ?`,
      choix: [r`il converge, puisque les revenus diminuent`, r`il tend vers $-\infty$ : les revenus deviennent des pertes qui finissent par tout effacer`, r`il tend vers $+\infty$, puisqu'on additionne une infinité de revenus`], bonne: 1,
      pourquoi: [r`Diminuer ne suffit pas : il faudrait au moins que les termes tendent vers 0. Ici $u_n = 1\,000 - 50n$ tend vers $-\infty$, et une série arithmétique diverge toujours.`,
        r`Série arithmétique de raison $-50$ : à partir de la 22e année, les « revenus » sont négatifs, et de plus en plus. Le cumul atteint un maximum, puis tend vers $-\infty$. Le modèle n'a de sens que sur une durée limitée.`,
        r`Les termes ne restent pas positifs : $1\,000 - 50n$ devient négatif dès $n = 21$. Les pertes s'accumulent et le cumul tend vers $-\infty$.`] },
    { id: 'ixs35', notion: 'recurrentes', visuel: { type: 'courbe', x: [-0.5, 30.5], y: [0, 160000], axes: ['n (années)', 'capital (€)'],
        nuages: [{ pts: ivPts(k => 80000 - 10000 * 1.05 ** k, 30), nom: 'départ 70 000 € : points pleins' }, { pts: ivPts(() => 80000, 30), nom: 'départs 80 000 € et 90 000 € : points creux' }, { pts: ivPts(k => 80000 + 10000 * 1.05 ** k, 30) }] },
      enonce: r`Un capital placé à 5 % finance un retrait de 4 000 € par an : $x_{n+1} = 1{,}05\,x_n - 4\,000$, de solution constante 80 000 €. Le graphique montre l'évolution de trois capitaux de départ : 70 000 €, 80 000 € et 90 000 €. Qu'en conclure ?`,
      choix: [r`80 000 € est un seuil : en dessous, le capital fond ; au-dessus, il croît sans limite`, r`tous les capitaux finissent par se rapprocher de 80 000 €, la solution constante`, r`le capital de départ ne change que le rythme : tous finissent par s'épuiser`], bonne: 0,
      pourquoi: [r`$x_n = 80\,000 + (x_0 - 80\,000) \times 1{,}05^{\,n}$. Au-dessus de 80 000 €, les intérêts dépassent le retrait et l'écart grandit ; en dessous, c'est l'inverse (épuisement vers la 43e année en partant de 70 000 €).`,
        r`Cela n'arrive que si $|a| < 1$, comme pour NutriBox. Ici $a = 1{,}05 > 1$ : l'écart à 80 000 € est multiplié par 1,05 chaque année, il grandit.`,
        r`Avec 80 000 €, les intérêts (4 000 €) paient exactement le retrait : le capital ne bouge pas. Et au-dessus, il augmente.`] },
    { id: 'ixs36', notion: 'recurrentes', enonce: r`NutriBox : $u_{n+1} = 0{,}85\,u_n + 600$, d'équilibre 4 000. On pose $v_n = u_n - 4\,000$, qui vérifie $v_{n+1} = 0{,}85\,v_n$. Que représente $v_n$, et que dit sa raison ?`,
      choix: [r`l'écart à l'équilibre, qui se réduit de 15 % chaque mois`, r`le nombre d'abonnés perdus au mois $n$, qui baisse de 15 % chaque mois`, r`l'écart à l'équilibre, qui se réduit de 85 % chaque mois`], bonne: 0,
      pourquoi: [r`$v_n$ mesure l'écart entre $u_n$ et l'équilibre (négatif ici : il manque des abonnés). Multiplier par 0,85, c'est garder 85 % de l'écart : il se réduit de 15 % par mois, d'où $u_n \to 4\,000$.`,
        r`Les abonnés perdus au mois $n$ valent $0{,}15\,u_n$, pas $u_n - 4\,000$. $v_n$ compare $u_n$ au niveau d'équilibre.`,
        r`Multiplier par 0,85, c'est <b>garder</b> 85 % de l'écart, donc le réduire de 15 %. Une réduction de 85 % multiplierait par 0,15.`] },
    { id: 'ixs37', notion: 'recurrentes', enonce: r`Une entreprise de vélos en libre-service a un parc de $x_n$ vélos. Chaque année, 10 % des vélos sont mis au rebut, <b>puis</b> elle achète 60 vélos neufs. Quel modèle, et quelle conclusion ?`,
      choix: [r`$x_{n+1} = 0{,}1\,x_n + 60$ : le parc se rapproche d'environ 67 vélos`, r`$x_{n+1} = 0{,}9\,(x_n + 60)$ : le parc se rapproche de 540 vélos`, r`$x_{n+1} = 0{,}9\,x_n + 60$ : le parc se rapproche de 600 vélos`], bonne: 2,
      pourquoi: [r`0,1 est la part mise au rebut ; il <b>reste</b> 90 % du parc, donc on multiplie par 0,9.`,
        r`Ce modèle met aussi au rebut 10 % des vélos neufs, comme si on achetait avant de trier. Ici le rebut vient d'abord : on garde $0{,}9\,x_n$, puis on ajoute 60.`,
        r`On garde 90 % du parc puis on ajoute 60. Solution constante : $c = 0{,}9\,c + 60$, soit $c = 600$. Comme $|0{,}9| < 1$, le parc tend vers 600 vélos, quel que soit son niveau de départ.`] },
  ],
};
