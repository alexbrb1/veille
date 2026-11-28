// Module Harvard ManageMentor « Savoir persuader les autres » (5 leçons), au programme du partiel de vente.
// Source : les pages du module imprimées par l'étudiant (56 pages). Le texte est reformulé : seuls les titres de
// sections, les termes, les listes courtes et trois définitions à connaître mot pour mot (persuasion, influence,
// crédibilité) sont repris tels quels. Les questions citent le module entre guillemets quand elles testent une formule.
// Ordre du module : 1 Le pouvoir de la persuasion et de l'influence ; 2 La persuasion est d'abord une question de
// crédibilité ; 3 Préparez-vous à défendre votre cause ; 4 Persuadez avec logique et émotion ; 5 Surmontez la résistance à vos idées.
const r = String.raw;

export default {
  id: 'persuader',
  nom: 'Persuader les autres',
  quoi: "Le module Harvard au programme : influence, crédibilité, préparation, logique et émotion, résistance.",
  figure: 'vague',
  notions: [
    /* ---------------------------------------------------------------- Leçon 1 */
    {
      id: 'influence', nom: 'Persuasion et influence',
      etapes: [
        { titre: r`La persuasion : de quoi s'agit-il ?`,
          texte: r`<p class="idee">Tu rentres épuisé d'un déplacement. Une amie t'invite à sortir le soir même. Tu veux refuser, puis elle t'explique pourquoi venir, et tu acceptes : elle t'a persuadé.</p>
            <div class="regle"><b>Persuader</b>, c'est amener quelqu'un à <b>changer d'attitude, d'opinion ou de comportement</b>.</div>
            <p>Pour y arriver, tu fais appel à <b>la raison et à l'émotion</b>, en vue d'un <b>résultat précis</b>.</p>
            <p class="note">Leçon 1 du module, « Le pouvoir de la persuasion et de l'influence ». Sur ses diapositives, la prof donne une définition plus longue : un processus qui permet de modifier <b>ou de renforcer</b> les attitudes, les opinions ou les comportements. Le module, lui, dit seulement « changer ». Les trois cibles sont les mêmes.</p>`,
          visuel: { type: 'schema', forme: 'colonnes', titre: 'La persuasion en deux questions', items: [
            { nom: r`Qu'est-ce qu'elle change ?`, points: [r`L'attitude`, r`L'opinion`, 'Le comportement'] },
            { nom: 'Avec quoi ?', points: ['La raison', r`L'émotion`, 'Pour obtenir un résultat précis'] },
          ] } },
        { titre: r`Pourquoi la persuasion est-elle importante ?`,
          texte: r`<p class="idee">Faire écouter et adopter tes idées est difficile quel que soit ton poste, surtout si tu n'as pas d'<b>autorité formelle</b>.</p>
            <p>Même un manager ne peut pas se contenter de donner des ordres : il doit bien communiquer et convaincre du bien-fondé de ses idées.</p>
            <div class="regle">Savoir persuader les autres t'aide à :<ul><li><b>Motiver les autres</b> : les amener à te suivre et à donner la priorité à tes projets.</li><li><b>Vendre votre idée</b> : convaincre les bons décideurs et obtenir leur soutien.</li><li><b>Négocier en toute confiance</b> : traiter avec plus d'assurance avec les fournisseurs et les clients, pour de meilleures affaires.</li></ul></div>
            <p>Le schéma donne les quatre situations de travail citées par le module. Hors travail, il cite aussi la remise négociée sur une voiture et le proche qu'on pousse à prendre soin de lui.</p>
            <p>Le module cite aussi <b>Carmine Gallo</b>, enseignant à l'université Harvard : pour lui, la capacité de persuader pourrait bien être la compétence qui fait la différence face aux concurrents, maintenant que les idées comptent plus que jamais.</p>
            <p class="note">Rapprochement avec le cours de vente (hors module) : la prof place six relations autour du commercial (supérieurs, famille, clients, entreprise, collègues vente et non-vente). Même idée : on persuade partout, pas seulement face au client.</p>`,
          visuel: { type: 'schema', forme: 'etapes', titre: 'Au travail, on persuade…', items: [
            { nom: 'Avec les leaders', detail: r`Obtenir le soutien de ton chef : avec ton équipe, tu lui présentes une analyse de rentabilité pour une nouvelle fonctionnalité de produit.` },
            { nom: 'Avec vos collègues', detail: r`Un collègue veut allonger un projet, toi tu veux tenir le calendrier de départ.` },
            { nom: 'Avec les membres de votre équipe', detail: r`Tu demandes à quelqu'un de prendre de nouvelles responsabilités, utiles à sa progression.` },
            { nom: 'Avec les vendeurs, les fournisseurs ou les clients', detail: r`Un client s'inquiète d'une hausse de prix : tu le convaincs que l'investissement en vaut la peine.` },
          ] } },
        { titre: r`Établissez votre influence`,
          texte: r`<p class="idee">Être persuasif donne des résultats. Pour peser vraiment dans ton entreprise, il faut en plus accroître ton influence.</p>
            <div class="regle"><b>L'influence</b> est un pouvoir fondé sur <b>la confiance et la crédibilité</b> : celui de <b>façonner les pensées et les actes</b> des autres.</div>
            <p>Persuader est <b>une forme d'influence</b>, mais ce sont deux compétences différentes. Compare les deux colonnes.</p>
            <div class="piege"><b>Piège.</b> Les opposer. Le module dit qu'elles <b>vont de pair</b> : quand tu as de l'influence, les gens sont plus réceptifs à tes efforts de persuasion.</div>`,
          visuel: { type: 'schema', forme: 'colonnes', titre: 'Deux compétences voisines', items: [
            { nom: 'Persuader', points: [r`Amener quelqu'un à faire quelque chose`, r`Tu t'appuies sur ton expertise`, r`Et sur ta façon de présenter tes idées, adaptée à ton public`, r`But : le convaincre du bien-fondé de ton idée`] },
            { nom: 'Influencer', points: [r`S'obtient au fil du temps`, 'Par des liens affectifs forts', 'Par des relations mutuellement bénéfiques', r`On t'écoute parce qu'on te fait confiance et qu'on te juge crédible`, 'Sert à inspirer et motiver les autres vers un objectif commun'] },
          ] } },
        { titre: r`Deux formes d'influence, quatre façons de la cultiver`,
          texte: r`<p>L'influence peut prendre deux formes :</p>
            <ul><li><b>L'influence par l'expertise</b> : ton avis pèse plus quand on te voit comme une autorité ou un expert. Tu bâtis cette crédibilité en décidant bien et en prenant l'initiative quand la situation se complique.</li>
            <li><b>L'influence par le biais des relations</b> : ce volet est replié dans le PDF, son détail est à relire dans le module.</li></ul>
            <p>Aucune des deux n'est meilleure : les leaders les plus efficaces savent utiliser <b>les deux</b>.</p>
            <p>Que tu aies ou non une autorité formelle, le module donne quatre façons de cultiver les relations qui renforcent ton influence (schéma).</p>
            <p><b>Exemple du module.</b> Javier dirige une équipe informatique. Depuis deux ans, il aide des collègues d'autres services sans rien attendre en retour. Ils lui font confiance, et acceptent donc de soutenir son projet de nouveau système de gestion de la relation client.</p>
            <p class="note">Rapprochement avec le cours de vente (hors module) : « écoutez attentivement » rejoint l'écoute active de la découverte. La vidéo « Deux types d'influence : raconter et vendre » (Charmi Patel, Henley Business School) n'est pas transcrite dans le PDF.</p>`,
          visuel: { type: 'schema', forme: 'etapes', titre: 'Cultiver les relations qui renforcent ton influence', items: [
            { nom: 'Établissez des relations', detail: r`Apprendre à connaître ceux avec qui tu travailles : conversations décontractées, histoires personnelles, centres d'intérêt communs.` },
            { nom: 'Écoutez attentivement', detail: r`Laisser parler et poser des questions réfléchies : tu montres que tu respectes le point de vue des autres.` },
            { nom: 'Aidez les autres à réussir', detail: r`Soutenir tes collègues pour qu'ils atteignent leurs objectifs. Exemple du module : les aider à préparer une présentation importante.` },
            { nom: 'Faites preuve de gratitude', detail: r`Dire ta reconnaissance et saluer ce que chacun apporte : ton équipe voit que tu apprécies ses efforts et son travail.` },
          ] } },
        { titre: r`Persuadez avec intégrité et honnêteté`,
          texte: r`<p class="idee">Quand les gens croient que tu as leur intérêt à cœur, tu les rallies plus facilement.</p>
            <div class="regle">La persuasion est d'autant plus efficace qu'elle est <b>éthique</b> : elle repose alors sur des <b>avantages mutuels</b> et des <b>normes morales</b>. Trois adjectifs la décrivent : <b>honnête, transparente et respectueuse</b> de l'autre, qui reste libre de <b>décider par lui-même en connaissance de cause</b>.</div>
            <p><b>Exemple du module.</b> Mark, conseiller financier, présente à un client un placement à haut risque, pourtant légitime. Il gonfle les rendements, minimise les risques et crée un faux sentiment d'urgence : c'est contraire à l'éthique.</p>
            <div class="piege"><b>Piège.</b> Croire qu'une bonne intention suffit. Sous pression, on peut glisser sans le vouloir vers une tactique contraire à l'éthique. Elle peut détruire d'un coup ta réputation, celle de ton équipe et celle de ton entreprise. La confiance est ensuite difficile, voire impossible, à regagner.</div>
            <p class="note">La suite de l'exemple de Mark est dans un carrousel dont seule la première vue (« La situation ») est imprimée. Rapprochement avec le cours de vente (hors module) : la prof écrit « Persuasion éthique ! » sur sa diapositive, et le gagnant-gagnant est aussi le vocabulaire de la négociation.</p>`,
          visuel: { type: 'schema', forme: 'colonnes', titre: 'Persuasion éthique ou contraire à l\'éthique', items: [
            { nom: 'Les personnes qui persuadent avec éthique…', points: ['reconnaissent les opportunités de bénéfice mutuel dans toute situation', 'créent des solutions gagnant-gagnant qui profitent à tous', 'pensent aux conséquences à long terme de leurs actes'] },
            { nom: 'Les personnes qui persuadent sans éthique…', points: ['privilégient leurs intérêts aux dépens des autres', r`trompent et manipulent les autres pour obtenir ce qu'elles veulent`, 'concluent des affaires sans souci de leur réputation'] },
          ] } },
        { titre: r`La clé de la persuasion et de l'influence`,
          texte: r`<p class="idee">Savoir persuader et influencer ne doit rien au hasard : cela demande du temps, des efforts et de la persévérance.</p>
            <p>Le module annonce ici son plan. Chacun des quatre points correspond à l'une des quatre leçons suivantes. Clique pour voir ce qu'il recouvre.</p>
            <p class="note">Moyen mnémotechnique (hors module) : <b>C-P-L-R</b>, Crédibilité, Préparation, Logique et émotions, Résistance.</p>`,
          visuel: { type: 'schema', forme: 'etapes', titre: r`Pour persuader les autres d'une manière qui leur parle`, items: [
            { nom: 'Établissez votre crédibilité', detail: r`Montrer ton expertise et gagner la confiance, grâce à des relations authentiques. C'est la leçon 2.` },
            { nom: 'Préparez-vous à être persuasif', detail: r`Trois gestes : identifier ton public, évaluer son style de communication, adapter ton message à ses besoins. C'est la leçon 3.` },
            { nom: 'Faites appel à la logique et aux émotions', detail: r`Savoir quand sortir les arguments logiques et les preuves, et quand préférer les histoires et les exemples percutants. C'est la leçon 4.` },
            { nom: 'Surmontez la résistance à votre idée', detail: r`Chercher la cause de la résistance, puis choisir des stratégies pour lever les obstacles. C'est la leçon 5.` },
          ] } },
        { titre: 'À toi',
          question: { enonce: r`Tes collègues écoutent tes idées parce qu'ils te font confiance et te jugent crédible, après des années de relations mutuellement bénéfiques. D'après le module, tu disposes :`,
            choix: [r`d'influence`, r`d'une autorité formelle`, r`d'un argumentaire logique`], bonne: 0,
            pourquoi: [r`C'est la définition : un pouvoir fondé sur la confiance et la crédibilité, qui façonne les pensées et les actes des autres et s'obtient au fil du temps.`,
              r`L'autorité formelle vient du poste. Le module précise qu'on peut cultiver son influence qu'on ait ou non une autorité formelle.`,
              r`Un argumentaire logique sert à persuader sur une idée précise. Ici, c'est la relation construite dans le temps qui joue : c'est l'influence.`] } },
      ],
      formules: [
        { titre: 'La persuasion', quand: r`Amener quelqu'un à changer d'attitude, d'opinion ou de comportement. Deux leviers, la raison et l'émotion, en vue d'un résultat précis.`, mots: 'persuasion définition attitude opinion comportement raison émotion' },
        { titre: r`L'influence`, quand: r`Pouvoir, fondé sur la confiance et la crédibilité, de façonner les pensées et les actes des autres. S'obtient au fil du temps. Deux formes : par l'expertise, par le biais des relations.`, mots: 'influence définition confiance crédibilité expertise relations' },
        { titre: 'Ce que la persuasion permet', quand: r`Motiver les autres, vendre votre idée, négocier en toute confiance. Utile surtout sans autorité formelle.`, mots: 'motiver vendre idée négocier autorité formelle' },
        { titre: 'Cultiver les relations qui renforcent votre influence', quand: r`Établissez des relations ; écoutez attentivement ; aidez les autres à réussir ; faites preuve de gratitude.`, mots: 'relations écouter aider gratitude influence' },
        { titre: 'La persuasion éthique', quand: r`Honnête, transparente, respectueuse : elle laisse l'autre décider en connaissance de cause. Fondée sur des avantages mutuels et des normes morales.`, mots: 'éthique honnête transparente respectueuse avantages mutuels normes morales manipulation' },
        { titre: r`La clé de la persuasion et de l'influence`, quand: r`Établissez votre crédibilité ; préparez-vous à être persuasif ; faites appel à la logique et aux émotions ; surmontez la résistance à votre idée.`, mots: 'clé crédibilité préparation logique émotions résistance plan module' },
      ],
      cartes: [
        { recto: r`Définition de la persuasion dans le module ?`, verso: r`Amener quelqu'un à changer d'attitude, d'opinion ou de comportement, en faisant appel à la raison et à l'émotion.` },
        { recto: r`Définition de l'influence ?`, verso: r`Un pouvoir fondé sur la confiance et la crédibilité : celui de façonner les pensées et les actes des autres.` },
        { recto: r`Persuasion et influence : la différence ?`, verso: r`On persuade quelqu'un de faire quelque chose, grâce à son expertise et à sa façon de communiquer. L'influence s'obtient au fil du temps, par des liens affectifs forts et des relations mutuellement bénéfiques. Les deux vont de pair.` },
        { recto: r`Les quatre façons de cultiver les relations qui renforcent l'influence ?`, verso: r`Établissez des relations, écoutez attentivement, aidez les autres à réussir, faites preuve de gratitude.` },
        { recto: r`Que font les personnes qui persuadent avec éthique ?`, verso: r`Elles reconnaissent les opportunités de bénéfice mutuel, créent des solutions gagnant-gagnant et pensent aux conséquences à long terme de leurs actes.` },
        { recto: r`Les quatre points de la clé de la persuasion et de l'influence ?`, verso: r`Établissez votre crédibilité, préparez-vous à être persuasif, faites appel à la logique et aux émotions, surmontez la résistance à votre idée.` },
      ],
    },
    /* ---------------------------------------------------------------- Leçon 2, première moitié */
    {
      id: 'credibilite', nom: 'La formule de la crédibilité',
      etapes: [
        { titre: r`La crédibilité, pierre angulaire de la persuasion`,
          texte: r`<p class="idee">Un collègue propose un nouveau service. Tu sais qu'il prépare toujours ses propositions à fond. Tu le crois, lui et son idée, et tu as envie de l'aider.</p>
            <div class="regle"><b>La crédibilité</b>, c'est être convaincant : le module en fait la <b>pierre angulaire de la persuasion</b>.</div>
            <p>Est crédible la personne qui s'est fait une réputation : <b>fiable, honnête et cohérente</b>, dans ses propos comme dans ses actes.</p>
            <p class="note">Leçon 2 du module, « La persuasion est d'abord une question de crédibilité ». À la fin de la leçon, le module dit aussi que la crédibilité est le <b>fondement</b> de la persuasion.</p>` },
        { titre: r`La formule pour asseoir sa crédibilité`,
          texte: r`<p>Pour que tes idées soient entendues et soutenues, on doit te considérer comme crédible. Le module en fait une équation.</p>
            <div class="regle"><b>Crédibilité = expérience + confiance</b></div>
            <p>Il faut donc <b>faire valoir ton expérience</b> et <b>gagner la confiance</b> des autres. Les deux prennent du temps, et la crédibilité s'accroît par la pratique.</p>
            <p class="note">Attention au vocabulaire. Les diapositives de la prof écrivent « crédibilité = confiance + <b>expertise</b> ». Le module en français écrit « <b>expérience</b> ». C'est la même composante : dans sa liste de contrôle (leçon 4), le module dit d'ailleurs « établissez votre expertise ».</p>`,
          visuel: { type: 'schema', forme: 'colonnes', titre: 'Crédibilité = expérience + confiance', items: [
            { nom: 'Expérience', points: ['Faire valoir votre expérience', 'Être bien informé sur ses domaines de compétences', 'Faire preuve de discernement', 'Avoir connu de nombreuses réussites'] },
            { nom: 'Confiance', points: ['Gagner la confiance', r`Être perçu comme digne de confiance`, r`Trois éléments clés : authenticité, logique, empathie`] },
          ] } },
        { titre: r`Faire valoir votre expérience`,
          texte: r`<p class="idee">Quand tu as de l'expérience dans ton domaine ou des connaissances utiles à l'entreprise, on t'écoute plus volontiers.</p>
            <p>Tu démontres ton expérience quand tu es manifestement <b>bien informé</b> sur tes domaines de compétences, que tu fais preuve de <b>discernement</b> et que tu as connu de <b>nombreuses réussites</b>.</p>
            <p>C'est un <b>exercice continu</b>, qui fait partie du travail de tous les jours. Le module donne quatre conseils (schéma).</p>
            <p class="note">Rapprochement avec le cours de vente (hors module) : « documentez vos idées » ressemble à la préparation de l'argumentaire, où chaque argument s'appuie sur des faits.</p>`,
          visuel: { type: 'schema', forme: 'etapes', titre: 'Mettre en valeur et faire connaître son savoir-faire', items: [
            { nom: 'Documentez vos idées', detail: r`Réunir des données et des preuves qui montrent ta connaissance du sujet et appuient tes recommandations. Exemple : des statistiques sur la baisse des erreurs de fabrication qu'apporterait un nouveau contrôle qualité.` },
            { nom: 'Acquérez une expérience directe', detail: r`Te porter volontaire pour un projet, rejoindre des organisations professionnelles de ton domaine, assister à des conférences.` },
            { nom: 'Faites connaître vos qualifications', detail: r`Suivre des cours ou des certifications spécialisés, écrire dans le bulletin d'information de l'entreprise, publier des articles de blog sur LinkedIn.` },
            { nom: 'Mettez en avant vos réussites', detail: r`Rappeler les réussites passées qui ont un rapport avec le sujet, par exemple une recommandation qui a vite amélioré la qualité.` },
          ] } },
        { titre: r`Sans arrogance : le conseil et l'exemple de Sade`,
          texte: r`<div class="regle"><b>Conseil du module.</b> Tu peux citer les commentaires positifs reçus de clients ou de collègues, mais <b>sans arrogance ni vantardise</b>.</div>
            <p>Dire que tu as été surpris et touché par une marque de reconnaissance passe mieux que te proclamer le meilleur.</p>
            <p><b>Exemple du module.</b> Sade est la plus jeune de son équipe, dans une entreprise pharmaceutique. Elle sent ses collègues sceptiques sur son expérience. Pour défendre un investissement en recherche et développement, elle apporte une analyse de marché, des données d'études précliniques, les économies possibles et des exemples de concurrents qui ont réussi.</p>
            <div class="piege"><b>Piège.</b> Croire que l'expérience suffit. Pour asseoir sa crédibilité, il faut <b>aussi</b> être perçu comme digne de confiance : c'est le second terme de la formule.</div>` },
        { titre: r`Gagner la confiance : trois éléments clés`,
          texte: r`<p class="idee">Gagner la confiance prend du temps, comme faire valoir son expérience.</p>
            <p>Une étape essentielle : <b>resserrer tes liens personnels</b> et nouer des relations au sein de ton équipe. En cultivant ces relations, surveille les trois éléments clés de la confiance.</p>
            <p class="note">Dans le module, ces trois éléments sont dessinés en triangle. Moyen mnémotechnique (hors module) : <b>A-L-E</b>, Authenticité, Logique, Empathie. Rapprochement avec le cours de vente (hors module) : l'empathie figure, sur les diapositives de la prof, parmi les exemples de « gagner les cœurs ».</p>`,
          visuel: { type: 'schema', forme: 'colonnes', titre: 'Les éléments clés de la confiance', items: [
            { nom: r`L'authenticité`, points: ['On te perçoit comme une personne sincère'] },
            { nom: 'La logique', points: ['Ton jugement et tes compétences inspirent confiance'] },
            { nom: r`L'empathie`, points: [r`Tu donnes l'impression de te soucier des autres et de leur réussite`] },
          ] } },
        { titre: r`Devenir plus authentique, regagner la confiance`,
          texte: r`<p>Le module détaille ce que tu peux faire pour chaque élément. Seul le volet sur l'authenticité est ouvert dans le PDF (schéma).</p>
            <p class="note">Les volets « Pour partager votre logique… » et « Pour montrer votre empathie… » sont repliés : leur contenu est à relire dans le module. La vidéo « Établir la confiance rapidement » (Jonathan Allen, Leadership Brainery) n'est pas transcrite : le module dit seulement que nouer des relations et s'appuyer sur son réseau l'a aidé à gagner plus vite la confiance d'un donateur potentiel.</p>
            <p><b>Et si on perd la confiance ?</b> Personne n'est authentique, logique et compréhensif en toute situation. La bonne nouvelle de cette leçon : une confiance perdue peut se regagner. Gagner et conserver la confiance renforce fortement ta crédibilité.</p>`,
          visuel: { type: 'schema', forme: 'etapes', titre: 'Pour être plus authentique…', items: [
            { nom: 'Partager', detail: r`Partager tes points de vue et tes expériences uniques quand tu interagis avec les autres.` },
            { nom: 'Dire ce que tu dois dire', detail: r`Prêter moins d'attention à ce que tu crois que les autres attendent de toi, et plus à ce que tu dois leur dire.` },
            { nom: 'Écouter les avis différents', detail: r`Demander leur avis aux personnes qui ne pensent pas comme toi, et écouter vraiment leurs réponses.` },
          ] } },
        { titre: 'À toi',
          question: { enonce: r`Un collègue maîtrise parfaitement son sujet et a de belles réussites, mais on doute qu'il se soucie des autres. Quel élément lui manque pour être crédible ?`,
            choix: [r`L'empathie, un des éléments clés de la confiance`, r`Le discernement, un des signes de l'expérience`, r`La concision, un des conseils de communication`], bonne: 0,
            pourquoi: [r`Crédibilité = expérience + confiance. Il a l'expérience. Côté confiance, se soucier des autres et de leur réussite, c'est l'empathie.`,
              r`Le discernement relève de l'expérience, qu'il a déjà. Ce qui lui manque est du côté de la confiance.`,
              r`Être concis est un conseil pour transmettre son message. Le problème décrit ici porte sur la confiance, pas sur la forme du message.`] } },
      ],
      formules: [
        { titre: 'La crédibilité', quand: r`Le fait d'être convaincant. Pierre angulaire (fondement) de la persuasion. Personne crédible : réputée fiable, honnête et cohérente, dans ses propos comme dans ses actes.`, mots: 'crédibilité pierre angulaire fondement fiable honnête cohérente' },
        { titre: 'Crédibilité = expérience + confiance', quand: r`Faire valoir son expérience et gagner la confiance des autres. La prof écrit « confiance + expertise » : même formule.`, mots: 'formule crédibilité expérience expertise confiance équation' },
        { titre: 'Faire valoir votre expérience', quand: r`Documentez vos idées ; acquérez une expérience directe ; faites connaître vos qualifications ; mettez en avant vos réussites. Sans arrogance ni vantardise.`, mots: 'expérience documenter qualifications réussites arrogance vantardise' },
        { titre: 'Les éléments clés de la confiance', quand: r`Authenticité (être perçu comme sincère), logique (jugement et compétences inspirent confiance), empathie (se soucier des autres et de leur réussite).`, mots: 'confiance authenticité logique empathie triangle' },
        { titre: 'Pour être plus authentique', quand: r`Partager ses points de vue et expériences uniques ; dire ce que l'on doit dire plutôt que ce que l'on croit attendu ; demander l'avis de ceux qui pensent autrement et les écouter vraiment.`, mots: 'authentique authenticité point de vue écouter' },
      ],
      cartes: [
        { recto: r`La formule de la crédibilité selon le module ?`, verso: r`Crédibilité = expérience + confiance.` },
        { recto: r`Qu'est-ce qu'une personne crédible ?`, verso: r`Une personne réputée fiable, honnête et cohérente, dans ses propos comme dans ses actes.` },
        { recto: r`Les quatre conseils pour faire valoir son expérience ?`, verso: r`Documentez vos idées, acquérez une expérience directe, faites connaître vos qualifications, mettez en avant vos réussites.` },
        { recto: r`Les trois éléments clés de la confiance ?`, verso: r`L'authenticité (sincère), la logique (jugement et compétences), l'empathie (se soucier des autres et de leur réussite).` },
        { recto: r`À quels signes voit-on que quelqu'un a de l'expérience ?`, verso: r`Il est manifestement bien informé sur ses domaines de compétences, il fait preuve de discernement, il a connu de nombreuses réussites.` },
        { recto: r`Comment parler de ses réussites ?`, verso: r`En citant les commentaires positifs reçus, mais sans arrogance ni vantardise.` },
      ],
    },
    /* ---------------------------------------------------------------- Leçon 2, seconde moitié */
    {
      id: 'gravite', nom: 'Gravité et communication crédible',
      etapes: [
        { titre: r`Développer votre gravité (votre autorité, votre portée)`,
          texte: r`<p class="idee">Tu connais sûrement des personnes dont les paroles et les actes pèsent plus que ceux des autres. Cette qualité s'appelle la gravité.</p>
            <div class="regle">Quand tu fais preuve de <b>gravité</b>, tu es <b>pris au sérieux</b> et tes contributions sont <b>jugées importantes</b>.</div>
            <p>Le résumé de la leçon ajoute qu'elle aide à gagner la confiance et le respect des autres.</p>
            <div class="piege"><b>Piège.</b> Croire qu'on l'a ou qu'on ne l'a pas. Pour le module, la gravité n'est <b>pas un trait de personnalité</b> : c'est une qualité qui <b>se développe</b>. Elle ne prend pas non plus la même forme chez tout le monde : elle varie d'une personne à l'autre.</div>` },
        { titre: r`Trois façons de développer sa gravité`,
          texte: r`<p>Le module donne trois moyens. Clique sur chacun pour voir ce qu'il veut dire.</p>
            <p class="note">La vidéo « Passez au niveau supérieur au travail : développez votre gravité » (Rebecca Newton, CoachAdviser) n'est pas transcrite. Le module dit seulement qu'elle traite des idées fausses sur la gravité et de la façon de la développer en restant fidèle à soi-même.</p>`,
          visuel: { type: 'schema', forme: 'etapes', titre: 'Développer votre gravité', items: [
            { nom: 'Soyez ouvert au feedback', detail: r`Demander, par exemple, ce que tu pourrais faire autrement pour que la relation de travail soit plus efficace, ou pour présenter tes résultats plus clairement.` },
            { nom: 'Menez des conversations intéressantes', detail: r`Montrer une vraie curiosité pour les autres : t'intéresser à leur actualité, à ce qui les inspire, à ce qui leur pose problème.` },
            { nom: r`Faites preuve d'intégrité`, detail: r`Oser t'exprimer et donner ton point de vue, surtout s'il diffère de celui des autres. Tu te démarques, mais avec authenticité.` },
          ] } },
        { titre: r`Communiquez efficacement`,
          texte: r`<p class="idee">Reste à faire passer ton message de façon convaincante : bien communiquer mène loin.</p>
            <p>Le module donne quatre conseils pour rallier les autres à ton point de vue.</p>
            <p class="note">Rapprochement avec le cours de vente (hors module) : dire en quelques mots ce que l'idée apporte à l'autre, c'est déjà parler bénéfice, comme dans la méthode CAB.</p>`,
          visuel: { type: 'schema', forme: 'etapes', titre: 'Quatre conseils pour un message crédible', items: [
            { nom: 'Soyez concis', detail: r`Un message clair et précis. Exemple : dire en quelques mots ce que ton idée apportera à la personne que tu veux persuader.` },
            { nom: r`Utilisez un langage qui favorise l'intégration`, detail: r`Montrer que tu collabores : parler de ce que « nous » avons atteint ensemble, plutôt que de ce que « j'ai » fait pour l'équipe. Le résumé de la leçon parle d'un langage « qui inclut tout le monde ».` },
            { nom: r`Faites preuve d'humilité`, detail: r`Être transparent et vulnérable : parler de tes erreurs, des leçons que tu en as tirées, des fois où tu n'avais pas toutes les réponses.` },
            { nom: 'Faites preuve de cohérence', detail: r`Tes actes correspondent à tes paroles : tu fais ce que tu as dit que tu ferais, et tu ne changes pas sans cesse de discours.` },
          ] } },
        { titre: r`Montre que toi aussi, tu te laisses persuader`,
          texte: r`<p class="idee">Autre façon d'amener les autres à soutenir ton message : leur montrer que tu es, toi aussi, <b>sensible à la persuasion et à l'influence</b>.</p>
            <p>Le module demande de mettre un point d'honneur à trois choses (schéma).</p>
            <p class="note">Rapprochement avec le cours de vente (hors module) : c'est l'écoute active de la découverte. Et ne pas répondre « Mais… » rejoint la première étape du traitement des objections : accepter l'objection avant d'y répondre.</p>`,
          visuel: { type: 'schema', forme: 'etapes', titre: r`Mettez un point d'honneur à…`, items: [
            { nom: 'Écouter plus que vous ne parlez', detail: r`Et accorder toute ton attention aux personnes quand elles parlent.` },
            { nom: r`Poser des questions d'éclaircissement`, detail: r`Demander à l'autre ce qu'il pense de l'approche, ou de quelle autre manière on pourrait procéder.` },
            { nom: 'Ne pas répondre avec des « Mais… »', detail: r`Un « Mais… » contredit ce que l'autre vient de dire.` },
          ] } },
        { titre: r`Trois listes à ne pas mélanger`,
          texte: r`<p>La leçon 2 aligne trois listes proches. Au QCM, les mauvaises réponses viennent souvent de la liste voisine.</p>
            <div class="piege"><b>Piège.</b> <b>Intégrité</b> (gravité) : oser donner son point de vue. <b>Cohérence</b> (communication) : faire ce qu'on a dit. <b>Authenticité</b> (confiance) : être perçu comme sincère. Trois mots voisins, trois listes différentes.</div>
            <p class="note">Le regroupement en trois colonnes est un outil de révision. Les listes elles-mêmes viennent du module.</p>`,
          visuel: { type: 'schema', forme: 'colonnes', titre: 'Leçon 2 : qui va avec quoi', items: [
            { nom: 'Éléments clés de la confiance', points: ['Authenticité', 'Logique', 'Empathie'] },
            { nom: 'Développer sa gravité', points: ['Soyez ouvert au feedback', 'Menez des conversations intéressantes', r`Faites preuve d'intégrité`] },
            { nom: 'Communiquez efficacement', points: ['Soyez concis', r`Utilisez un langage qui favorise l'intégration`, r`Faites preuve d'humilité`, 'Faites preuve de cohérence'] },
          ] } },
        { titre: 'À toi',
          question: { enonce: r`En réunion, tu racontes une erreur que tu as commise sur un projet et ce que tu en as appris. Quel conseil de communication appliques-tu ?`,
            choix: [r`Faites preuve d'humilité`, r`Faites preuve de cohérence`, r`Faites preuve d'intégrité`], bonne: 0,
            pourquoi: [r`L'humilité, c'est être transparent et vulnérable : parler de ses erreurs et des leçons qu'on en a tirées.`,
              r`La cohérence, c'est faire ce qu'on a dit qu'on ferait : des actes qui correspondent aux paroles.`,
              r`L'intégrité est un moyen de développer sa gravité : oser donner son point de vue, surtout s'il diffère. Ce n'est pas un des quatre conseils de communication.`] } },
      ],
      formules: [
        { titre: 'La gravité (autorité, portée)', quand: r`Qualité qui fait que l'on est pris au sérieux et que ses contributions sont jugées importantes. Ce n'est pas un trait de personnalité : elle se développe.`, mots: 'gravité autorité portée pris au sérieux contributions' },
        { titre: 'Développer sa gravité', quand: r`Soyez ouvert au feedback ; menez des conversations intéressantes ; faites preuve d'intégrité.`, mots: 'gravité feedback conversations intégrité' },
        { titre: 'Communiquez efficacement', quand: r`Soyez concis ; utilisez un langage qui favorise l'intégration (« nous ») ; faites preuve d'humilité ; faites preuve de cohérence.`, mots: 'communiquer concis intégration humilité cohérence' },
        { titre: 'Se montrer sensible à la persuasion', quand: r`Écouter plus que l'on ne parle ; poser des questions d'éclaircissement ; ne pas répondre aux idées des autres avec des « Mais… ».`, mots: 'écouter questions éclaircissement mais sensible influence' },
      ],
      cartes: [
        { recto: r`Qu'est-ce que la gravité ?`, verso: r`La qualité qui fait que l'on est pris au sérieux et que ses contributions sont jugées importantes. Elle se développe : ce n'est pas un trait de personnalité.` },
        { recto: r`Les trois façons de développer sa gravité ?`, verso: r`Soyez ouvert au feedback, menez des conversations intéressantes, faites preuve d'intégrité.` },
        { recto: r`Les quatre conseils pour communiquer efficacement ?`, verso: r`Soyez concis, utilisez un langage qui favorise l'intégration, faites preuve d'humilité, faites preuve de cohérence.` },
        { recto: r`Comment montrer que l'on est soi-même sensible à la persuasion ?`, verso: r`Écouter plus que l'on ne parle, poser des questions d'éclaircissement, ne pas répondre avec des « Mais… ».` },
        { recto: r`Intégrité, cohérence : la différence ?`, verso: r`Intégrité (gravité) : oser s'exprimer et partager son point de vue, surtout s'il diffère. Cohérence (communication) : des actes qui correspondent aux paroles.` },
      ],
    },
    /* ---------------------------------------------------------------- Leçon 3 */
    {
      id: 'preparer', nom: 'Se préparer à défendre sa cause',
      etapes: [
        { titre: r`Identifiez les avantages uniques de votre idée`,
          texte: r`<p class="idee">Tu as une idée géniale, tu fonces chez ton chef, et il ne te suit pas. Tu n'étais pas préparé. Les personnes les plus persuasives, elles, se préparent.</p>
            <p>Commence par réfléchir aux <b>avantages uniques</b> que tu veux mettre en avant. Le module propose trois questions (schéma).</p>
            <div class="regle">Explique <b>le problème que tu résous</b>, au lieu de partager seulement une solution. Et montre le <b>coût de l'attente</b>.</div>
            <p class="note">Leçon 3 du module, « Préparez-vous à défendre votre cause ». Rapprochement avec le cours de vente (hors module) : anticiper les objections dès la préparation, c'est préparer l'étape du traitement des objections.</p>`,
          visuel: { type: 'schema', forme: 'etapes', titre: 'Trois questions à se poser', items: [
            { nom: 'Quel problème cette proposition résout-elle ?', detail: r`Le problème donne le contexte : tes soutiens possibles comprennent pourquoi ton idée est pertinente.` },
            { nom: r`Pourquoi est-il important d'agir maintenant ?`, detail: r`Montrer un problème ne suffit pas toujours. Il faut aussi identifier le coût de l'attente. Exemple : tarder à adopter une technologie que les concurrents ont déjà, c'est risquer de perdre des parts de marché.` },
            { nom: 'Quelles sont les objections possibles ?', detail: r`En les anticipant, tu es prêt à y faire face.` },
          ] } },
        { titre: r`Déterminez les personnes à persuader`,
          texte: r`<p class="idee">Avant de présenter une idée, sache exactement <b>qui</b> tu dois persuader. Puis construis ton argumentaire en gardant en tête les intérêts de l'autre.</p>
            <p>Il y a souvent plusieurs personnes à convaincre. Le module en distingue trois types. Toutes peuvent soutenir ton idée.</p>
            <p class="note">Rapprochement avec le cours de vente (hors module) : c'est la logique du centre d'achat (décideurs, conseiller, utilisateur…), où le commercial doit déterminer le rôle de chaque membre.</p>`,
          visuel: { type: 'schema', forme: 'colonnes', titre: 'Trois types de personnes à persuader', items: [
            { nom: 'Les décideurs', points: [r`Ils ont le pouvoir d'appuyer ou de rejeter ton idée`, r`Exemple : le chef qui valide le financement`] },
            { nom: 'Les parties prenantes clés', points: [r`Directement concernées si ta proposition est acceptée`, r`Exemple : l'équipe qui exécute le process modifié et devra apprendre la nouvelle approche`] },
            { nom: 'Les personnes influentes', points: [r`Elles influencent les décideurs et les parties prenantes clés par leurs conseils et leurs informations`, r`Exemple : un collègue que ton chef consulte souvent`] },
          ] } },
        { titre: r`Découvrez ce qui compte pour vos parties prenantes`,
          texte: r`<p class="idee">Une fois que tu sais de qui tu as besoin, cherche ce qui compte le plus pour cette personne. Tu sauras <b>quoi dire</b> et <b>comment le dire</b>.</p>
            <p>Pour chaque personne à persuader, le module pose deux questions, puis explique comment trouver ses priorités.</p>
            <p class="note">Rapprochement avec le cours de vente (hors module) : c'est la découverte des besoins. On questionne et on écoute avant de proposer.</p>`,
          visuel: { type: 'schema', forme: 'colonnes', titre: 'Pour chaque personne à persuader', items: [
            { nom: r`Qu'attendez-vous d'elle ?`, points: [r`Par exemple des ressources pour mettre l'idée en œuvre`, 'Un financement', 'Un nouvel équipement'] },
            { nom: 'Quelles sont ses principales priorités ?', points: ['Réduire les coûts ?', 'Conserver les talents ?', 'Rendre un process plus efficace ?'] },
            { nom: 'Comment le savoir', points: [r`Discuter de ce qu'elle veut accomplir et de ce qui l'en empêche`, r`Écouter ce qui l'enthousiasme ou la préoccupe le plus`] },
          ] } },
        { titre: r`Une solution « gagnant-gagnant »`,
          texte: r`<div class="regle">Présente ta proposition comme une solution <b>« gagnant-gagnant »</b> : profitable <b>pour eux comme pour toi</b>.</div>
            <p>Trois conseils du module :</p>
            <ul><li>avoir une réponse prête à la question que l'autre se pose : <b>« Qu'est-ce que j'y gagne ? »</b> ;</li><li>dire <b>« nous » au lieu de « je »</b> : on voit que la réussite de l'équipe passe en premier pour toi ;</li><li>montrer en quoi ton idée sert <b>les valeurs et l'objectif</b> de l'entreprise.</li></ul>
            <p><b>Exemple du module.</b> Sayeeda gère une équipe en centre d'appels. Les plaintes des clients et le roulement du personnel augmentent. Avant de demander à son chef de financer un programme de formation, elle met ses priorités en face des avantages de sa proposition (schéma).</p>
            <p><b>Et face à un groupe ?</b> La tactique change un peu. Pour persuader une équipe, il faut parvenir à un <b>consensus</b> : examiner les préoccupations de chacun et faire participer tous les membres pour trouver un terrain d'entente.</p>
            <p class="note">Rapprochement avec le cours de vente (hors module) : « Qu'est-ce que j'y gagne ? » est la question du bénéfice dans la méthode CAB. La vidéo « Trois étapes pour plaider votre cause » (Ranjay Gulati, Harvard Business School) n'est pas transcrite.</p>`,
          visuel: { type: 'schema', forme: 'colonnes', titre: 'Sayeeda prépare son gagnant-gagnant', items: [
            { nom: 'Les principales priorités de son chef', points: ['Accroître la fidélité du client', 'Augmenter la rentabilité', 'Améliorer la rétention du personnel'] },
            { nom: 'Les avantages de sa proposition', points: ['Le personnel sera plus motivé et le roulement baissera', r`L'équipe répondra mieux aux besoins des clients`, 'La fidélité des clients montera, ce qui stimulera la rentabilité'] },
          ] } },
        { titre: r`Mettez-vous à la place de votre public`,
          texte: r`<p class="idee">Chacun communique et traite l'information différemment. Ce qui marche pour une personne peut échouer avec une autre.</p>
            <p>Certaines personnes sont plus influencées par <b>les faits et les données</b>, d'autres par <b>les histoires</b> qui créent un lien émotif, d'autres par <b>les deux</b>.</p>
            <div class="regle">Une présentation réussie comprend <b>à la fois des faits et des émotions</b>. L'équilibre entre les deux varie selon les besoins et le style de l'auditoire.</div>
            <p>Pour comprendre comment ton public assimile l'information, le module donne trois moyens (schéma). Si tu connais mal la personne, cherche des occasions de mieux la connaître, ou demande conseil à ceux qui la connaissent.</p>
            <p>L'exercice du module fait chercher cinq indices chez la personne : cite-t-elle des faits et des données ? S'appuie-t-elle sur des anecdotes pour décider ? Est-elle impressionnée par les références et les avis d'experts ? Raconte-t-elle des histoires personnelles ? Reste-t-elle calme et posée ?</p>
            <p class="note">Rapprochement avec le cours de vente (hors module) : les questions ouvertes sont l'outil de la découverte, et la prof range « les modes de communication » sous « Comprendre votre public ».</p>`,
          visuel: { type: 'schema', forme: 'etapes', titre: 'Comprendre comment ton public traite l\'information', items: [
            { nom: 'Établissez une relation', detail: r`La meilleure façon : une relation authentique et continue. Avec le temps, tu reconnais ses façons de communiquer et ses préférences.` },
            { nom: 'Soyez attentif à la manière de communiquer', detail: r`Observer comment la personne parle et écrit. Dans ses présentations, penche-t-elle vers les chiffres et les données, ou vers les histoires et les émotions ?` },
            { nom: 'Posez des questions ouvertes', detail: r`Lui demander directement ses préférences : comment elle aime recevoir l'information, quels types de communication elle trouve efficaces.` },
          ] } },
        { titre: r`Adaptez votre message`,
          texte: r`<p class="idee">Tu sais qui convaincre, ce qui compte pour eux et comment ils aiment recevoir l'information. Il reste à personnaliser ton message pour chacun.</p>
            <p>Le module propose quatre façons de faire, selon le public (schéma).</p>
            <div class="piege"><b>Piège.</b> Trop préparer et réciter. Le module cite Laura Huang (université Northeastern) : cherche un <b>équilibre entre la préparation et la réactivité</b> le jour de la rencontre. Inutile de toujours suivre ton script à la lettre : c'est parfois l'improvisation qui convainc le plus.</div>
            <p class="note">La vidéo « Ne préparez pas trop votre discours » n'est pas transcrite dans le PDF : seule sa présentation l'est. La préparation reste, pour le module, un investissement qui en vaut la peine.</p>`,
          visuel: { type: 'schema', forme: 'etapes', titre: 'Quatre façons de personnaliser le message', items: [
            { nom: r`Mettre l'accent sur les faits et les données`, detail: r`Si la personne réagit surtout à la logique et à l'analyse : des preuves, comme des analyses de coûts détaillées et des projections financières.` },
            { nom: 'Raconter une histoire convaincante', detail: r`Si elle est sensible aux émotions. Exemple : l'histoire d'un vendeur en difficulté qui adopte la nouvelle stratégie de vente et finit par battre des records.` },
            { nom: 'Démontrer votre expertise', detail: r`Si ton public valorise l'expérience et l'expertise : mets en avant tes connaissances, par exemple une réussite sur un projet similaire.` },
            { nom: r`Reconnaître que vous n'avez pas toutes les réponses`, detail: r`Si elle réagit mieux à une approche collaborative : vulnérabilité et humilité. Demande-lui du feedback et écoute ses commentaires.` },
          ] } },
        { titre: 'À toi',
          question: { enonce: r`Tu proposes de changer un process opérationnel. Ceux qui l'exécutent au quotidien devront apprendre la nouvelle méthode. Pour le module, ils sont :`,
            choix: ['des parties prenantes clés', 'des décideurs', 'des personnes influentes'], bonne: 0,
            pourquoi: [r`Les parties prenantes clés sont celles qui seront directement concernées si la proposition est acceptée.`,
              r`Les décideurs ont le pouvoir d'appuyer ou de rejeter l'idée, comme le chef qui valide le financement.`,
              r`Les personnes influentes conseillent et informent les décideurs et les parties prenantes clés, sans être forcément concernées elles-mêmes.`] } },
      ],
      formules: [
        { titre: 'Les avantages uniques de votre idée', quand: r`Trois questions : quel problème la proposition résout ; pourquoi il est important d'agir maintenant (coût de l'attente) ; quelles objections sont possibles.`, mots: 'avantages uniques problème agir maintenant coût attente objections' },
        { titre: 'Les personnes à persuader', quand: r`Les décideurs (pouvoir d'appuyer ou de rejeter), les parties prenantes clés (directement concernées), les personnes influentes (conseillent et informent les deux autres).`, mots: 'décideurs parties prenantes clés personnes influentes public' },
        { titre: 'Solution gagnant-gagnant', quand: r`Profitable pour eux comme pour vous. Préparer la réponse à « Qu'est-ce que j'y gagne ? », dire « nous » au lieu de « je », relier l'idée aux valeurs et à l'objectif de l'entreprise.`, mots: 'gagnant-gagnant priorités nous je valeurs' },
        { titre: 'Persuader un groupe', quand: r`Parvenir à un consensus : examiner les préoccupations de chacun et faire participer tous les membres pour trouver un terrain d'entente.`, mots: 'groupe équipe consensus terrain entente' },
        { titre: 'Mettez-vous à la place de votre public', quand: r`Établissez une relation ; soyez attentif à la manière de communiquer ; posez des questions ouvertes. Une présentation réussie mêle faits et émotions.`, mots: 'public relation manière communiquer questions ouvertes faits émotions' },
        { titre: 'Adaptez votre message', quand: r`Mettre l'accent sur les faits et les données ; raconter une histoire convaincante ; démontrer votre expertise ; reconnaître que vous n'avez pas toutes les réponses. Équilibre entre préparation et réactivité.`, mots: 'adapter message faits histoire expertise humilité préparation réactivité' },
      ],
      cartes: [
        { recto: r`Les trois questions pour identifier les avantages uniques d'une idée ?`, verso: r`Quel problème la proposition résout, pourquoi il est important d'agir maintenant, quelles objections sont possibles.` },
        { recto: r`Les trois types de personnes à persuader ?`, verso: r`Les décideurs, les parties prenantes clés, les personnes influentes.` },
        { recto: r`Les deux questions à se poser pour chaque personne à persuader ?`, verso: r`Qu'attendez-vous d'elle ? Quelles sont ses principales priorités ?` },
        { recto: r`Les trois conseils pour un message gagnant-gagnant ?`, verso: r`Dire « nous » au lieu de « je », avoir une réponse prête à « Qu'est-ce que j'y gagne ? », relier l'idée aux valeurs et à l'objectif de l'entreprise.` },
        { recto: r`Comment persuader un groupe plutôt qu'une personne ?`, verso: r`En parvenant à un consensus : on examine les préoccupations de chacun et on fait participer tous les membres pour trouver un terrain d'entente.` },
        { recto: r`Les quatre façons d'adapter son message ?`, verso: r`Mettre l'accent sur les faits et les données, raconter une histoire convaincante, démontrer votre expertise, reconnaître que vous n'avez pas toutes les réponses.` },
      ],
    },
    /* ---------------------------------------------------------------- Leçon 4, première moitié */
    {
      id: 'esprits', nom: 'Gagner les cœurs et les esprits',
      etapes: [
        { titre: r`Gagnez les cœurs et les esprits`,
          texte: r`<p class="idee">Quelqu'un défend une idée. Ses arguments te convainquent, et l'histoire qu'il raconte te touche. Il a utilisé les deux leviers à la fois.</p>
            <div class="regle">Principe clé de la persuasion : dans la plupart des situations, il faut gagner <b>les cœurs et les esprits</b>, c'est-à-dire faire appel à <b>la logique et aux émotions</b> de ton public.</div>
            <p class="note">Leçon 4 du module, « Persuadez avec logique et émotion ». Rapprochement avec le cours de vente (hors module) : la prof reprend ces deux expressions dans son tableau. Elle range le questionnement et la présentation sous « gagner les esprits », l'écoute active, l'empathie et l'argumentaire sous « gagner les cœurs ».</p>`,
          visuel: { type: 'schema', forme: 'colonnes', titre: 'Deux stratégies', items: [
            { nom: 'Faites appel à la logique', points: ['Pour gagner les esprits', 'La logique, les données et les preuves', 'Elles soutiennent ta cause'] },
            { nom: 'Faites appel aux émotions', points: ['Pour gagner les cœurs', 'Des histoires et des images percutantes', 'Elles créent un lien avec les autres'] },
          ] } },
        { titre: r`Par laquelle commencer ?`,
          texte: r`<p class="idee">Savoir gagner les cœurs et les esprits ne suffit pas : il faut décider par quelle stratégie <b>commencer</b> avec chaque personne.</p>
            <p>Premier critère : ce que tu sais de ton public et ce qui le touchera le plus. Si tu l'ignores, pense à ce que tu veux accomplir : <b>la situation</b> peut t'indiquer la tactique.</p>
            <p class="note">Repère pour ne pas confondre (hors module) : <b>renverser</b> une décision appelle la logique, <b>soutenir</b> une décision existante appelle l'émotion. Les problèmes <b>techniques</b> appellent la logique, les <b>conflits</b> entre personnes appellent l'émotion.</p>`,
          visuel: { type: 'schema', forme: 'colonnes', titre: 'La situation indique la tactique', items: [
            { nom: 'Utilisez la logique lorsque vous…', points: ['espérez renverser une décision', r`insistez sur un choix plutôt qu'un autre`, 'aidez une équipe débordée à prendre une décision', 'résolvez des problèmes techniques'] },
            { nom: r`Utilisez l'émotion lorsque vous…`, points: [r`essayez de susciter de l'enthousiasme pour une nouvelle idée`, 'fixez des normes plus élevées en matière de performances professionnelles', r`résolvez les conflits entre les membres de l'équipe`, 'apportez votre soutien à une décision existante'] },
          ] } },
        { titre: r`Toujours renforcer avec l'autre tactique`,
          texte: r`<div class="regle">Quelle que soit la stratégie de départ, il faut <b>renforcer ton argumentation avec l'autre tactique</b>.</div>
            <p><b>Exemple du module.</b> Tu défends le lancement d'un nouveau produit devant un décideur qui s'appuie sur des faits. Tu ouvres avec des données : tendances du marché, besoins des clients. Puis tu ajoutes une histoire qui montre ce que le produit apporterait au client.</p>
            <div class="piege"><b>Piège.</b> Croire qu'il faut choisir entre logique et émotion. On choisit seulement par laquelle <b>commencer</b>. Le résumé de la leçon donne trois critères pour ce choix : ton public, tes objectifs et la situation.</div>` },
        { titre: r`Renforcez votre argumentaire avec des preuves`,
          texte: r`<p class="idee">Le meilleur moyen de gagner les esprits : une <b>approche factuelle</b>, centrée sur les données et l'analyse.</p>
            <p>Le module donne un ordre. Clique sur chaque étape.</p>
            <p class="note">Rapprochement avec le cours de vente (hors module) : finir par les avantages de la proposition rappelle la méthode CAB, où l'argument va jusqu'à ce que le client y gagne.</p>`,
          visuel: { type: 'schema', forme: 'etapes', titre: 'Gagner les esprits, dans l\'ordre', items: [
            { nom: 'Énoncer clairement sa position', detail: r`On commence par dire ce qu'on défend.` },
            { nom: r`Présenter des preuves à l'appui`, detail: r`Trois types de preuves : des témoignages, des études, des données.` },
            { nom: 'Mettre en évidence les avantages de la proposition', detail: r`Exemple : un nouvel outil logiciel fait gagner du temps et augmente le rendement en automatisant des tâches fastidieuses. Dire aussi pourquoi accepter cette idée plutôt qu'une autre.` },
          ] } },
        { titre: r`Trois types de preuves`,
          texte: r`<p>Le module présente trois cartes. La liste de contrôle de la fin de leçon y ajoute les <b>avis d'experts</b>.</p>
            <p><b>Exemple du module.</b> Ayame veut améliorer le tutoriel de sa plateforme de mobilier en ligne. Son chef hésite à investir. Elle sait qu'il faut prouver une économie, donc elle chiffre : les coûts du service clientèle montent de 12 % par trimestre, un rapport de l'équipe d'analyse des données appuie sa solution, et son projet coûte 25 % de moins que les autres, en deux mois au lieu de quatre.</p>
            <div class="piege"><b>Piège.</b> Confondre <b>données</b> et <b>études</b>. Les données sont des statistiques. Les études sont des travaux que l'on cite : enquêtes, sondages, études de cas…</div>`,
          visuel: { type: 'schema', forme: 'colonnes', titre: 'Différents types de preuves', items: [
            { nom: 'Des témoignages', points: [r`Ceux de personnes expérimentées qui soutiennent ta proposition`, 'Ils établissent de la crédibilité', 'Exemple : les commentaires élogieux de clients sur un produit'] },
            { nom: 'Des études', points: ['Analyses documentaires', 'Enquêtes, sondages', 'Études de cas', 'Recherches historiques, études expérimentales'] },
            { nom: 'Des données', points: ['Des statistiques qui soutiennent clairement ton argumentation', 'Exemple : un changement qui réduirait le taux de défauts de 38 %'] },
          ] } },
        { titre: 'À toi',
          question: { enonce: r`Deux membres de ton équipe sont en conflit et tu veux les amener à retravailler ensemble. D'après le module, par quoi commencer ?`,
            choix: [r`Par l'émotion`, 'Par la logique', r`Par un témoignage d'expert`], bonne: 0,
            pourquoi: [r`Résoudre les conflits entre les membres de l'équipe fait partie des situations où le module conseille d'utiliser l'émotion. Tu renforceras ensuite avec la logique.`,
              r`La logique est conseillée pour renverser une décision, insister sur un choix, aider une équipe débordée à décider ou résoudre des problèmes techniques.`,
              r`Le témoignage est un type de preuve, donc un outil de la logique. Ce n'est pas le point de départ conseillé pour un conflit entre personnes.`] } },
      ],
      formules: [
        { titre: 'Gagnez les cœurs et les esprits', quand: r`Dans la plupart des situations, faire appel à la logique (données, preuves : les esprits) et aux émotions (histoires, images percutantes : les cœurs).`, mots: 'cœurs esprits logique émotions principe' },
        { titre: 'Utilisez la logique pour…', quand: r`renverser une décision ; insister sur un choix plutôt qu'un autre ; aider une équipe débordée à prendre une décision ; résoudre des problèmes techniques.`, mots: 'logique renverser décision choix équipe débordée techniques' },
        { titre: r`Utilisez l'émotion pour…`, quand: r`susciter de l'enthousiasme pour une nouvelle idée ; fixer des normes plus élevées de performances ; résoudre les conflits entre les membres de l'équipe ; soutenir une décision existante.`, mots: 'émotion enthousiasme normes conflits soutien décision existante' },
        { titre: r`Renforcer avec l'autre tactique`, quand: r`Quelle que soit la stratégie employée au départ, on renforce son argumentation avec l'autre. Le choix du départ dépend du public, des objectifs et de la situation.`, mots: 'renforcer autre tactique départ public objectifs situation' },
        { titre: 'Gagner les esprits', quand: r`Approche factuelle (données et analyse) : énoncer clairement sa position, présenter des preuves (témoignages, études, données), puis mettre en évidence les avantages de la proposition.`, mots: 'preuves témoignages études données position avantages factuelle' },
      ],
      cartes: [
        { recto: r`Que veut dire « gagner les cœurs et les esprits » ?`, verso: r`Faire appel à la fois aux émotions (les cœurs) et à la logique (les esprits) de son public.` },
        { recto: r`Dans quelles situations utiliser la logique ?`, verso: r`Renverser une décision, insister sur un choix plutôt qu'un autre, aider une équipe débordée à prendre une décision, résoudre des problèmes techniques.` },
        { recto: r`Dans quelles situations utiliser l'émotion ?`, verso: r`Susciter de l'enthousiasme pour une nouvelle idée, fixer des normes plus élevées de performances, résoudre les conflits entre les membres de l'équipe, soutenir une décision existante.` },
        { recto: r`Les trois types de preuves ?`, verso: r`Des témoignages, des études, des données (statistiques).` },
        { recto: r`Comment gagner les esprits, dans l'ordre ?`, verso: r`Énoncer clairement sa position, présenter des preuves à l'appui, puis mettre en évidence les avantages de sa proposition.` },
      ],
    },
    /* ---------------------------------------------------------------- Leçon 4, seconde moitié */
    {
      id: 'histoires', nom: 'Histoires, langage et liste de contrôle',
      etapes: [
        { titre: r`Racontez des histoires pour établir un lien avec votre public`,
          texte: r`<div class="regle">Pour <b>gagner les cœurs</b>, le <b>storytelling</b> est un outil puissant.</div>
            <p>Les bonnes histoires t'aident à :</p>
            <ul><li><b>retenir l'attention</b> de ton public ;</li><li><b>simplifier des idées complexes</b> ;</li><li><b>gagner la confiance</b> de ton interlocuteur.</li></ul>
            <p class="note">La vidéo « Le pouvoir persuasif du storytelling » (Jonathan Allen, Leadership Brainery) n'est pas transcrite. Sa présentation dit que, après le rejet d'une demande de mécénat, des histoires captivantes ont transformé un non en oui.</p>` },
        { titre: r`Créez une histoire qui accroche votre public`,
          texte: r`<p class="idee">Une bonne histoire rend ton argumentaire <b>pertinent, facile à mémoriser et attrayant</b>.</p>
            <p>Le module donne quatre conseils (schéma).</p>
            <p class="note">Le résumé de la leçon ajoute un cinquième élément à cette liste : faire preuve d'humilité.</p>`,
          visuel: { type: 'schema', forme: 'etapes', titre: 'Une histoire qui accroche', items: [
            { nom: 'Placez votre public au centre', detail: r`Bâtir l'histoire autour de tes auditeurs : elle répond à leurs préoccupations, à leurs craintes ou à leurs espoirs.` },
            { nom: 'Fournissez du contexte', detail: r`Transmettre la logique qui sous-tend ta proposition.` },
            { nom: 'Partagez quelque chose de personnel', detail: r`Un exemple concret peut apporter une touche d'humour et clarifier ton point de vue.` },
            { nom: r`Incluez un appel à l'action clair`, detail: r`Dire ce que tes auditeurs doivent faire pour adopter ton idée.` },
          ] } },
        { titre: r`Utilisez un langage énergique`,
          texte: r`<p class="idee">Les mots que tu choisis changent la façon dont on perçoit ton idée. Avec les bons mots, ta proposition paraît logique <b>et</b> suscite des émotions.</p>
            <div class="regle">Choisis un langage <b>simple, mais évocateur</b>, que tes auditeurs comprennent et auquel ils peuvent s'identifier.</div>
            <p>Le module donne cinq conseils. Seul le premier est déplié dans le PDF.</p>
            <p class="note">Les volets « Trouvez des métaphores », « Humanisez les données », « Choisissez des verbes d'action positifs » et « Concentrez-vous sur votre mission » sont repliés : leur détail est à relire dans le module. L'exercice « Quelle est la déclaration la plus convaincante ? » compare une phrase longue, chargée d'adjectifs, et une phrase courte. Sa correction n'apparaît pas dans le PDF.</p>`,
          visuel: { type: 'schema', forme: 'etapes', titre: 'Cinq conseils de langage', items: [
            { nom: 'Utilisez un langage clair et simple', detail: r`Des phrases courtes, qui vont à l'essentiel. Laisse de côté les termes complexes ou techniques que ton public risque de ne pas comprendre.` },
            { nom: 'Trouvez des métaphores', detail: r`Volet replié dans le PDF : seul le titre est visible.` },
            { nom: 'Humanisez les données', detail: r`Volet replié dans le PDF : seul le titre est visible.` },
            { nom: r`Choisissez des verbes d'action positifs`, detail: r`Volet replié dans le PDF : seul le titre est visible. Le résumé de la leçon parle de verbes positifs et orientés vers l'action.` },
            { nom: 'Concentrez-vous sur votre mission', detail: r`Volet replié dans le PDF : seul le titre est visible.` },
          ] } },
        { titre: r`Votre liste de contrôle pour la persuasion`,
          texte: r`<p class="idee">Logique et émotion ne suffisent pas à elles seules : il reste à montrer que toi et tes idées méritez d'être soutenus.</p>
            <p>Le module donne sept étapes à suivre avant d'écrire ta prochaine présentation. Elles reprennent tout le module : c'est la liste la plus utile à connaître par cœur.</p>
            <p class="note">Rapprochement avec le cours de vente (hors module) : la dernière étape, « Assurez un suivi », rappelle la fin du processus de vente, la conclusion et le suivi.</p>`,
          visuel: { type: 'schema', forme: 'etapes', titre: 'Les sept étapes de la liste de contrôle', items: [
            { nom: 'Apprenez à connaître votre public', detail: r`Te renseigner sur les centres d'intérêt de tes partisans potentiels, pour adapter ton discours à leurs besoins.` },
            { nom: 'Établissez votre crédibilité', detail: r`Inspirer confiance et établir ton expertise : on doit voir en toi une source crédible.` },
            { nom: 'Mettez en évidence les avantages', detail: r`Rendre ton message gagnant-gagnant en soulignant les avantages de ton idée.` },
            { nom: 'Anticipez les objections', detail: r`Penser d'avance à ce qui pourrait préoccuper ton public, et y répondre de manière proactive, sans attendre qu'il le dise.` },
            { nom: 'Utilisez des données et des preuves', detail: r`Appuyer ce que tu affirmes : statistiques, études, témoignages, avis d'experts.` },
            { nom: 'Racontez des histoires', detail: r`Une anecdote ou un exemple bien choisi suscite des émotions, et ton message se retient mieux.` },
            { nom: 'Assurez un suivi', detail: r`Après ton exposé : répondre aux questions, donner des informations supplémentaires, dissiper les doutes.` },
          ] } },
        { titre: r`Se rapprocher de son public, et ne pas mélanger les listes`,
          texte: r`<p>La leçon se termine par une vidéo de Vincent (Vini) Onyemah, professeur au Babson College : « Vous voulez convaincre une personne ? Asseyez-vous à ses côtés. » L'idée annoncée : en te rapprochant de ton public, tu instaures la confiance. Au lieu d'affronter ceux qui résistent, cherche à établir des liens avec eux.</p>
            <p>Dernière phrase de la leçon : en écoutant comment les gens réagissent à tes idées, tu seras mieux armé pour surmonter leur résistance. C'est le sujet de la leçon 5.</p>
            <div class="piege"><b>Piège.</b> Trois listes se suivent dans cette leçon. « Placez votre public au centre » est un conseil de <b>storytelling</b>. « Humanisez les données » est un conseil de <b>langage</b>. « Anticipez les objections » est une étape de la <b>liste de contrôle</b>.</div>
            <p class="note">La vidéo n'est pas transcrite dans le PDF. Le regroupement en colonnes est un outil de révision, les listes viennent du module.</p>`,
          visuel: { type: 'schema', forme: 'colonnes', titre: 'Leçon 4 : qui va avec quoi', items: [
            { nom: 'Une histoire qui accroche', points: ['Placez votre public au centre', 'Fournissez du contexte', 'Partagez quelque chose de personnel', r`Incluez un appel à l'action clair`] },
            { nom: 'Un langage énergique', points: ['Utilisez un langage clair et simple', 'Trouvez des métaphores', 'Humanisez les données', r`Choisissez des verbes d'action positifs`, 'Concentrez-vous sur votre mission'] },
            { nom: 'Liste de contrôle', points: ['Apprenez à connaître votre public', 'Établissez votre crédibilité', 'Mettez en évidence les avantages', 'Anticipez les objections', 'Utilisez des données et des preuves', 'Racontez des histoires', 'Assurez un suivi'] },
          ] } },
        { titre: 'À toi',
          question: { enonce: r`Tu termines ton histoire en disant précisément à tes auditeurs ce qu'ils doivent faire pour adopter ton idée. Quel conseil du module appliques-tu ?`,
            choix: [r`Incluez un appel à l'action clair`, 'Assurez un suivi', 'Fournissez du contexte'], bonne: 0,
            pourquoi: [r`C'est le quatrième conseil pour créer une histoire qui accroche : définir ce que les auditeurs doivent faire pour adopter l'idée.`,
              r`« Assurez un suivi » est la dernière étape de la liste de contrôle : répondre aux questions et dissiper les doutes après l'exposé.`,
              r`Fournir du contexte, c'est transmettre la logique qui sous-tend la proposition, pas dire quoi faire.`] } },
      ],
      formules: [
        { titre: 'Le storytelling', quand: r`Outil puissant pour gagner les cœurs. Les bonnes histoires aident à retenir l'attention du public, à simplifier des idées complexes et à gagner la confiance de l'interlocuteur.`, mots: 'storytelling histoires cœurs attention simplifier confiance' },
        { titre: 'Créez une histoire qui accroche', quand: r`Placez votre public au centre ; fournissez du contexte ; partagez quelque chose de personnel ; incluez un appel à l'action clair.`, mots: 'histoire public centre contexte personnel appel action' },
        { titre: 'Utilisez un langage énergique', quand: r`Langage simple, mais évocateur. Utilisez un langage clair et simple ; trouvez des métaphores ; humanisez les données ; choisissez des verbes d'action positifs ; concentrez-vous sur votre mission.`, mots: 'langage énergique simple évocateur métaphores humaniser données verbes action mission' },
        { titre: 'Votre liste de contrôle pour la persuasion', quand: r`Apprenez à connaître votre public ; établissez votre crédibilité ; mettez en évidence les avantages ; anticipez les objections ; utilisez des données et des preuves ; racontez des histoires ; assurez un suivi.`, mots: 'liste contrôle checklist public crédibilité avantages objections preuves histoires suivi' },
      ],
      cartes: [
        { recto: r`À quoi sert le storytelling ?`, verso: r`À gagner les cœurs. Les bonnes histoires retiennent l'attention, simplifient des idées complexes et font gagner la confiance de l'interlocuteur.` },
        { recto: r`Les quatre conseils pour créer une histoire qui accroche ?`, verso: r`Placez votre public au centre, fournissez du contexte, partagez quelque chose de personnel, incluez un appel à l'action clair.` },
        { recto: r`Les cinq conseils pour un langage énergique ?`, verso: r`Utilisez un langage clair et simple, trouvez des métaphores, humanisez les données, choisissez des verbes d'action positifs, concentrez-vous sur votre mission.` },
        { recto: r`Les sept étapes de la liste de contrôle pour la persuasion ?`, verso: r`Apprenez à connaître votre public, établissez votre crédibilité, mettez en évidence les avantages, anticipez les objections, utilisez des données et des preuves, racontez des histoires, assurez un suivi.` },
        { recto: r`Que veut dire « Assurez un suivi » dans la liste de contrôle ?`, verso: r`Après avoir exposé son point de vue : répondre aux questions, fournir des informations supplémentaires, dissiper les doutes.` },
      ],
    },
    /* ---------------------------------------------------------------- Leçon 5, première moitié */
    {
      id: 'causes', nom: 'Comprendre la résistance',
      etapes: [
        { titre: r`Pourquoi les nouvelles idées suscitent-elles de la résistance ?`,
          texte: r`<p class="idee">Tu es crédible. Ta proposition profite aux deux équipes. Tu as apporté des données. Et pourtant le manager d'en face dit non.</p>
            <p>Tu as rencontré de la <b>résistance</b>. Cela arrive à tout le monde : même bien préparé, on ne convainc pas toujours du premier coup. Ce qui compte, c'est ta réaction.</p>
            <div class="piege"><b>Piège.</b> Se contenter de <b>réaffirmer son point de vue</b>. Si tu fais cela, l'autre s'opposera probablement encore plus.</div>
            <div class="regle">La bonne démarche : <b>comprendre la cause de la résistance</b>, puis faire en sorte de la <b>surmonter</b>.</div>
            <p class="note">Leçon 5 du module, « Surmontez la résistance à vos idées ».</p>` },
        { titre: r`Quatre causes de résistance`,
          texte: r`<p>Le module cite quatre causes possibles d'opposition à une idée. Clique sur chacune.</p>
            <p class="note">Dans le résumé de la leçon, la quatrième cause est appelée « le manque de confiance ». Rapprochement avec le cours de vente (hors module) : c'est le même réflexe que face à une objection, où l'on cherche d'abord à cerner le vrai problème avant de répondre.</p>`,
          visuel: { type: 'schema', forme: 'etapes', titre: r`Pourquoi on s'oppose à une idée`, items: [
            { nom: 'La perte de contrôle', detail: r`La personne a l'impression que tu lui dictes ce qu'elle doit faire, ou que tu lui retires le contrôle.` },
            { nom: 'La peur du changement', detail: r`Elle juge ton idée risquée, ou craint de devoir faire autrement ou apprendre quelque chose de nouveau.` },
            { nom: 'Les objections logiques', detail: r`Elle conteste la validité de ta proposition : des données dont elle met en doute l'exactitude, un plan où elle voit des failles.` },
            { nom: 'La méfiance', detail: r`Elle te connaît mal ou a un grief personnel contre toi. Elle doute de ta crédibilité.` },
          ] } },
        { titre: r`Comprendre la cause : discuter et écouter`,
          texte: r`<p class="idee">Tu ne sais pas pourquoi quelqu'un s'oppose à ton projet ? Discute avec lui, écoute attentivement, encourage-le à expliquer ses préoccupations et ses objections.</p>
            <div class="regle">Mieux tu comprends le point de vue de l'autre, mieux tu peux <b>collaborer</b> avec lui, jusqu'à un <b>résultat mutuellement profitable</b>.</div>
            <p>Pour montrer un <b>intérêt sincère</b>, le module donne quatre gestes (schéma).</p>
            <p class="note">Rapprochement avec le cours de vente (hors module) : c'est l'écoute active, avec la reformulation et les questions de clarification. La prof résume d'ailleurs « surmonter la résistance » par trois mots : accepter, comprendre, communiquer.</p>`,
          visuel: { type: 'schema', forme: 'etapes', titre: 'Montrer un intérêt sincère', items: [
            { nom: 'Écoutez la personne', detail: r`Laisse-la parler. Concentre-toi sur ce qu'elle dit, pas sur ce que tu diras ensuite.` },
            { nom: 'Reconnaissez son point de vue', detail: r`Reformuler (« Ce que vous dites, c'est… ») montre que tu respectes et apprécies son opinion.` },
            { nom: 'Cherchez à comprendre', detail: r`Poser des questions réfléchies pour clarifier son point de vue (« Voulez-vous dire que… ? »).` },
            { nom: 'Envoyez des signaux non verbaux', detail: r`Si tu es à l'aise : hocher la tête de temps en temps, adopter une posture attentive.` },
          ] } },
        { titre: r`Questionner, puis assurer un plan de suivi`,
          texte: r`<p>Poser des questions t'en apprend plus sur les causes de la résistance. Le module en propose quatre : demander ce qui préoccupe le plus la personne dans l'idée, ce que tu peux clarifier, comment l'idée pourrait être améliorée, et si elle a d'autres solutions à proposer.</p>
            <p>Après ce premier échange, prévois un <b>plan de suivi</b>, pour que la discussion continue. Quand tu revois la personne, trois choses à faire (schéma).</p>
            <p class="note">La vidéo « Transformez un non en oui » (Laura Huang, université Northeastern) n'est pas transcrite : le module annonce seulement une méthode en deux étapes, qui fait d'une résistance un soutien.</p>`,
          visuel: { type: 'schema', forme: 'etapes', titre: 'Le plan de suivi', items: [
            { nom: 'Expliquez clairement que vous avez réfléchi à ses propos', detail: r`Tu montres que la première conversation a compté.` },
            { nom: r`Répondez aux préoccupations qu'elle a exprimées`, detail: r`Tu reprends ses inquiétudes une à une.` },
            { nom: 'Expliquez comment vous pourriez intégrer son feedback', detail: r`Ton idée évolue grâce à ses remarques.` },
          ] } },
        { titre: 'À toi',
          question: { enonce: r`Ton chef refuse ta proposition : il doute de l'exactitude de tes chiffres et pointe des failles dans ton plan. De quelle cause de résistance s'agit-il ?`,
            choix: ['Les objections logiques', 'La méfiance', 'La peur du changement'], bonne: 0,
            pourquoi: [r`Contester la validité de la proposition, douter des données ou relever des failles dans le plan : ce sont les objections logiques.`,
              r`La méfiance vise ta personne : on te connaît mal, ou on a un grief contre toi, et on doute de ta crédibilité. Ici, ce sont les données et le plan qui sont contestés.`,
              r`La peur du changement, c'est juger l'idée risquée ou craindre de devoir faire autrement. Ici, le chef conteste la solidité du dossier.`] } },
      ],
      formules: [
        { titre: 'Face à la résistance', quand: r`Ne pas se contenter de réaffirmer son point de vue (l'autre s'opposerait encore plus). Comprendre la cause de la résistance, puis la surmonter.`, mots: 'résistance opposition réaffirmer cause surmonter' },
        { titre: 'Les quatre causes de résistance', quand: r`La perte de contrôle ; la peur du changement ; les objections logiques ; la méfiance (manque de confiance).`, mots: 'causes perte contrôle peur changement objections logiques méfiance' },
        { titre: 'Montrer un intérêt sincère', quand: r`Écoutez la personne ; reconnaissez son point de vue ; cherchez à comprendre ; envoyez des signaux non verbaux. But : un résultat mutuellement profitable.`, mots: 'écouter reconnaître comprendre signaux non verbaux intérêt sincère' },
        { titre: 'Le plan de suivi', quand: r`À la rencontre suivante : expliquer que l'on a réfléchi à ses propos, répondre aux préoccupations exprimées, expliquer comment intégrer son feedback.`, mots: 'plan suivi préoccupations feedback' },
      ],
      cartes: [
        { recto: r`Quelle erreur éviter quand on rencontre une opposition ?`, verso: r`Réaffirmer simplement son point de vue : l'autre s'opposera probablement encore plus. Il faut comprendre la cause de la résistance, puis la surmonter.` },
        { recto: r`Les quatre causes de résistance à une idée ?`, verso: r`La perte de contrôle, la peur du changement, les objections logiques, la méfiance.` },
        { recto: r`Les quatre gestes pour montrer un intérêt sincère ?`, verso: r`Écoutez la personne, reconnaissez son point de vue, cherchez à comprendre, envoyez des signaux non verbaux.` },
        { recto: r`Les trois éléments du plan de suivi ?`, verso: r`Expliquer clairement que l'on a réfléchi à ses propos, répondre aux préoccupations qu'elle a exprimées, expliquer comment on pourrait intégrer son feedback.` },
        { recto: r`Perte de contrôle, méfiance : la différence ?`, verso: r`Perte de contrôle : la personne pense qu'on lui dit quoi faire ou qu'on lui retire le contrôle. Méfiance : elle connaît mal son interlocuteur ou a un grief contre lui, et doute de sa crédibilité.` },
      ],
    },
    /* ---------------------------------------------------------------- Leçon 5, seconde moitié */
    {
      id: 'strategies', nom: 'Trois stratégies pour surmonter la résistance',
      etapes: [
        { titre: r`Trois stratégies communes`,
          texte: r`<p class="idee">Quelle que soit la raison de l'opposition, le module donne trois stratégies qui aident à surmonter la résistance.</p>
            <p>Clique sur chacune pour voir son principe. Les étapes suivantes les détaillent.</p>`,
          visuel: { type: 'schema', forme: 'etapes', titre: 'Surmonter la résistance', items: [
            { nom: 'Donnez des options', detail: r`Proposer plusieurs options profitables aux deux parties, qui mènent au même résultat. L'autre garde un certain contrôle sur la décision.` },
            { nom: 'Demandez un changement moins important', detail: r`Proposer d'abord un changement plus petit et plus facile. Cela atténue la peur du changement.` },
            { nom: 'Faites-vous des alliés', detail: r`Chercher le soutien de personnes crédibles et de confiance qui croient en ta proposition.` },
          ] } },
        { titre: r`Donnez des options`,
          texte: r`<p class="idee">Tu persuades mieux des gens qui se sentent <b>entendus et compris</b>, et qui gardent un <b>certain contrôle</b> sur la prise de décision.</p>
            <div class="regle">Tu sens venir un refus ? Mets sur la table <b>plusieurs options</b>, toutes profitables aux deux parties, et qui conduisent au <b>même résultat recherché</b>.</div>
            <p><b>Conseil du module.</b> Choisis des options qui correspondent aux intérêts et aux priorités de l'autre. Il verra la valeur de chacune et prendra la décision qui lui convient le mieux.</p>
            <p>Effet attendu : au lieu d'un refus catégorique, l'autre collabore avec toi pour trouver une solution.</p>
            <p class="note">Rapprochement avec le cours de vente (hors module) : chercher une issue profitable aux deux, c'est l'esprit de la négociation gagnant-gagnant.</p>`,
          visuel: { type: 'schema', forme: 'colonnes', titre: 'Exemple du module : Marta demande une rétribution', items: [
            { nom: 'La situation', points: ['Marta, manager des ventes, a de très bons résultats', 'Elle veut une augmentation', 'Elle pense que sa cheffe refusera, faute de budget'] },
            { nom: 'Les options proposées', points: ['Une augmentation de salaire', 'Ou davantage de congés payés', 'Ou des horaires plus flexibles'] },
          ] } },
        { titre: r`Demandez un changement moins important`,
          texte: r`<p class="idee">Les options ne suffisent pas toujours : si ton idée bouleverse radicalement la façon de faire des gens, ils peuvent encore dire non.</p>
            <p>Commence alors par <b>un changement plus petit et plus facile</b>. La <b>peur du changement</b> diminue, et l'autre se sent impliqué.</p>
            <div class="regle">Les <b>propositions modestes</b> passent mieux que les grands changements immédiats. Après ce premier pas, la demande suivante, plus importante, paraît moins intimidante.</div>
            <p class="note">Le résumé de la leçon le dit autrement : décompose ta demande initiale en demandes plus modestes.</p>`,
          visuel: { type: 'schema', forme: 'etapes', titre: 'Exemple du module : Taye et le service de bus', items: [
            { nom: 'Une grande idée, refusée', detail: r`Taye, manager des opérations dans une entreprise de transport, veut créer un service de bus pour les touristes. La direction résiste : il faudrait ouvrir un tout nouveau secteur d'activité.` },
            { nom: 'Des expériences modestes, acceptées', detail: r`Il propose de tester l'idée à petite échelle : des lignes express, des liaisons entre petites villes proches. La direction se sent à l'aise et accepte.` },
            { nom: 'Le projet, validé', detail: r`Après avoir constaté l'efficacité de ces essais, la direction valide le nouveau service de bus.` },
          ] } },
        { titre: r`Faites-vous des alliés`,
          texte: r`<p class="idee">Si ton idée rencontre une opposition, un collègue crédible et de confiance, qui croit en ta proposition, peut aider à convaincre.</p>
            <p>Prends le temps de trouver les bons défenseurs : des personnes qui <b>partagent ta vision</b> et ont un <b>intérêt dans ta réussite</b>. Les meilleurs alliés sont prêts à trois choses (schéma).</p>
            <div class="piege"><b>Piège.</b> Choisir un allié insistant ou conflictuel. La stratégie peut se retourner contre toi et rendre l'autre encore plus réticent. Choisis quelqu'un qui défend ta position <b>avec tact, de manière cordiale et détendue</b>.</div>`,
          visuel: { type: 'schema', forme: 'colonnes', titre: 'Les meilleurs alliés sont prêts à…', items: [
            { nom: 'Parler en votre nom', points: [r`Des collègues respectés soulignent les mérites de tes idées`, 'En réunion, ou en privé avec les résistants'] },
            { nom: 'Apporter leur expertise', points: ['Des experts donnent leur point de vue', 'Ils étayent ton argumentation'] },
            { nom: 'Se porter garant de votre idée', points: ['Ils partagent leurs expériences positives', 'Ou leurs réussites en rapport avec ta proposition'] },
          ] } },
        { titre: r`Entretenir ses alliés`,
          texte: r`<p><b>Avant.</b> Un allié se cultive : aide-le toi aussi quand il en a besoin, entretiens le lien et intéresse-toi à son travail.</p>
            <p><b>Après.</b> Une fois leur soutien apporté, assure le suivi et <b>exprime ta gratitude</b> : un merci, et le rappel que leur appui a fait la différence. La relation se renforce, et ils t'aideront plus volontiers la prochaine fois.</p>
            <p>L'exercice du module te fait choisir tes alliés en trois temps : lister deux ou trois collègues qui soutiennent ton idée, repérer ceux que la personne à persuader juge crédibles et dignes de confiance, puis retenir celui qui défendrait le mieux ton idée.</p>
            <p class="note">Tu retrouves ici la gratitude et l'aide aux autres, déjà citées en leçon 1 parmi les façons de cultiver son influence.</p>` },
        { titre: r`Faites preuve de persévérance`,
          texte: r`<p class="idee">Faire face à des esprits réticents prend du temps et de l'énergie. Avec de la <b>persévérance</b> et un <b>esprit ouvert</b>, on peut surmonter les objections.</p>
            <div class="regle">Le but à garder en tête : un <b>résultat mutuellement profitable</b>. La question n'est pas de savoir si ta proposition mérite ou non d'être acceptée.</div>
            <p>Conclusion de la leçon : observe comment les autres réagissent à ton idée, tu comprendras mieux leur opposition. Tu peux alors adapter ton approche pour répondre à leurs préoccupations.</p>
            <p class="note">La simulation « Comment obtenir de l'adhésion à votre idée ? » (surmonter la résistance de Nia) est un exercice interactif : son contenu n'apparaît pas dans le PDF. Rapprochement avec le cours de vente (hors module) : la persévérance fait aussi partie de l'attitude attendue du commercial au moment de conclure.</p>` },
        { titre: 'À toi',
          question: { enonce: r`Ton équipe de direction refuse ton projet parce qu'il oblige à ouvrir un tout nouveau secteur d'activité. Quelle stratégie de la leçon 5 répond le mieux à cette situation ?`,
            choix: ['Demandez un changement moins important', 'Faites preuve de cohérence', 'Racontez une histoire convaincante'], bonne: 0,
            pourquoi: [r`C'est l'exemple de Taye : quand l'idée oblige à changer radicalement, on propose d'abord des essais plus modestes, ce qui atténue la peur du changement.`,
              r`La cohérence est un conseil de communication de la leçon 2 (des actes qui correspondent aux paroles), pas une stratégie contre la résistance.`,
              r`Raconter une histoire sert à adapter son message à un public sensible aux émotions (leçon 3). Ce n'est pas l'une des trois stratégies de la leçon 5.`] } },
      ],
      formules: [
        { titre: 'Les trois stratégies communes', quand: r`Donnez des options ; demandez un changement moins important ; faites-vous des alliés. Elles valent quelle que soit la raison de l'opposition.`, mots: 'stratégies options changement moins important alliés résistance' },
        { titre: 'Donnez des options', quand: r`Proposer plusieurs options profitables aux deux parties et qui aboutissent au même résultat recherché, choisies selon les intérêts et les priorités de l'autre. Il garde un certain contrôle sur la décision.`, mots: 'options contrôle décision intérêts priorités Marta' },
        { titre: 'Demandez un changement moins important', quand: r`Proposer d'abord un changement plus petit et plus facile : cela atténue la peur du changement. Les propositions modestes passent mieux que les grands changements immédiats.`, mots: 'changement moins important modeste peur du changement Taye' },
        { titre: 'Faites-vous des alliés', quand: r`Les meilleurs alliés sont prêts à parler en votre nom, à apporter leur expertise, à se porter garant de votre idée. Les choisir capables de défendre avec tact, de manière cordiale et détendue. Les remercier ensuite.`, mots: 'alliés parler en votre nom expertise garant tact gratitude' },
        { titre: 'Faites preuve de persévérance', quand: r`Persévérance et esprit ouvert. Le but : un résultat mutuellement profitable. La question n'est pas de savoir si la proposition mérite ou non d'être acceptée.`, mots: 'persévérance esprit ouvert résultat mutuellement profitable' },
      ],
      cartes: [
        { recto: r`Les trois stratégies communes pour surmonter la résistance ?`, verso: r`Donnez des options, demandez un changement moins important, faites-vous des alliés.` },
        { recto: r`Pourquoi donner des options ?`, verso: r`Parce qu'on persuade mieux des gens qui se sentent entendus et compris et qui gardent un certain contrôle sur la décision. L'autre collabore au lieu d'opposer un refus catégorique.` },
        { recto: r`Pourquoi demander un changement moins important ?`, verso: r`Cela atténue la peur du changement. Les propositions modestes ont plus de chances d'être acceptées, et la demande suivante semble ensuite moins intimidante.` },
        { recto: r`À quoi les meilleurs alliés sont-ils prêts ?`, verso: r`À parler en votre nom, à apporter leur expertise, à se porter garant de votre idée.` },
        { recto: r`Quel allié choisir ?`, verso: r`Quelqu'un de cordial et détendu, capable de défendre votre position avec tact. Un allié insistant ou conflictuel peut rendre l'autre encore plus réticent.` },
        { recto: r`Quel est l'objectif à garder en tête face à une personne réticente ?`, verso: r`Un résultat mutuellement profitable. La question n'est pas de savoir si sa proposition mérite ou non d'être acceptée.` },
      ],
    },
  ],
  questions: [
    /* ---------------------------------------------------------------- influence (leçon 1) */
    { id: 'in1', notion: 'influence', enonce: r`Selon le module, persuader, c'est :`,
      choix: [r`amener quelqu'un à changer d'attitude, d'opinion ou de comportement`, r`façonner les pensées et les actes des autres par la confiance et la crédibilité`, r`donner des directives en s'appuyant sur son autorité formelle`], bonne: 0,
      pourquoi: [r`C'est la définition de la leçon 1 : attitude, opinion, comportement. Le module dit « changer » ; sur ses diapositives, la prof dit « modifier ou renforcer ».`, r`C'est la définition de l'influence, que le module distingue de la persuasion.`, r`Le module dit au contraire qu'on ne peut pas se contenter de donner des ordres, même quand on est manager.`] },
    { id: 'in2', notion: 'influence', enonce: r`Quand on cherche à persuader quelqu'un, à quoi fait-on appel d'après le module ?`,
      choix: [r`À la raison et à l'émotion`, r`À la raison seulement, l'émotion relevant de la manipulation`, r`À son autorité formelle`], bonne: 0,
      pourquoi: [r`Les deux à la fois, la raison et l'émotion, en vue d'un résultat précis.`, r`Le module ne condamne pas l'émotion : il demande de gagner les cœurs et les esprits. Ce qu'il condamne, c'est tromper et manipuler.`, r`L'autorité formelle ne suffit pas, et le module s'adresse aussi à ceux qui n'en ont pas.`] },
    { id: 'in3', notion: 'influence', enonce: r`Sur quoi repose l'influence, ce pouvoir qui façonne les pensées et les actes des autres ?`,
      choix: [r`Sur la confiance et la crédibilité`, r`Sur la logique et les données`, r`Sur le poste que l'on occupe`], bonne: 0,
      pourquoi: [r`C'est la définition du module : l'influence repose sur la confiance et la crédibilité.`, r`La logique et les données servent à gagner les esprits (leçon 4), elles ne définissent pas l'influence.`, r`Le module précise qu'on peut cultiver son influence qu'on ait ou non une autorité formelle.`] },
    { id: 'in4', notion: 'influence', enonce: r`Qu'est-ce qui distingue l'influence de la persuasion, d'après le module ?`,
      choix: [r`L'influence s'obtient au fil du temps, par des liens affectifs forts et des relations mutuellement bénéfiques`, r`L'influence est réservée aux managers, la persuasion est ouverte à tous`, r`L'influence vise un résultat immédiat, la persuasion se construit sur des années`], bonne: 0,
      pourquoi: [r`On obtient de l'influence au fil du temps : les gens écoutent ceux en qui ils ont confiance et qu'ils jugent crédibles.`, r`Le module dit qu'on peut renforcer son influence avec ou sans autorité formelle.`, r`C'est l'inverse : la persuasion vise à faire faire quelque chose, l'influence se construit dans la durée.`] },
    { id: 'in5', notion: 'influence', enonce: r`Quelles sont les deux formes d'influence présentées dans la leçon 1 ?`,
      choix: [r`L'influence par l'expertise et l'influence par le biais des relations`, r`L'influence par la logique et l'influence par l'émotion`, r`L'influence par l'expérience et l'influence par la confiance`], bonne: 0,
      pourquoi: [r`Ce sont les deux formes citées. Aucune n'est meilleure : les leaders efficaces utilisent les deux.`, r`Logique et émotion sont les deux stratégies de la leçon 4 pour gagner les esprits et les cœurs.`, r`Expérience et confiance sont les deux termes de la formule de la crédibilité (leçon 2).`] },
    { id: 'in6', notion: 'influence', enonce: r`Lequel de ces conseils fait partie des quatre façons de cultiver les relations qui renforcent l'influence ?`,
      choix: [r`Faites preuve de gratitude`, r`Faites preuve de cohérence`, r`Faites preuve de persévérance`], bonne: 0,
      pourquoi: [r`Les quatre façons : établissez des relations, écoutez attentivement, aidez les autres à réussir, faites preuve de gratitude.`, r`La cohérence est un conseil de communication de la leçon 2.`, r`La persévérance est le dernier point de la leçon 5, face à la résistance.`] },
    { id: 'in7', notion: 'influence', enonce: r`D'après le module, savoir persuader les autres aide à :`,
      choix: [r`motiver les autres, vendre votre idée, négocier en toute confiance`, r`établir des relations, écouter attentivement, aider les autres à réussir`, r`documenter ses idées, faire connaître ses qualifications, mettre en avant ses réussites`], bonne: 0,
      pourquoi: [r`Ce sont les trois cartes de « Pourquoi la persuasion est-elle importante ? ».`, r`Ce sont des façons de cultiver les relations qui renforcent l'influence.`, r`Ce sont des conseils pour faire valoir son expérience (leçon 2).`] },
    { id: 'in8', notion: 'influence', enonce: r`Sur quoi repose une persuasion éthique ?`,
      choix: [r`Sur des avantages mutuels et des normes morales`, r`Sur un sentiment d'urgence qui aide l'autre à se décider`, r`Sur la priorité donnée à ses propres intérêts`], bonne: 0,
      pourquoi: [r`La persuasion est d'autant plus efficace qu'elle est éthique, c'est-à-dire fondée sur des avantages mutuels et des normes morales.`, r`Créer un faux sentiment d'urgence est justement ce que fait Mark dans l'exemple de persuasion contraire à l'éthique.`, r`Privilégier ses intérêts aux dépens des autres caractérise les personnes qui persuadent sans éthique.`] },
    { id: 'in9', notion: 'influence', enonce: r`Mark présente une opportunité d'investissement légitime, mais il exagère les rendements, minimise les risques et crée un faux sentiment d'urgence. Pour le module, c'est :`,
      choix: [r`une persuasion contraire à l'éthique`, r`une persuasion éthique, puisque l'opportunité est légitime`, r`un bon usage de l'émotion pour gagner les cœurs`], bonne: 0,
      pourquoi: [r`Il trompe son client et le force à décider sous pression : la persuasion éthique est honnête, transparente et laisse l'autre décider en connaissance de cause.`, r`La légitimité de l'offre ne suffit pas : c'est la façon de persuader qui est contraire à l'éthique.`, r`Faire appel aux émotions ne veut pas dire tromper. Le module range « tromper et manipuler » du côté des personnes sans éthique.`] },
    { id: 'in10', notion: 'influence', enonce: r`Lequel de ces comportements caractérise les personnes qui persuadent avec éthique ?`,
      choix: [r`Prendre en considération les conséquences à long terme de leurs actes`, r`Conclure des affaires sans se soucier de leur réputation`, r`Obtenir ce qu'elles veulent en donnant à l'autre un sentiment d'urgence`], bonne: 0,
      pourquoi: [r`Avec les opportunités de bénéfice mutuel et les solutions gagnant-gagnant, c'est l'un des trois traits des personnes éthiques.`, r`C'est un trait des personnes qui persuadent sans éthique.`, r`Forcer une décision sous pression est une tactique contraire à l'éthique, comme dans l'exemple de Mark.`] },
    { id: 'in11', notion: 'influence', enonce: r`Identifier son public, évaluer son style de communication, puis ajuster le message à ce dont il a besoin : à quel point de la clé de la persuasion et de l'influence cela correspond-il ?`,
      choix: [r`Préparez-vous à être persuasif`, r`Établissez votre crédibilité`, r`Surmontez la résistance à votre idée`], bonne: 0,
      pourquoi: [r`C'est le deuxième point de la clé, développé dans la leçon 3.`, r`Établir sa crédibilité, c'est démontrer son expertise et gagner la confiance des autres.`, r`Surmonter la résistance, c'est analyser la cause de la résistance et trouver des stratégies pour surmonter les obstacles.`] },
    { id: 'in12', notion: 'influence', enonce: r`Pourquoi un manager a-t-il besoin, lui aussi, de savoir persuader ?`,
      choix: [r`Parce qu'il ne peut pas se contenter de donner des ordres : il doit bien communiquer et convaincre du bien-fondé de ses idées`, r`Parce que la persuasion remplace la confiance et la crédibilité`, r`Il n'en a pas besoin : la persuasion sert à ceux qui n'ont pas d'autorité formelle`], bonne: 0,
      pourquoi: [r`Même à un poste de management, donner des ordres ne suffit pas pour être suivi.`, r`Au contraire, la persuasion s'appuie sur la crédibilité, et elle va de pair avec l'influence, fondée sur la confiance.`, r`Convaincre est plus difficile sans autorité formelle, mais le module dit bien que le manager doit lui aussi persuader.`] },
    { id: 'ino1', notion: 'influence', ouverte: true, enonce: r`Définissez la persuasion et l'influence selon le module Harvard.`,
      modele: r`Persuader, c'est amener quelqu'un à changer d'attitude, d'opinion ou de comportement, en faisant appel à la raison et à l'émotion. L'influence est un pouvoir fondé sur la confiance et la crédibilité, celui de façonner les pensées et les actes des autres ; elle s'obtient au fil du temps.`,
      attendu: [r`Persuasion : faire <b>changer d'attitude, d'opinion ou de comportement</b> (la prof dit « modifier ou renforcer »).`, r`Influence : <b>façonner les pensées et les actes</b> des autres.`, r`Les deux appuis de l'influence : <b>la confiance et la crédibilité</b>.`] },
    { id: 'ino2', notion: 'influence', ouverte: true, enonce: r`Qu'est-ce qu'une persuasion éthique d'après le module ?`,
      modele: r`C'est une persuasion honnête, transparente et respectueuse de la personne, qui reste libre de décider par elle-même en connaissance de cause. Elle repose sur des avantages mutuels et des normes morales.`,
      attendu: [r`Trois adjectifs : <b>honnête, transparente, respectueuse</b>.`, r`L'autre garde la possibilité de <b>décider en connaissance de cause</b>.`, r`Elle repose sur des <b>avantages mutuels</b> et des <b>normes morales</b>.`] },
    { id: 'ino3', notion: 'influence', ouverte: true, enonce: r`Citez les quatre points de « la clé de la persuasion et de l'influence ».`,
      modele: r`Il faut établir sa crédibilité, se préparer à être persuasif, faire appel à la logique et aux émotions, et surmonter la résistance à son idée.`,
      attendu: [r`<b>Établir sa crédibilité</b>.`, r`<b>Se préparer</b> à être persuasif.`, r`Faire appel à <b>la logique et aux émotions</b>.`, r`<b>Surmonter la résistance</b> à son idée.`] },

    /* ---------------------------------------------------------------- credibilite (leçon 2) */
    { id: 'cr1', notion: 'credibilite', enonce: r`Quelle est la formule de la crédibilité donnée par le module ?`,
      choix: [r`Crédibilité = expérience + confiance`, r`Crédibilité = logique + émotion`, r`Crédibilité = authenticité + empathie`], bonne: 0,
      pourquoi: [r`C'est l'équation de la leçon 2 : faire valoir son expérience et gagner la confiance des autres. Sur ses diapositives, la prof écrit « confiance + expertise » : même formule.`, r`Logique et émotion sont les deux leviers de la leçon 4, pour gagner les esprits et les cœurs.`, r`Authenticité et empathie sont deux des trois éléments de la confiance, qui n'est qu'un des deux termes de la formule.`] },
    { id: 'cr2', notion: 'credibilite', enonce: r`D'après le module, une personne crédible a la réputation d'être :`,
      choix: [r`fiable, honnête et cohérente dans ses propos et ses actes`, r`concise, humble et ouverte au feedback`, r`experte, influente et dotée d'une autorité formelle`], bonne: 0,
      pourquoi: [r`C'est la description donnée au début de la leçon 2.`, r`Ces mots viennent d'autres listes de la leçon : conseils de communication et développement de la gravité.`, r`L'autorité formelle n'entre pas dans la définition : le module s'adresse aussi à ceux qui n'en ont pas.`] },
    { id: 'cr3', notion: 'credibilite', enonce: r`Quels sont les trois éléments clés de la confiance ?`,
      choix: [r`L'authenticité, la logique et l'empathie`, r`L'expérience, le discernement et les réussites`, r`La concision, l'humilité et la cohérence`], bonne: 0,
      pourquoi: [r`Ce sont les trois sommets du triangle de la confiance.`, r`Ce sont des signes de l'expérience, l'autre terme de la formule.`, r`Ce sont trois des quatre conseils pour communiquer efficacement.`] },
    { id: 'cr4', notion: 'credibilite', enonce: r`On sent que vous vous souciez vraiment des autres et de leur réussite. De quel élément de la confiance s'agit-il ?`,
      choix: [r`L'empathie`, r`L'authenticité`, r`La logique`], bonne: 0,
      pourquoi: [r`L'empathie, c'est se soucier des autres et de leur réussite.`, r`L'authenticité, c'est être perçu comme une personne sincère.`, r`La logique, c'est un jugement et des compétences qui inspirent confiance.`] },
    { id: 'cr5', notion: 'credibilite', enonce: r`« Votre jugement et vos compétences inspirent confiance. » De quel élément de la confiance s'agit-il ?`,
      choix: [r`La logique`, r`L'empathie`, r`L'authenticité`], bonne: 0,
      pourquoi: [r`C'est la définition de la logique dans le triangle de la confiance.`, r`L'empathie porte sur le souci des autres et de leur réussite.`, r`L'authenticité porte sur la sincérité.`] },
    { id: 'cr6', notion: 'credibilite', enonce: r`Recueillir des données et des preuves pour appuyer ses recommandations, c'est appliquer quel conseil ?`,
      choix: [r`Documentez vos idées`, r`Faites connaître vos qualifications`, r`Mettez en avant vos réussites`], bonne: 0,
      pourquoi: [r`Documenter ses idées, c'est réunir des données et des preuves qui démontrent sa connaissance du sujet.`, r`Faire connaître ses qualifications passe par des formations, des certifications et des publications.`, r`Mettre en avant ses réussites, c'est rappeler des succès passés pertinents.`] },
    { id: 'cr7', notion: 'credibilite', enonce: r`Suivre un programme de certification, écrire dans le bulletin d'information de l'entreprise ou publier des articles sur LinkedIn, c'est :`,
      choix: [r`faire connaître ses qualifications`, r`acquérir une expérience directe`, r`documenter ses idées`], bonne: 0,
      pourquoi: [r`Ce sont les exemples donnés pour « Faites connaître vos qualifications ».`, r`Acquérir une expérience directe, c'est se porter volontaire pour un projet, rejoindre une organisation professionnelle ou assister à des conférences.`, r`Documenter ses idées, c'est réunir des données et des preuves à l'appui de ses recommandations.`] },
    { id: 'cr8', notion: 'credibilite', enonce: r`Comment le module conseille-t-il de mettre en valeur ses réussites ?`,
      choix: [r`En citant les commentaires positifs reçus, sans arrogance ni vantardise`, r`En affirmant clairement que l'on est le meilleur dans son domaine`, r`En n'en parlant jamais, par humilité`], bonne: 0,
      pourquoi: [r`C'est le conseil encadré : partager les retours positifs de clients ou de collègues, sans arrogance ni vantardise.`, r`C'est exactement la formule que le module déconseille.`, r`Le module demande au contraire de mettre en avant ses réussites : c'est l'un des quatre conseils.`] },
    { id: 'cr9', notion: 'credibilite', enonce: r`Pour être plus authentique, que conseille le module ?`,
      choix: [r`Prêter moins d'attention à ce que l'on croit que les autres attendent, et plus à ce que l'on doit leur dire`, r`Dire aux autres ce qu'ils souhaitent entendre`, r`Éviter d'interroger les personnes qui ont un point de vue différent`], bonne: 0,
      pourquoi: [r`C'est l'un des trois conseils du volet « Pour être plus authentique… ».`, r`C'est l'inverse de l'authenticité : on s'aligne sur l'attente supposée des autres.`, r`Le module conseille au contraire de leur demander ce qu'elles pensent et d'écouter vraiment leurs réponses.`] },
    { id: 'cr10', notion: 'credibilite', enonce: r`Sade est la plus jeune de son équipe et sent ses collègues sceptiques. Que fait-elle pour être crue ?`,
      choix: [r`Elle appuie sa proposition sur une analyse de marché, des données d'études et des exemples de concurrents`, r`Elle fait intervenir un allié respecté pour parler en son nom`, r`Elle propose d'abord un changement plus modeste`], bonne: 0,
      pourquoi: [r`Sade fait valoir son expérience en documentant son idée : c'est l'exemple de la leçon 2.`, r`Se faire des alliés est une stratégie de la leçon 5, pas l'exemple de Sade.`, r`Demander un changement moins important est aussi une stratégie de la leçon 5 (exemple de Taye).`] },
    { id: 'cro1', notion: 'credibilite', ouverte: true, enonce: r`Donnez la formule de la crédibilité et dites ce qu'est une personne crédible selon le module.`,
      modele: r`Crédibilité = expérience + confiance : il faut faire valoir son expérience et gagner la confiance des autres. Une personne crédible est réputée fiable, honnête et cohérente, dans ses propos comme dans ses actes.`,
      attendu: [r`La formule : <b>expérience + confiance</b> (la prof écrit « confiance + expertise »).`, r`Personne crédible : <b>fiable, honnête et cohérente</b>.`, r`Dans ses <b>propos et ses actes</b>.`] },
    { id: 'cro2', notion: 'credibilite', ouverte: true, enonce: r`Citez les trois éléments clés de la confiance et dites ce que chacun recouvre.`,
      modele: r`L'authenticité, c'est être perçu comme une personne sincère, et la logique, c'est avoir un jugement et des compétences qui inspirent confiance. L'empathie, c'est donner l'impression de se soucier des autres et de leur réussite.`,
      attendu: [r`<b>Authenticité</b> : être perçu comme sincère.`, r`<b>Logique</b> : jugement et compétences qui inspirent confiance.`, r`<b>Empathie</b> : se soucier des autres et de leur réussite.`] },
    { id: 'cro3', notion: 'credibilite', ouverte: true, enonce: r`Comment faire valoir son expérience d'après le module ?`,
      modele: r`En documentant ses idées, en acquérant une expérience directe, en faisant connaître ses qualifications et en mettant en avant ses réussites. Cela doit être un exercice continu, mené sans arrogance ni vantardise.`,
      attendu: [r`<b>Documenter ses idées</b> (données, preuves).`, r`<b>Acquérir une expérience directe</b>.`, r`<b>Faire connaître ses qualifications</b>.`, r`<b>Mettre en avant ses réussites</b>, sans arrogance.`] },

    /* ---------------------------------------------------------------- gravite (leçon 2) */
    { id: 'gr1', notion: 'gravite', enonce: r`Qu'est-ce que la gravité dans le module ?`,
      choix: [r`La qualité qui fait que l'on est pris au sérieux et que ses contributions sont jugées importantes`, r`Un pouvoir fondé sur la confiance et la crédibilité, qui façonne les pensées et les actes des autres`, r`Le fait d'avoir acquis la réputation d'être fiable, honnête et cohérent`], bonne: 0,
      pourquoi: [r`Avec de la gravité, les paroles et les actes ont plus de poids : on est pris au sérieux.`, r`C'est la définition de l'influence (leçon 1).`, r`C'est la description d'une personne crédible, au début de la leçon 2.`] },
    { id: 'gr2', notion: 'gravite', enonce: r`Que dit le module sur l'origine de la gravité ?`,
      choix: [r`Ce n'est pas un trait de personnalité : c'est une qualité que l'on peut développer`, r`C'est un trait de personnalité : on l'a ou on ne l'a pas`, r`Elle vient uniquement du poste et de l'autorité formelle`], bonne: 0,
      pourquoi: [r`Le module corrige cette idée reçue : la gravité se développe.`, r`C'est justement l'idée fausse que le module écarte.`, r`Le module ne lie pas la gravité au poste : il donne trois moyens de la développer soi-même.`] },
    { id: 'gr3', notion: 'gravite', enonce: r`Lequel de ces moyens sert à développer sa gravité ?`,
      choix: [r`Menez des conversations intéressantes`, r`Soyez concis`, r`Documentez vos idées`], bonne: 0,
      pourquoi: [r`Les trois moyens : soyez ouvert au feedback, menez des conversations intéressantes, faites preuve d'intégrité.`, r`« Soyez concis » est un conseil pour communiquer efficacement.`, r`« Documentez vos idées » sert à faire valoir son expérience.`] },
    { id: 'gr4', notion: 'gravite', enonce: r`Dans la liste sur la gravité, que signifie « Faites preuve d'intégrité » ?`,
      choix: [r`Oser prendre la parole et donner son point de vue, surtout quand il diffère de celui des autres`, r`Faire systématiquement ce que l'on a dit que l'on ferait`, r`Parler de ses erreurs et des leçons que l'on en a tirées`], bonne: 0,
      pourquoi: [r`On se démarque, mais avec authenticité : c'est le sens donné à l'intégrité dans cette liste.`, r`C'est la cohérence, un des quatre conseils de communication.`, r`C'est l'humilité, un autre conseil de communication.`] },
    { id: 'gr5', notion: 'gravite', enonce: r`Dire « nous avons atteint cette étape ensemble » plutôt que « j'ai fait en sorte que cela se produise », c'est :`,
      choix: [r`utiliser un langage qui favorise l'intégration`, r`faire preuve d'humilité`, r`être concis`], bonne: 0,
      pourquoi: [r`Ce langage montre que l'on collabore : c'est le deuxième conseil de communication.`, r`L'humilité, c'est parler de ses erreurs et des situations où l'on n'avait pas toutes les réponses.`, r`Être concis, c'est délivrer un message clair et précis.`] },
    { id: 'gr6', notion: 'gravite', enonce: r`« Assurez-vous que vos actes correspondent à vos paroles. » De quel conseil s'agit-il ?`,
      choix: [r`Faites preuve de cohérence`, r`Faites preuve d'intégrité`, r`Faites preuve d'humilité`], bonne: 0,
      pourquoi: [r`La cohérence : faire ce que l'on a dit que l'on ferait, sans changer constamment de discours.`, r`L'intégrité, dans la liste sur la gravité, c'est oser partager son point de vue.`, r`L'humilité, c'est être transparent et vulnérable sur ses erreurs.`] },
    { id: 'gr7', notion: 'gravite', enonce: r`Comment montrer aux autres que l'on est soi-même sensible à la persuasion et à l'influence ?`,
      choix: [r`En écoutant plus que l'on ne parle`, r`En répondant à leurs idées par un « Mais… » bien argumenté`, r`En réaffirmant son point de vue jusqu'à être compris`], bonne: 0,
      pourquoi: [r`Avec les questions d'éclaircissement et le refus des « Mais… », c'est l'un des trois points d'honneur.`, r`Le module demande de ne pas répondre avec des « Mais… » qui contredisent ce que l'autre a dit.`, r`Réaffirmer son point de vue est l'erreur signalée en leçon 5 : l'autre s'oppose encore plus.`] },
    { id: 'gr8', notion: 'gravite', enonce: r`Être ouvert au feedback, c'est par exemple :`,
      choix: [r`demander ce que l'on pourrait faire différemment pour que la relation de travail soit plus efficace`, r`expliquer aux autres ce qu'ils devraient faire différemment`, r`demander aux autres ce qui les inspire et ce qui leur pose problème`], bonne: 0,
      pourquoi: [r`C'est l'exemple du module : on sollicite un retour sur sa propre façon de travailler.`, r`Ce serait donner du feedback, pas s'y ouvrir.`, r`C'est « Menez des conversations intéressantes » : une réelle curiosité à l'égard des autres.`] },
    { id: 'gr9', notion: 'gravite', enonce: r`Lequel de ces conseils n'appartient PAS à la liste « Communiquez efficacement » ?`,
      choix: [r`Faites preuve d'intégrité`, r`Faites preuve d'humilité`, r`Soyez concis`], bonne: 0,
      pourquoi: [r`L'intégrité figure dans la liste sur la gravité, pas dans les quatre conseils de communication.`, r`L'humilité est le troisième conseil de communication.`, r`La concision est le premier conseil de communication.`] },
    { id: 'gro1', notion: 'gravite', ouverte: true, enonce: r`Qu'est-ce que la gravité et comment la développer ?`,
      modele: r`La gravité est la qualité qui fait que l'on est pris au sérieux et que ses contributions sont jugées importantes. Elle se développe en étant ouvert au feedback, en menant des conversations intéressantes et en faisant preuve d'intégrité.`,
      attendu: [r`Être <b>pris au sérieux</b>, contributions <b>jugées importantes</b>.`, r`Une qualité qui <b>se développe</b>, pas un trait de personnalité.`, r`Trois moyens : <b>feedback, conversations intéressantes, intégrité</b>.`] },
    { id: 'gro2', notion: 'gravite', ouverte: true, enonce: r`Citez les quatre conseils du module pour communiquer efficacement.`,
      modele: r`Être concis, utiliser un langage qui favorise l'intégration, faire preuve d'humilité et faire preuve de cohérence.`,
      attendu: [r`<b>Concis</b> : un message clair et précis.`, r`Un langage qui <b>favorise l'intégration</b> (« nous »).`, r`<b>Humilité</b> : parler de ses erreurs.`, r`<b>Cohérence</b> : des actes qui correspondent aux paroles.`] },

    /* ---------------------------------------------------------------- preparer (leçon 3) */
    { id: 'pr1', notion: 'preparer', enonce: r`Laquelle de ces questions sert à identifier les avantages uniques de son idée ?`,
      choix: [r`Pourquoi est-il important d'agir maintenant ?`, r`Comment aimez-vous recevoir des informations ?`, r`Avez-vous d'autres solutions à proposer ?`], bonne: 0,
      pourquoi: [r`Les trois questions : quel problème la proposition résout-elle, pourquoi agir maintenant, quelles objections possibles.`, r`C'est une question ouverte pour connaître les préférences de communication de son public.`, r`C'est une question de la leçon 5, pour comprendre la cause d'une résistance.`] },
    { id: 'pr2', notion: 'preparer', enonce: r`Montrer aux décideurs pourquoi ils doivent agir maintenant, c'est identifier :`,
      choix: [r`le coût de l'attente`, r`les objections possibles`, r`leurs principales priorités`], bonne: 0,
      pourquoi: [r`Mettre un problème en évidence ne suffit pas toujours : il faut montrer ce que coûte le fait d'attendre.`, r`Anticiper les objections est la troisième question, distincte de l'urgence d'agir.`, r`Les priorités se cherchent personne par personne, dans la section sur les parties prenantes.`] },
    { id: 'pr3', notion: 'preparer', enonce: r`Qui a le pouvoir d'appuyer ou de rejeter votre idée ?`,
      choix: [r`Les décideurs`, r`Les parties prenantes clés`, r`Les personnes influentes`], bonne: 0,
      pourquoi: [r`Exemple du module : le chef qui valide le financement est le décideur.`, r`Les parties prenantes clés sont directement concernées par la proposition, mais ne tranchent pas forcément.`, r`Les personnes influentes conseillent et informent, elles ne décident pas.`] },
    { id: 'pr4', notion: 'preparer', enonce: r`Votre chef demande souvent conseil à l'un de vos collègues. Pour le module, ce collègue est :`,
      choix: [r`une personne influente`, r`un décideur`, r`une partie prenante clé`], bonne: 0,
      pourquoi: [r`Les personnes influentes peuvent influencer les décideurs et les parties prenantes clés par leurs conseils et leurs informations.`, r`Le décideur est celui qui a le pouvoir d'appuyer ou de rejeter l'idée : ici, le chef.`, r`Une partie prenante clé est directement concernée si la proposition est acceptée.`] },
    { id: 'pr5', notion: 'preparer', enonce: r`Pour chaque personne à persuader, quelles sont les deux questions à se poser ?`,
      choix: [r`Qu'attendez-vous d'elle ? Quelles sont ses principales priorités ?`, r`Quel problème résout-elle ? Quelles objections a-t-elle ?`, r`Comment aime-t-elle recevoir des informations ? Qui la conseille ?`], bonne: 0,
      pourquoi: [r`Ce sont les deux cartes de « Découvrez ce qui compte pour vos parties prenantes ».`, r`Ces formulations mélangent les questions sur les avantages uniques de l'idée, qui portent sur la proposition et non sur la personne.`, r`La façon de recevoir l'information relève de la section suivante, « Mettez-vous à la place de votre public ».`] },
    { id: 'pr6', notion: 'preparer', enonce: r`Qu'est-ce qu'une solution « gagnant-gagnant » dans la leçon 3 ?`,
      choix: [r`Une solution profitable pour vos soutiens potentiels comme pour vous`, r`Une solution où chacun renonce à la moitié de ses demandes`, r`Une solution qui met en avant ce que vous y gagnez`], bonne: 0,
      pourquoi: [r`Le module la définit ainsi : profitable pour eux comme pour vous.`, r`Le module ne parle pas de compromis à parts égales, mais d'un bénéfice pour les deux.`, r`Il faut au contraire préparer la réponse à la question que se pose l'autre : « Qu'est-ce que j'y gagne ? ».`] },
    { id: 'pr7', notion: 'preparer', enonce: r`Lequel de ces conseils aide à présenter sa proposition comme gagnant-gagnant ?`,
      choix: [r`Utiliser « nous » au lieu de « je »`, r`Utiliser « je » pour montrer son engagement personnel`, r`Éviter de parler des valeurs de l'entreprise`], bonne: 0,
      pourquoi: [r`Le « nous » montre que votre principale préoccupation est la réussite de l'équipe.`, r`Le module conseille exactement l'inverse.`, r`Il faut au contraire expliquer comment l'idée s'inscrit dans les valeurs et l'objectif de l'entreprise.`] },
    { id: 'pr8', notion: 'preparer', enonce: r`Vous devez persuader une équipe et non une seule personne. Que demande le module ?`,
      choix: [r`Parvenir à un consensus, en faisant participer tous les membres pour trouver un terrain d'entente`, r`Personnaliser le discours pour le seul décideur`, r`Présenter le même message à tous, sans s'arrêter aux préoccupations de chacun`], bonne: 0,
      pourquoi: [r`Face à un groupe, la tactique change : il faut un consensus, donc examiner les préoccupations de chacun.`, r`Personnaliser convient à une partie prenante individuelle, pas à un groupe entier.`, r`Le module demande au contraire d'examiner les préoccupations de chacun.`] },
    { id: 'pr9', notion: 'preparer', enonce: r`Votre interlocuteur réagit surtout à la logique et à l'analyse. Comment adapter votre message ?`,
      choix: [r`Mettre l'accent sur les faits et les données`, r`Raconter une histoire convaincante`, r`Reconnaître que vous n'avez pas toutes les réponses`], bonne: 0,
      pourquoi: [r`On fournit des preuves : analyses de coûts détaillées, projections financières.`, r`L'histoire convient à un interlocuteur particulièrement sensible aux émotions.`, r`Cette posture convient à une partie prenante qui réagit mieux à une approche collaborative.`] },
    { id: 'pr10', notion: 'preparer', enonce: r`Votre partie prenante réagit mieux à une approche collaborative. Quelle adaptation le module recommande-t-il ?`,
      choix: [r`Reconnaître que vous n'avez pas toutes les réponses`, r`Démontrer votre expertise`, r`Mettre l'accent sur les faits et les données`], bonne: 0,
      pourquoi: [r`Vulnérabilité et humilité : on demande du feedback et on écoute ses commentaires.`, r`Démontrer son expertise convient à un public qui valorise l'expérience et l'expertise.`, r`Les faits et les données conviennent à une personne qui réagit à la logique et à l'analyse.`] },
    { id: 'pr11', notion: 'preparer', enonce: r`Lequel de ces moyens sert à comprendre comment votre public assimile et interprète l'information ?`,
      choix: [r`Posez des questions ouvertes`, r`Envoyez des signaux non verbaux`, r`Faites-vous des alliés`], bonne: 0,
      pourquoi: [r`Les trois moyens : établissez une relation, soyez attentif à la manière de communiquer, posez des questions ouvertes.`, r`Les signaux non verbaux servent à montrer un intérêt sincère face à une résistance (leçon 5).`, r`Se faire des alliés est une stratégie pour surmonter la résistance (leçon 5).`] },
    { id: 'pr12', notion: 'preparer', enonce: r`Que recommande le module, à la suite de Laura Huang, au sujet de la préparation ?`,
      choix: [r`Chercher l'équilibre entre préparation et réactivité au moment de la rencontre`, r`S'en tenir à son script pour ne rien oublier`, r`Improviser entièrement, la préparation étant une perte de temps`], bonne: 0,
      pourquoi: [r`La vidéo s'intitule « Ne préparez pas trop votre discours » : les moments les plus convaincants sont parfois improvisés.`, r`Le module dit qu'on n'a pas toujours besoin de s'en tenir à un script.`, r`Pour le module, se préparer reste un investissement qui en vaut la peine.`] },
    { id: 'pro1', notion: 'preparer', ouverte: true, enonce: r`Quelles sont les trois questions à se poser pour identifier les avantages uniques de son idée ?`,
      modele: r`Il faut se demander quel problème la proposition résout, pourquoi il est important d'agir maintenant et quelles objections sont possibles. On explique ainsi le problème résolu, on montre le coût de l'attente et on se prépare à faire face aux objections.`,
      attendu: [r`Le <b>problème</b> que la proposition résout.`, r`Pourquoi <b>agir maintenant</b> : le coût de l'attente.`, r`Les <b>objections possibles</b>, à anticiper.`] },
    { id: 'pro2', notion: 'preparer', ouverte: true, enonce: r`Distinguez les décideurs, les parties prenantes clés et les personnes influentes.`,
      modele: r`Les décideurs ont le pouvoir d'appuyer ou de rejeter l'idée, et les parties prenantes clés sont directement concernées si la proposition est acceptée. Les personnes influentes peuvent influencer les deux autres en leur fournissant des conseils et des informations.`,
      attendu: [r`<b>Décideurs</b> : pouvoir d'appuyer ou de rejeter.`, r`<b>Parties prenantes clés</b> : directement concernées.`, r`<b>Personnes influentes</b> : conseils et informations aux deux autres.`] },
    { id: 'pro3', notion: 'preparer', ouverte: true, enonce: r`Comment présenter sa proposition comme une solution gagnant-gagnant ?`,
      modele: r`On s'appuie sur les priorités de ses soutiens potentiels pour montrer que la solution est profitable pour eux comme pour soi. On prépare une réponse à « Qu'est-ce que j'y gagne ? », on dit « nous » au lieu de « je » et on relie l'idée aux valeurs et à l'objectif de l'entreprise.`,
      attendu: [r`Profitable <b>pour eux comme pour soi</b>, à partir de leurs priorités.`, r`Répondre à <b>« Qu'est-ce que j'y gagne ? »</b>.`, r`Dire <b>« nous »</b> au lieu de « je ».`, r`Relier l'idée aux <b>valeurs et à l'objectif</b> de l'entreprise.`] },

    /* ---------------------------------------------------------------- esprits (leçon 4) */
    { id: 'es1', notion: 'esprits', enonce: r`Que veut dire « gagner les cœurs et les esprits » ?`,
      choix: [r`Faire appel à la fois à la logique et aux émotions de son public`, r`Choisir une fois pour toutes entre la logique et l'émotion`, r`Convaincre d'abord les décideurs, puis les parties prenantes clés`], bonne: 0,
      pourquoi: [r`C'est le principe clé de la leçon 4 : les esprits par la logique, les cœurs par les émotions.`, r`On choisit seulement par laquelle commencer, puis on renforce avec l'autre.`, r`Décideurs et parties prenantes clés relèvent de la leçon 3, sur les personnes à persuader.`] },
    { id: 'es2', notion: 'esprits', enonce: r`Dans laquelle de ces situations le module conseille-t-il d'utiliser la logique ?`,
      choix: [r`Vous espérez renverser une décision`, r`Vous apportez votre soutien à une décision existante`, r`Vous cherchez à susciter de l'enthousiasme pour une nouvelle idée`], bonne: 0,
      pourquoi: [r`Renverser une décision est le premier cas de la liste « Utilisez la logique lorsque vous… ».`, r`Soutenir une décision existante figure dans la liste de l'émotion.`, r`Susciter de l'enthousiasme figure dans la liste de l'émotion.`] },
    { id: 'es3', notion: 'esprits', enonce: r`Dans laquelle de ces situations le module conseille-t-il d'utiliser l'émotion ?`,
      choix: [r`Vous résolvez les conflits entre les membres de l'équipe`, r`Vous résolvez des problèmes techniques`, r`Vous aidez une équipe débordée à prendre une décision`], bonne: 0,
      pourquoi: [r`Les conflits entre personnes figurent dans la liste « Utilisez l'émotion lorsque vous… ».`, r`Les problèmes techniques appellent la logique.`, r`Aider une équipe débordée à décider appelle la logique.`] },
    { id: 'es4', notion: 'esprits', enonce: r`Lequel de ces cas appelle la logique, d'après le module ?`,
      choix: [r`Vous insistez sur un choix plutôt qu'un autre`, r`Vous fixez des normes plus élevées en matière de performances professionnelles`, r`Vous apportez votre soutien à une décision existante`], bonne: 0,
      pourquoi: [r`Insister sur un choix plutôt qu'un autre est l'un des quatre cas de la logique.`, r`Fixer des normes plus élevées de performances figure dans la liste de l'émotion.`, r`Soutenir une décision existante figure dans la liste de l'émotion.`] },
    { id: 'es5', notion: 'esprits', enonce: r`Vous avez commencé votre présentation par des données. Que faut-il faire ensuite d'après le module ?`,
      choix: [r`Renforcer l'argumentation avec l'autre tactique, par exemple une histoire`, r`S'en tenir aux données pour rester cohérent`, r`Changer de tactique seulement si le public résiste`], bonne: 0,
      pourquoi: [r`Quelle que soit la stratégie de départ, on renforce son argumentation avec l'autre.`, r`Le module demande au contraire d'ajouter l'autre levier.`, r`Le renfort est systématique : il ne dépend pas d'une résistance.`] },
    { id: 'es6', notion: 'esprits', enonce: r`Quel est, selon le module, le meilleur moyen de gagner les esprits ?`,
      choix: [r`Une approche factuelle, centrée sur les données et l'analyse`, r`Le storytelling`, r`Le soutien d'alliés respectés`], bonne: 0,
      pourquoi: [r`On énonce clairement sa position, puis on présente des preuves à l'appui.`, r`Le storytelling est l'outil pour gagner les cœurs.`, r`Les alliés sont une stratégie de la leçon 5, contre la résistance.`] },
    { id: 'es7', notion: 'esprits', enonce: r`Quels sont les trois types de preuves présentés dans la leçon 4 ?`,
      choix: [r`Des témoignages, des études, des données`, r`Des histoires, des métaphores, des images`, r`Des faits, des émotions, de l'expertise`], bonne: 0,
      pourquoi: [r`Ce sont les trois cartes de « Renforcez votre argumentaire avec des preuves ».`, r`Histoires, métaphores et images relèvent des émotions et du langage, pas des preuves.`, r`Ce mélange vient des façons d'adapter son message (leçon 3), pas des types de preuves.`] },
    { id: 'es8', notion: 'esprits', enonce: r`Pour gagner les esprits, par quoi commence-t-on d'après le module ?`,
      choix: [r`Par énoncer clairement sa position`, r`Par présenter toutes ses preuves`, r`Par mettre en évidence les avantages de sa proposition`], bonne: 0,
      pourquoi: [r`L'ordre : énoncer clairement sa position, puis présenter des preuves à l'appui.`, r`Les preuves viennent après la position, pour l'appuyer.`, r`Les avantages sont mis en évidence après les idées et les arguments.`] },
    { id: 'es9', notion: 'esprits', enonce: r`Citer des enquêtes, des sondages ou des études de cas qui appuient son idée, c'est utiliser quel type de preuve ?`,
      choix: [r`Des études`, r`Des données`, r`Des témoignages`], bonne: 0,
      pourquoi: [r`La carte « Des études » cite analyses documentaires, enquêtes, sondages, études de cas, recherches historiques et études expérimentales.`, r`Les données sont des statistiques, comme un taux de défauts réduit de 38 %.`, r`Les témoignages viennent de personnes expérimentées qui soutiennent la proposition.`] },
    { id: 'es10', notion: 'esprits', enonce: r`Comment Ayame convainc-elle son chef d'améliorer le tutoriel de la plateforme ?`,
      choix: [r`En prouvant, chiffres à l'appui, que sa proposition fera économiser de l'argent`, r`En racontant l'histoire d'un client mécontent`, r`En proposant d'abord un changement plus modeste`], bonne: 0,
      pourquoi: [r`C'est l'exemple « Ayame utilise des données pour convaincre son chef » : coûts en hausse, rapport d'analyse, projet moins cher et plus rapide.`, r`Ayame s'appuie sur des données, pas sur une histoire.`, r`C'est la stratégie de Taye, dans la leçon 5.`] },
    { id: 'eso1', notion: 'esprits', ouverte: true, enonce: r`Quand faut-il utiliser la logique, et quand l'émotion ? Donnez deux situations pour chacune.`,
      modele: r`On utilise la logique pour renverser une décision, insister sur un choix, aider une équipe débordée à décider ou résoudre des problèmes techniques. On utilise l'émotion pour susciter de l'enthousiasme pour une nouvelle idée, fixer des normes plus élevées, résoudre des conflits dans l'équipe ou soutenir une décision existante.`,
      attendu: [r`Logique : <b>renverser une décision</b>, problèmes <b>techniques</b>, choix, équipe débordée.`, r`Émotion : <b>enthousiasme</b>, <b>conflits</b>, normes plus élevées, décision existante.`] },
    { id: 'eso2', notion: 'esprits', ouverte: true, enonce: r`Comment gagner les esprits selon le module ?`,
      modele: r`Par une approche factuelle : on énonce clairement sa position, puis on présente des preuves à l'appui (témoignages, études, données). On met ensuite en évidence les avantages de sa proposition.`,
      attendu: [r`Une <b>approche factuelle</b> (données et analyse).`, r`<b>Énoncer sa position</b>, puis <b>présenter des preuves</b>.`, r`Trois types de preuves : <b>témoignages, études, données</b>.`, r`Mettre en évidence les <b>avantages</b> de la proposition.`] },

    /* ---------------------------------------------------------------- histoires (leçon 4) */
    { id: 'hi1', notion: 'histoires', enonce: r`Dans le module, le storytelling est présenté comme un outil puissant pour :`,
      choix: [r`gagner les cœurs`, r`gagner les esprits`, r`établir son expertise`], bonne: 0,
      pourquoi: [r`Les histoires font appel aux émotions : elles servent à gagner les cœurs.`, r`Les esprits se gagnent par une approche factuelle : données et preuves.`, r`L'expertise s'établit en faisant valoir son expérience (leçon 2).`] },
    { id: 'hi2', notion: 'histoires', enonce: r`D'après le module, les bonnes histoires aident notamment à :`,
      choix: [r`simplifier des idées complexes`, r`prouver l'exactitude des données`, r`identifier les décideurs`], bonne: 0,
      pourquoi: [r`Elles aident à retenir l'attention, à simplifier des idées complexes et à gagner la confiance de l'interlocuteur.`, r`Prouver relève des preuves : témoignages, études, données.`, r`Identifier les décideurs relève de la préparation (leçon 3).`] },
    { id: 'hi3', notion: 'histoires', enonce: r`Choisir une histoire qui parle des préoccupations, des craintes ou des espoirs de ses auditeurs, c'est :`,
      choix: [r`placer son public au centre`, r`fournir du contexte`, r`partager quelque chose de personnel`], bonne: 0,
      pourquoi: [r`C'est le premier conseil pour créer une histoire qui accroche.`, r`Fournir du contexte, c'est transmettre la logique qui sous-tend la proposition.`, r`Partager quelque chose de personnel, c'est donner un exemple concret, qui peut ajouter de l'humour.`] },
    { id: 'hi4', notion: 'histoires', enonce: r`Dans une histoire, « fournir du contexte » veut dire :`,
      choix: [r`transmettre la logique qui sous-tend sa proposition`, r`définir ce que les auditeurs doivent faire`, r`citer des statistiques sur le marché`], bonne: 0,
      pourquoi: [r`C'est la définition donnée par le module pour « Fournissez du contexte ».`, r`Dire quoi faire, c'est l'appel à l'action clair.`, r`Les statistiques sont des données, un type de preuve pour gagner les esprits.`] },
    { id: 'hi5', notion: 'histoires', enonce: r`Quel langage le module conseille-t-il d'employer pour persuader ?`,
      choix: [r`Un langage simple, mais évocateur`, r`Un langage technique, pour montrer son expertise`, r`Un langage prudent et neutre, sans images`], bonne: 0,
      pourquoi: [r`Un langage que les auditeurs comprennent et auquel ils peuvent s'identifier.`, r`Le module demande d'éviter les termes complexes ou techniques que le public pourrait ne pas comprendre.`, r`Le module conseille au contraire les métaphores et les verbes d'action positifs.`] },
    { id: 'hi6', notion: 'histoires', enonce: r`Lequel de ces conseils fait partie des cinq conseils pour un langage énergique ?`,
      choix: [r`Humanisez les données`, r`Anticipez les objections`, r`Placez votre public au centre`], bonne: 0,
      pourquoi: [r`Les cinq : langage clair et simple, métaphores, humanisez les données, verbes d'action positifs, concentrez-vous sur votre mission.`, r`« Anticipez les objections » est une étape de la liste de contrôle.`, r`« Placez votre public au centre » est un conseil de storytelling.`] },
    { id: 'hi7', notion: 'histoires', enonce: r`Penser d'avance aux préoccupations de son public et y répondre de manière proactive : quelle étape de la liste de contrôle est-ce ?`,
      choix: [r`Anticipez les objections`, r`Assurez un suivi`, r`Apprenez à connaître votre public`], bonne: 0,
      pourquoi: [r`Anticiper, c'est répondre aux préoccupations avant qu'elles ne soient formulées.`, r`Le suivi vient après l'exposé : répondre aux questions, dissiper les doutes.`, r`Connaître son public, c'est recueillir des informations sur ses centres d'intérêt pour adapter son discours.`] },
    { id: 'hi8', notion: 'histoires', enonce: r`Quelle est la dernière étape de la liste de contrôle pour la persuasion ?`,
      choix: [r`Assurez un suivi`, r`Racontez des histoires`, r`Incluez un appel à l'action clair`], bonne: 0,
      pourquoi: [r`La septième étape : répondre aux questions, fournir des informations supplémentaires, dissiper les doutes.`, r`« Racontez des histoires » est la sixième étape.`, r`L'appel à l'action est un conseil de storytelling, pas une étape de la liste de contrôle.`] },
    { id: 'hi9', notion: 'histoires', enonce: r`Dans la liste de contrôle, « Mettez en évidence les avantages » consiste à :`,
      choix: [r`rendre son message gagnant-gagnant en soulignant les avantages de son idée`, r`étayer ses affirmations par des statistiques et des études`, r`gagner la confiance et établir son expertise`], bonne: 0,
      pourquoi: [r`C'est la troisième étape de la liste de contrôle.`, r`C'est « Utilisez des données et des preuves », la cinquième étape.`, r`C'est « Établissez votre crédibilité », la deuxième étape.`] },
    { id: 'hi10', notion: 'histoires', enonce: r`D'après sa présentation dans le module, que recommande la vidéo « Vous voulez convaincre une personne ? Asseyez-vous à ses côtés. » ?`,
      choix: [r`Établir des liens avec les personnes qui résistent, au lieu de les affronter`, r`Réaffirmer son point de vue jusqu'à être entendu`, r`Faire trancher le désaccord par un décideur`], bonne: 0,
      pourquoi: [r`En se rapprochant de son public, on instaure la confiance et on peut gagner son soutien.`, r`Réaffirmer son point de vue pousse l'autre à s'opposer encore plus (leçon 5).`, r`Le module ne propose pas de passer par la hiérarchie : il propose de créer des liens.`] },
    { id: 'hio1', notion: 'histoires', ouverte: true, enonce: r`Citez les quatre conseils du module pour créer une histoire qui accroche le public.`,
      modele: r`Placer son public au centre, fournir du contexte, partager quelque chose de personnel et inclure un appel à l'action clair.`,
      attendu: [r`<b>Public au centre</b> : ses préoccupations, craintes, espoirs.`, r`<b>Contexte</b> : la logique de la proposition.`, r`<b>Quelque chose de personnel</b> : un exemple concret.`, r`<b>Appel à l'action clair</b>.`] },
    { id: 'hio2', notion: 'histoires', ouverte: true, enonce: r`Citez les sept étapes de la liste de contrôle pour la persuasion.`,
      modele: r`Apprendre à connaître son public, établir sa crédibilité, mettre en évidence les avantages et anticiper les objections. Puis utiliser des données et des preuves, raconter des histoires et assurer un suivi.`,
      attendu: [r`<b>Connaître son public</b> et <b>établir sa crédibilité</b>.`, r`<b>Avantages</b> mis en évidence, <b>objections</b> anticipées.`, r`<b>Données et preuves</b>, puis <b>histoires</b>.`, r`<b>Suivi</b> après l'exposé.`] },

    /* ---------------------------------------------------------------- causes (leçon 5) */
    { id: 'ca1', notion: 'causes', enonce: r`Face à une opposition, quelle réaction le module déconseille-t-il ?`,
      choix: [r`Réaffirmer simplement son point de vue`, r`Poser des questions sur ce qui préoccupe l'autre`, r`Prévoir un plan de suivi`], bonne: 0,
      pourquoi: [r`Si l'on se contente de réaffirmer son point de vue, l'autre s'opposera probablement encore plus.`, r`Poser des questions aide à comprendre les causes de la résistance : c'est conseillé.`, r`Le plan de suivi est recommandé après la première conversation.`] },
    { id: 'ca2', notion: 'causes', enonce: r`Quelle est la bonne démarche face à la résistance, d'après la leçon 5 ?`,
      choix: [r`Comprendre la cause de la résistance, puis faire en sorte de la surmonter`, r`Insister jusqu'à ce que l'autre cède`, r`Renoncer à l'idée dès le premier refus`], bonne: 0,
      pourquoi: [r`On cherche d'abord la cause, puis on choisit comment la surmonter.`, r`Insister renforce l'opposition.`, r`Le module demande au contraire de la persévérance et un esprit ouvert.`] },
    { id: 'ca3', notion: 'causes', enonce: r`Un membre de votre équipe a le sentiment que vous lui dictez ce qu'il doit faire. Quelle est la cause de sa résistance ?`,
      choix: [r`La perte de contrôle`, r`La méfiance`, r`La peur du changement`], bonne: 0,
      pourquoi: [r`Il pense qu'on lui dit quoi faire, ou qu'on lui retire le contrôle : c'est la perte de contrôle.`, r`La méfiance vise la personne : on la connaît mal ou on a un grief contre elle.`, r`La peur du changement porte sur le risque ou la nouveauté de l'idée.`] },
    { id: 'ca4', notion: 'causes', enonce: r`Un collègue juge votre idée risquée et craint de devoir apprendre quelque chose de nouveau. Quelle est la cause de sa résistance ?`,
      choix: [r`La peur du changement`, r`La perte de contrôle`, r`Les objections logiques`], bonne: 0,
      pourquoi: [r`L'idée lui paraît risquée, ou l'oblige à faire autrement : c'est la peur du changement.`, r`La perte de contrôle, c'est avoir le sentiment qu'on vous dicte quoi faire.`, r`Les objections logiques contestent la validité de la proposition, ses données ou son plan.`] },
    { id: 'ca5', notion: 'causes', enonce: r`Un collègue vous connaît mal, ou a un grief personnel contre vous, et doute de votre crédibilité. Quelle est la cause de sa résistance ?`,
      choix: [r`La méfiance`, r`Les objections logiques`, r`La perte de contrôle`], bonne: 0,
      pourquoi: [r`La méfiance porte sur vous, pas sur le contenu de l'idée. Le résumé parle de manque de confiance.`, r`Les objections logiques portent sur le dossier : exactitude des données, failles du plan.`, r`La perte de contrôle vient du sentiment qu'on vous retire la décision.`] },
    { id: 'ca6', notion: 'causes', enonce: r`Reformuler ce que dit l'autre, en commençant par « Ce que vous dites, c'est… », c'est appliquer quel geste ?`,
      choix: [r`Reconnaissez son point de vue`, r`Envoyez des signaux non verbaux`, r`Donnez des options`], bonne: 0,
      pourquoi: [r`Cette reformulation montre que l'on respecte et apprécie l'opinion de son interlocuteur.`, r`Les signaux non verbaux sont le hochement de tête et la posture attentive.`, r`Donner des options est une stratégie pour surmonter la résistance, pas un geste d'écoute.`] },
    { id: 'ca7', notion: 'causes', enonce: r`« Écoutez la personne » signifie, dans la leçon 5 :`,
      choix: [r`la laisser parler et se concentrer sur ce qu'elle dit, non sur ce que l'on dira ensuite`, r`préparer sa réponse pendant qu'elle parle`, r`l'interrompre dès qu'un point est inexact`], bonne: 0,
      pourquoi: [r`C'est le premier geste pour montrer un intérêt sincère.`, r`Le module demande justement de ne pas se concentrer sur ce que l'on dira ensuite.`, r`Il faut la laisser parler.`] },
    { id: 'ca8', notion: 'causes', enonce: r`Pourquoi chercher à mieux comprendre le point de vue d'une personne qui s'oppose à vous ?`,
      choix: [r`Pour collaborer avec elle et parvenir à un résultat mutuellement profitable`, r`Pour lui prouver qu'elle a tort`, r`Pour gagner du temps avant de réaffirmer sa position`], bonne: 0,
      pourquoi: [r`Comprendre son point de vue permet de collaborer vers un résultat qui profite aux deux.`, r`L'objectif n'est pas d'avoir raison, mais de trouver un résultat mutuellement profitable.`, r`Réaffirmer sa position est l'erreur signalée au début de la leçon.`] },
    { id: 'ca9', notion: 'causes', enonce: r`Lors du plan de suivi, que faites-vous la prochaine fois que vous voyez la personne dubitative ?`,
      choix: [r`Vous expliquez clairement que vous avez réfléchi à ses propos`, r`Vous reprenez votre présentation depuis le début`, r`Vous évitez de revenir sur ses préoccupations`], bonne: 0,
      pourquoi: [r`Puis vous répondez aux préoccupations exprimées et expliquez comment intégrer son feedback.`, r`Répéter la même présentation revient à réaffirmer son point de vue.`, r`Il faut au contraire répondre aux préoccupations qu'elle a exprimées.`] },
    { id: 'ca10', notion: 'causes', enonce: r`Lequel de ces éléments ne fait PAS partie des quatre causes de résistance citées par le module ?`,
      choix: [r`Le manque d'autorité formelle`, r`La perte de contrôle`, r`Les objections logiques`], bonne: 0,
      pourquoi: [r`L'autorité formelle est évoquée en leçon 1, pas parmi les causes de résistance.`, r`La perte de contrôle est la première cause citée.`, r`Les objections logiques sont la troisième cause citée.`] },
    { id: 'cao1', notion: 'causes', ouverte: true, enonce: r`Citez les quatre causes de résistance à une idée présentées dans le module.`,
      modele: r`La perte de contrôle, la peur du changement, les objections logiques et la méfiance.`,
      attendu: [r`La <b>perte de contrôle</b>.`, r`La <b>peur du changement</b>.`, r`Les <b>objections logiques</b>.`, r`La <b>méfiance</b> (manque de confiance).`] },
    { id: 'cao2', notion: 'causes', ouverte: true, enonce: r`Comment montrer un intérêt sincère à une personne qui s'oppose à votre idée ?`,
      modele: r`On écoute la personne, on reconnaît son point de vue, on cherche à comprendre par des questions réfléchies et on envoie des signaux non verbaux. Le but est de collaborer avec elle pour parvenir à un résultat mutuellement profitable.`,
      attendu: [r`<b>Écouter</b> la personne.`, r`<b>Reconnaître son point de vue</b> (reformuler).`, r`<b>Chercher à comprendre</b> (questions).`, r`<b>Signaux non verbaux</b>.`] },

    /* ---------------------------------------------------------------- strategies (leçon 5) */
    { id: 'st1', notion: 'strategies', enonce: r`Quelles sont les trois stratégies communes pour surmonter la résistance ?`,
      choix: [r`Donner des options, demander un changement moins important, se faire des alliés`, r`Écouter la personne, reconnaître son point de vue, chercher à comprendre`, r`La perte de contrôle, la peur du changement, la méfiance`], bonne: 0,
      pourquoi: [r`Ce sont les trois stratégies annoncées, valables quelle que soit la raison de l'opposition.`, r`Ce sont des gestes pour montrer un intérêt sincère et comprendre la cause.`, r`Ce sont des causes de résistance, pas des stratégies.`] },
    { id: 'st2', notion: 'strategies', enonce: r`Vous pensez que quelqu'un va rejeter votre idée. Que conseille « Donnez des options » ?`,
      choix: [r`Proposer plusieurs options profitables aux deux parties et qui aboutissent au même résultat recherché`, r`Présenter une seule option, pour éviter la confusion`, r`Proposer plusieurs options dont une seule vous convient réellement`], bonne: 0,
      pourquoi: [r`Toutes les options vous sont profitables à tous les deux et mènent au résultat recherché.`, r`Une option unique expose à un refus catégorique : l'autre n'a aucun contrôle sur la décision.`, r`Les options doivent être profitables aux deux et correspondre aux intérêts de l'autre.`] },
    { id: 'st3', notion: 'strategies', enonce: r`Marta demande une augmentation et suggère aussi davantage de congés payés ou des horaires plus flexibles. Quelle stratégie illustre-t-elle ?`,
      choix: [r`Donnez des options`, r`Demandez un changement moins important`, r`Faites-vous des alliés`], bonne: 0,
      pourquoi: [r`Elle propose plusieurs formes de rétribution qui mènent au même résultat : la reconnaissance de ses performances.`, r`Ce serait demander d'abord un petit pas avant le grand, comme Taye.`, r`Marta n'appelle personne à son secours.`] },
    { id: 'st4', notion: 'strategies', enonce: r`La direction de Taye résiste à son projet de service de bus. Il propose alors de tester d'abord quelques lignes express. Quelle stratégie illustre-t-il ?`,
      choix: [r`Demandez un changement moins important`, r`Donnez des options`, r`Faites-vous des alliés`], bonne: 0,
      pourquoi: [r`Il propose des expériences modestes, que la direction accepte, avant le grand projet.`, r`Donner des options, c'est proposer plusieurs voies vers le même résultat, pas avancer par petits pas.`, r`Taye ne fait pas intervenir de défenseurs de son idée.`] },
    { id: 'st5', notion: 'strategies', enonce: r`Proposer d'abord un changement plus petit et plus facile atténue, d'après le module :`,
      choix: [r`la peur du changement`, r`la méfiance`, r`les objections logiques`], bonne: 0,
      pourquoi: [r`Le module le dit explicitement, et on donne à l'autre le sentiment d'être impliqué.`, r`La méfiance porte sur votre crédibilité, pas sur l'ampleur du changement.`, r`Les objections logiques portent sur les données ou le plan.`] },
    { id: 'st6', notion: 'strategies', enonce: r`Des alliés témoignent de leurs expériences positives, ou de réussites liées à votre proposition. Ce faisant, ils :`,
      choix: [r`se portent garants de votre idée`, r`parlent en votre nom`, r`apportent leur expertise`], bonne: 0,
      pourquoi: [r`C'est la troisième carte : « Se porter garant de votre idée ».`, r`Parler en votre nom, c'est souligner les mérites de vos idées en réunion ou en privé avec les résistants.`, r`Apporter son expertise, c'est donner son point de vue d'expert et étayer votre argumentation.`] },
    { id: 'st7', notion: 'strategies', enonce: r`Quel allié choisir pour défendre votre position ?`,
      choix: [r`Quelqu'un qui peut la défendre avec tact, de manière cordiale et détendue`, r`Le plus insistant, pour ne pas lâcher prise`, r`Quelqu'un qui n'a aucun intérêt dans votre réussite, pour paraître neutre`], bonne: 0,
      pourquoi: [r`C'est le critère donné par le module.`, r`Un allié insistant ou conflictuel peut rendre l'autre encore plus réticent.`, r`Les bons défenseurs partagent votre vision et ont un intérêt dans votre réussite.`] },
    { id: 'st8', notion: 'strategies', enonce: r`Que faire une fois que vos alliés ont soutenu votre proposition ?`,
      choix: [r`Assurer le suivi et exprimer sa gratitude`, r`Leur demander d'insister auprès des résistants`, r`Rien de particulier : leur rôle est terminé`], bonne: 0,
      pourquoi: [r`On les remercie et on leur dit que leur soutien a fait la différence : ils seront plus enclins à aider à l'avenir.`, r`Un allié insistant peut se retourner contre vous.`, r`Le module demande au contraire d'entretenir la relation.`] },
    { id: 'st9', notion: 'strategies', enonce: r`Face à un interlocuteur réticent, quel objectif le module demande-t-il de garder en tête ?`,
      choix: [r`Trouver un résultat mutuellement profitable`, r`Démontrer que sa proposition mérite d'être acceptée`, r`Obtenir un oui, quel qu'en soit le prix`], bonne: 0,
      pourquoi: [r`C'est le « N'oubliez pas » de la section sur la persévérance.`, r`Le module dit précisément que l'objectif n'est pas de savoir si la proposition mérite d'être acceptée.`, r`Chercher un oui à tout prix mène aux tactiques contraires à l'éthique (leçon 1).`] },
    { id: 'st10', notion: 'strategies', enonce: r`Pourquoi commencer par une proposition modeste ?`,
      choix: [r`Elle a plus de chances d'être acceptée, et la demande suivante, plus importante, semblera moins intimidante`, r`Elle permet de renoncer discrètement à la grande idée`, r`Elle évite d'avoir à écouter les objections`], bonne: 0,
      pourquoi: [r`Les propositions modestes passent mieux que les grands changements immédiats, et préparent la suite.`, r`Le petit pas prépare le grand projet, il ne le remplace pas : la direction de Taye finit par valider le service de bus.`, r`L'écoute des objections reste nécessaire pour comprendre la cause de la résistance.`] },
    { id: 'sto1', notion: 'strategies', ouverte: true, enonce: r`Citez les trois stratégies communes pour surmonter la résistance et dites en quoi consiste chacune.`,
      modele: r`Donner des options, c'est proposer plusieurs solutions profitables aux deux parties, et demander un changement moins important, c'est proposer d'abord un changement plus petit et plus facile. Se faire des alliés, c'est chercher le soutien de personnes crédibles qui croient en la proposition.`,
      attendu: [r`<b>Donner des options</b> : plusieurs solutions, même résultat.`, r`<b>Demander un changement moins important</b> : un premier pas modeste.`, r`<b>Se faire des alliés</b> : des soutiens crédibles et de confiance.`] },
    { id: 'sto2', notion: 'strategies', ouverte: true, enonce: r`À quoi les meilleurs alliés sont-ils prêts, et comment les choisir ?`,
      modele: r`Ils sont prêts à parler en votre nom, à apporter leur expertise et à se porter garant de votre idée. Il faut choisir quelqu'un qui défend votre position avec tact, de manière cordiale et détendue.`,
      attendu: [r`<b>Parler en votre nom</b>.`, r`<b>Apporter leur expertise</b>.`, r`<b>Se porter garant</b> de votre idée.`, r`Un allié qui agit <b>avec tact</b>, de manière cordiale et détendue.`] },

    /* ---------------------------------------------------------------- textes à trous */
    { id: 't-in1', notion: 'influence', trou: true, enonce: r`Persuader, c'est amener quelqu'un à changer d'attitude, d'___ ou de comportement.`, reponses: [['opinion', 'opinions']], pourquoi: r`Les trois cibles de la persuasion : l'attitude, l'opinion, le comportement.` },
    { id: 't-in2', notion: 'influence', trou: true, enonce: r`Pour persuader, on s'adresse à la fois à la raison et à l'___, en vue d'un résultat précis.`, reponses: [['émotion', 'émotions']], pourquoi: r`La persuasion mobilise la raison et l'émotion.` },
    { id: 't-in3', notion: 'influence', trou: true, enonce: r`Façonner les pensées et les actes des autres en s'appuyant sur la confiance et la crédibilité : ce pouvoir s'appelle l'___.`, reponses: [['influence']], pourquoi: r`C'est la définition de l'influence, que le module distingue de la persuasion.` },
    { id: 't-in4', notion: 'influence', trou: true, enonce: r`L'influence façonne les pensées et les actes des autres. Ce pouvoir repose sur deux appuis : la confiance et la ___.`, reponses: [['crédibilité']], pourquoi: r`Les deux appuis de l'influence : la confiance et la crédibilité.` },
    { id: 't-in5', notion: 'influence', trou: true, enonce: r`L'influence peut prendre deux formes : l'influence par l'___ et l'influence par le biais des ___.`, reponses: [['expertise'], ['relations', 'relation']], pourquoi: r`Aucune des deux n'est meilleure : les leaders les plus efficaces utilisent les deux.` },
    { id: 't-in6', notion: 'influence', trou: true, enonce: r`Convaincre les autres d'adopter ses idées est particulièrement difficile quand on n'a pas d'___ formelle.`, reponses: [['autorité']], pourquoi: r`C'est difficile quel que soit le poste, et encore plus sans autorité formelle. Même un manager ne peut pas se contenter de donner des ordres.` },
    { id: 't-in7', notion: 'influence', trou: true, enonce: r`Une persuasion fondée sur des avantages mutuels et des normes morales est dite ___. C'est aussi la plus efficace.`, reponses: [['éthique']], pourquoi: r`La persuasion éthique est honnête, transparente et respectueuse.` },
    { id: 't-in8', notion: 'influence', trou: true, enonce: r`Les personnes qui persuadent avec éthique créent des solutions ___ qui profitent à tous.`, reponses: [['gagnant-gagnant', 'gagnant gagnant', 'gagnantes-gagnantes', 'win-win']], pourquoi: r`Elles reconnaissent les opportunités de bénéfice mutuel et créent des solutions gagnant-gagnant.` },
    { id: 't-in9', notion: 'influence', trou: true, enonce: r`Pour cultiver les relations qui renforcent votre influence : établissez des relations, écoutez attentivement, aidez les autres à réussir, faites preuve de ___.`, reponses: [['gratitude', 'reconnaissance']], pourquoi: r`Exprimer sa reconnaissance et reconnaître les contributions de son équipe.` },
    { id: 't-in10', notion: 'influence', trou: true, enonce: r`Savoir persuader les autres aide à motiver les autres, à vendre votre idée et à ___ en toute confiance.`, reponses: [['négocier']], pourquoi: r`Face aux fournisseurs et aux clients, on négocie avec plus d'assurance.` },

    { id: 't-cr1', notion: 'credibilite', trou: true, enonce: r`La formule du module : crédibilité = ___ + confiance.`, reponses: [['expérience', 'expertise']], pourquoi: r`Le module écrit « expérience ». La prof écrit « expertise » : les deux sont acceptés.` },
    { id: 't-cr2', notion: 'credibilite', trou: true, enonce: r`Être crédible, c'est être convaincant : le module fait de la crédibilité la ___ de la persuasion.`, reponses: [['pierre angulaire', 'fondement', 'base']], pourquoi: r`Le module parle de pierre angulaire, puis de fondement de la persuasion.` },
    { id: 't-cr3', notion: 'credibilite', trou: true, enonce: r`Les trois éléments clés de la confiance sont l'authenticité, la ___ et l'empathie.`, reponses: [['logique']], pourquoi: r`La logique : votre jugement et vos compétences inspirent confiance.` },
    { id: 't-cr4', notion: 'credibilite', trou: true, enonce: r`Être perçu comme une personne sincère correspond à l'élément de la confiance appelé l'___.`, reponses: [['authenticité']], pourquoi: r`L'authenticité est l'un des trois éléments clés, avec la logique et l'empathie.` },
    { id: 't-cr5', notion: 'credibilite', trou: true, enonce: r`Pour faire valoir votre expérience : documentez vos ___, acquérez une expérience directe, faites connaître vos ___, mettez en avant vos réussites.`, reponses: [['idées', 'idée'], ['qualifications', 'qualification']], pourquoi: r`Ce sont les quatre conseils pour mettre en valeur et faire connaître son savoir-faire.` },
    { id: 't-cr6', notion: 'credibilite', trou: true, enonce: r`Vous démontrez votre expérience lorsque vous êtes bien informé sur vos domaines de compétences, que vous faites preuve de ___ et que vous avez connu de nombreuses réussites.`, reponses: [['discernement']], pourquoi: r`Trois signes de l'expérience : être bien informé, faire preuve de discernement, avoir connu des réussites.` },
    { id: 't-cr7', notion: 'credibilite', trou: true, enonce: r`On peut citer les commentaires positifs reçus pour mettre en valeur ses réussites, mais sans arrogance ni ___.`, reponses: [['vantardise']], pourquoi: r`C'est le conseil encadré de la section « Faire valoir votre expérience ».` },
    { id: 't-cr8', notion: 'credibilite', trou: true, enonce: r`Donner l'impression que l'on se soucie des autres et de leur réussite, c'est l'élément de la confiance appelé l'___.`, reponses: [['empathie']], pourquoi: r`L'empathie complète l'authenticité et la logique.` },

    { id: 't-gr1', notion: 'gravite', trou: true, enonce: r`La qualité qui fait que vos paroles et vos actes ont plus de poids, et que vous êtes pris au sérieux, s'appelle la ___.`, reponses: [['gravité', 'gravitas']], pourquoi: r`La gravité (votre autorité, votre portée) se développe : ce n'est pas un trait de personnalité.` },
    { id: 't-gr2', notion: 'gravite', trou: true, enonce: r`Pour développer votre gravité : soyez ouvert au ___, menez des conversations intéressantes, faites preuve d'intégrité.`, reponses: [['feedback', 'feed-back', 'retour', 'retours']], pourquoi: r`Par exemple en demandant ce que l'on pourrait faire différemment.` },
    { id: 't-gr3', notion: 'gravite', trou: true, enonce: r`Troisième moyen de développer sa gravité : oser prendre la parole et donner son point de vue, surtout quand il diffère de celui des autres. Le module appelle cela faire preuve d'___.`, reponses: [['intégrité']], pourquoi: r`Soyez ouvert au feedback, menez des conversations intéressantes, faites preuve d'intégrité. Ne confonds pas avec l'authenticité, qui est un élément de la confiance.` },
    { id: 't-gr4', notion: 'gravite', trou: true, enonce: r`Communiquez efficacement : soyez ___, utilisez un langage qui favorise l'intégration, faites preuve d'humilité, faites preuve de cohérence.`, reponses: [['concis', 'concise', 'bref']], pourquoi: r`Un message clair et précis, en quelques mots.` },
    { id: 't-gr5', notion: 'gravite', trou: true, enonce: r`Faire systématiquement ce que l'on a dit que l'on ferait, c'est faire preuve de ___.`, reponses: [['cohérence']], pourquoi: r`Les actes correspondent aux paroles : quatrième conseil de communication.` },
    { id: 't-gr6', notion: 'gravite', trou: true, enonce: r`Être transparent et vulnérable en parlant de ses erreurs et des leçons que l'on en a tirées, c'est faire preuve d'___.`, reponses: [['humilité']], pourquoi: r`Troisième conseil de communication.` },
    { id: 't-gr7', notion: 'gravite', trou: true, enonce: r`Pour montrer que l'on est sensible à la persuasion : écouter plus que l'on ne parle, poser des questions d'___, ne pas répondre avec des « Mais… ».`, reponses: [['éclaircissement', 'éclaircissements', 'clarification']], pourquoi: r`Des questions qui demandent à l'autre ce qu'il pense de l'approche.` },

    { id: 't-pr1', notion: 'preparer', trou: true, enonce: r`Trois types de personnes à persuader : les ___, les parties prenantes clés et les personnes influentes.`, reponses: [['décideurs', 'décideur']], pourquoi: r`Les décideurs ont le pouvoir d'appuyer ou de rejeter l'idée.` },
    { id: 't-pr2', notion: 'preparer', trou: true, enonce: r`Les personnes qui seront directement concernées si votre proposition est acceptée sont les ___ clés.`, reponses: [['parties prenantes', 'partie prenante']], pourquoi: r`Exemple : l'équipe qui devra apprendre le nouveau process.` },
    { id: 't-pr3', notion: 'preparer', trou: true, enonce: r`Celles qui conseillent et informent les décideurs et les parties prenantes clés sont les personnes ___.`, reponses: [['influentes', 'influente']], pourquoi: r`Exemple : un collègue que votre chef consulte souvent.` },
    { id: 't-pr4', notion: 'preparer', trou: true, enonce: r`Montrer aux décideurs pourquoi ils doivent agir maintenant, c'est identifier le coût de l'___.`, reponses: [['attente']], pourquoi: r`Exemple : tarder à adopter une technologie, c'est risquer de perdre des parts de marché.` },
    { id: 't-pr5', notion: 'preparer', trou: true, enonce: r`Présentez votre proposition comme une solution « ___ » : profitable pour vos soutiens potentiels comme pour vous.`, reponses: [['gagnant-gagnant', 'gagnant gagnant', 'win-win']], pourquoi: r`On part des priorités de l'autre pour montrer ce qu'il y gagne.` },
    { id: 't-pr6', notion: 'preparer', trou: true, enonce: r`Utiliser « ___ » au lieu de « je » montre que votre principale préoccupation est la réussite de l'équipe.`, reponses: [['nous']], pourquoi: r`C'est l'un des trois conseils pour un message gagnant-gagnant.` },
    { id: 't-pr7', notion: 'preparer', trou: true, enonce: r`Pour persuader une équipe plutôt qu'une partie prenante individuelle, il faut parvenir à un ___.`, reponses: [['consensus', 'terrain d\'entente']], pourquoi: r`On examine les préoccupations de chacun pour trouver un terrain d'entente.` },
    { id: 't-pr8', notion: 'preparer', trou: true, enonce: r`Pour connaître les préférences de communication d'une partie prenante, posez-lui des questions ___.`, reponses: [['ouvertes', 'ouverte']], pourquoi: r`Par exemple lui demander comment elle aime recevoir des informations.` },
    { id: 't-pr9', notion: 'preparer', trou: true, enonce: r`Une présentation réussie comprend à la fois des faits et des ___.`, reponses: [['émotions', 'émotion']], pourquoi: r`L'équilibre entre les deux varie selon les besoins et le style de l'auditoire.` },
    { id: 't-pr10', notion: 'preparer', trou: true, enonce: r`Selon Laura Huang, il faut trouver un équilibre entre la préparation et la ___ lors de la rencontre.`, reponses: [['réactivité']], pourquoi: r`Les moments les plus convaincants sont parfois improvisés.` },

    { id: 't-es1', notion: 'esprits', trou: true, enonce: r`Dans la plupart des situations, vous devez gagner les ___ et les esprits.`, reponses: [['cœurs', 'coeurs', 'cœur', 'coeur']], pourquoi: r`Les cœurs par les émotions, les esprits par la logique.` },
    { id: 't-es2', notion: 'esprits', trou: true, enonce: r`Faire appel à la logique, c'est utiliser la logique, les ___ et les preuves pour soutenir votre cause.`, reponses: [['données', 'donnée']], pourquoi: r`Logique, données et preuves gagnent les esprits.` },
    { id: 't-es3', notion: 'esprits', trou: true, enonce: r`Utilisez la ___ lorsque vous espérez renverser une décision ou que vous résolvez des problèmes techniques.`, reponses: [['logique', 'raison']], pourquoi: r`Ce sont deux des quatre cas de la logique.` },
    { id: 't-es4', notion: 'esprits', trou: true, enonce: r`Susciter de l'enthousiasme pour une nouvelle idée, résoudre les conflits entre les membres de l'équipe : dans ces deux situations, le module conseille d'utiliser l'___.`, reponses: [['émotion', 'émotions']], pourquoi: r`Ce sont deux des quatre cas de l'émotion.` },
    { id: 't-es5', notion: 'esprits', trou: true, enonce: r`Trois types de preuves : des ___, des études et des données.`, reponses: [['témoignages', 'témoignage']], pourquoi: r`Les témoignages de personnes expérimentées établissent de la crédibilité.` },
    { id: 't-es6', notion: 'esprits', trou: true, enonce: r`Pour gagner les esprits, commencez par énoncer clairement votre ___, puis présentez des preuves à l'appui.`, reponses: [['position']], pourquoi: r`Position d'abord, preuves ensuite, puis avantages de la proposition.` },
    { id: 't-es7', notion: 'esprits', trou: true, enonce: r`On ne s'arrête jamais à sa tactique de départ, on la renforce avec l'autre : après avoir commencé par la logique, on ajoute l'___.`, reponses: [['émotion', 'émotions']], pourquoi: r`Logique puis émotion, ou émotion puis logique. Exemple du module : des données d'abord, puis une histoire.` },
    { id: 't-es8', notion: 'esprits', trou: true, enonce: r`Utiliser des statistiques qui soutiennent clairement son argumentation, c'est utiliser le type de preuve appelé « des ___ ».`, reponses: [['données', 'donnée']], pourquoi: r`Les données sont des statistiques, à distinguer des études et des témoignages.` },

    { id: 't-hi1', notion: 'histoires', trou: true, enonce: r`Le ___ est un outil puissant pour gagner les cœurs.`, reponses: [['storytelling', 'story telling', 'story-telling']], pourquoi: r`Raconter des histoires établit un lien avec son public.` },
    { id: 't-hi2', notion: 'histoires', trou: true, enonce: r`Les bonnes histoires aident à retenir l'___ de votre public, à simplifier des idées complexes et à gagner la confiance de votre interlocuteur.`, reponses: [['attention']], pourquoi: r`Trois bénéfices : attention, simplification, confiance.` },
    { id: 't-hi3', notion: 'histoires', trou: true, enonce: r`Créez une histoire qui accroche : placez votre ___ au centre, fournissez du contexte, partagez quelque chose de personnel, incluez un appel à l'action clair.`, reponses: [['public', 'auditoire']], pourquoi: r`L'histoire répond aux préoccupations, aux craintes ou aux espoirs des auditeurs.` },
    { id: 't-hi4', notion: 'histoires', trou: true, enonce: r`Une histoire qui accroche inclut un ___ clair : elle définit ce que les auditeurs doivent faire pour adopter l'idée.`, reponses: [[r`appel à l'action`, 'appel à action', 'call to action']], pourquoi: r`C'est le quatrième conseil de storytelling.` },
    { id: 't-hi5', notion: 'histoires', trou: true, enonce: r`Langage énergique : utilisez un langage clair et simple, trouvez des ___, humanisez les données, choisissez des verbes d'action positifs, concentrez-vous sur votre mission.`, reponses: [['métaphores', 'métaphore']], pourquoi: r`C'est le deuxième des cinq conseils de langage.` },
    { id: 't-hi6', notion: 'histoires', trou: true, enonce: r`Le module conseille de choisir un langage ___, mais évocateur.`, reponses: [['simple', 'clair']], pourquoi: r`Un langage que les auditeurs comprennent et auquel ils peuvent s'identifier.` },
    { id: 't-hi7', notion: 'histoires', trou: true, enonce: r`Début de la liste de contrôle : apprenez à connaître votre public, établissez votre ___, mettez en évidence les avantages, anticipez les objections.`, reponses: [['crédibilité']], pourquoi: r`Deuxième étape : gagner la confiance et établir son expertise.` },
    { id: 't-hi8', notion: 'histoires', trou: true, enonce: r`Fin de la liste de contrôle : utilisez des données et des preuves, racontez des histoires, assurez un ___.`, reponses: [['suivi']], pourquoi: r`Répondre aux questions, fournir des informations supplémentaires, dissiper les doutes.` },

    { id: 't-ca1', notion: 'causes', trou: true, enonce: r`Quatre causes de résistance : la perte de ___, la peur du changement, les objections logiques, la méfiance.`, reponses: [['contrôle']], pourquoi: r`La personne pense qu'on lui dit quoi faire ou qu'on lui retire le contrôle.` },
    { id: 't-ca2', notion: 'causes', trou: true, enonce: r`Quand une personne juge votre idée risquée ou craint de devoir apprendre quelque chose de nouveau, la cause de sa résistance est la peur du ___.`, reponses: [['changement']], pourquoi: r`C'est la deuxième des quatre causes.` },
    { id: 't-ca3', notion: 'causes', trou: true, enonce: r`Quand votre chef met en doute l'exactitude de vos données ou souligne des failles dans votre plan, il formule des objections ___.`, reponses: [['logiques', 'logique']], pourquoi: r`Il conteste la validité de la proposition.` },
    { id: 't-ca4', notion: 'causes', trou: true, enonce: r`Quand un collègue vous connaît mal ou a un grief personnel contre vous, la cause de sa résistance est la ___.`, reponses: [['méfiance', 'défiance', 'manque de confiance']], pourquoi: r`Il doute de votre crédibilité. Le résumé parle de manque de confiance.` },
    { id: 't-ca5', notion: 'causes', trou: true, enonce: r`Pour montrer un intérêt sincère : écoutez la personne, reconnaissez son ___, cherchez à comprendre, envoyez des signaux non verbaux.`, reponses: [['point de vue', 'opinion', 'avis']], pourquoi: r`Reformuler ce qu'elle dit montre que l'on respecte son opinion.` },
    { id: 't-ca6', notion: 'causes', trou: true, enonce: r`Hocher la tête de temps en temps et adopter une posture attentive, c'est envoyer des signaux ___.`, reponses: [['non verbaux', 'non-verbaux', 'non verbal']], pourquoi: r`Quatrième geste pour montrer un intérêt sincère.` },
    { id: 't-ca7', notion: 'causes', trou: true, enonce: r`Après la première conversation avec une personne dubitative, prévoyez un plan de ___ pour continuer la discussion.`, reponses: [['suivi']], pourquoi: r`On y montre que l'on a réfléchi à ses propos et on répond à ses préoccupations.` },
    { id: 't-ca8', notion: 'causes', trou: true, enonce: r`Mieux comprendre le point de vue de l'autre permet de collaborer avec lui pour parvenir à un résultat ___ profitable.`, reponses: [['mutuellement']], pourquoi: r`C'est l'objectif de toute la leçon 5.` },

    { id: 't-st1', notion: 'strategies', trou: true, enonce: r`Trois stratégies pour surmonter la résistance : donnez des ___, demandez un changement moins important, faites-vous des alliés.`, reponses: [['options', 'option']], pourquoi: r`Plusieurs options profitables aux deux, qui mènent au même résultat.` },
    { id: 't-st2', notion: 'strategies', trou: true, enonce: r`Trois stratégies pour surmonter la résistance : donnez des options, demandez un changement moins important, faites-vous des ___.`, reponses: [['alliés', 'allié']], pourquoi: r`Des personnes crédibles et de confiance qui croient en votre proposition.` },
    { id: 't-st3', notion: 'strategies', trou: true, enonce: r`Proposer d'abord un changement plus petit et plus facile atténue la ___ du changement.`, reponses: [['peur', 'crainte']], pourquoi: r`Et l'autre a le sentiment d'être impliqué.` },
    { id: 't-st4', notion: 'strategies', trou: true, enonce: r`Les meilleurs alliés sont prêts à parler en votre nom, à apporter leur ___ et à se porter garant de votre idée.`, reponses: [['expertise']], pourquoi: r`Les experts donnent leur point de vue et étayent votre argumentation.` },
    { id: 't-st5', notion: 'strategies', trou: true, enonce: r`Les meilleurs alliés sont prêts à parler en votre nom, à apporter leur expertise et à se porter ___ de votre idée.`, reponses: [['garant', 'garants']], pourquoi: r`Ils témoignent de leurs expériences positives, ou de réussites liées à votre proposition.` },
    { id: 't-st6', notion: 'strategies', trou: true, enonce: r`Choisissez un allié qui peut défendre votre position avec ___, de manière cordiale et détendue.`, reponses: [['tact']], pourquoi: r`Un allié insistant ou conflictuel peut rendre l'autre encore plus réticent.` },
    { id: 't-st7', notion: 'strategies', trou: true, enonce: r`Faire face aux esprits réticents demande de la ___ et un esprit ouvert.`, reponses: [['persévérance']], pourquoi: r`C'est le titre de la dernière section : « Faites preuve de persévérance ».` },
    { id: 't-st8', notion: 'strategies', trou: true, enonce: r`Face aux grands changements immédiats, ce sont les propositions ___ qui ont le plus de chances d'être acceptées.`, reponses: [['modestes', 'modeste']], pourquoi: r`Une fois le premier pas franchi, la demande suivante semble moins intimidante.` },
  ],
};
