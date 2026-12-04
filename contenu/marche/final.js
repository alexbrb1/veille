// Séance 8 : considérations finales. L'éthique dans les études de marché.
// Source : L8_FR_Final_Considerations (13 diapositives), Introduction au cours et syllabus pour le programme de la séance.
// La « révision finale » de la séance est un Wooclap fait en classe : les diapositives n'en donnent pas le contenu.
const r = String.raw;

export default {
  id: 'final',
  nom: 'Éthique des études de marché',
  quoi: "Envers qui un chercheur doit être éthique, les six principes envers les participants, le consentement éclairé, et trois propositions à approuver ou rejeter.",
  figure: 'boucle',
  notions: [
    /* ------------------------------------------------------------------ */
    {
      id: 'cadre', nom: 'Trois parties prenantes, trois niveaux',
      etapes: [
        { titre: 'La dernière séance en quatre temps',
          texte: r`<p class="idee">La séance 8 ferme le cours. Un seul de ses quatre temps apporte du cours nouveau : les considérations éthiques.</p>
            <p>Clique sur chaque temps pour voir ce qu'il recouvre.</p>
            <p class="note">Le syllabus précise que l'examen final porte « sur l'ensemble du cours ». L'éthique en fait donc partie, au même titre que les statistiques.</p>`,
          visuel: { type: 'schema', forme: 'etapes', titre: 'Programme du jour (séance 8)', choisi: 1, items: [
            { nom: r`Quiz 3`, detail: r`Il compte pour 10 % de la note. D'après la présentation du cours, il est basé sur l'exercice réalisé en cours lors de la séance précédente.` },
            { nom: r`Considérations éthiques sur la conduite de la recherche`, detail: r`Le seul contenu nouveau de la séance : envers qui être éthique, et comment. C'est ce que tu révises dans ce chapitre.` },
            { nom: r`Revue finale`, detail: r`Une révision faite en classe sur Wooclap. Les diapositives ne contiennent pas les questions posées.` },
            { nom: r`Session de posters`, detail: r`La clôture du grand projet de recherche mené en groupe depuis la séance 1.` },
          ] } },
        { titre: 'Tu sièges au comité d\'éthique',
          texte: r`<p class="idee">Avant de lancer une étude, quelqu'un doit se demander : a-t-on le droit de la mener ainsi ?</p>
            <p>Le cours te met dans ce rôle :</p>
            <div class="regle">« Imaginez que vous êtes membre du comité d'éthique chargé d'approuver ou de rejeter des propositions de recherche. Approuveriez-vous ou rejetteriez-vous les propositions suivantes ? »</div>
            <p>Lis les trois propositions. Garde-les en tête : tu les jugeras une par une dans les notions suivantes.</p>
            <p class="note">Les diapositives posent la question sans écrire le verdict : il a été discuté en classe. Dans ce chapitre, chaque verdict est déduit des principes du cours.</p>`,
          visuel: { type: 'schema', forme: 'etapes', titre: 'Approuver ou rejeter ?', items: [
            { nom: r`Proposition 1 : la chaîne hôtelière`, detail: r`Une chaîne hôtelière souhaite évaluer la satisfaction de ses clients. Elle prévoit d'envoyer un questionnaire après le départ des clients. Le questionnaire recueille les noms, adresses, numéros de téléphone et informations de paiement des participants. Cependant, il n'explique pas comment ces informations seront utilisées.` },
            { nom: r`Proposition 2 : l'étude commandée`, detail: r`Une entreprise a commandé une étude sur ses produits. Les résultats sont censés mettre en avant uniquement les aspects positifs.` },
            { nom: r`Proposition 3 : les boissons énergisantes`, detail: r`Une entreprise de boissons souhaite interroger des étudiants âgés de 16 à 17 ans sur leur consommation de boissons énergisantes. Les participants ne recevront aucune information sur l'objectif de l'étude avant la fin de l'entretien.` },
          ] } },
        { titre: 'Envers qui faut-il être éthique ?',
          texte: r`<p class="idee">Une étude ne touche pas que les personnes interrogées. Le cours distingue trois parties prenantes (<i>stakeholders</i>).</p>
            <div class="regle"><b>Participants</b>, <b>Research community</b> (la communauté scientifique), <b>Society</b> (la société).</div>
            <p>Le schéma du cours vient d'Alemany Oliver (2020), dans <i>The Sage Handbook of Marketing Ethics</i>. Il dessine trois cercles qui se recoupent, un par partie prenante.</p>
            <div class="piege"><b>Piège.</b> Le client qui commande l'étude n'est pas un des trois cercles. Faire plaisir au client n'est pas une forme d'éthique.</div>`,
          visuel: { type: 'schema', forme: 'colonnes', items: [
            { nom: r`Participants`, points: [r`Les personnes qui répondent à l'étude`, r`On leur doit six principes : information, liberté, protection…`] },
            { nom: r`Research community`, points: [r`La communauté scientifique`, r`On lui doit des données et un rapport fiables`] },
            { nom: r`Society`, points: [r`La société dans son ensemble`, r`La recherche doit l'améliorer et ne pas nuire`] },
          ] } },
        { titre: 'Trois niveaux d\'éthique',
          texte: r`<p class="idee">Le niveau d'éthique d'une étude se compte : envers combien de parties prenantes a-t-elle de bonnes pratiques ?</p>
            <ul><li><b>Complete ethics</b> : <i>good practices toward all three stakeholders</i>. Bonnes pratiques envers les trois.</li>
            <li><b>Partial ethics</b> : <i>good practices toward two out of three stakeholders</i>. Envers deux sur trois.</li>
            <li><b>Selective ethics</b> : <i>good practices toward one specific stakeholder</i>. Envers une seule, précise.</li></ul>
            <p>Une flèche accompagne le schéma : en haut <i>harder to achieve</i> (plus difficile à atteindre), en bas <i>easier to achieve</i> (plus facile).</p>
            <p class="note">Les diapositives donnent ces trois termes en anglais. En français, on dirait éthique complète, partielle et sélective.</p>`,
          visuel: { type: 'schema', forme: 'pyramide', titre: 'Du plus difficile (en haut) au plus facile (en bas)', items: [
            { nom: r`Complete ethics`, detail: r`Good practices toward all three stakeholders : de bonnes pratiques envers les participants, la communauté scientifique et la société à la fois. Le niveau le plus difficile à atteindre.` },
            { nom: r`Partial ethics`, detail: r`Good practices toward two out of three stakeholders : de bonnes pratiques envers deux parties prenantes sur trois.` },
            { nom: r`Selective ethics`, detail: r`Good practices toward one specific stakeholder : de bonnes pratiques envers une seule partie prenante. Le niveau le plus facile à atteindre.` },
          ] } },
        { titre: 'Lire les cercles sans se tromper',
          texte: r`<p>Sur le schéma, chaque niveau pointe vers une zone :</p>
            <ul><li><b>Complete ethics</b> : le centre, là où les <b>trois</b> cercles se recoupent.</li>
            <li><b>Partial ethics</b> : une zone où <b>deux</b> cercles se recoupent.</li>
            <li><b>Selective ethics</b> : une zone qui n'appartient qu'à <b>un</b> cercle.</li></ul>
            <p><b>Exemple.</b> Une étude obtient le consentement de ses participants et protège leur anonymat. Mais son rapport cache les mauvais résultats, et elle sert à vendre un produit dangereux. Elle n'a de bonnes pratiques qu'envers les participants : <i>selective ethics</i>.</p>
            <div class="piege"><b>Piège.</b> « Partial » ne veut pas dire « à moitié correct avec tout le monde ». Cela veut dire : de bonnes pratiques envers deux parties prenantes, et pas envers la troisième.</div>` },
        { titre: 'À toi',
          question: { enonce: r`Une étude a de bonnes pratiques envers ses participants et envers la société, mais pas envers la communauté scientifique. Quel niveau atteint-elle ?`,
            choix: ['Partial ethics', 'Complete ethics', 'Selective ethics'], bonne: 0,
            pourquoi: [r`Deux parties prenantes sur trois : c'est la définition de <i>partial ethics</i>.`,
              r`<i>Complete ethics</i> exige de bonnes pratiques envers les trois parties prenantes. Ici il manque la communauté scientifique.`,
              r`<i>Selective ethics</i> ne concerne qu'une seule partie prenante. Ici il y en a deux.`] } },
      ],
      formules: [
        { titre: 'Les trois parties prenantes', quand: 'Participants, Research community (communauté scientifique), Society (société). Schéma d\'Alemany Oliver (2020).', mots: 'parties prenantes stakeholders participants société communauté scientifique research community' },
        { titre: 'Complete ethics', quand: 'Good practices toward all three stakeholders : bonnes pratiques envers les trois parties prenantes. Le plus difficile à atteindre.', mots: 'complete ethics éthique complète trois niveau' },
        { titre: 'Partial ethics', quand: 'Good practices toward two out of three stakeholders : bonnes pratiques envers deux parties prenantes sur trois.', mots: 'partial ethics éthique partielle deux niveau' },
        { titre: 'Selective ethics', quand: 'Good practices toward one specific stakeholder : bonnes pratiques envers une seule partie prenante. Le plus facile à atteindre.', mots: 'selective ethics éthique sélective une niveau' },
        { titre: 'Comité d\'éthique', quand: 'Dans l\'exercice du cours, il est chargé d\'approuver ou de rejeter des propositions de recherche.', mots: 'comité éthique approuver rejeter proposition' },
      ],
      cartes: [
        { recto: r`Quelles sont les trois parties prenantes de l'éthique d'une étude ?`, verso: r`Les participants, la communauté scientifique (<i>research community</i>) et la société (<i>society</i>).` },
        { recto: r`Que veut dire <i>complete ethics</i> ?`, verso: r`De bonnes pratiques envers les trois parties prenantes. C'est le niveau le plus difficile à atteindre.` },
        { recto: r`Que veut dire <i>partial ethics</i> ?`, verso: r`De bonnes pratiques envers deux parties prenantes sur trois.` },
        { recto: r`Que veut dire <i>selective ethics</i> ?`, verso: r`De bonnes pratiques envers une seule partie prenante précise. C'est le niveau le plus facile à atteindre.` },
        { recto: r`Quel est le rôle du comité d'éthique dans l'exercice du cours ?`, verso: r`Approuver ou rejeter des propositions de recherche.` },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'participants', nom: 'L\'éthique envers les participants',
      etapes: [
        { titre: 'Proposition 1 : le questionnaire de l\'hôtel',
          texte: r`<p class="idee">Un questionnaire de satisfaction a l'air inoffensif. Regarde pourtant ce que celui-ci demande.</p>
            <div class="regle">Une chaîne hôtelière souhaite évaluer la satisfaction de ses clients. Elle prévoit d'envoyer un questionnaire après le départ des clients. Le questionnaire recueille les noms, adresses, numéros de téléphone et informations de paiement des participants. Cependant, il n'explique pas comment ces informations seront utilisées.</div>
            <p>Tu approuves ou tu rejettes ? Pour répondre comme le cours l'attend, il te faut les six principes de l'éthique envers les participants.</p>` },
        { titre: 'Six principes à connaître par cœur',
          texte: r`<p class="idee">Le participant donne de son temps et ses données. En échange, le chercheur lui doit six choses.</p>
            <p>Clique sur chaque principe pour lire la formulation exacte du cours.</p>
            <p class="note">Pour les retenir : <b>2 participations</b> (informée, volontaire), <b>2 réductions</b> (du stress, des risques), <b>1 protection</b> (vie privée et anonymat), <b>1 honnêteté</b>. Ce n'est pas un ordre chronologique, juste l'ordre de la diapositive.</p>`,
          visuel: { type: 'schema', forme: 'etapes', titre: 'Faire preuve d\'éthique envers les participants', items: [
            { nom: r`Participation informée`, detail: r`Les participants doivent être conscients de leurs droits, informés de l'utilisation des données et informés de l'objectif de l'étude. La divulgation complète peut avoir lieu après la collecte des données.` },
            { nom: r`Participation volontaire`, detail: r`Les participants sont libres de participer ou non, et de se retirer de l'étude à tout moment.` },
            { nom: r`Réduction du stress`, detail: r`Les participants doivent avoir la certitude que le chercheur accorde de l'importance à leur contribution et qu'ils ne seront pas jugés pour leurs réponses ou leur absence de réponse.` },
            { nom: r`Réduction des risques`, detail: r`Les chercheurs doivent réfléchir attentivement aux risques possibles et mettre en place des garanties solides pour protéger les participants de tout préjudice, en particulier lorsqu'il s'agit de populations vulnérables.` },
            { nom: r`Protection de la vie privée et anonymat`, detail: r`Les chercheurs ont l'obligation de ne pas divulguer les noms des répondants à des tiers (y compris les clients), et les participants doivent être informés de la manière dont les données seront traitées.` },
            { nom: r`Honnêteté`, detail: r`L'utilisation de la recherche à des fins de vente ou de collecte de fonds est interdite.` },
          ] } },
        { titre: 'Participer en sachant, participer librement',
          texte: r`<p class="idee">Deux principes portent le mot « participation ». L'un parle de ce que le participant <b>sait</b>, l'autre de ce qu'il <b>peut faire</b>.</p>
            <div class="regle"><b>Participation informée :</b> les participants doivent être conscients de leurs droits, informés de l'utilisation des données et informés de l'objectif de l'étude.<br><b>Participation volontaire :</b> les participants sont libres de participer ou non, et de se retirer de l'étude à tout moment.</div>
            <p>La diapositive ajoute une précision importante à la participation informée : <b>la divulgation complète peut avoir lieu après la collecte des données</b>.</p>
            <p class="note">Pourquoi cette tolérance ? La diapositive ne le dit pas. L'explication habituelle, hors diapositives : connaître l'objectif précis avant de répondre peut changer les réponses.</p>`,
          visuel: { type: 'schema', forme: 'colonnes', items: [
            { nom: r`Participation informée`, points: [r`Ce que le participant sait`, r`Ses droits`, r`L'utilisation des données`, r`L'objectif de l'étude (divulgation complète possible après la collecte)`] },
            { nom: r`Participation volontaire`, points: [r`Ce que le participant peut faire`, r`Participer ou non`, r`Se retirer de l'étude à tout moment`] },
          ] } },
        { titre: 'Réduire le stress, réduire les risques',
          texte: r`<p class="idee">Répondre à une étude ne doit ni mettre mal à l'aise, ni faire courir un danger.</p>
            <div class="regle"><b>Réduction du stress :</b> les participants doivent avoir la certitude que le chercheur accorde de l'importance à leur contribution et qu'ils ne seront pas jugés pour leurs réponses ou leur absence de réponse.<br><b>Réduction des risques :</b> les chercheurs doivent réfléchir attentivement aux risques possibles et mettre en place des garanties solides pour protéger les participants de tout préjudice, en particulier lorsqu'il s'agit de populations vulnérables.</div>
            <p>Le stress concerne le <b>ressenti pendant l'étude</b> : se sentir écouté, pas jugé. Les risques concernent un <b>préjudice possible</b> : il faut y réfléchir avant et prévoir des garanties.</p>
            <p class="note">La diapositive ne dresse pas la liste des populations vulnérables. Les étudiants de 16 à 17 ans de la proposition 3 en sont l'exemple qui saute aux yeux : ce sont des mineurs.</p>`,
          visuel: { type: 'schema', forme: 'colonnes', items: [
            { nom: r`Réduction du stress`, points: [r`Le chercheur accorde de l'importance à la contribution`, r`Pas de jugement sur les réponses`, r`Pas de jugement sur l'absence de réponse`] },
            { nom: r`Réduction des risques`, points: [r`Réfléchir attentivement aux risques possibles`, r`Garanties solides contre tout préjudice`, r`Vigilance renforcée pour les populations vulnérables`] },
          ] } },
        { titre: 'Vie privée, anonymat et honnêteté',
          texte: r`<div class="regle"><b>Protection de la vie privée et anonymat :</b> les chercheurs ont l'obligation de ne pas divulguer les noms des répondants à des tiers (y compris les clients), et les participants doivent être informés de la manière dont les données seront traitées.</div>
            <p>Ce principe contient <b>deux</b> obligations : se taire sur les noms, et expliquer le traitement des données.</p>
            <div class="regle"><b>Honnêteté :</b> l'utilisation de la recherche à des fins de vente ou de collecte de fonds est interdite.</div>
            <p>Exemple : un « sondage » téléphonique qui se termine par une offre commerciale n'est pas une étude. C'est de la vente déguisée.</p>
            <div class="piege"><b>Piège.</b> Le client paie l'étude, mais il reste un <b>tiers</b>. Il reçoit les résultats, pas les noms des répondants.</div>` },
        { titre: 'Retour à l\'hôtel : approuver ou rejeter ?',
          texte: r`<p class="idee">Verdict déduit des principes : <b>rejeter</b> la proposition telle qu'elle est écrite.</p>
            <p>La phrase qui pose problème est la dernière : le questionnaire « n'explique pas comment ces informations seront utilisées ». Elle heurte deux principes.</p>
            <ul><li><b>Participation informée :</b> les participants doivent être « informés de l'utilisation des données ». Ici, ils ne le sont pas.</li>
            <li><b>Protection de la vie privée et anonymat :</b> ils doivent être « informés de la manière dont les données seront traitées ». Ici, rien n'est dit, alors que le questionnaire demande des noms, des adresses, des téléphones et des informations de paiement.</li></ul>
            <p>Ce qui n'est <b>pas</b> le problème : mesurer la satisfaction, ou envoyer le questionnaire après le départ.</p>
            <p class="note">Remarque de bon sens, hors diapositives : des informations de paiement ne servent à rien pour mesurer une satisfaction. Moins on collecte de données personnelles, moins on a de risques à gérer.</p>` },
        { titre: 'À toi',
          question: { enonce: r`Un institut réalise une étude pour une marque. Une fois l'étude finie, la marque demande la liste des noms des répondants pour les recontacter. D'après le cours, l'institut doit :`,
            choix: [r`accepter, puisque la marque a payé l'étude`, r`refuser : les noms des répondants ne vont pas aux tiers`, r`accepter, si les répondants ont été rémunérés`], bonne: 1,
            pourquoi: [r`Payer l'étude donne droit aux résultats, pas aux noms. Le cours écrit noir sur blanc « à des tiers (y compris les clients) ».`,
              r`C'est le principe de protection de la vie privée et anonymat : le client est un tiers comme un autre.`,
              r`Le cours ne lie pas l'anonymat à une rémunération. L'obligation de ne pas divulguer les noms vaut dans tous les cas.`] } },
      ],
      formules: [
        { titre: 'Participation informée', quand: 'Les participants doivent être conscients de leurs droits, informés de l\'utilisation des données et informés de l\'objectif de l\'étude. La divulgation complète peut avoir lieu après la collecte des données.', mots: 'participation informée droits objectif divulgation participants éthique' },
        { titre: 'Participation volontaire', quand: 'Les participants sont libres de participer ou non, et de se retirer de l\'étude à tout moment.', mots: 'participation volontaire libre retirer participants éthique' },
        { titre: 'Réduction du stress', quand: 'Les participants doivent avoir la certitude que le chercheur accorde de l\'importance à leur contribution et qu\'ils ne seront pas jugés pour leurs réponses ou leur absence de réponse.', mots: 'réduction stress jugés contribution participants éthique' },
        { titre: 'Réduction des risques', quand: 'Réfléchir attentivement aux risques possibles et mettre en place des garanties solides pour protéger les participants de tout préjudice, en particulier les populations vulnérables.', mots: 'réduction risques préjudice garanties populations vulnérables éthique' },
        { titre: 'Protection de la vie privée et anonymat', quand: 'Ne pas divulguer les noms des répondants à des tiers (y compris les clients), et informer les participants de la manière dont les données seront traitées.', mots: 'vie privée anonymat tiers clients noms données éthique' },
        { titre: 'Honnêteté', quand: 'L\'utilisation de la recherche à des fins de vente ou de collecte de fonds est interdite.', mots: 'honnêteté vente collecte de fonds éthique' },
      ],
      cartes: [
        { recto: r`Cite les six principes de l'éthique envers les participants.`, verso: r`Participation informée, participation volontaire, réduction du stress, réduction des risques, protection de la vie privée et anonymat, honnêteté.` },
        { recto: r`Participation informée : de quoi les participants doivent-ils être informés ?`, verso: r`De leurs droits, de l'utilisation des données et de l'objectif de l'étude. La divulgation complète peut avoir lieu après la collecte des données.` },
        { recto: r`Que garantit la participation volontaire ?`, verso: r`Les participants sont libres de participer ou non, et de se retirer de l'étude à tout moment.` },
        { recto: r`À qui le chercheur n'a-t-il pas le droit de donner les noms des répondants ?`, verso: r`À des tiers, y compris les clients de l'étude.` },
        { recto: r`Qu'interdit le principe d'honnêteté ?`, verso: r`L'utilisation de la recherche à des fins de vente ou de collecte de fonds.` },
        { recto: r`Pour quelles populations la réduction des risques demande-t-elle une attention particulière ?`, verso: r`Les populations vulnérables : il faut des garanties solides pour les protéger de tout préjudice.` },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'consentement', nom: 'Le consentement éclairé',
      etapes: [
        { titre: 'Comment informer concrètement les participants ?',
          texte: r`<p class="idee">Les principes disent quoi faire. Le consentement éclairé est l'outil qui le fait, dès la première page de l'étude.</p>
            <div class="regle"><b>Le consentement éclairé</b> est un outil essentiel pour informer les participants. Il <b>DOIT</b> être obtenu pour toute collecte de données.</div>
            <p>Deux mots comptent dans cette phrase :</p>
            <ul><li><b>DOIT</b> (en majuscules sur la diapositive) : ce n'est pas une option.</li>
            <li><b>toute</b> collecte : un questionnaire en ligne, un entretien, un focus group. Aucune technique n'y échappe.</li></ul>` },
        { titre: 'Le formulaire du cours, bloc par bloc',
          texte: r`<p>La diapositive montre un vrai bloc de consentement, placé au début d'un questionnaire en ligne sur le télétravail. Il est en anglais, sous le titre <b>CONSENT</b>.</p>
            <p>Clique sur chaque bloc pour lire le texte et sa traduction.</p>`,
          visuel: { type: 'schema', forme: 'etapes', titre: 'Le bloc « CONSENT » donné en exemple', items: [
            { nom: r`Ce qu'on demande, et la liberté de refuser`, detail: r`« Your participation in this research will be to complete this telework questionnaire. Although the answers to each question are important for research, you remain free to choose not to answer any of them or to terminate your participation at any time, without having to justify yourself. » En clair : tu remplis un questionnaire, tu peux sauter une question ou arrêter quand tu veux, sans te justifier.` },
            { nom: r`Ce que deviennent les données`, detail: r`« The collected data will be stored in encrypted files that will be protected by a password that only researchers will have access to. Personal data will be destroyed seven (7) years after the end of the project. » En clair : fichiers chiffrés, mot de passe connu des seuls chercheurs, données personnelles détruites sept ans après la fin du projet.` },
            { nom: r`Ce que tu acceptes`, detail: r`« Please check the box indicating that you have read the above information. You freely agree to participate in this research project and agree that the data be kept in a confidential database under the above conditions and may be used in other research projects. » En clair : tu as lu, tu participes librement, tes données sont gardées dans une base confidentielle et peuvent servir à d'autres projets de recherche.` },
            { nom: r`La case à cocher`, detail: r`Question 2 du questionnaire : « Before we begin, we need your consent to participate in this research project. » Réponse à cocher : « I have read the information above. I freely agree to take part in this project. »` },
          ] } },
        { titre: 'Chaque phrase du formulaire sert un principe',
          texte: r`<p class="idee">Le formulaire n'est pas du remplissage juridique : il met en pratique les principes envers les participants.</p>
            <p>Relie chaque passage du formulaire au principe qu'il applique.</p>
            <p class="note">Ce rapprochement n'est pas écrit sur la diapositive : c'est une lecture du formulaire à la lumière des six principes. Entraîne-toi à faire ce lien, il peut servir pour une question d'application.</p>`,
          visuel: { type: 'schema', forme: 'colonnes', items: [
            { nom: r`Participation volontaire`, points: [r`« free to choose not to answer any of them »`, r`« terminate your participation at any time, without having to justify yourself »`, r`« You freely agree to participate »`] },
            { nom: r`Participation informée`, points: [r`En quoi consiste la participation : remplir un questionnaire`, r`Utilisation des données : elles « may be used in other research projects »`] },
            { nom: r`Protection de la vie privée`, points: [r`Fichiers chiffrés, protégés par mot de passe`, r`Accès réservé aux chercheurs`, r`Données personnelles détruites après sept ans`] },
          ] } },
        { titre: 'Avant ou après : ce qui ne peut pas attendre',
          texte: r`<p class="idee">Le consentement se recueille au début. La divulgation complète de l'objectif, elle, peut attendre la fin.</p>
            <p>Dans l'exemple du cours, la question de consentement commence par « <b>Before we begin</b> » : on la pose avant la première vraie question.</p>
            <p>Souviens-toi aussi de la précision sur la participation informée : « la divulgation complète peut avoir lieu <b>après</b> la collecte des données ».</p>
            <div class="piege"><b>Piège.</b> « On expliquera tout à la fin » ne dispense pas de consentement. Le consentement éclairé doit être obtenu pour toute collecte de données, même quand l'objectif complet n'est révélé qu'après.</div>`,
          visuel: { type: 'schema', forme: 'colonnes', items: [
            { nom: r`Avant de commencer`, points: [r`Le consentement éclairé (« Before we begin »)`, r`Les droits du participant : ne pas répondre, arrêter`, r`Ce que deviennent les données`] },
            { nom: r`Peut avoir lieu après la collecte`, points: [r`La divulgation complète de l'objectif de l'étude`] },
          ] } },
        { titre: 'Proposition 3 : les 16 à 17 ans et les boissons énergisantes',
          texte: r`<div class="regle">Une entreprise de boissons souhaite interroger des étudiants âgés de 16 à 17 ans sur leur consommation de boissons énergisantes. Les participants ne recevront aucune information sur l'objectif de l'étude avant la fin de l'entretien.</div>
            <p>C'est la plus délicate des trois. Regarde les deux éléments séparément.</p>
            <ul><li><b>« Aucune information sur l'objectif avant la fin » :</b> le cours admet que la <b>divulgation complète</b> ait lieu après la collecte des données. Repousser l'explication complète n'est donc pas interdit en soi. Attention : la proposition dit « aucune information », ce qui va plus loin, et les diapositives ne tranchent pas ce cas.</li>
            <li><b>« 16 à 17 ans » :</b> c'est là que ça coince. Ce sont des mineurs, donc une population vulnérable. La réduction des risques exige des « garanties solides ». La proposition n'en prévoit aucune.</li></ul>
            <p>Ajoute que le consentement éclairé doit être obtenu pour toute collecte de données, et que la proposition n'en parle pas.</p>
            <p class="idee">Verdict déduit des principes : <b>rejeter en l'état</b>. L'étude ne devient acceptable qu'avec un consentement éclairé et des garanties pour ces participants vulnérables.</p>
            <p class="note">C'est le verdict le moins sûr des trois : il a été discuté en classe et n'est pas écrit sur les diapositives. Au partiel, justifie ta décision avec les principes : réduction des risques, participation informée, consentement éclairé.</p>
            <p class="note">Pour aller plus loin, hors diapositives : pour des mineurs, on demande en général aussi l'accord des parents.</p>` },
        { titre: 'À toi',
          question: { enonce: r`Un groupe d'étudiants lance un petit questionnaire Qualtrics de cinq questions auprès de ses amis. Faut-il un consentement éclairé ?`,
            choix: [r`Non, il est réservé aux études sur des sujets sensibles`, r`Non, il ne concerne que les entretiens en face à face`, r`Oui, il doit être obtenu pour toute collecte de données`], bonne: 2,
            pourquoi: [r`Le cours ne fait aucune exception selon le sujet : « toute collecte de données ».`,
              r`L'exemple du cours est justement un questionnaire en ligne. Le consentement vaut pour toutes les techniques de collecte.`,
              r`« Il DOIT être obtenu pour toute collecte de données » : cinq questions entre amis restent une collecte de données.`] } },
      ],
      formules: [
        { titre: 'Consentement éclairé', quand: 'Outil essentiel pour informer les participants. Il DOIT être obtenu pour toute collecte de données.', mots: 'consentement éclairé consent informer participants collecte' },
        { titre: 'Contenu du formulaire de consentement (exemple du cours)', quand: 'En quoi consiste la participation ; liberté de ne pas répondre ou d\'arrêter à tout moment sans se justifier ; stockage et protection des données ; durée de conservation ; case à cocher « I freely agree to take part in this project ».', mots: 'formulaire consent case à cocher données chiffrées sept ans' },
        { titre: 'Divulgation complète', quand: 'Elle peut avoir lieu après la collecte des données. Le consentement, lui, se recueille avant de commencer (« Before we begin »).', mots: 'divulgation complète objectif après collecte avant consentement' },
        { titre: 'Populations vulnérables et consentement', quand: 'Avec des participants vulnérables (cas de la proposition 3 : des étudiants de 16 à 17 ans, donc des mineurs), il faut en plus des garanties solides : c\'est la réduction des risques.', mots: 'populations vulnérables mineurs garanties réduction des risques proposition 3' },
      ],
      cartes: [
        { recto: r`Qu'est-ce que le consentement éclairé ?`, verso: r`Un outil essentiel pour informer les participants.` },
        { recto: r`Pour quelles collectes de données faut-il un consentement éclairé ?`, verso: r`Pour <b>toute</b> collecte de données : il DOIT être obtenu.` },
        { recto: r`Quand la divulgation complète de l'objectif peut-elle avoir lieu ?`, verso: r`Après la collecte des données.` },
        { recto: r`Dans le formulaire du cours, que peut faire le participant à tout moment ?`, verso: r`Ne pas répondre à une question ou mettre fin à sa participation, sans avoir à se justifier.` },
        { recto: r`Dans le formulaire du cours, comment les données sont-elles protégées ?`, verso: r`Fichiers chiffrés, mot de passe connu des seuls chercheurs, données personnelles détruites sept ans après la fin du projet.` },
        { recto: r`Proposition 3 : quel élément appelle le principe de réduction des risques ?`, verso: r`L'âge des participants (16 à 17 ans) : des mineurs, donc une population vulnérable, pour laquelle il faut des garanties solides.` },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'societe', nom: 'Envers la société et la communauté scientifique',
      etapes: [
        { titre: 'Proposition 2 : l\'étude qui ne montre que le positif',
          texte: r`<div class="regle">Une entreprise a commandé une étude sur ses produits. Les résultats sont censés mettre en avant uniquement les aspects positifs.</div>
            <p class="idee">Ici, aucun participant n'est maltraité. Pourtant quelque chose ne va pas.</p>
            <p>Pour le nommer, il faut regarder les deux autres parties prenantes : la société et la communauté scientifique.</p>` },
        { titre: 'Faire preuve d\'éthique envers la société',
          texte: r`<p class="idee">Une étude a des effets au-delà des personnes interrogées : elle sert à prendre des décisions qui touchent tout le monde.</p>
            <div class="regle">Envers la société :<br>• La recherche devrait contribuer à l'amélioration de la société.<br>• La recherche ne devrait pas nuire à d'autres êtres humains (discrimination, produits dangereux, etc.).</div>
            <p>Retiens les deux exemples cités par le cours : la <b>discrimination</b> et les <b>produits dangereux</b>.</p>
            <p>Illustration : une étude menée pour repérer une catégorie de personnes à écarter d'une offre nuit à d'autres êtres humains, même si chaque répondant a été bien traité.</p>` },
        { titre: 'Faire preuve d\'éthique envers la communauté scientifique',
          texte: r`<p class="idee">Les autres chercheurs, et tous ceux qui liront l'étude, doivent pouvoir faire confiance aux chiffres.</p>
            <div class="regle">Envers la communauté scientifique :<br>• Aucune manipulation des données.<br>• Aucune falsification des données.<br>• Un rapport rigoureux et complet des résultats.</div>
            <p>Les deux premiers points concernent les <b>données</b>. Le troisième concerne ce qu'on <b>écrit</b> à partir d'elles.</p>
            <p class="note">Pour aller plus loin, hors diapositives : le cours ne définit pas la différence entre les deux mots. On dit en général « falsifier » pour modifier ou inventer des valeurs, et « manipuler » pour arranger les données ou les analyses afin d'obtenir le résultat voulu.</p>`,
          visuel: { type: 'schema', forme: 'colonnes', items: [
            { nom: r`La société`, points: [r`La recherche devrait contribuer à l'amélioration de la société`, r`La recherche ne devrait pas nuire à d'autres êtres humains (discrimination, produits dangereux, etc.)`] },
            { nom: r`La communauté scientifique`, points: [r`Aucune manipulation des données`, r`Aucune falsification des données`, r`Un rapport rigoureux et complet des résultats`] },
          ] } },
        { titre: 'Retour à la proposition 2 : approuver ou rejeter ?',
          texte: r`<p class="idee">Verdict déduit des principes : <b>rejeter</b>.</p>
            <p>Le mot qui tranche est « <b>complet</b> ». Le cours demande « un rapport rigoureux et complet des résultats ». Un rapport qui met en avant « uniquement les aspects positifs » est incomplet par construction.</p>
            <p>Autre signal d'alarme : les résultats sont « censés » être positifs. La conclusion est décidée avant la collecte. Ce n'est plus une étude.</p>
            <p>Rappelle-toi la première séance : l'étude de marché aide à la prise de décision. Un rapport qui cache les points négatifs donne au décideur une image fausse de son marché.</p>
            <div class="piege"><b>Piège.</b> « L'entreprise paie, donc elle choisit ce qu'on écrit. » Non : le client peut choisir le sujet de l'étude, pas ses résultats.</div>` },
        { titre: 'Les trois propositions côte à côte',
          texte: r`<p class="idee">Pour juger une proposition, passe en revue les trois parties prenantes et cherche le principe qui est heurté.</p>
            <p class="note">Rappel : les trois verdicts sont déduits des principes des diapositives. Le jour du partiel, ce qui compte est de citer le bon principe pour justifier ta décision.</p>`,
          visuel: { type: 'schema', forme: 'colonnes', items: [
            { nom: r`1. La chaîne hôtelière`, points: [r`Partie prenante : les participants`, r`Problème : aucune explication sur l'utilisation des données`, r`Principes : participation informée, protection de la vie privée et anonymat`, r`Verdict : rejeter`] },
            { nom: r`2. L'étude commandée`, points: [r`Partie prenante : la communauté scientifique`, r`Problème : uniquement les aspects positifs`, r`Principe : un rapport rigoureux et complet des résultats`, r`Verdict : rejeter`] },
            { nom: r`3. Les boissons énergisantes`, points: [r`Partie prenante : les participants`, r`Problème : des jeunes de 16 à 17 ans, sans garanties ni consentement mentionné`, r`Principes : réduction des risques, participation informée, consentement éclairé`, r`Verdict : rejeter en l'état (le moins sûr des trois)`] },
          ] } },
        { titre: 'Ne pas mélanger les trois listes',
          texte: r`<p>Au partiel, on peut te donner une règle et te demander envers qui elle s'applique. Trie-les ainsi :</p>
            <ul><li>La règle parle de <b>la personne interrogée</b> (ses droits, son stress, ses données) : les <b>participants</b>.</li>
            <li>La règle parle <b>des données ou du rapport</b> (manipulation, falsification, rapport complet) : la <b>communauté scientifique</b>.</li>
            <li>La règle parle <b>des effets sur les autres</b> (améliorer la société, ne pas nuire) : la <b>société</b>.</li></ul>
            <div class="piege"><b>Piège.</b> Ne confonds pas « protéger les participants de tout préjudice » (réduction des risques, envers les participants) et « ne pas nuire à d'autres êtres humains » (envers la société). Dans le premier cas, la victime possible répond à l'étude. Dans le second, elle n'y a même pas participé.</div>` },
        { titre: 'À toi',
          question: { enonce: r`Pour faire monter la satisfaction moyenne, un analyste supprime de sa base les répondants mécontents. D'après le cours, c'est d'abord un manquement à l'éthique envers :`,
            choix: [r`la communauté scientifique : aucune manipulation des données`, r`les participants : participation volontaire`, r`la société : ne pas mettre sur le marché de produits dangereux`], bonne: 0,
            pourquoi: [r`Arranger les données pour obtenir le résultat voulu, c'est manipuler les données. Le cours range cette règle dans l'éthique envers la communauté scientifique.`,
              r`La participation volontaire dit qu'on est libre de participer ou de se retirer. Ici, personne n'a été forcé : ce sont les données qui sont trafiquées.`,
              r`Les produits dangereux sont un exemple de recherche qui nuit à d'autres êtres humains. Ce n'est pas le sujet : le problème est dans le traitement des données.`] } },
      ],
      formules: [
        { titre: 'Éthique envers la société', quand: 'La recherche devrait contribuer à l\'amélioration de la société. Elle ne devrait pas nuire à d\'autres êtres humains (discrimination, produits dangereux, etc.).', mots: 'société amélioration nuire discrimination produits dangereux éthique' },
        { titre: 'Éthique envers la communauté scientifique', quand: 'Aucune manipulation des données. Aucune falsification des données. Un rapport rigoureux et complet des résultats.', mots: 'communauté scientifique manipulation falsification rapport rigoureux complet éthique' },
        { titre: 'Rapport rigoureux et complet', quand: 'Le rapport présente tous les résultats, pas seulement ceux qui arrangent. Une étude censée montrer « uniquement les aspects positifs » heurte ce principe (proposition 2).', mots: 'rapport complet rigoureux résultats positifs proposition 2' },
        { titre: 'Juger une proposition de recherche', quand: 'Passer en revue les trois parties prenantes (participants, communauté scientifique, société), repérer le principe heurté, puis approuver ou rejeter en le citant.', mots: 'comité éthique approuver rejeter proposition méthode' },
      ],
      cartes: [
        { recto: r`Que demande l'éthique envers la société ?`, verso: r`La recherche devrait contribuer à l'amélioration de la société et ne devrait pas nuire à d'autres êtres humains (discrimination, produits dangereux, etc.).` },
        { recto: r`Que demande l'éthique envers la communauté scientifique ?`, verso: r`Aucune manipulation des données, aucune falsification des données, un rapport rigoureux et complet des résultats.` },
        { recto: r`Quels exemples de recherche nuisible le cours cite-t-il ?`, verso: r`La discrimination et les produits dangereux.` },
        { recto: r`Une étude doit montrer « uniquement les aspects positifs ». Quel principe est heurté ?`, verso: r`Un rapport rigoureux et <b>complet</b> des résultats (éthique envers la communauté scientifique).` },
        { recto: r`« Aucune falsification des données » : envers quelle partie prenante ?`, verso: r`La communauté scientifique.` },
      ],
    },
  ],
  questions: [
    /* ---------------------------- cadre ---------------------------- */
    { id: 'c1', notion: 'cadre', enonce: r`Un chargé d'études a informé et protégé ses répondants, et n'a falsifié aucune donnée. Envers quelle partie prenante du schéma d'Alemany Oliver n'a-t-on encore rien vérifié ?`, choix: ['La société', 'Le client qui a commandé l\'étude', 'La communauté scientifique'], bonne: 0,
      pourquoi: [r`Les trois parties prenantes sont les participants, la communauté scientifique et la société. Il reste à savoir si l'étude améliore la société et ne nuit à personne.`, r`Le client n'est pas une des trois parties prenantes du schéma.`, r`« Aucune falsification des données » relève justement de la communauté scientifique.`] },
    { id: 'c2', notion: 'cadre', enonce: r`Une étude est en <i>partial ethics</i>. Que lui manque-t-il pour atteindre <i>complete ethics</i> ?`, choix: [r`De bonnes pratiques envers la partie prenante qui manque`, r`Des pratiques irréprochables envers une seule partie prenante`, r`L'approbation de sa proposition par un comité d'éthique`], bonne: 0,
      pourquoi: [r`Partial : deux parties prenantes sur trois. Complete : les trois.`, r`Une seule partie prenante, c'est <i>selective ethics</i>, le niveau le plus bas.`, r`Les niveaux se définissent par les bonnes pratiques envers les parties prenantes, pas par une approbation.`] },
    { id: 'c3', notion: 'cadre', enonce: r`Laquelle de ces études est en <i>selective ethics</i> ?`, choix: [r`Elle protège ses participants, mais falsifie ses données pour aider à vendre un produit dangereux`, r`Elle protège ses participants et publie un rapport complet, mais sert à vendre un produit dangereux`, r`Elle est irréprochable envers la société et la communauté scientifique, mais oublie le consentement`], bonne: 0,
      pourquoi: [r`Une seule partie prenante est respectée (les participants) : selective.`, r`Participants et communauté scientifique sont respectés : deux sur trois, partial.`, r`Société et communauté scientifique : deux sur trois, partial.`] },
    { id: 'c4', notion: 'cadre', enonce: r`Pourquoi <i>selective ethics</i> est-il, d'après la flèche du schéma, le niveau le plus facile à atteindre ?`, choix: [r`Il suffit de bonnes pratiques envers une seule partie prenante`, r`Il ne concerne que les petites études, avec peu de participants`, r`Il n'exige pas de consentement éclairé`], bonne: 0,
      pourquoi: [r`Plus le nombre de parties prenantes à respecter augmente, plus le niveau est difficile : une (selective), deux (partial), trois (complete).`, r`Les niveaux ne dépendent pas de la taille de l'étude.`, r`Le consentement doit être obtenu pour toute collecte de données, quel que soit le niveau.`] },
    { id: 'c5', notion: 'cadre', enonce: r`Une étude informe et protège ses participants. Mais son rapport passe sous silence les résultats défavorables, et elle sert à promouvoir un produit dangereux. Quel niveau d'éthique atteint-elle ?`,
      choix: ['Selective ethics', 'Partial ethics', 'Complete ethics'], bonne: 0,
      pourquoi: [r`Bonnes pratiques envers les participants seulement : une partie prenante sur trois.`,
        r`Il faudrait de bonnes pratiques envers deux parties prenantes. Ici la communauté scientifique (rapport incomplet) et la société (produit dangereux) sont toutes deux lésées.`,
        r`<i>Complete ethics</i> exige les trois. Ici deux manquent.`] },
    { id: 'c6', notion: 'cadre', enonce: r`Sur le schéma des trois cercles, <i>complete ethics</i> correspond à :`,
      choix: [r`une zone où deux cercles seulement se recoupent`, r`la zone centrale où les trois cercles se recoupent`, r`une zone qui n'appartient qu'à un cercle`], bonne: 1,
      pourquoi: [r`Deux cercles qui se recoupent : deux parties prenantes, donc <i>partial ethics</i>.`,
        r`Le centre appartient aux trois cercles à la fois : de bonnes pratiques envers les trois parties prenantes.`,
        r`Un seul cercle : une seule partie prenante, donc <i>selective ethics</i>.`] },
    { id: 'c7', notion: 'cadre', enonce: r`Proposition 1 : la chaîne hôtelière collecte noms, adresses, téléphones et informations de paiement sans expliquer leur usage. Quelle partie prenante est d'abord lésée ?`, choix: [r`Les participants`, r`La communauté scientifique`, r`La société`], bonne: 0,
      pourquoi: [r`Les participants doivent être informés de l'utilisation et du traitement de leurs données (participation informée, protection de la vie privée).`, r`Rien n'indique une manipulation des données ou un rapport incomplet.`, r`Rien n'indique que l'étude nuise à d'autres êtres humains.`] },
    { id: 'c8', notion: 'cadre', enonce: r`Une étude ne manipule aucune donnée, rend un rapport complet et contribue à améliorer la société. Mais elle collecte ses données sans consentement des participants. Quel niveau atteint-elle ?`,
      choix: ['Partial ethics', 'Complete ethics', 'Selective ethics'], bonne: 0,
      pourquoi: [r`Bonnes pratiques envers la communauté scientifique et la société, pas envers les participants : deux sur trois.`,
        r`Sans consentement, les participants ne sont pas respectés. Il manque une partie prenante.`,
        r`<i>Selective</i> ne vaut que pour une seule partie prenante. Ici deux sont respectées.`] },
    { id: 'c9', notion: 'cadre', enonce: r`<i>Partial ethics</i> veut dire :`,
      choix: [r`des pratiques à moitié correctes envers chacune des trois parties prenantes`, r`de bonnes pratiques pendant une partie de l'étude seulement`, r`de bonnes pratiques envers deux parties prenantes sur trois`], bonne: 2,
      pourquoi: [r`Le niveau ne mesure pas un « à moitié ». Il compte le nombre de parties prenantes envers qui les pratiques sont bonnes.`,
        r`Le schéma ne découpe pas l'étude dans le temps. Il compte les parties prenantes.`,
        r`<i>Good practices toward two out of three stakeholders.</i>`] },
    { id: 'ct1', notion: 'cadre', trou: true, enonce: r`Les trois parties prenantes du schéma sont les participants, la société et la communauté ___.`,
      reponses: [['scientifique', 'de recherche', 'de la recherche', 'des chercheurs', 'de chercheurs']],
      pourquoi: r`<i>Participants</i>, <i>Society</i> et <i>Research community</i>, que le cours traduit par « communauté scientifique ».` },
    { id: 'ct2', notion: 'cadre', trou: true, enonce: r`De bonnes pratiques envers les trois parties prenantes à la fois : le schéma appelle ce niveau ___ ethics.`,
      reponses: [['complete', 'complète', 'complete ethics']],
      pourquoi: r`<i>Complete ethics</i> : <i>good practices toward all three stakeholders</i>.` },
    { id: 'ct3', notion: 'cadre', trou: true, enonce: r`De bonnes pratiques envers deux parties prenantes sur trois : le schéma appelle ce niveau ___ ethics.`,
      reponses: [['partial', 'partielle', 'partial ethics']],
      pourquoi: r`<i>Partial ethics</i> : <i>good practices toward two out of three stakeholders</i>.` },
    { id: 'ct4', notion: 'cadre', trou: true, enonce: r`Sur la flèche du schéma, le niveau le plus difficile à atteindre est ___ ethics, et le plus facile est ___ ethics.`,
      reponses: [['complete', 'complète'], ['selective', 'sélective']],
      pourquoi: r`<i>Complete ethics</i> est côté <i>harder to achieve</i>, <i>selective ethics</i> côté <i>easier to achieve</i>.` },
    { id: 'co1', notion: 'cadre', ouverte: true, enonce: r`Présentez les trois niveaux d'éthique du schéma vu en cours et indiquez lequel est le plus difficile à atteindre.`,
      modele: r`Le schéma distingue trois parties prenantes : les participants, la communauté scientifique et la société. <i>Complete ethics</i> désigne de bonnes pratiques envers les trois, <i>partial ethics</i> envers deux sur trois, et <i>selective ethics</i> envers une seule partie prenante précise. Le niveau le plus difficile à atteindre est <i>complete ethics</i>, le plus facile est <i>selective ethics</i>.`,
      attendu: [r`Les trois parties prenantes : participants, communauté scientifique, société.`, r`<i>Complete ethics</i> : les trois ; <i>partial ethics</i> : deux sur trois ; <i>selective ethics</i> : une seule.`, r`Le plus difficile à atteindre : <i>complete ethics</i>.`] },
    { id: 'co2', notion: 'cadre', ouverte: true, enonce: r`Un institut obtient le consentement de ses participants et protège leur anonymat. Il ne manipule aucune donnée et remet un rapport rigoureux et complet. Mais l'étude sert à lancer un produit dangereux pour la santé. Quel niveau d'éthique cette étude atteint-elle ? Justifiez.`,
      modele: r`L'étude atteint le niveau <i>partial ethics</i>. Elle a de bonnes pratiques envers les participants (consentement, anonymat) et envers la communauté scientifique (aucune manipulation, rapport rigoureux et complet). En revanche, elle ne respecte pas l'éthique envers la société, puisque la recherche ne devrait pas nuire à d'autres êtres humains, par exemple avec des produits dangereux.`,
      attendu: [r`Le niveau : <i>partial ethics</i>, soit deux parties prenantes sur trois.`, r`Les deux parties prenantes respectées : participants et communauté scientifique.`, r`La partie prenante lésée : la société (produit dangereux).`] },

    /* ------------------------- participants ------------------------- */
    { id: 'p1', notion: 'participants', enonce: r`Une école rend obligatoire la réponse à un questionnaire de marque pour valider un cours. Quel principe est heurté ?`, choix: ['La participation volontaire', 'La participation informée', 'La réduction des risques'], bonne: 0,
      pourquoi: [r`Les participants doivent être libres de participer ou non.`, r`Les participants peuvent être parfaitement informés et pourtant forcés : c'est la liberté qui manque.`, r`Aucun préjudice particulier n'est en jeu : le problème est l'obligation.`] },
    { id: 'p2', notion: 'participants', enonce: r`Un questionnaire indique son objectif et l'usage des données, mais ne dit nulle part aux répondants quels sont leurs droits. Quel principe est incomplet ?`, choix: ['La participation informée', 'L\'honnêteté', 'La réduction des risques'], bonne: 0,
      pourquoi: [r`Participation informée : les participants doivent être conscients de leurs droits, informés de l'utilisation des données et de l'objectif. Le premier point manque.`, r`L'honnêteté interdit d'utiliser la recherche pour vendre ou collecter des fonds.`, r`La réduction des risques porte sur la protection contre un préjudice.`] },
    { id: 'p3', notion: 'participants', enonce: r`Quelle phrase d'introduction applique le mieux la réduction du stress ?`, choix: [r`« Il n'y a pas de bonne ou de mauvaise réponse : votre avis compte, et vous pouvez passer une question. »`, r`« Vos réponses seront chiffrées et conservées sur un serveur protégé par mot de passe. »`, r`« Vous recevrez les résultats complets de l'étude à la fin de la collecte. »`], bonne: 0,
      pourquoi: [r`Importance accordée à la contribution, aucun jugement sur les réponses ou l'absence de réponse.`, r`C'est la protection de la vie privée et l'anonymat.`, r`Cette promesse touche à l'information des participants, pas à leur stress : elle ne dit rien du jugement porté sur leurs réponses.`] },
    { id: 'p4', notion: 'participants', enonce: r`Pendant un entretien, une personne refuse de répondre à une question. L'enquêteur soupire et lui dit que « tout le monde répond, d'habitude ». Quel principe est directement heurté ?`,
      choix: [r`La réduction du stress`, r`L'honnêteté`, r`La protection de la vie privée et anonymat`], bonne: 0,
      pourquoi: [r`Les participants ne doivent pas être jugés pour leurs réponses « ou leur absence de réponse ».`,
        r`L'honnêteté interdit d'utiliser la recherche pour vendre ou collecter des fonds. Rien de tel ici.`,
        r`Aucun nom n'est divulgué à un tiers : ce principe n'est pas en cause.`] },
    { id: 'p5', notion: 'participants', enonce: r`À la fin d'un « sondage sur vos habitudes d'assurance », l'enquêteur propose au répondant de souscrire un contrat. Quel principe est heurté ?`,
      choix: [r`La réduction du stress`, r`L'honnêteté`, r`La réduction des risques`], bonne: 1,
      pourquoi: [r`La réduction du stress concerne le jugement porté sur les réponses, pas une offre commerciale.`,
        r`L'utilisation de la recherche à des fins de vente est interdite.`,
        r`La réduction des risques vise à protéger d'un préjudice, surtout les populations vulnérables. Le problème ici est la vente déguisée en étude.`] },
    { id: 'p6', notion: 'participants', enonce: r`Un institut remet au client un fichier sans aucun nom, mais n'a jamais dit aux répondants comment leurs données seraient traitées. La protection de la vie privée est-elle respectée ?`, choix: [r`En partie seulement : il faut aussi informer du traitement des données`, r`Oui : ne pas divulguer les noms au client suffit à le respecter`, r`Non : un institut ne peut transmettre aucun résultat à son client`], bonne: 0,
      pourquoi: [r`Le principe impose deux choses : ne pas divulguer les noms à des tiers, et informer du traitement des données.`, r`C'est la moitié du principe seulement.`, r`Les résultats peuvent être remis au client ; ce sont les noms des répondants qui ne doivent pas l'être.`] },
    { id: 'p7', notion: 'participants', enonce: r`Une étude sur la consommation d'alcool interroge des personnes en cure de désintoxication. Quel principe demande ici une vigilance renforcée ?`, choix: ['La réduction des risques', 'L\'honnêteté', 'La participation volontaire'], bonne: 0,
      pourquoi: [r`Réfléchir aux risques et prévoir des garanties solides, « en particulier lorsqu'il s'agit de populations vulnérables ».`, r`Rien n'indique une vente ou une collecte de fonds.`, r`La liberté de participer reste due, mais le cours lie la vulnérabilité à la réduction des risques.`] },
    { id: 'p8', notion: 'participants', enonce: r`Proposition 1 : une chaîne hôtelière envoie un questionnaire de satisfaction qui recueille noms, adresses, téléphones et informations de paiement, sans expliquer comment ces informations seront utilisées. Avec les principes du cours, le comité d'éthique devrait :`,
      choix: [r`approuver : le questionnaire arrive après le départ, donc la participation est volontaire`, r`rejeter : les participants ne sont pas informés de l'utilisation de leurs données`, r`rejeter : une entreprise n'a pas le droit d'interroger ses propres clients`], bonne: 1,
      pourquoi: [r`La participation est peut-être volontaire, mais ce n'est pas le seul principe. Les participants doivent aussi être informés de l'utilisation des données.`,
        r`Participation informée et protection de la vie privée exigent d'expliquer l'utilisation et le traitement des données. Le questionnaire ne le fait pas.`,
        r`Rien dans le cours n'interdit de mesurer la satisfaction de ses clients. Le problème est le silence sur l'usage des données.`] },
    { id: 'p9', notion: 'participants', enonce: r`D'après la diapositive sur la participation informée, la divulgation complète :`,
      choix: [r`peut avoir lieu après la collecte des données`, r`doit toujours avoir lieu avant la première question`, r`n'a jamais lieu : l'objectif reste confidentiel`], bonne: 0,
      pourquoi: [r`C'est la précision ajoutée par la flèche de la diapositive.`,
        r`Le cours admet justement qu'elle ait lieu après la collecte des données.`,
        r`Les participants doivent être informés de l'objectif de l'étude. Seul le moment peut être repoussé.`] },
    { id: 'p10', notion: 'participants', enonce: r`Au bout de dix minutes d'un entretien prévu pour une heure, la personne veut arrêter. L'enquêteur lui demande d'abord de justifier sa décision. D'après le cours ?`, choix: [r`C'est contraire au cours : on peut se retirer à tout moment, sans avoir à se justifier`, r`C'est acceptable : la personne avait accepté de participer au départ`, r`C'est acceptable, tant que l'enquêteur ne juge pas sa réponse`], bonne: 0,
      pourquoi: [r`Participation volontaire : se retirer à tout moment. Le formulaire du cours ajoute « without having to justify yourself ».`, r`Accepter au départ n'empêche pas de se retirer ensuite.`, r`Exiger une justification est déjà une entrave au retrait.`] },
    { id: 'p11', notion: 'participants', enonce: r`Dans ce cours, le principe d'honnêteté envers les participants interdit :`,
      choix: [r`d'utiliser la recherche à des fins de vente ou de collecte de fonds`, r`de révéler l'objectif complet de l'étude après la collecte`, r`de poser des questions sur des sujets personnels`], bonne: 0,
      pourquoi: [r`C'est la définition exacte du principe.`,
        r`Le cours l'autorise : la divulgation complète peut avoir lieu après la collecte des données.`,
        r`Le cours n'interdit pas les sujets personnels. Il demande de réduire le stress et les risques et de protéger la vie privée.`] },
    { id: 'pt1', notion: 'participants', trou: true, enonce: r`Les participants sont libres de participer ou non, et de se retirer de l'étude à tout moment : c'est la participation ___.`,
      reponses: [['volontaire']],
      pourquoi: r`Participation volontaire. La participation informée porte, elle, sur les droits, l'utilisation des données et l'objectif.` },
    { id: 'pt2', notion: 'participants', trou: true, enonce: r`Les participants doivent être conscients de leurs droits, informés de l'utilisation des données et de l'objectif de l'étude : c'est la participation ___.`,
      reponses: [['informée']],
      pourquoi: r`Participation informée. La divulgation complète peut avoir lieu après la collecte des données.` },
    { id: 'pt3', notion: 'participants', trou: true, enonce: r`Réduction des risques : il faut des garanties solides pour protéger les participants de tout préjudice, en particulier lorsqu'il s'agit de populations ___.`,
      reponses: [['vulnérables', 'vulnérable']],
      pourquoi: r`Les populations vulnérables demandent une vigilance renforcée. La diapositive n'en donne pas la liste. Les étudiants de 16 à 17 ans de la proposition 3, des mineurs, en sont un cas.` },
    { id: 'pt4', notion: 'participants', trou: true, enonce: r`Les chercheurs ont l'obligation de ne pas divulguer les noms des répondants à des tiers, y compris les ___.`,
      reponses: [['clients', 'client']],
      pourquoi: r`Protection de la vie privée et anonymat : le client qui commande l'étude est un tiers comme un autre.` },
    { id: 'pt5', notion: 'participants', trou: true, enonce: r`Principe : « les participants ne seront pas jugés pour leurs réponses ou leur absence de réponse ». Nom du principe : réduction du ___.`,
      reponses: [['stress']],
      pourquoi: r`Réduction du stress. La réduction des risques, elle, protège d'un préjudice.` },
    { id: 'pt6', notion: 'participants', trou: true, enonce: r`L'utilisation de la recherche à des fins de vente ou de collecte de fonds est interdite : c'est le principe d'___.`,
      reponses: [['honnêteté']],
      pourquoi: r`Honnêteté : une étude ne sert ni à vendre, ni à collecter des fonds.` },
    { id: 'po1', notion: 'participants', ouverte: true, enonce: r`Citez quatre des six principes de l'éthique envers les participants et définissez chacun en une phrase.`,
      modele: r`Participation informée : les participants doivent être conscients de leurs droits, informés de l'utilisation des données et de l'objectif de l'étude. Participation volontaire : ils sont libres de participer ou non et de se retirer à tout moment. Protection de la vie privée et anonymat : les chercheurs ne divulguent pas les noms des répondants à des tiers, y compris les clients, et expliquent comment les données seront traitées. Honnêteté : l'utilisation de la recherche à des fins de vente ou de collecte de fonds est interdite.`,
      attendu: [r`Quatre principes parmi : participation informée, participation volontaire, réduction du stress, réduction des risques, protection de la vie privée et anonymat, honnêteté.`, r`Une définition juste pour chacun, avec le vocabulaire du cours.`, r`Pas de confusion entre « informée » (ce qu'on sait) et « volontaire » (ce qu'on est libre de faire).`] },
    { id: 'po2', notion: 'participants', ouverte: true, enonce: r`Une chaîne hôtelière souhaite évaluer la satisfaction de ses clients. Son questionnaire, envoyé après le départ, recueille les noms, adresses, numéros de téléphone et informations de paiement des participants, sans expliquer comment ces informations seront utilisées. En tant que membre du comité d'éthique, approuvez-vous ou rejetez-vous cette proposition ? Justifiez.`,
      modele: r`Je rejette la proposition en l'état. Le questionnaire collecte des données personnelles sans expliquer comment elles seront utilisées, ce qui est contraire à la participation informée : les participants doivent être informés de l'utilisation des données. Cela heurte aussi la protection de la vie privée et anonymat, qui impose d'informer les participants de la manière dont les données seront traitées. L'étude deviendrait acceptable avec un consentement éclairé qui explique l'usage et le traitement des données. (Les diapositives ne donnent pas le verdict, discuté en classe : ce qui compte est de justifier par ces principes.)`,
      attendu: [r`Une décision claire : rejeter (en l'état).`, r`La participation informée : informés de l'utilisation des données.`, r`La protection de la vie privée et anonymat : informés de la manière dont les données seront traitées.`, r`Une piste de correction : expliquer l'usage des données, obtenir un consentement éclairé.`] },
    { id: 'po3', notion: 'participants', ouverte: true, enonce: r`Quelle différence faites-vous entre la réduction du stress et la réduction des risques ?`,
      modele: r`La réduction du stress concerne le ressenti du participant : il doit avoir la certitude que le chercheur accorde de l'importance à sa contribution et qu'il ne sera pas jugé pour ses réponses ou son absence de réponse. La réduction des risques concerne un préjudice possible : le chercheur doit réfléchir attentivement aux risques et mettre en place des garanties solides pour protéger les participants, en particulier les populations vulnérables.`,
      attendu: [r`Stress : importance accordée à la contribution, absence de jugement sur les réponses ou l'absence de réponse.`, r`Risques : réfléchir aux risques possibles, garanties solides contre tout préjudice.`, r`La mention des populations vulnérables.`] },

    /* ------------------------- consentement ------------------------- */
    { id: 'k1', notion: 'consentement', enonce: r`Avant la première question, un texte présente l'étude, l'usage des données et les droits du répondant, qui coche « I freely agree to take part » pour continuer. Quels principes ce dispositif sert-il le plus directement ?`, choix: [r`La participation informée et la participation volontaire`, r`L'honnêteté et la réduction des risques`, r`La réduction du stress et l'honnêteté`], bonne: 0,
      pourquoi: [r`Le consentement éclairé informe (objectif, données, droits) et recueille un accord libre.`, r`Rien ici ne concerne la vente ni un préjudice particulier.`, r`Le texte n'aborde ni le jugement des réponses ni la vente.`] },
    { id: 'k2', notion: 'consentement', enonce: r`Une marque mène cinq entretiens informels avec des clients en boutique, sans questionnaire écrit. Faut-il un consentement éclairé ?`, choix: [r`Oui : il doit être obtenu pour toute collecte de données`, r`Non : il ne concerne que les questionnaires en ligne`, r`Non : avec moins de dix participants, il n'est pas requis`], bonne: 0,
      pourquoi: [r`Le cours ne fait aucune exception : toute collecte de données.`, r`Le format de collecte ne change rien.`, r`Le cours ne fixe aucun seuil de taille.`] },
    { id: 'k3', notion: 'consentement', enonce: r`Dans l'exemple du cours, à quel moment la question de consentement est-elle posée ?`,
      choix: [r`À la fin du questionnaire, après la dernière question`, r`Seulement si le répondant donne son nom`, r`Avant de commencer le questionnaire`], bonne: 2,
      pourquoi: [r`La question commence par « Before we begin » : elle vient avant.`,
        r`Elle est posée à tous les répondants, sans condition.`,
        r`« Before we begin, we need your consent to participate in this research project. »`] },
    { id: 'k4', notion: 'consentement', enonce: r`Le formulaire dit : « you remain free to choose not to answer any of them or to terminate your participation at any time, without having to justify yourself ». Quel principe cette phrase applique-t-elle ?`,
      choix: [r`La participation volontaire`, r`L'honnêteté`, r`La réduction des risques`], bonne: 0,
      pourquoi: [r`Libre de participer ou non, et de se retirer de l'étude à tout moment.`,
        r`L'honnêteté interdit la vente et la collecte de fonds sous couvert de recherche.`,
        r`La réduction des risques parle de garanties contre un préjudice, pas de la liberté d'arrêter.`] },
    { id: 'k5', notion: 'consentement', enonce: r`Le formulaire dit : « The collected data will be stored in encrypted files that will be protected by a password that only researchers will have access to. » Quel principe cette phrase applique-t-elle ?`,
      choix: [r`La participation volontaire`, r`La protection de la vie privée et anonymat`, r`L'honnêteté`], bonne: 1,
      pourquoi: [r`La participation volontaire concerne la liberté de participer et de se retirer.`,
        r`Les participants doivent être informés de la manière dont les données seront traitées, et leurs noms ne sont pas divulgués à des tiers.`,
        r`L'honnêteté concerne la vente et la collecte de fonds, pas le stockage des données.`] },
    { id: 'k6', notion: 'consentement', enonce: r`Dans le formulaire donné en exemple, que deviennent les données personnelles ?`,
      choix: [r`Elles sont conservées sans limite de durée`, r`Elles sont transmises au client à la fin du projet`, r`Elles sont détruites sept ans après la fin du projet`], bonne: 2,
      pourquoi: [r`Le formulaire fixe une durée : sept ans après la fin du projet.`,
        r`Seuls les chercheurs ont accès aux fichiers. Les noms ne sont pas divulgués à des tiers, clients compris.`,
        r`« Personal data will be destroyed seven (7) years after the end of the project. »`] },
    { id: 'k7', notion: 'consentement', enonce: r`Proposition 3 : une entreprise de boissons veut interroger des étudiants de 16 à 17 ans sur leur consommation de boissons énergisantes. Quel élément appelle le principe de réduction des risques ?`,
      choix: [r`L'âge des participants : une population vulnérable`, r`Le fait que l'étude soit un entretien et non un questionnaire`, r`Le fait que l'étude soit commandée par une entreprise`], bonne: 0,
      pourquoi: [r`La réduction des risques exige des garanties solides, « en particulier lorsqu'il s'agit de populations vulnérables ».`,
        r`Le cours ne lie pas la réduction des risques à une technique de collecte.`,
        r`Une étude commandée par une entreprise n'a rien d'anormal : c'est le cas de la plupart des études de marché.`] },
    { id: 'k8', notion: 'consentement', enonce: r`Proposition 3 : « Les participants ne recevront aucune information sur l'objectif de l'étude avant la fin de l'entretien. » Quel principe du cours traite de l'information sur l'objectif de l'étude et du moment où elle est donnée ?`,
      choix: [r`La participation volontaire`, r`La participation informée`, r`L'honnêteté`], bonne: 1,
      pourquoi: [r`La participation volontaire concerne la liberté de participer ou non et de se retirer, pas ce que le participant sait.`,
        r`Les participants doivent être « informés de l'objectif de l'étude », et la divulgation complète peut avoir lieu après la collecte des données. C'est ce principe qu'il faut citer pour discuter ce point de la proposition 3.`,
        r`Dans ce cours, l'honnêteté interdit d'utiliser la recherche à des fins de vente ou de collecte de fonds. Elle ne parle pas de l'objectif de l'étude.`] },
    { id: 'k9', notion: 'consentement', enonce: r`Un questionnaire commence directement par les questions. À la toute fin, il explique l'objectif et demande : « Acceptez-vous que vos réponses soient utilisées ? » Qu'en dis-tu ?`, choix: [r`Le consentement arrive trop tard : dans l'exemple du cours, il est recueilli avant de commencer`, r`C'est conforme : la divulgation complète peut avoir lieu après la collecte`, r`C'est conforme, à condition que les réponses restent anonymes`], bonne: 0,
      pourquoi: [r`La divulgation complète de l'objectif peut attendre la fin, mais l'accord du participant se recueille avant la première question.`, r`Piège : c'est l'objectif complet qui peut être révélé après, pas le consentement qui peut être demandé après.`, r`L'anonymat ne remplace pas le consentement.`] },
    { id: 'k10', notion: 'consentement', enonce: r`Dans l'exemple du cours, comment le participant donne-t-il son consentement ?`,
      choix: [r`En envoyant un e-mail de confirmation au chercheur`, r`En allant jusqu'au bout du questionnaire`, r`En cochant la case « I freely agree to take part in this project »`], bonne: 2,
      pourquoi: [r`Le formulaire ne demande aucun e-mail : tout se passe dans le questionnaire.`,
        r`Finir le questionnaire ne vaut pas consentement. L'accord est demandé explicitement, avant de commencer.`,
        r`Une case à cocher, placée avant les questions : le participant déclare avoir lu et accepter librement.`] },
    { id: 'kt1', notion: 'consentement', trou: true, enonce: r`L'outil essentiel pour informer les participants, à obtenir pour toute collecte de données, est le consentement ___.`,
      reponses: [['éclairé', 'informé']],
      pourquoi: r`Le consentement éclairé est un outil essentiel pour informer les participants : il DOIT être obtenu pour toute collecte de données.` },
    { id: 'kt2', notion: 'consentement', trou: true, enonce: r`D'après le cours, la divulgation complète peut avoir lieu ___ la collecte des données.`,
      reponses: [['après', 'à la fin de']],
      pourquoi: r`La divulgation complète peut avoir lieu après la collecte des données. Le consentement, lui, se recueille avant de commencer.` },
    { id: 'kt3', notion: 'consentement', trou: true, enonce: r`Dans le formulaire du cours, les données personnelles sont détruites ___ ans après la fin du projet.`,
      reponses: [['7', 'sept']],
      pourquoi: r`« Personal data will be destroyed seven (7) years after the end of the project. »` },
    { id: 'kt4', notion: 'consentement', trou: true, enonce: r`Dans le formulaire du cours, le participant peut mettre fin à sa participation à tout moment, sans avoir à se ___.`,
      reponses: [['justifier']],
      pourquoi: r`« … at any time, without having to justify yourself » : c'est la participation volontaire mise en pratique.` },
    { id: 'kt5', notion: 'consentement', trou: true, enonce: r`Proposition 3 : interroger des mineurs de 16 à 17 ans, population vulnérable, demande des garanties solides. C'est le principe de réduction des ___.`,
      reponses: [['risques', 'risque']],
      pourquoi: r`Réduction des risques : des garanties solides pour protéger les participants de tout préjudice, en particulier lorsqu'il s'agit de populations vulnérables.` },
    { id: 'ko1', notion: 'consentement', ouverte: true, enonce: r`Qu'est-ce que le consentement éclairé, quand faut-il l'obtenir et que contient le formulaire donné en exemple dans le cours ?`,
      modele: r`Le consentement éclairé est un outil essentiel pour informer les participants : il doit être obtenu pour toute collecte de données. Dans l'exemple du cours, le formulaire explique en quoi consiste la participation, rappelle que le participant est libre de ne pas répondre ou d'arrêter à tout moment sans se justifier, et décrit le stockage des données (fichiers chiffrés, accès réservé aux chercheurs, destruction après sept ans). Le participant coche ensuite une case indiquant qu'il a lu ces informations et qu'il accepte librement de participer.`,
      attendu: [r`La définition : un outil essentiel pour informer les participants.`, r`L'obligation : il doit être obtenu pour <b>toute</b> collecte de données.`, r`Le contenu : nature de la participation, liberté de ne pas répondre ou d'arrêter, traitement et protection des données.`, r`L'accord explicite, avant de commencer (case à cocher).`] },
    { id: 'ko2', notion: 'consentement', ouverte: true, enonce: r`Une entreprise de boissons souhaite interroger des étudiants âgés de 16 à 17 ans sur leur consommation de boissons énergisantes. Les participants ne recevront aucune information sur l'objectif de l'étude avant la fin de l'entretien. En tant que membre du comité d'éthique, approuvez-vous ou rejetez-vous cette proposition ? Justifiez.`,
      modele: r`Je rejette la proposition en l'état. Les participants ont 16 à 17 ans : c'est une population vulnérable, et la réduction des risques exige des garanties solides que la proposition ne prévoit pas. Révéler l'objectif seulement à la fin peut s'admettre, puisque la divulgation complète peut avoir lieu après la collecte des données. Mais le consentement éclairé doit être obtenu pour toute collecte de données, et les participants doivent rester conscients de leurs droits et informés de l'utilisation de leurs données. (Les diapositives ne donnent pas le verdict, discuté en classe : ce qui compte est de justifier par ces principes.)`,
      attendu: [r`Une décision claire : rejeter en l'état (ou n'approuver que sous conditions).`, r`La réduction des risques : population vulnérable, garanties solides nécessaires.`, r`La nuance sur l'objectif : la divulgation complète peut avoir lieu après la collecte des données.`, r`Le consentement éclairé, obligatoire pour toute collecte de données.`] },

    /* --------------------------- societe --------------------------- */
    { id: 's1', notion: 'societe', enonce: r`Laquelle de ces règles relève de l'éthique envers la société ?`,
      choix: [r`La recherche devrait contribuer à l'amélioration de la société`, r`Aucune falsification des données`, r`Les participants sont libres de se retirer à tout moment`], bonne: 0,
      pourquoi: [r`C'est le premier des deux points de l'éthique envers la société.`,
        r`Cette règle relève de l'éthique envers la communauté scientifique.`,
        r`C'est la participation volontaire, un principe de l'éthique envers les participants.`] },
    { id: 's2', notion: 'societe', enonce: r`Laquelle de ces règles relève de l'éthique envers la communauté scientifique ?`,
      choix: [r`La recherche ne devrait pas nuire à d'autres êtres humains`, r`Un rapport rigoureux et complet des résultats`, r`Les participants ne seront pas jugés pour leurs réponses`], bonne: 1,
      pourquoi: [r`Cette règle relève de l'éthique envers la société.`,
        r`Avec « aucune manipulation » et « aucune falsification » des données, c'est le troisième point dû à la communauté scientifique.`,
        r`C'est la réduction du stress, envers les participants.`] },
    { id: 's3', notion: 'societe', enonce: r`Proposition 2 : une entreprise a commandé une étude sur ses produits, dont les résultats « sont censés mettre en avant uniquement les aspects positifs ». Avec les principes du cours, le comité d'éthique devrait :`,
      choix: [r`approuver : l'entreprise paie l'étude, elle choisit ce qui est publié`, r`approuver : aucun participant n'est lésé`, r`rejeter : le rapport ne serait ni rigoureux ni complet`], bonne: 2,
      pourquoi: [r`Le client choisit le sujet, pas les résultats. Le cours exige un rapport complet.`,
        r`Les participants ne sont pas la seule partie prenante. Ici c'est la communauté scientifique qui est lésée.`,
        r`Ne montrer que le positif contredit « un rapport rigoureux et complet des résultats ».`] },
    { id: 's4', notion: 'societe', enonce: r`Quels exemples le cours cite-t-il pour illustrer une recherche qui nuit à d'autres êtres humains ?`,
      choix: [r`La discrimination et les produits dangereux`, r`La manipulation et la falsification des données`, r`Le stress et le jugement des participants`], bonne: 0,
      pourquoi: [r`« La recherche ne devrait pas nuire à d'autres êtres humains (discrimination, produits dangereux, etc.). »`,
        r`Ces deux fautes concernent la communauté scientifique, pas la règle « ne pas nuire ».`,
        r`Ces notions concernent la réduction du stress, envers les participants.`] },
    { id: 's5', notion: 'societe', enonce: r`Un chargé d'études modifie quelques réponses dans son fichier pour obtenir le résultat attendu. D'après le cours, cette faute relève de l'éthique envers :`,
      choix: [r`la société`, r`la communauté scientifique`, r`le client`], bonne: 1,
      pourquoi: [r`L'éthique envers la société porte sur les effets de la recherche : améliorer la société, ne pas nuire.`,
        r`« Aucune manipulation des données, aucune falsification des données » : ces deux règles sont dues à la communauté scientifique.`,
        r`Le client n'est pas une des trois parties prenantes du schéma.`] },
    { id: 's6', notion: 'societe', enonce: r`Un analyste retire de son rapport un graphique défavorable au client, sans modifier aucune donnée. Est-ce un manquement ?`, choix: [r`Oui, envers la communauté scientifique : le rapport doit être rigoureux et complet`, r`Non : seules la manipulation et la falsification des données sont des fautes`, r`Oui, mais envers les participants : leurs réponses sont ignorées`], bonne: 0,
      pourquoi: [r`Un rapport « complet » présente aussi les résultats négatifs.`, r`Le cours cite aussi le rapport rigoureux et complet, à côté de l'absence de manipulation.`, r`Retirer un graphique ne lèse pas les participants : c'est le rapport, donc la communauté scientifique, qui est en cause.`] },
    { id: 's7', notion: 'societe', enonce: r`Une étude est menée pour repérer les personnes d'une certaine origine afin de les exclure d'une offre. Les répondants ont donné leur consentement et les données sont exactes. Quelle partie prenante est lésée ?`,
      choix: [r`La société : la recherche ne devrait pas nuire à d'autres êtres humains`, r`La communauté scientifique : les données sont falsifiées`, r`Aucune : le consentement des répondants suffit`], bonne: 0,
      pourquoi: [r`La discrimination est le premier exemple cité par le cours de recherche qui nuit à d'autres êtres humains.`,
        r`L'énoncé précise que les données sont exactes : il n'y a ni manipulation ni falsification.`,
        r`Le consentement règle l'éthique envers les participants. Il reste deux autres parties prenantes.`] },
    { id: 's8', notion: 'societe', enonce: r`Lequel de ces points ne fait PAS partie de l'éthique envers la communauté scientifique ?`,
      choix: [r`Aucune manipulation des données`, r`La participation informée`, r`Un rapport rigoureux et complet des résultats`], bonne: 1,
      pourquoi: [r`C'est bien un des trois points dus à la communauté scientifique.`,
        r`La participation informée est un principe de l'éthique envers les participants.`,
        r`C'est bien un des trois points dus à la communauté scientifique.`] },
    { id: 's9', notion: 'societe', enonce: r`Dans la situation de la proposition 2, un rapport « complet » est un rapport qui :`,
      choix: [r`donne les noms de tous les répondants`, r`dépasse un certain nombre de pages`, r`présente aussi les résultats négatifs`], bonne: 2,
      pourquoi: [r`Surtout pas : les noms des répondants ne sont pas divulgués à des tiers.`,
        r`« Complet » ne parle pas de longueur, mais de ne rien cacher des résultats.`,
        r`Complet veut dire que tous les résultats y figurent, pas seulement ceux qui arrangent le client.`] },
    { id: 'st1', notion: 'societe', trou: true, enonce: r`Envers la communauté scientifique : aucune manipulation des données, aucune ___ des données, un rapport rigoureux et complet des résultats.`,
      reponses: [['falsification']],
      pourquoi: r`Les trois points : aucune manipulation, aucune falsification, un rapport rigoureux et complet.` },
    { id: 'st2', notion: 'societe', trou: true, enonce: r`Envers la communauté scientifique, le cours demande un rapport rigoureux et ___ des résultats.`,
      reponses: [['complet']],
      pourquoi: r`Rigoureux et complet : c'est ce mot qui condamne une étude censée ne montrer que le positif.` },
    { id: 'st3', notion: 'societe', trou: true, enonce: r`Envers la société : la recherche devrait contribuer à l'___ de la société.`,
      reponses: [['amélioration']],
      pourquoi: r`La recherche devrait contribuer à l'amélioration de la société, et ne pas nuire à d'autres êtres humains.` },
    { id: 'st4', notion: 'societe', trou: true, enonce: r`La recherche ne devrait pas nuire à d'autres êtres humains. Le cours cite deux exemples : la ___ et les produits dangereux.`,
      reponses: [['discrimination', 'discriminations']],
      pourquoi: r`« (discrimination, produits dangereux, etc.) » : les deux exemples de l'éthique envers la société.` },
    { id: 'st5', notion: 'societe', trou: true, enonce: r`Règle : « Aucune manipulation des données ». Partie prenante concernée : la ___ scientifique.`,
      reponses: [['communauté']],
      pourquoi: r`Manipulation, falsification et rapport complet : trois règles dues à la communauté scientifique.` },
    { id: 'so1', notion: 'societe', ouverte: true, enonce: r`Que demande l'éthique envers la société et envers la communauté scientifique ?`,
      modele: r`Envers la société, la recherche devrait contribuer à l'amélioration de la société et ne devrait pas nuire à d'autres êtres humains, par exemple par la discrimination ou des produits dangereux. Envers la communauté scientifique, elle exige de ne pas manipuler les données, de ne pas les falsifier, et de rendre un rapport rigoureux et complet des résultats.`,
      attendu: [r`Société : contribuer à l'amélioration de la société.`, r`Société : ne pas nuire à d'autres êtres humains (discrimination, produits dangereux).`, r`Communauté scientifique : aucune manipulation, aucune falsification des données.`, r`Communauté scientifique : un rapport rigoureux et complet des résultats.`] },
    { id: 'so2', notion: 'societe', ouverte: true, enonce: r`Une entreprise a commandé une étude sur ses produits. Les résultats sont censés mettre en avant uniquement les aspects positifs. En tant que membre du comité d'éthique, approuvez-vous ou rejetez-vous cette proposition ? Justifiez.`,
      modele: r`Je rejette la proposition. L'éthique envers la communauté scientifique exige un rapport rigoureux et complet des résultats, sans manipulation des données. Une étude dont les résultats doivent montrer uniquement les aspects positifs est incomplète par construction : sa conclusion est fixée avant la collecte. Elle ne peut donc pas éclairer honnêtement une décision. (Les diapositives ne donnent pas le verdict, discuté en classe : ce qui compte est de justifier par ce principe.)`,
      attendu: [r`Une décision claire : rejeter.`, r`La partie prenante lésée : la communauté scientifique.`, r`Le principe cité : un rapport rigoureux et <b>complet</b> des résultats (sans manipulation des données).`, r`L'idée que le résultat ne peut pas être décidé à l'avance.`] },
  ],
};
