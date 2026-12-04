// Figures des chapitres (accueil) et graphiques interactifs (leçons).
import { fr, fmt } from './outils.js';

/* ---------- Figures des chapitres ---------- */
const ell = (cx, cy, rx, ry) => `M${cx - rx} ${cy}a${rx} ${ry} 0 1 0 ${2 * rx} 0a${rx} ${ry} 0 1 0 ${-2 * rx} 0`;
const ESCALIER = 'M12 84H22V64H34V50H46V40H58V33H70V28H82V25H92';
const COLLINE = 'M12 86C32 86 37 26 52 26C67 26 72 62 92 72';
// traits : tracés selon la maîtrise. fixes : repères en pointillé. points : s'allument un à un.
const FIGURES = {
  suites: { traits: [ESCALIER], fixes: ['M10 19H94'], aire: ESCALIER + 'V90H12Z', points: [[22, 64], [46, 40], [70, 28], [92, 25]] },
  fonctions: { traits: ['M14 86Q52 -42 90 86'], fixes: ['M10 60H94'], points: [[22.7, 60], [52, 22], [81.3, 60]] },
  derivees: { traits: ['M12 78C36 78 46 28 90 22', 'M23.5 76.3L63.5 28.2'], points: [[43.5, 52.25]] },
  lnexp: { traits: ['M11.7 71.5C31.8 68.2 43.6 51.4 52 9.4', 'M28.5 88.3C31.8 68.2 48.6 56.4 90.6 48'], fixes: ['M10 90L84 16'], points: [[11.7, 71.5], [28.5, 88.3]] },
  optim: { traits: [COLLINE, 'M34 26H70'], fixes: ['M52 26V90'], aire: COLLINE + 'V90H12Z', points: [[52, 26]] },
  deuxvar: { traits: [ell(52, 48, 38, 30), ell(52, 48, 25, 19), ell(52, 48, 12, 9)], points: [[52, 48]] },
  lagrange: { traits: [ell(44, 42, 30, 30), ell(44, 42, 15, 15), 'M92 36.4L40 88.4'], points: [[65.2, 63.2]] },
  probas: { traits: ['M22 90V72M34 90V50M46 90V28M58 90V40M70 90V62M82 90V78'], points: [[22, 72], [34, 50], [46, 28], [58, 40], [70, 62], [82, 78]] },
};
// Figures des matières rédigées : un chapitre choisit la sienne avec `figure: 'entonnoir'`.
Object.assign(FIGURES, {
  entonnoir: { sansAxes: true, traits: ['M12 16H88L60 52V86L40 78V52Z', 'M24 30H76', 'M35 43H65'], points: [[50, 23], [50, 36.5], [50, 66]] },
  cible: { sansAxes: true, traits: [ell(46, 54, 36, 36), ell(46, 54, 23, 23), ell(46, 54, 10, 10), 'M46 54L88 12M88 12H75M88 12V25'], points: [[46, 54]] },
  dialogue: { sansAxes: true, traits: ['M10 16H62V50H34L22 62V50H10Z', 'M90 42H70M90 42V74H76V86L64 74H40V58'], points: [[24, 33], [36, 33], [48, 33]] },
  marches: { sansAxes: true, traits: ['M10 88H30V70H50V52H70V34H90V16'], fixes: ['M10 88H92'], points: [[30, 70], [50, 52], [70, 34], [90, 16]] },
  boucle: { sansAxes: true, traits: ['M50 14A36 36 0 1 1 18 34', 'M18 34L15 18M18 34L33 30'], points: [[50, 14], [86, 50], [50, 86]] },
  balance: { sansAxes: true, traits: ['M50 12V86M32 86H68', 'M16 28H84', 'M16 28L6 54H26ZM84 28L74 54H94Z'], points: [[50, 12]] },
  reseau: { sansAxes: true, traits: ['M50 16L18 50L50 84L82 50Z', 'M50 16V84M18 50H82'], points: [[50, 16], [18, 50], [82, 50], [50, 84], [50, 50]] },
  croisement: { traits: ['M16 18C40 30 62 62 90 82', 'M16 84C42 72 62 42 90 16'], fixes: ['M10 51H52M52 51V90'], points: [[52, 51]] },
  vague: { traits: ['M12 58C22 26 32 26 42 50S62 78 72 46S86 22 92 20'], fixes: ['M12 68L92 32'], points: [[27, 31], [57, 68], [92, 20]] },
  barres: FIGURES.probas,
});
const GENERIQUES = ['dialogue', 'entonnoir', 'balance', 'reseau', 'cible', 'barres', 'marches', 'boucle', 'croisement', 'vague'];
export const nomsFigures = Object.keys(FIGURES);
export function figureChapitre(id, m, i, ep) {
  const f = FIGURES[id] || FIGURES[GENERIQUES[i % GENERIQUES.length]], fin = (ep * .6).toFixed(2);
  return `<svg class="figure" viewBox="0 0 100 100" style="--m:${m.toFixed(3)};--i:${i}" aria-hidden="true">
    ${f.sansAxes ? '' : `<path class="axe" d="M10 8V90H94" stroke-width="${fin}"/>`}
    ${f.aire ? `<path class="aire" d="${f.aire}"/>` : ''}
    ${(f.fixes || []).map(d => `<path class="pale" d="${d}" stroke-width="${fin}" stroke-dasharray="2 3"/>`).join('')}
    ${f.traits.map(d => `<path class="pale" d="${d}" stroke-width="${ep}"/>${m > 0 ? `<path class="vif" d="${d}" pathLength="1" stroke-width="${ep}"/>` : ''}`).join('')}
    ${(f.points || []).map(([x, y], k, t) => `<circle class="pt${m >= (k + 1) / t.length - .001 ? ' atteint' : ''}" cx="${x}" cy="${y}" r="${(ep * 1.5).toFixed(2)}" stroke-width="${fin}"/>`).join('')}
  </svg>`;
}

/* ---------- Graphiques interactifs ---------- */
const W = 520, H = 380, G = 54, D = 16, T = 14, B = 30; // G : marge gauche, assez large pour « 25 000 » sur l'axe vertical
function graduations(a, b, n = 6) {
  const brut = (b - a) / n, p = 10 ** Math.floor(Math.log10(brut)), q = brut / p;
  const pas = (q < 1.5 ? 1 : q < 3.5 ? 2 : q < 7.5 ? 5 : 10) * p, t = [];
  for (let v = Math.ceil(a / pas - 1e-9) * pas; v <= b + 1e-9; v += pas) t.push(+v.toFixed(10));
  return t;
}
const borne = (v, a, b) => Math.min(b, Math.max(a, v));
const dec = v => (Math.abs(v) >= 100 ? 0 : Math.abs(v) >= 10 ? 1 : 2);

// Repère commun : échelles, quadrillage, axes, et les deux étiquettes de valeur sur les axes.
function repere(spec) {
  const [x0, x1] = spec.x, [y0, y1] = spec.y;
  const X = x => G + (x - x0) / (x1 - x0) * (W - G - D), Y = y => H - B - (y - y0) / (y1 - y0) * (H - B - T);
  const ax = borne(0, x0, x1), ay = borne(0, y0, y1);
  let fond = `<defs><clipPath id="zone"><rect x="${G}" y="${T}" width="${W - G - D}" height="${H - B - T}"/></clipPath>
    <linearGradient id="voile" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2459F5" stop-opacity=".34"/><stop offset="1" stop-color="#2459F5" stop-opacity="0"/></linearGradient></defs>`;
  const enX = spec.etiX; // série temporelle : etiX(x) écrit la date à la place du nombre (2 024 -> 2024, mois -> « janv. 26 »)
  for (const v of graduations(x0, x1)) fond += `<line x1="${X(v)}" x2="${X(v)}" y1="${T}" y2="${H - B}" stroke="rgba(255,255,255,.06)"/><text x="${X(v)}" y="${H - B + 17}" text-anchor="middle">${enX ? enX(v) : fr(v, 2).replace('{,}', ',').replace('\\,', ' ')}</text>`;
  for (const v of graduations(y0, y1)) fond += `<line x1="${G}" x2="${W - D}" y1="${Y(v)}" y2="${Y(v)}" stroke="rgba(255,255,255,.06)"/><text x="${G - 8}" y="${Y(v) + 4}" text-anchor="end">${fr(v, 2).replace('{,}', ',').replace('\\,', ' ')}</text>`;
  fond += `<line x1="${G}" x2="${W - D}" y1="${Y(ay)}" y2="${Y(ay)}" stroke="rgba(255,255,255,.34)"/><line x1="${X(ax)}" x2="${X(ax)}" y1="${T}" y2="${H - B}" stroke="rgba(255,255,255,.34)"/>`;
  if (spec.axes) fond += `<text x="${W - D}" y="${Y(ay) - 7}" text-anchor="end">${spec.axes[0]}</text><text x="${X(ax) + 7}" y="${T + 10}">${spec.axes[1]}</text>`;
  const etiquettes = (x, y, dx = dec(x)) => {
    const tx = enX ? enX(x) : fr(x, dx, true).replace('{,}', ',').replace('\\,', ' '), ty = fr(y, dec(y), true).replace('{,}', ',').replace('\\,', ' ');
    const lx = tx.length * 7 + 12, ly = ty.length * 7 + 12, cx = borne(X(x), G + lx / 2, W - D - lx / 2), cy = borne(Y(y), T + 9, H - B - 9);
    return `<g class="valeur"><rect x="${cx - lx / 2}" y="${H - B + 4}" width="${lx}" height="18" rx="6"/><text x="${cx}" y="${H - B + 17}" text-anchor="middle">${tx}</text>
      <rect x="${G - ly - 3}" y="${cy - 9}" width="${ly}" height="18" rx="6"/><text x="${G - 3 - ly / 2}" y="${cy + 4}" text-anchor="middle">${ty}</text></g>`;
  };
  const versX = (ev, svg) => { const r = svg.getBoundingClientRect(); return x0 + ((ev.clientX - r.left) * W / r.width - G) / (W - G - D) * (x1 - x0); };
  const versY = (ev, svg) => { const r = svg.getBoundingClientRect(); return y0 + (H - B - (ev.clientY - r.top) * H / r.height) / (H - B - T) * (y1 - y0); };
  return { X, Y, x0, x1, y0, y1, fond, etiquettes, versX, versY };
}
const pointMobile = (x, y) => `<circle cx="${x}" cy="${y}" r="13" fill="rgba(36,89,245,.35)" stroke="#4C83FF" stroke-width="1.5"/><circle cx="${x}" cy="${y}" r="5" fill="#fff"/>`;
const tirets = 'stroke="rgba(255,255,255,.42)" stroke-dasharray="3 5"';

function cadre(el, spec, glisse) {
  el.innerHTML = `<div class="cadre"><div class="plan-niveaux"><svg viewBox="0 0 ${W} ${H}" class="${glisse ? 'glisse' : ''}" role="img" aria-label="${spec.titre || 'Graphique interactif'}"></svg></div><div class="reglages"></div><div class="lecture"></div></div>`;
  const p = Object.fromEntries((spec.params || []).map(q => [q.id, q.val]));
  const zone = el.querySelector('.reglages');
  (spec.params || []).forEach(q => {
    const l = document.createElement('label');
    l.className = 'reglage';
    l.innerHTML = `<span>${fmt(q.nom)}</span><input type="range" min="${q.min}" max="${q.max}" step="${q.pas}" value="${q.val}"><output></output>`;
    const sortie = l.querySelector('output'), afficher = () => sortie.textContent = fr(p[q.id], 2).replace('{,}', ',').replace('\\,', ' ') + (q.unite || '');
    l.querySelector('input').oninput = e => { p[q.id] = +e.target.value; afficher(); zone.dispatchEvent(new Event('change')); };
    afficher(); zone.append(l);
  });
  return { svg: el.querySelector('svg'), plan: el.querySelector('.plan-niveaux'), lecture: el.querySelector('.lecture'), p, zone };
}
function suivre(svg, bouger) {
  svg.addEventListener('pointerdown', ev => { ev.preventDefault(); svg.setPointerCapture(ev.pointerId); bouger(ev); svg.onpointermove = bouger; }); // preventDefault : pas de sélection de texte en glissant
  const fin = () => svg.onpointermove = null;
  svg.addEventListener('pointerup', fin); svg.addEventListener('pointercancel', fin);
}
const lire = (spec, donnees) => spec.lecture ? fmt(spec.lecture(donnees)) : '';
const reperesDe = (spec, p) => (typeof spec.reperes === 'function' ? spec.reperes(p) : spec.reperes) || [];

// Une ou plusieurs courbes y = f(x), un point à faire glisser, éventuellement sa tangente.
function courbe(el, spec) {
  const c = cadre(el, spec, !!spec.point), R = repere(spec);
  let px = spec.point?.x;
  const dessiner = () => {
    let h = R.fond;
    (spec.courbes || []).forEach((cb, k) => {
      let d = '', leve = true, avant = null;
      for (let i = 0; i <= 320; i++) {
        const x = R.x0 + (R.x1 - R.x0) * i / 320, y = cb.f(x, c.p);
        if (!Number.isFinite(y) || Math.abs(y) > 1e7 || (avant !== null && Math.abs(y - avant) > (R.y1 - R.y0) * 4)) { leve = true; avant = null; continue; }
        d += `${leve ? 'M' : 'L'}${R.X(x).toFixed(1)} ${R.Y(y).toFixed(1)}`; leve = false; avant = y;
      }
      if (k === 0 && spec.aire && d) {
        const base = R.Y(borne(0, R.y0, R.y1)), m = d.match(/^M([\d.-]+)/), fin = d.match(/([\d.-]+) [\d.-]+$/);
        if (!d.slice(1).includes('M')) h += `<path d="${d}L${fin[1]} ${base}L${m[1]} ${base}Z" fill="url(#voile)" clip-path="url(#zone)"/>`;
      }
      h += `<path d="${d}" fill="none" stroke="${k ? 'rgba(255,255,255,.55)' : '#4C83FF'}" stroke-width="${k ? 1.8 : 2.6}" ${cb.pointille ? 'stroke-dasharray="5 6"' : ''} stroke-linecap="round" stroke-linejoin="round" clip-path="url(#zone)"/>`;
      if (cb.nom) {
        const xn = R.x0 + (R.x1 - R.x0) * (cb.nomEn ?? .96), yn = cb.f(xn, c.p);
        if (Number.isFinite(yn)) h += `<text x="${R.X(xn)}" y="${borne(R.Y(yn) + (cb.nomDessous ? 20 : -10), T + 12, H - B - 6)}" text-anchor="end" style="fill:${k ? '#C9D1E0' : '#4C83FF'};font-size:14px;font-weight:500">${cb.nom}</text>`;
      }
    });
    // nuages : données en points isolés (courbe de Phillips, loi d'Okun...) : [{ pts: [[x, y, 'étiquette'?], ...], nom }]
    (spec.nuages || []).forEach((n, k) => {
      for (const [x, y, e] of n.pts) h += `<circle cx="${R.X(x)}" cy="${R.Y(y)}" r="${k ? 3.5 : 4.5}" fill="${k ? 'none' : '#4C83FF'}" stroke="${k ? '#C9D1E0' : '#4C83FF'}" stroke-width="1.5" clip-path="url(#zone)"/>${e ? `<text x="${R.X(x) + 7}" y="${R.Y(y) - 7}" style="fill:#C9D1E0;font-size:12px">${e}</text>` : ''}`;
      if (n.nom) h += `<text x="${W - D - 4}" y="${T + 14 + 18 * k}" text-anchor="end" style="fill:${k ? '#C9D1E0' : '#4C83FF'};font-size:14px;font-weight:500">${n.nom}</text>`;
    });
    for (const r of reperesDe(spec, c.p)) h += `<circle cx="${R.X(r.x)}" cy="${R.Y(r.y)}" r="4.5" fill="#fff"/>${r.nom ? `<text x="${R.X(r.x) + 9}" y="${R.Y(r.y) + (r.dessus ? -9 : 18)}" style="fill:#F4F6FA;font-size:13.5px">${r.nom}</text>` : ''}`;
    let donnees = { p: c.p };
    if (spec.point) {
      const f = spec.courbes[spec.point.courbe || 0].f, y = f(px, c.p), e = (R.x1 - R.x0) * 1e-4, pente = (f(px + e, c.p) - f(px - e, c.p)) / (2 * e);
      if (Number.isFinite(y)) {
        if (spec.point.tangente && Number.isFinite(pente)) h += `<line x1="${R.X(R.x0)}" y1="${R.Y(y + pente * (R.x0 - px))}" x2="${R.X(R.x1)}" y2="${R.Y(y + pente * (R.x1 - px))}" stroke="#fff" stroke-width="1.4" clip-path="url(#zone)"/>`;
        const yc = borne(R.Y(y), T, H - B);
        h += `<line x1="${R.X(px)}" x2="${R.X(px)}" y1="${R.Y(borne(0, R.y0, R.y1))}" y2="${yc}" ${tirets}/><line x1="${G}" x2="${R.X(px)}" y1="${yc}" y2="${yc}" ${tirets}/>`;
        h += pointMobile(R.X(px), yc) + R.etiquettes(px, y);
      }
      donnees = { x: px, y, pente, p: c.p };
    }
    c.svg.innerHTML = h; c.lecture.innerHTML = lire(spec, donnees);
  };
  if (spec.point) suivre(c.svg, ev => {
    let x = borne(R.versX(ev, c.svg), spec.point.min ?? R.x0, spec.point.max ?? R.x1);
    if (spec.point.pas) x = Math.round(x / spec.point.pas) * spec.point.pas;
    px = x; dessiner();
  });
  c.zone.addEventListener('change', dessiner); dessiner();
}

// Les termes d'une suite : un point par rang, on choisit le rang en glissant.
function suite(el, spec) {
  const [n0, n1] = spec.n, c = cadre(el, spec, true), R = repere({ ...spec, x: [n0 - .5, n1 + .5] });
  let n = spec.choisi ?? n0;
  const dessiner = () => {
    let h = R.fond;
    const lim = spec.limite?.(c.p);
    if (Number.isFinite(lim)) h += `<line x1="${G}" x2="${W - D}" y1="${R.Y(lim)}" y2="${R.Y(lim)}" stroke="#fff" stroke-width="1.2" stroke-dasharray="5 6" clip-path="url(#zone)"/>`;
    for (let k = n0; k <= n1; k++) {
      const u = spec.u(k, c.p); if (!Number.isFinite(u)) continue;
      h += `<g clip-path="url(#zone)"><line x1="${R.X(k)}" x2="${R.X(k)}" y1="${R.Y(borne(0, R.y0, R.y1))}" y2="${R.Y(u)}" stroke="rgba(76,131,255,.45)" stroke-width="2"/>${k === n ? '' : `<circle cx="${R.X(k)}" cy="${R.Y(u)}" r="4.5" fill="#4C83FF"/>`}</g>`;
    }
    const u = spec.u(n, c.p), yc = borne(R.Y(u), T, H - B);
    h += `<line x1="${G}" x2="${R.X(n)}" y1="${yc}" y2="${yc}" ${tirets}/>` + pointMobile(R.X(n), yc) + R.etiquettes(n, u, 0);
    c.svg.innerHTML = h; c.lecture.innerHTML = lire(spec, { n, u, p: c.p });
  };
  suivre(c.svg, ev => { n = borne(Math.round(R.versX(ev, c.svg)), n0, n1); dessiner(); });
  c.zone.addEventListener('change', dessiner); dessiner();
}

// Fonction de deux variables vue de dessus : bandes de couleur = courbes de niveau.
function niveaux(el, spec) {
  const c = cadre(el, spec, true), R = repere(spec), toile = document.createElement('canvas');
  const lw = 300, lh = Math.round(lw * (H - B - T) / (W - G - D)), nb = spec.bandes || 14;
  toile.width = lw; toile.height = lh;
  toile.style.cssText = `left:${G / W * 100}%;top:${T / H * 100}%;width:${(W - G - D) / W * 100}%;height:${(H - B - T) / H * 100}%`;
  c.plan.prepend(toile); c.svg.style.position = 'relative';
  let px = spec.point?.x ?? (R.x0 + R.x1) / 2, py = spec.point?.y ?? (R.y0 + R.y1) / 2;
  const peindre = () => {
    const z = new Float64Array(lw * lh); let min = Infinity, max = -Infinity;
    for (let j = 0; j < lh; j++) for (let i = 0; i < lw; i++) {
      const v = spec.f(R.x0 + (R.x1 - R.x0) * (i + .5) / lw, R.y1 - (R.y1 - R.y0) * (j + .5) / lh, c.p);
      z[j * lw + i] = v; if (Number.isFinite(v)) { if (v < min) min = v; if (v > max) max = v; }
    }
    if (spec.z) [min, max] = spec.z;
    const ctx = toile.getContext('2d'), img = ctx.createImageData(lw, lh), bande = v => Math.floor(borne((v - min) / (max - min || 1), 0, .9999) * nb);
    for (let j = 0; j < lh; j++) for (let i = 0; i < lw; i++) {
      const k = j * lw + i, v = z[k], o = k * 4;
      if (!Number.isFinite(v)) { img.data[o + 3] = 0; continue; }
      const b = bande(v), t = b / (nb - 1), bord = (i + 1 < lw && bande(z[k + 1]) !== b) || (j + 1 < lh && bande(z[k + lw]) !== b);
      // bleu nuit -> cobalt -> bleu clair ; un liseré plus clair marque chaque courbe de niveau
      const [r, g, bl] = t < .7 ? [6 + 30 * t / .7, 14 + 75 * t / .7, 40 + 205 * t / .7] : [36 + 110 * (t - .7) / .3, 89 + 90 * (t - .7) / .3, 245 + 10 * (t - .7) / .3];
      img.data[o] = bord ? r + 70 : r; img.data[o + 1] = bord ? g + 70 : g; img.data[o + 2] = bord ? Math.min(255, bl + 40) : bl; img.data[o + 3] = 255;
    }
    ctx.putImageData(img, 0, 0);
  };
  const dessiner = () => {
    let h = R.fond;
    if (spec.contrainte) {
      let d = '', leve = true;
      for (let i = 0; i <= 200; i++) { const x = R.x0 + (R.x1 - R.x0) * i / 200, y = spec.contrainte(x, c.p); if (!Number.isFinite(y)) { leve = true; continue; } d += `${leve ? 'M' : 'L'}${R.X(x).toFixed(1)} ${R.Y(y).toFixed(1)}`; leve = false; }
      h += `<path d="${d}" fill="none" stroke="#fff" stroke-width="2.2" clip-path="url(#zone)"/>`;
      py = spec.contrainte(px, c.p);
    }
    for (const r of reperesDe(spec, c.p)) h += `<circle cx="${R.X(r.x)}" cy="${R.Y(r.y)}" r="4.5" fill="none" stroke="#fff" stroke-width="1.6"/>${r.nom ? `<text x="${R.X(r.x) + 9}" y="${R.Y(r.y) - 8}" style="fill:#fff;font-size:13.5px">${r.nom}</text>` : ''}`;
    const z = spec.f(px, py, c.p);
    h += pointMobile(R.X(px), borne(R.Y(py), T, H - B)) + R.etiquettes(px, py);
    c.svg.innerHTML = h; c.lecture.innerHTML = lire(spec, { x: px, y: py, z, p: c.p });
  };
  suivre(c.svg, ev => { px = borne(R.versX(ev, c.svg), R.x0, R.x1); if (!spec.contrainte) py = borne(R.versY(ev, c.svg), R.y0, R.y1); dessiner(); });
  c.zone.addEventListener('change', () => { peindre(); dessiner(); }); peindre(); dessiner();
}

// Schéma pour les matières rédigées : on clique un élément pour lire son détail.
//   forme 'etapes'   : une suite d'étapes numérotées          items: [{ nom, detail }]
//   forme 'pyramide' : des niveaux empilés, le sommet d'abord  items: [{ nom, detail }]
//   forme 'matrice'  : quatre cases (haut gauche, haut droite, bas gauche, bas droite), axes: ['horizontal', 'vertical']
//   forme 'colonnes' : deux ou trois colonnes à comparer       items: [{ nom, points: ['…'] }]
function schema(el, spec) {
  const forme = spec.forme || 'etapes';
  let choisi = spec.choisi ?? 0;
  const dessiner = () => {
    const it = spec.items;
    let h = '';
    if (forme === 'colonnes') h = `<div class="sch-colonnes">${it.map(x => `<div><b>${fmt(x.nom)}</b><ul>${(x.points || []).map(p => `<li>${fmt(p)}</li>`).join('')}</ul></div>`).join('')}</div>`;
    else {
      const bouton = (x, k, plus = '') => `<button class="sch-item${k === choisi ? ' actif' : ''}" data-k="${k}" ${plus}>${forme === 'etapes' ? `<i>${k + 1}</i>` : ''}<span>${fmt(x.nom)}</span></button>`;
      if (forme === 'matrice') h = `<div class="sch-matrice"><span class="axe-v">${fmt(spec.axes?.[1] || '')}</span><div class="grille">${it.map((x, k) => bouton(x, k)).join('')}</div><span class="axe-h">${fmt(spec.axes?.[0] || '')}</span></div>`;
      else if (forme === 'pyramide') h = `<div class="sch-pyramide">${it.map((x, k) => bouton(x, k, `style="width:${Math.round(42 + 58 * (k + 1) / it.length)}%"`)).join('')}</div>`;
      else h = `<div class="sch-etapes">${it.map((x, k) => bouton(x, k)).join('')}</div>`;
      h += `<div class="lecture"><b>${fmt(it[choisi].nom)}</b><small>${fmt(it[choisi].detail || '')}</small></div>`;
    }
    el.innerHTML = `<div class="cadre schema">${spec.titre ? `<p class="sch-titre">${fmt(spec.titre)}</p>` : ''}${h}</div>`;
    el.querySelectorAll('.sch-item').forEach(b => b.onclick = () => { choisi = +b.dataset.k; dessiner(); });
  };
  dessiner();
}

const TYPES = { courbe, suite, niveaux, schema };
export function monterVisuel(el, spec) { (TYPES[spec.type] || courbe)(el, spec); }
export const typesVisuels = Object.keys(TYPES);
