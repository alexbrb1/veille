// Les matières et leurs chapitres, dans l'ordre du cours.
import suites from './maths/suites.js';
import fonctions from './maths/fonctions.js';
import derivees from './maths/derivees.js';
import lnexp from './maths/lnexp.js';
import optim from './maths/optim.js';
import deuxvar from './maths/deuxvar.js';
import lagrange from './maths/lagrange.js';
import probas from './maths/probas.js';
import mEtude from './marche/etude.js';
import mQuali from './marche/quali.js';
import mEnquete from './marche/enquete.js';
import mQuestionnaire from './marche/questionnaire.js';
import mDonnees from './marche/donnees.js';
import mDescriptive from './marche/descriptive.js';
import mBivariee from './marche/bivariee.js';
import mFinal from './marche/final.js';
import eEpreuve from './eco/epreuve.js';
import eCapitalisme from './eco/capitalisme.js';
import eOffre from './eco/offre.js';
import eFluctuations from './eco/fluctuations.js';
import eBudget from './eco/budget.js';
import eFinance from './eco/finance.js';
import eInflation from './eco/inflation.js';
import eOutils from './eco/outils.js';
import eSujets from './eco/sujets.js';
import vIntro from './vente/intro.js';
import vPremieres from './vente/premieres.js';
import vOffre from './vente/offre.js';
import vCommunication from './vente/communication.js';
import vConclusion from './vente/conclusion.js';
import vManagement from './vente/management.js';
import vStrategie from './vente/strategie.js';
import vPersuader from './vente/persuader.js';

export const matieres = [
  { id: 'maths', nom: 'Maths', quand: 'sam. 12, 14 h', examen: '2026-12-12T14:00', regles: 'calculatrice simple, aucun document', prof: 'des Labs',
    chapitres: [suites, fonctions, derivees, lnexp, optim, deuxvar, lagrange, probas] },
  { id: 'marche', nom: 'Marché', quand: 'ven. 11, 14 h', examen: '2026-12-11T14:00', regles: 'aucun document, aucune calculatrice ; 40 QCM, réponses courtes et questions ouvertes', memo: 'Mémo',
    chapitres: [mEtude, mQuali, mEnquete, mQuestionnaire, mDonnees, mDescriptive, mBivariee, mFinal] },
  { id: 'eco', nom: 'Éco', quand: 'ven. 11, 16 h 30', examen: '2026-12-11T16:30', regles: 'aucun document ni calculatrice ; 34 QCM en 4 sections, 4 questions de cours', memo: 'Mémo',
    chapitres: [eEpreuve, eCapitalisme, eOffre, eFluctuations, eBudget, eFinance, eInflation, eOutils, eSujets] },
  { id: 'vente', nom: 'Vente', quand: 'sam. 12, 16 h 30', examen: '2026-12-12T16:30', regles: 'aucun document ; 30 questions : 10 QCM, 20 à compléter ou à réponse courte', memo: 'Mémo',
    ouvertes: 'Réponse courte : deux phrases maximum, droit au but, avec le vocabulaire du cours.',
    chapitres: [vIntro, vPremieres, vOffre, vCommunication, vConclusion, vManagement, vStrategie, vPersuader] },
];
