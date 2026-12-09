// Chapitre 8 : notion de probabilité.
// Source : Cours 8 (27 diapositives, exemples 8.1 à 8.16, exercices d'application 1 à 4) et Lab 8 (exercices 1 à 7).
// Notations du cours conservées : Ω, card A, complémentaire avec une barre, P(A | B), « incompatibles »,
// « système complet d'événements », formule de Poincaré, A_n^r et le coefficient binomial (aussi noté C_n^r).
// Le prof ne donne pas de corrigé : tous les résultats des exercices ont été recalculés et contrôlés par script.
import { fr, nb, tirer, entier } from '../../outils.js';
const r = String.raw;

const pgcd = (a, b) => (b ? pgcd(b, a % b) : Math.abs(a));
const frac = (a, b) => { const g = pgcd(a, b); return b / g === 1 ? `${a / g}` : r`\dfrac{${a / g}}{${b / g}}`; };   // fraction simplifiée
const fact = n => (n <= 1 ? 1 : n * fact(n - 1));
const arr = (n, k) => fact(n) / fact(n - k);                          // A_n^k
const comb = (n, k) => arr(n, k) / fact(k);                           // k parmi n
const desc = (n, k) => Array.from({ length: k }, (_, i) => n - i).join(r` \times `);   // 12 × 11 × 10
const eq = (v, d = 3) => (Math.abs(v - Number(v.toFixed(d))) < 1e-9 ? '=' : r`\approx`);
const dec = (v, d = 3) => `$${fr(v, d)}$`;                            // un choix décimal
const pc = v => fr(v / 100, 2, true);                                 // 25 -> 0,25
const distincts = t => new Set(t).size === t.length;
const differents = (v, d = 4) => distincts(v.map(x => x.toFixed(d)));   // valeurs distinctes une fois arrondies (0,8 et 0,80 sont égales)
const tab = (tete, lignes) => `<table><tr>${tete.map(c => `<th>${c}</th>`).join('')}</tr>${lignes.map(l => `<tr>${l.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const croise = (L, C, [a, b, c, d]) => tab(['', C[0], C[1], 'Total'], [[L[0], a, b, a + b], [L[1], c, d, c + d], ['Total', a + c, b + d, a + b + c + d]]);
const ens = t => (t.length ? r`\{${t.join(', ')}\}` : r`\emptyset`);  // {2, 4, 6}
// Deux groupes de clients qui se chevauchent, pour les questions sur la formule de Poincaré.
const DUOS = [['A', 'F', "ont l'application mobile", 'ont la carte de fidélité', 'ont les deux'], ['L', 'M', 'ont acheté en ligne', 'ont acheté en magasin', 'ont fait les deux'], ['I', 'N', 'suivent la marque sur Instagram', 'sont abonnés à la newsletter', 'font les deux']];
const donnees = ([X, Y, vx, vy, vd], a, b, i) => `${a} % des clients ${vx} ($${X}$), ${b} % ${vy} ($${Y}$) et ${i} % ${vd}. On choisit un client au hasard.`;
const triple = () => { let a, b, i; do { a = 5 * entier(6, 13); b = 5 * entier(4, 11); i = 5 * entier(1, 6); } while (i >= Math.min(a, b) || a + b > 90 || a === b); return [a, b, i]; };
// Un test imparfait : a % de cas « positifs », détectés à x %, et y % de fausses alertes.
const TESTS = [
  ['S', 'A', (a, x, y) => `${a} % des courriels reçus sont des spams ($S$). Un filtre signale ($A$) ${x} % des spams et ${y} % des courriels normaux. On examine un courriel au hasard.`],
  ['D', 'T', (a, x, y) => `${a} % des pièces produites ont un défaut ($D$). Un contrôle automatique rejette ($T$) ${x} % des pièces qui ont un défaut et ${y} % des pièces sans défaut. On prend une pièce au hasard.`],
  ['R', 'A', (a, x, y) => `${a} % des demandes de crédit sont à risque ($R$). Un score déclenche une alerte ($A$) pour ${x} % des dossiers à risque et pour ${y} % des autres. On examine une demande au hasard.`],
];
const test = () => { const a = tirer([5, 10, 15, 20, 25, 30, 40]), x = tirer([80, 85, 90, 95]), y = tirer([5, 10, 15, 20]); return { t: tirer(TESTS), a, x, y, pA: (a * x + (100 - a) * y) / 10000 }; };
const FOURN = (p, t) => `Une entreprise s'approvisionne chez trois fournisseurs : $A_1$ livre ${p[0]} % des pièces avec ${t[0]} % de défauts, $A_2$ en livre ${p[1]} % avec ${t[1]} % de défauts, $A_3$ en livre ${p[2]} % avec ${t[2]} % de défauts. On prend une pièce au hasard ; $D$ = « elle est défectueuse ».`;
const fourn = () => { const p = tirer([[50, 30, 20], [60, 30, 10], [40, 35, 25], [45, 35, 20], [50, 25, 25]]), t = [entier(1, 8), entier(1, 8), entier(1, 8)]; return { p, t, pD: (p[0] * t[0] + p[1] * t[1] + p[2] * t[2]) / 10000 }; };

// Les énoncés des exercices du Lab et du cours, repris tels quels.
const LAB1 = r`On lance deux dés à six faces équilibrés, l'un rouge et l'autre bleu. $A$ = « la somme des deux résultats vaut 7 », $B$ = « au moins un des deux dés donne 6 ».`;
const LAB2 = r`Une enseigne a interrogé 200 clients. $L$ = « il a acheté en ligne », $M$ = « il a acheté en magasin ». Le diagramme du Lab indique : 70 clients dans $L$ seulement, 50 dans $L$ et $M$ à la fois, 60 dans $M$ seulement, 20 en dehors des deux. On choisit un client au hasard.`;
const LAB3 = r`Un carton contient 12 téléphones, dont 3 sont défectueux. On en prélève successivement 2 au hasard.`;
const LAB4 = r`Sur un site marchand, 60 % des paniers sont constitués sur téléphone ($T$), 30 % sur ordinateur ($O$) et 10 % sur tablette ($U$). Un panier est abandonné avant le paiement ($D$) dans 25 % des cas sur téléphone, 10 % sur ordinateur et 20 % sur tablette. On examine un panier au hasard.`;
const LAB5 = r`$R$ = « un client voit la publicité des réseaux sociaux », $V$ = « il voit celle de la télévision ». On admet que $P(R) = 0{,}4$, que $P(V) = 0{,}3$ et que $R$ et $V$ sont indépendants.`;
const LAB5N = r`Une entreprise mène $n$ campagnes. Chacune est vue par le client avec la probabilité 0,2, et les événements « il voit la campagne $i$ » sont mutuellement indépendants.`;
const EX1 = `Parmi 500 salariés, $T$ = « a demandé le télétravail » et $B$ = « a reçu une prime ».${croise(['$T$', r`$\overline{T}$`], ['$B$', r`$\overline{B}$`], [90, 60, 160, 190])}On choisit un salarié au hasard.`;
const EX2 = r`8 % des demandes de crédit sont « à risque » ($R$). Un score déclenche une alerte ($A$) pour 90 % des dossiers à risque et pour 10 % des autres. On examine une demande au hasard.`;
const EX3 = r`Une commande réussit si, et seulement si, ses trois étapes réussissent : paiement (probabilité 0,98), préparation (0,95) et livraison (0,90). Ces étapes sont mutuellement indépendantes.`;
const EX4 = r`On tire au sort un comité de 3 personnes parmi 4 commerciaux et 5 ingénieurs.`;
const T85 = croise(['Offre premium ($M$)', r`Offre standard ($\overline{M}$)`], ['Renouvelle ($R$)', r`Ne renouvelle pas ($\overline{R}$)`], [48, 12, 72, 68]);

/* ---------- Graphiques des questions d'interprétation (ajout du 4 décembre) ---------- */
// Arbre pondéré en colonnes : une colonne par branche du premier niveau, ses branches du second niveau en dessous.
const arbre = (titre, branches) => ({ type: 'schema', forme: 'colonnes', titre, items: branches.map(([nom, points]) => ({ nom, points })) });
// Tableau croisé 2 × 2 : cases dans l'ordre haut gauche, haut droite, bas gauche, bas droite.
const tableau2 = (titre, axes, cases) => ({ type: 'schema', forme: 'matrice', titre, axes, items: cases.map(([nom, detail]) => ({ nom, detail })) });
const ARBRE_PREMIUM = arbre("Offre choisie, puis renouvellement", [[r`$M$ (premium) : 0,25`, [r`$R$ : 0,75`, r`$\overline{R}$ : 0,25`]], [r`$\overline{M}$ (standard) : 0,75`, [r`$R$ : 0,5`, r`$\overline{R}$ : 0,5`]]]);
const ARBRE_CREDIT = arbre('Score de crédit du cours', [[r`$R$ (à risque) : 0,08`, [r`$A$ (alerte) : 0,9`, r`$\overline{A}$ : 0,1`]], [r`$\overline{R}$ : 0,92`, [r`$A$ : 0,1`, r`$\overline{A}$ : 0,9`]]]);
const TAB_SALARIES = tableau2('500 salariés', [r`colonnes : $B$, $\overline{B}$`, r`lignes : $T$, $\overline{T}$`],
  [[r`$T \cap B$ : 90`, '90 salariés ont demandé le télétravail et reçu une prime.'], [r`$T \cap \overline{B}$ : 60`, '60 salariés ont demandé le télétravail sans recevoir de prime.'],
    [r`$\overline{T} \cap B$ : 160`, '160 salariés ont reçu une prime sans demander le télétravail.'], [r`$\overline{T} \cap \overline{B}$ : 190`, '190 salariés n\'ont ni demandé le télétravail ni reçu de prime.']]);

export default {
  id: 'probas',
  nom: 'Probabilités',
  quoi: "Mesurer l'incertitude : conditionner, inverser avec Bayes, tester l'indépendance, dénombrer.",
  notions: [
    /* ------------------------------------------------------------------ */
    {
      id: 'univers', nom: 'Univers et événements',
      etapes: [
        { titre: 'Une expérience dont on ne connaît pas le résultat',
          texte: r`<p class="idee">Une <b>expérience aléatoire</b> est une expérience dont on ne peut pas prévoir le résultat avec certitude : lancer un dé, demander son avis à un client.</p>
            <p>L'ensemble de tous les résultats possibles s'appelle l'<b>univers</b> (ou ensemble fondamental). On le note $\Omega$ (« oméga »).</p>
            <div class="regle">$$\text{dé à six faces :}\quad \Omega = \{1, 2, 3, 4, 5, 6\}$$</div>
            <p>Un résultat se note $\omega$ (petit oméga). Écrire $\omega \in \Omega$ veut dire « $\omega$ est l'un des résultats possibles ».</p>`,
          visuel: false },
        { titre: "Exemple 8.1 : trois types d'univers",
          texte: r`<p>L'univers n'est pas toujours une petite liste. Le cours en distingue trois sortes.</p>
            <p class="note">Dans ce chapitre, $\Omega$ est presque toujours <b>fini</b> : c'est le cas simple, celui du partiel.</p>`,
          visuel: { type: 'schema', forme: 'colonnes', items: [
            { nom: 'Fini', points: [r`Avis d'un client`, r`$\Omega = \{\text{insatisfait, neutre, satisfait}\}$`, 'On peut écrire la liste complète.'] },
            { nom: 'Infini dénombrable', points: ['Nombre de commandes reçues en une journée', r`$\Omega = \mathbb{N}$`, 'Liste sans fin, mais on peut numéroter : 0, 1, 2…'] },
            { nom: 'Infini non dénombrable', points: ["Durée d'attente à un guichet, en minutes", r`$\Omega = [0\,;+\infty[$`, 'Tous les réels d\'un intervalle : impossible à numéroter.'] }] } },
        { titre: 'Un événement est une partie de Ω',
          texte: r`<p class="idee">Un <b>événement</b> est un ensemble de résultats, c'est-à-dire une partie $A$ de $\Omega$.</p>
            <p>Sur un dé, « obtenir un nombre pair » est l'événement $A = \{2, 4, 6\}$. Il est <b>réalisé</b> si le résultat $\omega$ du lancer est dans $A$ : on écrit $\omega \in A$.</p>
            <ul><li>Un <b>événement élémentaire</b> ne contient qu'un seul résultat : $\{\omega\}$, par exemple $\{5\}$.</li>
            <li>$\Omega$ tout entier est l'<b>événement certain</b> : il est toujours réalisé.</li>
            <li>$\emptyset$ (l'ensemble vide) est l'<b>événement impossible</b> : il n'est jamais réalisé.</li></ul>`,
          visuel: false },
        { titre: "Le choix de l'univers dépend de la question",
          texte: r`<p class="idee">On prend l'univers le plus simple possible, à condition qu'il permette d'écrire les événements qui nous intéressent.</p>
            <p>Pour un dé : $\Omega = \{1, \dots, 6\}$. Si seule la parité compte, on peut se contenter de $\Omega' = \{\text{pair}, \text{impair}\}$.</p>
            <div class="piege"><b>Piège.</b> Dans $\Omega' = \{\text{pair}, \text{impair}\}$, l'événement « obtenir au plus 2 » <b>ne peut pas être représenté</b> : 1 est impair, 2 est pair, on ne sait plus les distinguer des autres. Un univers trop pauvre empêche de répondre.</div>`,
          visuel: false },
        { titre: 'Le langage des événements',
          texte: r`<p>Les événements sont des ensembles : chaque symbole a sa traduction en français. C'est du vocabulaire de QCM.</p>
            ${tab(['Ensembles', 'Événements'], [
              [r`$\omega \in A$`, r`$A$ est réalisé par le résultat $\omega$`],
              [r`$A = B$`, r`$A$ et $B$ sont identiques`],
              [r`$A \subset B$`, r`$A$ implique $B$`],
              [r`$A \cup B$`, r`<b>au moins un</b> des deux est réalisé ($A$ « ou » $B$)`],
              [r`$A \cap B$`, r`<b>les deux</b> sont réalisés ($A$ « et » $B$)`],
              [r`$A \cap B = \emptyset$`, r`$A$ et $B$ sont <b>incompatibles</b>`],
              [r`$\overline{A}$`, r`$A$ n'est pas réalisé (événement <b>contraire</b>)`],
            ])}
            <p class="note">$\overline{A} = \Omega \setminus A$ est le <b>complémentaire</b> de $A$ : tout ce qui est dans $\Omega$ sans être dans $A$. On le note aussi $A^{c}$.</p>`,
          visuel: false },
        { titre: 'Exemple résolu : ou, et, contraire sur un dé',
          texte: r`<p>On lance un dé. $A$ = « résultat pair » et $B$ = « résultat strictement supérieur à 3 ».</p>`,
          lignes: [
            [r`On écrit les deux événements comme des ensembles.`, r`A = \{2, 4, 6\} \qquad B = \{4, 5, 6\}`],
            [r`« $A$ ou $B$ » : on réunit tout ce qui est dans l'un ou dans l'autre (ou dans les deux).`, r`A \cup B = \{2, 4, 5, 6\}`],
            [r`« $A$ et $B$ » : on ne garde que ce qui est dans les deux à la fois.`, r`A \cap B = \{4, 6\}`],
            [r`Le contraire de $A$ : tout ce qui n'est pas dans $A$.`, r`\overline{A} = \{1, 3, 5\}`],
          ],
          visuel: false },
        { titre: 'Incompatibles ne veut pas dire contraires',
          texte: r`<p class="idee">$A$ et $B$ sont <b>incompatibles</b> s'ils ne peuvent pas se réaliser en même temps : $A \cap B = \emptyset$.</p>
            <p>Sur un dé, $\{1\}$ et $\{2, 4, 6\}$ sont incompatibles : aucun résultat n'est à la fois 1 et pair.</p>
            <div class="piege"><b>Piège.</b> Deux événements <b>contraires</b> sont incompatibles, mais l'inverse est faux. Pour être contraires, il faut en plus qu'à eux deux ils couvrent tout $\Omega$.
            <ul><li>$\{2, 4, 6\}$ et $\{1, 3, 5\}$ : incompatibles <b>et</b> contraires.</li>
            <li>$\{1\}$ et $\{2, 4, 6\}$ : incompatibles, mais pas contraires (le 3 et le 5 ne sont dans aucun des deux).</li></ul></div>`,
          visuel: false },
        { titre: 'Les formules de De Morgan',
          texte: r`<p class="idee">Prendre le contraire échange « ou » et « et ».</p>
            <div class="regle">$$\overline{A \cup B} = \overline{A} \cap \overline{B} \qquad \overline{A \cap B} = \overline{A} \cup \overline{B}$$</div>
            <ul><li>Le contraire de « au moins un des deux » est « <b>aucun</b> des deux » (ni $A$ ni $B$).</li>
            <li>Le contraire de « les deux » est « <b>au moins un des deux n'est pas réalisé</b> ».</li></ul>
            <p>Exemple : un client a l'application ($A$) ou la carte de fidélité ($F$). Le contraire de « il a l'application ou la carte » est « il n'a ni l'application ni la carte » : $\overline{A} \cap \overline{F}$.</p>`,
          visuel: false },
        { titre: 'À toi',
          question: { enonce: r`On sait que $A \cup B$ est réalisé, mais pas $A \cap B$. Que peut-on en conclure ?`, choix: [r`exactement un des deux événements $A$, $B$ est réalisé`, r`aucun des deux n'est réalisé`, r`$A$ est réalisé, mais pas $B$`], bonne: 0,
            pourquoi: [r`$A \cup B$ : au moins un des deux est réalisé. Pas $A \cap B$ : ils ne le sont pas tous les deux. Il en reste donc exactement un, sans savoir lequel.`,
              r`« Aucun des deux » est le contraire de $A \cup B$. Or $A \cup B$ est réalisé : au moins un des deux l'est.`,
              r`C'est possible, mais rien ne permet de dire lequel : $B$ seul (sans $A$) convient aussi.`] },
          visuel: false },
      ],
      formules: [
        { tex: r`\overline{A \cup B} = \overline{A} \cap \overline{B} \qquad \overline{A \cap B} = \overline{A} \cup \overline{B}`, quand: 'Formules de De Morgan : le contraire de « au moins un » est « aucun ».', mots: 'de morgan contraire complémentaire aucun ou et' },
        { tex: r`A \cap B = \emptyset`, quand: 'A et B sont incompatibles : ils ne peuvent pas se réaliser en même temps.', mots: 'incompatibles intersection vide' },
        { tex: r`A \cup B : \text{au moins un} \qquad A \cap B : \text{les deux} \qquad \overline{A} : \text{contraire}`, quand: 'Traduire une phrase en événements.', mots: 'union intersection langage événements vocabulaire' },
      ],
      cartes: [
        { recto: r`Qu'est-ce que l'univers $\Omega$ ?`, verso: r`L'ensemble de tous les résultats possibles d'une expérience aléatoire.` },
        { recto: r`Qu'est-ce qu'un événement ?`, verso: r`Une partie $A$ de $\Omega$. Il est réalisé si le résultat $\omega$ est dans $A$.` },
        { recto: r`Que signifie « $A$ et $B$ sont incompatibles » ?`, verso: r`$A \cap B = \emptyset$ : ils ne peuvent pas être réalisés en même temps.` },
        { recto: r`$\overline{A \cup B} = \;?$`, verso: r`$\overline{A} \cap \overline{B}$ : le contraire de « au moins un » est « aucun ».` },
        { recto: r`Comment se lit $A \subset B$ ?`, verso: r`$A$ implique $B$ : si $A$ est réalisé, $B$ l'est aussi.` },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'probabilite', nom: 'Probabilité : définition et propriétés',
      etapes: [
        { titre: 'Une probabilité est un nombre entre 0 et 1',
          texte: r`<p class="idee">Une probabilité mesure, par un nombre entre 0 et 1, le degré de certitude qu'un événement se réalise. 0 : impossible. 1 : certain.</p>
            <p>La définition du cours (Définition 8.2) tient en deux règles. Une probabilité sur un univers fini $\Omega$ associe à chaque événement $A$ un nombre $P(A)$ de $[0\,;1]$ tel que :</p>
            <div class="regle">$$\text{(i)}\;\; P(\Omega) = 1 \qquad\qquad \text{(ii)}\;\; A, B \text{ incompatibles} \;\Rightarrow\; P(A \cup B) = P(A) + P(B)$$</div>
            <p>La règle (ii) s'appelle l'<b>additivité</b>. Tout le reste du chapitre se déduit de ces deux règles.</p>
            <p class="note">Une probabilité est une <b>application</b> : à chaque événement, elle associe un nombre.</p>` },
        { titre: "L'additivité, sur un dé équilibré",
          texte: r`<p>Chaque face a la probabilité $\tfrac16$. Les événements $\{1\}$ et $\{2\}$ sont incompatibles (on ne peut pas obtenir 1 et 2 à la fois), donc on additionne.</p>
            <div class="regle">$$P(\{1, 2\}) = \dfrac{1}{6} + \dfrac{1}{6} = \dfrac{1}{3}$$</div>
            <p>En répétant la règle, on peut additionner autant d'événements qu'on veut, à condition qu'ils soient <b>deux à deux incompatibles</b> :</p>
            <div class="regle">$$P(A_1 \cup \cdots \cup A_n) = P(A_1) + \cdots + P(A_n)$$</div>
            <div class="piege"><b>Piège.</b> On n'additionne les probabilités que si les événements sont incompatibles. Sinon, la partie commune serait comptée deux fois.</div>` },
        { titre: 'Les quatre propriétés (Proposition 8.1)',
          texte: r`<p>Pour tous événements $A$ et $B$ :</p>
            <div class="regle">$$P(\emptyset) = 0 \qquad\qquad P(\overline{A}) = 1 - P(A)$$ $$A \subset B \;\Rightarrow\; P(A) \le P(B)$$ $$P(A \cup B) = P(A) + P(B) - P(A \cap B)$$</div>
            <ul><li>Le contraire : ce qui manque pour arriver à 1. Si $P(A) = 0{,}7$, alors $P(\overline{A}) = 0{,}3$.</li>
            <li>Si $A$ implique $B$, alors $A$ est au plus aussi probable que $B$.</li>
            <li>La dernière ligne est la <b>formule de Poincaré</b> : c'est la plus utilisée.</li></ul>` },
        { titre: "La formule de Poincaré : pourquoi on retire l'intersection",
          texte: r`<p class="idee">Dans $P(A) + P(B)$, les résultats qui sont à la fois dans $A$ et dans $B$ sont comptés <b>deux fois</b>. On les retire une fois.</p>
            <div class="regle">$$P(A \cup B) = P(A) + P(B) - P(A \cap B)$$</div>
            <p>Exemple 8.2 du cours : 60 % des clients ont l'application mobile ($A$), 45 % la carte de fidélité ($F$) et 25 % les deux. Clique sur chaque zone pour voir comment les 100 % se répartissent.</p>`,
          visuel: { type: 'schema', titre: 'Exemple 8.2 : les quatre zones', items: [
            { nom: r`L'application seulement : 0,35`, detail: r`$P(A) - P(A \cap F) = 0{,}60 - 0{,}25 = 0{,}35$. Ce sont les clients de $A$ qui n'ont pas la carte.` },
            { nom: r`Les deux : 0,25`, detail: r`$P(A \cap F) = 0{,}25$. Cette zone est dans $A$ <b>et</b> dans $F$ : en faisant $0{,}60 + 0{,}45$ on la compte deux fois.` },
            { nom: r`La carte seulement : 0,20`, detail: r`$P(F) - P(A \cap F) = 0{,}45 - 0{,}25 = 0{,}20$.` },
            { nom: r`Aucun des deux : 0,20`, detail: r`Ce qui reste : $1 - (0{,}35 + 0{,}25 + 0{,}20) = 1 - 0{,}80 = 0{,}20$.` }] } },
        { titre: 'Exemple 8.2 : au moins un, aucun',
          texte: r`<p>60 % des clients ont l'application ($A$), 45 % la carte ($F$), 25 % les deux. On choisit un client au hasard.</p>`,
          lignes: [
            [r`« Au moins l'un des deux », c'est la réunion $A \cup F$. On applique la formule de Poincaré.`, r`P(A \cup F) = 0{,}60 + 0{,}45 - 0{,}25 = 0{,}80`],
            [r`« Aucun des deux », c'est $\overline{A} \cap \overline{F}$. D'après De Morgan, c'est le contraire de $A \cup F$.`, r`\overline{A} \cap \overline{F} = \overline{A \cup F}`],
            [r`Probabilité du contraire : 1 moins la probabilité.`, r`P(\overline{A} \cap \overline{F}) = 1 - 0{,}80 = 0{,}20`],
          ],
          visuel: false },
        { titre: "Cas particulier et inégalité de Boole",
          texte: r`<p>Si $A$ et $B$ sont <b>incompatibles</b>, alors $P(A \cap B) = P(\emptyset) = 0$ et la formule de Poincaré redonne l'additivité : $P(A \cup B) = P(A) + P(B)$.</p>
            <p>Dans tous les cas, comme on retire quelque chose de positif ou nul, la réunion ne dépasse jamais la somme. Pour $n$ événements quelconques, c'est l'<b>inégalité de Boole</b> :</p>
            <div class="regle">$$P(A_1 \cup \cdots \cup A_n) \le P(A_1) + \cdots + P(A_n)$$</div>
            <p class="note">Vérification sur l'exemple 8.2 : $P(A \cup F) = 0{,}80$ est bien inférieur à $0{,}60 + 0{,}45 = 1{,}05$. D'ailleurs 1,05 ne peut pas être une probabilité : elle dépasse 1.</p>`,
          visuel: false },
        { titre: 'À toi',
          question: { enonce: r`$P(A) = 0{,}5$, $P(B) = 0{,}4$ et $P(A \cup B) = 0{,}75$. Alors $P(A \cap B)$ vaut :`, choix: ['$0{,}15$', '$0{,}2$', '$0{,}25$'], bonne: 0,
            pourquoi: [r`Formule de Poincaré à l'envers : $P(A \cap B) = 0{,}5 + 0{,}4 - 0{,}75 = 0{,}15$.`,
              r`$0{,}5 \times 0{,}4 = 0{,}2$ suppose $A$ et $B$ <b>indépendants</b>, ce que l'énoncé ne dit pas. Il faut passer par Poincaré.`,
              r`$1 - 0{,}75 = 0{,}25$ est la probabilité qu'<b>aucun</b> des deux ne soit réalisé, pas celle que les deux le soient.`] },
          visuel: false },
      ],
      formules: [
        { tex: r`P(\overline{A}) = 1 - P(A)`, quand: "Probabilité de l'événement contraire.", mots: 'contraire complémentaire' },
        { tex: r`P(A \cup B) = P(A) + P(B) - P(A \cap B)`, quand: 'Formule de Poincaré : probabilité de « au moins un des deux ».', mots: 'poincaré réunion union ou au moins un' },
        { tex: r`P(A \cup B) = P(A) + P(B) \quad \text{si } A \cap B = \emptyset`, quand: 'Additivité : seulement pour des événements incompatibles.', mots: 'additivité incompatibles somme' },
        { tex: r`P(A_1 \cup \cdots \cup A_n) \le P(A_1) + \cdots + P(A_n)`, quand: 'Inégalité de Boole, pour des événements quelconques.', mots: 'boole inégalité réunion' },
      ],
      cartes: [
        { recto: r`Les deux règles qui définissent une probabilité ?`, verso: r`$P(\Omega) = 1$, et $P(A \cup B) = P(A) + P(B)$ si $A$ et $B$ sont incompatibles (additivité).` },
        { recto: r`$P(\overline{A}) = \;?$`, verso: r`$1 - P(A)$` },
        { recto: r`Formule de Poincaré ?`, verso: r`$P(A \cup B) = P(A) + P(B) - P(A \cap B)$` },
        { recto: r`Si $A \subset B$, que peut-on dire de $P(A)$ et $P(B)$ ?`, verso: r`$P(A) \le P(B)$` },
        { recto: r`Quand a-t-on $P(A \cup B) = P(A) + P(B)$ ?`, verso: r`Quand $A$ et $B$ sont incompatibles ($A \cap B = \emptyset$).` },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'equiprobabilite', nom: 'Équiprobabilité',
      etapes: [
        { titre: 'Univers fini : une probabilité par résultat',
          texte: r`<p class="idee">Sur un univers fini $\Omega = \{\omega_1, \dots, \omega_n\}$, il suffit de donner la probabilité $p_i$ de chaque résultat. Seule contrainte : des nombres $p_i \ge 0$ dont la <b>somme vaut 1</b> (Proposition 8.2).</p>
            <div class="regle">$$P(A) = \sum_{\omega_i \in A} p_i$$</div>
            <p>En clair : la probabilité d'un événement est la somme des probabilités des résultats qui le composent.</p>
            <p>Exemple : un client est insatisfait avec la probabilité 0,1, neutre avec 0,3, satisfait avec 0,6 (total : 1). Alors la probabilité qu'il ne soit pas insatisfait vaut $0{,}3 + 0{,}6 = 0{,}9$.</p>` },
        { titre: 'Équiprobabilité : cas favorables sur cas possibles',
          texte: r`<p class="idee">Quand tous les résultats ont la <b>même</b> probabilité ($p_i = \tfrac{1}{n}$), on dit qu'il y a <b>équiprobabilité</b>. Calculer une probabilité revient alors à compter.</p>
            <div class="regle">$$P(A) = \dfrac{\text{card}\,A}{\text{card}\,\Omega} = \dfrac{\text{nombre de cas favorables}}{\text{nombre de cas possibles}}$$</div>
            <p>$\text{card}\,A$ est le nombre d'éléments de $A$. Sur un dé équilibré, $A = \{2, 4, 6\}$ donne $P(A) = \dfrac{3}{6} = \dfrac{1}{2}$.</p>` },
        { titre: 'Exemple 8.3 : deux pièces équilibrées',
          texte: r`<p>On lance deux pièces (P : pile, F : face). Quelle est la probabilité d'obtenir un pile et une face ?</p>`,
          lignes: [
            [r`Premier réflexe : trois résultats, « deux piles », « un pile et une face », « deux faces ». Cet univers <b>n'est pas équiprobable</b> : « un pile et une face » s'obtient de deux façons.`, r`\{PP, PF, FF\} \;:\; \text{pas équiprobable}`],
            [r`On distingue les deux pièces. PF (pile puis face) et FP (face puis pile) sont deux résultats différents. Cet univers-là est équiprobable.`, r`\Omega = \{PP, PF, FP, FF\} \qquad \text{card}\,\Omega = 4`],
            [r`On compte les cas favorables : PF et FP.`, r`P(\{PF, FP\}) = \dfrac{2}{4} = \dfrac{1}{2}`],
            [r`Avec le mauvais univers on aurait répondu $\tfrac13$ : c'est faux.`, ''],
          ] },
        { titre: 'Le piège de la loterie',
          texte: r`<div class="piege"><b>Piège.</b> La formule $\dfrac{\text{card}\,A}{\text{card}\,\Omega}$ ne vaut <b>qu'en cas d'équiprobabilité</b>. Une loterie a deux issues, « gagner » ou « perdre », mais on n'a pas une chance sur deux de gagner.</div>
            <p>Avant de compter, pose-toi toujours la question : les résultats de mon univers ont-ils bien tous la même probabilité ?</p>
            <p class="note">L'expression « <b>au hasard</b> » dans un énoncé sous-entend l'équiprobabilité : « on choisit un client au hasard » signifie que chaque client a la même probabilité d'être choisi. Calculer revient alors à <b>dénombrer</b>.</p>` },
        { titre: 'Exemple résolu : la somme de deux dés (Lab 8)',
          texte: r`<p>On lance deux dés équilibrés, un rouge et un bleu. Quelle est la probabilité que la somme vaille 7 ?</p>
            <p class="note">Fais glisser le point : chaque somme n'a pas le même nombre de façons d'être obtenue.</p>`,
          lignes: [
            [r`Univers équiprobable : les couples (rouge, bleu). Il y a 6 choix pour le rouge et 6 pour le bleu.`, r`\text{card}\,\Omega = 6 \times 6 = 36`],
            [r`Cas favorables : les couples dont la somme fait 7.`, r`(1,6),\,(2,5),\,(3,4),\,(4,3),\,(5,2),\,(6,1)`],
            [r`On fait le quotient.`, r`P(\text{somme} = 7) = \dfrac{6}{36} = \dfrac{1}{6}`],
            [r`L'univers des sommes $\Omega' = \{2, 3, \dots, 12\}$ n'est pas équiprobable : la somme 2 ne s'obtient que par $(1,1)$, soit $\tfrac{1}{36}$, contre $\tfrac{6}{36}$ pour la somme 7. Répondre $\tfrac{1}{11}$ serait faux.`, ''],
          ],
          visuel: { type: 'suite', n: [2, 12], y: [0, .2], choisi: 7, axes: ['somme', 'probabilité'], u: k => (6 - Math.abs(k - 7)) / 36,
            lecture: ({ n, u }) => r`$P(\text{somme} = ${n}) = \dfrac{${6 - Math.abs(n - 7)}}{36} \approx ${fr(u, 3, true)}$<small>${6 - Math.abs(n - 7)} couple${6 - Math.abs(n - 7) > 1 ? 's' : ''} sur 36 donne${6 - Math.abs(n - 7) > 1 ? 'nt' : ''} cette somme</small>` } },
        { titre: 'À toi',
          question: { enonce: r`Un univers a deux issues : « le client achète » et « le client n'achète pas ». La probabilité que le client achète :`, choix: [r`ne peut pas se déduire du nombre d'issues`, r`vaut $\dfrac{1}{2}$, car il y a deux issues`, r`vaut $1$, car l'une des deux issues se réalise forcément`], bonne: 0,
            pourquoi: [r`Rien ne dit que les deux issues sont équiprobables. La formule « cas favorables sur cas possibles » ne s'applique qu'en cas d'équiprobabilité.`,
              r`C'est le piège de la loterie : deux issues ne veut pas dire une chance sur deux. Il faudrait que les deux issues soient équiprobables.`,
              r`C'est $P(\Omega)$ qui vaut 1 : l'une des deux issues se réalise forcément. Mais la probabilité de l'issue « achète » seule n'est pas connue.`] },
          visuel: false },
      ],
      formules: [
        { tex: r`P(A) = \dfrac{\text{card}\,A}{\text{card}\,\Omega}`, quand: "Uniquement en cas d'équiprobabilité sur un univers fini (« au hasard ») : cas favorables sur cas possibles.", mots: 'équiprobabilité cardinal cas favorables possibles au hasard' },
        { tex: r`P(A) = \sum_{\omega_i \in A} p_i \qquad p_i \ge 0,\;\; \sum p_i = 1`, quand: 'Univers fini quelconque : on additionne les probabilités des résultats de A.', mots: 'univers fini somme résultats' },
      ],
      cartes: [
        { recto: r`Quand a-t-on le droit d'écrire $P(A) = \dfrac{\text{card}\,A}{\text{card}\,\Omega}$ ?`, verso: r`Seulement en cas d'équiprobabilité sur un univers fini.` },
        { recto: r`Que sous-entend « au hasard » dans un énoncé ?`, verso: r`L'équiprobabilité : chaque résultat a la même probabilité.` },
        { recto: r`Deux pièces : pourquoi $\{PP, PF, FF\}$ n'est-il pas équiprobable ?`, verso: r`« Un pile et une face » s'obtient de deux façons (PF et FP). Sa probabilité est $\tfrac12$, pas $\tfrac13$.` },
        { recto: r`Deux dés : $\text{card}\,\Omega = \;?$`, verso: r`$6 \times 6 = 36$ couples équiprobables.` },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'conditionnelle', nom: 'Probabilité conditionnelle',
      etapes: [
        { titre: 'Une information change la probabilité',
          texte: r`<p class="idee">Savoir que l'événement $B$ est réalisé modifie l'information : les seuls résultats encore possibles sont ceux de $B$. $B$ devient le <b>nouvel univers</b>.</p>
            <p>La <b>probabilité de $A$ sachant $B$</b> mesure la part de $B$ qui est aussi dans $A$ (Définition 8.3). Il faut $P(B) > 0$.</p>
            <div class="regle">$$P(A \mid B) = \dfrac{P(A \cap B)}{P(B)}$$</div>
            <p>En haut : ce qui est à la fois dans $A$ et dans $B$. En bas : l'événement que l'on <b>sait</b> réalisé, celui qui est écrit après la barre.</p>`,
          visuel: false },
        { titre: 'Exemple 8.4 : le dé',
          texte: r`<p>Dé équilibré. $A$ = « résultat pair », $B$ = « résultat strictement supérieur à 3 ». On sait que $B$ est réalisé : quelle est la probabilité de $A$ ?</p>`,
          lignes: [
            [r`Sans information, trois faces paires sur six.`, r`P(A) = \dfrac{3}{6} = \dfrac{1}{2}`],
            [r`On sait que $B$ est réalisé : le résultat est 4, 5 ou 6. C'est le nouvel univers.`, r`B = \{4, 5, 6\}`],
            [r`Dans ce nouvel univers, les résultats pairs sont 4 et 6.`, r`A \cap B = \{4, 6\}`],
            [r`On applique la définition.`, r`P(A \mid B) = \dfrac{P(\{4, 6\})}{P(\{4, 5, 6\})} = \dfrac{2/6}{3/6} = \dfrac{2}{3}`],
            [r`L'information « plus grand que 3 » a fait passer la probabilité d'un résultat pair de $\tfrac12$ à $\tfrac23$.`, ''],
          ],
          visuel: false },
        { titre: 'P( · | B) est une vraie probabilité',
          texte: r`<p class="idee">Une fois $B$ fixé, $A \mapsto P(A \mid B)$ obéit à toutes les règles d'une probabilité (Proposition 8.3). En particulier :</p>
            <div class="regle">$$P(\overline{A} \mid B) = 1 - P(A \mid B)$$</div>
            <p>Si 80 % des clients premium renouvellent, alors 20 % des clients premium ne renouvellent pas.</p>
            <div class="piege"><b>Piège.</b> Le contraire se prend sur l'événement <b>avant</b> la barre, jamais sur la condition. En général, $P(A \mid \overline{B})$ n'est <b>pas</b> $1 - P(A \mid B)$ : ce sont deux univers différents.</div>`,
          visuel: false },
        { titre: 'Exemple 8.5 : lire un tableau croisé',
          texte: r`<p>200 clients, classés selon leur offre et selon qu'ils renouvellent ou non. On choisit un client au hasard.</p>
            ${T85}
            <p>Les probabilités « simples » se lisent dans les <b>totaux</b>, divisés par 200 :</p>
            <div class="regle">$$P(R) = \dfrac{120}{200} = 0{,}60 \qquad P(M) = \dfrac{60}{200} = 0{,}30 \qquad P(M \cap R) = \dfrac{48}{200} = 0{,}24$$</div>
            <p class="note">Une case intérieure du tableau correspond toujours à une <b>intersection</b> : 48 clients sont premium <b>et</b> renouvellent.</p>`,
          visuel: false },
        { titre: 'Exemple 8.5 : les deux conditionnelles',
          texte: r`${T85}`,
          lignes: [
            [r`$P(R \mid M)$ : on sait que le client est premium. On se restreint à la <b>ligne</b> $M$ (60 clients), et on y cherche ceux qui renouvellent (48).`, r`P(R \mid M) = \dfrac{48/200}{60/200} = \dfrac{48}{60} = 0{,}80`],
            [r`$P(M \mid R)$ : on sait que le client renouvelle. On se restreint à la <b>colonne</b> $R$ (120 clients), et on y cherche les premium (48).`, r`P(M \mid R) = \dfrac{48}{120} = 0{,}40`],
            [r`Même numérateur (48), mais pas le même dénominateur : on divise par l'effectif de l'événement <b>connu</b>.`, ''],
          ],
          visuel: false },
        { titre: 'Ne confonds pas P(R | M) et P(M | R)',
          texte: r`<div class="piege"><b>Piège.</b> $P(R \mid M)$ et $P(M \mid R)$ ne répondent pas à la même question et n'ont, en général, pas la même valeur : ici 0,80 contre 0,40.</div>
            <p>Pour ne pas te tromper, repère dans la phrase le groupe <b>dans lequel on se place</b> : c'est lui qui va après la barre, et c'est son effectif qui va au dénominateur.</p>`,
          visuel: { type: 'schema', forme: 'colonnes', items: [
            { nom: r`$P(R \mid M) = 0{,}80$`, points: ['On se place <b>parmi les clients premium</b>.', 'Part des clients premium qui renouvellent.', r`$\dfrac{48}{60}$ : on divise par le total de la ligne $M$.`] },
            { nom: r`$P(M \mid R) = 0{,}40$`, points: ['On se place <b>parmi ceux qui renouvellent</b>.', 'Part des clients premium parmi ceux qui renouvellent.', r`$\dfrac{48}{120}$ : on divise par le total de la colonne $R$.`] }] } },
        { titre: 'La formule des probabilités composées',
          texte: r`<p class="idee">En multipliant la définition par $P(B)$, on obtient la probabilité de « $A$ et $B$ » (si $P(A) > 0$ et $P(B) > 0$).</p>
            <div class="regle">$$P(A \cap B) = P(B)\,P(A \mid B) = P(A)\,P(B \mid A)$$</div>
            <p>On avance étape par étape : la probabilité du premier événement, fois celle du second <b>sachant</b> le premier. Avec plus de deux événements (Proposition 8.4) :</p>
            <div class="regle">$$P(A_1 \cap A_2 \cap A_3) = P(A_1)\,P(A_2 \mid A_1)\,P(A_3 \mid A_1 \cap A_2)$$</div>
            <p class="note">C'est la formule des tirages successifs <b>sans remise</b> : après chaque tirage, la composition du lot a changé.</p>`,
          visuel: false },
        { titre: 'Exemple 8.6 : contrôle qualité sans remise',
          texte: r`<p>Un lot de 20 articles en contient 4 défectueux, donc 16 conformes. On en prélève 3 au hasard, sans remise. $C_i$ = « le $i$-ième article est conforme ».</p>`,
          lignes: [
            [r`Premier tirage : 16 conformes sur 20 articles.`, r`P(C_1) = \dfrac{16}{20}`],
            [r`Deuxième tirage, <b>sachant</b> que le premier était conforme : il reste 15 conformes sur 19 articles.`, r`P(C_2 \mid C_1) = \dfrac{15}{19}`],
            [r`Troisième tirage, sachant que les deux premiers étaient conformes : 14 conformes sur 18.`, r`P(C_3 \mid C_1 \cap C_2) = \dfrac{14}{18}`],
            [r`Probabilités composées : on multiplie.`, r`P(C_1 \cap C_2 \cap C_3) = \dfrac{16}{20} \times \dfrac{15}{19} \times \dfrac{14}{18} = \dfrac{28}{57} \approx 0{,}491`],
            [r`Si le lot n'est accepté que lorsque les trois articles sont conformes, il l'est un peu moins d'une fois sur deux.`, ''],
          ],
          visuel: false },
        { titre: 'À toi',
          question: { enonce: r`Dans l'exemple 8.5, 48 clients sont premium et renouvellent, 60 sont premium, 120 renouvellent (sur 200). La part des clients premium <b>parmi ceux qui renouvellent</b> est :`, choix: [r`$P(M \mid R) = \dfrac{48}{120} = 0{,}40$`, r`$P(R \mid M) = \dfrac{48}{60} = 0{,}80$`, r`$P(M \cap R) = \dfrac{48}{200} = 0{,}24$`], bonne: 0,
            pourquoi: [r`On se place parmi ceux qui renouvellent : c'est $R$ qui est connu, on divise par 120.`,
              r`0,80 est la part des clients premium qui renouvellent : on se placerait parmi les premium. Ici on se place parmi ceux qui renouvellent, donc on divise par 120.`,
              r`0,24 est la probabilité d'être premium <b>et</b> de renouveler, parmi les 200 clients. « Parmi ceux qui renouvellent » restreint l'univers à 120 clients.`] },
          visuel: false },
      ],
      formules: [
        { tex: r`P(A \mid B) = \dfrac{P(A \cap B)}{P(B)} \qquad (P(B) > 0)`, quand: 'Probabilité de A sachant B : B devient le nouvel univers.', mots: 'conditionnelle sachant' },
        { tex: r`P(A \cap B) = P(B)\,P(A \mid B) = P(A)\,P(B \mid A)`, quand: 'Probabilités composées (si P(A) > 0 et P(B) > 0) : probabilité de « A et B », tirages sans remise.', mots: 'composées intersection et sans remise produit' },
        { tex: r`P(\overline{A} \mid B) = 1 - P(A \mid B)`, quand: 'Contraire dans une probabilité conditionnelle : on garde la même condition B.', mots: 'contraire conditionnelle' },
        { tex: r`P(A_1 \cap A_2 \cap A_3) = P(A_1)\,P(A_2 \mid A_1)\,P(A_3 \mid A_1 \cap A_2)`, quand: 'Probabilités composées pour trois événements successifs.', mots: 'composées trois tirages successifs' },
      ],
      cartes: [
        { recto: r`$P(A \mid B) = \;?$`, verso: r`$\dfrac{P(A \cap B)}{P(B)}$, avec $P(B) > 0$.` },
        { recto: r`Formule des probabilités composées ?`, verso: r`$P(A \cap B) = P(B)\,P(A \mid B) = P(A)\,P(B \mid A)$` },
        { recto: r`$P(\overline{A} \mid B) = \;?$`, verso: r`$1 - P(A \mid B)$ : même condition $B$.` },
        { recto: r`Différence entre $P(R \mid M)$ et $P(M \mid R)$ ?`, verso: r`$P(R \mid M)$ : parmi les $M$, la part des $R$. $P(M \mid R)$ : parmi les $R$, la part des $M$. On divise par l'effectif de l'événement connu.` },
        { recto: r`Tirage sans remise : que devient la deuxième fraction ?`, verso: r`Le dénominateur baisse de 1 : il reste un article de moins dans le lot. Le numérateur baisse de 1 aussi si l'article déjà tiré était du type que l'on compte (un conforme en moins).` },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'bayes', nom: 'Probabilités totales et Bayes',
      etapes: [
        { titre: "Un système complet d'événements",
          texte: r`<p class="idee">Des événements $A_1, \dots, A_n$ forment un <b>système complet</b> s'ils découpent $\Omega$ en morceaux sans chevauchement et sans trou (Définition 8.4).</p>
            <ul><li>Ils sont <b>deux à deux incompatibles</b> : jamais deux à la fois.</li>
            <li>Leur <b>réunion est $\Omega$</b> : il y en a toujours un qui est réalisé.</li></ul>
            <p>On dit aussi qu'ils forment une <b>partition</b> de $\Omega$. Le cours les suppose de probabilités strictement positives ($P(A_i) > 0$). Leurs probabilités ont alors pour somme 1 :</p>
            <div class="regle">$$\sum_{i=1}^{n} P(A_i) = 1$$</div>
            <p>Deux exemples : $\{A, \overline{A}\}$ est toujours un système complet. Trois fournisseurs qui livrent 50 %, 30 % et 20 % des pièces en forment un aussi : chaque pièce vient d'un fournisseur et d'un seul.</p>` },
        { titre: 'La formule des probabilités totales',
          texte: r`<p class="idee">Pour calculer $P(B)$, on découpe $B$ selon les différents cas $A_i$, puis on additionne.</p>
            <div class="regle">$$P(B) = \sum_{i=1}^{n} P(A_i \cap B) = \sum_{i=1}^{n} P(A_i)\,P(B \mid A_i)$$</div>
            <p>Elle exige que $A_1, \dots, A_n$ forment un <b>système complet</b> (Proposition 8.5). Le cas le plus fréquent est le système $\{A, \overline{A}\}$ :</p>
            <div class="regle">$$P(B) = P(A)\,P(B \mid A) + P(\overline{A})\,P(B \mid \overline{A})$$</div>
            <p>Chaque terme est une probabilité composée : « être dans le cas $A_i$ » fois « avoir $B$ sachant ce cas ».</p>` },
        { titre: "Exemple 8.7 : l'arbre pondéré",
          texte: r`<p>Une entreprise s'approvisionne chez trois fournisseurs. On prend une pièce au hasard : $A_i$ = « elle vient du fournisseur $i$ », $D$ = « elle est défectueuse ».</p>
            ${tab(['Fournisseur', 'Part des pièces', 'Taux de défauts', 'Pièces sans défaut'], [
              ['$A_1$', '$P(A_1) = 0{,}50$', r`$P(D \mid A_1) = 0{,}02$`, r`$P(\overline{D} \mid A_1) = 0{,}98$`],
              ['$A_2$', '$P(A_2) = 0{,}30$', r`$P(D \mid A_2) = 0{,}03$`, r`$P(\overline{D} \mid A_2) = 0{,}97$`],
              ['$A_3$', '$P(A_3) = 0{,}20$', r`$P(D \mid A_3) = 0{,}05$`, r`$P(\overline{D} \mid A_3) = 0{,}95$`],
            ])}
            <p>Sur un <b>arbre pondéré</b>, chaque ligne du tableau est une branche qui se divise en deux ($D$ ou $\overline{D}$). Deux règles :</p>
            <ul><li>on <b>multiplie</b> le long d'un chemin ;</li><li>on <b>additionne</b> les chemins qui mènent au même événement.</li></ul>
            <p class="note">Les probabilités des branches qui partent d'un même point ont toujours pour somme 1 : $0{,}02 + 0{,}98 = 1$.</p>`,
          visuel: { type: 'schema', titre: 'Les chemins qui mènent à D', items: [
            { nom: r`$A_1$ puis $D$ : $0{,}50 \times 0{,}02 = 0{,}010$`, detail: r`$P(A_1 \cap D) = P(A_1)\,P(D \mid A_1)$ : on multiplie le long du chemin.` },
            { nom: r`$A_2$ puis $D$ : $0{,}30 \times 0{,}03 = 0{,}009$`, detail: r`$P(A_2 \cap D) = P(A_2)\,P(D \mid A_2)$.` },
            { nom: r`$A_3$ puis $D$ : $0{,}20 \times 0{,}05 = 0{,}010$`, detail: r`$P(A_3 \cap D) = P(A_3)\,P(D \mid A_3)$.` },
            { nom: r`Total : $P(D) = 0{,}029$`, detail: r`On additionne les trois chemins : $0{,}010 + 0{,}009 + 0{,}010 = 0{,}029$. C'est la formule des probabilités totales.` }] } },
        { titre: "Exemple 8.7 : la probabilité d'un défaut",
          texte: r`<p>$A_1$ : 50 % des pièces, 2 % de défauts. $A_2$ : 30 %, 3 %. $A_3$ : 20 %, 5 %. Quelle est la probabilité qu'une pièce prise au hasard soit défectueuse ?</p>`,
          lignes: [
            [r`Les trois fournisseurs forment un système complet : on peut appliquer les probabilités totales.`, r`P(D) = P(A_1)P(D \mid A_1) + P(A_2)P(D \mid A_2) + P(A_3)P(D \mid A_3)`],
            [r`On remplace.`, r`P(D) = 0{,}50 \times 0{,}02 + 0{,}30 \times 0{,}03 + 0{,}20 \times 0{,}05`],
            [r`On calcule chaque chemin, puis on additionne.`, r`P(D) = 0{,}010 + 0{,}009 + 0{,}010 = 0{,}029`],
            [r`Environ 2,9 % des pièces sont défectueuses. Ce n'est <b>pas</b> la moyenne simple des trois taux : chaque taux est pondéré par la part du fournisseur.`, ''],
          ] },
        { titre: 'La formule de Bayes',
          texte: r`<p class="idee">La formule de Bayes <b>inverse le conditionnement</b> : à partir des $P(A_i)$ et des $P(B \mid A_i)$, elle donne les $P(A_i \mid B)$.</p>
            <div class="regle">$$P(A_i \mid B) = \dfrac{P(A_i)\,P(B \mid A_i)}{\displaystyle\sum_{j=1}^{n} P(A_j)\,P(B \mid A_j)}$$</div>
            <p>En haut : le chemin qui passe par $A_i$. En bas : $P(B)$, c'est-à-dire tous les chemins (probabilités totales). Il faut un système complet et $P(B) > 0$ (Proposition 8.6).</p>
            ${tab(['Probabilité', 'Signification'], [
              ['$P(A_i)$', r`probabilité <b>a priori</b> : avant toute observation`],
              [r`$P(B \mid A_i)$`, r`probabilité d'observer $B$ si $A_i$ est réalisé`],
              [r`$P(A_i \mid B)$`, r`probabilité <b>a posteriori</b> : après avoir observé $B$`],
            ])}` },
        { titre: "Exemple 8.7 : d'où vient la pièce défectueuse ?",
          texte: r`<p>La pièce tirée est défectueuse. Quelle est la probabilité qu'elle vienne de chaque fournisseur ? On a déjà $P(D) = 0{,}029$.</p>`,
          lignes: [
            [r`Pour $A_1$ : le chemin « $A_1$ puis $D$ », divisé par le total.`, r`P(A_1 \mid D) = \dfrac{0{,}50 \times 0{,}02}{0{,}029} = \dfrac{0{,}010}{0{,}029} \approx 0{,}345`],
            [r`Pour $A_2$.`, r`P(A_2 \mid D) = \dfrac{0{,}009}{0{,}029} \approx 0{,}310`],
            [r`Pour $A_3$.`, r`P(A_3 \mid D) = \dfrac{0{,}010}{0{,}029} \approx 0{,}345`],
            [r`Vérification : les trois probabilités a posteriori ont pour somme 1.`, r`0{,}345 + 0{,}310 + 0{,}345 = 1`],
            [r`<b>Lecture pour le gestionnaire :</b> $A_3$ ne fournit que 20 % des pièces, mais il est à l'origine d'environ 34,5 % des défauts, autant que $A_1$ qui livre 50 % des pièces. Observer un défaut fait passer la probabilité de $A_3$ de 0,20 à environ 0,345.`, ''],
          ] },
        { titre: 'La méthode, et le piège',
          texte: r`<p>Devant un énoncé de ce type :</p>
            <ul><li><b>1.</b> Nomme les événements et range les données : les parts sont des $P(A_i)$, les taux « parmi… » sont des $P(B \mid A_i)$.</li>
            <li><b>2.</b> Calcule $P(B)$ avec les probabilités totales (somme des chemins).</li>
            <li><b>3.</b> Pour remonter à la cause, applique Bayes : le chemin concerné divisé par $P(B)$.</li></ul>
            <div class="piege"><b>Piège.</b> $P(D \mid A_3) = 0{,}05$ et $P(A_3 \mid D) \approx 0{,}345$ sont deux nombres différents. Le premier est donné par l'énoncé (5 % des pièces de $A_3$ ont un défaut). Le second se calcule avec Bayes (34,5 % des pièces défectueuses viennent de $A_3$).</div>` },
        { titre: 'À toi',
          question: { enonce: r`Dans l'exemple 8.7, $P(A_2) = 0{,}30$, $P(D \mid A_2) = 0{,}03$ et $P(D) = 0{,}029$. La probabilité qu'une pièce défectueuse vienne de $A_2$ est :`, choix: [r`$\dfrac{0{,}30 \times 0{,}03}{0{,}029} \approx 0{,}310$`, r`$0{,}03$`, r`$0{,}30 \times 0{,}03 = 0{,}009$`], bonne: 0,
            pourquoi: [r`Formule de Bayes : le chemin « $A_2$ puis $D$ » divisé par $P(D)$.`,
              r`0,03 est $P(D \mid A_2)$ : la part des pièces de $A_2$ qui sont défectueuses. On demande l'inverse, $P(A_2 \mid D)$.`,
              r`0,009 est $P(A_2 \cap D)$ : la probabilité qu'une pièce vienne de $A_2$ <b>et</b> soit défectueuse. Sachant qu'elle est défectueuse, il faut encore diviser par $P(D) = 0{,}029$.`] } },
      ],
      formules: [
        { tex: r`P(B) = \sum_{i=1}^{n} P(A_i)\,P(B \mid A_i)`, quand: 'Probabilités totales : les A_i forment un système complet.', mots: 'totales système complet arbre somme chemins' },
        { tex: r`P(B) = P(A)\,P(B \mid A) + P(\overline{A})\,P(B \mid \overline{A})`, quand: 'Probabilités totales avec le système complet {A, contraire de A}.', mots: 'totales deux cas contraire' },
        { tex: r`P(A_i \mid B) = \dfrac{P(A_i)\,P(B \mid A_i)}{P(B)}`, quand: 'Formule de Bayes (système complet, P(B) > 0) : inverser le conditionnement (a priori vers a posteriori). P(B) se calcule par les probabilités totales.', mots: 'bayes a posteriori a priori inverser cause' },
        { tex: r`\sum_{i=1}^{n} P(A_i) = 1`, quand: "Système complet : événements deux à deux incompatibles dont la réunion est Ω.", mots: 'système complet partition' },
      ],
      cartes: [
        { recto: r`Qu'est-ce qu'un système complet d'événements ?`, verso: r`Des événements deux à deux incompatibles dont la réunion est $\Omega$ (une partition de $\Omega$).` },
        { recto: r`Formule des probabilités totales ?`, verso: r`$P(B) = \sum P(A_i)\,P(B \mid A_i)$, pour un système complet $A_1, \dots, A_n$.` },
        { recto: r`Formule de Bayes ?`, verso: r`$P(A_i \mid B) = \dfrac{P(A_i)\,P(B \mid A_i)}{P(B)}$` },
        { recto: r`Les deux règles de l'arbre pondéré ?`, verso: r`On multiplie le long d'un chemin, on additionne les chemins qui mènent au même événement.` },
        { recto: r`Probabilité a priori, a posteriori ?`, verso: r`A priori : $P(A_i)$, avant toute observation. A posteriori : $P(A_i \mid B)$, après avoir observé $B$.` },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'independance', nom: 'Indépendance',
      etapes: [
        { titre: "Indépendants : l'un n'apprend rien sur l'autre",
          texte: r`<p class="idee">Deux événements $A$ et $B$ sont <b>indépendants</b> si la probabilité qu'ils soient réalisés tous les deux est le <b>produit</b> de leurs probabilités (Définition 8.5).</p>
            <div class="regle">$$P(A \cap B) = P(A)\,P(B)$$</div>
            <p>Si $P(B) > 0$, cela revient à dire :</p>
            <div class="regle">$$P(A \mid B) = P(A)$$</div>
            <p>Savoir que $B$ est réalisé <b>ne change pas</b> la probabilité de $A$.</p>`,
          visuel: false },
        { titre: 'Exemple 8.8 : on vérifie par le calcul',
          texte: r`<p>Retour au tableau des 200 clients : $M$ = « offre premium », $R$ = « renouvelle ». $M$ et $R$ sont-ils indépendants ?</p>`,
          lignes: [
            [r`On lit les trois probabilités dans le tableau.`, r`P(M) = 0{,}30 \qquad P(R) = 0{,}60 \qquad P(M \cap R) = \dfrac{48}{200} = 0{,}24`],
            [r`On calcule le produit.`, r`P(M)\,P(R) = 0{,}30 \times 0{,}60 = 0{,}18`],
            [r`On compare avec l'intersection.`, r`0{,}18 \neq 0{,}24`],
            [r`Conclusion : $M$ et $R$ <b>ne sont pas indépendants</b>. On le voyait déjà : $P(R \mid M) = 0{,}80$ est différent de $P(R) = 0{,}60$. Être premium change la probabilité de renouveler.`, ''],
          ],
          visuel: false },
        { titre: 'Trois remarques du cours',
          texte: r`<ul><li>L'indépendance <b>se vérifie par le calcul</b> : on compare $P(A \cap B)$ et $P(A)\,P(B)$. Elle dépend de la probabilité $P$ choisie.</li>
            <li>Souvent, on la <b>suppose</b> dans le modèle : tirages <b>avec remise</b>, lancers successifs d'un dé ou d'une pièce.</li>
            <li><b>Dépendance ne signifie pas causalité</b> : deux événements dépendants ne sont pas forcément liés par une relation de cause à effet.</li></ul>
            <p class="note">Tirage sans remise : le deuxième tirage dépend du premier, on utilise les probabilités composées. Tirage avec remise : les tirages sont indépendants, on multiplie simplement.</p>`,
          visuel: false },
        { titre: 'Incompatibles ou indépendants : ne pas confondre',
          texte: r`<div class="piege"><b>Piège.</b> Ce sont deux notions sans rapport, et même opposées. Si $P(A) > 0$ et $P(B) > 0$, deux événements incompatibles ne sont <b>jamais</b> indépendants.</div>
            <p>Pourquoi ? S'ils sont incompatibles, $P(A \cap B) = 0$, alors que $P(A)\,P(B) > 0$. Et intuitivement : savoir que $A$ est réalisé apprend que $B$ ne l'est pas. C'est une information énorme.</p>`,
          visuel: { type: 'schema', forme: 'colonnes', items: [
            { nom: 'Incompatibles', points: [r`$A \cap B = \emptyset$`, r`donc $P(A \cap B) = 0$`, "Si l'un est réalisé, l'autre ne peut pas l'être.", r`$P(A \cup B) = P(A) + P(B)$`] },
            { nom: 'Indépendants', points: [r`$P(A \cap B) = P(A)\,P(B)$`, "La réalisation de l'un n'apporte aucune information sur l'autre.", r`$P(A \mid B) = P(A)$`] }] } },
        { titre: 'Les contraires restent indépendants',
          texte: r`<p class="idee">Si $A$ et $B$ sont indépendants, alors le sont aussi : $A$ et $\overline{B}$, $\overline{A}$ et $B$, $\overline{A}$ et $\overline{B}$ (Proposition 8.7).</p>
            <p>Exemple 8.9 : $A$ et $B$ sont indépendants, avec $P(A) = 0{,}4$ et $P(B) = 0{,}25$.</p>`,
          lignes: [
            [r`Les deux à la fois : on multiplie.`, r`P(A \cap B) = 0{,}4 \times 0{,}25 = 0{,}10`],
            [r`Aucun des deux : $\overline{A}$ et $\overline{B}$ sont eux aussi indépendants. On passe d'abord aux contraires.`, r`P(\overline{A}) = 0{,}6 \qquad P(\overline{B}) = 0{,}75`],
            [r`Puis on multiplie.`, r`P(\overline{A} \cap \overline{B}) = 0{,}6 \times 0{,}75 = 0{,}45`],
          ],
          visuel: false },
        { titre: 'Indépendance mutuelle',
          texte: r`<p class="idee">$A_1, \dots, A_n$ sont <b>mutuellement indépendants</b> si la règle du produit vaut pour <b>tout</b> groupe d'au moins deux d'entre eux (Définition 8.6).</p>
            <div class="regle">$$P(A_{i_1} \cap \cdots \cap A_{i_k}) = P(A_{i_1}) \cdots P(A_{i_k})$$</div>
            <p>Cela représente $2^{n} - n - 1$ conditions. Pour trois événements : $2^3 - 3 - 1 = 4$ conditions, les trois paires et le trio.</p>
            <p>L'indépendance <b>deux à deux</b> ne vérifie que les paires : elle est <b>plus faible</b>. Mutuellement indépendants entraîne indépendants deux à deux, mais pas l'inverse.</p>`,
          visuel: false },
        { titre: 'Exemple 8.10 : deux à deux, mais pas mutuellement',
          texte: r`<p>Deux dés équilibrés. $A$ = « le premier dé est pair », $B$ = « le second dé est pair », $C$ = « la somme est paire ».</p>`,
          lignes: [
            [r`Chacun des trois a une chance sur deux.`, r`P(A) = P(B) = P(C) = \dfrac{1}{2}`],
            [r`Chaque paire vérifie la règle du produit : ils sont indépendants <b>deux à deux</b>.`, r`P(A \cap B) = P(A \cap C) = P(B \cap C) = \dfrac{1}{4} = \dfrac{1}{2} \times \dfrac{1}{2}`],
            [r`Mais si $A$ et $B$ sont réalisés, la somme de deux nombres pairs est forcément paire : $C$ est automatiquement réalisé.`, r`P(A \cap B \cap C) = P(A \cap B) = \dfrac{1}{4}`],
            [r`Or le produit des trois vaut $\tfrac18$.`, r`\dfrac{1}{4} \neq \dfrac{1}{8} = P(A)\,P(B)\,P(C)`],
            [r`Ils ne sont <b>pas mutuellement indépendants</b>.`, ''],
          ],
          visuel: false },
        { titre: 'Fiabilité : en série ou en parallèle',
          texte: r`<p>Trois composants fonctionnent indépendamment les uns des autres (indépendance mutuelle), chacun avec la probabilité 0,9.</p>
            <ul><li><b>En série</b> (exemple 8.11) : le système fonctionne si <b>les trois</b> fonctionnent. On multiplie : $0{,}9^3 = 0{,}729$.</li>
            <li><b>En parallèle</b> (exemple 8.12) : le système fonctionne si <b>au moins un</b> fonctionne. On passe par le contraire, « aucun ne fonctionne » : $1 - 0{,}1^3 = 0{,}999$.</li></ul>
            <p class="note">Fais glisser le point pour changer la fiabilité $p$ d'un composant. Dès que $0 < p < 1$, la série est moins fiable qu'un composant seul, et le parallèle plus fiable.</p>`,
          visuel: { type: 'courbe', x: [0, 1], y: [0, 1.05], axes: ['p (un composant)', 'système'],
            courbes: [{ f: p => p ** 3, nom: 'série : p³', nomEn: .8, nomDessous: true }, { f: p => 1 - (1 - p) ** 3, nom: 'parallèle : 1 − (1 − p)³', nomEn: .62 }],
            point: { x: .9, pas: .05 },
            lecture: ({ x }) => r`pour $p = ${fr(x, 2)}$ : série $${fr(x, 2)}^3 \approx ${fr(x ** 3, 3, true)}$<small>parallèle $1 - ${fr(1 - x, 2)}^3 \approx ${fr(1 - (1 - x) ** 3, 3, true)}$</small>` } },
        { titre: 'Le réflexe « au moins un »',
          texte: r`<p class="idee">Pour « au moins un », passe par l'événement contraire « <b>aucun</b> ».</p>
            <div class="regle">$$P(\text{au moins un}) = 1 - P(\text{aucun})$$</div>
            <p>Avec des événements mutuellement indépendants, « aucun » est un simple produit (les contraires sont indépendants eux aussi).</p>
            <p>Exemple du Lab 8 : un client voit chaque campagne avec la probabilité 0,2, indépendamment des autres. Avec $n$ campagnes, il n'en voit aucune avec la probabilité $0{,}8^{n}$, donc il en voit au moins une avec la probabilité $1 - 0{,}8^{n}$.</p>
            <p class="note">Fais glisser le point : il faut 11 campagnes pour atteindre 0,90.</p>`,
          visuel: { type: 'suite', n: [1, 16], y: [0, 1.05], choisi: 11, axes: ['n (campagnes)', 'probabilité'], u: k => 1 - .8 ** k,
            lecture: ({ n, u }) => r`$1 - 0{,}8^{${n}} \approx ${fr(u, 3, true)}$<small>${u >= .9 ? 'le seuil de 0,90 est atteint' : 'encore sous le seuil de 0,90'}</small>` } },
        { titre: 'À toi',
          question: { enonce: r`$A$ et $B$ sont incompatibles, avec $P(A) = 0{,}3$ et $P(B) = 0{,}2$. Sont-ils indépendants ?`, choix: [r`Non : $P(A \cap B) = 0$, alors que $P(A)\,P(B) = 0{,}06$`, r`Oui : incompatibles et indépendants veulent dire la même chose`, r`Oui : $P(A \cap B) = 0{,}3 \times 0{,}2 = 0{,}06$`], bonne: 0,
            pourquoi: [r`Incompatibles donne $P(A \cap B) = 0$. Pour être indépendants il faudrait $P(A \cap B) = 0{,}06$. Deux événements incompatibles de probabilités non nulles ne sont jamais indépendants.`,
              r`Ce sont deux notions différentes. Incompatibles : $P(A \cap B) = 0$. Indépendants : $P(A \cap B) = P(A)\,P(B)$. Ici $0 \neq 0{,}06$.`,
              r`Tu as multiplié comme si l'indépendance était acquise. Or les événements sont incompatibles : $P(A \cap B) = 0$, pas 0,06.`] },
          visuel: false },
      ],
      formules: [
        { tex: r`P(A \cap B) = P(A)\,P(B)`, quand: "Définition de l'indépendance de A et B. Équivaut à P(A | B) = P(A) si P(B) > 0.", mots: 'indépendance indépendants produit' },
        { tex: r`P(\overline{A} \cap \overline{B}) = \big(1 - P(A)\big)\big(1 - P(B)\big)`, quand: 'Aucun des deux, si A et B sont indépendants (les contraires le sont aussi).', mots: 'indépendants contraires aucun' },
        { tex: r`P(\text{au moins un}) = 1 - P(\text{aucun})`, quand: 'Le réflexe pour « au moins un » : passer par le contraire.', mots: 'au moins un contraire aucun parallèle' },
        { tex: r`\text{série : } p_1 \times p_2 \times \cdots \times p_n \qquad \text{parallèle : } 1 - (1 - p_1) \cdots (1 - p_n)`, quand: 'Fiabilité d\'un système de composants mutuellement indépendants.', mots: 'fiabilité série parallèle composants' },
      ],
      cartes: [
        { recto: r`Définition de « $A$ et $B$ indépendants » ?`, verso: r`$P(A \cap B) = P(A)\,P(B)$. Si $P(B) > 0$ : $P(A \mid B) = P(A)$.` },
        { recto: r`Incompatibles ou indépendants : quelle différence ?`, verso: r`Incompatibles : $P(A \cap B) = 0$. Indépendants : $P(A \cap B) = P(A)\,P(B)$. Avec des probabilités non nulles, jamais les deux à la fois.` },
        { recto: r`Mutuellement indépendants ou deux à deux : laquelle est la plus forte ?`, verso: r`L'indépendance mutuelle (produit pour tout groupe d'au moins deux événements). Deux à deux ne vérifie que les paires.` },
        { recto: r`Comment calculer « au moins un » ?`, verso: r`$1 - P(\text{aucun})$` },
        { recto: r`Trois composants de fiabilité 0,9 : en série ? en parallèle ?`, verso: r`Série : $0{,}9^3 = 0{,}729$. Parallèle : $1 - 0{,}1^3 = 0{,}999$.` },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'denombrement', nom: 'Dénombrer : listes et arrangements',
      etapes: [
        { titre: 'Pourquoi compter ?',
          texte: r`<p class="idee">En situation d'équiprobabilité, $P(A) = \dfrac{\text{card}\,A}{\text{card}\,\Omega}$ : il faut savoir <b>compter</b> les cas, sans les écrire un par un.</p>
            <p>L'outil de base est le <b>principe multiplicatif</b> : si un choix se fait en $k$ étapes offrant successivement $n_1, n_2, \dots, n_k$ possibilités (ces nombres ne dépendant pas des choix précédents), alors il y a</p>
            <div class="regle">$$n_1 \times n_2 \times \cdots \times n_k \text{ résultats}$$</div>
            <p>Exemple du Lab 8 : un sac existe en 4 coloris, 3 tailles et 2 matières. Cela fait $4 \times 3 \times 2 = 24$ modèles.</p>
            <div class="piege"><b>Piège.</b> On <b>multiplie</b>, on n'additionne pas : chaque coloris peut être associé à chaque taille et à chaque matière.</div>`,
          visuel: false },
        { titre: 'Les deux questions à se poser',
          texte: r`<p class="idee">Pour choisir $r$ objets parmi $n$ : <b>l'ordre compte-t-il ? les répétitions sont-elles permises ?</b> Les réponses désignent l'outil.</p>
            ${tab(["L'ordre compte-t-il ?", 'Répétitions ?', 'Outil'], [
              ['oui', 'permises', 'listes avec répétition'],
              ['oui', 'interdites', 'arrangements (permutations si $r = n$)'],
              ['non', 'interdites', 'combinaisons'],
            ])}
            <p class="note">Le dernier cas (ordre indifférent, répétitions permises) n'est pas étudié dans ce cours.</p>`,
          visuel: { type: 'schema', forme: 'matrice', axes: ['Répétitions : permises à gauche, interdites à droite', "L'ordre : il compte en haut, il ne compte pas en bas"], items: [
            { nom: r`Listes avec répétition : $n^{r}$`, detail: r`Ordre : oui. Répétitions : permises. Exemple : un code à 4 chiffres, $10^4 = 10\,000$.` },
            { nom: r`Arrangements : $A_n^r$`, detail: r`Ordre : oui. Répétitions : interdites. Exemple : président, trésorier et secrétaire parmi 12 membres, $12 \times 11 \times 10 = 1\,320$.` },
            { nom: 'Pas au programme', detail: r`Ordre indifférent, répétitions permises : ce cas n'est pas étudié dans le cours.` },
            { nom: r`Combinaisons : $\binom{n}{r}$`, detail: r`Ordre : non. Répétitions : interdites. Exemple : une délégation de 3 personnes parmi 12, $\binom{12}{3} = 220$.` }] } },
        { titre: 'La factorielle',
          texte: r`<p class="idee">Pour $n \ge 1$, « factorielle $n$ » est le produit de tous les entiers de 1 à $n$.</p>
            <div class="regle">$$n! = 1 \times 2 \times \cdots \times n \qquad\qquad 0! = 1 \text{ (convention)}$$</div>
            <p>Les premières valeurs : $1! = 1$, $2! = 2$, $3! = 6$, $4! = 24$, $5! = 120$, $6! = 720$.</p>
            <p class="note">Sur ta calculatrice, cherche la touche <b>x!</b> ou <b>n!</b>. Les factorielles grandissent très vite : $10! = 3\,628\,800$.</p>`,
          visuel: false },
        { titre: 'Listes avec répétition',
          texte: r`<p class="idee">Une <b>liste avec répétition</b> de $r$ objets pris parmi $n$ est une suite <b>ordonnée</b> de $r$ éléments, <b>répétitions permises</b> (Proposition 8.8).</p>
            <div class="regle">$$\text{nombre de listes} = n^{r}$$</div>
            <p><b>Pourquoi ?</b> Il y a $n$ choix pour chacune des $r$ positions : $n \times n \times \cdots \times n$ ($r$ fois).</p>
            <p><b>Exemple 8.13.</b> Un code à 4 chiffres : 10 choix pour chaque chiffre, donc $10^4 = 10\,000$ codes possibles. Si le code est choisi au hasard, la probabilité de le deviner en un essai est $\dfrac{1}{10\,000}$.</p>
            <p class="note"><b>Modèle d'urne :</b> $r$ tirages <b>avec remise</b> parmi $n$ boules distinctes, en tenant compte de l'ordre.</p>`,
          visuel: false },
        { titre: 'Arrangements et permutations',
          texte: r`<p class="idee">Un <b>arrangement</b> de $r$ objets pris parmi $n$ ($r \le n$) est une suite <b>ordonnée</b> de $r$ éléments <b>distincts</b> (Proposition 8.9).</p>
            <div class="regle">$$A_n^r = n(n-1)\cdots(n-r+1) = \dfrac{n!}{(n-r)!}$$</div>
            <p><b>Pourquoi ?</b> $n$ choix pour la première position, puis $n - 1$ pour la deuxième (on ne peut pas reprendre le même)… et $n - r + 1$ pour la dernière.</p>
            <p>Lorsque $r = n$, on range <b>tous</b> les objets : on parle de <b>permutation</b>, et il y en a $A_n^n = n!$.</p>
            <p class="note"><b>Modèle d'urne :</b> $r$ tirages <b>sans remise</b> parmi $n$ boules distinctes, en tenant compte de l'ordre.</p>`,
          visuel: false },
        { titre: 'Exemple 8.14 : un bureau, un ordre de passage',
          lignes: [
            [r`Postes de président, trésorier et secrétaire (trois personnes différentes) parmi 12 membres. Les postes sont différents, donc l'ordre compte ; une personne n'a qu'un poste, donc pas de répétition : arrangement.`, r`A_{12}^{3} = 12 \times 11 \times 10 = 1\,320`],
            [r`Ordre de passage de 5 équipes à un oral. On range toutes les équipes : permutation.`, r`5! = 5 \times 4 \times 3 \times 2 \times 1 = 120`],
          ],
          visuel: false },
        { titre: 'Calculer un arrangement sans se tromper',
          texte: r`<p class="idee">$A_n^r$ est un produit de $r$ facteurs : on part de $n$ et on descend.</p>
            <p>Exemple du Lab 8 : un code de 4 chiffres <b>tous différents</b>. L'ordre compte, les répétitions sont interdites.</p>
            <div class="regle">$$A_{10}^{4} = 10 \times 9 \times 8 \times 7 = 5\,040$$</div>
            <p>À comparer avec $10^4 = 10\,000$ quand les répétitions sont permises : interdire les répétitions réduit le nombre de codes.</p>
            <p class="note">Sur la calculatrice, la touche <b>nPr</b> donne directement $A_n^r$ : tape 10 nPr 4.</p>`,
          visuel: false },
        { titre: 'À toi',
          question: { enonce: r`Sur un podium, on attribue l'or, l'argent et le bronze à trois concurrents différents parmi 8. Le nombre de podiums possibles est :`, choix: [r`$A_8^3 = 8 \times 7 \times 6 = 336$`, r`$8^3 = 512$`, r`$\dbinom{8}{3} = 56$`], bonne: 0,
            pourquoi: [r`L'ordre compte (les médailles sont différentes) et un concurrent ne peut pas avoir deux médailles : c'est un arrangement.`,
              r`$8^3$ autoriserait un même concurrent à recevoir plusieurs médailles. Les répétitions sont interdites : $8 \times 7 \times 6$.`,
              r`$\binom{8}{3}$ compte les groupes de 3 sans tenir compte de qui a quelle médaille. Ici les trois places sont différentes : l'ordre compte.`] },
          visuel: false },
      ],
      formules: [
        { tex: r`n_1 \times n_2 \times \cdots \times n_k`, quand: 'Principe multiplicatif : un choix en k étapes, le nombre de possibilités de chaque étape ne dépendant pas des choix précédents.', mots: 'principe multiplicatif étapes dénombrement' },
        { tex: r`n^{r}`, quand: 'Listes avec répétition : ordre oui, répétitions permises (tirages avec remise).', mots: 'liste répétition code avec remise puissance' },
        { tex: r`A_n^r = n(n-1)\cdots(n-r+1) = \dfrac{n!}{(n-r)!}`, quand: 'Arrangements (r ≤ n) : ordre oui, répétitions interdites (tirages sans remise, ordre compté).', mots: 'arrangement ordre sans remise podium' },
        { tex: r`n! = 1 \times 2 \times \cdots \times n \qquad 0! = 1`, quand: 'Factorielle. Nombre de permutations (façons d\'ordonner n objets).', mots: 'factorielle permutation ordre de passage' },
      ],
      cartes: [
        { recto: r`Les deux questions avant de dénombrer ?`, verso: r`L'ordre compte-t-il ? Les répétitions sont-elles permises ?` },
        { recto: r`Ordre oui, répétitions permises : combien de résultats ?`, verso: r`$n^{r}$ (listes avec répétition).` },
        { recto: r`$A_n^r = \;?$`, verso: r`$n(n-1)\cdots(n-r+1) = \dfrac{n!}{(n-r)!}$ : $r$ facteurs en descendant à partir de $n$.` },
        { recto: r`Combien de façons d'ordonner $n$ objets ?`, verso: r`$n!$ (permutations).` },
        { recto: r`Que vaut $0!$ ?`, verso: r`$1$, par convention.` },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'combinaisons', nom: 'Combinaisons',
      etapes: [
        { titre: 'Une combinaison est un groupe, sans ordre',
          texte: r`<p class="idee">Une <b>combinaison</b> de $r$ objets pris parmi $n$ ($0 \le r \le n$) est un sous-ensemble à $r$ éléments : <b>sans ordre</b> et <b>sans répétition</b> (Proposition 8.10).</p>
            <div class="regle">$$\binom{n}{r} = \dfrac{A_n^r}{r!} = \dfrac{n!}{r!\,(n-r)!}$$</div>
            <p>$\dbinom{n}{r}$ se lit « $r$ parmi $n$ ». On le note aussi $C_n^r$. Par convention $A_n^0 = 1$, donc $\dbinom{n}{0} = 1$ : une seule façon de ne rien choisir.</p>
            <p><b>Pourquoi diviser par $r!$ ?</b> Chaque groupe de $r$ éléments peut être rangé de $r!$ façons : il correspond à $r!$ arrangements différents. En comptant les arrangements, on a compté chaque groupe $r!$ fois.</p>
            <p class="note">Sur la calculatrice, la touche <b>nCr</b> donne directement $\binom{n}{r}$.</p>`,
          visuel: false },
        { titre: 'Exemple 8.15 : une délégation',
          texte: r`<p>Choisir une délégation de 3 personnes parmi 12 membres, sans distinguer les rôles.</p>`,
          lignes: [
            [r`Pas de rôles : l'ordre ne compte pas. Pas deux fois la même personne : pas de répétition. C'est une combinaison.`, r`\binom{12}{3} = \dfrac{A_{12}^{3}}{3!}`],
            [r`En haut, l'arrangement : 3 facteurs en descendant à partir de 12. En bas, $3! = 6$.`, r`\binom{12}{3} = \dfrac{12 \times 11 \times 10}{3 \times 2 \times 1} = \dfrac{1\,320}{6} = 220`],
            [r`Avec des rôles distincts (président, trésorier, secrétaire), on trouvait 1 320 : six fois plus, car chaque groupe de 3 personnes peut se répartir les rôles de $3! = 6$ façons.`, ''],
          ],
          visuel: false },
        { titre: 'Arrangement ou combinaison ?',
          texte: r`<div class="piege"><b>Piège.</b> C'est la confusion la plus fréquente du chapitre. Fais le test : <b>si j'échange deux des objets choisis, est-ce que j'obtiens un résultat différent ?</b></div>
            <ul><li><b>Oui</b> (les places, les rôles, les rangs sont différents) : l'ordre compte, c'est un <b>arrangement</b>.</li>
            <li><b>Non</b> (on forme juste un groupe, un comité, une main, un lot) : c'est une <b>combinaison</b>.</li></ul>`,
          visuel: { type: 'schema', forme: 'colonnes', items: [
            { nom: 'Arrangement', points: ["L'ordre compte.", 'Un podium, des postes différents, un code à chiffres tous différents.', r`$A_{8}^{3} = 8 \times 7 \times 6 = 336$`] },
            { nom: 'Combinaison', points: ["L'ordre ne compte pas.", 'Un comité, une délégation, 3 projets qui reçoivent la même subvention.', r`$\binom{8}{3} = \dfrac{336}{3!} = 56$`] }] } },
        { titre: 'Les propriétés des combinaisons',
          texte: r`<p>Pour $0 \le r \le n$ (Proposition 8.11) :</p>
            <div class="regle">$$\binom{n}{0} = \binom{n}{n} = 1 \qquad\qquad \binom{n}{r} = \binom{n}{n-r}$$ $$\binom{n}{r} = \binom{n-1}{r-1} + \binom{n-1}{r} \quad \text{(relation de Pascal)}$$ $$\sum_{r=0}^{n} \binom{n}{r} = 2^{n}$$</div>
            <ul><li><b>Symétrie :</b> choisir $r$ objets, c'est écarter les $n - r$ autres. Donc $\binom{10}{7} = \binom{10}{3} = 120$ : calcule toujours le plus petit des deux.</li>
            <li><b>Pascal</b> ($1 \le r \le n - 1$) : on sépare les choix qui contiennent un objet donné de ceux qui ne le contiennent pas.</li>
            <li><b>Somme :</b> elle compte toutes les parties d'un ensemble à $n$ éléments.</li></ul>`,
          visuel: false },
        { titre: 'Le triangle de Pascal',
          texte: r`<p>La relation de Pascal permet de remplir un tableau des $\binom{n}{r}$ sans aucune factorielle : chaque nombre intérieur est la somme de celui du dessus et de celui en haut à gauche.</p>
            ${tab([r`$n \backslash r$`, '0', '1', '2', '3', '4', '5'], [
              ['0', '1', '', '', '', '', ''], ['1', '1', '1', '', '', '', ''], ['2', '1', '2', '1', '', '', ''],
              ['3', '1', '3', '3', '1', '', ''], ['4', '1', '4', '6', '4', '1', ''], ['5', '1', '5', '10', '10', '5', '1'],
            ])}
            <p>Exemple : $\dbinom{5}{3} = \dbinom{4}{2} + \dbinom{4}{3} = 6 + 4 = 10$.</p>
            <p class="note">Vérifie la somme d'une ligne : pour $n = 4$, $1 + 4 + 6 + 4 + 1 = 16 = 2^4$.</p>`,
          visuel: false },
        { titre: 'Exemple 8.16 : composer une équipe',
          texte: r`<p>On tire au sort une équipe de 4 personnes parmi 10 : 6 du service marketing et 4 du service finance. Quelle est la probabilité que l'équipe compte exactement 2 personnes de chaque service ?</p>`,
          lignes: [
            [r`<b>Univers :</b> les équipes de 4 personnes parmi 10, équiprobables (tirage au sort). Une équipe est un groupe sans ordre : combinaisons.`, r`\text{card}\,\Omega = \binom{10}{4} = \dfrac{10 \times 9 \times 8 \times 7}{4 \times 3 \times 2 \times 1} = 210`],
            [r`<b>Cas favorables :</b> on choisit 2 personnes parmi les 6 du marketing <b>et</b> 2 parmi les 4 de la finance. Principe multiplicatif.`, r`\binom{6}{2} \times \binom{4}{2} = 15 \times 6 = 90`],
            [r`<b>Quotient.</b>`, r`P = \dfrac{90}{210} = \dfrac{3}{7} \approx 0{,}429`],
          ],
          visuel: { type: 'schema', titre: 'La méthode du cours', items: [
            { nom: "Choisir l'univers", detail: "Et vérifier l'équiprobabilité : un tirage au sort, « au hasard »." },
            { nom: 'Compter les cas possibles', detail: r`Ici $\text{card}\,\Omega = \binom{10}{4} = 210$.` },
            { nom: 'Compter les cas favorables', detail: r`<b>Avec le même modèle</b> (avec ou sans ordre) que pour les cas possibles. Ici des combinaisons : $\binom{6}{2} \times \binom{4}{2} = 90$.` },
            { nom: 'Faire le quotient', detail: r`$P = \dfrac{90}{210} = \dfrac{3}{7} \approx 0{,}429$.` }] } },
        { titre: '« Au moins un » avec des combinaisons',
          texte: r`<p>Exemple du Lab 8 : parmi 8 projets, 5 sont numériques et 3 environnementaux. On en tire 3 au hasard, sans remise. Quelle est la probabilité d'obtenir <b>au moins un</b> projet environnemental ?</p>`,
          lignes: [
            [r`Cas possibles : les groupes de 3 projets parmi 8.`, r`\text{card}\,\Omega = \binom{8}{3} = \dfrac{8 \times 7 \times 6}{3!} = 56`],
            [r`« Au moins un » : on passe par le contraire, « aucun projet environnemental », c'est-à-dire 3 projets tous numériques.`, r`\binom{5}{3} = 10 \text{ groupes}`],
            [r`Probabilité du contraire.`, r`P(\text{aucun}) = \dfrac{10}{56} = \dfrac{5}{28}`],
            [r`On conclut.`, r`P(\text{au moins un}) = 1 - \dfrac{5}{28} = \dfrac{23}{28} \approx 0{,}821`],
          ],
          visuel: false },
        { titre: 'À toi',
          question: { enonce: r`Un jury choisit 3 projets parmi 8, qui recevront chacun la même subvention. Le nombre de choix possibles est :`, choix: [r`$\dbinom{8}{3} = 56$`, r`$A_8^3 = 336$`, r`$8^3 = 512$`], bonne: 0,
            pourquoi: [r`Même subvention pour les trois : l'ordre ne compte pas. Pas deux fois le même projet : c'est une combinaison, $\dfrac{8 \times 7 \times 6}{3!} = 56$.`,
              r`336 compte les arrangements : ce serait juste avec un premier, un deuxième et un troisième prix. Ici les trois projets reçoivent la même chose, il faut diviser par $3! = 6$.`,
              r`$8^3$ autorise à choisir plusieurs fois le même projet et tient compte de l'ordre. Ici : sans ordre, sans répétition.`] },
          visuel: false },
      ],
      formules: [
        { tex: r`\binom{n}{r} = \dfrac{A_n^r}{r!} = \dfrac{n!}{r!\,(n-r)!}`, quand: 'Combinaisons (0 ≤ r ≤ n) : sans ordre et sans répétition (un groupe, un comité). Aussi noté C_n^r.', mots: 'combinaison parmi groupe comité sans ordre binomial' },
        { tex: r`\binom{n}{0} = \binom{n}{n} = 1 \qquad \binom{n}{r} = \binom{n}{n-r}`, quand: 'Valeurs aux bords et symétrie : choisir r objets, c\'est écarter les n − r autres.', mots: 'symétrie combinaison propriétés' },
        { tex: r`\binom{n}{r} = \binom{n-1}{r-1} + \binom{n-1}{r}`, quand: 'Relation de Pascal, pour 1 ≤ r ≤ n − 1 (triangle de Pascal).', mots: 'pascal triangle relation' },
        { tex: r`\sum_{r=0}^{n} \binom{n}{r} = 2^{n}`, quand: 'Nombre total de parties d\'un ensemble à n éléments.', mots: 'somme parties puissance de 2' },
        { tex: r`P = \dfrac{\binom{a}{k}\binom{b}{r-k}}{\binom{a+b}{r}}`, quand: 'Tirer r objets parmi a + b et en obtenir exactement k du premier type (exemple 8.16).', mots: 'équipe exactement tirage sans remise composition' },
      ],
      cartes: [
        { recto: r`$\dbinom{n}{r} = \;?$`, verso: r`$\dfrac{A_n^r}{r!} = \dfrac{n!}{r!\,(n-r)!}$` },
        { recto: r`Arrangement ou combinaison : comment choisir ?`, verso: r`Si échanger deux objets choisis change le résultat (rôles, rangs), l'ordre compte : arrangement. Sinon (un groupe) : combinaison.` },
        { recto: r`$\dbinom{n}{n-r} = \;?$`, verso: r`$\dbinom{n}{r}$ : choisir $r$ objets, c'est écarter les $n - r$ autres.` },
        { recto: r`Relation de Pascal ?`, verso: r`$\dbinom{n}{r} = \dbinom{n-1}{r-1} + \dbinom{n-1}{r}$` },
        { recto: r`Les quatre étapes pour une probabilité par dénombrement ?`, verso: r`Choisir l'univers et vérifier l'équiprobabilité ; compter les cas possibles ; compter les cas favorables avec le même modèle ; faire le quotient.` },
      ],
    },
  ],

  /* ==================================================================== */
  questions: [
    /* ================= Univers et événements ================= */
    { id: 'u1', notion: 'univers', enonce: r`On note, pour trois clients qui passent en caisse l'un après l'autre, s'il achète ($A$) ou non ($N$), en gardant l'ordre de passage. L'univers adapté à cette expérience compte :`, choix: [r`8 issues, comme $AAN$ ou $NAN$`, r`4 issues : 0, 1, 2 ou 3 achats`, r`6 issues : 3 clients $\times$ 2 résultats`], bonne: 0,
      pourquoi: [r`Une issue est une suite de trois lettres : 2 choix pour chaque client, soit $2 \times 2 \times 2 = 8$ résultats possibles.`, r`Compter les achats perd l'ordre de passage : $AAN$, $ANA$ et $NAA$ deviennent la même issue « 2 achats ». L'énoncé demande de garder l'ordre.`, r`On ne multiplie pas le nombre de clients par le nombre de résultats : chaque client ajoute une étape à 2 choix, d'où $2^3 = 8$.`] },
    { id: 'u2', notion: 'univers', enonce: r`On lance un dé : $\Omega = \{1, 2, 3, 4, 5, 6\}$. Combien d'événements différents peut-on former, en comptant $\emptyset$ et $\Omega$ ?`, choix: [r`64`, r`6 : un par issue`, r`63, car $\emptyset$ n'est pas un événement`], bonne: 0,
      pourquoi: [r`Un événement est une partie de $\Omega$ : pour chacune des 6 issues, on la met dedans ou non, soit $2^6 = 64$ parties.`, r`Les 6 issues donnent 6 événements élémentaires, mais un événement peut contenir plusieurs issues, comme « pair » $= \{2, 4, 6\}$.`, r`$\emptyset$ est une partie de $\Omega$ : c'est l'événement impossible. Il compte, ce qui donne 64.`] },
    { id: 'u3', notion: 'univers', enonce: r`On lance un dé. $A$ = « obtenir un nombre pair », $B$ = « obtenir un multiple de 3 », $C$ = « obtenir 1 ». Quels couples sont incompatibles ?`, choix: [r`$A$ et $C$, ainsi que $B$ et $C$`, r`$A$ et $B$ seulement`, r`les trois couples`], bonne: 0,
      pourquoi: [r`$A \cap C = \emptyset$ et $B \cap C = \emptyset$ (1 n'est ni pair ni multiple de 3). Mais $A \cap B = \{6\}$.`, r`« Pair » et « multiple de 3 » ont l'air de parler de choses différentes, mais 6 est les deux : $A \cap B = \{6\} \neq \emptyset$.`, r`$A$ et $B$ peuvent se réaliser ensemble, en obtenant 6 : ils ne sont pas incompatibles.`] },
    { id: 'u4', notion: 'univers', enonce: r`On sait que $A \subset B$ ($A$ implique $B$). Que valent $A \cap B$ et $A \cup B$ ?`, choix: [r`$A \cap B = A$ et $A \cup B = B$`, r`$A \cap B = B$ et $A \cup B = A$`, r`$A \cap B = \emptyset$ et $A \cup B = \Omega$`], bonne: 0,
      pourquoi: [r`Tout résultat de $A$ est dans $B$ : être dans les deux revient à être dans $A$, être dans l'un ou l'autre revient à être dans $B$.`, r`C'est l'inverse : l'intersection est la plus petite des deux parties ($A$), la réunion la plus grande ($B$).`, r`Ce serait le cas de deux événements <b>contraires</b>. Ici $A$ est inclus dans $B$, ils ont des résultats en commun.`] },
    { id: 'u5', notion: 'univers', enonce: r`Laquelle de ces affirmations est vraie ?`, choix: [r`Deux événements contraires sont toujours incompatibles`, r`Deux événements incompatibles sont toujours contraires`, r`Incompatibles et contraires sont deux mots pour la même chose`], bonne: 0,
      pourquoi: [r`$A$ et $\overline{A}$ n'ont aucun résultat en commun : $A \cap \overline{A} = \emptyset$.`, r`Sur un dé, $\{1\}$ et $\{2, 4, 6\}$ sont incompatibles sans être contraires : à eux deux ils ne couvrent pas $\Omega$ (il manque 3 et 5).`, r`Contraires est plus exigeant : incompatibles <b>et</b> de réunion $\Omega$. $\{1\}$ et $\{2, 4, 6\}$ sont incompatibles mais pas contraires.`] },
    { id: 'u6', notion: 'univers', enonce: r`Pour un dé, on choisit l'univers $\Omega' = \{\text{pair}, \text{impair}\}$. Quel événement <b>ne peut pas</b> être représenté dans $\Omega'$ ?`, choix: [r`« obtenir au plus 2 »`, r`« obtenir un nombre pair »`, r`« obtenir un nombre pair ou impair »`], bonne: 0,
      pourquoi: [r`1 est impair et 2 est pair : $\Omega'$ ne permet pas de les séparer des autres faces. Il faut l'univers $\{1, \dots, 6\}$.`, r`C'est l'événement $\{\text{pair}\}$ : il se représente très bien dans $\Omega'$.`, r`C'est $\Omega'$ tout entier, l'événement certain.`] },
    { id: 'u7', notion: 'univers', enonce: r`On s'intéresse au nombre de commandes reçues en une journée. L'univers $\Omega = \mathbb{N}$ est :`, choix: [r`infini dénombrable`, r`fini`, r`infini non dénombrable`], bonne: 0,
      pourquoi: [r`$\mathbb{N} = \{0, 1, 2, \dots\}$ n'a pas de fin, mais on peut numéroter ses éléments un par un.`, r`Il n'y a pas de plus grand entier : la liste $0, 1, 2, \dots$ ne s'arrête pas.`, r`Non dénombrable, c'est un intervalle de réels, comme une durée d'attente dans $[0\,;+\infty[$. Les entiers, eux, peuvent être numérotés.`] },
    { id: 'ug1', notion: 'univers', gen: () => {
      const E = [['obtenir un nombre pair', [2, 4, 6]], ['obtenir un nombre impair', [1, 3, 5]], ['obtenir un résultat strictement supérieur à 3', [4, 5, 6]], ['obtenir au plus 2', [1, 2]], ['obtenir un multiple de 3', [3, 6]], ['obtenir au moins 2', [2, 3, 4, 5, 6]], ['obtenir au plus 4', [1, 2, 3, 4]]];
      let A, B, inter, union;
      do { A = tirer(E); B = tirer(E); inter = A[1].filter(x => B[1].includes(x)); union = [1, 2, 3, 4, 5, 6].filter(x => A[1].includes(x) || B[1].includes(x)); }
      while (A === B || inter.length === A[1].length || inter.length === B[1].length);   // aucun des deux n'est inclus dans l'autre
      const et = Math.random() < .5, base = r`On lance un dé à six faces. $A$ = « ${A[0]} » et $B$ = « ${B[0]} ». `;
      const ecrit = r`$A = ${ens(A[1])}$ et $B = ${ens(B[1])}$`;
      return et
        ? { enonce: base + r`L'événement $A \cap B$ est :`, choix: [`$${ens(inter)}$`, `$${ens(union)}$`, `$${ens(A[1])}$`], bonne: 0,
          pourquoi: [ecrit + r`. On garde les résultats qui sont dans les deux à la fois : $${ens(inter)}$.` + (inter.length ? '' : r` Aucun résultat commun : $A$ et $B$ sont incompatibles.`),
            r`C'est $A \cup B$ (« $A$ ou $B$ »). L'intersection $\cap$ ne garde que les résultats communs aux deux.`,
            r`C'est $A$ tout seul. Pour $A \cap B$, il faut en plus que le résultat soit dans $B = ${ens(B[1])}$.`] }
        : { enonce: base + r`L'événement $A \cup B$ est :`, choix: [`$${ens(union)}$`, `$${ens(inter)}$`, `$${ens(B[1])}$`], bonne: 0,
          pourquoi: [ecrit + r`. On réunit tous les résultats qui sont dans l'un ou dans l'autre : $${ens(union)}$.`,
            r`C'est $A \cap B$ (« $A$ et $B$ »). La réunion $\cup$ prend tout ce qui est dans au moins un des deux.`,
            r`C'est $B$ tout seul. Pour $A \cup B$, il faut ajouter les résultats de $A = ${ens(A[1])}$.`] };
    } },
    { id: 'ug2', notion: 'univers', gen: () => {
      const [X, Y, vx, vy] = tirer([['A', 'F', "il a l'application mobile", 'il a la carte de fidélité'], ['L', 'M', 'il a acheté en ligne', 'il a acheté en magasin'], ['R', 'V', 'il voit la publicité des réseaux sociaux', 'il voit celle de la télévision']]);
      const ou = Math.random() < .5, nX = r`\overline{${X}}`, nY = r`\overline{${Y}}`;
      const base = r`On choisit un client au hasard. $${X}$ = « ${vx} », $${Y}$ = « ${vy} ». `;
      return ou
        ? { enonce: base + r`Le contraire de l'événement $${X} \cup ${Y}$ est :`, choix: [r`$${nX} \cap ${nY}$`, r`$${nX} \cup ${nY}$`, r`$${X} \cap ${Y}$`], bonne: 0,
          pourquoi: [r`De Morgan : le contraire de « au moins un des deux » est « aucun des deux », c'est-à-dire ni $${X}$ ni $${Y}$.`,
            r`$${nX} \cup ${nY}$ signifie « au moins un des deux n'est pas réalisé » : c'est le contraire de $${X} \cap ${Y}$. En prenant le contraire, $\cup$ devient $\cap$.`,
            r`$${X} \cap ${Y}$ (« les deux ») est un cas particulier de $${X} \cup ${Y}$, pas son contraire.`] }
        : { enonce: base + r`Le contraire de l'événement $${X} \cap ${Y}$ est :`, choix: [r`$${nX} \cup ${nY}$`, r`$${nX} \cap ${nY}$`, r`$${X} \cup ${Y}$`], bonne: 0,
          pourquoi: [r`De Morgan : le contraire de « les deux » est « au moins un des deux n'est pas réalisé ».`,
            r`$${nX} \cap ${nY}$ signifie « aucun des deux » : c'est le contraire de $${X} \cup ${Y}$. Si un seul des deux est réalisé, $${X} \cap ${Y}$ n'est pas réalisé non plus.`,
            r`$${X} \cup ${Y}$ contient le cas où les deux sont réalisés : ce n'est pas le contraire de $${X} \cap ${Y}$.`] };
    } },

    /* ================= Probabilité : définition et propriétés ================= */
    { id: 'prof1', num: 801, source: 'prof', fixe: true, notion: 'probabilite', enonce: r`La probabilité de l'événement contraire de $A$ est :`,
      choix: [r`$-P(A)$`, r`$1 - P(A)$`, r`$\dfrac{1}{P(A)}$`], bonne: 1,
      pourquoi: [r`Une probabilité n'est jamais négative. Le contraire, c'est ce qui manque pour arriver à 1.`, r`Proposition 8.1 : $P(\overline{A}) = 1 - P(A)$, car $A$ et $\overline{A}$ sont incompatibles et leur réunion est $\Omega$, de probabilité 1.`, r`$\dfrac{1}{P(A)}$ dépasse 1 dès que $P(A) < 1$ : ce ne peut pas être une probabilité.`] },
    { id: 'pr1', notion: 'probabilite', enonce: r`D'après la définition du cours, une probabilité $P$ sur un univers fini $\Omega$ vérifie $P(\Omega) = 1$ et :`, choix: [r`$P(A \cup B) = P(A) + P(B)$ si $A$ et $B$ sont incompatibles`, r`$P(A \cup B) = P(A) + P(B)$ pour tous $A$ et $B$`, r`$P(A \cap B) = P(A)\,P(B)$ pour tous $A$ et $B$`], bonne: 0,
      pourquoi: [r`C'est l'additivité : elle n'est exigée que pour des événements incompatibles.`, r`Sans l'hypothèse « incompatibles », c'est faux : il faut retirer $P(A \cap B)$ (formule de Poincaré).`, r`Cette égalité n'est pas une règle générale : c'est la définition de deux événements <b>indépendants</b>.`] },
    { id: 'pr2', notion: 'probabilite', enonce: r`La formule de Poincaré s'écrit :`, choix: [r`$P(A \cup B) = P(A) + P(B) - P(A \cap B)$`, r`$P(A \cup B) = P(A) + P(B) + P(A \cap B)$`, r`$P(A \cap B) = P(A) + P(B) - P(A \cup B) - 1$`], bonne: 0,
      pourquoi: [r`On retire l'intersection, qui a été comptée deux fois dans $P(A) + P(B)$.`, r`L'intersection est déjà comptée deux fois dans $P(A) + P(B)$ : il faut la <b>retirer</b>, pas l'ajouter encore.`, r`Le $-1$ est en trop. En isolant l'intersection dans la formule de Poincaré, on obtient $P(A \cap B) = P(A) + P(B) - P(A \cup B)$.`] },
    { id: 'pr3', notion: 'probabilite', enonce: r`On donne $P(A) = 0{,}6$ et $P(B) = 0{,}3$. Peut-on avoir $A \subset B$ ?`, choix: [r`Non : $A \subset B$ imposerait $P(A) \le P(B)$`, r`Oui : l'inclusion ne dépend pas des probabilités`, r`Oui, à condition que $A$ et $B$ soient incompatibles`], bonne: 0,
      pourquoi: [r`Si $A \subset B$, alors $P(A) \le P(B)$ (propriété du cours). Ici $0{,}6 > 0{,}3$ : c'est impossible.`, r`L'inclusion a une conséquence sur les probabilités : un événement inclus dans un autre ne peut pas être plus probable que lui.`, r`Si $A \subset B$ et $A \cap B = \emptyset$, alors $A = A \cap B = \emptyset$ et $P(A) = 0$, pas 0,6.`] },
    { id: 'pr4', notion: 'probabilite', enonce: r`On donne $P(A) = 0{,}7$ et $P(B) = 0{,}6$. Que peut-on dire de $P(A \cap B)$ ?`, choix: [r`$P(A \cap B) \ge 0{,}3$ : $A$ et $B$ ne peuvent pas être incompatibles`, r`$P(A \cap B) = 0{,}42$ : on multiplie les deux probabilités, $0{,}7 \times 0{,}6$`, r`$P(A \cap B)$ peut valoir 0 : rien n'empêche $A$ et $B$ d'être incompatibles`], bonne: 0,
      pourquoi: [r`Poincaré : $P(A \cap B) = 0{,}7 + 0{,}6 - P(A \cup B)$, et $P(A \cup B) \le 1$. Donc $P(A \cap B) \ge 1{,}3 - 1 = 0{,}3$.`, r`$0{,}7 \times 0{,}6$ suppose que $A$ et $B$ sont <b>indépendants</b>, ce que l'énoncé ne dit pas.`, r`S'ils étaient incompatibles, on aurait $P(A \cup B) = 0{,}7 + 0{,}6 = 1{,}3 > 1$ : impossible pour une probabilité.`],
      correction: [[r`Formule de Poincaré.`, r`P(A \cap B) = P(A) + P(B) - P(A \cup B)`], [r`Une probabilité ne dépasse pas 1.`, r`P(A \cup B) \le 1 \;\Longrightarrow\; P(A \cap B) \ge 0{,}7 + 0{,}6 - 1 = 0{,}3`]] },
    { id: 'pr5', notion: 'probabilite', enonce: r`Pour des événements quelconques $A_1, \dots, A_n$, on a toujours :`, choix: [r`$P(A_1 \cup \cdots \cup A_n) \le P(A_1) + \cdots + P(A_n)$`, r`$P(A_1 \cup \cdots \cup A_n) = P(A_1) + \cdots + P(A_n)$`, r`$P(A_1 \cup \cdots \cup A_n) \ge P(A_1) + \cdots + P(A_n)$`], bonne: 0,
      pourquoi: [r`C'est l'inégalité de Boole : la somme compte plusieurs fois les parties communes, elle est donc au moins aussi grande que la probabilité de la réunion.`, r`L'égalité n'est vraie que si les événements sont deux à deux incompatibles.`, r`C'est le sens inverse : la somme compte plusieurs fois les parties communes, elle est donc plus grande (ou égale).`] },
    { id: 'prg1', notion: 'probabilite', gen: () => {
      let a, b, i, c; const D = tirer(DUOS), [X, Y, vx, vy] = D;
      do { [a, b, i] = triple(); c = 100 - (a + b - i); } while (a + b - i === 50 || 2 * (a + b) - i - 100 <= 0 || 2 * (a + b) - i - 100 >= 100);
      return { enonce: r`${a} % des clients ${vx} ($${X}$), ${b} % ${vy} ($${Y}$), et ${c} % ne sont dans aucun des deux groupes. On choisit un client au hasard. La probabilité qu'il soit dans les deux groupes, $P(${X} \cap ${Y})$, vaut :`,
        choix: [`$${pc(i)}$`, `$${pc(a + b - c)}$`, `$${pc(100 - c)}$`], bonne: 0,
        pourquoi: [r`« Aucun des deux » est le contraire de « au moins un » : $P(${X} \cup ${Y}) = 1 - ${pc(c)} = ${pc(100 - c)}$. Puis Poincaré : $${pc(a)} + ${pc(b)} - ${pc(100 - c)} = ${pc(i)}$.`,
          r`Tu as utilisé $${pc(c)}$ comme si c'était $P(${X} \cup ${Y})$. Or ${c} % est la part de ceux qui ne sont dans <b>aucun</b> groupe : la réunion vaut $1 - ${pc(c)}$.`,
          r`$${pc(100 - c)}$ est $P(${X} \cup ${Y})$, la probabilité d'être dans <b>au moins un</b> groupe. Il reste à appliquer Poincaré pour trouver l'intersection.`],
        correction: [[r`Événement contraire de « aucun des deux ».`, r`P(${X} \cup ${Y}) = 1 - ${pc(c)} = ${pc(100 - c)}`], [r`Formule de Poincaré, à l'envers.`, r`P(${X} \cap ${Y}) = P(${X}) + P(${Y}) - P(${X} \cup ${Y}) = ${pc(a)} + ${pc(b)} - ${pc(100 - c)} = ${pc(i)}`]] };
    } },
    { id: 'prg2', notion: 'probabilite', gen: () => {
      const D = tirer(DUOS), [a, b, i] = triple(), [X, Y] = D;
      return { enonce: donnees(D, a, b, i) + r` $P(${X} \cup ${Y})$ vaut :`, choix: [`$${pc(a + b - i)}$`, `$${pc(a + b)}$`, `$${pc(a + b - 2 * i)}$`], bonne: 0,
        pourquoi: [r`Formule de Poincaré : $${pc(a)} + ${pc(b)} - ${pc(i)} = ${pc(a + b - i)}$.`, r`Tu as oublié de retirer l'intersection : les ${i} % qui sont dans les deux groupes sont comptés deux fois.`, r`Tu as retiré l'intersection deux fois : ce résultat est la probabilité d'être dans <b>un seul</b> des deux groupes. Pour « au moins un », on ne la retire qu'une fois.`],
        correction: [[r`On traduit les données.`, r`P(${X}) = ${pc(a)} \qquad P(${Y}) = ${pc(b)} \qquad P(${X} \cap ${Y}) = ${pc(i)}`], [r`Formule de Poincaré.`, r`P(${X} \cup ${Y}) = ${pc(a)} + ${pc(b)} - ${pc(i)} = ${pc(a + b - i)}`]] };
    } },
    { id: 'prg3', notion: 'probabilite', gen: () => {
      const D = tirer(DUOS), [a, b, i] = triple(), [X, Y] = D;
      return { enonce: donnees(D, a, b, i) + r` La probabilité qu'il ne soit dans <b>aucun</b> des deux groupes, $P(\overline{${X}} \cap \overline{${Y}})$, vaut :`, choix: [`$${pc(100 - a - b + i)}$`, `$${pc(100 - a - b)}$`, `$${pc(100 - i)}$`], bonne: 0,
        pourquoi: [r`« Aucun » est le contraire de « au moins un » : $1 - P(${X} \cup ${Y}) = 1 - ${pc(a + b - i)} = ${pc(100 - a - b + i)}$.`, r`Tu as calculé $1 - P(${X}) - P(${Y})$ : l'intersection a été retirée deux fois. Il faut d'abord $P(${X} \cup ${Y}) = ${pc(a + b - i)}$ avec la formule de Poincaré.`, r`$1 - P(${X} \cap ${Y})$ est la probabilité de ne pas être dans les deux à la fois. « Aucun des deux » est le contraire de la <b>réunion</b> (De Morgan).`],
        correction: [[r`Formule de Poincaré.`, r`P(${X} \cup ${Y}) = ${pc(a)} + ${pc(b)} - ${pc(i)} = ${pc(a + b - i)}`], [r`De Morgan : « aucun des deux » est le contraire de « au moins un ».`, r`P(\overline{${X}} \cap \overline{${Y}}) = 1 - ${pc(a + b - i)} = ${pc(100 - a - b + i)}`]] };
    } },
    { id: 'prg4', notion: 'probabilite', gen: () => {
      let a, b, i, ch;
      do { [a, b, i] = triple(); ch = [dec(i / 100, 4), dec(a * b / 10000, 4), dec((b - i) / 100, 4)]; } while (!distincts(ch));
      const u = a + b - i;
      return { enonce: r`On sait que $P(A) = ${pc(a)}$, $P(B) = ${pc(b)}$ et $P(A \cup B) = ${pc(u)}$. Alors $P(A \cap B)$ vaut :`, choix: ch, bonne: 0,
        pourquoi: [r`On isole l'intersection dans la formule de Poincaré : $${pc(a)} + ${pc(b)} - ${pc(u)} = ${pc(i)}$.`, r`Tu as multiplié $P(A)$ par $P(B)$ : ce n'est permis que si $A$ et $B$ sont indépendants, ce que l'énoncé ne dit pas.`, r`Tu as calculé $P(A \cup B) - P(A)$ : c'est la probabilité d'être dans $B$ sans être dans $A$.`],
        correction: [[r`Formule de Poincaré.`, r`P(A \cup B) = P(A) + P(B) - P(A \cap B)`], [r`On isole l'intersection.`, r`P(A \cap B) = P(A) + P(B) - P(A \cup B)`], [r`On remplace.`, r`P(A \cap B) = ${pc(a)} + ${pc(b)} - ${pc(u)} = ${pc(i)}`]] };
    } },
    { id: 'prg5', notion: 'probabilite', gen: () => {
      const D = tirer(DUOS), [a, b, i] = triple(), [X, Y] = D;
      return { enonce: donnees(D, a, b, i) + r` La probabilité qu'il soit dans <b>exactement un</b> des deux groupes vaut :`, choix: [`$${pc(a + b - 2 * i)}$`, `$${pc(a + b - i)}$`, `$${pc(a + b)}$`], bonne: 0,
        pourquoi: [r`$${X}$ seulement : $${pc(a)} - ${pc(i)} = ${pc(a - i)}$. $${Y}$ seulement : $${pc(b)} - ${pc(i)} = ${pc(b - i)}$. Total : $${pc(a + b - 2 * i)}$.`, r`C'est $P(${X} \cup ${Y})$, « au moins un » : elle contient encore ceux qui sont dans les deux groupes. Il faut les retirer.`, r`La somme compte deux fois ceux qui sont dans les deux groupes, alors qu'ils ne doivent pas être comptés du tout.`],
        correction: [[r`Dans $${X}$ mais pas dans $${Y}$.`, r`${pc(a)} - ${pc(i)} = ${pc(a - i)}`], [r`Dans $${Y}$ mais pas dans $${X}$.`, r`${pc(b)} - ${pc(i)} = ${pc(b - i)}`], [r`Ces deux cas sont incompatibles : on additionne.`, r`${pc(a - i)} + ${pc(b - i)} = ${pc(a + b - 2 * i)}`]] };
    } },
    { id: 'lab1c', notion: 'probabilite', enonce: LAB1 + r` On a $P(A) = \dfrac{6}{36}$, $P(B) = \dfrac{11}{36}$ et $P(A \cap B) = \dfrac{2}{36}$. Alors $P(A \cup B)$ vaut :`, choix: [r`$\dfrac{15}{36} = \dfrac{5}{12}$`, r`$\dfrac{17}{36}$`, r`$\dfrac{19}{36}$`], bonne: 0,
      pourquoi: [r`Formule de Poincaré : $\dfrac{6 + 11 - 2}{36} = \dfrac{15}{36}$.`, r`Tu as additionné sans retirer l'intersection. Les couples $(1,6)$ et $(6,1)$ sont dans $A$ et dans $B$ : ils sont comptés deux fois.`, r`Tu as ajouté l'intersection au lieu de la retirer.`],
      correction: [[r`$A \cap B$ : somme 7 <b>et</b> au moins un 6, soit $(1,6)$ et $(6,1)$.`, r`P(A \cap B) = \dfrac{2}{36}`], [r`Formule de Poincaré.`, r`P(A \cup B) = \dfrac{6}{36} + \dfrac{11}{36} - \dfrac{2}{36} = \dfrac{15}{36} = \dfrac{5}{12} \approx 0{,}417`]] },
    { id: 'lab1d', notion: 'probabilite', enonce: LAB1 + r` Sachant que $P(A \cup B) = \dfrac{5}{12}$, la probabilité qu'<b>aucun</b> des deux événements ne soit réalisé est :`, choix: [r`$\dfrac{7}{12}$`, r`$\dfrac{5}{12}$`, r`$\dfrac{17}{18}$`], bonne: 0,
      pourquoi: [r`« Aucun des deux » est le contraire de $A \cup B$ : $1 - \dfrac{5}{12} = \dfrac{7}{12}$.`, r`$\dfrac{5}{12}$ est la probabilité qu'au moins un des deux soit réalisé. On demande le contraire.`, r`Tu as calculé $1 - P(A \cap B) = 1 - \dfrac{1}{18}$ : c'est la probabilité que les deux ne soient pas réalisés ensemble. « Aucun » est le contraire de la réunion.`],
      correction: [[r`De Morgan : « ni $A$ ni $B$ » est le contraire de « $A$ ou $B$ ».`, r`\overline{A} \cap \overline{B} = \overline{A \cup B}`], [r`Probabilité du contraire.`, r`P(\overline{A} \cap \overline{B}) = 1 - \dfrac{5}{12} = \dfrac{7}{12} \approx 0{,}583`]] },
    { id: 'lab2a', notion: 'probabilite', enonce: LAB2 + r` $P(L)$ vaut :`, choix: [r`$\dfrac{120}{200} = 0{,}60$`, r`$\dfrac{70}{200} = 0{,}35$`, r`$\dfrac{50}{200} = 0{,}25$`], bonne: 0,
      pourquoi: [r`$L$ contient tous les acheteurs en ligne : les 70 qui n'ont acheté qu'en ligne <b>et</b> les 50 qui ont fait les deux.`, r`70 ne compte que ceux qui ont acheté <b>seulement</b> en ligne. Les 50 de la zone commune ont eux aussi acheté en ligne.`, r`50 est l'effectif de la zone commune : c'est $P(L \cap M)$.`],
      correction: [[r`Le disque $L$ est fait de deux zones.`, r`\text{card}\,L = 70 + 50 = 120`], [r`Client choisi au hasard : équiprobabilité.`, r`P(L) = \dfrac{120}{200} = 0{,}60`], [r`De même pour $M$ et pour l'intersection.`, r`P(M) = \dfrac{50 + 60}{200} = 0{,}55 \qquad P(L \cap M) = \dfrac{50}{200} = 0{,}25`]] },
    { id: 'lab2b', notion: 'probabilite', enonce: LAB2 + r` On a $P(L) = 0{,}60$, $P(M) = 0{,}55$ et $P(L \cap M) = 0{,}25$. $P(L \cup M)$ et $P(\overline{L} \cap \overline{M})$ valent :`, choix: [r`$0{,}90$ et $0{,}10$`, r`$1{,}15$ et $0$`, r`$0{,}90$ et $0{,}75$`], bonne: 0,
      pourquoi: [r`Poincaré : $0{,}60 + 0{,}55 - 0{,}25 = 0{,}90$. Puis le contraire : $1 - 0{,}90 = 0{,}10$, ce sont les 20 clients hors des deux disques.`, r`Tu as additionné sans retirer l'intersection : 1,15 dépasse 1, ce ne peut pas être une probabilité.`, r`La réunion est juste, mais 0,75 est $1 - P(L \cap M)$. « Aucun des deux » est le contraire de la <b>réunion</b> : $1 - 0{,}90$.`],
      correction: [[r`Formule de Poincaré.`, r`P(L \cup M) = 0{,}60 + 0{,}55 - 0{,}25 = 0{,}90`], [r`De Morgan, puis probabilité du contraire.`, r`P(\overline{L} \cap \overline{M}) = 1 - P(L \cup M) = 0{,}10`], [r`Vérification sur le diagramme : 20 clients sont en dehors des deux disques.`, r`\dfrac{20}{200} = 0{,}10`]] },
    { id: 'ex1b', notion: 'probabilite', enonce: EX1 + r` $P(T \cup B)$ vaut :`, choix: [r`$0{,}62$`, r`$0{,}80$`, r`$0{,}18$`], bonne: 0,
      pourquoi: [r`$P(T) + P(B) - P(T \cap B) = 0{,}30 + 0{,}50 - 0{,}18 = 0{,}62$.`, r`Tu as additionné $0{,}30 + 0{,}50$ sans retirer les 90 salariés qui sont à la fois dans $T$ et dans $B$.`, r`0,18 est $P(T \cap B) = \dfrac{90}{500}$ : « les deux à la fois ». La réunion demande « au moins un des deux ».`],
      correction: [[r`On lit les totaux et la case commune.`, r`P(T) = \dfrac{150}{500} = 0{,}30 \qquad P(B) = \dfrac{250}{500} = 0{,}50 \qquad P(T \cap B) = \dfrac{90}{500} = 0{,}18`], [r`Formule de Poincaré.`, r`P(T \cup B) = 0{,}30 + 0{,}50 - 0{,}18 = 0{,}62`], [r`Vérification par comptage : $90 + 60 + 160 = 310$ salariés sont dans $T$ ou dans $B$.`, r`\dfrac{310}{500} = 0{,}62`]] },

    /* ================= Équiprobabilité ================= */
    { id: 'prof6', num: 806, source: 'prof', fixe: true, notion: 'equiprobabilite', enonce: r`La formule $P(A) = \dfrac{\text{card}\,A}{\text{card}\,\Omega}$ est valable :`,
      choix: [r`pour toute probabilité`, r`en cas d'équiprobabilité sur un univers fini`, r`dès que $\Omega$ est fini`], bonne: 1,
      pourquoi: [r`Non : si les résultats n'ont pas tous la même probabilité, compter les cas ne suffit pas (une loterie a deux issues, mais pas une chance sur deux de gagner).`, r`Proposition 8.2 : c'est le cas $p_i = \dfrac{1}{n}$ pour chaque résultat. La formule ne vaut que dans ce cas.`, r`Un univers fini ne suffit pas : il faut en plus que tous les résultats aient la même probabilité.`] },
    { id: 'e1', notion: 'equiprobabilite', enonce: r`Un billet de loterie est soit gagnant, soit perdant. Peut-on en déduire que la probabilité de gagner est $\dfrac{1}{2}$ ?`, choix: [r`Non : les deux issues ne sont pas équiprobables`, r`Oui : un cas favorable sur deux cas possibles`, r`Oui : dès que l'univers est fini, on divise par le nombre d'issues`], bonne: 0,
      pourquoi: [r`C'est l'exemple du cours : deux issues, mais pas une chance sur deux. La formule « cas favorables sur cas possibles » exige l'équiprobabilité.`, r`Le quotient $\dfrac{\text{card}\,A}{\text{card}\,\Omega}$ ne vaut que si toutes les issues ont la même probabilité. Ce n'est pas le cas d'une loterie.`, r`Univers fini ne veut pas dire équiprobable. Il faut que chaque issue ait la même probabilité.`] },
    { id: 'e2', notion: 'equiprobabilite', enonce: r`On lance deux pièces équilibrées. La probabilité d'obtenir un pile et une face est :`, choix: [r`$\dfrac{1}{2}$`, r`$\dfrac{1}{3}$`, r`$\dfrac{1}{4}$`], bonne: 0,
      pourquoi: [r`Univers équiprobable : $\{PP, PF, FP, FF\}$. Deux cas favorables (PF et FP) sur quatre.`, r`Tu as utilisé l'univers $\{PP, PF, FF\}$, qui n'est pas équiprobable : « un pile et une face » s'obtient de deux façons.`, r`$\dfrac14$ est la probabilité d'un seul des quatre résultats, par exemple PF dans cet ordre. Il faut aussi compter FP.`],
      correction: [[r`On distingue les deux pièces pour avoir un univers équiprobable.`, r`\Omega = \{PP, PF, FP, FF\}`], [r`Cas favorables : PF et FP.`, r`P(\{PF, FP\}) = \dfrac{2}{4} = \dfrac{1}{2}`]] },
    { id: 'e3', notion: 'equiprobabilite', enonce: r`Une question de QCM propose 3 réponses, dont une seule est juste. Un étudiant qui a révisé y répond. Peut-on dire que la probabilité qu'il réponde juste est $\dfrac13$ ?`, choix: [r`Non : $\dfrac13$ suppose qu'il choisit au hasard, avec des réponses équiprobables`, r`Oui : un cas favorable sur trois cas possibles, d'où la probabilité $\dfrac{\text{card}\,A}{\text{card}\,\Omega} = \dfrac13$`, r`Oui : une seule des trois réponses est juste, et l'étudiant n'en choisit qu'une`], bonne: 0,
      pourquoi: [r`La formule $\dfrac{\text{card}\,A}{\text{card}\,\Omega}$ ne vaut que si les issues sont équiprobables. Un étudiant qui a révisé ne choisit pas au hasard.`, r`Compter les cas favorables et possibles ne suffit pas : il faut d'abord que chaque réponse ait la même probabilité d'être choisie.`, r`Qu'une seule réponse soit juste donne un cas favorable, mais la probabilité dépend de la façon de choisir, ici pas au hasard.`] },
    { id: 'e4', notion: 'equiprobabilite', enonce: r`Sur un univers fini $\Omega = \{\omega_1, \dots, \omega_n\}$, des nombres $p_1, \dots, p_n$ définissent une probabilité (avec $P(\{\omega_i\}) = p_i$) si, et seulement si :`, choix: [r`$p_i \ge 0$ pour tout $i$ et $p_1 + \cdots + p_n = 1$`, r`$p_i = \dfrac{1}{n}$ pour tout $i$`, r`$p_i > 0$ pour tout $i$ et $p_1 \times \cdots \times p_n = 1$`], bonne: 0,
      pourquoi: [r`Proposition 8.2 : des nombres positifs ou nuls de somme 1. On a alors $P(A) = \sum_{\omega_i \in A} p_i$.`, r`$p_i = \dfrac{1}{n}$ est seulement le cas particulier de l'équiprobabilité : ce n'est pas obligatoire. D'autres choix sont possibles, par exemple 0,1 ; 0,3 ; 0,6.`, r`C'est la <b>somme</b> qui doit valoir 1, pas le produit.`] },
    { id: 'eg1', notion: 'equiprobabilite', gen: () => {
      let n, m, strict, ch, k;
      do {
        n = tirer([20, 25, 30, 40, 50]); m = entier(5, n - 5); strict = Math.random() < .5;
        k = strict ? [n - m, m, n - m + 1] : [n - m + 1, n - m, m - 1];
        ch = k.map(x => r`$\dfrac{${x}}{${n}}$`);
      } while (!distincts(ch));
      return { enonce: r`Une urne contient ${n} jetons numérotés de 1 à ${n}. On tire un jeton au hasard. La probabilité que son numéro soit ${strict ? 'strictement supérieur à' : 'au moins égal à'} ${m} est :`, choix: ch, bonne: 0,
        pourquoi: strict
          ? [r`Cas favorables : les numéros de ${m + 1} à ${n}, soit $${n} - ${m} = ${n - m}$ jetons sur ${n}.`, r`Tu as compté les numéros de 1 à ${m} : ce sont ceux qui ne conviennent pas.`, r`« Strictement supérieur à ${m} » exclut le numéro ${m} lui-même : on compte de ${m + 1} à ${n}.`]
          : [r`Cas favorables : les numéros de ${m} à ${n}, soit $${n} - ${m} + 1 = ${n - m + 1}$ jetons sur ${n}.`, r`« Au moins égal à ${m} » inclut le numéro ${m} : de ${m} à ${n}, il y a $${n} - ${m} + 1$ numéros, pas $${n} - ${m}$.`, r`Tu as compté les numéros de 1 à ${m - 1} : ce sont ceux qui ne conviennent pas.`],
        correction: [[r`Tirage au hasard : les ${n} jetons sont équiprobables.`, r`\text{card}\,\Omega = ${n}`], [r`On compte les numéros favorables, de ${strict ? m + 1 : m} à ${n}.`, r`\text{card}\,A = ${k[0]}`], [r`Cas favorables sur cas possibles.`, r`P(A) = \dfrac{${k[0]}}{${n}} ${eq(k[0] / n)} ${fr(k[0] / n, 3)}`]] };
    } },
    { id: 'eg2', notion: 'equiprobabilite', gen: () => {
      const s = entier(3, 11), w = 6 - Math.abs(s - 7);
      const couples = []; for (let i = 1; i <= 6; i++) if (s - i >= 1 && s - i <= 6) couples.push(`(${i},${s - i})`);
      return { enonce: r`On lance deux dés équilibrés, un rouge et un bleu. La probabilité que la somme des deux résultats soit égale à ${s} est :`, choix: [r`$\dfrac{${w}}{36}$`, r`$\dfrac{1}{11}$`, r`$\dfrac{1}{36}$`], bonne: 0,
        pourquoi: [r`Sur les 36 couples équiprobables, ${w} donnent la somme ${s} : $${couples.join(r`,\,`)}$.`, r`Il y a bien 11 sommes possibles (de 2 à 12), mais elles ne sont pas équiprobables : on ne peut pas diviser par 11. Il faut revenir aux 36 couples.`, r`$\dfrac{1}{36}$ est la probabilité d'un seul couple. Plusieurs couples donnent la somme ${s}.`],
        correction: [[r`Univers équiprobable : les couples (rouge, bleu).`, r`\text{card}\,\Omega = 6 \times 6 = 36`], [r`On liste les couples de somme ${s}.`, r`${couples.join(r`,\,`)}`], [r`Cas favorables sur cas possibles.`, r`P = \dfrac{${w}}{36} ${pgcd(w, 36) > 1 ? `= ${frac(w, 36)} ` : ''}\approx ${fr(w / 36, 3)}`]] };
    } },
    { id: 'eg3', notion: 'equiprobabilite', gen: () => {
      const [p1, p2, p3] = tirer([[10, 30, 60], [15, 25, 60], [20, 30, 50], [5, 25, 70], [10, 20, 70], [25, 35, 40], [5, 15, 80]]), pas = Math.random() < .5;
      const bon = pas ? p2 + p3 : p1 + p2, seul = pas ? p3 : p1;
      return { enonce: r`Un client donne son avis : insatisfait avec la probabilité $${pc(p1)}$, neutre avec la probabilité $${pc(p2)}$, satisfait avec la probabilité $${pc(p3)}$. La probabilité qu'il ne soit pas ${pas ? 'insatisfait' : 'satisfait'} est :`, choix: [`$${pc(bon)}$`, r`$\dfrac{2}{3}$`, `$${pc(seul)}$`], bonne: 0,
        pourquoi: [pas ? r`« Pas insatisfait » = neutre ou satisfait : $${pc(p2)} + ${pc(p3)} = ${pc(bon)}$ (ou $1 - ${pc(p1)}$).` : r`« Pas satisfait » = insatisfait ou neutre : $${pc(p1)} + ${pc(p2)} = ${pc(bon)}$ (ou $1 - ${pc(p3)}$).`,
          r`Deux résultats favorables sur trois : ce calcul n'est permis qu'en cas d'équiprobabilité. Ici les trois avis n'ont pas la même probabilité, il faut additionner les $p_i$.`,
          r`Tu n'as gardé qu'un seul des deux avis qui conviennent. « Pas ${pas ? 'insatisfait' : 'satisfait'} » regroupe deux résultats.`],
        correction: [[r`Les trois probabilités ont bien pour somme 1, mais elles ne sont pas égales : pas d'équiprobabilité.`, r`${pc(p1)} + ${pc(p2)} + ${pc(p3)} = 1`], [r`On additionne les probabilités des résultats qui composent l'événement.`, r`P = ${pc(pas ? p2 : p1)} + ${pc(pas ? p3 : p2)} = ${pc(bon)}`]] };
    } },
    { id: 'lab1a', notion: 'equiprobabilite', enonce: LAB1 + r` Un univers $\Omega$ sur lequel il y a équiprobabilité est :`, choix: [r`l'ensemble des couples (rouge, bleu), avec $\text{card}\,\Omega = 36$`, r`l'ensemble des sommes $\{2, 3, \dots, 12\}$, avec $\text{card}\,\Omega = 11$`, r`l'ensemble des couples (rouge, bleu), avec $\text{card}\,\Omega = 12$`], bonne: 0,
      pourquoi: [r`Chaque dé a 6 faces équiprobables : $6 \times 6 = 36$ couples, tous de probabilité $\dfrac{1}{36}$.`, r`Les sommes ne sont pas équiprobables : la somme 2 ne s'obtient que par $(1,1)$, la somme 7 de six façons.`, r`Principe multiplicatif : on multiplie les possibilités, $6 \times 6 = 36$, on ne les additionne pas.`] },
    { id: 'lab1b', notion: 'equiprobabilite', enonce: LAB1 + r` $P(A)$ vaut :`, choix: [r`$\dfrac{6}{36} = \dfrac{1}{6}$`, r`$\dfrac{1}{11}$`, r`$\dfrac{3}{36} = \dfrac{1}{12}$`], bonne: 0,
      pourquoi: [r`Six couples donnent la somme 7 : $(1,6), (2,5), (3,4), (4,3), (5,2), (6,1)$.`, r`Les 11 sommes possibles ne sont pas équiprobables : on ne peut pas répondre « une sur onze ».`, r`Tu n'as compté que $1+6$, $2+5$ et $3+4$. Les dés sont distingués : $(1,6)$ et $(6,1)$ sont deux résultats différents.`],
      correction: [[r`Univers : les 36 couples (rouge, bleu), équiprobables.`, r`\text{card}\,\Omega = 36`], [r`Couples de somme 7.`, r`A = \{(1,6), (2,5), (3,4), (4,3), (5,2), (6,1)\}`], [r`Cas favorables sur cas possibles.`, r`P(A) = \dfrac{6}{36} = \dfrac{1}{6} \approx 0{,}167`]] },
    { id: 'lab1e', notion: 'equiprobabilite', enonce: LAB1 + r` $P(B)$ vaut :`, choix: [r`$\dfrac{11}{36}$`, r`$\dfrac{12}{36} = \dfrac{1}{3}$`, r`$\dfrac{1}{6}$`], bonne: 0,
      pourquoi: [r`6 couples avec un 6 rouge, 6 avec un 6 bleu, mais $(6,6)$ est compté deux fois : $6 + 6 - 1 = 11$. Ou par le contraire : $1 - \dfrac{25}{36}$.`, r`Tu as compté $6 + 6 = 12$ couples, mais le couple $(6,6)$ a été compté deux fois.`, r`$\dfrac16$ est la probabilité qu'<b>un</b> dé donné tombe sur 6. Ici il y a deux dés, et l'un ou l'autre peut donner 6.`],
      correction: [[r`« Au moins un 6 » : on passe par le contraire, « aucun 6 ». Chaque dé a alors 5 faces possibles.`, r`\text{card}\,\overline{B} = 5 \times 5 = 25`], [r`Probabilité du contraire.`, r`P(B) = 1 - \dfrac{25}{36} = \dfrac{11}{36} \approx 0{,}306`], [r`Et l'intersection $A \cap B$ (somme 7 avec un 6) ne contient que $(1,6)$ et $(6,1)$.`, r`P(A \cap B) = \dfrac{2}{36} = \dfrac{1}{18}`]] },
    { id: 'lab1f', notion: 'equiprobabilite', enonce: r`On lance deux dés équilibrés. Sur l'univers des sommes $\Omega' = \{2, 3, \dots, 12\}$, les issues ne sont pas équiprobables parce que :`, choix: [r`la somme 2 s'obtient d'une seule façon, la somme 7 de six façons`, r`il y a 11 sommes possibles, un nombre impair`, r`les deux dés ne sont pas indépendants`], bonne: 0,
      pourquoi: [r`$P(\text{somme} = 2) = \dfrac{1}{36}$ (seulement $(1,1)$) alors que $P(\text{somme} = 7) = \dfrac{6}{36}$.`, r`Le nombre d'issues n'a aucune importance. Ce qui compte, c'est que chaque somme ne correspond pas au même nombre de couples.`, r`Les deux dés sont bien indépendants. Le problème est ailleurs : plusieurs couples donnent la même somme.`] },

    /* ================= Probabilité conditionnelle ================= */
    { id: 'prof3', num: 803, source: 'prof', fixe: true, notion: 'conditionnelle', enonce: r`Si $P(B) > 0$, la probabilité $P(A \mid B)$ est égale à :`,
      choix: [r`$\dfrac{P(A \cap B)}{P(B)}$`, r`$\dfrac{P(A \cap B)}{P(A)}$`, r`$\dfrac{P(A)}{P(B)}$`], bonne: 0,
      pourquoi: [r`Définition 8.3 : on divise par la probabilité de l'événement connu, celui qui est écrit après la barre.`, r`En divisant par $P(A)$, on obtient $P(B \mid A)$ : le conditionnement est inversé.`, r`Il manque l'intersection au numérateur : seule la part de $A$ située dans $B$ compte.`] },
    { id: 'c1', notion: 'conditionnelle', enonce: r`On lance un dé équilibré. Sachant que le résultat est pair, la probabilité qu'il soit supérieur ou égal à 4 est :`, choix: [r`$\dfrac{2}{3}$`, r`$\dfrac{1}{2}$`, r`$\dfrac{1}{3}$`], bonne: 0,
      pourquoi: [r`L'information « pair » réduit l'univers à $\{2, 4, 6\}$, et 4 et 6 y sont favorables : $\dfrac23$.`, r`$\dfrac12 = \dfrac36$ est la probabilité d'avoir au moins 4 <b>sans</b> information. Sachant « pair », l'univers n'a plus que 3 issues.`, r`$\dfrac13 = \dfrac26$ est $P(\text{pair et} \ge 4)$, calculée sur les 6 issues. Il faut diviser par $P(\text{pair}) = \dfrac12$.`],
      correction: [[r`Formule de la probabilité conditionnelle.`, r`P(A \mid B) = \dfrac{P(A \cap B)}{P(B)} = \dfrac{2/6}{3/6} = \dfrac{2}{3}`]] },
    { id: 'c2', notion: 'conditionnelle', enonce: r`Si $P(B) > 0$, alors $P(\overline{A} \mid B)$ est égale à :`, choix: [r`$1 - P(A \mid B)$`, r`$1 - P(A \mid \overline{B})$`, r`$P(A \mid \overline{B})$`], bonne: 0,
      pourquoi: [r`Proposition 8.3 : $P(\cdot \mid B)$ est une probabilité, donc la règle du contraire s'applique, avec la même condition $B$.`, r`La condition a changé : $\overline{B}$ est un autre univers. Le contraire se prend sur l'événement avant la barre, en gardant $B$.`, r`Mettre la barre sur $B$ au lieu de $A$ change complètement la question : on se placerait hors de $B$.`] },
    { id: 'c3', notion: 'conditionnelle', enonce: r`La formule des probabilités composées s'écrit (avec $P(A) > 0$) :`, choix: [r`$P(A \cap B) = P(A)\,P(B \mid A)$`, r`$P(A \cap B) = P(A)\,P(A \mid B)$`, r`$P(A \cap B) = P(A) + P(B \mid A)$`], bonne: 0,
      pourquoi: [r`La probabilité du premier événement, fois celle du second sachant le premier.`, r`Les deux facteurs doivent « s'enchaîner » : avec $P(A)$ on prend $P(B \mid A)$ ; avec $P(B)$ on prend $P(A \mid B)$.`, r`Le long d'un chemin, on <b>multiplie</b>. On n'additionne que des chemins différents.`] },
    { id: 'c4', notion: 'conditionnelle', enonce: r`$M$ = « le client a l'offre premium », $R$ = « le client renouvelle ». $P(R \mid M)$ est :`, choix: [r`la part des clients premium qui renouvellent`, r`la part des clients premium parmi ceux qui renouvellent`, r`la part des clients qui sont premium et qui renouvellent`], bonne: 0,
      pourquoi: [r`On se place parmi les clients premium ($M$, après la barre) et on regarde ceux qui renouvellent.`, r`Ça, c'est $P(M \mid R)$ : on se placerait parmi ceux qui renouvellent. Le cours demande de ne pas confondre les deux.`, r`Ça, c'est $P(M \cap R)$, calculée sur l'ensemble des clients, sans se restreindre aux premium.`] },
    { id: 'c5', notion: 'conditionnelle', enonce: r`Un lot de 20 articles en contient 16 conformes. On prélève deux articles sans remise. Sachant que le premier est conforme, la probabilité que le second le soit est :`, choix: [r`$\dfrac{15}{19}$`, r`$\dfrac{16}{20}$`, r`$\dfrac{15}{20}$`], bonne: 0,
      pourquoi: [r`Après un premier article conforme, il reste 15 conformes sur 19 articles.`, r`Ce serait vrai avec remise. Sans remise, le lot a changé : un article conforme en moins.`, r`Le nombre de conformes a bien baissé, mais le total aussi : il ne reste que 19 articles.`] },
    { id: 'cg1', notion: 'conditionnelle', gen: () => {
      const [L, C, x, y, quoi] = tirer([
        [['Offre premium ($M$)', r`Offre standard ($\overline{M}$)`], ['Renouvelle ($R$)', r`Ne renouvelle pas ($\overline{R}$)`], 'M', 'R', 'clients'],
        [['Télétravail ($T$)', r`Pas de télétravail ($\overline{T}$)`], ['Prime ($B$)', r`Pas de prime ($\overline{B}$)`], 'T', 'B', 'salariés'],
        [['Achat en ligne ($L$)', r`Achat en magasin ($\overline{L}$)`], ['Satisfait ($S$)', r`Insatisfait ($\overline{S}$)`], 'L', 'S', 'clients']]);
      let a, b, c, d; do { a = 10 * entier(2, 12); b = 10 * entier(2, 12); c = 10 * entier(2, 12); d = 10 * entier(2, 12); } while (b === c);
      const N = a + b + c + d, ligne = Math.random() < .5;                      // ligne : on conditionne par la ligne x
      const [haut, bas] = ligne ? [y, x] : [x, y], [den, autre] = ligne ? [a + b, a + c] : [a + c, a + b];
      const f = (n, m) => r`$\dfrac{${n}}{${m}} ${eq(n / m)} ${fr(n / m, 3)}$`;
      return { enonce: `Voici la répartition de ${N} ${quoi}.${croise(L, C, [a, b, c, d])}On en choisit un au hasard. $P(${haut} \\mid ${bas})$ vaut :`, choix: [f(a, den), f(a, autre), f(a, N)], bonne: 0,
        pourquoi: [r`On sait que $${bas}$ est réalisé : on se restreint aux ${den} ${quoi} de la ${ligne ? 'ligne' : 'colonne'} $${bas}$, dont ${a} sont aussi dans $${haut}$.`,
          r`Tu as divisé par le total de $${haut}$ : c'est $P(${bas} \mid ${haut})$, le conditionnement inversé. L'événement connu est $${bas}$, on divise par son effectif, ${den}.`,
          r`En divisant par ${N}, on obtient $P(${x} \cap ${y})$, calculée sur tout le monde. « Sachant $${bas}$ » restreint l'univers aux ${den} ${quoi} de $${bas}$.`],
        correction: [[r`L'événement connu est $${bas}$ : on lit son total.`, r`\text{card}\,${bas} = ${den}`], [r`Parmi eux, ceux qui sont aussi dans $${haut}$ : la case commune.`, r`\text{card}\,(${x} \cap ${y}) = ${a}`], [r`On divise.`, r`P(${haut} \mid ${bas}) = \dfrac{${a}/${N}}{${den}/${N}} = \dfrac{${a}}{${den}} ${eq(a / den)} ${fr(a / den, 3)}`]] };
    } },
    { id: 'cg2', notion: 'conditionnelle', gen: () => {
      let a, b, i, ch;
      do { b = tirer([50, 60, 80]); a = tirer([30, 40, 45]); i = tirer([10, 12, 15, 20, 24]); ch = [dec(i / b), dec(i / a), dec(a / b)]; } while (!distincts(ch) || a + b - i > 100);   // sinon P(A ∪ B) dépasserait 1
      return { enonce: r`On donne $P(A) = ${pc(a)}$, $P(B) = ${pc(b)}$ et $P(A \cap B) = ${pc(i)}$. Alors $P(A \mid B)$ vaut${eq(i / b) === '=' ? '' : ' environ'} :`, choix: ch, bonne: 0,
        pourquoi: [r`$P(A \mid B) = \dfrac{P(A \cap B)}{P(B)} = \dfrac{${pc(i)}}{${pc(b)}}$.`, r`Tu as divisé par $P(A)$ : c'est $P(B \mid A)$. On divise par la probabilité de l'événement connu, celui qui est après la barre.`, r`Tu as divisé $P(A)$ par $P(B)$ : il faut l'intersection au numérateur, seule la part de $A$ située dans $B$ compte.`],
        correction: [[r`Définition de la probabilité conditionnelle.`, r`P(A \mid B) = \dfrac{P(A \cap B)}{P(B)}`], [r`On remplace.`, r`P(A \mid B) = \dfrac{${pc(i)}}{${pc(b)}} ${eq(i / b)} ${fr(i / b, 3)}`]] };
    } },
    { id: 'cg3', notion: 'conditionnelle', gen: () => {
      const a = tirer([20, 25, 30, 40]), c = tirer([60, 70, 75, 80, 90]);
      return { enonce: r`${a} % des clients ont l'offre premium ($M$). Parmi les clients premium, ${c} % renouvellent leur abonnement ($R$). La probabilité qu'un client choisi au hasard soit premium <b>et</b> renouvelle est :`, choix: [dec(a * c / 10000, 4), `$${pc(c)}$`, `$${pc(a)}$`], bonne: 0,
        pourquoi: [r`Probabilités composées : $P(M \cap R) = P(M)\,P(R \mid M) = ${pc(a)} \times ${pc(c)}$.`, r`${c} % est $P(R \mid M)$ : la part de ceux qui renouvellent <b>parmi les premium</b>. Pour « premium et renouvelle » sur l'ensemble des clients, il faut multiplier par $P(M)$.`, r`${a} % est $P(M)$ : tous les clients premium, qu'ils renouvellent ou non.`],
        correction: [[r`On traduit : la part est une probabilité simple, le « parmi » une probabilité conditionnelle.`, r`P(M) = ${pc(a)} \qquad P(R \mid M) = ${pc(c)}`], [r`Probabilités composées.`, r`P(M \cap R) = P(M)\,P(R \mid M) = ${pc(a)} \times ${pc(c)} = ${fr(a * c / 10000, 4)}`]] };
    } },
    { id: 'cg4', notion: 'conditionnelle', gen: () => {
      const N = tirer([10, 12, 15, 20]), d = tirer([2, 3, 4]), k = N - d;
      const v = k * (k - 1) / (N * (N - 1));
      return { enonce: r`Un lot de ${N} articles en contient ${d} défectueux. On en prélève 2 au hasard, <b>sans remise</b>. La probabilité que les deux soient conformes est :`,
        choix: [r`$\dfrac{${k}}{${N}} \times \dfrac{${k - 1}}{${N - 1}} ${eq(v)} ${fr(v, 3, true)}$`, r`$\dfrac{${k}}{${N}} \times \dfrac{${k}}{${N}} ${eq((k / N) ** 2)} ${fr((k / N) ** 2, 3, true)}$`, r`$\dfrac{${k}}{${N}} \times \dfrac{${k - 1}}{${N}} ${eq(k * (k - 1) / N ** 2)} ${fr(k * (k - 1) / N ** 2, 3, true)}$`], bonne: 0,
        pourquoi: [r`Il y a ${k} conformes sur ${N}. Après un premier conforme, il en reste ${k - 1} sur ${N - 1}.`, r`C'est le calcul <b>avec</b> remise. Sans remise, le deuxième tirage se fait dans un lot qui a perdu un article conforme.`, r`Le nombre de conformes a bien diminué, mais le nombre total d'articles aussi : il n'en reste que ${N - 1}.`],
        correction: [[r`Nombre d'articles conformes.`, r`${N} - ${d} = ${k}`], [r`Premier tirage.`, r`P(C_1) = \dfrac{${k}}{${N}}`], [r`Deuxième tirage, sachant le premier conforme : un conforme de moins, un article de moins.`, r`P(C_2 \mid C_1) = \dfrac{${k - 1}}{${N - 1}}`], [r`Probabilités composées.`, r`P(C_1 \cap C_2) = \dfrac{${k}}{${N}} \times \dfrac{${k - 1}}{${N - 1}} = ${frac(k * (k - 1), N * (N - 1))} ${eq(v)} ${fr(v, 3, true)}`]] };
    } },
    { id: 'cg5', notion: 'conditionnelle', gen: () => {
      let x, y, ch;
      do { x = tirer([60, 70, 75, 80, 85, 90]); y = tirer([40, 45, 50, 55, 65]); ch = [`$${pc(100 - x)}$`, `$${pc(100 - y)}$`, `$${pc(x)}$`]; } while (!distincts(ch));
      return { enonce: r`$M$ = « le client a l'offre premium », $R$ = « il renouvelle ». On sait que $P(R) = ${pc(y)}$ et $P(R \mid M) = ${pc(x)}$. La probabilité qu'un client premium <b>ne renouvelle pas</b>, $P(\overline{R} \mid M)$, vaut :`, choix: ch, bonne: 0,
        pourquoi: [r`$P(\cdot \mid M)$ est une probabilité : $P(\overline{R} \mid M) = 1 - P(R \mid M) = 1 - ${pc(x)}$.`, r`$1 - P(R)$ est $P(\overline{R})$, calculée sur tous les clients. Ici on reste parmi les clients premium : on part de $P(R \mid M)$.`, r`C'est $P(R \mid M)$ : la probabilité qu'un client premium renouvelle. On demande le contraire.`] };
    } },
    { id: 'ex1a', notion: 'conditionnelle', enonce: EX1 + r` $P(T)$ et $P(T \cap B)$ valent :`, choix: [r`$0{,}30$ et $0{,}18$`, r`$0{,}30$ et $0{,}60$`, r`$0{,}18$ et $0{,}30$`], bonne: 0,
      pourquoi: [r`$P(T) = \dfrac{150}{500}$ (total de la ligne $T$) et $P(T \cap B) = \dfrac{90}{500}$ (case commune).`, r`0,60 est $\dfrac{90}{150}$, c'est-à-dire $P(B \mid T)$. L'intersection se calcule sur les 500 salariés.`, r`Les deux valeurs sont inversées : $T$ regroupe 150 salariés, l'intersection seulement 90.`],
      correction: [[r`$P(T)$ : le total de la ligne $T$, sur 500.`, r`P(T) = \dfrac{150}{500} = 0{,}30`], [r`$P(T \cap B)$ : la case à l'intersection de la ligne $T$ et de la colonne $B$, sur 500.`, r`P(T \cap B) = \dfrac{90}{500} = 0{,}18`]] },
    { id: 'ex1c', notion: 'conditionnelle', enonce: EX1 + r` $P(B \mid T)$ vaut :`, choix: [r`$\dfrac{90}{150} = 0{,}60$`, r`$\dfrac{90}{250} = 0{,}36$`, r`$\dfrac{90}{500} = 0{,}18$`], bonne: 0,
      pourquoi: [r`On sait que le salarié a demandé le télétravail : on se restreint aux 150 salariés de la ligne $T$, dont 90 ont reçu une prime.`, r`Tu as divisé par le total de $B$ : c'est $P(T \mid B)$. L'événement connu est $T$.`, r`C'est $P(T \cap B)$, sur l'ensemble des 500 salariés. « Sachant $T$ » restreint aux 150 de la ligne $T$.`],
      correction: [[r`Définition.`, r`P(B \mid T) = \dfrac{P(T \cap B)}{P(T)}`], [r`On remplace, ou on lit directement dans la ligne $T$.`, r`P(B \mid T) = \dfrac{0{,}18}{0{,}30} = \dfrac{90}{150} = 0{,}60`]] },
    { id: 'ex1d', notion: 'conditionnelle', enonce: EX1 + r` $P(T \mid B)$ vaut :`, choix: [r`$\dfrac{90}{250} = 0{,}36$`, r`$\dfrac{90}{150} = 0{,}60$`, r`$\dfrac{150}{500} = 0{,}30$`], bonne: 0,
      pourquoi: [r`On sait que le salarié a reçu une prime : on se restreint aux 250 salariés de la colonne $B$, dont 90 ont demandé le télétravail.`, r`Tu as divisé par le total de $T$ : c'est $P(B \mid T)$. L'événement connu est $B$.`, r`C'est $P(T)$, sans tenir compte de l'information « il a reçu une prime ».`],
      correction: [[r`Définition.`, r`P(T \mid B) = \dfrac{P(T \cap B)}{P(B)}`], [r`On remplace, ou on lit directement dans la colonne $B$.`, r`P(T \mid B) = \dfrac{0{,}18}{0{,}50} = \dfrac{90}{250} = 0{,}36`]] },
    { id: 'lab2c', notion: 'conditionnelle', enonce: LAB2 + r` $P(L \mid M)$ vaut :`, choix: [r`$\dfrac{50}{110} \approx 0{,}455$`, r`$\dfrac{50}{120} \approx 0{,}417$`, r`$\dfrac{50}{200} = 0{,}25$`], bonne: 0,
      pourquoi: [r`Parmi les 110 clients qui ont acheté en magasin ($50 + 60$), 50 ont aussi acheté en ligne.`, r`Tu as divisé par l'effectif de $L$ (120) : c'est $P(M \mid L)$. L'événement connu est $M$.`, r`C'est $P(L \cap M)$, sur les 200 clients. « Sachant $M$ » restreint aux 110 clients de $M$.`],
      correction: [[r`Effectif de l'événement connu, $M$.`, r`\text{card}\,M = 50 + 60 = 110`], [r`Parmi eux, ceux qui ont aussi acheté en ligne.`, r`P(L \mid M) = \dfrac{50}{110} = \dfrac{5}{11} \approx 0{,}455`], [r`Interprétation : environ 45,5 % des clients du magasin ont aussi acheté en ligne.`, '']] },
    { id: 'lab2d', notion: 'conditionnelle', enonce: LAB2 + r` $P(M \mid L) = \dfrac{50}{120} \approx 0{,}417$. Comment l'interpréter ?`, choix: [r`Environ 41,7 % des clients qui ont acheté en ligne ont aussi acheté en magasin`, r`Environ 41,7 % des clients qui ont acheté en magasin ont aussi acheté en ligne`, r`Environ 41,7 % des clients ont acheté en ligne et en magasin`], bonne: 0,
      pourquoi: [r`On se place parmi les acheteurs en ligne ($L$, après la barre), et on y regarde la part de ceux qui ont acheté en magasin.`, r`C'est l'interprétation de $P(L \mid M) = \dfrac{50}{110} \approx 0{,}455$ : on se placerait parmi les clients du magasin.`, r`« En ligne et en magasin » sur l'ensemble des clients, c'est $P(L \cap M) = 0{,}25$.`] },
    { id: 'lab3a', notion: 'conditionnelle', enonce: LAB3 + r` Le tirage est <b>sans remise</b>. La probabilité que les deux téléphones soient conformes est :`, choix: [r`$\dfrac{9}{12} \times \dfrac{8}{11} = \dfrac{6}{11} \approx 0{,}545$`, r`$\dfrac{9}{12} \times \dfrac{9}{12} = \dfrac{9}{16} \approx 0{,}563$`, r`$\dfrac{9}{12} \times \dfrac{8}{12} = \dfrac{1}{2}$`], bonne: 0,
      pourquoi: [r`9 conformes sur 12, puis 8 conformes sur les 11 téléphones restants.`, r`C'est le calcul avec remise. Sans remise, le carton a perdu un téléphone conforme avant le second tirage.`, r`Après le premier tirage, il ne reste que 11 téléphones dans le carton, pas 12.`],
      correction: [[r`Téléphones conformes.`, r`12 - 3 = 9`], [r`Premier téléphone conforme.`, r`P(C_1) = \dfrac{9}{12}`], [r`Second conforme, sachant le premier conforme.`, r`P(C_2 \mid C_1) = \dfrac{8}{11}`], [r`Probabilités composées.`, r`P(C_1 \cap C_2) = \dfrac{9}{12} \times \dfrac{8}{11} = \dfrac{72}{132} = \dfrac{6}{11} \approx 0{,}545`]] },
    { id: 'lab3b', notion: 'conditionnelle', enonce: LAB3 + r` Le tirage est <b>sans remise</b>. La probabilité qu'<b>exactement un</b> des deux téléphones soit défectueux est :`, choix: [r`$\dfrac{9}{22} \approx 0{,}409$`, r`$\dfrac{9}{44} \approx 0{,}205$`, r`$\dfrac{1}{22} \approx 0{,}045$`], bonne: 0,
      pourquoi: [r`Deux chemins : conforme puis défectueux ($\tfrac{9}{12} \times \tfrac{3}{11}$) ou défectueux puis conforme ($\tfrac{3}{12} \times \tfrac{9}{11}$). Chacun vaut $\tfrac{27}{132}$, total $\tfrac{54}{132} = \tfrac{9}{22}$.`, r`Tu n'as compté qu'un seul des deux chemins. Le téléphone défectueux peut être le premier <b>ou</b> le second.`, r`$\dfrac{1}{22}$ est la probabilité que les <b>deux</b> soient défectueux : $\tfrac{3}{12} \times \tfrac{2}{11}$.`],
      correction: [[r`Chemin 1 : conforme puis défectueux.`, r`\dfrac{9}{12} \times \dfrac{3}{11} = \dfrac{27}{132}`], [r`Chemin 2 : défectueux puis conforme.`, r`\dfrac{3}{12} \times \dfrac{9}{11} = \dfrac{27}{132}`], [r`Deux chemins incompatibles : on additionne.`, r`\dfrac{54}{132} = \dfrac{9}{22} \approx 0{,}409`], [r`Les deux défectueux.`, r`\dfrac{3}{12} \times \dfrac{2}{11} = \dfrac{6}{132} = \dfrac{1}{22} \approx 0{,}045`], [r`Vérification : les trois cas (0, 1 ou 2 défectueux) forment un système complet.`, r`\dfrac{12}{22} + \dfrac{9}{22} + \dfrac{1}{22} = 1`]] },
    { id: 'lab3c', notion: 'conditionnelle', enonce: LAB3 + r` Le tirage est <b>sans remise</b> et la probabilité que les deux soient conformes vaut $\dfrac{6}{11}$. La probabilité qu'<b>au moins un</b> téléphone soit défectueux est :`, choix: [r`$\dfrac{5}{11} \approx 0{,}455$`, r`$\dfrac{9}{22} \approx 0{,}409$`, r`$\dfrac{1}{2}$`], bonne: 0,
      pourquoi: [r`« Au moins un défectueux » est le contraire de « les deux conformes » : $1 - \dfrac{6}{11}$.`, r`$\dfrac{9}{22}$ est la probabilité d'<b>exactement</b> un défectueux. « Au moins un » inclut aussi le cas où les deux le sont : $\dfrac{9}{22} + \dfrac{1}{22}$.`, r`Tu as additionné $\tfrac{3}{12} + \tfrac{3}{12}$. On ne peut pas additionner ainsi : les deux tirages ne sont pas incompatibles. Passe par le contraire.`],
      correction: [[r`Le contraire de « au moins un défectueux » est « aucun défectueux », c'est-à-dire les deux conformes.`, r`P(\text{au moins un}) = 1 - P(C_1 \cap C_2)`], [r`On remplace.`, r`1 - \dfrac{6}{11} = \dfrac{5}{11} \approx 0{,}455`], [r`Vérification avec les cas « exactement un » et « deux ».`, r`\dfrac{9}{22} + \dfrac{1}{22} = \dfrac{10}{22} = \dfrac{5}{11}`]] },

    /* ================= Probabilités totales et Bayes ================= */
    { id: 'prof5', num: 805, source: 'prof', fixe: true, notion: 'bayes', enonce: r`La formule des probabilités totales s'applique à des événements $A_1, \dots, A_n$ (de probabilités non nulles) qui :`,
      choix: [r`forment un système complet`, r`sont mutuellement indépendants`, r`ont la même probabilité`], bonne: 0,
      pourquoi: [r`Proposition 8.5 : il faut des événements deux à deux incompatibles dont la réunion est $\Omega$, pour découper $B$ sans trou ni chevauchement.`, r`L'indépendance n'a rien à voir : les cas d'un système complet sont au contraire incompatibles (un seul est réalisé à la fois).`, r`Les cas peuvent avoir des probabilités différentes (50 %, 30 %, 20 % dans l'exemple des fournisseurs). Ce qui compte, c'est qu'ils forment une partition de $\Omega$.`] },
    { id: 'b1', notion: 'bayes', enonce: r`Des événements $A_1, \dots, A_n$ forment un système complet s'ils sont :`, choix: [r`deux à deux incompatibles, et de réunion $\Omega$`, r`deux à deux indépendants, et de réunion $\Omega$`, r`deux à deux incompatibles, et de même probabilité`], bonne: 0,
      pourquoi: [r`Définition 8.4 : ils forment une partition de $\Omega$. Un et un seul d'entre eux est réalisé.`, r`Il faut « incompatibles », pas « indépendants » : deux cas d'un système complet ne peuvent jamais être réalisés ensemble.`, r`Rien n'impose la même probabilité. Il faut en revanche que leur réunion soit $\Omega$ : aucun résultat oublié.`] },
    { id: 'b2', notion: 'bayes', enonce: r`Avec le système complet $\{A, \overline{A}\}$, la formule des probabilités totales donne $P(B) =$`, choix: [r`$P(A)\,P(B \mid A) + P(\overline{A})\,P(B \mid \overline{A})$`, r`$P(B \mid A) + P(B \mid \overline{A})$`, r`$P(A)\,P(A \mid B) + P(\overline{A})\,P(\overline{A} \mid B)$`], bonne: 0,
      pourquoi: [r`Deux chemins mènent à $B$ : par $A$ et par $\overline{A}$. On multiplie le long de chacun, puis on additionne.`, r`Il manque les poids $P(A)$ et $P(\overline{A})$ : chaque probabilité conditionnelle doit être multipliée par la probabilité de son cas.`, r`Les conditionnelles sont à l'envers : il faut $P(B \mid A)$ (probabilité de $B$ dans le cas $A$), pas $P(A \mid B)$.`] },
    { id: 'b3', notion: 'bayes', enonce: r`Score de crédit : 8 % des dossiers sont à risque ($R$), et après une alerte ($A$), $P(R \mid A) \approx 0{,}44$. Quelle phrase est juste ?`, choix: [r`0,08 est la probabilité a priori, 0,44 la probabilité a posteriori`, r`0,44 est la probabilité a priori, 0,08 la probabilité a posteriori`, r`toutes deux sont a posteriori, car elles viennent des données de la banque`], bonne: 0,
      pourquoi: [r`A priori : avant d'observer l'alerte, $P(R) = 0{,}08$. A posteriori : après l'avoir observée, $P(R \mid A) \approx 0{,}44$.`, r`C'est l'inverse : « a posteriori » veut dire après avoir observé l'événement (ici l'alerte $A$). C'est donc $P(R \mid A)$.`, r`« A priori » et « a posteriori » se repèrent par rapport à l'observation de l'alerte, pas à l'origine des chiffres.`] },
    { id: 'b4', notion: 'bayes', enonce: r`Sur un arbre, on calcule $P(B) = P(A)\,P(B \mid A) + P(\overline{A})\,P(B \mid \overline{A})$ en additionnant les deux chemins qui mènent à $B$. Pourquoi a-t-on le droit d'additionner ?`, choix: [r`parce que $A \cap B$ et $\overline{A} \cap B$ sont incompatibles et que leur réunion est $B$`, r`parce que $A$ et $B$ sont indépendants`, r`parce que les probabilités des branches issues d'un même nœud ont pour somme 1`], bonne: 0,
      pourquoi: [r`$\{A, \overline{A}\}$ est un système complet : $B$ se découpe en deux morceaux disjoints, dont on additionne les probabilités.`, r`L'indépendance n'est pas nécessaire : la formule des probabilités totales marche pour tous $A$ et $B$. Si $A$ et $B$ étaient indépendants, on aurait même $P(B \mid A) = P(B \mid \overline{A})$.`, r`C'est vrai, mais cela sert à vérifier l'arbre, pas à justifier l'addition des chemins. Ce qui compte, c'est que les deux chemins soient incompatibles.`] },
    { id: 'b5', notion: 'bayes', enonce: r`La formule de Bayes sert à :`, choix: [r`calculer $P(A_i \mid B)$ à partir des $P(A_i)$ et des $P(B \mid A_i)$`, r`calculer $P(B \mid A_i)$ à partir de $P(A_i)$ seulement`, r`vérifier que $A_i$ et $B$ sont indépendants`], bonne: 0,
      pourquoi: [r`Elle inverse le conditionnement : on connaît « l'effet sachant la cause », on obtient « la cause sachant l'effet ».`, r`Les $P(B \mid A_i)$ sont des données de l'énoncé. Bayes donne les probabilités dans l'autre sens, $P(A_i \mid B)$.`, r`L'indépendance se teste avec $P(A \cap B) = P(A)\,P(B)$. Bayes sert à remonter de l'observation à la cause.`] },
    { id: 'bg1', notion: 'bayes', gen: () => {
      let s, ch; do { s = test(); ch = [dec(s.pA, 4), dec((s.x + s.y) / 200, 4), dec(s.a * s.x / 10000, 4)]; } while (!distincts(ch));
      const { t: [K, G, phrase], a, x, y, pA } = s, nK = r`\overline{${K}}`;
      return { enonce: phrase(a, x, y) + ` $P(${G})$ vaut :`, choix: ch, bonne: 0,
        pourquoi: [r`Probabilités totales : $${pc(a)} \times ${pc(x)} + ${pc(100 - a)} \times ${pc(y)} = ${fr(pA, 4)}$.`,
          r`Tu as fait la moyenne simple des deux taux. Chaque taux doit être pondéré par la probabilité de son cas : $${pc(a)}$ pour $${K}$, $${pc(100 - a)}$ pour $${nK}$.`,
          r`Tu n'as compté que le chemin qui passe par $${K}$. Il faut ajouter celui qui passe par $${nK}$ : $${pc(100 - a)} \times ${pc(y)}$.`],
        correction: [[r`$\{${K}, ${nK}\}$ est un système complet.`, r`P(${K}) = ${pc(a)} \qquad P(${nK}) = 1 - ${pc(a)} = ${pc(100 - a)}`], [r`Les taux sont des probabilités conditionnelles.`, r`P(${G} \mid ${K}) = ${pc(x)} \qquad P(${G} \mid ${nK}) = ${pc(y)}`], [r`Probabilités totales : on multiplie le long de chaque chemin, on additionne.`, r`P(${G}) = ${pc(a)} \times ${pc(x)} + ${pc(100 - a)} \times ${pc(y)} = ${fr(a * x / 10000, 4)} + ${fr((100 - a) * y / 10000, 4)} = ${fr(pA, 4)}`]] };
    } },
    { id: 'bg2', notion: 'bayes', gen: () => {
      let s, ch, bon; do { s = test(); bon = s.a * s.x / 10000 / s.pA; ch = [dec(bon), `$${pc(s.x)}$`, dec(s.a * s.x / 10000, 4)]; } while (!differents([bon, s.x / 100, s.a * s.x / 10000], 3));
      const { t: [K, G, phrase], a, x, y, pA } = s, nK = r`\overline{${K}}`;
      return { enonce: phrase(a, x, y) + ` Sachant que $${G}$ est réalisé, la probabilité de $${K}$, $P(${K} \\mid ${G})$, vaut environ :`, choix: ch, bonne: 0,
        pourquoi: [r`Bayes : $\dfrac{${pc(a)} \times ${pc(x)}}{${fr(pA, 4)}} \approx ${fr(bon, 3)}$.`,
          r`${x} % est $P(${G} \mid ${K})$, donné par l'énoncé. On demande l'inverse, $P(${K} \mid ${G})$ : il faut la formule de Bayes.`,
          r`C'est $P(${K} \cap ${G})$, le chemin « $${K}$ puis $${G}$ ». Sachant $${G}$, il faut encore diviser par $P(${G}) = ${fr(pA, 4)}$.`],
        correction: [[r`Probabilités totales pour $P(${G})$.`, r`P(${G}) = ${pc(a)} \times ${pc(x)} + ${pc(100 - a)} \times ${pc(y)} = ${fr(pA, 4)}`], [r`Formule de Bayes : le chemin qui passe par $${K}$, divisé par le total.`, r`P(${K} \mid ${G}) = \dfrac{P(${K})\,P(${G} \mid ${K})}{P(${G})} = \dfrac{${fr(a * x / 10000, 4)}}{${fr(pA, 4)}} \approx ${fr(bon, 3)}`]] };
    } },
    { id: 'bg3', notion: 'bayes', gen: () => {
      let s, ch; do { s = fourn(); ch = [dec(s.pD, 4), dec((s.t[0] + s.t[1] + s.t[2]) / 100, 4), dec((s.t[0] + s.t[1] + s.t[2]) / 300, 4)]; } while (!distincts(ch));
      const { p, t, pD } = s;
      return { enonce: FOURN(p, t) + ` $P(D)$ vaut :`, choix: ch, bonne: 0,
        pourquoi: [r`Probabilités totales : $${p.map((q, k) => `${pc(q)} \\times ${pc(t[k])}`).join(' + ')} = ${fr(pD, 4)}$.`,
          r`Tu as additionné les trois taux de défauts. Chacun doit d'abord être multiplié par la part du fournisseur.`,
          r`Tu as fait la moyenne simple des trois taux, comme si chaque fournisseur livrait un tiers des pièces. Il faut pondérer par les parts réelles.`],
        correction: [[r`Les trois fournisseurs forment un système complet.`, r`P(A_1) = ${pc(p[0])} \qquad P(A_2) = ${pc(p[1])} \qquad P(A_3) = ${pc(p[2])}`], [r`Un chemin par fournisseur : part, fois taux de défauts.`, r`${p.map((q, k) => `${pc(q)} \\times ${pc(t[k])} = ${fr(q * t[k] / 10000, 4)}`).join(r` \qquad `)}`], [r`On additionne les trois chemins.`, r`P(D) = ${p.map((q, k) => fr(q * t[k] / 10000, 4)).join(' + ')} = ${fr(pD, 4)}`]] };
    } },
    { id: 'bg4', notion: 'bayes', gen: () => {
      let s, k, ch, bon; do { s = fourn(); k = entier(0, 2); bon = s.p[k] * s.t[k] / 10000 / s.pD; ch = [dec(bon), `$${pc(s.p[k])}$`, dec(s.p[k] * s.t[k] / 10000, 4)]; } while (!differents([bon, s.p[k] / 100, s.p[k] * s.t[k] / 10000], 3));
      const { p, t, pD } = s, ch1 = fr(p[k] * t[k] / 10000, 4);
      return { enonce: FOURN(p, t) + ` La pièce est défectueuse. La probabilité qu'elle vienne de $A_${k + 1}$ vaut environ :`, choix: ch, bonne: 0,
        pourquoi: [r`Bayes : $P(A_${k + 1} \mid D) = \dfrac{${pc(p[k])} \times ${pc(t[k])}}{${fr(pD, 4)}} \approx ${fr(bon, 3)}$.`,
          r`C'est la probabilité a priori $P(A_${k + 1})$. Savoir que la pièce est défectueuse change cette probabilité : il faut calculer $P(A_${k + 1} \mid D)$.`,
          r`C'est $P(A_${k + 1} \cap D)$, le chemin « $A_${k + 1}$ puis $D$ ». Sachant $D$, il faut diviser par $P(D) = ${fr(pD, 4)}$.`],
        correction: [[r`Probabilités totales.`, r`P(D) = ${p.map((q, j) => `${pc(q)} \\times ${pc(t[j])}`).join(' + ')} = ${fr(pD, 4)}`], [r`Le chemin qui passe par $A_${k + 1}$.`, r`P(A_${k + 1} \cap D) = ${pc(p[k])} \times ${pc(t[k])} = ${ch1}`], [r`Formule de Bayes.`, r`P(A_${k + 1} \mid D) = \dfrac{${ch1}}{${fr(pD, 4)}} \approx ${fr(bon, 3)}`]] };
    } },
    { id: 'bg5', notion: 'bayes', gen: () => {
      let s, ch, bon, sachant; do { s = test(); sachant = s.a * s.x / 10000 / s.pA; bon = s.a * (100 - s.x) / 10000 / (1 - s.pA); ch = [dec(bon, 4), dec(1 - sachant, 4), `$${pc(100 - s.x)}$`]; } while (!differents([bon, 1 - sachant, 1 - s.x / 100]));
      const { t: [K, G, phrase], a, x, y, pA } = s, nG = r`\overline{${G}}`;
      return { enonce: phrase(a, x, y) + ` Sachant que $${G}$ n'est <b>pas</b> réalisé, la probabilité de $${K}$, $P(${K} \\mid ${nG})$, vaut environ :`, choix: ch, bonne: 0,
        pourquoi: [r`Bayes avec $${nG}$ : $\dfrac{${pc(a)} \times ${pc(100 - x)}}{1 - ${fr(pA, 4)}} \approx ${fr(bon, 4)}$.`,
          r`Tu as calculé $1 - P(${K} \mid ${G})$. Ce n'est pas $P(${K} \mid ${nG})$ : le contraire se prend sur l'événement avant la barre, pas sur la condition.`,
          r`$${pc(100 - x)}$ est $P(${nG} \mid ${K})$, déduit de l'énoncé. On demande l'inverse, $P(${K} \mid ${nG})$.`],
        correction: [[r`Probabilités totales, puis contraire.`, r`P(${G}) = ${fr(pA, 4)} \qquad P(${nG}) = 1 - ${fr(pA, 4)} = ${fr(1 - pA, 4)}`], [r`Le chemin « $${K}$ puis $${nG}$ ».`, r`P(${K} \cap ${nG}) = ${pc(a)} \times ${pc(100 - x)} = ${fr(a * (100 - x) / 10000, 4)}`], [r`Formule de Bayes.`, r`P(${K} \mid ${nG}) = \dfrac{${fr(a * (100 - x) / 10000, 4)}}{${fr(1 - pA, 4)}} \approx ${fr(bon, 4)}`]] };
    } },
    { id: 'lab4a', notion: 'bayes', enonce: LAB4 + r` La probabilité que le panier soit abandonné est :`, choix: [r`$0{,}20$`, r`$0{,}55$`, r`$0{,}183$`], bonne: 0,
      pourquoi: [r`Probabilités totales : $0{,}60 \times 0{,}25 + 0{,}30 \times 0{,}10 + 0{,}10 \times 0{,}20 = 0{,}15 + 0{,}03 + 0{,}02$.`, r`Tu as additionné les trois taux d'abandon. Chacun doit être pondéré par la part du support.`, r`Tu as fait la moyenne simple des trois taux, comme si chaque support pesait un tiers. Le téléphone pèse 60 %.`],
      correction: [[r`$\{T, O, U\}$ est un système complet : $0{,}60 + 0{,}30 + 0{,}10 = 1$.`, r`P(D \mid T) = 0{,}25 \qquad P(D \mid O) = 0{,}10 \qquad P(D \mid U) = 0{,}20`], [r`Probabilités totales : un chemin par support.`, r`P(D) = 0{,}60 \times 0{,}25 + 0{,}30 \times 0{,}10 + 0{,}10 \times 0{,}20`], [r`On calcule.`, r`P(D) = 0{,}15 + 0{,}03 + 0{,}02 = 0{,}20`]] },
    { id: 'lab4b', notion: 'bayes', enonce: LAB4 + r` On a $P(D) = 0{,}20$. Le panier a été abandonné. La probabilité qu'il ait été constitué sur téléphone est :`, choix: [r`$0{,}75$`, r`$0{,}25$`, r`$0{,}15$`], bonne: 0,
      pourquoi: [r`Bayes : $P(T \mid D) = \dfrac{0{,}60 \times 0{,}25}{0{,}20} = \dfrac{0{,}15}{0{,}20}$.`, r`0,25 est $P(D \mid T)$ : la part des paniers sur téléphone qui sont abandonnés. On demande l'inverse.`, r`0,15 est $P(T \cap D)$, le chemin « téléphone puis abandon ». Sachant l'abandon, il faut diviser par $P(D) = 0{,}20$.`],
      correction: [[r`Formule de Bayes pour le téléphone.`, r`P(T \mid D) = \dfrac{P(T)\,P(D \mid T)}{P(D)} = \dfrac{0{,}15}{0{,}20} = 0{,}75`], [r`Pour l'ordinateur.`, r`P(O \mid D) = \dfrac{0{,}03}{0{,}20} = 0{,}15`], [r`Pour la tablette.`, r`P(U \mid D) = \dfrac{0{,}02}{0{,}20} = 0{,}10`], [r`Vérification : la somme vaut 1.`, r`0{,}75 + 0{,}15 + 0{,}10 = 1`]] },
    { id: 'lab4c', notion: 'bayes', enonce: LAB4 + r` On a $P(D) = 0{,}20$. Le panier <b>n'a pas</b> été abandonné. La probabilité qu'il ait été constitué sur ordinateur est :`, choix: [r`$0{,}3375$`, r`$0{,}85$`, r`$0{,}27$`], bonne: 0,
      pourquoi: [r`Bayes avec $\overline{D}$ : $P(O \mid \overline{D}) = \dfrac{0{,}30 \times 0{,}90}{0{,}80} = \dfrac{0{,}27}{0{,}80}$.`, r`Tu as calculé $1 - P(O \mid D) = 1 - 0{,}15$. Le contraire ne se prend pas sur la condition : $P(O \mid \overline{D})$ se recalcule avec Bayes.`, r`0,27 est $P(O \cap \overline{D})$. Sachant que le panier n'est pas abandonné, il faut diviser par $P(\overline{D}) = 0{,}80$.`],
      correction: [[r`Probabilité de ne pas abandonner.`, r`P(\overline{D}) = 1 - 0{,}20 = 0{,}80`], [r`Sur ordinateur, 90 % des paniers ne sont pas abandonnés.`, r`P(\overline{D} \mid O) = 1 - 0{,}10 = 0{,}90`], [r`Formule de Bayes.`, r`P(O \mid \overline{D}) = \dfrac{0{,}30 \times 0{,}90}{0{,}80} = \dfrac{0{,}27}{0{,}80} = 0{,}3375`], [r`L'ordinateur pèse 30 % des paniers mais près de 34 % des paniers menés au bout.`, '']] },
    { id: 'lab4d', notion: 'bayes', enonce: LAB4 + r` On a trouvé $P(T \mid D) = 0{,}75$, $P(O \mid D) = 0{,}15$ et $P(U \mid D) = 0{,}10$. Sur quel support le site devrait-il agir en priorité pour réduire le nombre d'abandons ?`, choix: [r`Le téléphone : 75 % des paniers abandonnés en viennent`, r`La tablette : c'est le support le moins utilisé`, r`L'ordinateur : son taux d'abandon est le plus faible`], bonne: 0,
      pourquoi: [r`Trois abandons sur quatre viennent du téléphone, qui cumule la plus grande part des paniers (60 %) et le taux d'abandon le plus élevé (25 %).`, r`La tablette ne représente que 10 % des abandons : même en les supprimant tous, on passerait seulement de 20 % à 18 % d'abandons.`, r`Un taux d'abandon faible est une raison de ne <b>pas</b> y toucher en priorité : l'ordinateur ne pèse que 15 % des abandons.`] },
    { id: 'ex2a', notion: 'bayes', enonce: EX2 + r` $P(A)$ vaut :`, choix: [r`$0{,}164$`, r`$0{,}072$`, r`$0{,}50$`], bonne: 0,
      pourquoi: [r`Probabilités totales : $0{,}08 \times 0{,}90 + 0{,}92 \times 0{,}10 = 0{,}072 + 0{,}092$.`, r`0,072 n'est que le chemin « à risque puis alerte ». Les dossiers sans risque déclenchent aussi des alertes : $0{,}92 \times 0{,}10 = 0{,}092$.`, r`Tu as fait la moyenne simple de 90 % et 10 %. Il faut pondérer : seulement 8 % des dossiers sont à risque.`],
      correction: [[r`Système complet $\{R, \overline{R}\}$.`, r`P(R) = 0{,}08 \qquad P(\overline{R}) = 0{,}92`], [r`Données conditionnelles.`, r`P(A \mid R) = 0{,}90 \qquad P(A \mid \overline{R}) = 0{,}10`], [r`Probabilités totales.`, r`P(A) = 0{,}08 \times 0{,}90 + 0{,}92 \times 0{,}10 = 0{,}072 + 0{,}092 = 0{,}164`]] },
    { id: 'ex2b', notion: 'bayes', enonce: EX2 + r` On a $P(A) = 0{,}164$. $P(R \mid A)$ vaut environ :`, choix: [r`$0{,}439$`, r`$0{,}90$`, r`$0{,}072$`], bonne: 0,
      pourquoi: [r`Bayes : $\dfrac{0{,}08 \times 0{,}90}{0{,}164} = \dfrac{0{,}072}{0{,}164} \approx 0{,}439$.`, r`0,90 est $P(A \mid R)$ : la part des dossiers à risque qui déclenchent l'alerte. On demande l'inverse : parmi les alertes, la part des dossiers à risque.`, r`0,072 est $P(R \cap A)$. Sachant qu'il y a une alerte, il faut diviser par $P(A) = 0{,}164$.`],
      correction: [[r`Formule de Bayes.`, r`P(R \mid A) = \dfrac{P(R)\,P(A \mid R)}{P(A)}`], [r`On remplace.`, r`P(R \mid A) = \dfrac{0{,}072}{0{,}164} = \dfrac{18}{41} \approx 0{,}439`], [r`Interprétation : l'alerte fait passer la probabilité de risque de 8 % à environ 44 %. Mais plus d'une alerte sur deux concerne un dossier sans risque.`, '']] },
    { id: 'ex2c', notion: 'bayes', enonce: EX2 + r` On a $P(A) = 0{,}164$. $P(R \mid \overline{A})$ vaut environ :`, choix: [r`$0{,}0096$`, r`$0{,}561$`, r`$0{,}10$`], bonne: 0,
      pourquoi: [r`Bayes : $\dfrac{0{,}08 \times 0{,}10}{1 - 0{,}164} = \dfrac{0{,}008}{0{,}836} \approx 0{,}0096$.`, r`Tu as calculé $1 - P(R \mid A) = 1 - 0{,}439$. Le contraire ne se prend pas sur la condition : il faut refaire Bayes avec $\overline{A}$.`, r`0,10 est $P(\overline{A} \mid R)$ : la part des dossiers à risque qui passent sans alerte. On demande l'inverse.`],
      correction: [[r`Pas d'alerte.`, r`P(\overline{A}) = 1 - 0{,}164 = 0{,}836`], [r`Un dossier à risque échappe à l'alerte dans 10 % des cas.`, r`P(\overline{A} \mid R) = 1 - 0{,}90 = 0{,}10`], [r`Formule de Bayes.`, r`P(R \mid \overline{A}) = \dfrac{0{,}08 \times 0{,}10}{0{,}836} = \dfrac{0{,}008}{0{,}836} \approx 0{,}0096`], [r`Interprétation : sans alerte, moins de 1 % des dossiers sont à risque. Le score rassure bien, mais une alerte seule ne suffit pas à conclure.`, '']] },
    { id: 'ex2d', notion: 'bayes', enonce: EX2 + r` On a trouvé $P(R \mid A) \approx 0{,}439$. Laquelle de ces lectures est correcte ?`, choix: [r`Moins d'une alerte sur deux concerne un dossier réellement à risque`, r`90 % des alertes concernent un dossier à risque`, r`Une alerte ne change rien : le risque reste de 8 %`], bonne: 0,
      pourquoi: [r`Parmi les dossiers en alerte, environ 44 % sont à risque. Les dossiers sans risque sont si nombreux (92 %) que leurs 10 % de fausses alertes pèsent lourd.`, r`90 % est $P(A \mid R)$ : 90 % des dossiers à risque déclenchent l'alerte. Ce n'est pas la part des dossiers à risque parmi les alertes.`, r`L'alerte apporte de l'information : la probabilité de risque passe de 0,08 (a priori) à environ 0,439 (a posteriori).`] },

    /* ================= Indépendance ================= */
    { id: 'prof2', num: 802, source: 'prof', fixe: true, notion: 'independance', enonce: r`Si $A$ et $B$ sont incompatibles, avec $P(A) > 0$ et $P(B) > 0$, alors nécessairement :`,
      choix: [r`ils sont indépendants`, r`ils sont contraires l'un de l'autre`, r`ils ne sont pas indépendants`], bonne: 2,
      pourquoi: [r`Incompatibles donne $P(A \cap B) = 0$, alors que $P(A)\,P(B) > 0$ : la règle du produit n'est pas vérifiée.`, r`Pour être contraires, il faudrait en plus que $A \cup B = \Omega$. Sur un dé, $\{1\}$ et $\{2\}$ sont incompatibles sans être contraires.`, r`$P(A \cap B) = 0 \neq P(A)\,P(B)$. Si l'un est réalisé, on sait que l'autre ne l'est pas : c'est tout sauf de l'indépendance.`] },
    { id: 'prof4', num: 804, source: 'prof', fixe: true, notion: 'independance', enonce: r`Si $A$ et $B$ sont indépendants, alors $P(A \cap B)$ est égale à :`,
      choix: [r`$P(A) + P(B)$`, r`$0$`, r`$P(A) \times P(B)$`], bonne: 2,
      pourquoi: [r`Une somme correspond à une réunion d'événements incompatibles, pas à une intersection.`, r`$P(A \cap B) = 0$ caractérise des événements <b>incompatibles</b>, pas indépendants.`, r`C'est la définition 8.5 de l'indépendance.`] },
    { id: 'i1', notion: 'independance', enonce: r`Si $P(B) > 0$, dire que $A$ et $B$ sont indépendants équivaut à :`, choix: [r`$P(A \mid B) = P(A)$`, r`$P(A \mid B) = P(B)$`, r`$P(A \mid B) = 0$`], bonne: 0,
      pourquoi: [r`Savoir que $B$ est réalisé ne change pas la probabilité de $A$.`, r`Rien ne relie $P(A \mid B)$ à $P(B)$. L'indépendance dit que l'information $B$ laisse la probabilité de $A$ inchangée.`, r`$P(A \mid B) = 0$ signifie que $A$ est impossible quand $B$ est réalisé : c'est le cas d'événements incompatibles.`] },
    { id: 'i2', notion: 'independance', enonce: r`Si $A$ et $B$ sont indépendants, alors $A$ et $\overline{B}$ sont :`, choix: [r`indépendants eux aussi`, r`incompatibles`, r`contraires l'un de l'autre`], bonne: 0,
      pourquoi: [r`Proposition 8.7 : l'indépendance se transmet aux contraires ($A$ et $\overline{B}$, $\overline{A}$ et $B$, $\overline{A}$ et $\overline{B}$).`, r`Rien n'empêche $A$ et $\overline{B}$ d'être réalisés ensemble : $P(A \cap \overline{B}) = P(A)\,P(\overline{B})$.`, r`Le contraire de $A$ est $\overline{A}$, pas $\overline{B}$.`] },
    { id: 'i3', notion: 'independance', enonce: r`Pour trois événements $A$, $B$, $C$, laquelle de ces affirmations est vraie ?`, choix: [r`S'ils sont mutuellement indépendants, ils sont indépendants deux à deux`, r`S'ils sont indépendants deux à deux, ils sont mutuellement indépendants`, r`Les deux notions sont équivalentes`], bonne: 0,
      pourquoi: [r`L'indépendance mutuelle exige la règle du produit pour tous les groupes, donc en particulier pour les paires.`, r`Contre-exemple du cours (deux dés, exemple 8.10) : $A$, $B$, $C$ sont indépendants deux à deux, mais $P(A \cap B \cap C) = \tfrac14 \neq \tfrac18$.`, r`L'indépendance mutuelle est strictement plus forte : elle ajoute la condition sur le trio.`] },
    { id: 'i4', notion: 'independance', enonce: r`On constate que deux événements $A$ et $B$ ne sont pas indépendants. On peut en conclure que :`, choix: [r`$P(A \cap B) \neq P(A)\,P(B)$, sans rien dire d'un lien de cause à effet`, r`$A$ est la cause de $B$`, r`$A$ et $B$ sont incompatibles`], bonne: 0,
      pourquoi: [r`C'est la remarque du cours : dépendance ne signifie pas causalité.`, r`Deux événements dépendants ne sont pas forcément liés par une relation de cause à effet.`, r`Incompatibles voudrait dire $P(A \cap B) = 0$. Deux événements peuvent être dépendants tout en se produisant souvent ensemble.`] },
    { id: 'i5', notion: 'independance', enonce: r`Pour calculer la probabilité qu'<b>au moins un</b> de plusieurs événements mutuellement indépendants se réalise, le réflexe est de :`, choix: [r`calculer $1 - P(\text{aucun})$`, r`additionner leurs probabilités`, r`multiplier leurs probabilités`], bonne: 0,
      pourquoi: [r`« Aucun » est un produit de contraires, facile à calculer. On retranche ensuite à 1.`, r`La somme n'est valable que pour des événements incompatibles. Avec des événements indépendants, elle compte plusieurs fois les cas où plusieurs se réalisent (et peut dépasser 1).`, r`Le produit donne la probabilité que <b>tous</b> se réalisent, pas au moins un.`] },
    { id: 'i6', notion: 'independance', enonce: r`Pour vérifier que trois événements sont mutuellement indépendants, combien d'égalités faut-il contrôler ?`, choix: [r`4 : les trois paires et le trio`, r`3 : les trois paires`, r`1 : seulement $P(A \cap B \cap C) = P(A)P(B)P(C)$`], bonne: 0,
      pourquoi: [r`$2^3 - 3 - 1 = 4$ conditions : $A \cap B$, $A \cap C$, $B \cap C$ et $A \cap B \cap C$.`, r`Les trois paires ne donnent que l'indépendance deux à deux. Il manque la condition sur le trio.`, r`La condition sur le trio ne suffit pas : il faut aussi la règle du produit pour chaque paire.`] },
    { id: 'i7', notion: 'independance', enonce: r`Dans quel modèle suppose-t-on habituellement que les tirages successifs sont indépendants ?`, choix: [r`les tirages avec remise`, r`les tirages sans remise`, r`aucun : l'indépendance ne se suppose jamais`], bonne: 0,
      pourquoi: [r`Avec remise, l'urne est la même à chaque tirage : le résultat de l'un n'apprend rien sur le suivant.`, r`Sans remise, la composition change après chaque tirage : le second dépend du premier, on utilise les probabilités composées.`, r`Le cours précise que, souvent, on la suppose dans le modèle (tirages avec remise, lancers successifs).`] },
    { id: 'ig1', notion: 'independance', gen: () => {
      let a, b, u, ch; do { a = tirer([20, 30, 40, 50, 60]) / 100; b = tirer([10, 20, 25, 30, 40, 50]) / 100; u = a + b - a * b; ch = [b, u - a, (u - a) * (1 - a)]; } while (!differents(ch));
      return { enonce: r`$A$ et $B$ sont indépendants, avec $P(A) = ${fr(a, 2, true)}$ et $P(A \cup B) = ${fr(u, 4)}$. Alors $P(B)$ vaut :`, choix: ch.map(v => dec(v, 4)), bonne: 0,
        pourquoi: [r`Poincaré avec $P(A \cap B) = P(A)\,P(B)$ : $${fr(u, 4)} = ${fr(a, 2, true)} + P(B) - ${fr(a, 2, true)}\,P(B)$, donc $P(B) = \dfrac{${fr(u, 4)} - ${fr(a, 2, true)}}{1 - ${fr(a, 2, true)}} = ${fr(b, 4)}$.`,
          r`Tu as écrit $P(A \cup B) = P(A) + P(B)$, comme pour des événements <b>incompatibles</b>. Indépendants, ils ont une intersection $P(A)\,P(B)$ qu'il faut retirer.`,
          r`Tu as multiplié par $1 - ${fr(a, 2, true)}$ au lieu de diviser : $${fr(u - a, 4)} = P(B)\,(1 - ${fr(a, 2, true)})$ donne $P(B) = \dfrac{${fr(u - a, 4)}}{${fr(1 - a, 2)}}$.`],
        correction: [[r`Poincaré, avec l'indépendance.`, r`P(A \cup B) = P(A) + P(B) - P(A)\,P(B)`], [r`On isole $P(B)$.`, r`${fr(u, 4)} - ${fr(a, 2, true)} = P(B)\,(1 - ${fr(a, 2, true)})`], [r`Donc :`, r`P(B) = \dfrac{${fr(u - a, 4)}}{${fr(1 - a, 2)}} = ${fr(b, 4)}`]] };
    } },
    { id: 'ig2', notion: 'independance', gen: () => {
      const a = tirer([20, 30, 40, 50, 60]), b = tirer([10, 15, 25, 30, 35]), v = (100 * a + 100 * b - a * b) / 10000;
      return { enonce: r`$A$ et $B$ sont indépendants, avec $P(A) = ${pc(a)}$ et $P(B) = ${pc(b)}$. La probabilité qu'<b>au moins un</b> des deux soit réalisé vaut :`, choix: [dec(v, 4), `$${pc(a + b)}$`, dec(a * b / 10000, 4)], bonne: 0,
        pourquoi: [r`Par le contraire : $1 - ${pc(100 - a)} \times ${pc(100 - b)} = ${fr(v, 4)}$. Ou par Poincaré : $${pc(a)} + ${pc(b)} - ${fr(a * b / 10000, 4)}$.`, r`Tu as additionné sans retirer l'intersection. $A$ et $B$ sont indépendants, pas incompatibles : $P(A \cap B) = ${fr(a * b / 10000, 4)}$ n'est pas nul.`, r`Le produit donne la probabilité que les <b>deux</b> soient réalisés, pas au moins un.`],
        correction: [[r`« Au moins un » : on passe par le contraire, « aucun ».`, r`P(\overline{A}) = ${pc(100 - a)} \qquad P(\overline{B}) = ${pc(100 - b)}`], [r`$\overline{A}$ et $\overline{B}$ sont indépendants eux aussi.`, r`P(\overline{A} \cap \overline{B}) = ${pc(100 - a)} \times ${pc(100 - b)} = ${fr(1 - v, 4)}`], [r`On retranche à 1.`, r`P(A \cup B) = 1 - ${fr(1 - v, 4)} = ${fr(v, 4)}`]] };
    } },
    { id: 'ig3', notion: 'independance', gen: () => {
      const a = tirer([20, 30, 40, 50, 60]), b = tirer([10, 15, 25, 30, 35]), v = (100 - a) * (100 - b) / 10000;
      return { enonce: r`$A$ et $B$ sont indépendants, avec $P(A) = ${pc(a)}$ et $P(B) = ${pc(b)}$. La probabilité qu'<b>aucun</b> des deux ne soit réalisé vaut :`, choix: [dec(v, 4), dec(1 - a * b / 10000, 4), `$${pc(100 - a - b)}$`], bonne: 0,
        pourquoi: [r`$\overline{A}$ et $\overline{B}$ sont indépendants : $P(\overline{A} \cap \overline{B}) = ${pc(100 - a)} \times ${pc(100 - b)}$.`, r`$1 - P(A \cap B)$ est la probabilité que les deux ne soient pas réalisés <b>ensemble</b>. « Aucun » demande que ni l'un ni l'autre ne le soit.`, r`Tu as calculé $1 - P(A) - P(B)$ : ce serait juste si $A$ et $B$ étaient incompatibles. Ici il faut tenir compte de l'intersection.`],
        correction: [[r`On passe aux contraires.`, r`P(\overline{A}) = ${pc(100 - a)} \qquad P(\overline{B}) = ${pc(100 - b)}`], [r`Proposition 8.7 : les contraires sont indépendants, on multiplie.`, r`P(\overline{A} \cap \overline{B}) = ${pc(100 - a)} \times ${pc(100 - b)} = ${fr(v, 4)}`]] };
    } },
    { id: 'ig4', notion: 'independance', gen: () => {
      let a, b, i; const cas = entier(0, 2);
      do { a = tirer([20, 30, 40, 50, 60]); b = tirer([10, 20, 30, 40, 50]); i = cas === 0 ? a * b / 100 : cas === 1 ? 0 : a * b / 100 + tirer([-4, -2, 2, 4, 5]); }
      while (a + b > 100 || (cas === 2 && (i <= 0 || i >= Math.min(a, b))));
      const prod = fr(a * b / 10000, 4), pI = i === 0 ? '0' : pc(i);
      return { enonce: r`On donne $P(A) = ${pc(a)}$, $P(B) = ${pc(b)}$ et $P(A \cap B) = ${pI}$. Les événements $A$ et $B$ sont :`, choix: [r`indépendants`, r`incompatibles`, r`ni indépendants ni incompatibles`], bonne: cas,
        pourquoi: [cas === 0 ? r`$P(A)\,P(B) = ${pc(a)} \times ${pc(b)} = ${prod}$, exactement $P(A \cap B)$.` : r`Il faudrait $P(A \cap B) = P(A)\,P(B) = ${prod}$. Or $P(A \cap B) = ${pI}$.`,
          cas === 1 ? r`$P(A \cap B) = 0$ : ils ne se réalisent jamais ensemble. Et ils ne sont pas indépendants, car $P(A)\,P(B) = ${prod} \neq 0$.` : r`Incompatibles voudrait dire $P(A \cap B) = 0$. Ici $P(A \cap B) = ${pc(i)}$.`,
          cas === 2 ? r`$P(A \cap B) = ${pc(i)}$ n'est ni nul (pas incompatibles) ni égal à $P(A)\,P(B) = ${prod}$ (pas indépendants).` : cas === 0 ? r`Ils sont indépendants : $P(A)\,P(B) = ${prod} = P(A \cap B)$.` : r`Ils sont incompatibles : $P(A \cap B) = 0$.`],
        correction: [[r`Test d'incompatibilité : l'intersection est-elle de probabilité nulle ?`, r`P(A \cap B) = ${pI}`], [r`Test d'indépendance : on calcule le produit et on compare.`, r`P(A)\,P(B) = ${pc(a)} \times ${pc(b)} = ${prod} ${cas === 0 ? '=' : r`\neq`} ${pI}`]] };
    } },
    { id: 'ig5', notion: 'independance', gen: () => {
      let n, p, ch; do { n = entier(2, 4); p = tirer([80, 90, 95, 98]); ch = [dec((p / 100) ** n, 4), dec(1 - (1 - p / 100) ** n, 4), dec(1 - (p / 100) ** n, 4)]; } while (!distincts(ch));
      return { enonce: r`Un système est formé de ${n} composants montés <b>en série</b> : il fonctionne si tous fonctionnent. Chaque composant fonctionne avec la probabilité $${pc(p)}$, indépendamment des autres. La probabilité que le système fonctionne vaut environ :`, choix: ch, bonne: 0,
        pourquoi: [r`En série, il faut que tous fonctionnent : $${pc(p)}^{${n}} \approx ${fr((p / 100) ** n, 4)}$.`, r`C'est la formule du montage en <b>parallèle</b> (au moins un fonctionne). En série, on multiplie les fiabilités.`, r`C'est la probabilité que le système tombe en panne : $1 - ${pc(p)}^{${n}}$. On demande celle qu'il fonctionne.`],
        correction: [[r`En série : le système fonctionne si les ${n} composants fonctionnent tous.`, r`P = ${Array(n).fill(pc(p)).join(r` \times `)}`], [r`Indépendance mutuelle : on multiplie.`, r`P = ${pc(p)}^{${n}} \approx ${fr((p / 100) ** n, 4)}`]] };
    } },
    { id: 'ig6', notion: 'independance', gen: () => {
      const n = entier(2, 3), p = tirer([60, 70, 80, 90]), q = (100 - p) / 100;
      return { enonce: r`Un système est formé de ${n} composants montés <b>en parallèle</b> : il fonctionne si au moins un fonctionne. Chaque composant fonctionne avec la probabilité $${pc(p)}$, indépendamment des autres. La probabilité que le système fonctionne vaut :`, choix: [dec(1 - q ** n, 4), dec((p / 100) ** n, 4), dec(q ** n, 4)], bonne: 0,
        pourquoi: [r`Par le contraire : aucun ne fonctionne avec la probabilité $${pc(100 - p)}^{${n}}$, donc $1 - ${pc(100 - p)}^{${n}} = ${fr(1 - q ** n, 4)}$.`, r`C'est la formule du montage en <b>série</b> (tous fonctionnent). En parallèle, un seul suffit : on passe par le contraire.`, r`C'est la probabilité qu'<b>aucun</b> composant ne fonctionne. Il reste à la retrancher à 1.`],
        correction: [[r`« Au moins un fonctionne » : contraire de « aucun ne fonctionne ».`, r`P(\text{un composant en panne}) = 1 - ${pc(p)} = ${pc(100 - p)}`], [r`Les pannes sont indépendantes : on multiplie.`, r`P(\text{aucun ne fonctionne}) = ${pc(100 - p)}^{${n}} = ${fr(q ** n, 4)}`], [r`On retranche à 1.`, r`P = 1 - ${fr(q ** n, 4)} = ${fr(1 - q ** n, 4)}`]] };
    } },
    { id: 'ig7', notion: 'independance', gen: () => {
      let p, s, n, ch;
      do { p = tirer([10, 15, 20, 25, 30]); s = tirer([90, 95, 99]); n = 1; while (1 - (1 - p / 100) ** n < s / 100) n++; ch = [`${n}`, `${n - 1}`, `${Math.ceil(s / p)}`]; } while (!distincts(ch));
      const q = pc(100 - p), borne = Math.log(1 - s / 100) / Math.log(1 - p / 100);
      return { enonce: r`Un client voit chaque campagne publicitaire avec la probabilité $${pc(p)}$, les campagnes étant mutuellement indépendantes. Combien de campagnes faut-il au minimum pour qu'il en voie au moins une avec une probabilité d'au moins $${pc(s)}$ ?`, choix: ch, bonne: 0,
        pourquoi: [r`$1 - ${q}^{n} \ge ${pc(s)}$ donne $n \ge \dfrac{\ln(${pc(100 - s)})}{\ln(${q})} \approx ${fr(borne, 2)}$ : il faut ${n} campagnes.`,
          r`Avec ${n - 1} campagnes : $1 - ${q}^{${n - 1}} \approx ${fr(1 - (1 - p / 100) ** (n - 1), 3)}$, encore en dessous de $${pc(s)}$. Il faut arrondir à l'entier <b>supérieur</b>.`,
          r`Tu as raisonné comme si les probabilités s'additionnaient ($n \times ${pc(p)}$). La bonne expression est $1 - ${q}^{n}$, qui monte de moins en moins vite.`],
        correction: [[r`Au moins une campagne vue : contraire de « aucune ».`, r`P = 1 - ${q}^{n}`], [r`On pose la condition.`, r`1 - ${q}^{n} \ge ${pc(s)} \iff ${q}^{n} \le ${pc(100 - s)}`], [r`On prend le logarithme (chapitre 4).`, r`n\,\ln(${q}) \le \ln(${pc(100 - s)})`], [r`$\ln(${q})$ est <b>négatif</b> : en divisant, l'inégalité change de sens.`, r`n \ge \dfrac{\ln(${pc(100 - s)})}{\ln(${q})} \approx ${fr(borne, 2)}`], [r`$n$ est entier : on prend l'entier supérieur. Vérification.`, r`n = ${n} \;:\; 1 - ${q}^{${n}} \approx ${fr(1 - (1 - p / 100) ** n, 3)}`]] };
    } },
    { id: 'lab5a', notion: 'independance', enonce: LAB5 + r` La probabilité que le client voie les deux publicités est :`, choix: [r`$0{,}12$`, r`$0{,}70$`, r`$0$`], bonne: 0,
      pourquoi: [r`Indépendance : $P(R \cap V) = 0{,}4 \times 0{,}3 = 0{,}12$.`, r`Tu as additionné. Pour « les deux » avec des événements indépendants, on multiplie.`, r`0 correspondrait à des événements incompatibles (impossible de voir les deux). Ici ils sont indépendants.`] },
    { id: 'lab5b', notion: 'independance', enonce: LAB5 + r` La probabilité qu'il voie <b>au moins une</b> des deux publicités est :`, choix: [r`$0{,}58$`, r`$0{,}70$`, r`$0{,}12$`], bonne: 0,
      pourquoi: [r`Poincaré : $0{,}4 + 0{,}3 - 0{,}12 = 0{,}58$. Ou par le contraire : $1 - 0{,}6 \times 0{,}7$.`, r`Tu as additionné sans retirer $P(R \cap V) = 0{,}12$ : $R$ et $V$ ne sont pas incompatibles.`, r`0,12 est la probabilité qu'il voie les <b>deux</b>.`],
      correction: [[r`Indépendance : probabilité de voir les deux.`, r`P(R \cap V) = 0{,}4 \times 0{,}3 = 0{,}12`], [r`Formule de Poincaré.`, r`P(R \cup V) = 0{,}4 + 0{,}3 - 0{,}12 = 0{,}58`], [r`Vérification par le contraire.`, r`1 - 0{,}6 \times 0{,}7 = 1 - 0{,}42 = 0{,}58`]] },
    { id: 'lab5c', notion: 'independance', enonce: LAB5 + r` La probabilité qu'il ne voie <b>aucune</b> des deux publicités est :`, choix: [r`$0{,}42$`, r`$0{,}30$`, r`$0{,}88$`], bonne: 0,
      pourquoi: [r`$\overline{R}$ et $\overline{V}$ sont indépendants : $0{,}6 \times 0{,}7 = 0{,}42$. C'est aussi $1 - 0{,}58$.`, r`Tu as calculé $1 - 0{,}4 - 0{,}3$, comme si $R$ et $V$ étaient incompatibles.`, r`$0{,}88 = 1 - 0{,}12$ est la probabilité de ne pas voir les deux à la fois. « Aucune » est le contraire de « au moins une ».`],
      correction: [[r`Contraires.`, r`P(\overline{R}) = 0{,}6 \qquad P(\overline{V}) = 0{,}7`], [r`Proposition 8.7 : ils sont indépendants.`, r`P(\overline{R} \cap \overline{V}) = 0{,}6 \times 0{,}7 = 0{,}42`]] },
    { id: 'lab5d', notion: 'independance', enonce: LAB5 + r` La probabilité qu'il voie <b>exactement une</b> des deux publicités est :`, choix: [r`$0{,}46$`, r`$0{,}58$`, r`$0{,}70$`], bonne: 0,
      pourquoi: [r`$R$ seule : $0{,}4 \times 0{,}7 = 0{,}28$. $V$ seule : $0{,}6 \times 0{,}3 = 0{,}18$. Total : $0{,}46$.`, r`0,58 est « au moins une » : elle contient encore le cas où il voit les deux (0,12). $0{,}58 - 0{,}12 = 0{,}46$.`, r`La somme $0{,}4 + 0{,}3$ compte deux fois le cas où il voit les deux, qui ne devrait pas être compté du tout.`],
      correction: [[r`Seulement celle des réseaux sociaux : $R$ et $\overline{V}$, indépendants.`, r`P(R \cap \overline{V}) = 0{,}4 \times 0{,}7 = 0{,}28`], [r`Seulement celle de la télévision.`, r`P(\overline{R} \cap V) = 0{,}6 \times 0{,}3 = 0{,}18`], [r`Deux cas incompatibles : on additionne.`, r`0{,}28 + 0{,}18 = 0{,}46`]] },
    { id: 'lab5e', notion: 'independance', enonce: LAB5N + r` La probabilité qu'il en voie au moins une est :`, choix: [r`$1 - 0{,}8^{n}$`, r`$0{,}2^{n}$`, r`$0{,}2 \times n$`], bonne: 0,
      pourquoi: [r`Il n'en voit aucune avec la probabilité $0{,}8^{n}$ (produit de $n$ contraires indépendants). On retranche à 1.`, r`$0{,}2^{n}$ est la probabilité qu'il les voie <b>toutes</b>.`, r`On ne peut pas additionner : les événements ne sont pas incompatibles. D'ailleurs $0{,}2 \times n$ dépasserait 1 dès $n = 6$.`] },
    { id: 'lab5f', notion: 'independance', enonce: LAB5N + r` Combien de campagnes faut-il au minimum pour que la probabilité qu'il en voie au moins une soit au moins égale à 0,90 ?`, choix: [r`11`, r`10`, r`5`], bonne: 0,
      pourquoi: [r`$1 - 0{,}8^{n} \ge 0{,}90$ donne $n \ge \dfrac{\ln(0{,}1)}{\ln(0{,}8)} \approx 10{,}32$, donc 11 campagnes.`, r`Avec 10 campagnes : $1 - 0{,}8^{10} \approx 0{,}893$, juste en dessous de 0,90. Il faut arrondir à l'entier supérieur.`, r`Tu as fait $5 \times 0{,}2 = 1$ : les probabilités ne s'additionnent pas. Avec 5 campagnes, $1 - 0{,}8^{5} \approx 0{,}672$.`],
      correction: [[r`Condition.`, r`1 - 0{,}8^{n} \ge 0{,}90 \iff 0{,}8^{n} \le 0{,}10`], [r`Logarithme des deux côtés.`, r`n\,\ln(0{,}8) \le \ln(0{,}1)`], [r`$\ln(0{,}8) \approx -0{,}223$ est négatif : l'inégalité change de sens quand on divise.`, r`n \ge \dfrac{\ln(0{,}1)}{\ln(0{,}8)} \approx \dfrac{-2{,}3026}{-0{,}2231} \approx 10{,}32`], [r`$n$ est entier : 11. Vérification.`, r`1 - 0{,}8^{10} \approx 0{,}893 \qquad 1 - 0{,}8^{11} \approx 0{,}914`]] },
    { id: 'lab2e', notion: 'independance', enonce: LAB2 + r` On a $P(L) = 0{,}60$, $P(M) = 0{,}55$ et $P(L \cap M) = 0{,}25$. Les événements $L$ et $M$ sont :`, choix: [r`ni incompatibles ni indépendants`, r`incompatibles`, r`indépendants`], bonne: 0,
      pourquoi: [r`Pas incompatibles : $P(L \cap M) = 0{,}25 \neq 0$. Pas indépendants : $P(L)\,P(M) = 0{,}33 \neq 0{,}25$.`, r`50 clients ont acheté en ligne <b>et</b> en magasin : $L \cap M$ n'est pas vide.`, r`$P(L)\,P(M) = 0{,}60 \times 0{,}55 = 0{,}33$, différent de $P(L \cap M) = 0{,}25$.`],
      correction: [[r`Incompatibles ? Il faudrait $P(L \cap M) = 0$.`, r`P(L \cap M) = \dfrac{50}{200} = 0{,}25 \neq 0`], [r`Indépendants ? Il faudrait $P(L \cap M) = P(L)\,P(M)$.`, r`P(L)\,P(M) = 0{,}60 \times 0{,}55 = 0{,}33 \neq 0{,}25`], [r`On le voit aussi sur les conditionnelles : $P(L \mid M) \approx 0{,}455$ est différent de $P(L) = 0{,}60$.`, '']] },
    { id: 'ex1e', notion: 'independance', enonce: EX1 + r` Les événements $T$ et $B$ sont-ils indépendants ?`, choix: [r`Non : $P(T \cap B) = 0{,}18$ alors que $P(T)\,P(B) = 0{,}15$`, r`Oui : il y a autant de salariés avec prime que sans prime`, r`Oui : $P(T \cap B) = 0{,}18$ n'est pas nul`], bonne: 0,
      pourquoi: [r`$0{,}30 \times 0{,}50 = 0{,}15 \neq 0{,}18$. On le voit aussi avec $P(B \mid T) = 0{,}60 \neq P(B) = 0{,}50$.`, r`$P(B) = 0{,}50$ ne dit rien sur l'indépendance. Il faut comparer $P(T \cap B)$ et $P(T)\,P(B)$.`, r`Une intersection non nulle montre seulement qu'ils ne sont pas <b>incompatibles</b>. L'indépendance demande $P(T \cap B) = P(T)\,P(B)$.`],
      correction: [[r`Les trois probabilités.`, r`P(T) = 0{,}30 \qquad P(B) = 0{,}50 \qquad P(T \cap B) = 0{,}18`], [r`Produit.`, r`P(T)\,P(B) = 0{,}30 \times 0{,}50 = 0{,}15`], [r`Comparaison.`, r`0{,}15 \neq 0{,}18 \;:\; \text{pas indépendants}`], [r`Ceux qui ont demandé le télétravail ont plus souvent reçu une prime (60 % contre 50 % en général). Cela ne prouve aucun lien de cause à effet.`, '']] },
    { id: 'lab3d', notion: 'independance', enonce: LAB3 + r` Le tirage est maintenant <b>avec remise</b>. La probabilité que les deux téléphones soient conformes est :`, choix: [r`$\dfrac{9}{16} = 0{,}5625$, plus que sans remise`, r`$\dfrac{6}{11} \approx 0{,}545$, comme sans remise`, r`$\dfrac{9}{16} = 0{,}5625$, moins que sans remise`], bonne: 0,
      pourquoi: [r`Avec remise, les tirages sont indépendants : $\dfrac{9}{12} \times \dfrac{9}{12} = \dfrac{9}{16}$. Sans remise on trouvait $\dfrac{6}{11} \approx 0{,}545$.`, r`$\dfrac{6}{11}$ est le résultat sans remise. Avec remise, le carton est le même au second tirage : $\dfrac{9}{12}$ à nouveau.`, r`Le calcul est juste, mais $0{,}5625 > 0{,}545$ : avec remise, on ne « consomme » pas de téléphone conforme au premier tirage.`],
      correction: [[r`Avec remise, le carton est identique aux deux tirages, qui sont indépendants.`, r`P(C_1 \cap C_2) = \dfrac{9}{12} \times \dfrac{9}{12} = \left(\dfrac{3}{4}\right)^{2} = \dfrac{9}{16} = 0{,}5625`], [r`Comparaison avec le tirage sans remise.`, r`\dfrac{9}{16} = 0{,}5625 > \dfrac{6}{11} \approx 0{,}545`]] },
    { id: 'ex3a', notion: 'independance', enonce: EX3 + r` La probabilité que la commande réussisse est :`, choix: [r`$0{,}8379$`, r`$0{,}90$`, r`$0{,}9999$`], bonne: 0,
      pourquoi: [r`Les trois étapes doivent réussir (montage « en série ») : $0{,}98 \times 0{,}95 \times 0{,}90 = 0{,}8379$.`, r`0,90 est la fiabilité de l'étape la plus fragile. La commande est moins fiable encore, car les deux autres étapes peuvent aussi échouer.`, r`$1 - 0{,}02 \times 0{,}05 \times 0{,}10$ est la probabilité qu'<b>au moins une</b> étape réussisse. Il faut que les trois réussissent.`],
      correction: [[r`La commande réussit si les trois étapes réussissent.`, r`P(\text{réussite}) = P(\text{paiement} \cap \text{préparation} \cap \text{livraison})`], [r`Indépendance mutuelle : on multiplie.`, r`0{,}98 \times 0{,}95 \times 0{,}90 = 0{,}8379`]] },
    { id: 'ex3b', notion: 'independance', enonce: EX3 + r` La probabilité qu'<b>au moins une</b> étape échoue est :`, choix: [r`$0{,}1621$`, r`$0{,}17$`, r`$0{,}0001$`], bonne: 0,
      pourquoi: [r`C'est le contraire de « les trois réussissent » : $1 - 0{,}8379 = 0{,}1621$.`, r`Tu as additionné les trois probabilités d'échec ($0{,}02 + 0{,}05 + 0{,}10$). Les échecs ne sont pas incompatibles : cette somme compte plusieurs fois les cas où plusieurs étapes échouent.`, r`$0{,}02 \times 0{,}05 \times 0{,}10$ est la probabilité que les <b>trois</b> étapes échouent.`],
      correction: [[r`« Au moins une échoue » est le contraire de « aucune n'échoue », c'est-à-dire « la commande réussit ».`, r`P(\text{au moins un échec}) = 1 - P(\text{réussite})`], [r`On remplace.`, r`1 - 0{,}8379 = 0{,}1621`]] },
    { id: 'ex3c', notion: 'independance', enonce: EX3 + r` Un second transporteur, de fiabilité 0,90 et indépendant de tout le reste, prend le relais si le premier échoue : la livraison n'échoue que si les deux échouent. La probabilité de réussite de la commande devient environ :`, choix: [r`$0{,}9217$`, r`$0{,}7541$`, r`$0{,}99$`], bonne: 0,
      pourquoi: [r`La livraison réussit avec la probabilité $1 - 0{,}10^2 = 0{,}99$, puis $0{,}98 \times 0{,}95 \times 0{,}99 \approx 0{,}9217$.`, r`Tu as multiplié par 0,90 une fois de plus, comme si les deux transporteurs étaient en série. Ils sont en parallèle : un seul suffit.`, r`0,99 est la fiabilité de la livraison seule. Il reste à multiplier par le paiement et la préparation.`],
      correction: [[r`Les deux transporteurs sont en parallèle : la livraison échoue si les deux échouent.`, r`P(\text{livraison échoue}) = 0{,}10 \times 0{,}10 = 0{,}01`], [r`Fiabilité de la livraison.`, r`1 - 0{,}01 = 0{,}99`], [r`Les trois étapes restent en série.`, r`0{,}98 \times 0{,}95 \times 0{,}99 = 0{,}92169 \approx 0{,}9217`], [r`Interprétation : doubler le maillon le plus faible fait passer la réussite d'environ 83,8 % à 92,2 %.`, '']] },

    /* ================= Dénombrer : listes et arrangements ================= */
    { id: 'd1', notion: 'denombrement', enonce: r`On choisit $r$ objets parmi $n$. L'ordre compte et les répétitions sont interdites. L'outil est :`, choix: [r`les arrangements`, r`les listes avec répétition`, r`les combinaisons`], bonne: 0,
      pourquoi: [r`Ordre : oui. Répétitions : interdites. C'est $A_n^r = n(n-1)\cdots(n-r+1)$.`, r`Les listes avec répétition ($n^{r}$) servent quand les répétitions sont <b>permises</b>.`, r`Les combinaisons servent quand l'ordre <b>ne compte pas</b>.`] },
    { id: 'd2', notion: 'denombrement', enonce: r`Combien vaut $\dbinom{7}{7} = \dfrac{7!}{7!\,0!}$, et pourquoi ?`, choix: [r`1, car $0! = 1$ : il y a une seule façon de prendre les 7 objets`, r`0, car il ne reste aucun objet à écarter`, r`il n'est pas défini, car on divise par $0!$`], bonne: 0,
      pourquoi: [r`Par convention $0! = 1$, ce qui donne $\dfrac{5\,040}{5\,040 \times 1} = 1$ : prendre tous les objets ne se fait que d'une façon.`, r`Écarter 0 objet se fait d'une façon (on n'écarte rien) : $\dbinom{7}{0} = \dbinom{7}{7} = 1$, pas 0.`, r`$0!$ n'est pas nul : par convention $0! = 1$, justement pour que ces formules fonctionnent.`] },
    { id: 'd3', notion: 'denombrement', enonce: r`Une permutation de $n$ objets est :`, choix: [r`un arrangement des $n$ objets (cas $r = n$) : il y en a $n!$`, r`un sous-ensemble de $n$ objets : il y en a $1$`, r`une liste avec répétition de $n$ objets : il y en a $n^{n}$`], bonne: 0,
      pourquoi: [r`On range tous les objets dans un certain ordre : $A_n^n = n \times (n-1) \times \cdots \times 1 = n!$.`, r`Un sous-ensemble ne tient pas compte de l'ordre. Dans une permutation, c'est justement l'ordre qui change.`, r`Dans une permutation, chaque objet apparaît une fois et une seule : pas de répétition.`] },
    { id: 'd4', notion: 'denombrement', enonce: r`On effectue $r$ tirages <b>avec remise</b> parmi $n$ boules distinctes, en tenant compte de l'ordre. Le nombre de résultats est :`, choix: [r`$n^{r}$`, r`$A_n^r$`, r`$\dbinom{n}{r}$`], bonne: 0,
      pourquoi: [r`Avec remise, il y a $n$ choix à chacun des $r$ tirages : listes avec répétition.`, r`$A_n^r$ correspond aux tirages <b>sans</b> remise (ordre compté) : $n$ choix, puis $n - 1$…`, r`$\binom{n}{r}$ ne tient pas compte de l'ordre et interdit les répétitions.`] },
    { id: 'd5', notion: 'denombrement', enonce: r`Un menu propose 4 entrées et 5 plats. Le client prend soit une entrée et un plat, soit un plat seul. Combien de menus différents peut-il composer ?`, choix: [r`25`, r`20`, r`9`], bonne: 0,
      pourquoi: [r`Entrée + plat : $4 \times 5 = 20$ menus. Plat seul : 5 menus. Les deux cas sont distincts, on les additionne : 25.`, r`20 ne compte que les menus avec entrée : il manque les 5 menus « plat seul ».`, r`On additionne les cas qui s'excluent, mais à l'intérieur d'un cas à deux étapes, on multiplie : $4 \times 5$, pas $4 + 5$.`],
      correction: [[r`Cas 1 : une entrée puis un plat (principe multiplicatif).`, r`4 \times 5 = 20`], [r`Cas 2 : un plat seul.`, r`5`], [r`Les deux cas sont incompatibles : on additionne.`, r`20 + 5 = 25`]] },
    { id: 'dg1', notion: 'denombrement', gen: () => {
      let cas, n, rr, quoi, faux, pq, ch;
      do {
        cas = entier(0, 2);
        if (cas === 0) { n = 10; rr = entier(3, 5); quoi = r`Un code est formé de ${rr} chiffres (de 0 à 9), les répétitions étant permises. Le nombre de codes possibles est :`; }
        if (cas === 1) { n = 26; rr = entier(2, 3); quoi = r`Un identifiant est formé de ${rr} lettres (parmi 26), les répétitions étant permises. Le nombre d'identifiants possibles est :`; }
        if (cas === 2) { n = 3; rr = entier(4, 7); quoi = r`Un QCM comporte ${rr} questions, chacune avec 3 réponses possibles. Le nombre de façons de remplir la grille (une réponse par question) est :`; }
        faux = cas === 2 ? rr ** n : arr(n, rr);
        pq = cas === 2 ? r`Tu as inversé les rôles : $${rr}^{3}$ au lieu de $3^{${rr}}$. Il y a 3 choix pour <b>chacune</b> des ${rr} questions.` : r`$${desc(n, rr)}$ interdit de réutiliser un même caractère. Ici les répétitions sont permises : ${n} choix à chaque position.`;
        ch = [`$${fr(n ** rr)}$`, `$${fr(faux)}$`, `$${fr(n * rr)}$`];
      } while (!distincts(ch));
      return { enonce: quoi, choix: ch, bonne: 0,
        pourquoi: [r`Ordre compté, répétitions permises : $${n}^{${rr}} = ${fr(n ** rr)}$.`, pq, r`Tu as multiplié ${n} par ${rr}. Il faut multiplier ${n} par lui-même ${rr} fois : $${n}^{${rr}}$.`],
        correction: [[r`${n} possibilités pour chacune des ${rr} positions (principe multiplicatif).`, r`${Array(rr).fill(n).join(r` \times `)}`], [r`C'est une liste avec répétition.`, r`${n}^{${rr}} = ${fr(n ** rr)}`]] };
    } },
    { id: 'dg2', notion: 'denombrement', gen: () => {
      const n = entier(6, 12), rr = entier(2, 4);
      return { enonce: r`Un jury classe les ${rr} meilleurs projets (du premier au ${rr === 2 ? 'deuxième' : rr === 3 ? 'troisième' : 'quatrième'}, sans ex æquo) parmi ${n} projets. Le nombre de classements possibles est :`, choix: [`$${fr(arr(n, rr))}$`, `$${fr(comb(n, rr))}$`, `$${fr(n ** rr)}$`], bonne: 0,
        pourquoi: [r`L'ordre compte, pas de répétition : $A_{${n}}^{${rr}} = ${desc(n, rr)} = ${fr(arr(n, rr))}$.`, r`$\binom{${n}}{${rr}}$ compte les groupes de ${rr} projets sans les classer. Ici les rangs sont différents : l'ordre compte.`, r`$${n}^{${rr}}$ autoriserait un même projet à occuper plusieurs rangs. Les répétitions sont interdites.`],
        correction: [[r`Rangs différents : l'ordre compte. Un projet n'a qu'un rang : pas de répétition. C'est un arrangement.`, r`A_{${n}}^{${rr}}`], [r`${rr} facteurs, en descendant à partir de ${n}.`, r`A_{${n}}^{${rr}} = ${desc(n, rr)} = ${fr(arr(n, rr))}`]] };
    } },
    { id: 'dg3', notion: 'denombrement', gen: () => {
      const n = entier(4, 7);
      return { enonce: r`${n} équipes, dont les équipes $A$ et $B$, passent un oral l'une après l'autre. Combien d'ordres de passage placent $A$ avant $B$ (pas forcément juste avant) ?`, choix: [`$${fr(fact(n) / 2)}$`, `$${fr(fact(n))}$`, `$${fr(fact(n - 1))}$`], bonne: 0,
        pourquoi: [r`Il y a $${n}! = ${fr(fact(n))}$ ordres. En échangeant $A$ et $B$, on associe chaque ordre « $A$ avant $B$ » à un ordre « $B$ avant $A$ » : exactement la moitié, $${fr(fact(n) / 2)}$.`,
          r`$${n}!$ compte tous les ordres, y compris ceux où $B$ passe avant $A$.`,
          r`$(${n} - 1)! = ${fr(fact(n - 1))}$ compte les ordres où $A$ passe <b>en premier</b>. Mais $A$ peut passer avant $B$ sans être le premier.`],
        correction: [[r`Nombre total d'ordres de passage.`, r`${n}! = ${fr(fact(n))}`], [r`Échanger $A$ et $B$ fait passer d'un ordre « $A$ avant $B$ » à un ordre « $B$ avant $A$ » : les deux familles ont la même taille.`, r`\dfrac{${n}!}{2} = ${fr(fact(n) / 2)}`]] };
    } },
    { id: 'dg4', notion: 'denombrement', gen: () => {
      let e, p, d, ch; do { e = entier(2, 6); p = entier(2, 6); d = entier(2, 6); ch = [`${p * (e + 1) * (d + 1)}`, `${e * p * d}`, `${p * (e + d + 1)}`]; } while (!distincts(ch));
      return { enonce: r`Un restaurant propose ${e} entrées, ${p} plats et ${d} desserts. Un menu comprend obligatoirement un plat ; l'entrée et le dessert sont facultatifs (on peut prendre les deux, un seul ou aucun). Le nombre de menus différents est :`, choix: ch, bonne: 0,
        pourquoi: [r`Pour l'entrée, ${e + 1} possibilités (une des ${e}, ou pas d'entrée) ; de même ${d + 1} pour le dessert. Principe multiplicatif : $${e + 1} \times ${p} \times ${d + 1} = ${ch[0]}$.`,
          r`$${e} \times ${p} \times ${d}$ compte seulement les menus complets. L'entrée et le dessert étant facultatifs, « rien » est une possibilité de plus à chaque étape.`,
          r`Tu as compté plat seul, plat + entrée, plat + dessert, mais oublié les menus avec entrée <b>et</b> dessert.`],
        correction: [[r`Trois étapes : entrée (ou rien), plat, dessert (ou rien).`, r`(${e} + 1) \times ${p} \times (${d} + 1)`], [r`Principe multiplicatif.`, r`${e + 1} \times ${p} \times ${d + 1} = ${ch[0]}`]] };
    } },
    { id: 'dg5', notion: 'denombrement', gen: () => {
      const L = entier(1, 3), c = entier(2, 4), bon = 26 ** L * 10 ** c;
      return { enonce: r`Un code est formé de ${L === 1 ? '1 lettre' : `${L} lettres`} (sur 26) suivie${L === 1 ? '' : 's'} de ${c} chiffres, répétitions permises. Le nombre de codes possibles est :`, choix: [`$${fr(bon)}$`, `$${fr(26 * L * 10 * c)}$`, `$${fr(26 ** L + 10 ** c)}$`], bonne: 0,
        pourquoi: [r`$26^{${L}} \times 10^{${c}} = ${fr(26 ** L)} \times ${fr(10 ** c)} = ${fr(bon)}$.`, r`Tu as calculé $(26 \times ${L}) \times (10 \times ${c})$. Chaque position est une étape : 26 choix par lettre, 10 par chiffre, à multiplier entre eux.`, r`Tu as additionné les deux blocs. On choisit les lettres <b>et</b> les chiffres : on multiplie.`],
        correction: [[r`Les lettres : 26 choix à chaque position, répétitions permises.`, r`26^{${L}} = ${fr(26 ** L)}`], [r`Les chiffres : 10 choix à chaque position.`, r`10^{${c}} = ${fr(10 ** c)}`], [r`Principe multiplicatif : on enchaîne les deux blocs.`, r`${fr(26 ** L)} \times ${fr(10 ** c)} = ${fr(bon)}`]] };
    } },
    { id: 'lab6a', notion: 'denombrement', enonce: r`Un fabricant propose un sac en 4 coloris, 3 tailles et 2 matières, toutes les associations étant possibles. Le nombre de modèles différents est :`, choix: ['$24$', '$9$', '$12$'], bonne: 0,
      pourquoi: [r`Principe multiplicatif : $4 \times 3 \times 2 = 24$.`, r`Tu as additionné $4 + 3 + 2$. Chaque coloris se combine avec chaque taille et chaque matière : on multiplie.`, r`$4 \times 3 = 12$ ne tient compte que des coloris et des tailles. Il reste à multiplier par les 2 matières.`] },
    { id: 'lab6b', notion: 'denombrement', enonce: r`Un code secret est formé de 4 chiffres (de 0 à 9) <b>tous différents</b>. Le nombre de codes possibles est :`, choix: [r`$5\,040$`, r`$10\,000$`, r`$210$`], bonne: 0,
      pourquoi: [r`L'ordre compte, pas de répétition : $A_{10}^{4} = 10 \times 9 \times 8 \times 7 = 5\,040$.`, r`$10^4$ compte aussi les codes où un chiffre se répète, comme 1123. Ici les chiffres sont tous différents.`, r`$\binom{10}{4} = 210$ compte les groupes de 4 chiffres sans ordre. Or 1234 et 4321 sont deux codes différents.`],
      correction: [[r`Ordre : oui (1234 et 4321 sont différents). Répétitions : interdites. Arrangement.`, r`A_{10}^{4}`], [r`4 facteurs en descendant à partir de 10.`, r`A_{10}^{4} = 10 \times 9 \times 8 \times 7 = 5\,040`], [r`Si le code est choisi au hasard, tous les codes sont équiprobables : probabilité de le deviner en un essai.`, r`\dfrac{1}{5\,040} \approx 0{,}0002`]] },
    { id: 'lab6c', notion: 'denombrement', enonce: r`Un code secret est formé de 4 chiffres (de 0 à 9) tous différents, choisi au hasard. La probabilité de le deviner en un essai est :`, choix: [r`$\dfrac{1}{5\,040}$`, r`$\dfrac{1}{10\,000}$`, r`$\dfrac{4}{10}$`], bonne: 0,
      pourquoi: [r`Un cas favorable sur $A_{10}^{4} = 5\,040$ codes équiprobables.`, r`$10\,000 = 10^4$ est le nombre de codes quand les répétitions sont permises (exemple 8.13 du cours). Ici les chiffres sont tous différents.`, r`Il n'y a qu'un seul bon code : un cas favorable, sur le nombre total de codes.`] },
    { id: 'lab6d', notion: 'denombrement', enonce: r`Un jury examine 8 projets. Le nombre de façons d'attribuer un premier, un deuxième et un troisième prix à trois projets différents (sans ex æquo) est :`, choix: ['$336$', '$56$', '$512$'], bonne: 0,
      pourquoi: [r`Les prix sont différents, l'ordre compte : $A_8^3 = 8 \times 7 \times 6 = 336$.`, r`56 est $\binom{8}{3}$ : le nombre de groupes de 3 projets, sans dire qui a quel prix.`, r`$8^3 = 512$ autoriserait un même projet à recevoir plusieurs prix.`],
      correction: [[r`Trois prix différents : l'ordre compte. Trois projets différents : pas de répétition.`, r`A_{8}^{3} = 8 \times 7 \times 6 = 336`]] },
    { id: 'lab6f', notion: 'denombrement', enonce: r`Un jury examine 8 projets. Le nombre de façons de fixer l'ordre de présentation des 8 projets est :`, choix: [r`$40\,320$`, r`$64$`, r`$16\,777\,216$`], bonne: 0,
      pourquoi: [r`C'est une permutation des 8 projets : $8! = 40\,320$.`, r`Tu as calculé $8 \times 8$. Il y a 8 choix pour le premier, 7 pour le deuxième, etc. : $8 \times 7 \times \cdots \times 1$.`, r`$8^8$ autoriserait un projet à être présenté plusieurs fois.`],
      correction: [[r`On range tous les projets : permutation.`, r`8! = 8 \times 7 \times 6 \times 5 \times 4 \times 3 \times 2 \times 1 = 40\,320`]] },
    { id: 'ex4d', notion: 'denombrement', enonce: r`Parmi 9 personnes, de combien de façons peut-on attribuer les postes de président, trésorier et secrétaire (trois personnes différentes) ?`, choix: ['$504$', '$84$', '$729$'], bonne: 0,
      pourquoi: [r`Postes différents : l'ordre compte. $A_9^3 = 9 \times 8 \times 7 = 504$.`, r`84 est $\binom{9}{3}$ : un comité de 3 personnes sans rôles. Avec des postes distincts, chaque comité donne $3! = 6$ répartitions.`, r`$9^3 = 729$ permettrait à une même personne de cumuler plusieurs postes.`],
      correction: [[r`9 choix pour le président, puis 8 pour le trésorier, puis 7 pour le secrétaire.`, r`A_{9}^{3} = 9 \times 8 \times 7 = 504`]] },
    { id: 'ex4e', notion: 'denombrement', enonce: r`Combien y a-t-il de codes de 2 lettres (sur 26) suivies de 3 chiffres, répétitions permises ?`, choix: [r`$676\,000$`, r`$468\,000$`, r`$1\,676$`], bonne: 0,
      pourquoi: [r`$26^2 \times 10^3 = 676 \times 1\,000 = 676\,000$.`, r`$26 \times 25 \times 10 \times 9 \times 8$ : tu as interdit les répétitions. L'énoncé les permet.`, r`Tu as additionné $26^2 + 10^3$. On choisit les lettres <b>et</b> les chiffres : on multiplie.`],
      correction: [[r`Les lettres : liste avec répétition de 2 lettres parmi 26.`, r`26^{2} = 676`], [r`Les chiffres : liste avec répétition de 3 chiffres parmi 10.`, r`10^{3} = 1\,000`], [r`Principe multiplicatif.`, r`676 \times 1\,000 = 676\,000`]] },

    /* ================= Combinaisons ================= */
    { id: 'prof7', num: 807, source: 'prof', fixe: true, notion: 'combinaisons', enonce: r`Le nombre de façons de choisir 3 personnes parmi 10, sans distinguer leurs rôles, est :`,
      choix: ['120', '720', r`1 000`], bonne: 0,
      pourquoi: [r`Sans rôles : combinaison. $\binom{10}{3} = \dfrac{10 \times 9 \times 8}{3!} = \dfrac{720}{6} = 120$.`, r`720 est $A_{10}^{3} = 10 \times 9 \times 8$ : ce serait juste avec trois rôles distincts. Sans rôles, on divise par $3! = 6$.`, r`$10^3$ compte les listes avec répétition : ordre compté et même personne choisie plusieurs fois.`] },
    { id: 'k1', notion: 'combinaisons', enonce: r`Une combinaison de $r$ objets pris parmi $n$ est :`, choix: [r`un sous-ensemble à $r$ éléments : sans ordre et sans répétition`, r`une suite ordonnée de $r$ éléments distincts`, r`une suite ordonnée de $r$ éléments, répétitions permises`], bonne: 0,
      pourquoi: [r`Proposition 8.10 : on forme un groupe, l'ordre n'a pas d'importance.`, r`C'est la définition d'un <b>arrangement</b> : l'ordre y compte.`, r`C'est la définition d'une <b>liste avec répétition</b> ($n^{r}$).`] },
    { id: 'k2', notion: 'combinaisons', enonce: r`Le lien entre combinaisons et arrangements est :`, choix: [r`$\dbinom{n}{r} = \dfrac{A_n^r}{r!}$`, r`$\dbinom{n}{r} = A_n^r \times r!$`, r`$\dbinom{n}{r} = \dfrac{A_n^r}{r}$`], bonne: 0,
      pourquoi: [r`Chaque sous-ensemble de $r$ éléments donne $r!$ arrangements : on divise par $r!$.`, r`Il y a <b>moins</b> de combinaisons que d'arrangements (on oublie l'ordre) : on divise, on ne multiplie pas.`, r`Un groupe de $r$ éléments peut être ordonné de $r!$ façons, pas de $r$ façons.`] },
    { id: 'k3', notion: 'combinaisons', enonce: r`L'égalité $\dbinom{n}{r} = \dbinom{n}{n-r}$ s'explique ainsi :`, choix: [r`choisir $r$ objets, c'est écarter les $n - r$ autres`, r`l'ordre des objets choisis ne compte pas`, r`on sépare les choix qui contiennent un objet donné des autres`], bonne: 0,
      pourquoi: [r`À chaque groupe de $r$ objets retenus correspond exactement un groupe de $n - r$ objets laissés de côté.`, r`C'est vrai pour toute combinaison, mais ce n'est pas ce qui explique la symétrie.`, r`C'est l'idée de la relation de Pascal, $\binom{n}{r} = \binom{n-1}{r-1} + \binom{n-1}{r}$.`] },
    { id: 'k4', notion: 'combinaisons', enonce: r`Pour tout entier $n$, la somme $\dbinom{n}{0} + \dbinom{n}{1} + \cdots + \dbinom{n}{n}$ vaut :`, choix: [r`$2^{n}$`, r`$n!$`, r`$n^{2}$`], bonne: 0,
      pourquoi: [r`Proposition 8.11 : la somme compte toutes les parties d'un ensemble à $n$ éléments. Pour $n = 4$ : $1 + 4 + 6 + 4 + 1 = 16$.`, r`$n!$ compte les permutations. Vérifie avec $n = 4$ : la ligne du triangle de Pascal donne 16, pas 24.`, r`Vérifie avec $n = 3$ : $1 + 3 + 3 + 1 = 8 = 2^3$, pas 9.`] },
    { id: 'k5', notion: 'combinaisons', enonce: r`Parmi 8 projets (5 numériques, 3 environnementaux), on en tire 3. Un étudiant compte les cas possibles avec $\dbinom{8}{3} = 56$ et les cas favorables à « exactement 2 numériques » avec $A_5^2 \times 3 = 60$. Il trouve $\dfrac{60}{56} > 1$. Comment corriger ?`, choix: [r`Compter aussi les favorables sans ordre : $\dbinom{5}{2} \times 3 = 30$, d'où $\dfrac{30}{56}$`, r`Compter aussi les possibles avec ordre : $A_8^3 = 336$, d'où $\dfrac{60}{336}$`, r`Additionner au lieu de multiplier : $\dbinom{5}{2} + \dbinom{3}{1} = 13$, d'où $\dfrac{13}{56}$`], bonne: 0,
      pourquoi: [r`Favorables et possibles doivent être comptés avec le même modèle. Sans ordre : 10 paires de projets numériques, et 3 choix pour le projet environnemental.`, r`Avec l'ordre partout, il faudrait aussi placer le projet environnemental en 1re, 2e ou 3e position : $3 \times 5 \times 4 \times 3 = 180$ favorables, et $\dfrac{180}{336} = \dfrac{30}{56}$. Le 60 ne compte pas ces positions.`, r`On choisit les numériques <b>et</b> l'environnemental : c'est une succession d'étapes, on multiplie.`] },
    { id: 'kg1', notion: 'combinaisons', gen: () => {
      const n = entier(6, 12), rr = entier(2, 4), quoi = tirer([r`Un comité de ${rr} personnes est choisi parmi ${n} salariés, sans distinguer les rôles. Le nombre de comités possibles est :`, r`Un jury retient ${rr} projets parmi ${n}, qui recevront tous la même subvention. Le nombre de choix possibles est :`, r`Un client choisit ${rr} parfums différents parmi ${n} pour composer un coffret. Le nombre de coffrets possibles est :`]);
      return { enonce: quoi, choix: [`$${fr(comb(n, rr))}$`, `$${fr(arr(n, rr))}$`, `$${fr(n ** rr)}$`], bonne: 0,
        pourquoi: [r`Sans ordre, sans répétition : $\binom{${n}}{${rr}} = \dfrac{${desc(n, rr)}}{${rr}!} = ${fr(comb(n, rr))}$.`, r`$${desc(n, rr)}$ compte les arrangements, où l'ordre compte. Ici on forme un groupe : il faut diviser par $${rr}! = ${fact(rr)}$.`, r`$${n}^{${rr}}$ tient compte de l'ordre et autorise les répétitions. Ici : ni l'un ni l'autre.`],
        correction: [[r`L'ordre ne compte pas et il n'y a pas de répétition : combinaison.`, r`\binom{${n}}{${rr}} = \dfrac{A_{${n}}^{${rr}}}{${rr}!}`], [r`En haut, ${rr} facteurs en descendant à partir de ${n}. En bas, $${rr}!$.`, r`\binom{${n}}{${rr}} = \dfrac{${desc(n, rr)}}{${desc(rr, rr)}} = \dfrac{${fr(arr(n, rr))}}{${fact(rr)}} = ${fr(comb(n, rr))}`]] };
    } },
    { id: 'kg2', notion: 'combinaisons', gen: () => {
      let n, rr; do { n = entier(7, 12); rr = entier(1, 3); } while (n === 2 * rr + 1 || n === 2 * rr);
      return { enonce: r`$\dbinom{${n}}{${n - rr}}$ est égal à :`, choix: [r`$\dbinom{${n}}{${rr}}$`, r`$\dbinom{${n}}{${rr + 1}}$`, r`$\dbinom{${n - 1}}{${rr}}$`], bonne: 0,
        pourquoi: [r`Symétrie : $\binom{n}{n-r} = \binom{n}{r}$, et $${n} - ${n - rr} = ${rr}$. Les deux valent ${nb(comb(n, rr))}.`, r`$${n} - ${n - rr} = ${rr}$, pas ${rr + 1}. Choisir ${n - rr} objets parmi ${n}, c'est en écarter ${rr}.`, r`La symétrie garde le même $n$ : $\binom{${n}}{${n - rr}} = \binom{${n}}{${rr}}$. Seul le nombre du bas change.`] };
    } },
    { id: 'kg3', notion: 'combinaisons', gen: () => {
      let a, b, rr, k, ch, den, x, y;
      do {
        a = entier(4, 7); b = entier(3, 5); rr = entier(3, 4); k = entier(1, rr - 1);
        den = comb(a + b, rr); x = comb(a, k); y = comb(b, rr - k);
        ch = [x * y, x, x + y].map(v => r`$\dfrac{${v}}{${den}} ${eq(v / den)} ${fr(v / den, 3)}$`);
      } while (rr - k > b || !distincts(ch) || distincts([x * y, x, x + y]) === false);
      return { enonce: r`On tire au sort un comité de ${rr} personnes parmi ${a} commerciaux et ${b} ingénieurs. La probabilité qu'il compte exactement ${k} commercia${k > 1 ? 'ux' : 'l'} est :`, choix: ch, bonne: 0,
        pourquoi: [r`$\dfrac{\binom{${a}}{${k}} \times \binom{${b}}{${rr - k}}}{\binom{${a + b}}{${rr}}} = \dfrac{${x} \times ${y}}{${den}}$.`, r`Tu as choisi les ${k} commercia${k > 1 ? 'ux' : 'l'}, mais pas les ${rr - k} ingénieur${rr - k > 1 ? 's' : ''} qui complètent le comité : il faut multiplier par $\binom{${b}}{${rr - k}} = ${y}$.`, r`Tu as additionné $${x} + ${y}$. On choisit les commerciaux <b>et</b> les ingénieurs : principe multiplicatif, $${x} \times ${y}$.`],
        correction: [[r`Cas possibles : les comités de ${rr} personnes parmi ${a + b}, équiprobables.`, r`\text{card}\,\Omega = \binom{${a + b}}{${rr}} = ${den}`], [r`Cas favorables : ${k} parmi les ${a} commerciaux <b>et</b> ${rr - k} parmi les ${b} ingénieurs.`, r`\binom{${a}}{${k}} \times \binom{${b}}{${rr - k}} = ${x} \times ${y} = ${x * y}`], [r`Quotient.`, r`P = \dfrac{${x * y}}{${den}} ${pgcd(x * y, den) > 1 ? `= ${frac(x * y, den)} ` : ''}${eq(x * y / den)} ${fr(x * y / den, 3)}`]] };
    } },
    { id: 'kg4', notion: 'combinaisons', gen: () => {
      let a, b, rr, ch, den, aucun, un;
      do {
        a = entier(4, 7); b = entier(3, 5); rr = entier(2, 3);
        den = comb(a + b, rr); aucun = comb(a, rr); un = b * comb(a, rr - 1);
        ch = [den - aucun, aucun, un].map(v => r`$\dfrac{${v}}{${den}} ${eq(v / den)} ${fr(v / den, 3)}$`);
      } while (!distincts(ch) || !distincts([den - aucun, aucun, un]));
      return { enonce: r`On tire au sort un comité de ${rr} personnes parmi ${a} commerciaux et ${b} ingénieurs. La probabilité qu'il compte <b>au moins un</b> ingénieur est :`, choix: ch, bonne: 0,
        pourquoi: [r`Par le contraire : $1 - \dfrac{\binom{${a}}{${rr}}}{\binom{${a + b}}{${rr}}} = 1 - \dfrac{${aucun}}{${den}} = \dfrac{${den - aucun}}{${den}}$.`, r`C'est la probabilité qu'il n'y ait <b>aucun</b> ingénieur (${rr} commerciaux). Il reste à la retrancher à 1.`, r`C'est la probabilité d'avoir <b>exactement</b> un ingénieur. « Au moins un » inclut aussi les comités qui en comptent davantage.`],
        correction: [[r`Cas possibles.`, r`\text{card}\,\Omega = \binom{${a + b}}{${rr}} = ${den}`], [r`Événement contraire : aucun ingénieur, donc ${rr} commerciaux parmi ${a}.`, r`\binom{${a}}{${rr}} = ${aucun}`], [r`Probabilité du contraire.`, r`P(\text{aucun}) = \dfrac{${aucun}}{${den}}`], [r`On retranche à 1.`, r`P(\text{au moins un}) = 1 - \dfrac{${aucun}}{${den}} = \dfrac{${den - aucun}}{${den}} ${eq((den - aucun) / den)} ${fr((den - aucun) / den, 3)}`]] };
    } },
    { id: 'kg5', notion: 'combinaisons', gen: () => {
      let n, rr; do { n = entier(5, 9); rr = entier(2, n - 2); } while (n === 2 * rr - 1);
      return { enonce: r`D'après la relation de Pascal, $\dbinom{${n - 1}}{${rr - 1}} + \dbinom{${n - 1}}{${rr}}$ est égal à :`, choix: [r`$\dbinom{${n}}{${rr}}$`, r`$\dbinom{${2 * n - 2}}{${2 * rr - 1}}$`, r`$\dbinom{${n}}{${rr - 1}}$`], bonne: 0,
        pourquoi: [r`$\binom{n}{r} = \binom{n-1}{r-1} + \binom{n-1}{r}$ avec $n = ${n}$ et $r = ${rr}$ : $${comb(n - 1, rr - 1)} + ${comb(n - 1, rr)} = ${comb(n, rr)}$.`, r`On n'additionne pas les nombres du haut entre eux ni ceux du bas. Dans le triangle de Pascal, la somme de deux voisins donne le nombre de la ligne suivante.`, r`Le nombre du bas est le plus grand des deux, ${rr} : $\binom{${n}}{${rr}} = ${comb(n, rr)}$, alors que $\binom{${n}}{${rr - 1}} = ${comb(n, rr - 1)}$.`] };
    } },
    { id: 'lab6e', notion: 'combinaisons', enonce: r`Un jury examine 8 projets. Le nombre de façons de choisir 3 projets qui recevront chacun la même subvention est :`, choix: ['$56$', '$336$', '$24$'], bonne: 0,
      pourquoi: [r`Même subvention : l'ordre ne compte pas. $\binom{8}{3} = \dfrac{8 \times 7 \times 6}{3!} = \dfrac{336}{6} = 56$.`, r`336 est $A_8^3$ : ce serait juste avec un premier, un deuxième et un troisième prix. Ici les trois projets sont à égalité.`, r`Tu as calculé $8 \times 3$. Il faut $\dfrac{8 \times 7 \times 6}{3 \times 2 \times 1}$.`],
      correction: [[r`Sans ordre, sans répétition : combinaison.`, r`\binom{8}{3} = \dfrac{A_{8}^{3}}{3!}`], [r`On calcule.`, r`\binom{8}{3} = \dfrac{8 \times 7 \times 6}{3 \times 2 \times 1} = \dfrac{336}{6} = 56`]] },
    { id: 'lab6g', notion: 'combinaisons', enonce: r`Parmi 8 projets, 5 sont numériques et 3 environnementaux. On en tire 3 au hasard, sans remise. La probabilité d'obtenir exactement 2 projets numériques est :`, choix: [r`$\dfrac{30}{56} = \dfrac{15}{28} \approx 0{,}536$`, r`$\dfrac{10}{56} \approx 0{,}179$`, r`$\dfrac{13}{56} \approx 0{,}232$`], bonne: 0,
      pourquoi: [r`$\binom{5}{2} \times \binom{3}{1} = 10 \times 3 = 30$ cas favorables, sur $\binom{8}{3} = 56$.`, r`Tu as choisi les 2 projets numériques ($\binom{5}{2} = 10$) mais pas le troisième projet, qui doit être environnemental : 3 choix.`, r`Tu as additionné $10 + 3$. On choisit les numériques <b>et</b> l'environnemental : on multiplie.`],
      correction: [[r`Cas possibles : 3 projets parmi 8.`, r`\text{card}\,\Omega = \binom{8}{3} = 56`], [r`Cas favorables : 2 numériques parmi 5 et 1 environnemental parmi 3.`, r`\binom{5}{2} \times \binom{3}{1} = 10 \times 3 = 30`], [r`Quotient.`, r`P = \dfrac{30}{56} = \dfrac{15}{28} \approx 0{,}536`]] },
    { id: 'lab6h', notion: 'combinaisons', enonce: r`Parmi 8 projets, 5 sont numériques et 3 environnementaux. On en tire 3 au hasard, sans remise. La probabilité d'obtenir <b>au moins un</b> projet environnemental est :`, choix: [r`$\dfrac{46}{56} = \dfrac{23}{28} \approx 0{,}821$`, r`$\dfrac{10}{56} \approx 0{,}179$`, r`$\dfrac{30}{56} \approx 0{,}536$`], bonne: 0,
      pourquoi: [r`Par le contraire : aucun environnemental = 3 numériques, soit $\binom{5}{3} = 10$ cas. $1 - \dfrac{10}{56} = \dfrac{46}{56}$.`, r`C'est la probabilité de n'avoir <b>aucun</b> projet environnemental. Il reste à la retrancher à 1.`, r`C'est la probabilité d'en avoir <b>exactement un</b>. « Au moins un » inclut aussi 2 ou 3 projets environnementaux.`],
      correction: [[r`Contraire de « au moins un environnemental » : les 3 projets sont numériques.`, r`\binom{5}{3} = 10`], [r`Probabilité du contraire.`, r`P(\text{aucun}) = \dfrac{10}{56} = \dfrac{5}{28}`], [r`On retranche à 1.`, r`P(\text{au moins un}) = 1 - \dfrac{5}{28} = \dfrac{23}{28} \approx 0{,}821`]] },
    { id: 'lab3e', notion: 'combinaisons', enonce: LAB3 + r` Le tirage est sans remise. En raisonnant avec des combinaisons, la probabilité que les deux téléphones soient conformes s'écrit :`, choix: [r`$\dfrac{\binom{9}{2}}{\binom{12}{2}} = \dfrac{36}{66} = \dfrac{6}{11}$`, r`$\dfrac{\binom{9}{2}}{A_{12}^{2}} = \dfrac{36}{132} = \dfrac{3}{11}$`, r`$\dfrac{\binom{3}{2}}{\binom{12}{2}} = \dfrac{3}{66} = \dfrac{1}{22}$`], bonne: 0,
      pourquoi: [r`Cas possibles : $\binom{12}{2} = 66$ paires. Cas favorables : $\binom{9}{2} = 36$ paires de téléphones conformes. On retrouve $\dfrac{6}{11}$.`, r`Le haut compte des paires sans ordre, le bas des couples ordonnés : les deux doivent être comptés avec le <b>même modèle</b>.`, r`$\binom{3}{2}$ compte les paires de téléphones <b>défectueux</b> : c'est la probabilité que les deux soient défectueux.`],
      correction: [[r`Tirer 2 téléphones sans remise, c'est choisir une paire parmi 12 : toutes les paires sont équiprobables.`, r`\text{card}\,\Omega = \binom{12}{2} = \dfrac{12 \times 11}{2} = 66`], [r`Paires formées de deux téléphones conformes.`, r`\binom{9}{2} = \dfrac{9 \times 8}{2} = 36`], [r`Quotient : on retrouve le résultat des probabilités composées.`, r`\dfrac{36}{66} = \dfrac{6}{11} \approx 0{,}545`]] },
    { id: 'ex4a', notion: 'combinaisons', enonce: EX4 + r` Le nombre de comités possibles est :`, choix: ['$84$', '$504$', '$729$'], bonne: 0,
      pourquoi: [r`Un comité est un groupe sans rôles : $\binom{9}{3} = \dfrac{9 \times 8 \times 7}{3!} = \dfrac{504}{6} = 84$.`, r`504 est $A_9^3$ : le nombre de façons d'attribuer trois postes différents. Un comité n'a pas d'ordre.`, r`$9^3$ compte les listes avec répétition : ordre compté et même personne plusieurs fois.`],
      correction: [[r`4 commerciaux et 5 ingénieurs : 9 personnes. Un comité est une combinaison de 3 personnes.`, r`\binom{9}{3} = \dfrac{9 \times 8 \times 7}{3 \times 2 \times 1} = \dfrac{504}{6} = 84`]] },
    { id: 'ex4b', notion: 'combinaisons', enonce: EX4 + r` Il y a 84 comités possibles. La probabilité que le comité compte exactement 2 ingénieurs est :`, choix: [r`$\dfrac{40}{84} = \dfrac{10}{21} \approx 0{,}476$`, r`$\dfrac{10}{84} \approx 0{,}119$`, r`$\dfrac{14}{84} \approx 0{,}167$`], bonne: 0,
      pourquoi: [r`$\binom{5}{2} \times \binom{4}{1} = 10 \times 4 = 40$ cas favorables.`, r`Tu as choisi les 2 ingénieurs ($\binom{5}{2} = 10$) mais pas le troisième membre, qui doit être un commercial : 4 choix.`, r`Tu as additionné $10 + 4$. On choisit les ingénieurs <b>et</b> le commercial : on multiplie.`],
      correction: [[r`2 ingénieurs parmi 5.`, r`\binom{5}{2} = \dfrac{5 \times 4}{2} = 10`], [r`Le troisième membre est un commercial, parmi 4.`, r`\binom{4}{1} = 4`], [r`Principe multiplicatif, puis quotient.`, r`P = \dfrac{10 \times 4}{84} = \dfrac{40}{84} = \dfrac{10}{21} \approx 0{,}476`]] },
    { id: 'ex4c', notion: 'combinaisons', enonce: EX4 + r` Il y a 84 comités possibles. La probabilité que le comité compte <b>au moins un</b> commercial est :`, choix: [r`$\dfrac{74}{84} = \dfrac{37}{42} \approx 0{,}881$`, r`$\dfrac{10}{84} \approx 0{,}119$`, r`$\dfrac{40}{84} \approx 0{,}476$`], bonne: 0,
      pourquoi: [r`Par le contraire : aucun commercial = 3 ingénieurs, soit $\binom{5}{3} = 10$ comités. $1 - \dfrac{10}{84} = \dfrac{74}{84}$.`, r`C'est la probabilité qu'il n'y ait <b>aucun</b> commercial. Il reste à la retrancher à 1.`, r`C'est la probabilité d'avoir <b>exactement un</b> commercial (et 2 ingénieurs). « Au moins un » inclut aussi 2 ou 3 commerciaux.`],
      correction: [[r`Contraire : aucun commercial, donc 3 ingénieurs parmi 5.`, r`\binom{5}{3} = \binom{5}{2} = 10`], [r`Probabilité du contraire.`, r`P(\text{aucun commercial}) = \dfrac{10}{84} = \dfrac{5}{42}`], [r`On retranche à 1.`, r`P(\text{au moins un}) = 1 - \dfrac{5}{42} = \dfrac{37}{42} \approx 0{,}881`]] },

    // Questions d'interprétation (ajout du 4 décembre)
    { id: 'inp1', notion: 'univers', enonce: r`On choisit un client au hasard. $A$ = « il paie par carte », $B$ = « son panier dépasse 50 € ». Que signifie l'événement $A \cap \overline{B}$ ?`,
      choix: [r`Il paie par carte et son panier ne dépasse pas 50 €`, r`Il ne paie pas par carte et son panier dépasse 50 €`, r`Il paie par carte ou son panier ne dépasse pas 50 €`], bonne: 0,
      pourquoi: [r`$\cap$ se lit « et », et $\overline{B}$ est le contraire de $B$ : « le panier ne dépasse pas 50 € ».`,
        r`La barre porte sur $B$, pas sur $A$ : c'est le panier qui ne dépasse pas 50 €, et le client paie bien par carte.`,
        r`« Ou » correspond à la réunion $\cup$. Ici on a une intersection $\cap$ : les deux à la fois.`] },
    { id: 'inp2', notion: 'univers', enonce: r`$L$ = « le client a acheté en ligne », $M$ = « il a acheté en magasin ». Quel événement traduit « le client a acheté par <b>un seul</b> des deux canaux » ?`,
      choix: [r`$L \cup M$`, r`$(L \cap \overline{M}) \cup (\overline{L} \cap M)$`, r`$\overline{L \cap M}$`], bonne: 1,
      pourquoi: [r`$L \cup M$ contient aussi les clients qui ont fait les deux : c'est « au moins un des deux ».`,
        r`En ligne mais pas en magasin, ou en magasin mais pas en ligne : exactement un des deux canaux.`,
        r`$\overline{L \cap M}$ contient aussi les clients qui n'ont rien acheté : c'est « pas les deux à la fois ».`] },
    { id: 'inp3', notion: 'univers', enonce: r`On choisit un client au hasard. Lequel de ces couples d'événements est formé d'événements <b>incompatibles</b> ?`,
      choix: [r`« il a moins de 25 ans » et « il paie par carte »`, r`« il a acheté en ligne » et « il a acheté en magasin »`, r`« il a moins de 25 ans » et « il a plus de 60 ans »`], bonne: 2,
      pourquoi: [r`Un jeune client peut très bien payer par carte : les deux peuvent arriver ensemble.`,
        r`Un client peut acheter par les deux canaux (50 clients sur 200 dans le Lab 8).`,
        r`Un client ne peut pas avoir à la fois moins de 25 ans et plus de 60 ans : $A \cap B = \emptyset$.`] },
    { id: 'inp4', notion: 'univers', enonce: r`On lance deux dés et l'on s'intéresse au nombre de 6 obtenus. On peut prendre $\Omega = \{0, 1, 2\}$ ou l'univers des 36 couples (dé rouge ; dé bleu). Pourquoi préférer les 36 couples pour calculer des probabilités ?`,
      choix: [r`Parce que l'univers $\{0, 1, 2\}$ est faux : il ne distingue pas les deux dés, donc il manque des résultats possibles`, r`Parce que les 36 couples sont équiprobables, ce qui permet d'utiliser $\dfrac{\text{card}\,A}{\text{card}\,\Omega}$, alors que les issues 0, 1 et 2 ne le sont pas`, r`Parce qu'avec deux dés, un univers doit toujours compter 36 issues : un univers plus petit donnerait des probabilités fausses`], bonne: 1,
      pourquoi: [r`$\{0, 1, 2\}$ est un univers acceptable : il décrit bien tous les nombres de 6 possibles. Mais ses issues ne sont pas équiprobables.`,
        r`« Aucun 6 » correspond à 25 couples sur 36, « deux 6 » à un seul : les issues 0, 1 et 2 n'ont pas la même probabilité.`,
        r`Le nombre d'issues dépend de l'expérience et de ce que l'on observe : il n'y a pas de taille imposée.`] },
    { id: 'inp5', notion: 'probabilite', enonce: r`Un transporteur annonce que la probabilité qu'un colis arrive à temps est 0,95. Comment l'interpréter ?`,
      choix: [r`Chaque colis arrive avec 95 % de son contenu`, r`Sur un grand nombre de colis, environ 95 % arrivent à temps`, r`Sur 100 colis, exactement 95 arrivent à temps`], bonne: 1,
      pourquoi: [r`La probabilité porte sur l'événement « arriver à temps », pas sur une part du colis.`,
        r`Une probabilité se lit comme une proportion sur un grand nombre de répétitions.`,
        r`Sur 100 colis, on peut en avoir 93 ou 97 à l'heure : 95 % est une tendance, pas un résultat garanti.`] },
    { id: 'inp6', notion: 'probabilite', enonce: r`Dans la formule $P(L \cup M) = P(L) + P(M) - P(L \cap M)$, pourquoi retire-t-on $P(L \cap M)$ ?`,
      choix: [r`Parce que $L$ et $M$ sont incompatibles, et qu'il faut alors corriger la somme $P(L) + P(M)$`, r`Pour que le résultat reste plus petit que $P(L)$, puisque la réunion est une partie de $L$`, r`Parce que les clients qui sont à la fois dans $L$ et dans $M$ sont comptés deux fois dans $P(L) + P(M)$`], bonne: 2,
      pourquoi: [r`Si $L$ et $M$ étaient incompatibles, $P(L \cap M) = 0$ et il n'y aurait rien à retirer.`,
        r`Au contraire, $P(L \cup M) \ge P(L)$ : la réunion contient $L$.`,
        r`$P(L)$ compte déjà les clients des deux canaux, $P(M)$ aussi : on les retire une fois pour ne les compter qu'une seule fois.`] },
    { id: 'inp7', notion: 'probabilite', enonce: r`Un analyste lit : 70 % des clients achètent en ligne et 40 % en magasin. Il conclut que $P(L \cup M) = 0{,}7 + 0{,}4 = 1{,}1$. Qu'en penses-tu ?`,
      choix: [r`C'est juste : en ligne et en magasin sont deux canaux différents, donc on additionne, et 110 % des clients achètent par l'un d'eux`, r`C'est faux : une probabilité ne dépasse pas 1. Il a oublié de retirer les clients qui achètent par les deux canaux`, r`C'est faux : pour « en ligne ou en magasin », il fallait multiplier les deux probabilités, $0{,}7 \times 0{,}4 = 0{,}28$`], bonne: 1,
      pourquoi: [r`Une probabilité est toujours comprise entre 0 et 1 : 1,1 est impossible.`,
        r`$P(L \cup M) = 0{,}7 + 0{,}4 - P(L \cap M)$. Ici, au moins 10 % des clients achètent par les deux canaux.`,
        r`$0{,}28$ serait $P(L \cap M)$ si $L$ et $M$ étaient indépendants, pas $P(L \cup M)$.`] },
    { id: 'inp8', notion: 'probabilite', enonce: r`Une étude affirme : 30 % des clients ont l'offre premium, et 35 % ont l'offre premium <b>et</b> renouvellent leur abonnement. Qu'en penses-tu ?`,
      choix: [r`C'est impossible : $M \cap R \subset M$, donc $P(M \cap R) \le P(M) = 0{,}30$`, r`C'est possible : renouveler est fréquent`, r`C'est possible si $M$ et $R$ sont indépendants`], bonne: 0,
      pourquoi: [r`Si $A \subset B$, alors $P(A) \le P(B)$ : les clients premium qui renouvellent sont une partie des clients premium.`,
        r`Être premium <b>et</b> renouveler est plus exigeant qu'être premium : ce groupe ne peut pas être plus grand.`,
        r`Indépendants ou non, $P(M \cap R) \le P(M)$ reste vrai.`] },
    { id: 'inp9', notion: 'equiprobabilite', enonce: r`Pour deux dés, pourquoi le Lab 8 distingue-t-il un dé rouge et un dé bleu, en comptant $(1\,;2)$ et $(2\,;1)$ comme deux issues différentes ?`,
      choix: [r`Parce que des dés de couleurs différentes ne tombent pas de la même façon`, r`Pour avoir plus d'issues, ce qui rend les probabilités plus petites`, r`Pour que les 36 issues soient équiprobables, et que l'on puisse compter les cas favorables`], bonne: 2,
      pourquoi: [r`La couleur ne change rien au lancer : elle sert seulement à distinguer les deux dés pour compter correctement.`,
        r`Le résultat d'un calcul juste ne dépend pas de l'univers choisi. Distinguer les dés sert à obtenir des issues équiprobables.`,
        r`Avec deux dés équilibrés, chaque couple a la probabilité $\dfrac{1}{36}$. « Un 1 et un 2 » correspond à deux couples, donc à $\dfrac{2}{36}$.`] },
    { id: 'inp10', notion: 'equiprobabilite', enonce: r`Une banque propose trois formules de compte, et 80 % de ses clients ont choisi la moins chère. On choisit un client au hasard. Peut-on dire que la probabilité qu'il ait cette formule est $\dfrac{1}{3}$ ?`,
      choix: [r`Oui : la formule choisie est un cas favorable sur trois formules possibles`, r`Oui : le client étant choisi au hasard, chaque formule a la même chance`, r`Non : les trois formules ne sont pas équiprobables ; la probabilité est 0,8`], bonne: 2,
      pourquoi: [r`$\dfrac{\text{card}\,A}{\text{card}\,\Omega}$ ne vaut que si les issues sont équiprobables. Ici, une formule est bien plus fréquente que les autres.`,
        r`Le hasard porte sur les <b>clients</b> ; les formules, elles, n'ont pas toutes la même part de clients.`,
        r`Choisir un client au hasard rend les clients équiprobables, pas les formules : la probabilité est la part des clients concernés, 0,8.`] },
    { id: 'inp11', notion: 'equiprobabilite', enonce: r`Le diagramme donne la probabilité de chaque somme de deux dés équilibrés. Il est symétrique autour de 7 : par exemple, les sommes 4 et 10 ont la même probabilité. Pourquoi ?`,
      visuel: { type: 'suite', n: [2, 12], y: [0, .2], choisi: 2, axes: ['somme', 'probabilité'], u: k => (6 - Math.abs(k - 7)) / 36 },
      choix: [r`Parce que 4 et 10 sont pairs : les sommes paires ont toutes la même probabilité, et les sommes impaires aussi`, r`Parce qu'en remplaçant chaque dé $d$ par $7 - d$, chaque couple de somme 4 devient un couple de somme 10 : il y en a autant`, r`Par hasard : le diagramme reflète les lancers observés, et avec plus de lancers la symétrie disparaîtrait`], bonne: 1,
      pourquoi: [r`La parité n'y est pour rien : 4 et 8 sont pairs aussi, et $P(\text{somme} = 8) = \dfrac{5}{36} \neq \dfrac{3}{36}$.`,
        r`$(1\,;3)$, $(2\,;2)$, $(3\,;1)$ deviennent $(6\,;4)$, $(5\,;5)$, $(4\,;6)$ : 3 couples dans chaque cas, d'où $\dfrac{3}{36}$ pour les deux sommes.`,
        r`Ce diagramme donne des probabilités exactes, obtenues en comptant les couples : ce ne sont pas des fréquences observées.`] },
    { id: 'inp12', notion: 'conditionnelle', enonce: r`Parmi 500 salariés (voir le tableau), $T$ = « a demandé le télétravail » et $B$ = « a reçu une prime ». On trouve $P(B \mid T) = \dfrac{90}{150} = 0{,}6$, alors que $P(B) = \dfrac{250}{500} = 0{,}5$. Comment l'interpréter ?`,
      visuel: TAB_SALARIES,
      choix: [r`60 % des salariés qui ont reçu une prime avaient demandé le télétravail, soit plus que la moyenne`, r`Les salariés qui ont demandé le télétravail reçoivent plus souvent une prime que l'ensemble des salariés`, r`Le télétravail est la cause des primes : en le demandant, un salarié augmente ses chances d'en recevoir une`], bonne: 1,
      pourquoi: [r`Ce serait $P(T \mid B) = \dfrac{90}{250} = 0{,}36$ : l'ordre compte dans une probabilité conditionnelle.`,
        r`$P(B \mid T)$ est la part des primés parmi les salariés en télétravail : 60 %, contre 50 % pour l'ensemble.`,
        r`Les chiffres montrent un lien, pas une cause : la dépendance ne prouve pas une relation de cause à effet.`] },
    { id: 'inp13', notion: 'conditionnelle', enonce: r`Avec le même tableau des 500 salariés, laquelle de ces phrases traduit $P(T \mid B) = \dfrac{90}{250} = 0{,}36$ ?`,
      visuel: TAB_SALARIES,
      choix: [r`36 % des salariés qui ont demandé le télétravail ont reçu une prime`, r`36 % des salariés ont demandé le télétravail et reçu une prime`, r`36 % des salariés qui ont reçu une prime ont demandé le télétravail`], bonne: 2,
      pourquoi: [r`C'est $P(B \mid T) = \dfrac{90}{150} = 0{,}6$ : on se placerait parmi les salariés en télétravail.`,
        r`C'est $P(T \cap B) = \dfrac{90}{500} = 0{,}18$ : la part sur l'ensemble des 500 salariés.`,
        r`On se place parmi les primés ($B$, 250 salariés) et l'on regarde la part qui a demandé le télétravail : $\dfrac{90}{250}$.`] },
    { id: 'inp14', notion: 'conditionnelle', enonce: r`Dans une entreprise, $M$ = « le client a l'offre premium » et $C$ = « il a un compte en ligne ». On trouve $P(C \mid M) = 1$. Que signifie ce résultat ?`,
      choix: [r`Tous les clients ont un compte en ligne`, r`Tous les clients qui ont un compte en ligne sont premium`, r`Tous les clients premium ont un compte en ligne`], bonne: 2,
      pourquoi: [r`On ne regarde que les clients premium : parmi les autres, certains peuvent ne pas avoir de compte.`,
        r`C'est l'inverse : il s'agirait de $P(M \mid C) = 1$.`,
        r`Parmi les clients premium, la proportion qui a un compte en ligne est 1 : tous en ont un.`] },
    { id: 'inp15', notion: 'conditionnelle', enonce: r`On trouve $P(A \mid B) = 0$, avec $P(B) > 0$. Qu'en conclut-on ?`,
      choix: [r`$A$ et $B$ sont indépendants`, r`$A$ et $B$ ne se réalisent jamais ensemble : $P(A \cap B) = 0$`, r`$A$ est impossible`], bonne: 1,
      pourquoi: [r`Indépendants voudrait dire $P(A \mid B) = P(A)$. Ici, savoir que $B$ est réalisé fait tomber la probabilité de $A$ à 0 : c'est tout le contraire.`,
        r`$P(A \cap B) = P(B)\,P(A \mid B) = 0$ : quand $B$ est réalisé, $A$ ne l'est pas.`,
        r`$A$ peut se produire, mais seulement quand $B$ ne se produit pas.`] },
    { id: 'inp16', notion: 'conditionnelle', enonce: r`Un carton contient 12 téléphones, dont 3 défectueux. On en tire deux, sans remise. Sachant que le premier est défectueux, la probabilité que le second le soit vaut $\dfrac{2}{11}$, et non plus $\dfrac{3}{12}$. Pourquoi ?`,
      choix: [r`Parce que le second tirage est indépendant du premier : chaque tirage a sa propre probabilité de défaut`, r`Parce qu'il ne reste que 11 téléphones, dont 2 défectueux : le premier tirage a changé la composition du carton`, r`Par hasard : sur ce tirage précis, les téléphones défectueux se sont révélés plus rares au second tirage`], bonne: 1,
      pourquoi: [r`C'est justement parce que les tirages <b>ne sont pas</b> indépendants (sans remise) que la probabilité change.`,
        r`Sans remise, le premier téléphone ne revient pas : on tire le second parmi 11, dont 2 défectueux.`,
        r`Ce n'est pas le hasard : c'est un calcul exact, qui vient de la nouvelle composition du carton.`] },
    { id: 'inp17', notion: 'conditionnelle', enonce: r`25 % des clients ont l'offre premium, et 75 % d'entre eux renouvellent. On calcule $P(M \cap R) = 0{,}25 \times 0{,}75 = 0{,}1875$. Que représente 0,1875 ?`,
      choix: [r`La part des clients qui renouvellent, parmi ceux qui ont l'offre premium`, r`La part de l'ensemble des clients qui renouvellent leur offre`, r`La part de l'ensemble des clients qui sont premium et qui renouvellent`], bonne: 2,
      pourquoi: [r`Parmi les clients premium, la part qui renouvelle est $P(R \mid M) = 0{,}75$, une donnée de l'énoncé.`,
        r`$P(R)$ demanderait aussi les clients standard qui renouvellent (probabilités totales).`,
        r`$P(M \cap R) = P(M)\,P(R \mid M)$ : 18,75 % de <b>tous</b> les clients sont premium et renouvellent.`] },
    { id: 'inp18', notion: 'conditionnelle', enonce: r`Sur l'arbre ci-dessous, que représente le nombre 0,75 écrit sur la branche qui va de $M$ à $R$ ?`,
      visuel: ARBRE_PREMIUM,
      choix: [r`$P(M \cap R)$ : la probabilité qu'un client soit premium et renouvelle`, r`$P(R)$ : la probabilité qu'un client renouvelle, premium ou non`, r`$P(R \mid M)$ : la probabilité qu'un client premium renouvelle`], bonne: 2,
      pourquoi: [r`$P(M \cap R)$ s'obtient en multipliant le long du chemin : $0{,}25 \times 0{,}75$.`,
        r`$P(R)$ s'obtient en additionnant les deux chemins qui mènent à $R$ : $0{,}25 \times 0{,}75 + 0{,}75 \times 0{,}5 = 0{,}5625$.`,
        r`Les branches du second niveau portent des probabilités conditionnelles : sachant $M$, la probabilité de $R$.`] },
    { id: 'inp19', notion: 'conditionnelle', enonce: r`On observe $P(R \mid M) = 0{,}80$ alors que $P(R) = 0{,}60$, où $M$ = « le client est premium » et $R$ = « il renouvelle ». Que peut-on en dire ?`,
      choix: [r`Les clients premium renouvellent plus souvent que l'ensemble des clients, sans que cela prouve un effet de l'offre`, r`L'offre premium fait renouveler les clients : elle fait passer leur taux de renouvellement de 60 % à 80 %`, r`80 % des clients sont premium, alors que seulement 60 % de l'ensemble des clients renouvellent`], bonne: 0,
      pourquoi: [r`Savoir qu'un client est premium fait passer la probabilité de renouveler de 0,60 à 0,80 : $M$ et $R$ sont liés, sans que le lien soit forcément une cause.`,
        r`Dépendance ne signifie pas causalité : les clients les plus fidèles choisissent peut-être le premium.`,
        r`$P(R \mid M) = 0{,}80$ porte sur les clients premium : c'est la part de ceux qui renouvellent parmi eux.`] },
    { id: 'inp20', notion: 'conditionnelle', enonce: r`Un manager additionne $P(R \mid M) = 0{,}8$ et $P(R \mid \overline{M}) = 0{,}5$, trouve $1{,}3$ et croit à une erreur de calcul. Qu'en penses-tu ?`,
      choix: [r`Il y a forcément une erreur : $M$ et $\overline{M}$ étant contraires, les deux probabilités doivent faire 1 au total`, r`Il y a une erreur : d'après la formule des probabilités totales, la somme des deux doit valoir $P(R)$`, r`Il n'y a pas d'erreur : ces deux probabilités portent sur deux groupes différents, leur somme n'a pas à valoir 1`], bonne: 2,
      pourquoi: [r`C'est $P(R \mid M) + P(\overline{R} \mid M)$ qui vaut 1 : on reste dans le même groupe, celui des clients premium.`,
        r`$P(R)$ est une moyenne pondérée de 0,8 et 0,5 (probabilités totales), pas leur somme.`,
        r`On compare le taux de renouvellement des clients premium et celui des clients standard : deux proportions sans lien obligé entre elles.`] },
    { id: 'inp21', notion: 'conditionnelle', enonce: r`Lab 8 : parmi 200 clients (voir le tableau), $P(L \mid M) = \dfrac{50}{110} \approx 0{,}45$ alors que $P(L) = \dfrac{120}{200} = 0{,}6$. Comment l'interpréter ?`,
      visuel: tableau2('200 clients', [r`colonnes : $M$, $\overline{M}$`, r`lignes : $L$, $\overline{L}$`],
        [[r`$L \cap M$ : 50`, '50 clients ont acheté en ligne et en magasin.'], [r`$L \cap \overline{M}$ : 70`, '70 clients ont acheté en ligne seulement.'], [r`$\overline{L} \cap M$ : 60`, '60 clients ont acheté en magasin seulement.'], [r`$\overline{L} \cap \overline{M}$ : 20`, '20 clients n\'ont acheté ni en ligne ni en magasin.']]),
      choix: [r`Les clients qui achètent en magasin achètent moins souvent en ligne que l'ensemble des clients`, r`45 % des clients achètent en ligne et en magasin`, r`Les clients qui achètent en magasin achètent plus souvent en ligne que l'ensemble des clients`], bonne: 0,
      pourquoi: [r`Parmi les clients du magasin, 45 % achètent aussi en ligne, contre 60 % pour l'ensemble : $L$ et $M$ ne sont pas indépendants.`,
        r`La part des clients qui font les deux est $P(L \cap M) = \dfrac{50}{200} = 0{,}25$.`,
        r`C'est l'inverse : 45 % des clients du magasin achètent en ligne, contre 60 % de l'ensemble.`] },
    { id: 'inp22', notion: 'bayes', enonce: r`Un score alerte pour 90 % des dossiers à risque et pour 10 % des autres. La courbe donne $P(R \mid A)$, la probabilité qu'un dossier soit à risque sachant qu'il y a une alerte, selon la part $P(R)$ des dossiers à risque. Que montre-t-elle ?`,
      visuel: { type: 'courbe', x: [0, .5], y: [0, 1], axes: ['P(R)', 'P(R | A)'], courbes: [{ f: p => .9 * p / (.9 * p + .1 * (1 - p)), nom: 'P(R | A)', nomEn: .9, nomDessous: true }], reperes: [{ x: .08, y: .072 / .164, nom: 'P(R) = 0,08', dessus: true }] },
      choix: [r`Une alerte est fiable à 90 %, quelle que soit la part des dossiers à risque, puisque le score en détecte 90 %`, r`Plus le risque est rare, plus les alertes sont souvent fausses : pour $P(R) = 0{,}08$, moins d'une alerte sur deux est justifiée`, r`$P(R \mid A)$ ne dépend que des deux taux du score, 90 % et 10 %, et pas de la part $P(R)$ des dossiers à risque`], bonne: 1,
      pourquoi: [r`90 % est $P(A \mid R)$, la part des dossiers à risque détectés. La fiabilité d'une alerte, $P(R \mid A)$, varie avec $P(R)$ : c'est ce que montre la courbe.`,
        r`Quand les dossiers à risque sont rares, les 10 % de fausses alertes, prises sur la grande masse de dossiers sains, deviennent nombreuses : $P(R \mid A) \approx 0{,}44$ pour $P(R) = 0{,}08$.`,
        r`La courbe monte nettement avec $P(R)$ : la probabilité a priori pèse dans la formule de Bayes.`] },
    { id: 'inp23', notion: 'bayes', enonce: r`Score de crédit du cours (arbre ci-dessous). On trouve $P(R \mid \overline{A}) \approx 0{,}0096$. Comment l'interpréter ?`,
      visuel: ARBRE_CREDIT,
      choix: [r`Moins de 1 % des dossiers à risque échappent au score : presque tous déclenchent une alerte`, r`Le score se trompe dans moins de 1 % des cas, alertes et absences d'alerte confondues`, r`Parmi les dossiers sans alerte, moins de 1 % sont à risque : l'absence d'alerte est très rassurante`], bonne: 2,
      pourquoi: [r`La part des dossiers à risque sans alerte est $P(\overline{A} \mid R) = 0{,}1$ : 10 % des dossiers à risque échappent au score.`,
        r`Le score se trompe aussi sur des dossiers sains (10 % de fausses alertes) : ses erreurs dépassent largement 1 %.`,
        r`On se place parmi les dossiers sans alerte : seuls 0,96 % d'entre eux sont à risque, contre 8 % au départ.`] },
    { id: 'inp24', notion: 'bayes', enonce: r`Score de crédit du cours : avant toute alerte, $P(R) = 0{,}08$ ; après une alerte, $P(R \mid A) \approx 0{,}44$. Que montre le passage de 8 % à 44 % ?`,
      choix: [r`Une alerte est fausse dans 44 % des cas : c'est la part des alertes qui visent un dossier sain`, r`L'alerte apporte de l'information : elle multiplie le risque par plus de 5, sans en faire une certitude`, r`Le score est inutile : même après une alerte, 44 % reste inférieur à 50 %, le dossier est plutôt sain`], bonne: 1,
      pourquoi: [r`Les alertes fausses sont celles qui concernent un dossier sain : $P(\overline{R} \mid A) \approx 0{,}56$.`,
        r`La probabilité a priori (8 %) devient, après l'observation, une probabilité a posteriori de 44 % : l'alerte est un signal utile, pas une preuve.`,
        r`Un signal peut être utile sans dépasser 50 % : il fait passer le risque de 8 % à 44 %, ce qui justifie d'examiner le dossier.`] },
    { id: 'inp25', notion: 'bayes', enonce: r`Une pièce prise au hasard est défectueuse ($D$). D'après l'arbre, de quel fournisseur vient-elle le plus probablement ?`,
      visuel: arbre('Fournisseur, puis défaut', [[r`$A_1$ : 0,6`, [r`$D$ : 0,02`, r`$\overline{D}$ : 0,98`]], [r`$A_2$ : 0,3`, [r`$D$ : 0,08`, r`$\overline{D}$ : 0,92`]], [r`$A_3$ : 0,1`, [r`$D$ : 0,05`, r`$\overline{D}$ : 0,95`]]]),
      choix: [r`De $A_1$, qui livre le plus de pièces`, r`De $A_3$, le plus petit fournisseur`, r`De $A_2$ : $0{,}3 \times 0{,}08 = 0{,}024$ est le plus grand des trois produits`], bonne: 2,
      pourquoi: [r`$A_1$ livre beaucoup, mais avec peu de défauts : $0{,}6 \times 0{,}02 = 0{,}012$, deux fois moins que $A_2$.`,
        r`$0{,}1 \times 0{,}05 = 0{,}005$ : c'est la plus petite contribution aux pièces défectueuses.`,
        r`$P(A_i \mid D)$ est proportionnelle à $P(A_i)\,P(D \mid A_i)$ : 0,012, 0,024 et 0,005. Le plus grand est celui de $A_2$ (environ 59 % des pièces défectueuses).`] },
    { id: 'inp26', notion: 'bayes', enonce: r`Sur un site marchand, chaque panier est constitué sur téléphone ($T$), sur ordinateur ($O$) ou sur tablette ($U$). Pourquoi $\{T, O, U\}$ forme-t-il un système complet ?`,
      choix: [r`Parce que les trois supports ont la même probabilité, et que ces trois probabilités égales font 1 au total`, r`Parce qu'il y a exactement trois événements, un par support, et qu'un système complet en compte toujours trois`, r`Parce que chaque panier a un support et un seul : les événements sont incompatibles deux à deux et couvrent tous les cas`], bonne: 2,
      pourquoi: [r`Les probabilités peuvent être très différentes (60 %, 30 % et 10 % dans le Lab 8).`,
        r`Le nombre ne compte pas : il faut que les événements ne se chevauchent pas et qu'ils couvrent tous les cas.`,
        r`Incompatibles deux à deux et de réunion $\Omega$ : c'est un système complet, ce qui permet d'utiliser les probabilités totales.`] },
    { id: 'inp27', notion: 'bayes', enonce: r`Lab 8 : l'arbre donne la part des paniers par support et leur taux d'abandon $D$. On trouve $P(D) = 0{,}2$. Pourquoi $P(D)$ est-il forcément compris entre le plus petit taux d'abandon (0,1) et le plus grand (0,25) ?`,
      visuel: arbre('Support, puis abandon', [[r`$T$ : 0,6`, [r`$D$ : 0,25`, r`$\overline{D}$ : 0,75`]], [r`$O$ : 0,3`, [r`$D$ : 0,1`, r`$\overline{D}$ : 0,9`]], [r`$U$ : 0,1`, [r`$D$ : 0,2`, r`$\overline{D}$ : 0,8`]]]),
      choix: [r`Parce que $P(D)$ est une moyenne des taux d'abandon, pondérée par les parts de chaque support`, r`Parce que $P(D)$ s'obtient en additionnant les taux d'abandon des trois supports, sans les pondérer`, r`Par coïncidence : avec d'autres parts de supports, $P(D)$ pourrait sortir de cet intervalle`], bonne: 0,
      pourquoi: [r`$P(D) = 0{,}6 \times 0{,}25 + 0{,}3 \times 0{,}1 + 0{,}1 \times 0{,}2$, avec des poids qui font 1 : une moyenne reste entre le plus petit et le plus grand des taux.`,
        r`La somme des taux vaudrait $0{,}25 + 0{,}1 + 0{,}2 = 0{,}55$ : il faut pondérer chaque taux par la part de son support.`,
        r`C'est toujours vrai avec un système complet : c'est la formule des probabilités totales.`] },
    { id: 'inp28', notion: 'bayes', enonce: r`Un logiciel détecte 99 % des fraudes, et pourtant seules 9 % de ses alertes concernent une vraie fraude. Est-ce contradictoire ?`,
      choix: [r`Oui : un logiciel qui détecte 99 % des fraudes ne peut pas se tromper sur 91 % de ses alertes`, r`Oui : avec 99 % de détection, ses alertes devraient elles aussi être justes à 99 %`, r`Non : 99 % est $P(A \mid F)$ et 9 % est $P(F \mid A)$ ; si la fraude est rare, les fausses alertes dominent`], bonne: 2,
      pourquoi: [r`Les deux valeurs peuvent être justes en même temps : il suffit que la fraude soit rare.`,
        r`C'est la confusion classique entre $P(A \mid F)$ et $P(F \mid A)$ : la formule de Bayes montre qu'elles peuvent être très différentes.`,
        r`Les deux probabilités ne conditionnent pas par le même événement. Bayes les relie en tenant compte de la rareté de la fraude.`] },
    { id: 'inp29', notion: 'bayes', enonce: r`Score de crédit du cours : $P(R \mid A) \approx 0{,}44$. La banque envisage de refuser automatiquement tous les dossiers qui déclenchent une alerte. Qu'est-ce que ce résultat lui apprend ?`,
      choix: [r`Seuls 44 % des dossiers à risque seraient refusés, les autres passeraient`, r`Plus de la moitié des refus toucheraient des dossiers qui ne sont pas à risque`, r`La banque refuserait 44 % des demandes, soit presque une sur deux`], bonne: 1,
      pourquoi: [r`Les dossiers à risque déclenchent une alerte dans 90 % des cas : 90 % d'entre eux seraient refusés.`,
        r`$P(\overline{R} \mid A) \approx 0{,}56$ : parmi les dossiers avec alerte, environ 56 % sont sains.`,
        r`La part des demandes refusées serait $P(A) = 0{,}164$, soit 16,4 %.`] },
    { id: 'inp30', notion: 'bayes', enonce: r`Score de crédit du cours, avec $P(R) = 0{,}08$. On règle le score pour qu'il détecte 99 % des dossiers à risque, mais il alerte alors pour 30 % des dossiers sains, au lieu de 10 %. Que devient la fiabilité d'une alerte, $P(R \mid A)$ ?`,
      choix: [r`Elle augmente, puisque le score détecte désormais 99 % des dossiers à risque au lieu de 90 %`, r`Elle ne change pas : $P(R \mid A)$ ne dépend que de la part des dossiers à risque, qui reste 0,08`, r`Elle baisse, à environ 0,22 au lieu de 0,44 : les fausses alertes deviennent bien plus nombreuses`], bonne: 2,
      pourquoi: [r`Détecter plus de vrais risques ne suffit pas : il y a aussi trois fois plus de fausses alertes, prises sur 92 % des dossiers.`,
        r`Les deux taux du score entrent dans la formule de Bayes : en les changeant, on change $P(R \mid A)$.`,
        r`$P(R \mid A) = \dfrac{0{,}08 \times 0{,}99}{0{,}08 \times 0{,}99 + 0{,}92 \times 0{,}3} \approx 0{,}22$ : une alerte sur cinq environ concerne un vrai risque.`] },
    { id: 'inp31', notion: 'bayes', enonce: r`Sur l'arbre du score de crédit, que représente le produit $0{,}92 \times 0{,}1 = 0{,}092$ ?`,
      visuel: ARBRE_CREDIT,
      choix: [r`La probabilité qu'une alerte soit fausse, c'est-à-dire que le dossier signalé soit sain`, r`La probabilité qu'un dossier soit sain et déclenche une alerte, sur l'ensemble des dossiers`, r`La probabilité qu'un dossier soit à risque, qu'il déclenche une alerte ou non`], bonne: 1,
      pourquoi: [r`La probabilité qu'une alerte soit fausse est $P(\overline{R} \mid A) = \dfrac{0{,}092}{0{,}164} \approx 0{,}56$ : il faut encore diviser par $P(A)$.`,
        r`On suit le chemin $\overline{R}$ puis $A$ : $P(\overline{R} \cap A) = P(\overline{R})\,P(A \mid \overline{R})$.`,
        r`$P(R) = 0{,}08$ se lit directement sur la première branche.`] },
    { id: 'inp32', notion: 'independance', enonce: r`Lab 8 : $R$ = « le client voit la publicité des réseaux sociaux » et $V$ = « il voit celle de la télévision » sont indépendants, avec $P(R) = 0{,}4$ et $P(V) = 0{,}3$. Concrètement, qu'est-ce que cela veut dire ?`,
      choix: [r`Aucun client ne voit les deux publicités : voir l'une empêche de voir l'autre`, r`Les deux publicités ont la même probabilité d'être vues par un client pris au hasard`, r`Savoir qu'un client a vu la publicité télévisée ne change pas la probabilité qu'il ait vu l'autre`], bonne: 2,
      pourquoi: [r`Ça, c'est l'incompatibilité. Ici $P(R \cap V) = 0{,}4 \times 0{,}3 = 0{,}12 > 0$ : des clients voient les deux.`,
        r`$P(R) = 0{,}4$ et $P(V) = 0{,}3$ sont différentes : l'indépendance ne dit rien de tel.`,
        r`$P(R \mid V) = P(R) = 0{,}4$ : l'information « il a vu la télévision » n'apprend rien sur $R$.`] },
    { id: 'inp33', notion: 'independance', enonce: r`Lequel de ces couples est formé d'événements <b>indépendants</b> ?`,
      choix: [r`« le dé donne 1 » et « le dé donne 6 », pour un même lancer`, r`« le 1er lancer donne 6 » et « le 2e lancer donne 6 », pour deux lancers d'un dé`, r`« le client est premium » et « il renouvelle », avec $P(R \mid M) = 0{,}8$ et $P(R) = 0{,}6$`], bonne: 1,
      pourquoi: [r`Pour un même lancer, ces événements sont incompatibles : si l'un est réalisé, l'autre ne peut pas l'être. Ils ne sont donc pas indépendants.`,
        r`Le premier lancer n'influence pas le second : $P = \dfrac{1}{6} \times \dfrac{1}{6} = \dfrac{1}{36}$, ce que confirme le comptage des 36 couples.`,
        r`$P(R \mid M) = 0{,}8 \neq P(R) = 0{,}6$ : être premium change la probabilité de renouveler.`] },
    { id: 'inp34', notion: 'independance', enonce: r`Une livraison échoue avec la probabilité 0,1. On ajoute un second transporteur, indépendant, qui prend le relais en cas d'échec et échoue lui aussi avec la probabilité 0,1. Pourquoi la réussite passe-t-elle de 0,90 à 0,99 ?`,
      choix: [r`Parce que la livraison n'échoue plus que si les deux transporteurs échouent : $0{,}1 \times 0{,}1 = 0{,}01$`, r`Parce que les deux transporteurs se partagent les colis`, r`Parce que le second transporteur est plus fiable que le premier`], bonne: 0,
      pourquoi: [r`Échec seulement si les deux échouent, et par indépendance $P = 0{,}1 \times 0{,}1 = 0{,}01$ : réussite $1 - 0{,}01 = 0{,}99$.`,
        r`Le second n'intervient qu'en cas d'échec du premier : ils ne se partagent pas les colis.`,
        r`Il a la même fiabilité, 0,9. Le gain vient de la redondance.`] },
    { id: 'inp35', notion: 'independance', enonce: r`Chaque campagne publicitaire est vue par un client avec la probabilité 0,3, indépendamment des autres. Le graphique donne la probabilité qu'il voie <b>au moins une</b> campagne parmi $n$. Que montre-t-il ?`,
      visuel: { type: 'courbe', x: [0, 15.5], y: [0, 1.1], axes: ['n', 'probabilité'], courbes: [{ f: () => 1, pointille: true, nom: 'y = 1', nomEn: .98 }], nuages: [{ pts: Array.from({ length: 15 }, (_, i) => [i + 1, 1 - .7 ** (i + 1)]) }] },
      choix: [r`Elle augmente de 0,3 à chaque campagne : chaque campagne ajoutée apporte autant que la précédente`, r`Elle augmente vite, et à partir de 4 campagnes, il est certain que le client en voit au moins une`, r`Elle augmente de moins en moins : chaque campagne apporte moins que la précédente, et l'on n'atteint jamais la certitude`], bonne: 2,
      pourquoi: [r`Avec $+0{,}3$ à chaque fois, on dépasserait 1 dès 4 campagnes. La probabilité vaut $1 - 0{,}7^n$, qui monte de moins en moins.`,
        r`$1 - 0{,}7^4 \approx 0{,}76$ : il reste environ 24 % de chances qu'il n'en voie aucune.`,
        r`$1 - 0{,}7^n$ : le gain de la $n$-ième campagne est $0{,}3 \times 0{,}7^{n-1}$, de plus en plus petit, et $0{,}7^n > 0$ pour tout $n$.`] },
    { id: 'inp36', notion: 'independance', enonce: r`Dans un restaurant, 30 % des clients prennent un dessert, et 30 % aussi parmi ceux qui ont commandé un menu enfant. Que peut-on en conclure ?`,
      choix: [r`« prendre un dessert » et « commander un menu enfant » sont incompatibles`, r`« prendre un dessert » et « commander un menu enfant » sont indépendants`, r`Les clients avec un menu enfant prennent plus souvent un dessert que les autres`], bonne: 1,
      pourquoi: [r`Incompatibles voudrait dire qu'aucun client avec un menu enfant ne prend de dessert. Ici, 30 % en prennent.`,
        r`$P(D \mid E) = P(D) = 0{,}3$ : savoir qu'un menu enfant a été commandé ne change pas la probabilité d'un dessert.`,
        r`30 % avec un menu enfant comme sur l'ensemble des clients, donc 30 % aussi chez les autres : ni plus, ni moins.`] },
    { id: 'inp37', notion: 'independance', enonce: r`Un système fonctionne si ses $n$ composants, montés en série, fonctionnent tous. Chacun fonctionne avec la probabilité 0,95, indépendamment des autres. Le graphique donne la probabilité que le système fonctionne selon $n$. Que montre-t-il ?`,
      visuel: { type: 'courbe', x: [0, 31], y: [0, 1], axes: ['n', 'probabilité'], nuages: [{ pts: Array.from({ length: 30 }, (_, i) => [i + 1, .95 ** (i + 1)]) }] },
      choix: [r`La fiabilité baisse vite : avec 20 composants, le système ne fonctionne qu'un peu plus d'une fois sur trois`, r`Le système reste fiable à 95 %, quel que soit le nombre de composants, puisque chacun l'est`, r`La fiabilité baisse régulièrement, de 5 points par composant ajouté : elle est nulle à 20 composants`], bonne: 0,
      pourquoi: [r`$0{,}95^{20} \approx 0{,}36$ : des composants fiables, mis bout à bout, donnent un système fragile.`,
        r`Chaque composant ajouté est une occasion de panne : la fiabilité du système est $0{,}95^n$, pas 0,95.`,
        r`Avec $-0{,}05$ à chaque fois, on tomberait à 0 pour 20 composants. On multiplie par 0,95 : la baisse ralentit et la probabilité reste positive.`] },
    { id: 'inp38', notion: 'independance', enonce: r`Une autre enseigne a interrogé 200 clients (voir le tableau). Que montre-t-il pour $L$ = « achète en ligne » et $M$ = « achète en magasin » ?`,
      visuel: tableau2('200 clients', [r`colonnes : $M$, $\overline{M}$`, r`lignes : $L$, $\overline{L}$`],
        [[r`$L \cap M$ : 30`, '30 clients achètent en ligne et en magasin.'], [r`$L \cap \overline{M}$ : 70`, '70 clients achètent en ligne seulement.'], [r`$\overline{L} \cap M$ : 30`, '30 clients achètent en magasin seulement.'], [r`$\overline{L} \cap \overline{M}$ : 70`, '70 clients n\'achètent ni en ligne ni en magasin.']]),
      choix: [r`$L$ et $M$ sont incompatibles : chaque client interrogé achète soit en ligne, soit en magasin`, r`Les acheteurs en ligne achètent plus souvent en magasin que les autres clients`, r`$L$ et $M$ sont indépendants : 30 % des acheteurs en ligne achètent en magasin, comme chez les autres`], bonne: 2,
      pourquoi: [r`30 clients achètent par les deux canaux : $L \cap M \neq \emptyset$.`,
        r`$P(M \mid L) = \dfrac{30}{100} = 0{,}3$, exactement comme chez les autres clients ($\dfrac{30}{100}$) : ni plus, ni moins.`,
        r`$P(M \mid L) = \dfrac{30}{100} = 0{,}3 = P(M) = \dfrac{60}{200}$. On vérifie : $P(L \cap M) = 0{,}15 = 0{,}5 \times 0{,}3$.`] },
    { id: 'inp39', notion: 'independance', enonce: r`On donne $P(A) = 0{,}4$, $P(B) = 0{,}3$ et $P(A \cap B) = 0{,}2$. Comment interpréter le fait que $0{,}2 > 0{,}4 \times 0{,}3 = 0{,}12$ ?`,
      choix: [r`$A$ et $B$ sont incompatibles : la réalisation de l'un rend l'autre moins probable, voire impossible`, r`$A$ et $B$ se produisent ensemble plus souvent que s'ils étaient indépendants : l'un rend l'autre plus probable`, r`$A$ et $B$ sont indépendants : l'écart entre 0,2 et 0,12 est trop faible pour qu'on en tienne compte`], bonne: 1,
      pourquoi: [r`Incompatibles voudrait dire $P(A \cap B) = 0$. Ici elle vaut 0,2.`,
        r`$P(A \mid B) = \dfrac{0{,}2}{0{,}3} \approx 0{,}67 > P(A) = 0{,}4$ : savoir que $B$ est réalisé rend $A$ plus probable.`,
        r`Indépendants voudrait dire $P(A \cap B) = 0{,}12$ exactement.`] },
    { id: 'inp40', notion: 'independance', enonce: r`Lab 8 : avec $n$ campagnes vues chacune avec la probabilité 0,2, et supposées mutuellement indépendantes, la probabilité de voir au moins une campagne est $1 - 0{,}8^n$. Si, en réalité, les clients qui voient une campagne ont plus de chances de voir les suivantes, ce calcul :`,
      choix: [r`surestime la probabilité de voir au moins une campagne : les mêmes clients voient tout, d'autres rien`, r`reste exact : la formule $1 - 0{,}8^n$ ne dépend que de la probabilité 0,2 de voir chaque campagne`, r`sous-estime la probabilité de voir au moins une campagne : une campagne vue en entraîne d'autres`], bonne: 0,
      pourquoi: [r`Les campagnes touchent plutôt les mêmes personnes : la part de clients qui n'en voient aucune dépasse $0{,}8^n$, donc « au moins une » est moins probable que prévu.`,
        r`Le calcul repose sur l'indépendance : sans elle, $P(\text{aucune}) \neq 0{,}8^n$.`,
        r`C'est l'inverse : quand les vues se concentrent sur les mêmes clients, plus de clients n'en voient aucune.`] },
    { id: 'inp41', notion: 'denombrement', enonce: r`Pour compter les podiums possibles (1er, 2e, 3e) parmi 8 projets, on utilise un arrangement $A_8^3$ et non une combinaison $\dbinom{8}{3}$. Pourquoi ?`,
      choix: [r`Parce que les répétitions sont permises : un projet peut figurer deux fois sur le podium`, r`Parce que l'ordre compte : être 1er ou 3e, ce n'est pas la même chose`, r`Parce qu'il y a plus de projets (8) que de places sur le podium (3)`], bonne: 1,
      pourquoi: [r`Un projet ne peut pas occuper deux places du podium : pas de répétition.`,
        r`Le même trio de projets donne $3! = 6$ podiums différents selon l'ordre : c'est un arrangement.`,
        r`Le nombre de projets ne décide pas de l'outil : c'est la question « l'ordre compte-t-il ? » qui tranche.`] },
    { id: 'inp42', notion: 'denombrement', enonce: r`On compte les ordres de passage de 7 équipes à un oral : $7! = 5\,040$. Pourquoi pas $7^7$ ?`,
      choix: [r`Parce qu'une équipe ne passe qu'une fois : il reste 7 choix, puis 6, puis 5…`, r`Parce que $7^7$ donne un nombre trop grand pour une calculatrice ordinaire`, r`Parce que l'ordre ne compte pas : seules comptent les équipes qui passent`], bonne: 0,
      pourquoi: [r`$7^7$ autoriserait une même équipe à passer plusieurs fois (tirages avec remise). Sans répétition : $7 \times 6 \times \dots \times 1 = 7!$.`,
        r`La taille du nombre n'est pas un argument : $7^7$ compterait des ordres impossibles.`,
        r`L'ordre compte, au contraire : c'est un ordre de passage. On ne divise pas par $7!$.`] },
    { id: 'inp43', notion: 'denombrement', enonce: r`Un code de 4 chiffres (répétitions permises) passe à 6 chiffres. Que devient la probabilité de le deviner au hasard en un essai ?`,
      choix: [r`Elle est divisée par 2`, r`Elle est divisée par 1,5, comme le nombre de chiffres est multiplié par 1,5`, r`Elle est divisée par 100 : elle passe de $\dfrac{1}{10^4}$ à $\dfrac{1}{10^6}$`], bonne: 2,
      pourquoi: [r`Le nombre de codes ne double pas : il passe de 10 000 à 1 000 000.`,
        r`Le nombre de codes est une puissance de 10 : il ne suit pas proportionnellement le nombre de chiffres.`,
        r`Chaque chiffre ajouté multiplie le nombre de codes par 10 (principe multiplicatif) : 2 chiffres de plus, 100 fois plus de codes.`] },
    { id: 'inp44', notion: 'denombrement', enonce: r`Un sac existe en 4 coloris, 3 tailles et 2 matières. Pourquoi compte-t-on $4 \times 3 \times 2 = 24$ modèles, et non $4 + 3 + 2 = 9$ ?`,
      choix: [r`Parce que multiplier donne toujours plus de possibilités, et qu'il faut compter tous les cas`, r`Parce qu'un modèle combine un coloris, une taille et une matière : 3 tailles par coloris, 2 matières par taille`, r`Parce que les coloris, les tailles et les matières sont incompatibles : on ne peut pas en choisir deux à la fois`], bonne: 1,
      pourquoi: [r`Ce n'est pas une question de taille : on multiplie parce que les choix se combinent.`,
        r`Principe multiplicatif : un modèle est une suite de trois choix. On additionnerait si l'on ne choisissait <b>qu'une seule</b> caractéristique.`,
        r`Au contraire, un modèle réunit à la fois un coloris, une taille et une matière.`] },
    { id: 'inp45', notion: 'combinaisons', enonce: r`Parmi 8 projets, il y a $A_8^3 = 336$ podiums possibles, mais seulement $\dbinom{8}{3} = 56$ groupes de 3 lauréats à égalité. Pourquoi 336 est-il exactement 6 fois 56 ?`,
      choix: [r`Parce qu'il y a 6 projets non retenus, qui multiplient le nombre de podiums`, r`C'est une coïncidence numérique, propre à 8 projets et 3 places`, r`Parce que chaque groupe de 3 projets peut être classé de $3! = 6$ façons`], bonne: 2,
      pourquoi: [r`Il reste $8 - 3 = 5$ projets non retenus, pas 6 : le facteur 6 vient des $3!$ ordres possibles.`,
        r`C'est toujours vrai : $A_n^r = r!\dbinom{n}{r}$.`,
        r`$A_n^r = r!\dbinom{n}{r}$ : un podium, c'est un groupe de 3, puis un ordre sur ce groupe.`] },
    { id: 'inp46', notion: 'combinaisons', enonce: r`Dans laquelle de ces situations faut-il compter des <b>combinaisons</b> ?`,
      choix: [r`Attribuer les postes de président, trésorier et secrétaire à 3 personnes parmi 9`, r`Choisir 3 délégués parmi 9 personnes, tous avec le même rôle`, r`Former un code de 3 chiffres`], bonne: 1,
      pourquoi: [r`Les postes sont différents : savoir qui a quel poste compte. C'est un arrangement.`,
        r`Même rôle : seul le groupe compte, pas l'ordre. C'est $\dbinom{9}{3}$.`,
        r`Un code est ordonné et autorise les répétitions : c'est une puissance, $10^3$.`] },
    { id: 'inp47', notion: 'combinaisons', enonce: r`Parmi 8 projets (5 numériques, 3 environnementaux), on en tire 3. La probabilité d'obtenir exactement 2 projets numériques s'écrit $\dfrac{\dbinom{5}{2}\dbinom{3}{1}}{\dbinom{8}{3}}$. Que compte le numérateur ?`,
      choix: [r`Le nombre de groupes de 3 projets avec exactement 2 numériques et 1 environnemental`, r`Le nombre total de groupes de 3 projets que l'on peut tirer parmi les 8`, r`Le nombre de façons de classer les 2 projets numériques, puis l'environnemental`], bonne: 0,
      pourquoi: [r`On choisit les 2 numériques parmi 5, puis l'environnemental parmi 3, et l'on multiplie : 30 groupes favorables.`,
        r`Le nombre total de groupes est au dénominateur : $\dbinom{8}{3} = 56$.`,
        r`Une combinaison ne classe rien : elle choisit un groupe, sans ordre.`] },
    { id: 'inp48', notion: 'combinaisons', enonce: r`On tire au sort un comité de 3 personnes parmi 7 commerciaux et 4 ingénieurs, et l'on calcule $P(\text{au moins un ingénieur}) = 1 - \dfrac{\dbinom{7}{3}}{\dbinom{11}{3}}$. Que représente $\dfrac{\dbinom{7}{3}}{\dbinom{11}{3}}$ ?`,
      choix: [r`La probabilité d'avoir exactement un ingénieur`, r`La probabilité d'avoir au moins un commercial`, r`La probabilité que le comité ne compte aucun ingénieur : 3 commerciaux`], bonne: 2,
      pourquoi: [r`Exactement un ingénieur s'écrirait $\dfrac{\dbinom{4}{1}\dbinom{7}{2}}{\dbinom{11}{3}}$.`,
        r`« Au moins un commercial » est le contraire de « 3 ingénieurs », qui se compte avec $\dbinom{4}{3}$.`,
        r`$\dbinom{7}{3}$ compte les comités formés uniquement de commerciaux : c'est l'événement contraire de « au moins un ingénieur ».`] },
    { id: 'inp49', notion: 'combinaisons', enonce: r`Un carton contient 12 téléphones, dont 3 défectueux. Pour la probabilité que 2 téléphones tirés soient tous deux défectueux, on trouve le même résultat en les tirant l'un après l'autre sans remise, $\dfrac{3}{12} \times \dfrac{2}{11}$, ou d'un coup, $\dfrac{\dbinom{3}{2}}{\dbinom{12}{2}}$. Pourquoi ?`,
      choix: [r`Parce que les deux tirages sont indépendants : l'ordre des tirages ne change donc rien`, r`Par coïncidence : avec d'autres nombres de téléphones, les deux résultats seraient différents`, r`Parce que les deux méthodes décrivent le même tirage : seul le décompte change, avec ou sans ordre`], bonne: 2,
      pourquoi: [r`Sans remise, les tirages ne sont pas indépendants : le second dépend du premier.`,
        r`Ce n'est pas un hasard : les deux méthodes décrivent la même expérience.`,
        r`Compter les couples ordonnés ($12 \times 11$) ou les paires ($\dbinom{12}{2}$) revient à diviser cas favorables et cas possibles par le même $2!$ : on trouve $\dfrac{1}{22}$ dans les deux cas.`] },
    { id: 'inp50', notion: 'univers', enonce: r`$L$ = « le client a acheté en ligne », $M$ = « il a acheté en magasin ». Un client qui a acheté en ligne <b>et</b> en magasin réalise-t-il l'événement $L \cup M$ ?`,
      choix: [r`Non : $L \cup M$ veut dire « l'un ou l'autre, mais pas les deux »`, r`Oui : le « ou » de $L \cup M$ est inclusif, il comprend les clients qui ont fait les deux`, r`Seulement si $L$ et $M$ sont indépendants`], bonne: 1,
      pourquoi: [r`« L'un ou l'autre mais pas les deux » s'écrirait $(L \cap \overline{M}) \cup (\overline{L} \cap M)$.`,
        r`$L \cup M$ = « au moins un des deux » : $L \cap M \subset L \cup M$.`,
        r`L'indépendance n'a rien à voir : c'est une question de définition de la réunion.`] },
    { id: 'inp51', notion: 'conditionnelle', enonce: r`Sur l'arbre ci-dessous, la branche qui va de $M$ à $\overline{R}$ porte 0,25. Que signifie ce nombre ?`,
      visuel: ARBRE_PREMIUM,
      choix: [r`25 % des clients qui ne renouvellent pas sont premium`, r`25 % de l'ensemble des clients ne renouvellent pas`, r`25 % des clients premium ne renouvellent pas`], bonne: 2,
      pourquoi: [r`Ce serait $P(M \mid \overline{R})$ : l'arbre est construit dans l'autre sens, l'offre d'abord.`,
        r`$P(\overline{R})$ se calcule avec les deux chemins : $0{,}25 \times 0{,}25 + 0{,}75 \times 0{,}5 = 0{,}4375$.`,
        r`C'est $P(\overline{R} \mid M) = 1 - 0{,}75$ : parmi les clients premium, un sur quatre ne renouvelle pas.`] },
    { id: 'inp52', notion: 'univers', enonce: r`On choisit un client au hasard. $A$ = « son panier dépasse 100 € », $B$ = « son panier dépasse 50 € ». Quelle relation y a-t-il entre $A$ et $B$ ?`,
      choix: [r`$B \subset A$`, r`$A \subset B$ : si $A$ est réalisé, $B$ l'est forcément`, r`$A$ et $B$ sont incompatibles`], bonne: 1,
      pourquoi: [r`C'est l'inverse : un panier de 70 € réalise $B$ sans réaliser $A$.`,
        r`Un panier de plus de 100 € dépasse aussi 50 € : toute issue de $A$ est dans $B$. D'où $P(A) \le P(B)$.`,
        r`Un panier de 120 € réalise $A$ et $B$ à la fois : ils ne sont pas incompatibles.`] },
    { id: 'inp53', notion: 'univers', enonce: r`On contrôle un lot de pièces. $A$ = « au moins une pièce du lot est défectueuse ». Quel est l'événement contraire $\overline{A}$ ?`,
      choix: [r`« au plus une pièce est défectueuse »`, r`« toutes les pièces sont défectueuses »`, r`« aucune pièce n'est défectueuse »`], bonne: 2,
      pourquoi: [r`« Au plus une » contient le cas « exactement une », qui réalise $A$ : ce n'est pas le contraire.`,
        r`Le contraire de « au moins une défectueuse » n'est pas « toutes défectueuses » : ce cas réalise même $A$.`,
        r`$A$ n'est pas réalisé seulement si aucune pièce n'est défectueuse. C'est pour cela que l'on calcule $P(A) = 1 - P(\text{aucune})$.`] },
    { id: 'inp54', notion: 'probabilite', enonce: r`Lab 8 : parmi 200 clients (voir le tableau), $P(L \cup M) = 0{,}6 + 0{,}55 - 0{,}25 = 0{,}9$. Comment l'interpréter ?`,
      visuel: tableau2('200 clients', [r`colonnes : $M$, $\overline{M}$`, r`lignes : $L$, $\overline{L}$`],
        [[r`$L \cap M$ : 50`, '50 clients ont acheté en ligne et en magasin.'], [r`$L \cap \overline{M}$ : 70`, '70 clients ont acheté en ligne seulement.'], [r`$\overline{L} \cap M$ : 60`, '60 clients ont acheté en magasin seulement.'], [r`$\overline{L} \cap \overline{M}$ : 20`, '20 clients n\'ont acheté ni en ligne ni en magasin.']]),
      choix: [r`90 % des clients ont acheté par au moins un des deux canaux, et 10 % n'ont rien acheté`, r`90 % des clients ont acheté à la fois en ligne et en magasin, et 10 % par un seul canal`, r`90 % des clients ont acheté par un seul canal, et 10 % par les deux à la fois`], bonne: 0,
      pourquoi: [r`$L \cup M$ = « au moins un des deux ». Son contraire, $\overline{L} \cap \overline{M}$, concerne les 20 clients sur 200 qui n'ont rien acheté.`,
        r`« Les deux », c'est $L \cap M$ : 50 clients sur 200, soit 25 %.`,
        r`Un seul canal : $70 + 60 = 130$ clients, soit 65 %. La réunion compte aussi ceux qui ont fait les deux.`] },
    { id: 'inp55', notion: 'equiprobabilite', enonce: r`On tire au sort un comité de 3 personnes parmi 9, et l'on calcule des probabilités par $\dfrac{\text{nombre de comités favorables}}{84}$. Qu'est-ce qui justifie cette méthode ?`,
      choix: [r`Le fait qu'il y ait 84 comités possibles`, r`Le tirage au sort, qui rend les 84 comités possibles équiprobables`, r`Le fait que les 9 personnes soient différentes`], bonne: 1,
      pourquoi: [r`Le nombre de comités ne suffit pas : si les comités n'étaient pas équiprobables (choisis à l'ancienneté, par exemple), la formule serait fausse.`,
        r`« Tiré au sort » signifie que chaque comité a la même chance, $\dfrac{1}{84}$ : on peut diviser le nombre de cas favorables par le nombre de cas possibles.`,
        r`Ce qui compte n'est pas que les personnes soient différentes, mais que chaque comité ait la même probabilité d'être tiré.`] },
    { id: 'inp56', notion: 'conditionnelle', enonce: r`Lab 8 : on a constaté que $P(M \mid L) < P(M)$ : les acheteurs en ligne achètent moins souvent en magasin que l'ensemble des clients. Que peut-on dire de $P(L \mid M)$ ?`,
      choix: [r`$P(L \mid M) > P(L)$ : les deux comparaisons vont forcément en sens contraire`, r`On ne peut rien en dire`, r`$P(L \mid M) < P(L)$ aussi : les deux inégalités reviennent à $P(L \cap M) < P(L)\,P(M)$`], bonne: 2,
      pourquoi: [r`Les deux inégalités vont toujours dans le même sens : elles disent toutes deux que $L$ et $M$ se rencontrent moins souvent que s'ils étaient indépendants.`,
        r`On peut conclure : en divisant $P(L \cap M) < P(L)\,P(M)$ par $P(M)$, on obtient $P(L \mid M) < P(L)$.`,
        r`$P(M \mid L) < P(M) \iff P(L \cap M) < P(L)\,P(M) \iff P(L \mid M) < P(L)$. Vérification : $0{,}45 < 0{,}6$.`] },
    { id: 'inp57', notion: 'conditionnelle', enonce: r`Avec le tableau des 500 salariés, on trouve $P(B \mid T) = 0{,}6$. Pour savoir si le télétravail va de pair avec les primes, à quelle probabilité est-il le plus parlant de la comparer ?`,
      visuel: TAB_SALARIES,
      choix: [r`$P(T \mid B) = 0{,}36$ : la part du télétravail chez les salariés primés`, r`$P(B \mid \overline{T}) = \dfrac{160}{350} \approx 0{,}46$ : la part des primés chez les salariés sans télétravail`, r`$P(T \cap B) = 0{,}18$ : la part des salariés en télétravail et primés`], bonne: 1,
      pourquoi: [r`$P(T \mid B)$ répond à une autre question : la part du télétravail parmi les primés. Elle ne se compare pas directement à $P(B \mid T)$.`,
        r`On compare les taux de primes des deux groupes : 60 % avec télétravail, 46 % sans. L'écart montre un lien, pas forcément une cause.`,
        r`$P(T \cap B)$ est une part de l'ensemble des 500 salariés : elle mélange la taille du groupe $T$ et son taux de primes.`] },
    { id: 'inp58', notion: 'conditionnelle', enonce: r`Un site marchand annonce : $P(\text{achat} \mid \text{visite}) = 0{,}03$. Comment le lire ?`,
      choix: [r`3 % des acheteurs ont visité le site`, r`3 % des internautes visitent le site et achètent`, r`3 % des visiteurs du site achètent`], bonne: 2,
      pourquoi: [r`Ce serait $P(\text{visite} \mid \text{achat})$ : l'ordre est inversé.`,
        r`Ce serait $P(\text{visite} \cap \text{achat})$, une part de tous les internautes.`,
        r`On se place parmi les visiteurs (la condition) et l'on regarde la part qui achète : c'est le taux de conversion.`] },
    { id: 'inp59', notion: 'conditionnelle', enonce: r`Score de crédit du cours : « le score déclenche une alerte pour 90 % des dossiers à risque ». Comment cette phrase se traduit-elle ?`,
      choix: [r`$P(R \mid A) = 0{,}9$`, r`$P(A \cap R) = 0{,}9$`, r`$P(A \mid R) = 0{,}9$`], bonne: 2,
      pourquoi: [r`« 90 % des dossiers <b>à risque</b> » : on se place parmi les dossiers à risque, la condition est $R$. $P(R \mid A)$ se placerait parmi les alertes.`,
        r`$P(A \cap R)$ est une part de tous les dossiers : $0{,}08 \times 0{,}9 = 0{,}072$.`,
        r`Parmi les dossiers à risque ($R$), 90 % déclenchent une alerte ($A$) : $P(A \mid R) = 0{,}9$.`] },
    { id: 'inp60', notion: 'bayes', enonce: r`Lab 8 : 60 % des paniers sont constitués sur téléphone, mais $P(T \mid D) = 0{,}75$ : 75 % des paniers abandonnés viennent du téléphone. Que révèle cet écart ?`,
      choix: [r`75 % des paniers constitués sur téléphone sont abandonnés`, r`Le téléphone est surreprésenté parmi les abandons : son taux d'abandon dépasse le taux moyen`, r`Rien : c'est normal, la plupart des paniers sont faits sur téléphone`], bonne: 1,
      pourquoi: [r`Le taux d'abandon sur téléphone est $P(D \mid T) = 0{,}25$ ; 0,75 est une part parmi les paniers abandonnés.`,
        r`Si le support ne jouait aucun rôle, on aurait $P(T \mid D) = P(T) = 0{,}6$. Ici $P(D \mid T) = 0{,}25$ dépasse $P(D) = 0{,}2$.`,
        r`Le poids du téléphone expliquerait 60 % des abandons, pas 75 % : l'écart vient d'un taux d'abandon plus élevé.`] },
    { id: 'inp61', notion: 'bayes', enonce: r`Avec l'arbre des trois fournisseurs, on trouve $P(D) = 0{,}6 \times 0{,}02 + 0{,}3 \times 0{,}08 + 0{,}1 \times 0{,}05 = 0{,}041$. Que représente 0,041 ?`,
      visuel: arbre('Fournisseur, puis défaut', [[r`$A_1$ : 0,6`, [r`$D$ : 0,02`, r`$\overline{D}$ : 0,98`]], [r`$A_2$ : 0,3`, [r`$D$ : 0,08`, r`$\overline{D}$ : 0,92`]], [r`$A_3$ : 0,1`, [r`$D$ : 0,05`, r`$\overline{D}$ : 0,95`]]]),
      choix: [r`La part des pièces défectueuses chez le fournisseur $A_2$`, r`La part des pièces défectueuses, tous fournisseurs confondus : 4,1 %`, r`La probabilité qu'une pièce défectueuse vienne de $A_1$`], bonne: 1,
      pourquoi: [r`Chez $A_2$, la part des pièces défectueuses est $P(D \mid A_2) = 0{,}08$.`,
        r`Probabilités totales : on additionne les trois chemins qui mènent à $D$. Environ 4 pièces sur 100 sont défectueuses.`,
        r`Ce serait $P(A_1 \mid D) = \dfrac{0{,}012}{0{,}041} \approx 0{,}29$, par la formule de Bayes.`] },
    { id: 'inp62', notion: 'bayes', enonce: r`La direction demande : « Parmi les pièces défectueuses, quelle part vient du fournisseur $A_2$ ? » Quelle probabilité faut-il calculer ?`,
      choix: [r`$P(D \mid A_2)$, sachant le fournisseur $A_2$`, r`$P(A_2 \cap D)$, avec la règle du produit`, r`$P(A_2 \mid D)$, avec la formule de Bayes`], bonne: 2,
      pourquoi: [r`$P(D \mid A_2)$ est la part des pièces défectueuses <b>chez</b> $A_2$ : on se placerait parmi les pièces de $A_2$.`,
        r`$P(A_2 \cap D)$ est une part de <b>toutes</b> les pièces, pas des seules pièces défectueuses.`,
        r`« Parmi les pièces défectueuses » : la condition est $D$. On cherche $P(A_2 \mid D) = \dfrac{P(A_2)\,P(D \mid A_2)}{P(D)}$.`] },
    { id: 'inp63', notion: 'bayes', enonce: r`Sur l'arbre de l'offre premium, on veut la part des clients premium parmi ceux qui renouvellent. Comment l'obtenir ?`,
      visuel: ARBRE_PREMIUM,
      choix: [r`On lit directement 0,75 sur la branche qui va de $M$ à $R$ : aucun calcul n'est nécessaire`, r`On multiplie les probabilités le long du chemin « $M$ puis $R$ », et c'est tout : environ 0,19`, r`On divise le chemin « $M$ puis $R$ » par la somme des chemins qui mènent à $R$ : environ 0,33`], bonne: 2,
      pourquoi: [r`0,75 est $P(R \mid M)$, la part de ceux qui renouvellent parmi les premium : l'inverse de ce que l'on cherche.`,
        r`Ce produit donne $P(M \cap R)$, une part de l'ensemble des clients. Il faut encore diviser par $P(R)$.`,
        r`C'est la formule de Bayes : $P(M \mid R) = \dfrac{P(M \cap R)}{P(R)} = \dfrac{0{,}1875}{0{,}5625} = \dfrac{1}{3}$.`] },
    { id: 'inp64', notion: 'independance', enonce: r`Un site web peut tourner sur deux serveurs, chacun disponible avec la probabilité 0,9, indépendamment l'un de l'autre. Quel montage rend le site le plus fiable ?`,
      choix: [r`En parallèle (le site marche si au moins un serveur marche) : $1 - 0{,}1^2 = 0{,}99$`, r`En série (le site marche si les deux marchent) : $0{,}9^2 = 0{,}81$`, r`Les deux montages se valent`], bonne: 0,
      pourquoi: [r`En parallèle, il faut que les deux serveurs tombent en panne pour que le site s'arrête : $0{,}1 \times 0{,}1 = 0{,}01$.`,
        r`En série, chaque serveur est une occasion de panne : la fiabilité tombe à 0,81, moins qu'avec un seul serveur.`,
        r`$0{,}99$ contre $0{,}81$ : le montage change tout.`] },
    { id: 'inp65', notion: 'denombrement', enonce: r`Un restaurant propose 5 plats de viande et 3 plats de poisson. Un client choisit <b>un seul</b> plat. Combien de choix a-t-il ?`,
      choix: [r`$5 \times 3 = 15$`, r`$\dbinom{8}{2} = 28$`, r`$5 + 3 = 8$`], bonne: 2,
      pourquoi: [r`On multiplie quand on fait plusieurs choix successifs (une viande <b>et</b> un poisson). Ici, il prend une viande <b>ou</b> un poisson.`,
        r`$\dbinom{8}{2}$ compterait les façons de choisir <b>deux</b> plats.`,
        r`Un seul plat, pris dans deux groupes sans plat commun : on additionne les possibilités.`] },
    { id: 'inp66', notion: 'combinaisons', enonce: r`On tire au sort un comité de 3 personnes parmi 4 commerciaux et 5 ingénieurs. Comment calculer la probabilité qu'il compte <b>au moins 2</b> ingénieurs ?`,
      choix: [r`Additionner les probabilités d'avoir exactement 2 et exactement 3 ingénieurs`, r`Calculer seulement la probabilité d'avoir exactement 2 ingénieurs`, r`Calculer $1 - P(\text{aucun ingénieur})$`], bonne: 0,
      pourquoi: [r`« Au moins 2 », c'est 2 ou 3 : deux cas incompatibles, dont on additionne les probabilités, $\dfrac{40 + 10}{84}$.`,
        r`« Au moins 2 » comprend aussi le comité de 3 ingénieurs.`,
        r`$1 - P(\text{aucun})$ donne « au moins <b>un</b> » ingénieur, pas « au moins deux ».`] },
    { id: 'inp67', notion: 'denombrement', enonce: r`Il y a $10^4 = 10\,000$ codes de 4 chiffres, mais seulement $A_{10}^4 = 5\,040$ codes de 4 chiffres tous différents. D'où vient l'écart ?`,
      choix: [r`Des codes qui commencent par 0, qui ne sont pas comptés parmi les 5 040`, r`D'une erreur de calcul : il devrait y avoir autant de codes dans les deux cas`, r`Des codes où un chiffre se répète, comme 1123 ou 7777, qui sont exclus`], bonne: 2,
      pourquoi: [r`Les codes qui commencent par 0 sont comptés dans les deux cas (0123 a bien quatre chiffres différents).`,
        r`Les deux nombres sont justes : ils ne comptent pas les mêmes codes.`,
        r`$10 \times 9 \times 8 \times 7$ : un chiffre choisi n'est plus disponible pour la suite. Les $10\,000 - 5\,040 = 4\,960$ autres codes ont au moins une répétition.`] },
    // Questions d'interprétation, complément (ajout du 4 décembre)
    { id: 'ixp1', notion: 'probabilite', enonce: r`Une enseigne lance deux campagnes : 40 % des clients voient la campagne $A$, 30 % la campagne $B$. Le chef de projet annonce : « nous touchons 70 % des clients ». Qu'en penses-tu ?`,
      choix: [r`Il a raison : les audiences de deux campagnes s'additionnent`, r`C'est au moins 70 %, puisque certains clients voient les deux campagnes`, r`C'est au plus 70 % : exactement 70 % seulement si aucun client ne voit les deux campagnes`], bonne: 2,
      pourquoi: [r`Additionner n'est permis que pour des événements incompatibles. Un client qui voit les deux campagnes serait compté deux fois.`,
        r`C'est l'inverse : les clients qui voient les deux sont comptés deux fois dans $40 + 30$, il faut les <b>retirer</b>.`,
        r`$P(A \cup B) = 0{,}4 + 0{,}3 - P(A \cap B) \le 0{,}7$. Et comme $A \subset A \cup B$, on touche au moins 40 % des clients : entre 40 % et 70 %.`] },
    { id: 'ixp2', notion: 'probabilite', enonce: r`Une enquête indique que 85 % des clients sont satisfaits du prix ($A$) et 70 % du service ($S$). Que peut-on affirmer sur la part des clients satisfaits des deux ?`,
      choix: [r`Elle vaut $0{,}85 \times 0{,}70 \approx 60\,\%$`, r`Elle vaut au moins 55 %`, r`On ne peut rien en dire tant qu'on ne connaît pas $P(A \cup S)$`], bonne: 1,
      pourquoi: [r`Le produit suppose $A$ et $S$ indépendants, ce que rien n'indique : la valeur exacte reste inconnue.`,
        r`$P(A \cap S) = P(A) + P(S) - P(A \cup S) \ge 0{,}85 + 0{,}70 - 1 = 0{,}55$, puisque $P(A \cup S) \le 1$. Au moins 55 % des clients sont satisfaits des deux (et au plus 70 %).`,
        r`On ne connaît pas la valeur exacte, mais on peut la borner : $P(A \cup S) \le 1$ suffit à garantir au moins 55 %.`] },
    { id: 'ixp3', notion: 'probabilite', enonce: r`On choisit une commande au hasard sur un site. $C$ = « elle est payée par carte », $Y$ = « elle est payée par PayPal ». On relève $P(C) = 0{,}7$, $P(Y) = 0{,}25$ et $P(C \cup Y) = 0{,}95$. Que peut-on en conclure ?`,
      choix: [r`$P(C \cap Y) = 0$ : aucune commande n'est payée avec les deux moyens à la fois`, r`$C$ et $Y$ sont indépendants`, r`5 % des commandes sont payées avec les deux moyens à la fois`], bonne: 0,
      pourquoi: [r`$P(C \cap Y) = P(C) + P(Y) - P(C \cup Y) = 0{,}7 + 0{,}25 - 0{,}95 = 0$ : quand l'addition simple tombe juste, c'est que l'intersection est vide (en probabilité).`,
        r`Indépendants demanderait $P(C \cap Y) = 0{,}7 \times 0{,}25 = 0{,}175$. Ici $P(C \cap Y) = 0$ : savoir qu'une commande est payée par carte exclut PayPal, c'est tout le contraire de l'indépendance.`,
        r`$1 - 0{,}95 = 5\,\%$, c'est $P\big(\overline{C \cup Y}\big)$ : les commandes payées <b>ni</b> par carte <b>ni</b> par PayPal.`] },
    { id: 'ixp4', notion: 'equiprobabilite', enonce: r`On lance deux pièces équilibrées. Un étudiant affirme : « il y a trois résultats possibles, deux piles, deux faces ou une de chaque ; chacun a donc la probabilité $\dfrac{1}{3}$ ». Qu'en penses-tu ?`,
      choix: [r`Il a raison : les pièces étant équilibrées, ces trois résultats sont équiprobables`, r`Il a tort : « une de chaque » a la probabilité $\dfrac{1}{4}$, car une seule des 4 issues convient`, r`Il a tort : $\Omega = \{PP, PF, FP, FF\}$ a 4 issues équiprobables, et « une de chaque » en regroupe deux : probabilité $\dfrac{1}{2}$`], bonne: 2,
      pourquoi: [r`Pièces équilibrées ne veut pas dire résultats regroupés équiprobables : « une de chaque » peut arriver de deux façons, « deux piles » d'une seule.`,
        r`Deux issues conviennent, $PF$ (pile puis face) et $FP$ (face puis pile) : $\dfrac{2}{4} = \dfrac{1}{2}$.`,
        r`C'est l'Exemple 8.3 : $\dfrac{\text{card}\,A}{\text{card}\,\Omega}$ n'est valable qu'avec des issues équiprobables. On obtient $\dfrac{1}{4}$, $\dfrac{1}{4}$ et $\dfrac{1}{2}$.`] },
    { id: 'ixp5', notion: 'equiprobabilite', enonce: r`Une entreprise compte 100 salariés au service A et 400 au service B. Pour un audit, on tire un service à pile ou face, puis un salarié au hasard dans ce service (voir le schéma). Chaque salarié a-t-il la même chance d'être tiré ?`,
      visuel: arbre('Tirage en deux temps', [[r`Service A (100 salariés) : $\dfrac{1}{2}$`, [r`un salarié précis de A : $\dfrac{1}{100}$`]], [r`Service B (400 salariés) : $\dfrac{1}{2}$`, [r`un salarié précis de B : $\dfrac{1}{400}$`]]]),
      choix: [r`Oui : chaque étape se fait au hasard, donc chaque salarié a une chance sur 500`, r`Non : un salarié de A a 4 fois plus de chances d'être tiré qu'un salarié de B`, r`Non : un salarié de B a 4 fois plus de chances d'être tiré, car son service est 4 fois plus grand`], bonne: 1,
      pourquoi: [r`Le hasard à chaque étape ne suffit pas : le petit service a autant de chances d'être choisi que le grand, alors qu'il compte 4 fois moins de salariés.`,
        r`Salarié de A : $\dfrac{1}{2} \times \dfrac{1}{100} = \dfrac{1}{200}$ ; salarié de B : $\dfrac{1}{2} \times \dfrac{1}{400} = \dfrac{1}{800}$. Pour l'équiprobabilité, il faudrait tirer directement parmi les 500.`,
        r`C'est l'inverse : dans un grand service, chaque salarié a moins de chances d'être tiré une fois le service choisi ($\dfrac{1}{400}$ contre $\dfrac{1}{100}$).`] },
    { id: 'ixp6', notion: 'denombrement', enonce: r`Un livreur doit visiter 10 clients, dans l'ordre de son choix : il y a $10! = 3\,628\,800$ itinéraires possibles. Un 11e client s'ajoute à la tournée. Que devient le nombre d'itinéraires ?`,
      choix: [r`Il est multiplié par 11 : $11! = 11 \times 10!$`, r`Il augmente de 11, car le nouveau client peut s'insérer à 11 places`, r`Il est multiplié par 1,1, puisqu'il y a 10 % de clients en plus`], bonne: 0,
      pourquoi: [r`Le nouveau client s'insère à 11 places dans <b>chacun</b> des $10!$ itinéraires : environ 40 millions d'itinéraires. Le nombre d'ordres explose avec la taille de la tournée.`,
        r`Les 11 places valent pour chaque itinéraire existant : on multiplie par 11, on n'ajoute pas 11.`,
        r`Le nombre d'ordres n'est pas proportionnel au nombre de clients : $n!$ est multiplié par $n + 1$ quand on ajoute un client.`] },
    { id: 'ixp7', notion: 'denombrement', enonce: r`4 salariés choisissent chacun un jour de congé parmi les 7 jours de la semaine, au hasard et indépendamment. La probabilité qu'ils choisissent 4 jours différents vaut $\dfrac{A_7^4}{7^4} = \dfrac{840}{2\,401} \approx 0{,}35$. Que doit en retenir le responsable du planning ?`,
      choix: [r`Il y a environ 35 % de chances que deux salariés exactement choisissent le même jour de congé`, r`Avec 7 jours pour 4 personnes, les chevauchements sont rares : le risque est d'environ 35 %`, r`Il y a environ 65 % de chances qu'au moins deux salariés prennent le même jour : un chevauchement est probable`], bonne: 2,
      pourquoi: [r`0,35 est la probabilité que les quatre jours soient <b>tous différents</b>. Son contraire, « au moins deux le même jour », vaut environ 0,65.`,
        r`0,35 est la probabilité qu'il n'y ait <b>aucun</b> chevauchement. Le risque de chevauchement est $1 - 0{,}35 \approx 0{,}65$ : plus d'une chance sur deux.`,
        r`Numérateur : listes de 4 jours tous différents (arrangements) ; dénominateur : toutes les listes, répétitions permises. Le contraire de « tous différents » est « au moins deux identiques » : $1 - 0{,}35 \approx 0{,}65$.`] },
    { id: 'ixp8', notion: 'combinaisons', enonce: r`Un lot de 20 pièces contient 4 pièces défectueuses. Le client en prélève 5 au hasard et accepte le lot si aucune n'est défectueuse. La probabilité d'accepter le lot vaut $\dfrac{\dbinom{16}{5}}{\dbinom{20}{5}} \approx 0{,}28$. Comment l'interpréter ?`,
      choix: [r`Ce contrôle repère un lot de ce type, avec 4 pièces défectueuses, dans environ 28 % des cas`, r`Un lot avec 20 % de pièces défectueuses est accepté dans environ 28 % des cas : beaucoup de mauvais lots passent`, r`Environ 28 % des pièces du lot sont sans défaut, ce qui justifie à lui seul de refuser le lot`], bonne: 1,
      pourquoi: [r`0,28 est la probabilité de ne rien trouver, donc d'<b>accepter</b>. La détection a lieu dans environ 72 % des cas.`,
        r`$\dbinom{16}{5}$ compte les prélèvements faits uniquement parmi les 16 bonnes pièces. Plus d'un lot mauvais sur quatre passe le contrôle : il faudrait prélever davantage.`,
        r`16 pièces sur 20 sont sans défaut, soit 80 %. 0,28 porte sur le prélèvement de 5 pièces, pas sur la composition du lot.`] },
    { id: 'ixp9', notion: 'combinaisons', enonce: r`Parmi 10 salariés, il y a $\dbinom{10}{3} = 120$ façons de choisir 3 délégués, et autant, $\dbinom{10}{7} = 120$, de choisir un groupe de 7 personnes. Pourquoi ces deux nombres sont-ils égaux ?`,
      choix: [r`Parce que choisir les 3 délégués revient à choisir les 7 qui ne le seront pas : chaque groupe de 3 correspond à exactement un groupe de 7`, r`C'est une coïncidence de calcul : en général, choisir 7 personnes donne plus de possibilités que d'en choisir 3`, r`Parce que $\dbinom{10}{k}$ ne dépend pas de $k$ : on trouve 120 quel que soit le nombre de personnes choisies`], bonne: 0,
      pourquoi: [r`C'est la propriété $\dbinom{n}{k} = \dbinom{n}{n-k}$ : le groupe des 7 restants est déterminé par celui des 3 choisis, et réciproquement.`,
        r`Ce n'est pas un hasard : la correspondance entre un groupe et son complément marche pour tout $n$ et tout $k$.`,
        r`$\dbinom{10}{k}$ dépend de $k$ : $\dbinom{10}{2} = 45$, $\dbinom{10}{5} = 252$. Seuls $k$ et $10 - k$ donnent la même valeur.`] },
    { id: 'ixp10', notion: 'univers', enonce: r`On choisit un client au hasard. $A$ = « il paie par carte », $B$ = « son panier dépasse 50 € » ; le tableau donne la part de chaque case. Une note interne affirme : « 70 % des clients ne réalisent pas $A \cap B$, donc 70 % des clients ne paient pas par carte et ont un panier d'au plus 50 € ». Qu'en penses-tu ?`,
      visuel: tableau2('Clients selon le paiement et le panier', [r`colonnes : $B$, $\overline{B}$`, r`lignes : $A$, $\overline{A}$`],
        [[r`$A \cap B$ : 30 %`, 'Paient par carte, panier de plus de 50 €.'], [r`$A \cap \overline{B}$ : 20 %`, "Paient par carte, panier d'au plus 50 €."],
          [r`$\overline{A} \cap B$ : 15 %`, 'Ne paient pas par carte, panier de plus de 50 €.'], [r`$\overline{A} \cap \overline{B}$ : 35 %`, "Ne paient pas par carte, panier d'au plus 50 €."]]),
      choix: [r`C'est juste : le contraire de $A \cap B$ est $\overline{A} \cap \overline{B}$`, r`C'est faux : le contraire de $A \cap B$ est $\overline{A} \cup \overline{B}$ ; ces 70 % ne paient pas par carte <b>ou</b> ont un petit panier`, r`C'est faux : le contraire de $A \cap B$ est $A \cup B$, les clients qui remplissent au moins une des deux conditions`], bonne: 1,
      pourquoi: [r`Ne pas réaliser « $A$ et $B$ », c'est rater <b>au moins une</b> des deux conditions, pas forcément les deux. Ici $\overline{A} \cap \overline{B}$ ne représente que 35 %.`,
        r`Loi de De Morgan : $\overline{A \cap B} = \overline{A} \cup \overline{B}$, soit $20 + 15 + 35 = 70\,\%$. Parmi eux, seuls 35 % cumulent les deux : pas de carte <b>et</b> petit panier.`,
        r`$A \cup B$ contient $A \cap B$ lui-même : ce ne peut pas être son contraire. Ici $P(A \cup B) = 30 + 20 + 15 = 65\,\%$.`] },
    { id: 'ixp11', notion: 'independance', enonce: r`Lab 8 : $R$ = « le client voit la publicité des réseaux sociaux » et $V$ = « il voit celle de la télévision » sont indépendants, avec $P(R) = 0{,}4$ et $P(V) = 0{,}3$ (tableau). Le responsable marketing affirme : « les clients qui n'ont pas vu la publicité télévisée ont plus de chances d'avoir vu celle des réseaux sociaux ». Qu'en penses-tu ?`,
      visuel: tableau2('Probabilités des quatre cas', [r`colonnes : $V$, $\overline{V}$`, r`lignes : $R$, $\overline{R}$`],
        [[r`$R \cap V$ : 0,12`, 'Voit les deux publicités.'], [r`$R \cap \overline{V}$ : 0,28`, 'Voit seulement celle des réseaux sociaux.'],
          [r`$\overline{R} \cap V$ : 0,18`, 'Voit seulement celle de la télévision.'], [r`$\overline{R} \cap \overline{V}$ : 0,42`, "Ne voit aucune des deux."]]),
      choix: [r`Il a raison : ces clients ont vu moins de publicité, donc ils ont plus de chances d'avoir vu celle des réseaux`, r`Il a raison : $P(R \mid \overline{V}) = 1 - P(R \mid V) = 0{,}6$`, r`Il a tort : $R$ et $\overline{V}$ sont aussi indépendants, $P(R \mid \overline{V}) = \dfrac{0{,}28}{0{,}70} = 0{,}4 = P(R)$`], bonne: 2,
      pourquoi: [r`L'indépendance dit justement que savoir si le client a vu la télévision (ou non) ne change rien à la probabilité de $R$.`,
        r`$1 - P(R \mid V) = P(\overline{R} \mid V)$ : la part de ceux qui n'ont <b>pas</b> vu les réseaux parmi ceux qui ont vu la télévision. Le complément porte sur l'événement, pas sur la condition.`,
        r`Si $R$ et $V$ sont indépendants, leurs contraires le sont aussi (remarque du cours) : $P(R \cap \overline{V}) = 0{,}4 \times 0{,}7 = 0{,}28$, donc $P(R \mid \overline{V}) = 0{,}4$, comme $P(R \mid V) = \dfrac{0{,}12}{0{,}3} = 0{,}4$.`] },
    { id: 'ixp12', notion: 'independance', enonce: r`On lance deux pièces équilibrées. $A$ = « la 1re pièce donne pile », $B$ = « la 2e donne pile », $C$ = « les deux pièces donnent le même résultat ». Chacun a la probabilité $\dfrac{1}{2}$, et chaque intersection de deux d'entre eux la probabilité $\dfrac{1}{4}$ : ils sont indépendants deux à deux. Un analyste en déduit $P(A \cap B \cap C) = \dfrac{1}{2} \times \dfrac{1}{2} \times \dfrac{1}{2} = \dfrac{1}{8}$. Qu'en penses-tu ?`,
      visuel: arbre('Deux pièces équilibrées', [[r`1re pièce : pile ($A$), $\dfrac{1}{2}$`, [r`pile : $\dfrac{1}{2}$, $C$ réalisé`, r`face : $\dfrac{1}{2}$`]], [r`1re pièce : face, $\dfrac{1}{2}$`, [r`pile : $\dfrac{1}{2}$`, r`face : $\dfrac{1}{2}$, $C$ réalisé`]]]),
      choix: [r`Il a tort : ils ne sont pas mutuellement indépendants ; si $A$ et $B$ sont réalisés, $C$ l'est forcément, et $P(A \cap B \cap C) = P(A \cap B) = \dfrac{1}{4}$`, r`Il a raison : des événements indépendants deux à deux vérifient la règle du produit`, r`Il a tort : $A$, $B$ et $C$ ne sont même pas indépendants deux à deux, puisque $C$ dépend des deux pièces`], bonne: 0,
      pourquoi: [r`C'est l'Exemple 8.10 : indépendants deux à deux n'entraîne pas mutuellement indépendants. Deux piles donnent forcément le même résultat : $A \cap B \subset C$.`,
        r`La règle du produit pour trois événements exige l'indépendance <b>mutuelle</b>, plus forte que l'indépendance deux à deux.`,
        r`Ils le sont : $P(A \cap C) = P(\{PP\}) = \dfrac{1}{4} = P(A)\,P(C)$, et de même pour les autres paires. Dépendre des deux pièces n'empêche pas l'indépendance avec chacune.`] },
  ],
};
