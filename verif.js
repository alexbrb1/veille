// Contrôle du contenu. Dans un terminal : node verif.js        (tout)
//                                          node verif.js optim  (un seul chapitre de maths)
// Dans la console du site : await (await import('./verif.js')).verifier(katex)  -> vérifie aussi les formules.

const TYPES = ['courbe', 'suite', 'niveaux', 'schema'];
const FORMES = ['etapes', 'pyramide', 'matrice', 'colonnes'];

export async function verifier(katex, seul) {
  // seul : 'optim' (chapitre de maths) ou 'vente/prospection' (matière/chapitre)
  const chemin = seul && (seul.includes('/') ? seul : 'maths/' + seul);
  const matieres = seul ? [{ id: chemin.split('/')[0], chapitres: [(await import(`./contenu/${chemin}.js`)).default] }] : (await import('./contenu/index.js')).matieres;
  const erreurs = [];
  let nbNotions = 0, nbQuestions = 0, nbEtapes = 0;
  const texte = (s, ou) => {
    if (typeof s !== 'string') return erreurs.push(`${ou} : texte attendu, reçu ${typeof s}`);
    if (/NaN|undefined|Infinity|\[object/.test(s)) erreurs.push(`${ou} : valeur invalide dans « ${s.slice(0, 70)} »`);
    if ((s.match(/\$/g) || []).length % 2) erreurs.push(`${ou} : nombre impair de $ dans « ${s.slice(0, 70)} »`);
    for (const [, bloc, ligne] of s.matchAll(/\$\$([\s\S]+?)\$\$|\$([^$]+?)\$/g)) formule(bloc ?? ligne, ou);
  };
  const formule = (t, ou) => {
    let n = 0;
    for (const c of t.replace(/\\[{}]/g, '')) { if (c === '{') n++; if (c === '}') n--; if (n < 0) break; }
    if (n !== 0) erreurs.push(`${ou} : accolades mal fermées dans « ${t.slice(0, 70)} »`);
    if (katex) try { katex.renderToString(t, { throwOnError: true }); } catch (e) { erreurs.push(`${ou} : formule refusée « ${t.slice(0, 70)} » (${e.message.slice(0, 80)})`); }
  };
  const qcm = (q, ou, nbChoix) => {
    texte(q.enonce, ou + ' énoncé');
    if (!Array.isArray(q.choix) || (nbChoix && ![].concat(nbChoix).includes(q.choix.length))) return erreurs.push(`${ou} : ${[].concat(nbChoix).join(' ou ')} choix attendus`);
    q.choix.forEach((c, i) => texte(c, `${ou} choix ${i}`));
    if (new Set(q.choix).size !== q.choix.length) erreurs.push(`${ou} : deux choix identiques (${q.choix.join(' | ')})`);
    if (!Number.isInteger(q.bonne) || q.bonne < 0 || q.bonne >= q.choix.length) erreurs.push(`${ou} : « bonne » invalide`);
    if (!Array.isArray(q.pourquoi) || q.pourquoi.length !== q.choix.length) erreurs.push(`${ou} : il faut un « pourquoi » par choix`);
    else q.pourquoi.forEach((p, i) => texte(p, `${ou} pourquoi ${i}`));
    (q.correction || []).forEach(([t, calc], i) => { texte(t, `${ou} correction ${i}`); if (calc) formule(calc, `${ou} correction ${i}`); if (calc) texte('$' + calc + '$', `${ou} correction ${i}`); });
  };
  const visuel = (v, ou) => {
    if (!TYPES.includes(v.type)) return erreurs.push(`${ou} : type de visuel inconnu « ${v.type} »`);
    if (v.type === 'schema') {
      const forme = v.forme || 'etapes';
      if (!FORMES.includes(forme)) erreurs.push(`${ou} : forme de schéma inconnue « ${forme} »`);
      if (!Array.isArray(v.items) || v.items.length < 2) return erreurs.push(`${ou} : un schéma a besoin d'au moins 2 éléments`);
      if (forme === 'matrice' && v.items.length !== 4) erreurs.push(`${ou} : une matrice a exactement 4 cases`);
      if (forme === 'matrice' && (!Array.isArray(v.axes) || v.axes.length !== 2)) erreurs.push(`${ou} : une matrice a besoin de ses deux axes`);
      v.items.forEach((x, i) => {
        texte(x.nom, `${ou} élément ${i}`);
        if (forme === 'colonnes') { if (!Array.isArray(x.points) || !x.points.length) erreurs.push(`${ou} colonne ${i} : « points » manquant`); else x.points.forEach(p => texte(p, `${ou} colonne ${i}`)); }
        else texte(x.detail, `${ou} détail ${i}`);
      });
      if (v.titre) texte(v.titre, ou + ' titre');
      return;
    }
    try {
      const p = Object.fromEntries((v.params || []).map(q => [q.id, q.val]));
      (v.params || []).forEach(q => { for (const k of ['id', 'nom', 'min', 'max', 'pas', 'val']) if (q[k] === undefined) erreurs.push(`${ou} : réglage sans « ${k} »`); });
      if (!Array.isArray(v.y) || v.y.length !== 2) erreurs.push(`${ou} : fenêtre y manquante`);
      if (v.type === 'courbe') {
        if (!Array.isArray(v.x)) erreurs.push(`${ou} : fenêtre x manquante`);
        if (v.etiX) texte(v.etiX(v.x[0]), ou + ' graduation');
        if (!(v.courbes?.length || v.nuages?.length)) erreurs.push(`${ou} : ni courbe ni nuage de points`);
        (v.nuages || []).forEach((n, k) => { if (!Array.isArray(n.pts) || !n.pts.length || n.pts.some(q => !Number.isFinite(q[0]) || !Number.isFinite(q[1]))) erreurs.push(`${ou} : nuage ${k} invalide ([[x, y], ...])`); });
        const finis = (v.courbes || []).map(c => [0, .25, .5, .75, 1].map(t => c.f(v.x[0] + (v.x[1] - v.x[0]) * t, p)).filter(Number.isFinite).length);
        if (finis.some(n => !n)) erreurs.push(`${ou} : une courbe n'a aucune valeur dans la fenêtre`);
        if (v.point) { const x = v.point.x, f = v.courbes[v.point.courbe || 0].f, y = f(x, p); if (!Number.isFinite(y)) erreurs.push(`${ou} : le point de départ est hors de la courbe`); if (v.lecture) texte(v.lecture({ x, y, pente: 1, p }), ou + ' lecture'); }
        else if (v.lecture) texte(v.lecture({ p }), ou + ' lecture');
      }
      if (v.type === 'suite') { const n = v.choisi ?? v.n[0], u = v.u(n, p); if (!Number.isFinite(u)) erreurs.push(`${ou} : terme de départ non fini`); if (v.lecture) texte(v.lecture({ n, u, p }), ou + ' lecture'); }
      if (v.type === 'niveaux') { const x = v.point?.x ?? 0, y = v.contrainte ? v.contrainte(x, p) : v.point?.y ?? 0, z = v.f(x, y, p); if (!Number.isFinite(z)) erreurs.push(`${ou} : valeur de départ non finie`); if (v.lecture) texte(v.lecture({ x, y, z, p }), ou + ' lecture'); }
      const reperes = typeof v.reperes === 'function' ? v.reperes(p) : v.reperes || [];
      reperes.forEach(r => { if (!Number.isFinite(r.x) || !Number.isFinite(r.y)) erreurs.push(`${ou} : repère sans coordonnées`); });
    } catch (e) { erreurs.push(`${ou} : le visuel plante (${e.message})`); }
  };

  for (const m of matieres) for (const c of m.chapitres) {
    const ou = `${m.id}/${c.id}`;
    for (const k of ['id', 'nom', 'quoi']) if (typeof c[k] !== 'string') erreurs.push(`${ou} : « ${k} » manquant`);
    const ids = new Set();
    for (const n of c.notions) {
      const on = `${ou}/${n.id}`; nbNotions++;
      if (ids.has(n.id)) erreurs.push(`${on} : identifiant de notion en double`); ids.add(n.id);
      if (!n.nom) erreurs.push(`${on} : nom manquant`);
      if (!n.etapes?.length) erreurs.push(`${on} : aucune étape`);
      (n.etapes || []).forEach((e, i) => {
        const oe = `${on} étape ${i + 1}`; nbEtapes++;
        texte(e.titre, oe + ' titre');
        if (!e.texte && !e.lignes && !e.question) erreurs.push(`${oe} : étape vide`);
        if (e.texte) texte(e.texte, oe);
        (e.lignes || []).forEach(([t, calc], k) => { texte(t, `${oe} ligne ${k + 1}`); if (calc) texte('$' + calc + '$', `${oe} ligne ${k + 1}`); });
        if (e.question) qcm(e.question, oe + ' question');
        if (e.visuel) visuel(e.visuel, oe + ' visuel');
      });
      if (!n.etapes?.at(-1)?.question) erreurs.push(`${on} : la dernière étape doit être une question « À toi »`);
      (n.formules || []).forEach((f, i) => { if (f.tex) texte('$' + f.tex + '$', `${on} formule ${i}`); else texte(f.titre, `${on} fiche ${i}`); texte(f.quand, `${on} formule ${i}`); });
      (n.cartes || []).forEach((k, i) => { texte(k.recto, `${on} carte ${i}`); texte(k.verso, `${on} carte ${i}`); });
    }
    const idq = new Set(), parNotion = {};
    for (const q of c.questions || []) {
      const oq = `${ou} question ${q.id}`; nbQuestions++;
      if (!q.id || idq.has(q.id)) erreurs.push(`${oq} : identifiant manquant ou en double`); idq.add(q.id);
      if (!ids.has(q.notion)) erreurs.push(`${oq} : notion inconnue « ${q.notion} »`);
      parNotion[q.notion] = (parNotion[q.notion] || 0) + 1;
      if (q.ouverte) {
        texte(q.enonce, oq + ' énoncé'); texte(q.modele, oq + ' réponse modèle');
        if (!Array.isArray(q.attendu) || q.attendu.length < 2) erreurs.push(`${oq} : une question ouverte a besoin d'au moins 2 éléments attendus`);
        else q.attendu.forEach((a, i) => texte(a, `${oq} attendu ${i}`));
        if (q.visuel) visuel(q.visuel, oq + ' visuel');
        continue;
      }
      if (q.trou) { // texte à trous : un champ par « ___ », une liste de réponses acceptées par champ
        texte(q.enonce, oq + ' énoncé');
        const n = (q.enonce.match(/___/g) || []).length;
        if (!n || !Array.isArray(q.reponses) || q.reponses.length !== n) erreurs.push(`${oq} : ${n} trou(s) « ___ » dans l'énoncé, il faut autant de listes dans « reponses »`);
        else q.reponses.forEach((r, i) => { if (!Array.isArray(r) || !r.length || r.some(x => typeof x !== 'string' || !x.trim() || x.length > 45)) erreurs.push(`${oq} trou ${i + 1} : liste de réponses acceptées invalide (textes courts)`); });
        if (q.pourquoi !== undefined) texte(q.pourquoi, oq + ' pourquoi');
        continue;
      }
      if (q.source === 'prof') { // question reprise telle quelle du QCM du prof : 2 à 5 choix, ordre conservé (sauf à 3 choix, où il peut être mélangé)
        if ((!q.fixe && q.choix?.length !== 3) || !(q.choix?.length >= 2 && q.choix.length <= 5)) erreurs.push(`${oq} : une question du prof garde son ordre (fixe: true) et a 2 à 5 choix`);
        qcm(q, oq, 0);
        continue;
      }
      if (q.gen) for (let i = 0; i < 300; i++) { const avant = erreurs.length; try { qcm(q.gen(), oq, 3); } catch (e) { erreurs.push(`${oq} : le générateur plante (${e.message})`); } if (erreurs.length > avant) break; }
      else qcm(q, oq, [3, 4]); // 4 choix : format des quiz de marché
      if (q.visuel) visuel(q.visuel, oq + ' visuel');
    }
    for (const n of c.notions) if ((parNotion[n.id] || 0) < 4) erreurs.push(`${ou}/${n.id} : seulement ${parNotion[n.id] || 0} question(s), il en faut au moins 4`);
  }
  return { erreurs, bilan: `${nbNotions} notions, ${nbEtapes} étapes de leçon, ${nbQuestions} questions` };
}

if (typeof process !== 'undefined' && process.argv?.[1]?.endsWith('verif.js')) {
  const { proche } = await import('./outils.js');
  for (const [a, b, v] of [['Les Bénéfices', 'bénéfice', true], ['extrinseque', 'extrinsèque', true], ['explicite', 'implicite', false], ['B2C', 'B2B', false], ['mise en oeuvre', 'mise en œuvre', true], ['', 'push', false]])
    if (proche(a, b) !== v) { console.log(`proche(« ${a} », « ${b} ») devrait valoir ${v}`); process.exit(1); }
  const { erreurs, bilan } = await verifier(null, process.argv[2]);
  console.log(bilan);
  erreurs.forEach(e => console.log('  ✗ ' + e));
  console.log(erreurs.length ? `${erreurs.length} problème(s).` : 'Contenu valide (formules non vérifiées hors navigateur).');
  process.exit(erreurs.length ? 1 : 0);
}
