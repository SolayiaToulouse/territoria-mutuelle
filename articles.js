/* ============================================================
   ACTUALITÉS & RESSOURCES — TERRITORIA mutuelle
   ------------------------------------------------------------
   Pour AJOUTER une actualité : copiez un bloc { ... } dans le tableau
   ci-dessous (voir modèle en commentaire). Champs :
     id, title, dateLabel, dateISO, categorie, theme, type, tag, image, excerpt,
     external (URL/PDF optionnel — si présent, le clic ouvre ce lien),
     body (contenu HTML de l'article, ignoré si "external" est défini)
   ------------------------------------------------------------
   FILTRES de la page Actualités (2 niveaux) :
     categorie : "actualite" ou "ressource"  (niveau 1)
     theme     : activite-physique | inclusion | alimentation | sante-mentale
                 | qvct | sante-environnementale | consommation | sommeil
                 | securite | sedentarite | reseau-militant | evenement
                 | formation   (niveau 2 ; les filtres sans article sont
                 masqués automatiquement, ils apparaissent au fur et à mesure)
   ------------------------------------------------------------
   MODÈLE :
   {
     id: "mon-article",
     title: "Titre de l'actualité",
     dateLabel: "15 juin 2026", dateISO: "2026-06-15",
     theme: "qvct", type: "article", tag: "Prévention",
     image: "https://…",
     excerpt: "Résumé court.",
     external: null,
     body: "<p>Contenu…</p>"
   }
   ============================================================ */
window.ARTICLES = [

  {
    id: "challenge-inclusion-2026-finale",
    title: "Challenge Inclusion 2026&nbsp;: une finale encore portée par des initiatives inclusives à forte valeur ajoutée",
    dateLabel: "11 décembre 2026", dateISO: "2026-12-11",
    categorie: "actualite", theme: "inclusion", themes: ["inclusion", "evenement"], type: "article", tag: "Inclusion",
    image: "assets/img/actu/challenge-inclusion-2026-finale.jpg",
    excerpt: "Le 10 décembre 2026 à Lyon, les 12 finalistes de la 6ᵉ édition du Challenge Inclusion ont présenté leur initiative lors de la grande finale. Le CH du Vinatier remporte la catégorie des acteurs publics.",
    external: null,
    body: "<p>Le 10 décembre 2026 à Lyon, les 12 finalistes de la 6ᵉ édition du Challenge Inclusion ont présenté leur initiative lors de la grande finale.</p>"
      + "<p>12 projets aussi différents les uns que les autres, mais avec un objectif commun&nbsp;: accompagner des publics dans l'accès à des services et à des activités, quelles que soient leurs différences.</p>"
      + "<p>Parmi ces projets, les 3 finalistes de la catégorie réservée aux acteurs publics ont été invités à échanger avec le jury, puis à pitcher devant un parterre d'invités.</p>"
      + "<h3>Nos 3 finalistes</h3>"
      + "<ul>"
      + "<li>La Ville et Métropole de Toulouse, projet «&nbsp;Ensemble pour l'inclusion&nbsp;: sensibiliser pour agir&nbsp;»</li>"
      + "<li>Le CCAS de Toulon, projet «&nbsp;Mieux manger pour tous&nbsp;»</li>"
      + "<li>Le Centre hospitalier du Vinatier, projet «&nbsp;OUPS&nbsp;!&nbsp;»</li>"
      + "</ul>"
      + "<p>C'est finalement le <strong>CH du Vinatier</strong> qui remporte l'édition 2026. Bravo à lui, mais aussi à l'ensemble des porteurs de projet qui font avancer l'inclusion par leurs actions.</p>"
      + "<figure class=\"article-figure\" style=\"max-width:480px;margin-left:auto;margin-right:auto;\">"
      + "<picture><source srcset=\"assets/img/actu/challenge-inclusion-2026-laureat-vinatier.webp\" type=\"image/webp\">"
      + "<img src=\"assets/img/actu/challenge-inclusion-2026-laureat-vinatier.jpg\" width=\"820\" height=\"820\" alt=\"Mathieu Lacroix, lauréat de la catégorie Structures publiques porteuses d'initiatives inclusives, sur scène avec son trophée pour le projet OUPS&nbsp;!\" loading=\"lazy\"></picture>"
      + "<figcaption>Catégorie «&nbsp;Structures publiques porteuses d'initiatives inclusives&nbsp;»&nbsp;: le projet OUPS&nbsp;! du CH du Vinatier favorise l'expression et l'inclusion des jeunes autistes à travers l'art du clown.</figcaption></figure>"
      + "<p>Sous le parrainage de Sofiane Ribes, les convives ont vécu une soirée pleine d'émotion, rythmée par les témoignages poignants de personnes qui vivent les projets ou qui les font vivre.</p>"
      + "<p>Rendez-vous en 2027 pour une nouvelle édition, avec de nouveaux projets qui font avancer l'inclusion&nbsp;!</p>"
      + "<h3>Pour aller plus loin</h3>"
      + "<ul>"
      + "<li><a href=\"https://www.linkedin.com/feed/update/urn:li:activity:7537164924175814657/\" target=\"_blank\" rel=\"noopener\">Découvrir les 4 lauréats sur LinkedIn<span class=\"visually-hidden\"> (nouvelle fenêtre)</span></a></li>"
      + "<li><a href=\"https://www.challenge-inclusion.fr/\" target=\"_blank\" rel=\"noopener\">Voir les vidéos des lauréats sur challenge-inclusion.fr<span class=\"visually-hidden\"> (nouvelle fenêtre)</span></a></li>"
      + "</ul>"
  },

  {
    id: "salon-des-maires-2026-bilan",
    title: "Un Salon des maires 2026 propice aux échanges et aux rencontres",
    dateLabel: "26 novembre 2026", dateISO: "2026-11-26",
    categorie: "actualite", theme: "evenement", type: "article", tag: "Événement",
    image: "assets/img/actu/salon-maires-2026-video.jpg",
    excerpt: "Les 24, 25 et 26 novembre, TERRITORIA mutuelle était présente au Salon des maires et des collectivités locales. Trois partenariats en faveur de la prévention ont été signés : Fair Play for Planet, SALVUM et le centre de gestion des Landes.",
    external: null,
    body: "<p>Les 24, 25 et 26 novembre derniers, TERRITORIA mutuelle assurait sa présence au Salon des maires et des collectivités locales.</p>"
      + "<p>Avec un stand TERRITORIA/APICIL, les élus et salariés de la marque TERRITORIA ont pu accueillir différents temps d'échanges se traduisant par des partenariats en faveur de la prévention au sein des collectivités.</p>"
      + "<p>Philippe MAHÉ, président de TERRITORIA mutuelle, a ainsi signé différentes conventions avec&nbsp;:</p>"
      + "<h3>Fair Play for Planet</h3>"
      + "<p>Accompagner 13 collectivités dans une démarche éco-responsable visant un équipement sportif structurant dans lequel travaillent des agents, afin de les engager également dans ce processus.</p>"
      + "<p>Cet accompagnement rejoint des enjeux de transition écologique, de RSO et de santé environnementale. Au-delà du soutien financier, ce partenariat contribue à diffuser une culture de la responsabilité au sein des équipements sportifs et à accompagner concrètement leur évolution, à l'heure où les réalités liées au changement climatique impactent la santé environnementale et le cadre de travail que représentent les équipements sportifs pour des agents.</p>"
      + "<h3>SALVUM</h3>"
      + "<p>Faire bénéficier une cinquantaine de collectivités d'un accès à la plateforme de SALVUM, qui propose plus de 60 modules digitaux sur la prévention santé, le secourisme et la sécurité routière. À travers cette opération spéciale, TERRITORIA mutuelle, nouvellement constituée en livre III du code de la mutualité, entend lancer une dynamique en matière d'accompagnement et de services relatifs à la prévention et à la promotion de la santé.</p>"
      + "<p>La signature du partenariat s'est faite en présence de la première collectivité bénéficiaire d'un accès pour ses agents, Maen Roch, située en Ille-et-Vilaine. En présence de son maire, M. Thomas Janvier, la commune démontre l'attention portée par les collectivités, même petites, aux questions de prévention santé et de bien-être de leurs agents.</p>"
      + "<h3>Le centre de gestion des Landes</h3>"
      + "<p>Signature d'une convention en faveur de la prévention&nbsp;: adossée à la convention de participation, elle prévoit plusieurs services et actions mis à la disposition de la collectivité par TERRITORIA mutuelle, telles qu'une enveloppe financière annuelle, des formations, des ressources informatives et pédagogiques ou encore la participation à un club préventeur animé par TERRITORIA mutuelle.</p>"
      + "<p>Rendez-vous est donné pour l'édition 2027, avec encore davantage de rencontres avec les élus et les acteurs qui font vivre les territoires&nbsp;!</p>"
      + "<p>La vidéo du Salon des maires et des collectivités locales est à retrouver sur <a href=\"https://youtu.be/E-DLq5U69o0\" target=\"_blank\" rel=\"noopener\">YouTube<span class=\"visually-hidden\"> (nouvelle fenêtre)</span></a>.</p>"
  },

  {
    id: "mutualite-nouvelle-aquitaine-nouveau-siege",
    title: "La Mutualité Française Nouvelle-Aquitaine inaugure son nouveau siège social",
    dateLabel: "23 novembre 2026", dateISO: "2026-11-23",
    categorie: "actualite", theme: "vie-institutionnelle", type: "article", tag: "Vie institutionnelle",
    image: "assets/img/actu/mutualite-na-siege-cour.jpg",
    excerpt: "Le 23 novembre, l'un de nos administrateurs a découvert le nouveau siège de l'union régionale Nouvelle-Aquitaine de la FNMF, inauguré en présence du président de la FNMF.",
    external: null,
    body: "<p>Le 23 novembre dernier, l'un de nos administrateurs, Daniel CHE, a pu découvrir le nouveau siège de l'union régionale Nouvelle-Aquitaine de la FNMF, TERRITORIA mutuelle étant adhérente de la FNMF en sa qualité de mutuelle de livre III du code de la mutualité.</p>"
      + "<p>Situé dorénavant sur la rive gauche de Bordeaux, à la frontière des quartiers des Chartrons et Grand Parc, ce changement d'adresse traduit la volonté de l'UR Nouvelle-Aquitaine de s'inscrire dans un cadre favorable au développement de ses projets et de ses échanges avec les acteurs de la santé.</p>"
      + "<p><a href=\"https://nouvelle-aquitaine.mutualite.fr/actualites/bertrand-dupouy-reelu-president-mutualite-francaise-nouvelle-aquitaine-2024/\" target=\"_blank\" rel=\"noopener\">Bertrand Dupouy<span class=\"visually-hidden\"> (nouvelle fenêtre)</span></a>, président de la Mutualité Française Nouvelle-Aquitaine, a inauguré ce nouvel environnement de travail en présence du président de la FNMF, Éric CHENUT. La soirée a été l'occasion de rappeler l'importance du rôle des acteurs mutualistes face aux enjeux sociétaux en matière de protection de la santé.</p>"
      + "<figure class=\"article-figure\">"
      + "<picture><source srcset=\"assets/img/actu/mutualite-na-siege-accueil.webp\" type=\"image/webp\">"
      + "<img src=\"assets/img/actu/mutualite-na-siege-accueil.jpg\" alt=\"L'espace d'accueil du nouveau siège de la Mutualité Française Nouvelle-Aquitaine\" loading=\"lazy\"></picture></figure>"
      + "<figure class=\"article-figure\">"
      + "<picture><source srcset=\"assets/img/actu/mutualite-na-siege-ruban.webp\" type=\"image/webp\">"
      + "<img src=\"assets/img/actu/mutualite-na-siege-ruban.jpg\" alt=\"Inauguration du nouveau siège en présence du président de la FNMF, Éric Chenut&nbsp;: coupe du ruban\" loading=\"lazy\"></picture><figcaption>Inauguration en présence du président de la FNMF, Éric CHENUT.</figcaption></figure>"
      + "<p>Retrouvez l'article de la FNMF Nouvelle-Aquitaine sur l'inauguration&nbsp;: <a href=\"https://nouvelle-aquitaine.mutualite.fr/actualites/inauguration-siege-social-mutualite-francaise-nouvelle-aquitaine/\" target=\"_blank\" rel=\"noopener\">nouvelle-aquitaine.mutualite.fr<span class=\"visually-hidden\"> (nouvelle fenêtre)</span></a>.</p>"
  },

  {
    id: "cancers-masculins-angers-2026",
    title: "Cancers masculins&nbsp;: Angers Loire Métropole se mobilise",
    dateLabel: "19 novembre 2026", dateISO: "2026-11-19",
    categorie: "actualite", theme: "reseau-militant", type: "article", tag: "Réseau militant",
    image: "assets/img/actu/cancers-masculins-angers-mairie.jpg",
    excerpt: "Le 19 novembre, 61 agents de la Ville, du CCAS et de la Métropole d'Angers ont participé à des ateliers de sensibilisation aux cancers masculins, portés par les délégués de TERRITORIA mutuelle avec la Ligue contre le cancer.",
    external: null,
    body: "<p>À l'occasion d'une campagne de sensibilisation aux cancers masculins, une action a été menée à Angers pour la première fois, le jeudi 19 novembre de 11h00 à 14h00, en partenariat avec la Ligue contre le cancer, la Ville d'Angers et Angers Loire Métropole.</p>"
      + "<p>5 ateliers d'1 heure ont permis à 61 agents de la Ville, du CCAS et de la Métropole d'être sensibilisés aux cancers masculins et de disposer d'informations sur les causes, les symptômes, les types de cancer, la prévention, les examens, les gestes à connaître et le dépistage.</p>"
      + "<p>Cette initiative a été portée par David FOURREAU et Adile BOUGRINE, délégués de TERRITORIA mutuelle et agents au sein de la collectivité, engagés tout au long du projet.</p>"
      + "<p>Les ateliers ont été animés par la Ligue contre le cancer 49. Afin de remercier la Ligue de son intervention réalisée à titre gracieux, TERRITORIA mutuelle a souhaité lui faire un don pour soutenir ses actions.</p>"
      + "<p>Un grand merci à David et Adile ainsi qu'à la collectivité, qui s'est montrée très ouverte et attentive à la mise en place de cette initiative.</p>"
      + "<p><em>David Fourreau, notre délégué référent régional, devant la mairie d'Angers.</em></p>"
      + "<figure class=\"article-figure\">"
      + "<picture><source srcset=\"assets/img/actu/cancers-masculins-angers-atelier.webp\" type=\"image/webp\">"
      + "<img src=\"assets/img/actu/cancers-masculins-angers-atelier.jpg\" alt=\"Des agents de la collectivité présentant des supports de prévention lors d'un atelier de sensibilisation\" loading=\"lazy\"></picture></figure>"
  },

  {
    id: "congres-andcdg-2026",
    title: "Congrès de l'ANDCDG – 15 et 16 octobre 2026",
    dateLabel: "16 octobre 2026", dateISO: "2026-10-16",
    categorie: "actualite", theme: "vie-institutionnelle", themes: ["vie-institutionnelle", "evenement"], type: "article", tag: "Événement",
    image: "assets/img/actu/congres-andcdg.jpg",
    excerpt: "Les 15 et 16 octobre, TERRITORIA mutuelle et TERRITORIA prévoyance étaient présents au congrès de l'ANDCDG à Lésigny (77), en tant que partenaire premium et animateur d'un atelier sur la soutenabilité.",
    external: null,
    body: "<p>Les 15 et 16 octobre, TERRITORIA mutuelle et TERRITORIA prévoyance étaient présents au congrès de l'Association nationale des directeurs et directeurs adjoints de centres de gestion (ANDCDG) à Lésigny (77).</p>"
      + "<p>En qualité de partenaire premium, TERRITORIA mutuelle, via sa responsable mission prévention, a participé à l'animation de l'un des ateliers de la première matinée, portant sur la soutenabilité et s'inscrivant dans le thème plus global de ce congrès&nbsp;: «&nbsp;Le rôle stratégique des centres de gestion face aux transformations durables du travail&nbsp;: soutenabilité et opportunités&nbsp;». Vaste sujet que celui d'entrevoir l'avenir en matière d'accompagnement des collectivités et, par conséquent, de l'évolution potentielle du rôle des centres de gestion.</p>"
      + "<p>TERRITORIA a ensuite assuré sa présence dans l'espace partenaires et a ainsi pu échanger avec différents directeurs et directeurs adjoints de centres de gestion tout au long de ces deux jours.</p>"
      + "<figure class=\"article-figure\">"
      + "<picture><source srcset=\"assets/img/actu/congres-andcdg-stand.webp\" type=\"image/webp\">"
      + "<img src=\"assets/img/actu/congres-andcdg-stand.jpg\" alt=\"Le stand TERRITORIA dans l'espace partenaires du congrès de l'ANDCDG, avec des visiteurs échangeant avec l'équipe\" loading=\"lazy\"></picture>"
      + "<figcaption>TERRITORIA dans l'espace partenaires du congrès de l'ANDCDG.</figcaption></figure>"
      + "<p>TERRITORIA mutuelle remercie l'ANDCDG et son président, Olivier Ducrocq, de lui avoir proposé de rapporter l'un des ateliers et, plus généralement, pour l'organisation de ce congrès et les moments de partage qu'il aura permis.</p>"
  },

  {
    id: "philippe-mahe-president",
    title: "Philippe MAHÉ, nouveau président de TERRITORIA mutuelle",
    dateLabel: "29 septembre 2026", dateISO: "2026-09-29",
    categorie: "actualite", theme: "vie-institutionnelle", type: "article", tag: "Gouvernance",
    image: "assets/img/actu/philippe-mahe-president.jpg",
    excerpt: "Après 20 ans de présidence, Robert Chiche passe le relais à Philippe MAHÉ, également président du conseil de surveillance de TERRITORIA prévoyance. Portrait du nouveau président.",
    external: null,
    body: "<p>L'assemblée générale de juin a vu le président Robert Chiche annoncer son départ et faire valoir ses droits à la retraite après 20 ans passés à la présidence de la mutuelle.</p>"
      + "<p>Il passe le relais à M. Philippe MAHÉ, qui a accepté de relever le défi de continuer à porter les valeurs de Territoria, qui chaque jour œuvre pour apporter une réponse aux besoins des agents territoriaux. Philippe MAHÉ devient également président du conseil de surveillance de TERRITORIA prévoyance.</p>"
      + "<h3>La biographie de Philippe MAHÉ</h3>"
      + "<p>Fort de plus de quarante années au service de l'action publique, Philippe Mahé dispose d'une expertise reconnue à la croisée des politiques territoriales et de l'administration de l'État. Passé par la Ville de Niort, auprès du maire Bernard Bellec, avant d'exercer de nombreuses fonctions de direction au sein de collectivités territoriales, il occupe notamment le poste de directeur général des services dans plusieurs départements, à la région Centre, ainsi qu'à Nantes et Toulouse. Il a servi dans les cabinets ministériels, auprès de Michel Sapin et de Manuel Valls, avant d'être nommé Préfet de Meurthe-et-Moselle en 2015, du Finistère en 2020, puis du Var en 2023. Engagé dans la formation des cadres publics, il préside les concours d'entrée de l'Institut national du service public (INSP) pour la session 2026.</p>"
      + "<p>Âgé de 69 ans, Philippe Mahé est diplômé d'une maîtrise en droit public de l'Université de Rennes et lauréat du concours d'administrateur territorial à l'Institut National des Études Territoriales (INET).</p>"
      + "<p>Découvrez la composition du nouveau bureau sur la page <a href=\"qui-sommes-nous.html#gouvernance\">Qui sommes-nous</a>.</p>"
  },

  {
    id: "nouvelle-gouvernance-2026",
    title: "Une nouvelle gouvernance pour la rentrée 2026",
    dateLabel: "26 septembre 2026", dateISO: "2026-09-26",
    categorie: "actualite", theme: "vie-institutionnelle", type: "article", tag: "Gouvernance",
    image: "assets/img/actu/gouvernance.jpg",
    excerpt: "Autour du nouveau président Philippe MAHÉ, un nouveau bureau se constitue et TERRITORIA mutuelle s'appuiera désormais sur 3 commissions thématiques pour mener ses missions.",
    external: null,
    body: "<p>Alors qu'en juin dernier, Robert Chiche, président emblématique de TERRITORIA mutuelle, annonçait officiellement son départ de la présidence de la mutuelle, la rentrée 2026 a vu une nouvelle gouvernance se mettre en place autour du nouveau président, M. Philippe MAHÉ.</p>"
      + "<p>Un nouveau bureau s'est constitué autour du président. Découvrez ses membres sur la page dédiée&nbsp;: <a href=\"qui-sommes-nous.html#gouvernance\">Qui sommes-nous</a>.</p>"
      + "<p>Outre son conseil d'administration, et pour s'inscrire dans une logique opérationnelle, TERRITORIA mutuelle s'appuiera dorénavant sur 3 commissions thématiques pour mener ses missions de prévention et d'action sociale&nbsp;:</p>"
      + "<ul>"
      + "<li>la Commission sociale&nbsp;;</li>"
      + "<li>la Commission «&nbsp;prévention et promotion de la santé&nbsp;»&nbsp;;</li>"
      + "<li>la Commission «&nbsp;formation&nbsp;».</li>"
      + "</ul>"
      + "<p>Ces commissions seront l'occasion de rester à l'écoute et en veille des préoccupations de terrain via les délégués qui y participent, et ainsi de repérer les sujets sur lesquels œuvrer.</p>"
  },

  {
    id: "comite-partenaires-septembre-2026",
    title: "Comité des partenaires du 23 septembre",
    dateLabel: "24 septembre 2026", dateISO: "2026-09-24",
    categorie: "actualite", theme: "vie-institutionnelle", type: "article", tag: "Comité des partenaires",
    image: "assets/img/actu/comite-partenaires.jpg",
    excerpt: "TERRITORIA mutuelle a réuni le 23 septembre la 2ᵉ réunion de son comité des partenaires, aux côtés des associations de DG et DRH de collectivités.",
    external: null,
    body: "<p>TERRITORIA mutuelle organisait le 23 septembre dernier sa 2ᵉ réunion du comité des partenaires.</p>"
      + "<p>Entouré des associations de DG et DRH de collectivités, ce comité est l'occasion de croiser les regards sur les préoccupations actuelles en matière de management et de RH au sein des collectivités.</p>"
      + "<p>En ce mois de septembre, les échanges ont porté sur&nbsp;:</p>"
      + "<ul>"
      + "<li>les actualités PSC, avec un projet de guide de bonnes pratiques porté par un groupe de travail auquel participent TERRITORIA prévoyance et APICIL&nbsp;;</li>"
      + "<li>l'état d'esprit et les constats observés au sein des collectivités en cette période faisant suite aux élections municipales et avant les élections présidentielles&nbsp;;</li>"
      + "<li>le Salon des maires et des collectivités locales 2026, au cours duquel TERRITORIA mutuelle sera présent avec un stand APICIL/TERRITORIA (pavillon 7.3, stand H74). Les échanges ont permis d'avancer sur les contenus et l'animation du Lab «&nbsp;territoire solidaire et inclusif&nbsp;» proposé par APICIL/TERRITORIA le 25 novembre à 17h&nbsp;;</li>"
      + "<li>le Challenge Inclusion 2026, pour lequel il est toujours temps de candidater afin de mettre en lumière ses actions en faveur de l'inclusion.</li>"
      + "</ul>"
      + "<p>Ces discussions sont l'opportunité de nourrir les réflexions de chacun, de repérer des pistes de travail mais aussi de partager des expériences positives au service des agents de la collectivité, voire plus largement du territoire.</p>"
  },

  {
    id: "reseau-militant-delegues-2026",
    title: "Un réseau militant pour agir au plus près des territoires",
    dateLabel: "22 septembre 2026", dateISO: "2026-09-22",
    categorie: "actualite", theme: "reseau-militant", themes: ["reseau-militant", "vie-institutionnelle"], type: "article", tag: "Réseau militant",
    image: "assets/img/missions/10_reseau_militant_rencontre.jpg",
    excerpt: "59 délégués et 7 correspondants, présents sur tout le territoire, représentent les adhérents et animent la vie du réseau militant de TERRITORIA mutuelle.",
    external: null,
    body: "<p>En tant que mutuelle de livre III, TERRITORIA mutuelle s'appuie sur des délégués présents sur tout le territoire pour représenter les adhérents de TERRITORIA prévoyance.</p>"
      + "<p>Par son action bénévole et militante, le délégué&nbsp;:</p>"
      + "<ul>"
      + "<li>participe et vote lors des assemblées générales&nbsp;;</li>"
      + "<li>représente la mutuelle dans les actions d'animation, en lien avec la prévention, pouvant s'organiser sur son territoire&nbsp;;</li>"
      + "<li>relaie les préoccupations des adhérents et adhérentes fonctionnaires territoriaux&nbsp;;</li>"
      + "<li>participe à la vie d'un réseau militant animé par TERRITORIA via ses référents régionaux et son élu référent.</li>"
      + "</ul>"
      + "<p>TERRITORIA mutuelle compte ainsi <strong>59 délégués</strong> répartis sur tout le territoire, associés à <strong>7 correspondants</strong>.</p>"
      + "<h3>La répartition des délégués et correspondants</h3>"
      + "<figure class=\"article-figure\"><a href=\"assets/img/actu/carte-delegues-correspondants-2026.jpg\" target=\"_blank\" rel=\"noopener\">"
      + "<picture><source srcset=\"assets/img/actu/carte-delegues-correspondants-2026.webp\" type=\"image/webp\">"
      + "<img src=\"assets/img/actu/carte-delegues-correspondants-2026.jpg\" alt=\"Carte de France : répartition des 59 délégués et 7 correspondants de TERRITORIA mutuelle par région, année 2026\" loading=\"lazy\"></picture></a>"
      + "<figcaption>Répartition des délégués et correspondants — année 2026. <a href=\"assets/img/actu/carte-delegues-correspondants-2026.jpg\" target=\"_blank\" rel=\"noopener\">Agrandir<span class=\"visually-hidden\"> (nouvelle fenêtre)</span></a></figcaption></figure>"
      + "<h3>Vos délégués</h3>"
      + "<figure class=\"article-figure\"><a href=\"assets/img/actu/liste-delegues-2026.jpg\" target=\"_blank\" rel=\"noopener\">"
      + "<picture><source srcset=\"assets/img/actu/liste-delegues-2026.webp\" type=\"image/webp\">"
      + "<img src=\"assets/img/actu/liste-delegues-2026.jpg\" alt=\"Liste des délégués de TERRITORIA mutuelle par région — mandat 2026-2030\" loading=\"lazy\"></picture></a>"
      + "<figcaption>Vos délégués — mandat 2026-2030. <a href=\"assets/img/actu/liste-delegues-2026.jpg\" target=\"_blank\" rel=\"noopener\">Agrandir<span class=\"visually-hidden\"> (nouvelle fenêtre)</span></a></figcaption></figure>"
      + "<h3>Vos référents régionaux</h3>"
      + "<p>Pour faciliter l'animation de ce réseau, des référents régionaux ont été désignés pour favoriser le partage d'information et la vie du réseau en région. Retrouvez-les également sur la page <a href=\"qui-sommes-nous.html#gouvernance\">Qui sommes-nous</a>.</p>"
      + "<figure class=\"article-figure\"><a href=\"assets/img/actu/carte-referents-2026.jpg?v=20261013\" target=\"_blank\" rel=\"noopener\">"
      + "<picture><source srcset=\"assets/img/actu/carte-referents-2026.webp?v=20261013\" type=\"image/webp\">"
      + "<img src=\"assets/img/actu/carte-referents-2026.jpg?v=20261013\" alt=\"Carte des référents régionaux de TERRITORIA mutuelle avec leurs coordonnées\" loading=\"lazy\"></picture></a>"
      + "<figcaption>Les référents régionaux — version du 17/04/2026. <a href=\"assets/img/actu/carte-referents-2026.jpg?v=20261013\" target=\"_blank\" rel=\"noopener\">Agrandir<span class=\"visually-hidden\"> (nouvelle fenêtre)</span></a></figcaption></figure>"
  },

  {
    id: "challenge-inclusion-2026",
    title: "Challenge Inclusion 2026&nbsp;: c'est le moment de candidater&nbsp;!",
    dateLabel: "8 septembre 2026", dateISO: "2026-09-08",
    categorie: "actualite", theme: "inclusion", type: "article", tag: "Inclusion",
    image: "assets/img/actu-challenge-inclusion.png",
    excerpt: "La 6ᵉ édition du Challenge Inclusion récompense les projets porteurs de sens et de solidarité. Une catégorie dédiée aux collectivités est pilotée par TERRITORIA mutuelle, aux côtés du groupe APICIL.",
    external: null,
    body: "<p>Le Challenge Inclusion a pour ambition de mettre en lumière la diversité des enjeux liés à l'inclusion&nbsp;: handicap, maladie, précarité, origines (sociales, géographiques, ethniques…), âges, genres, orientations sexuelles, apparences physiques, etc.</p>"
      + "<p>Lors de cette 6ᵉ édition du Challenge Inclusion, 4 prix seront remis pour récompenser des projets porteurs de sens, d'impact et de solidarité, en France métropolitaine, dont l'un réservé à un projet porté par une collectivité. Cette catégorie est pilotée par TERRITORIA mutuelle, qui a souhaité s'associer au groupe APICIL dans le cadre de ce challenge.</p>"
      + "<p>Pour candidater, rien de plus simple&nbsp;: réalisez une vidéo de 2&nbsp;min maximum pour présenter votre projet, puis déposez-la sur la plateforme prévue à cet effet avant le <strong>7 octobre 2026</strong> dernier délai.</p>"
      + "<p><img src=\"assets/img/actu-challenge-candidater.png\" alt=\"Comment candidater&nbsp;: du 9 septembre au 7 octobre, préparez une vidéo de 2 minutes présentant votre projet inclusif puis renseignez le formulaire de candidature sur la plateforme dédiée&nbsp;; du 9 octobre au 1er novembre, engagez votre réseau pour soutenir votre initiative pendant l'appel aux votes du public.\" loading=\"lazy\"></p>"
      + "<h3>📅 Les dates importantes</h3>"
      + "<ul>"
      + "<li><strong>9 septembre – 7 octobre&nbsp;:</strong> dépôt des candidatures sur la plateforme</li>"
      + "<li><strong>9 octobre – 1<sup>er</sup> novembre&nbsp;:</strong> appel aux votes du public sur la plateforme dédiée</li>"
      + "<li><strong>2 – 9 novembre&nbsp;:</strong> choix des finalistes par les jurys (3 finalistes par catégorie)</li>"
      + "<li><strong>10 décembre&nbsp;:</strong> soirée de finale et remise des prix à Lyon</li>"
      + "</ul>"
      + "<h3>🔑 À la clé</h3>"
      + "<ul>"
      + "<li>Une dotation financière de 10&nbsp;000&nbsp;€ par projet lauréat</li>"
      + "<li>Une dotation financière de 2&nbsp;000&nbsp;€ par projet pour les 2 autres finalistes</li>"
      + "<li>Une valorisation le soir de la finale</li>"
      + "<li>Une mise en lumière via notre réseau et nos partenaires</li>"
      + "</ul>"
      + "<p>Accès à la plateforme et à plus d'informations sur&nbsp;: <a href=\"https://www.challenge-inclusion.fr/\" target=\"_blank\" rel=\"noopener\">challenge-inclusion.fr<span class=\"visually-hidden\"> (nouvelle fenêtre)</span></a>.</p>"
      + "<p>Les collectivités souhaitant d'autres renseignements peuvent contacter&nbsp;: <a href=\"mailto:prevention@territoria-mutuelle.org\">prevention@territoria-mutuelle.org</a>.</p>"
  },

  {
    id: "septembre-bouge-2026",
    title: "«&nbsp;Septembre bouge&nbsp;»&nbsp;: le sport, réflexe santé du quotidien",
    dateLabel: "1ᵉʳ septembre 2026", dateISO: "2026-09-01",
    categorie: "actualite", theme: "activite-physique", type: "article", tag: "Activité physique et sportive",
    image: "assets/img/actu-septembre-bouge.jpg",
    excerpt: "Le ministère chargé des sports lance la première édition du mois «&nbsp;Septembre bouge&nbsp;» pour faire de l'activité physique un réflexe du quotidien. TERRITORIA mutuelle salue l'initiative.",
    external: null,
    body: "<p>Cette année, le ministère en charge des sports lance la première édition du mois «&nbsp;Septembre bouge&nbsp;».</p>"
      + "<p>Objectif&nbsp;: promouvoir le sport comme levier de santé et de bien-être, et faire de l'activité physique et sportive un réflexe du quotidien pour les Françaises et les Français.</p>"
      + "<p>Pour cela, différentes initiatives sont proposées&nbsp;:</p>"
      + "<ul>"
      + "<li>Une tournée nationale à travers 18 villes-étapes&nbsp;;</li>"
      + "<li>Des événements portés par des clubs, associations, collectivités et entreprises partout en France pendant le mois de septembre&nbsp;;</li>"
      + "<li>Plus de 150 séances en ligne (yoga, pilates, renforcement musculaire, gym douce, etc.) proposées par la Fédération Française du Sport en Entreprise (FFSE) sur son portail Vital Fit. Ces séances, accessibles à tous et gratuites, durent 30 minutes et sont animées par des coachs certifiés&nbsp;;</li>"
      + "<li>Des défis comme le Challenge «&nbsp;Santé mentale&nbsp;» de Macadam&nbsp;: téléchargez l'application et, du 1<sup>er</sup> au 30 septembre, marchez 30 minutes par jour (soit environ 4&nbsp;000 pas) pendant 30 jours consécutifs — un objectif directement inspiré des recommandations de l'OMS en matière d'activité physique. Tout au long du parcours, des messages pédagogiques rappellent les bienfaits scientifiquement démontrés de la marche sur la santé mentale&nbsp;: réduction du stress, de l'anxiété et du risque de dépression.</li>"
      + "</ul>"
      + "<p>TERRITORIA mutuelle, qui a inscrit les démarches de prévention par l'activité physique parmi ses actions et accompagnements auprès des collectivités, salue cette initiative et encourage toutes et tous à inscrire toujours plus le mouvement dans leur vie de tous les jours&nbsp;!</p>"
      + "<p>Informations sur le site du ministère&nbsp;: <a href=\"https://www.sports.gouv.fr/septembre-bouge-2026\" target=\"_blank\" rel=\"noopener\">sports.gouv.fr<span class=\"visually-hidden\"> (nouvelle fenêtre)</span></a>.</p>"
  },

  {
    id: "salon-des-maires-2026",
    title: "TERRITORIA mutuelle présente au Salon des maires 2026",
    dateLabel: "4 septembre 2026", dateISO: "2026-09-04",
    categorie: "actualite", theme: "evenement", type: "article", tag: "Événement",
    image: "assets/img/actu-salon-des-maires.png",
    excerpt: "Du 24 au 26 novembre 2026, retrouvez TERRITORIA mutuelle au Salon des maires et des collectivités locales, sur le stand APICIL/TERRITORIA.",
    external: null,
    body: "<p>TERRITORIA mutuelle sera présente au Salon des maires et des collectivités locales aux côtés de TERRITORIA prévoyance et d'APICIL, sur le stand APICIL/TERRITORIA.</p>"
      + "<p>Nous aurons ainsi l'occasion d'accueillir collectivités et partenaires tout au long de ce salon pour échanger sur la prévention et la promotion de la santé, la QVCT ou encore l'action sociale, missions pilotées par la mutuelle.</p>"
      + "<p>Au-delà de l'accueil sur le stand, un temps fort est d'ores et déjà à noter&nbsp;: <strong>Le Lab</strong> organisé par TERRITORIA/APICIL le <strong>mercredi 25 novembre de 17h à 17h30</strong>, proposant d'interroger les leviers permettant de concilier attractivité des métiers territoriaux, qualité de vie au travail et sens retrouvé de la mission d'intérêt général. Quelles conditions pour un service public local à la fois inclusif, solidaire et durable&nbsp;?</p>"
      + "<p>Cette séquence sera annoncée dans le programme du salon et rediffusée sur la chaîne YouTube Maires.tv.</p>"
      + "<p>N'hésitez pas à d'ores et déjà bloquer la date&nbsp;!</p>"
      + "<h3>Informations pratiques</h3>"
      + "<ul>"
      + "<li><strong>Salon des maires et des collectivités locales</strong></li>"
      + "<li>Du 24 au 26 novembre 2026</li>"
      + "<li>Paris – Porte de Versailles</li>"
      + "</ul>"
      + "<p><a href=\"https://www.salondesmaires.com/\" target=\"_blank\" rel=\"noopener\">salondesmaires.com<span class=\"visually-hidden\"> (nouvelle fenêtre)</span></a></p>"
  },

  {
    id: "offre-formation-territoria",
    title: "Une offre de formation en cours d'élaboration",
    dateLabel: "4 septembre 2026", dateISO: "2026-09-04",
    categorie: "actualite", theme: "formation", type: "article", tag: "Formation",
    image: "assets/img/actu-formation.svg",
    excerpt: "TERRITORIA mutuelle devient son propre organisme de formation pour accompagner agents et élus sur les questions de prévention et de qualité de vie au travail.",
    external: null,
    body: "<p>Afin d'accompagner au mieux les agents territoriaux et les collectivités sur les questions liées à la prévention et à la qualité de vie au travail, TERRITORIA mutuelle a décidé de devenir son propre organisme de formation et de proposer une offre adaptée aux besoins des agents comme des élus.</p>"
      + "<p>À travers cette offre, TERRITORIA entend soutenir la montée en connaissances et en compétences des directeurs, managers, agents de prévention et agents en recherche de développement de leurs savoirs, savoir-faire ou savoir-être, mais aussi des élus, pour les accompagner dans l'appréhension des problématiques relatives à la prévention et à la QVCT.</p>"
      + "<p>Actuellement en cours de construction, cette offre sera accessible sur la <a href=\"promotion-sante.html\">page dédiée à la formation</a> de notre site.</p>"
  }

];
