// Petits outils partagés par le moteur et par les fichiers de contenu.

// Nombre au format français pour une formule ($...$) : virgule, espace fine des milliers.
// fr(17.3287, 1) -> "17{,}3" ; fr(2000) -> "2\,000" ; fixe = garde les zéros de fin.
export function fr(n, d = 2, fixe = false) {
  let s = Math.abs(n).toFixed(d);
  if (!fixe && s.includes('.')) s = s.replace(/\.?0+$/, '');
  let [e, f] = s.split('.');
  e = e.replace(/\B(?=(\d{3})+(?!\d))/g, '\\,');
  return (n < 0 && Number(s) !== 0 ? '-' : '') + e + (f ? '{,}' + f : '');
}
// Nombre au format français pour du texte courant : nb(1234.5) -> "1 234,5".
export const nb = (n, d = 2) => Number(n).toLocaleString('fr-FR', { maximumFractionDigits: d });
export const tirer = t => t[Math.floor(Math.random() * t.length)];
export const entier = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
export function melanger(t) {
  const a = [...t];
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}

// Compare une réponse tapée à une réponse attendue (texte à trous) : la casse, les accents, la ponctuation,
// l'article initial et une faute de frappe sont ignorés. Une seule faute, pour ne pas confondre explicite et implicite.
const norme = s => String(s).toLowerCase().replace(/œ/g, 'oe').replace(/æ/g, 'ae').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, ' ').trim().replace(/^(le|la|les|l|un|une|des|du|de|d) /, '');
export function proche(saisie, attendu) {
  const a = norme(saisie), b = norme(attendu), tol = b.length >= 6 ? 1 : 0;
  if (a === b) return true;
  if (!a || Math.abs(a.length - b.length) > tol) return false;
  const ligne = [...Array(b.length + 1).keys()]; // distance d'édition, une ligne à la fois
  for (let i = 1; i <= a.length; i++) {
    let diag = ligne[0]; ligne[0] = i;
    for (let j = 1; j <= b.length; j++) { const t = ligne[j]; ligne[j] = Math.min(ligne[j] + 1, ligne[j - 1] + 1, diag + (a[i - 1] !== b[j - 1])); diag = t; }
  }
  return ligne[b.length] <= tol;
}

// Texte de contenu -> HTML : $...$ devient une formule en ligne, $$...$$ une formule centrée.
export function fmt(s) {
  const rendre = (t, bloc) => globalThis.katex.renderToString(t, { displayMode: bloc, throwOnError: false, strict: 'ignore' });
  return String(s ?? '')
    .replace(/\$\$([\s\S]+?)\$\$/g, (_, t) => rendre(t, true))
    .replace(/\$([^$]+?)\$/g, (_, t) => rendre(t, false));
}

// Graphiques de données (éco) : série relevée point par point [[x, y], ...], droite entre deux points,
// ou palier jusqu'au point suivant si marches (taux directeur). annuelle(2000, [v0, v1, ...]) : une valeur par an.
export const serie = (pts, marches) => x => {
  const k = pts.findLastIndex(p => p[0] <= x + 1e-9);
  if (k < 0) return pts[0][1];
  if (marches || k === pts.length - 1) return pts[k][1];
  const [x0, y0] = pts[k], [x1, y1] = pts[k + 1];
  return y0 + (y1 - y0) * (x - x0) / (x1 - x0);
};
export const annuelle = (debut, valeurs) => serie(valeurs.map((v, k) => [debut + k, v]));
