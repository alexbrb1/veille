// Séance 6 : gestion des ventes, de la motivation des commerciaux à la performance, en passant par la rémunération.
// Source : FR_Séance_6_Satisfaction_Motivation_Coaching (35 diapositives) et Séance 6_Readings_Exercises_Cases FR.
const r = String.raw;

export default {
  id: 'management',
  nom: 'Gestion des ventes',
  quoi: "Motiver les commerciaux, mesurer leur performance, les rémunérer.",
  figure: 'barres',
  notions: [
    /* ------------------------------------------------------------------ */
    {
      id: 'enjeux', nom: 'Enjeux et définition de la motivation',
      etapes: [
        { titre: 'La dimension humaine de la force de vente',
          texte: r`<p class="idee">Une force de vente, ce sont d'abord des personnes. Cette séance explique comment les motiver, les faire progresser et les payer.</p>
            <p>Le prof range toute la séance sous un titre : « L'intégration de la dimension humaine de la force de vente ». Clique sur chaque sujet pour voir où il est traité.</p>`,
          visuel: { type: 'schema', forme: 'etapes', titre: 'Les cinq sujets de la séance', items: [
            { nom: 'Motivation des commerciaux', detail: r`Sa définition, et pourquoi elle compte : le taux de rotation et les causes de démission.` },
            { nom: 'Les déterminants de la motivation des commerciaux', detail: r`Facteurs d'hygiène et facteurs de motivation, stimulants extrinsèques et intrinsèques.` },
            { nom: r`Les théories de motivation et les implications pour l'animation de la force de vente`, detail: r`Maslow, Herzberg, puis la théorie VIE de Vroom.` },
            { nom: 'Comment améliorer la performance des commerciaux par coaching ?', detail: r`Les deux leviers (compétence, mobilisation), le coaching, les étapes de la carrière, les indicateurs.` },
            { nom: 'Rémunération', detail: r`Salaire fixe, incitatifs variables, concours de vente, avantages distinctifs, plans mixtes.` },
          ] } },
        { titre: 'Six moteurs du changement',
          texte: r`<p class="idee">La vente et la gestion des ventes changent. Le cours cite six moteurs de ce changement (source : Johnston & Marshall, 2021).</p>
            <p>Les titres sont ceux de la diapositive. Le détail est une reformulation simple pour t'aider.</p>
            <p class="note">Pour les retenir : trois moteurs regardent le client et l'organisation (relations, structures, technologies), trois regardent le commercial et son manager (engagement, style de management, évaluation).</p>`,
          visuel: { type: 'schema', forme: 'etapes', titre: 'Les moteurs du changement dans la vente et la gestion de ventes', items: [
            { nom: 'Établir des relations clients durables', detail: r`En clair : on ne cherche plus la vente d'un jour, mais une relation qui dure.` },
            { nom: 'Mettre en place des structures organisationnelles commerciales adaptables aux besoins des clients', detail: r`En clair : l'organisation commerciale se règle sur le client, pas l'inverse.` },
            { nom: r`Renforcer l'appropriation des tâches et l'engagement des commerciaux`, detail: r`En clair : le commercial doit se sentir responsable de son travail et s'y engager.` },
            { nom: r`Faire évoluer le style de management d'une approche directive vers une approche d'accompagnement`, detail: r`En clair : le manager donne moins d'ordres et accompagne davantage. C'est l'idée du coaching.` },
            { nom: 'Tirer parti des technologies disponibles pour favoriser la réussite commerciale', detail: r`En clair : utiliser les outils disponibles au service de la vente.` },
            { nom: r`Mieux intégrer l'évaluation des performances des commerciaux`, detail: r`En clair : l'évaluation fait partie du management de l'équipe (voir les indicateurs, plus loin).` },
          ] } },
        { titre: 'Trois réponses de la gestion de ventes',
          texte: r`<p>Face à ces changements, la gestion de ventes apporte trois réponses (source : Ingram et al., 2024).</p>
            <div class="regle"><b>Réponses de la gestion de ventes :</b> créer de la valeur pour le client, augmenter la productivité commerciale, améliorer le leadership commercial.</div>
            <div class="piege"><b>Piège.</b> Ne mélange pas les deux listes. Les <b>six moteurs</b> disent ce qui change. Les <b>trois réponses</b> disent ce que la gestion de ventes vise en retour.</div>`,
          visuel: { type: 'schema', forme: 'colonnes', items: [
            { nom: 'Six moteurs du changement (Johnston & Marshall, 2021)', points: ['Relations clients durables', 'Structures adaptables aux besoins des clients', 'Appropriation des tâches et engagement des commerciaux', r`Management : du directif vers l'accompagnement`, 'Technologies disponibles', r`Évaluation des performances mieux intégrée`] },
            { nom: 'Trois réponses (Ingram et al., 2024)', points: ['Créer de la valeur pour le client', 'Augmenter la productivité commerciale', 'Améliorer le leadership commercial'] },
          ] } },
        { titre: 'Pourquoi les salariés démissionnent',
          texte: r`<p class="idee">La première cause de démission n'est pas le salaire : c'est le supérieur direct.</p>
            <p>Le cours pose une problématique de la gestion de la force de vente : <b>le taux de rotation de la force de vente et son impact sur le climat de travail</b>. D'où la question : quelles sont les principales causes de démission en entreprise ?</p>
            <p>Réponse du SARATOGA Institute, sur un panel de 19 700 salariés ayant démissionné :</p>
            <p class="note">Additionne les trois premières causes : 33 + 20 + 19 = 72 %. Près de trois démissions sur quatre tiennent au manager, au travail lui-même et aux perspectives. L'envie d'une plus forte rémunération n'arrive qu'en quatrième position, avec 12 %.</p>`,
          visuel: { type: 'schema', forme: 'etapes', titre: 'Les causes de démission, de la plus citée à la moins citée', items: [
            { nom: 'Mauvaises relations avec supérieur direct : 33 %', detail: r`La première cause. Un tiers des démissions.` },
            { nom: 'Insatisfactions liées au travail : 20 %', detail: r`La deuxième cause.` },
            { nom: r`Absence de perspectives d'évolution : 19 %`, detail: r`La troisième cause, presque à égalité avec la deuxième.` },
            { nom: r`Envie d'une plus forte rémunération : 12 %`, detail: r`Seulement la quatrième cause.` },
            { nom: 'Autres raisons professionnelles : 11 %', detail: r`La cinquième cause.` },
            { nom: 'Motifs personnels : 5 %', detail: r`La dernière cause.` },
          ] } },
        { titre: 'La définition de la motivation',
          texte: r`<div class="regle"><b>La motivation</b> se définit comme le niveau d'effort qu'un commercial est prêt à fournir dans chacune des activités ou des tâches associées à sa fonction.</div>
            <p>Le cours ajoute : la somme des efforts déployés par ce commercial pour des activités de vente doit en principe correspondre aux résultats escomptés.</p>
            <p>Retiens les deux mots : la motivation est un <b>niveau d'effort</b>, et cet effort doit se retrouver dans les <b>résultats</b>.</p>
            <div class="piege"><b>Piège.</b> La motivation n'est pas le résultat obtenu. C'est l'effort que le commercial est <b>prêt à fournir</b>.</div>
            <p class="note">La diapositive suivante renvoie à une courte vidéo HBR, « The Explainer: One More Time, How Do You Motivate Employees? ». Son contenu n'est pas sur les diapositives.</p>` },
        { titre: 'À toi',
          question: { enonce: r`D'après l'étude du SARATOGA Institute, la première cause de démission est :`, choix: [r`l'envie d'une plus forte rémunération`, 'les mauvaises relations avec le supérieur direct', r`l'absence de perspectives d'évolution`], bonne: 1,
            pourquoi: [r`La rémunération ne pèse que 12 % : c'est la quatrième cause.`,
              r`33 % des démissions : c'est la première cause, loin devant le salaire.`,
              r`C'est la troisième cause, avec 19 %.`] } },
      ],
      formules: [
        { titre: 'Motivation', quand: r`Le niveau d'effort qu'un commercial est prêt à fournir dans chacune des activités ou des tâches associées à sa fonction. La somme des efforts déployés doit en principe correspondre aux résultats escomptés.`, mots: 'motivation définition effort résultats escomptés' },
        { titre: 'Les six moteurs du changement', quand: r`Établir des relations clients durables ; structures organisationnelles commerciales adaptables aux besoins des clients ; appropriation des tâches et engagement des commerciaux ; management d'une approche directive vers une approche d'accompagnement ; tirer parti des technologies disponibles ; mieux intégrer l'évaluation des performances (Johnston & Marshall, 2021).`, mots: 'moteurs changement vente gestion de ventes Johnston Marshall' },
        { titre: 'Les trois réponses de la gestion de ventes', quand: r`Créer de la valeur pour le client ; augmenter la productivité commerciale ; améliorer le leadership commercial (Ingram et al., 2024).`, mots: 'réponses gestion de ventes Ingram valeur productivité leadership' },
        { titre: 'Les causes de démission', quand: r`Mauvaises relations avec supérieur direct 33 % ; insatisfactions liées au travail 20 % ; absence de perspectives d'évolution 19 % ; envie d'une plus forte rémunération 12 % ; autres raisons professionnelles 11 % ; motifs personnels 5 % (SARATOGA Institute, 19 700 salariés ayant démissionné).`, mots: 'démission causes saratoga turnover rotation chiffres' },
        { titre: 'Taux de rotation', quand: r`Problématique de la gestion de la force de vente : le taux de rotation de la force de vente et son impact sur le climat de travail.`, mots: 'taux de rotation turnover climat de travail problématique' },
      ],
      cartes: [
        { recto: r`Comment le cours définit-il la motivation ?`, verso: r`Le niveau d'effort qu'un commercial est prêt à fournir dans chacune des activités ou des tâches associées à sa fonction.` },
        { recto: r`Quelle est la première cause de démission, et son poids ?`, verso: r`Les mauvaises relations avec le supérieur direct : 33 %.` },
        { recto: r`Quel poids a « l'envie d'une plus forte rémunération » dans les démissions ?`, verso: r`12 %, la quatrième cause seulement.` },
        { recto: r`Récite les six causes de démission avec leurs chiffres.`, verso: r`Supérieur direct 33 %, insatisfactions liées au travail 20 %, absence de perspectives d'évolution 19 %, rémunération 12 %, autres raisons professionnelles 11 %, motifs personnels 5 %.` },
        { recto: r`Quelles sont les trois réponses de la gestion de ventes ?`, verso: r`Créer de la valeur pour le client, augmenter la productivité commerciale, améliorer le leadership commercial.` },
        { recto: r`Cite les six moteurs du changement.`, verso: r`Relations clients durables ; structures adaptables aux besoins des clients ; appropriation des tâches et engagement ; management du directif vers l'accompagnement ; technologies disponibles ; évaluation des performances mieux intégrée.` },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'besoins', nom: 'Maslow et Herzberg',
      etapes: [
        { titre: r`Le besoin, moteur de l'action`,
          texte: r`<p class="idee">On agit pour satisfaire un besoin. Pour motiver quelqu'un, il faut donc savoir quel besoin il cherche à combler.</p>
            <div class="regle">Le besoin est le <b>moteur</b> des actions humaines.<br>La satisfaction des besoins de niveau inférieur est une source de motivation pour <b>atteindre la satisfaction des besoins de niveau supérieur</b>.</div>
            <p>Autrement dit, on monte : une fois un niveau satisfait, on vise le suivant.</p>` },
        { titre: 'La pyramide de Maslow',
          texte: r`<p>A. Maslow classe les besoins en cinq niveaux. Le schéma montre le sommet en premier, comme sur la diapositive. Clique sur chaque niveau pour lire ce qu'il contient.</p>
            <p class="note">De la base au sommet : Physiologiques, Sécurité, Liens sociaux, Ego, Accomplissement. Initiales P, S, L, E, A : « Pour Se Lancer, Encore Avancer ».</p>`,
          visuel: { type: 'schema', forme: 'pyramide', titre: 'Les besoins selon A. Maslow', choisi: 4, items: [
            { nom: 'Accomplissement', detail: r`Besoin de réaliser tout son potentiel. Être créatif (au sens noble du terme). Se dépasser (notion de défi, challenge).` },
            { nom: 'Ego', detail: r`Peut être divisé en deux : estime de soi-même (amour-propre) et estime des autres (réputation).` },
            { nom: 'Liens sociaux', detail: r`Vie en société (acceptation). Amitié (à donner et à recevoir). Amour (à donner et à recevoir).` },
            { nom: 'Sécurité', detail: r`Protection contre : la menace, la privation, le danger.` },
            { nom: 'Physiologiques', detail: r`Protection contre les éléments. Repos, exercice. Nourriture.` },
          ] } },
        { titre: 'Herzberg : deux familles de facteurs',
          texte: r`<p class="idee">F. Herzberg sépare ce qui rend mécontent quand ça manque, et ce qui motive quand c'est là.</p>
            <p>Sa théorie s'appelle la <b>« théorie de la motivation et de l'hygiène »</b>, ou <b>théorie des deux facteurs</b>.</p>
            <div class="regle">L'absence des <b>facteurs d'hygiène</b> entraîne l'insatisfaction : « l'absence FAIT MAL ».<br>La présence des <b>facteurs de motivation</b> entraîne la satisfaction et la motivation : « la présence FAIT DU BIEN ».</div>
            <p>La diapositive pose Herzberg à côté de la pyramide de Maslow : les facteurs d'hygiène sont les besoins au niveau inférieur, les facteurs de motivation sont les besoins au niveau supérieur.</p>`,
          visuel: { type: 'schema', forme: 'colonnes', items: [
            { nom: r`Facteurs d'hygiène`, points: ['Besoins au niveau inférieur (bas de la pyramide)', r`« L'absence FAIT MAL »`, r`Leur absence entraîne l'insatisfaction`] },
            { nom: 'Facteurs de motivation', points: ['Besoins au niveau supérieur (haut de la pyramide)', '« La présence FAIT DU BIEN »', 'Leur présence entraîne satisfaction et motivation'] },
          ] } },
        { titre: 'La liste de Herzberg',
          texte: r`<p>La diapositive « théorie des deux facteurs » classe treize facteurs en deux groupes.</p>
            <ul><li><b>Causes de satisfaction</b> : les facteurs valorisants, ou de motivation. Ils sont <b>intrinsèques</b>.</li>
            <li><b>Causes de mécontentement</b> : les facteurs d'ambiance, ou d'hygiène. Ils sont <b>extrinsèques</b>.</li></ul>
            <p class="note">Sur le graphique, la barre de satisfaction la plus longue est celle de l'accomplissement. La barre de mécontentement la plus longue est celle de la politique de l'entreprise.</p>`,
          visuel: { type: 'schema', forme: 'colonnes', items: [
            { nom: 'Causes de satisfaction : facteurs valorisants, motivation (intrinsèque)', points: ['Accomplissement', 'Reconnaissance', 'Épanouissement au travail', 'Responsabilité', 'Promotion'] },
            { nom: r`Causes de mécontentement : facteurs d'ambiance, hygiène (extrinsèque)`, points: ['Politique Entreprise', r`Compétence d'encadrement`, 'Relations avec les supérieurs', 'Rémunération', 'Relations avec le groupe', 'Conditions de travail', 'Vie professionnelle', 'Statut'] },
          ] } },
        { titre: 'Le piège de la rémunération',
          texte: r`<p class="idee">Chez Herzberg, la rémunération est un facteur d'hygiène, pas un facteur de motivation.</p>
            <p>Mal payer rend mécontent. Mais bien payer ne suffit pas à motiver : cela évite seulement le mécontentement.</p>
            <p><b>Exemple.</b> Une commerciale est bien payée, dans de bonnes conditions de travail, mais personne ne reconnaît son travail et on ne lui confie aucune responsabilité. Les facteurs d'hygiène sont là : elle n'est pas mécontente. Les facteurs de motivation manquent : elle n'est pas motivée pour autant.</p>
            <div class="piege"><b>Piège.</b> Croire que tout se joue sur une seule échelle. Il y a deux familles : l'hygiène agit sur l'insatisfaction, la motivation agit sur la satisfaction. Rappelle-toi aussi les chiffres des démissions : la rémunération ne pèse que 12 %.</div>` },
        { titre: 'À toi',
          question: { enonce: r`Dans la théorie des deux facteurs de Herzberg, la rémunération est :`, choix: ['un facteur de motivation, cause de satisfaction', r`un facteur d'hygiène, cause de mécontentement quand il manque`, 'un besoin de niveau supérieur'], bonne: 1,
            pourquoi: [r`Les facteurs de motivation de la liste sont l'accomplissement, la reconnaissance, l'épanouissement au travail, la responsabilité et la promotion. La rémunération n'y figure pas.`,
              r`La rémunération est classée parmi les facteurs d'ambiance et d'hygiène, extrinsèques : son absence fait mal.`,
              r`Les facteurs d'hygiène, dont la rémunération, correspondent aux besoins au niveau inférieur.`] } },
      ],
      formules: [
        { titre: 'Principe de Maslow', quand: r`Le besoin est le moteur des actions humaines. La satisfaction des besoins de niveau inférieur est une source de motivation pour atteindre la satisfaction des besoins de niveau supérieur.`, mots: 'maslow besoin moteur pyramide principe' },
        { titre: 'Pyramide de Maslow (5 niveaux)', quand: r`De la base au sommet : Physiologiques (protection contre les éléments, repos, exercice, nourriture) ; Sécurité (protection contre menace, privation, danger) ; Liens sociaux (vie en société, amitié, amour) ; Ego (estime de soi-même, estime des autres) ; Accomplissement (réaliser tout son potentiel, être créatif, se dépasser).`, mots: 'maslow pyramide niveaux physiologiques sécurité liens sociaux ego accomplissement' },
        { titre: 'Théorie des deux facteurs (Herzberg)', quand: r`« Théorie de la motivation et de l'hygiène ». Deux familles : les facteurs d'hygiène (leur absence entraîne l'insatisfaction) et les facteurs de motivation (leur présence entraîne satisfaction et motivation).`, mots: 'herzberg deux facteurs hygiène motivation' },
        { titre: r`Facteurs d'hygiène (ambiance)`, quand: r`Causes de mécontentement, extrinsèques, besoins au niveau inférieur. « L'absence FAIT MAL ». Liste : politique entreprise, compétence d'encadrement, relations avec les supérieurs, rémunération, relations avec le groupe, conditions de travail, vie professionnelle, statut.`, mots: 'hygiène ambiance extrinsèque mécontentement insatisfaction rémunération' },
        { titre: 'Facteurs de motivation (valorisants)', quand: r`Causes de satisfaction, intrinsèques, besoins au niveau supérieur. « La présence FAIT DU BIEN ». Liste : accomplissement, reconnaissance, épanouissement au travail, responsabilité, promotion.`, mots: 'motivation valorisants intrinsèque satisfaction reconnaissance responsabilité' },
      ],
      cartes: [
        { recto: r`Récite les cinq niveaux de Maslow, de la base au sommet.`, verso: r`Physiologiques, Sécurité, Liens sociaux, Ego, Accomplissement.` },
        { recto: r`Que contient le niveau « Ego » ?`, verso: r`Deux parties : l'estime de soi-même (amour-propre) et l'estime des autres (réputation).` },
        { recto: r`Que contient le niveau « Accomplissement » ?`, verso: r`Le besoin de réaliser tout son potentiel, d'être créatif (au sens noble du terme) et de se dépasser (défi, challenge).` },
        { recto: r`Herzberg : que provoque l'absence des facteurs d'hygiène ?`, verso: r`L'insatisfaction. « L'absence FAIT MAL ».` },
        { recto: r`Herzberg : cite les cinq facteurs de motivation (causes de satisfaction).`, verso: r`Accomplissement, reconnaissance, épanouissement au travail, responsabilité, promotion.` },
        { recto: r`Herzberg : cite les huit facteurs d'hygiène (causes de mécontentement).`, verso: r`Politique entreprise, compétence d'encadrement, relations avec les supérieurs, rémunération, relations avec le groupe, conditions de travail, vie professionnelle, statut.` },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'extint', nom: 'Motivation extrinsèque et intrinsèque',
      etapes: [
        { titre: 'Deux chaînes de motivation',
          texte: r`<p class="idee">Un commercial peut être poussé par ce qu'on lui donne en échange de son travail, ou par ce que le travail lui apporte en lui-même.</p>
            <p>Le cours dessine deux chaînes parallèles. Dans chacune, un stimulant agit sur des facteurs, qui produisent une motivation.</p>
            <p class="note">« Extrinsèque » : qui vient de l'extérieur. « Intrinsèque » : qui vient de l'intérieur. Cette traduction des deux mots n'est pas écrite sur la diapositive, mais elle aide à ne pas les inverser. Les images des diapositives portent les termes anglais : « Extrinsic Motivation » et « Intrinsic Motivation ».</p>`,
          visuel: { type: 'schema', forme: 'colonnes', items: [
            { nom: 'Chaîne extrinsèque', points: ['1. Stimulant extrinsèque', '2. Facteurs extrinsèques', '3. Motivation extrinsèque'] },
            { nom: 'Chaîne intrinsèque', points: ['1. Stimulant intrinsèque', '2. Facteurs intrinsèques', '3. Motivation intrinsèque'] },
          ] } },
        { titre: 'La motivation extrinsèque : la carotte ou le bâton',
          texte: r`<p>Les <b>stimulants extrinsèques</b> sont les augmentations, primes, concours, rémunération, promotions, etc. Le cours les résume par une question : « La carotte ou le bâton pour les commerciaux ? »</p>
            <div class="regle">Les stimulants extrinsèques (augmentation de salaire, primes, mesures incitatives…) :
            <ul><li>ont une <b>efficacité limitée</b> ;</li><li>servent à <b>éviter la démotivation</b> ;</li><li>peuvent être <b>pervers</b>.</li></ul></div>
            <p>Pourquoi pervers ? Trois raisons :</p>
            <ul><li>« Ce n'est jamais assez ».</li><li>Il faut les renouveler fréquemment.</li><li>Risque de « démotivation » pour les commerciaux qui ne bénéficient pas de telles mesures.</li></ul>` },
        { titre: 'La motivation intrinsèque',
          texte: r`<p>Le cours donne trois noms à la même chose : <b>facteurs intrinsèques</b>, <b>facteurs de motivation</b>, <b>incitations</b>.</p>
            <div class="regle">Les facteurs intrinsèques sont :
            <ul><li><b>à vérifier lors du recrutement</b> ;</li><li>de la <b>responsabilité directe du responsable</b>.</li></ul></div>
            <p>Le responsable agit par trois moyens :</p>
            <ul><li>Reconnaissance, gratitude, valorisation.</li><li>Délégation.</li><li>Développement personnel : expérience ; compétences, aptitudes, capacités.</li></ul>`,
          visuel: { type: 'schema', forme: 'colonnes', items: [
            { nom: 'Stimulants extrinsèques', points: ['Augmentations, primes, concours, rémunération, promotions…', 'Efficacité limitée', 'Servent à éviter la démotivation', r`Peuvent être pervers : « ce n'est jamais assez », à renouveler fréquemment, démotivation de ceux qui n'en bénéficient pas`] },
            { nom: 'Facteurs intrinsèques', points: ['À vérifier lors du recrutement', 'Responsabilité directe du responsable', 'Reconnaissance, gratitude, valorisation', 'Délégation', 'Développement personnel (expérience ; compétences, aptitudes, capacités)'] },
          ] } },
        { titre: 'La balance : hygiène et motivation',
          texte: r`<p class="idee">Le cours l'affirme en titre : la motivation est la composante essentielle de la performance.</p>
            <p>Une balance résume tout. À gauche, les facteurs d'hygiène de vie et d'ambiance, <b>extrinsèques</b>. À droite, les facteurs de motivation, <b>intrinsèques</b>.</p>
            <div class="regle">Satisfaire les facteurs d'hygiène <b>évite la démotivation</b>.<br>Satisfaire les facteurs de motivation <b>développe la motivation au travail</b>.</div>
            <p>Le cours répète la règle de Herzberg : l'absence des facteurs d'hygiène entraîne l'insatisfaction, leur présence évite la démotivation. La présence des facteurs de motivation entraîne la satisfaction.</p>`,
          visuel: { type: 'schema', forme: 'colonnes', items: [
            { nom: r`Facteurs d'hygiène de vie et d'ambiance (extrinsèques)`, points: ['Le salaire…', r`La sécurité de l'emploi`, 'Les conditions de travail', 'Les satisfaire évite la démotivation'] },
            { nom: 'Facteurs de motivation (intrinsèques)', points: [r`Les promotions, les possibilités de développement personnel, l'autonomie`, 'La considération', 'Les responsabilités', 'Les satisfaire développe la motivation au travail'] },
          ] } },
        { titre: 'Exemple et pièges',
          texte: r`<p><b>Exemple.</b> Un responsable lance une prime chaque trimestre. Au début, l'équipe se mobilise. Puis la prime devient un dû : « ce n'est jamais assez ». Il doit la renouveler sans cesse, et ceux qui ne la touchent pas se démotivent. Ce sont les trois effets pervers du cours.</p>
            <div class="piege"><b>Piège.</b> « Éviter la démotivation » et « développer la motivation » ne sont pas la même chose. Le salaire évite la démotivation. La considération, les responsabilités et l'autonomie développent la motivation.</div>
            <p class="note">Attention aux <b>promotions</b> : les diapositives ne sont pas cohérentes. Elles figurent dans la parenthèse des stimulants extrinsèques, mais aussi parmi les facteurs de motivation de Herzberg et du côté intrinsèque de la balance. Si une question porte sur les promotions, précise à quelle liste tu te réfères.</p>` },
        { titre: 'À toi',
          question: { enonce: r`D'après la balance du cours, satisfaire les facteurs d'hygiène (salaire, sécurité de l'emploi, conditions de travail) :`, choix: ['développe la motivation au travail', 'évite la démotivation', 'libère le potentiel des commerciaux'], bonne: 1,
            pourquoi: [r`C'est l'effet des facteurs de motivation (considération, responsabilités, autonomie), pas celui des facteurs d'hygiène.`,
              r`Les facteurs d'hygiène sont extrinsèques : les satisfaire évite la démotivation, sans créer de motivation.`,
              r`Libérer le potentiel est l'un des buts du coaching, pas l'effet des facteurs d'hygiène.`] } },
      ],
      formules: [
        { titre: 'Stimulants extrinsèques', quand: r`Augmentations, primes, concours, rémunération, promotions, etc. Ils ont une efficacité limitée, servent à éviter la démotivation et peuvent être pervers : « ce n'est jamais assez », il faut les renouveler fréquemment, risque de démotivation pour les commerciaux qui n'en bénéficient pas.`, mots: 'extrinsèque stimulants carotte bâton primes pervers efficacité limitée' },
        { titre: 'Facteurs intrinsèques', quand: r`Aussi appelés facteurs de motivation ou incitations. À vérifier lors du recrutement. Responsabilité directe du responsable : reconnaissance, gratitude, valorisation ; délégation ; développement personnel (expérience ; compétences, aptitudes, capacités).`, mots: 'intrinsèque facteurs de motivation incitations reconnaissance délégation développement personnel' },
        { titre: 'Les deux chaînes', quand: r`Stimulant extrinsèque, facteurs extrinsèques, motivation extrinsèque. Stimulant intrinsèque, facteurs intrinsèques, motivation intrinsèque.`, mots: 'chaîne stimulant facteurs motivation extrinsèque intrinsèque' },
        { titre: 'La balance hygiène / motivation', quand: r`Facteurs d'hygiène de vie et d'ambiance, extrinsèques (le salaire, la sécurité de l'emploi, les conditions de travail) : les satisfaire évite la démotivation. Facteurs de motivation, intrinsèques (promotions, possibilités de développement personnel, autonomie, considération, responsabilités) : les satisfaire développe la motivation au travail.`, mots: 'balance hygiène motivation salaire considération responsabilités autonomie' },
        { titre: 'Motivation et performance', quand: r`La motivation est la composante essentielle de la performance.`, mots: 'motivation performance composante essentielle' },
      ],
      cartes: [
        { recto: r`Quels sont les trois défauts des stimulants extrinsèques ?`, verso: r`Une efficacité limitée ; ils servent seulement à éviter la démotivation ; ils peuvent être pervers.` },
        { recto: r`Pourquoi les stimulants extrinsèques peuvent-ils être pervers ?`, verso: r`« Ce n'est jamais assez » ; il faut les renouveler fréquemment ; risque de démotivation pour les commerciaux qui n'en bénéficient pas.` },
        { recto: r`Quels sont les trois moyens intrinsèques à la main du responsable ?`, verso: r`Reconnaissance, gratitude, valorisation ; délégation ; développement personnel (expérience ; compétences, aptitudes, capacités).` },
        { recto: r`Que se passe-t-il quand on satisfait les facteurs d'hygiène ? Et les facteurs de motivation ?`, verso: r`Hygiène : on évite la démotivation. Motivation : on développe la motivation au travail.` },
        { recto: r`Cite les trois facteurs d'hygiène de la balance.`, verso: r`Le salaire, la sécurité de l'emploi, les conditions de travail.` },
        { recto: r`Cite les facteurs de motivation de la balance.`, verso: r`Les promotions, les possibilités de développement personnel, l'autonomie ; la considération ; les responsabilités.` },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'vroom', nom: 'La théorie VIE de Vroom',
      etapes: [
        { titre: 'Trois perceptions décident de la motivation',
          texte: r`<p class="idee">Un commercial fait un effort s'il pense que cet effort va payer, et que la récompense en vaut la peine.</p>
            <div class="regle">La motivation d'un commercial à consacrer des efforts à une tâche donnée dépend de <b>trois types de perceptions</b> : l'<b>attente</b>, l'<b>instrumentalité</b> et la <b>valence</b>.</div>
            <p>Ce sont des <b>perceptions</b> : ce que le commercial croit, pas forcément ce qui est vrai.</p>
            <p class="note">Les trois lettres de « VIE » se retrouvent dans <b>V</b>alence, <b>I</b>nstrumentalité et <b>E</b>xpectancy, le mot anglais pour l'attente. Les diapositives écrivent « théorie VIE » sans détailler le sigle : ce décodage est une déduction à partir des trois mots du schéma.</p>` },
        { titre: 'La chaîne effort, performance, récompenses',
          texte: r`<p>La théorie relie trois cases : <b>Effort</b>, <b>Performance</b>, <b>Récompenses</b>. Chaque perception se place à un endroit précis de la chaîne.</p>
            <p>Clique sur chaque élément. Les trois perceptions sont les étapes 2, 4 et 6.</p>`,
          visuel: { type: 'schema', forme: 'etapes', titre: 'La théorie VIE de Vroom', items: [
            { nom: 'Effort', detail: r`Le point de départ : l'effort que le commercial consacre à une tâche donnée.` },
            { nom: r`Attente (expectancy) : lien entre l'effort et la performance`, detail: r`Le salarié croit que son effort produira une performance acceptable.` },
            { nom: 'Performance', detail: r`Ce que l'effort produit.` },
            { nom: 'Instrumentalité (instrumentality) : lien entre la performance et la récompense', detail: r`Le salarié croit que cette performance acceptable produira la récompense désirée.` },
            { nom: 'Récompenses', detail: r`Ce que la performance rapporte.` },
            { nom: 'Valence : la valeur de la récompense', detail: r`Le salarié accorde de la valeur aux récompenses.` },
          ] } },
        { titre: 'Attente, instrumentalité, valence',
          texte: r`<p>Les trois définitions à connaître. Le cours les donne en anglais : apprends aussi les phrases d'origine.</p>
            <ul><li><b>Attente :</b> « The employee believes that effort will result in acceptable performance ».</li>
            <li><b>Instrumentalité :</b> « The employee believes that the acceptable performance will produce the desired reward ».</li>
            <li><b>Valence :</b> « The employee values the rewards ».</li></ul>
            <p class="note">Dans le tableau, les trois lignes « Question » sont une aide ajoutée : elles ne sont pas sur la diapositive.</p>
            <div class="piege"><b>Piège.</b> Ne confonds pas attente et instrumentalité. L'<b>attente</b> relie l'effort à la performance. L'<b>instrumentalité</b> relie la performance à la récompense.</div>`,
          visuel: { type: 'schema', forme: 'colonnes', items: [
            { nom: 'Attente (expectancy)', points: ['Entre Effort et Performance', r`Le salarié croit que l'effort produira une performance acceptable`, 'Question : « Si je travaille plus, vais-je mieux réussir ? »'] },
            { nom: 'Instrumentalité (instrumentality)', points: ['Entre Performance et Récompenses', 'Le salarié croit que la performance acceptable produira la récompense désirée', 'Question : « Si je réussis, serai-je récompensé ? »'] },
            { nom: 'Valence', points: ['Porte sur les Récompenses', 'Le salarié accorde de la valeur aux récompenses', 'Question : « Cette récompense me fait-elle envie ? »'] },
          ] } },
        { titre: 'Le schéma complet de Johnston et Marshall',
          texte: r`<p>Le cours montre aussi la version détaillée (Exhibit 7.1, Johnston & Marshall, 2021). C'est une boucle : la motivation règle le niveau d'effort, qui relance toute la chaîne.</p>
            <p class="note">Dans ce schéma, les récompenses peuvent être <b>intrinsèques</b> ou <b>extrinsèques</b> : on retrouve la distinction de la notion précédente.</p>`,
          visuel: { type: 'schema', forme: 'etapes', titre: 'Exhibit 7.1 : de l\'effort à la motivation', items: [
            { nom: r`Niveau d'effort fourni (level of effort expended)`, detail: r`Le point de départ, et aussi le point d'arrivée : la motivation revient régler ce niveau d'effort.` },
            { nom: 'Activité, tâche du poste (job activity task)', detail: r`Exemples du schéma : préparer des présentations de vente, visiter de nouveaux comptes potentiels, servir les clients existants.` },
            { nom: 'Niveau de performance sur une dimension (level of performance)', detail: r`Exemples du schéma : volume de ventes, ventes à de nouveaux comptes, rentabilité des ventes.` },
            { nom: 'Récompenses obtenues (attainment of rewards)', detail: r`Intrinsèques ou extrinsèques.` },
            { nom: 'Expectancy', detail: r`Lien perçu entre un effort accru sur la tâche et une meilleure performance sur une dimension.` },
            { nom: 'Instrumentality', detail: r`Relation perçue entre une meilleure performance sur une dimension et l'obtention de récompenses accrues.` },
            { nom: 'Valence for reward', detail: r`Désirabilité perçue du fait de recevoir davantage d'une récompense donnée.` },
            { nom: 'Valence for performance, puis Motivation', detail: r`La valence de la performance est l'instrumentalité multipliée par la valence. Avec l'expectancy, elle détermine la motivation.` },
          ] } },
        { titre: 'Exemple : diagnostiquer une équipe',
          texte: r`<p><b>Exemple.</b> Un responsable promet un voyage aux commerciaux qui ouvriront dix nouveaux comptes. Personne ne bouge. Avec Vroom, il pose trois questions :</p>
            <ul><li><b>Attente :</b> pensent-ils qu'en multipliant les visites, ils ouvriront vraiment dix comptes ?</li>
            <li><b>Instrumentalité :</b> croient-ils que la direction offrira bien le voyage s'ils y arrivent ?</li>
            <li><b>Valence :</b> ont-ils envie de ce voyage ?</li></ul>
            <p>La diapositive de la vidéo illustre l'attente : la salariée pense que, si elle travaille dur, son effort mènera à une meilleure performance.</p>
            <p class="note">Sur le schéma complet, la valence de la performance est l'instrumentalité <b>multipliée</b> par la valence. Conséquence logique, qui n'est pas écrite sur le schéma : si l'une des deux est nulle, le produit est nul : une récompense sûre mais sans intérêt, ou désirée mais jugée inaccessible, ne motive pas.</p>` },
        { titre: 'À toi',
          question: { enonce: r`Un commercial dit : « Même si j'atteins mon objectif, je ne crois pas que la prime sera versée. » Quelle perception est faible ?`, choix: [r`L'attente`, r`L'instrumentalité`, 'La valence'], bonne: 1,
            pourquoi: [r`L'attente relie l'effort à la performance. Ici, il ne doute pas d'atteindre l'objectif.`,
              r`L'instrumentalité est la croyance que la performance produira la récompense désirée. C'est ce lien qu'il met en doute.`,
              r`La valence est la valeur accordée à la récompense. Il ne dit pas que la prime ne l'intéresse pas.`] } },
      ],
      formules: [
        { titre: 'Théorie VIE de Vroom', quand: r`La motivation d'un commercial à consacrer des efforts à une tâche donnée dépend de trois types de perceptions : l'attente, l'instrumentalité et la valence, placées le long de la chaîne Effort, Performance, Récompenses.`, mots: 'vroom VIE perceptions effort performance récompenses' },
        { titre: 'Attente (expectancy)', quand: r`Le salarié croit que l'effort produira une performance acceptable. Lien entre l'effort et la performance. Sur la diapositive : « The employee believes that effort will result in acceptable performance ».`, mots: 'attente expectancy effort performance vroom' },
        { titre: 'Instrumentalité (instrumentality)', quand: r`Le salarié croit que la performance acceptable produira la récompense désirée. Lien entre la performance et les récompenses. Sur la diapositive : « The employee believes that the acceptable performance will produce the desired reward ».`, mots: 'instrumentalité instrumentality performance récompense vroom' },
        { titre: 'Valence', quand: r`Le salarié accorde de la valeur aux récompenses. Sur la diapositive : « The employee values the rewards ».`, mots: 'valence valeur récompenses vroom' },
        { titre: 'Valence for performance (Exhibit 7.1)', quand: r`L'instrumentalité multipliée par la valence. Avec l'expectancy, elle détermine la motivation, qui règle le niveau d'effort fourni.`, mots: 'valence performance instrumentalité multipliée exhibit johnston marshall' },
      ],
      cartes: [
        { recto: r`De quoi dépend la motivation d'un commercial selon Vroom ?`, verso: r`De trois types de perceptions : l'attente, l'instrumentalité et la valence.` },
        { recto: r`Définis l'attente (expectancy).`, verso: r`Le salarié croit que son effort produira une performance acceptable.` },
        { recto: r`Définis l'instrumentalité.`, verso: r`Le salarié croit que la performance acceptable produira la récompense désirée.` },
        { recto: r`Définis la valence.`, verso: r`Le salarié accorde de la valeur aux récompenses.` },
        { recto: r`Quelle est la chaîne de Vroom ?`, verso: r`Effort, puis Performance, puis Récompenses. L'attente relie les deux premières, l'instrumentalité les deux dernières, la valence porte sur les récompenses.` },
        { recto: r`Dans le schéma de Johnston et Marshall, comment obtient-on la « valence for performance » ?`, verso: r`Instrumentalité multipliée par valence.` },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'coaching', nom: 'Leviers, coaching et étapes de la carrière',
      etapes: [
        { titre: r`Deux leviers pour dynamiser l'équipe`,
          texte: r`<p class="idee">Pour agir, un vendeur doit pouvoir et vouloir. Le manager a donc deux leviers.</p>
            <div class="regle"><b>1. Formation :</b> développer la CAPACITÉ à AGIR (COMPÉTENCE).<br><b>2. Motivation :</b> développer la VOLONTÉ d'AGIR (MOBILISATION).</div>
            <p>Le but, en haut à droite du schéma : une <b>équipe de vendeurs autonomes</b>, à la fois compétente et mobilisée.</p>
            <p class="note">La diapositive ne nomme que la case en haut à droite. Les trois autres cases sont décrites ici par leur position sur les deux axes, pour t'aider à lire le schéma. Sur la diapositive, la bulle « 2 Motivation » est posée à gauche (mobilisation −) et sa flèche entre dans la case des vendeurs autonomes par la gauche. La bulle « 1 Formation » est posée en bas (compétences −) et sa flèche y entre par le bas. Une flèche en pointillés va aussi de la Formation vers la Motivation : la diapositive ne l'explique pas.</p>`,
          visuel: { type: 'schema', forme: 'matrice', titre: r`Leviers pour dynamiser l'équipe commerciale`, axes: [r`Mobilisation (volonté d'agir), de − à +`, r`Compétences (capacité à agir), de − à +`], choisi: 1, items: [
            { nom: 'Compétences +, mobilisation −', detail: r`L'équipe sait faire mais ne veut pas assez. Levier 2, la motivation : développer la volonté d'agir.` },
            { nom: 'Équipe de vendeurs autonomes', detail: r`Compétences + et mobilisation + : c'est la cible des deux leviers.` },
            { nom: 'Compétences −, mobilisation −', detail: r`Il faut les deux leviers : la formation (1) et la motivation (2).` },
            { nom: 'Compétences −, mobilisation +', detail: r`L'équipe veut mais ne sait pas assez faire. Levier 1, la formation : développer la capacité à agir.` },
          ] } },
        { titre: 'Ce que vise le coaching',
          texte: r`<div class="regle">Le <b>coaching</b> vise à faire progresser les commerciaux en <b>libérant leur potentiel</b> et en <b>développant leur autonomie</b>.</div>
            <p>Cette progression doit se traduire en performance avec <b>une dépense d'énergie réduite</b> et <b>plus de plaisir</b>.</p>
            <p class="note">Tu peux le rapprocher du style de management « d'accompagnement » cité dans les moteurs du changement. Ce lien n'est pas écrit sur la diapositive.</p>`,
          visuel: { type: 'schema', forme: 'colonnes', items: [
            { nom: 'Le coaching fait progresser en…', points: ['libérant leur potentiel', 'développant leur autonomie'] },
            { nom: 'La progression se traduit en performance avec…', points: [r`une dépense d'énergie réduite`, 'plus de plaisir'] },
          ] } },
        { titre: 'Évaluer sans coacher est contre-performant',
          texte: r`<div class="regle">Un système d'évaluation des performances <b>sans coaching</b> est contre-performant car il est :
            <ul><li><b>trop stressant</b> pour les commerciaux : « Sous stress, on régresse » ;</li>
            <li><b>démotivant</b> : les commerciaux ont besoin de <b>reconnaissance</b> et de stimulation de la part de leur manager.</li></ul></div>
            <p>Mesurer ne suffit donc pas. Les chiffres doivent s'accompagner d'un manager qui reconnaît et stimule.</p>
            <div class="piege"><b>Piège.</b> Le cours ne dit pas qu'il faut arrêter d'évaluer. Il dit qu'évaluer <b>sans coaching</b> est contre-performant.</div>` },
        { titre: 'Les quatre étapes de la carrière',
          texte: r`<p class="idee">Un commercial n'a pas les mêmes préoccupations ni les mêmes besoins au début et à la fin de sa carrière.</p>
            <p>Le cours reprend le tableau de Cron (1984, <i>Journal of Marketing</i>) : quatre étapes, décrites chacune par quatre lignes. Tout le tableau est en anglais sur la diapositive. Les noms des étapes sont gardés en anglais, le détail est traduit ici.</p>
            <p class="note">Les quatre lignes en anglais : <b>Career Concerns</b> (préoccupations de carrière), <b>Developmental Tasks</b> (tâches de développement), <b>Personal Challenges</b> (défis personnels), <b>Psychosocial Needs</b> (besoins psychosociaux).</p>`,
          visuel: { type: 'schema', forme: 'etapes', titre: 'Career stage characteristics (Cron, 1984)', items: [
            { nom: 'Exploration', detail: r`<b>Préoccupation de carrière :</b> trouver un domaine professionnel qui convient.<br><b>Tâches de développement :</b> apprendre les compétences nécessaires pour bien faire le travail ; devenir un membre qui contribue à l'organisation.<br><b>Défis personnels :</b> établir une bonne image professionnelle de soi au départ.<br><b>Besoins psychosociaux :</b> soutien, acceptation par les pairs, poste stimulant.` },
            { nom: 'Establishment', detail: r`<b>Préoccupation de carrière :</b> réussir à établir sa carrière dans un métier donné.<br><b>Tâches de développement :</b> utiliser ses compétences pour produire des résultats ; s'adapter à plus d'autonomie ; développer créativité et innovation.<br><b>Défis personnels :</b> produire des résultats supérieurs pour être promu ; équilibrer les exigences de la carrière et de la famille.<br><b>Besoins psychosociaux :</b> réussite (achievement), estime, autonomie, compétition.` },
            { nom: 'Maintenance', detail: r`<b>Préoccupation de carrière :</b> conserver ce qui a été acquis ; réévaluer sa carrière, avec une réorientation possible.<br><b>Tâches de développement :</b> développer une vision plus large du travail et de l'organisation ; maintenir un haut niveau de performance.<br><b>Défis personnels :</b> rester motivé alors que les récompenses possibles ont changé ; faire face au vieillissement et à la déception sur ce qu'on a accompli ; maintenir motivation et productivité.<br><b>Besoins psychosociaux :</b> compétitivité réduite, sécurité, aider les collègues plus jeunes.` },
            { nom: 'Disengagement', detail: r`<b>Préoccupation de carrière :</b> terminer sa carrière.<br><b>Tâches de développement :</b> établir une identité plus forte en dehors du travail ; maintenir un niveau de performance acceptable.<br><b>Défis personnels :</b> accepter ce qu'on a accompli dans sa carrière ; ajuster l'image de soi.<br><b>Besoins psychosociaux :</b> détachement de l'organisation et de la vie de l'organisation.` },
          ] } },
        { titre: 'Vroom à chaque étape de la carrière',
          texte: r`<p>Le cours croise ensuite les étapes de la carrière avec les trois perceptions de Vroom (Johnston & Marshall, 2016). La motivation ne se nourrit pas des mêmes choses selon l'étape.</p>
            <p class="note">« Higher-order rewards » : récompenses d'ordre supérieur. « Lower-order rewards » : récompenses d'ordre inférieur. À rapprocher des besoins de niveau supérieur et inférieur.</p>`,
          visuel: { type: 'schema', forme: 'etapes', titre: 'La théorie de Vroom et les étapes de la carrière : impact sur la motivation', items: [
            { nom: 'Exploration', detail: r`Perceptions d'attente (expectancy) et d'instrumentalité <b>faibles</b>.<br>Valences <b>élevées</b> pour les récompenses d'ordre supérieur (higher-order rewards).<br>Une supervision de soutien est <b>cruciale</b> (supportive supervision is critical).` },
            { nom: 'Establishment', detail: r`Perceptions d'attente et d'instrumentalité <b>les plus élevées</b>.<br>Valences élevées pour le salaire (pay), mais <b>les plus élevées pour la promotion et la reconnaissance</b>.<br>Il faut éviter de créer des attentes irréalistes (unrealistic expectations).` },
            { nom: 'Maintenance', detail: r`L'instrumentalité et la valence pour la promotion <b>baissent</b>.<br>Les valences pour la reconnaissance et le respect <b>restent élevées</b>.<br>Valences <b>les plus élevées</b> pour l'augmentation de salaire (increased pay).` },
            { nom: 'Disengagement', detail: r`Perceptions d'instrumentalité et valences <b>les plus faibles</b>, pour les récompenses d'ordre supérieur comme d'ordre inférieur.<br>Désire toujours le respect, mais cela a peu de chances de motiver un effort supplémentaire.` },
          ] } },
        { titre: 'Ce que le manager en tire',
          texte: r`<p>Une ligne par étape, pour savoir quoi faire :</p>
            <ul><li><b>Exploration :</b> le débutant doute que ses efforts paient. Il a besoin de soutien : une supervision de soutien est cruciale.</li>
            <li><b>Establishment :</b> c'est le moment où il croit le plus au lien entre effort, performance et récompense. Il vise surtout la promotion et la reconnaissance. Ne lui promets pas ce que tu ne pourras pas tenir.</li>
            <li><b>Maintenance :</b> la promotion l'attire moins. Reconnaissance et respect comptent toujours, et c'est l'augmentation de salaire qu'il valorise le plus.</li>
            <li><b>Disengagement :</b> presque aucune récompense ne le pousse à un effort supplémentaire, même s'il désire toujours le respect.</li></ul>
            <div class="piege"><b>Piège.</b> Ne confonds pas <b>Establishment</b> (attente et instrumentalité les plus élevées, promotion et reconnaissance avant tout) et <b>Maintenance</b> (valences les plus élevées pour l'augmentation de salaire).</div>` },
        { titre: 'À toi',
          question: { enonce: r`À quelle étape de la carrière les perceptions d'attente et d'instrumentalité sont-elles les plus élevées ?`, choix: ['Exploration', 'Establishment', 'Maintenance'], bonne: 1,
            pourquoi: [r`En Exploration, ces perceptions sont faibles : le débutant a besoin d'une supervision de soutien.`,
              r`C'est en Establishment que l'attente et l'instrumentalité sont les plus élevées, avec les plus fortes valences pour la promotion et la reconnaissance.`,
              r`En Maintenance, l'instrumentalité et la valence pour la promotion baissent. C'est l'augmentation de salaire qui y a la plus forte valence.`] } },
      ],
      formules: [
        { titre: r`Les deux leviers pour dynamiser l'équipe commerciale`, quand: r`1. Formation : développer la capacité à agir (compétence). 2. Motivation : développer la volonté d'agir (mobilisation). Cible : une équipe de vendeurs autonomes.`, mots: 'leviers formation motivation compétence mobilisation autonomes capacité volonté' },
        { titre: 'Coaching', quand: r`Vise à faire progresser les commerciaux en libérant leur potentiel et en développant leur autonomie. Cette progression doit se traduire en performance avec une dépense d'énergie réduite et plus de plaisir.`, mots: 'coaching potentiel autonomie énergie plaisir' },
        { titre: 'Évaluation sans coaching', quand: r`Contre-performante car trop stressante pour les commerciaux (« Sous stress, on régresse ») et démotivante (les commerciaux ont besoin de reconnaissance et de stimulation de la part de leur manager).`, mots: 'évaluation performances coaching stress démotivant reconnaissance' },
        { titre: 'Les quatre étapes de la carrière (Cron, 1984)', quand: r`Exploration, Establishment, Maintenance, Disengagement. Chaque étape se décrit par ses préoccupations de carrière (Career Concerns), ses tâches de développement (Developmental Tasks), ses défis personnels (Personal Challenges) et ses besoins psychosociaux (Psychosocial Needs).`, mots: 'carrière étapes cron exploration establishment maintenance disengagement' },
        { titre: 'Vroom et les étapes de la carrière', quand: r`Exploration : attente et instrumentalité faibles, supervision de soutien cruciale. Establishment : attente et instrumentalité les plus élevées, valences les plus élevées pour la promotion et la reconnaissance, éviter les attentes irréalistes. Maintenance : valence pour la promotion en baisse, reconnaissance et respect toujours élevés, valences les plus élevées pour l'augmentation de salaire. Disengagement : instrumentalité et valences les plus faibles.`, mots: 'vroom carrière étapes attente instrumentalité valence supervision promotion salaire' },
      ],
      cartes: [
        { recto: r`Quels sont les deux leviers pour dynamiser l'équipe commerciale ?`, verso: r`1. La formation : développer la capacité à agir (compétence). 2. La motivation : développer la volonté d'agir (mobilisation).` },
        { recto: r`Que vise le coaching ?`, verso: r`Faire progresser les commerciaux en libérant leur potentiel et en développant leur autonomie, pour une performance avec une dépense d'énergie réduite et plus de plaisir.` },
        { recto: r`Pourquoi un système d'évaluation sans coaching est-il contre-performant ?`, verso: r`Il est trop stressant (« Sous stress, on régresse ») et démotivant : les commerciaux ont besoin de reconnaissance et de stimulation de leur manager.` },
        { recto: r`Cite les quatre étapes de la carrière dans l'ordre.`, verso: r`Exploration, Establishment, Maintenance, Disengagement.` },
        { recto: r`Vroom : que se passe-t-il en Exploration ?`, verso: r`Attente et instrumentalité faibles, valences élevées pour les récompenses d'ordre supérieur, supervision de soutien cruciale.` },
        { recto: r`Vroom : que se passe-t-il en Maintenance ?`, verso: r`L'instrumentalité et la valence pour la promotion baissent ; reconnaissance et respect restent élevés ; valences les plus élevées pour l'augmentation de salaire.` },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'perf', nom: 'Performance et indicateurs (KPI)',
      etapes: [
        { titre: 'Deux façons de regarder la performance',
          texte: r`<p class="idee">On peut juger un commercial sur ce qu'il obtient, ou sur ce qu'il fait.</p>
            <div class="regle">La performance des commerciaux a deux dimensions : <b>Outcome (résultats)</b> et <b>Behavior (comportement)</b>.</div>
            <p class="note">La diapositive ne donne que ces deux mots. « Ce qu'il obtient » et « ce qu'il fait » sont une reformulation pour t'aider.</p>`,
          visuel: { type: 'schema', forme: 'colonnes', items: [
            { nom: 'Outcome (résultats)', points: ['Ce que le commercial obtient', 'Mot anglais à connaître : outcome'] },
            { nom: 'Behavior (comportement)', points: ['Ce que le commercial fait', 'Mot anglais à connaître : behavior'] },
          ] } },
        { titre: 'Le tableau de bord des ventes',
          texte: r`<p>Pour suivre la performance, le manager s'appuie sur un <b>Sales Dashboard</b>, en français un <b>tableau de bord des ventes</b>.</p>
            <div class="regle"><b>Tableau de bord des ventes :</b> fournir un aperçu des résultats mensuels (par région, par pays, etc.).</div>
            <p>L'exemple affiché en cours regroupe plusieurs blocs sur un seul écran : affaires conclues (closed business), pipeline des ventes, prévisions par trimestre, tendance du chiffre d'affaires, plus grosses affaires, et des classements par commercial (montant conclu, taux de réussite, activité).</p>
            <p class="note">Ce sont les titres visibles sur l'exemple. Le cours ne demande pas de les réciter : retiens surtout le rôle du tableau de bord.</p>` },
        { titre: 'Six règles pour les indicateurs (KPI)',
          texte: r`<p>Pour évaluer les performances des commerciaux, le cours donne six règles concernant les indicateurs (KPI). Clique sur chacune.</p>
            <p class="note">Pour les retenir : sélectionner, aligner, communiquer, échanger, soutenir, durer. La diapositive ne précise que les règles 1, 3 et 6. Pour les règles 2, 4 et 5, le détail affiché est une reformulation ajoutée.</p>`,
          visuel: { type: 'schema', forme: 'etapes', titre: 'Quelques règles concernant les indicateurs (KPI)', items: [
            { nom: 'Soyez sélectif', detail: r`Un trop grand nombre d'indicateurs est contre-productif.` },
            { nom: 'Mesurez les indicateurs qui correspondent à la stratégie commerciale', detail: r`Un indicateur n'a de sens que s'il suit ce que la stratégie cherche à obtenir.` },
            { nom: 'Communiquez', detail: r`Les indicateurs doivent être connus et compris par l'équipe.` },
            { nom: 'Échangez des informations sur les résultats avec votre équipe', detail: r`Les résultats se partagent : ils ne restent pas chez le manager.` },
            { nom: 'Apportez votre soutien', detail: r`À relier au coaching : évaluer sans accompagner est contre-performant.` },
            { nom: 'Veillez à ce que les indicateurs soient pérennes', detail: r`Ne les modifiez pas trop souvent.` },
          ] } },
        { titre: 'Exemple et pièges',
          texte: r`<p><b>Exemple.</b> Une responsable suit quarante indicateurs, en change chaque mois et garde les résultats pour elle. Elle enfreint trois règles : être sélectif, garder des indicateurs pérennes, échanger sur les résultats avec l'équipe.</p>
            <div class="piege"><b>Piège.</b> Croire que plus on mesure, mieux on pilote. Le cours dit l'inverse : un trop grand nombre d'indicateurs est contre-productif.</div>
            <div class="piege"><b>Piège.</b> Oublier le soutien. Les règles sur les KPI rejoignent le coaching : un système d'évaluation sans coaching est trop stressant et démotivant.</div>` },
        { titre: 'À toi',
          question: { enonce: r`« Veillez à ce que les indicateurs soient pérennes » signifie :`, choix: ['ne les modifiez pas trop souvent', 'limitez-en le nombre', r`faites-les connaître à l'équipe`], bonne: 0,
            pourquoi: [r`Pérenne veut dire durable : le cours précise « ne les modifiez pas trop souvent ».`,
              r`Limiter le nombre d'indicateurs correspond à la règle « Soyez sélectif ».`,
              r`Faire connaître et comprendre les indicateurs correspond à la règle « Communiquez ».`] } },
      ],
      formules: [
        { titre: 'Performance des commerciaux', quand: r`Deux dimensions : Outcome (résultats) et Behavior (comportement).`, mots: 'performance outcome behavior résultats comportement' },
        { titre: 'Sales Dashboard (tableau de bord des ventes)', quand: r`Fournir un aperçu des résultats mensuels (par région, par pays, etc.).`, mots: 'sales dashboard tableau de bord résultats mensuels' },
        { titre: 'Les six règles des indicateurs (KPI)', quand: r`Soyez sélectif (un trop grand nombre d'indicateurs est contre-productif) ; mesurez les indicateurs qui correspondent à la stratégie commerciale ; communiquez (connus et compris par l'équipe) ; échangez des informations sur les résultats avec votre équipe ; apportez votre soutien ; veillez à ce que les indicateurs soient pérennes (ne les modifiez pas trop souvent).`, mots: 'KPI indicateurs règles sélectif stratégie communiquez soutien pérennes' },
      ],
      cartes: [
        { recto: r`Quelles sont les deux dimensions de la performance des commerciaux ?`, verso: r`Outcome (résultats) et Behavior (comportement).` },
        { recto: r`À quoi sert un Sales Dashboard ?`, verso: r`À fournir un aperçu des résultats mensuels (par région, par pays, etc.).` },
        { recto: r`Récite les six règles concernant les indicateurs (KPI).`, verso: r`Soyez sélectif ; mesurez ce qui correspond à la stratégie commerciale ; communiquez ; échangez sur les résultats avec l'équipe ; apportez votre soutien ; gardez des indicateurs pérennes.` },
        { recto: r`Pourquoi faut-il être sélectif avec les indicateurs ?`, verso: r`Parce qu'un trop grand nombre d'indicateurs est contre-productif.` },
        { recto: r`Que veut dire « communiquez » dans les règles des KPI ?`, verso: r`Les indicateurs doivent être connus et compris par l'équipe.` },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'remu', nom: 'Les éléments de la rémunération',
      etapes: [
        { titre: 'Quatre éléments dans la rémunération',
          texte: r`<p class="idee">La paie d'un commercial n'est pas un seul chiffre. Elle se compose de quatre éléments, qui n'ont pas le même rôle.</p>
            <p>Clique sur chaque élément pour lire à quoi il sert.</p>`,
          visuel: { type: 'schema', forme: 'etapes', titre: 'Éléments de la rémunération des commerciaux', items: [
            { nom: 'Salaire fixe', detail: r`Une somme forfaitaire versée à intervalles réguliers.` },
            { nom: 'Les incitatifs variables', detail: r`La commission et la prime. Ils canalisent les efforts vers les objectifs stratégiques.` },
            { nom: 'Les concours de vente', detail: r`Encourager les efforts supplémentaires visant des objectifs spécifiques à court terme.` },
            { nom: 'Les avantages distinctifs', detail: r`Répondre aux besoins des commerciaux en matière de sécurité et proposer des offres compétitives.` },
          ] } },
        { titre: 'Le salaire fixe',
          texte: r`<div class="regle"><b>Salaire fixe :</b> une somme forfaitaire versée à intervalles réguliers.</div>
            <p>Il remplit trois rôles :</p>
            <ul><li>encourager l'engagement dans des <b>activités autres que la vente</b> ;</li>
            <li>tenir compte des <b>différences de potentiel entre les territoires</b> ;</li>
            <li>récompenser <b>l'expérience et la compétence</b>.</li></ul>
            <p>Logique (explication ajoutée, pas sur la diapositive) : le fixe tombe quel que soit le chiffre du mois. Il paie donc ce que le résultat immédiat ne montre pas.</p>` },
        { titre: 'Les incitatifs variables : commission et prime',
          texte: r`<p>Les incitatifs variables regroupent deux outils. Leurs définitions sont à connaître mot pour mot.</p>
            <div class="regle"><b>Commission :</b> rémunération basée sur les résultats à court terme, généralement calculée en fonction du chiffre d'affaires ou du volume de ventes.<br><b>Prime :</b> rémunération versée à la discrétion de la direction pour avoir atteint ou dépassé un certain niveau de performance.</div>
            <p>Les incitatifs variables ont trois rôles : canaliser les efforts vers les objectifs stratégiques, offrir des récompenses supplémentaires aux meilleurs éléments, encourager la réussite commerciale.</p>`,
          visuel: { type: 'schema', forme: 'colonnes', items: [
            { nom: 'Commission', points: ['Basée sur les résultats à court terme', r`Généralement calculée en fonction du chiffre d'affaires ou du volume de ventes`] },
            { nom: 'Prime', points: ['Versée à la discrétion de la direction', 'Pour avoir atteint ou dépassé un certain niveau de performance'] },
          ] } },
        { titre: 'Concours de vente et avantages distinctifs',
          texte: r`<p>Deux éléments complètent le fixe et le variable.</p>
            <p class="note">Les avantages distinctifs répondent à un besoin de <b>sécurité</b> : tu retrouves le deuxième niveau de la pyramide de Maslow.</p>`,
          visuel: { type: 'schema', forme: 'colonnes', items: [
            { nom: 'Les concours de vente', points: ['Encourager les efforts supplémentaires', 'Viser des objectifs spécifiques à court terme'] },
            { nom: 'Les avantages distinctifs', points: ['Répondre aux besoins des commerciaux en matière de sécurité', 'Proposer des offres compétitives', r`Assurance maladie et invalidité, assurance-vie, plans d'épargne retraite`] },
          ] } },
        { titre: 'Quand le salaire fixe est conseillé',
          texte: r`<p class="idee">On conseille le fixe quand payer au résultat serait injuste ou impossible.</p>
            <p>Le cours donne trois grands cas. Le premier se décline en trois situations.</p>`,
          visuel: { type: 'schema', forme: 'colonnes', items: [
            { nom: r`Lorsqu'il est difficile d'évaluer la performance`, points: ['Les tâches de la fonction ne sont pas directement rattachées à la représentation (nonselling activity)', r`Le résultat découle d'un travail d'équipe : il est difficile d'évaluer la contribution de chaque membre de l'équipe commerciale`, r`Les tâches n'auront pas de retombées concrètes rapides, en raison du long horizon temporel requis pour établir une vente`] },
            { nom: r`S'il y a un impact sur l'effort de vente`, points: [r`Les ventes résultent davantage des efforts de communication réalisés par l'entreprise ou de la qualité de ses produits que de l'effort de ses commerciaux`] },
            { nom: r`Si le commercial manque d'expérience`, points: [r`Il manque d'expérience, ou il ne maîtrise pas les produits ou les marchés`] },
          ] } },
        { titre: 'Exemple et pièges',
          texte: r`<p><b>Exemple.</b> Une ingénieure d'affaires vend des installations industrielles. La vente prend dix-huit mois et mobilise toute une équipe. Deux cas du cours se cumulent : long horizon temporel et travail d'équipe. Le salaire fixe est conseillé.</p>
            <div class="piege"><b>Piège.</b> Confondre commission et prime. La <b>commission</b> se calcule sur le chiffre d'affaires ou le volume de ventes. La <b>prime</b> est versée à la discrétion de la direction, quand un niveau de performance est atteint ou dépassé.</div>
            <div class="piege"><b>Piège.</b> Confondre concours de vente et prime. Le <b>concours</b> vise des efforts supplémentaires sur des objectifs spécifiques à court terme.</div>` },
        { titre: 'À toi',
          question: { enonce: r`Quel élément de la rémunération encourage l'engagement dans des activités autres que la vente ?`, choix: ['La commission', 'Le salaire fixe', 'Le concours de vente'], bonne: 1,
            pourquoi: [r`La commission est basée sur les résultats à court terme : elle pousse à vendre, pas aux activités autres que la vente.`,
              r`C'est l'un des trois rôles du salaire fixe, avec la prise en compte des territoires et la récompense de l'expérience et de la compétence.`,
              r`Le concours encourage des efforts supplémentaires sur des objectifs spécifiques à court terme.`] } },
      ],
      formules: [
        { titre: 'Salaire fixe', quand: r`Une somme forfaitaire versée à intervalles réguliers. Rôles : encourager l'engagement dans des activités autres que la vente ; tenir compte des différences de potentiel entre les territoires ; récompenser l'expérience et la compétence.`, mots: 'salaire fixe forfaitaire territoires expérience compétence' },
        { titre: 'Commission', quand: r`Rémunération basée sur les résultats à court terme, généralement calculée en fonction du chiffre d'affaires ou du volume de ventes.`, mots: 'commission variable court terme chiffre affaires volume' },
        { titre: 'Prime', quand: r`Rémunération versée à la discrétion de la direction pour avoir atteint ou dépassé un certain niveau de performance.`, mots: 'prime variable discrétion direction performance' },
        { titre: 'Rôles des incitatifs variables', quand: r`Canaliser les efforts vers les objectifs stratégiques ; offrir des récompenses supplémentaires aux meilleurs éléments ; encourager la réussite commerciale.`, mots: 'incitatifs variables rôles objectifs stratégiques' },
        { titre: 'Concours de vente et avantages distinctifs', quand: r`Concours de vente : encourager les efforts supplémentaires visant des objectifs spécifiques à court terme. Avantages distinctifs : répondre aux besoins des commerciaux en matière de sécurité et proposer des offres compétitives (assurance maladie et invalidité, assurance-vie, plans d'épargne retraite).`, mots: 'concours de vente avantages distinctifs assurance retraite sécurité' },
        { titre: 'Quand le salaire fixe est conseillé', quand: r`Lorsqu'il est difficile d'évaluer la performance (tâches non rattachées à la représentation, travail d'équipe, long horizon temporel) ; s'il y a un impact sur l'effort de vente (les ventes résultent davantage de la communication de l'entreprise ou de la qualité des produits que de l'effort des commerciaux) ; si le commercial manque d'expérience ou ne maîtrise pas les produits ou les marchés.`, mots: 'salaire fixe conseillé nonselling équipe horizon expérience' },
      ],
      cartes: [
        { recto: r`Quels sont les quatre éléments de la rémunération des commerciaux ?`, verso: r`Le salaire fixe, les incitatifs variables (commission et prime), les concours de vente, les avantages distinctifs.` },
        { recto: r`Définis la commission.`, verso: r`Rémunération basée sur les résultats à court terme, généralement calculée en fonction du chiffre d'affaires ou du volume de ventes.` },
        { recto: r`Définis la prime.`, verso: r`Rémunération versée à la discrétion de la direction pour avoir atteint ou dépassé un certain niveau de performance.` },
        { recto: r`Quels sont les trois rôles du salaire fixe ?`, verso: r`Encourager l'engagement dans des activités autres que la vente ; tenir compte des différences de potentiel entre les territoires ; récompenser l'expérience et la compétence.` },
        { recto: r`Quels exemples d'avantages distinctifs le cours donne-t-il ?`, verso: r`Assurance maladie et invalidité, assurance-vie, plans d'épargne retraite.` },
        { recto: r`Dans quels cas le salaire fixe est-il conseillé ?`, verso: r`Quand la performance est difficile à évaluer (activités hors vente, travail d'équipe, long horizon temporel), quand les ventes dépendent surtout de la communication ou des produits de l'entreprise, quand le commercial manque d'expérience.` },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'plans', nom: 'Commission, prime et plans mixtes',
      etapes: [
        { titre: 'La commission : des taux qui varient',
          texte: r`<p class="idee">Il n'y a pas un taux de commission unique. L'entreprise le règle pour orienter l'effort.</p>
            <div class="regle">Les taux de commission appliqués peuvent <b>varier</b> selon les catégories de produits à représenter, les territoires à occuper et le type de clientèle à desservir.</div>
            <p>Trois critères à retenir : <b>produits</b>, <b>territoires</b>, <b>clientèle</b>.</p>` },
        { titre: 'Quand une vente se concrétise-t-elle ?',
          texte: r`<p>C'est la question clé dès qu'on paie à la commission : la vente compte-t-elle à la commande, à la livraison, au paiement ? Ces trois exemples ne sont pas sur la diapositive, qui pose seulement la règle :</p>
            <div class="regle">Il convient de <b>définir précisément ce qu'on entend par « vente »</b> afin d'éviter toute confusion et tout mécontentement.</div>
            <p>Sinon, le commercial peut jouer sur les dates, dans les deux sens.</p>`,
          visuel: { type: 'schema', forme: 'colonnes', items: [
            { nom: 'Avancer', points: ['Le commercial peut inclure une commande future dans la période en cours', 'Ce qui est avantageux pour le calcul de la commission'] },
            { nom: 'Retarder', points: ['Le commercial peut retarder une vente et la reporter à une période ultérieure', 'Afin de bénéficier pleinement du taux de commission futur'] },
          ] } },
        { titre: 'La prime au rendement',
          texte: r`<div class="regle"><b>La prime au rendement</b> est une forme de rémunération qui peut s'ajouter à une commission ou la remplacer.</div>
            <p>Il existe différentes formes : argent, bons d'échange pour des produits tangibles, voyage, etc.</p>
            <p>Quand la verse-t-on ? Une enquête portant sur plus de 500 plans de rémunération donne la réponse (source : Johnston and Marshall, 2021).</p>
            <p class="note">Plus d'un plan sur deux verse les primes chaque mois. Le rythme semestriel est presque inexistant.</p>`,
          visuel: { type: 'schema', forme: 'etapes', titre: 'Fréquence de versement des primes, de la plus courante à la plus rare', items: [
            { nom: 'Mensuellement : 52 %', detail: r`Le rythme le plus courant : plus de la moitié des plans.` },
            { nom: 'Trimestriellement : 24 %', detail: r`Environ un plan sur quatre.` },
            { nom: 'Annuellement : 21 %', detail: r`Environ un plan sur cinq.` },
            { nom: 'Semestriellement : 3 %', detail: r`Le rythme le plus rare.` },
          ] } },
        { titre: 'Les plans de rémunération mixte',
          texte: r`<p class="idee">Un plan mixte combine du fixe et du variable. Tout l'enjeu est le dosage.</p>
            <div class="regle">Tâches liées directement à la vente à court terme : une <b>part de variable relativement haute</b>.<br>Tâches plutôt liées à la vente relationnelle : une <b>part fixe plus importante</b>, et une part de variable relativement plus faible.</div>
            <p>Le cours ajoute deux points à régler dans un plan mixte : les <b>primes plafonnées</b>, et de nouveau la question « Quand une vente se concrétise-t-elle ? ».</p>`,
          visuel: { type: 'schema', forme: 'colonnes', items: [
            { nom: 'Vente à court terme', points: ['Tâches liées directement à la vente à court terme', 'Part de variable relativement haute'] },
            { nom: 'Vente relationnelle', points: ['Tâches plutôt liées à la vente relationnelle', 'Part fixe plus importante', 'Part de variable relativement plus faible'] },
          ] } },
        { titre: 'Choisir le plan le plus approprié',
          texte: r`<p>Le choix du plan se fait entre la vente et les RH. Le cours commence par une étape préliminaire :</p>
            <div class="regle">Une bonne étape préliminaire consiste à <b>déterminer les préférences actuelles de ses vendeurs</b> pour diverses récompenses.</div>
            <ul><li>Déterminer le type de commerciaux, la taille de la force de vente et les ressources disponibles.</li>
            <li>Déterminer un montant brut attrayant pour la rémunération.</li>
            <li>Motiver les vendeurs qui gèrent bien les relations clients.</li></ul>
            <p>Pour attirer les meilleurs talents, il est important de déterminer le montant de la rémunération totale compétitive <b>par rapport aux entreprises du même secteur</b>.</p>
            <p class="note">Tu peux faire le lien avec Vroom : connaître les préférences des vendeurs, c'est connaître la valeur qu'ils accordent à chaque récompense, donc la valence.</p>` },
        { titre: 'À toi',
          question: { enonce: r`Une entreprise pratique surtout la vente relationnelle. D'après le cours, son plan de rémunération mixte doit proposer :`, choix: ['une part de variable relativement haute', 'une part fixe plus importante et une part de variable relativement plus faible', 'uniquement des commissions, sans fixe'], bonne: 1,
            pourquoi: [r`Une part de variable relativement haute convient aux tâches liées directement à la vente à court terme.`,
              r`Pour la vente relationnelle, le cours recommande une part fixe plus importante et une part de variable relativement plus faible.`,
              r`Un plan mixte combine fixe et variable. Et la vente relationnelle demande justement davantage de fixe.`] } },
      ],
      formules: [
        { titre: 'Taux de commission', quand: r`Ils peuvent varier selon les catégories de produits à représenter, les territoires à occuper et le type de clientèle à desservir.`, mots: 'commission taux produits territoires clientèle' },
        { titre: 'Quand une vente se concrétise-t-elle ?', quand: r`Il convient de définir précisément ce qu'on entend par « vente » afin d'éviter toute confusion et tout mécontentement. Le commercial peut inclure une commande future dans la période en cours (avantageux pour la commission) ou retarder une vente pour bénéficier pleinement du taux de commission futur.`, mots: 'vente concrétise définir commission période retarder' },
        { titre: 'Prime au rendement', quand: r`Forme de rémunération qui peut s'ajouter à une commission ou la remplacer. Formes : argent, bons d'échange pour des produits tangibles, voyage, etc. Versement, sur plus de 500 plans : 52 % mensuellement, 24 % trimestriellement, 21 % annuellement, 3 % semestriellement.`, mots: 'prime rendement fréquence mensuellement enquête 500 plans' },
        { titre: 'Plans de rémunération mixte', quand: r`Vente à court terme : part de variable relativement haute. Vente relationnelle : part fixe plus importante et part de variable relativement plus faible. À régler aussi : les primes plafonnées, et le moment où une vente se concrétise.`, mots: 'plan mixte fixe variable court terme relationnelle plafonnées' },
        { titre: 'Choisir le plan de rémunération', quand: r`Étape préliminaire : déterminer les préférences actuelles de ses vendeurs pour diverses récompenses. Déterminer le type de commerciaux, la taille de la force de vente et les ressources disponibles ; un montant brut attrayant ; motiver les vendeurs qui gèrent bien les relations clients. Pour attirer les meilleurs talents : une rémunération totale compétitive par rapport aux entreprises du même secteur.`, mots: 'choisir plan rémunération RH préférences vendeurs talents secteur' },
      ],
      cartes: [
        { recto: r`Selon quels critères les taux de commission peuvent-ils varier ?`, verso: r`Les catégories de produits à représenter, les territoires à occuper et le type de clientèle à desservir.` },
        { recto: r`Pourquoi faut-il définir précisément ce qu'est une « vente » ?`, verso: r`Pour éviter toute confusion et tout mécontentement : sinon le commercial peut avancer une commande future ou retarder une vente selon ce qui l'arrange pour sa commission.` },
        { recto: r`Qu'est-ce que la prime au rendement ?`, verso: r`Une forme de rémunération qui peut s'ajouter à une commission ou la remplacer (argent, bons d'échange pour des produits tangibles, voyage, etc.).` },
        { recto: r`À quelle fréquence verse-t-on les primes (enquête sur plus de 500 plans) ?`, verso: r`52 % mensuellement, 24 % trimestriellement, 21 % annuellement, 3 % semestriellement.` },
        { recto: r`Plan mixte : quel dosage pour la vente à court terme ? Pour la vente relationnelle ?`, verso: r`Court terme : part de variable relativement haute. Relationnelle : part fixe plus importante, part de variable relativement plus faible.` },
        { recto: r`Quelle est la bonne étape préliminaire pour choisir un plan de rémunération ?`, verso: r`Déterminer les préférences actuelles de ses vendeurs pour diverses récompenses.` },
      ],
    },
  ],
  questions: [
    /* ---------------------------- enjeux ---------------------------- */
    { id: 'en1', notion: 'enjeux', enonce: r`Le cours définit la motivation comme :`, choix: [r`le niveau d'effort qu'un commercial est prêt à fournir dans chacune des activités ou des tâches associées à sa fonction`, r`le niveau de résultats qu'un commercial obtient dans chacune des activités ou des tâches associées à sa fonction`, r`la valeur qu'un commercial accorde aux récompenses associées à chacune de ses activités ou de ses tâches`], bonne: 0,
      pourquoi: [r`C'est la définition exacte : la motivation est un niveau d'effort.`, r`Le résultat obtenu relève de la performance (outcome). La motivation est l'effort que le commercial est prêt à fournir.`, r`La valeur accordée aux récompenses est la valence, l'une des trois perceptions de Vroom.`] },
    { id: 'en2', notion: 'enjeux', enonce: r`Selon le SARATOGA Institute, quelle part des démissions s'explique par l'envie d'une plus forte rémunération ?`, choix: ['33 %', '20 %', '12 %'], bonne: 2,
      pourquoi: [r`33 % est le poids des mauvaises relations avec le supérieur direct, la première cause.`, r`20 % est le poids des insatisfactions liées au travail, la deuxième cause.`, r`La rémunération ne pèse que 12 % : c'est la quatrième cause.`] },
    { id: 'en3', notion: 'enjeux', enonce: r`Quelle est la deuxième cause de démission dans l'étude citée ?`, choix: ['Les insatisfactions liées au travail', r`L'absence de perspectives d'évolution`, 'Les motifs personnels'], bonne: 0,
      pourquoi: [r`20 %, juste derrière les mauvaises relations avec le supérieur direct (33 %).`, r`C'est la troisième cause, avec 19 %.`, r`Ce sont les moins cités : 5 %.`] },
    { id: 'en4', notion: 'enjeux', enonce: r`Laquelle de ces propositions est une « réponse de la gestion de ventes » (Ingram et al., 2024) ?`, choix: ['Tirer parti des technologies disponibles pour favoriser la réussite commerciale', 'Augmenter la productivité commerciale', r`Mieux intégrer l'évaluation des performances des commerciaux`], bonne: 1,
      pourquoi: [r`C'est l'un des six moteurs du changement, pas l'une des trois réponses.`, r`Les trois réponses sont : créer de la valeur pour le client, augmenter la productivité commerciale, améliorer le leadership commercial.`, r`C'est l'un des six moteurs du changement (Johnston & Marshall), pas une réponse.`] },
    { id: 'en5', notion: 'enjeux', enonce: r`Parmi les moteurs du changement, le style de management doit évoluer :`, choix: [r`d'une approche directive vers une approche d'accompagnement`, r`d'une approche d'accompagnement vers une approche directive`, r`d'une approche relationnelle vers une approche transactionnelle`], bonne: 0,
      pourquoi: [r`C'est la formulation exacte de la diapositive sur les moteurs du changement.`, r`C'est le sens inverse : le cours va du directif vers l'accompagnement.`, r`Le cours parle au contraire d'établir des relations clients durables, et cette opposition ne concerne pas le style de management.`] },
    { id: 'en6', notion: 'enjeux', enonce: r`Quelle problématique de la gestion de la force de vente le cours associe-t-il aux démissions ?`, choix: ['Le taux de rotation de la force de vente et son impact sur le climat de travail', 'Le plafonnement des primes dans les plans mixtes', r`Le trop grand nombre d'indicateurs de performance`], bonne: 0,
      pourquoi: [r`C'est la problématique affichée avec la question « Quelles sont les principales causes de démission en entreprise ? ».`, r`Les primes plafonnées sont un point des plans de rémunération mixte, sans lien avec cette diapositive.`, r`C'est une règle sur les KPI (« soyez sélectif »), pas la problématique des démissions.`] },
    { id: 'en7', notion: 'enjeux', enonce: r`Laquelle de ces propositions est un « moteur du changement » (Johnston & Marshall, 2021) ?`, choix: ['Créer de la valeur pour le client', r`Renforcer l'appropriation des tâches et l'engagement des commerciaux`, 'Améliorer le leadership commercial'], bonne: 1,
      pourquoi: [r`C'est l'une des trois réponses de la gestion de ventes (Ingram et al.).`, r`C'est bien l'un des six moteurs du changement.`, r`C'est l'une des trois réponses de la gestion de ventes, pas un moteur.`] },
    { id: 'en8', notion: 'enjeux', enonce: r`Les chiffres sur les causes de démission proviennent :`, choix: [r`d'un panel de 19 700 salariés ayant démissionné`, r`d'une enquête portant sur plus de 500 plans de rémunération`, r`d'un tableau de bord des ventes mensuel`], bonne: 0,
      pourquoi: [r`Source : SARATOGA Institute, panel de 19 700 salariés ayant démissionné.`, r`Cette enquête concerne la fréquence de versement des primes, pas les démissions.`, r`Le tableau de bord donne un aperçu des résultats mensuels des ventes. Il ne dit rien des démissions.`] },
    { id: 'en9', notion: 'enjeux', ouverte: true, enonce: r`Définissez la motivation d'un commercial et précisez à quoi doit correspondre la somme de ses efforts.`,
      modele: r`La motivation se définit comme le niveau d'effort qu'un commercial est prêt à fournir dans chacune des activités ou des tâches associées à sa fonction. La somme des efforts déployés par ce commercial pour des activités de vente doit en principe correspondre aux résultats escomptés.`,
      attendu: [r`La définition exacte : le <b>niveau d'effort</b> qu'un commercial est <b>prêt à fournir</b> dans chacune des activités ou tâches associées à sa fonction.`, r`Le lien avec les résultats : la somme des efforts doit en principe correspondre aux <b>résultats escomptés</b>.`] },
    { id: 'en10', notion: 'enjeux', ouverte: true, enonce: r`D'après l'étude du SARATOGA Institute citée en cours, quelles sont les trois premières causes de démission en entreprise ? Précisez la place de la rémunération.`,
      modele: r`Les mauvaises relations avec le supérieur direct (33 %), les insatisfactions liées au travail (20 %) et l'absence de perspectives d'évolution (19 %). L'envie d'une plus forte rémunération n'est que la quatrième cause, avec 12 %.`,
      attendu: [r`La première cause : les <b>mauvaises relations avec le supérieur direct (33 %)</b>.`, r`Puis les <b>insatisfactions liées au travail (20 %)</b> et l'<b>absence de perspectives d'évolution (19 %)</b>.`, r`L'<b>envie d'une plus forte rémunération</b> : quatrième cause seulement, 12 %.`] },
    { id: 'en10b', notion: 'enjeux', ouverte: true, enonce: r`À quelle problématique de la gestion de la force de vente le cours relie-t-il les causes de démission ?`,
      modele: r`Au taux de rotation de la force de vente et à son impact sur le climat de travail.`,
      attendu: [r`Le <b>taux de rotation</b> de la force de vente.`, r`Son impact sur le <b>climat de travail</b>.`] },
    { id: 'en11', notion: 'enjeux', ouverte: true, enonce: r`Citez les six moteurs du changement dans la vente et la gestion de ventes.`,
      modele: r`Établir des relations clients durables ; mettre en place des structures organisationnelles commerciales adaptables aux besoins des clients ; renforcer l'appropriation des tâches et l'engagement des commerciaux ; faire évoluer le style de management d'une approche directive vers une approche d'accompagnement ; tirer parti des technologies disponibles ; mieux intégrer l'évaluation des performances des commerciaux.`,
      attendu: [r`<b>Relations clients durables</b> et <b>structures organisationnelles adaptables</b> aux besoins des clients.`, r`<b>Appropriation des tâches</b> et <b>engagement</b> des commerciaux.`, r`Management d'une approche <b>directive</b> vers une approche d'<b>accompagnement</b>.`, r`<b>Technologies disponibles</b> et <b>évaluation des performances</b> mieux intégrée.`] },
    { id: 'en11b', notion: 'enjeux', ouverte: true, enonce: r`Citez les trois réponses de la gestion de ventes (Ingram et al., 2024).`,
      modele: r`Créer de la valeur pour le client, augmenter la productivité commerciale et améliorer le leadership commercial.`,
      attendu: [r`Créer de la <b>valeur pour le client</b>.`, r`Augmenter la <b>productivité commerciale</b>.`, r`Améliorer le <b>leadership commercial</b>.`] },

    /* ---------------------------- besoins ---------------------------- */
    { id: 'be1', notion: 'besoins', enonce: r`Dans la pyramide de Maslow du cours, quel est l'ordre des niveaux, de la base au sommet ?`, choix: ['Physiologiques, Sécurité, Liens sociaux, Ego, Accomplissement', 'Sécurité, Physiologiques, Liens sociaux, Ego, Accomplissement', 'Physiologiques, Sécurité, Ego, Liens sociaux, Accomplissement'], bonne: 0,
      pourquoi: [r`C'est l'ordre de la diapositive, de la base au sommet.`, r`Les besoins physiologiques sont à la base, sous la sécurité.`, r`Les liens sociaux viennent avant l'ego : on cherche l'acceptation avant l'estime.`] },
    { id: 'be2', notion: 'besoins', enonce: r`« Estime de soi-même (amour-propre) et estime des autres (réputation) » : de quel niveau s'agit-il ?`, choix: ['Liens sociaux', 'Ego', 'Accomplissement'], bonne: 1,
      pourquoi: [r`Les liens sociaux regroupent la vie en société (acceptation), l'amitié et l'amour.`, r`Le niveau Ego peut être divisé en deux : estime de soi-même et estime des autres.`, r`L'accomplissement, c'est réaliser tout son potentiel, être créatif, se dépasser.`] },
    { id: 'be3', notion: 'besoins', enonce: r`« Protection contre la menace, la privation, le danger » : de quel niveau de Maslow s'agit-il ?`, choix: ['Physiologiques', 'Sécurité', 'Liens sociaux'], bonne: 1,
      pourquoi: [r`Le niveau physiologique couvre la protection contre les éléments, le repos, l'exercice et la nourriture.`, r`C'est exactement le contenu du niveau Sécurité.`, r`Les liens sociaux concernent l'acceptation, l'amitié et l'amour.`] },
    { id: 'be4', notion: 'besoins', enonce: r`« Besoin de réaliser tout son potentiel, être créatif, se dépasser » : de quel niveau s'agit-il ?`, choix: ['Accomplissement', 'Ego', 'Sécurité'], bonne: 0,
      pourquoi: [r`C'est le sommet de la pyramide.`, r`L'ego porte sur l'estime : amour-propre et réputation.`, r`La sécurité est une protection contre la menace, la privation et le danger.`] },
    { id: 'be5', notion: 'besoins', enonce: r`Selon Herzberg, l'absence des facteurs d'hygiène entraîne :`, choix: [r`l'insatisfaction`, 'la satisfaction', 'la motivation'], bonne: 0,
      pourquoi: [r`« L'absence FAIT MAL » : sans facteurs d'hygiène, le salarié est insatisfait.`, r`La satisfaction vient de la présence des facteurs de motivation.`, r`La motivation vient de la présence des facteurs de motivation, pas de l'absence des facteurs d'hygiène.`] },
    { id: 'be6', notion: 'besoins', enonce: r`Lequel de ces éléments est un facteur de motivation (cause de satisfaction) dans la liste de Herzberg ?`, choix: ['La rémunération', 'La reconnaissance', 'Les conditions de travail'], bonne: 1,
      pourquoi: [r`La rémunération est un facteur d'hygiène, extrinsèque.`, r`La reconnaissance est un facteur valorisant, intrinsèque, avec l'accomplissement, l'épanouissement au travail, la responsabilité et la promotion.`, r`Les conditions de travail sont un facteur d'ambiance et d'hygiène.`] },
    { id: 'be7', notion: 'besoins', enonce: r`Lequel de ces éléments est un facteur d'hygiène (cause de mécontentement) dans la liste de Herzberg ?`, choix: ['Les relations avec les supérieurs', 'La responsabilité', r`L'accomplissement`], bonne: 0,
      pourquoi: [r`C'est un facteur d'ambiance et d'hygiène, extrinsèque. À rapprocher de la première cause de démission.`, r`La responsabilité est un facteur de motivation, intrinsèque.`, r`L'accomplissement est un facteur de motivation, celui dont la barre de satisfaction est la plus longue.`] },
    { id: 'be8', notion: 'besoins', enonce: r`Quel est le principe de la pyramide de Maslow donné en cours ?`, choix: ['La satisfaction des besoins de niveau inférieur est une source de motivation pour atteindre la satisfaction des besoins de niveau supérieur', 'La satisfaction des besoins de niveau supérieur est une source de motivation pour atteindre la satisfaction des besoins de niveau inférieur', r`La motivation à consacrer des efforts à une tâche donnée dépend de trois types de perceptions : attente, instrumentalité, valence`], bonne: 0,
      pourquoi: [r`C'est la phrase du cours : on progresse de niveau en niveau, du bas vers le haut.`, r`Le sens est inversé : on part des besoins de niveau inférieur pour monter vers le niveau supérieur.`, r`C'est la théorie VIE de Vroom, pas celle de Maslow.`] },
    { id: 'be9', notion: 'besoins', enonce: r`Sur la diapositive qui rapproche Maslow et Herzberg, les facteurs d'hygiène correspondent :`, choix: ['aux besoins au niveau inférieur', 'aux besoins au niveau supérieur', 'au seul besoin d\'accomplissement'], bonne: 0,
      pourquoi: [r`Facteurs d'hygiène et besoins au niveau inférieur vont ensemble : leur absence fait mal.`, r`Les besoins au niveau supérieur correspondent aux facteurs de motivation.`, r`L'accomplissement est au sommet : il relève des facteurs de motivation.`] },
    { id: 'be10', notion: 'besoins', enonce: r`Un responsable augmente tous les salaires fixes en espérant que son équipe « se dépasse ». Que prévoit la théorie de Herzberg ?`, choix: [r`Il évite l'insatisfaction, mais il lui faudra des facteurs de motivation (reconnaissance, responsabilité…) pour motiver`, 'La motivation augmentera durablement, car la rémunération est le premier facteur de motivation', r`L'insatisfaction augmentera, car la rémunération est une cause de mécontentement`], bonne: 0,
      pourquoi: [r`La rémunération est un facteur d'hygiène. La satisfaction et la motivation viennent de la présence des facteurs de motivation.`, r`La rémunération n'est pas un facteur de motivation chez Herzberg : c'est un facteur d'hygiène.`, r`C'est l'absence d'un facteur d'hygiène qui crée l'insatisfaction. Ici, il est au contraire renforcé.`] },
    { id: 'be11', notion: 'besoins', ouverte: true, enonce: r`Citez les cinq niveaux de la pyramide de Maslow, de la base au sommet.`,
      modele: r`Physiologiques, Sécurité, Liens sociaux, Ego, Accomplissement.`,
      attendu: [r`La base : <b>Physiologiques</b>, puis <b>Sécurité</b>.`, r`Le milieu : <b>Liens sociaux</b>, puis <b>Ego</b>.`, r`Le sommet : <b>Accomplissement</b>.`] },
    { id: 'be11b', notion: 'besoins', ouverte: true, enonce: r`Énoncez le principe sur lequel repose la pyramide de Maslow.`,
      modele: r`Le besoin est le moteur des actions humaines. La satisfaction des besoins de niveau inférieur est une source de motivation pour atteindre la satisfaction des besoins de niveau supérieur.`,
      attendu: [r`Le <b>besoin</b> est le <b>moteur</b> des actions humaines.`, r`La satisfaction des besoins de <b>niveau inférieur</b> motive à atteindre celle des besoins de <b>niveau supérieur</b>.`] },
    { id: 'be11c', notion: 'besoins', ouverte: true, enonce: r`Que recouvrent les niveaux « Ego » et « Accomplissement » de la pyramide de Maslow ?`,
      modele: r`L'ego se divise en estime de soi-même (amour-propre) et estime des autres (réputation). L'accomplissement est le besoin de réaliser tout son potentiel, d'être créatif et de se dépasser.`,
      attendu: [r`Ego : <b>estime de soi-même</b> (amour-propre) et <b>estime des autres</b> (réputation).`, r`Accomplissement : <b>réaliser tout son potentiel</b>, être créatif, <b>se dépasser</b>.`] },
    { id: 'be12', notion: 'besoins', ouverte: true, enonce: r`Quelles sont les deux familles de facteurs de la théorie de Herzberg, et quel est l'effet de chacune ?`,
      modele: r`Les facteurs d'hygiène (ou d'ambiance), extrinsèques : leur absence entraîne l'insatisfaction. Les facteurs de motivation (ou valorisants), intrinsèques : leur présence entraîne la satisfaction et la motivation.`,
      attendu: [r`Les deux familles : <b>facteurs d'hygiène</b> (ambiance, extrinsèques) et <b>facteurs de motivation</b> (valorisants, intrinsèques).`, r`Leurs effets : l'<b>absence</b> des facteurs d'hygiène entraîne l'insatisfaction ; la <b>présence</b> des facteurs de motivation entraîne satisfaction et motivation.`] },
    { id: 'be12b', notion: 'besoins', ouverte: true, enonce: r`Citez deux facteurs d'hygiène et deux facteurs de motivation de la liste de Herzberg, et dites dans quelle famille se range la rémunération.`,
      modele: r`Facteurs d'hygiène : les conditions de travail et les relations avec les supérieurs ; facteurs de motivation : la reconnaissance et la responsabilité. La rémunération est un facteur d'hygiène.`,
      attendu: [r`Deux <b>facteurs d'hygiène</b> parmi : politique entreprise, compétence d'encadrement, relations avec les supérieurs, rémunération, relations avec le groupe, conditions de travail, vie professionnelle, statut.`, r`Deux <b>facteurs de motivation</b> parmi : accomplissement, reconnaissance, épanouissement au travail, responsabilité, promotion.`, r`La <b>rémunération</b> est un <b>facteur d'hygiène</b>.`] },
    { id: 'be13', notion: 'besoins', ouverte: true, enonce: r`Quel lien le cours établit-il entre la pyramide de Maslow et la théorie de Herzberg ?`,
      modele: r`Les facteurs d'hygiène de Herzberg correspondent aux besoins au niveau inférieur de la pyramide de Maslow : leur absence fait mal (insatisfaction). Les facteurs de motivation correspondent aux besoins au niveau supérieur : leur présence fait du bien (satisfaction, motivation).`,
      attendu: [r`Facteurs d'hygiène = besoins au <b>niveau inférieur</b> ; leur absence entraîne l'insatisfaction.`, r`Facteurs de motivation = besoins au <b>niveau supérieur</b> ; leur présence entraîne satisfaction et motivation.`, r`Les formules « l'absence fait mal » et « la présence fait du bien ».`] },

    /* ---------------------------- extint ---------------------------- */
    { id: 'ex1', notion: 'extint', enonce: r`Selon le cours, les stimulants extrinsèques (augmentations de salaire, primes, mesures incitatives) :`, choix: ['ont une efficacité limitée et servent à éviter la démotivation', 'sont le moyen le plus durable de développer la motivation au travail', 'sont à vérifier lors du recrutement'], bonne: 0,
      pourquoi: [r`Ce sont deux des trois caractéristiques du cours. La troisième : ils peuvent être pervers.`, r`Le cours dit l'inverse : efficacité limitée, et il faut les renouveler fréquemment.`, r`Ce sont les facteurs intrinsèques qui sont à vérifier lors du recrutement.`] },
    { id: 'ex2', notion: 'extint', enonce: r`Lequel de ces points est un effet pervers des stimulants extrinsèques cité en cours ?`, choix: ['Il faut les renouveler fréquemment', r`Ils développent trop l'autonomie des commerciaux`, 'Ils rendent le recrutement plus difficile'], bonne: 0,
      pourquoi: [r`Avec « ce n'est jamais assez » et le risque de démotivation de ceux qui n'en bénéficient pas, c'est l'un des trois effets pervers.`, r`L'autonomie est un facteur de motivation intrinsèque. Le cours ne la relie pas aux stimulants extrinsèques.`, r`Le cours ne dit rien de tel. Le recrutement est cité pour les facteurs intrinsèques, à vérifier à ce moment-là.`] },
    { id: 'ex3', notion: 'extint', enonce: r`Les facteurs intrinsèques sont, d'après le cours :`, choix: ['à vérifier lors du recrutement et de la responsabilité directe du responsable', 'à renouveler fréquemment et à la discrétion de la direction', r`d'une efficacité limitée et utiles surtout pour éviter la démotivation`], bonne: 0,
      pourquoi: [r`Ce sont les deux points de la diapositive sur la motivation intrinsèque.`, r`« À renouveler fréquemment » décrit les stimulants extrinsèques. « À la discrétion de la direction » décrit la prime.`, r`C'est la description des stimulants extrinsèques.`] },
    { id: 'ex4', notion: 'extint', enonce: r`Lequel de ces moyens relève de la motivation intrinsèque, sous la responsabilité directe du responsable ?`, choix: ['La délégation', 'Le concours de vente', 'La prime'], bonne: 0,
      pourquoi: [r`La délégation fait partie des trois moyens du responsable, avec la reconnaissance et le développement personnel.`, r`Les concours figurent dans la liste des stimulants extrinsèques.`, r`Les primes sont un stimulant extrinsèque.`] },
    { id: 'ex5', notion: 'extint', enonce: r`Dans la balance du cours, lequel de ces éléments est un facteur d'hygiène de vie et d'ambiance ?`, choix: [r`La sécurité de l'emploi`, 'La considération', 'Les responsabilités'], bonne: 0,
      pourquoi: [r`Avec le salaire et les conditions de travail, c'est l'un des trois facteurs d'hygiène de la balance.`, r`La considération est un facteur de motivation, intrinsèque.`, r`Les responsabilités sont un facteur de motivation, intrinsèque.`] },
    { id: 'ex6', notion: 'extint', enonce: r`Dans la balance du cours, satisfaire les facteurs de motivation (considération, responsabilités, autonomie) :`, choix: ['développe la motivation au travail', 'évite la démotivation', r`entraîne l'insatisfaction`], bonne: 0,
      pourquoi: [r`C'est la phrase inscrite sous la colonne des facteurs de motivation.`, r`« Évite la démotivation » est l'effet des facteurs d'hygiène.`, r`L'insatisfaction vient de l'absence des facteurs d'hygiène.`] },
    { id: 'ex7', notion: 'extint', enonce: r`Après sa troisième prime de l'année, un commercial se plaint encore : « Ce n'est jamais assez. » Cette situation illustre :`, choix: ['un effet pervers des stimulants extrinsèques', r`une faible attente au sens de Vroom`, r`l'absence d'un facteur d'hygiène`], bonne: 0,
      pourquoi: [r`« Ce n'est jamais assez » est mot pour mot le premier effet pervers cité en cours.`, r`L'attente porte sur le lien entre effort et performance. Ici, le commercial ne doute pas de sa performance.`, r`Le facteur d'hygiène (la rémunération) est bien présent : il a reçu trois primes.`] },
    { id: 'ex8', notion: 'extint', enonce: r`D'après le titre de la diapositive de synthèse, quelle est la composante essentielle de la performance ?`, choix: ['La motivation', 'La rémunération', 'Le tableau de bord des ventes'], bonne: 0,
      pourquoi: [r`« La motivation est la composante essentielle de la performance. »`, r`La rémunération (le salaire) est un facteur d'hygiène : elle évite la démotivation.`, r`Le tableau de bord donne un aperçu des résultats. C'est un outil de suivi, pas une composante de la performance.`] },
    { id: 'ex9', notion: 'extint', enonce: r`La question « La carotte ou le bâton pour les commerciaux ? » illustre en cours :`, choix: ['la motivation extrinsèque', 'la motivation intrinsèque', 'le coaching'], bonne: 0,
      pourquoi: [r`Elle accompagne la diapositive sur les stimulants extrinsèques : augmentations, primes, concours.`, r`La motivation intrinsèque passe par la reconnaissance, la délégation et le développement personnel.`, r`Le coaching vise à libérer le potentiel et développer l'autonomie : l'opposé de la carotte et du bâton.`] },
    { id: 'ex10', notion: 'extint', enonce: r`Dans la diapositive sur la motivation intrinsèque, le « développement personnel » recouvre :`, choix: [r`l'expérience ; les compétences, aptitudes, capacités`, 'la reconnaissance, la gratitude, la valorisation', r`le salaire, la sécurité de l'emploi, les conditions de travail`], bonne: 0,
      pourquoi: [r`Ce sont les deux sous-points du développement personnel.`, r`C'est un autre moyen du responsable, distinct du développement personnel.`, r`Ce sont les facteurs d'hygiène de la balance, extrinsèques.`] },
    { id: 'ex11', notion: 'extint', ouverte: true, enonce: r`Quelle est la différence entre motivation extrinsèque et motivation intrinsèque ? Donnez des exemples de chacune.`,
      modele: r`La motivation extrinsèque vient de stimulants extrinsèques (augmentations, primes, concours), qui ont une efficacité limitée et servent à éviter la démotivation. La motivation intrinsèque vient des facteurs intrinsèques (reconnaissance, délégation, développement personnel), qui sont à vérifier lors du recrutement et de la responsabilité directe du responsable.`,
      attendu: [r`Extrinsèque : <b>stimulants</b> comme les augmentations, primes, concours ; efficacité limitée, servent à <b>éviter la démotivation</b>.`, r`Intrinsèque : <b>reconnaissance, délégation, développement personnel</b> ; à vérifier au recrutement, responsabilité directe du responsable.`] },
    { id: 'ex12', notion: 'extint', ouverte: true, enonce: r`Pourquoi le cours dit-il que les stimulants extrinsèques « peuvent être pervers » ?`,
      modele: r`Parce que « ce n'est jamais assez », qu'il faut les renouveler fréquemment et qu'il y a un risque de démotivation pour les commerciaux qui ne bénéficient pas de telles mesures.`,
      attendu: [r`« <b>Ce n'est jamais assez</b> ».`, r`Il faut les <b>renouveler fréquemment</b>.`, r`Risque de <b>démotivation</b> pour les commerciaux qui n'en bénéficient pas.`] },
    { id: 'ex13', notion: 'extint', ouverte: true, enonce: r`Un responsable commercial n'a aucun budget pour des primes cette année. Sur quels facteurs peut-il s'appuyer pour motiver son équipe ? Citez-les.`,
      modele: r`Sur les facteurs intrinsèques, qui sont de sa responsabilité directe : reconnaissance, gratitude, valorisation ; délégation ; développement personnel (expérience, compétences, aptitudes, capacités). Satisfaire ces facteurs de motivation développe la motivation au travail.`,
      attendu: [r`Les trois moyens intrinsèques : <b>reconnaissance / gratitude / valorisation</b>, <b>délégation</b>, <b>développement personnel</b>.`, r`Ils sont de la <b>responsabilité directe du responsable</b>.`, r`Les satisfaire <b>développe la motivation au travail</b>.`] },

    /* ---------------------------- vroom ---------------------------- */
    { id: 'vr1', notion: 'vroom', enonce: r`Dans la théorie de Vroom, l'attente (expectancy) est :`, choix: [r`la croyance que l'effort produira une performance acceptable`, 'la croyance que la performance acceptable produira la récompense désirée', 'la valeur que le salarié accorde aux récompenses'], bonne: 0,
      pourquoi: [r`L'attente relie l'effort à la performance.`, r`C'est l'instrumentalité : elle relie la performance à la récompense.`, r`C'est la valence.`] },
    { id: 'vr2', notion: 'vroom', enonce: r`Dans la théorie de Vroom, l'instrumentalité est :`, choix: [r`la croyance que l'effort produira une performance acceptable`, 'la croyance que la performance acceptable produira la récompense désirée', 'la valeur que le salarié accorde aux récompenses'], bonne: 1,
      pourquoi: [r`C'est l'attente (expectancy), entre l'effort et la performance.`, r`L'instrumentalité relie la performance à la récompense.`, r`C'est la valence.`] },
    { id: 'vr3', notion: 'vroom', enonce: r`Dans la théorie de Vroom, la valence est :`, choix: [r`le lien perçu entre l'effort et la performance`, 'le lien perçu entre la performance et la récompense', 'la valeur que le salarié accorde aux récompenses'], bonne: 2,
      pourquoi: [r`C'est l'attente.`, r`C'est l'instrumentalité.`, r`« The employee values the rewards » : la valence porte sur la récompense elle-même.`] },
    { id: 'vr4', notion: 'vroom', enonce: r`Un commercial dit : « J'ai beau multiplier les appels, je n'atteindrai jamais ce quota. » Quelle perception est faible ?`, choix: [r`L'attente`, r`L'instrumentalité`, 'La valence'], bonne: 0,
      pourquoi: [r`Il ne croit pas que son effort produira la performance attendue : c'est l'attente.`, r`L'instrumentalité concerne le lien entre la performance et la récompense. Il ne parle pas de récompense.`, r`La valence est la valeur de la récompense. Il ne dit pas que la récompense ne l'intéresse pas.`] },
    { id: 'vr5', notion: 'vroom', enonce: r`Le premier prix d'un concours de vente est un voyage. Une commerciale, qui n'aime pas voyager, ne fait aucun effort particulier. Quelle perception explique son comportement ?`, choix: ['Une valence faible', 'Une attente faible', 'Une instrumentalité faible'], bonne: 0,
      pourquoi: [r`Elle n'accorde pas de valeur à cette récompense : la valence est faible.`, r`Rien n'indique qu'elle doute de pouvoir réussir.`, r`Rien n'indique qu'elle doute que le voyage sera offert au gagnant.`] },
    { id: 'vr6', notion: 'vroom', enonce: r`Dans quel ordre s'enchaînent les trois cases de la théorie VIE ?`, choix: ['Effort, Performance, Récompenses', 'Performance, Effort, Récompenses', 'Récompenses, Effort, Performance'], bonne: 0,
      pourquoi: [r`L'effort produit une performance, qui produit des récompenses.`, r`L'effort vient avant la performance : c'est le lien que mesure l'attente.`, r`Les récompenses sont au bout de la chaîne, après la performance.`] },
    { id: 'vr7', notion: 'vroom', enonce: r`Dans le schéma de Johnston et Marshall (Exhibit 7.1), la « valence for performance » est égale à :`, choix: [r`l'instrumentalité multipliée par la valence`, r`l'attente multipliée par l'effort`, r`la somme de l'attente et de l'instrumentalité`], bonne: 0,
      pourquoi: [r`« Instrumentality multiplied by valence » : c'est écrit dans la case.`, r`Le schéma ne multiplie pas l'attente par l'effort.`, r`Le schéma parle d'un produit entre instrumentalité et valence, pas d'une somme avec l'attente.`] },
    { id: 'vr8', notion: 'vroom', enonce: r`Selon Vroom, la motivation d'un commercial à consacrer des efforts à une tâche donnée dépend :`, choix: ['de trois types de perceptions', 'de cinq niveaux de besoins', 'de deux familles de facteurs'], bonne: 0,
      pourquoi: [r`Attente, instrumentalité, valence.`, r`Les cinq niveaux de besoins sont ceux de la pyramide de Maslow.`, r`Les deux familles de facteurs (hygiène et motivation) sont celles de Herzberg.`] },
    { id: 'vr9', notion: 'vroom', enonce: r`La diapositive de la vidéo montre une salariée qui pense que, si elle travaille dur, son effort mènera à une meilleure performance. C'est une illustration :`, choix: [r`de l'attente (expectancy)`, r`de l'instrumentalité`, 'de la valence'], bonne: 0,
      pourquoi: [r`Le lien entre l'effort et la performance est l'attente. Le mot « Expectancy » est d'ailleurs affiché.`, r`L'instrumentalité relierait la performance à une récompense. Ici, aucune récompense n'est évoquée.`, r`La valence porterait sur la valeur d'une récompense.`] },
    { id: 'vr10', notion: 'vroom', enonce: r`Dans le schéma de Johnston et Marshall, les récompenses obtenues peuvent être :`, choix: ['intrinsèques ou extrinsèques', 'uniquement extrinsèques', 'uniquement financières'], bonne: 0,
      pourquoi: [r`La case des récompenses mentionne « Intrinsic » et « Extrinsic ».`, r`Le schéma cite aussi les récompenses intrinsèques.`, r`Le schéma ne limite pas les récompenses à l'argent : il cite les récompenses intrinsèques.`] },
    { id: 'vr11', notion: 'vroom', ouverte: true, enonce: r`Selon la théorie VIE de Vroom, de quoi dépend la motivation d'un commercial à consacrer des efforts à une tâche donnée ?`,
      modele: r`Elle dépend de trois types de perceptions : l'attente, l'instrumentalité et la valence. Elles se placent le long de la chaîne Effort, Performance, Récompenses.`,
      attendu: [r`Trois types de <b>perceptions</b>.`, r`L'<b>attente</b>, l'<b>instrumentalité</b> et la <b>valence</b>.`, r`La chaîne <b>Effort, Performance, Récompenses</b>.`] },
    { id: 'vr11b', notion: 'vroom', ouverte: true, enonce: r`Définissez l'attente, l'instrumentalité et la valence dans la théorie de Vroom.`,
      modele: r`Attente : le salarié croit que son effort produira une performance acceptable ; instrumentalité : il croit que cette performance acceptable produira la récompense désirée. Valence : il accorde de la valeur aux récompenses.`,
      attendu: [r`<b>Attente</b> : l'effort produira une <b>performance acceptable</b>.`, r`<b>Instrumentalité</b> : la performance acceptable produira la <b>récompense désirée</b>.`, r`<b>Valence</b> : la <b>valeur</b> accordée aux récompenses.`] },
    { id: 'vr12', notion: 'vroom', ouverte: true, enonce: r`Une direction commerciale crée une prime pour l'ouverture de nouveaux comptes, mais les commerciaux ne prospectent pas davantage. D'après la théorie de Vroom, quelles perceptions le responsable doit-il vérifier ?`,
      modele: r`Il doit vérifier l'attente (les commerciaux croient-ils que leur effort de prospection produira la performance ?), l'instrumentalité (croient-ils que cette performance produira la prime ?) et la valence (accordent-ils de la valeur à cette prime ?).`,
      attendu: [r`Vérifier l'<b>attente</b> : lien perçu entre l'effort de prospection et la performance.`, r`Vérifier l'<b>instrumentalité</b> : lien perçu entre la performance et le versement de la prime.`, r`Vérifier la <b>valence</b> : valeur que les commerciaux accordent à cette prime.`] },

    /* ---------------------------- coaching ---------------------------- */
    { id: 'co1', notion: 'coaching', enonce: r`Le coaching vise à faire progresser les commerciaux en :`, choix: ['libérant leur potentiel et développant leur autonomie', 'augmentant leur part de rémunération variable', 'multipliant les indicateurs de suivi'], bonne: 0,
      pourquoi: [r`C'est la définition du cours.`, r`La rémunération variable est un incitatif, pas du coaching.`, r`Le cours dit au contraire qu'un trop grand nombre d'indicateurs est contre-productif.`] },
    { id: 'co2', notion: 'coaching', enonce: r`La progression obtenue par le coaching doit se traduire en performance avec :`, choix: [r`une dépense d'énergie réduite et plus de plaisir`, 'davantage de stress et de contrôle', r`un effort supplémentaire à court terme`], bonne: 0,
      pourquoi: [r`Ce sont les deux points du cours.`, r`Le stress est justement ce que le coaching évite : « Sous stress, on régresse ».`, r`L'effort supplémentaire à court terme est le but des concours de vente.`] },
    { id: 'co3', notion: 'coaching', enonce: r`Pourquoi un système d'évaluation des performances sans coaching est-il contre-performant ?`, choix: ['Il est trop stressant pour les commerciaux et démotivant', r`Il coûte trop cher à l'entreprise`, 'Il comporte trop peu d\'indicateurs'], bonne: 0,
      pourquoi: [r`Trop stressant (« Sous stress, on régresse ») et démotivant (besoin de reconnaissance et de stimulation).`, r`Le cours ne parle pas de coût.`, r`Le cours ne dit pas cela. Sur les indicateurs, il recommande d'être sélectif.`] },
    { id: 'co4', notion: 'coaching', enonce: r`Dans les leviers pour dynamiser l'équipe commerciale, la formation sert à :`, choix: ['développer la capacité à agir (compétence)', r`développer la volonté d'agir (mobilisation)`, 'éviter la démotivation'], bonne: 0,
      pourquoi: [r`Levier 1 : la formation développe la capacité à agir, donc la compétence.`, r`C'est le levier 2 : la motivation.`, r`Éviter la démotivation est l'effet des facteurs d'hygiène.`] },
    { id: 'co5', notion: 'coaching', enonce: r`Quel est le but des deux leviers (formation et motivation) sur le schéma du cours ?`, choix: ['Une équipe de vendeurs autonomes', 'Une équipe de vendeurs à faible taux de rotation', 'Une équipe de vendeurs payés au variable'], bonne: 0,
      pourquoi: [r`C'est la case en haut à droite : compétences et mobilisation élevées.`, r`Le taux de rotation est la problématique des démissions, pas la cible de ce schéma.`, r`Ce schéma ne parle pas de rémunération.`] },
    { id: 'co6', notion: 'coaching', enonce: r`Quel est l'ordre des quatre étapes de la carrière ?`, choix: ['Exploration, Establishment, Maintenance, Disengagement', 'Establishment, Exploration, Maintenance, Disengagement', 'Exploration, Maintenance, Establishment, Disengagement'], bonne: 0,
      pourquoi: [r`C'est l'ordre du tableau de Cron.`, r`On explore avant de s'établir.`, r`On s'établit avant de chercher à conserver ce qui est acquis.`] },
    { id: 'co7', notion: 'coaching', enonce: r`À quelle étape de la carrière une supervision de soutien est-elle cruciale ?`, choix: ['Exploration', 'Establishment', 'Disengagement'], bonne: 0,
      pourquoi: [r`En Exploration, l'attente et l'instrumentalité sont faibles : « supportive supervision is critical ».`, r`En Establishment, le point de vigilance est d'éviter de créer des attentes irréalistes.`, r`En Disengagement, presque rien ne motive un effort supplémentaire.`] },
    { id: 'co8', notion: 'coaching', enonce: r`À quelle étape les valences sont-elles les plus élevées pour l'augmentation de salaire (increased pay) ?`, choix: ['Establishment', 'Maintenance', 'Exploration'], bonne: 1,
      pourquoi: [r`En Establishment, les valences sont élevées pour le salaire, mais les plus élevées vont à la promotion et à la reconnaissance.`, r`En Maintenance : « highest valences for increased pay ».`, r`En Exploration, les valences élevées portent sur les récompenses d'ordre supérieur.`] },
    { id: 'co9', notion: 'coaching', enonce: r`Quelle étape se caractérise par les perceptions d'instrumentalité et les valences les plus faibles, pour tous les types de récompenses ?`, choix: ['Disengagement', 'Exploration', 'Maintenance'], bonne: 0,
      pourquoi: [r`Le commercial désire toujours le respect, mais cela a peu de chances de motiver un effort supplémentaire.`, r`En Exploration, l'attente et l'instrumentalité sont faibles, mais les valences pour les récompenses d'ordre supérieur sont élevées.`, r`En Maintenance, seules l'instrumentalité et la valence pour la promotion baissent.`] },
    { id: 'co10', notion: 'coaching', enonce: r`Dans le tableau de Cron, quels besoins psychosociaux caractérisent l'étape Establishment ?`, choix: ['Réussite, estime, autonomie, compétition', 'Soutien, acceptation par les pairs, poste stimulant', 'Compétitivité réduite, sécurité, aider les collègues plus jeunes'], bonne: 0,
      pourquoi: [r`Achievement, esteem, autonomy, competition.`, r`Ce sont les besoins de l'étape Exploration.`, r`Ce sont les besoins de l'étape Maintenance.`] },
    { id: 'co11', notion: 'coaching', enonce: r`« Conserver ce qui a été acquis ; réévaluer sa carrière, avec une réorientation possible » : de quelle étape est-ce la préoccupation de carrière ?`, choix: ['Maintenance', 'Establishment', 'Disengagement'], bonne: 0,
      pourquoi: [r`« Holding on to what has been achieved » : c'est la Maintenance.`, r`En Establishment, la préoccupation est de réussir à établir sa carrière dans un métier donné.`, r`En Disengagement, la préoccupation est de terminer sa carrière.`] },
    { id: 'co12', notion: 'coaching', enonce: r`En Establishment, que doit éviter le manager d'après le cours ?`, choix: ['De créer des attentes irréalistes', 'De reconnaître le travail accompli', r`D'offrir une supervision de soutien`], bonne: 0,
      pourquoi: [r`« Must avoid generating unrealistic expectations » : à cette étape, le commercial croit fortement au lien entre effort, performance et récompense.`, r`À cette étape, les valences sont justement les plus élevées pour la promotion et la reconnaissance.`, r`Le cours ne dit pas de l'éviter. Il la juge cruciale en Exploration.`] },
    { id: 'co13', notion: 'coaching', ouverte: true, enonce: r`Que vise le coaching de la force de vente, et comment la progression obtenue doit-elle se traduire ?`,
      modele: r`Le coaching vise à faire progresser les commerciaux en libérant leur potentiel et en développant leur autonomie. Cette progression doit se traduire en performance avec une dépense d'énergie réduite et plus de plaisir.`,
      attendu: [r`Les deux buts du coaching : <b>libérer le potentiel</b>, <b>développer l'autonomie</b>.`, r`Le résultat attendu : performance avec <b>dépense d'énergie réduite</b> et <b>plus de plaisir</b>.`] },
    { id: 'co13b', notion: 'coaching', ouverte: true, enonce: r`Pourquoi un système d'évaluation des performances sans coaching est-il contre-performant ?`,
      modele: r`Il est trop stressant pour les commerciaux : « sous stress, on régresse ». Il est démotivant, car les commerciaux ont besoin de reconnaissance et de stimulation de la part de leur manager.`,
      attendu: [r`<b>Trop stressant</b> pour les commerciaux : « Sous stress, on régresse ».`, r`<b>Démotivant</b> : besoin de <b>reconnaissance</b> et de <b>stimulation</b> de la part du manager.`] },
    { id: 'co14', notion: 'coaching', ouverte: true, enonce: r`Citez les quatre étapes de la carrière d'un commercial, dans l'ordre.`,
      modele: r`Exploration, Establishment, Maintenance, Disengagement.`,
      attendu: [r`<b>Exploration</b>, puis <b>Establishment</b>.`, r`<b>Maintenance</b>, puis <b>Disengagement</b>.`] },
    { id: 'co14b', notion: 'coaching', ouverte: true, enonce: r`Selon la théorie de Vroom appliquée aux étapes de la carrière, qu'est-ce qui caractérise la motivation à l'étape Exploration ?`,
      modele: r`Les perceptions d'attente et d'instrumentalité sont faibles, et les valences sont élevées pour les récompenses d'ordre supérieur. Une supervision de soutien est cruciale.`,
      attendu: [r`Attente et instrumentalité <b>faibles</b>.`, r`Valences <b>élevées</b> pour les <b>récompenses d'ordre supérieur</b>.`, r`Une <b>supervision de soutien</b> est cruciale.`] },
    { id: 'co14c', notion: 'coaching', ouverte: true, enonce: r`Selon la théorie de Vroom appliquée aux étapes de la carrière, qu'est-ce qui caractérise la motivation à l'étape Establishment ?`,
      modele: r`Les perceptions d'attente et d'instrumentalité sont les plus élevées ; les valences sont élevées pour le salaire, mais les plus élevées pour la promotion et la reconnaissance. Il faut éviter de créer des attentes irréalistes.`,
      attendu: [r`Attente et instrumentalité <b>les plus élevées</b>.`, r`Valences les plus élevées pour la <b>promotion</b> et la <b>reconnaissance</b>.`, r`Éviter de créer des <b>attentes irréalistes</b>.`] },
    { id: 'co14d', notion: 'coaching', ouverte: true, enonce: r`Selon la théorie de Vroom appliquée aux étapes de la carrière, qu'est-ce qui distingue l'étape Maintenance de l'étape Disengagement ?`,
      modele: r`En Maintenance, l'instrumentalité et la valence pour la promotion baissent, les valences pour la reconnaissance et le respect restent élevées, et les valences les plus élevées vont à l'augmentation de salaire. En Disengagement, les perceptions d'instrumentalité et les valences sont les plus faibles, pour les récompenses d'ordre supérieur comme d'ordre inférieur.`,
      attendu: [r`Maintenance : instrumentalité et valence pour la <b>promotion</b> en baisse ; <b>reconnaissance et respect</b> toujours élevés.`, r`Maintenance : valences les plus élevées pour l'<b>augmentation de salaire</b>.`, r`Disengagement : instrumentalité et valences <b>les plus faibles</b>, pour toutes les récompenses.`] },
    { id: 'co15', notion: 'coaching', ouverte: true, enonce: r`Quels sont les deux leviers pour dynamiser une équipe commerciale ? Un responsable a une équipe très motivée mais qui manque de savoir-faire : lequel doit-il actionner ?`,
      modele: r`La formation, qui développe la capacité à agir (compétence), et la motivation, qui développe la volonté d'agir (mobilisation). Ici la mobilisation est là mais la compétence manque : il doit actionner le levier 1, la formation.`,
      attendu: [r`Levier 1 : la <b>formation</b>, pour développer la <b>capacité à agir (compétence)</b>.`, r`Levier 2 : la <b>motivation</b>, pour développer la <b>volonté d'agir (mobilisation)</b>.`, r`Le bon levier ici : la formation.`] },

    /* ---------------------------- perf ---------------------------- */
    { id: 'pe1', notion: 'perf', enonce: r`Quelles sont les deux dimensions de la performance des commerciaux citées en cours ?`, choix: ['Outcome (résultats) et Behavior (comportement)', 'Expectancy (attente) et Valence', 'Salaire fixe et incitatifs variables'], bonne: 0,
      pourquoi: [r`Ce sont les deux mots de la diapositive « Performance des commerciaux ».`, r`Ce sont des perceptions de la théorie de Vroom, qui expliquent la motivation.`, r`Ce sont des éléments de la rémunération.`] },
    { id: 'pe2', notion: 'perf', enonce: r`À quoi sert un tableau de bord des ventes (Sales Dashboard) d'après le cours ?`, choix: ['À fournir un aperçu des résultats mensuels (par région, par pays, etc.)', 'À calculer la commission de chaque commercial', 'À vérifier les facteurs intrinsèques lors du recrutement'], bonne: 0,
      pourquoi: [r`C'est le rôle indiqué sur la diapositive.`, r`Le cours ne lui donne pas ce rôle.`, r`Le tableau de bord suit des résultats de vente, pas des candidats.`] },
    { id: 'pe3', notion: 'perf', enonce: r`Pourquoi le cours recommande-t-il d'être sélectif dans le choix des indicateurs ?`, choix: [r`Parce qu'un trop grand nombre d'indicateurs est contre-productif`, 'Parce que les indicateurs doivent être modifiés souvent', r`Parce que les indicateurs doivent rester connus du seul manager`], bonne: 0,
      pourquoi: [r`C'est la justification donnée par le cours.`, r`C'est l'inverse : les indicateurs doivent être pérennes.`, r`C'est l'inverse : ils doivent être connus et compris par l'équipe.`] },
    { id: 'pe4', notion: 'perf', enonce: r`D'après les règles du cours, quels indicateurs faut-il mesurer ?`, choix: ['Ceux qui correspondent à la stratégie commerciale', 'Tous ceux que le tableau de bord peut afficher', 'Ceux que les commerciaux préfèrent'], bonne: 0,
      pourquoi: [r`« Mesurez les indicateurs qui correspondent à la stratégie commerciale. »`, r`Le cours demande d'être sélectif : trop d'indicateurs est contre-productif.`, r`Les préférences des vendeurs servent à choisir les récompenses, pas les indicateurs.`] },
    { id: 'pe5', notion: 'perf', enonce: r`La règle « Communiquez », à propos des KPI, signifie que :`, choix: [r`les indicateurs doivent être connus et compris par l'équipe`, 'les indicateurs ne doivent pas être modifiés trop souvent', 'le manager doit limiter le nombre d\'indicateurs'], bonne: 0,
      pourquoi: [r`C'est la précision donnée par le cours.`, r`C'est la règle de pérennité.`, r`C'est la règle « Soyez sélectif ».`] },
    { id: 'pe6', notion: 'perf', enonce: r`Un responsable remplace ses indicateurs par de nouveaux tous les mois. Quelle règle enfreint-il ?`, choix: ['Veillez à ce que les indicateurs soient pérennes', 'Apportez votre soutien', 'Échangez des informations sur les résultats avec votre équipe'], bonne: 0,
      pourquoi: [r`Pérennes : « ne les modifiez pas trop souvent ».`, r`Rien ne dit qu'il ne soutient pas son équipe.`, r`Rien ne dit qu'il ne partage pas les résultats.`] },
    { id: 'pe7', notion: 'perf', enonce: r`Un responsable suit ses KPI mais ne montre jamais les chiffres à ses commerciaux. Quelle règle enfreint-il ?`, choix: ['Échangez des informations sur les résultats avec votre équipe', 'Soyez sélectif', 'Veillez à ce que les indicateurs soient pérennes'], bonne: 0,
      pourquoi: [r`Les résultats doivent être partagés avec l'équipe.`, r`Rien ne dit qu'il suit trop d'indicateurs.`, r`Rien ne dit qu'il change souvent d'indicateurs.`] },
    { id: 'pe8', notion: 'perf', enonce: r`Le volume de ventes réalisé par un commercial relève de quelle dimension de la performance ?`, choix: ['Outcome (résultats)', 'Behavior (comportement)', 'Valence'], bonne: 0,
      pourquoi: [r`Un volume de ventes est un résultat : c'est l'outcome.`, r`Behavior désigne le comportement, pas le résultat obtenu.`, r`La valence est une perception de la théorie de Vroom, pas une dimension de la performance.`] },
    { id: 'pe9', notion: 'perf', ouverte: true, enonce: r`Citez les six règles concernant les indicateurs (KPI) d'évaluation des performances des commerciaux.`,
      modele: r`Soyez sélectif ; mesurez les indicateurs qui correspondent à la stratégie commerciale ; communiquez ; échangez des informations sur les résultats avec votre équipe ; apportez votre soutien ; veillez à ce que les indicateurs soient pérennes.`,
      attendu: [r`<b>Soyez sélectif</b> et mesurez ce qui correspond à la <b>stratégie commerciale</b>.`, r`<b>Communiquez</b> et <b>échangez</b> des informations sur les résultats avec votre équipe.`, r`<b>Apportez votre soutien</b>.`, r`Indicateurs <b>pérennes</b>.`] },
    { id: 'pe9b', notion: 'perf', ouverte: true, enonce: r`À propos des indicateurs (KPI), que précise le cours pour les règles « Soyez sélectif », « Communiquez » et « Veillez à ce que les indicateurs soient pérennes » ?`,
      modele: r`Soyez sélectif : un trop grand nombre d'indicateurs est contre-productif ; communiquez : les indicateurs doivent être connus et compris par l'équipe. Indicateurs pérennes : ne les modifiez pas trop souvent.`,
      attendu: [r`Sélectif : un trop grand nombre d'indicateurs est <b>contre-productif</b>.`, r`Communiquez : indicateurs <b>connus et compris</b> par l'équipe.`, r`Pérennes : <b>ne les modifiez pas trop souvent</b>.`] },
    { id: 'pe10', notion: 'perf', ouverte: true, enonce: r`Quelles sont les deux dimensions de la performance des commerciaux, et à quoi sert le tableau de bord des ventes ?`,
      modele: r`La performance des commerciaux a deux dimensions : Outcome (résultats) et Behavior (comportement). Le tableau de bord des ventes (Sales Dashboard) sert à fournir un aperçu des résultats mensuels (par région, par pays, etc.).`,
      attendu: [r`Les deux dimensions : <b>Outcome (résultats)</b> et <b>Behavior (comportement)</b>.`, r`Le <b>Sales Dashboard</b> : fournir un aperçu des résultats mensuels (par région, par pays, etc.).`] },
    { id: 'pe11', notion: 'perf', ouverte: true, enonce: r`(Question de discussion du prof, sans corrigé officiel.) Un grand nombre de personnes avisées conseillent de se préoccuper des choses que l'on peut contrôler et de ne pas s'inquiéter de celles qui échappent à notre contrôle. Qu'est-ce que cela signifie pour un commercial, alors que la plupart des promesses qu'il fait sont en réalité dépendantes de quelqu'un d'autre ?`,
      modele: r`Le commercial ne contrôle pas entièrement les résultats (outcome), qui dépendent d'autres personnes, mais il contrôle son comportement (behavior) et son niveau d'effort. Il doit donc soigner ses activités et ne promettre que ce qu'il a vérifié auprès de ceux dont la promesse dépend.`,
      attendu: [r`La distinction <b>outcome / behavior</b> : le commercial contrôle son comportement et son effort, pas entièrement les résultats.`, r`Une conséquence pratique : soigner ses activités et ne promettre que ce qui a été vérifié auprès des personnes dont la promesse dépend.`] },

    /* ---------------------------- remu ---------------------------- */
    { id: 're1', notion: 'remu', enonce: r`Le salaire fixe est :`, choix: ['une somme forfaitaire versée à intervalles réguliers', 'une rémunération basée sur les résultats à court terme', 'une rémunération versée à la discrétion de la direction'], bonne: 0,
      pourquoi: [r`C'est la définition du cours.`, r`C'est la commission.`, r`C'est la prime.`] },
    { id: 're2', notion: 'remu', enonce: r`La commission est :`, choix: [r`une rémunération basée sur les résultats à court terme, généralement calculée en fonction du chiffre d'affaires ou du volume de ventes`, 'une rémunération versée à la discrétion de la direction pour avoir atteint ou dépassé un certain niveau de performance', 'une somme forfaitaire versée à intervalles réguliers'], bonne: 0,
      pourquoi: [r`C'est la définition du cours.`, r`C'est la définition de la prime.`, r`C'est la définition du salaire fixe.`] },
    { id: 're3', notion: 'remu', enonce: r`Qu'est-ce qui caractérise la prime, par rapport à la commission ?`, choix: ['Elle est versée à la discrétion de la direction, pour un niveau de performance atteint ou dépassé', r`Elle est calculée en fonction du chiffre d'affaires ou du volume de ventes`, 'Elle est versée à intervalles réguliers, quel que soit le résultat'], bonne: 0,
      pourquoi: [r`C'est la définition de la prime.`, r`C'est le mode de calcul habituel de la commission.`, r`C'est le salaire fixe.`] },
    { id: 're4', notion: 'remu', enonce: r`À quoi servent les concours de vente ?`, choix: ['À encourager les efforts supplémentaires visant des objectifs spécifiques à court terme', 'À répondre aux besoins des commerciaux en matière de sécurité', r`À récompenser l'expérience et la compétence acquises par le commercial`], bonne: 0,
      pourquoi: [r`C'est le rôle des concours de vente.`, r`C'est le rôle des avantages distinctifs.`, r`C'est l'un des rôles du salaire fixe.`] },
    { id: 're5', notion: 'remu', enonce: r`L'assurance maladie et invalidité, l'assurance-vie et les plans d'épargne retraite sont des exemples :`, choix: [r`d'avantages distinctifs`, r`d'incitatifs variables`, 'de primes au rendement'], bonne: 0,
      pourquoi: [r`Les avantages distinctifs répondent aux besoins de sécurité et permettent de proposer des offres compétitives.`, r`Les incitatifs variables sont la commission et la prime.`, r`La prime au rendement prend la forme d'argent, de bons d'échange ou de voyages.`] },
    { id: 're6', notion: 'remu', enonce: r`Le résultat d'une vente découle d'un travail d'équipe, et il est difficile d'évaluer la contribution de chacun. Quel mode de rémunération le cours conseille-t-il ?`, choix: ['Le salaire fixe', 'La commission', 'Le concours de vente'], bonne: 0,
      pourquoi: [r`C'est l'un des cas où il est difficile d'évaluer la performance : le fixe est conseillé.`, r`La commission suppose de pouvoir attribuer un résultat à un commercial.`, r`Le concours récompense des efforts sur des objectifs spécifiques à court terme, ce qui suppose aussi de mesurer la performance de chacun.`] },
    { id: 're7', notion: 'remu', enonce: r`Lequel de ces rôles appartient aux incitatifs variables ?`, choix: ['Canaliser les efforts vers les objectifs stratégiques', 'Tenir compte des différences de potentiel entre les territoires', 'Répondre aux besoins des commerciaux en matière de sécurité'], bonne: 0,
      pourquoi: [r`Avec « offrir des récompenses supplémentaires aux meilleurs éléments » et « encourager la réussite commerciale ».`, r`C'est un rôle du salaire fixe.`, r`C'est le rôle des avantages distinctifs.`] },
    { id: 're8', notion: 'remu', enonce: r`Un commercial débutant ne maîtrise pas encore les produits ni les marchés. D'après le cours :`, choix: ['le salaire fixe est conseillé', 'une part de variable relativement haute est conseillée', 'il faut le rémunérer uniquement par des concours de vente'], bonne: 0,
      pourquoi: [r`Le fixe est conseillé si le commercial manque d'expérience ou ne maîtrise pas les produits ou les marchés.`, r`Une part de variable haute convient aux tâches liées directement à la vente à court terme, pas à un débutant.`, r`Le cours ne propose pas cela : le concours vise des efforts supplémentaires sur des objectifs à court terme.`] },
    { id: 're9', notion: 'remu', enonce: r`Dans une entreprise, les ventes résultent davantage des efforts de communication de l'entreprise et de la qualité de ses produits que de l'effort des commerciaux. Le cours conseille :`, choix: ['le salaire fixe', 'la commission', 'la prime au rendement'], bonne: 0,
      pourquoi: [r`C'est le cas « s'il y a un impact sur l'effort de vente » : le fixe est conseillé.`, r`Payer à la commission récompenserait un résultat qui ne vient pas de l'effort du commercial.`, r`Même logique : la prime récompense une performance qui, ici, ne dépend pas d'abord du commercial.`] },
    { id: 're10', notion: 'remu', enonce: r`Quel élément de la rémunération sert à tenir compte des différences de potentiel entre les territoires ?`, choix: ['Le salaire fixe', 'Les avantages distinctifs', 'Les concours de vente'], bonne: 0,
      pourquoi: [r`C'est l'un des trois rôles du salaire fixe.`, r`Ils répondent aux besoins de sécurité.`, r`Ils encouragent des efforts supplémentaires à court terme.`] },
    { id: 're11', notion: 'remu', enonce: r`Les tâches d'un commercial n'auront pas de retombées concrètes rapides, en raison du long horizon temporel requis pour établir une vente. Cette situation est citée en cours comme un cas où :`, choix: [r`il est difficile d'évaluer la performance, donc le salaire fixe est conseillé`, 'il faut proposer une part de variable relativement haute', 'il faut plafonner les primes'], bonne: 0,
      pourquoi: [r`C'est le troisième cas de « lorsqu'il est difficile d'évaluer la performance ».`, r`La part de variable haute convient à la vente à court terme, l'inverse de cette situation.`, r`Les primes plafonnées sont un point des plans mixtes, sans lien avec ce cas.`] },
    { id: 're12', notion: 'remu', ouverte: true, enonce: r`Citez les quatre éléments de la rémunération des commerciaux.`,
      modele: r`Le salaire fixe, les incitatifs variables (commission et prime), les concours de vente et les avantages distinctifs.`,
      attendu: [r`Le <b>salaire fixe</b>.`, r`Les <b>incitatifs variables</b> : commission et prime.`, r`Les <b>concours de vente</b>.`, r`Les <b>avantages distinctifs</b>.`] },
    { id: 're12b', notion: 'remu', ouverte: true, enonce: r`Définissez la commission et la prime.`,
      modele: r`La commission est une rémunération basée sur les résultats à court terme, généralement calculée en fonction du chiffre d'affaires ou du volume de ventes. La prime est une rémunération versée à la discrétion de la direction pour avoir atteint ou dépassé un certain niveau de performance.`,
      attendu: [r`Commission : basée sur les <b>résultats à court terme</b>.`, r`Commission : calculée en fonction du <b>chiffre d'affaires ou du volume de ventes</b>.`, r`Prime : versée à la <b>discrétion de la direction</b>.`, r`Prime : pour avoir <b>atteint ou dépassé un certain niveau de performance</b>.`] },
    { id: 're12c', notion: 'remu', ouverte: true, enonce: r`Définissez le salaire fixe et citez ses trois rôles.`,
      modele: r`Le salaire fixe est une somme forfaitaire versée à intervalles réguliers. Il sert à encourager l'engagement dans des activités autres que la vente, à tenir compte des différences de potentiel entre les territoires et à récompenser l'expérience et la compétence.`,
      attendu: [r`Une <b>somme forfaitaire</b> versée à <b>intervalles réguliers</b>.`, r`Encourager l'engagement dans des <b>activités autres que la vente</b>.`, r`Tenir compte des <b>différences de potentiel entre les territoires</b>.`, r`Récompenser l'<b>expérience</b> et la <b>compétence</b>.`] },
    { id: 're12d', notion: 'remu', ouverte: true, enonce: r`À quoi servent les concours de vente et les avantages distinctifs ?`,
      modele: r`Les concours de vente encouragent les efforts supplémentaires visant des objectifs spécifiques à court terme. Les avantages distinctifs (assurance maladie et invalidité, assurance-vie, plans d'épargne retraite) répondent aux besoins des commerciaux en matière de sécurité et permettent de proposer des offres compétitives.`,
      attendu: [r`Concours de vente : <b>efforts supplémentaires</b>, <b>objectifs spécifiques à court terme</b>.`, r`Avantages distinctifs : besoins en matière de <b>sécurité</b>.`, r`Avantages distinctifs : proposer des <b>offres compétitives</b>.`] },
    { id: 're13', notion: 'remu', ouverte: true, enonce: r`Citez les trois grands cas dans lesquels le salaire fixe est conseillé pour les commerciaux.`,
      modele: r`Lorsqu'il est difficile d'évaluer la performance (tâches non rattachées à la représentation, travail d'équipe, long horizon temporel) et s'il y a un impact sur l'effort de vente (les ventes résultent davantage de la communication de l'entreprise ou de la qualité de ses produits). Enfin, si le commercial manque d'expérience ou ne maîtrise pas les produits ou les marchés.`,
      attendu: [r`Performance <b>difficile à évaluer</b> : activités hors vente, travail d'équipe, long horizon temporel.`, r`Ventes dues surtout à la <b>communication de l'entreprise ou à la qualité des produits</b>.`, r`Commercial qui <b>manque d'expérience</b> ou ne maîtrise pas les produits ou les marchés.`] },
    { id: 're14', notion: 'remu', ouverte: true, enonce: r`(Question de discussion du prof, sans corrigé officiel.) Les commerciaux sont mieux rémunérés que la quasi-totalité des employés de l'entreprise. Cet écart salarial peut susciter de la jalousie, en particulier chez ceux qui se méfient des commerciaux et pensent qu'ils ne font que jouer au golf et se divertir pour gagner plus. Comment lutter contre ces idées reçues ? Doit-on forcément les prendre en compte, ou le simple fait de servir les clients, et l'entreprise, suffit-il ?`,
      modele: r`Il faut en tenir compte, car elles dégradent le climat de travail et le commercial dépend des autres services pour tenir ses promesses. On y répond en expliquant que la rémunération comporte une part variable (commission, prime) liée aux résultats, donc non garantie, et en rendant la performance visible (indicateurs connus et compris, résultats partagés).`,
      attendu: [r`Une prise de position : il faut tenir compte de ces idées reçues (climat de travail, dépendance aux autres services).`, r`L'explication de la rémunération : une part <b>variable</b>, liée aux résultats (commission, prime), donc non garantie.`, r`La <b>transparence</b> sur la performance : indicateurs connus, résultats partagés.`] },

    /* ---------------------------- plans ---------------------------- */
    { id: 'pl1', notion: 'plans', enonce: r`Selon quels critères les taux de commission peuvent-ils varier ?`, choix: ['Les catégories de produits, les territoires et le type de clientèle', r`L'âge, l'ancienneté et le diplôme du commercial`, 'Le mois, le trimestre et le semestre de versement'], bonne: 0,
      pourquoi: [r`Catégories de produits à représenter, territoires à occuper, type de clientèle à desservir.`, r`Le cours ne cite pas ces critères. L'expérience est récompensée par le salaire fixe.`, r`Ces rythmes concernent le versement des primes, pas les taux de commission.`] },
    { id: 'pl2', notion: 'plans', enonce: r`Pourquoi faut-il définir précisément ce qu'on entend par « vente » ?`, choix: ['Pour éviter toute confusion et tout mécontentement', 'Pour réduire le nombre d\'indicateurs suivis', 'Pour plafonner les primes'], bonne: 0,
      pourquoi: [r`C'est la raison donnée par le cours, car la commission en dépend.`, r`C'est la règle « soyez sélectif » sur les KPI, sans rapport.`, r`Les primes plafonnées sont un autre point des plans mixtes.`] },
    { id: 'pl3', notion: 'plans', enonce: r`Pourquoi un commercial peut-il retarder une vente et la reporter à une période ultérieure ?`, choix: ['Pour bénéficier pleinement du taux de commission futur', 'Pour respecter le long horizon temporel de la vente relationnelle', 'Pour toucher une prime versée à la discrétion de la direction'], bonne: 0,
      pourquoi: [r`C'est le comportement décrit par le cours : jouer sur les dates pour optimiser sa commission.`, r`Le cours ne relie pas ce report à la vente relationnelle, mais au calcul de la commission.`, r`Le cours parle du taux de commission futur, pas d'une prime.`] },
    { id: 'pl4', notion: 'plans', enonce: r`La prime au rendement est une forme de rémunération qui :`, choix: [r`peut s'ajouter à une commission ou la remplacer`, r`s'ajoute toujours au salaire fixe, jamais à une commission`, 'remplace obligatoirement le salaire fixe'], bonne: 0,
      pourquoi: [r`C'est la définition du cours.`, r`Le cours dit au contraire qu'elle peut s'ajouter à une commission.`, r`Le cours dit qu'elle peut remplacer une commission, pas le salaire fixe.`] },
    { id: 'pl5', notion: 'plans', enonce: r`D'après l'enquête portant sur plus de 500 plans de rémunération, à quel rythme les primes sont-elles le plus souvent versées ?`, choix: ['Mensuellement', 'Trimestriellement', 'Annuellement'], bonne: 0,
      pourquoi: [r`52 % des plans versent les primes mensuellement.`, r`24 % seulement.`, r`21 % seulement.`] },
    { id: 'pl6', notion: 'plans', enonce: r`Dans cette même enquête, quelle part des plans verse les primes trimestriellement ?`, choix: ['24 %', '21 %', '3 %'], bonne: 0,
      pourquoi: [r`Environ un plan sur quatre.`, r`21 % correspond au versement annuel.`, r`3 % correspond au versement semestriel, le plus rare.`] },
    { id: 'pl7', notion: 'plans', enonce: r`Si les tâches de vente sont liées directement à la vente à court terme, le plan mixte doit proposer :`, choix: ['une part de variable relativement haute', 'une part fixe plus importante', 'uniquement des avantages distinctifs'], bonne: 0,
      pourquoi: [r`C'est la règle du cours pour la vente à court terme.`, r`La part fixe plus importante convient à la vente relationnelle.`, r`Les avantages distinctifs complètent la rémunération : ils ne font pas un plan mixte.`] },
    { id: 'pl8', notion: 'plans', enonce: r`Quelle est la « bonne étape préliminaire » pour choisir le plan de rémunération le plus approprié ?`, choix: ['Déterminer les préférences actuelles de ses vendeurs pour diverses récompenses', 'Fixer le plafond des primes versées aux meilleurs vendeurs de la force de vente', 'Calculer les taux de commission par catégorie de produits et par territoire'], bonne: 0,
      pourquoi: [r`C'est la phrase du cours. Elle rejoint la valence de Vroom : la valeur accordée aux récompenses.`, r`Les primes plafonnées sont un point des plans mixtes, pas l'étape préliminaire.`, r`Les taux peuvent varier selon les produits et les territoires, mais ce n'est pas l'étape préliminaire citée.`] },
    { id: 'pl9', notion: 'plans', enonce: r`Pour attirer les meilleurs talents, il est important de déterminer une rémunération totale compétitive par rapport :`, choix: ['aux entreprises du même secteur', r`aux autres services de l'entreprise`, r`aux résultats de l'année précédente`], bonne: 0,
      pourquoi: [r`C'est la référence donnée par le cours.`, r`Le cours compare aux entreprises du même secteur, pas aux autres services.`, r`Le cours ne fait pas cette comparaison.`] },
    { id: 'pl10', notion: 'plans', enonce: r`Quelles formes peut prendre la prime au rendement d'après le cours ?`, choix: [r`Argent, bons d'échange pour des produits tangibles, voyage`, r`Assurance maladie, assurance-vie, plans d'épargne retraite`, 'Reconnaissance, délégation, développement personnel'], bonne: 0,
      pourquoi: [r`Ce sont les formes citées par le cours.`, r`Ce sont des avantages distinctifs.`, r`Ce sont des leviers de motivation intrinsèque, pas des formes de prime.`] },
    { id: 'pl11', notion: 'plans', enonce: r`Un commercial inclut une commande future dans la période en cours. D'après le cours, pourquoi ?`, choix: ['Parce que c\'est avantageux pour le calcul de sa commission', 'Parce que la prime est plafonnée', 'Parce que le salaire fixe dépend des commandes'], bonne: 0,
      pourquoi: [r`C'est l'un des deux comportements décrits : avancer une commande pour gonfler la commission de la période.`, r`Le cours ne relie pas ce comportement au plafonnement des primes.`, r`Le salaire fixe est une somme forfaitaire : il ne dépend pas des commandes.`] },
    { id: 'pl12', notion: 'plans', ouverte: true, enonce: r`Pourquoi la question « Quand une vente se concrétise-t-elle ? » est-elle importante dans un système de commission ?`,
      modele: r`Il convient de définir précisément ce qu'on entend par « vente » afin d'éviter toute confusion et tout mécontentement. Sinon, le commercial peut inclure une commande future dans la période en cours, ou retarder une vente pour bénéficier pleinement du taux de commission futur.`,
      attendu: [r`Définir précisément ce qu'on entend par <b>« vente »</b> pour éviter <b>confusion et mécontentement</b>.`, r`Le commercial peut <b>inclure une commande future</b> dans la période en cours.`, r`Le commercial peut <b>retarder une vente</b> pour bénéficier du taux de commission futur.`] },
    { id: 'pl13', notion: 'plans', ouverte: true, enonce: r`Comment répartir le fixe et le variable dans un plan de rémunération mixte ? Appuyez-vous sur le type de vente.`,
      modele: r`Si les tâches de vente sont liées directement à la vente à court terme, il faut proposer une part de variable relativement haute. Si elles sont plutôt liées à la vente relationnelle, il faut proposer une part fixe plus importante et une part de variable relativement plus faible.`,
      attendu: [r`Vente à <b>court terme</b> : part de <b>variable relativement haute</b>.`, r`Vente <b>relationnelle</b> : <b>part fixe plus importante</b>, part de variable relativement plus faible.`] },
    { id: 'pl14', notion: 'plans', ouverte: true, enonce: r`Quelle est la bonne étape préliminaire pour choisir le plan de rémunération le plus approprié, et que faut-il déterminer pour attirer les meilleurs talents ?`,
      modele: r`Une bonne étape préliminaire consiste à déterminer les préférences actuelles de ses vendeurs pour diverses récompenses. Pour attirer les meilleurs talents, il est important de déterminer le montant de la rémunération totale compétitive par rapport aux entreprises du même secteur.`,
      attendu: [r`L'étape préliminaire : les <b>préférences actuelles des vendeurs</b> pour diverses récompenses.`, r`Une rémunération totale <b>compétitive par rapport au même secteur</b> pour attirer les talents.`] },
    { id: 'pl14b', notion: 'plans', ouverte: true, enonce: r`Outre les préférences de ses vendeurs, que doit déterminer le responsable pour choisir le plan de rémunération le plus approprié ?`,
      modele: r`Le type de commerciaux, la taille de la force de vente et les ressources disponibles, ainsi qu'un montant brut attrayant pour la rémunération. Le plan doit aussi motiver les vendeurs qui gèrent bien les relations clients.`,
      attendu: [r`Le <b>type de commerciaux</b>, la <b>taille de la force de vente</b>, les <b>ressources disponibles</b>.`, r`Un <b>montant brut attrayant</b> pour la rémunération.`, r`Motiver les vendeurs qui <b>gèrent bien les relations clients</b>.`] },
    { id: 'pl15', notion: 'plans', ouverte: true, enonce: r`(Question de discussion du prof, sans corrigé officiel.) Un responsable commercial reçoit trop de plaintes concernant des vendeurs trop insistants, un suivi après-vente insuffisant et un manque d'attention portée au client. Il se demande si le système de rémunération n'est pas en cause. Que peut-il faire au niveau de la rémunération pour améliorer le service client ? Existe-t-il d'autres moyens de motiver les équipes à offrir un meilleur service client ?`,
      modele: r`Il peut augmenter la part fixe et réduire la part de variable, comme le cours le recommande pour la vente relationnelle, et motiver les vendeurs qui gèrent bien les relations clients. Autres moyens : des indicateurs (KPI) qui correspondent à la stratégie commerciale, le coaching et les facteurs intrinsèques (reconnaissance, délégation, développement personnel).`,
      attendu: [r`Côté rémunération : <b>part fixe plus importante</b>, part de variable plus faible (vente relationnelle).`, r`Motiver les vendeurs qui <b>gèrent bien les relations clients</b>.`, r`Autres moyens : <b>KPI</b> alignés sur la stratégie, <b>coaching</b>, <b>facteurs intrinsèques</b> (reconnaissance, délégation, développement personnel).`] },
    { id: 'pl15b', notion: 'plans', ouverte: true, enonce: r`(Suite de la question de discussion du prof, sans corrigé officiel.) Le même responsable commercial doit maintenant augmenter le nombre de nouveaux clients. Que changeriez-vous dans la rémunération ?`,
      modele: r`Proposer une part de variable relativement haute, puisque la tâche devient liée à la vente à court terme, et faire varier les taux de commission selon le type de clientèle. Lancer aussi un concours de vente, qui encourage les efforts supplémentaires visant des objectifs spécifiques à court terme.`,
      attendu: [r`Une <b>part de variable relativement haute</b> (vente à court terme).`, r`Des <b>taux de commission</b> qui varient selon le <b>type de clientèle</b>.`, r`Un <b>concours de vente</b> : efforts supplémentaires, objectif spécifique à court terme.`] },

    /* ====================== textes à trous ====================== */
    /* ---------------------------- enjeux ---------------------------- */
    { id: 't-enj1', notion: 'enjeux', trou: true, enonce: r`La motivation se définit comme le niveau d'___ qu'un commercial est prêt à fournir dans chacune des activités ou des tâches associées à sa fonction.`, reponses: [['effort', 'efforts']], pourquoi: r`La motivation est un niveau d'effort : ce que le commercial est prêt à fournir, pas le résultat qu'il obtient.` },
    { id: 't-enj2', notion: 'enjeux', trou: true, enonce: r`La somme des efforts déployés par un commercial pour des activités de vente doit en principe correspondre aux ___ escomptés.`, reponses: [['résultats', 'résultat']], pourquoi: r`C'est la deuxième phrase de la définition : les efforts doivent correspondre aux résultats escomptés.` },
    { id: 't-enj3', notion: 'enjeux', trou: true, enonce: r`Le cours rattache les causes de démission à une problématique de la gestion de la force de vente : le ___ de la force de vente et son impact sur le ___ de travail.`, reponses: [['taux de rotation', 'rotation', 'turnover', 'turn-over'], ['climat']], pourquoi: r`Le cours relie les causes de démission au taux de rotation de la force de vente et à son impact sur le climat de travail.` },
    { id: 't-enj4', notion: 'enjeux', trou: true, enonce: r`D'après le SARATOGA Institute, la première cause de démission (33 %) est les mauvaises relations avec le ___.`, reponses: [['supérieur direct', 'supérieur', 'supérieur hiérarchique', 'manager']], pourquoi: r`Mauvaises relations avec supérieur direct : 33 %, loin devant la rémunération (12 %).` },
    { id: 't-enj5', notion: 'enjeux', trou: true, enonce: r`Les deuxième et troisième causes de démission sont les insatisfactions liées au ___ (20 %) et l'absence de ___ d'évolution (19 %).`, reponses: [['travail'], ['perspectives', 'perspective']], pourquoi: r`Dans l'ordre : supérieur direct 33 %, insatisfactions liées au travail 20 %, absence de perspectives d'évolution 19 %.` },
    { id: 't-enj6', notion: 'enjeux', trou: true, enonce: r`Dans l'étude du SARATOGA Institute, l'envie d'une plus forte ___ n'est que la quatrième cause de démission, avec ___ %.`, reponses: [['rémunération'], ['12', 'douze']], pourquoi: r`L'envie d'une plus forte rémunération ne pèse que 12 % : c'est la quatrième cause. Le mot de la diapositive est rémunération, pas salaire : dans ce cours, le salaire fixe n'est qu'un élément de la rémunération.` },
    { id: 't-enj7', notion: 'enjeux', trou: true, enonce: r`Premier moteur du changement (Johnston & Marshall, 2021), celui qui porte sur la durée de la relation : établir des relations clients ___.`, reponses: [['durables', 'durable']], pourquoi: r`Premier des six moteurs du changement (Johnston & Marshall, 2021) : établir des relations clients durables.` },
    { id: 't-enj8', notion: 'enjeux', trou: true, enonce: r`Moteur du changement : mettre en place des ___ organisationnelles commerciales adaptables aux besoins des clients.`, reponses: [['structures', 'structure']], pourquoi: r`Deuxième moteur : des structures organisationnelles commerciales adaptables aux besoins des clients.` },
    { id: 't-enj9', notion: 'enjeux', trou: true, enonce: r`Moteur du changement : renforcer l'___ des tâches et l'engagement des commerciaux.`, reponses: [['appropriation']], pourquoi: r`Troisième moteur : renforcer l'appropriation des tâches et l'engagement des commerciaux.` },
    { id: 't-enj10', notion: 'enjeux', trou: true, enonce: r`Moteur du changement : faire évoluer le style de management d'une approche ___ vers une approche d'___.`, reponses: [['directive'], ['accompagnement']], pourquoi: r`Le management passe du directif à l'accompagnement, jamais l'inverse.` },
    { id: 't-enj11', notion: 'enjeux', trou: true, enonce: r`Moteur du changement, celui qui porte sur les outils : tirer parti des ___ disponibles pour favoriser la réussite commerciale.`, reponses: [['technologies', 'technologie']], pourquoi: r`Cinquième moteur : tirer parti des technologies disponibles.` },
    { id: 't-enj12', notion: 'enjeux', trou: true, enonce: r`Moteur du changement : mieux intégrer l'___ des performances des commerciaux.`, reponses: [['évaluation']], pourquoi: r`Sixième moteur : mieux intégrer l'évaluation des performances des commerciaux.` },
    { id: 't-enj13', notion: 'enjeux', trou: true, enonce: r`Les trois réponses de la gestion de ventes (Ingram et al., 2024) : créer de la ___ pour le client ; augmenter la ___ commerciale, c'est-à-dire le rendement de la force de vente ; améliorer le leadership commercial.`, reponses: [['valeur'], ['productivité']], pourquoi: r`Les trois réponses (Ingram et al., 2024) : créer de la valeur pour le client, augmenter la productivité commerciale, améliorer le leadership commercial. Le mot de la diapositive est productivité, pas performance ; « le rendement de la force de vente » est une aide ajoutée ici, pas une phrase du cours.` },
    { id: 't-enj14', notion: 'enjeux', trou: true, enonce: r`Troisième réponse de la gestion de ventes, après la valeur pour le client et la productivité commerciale : améliorer le ___ commercial.`, reponses: [['leadership']], pourquoi: r`Créer de la valeur pour le client, augmenter la productivité commerciale, améliorer le leadership commercial.` },

    /* ---------------------------- besoins ---------------------------- */
    { id: 't-bes1', notion: 'besoins', trou: true, enonce: r`Selon Maslow, le ___ est le moteur des actions humaines.`, reponses: [['besoin', 'besoins']], pourquoi: r`Première phrase de la diapositive « Théories de la motivation » : le besoin est le moteur des actions humaines.` },
    { id: 't-bes2', notion: 'besoins', trou: true, enonce: r`La satisfaction des besoins de niveau ___ est une source de motivation pour atteindre la satisfaction des besoins de niveau ___.`, reponses: [['inférieur'], ['supérieur']], pourquoi: r`On monte dans la pyramide : un niveau inférieur satisfait pousse vers le niveau supérieur.` },
    { id: 't-bes3', notion: 'besoins', trou: true, enonce: r`Les cinq niveaux de Maslow, de la base au sommet : Physiologiques, ___, Liens sociaux, ___, Accomplissement.`, reponses: [['Sécurité'], ['Ego', 'estime']], pourquoi: r`Physiologiques, Sécurité, Liens sociaux, Ego, Accomplissement.` },
    { id: 't-bes4', notion: 'besoins', trou: true, enonce: r`À la base de la pyramide de Maslow se trouvent les besoins ___ ; au sommet, le besoin d'___.`, reponses: [['physiologiques', 'physiologique'], ['accomplissement', 'accomplissement de soi']], pourquoi: r`Base : physiologiques (protection contre les éléments, repos, exercice, nourriture). Sommet : accomplissement (réaliser tout son potentiel, être créatif, se dépasser).` },
    { id: 't-bes5', notion: 'besoins', trou: true, enonce: r`Le niveau Ego peut être divisé en deux : estime de ___ (amour-propre) et estime des ___ (réputation).`, reponses: [['soi-même', 'soi'], ['autres']], pourquoi: r`Ego : estime de soi-même (amour-propre) et estime des autres (réputation).` },
    { id: 't-bes6', notion: 'besoins', trou: true, enonce: r`Chez Maslow, la protection contre la menace, la privation et le danger correspond au besoin de ___.`, reponses: [['sécurité']], pourquoi: r`Le niveau Sécurité : protection contre la menace, la privation, le danger.` },
    { id: 't-bes7', notion: 'besoins', trou: true, enonce: r`Chez Maslow, la vie en société (acceptation), l'amitié et l'amour correspondent au niveau des ___.`, reponses: [['liens sociaux', 'lien social', 'besoins sociaux']], pourquoi: r`Le niveau Liens sociaux : vie en société, amitié, amour (à donner et à recevoir).` },
    { id: 't-bes8', notion: 'besoins', trou: true, enonce: r`La théorie de Herzberg s'appelle la « théorie de la motivation et de l'___ », ou théorie des ___ facteurs.`, reponses: [['hygiène'], ['deux', '2']], pourquoi: r`« Théorie de la motivation et de l'hygiène » (théorie des deux facteurs) de Herzberg.` },
    { id: 't-bes9', notion: 'besoins', trou: true, enonce: r`Selon Herzberg, l'absence des facteurs d'___ entraîne l'insatisfaction ; la présence des facteurs de ___ entraîne la satisfaction.`, reponses: [['hygiène', 'ambiance'], ['motivation']], pourquoi: r`Hygiène : l'absence entraîne l'insatisfaction. Motivation : la présence entraîne satisfaction et motivation.` },
    { id: 't-bes10', notion: 'besoins', trou: true, enonce: r`Herzberg : pour les facteurs d'hygiène, « l'absence FAIT ___ » ; pour les facteurs de motivation, « la présence FAIT DU ___ ».`, reponses: [['mal'], ['bien']], pourquoi: r`« L'absence FAIT MAL » (hygiène), « la présence FAIT DU BIEN » (motivation).` },
    { id: 't-bes11', notion: 'besoins', trou: true, enonce: r`Sur le graphique de Herzberg, deux étiquettes classent les facteurs : les facteurs valorisants-motivation (causes de satisfaction) portent l'étiquette « ___ », les facteurs d'ambiance-hygiène (causes de mécontentement) l'étiquette « ___ ».`, reponses: [['Intrinsèque', 'intrinsèques'], ['Extrinsèque', 'extrinsèques']], pourquoi: r`Facteurs valorisants, motivation : intrinsèque. Facteurs d'ambiance, hygiène : extrinsèque.` },
    { id: 't-bes12', notion: 'besoins', trou: true, enonce: r`Les cinq facteurs de motivation de Herzberg : accomplissement, ___, épanouissement au travail, ___, promotion.`, reponses: [['reconnaissance', 'responsabilité', 'responsabilités'], ['responsabilité', 'responsabilités', 'reconnaissance']], pourquoi: r`Causes de satisfaction : accomplissement, reconnaissance, épanouissement au travail, responsabilité, promotion.` },
    { id: 't-bes13', notion: 'besoins', trou: true, enonce: r`Chez Herzberg, la rémunération, les conditions de travail et le statut sont des facteurs d'___.`, reponses: [['hygiène', 'ambiance']], pourquoi: r`Ce sont des causes de mécontentement : des facteurs d'ambiance, ou d'hygiène, extrinsèques.` },
    { id: 't-bes14', notion: 'besoins', trou: true, enonce: r`Sur la diapositive qui rapproche Maslow et Herzberg, les facteurs d'hygiène sont les besoins au niveau ___ ; les facteurs de motivation sont les besoins au niveau ___.`, reponses: [['inférieur'], ['supérieur']], pourquoi: r`Hygiène : besoins au niveau inférieur. Motivation : besoins au niveau supérieur.` },

    /* ---------------------------- extint ---------------------------- */
    { id: 't-ext1', notion: 'extint', trou: true, enonce: r`Les stimulants extrinsèques ont une efficacité ___ et servent à éviter la ___.`, reponses: [['limitée'], ['démotivation']], pourquoi: r`Les stimulants extrinsèques ont une efficacité limitée, servent à éviter la démotivation et peuvent être pervers.` },
    { id: 't-ext2', notion: 'extint', trou: true, enonce: r`Les stimulants extrinsèques peuvent être ___ : « ce n'est jamais assez », il faut les renouveler fréquemment, et ceux qui n'en bénéficient pas risquent la démotivation.`, reponses: [['pervers']], pourquoi: r`Ils peuvent être pervers : « ce n'est jamais assez », il faut les renouveler fréquemment, risque de démotivation pour ceux qui n'en bénéficient pas.` },
    { id: 't-ext3', notion: 'extint', trou: true, enonce: r`Effet pervers des stimulants extrinsèques : il faut les ___ fréquemment.`, reponses: [['renouveler']], pourquoi: r`Deuxième effet pervers : il faut les renouveler fréquemment.` },
    { id: 't-ext4', notion: 'extint', trou: true, enonce: r`Effet pervers des stimulants extrinsèques : risque de « ___ » pour les commerciaux qui ne bénéficient pas de telles mesures.`, reponses: [['démotivation']], pourquoi: r`Troisième effet pervers : risque de « démotivation » pour les commerciaux qui ne bénéficient pas de telles mesures.` },
    { id: 't-ext5', notion: 'extint', trou: true, enonce: r`Le cours résume la motivation extrinsèque par une question : « La ___ ou le ___ pour les commerciaux ? »`, reponses: [['carotte'], ['bâton']], pourquoi: r`« La carotte ou le bâton pour les commerciaux ? » accompagne la diapositive sur les stimulants extrinsèques.` },
    { id: 't-ext6', notion: 'extint', trou: true, enonce: r`Les facteurs intrinsèques sont à vérifier lors du ___ et sont de la responsabilité directe du ___.`, reponses: [['recrutement'], ['responsable', 'manager']], pourquoi: r`Facteurs intrinsèques : à vérifier lors du recrutement, responsabilité directe du responsable.` },
    { id: 't-ext7', notion: 'extint', trou: true, enonce: r`Les trois moyens intrinsèques du responsable : reconnaissance, gratitude, valorisation ; ___ ; développement personnel.`, reponses: [['délégation']], pourquoi: r`Reconnaissance, gratitude, valorisation ; délégation ; développement personnel.` },
    { id: 't-ext8', notion: 'extint', trou: true, enonce: r`Dans la motivation intrinsèque, le ___ recouvre l'expérience et les compétences, aptitudes, capacités.`, reponses: [['développement personnel']], pourquoi: r`Développement personnel : expérience ; compétences, aptitudes, capacités.` },
    { id: 't-ext9', notion: 'extint', trou: true, enonce: r`Dans la balance du cours, satisfaire les facteurs extrinsèques (salaire, sécurité de l'emploi, conditions de travail) évite la ___ ; satisfaire les facteurs intrinsèques (promotions, considération, responsabilités) développe la ___ au travail.`, reponses: [['démotivation'], ['motivation']], pourquoi: r`Facteurs d'hygiène : les satisfaire évite la démotivation. Facteurs de motivation : les satisfaire développe la motivation au travail.` },
    { id: 't-ext10', notion: 'extint', trou: true, enonce: r`La ___ est la composante essentielle de la performance.`, reponses: [['motivation']], pourquoi: r`C'est le titre de la diapositive de synthèse : la motivation est la composante essentielle de la performance.` },
    { id: 't-ext11', notion: 'extint', trou: true, enonce: r`Dans la balance du cours, les facteurs d'hygiène de vie et d'ambiance sont le salaire, la ___ de l'emploi et les ___ de travail.`, reponses: [['sécurité'], ['conditions', 'condition']], pourquoi: r`Facteurs d'hygiène de la balance, extrinsèques : le salaire, la sécurité de l'emploi, les conditions de travail.` },
    { id: 't-ext12', notion: 'extint', trou: true, enonce: r`Chaque chaîne de motivation part d'un ___ (extrinsèque ou intrinsèque), qui agit sur des facteurs, qui produisent une motivation.`, reponses: [['stimulant', 'stimulants']], pourquoi: r`Stimulant extrinsèque, facteurs extrinsèques, motivation extrinsèque. Même chaîne côté intrinsèque.` },
    { id: 't-ext13', notion: 'extint', trou: true, enonce: r`La diapositive sur la motivation intrinsèque donne dans son titre trois noms à la même chose : « Facteurs intrinsèques / facteurs de motivation / ___ ».`, reponses: [['incitations', 'incitation']], pourquoi: r`Titre de la diapositive : « Facteurs intrinsèques / facteurs de motivation / incitations ».` },

    /* ---------------------------- vroom ---------------------------- */
    { id: 't-vro1', notion: 'vroom', trou: true, enonce: r`Selon Vroom, la motivation d'un commercial à consacrer des efforts à une tâche donnée dépend de trois types de ___.`, reponses: [['perceptions', 'perception']], pourquoi: r`Trois types de perceptions : l'attente, l'instrumentalité et la valence.` },
    { id: 't-vro2', notion: 'vroom', trou: true, enonce: r`Les trois perceptions de la théorie VIE de Vroom sont l'attente, l'___ et la ___.`, reponses: [['instrumentalité', 'instrumentality'], ['valence']], pourquoi: r`Attente, instrumentalité, valence.` },
    { id: 't-vro3', notion: 'vroom', trou: true, enonce: r`Les trois cases de la théorie VIE, dans l'ordre : Effort, ___, Récompenses.`, reponses: [['Performance']], pourquoi: r`Effort, Performance, Récompenses : l'effort produit une performance, qui produit des récompenses.` },
    { id: 't-vro4', notion: 'vroom', trou: true, enonce: r`Chez Vroom, le salarié croit que son effort produira une performance acceptable : c'est l'___.`, reponses: [['attente', 'expectancy']], pourquoi: r`Attente : « The employee believes that effort will result in acceptable performance ».` },
    { id: 't-vro5', notion: 'vroom', trou: true, enonce: r`Chez Vroom, le salarié croit que la performance acceptable produira la récompense désirée : c'est l'___.`, reponses: [['instrumentalité', 'instrumentality']], pourquoi: r`Instrumentalité : « The employee believes that the acceptable performance will produce the desired reward ».` },
    { id: 't-vro6', notion: 'vroom', trou: true, enonce: r`Chez Vroom, le salarié accorde de la valeur aux récompenses : c'est la ___.`, reponses: [['valence']], pourquoi: r`Valence : « The employee values the rewards ».` },
    { id: 't-vro7', notion: 'vroom', trou: true, enonce: r`L'attente est le lien entre l'___ et la performance ; l'instrumentalité est le lien entre la performance et la ___.`, reponses: [['effort', 'efforts'], ['récompense', 'récompenses']], pourquoi: r`Attente : entre Effort et Performance. Instrumentalité : entre Performance et Récompenses.` },
    { id: 't-vro8', notion: 'vroom', trou: true, enonce: r`Sur les diapositives, l'attente porte aussi son nom anglais : ___.`, reponses: [['expectancy']], pourquoi: r`Expectancy : le lien perçu entre l'effort et la performance.` },
    { id: 't-vro9', notion: 'vroom', trou: true, enonce: r`Dans le schéma de Johnston et Marshall (Exhibit 7.1), la « valence for performance » est l'instrumentalité ___ par la valence.`, reponses: [['multipliée', 'multiplié', 'multiplied']], pourquoi: r`« Instrumentality multiplied by valence » : c'est écrit dans la case du schéma.` },
    { id: 't-vro10', notion: 'vroom', trou: true, enonce: r`Dans le schéma de Johnston et Marshall, les récompenses obtenues peuvent être intrinsèques ou ___.`, reponses: [['extrinsèques', 'extrinsèque', 'extrinsic']], pourquoi: r`La case des récompenses mentionne « Intrinsic » et « Extrinsic ».` },
    { id: 't-vro11', notion: 'vroom', trou: true, enonce: r`Un commercial doute que la prime soit versée même s'il atteint son objectif : c'est sa perception d'___ qui est faible.`, reponses: [['instrumentalité', 'instrumentality']], pourquoi: r`Il doute du lien entre la performance et la récompense : c'est l'instrumentalité.` },
    { id: 't-vro12', notion: 'vroom', trou: true, enonce: r`Un commercial pense qu'il n'atteindra jamais son quota, quel que soit son effort : c'est sa perception d'___ qui est faible.`, reponses: [['attente', 'expectancy']], pourquoi: r`Il doute du lien entre l'effort et la performance : c'est l'attente.` },

    /* ---------------------------- coaching ---------------------------- */
    { id: 't-coa1', notion: 'coaching', trou: true, enonce: r`Sur le schéma des leviers pour dynamiser l'équipe commerciale, deux ovales sont numérotés : 1, la ___, qui développe la compétence ; 2, la ___, qui développe la mobilisation.`, reponses: [['formation'], ['motivation']], pourquoi: r`1. Formation : développer la capacité à agir. 2. Motivation : développer la volonté d'agir.` },
    { id: 't-coa2', notion: 'coaching', trou: true, enonce: r`Levier 1, la formation : développer la ___ à agir. Levier 2, la motivation : développer la ___ d'agir.`, reponses: [['capacité'], ['volonté']], pourquoi: r`Capacité à agir (compétence) pour la formation, volonté d'agir (mobilisation) pour la motivation.` },
    { id: 't-coa3', notion: 'coaching', trou: true, enonce: r`Sur le schéma des leviers, chaque objectif est suivi d'un mot entre parenthèses : développer la CAPACITÉ à AGIR (___), développer la VOLONTÉ d'AGIR (___).`, reponses: [['compétence', 'compétences'], ['mobilisation']], pourquoi: r`CAPACITÉ à AGIR (COMPÉTENCE), VOLONTÉ d'AGIR (MOBILISATION).` },
    { id: 't-coa4', notion: 'coaching', trou: true, enonce: r`Le but des deux leviers (formation et motivation) est une équipe de vendeurs ___.`, reponses: [['autonomes', 'autonome']], pourquoi: r`Compétences + et mobilisation + : une équipe de vendeurs autonomes.` },
    { id: 't-coa5', notion: 'coaching', trou: true, enonce: r`Le coaching vise à faire progresser les commerciaux en libérant leur ___ et en développant leur ___.`, reponses: [['potentiel'], ['autonomie']], pourquoi: r`Le coaching libère le potentiel et développe l'autonomie.` },
    { id: 't-coa6', notion: 'coaching', trou: true, enonce: r`La progression obtenue par le coaching doit se traduire en performance avec une dépense d'___ réduite et plus de ___.`, reponses: [['énergie'], ['plaisir']], pourquoi: r`Performance avec une dépense d'énergie réduite et plus de plaisir.` },
    { id: 't-coa7', notion: 'coaching', trou: true, enonce: r`Un système d'évaluation des performances sans ___ est contre-performant.`, reponses: [['coaching']], pourquoi: r`Sans coaching, l'évaluation est trop stressante pour les commerciaux et démotivante.` },
    { id: 't-coa8', notion: 'coaching', trou: true, enonce: r`Sans coaching, l'évaluation est trop stressante pour les commerciaux : « Sous stress, on ___ ».`, reponses: [['régresse', 'régresser']], pourquoi: r`« Sous stress, on régresse » : première raison pour laquelle évaluer sans coacher est contre-performant.` },
    { id: 't-coa9', notion: 'coaching', trou: true, enonce: r`Sans coaching, l'évaluation est démotivante : les commerciaux ont besoin de ___ et de stimulation de la part de leur manager.`, reponses: [['reconnaissance']], pourquoi: r`Les commerciaux ont besoin de reconnaissance et de stimulation de la part de leur manager.` },
    { id: 't-coa10', notion: 'coaching', trou: true, enonce: r`Les quatre étapes de la carrière (Cron, 1984), dans l'ordre : Exploration, ___, Maintenance, ___.`, reponses: [['Establishment', 'établissement'], ['Disengagement', 'désengagement']], pourquoi: r`Exploration, Establishment, Maintenance, Disengagement.` },
    { id: 't-coa11', notion: 'coaching', trou: true, enonce: r`À l'étape Exploration, les perceptions d'attente et d'instrumentalité sont faibles : une ___ de soutien est cruciale.`, reponses: [['supervision']], pourquoi: r`Exploration : « supportive supervision is critical », une supervision de soutien est cruciale.` },
    { id: 't-coa12', notion: 'coaching', trou: true, enonce: r`C'est à l'étape ___ que les perceptions d'attente et d'instrumentalité sont les plus élevées.`, reponses: [['Establishment', 'établissement']], pourquoi: r`Establishment : « highest expectancy and instrumentality perceptions ».` },
    { id: 't-coa13', notion: 'coaching', trou: true, enonce: r`À l'étape Establishment, les valences sont les plus élevées pour la ___ et la reconnaissance, et il faut éviter de créer des attentes ___.`, reponses: [['promotion'], ['irréalistes', 'irréaliste', 'unrealistic']], pourquoi: r`Establishment : valences les plus élevées pour la promotion et la reconnaissance ; éviter de créer des attentes irréalistes.` },
    { id: 't-coa14', notion: 'coaching', trou: true, enonce: r`C'est à l'étape ___ que les valences sont les plus élevées pour l'augmentation de salaire (increased pay).`, reponses: [['Maintenance']], pourquoi: r`Maintenance : « highest valences for increased pay », alors que la valence pour la promotion baisse.` },
    { id: 't-coa15', notion: 'coaching', trou: true, enonce: r`C'est à l'étape ___ que les perceptions d'instrumentalité et les valences sont les plus faibles, pour toutes les récompenses.`, reponses: [['Disengagement', 'désengagement']], pourquoi: r`Disengagement : instrumentalité et valences les plus faibles, pour les récompenses d'ordre supérieur comme d'ordre inférieur.` },
    { id: 't-coa16', notion: 'coaching', trou: true, enonce: r`À l'étape Disengagement, le commercial désire toujours le ___, mais cela a peu de chances de motiver un effort supplémentaire.`, reponses: [['respect']], pourquoi: r`« Still desires respect, but that is unlikely to motivate additional effort. »` },

    /* ---------------------------- perf ---------------------------- */
    { id: 't-per1', notion: 'perf', trou: true, enonce: r`La performance des commerciaux a deux dimensions : Outcome (___) et Behavior (___).`, reponses: [['résultats', 'résultat'], ['comportement', 'comportements']], pourquoi: r`Outcome : résultats. Behavior : comportement.` },
    { id: 't-per2', notion: 'perf', trou: true, enonce: r`Les deux dimensions de la performance des commerciaux, en anglais : ___ (résultats) et ___ (comportement).`, reponses: [['Outcome', 'outcomes'], ['Behavior', 'behaviour']], pourquoi: r`La diapositive donne les deux mots anglais : Outcome (résultats) et Behavior (comportement).` },
    { id: 't-per3', notion: 'perf', trou: true, enonce: r`Le tableau de bord des ventes (Sales ___) sert à fournir un aperçu des résultats ___ (par région, par pays, etc.).`, reponses: [['Dashboard'], ['mensuels', 'mensuel']], pourquoi: r`Sales Dashboard : fournir un aperçu des résultats mensuels (par région, par pays, etc.).` },
    { id: 't-per4', notion: 'perf', trou: true, enonce: r`Règle sur les KPI : soyez ___, car un trop grand nombre d'indicateurs est ___.`, reponses: [['sélectif', 'sélectifs', 'sélective'], ['contre-productif', 'contreproductif']], pourquoi: r`Soyez sélectif : un trop grand nombre d'indicateurs est contre-productif.` },
    { id: 't-per5', notion: 'perf', trou: true, enonce: r`Règle sur les KPI : mesurez les indicateurs qui correspondent à la ___ commerciale.`, reponses: [['stratégie']], pourquoi: r`Mesurez les indicateurs qui correspondent à la stratégie commerciale.` },
    { id: 't-per6', notion: 'perf', trou: true, enonce: r`Règle « Communiquez » : les indicateurs doivent être ___ et ___ par l'équipe.`, reponses: [['connus', 'connu', 'compris'], ['compris', 'connus', 'connu']], pourquoi: r`Communiquez : les indicateurs doivent être connus et compris par l'équipe.` },
    { id: 't-per7', notion: 'perf', trou: true, enonce: r`Quatrième règle sur les KPI, après « Communiquez » : échangez des informations sur les ___ obtenus avec votre équipe.`, reponses: [['résultats', 'résultat']], pourquoi: r`La diapositive dit : « Échangez des informations sur les résultats avec votre équipe. »` },
    { id: 't-per8', notion: 'perf', trou: true, enonce: r`Les six règles sur les KPI : soyez sélectif ; mesurez les indicateurs qui correspondent à la stratégie commerciale ; communiquez ; échangez des informations sur les résultats avec votre équipe ; apportez votre ___ ; veillez à ce que les indicateurs soient pérennes.`, reponses: [['soutien']], pourquoi: r`Cinquième règle : « Apportez votre soutien. » C'est le mot de la diapositive, pas aide ni appui.` },
    { id: 't-per9', notion: 'perf', trou: true, enonce: r`Règle sur les KPI : veillez à ce que les indicateurs soient ___, c'est-à-dire ne les modifiez pas trop souvent.`, reponses: [['pérennes', 'pérenne']], pourquoi: r`Veillez à ce que les indicateurs soient pérennes (ne les modifiez pas trop souvent).` },
    { id: 't-per10', notion: 'perf', trou: true, enonce: r`Dans le cours, les indicateurs d'évaluation des performances des commerciaux sont désignés par le sigle ___.`, reponses: [['KPI', 'KPIs']], pourquoi: r`Titre de la diapositive : « quelques règles concernant les indicateurs (KPI) ».` },

    /* ---------------------------- remu ---------------------------- */
    { id: 't-rem1', notion: 'remu', trou: true, enonce: r`Les quatre éléments de la rémunération : le salaire fixe, les ___ variables, les concours de vente, les avantages ___.`, reponses: [['incitatifs', 'incitatif'], ['distinctifs', 'distinctif']], pourquoi: r`Salaire fixe, incitatifs variables (commission et prime), concours de vente, avantages distinctifs.` },
    { id: 't-rem2', notion: 'remu', trou: true, enonce: r`Le salaire fixe est une somme ___ versée à intervalles ___.`, reponses: [['forfaitaire'], ['réguliers', 'régulier']], pourquoi: r`Salaire fixe : une somme forfaitaire versée à intervalles réguliers.` },
    { id: 't-rem3', notion: 'remu', trou: true, enonce: r`Le salaire fixe encourage l'engagement dans des activités autres que la ___.`, reponses: [['vente']], pourquoi: r`Premier rôle du salaire fixe : encourager l'engagement dans des activités autres que la vente.` },
    { id: 't-rem4', notion: 'remu', trou: true, enonce: r`Le salaire fixe sert à tenir compte des différences de potentiel entre les ___ et à récompenser l'___ et la compétence.`, reponses: [['territoires', 'territoire'], ['expérience']], pourquoi: r`Tenir compte des différences de potentiel entre les territoires ; récompenser l'expérience et la compétence.` },
    { id: 't-rem5', notion: 'remu', trou: true, enonce: r`La ___ est une rémunération basée sur les résultats à court terme, généralement calculée en fonction du chiffre d'affaires ou du volume de ventes.`, reponses: [['commission', 'commissions']], pourquoi: r`C'est la définition de la commission. La prime, elle, est versée à la discrétion de la direction.` },
    { id: 't-rem6', notion: 'remu', trou: true, enonce: r`La ___ est une rémunération versée à la discrétion de la direction pour avoir atteint ou dépassé un certain niveau de performance.`, reponses: [['prime', 'primes', 'prime au rendement']], pourquoi: r`C'est la définition de la prime. La commission, elle, se calcule sur le chiffre d'affaires ou le volume de ventes.` },
    { id: 't-rem7', notion: 'remu', trou: true, enonce: r`La prime est versée à la ___ de la direction pour avoir atteint ou dépassé un certain niveau de ___.`, reponses: [['discrétion'], ['performance']], pourquoi: r`Prime : rémunération versée à la discrétion de la direction pour avoir atteint ou dépassé un certain niveau de performance.` },
    { id: 't-rem8', notion: 'remu', trou: true, enonce: r`La commission est basée sur les résultats à ___ terme, généralement calculée en fonction du ___ ou du volume de ventes.`, reponses: [['court'], ["chiffre d'affaires", 'CA']], pourquoi: r`Commission : résultats à court terme, chiffre d'affaires ou volume de ventes.` },
    { id: 't-rem9', notion: 'remu', trou: true, enonce: r`Les incitatifs variables servent à canaliser les efforts vers les objectifs ___.`, reponses: [['stratégiques', 'stratégique']], pourquoi: r`Rôles des incitatifs variables : canaliser les efforts vers les objectifs stratégiques, offrir des récompenses supplémentaires aux meilleurs éléments, encourager la réussite commerciale.` },
    { id: 't-rem10', notion: 'remu', trou: true, enonce: r`Les ___ de vente encouragent les efforts supplémentaires visant des objectifs spécifiques à court terme.`, reponses: [['concours']], pourquoi: r`Concours de vente : efforts supplémentaires, objectifs spécifiques à court terme.` },
    { id: 't-rem11', notion: 'remu', trou: true, enonce: r`Les avantages distinctifs répondent aux besoins des commerciaux en matière de ___ et permettent de proposer des offres ___.`, reponses: [['sécurité'], ['compétitives', 'compétitive']], pourquoi: r`Avantages distinctifs : sécurité et offres compétitives (assurance maladie et invalidité, assurance-vie, plans d'épargne retraite).` },
    { id: 't-rem12', notion: 'remu', trou: true, enonce: r`Le salaire fixe est conseillé lorsqu'il est difficile d'évaluer la ___.`, reponses: [['performance']], pourquoi: r`Premier grand cas : lorsqu'il est difficile d'évaluer la performance.` },
    { id: 't-rem13', notion: 'remu', trou: true, enonce: r`Le salaire fixe est conseillé quand le résultat découle d'un travail d'___, ou quand la vente demande un long ___ temporel.`, reponses: [['équipe'], ['horizon']], pourquoi: r`Deux situations où la performance est difficile à évaluer : le travail d'équipe et le long horizon temporel requis pour établir une vente.` },
    { id: 't-rem14', notion: 'remu', trou: true, enonce: r`Le salaire fixe est conseillé si le commercial manque d'___ ou ne maîtrise pas les produits ou les marchés.`, reponses: [['expérience']], pourquoi: r`Troisième grand cas : le commercial manque d'expérience ou ne maîtrise pas les produits ou les marchés.` },
    { id: 't-rem15', notion: 'remu', trou: true, enonce: r`Le salaire fixe est conseillé quand les ventes résultent davantage des efforts de ___ de l'entreprise ou de la qualité de ses produits que de l'effort de ses commerciaux.`, reponses: [['communication']], pourquoi: r`Deuxième grand cas, « s'il y a un impact sur l'effort de vente » : les ventes viennent surtout de la communication ou de la qualité des produits.` },

    /* ---------------------------- plans ---------------------------- */
    { id: 't-pla1', notion: 'plans', trou: true, enonce: r`Les taux de commission peuvent varier selon les catégories de ___ à représenter, les ___ à occuper et le type de clientèle à desservir.`, reponses: [['produits', 'produit'], ['territoires', 'territoire']], pourquoi: r`Trois critères : catégories de produits, territoires, type de clientèle.` },
    { id: 't-pla2', notion: 'plans', trou: true, enonce: r`Les taux de commission peuvent varier selon les produits, les territoires et le type de ___ à desservir.`, reponses: [['clientèle', 'clients', 'client']], pourquoi: r`Catégories de produits à représenter, territoires à occuper, type de clientèle à desservir.` },
    { id: 't-pla3', notion: 'plans', trou: true, enonce: r`Il convient de définir précisément ce qu'on entend par « ___ » afin d'éviter toute confusion et tout mécontentement.`, reponses: [['vente']], pourquoi: r`C'est la réponse à la question « Quand une vente se concrétise-t-elle ? ».` },
    { id: 't-pla4', notion: 'plans', trou: true, enonce: r`Le commercial peut inclure une commande ___ dans la période en cours, ce qui est avantageux pour le calcul de la commission.`, reponses: [['future', 'futur']], pourquoi: r`Premier comportement à surveiller : avancer une commande future dans la période en cours.` },
    { id: 't-pla5', notion: 'plans', trou: true, enonce: r`Le commercial peut ___ une vente et la reporter à une période ultérieure afin de bénéficier pleinement du taux de commission futur.`, reponses: [['retarder', 'différer', 'repousser', 'décaler']], pourquoi: r`Second comportement : retarder une vente pour bénéficier pleinement du taux de commission futur.` },
    { id: 't-pla6', notion: 'plans', trou: true, enonce: r`La prime au ___ est une forme de rémunération qui peut s'ajouter à une commission ou la ___.`, reponses: [['rendement'], ['remplacer']], pourquoi: r`La prime au rendement peut s'ajouter à une commission ou la remplacer.` },
    { id: 't-pla7', notion: 'plans', trou: true, enonce: r`La prime au rendement prend différentes formes : argent, bons d'___ pour des produits tangibles, voyage, etc.`, reponses: [['échange']], pourquoi: r`Formes de la prime au rendement : argent, bons d'échange pour des produits tangibles, voyage, etc.` },
    { id: 't-pla8', notion: 'plans', trou: true, enonce: r`Sur plus de 500 plans de rémunération, 52 % versaient les primes ___ et 24 % les versaient ___.`, reponses: [['mensuellement', 'chaque mois', 'tous les mois'], ['trimestriellement', 'chaque trimestre', 'tous les trimestres']], pourquoi: r`52 % mensuellement, 24 % trimestriellement, 21 % annuellement, 3 % semestriellement.` },
    { id: 't-pla9', notion: 'plans', trou: true, enonce: r`Sur plus de 500 plans de rémunération, 21 % versaient les primes ___ et seulement 3 % les versaient ___.`, reponses: [['annuellement', 'chaque année', 'tous les ans'], ['semestriellement', 'chaque semestre', 'tous les semestres']], pourquoi: r`52 % mensuellement, 24 % trimestriellement, 21 % annuellement, 3 % semestriellement.` },
    { id: 't-pla10', notion: 'plans', trou: true, enonce: r`Plan mixte : si les tâches de vente sont liées directement à la vente à court terme, il faut proposer une part de ___ relativement haute.`, reponses: [['variable']], pourquoi: r`Vente à court terme : part de variable relativement haute.` },
    { id: 't-pla11', notion: 'plans', trou: true, enonce: r`Plan mixte : si les tâches de vente sont plutôt liées à la vente ___, il faut proposer une part ___ plus importante.`, reponses: [['relationnelle'], ['fixe']], pourquoi: r`Vente relationnelle : part fixe plus importante, part de variable relativement plus faible.` },
    { id: 't-pla12', notion: 'plans', trou: true, enonce: r`Deux points à régler dans un plan mixte : les primes ___, et la question « Quand une vente se concrétise-t-elle ? ».`, reponses: [['plafonnées', 'plafonnée']], pourquoi: r`La diapositive des plans mixtes liste « Primes plafonnées » et « Quand une vente se concrétise-t-elle ? ».` },
    { id: 't-pla13', notion: 'plans', trou: true, enonce: r`Une bonne étape préliminaire consiste à déterminer les ___ actuelles de ses vendeurs pour diverses récompenses.`, reponses: [['préférences', 'préférence']], pourquoi: r`Étape préliminaire : déterminer les préférences actuelles de ses vendeurs pour diverses récompenses.` },
    { id: 't-pla14', notion: 'plans', trou: true, enonce: r`Pour attirer les meilleurs talents, il faut déterminer une rémunération totale ___ par rapport aux entreprises du même ___.`, reponses: [['compétitive'], ['secteur']], pourquoi: r`Une rémunération totale compétitive par rapport aux entreprises du même secteur.` },
    { id: 't-pla15', notion: 'plans', trou: true, enonce: r`Pour choisir le plan de rémunération : déterminer le type de commerciaux, la ___ de la force de vente et les ressources disponibles.`, reponses: [['taille']], pourquoi: r`Déterminer le type de commerciaux, la taille de la force de vente et les ressources disponibles.` },
    { id: 't-pla16', notion: 'plans', trou: true, enonce: r`Le plan de rémunération doit motiver les vendeurs qui gèrent bien les ___ clients.`, reponses: [['relations', 'relation']], pourquoi: r`Motiver les vendeurs qui gèrent bien les relations clients.` },
  ],
};
