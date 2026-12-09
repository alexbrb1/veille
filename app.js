// Veille : moteur du site. Le contenu vit dans contenu/, les graphiques dans visuels.js.
import { matieres } from './contenu/index.js';
import { figureChapitre, monterVisuel } from './visuels.js';
import { fmt, melanger, proche } from './outils.js';

// Chapitre marqué horsEpreuve : il reste lisible, signalé en rouge, mais ne donne plus aucune question ni carte
// et ne compte pas dans l'avancement (le contenu reste dans son fichier : retirer le drapeau suffit à le rétablir).
for (const m of matieres) for (const c of m.chapitres) if (c.horsEpreuve) { c.questions = []; for (const n of c.notions) { n.cartes = []; for (const e of n.etapes) delete e.question; } }
const HORS = '<span class="hors">Hors épreuve : ne tombera pas</span>';

const $ = (s, r = document) => r.querySelector(s);
const app = $('#app');
const CODE = '69EM'; // simple filtre entre amis, pas une protection : il est lisible dans ce fichier
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const pluriel = (n, mot) => `${n} ${mot}${n > 1 ? 's' : ''}`;
const memo = () => M.memo || 'Formulaire'; // nom du panneau F : « Formulaire » en maths, « Mémo » ailleurs

/* ---------- Sauvegarde : dans le navigateur (une entrée par profil), et en ligne si BASE est renseignée ---------- */
const BASE = 'https://qmhcyoobkywvkgwnlhmf.supabase.co/functions/v1/veille'; // adresse de la fonction de sauvegarde (supabase/functions/veille) ; vide : tout reste sur l'appareil
const lireJSON = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
let profils = lireJSON('veille.profils', []);
const codes = lireJSON('veille.codes', {}); // code personnel de chaque profil, gardé sur cet appareil
let P = null; // profil actif
let M = matieres[0]; // matière affichée
const vide = () => ({ notions: {}, erreurs: [], cartes: {}, histo: [], acquisLe: {} });
const poser = () => localStorage.setItem('veille.p.' + P.nom, JSON.stringify(P));
function sauver() { P.maj = Date.now(); poser(); clearTimeout(sauver.t); sauver.t = setTimeout(envoyer, 1500); }
function charger(nom) { P = { ...vide(), ...lireJSON('veille.p.' + nom, {}), nom }; }

async function nuage(corps) { // rend toujours { etat, ... }
  const r = await fetch(BASE, { method: 'POST', signal: AbortSignal.timeout(8000), headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(corps) });
  if (!r.ok) throw new Error('reseau');
  return r.json();
}
// ponytail: le dernier enregistrement gagne, profil entier. Fusionner notion par notion si deux appareils servent vraiment en même temps.
let horsLigne = false;
async function envoyer() {
  if (!BASE || !P || !codes[P.nom]) return;
  let etat = 'reseau';
  try { etat = (await nuage({ action: 'ecrire', nom: P.nom, code: codes[P.nom], donnees: P, acces: CODE })).etat; } catch { /* pas de réseau */ }
  if (etat !== 'ok' && !horsLigne) bulle(etat === 'reseau' ? 'Hors ligne : ta progression reste sur cet appareil, elle sera envoyée dès que possible.'
    : 'Sauvegarde en ligne refusée : ta progression reste sur cet appareil. Reviens à ton profil pour vérifier ton code.');
  horsLigne = etat !== 'ok';
}
// Prend la version en ligne si elle est plus récente (vrai dans ce cas), sinon envoie celle de l'appareil.
async function accorder() {
  if (!BASE || !P || !codes[P.nom]) return false;
  try {
    const { etat, donnees: d } = await nuage({ action: 'lire', nom: P.nom, code: codes[P.nom] });
    if (etat !== 'ok' && etat !== 'absent') return false; // code refusé : on n'écrase rien
    if ((d?.maj || 0) > (P.maj || 0)) { P = { ...vide(), ...d, nom: P.nom }; poser(); return true; }
    if ((P.maj || 0) > (d?.maj || 0)) envoyer();
  } catch { /* hors ligne : on garde la version de l'appareil */ }
  return false;
}
document.addEventListener('visibilitychange', async () => { if (!document.hidden && await accorder() && ecran === 'accueil') ecranAccueil(); });

/* ---------- Maîtrise ---------- */
const cleN = (c, n) => `${M.id}/${c.id}/${n.id}`;
const cleQ = (c, q) => `${M.id}/${c.id}/${q.id}`;
// 0 : pas vue. 0,5 : vue ou fragile. 1 : acquise = les trois dernières réponses sont justes.
function niveau(c, n) {
  const d = P.notions[cleN(c, n)];
  if (!d) return 0;
  const rep = d.rep || [];
  return rep.length >= 3 && rep.slice(-3).every(Boolean) ? 1 : .5;
}
const acquises = c => c.notions.filter(n => niveau(c, n) === 1).length;
const maitrise = c => c.notions.length ? c.notions.reduce((s, n) => s + niveau(c, n), 0) / c.notions.length : 0;
function noter(c, notionId, ok) {
  const n = c.notions.find(x => x.id === notionId);
  if (!n) return;
  const k = cleN(c, n), d = P.notions[k] ??= { rep: [] }, avant = niveau(c, n);
  d.rep = [...(d.rep || []), ok ? 1 : 0].slice(-6);
  P.histo = [...P.histo, { t: Date.now(), ok: ok ? 1 : 0 }].slice(-60);
  if (niveau(c, n) === 1) { if (avant < 1) P.acquisLe[k] = Date.now(); } else delete P.acquisLe[k];
  sauver();
}
const jours = () => Math.max(0, Math.ceil((new Date(M.examen) - new Date()) / 864e5));
const aFaire = () => M.chapitres.find(c => !c.horsEpreuve && c.notions.length && acquises(c) < c.notions.length);

// Le message d'élan : où tu en es par rapport au temps qu'il reste, d'après tes réponses.
function elan() {
  const chap = M.chapitres.filter(c => !c.horsEpreuve && c.notions.length);
  const total = chap.reduce((s, c) => s + c.notions.length, 0), ok = chap.reduce((s, c) => s + acquises(c), 0);
  if (!total) return 'Les cours de cette matière ne sont pas encore en ligne.';
  const suivant = aFaire(), j = jours(), reste = total - ok, parJour = Math.ceil(reste / Math.max(1, j));
  if (!suivant) return `Tout est acquis, ${esc(P.nom)}. Entretiens ton niveau avec un QCM mélangé et tes cartes.`;
  if (!P.histo.length) return `Bienvenue, ${esc(P.nom)}. Il y a ${pluriel(total, "notion")} à acquérir en ${pluriel(j, 'jour')}, soit environ ${parJour} par jour. Commence par <b>${suivant.nom}</b>.`;
  const rythme = reste / Math.max(1, j), etat = rythme <= 2 ? 'Tu es en avance' : rythme <= 4 ? 'Tu es dans le rythme' : 'Tu es en retard';
  const rec = P.histo.slice(-12), taux = rec.reduce((s, h) => s + h.ok, 0) / rec.length, pct = Math.round(taux * 100);
  const auj = Object.values(P.acquisLe).filter(t => new Date(t).toDateString() === new Date().toDateString()).length;
  let suite = ` Prochaine étape : <b>${suivant.nom}</b>.`;
  if (rec.length >= 6 && taux < .5) suite = ` Tes dernières réponses sont justes à ${pct} % : reprends la leçon de <b>${suivant.nom}</b> avant de refaire des questions.`;
  else if (rec.length >= 6 && taux >= .8) suite = ` Tes dernières réponses sont justes à ${pct} %, continue comme ça avec <b>${suivant.nom}</b>.`;
  return `${etat} : ${pluriel(ok, 'notion')} sur ${total}, il en reste ${reste} pour ${pluriel(j, 'jour')}, soit ${parJour} par jour.${auj ? ` ${auj} de plus aujourd'hui.` : ''}${suite}`;
}

/* ---------- Petites choses communes ---------- */
function bulle(msg) {
  const b = $('#bulle'); b.textContent = msg; b.hidden = false;
  clearTimeout(bulle.t); bulle.t = setTimeout(() => b.hidden = true, 2800);
}
let ecran = 'profils';
function afficher(nom, html) { ecran = nom; $('#formulaire').hidden = true; app.innerHTML = html; scrollTo(0, 0); }
const chapitre = id => M.chapitres.find(c => c.id === id);
const optionsHTML = choix => `<div class="choix">${choix.map((c, i) => `<button class="option" data-rep="${i}"><span class="lettre">${'ABCDE'[i]}</span><span>${fmt(c)}</span></button>`).join('')}</div>`;
function marquer(racine, bonne, choisie) {
  racine.querySelectorAll('.option').forEach((b, k) => { b.disabled = true; if (k === bonne) b.classList.add('juste'); else if (k === choisie) b.classList.add('faux'); });
}
const pasAPas = lignes => lignes?.length ? `<ol class="pas-a-pas">${lignes.map(([t, calc]) => `<li><span>${fmt(t)}${calc ? `<span class="calcul">${fmt('$' + calc + '$')}</span>` : ''}</span></li>`).join('')}</ol>` : '';

/* ---------- Profils ---------- */
function ecranProfils() {
  afficher('profils', `<section class="ecran profils">
    <div class="marque">Veille</div>
    <h1 class="fin">Qui révise ?</h1>
    <div id="liste-profils"></div>
    <button class="profil ajout" id="ouvrir-ajout"><span class="rond">+</span>Ajouter un profil</button>
    <form id="nouveau" hidden>
      <label>Ton prénom<input id="prenom" autocomplete="off" maxlength="20" required></label>
      ${BASE ? `<label>Ton code personnel<input id="perso" autocomplete="off" maxlength="30" required></label>
      <p class="aide-code">Il te sert à retrouver ta progression sur un autre appareil. Invente-le pour ce site, ne reprends pas un vrai mot de passe.</p>` : ''}
      <label>Code d'accès${BASE ? ' (pour un nouveau profil)' : ''}<input id="code" autocomplete="off" autocapitalize="characters" maxlength="8" ${BASE ? '' : 'required'}></label>
      <p id="erreur-code" role="alert" hidden></p>
      <div><button class="bouton plein">${BASE ? 'Entrer' : 'Créer mon profil'}</button></div>
    </form></section>`);
  const liste = $('#liste-profils'), form = $('#nouveau'), err = $('#erreur-code');
  const refuser = msg => { err.textContent = msg; err.hidden = false; };
  profils.forEach(nom => {
    const b = document.createElement('button'), r = document.createElement('span');
    b.className = 'profil'; r.className = 'rond'; r.textContent = nom[0].toUpperCase();
    b.append(r, nom); liste.append(b);
    b.onclick = async () => {
      if (BASE && !codes[nom]) { // profil créé avant la sauvegarde en ligne : il lui faut un code
        form.hidden = false; $('#prenom').value = nom; $('#perso').focus();
        return refuser('Choisis un code personnel pour retrouver ce profil sur tes autres appareils.');
      }
      charger(nom); await accorder(); ecranAccueil(true);
    };
  });
  $('#ouvrir-ajout').onclick = () => { form.hidden = false; $('#prenom').focus(); };
  if (!profils.length) form.hidden = false;
  form.onsubmit = async e => {
    e.preventDefault();
    const saisi = $('#prenom').value.trim(), perso = $('#perso')?.value.trim();
    const local = profils.find(p => p.toLowerCase() === saisi.toLowerCase()), nom = local || saisi;
    if (!nom) return refuser('Écris ton prénom.');
    if (local && (!BASE || codes[local])) return refuser('Ce prénom est déjà sur cet appareil. Ajoute une initiale.');
    let enLigne = null; // la progression déjà enregistrée en ligne sous ce prénom, s'il y en a une
    if (BASE) {
      if (perso.length < 6) return refuser("Choisis un code personnel d'au moins 6 caractères.");
      let r;
      try { r = await nuage({ action: 'lire', nom, code: perso }); } catch { return refuser('Connexion impossible. Réessaie dans un instant.'); }
      if (r.etat === 'bloque') return refuser("Trop d'essais sur ce prénom. Réessaie dans un quart d'heure.");
      if (r.etat === 'code') return refuser("Ce prénom existe déjà avec un autre code personnel. Vérifie ton code, ou ajoute une initiale si ce n'est pas toi.");
      enLigne = r.donnees;
    }
    if (!enLigne && $('#code').value.trim().toUpperCase() !== CODE) {
      $('#code').select();
      return refuser(BASE ? "Pour créer un profil, il faut le code d'accès. Demande-le à la personne qui t'a donné le site." : "Ce code n'est pas le bon. Demande-le à la personne qui t'a donné le site.");
    }
    charger(nom);
    if ((enLigne?.maj || 0) >= (P.maj || 0)) P = { ...vide(), ...enLigne, nom };
    if (!local) { profils.push(nom); localStorage.setItem('veille.profils', JSON.stringify(profils)); }
    if (BASE) { codes[nom] = perso; localStorage.setItem('veille.codes', JSON.stringify(codes)); }
    sauver(); ecranAccueil(true);
  };
}

/* ---------- Accueil : un volet par chapitre ---------- */
let ouvert = null, dejaEntre = false;
function ecranAccueil(arrivee) {
  const chap = M.chapitres, etats = { 1: 'acquis', .5: 'fragile', 0: '' };
  if (!chapitre(ouvert)) ouvert = (aFaire() || chap[0])?.id;
  const erreurs = P.erreurs.filter(k => k.startsWith(M.id + '/')).length, dues = cartesDues().length, j = jours();
  const nbProf = chap.reduce((s, c) => s + (c.questions || []).filter(q => q.source === 'prof').length, 0);
  afficher('accueil', `<section class="ecran accueil">
    <div class="haut">
      <div class="marque">Veille</div>
      <nav class="matieres" aria-label="Matières">${matieres.map(m => `<button class="matiere" data-matiere="${m.id}" ${m === M ? 'aria-current="page"' : ''}>${m.nom}<small>${m.quand}</small></button>`).join('')}</nav>
      <div class="echeance"><b>Partiel dans ${pluriel(j, 'jour')}</b>${M.regles}</div>
      <button class="qui" data-vers="profils" title="Changer de profil">${esc(P.nom[0].toUpperCase())}</button>
    </div>
    <div class="volets${arrivee && !dejaEntre ? ' entree' : ''}">${chap.map((c, i) => {
      const num = String(i + 1).padStart(2, '0'), m = maitrise(c), cible = c.notions.find(n => niveau(c, n) < 1) || c.notions[0];
      const etat = c.notions.length ? `${acquises(c)} sur ${c.notions.length}` : 'à venir';
      return `<div class="volet${c.id === ouvert ? ' ouvert' : ''}" data-id="${c.id}">
        <button class="replie" data-chap="${c.id}" aria-label="${c.nom}, ${etat}"><span class="num">${num}</span>${figureChapitre(c.figure || c.id, m, i, 2.4)}<span class="nom">${c.nom}</span><span class="nb">${c.horsEpreuve ? HORS : etat}</span></button>
        <div class="deplie">
          <div><span class="num">Chapitre ${num}${c === aFaire() ? ', à travailler en premier' : ''}</span><h2 class="fin">${c.nom}</h2>${c.horsEpreuve ? `<p>${HORS}</p>` : ''}<p class="quoi">${c.quoi}</p></div>
          ${figureChapitre(c.figure || c.id, m, i, 1.15)}
          <ul class="${c.notions.length > 7 ? 'dense' : ''}">${c.notions.length ? c.notions.map(n => `<li><button data-lecon="${c.id}/${n.id}"><span class="etat ${etats[niveau(c, n)]}"></span>${n.nom}</button></li>`).join('') : `<li><p>${c.attente || "Ce chapitre n'est pas encore rédigé."}</p></li>`}</ul>
          <div class="actions">${c.notions.length ? `<button class="bouton plein" data-lecon="${c.id}/${cible.id}">${m ? 'Reprendre la leçon' : 'Commencer la leçon'}</button>
            <button class="bouton" data-qcm="${c.id}" ${c.questions?.length ? '' : 'disabled'}>10 questions</button>` : ''}</div>
        </div></div>`;
    }).join('')}</div>
    <div class="bas">
      <p class="elan">${elan()}</p>
      <div class="touches">
        <span><kbd>←</kbd><kbd>→</kbd>Chapitres</span>
        <button data-touche="f"><kbd>F</kbd>${memo()}</button>
        <button data-touche="e"><kbd>E</kbd>Mes erreurs, ${erreurs}</button>
        <button data-touche="c"><kbd>C</kbd>Cartes à revoir, ${dues}</button>
        <button data-touche="m"><kbd>M</kbd>QCM mélangé</button>
        ${nbProf ? `<button data-touche="p"><kbd>P</kbd>QCM ${M.prof || 'de ta prof'}, ${nbProf}</button>` : ''}
      </div>
    </div></section>`);
  if (arrivee) dejaEntre = true;
  $('.volet.ouvert')?.scrollIntoView({ inline: 'center', block: 'nearest' });
}
function ouvrir(id) {
  ouvert = id;
  document.querySelectorAll('.volet').forEach(v => v.classList.toggle('ouvert', v.dataset.id === id));
  setTimeout(() => $('.volet.ouvert')?.scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'smooth' }), 320);
}
function voisin(pas) {
  const i = M.chapitres.findIndex(c => c.id === ouvert);
  ouvrir(M.chapitres[Math.min(M.chapitres.length - 1, Math.max(0, i + pas))].id);
}

/* ---------- Leçon : une idée par écran ---------- */
let L = null; // { c, n, i, revele, repondu }
function ecranLecon(c, n, i = 0) { L = { c, n, i, revele: 0, repondu: false }; rendreLecon(); }
function rendreLecon() {
  const { c, n } = L, e = n.etapes[L.i], vis = e.visuel === false ? null : e.visuel || n.visuel, dernier = L.i === n.etapes.length - 1;
  const rang = c.notions.indexOf(n);
  afficher('lecon', `<section class="ecran lecon">
    <div class="barre"><button data-vers="accueil"><kbd>Esc</kbd>Retour aux chapitres</button>
      <span>${c.horsEpreuve ? HORS + ' ' : ''}${c.nom}, notion ${rang + 1} sur ${c.notions.length} : ${n.nom}</span>
      <button data-touche="f"><kbd>F</kbd>${memo()}</button></div>
    <div class="scene${vis ? '' : ' seul'}">
      <div class="texte">${e.horsEpreuve ? `<p><span class="hors">${typeof e.horsEpreuve === 'string' ? e.horsEpreuve : 'Hors épreuve : ne tombera pas'}</span></p>` : ''}<h1 class="fin">${fmt(e.titre.replace(/ ([:;?!])/g, "\u00a0$1"))}</h1>${e.texte ? fmt(e.texte) : ''}
        ${(e.lignes || []).map(([t, calc], k) => `<div class="ligne"><span class="n">${k + 1}</span><span>${fmt(t)}${calc ? `<span class="calcul">${fmt('$' + calc + '$')}</span>` : ''}</span></div>`).join('')}
        ${e.question ? `<p class="idee">${fmt(e.question.enonce)}</p>${optionsHTML((L.ordre = melanger(e.question.choix.map((_, k) => k))).map(k => e.question.choix[k]))}` : ''}
        <div id="retour-lecon"></div></div>
      ${vis ? '<div id="visuel"></div>' : ''}
    </div>
    <div class="fil"><div class="pas">${n.etapes.map((_, k) => `<i class="${k < L.i ? 'fait' : k === L.i ? 'ici' : ''}"></i>`).join('')}</div><span id="aide-clavier"></span></div>
  </section>`);
  if (vis) monterVisuel($('#visuel'), vis);
  if (e.lignes?.length) { $('.texte .ligne').classList.add('vue'); L.revele = 1; } // la première ligne est visible d'emblée
  if (dernier) { P.notions[cleN(c, n)] ??= { rep: [] }; sauver(); if (!e.question) finLecon(); }
  aideLecon();
}
function aideLecon() {
  const e = L.n.etapes[L.i], reste = (e.lignes?.length || 0) - L.revele, dernier = L.i === L.n.etapes.length - 1;
  $('#aide-clavier').innerHTML = e.question && !L.repondu ? `${e.question.choix.map((_, k) => `<kbd>${'ABCDE'[k]}</kbd>`).join('')}pour répondre`
    : reste > 0 ? '<kbd>Espace</kbd>ligne suivante' : dernier ? '<kbd>←</kbd>revenir' : '<kbd>Espace</kbd>continuer <kbd style="margin-left:1em">←</kbd>revenir';
}
function avancerLecon() {
  const e = L.n.etapes[L.i], lignes = document.querySelectorAll('.texte .ligne');
  if (L.revele < lignes.length) { lignes[L.revele++].classList.add('vue'); return aideLecon(); }
  if (e.question && !L.repondu) return;
  if (L.i < L.n.etapes.length - 1) { L.i++; L.revele = 0; L.repondu = false; rendreLecon(); }
}
function reculerLecon() { if (L.i > 0) { L.i--; L.revele = 0; L.repondu = false; rendreLecon(); document.querySelectorAll('.texte .ligne').forEach(l => l.classList.add('vue')); L.revele = 99; aideLecon(); } }
function finLecon(html = '') {
  const { c, n } = L, suivante = c.notions[c.notions.indexOf(n) + 1];
  $('#retour-lecon').innerHTML = `${html}<div class="suite">
    ${suivante ? `<button class="bouton plein" data-lecon="${c.id}/${suivante.id}">Notion suivante : ${suivante.nom}</button>` : ''}
    <button class="bouton${suivante ? '' : ' plein'}" data-qcm="${c.id}" ${c.questions?.length ? '' : 'disabled'}>S'entraîner sur ${c.nom}</button>
    <button class="bouton" data-vers="accueil">Retour aux chapitres</button></div>`;
}
function repondreLecon(i) {
  const q = L.n.etapes[L.i].question;
  if (!q || L.repondu || i >= q.choix.length) return;
  L.repondu = true;
  const choisi = L.ordre[i], ok = choisi === q.bonne; // les choix sont affichés dans l'ordre mélangé L.ordre
  marquer($('.texte'), L.ordre.indexOf(q.bonne), i);
  noter(L.c, L.n.id, ok);
  const acquis = niveau(L.c, L.n) === 1;
  finLecon(`<div class="retour-reponse${ok ? '' : ' rate'}"><p>${fmt(q.pourquoi?.[choisi] ||(ok ? 'Bonne réponse.' : 'Ce n\'est pas la bonne réponse.'))}</p>
    <p class="gris">${acquis ? 'Notion acquise : la figure du chapitre avance.' : ok ? "C'est noté. Encore quelques bonnes réponses au QCM et la notion sera acquise." : 'La notion reste fragile : elle reviendra en priorité dans tes prochaines questions.'}</p></div>`);
  aideLecon();
}

/* ---------- QCM ---------- */
let S = null; // séance : { titre, mode, chap, liste, i, repondu, resultats }
function preparer(c, q) {
  if (q.ouverte) return { c, q, notion: q.notion, ouverte: true, enonce: q.enonce, modele: q.modele, attendu: q.attendu || [], visuel: q.visuel };
  if (q.trou) return { c, q, notion: q.notion, trou: true, enonce: q.enonce, reponses: q.reponses, pourquoi: q.pourquoi || '' };
  const b = q.gen ? q.gen() : q, ordre = q.fixe ? b.choix.map((_, i) => i) : melanger(b.choix.map((_, i) => i));
  return { c, q, notion: q.notion, enonce: b.enonce, choix: ordre.map(i => b.choix[i]), bonne: ordre.indexOf(b.bonne), pourquoi: ordre.map(i => b.pourquoi?.[i] || ''), correction: b.correction || [], visuel: b.visuel || q.visuel };
}
// Tirage pondéré : les notions pas encore acquises et les questions déjà ratées sortent plus souvent.
function composer(paires, combien) {
  const poids = ({ c, q }) => { const n = c.notions.find(x => x.id === q.notion); return (n && niveau(c, n) === 1 ? 1 : 3) + (P.erreurs.includes(cleQ(c, q)) ? 2 : 0); };
  const tas = paires.map(x => ({ x, r: Math.random() ** (1 / poids(x)) })).sort((a, b) => b.r - a.r).map(o => o.x);
  const liste = tas.slice(0, combien), variables = tas.filter(x => x.q.gen);
  for (let k = 0; liste.length < combien && variables.length; k++) liste.push(variables[k % variables.length]);
  return melanger(liste).map(({ c, q }) => preparer(c, q));
}
function ecranQCM(mode, chapId) {
  let paires, titre, combien = 10;
  if (mode === 'chapitre') { const c = chapitre(chapId); paires = c.questions.map(q => ({ c, q })); titre = c.nom; }
  if (mode === 'melange') { paires = M.chapitres.flatMap(c => (c.questions || []).map(q => ({ c, q }))); titre = 'Tous les chapitres'; combien = 20; }
  if (mode === 'erreurs') {
    paires = M.chapitres.flatMap(c => (c.questions || []).filter(q => P.erreurs.includes(cleQ(c, q))).map(q => ({ c, q })));
    titre = 'Mes erreurs'; combien = Math.min(15, paires.length);
  }
  if (mode === 'prof') { paires = M.chapitres.flatMap(c => (c.questions || []).filter(q => q.source === 'prof').map(q => ({ c, q }))).sort((a, b) => a.q.num - b.q.num); titre = 'Le QCM ' + (M.prof || 'de ta prof'); }
  if (!paires.length) return bulle(mode === 'erreurs' ? "Ton carnet d'erreurs est vide." : 'Aucune question pour le moment.');
  S = { titre, mode, chap: chapId, liste: mode === 'prof' ? paires.map(({ c, q }) => preparer(c, q)) : composer(paires, combien), i: 0, repondu: false, resultats: [] };
  rendreQuestion();
}
function rendreQuestion() {
  const q = S.liste[S.i]; S.repondu = false; S.revele = false;
  if (q.ouverte) {
    afficher('qcm', `<section class="ecran qcm">
      <div class="barre"><button data-vers="accueil"><kbd>Esc</kbd>Retour aux chapitres</button>
        <span>${M.ouvertes || 'Question ouverte : réponds par écrit, puis compare.'}</span><button data-touche="f"><kbd>F</kbd>${memo()}</button></div>
      <div class="copie"><h1>${S.titre}, question ${S.i + 1} sur ${S.liste.length}</h1>
        <p class="enonce">${fmt(q.enonce)}</p>${q.visuel ? '<div id="visuel-q"></div>' : ''}
        <textarea id="brouillon" rows="5" placeholder="Écris ta réponse comme le jour du partiel. Elle n'est pas enregistrée."></textarea>
        <div class="suite" id="voir"><button class="bouton plein" id="reveler"><kbd>Entrée</kbd>Voir la réponse attendue</button></div>
        <div id="correction"></div></div></section>`);
    $('#reveler').onclick = revelerOuverte;
    if (q.visuel) monterVisuel($('#visuel-q'), q.visuel); // question posée sur un document
    return;
  }
  if (q.trou) {
    const champ = k => `<input class="trou" aria-label="Trou ${k + 1}" autocomplete="off" autocapitalize="off" spellcheck="false">`;
    afficher('qcm', `<section class="ecran qcm">
      <div class="barre"><button data-vers="accueil"><kbd>Esc</kbd>Retour aux chapitres</button>
        <span>Texte à trous : écris le terme du cours, puis valide.</span><button data-touche="f"><kbd>F</kbd>${memo()}</button></div>
      <div class="copie"><h1>${S.titre}, question ${S.i + 1} sur ${S.liste.length}</h1>
        <p class="enonce trous">${fmt(q.enonce).split('___').map((bout, k, t) => bout + (k < t.length - 1 ? champ(k) : '')).join('')}</p>
        <div class="suite" id="voir"><button class="bouton plein" id="reveler"><kbd>Entrée</kbd>Valider</button></div>
        <div id="correction"></div></div></section>`);
    $('#reveler').onclick = validerTrous;
    document.querySelectorAll('input.trou').forEach(c => c.onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); validerTrous(); } });
    $('input.trou').focus();
    return;
  }
  afficher('qcm', `<section class="ecran qcm">
    <div class="barre"><button data-vers="accueil"><kbd>Esc</kbd>Retour aux chapitres</button>
      <span>${q.q.source === 'prof' ? `Question du QCM ${M.prof || 'de ta prof'}. ` : ''}Une seule réponse est correcte.</span><button data-touche="f"><kbd>F</kbd>${memo()}</button></div>
    <div class="copie"><h1>${S.titre}, question ${S.i + 1} sur ${S.liste.length}</h1>
      <p class="enonce">${fmt(q.enonce)}</p>${q.visuel ? '<div id="visuel-q"></div>' : ''}${optionsHTML(q.choix)}<div id="correction"></div></div></section>`);
  if (q.visuel) monterVisuel($('#visuel-q'), q.visuel); // question posée sur une courbe (lecture graphique)
}
function compter(q, ok) {
  const k = cleQ(q.c, q.q);
  S.repondu = true;
  S.resultats.push({ c: q.c, notion: q.notion, ok });
  P.erreurs = P.erreurs.filter(x => x !== k); if (!ok) P.erreurs.push(k);
  noter(q.c, q.notion, ok); sauver();
}
function repondre(i) {
  const q = S?.liste[S.i];
  if (!q?.choix || S.repondu || i >= q.choix.length) return;
  const ok = i === q.bonne, n = q.c.notions.find(x => x.id === q.notion);
  marquer($('.copie'), q.bonne, i);
  compter(q, ok);
  const dernier = S.i === S.liste.length - 1, z = $('#correction');
  z.innerHTML = `<div class="retour-reponse${ok ? '' : ' rate'}"><p>${ok ? 'Bonne réponse. ' : `Ta réponse : ${'ABCDE'[i]}. `}${fmt(q.pourquoi[i])}</p>
    ${!ok && q.pourquoi[q.bonne] ? `<p>La bonne réponse : ${'ABCDE'[q.bonne]}. ${fmt(q.pourquoi[q.bonne])}</p>` : ''}</div>
    ${pasAPas(q.correction)}
    ${ok ? '' : `<p class="gris">Cette question est rangée dans ton carnet d'erreurs. Elle reviendra${q.q.gen ? ' avec d\'autres valeurs' : ''}.</p>`}
    <div class="suite"><button class="bouton plein" id="suivante"><kbd>Entrée</kbd>${dernier ? 'Voir le bilan' : 'Question suivante'}</button>
    ${!ok && n ? `<button class="lien" data-lecon="${q.c.id}/${n.id}">Revoir la notion : ${n.nom}</button>` : ''}</div>`;
  $('#suivante').onclick = questionSuivante;
  z.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}
function revelerOuverte() {
  const q = S?.liste[S.i];
  if (!q?.ouverte || S.revele) return;
  S.revele = true; $('#voir').hidden = true; $('#brouillon').blur();
  $('#correction').innerHTML = `<div class="retour-reponse"><p>${fmt(q.modele)}</p></div>
    ${q.attendu.length ? `<p class="gris">Ce que le correcteur attend de trouver :</p><ul class="attendu">${q.attendu.map(a => `<li>${fmt(a)}</li>`).join('')}</ul>` : ''}
    <p class="gris">Compare avec ce que tu as écrit, puis sois honnête avec toi-même.</p>
    <div class="suite"><button class="bouton" data-juge="0"><kbd>←</kbd>Il m'en manquait</button><button class="bouton plein" data-juge="1"><kbd>→</kbd>J'avais l'essentiel</button></div>`;
  $('#correction').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}
function validerTrous() {
  const q = S?.liste[S.i], champs = [...document.querySelectorAll('input.trou')];
  if (!q?.trou || S.revele) return;
  if (champs.every(c => !c.value.trim())) return bulle('Écris ta réponse dans le trou, puis valide.');
  const bons = champs.map((c, k) => q.reponses[k].some(r => proche(c.value, r))
    && !champs.slice(0, k).some((d, j) => String([...q.reponses[j]].sort()) === String([...q.reponses[k]].sort()) && proche(d.value, c.value))); // trous interchangeables : pas deux fois le même mot
  const ok = bons.every(Boolean);
  S.revele = true; $('#voir').hidden = true;
  champs.forEach((c, k) => { c.disabled = true; c.classList.add(bons[k] ? 'juste' : 'faux'); });
  if (ok) compter(q, true); // une erreur attend le verdict de l'étudiant : sa réponse pouvait être un synonyme
  const n = q.c.notions.find(x => x.id === q.notion), suite = S.i === S.liste.length - 1 ? 'Voir le bilan' : 'Question suivante';
  const attendues = q.reponses.map((r, k) => `${q.reponses.length > 1 ? `<span class="gris">${k + 1}.</span> ` : ''}<b>${esc(r[0])}</b>`).join(' &nbsp; ');
  $('#correction').innerHTML = `<div class="retour-reponse${ok ? '' : ' rate'}"><p>${ok ? "C'est juste : " : 'Réponse attendue : '}${attendues}</p>${q.pourquoi ? `<p>${fmt(q.pourquoi)}</p>` : ''}</div>
    ${ok ? `<div class="suite"><button class="bouton plein" id="suivante"><kbd>Entrée</kbd>${suite}</button></div>`
      : `<p class="gris">Si ta réponse disait exactement la même chose, compte-la juste. Sinon, elle part dans ton carnet d'erreurs.</p>
        <div class="suite"><button class="bouton plein" data-juge="0"><kbd>Entrée</kbd>${suite}</button><button class="bouton" data-juge="1"><kbd>→</kbd>C'était équivalent</button>
        ${n ? `<button class="lien" data-lecon="${q.c.id}/${n.id}">Revoir la notion : ${n.nom}</button>` : ''}</div>`}`;
  if (ok) $('#suivante').onclick = questionSuivante;
  $('#correction').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}
function jugerOuverte(ok) {
  const q = S?.liste[S.i];
  if (!q || !(q.ouverte || q.trou) || !S.revele || S.repondu) return;
  compter(q, ok);
  questionSuivante();
}
function questionSuivante() { if (S.i < S.liste.length - 1) { S.i++; rendreQuestion(); } else ecranBilan(); }
function ecranBilan() {
  const bons = S.resultats.filter(r => r.ok).length, total = S.resultats.length, taux = bons / total, par = new Map();
  S.resultats.forEach(r => { const k = r.c.id + '/' + r.notion, v = par.get(k) || { c: r.c, n: r.c.notions.find(x => x.id === r.notion), ok: 0, nb: 0 }; v.nb++; v.ok += r.ok ? 1 : 0; par.set(k, v); });
  const lignes = [...par.values()].filter(v => v.n).sort((a, b) => a.ok / a.nb - b.ok / b.nb);
  const phrase = taux >= .8 ? 'Solide. Les notions ci-dessous sont classées de la plus fragile à la plus sûre.'
    : taux >= .5 ? 'Ça vient. Reprends les premières notions de la liste, ce sont elles qui te coûtent des points.'
    : "Pas encore. Repasse par les leçons des premières notions de la liste avant de recommencer : c'est plus rapide que d'enchaîner les QCM.";
  afficher('bilan', `<section class="ecran qcm">
    <div class="barre"><button data-vers="accueil"><kbd>Esc</kbd>Retour aux chapitres</button><span>${S.titre}</span><span></span></div>
    <div class="copie bilan"><h2 class="fin">${bons} sur ${total}</h2><p class="phrase">${phrase}</p>
      <table>${lignes.map(v => `<tr><td><button data-lecon="${v.c.id}/${v.n.id}">${v.n.nom}</button></td><td>${v.ok} sur ${v.nb}</td></tr>`).join('')}</table>
      <div class="suite"><button class="bouton plein" id="refaire"><kbd>Entrée</kbd>Refaire une série</button><button class="bouton" data-vers="accueil">Retour aux chapitres</button></div></div></section>`);
  $('#refaire').onclick = () => ecranQCM(S.mode, S.chap);
}

/* ---------- Cartes (flashcards à répétition espacée) ---------- */
const DELAIS = [1, 3, 6, 10]; // jours avant de revoir une carte sue, selon sa boîte
function cartesDues() {
  if (!P) return [];
  return M.chapitres.flatMap(c => c.notions.filter(n => P.notions[cleN(c, n)]).flatMap(n => (n.cartes || []).map((carte, k) => ({ c, n, carte, cle: `${cleN(c, n)}/${k}` }))))
    .filter(x => (P.cartes[x.cle]?.due ?? 0) <= Date.now());
}
let K = null; // { liste, i, retournee }
function ecranCartes() {
  const liste = melanger(cartesDues()).slice(0, 15);
  K = { liste, i: 0, retournee: false };
  rendreCarte();
}
function rendreCarte() {
  const x = K.liste[K.i];
  afficher('cartes', `<section class="ecran qcm">
    <div class="barre"><button data-vers="accueil"><kbd>Esc</kbd>Retour aux chapitres</button><span>${x ? `Carte ${K.i + 1} sur ${K.liste.length}` : 'Cartes'}</span><span></span></div>
    <div class="copie">${x ? `<h1>${x.c.nom}, ${x.n.nom}</h1>
      <button class="carte-rv" id="carte"><span>${fmt(x.carte.recto)}</span>${K.retournee ? `<span class="verso">${fmt(x.carte.verso)}</span>` : ''}</button>
      <div class="suite">${K.retournee ? `<button class="bouton" data-carte="0"><kbd>←</kbd>À revoir</button><button class="bouton plein" data-carte="1"><kbd>→</kbd>Je savais</button>` : '<span class="gris"><kbd>Espace</kbd>voir la réponse</span>'}</div>`
      : `<p class="vide">Aucune carte à revoir pour l'instant. Elles arrivent dès que tu as vu une leçon, puis reviennent de plus en plus espacées quand tu les connais.</p>
      <div class="suite"><button class="bouton plein" data-vers="accueil">Retour aux chapitres</button></div>`}</div></section>`);
  if (x) $('#carte').onclick = retourner;
}
function retourner() { if (K.liste[K.i] && !K.retournee) { K.retournee = true; rendreCarte(); } }
function jugerCarte(su) {
  const x = K.liste[K.i]; if (!x || !K.retournee) return;
  const boite = su ? Math.min(DELAIS.length - 1, (P.cartes[x.cle]?.boite ?? -1) + 1) : -1;
  P.cartes[x.cle] = { boite, due: su ? Date.now() + DELAIS[boite] * 864e5 : 0 };
  sauver(); K.i++; K.retournee = false; rendreCarte();
}

/* ---------- Formulaire ---------- */
function listerFormules() {
  const f = $('#filtre').value.toLowerCase().trim();
  const blocs = M.chapitres.map(c => {
    const vues = c.notions.flatMap(n => n.formules || []).filter(x => `${x.titre || ''} ${x.quand} ${x.mots || ''} ${c.nom}`.toLowerCase().includes(f));
    return vues.length ? `<h3>${c.nom}</h3>${vues.map(x => `<div class="formule">${x.tex ? fmt('$' + x.tex + '$') : `<b>${fmt(x.titre)}</b>`}<p>${fmt(x.quand)}</p></div>`).join('')}` : '';
  }).join('');
  $('#formules').innerHTML = blocs || '<p class="gris">Rien ne correspond. Essaie un mot plus court.</p>';
}
$('#filtre').oninput = listerFormules;
function basculerFormulaire() {
  const f = $('#formulaire'); f.hidden = !f.hidden;
  if (!f.hidden) { $('#formulaire h2').textContent = memo(); $('#filtre').placeholder = M.memo ? 'Chercher un mot-clé…' : 'Chercher : produit, dérivée, doublement…'; listerFormules(); $('#filtre').focus(); }
}

/* ---------- Clics et clavier ---------- */
function touche(k) {
  if (!P) return;
  if (k === 'f') basculerFormulaire();
  if (k === 'e') ecranQCM('erreurs');
  if (k === 'c') ecranCartes();
  if (k === 'm') ecranQCM('melange');
  if (k === 'p') ecranQCM('prof');
}
const versLecon = chemin => { const [ci, ni] = chemin.split('/'), c = chapitre(ci); ecranLecon(c, c.notions.find(n => n.id === ni)); };
document.addEventListener('click', e => {
  const de = attr => e.target.closest(`[data-${attr}]`)?.dataset;
  let d;
  if ((d = de('rep'))) return ecran === 'lecon' ? repondreLecon(+d.rep) : repondre(+d.rep);
  if ((d = de('lecon'))) return versLecon(d.lecon);
  if ((d = de('qcm'))) return ecranQCM('chapitre', d.qcm);
  if ((d = de('chap'))) return ouvrir(d.chap);
  if ((d = de('carte'))) return jugerCarte(d.carte === '1');
  if ((d = de('juge'))) return jugerOuverte(d.juge === '1');
  if ((d = de('touche'))) return touche(d.touche);
  if ((d = de('vers'))) return d.vers === 'profils' ? ecranProfils() : ecranAccueil();
  if ((d = de('matiere'))) {
    const m = matieres.find(x => x.id === d.matiere);
    if (!m.chapitres.length) return bulle('Cette matière arrivera après les maths.');
    M = m; ouvert = null; ecranAccueil();
  }
});
addEventListener('keydown', e => {
  const k = e.key.toLowerCase(), rang = 'abcde'.indexOf(k), surBouton = e.target.matches('button');
  if (e.key === 'Escape') {
    if (!$('#formulaire').hidden) return basculerFormulaire();
    if (!['profils', 'accueil'].includes(ecran)) return ecranAccueil();
  }
  if (e.target.matches('input, textarea') || ecran === 'profils' || e.metaKey || e.ctrlKey || e.altKey) return;
  const question = (ecran === 'qcm' && !S.repondu) || (ecran === 'lecon' && L.n.etapes[L.i].question && !L.repondu);
  if (question && rang >= 0 && k.length === 1) { e.preventDefault(); return ecran === 'qcm' ? repondre(rang) : repondreLecon(rang); }
  if (['f', 'e', 'c', 'm', 'p'].includes(k)) { e.preventDefault(); return touche(k); }
  if (ecran === 'accueil') { if (e.key === 'ArrowRight') voisin(1); if (e.key === 'ArrowLeft') voisin(-1); }
  if (ecran === 'lecon') {
    if (e.key === 'ArrowRight' || (e.key === ' ' && !surBouton)) { e.preventDefault(); return avancerLecon(); }
    if (e.key === 'ArrowLeft') return reculerLecon();
  }
  const q = ecran === 'qcm' && S.liste[S.i];
  if (q && (q.ouverte || q.trou) && !S.repondu) { // réponse écrite : on révèle, puis l'étudiant se juge
    if (e.key === 'Enter' && !surBouton) return !S.revele ? (q.trou ? validerTrous() : revelerOuverte()) : q.trou ? jugerOuverte(false) : undefined;
    if (e.key === 'ArrowRight') return jugerOuverte(true);
    if (e.key === 'ArrowLeft') return jugerOuverte(false);
    return;
  }
  if (ecran === 'qcm' && e.key === 'Enter' && S.repondu && !surBouton) return questionSuivante();
  if (ecran === 'bilan' && e.key === 'Enter' && !surBouton) return ecranQCM(S.mode, S.chap);
  if (ecran === 'cartes') {
    if (e.key === ' ' && !surBouton) { e.preventDefault(); return retourner(); }
    if (e.key === 'ArrowRight') return jugerCarte(true);
    if (e.key === 'ArrowLeft') return jugerCarte(false);
  }
});

ecranProfils();
